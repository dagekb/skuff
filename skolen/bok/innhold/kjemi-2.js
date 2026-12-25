/* Kjemi 2 (VG3): «Den siste tønna fra Rjukan». Hele boka følger 14 kilo nitrogen, fra lufta over Rjukan til en brødskive.
   Alt om Rjukan og Notodden er ekte: UNESCO-nominasjonen «Rjukan–Notodden Industrial Heritage Site» (nr. 1486, 2014) er hovedkilden (tønner, ovner, kWh per tonn, tonn nitrogen, datoer).
   Selve den siste tønna er et tankeeksperiment, og det står i boka. Personene (Julie, Ravn og læreren Fredrik) og målingene deres er funnet på.
   Svarene på de to spørsmålene fra side 1 kommer i kapittel 9 og 13. De skal ikke røpes i kapittelnavn, ordliste, baksidetekst eller figurer før det.
   Tegnesakene deles gjennom BOKER["kjemi-2"].v. Ett kapittel per fil. */
{
const S = "var(--ink)", BLA = "#2d6db3", ROD = "#c4402f", GRONN = "#3f8a57", GUL = "#eeb43a", GRA = "#8b96a0", ORANSJE = "#e07b2c", IS = "#e9f3f8", ISBLA = "#a9cfe0", DYP = "#12304a", KULL = "#2c2e36", LILLA = "#6b56a8";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 3, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const SERIF = "Kildeserif,Georgia,serif";
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 600, k = "", serif = false, halo = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.2)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${SERIF}"` : ""}${halo ? ` stroke="${halo}" stroke-width="${rd(s * .24)}" stroke-linejoin="round" paint-order="stroke"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 2.8) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h, ekstra = "") => svg.replace(/^<svg [^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}" ${ekstra}>`);
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const terning = fro => { let k = fro; return () => (k = (k * 16807) % 2147483647) / 2147483647; };
const flytkort = (l, o = {}) => { const n = l.length, b = o.b || 640 / n - 22, h = o.h || 84, H = h + 8, sk = o.s || rd(Math.min(18, (b - 14) / (.475 * Math.max(...l.flatMap(x => x[0].split("\n").map(t => t.length)))))); return fig(n * (b + 26) - 26, H, l.map(([t, f], i) => R(i * (b + 26), 4, b, h, f, 8, 2) + TX(i * (b + 26) + b / 2, 4 + h / 2 + 6 - (t.split("\n").length - 1) * 11, t, { s: sk }) + (i ? pil(i * (b + 26) - 24, 4 + h / 2, i * (b + 26) - 3, 4 + h / 2, S, 2.8) : "")).join(""), o.alt || l.map(x => x[0].replace(/\n/g, " ")).join(", så "), o.maks || 600); };
const diagram = o => {
  const b = o.b || 460, h = o.h || 290, L = o.L || 62, T0 = 32, X1 = b - 16, Y1 = h - 48, [xa, xb, xs] = o.x, [ya, yb, ys] = o.y, X = v => L + (v - xa) / (xb - xa) * (X1 - L), Y = v => o.ned ? T0 + (v - ya) / (yb - ya) * (Y1 - T0) : Y1 - (v - ya) / (yb - ya) * (Y1 - T0); let u = "";
  for (const [a, c, f, n] of o.soner || []) u += `<rect x="${rd(X(a))}" y="${T0}" width="${rd(X(c) - X(a))}" height="${Y1 - T0}" fill="${f}" opacity=".35"/>` + (n ? TX((X(a) + X(c)) / 2, T0 + 17, n, { s: 15 }) : "");
  for (let v = ya; v <= yb + 1e-9; v += ys) u += strek(`M${L} ${rd(Y(v))}H${X1}`, S, 1, 'opacity=".2"') + TX(L - 8, Y(v) + 5, tall(Math.round(v * 1000) / 1000), { s: 15, a: "end", v: 500 });
  for (let v = xa; v <= xb + 1e-9; v += xs) u += strek(`M${rd(X(v))} ${Y1}v6`, S, 1.6) + TX(X(v), Y1 + 22, o.xt ? o.xt(v) : tall(Math.round(v * 1000) / 1000), { s: 15, v: 500 });
  const glatt = p => p.map(([x, y], i) => { if (!i) return `M${rd(X(x))} ${rd(Y(y))}`; const q = p[i - 1], e = p[i - 2] || q, n = p[i + 1] || p[i]; return `C${rd(X(q[0] + (x - e[0]) / 6))} ${rd(Y(q[1] + (y - e[1]) / 6))} ${rd(X(x - (n[0] - q[0]) / 6))} ${rd(Y(y - (n[1] - q[1]) / 6))} ${rd(X(x))} ${rd(Y(y))}`; }).join("");
  for (const s of o.serier) { const f = s.f || BLA; if (s.linje !== false) u += strek(s.glatt === false ? "M" + s.p.map(([x, y]) => `${rd(X(x))} ${rd(Y(y))}`).join("L") : glatt(s.p), f, 3, s.stiplet ? 'stroke-dasharray="7 7"' : ""); if (s.feil) u += s.p.map(([x, y]) => strek(`M${rd(X(x))} ${rd(Y(y - s.feil))}V${rd(Y(y + s.feil))}M${rd(X(x) - 6)} ${rd(Y(y - s.feil))}h12M${rd(X(x) - 6)} ${rd(Y(y + s.feil))}h12`, S, 1.8)).join(""); if (s.punkt) u += s.p.map(([x, y]) => C(X(x), Y(y), 5, f, 1.8)).join(""); if (s.navn) u += TX(X(s.sted[0]), Y(s.sted[1]), s.navn, { s: 16, f, halo: "#fff", a: s.a || "middle" }); }
  return fig(b, h, R(L, T0, X1 - L, Y1 - T0, "#fff", 0, 0) + u + (o.ekstra ? o.ekstra(X, Y) : "") + strek(`M${L} ${T0 - 6}V${Y1}H${X1 + 4}`, S, 2.2) + TX(4, 17, o.yn, { s: 15.5, a: "start" }) + TX(X1, h - 5, o.xn, { s: 15.5, a: "end" }), o.alt, o.maks || b);
};
const soylediagram = (l, o) => { const b = o.b || 560, h = o.h || 270, m = Math.max(...l.map(x => x[1])), B = (b - 60) / l.length, Y = v => h - 50 - v / m * (h - 96); return fig(b, h, l.map(([n, v, f], i) => R(44 + i * B + 3, Y(v), B - 6, h - 50 - Y(v), f || "#7fa9d4", 2, 1.6) + TX(44 + i * B + B / 2, h - 28, n, { s: 16, v: 500 }) + (v > 0 ? TX(44 + i * B + B / 2, Y(v) - 7, tall(v), { s: 15.5, v: 500 }) : "")).join("") + strek(`M44 ${h - 50}H${b - 10}`, S, 2.2) + TX(b - 10, h - 5, o.xn, { s: 16, a: "end" }) + TX(4, 17, o.yn, { s: 16, a: "start" }), o.alt, o.maks || b); };
const blande = (a, b, t) => "#" + [0, 2, 4].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const HAV = "#c3dce8", MORK = "#22272e", RUST = "#b5562b", RUSTLYS = "#e0a071", VANN = "#dcebf3", CUBLA = "#5aa5d6", LYSGUL = "#fdf0c8", LYSBLA = "#dbe8f5", LYSGRONN = "#dcead4", LYSROD = "#f6dccb", LYSLILLA = "#e3dcf0", LYSGRA = "#e4e8ec";
const ion = (x, y, r, t, f, o = {}) => C(x, y, r, f, 2) + TX(x, y + (o.s || r * .78) * .35, t, { s: o.s || r * .78, f: o.tf || MORK });
const vannmol = (x, y, s = 1, v = 0) => G(x, y, s, C(-10, 9, 6.5, "#fff", 1.5) + C(10, 9, 6.5, "#fff", 1.5) + C(0, 0, 10.5, "#e4523b", 1.6), v);
const kappe = (x, y, r, n, pluss = true, s = 1, start = 0) => seri(n, i => { const a = start + i / n * 2 * Math.PI; return vannmol(x + r * Math.cos(a), y + r * Math.sin(a), s, a * 180 / Math.PI + (pluss ? -90 : 90)); });
const beger = (x, y, b, h, f, niva = .7, o = {}) => { const t = y - h * niva; return (niva ? P(`M${x - b / 2 + 2} ${rd(t)}H${x + b / 2 - 2}V${y - 6}Q${x + b / 2 - 2} ${y - 2} ${x + b / 2 - 7} ${y - 2}H${x - b / 2 + 7}Q${x - b / 2 + 2} ${y - 2} ${x - b / 2 + 2} ${y - 6}Z`, f, 0) + strek(`M${x - b / 2 + 2} ${rd(t)}H${x + b / 2 - 2}`, S, 1.4) : "") + (o.inni || "") + strek(`M${x - b / 2 - 5} ${y - h}L${x - b / 2} ${y - h + 6}V${y - 6}Q${x - b / 2} ${y} ${x - b / 2 + 6} ${y}H${x + b / 2 - 6}Q${x + b / 2} ${y} ${x + b / 2} ${y - 6}V${y - h}`, S, 2.6); };
const trippel = (a, b, c, alt, o = {}) => { const h = o.h || 236, k = (x, n, i, f) => R(x, 30, 204, h - 32, f, 8, 2) + TX(x + 102, 20, n, { s: 18 }) + `<g transform="translate(${x} 30)">${i}</g>`; return fig(640, h, k(1, "det vi ser", a, "#fff") + k(218, "partiklene", b, "#f3f8fb") + k(435, "symbolene", c, "#fffaf0"), alt, 620); };
const sym = (l, o = {}) => l.map((t, i) => TX(102, (o.y || 70) + i * (o.d || 34), t, { s: o.s || 20, f: o.f || MORK })).join("");
/* ---------- Tønna: foten står i (x, y), 170 høy ---------- */
let tlnr = 0;
const tonne = (x, y, s, o = {}) => { const f = o.f || "#c79a5b", m = blande(f.slice(1), "000000", .22), k = o.kant || "#3a2a17", id = "tn" + ++tlnr, kr = "M-46 0C-64 -48 -64 -122 -46 -170H46C64 -122 64 -48 46 0Z", band = (b, h) => { const w = 46 + 17 * (1 - ((b + 85) / 85) ** 2); return P(`M${rd(-w)} ${b}Q0 ${b + 9} ${rd(w)} ${b}V${b - h}Q0 ${b - h + 9} ${rd(-w)} ${b - h}Z`, "#5b5148", 1.6, k); };
  return G(x, y, s, `<clipPath id="${id}"><path d="${kr}"/></clipPath>` + P(kr, f, 0) + `<g clip-path="url(#${id})">` + P("M20 0C34 -48 34 -122 20 -170H70V0Z", m, 0, k, 'opacity=".55"') + [-34, -20, -7, 7, 20, 34].map(a => strek(`M${a} 4C${rd(a * 1.38)} -48 ${rd(a * 1.38)} -122 ${a} -174`, k, 1.5, 'opacity=".6"')).join("") + "</g>" + P(kr, "none", 3, k) + band(-10, 11) + band(-44, 11) + band(-117, 11) + band(-150, 11)
    + (o.apen ? E(0, -170, 46, 10, "#8a6a3c", 2.6, k) + E(0, -169, 38, 7, "#f3ead6", 0) : E(0, -170, 46, 9, blande(f.slice(1), "ffffff", .18), 2.6, k)) + (o.tekst === false ? "" : TX(0, -84, o.tekst || "NORGE-\nSALPETER", { s: 17, f: "#2a1c0c", v: 700 }))); };
/* ---------- Fraktbrevet: én linje til for hvert kapittel ---------- */
const LINJER = [["innhold", "kalsiumnitrat, 14 % ± 1 % nitrogen"], ["elektroner", "gitt fra seg: fem per nitrogenatom"], ["utbytte", "høyst 6 % NO i gassen"], ["temperatur", "3000 °C, ellers går det ikke"], ["syre", "63 kg salpetersyre møtte 50 kg kalk"], ["ved regn", "alt løser seg opp"], ["hjelp", "ingen katalysator, bare varme"], ["karbon", "ingen bindinger til karbon ennå"], ["mottaker", "65 % planter, 13 % jord,\n10 % vann, resten trolig luft"], ["næring", "høyst 88 kg protein, én person i fire år"], ["strøm", "850 kWh fra Rjukanfossen"], ["kontroll", "undersøkt av Julie og Ravn"]];
const fraktbrev = n => { let y = 64; const u = LINJER.map(([a, b], i) => { const l = b.split("\n").length, h = i < n && l > 1 ? 54 : 32, Y = y; y += h; return TX(148, Y + 22, a, { s: 18, a: "end", v: 500, f: "#5d5a50" }) + strek(`M160 ${Y + h - 3}H544`, "#b9b3a2", 1.4, i < n ? "" : 'stroke-dasharray="2 6"') + (i < n ? TX(168, Y + 22, b, { s: 19, a: "start", f: i === n - 1 ? "#9a3412" : MORK }) : ""); }).join(""); return fig(560, y + 14, R(2, 2, 556, y + 10, "#fbf6e8", 4, 2.6) + R(9, 9, 542, y - 4, "none", 2, 1.2, "#8d8a80") + TX(280, 42, "FRAKTBREV · 1 TØNNE · RJUKAN 1928", { s: 20, f: MORK }) + strek("M22 55H538", MORK, 2) + u, "Fraktbrevet til tønna. " + LINJER.slice(0, n).map(([a, b]) => a + ": " + b.replace(/\n/g, " ")).join(". ") + (n < LINJER.length ? ". Resten av linjene er tomme" : ""), 480); };
/* ---------- Strukturformler: at = [[x, y, "CH₃", { a: "start", f }]], bd = [[fra, til, orden, { f, w }]] ---------- */
const struk = (at, bd, o = {}) => { const s = o.s || 20, box = ([, , t, q = {}]) => { if (!t) return null; const n = [...String(t).replace(/[₀-₉⁺⁻⁰¹²³⁴-⁹]/g, "i")].reduce((u, c) => u + (c === "i" ? .4 : /[A-ZØ]/.test(c) ? .7 : .52), 0) * s, a = q.a || "middle"; return a === "start" ? [-.4 * s, n - .3 * s] : a === "end" ? [-n + .3 * s, .4 * s] : [-n / 2 - 1, n / 2 + 1]; }, kutt = (A, dx, dy) => { const b = box(A); if (!b) return 0; const h = .52 * s, tx = dx > 0 ? b[1] / dx : dx < 0 ? b[0] / dx : 1e9, ty = dy ? h / Math.abs(dy) : 1e9; return Math.min(tx, ty) + 2; };
  return bd.map(([i, j, n = 1, q = {}]) => { const A = at[i], B = at[j], L = Math.hypot(B[0] - A[0], B[1] - A[1]), dx = (B[0] - A[0]) / L, dy = (B[1] - A[1]) / L, a = kutt(A, dx, dy), b = L - kutt(B, -dx, -dy), lin = d => strek(`M${rd(A[0] + dx * a - dy * d)} ${rd(A[1] + dy * a + dx * d)}L${rd(A[0] + dx * b - dy * d)} ${rd(A[1] + dy * b + dx * d)}`, q.f || S, q.w || 2.5, q.stiplet ? 'stroke-dasharray="5 5"' : ""); if (q.kile) { const p = [A[0] + dx * a, A[1] + dy * a], r = [A[0] + dx * b, A[1] + dy * b]; return `<path d="M${rd(p[0])} ${rd(p[1])}L${rd(r[0] - dy * 5.5)} ${rd(r[1] + dx * 5.5)}L${rd(r[0] + dy * 5.5)} ${rd(r[1] - dx * 5.5)}Z" fill="${q.f || S}"/>`; } if (q.indre) { const d = 6.4 * q.indre, m = .14 * (b - a); return lin(0) + strek(`M${rd(A[0] + dx * (a + m) - dy * d)} ${rd(A[1] + dy * (a + m) + dx * d)}L${rd(A[0] + dx * (b - m) - dy * d)} ${rd(A[1] + dy * (b - m) + dx * d)}`, q.f || S, 2.5); } return n === 1 ? lin(0) : n === 2 ? lin(-3.4) + lin(3.4) : lin(-5.6) + lin(0) + lin(5.6); }).join("")
    + at.map(([x, y, t, q = {}]) => t ? TX(q.a === "start" ? x - .36 * s : q.a === "end" ? x + .36 * s : x, y + s * .35, t, { s, f: q.f || S, a: q.a || "middle", v: 600 }) : "").join(""); };
// benzenring med hjørne opp: gir atomene og bindingene, resten hektes på hjørnene 0 (øverst) til 5, med klokka
const ringat = (x, y, r = 34) => seri2(6, i => [x + r * Math.sin(i * Math.PI / 3), y - r * Math.cos(i * Math.PI / 3), ""]), RINGB = [[0, 1, 1, { indre: 1 }], [1, 2], [2, 3, 1, { indre: 1 }], [3, 4], [4, 5, 1, { indre: 1 }], [5, 0]];
function seri2(n, f) { return Array.from({ length: n }, (_, i) => f(i)); }
// elektronpil: fra elektronparet til dit det går
const bue = (x1, y1, cx, cy, x2, y2, f = ROD, w = 2.8) => { const v = Math.atan2(y2 - cy, x2 - cx), l = 13, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}Q${rd(cx)} ${rd(cy)} ${rd(x2 - 8 * Math.cos(v))} ${rd(y2 - 8 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const par = (x, y, v = 0, f = S) => { const a = v * Math.PI / 180; return C(x - 4.4 * Math.cos(a), y - 4.4 * Math.sin(a), 2.8, f, 0) + C(x + 4.4 * Math.cos(a), y + 4.4 * Math.sin(a), 2.8, f, 0); };
const pk = (a, b, d, f) => { const l = []; for (let t = a; t <= b + 1e-9; t += d) l.push([t, f(t)]); return l; };
/* ---------- Lysbuen: en skive av ild mellom to kobberrør ---------- */
const lysbue = (x, y, r, o = {}) => { const id = "lb" + ++tlnr; return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="#fffdf2"/><stop offset=".45" stop-color="#ffe9a3"/><stop offset=".78" stop-color="#ffae4a"/><stop offset="1" stop-color="#d1558a" stop-opacity=".35"/></radialGradient></defs>` + C(x, y, r, `url(#${id})`, 0) + seri(o.n || 26, i => { const a = i / (o.n || 26) * 2 * Math.PI + .1, k = .74 + .22 * ((i * 7) % 5) / 4; return strek(`M${rd(x + r * .16 * Math.cos(a))} ${rd(y + r * .16 * Math.sin(a))}Q${rd(x + r * .5 * Math.cos(a + .1))} ${rd(y + r * .5 * Math.sin(a + .1))} ${rd(x + r * k * Math.cos(a))} ${rd(y + r * k * Math.sin(a))}`, "#fff", r * .02, 'opacity=".7"'); }) + P(`M${x - r * 1.14} ${y - r * .07}H${x - r * .1}Q${x - r * .03} ${y} ${x - r * .1} ${y + r * .07}H${x - r * 1.14}Z`, "#b9683a", 2.2, "#5a2d14") + P(`M${x + r * 1.14} ${y - r * .07}H${x + r * .1}Q${x + r * .03} ${y} ${x + r * .1} ${y + r * .07}H${x + r * 1.14}Z`, "#b9683a", 2.2, "#5a2d14"); };
const forside = () => { const r = terning(7), id = "k2f"; let u = `<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1730"/><stop offset=".55" stop-color="#2b3d63"/><stop offset="1" stop-color="#7a6a86"/></linearGradient><radialGradient id="${id}g"><stop offset="0" stop-color="#ffd98a" stop-opacity=".75"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></radialGradient><clipPath id="${id}c"><rect width="1000" height="850" rx="10"/></clipPath></defs><g clip-path="url(#${id}c)">` + R(0, 0, 1000, 850, `url(#${id}h)`, 0, 0);
  u += seri(46, () => C(r() * 1000, r() * 300, .8 + r() * 1.8, "#dfe8ff", 0));
  u += P("M250 470L430 300L506 196L560 262L610 300L760 470Z", "#5a6a8c", 0) + P("M506 196L560 262L548 292L526 268L508 300L490 258L470 280L452 274Z", "#dfe6f2", 0);
  u += P("M-10 850V170C70 210 130 300 190 330S320 470 380 560S430 700 440 850Z", "#1b2742", 0) + P("M1010 850V130C930 190 880 280 820 320S700 450 640 560S600 700 590 850Z", "#16213a", 0);
  u += P("M196 330C214 400 206 470 232 560S240 700 250 760H296C290 690 300 640 280 560S252 420 226 344Z", "#dbe6f3", 0, S, 'opacity=".85"') + seri(7, i => strek(`M${212 + i * 9} ${370 + i * 22}C${226 + i * 9} ${460 + i * 12} ${222 + i * 8} ${560} ${244 + i * 7} 740`, "#9fb6d2", 2.4, 'opacity=".7"'));
  // kraftstasjonen
  u += R(676, 420, 330, 190, "#8d8391", 0, 0) + R(664, 404, 350, 22, "#6d6474", 0, 0) + seri(7, i => P(`M${694 + i * 44} 590V${478}Q${708 + i * 44} 450 ${722 + i * 44} 478V590Z`, "#ffdf94", 2, "#4b4353") + strek(`M${708 + i * 44} 464V590M${694 + i * 44} 520H${722 + i * 44}M${694 + i * 44} 555H${722 + i * 44}`, "#4b4353", 2)) + seri(4, i => strek(`M${800 + i * 26} 404L${880 + i * 34} 190`, "#5a5364", 9));
  u += C(520, 560, 380, `url(#${id}g)`, 0) + P("M-10 760C200 730 800 730 1010 760V860H-10Z", "#241f2b", 0);
  // ovnen
  u += C(520, 540, 232, "#4a4552", 6, "#1d1a22") + C(520, 540, 204, "#2b2730", 5, "#1d1a22") + seri(16, i => { const a = i / 16 * 2 * Math.PI; return C(520 + 218 * Math.cos(a), 540 + 218 * Math.sin(a), 7, "#8d8796", 2, "#1d1a22"); }) + R(400, 752, 240, 34, "#38333f", 3, 4, "#1d1a22") + lysbue(520, 540, 186, { n: 34 });
  u += tonne(168, 822, 1.55, { kant: "#241808" }) + tonne(850, 826, 1.35, { f: "#b98a4d", kant: "#241808", tekst: "NORGE-\nSALPETER" }) + tonne(312, 836, 1.1, { f: "#ad7f45", kant: "#241808", tekst: false });
  return F.svg(1000, 850, u + "</g>", { alt: "En dal om natten med en foss, en kraftstasjon med lys i vinduene og et fjell med snø. I midten en rund jernovn med en stor skive av ild mellom to kobberrør. Foran står tre tretønner merket Norgesalpeter" }); };
