/* Lager pianoboka/js/sangbok.js: sangene i Sangboka som ikke er i leksjonene.  node pianoboka/lag/sangbok.js

   Kildene er sangkilder.js (listen, med nivå og hva venstre hånd gjør) og stykker.js (klaverstykker og slåtter med begge
   hender skrevet ut). Mange melodier hentes fra skolen/tegn/sanger.js, der de alt er kontrollert, med tekst og akkorder.
   Skriptet flytter sangen til riktig toneart, lager venstre hånd av akkordene, regner ut fingrene og kontrollerer alt.
   Id-ene er faste: endres de, mister barnet stjernene.
   Etterpå lager utgaver.js de andre utgavene av hver sang (js/utgaver.js): melodi, venstre hånd, med bass, med akkorder og to hender. */
const fs = require("fs"), path = require("path"), vm = require("vm"), R = path.join(__dirname, "..", "..");
const LK = ["F", "C", "G", "D", "A", "E", "B"], HT = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 }, rund = x => Math.round(x * 960) / 960;
const del = n => { const m = /^([A-G])(##|bb|#|b)?(-?\d)$/.exec(n); if (!m) throw new Error("Ukjent tone " + n); return m; };
const midi = n => { const [, b, f = "", o] = del(n); return (+o + 1) * 12 + HT[b] + (f[0] === "#" ? f.length : -f.length); };
// Kvintsirkelen: F = -1, C = 0, G = 1 … F# = 6, Bb = -2
const kvint = (b, f = "") => LK.indexOf(b) - 1 + 7 * (f[0] === "#" ? f.length : -f.length), fraKvint = k => { const i = ((k + 1) % 7 + 7) % 7, o = Math.floor((k + 1) / 7); return LK[i] + (o > 0 ? "#".repeat(o) : "b".repeat(-o)); };
function flyttTone(n, halve, kv) { const [, b, f] = del(n), m = midi(n) + halve, x = fraKvint(kvint(b, f) + kv), [bb, ff] = [x[0], x.slice(1)]; return x + ((m - HT[bb] - (ff[0] === "#" ? ff.length : -ff.length)) / 12 - 1); }
const flyttAkk = (a, kv) => a.replace(/^([A-G])(#|b)?/, (_, b, f) => fraKvint(kvint(b, f) + kv));
const AKK = { "": [0, 4, 7], m: [0, 3, 7], 7: [0, 4, 7, 10], m7b5: [0, 3, 6, 10], m7: [0, 3, 7, 10], maj7: [0, 4, 7, 11], dim: [0, 3, 6], sus4: [0, 5, 7], 6: [0, 4, 7, 9] };

// «C4:.5 D4+F4 r | …» til takter med { toner, d }
const lengde = d => { d = String(d).replace(/['>~^]/g, ""); if (!d) return 1; if (d === "t") return 1 / 3; const m = /^(\d+)\/(\d+)$/.exec(d), x = m ? m[1] / m[2] : +d; if (!(x > 0)) throw new Error("Ukjent lengde " + d); return x; };
const les = t => t.split("|").map(s => s.trim().split(/\s+/).filter(Boolean).map(x => { const [a, d] = x.split(":"); return { toner: a[0] === "r" ? [] : a.replace(/['>~^]/g, "").split("+").map(y => y.split("@")[0]), bue: /~/.test(x), d: d === undefined ? 1 : lengde(d) }; }));
// Toner med bindebue slås sammen til én lang tone. Svarer med hvilke toner (i rekkefølge) som ble borte, så stavelsen «_» kan fjernes.
function bindSammen(takter) {
  const borte = []; let forr = null, nr = -1; const ut = takter.map(l => l.filter(e => { if (e.toner.length) nr++; if (forr && forr.bue && e.toner.join() === forr.toner.join()) { forr.d = rund(forr.d + e.d); forr.bue = e.bue; borte.push(nr); return false; } forr = e; return true; })); return { ut, borte };
}
const tall = d => { const r = Math.round(d * 1e4) / 1e4; return r === 1 ? "" : ":" + String(r).replace(/^0\./, "."); };

/* ---------- Venstre hånd av akkordene ---------- */
// «G:1.5 D7» i én takt til [{ navn, d }]
function akktakt(s, L, forr) { const l = s.trim().split(/\s+/).filter(Boolean), uten = l.filter(x => !x.includes(":")).length, brukt = l.reduce((a, x) => a + (x.includes(":") ? +x.split(":")[1] : 0), 0); return l.map(x => { const [n, d] = x.split(":"); return { navn: n === "." ? forr : n, d: d ? +d : (L - brukt) / uten }; }); }
const TONE = (pc, rundt) => { let m = Math.round((rundt - pc) / 12) * 12 + pc; return m; };
function venstre(s, takter, art) {
  const L = s.L, tre = s.slagN === 8 && s.slagT % 3 === 0, stil = s.venstre, ut = []; let forr = null, sist = [48, 52, 55], sluttgrep = null;
  const navnPaa = (m, a) => { const g = /^([A-G])(#|b)?(.*)$/.exec(a), gk = kvint(g[1], g[2]), kl = { 0: 0, 3: -3, 4: 4, 5: -1, 7: 1, 6: -6, 9: 3, 10: -2, 11: 5 }[((m - midi(fraKvint(gk) + "4")) % 12 + 12) % 12]; const x = fraKvint(gk + kl), f = x.slice(1); return x + ((m - HT[x[0]] - (f[0] === "#" ? f.length : -f.length)) / 12 - 1); };
  takter.forEach((h, k) => {
    const lengde = h.reduce((a, e) => a + e.d, 0); if (s.opptakt && k === 0) { ut.push([{ toner: [], d: lengde }]); return; }
    const a = akktakt(s.akk[k - (s.opptakt ? 1 : 0)] || ".", L, forr); let t = 0; const rad = [];
    for (const q of a) {
      let d = Math.min(q.d, lengde - t); if (d <= .01) break; forr = q.navn; if (q.navn === "N") { rad.push({ toner: [], d: rund(d) }); t = rund(t + d); continue; } const g = /^([A-G])(#|b)?(maj7|m7b5|m7|m|7|dim|sus4|6)?/.exec(q.navn), pc = (HT[g[1]] + (g[2] === "#" ? 1 : g[2] === "b" ? -1 : 0) + 12) % 12, kl = AKK[g[3] || ""];
      // Høyre hånds laveste tone mens akkorden klinger: venstre hånd må ligge under
      let p = 0, lav = 99; for (const e of h) { if (p < t + d - .01 && p + e.d > t + .01) e.toner.forEach(n => { lav = Math.min(lav, midi(n)); }); p += e.d; }
      const tak = Math.min(62, lav - 1); sluttgrep = { pc, tak, navn: q.navn }; const N = m => navnPaa(m, q.navn), E = (l, x) => rad.push({ toner: l.map(N), d: rund(x) });
      let bass = TONE(pc, s.bass || 48); while (bass > tak - (stil === "bass" ? 0 : 7) && bass > 40) bass -= 12; if (bass < 36) bass += 12;
      // Grepet nærmest det forrige (tett akkord i en av omvendingene)
      const grep = (rundt, maks) => { const tre_ = kl.length > 3 ? [kl[0], kl[1], kl[3]] : kl, l = []; for (let o = 24; o < 72; o += 12) for (let i = 0; i < 3; i++) { const v = [0, 1, 2].map(j => { const kk = tre_[(i + j) % 3] + (i + j > 2 ? 12 : 0); return pc + o + kk; }); if (v[2] <= maks && v[0] >= 43) l.push(v); } l.sort((x, y) => avst(x, rundt) - avst(y, rundt)); return l[0] || [bass, bass + kl[1], bass + kl[2]]; }, avst = (x, y) => x.reduce((z, m, i) => z + Math.abs(m - y[i]), 0);
      const kv = bass + kl[2], kvint_ = kv > tak ? bass + kl[2] - 12 : kv;
      if (stil === "bass") E([bass], d);
      else if (stil === "bass2") { const u = tre ? 1.5 : 2; if (d >= 2 * u - .01) { E([bass], u); let r = d - u; E([kvint_ >= 36 ? kvint_ : kv], r); } else E([bass], d); }
      else if (stil === "kvint") E([bass, bass + kl[2]], d);
      else if (stil === "akkord") { const v = grep(sist, tak); sist = v; E(v, d); }
      else if (stil === "akkord2") { const v = grep(sist, tak), u = tre ? 1.5 : 2; sist = v; let r = d; while (r > .01) { const x = Math.min(u, r); E(v, x); r -= x; } }
      else if (stil === "vals") { const v = grep([48, 52, 55].map(x => x + 2), tak).filter(m => m % 12 !== pc).slice(0, 2); const u = L / 3; if (d >= 3 * u - .01) { E([bass], u); E(v, u); E(v, d - 2 * u); } else if (d >= 2 * u - .01) { E([bass], u); E(v, d - u); } else if (rad.length) E(v, d); else E([bass], d); }
      else if (stil === "marsj") { const b0 = TONE(pc, 43), b1 = b0 + kl[2] <= 50 ? b0 + kl[2] : b0 + kl[2] - 12, v = grep([52, 55, 60], tak).filter(m => m % 12 !== pc).slice(0, 2), u = s.puls || 1; let r = d, i = 0; while (r > .01) { const x = Math.min(u, r); if (i % 2) E(v, x); else E([i % 4 === 2 && b1 >= 36 ? b1 : b0], x); r -= x; i++; } }
      else if (stil === "brutt") { const v = [bass, bass + kl[2], bass + kl[1], bass + kl[2]], w = v.some(m => m > tak) ? v.map(m => m - 12) : v; let r = d, i = 0; while (r > .01) { const x = Math.min(.5, r); E([(w[0] < 36 ? v : w)[i % 4]], x); r -= x; i++; } }
      else if (stil === "bolge") { const o = bass - (bass + 12 > tak ? 12 : 0) >= 36 ? bass - (bass + 12 > tak ? 12 : 0) : bass, v = tre ? [o, o + kl[2], o + 12] : d % 1.5 < .01 && d < 3.1 && L === 3 ? [o, o + kl[1], o + kl[2], o + 12, o + kl[2], o + kl[1]] : [o, o + kl[2], o + 12, o + kl[2]]; let r = d, i = 0; while (r > .01) { const x = Math.min(.5, r); E([v[i % v.length]], x); r -= x; i++; } }
      else throw new Error("Ukjent stil " + stil); t = rund(t + d);
    }
    ut.push(rad);
  });
  // Siste takt: hold akkorden
  const n = ut.length - 1, lengde = ut[n].reduce((a, e) => a + e.d, 0); if (sluttgrep && stil !== "bass" && ut[n].length > 1 && s.akk[s.akk.length - 1].trim().split(/\s+/).length === 1) { let g = TONE(sluttgrep.pc, 47); while (g > sluttgrep.tak) g -= 12; ut[n] = [{ toner: [g, g + 7].filter(m => m <= sluttgrep.tak && (stil !== "bass2" || m === g)).map(m => navnPaa(m, sluttgrep.navn)), d: rund(lengde) }]; }
  return ut;
}

/* ---------- Fingrene ----------
   For hver overgang koster det å strekke, å krysse, å bytte plass og å bruke tommel på svart tangent. Billigste vei gjennom hele
   sangen velges. Spennene er omtrent som i Parncutt m.fl. (1997). Venstre hånd regnes som høyre hånd i speil. */
const SPENN = { "12": [-5, 1, 5, 8, 10], "13": [-4, 3, 7, 10, 12], "14": [-3, 5, 9, 12, 14], "15": [-1, 7, 10, 13, 15], "23": [1, 1, 2, 3, 5], "24": [1, 3, 4, 5, 7], "25": [2, 5, 6, 8, 10], "34": [1, 1, 2, 2, 4], "35": [1, 3, 4, 5, 7], "45": [1, 1, 2, 3, 5] };
const svart = m => [1, 3, 6, 8, 10].includes(((m % 12) + 12) % 12), valg = { 1: [[1], [2], [3], [4], [5]], 2: [], 3: [], 4: [[1, 2, 3, 5], [1, 2, 4, 5]], 5: [[1, 2, 3, 4, 5]] };
for (let a = 1; a <= 5; a++) for (let b = a + 1; b <= 5; b++) { valg[2].push([a, b]); for (let c = b + 1; c <= 5; c++) valg[3].push([a, b, c]); }
function par(d, a, b, fast) {                         // d = halvtoner fra finger a til finger b (høyre hånd)
  if (a === b) return d === 0 ? 0 : fast ? 99 : 13 + Math.min(12, Math.abs(d)) * .25; if (a > b) { [a, b] = [b, a]; d = -d; }
  const [mi, r1, r2, k, p] = SPENN["" + a + b]; if (d < mi) return 40 + (mi - d) * 2; if (d > p) return (fast ? 60 : 16) + (d - p) * 1.5;
  let c = 0; if (d < r1) c += (r1 - d) * (a === 1 ? .9 : 1.7); if (d > r2) c += (d - r2) * 1.1; if (d > k) c += (d - k) * 3; if (d < 1 && a === 1) c += 2.4; if (d === 0) c += 3; return c;
}
function fingre(ev, sp) {                             // ev: [{ m: [laveste … høyeste i håndas retning], d, svart: [...] , fri }]
  let lag = null; const spor = [];
  ev.forEach((e, i) => {
    const kand = valg[e.m.length]; if (!kand) throw new Error("For mange toner i ett grep: " + e.m.length);
    const ny = kand.map(f => {
      let c = 0; f.forEach((x, j) => { if (x === 1 && e.sv[j]) c += e.m.length > 1 ? .8 : 2.2; if (x === 5 && e.sv[j]) c += .6; if (x === 4) c += .25; if (x === 5) c += .1; for (let q = j + 1; q < f.length; q++) c += par(e.m[q] - e.m[j], x, f[q], true) * 1.3; });
      if (!lag) { if (e.start) c += Math.abs(f[0] - e.start) * 2; return { c, fr: -1, f }; }
      let best = { c: Infinity }; const fri = ev[i - 1].fri; lag.forEach((l, k) => {
        const p = ev[i - 1], over = (a, fa, b, fb) => par(b - a, fa, fb, false); let o;
        if (p.m.length === 1 && e.m.length === 1) o = p.m[0] === e.m[0] && l.f[0] !== f[0] ? 3 : over(p.m[0], l.f[0], e.m[0], f[0]);
        else o = (over(p.m[0], l.f[0], e.m[0], f[0]) + over(p.m[p.m.length - 1], l.f[l.f.length - 1], e.m[e.m.length - 1], f[f.length - 1])) * .42 + (l.f.join() === f.join() ? 0 : .5);
        if (fri) o *= .35; if (l.c + c + o < best.c) best = { c: l.c + c + o, fr: k };
      }); return { ...best, f };
    }); spor.push(ny); lag = ny;
  });
  let k = lag.reduce((b, l, i) => (l.c < lag[b].c ? i : b), 0); const ut = []; for (let i = spor.length - 1; i >= 0; i--) { ut.unshift(spor[i][k].f); k = spor[i][k].fr; } return ut;
}
function medFingre(takter, h) {
  const l = takter.flat(), n = l.filter(e => e.toner.length); if (!n.length) return; n.forEach(e => e.toner.sort((a, b) => midi(a) - midi(b)));
  const alle = n.flatMap(e => e.toner.map(midi)), lav = Math.min(...alle), hoy = Math.max(...alle), enkel = n.every(e => e.toner.length === 1);
  // Fem naboer på hvite tangenter: hver finger får sin tangent
  const trinn = x => { const [, b, , o] = del(x); return +o * 7 + "CDEFGAB".indexOf(b); }, tr = n.flatMap(e => e.toner.map(trinn)), t0 = Math.min(...tr), t1 = Math.max(...tr);
  if (enkel && t1 - t0 <= 4 && hoy - lav <= 8 && !n.some(e => svart(midi(e.toner[0])) && h === "h" && trinn(e.toner[0]) === t0)) { n.forEach(e => { const i = trinn(e.toner[0]) - t0; e.f = [h === "h" ? i + 1 + (t1 - t0 < 4 && svart(lav) ? 0 : 0) : (t1 - t0 === 4 ? 5 : Math.min(5, t1 - t0 + 1)) - i]; }); return; }
  const ev = n.map(e => { const m = e.toner.map(midi), i = l.indexOf(e), nx = l[i + 1]; return h === "h" ? { m, sv: m.map(svart), fri: e.d >= 3 || !!(nx && !nx.toner.length) } : { m: m.map(x => 120 - x).reverse(), sv: m.map(svart).reverse(), fri: e.d >= 3 || !!(nx && !nx.toner.length) }; });
  const F = fingre(ev, h); n.forEach((e, i) => { e.f = h === "h" ? F[i] : F[i].slice().reverse(); });
}
const skriv = t => t.map(l => l.map(e => (e.toner.length ? e.toner.map((n, i) => n + "@" + e.f[i]).join("+") : "r") + tall(e.d)).join(" ")).join(" | ");

module.exports = { les, midi, del, venstre, medFingre, skriv, bindSammen, rund, flyttTone, kvint, fraKvint, LK, HT };
if (require.main !== module) return;

/* ---------- Bygg ---------- */
// Hva slags utgave det er: følger av hva venstre hånd gjør
const UTGAVE = { bass: "bass", bass2: "bass", kvint: "bass", akkord: "akkord", akkord2: "akkord" };
const Fs = {}, ctx = { F: Fs, window: {}, console, A: {}, SC: {}, TYPER: {}, bilde() {}, sim() {}, Math }; vm.createContext(ctx); try { vm.runInContext(fs.readFileSync(path.join(R, "skolen/tegn/sanger.js"), "utf8"), ctx); } catch (e) { if (!Fs.SANGER) throw e; } const SKOLE = Fs.SANGER;
const g = { console, MUSIKK: {} }; vm.createContext(g); const gml = fs.readFileSync(path.join(R, "pianoboka/js/sanger.js"), "utf8"); vm.runInContext(gml + ";this.S=SANGER;", g); const GAMLE = g.S;
const stavelser = tx => tx.split(/\s+/).filter(Boolean).flatMap(o => { const d = o.split("-").filter(x => x !== ""); return d.length ? d.map((x, i) => (i < d.length - 1 || /-$/.test(o) ? x + "-" : x)) : []; }).join(" ");
const KILDER = require("./sangkilder.js"), STYKKER = require("./stykker.js"), feil = [], ut = [], sett = new Set(), titler = new Map();
const klag = (s, t) => feil.push(s.id + ": " + t);
for (const k of KILDER) {
  const f = k.fra ? SKOLE[k.fra] : {}; if (k.fra && !f) { feil.push("Mangler i Skolen: " + k.fra); continue; }
  const s = { id: k.id || k.fra.replace(/_/g, "-"), t: k.t || f.t, o: k.o || (f.o || "").replace(/ ?\((død|skrevet) [^)]*\)/g, "").replace(/\s*Opphav ukjent \(folketone\)\./, " Folketone.").replace(/^Folketone\. /, "").replace("Laget til Skolen.", "Laget til Skolen"), takt: k.takt || f.takt, tempo: k.tempo || f.bpm, toneart: k.toneart !== undefined ? k.toneart : f.toneart || 0, niva: k.niva, slag: k.slag, venstre: k.venstre, bass: k.bass, puls: k.puls, grunn: k.grunn };
  if (!k.fra) s.o = k.o; [s.slagT, s.slagN] = s.takt.split("/").map(Number); s.L = s.slagT * 4 / s.slagN;
  try {
    const halve = k.flytt || 0, kv = halve ? [...Array(15)].map((_, i) => i - 7).filter(q => ((q * 7 - halve) % 12 + 12) % 12 === 0 && Math.abs(s.toneart + q) <= 5).sort((a, b) => Math.abs(s.toneart + a) - Math.abs(s.toneart + b))[0] : 0;
    const F = (t, o = 0) => les(t).map(l => l.map(e => ({ ...e, toner: e.toner.map(n => (halve || o ? flyttTone(n, halve + o * 12, kv) : n)) }))); s.toneart += kv;
    const h = k.h || f.n ? F(k.h || f.n) : null, l0 = h ? h[0].reduce((a, e) => a + e.d, 0) : s.L; s.opptakt = k.opptakt !== undefined ? k.opptakt : l0 < s.L - .02 ? l0 : 0;
    const akk = k.akk || f.akk; if (akk) s.akk = akk.split("|").map(x => x.trim().split(/\s+/).map(y => (y === "." ? y : flyttAkk(y, kv))).join(" ")); if (s.akk) { let fo = ""; s.akk = s.akk.map(x => { const l = x.split(" ").map(y => (y[0] === "." ? fo + y.slice(1) : y)); fo = l[l.length - 1].split(":")[0]; return l.join(" "); }); }
    let v = k.v ? F(k.v) : s.venstre === "oktav" ? F(k.h || f.n, -1) : s.venstre ? venstre(s, h, s.toneart) : null;
    /* kontroll */
    // Hver takt skal være full. I de utskrevne stykkene kan en tone vare over taktstreken, og da må neste takt begynne tilsvarende senere.
    const kryss = !!STYKKER[k.id]; for (const [navn, x] of [["h", h], ["v", v]]) if (x) { let pos = 0, start = 0; x.forEach((l, i) => { const forste = i === 0 && s.opptakt, siste = i === x.length - 1; start += forste ? s.opptakt : s.L; pos += l.reduce((a, e) => a + e.d, 0); if (kryss && !siste ? pos < start - .02 : Math.abs(pos - start) > .02 && !(siste && pos < start && s.opptakt)) { klag(s, `takt ${i + 1} (${navn}): ${pos - start}`); pos = start; } if (kryss && !siste && l.length && pos - l[l.length - 1].d > start + .01) klag(s, `takt ${i + 1} (${navn}): en tone begynner i neste takt`); }); }
    const { ut: h2, borte } = h ? bindSammen(h) : { ut: null, borte: [] }; if (v) v = bindSammen(v).ut;
    if (h && v) { h.length !== v.length && klag(s, `ulikt antall takter ${h.length}/${v.length}`); const a = h2.flat().reduce((x, e) => x + e.d, 0), b = v.flat().reduce((x, e) => x + e.d, 0); if (Math.abs(a - b) > .01) klag(s, `ulik lengde ${a}/${b}`); }
    if (h && v && s.venstre && s.venstre !== "oktav") { let t = 0; const V = []; v.flat().forEach(e => { V.push([t, t + e.d, e.toner.map(midi)]); t += e.d; }); t = 0; h2.flat().forEach(e => { e.toner.forEach(n => V.forEach(([a, b, m]) => { if (a < t + e.d - .01 && b > t + .01 && m.some(x => x >= midi(n))) klag(s, `hendene krysser ved slag ${t}`); })); t += e.d; }); }
    for (const x of [h, v]) if (x) x.flat().forEach(e => { const m = e.toner.map(midi); if (m.length && Math.max(...m) - Math.min(...m) > 14) klag(s, "for stort grep " + e.toner.join("+")); if (m.some(q => q < 24 || q > 96)) klag(s, "utenfor pianoet " + e.toner.join("+")); });
    if (h) medFingre(h2, "h"); if (v) medFingre(v, "v"); s.h = h && skriv(h2); s.v = v && skriv(v);
    const mel = h2; let tx = k.ord || (k.utenOrd ? "" : f.tx ? stavelser(f.tx) : ""); if (tx) { if (!k.ord) tx = tx.split(" ").filter((x, i) => !borte.includes(i)).join(" "); const n = mel.flat().filter(e => e.toner.length).length, m = tx.split(/\s+/).length; if (n !== m) klag(s, `${m} stavelser til ${n} toner`); s.ord = tx; }
    const vers = k.vers || (tx && f.vers && f.vers.length > 1 ? f.vers.slice(1, 5).map((x, i) => [i + 2, x]) : null); if (vers) s.vers = vers;
    s.akk = s.akk && s.akk.map(x => { const l = x.split(" "), d = l.map(y => y.split(":")[1]); return d.every(y => y === d[0]) ? l.map(y => y.split(":")[0]).join(" ") : x; }).join(" | ");
    if (s.akk && h) { const n = s.akk.split("|").length, m = h.length - (s.opptakt ? 1 : 0); if (n !== m) klag(s, `${n} akkordruter til ${m} takter`); }
  } catch (e) { klag(s, String(e.message || e)); }
  if (GAMLE[s.id] || sett.has(s.id)) klag(s, "id-en finnes fra før"); sett.add(s.id); if (titler.has(s.t) && !s.grunn) klag(s, "tittelen finnes to ganger"); titler.set(s.t, 1); Object.values(GAMLE).some(x => x.t === s.t) && klag(s, "tittelen er i leksjonene fra før: " + s.t);
  if (!s.o) klag(s, "mangler opphav"); if (!s.tempo) klag(s, "mangler tempo");  ut.push(s);
}
// Nivået regnes ut av melodien når det ikke er satt for hånd
require("./utgaver.js").settNivaa(ut, Object.values(GAMLE));
if (feil.length) { console.log(feil.join("\n")); console.log(`\n${feil.length} feil. Ingenting er skrevet.`); if (!process.argv.includes("--likevel")) process.exit(1); }
const q = JSON.stringify, linje = s => `sang({ id: ${q(s.id)}, t: ${q(s.t)}, o: ${q(s.o)}, takt: ${q(s.takt)}${s.toneart ? `, toneart: ${s.toneart}` : ""}${s.opptakt ? `, opptakt: ${+s.opptakt.toFixed(4)}` : ""}, tempo: ${s.tempo}, niva: ${s.niva}, bok: 1, slag: ${q(s.slag)}${s.grunn ? `, grunn: ${q(s.grunn)}` : ""}${s.v && s.h ? `, versjon: ${q(UTGAVE[s.venstre] || "full")}` : ""}${s.akk ? `, akk: ${q(s.akk)}` : ""}${s.h ? `,\n  h: ${q(s.h)}` : ""}${s.v ? `,\n  v: ${q(s.v)}` : ""}${s.ord ? `,\n  ord: ${q(s.ord)}` : ""}${s.vers ? `,\n  vers: ${q(s.vers)}` : ""} });`;
fs.writeFileSync(path.join(R, "pianoboka/js/sangbok.js"), `/* Sangene i Sangboka som ikke er i leksjonene. LAGET av pianoboka/lag/sangbok.js: rett i lag/sangkilder.js eller lag/stykker.js, ikke her.\n   bok: 1 = bare i Sangboka. slag = barn, norsk, jul, verden, dans eller klassisk. Alt er falt i det fri eller laget til boka. */\n${ut.map(linje).join("\n")}\nSANGER_LISTE.sort((a, b) => a.niva - b.niva);\n`);
const tel = (a, b, to) => ut.filter(s => s.niva >= a && s.niva <= b && !!(s.v && s.h) === to).length; console.log(`${ut.length} sanger. Høyre hånd: ${tel(1, 3, false)} lette, ${tel(4, 7, false)} middels, ${tel(8, 10, false)} vanskelige. Begge hender: ${tel(1, 3, true)} lette, ${tel(4, 7, true)} middels, ${tel(8, 10, true)} vanskelige.`);
require("./utgaver.js").bygg(R);
