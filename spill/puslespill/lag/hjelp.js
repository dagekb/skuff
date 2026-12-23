// Hjelpere for bildene til puslespillet. Bildene tegnes som SVG (1200 x 900) av skriptene her, og lagres som WebP av lag.js.
// Siden laster aldri disse skriptene, bare de ferdige bildene i bilder/.
const BILDER = [];
const bilde = o => BILDER.push(o);

// Tilfeldighet med fast frø, så bildet blir likt hver gang
function rnd(fro) { let a = fro >>> 0; const f = () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  return { f, tall: (a, b) => a + (b - a) * f(), hel: (a, b) => Math.floor(a + (b - a + 1) * f()), av: l => l[Math.floor(f() * l.length)], sjanse: p => f() < p }; }

const n1 = v => Math.round(v * 10) / 10;
const at = o => Object.entries(o || {}).map(([k, v]) => v == null ? "" : ` ${k}="${typeof v === "number" ? n1(v) : v}"`).join("");
const T = {
  el: (x, y, rx, ry, fill, o) => `<ellipse cx="${n1(x)}" cy="${n1(y)}" rx="${n1(rx)}" ry="${n1(ry)}" fill="${fill}"${at(o)}/>`,
  si: (x, y, r, fill, o) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(r)}" fill="${fill}"${at(o)}/>`,
  re: (x, y, w, h, fill, o) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w)}" height="${n1(h)}" fill="${fill}"${at(o)}/>`,
  st: (d, fill, o) => `<path d="${d}" fill="${fill}"${at(o)}/>`,                                   // fylt form
  li: (d, stroke, b = 4, o) => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"${at(o)}/>`,   // strek
  po: (p, fill, o) => `<polygon points="${p.map(q => n1(q[0]) + "," + n1(q[1])).join(" ")}" fill="${fill}"${at(o)}/>`,
  gr: (x, y, inn, { s = 1, r = 0, sx = 1 } = {}) => `<g transform="translate(${n1(x)} ${n1(y)})${r ? ` rotate(${n1(r)})` : ""}${s !== 1 || sx !== 1 ? ` scale(${(s * sx).toFixed(3)} ${s.toFixed(3)})` : ""}">${inn}</g>`,   // flytt, snu, skaler (sx: -1 speiler)
  lin: (id, stopp, [x1, y1, x2, y2] = [0, 0, 0, 1]) => `<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stopp.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? "" : ` stop-opacity="${a}"`}/>`).join("")}</linearGradient>`,
  rad: (id, stopp, [cx, cy, r] = [.5, .5, .5]) => `<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stopp.map(([o, c, a]) => `<stop offset="${o}" stop-color="${c}"${a == null ? "" : ` stop-opacity="${a}"`}/>`).join("")}</radialGradient>`
};
// Lysere (p > 0) eller mørkere (p < 0) utgave av en farge, p fra -1 til 1
const tone = (hex, p) => "#" + [1, 3, 5].map(i => { const v = parseInt(hex.slice(i, i + 2), 16), m = p < 0 ? v * (1 + p) : v + (255 - v) * p; return Math.round(Math.max(0, Math.min(255, m))).toString(16).padStart(2, "0"); }).join("");
// Myk lukket form gjennom punktene (Catmull-Rom), fin til skyer, øyer, steiner og dyrekropper
const myk = (p, lukket = true) => { const l = p.length, P = i => p[lukket ? (i + l) % l : Math.max(0, Math.min(l - 1, i))]; let d = `M${n1(p[0][0])} ${n1(p[0][1])}`; for (let i = 0; i < (lukket ? l : l - 1); i++) { const [a, b, c, e] = [P(i - 1), P(i), P(i + 1), P(i + 2)]; d += `C${n1(b[0] + (c[0] - a[0]) / 6)} ${n1(b[1] + (c[1] - a[1]) / 6)} ${n1(c[0] - (e[0] - b[0]) / 6)} ${n1(c[1] - (e[1] - b[1]) / 6)} ${n1(c[0])} ${n1(c[1])}`; } return d + (lukket ? "Z" : ""); };
module.exports = { BILDER, bilde, rnd, T, tone, myk, n1 };
