/* instrumenter.js: under arbeid */
(() => {
const PI = Math.PI, cos = Math.cos, sin = Math.sin, r1 = x => Math.round(x * 10) / 10, r2 = x => Math.round(x * 100) / 100, r3 = x => Math.round(x * 1000) / 1000;
const alle = (n, f) => { let s = ""; for (let i = 0; i < n; i++) s += f(i); return s; }, fra = (n, f) => Array.from({ length: n }, (_, i) => f(i)), bl = (a, b, t) => a + (b - a) * t;
const frem = s => { let a = 7; for (const c of String(s)) a = Math.imul(a ^ c.charCodeAt(0), 2654435761) >>> 0; return () => { a = (a + 0x6d2b79f5) >>> 0; let t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
// Farger: mk mørkere (gult blir brunt, ikke grått), ly lysere
const hsl = f => { const [r, g, b] = [1, 3, 5].map(i => parseInt(f.length < 7 ? f[(i + 1) / 2] + f[(i + 1) / 2] : f.slice(i, i + 2), 16) / 255), a = Math.max(r, g, b), c = Math.min(r, g, b), d = a - c, l = (a + c) / 2; return [d ? (a === r ? ((g - b) / d + 6) % 6 : a === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60 : 0, d ? d / (1 - Math.abs(2 * l - 1)) : 0, l]; };
const hex = (H, S, L) => { S = Math.min(1, S); L = Math.max(0, Math.min(1, L)); const k = n => (n + H / 30) % 12, a = S * Math.min(L, 1 - L); return "#" + [0, 8, 4].map(n => Math.round((L - a * Math.max(-1, Math.min(k(n) - 3, 9 - k(n), 1))) * 255).toString(16).padStart(2, "0")).join(""); };
const mk = (f, k = .25) => { let [H, S, L] = hsl(f); if (H > 26 && H < 72) H -= (H - 24) * k * .8; else if (H >= 72 && H < 170) H += 16 * k; return hex(H, S * (1 - (L > .82 ? 1.15 : 0) * k), L * (1 - k)); };
const ly = (f, k = .25) => { let [H, S, L] = hsl(f); if (H < 50 && S > .3) H += 8 * k; return hex(H, S, L + (1 - L) * k); };
// Myk kurve gjennom punktene «x,y x,y* …» (* er et hjørne). Begynner teksten med M, er den en ferdig bane
const lager = {};
function K(s, lukk = true) {
  if (Array.isArray(s)) s = s.map(p => r1(p[0]) + "," + r1(p[1]) + (p[2] ? "*" : "")).join(" "); if (s[0] === "M") return s; const nk = s + lukk; if (lager[nk]) return lager[nk];
  const l = s.trim().split(/\s+/).map(t => { const m = /^(-?[\d.]+),(-?[\d.]+)(\*?)$/.exec(t); if (!m) throw new Error("Punkt: " + t); return { x: +m[1], y: +m[2], c: !!m[3] }; }), n = l.length, len = (a, b) => Math.hypot(b.x - a.x, b.y - a.y) || .01;
  const tan = i => { const p = l[i]; if (p.c || (!lukk && (i === 0 || i === n - 1))) return null; const a = l[(i - 1 + n) % n], b = l[(i + 1) % n], l1 = len(a, p), l2 = len(p, b), x = (p.x - a.x) / l1 * l2 + (b.x - p.x) / l2 * l1, y = (p.y - a.y) / l1 * l2 + (b.y - p.y) / l2 * l1, k = Math.hypot(x, y) || 1; return [x / k, y / k]; };
  let d = `M${r1(l[0].x)} ${r1(l[0].y)}`; for (let i = 0; i < (lukk ? n : n - 1); i++) { const a = l[i], b = l[(i + 1) % n], L = len(a, b), ta = tan(i), tb = tan((i + 1) % n), c2 = tb ? [b.x - tb[0] * L * .37, b.y - tb[1] * L * .37] : null, c1 = ta ? [a.x + ta[0] * L * .37, a.y + ta[1] * L * .37] : c2 ? [a.x + (c2[0] - a.x) * .45, a.y + (c2[1] - a.y) * .45] : [a.x + (b.x - a.x) / 3, a.y + (b.y - a.y) / 3], c3 = c2 || [b.x + (c1[0] - b.x) * .45, b.y + (c1[1] - b.y) * .45]; d += `C${r1(c1[0])} ${r1(c1[1])} ${r1(c3[0])} ${r1(c3[1])} ${r1(b.x)} ${r1(b.y)}`; }
  return lager[nk] = d + (lukk ? "Z" : "");
}
// Baner: ellipse og firkant med runde hjørner. sym: høyre halvdel av en form som kubiske kurver fra (0, y0), speilet til venstre
const el = (x, y, a, b = a) => `M${r1(x - a)} ${r1(y)}A${r1(a)} ${r1(b)} 0 1 1 ${r1(x + a)} ${r1(y)}A${r1(a)} ${r1(b)} 0 1 1 ${r1(x - a)} ${r1(y)}Z`;
const rr = (x, y, b, h, r = 4) => { r = Math.min(r, b / 2, h / 2); return `M${r1(x + r)} ${r1(y)}H${r1(x + b - r)}Q${r1(x + b)} ${r1(y)} ${r1(x + b)} ${r1(y + r)}V${r1(y + h - r)}Q${r1(x + b)} ${r1(y + h)} ${r1(x + b - r)} ${r1(y + h)}H${r1(x + r)}Q${r1(x)} ${r1(y + h)} ${r1(x)} ${r1(y + h - r)}V${r1(y + r)}Q${r1(x)} ${r1(y)} ${r1(x + r)} ${r1(y)}Z`; };
const sym = (y0, l, x0 = 0) => { let d = `M${r1(x0)} ${r1(y0)}`, p = [x0, y0]; const st = [p]; for (const s of l) { d += (s.length === 2 ? "L" : "C") + s.map(r1).join(" "); st.push(s); } const n = st.length, e = st[n - 1].slice(-2); if (e[0]) d += `L${-r1(e[0])} ${r1(e[1])}`; for (let i = n - 1; i > 0; i--) { const s = st[i], q = st[i - 1].slice(-2); d += s.length === 2 ? `L${-r1(q[0])} ${r1(q[1])}` : `C${-r1(s[2])} ${r1(s[3])} ${-r1(s[0])} ${r1(s[1])} ${-r1(q[0])} ${r1(q[1])}`; } return d + "Z"; };
// Enkle biter av SVG: flate, strek, ellipse, gruppe
const P = (d, f, k = "", b = 1.3, a = "") => `<path d="${K(d)}" fill="${f}"${k ? ` stroke="${k}" stroke-width="${b}" stroke-linejoin="round"` : ""}${a === "" ? "" : ` opacity="${a}"`}/>`;
const S = (d, f, b = 1.3, a = "", x = "") => `<path d="${d[0] === "M" ? d : K(d, false)}" fill="none" stroke="${f}" stroke-width="${r1(b * 10) / 10}" stroke-linecap="round" stroke-linejoin="round"${a === "" ? "" : ` opacity="${a}"`}${x}/>`;
const E = (x, y, a, b, f, k = "", w = 1.2, o = "", v = 0) => `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(a)}" ry="${r1(b)}" fill="${f}"${k ? ` stroke="${k}" stroke-width="${w}"` : ""}${o === "" ? "" : ` opacity="${o}"`}${v ? ` transform="rotate(${r1(v)} ${r1(x)} ${r1(y)})"` : ""}/>`;
const G = (x, y, v, s, inni) => `<g transform="translate(${r1(x)} ${r1(y)})${v ? `rotate(${r1(v)})` : ""}${s !== 1 ? `scale(${Array.isArray(s) ? s.map(r3).join(" ") : r3(s)})` : ""}">${inni}</g>`;
const ga = (h, nk, f) => { const v = h._v || (h._v = {}); return v[nk] || (v[nk] = f()); }; // fargeoverganger som er brukt før i samme tegning
const rund = (h, f, o) => ga(h, f + JSON.stringify(o || 0), () => h.rad([[ly(f, .34), 0], [f, .55], [mk(f, .2), 1]], { x: .34, y: .26, r: .88, ...o }));
const ned = (h, a, v = 90) => ga(h, a.join() + v, () => h.lin(a, v));
// En form med lys ovenfra til venstre: fyll, det som ligger inne i formen, myk skygge langs undersiden, lys kant oppe, og omriss i en mørkere tone
function form(h, d, { f = "#999999", k = Array.isArray(f) ? f.map(x => Array.isArray(x) ? x[0] : x)[Math.floor(f.length / 2)] : f[0] === "#" ? f : "#8a5a2a", inne = "", dyp = 5, sk = .3, lys = .3, b = 1.4, kant = mk(k, .45), v = 90 } = {}) {
  const D = K(d), s = mk(k, .5), id = h.id(), c = h.id(), [lx, ly0] = h.L || [-.55, -.83]; h.defs.push(`<path id="${id}" d="${D}"/><clipPath id="${c}"><use href="#${id}"/></clipPath>`);
  const u = a => `<use href="#${id}" ${a}/>`, st = (w, a, q) => u(`stroke-width="${r1(w)}" opacity="${r2(a)}" transform="translate(${r1(lx * q)} ${r1(ly0 * q)})"`), fl = Array.isArray(f) ? ned(h, f, v) : f[0] === "#" ? rund(h, f) : f;
  return `<g clip-path="url(#${c})">${u(`fill="${fl}"`)}${inne}${sk ? `<g fill="none" stroke="${s}">${st(dyp * 2.4, sk * .5, dyp * .62)}${st(dyp * 1.2, sk * .7, dyp * .42)}</g>` : ""}${lys ? `<g fill="none" stroke="#fff">${st(dyp * 1.3, lys * .55, -dyp * .66)}</g>` : ""}</g>${kant ? u(`fill="none" stroke="${kant}" stroke-width="${b}" stroke-linejoin="round"`) : ""}`;
}
const glans = (d, b = 3, a = .6) => S(d, "#fff", b, a);
// Punkter langs en bane (M L H V C Q Z), tettere i kurver: [[x, y, nx, ny], …] med normalen
const pktLager = {};
function langs(d, tett = 6) {
  const nk = d + tett; if (pktLager[nk]) return pktLager[nk]; const t = K(d, false).match(/[a-z]|-?\d*\.?\d+/gi), p = []; let i = 0, x = 0, y = 0, k = "", x0 = 0, y0 = 0; const n = () => +t[i++], par = (m, r) => fra(m, j => n() + (r ? (j % 2 ? y : x) : 0));
  const kurve = (f, l) => { const m = Math.max(3, Math.ceil(l / tett)); for (let j = 1; j <= m; j++) p.push(f(j / m)); };
  while (i < t.length) { if (/[a-z]/i.test(t[i])) k = t[i++]; const r = k > "Z", u = k.toUpperCase();
    if (u === "M") { [x, y] = par(2, r); x0 = x; y0 = y; p.push([x, y]); k = r ? "l" : "L"; } else if (u === "L") { [x, y] = par(2, r); p.push([x, y]); } else if (u === "H") { x = n() + (r ? x : 0); p.push([x, y]); } else if (u === "V") { y = n() + (r ? y : 0); p.push([x, y]); } else if (u === "Z") { x = x0; y = y0; p.push([x, y]); }
    else if (u === "C") { const a = [x, y, ...par(6, r)], l = Math.hypot(a[2] - a[0], a[3] - a[1]) + Math.hypot(a[4] - a[2], a[5] - a[3]) + Math.hypot(a[6] - a[4], a[7] - a[5]); kurve(u => { const v = 1 - u; return [0, 1].map(q => v * v * v * a[q] + 3 * v * v * u * a[2 + q] + 3 * v * u * u * a[4 + q] + u * u * u * a[6 + q]); }, l); x = a[6]; y = a[7]; }
    else if (u === "Q") { const a = [x, y, ...par(4, r)], l = Math.hypot(a[2] - a[0], a[3] - a[1]) + Math.hypot(a[4] - a[2], a[5] - a[3]); kurve(u => { const v = 1 - u; return [0, 1].map(q => v * v * a[q] + 2 * v * u * a[2 + q] + u * u * a[4 + q]); }, l); x = a[4]; y = a[5]; } else throw new Error("Bane: " + k); }
  const m = p.length; return pktLager[nk] = p.map((q, j) => { const a = p[Math.max(0, j - 1)], b = p[Math.min(m - 1, j + 1)], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1; return [q[0], q[1], -dy / l, dx / l]; });
}
const linje = p => "M" + p.map(q => r1(q[0]) + " " + r1(q[1])).join("L");
// Et rør langs en bane, rundt og blankt. w kan være ett tall eller [bredde ved start, …, bredde ved slutten] (jevnt fordelt) for koniske rør
function ror(h, d, w, f, { b = 1, ende = "butt", blank = .8, kant = mk(f, .55), tett = 6 } = {}) {
  const [lx, ly0] = h.L || [-.55, -.83], p = langs(d, tett), n = p.length, len = [0]; for (let i = 1; i < n; i++) len.push(len[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = len[n - 1] || 1, W = Array.isArray(w) ? i => { const t = len[i] / T * (w.length - 1), j = Math.min(w.length - 2, Math.floor(t)); return bl(w[j], w[j + 1], t - j); } : () => w;
  const strip = (fr, til) => { const a = p.map((q, i) => { const u = W(i) / 2, m = (q[2] * lx + q[3] * ly0) * fr * u, c = til * u; return [q[0] + q[2] * (m + c), q[1] + q[3] * (m + c)]; }), z = p.map((q, i) => { const u = W(i) / 2, m = (q[2] * lx + q[3] * ly0) * fr * u, c = til * u; return [q[0] + q[2] * (m - c), q[1] + q[3] * (m - c)]; }).reverse(); return linje(a.concat(z)) + "Z"; };
  if (!Array.isArray(w)) { const D = K(d, false), st = (dd, c, bb, a = "") => `<path d="${dd}" fill="none" stroke="${c}" stroke-width="${r1(bb)}" stroke-linejoin="round" stroke-linecap="${ende}"${a ? ` opacity="${a}"` : ""}/>`, off = q => linje(p.map(z => { const m = (z[2] * lx + z[3] * ly0) * q * w / 2; return [z[0] + z[2] * m, z[1] + z[3] * m]; })); return st(D, kant, w + 2 * b) + st(D, mk(f, .22), w) + st(off(.3), f, w * .64) + (w > 2.4 ? st(off(.5), ly(f, .72), w * .22, blank) : ""); }
  return P(strip(0, 1), mk(f, .24), kant, b * 2) + P(strip(0, 1), mk(f, .24)) + P(strip(.3, .68), f) + P(strip(.52, .2), ly(f, .74), "", 0, blank);
}
// Skygge på gulvet
const gulv = (h, x, y, a, b = a * .13) => h.uskygge ? "" : E(x, y, a, b, "#2a1838", "", 0, .09) + E(x, y, a * .8, b * .7, "#2a1838", "", 0, .1);
const MESS = "#e3ad35", SOLV = "#c3ccd9", KROM = "#b9c3d1", IBEN = "#38323c", ELFEN = "#fbf6e6", STAL = "#d7dde6";
/* ---------- Registeret ---------- */
const INSTR = {}, ALIAS = {}, TG = {};
// inst(id, "en fiolin|fioliner", familie, lyd, [vinkel, størrelse, midt x, midt y], h => svg i instrumentets eget mål)
const inst = (id, navn, familie, lyd, sted, tegn) => { const [e, fl] = navn.split("|"), m = /^(en|ei|et) (.+)$/.exec(e); if (INSTR[id]) throw new Error("To ganger: " + id); INSTR[id] = { navn: m ? m[2] : e, art: m ? m[1] : "", flertall: fl || e, familie, lyd: lyd || "" }; TG[id] = { sted, tegn }; };
const vri = (h, v, f) => { const g = h.L || [-.55, -.83], a = -v * PI / 180; h.L = [g[0] * cos(a) - g[1] * sin(a), g[0] * sin(a) + g[1] * cos(a)]; const s = f(); h.L = g; return s; };
// Et instrument i en scene: midten (sted) i x, y, s ganger så stort som i sitt eget mål, dreid v grader
const iN = (h, id, x, y, s = 1, v = 0, o = {}) => { const T0 = TG[id], [, , cx, cy] = T0.sted; return `<g transform="translate(${r1(x)} ${r1(y)})${v ? `rotate(${r1(v)})` : ""}scale(${o.snu ? -r3(s) : r3(s)} ${r3(s)})translate(${-cx} ${-cy})">${vri(h, v, () => T0.tegn(h, o))}</g>`; };
const finnId = id => INSTR[id] ? id : ALIAS[id] || (k => INSTR[k] ? k : ALIAS[k])(String(id).toLowerCase().replace(/æ/g, "ae").replace(/ø/g, "o").replace(/å/g, "a").replace(/[^a-z0-9]/g, ""));
F.INSTRUMENTER = INSTR;
F.instrumenter = f => Object.keys(INSTR).filter(k => !f || (typeof f === "function" ? f(INSTR[k], k) : [].concat(f).includes(INSTR[k].familie)));
const brytnavn = (t, maks, fs) => { const ord = t.split(" "), l = [""]; ord.forEach(o => { const u = l[l.length - 1]; if (u && navnBredde(u + " " + o, fs) > maks) l.push(o); else l[l.length - 1] = u ? u + " " + o : o; }); return l; };
F.instrument = (id0, o = {}) => {
  const id = finnId(id0); if (!id) throw new Error("Ukjent instrument: " + id0); const { sted: [v, s, cx, cy], tegn } = TG[id], h = bildeHjelp(id.length * 7 + id.charCodeAt(0)); h.anim = false; h.uskygge = o.skygge === false; const b = o.b || 120, B = 200; let H = B;
  let g = `<g transform="translate(100 100)${v ? `rotate(${v})` : ""}scale(${s})translate(${-cx} ${-cy})">${vri(h, v, () => tegn(h, o))}</g>`; if (o.snu) g = `<g transform="translate(200 0)scale(-1 1)">${g}</g>`;
  if (o.navn) { const t = o.navn === true ? INSTR[id].navn : o.navn, fs = Math.max(14, Math.min(26, 14.5 * B / b)), l = brytnavn(t, 198, fs), br = Math.max(...l.map(x => navnBredde(x, fs))), f2 = br > 198 ? Math.floor(fs * 198 / br) : r1(fs); l.forEach((x, i) => { g += `<text x="100" y="${r1(B + fs * (.92 + i * 1.12))}" text-anchor="middle" font-size="${f2}" font-weight="700" fill="${o.f || "var(--ink)"}">${escT(x)}</text>`; }); H = r1(B + fs * (.35 + l.length * 1.12)); }
  const st = o.x === undefined ? `class="fig" style="max-width:${b}px"` : `x="${o.x}" y="${o.y || 0}" width="${b}" height="${rd(b * H / B)}"`; return `<svg viewBox="0 0 ${B} ${H}" ${st} role="img" aria-label="${escT(o.alt || (o.navn ? INSTR[id].navn : "Tegning av et musikkinstrument"))}"><defs>${h.defs.join("")}</defs>${g}</svg>`;
};
/* ---------- Strykeinstrumentene ----------  eget mål: tuppen av hodet i (0, 0), 200 langt nedover */
const FKROPP = (u = 1, skr = 0) => sym(79, skr ? [[7, 79, 7, 84, 9, 89], [13, 98, 25, 100, 27, 111], [28.5, 119, 25, 124, 22.6, 127.4], [24.6, 128.6], [19, 132, 17.5, 141, 19.5, 147.5], [22, 154, 27, 156, 32, 157], [31, 162, 36, 166, 36, 177], [36, 192, 20, 200, 0, 200]] : [[3, 79, 5, 79.2, 7, 79.6], [18, 80.4, 28, 87, 28.2, 101], [28.3, 110, 24, 115.4, 22.6, 118.4], [23, 120.6, 25, 121.8, 26.8, 122.2], [21, 125, 18.6, 130, 18.6, 137], [18.6, 145, 23, 151, 31.4, 152.6], [30.6, 154.6, 30.6, 157, 31.4, 159.4], [33.4, 164, 35.2, 169, 35.2, 175], [35.2, 191, 21, 198.8, 0, 198.8]]);
const ffl = (u = 1) => `M${8.2 * u} 131.6C${10 * u} 128.4 ${14 * u} 129.6 ${13.6 * u} 134.4C${13.2 * u} 140 ${14.4 * u} 147 ${17 * u} 151.4C${19 * u} 155 ${15.6 * u} 158.4 ${13.4 * u} 156`;
const fhull = (u, m) => S(ffl(u), m, 1.9) + E(8.4 * u, 132.4, 1.9, 1.9, m) + E(14 * u, 155.6, 2.4, 2.4, m) + S(`M${11.2 * u} 143.4h${3 * u}`, m, .9);
// v: farge på lakken, streng: antall, stil: "fele" gir hardingfele
function fele(h, { f = "#b9561f", hake = true, bass = false, pigg = 0, stoler = false, skruer = false } = {}) {
  const K0 = FKROPP(1, bass), ribbe = mk(f, .3), ib = IBEN, br = mk(f, .62), sad = bass ? 150 : 144.6, hy = bass ? 1.12 : 1; let s = "";
  if (pigg) s += ror(h, `M0 199V${200 + pigg}`, 2.1, "#8d96a5") + P(`M-1.6 ${199 + pigg}L0 ${204 + pigg}L1.6 ${199 + pigg}Z`, "#4d5563");
  s += form(h, K0, { f: h.rad([[ly(f, .42), 0], [ly(f, .16), .35], [f, .68], [mk(f, .3), 1]], { x: .47, y: .5, r: .62 }), k: f, dyp: 4.4, b: 1.5, sk: .34, lys: .34, inne: S(K0, mk(f, .7), 6.6, .85) + S(K0, mk(f, .04), 5.2, .9) + alle(13, i => S(`M${-33 + i * 5.5} 80V200`, mk(f, .5), .5, .16)) });
  s += fhull(1, "#2a1208") + fhull(-1, "#2a1208");
  // Hals, gripebrett og hode
  s += P("M-4.8 34L-6.4 80L-7.4 84H7.4L6.4 80L4.8 34Z", ned(h, [ly(f, .3), mk(f, .15)], 0), br, 1.1);
  if (bass) { s += form(h, "M-5 35C-6.6 24 -5.6 14 -4.4 9C-3.4 4.6 3.4 4.6 4.4 9C5.6 14 6.6 24 5 35Z", { f: mk(f, .06), dyp: 1.6, b: 1.1 }) + P("M-2.6 32C-3.4 24 -3 16 -2.2 12H2.2C3 16 3.4 24 2.6 32Z", mk(f, .6)) + alle(4, i => { const v = i % 2 ? 1 : -1, y = 14.5 + (i >> 1) * 9.5 + (v > 0 ? 3 : 0); return P(rr(v > 0 ? 4.6 : -8.4, y - 2.6, 3.8, 5.2, 1), MESS, mk(MESS, .5), .6) + ror(h, `M${v * 8} ${y}H${v * 13}`, 1.5, MESS, { b: .4 }) + E(v * 15.2, y, 2.6, 3.2, rund(h, MESS), mk(MESS, .55), .7); }); }
  else { s += alle(4, i => { const v = i % 2 ? 1 : -1, y = [29.2, 23.8, 17.2, 11.8][i]; return P(`M${v * 4} ${y - 1.3}L${v * 9.4} ${y - 1.6}V${y + 1.6}L${v * 4} ${y + 1.3}Z`, ib, "#17131b", .5) + form(h, `M${v * 9} ${y - 1.4}C${v * 11} ${y - 3.6} ${v * 15.6} ${y - 3.6} ${v * 16.4} ${y}C${v * 15.6} ${y + 3.6} ${v * 11} ${y + 3.6} ${v * 9} ${y + 1.4}Z`, { f: ib, dyp: 1.2, b: .7, lys: .7 }); }) +
      form(h, "M-5 35C-5.8 26 -5.4 16 -4.6 10.6H4.6C5.4 16 5.8 26 5 35Z", { f: mk(f, .05), dyp: 1.4, b: 1.1 }) + P("M-2.7 32.4C-3.3 25 -3 17 -2.4 12.4H2.4C3 17 3.3 25 2.7 32.4Z", mk(f, .62)); }
  // Sneglen forfra: smal rygg med øynene på hver side
  s += form(h, "M-4.6 11.4C-8.2 10.6 -8.4 4.2 -4.8 3.4C-4 .8 -2 -.4 0 -.4C2 -.4 4 .8 4.8 3.4C8.4 4.2 8.2 10.6 4.6 11.4C3 12.6 -3 12.6 -4.6 11.4Z", { f, dyp: 1.6, b: 1.1, lys: .5 }) + S("M-2.6 11.6C-3.4 7 -2.6 2.8 -1.4 .8M2.6 11.6C3.4 7 2.6 2.8 1.4 .8", mk(f, .5), .8, .8) + E(-6, 7, 1.1, 1.5, mk(f, .45)) + E(6, 7, 1.1, 1.5, mk(f, .45));
  s += P(`M-4.1 35H4.1L7.1 ${bass ? 131 : 126}Q0 ${bass ? 133.4 : 128.6} -7.1 ${bass ? 131 : 126}Z`, ned(h, ["#5a525f", "#2c2630", "#19151d"], 0), "#121016", .9) + S(`M-3.2 38L-5.6 ${bass ? 127 : 122}`, "#fff", .8, .28) + P(rr(-4.5, 33.4, 9, 2.4, .8), "#1d1822");
  // Strengholder og stol
  const yh = bass ? 164 : 160.6; s += S(`M-1.6 196.6L-1.2 ${bass ? 200 : 200.4}M1.6 196.6L1.2 ${bass ? 200 : 200.4}`, "#17131b", 1.1) + form(h, `M-7 ${yh}C-7 ${yh - 2.2} 7 ${yh - 2.2} 7 ${yh}C7 ${yh + 5} 3.8 188 3.4 197H-3.4C-3.8 188 -7 ${yh + 5} -7 ${yh}Z`, { f: ib, dyp: 1.8, b: .9, lys: .55 });
  s += form(h, `M-9.6 ${sad + 3.4}L-8.6 ${sad - 1.6 * hy}C-6 ${sad - 5.4 * hy} 6 ${sad - 5.4 * hy} 8.6 ${sad - 1.6 * hy}L9.6 ${sad + 3.4}H5.4Q4.4 ${sad + 1} 2.6 ${sad + .8}Q0 ${sad + 1.6} -2.6 ${sad + .8}Q-4.4 ${sad + 1} -5.4 ${sad + 3.4}Z`, { f: "#e9c284", dyp: 1.2, b: .9 });
  const ys = [29.2, 23.8, 17.2, 11.8], st = i => { const x0 = -2.8 + i * 1.87, x1 = -5.9 + i * 3.93, x2 = -4.6 + i * 3.07, j = [0, 2, 3, 1][i]; return `M${bass ? r1(x0 * .8) : r1(x0 * .7)} ${bass ? 18 + (i % 2) * 6 : ys[j] - .5}L${r1(x0)} 34.4L${r1(x1)} ${r1(sad - (i === 1 || i === 2 ? 4.2 : 2.6) * hy)}L${r1(x2)} ${yh + 4}`; };
  s += alle(4, i => S(st(i), i < 2 ? "#cfd3da" : "#eef0f4", [1.15, .95, .85, .7][i])) + alle(4, i => E(-4.6 + i * 3.07, yh + 4.4, .8, .8, "#e9edf3")) + (skruer ? alle(4, i => ror(h, `M${r1(-4.6 + i * 3.07)} ${yh + 6}v4`, 1.3, KROM, { b: .3 })) : hake ? ror(h, `M4.6 ${yh + 5.6}v3.4`, 1.3, KROM, { b: .3 }) : "");
  if (hake) s += form(h, "M-3.6 198C-4 193 -4.4 187 -9 183.6C-14 180 -23.6 180 -28.6 184.6C-30 192 -21 200.6 -11 201.8C-7 202.2 -4 201 -3.6 198Z", { f: "#2f2933", dyp: 2.4, b: .9, lys: .6 }) + S("M-26 185.6C-22 182.4 -14 182.8 -10.4 186", "#fff", 1.4, .4);
  return s;
}
// Bue langs y-aksen: spissen i (0, 0), l lang. Hårene til høyre
const bueT = (h, l = 190, f = "#8e3f1c", tykk = 1) => { const t = tykk, y = l - 26 * t; return P(`M${3.1 * t} ${3 * t}L${4 * t} ${y - 2}L${7.2 * t} ${y + 2}V${y + 4}L${4.6 * t} ${y + 4}L${2 * t} ${4 * t}Z`, "#f6f2e6", "#b9b09a", .6) + S(`M${4 * t} ${8 * t}L${5.6 * t} ${y}`, "#c9c0a8", .5) + ror(h, `M${.4 * t} ${2 * t}C${1.6 * t} ${l * .3} ${2.4 * t} ${l * .55} ${.6 * t} ${l - 3 * t}`, [1.9 * t, 2.2 * t, 2.8 * t, 3.2 * t], f, { b: .5, blank: .7 }) + form(h, `M${-.8 * t} ${3 * t}L${.2 * t} ${-1.6 * t}L${4.4 * t} ${1.8 * t}L${3.6 * t} ${6 * t}L${1.6 * t} ${5 * t}L${1.4 * t} ${9 * t}Z`, { f, dyp: 1, b: .7 }) + ror(h, `M${r1(1.4 * t)} ${r1(y - 13 * t)}L${r1(1 * t)} ${r1(y - 2 * t)}`, 3.3 * t, "#c9ced8", { b: .4 }) + form(h, `M${.2 * t} ${y}H${7.4 * t}C${8.6 * t} ${y + 5 * t} ${6.6 * t} ${y + 12 * t} ${7 * t} ${y + 15 * t}H${.2 * t}Z`, { f: "#2c2630", dyp: 1.4, b: .7 }) + E(3.9 * t, y + 7.4 * t, 1.7 * t, 1.7 * t, "#e9f3f2", "#9fb4b4", .5) + ror(h, `M${.6 * t} ${l - 5 * t}V${l + 2 * t}`, 3.2 * t, "#d9dee6", { b: .4 }); };
const medBue = (h, s, x, y, v, l, t, f) => G(x, y, v, 1, vri(h, v, () => bueT(h, l, f, t))) + s;
inst("fiolin", "en fiolin|fioliner", "streng", "fiolin", [38, .92, -4, 100], h => medBue(h, fele(h), -45, 12, -4, 186, 1));
inst("bratsj", "en bratsj|bratsjer", "streng", "bratsj", [38, .98, -4, 100], h => medBue(h, fele(h, { f: "#96421a" }), -45, 14, -4, 182, 1.12));
inst("cello", "en cello|celloer", "streng", "cello", [0, .86, 4, 113], h => gulv(h, 0, 228, 34) + fele(h, { f: "#a94a1c", hake: false, pigg: 26, skruer: true }) + G(54, 22, 6, 1, vri(h, 6, () => bueT(h, 172, "#7f3617", 1.25))));
inst("kontrabass", "en kontrabass|kontrabasser", "streng", "kontrabass", [0, .92, 4, 106], h => gulv(h, 0, 213, 36) + fele(h, { f: "#8f3d17", hake: false, bass: true, pigg: 10 }) + G(53, 50, 5, 1, vri(h, 5, () => bueT(h, 136, "#6d2d13", 1.35))));
ALIAS.strykebass = "kontrabass"; ALIAS.knips = "fiolin"; ALIAS.strykere = "fiolin";
inst("bue", "en bue|buer", "utstyr", "", [52, .98, 3, 95], h => bueT(h, 188, "#8e3f1c", 1.5));
})();
