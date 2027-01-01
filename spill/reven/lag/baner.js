// Lager js/baner.js: ti baner i hver verden. Kjør: node spill/reven/lag/baner.js [--vis]
// Banene trekkes med fast tilfeldighet og velges etter hvor mange kort de krever og hvor ryddige de er. Er en verden publisert, skal banene i den ikke byttes ut,
// for stjernene ligger på id-ene (bytt frøet bare for en ny verden).
const fs = require("fs"), path = require("path"), M = require("../js/motor.js"), V = require("../js/verden.js");
const tilf = fro => () => { fro |= 0; fro = fro + 0x6D2B79F5 | 0; let t = Math.imul(fro ^ fro >>> 15, 1 | fro); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// Per bane: [bredde, høyde, korteste antall kort, ekstra plasser, hvor mange hindre, mer]
const MAAL = {
  tur: [[3, 2, 2, 0, 0], [3, 3, 3, 0, 1], [4, 3, 4, 0, 2], [4, 3, 5, 0, 3], [4, 4, 5, 0, 4], [5, 4, 6, 0, 5], [5, 4, 7, 0, 6], [6, 4, 8, 0, 8], [6, 5, 9, 0, 10], [7, 5, 11, 0, 13]],
  skog: [[3, 1, 2, 1, 0], [4, 1, 3, 1, 0], [3, 2, 3, 1, 1], [3, 3, 4, 1, 2], [4, 3, 4, 1, 3], [4, 3, 5, 1, 3], [4, 4, 6, 1, 5], [5, 4, 7, 1, 7], [6, 4, 8, 1, 8], [6, 5, 10, 1, 11]],
  bekk: [[4, 2, 3, 1, 0], [4, 3, 4, 1, 1], [5, 3, 5, 1, 1], [5, 3, 6, 1, 2], [5, 4, 6, 1, 3], [5, 4, 7, 1, 3], [6, 4, 8, 1, 4], [6, 4, 9, 1, 4], [6, 5, 9, 1, 6], [7, 5, 11, 1, 8]],
  baer: [[4, 1, 3, 1, 0, 1], [3, 3, 4, 1, 1, 1], [4, 3, 5, 1, 2, 1], [4, 3, 5, 1, 2, 2], [4, 4, 6, 1, 3, 2], [5, 4, 7, 1, 4, 2], [5, 4, 8, 1, 4, 3], [5, 5, 9, 1, 6, 3], [6, 5, 10, 1, 8, 3], [6, 5, 11, 1, 8, 4]],
  hopp: [[3, 1, 1, 1, 0, 1], [4, 1, 2, 1, 0, 1], [4, 2, 3, 1, 1, 1], [5, 1, 2, 1, 0, 2], [4, 3, 4, 1, 2, 2], [5, 3, 4, 1, 3, 2], [5, 4, 5, 1, 4, 3], [5, 4, 6, 1, 4, 3], [6, 5, 7, 1, 7, 4], [6, 5, 8, 1, 8, 5]],
  tall: [[3, 1, 1, 0, 0], [4, 1, 1, 0, 0], [4, 3, 2, 0, 1], [4, 4, 2, 0, 3], [5, 4, 3, 0, 3], [5, 4, 3, 1, 5], [6, 4, 4, 0, 6], [6, 5, 4, 1, 8], [6, 5, 5, 0, 9], [7, 6, 6, 0, 14]],
  igjen: [[4, 1, 1, 0, 0, 3], [5, 1, 1, 0, 0, 4], [3, 3, 2, 0, 1, 4], [4, 4, 2, 0, 3, 6], [5, 3, 3, 0, 2, 6], [5, 5, 2, 1, 5, 8], [6, 4, 3, 0, 4, 7], [7, 4, 3, 0, 5, 9], [6, 5, 4, 0, 5, 8], [7, 6, 4, 0, 9, 11]],
  natt: [[3, 1, 2, 1, 0], [3, 2, 3, 1, 0], [3, 3, 4, 1, 1], [3, 3, 5, 1, 2], [4, 3, 6, 1, 2], [4, 3, 7, 1, 3], [4, 4, 8, 1, 4], [5, 4, 9, 1, 5], [5, 4, 10, 1, 6], [5, 5, 12, 1, 8]]
};
const FRO = { tur: 11, skog: 22, bekk: 33, baer: 44, hopp: 55, tall: 66, igjen: 77, natt: 88 };
function lag(v, m, r) {
  const [w, h, min, ekstra, hindre, mer] = m; let best = null, bp = -1e9, prov = 0;
  for (let forsok = 0; forsok < 60000 && prov < (best ? 400 : 1e9); forsok++) {
    const g = Array.from({ length: h }, () => Array(w).fill(".")), tom = () => { for (let i = 0; i < 40; i++) { const x = Math.floor(r() * w), y = Math.floor(r() * h); if (g[y][x] === ".") return [x, y]; } return null; }, sett = t => { const q = tom(); if (q) g[q[1]][q[0]] = t; return q; };
    if (v.id === "bekk") { // en bekk på tvers, med én eller to broer
      const bro = []; if (r() < .62 || h < 3) { let x = 1 + Math.floor(r() * (w - 2)); for (let y = 0; y < h; y++) { g[y][x] = "V"; bro.push([x, y]); if (y < h - 1 && r() < .3 && h > 2) { const nx = x + (r() < .5 ? 1 : -1); if (nx > 0 && nx < w - 1) { x = nx; g[y][x] = "V"; } } } } else { const y = 1 + Math.floor(r() * (h - 2)); for (let x = 0; x < w; x++) { g[y][x] = "V"; bro.push([x, y]); } }
      const ant = w > 5 && r() < .3 ? 2 : 1; for (let i = 0; i < ant; i++) { const [x, y] = bro[Math.floor(r() * bro.length)]; g[y][x] = "B"; }
    }
    // Reven og huset langt fra hverandre
    const a = tom(); if (!a) continue; g[a[1]][a[0]] = "R"; const b = tom(); if (!b) continue; g[b[1]][b[0]] = "H";
    if (v.id === "baer") for (let i = 0; i < mer; i++) sett("b"); if (v.id === "hopp") for (let i = 0; i < mer; i++) sett("L"); for (let i = 0; i < hindre; i++) sett(r() < .72 ? "T" : "S");
    const bane = { kart: g.map(l => l.join("")), n: min + ekstra, ser: v.id === "natt" ? "ohnv"[Math.floor(r() * 4)] : "h" }; if (v.id === "natt" && h === 1 && !"hv".includes(bane.ser)) continue;
    const R = M.les(bane), L = v.igjen ? M.veiIgjen(R, M.KORT[v.kort], bane.n) : M.vei(R, M.KORT[v.kort]); if (!L || L.length !== min) continue;
    const t = M.kjor(R, L, v.igjen), gaatt = t.skritt.filter(s => s.t !== "snu").length, vanlig = M.vei(R, M.KORT.vanlig), snu = L.filter((k, i) => i && k[0] !== L[i - 1][0]).length;
    if (v.id === "hopp" && !(L.some(k => k.endsWith("^")) && (!vanlig || vanlig.length > L.length + 1))) continue;
    if (v.id === "tall" && min > 1 && !(L.filter(k => /\d/.test(k)).length >= Math.min(2, min - 1) && vanlig.length > bane.n + 1)) continue; if (v.id === "tall" && min === 1 && vanlig.length !== w - 1) continue;
    if (v.igjen && gaatt < mer) continue; if (v.igjen && min > 1 && snu < min - 1 && min < 4) continue; if (min > 1 && v.igjen && new Set(L).size < 2) continue;
    if (v.igjen && L.some((k, i) => L.length > 1 && "onhv".includes(k) && { o: "n", n: "o", h: "v", v: "h" }[k] === L[(i + 1) % L.length])) continue;   // fram og rett tilbake igjen ser dumt ut
    const unik = new Set(t.skritt.filter(s => s.t !== "snu").map(s => s.x + "," + s.y).concat(R.sx + "," + R.sy)).size === gaatt + 1; if (!unik && (v.id !== "baer" || min < 8)) continue;   // gå aldri samme vei to ganger i de lette
    prov++;
    // Poeng: svinger, hindre ved siden av veien (så den ikke er åpen), og lite som står helt for seg selv
    const paa = new Set(t.skritt.map(s => s.x + "," + s.y).concat(R.sx + "," + R.sy)); let ved = 0, lost = 0; g.forEach((l, y) => l.forEach((c, x) => { if (!"TS".includes(c)) return; [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([p, q]) => paa.has((x + p) + "," + (y + q))) ? ved++ : lost++; }));
    const rett = Math.abs(R.sx - R.hx) + Math.abs(R.sy - R.hy), omvei = v.kort === "vanlig" && !v.igjen ? min - rett : 0, unike = paa.size / Math.max(1, gaatt + 1);
    const p = snu * 1.2 + ved * .8 - lost * .9 + omvei * (min > 5 ? .9 : .1) + unike * 3 + (v.id === "igjen" ? gaatt * .4 : 0) + (v.id === "hopp" ? L.filter(k => k.endsWith("^")).length * 1.5 : 0) + (v.id === "tall" ? gaatt * .5 : 0) + r() * .5;
    if (p > bp) { bp = p; best = bane; }
  }
  return best;
}
// Hver verden i sin egen tråd
const { Worker, isMainThread, parentPort, workerData } = require("worker_threads");
if (!isMainThread) { const v = V.find(x => x.id === workerData), r = tilf(FRO[v.id]); parentPort.postMessage(MAAL[v.id].map((m, j) => { const b = lag(v, m, r); return b && { id: v.id + "-" + (j + 1), ...b }; })); }
else Promise.all(V.map(v => new Promise((ja, nei) => new Worker(__filename, { workerData: v.id }).on("message", ja).on("error", nei)))).then(alle => {
  const ut = alle.flat(); if (ut.includes(null)) { console.error("Fant ingen bane for:", alle.flatMap((l, i) => l.map((b, j) => b ? null : V[i].id + "-" + (j + 1))).filter(Boolean).join(", ")); process.exit(1); }
  if (process.argv.includes("--vis")) for (const b of ut) console.log(b.id, "plasser", b.n, "ser", b.ser, "|", M.losning(V.find(v => v.id === b.id.split("-")[0]), b).join(" ") + "\n  " + b.kart.join("\n  "));
  fs.writeFileSync(path.join(__dirname, "../js/baner.js"), "// Laget av lag/baner.js. Ikke rett her.\nconst BANER = [\n" + ut.map(b => "  " + JSON.stringify(b)).join(",\n") + "\n];\nif (typeof module !== \"undefined\") module.exports = BANER;\n");
  console.log(ut.length + " baner");
});
