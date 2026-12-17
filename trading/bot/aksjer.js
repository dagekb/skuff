#!/usr/bin/env node
// Aksjer og valutaer (eieren ba om dem 17. desember 2026): de samme strategiene på døgnlys, fra 1. januar 2018 til i dag.
// Holdes helt adskilt fra kryptoen og fra hverandre: resultatene skrives til <datamappe>/aksjer/historikk/ eller
// <datamappe>/valuta/historikk/ i samme form som kryptohistorikken (se historikk.js), og dashbordet viser dem bare i
// sin egen modus.
//
// Aksjene: Equinor og tolv store amerikanske aksjer og fond (alle unntatt Equinor kan handles som tokeniserte aksjer
// på Binance). Valutaene: de ekte valutaene som kan handles mot USDT på Binance. Kursene er døgnlys fra Yahoo Finance
// (åpent, uten nøkkel), fordi kursene på Binance starter for sent (aksjene i juni 2026, valutaene fra 2020 til 2026).
// Aksjene er justert for utbytte og splitt (som om utbyttet ble kjøpt inn igjen). Equinor er EQNR på New York-børsen,
// i USD. Valutaer som Yahoo oppgir som USD i valutaen (TRY=X), snus til valutaens pris i USD. Lysene før 2018 brukes
// bare til indikatorene. Markedsfilteret der strategiene ellers ser på Bitcoin: SPY for aksjene, euroen for valutaene.
//
//   node trading/bot/aksjer.js <datamappe> [--valuta] [--tving]
'use strict';

const path = require('path');
const M = require('../js/motor.js');
const historikk = require('./historikk.js');

const DAG = 864e5;
const FRA = Date.UTC(2012, 0, 1);   // god tid til de lange snittene (opptil 600 døgn) før 2018

const MARKEDER = {
  aksjer: { liste: M.AKSJER, marked: M.AKSJE_MARKED, filter: 'S&P 500' },
  valuta: { liste: M.VALUTAER, marked: M.VALUTA_MARKED, filter: 'euroen' }
};

function vent(ms) { return new Promise(r => setTimeout(r, ms)); }

// Handelsdagen i børsens egen tidssone, som midnatt UTC (New York åpner 14.30 UTC, valutaene i London ved midnatt).
function dagFor(sek, sone) {
  const [a, m, d] = new Intl.DateTimeFormat('en-CA', { timeZone: sone || 'UTC', year: 'numeric', month: '2-digit', day: '2-digit' })
    .format(new Date(sek * 1000)).split('-').map(Number);
  return Date.UTC(a, m - 1, d);
}

// Døgnlys for én aksje eller valuta: [[t, o, h, l, c, v], ...] med t = midnatt UTC for handelsdagen. Bare hele dager.
// x: { yahoo | ticker, omvendt }.
async function hentYahoo(x, naa) {
  const navn = x.yahoo || x.ticker;
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(navn)}` +
    `?period1=${Math.floor(FRA / 1000)}&period2=${Math.floor(naa / 1000)}&interval=1d&events=div%2Csplit`;
  let feil;
  for (let forsok = 0; forsok < 4; forsok++) {
    try {
      const svar = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (skuff-trading)' }, signal: AbortSignal.timeout(20000) });
      if (!svar.ok) throw new Error(`HTTP ${svar.status}`);
      const j = await svar.json();
      const r = j && j.chart && j.chart.result && j.chart.result[0];
      if (!r || !r.timestamp) throw new Error('Tomt svar');
      const valuta = r.meta && r.meta.currency;
      if (valuta && valuta !== (x.omvendt ? x.ticker : 'USD')) throw new Error(`${navn} er i ${valuta}`);
      const sone = r.meta && r.meta.exchangeTimezoneName;
      const q = r.indicators.quote[0], adj = r.indicators.adjclose && r.indicators.adjclose[0].adjclose;
      const ut = [];
      for (let i = 0; i < r.timestamp.length; i++) {
        let [o, h, l, c] = [q.open[i], q.high[i], q.low[i], q.close[i]];
        if ([o, h, l, c].some(y => y == null || !(y > 0))) continue;
        const t = dagFor(r.timestamp[i], sone);
        if (t + DAG > naa) continue;                                     // dagens lys er ikke ferdig
        const f = adj && adj[i] > 0 ? adj[i] / c : 1;                     // utbytte og splitt
        if (x.omvendt) [o, h, l, c] = [1 / o, 1 / l, 1 / h, 1 / c];        // USD i valutaen -> valutaen i USD
        const p = y => +(y * f).toPrecision(8);
        if (ut.length && ut[ut.length - 1][0] === t) ut.pop();
        ut.push([t, p(o), p(Math.max(h, o, c)), p(Math.min(l, o, c)), p(c), q.volume[i] || 0]);
      }
      if (ut.length < 500) throw new Error(`Bare ${ut.length} lys`);
      return x.omvendt || x.yahoo ? utenFeilkurser(ut) : ut;   // bare valutaene: aksjene kan svinge så mye på ekte
    } catch (e) { feil = e; await vent(2000 * (forsok + 1)); }
  }
  throw new Error(`Fikk ikke hentet ${navn} fra Yahoo: ${feil.message}`);
}

// Valutakursene hos Yahoo har enkelte feil (f.eks. rand 15. november 2024: 14,86 mellom 18,2 og 18,2). Et lys som avviker
// over 10 % fra begge naboene, mens naboene er nær hverandre, tas bort. Ekte hopp (devalueringer) blir stående, for der
// følger neste dag etter. Brukes ikke på aksjene, der slike hopp kan være ekte (mars 2020).
function utenFeilkurser(rader) {
  const ln = (a, b) => Math.abs(Math.log(a / b));
  return rader.filter((x, i) => {
    const f = rader[i - 1], n = rader[i + 1];
    return !(f && n && ln(x[4], f[4]) > 0.1 && ln(x[4], n[4]) > 0.1 && ln(n[4], f[4]) < 0.03);
  });
}

async function hentAlle(liste, naa) {
  const ut = {};
  for (const a of liste) { ut[a.sym] = await hentYahoo(a, naa); await vent(400); }
  return ut;
}

// valg.marked: 'aksjer' (standard) eller 'valuta'.
function kjor(mappe, valg = {}) {
  const naa = valg.naa || Date.now();
  const marked = valg.marked || 'aksjer', m = MARKEDER[marked];
  return historikk.kjor(mappe, {
    tving: valg.tving, naa, mynter: m.liste.map(a => a.sym), mappe: path.join(marked, 'historikk'),
    ider: M.strategiIder(marked), intervaller: ['1d'], lysMs: DAG, fyllRef: true,
    rader: valg.rader, hentRader: () => hentAlle(m.liste, naa),
    alle: data => Object.assign({}, data, { BTCUSDT: data[m.marked] }),
    grunnTekst: g => g.replace(/\bBitcoin\b/g, m.filter)
  });
}

if (require.main === module) {
  const arg = process.argv.slice(2);
  const mappe = path.resolve(arg.find(a => !a.startsWith('--')) || path.join(__dirname, '..', 'data'));
  kjor(mappe, { tving: arg.includes('--tving'), marked: arg.includes('--valuta') ? 'valuta' : 'aksjer' })
    .catch(e => { console.error('Feil:', e.stack || e.message); process.exit(1); });
}

module.exports = { kjor, hentYahoo, dagFor, utenFeilkurser };
