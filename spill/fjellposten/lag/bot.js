// Testkjøreren: søker seg fram til en rask tur på hver bane, og skriver turene til turer.js. Kjør: node spill/fjellposten/lag/bot.js [bane …] [--bredde n] [--prov (lagrer ikke)] [--kjapp (bare ett søk per bane)]
// Den beviser at banen kan fullføres, og turen er den maskinen kjører i spillet. Søket prøver åtte knappevalg i små steg og beholder de beste, med fem ulike vektinger.
const M = require('../motor.js'), Baner = require('../baner.js'), fs = require('fs'), path = require('path'), { Worker, isMainThread, workerData, parentPort } = require('worker_threads');
function finn(b, bredde, steg = 12, fart = .22, maks = 9000) {
  const bane = new M.Bane(b), mal = b.spor ? [...b.spor.map(q => ({ p: q, i: q[2] ?? -2 })), { p: b.maal, i: -1 }] : [...(b.rekke || b.brev.map((_, i) => i)).map(i => ({ p: b.brev[i], i })), { p: b.maal, i: -1 }]; if (!b.spor) for (const r of b.rute || []) mal.splice(r[2] || 0, 0, { p: r, i: -2 });
  const rest = [0]; for (let i = mal.length - 1; i > 0; i--) rest.unshift(rest[0] + Math.hypot(mal[i].p[0] - mal[i - 1].p[0], mal[i].p[1] - mal[i - 1].p[1])); // veien som gjenstår etter hvert mål
  const poeng = n => { const t = n.t, q = mal[n.m].p, d = Math.hypot(t.x - q[0], t.y - q[1]), opp = t.c * t.g[1] - t.s * t.g[0]; return -(rest[n.m] * 1.0 + d) + fart * (t.vx * t.vx + t.vy * t.vy) ** .5 + opp * .8 - Math.abs(t.w) * .12; };
  let lag = [{ t: new M.Tur(bane), m: 0, f: null, k: null }], best = null;
  for (let s = 0; s * steg < maks && lag.length; s++) {
    const nye = new Map();
    for (const n of lag) for (const k of [1, 9, 5, 0, 8, 4, 2, 17]) {
      if (k === 17 && n.k === 17) continue; const t = n.t.kopi(); let m = n.m, slutt = 0;
      for (let i = 0; i < steg; i++) { t.tikkFrem(k === 17 ? (i ? 1 : 17) : k); if (t.krasj) break; while (m < mal.length - 1 && (mal[m].i >= 0 ? t.brev[mal[m].i] : (mal[m].p[4] ? t.y < mal[m].p[1] && Math.abs(t.x - mal[m].p[0]) < mal[m].p[3] : Math.hypot(t.x - mal[m].p[0], t.y - mal[m].p[1]) < (mal[m].p[3] || 2.5)))) m++; if (t.ferdig) { slutt = i + 1; break; } }
      if (t.krasj) continue; const ny = { t, m, f: n, k, slutt }; if (t.ferdig) { if (!best || t.tikk < best.t.tikk) best = ny; continue; }
      ny.p = poeng(ny); const nk = `${m},${t.vei},${Math.round(t.x * 2)},${Math.round(t.y * 2)},${Math.round(t.c * 4)},${Math.round(t.s * 4)},${Math.round(t.vx)},${Math.round(t.vy)},${Math.round(t.w / 1.5)}`, g = nye.get(nk); if (!g || g.p < ny.p) nye.set(nk, ny);
    }
    if (best) break; lag = [...nye.values()].sort((a, c) => c.p - a.p).slice(0, bredde);
    if (s * steg % 1200 === 0 && process.env.PRAT) console.log(b.id, s * steg / 100 + 's', 'mål', lag[0] && lag[0].m, lag[0] && [lag[0].t.x, lag[0].t.y].map(v => v.toFixed(1)).join());
    finn.lengst = lag[0] || finn.lengst;
  }
  if (!best) { const l = finn.lengst; return { feil: `kom til mål ${l.m} av ${mal.length}, x ${l.t.x.toFixed(1)} y ${l.t.y.toFixed(1)}` }; }
  const kn = []; for (let n = best; n.f; n = n.f) { const a = []; for (let i = 0; i < (n.slutt || steg); i++) a.push(n.k === 17 ? (i ? 1 : 17) : n.k); kn.unshift(...a); }
  return { tid: best.t.tikk, tur: M.pakk(kn) };
}
if (!isMainThread && workerData.id) { const t0 = Date.now(), b = Baner.find(x => x.id === workerData.id); let best = null; for (const [s, f] of workerData.bare ? [[12, .3]] : [[12, .22], [12, .6], [9, .1], [16, .3], [14, 1]]) { const r = finn(b, workerData.bredde, s, f); if (!best || r.tur && (best.feil || r.tid < best.tid)) best = r; } parentPort.postMessage({ id: b.id, ...best, brukt: Date.now() - t0 }); }
else if (require.main === module) (async () => {
  const a = process.argv.slice(2), i = a.indexOf('--bredde'), bredde = i >= 0 ? +a.splice(i, 2)[1] : 400, prov = a.includes('--prov'), bare = a.includes('--kjapp'), hvem = Baner.filter(b => !a.filter(x => x[0] !== '-').length || a.includes(b.id)), ut = path.join(__dirname, '../turer.js'), ko = [...hvem], svar = {}; let g = {}; try { g = require(ut); } catch { }
  const lagre = (b, r) => { // etter hver bane, så en avbrutt kjøring ikke er bortkastet. En gammel tur beholdes når den fortsatt virker og er raskere
    const for_ = g[b.id] && M.kjor(new M.Bane(b), M.pakkUt(g[b.id])); if (for_ && for_.ferdig && for_.tikk <= r.tid) return; g[b.id] = r.tur;
    fs.writeFileSync(ut, `// Laget av lag/bot.js, ikke rett for hånd. Maskinens tur på hver bane, som knappetrykk.\n(function (rot) { const Turer = ${JSON.stringify(Object.fromEntries(Baner.filter(b => g[b.id]).map(b => [b.id, g[b.id]])), null, 1)};\nif (typeof module !== 'undefined' && module.exports) module.exports = Turer; else rot.Turer = Turer; })(typeof self !== 'undefined' ? self : globalThis);\n`);
  };
  await Promise.all(Array.from({ length: Math.max(1, require('os').cpus().length - 1) }, async () => { while (ko.length) { const b = ko.shift(), r = await new Promise((ok, nei) => { const w = new Worker(__filename, { workerData: { id: b.id, bredde, bare } }); w.once('message', ok); w.once('error', nei); }); svar[b.id] = r; if (!prov && r.tur) lagre(b, r); console.log(b.id.padEnd(9), r.feil || (r.tid / 100).toFixed(2) + ' s, ' + r.tur.length + ' tegn', `(${(r.brukt / 1000).toFixed(1)} s)`); } }));
})();
module.exports = { finn };
