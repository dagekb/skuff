#!/usr/bin/env node
// Historikk: alle strategiene i én sammenhengende kjøring fra 1. januar 2018 til i dag, med ekte kurser fra Binance.
// Dashbordet bruker den til «År for år» og «Velg periode». Resultatene lagres i <datamappe>/historikk/:
//   aar.json    tall per strategi og år (og for hele perioden), til tabellen
//   dager.json  daglige tall per strategi (se periodeStat i js/motor.js), så dashbordet kan regne ut hvilken som helst periode
//   handler/<id>.json  alle handlene i den felles kontoen, med beløpene som andel av kontoen (til «Spol gjennom tiden»)
//   handler-solo/<id>.json  handlene med hver mynt alene i egen konto, beløpene som andel av den myntens konto
//                      (til «Alle bevegelser» når bare noen mynter er valgt)
//   utvalg/<mynter>/   felles konto for noen faste utvalg (alle unntatt én mynt, og BTC, ETH, XRP og BNB): aar.json,
//                      dager.json og mynter.json som over, og handler/<id>.json bare for våre egne strategier
//   bors-<navn>/       det samme en gang til med gebyrene til en annen børs (M.BORSER, f.eks. bors-nexo), uten lån
//   laan-<N>/          det samme en gang til med lån (N = 25, 50 eller 100 % av kontoen, se storrelse i motor.js):
//                      aar.json, dager.json, mynter.json, solo.json og utvalg/, og handlene bare for våre egne strategier
//
// Lysene (15 minutter, siden august 2017) hentes én gang og lagres i en egen mappe utenfor repoet, ett år per fil.
// Ferdige år hentes aldri på nytt; for inneværende år hentes bare det som er nytt. 1 time og 4 timer settes sammen
// av 15-minutterslysene (slik Binance gjør), så alle intervallene bygger på nøyaktig de samme kursene.
//
//   node trading/bot/historikk.js <datamappe> [--tving] [--lys <mappe>]
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const M = require('../js/motor.js');
const marked = require('./marked.js');

const TRADING = path.join(__dirname, '..');
const INNSTILLINGER = process.env.TRADING_INNSTILLINGER || path.join(TRADING, 'innstillinger.json');
const DAG = 864e5;
const KVARTER = 15 * 60000;
const FORSTE_LYS = Date.UTC(2017, 7, 1);   // Binance startet i august 2017
const START = Date.UTC(2018, 0, 1);        // tellingen starter her; lysene før brukes til indikatorene
const SKALA = 1e4;                         // ln(verdi) lagres som heltall × SKALA (0,01 % nøyaktighet)
const KJORE_KAPITAL = 1e10;                // stor konto, så tallene holder seg langt over null også for de verste

function skrivJson(fil, data) {
  fs.mkdirSync(path.dirname(fil), { recursive: true });
  fs.writeFileSync(fil + '.tmp', JSON.stringify(data));
  fs.renameSync(fil + '.tmp', fil);
}
function lesJson(fil) { try { return JSON.parse(fs.readFileSync(fil, 'utf8')); } catch (e) { return null; } }

// ---------- Lysene ----------

// Kjører høyst n jobber samtidig.
async function samtidig(jobber, n) {
  const ut = new Array(jobber.length);
  let i = 0;
  await Promise.all(Array.from({ length: Math.min(n, jobber.length) }, async () => {
    while (i < jobber.length) { const j = i++; ut[j] = await jobber[j](); }
  }));
  return ut;
}

// 15-minutterslys for ett symbol og ett år: [[t, o, h, l, c, v], ...]. Ferdige år lagres med ferdig: true.
async function lysForAar(lysMappe, sym, aar, naa) {
  const fil = path.join(lysMappe, `${sym}-15m-${aar}.json`);
  const gammel = lesJson(fil);
  if (gammel && gammel.ferdig) return { lys: gammel.lys, hentet: 0 };
  const aarStart = Math.max(Date.UTC(aar, 0, 1), FORSTE_LYS), aarSlutt = Date.UTC(aar + 1, 0, 1);
  const lys = gammel ? gammel.lys : [];
  const fra = lys.length ? lys[lys.length - 1][0] + KVARTER : aarStart;
  const til = Math.min(aarSlutt, naa);
  let hentet = 0;
  if (fra < til) {
    const nye = await marked.hentLys(sym, '15m', { fra, til: til - 1 });
    for (const x of nye) if (x.tSlutt < naa && x.t >= fra && x.t < aarSlutt) { lys.push([x.t, x.o, x.h, x.l, x.c, x.v]); hentet++; }
  }
  const ferdig = aarSlutt + KVARTER < naa;
  if (hentet || ferdig !== !!(gammel && gammel.ferdig) || !gammel) skrivJson(fil, { sym, aar, ferdig, lys });
  return { lys, hentet };
}

