// Henter ukens tilbud fra kjedenes åpne tilbudssider og oppdaterer aktive.json og historikk.json.
//
// Kjøres av .github/workflows/hent-tilbud.yml: én gang i døgnet for alt, og oftere fra søndag formiddag til mandag
// morgen med «--kommende», som bare ser etter neste ukes kundeaviser. En avis som alt er hentet, hentes ikke igjen.
// Bruk: node tilbud/hent.js <datamappe> [--kommende] [kjede ...]
// Bare fakta lagres (vare, pris, kjede, dato). Bilder og oppsett fra kjedene kopieres ikke.
// Hver side åpnes én gang per kjede per døgn, som en vanlig besøkende.
'use strict';
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const { KATEGORIER, fraSlug, fraNavn } = require('./kategorier.js');
const { lesAvis } = require('./kiwi.js');

const COOP = 'https://www.coop.no/minkundeavis?chain=';
// «gruppe» skiller korte varenumre (vektvarer) som kjedene bruker hver for seg. Strekkoder er like overalt.
// «avis» betyr at kjeden legger ut en kundeavis for en bestemt uke, og at neste ukes avis kan komme før uken starter.
// «butikk» er en Coop-butikk nær postnummeret under. Butikkens kundeavis forteller hvilken uke avisen gjelder.
const KJEDER = [
  { id: 'extra', navn: 'Extra', gruppe: 'coop', hent: hentCoop, param: 'extra', lenke: COOP + 'extra', avis: true, butikk: '2458' },
  { id: 'mega', navn: 'Coop Mega', gruppe: 'coop', hent: hentCoop, param: 'coop-mega', lenke: COOP + 'coop-mega', avis: true, butikk: '4559' },
  { id: 'prix', navn: 'Coop Prix', gruppe: 'coop', hent: hentCoop, param: 'coop-prix', lenke: COOP + 'coop-prix', avis: true, butikk: '2633' },
  { id: 'obs', navn: 'Obs', gruppe: 'coop', hent: hentCoop, param: 'obs', lenke: COOP + 'obs' },
  { id: 'marked', navn: 'Coop Marked og Matkroken', gruppe: 'coop', hent: hentCoop, param: 'coop-marked-matkroken', lenke: COOP + 'coop-marked-matkroken', avis: true, butikk: '4526' },
  { id: 'meny', navn: 'Meny', gruppe: 'ng', hent: hentNorgesgruppen, lenke: 'https://meny.no/varer/tilbud' },
  { id: 'spar', navn: 'Spar', gruppe: 'ng', hent: hentNorgesgruppen, lenke: 'https://spar.no/varer/tilbud' },
  { id: 'joker', navn: 'Joker', gruppe: 'ng', hent: hentNorgesgruppen, lenke: 'https://joker.no/varer/tilbud' },
  { id: 'kiwi', navn: 'Kiwi', gruppe: 'kiwi', hent: hentKiwi, avis: true, lenke: 'https://kiwi.no/' },
  { id: 'rema', navn: 'Rema 1000', gruppe: 'rema', hent: hentRema, lenke: 'https://www.rema.no/kampanjer/' },
];
// KIWIs kundeavis hentes for ett postnummer. Avisen kan være ulik rundt i landet.
const POSTNUMMER = '0010';
// Økes når lesingen av Kiwi-avisen endres, slik at samme avis leses på nytt.
const KIWI_LESER = 2;
// Et tilbud som ikke er sett på så mange dager, regnes som avsluttet (tåler at en kjøring feiler).
const DAGER_FØR_AVSLUTTET = 2;

