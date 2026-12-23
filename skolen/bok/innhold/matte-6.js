/* Matte 6: Den tiende banen. Her står tegnesakene, forsiden, ordlista og kapittel 1. Resten ligger i matte-6b.js til matte-6h.js, som henter tegnesakene
   med BOKER["matte-6"].h.
   Rammen: fire sjetteklassinger setter i stand en gammel minigolfbane. Ni baner finnes. Den tiende står bare på et ark der tallene er byttet ut med bokstaver,
   og hvert kapittel gir ett av tallene. Tallene passer sammen, så ikke endre ett uten å regne over alle:
   A = 0,8 m (bredden på gangen) · B = 4 m (første vegg) · C = 40 cm (så mye kortere er hver vegg) · D = 8 vegger · E = 45 grader (hjørneklossene) ·
   F = (5, 4) (hullet, i ruter på 40 cm) · G = 12,16 m² (teppet) · H = 10 cm (hullet) · J = 608 liter (grus, 5 cm tykt).
   Veggene i ruter: 10, 9, 8, 7, 6, 5, 4, 3 = 52 ruter = 20,8 m. Ballens vei midt i gangen: 9 + 7 + 6 + 5 + 4 + 3 + 2 + 2 = 38 ruter = 15,2 m. */
{
/* ---------- Tekst ---------- */
const fr = (t, n) => `$\\frac{${t}}{${n}}$`, bl = (h, t, n) => `$${h}\\,\\frac{${t}}{${n}}$`, M = s => `$${s}$`;
// Tre mellomrom mellom tall i en rekke blir et bredt mellomrom. Kjøres på alle kapitlene
const rens = x => typeof x === "string" ? x.replace(/ {3,}/g, "\u2003 ") : Array.isArray(x) ? x.map(rens) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === "f" ? v : rens(v)])) : x;
const O = (grad, sp, svar, mer = {}) => ({ grad, sp, svar, ...mer });
const LAPP = (bokstav, hvor, tekst, f) => ({ les: `Lapp ${bokstav}`, av: hvor, tekst, ...(f ? { f } : {}) });
/* ---------- Byggeklosser ---------- */
const TX = (x, y, t, o = {}) => F.tx(x, y, t, { s: 16, v: 600, ...o });
const TK = (x, y, t, o = {}) => TX(x, y, t, o).replace("<text ", `<text paint-order="stroke" stroke="${o.kant || "#fff"}" stroke-width="4" stroke-linejoin="round" `);
const G = (x, y, s, inni, snu = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu})` : ""}${s === 1 ? "" : ` scale(${s})`}">${inni}</g>`;
const R = (x, y, b, h, f, { k = "var(--ink)", w = 2, r = 0, o = 1 } = {}) => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${fv(f)}"${o < 1 ? ` fill-opacity="${o}"` : ""} stroke="${fv(k)}" stroke-width="${w}"/>`;
const P = (d, f = "none", { k = "var(--ink)", w = 2, o = 1, st = "", lj = "round" } = {}) => `<path d="${d}" fill="${f === "none" ? f : fv(f)}"${o < 1 ? ` fill-opacity="${o}"` : ""} stroke="${fv(k)}" stroke-width="${w}" stroke-linejoin="${lj}" stroke-linecap="round"${st ? ` stroke-dasharray="${st}"` : ""}/>`;
const C = (x, y, r, f, { k = "var(--ink)", w = 2, o = 1 } = {}) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${fv(f)}"${o < 1 ? ` fill-opacity="${o}"` : ""} stroke="${fv(k)}" stroke-width="${w}"/>`;
const L = (x1, y1, x2, y2, o = {}) => F.linje(x1, y1, x2, y2, o);
const D = (p, lukk = true) => "M" + p.map(q => rd(q[0]) + " " + rd(q[1])).join("L") + (lukk ? "z" : "");
const svg = (b, h, u, alt, maks = b) => F.svg(b, h, u, { alt, maks });
// Brøk som figurtekst: x, y er midten av brøkstreken. Blandet tall: BR(x, y, [2, 1, 3])
const BR = (x, y, b, { s = 18, f = "ink" } = {}) => { const [h, t, n] = b.length === 3 ? b : [0, ...b], w = Math.max(String(t).length, String(n).length) * s * .6 + 4, hw = h ? String(h).length * s * .72 + 3 : 0, x0 = x - (w + hw) / 2 + hw, cx = x0 + w / 2; return (h ? F.tx(x0 - hw / 2 - 1, y + s * .4, h, { s: s * 1.22, f }) : "") + F.tx(cx, y - s * .28, t, { s, f }) + F.linje(x0, y, x0 + w, y, { b: 2, f }) + F.tx(cx, y + s * 1.02, n, { s, f }); };
const TB = (x, y, t, o = {}) => Array.isArray(t) ? BR(x, y, t, o) : F.tx(x, y + (o.s || 18) * .36, t, { s: 18, v: 700, ...o });
// Målpil mellom to punkter, med tekst midt på
const maal = (x1, y1, x2, y2, t, { f = "rod", s = 16, dx = 0, dy = -8, a = "middle" } = {}) => { const v = Math.atan2(y2 - y1, x2 - x1), q = (x, y, r) => L(x, y, x + 9 * Math.cos(r + .45), y + 9 * Math.sin(r + .45), { f, b: 2 }) + L(x, y, x + 9 * Math.cos(r - .45), y + 9 * Math.sin(r - .45), { f, b: 2 }); return L(x1, y1, x2, y2, { f, b: 2 }) + q(x1, y1, v) + q(x2, y2, v + Math.PI) + (t ? TX((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, t, { f, s, a, v: 700 }) : ""); };
/* ---------- Tall ---------- */
// Rutenett med 100 ruter: [[antall, farge], …], kolonne for kolonne
const hundre = (l, { s = 17, alt = "Rutenett med 100 ruter", maks = 190 } = {}) => { const f = l.flatMap(([n, c]) => Array(n).fill(c)); let u = ""; for (let i = 0; i < 100; i++) u += `<rect x="${4 + Math.floor(i / 10) * s}" y="${4 + (i % 10) * s}" width="${s}" height="${s}" fill="${f[i] ? fv(f[i]) : "var(--kort)"}" stroke="var(--ink)" stroke-width=".9"/>`; return svg(10 * s + 8, 10 * s + 8, u + R(4, 4, 10 * s, 10 * s, "none", { w: 2.4 }), alt, maks); };
// Tall i plasstabell: rader = ["3,475", …] eller [tall, farge]. plasser: hvilke kolonner
const PLASS = { H: "hundrere", T: "tiere", E: "enere", t: "tideler", h: "hundredeler", u: "tusendeler" };
const plasstabell = (rader, { kol = "TEthu", navn = [], alt = "Plasstabell", pil = [], lapp = true } = {}) => { const w = 84, v = navn.length ? 110 : 8, K = [...kol], kx = i => v + i * w + (K.indexOf("t") >= 0 && i >= K.indexOf("t") ? 26 : 0), B = kx(K.length - 1) + w + 8; let u = "";
  K.forEach((k, i) => { u += R(kx(i), 4, w, 30, "HTE".includes(k) ? "bla" : "oransje", { o: .2, w: 1.6 }) + TX(kx(i) + w / 2, 24, PLASS[k], { s: 13 }); });
  rader.forEach((r, j) => { const [t, f] = Array.isArray(r) ? r : [r, "ink"], [a, b = ""] = String(t).split(","), y = 34 + j * 46, e = K.indexOf("E"); if (navn[j]) u += TX(v - 12, y + 30, navn[j], { a: "end", s: 15 });
    K.forEach((k, i) => { const c = i <= e ? a[a.length - 1 - (e - i)] : b[i - e - 1]; u += R(kx(i), y, w, 46, "var(--kort)", { w: 1.6 }) + (c !== undefined ? F.tx(kx(i) + w / 2, y + 33, c, { s: 28, f }) : ""); }); if (b || String(t).includes(",")) u += F.tx(kx(e) + w + 13, y + 35, ",", { s: 32, f }); });
  pil.forEach(([fra, til, j, t, f = "rod"]) => { const y = 34 + j * 46 + 46; u += F.bue(kx(fra) + w / 2, y - 6, kx(til) + w / 2, y + 10, 0, { f }); });
  return svg(B, 42 + rader.length * 46, u, alt, Math.min(620, B)); };
// Tallinjer som viser stadig mindre biter: [[fra, til, steg, [merk]], …]
const zoomlinjer = (l, { b = 600, alt = "Tallinjer der en liten bit av den øverste er forstørret under", merk = [] } = {}) => { const ma = 40, X = (q, v) => ma + (v - q[0]) / (q[1] - q[0]) * (b - 2 * ma); let u = "";
  l.forEach((q, j) => { const y = 42 + j * 108, n = Math.round((q[1] - q[0]) / q[2]); if (j < l.length - 1) { const z = l[j + 1]; u += P(`M${rd(X(q, z[0]))} ${y}L${ma} ${y + 108}H${b - ma}L${rd(X(q, z[1]))} ${y}z`, "gul", { o: .3, w: 0, k: "none" }); }
    u += L(16, y, b - 12, y, { pil: true }); for (let i = 0; i <= n; i++) { const v = Math.round((q[0] + i * q[2]) * 1e6) / 1e6; u += L(X(q, v), y - (i % 10 ? 7 : 11), X(q, v), y + (i % 10 ? 7 : 11), { b: 2.5 }) + TK(X(q, v), y + 29, tall(v), { s: n > 10 ? 13 : 14.5, v: 700, kant: "var(--kort)" }); } });
  merk.forEach(([j, v, t, f = "rod"]) => { const y = 42 + j * 108; u += C(X(l[j], v), y, 8, f) + (t ? TK(X(l[j], v), y - 16, t, { s: 17, f, v: 700, kant: "var(--kort)" }) : ""); });
  return svg(b, 42 + (l.length - 1) * 108 + 44, u, alt); };
// Oppstilling. rader = tekster med ett tegn per rute, høyrestilt. strek: etter hvilke rader. mente: [[rad (over), kolonne fra høyre, tegn]]. noter: { rad: tekst }. komma: smal kommakolonne fra høyre
const stilt = (rader, { strek = [], mente = [], noter = {}, farge = {}, komma = -1, s = 30, alt = "Utregning stilt opp", maks, stryk = [], bredde = 0 } = {}) => { const n = Math.max(...rader.map(r => r.length)), w = s * .82, kw = w * .55, bak = i => i > komma && komma >= 0 ? i * w - (w - kw) : i * w, tot = bak(n), top = mente.some(m => m[0] === 0) ? 26 : 8, h = s * 1.42, x0 = 12, X = i => x0 + tot - bak(i) - (i === komma ? kw : w) / 2, Y = j => top + j * h + s, note = Math.max(0, ...Object.values(noter).map(t => t.length)); let u = "";
  rader.forEach((r, j) => { [...r].reverse().forEach((c, i) => { if (c !== " ") u += F.tx(X(i), Y(j), c === "-" ? "−" : c, { s, f: farge[j] || "ink" }); }); if (noter[j]) u += TX(x0 + tot + 22, Y(j) - 3, noter[j], { s: 15, a: "start", f: farge[j] || "ink" }); });
  strek.forEach(j => { u += L(x0 - 2, Y(j) + 10, x0 + tot + 2, Y(j) + 10, { b: 2.6 }); }); mente.forEach(([j, i, t]) => { u += F.tx(X(i), Y(j) - s * .92, t, { s: 16, f: "rod" }); }); stryk.forEach(([j, i]) => { u += L(X(i) - 9, Y(j) - 2, X(i) + 9, Y(j) - s * .72, { f: "rod", b: 2.5 }); });
  const B = Math.max(bredde, x0 + tot + 12 + (note ? 14 + note * 8 : 0)); return svg(B, Y(rader.length - 1) + 20, u, alt, maks || Math.min(560, B)); };
// Stenger av samme lengde: { n: deler, t: farget, f, navn, i: [tekst i delene], etter }
const stang = (rader, { b = 520, h = 38, luft = 12, strek = [], venstre = 60, hoyre = 14, alt = "Stenger som viser deler av en hel", maks = b } = {}) => { const B = b - venstre - hoyre, u = rader.map((q, j) => { const y = 8 + j * (h + luft), w = B / q.n; let s = ""; for (let i = 0; i < q.n; i++) s += R(venstre + i * w, y, w, h, i < q.t ? q.f || "rod" : q.t2 && i < q.t + q.t2 ? q.f2 || "bla" : "var(--kort)", { w: 2, o: 1 }) + (q.i && q.i[i] !== undefined ? TB(venstre + (i + .5) * w, y + h / 2, q.i[i], { s: q.s || 15 }) : ""); return s + (q.navn !== undefined ? TB(venstre / 2 - 2, y + h / 2, q.navn, { s: Array.isArray(q.navn) ? 16 : 15 }) : "") + (q.etter ? TB(venstre + B + hoyre / 2, y + h / 2, q.etter, { s: 16 }) : ""); }).join(""), H = 8 + rader.length * (h + luft);
  return svg(b, H + 2, u + strek.map(v => L(venstre + v * B, 2, venstre + v * B, H - luft + 6, { f: "bla", b: 2.4, stiplet: true })).join(""), alt, maks); };
// Prosentstang: n like deler, prosent over og verdier under. farget: antall deler
const prosentstang = (n, farget, { topp = i => tall(i * 100 / n) + " %", bunn = () => "", f = "oransje", f2, b = 560, hver = 1, alt = "Prosentstang", klamme = [], maks = b } = {}) => { const x0 = 30, B = b - 60, w = B / n, y = klamme.length ? 62 : 32; let u = ""; for (let i = 0; i < n; i++) { const d = Math.max(0, Math.min(1, farget - i)); u += R(x0 + i * w, y, w, 40, d === 1 ? f : f2 || "var(--kort)", { w: 2 }) + (d > 0 && d < 1 ? R(x0 + i * w, y, w * d, 40, f, { w: 2 }) : ""); } for (let i = 0; i <= n; i += hver) { u += TX(x0 + i * w, y - 8, topp(i), { s: 14, f: "bla" }) + TX(x0 + i * w, y + 60, bunn(i), { s: 14, f: "rod" }); }
  klamme.forEach(([p, q, t, fa = "gronn"]) => { const a = x0 + p * w + 3, c = x0 + q * w - 3; u += P(`M${rd(a)} 36v-8H${rd(c)}v8`, "none", { k: fa, w: 2.4 }) + TX((a + c) / 2, 20, t, { s: 15, f: fa, v: 700 }); }); return svg(b, y + 72, u, alt, maks); };
// Brøk ganger brøk som ruter: t1/n1 bortover, t2/n2 nedover
const brokrute = (t1, n1, t2, n2, { b = 210, h = 170, alt, navn = true, maks = 280 } = {}) => { const x0 = navn ? 44 : 6, y0 = navn ? 48 : 6, w = b / n1, k = h / n2; let u = ""; for (let i = 0; i < n1; i++) for (let j = 0; j < n2; j++) { const a = i < t1, c = j < t2; u += R(x0 + i * w, y0 + j * k, w, k, a && c ? "lilla" : a ? "rod" : c ? "bla" : "var(--kort)", { o: a && c ? .85 : a || c ? .25 : 1, w: 1.8 }); } if (navn) u += BR(x0 + t1 * w / 2, 21, [t1, n1], { s: 15, f: "rod" }) + BR(20, y0 + t2 * k / 2, [t2, n2], { s: 15, f: "bla" }); return svg(x0 + b + 8, y0 + h + 8, u, alt || `Et rektangel delt i ${n1} bortover og ${n2} nedover. ${t1 * t2} av ${n1 * n2} ruter er med i begge.`, maks); };
/* ---------- Figurer og mål ---------- */
const NORM = p => { const s = p.reduce((a, q, i) => { const n = p[(i + 1) % p.length]; return a + q[0] * n[1] - n[0] * q[1]; }, 0); return Math.sign(s); };
// Grunnriss i meter eller ruter, y oppover: p = hjørnene, m = punkter per enhet, sider = tekst utenfor hver side, rute = tegn ruter, inni(X, Y) = mer
const riss = (p, { m = 40, sider = [], rute = 0, fyll = "gronn", o = .22, inni = () => "", marg = [44, 28, 44, 30], alt = "Grunnriss med mål", maks, w = 3, s = 16, boks, f = [] } = {}) => { const xs = (boks || p).map(q => q[0]), ys = (boks || p).map(q => q[1]), x0 = Math.min(...xs), y1 = Math.max(...ys), B = Math.max(...xs) - x0, H = y1 - Math.min(...ys), [ml, mt, mr, mb] = marg, X = x => ml + (x - x0) * m, Y = y => mt + (y1 - y) * m, or = NORM(p); let u = P(D(p.map(q => [X(q[0]), Y(q[1])])), fyll, { o, w: 0, k: "none" });
  if (rute) { const id = "ri" + Math.abs([...JSON.stringify([p, m])].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)); let g = ""; for (let i = 0; i <= B / rute + 1e-9; i++) g += `<path d="M${rd(X(x0 + i * rute))} ${mt}V${rd(mt + H * m)}"/>`; for (let i = 0; i <= H / rute + 1e-9; i++) g += `<path d="M${ml} ${rd(Y(y1 - i * rute))}H${rd(ml + B * m)}"/>`; u += `<clipPath id="${id}"><path d="${D(p.map(q => [X(q[0]), Y(q[1])]))}"/></clipPath><g clip-path="url(#${id})" stroke="var(--ink)" stroke-width="1" opacity=".45">${g}</g>`; }
  u += P(D(p.map(q => [X(q[0]), Y(q[1])])), "none", { w }); sider.forEach((t, i) => { if (!t) return; const q = p[i], n = p[(i + 1) % p.length], dx = n[0] - q[0], dy = n[1] - q[1], l = Math.hypot(dx, dy), nx = dy / l * or, ny = -dx / l * or, a = Math.abs(nx) < .35 ? "middle" : nx > 0 ? "start" : "end"; u += TX(X((q[0] + n[0]) / 2) + nx * 10, Y((q[1] + n[1]) / 2) - ny * 14 + 5.5 + (Math.abs(ny) > .6 ? (ny > 0 ? 3 : 1) : 0), t, { s, a, f: f[i] || "rod", v: 700 }); });
  return svg(ml + B * m + mr, mt + H * m + mb, u + inni(X, Y), alt, maks || Math.min(600, (ml + B * m + mr) * 1.05)); };