async function hentAlleLys(lysMappe, syms, naa) {
  const sisteAar = new Date(naa).getUTCFullYear();
  const jobber = [];
  for (const s of syms) for (let a = 2017; a <= sisteAar; a++) jobber.push(() => lysForAar(lysMappe, s, a, naa).then(r => ({ s, a, r })));
  const svar = await samtidig(jobber, 4);
  const ut = {};
  let hentet = 0;
  for (const s of syms) {
    const deler = svar.filter(x => x.s === s).sort((x, y) => x.a - y.a);
    ut[s] = [].concat(...deler.map(x => x.r.lys));
    hentet += deler.reduce((sum, x) => sum + x.r.hentet, 0);
  }
  return { lys: ut, hentet };
}

// Setter sammen lys i et lengre intervall (som Binance: første åpning, høyeste, laveste, siste lukking, sum volum).
function sammenslaa(rader, ivMs) {
  const ut = [];
  let cur = null;
  for (const [t, o, h, l, c, v] of rader) {
    const s = Math.floor(t / ivMs) * ivMs;
    if (!cur || cur.t !== s) {
      cur = { t: s, o, h, l, c, v, tSlutt: s + ivMs - 1 };
      ut.push(cur);
    } else {
      if (h > cur.h) cur.h = h;
      if (l < cur.l) cur.l = l;
      cur.c = c;
      cur.v += v;
    }
  }
  return ut;
}

// ---------- Kjøringen ----------

// Gjør en backtest om til døgntall (se periodeStat i motor.js).
function tilDager(r, D, start0 = START) {
  const S = SKALA, k0 = r.cfg.startkapital, START = start0;
  const sluttLn = new Array(D + 1).fill(null), lavLn = new Array(D).fill(Infinity);
  sluttLn[0] = 0;
  for (const [t, v] of r.kurve) {
    const k = Math.ceil((t - START) / DAG);    // punktet ved t hører til døgnet som slutter ved START + k døgn
    if (k < 1 || k > D) continue;
    const ln = Math.round(Math.log(Math.max(v, k0 * 1e-12) / k0) * S);   // med lån kan kontoen i verste fall gå i null
    sluttLn[k] = ln;
    if (ln < lavLn[k - 1]) lavLn[k - 1] = ln;
  }
  for (let k = 1; k <= D; k++) if (sluttLn[k] == null) sluttLn[k] = sluttLn[k - 1];
  const d = new Array(D), lo = new Array(D), n = new Array(D).fill(0), w = new Array(D).fill(0), f = new Array(D).fill(0);
  for (let k = 0; k < D; k++) {
    d[k] = sluttLn[k + 1] - sluttLn[k];
    const lav = Math.min(lavLn[k], sluttLn[k], sluttLn[k + 1]);
    lo[k] = sluttLn[k + 1] - lav;
  }
  const gebyr = new Array(D).fill(0);
  for (const h of r.handler) {
    const k = Math.floor((h.tid - START) / DAG);
    if (k < 0 || k >= D) continue;
    gebyr[k] += h.gebyr || 0;
    if (h.side === 'selg') { n[k]++; if (h.resultat > 0) w[k]++; }
  }
  for (let k = 0; k < D; k++) if (gebyr[k]) f[k] = Math.round((gebyr[k] / (k0 * Math.exp(sluttLn[k] / S))) * 1e6);
  const ut = { d, lo, n, w, f };
  // Med lån: renten på lånet per døgn (ppm av verdien ved døgnets start, som gebyrene), og for hele kjøringen
  // ls = [største lån / verdien, laveste dekning (verdier / lån, null uten lån), antall tvangssalg].
  if (r.laan) {
    const sum = new Array(D + 1).fill(null);
    sum[0] = 0;
    for (const p of r.kurve) {
      const k = Math.ceil((p[0] - START) / DAG);
      if (k >= 1 && k <= D) sum[k] = p[3] || 0;
    }
    for (let k = 1; k <= D; k++) if (sum[k] == null) sum[k] = sum[k - 1];
    ut.r = new Array(D).fill(0);
    for (let k = 0; k < D; k++) if (sum[k + 1] > sum[k]) ut.r[k] = Math.round(((sum[k + 1] - sum[k]) / (k0 * Math.exp(sluttLn[k] / S))) * 1e6);
    ut.ls = [+r.laan.maksAndel.toFixed(4), isFinite(r.laan.minNivaa) ? +r.laan.minNivaa.toFixed(3) : null, r.laan.tvang];
  }
  return ut;
}
// Listene i døgntallene (r bare med lån). Pakkes som tekst før de lagres.
const DAGTALL = ['d', 'lo', 'n', 'w', 'f', 'r'];
function pakkDager(dt) { for (const k of DAGTALL) if (Array.isArray(dt[k])) dt[k] = pakk(dt[k]); return dt; }

