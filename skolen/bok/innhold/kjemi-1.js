/* Kjemi 1 (VG2): «Flaska fra Skarbekken». Den røde tråden er en halvliter vann fra de gamle gruvene i Folldal, og to spørsmål: Hvorfor er elva nesten uten fisk når det er hundre ganger mindre kobber i den enn i lovlig drikkevann? Og hvorfor blir flaska surere av å stå?
   Ekte: Folldal, gruvene, elva, målestasjonene, tallene fra St2 (også kalt F1) og Folla, kravene, planene og årstallene. Funnet på (og sagt i «Slik bruker du boka»): flaska, klassen (Oda, Yonas, Birk og læreren Reidun), labjournalen og målingene i den. De er laget slik at de passer med de ekte tallene.
   St2, middelverdier (Helhetlig tiltaksplan, DMF 4.1.2022, vedlegg A): pH 2,5 | Fe 961, Al 200, Cu 68, Zn 48, Cd ca. 0,2, sulfat 4418 mg/L | 130 800 m³/år | 2016–2019: 8,9 t Cu, 6,2 t Zn, 130 t Fe, 578 t sulfat i året.
   Folla: 2025 Cu 1,32 µg/L oppstrøms (F5) og 17,8 nedstrøms (F3) (Prop. 1 S 2026–2027 NFD) | krav fra februar 2024: Cu 7,8 og Zn 11 µg/L innen 1.6.2028 | drikkevann: Cu 2,0 mg/L (drikkevannsforskriften).
   Kilder ellers: Planprogram for renseanlegg (Multiconsult for DMF, 9.2.2026), handlingsplan gruveforurensning (Folldal kommune 2021), DMFs årsrapporter 2024 og 2025, SNL (26.7.2026), SSB, Lovdata. Kjemiske data: vanlige tabellverdier, de samme som i portalen.
   Svarene på de to spørsmålene kommer i kapittel 9 og 12. De skal ikke røpes i kapittelnavn, ordliste, baksidetekst eller figurer før det. Tegnesakene deles gjennom BOKER["kjemi-1"].v. Ett kapittel per fil. */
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
/* ---------- Diagram: { x: [fra, til, steg], y: […], xn, yn, serier: [{ p, f, navn, sted, punkt, linje, glatt, stiplet, feil }], b, h, soner: [[x0, x1, farge, navn]], xt } ---------- */
const diagram = o => {
  const b = o.b || 460, h = o.h || 290, L = o.L || 62, T0 = 32, X1 = b - 16, Y1 = h - 48, [xa, xb, xs] = o.x, [ya, yb, ys] = o.y, X = v => L + (v - xa) / (xb - xa) * (X1 - L), Y = v => o.ned ? T0 + (v - ya) / (yb - ya) * (Y1 - T0) : Y1 - (v - ya) / (yb - ya) * (Y1 - T0); let u = "";
  for (const [a, c, f, n] of o.soner || []) u += `<rect x="${rd(X(a))}" y="${T0}" width="${rd(X(c) - X(a))}" height="${Y1 - T0}" fill="${f}" opacity=".35"/>` + (n ? TX((X(a) + X(c)) / 2, T0 + 17, n, { s: 15 }) : "");
  for (let v = ya; v <= yb + 1e-9; v += ys) u += strek(`M${L} ${rd(Y(v))}H${X1}`, S, 1, 'opacity=".2"') + TX(L - 8, Y(v) + 5, tall(Math.round(v * 1000) / 1000), { s: 15, a: "end", v: 500 });
  for (let v = xa; v <= xb + 1e-9; v += xs) u += strek(`M${rd(X(v))} ${Y1}v6`, S, 1.6) + TX(X(v), Y1 + 22, o.xt ? o.xt(v) : tall(Math.round(v * 1000) / 1000), { s: 15, v: 500 });
  const glatt = p => p.map(([x, y], i) => { if (!i) return `M${rd(X(x))} ${rd(Y(y))}`; const q = p[i - 1], e = p[i - 2] || q, n = p[i + 1] || p[i]; return `C${rd(X(q[0] + (x - e[0]) / 6))} ${rd(Y(q[1] + (y - e[1]) / 6))} ${rd(X(x - (n[0] - q[0]) / 6))} ${rd(Y(y - (n[1] - q[1]) / 6))} ${rd(X(x))} ${rd(Y(y))}`; }).join("");
  for (const s of o.serier) { const f = s.f || BLA; if (s.linje !== false) u += strek(s.glatt === false ? "M" + s.p.map(([x, y]) => `${rd(X(x))} ${rd(Y(y))}`).join("L") : glatt(s.p), f, 3, s.stiplet ? 'stroke-dasharray="7 7"' : ""); if (s.feil) u += s.p.map(([x, y]) => strek(`M${rd(X(x))} ${rd(Y(y - s.feil))}V${rd(Y(y + s.feil))}M${rd(X(x) - 6)} ${rd(Y(y - s.feil))}h12M${rd(X(x) - 6)} ${rd(Y(y + s.feil))}h12`, S, 1.8)).join(""); if (s.punkt !== false) u += s.p.map(([x, y]) => C(X(x), Y(y), 5, f, 1.8)).join(""); if (s.navn) u += TX(X(s.sted[0]), Y(s.sted[1]), s.navn, { s: 16, f, halo: "#fff", a: s.a || "middle" }); }
  return fig(b, h, R(L, T0, X1 - L, Y1 - T0, "#fff", 0, 0) + u + (o.ekstra ? o.ekstra(X, Y) : "") + strek(`M${L} ${T0 - 6}V${Y1}H${X1 + 4}`, S, 2.2) + TX(4, 17, o.yn, { s: 15.5, a: "start" }) + TX(X1, h - 5, o.xn, { s: 15.5, a: "end" }), o.alt, o.maks || b);
};
const soylediagram = (l, o) => { const b = o.b || 560, h = o.h || 270, m = Math.max(...l.map(x => x[1])), B = (b - 60) / l.length, Y = v => h - 50 - v / m * (h - 96); return fig(b, h, l.map(([n, v, f], i) => R(44 + i * B + 3, Y(v), B - 6, h - 50 - Y(v), f || "#7fa9d4", 2, 1.6) + TX(44 + i * B + B / 2, h - 28, n, { s: 16, v: 500 }) + (v > 0 ? TX(44 + i * B + B / 2, Y(v) - 7, tall(v), { s: 15.5, v: 500 }) : "")).join("") + strek(`M44 ${h - 50}H${b - 10}`, S, 2.2) + TX(b - 10, h - 5, o.xn, { s: 16, a: "end" }) + TX(4, 17, o.yn, { s: 16, a: "start" }), o.alt, o.maks || b); };
const blande = (a, b, t) => "#" + [0, 2, 4].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const HAV = "#c3dce8", MORK = "#22272e", RUST = "#b5562b", RUSTLYS = "#e0a071", VANN = "#dcebf3", CUBLA = "#5aa5d6", LYSGUL = "#fdf0c8", LYSBLA = "#dbe8f5", LYSGRONN = "#dcead4", LYSROD = "#f6dccb", LYSLILLA = "#e3dcf0", LYSGRA = "#e4e8ec";
/* ---------- Flaska: foten står i (x, y), 300 høy ---------- */
let flnr = 0;
const flaske = (x, y, s, o = {}) => { const id = "fl" + ++flnr, topp = -300 + (o.niva ?? 62), b = o.bunn || 0, kr = "M-17 -246C-17 -226 -55 -220 -55 -190V-14Q-55 0 -41 0H41Q55 0 55 -14V-190C55 -220 17 -226 17 -246Z";
  return G(x, y, s, `<clipPath id="${id}"><path d="${kr}"/></clipPath>` + P(kr, o.glass || "#f7fbfd", 0) + `<g clip-path="url(#${id})"><rect x="-60" y="${topp}" width="120" height="${-topp}" fill="${o.vann || VANN}"/>${o.skjar ? `<rect x="-60" y="${topp}" width="120" height="${-topp}" fill="${o.skjar}" opacity="${o.tett ?? .35}"/>` : ""}${b ? `<path d="M-60 0V${-b}Q-30 ${-b - 9} -4 ${-b - 2}T60 ${-b - 4}V0Z" fill="${RUST}"/><path d="M-60 ${-b + 2}Q-30 ${-b - 7} -4 ${-b}T60 ${-b - 2}" fill="none" stroke="${RUSTLYS}" stroke-width="4"/>` : ""}</g>` + P(kr, "none", 3.2, o.kant || S) + `<path d="M-60 ${topp}H60" stroke="${o.kant || S}" stroke-width="2" clip-path="url(#${id})"/>` + R(-24, -286, 48, 34, o.kork || BLA, 5, 3, o.kant || S) + seri(5, i => strek(`M${-16 + i * 8} -280v22`, o.kant || S, 1.4, 'opacity=".5"')) + strek("M-43 -186V-40", "#fff", 7, 'opacity=".65"') + (o.etikett === false ? "" : R(-38, -166, 82, 92, "#fbf6e8", 3, 2, o.kant || S) + (o.etikett ? TX(3, -166 + 52 - (String(o.etikett).split("\n").length - 1) * 11, o.etikett, { s: 20, f: MORK }) : seri(4, i => strek(`M-28 ${-146 + i * 18}h${[62, 50, 58, 34][i]}`, "#8d8a80", 3))))); };
