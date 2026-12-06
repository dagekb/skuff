// Henter ukens tilbud fra kjedenes åpne tilbudssider og oppdaterer aktive.json og historikk.json.
//
// Kjøres én gang i døgnet av .github/workflows/hent-tilbud.yml. Bruk: node tilbud/hent.js <datamappe>
// Bare fakta lagres (vare, pris, kjede, dato). Bilder og oppsett fra kjedene kopieres ikke.
// Hver side åpnes én gang per kjede per døgn, som en vanlig besøkende.
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { KATEGORIER, fraSlug, fraNavn } = require('./kategorier.js');

const COOP = 'https://www.coop.no/minkundeavis?chain=';
// «gruppe» skiller korte varenumre (vektvarer) som kjedene bruker hver for seg. Strekkoder er like overalt.
const KJEDER = [
  { id: 'extra', navn: 'Extra', gruppe: 'coop', hent: hentCoop, param: 'extra', lenke: COOP + 'extra' },
  { id: 'mega', navn: 'Coop Mega', gruppe: 'coop', hent: hentCoop, param: 'coop-mega', lenke: COOP + 'coop-mega' },
  { id: 'prix', navn: 'Coop Prix', gruppe: 'coop', hent: hentCoop, param: 'coop-prix', lenke: COOP + 'coop-prix' },
  { id: 'obs', navn: 'Obs', gruppe: 'coop', hent: hentCoop, param: 'obs', lenke: COOP + 'obs' },
  { id: 'marked', navn: 'Coop Marked og Matkroken', gruppe: 'coop', hent: hentCoop, param: 'coop-marked-matkroken', lenke: COOP + 'coop-marked-matkroken' },
  { id: 'meny', navn: 'Meny', gruppe: 'ng', hent: hentNorgesgruppen, lenke: 'https://meny.no/varer/tilbud' },
  { id: 'spar', navn: 'Spar', gruppe: 'ng', hent: hentNorgesgruppen, lenke: 'https://spar.no/varer/tilbud' },
  { id: 'joker', navn: 'Joker', gruppe: 'ng', hent: hentNorgesgruppen, lenke: 'https://joker.no/varer/tilbud' },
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
function visPris(n) {
  return Number.isInteger(n) ? n + ',-' : n.toFixed(2).replace('.', ',');
}
function rens(s) {
  return String(s || '').replace(/\u00a0/g, ' ').replace(/\s+/g, ' ').trim();
}
// Hvor mange prosent som spares, når det går an å regne ut. Ellers null.
function prosentSpart(t) {
  let m;
  if (t.for && t.pris && t.for > t.pris) return Math.round((1 - t.pris / t.for) * 100);
  if ((m = t.pristekst.match(/^-(\d+) %/))) return Number(m[1]);
  if ((m = t.pristekst.match(/^(\d+) for (\d+)$/))) return Math.round((1 - Number(m[2]) / Number(m[1])) * 100);
  if (t.pris && t.antall > 1 && t.stk && t.stk * t.antall > t.pris) return Math.round((1 - t.pris / (t.stk * t.antall)) * 100);
  return null;
}
// Strekkoder (8 sifre eller mer) er felles for alle kjeder. Kortere numre er kjedens egne.
function vareId(kjede, nummer) {
  return nummer.length >= 8 ? nummer : kjede.gruppe + '-' + nummer;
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
  const vis = visPris;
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

async function hentCoop(side, kjede) {
  await side.goto(kjede.lenke, { waitUntil: 'domcontentloaded', timeout: 60000 });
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
    tilbud.push({ kjede: kjede.id, id: vareId(kjede, r.id), tittel, vare: vare === tittel ? '' : vare, enhet, ...tolkPris(r.prisbiter), for: null, stk: null, tom: null });
  }
  return tilbud;
}

// «T.o.m. 12/12» mangler årstall. Datoen ligger alltid fram i tid, så en måned bak oss betyr neste år.
function sluttdato(dag, mnd, idagDato) {
  let år = Number(idagDato.slice(0, 4));
  if (mnd < Number(idagDato.slice(5, 7)) - 1) år += 1;
  return `${år}-${String(mnd).padStart(2, '0')}-${String(dag).padStart(2, '0')}`;
}

// Meny, Spar og Joker har samme nettbutikk. Tilbudslisten vises 50 om gangen bak knappen «Vis flere».
async function hentNorgesgruppen(side, kjede, dato) {
  await side.goto(kjede.lenke, { waitUntil: 'domcontentloaded', timeout: 60000 });
  const RAD = 'li.ws-product-list-vertical__item';
  await side.waitForSelector(RAD, { timeout: 30000 });
  const nei = side.getByRole('button', { name: 'Kun nødvendige' }).first();
  if (await nei.count()) await nei.click({ timeout: 5000 }).catch(() => {});
  // Siden må være ferdig lastet før knappen virker.
  await side.waitForLoadState('networkidle', { timeout: 30000 }).catch(() => {});
  const ventet = Number(((await side.evaluate(() => document.body.innerText)).match(/(\d+) varer sortert/) || [])[1]) || 0;
  let forsøk = 0;
  for (let runde = 0; runde < 80; runde++) {
    const mer = side.getByRole('button', { name: /vis flere/i }).first();
    if (!(await mer.count())) break;
    const antall = await side.locator(RAD).count();
    await mer.scrollIntoViewIfNeeded().catch(() => {});
    await mer.click({ timeout: 10000 }).catch(() => {});
    const kom = await side.waitForFunction(([sel, n]) => document.querySelectorAll(sel).length > n, [RAD, antall], { timeout: 15000 }).then(() => true, () => false);
    if (kom) { forsøk = 0; continue; }
    if (++forsøk >= 3) break;
    await side.waitForTimeout(2000);
  }
  // En halv liste skal ikke lagres som om resten av tilbudene var over.
  const funnet = await side.locator(RAD).count();
  if (ventet && funnet < ventet * 0.9) throw new Error(`fikk bare ${funnet} av ${ventet} varer`);
  const raa = await side.evaluate(sel => [...document.querySelectorAll(sel)].map(li => {
    const t = s => (li.querySelector(s) ? li.querySelector(s).textContent : '');
    return {
      href: (li.querySelector('a.ws-product-vertical__link') || { getAttribute: () => '' }).getAttribute('href') || '',
      tittel: t('.ws-product-vertical__title'),
      under: t('.ws-product-vertical__subtitle'),
      pris: t('.ws-price__main'),
      for: t('.ws-price__original-amount'),
      enhet: t('.ws-price__per-unit'),
      merker: [...li.querySelectorAll('[class*="campaign"]')].map(e => e.textContent),
    };
  }), RAD);

  const sett = new Set();
  const tilbud = [];
  for (const r of raa) {
    const nummer = (r.href.match(/-(\d{3,14})$/) || [])[1];
    const tittel = rens(`${rens(r.tittel)} ${rens(r.under)}`);
    const listepris = tall(rens(r.pris).replace(/[^\d,.]/g, ''));
    if (!nummer || !tittel || !Number.isFinite(listepris) || listepris <= 0) continue;
    const id = vareId(kjede, nummer);
    if (sett.has(id)) continue;
    sett.add(id);

    const merker = rens(r.merker.join(' | '));
    const flere = merker.match(/(?:^|\| ?)(\d+) for (\d+(?:[.,]\d\d)?)( kr)?(?= ?\||$)/);
    const prosent = merker.match(/-(\d+) ?% rabatt/);
    const tom = merker.match(/T\.o\.m\.? ?(\d{1,2})\/(\d{1,2})/i);
    const før = r.for ? tall(rens(r.for)) : null;
    let pris = null, antall = null, pristekst, stk = null;
    if (flere && flere[3]) {            // «5 for 40 kr»
      pris = tall(flere[2]); antall = Number(flere[1]); pristekst = `${antall} for ${visPris(pris)}`; stk = listepris;
    } else if (flere) {                 // «3 for 2»: ta tre, betal for to
      pristekst = `${flere[1]} for ${flere[2]}`; stk = listepris;
    } else if (før && før > listepris) {
      pris = listepris; antall = 1; pristekst = visPris(pris);
    } else if (prosent) {
      pristekst = `-${prosent[1]} %`; stk = listepris;
    } else {
      pris = listepris; antall = 1; pristekst = visPris(pris);
    }
    tilbud.push({
      kjede: kjede.id, id, tittel, vare: '', enhet: rens(r.enhet), pris, antall, pristekst,
      for: før && før > listepris ? før : null, stk,
      tom: tom ? sluttdato(Number(tom[1]), Number(tom[2]), dato) : null,
      kat: fraSlug(r.href.split('/')[2]),
    });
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
      const p = { kjede: t.kjede, tittel: t.tittel, pristekst: t.pristekst, pris: t.pris, antall: t.antall, fra: dato, til: dato };
      if (t.for) p.for = t.for;
      v.perioder.push(p);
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
  const kategoriFil = path.join(mappe, 'kategorier.json');
  const lært = les(kategoriFil, {});
  const forrige = les(aktiveFil, { tilbud: [] });
  const historikk = les(historikkFil, { varer: {} });
  // Første versjon lagret Coops korte varenumre uten «coop-» foran.
  for (const id of Object.keys(historikk.varer)) {
    if (/^\d{1,7}$/.test(id)) { historikk.varer['coop-' + id] = historikk.varer[id]; delete historikk.varer[id]; }
  }

  const nettleser = await chromium.launch(process.env.HTTPS_PROXY ? { proxy: { server: process.env.HTTPS_PROXY } } : {});
  const side = await (await nettleser.newContext({ locale: 'nb-NO', viewport: { width: 1280, height: 1000 } })).newPage();
  const alle = [];
  const feil = [];
  const feilet = new Set();
  for (const kjede of KJEDER) {
    try {
      const tilbud = await kjede.hent(side, kjede, dato);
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

  // Kategorier: det kjedene selv oppgir, huskes per vare og brukes for kjeder som ikke oppgir noe.
  for (const t of alle) if (t.kat && t.kat !== 'Annet' && !feilet.has(t.kjede) && KJEDER.find(k => k.id === t.kjede).gruppe === 'ng') lært[t.id] = t.kat;
  for (const t of alle) {
    if (!t.kat || (t.kat === 'Annet' && lært[t.id])) t.kat = lært[t.id] || fraNavn(t.vare, t.tittel);
    t.spart = prosentSpart(t);
  }

  oppdaterHistorikk(historikk, alle.filter(t => !feilet.has(t.kjede)), dato);

  // «fra» er første dag i den sammenhengende perioden tilbudet har vært sett.
  const medFra = alle.map(t => {
    const p = [...(historikk.varer[t.id]?.perioder || [])].reverse().find(p => p.kjede === t.kjede && p.pristekst === t.pristekst);
    return { ...t, fra: p ? p.fra : dato };
  });

  const aktive = {
    oppdatert: dato,
    kjeder: KJEDER.map(k => ({ id: k.id, navn: k.navn, lenke: k.lenke })),
    kategorier: KATEGORIER.filter(k => medFra.some(t => t.kat === k)),
    tilbud: medFra,
  };
  fs.writeFileSync(aktiveFil, JSON.stringify(aktive) + '\n');
  fs.writeFileSync(historikkFil, JSON.stringify(historikk) + '\n');
  fs.writeFileSync(kategoriFil, JSON.stringify(lært) + '\n');
  console.log(`${medFra.length} tilbud lagret for ${dato}. ${Object.keys(historikk.varer).length} varer i historikken.`);
  if (feil.length) {
    console.error('Noen kjeder feilet:\n' + feil.join('\n'));
    process.exit(3);
  }
})();
