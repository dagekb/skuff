/* Lager pianoboka/js/utgaver.js: utgavene som mangler av hver sang, både i leksjonene og i Sangboka. Kjøres av lag/sangbok.js.

   Hver sang skal kunne spilles på fem måter (eieren ba om det 29. desember 2026: «Alle sangene på pianoet skal ha kun melodi», og valg på hver måte):
     melodi   bare høyre hånd, én tone om gangen           venstre  melodien i venstre hånd
     bass     melodi og én basstone om gangen              akkord   melodi og hele akkorder
     full     to hender, der venstre hånd følger rytmen (vals, marsj, brutte akkorder)
   De tre siste trenger akkorder. De som ikke har akkorder i sangen, har dem i AKKORDER her, ellers er sangen bare med i de andre utgavene.
   Id-ene er <sang>-melodi, -venstre, -bass, -akkord og -full, og er faste. */
const fs = require("fs"), path = require("path"), vm = require("vm"), B = require("./sangbok.js"), { AKKORDER, STIL, DELT, FRA, UTEN } = require("./utgavevalg.js");
const { les, midi, del, venstre, medFingre, skriv, rund, HT } = B;
const klasse = s => (!s.h ? "venstre" : !s.v ? "melodi" : s.versjon === "melodi" ? "delt" : s.versjon);
const lengde = l => l.reduce((a, e) => a + e.d, 0);
// Bare den øverste tonen. er: hendene deler på melodien (d), så det tas fra den andre hånda der den ene har pause
function melodien(s) {
  const a = les(s[s.mel === "v" ? "v" : "h"]).map(t => t.map(e => ({ toner: e.toner.length ? [e.toner.reduce((x, n) => (midi(n) > midi(x) ? n : x))] : [], d: e.d }))); const opp = DELT[s.grunn] || 0; if (klasse(s) !== "delt" && !opp) return a;
  const b = opp ? oktav(les(s.v), opp) : les(s.v), flat = b.flatMap((t, i) => { let p = 0; return t.map(e => { const r = { i, p, ...e }; p = rund(p + e.d); return r; }); });
  return a.map((t, i) => { let p = 0; const ut = []; t.forEach(e => { if (e.toner.length) { ut.push(e); p = rund(p + e.d); return; } let q = p; const slutt = p + e.d; flat.filter(x => x.i === i && x.toner.length && x.p >= p - .01 && x.p < slutt - .01).forEach(x => { if (x.p > q + .01) ut.push({ toner: [], d: rund(x.p - q) }); ut.push({ toner: [x.toner[x.toner.length - 1]], d: Math.min(x.d, rund(slutt - x.p)) }); q = rund(x.p + Math.min(x.d, slutt - x.p)); }); if (q < slutt - .01) ut.push({ toner: [], d: rund(slutt - q) }); p = rund(slutt); }); return ut.length > 1 && ut.every(e => !e.toner.length) ? [{ toner: [], d: rund(ut.reduce((x, e) => x + e.d, 0)) }] : ut; });
}
// Toner som varer over taktstreken, deles der, så hver takt er full når venstre hånd lages
function fulle(l, L, opp) { const ut = []; let t = [], plass = opp || L; l.flat().forEach(e => { let d = e.d; while (d > .005) { const x = Math.min(d, plass); t.push({ toner: e.toner, d: rund(x) }); d -= x; plass -= x; if (plass < .005) { ut.push(t); t = []; plass = L; } } }); if (t.length) ut.push(t); return ut; }
const oktav = (l, o) => l.map(t => t.map(e => ({ toner: e.toner.map(n => { const [, b, f = "", k] = del(n); return b + f + (+k + o); }), d: e.d })));
/* Hvor vanskelig melodien er (1–9), regnet ut av det en nybegynner strever med. Tallene er tilpasset sangene som alt har fått nivå for hånd. */
function trekk(s, l) {
  const e = l.flat().filter(x => x.toner.length), m = e.map(x => midi(x.toner[0])), sp = Math.max(...m) - Math.min(...m), sek = lengde(l.flat()) * 60 / s.tempo; let hopp = 0, skift = 0; for (let i = 1; i < m.length; i++) { const d = Math.abs(m[i] - m[i - 1]); if (d > 7) hopp++; } e.forEach((x, i) => { if (i && x.f && e[i - 1].f && Math.sign(m[i] - m[i - 1]) * Math.sign(x.f[0] - e[i - 1].f[0]) < 0) skift++; });
  const kort = e.map(x => x.d * 60 / s.tempo).sort((a, b) => a - b), rask = 1 / Math.max(.06, kort[Math.floor(kort.length * .15)]), svarte = m.filter(x => [1, 3, 6, 8, 10].includes(x % 12)).length / m.length;
  return [1, sp, Math.log(m.length), rask, e.length / sek, hopp / m.length, skift / m.length, svarte, new Set(m).size];
}
function tilpass(X, y) { const n = X[0].length, A = Array.from({ length: n }, (_, i) => Array.from({ length: n + 1 }, (_, j) => X.reduce((a, x, k) => a + x[i] * (j < n ? x[j] : y[k]), 0) + (i === j ? .3 : 0))); for (let i = 0; i < n; i++) { let p = i; for (let k = i + 1; k < n; k++) if (Math.abs(A[k][i]) > Math.abs(A[p][i])) p = k; [A[i], A[p]] = [A[p], A[i]]; for (let k = 0; k < n; k++) if (k !== i) { const f = A[k][i] / A[i][i]; for (let j = i; j <= n; j++) A[k][j] -= f * A[i][j]; } } return A.map((r, i) => r[n] / r[i]); }