function idag() {
  // TILBUD_DATO brukes bare til å prøve hva som skjer på en annen dag.
  if (/^\d{4}-\d\d-\d\d$/.test(process.env.TILBUD_DATO || '')) return process.env.TILBUD_DATO;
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

// Tilbudssiden til Coop sier ikke hvilken uke den gjelder. Det gjør kundeavisen til en butikk i kjeden.
async function coopUke(side, kjede, dato) {
  if (!kjede.butikk) return null;
  try {
    const svar = await side.context().request.get('https://kundeavis.coop.no/aviser/?id=' + kjede.butikk, { timeout: 30000, maxRedirects: 0 });
    if (svar.status() !== 200) return null;
    const html = await svar.text();
    const uke = html.match(/"issue"\s*:\s*"(\d{1,2})"/);
    const tid = html.match(/"time"\s*:\s*"(\d{2})\.(\d{2})\.(\d{4})\s*-\s*(\d{2})\.(\d{2})\.(\d{4})/);
    if (!uke || !tid) return null;
    const avis = { uke: Number(uke[1]), start: `${tid[3]}-${tid[2]}-${tid[1]}`, tom: `${tid[6]}-${tid[5]}-${tid[4]}` };
    const lengde = dagerMellom(avis.start, avis.tom);
    if (!(lengde >= 0 && lengde <= 14) || Math.abs(dagerMellom(dato, avis.start)) > 14) return null;
    return avis;
  } catch (e) {
    return null;
  }
}

async function hentCoop(side, kjede, dato, forrige, modus) {
  let avis = await coopUke(side, kjede, dato);
  const lagret = (forrige.aviser || {})[kjede.id];
  // Viser butikken en avis som ikke er hentet før?
  const nyAvis = !!avis && !(lagret && lagret.uke === avis.uke && lagret.start === avis.start);
  // Når det bare letes etter nye aviser, hentes ikke en avis som alt er hentet.
  if (modus.kommende && !nyAvis) return null;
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
  if (!avis) return tilbud;

  // Butikkavisen og tilbudssiden byttes ikke nødvendigvis i samme øyeblikk. Derfor sammenlignes listen med det som
  // sist ble lagret som denne ukens tilbud.
  const nå = new Set(forrige.tilbud.filter(t => t.kjede === kjede.id && !(t.start && t.start > dato)).map(t => t.id + '|' + t.pristekst));
  const like = tilbud.filter(t => nå.has(t.id + '|' + t.pristekst)).length / tilbud.length;
  console.log(`${kjede.navn}: butikkavisen sier uke ${avis.uke} (${avis.start} til ${avis.tom}). ${Math.round(like * 100)} % av tilbudene er like forrige henting.`);
  if (nyAvis && nå.size && like >= 0.7 && (lagret || avis.start > dato)) {
    // Butikkavisen er byttet, men tilbudssiden viser fortsatt den forrige. Prøv igjen ved neste henting.
    console.log(`${kjede.navn}: tilbudssiden viser fortsatt forrige avis.`);
    if (modus.kommende) return null;
    if (!(lagret && lagret.tom >= dato)) return tilbud;
    for (const t of tilbud) { t.start = lagret.start; t.tom = lagret.tom; }
    return tilbud;
  }
  if (!nyAvis && avis.start <= dato && nå.size && like < 0.3 && dagerMellom(dato, avis.tom) <= 1) {
    // Tilbudssiden er byttet til neste uke rett før ukeskiftet, men butikkavisen henger igjen.
    avis = { uke: avis.uke % 53 + 1, start: plussDager(avis.tom, 1), tom: plussDager(avis.tom, 7) };
    console.log(`${kjede.navn}: tilbudssiden ser ut til å vise neste uke allerede. Lagres som kommende.`);
  }
  for (const t of tilbud) { t.start = avis.start; t.tom = avis.tom; }
  return { tilbud, avis };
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
    // Noe kan ligge over knappen (en dialog eller et banner). Da trykkes den med JavaScript i stedet.
    if (forsøk === 0) await mer.click({ timeout: 10000 }).catch(() => mer.evaluate(b => b.click()).catch(() => {}));
    else { await side.keyboard.press('Escape').catch(() => {}); await mer.evaluate(b => b.click()).catch(() => {}); }
    const kom = await side.waitForFunction(([sel, n]) => document.querySelectorAll(sel).length > n, [RAD, antall], { timeout: 20000 }).then(() => true, () => false);
    if (kom) { forsøk = 0; continue; }
    if (++forsøk >= 4) break;
    await side.waitForTimeout(3000);
  }
  // En halv liste skal ikke lagres som om resten av tilbudene var over.
  const funnet = await side.locator(RAD).count();
  if (ventet && funnet < ventet * 0.9) {
    // Skriv hva som var i veien, så det er lettere å finne ut av neste gang.
    const hva = await side.evaluate(() => {
      const b = [...document.querySelectorAll('button')].find(x => /vis flere/i.test(x.textContent));
      if (!b) return 'fant ingen «Vis flere»-knapp';
      const r = b.getBoundingClientRect(), over = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2);
      const dialog = document.querySelector('[role="dialog"], dialog[open], [aria-modal="true"]');
      return `knapp ${b.disabled ? 'deaktivert' : 'aktiv'}, ${Math.round(r.width)}×${Math.round(r.height)}; øverst: ${over ? (over.tagName + '.' + String(over.className).slice(0, 60)) : 'ingenting'}` +
        (dialog ? `; dialog: ${dialog.textContent.trim().slice(0, 120)}` : '');
    }).catch(e => 'ukjent (' + e.message + ')');
    throw new Error(`fikk bare ${funnet} av ${ventet} varer (${hva})`);
  }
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
    if (flere && (flere[3] || /[.,]\d\d$/.test(flere[2]) || tall(flere[2]) > Number(flere[1]))) {   // «5 for 40 kr», «4 for 79,90»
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
      // Adressen til varen i nettbutikken, uten domenet.
      ...(/^\/varer\/[\w\/%.-]+$/.test(r.href) ? { lenke: r.href } : {}),
    });
  }
  return tilbud;
}