// Handlene i én sammenhengende kjøring. Kontoen er kunstig stor (KJORE_KAPITAL), så beløpene lagres som andel av
// kontoens verdi rett før handelen; dashbordet ganger dem med verdien i grafen den viser. r kan være en liste med
// kjøringer (én per mynt alene); da er andelen regnet av kontoen til kjøringen handelen kom fra.
// vekst: kontoens verdi rett før handelen delt på verdien ved start (1. januar 2018), så dashbordet kan regne ut kontoen
// nøyaktig ved handelen og ikke bare ved starten av døgnet (kursen kan falle mye i løpet av et døgn).
// Med lån får hver rad også lan: lånet (USDT) rett etter handelen, som andel av kontoens verdi rett før handelen.
const HANDEL_KOLONNER = ['tid', 'mynt', 'side', 'pris', 'andel', 'resultatAndel', 'resultatPst', 'stopp', 'mal', 'grunn', 'short', 'vekst'];
function tilHandler(r, syms, naa, grunnTekst) {
  const grunner = [], gi = {}, rader = [];
  const p = x => (x == null ? null : +(+x).toPrecision(6));
  const liste = Array.isArray(r) ? r : [r], medLaan = liste.some(kj => kj.laan);
  for (const kj of liste) {
    const kurve = kj.kurve;
    const hl = kj.handler.slice().sort((a, b) => a.tid - b.tid);
    let k = -1;
    for (const h of hl) {
      while (k + 1 < kurve.length && kurve[k + 1][0] < h.tid) k++;
      const v = k >= 0 ? kurve[k][1] : kj.cfg.startkapital;
      const g = grunnTekst ? grunnTekst(h.grunn || '') : h.grunn || '';
      if (!(g in gi)) { gi[g] = grunner.length; grunner.push(g); }
      rader.push([h.tid, syms.indexOf(h.symbol), h.side === 'kjop' ? 0 : 1, p(h.pris), +(h.verdi / v).toPrecision(4),
        h.resultat == null ? null : +(h.resultat / v).toPrecision(4), h.resultatPst == null ? null : +h.resultatPst.toFixed(4), p(h.stopp), p(h.mal), gi[g], h.short ? 1 : 0,
        +(v / kj.cfg.startkapital).toPrecision(8)]);
      if (medLaan) rader[rader.length - 1].push(h.lan > 0 ? +(h.lan / v).toPrecision(4) : 0);
    }
  }
  rader.sort((a, b) => a[0] - b[0] || a[2] - b[2]);
  return { laget: naa, start: START, mynter: syms, kolonner: medLaan ? HANDEL_KOLONNER.concat('lan') : HANDEL_KOLONNER, grunner, rader };
}

// Årene (og inneværende år hittil) som døgnindekser.
function aarListe(D) {
  const ut = [];
  for (let aar = 2018; ; aar++) {
    const a = Math.round((Date.UTC(aar, 0, 1) - START) / DAG);
    if (a >= D) break;
    const b = Math.min(D, Math.round((Date.UTC(aar + 1, 0, 1) - START) / DAG));
    ut.push({ aar, a, b, hittil: b < Math.round((Date.UTC(aar + 1, 0, 1) - START) / DAG) });
  }
  return ut;
}