const ORD = {
  "addisjon": "Reaksjon der et molekyl legger seg til en dobbeltbinding eller trippelbinding. Ingen atomer går ut.",
  "addisjonspolymer": "Lang kjede av molekyler som har åpnet dobbeltbindingen sin og bundet seg til hverandre.",
  "aktiveringsenergi": "Energien som minst må til for at partikler som støter sammen, skal reagere.",
  "aktivt sete": "Lommen i et enzym der substratet fester seg og reaksjonen skjer.",
  "aminosyre": "Molekyl med både en aminogruppe og en karboksylgruppe. Byggestein i proteiner.",
  "anode": "Elektroden der oksidasjonen skjer.",
  "atomøkonomi": "Hvor stor del av massen til reaktantene som havner i produktet du vil ha.",
  "buffer": "Løsning med mye av både en svak syre og basen dens. pH endrer seg lite når det tilsettes litt syre eller base.",
  "denaturering": "Når et protein mister formen sin, for eksempel ved varme eller feil pH. Kjeden er hel, men den virker ikke lenger.",
  "E-faktor": "Masse avfall delt på masse produkt.",
  "ekvivalenspunkt": "Punktet i en titrering der det er tilsatt akkurat så mye at alt har reagert.",
  "elektrofil": "Partikkel med for lite elektroner. Den tar imot et elektronpar.",
  "elektrolyse": "Redoksreaksjon som drives av en strømkilde.",
  "eliminasjon": "Reaksjon der et lite molekyl går ut og det dannes en dobbeltbinding.",
  "enantiomerer": "To molekyler som er speilbilder av hverandre og ikke kan legges oppå hverandre.",
  "entalpi": "Mål på energien som avgis eller tas opp som varme ved konstant trykk. Symbolet er H.",
  "entropi": "Mål på hvor mange måter energi og partikler kan fordele seg på. Symbolet er S.",
  "enzym": "Stoff, nesten alltid et protein, som er katalysator i levende celler.",
  "ester": "Stoff laget av en syre og en alkohol, med vann som biprodukt.",
  "Faradays konstant": "Ladningen til ett mol elektroner, 96 500 C/mol.",
  "fellesion": "Ion som er i løsningen fra før, og som også finnes i saltet. Det gjør saltet mindre løselig.",
  "funksjonell enhet": "Jobben to produkter sammenlignes på, for eksempel å frakte 1000 liter brus.",
  "funksjonell gruppe": "Den delen av et organisk molekyl som bestemmer hvordan det reagerer.",
  "galvanisk celle": "To halvceller som er koblet sammen, slik at en redoksreaksjon gir strøm.",
  "Gibbs-energi": "Størrelsen som avgjør om en reaksjon er spontan ved konstant trykk og temperatur. ΔG = ΔH − TΔS.",
  "grønn kjemi": "Å planlegge stoffer og prosesser slik at avfall og fare ikke oppstår.",
  "halvreaksjon": "Den ene halvdelen av en redoksreaksjon, skrevet med elektroner.",
  "herdeplast": "Plast med kovalente bindinger på tvers av kjedene. Den kan ikke smeltes om.",
  "hydrolyse": "Reaksjon der vann deler et molekyl.",
  "hypotese": "Et begrunnet svar som kan vise seg å være galt.",
  "indikator": "Stoff som skifter farge i et bestemt område, for eksempel når pH endres.",
  "isoelektrisk punkt": "Den pH-en der en aminosyre eller et protein har like mange positive og negative ladninger.",
  "karbokation": "Molekyl der et karbonatom har positiv ladning. Et kortlivet mellomprodukt.",
  "katalysator": "Stoff som gir reaksjonen en vei med lavere aktiveringsenergi og ikke brukes opp.",
  "katode": "Elektroden der reduksjonen skjer.",
  "kiralt senter": "Karbonatom med fire ulike grupper.",
  "kondensasjon": "Reaksjon der to molekyler settes sammen og et lite molekyl, ofte vann, går ut.",
  "kondensasjonspolymer": "Kjede der hver nye binding har gitt fra seg et lite molekyl. Polyester og polyamid er eksempler.",
  "korrosjon": "Metall som oksideres av omgivelsene. Rust er korrosjon av jern.",
  "kromatografi": "Metode som skiller stoffer fordi de fester seg ulikt mens de fraktes av en væske eller gass.",
  "Le Chateliers prinsipp": "Når et system i likevekt blir forstyrret, går reaksjonen i den retningen som motvirker forstyrrelsen.",
  "likevektskonstant": "Tallet som forholdet mellom produkter og reaktanter ender på ved likevekt. Det endrer seg bare med temperaturen.",
  "livsløpsvurdering": "Regnskap for hele livet til et produkt, fra råvare til avfall.",
  "lystgass": "N₂O, en gass som varmer mye mer enn CO₂. Den dannes blant annet i jord og i salpetersyrefabrikker.",
  "løselighetsprodukt": "Likevektskonstanten for et tungt løselig salt i vann. Symbolet er Ksp.",
  "massespektrometri": "Metode som slår molekyler i biter og måler massen til bitene.",
  "mikroplast": "Plastbiter som er mindre enn omtrent 5 mm.",
  "molekylion": "Hele molekylet uten ett elektron. Det viser molekylmassen i et massespekter.",
  "norgesalpeter": "Gjødsel av kalsiumnitrat med krystallvann, laget av luft, vann og kalkstein.",
  "nukleofil": "Partikkel med et ledig elektronpar som den gir til et atom med for lite elektroner.",
  "nukleotid": "Byggesteinen i DNA: en base, et sukker og en fosfatgruppe.",
  "oksidasjon": "Å gi fra seg elektroner. Oksidasjonstallet øker.",
  "oksidasjonstall": "Ladningen et atom ville hatt hvis alle bindinger var ioniske.",
  "Ostwald-prosessen": "Framstilling av salpetersyre ved å oksidere ammoniakk over platina.",
  "paralleller": "Like målinger som gjentas for å se hvor mye de spriker.",
  "peptidbinding": "Bindingen mellom to aminosyrer i et protein.",
  "protolysegrad": "Hvor stor del av en syre som har gitt fra seg protonet sitt.",
  "reaksjonskvotient": "Det samme uttrykket som K, men med konsentrasjonene akkurat nå. Symbolet er Q.",
  "reduksjon": "Å ta opp elektroner. Oksidasjonstallet synker.",
  "standard reduksjonspotensial": "Mål på hvor lett et stoff tar opp elektroner, sammenlignet med hydrogen. Symbolet er E°.",
  "substitusjon": "Reaksjon der ett atom eller en gruppe byttes ut med en annen.",
  "substrat": "Stoffet et enzym virker på.",
  "systematisk feil": "Feil som drar alle målingene i samme retning.",
  "termoplast": "Plast der kjedene bare holdes sammen av svake krefter. Den kan smeltes om.",
  "tilbaketitrering": "Å tilsette for mye av et stoff og titrere det som er til overs.",
  "tilbakeløp": "Koking der dampen kjøles og renner ned igjen, så ingenting går tapt.",
  "tilfeldig feil": "Feil som drar målingene hit og dit. Flere målinger gjør den mindre.",
  "triglyserid": "Fett: tre fettsyrer bundet til glyserol.",
  "tungtvann": "Vann der hydrogenet er deuterium.",
  "zwitterion": "Molekyl med både en positiv og en negativ ladning."

};
const V = { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, HAV, MORK, RUST, RUSTLYS, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, seri2, terning, flytkort, diagram, soylediagram, blande, ion, vannmol, kappe, beger, trippel, sym, tonne, fraktbrev, struk, ringat, RINGB, bue, par, pk, lysbue, tall };
bok("kjemi-2", {
  navn: "Kjemi 2", under: "Den siste tønna fra Rjukan", fag: ["kjemi"], trinn: 13, sett: ["kjemi-2"], tegn: ["kjemi", "stoff", "celle", "jord"], v: V, forside,
  om: "I 1912 begynte 150 bøkkere å lage tønner på Rjukan. Seksten år senere hadde de laget nesten ti millioner. I hver av dem lå det hundre kilo gjødsel, laget av luft, vann og kalkstein, med hjelp av en foss.\n\nBoka følger den siste tønna. Hva var egentlig i den? Hvorfor måtte ovnene være så varme? Hva gjorde regnet med den, hva brukte plantene den til, og hvor ble det av nitrogenet? For hvert kapittel blir én linje til på fraktbrevet fylt ut.\n\nUnderveis lærer du hele Kjemi 2: redoks, likevekt, entropi, syrer og buffere, løselighet, katalysatorer, organiske reaksjoner, analyse, livets molekyler, metaller og plast. Til slutt skal du kunne svare på det vanskeligste spørsmålet i boka: Hva skal til for at et stoff som har mettet milliarder, kan lages uten å ødelegge klimaet?",
  bruk: "Boka har tretten kapitler. De tolv første dekker læreplanen i Kjemi 2. Hver del begynner med forklaringer og eksempler og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Kapitlene ender med «Test deg selv», der du selv må finne ut hva oppgavene handler om. Det trettende kapitlet har et helt øvingssett til eksamen med løsninger, og et eksempel på muntlig-praktisk eksamen. Fasiten står bakerst, sammen med en ordliste.\n\n**Tre nivåer.** Kjemi foregår på tre steder samtidig: det du ser, partiklene du ikke ser, og symbolene på papiret. Når du sitter fast, har du som regel mistet ett av dem.\n\n**Tallene:** Tabellverdiene er de samme som i Kjemi 1-boka og i oppgavene på Skolen. Andre tabeller kan ha litt andre tall. Bruk én tabell om gangen. Tall som endrer seg, har årstall.\n\n**Hva som er ekte:** Rjukan, Notodden, tønnefabrikken, fabrikkene, forskerne og forsøkene deres. Det samme gjelder tallene for energi, utslipp og gjenvinning.\n\n**Hva som er funnet på:** Julie, Ravn og læreren deres, og målingene de gjør. Målingene er laget for boka, slik at de passer med de ekte tallene. Når du gjør forsøkene selv, får du dine egne. Den siste tønna har funnet veien til en åker et sted, men ingen vet hvor den havnet. Regnestykkene om den bygger på hva som sto på tønnene, og på forsøk gjort andre steder.\n\n**Forsøk:** Det som er merket «på skolen med lærer», skal bare gjøres der. Vernebriller er på fra du går inn til du går ut.\n\nDet store spørsmålet får du i kapittel 1. Skriv ned hva du tror på et ark, og rett på det for hvert kapittel.",
  ord: ORD
}, () => [

/* ==================== 1 SPRÅK, TALL OG MODELLER ==================== */
{ navn: "Språk, tall og modeller", f: (() => fig(640, 300, R(0, 0, 640, 300, "#efe6d4", 6, 0) + P("M0 246H640V300H0Z", "#b99f77", 0) + seri(3, i => P(`M0 ${86 + i * 58}H640`, "none", 1.2, "#cdbf9f")) + tonne(92, 272, 1.18) + tonne(246, 276, 1.34) + tonne(410, 272, 1.18, { f: "#b98a4d" }) + tonne(556, 280, 1.3, { f: "#c08f52" }), "Fire tretønner på rad i et lager. På tønnene står det Norgesalpeter", 640))(),
  laer: ["bruke fagspråket slik at en annen kjemiker forstår nøyaktig hva du mener", "skille mellom tilfeldige og systematiske feil, og si hvilken vei en feil drar svaret", "regne ut gjennomsnitt, standardavvik og relativ usikkerhet", "planlegge et forsøk med risikovurdering", "forklare hvordan modeller i kjemi blir til, og hvorfor de byttes ut"],
  inn: [
    `I 1912 åpnet det en tønnefabrikk på Rjukan. Den lå tett ved gjødselfabrikken og hadde 150 bøkkere. Da den ble lagt ned i 1928, hadde den laget 9 911 314 tønner. Det er omtrent én i minuttet, natt og dag, i seksten år.

I tønnene lå det et gulhvitt, kornete stoff som het **norgesalpeter**. Det ble laget av luft, vann, kalkstein og strøm fra Rjukanfossen, og det fikk korn til å vokse over halve verden. Så gikk Hydro over til jutesekker. En dag i 1928 ble den siste tønna fylt, slått igjen og rullet ut på en jernbanevogn.

Ingen vet hvor den ble av. Men vi vet hva som var i den: hundre kilo gjødsel, og i den omtrent fjorten kilo nitrogen som kort tid før hadde vært luft.`,
    { snakk: `Denne boka stiller to spørsmål, og du får dem nå.

**Hvor ble det av nitrogenet i den siste tønna?** Atomer forsvinner ikke. De tusen molene nitrogen er et sted.

**Hva skal til for at et stoff som har mettet milliarder, kan lages uten å ødelegge klimaet?** I dag lages gjødsel av ammoniakk. Det er ikke et eneste karbonatom i ammoniakk. Likevel slapp verdens ammoniakkfabrikker ut omtrent 450 millioner tonn CO₂ i 2020.

Skriv ned hva du tror, og rett på det for hvert kapittel. Det første spørsmålet kan du svare på etter kapittel 9. Det andre krever hele boka.` }
  ],
  del: [
  { navn: "Fem navn på ett pulver", ferd: ["kj2-fagsprak"], km: "KM6222", antall: [1, 1, 1, 1, 1], inn: [
    `Stoffet i tønna hadde mange navn. Selgerne sa *norgesalpeter*. Bøndene sa *kalksalpeter* eller *luftsalpeter*. På engelsk het det *nitrate of lime*. Kjemikerne på fabrikken skrev Ca(NO₃)₂ og sa kalsiumnitrat.

De fire første navnene forteller hvor stoffet kom fra, eller hva det minnet om. Bare det siste forteller hva det *er*. **Kalsium** sier at det positive ionet er Ca²⁺. **Nitrat** sier at det negative er NO₃⁻. Ladningene må gå opp i null, så det må være to nitrationer for hvert kalsiumion. Den som kan reglene, kan skrive formelen uten å ha sett stoffet.

### Små endelser, store forskjeller

Nitrogenet i denne boka skifter navn hver gang det skifter partner. Endelsen avgjør hva du snakker om, og den kan skille mellom luft, gjødsel og gift.`,
    { tab: [["Navn", "Formel", "Hva det er"], ["nitrogen", "N₂", "gassen i lufta"], ["ammoniakk", "NH₃", "gass, svak base"], ["ammonium", "NH₄⁺", "ion, svak syre"], ["nitrat", "NO₃⁻", "ion i gjødsel"], ["nitritt", "NO₂⁻", "ion, giftig"], ["nitrogenmonoksid", "NO", "gass fra lysbuen"], ["nitrogendioksid", "NO₂", "brun, giftig gass"]], t: "Nitrat er mat for planter. Nitritt, med ett oksygenatom mindre, er giftig." },
    `Et gammelt navn på nitrogen er *kvelstoff*, fordi en mus i ren nitrogengass kveles. Hydrogen het *vannstoff*. Da Hydro bygde sin første hydrogenfabrikk på Notodden i 1927, ble den bare kalt «Vannstoffen». Bygningen står der ennå. Gamle ord som dette finner du i gamle kilder, men du bruker dem ikke selv.

### Kan du delene, kan du gjette ordet

Fagordene er bygd av noen få deler, og de går igjen gjennom hele boka.`,
    { tab: [["Ledd", "Betyr", "Eksempel"], ["-lyse", "spalting", "elektrolyse, hydrolyse"], ["-fil", "liker", "nukleofil, hydrofil"], ["-fob", "skyr", "hydrofob"], ["poly-", "mange", "polymer, polypeptid"], ["iso-", "lik", "isomer, isotop"], ["ekso-, endo-", "ut, inn", "eksoterm, endoterm"], ["-ase", "enzym", "katalase, urease"]] },
    `### Tegnene er også språk

- **[NO₃⁻]** med klammer betyr *konsentrasjonen* av nitrat i mol/L. Uten klammer er det ionet selv.
- **(s), (l), (g) og (aq)** er tilstanden: fast, væske, gass, løst i vann. H₂O(l) og (aq) er ikke det samme. Vann er ikke løst i vann.
- **⇌** betyr at reaksjonen går begge veier samtidig. **→** betyr at den går til den ene siden er brukt opp, så godt som.
- **Δ** betyr slutt minus start. Fortegnet følger av det.
- **°** betyr at verdien gjelder ved standardtilstand: 1 bar, 1 mol/L og som regel 25 °C.
- **δ+ og δ−** er *litt* positiv og *litt* negativ. En hel ladning skrives + eller −.

### Tre nivåer, én hendelse

Salpetersyren på Rjukan ble helt over kalkstein. Slik ser den samme hendelsen ut på tre måter:`,
    { f: trippel(beger(102, 188, 104, 140, "#e6eef3", .72, { inni: P("M56 186Q60 158 84 160T122 154T148 186Z", "#d9cfb8", 2) + seri(16, i => C(64 + (i * 23) % 78, 96 + (i * 31) % 58, 3 + (i % 3), "#fff", 1.3)) }) + TX(102, 28, "steinen bruser og blir borte", { s: 15, v: 500 }), ion(48, 48, 19, "H₃O⁺", "#f0a59a", { s: 14 }) + ion(48, 104, 19, "H₃O⁺", "#f0a59a", { s: 14 }) + pil(74, 60, 104, 74, S, 2.6) + pil(74, 96, 104, 84, S, 2.6) + ion(130, 78, 24, "CO₃²⁻", "#e8c65a", { s: 15 }) + pil(130, 108, 130, 132, S, 2.6) + G(96, 160, 1, strek("M-18 0H18", S, 3) + C(-19, 0, 9, "#e4523b", 1.6) + C(19, 0, 9, "#e4523b", 1.6) + C(0, 0, 10, "#4b5560", 1.6)) + vannmol(150, 148, .9) + vannmol(172, 172, .9, 40) + vannmol(136, 180, .9, -30), sym(["CaCO₃(s)", "+ 2 H₃O⁺(aq)", "→ Ca²⁺(aq)", "+ CO₂(g)", "+ 3 H₂O(l)"], { y: 44, d: 35, s: 19 }), "Tre bilder av kalkstein i salpetersyre. Det vi ser: Steinen bruser og blir borte. Partiklene: To oksoniumioner gir hvert sitt proton til et karbonation, som blir til karbondioksid og vann. Symbolene: CaCO3 + 2 H3O+ gir Ca2+, CO2 og 3 H2O"), t: "En god forklaring sier hvilket nivå den er på, og går mellom dem med vilje." },
    `Legg merke til hva som *ikke* står i likningen: NO₃⁻. Nitrationene er med i syren og er med i løsningen etterpå, men de gjør ingenting. De er **tilskuerioner**. Først når vannet dampes bort, danner de et salt sammen med Ca²⁺. Det var saltet som havnet i tønna.`,
    { eks: "En elev skriver: «Den sterke syren smeltet kalken, og det kom ut masse nitrogen. Likevekten stoppet da syren var svak.» Finn fire feil, og skriv det riktig.", navn: "Rett opp en rapport", los: ["**«Den sterke syren»** kan være riktig, men eleven mener trolig at den er *konsentrert*. *Sterk* betyr at så godt som alle syremolekylene har gitt fra seg protonet sitt. *Konsentrert* betyr mye stoff per liter.", "**«Smeltet»:** Smelting er en overgang fra fast stoff til væske på grunn av varme. Kalken *reagerte* med syren.", "**«Nitrogen»:** Gassen er karbondioksid. Den kommer fra karbonationet.", "**«Likevekten stoppet»:** Gassen forsvant ut, så reaksjonen gikk til en av reaktantene var brukt opp. Og en likevekt *stopper* uansett ikke, den går like fort begge veier.", "**Bedre:** «Kalksteinen reagerte med salpetersyren, og det ble utviklet karbondioksid. Reaksjonen tok slutt da syren var brukt opp.»"] },
    { feil: "Nitrat er en form for nitrogengass som plantene tar opp.", rett: "Nitrat er et ion, NO₃⁻, med egenskaper som ikke ligner nitrogengass. Det er løselig i vann og reagerer lett. N₂ er en gass som nesten ikke reagerer med noe. De har grunnstoffet felles, slik kull og karbondioksid har karbon felles." },
    `### Funksjonelle grupper

I organisk kjemi er ordet på hele molekylet ofte mindre viktig enn navnet på en del av det. En **funksjonell gruppe** er den delen av molekylet som avgjør hvordan det reagerer. Acetylsalisylsyre, virkestoffet i flere smertestillende tabletter, har to du får mye bruk for: en karboksylgruppe og en estergruppe.`,
    { f: F.strek("aspirin", { gruppe: true }), t: "Acetylsalisylsyre. Karboksylgruppen gjør stoffet surt. Estergruppen gjør at det kan spaltes med vann." }
  ], oppg: [
    { grad: 1, sp: "Skriv formelen.\na) ammoniumnitrat\nb) kalsiumhydroksid\nc) natriumnitritt\nd) magnesiumnitrid (nitridionet er N³⁻)", svar: "a) NH₄NO₃. b) Ca(OH)₂. c) NaNO₂. d) Mg₃N₂." },
    { grad: 1, sp: "Hva er forskjellen på Cl⁻ og [Cl⁻], og på H₂O(l) og H₂O(g)?", svar: "Cl⁻ er ionet, [Cl⁻] er konsentrasjonen av det i mol/L. H₂O(l) er flytende vann, H₂O(g) er vanndamp." },
    { grad: 2, sp: "Hva betyr ordene, ut fra delene? Slå opp etterpå.\na) hydrofil\nb) elektrolyse\nc) polysakkarid (sakkarid = sukker)\nd) isoterm", svar: "a) Liker vann. b) Spalting med strøm. c) Mange sukkerenheter i kjede. d) Lik temperatur, altså en prosess ved konstant temperatur." },
    { grad: 2, sp: "Skriv en balansert likning med tilstander for det som skjer når ammoniakkgass løses i vann og blir til ammoniumioner og hydroksidioner. Hvilken pil bruker du, og hvorfor?", svar: "NH₃(aq) + H₂O(l) ⇌ NH₄⁺(aq) + OH⁻(aq). Dobbeltpil, fordi ammoniakk er en svak base og bare en liten del reagerer." },
    { grad: 3, sp: "Skriv om til presist fagspråk.\na) «Saltet forsvant i vannet.»\nb) «Løsningen var helt full av salt.»\nc) «Mengden var 0,2 mol/L.»\nd) «Sinken ga strøm til kobberet.»", svar: "a) Saltet løste seg i vannet. b) Løsningen var mettet. c) Konsentrasjonen var 0,2 mol/L. d) Sinkatomer avga elektroner, som gikk gjennom ledningen til kobberioner." },
    { grad: 4, sp: "En annonse fra 1920-årene kunne si at norgesalpeteren var «laget av bare luft og vann».\na) Hvilke grunnstoffer i Ca(NO₃)₂ stemmer det for?\nb) Hvilket grunnstoff kommer verken fra luft eller vann, og hvor kommer det fra?\nc) Er setningen usann, misvisende eller grei nok? Begrunn.", svar: "a) N kommer fra lufta. O kommer fra luft, vann og kalkstein. b) Kalsium, fra kalkstein. c) Misvisende: Den utelater kalksteinen, som veier 50 kg per tønne, og strømmen. At nitrogenet kommer fra lufta, er sant og var det nye." },
    { grad: 5, sp: "«Atom» betyr *udelelig*, og «oksygen» betyr *syredanner*. Begge navnene bygger på noe vi vet er feil: Atomer kan deles, og det er hydrogen, ikke oksygen, som gjør en syre sur.\na) Bør kjemikere bytte ut slike navn? Gi ett argument for og ett mot.\nb) Finn et fagord til som har en opprinnelig betydning som ikke lenger stemmer.", svar: "a) For: Navn som lyver, lager misforståelser. Mot: Alle bøker, databaser og språk bruker dem, og et navn trenger ikke være en forklaring. Bytte skaper mer rot enn det rydder. b) For eksempel «organisk» (betød fra levende organismer, men urea og plast kan lages i fabrikk), «edelgass» (noen av dem reagerer) eller «oksidasjon» (trenger ikke oksygen)." }
  ] },
  { navn: "Hvor mye er det i tønna?", ferd: ["kj2-usikkerhet"], km: "KM6221 KM6210", antall: [1, 1, 1, 1, 1], inn: [
    `Hvor mye nitrogen er det i norgesalpeter? Da Rjukan og Notodden skulle på UNESCOs verdensarvliste, ble det skrevet en rapport på flere hundre sider. Den gir tre svar.

- «Omtrent 15 % nitrogen» står det der produktet beskrives.
- På Rjukan ga lysbueovnene 360 000 tonn nitrogen, som ble til 2,8 millioner tonn norgesalpeter. Det er 12,9 %.
- Til sammen ga alle ovnene 580 000 tonn nitrogen, som ble til 4 millioner tonn. Det er 14,5 %.

Samme stoff, samme kilde, tre tall. Er det slurv? Før du svarer, må du vite hvor nøyaktig hvert av tallene er.

### Gjeldende siffer forteller hva du vet

«2,8 millioner tonn» har to gjeldende siffer. Det kan være alt fra 2,75 til 2,85. Regner vi med ytterpunktene, blir innholdet mellom 12,6 og 13,1 %. For «4 millioner» er det verre: Med ett siffer kan det være alt fra 3,5 til 4,5, og svaret havner mellom 12,9 og 16,6 %.

De tre tallene er altså ikke så uenige som de ser ut. Et sted mellom 13 og 15 % passer med alle. I resten av boka bruker vi **14 % ± 1 %**. En tønne på 100 kg inneholder da 14 kg nitrogen, og det er

$$n = \\dfrac{14\\,000\\,\\text{g}}{14{,}01\\,\\text{g/mol}} = 999\\,\\text{mol} \\approx 1{,}0 \\cdot 10^3\\,\\text{mol}$$

Tusen mol nitrogenatomer. Det er et tall det er lett å regne videre med.`,
    { regel: `- I gange og deling får svaret like mange gjeldende siffer som det tallet som har færrest.
- I pluss og minus teller desimalene i stedet: 25,4 + 1,23 = 26,6.
- Rund av til slutt, ikke underveis.
- Null foran teller ikke. 0,0250 har tre gjeldende siffer.`, navn: "Gjeldende siffer" },
    `### To slags feil

**Tilfeldige feil** sprer målingene til begge sider. Du leser av menisken litt ulikt hver gang, eller dråpen er litt større. De blir mindre når du måler flere ganger og tar gjennomsnittet.

**Systematiske feil** drar alle målingene samme vei. Vekten er feil innstilt, eller gjødselen har trukket til seg vann fra lufta før du veier den. Da blir hver eneste måling feil på samme måte, og gjennomsnittet også. Det hjelper ikke å gjøre det hundre ganger. Du må finne feilen.`,
    { f: (() => { const bl = (x, p, n) => C(x, 78, 66, "#fff", 2) + C(x, 78, 44, "#f1dfd2", 1.4) + C(x, 78, 20, "#e2a68a", 1.4) + p.map(([a, b]) => C(x + a, 78 + b, 5.5, BLA, 1.6)).join("") + TX(x, 170, n, { s: 18 }); return fig(640, 200, bl(112, [[-5, -3], [4, 5], [6, -6], [-7, 6], [0, 0]], "liten spredning,\nriktig sted") + bl(320, [[32, -30], [40, -24], [36, -36], [29, -22], [42, -33]], "systematisk feil") + bl(528, [[-30, 18], [26, 30], [8, -40], [-34, -26], [38, -8]], "tilfeldige feil"), "Tre blinker. I den første sitter alle treffene tett i midten. I den andre sitter de tett, men til siden. I den tredje er de spredt rundt midten", 620); })(), t: "Tette treff heter god presisjon. Treff rundt midten heter god nøyaktighet. Du kan ha det ene uten det andre." },
    `Spredningen måles med **standardavviket**, s. Det er omtrent hvor langt en vanlig måling ligger fra gjennomsnittet. På eksamen gjør kalkulatoren jobben, men en gang i livet bør du gjøre det for hånd.`,
    { eks: "Julie og Ravn finner nitrogeninnholdet i en pose kalksalpeter fire ganger: 15,3 %, 15,6 %, 15,2 % og 15,5 %. Finn gjennomsnitt, standardavvik og relativ usikkerhet. På posen står det 15,5 %.", navn: "Fire målinger", los: ["**Gjennomsnitt:** (15,3 + 15,6 + 15,2 + 15,5) : 4 = 61,6 : 4 = 15,4 %.", "**Avvikene:** −0,1, +0,2, −0,2 og +0,1. Kvadratene er 0,01, 0,04, 0,04 og 0,01, til sammen 0,10.", "**Standardavvik:** Del på antallet minus én, og ta rota: $s = \\sqrt{0{,}10/3} = 0{,}18$. Resultatet skrives 15,4 % ± 0,2 %.", "**Relativ usikkerhet:** 0,2 : 15,4 = 0,013, altså 1,3 %.", "**Mot posen:** 15,5 ligger innenfor 15,2–15,6. Målingene gir ingen grunn til å tvile på det som står der. De beviser det heller ikke."] },
    `### Når tallet går videre inn i en utregning

Har du to målinger som skal ganges eller deles, og begge er usikre, er det tryggest å regne ut **største og minste mulige svar**. Eksempel: Det går med 22,20 ± 0,05 mL syre på 0,250 ± 0,001 g prøve. Forholdet er 88,8 mL/g. Størst mulig er 22,25 : 0,249 = 89,4 og minst mulig 22,15 : 0,251 = 88,2. Svaret er 88,8 ± 0,6.

Da ser du også hva det lønner seg å forbedre. Byretten bidrar med 0,2 %, vekten med 0,4 %. Det er vekten som er flaskehalsen. Vei opp dobbelt så mye, og den relative usikkerheten fra vekten halveres.

### Å drøfte en feilkilde

«Feilkilder: unøyaktig måling, menneskelig svikt.» Slike setninger står i tusen rapporter, og de sier ingenting. En feilkilde som er verdt å skrive om, har tre deler:

1. **Hva** var usikkert? *Prøven sto åpent i ti minutter og kan ha tatt opp vann.*
2. **Hvilken vei** drar det svaret? *Da veide vi vann som om det var gjødsel. Nitrogeninnholdet blir for lavt.*
3. **Hva** kan gjøres? *Tørk prøven, og vei den i en flaske med lokk.*

Bruk det på rapporten til UNESCO også. Kanskje den ene statistikken gjaldt tørr vare og den andre vare slik den lå i tønnene. Kalsiumnitrat trekker til seg vann fra lufta så ivrig at det kan bli til en pytt. Rent, vannfritt Ca(NO₃)₂ har 17,1 % nitrogen. Med fire vannmolekyler i krystallet har det 11,9 %. Alle tallene i rapporten ligger mellom de to.`,
    { tenk: "Hvorfor var tønnene laget av bøkkere, og ikke bare enkle kasser?", svar: "Fordi stoffet trekker vann. Tønna måtte være så tett at regn og fuktig luft ikke gjorde innholdet til en grøt på vei over havet. Emballasjen var en del av kjemien." },
    `### Risikovurdering før du begynner

Før et forsøk skriver du ned hva som kan gå galt, hvor sannsynlig det er, og hvor alvorlig det blir. Så velger du tiltak ovenfra i trappa. Vernebriller er på plass hele tiden, men de er det *siste* som står mellom deg og en ulykke, ikke det første.`,
    { f: (() => { const l = [["bytt ut", "0,1 mol/L syre i stedet for 2 mol/L", "#cfe3d1"], ["skjerm", "avtrekk, sprutvern, vannbad for åpen flamme", "#dbe8d4"], ["rutine", "små mengder, merkede flasker, syre i vann", "#f3e8c4"], ["verneutstyr", "briller, frakk, hansker som passer", "#f3d5c4"]]; return fig(640, 236, l.map(([a, b, f], i) => R(10 + i * 26, 6 + i * 56, 620 - i * 52, 48, f, 6, 2) + TX(28 + i * 26, 37 + i * 56, a, { s: 20, a: "start", v: 700 }) + TX(612 - i * 26, 37 + i * 56, b, { s: [18, 18, 18, 18][i], a: "end", v: 500 })).join(""), "Fire trinn med tiltak, det beste øverst: bytt ut det farlige, skjerm med avtrekk og utstyr, gode rutiner, og til slutt verneutstyr", 620); })(), t: "Spør øverst først: Må vi bruke dette stoffet?" },
    { gjor: `**På skolen med lærer.** Dere trenger en fingerbøl kalkpulver, 0,1 mol/L saltsyre, en vekt med to eller tre desimaler, et beger og en omrører.

1. Skriv en risikovurdering med tre punkter: hva kan gå galt, hvor alvorlig er det, hva gjør vi?
2. Vei begeret med 100 mL syre. Vei opp omtrent 0,30 g kalkpulver, men noter nøyaktig.
3. Ha kalken i, og vei alt sammen når det har sluttet å bruse. Massen har gått ned. Hvorfor?
4. Regn ut hvor mye karbondioksid som *burde* ha gått ut. (CaCO₃ er 100,1 g/mol, CO₂ er 44,0.)
5. Gjør det tre ganger. Finn gjennomsnitt og standardavvik.
6. Resultatet blir nesten alltid for lavt. Skriv opp feilkilden med *hva*, *hvilken vei* og *hva kan gjøres*. (Hint: Karbondioksid løser seg i vann.)`, navn: "En feil som alltid drar samme vei" }
  ], oppg: [
    { grad: 1, sp: "Hvor mange gjeldende siffer?\na) 0,0410\nb) 25,00\nc) 9 911 314\nd) 1,8 · 10⁻⁵", svar: "a) 3. b) 4. c) 7. d) 2." },
    { grad: 1, sp: "Tilfeldig eller systematisk feil?\na) Vekten viser 0,02 g når den er tom.\nb) Du stopper titreringen litt før eller litt etter fargeskiftet.\nc) Titrerløsningen er svakere enn det står på flaska.", svar: "a) Systematisk. b) Tilfeldig. c) Systematisk." },
    { grad: 2, sp: "Tre titreringer ga 18,35, 18,45 og 18,40 mL. Finn gjennomsnitt og standardavvik, og skriv resultatet med usikkerhet.", svar: "Gjennomsnitt 18,40 mL. Avvikene er −0,05, +0,05 og 0, så s = √(0,0050 : 2) = 0,05. Resultat: 18,40 ± 0,05 mL." },
    { grad: 2, sp: "En byrette har usikkerhet ± 0,05 mL. Hvor stor blir den relative usikkerheten når du bruker så mye?\na) 25,00 mL\nb) 2,50 mL\nc) Hva bør du gjøre hvis titreringen bare trenger 2,5 mL?", svar: "a) 0,2 %. b) 2 %. c) Fortynne titrerløsningen (eller ta ut mer prøve), så volumet blir 15–30 mL." },
    { grad: 3, sp: "Julie finner 15,4 % ± 0,2 % nitrogen i en pose. En annen gruppe finner 14,6 % ± 0,1 % i den samme posen.\na) Overlapper resultatene?\nb) Den andre gruppen hadde best presisjon. Betyr det at de har rett?\nc) Foreslå en systematisk feil som kan forklare forskjellen, og si hvilken vei den drar.", svar: "a) Nei, 15,2–15,6 og 14,5–14,7. b) Nei. Liten spredning utelukker ikke en systematisk feil. c) For eksempel: Prøven til den andre gruppen hadde trukket fuktighet. Da er en del av massen vann, og nitrogeninnholdet blir for lavt." },
    { grad: 3, sp: "Vis at Ca(NO₃)₂·4H₂O inneholder 11,9 % nitrogen. Hvor mange vannmolekyler per Ca(NO₃)₂ svarer til 14,5 %?", svar: "M = 164,1 + 4 · 18,02 = 236,2 g/mol. 28,02 : 236,2 = 0,119. For 14,5 %: M = 28,02 : 0,145 = 193,2. (193,2 − 164,1) : 18,02 = 1,6 vannmolekyler." },
    { grad: 4, sp: "I en avis kunne det stått: «Norske kjemikere målte nitrat i drikkevannet og fant 24,8347 mg/L, som er under grensen på 50.»\na) Hva er mistenkelig med tallet?\nb) Hvilke tre opplysninger ville du bedt om før du stolte på det?", svar: "a) Seks gjeldende siffer. En slik analyse har sjelden mer enn tre, og resten ser ut som noe en kalkulator har skrevet. b) For eksempel: usikkerheten, antall målinger og prøver, hvor og når prøvene ble tatt, hvilken metode som er brukt, og om metoden er kontrollert mot en kjent standard." },
    { grad: 5, sp: "Du skal finne ut hvor fort kalksalpeter trekker vann fra lufta.\na) Skriv en problemstilling som kan undersøkes, og en hypotese.\nb) Lag en plan med det du endrer, det du måler, og tre ting du holder like.\nc) Skriv én tilfeldig og én systematisk feilkilde, og hvilken vei den systematiske drar.", svar: "a) For eksempel: «Hvordan avhenger farten av luftfuktigheten?» Hypotese: Jo fuktigere luft, desto raskere øker massen, fordi flere vannmolekyler treffer overflaten. b) Endre: luftfuktigheten (lukkede bokser med ulike saltløsninger). Måle: massen hver time. Likt: startmasse, kornstørrelse, form på skåla, temperatur. c) Tilfeldig: avlesningen av vekten. Systematisk: Prøven hadde alt trukket vann før start, så opptaket blir for lite." }
  ] },
  { navn: "Habers unøyaktige tall", ferd: ["kj2-modeller"], km: "KM6219", antall: [1, 1, 1, 1, 1], inn: [
    `I mai 1907 møttes fysikalske kjemikere fra hele Tyskland i Hamburg. Fritz Haber, 38 år og professor i Karlsruhe, satt i salen. På talerstolen sto Walther Nernst fra Berlin, en av de store i faget. Han snakket om likevekten mellom nitrogen, hydrogen og ammoniakk, og han brukte ordene «Habers svært unøyaktige tall».

Et par år før hadde Haber målt hvor mye ammoniakk som blir dannet når nitrogen og hydrogen varmes til 1020 °C. Han fant 0,012 %. Nernst hadde laget en ny teori som gjorde det mulig å *regne ut* likevekter fra varmemålinger, uten å blande gassene. Den ga et langt lavere tall.

Teori mot måling. Hvem skal vi tro på?

### Hva en modell er

En **modell** er et forenklet bilde av virkeligheten. Den kan være en tegning, en likning, et regneark eller en setning. Den skal gjøre to ting: forklare det vi har observert, og forutsi noe vi ennå ikke har sett.

En modell er ikke sann eller usann på samme måte som en påstand om været. Den er mer eller mindre **brukbar**, og den har et område der den gjelder. Kuler og pinner forklarer formen på et molekyl, men ikke fargen. Når en modell gir et tall, kan den prøves mot en måling. Det er det som gjør den nyttig, og det som gjør at den kan ryke.`,
    { f: (() => { const b = (x, y, t, f) => R(x - 88, y - 28, 176, 56, f, 8, 2.2) + TX(x, y + 6 - (t.includes("\n") ? 11 : 0), t, { s: 18 }); return fig(640, 280, b(110, 60, "noe passer ikke", "#f6dccb") + pil(200, 60, 230, 60, S, 3) + b(320, 60, "ny modell", LYSBLA) + pil(410, 60, 440, 60, S, 3) + b(530, 60, "den gir et tall", LYSBLA) + pil(530, 92, 530, 184, S, 3) + b(530, 214, "vi måler", LYSGRONN) + pil(440, 214, 410, 214, S, 3) + b(320, 214, "andre måler\ndet samme", LYSGRONN) + pil(230, 214, 200, 214, S, 3) + b(110, 214, "passer det?", "#fdf0c8") + pil(110, 184, 110, 92, S, 3) + TX(122, 144, "nei", { s: 18, a: "start", f: ROD }) + TX(110, 268, "ja: bruk den videre", { s: 18, f: GRONN }), "Et kretsløp: noe passer ikke, ny modell, den gir et tall, vi måler, andre måler det samme, passer det? Hvis nei, begynner det på nytt. Hvis ja, brukes modellen videre", 620); })(), t: "Pilene går rundt. Ingen modell er ferdig, men noen har vært runden mange ganger." },
    `### Hvem hadde rett?

Haber tok det tungt, men han gjorde det en forsker skal gjøre. Han målte på nytt. Nernst hadde pekt på noe viktig: Når det bare er tolv molekyler ammoniakk per hundre tusen, blir den minste feil stor. Under høyt trykk dannes det mer ammoniakk, og da er det lettere å måle.

Sammen med Robert Le Rossignol, en ung kjemiker fra Jersey med et sjeldent godt håndlag, bygde Haber utstyr som tålte trykket. De nye målingene ga et lavere tall enn det første. Med dagens tabeller regner vi ut 0,0042 % ved 1020 °C og 1 atm. Habers første tall var nesten tre ganger for høyt. **Nernst hadde rett om likevekten.**

Men historien slutter ikke der. Nernst mente at tallene gjorde det lite trolig at det kunne bli en fabrikk av dette. Haber hadde nå utstyr for høyt trykk, og han hadde sett hvor mye trykket gjorde. Den 2. juli 1909 viste han og Le Rossignol fram en liten maskin for gjester fra den store kjemifabrikken BASF. Den dryppet flytende ammoniakk. **Haber hadde rett om hva det kunne brukes til.**

En krangel hadde gitt verden bedre tall, og de bedre tallene ga en metode.`,
    { tab: [["", "Haber 1905", "beregnet i dag"], ["temperatur", "1020 °C", "1020 °C"], ["trykk", "1 atm", "1 atm"], ["ammoniakk", "0,012 %", "0,0042 %"], ["per 100 000 molekyler", "12", "4"]], t: "Regnet ut med tabeller fra National Institute of Standards and Technology (NIST)." },
    { eks: "En klasse måler hvor mye ammoniakk en katalysator gir, og får 0,30 % ved 430 °C og 1 bar. Modellen, altså likevektsberegningen, gir høyst 0,30 % ved den temperaturen. En annen gruppe får 0,42 %. Hva bør de to gruppene tenke?", navn: "Når målingen slår modellen", los: ["**Den første** har nådd likevekt. Tallet passer, men én måling som passer, er ikke et bevis.", "**Den andre** har mer enn det som er mulig, hvis modellen er riktig. Det finnes to muligheter: Målingen er feil, eller modellen er feil.", "**Hva er mest sannsynlig?** Modellen er prøvd av tusenvis av laboratorier i over hundre år. Målingen er gjort én gang. Se etter feil i målingen først: Er termometeret riktig? Er temperaturen lavere der gassen er? Ved 400 °C er grensen 0,43 %.", "**Men mål på nytt.** Hvis tallet står etter at alle feil er sjekket, og andre får det samme, er det modellen som må endres. Det er slik det skjer de få gangene det skjer."] },
    `### Kunnskap blir til mellom folk

Nesten ingenting i denne boka ble funnet av én person alene. Metoden som kalles Haber–Bosch, burde egentlig hatt minst fire navn: Haber og Le Rossignol målte og bygde den første maskinen. Alwin Mittasch og hans folk prøvde mer enn 2500 oppskrifter på katalysatorer. Carl Bosch fikk det til å virke i ståltårn. Nernst, som mente det var bortkastet, hadde ryddet i tallene.

For at slikt skal fungere, må tre ting være på plass:

- **Resultatene må deles.** Andre må kunne lese hvordan forsøket ble gjort, og gjøre det om igjen.
- **Noen må lete etter feil.** I dag leser to eller tre fagfeller en artikkel før den kommer på trykk. De skal være like plagsomme som Nernst, men gjerne høfligere.
- **De som bidro, må få æren.** Le Rossignol bygde maskinen sammen med Haber. Da nobelprisen kom, var det bare ett navn på diplomet.

Åpne data har blitt viktigere enn noen gang. Halve nobelprisen i kjemi i 2024 gikk til to av dem som laget et dataprogram som forutsier formen på proteiner. Programmet kunne lære fordi forskere i flere tiår hadde lagt målte strukturer i en database som alle kunne bruke. Det er en modell, og den tar av og til feil. Derfor måles strukturene fortsatt.`,
    { feil: "Det er bare en teori, så det kan like gjerne være noe annet.", rett: "I dagligtale er en teori en gjetning. I naturfag er en teori en forklaring som henger sammen, har gitt tall som stemmer, og har overlevd mange forsøk på å velte den. Teorien om kjemisk likevekt brukes hver dag til å styre fabrikker som ville gått i lufta om den var gjetning." }
  ], oppg: [
    { grad: 1, sp: "Nevn to ting en modell skal kunne gjøre.", svar: "Forklare det vi har observert, og forutsi noe nytt som kan prøves." },
    { grad: 1, sp: "En kule-pinne-modell av vann viser vinkelen mellom bindingene. Nevn to ting ved et ekte vannmolekyl som modellen ikke viser.", svar: "For eksempel: at elektronene er spredt ut som en sky, at atomene svinger, de delvise ladningene, de ledige elektronparene, og at det egentlig ikke er noen pinner." },
    { grad: 2, sp: "Regn ut hvor mange ganger for høyt Habers første tall var. Hvor stort var avviket i prosent av dagens verdi?", svar: "0,012 : 0,0042 = 2,9 ganger. Avviket er (0,012 − 0,0042) : 0,0042 = 1,9, altså rundt 190 %." },
    { grad: 2, sp: "I 1989 meldte to kjemikere at de hadde fått til kjernefusjon i et beger ved romtemperatur. Mange laboratorier prøvde det samme og fikk det ikke til. Bruk figuren med pilene, og forklar hvor det stoppet.", svar: "Steget «andre måler det samme» ga nei. Resultatet kunne ikke gjentas, så påstanden ble ikke brukt videre. Det var ikke ett laboratorium som avgjorde det, men at så mange uavhengige av hverandre fikk nei." },
    { grad: 3, sp: "Forklar hvorfor det er vanskelig å måle 0,012 % ammoniakk nøyaktig, og hvorfor høyere trykk hjalp. Bruk ordene relativ usikkerhet og Le Chateliers prinsipp.", svar: "Når mengden er svært liten, blir en fast feil i målingen stor i forhold: Den relative usikkerheten er stor. Fire mol gass blir til to, så høyere trykk forskyver likevekten mot ammoniakk. Mer ammoniakk gir mindre relativ usikkerhet." },
    { grad: 4, sp: "Nernst trodde på en beregning og ikke på en måling. Vanligvis sier vi at målingen har siste ord.\na) Når er det fornuftig å tvile på en måling?\nb) Hva måtte til for å avgjøre saken?\nc) Hva kunne gått galt om Haber hadde trodd på seg selv og latt være å måle på nytt?", svar: "a) Når den er gjort én gang, når mengden er nær det metoden kan se, eller når den strider mot en modell som har virket mange ganger ellers. b) Nye målinger med en metode som ga mindre relativ usikkerhet, gjort av begge. c) Han ville regnet med for mye ammoniakk ved lavt trykk, og kanskje aldri bygd utstyret for høyt trykk." },
    { grad: 5, sp: "Le Rossignol er nesten glemt, og metoden heter Haber–Bosch.\na) Finn et eksempel til på en som bidro mye, men fikk lite ære. Rosalind Franklin er ett. Finn et annet.\nb) Skriv tre regler for hvem som bør stå som forfatter på en skolerapport laget av fire elever.\nc) Bør et dataprogram som har skrevet deler av teksten, stå som forfatter? Drøft.", svar: "a) For eksempel Lise Meitner (kjernespalting), Jocelyn Bell Burnell (pulsarer) eller Alwin Mittasch (katalysatoren). b) For eksempel: Den som har bidratt til plan, måling eller tolkning, står med navn. Alle har lest og godkjent. Det skrives hvem som gjorde hva. c) En forfatter må kunne stå til ansvar for innholdet. Det kan ikke et program. Men leseren bør få vite at det er brukt, og til hva." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6219 KM6221 KM6222", antall: 0, inn: [
    `De siste sidene i hvert kapittel har samme formål: Du får oppgaver uten at overskriften røper hva de handler om. Begynn med å finne ut hva slags spørsmål det er.`,
    { tab: [["Ser du …", "begynn med …"], ["«forklar»", "det du ser, så partiklene, så symbolene"], ["«drøft resultatet»", "spredning eller skjevhet?"], ["to tall som er ulike", "Er de ulike, når du tar med usikkerheten?"], ["en modell", "hva den får til, og hvor den stopper"], ["«planlegg»", "hva du endrer, måler og holder likt"]] },
    { eks: "En fabrikk oppgir at 1 kg kalksalpeter inneholder 155 g nitrogen. Ravn løser 5,00 g i vann og finner 0,745 g nitrogen ± 0,010 g. Stemmer det med fabrikken? Hva kan ha skjedd?", navn: "Stemmer det?", los: ["**Hva slags spørsmål?** To tall skal sammenlignes. Da trengs usikkerheten.", "**Regn om til samme enhet:** 0,745 : 5,00 = 0,149, altså 149 g per kg. Usikkerheten er 0,010 : 5,00 = 0,002, altså 2 g per kg.", "**Sammenlign:** 149 ± 2 er 147–151. Fabrikkens 155 ligger utenfor.", "**Hvilken vei?** For lavt. Vi leter etter noe som øker massen uten nitrogen, eller som gjør at nitrogen blir borte. Fuktighet er den første mistanken, for stoffet trekker vann.", "**Hvor mye vann?** Skal 155 g nitrogen fordeles på mer masse, slik at det blir 149 g per kg, må massen være 155 : 149 = 1,04 ganger så stor. Prøven kan ha trukket 4 % vann. Det kan undersøkes: Tørk den og vei igjen."] },
    `### To svar på samme spørsmål

*«Drøft en feilkilde i forsøket med kalk og syre.»*`,
    { les: "Middels svar", tekst: `En feilkilde er at vi kan ha veid feil. Det kan også ha vært søl. Vi burde ha gjort forsøket flere ganger for å få et sikrere svar.` },
    { les: "Godt svar", tekst: `Vi regnet ut hvor mye karbondioksid som gikk ut, fra hvor mye massen sank. Men noe av gassen løser seg i vannet og blir igjen. Da synker massen for lite, og vi får for lite CO₂. Det passer med det vi fant: 0,11 g i stedet for 0,13 g. Feilen er systematisk, for den drar alltid samme vei, så det hjelper ikke å gjøre forsøket flere ganger. Vi kunne ha varmet løsningen forsiktig til slutt, for gass løser seg dårligere i varmt vann. Da måtte vi ha passet på at det ikke dampet bort vann, for det ville dratt svaret andre veien.` },
    `Det første svaret kunne stått i en hvilken som helst rapport om et hvilket som helst forsøk. Det andre kan bare handle om dette. Det sier hva som skjer, hvilken vei det drar, og sjekker at retningen stemmer med tallene. Det ser også at løsningen på ett problem kan lage et nytt.

### Å lese andres forsøk

På eksamen og i arbeidslivet vurderer du oftere andres tall enn dine egne. Da kan du ikke spørre «hva gjorde vi feil?», for du var ikke der. Still disse fire spørsmålene i stedet:

1. **Hva er målt, og hva er regnet ut?** Et utbytte er regnet ut fra to veiinger. En feil i en av dem følger med.
2. **Hvor mange ganger?** Ett tall uten spredning sier ikke hvor sikkert det er.
3. **Hva er holdt likt?** Er to ting endret samtidig, vet ingen hvilken av dem som virket.
4. **Hva kan snu konklusjonen?** Regn med største og minste mulige verdi. Holder konklusjonen fortsatt, er den god, selv om målingene er grove.

Det siste spørsmålet er det beste. Et upresist forsøk kan gi et sikkert svar, hvis forskjellen er stor nok. Nernst trengte ikke mange siffer for å se at Haber hadde funnet for mye.

### Fire feller

- **Å si «menneskelig svikt».** Si hva mennesket gjorde.
- **Å tro at flere målinger retter alt.** De hjelper mot spredning, ikke mot skjevhet.
- **Å skrive alle sifrene kalkulatoren viser.** De siste er støy.
- **Å bruke «sterk» om konsentrasjon.** Sterk handler om protolyse.

### Fraktbrevet

Til den siste tønna hører det et fraktbrev. Det er like oppdiktet som tønna er ekte, og det har tolv linjer. Du fyller ut én for hvert kapittel. Den første er innholdet: kalsiumnitrat, med 14 % ± 1 % nitrogen. Det er tusen mol nitrogenatomer. Herfra følger vi dem.`
  ], oppg: [
    { grad: 1, sp: "Sett riktig fagord.\na) En løsning med mye stoff per liter er …\nb) En syre som er fullstendig protolysert, er …\nc) En løsning som ikke kan løse mer, er …", svar: "a) konsentrert. b) sterk. c) mettet." },
    { grad: 2, sp: "En pH-elektrode viser 7,21, 7,20 og 7,22 i en buffer som skal ha pH 7,00. Hva slags feil er det, og hva gjør du?", svar: "Liten spredning, men alle ligger 0,21 for høyt: systematisk feil. Kalibrer elektroden mot bufferløsninger." },
    { grad: 3, sp: "En gammel lærebok kunne skrevet: «Vandstof forener sig med surstof til vand.» Skriv en balansert likning for det som skjer. Sett på tilstander, og bruk moderne navn.", svar: "2 H₂(g) + O₂(g) → 2 H₂O(g). Hydrogen reagerer med oksygen og gir vann (vanndamp så lenge det er varmt)." },
    { grad: 3, sp: "I snitt laget tønnefabrikken 1700 tønner i døgnet. Hver tønne rommer 100 kg ± 2 kg gjødsel med 14 % ± 1 % nitrogen. Regn ut hvor mye nitrogen som gikk ut per døgn, med største og minste mulige verdi.", svar: "1700 · 100 kg · 0,14 = 23 800 kg, altså 24 tonn. Størst: 1700 · 102 · 0,15 = 26 tonn. Minst: 1700 · 98 · 0,13 = 22 tonn. Resultat: 24 ± 2 tonn. (Hvis hver tønne ble fylt samme dag.)" },
    { grad: 4, sp: "To grupper finner pH i samme vannprøve. A får 5,62 ± 0,02 med elektrode. B får «mellom 5 og 6» med indikatorpapir.\na) Er de uenige?\nb) Når kan B sin metode være den beste?\nc) A har glemt å kalibrere. Hvem stoler du mest på nå, og hvorfor?", svar: "a) Nei, 5,62 ligger mellom 5 og 6. b) Når du bare skal vite om vannet er surt, når du er langt fra strøm, eller når prøven kan skade elektroden. c) B. A kan ha en skjevhet vi ikke vet størrelsen på. Tallet ser nøyaktig ut, men det er bare presist. Svaret til B er grovt, men vi vet hvor grovt det er." },
    { grad: 5, sp: "«Vi har målt det, og da er det slik», sier en. «Alt kan være feil, så vi kan ikke vite noe», sier en annen. Skriv en halv side der du viser hva begge har oversett. Bruk Haber og Nernst som eksempel.", svar: "Gode svar har med: En måling har alltid en usikkerhet og kan ha en skjevhet (Habers første tall var tre ganger for høyt). Men usikkerhet er noe annet enn uvitenhet: Den kan anslås og gjøres mindre, og flere uavhengige metoder kan sammenlignes. Etter 1907 visste begge mer enn før, og i dag er tallet kjent med flere siffer. Vi vet ikke alt, men vi vet hvor sikre vi er." }
  ] }
  ],
  sam: [
    "Systematiske navn sier hva stoffet består av. **Nitrat** er NO₃⁻, **nitritt** NO₂⁻, **ammonium** NH₄⁺ og **ammoniakk** NH₃.",
    "Kjemi beskrives på tre nivåer: det vi ser, partiklene og symbolene. Klammer betyr konsentrasjon.",
    "Tilfeldige feil gir spredning og blir mindre med flere målinger. Systematiske feil gir skjevhet, og må finnes.",
    "En feilkilde drøftes i tre steg: hva, hvilken vei og hva kan gjøres.",
    "I risikovurderingen byttes det farlige ut først. Verneutstyr er siste skanse.",
    "En modell skal forklare og forutsi. Den byttes ut når målinger som kan gjentas, ikke passer.",
    "Tønna inneholder 14 kg nitrogen, omtrent 1000 mol."
  ], samf: fraktbrev(1) },
]);
}