// Koordinatsystem med figurer: fig: [{ p: [[x, y], …], f, n: ["A", …], st: stiplet, o }]
const koord = ({ x = [-6, 6], y = [-6, 6], b = 400, fig = [], punkt = [], linje = [], tekst = [], alt = "Koordinatsystem", maks = b, pil = [], ...o }) => { const q = { x, y, b, h: Math.round(28 + (b - 28) * (y[1] - y[0]) / (x[1] - x[0])), ...o }, { X, Y } = F.grafmaal(q); let u = ""; fig.forEach(g => { u += P(D(g.p.map(k => [X(k[0]), Y(k[1])]), g.lukk !== false), g.lukk === false ? "none" : g.f || "bla", { o: g.o ?? .3, k: g.k || g.f || "bla", w: 2.8, st: g.st ? "7 6" : "" }); const cx = g.p.reduce((a, k) => a + k[0], 0) / g.p.length, cy = g.p.reduce((a, k) => a + k[1], 0) / g.p.length; (g.n || []).forEach((n, i) => { const [a, c] = g.p[i], l = Math.hypot(a - cx, c - cy) || 1; u += C(X(a), Y(c), 4, g.k || g.f || "bla", { w: 0, k: "none" }) + TK(X(a) + (a - cx) / l * 15, Y(c) - (c - cy) / l * 15 + 5, n, { s: 16, v: 700, f: g.k || g.f || "bla", kant: "var(--kort)" }); }); });
  pil.forEach(([x1, y1, x2, y2, f = "rod"]) => { u += L(X(x1), Y(y1), X(x2), Y(y2), { f, b: 2.4, pil: true }); });
  return F.graf({ ...q, punkt: punkt.map(k => ({ d: 0, ...k })), linje, tekst }).replace(/<\/svg>\s*$/, u + "</svg>").replace(/aria-label="[^"]*"/, `aria-label="${alt}"`).replace(/max-width:[\d.]+px/, `max-width:${maks}px`); };
// Rutemønster: rader = ["rb.", …]. linje: ["x", 3] eller ["y", 2] gir speillinje
const FK = { r: "rod", b: "bla", g: "gronn", o: "oransje", l: "lilla", y: "gul", t: "turkis", k: "graa", ".": 0 };
const monster = (rader, { s = 24, linje = [], alt = "Mønster i ruter", maks, rute = true, ekstra = "" } = {}) => { const B = Math.max(...rader.map(r => r.length)), H = rader.length; let u = ""; for (let j = 0; j < H; j++) for (let i = 0; i < B; i++) { const c = FK[rader[j][i]]; if (c || rute) u += `<rect x="${6 + i * s}" y="${6 + j * s}" width="${s}" height="${s}" fill="${c ? fv(c) : "var(--kort)"}" stroke="var(--ink)" stroke-width="${rute ? .8 : 0}"/>`; } linje.forEach(([a, v, f = "rod"]) => { u += a === "x" ? L(6 + v * s, 0, 6 + v * s, H * s + 12, { f, b: 3.4, stiplet: true }) : L(0, 6 + v * s, B * s + 12, 6 + v * s, { f, b: 3.4, stiplet: true }); }); return svg(B * s + 12, H * s + 12, u + ekstra, alt, maks || Math.min(520, B * s + 12)); };
// Eske av småterninger på skrått: l bortover, b innover, h oppover. farge: funksjon av laget (nederst 0)
const kuber = (l, b, h, { s = 30, farge = () => "bla", luft = 0, alt = `Eske av terninger: ${l} lang, ${b} bred og ${h} høy`, maal: mk = [], maks } = {}) => { const dx = s * .5, dy = s * .38, x0 = mk[2] ? 54 : 8, y0 = 10 + b * dy + h * s + (h - 1) * luft; let u = ""; for (let k = 0; k < h; k++) { const y = y0 - k * (s + luft), f = fv(farge(k)), topp = k === h - 1 || luft > 0; for (let i = 0; i < l; i++) u += `<rect x="${rd(x0 + i * s)}" y="${rd(y - s)}" width="${s}" height="${s}" fill="${f}" fill-opacity=".62" stroke="var(--ink)" stroke-width="1.5"/>`; for (let j = 0; j < b; j++) u += P(`M${rd(x0 + l * s + j * dx)} ${rd(y - j * dy)}l${dx} ${-dy}v${-s}l${-dx} ${dy}z`, f, { o: .9, w: 1.5 }); if (topp) for (let j = 0; j < b; j++) for (let i = 0; i < l; i++) u += P(`M${rd(x0 + i * s + j * dx)} ${rd(y - s - j * dy)}h${s}l${dx} ${-dy}h${-s}z`, f, { o: .32, w: 1.5 }); }
  if (mk[0]) u += TX(x0 + l * s / 2, y0 + 20, mk[0], { f: "rod", v: 700 }); if (mk[1]) u += TX(x0 + l * s + b * dx / 2 + 12, y0 - b * dy / 2 + 14, mk[1], { f: "bla", v: 700, a: "start" }); if (mk[2]) u += TX(x0 - 8, y0 - (h * s + (h - 1) * luft) / 2 + 5, mk[2], { f: "gronn", v: 700, a: "end" }); const B = x0 + l * s + b * dx + (mk[1] ? 58 : 8), H = y0 + (mk[0] ? 28 : 8); return svg(B, H, u, alt, maks || Math.min(520, B * 1.1)); };
// Eske med mål: l, b, h er størrelsen på tegningen, og t = [tekst, tekst, tekst]. vann: del av høyden som er fylt
const eske = (l, b, h, t = [], { f = "turkis", vann = 0, alt = "Eske med mål", maks, aapen = false } = {}) => { const dx = b * .62, dy = b * .42, x0 = t[2] ? 70 : 10, y0 = 10 + dy + h; let u = P(`M${x0} ${y0}l${rd(dx)} ${rd(-dy)}h${l}M${rd(x0 + dx)} ${rd(y0 - dy)}v${-h}`, "none", { w: 1.6, st: "5 5" }); if (vann) { const v = h * vann; u += P(`M${x0} ${y0}h${l}l${rd(dx)} ${rd(-dy)}v${rd(-v)}l${rd(-dx)} ${rd(dy)}h${-l}z`, "bla", { o: .35, w: 0, k: "none" }) + P(`M${x0} ${rd(y0 - v)}h${l}l${rd(dx)} ${rd(-dy)}h${-l}z`, "bla", { o: .45, w: 1.4, k: "bla" }); }
  u += P(`M${x0} ${y0}h${l}v${-h}h${-l}z`, f, { o: vann ? .08 : .3, w: 2.6 }) + P(`M${x0 + l} ${y0}l${rd(dx)} ${rd(-dy)}v${-h}l${rd(-dx)} ${rd(dy)}z`, f, { o: vann ? .12 : .5, w: 2.6 }) + P(`M${x0} ${y0 - h}l${rd(dx)} ${rd(-dy)}h${l}l${rd(-dx)} ${rd(dy)}z`, f, { o: vann || aapen ? .03 : .16, w: 2.6 }) + (t[0] ? TX(x0 + l / 2, y0 + 21, t[0], { f: "rod", v: 700 }) : "") + (t[1] ? TX(x0 + l + dx / 2 + 9, y0 - dy / 2 + 15, t[1], { f: "bla", v: 700, a: "start" }) : "") + (t[2] ? TX(x0 - 9, y0 - h / 2 + 6, t[2], { f: "gronn", v: 700, a: "end" }) : ""); const B = x0 + l + dx + (t[1] ? 14 + t[1].length * 6 : 10); return svg(B, y0 + (t[0] ? 30 : 10), u, alt, maks || Math.min(440, B * 1.05)); };
/* ---------- Skilpadda ---------- */
// prog: [["f", 80], ["h", 90], ["v", 90], ["opp"], ["ned"]]. Starter i den grønne prikken og ser mot høyre, som i portalen
const spor = prog => { let x = 0, y = 0, v = 0, ned = true; const s = [], p = [[0, 0]]; prog.forEach(([k, n]) => { if (k === "f") { const a = x + n * Math.cos(v * Math.PI / 180), c = y + n * Math.sin(v * Math.PI / 180); if (ned) s.push([x, y, a, c]); x = a; y = c; p.push([x, y]); } else if (k === "h") v += n; else if (k === "v") v -= n; else ned = k === "ned"; }); return { s, p, slutt: [x, y, v] }; };
const gjenta = (n, f) => Array.from({ length: n }, (_, i) => typeof f === "function" ? f(i) : f).flat();
const skilpaddeTegn = (x, y, v, s = 1) => G(x, y, s, `<g transform="rotate(${v})"><ellipse cx="17" cy="0" rx="7" ry="5.5" fill="#8bc34a" stroke="#1d1a2f" stroke-width="1.8"/>${[[9, -11], [9, 11], [-9, -11], [-9, 11]].map(([a, b]) => `<ellipse cx="${a}" cy="${b}" rx="5" ry="4" fill="#8bc34a" stroke="#1d1a2f" stroke-width="1.6"/>`).join("")}<circle r="13" fill="#2f8f4e" stroke="#1d1a2f" stroke-width="2"/><path d="M-6 -6L6 -6L9 0L6 6L-6 6L-9 0z" fill="#5fbf6f" stroke="#1d1a2f" stroke-width="1.2"/></g>`);
const skilp = (prog, { m = 1, f = "bla", marg = 24, vis = true, tekst = [], alt = "Figuren skilpadda tegner", maks, w = 4, farger, start = true } = {}) => { const { s, p, slutt } = spor(prog), xs = p.map(q => q[0] * m), ys = p.map(q => q[1] * m), x0 = Math.min(...xs) - marg, y0 = Math.min(...ys) - marg, B = Math.max(...xs) - x0 + marg, H = Math.max(...ys) - y0 + marg; let u = s.map(([a, b, c, d], i) => L(a * m - x0, b * m - y0, c * m - x0, d * m - y0, { f: farger ? farger(i) : f, b: w })).join(""); if (start) u += C(-x0, -y0, 7, "gronn", { w: 1.8 }); if (vis) u += skilpaddeTegn(slutt[0] * m - x0, slutt[1] * m - y0, slutt[2], .9); tekst.forEach(([x, y, t, o = {}]) => { u += TX(x * m - x0, y * m - y0, t, { s: 15, ...o }); }); return svg(B, H, u, alt, maks || Math.min(420, B * 1.05)); };
/* ---------- Minigolfbanen ---------- */
const FILT = "#4fa56c", FILTM = "#3d8a58", TRE = "#9a6538", TREL = "#c08a57", PLEN = "#d3e8bf", PAPIR = "#f6ecd2";
// Bane sett ovenfra i punkter: filt med trekant rundt
const bane = (p, { w = 9, filt = FILT } = {}) => P(D(p), filt, { k: "#1d1a2f", w: w + 3, lj: "miter" }) + P(D(p), filt, { k: TREL, w, lj: "miter" }) + P(D(p), filt, { k: "none", w: 0 });
const ball = (x, y, r = 7, f = "#fff") => `<ellipse cx="${rd(x + r * .3)}" cy="${rd(y + r * .45)}" rx="${r}" ry="${rd(r * .8)}" fill="#1d1a2f" opacity=".22"/>` + C(x, y, r, f, { k: "#1d1a2f", w: 1.8 });
const hull = (x, y, r = 9) => C(x, y, r, "#1d1a2f", { k: "#e9f3e4", w: 2.4 });
const flagg = (x, y, t = "", h = 62, f = "#d8432a") => L(x, y, x, y - h, { b: 3 }) + P(`M${x + 1.5} ${y - h}l30 9l-30 10z`, f, { w: 1.6, k: "#1d1a2f" }) + (t ? `<text x="${x + 11}" y="${y - h + 14}" font-size="11" font-weight="800" fill="#fff" text-anchor="middle">${t}</text>` : "");
const tre = (x, y, s = 1, f = "#4c9a4f") => G(x, y, s, C(0, 0, 24, f, { k: "#2c6a38", w: 2 }) + C(-9, -7, 9, "#6cb56a", { w: 0, k: "none" }) + C(8, 6, 7, "#6cb56a", { w: 0, k: "none" }));
const gran = (x, y, s = 1) => G(x, y, s, `<rect x="-5" y="-6" width="10" height="16" fill="#7a4f2c"/>` + P("M0 -84L20 -46H11L28 -20H-28L-11 -46H-20z", "#3f7d4c", { k: "#24502f", w: 2 }) + P("M-34 -4L-14 -30H14L34 -4z", "#3f7d4c", { k: "#24502f", w: 2 }));
const skilt = (x, y, nr, navn) => { const w = 78 + navn.length * 9.4; return R(x, y, w, 32, TREL, { r: 6, k: "#5b3a1d", w: 2.2 }) + C(x + 19, y + 16, 11.5, "#fff", { k: "#5b3a1d", w: 2 }) + `<text x="${x + 19}" y="${y + 21.5}" font-size="${String(nr).length > 1 ? 13 : 16}" font-weight="800" text-anchor="middle" fill="#1d1a2f">${nr}</text><text x="${x + 40}" y="${y + 22}" font-size="17" font-weight="750" fill="#2b1a0a">${navn}</text>`; };
const meter = (x, y, m, n = 1) => L(x, y, x + m * n, y, { b: 2.4 }) + L(x, y - 5, x, y + 5, { b: 2.4 }) + L(x + m * n, y - 5, x + m * n, y + 5, { b: 2.4 }) + TX(x + m * n / 2, y - 7, `${n} m`, { s: 13 });
const banebilde = (h, nr, navn, inni, alt, plen = PLEN) => svg(640, h, `<clipPath id="m6b${nr}"><rect width="640" height="${h}" rx="12"/></clipPath><g clip-path="url(#m6b${nr})"><rect width="640" height="${h}" fill="${plen}"/>${[...Array(26)].map((_, i) => { const x = (i * 137 + nr * 61) % 640, y = (i * 89 + nr * 37) % h; return `<path d="M${x} ${y}l3 -8M${x + 4} ${y}l1 -9M${x + 8} ${y}l-2 -7" stroke="#9cc487" stroke-width="1.6" stroke-linecap="round"/>`; }).join("")}${inni}${skilt(16, 14, nr, navn)}</g>`, alt, 640);
// Sneglehuset. Hjørnene i ruter på 40 cm, og veggene som streker
const SNEGL = [[0, 0], [10, 0], [10, 9], [2, 9], [2, 2], [8, 2], [8, 7], [4, 7], [4, 4]], SNEGLGULV = [[0, 0], [10, 0], [10, 9], [2, 9], [2, 2], [0, 2]], KLOSS = [[[10, 0], [8, 0], [10, 2]], [[10, 9], [10, 7], [8, 9]], [[2, 9], [4, 9], [2, 7]], [[2, 2], [2, 4], [4, 2]], [[8, 2], [6, 2], [8, 4]], [[8, 7], [8, 5], [6, 7]], [[4, 7], [6, 7], [4, 5]]], BALLVEI = [[0, 1], [9, 1], [9, 8], [3, 8], [3, 3], [7, 3], [7, 6], [5, 6], [5, 4]];
const snegl = ({ m = 34, kloss = false, vei = false, hullet = false, rute = false, tall: tv = false, mal = [], gulv = true, alt = "Sneglehuset sett ovenfra", maks, marg = [40, 24, 44, 40], ekstra = () => "" } = {}) => { const [ml, mt, mr, mb] = marg, X = x => ml + x * m, Y = y => mt + (9 - y) * m; let u = ""; if (gulv) u += P(D(SNEGLGULV.map(q => [X(q[0]), Y(q[1])])), FILT, { k: "none", w: 0, o: .85 });
  if (rute) for (let i = 0; i <= 10; i++) u += `<path d="M${X(i)} ${Y(0)}V${Y(9)}" stroke="var(--ink)" stroke-width=".8" opacity=".35"/>` + (i < 10 ? `<path d="M${X(0)} ${Y(i)}H${X(10)}" stroke="var(--ink)" stroke-width=".8" opacity=".35"/>` : "") + (tv ? TX(X(i), Y(0) + 24, i, { s: 13 }) + (i < 10 ? TX(X(0) - 12, Y(i) + 5, i, { s: 13, a: "end" }) : "") : "");
  if (kloss) u += KLOSS.map(k => P(D(k.map(q => [X(q[0]), Y(q[1])])), "oransje", { w: 1.8 })).join(""); if (vei) u += P(D(BALLVEI.map(q => [X(q[0]), Y(q[1])]), false), "none", { k: "#fff", w: 4.5 }) + P(D(BALLVEI.map(q => [X(q[0]), Y(q[1])]), false), "none", { k: "rod", w: 2.6, st: "7 6" });
  u += P(D(SNEGL.map(q => [X(q[0]), Y(q[1])]), false), "none", { k: "#1d1a2f", w: 9, lj: "miter" }) + P(D(SNEGL.map(q => [X(q[0]), Y(q[1])]), false), "none", { k: TREL, w: 5.5, lj: "miter" }); if (hullet) u += hull(X(5), Y(4), 7); if (vei) u += ball(X(0) + 8, Y(1), 7); mal.forEach((t, i) => { if (!t) return; const a = SNEGL[i], b = SNEGL[i + 1], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; u += TK(X(mx) + [0, 9, 0, -9][i % 4], Y(my) + [20, 5, -10, 5][i % 4], t, { s: 15, v: 700, f: "rod", kant: "var(--kort)", a: ["middle", "start", "middle", "end"][i % 4] }); });
  return svg(ml + 10 * m + mr, mt + 9 * m + mb, u + ekstra(X, Y), alt, maks || Math.min(520, ml + 10 * m + mr)); };
// Sneglehuset i perspektiv: kamera i (cx, -d) og høyden H, alt i ruter
const snegl3 = (B, HO, { cx = 5, d = 7.4, H = 9.5, f = 560, x0 = B / 2, hor = 0, vegg = .85, vei = true } = {}) => { const S = (x, y, z = 0) => [x0 + f * (x - cx) / (y + d), hor + f * (H - z) / (y + d)], pol = (l, fa, o = {}) => P(D(l.map(q => S(...q))), fa, { w: 1.4, k: "#1d1a2f", ...o }); let u = pol([[-.6, -.5], [10.6, -.5], [10.6, 9.6], [-.6, 9.6]], "#b9d99f", { w: 0, k: "none" }) + pol(SNEGLGULV, FILT, { w: 0, k: "none" }); const BIT = [];
  if (vei) { const pv = []; for (let i = 0; i < BALLVEI.length - 1; i++) for (let t = 0; t <= 1; t += .1) pv.push(S(BALLVEI[i][0] + (BALLVEI[i + 1][0] - BALLVEI[i][0]) * t, BALLVEI[i][1] + (BALLVEI[i + 1][1] - BALLVEI[i][1]) * t)); u += P(D(pv, false), "none", { k: "#fff", w: 4, st: "2 11" }); }
  KLOSS.forEach(k => { const y = Math.min(...k.map(q => q[1])), h = vegg * .8; BIT.push([(k[0][1] + k[1][1] + k[2][1]) / 3, () => { const e = [[1, 2]].map(([a, b]) => pol([[...k[a]], [...k[b]], [...k[b], h], [...k[a], h]], "#e08a2e")).join(""); return e + pol(k.map(q => [...q, h]), "#ffb25c"); }]); });
  for (let i = 0; i < 8; i++) { const [ax, ay] = SNEGL[i], [bx, by] = SNEGL[i + 1], n = Math.abs(bx - ax) + Math.abs(by - ay), v = .13; for (let k = 0; k < n; k++) { const x1 = ax + (bx - ax) * k / n, y1 = ay + (by - ay) * k / n, x2 = ax + (bx - ax) * (k + 1) / n, y2 = ay + (by - ay) * (k + 1) / n, l = Math.min(x1, x2) - v, r = Math.max(x1, x2) + v, fo = Math.min(y1, y2) - v, ba = Math.max(y1, y2) + v; BIT.push([(fo + ba) / 2, () => (l > cx ? pol([[l, fo], [l, ba], [l, ba, vegg], [l, fo, vegg]], "#8a5a30", { w: .6 }) : r < cx ? pol([[r, fo], [r, ba], [r, ba, vegg], [r, fo, vegg]], "#8a5a30", { w: .6 }) : "") + pol([[l, fo], [r, fo], [r, fo, vegg], [l, fo, vegg]], "#a8713f", { w: .6 }) + pol([[l, fo, vegg], [r, fo, vegg], [r, ba, vegg], [l, ba, vegg]], "#dca873", { w: .6 })]); } }
  const [hx, hy] = S(5, 4), [tx, ty] = S(5, 4, 3.4); BIT.push([4, () => `<ellipse cx="${rd(hx)}" cy="${rd(hy)}" rx="15" ry="7" fill="#1d1a2f" stroke="#fff" stroke-width="2"/>` + L(hx, hy, tx, ty, { b: 3.4 }) + P(`M${rd(tx + 1)} ${rd(ty)}l54 15l-54 17z`, "#d8432a", { k: "#1d1a2f", w: 2 }) + `<text x="${rd(tx + 19)}" y="${rd(ty + 22)}" font-size="18" font-weight="850" fill="#fff" text-anchor="middle">10</text>`]);
  return { u: u + BIT.sort((a, b) => b[0] - a[0]).map(q => q[1]()).join(""), S }; };
const molle = (x, y, s = 1, { snu = 20, vinger = 4 } = {}) => G(x, y, s, P("M-34 0L-22 -112H22L34 0z", "#f7efe0", { w: 2.6, k: "#1d1a2f" }) + P("M-26 -112L0 -142L26 -112z", "#b8482f", { w: 2.6, k: "#1d1a2f" }) + P("M-11 0V-30A11 11 0 0 1 11 -30V0z", "#5b3a1d", { w: 2, k: "#1d1a2f" }) + R(-8, -78, 16, 18, "#bfe3f5", { w: 2, k: "#1d1a2f" }) + `<g transform="translate(0 -112) rotate(${snu})">${[0, 90, 180, 270].slice(0, vinger).map(v => `<g transform="rotate(${v})">` + P("M0 0V-84", "none", { k: "#5b3a1d", w: 5 }) + P("M3 -20H24V-82H3z", "#fff", { k: "#1d1a2f", w: 1.8 }) + P("M3 -36H24M3 -52H24M3 -67H24M13.5 -20V-82", "none", { k: "#8a8f9c", w: 1.2 }) + "</g>").join("")}</g>` + C(0, -112, 7, "#e8b04a", { k: "#1d1a2f", w: 2 }));
const bu = (x, y, s = 1) => G(x, y, s, R(-56, -70, 112, 70, "#e9c48e", { w: 2.4, k: "#1d1a2f" }) + [0, 1, 2, 3, 4, 5].map(i => P(`M${-66 + i * 22} -92h22v18a11 11 0 0 1 -22 0z`, i % 2 ? "#fff" : "#d8432a", { w: 1.8, k: "#1d1a2f" })).join("") + R(-38, -52, 56, 30, "#5b4636", { w: 2, k: "#1d1a2f" }) + R(-44, -22, 68, 7, "#c08a57", { w: 1.8, k: "#1d1a2f" }) + R(30, -48, 20, 48, "#8a5a33", { w: 2, k: "#1d1a2f" }) + `<rect x="-48" y="-112" width="96" height="19" rx="4" fill="#fff" stroke="#1d1a2f" stroke-width="2"/><text x="0" y="-98" font-size="13" font-weight="800" text-anchor="middle" fill="#1d1a2f">MINIGOLF</text>`);
// Arket til bane 10. svar: tallene settes inn (kapittel 10)
const arket = (svar = null) => { const l = [["A", "Bredden på gangen", "m", "0,8"], ["B", "Den første veggen", "m", "4"], ["C", "Så mye kortere er hver ny vegg", "cm", "40"], ["D", "Antall vegger", "", "8"], ["E", "Spiss vinkel i hjørneklossene", "grader", "45"], ["F", "Hullet (i ruter)", "", "(5, 4)"], ["G", "Teppet", "m²", "12,16"], ["H", "Tvers over hullet", "cm", "10"], ["J", "Grus under teppet", "liter", "608"]], b = 590, blekk = "#35406b";
  const tx = (x, y, t, s = 16, a = "start", v = 600, f = blekk) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}">${t}</text>`; let u = `<path d="M8 10L300 4L582 12L586 200L579 402L330 398L12 405L4 220z" fill="${PAPIR}" stroke="#b79f6b" stroke-width="2"/><path d="M8 206Q280 200 584 207M296 6Q292 200 298 398" stroke="#dccb9c" stroke-width="2" fill="none"/><path d="M500 330a34 30 0 1 0 6 2" fill="none" stroke="#d8c08a" stroke-width="5" opacity=".8"/>` + tx(30, 42, "BANE 10 · SNEGLEHUSET", 22, "start", 800);
  l.forEach(([k, n, e, s], i) => { const y = 74 + i * 29; u += `<rect x="30" y="${y - 17}" width="${svar ? 66 : 28}" height="23" rx="4" fill="${svar ? "#fff" : "#e9d9ac"}" stroke="${blekk}" stroke-width="1.6"/>` + tx(svar ? 63 : 44, y, svar ? s : k, 16, "middle", 800, svar ? "#b3301c" : blekk) + tx(svar ? 106 : 68, y, n + (e ? ` <tspan font-weight="500" font-size="14">(${e})</tspan>` : ""), 15.5); });
  u += `<g font-family="ui-monospace,'DejaVu Sans Mono',monospace">${(svar ? ["TIL SNEGL :VEGG", "GJENTA 8 [", " FRAM :VEGG", " VENSTRE 90", " VEGG = VEGG − 40 ]", "SLUTT", "", "SNEGL 400"] : ["TIL SNEGL :VEGG", "GJENTA D [", " FRAM :VEGG", " VENSTRE 90", " VEGG = VEGG − C ]", "SLUTT", "", "SNEGL B"]).map((t, i) => `<text x="386" y="${92 + i * 23}" font-size="14.5" font-weight="700" fill="${blekk}" xml:space="preserve">${t}</text>`).join("")}</g><rect x="372" y="68" width="196" height="196" fill="none" stroke="${blekk}" stroke-width="1.4" stroke-dasharray="5 4"/>` + tx(30, 352, "Bygg den nøye. En bane som er gjettet, spiller seg dårlig.", 15, "start", 500) + tx(30, 378, "H. F., 1987", 16, "start", 700); return svg(b, 410, u, svar ? "Arket til bane 10 med alle tallene på plass" : "Et gammelt ark med tittelen Bane 10, Sneglehuset. Ni tall er byttet ut med bokstavene A til H og J, og til høyre står noen merkelige linjer med ord", 590); };