// valg (brukes av aksjer.js): mynter (i stedet for innstillingene), mappe (under datamappen, standard «historikk»),
// hentRader (async, gir lysene når historikken skal regnes ut), lysMs (lengden på lysene i rader), intervaller,
// alle (lysene strategiene ser på som marked), fyllRef (bruk forrige kurs i døgn uten handel), grunnTekst.
// laanNivaa: lånenivåene (prosent av kontoen) som regnes ut i tillegg, hvert i sin undermappe laan-<N>/. Der kjøres
// alt en gang til med lån (valg.laan), og handlene lagres bare for våre egne strategier (de andre ville tatt mye plass).
// Med valg.barn (fra kommandolinjen) kjøres nivåene samtidig i hver sin prosess, ellers etter hverandre her.
// borser: andre børser (M.BORSER) som regnes ut i tillegg, hver i sin undermappe bors-<navn>/: alt en gang til med
// børsens gebyr (valg.bors), uten lån, og med handlene lagret som for lånenivåene.
async function kjor(mappe, valg = {}) {
  const ekte = M.medStandard(JSON.parse(fs.readFileSync(INNSTILLINGER, 'utf8')));
  if (valg.mynter) ekte.mynter = valg.mynter.slice();
  const laan = valg.laan > 0 ? +valg.laan : 0;
  const bors = !laan && valg.bors && valg.bors !== 'binance' && M.BORSER[valg.bors] ? valg.bors : null;
  if (bors) ekte.gebyr = Object.assign({}, ekte.gebyr, { taker: M.BORSER[bors].taker, maker: M.BORSER[bors].maker, bnbRabatt: false });
  const ekstra = !!(laan || bors);          // en ekstra kjøring i egen undermappe (lån eller en annen børs)
  const nivaaer = ekstra ? [] : (valg.laanNivaa || []).slice(), borser = ekstra ? [] : (valg.borser || []).slice();
  const cfg = M.flett(M.utenNodstopp(ekte), { startkapital: KJORE_KAPITAL, laan: laan / 100 });
  const ut = path.join(mappe, valg.mappe || 'historikk');
  const LYS = valg.lysMs || KVARTER;
  const aarFil = path.join(ut, 'aar.json');
  const naa = valg.naa || Date.now();
  if (!valg.tving) {
    const gammel = lesJson(aarFil);
    const mangler = gammel ? (valg.ider || M.strategiIder()).filter(id => !gammel.strategier || !gammel.strategier[id]) : [];
    const mf = lesJson(path.join(ut, 'mynter.json'));
    const sammeMynter = gammel && JSON.stringify(gammel.mynter) === JSON.stringify(cfg.mynter) && mf && mf.solo && fs.existsSync(path.join(ut, 'solo.json')) &&
      (valg.ider || M.strategiIder()).every(id => fs.existsSync(path.join(ut, 'handler', id + '.json')) && fs.existsSync(path.join(ut, 'handler-solo', id + '.json')));
    const sammeUtvalg = gammel && JSON.stringify((gammel.utvalg || []).map(u => u.mynter)) === JSON.stringify(utvalgFor(cfg.mynter, valg.utvalg).map(u => u.mynter));
    const sammeLaan = gammel && JSON.stringify(gammel.laanBedt || []) === JSON.stringify(nivaaer) && JSON.stringify(gammel.borsBedt || []) === JSON.stringify(borser);
    if (gammel && naa - gammel.laget < 20 * 36e5 && !mangler.length && sammeMynter && sammeUtvalg && sammeLaan) { console.log('Historikken er under 20 timer gammel. Hopper over (bruk --tving).'); return null; }
  }
  const t0 = Date.now();
  const syms = cfg.mynter;
  const lysMappe = valg.lys || process.env.TRADING_LYS || path.join(os.homedir(), '.cache', 'skuff-trading-lys');
  fs.mkdirSync(lysMappe, { recursive: true });
  let { lys: rader, hentet } = valg.rader ? { lys: valg.rader, hentet: 0 } : valg.hentRader ? { lys: await valg.hentRader(), hentet: 0 } : await hentAlleLys(lysMappe, syms, naa);
  console.log(`Lys: ${syms.map(s => `${s} ${rader[s].length}`).join(', ')} (${hentet} nye hentet) på ${((Date.now() - t0) / 1000).toFixed(0)} s`);

  // Lånenivåene: samme kjøring en gang til per nivå, med de samme lysene og det samme tidsstempelet. Fra
  // kommandolinjen går de i egne prosesser, startet nå, så de regner samtidig med denne (lysene ligger i hurtiglageret).
  let barnSvar = null;
  const t3 = Date.now();
  if (!ekstra) {
    for (const f of fs.existsSync(ut) ? fs.readdirSync(ut) : []) {
      if ((/^laan-\d+$/.test(f) && !nivaaer.includes(+f.slice(5))) || (/^bors-/.test(f) && !borser.includes(f.slice(5)))) fs.rmSync(path.join(ut, f), { recursive: true, force: true });
    }
    if (valg.barn && nivaaer.length) barnSvar = Promise.allSettled(nivaaer.map(n => barn(mappe, ['--laan', String(n)], naa, lysMappe)));
  }

  // Siste hele døgn som alle myntene har lys for.
  const sisteLys = Math.min(...syms.map(s => rader[s][rader[s].length - 1][0] + LYS));
  const D = Math.floor((sisteLys - START) / DAG);
  if (D < 2) throw new Error('For lite data');
  const slutt = START + D * DAG;
  // Uten minste ordre og avrunding til Binance sine steg: da gir kontoen samme prosent uansett størrelse, også for
  // strategier som taper nesten alt over flere år (ellers ville de bli stående fast under minste ordre).
  const filtre = Object.fromEntries(syms.map(s => [s, { steg: 0, minVerdi: 1e-12 }]));

  // Kursen ved hvert døgnskifte (lukkingen av siste 15-minutterslys før), til kjøp og hold.
  const ref = {};
  for (const s of syms) {
    const p = new Array(D + 1).fill(null);
    for (const [t, , , , c] of rader[s]) {
      const k = Math.ceil((t + LYS - START) / DAG);
      if (k >= 0 && k <= D && (t + LYS - START) % DAG === 0) p[k] = c;
      else if (valg.fyllRef && k < 0) p[0] = c;          // siste kurs før start (1. januar er børsene stengt)
    }
    // Helger og helligdager (aksjene): forrige kurs gjelder til neste handelsdag.
    if (valg.fyllRef) for (let k = 1; k <= D; k++) if (p[k] == null && p[k - 1] != null) p[k] = p[k - 1];
    // Døgnet før mynten fantes er null; åpningen av første lys brukes ved døgnskiftet den startet.
    ref[s] = p.map(x => (x == null ? null : +x.toPrecision(6)));
  }

  const dager = {
    laget: naa, start: START, dager: D, skala: SKALA, startkapital: ekte.startkapital, mynter: syms,
    gebyr: ekte.gebyr, slure: ekte.slure, risiko: ekte.risiko, ref, s: {}
  };
  if (laan) { dager.laan = laan; dager.laanRente = cfg.laanRente; }
  if (bors) dager.bors = bors;
  const ider = valg.ider || M.strategiIder();
  const perMynt = {}, solo = {}, soloD = {};
  // Felles konto for noen faste utvalg av myntene (alle unntatt én, og de fire største), så dashbordet kan vise samme
  // slags konto når man tar bort mynter. Handlene lagres bare for våre egne strategier (de andre ville tatt mye plass).
  const sett = utvalgFor(syms, valg.utvalg).map(u => ({ ...u, ut: path.join(ut, 'utvalg', u.mappe) }));
  fs.rmSync(path.join(ut, 'utvalg'), { recursive: true, force: true });
  const forste = Object.fromEntries(syms.map(s => [s, rader[s][0][0]]));
  const uArg = { syms, cfg, ekte, ider, slutt, D, naa, ref, forste, laan, bors };
  // Med lån eller en annen børs lagres handlene bare for våre egne strategier (på 4-timerslys, se M.handlerOveralt).
  const medHandler = strat => !ekstra || M.handlerOveralt(strat);
  const uReg = sett.length ? utvalgRegner({ ...uArg, sett, grunnTekst: valg.grunnTekst }) : null;
  let utvalgMs = 0;
  if (ekstra) for (const m of ['handler', 'handler-solo']) fs.rmSync(path.join(ut, m), { recursive: true, force: true });
  // Lysene for alle intervallene lages først. Da kan radene slippes (de tar like mye minne som 15-minutterslysene),
  // med mindre lånenivåene skal regnes ut i denne prosessen etterpå. Hvert intervall slippes når det er ferdig.
  const intervaller = (valg.intervaller || M.INTERVALLER).filter(iv => ider.some(id => M.lagStrategi(id).intervall === iv));
  const dataFor = Object.fromEntries(intervaller.map(iv => [iv, lagData(rader, syms, iv, slutt)]));
  if (ekstra || valg.barn || !(nivaaer.length || borser.length)) rader = null;
  for (const iv of intervaller) {
    const liste = ider.filter(id => M.lagStrategi(id).intervall === iv);
    const data = dataFor[iv];
    dataFor[iv] = null;
    const t1 = Date.now();
    for (const id of liste) {
      const strat = M.lagStrategi(id, cfg.overstyr);
      const ind = {};
      const alle = valg.alle ? valg.alle(data) : data;
      for (const s of syms) ind[s] = M.indikatorer(strat, data[s], s, alle);
      // Kjøpssignalene avhenger ikke av kontoen, så de regnes ut én gang og brukes i alle kjøringene av strategien.
      const signaler = {};
      const r = M.backtest(data, cfg, strat, { fra: START, til: slutt, filtre, ind, signaler });
      dager.s[id] = tilDager(r, D);
      if (medHandler(strat)) skrivJson(path.join(ut, 'handler', id + '.json'), tilHandler(r, syms, naa, valg.grunnTekst));
      perMynt[id] = myntAar(r, aarListe(D));
      // Hver mynt alene med sin egen konto, så dashbordet kan dele pengene likt på myntene man velger.
      const sStrat = M.soloStrategi(id, cfg.overstyr);
      solo[id] = {}; soloD[id] = {};
      const soloKjor = [];
      for (const s of syms) {
        const rs = M.backtest({ [s]: data[s] }, cfg, sStrat, { fra: START, til: slutt, filtre, ind: { [s]: ind[s] }, signaler });
        soloKjor.push(rs);
        solo[id][s] = soloAar(rs, aarListe(D), cfg.startkapital);
        soloD[id][s] = pakkDager(tilDager(rs, D));
      }
      if (medHandler(strat)) skrivJson(path.join(ut, 'handler-solo', id + '.json'), tilHandler(soloKjor, syms, naa, valg.grunnTekst));
      if (uReg) { const tu = Date.now(); uReg.strategi(id, strat, data, ind, signaler); utvalgMs += Date.now() - tu; }
    }
    console.log(`${iv}: ${liste.length} strategier på ${((Date.now() - t1) / 1000).toFixed(0)} s`);
  }

  // Tall per år og for hele perioden, regnet med samme funksjon som dashbordet bruker.
  const ov = skrivSett(ut, dager, perMynt, ider, ekte, forste, { solo });
  ov.utvalg = sett.map(u => ({ mappe: u.mappe, mynter: u.mynter }));
  // laan: i hovedmappen lånenivåene som er regnet ut (dashbordet lager bryteren av listen; laanBedt er dem det ble bedt
  // om, også de som eventuelt feilet); i laan-<N>/ nivået selv.
  // borser/borsBedt: det samme for de andre børsene (bors-<navn>/).
  if (laan) { ov.laan = laan; ov.laanRente = cfg.laanRente; ov.laanGrense = cfg.laanGrense; }
  else if (bors) ov.bors = bors;
  else { ov.laan = []; ov.laanBedt = nivaaer; ov.borser = []; ov.borsBedt = borser; }
  if (uReg) uReg.ferdig();
  const utvalgTid = (utvalgMs / 1000).toFixed(0);
  // Døgntallene for hver mynt alene (samme form som dager.json), så dashbordet kan regne ut alle tallene for myntene man velger.
  skrivJson(path.join(ut, 'solo.json'), Object.assign({
    laget: naa, start: START, dager: D, skala: SKALA, startkapital: ekte.startkapital, mynter: syms,
    gebyr: ekte.gebyr, slure: ekte.slure, ref, s: soloD
  }, laan ? { laan } : bors ? { bors } : {}));
  // aar.json i hovedmappen skrives til slutt, når lånenivåene er ferdige, så dashbordet ikke ser en liste med nivåer
  // som ikke er regnet ut.
  if (!ekstra) {
    if (barnSvar) {
      // Ett nivå som feiler, stopper ikke de andre: det blir stående utenfor listen (og prøves igjen ved neste kjøring).
      (await barnSvar).forEach((r, i) => { if (r.status === 'fulfilled') ov.laan.push(nivaaer[i]); else console.error(`Feil: lån ${nivaaer[i]} % ble ikke regnet ut: ${r.reason && r.reason.message}`); });
    } else {
      for (const n of nivaaer) { await kjor(mappe, Object.assign({}, valg, { laan: n, laanNivaa: [], mappe: path.join(valg.mappe || 'historikk', 'laan-' + n), rader, naa, tving: true })); ov.laan.push(n); }
    }
    if (nivaaer.length) console.log(`Lån ${ov.laan.join(', ')} % regnet ut på ${((Date.now() - t3) / 1000).toFixed(0)} s.`);
    // De andre børsene til slutt, én om gangen (lånenivåene er ferdige, så maskinen har minne til det).
    const t4 = Date.now();
    for (const b of borser) {
      try {
        if (valg.barn) await barn(mappe, ['--bors', b], naa, lysMappe);
        else await kjor(mappe, Object.assign({}, valg, { bors: b, laanNivaa: [], borser: [], mappe: path.join(valg.mappe || 'historikk', 'bors-' + b), rader, naa, tving: true }));
        ov.borser.push(b);
      } catch (e) { console.error(`Feil: ${M.BORSER[b] ? M.BORSER[b].navn : b} ble ikke regnet ut: ${e && e.message}`); if (!valg.barn) throw e; }
    }
    if (borser.length) console.log(`Andre børser (${ov.borser.map(b => M.BORSER[b].navn).join(', ')}) regnet ut på ${((Date.now() - t4) / 1000).toFixed(0)} s.`);
  }
  skrivJson(aarFil, ov);

  const beste = Object.entries(ov.strategier).sort((a, b) => b[1].hele.avkastning - a[1].hele.avkastning).slice(0, 3);
  const aar = ov.aar;
  if (sett.length && !ekstra) console.log(`Felles konto også for ${sett.length} utvalg på ${utvalgTid} s: ${sett.map(u => u.mappe).join(', ')}.`);
  console.log(`Historikk ${laan ? `med ${laan} % lån ` : bors ? `med gebyrene til ${M.BORSER[bors].navn} ` : ''}${aar[0].aar}–${aar[aar.length - 1].aar} (${D} døgn) tok ${((Date.now() - t0) / 1000).toFixed(0)} s. ` +
    `Best: ${beste.map(([id, o]) => `${id} ${M.pst(o.hele.avkastning)}`).join(', ')}. Kjøp og hold: ${M.pst(ov.kjopOgHold.hele)}.`);
  return ov;
}

