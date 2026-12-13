#!/usr/bin/env node
// Forskning på egne strategier: kjører strategier år for år på utviklingsperioden 2018–2023, med de samme lysene
// som historikken (hentes og lagres av historikk.js). Prøveperioden 2024 og fram til i dag vises bare med --prove.
// Den skal brukes én gang per ferdig versjon. Justerer man etter den, er den ikke lenger en ærlig prøve.
//
//   node trading/bot/forsk.js egen-v1-4h skilpadde-4h            utviklingsperioden
//   node trading/bot/forsk.js egen-v1-4h --prove                 prøveperioden (bare når versjonen er låst)
//   node trading/bot/forsk.js egen-v1-4h --sett innLengde=80     prøv andre innstillinger (overstyrer param)
//   node trading/bot/forsk.js egen-v3-4h --mynter LTCUSDT,ADAUSDT,NEOUSDT,XLMUSDT
//        samme på andre mynter enn dem boten handler (Bitcoin brukes da bare som marked). Lysene hentes fra
//        data-api.binance.vision første gang og lagres i hurtiglageret. Se «Våre egne strategier» i README.md.
'use strict';

const fs = require('fs');
const os = require('os');
const path = require('path');
const M = require('../js/motor.js');
const H = require('./historikk.js');

const UTV = [Date.UTC(2018, 0, 1), Date.UTC(2024, 0, 1)];
const LYS = process.env.TRADING_LYS || path.join(os.homedir(), '.cache', 'skuff-trading-lys');
const INNSTILLINGER = process.env.TRADING_INNSTILLINGER || path.join(__dirname, '..', 'innstillinger.json');

function lesLys(syms) {
  const ut = {};
  for (const s of syms) {
    ut[s] = [];
    for (let y = 2017; y <= new Date().getUTCFullYear(); y++) {
      const f = path.join(LYS, `${s}-15m-${y}.json`);
      if (fs.existsSync(f)) ut[s].push(...JSON.parse(fs.readFileSync(f, 'utf8')).lys);
    }
    if (!ut[s].length) throw new Error(`Fant ikke lys for ${s} i ${LYS}. Kjør node trading/bot/historikk.js <mappe> først.`);
  }
  return ut;
}

// Lys for andre mynter, hentet i strategiens eget intervall og lagret i hurtiglageret (fornyes etter et døgn).
async function hentEkstra(syms, ivs) {
  const { hentLys } = require('./marked.js');
  const ut = {};
  for (const iv of ivs) {
    ut[iv] = {};
    for (const s of syms) {
      const f = path.join(LYS, `ekstra-${s}-${iv}.json`);
      if (fs.existsSync(f) && Date.now() - fs.statSync(f).mtimeMs < 864e5) { ut[iv][s] = JSON.parse(fs.readFileSync(f, 'utf8')); continue; }
      const lys = await hentLys(s, iv, { fra: Date.UTC(2017, 7, 1), til: Date.now() });
      fs.mkdirSync(LYS, { recursive: true });
      fs.writeFileSync(f, JSON.stringify(lys));
      ut[iv][s] = lys;
    }
  }
  return ut;
}

function kjor(ider, valg) {
  const ekte = M.medStandard(JSON.parse(fs.readFileSync(INNSTILLINGER, 'utf8')));
  const cfg = M.flett(M.utenNodstopp(ekte), { startkapital: 1e10 });
  const syms = valg.ekstra ? Object.keys(Object.values(valg.ekstra)[0]) : cfg.mynter;
  const rader = lesLys(valg.ekstra ? ['BTCUSDT'] : syms);
  const sisteVanlig = Math.min(...Object.values(rader).map(r => r[r.length - 1][0]));
  const slutt = sisteVanlig - (sisteVanlig % 864e5);
  const [fra, til] = valg.prove ? [UTV[1], slutt] : UTV;
  const filtre = Object.fromEntries(syms.map(s => [s, { steg: 0, minVerdi: 1e-12 }]));
  const data = {};
  const pst = x => (x == null ? '–' : `${(x * 100).toFixed(0)} %`).padStart(8);
  const aar = [];
  for (let y = new Date(fra).getUTCFullYear(); Date.UTC(y, 0, 1) < til; y++) aar.push(y);
  console.log(`${valg.prove ? 'PRØVEPERIODEN' : 'Utviklingsperioden'} ${M.osloDato(fra)} til ${M.osloDato(til)}`);
  console.log(''.padEnd(24) + aar.map(y => String(y).padStart(8)).join('') + '     total   største fall  handler');
  let ref = null;
  for (const id of ider) {
    const st = M.lagStrategi(id, valg.sett ? { [id]: valg.sett } : cfg.overstyr);
    if (!st) { console.log(`${id}: finnes ikke`); continue; }
    const ivMs = st.ivMs;
    if (!data[st.intervall]) {
      data[st.intervall] = {};
      if (valg.ekstra) for (const s of syms) data[st.intervall][s] = valg.ekstra[st.intervall][s].filter(x => x.t + ivMs <= til);
      else for (const s of syms) data[st.intervall][s] = H.sammenslaa(rader[s], ivMs).filter(x => x.t + ivMs <= til);
    }
    const alle = valg.ekstra ? Object.assign({ BTCUSDT: H.sammenslaa(rader.BTCUSDT, ivMs).filter(x => x.t + ivMs <= til) }, data[st.intervall]) : undefined;
    const r = M.backtest(data[st.intervall], cfg, st, { fra, til, filtre, alle });
    const ved = t => { let v = r.kurve[0]; for (const p of r.kurve) { if (p[0] > t) break; v = p; } return v; };
    const perAar = aar.map(y => { const a = ved(Date.UTC(y, 0, 1)), b = ved(Math.min(Date.UTC(y + 1, 0, 1), til)); return [b[1] / a[1] - 1, b[2] / a[2] - 1]; });
    console.log(id.padEnd(24) + perAar.map(x => pst(x[0])).join('') + pst(r.stat.avkastning) + pst(r.stat.maksNedgang).padStart(15) + String(r.stat.handler).padStart(9));
    ref = ref || perAar.map(x => x[1]).concat([r.stat.refAvkastning]);
  }
  if (ref) console.log('kjøp og hold'.padEnd(24) + ref.slice(0, -1).map(pst).join('') + pst(ref[ref.length - 1]));
}

if (require.main === module) {
  const arg = process.argv.slice(2);
  const sett = {};
  arg.forEach((a, i) => { if (a === '--sett') for (const kv of (arg[i + 1] || '').split(',')) { const [k, v] = kv.split('='); if (k) sett[k] = +v; } });
  const iM = arg.indexOf('--mynter');
  const mynter = iM >= 0 ? (arg[iM + 1] || '').split(',').map(x => x.trim().toUpperCase()).filter(Boolean) : null;
  const ider = arg.filter((a, i) => !a.startsWith('--') && arg[i - 1] !== '--sett' && arg[i - 1] !== '--mynter');
  if (!ider.length || (mynter && !mynter.length)) { console.log('Bruk: node trading/bot/forsk.js <strategi-id> [flere id-er] [--prove] [--sett navn=verdi,...] [--mynter A,B,...]'); process.exit(1); }
  (async () => {
    const valg = { prove: arg.includes('--prove'), sett: Object.keys(sett).length ? sett : null };
    if (mynter) valg.ekstra = await hentEkstra(mynter, [...new Set(ider.map(id => (M.lagStrategi(id) || {}).intervall).filter(Boolean))]);
    kjor(ider, valg);
  })().catch(e => { console.error(e.message); process.exit(1); });
}

module.exports = { kjor, hentEkstra };
