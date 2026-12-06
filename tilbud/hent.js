// Henter ukens tilbud fra Coop-kjedenes åpne tilbudsside og oppdaterer aktive.json og historikk.json.
//
// Kjøres én gang i døgnet av .github/workflows/hent-tilbud.yml. Bruk: node tilbud/hent.js <datamappe>
// Bare fakta lagres (vare, pris, kjede, dato). Bilder og oppsett fra kjedene kopieres ikke.
// Siden åpnes én gang per kjede per døgn, som en vanlig besøkende.
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');

const KILDE = 'https://www.coop.no/minkundeavis?chain=';
const KJEDER = [
  { id: 'extra', navn: 'Extra', param: 'extra' },
  { id: 'mega', navn: 'Coop Mega', param: 'coop-mega' },
  { id: 'prix', navn: 'Coop Prix', param: 'coop-prix' },
  { id: 'obs', navn: 'Obs', param: 'obs' },
  { id: 'marked', navn: 'Coop Marked og Matkroken', param: 'coop-marked-matkroken' },
];
// Et tilbud som ikke er sett på så mange dager, regnes som avsluttet (tåler at en kjøring feiler).
const DAGER_FØR_AVSLUTTET = 2;

function idag() {
  return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Oslo' }).format(new Date());
}
function dagerMellom(a, b) {
  return Math.round((Date.parse(b) - Date.parse(a)) / 86400000);
}
function tall(s) {
  return Number(String(s).replace(/\s/g, '').replace(',', '.'));
}

// Prisen står som små tekstbiter: ["29","90"], ["25"], ["2","for","42"], ["3","for","49","90"],
// ["89","+pant"], ["3","for","2"] (ta 3, betal for 2) eller ["-30%"].
function tolkPris(biter) {
  let pant = false;
  const b = biter.map(s => s.trim().replace(/[;:]+$/, '')).filter(s => {
    if (/^\+\s*pant$/i.test(s)) { pant = true; return false; }
    return s !== '';
  });
  const erTall = s => /^\d+$/.test(s);
  const kr = (k, ø) => (ø === undefined ? Number(k) : Number(k) + Number(ø) / 100);
  const vis = n => (Number.isInteger(n) ? n + ',-' : n.toFixed(2).replace('.', ','));
  const svar = (pris, antall, tekst) => ({ pris, antall, pristekst: tekst + (pant ? ' + pant' : '') });
  if (b.length >= 3 && erTall(b[0]) && b[1].toLowerCase() === 'for' && erTall(b[2]) && (b.length === 3 || (b.length === 4 && /^\d\d$/.test(b[3])))) {
    const antall = Number(b[0]);
    // «3 for 2» betyr ta tre og betal for to. Da finnes det ingen kronepris.
    if (b.length === 3 && Number(b[2]) < antall) return svar(null, null, `${antall} for ${b[2]}`);
    const pris = kr(b[2], b[3]);
    return svar(pris, antall, antall + ' for ' + vis(pris));
  }
  if (b.length === 2 && erTall(b[0]) && /^\d\d$/.test(b[1])) {
    const pris = kr(b[0], b[1]);
    return svar(pris, 1, vis(pris));
  }
  if (b.length === 1 && /^\d+([.,]\d\d)?$/.test(b[0])) {
    const pris = tall(b[0]);
    return svar(pris, 1, vis(pris));
  }
  if (b.length === 1 && /^-?\d+\s*%$/.test(b[0])) return svar(null, null, '-' + b[0].replace(/[^\d]/g, '') + ' %');
  // Ukjent form. Teksten tas vare på som den står.
  return svar(null, null, b.join(' '));
}