// Ett lånenivå eller én annen børs i egen prosess (samme lys og samme tidsstempel som hovedkjøringen).
// Minnetak per prosess (MB). Uten tak lar Node haugen vokse til flere GB før den rydder, og fire prosesser samtidig
// bruker da mer enn maskinen har (16 GB hos GitHub). Med taket rydder den oftere og holder seg rundt 2,5 GB.
const MINNE_MB = 2304;
function barn(mappe, hva, naa, lysMappe) {
  return new Promise((ok, feil) => {
    const p = require('child_process').spawn(process.execPath, ['--max-old-space-size=' + MINNE_MB, __filename, mappe, ...hva, '--naa', String(naa), '--lys', lysMappe], { stdio: 'inherit' });
    p.on('error', feil);
    p.on('exit', kode => (kode === 0 ? ok() : feil(new Error('prosessen sluttet med kode ' + kode))));
  });
}

// Utvalgene som får egen felles konto: alle unntatt én (fra tre mynter), og BTC, ETH, XRP og BNB når alle er med.
// Mappenavnet er myntene uten «USDT», i samme rekkefølge som i innstillingene.
const FIRE = ['BTCUSDT', 'ETHUSDT', 'XRPUSDT', 'BNBUSDT'];
function utvalgFor(syms, valgt) {
  let liste = valgt;
  if (!liste) {
    liste = syms.length >= 3 ? syms.map(x => syms.filter(s => s !== x)) : [];
    if (syms.length > FIRE.length + 1 && FIRE.every(s => syms.includes(s))) liste.push(FIRE);
  }
  const sett = new Map();
  for (const u of liste) {
    const m = syms.filter(s => u.includes(s));
    if (m.length < 1 || m.length >= syms.length) continue;
    const mappe = m.map(s => s.replace(/USDT$/, '')).join('-');
    if (!sett.has(mappe)) sett.set(mappe, { mappe, mynter: m });
  }
  return [...sett.values()];
}

