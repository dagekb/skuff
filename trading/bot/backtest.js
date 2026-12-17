#!/usr/bin/env node
// Backtest av alle strategiene over de siste 90, 180 og 365 dagene, med ekte kurser fra Binance.
// Hver strategi starter med startkapitalen i hver periode. Resultatene lagres i <datamappe>/backtest/:
//   oversikt.json   tall og en liten kurve per strategi og periode (til tabellen på dashbordet)
//   <strategi>.json  verdikurve, resultat per mynt og alle handlene per periode (til siden for strategien)
//
//   node trading/bot/backtest.js <datamappe>            kjører bare om forrige backtest er over 20 timer gammel
//   node trading/bot/backtest.js <datamappe> --tving    kjører uansett
'use strict';

const fs = require('fs');
const path = require('path');
const M = require('../js/motor.js');
const marked = require('./marked.js');
const { tilDager, pakk, SKALA } = require('./historikk.js');

const TRADING = path.join(__dirname, '..');
const INNSTILLINGER = process.env.TRADING_INNSTILLINGER || path.join(TRADING, 'innstillinger.json');
const PERIODER = [90, 180, 365];
const OPPVARMING = 300;          // lys før perioden, så indikatorene (EMA 200 osv.) er klare
const DAG = 864e5;

function skrivJson(fil, data) {
  const tekst = JSON.stringify(data, (k, v) => {
    if (typeof v !== 'number') return v;
    if (!Number.isFinite(v)) return null;
    return Number.isInteger(v) ? v : +v.toPrecision(7);
  });
  fs.writeFileSync(fil + '.tmp', tekst);
  fs.renameSync(fil + '.tmp', fil);
}

// Plukker høyst n punkter jevnt fordelt, og alltid det siste.
function tynn(liste, n) {
  if (liste.length <= n) return liste.slice();
  const ut = [];
  for (let i = 0; i < n - 1; i++) ut.push(liste[Math.floor((i * (liste.length - 1)) / (n - 1))]);
  ut.push(liste[liste.length - 1]);
  return ut;
}

function kortStat(s, konto, kurve, grense) {
  return {
    avkastning: s.avkastning, refAvkastning: s.refAvkastning, sluttverdi: s.sluttverdi, handler: s.handler,
    vunnet: s.vunnet, tapt: s.tapt, treff: s.treff, profittfaktor: s.profittfaktor, resultat: s.resultat, gebyr: s.gebyr,
    maksNedgang: s.maksNedgang, snittHoldMin: s.snittHoldMin, snittGevinst: s.snittGevinst, snittTap: s.snittTap,
    nodstopp: M.nodstoppTid(kurve, grense), aapne: Object.keys(konto.posisjoner).length
  };
}

// Handlene lagres som rader (se KOLONNER), så filene blir små nok til å hentes på mobil.
const KOLONNER = ['tid', 'symbol', 'side', 'pris', 'antall', 'verdi', 'gebyr', 'grunn', 'resultat', 'resultatPst', 'holdtMin', 'stopp', 'mal', 'short'];
function handelRad(h) { return KOLONNER.map(k => (h[k] === undefined ? null : h[k])); }

async function hentAlt(syms, iv, naa, dager) {
  const ivMs = M.INTERVALL_MS[iv];
  const lange = Math.max(0, ...Object.values(M.FAMILIER).filter(f => !f.intervaller || f.intervaller.includes(iv)).map(f => f.lysTrengs || 0));
  const fra = naa - dager * DAG - Math.max(OPPVARMING, lange) * ivMs;
  const ut = {};
  await Promise.all(syms.map(async s => {
    ut[s] = (await marked.hentLys(s, iv, { fra, til: naa })).filter(x => x.tSlutt < naa);
  }));
  return ut;
}