const H6 = { rens, fr, bl, M, O, LAPP, TX, TK, G, R, P, C, L, D, svg, BR, TB, maal, hundre, plasstabell, zoomlinjer, stilt, stang, prosentstang, brokrute, NORM, riss, koord, monster, FK, kuber, eske, spor, gjenta, skilpaddeTegn, skilp, FILT, FILTM, TRE, TREL, PLEN, PAPIR, bane, ball, hull, flagg, tre, gran, skilt, meter, banebilde, SNEGL, SNEGLGULV, KLOSS, BALLVEI, snegl, snegl3, molle, bu, arket };
/* ---------- Forsiden: Sneglehuset i sommerkveld, med mølla, billettbua og lyslenka ---------- */
const forside = () => { const B = 700, H = 730, { u, S } = snegl3(B, H, { cx: 5, d: 8.5, H: 10.4, f: 493, hor: 66, vegg: .8 }), sky = (x, y, s) => G(x, y, s, `<path d="M-46 12a18 18 0 0 1 8 -33a26 26 0 0 1 48 -6a20 20 0 0 1 30 39z" fill="#fff" opacity=".9"/>`);
  const pare = [], Q = t => [20 + 660 * t, 92 + 190 * t * (1 - t) * 1.05]; for (let i = 1; i < 16; i++) pare.push(Q(i / 16));
  return svg(B, H, `<defs><linearGradient id="m6him" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8fd0f2"/><stop offset="1" stop-color="#fdf0c8"/></linearGradient><linearGradient id="m6gr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5cf85"/><stop offset="1" stop-color="#8bbf6d"/></linearGradient><clipPath id="m6f"><rect width="${B}" height="${H}" rx="14"/></clipPath></defs><g clip-path="url(#m6f)"><rect width="${B}" height="${H}" fill="url(#m6him)"/>`
    + C(560, 78, 40, "#ffd65c", { k: "none", w: 0 }) + sky(120, 62, 1.1) + sky(400, 46, .8)
    + `<path d="M0 214Q120 150 250 196T520 178T700 208V330H0z" fill="#86b98a"/><path d="M0 250Q180 206 350 240T700 232V400H0z" fill="url(#m6gr)"/><rect y="300" width="${B}" height="${H - 300}" fill="#8bbf6d"/>`
    + [[30, 262, 1.05], [82, 250, .85], [236, 246, .8], [276, 254, .95], [420, 250, .85], [664, 268, 1.1], [622, 252, .85]].map(q => gran(...q)).join("")
    + molle(150, 318, 1.12, { snu: 24 }) + bu(540, 322, 1.12)
    + `<path d="M20 92Q350 292 680 92" fill="none" stroke="#4a4660" stroke-width="2.4"/>` + pare.map(([x, y], i) => `<line x1="${rd(x)}" y1="${rd(y)}" x2="${rd(x)}" y2="${rd(y + 8)}" stroke="#4a4660" stroke-width="2"/>` + C(x, y + 14, 7, ["#ffd23f", "#ff8a5c", "#7fd1ae", "#8fb8ff"][i % 4], { k: "#1d1a2f", w: 1.6 })).join("")
    + [[18, 398], [676, 420], [28, 560], [672, 600], [20, 690]].map(([x, y]) => [0, 1, 2].map(i => C(x + i * 9 - 9, y + (i % 2) * 8, 4, ["#fff", "#ffd23f", "#f58ab4"][i], { k: "none", w: 0 })).join("")).join("")
    + u + (() => { const [x, y] = S(-.05, 1); return ball(x + 26, y - 6, 15) + `<g transform="translate(${rd(x - 2)} ${rd(y - 4)})"><path d="M-34 -128L-2 2" stroke="#1d1a2f" stroke-width="9" stroke-linecap="round"/><path d="M-34 -128L-2 2" stroke="#c9ccd8" stroke-width="5" stroke-linecap="round"/><path d="M-38 -140L-26 -96" stroke="#b3301c" stroke-width="12" stroke-linecap="round"/><path d="M-10 -8h26a5 5 0 0 1 5 6v8h-34z" fill="#6b7280" stroke="#1d1a2f" stroke-width="2.4"/></g>`; })() + "</g>", "En minigolfbane formet som et snirklete sneglehus. Bak står en vindmølle og en billettbu, og over henger en lyslenke", B); };