// Lysene for ett intervall, satt sammen av radene (til og med siste hele døgn).
function lagData(rader, syms, iv, slutt) {
  const ivMs = M.INTERVALL_MS[iv], data = {};
  for (const s of syms) data[s] = (iv === '15m' ? sammenslaa(rader[s], KVARTER) : sammenslaa(rader[s], ivMs)).filter(x => x.t + ivMs <= slutt);
  return data;
}

// Felles konto for hvert utvalg i a.sett: samme kjøring som for alle myntene, men bare med myntene i utvalget.
// Indikatorene regnes med alle myntene, så markedsfilteret (Bitcoin) er det samme.
function utvalgRegner(a) {
  const { syms, cfg, ekte, ider, slutt, D, naa, ref, forste } = a;
  const filtre = Object.fromEntries(syms.map(s => [s, { steg: 0, minVerdi: 1e-12 }]));
  const sett = a.sett.map(u => ({
    ...u, perMynt: {},
    dager: Object.assign({
      laget: naa, start: START, dager: D, skala: SKALA, startkapital: ekte.startkapital, mynter: u.mynter,
      gebyr: ekte.gebyr, slure: ekte.slure, risiko: ekte.risiko, ref: Object.fromEntries(u.mynter.map(s => [s, ref[s]])), s: {}
    }, a.laan ? { laan: a.laan, laanRente: cfg.laanRente } : a.bors ? { bors: a.bors } : {})
  }));
  return {
    // data og ind er lysene og indikatorene for alle myntene (regnet ut med alle myntene som marked, som i
    // hovedkjøringen), signaler er kjøpssignalene som alt er regnet ut.
    strategi(id, strat, data, ind, signaler) {
      for (const u of sett) {
        const d = {}, i = {};
        for (const s of u.mynter) { d[s] = data[s]; i[s] = ind[s]; }
        const ru = M.backtest(d, { ...cfg, mynter: u.mynter }, strat, { fra: START, til: slutt, filtre, ind: i, signaler });
        u.dager.s[id] = pakkDager(tilDager(ru, D));   // pakket med en gang (mange utvalg i minnet)
        u.perMynt[id] = myntAar(ru, aarListe(D));
        // Handlene lagres bare for våre egne strategier på 4-timerslys (de andre ville tatt mye plass på datagrenen).
        if (M.handlerOveralt(strat)) skrivJson(path.join(u.ut, 'handler', id + '.json'), tilHandler(ru, u.mynter, naa, a.grunnTekst));
      }
    },
    ferdig() { for (const u of sett) skrivSett(u.ut, u.dager, u.perMynt, ider, ekte, forste, { utvalg: true, laan: a.laan, bors: a.bors }); }
  };
}
function skrivSett(ut, dager, perMynt, ider, ekte, forste, ekstra) {
  const D = dager.dager, syms = dager.mynter, ref = dager.ref, naa = dager.laget;
  const aar = aarListe(D);
  const ov = {
    laget: naa, start: START, dager: D, slutt: START + D * DAG, startkapital: ekte.startkapital, mynter: syms, gebyr: ekte.gebyr, slure: ekte.slure,
    forste: Object.fromEntries(syms.map(s => [s, forste[s]])),
    aar, kjopOgHold: {}, strategier: {}
  };
  const H = dager;
  for (const y of aar) { const f = M.histRefFaktor(H, y.a, y.b); ov.kjopOgHold[y.aar] = f == null ? null : f - 1; }
  { const f = M.histRefFaktor(H, 0, D); ov.kjopOgHold.hele = f == null ? null : f - 1; }
  for (const id of ider) {
    if (!dager.s[id]) continue;
    const st = M.lagStrategi(id);
    const o = { navn: st.navn, familie: st.familie, intervall: st.intervall, type: st.type, aar: {} };
    for (const y of aar) o.aar[y.aar] = rund(M.periodeStat(H, id, y.a, y.b));
    o.hele = rund(M.periodeStat(H, id, 0, D));
    ov.strategier[id] = o;
  }
  if (ekstra.laan) ov.laan = ekstra.laan;
  if (ekstra.bors) ov.bors = ekstra.bors;
  for (const r of Object.values(dager.s)) { delete r.L; pakkDager(r); }
  skrivJson(path.join(ut, 'dager.json'), dager);
  // Myntens egen kursendring per år (fra første kurs i året, også når mynten kom på Binance midt i året).
  const kurs = {};
  for (const s of syms) {
    kurs[s] = {};
    for (const y of aar) {
      let a = y.a;
      while (a < y.b && !ref[s][a]) a++;
      if (a < y.b && ref[s][y.b]) kurs[s][y.aar] = +(ref[s][y.b] / ref[s][a] - 1).toFixed(4);
    }
  }
  const mf = { laget: naa, mynter: syms, aar: aar.map(y => y.aar), forklaring: MYNT_FORKLARING, kurs, strategier: perMynt };
  if (ekstra.solo) { mf.soloForklaring = SOLO_FORKLARING; mf.solo = ekstra.solo; }
  skrivJson(path.join(ut, 'mynter.json'), mf);
  if (ekstra.utvalg) skrivJson(path.join(ut, 'aar.json'), ov);
  return ov;
}