/* ---------- Etiketten: fylles ut én linje per kapittel ---------- */
const LINJER = [["grunnstoffer", "Fe, Al, Cu, Zn, S og litt Cd"], ["partikler", "ioner med vann rundt seg"], ["navn", "jern(II)-, kobber(II)-, sink-\nog aluminiumsulfat"], ["stoffmengde", "17 mmol jern i hver liter"], ["usikkerhet", "10,00 mL veier 10,03 ± 0,01 g"], ["innhold", "68 mg kobber per liter,\n68 ppm"], ["varme", "bergarten varmer seg selv"], ["fart", "sakte uten luft, fort med\nluft og bakterier"], ["pH", "2,5 i august, 2,3 i februar"], ["må ha", "65 mmol OH⁻ per liter"]];
const etikett = (n, o = {}) => { let y = 58; const u = LINJER.map(([a, b], i) => { const l = b.split("\n").length, h = i < n && l > 1 ? 58 : 38, Y = y; y += h; return TX(164, Y + 25, a, { s: 18, a: "end", v: 500, f: "#5d5a50" }) + strek(`M176 ${Y + h - 5}H540`, "#b9b3a2", 1.4, i < n ? "" : 'stroke-dasharray="2 6"') + (i < n ? TX(184, Y + 25, b, { s: 19, a: "start", f: i === n - 1 ? RUST : MORK }) : ""); }).join(""); return fig(560, y + 14, R(2, 2, 556, y + 10, "#fbf6e8", 6, 2.6) + TX(280, 34, "SKARBEKKEN · FOLLDAL · 0,5 L", { s: 20, f: MORK }) + strek("M20 48H540", MORK, 2) + u, "Etiketten på flaska. " + LINJER.slice(0, n).map(([a, b]) => a + ": " + b.replace(/\n/g, " ")).join(". ") + (n < LINJER.length ? ". Resten av linjene er tomme" : ""), 520); };
/* ---------- Partikler ---------- */
const ion = (x, y, r, t, f, o = {}) => C(x, y, r, f, 2) + TX(x, y + (o.s || r * .78) * .35, t, { s: o.s || r * .78, f: o.tf || MORK });
const vannmol = (x, y, s = 1, v = 0) => G(x, y, s, C(-10, 9, 6.5, "#fff", 1.5) + C(10, 9, 6.5, "#fff", 1.5) + C(0, 0, 10.5, "#e4523b", 1.6), v);
// vannmolekyler i ring rundt et ion: pluss = oksygenet peker inn
const kappe = (x, y, r, n, pluss = true, s = 1, start = 0) => seri(n, i => { const a = start + i / n * 2 * Math.PI; return vannmol(x + r * Math.cos(a), y + r * Math.sin(a), s, a * 180 / Math.PI + (pluss ? -90 : 90)); });
const beger = (x, y, b, h, f, niva = .7, o = {}) => { const t = y - h * niva; return (niva ? P(`M${x - b / 2 + 2} ${rd(t)}H${x + b / 2 - 2}V${y - 6}Q${x + b / 2 - 2} ${y - 2} ${x + b / 2 - 7} ${y - 2}H${x - b / 2 + 7}Q${x - b / 2 + 2} ${y - 2} ${x - b / 2 + 2} ${y - 6}Z`, f, 0) + strek(`M${x - b / 2 + 2} ${rd(t)}H${x + b / 2 - 2}`, S, 1.4) : "") + (o.inni || "") + strek(`M${x - b / 2 - 5} ${y - h}L${x - b / 2} ${y - h + 6}V${y - 6}Q${x - b / 2} ${y} ${x - b / 2 + 6} ${y}H${x + b / 2 - 6}Q${x + b / 2} ${y} ${x + b / 2} ${y - 6}V${y - h}`, S, 2.6); };
/* ---------- De tre nivåene: det vi ser, partiklene, symbolene ---------- */
const trippel = (a, b, c, alt, o = {}) => { const h = o.h || 236, k = (x, n, i, f) => R(x, 30, 204, h - 32, f, 8, 2) + TX(x + 102, 20, n, { s: 18 }) + `<g transform="translate(${x} 30)">${i}</g>`; return fig(640, h, k(1, "det vi ser", a, "#fff") + k(218, "partiklene", b, "#f3f8fb") + k(435, "symbolene", c, "#fffaf0"), alt, 620); };
const sym = (l, o = {}) => l.map((t, i) => TX(102, (o.y || 70) + i * (o.d || 34), t, { s: o.s || 20, f: o.f || MORK })).join("");
/* ---------- Folla, sett som et rør fra vest til øst ---------- */
const elvekart = (o = {}) => { const id = "ek" + ++flnr, u = P("M-6 96C70 84 120 112 200 104S330 92 420 108S560 104 650 116V158C560 146 500 152 420 148S290 134 200 146S70 128 -6 138Z", "#8fc0da", 0), st = (x, y, n, t, f, dx = 0) => C(x, y, 9, f, 2.4) + strek(`M${x} ${y + 10}V200`, S, 1.6) + TX(x + dx, 220, n, { s: 18 }) + (t ? TX(x + dx, 243, t, { s: 17, v: 500 }) : "");
  return fig(640, o.h || 292, `<clipPath id="${id}"><rect width="640" height="${(o.h || 292) - 2}" rx="8"/></clipPath><g clip-path="url(#${id})">` + R(0, 0, 640, 292, "#eef1e4", 0, 0) + P("M-10 0H650V26C540 52 480 30 400 46S230 30 150 52S50 40 -10 56Z", "#d3dcc0", 0) + u + `<path d="M206 40C214 62 200 78 212 104L222 146C300 134 380 150 440 148S560 146 650 158V136C560 128 500 134 420 130S300 116 226 124L220 100C210 80 224 60 216 40Z" fill="${RUST}" opacity=".5"/>` + P("M214 0C206 16 220 30 210 42S214 76 214 106", "none", 9, RUST) + strek("M452 250C470 214 452 180 470 146", "#8fc0da", 17) + R(168, 8, 34, 22, "#a63d2f", 1, 1.8) + P("M164 9L185 -4L206 9Z", "#5a4a42", 1.8) + "</g>" + TX(232, 30, "gruvene", { s: 18, a: "start" }) + TX(232, 76, "Skarbekken", { s: 18, a: "start", f: RUST, halo: "#e3e8d3" }) + pil(560, 132, 612, 137, "#1f5f8a", 3.4) + TX(8, 122, "Folla", { s: 19, a: "start", f: "#1f5f8a", v: 700 }) + TX(482, 196, "Grimsa", { s: 18, a: "start", f: "#1f5f8a", halo: "#eef1e4" })
    + st(122, 118, "F5", o.t?.[0], "#5aa36f") + st(296, 126, "F3", o.t?.[1], "#d9584a") + st(396, 130, "F7", o.t?.[2], "#d9584a") + st(560, 128, "F4", o.t?.[3], "#e3b341") + (o.under || TX(122, 266, "oppstrøms", { s: 17, v: 500 }) + TX(296, 266, "3 km", { s: 17, v: 500 }) + TX(396, 266, "10 km", { s: 17, v: 500 }) + TX(560, 266, "15 km", { s: 17, v: 500 })), o.alt || "Forenklet kart over elva Folla, som renner mot høyre. Skarbekken kommer rusten ned fra gruvene og ut i elva. Målestasjonen F5 ligger oppstrøms. F3 ligger omtrent tre kilometer nedenfor, F7 ti kilometer og F4 femten kilometer nedenfor, etter at sideelva Grimsa har kommet til", 620); };
/* ---------- Gruvetårnet og husene på Verket ---------- */
const gruve = (x, y, s, o = {}) => { const v = o.v || "#a63d2f", t = o.t || "#4a3f3a", k = o.k || "#2f2723"; return G(x, y, s, P("M-150 0V-52L-108 -78L-66 -52V0Z", v, 2.4, k) + P("M-158 -50L-108 -84L-58 -50L-66 -44L-108 -72L-150 -44Z", t, 2, k) + P("M-70 -8L38 -150L64 -132L-30 0H-70Z", blande(v.slice(1), "000000", .16), 2.4, k) + P("M-76 -14L36 -162L46 -154L-66 -6Z", t, 1.6, k) + P("M24 0V-176L62 -206L100 -176V0Z", v, 2.4, k) + P("M14 -172L62 -212L110 -172L102 -164L62 -198L22 -164Z", t, 2, k) + P("M100 0V-86L142 -110L184 -86V0Z", blande(v.slice(1), "ffffff", .12), 2.4, k) + P("M94 -82L142 -114L192 -82L184 -76L142 -102L100 -76Z", t, 2, k) + [[-128, -40], [-98, -40], [44, -150], [44, -112], [44, -74], [120, -64], [152, -64], [120, -32], [152, -32]].map(([a, b]) => R(a, b, 14, 18, "#f7f1de", 1, 1.6, k)).join("") + R(50, -34, 24, 34, "#3b2f2a", 1, 1.6, k)); };
/* ---------- Skarbekken om høsten (åpningen av boka) ---------- */
const landskap = (o = {}) => { const id = "ls" + ++flnr, r = terning(31); let u = `<clipPath id="${id}"><rect width="640" height="330" rx="6"/></clipPath><g clip-path="url(#${id})">` + R(0, 0, 640, 330, "#cfe3ee", 0, 0) + C(560, 48, 18, "#fff4cf", 0);
  u += P("M-10 150L60 92L104 118L176 58L236 104L300 66L372 122L430 88L500 128L560 100L650 146V240H-10Z", "#8b9bab", 0) + P("M176 58L236 104L220 112L196 96L180 108L158 88L140 98ZM300 66L372 122L340 116L318 100L300 112L276 92ZM60 92L104 118L84 118L62 108L44 118L36 112Z", "#f4f8fa", 0);
  u += P("M-10 172C120 136 260 150 400 164S600 150 650 164V260H-10Z", "#c08a45", 0) + P("M-10 206C140 176 300 190 440 200S600 190 650 196V270H-10Z", "#a9783a", 0) + seri(34, () => { const x = r() * 640, y = 176 + r() * 40; return P(`M${rd(x)} ${rd(y)}l-6 0l6 -20l6 20Z`, r() > .5 ? "#6d7a42" : "#d9a441", 0); }) + gruve(330, 206, .62) + P("M196 222C240 190 300 192 356 204S520 190 560 224Z", "#8f7259", 0, S, 'opacity=".55"');
  u += P("M-10 262C120 246 260 252 420 258S600 250 650 254V340H-10Z", "#6aa3c0", 0) + strek("M30 286h70M150 306h90M470 284h80M540 312h60", "#a9d0e2", 2.6) + P("M392 206C380 220 402 230 388 244S372 262 380 272L430 286C520 296 590 290 650 300V268C590 262 520 266 440 262C420 258 412 250 418 238S410 218 408 206Z", RUST, 0, S, 'opacity=".78"') + strek("M398 210C388 224 408 234 396 248S388 262 400 270", "#d98a57", 3) + P("M-10 322C100 300 220 318 330 314S560 322 650 312V340H-10Z", "#7c6a3c", 0) + seri(22, i => strek(`M${rd(r() * 640)} 324l${i % 2 ? 3 : -3} -14`, "#a98d4a", 2));
  return fig(640, 330, u + (o.over || "") + "</g>", "Høst i en fjelldal. På skråningen ligger røde gruvebygninger med et høyt tårn. En rustrød bekk kommer ned fra dem og renner ut i en blå elv, der den rustne fargen følger bredden nedover", 640); };
/* ---------- Forsiden: flaska foran dalen ---------- */
const forside = () => { const r = terning(12), id = "k1f"; let u = `<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#20334f"/><stop offset=".6" stop-color="#6d8fa8"/><stop offset="1" stop-color="#e9c79a"/></linearGradient><linearGradient id="${id}e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5f93ad"/><stop offset="1" stop-color="#1e4a66"/></linearGradient><linearGradient id="${id}b" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d98a57"/><stop offset="1" stop-color="#8f3d1c"/></linearGradient><clipPath id="${id}c"><rect width="1000" height="850" rx="10"/></clipPath></defs><g clip-path="url(#${id}c)">` + R(0, 0, 1000, 850, `url(#${id}h)`, 0, 0);
  u += seri(60, () => C(r() * 1000, r() * 170, .8 + r() * 1.6, "#fff", 0, S, `opacity="${rd(.3 + r() * .5)}"`));
  u += P("M-10 372L90 268L150 312L262 178L340 262L432 196L540 306L640 236L740 318L840 250L1010 356V520H-10Z", "#54708a", 0) + P("M262 178L340 262L312 270L280 236L252 262L222 232L196 258ZM432 196L540 306L486 288L452 250L424 272L396 236ZM640 236L740 318L700 312L660 276L632 292L604 268ZM840 250L920 298L890 304L850 280L822 296L798 288ZM90 268L150 312L118 314L92 296L64 312L50 310Z", "#f1f5f8", 0);
  u += P("M-10 420C200 350 420 372 620 388S900 360 1010 382V600H-10Z", "#a8702f", 0) + P("M-10 476C180 424 420 440 640 456S900 440 1010 448V620H-10Z", "#8b5a27", 0);
  u += seri(90, () => { const x = r() * 1000, y = 404 + r() * 80; return P(`M${rd(x)} ${rd(y)}l-9 0l9 -34l9 34Z`, r() > .45 ? "#4d5c33" : "#d99a33", 0); }) + gruve(300, 476, 1.24);
  u += P("M-10 560C200 532 420 546 620 552S880 538 1010 546V850H-10Z", `url(#${id}e)`, 0) + seri(24, () => { const x = r() * 960, y = 580 + r() * 190; return strek(`M${rd(x)} ${rd(y)}h${rd(30 + r() * 80)}`, "#a9d0e2", 2.6, `opacity="${rd(.2 + r() * .4)}"`); });
  u += P("M372 476C350 506 396 520 372 548S330 590 352 616C420 660 560 640 700 690S900 760 1010 770V640C880 640 780 600 640 588C520 580 440 580 424 560S440 520 420 500S404 486 402 476Z", `url(#${id}b)`, 0, S, 'opacity=".9"') + strek("M384 482C368 508 408 522 388 550S360 588 380 606", "#f0b98c", 5);
  u += P("M-10 800C160 760 380 790 560 782S860 800 1010 776V860H-10Z", "#2f3a24", 0) + seri(60, i => strek(`M${rd(r() * 1000)} 812l${i % 2 ? 6 : -6} -34`, i % 3 ? "#6d7a42" : "#c79a45", 3.4));
  u += E(712, 806, 150, 20, "#141c12", 0, S, 'opacity=".45"') + flaske(712, 806, 2.12, { kant: "#16202c", vann: "#cfe6f2", bunn: 34, niva: 74, kork: "#2d6db3", glass: "#e9f4f9", etikett: "?" });
  return fig(1000, 850, u + "</g>", "En halvliters flaske med klart vann og et rustrødt lag på bunnen står i gresset ved en elv. Bak den kommer en rustrød bekk ned fra gamle, røde gruvebygninger med et høyt tårn, og fjellene har snø", 1000); };