bok("matte-6", { navn: "Matte 6", under: "Den tiende banen", fag: ["matte"], trinn: 6, sett: ["matte-6"], h: H6,
  om: "Fire sjetteklassinger får nøkkelen til en gammel minigolfbane. Det er ni baner der, men på planen står det ti. Den siste er bare et ark der alle tallene er byttet ut med bokstaver. For å finne dem må Mathea, Adil, Hodan og Levi regne med desimaltall, brøk og prosent, måle vinkler, areal og volum, løse likninger og til slutt skrive et program.",
  bruk: "**Les med blyant.** Når du kommer til et eksempel, dekk til løsningen og prøv selv først. Se så om du tenkte likt.\n\n- Hvert kapittel er en minigolfbane. Først står forklaringene, så eksemplene, så oppgavene.\n- Prikkene ved oppgavene viser hvor vanskelige de er, fra Start til Ekspert. Du trenger ikke gjøre alle. Velg noen du får til, og minst én du må tenke lenge på.\n- Bakerst i kapitlene 1 til 9 ligger en **lapp**. Løs den, og skriv tallet på planen din. I kapittel 10 trenger du alle ni.\n- Du trenger rutebok, linjal, gradskive, passer, saks og hyssing. Kalkulator bruker du når det står i oppgaven, og når du vil kontrollere.\n- Fasiten står bakerst. Der står utregningen også når den er til hjelp.",
  forside,
  ord: {
    "tidel": "Én av ti like deler. Første plass etter kommaet: 0,1.", "hundredel": "Én av hundre like deler. Andre plass etter kommaet: 0,01.", "tusendel": "Én av tusen like deler. Tredje plass etter kommaet: 0,001.",
    "desimaler": "Sifrene etter kommaet. 3,475 har tre desimaler.", "avrunde": "Å bytte et tall med et enklere tall som ligger nær. Vi skriver ≈, som betyr «omtrent lik».", "overslag": "Et regnestykke med avrundede tall. Det viser omtrent hva svaret skal bli.",
    "faktor": "Et tall som er med i et gangestykke. I 3 · 5 er 3 og 5 faktorer. Faktorene i 12 er tallene som går opp i 12.", "produkt": "Svaret i et gangestykke.", "kvotient": "Svaret i et delestykke.",
    "teller": "Tallet over brøkstreken. Det teller hvor mange deler vi har.", "nevner": "Tallet under brøkstreken. Det sier hvor mange deler helheten er delt i.", "fellesnevner": "En nevner som passer til begge brøkene, så delene blir like store.",
    "omvendt brøk": "Brøken snudd på hodet. Den omvendte av 2/3 er 3/2. Ganger du dem, får du 1.", "prosent": "Hundredeler. 35 % er 35 av 100, eller 0,35.", "rabatt": "Et avslag i prisen. Det oppgis ofte i prosent.",
    "primtall": "Et tall større enn 1 som bare kan deles på 1 og seg selv.", "sammensatt tall": "Et tall som kan skrives som et produkt av mindre tall. 12 = 3 · 4.", "likning": "Et regnestykke med likhetstegn og noe ukjent. Å løse den er å finne tallet som passer.", "variabel": "En bokstav eller et navn som står for et tall. Tallet kan endre seg.",
    "fart": "Hvor langt noe kommer på en bestemt tid, for eksempel 2 meter per sekund.", "gjennomsnitt": "Summen delt på hvor mange tall det er. Det er det alle får når det deles likt.", "formel": "En regneregel skrevet med bokstaver eller ruter: A = l · b, eller =B2*C2 i et regneark.",
    "likesidet": "En trekant der alle tre sidene er like lange. Da er alle vinklene 60°.", "likebeint": "En trekant der to sider er like lange. Da er to av vinklene også like.", "rettvinklet": "En trekant der én av vinklene er 90°.", "parallell": "To linjer som alltid har samme avstand. De møtes aldri.", "parallellogram": "En firkant der motstående sider er parallelle.",
    "prisme": "En romfigur med to like og parallelle endeflater og rektangler rundt.", "grunnflate": "Flaten vi regner volumet ut fra. I et prisme er det en av de to like endeflatene.", "utbretting": "En flat figur som kan brettes til en romfigur.", "kant": "Linjen der to flater møtes.",
    "symmetri": "Når en figur ser lik ut etter at den er speilet, dreid eller flyttet.", "speilingslinje": "Linjen vi speiler om. Hvert punkt og speilbildet står like langt fra den.", "koordinater": "To tall som sier hvor et punkt er: først bortover, så oppover.", "origo": "Punktet (0, 0), der aksene krysser hverandre.", "rotasjon": "Å dreie en figur rundt et fast punkt.", "forskyving": "Å flytte en figur rett fram uten å snu den. Kalles også parallellforskyving.", "kongruente": "Figurer med akkurat samme form og størrelse.",
    "omkrets": "Hvor langt det er rundt en figur.", "areal": "Hvor stor en flate er. Måles for eksempel i m² eller cm².", "høyde": "Avstanden rett opp fra grunnlinjen, alltid med 90° vinkel.", "grunnlinje": "Siden vi måler høyden ut fra.", "distributive loven": "Regelen som lar oss dele opp et gangestykke: 7 · 13 = 7 · 10 + 7 · 3.",
    "radius": "Avstanden fra sentrum av sirkelen og ut til kanten.", "diameter": "Avstanden tvers over sirkelen gjennom sentrum. Den er to ganger radius.", "sentrum": "Punktet midt i en sirkel. Alle punktene på sirkelen er like langt fra det.", "pi": "Tallet du får når du deler omkretsen av en sirkel på diameteren: 3,14159 … Det skrives π.",
    "volum": "Hvor stor plass noe tar. Måles i dm³, m³ eller liter.", "liter": "Volumet av en terning med side 1 dm. 1 liter = 1 dm³.", "løkke": "En del av et program som gjentas flere ganger.", "vilkår": "Noe som er sant eller usant, og som bestemmer hva programmet gjør.", "funksjon": "En del av et program som har fått et navn, så du kan bruke den om igjen."
  } }, () => rens([

/* ============ 1. LINJALEN: TALL MED KOMMA ============ */
{ navn: "Tall med komma",
  f: banebilde(236, 1, "Linjalen", bane([[60, 92], [580, 92], [580, 150.5], [60, 150.5]]) + [...Array(33)].map((_, i) => L(60 + i * 16.25, 162, 60 + i * 16.25, 162 + (i % 4 ? 7 : 14), { b: i % 4 ? 1.6 : 2.6 }) + (i % 4 ? "" : TX(60 + i * 16.25, 193, i / 4, { s: 15, v: 700 }))).join("") + TX(604, 193, "m", { s: 15 }) + hull(548, 121, 6) + flagg(548, 121, "1") + ball(84, 121, 5) + ball(505, 112, 5, "#ffd23f") + ball(521, 137, 5, "#ff8a5c") + tre(600, 40, .9) + tre(28, 214, .8), "Bane 1, Linjalen, sett ovenfra: en rett bane på 8 meter med en målestokk langs kanten og hullet nær enden"),
  laer: ["Hva hvert siffer etter kommaet er verdt, helt ut til tusendeler", "Finne desimaltall på tallinja, også når strekene ikke er tideler", "Avgjøre hvilket desimaltall som er størst, og forklare hvordan du vet det", "Runde av til hele tall, tideler og hundredeler, og regne overslag"],
  inn: [
`Nøkkelen er rusten og lang som en finger. Den hører til porten på Minigolfen på Furumo, og der har ingen spilt på sju år. Nå har 6. trinn fått låne den. Klarer de å sette banene i stand til sommeren, får de beholde pengene fra billettsalget. De skal gå til leirskolen.

Mathea har med målebånd. Adil har med kalkulator, enda han helst regner i hodet. Hodan har skrivebok, og Levi har niste til alle. De fire er byggekomiteen.

I billettbua henger en plan over anlegget. Levi teller banene på planen. Så går han ut og teller banene i gresset.

– Det er ti på planen, sier han. – Men det er bare ni her ute.

Der den tiende skulle ha vært, er det et jorde med et skilt. På skiltet står det 10. I skuffen under kassa finner Hodan et brettet ark.`,
    { f: arket(), stor: true, t: "Arket i skuffen. Ni tall mangler. Hvem er H. F., og hva er det som står i ramma til høyre?" },
`Gry, som leder Furumo vel, kjenner igjen skriften med en gang.

– Hjørdis Furu, sier hun. – Hun drev banen i over tretti år og var mattelærer om vinteren. Den tiende banen ble aldri bygd. Jeg har aldri fått vite hvorfor. Men én ting sa hun da hun låste porten: «Tallene ligger på banene, for den som regner.»

Det stemmer. Under startmatta på bane 1 ligger det en lapp i en plastpose. Den kommer du til sist i kapitlet.`,
    { gjor: "Lag din egen plan over den tiende banen. Skriv bokstavene A, B, C, D, E, F, G, H og J nedover på et ark, med god plass bak hver. Hver gang du løser en lapp, skriver du inn tallet.\n\nSkriv også ned hva du tror linjene i ramma på arket er. Du får vite det i kapittel 10. Da kan du se om du hadde rett.", navn: "Planen din" }
  ],
  del: [
  { navn: "Tideler, hundredeler og tusendeler", ferd: ["m6-des-plass"], km: "KM13275", antall: 1,
    inn: [
`Bane 1 heter Linjalen. Den er åtte meter lang, helt rett og helt flat. Langs kanten har noen malt streker, akkurat som på en linjal. Mathea måler avstanden fra ballen til hullet og leser av **1,475 m**. Hva betyr egentlig alle de sifrene?

### Del i ti, og del i ti igjen

Tenk på én meter. Del den i ti like deler, og hver del er en **tidel** av en meter. Det er 0,1 m, eller én desimeter. Del tidelen i ti, og du har en **hundredel**, 0,01 m. Det er én centimeter. Del hundredelen i ti, og du får en **tusendel**, 0,001 m. Det er én millimeter.`,
      { f: svg(620, 196, [["1 meter = 1", 0], ["1 tidel = 0,1 (1 dm)", 1], ["1 hundredel = 0,01 (1 cm)", 2], ["1 tusendel = 0,001 (1 mm)", 3]].map(([t, i]) => { const y = 12 + i * 47, w = [400, 40, 4, .8][i]; return R(10, y, 400, 26, "var(--kort)", { w: 1.6 }) + R(10, y, w, 26, ["bla", "rod", "gronn", "#1d1a2f"][i], { w: i > 1 ? 0 : 1.6, k: i > 1 ? "none" : "var(--ink)" }) + (i ? [...Array(9)].map((_, k) => L(50 + k * 40, y, 50 + k * 40, y + (i > 0 ? 7 : 0), { b: 1 })).join("") : "") + TX(424, y + 19, t, { a: "start", s: 16 }); }).join(""), "En meterstang og en tidel, en hundredel og en tusendel av den, tegnet i samme målestokk"), t: "Alle stengene er én meter i samme målestokk. Tusendelen er så smal at den knapt synes." },
`Hver plass etter kommaet er altså en ny runde med å dele i ti. Derfor er plassen til venstre alltid verdt **ti ganger så mye** som plassen til høyre. Det gjelder på begge sider av kommaet: Ti tusendeler blir én hundredel, ti hundredeler blir én tidel, ti tideler blir én hel, og ti hele blir én tier.`,
      { f: plasstabell(["1,475"], { alt: "Plasstabell med tallet 1,475", kol: "TEthu" }), t: "1 ener, 4 tideler, 7 hundredeler og 5 tusendeler. For Mathea: 1 m, 4 dm, 7 cm og 5 mm." },
`Vi kan skrive tallet på **utvidet form**, der hvert siffer får vise hva det er verdt:

1,475 = 1 + 0,4 + 0,07 + 0,005`,
      { regel: "Hvert siffer har en verdi etter **plassen** det står på. Etter kommaet kommer tideler, hundredeler og tusendeler. Hver plass er en tidel av plassen til venstre.", navn: "Plassene etter kommaet" },
`### Samme tall, to måter å si det på

1,475 er 1 hel og 475 tusendeler. Hvorfor kan vi lese alle desimalene som tusendeler? Fordi 4 tideler er 400 tusendeler, og 7 hundredeler er 70 tusendeler. Da blir det 400 + 70 + 5 = 475 tusendeler. Som brøk er det ${bl(1, 475, 1000)}. **Den siste plassen bestemmer nevneren.** 0,07 er ${fr(7, 100)}, og 0,007 er ${fr(7, 1000)}.`,
      { eks: "Hvor mye er 7-tallet verdt i 2,37, i 0,714 og i 5,007?", los: ["I 2,37 står 7 på andre plass etter kommaet: **7 hundredeler**, 0,07.", "I 0,714 står 7 på første plass: **7 tideler**, 0,7.", "I 5,007 står 7 på tredje plass: **7 tusendeler**, 0,007. Nullene holder av de to plassene foran."] },
      { eks: "Levi har skrevet et mål som «3 tideler og 14 hundredeler». Hvilket tall er det?", los: ["Det er ikke plass til 14 på én plass. Men 10 hundredeler er 1 tidel.", "14 hundredeler er derfor 1 tidel og 4 hundredeler.", "Da er det 3 + 1 = 4 tideler og 4 hundredeler: **0,44**.", "Kontroll med penger: 3 tikroner og 14 kronestykker er 44 kroner av 100."] },
`### Nuller som betyr noe, og nuller som ikke gjør det

En null **inne i** tallet holder av en plass. Tar du den bort, rykker sifrene fram og blir verdt mer: 3,05 er ikke 3,5. En null **helt til slutt** etter kommaet sier bare at det ikke er noe der. Derfor er 0,8 = 0,80 = 0,800. Åtte tideler er like mye som åtti hundredeler.`,
      { rad: [{ f: hundre([[80, "gronn"]], { alt: "80 av 100 ruter er farget", maks: 150 }), t: "0,8 = 0,80" }, { f: hundre([[8, "gronn"]], { alt: "8 av 100 ruter er farget", maks: 150 }), t: "0,08" }] },
      { feil: "Adil skriver 5 meter og 6 centimeter som 5,6 m.", rett: "En centimeter er en **hundredel** av en meter, så 6-tallet må stå på andre plass etter kommaet: **5,06 m**. Da må det stå en null på tidelsplassen. 5,6 m er 5 meter og 60 centimeter." },
      { eks: "Skriv 2 m 3 cm 8 mm i meter.", los: ["Meter er enere, så 2 står foran kommaet.", "Det er ingen hele desimeter. Da må det stå 0 på tidelsplassen.", "3 cm er 3 hundredeler, og 8 mm er 8 tusendeler.", "**2,038 m**. Kontroll: Det skal være litt mer enn 2 meter, og det er det."] },
      { tenk: "Finnes det en plass etter tusendelene? Hva ville du kalt den, og hva kunne du målt med den?", svar: "Ja, titusendeler: 0,0001. En titusendel av en meter er en tidel av en millimeter, omtrent så tykt som et ark papir. Slik kan vi fortsette så lenge vi vil." }
    ],
    oppg: [
      O(1, "Skriv tallene med siffer.\na) 4 enere, 2 tideler og 9 hundredeler\nb) 7 tideler og 3 tusendeler\nc) 6 hundredeler", "a) 4,29   b) 0,703   c) 0,06"),
      O(1, "Skriv på utvidet form: 6,318", "6 + 0,3 + 0,01 + 0,008"),
      O(2, "Skriv i meter.\na) 3 m 25 cm\nb) 1 m 4 cm\nc) 90 cm\nd) 6 mm", "a) 3,25 m   b) 1,04 m   c) 0,90 m = 0,9 m   d) 0,006 m"),
      O(2, "Hvilke av tallene er like mye som 0,5?\n0,50   0,05   5,0   0,500   " + fr(5, 10) + "   " + fr(5, 100), `0,50, 0,500 og ${fr(5, 10)}.`),
      O(3, "Hvilket tall er det?\na) 12 tideler\nb) 3 hele og 45 hundredeler\nc) 2 tideler og 17 hundredeler\nd) 250 tusendeler", "a) 1,2   b) 3,45   c) 0,2 + 0,17 = 0,37   d) 0,250 = 0,25"),
      O(3, "Mathea vil veksle sifrene rundt. Hun har kortene 0, 3, 6 og 8 og et komma. Hun skal lage et tall med tre desimaler.\na) Hva er det største hun kan lage?\nb) Hva er det minste?\nc) Lag et tall der 6 er verdt 6 hundredeler.", "a) 8,630   b) 0,368   c) For eksempel 3,068. Alle tall med 6 på andre plass etter kommaet er riktige."),
      O(4, "Finn feilen. Hodan leser 0,125 som «null komma hundre og tjuefem» og sier: «Det er mer enn 0,9, for 125 er mer enn 9.» Hva blander Hodan sammen? Forklar med ruter eller penger.", "Hodan leser desimalene som et helt tall. 125 er tusendeler, og 9 er tideler. 0,9 er 900 tusendeler, så 0,9 er mye mer enn 0,125."),
      O(5, "Et tall har tre desimaler. Summen av alle sifrene er 9. Tidelen er dobbelt så stor som hundredelen, og tusendelen er 0. Tallet er mindre enn 1. Hva er tallet?", "0,630. Sifrene etter kommaet er 6, 3 og 0: 6 er det dobbelte av 3, og 6 + 3 = 9. Tallet er like mye som 0,63.")
    ] },

  { navn: "Desimaltall på tallinja", ferd: ["m6-des-linje"], km: "KM13275", antall: 1,
    inn: [
`Langs Linjalen er det malt fire deler for hver meter. Noen steder er malingen slitt bort. Mathea står ved tredje strek etter 2 og lurer: Er dette 2,3?

### Finn først ut hva en strek er verdt

Strekene på en tallinje kan være verdt hva som helst. Derfor må du alltid finne ut det først. Se på to tall som står skrevet, og tell hvor mange **deler** det er mellom dem.`,
      { eks: "Hvilket tall står prikken på?", f: F.tallinje({ fra: 2, til: 4, steg: .25, vis: 1, merk: [[2.75, "rod", "?"]], b: 520 }), los: ["Fra 2 til 3 er det 1. Stykket er delt i **4** like deler.", "Hver del er 1 : 4 = 0,25.", "Prikken er tre deler etter 2: 2,25, 2,50, **2,75**.", "Kontroll: Tell én del til. Da skal du være på 3, og 2,75 + 0,25 = 3."] },
      { feil: "«Prikken står på tredje strek, så det er 2,3.»", rett: "Tredje strek er bare 0,3 når stykket er delt i **ti**. Her er det delt i fire, så hver del er 0,25. Tell delene før du leser av." },
`### Zoom inn

Hvor er 2,375 på tallinja? Det går ikke an å se på en linje der bare hele tall er merket. Men vi kan forstørre. Mellom 2 og 3 finner vi biten fra 2,3 til 2,4. Den forstørrer vi, og så gjør vi det samme en gang til.`,
      { f: zoomlinjer([[2, 3, .1], [2.3, 2.4, .01], [2.37, 2.38, .001]], { merk: [[0, 2.375, ""], [1, 2.375, ""], [2, 2.375, "2,375"]], alt: "Tre tallinjer. Den første går fra 2 til 3, den neste forstørrer biten fra 2,3 til 2,4, og den siste biten fra 2,37 til 2,38. Prikken står på 2,375." }), t: "Øverst er hver del en tidel. I midten er den en hundredel, og nederst en tusendel. Den røde prikken er samme tall på alle tre." },
`Hvert siffer i tallet forteller altså hvor du skal zoome inn: 2 hele, så tidelen 3, så hundredelen 7, så tusendelen 5. Slik kan vi alltid fortsette. Derfor er det **alltid plass til flere tall** mellom to desimaltall, samme hvor nær hverandre de står.`,
      { eks: "Finn tre tall mellom 0,6 og 0,61.", los: ["Skriv begge med tusendeler: 0,600 og 0,610.", "Nå ser vi at det er plass til 0,601, 0,602 og så videre til 0,609.", "Tre av dem er **0,602**, **0,605** og **0,608**."] },
      { regel: "**Slik leser du av en tallinje:**\n1. Finn to tall som står skrevet, og regn ut hvor langt det er mellom dem.\n2. Tell hvor mange like deler stykket er delt i.\n3. Del avstanden på antall deler. Da vet du hva hver del er verdt.\n4. Tell fra det nærmeste tallet.", navn: "Tallinja" },
      { eks: "Hva viser pila på vekta? Den viser kilo.", f: F.tallinje({ fra: 1.2, til: 1.4, steg: .02, vis: .1, merk: [[1.28, "bla", "?"]], b: 520 }), los: ["Fra 1,2 til 1,3 er det 0,1.", "Stykket er delt i **5** deler. 0,1 : 5 = 0,02.", "Prikken er fire deler etter 1,2: 1,22, 1,24, 1,26, **1,28 kg**."] },
`Et målebånd er en tallinje du kan ta med deg. Der er meteren delt i hundre centimeter, og hver centimeter i ti millimeter. En linjal viser derfor tusendeler av en meter.`,
      { snakk: "- Hvor mange tall finnes det mellom 1 og 2? Hvordan kan du overbevise noen som ikke tror deg?\n- Hvorfor har noen tallinjer streker for hver 0,25 og ikke for hver 0,1? Hvor har du sett det?" }
    ],
    oppg: [
      O(1, "Hvilke tall står bokstavene på?", "A = 4,3   B = 4,7   C = 5,2", { f: F.tallinje({ fra: 4, til: 5.5, steg: .1, vis: .5, merk: [[4.3, "rod", "A"], [4.7, "bla", "B"], [5.2, "gronn", "C"]], b: 520 }) }),
      O(2, "Hvilke tall står bokstavene på? Finn først hva hver del er verdt.", "Hver del er 0,2. A = 6,4   B = 7,2   C = 7,8", { f: F.tallinje({ fra: 6, til: 8, steg: .2, vis: 1, merk: [[6.4, "rod", "A"], [7.2, "bla", "B"], [7.8, "gronn", "C"]], b: 520 }) }),
      O(2, "Tegn en tallinje fra 0 til 1 som er 10 cm lang. Merk av 0,2, 0,55, 0,08 og 0,93 så nøyaktig du kan.", "0,2 er 2 cm fra 0. 0,55 er 5,5 cm, 0,08 er 0,8 cm, og 0,93 er 9,3 cm fra 0."),
      O(3, "Hvilke tall står bokstavene på?", "Hver del er 0,01. A = 0,43   B = 0,47   C = 0,51", { f: F.tallinje({ fra: .4, til: .52, steg: .01, vis: .1, merk: [[.43, "rod", "A"], [.47, "bla", "B"], [.51, "gronn", "C"]], b: 520 }) }),
      O(3, "Skriv et tall som ligger mellom:\na) 3,4 og 3,5\nb) 0,07 og 0,08\nc) 1,999 og 2", "Det finnes mange svar.\na) For eksempel 3,45\nb) For eksempel 0,075\nc) For eksempel 1,9995"),
      O(4, "Hvilket tall ligger **midt mellom**?\na) 1,2 og 1,8\nb) 0,4 og 0,5\nc) 2,3 og 2,36", "a) 1,5   b) 0,45   c) 2,33. Avstanden er 0,06, og halvparten er 0,03."),
      O(4, "Et termometer går fra 36 °C til 38 °C. Det er 10 like deler mellom 36 og 37. Tone leser av fire streker over 36 og sier 36,4 °C. Et annet termometer har bare 5 deler mellom 36 og 37. Hva er fire streker over 36 der?", "Tone har rett om det første. På det andre er hver del 1 : 5 = 0,2, så fire streker er 36,8 °C."),
      O(5, "To spillere tenker på et tall mellom 0 og 1. Adil spør: «Er det større enn 0,5?» Så halverer han stykket hver gang. Hvor mange spørsmål må han stille før stykket er kortere enn 0,1? Skriv opp lengden av stykket etter hvert spørsmål.", "Etter 1 spørsmål: 0,5. Etter 2: 0,25. Etter 3: 0,125. Etter 4: 0,0625. Han trenger 4 spørsmål."),
      O(3, "**Spill for to: Klem tallet.** Den ene skriver et hemmelig tall mellom 0 og 10 med to desimaler. Den andre gjetter. Svar bare «større» eller «mindre». Skriv gjetningene på en tallinje. Bytt roller. Den som brukte færrest gjetninger, vinner.", "Det lønner seg å gjette omtrent midt i stykket som er igjen. Da blir det halvert hver gang.", { bred: true })
    ] }
,
  { navn: "Hvilket tall er størst?", ferd: ["m6-des-sammenlign"], km: "KM13275", antall: 1,
    inn: [
`De har nærmest-hullet-konkurranse på Linjalen. Alle slår én ball hver, og Mathea måler avstanden til hullet i meter. Den som er **nærmest**, vinner.`,
      { tab: [["Spiller", "Avstand til hullet"], ["Mathea", "0,4 m"], ["Adil", "0,38 m"], ["Hodan", "0,405 m"], ["Levi", "0,095 m"]], t: "Hvem har vunnet?" },
`Levi og Hodan har de lengste tallene. Likevel er det Levi som vinner, for ballen hans ligger bare 9,5 cm fra hullet. Med hele tall er det slik at flere siffer betyr større tall: 405 er større enn 38. Etter kommaet virker det ikke slik. Der er det **plassen** som teller, ikke hvor mange siffer det er.

### Metode 1: Plass for plass fra venstre

Begynn med plassen som er verdt mest. Er sifrene like, går du videre til neste plass. Den første plassen der sifrene er **ulike**, avgjør.`,
      { f: plasstabell([["0,4", "rod"], ["0,38", "bla"], ["0,405", "gronn"], ["0,095", "oransje"]], { kol: "Ethu", navn: ["Mathea", "Adil", "Hodan", "Levi"], alt: "Plasstabell med de fire avstandene under hverandre" }), t: "Enerne er like. På tidelsplassen har Levi 0, Adil 3 og de to andre 4. Mellom Mathea og Hodan må vi helt til tusendelene." },
`Hvorfor er det nok å se på den første plassen som er ulik? Fordi alt som står bak, er for lite til å ta igjen forskjellen. 0,38 mangler én tidel på å komme opp til de andre. Alle hundredelene og tusendelene etter en plass blir til sammen aldri en hel tidel. Det største de kan bli, er 0,099.

### Metode 2: Fyll ut med nuller

Nuller helt til slutt endrer ikke tallet. Gi derfor alle tallene like mange desimaler. Da er alle tusendeler, og vi kan sammenligne dem som hele tall:

0,400   0,380   0,405   0,095

400, 380, 405 og 95 tusendeler. Levi vant, så kom Adil, Mathea og Hodan.`,
      { eks: "Sett inn < eller >: 2,47 __ 2,469", los: ["Fyll ut: 2,470 og 2,469.", "470 tusendeler er mer enn 469 tusendeler.", "**2,47 > 2,469**. Den åpne siden peker mot det største tallet."] },
      { eks: "Sett i stigende rekkefølge: 1,2   1,02   1,19   1,201", los: ["Alle har 1 ener. Fyll ut til tre desimaler: 1,200, 1,020, 1,190 og 1,201.", "Tusendelene er 200, 20, 190 og 201.", "I rekkefølge: **1,02 < 1,19 < 1,2 < 1,201**."] },
      { regel: "Sammenlign fra venstre, plass for plass. Den første plassen der sifrene er ulike, avgjør. Eller fyll ut med nuller til tallene har like mange desimaler.", navn: "Størst eller minst?" },
      { feil: "«0,709 er større enn 0,8, for 709 er større enn 8.»", rett: "709 er **tusendeler**, og 8 er **tideler**. Skriv 0,8 som 0,800. Nå ser du at 800 tusendeler er mer enn 709." },
      { feil: "«0,3 er større enn 0,45, for tideler er større enn hundredeler.»", rett: "En tidel er større enn en hundredel, men vi må se på **hvor mange** det er. 0,45 har 4 tideler, og 0,3 har bare 3." },
`### Desimaltall og brøk side om side

Du kan også sammenligne et desimaltall med en brøk. Gjør om brøken til hundredeler først. ${fr(3, 4)} er ${fr(75, 100)} = 0,75. Derfor er 0,8 litt større enn ${fr(3, 4)}.`,
      { rad: [{ f: hundre([[75, "bla"]], { alt: "75 av 100 ruter er farget", maks: 150 }), t: "$\\frac{3}{4}$ = 0,75" }, { f: hundre([[80, "gronn"]], { alt: "80 av 100 ruter er farget", maks: 150 }), t: "0,8 = 0,80" }] }
    ],
    oppg: [
      O(1, "Sett inn <, > eller =.\na) 0,6 __ 0,4\nb) 0,30 __ 0,3\nc) 1,25 __ 1,52\nd) 0,07 __ 0,1", "a) >   b) =   c) <   d) <"),
      O(2, "Sett i stigende rekkefølge (det minste først).\na) 0,5   0,05   0,55   0,505\nb) 3,1   3,09   3,19   3", "a) 0,05   0,5   0,505   0,55\nb) 3   3,09   3,1   3,19"),
      O(2, "I lengdehopp hoppet Hodan 3,08 m, Levi 3,2 m og Adil 3,15 m. Hvem hoppet lengst, og hvem hoppet kortest?", "Levi hoppet lengst (3,20 m). Hodan hoppet kortest (3,08 m)."),
      O(3, "Hvilke siffer kan stå på plassen? Skriv alle.\na) 0,6_ > 0,67\nb) 4,_9 < 4,3\nc) 0,50_ > 0,506", "a) 8 og 9   b) 0, 1 og 2   c) 7, 8 og 9"),
      O(3, `Sett i stigende rekkefølge: 0,7   ${fr(3, 4)}   0,705   ${fr(1, 2)}   0,57`, `${fr(1, 2)}   0,57   0,7   0,705   ${fr(3, 4)}. Som desimaltall: 0,500, 0,570, 0,700, 0,705 og 0,750.`),
      O(4, "I et løp over 60 meter er den som bruker **kortest** tid, best. Tidene er 9,41 s, 9,4 s, 9,389 s og 9,5 s. Hvem fikk gull, sølv og bronse? Hva ville skjedd om klokka bare viste tideler, og resten av sifrene ble kuttet bort?", "Gull: 9,389 s. Sølv: 9,4 s. Bronse: 9,41 s. Med bare tideler ville tidene vært 9,4, 9,4, 9,3 og 9,5. Da hadde 9,41 og 9,4 delt andreplassen."),
      O(4, "Finn feilen. «Jeg fyller ut med nuller: 0,3 blir 0,003. Altså er 0,3 mindre enn 0,045.» Hva er galt?", "Nullene må stå **bak**, ikke foran. 0,3 = 0,300. Når nullene settes foran, flytter 3-tallet seg to plasser og blir tusendeler. 0,300 er større enn 0,045."),
      O(5, "Bruk sifrene 1, 4, 5 og 9 én gang hver i tallene 0,__ og 0,__ (to siffer i hvert tall).\na) Gjør forskjellen mellom tallene så stor som mulig.\nb) Gjør forskjellen så liten som mulig.", "a) 0,95 og 0,14. Forskjellen er 0,81.\nb) 0,51 og 0,49. Forskjellen er 0,02.")
    ] },

  { navn: "Avrunding og overslag", ferd: ["m6-avrunding"], km: "KM13275 KM13276", antall: 1,
    inn: [
`– Hvor lang er banen? roper Gry fra bua. Adil har nettopp målt den til 7,964 meter. – Åtte meter, roper han tilbake.

Han har **avrundet**. Det er å bytte et tall med et enklere tall som ligger nær. Tegnet er ≈, og det leser vi «omtrent lik»: 7,964 ≈ 8.

### Hvem er den nærmeste naboen?

Å runde av er å spørre: Hvilket tall ligger nærmest? Skal svaret ha **én desimal**, er naboene de to tidelene på hver side.`,
      { f: zoomlinjer([[7.9, 8, .01]], { merk: [[0, 7.964, "7,964"]], alt: "Tallinje fra 7,9 til 8 med en prikk på 7,964" }), t: "7,964 ligger mellom 7,9 og 8,0. Midten er 7,95. Prikken er til høyre for midten, så 8,0 er nærmest." },
`Vi slipper å tegne hver gang. Sifferet rett etter plassen vi runder av til, sier om vi er før eller etter midten. Er det 0, 1, 2, 3 eller 4, er vi før midten. Er det 6, 7, 8 eller 9, er vi forbi. Er det 5 og ikke noe mer, står vi akkurat midt på. Da er begge naboene like nær, og folk har blitt enige om å gå **opp**.`,
      { regel: "Se på sifferet rett **etter** plassen du skal runde av til.\n- 0, 1, 2, 3 eller 4: rund **ned**. Sifferet på plassen står.\n- 5, 6, 7, 8 eller 9: rund **opp**. Sifferet på plassen øker med 1.", navn: "Avrundingsregelen" },
      { eks: "Rund av 3,1482 til nærmeste hele tall, til én desimal og til to desimaler.", los: ["Hele tall: Etter kommaet står 1. Vi runder ned: **3**.", "Én desimal: Tidelen er 1. Sifferet etter er 4. Vi runder ned: **3,1**.", "To desimaler: Hundredelen er 4. Sifferet etter er 8. Vi runder opp: **3,15**."] },
      { eks: "Rund av 4,96 til én desimal.", los: ["Tidelen er 9. Sifferet etter er 6, så vi skal opp.", "9 tideler og én til er 10 tideler, altså en ny hel.", "4,96 ≈ **5,0**. Vi skriver nullen for å vise at vi har rundet av til tideler."] },
      { feil: "2,446 til én desimal: «Først 2,45, og så 2,5.»", rett: "Rund av **én** gang, rett fra det opprinnelige tallet. Etter tidelen står 4, så svaret er **2,4**. 2,446 ligger nærmere 2,4 enn 2,5." },
`### Overslag: Kan svaret stemme?

Et **overslag** er et regnestykke med avrundede tall. Du gjør det i hodet, og da vet du omtrent hva svaret skal bli. Det avslører tastefeil og komma på feil sted.`,
      { eks: "Hodan kjøper pensler til 48,50 kr, en malerbakke til 32,90 kr og en rull til 119 kr. Kalkulatoren viser 498,90 kr. Kan det stemme?", los: ["Rund av: 50 + 30 + 120 = 200.", "Svaret skal være omtrent 200 kroner. 498,90 kan ikke stemme.", "Riktig svar er 48,50 + 32,90 + 119 = **200,40 kr**. Hodan hadde slått inn 419 for 119."] },
`Du velger selv hvor grovt du runder av. Runder du det ene tallet litt opp og det andre litt ned, blir overslaget ofte ganske nøyaktig. Runder du alt opp, blir svaret for stort. Det er lurt når du vil være sikker på at du har **nok** penger.

### Når virkeligheten bestemmer

Noen ganger bestemmer ikke regelen. Mathea trenger 4,2 planker. Butikken selger bare hele. Etter regelen er 4,2 ≈ 4, men da mangler det en bit. Hun må kjøpe **5**. Og har du penger til 6,8 is, får du likevel bare 6.`,
      { tenk: "Når må du runde opp uansett? Når må du runde ned uansett? Finn ett eksempel til på hver.", svar: "Opp når noe må rekke: busser til en klassetur, bokser med maling, flasker med vann. Ned når noe må være helt ferdig eller betalt: hvor mange hele planker du får ut av et brett, eller hvor mange billetter du har råd til." }
    ],
    oppg: [
      O(1, "Rund av til nærmeste hele tall.\na) 5,3   b) 8,7   c) 12,5   d) 0,49", "a) 5   b) 9   c) 13   d) 0"),
      O(2, "Rund av til én desimal.\na) 2,34   b) 6,78   c) 0,95   d) 10,04", "a) 2,3   b) 6,8   c) 1,0   d) 10,0"),
      O(2, "Rund av til to desimaler.\na) 1,237   b) 0,455   c) 3,996", "a) 1,24   b) 0,46   c) 4,00"),
      O(3, "Gjør et overslag. Velg så det svaret som kan stemme.\na) 19,8 · 5,1:   10,098   100,98   1009,8\nb) 61,2 : 2,9:   2,11   21,1   211", "a) 20 · 5 = 100, altså 100,98.\nb) 60 : 3 = 20, altså 21,1."),
      O(3, "Hvor mange?\na) 27 elever skal kjøre i biler med plass til 4 elever i hver. Hvor mange biler trengs?\nb) En planke er 4,8 m. Hvor mange biter på 0,9 m kan du sage av den?", "a) 27 : 4 = 6,75, og da trengs det 7 biler.\nb) 5 biter er 4,5 m, og 6 biter er 5,4 m. Det blir 5 biter."),
      O(4, "Et tall med to desimaler er rundet av til 3,6.\na) Hva er det minste tallet kan ha vært?\nb) Hva er det største?", "a) 3,55   b) 3,64"),
      O(4, "Levi har 200 kr og vil kjøpe tre ting til 64,90 kr, 58,50 kr og 71,90 kr. Han runder ned alle: 60 + 50 + 70 = 180. «Det går bra!» Hvorfor er overslaget hans dårlig valgt, og har han nok?", "Når han må være sikker på å ha nok, bør han runde opp: 65 + 60 + 72 = 197. Da vet han at det går. Nøyaktig sum er 195,30 kr, så han har nok. Men å runde ned kunne lurt ham."),
      O(5, "Kontoret skriver «8 km til Furumo». På et annet skilt står det «8,0 km». Hva kan avstanden være i hvert av tilfellene? Hvorfor er det forskjell på 8 og 8,0 når noe er målt?", "8 km er rundet av til hele kilometer. Avstanden er fra 7,5 km og opp til 8,5 km. 8,0 km er rundet av til tideler. Da er den fra 7,95 km og opp til 8,05 km. Nullen viser at det er målt mer nøyaktig, selv om tallene 8 og 8,0 er like store.")
    ] }
  ,
  { navn: "Siste slag: Skriv tallene på samme form", ferd: [], km: "KM13275",
    inn: [
`Hver bane slutter med et siste slag. Der får du en **arbeidsmåte** som hjelper når en oppgave ser vanskelig ut, noen blandede oppgaver og lappen fra Hjørdis.

Den første arbeidsmåten er enkel: **Får du tall på ulike former, gjør dem like først.** Det kan være meter og centimeter, brøk og desimaltall, eller tall med ulikt antall desimaler. Så lenge de er ulike, må du tenke på to ting samtidig. Når de er like, kan du bare se.`,
      { eks: "Fire planker ligger bak bua. De er merket 1,2 m, 118 cm, " + bl(1, 1, 4) + " m og 1 m 19 cm. Hvilken er lengst, og passer noen av dem i en åpning på 1,195 m?", los: ["Skriv alle i meter med desimaler: 1,2 m, 1,18 m, 1,25 m og 1,19 m.", "Fyll ut til tre desimaler, for åpningen har tre: 1,200, 1,180, 1,250 og 1,190.", "Lengst er 1,250, altså planken på " + bl(1, 1, 4) + " m.", "Åpningen er 1,195 m. Planker som er kortere enn det, får plass: **118 cm** og **1 m 19 cm**.", "Kontroll i centimeter: 120, 118, 125 og 119, og åpningen er 119,5. Det stemmer."] },
`Se at vi kontrollerte med en **annen enhet**. Får du samme svar på to måter, kan du stole på det. Å bare lese over den første utregningen er mye svakere, for da gjør vi gjerne samme feil en gang til.

Nå er du klar for den første lappen. Den lå under startmatta, og blekket er nesten borte.`,
      LAPP("A", "Under startmatta på bane 1, Linjalen", "A er bredden på gangen i Sneglehuset, målt i meter.\n\nA har bare én desimal.\n\nA er større enn 0,709 og mindre enn 0,9.\n\nSkriver du A med to desimaler, blir gangen likevel ikke bredere."),
      { tenk: "Finn A, og skriv tallet på planen din. Hvor mange centimeter er det?", svar: "**A = 0,8 m**, altså 80 cm. Tall med én desimal er 0,7, 0,8 og 0,9. 0,7 er for lite, for 0,700 er mindre enn 0,709. Og 0,9 er ikke mindre enn 0,9. Skrevet med to desimaler er tallet 0,80, og det er like mye." }
    ],
    oppg: [
      O(1, "Skriv i meter, og sett i rekkefølge fra kortest til lengst: 65 cm, 0,7 m, 6 dm, 645 mm.", "6 dm = 0,6 m, 645 mm = 0,645 m, 65 cm = 0,65 m, 0,7 m."),
      O(2, "Hva er riktig avrundet til nærmeste tidel? Rett det som er galt.\na) 3,86 ≈ 3,8\nb) 0,72 ≈ 0,7\nc) 9,97 ≈ 9,10", "a) Galt: 3,9. b) Riktig. c) Galt: 10,0."),
      O(3, "Adil leser av fire målinger av samme bane: 7,96 m, 7,964 m, 7,9 m og 8 m. Kan alle være riktige? Forklar.", "Ja. De kan være samme måling, rundet av ulikt. 7,964 er målt i millimeter. Til hundredeler blir det 7,96, og til hele meter 8. Men 7,9 er ikke riktig avrundet til tideler. Det skal være 8,0. Den som skrev 7,9, har kuttet bort siffer i stedet for å runde av."),
      O(4, "Tegn en tallinje fra 0,7 til 0,9 med passe streker. Merk av alle tallene med **to** desimaler som er større enn 0,709 og mindre enn 0,75. Hvor mange er det?", "0,71, 0,72, 0,73 og 0,74. Det er 4 tall."),
      O(5, "Lag din egen lapp. Tenk på et tall med høyst to desimaler. Skriv tre hint, der hvert hint alene passer til mange tall, men alle tre til sammen bare passer til ett. La noen andre løse den.", "Svaret er ditt eget. Kontroller ved å skrive opp alle tallene som passer til de to første hintene. Da ser du om det siste hintet bare lar ett stå igjen.")
    ] }
  ],
  sam: ["Etter kommaet kommer **tideler**, **hundredeler** og **tusendeler**. Hver plass er en tidel av plassen til venstre.", "Nuller helt til slutt etter kommaet endrer ikke tallet: 0,8 = 0,80 = 0,800. Nuller inne i tallet må stå.", "På en tallinje finner du først ut hva hver del er verdt. Mellom to desimaltall er det alltid plass til flere.", "Sammenlign fra venstre, plass for plass, eller fyll ut med nuller.", "Rund av ved å se på sifferet rett etter: 0 til 4 ned, 5 til 9 opp. Et overslag viser om svaret kan stemme."] }
]));
}