// Resultatet per mynt per år i den felles kontoen: summen av gevinst og tap på handler som ble avsluttet i året,
// delt på verdien ved årets start. Åpne handler ved nyttår telles året de selges, så summen over myntene kan avvike
// litt fra årets resultat. Per mynt og år: [bidrag, antall handler, antall med gevinst].
// Hver mynt alene: [verdien ved årets slutt / verdien ved årets start, handler, vunnet] per år. Før mynten kom på Binance
// står pengene som kontanter (faktor 1). 1 000 USD i én mynt fra 2018 ble til 1 000 × produktet av årene.
const SOLO_FORKLARING = 'solo: per strategi, mynt og år [vekstfaktor, handler, vunnet] med mynten alene i egen konto (kontanter til mynten kom på Binance).';
function soloAar(r, aar, start) {
  const ut = {}, kurve = r.kurve;
  let k = -1, forrige = start;
  const verdiVed = t => { while (k + 1 < kurve.length && kurve[k + 1][0] <= t) k++; return k >= 0 ? kurve[k][1] : start; };
  for (const y of aar) {
    const a = START + y.a * DAG, b = START + y.b * DAG;
    const v = verdiVed(b);
    let n = 0, w = 0;
    for (const h of r.handler) if (h.side === 'selg' && h.tid >= a && h.tid < b) { n++; if (h.resultat > 0) w++; }
    ut[y.aar] = [+(v / forrige).toPrecision(5), n, w];
    forrige = v;
  }
  return ut;
}
const MYNT_FORKLARING = 'Per strategi, mynt og år: [bidrag (gevinst og tap på avsluttede handler / verdien ved årets start), handler, vunnet]. kurs: myntens egen endring i året.';
function myntAar(r, aar) {
  const ut = {};
  const kurve = r.kurve;
  let k = 0;
  for (const y of aar) {
    const a = START + y.a * DAG, b = START + y.b * DAG;
    while (k + 1 < kurve.length && kurve[k + 1][0] <= a) k++;
    const start = kurve[k] ? kurve[k][1] : null;
    if (!start) continue;
    for (const h of r.handler) {
      if (h.side !== 'selg' || h.tid < a || h.tid >= b) continue;
      const m = ut[h.symbol] || (ut[h.symbol] = {});
      const x = m[y.aar] || (m[y.aar] = [0, 0, 0]);
      x[0] += h.resultat / start; x[1]++; if (h.resultat > 0) x[2]++;
    }
  }
  for (const m of Object.values(ut)) for (const x of Object.values(m)) x[0] = +x[0].toPrecision(4);
  return ut;
}