/* ---------- Kapittel 1: figurer ---------- */
const BLOKK = { s: "#ffd9a8", p: "#bfe3c6", d: "#c9d3ff", f: "#f6c4d2" }, blokk = g => !g.gruppe ? "f" : g.gruppe < 3 || g.sym === "He" ? "s" : g.gruppe > 12 ? "p" : "d";
const fylling = () => { const rad = [["1s"], ["2s", "2p"], ["3s", "3p", "3d"], ["4s", "4p", "4d", "4f"], ["5s", "5p", "5d", "5f"], ["6s", "6p", "6d"]], X = j => 170 + j * 100, Y = i => 52 + i * 52, fy = ["1s", "2s", "2p", "3s", "3p", "4s", "3d", "4p", "5s"]; let u = "";
  // pilene går nedover mot venstre: n + l er lik langs hver pil
  for (let k = 0; k < 6; k++) { const a = Math.floor(k / 2), i0 = k - a, x1 = X(a) + 44, y1 = Y(i0) - 23, x2 = X(0) - 44, y2 = y1 + (a + .88) * 52; u += pil(x1, y1, x2, y2 - 0, ROD, 2.6); }
  rad.forEach((l, i) => { u += TX(100, Y(i) + 6, "skall " + (i + 1), { s: 18, v: 500, a: "end" }); l.forEach((o, j) => { u += R(X(j) - 27, Y(i) - 18, 54, 36, BLOKK[o[1]], 8, 1.8) + TX(X(j), Y(i) + 7, o, { s: 20, f: MORK }); }); });
  return fig(560, 338, u + TX(556, 300, "følg pilene", { s: 18, a: "end", f: ROD }) + TX(556, 324, "ovenfra og ned", { s: 18, a: "end", f: ROD }), "Underskallene skrevet i rader, ett skall i hver rad: 1s, så 2s 2p, 3s 3p 3d og så videre. Skrå, røde piler viser rekkefølgen de fylles i: 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p, 5s", 500); };
const skjerming = () => { const at = (x, sym, Z, ytre, n) => { let u = C(x, 128, 92, "none", 2, GRA) + C(x, 128, 58, "#eaf0f5", 2, GRA) + C(x, 128, 24, "#f3b9a6", 2.4) + TX(x, 134, Z + "+", { s: 19, f: MORK }) + seri(ytre, i => { const a = -Math.PI / 2 + i / ytre * 2 * Math.PI; return C(x + 92 * Math.cos(a), 128 + 92 * Math.sin(a), 7.5, "#6fa3d8", 1.8); }); return u + TX(x, 174, "10 e⁻", { s: 17, v: 500, f: "#49545f" }) + TX(x, 252, sym, { s: 20 }) + TX(x, 278, n, { s: 18, v: 500, f: ROD }); };
  return fig(600, 288, at(150, "natrium", 11, 1, "11 − 10 = omtrent 1+") + at(450, "klor", 17, 7, "17 − 10 = omtrent 7+"), "Natrium og klor med like mange skall. Begge har ti indre elektroner som skjermer for kjernen. I natrium merker det ytterste elektronet omtrent én positiv ladning, i klor merker de ytterste omtrent sju", 560); };
const trappealu = () => { const v = [578, 1817, 2745, 11577, 14842], n = ["1.", "2.", "3.", "4.", "5."], Y = q => 250 - q / 15000 * 210; return fig(540, 306, [0, 5000, 10000, 15000].map(q => strek(`M76 ${rd(Y(q))}H530`, S, 1, 'opacity=".2"') + TX(68, Y(q) + 6, tall(q), { s: 16, v: 500, a: "end" })).join("") + v.map((q, i) => R(96 + i * 88, Y(q), 60, 250 - Y(q), i < 3 ? "#7fa9d4" : "#e0a071", 2, 1.8) + TX(126 + i * 88, Y(q) - 8, tall(q), { s: 17 }) + TX(126 + i * 88, 273, n[i], { s: 18 })).join("") + strek("M76 250H530", S, 2.2) + TX(4, 18, "kJ/mol", { s: 17, a: "start" }) + TX(530, 300, "elektron nummer", { s: 17, a: "end" }) + pil(344, 150, 372, 104, ROD, 3) + TX(222, 128, "inn i et\nfullt skall", { s: 18, f: ROD, a: "start" }), "Energien som trengs for å ta de fem første elektronene fra aluminium: 578, 1817, 2745, 11577 og 14842 kilojoule per mol. Fra det tredje til det fjerde gjør verdien et stort hopp, for da må man inn i et fullt skall", 500); };
const storrelse = () => { const l = [["Na", 190, "Na⁺", 102, "#f3d9a4"], ["Mg", 145, "Mg²⁺", 72, "#cfe0b8"], ["Al", 118, "Al³⁺", 54, "#d5dbe2"], ["S", 88, "S²⁻", 184, "#f6e58a"], ["Cl", 79, "Cl⁻", 181, "#bfe3c6"]], k = .3; return fig(640, 240, l.map(([a, r, b, q, f], i) => { const x = 66 + i * 127; return C(x, 60, r * k, f, 2) + C(x, 180, q * k, f, 2.4, b.includes("⁻") ? BLA : ROD) + TX(x, 60 + 6, a, { s: r * k > 20 ? 19 : 18, f: MORK }) + (q * k > 25 ? TX(x, 186, b, { s: 18, f: MORK }) : TX(x + q * k + 6, 186, b, { s: 18, a: "start", f: S })); }).join("") + strek("M4 121H636", GRA, 1.4, 'stroke-dasharray="5 6"'), "Atomene natrium, magnesium, aluminium, svovel og klor øverst, og ionene deres under, i samme målestokk. De positive ionene er mye mindre enn atomene. De negative er større", 620); };
// Linjer i ultrafiolett: ekte bølgelengder (NIST), utvalgte sterke linjer
const UV = { "jern": [238.2, 259.9, 275.6, 302.1], "kobber": [224.7, 324.8, 327.4], "sink": [202.5, 206.2, 213.9], "aluminium": [308.2, 309.3, 394.4, 396.2], "kadmium": [214.4, 226.5, 228.8], "sølv": [328.1, 338.3] };
const linjefig = (o = {}) => { const X = l => 124 + (l - 195) / 210 * 500, navn = Object.keys(UV), H = 34, rad = (y, n, l, f, sterk = 3) => TX(114, y + 21, n, { s: 18, a: "end", v: f ? 600 : 700 }) + R(120, y, 508, 28, "#10182a", 3, 0) + l.map(([q, w = sterk, op = 1]) => strek(`M${rd(X(q))} ${y + 2}v24`, f || "#fff", w, `opacity="${op}"`)).join(""), fa = ["#ffb27a", "#7fd0ff", "#c9a2ff", "#f2f4f7", "#ffe07a", "#9df0b0"];
  const med = ["jern", "aluminium", "kobber", "sink", "kadmium"], op = { "jern": 1, "aluminium": .95, "kobber": .9, "sink": .9, "kadmium": .5 }; let y = 6, u = rad(y, o.prove || "flaska", med.flatMap(n => UV[n].map(q => [q, 3, op[n]])), "#fff"); y += 44;
  navn.forEach((n, i) => { u += rad(y, n, UV[n].map(q => [q]), fa[i]); y += H; });
  u += [200, 250, 300, 350, 400].map(q => strek(`M${rd(X(q))} ${y}v6`, S, 1.8) + TX(X(q), y + 24, String(q), { s: 17, v: 500 })).join("") + TX(626, y + 48, "bølgelengde (nm)", { s: 17, a: "end" });
  return fig(640, y + 54, u, "Øverst linjespekteret av vannet i flaska. Under ligger spektrene av jern, kobber, sink, aluminium, kadmium og sølv hver for seg. Alle linjene til jern, kobber, sink, aluminium og kadmium finnes i prøven, de to linjene til sølv gjør det ikke", 620); };
const stige = () => { const Y = e => 300 + e / 13.6 * 272, niv = [[1, -13.6], [2, -3.4], [3, -1.51], [4, -.85]], X = [240, 330, 420]; let u = strek("M150 28V306", S, 2.4) + TX(142, 20, "energi (eV)", { s: 17, a: "start" });
  const Q = e => 300 - (13.6 + e) / 13.6 * 262; u = strek(`M36 24V${306}`, S, 2.2) + pil(36, 60, 36, 20, S, 2.6) + TX(48, 22, "energi", { s: 18, a: "start" });
  u += niv.map(([n, e]) => strek(`M130 ${rd(Q(e))}H520`, BLA, 3) + TX(122, Q(e) + 6 + (n === 4 ? -6 : n === 3 ? 6 : 0), "n = " + n, { s: 17, a: "end", v: 500 }) + TX(530, Q(e) + 6 + (n === 4 ? -6 : n === 3 ? 6 : 0), tall(e).replace("-", "−") + " eV", { s: 17, a: "start", v: 500 })).join("");
  u += pil(190, Q(-13.6), 190, Q(-3.4) + 2, GRONN, 3.4) + TX(200, 190, "tar opp\nenergi", { s: 18, a: "start", f: GRONN }) + pil(340, Q(-1.51), 340, Q(-3.4) - 1, ROD, 3.4) + pil(430, Q(-3.4), 430, Q(-13.6) - 2, "#7a4fc0", 3.4) + TX(440, 190, "sender ut\nfoton", { s: 18, a: "start", f: "#7a4fc0" });
  return fig(620, 312, u, "Energinivåene i hydrogenatomet: n lik 1 er minus 13,6 elektronvolt, n lik 2 minus 3,4, n lik 3 minus 1,51 og n lik 4 minus 0,85. En pil opp viser at atomet tar opp energi. Piler ned viser at det sender ut lys", 580); };