async function kjor(mappe, valg = {}) {
  const ekte = M.medStandard(JSON.parse(fs.readFileSync(INNSTILLINGER, 'utf8')));
  ekte.laan = 0;      // backtestene er uten lån, som papirhandelen (lån finnes bare i historikken)
  const cfg = M.utenNodstopp(ekte);   // hele perioden vises; når nødstoppen ville slått inn, står i «nodstopp»
  const ut = path.join(mappe, 'backtest');
  fs.mkdirSync(ut, { recursive: true });
  const oversiktFil = path.join(ut, 'oversikt.json');
  const naa = valg.naa || Date.now();
  if (!valg.tving && fs.existsSync(oversiktFil)) {
    try {
      const gammel = JSON.parse(fs.readFileSync(oversiktFil, 'utf8'));
      const mangler = (valg.ider || M.strategiIder()).filter(id => !gammel.strategier || !gammel.strategier[id]);
      const harSolo = Object.values(gammel.strategier || {}).every(o => o.p && o.p[365] && o.p[365].solo) && fs.existsSync(path.join(ut, 'solo.json'));
      const sammeMynter = JSON.stringify(gammel.mynter) === JSON.stringify(cfg.mynter) && harSolo;
      if (!sammeMynter) console.log('Myntene er endret (eller tallene for hver mynt alene mangler): kjører backtesten nå.');
      if (naa - gammel.laget < 20 * 36e5 && !mangler.length && sammeMynter) { console.log('Backtesten er under 20 timer gammel. Hopper over (bruk --tving).'); return null; }
      if (mangler.length) console.log(`Nye strategier (${mangler.join(', ')}): kjører backtesten nå.`);
    } catch (e) { /* lages på nytt */ }
  }
  const t0 = Date.now();
  const syms = cfg.mynter;
  const filtre = valg.filtre || await marked.hentFiltre(syms);
  const maks = Math.max(...PERIODER);
  const oversikt = {
    laget: naa, perioder: PERIODER, mynter: syms, startkapital: cfg.startkapital, gebyr: cfg.gebyr, slure: cfg.slure,
    risiko: ekte.risiko, kjopOgHold: {}, strategier: {}
  };
  // Døgntallene for hver mynt alene per periode (samme form som historikk/solo.json), til «Dine mynter» på dashbordet.
  const soloFil = { laget: naa, skala: SKALA, startkapital: cfg.startkapital, gebyr: cfg.gebyr, slure: cfg.slure, mynter: syms, perioder: {} };
  const ider = valg.ider || M.strategiIder();
  const etterIntervall = {};
  for (const id of ider) { const iv = M.lagStrategi(id).intervall; (etterIntervall[iv] = etterIntervall[iv] || []).push(id); }

  for (const [iv, liste] of Object.entries(etterIntervall)) {
    const data = valg.data ? valg.data[iv] : await hentAlt(syms, iv, naa, maks);
    const ivMs = M.INTERVALL_MS[iv];
    const sisteSlutt = Math.min(...syms.map(s => data[s][data[s].length - 1].t + ivMs));
    console.log(`${iv}: ${syms.map(s => `${s} ${data[s].length} lys`).join(', ')}`);
    // Kursen ved hvert døgnskifte i periodene (siste lukkede lys), til kjøp og hold.
    for (const p of PERIODER) {
      const start = sisteSlutt - p * DAG, ref = {};
      for (const s of syms) {
        const ut = new Array(p + 1).fill(null);
        let i = 0;
        for (let k = 0; k <= p; k++) {
          const grense = start + k * DAG;
          while (i < data[s].length && data[s][i].t + ivMs <= grense) i++;
          if (i > 0 && data[s][i - 1].t + ivMs > grense - DAG) ut[k] = +data[s][i - 1].c.toPrecision(6);
        }
        ref[s] = ut;
      }
      (soloFil.perioder[p] = soloFil.perioder[p] || {})[iv] = { start, dager: p, ref, s: {} };
    }
    for (const id of liste) {
      const strat = M.lagStrategi(id, cfg.overstyr);
      const ind = {};
      for (const s of syms) ind[s] = M.indikatorer(strat, data[s], s, data);
      const sStrat = M.soloStrategi(id, cfg.overstyr);
      const fil = {
        id, navn: strat.navn, familie: strat.familie, intervall: iv, type: strat.type, stil: strat.stil, kort: strat.kort,
        param: strat.param, forklaring: M.forklaring(strat), laget: naa, perioder: {}
      };
      const o = { navn: strat.navn, familie: strat.familie, intervall: iv, type: strat.type, stil: strat.stil, kort: strat.kort, p: {} };
      for (const p of PERIODER) {
        const fra = Math.ceil((sisteSlutt - p * DAG) / ivMs) * ivMs;
        const r = M.backtest(data, cfg, strat, { fra, til: sisteSlutt, filtre, ind });
        const stat = kortStat(r.stat, r.konto, r.kurve, ekte.risiko.maksNedgang);
        const pm = M.perMynt(r.handler);
        fil.perioder[p] = {
          fra, til: sisteSlutt, stat, perMynt: pm,
          kurve: tynn(r.kurve, 400),
          kolonner: KOLONNER,
          handler: r.handler.slice(-1200).map(handelRad), antallHandler: r.handler.length,
          aapne: Object.values(r.konto.posisjoner).map(x => ({ symbol: x.symbol, tid: x.tid, inngang: x.inngang, antall: x.antall, stopp: x.stopp, mal: x.mal }))
        };
        // m: per mynt [resultat i USD, handler, vunnet], så dashbordet kan vise bidraget per mynt i tabellen.
        const m = {};
        for (const s of Object.keys(pm)) m[s] = [Math.round(pm[s].resultat * 100) / 100, pm[s].handler, pm[s].vunnet];
        // solo: hver mynt alene med egen konto, [sluttverdi / startkapital, handler, vunnet].
        const solo = {}, sd = soloFil.perioder[p][iv].s[id] = {};
        for (const s of syms) {
          const rs = M.backtest({ [s]: data[s] }, cfg, sStrat, { fra, til: sisteSlutt, filtre, ind: { [s]: ind[s] } });
          const ps = M.perMynt(rs.handler)[s] || { handler: 0, vunnet: 0 };
          solo[s] = [+(rs.stat.sluttverdi / cfg.startkapital).toPrecision(5), ps.handler, ps.vunnet];
          const dt = tilDager(rs, p, sisteSlutt - p * DAG);
          for (const k of ['d', 'lo', 'n', 'w', 'f']) dt[k] = pakk(dt[k]);
          sd[s] = dt;
        }
        o.p[p] = Object.assign({}, stat, { spark: tynn(r.kurve, 60).map(x => x[1]), m, solo });
        if (iv === '1h' && !oversikt.kjopOgHold[p]) {
          oversikt.kjopOgHold[p] = { avkastning: r.stat.refAvkastning, spark: tynn(r.kurve, 60).map(x => x[2]), fra, til: sisteSlutt };
        }
      }
      oversikt.strategier[id] = o;
      skrivJson(path.join(ut, id + '.json'), fil);
    }
  }
  skrivJson(path.join(ut, 'solo.json'), soloFil);
  skrivJson(oversiktFil, oversikt);
  const beste = Object.entries(oversikt.strategier).sort((a, b) => b[1].p[365].avkastning - a[1].p[365].avkastning)[0];
  console.log(`Backtest av ${ider.length} strategier tok ${((Date.now() - t0) / 1000).toFixed(0)} s. ` +
    `Best over 365 dager: ${beste[0]} (${M.pst(beste[1].p[365].avkastning)}). Kjøp og hold: ${M.pst(oversikt.kjopOgHold[365] ? oversikt.kjopOgHold[365].avkastning : 0)}.`);
  return oversikt;
}

if (require.main === module) {
  const arg = process.argv.slice(2);
  const mappe = path.resolve(arg.find(a => !a.startsWith('--')) || path.join(TRADING, 'data'));
  kjor(mappe, { tving: arg.includes('--tving') }).catch(e => { console.error('Feil:', e.message); process.exit(1); });
}

module.exports = { kjor, tynn };