// Nivåmodellen læres av melodiene som har fått nivå for hånd. Svarer med en funksjon (sang, takter med fingre) -> nivå
function modell(sanger) { const X = [], y = []; sanger.filter(s => s.h && !s.v && (s.versjon || "melodi") === "melodi" && s.niva).forEach(s => { const l = les(s.h); medFingre(l, "h"); X.push(trekk(s, l)); y.push(s.niva); }); const W = tilpass(X, y), f = (s, l) => Math.max(1, Math.min(9, Math.round(trekk(s, l).reduce((a, x, i) => a + x * W[i], 0)))); f.avvik = X.reduce((a, x, i) => a + Math.abs(x.reduce((q, v, j) => q + v * W[j], 0) - y[i]), 0) / X.length; return f; }
function settNivaa(ut, gamle) { const f = modell([...gamle, ...ut]); ut.forEach(s => { if (s.niva || !s.h) return; const l = les(s.h); medFingre(l, "h"); s.niva = f(s, l); s.regnet = true; }); }

function bygg(R) {
  const g = { console }; vm.createContext(g); vm.runInContext(["sanger", "sangbok"].map(f => fs.readFileSync(path.join(R, `pianoboka/js/${f}.js`), "utf8")).join("\n") + ";this.S=SANGER;this.L=SANGER_LISTE;", g);
  const gr = {}; g.L.forEach(s => (gr[s.grunn] = gr[s.grunn] || []).push(s)); const feil = [], ut = [], tel = {};
  const nivaa = modell(g.L.filter(s => !s.regnet)); console.log(`Nivå regnet ut mot satt for hånd: ${nivaa.avvik.toFixed(2)} i snitt`);
  for (const id in gr) {
    if (UTEN.includes(id)) continue; const v = gr[id], har = {}; v.forEach(s => { const k = klasse(s); if (!har[k] || s.niva < har[k].niva) har[k] = s; });
    const forelder = v.find(s => s.id === FRA[id]) || har.melodi || har.bass || har.akkord || har.full || har.delt || har.venstre, mel = melodien(forelder), hoyre = klasse(forelder) === "venstre" || forelder.mel === "v"; let m = mel;
    const lav = l => Math.min(...l.flat().flatMap(e => e.toner.map(midi))), hoy = l => Math.max(...l.flat().flatMap(e => e.toner.map(midi)));
    if (hoyre) { let o = 0; while (lav(oktav(mel, o)) < 58) o++; m = oktav(mel, o); }
    const [T, N] = forelder.takt.split("/").map(Number), L = T * 4 / N, opp = forelder.opptakt || 0, n0 = har.melodi ? har.melodi.niva : null, kopi = l => l.map(t => t.map(e => ({ toner: e.toner.slice(), d: e.d })));
    // Alene er melodien uten takter der den bare venter på den andre hånda: ingen i starten, og høyst én på rad ellers
    const tom = t => t.every(e => !e.toner.length), behold = m.map((t, i) => !tom(t) || (i === 0 && opp) || (m.slice(0, i).some(x => !tom(x)) && !tom(m[i - 1]) && m.slice(i).some(x => !tom(x)))), kort = behold.every(Boolean) ? m : m.filter((t, i) => behold[i]);
    const kortAkk = kort === m || !forelder.akk ? {} : { akk: forelder.akk.split("|").filter((x, i) => behold[i + (opp ? 1 : 0)]).map(x => x.trim()).join(" | ") };
    const mh = kopi(kort); medFingre(mh, "h"); const likAntall = forelder.ord && forelder.ord.split(/\s+/).length === mh.flat().filter(e => e.toner.length).length, hoyest = Math.min(...v.filter(s => s.h && s.v).map(s => s.niva), 10);
    const nm = n0 || Math.min(nivaa(forelder, mh), har.full || har.bass || har.akkord ? Math.max(1, hoyest - 1) : 9), hs = skriv(mh), ps = (forelder.h || "").replace(/\s+/g, " ").trim();
    const ny = (kl, niva, d) => { tel[kl] = (tel[kl] || 0) + 1; ut.push({ id: `${id}-${kl}`, av: forelder.id, grunn: id, versjon: kl, niva: Math.max(1, Math.min(10, niva)), ...(forelder.ord && !likAntall ? { ord: "" } : {}), ...(forelder.vers && !likAntall ? { vers: null } : {}), ...d }); };
    if (!har.melodi) ny("melodi", nm, { ...(hs !== ps ? { h: hs } : {}), v: null, mel: "h", ...kortAkk });
    if (!har.venstre) { let best = null; for (let o = -4; o <= 1; o++) { const l = oktav(kort, o), a = lav(l), z = hoy(l), sn = l.flat().filter(e => e.toner.length).reduce((x, e) => x + midi(e.toner[0]) * e.d, 0) / l.flat().filter(e => e.toner.length).reduce((x, e) => x + e.d, 0), k = Math.abs(sn - 53) + Math.max(0, 36 - a) * 3 + Math.max(0, z - 65) * 2; if (!best || k < best.k) best = { k, l }; } const l = best.l; medFingre(l, "v"); ny("venstre", nm + (nm > 1 ? 1 : 0), { h: null, v: skriv(l), mel: "v", ...kortAkk }); }
    const mt = m.length - (opp ? 1 : 0), akk = AKKORDER[id] || (v.find(s => s.akk && s.akk.split("|").length === mt) || {}).akk; if (!akk) { (tel.uten = tel.uten || []).push(id); continue; }
    const ak = akk.split("|").map(x => x.trim()); if (ak.length !== mt) { feil.push(`${id}: ${ak.length} akkordruter til ${mt} takter`); continue; }
    let fo = ""; const akf = ak.map(x => { const l = x.split(/\s+/).map(z => (z[0] === "." ? fo + z.slice(1) : z)); fo = l[l.length - 1].split(":")[0]; if (l.every(z => z.includes(":"))) { const mer = L - l.reduce((a, z) => a + +z.split(":")[1], 0); if (mer > .01) l[l.length - 1] = fo + ":" + rund(+l[l.length - 1].split(":")[1] + mer); } return l.join(" "); });
    const lag = stil => { const t = { L, slagN: N, slagT: T, opptakt: opp, akk: akf, venstre: stil, puls: N === 8 && T % 3 === 0 ? 1.5 : 1 }, h = kopi(m), x = venstre(t, fulle(m, L, opp), forelder.toneart || 0); medFingre(h, "h"); medFingre(x, "v"); if (Math.abs(lengde(h.flat()) - lengde(x.flat())) > .01) feil.push(`${id} ${stil}: ulik lengde ${lengde(h.flat())}/${lengde(x.flat())}`); let p = 0; const V = x.flat().map(e => { const r = [p, p + e.d, e.toner.map(midi)]; p += e.d; return r; }); p = 0; h.flat().forEach(e => { V.forEach(([a, z, mm]) => { if (e.toner.length && a < p + e.d - .01 && z > p + .01 && mm.some(q => q >= midi(e.toner[0]))) feil.push(`${id} ${stil}: hendene krysser ved ${p}`); }); p += e.d; }); x.flat().forEach(e => { const mm = e.toner.map(midi); if (mm.length && Math.max(...mm) - Math.min(...mm) > 13) feil.push(`${id} ${stil}: for stort grep`); }); return { ...(skriv(h) !== ps ? { h: skriv(h) } : {}), v: skriv(x), mel: "h" }; };
    const a2 = AKKORDER[id] ? { akk: AKKORDER[id] } : {}; const stil = STIL[id] || (T === 3 ? "vals" : N === 8 && T % 3 === 0 ? "bolge" : forelder.tempo >= 104 ? "marsj" : "brutt");
    if (!har.bass) ny("bass", Math.max(3, nm + 1), { ...lag("bass"), ...a2 }); if (!har.akkord) ny("akkord", Math.max(4, nm + 2), { ...lag("akkord"), ...a2 }); if (!har.full) ny("full", Math.max(5, nm + 3), { ...lag(stil), ...a2 });
  }
  if (feil.length) { console.log(feil.slice(0, 60).join("\n")); console.log(`\n${feil.length} feil i utgavene. utgaver.js er ikke skrevet.`); process.exit(1); }
  const q = JSON.stringify, nokkel = k => (/^[a-z]+$/i.test(k) ? k : q(k)), linje = o => `sang({ ${Object.entries(o).filter(([, x]) => x !== undefined).map(([k, x]) => `${nokkel(k)}: ${q(x)}`).join(", ")} });`;
  fs.writeFileSync(path.join(R, "pianoboka/js/utgaver.js"), `/* De andre utgavene av sangene. LAGET av pianoboka/lag/utgaver.js (kjør node pianoboka/lag/sangbok.js): rett ikke her. */\n${ut.map(linje).join("\n")}\nSANGER_LISTE.sort((a, b) => a.niva - b.niva);\n`);
  console.log(`${Object.keys(gr).length} sanger, ${g.L.length + ut.length} utgaver.`, Object.entries(tel).filter(([k]) => k !== "uten").map(x => x.join(" ")).join(", ")); if (tel.uten) console.log(`Uten akkorder (${tel.uten.length}): ${tel.uten.join(" ")}`);
}
module.exports = { bygg, settNivaa, klasse, melodien };