// Pakker en liste med heltall som tekst: «~N» er N nuller på rad (mange døgn uten handler), ellers tallet.
function pakk(liste) {
  const ut = [];
  for (let i = 0; i < liste.length;) {
    if (liste[i] === 0) { let j = i; while (j < liste.length && liste[j] === 0) j++; ut.push(j - i > 1 ? '~' + (j - i) : '0'); i = j; }
    else ut.push(String(liste[i++]));
  }
  return ut.join(',');
}

function rund(s) {
  if (!s) return s;
  const ut = {};
  for (const [k, v] of Object.entries(s)) ut[k] = typeof v === 'number' && !Number.isInteger(v) ? +v.toPrecision(6) : v;
  return ut;
}

// Startet uten minnetak: start på nytt med taket (det kan ikke settes etter at Node er startet).
function startMedMinnetak() {
  if (require('v8').getHeapStatistics().heap_size_limit <= MINNE_MB * 1.5 * 1048576 || process.env.TRADING_MINNETAK) return false;
  const p = require('child_process').spawn(process.execPath, ['--max-old-space-size=' + MINNE_MB, __filename, ...process.argv.slice(2)],
    { stdio: 'inherit', env: Object.assign({}, process.env, { TRADING_MINNETAK: '1' }) });
  p.on('error', e => { console.error('Feil:', e.message); process.exit(1); });
  p.on('exit', (kode, signal) => process.exit(kode == null ? (console.error('Feil: stoppet av ' + signal), 1) : kode));
  return true;
}

if (require.main === module && !startMedMinnetak()) {
  // --laan <N> eller --bors <navn>, og --naa <tid>, brukes når hovedkjøringen starter en ekstra kjøring i egen prosess (se barn).
  const arg = process.argv.slice(2), verdi = {}, frie = [];
  for (let i = 0; i < arg.length; i++) {
    if (['--lys', '--laan', '--bors', '--naa'].includes(arg[i])) verdi[arg[i].slice(2)] = arg[++i];
    else if (!arg[i].startsWith('--')) frie.push(arg[i]);
  }
  const lys = verdi.lys ? path.resolve(verdi.lys) : null;
  const mappe = path.resolve(frie[0] || path.join(TRADING, 'data'));
  const valg = +verdi.laan > 0
    ? { tving: true, lys, laan: +verdi.laan, naa: +verdi.naa || undefined, mappe: path.join('historikk', 'laan-' + +verdi.laan) }
    : verdi.bors
      ? { tving: true, lys, bors: verdi.bors, naa: +verdi.naa || undefined, mappe: path.join('historikk', 'bors-' + verdi.bors) }
      : { tving: arg.includes('--tving'), lys, naa: +verdi.naa || undefined, laanNivaa: M.LAAN_NIVAA, borser: M.BORS_EKSTRA, barn: true };
  kjor(mappe, valg).catch(e => { console.error('Feil:', e.stack || e.message); process.exit(1); });
}

module.exports = {
  tilHandler, kjor, sammenslaa, utvalgFor, tilDager, aarListe, pakk, hentAlleLys, lagData, START, SKALA };
