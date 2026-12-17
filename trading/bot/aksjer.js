#!/usr/bin/env node
// Aksjene (eieren ba om dem 17. desember 2026): de samme strategiene på døgnlys for Equinor og tolv store amerikanske
// aksjer og fond, fra 1. januar 2018 til i dag. Holdes helt adskilt fra kryptoen: resultatene skrives til
// <datamappe>/aksjer/historikk/ i samme form som kryptohistorikken (se historikk.js), og dashbordet viser dem bare i
// aksjemodus.
//
// Kursene er døgnlys fra Yahoo Finance (åpent, uten nøkkel), justert for utbytte og splitt (som om utbyttet ble
// kjøpt inn igjen i aksjen). Equinor er EQNR på New York-børsen, i USD, så alt er i samme valuta. Lysene før 2018
// brukes bare til indikatorene. SPY (S&P 500) er markedsfilteret der strategiene ellers ser på Bitcoin.
//
//   node trading/bot/aksjer.js <datamappe> [--tving]
'use strict';

const path = require('path');
const M = require('../js/motor.js');
const historikk = require('./historikk.js');

const DAG = 864e5;
const FRA = Date.UTC(2012, 0, 1);   // god tid til de lange snittene (opptil 600 døgn) før 2018

function vent(ms) { return new Promise(r => setTimeout(r, ms)); }

// Døgnlys for én aksje: [[t, o, h, l, c, v], ...] med t = midnatt UTC for handelsdagen. Bare hele handelsdager.
async function hentAksje(sym, naa) {
  const url = `https://query1.finance.yahoo.com/v8/finance/chart/${encodeURIComponent(sym)}` +
    `?period1=${Math.floor(FRA / 1000)}&period2=${Math.floor(naa / 1000)}&interval=1d&events=div%2Csplit`;
  let feil;
  for (let forsok = 0; forsok < 4; forsok++) {
    try {
      const svar = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (skuff-trading)' }, signal: AbortSignal.timeout(20000) });
      if (!svar.ok) throw new Error(`HTTP ${svar.status}`);
      const j = await svar.json();
      const r = j && j.chart && j.chart.result && j.chart.result[0];
      if (!r || !r.timestamp) throw new Error('Tomt svar');
      if (r.meta && r.meta.currency && r.meta.currency !== 'USD') throw new Error(`${sym} er i ${r.meta.currency}, ikke USD`);
      const q = r.indicators.quote[0], adj = r.indicators.adjclose && r.indicators.adjclose[0].adjclose;
      const ut = [];
      for (let i = 0; i < r.timestamp.length; i++) {
        const [o, h, l, c, v] = [q.open[i], q.high[i], q.low[i], q.close[i], q.volume[i]];
        if ([o, h, l, c].some(x => x == null || !(x > 0))) continue;
        const t = Math.floor(r.timestamp[i] * 1000 / DAG) * DAG;
        if (t + DAG > naa) continue;                       // dagens lys er ikke ferdig
        const f = adj && adj[i] > 0 ? adj[i] / c : 1;       // utbytte og splitt
        const p = x => +(x * f).toPrecision(8);
        if (ut.length && ut[ut.length - 1][0] === t) ut.pop();
        ut.push([t, p(o), p(Math.max(h, o, c)), p(Math.min(l, o, c)), p(c), v || 0]);
      }
      if (ut.length < 500) throw new Error(`Bare ${ut.length} lys`);
      return ut;
    } catch (e) { feil = e; await vent(2000 * (forsok + 1)); }
  }
  throw new Error(`Fikk ikke hentet ${sym} fra Yahoo: ${feil.message}`);
}

async function hentAlle(naa) {
  const ut = {};
  for (const a of M.AKSJER) { ut[a.sym] = await hentAksje(a.ticker, naa); await vent(400); }
  return ut;
}

function kjor(mappe, valg = {}) {
  const naa = valg.naa || Date.now();
  const mynter = M.AKSJER.map(a => a.sym);
  return historikk.kjor(mappe, {
    tving: valg.tving, naa, mynter, mappe: path.join('aksjer', 'historikk'),
    ider: M.strategiIder('aksjer'), intervaller: ['1d'], lysMs: DAG, fyllRef: true,
    rader: valg.rader, hentRader: () => hentAlle(naa),
    alle: data => Object.assign({}, data, { BTCUSDT: data[M.AKSJE_MARKED] }),
    grunnTekst: g => g.replace(/\bBitcoin\b/g, 'S&P 500')
  });
}

if (require.main === module) {
  const arg = process.argv.slice(2);
  const mappe = path.resolve(arg.find(a => !a.startsWith('--')) || path.join(__dirname, '..', 'data'));
  kjor(mappe, { tving: arg.includes('--tving') }).catch(e => { console.error('Feil:', e.stack || e.message); process.exit(1); });
}

module.exports = { kjor, hentAksje };