const ORD = {
  "absorbans": "Hvor mye lys en løsning tar opp. A = −lg T, der T er andelen som slipper gjennom.",
  "aktiveringsenergi": "Den minste energien partiklene må ha i et støt for at de skal reagere. Skrives Eₐ.",
  "amfolytt": "Stoff som både kan gi fra seg og ta opp et proton. Vann og hydrogenkarbonat er eksempler.",
  "atomnummer": "Antall protoner i kjernen. Det avgjør hvilket grunnstoff det er.",
  "atomøkonomi": "Hvor stor del av massen til reaktantene som havner i produktet du vil ha.",
  "base": "Stoff som tar opp protoner.",
  "Beers lov": "A = ε · c · l. Absorbansen er proporsjonal med konsentrasjonen.",
  "bindingsenergi": "Energien som trengs for å bryte ett mol av en binding i gass.",
  "blindprøve": "Prøve som er behandlet likt med de andre, men mangler stoffet du leter etter.",
  "dannelsesentalpi": "Entalpiendringen når ett mol av et stoff dannes av grunnstoffene i sin vanlige form.",
  "dipol": "Molekyl med en litt positiv og en litt negativ side.",
  "E-faktor": "Kilo avfall per kilo produkt.",
  "eksoterm": "Reaksjon som gir fra seg varme. ΔH er negativ.",
  "ekvivalenspunkt": "Punktet i en titrering der stoffene har reagert i nøyaktig det forholdet likningen sier.",
  "elektronegativitet": "Hvor sterkt et atom trekker på elektronene i en binding.",
  "elektronkonfigurasjon": "Hvordan elektronene i et atom er fordelt på skall og underskall.",
  "endepunkt": "Det du ser i en titrering: der indikatoren skifter farge.",
  "endoterm": "Reaksjon som tar opp varme. ΔH er positiv.",
  "entalpi": "Mål på energien i et system ved konstant trykk. Endringen, ΔH, er varmen som går inn eller ut.",
  "fellingsreaksjon": "Reaksjon der ioner i løsning danner et fast, tungtløselig stoff.",
  "fortynning": "Å gjøre konsentrasjonen lavere ved å tilsette løsemiddel. Stoffmengden er den samme.",
  "fotometer": "Instrument som måler hvor mye lys av en bestemt farge som slipper gjennom en prøve.",
  "gravimetrisk analyse": "Å finne mengden av et stoff ved å veie, ofte etter felling.",
  "grenseverdi": "Høyeste mengde av et stoff som er tillatt, for eksempel i drikkevann.",
  "Hess' lov": "Entalpiendringen er den samme uansett hvilken vei reaksjonen går.",
  "hydrogenbinding": "Sterk tiltrekning mellom et hydrogenatom bundet til N, O eller F og et ledig elektronpar i et annet molekyl.",
  "indikator": "Stoff som skifter farge i et bestemt pH-område.",
  "ion": "Atom eller atomgruppe med elektrisk ladning.",
  "ionebinding": "Tiltrekningen mellom positive og negative ioner i et gitter.",
  "ioniseringsenergi": "Energien som trengs for å fjerne det ytterste elektronet fra et atom i gass.",
  "isotoper": "Atomer av samme grunnstoff med ulikt antall nøytroner.",
  "kalorimeter": "Isolert beholder til å måle varmen fra en reaksjon.",
  "katalysator": "Stoff som gjør en reaksjon raskere ved å gi den en vei med lavere aktiveringsenergi, uten å bli brukt opp.",
  "kinetikk": "Læren om hvor fort reaksjoner går.",
  "konsentrasjon": "Mengde stoff per volum løsning, for eksempel i mol/L eller mg/L.",
  "korresponderende par": "En syre og basen den blir til når den har gitt fra seg ett proton.",
  "kovalent binding": "Binding der to atomer deler et eller flere elektronpar. Også kalt elektronparbinding.",
  "krystallvann": "Vannmolekyler med fast plass i et krystall.",
  "ladningsbalanse": "At summen av positive ladninger i en løsning er lik summen av negative.",
  "Le Chateliers prinsipp": "En likevekt som blir forstyrret, forskyves i den retningen som motvirker endringen.",
  "likevekt": "Tilstand der reaksjonen går like fort begge veier, så mengdene er konstante.",
  "metallbinding": "Tiltrekningen mellom positive metallioner og elektronene de deler.",
  "mettet løsning": "Løsning som inneholder så mye av et stoff som den kan ved den temperaturen.",
  "mol": "Enheten for stoffmengde. Ett mol er 6,022 · 10²³ partikler.",
  "molmasse": "Massen til ett mol av et stoff, i g/mol. Kalles også molar masse.",
  "oksoniumion": "H₃O⁺, ionet som gjør vannløsninger sure.",
  "oktettregelen": "At mange atomer får åtte elektroner i ytterste skall når de binder seg.",
  "orbital": "Området der et elektron mest sannsynlig er. Det er plass til to i hver.",
  "overskudd": "Når det er mer av en reaktant enn det går med.",
  "pH": "−lg[H₃O⁺]. Under 7 er surt og over 7 er basisk ved 25 °C.",
  "ppb": "Deler per milliard. I vann er 1 ppb omtrent 1 µg/L.",
  "ppm": "Deler per million. I vann er 1 ppm omtrent 1 mg/L.",
  "protolyse": "Reaksjon der et proton flyttes fra en syre til en base.",
  "reaktant": "Stoff som er med fra starten av en reaksjon.",
  "sikkerhetsdatablad": "Dokument på 16 punkter om farene ved et stoff og hvordan det skal håndteres.",
  "standardkurve": "Graf laget av målinger på kjente løsninger. Brukes til å finne en ukjent konsentrasjon.",
  "støkiometri": "Regning med forholdet mellom stoffmengdene i en reaksjon.",
  "svak syre": "Syre der bare en del av molekylene har gitt fra seg protonet.",
  "syre": "Stoff som gir fra seg protoner.",
  "systematisk feil": "Feil som trekker alle målingene i samme retning.",
  "tilbaketitrering": "Å tilsette for mye av en reaktant og titrere det som er igjen.",
  "tilskuerion": "Ion som er i løsningen, men ikke er med i reaksjonen.",
  "titrering": "Å finne mengden av et stoff ved å la det reagere med en kjent løsning til alt er brukt opp.",
  "tungtløselig": "Stoff som nesten ikke løser seg i vann.",
  "usikkerhet": "Hvor mye et måleresultat kan avvike fra det riktige, for eksempel 65 ± 1.",
  "valenselektroner": "Elektronene i det ytterste skallet. De bestemmer hvordan atomet reagerer.",
  "volumetrisk": "Målt med volum, for eksempel i en byrette.",
  "VSEPR": "Modell som gir formen på molekyler ut fra at elektronpar frastøter hverandre."

};
const V = { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, HAV, MORK, RUST, RUSTLYS, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, blande, flaske, etikett, ion, vannmol, kappe, beger, trippel, sym, elvekart, gruve, landskap, BLOKK, blokk, UV, linjefig };
bok("kjemi-1", {
  navn: "Kjemi 1", under: "Flaska fra Skarbekken", fag: ["kjemi"], trinn: 12, sett: ["kjemi-1"], tegn: ["kjemi", "stoff"], v: V, forside,
  om: "Flaska er klar. Det ser ut som vann, og det er det også, for det meste. Resten kommer fra en gruve som ble stengt i 1993.\n\nNede i dalen renner bekken ut i ei elv. Der er vannet nøytralt, og det er over hundre ganger mindre kobber i det enn det er lov å ha i drikkevann. Likevel er elva nesten uten fisk.\n\nBoka følger en halvliter vann fra Folldal gjennom hele Kjemi 1: atomer og bindinger, mol og reaksjoner, løsninger, energi, likevekt, syrer og baser, analyse og grønn kjemi. Hvert kapittel gir ett verktøy til. Til slutt skal du kunne svare på det klassen lurer på første dag, og si hva du mener bør gjøres.",
  bruk: "Boka har tolv kapitler. De elleve første dekker læreplanen i Kjemi 1. Hver del begynner med forklaringer og eksempler og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Kapitlene ender med «Test deg selv», der du selv må finne ut hva oppgavene handler om. Det tolvte kapitlet handler om muntlig-praktisk eksamen. Fasiten står bakerst, sammen med en ordliste.\n\n**Tre nivåer.** Kjemi foregår på tre steder samtidig: det du ser, partiklene du ikke ser, og symbolene på papiret. Mange av figurene viser alle tre ved siden av hverandre. Når du sitter fast, har du som regel mistet ett av dem.\n\n**Hva som er ekte:** Folldal, gruvene, elva, målestasjonene, kravene og planene finnes. Tallene for vannet i Skarbekken og Folla er målt og publisert, og de har årstall. Det samme gjelder tabellverdiene.\n\n**Hva som er funnet på:** flaska, klassen til Reidun med Oda, Yonas og Birk, og labjournalen de fører. Målingene i journalen er laget for boka, slik at de passer med de ekte tallene. Når du gjør forsøkene selv, får du dine egne.\n\n**Forsøk:** Det som er merket «på skolen med lærer», skal bare gjøres der. Vernebriller er på fra du går inn til du går ut. Det som ikke er merket, kan gjøres på et vanlig kjøkken.\n\nDet står to spørsmål åpne gjennom boka. Det ene får du i første time og det andre i kapittel 5. Skriv ned hva du tror på et ark, og rett på det for hvert kapittel.",
  ord: ORD
}, () => [

/* ==================== 1 ATOMET ==================== */
{ navn: "Atomet", f: landskap(),
  laer: ["skrive elektronkonfigurasjonen til atomer og ioner, og bruke periodesystemet som en fasit", "forklare hvorfor atomradius, ioniseringsenergi og elektronegativitet endrer seg bortover og nedover", "forklare hvorfor hvert grunnstoff har sitt eget linjespekter, og bruke det til å finne ut hva en prøve inneholder", "si hva atommodellene er gode til, og hva de ikke klarer"],
  inn: [
    `Første kjemitime i august setter Reidun en halvlitersflaske på bordet. Den har skrukork, og det er vann i den. Klart, uten farge. På etiketten har hun skrevet *Skarbekken, Folldal. Ikke drikk*.

«Den ser ut som vann», sier Birk.

«Det er det den er flinkest til», sier Reidun.

Så skriver hun fire setninger på tavla:`,
    { regel: `1. Vannet i flaska er omtrent like surt som cola.
2. Bekken renner ut i elva Folla. Tre kilometer lenger nede er elva klar, og pH er rundt 7.
3. Der er det over hundre ganger mindre kobber i vannet enn det er lov å ha i drikkevann.
4. Det er nesten ikke fisk der.`, navn: "På tavla" },
    `«Den siste stemmer ikke med de andre», sier Yonas.

«Nei», sier Reidun. «Dere har et år på dere.»`,
    { f: elvekart(), t: "Folla renner mot øst. Prikkene er stedene der staten har tatt prøver av vannet i mange år. Den grønne ligger ovenfor bekken fra gruvene, de røde nedenfor. Etter Grimsa blir det bedre." },
    `Folldal ligger i Innlandet, mellom Dovrefjell og Rondane. Det bor rundt 1500 mennesker i kommunen, det er setrer i drift, og bygda har sin egen trekkspillklubb. Fra 1748 til 1993 var det også gruvedrift her, med et opphold fra 1878 til begynnelsen av 1900-tallet. Kobber, svovelkis og sink fra Folldal ble til lønn, skoler og hus gjennom mange generasjoner. I dag er gruvene museum, med røde hus oppe i lia. Bekken som kommer ned derfra, er det ingen som har klart å stenge.

Kjemien i den er heldigvis helt vanlig. Alt i denne boka kan brukes på den, og på det meste ellers. Vi begynner innerst.

### Tre steder på én gang

En kjemiker ser på det samme stoffet på tre måter. Du **ser** en blå løsning. Du **tenker deg** partiklene i den. Og du **skriver** det med symboler som hele verden kan lese. Det er den midterste som er vanskelig, for den må du se for deg selv.`,
    { f: trippel(beger(102, 170, 110, 120, CUBLA, .68), kappe(102, 98, 46, 6, true, 1) + ion(102, 98, 24, "Cu²⁺", "#7fc0e6"), sym(["CuSO₄(s)", "↓", "Cu²⁺(aq)", "+", "SO₄²⁻(aq)"], { y: 46, d: 30 }), "Tre ruter. I den første et beger med blå løsning. I den andre et kobberion med seks vannmolekyler rundt seg. I den tredje formlene: fast kobbersulfat blir til kobberioner og sulfationer i vann"), t: "Kobbersulfat i vann på tre måter. I partikkelruta er sulfationene utelatt, for ellers ble det ikke plass." }
  ],
  del: [
  { navn: "Hvor elektronene er", ferd: ["kj1-elektronkonfigurasjon"], km: "KM6232", antall: [1, 1, 1, 1, 1], inn: [
    `Et atom har en kjerne av protoner og nøytroner og elektroner rundt. Antall protoner er **atomnummeret**, og det bestemmer hvilket grunnstoff det er. Et nøytralt atom har like mange elektroner som protoner. Så langt er dette repetisjon.

Fra før kjenner du også **skallmodellen**: Natrium har elektronene fordelt som 2, 8, 1. Den forklarer mye. Men prøv den på kalium, nummer 19. Det tredje skallet har plass til 18 elektroner, og argon har brukt 8 av dem. Likevel begynner kalium på et fjerde skall. Hvorfor lar det ti ledige plasser stå?

### Orbitaler

Svaret ligger inni skallene. Der er elektronene ordnet i **orbitaler**. En orbital er et område rundt kjernen der det er stor sannsynlighet for å finne elektronet. Den er ikke en bane. Et elektron følger ingen vei du kan tegne, og det går ikke an å si både nøyaktig hvor det er og hvor det er på vei. Det vi kan regne ut, er hvor det pleier å være.`,
    { f: F.bilde("orbitaler", { navn: true, anim: false }), t: "En s-orbital er rund. En p-orbital har to lapper, og det finnes tre av dem, én langs hver akse. d-orbitalene er fem." },
    `I hver orbital er det plass til to elektroner. Orbitaler av samme slag i samme skall utgjør et **underskall**.`,
    { tab: [["Underskall", "Orbitaler", "Plass til", "Finnes fra"], ["s", "1", "2", "skall 1"], ["p", "3", "6", "skall 2"], ["d", "5", "10", "skall 3"], ["f", "7", "14", "skall 4"]], t: "Skall 3 har 3s, 3p og 3d. Det gir 2 + 6 + 10 = 18 plasser." },
    `### Rekkefølgen

Elektronene fordeler seg slik at atomet får lavest mulig energi. Det er **grunntilstanden**. Da må du vite hvilket underskall som ligger lavest, og her kommer overraskelsen: 4s fylles før 3d. Det er derfor kalium får et fjerde skall. De ti ledige plassene i 3d koster litt mer.`,
    { f: fylling(), t: "Rekkefølgen underskallene fylles i. Pilen gjennom 3p og 4s kommer før pilen gjennom 3d og 4p. Tegn den på kladdepapiret først, så slipper du å pugge." },
    { regel: `**1. Lavest energi først:** 1s, 2s, 2p, 3s, 3p, 4s, 3d, 4p.

**2. To i hver orbital**, og de har motsatt spinn. Det tegnes som ↑↓. Dette kalles pauliprinsippet.

**3. Én i hver først.** Når flere orbitaler har samme energi, får hver av dem ett elektron før noen får to. Dette er Hunds regel. Elektroner frastøter hverandre, og de sprer seg så lenge det finnes en ledig orbital.`, navn: "Tre regler", f: F.elektronkonfig("O", { stil: "boks" }) },
    `I figuren ser du oksygen. Fire elektroner skal inn i tre like 2p-orbitaler. Tre får hver sin, og det fjerde må dele. Da står to elektroner igjen alene. De kalles **uparede**. Stoffer med uparede elektroner blir trukket mot en magnet, og flytende oksygen gjør det så tydelig at du kan se det.

### Slik skriver du det

Listen over underskallene med antall elektroner kalles **elektronkonfigurasjonen**. Tallet foran er skallet, bokstaven er underskallet, og det hevede tallet er antall elektroner der.`,
    { eks: "Skriv elektronkonfigurasjonen til svovel, som det er mye av i vannet fra gruva.", los: ["Svovel har atomnummer 16, altså 16 elektroner.", "Fyll nedenfra og tell underveis: 1s² (2), 2s² (4), 2p⁶ (10), 3s² (12). Det er fire igjen.", "3p har plass til seks, så de fire siste går dit: **1s² 2s² 2p⁶ 3s² 3p⁴**.", "Kortform: De ti første er lik neon. Da kan du skrive **[Ne] 3s² 3p⁴**.", "**Sjekk:** 2 + 2 + 6 + 2 + 4 = 16."], f: F.elektronkonfig("S", { stil: "boks" }) },
    `Elektronene i det ytterste skallet kalles **valenselektroner**. Svovel har seks. Det er de som er med når atomer binder seg til hverandre, og nesten alt du kan si om hvordan et stoff oppfører seg, begynner med å telle dem.

### Periodesystemet er en fyllingsliste

Se på formen til periodesystemet. Den blir ofte forklart som en smaksak, men den er nøyaktig rekkefølgen du nettopp lærte. To kolonner til venstre der s fylles. Seks til høyre der p fylles. Ti i midten der d fylles.`,
    { f: F.periodesystem({ farg: g => BLOKK[blokk(g)] }), t: "s-blokken er oransje, p-blokken grønn, d-blokken blå og f-blokken rosa. Perioden forteller hvilket skall som er ytterst. Gruppen forteller hvordan de siste elektronene er plassert.", stor: true },
    `Derfor ligner grunnstoffene i samme gruppe på hverandre. Natrium er [Ne] 3s¹ og kalium er [Ar] 4s¹. Begge har ett elektron ytterst, begge gir det gjerne fra seg, og begge må oppbevares i olje.

Du kan lese det andre veien også. Et grunnstoff som slutter på 3p⁵, står i periode 3, fem plasser inn i p-blokken. Det er klor.

### Ioner: siste inn er ikke først ut

Et ion er et atom som har fått eller mistet elektroner. Negative ioner er enkle: Klor får ett til og blir [Ne] 3s² 3p⁶, det samme som argon. For metaller i d-blokken er det en felle.`,
    { feil: "4s ble fylt før 3d, så det siste som kom inn, er 3d. Da er det 3d som går først når jern blir til Fe²⁺.", rett: "4s er det ytterste skallet, og det er de ytterste elektronene som går. Når 3d først har fått elektroner, ligger 4s over. Jern er [Ar] 3d⁶ 4s². Fe²⁺ er [Ar] 3d⁶, og Fe³⁺ er [Ar] 3d⁵." },
    { eks: "Skriv konfigurasjonen til metallionene i flaska: Al³⁺, Zn²⁺, Fe²⁺ og Fe³⁺.", los: ["Skriv atomet først. Al: [Ne] 3s² 3p¹. Zn: [Ar] 3d¹⁰ 4s². Fe: [Ar] 3d⁶ 4s².", "Ta bort elektroner fra det ytterste skallet. **Al³⁺** mister alle tre i skall 3 og blir **[Ne]**.", "**Zn²⁺** mister de to i 4s og blir **[Ar] 3d¹⁰**. **Fe²⁺** blir på samme måte **[Ar] 3d⁶**.", "**Fe³⁺** må ta ett til, fra 3d: **[Ar] 3d⁵**. Det er ett elektron i hver av de fem d-orbitalene."], f: F.tabell([["Ion", "Elektroner", "Slutten"], ["Al³⁺", "10", "2p⁶"], ["Fe²⁺", "24", "3d⁶"], ["Fe³⁺", "23", "3d⁵"], ["Zn²⁺", "28", "3d¹⁰"]]) },
    `Et halvfullt eller fullt 3d-underskall gir litt lavere energi enn du skulle tro. Det merkes på to kjente unntak: Krom er [Ar] 3d⁵ 4s¹, og kobber er [Ar] 3d¹⁰ 4s¹. Kobber mister da ett 4s-elektron og ett 3d-elektron når det blir Cu²⁺, som er [Ar] 3d⁹. Rekkefølgen er en regel som passer for de fleste grunnstoffene. Naturen har ikke skrevet under på den.`,
    { visste: "Mange ioner av d-metaller har farge, og det kommer av at 3d er delvis fylt. Da kan elektronene ta opp synlig lys og flytte seg mellom d-orbitalene. Cu²⁺ i vann er blått. Zn²⁺ har fullt 3d og er helt fargeløst, og derfor kan du ikke se sinken i flaska. Kobberet ser du heller ikke: Det er for lite av det.", navn: "Farge fra 3d" },
    `### Hva modellen er god for

En **modell** er en forenkling som er nyttig til noe. Atommodellene har avløst hverandre, men de gamle er ikke kastet. Vi bruker den enkleste som gir riktig svar.`,
    { tab: [["Modell", "God til", "Klarer ikke"], ["Kuler (Dalton)", "massen i reaksjoner, formler", "ladning, bindinger"], ["Skall (Bohr)", "valenselektroner, ioner, lyset fra hydrogen", "hvorfor 4s kommer før 3d"], ["Orbitaler", "periodesystemet, former på molekyler", "er sannsynligheter: sier ikke hvor elektronet er nå"]] },
    `Når du regner med mol i kapittel 4, er atomet en kule. Når du tegner bindinger i kapittel 2, holder det med valenselektroner. I spørsmål om form og farge trenger du orbitalene. Å si hvilken modell du bruker, og hvorfor den holder, er et poeng i seg selv når noen spør.`
  ], oppg: [
    { grad: 1, sp: "Hvor mange elektroner er det plass til i 2p, i 3d og i hele skall 2?", svar: "6, 10 og 2 + 6 = 8." },
    { grad: 1, sp: "Hvilket grunnstoff er dette?\na) 1s² 2s² 2p²\nb) [Ne] 3s²\nc) [Ar] 4s¹", svar: "a) karbon. b) magnesium. c) kalium." },
    { grad: 2, sp: "Skriv elektronkonfigurasjonen, både fullt ut og på kortform.\na) nitrogen\nb) aluminium\nc) kalsium", svar: "a) 1s² 2s² 2p³ = [He] 2s² 2p³. b) 1s² 2s² 2p⁶ 3s² 3p¹ = [Ne] 3s² 3p¹. c) 1s² 2s² 2p⁶ 3s² 3p⁶ 4s² = [Ar] 4s²." },
    { grad: 2, sp: "Tegn valenselektronene i nitrogen og oksygen som piler i bokser. Hvor mange uparede har hvert av dem?", svar: "Nitrogen: ↑↓ i 2s og ↑, ↑, ↑ i 2p, tre uparede. Oksygen: ↑↓ i 2s og ↑↓, ↑, ↑ i 2p, to uparede." },
    { grad: 3, sp: "Kadmium finnes i små mengder i flaska. Det står rett under sink i periodesystemet.\na) Hvordan slutter konfigurasjonen til kadmium?\nb) Hvilket ion venter du at det danner? Forklar hvordan du tenker.", svar: "a) Sink slutter på 3d¹⁰ 4s². Kadmium står i perioden under og slutter på 4d¹⁰ 5s². b) Cd²⁺. De to i 5s går, og det fulle 4d-underskallet blir igjen, akkurat som hos sink." },
    { grad: 3, sp: "Finn fire partikler, atomer eller ioner, som alle har konfigurasjonen 1s² 2s² 2p⁶.", svar: "For eksempel Ne, Na⁺, Mg²⁺, Al³⁺, F⁻ og O²⁻. Alle har ti elektroner." },
    { grad: 4, sp: "Oda skriver: «Fe³⁺ har 26 − 3 = 23 elektroner. Vanadium har også 23. Altså har Fe³⁺ samme konfigurasjon som vanadium: [Ar] 3d³ 4s².» Regnestykket er riktig. Hva er feil?", svar: "Antallet er likt, men fordelingen er ikke det. I ionet går 4s-elektronene først, så Fe³⁺ er [Ar] 3d⁵ uten noe i 4s. Kjernen i jern har dessuten tre protoner mer enn vanadium. Det trekker 3d-elektronene så sterkt inn at de ligger lavere enn 4s. Samme antall elektroner gir ikke alltid samme konfigurasjon når d-blokken er med." },
    { grad: 5, sp: "Tenk deg et univers der hver orbital har plass til tre elektroner, og alt annet er som hos oss.\na) Hvor bred ville s-blokken og p-blokken blitt?\nb) Hvilke atomnumre ville de tre første edelgassene ha?\nc) Hva ville karbon, nummer 6, ligne på der?", svar: "a) s-blokken 3 kolonner, p-blokken 9. b) 1s fullt: 3. Så 2s og 2p: 3 + 3 + 9 = 15. Så 3s og 3p: 15 + 12 = 27. c) Karbon ville hatt 1s³ 2s³: fullt s-underskall ytterst og ingenting i 2p. Det ville stått der beryllium står hos oss, sist i s-blokken, og trolig vært et metall. (Regnet ut med modellen. Ingen har vært der.)" }
  ] },
  { navn: "Mønstre i periodesystemet", ferd: ["kj1-trender"], km: "KM6232", antall: [1, 1, 1, 1, 1], inn: [
    `Natrium og klor står i samme periode og har like mange skall. Likevel er natrium et mykt metall som gir fra seg et elektron ved første anledning, og klor en gulgrønn, giftig gass som tar imot det. Forskjellen er noen få protoner.

### Kjernen, slik det ytterste elektronet merker den

Et elektron ytterst blir trukket innover av kjernen og skjøvet utover av elektronene som ligger mellom. Vi sier at de indre elektronene **skjermer**. Det som er igjen av tiltrekningen, kalles **effektiv kjerneladning**. Et grovt anslag får du ved å trekke de indre elektronene fra antall protoner.`,
    { f: skjerming(), t: "Samme skall, ulikt drag. Anslaget er grovt. Mer nøyaktige beregninger gir omtrent 2+ for natrium og 6+ for klor, men forskjellen er like tydelig." },
    `To ting avgjør altså hvor fast det ytterste elektronet sitter: hvor stor effektiv kjerneladning det merker, og hvor langt unna det er. Nesten alt i denne delen følger av det.`,
    { regel: `**Bortover i en periode:** flere protoner, samme skall. Draget øker.

**Nedover i en gruppe:** nytt skall lenger ute, bedre skjerming. Draget minker.`, navn: "To setninger som holder lenge" },
    `### Atomradius

**Atomradius** er halve avstanden mellom to like atomer som ligger inntil hverandre. Bortover i en periode blir atomene *mindre*, selv om de får flere elektroner. Det trekkes hardere i det samme skallet. Nedover i en gruppe blir de *større*, for hvert skall ligger utenpå det forrige.`,
    { f: F.trend("atomradius", { tall: true, piler: true }), t: "Atomradius i pikometer, 10⁻¹² m. Tallene her er regnet ut fra en atommodell. Tabeller med målte avstander har litt andre tall, så ikke bland to av dem.", stor: true },
    `### Ioniseringsenergi

**Ioniseringsenergi** er energien som må til for å fjerne det løseste elektronet fra hvert atom i ett mol av stoffet i gassform:

$$\\text{Na(g)} \\rightarrow \\text{Na}^+\\text{(g)} + \\text{e}^- \\qquad 496 \\text{ kJ/mol}$$

Den øker bortover og minker nedover. Metallene nede til venstre har lave verdier og blir lett positive ioner. Edelgassene har de høyeste i sin periode, og det er en viktig grunn til at de er så dårlig selskap for andre atomer.`,
    { f: F.trend("ioniseringsenergi", { tall: true, piler: true }), t: "Første ioniseringsenergi i kJ/mol.", stor: true },
    `Ser du nøye etter, er det to hakk i mønsteret. De er gode å kjenne, for de viser hva orbitaler er godt for:

- **Mg 738 og Al 578.** Verdien går ned, selv om aluminium har et proton mer. Elektronet i aluminium tas fra 3p, som har høyere energi enn 3s.
- **N 1402 og O 1314.** I oksygen deler to elektroner samme 2p-orbital. De frastøter hverandre, og da er det ene lettere å få løs.

### Hvorfor akkurat Al³⁺?

Ta bort ett elektron, så ett til og ett til. Hvert elektron koster mer enn det forrige, for ionet blir stadig mer positivt. Men et sted kommer det et **hopp**.`,
    { f: trappealu(), t: "Ioniseringsenergiene til aluminium. De tre første tas fra skall 3. Det fjerde må tas fra det fulle skall 2." },
    `Hoppet er hele forklaringen på ladningen til metallionene. Aluminium har tre valenselektroner og stopper på Al³⁺, magnesium stopper på Mg²⁺ og natrium på Na⁺. Energien til å ta elektronene får atomet igjen når ionene binder seg til andre ioner eller til vann. For det fjerde elektronet er det ingen som betaler.`,
    { eks: "Et ukjent metall har ioniseringsenergiene 590, 1145, 4912 og 6491 kJ/mol. Det står i periode 4. Hvilket er det, og hvilket ion danner det?", los: ["Se etter hoppet: 1145 / 590 = 1,9. 4912 / 1145 = 4,3. 6491 / 4912 = 1,3.", "Det store hoppet kommer etter to elektroner. Da har metallet to valenselektroner, altså gruppe 2.", "Periode 4, gruppe 2 er **kalsium**.", "Ionet er **Ca²⁺**, med samme konfigurasjon som argon."] },
    `### Elektronegativitet

**Elektronegativitet** er et mål på hvor sterkt et atom trekker på elektronene i en *binding*. Den er et tall uten enhet, på en skala som Linus Pauling laget. Mønsteret er det samme som for ioniseringsenergien: opp mot høyre. Fluor er høyest med 3,98. Edelgassene er som regel ikke med, siden de nesten ikke lager bindinger. Denne tabellen får du bruk for i hele neste kapittel.`,
    { f: F.trend("elektronegativitet", { tall: true, piler: true }), t: "Elektronegativitet etter Pauling.", stor: true },
    { feil: "Elektronegativitet og ioniseringsenergi er det samme, siden begge øker mot høyre.", rett: "Ioniseringsenergi gjelder ett atom alene og er noe man måler i kJ/mol. Elektronegativitet gjelder et atom i en binding og er et beregnet tall uten enhet. De følger hverandre fordi begge kommer av hvor sterkt kjernen trekker." },
    `### Ioner har sin egen størrelse

Når et metall mister hele det ytterste skallet, krymper det kraftig. Når et ikke-metall får elektroner, er det flere som frastøter hverandre om den samme kjernen, og partikkelen vokser.`,
    { f: storrelse(), t: "Atomer øverst og ionene deres under, i samme målestokk. Tallene i pikometer: Na 190 og 102, Mg 145 og 72, Al 118 og 54, S 88 og 184, Cl 79 og 181." },
    `Se på ionene med ti elektroner: Na⁺ (102 pm), Mg²⁺ (72 pm) og Al³⁺ (54 pm). De har nøyaktig samme elektronkonfigurasjon, men 11, 12 og 13 protoner. Mer drag, mindre ion.

Al³⁺ er altså både lite og sterkt ladet. Hold fast på det. Et ion med mye ladning på liten plass trekker hardt i vannmolekylene rundt seg, og det skal vise seg å være en av grunnene til at vannet i flaska er surt.`,
    { visste: "Da Dmitrij Mendelejev laget sitt periodesystem i 1869, lot han noen ruter stå tomme. To år senere beskrev han stoffene som skulle stå der. Det som manglet under aluminium, ville ha atommasse omtrent 68 og tetthet omtrent 6,0 g/cm³. Gallium ble funnet i 1875, med atommasse 69,7 og tetthet 5,9. En modell som tør å si noe om det ingen har sett, og får rett, er verdt å beholde.", navn: "Tomme ruter" }
  ], oppg: [
    { grad: 1, sp: "Hvilket atom er størst?\na) Li eller K\nb) Na eller Cl\nc) O eller S", svar: "a) K. b) Na. c) S." },
    { grad: 1, sp: "Hvilket atom har høyest ioniseringsenergi, natrium eller argon? Forklar med én setning.", svar: "Argon. Det har like mange skall som natrium, men mye større effektiv kjerneladning." },
    { grad: 2, sp: "Sett disse i rekkefølge etter elektronegativitet, lavest først: O, Na, S, F, Al.", svar: "Na (0,93), Al (1,61), S (2,58), O (3,44), F (3,98)." },
    { grad: 2, sp: "Et grunnstoff i periode 3 har ioniseringsenergiene 738, 1451, 7733 og 10 543 kJ/mol. Hvilket er det?", svar: "Hoppet kommer etter to elektroner, så det står i gruppe 2. Det er magnesium." },
    { grad: 3, sp: "Forklar hvorfor S²⁻ er større enn Cl⁻, som igjen er større enn K⁺, når alle tre har 18 elektroner.", svar: "De har samme elektronkonfigurasjon, men ulikt antall protoner: 16, 17 og 19. Jo flere protoner som trekker på de samme 18 elektronene, jo mindre blir ionet." },
    { grad: 3, sp: "Hvorfor faller ioniseringsenergien fra helium (2372 kJ/mol) til litium (520 kJ/mol), når litium har ett proton mer?", svar: "Det løseste elektronet i litium sitter i 2s, altså i et nytt skall lenger ute. De to i 1s skjermer for kjernen, så det merker bare omtrent 1+. Avstand og skjerming betyr mer enn det ekstra protonet." },
    { grad: 4, sp: "Birk har lest at gull er et «edelt» metall, og slutter at det må ha lavere ioniseringsenergi enn natrium. Tabellen sier 890 kJ/mol for gull og 496 for natrium. Hva har han misforstått, og hva kan ordet «edelt» ha med tallet å gjøre?", svar: "Han har snudd sammenhengen. Lav ioniseringsenergi betyr at elektronet er lett å ta, og da reagerer metallet lett. Gull holder godt på elektronene sine og reagerer nesten ikke med noe. Det er det «edelt» betyr. (Ioniseringsenergien er ikke hele forklaringen. Bindingene i metallet og til omgivelsene teller også.)" },
    { grad: 5, sp: "Ioniseringsenergien til grunnstoffene i periode 2 er, fra venstre: 520, 900, 801, 1086, 1402, 1314, 1681 og 2081 kJ/mol.\na) Tegn dem i en graf.\nb) Forklar hovedmønsteret og begge hakkene.\nc) En venn sier at teorien er feil, siden den har to unntak på åtte. Svar.", svar: "a) Grafen stiger fra 520 til 2081 med to små fall. b) Effektiv kjerneladning øker mens skallet er det samme, derfor stiger den. Fallet fra Be til B kommer av at elektronet i bor tas fra 2p i stedet for 2s. Fallet fra N til O kommer av at to elektroner i oksygen deler orbital. c) For eksempel: Den enkle regelen «øker bortover» er en forenkling. Modellen med orbitaler forklarer både regelen og hakkene, og den sier på forhånd at de skal komme på akkurat de to stedene. At hakkene finnes, er et argument for modellen." }
  ] },
  { navn: "Lyset fra atomene", ferd: ["kj1-spektre"], km: "KM6224 KM6234", antall: [1, 1, 1, 1, 1], inn: [
    `Strø litt vanlig salt i en gassflamme, og den blir gul. Kobbersalter gir grønt, kaliumsalter lys fiolett. Fyrverkeri er det samme, bare med større budsjett. Mange grunnstoffer har sin egen flammefarge, og det kommer av hvordan elektronene sitter.`,
    { f: F.bilde("flammeprover", { navn: true, anim: false }), t: "Flammefarger. Den gule fra natrium er så sterk at den lett overdøver de andre." },
    `### Trinnene i stigen

Elektronene i et atom kan bare ha bestemte energier. Tenk på en stige: Du kan stå på et trinn, men ikke mellom to. Når atomet får energi fra en flamme eller fra strøm, kan et elektron gå opp til et høyere trinn. Atomet er da **eksitert**. Det varer kort. Elektronet går ned igjen, og energien det mister, kommer ut som en pakke lys, et **foton**.`,
    { f: stige(), t: "Energinivåene i hydrogenatomet, regnet fra et elektron som er helt fritt. eV er elektronvolt, en liten energienhet: 1 eV = 1,60 · 10⁻¹⁹ J." },
    `Fotonet har akkurat den energien som skiller de to trinnene. Energien bestemmer bølgelengden, og bølgelengden bestemmer fargen:`,
    { regel: `$$E = \\frac{h \\cdot c}{\\lambda}$$

$E$ er energien til ett foton (J), $h = 6{,}63 \\cdot 10^{-34}$ Js er Plancks konstant, $c = 3{,}00 \\cdot 10^8$ m/s er lysfarten, og $\\lambda$ er bølgelengden (m).

Mye energi gir **kort** bølgelengde.`, navn: "Energien til et foton" },
    { eks: "Kobber sender ut kraftig lys med bølgelengde 324,8 nm. Hvor stor energi har hvert foton? Hvor mye blir det per mol fotoner?", los: ["Gjør om til meter: $324{,}8 \\text{ nm} = 324{,}8 \\cdot 10^{-9}$ m.", "Sett inn: $E = \\frac{6{,}63 \\cdot 10^{-34} \\text{ Js} \\cdot 3{,}00 \\cdot 10^8 \\text{ m/s}}{324{,}8 \\cdot 10^{-9} \\text{ m}} = 6{,}12 \\cdot 10^{-19}$ J", "Ett mol er $6{,}022 \\cdot 10^{23}$ fotoner: $6{,}12 \\cdot 10^{-19} \\cdot 6{,}022 \\cdot 10^{23}$ $= 369\\,000$ J/mol $= 369$ kJ/mol.", "**Er det rimelig?** Synlig lys går fra omtrent 400 til 700 nm. 325 nm er kortere, altså ultrafiolett, og fotonene skal ha mer energi enn fiolett lys. Det stemmer. Du kan ikke se denne linjen, men et instrument kan."] },
    { sim: "bohrovergang", o: { a: 3, b: 2 }, tid: 1.2, t: "Elektronet i hydrogen går fra nivå 3 til nivå 2. Det er den røde linjen i hydrogenspekteret." },
    `### Linjer som fingeravtrykk

Siden bare bestemte hopp er mulige, kommer bare bestemte bølgelengder ut. Sprer du lyset fra en varm gass i et prisme, får du ikke en regnbue, men noen få lyse streker på svart bunn. Det er et **emisjonsspekter**. To grunnstoffer har aldri de samme nivåene, for kjernene har ulik ladning. Derfor har de aldri de samme strekene.`,
    { f: F.spekter(["H", "He", "Na"], { navn: true, tall: true }), t: "Synlig lys fra tre grunnstoffer. Den gule linjen fra natrium er egentlig to, ved 589,0 og 589,6 nm." },
    `Det går også motsatt vei. Sender du hvitt lys gjennom en kald gass, tar atomene opp akkurat de fotonene som passer til hoppene opp. De bølgelengdene mangler når lyset kommer ut på den andre siden. Da får du mørke streker i en ellers hel regnbue: et **absorpsjonsspekter**. Strekene ligger på nøyaktig samme sted som de lyse, for det er de samme trinnene.`,
    { f: F.bilde("spektertyper", { navn: true, anim: false }), t: "Et glødende stoff gir alle farger. En varm gass gir lyse linjer. En kald gass foran en lampe gir mørke linjer." },
    { visste: "I 1868 så astronomer en gul linje i lyset fra sola som ikke passet med noe kjent grunnstoff. Det nye stoffet fikk navn etter solguden Helios. Først i 1895 fant William Ramsay helium på jorda, i gass fra et uranmineral. Det var altså kjent fra et sted 150 millioner kilometer unna i 27 år før noen hadde det i en flaske.", navn: "Funnet på sola" },
    `### Hva er i flaska?

Nå kan vi svare på det første spørsmålet på ordentlig. Laboratoriene som analyserer vannet fra Folldal, sprøyter det inn i en gass som er flere tusen grader varm. Molekyler og ioner blir til atomer og ioner som sender ut lys, og et instrument måler linjene.`,
    { f: linjefig(), t: "Linjene er ekte, men vi har plukket ut noen få av de sterkeste. Jern alene har flere tusen. Spekteret av «flaska» er tegnet for boka ut fra målte verdier i Skarbekken." },
    { eks: "Hvilke grunnstoffer finnes i flaska? Bruk figuren over.", los: ["Ta ett grunnstoff om gangen, og krev at **alle** de sterke linjene er der. Én linje kan være et tilfelle.", "Jern: 238,2, 259,9, 275,6 og 302,1 nm er på plass. Kobber: 224,7, 324,8 og 327,4 er på plass. Det samme gjelder sink, aluminium og kadmium.", "Sølv: 328,1 og 338,3 mangler begge.", "**Svar:** Prøven inneholder jern, kobber, sink, aluminium og kadmium. Vi fant ikke sølv.", "**Hva svaret ikke sier:** «Ikke funnet» betyr mindre enn instrumentet kan se. Og metoden viser hvilke grunnstoffer som er der, ikke hvilke ioner eller molekyler de satt i. Den opplysningen forsvant da prøven ble varmet opp."] },
    `Birk hadde håpet på sølvet. Svovel kom på lista også, men de sterkeste svovellinjene ligger rundt 181 og 182 nm, utenfor figuren.

Å finne ut *hva* som er i en prøve, kalles **kvalitativ** analyse. Å finne ut *hvor mye* kalles **kvantitativ** analyse. Lyset kan brukes til begge deler, for jo flere atomer det er, jo sterkere blir linjene. Hvor mye lys som blir borte, regner vi på i kapittel 10.`,
    { gjor: `Dette gjøres på skolen med lærer, med vernebriller, langt hår samlet og avtrekket på.

1. Dypp en ren tråd av nikkelkrom i fortynnet saltsyre og hold den i flammen til den ikke gir farge.
2. Dypp den i en saltløsning og hold den ytterst i flammen. Noter fargen.
3. Rens tråden og ta neste salt. Bruk løsninger av natriumklorid, kaliumklorid, kalsiumklorid og kobber(II)klorid.
4. Få en ukjent prøve av læreren, og finn ut hvilken det er.
5. Se på flammen gjennom et håndspektroskop. Hvilke ser like ut for øyet, men ulike i spektroskopet?

Kobbersalter er skadelige for vannlevende dyr. Restene samles i beholderen for tungmetaller, aldri i vasken.`, navn: "Flammeprøver" },
    `### Der Bohrs modell stopper

Stigen kommer fra Niels Bohrs modell fra 1913. Den regner ut linjene til hydrogen med imponerende nøyaktighet. Så prøvde han seg på helium, med ett elektron til, og da ble det feil. Modellen har to svakheter: Elektronene går i sirkler, og de merker ikke hverandre. Det første er galt, og det andre blir et problem så fort det er mer enn ett av dem.

Den ideen som overlevde, er at energien kommer i trinn. Den gjelder for alle atomer og for molekyler også. Når noen spør hva som er bra og dårlig med en modell, er dette et godt mønster for svaret: Si hva den forutsier riktig, si hvor den svikter, og si hva vi tok med oss videre.`,
    `### Etiketten så langt

Etter hvert kapittel fyller klassen ut én linje på etiketten til flaska. De ni andre er blanke, og det er meningen. Å vite hvilke grunnstoffer som er i en ting, er å vite nokså lite. Diamant og blyant er begge karbon.`,
    { f: etikett(1), t: "Den første linjen kom fra lyset." }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på et emisjonsspekter og et absorpsjonsspekter?", svar: "Emisjon: lyse linjer på mørk bunn, fra lys som atomene sender ut. Absorpsjon: mørke linjer i et ellers sammenhengende spekter, fra lys som atomene har tatt opp. Linjene ligger på samme sted." },
    { grad: 1, sp: "Hvilket foton har mest energi: rødt med 656 nm eller blågrønt med 486 nm?", svar: "Det blågrønne. Kortere bølgelengde gir mer energi." },
    { grad: 2, sp: "Regn ut energien til et foton fra natriumlinjen ved 589 nm.", svar: "6,63 · 10⁻³⁴ · 3,00 · 10⁸ / (589 · 10⁻⁹) = 3,38 · 10⁻¹⁹ J." },
    { grad: 2, sp: "Et foton har energien 4,09 · 10⁻¹⁹ J. Regn ut bølgelengden. Er lyset synlig, og hvilken farge har det omtrent?", svar: "λ = hc/E = 6,63 · 10⁻³⁴ · 3,00 · 10⁸ / (4,09 · 10⁻¹⁹) = 4,86 · 10⁻⁷ m = 486 nm. Synlig, blågrønt. Det er en av linjene til hydrogen." },
    { grad: 3, sp: "Bruk energinivåene i figuren av hydrogen.\na) Hvor stor energi har fotonet når elektronet går fra n = 4 til n = 2, i eV og i J?\nb) Hvor mye energi må til for å løfte elektronet fra n = 1 og helt ut av atomet?\nc) Ioniseringsenergien til hydrogen er 1312 kJ/mol. Vis at det stemmer med svaret i b.", svar: "a) −0,85 − (−3,4) = 2,55 eV = 2,55 · 1,60 · 10⁻¹⁹ J = 4,08 · 10⁻¹⁹ J. b) 13,6 eV. c) 13,6 · 1,602 · 10⁻¹⁹ J · 6,022 · 10²³ = 1,312 · 10⁶ J/mol = 1312 kJ/mol." },
    { grad: 3, sp: "En lærer strør et ukjent salt i flammen. Den blir kraftig gul. Yonas noterer «natrium, ingenting annet». Hvorfor er det for tidlig å skrive det siste?", svar: "Den gule fargen fra natrium er så sterk at den dekker svakere farger, og bittesmå mengder natrium er nok. Det kan være flere metaller i saltet. Et spektroskop viser alle linjene hver for seg, eller han kan se gjennom blått glass som tar bort det gule." },
    { grad: 4, sp: "I en prøve av drikkevann finner instrumentet en linje ved 324,8 nm, men ikke ved 327,4 nm.\na) Kan du si at det er kobber i vannet? Drøft.\nb) Hva ville du gjort for å bli sikrere?", svar: "a) Ikke sikkert. Linjen ved 324,8 er den sterkeste fra kobber, så ved svært små mengder kan den andre være for svak til å synes. Men den kan også komme fra et annet stoff eller fra støy. Det er et tegn, ikke et bevis. b) For eksempel måle på nytt, måle en prøve uten kobber (en blindprøve), tilsette en kjent mengde kobber og se om linjen vokser, eller konsentrere prøven ved å dampe inn." },
    { grad: 5, sp: "En stjerne har mørke linjer ved 589,0 og 589,6 nm i spekteret. Noen sier: «Da vet vi at stjernen er full av natrium.» Skriv et svar på fire til seks setninger som sier hva linjene viser, og hva de ikke viser.", svar: "Et godt svar har med: Linjene viser at det finnes natriumatomer i gass som lyset har gått gjennom, og at gassen er kaldere enn det som lyser bak. Natrium gir svært sterke linjer, så det trenger ikke være mye av det. Styrken på linjen henger sammen med mengden, men også med temperaturen. Gassen kan ligge ytterst i stjernen eller et sted mellom stjernen og oss. Linjene sier ingenting om det indre. (Sola har kraftige natriumlinjer, men består av over 98 prosent hydrogen og helium.)" }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6224 KM6232 KM6234", antall: 0, inn: [
`Så langt har overskriften røpt hva oppgavene handlet om. Det gjør den ikke her, og heller ikke når noen spør deg ansikt til ansikt. Da er det første du må finne ut, hva slags spørsmål du har fått. Tabellen er et sted å starte. Dekk til den høyre kolonnen, og se om du kan den.`,
    { tab: [["Ser du …", "begynn med …"], ["hvilket ion, hvilken ladning", "valenselektronene, eller hoppet i ioniseringsenergiene"], ["størst, minst, høyest", "Samme skall? Tell protoner. Ulikt skall? Tell skall"], ["farge, linjer, bølgelengde", "energien mellom to trinn, $E = hc/\\lambda$"], ["«hvorfor»", "drag, skjerming og avstand, i den rekkefølgen"], ["en modell", "hva den får til, og hvor den stopper"]] },
    { eks: "Strontiumsalter gir rød flamme, men en løsning av strontiumklorid er fargeløs. Hvilken ladning har ionet, er det større eller mindre enn Ca²⁺, og hvor kommer fargen fra?", navn: "Tre spørsmål i ett", los: ["**Hva slags spørsmål?** Det første er konfigurasjon, det andre er størrelse, og det tredje er energitrinn. Ta dem hver for seg.", "**Ionet:** Strontium står i periode 5, gruppe 2, og slutter på 5s². De to går først. Ionet er Sr²⁺, med samme konfigurasjon som krypton.", "**Størrelsen:** Ca²⁺ har tre skall igjen, Sr²⁺ har fire. Sr²⁺ er størst. (Tabellen sier 118 mot 100 pm.)", "**Løsningen:** Sr²⁺ har bare fulle underskall. Neste trinn ligger så høyt at det trengs ultrafiolett lys for å komme dit. Synlig lys går rett gjennom.", "**Flammen:** Der får strontium elektroner tilbake og blir til atomer og små molekyler. De har trinn som ligger tettere, og noen av sprangene passer til rødt."] },
    `Legg merke til at det samme grunnstoffet kan være fargeløst og rødt på samme dag. Fargen hører til elektronene og hvor de befinner seg, og ikke til kjernen.

### To svar på samme spørsmål

*«Hvorfor reagerer natrium lettere enn magnesium?»*`,
    { les: "Middels svar", tekst: `Natrium har bare ett elektron i ytterste skall, og det vil det gi bort for å få fullt skall. Magnesium har to og må gi bort begge, og det er vanskeligere.` },
    { les: "Godt svar", tekst: `Begge har de ytterste elektronene i skall 3, så avstanden er ikke så ulik. Men magnesium har ett proton mer, og like mange elektroner innenfor. Draget er derfor sterkere. Det vises i første ioniseringsenergi: 738 kJ/mol for magnesium og 496 for natrium. Magnesium må dessuten gi fra seg to elektroner, og det koster 738 + 1451 = 2189 kJ/mol. Tallene gjelder enkeltatomer i gass. I en ekte reaksjon får ionene energi tilbake når vann eller andre ioner legger seg rundt dem, så ioniseringsenergien er en viktig del av svaret, men ikke hele.` },
    `Det første svaret er ikke galt. Det beskriver *hva* som skjer, og sier «vanskeligere» uten å si hvorfor. Ordet «vil» gjør dessuten atomet til en person. Det andre har en årsak (draget), et tall fra en tabell og en setning om hva tallet ikke dekker.

### Fire feller

- **Å ta 3d før 4s** når jern og kobber blir til ioner. De ytterste går først.
- **Å si at atomet «vil ha» åtte.** Si at energien blir lavere, og hva som gjør at den blir det.
- **Å blande kort bølgelengde med lite energi.** De går hver sin vei. Kort bølge, mye energi.
- **Å slutte fra én linje.** Et grunnstoff er funnet når alle de sterke linjene er der.

### Arket på veggen

Ved siden av tavla har Oda hengt opp et tomt ark. Øverst står det *Hvorfor er det nesten ikke fisk der?* Alle som har en idé, skriver den ned. Ingen får stryke noe uten å ha en grunn som tåler å bli lest høyt.

Yonas er først: **Det er noe annet i vannet enn kobber.** «Setningen på tavla sier bare noe om kobberet. Spekteret viste fem metaller til.»

«Fire», sier Birk. «Sølvet var ikke der.»

Forslaget blir stående. De vet nå *hvilke* grunnstoffer det er, men ikke hvor mye, og heller ikke hva hvert av dem gjør med en fisk. Under det er det god plass.`
  ], oppg: [
    { grad: 1, sp: "En partikkel har 13 protoner og 10 elektroner. Hva er det, og hvilken edelgass har den samme elektronkonfigurasjonen?", svar: "Al³⁺. Tretten protoner er aluminium, og tre færre elektroner gir ladningen 3+. Ti elektroner har også neon." },
    { grad: 2, sp: "Et ukjent grunnstoff slutter på 3p⁴. Skriv hele elektronkonfigurasjonen, og si hvilken periode og gruppe det står i, hvilket ion det danner, og om ionet er større eller mindre enn atomet.", svar: "Svovel: 1s² 2s² 2p⁶ 3s² 3p⁴. Periode 3, gruppe 16. Det danner S²⁻, som er større enn atomet, fordi to ekstra elektroner frastøter de andre." },
    { grad: 2, sp: "Sett i rekkefølge etter størrelse, minst først: Na⁺, Al³⁺, O²⁻, Mg²⁺. Begrunn med én setning.", svar: "Al³⁺, Mg²⁺, Na⁺, O²⁻. Alle har ti elektroner, og jo flere protoner som trekker på dem, jo mindre blir ionet." },
    { grad: 3, sp: "Forklar for en på ungdomsskolen hvorfor en natriumflamme alltid er gul og aldri blå.", svar: "For eksempel: Elektronene i natrium kan bare stå på bestemte energitrinn. Når de faller ned igjen, sender de ut lys med nøyaktig den energien som skiller trinnene. For natrium er det ett sprang som skjer langt oftere enn de andre, og energien i det svarer til gult lys." },
    { grad: 4, sp: "Et foton fra en sinklampe har bølgelengde 213,9 nm.\na) Regn ut energien i joule.\nb) En binding mellom to karbonatomer trenger 346 kJ/mol for å ryke. Kan lyset fra lampa bryte den?\nc) Hva sier det om bruken av slike lamper?", svar: "a) 6,63 · 10⁻³⁴ · 3,00 · 10⁸ / (213,9 · 10⁻⁹) = 9,30 · 10⁻¹⁹ J. b) Per mol: 9,30 · 10⁻¹⁹ · 6,022 · 10²³ = 560 000 J = 560 kJ. Det er mer enn 346 kJ, så ja. c) Lyset kan skade øyne og hud og må skjermes." },
    { grad: 5, sp: "Oda påstår at grunnstoff nummer 119, hvis noen lager det, kommer til å bli et svært reaktivt metall. Hun har aldri sett det, og det har ingen andre heller. Hvordan kan hun likevel ha gode grunner?", svar: "Etter nummer 118, som avslutter periode 7, fylles 8s. Nummer 119 ville få ett elektron ytterst, i et åttende skall, og stå i gruppe 1 under cesium og francium. Ioniseringsenergien er lav nederst i gruppen. Det er samme måte å tenke på som Mendelejev brukte. (For svært tunge atomer blir mønstrene mindre sikre, så det er en god hypotese og ikke et svar.)" }
  ] }
  ],
  sam: [
"Elektronene er i **orbitaler**, med plass til to i hver. De fyller fra lavest energi: 1s 2s 2p 3s 3p 4s 3d 4p.",
    "Når d-metaller blir til ioner, går 4s-elektronene **først**. Fe²⁺ er [Ar] 3d⁶ og Fe³⁺ er [Ar] 3d⁵.",
    "Bortover i en periode øker **draget** fra kjernen. Atomene blir mindre, og ioniseringsenergi og elektronegativitet øker. Nedover er det omvendt.",
    "Et **hopp** i ioniseringsenergiene viser hvor mange valenselektroner det er.",
    "Positive ioner er mindre enn atomet sitt, og negative er større.",
    "Et elektron som faller fra et trinn til et lavere, sender ut et **foton** med energien $E = hc/\\lambda$. Hvert grunnstoff har sine egne linjer.",
    "En **modell** er god til noe bestemt. Si hva den viser, og hvor den svikter."
  ],
  samf: fig(640, 372, R(2, 2, 206, 368, LYSBLA, 8, 2) + R(216, 2, 206, 368, LYSGRONN, 8, 2) + R(430, 2, 206, 368, LYSGUL, 8, 2) + TX(105, 32, "elektronene", { s: 20, f: MORK }) + TX(319, 32, "mønstrene", { s: 20, f: MORK }) + TX(533, 32, "lyset", { s: 20, f: MORK })
    + TX(105, 72, "1s 2s 2p 3s 3p\n4s 3d 4p", { s: 20, f: MORK, v: 500 }) + [0, 1, 2].map(i => R(63 + i * 28, 122, 28, 34, "#fff", 2, 1.8, MORK) + TX(77 + i * 28, 146, i ? "↑" : "↑↓", { s: 20, f: MORK, v: 500 })).join("") + TX(105, 186, "to i hver,\nén i hver først", { s: 18, f: MORK, v: 500 }) + TX(105, 256, "ioner: ytterste\nskall går først", { s: 18, f: MORK, v: 500 }) + TX(105, 326, "Fe²⁺ er [Ar] 3d⁶", { s: 18, f: MORK })
    + R(256, 72, 130, 96, "#fff", 4, 2, MORK) + pil(264, 186, 378, 186, ROD, 3.4) + pil(242, 164, 242, 76, ROD, 3.4) + TX(321, 116, "sterkere\ndrag", { s: 19, f: MORK }) + TX(319, 226, "mindre atomer,\nhøyere ioniserings-\nenergi og elektro-\nnegativitet", { s: 18, f: MORK, v: 500 }) + TX(319, 334, "hopp = tomt skall", { s: 18, f: MORK })
    + strek("M466 176H600M466 120H600M466 84H600", BLA, 3) + pil(560, 86, 560, 172, "#7a4fc0", 3.4) + TX(533, 212, "E = h · c / λ", { s: 21, f: MORK }) + R(448, 236, 170, 34, "#10182a", 3, 0) + strek("M470 239v28M508 239v28M516 239v28M584 239v28", "#ffb27a", 3) + TX(533, 300, "hvert grunnstoff\nhar sine linjer", { s: 18, f: MORK, v: 500 }), "Sammendrag i tre spalter. Elektronene: rekkefølgen de fylles i og reglene. Mønstrene: draget øker mot høyre og oppover. Lyset: sprang mellom nivåer gir faste linjer")
}
]);
}