async function hentKjede(side, kjede) {
  await side.goto(KILDE + kjede.param, { waitUntil: 'domcontentloaded', timeout: 60000 });
  await side.waitForSelector('h3 a[href*="minkundeavis"]', { timeout: 30000 });
  await side.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  const raa = await side.evaluate(() => {
    // Ordet «for» er noen ganger tegnet som et lite bilde (svg) i stedet for tekst.
    const biter = rot => {
      const ut = [];
      (function gå(n) {
        if (n.nodeType === 3) { if (n.textContent.trim()) ut.push(n.textContent.trim()); return; }
        if (n.nodeName.toLowerCase() === 'svg') {
          const v = (n.getAttribute('viewBox') || '').split(/\s+/).map(Number);
          if (v[2] && v[3] && v[2] / v[3] < 2) ut.push('for');
          return;
        }
        n.childNodes.forEach(gå);
      })(rot);
      return ut;
    };
    return [...document.querySelectorAll('h3 a[href*="minkundeavis"]')].map(a => {
    const lenke = new URL(a.href);
    const tekstdel = a.closest('h3').parentElement;
    const prisdel = tekstdel.previousElementSibling;
    return {
      kjede: lenke.searchParams.get('chain'),
      id: lenke.searchParams.get('id'),
      tittel: a.textContent,
      linjer: [...tekstdel.querySelectorAll('span')].map(s => s.textContent),
      prisbiter: prisdel ? biter(prisdel) : [],
    };
  });
  });
  const rens = s => String(s || '').replace(/ /g, ' ').replace(/\s+/g, ' ').trim();
  const sett = new Set();
  const tilbud = [];
  for (const r of raa) {
    // Siden faller tilbake til Extra hvis kjeden ikke finnes. Da skal ingenting lagres på feil kjede.
    if (r.kjede !== kjede.param) throw new Error(`Fikk tilbud for «${r.kjede}» da ${kjede.param} ble bedt om`);
    if (!r.id || !/^\d{3,14}$/.test(r.id) || sett.has(r.id)) continue;
    sett.add(r.id);
    const linjer = r.linjer.map(rens).filter(Boolean);
    const enhet = linjer.find(l => /^Pr\.? /i.test(l)) || '';
    const vare = linjer.filter(l => l !== enhet).join(', ');
    const tittel = rens(r.tittel);
    if (!tittel) continue;
    tilbud.push({ kjede: kjede.id, id: r.id, tittel, vare: vare === tittel ? '' : vare, enhet, ...tolkPris(r.prisbiter) });
  }
  return tilbud;
}

function les(fil, standard) {
  try { return JSON.parse(fs.readFileSync(fil, 'utf8')); } catch { return standard; }
}

function oppdaterHistorikk(historikk, tilbud, dato) {
  for (const t of tilbud) {
    const v = historikk.varer[t.id] || (historikk.varer[t.id] = { navn: t.vare || t.tittel, perioder: [] });
    v.navn = t.vare || t.tittel;
    const siste = [...v.perioder].reverse().find(p => p.kjede === t.kjede && p.pristekst === t.pristekst);
    if (siste && dagerMellom(siste.til, dato) <= DAGER_FØR_AVSLUTTET) {
      siste.til = dato;
    } else {
      v.perioder.push({ kjede: t.kjede, tittel: t.tittel, pristekst: t.pristekst, pris: t.pris, antall: t.antall, fra: dato, til: dato });
    }
  }
}

(async () => {
  const mappe = process.argv[2];
  if (!mappe) { console.error('Bruk: node tilbud/hent.js <datamappe>'); process.exit(2); }
  fs.mkdirSync(mappe, { recursive: true });
  const dato = idag();
  const aktiveFil = path.join(mappe, 'aktive.json');
  const historikkFil = path.join(mappe, 'historikk.json');
  const forrige = les(aktiveFil, { tilbud: [] });
  const historikk = les(historikkFil, { varer: {} });

  const nettleser = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
  const side = await (await nettleser.newContext({ locale: 'nb-NO', viewport: { width: 1280, height: 1000 } })).newPage();
  const alle = [];
  const feil = [];
  const feilet = new Set();
  for (const kjede of KJEDER) {
    try {
      const tilbud = await hentKjede(side, kjede);
      if (tilbud.length === 0) throw new Error('ingen tilbud funnet');
      console.log(`${kjede.navn}: ${tilbud.length} tilbud`);
      alle.push(...tilbud);
    } catch (e) {
      // Behold det som lå der fra før for denne kjeden, så en feil ikke ser ut som at tilbudene tok slutt.
      feil.push(`${kjede.navn}: ${e.message.split('\n')[0]}`);
      feilet.add(kjede.id);
      alle.push(...forrige.tilbud.filter(t => t.kjede === kjede.id).map(({ fra, ...t }) => t));
    }
    await side.waitForTimeout(1500);
  }
  await nettleser.close();

  if (feil.length === KJEDER.length) {
    console.error('Ingen kjeder kunne hentes:\n' + feil.join('\n'));
    process.exit(1);
  }

  oppdaterHistorikk(historikk, alle.filter(t => !feilet.has(t.kjede)), dato);

  // «fra» er første dag i den sammenhengende perioden tilbudet har vært sett.
  const medFra = alle.map(t => {
    const p = [...(historikk.varer[t.id]?.perioder || [])].reverse().find(p => p.kjede === t.kjede && p.pristekst === t.pristekst);
    return { ...t, fra: p ? p.fra : dato };
  });

  const aktive = {
    oppdatert: dato,
    kjeder: KJEDER.map(k => ({ id: k.id, navn: k.navn, lenke: KILDE + k.param })),
    tilbud: medFra,
  };
  fs.writeFileSync(aktiveFil, JSON.stringify(aktive, null, 1) + '\n');
  fs.writeFileSync(historikkFil, JSON.stringify(historikk) + '\n');
  console.log(`${medFra.length} tilbud lagret for ${dato}. ${Object.keys(historikk.varer).length} varer i historikken.`);
  if (feil.length) {
    console.error('Noen kjeder feilet:\n' + feil.join('\n'));
    process.exit(3);
  }
})();