// Rema 1000: kampanjesidene på rema.no. Varene ligger som en liste i sidens egne data. Kundeavisen deres leveres
// av Tjek, som ikke tillater automatisk henting, så den røres ikke. Sidene hentes som ren tekst, uten at skriptene
// på siden kjøres. «Last pris» er faste lave priser og ikke tilbud, så den siden hoppes over.
const REMA_IKKE = ['last-pris'];
function remaLister(html) {
  // Next.js legger dataene i biter: self.__next_f.push([1,"…"])
  const biter = [...html.matchAll(/self\.__next_f\.push\(\[1,("(?:[^"\\]|\\.)*")\]\)/g)].map(m => JSON.parse(m[1]));
  const tekst = biter.join('');
  const lister = [];
  for (const m of tekst.matchAll(/"feed":\{/g)) {
    const start = m.index + m[0].length - 1;
    let dybde = 0, iStreng = false, slutt = -1;
    for (let i = start; i < tekst.length; i++) {
      const c = tekst[i];
      if (iStreng) { if (c === '\\') i++; else if (c === '"') iStreng = false; }
      else if (c === '"') iStreng = true;
      else if (c === '{') dybde++;
      else if (c === '}' && --dybde === 0) { slutt = i; break; }
    }
    if (slutt === -1) continue;
    try { lister.push(JSON.parse(tekst.slice(start, slutt + 1))); } catch (e) { /* ikke en vareliste */ }
  }
  return lister.filter(l => Array.isArray(l.products));
}
// Rema oppgir en varegruppe («Frukt (Ubearbeidet)», «Sukkervarer»). Den brukes når varenavnet ikke sier nok.
function remaKategori(navn, gruppe) {
  const kat = fraNavn(navn, gruppe);
  if (kat !== 'Annet') return kat;
  const g = String(gruppe || '').toLowerCase();
  if (/frukt|grønnsak|grønt|potet/.test(g) && !/hermetikk/.test(g)) return 'Frukt og grønt';
  if (/sukkervarer|sjokolade|snacks|godteri/.test(g)) return 'Snacks og godteri';
  return 'Annet';
}
async function hentRema(side, kjede, dato) {
  const hentTekst = async adresse => {
    const svar = await side.context().request.get(adresse, { timeout: 60000 });
    if (!svar.ok()) throw new Error(`${adresse} svarte ${svar.status()}`);
    return svar.text();
  };
  const forside = await hentTekst(kjede.lenke);
  const sider = [...new Set([...forside.matchAll(/href="\/kampanjer\/([a-z0-9-]+)\/?"/g)].map(m => m[1]))].filter(s => !REMA_IKKE.includes(s)).slice(0, 10);
  if (!sider.length) throw new Error('fant ingen kampanjesider');
  const stor = s => s.charAt(0) + s.slice(1).toLowerCase();
  const sett = new Set();
  const tilbud = [];
  for (const navn of sider) {
    await side.waitForTimeout(1500);
    const lister = remaLister(await hentTekst(kjede.lenke + navn + '/'));
    for (const liste of lister) {
      const grupper = new Map((liste.groups || []).map(g => [g.id, g.name]));
      // Noen lister blander tilbud med varer til vanlig pris. Da tas bare de med førpris.
      const medFør = liste.products.filter(v => v.previousPrice).length;
      const alt = medFør === 0 || medFør >= liste.products.length * 0.8;
      for (const v of liste.products) {
        if (!v || !v.id || !v.name || !v.price || sett.has(v.id) || (!alt && !v.previousPrice)) continue;
        const pris = tall(`${v.price.kroner},${v.price.ore || '00'}`);
        if (!Number.isFinite(pris) || pris <= 0) continue;
        sett.add(v.id);
        // «240g - 66,25 kr. kg», «pr. kg - 89,00 kr. kg» eller bare «49,83 kr. kg»
        const deler = rens(v.unitText).split(' - ');
        const enhetspris = (deler[deler.length - 1].match(/^(\d[\d.,]*) kr\. ?([a-zæøå]+)$/i) || []);
        const mengde = deler.length > 1 && !/^pr\./i.test(deler[0]) ? deler[0] : '';
        const perKilo = /^pr\. ?kg/i.test(rens(v.priceSuffix));
        const før = v.previousPrice ? tall(v.previousPrice) : null;
        tilbud.push({
          kjede: kjede.id, id: 'rema-' + v.id, tittel: stor(rens(v.name)) + (mengde ? ', ' + mengde : ''), vare: '',
          enhet: perKilo ? 'pr. kg' : enhetspris[1] ? `${enhetspris[1]} kr/${enhetspris[2].toLowerCase()}` : '',
          pris, antall: 1, pristekst: visPris(pris) + (/pant/i.test(v.priceSuffix || '') ? ' + pant' : ''),
          for: før && før > pris ? før : null, stk: null, tom: null,
          kat: remaKategori(v.name, grupper.get(v.groupId)), lenke: '/kampanjer/' + navn + '/',
        });
      }
    }
  }
  return tilbud;
}

// Mandagen i en uke med ukenummer. Året er det som gir en dato nærmest i dag.
function mandagIUke(uke, idagDato) {
  const år = Number(idagDato.slice(0, 4));
  let best = null;
  for (const å of [år - 1, år, år + 1]) {
    const fjerde = new Date(Date.UTC(å, 0, 4));
    const mandag = new Date(fjerde.getTime() + ((uke - 1) * 7 - (fjerde.getUTCDay() + 6) % 7) * 86400000).toISOString().slice(0, 10);
    if (best === null || Math.abs(dagerMellom(idagDato, mandag)) < Math.abs(dagerMellom(idagDato, best))) best = mandag;
  }
  return best;
}
function plussDager(d, n) {
  return new Date(Date.parse(d) + n * 86400000).toISOString().slice(0, 10);
}

// KIWI har kundeavisen som PDF. Adressen til ukens avis gis av nettstedet når man oppgir postnummer.
async function hentKiwi(side, kjede, dato, forrige) {
  await side.goto(kjede.lenke, { waitUntil: 'domcontentloaded', timeout: 60000 });
  const svar = await side.evaluate(async nr => {
    const r = await fetch('/api/kundeavis?postCode=' + nr);
    return r.ok ? r.json() : { status: r.status };
  }, POSTNUMMER);
  if (!svar || typeof svar.url !== 'string') throw new Error('fant ikke kundeavisen for ' + POSTNUMMER + (svar && svar.status ? ` (HTTP ${svar.status})` : ''));
  // Samme adresse betyr samme avis som sist. Da trengs det ikke å laste den ned på nytt.
  const nokkel = svar.url + '|' + KIWI_LESER;
  const lagret = (forrige.aviser || {})[kjede.id];
  if (lagret && lagret.nokkel === nokkel) return null;
  const adresse = new URL(svar.url, kjede.lenke);
  if (adresse.host !== new URL(kjede.lenke).host) throw new Error('kundeavisen ligger på en uventet adresse: ' + adresse.host);
  const fil = await side.context().request.get(adresse.href, { timeout: 120000 });
  if (!fil.ok()) throw new Error(`kundeavisen svarte HTTP ${fil.status()}`);
  const data = await fil.body();
  if (data.subarray(0, 5).toString('latin1') !== '%PDF-') throw new Error('kundeavisen er ikke en PDF');
  const tilbud = tilbudFraKiwiAvis(await lesAvis(data), kjede, dato);
  const første = tilbud.find(t => t.start);
  return { tilbud, avis: { nokkel, start: første ? første.start : null, tom: første ? plussDager(første.start, 6) : null } };
}

function tilbudFraKiwiAvis(avis, kjede, dato) {
  // Er oppsettet i avisen endret, skal det heller feile enn å lagre en halv liste.
  if (avis.varer.length < 20 || avis.varer.length < avis.prislapper * 0.8) {
    throw new Error(`klarte bare å lese ${avis.varer.length} varer av ${avis.prislapper} prislapper i kundeavisen`);
  }
  // Avisen gjelder mandag til søndag i uken som står på den, og legges ofte ut noen dager før.
  const start = avis.uke ? mandagIUke(avis.uke, dato) : null;
  const slutt = start ? plussDager(start, 6) : null;
  const stor = s => s.charAt(0) + s.slice(1).toLowerCase();
  const sett = new Set();
  const tilbud = [];
  for (const v of avis.varer) {
    // «pr. kg 71,07» til slutt er kiloprisen. Står det bare «pr. kg», er det prisen i prislappen som gjelder per kilo.
    let tekst = rens(v.tekst), enhet = '';
    const m = tekst.match(/(?:^|,?\s+)pr\. ?(kg|l|stk|m)\.?(?:\s+(\d[\d.,]*(?:\s*-\s*\d[\d.,]*)?))?$/i) || tekst.match(/^pr\. ?([a-zæøå]+)\.?()$/i);
    if (m) {
      tekst = tekst.slice(0, m.index).replace(/[,\s]+$/, '');
      enhet = m[2] ? `${m[2].replace(/\s/g, '')} kr/${m[1].toLowerCase()}` : 'pr. ' + m[1].toLowerCase();
    } else if (/^Pr\. ?(kg|l)\b/i.test(v.merke)) {
      enhet = v.merke.toLowerCase();
    }
    const tittel = stor(rens(v.navn)) + (tekst ? ', ' + tekst.replace(/^Ca\b/, 'ca') : '');
    // Avisen har ikke strekkoder. Varen kjennes igjen på navnet, så samme vare får samme id fra uke til uke.
    const id = 'kiwi-' + tittel.toLowerCase().replace(/æ/g, 'ae').replace(/ø/g, 'o').replace(/å/g, 'a')
      .normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 80);
    const pristekst = visPris(v.pris) + (v.pant ? ' + pant' : '');
    if (sett.has(id + '|' + pristekst)) continue;   // forsiden gjentar varer fra resten av avisen
    sett.add(id + '|' + pristekst);
    const før = v.før && v.før[0] > v.pris ? v.før[0] : null;   // «Før 16,90-24,90»: den laveste brukes
    tilbud.push({
      kjede: kjede.id, id, tittel, vare: '', enhet, pris: v.pris, antall: 1, pristekst, for: før, stk: null,
      tom: v.til ? sluttdato(v.til.dag, v.til.mnd, dato) : slutt, start,
      side: v.side,   // siden i kundeavisen, så nettsiden kan vise til den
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
    if (t.kat) v.kat = t.kat;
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
  if (process.argv[2] === '--kiwi-fil') {
    const tilbud = tilbudFraKiwiAvis(await lesAvis(fs.readFileSync(process.argv[3])), KJEDER.find(k => k.id === 'kiwi'), idag());
    for (const t of tilbud) { t.kat = fraNavn(t.vare, t.tittel); t.spart = prosentSpart(t); }
    console.log(JSON.stringify(tilbud, null, 1));
    return;
  }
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
  // «kiwi» eller andre kjedenavn: hent bare dem. «--kommende»: se bare etter neste ukes kundeaviser.
  const valg = process.argv.slice(3);
  const modus = { kommende: valg.includes('--kommende') };
  const bare = valg.filter(v => !v.startsWith('--'));
  const delvis = modus.kommende || bare.length > 0;
  const aviser = { ...(forrige.aviser || {}) };
  const hoppet = new Set();
  let nytt = 0;
  for (const kjede of KJEDER) {
    const behold = () => alle.push(...forrige.tilbud.filter(t => t.kjede === kjede.id && (!t.tom || t.tom >= dato)).map(({ fra, ...t }) => t));
    const harNesteUke = aviser[kjede.id] && aviser[kjede.id].start > dato;
    if ((bare.length && !bare.includes(kjede.id)) || (modus.kommende && (!kjede.avis || harNesteUke))) {
      hoppet.add(kjede.id);
      behold();
      continue;
    }
    try {
      const svar = await kjede.hent(side, kjede, dato, forrige, modus);
      if (svar === null) {
        // Ingen ny avis siden sist. Det som er lagret, gjelder fortsatt.
        console.log(`${kjede.navn}: ingen ny avis`);
        if (modus.kommende) hoppet.add(kjede.id);
        behold();
        await side.waitForTimeout(1500);
        continue;
      }
      const tilbud = Array.isArray(svar) ? svar : svar.tilbud;
      if (tilbud.length === 0) throw new Error('ingen tilbud funnet');
      console.log(`${kjede.navn}: ${tilbud.length} tilbud`);
      nytt++;
      if (kjede.avis) {
        // En ny kundeavis kan komme før den gjelder. Da beholdes forrige avis til den går ut. Det samme gjelder
        // tilbud som varer lenger enn avisen de sto i («helt fram til 31. desember»).
        const gjelderNå = t => !t.start || t.start <= dato;
        const nyStart = tilbud.find(t => t.start && t.start > dato);
        const avisTom = !Array.isArray(svar) && svar.avis ? svar.avis.tom : null;
        const gamle = forrige.tilbud.filter(t => t.kjede === kjede.id && gjelderNå(t) && (!t.tom || t.tom >= dato) &&
          (nyStart || (t.tom && avisTom && t.tom > avisTom)) &&
          !tilbud.some(n => n.id === t.id && (n.pristekst === t.pristekst || gjelderNå(n))));
        if (gamle.length) console.log(`${kjede.navn}: beholder ${gamle.length} tilbud fra forrige avis`);
        // Tilbud uten sluttdato går ut når den nye avisen begynner å gjelde.
        tilbud.push(...gamle.map(({ fra, ...t }) => (t.tom ? t : { ...t, tom: plussDager(nyStart.start, -1) })));
      }
      if (!Array.isArray(svar) && svar.avis) aviser[kjede.id] = { ...svar.avis, hentet: dato };
      alle.push(...tilbud);
    } catch (e) {
      // Behold det som lå der fra før for denne kjeden, så en feil ikke ser ut som at tilbudene tok slutt.
      feil.push(`${kjede.navn}: ${e.message.split('\n')[0]}`);
      feilet.add(kjede.id);
      behold();
    }
    await side.waitForTimeout(1500);
  }
  await nettleser.close();

  if (delvis && nytt === 0 && feil.length === 0) {
    console.log('Ingenting nytt. Dataene er urørt.');
    return;
  }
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

  // Tilbud som ikke har begynt å gjelde ennå, kommer i historikken først når de gjelder.
  oppdaterHistorikk(historikk, alle.filter(t => !feilet.has(t.kjede) && !hoppet.has(t.kjede) && !(t.start && t.start > dato)), dato);

  // «fra» er første dag i den sammenhengende perioden tilbudet har vært sett.
  const medFra = alle.map(t => {
    const p = [...(historikk.varer[t.id]?.perioder || [])].reverse().find(p => p.kjede === t.kjede && p.pristekst === t.pristekst);
    return { ...t, fra: p ? p.fra : dato };
  });

  const aktive = {
    // «oppdatert» er siste dag alt ble hentet. Kjøringer som bare ser etter nye aviser, endrer den ikke.
    oppdatert: delvis && forrige.oppdatert ? forrige.oppdatert : dato,
    kjeder: KJEDER.map(k => ({ id: k.id, navn: k.navn, lenke: k.lenke, ...(k.avis ? { avis: true } : {}) })),
    aviser,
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
