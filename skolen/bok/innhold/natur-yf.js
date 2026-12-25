/* Naturfag VG1 yrkesfag: «Tallet på døra». Den røde tråden er funnet på (skolen, gården, elva, festivalen og personene finnes ikke, sjekket mot stedsnavnregisteret), men reglene og fagtallene er ekte.
   Ti elever, én fra hvert yrkesfaglige program, gjør en låve klar til en endagsfestival. Hvert kapittel gir ett tall for hvor mange låven kan ta imot. Det laveste bestemmer, som i minimumsloven i kapittel 9.
   man 17.8.2026 oppdraget · fre 13.11.2026 generalprøve · lør 14.11.2026 «Siste lass» (89 dager etter). Gudrun Staurmo er født i 1948 (78 år). Siste høylass kjørt inn i 1987.
   Tiril (bygg) · Yusuf (elektro) · Mathias (helse) · Ellen (naturbruk) · Hodan (restaurant og mat) · Wiktoria (teknologi og industri) · Sanna (håndverk og design) · Ivar (IT og medier) · Emil (salg og reiseliv) · Linnea (frisør, blomster, interiør)
   Låven: 24 x 12,5 m = 300 m², snitthøyde 5 m, 1500 m³. Publikum 210 m², scene 40, mat og garderobe 50.
   1 dører: 210 + 120 cm = 330 cm, 1 cm per person = 330 (areal: 210/0,6 = 350) | 2 suppe: 120 L / 3 dl = 400, minus 40 til dem som jobber = 360 | 3 buss: 3 · 50 · 2 = 300 | 4 gulv: 5 kN/m² · 210 / 736 N = 1427, avrundet 1400
   5 luft: 6240 m³/h / 26 = 240 (ny vifte: 7000/26 = 269) | 6 strøm: 80 % av 43,47 kW = 34,8 kW, fast 18, 54 W per gjest = 310 | 7 vann: 1000 L / 2,5 L = 400 | 8 kjøling: 3 · 32 L / 3 dl = 320
   9 jordet: 925 m² / 25 = 37 biler · 2,4 · 3 = 266 | 10 lyd: minst (200 − 92)/0,5 = 216. Etterklang tom 2,6 s, med ti personer 2,5 s, full 1,1 s.
   Slutten (står bare i kapittel 11) røpes ikke på forsiden, i ordlista, i kapittelnavnene eller i figurene før. Sporet som er lagt ut: reglene sier «person», elevene skriver «gjest».
   Tegnesakene deles gjennom BOKER["natur-yf"].v. Kapittel 1 står her, resten i natur-yfb.js og utover, ett kapittel per fil. */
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
const flytkort = (l, o = {}) => { const n = l.length, b = o.b || 640 / n - 22, h = o.h || 84, H = h + 8; return fig(n * (b + 26) - 26, H, l.map(([t, f], i) => R(i * (b + 26), 4, b, h, f, 8, 2) + TX(i * (b + 26) + b / 2, 4 + h / 2 + 6 - (t.split("\n").length - 1) * 11, t, { s: o.s || 18 }) + (i ? pil(i * (b + 26) - 24, 4 + h / 2, i * (b + 26) - 3, 4 + h / 2, S, 2.8) : "")).join(""), o.alt || l.map(x => x[0].replace(/\n/g, " ")).join(", så "), o.maks || 600); };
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
const TRE = "#c9a26b", TREM = "#a67f4c", MOERK = "#5d4630", LAAVE = "#a23a2c", LAAVEM = "#7d2a20", BETONG = "#cfccc4", STAAL = "#c5ced6", LYS = "#ffd76a", JORD = "#8a6a4f", LYSGRONN = "#b9d3a4", HAVRE = "#e9d9b0";
const boks = (x, y, b, h, t, f = "#fff", o = {}) => R(x, y, b, h, f, o.r ?? 7, o.w ?? 2) + TX(x + b / 2, y + h / 2 + (o.s || 18) * .34 - (String(t).split("\n").length - 1) * (o.s || 18) * .6, t, { s: o.s || 18, v: o.v || 600, f: o.f || S });
/* ---------- Staurene på låveveggen: ett tall per kapittel ---------- */
const STAUR = [["dører", 330], ["suppe", 360], ["buss", 300], ["gulv", 1400], ["luft", 240], ["strøm", 310], ["vann", 400], ["kjøling", 320], ["jordet", 266], ["lyd", 216]];
const staurer = (n, o = {}) => { const H = 330, B0 = 282, h = v => 18 + v / 420 * 196; let u = R(0, 0, 640, H, LAAVE, 5, 0) + seri(21, i => strek(`M${i * 32} 0V${H}`, LAAVEM, 2.2)) + R(0, B0, 640, H - B0, "#e8e2d4", 0, 0) + strek(`M0 ${B0}H640`, KULL, 2.4);
  STAUR.forEach(([navn, v0], i) => { const x = 34 + i * 63.6, v = (o.tall || {})[i] || v0, kjent = i < n, min = i === 9, hoy = v > 420 ? 236 : h(v), y = B0 - hoy;
    if (!kjent) { u += R(x - 7, B0 - 150, 14, 150, "none", 6, 2, "#e8b9ae", 'stroke-dasharray="5 6"') + TX(x, B0 + 30, "?", { s: 19 }); return; }
    u += P(`M${x - 7} ${B0}L${x - 6} ${rd(y + 8)}Q${x} ${rd(y - 8)} ${x + 6} ${rd(y + 8)}L${x + 7} ${B0}Z`, min ? ISBLA : i === o.lys ? LYS : TRE, 2, KULL) + strek(`M${x - 1} ${rd(y + 10)}V${B0 - 8}`, TREM, 1.4);
    if (v > 420) u += P(`M${x - 13} ${B0 - 120}l9 -9l8 9l9 -9v12l-9 9l-8 -9l-9 9Z`, LAAVE, 0) + strek(`M${x - 13} ${B0 - 120}l9 -9l8 9l9 -9M${x - 13} ${B0 - 108}l9 -9l8 9l9 -9`, KULL, 1.6);
    u += R(x - 27, y - 28, 54, 26, "#2c2e36", 3, 1.6, "#e9dfcb") + TX(x, y - 9, tall(v), { s: 17.5, f: "#fff" }) + TX(x, B0 + 30, navn, { s: 16.5, f: "#22272e" }); });
  if (n > 9) u += TX(34 + 9 * 63.6, B0 - h(216) - 38, "minst", { s: 17, f: "#fff" });
  return fig(640, H, u, o.alt || "Staurer mot en rød låvevegg. Hver staur er så høy som tallet den står for: " + STAUR.slice(0, n).map(([a, v], i) => `${a} ${(o.tall || {})[i] || v}${i === 9 ? " (det minste antallet)" : ""}`).join(", ") + (n < 10 ? ". Resten er ikke satt opp ennå" : ""), 620); };
/* ---------- Grunnplanen: 24 px per meter ---------- */
const grunnplan = (o = {}) => { const k = 24, X = m => 30 + m * k, Y = m => 48 + m * k; let u = R(X(0), Y(0), 24 * k, 12.5 * k, "#f3ead9", 0, 5) + seri(24, i => strek(`M${X(i + .5)} ${Y(0) + 4}V${Y(12.5) - 4}`, "#dccbab", 1));
  u += boks(X(0) + 6, Y(1.25), 4 * k - 6, 10 * k, "scene\n40 m²", "#dbe8f5", { r: 2 }) + boks(X(20), Y(0) + 5, 4 * k - 5, 12.5 * k - 10, "mat og\ngarde-\nrobe\n50 m²", "#fdf0c8", { r: 2 }) + TX(X(12), Y(6.4), "publikum\n210 m²", { s: 24, halo: "#f3ead9" });
  u += R(X(9), Y(12.5) - 5, 2.1 * k, 10, "#fff", 0, 0) + strek(`M${X(9)} ${Y(12.5)}l-26 38M${X(11.1)} ${Y(12.5)}l26 38`, S, 3) + pil(X(10.05), Y(11.6), X(10.05), Y(12.5) + 34, GRONN, 4) + TX(X(12.6), Y(12.5) + 30, "låveporten: 210 cm", { s: 18, a: "start" });
  u += R(X(16), Y(0) - 5, 1.2 * k, 10, "#fff", 0, 0) + strek(`M${X(17.2)} ${Y(0)}l12 -28`, S, 3) + pil(X(16.6), Y(1), X(16.6), Y(0) - 32, GRONN, 4) + TX(X(15.6), Y(0) - 16, "sidedøra: 120 cm", { s: 18, a: "end" });
  if (o.vifte) u += o.vifte(X, Y);
  return fig(636, 408, u, o.alt || "Låven sett ovenfra. Gulvet er 24 ganger 12,5 meter. Scenen på 40 kvadratmeter ligger i den ene enden, mat og garderobe på 50 i den andre. Publikum har 210 kvadratmeter imellom. Låveporten er 210 centimeter bred, sidedøra 120", 620); };
/* ---------- Låven sett forfra. Bredde 620, mønet i y = -470 ---------- */
const laavefront = (x, y, s, o = {}) => { const r = terning(o.fro || 1948), lys = o.lys !== false; const omriss = "M-310 0V-262L-344 -240L-352 -254L0 -478L352 -254L344 -240L310 -262V0Z";
  let u = P("M-310 0V-262L0 -462L310 -262V0Z", lys ? "#ffcf6b" : LAAVEM, 0);
  u += seri(31, i => { const px = -310 + i * 20, topp = q => -262 - (310 - Math.abs(q)) * .645, b = 17 + r() * 2.4, a = Math.min(0, 0), t1 = topp(px + 1), t2 = topp(px + b); const f = blande("8f3226", "a94333", r()); return P(`M${px + 1} 0V${rd(t1)}L${rd(px + b)} ${rd(t2)}V0Z`, f, 0); });
  u += P("M0 -478L352 -254L344 -240L0 -458L-344 -240L-352 -254Z", "#2f2b2c", 3, KULL) + strek("M-310 -262H310", "#4d1b14", 6);
  // glugge
  u += P("M-34 -352h68v64h-68Z", lys ? "#ffe49a" : "#3a1c16", 5, "#efe6d2") + strek("M0 -352v64M-34 -320h68", "#efe6d2", 5);
  return G(x, y, s, u + (o.port ? o.port() : "")); };
const blande = (a, b, t) => "#" + [0, 2, 4].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const folk = (x, y, s, f = "#1b1f2b", v = 0) => G(x, y, s, C(0, -92, 13, f, 0) + P("M-17 -74Q0 -84 17 -74L20 -34H12L10 0H-10L-12 -34H-20Z", f, 0) + (v ? strek(v > 0 ? "M14 -68L34 -92" : "M-14 -68L-34 -92", f, 7) : ""));
/* ---------- Forsiden: låven om kvelden, med lys mellom bordene ---------- */
const forside = () => { const r = terning(1987), id = "fyf", BK = 756; let u = `<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0e1730"/><stop offset=".6" stop-color="#2b3b63"/><stop offset="1" stop-color="#8a6f86"/></linearGradient><linearGradient id="${id}j" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5d6a4a"/><stop offset="1" stop-color="#20271f"/></linearGradient><radialGradient id="${id}g" gradientUnits="userSpaceOnUse" cx="500" cy="700" r="470"><stop offset="0" stop-color="#ffcf6b" stop-opacity=".75"/><stop offset=".5" stop-color="#f2a340" stop-opacity=".25"/><stop offset="1" stop-color="#f2a340" stop-opacity="0"/></radialGradient><linearGradient id="${id}p" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd98a" stop-opacity=".85"/><stop offset="1" stop-color="#ffd98a" stop-opacity="0"/></linearGradient><clipPath id="${id}c"><rect width="1000" height="1060" rx="10"/></clipPath></defs><g clip-path="url(#${id}c)">`;
  u += R(0, 0, 1000, 800, `url(#${id}h)`, 0, 0) + seri(70, () => C(r() * 1000, r() * 420, .9 + r() * 1.7, "#fff", 0, S, `opacity="${rd(.25 + r() * .6)}"`));
  u += P(`M-10 620C120 560 210 590 330 566C470 540 560 596 700 560C820 530 900 574 1010 548V800H-10Z`, "#1c2744", 0) + P(`M-10 690C160 640 300 676 480 650C660 628 840 676 1010 640V800H-10Z`, "#16203a", 0);
  u += R(0, BK - 8, 1000, 320, `url(#${id}j)`, 0, 0) + R(0, 230, 1000, 640, `url(#${id}g)`, 0, 0);
  // hjulspor og stubb
  u += [[-250, 60], [-150, 60], [520, -40], [430, -40]].map(([a, b]) => strek(`M${500 + a * .34 + b} ${BK + 4}C${500 + a * .7 + b} ${BK + 90} ${500 + a * 1.6} ${BK + 190} ${500 + a * 2.6} ${BK + 320}`, "#171c16", 13, 'opacity=".55"')).join("");
  u += seri(230, () => { const y = BK + 12 + Math.pow(r(), 1.3) * 290, x = r() * 1000, h = 5 + (y - BK) * .05; return strek(`M${rd(x)} ${rd(y)}l${rd((r() - .5) * 5)} ${rd(-h)}`, r() < .5 ? "#c7b06f" : "#8f9a63", 2, 'opacity=".6"'); });
  u += P(`M430 ${BK}H570L735 1070H265Z`, `url(#${id}p)`, 0);
  // låven
  const port = () => R(-70, -196, 140, 196, "#fff0bf", 0, 0) + R(-70, -196, 140, 60, "#ffe08c", 0, 0, S, 'opacity=".7"') + P("M-70 -196L-168 -206V12L-70 0Z", "#8f3226", 5, "#efe6d2") + strek("M-168 -206L-70 0M-70 -196L-168 12", "#efe6d2", 5) + P("M70 -196L168 -206V12L70 0Z", "#8f3226", 5, "#efe6d2") + strek("M168 -206L70 0M70 -196L168 12", "#efe6d2", 5) + folk(-26, 2, 1.02) + folk(18, 4, 1.08, "#262033", 1) + folk(46, 0, .92, "#2b2333");
  u += laavefront(500, BK, 1.12, { port });
  // staurene mot veggen
  u += [["a", 218, 148], ["b", 236, 168], ["c", 254, 132], ["d", 272, 226], ["e", 290, 116]].map(([, x, h], i) => P(`M${x - 5} ${BK + 6}L${x - 2} ${BK - h}Q${x + 3} ${BK - h - 10} ${x + 8} ${BK - h}L${x + 6} ${BK + 6}Z`, "#d8b780", 2, "#3a2a1a")).join("") + [["f", 716, 140], ["g", 734, 178], ["h", 752, 142], ["i", 770, 120], ["j", 788, 100]].map(([, x, h]) => P(`M${x - 5} ${BK + 6}L${x - 7} ${BK - h}Q${x - 3} ${BK - h - 10} ${x + 3} ${BK - h}L${x + 6} ${BK + 6}Z`, "#d8b780", 2, "#3a2a1a")).join("");
  // lyslenka
  const lenke = (x1, y1, x2, y2, d, n) => strek(`M${x1} ${y1}Q${(x1 + x2) / 2} ${(y1 + y2) / 2 + d} ${x2} ${y2}`, "#10131c", 3) + seri(n, i => { const t = (i + .5) / n, x = (1 - t) * (1 - t) * x1 + 2 * t * (1 - t) * (x1 + x2) / 2 + t * t * x2, y = (1 - t) * (1 - t) * y1 + 2 * t * (1 - t) * ((y1 + y2) / 2 + d) + t * t * y2; return C(x, y + 9, 17, "#ffd76a", 0, S, 'opacity=".28"') + C(x, y + 9, 7.5, "#fff0b8", 0); });
  u += strek(`M78 ${BK + 96}V${BK - 268}`, "#221a14", 11) + strek(`M930 ${BK + 90}V${BK - 262}`, "#221a14", 11) + lenke(78, BK - 262, 152, BK - 268, 30, 2) + lenke(848, BK - 268, 930, BK - 256, 30, 2) + lenke(152, BK - 268, 848, BK - 268, 0, 0);
  // folk på vei inn
  u += folk(404, BK + 62, 1.34, "#141824") + folk(352, BK + 78, 1.5, "#141824", -1) + folk(618, BK + 74, 1.46, "#141824") + folk(668, BK + 60, 1.3, "#141824") + folk(842, BK + 128, 1.8, "#0f131d");
  return fig(1000, 1060, u + "</g>", "En rød låve om kvelden. Lyset skinner ut mellom bordene og gjennom den åpne porten, og noen mennesker er på vei inn. Ti lange trestaurer står lent mot veggen", 1000); };
/* ---------- Kapittel 1: figurer ---------- */
const teipforsok = () => { const pl = (x, navn, m, f, stov, kg) => R(x, 34, 168, 40, f, 2, 2.2) + strek(`M${x + 8} 48h150M${x + 8} 61h120`, TREM, 1.4) + (stov ? seri(26, i => C(x + 10 + (i * 41) % 150, 38 + (i * 17) % 33, 1.8 + i % 3, "#8d8577", 0)) : "") + R(x + 64, 42, 40, 100, "#9aa3ab", 1, 1.8) + seri(6, i => strek(`M${x + 66} ${52 + i * 15}h36`, "#7e8890", 1.2)) + strek(`M${x + 84} 142V158M${x + 60} 172Q${x + 84} 142 ${x + 108} 172`, S, 2) + P(`M${x + 56} 172h56l-7 46h-42Z`, "#cfd6dd", 2.2) + P(`M${x + 58} 182h52l-1.5 9h-49Z`, "#d9c07a", 0) + TX(x + 84, 246, navn, { s: 19 }) + TX(x + 84, 22, m, { s: 17, v: 500 });
  return fig(600, 256, pl(4, "støvete", "plank 1", "#d8bf94", 1) + pl(216, "børstet", "plank 2", TRE) + pl(428, "vasket og tørr", "plank 3", "#dfc08d"), "Tre planker festet i lufta. Under hver henger en stripe teip med en bøtte sand i. Planke 1 er støvete, planke 2 er børstet og planke 3 er vasket og tørr", 560); };
const teipgraf = () => soylediagram([["støvete", 400, "#d8bf94"], ["børstet", 1000, TRE], ["vasket og tørr", 1600, "#8fb6d6"]], { xn: "", yn: "gram før teipen slapp (snitt av tre)", b: 460, h: 256, alt: "Søylediagram. Støvete planke 400 gram, børstet 1000 gram, vasket og tørr 1600 gram", maks: 430 });
const isvann = () => fig(250, 250, P("M56 40H194L182 236H68Z", "#eef6fa", 2.6) + P("M60 92H190L182 236H68Z", "#cfe5f0", 0) + [[84, 108, 8], [128, 100, -14], [158, 118, 22], [98, 146, -20], [142, 150, 10], [116, 186, 28], [156, 192, -8], [90, 200, 12]].map(([x, y, v]) => R(x - 15, y - 14, 30, 28, "#f8fcfe", 5, 1.6, "#7fb0c8", `transform="rotate(${v} ${x} ${y})"`)).join("") + strek("M130 210V30", "#8b96a0", 6) + R(86, 2, 88, 46, "#2c2e36", 7, 2.2) + R(94, 9, 72, 31, "#cfe3c8", 3, 1.4) + TX(130, 32, "1,8 °C", { s: 20, f: "#1c2a1a" }), "Et glass med is og vann. Et digitalt termometer står i glasset og viser 1,8 grader", 210);
const suppegraf = () => diagram({ x: [0, 60, 10], y: [0, 100, 20], xn: "minutter", yn: "temperatur (°C)", b: 470, h: 290, L: 46, serier: [{ p: [[0, 80], [10, 76], [20, 72], [30, 69], [40, 66], [50, 63], [60, 60]], f: ROD, glatt: false, navn: "med lokk", sted: [46, 73] }, { p: [[0, 80], [10, 70], [20, 62], [30, 56], [40, 51], [50, 47], [60, 43]], f: BLA, glatt: false, navn: "uten lokk", sted: [42, 38] }], ekstra: (X, Y) => strek(`M${X(0)} ${Y(60)}H${X(60)}`, S, 2, 'stroke-dasharray="6 6"') + TX(X(7), Y(60) + 20, "60 °C", { s: 16, halo: "#fff" }), alt: "To kurver for temperaturen i suppe fra 0 til 60 minutter. Med lokk synker den fra 80 til 60 grader. Uten lokk synker den fra 80 til 43 grader. En stiplet linje viser 60 grader" });
const matrise = ting => { const k = 84, x0 = 104, y0 = 8; let u = ""; for (let s = 1; s <= 5; s++) for (let a = 1; a <= 5; a++) { const v = s * a, f = v >= 15 ? "#e98f7c" : v >= 6 ? "#fbe7a8" : "#d9ead2"; u += R(x0 + (a - 1) * (k + 4), y0 + (5 - s) * 58, k, 54, f, 4, 1.4) + TX(x0 + (a - 1) * (k + 4) + 12, y0 + (5 - s) * 58 + 19, v, { s: 15, v: 500, f: "#4a4f57" }); }
  u += [1, 2, 3, 4, 5].map(v => TX(x0 - 14, y0 + (5 - v) * 58 + 34, v, { s: 19, a: "end" }) + TX(x0 + (v - 1) * (k + 4) + k / 2, y0 + 5 * 58 + 18, v, { s: 19 })).join("") + `<text transform="translate(22 ${y0 + 145}) rotate(-90)" font-size="18" font-weight="600" text-anchor="middle" fill="${S}">sannsynlighet (S)</text>` + TX(x0 + 220, y0 + 5 * 58 + 44, "konsekvens (K)", { s: 18 });
  u += ting.map(([s, a, t]) => C(x0 + (a - 1) * (k + 4) + 54, y0 + (5 - s) * 58 + 29, 17, "#2c2e36", 0) + TX(x0 + (a - 1) * (k + 4) + 54, y0 + (5 - s) * 58 + 36, t, { s: 19, f: "#fff" })).join("");
  return fig(552, 356, u, "Risikomatrise med fem ganger fem ruter. Sannsynlighet oppover og konsekvens bortover. " + ting.map(([s, a, t]) => `${t}: S ${s} og K ${a}, risikotall ${s * a}`).join(". "), 540); };
const tiltakstrapp = () => { const l = [["1 Fjern faren", "vannbasert i stedet for løsemiddel", "#cfe3cf"], ["2 Sperr den inne", "deksel, rekkverk, avsug, jordfeilvern", "#e2ecd5"], ["3 Endre måten vi gjør det på", "opplæring, rydding, to som går sammen", "#fdf0c8"], ["4 Verneutstyr", "hjelm, briller, hansker, maske", "#fbe3d6"]]; return fig(640, 292, l.map(([a, b, f], i) => R(i * 34, i * 72, 640 - i * 68, 70, f, 5, 2) + TX(320, i * 72 + 29, a, { s: 20 }) + TX(320, i * 72 + 54, b, { s: 17, v: 500 })).join(""), "En omvendt pyramide med fire lag. Øverst og bredest: 1 fjern faren. Så 2 sperr den inne, 3 endre måten vi gjør det på, og nederst og smalest 4 verneutstyr", 600); };
const kanne = () => fig(640, 384, P("M20 74Q20 50 44 50H96V22H170V50H206Q232 50 232 76V352Q232 376 208 376H44Q20 376 20 352Z", "#dfe6ea", 3) + R(90, 4, 86, 26, "#c4402f", 4, 2.4) + strek("M50 74C40 74 40 74 40 92V150", "#b9c3cc", 9) + R(38, 164, 176, 176, "#fff", 4, 2.2) + TX(126, 196, "ALKARENS 40", { s: 20 }) + TX(126, 218, "til gulv og fett", { s: 16, v: 500 }) + inn(F.fare("etsende", { b: 60 }), 60, 232, 66, 66) + TX(168, 272, "FARE", { s: 19, f: ROD }) + seri(3, i => strek(`M54 ${308 + i * 10}h${142 - i * 22}`, GRA, 2.4))
  + [[196, 40, "handelsnavnet, det du søker på i\nstoffkartoteket"], [262, 116, "faresymbolet: hva slags fare"], [270, 180, "varselordet: FARE er verre enn\nADVARSEL"], [308, 256, "H: Gir alvorlige etseskader på hud\nog øyne.\nP: Benytt vernehansker og\nvernebriller."]].map(([y1, y2, t], i) => strek(`M${[204, 126, 196, 198][i]} ${y1 - 6}L262 ${y2 - 6}`, S, 1.8) + C([204, 126, 196, 198][i], y1 - 6, 3.6, S, 0) + TX(270, y2, t, { s: 18, a: "start", v: 500 })).join(""), "En kanne med etikett. Piler peker på handelsnavnet Alkarens 40, faresymbolet for etsende, varselordet FARE, og H- og P-setningene nederst", 620);
const datablad = () => { const n = ["hva det er", "farer", "innhold", "førstehjelp", "brann", "søl", "lagring", "vern", "egen-\nskaper", "reaktivt?", "giftighet", "miljø", "avfall", "transport", "regler", "annet"], viktig = { 2: 1, 4: 1, 5: 1, 6: 1, 7: 1, 8: 1, 13: 1 }; return fig(640, 330, n.map((t, i) => { const x = (i % 4) * 160, y = Math.floor(i / 4) * 82; return R(x, y, 154, 76, viktig[i + 1] ? "#fdf0c8" : "#f3f3ef", 6, viktig[i + 1] ? 2.6 : 1.4) + TX(x + 22, y + 30, i + 1, { s: 21 }) + TX(x + 84, y + (t.includes("\n") ? 36 : 47), t, { s: 18, v: viktig[i + 1] ? 700 : 500 }); }).join(""), "De 16 punktene i et sikkerhetsdatablad i et rutenett. Punkt 2 farer, 4 førstehjelp, 5 brann, 6 søl, 7 lagring, 8 vern og 13 avfall er fremhevet", 610); };
const ORD = {
  "absorpsjonsareal": "Hvor mye lyd et rom tar opp, regnet om til kvadratmeter som tar alt.",
  "allergen": "Stoff i mat eller produkter som noen reagerer allergisk på.",
  "amplitude": "Hvor kraftig en bølge svinger.",
  "antibiotika": "Medisin mot bakterier. Virker ikke på virus.",
  "avviker": "En måling som er helt annerledes enn de andre.",
  "bakterie": "Levende organisme som er én celle uten kjerne.",
  "base": "Stoff som gir pH over 7 i vann.",
  "basestasjon": "Antennen mobilen snakker med.",
  "bit": "En null eller en ener.",
  "bølgelengde": "Avstanden fra en bølgetopp til den neste.",
  "desibel": "Måleenhet for lydnivå (dB).",
  "digitalt": "Gjort om til tall.",
  "effekt": "Energi per sekund. Måles i watt.",
  "eutrofiering": "For mye næring i vannet, så algene tar over.",
  "enzym": "Protein som får en reaksjon i levende celler til å gå fort.",
  "etterklangstid": "Tida det tar før lyden har sunket 60 dB.",
  "feilkilde": "Noe som kan gjøre en måling gal.",
  "fossilt": "Laget av planter og dyr som levde for millioner av år siden.",
  "foton": "En pakke med elektromagnetisk stråling.",
  "fotosyntese": "Planter lager sukker av vann og karbondioksid med energi fra lys.",
  "frekvens": "Antall svingninger per sekund. Måles i hertz.",
  "gjæring": "Mikrober gjør sukker om til andre stoffer uten å bruke oksygen.",
  "HACCP": "En metode for å finne og styre det som kan gå galt med mat.",
  "hypotese": "Et svar du tror på før du har undersøkt.",
  "interferens": "Bølger som møtes og forsterker eller slukker hverandre.",
  "internkontroll": "Bedriftens eget system for å følge reglene og rette feil.",
  "ioniserende stråling": "Stråling som kan slå løs elektroner fra atomer.",
  "jordvern": "Å ta vare på jord som kan brukes til mat.",
  "kalibrere": "Å kontrollere et måleutstyr mot noe du vet er riktig.",
  "kantsone": "Stripe med planter mellom åker eller hogstfelt og vann.",
  "konsentrasjon": "Hvor mye av et stoff det er i en blanding.",
  "korrosjon": "Metall som reagerer med omgivelsene og brytes ned, som rust.",
  "kretsløp": "Når stoffer går i ring og brukes om igjen.",
  "kryptere": "Å gjøre en melding uleselig for andre enn mottakeren.",
  "kryssmitte": "Når mikrober flyttes fra rå mat til mat som er klar til å spises.",
  "legering": "Blanding av et metall og andre grunnstoffer.",
  "livsløp": "Alt som skjer med et produkt fra råvare til avfall.",
  "massetetthet": "Hvor mye en viss mengde av et stoff veier, for eksempel per kubikkmeter.",
  "minimumsloven": "Det stoffet det er minst av i forhold til behovet, bestemmer veksten.",
  "modulasjon": "Å endre en bølge i takt med det den skal fortelle.",
  "mold": "Mørk jord laget av døde planter og dyr.",
  "motstand": "Hvor mye noe bremser den elektriske strømmen. Måles i ohm.",
  "normalflora": "Mikrobene som alltid bor på og i kroppen.",
  "pH": "Tall for hvor surt eller basisk noe er.",
  "resistent": "Tåler en medisin som pleide å virke.",
  "risikotall": "Sannsynlighet ganger konsekvens.",
  "sensor": "Del som måler noe og gjør det om til et signal.",
  "sikkerhetsdatablad": "Dokument med 16 punkter om et farlig kjemisk produkt.",
  "sikring": "Bryter strømmen når den blir for sterk.",
  "smittekjede": "De fem leddene som må henge sammen for at noen skal bli smittet.",
  "spenning": "Det som driver den elektriske strømmen. Måles i volt.",
  "sporer": "Hvileform av noen bakterier som tåler koking.",
  "syre": "Stoff som gir pH under 7 i vann.",
  "tensid": "Stoff med en ende som liker vann og en som liker fett. Finnes i såpe.",
  "vaksine": "Øver opp forsvaret i kroppen uten at du blir syk.",
  "varmeledning": "Varme som går gjennom et stoff.",
  "virkningsgrad": "Hvor stor del av energien som gjør den nytten du vil ha.",
  "virus": "Arvestoff i en kappe. Må inn i en levende celle for å lage flere."
};
const V = { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, LILLA, TRE, TREM, MOERK, LAAVE, LAAVEM, BETONG, STAAL, LYS, JORD, LYSGRONN, HAVRE, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, boks, STAUR, staurer, grunnplan, laavefront, blande, folk, matrise };

bok("natur-yf", {
  navn: "Naturfag yrkesfag", under: "Tallet på døra", fag: ["natur"], trinn: 11, kurs: "Yrkesfag", sett: ["natur-yf"], tegn: ["stoff", "celle", "fysikk", "kropp", "jord", "kjemi", "bolger", "natur"], v: V, forside,
  om: "En gammel låve skal fylles med folk én eneste kveld. Hvor mange kan slippe inn?\n\nTi elever, én fra hvert yrkesfag på VG1, får hvert sitt svar. Den som kan dører, får ett tall. Den som kan suppe, får et annet. Luft, strøm, gulv, vann, lyd og jord har også noe å si, og de er ikke enige.\n\nBoka tar for seg naturfaget du møter på verkstedet, kjøkkenet, salongen, byggeplassen, sykehjemmet, gården og bak miksebordet. Etter hvert kapittel spikres det opp ett tall til på låveveggen.",
  bruk: "Boka er for alle de ti yrkesfaglige programmene på VG1. Kapittel 1, 2 og 3 gjelder alle. Resten er delt mellom programmene, og i begynnelsen av kapittel 1 ser du hvilke kapitler som er dine. De andre kan du lese likevel. På en arbeidsplass er det sjelden bare ett fag i rommet.\n\nHver del har forklaringer, eksempler og oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Gå videre når det sitter. Kapitlene ender med «Test deg selv», der du selv må finne ut hva oppgavene handler om. Det siste kapitlet handler om vurdering og eksamen. Skriv svarene i din egen bok. Fasiten står bakerst, sammen med en ordliste.\n\n**Hva som er ekte.** Skolen, gården, festivalen og de ti elevene er funnet på. Det samme er målingene deres, og de er laget så du kan øve. Reglene, grenseverdiene og de vanlige fagtallene er ekte. Tall som endrer seg, som priser og statistikk, har årstall. Lover og forskrifter er slik de var i desember 2026. Skal du bruke en regel på jobb, slår du den opp på nytt.\n\n**Hvem som bestemmer.** Elevene regner ut forslag. Hvor mange som virkelig får være i et lokale, avgjøres av fagfolk, kommunen og brannvesenet. Det gjelder deg også.",
  ord: ORD
}, () => [

/* ==================== 1 JOBB TRYGT OG FINN SVAR ==================== */
{ navn: "Jobb trygt og finn svar", f: grunnplan(),
  laer: ["gjøre noe du lurer på i yrket ditt, om til et spørsmål du kan undersøke", "måle riktig, finne feilkilder og trekke en konklusjon som holder", "vurdere risiko og velge tiltak i riktig rekkefølge", "lese faresymboler og finne fram i et sikkerhetsdatablad"],
  inn: [
    `Mandag 17. august 2026, første skoledag. Ti elever ved Staurmo videregående skole står i en tom låve og ser opp. De går på hvert sitt program. Ingen av dem kjenner hverandre.

Låven tilhører Gudrun Staurmo. Hun er 78 år. Det siste høylasset ble kjørt inn i 1987, og siden har det bodd svaler her. Nå låner hun den bort for én kveld, lørdag 14. november, til en festival som skal hete «Siste lass». Hun har stilt ett vilkår.

«Den skal stå igjen når dere går.»

Rektor har også ett. Før noen får selge en eneste billett, vil hun ha et tall: Hvor mange mennesker kan være her inne? Ikke cirka. Et tall med en begrunnelse, som kan legges fram for kommunen og brannvesenet.`,
    { f: fig(520, 316, G(260, 312, .64, laavefront(0, 0, 1, { lys: false, port: () => P("M-70 -196H70V0H-70Z", "#5d1f17", 4, "#efe6d2") + strek("M-70 -196L0 0M70 -196L0 0M0 -196V0", "#efe6d2", 4) })) + strek("M10 312H510", KULL, 3), "Låven i dagslys, sett forfra. Rød kledning, stor port med hvite kryss, og en liten glugge under mønet", 420) },
    `«Det kommer vel an på hvor mye mat det er», sier Hodan, som går på restaurant- og matfag.

«Det kommer an på dørene», sier Tiril fra bygg.

«Lufta», sier Mathias fra helse, og nyser.

De har rett alle sammen. Det er det som er problemet.

### Ti tall

Løsningen blir at hvert fag regner ut sitt eget. Hvor mange slipper ut av dørene? Hvor mange kan få mat? Hvor mange tåler gulvet, sikringene, jordet? Hvert svar skrives med kritt på en gammel hesjestaur og settes mot veggen. Når alle ti står der, skal ett tall males på døra.

Det er slik det foregår på en ordentlig arbeidsplass også. Ingen kan alt. Men alle må kunne regne på sitt og forklare det for noen som ikke kan det.

### Hvilke kapitler er dine?

De tre første kapitlene gjelder alle programmene. Så har hvert program to mål til. Finn ditt:`,
    { tab: [["Program", "Dine egne kapitler"], ["Bygg- og anleggsteknikk", "4 og 5"], ["Elektro og datateknologi", "6, og del B i kapittel 5"], ["Frisør, blomster, interiør og eksponeringsdesign", "7, og del B og C i kapittel 3"], ["Helse- og oppvekstfag", "7, og del A og B i kapittel 8"], ["Håndverk, design og produktutvikling", "4, og del B og C i kapittel 3"], ["Informasjonsteknologi og medieproduksjon", "10"], ["Naturbruk", "9"], ["Restaurant- og matfag", "7, og del C og D i kapittel 8"], ["Salg, service og reiseliv", "3, mest del B, C og D"], ["Teknologi- og industrifag", "4, og del D og E i kapittel 6"]], t: "Kapittel 1, 2 og 3 er for alle. Oversikten følger læreplanen i naturfag (NAT01-05)." }
  ],
  del: [
  { navn: "Et spørsmål som kan få svar", ferd: ["nfy-problemstilling"], antall: [1, 1, 1, 0, 0], inn: [
    `Første forsøk går galt på en måte alle kjenner igjen. Ivar skal legge lydkabler over låvegulvet, og kabler på gulv må teipes, ellers snubler noen. Han bruker en hel rull gaffateip. Neste morgen ligger teipen løst oppå plankene som et bånd.

«Dårlig teip», sier Ivar.

«Dårlig gulv», sier Wiktoria.

Begge er meninger. De kan krangle om det til november. Eller de kan spørre på en måte som gir svar.

### Fra tema til problemstilling

«Teip» er et **tema**, altså et område. En **problemstilling** er et presist spørsmål du kan svare på ved å måle, telle eller sammenligne.`,
    { tab: [["Tema", "Problemstilling"], ["Teip", "Hvor mye mer holder gaffateip på en børstet planke enn på en støvete?"], ["Hårfarge", "Hvor mange vask tåler en rød toning før vi ser forskjell?"], ["Kundemottak", "Kjøper flere en kaffe til når den står ved kassa enn ved inngangen?"], ["Sveising", "Hvordan virker rust på platen inn på hvor mye en sveis tåler?"]], t: "Samme område, men bare høyre side kan undersøkes." },
    `Legg merke til hva spørsmålene til høyre har til felles. Du kan se for deg hva du skal gjøre på mandag. Før du bestemmer deg, sjekker du fem ting:

1. Kan jeg måle eller telle svaret? Ellers får du bare en ny mening.
2. Er det smalt nok? Én ting om gangen gir et klart svar.
3. Har jeg utstyr og tid?
4. Er det trygt, og er det greit for dem som er med?
5. Vet jeg ikke svaret fra før?

Får du nei på ett av dem, endrer du spørsmålet nå. Det er mye billigere enn å oppdage det etter to uker.

### Gjett, men si hvorfor

Så lager du en **hypotese**: et svar du tror på, med en grunn. Wiktoria skriver: *Jeg tror teipen holder mer på en børstet planke, fordi limet fester seg i støvet og ikke i treet når planken er støvete.*

Ordet *fordi* gjør jobben. Uten det er det en gjetning. Med det kan forsøket fortelle om du har forstått noe. Viser det seg at teipen slipper like fort på den rene planken, er hypotesen feil, og da vet du mer enn du gjorde i går.

### Endre én ting`,
    { f: teipforsok(), t: "Samme teip, samme lengde, samme trykk. Bare planken er behandlet forskjellig. Så helles sand i bøtta til teipen slipper." },
    `I et forsøk skiller vi mellom tre slags ting:

- **Uavhengig variabel** er det du endrer. Her er det hvordan planken er behandlet.
- **Avhengig variabel** er det du måler. Her er det massen av sand når teipen slipper.
- **Kontrollvariabler** er alt som skal være likt: typen teip, 10 cm lengde, samme tresort, samme temperatur, like lang tid på å feste seg.

Endrer du to ting på én gang, mister du svaret. Bruker Wiktoria ny teip på den rene planken og gammel på den støvete, vet hun ikke om det var teipen eller støvet som virket.`,
    { eks: "Emil vil undersøke dette: «Folk kjøper mer når det er hyggelig i butikken.» Gjør det om til en problemstilling med variabler.", navn: "Mønstersvar: fra påstand til plan", los: ["**Gjør ordene målbare.** «Hyggelig» kan være så mye. Emil velger musikk. «Mer» kan være kroner per kunde.", "**Problemstilling:** Handler kundene i skolens kantinebutikk for flere kroner når det er rolig musikk på, enn når det er stille?", "**Uavhengig variabel:** musikk eller ikke.", "**Avhengig variabel:** kroner per kunde, lest av kassa.", "**Holder likt:** varene, prisene, ukedagen, klokkeslettet og hvem som står i kassa.", "**Hypotese:** Kundene handler for mer med musikk, fordi de blir lenger i butikken.", "**Er det greit?** Ja. Ingen blir filmet eller registrert med navn."] },
    `### Velg metode etter spørsmålet

Et forsøk er ikke alltid riktig. Metoden skal passe til det du vil vite, og du skal kunne si hva den *ikke* kan svare på.`,
    { tab: [["Metode", "Passer når du vil vite", "Kan ikke svare på"], ["Forsøk", "om én ting virker inn på en annen", "om det er slik ute på jobben også"], ["Måling", "hvordan noe er akkurat nå, som støyen i verkstedet", "hvorfor det er slik"], ["Spørreskjema", "hva folk sier at de mener eller gjør", "hva de faktisk gjør"], ["Intervju", "hvordan én fagperson tenker", "hva alle i yrket tenker"]] },
    { gjor: "Gå gjennom et verksted, et kjøkken eller en salong på skolen med blokk i hånda. Skriv ned fem ting du lurer på, uten å tenke på om de er lure. Velg så to, og gjør dem om til problemstillinger med uavhengig og avhengig variabel. Bytt med en fra et annet program og prøv de fem spørsmålene på hverandres.", navn: "Fem ting du lurer på" }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på et tema og en problemstilling? Bruk «batterier» som eksempel.", svar: "Et tema er et område, for eksempel «batterier». En problemstilling er et presist spørsmål som kan undersøkes, for eksempel: Hvor mange skruer får vi satt inn på én lading når det er 20 °C, og når det er −5 °C?" },
    { grad: 2, sp: "En elev undersøker om blomster holder seg lenger i kaldt vann enn i lunkent. Hva er uavhengig variabel, hva er avhengig variabel, og nevn tre ting som må være like.", svar: "Uavhengig: temperaturen på vannet. Avhengig: hvor mange dager blomstene holder seg.\nLikt: samme slags blomst fra samme levering, like lang stilk, like mye vann, samme vase, samme rom." },
    { grad: 3, sp: "Finn feilen i dette forsøket: «Vi vasket gulvet på kjøkkenet med middel A på mandag og gulvet på gangen med middel B på fredag. Gangen ble renest. B er best.»", svar: "Tre ting er endret samtidig: middelet, gulvet og dagen. Gulvet i gangen kan ha vært renere fra før. De må bruke begge midlene på samme slags gulv, like skittent, samme dag, og avgjøre på forhånd hvordan «rent» skal måles." },
    { grad: 4, sp: "Lag en problemstilling fra ditt eget program, og prøv den på de fem spørsmålene i teksten. Skriv svaret på hvert av dem, og endre problemstillingen hvis du må.", svar: "For eksempel fra helse- og oppvekstfag: Hvor lang tid bruker elevene i klassen på håndvask når det henger en plakat over vasken, sammenlignet med når det ikke gjør det?\n1. Ja, tid i sekunder. 2. Ja, bare plakaten endres. 3. Ja, stoppeklokke og to dager. 4. Ja, men folk skal vite at de er med. Da vasker de seg kanskje lenger enn vanlig, så jeg må si fra uten å si hva jeg måler. 5. Nei, jeg vet ikke svaret.\nEt godt svar viser at minst ett av spørsmålene førte til en endring." },
    { grad: 5, sp: "Wiktorias hypotese var at limet fester seg i støvet og ikke i treet. Forsøket kan vise at teipen holder dårligere på støvete planker, uten at forklaringen er riktig. Lag et nytt forsøk som prøver selve *forklaringen*.", svar: "Eksempler:\n1. Se på limsiden av teipen etter at den har sluppet. Sitter støvet på teipen, stemmer det med forklaringen. Vei teipen før og etter.\n2. Strø kjente mengder støv på rene planker (0, 1, 2 og 4 gram). Stemmer forklaringen, skal teipen holde dårligere jo mer støv det er, og den skal holde godt igjen når støvet er tørket bort.\n3. Prøv en annen forklaring: At den støvete planken også er fuktigere. Mål fukt i begge.\nPoenget er at samme resultat kan ha flere årsaker. Et godt forsøk skiller mellom dem." }
  ] },

  { navn: "Måle riktig og vise det du fant", ferd: ["nfy-metode"], antall: [1, 1, 1, 0, 0], inn: [
    `Et måleresultat er alltid et tall *og* en enhet. «Temperaturen var 4» kan bety at melka er trygg. Eller at noen målte i kjøkkenets lengde.

Men hvordan vet du at tallet stemmer?`,
    { f: isvann(), t: "Knust is og vann holder 0 °C så lenge det er is igjen.", side: true },
    `På kjøkkenet på skolen har Hodan lært å prøve termometeret i **isvann**. Knust is og litt vann i et glass, rør rundt, vent et par minutter. Så lenge is og vann er sammen, er temperaturen 0 °C. Det er en fast egenskap ved vannet.

Hennes termometer viser 1,8 °C. Da viser det 1,8 grader for mye, også når det står i kjøleskapet. Leser hun av 4 °C der, er det egentlig omtrent 2.

Å prøve et måleinstrument mot noe du vet svaret på, heter å **kalibrere**. Verksteder gjør det med momentnøkler, sykehus med vekter og elektrikere med multimetre.

### To slags feil

Termometeret til Hodan bommer like mye hver gang, og alltid samme vei. Det er en **systematisk feil**. Den blir ikke borte om du måler hundre ganger. Du må finne den og rette den.

**Tilfeldige feil** går litt opp og litt ned: Du starter stoppeklokka et tidels sekund for sent, eller sanden renner litt ujevnt. De jevner seg ut når du måler flere ganger og tar **gjennomsnittet**.`,
    { f: F.bilde("usikkerhet", { navn: true, anim: false }), t: "Treff som ligger tett, men på feil sted, er en systematisk feil. Treff som er spredt rundt midten, er tilfeldige feil." },
    { eks: "Wiktoria og Ivar prøvde teipen tre ganger på hver planke. Den børstede ga 900 g, 1100 g og 1000 g. Regn ut gjennomsnittet.", los: ["Legg sammen: $900+1100+1000=3000$ g.", "Del på antall målinger: $\\frac{3000}{3}=1000$ g.", "Skriv det med enhet: Teipen slapp i snitt ved 1000 g, altså 1 kg."] },
    `På den vaskede planken fikk de 1500, 1700 og 1600 gram. Men først hadde de fått 200. Et tall som er helt annerledes enn de andre, kalles en **avviker**.

Det er fristende å stryke det og late som ingenting. Ikke gjør det. Spør hva som skjedde. De hadde vært utålmodige, og planken var fortsatt våt. De tørket den, målte på nytt og skrev begge deler i loggen. Dermed fant de også ut noe nyttig: Våte planker er like håpløse som støvete.

### Les av rett`,
    { f: F.bilde("avlesing", { navn: true, anim: false }), t: "Ha øyet i høyde med væska, og les av nederst i buen. Ser du skrått ovenfra, leser du for mye.", side: true },
    `En **feilkilde** er noe som kan gjøre resultatet skjevt. Den kan sitte i utstyret, i måten du arbeider på, eller i **utvalget**: hvem eller hva du har undersøkt. Spør du bare kompisene dine om festivalen, får du vite hva kompisene dine mener.

Å skrive opp feilkildene er ikke å innrømme at arbeidet er dårlig. Det er det som gjør at andre kan stole på det.`,
    { tab: [["Feilkilde", "Hva du gjør med den"], ["Vekta viser 3 g når den er tom", "Nullstill før hver måling"], ["Du trykker hardere på noen av teipbitene", "Rull over alle med samme kjevle"], ["Bare én planke av hvert slag", "Bruk tre av hvert slag"], ["Du vet hvilket svar du håper på", "La en annen lese av, uten å vite hvilken planke det er"]] },
    `### Velg riktig diagram

Skal du *sammenligne ting*, bruker du søyler. De tre plankene er tre adskilte ting. Skal du vise hvordan noe *endrer seg jevnt*, for eksempel over tid, bruker du en linje.`,
    { rad: [{ f: teipgraf(), t: "Tre slags planker: søyler." }, { f: suppegraf(), t: "Temperatur over tid: linje. Suppa var 80 °C da den ble satt fram." }] },
    { tenk: "Varm mat som står framme, skal holde over 60 °C. Hvor lenge kan suppa i diagrammet stå uten lokk før den er under grensen? Og med lokk?", svar: "Uten lokk går kurven under 60 °C etter litt over 20 minutter (den er 62 °C ved 20 minutter og 56 °C ved 30). Med lokk er den nede i 60 °C etter en time." },
    `### Konklusjonen skal ikke love for mye

En **konklusjon** svarer på problemstillingen, og bare den. Den bygger på tallene dine, og den sier hvor de gjelder.`,
    { feil: "«Gaffateip holder fire ganger så godt når man vasker først.»", rett: "«På våre låveplanker holdt teipen i snitt 1600 g på vasket og tørt tre og 400 g på støvete, altså fire ganger så mye. Vi prøvde bare én slags teip, i ro, og bare den første timen.» Leseren får både svaret og grensene for det." },
    { eks: "Skriv ferdig resultatdelen fra teipforsøket: resultat, feilkilder og konklusjon.", navn: "Mønstersvar: å avslutte en rapport", los: ["**Resultat:** Teipen slapp i snitt ved 400 g på støvete planke, 1000 g på børstet og 1600 g på vasket og tørr. Tre målinger av hver.", "**Avviker:** Én måling på vasket planke ga 200 g. Planken var våt. Målingen er tatt om igjen.", "**Feilkilder:** Vi trykket teipen fast for hånd, så trykket kan ha variert. Sanden ble helt i med skje, så vi kan ha bommet med omtrent 20 g.", "**Konklusjon:** Hypotesen ble støttet. Teipen holdt 2,5 ganger så mye på børstet som på støvete planke ($1000:400=2{,}5$).", "**Hva vi gjør med det:** Alle kabelganger børstes og tørkes før vi teiper. Vi prøver én stripe i et døgn før vi stoler på den."] },
    { snakk: "En leverandør viser et diagram der teipen deres er «dobbelt så sterk som konkurrenten». Hva vil dere vite før dere bestiller?" }
  ], oppg: [
    { grad: 1, sp: "Ta gjennomsnittet av 42, 45 og 48 minutter.", svar: "(42 + 45 + 48) : 3 = 135 : 3 = 45 minutter." },
    { grad: 2, sp: "Søyler eller linje?\na) Temperaturen i et kjølerom gjennom ett døgn\nb) Hvor mange kunder som valgte tre ulike slags kaffe\nc) Støyen fra fire ulike maskiner\nd) Hvor mye et batteri har igjen etter 0, 1, 2 og 3 timer", svar: "a) linje\nb) søyler\nc) søyler\nd) linje" },
    { grad: 3, sp: "Et termometer viser 1,2 °C i isvann. Kjøleskapet viser 5,0 °C med samme termometer. Hva er temperaturen trolig? Er kjøleskapet under grensen på 4 °C?", svar: "Termometeret viser 1,2 °C for mye. 5,0 − 1,2 = 3,8 °C. Kjøleskapet er så vidt under grensen, men så nær at det bør stilles kaldere. (Vi regner med at feilen er den samme ved 4 °C som ved 0 °C.)" },
    { grad: 4, sp: "Fem målinger av tida det tar å bytte et hjul: 312 s, 298 s, 305 s, 611 s og 301 s.\na) Hvilken måling er en avviker?\nb) Regn ut gjennomsnittet med og uten den.\nc) Hvilket tall ville du gitt en kunde som lurer på hvor lang tid det tar? Forklar.", svar: "a) 611 s.\nb) Med: (312 + 298 + 305 + 611 + 301) : 5 = 1827 : 5 = 365,4 s. Uten: 1216 : 4 = 304 s.\nc) Vanligvis rundt 300 s, altså 5 minutter. Men én av fem ganger tok det dobbelt så lang tid. Finn ut hvorfor: Satt en bolt fast, vil det skje igjen. En ærlig beskjed er «omtrent fem minutter, men opp mot ti hvis bolten sitter fast»." },
    { grad: 5, sp: "En annonse sier: «9 av 10 frisører anbefaler vår sjampo.» Under står det med liten skrift: «Undersøkelse blant 20 salonger som bruker våre produkter.» Pek på minst tre svakheter, og beskriv en undersøkelse du ville ha stolt mer på.", svar: "Svakheter: Utvalget er lite (20 salonger). Det er skjevt, for alle bruker produktene fra før. Vi vet ikke hva de ble spurt om, eller hva de sammenlignet med. Firmaet har selv laget undersøkelsen og tjener på svaret.\nBedre: Trekk ut mange salonger tilfeldig, la frisørene prøve to sjampoer i like flasker uten navn på samme slags hår, og la dem gi poeng etter faste punkter. Noen uten økonomisk interesse bør gjøre det, og alle svarene bør legges fram, også de dårlige." }
  ] },

  { navn: "Se faren før den ser deg", ferd: ["nfy-risiko"], antall: [1, 1, 1, 0, 0], inn: [
    `I 2025 døde 30 mennesker på jobb i norsk arbeidsliv på land. Åtte døde i trafikken, og sju ble klemt, de fleste av maskiner og utstyr. Tallene kommer fra Arbeidstilsynet, som også fikk melding om nesten 2200 andre arbeidsulykker det året.

Nesten alle hadde gjort det samme mange ganger før uten at det gikk galt. Det er nettopp det som er vanskelig med risiko: Erfaringen din sier at det går bra, helt til den dagen.

### Fare og risiko er ikke det samme

En **fare** er noe som *kan* skade: en skarp kniv, et løst gulvbord, en stige. **Risiko** er mer. Den sier både hvor *sannsynlig* det er at noe skjer, og hvor alvorlig **konsekvensen** blir.

En brukket blyant skjer ofte og betyr lite. En hånd i kappsagen skjer sjelden og kan ødelegge et liv. Mange arbeidsplasser setter tall fra 1 til 5 på begge og ganger:`,
    { regel: "$$R = S \\cdot K$$\n\nRisikotall er sannsynlighet ganger konsekvens. Høyest tall tas først. Men tallet er et hjelpemiddel. Kan noe drepe, skal det gjøres noe med, også når det er lite sannsynlig.", navn: "Risikotallet" },
    `Den første uka går Tiril og Yusuf gjennom låven med blokk og hodelykt. De finner seks farer.`,
    { tab: [["", "Fare", "S · K", "R"], ["A", "Fall fra høyloftet, som mangler rekkverk", "3 · 5", "15"], ["B", "Støv og mugg fra gammelt høy i lungene", "4 · 3", "12"], ["C", "Snuble i kabler", "4 · 2", "8"], ["D", "Støt fra den gamle ledningen på veggen", "2 · 5", "10"], ["E", "Hode mot lav bjelke", "5 · 1", "5"], ["F", "Filler med linolje som tar fyr", "2 · 5", "10"]], t: "Tallene er skjønn. To personer bør sette dem hver for seg og så bli enige." },
    { f: matrise([[3, 5, "A"], [4, 3, "B"], [4, 2, "C"], [2, 5, "D"], [5, 1, "E"]]), t: "Fem av farene i en risikomatrise. F har samme tall som D. Rødt må ordnes før noen får arbeide der." },
    `### Tiltakene har en rekkefølge

Når du har funnet faren, er den første tanken ofte hjelm og hansker. Det er feil ende å begynne i.`,
    { f: tiltakstrapp(), t: "Begynn øverst. Verneutstyr stopper ikke uhellet. Det gjør bare skaden mindre, og bare hvis alle husker å ta det på." },
    `Se på høyloftet. Beste løsning er å slippe å være der oppe: Alt som skal ned, tas ned på én dag, og så stenges loftet (1). Må noen opp likevel, settes det opp rekkverk (2). Så kommer regler for hvem som får gå opp (3), og først til slutt fallsele (4).

Hansker er et godt eksempel på hvorfor du må tenke. Når du vasker med sterke midler, redder de huden. Ved en søyleboremaskin er de farlige, for boret kan få tak i dem og dra hånden inn.`,
    { eks: "Lag en risikovurdering for å fjerne det gamle høyet fra låvegulvet.", navn: "Mønstersvar: risikovurdering", los: ["**Hva kan gå galt?** Gammelt høy er fullt av støv og muggsporer. Pustes det inn dag etter dag, kan lungene bli syke. Bønder kaller det tresherlunge.", "**Hvor sannsynlig, og hvor ille?** Støvet virvler opp hele tiden, så S = 4. Hoste og feber, og varig skade hvis det gjentar seg: K = 3. $R=4\\cdot3=12$.", "**Hva gjør vi for å hindre det?** Fukter høyet med vann først, så det ikke støver (fjerner det meste av faren). Åpner porten i begge ender. Bruker høygaffel og ikke løvblåser. Alle har støvmaske med P3-filter.", "**Hva gjør vi hvis det skjer likevel?** Den som hoster eller blir tungpusten, går ut i frisk luft og sier fra. Går det ikke over, ringer vi lege. Blir noen akutt dårlig, ringer vi 113."] },
    `### Tre farer du må kjenne til

**Linolje.** Maling og olje til tre inneholder ofte linolje. Når den tørker, reagerer den med oksygen i lufta, og reaksjonen gir varme. På en vegg forsvinner varmen. I en krøllet haug med filler blir den stengt inne, reaksjonen går fortere, det blir enda varmere, og fillene kan ta fyr av seg selv. Legg dem i en tett metallboks eller i vann.

**Skadde litiumbatterier.** En drill som har falt fra stigen, kan ha et batteri med skade inni. Det kan ta fyr timer senere. Er det bulkete, varmt eller hovent, skal det ikke lades. Legg det utendørs på et underlag som ikke brenner, unna alt annet, og lever det som farlig avfall.

**Asbest.** Taket på det lille skjulet ved siden av låven er av bølgete grå plater. Det kan være eternitt med asbest, som ble mye brukt fram til 1980-årene. Hele plater som ligger i ro, er lite farlige. Støvet som kommer når man sager, bryter eller borer, kan gi kreft mange år senere. Ti elever med brekkjern har ingenting der å gjøre. En virksomhet må ha tillatelse fra Arbeidstilsynet for å arbeide med asbest.`,
    { feil: "«Ledningen på veggen er gammel, men jeg har sett på video hvordan man bytter den.»", rett: "Fast elektrisk anlegg skal bare endres og repareres av fagfolk fra en virksomhet som er registrert for det. Det gjelder også om du går på elektro. I egne forsøk bruker du batterier." },
    `### Når du er under 18

Du får ikke settes til hva som helst. Forskriften har en egen liste over arbeid som er forbudt for dem under 18, blant annet med mange farlige kjemikalier og maskiner. Men den har et unntak: Er arbeidet en del av opplæringen på skolen eller i en lærebedrift, er mye av det lov, så lenge en erfaren person har tilsyn. Unntaket finnes for at du skal *lære* det farlige arbeidet trygt. Det betyr at du har rett til opplæring før du prøver, og til å ha noen ved siden av deg.

Ser du noe farlig, skal du si fra. Mener du at arbeidet er farlig for liv eller helse, har du plikt til å stoppe. Også *nesten*-uhell skal meldes. Kassen som falt ned der ingen sto, er en gratis advarsel. Slike rapporter gjør at de andre slipper å finne det ut på nytt.

### Og etterpå: avfallet`,
    { f: F.bilde("kildesortering", { navn: true, anim: false }), t: "Sorter der avfallet oppstår. Det er mye vanskeligere å gjøre det etterpå." },
    `**Farlig avfall** er slikt som kan skade folk eller natur: malingrester, løsemidler, spillolje, batterier, lysrør og spraybokser. Det samles for seg, i tett og merket beholder, og leveres til godkjent mottak. Ingenting av det skal i sluket. Renseanlegget er laget for det som kommer fra kroppen, ikke for white spirit.`,
    { tab: [["Ring", "Når"], ["110", "det brenner"], ["112", "politi, når det haster"], ["113", "noen er alvorlig syke eller skadet"], ["22 59 13 00", "Giftinformasjonen, hele døgnet"]], t: "Heng den på veggen der du arbeider. Skriv også adressen: Den som ringer, husker den sjelden." },
    { snakk: "«Det har alltid gått bra.» Hva svarer du en kollega med tjue års erfaring som sier det?" }
  ], oppg: [
    { grad: 1, sp: "Regn ut risikotallet.\na) S = 2 og K = 4\nb) S = 5 og K = 1\nc) S = 3 og K = 5\n\nHvilken tar du tak i først?", svar: "a) 8\nb) 5\nc) 15\nc) først, for den har høyest tall, og konsekvensen er alvorlig." },
    { grad: 2, sp: "Sett tiltakene mot støy i riktig rekkefølge, det beste først: øreklokker · bytt til en stillere maskin · bygg inn maskinen i et skap · la folk bytte på å stå der.", svar: "Bytt til en stillere maskin → bygg den inn i et skap → la folk bytte på → øreklokker." },
    { grad: 3, sp: "Hvorfor kan en haug med linoljefiller ta fyr, mens en vegg som er malt med linolje, ikke gjør det?", svar: "Begge steder reagerer oljen med oksygen og gir fra seg varme. På veggen ligger oljen i et tynt lag, og varmen går rett ut i lufta. I haugen holder fillene på varmen. Da går reaksjonen fortere og gir enda mer varme, til det blir varmt nok til å brenne." },
    { grad: 4, sp: "Lag en risikovurdering med de fire spørsmålene for noe du faktisk gjør i ditt eget program. Ta med minst to farer, risikotall og tiltak i riktig rekkefølge.", svar: "For eksempel fra frisørfaget, å bleke hår:\nFarer: støv fra pulveret i lungene (S 3, K 3, R = 9) og blekemiddel i øyet (S 2, K 4, R = 8).\nTiltak: Bruk støvfritt pulver eller krem (fjerner det meste av støvet). Bland under avsug. Kunden får håndkle og lukker øynene ved skylling. Hansker og briller til den som blander.\nHvis det skjer: Skyll øyet med lunkent vann med en gang, i minst 30 minutter, og ring 22 59 13 00.\nEt godt svar har minst ett tiltak fra de øverste trinnene, ikke bare verneutstyr." },
    { grad: 5, sp: "To risikoer har begge R = 10. D er støt fra en gammel ledning (S 2, K 5). G er kutt i fingeren (S 5, K 2). Er de like viktige? Drøft hva risikotallet skjuler, og foreslå hvordan en arbeidsplass kan rette på det.", svar: "Nei. Tallet er likt, men støtet kan drepe, mens kuttet kan plastres. Gangingen skjuler hvilken av de to som er høy.\nTallene er dessuten skjønn: Den som setter S = 2 i stedet for 3, endrer hele rekkefølgen.\nForslag: Alt med K = 5 skal ha tiltak uansett tall. Bruk farger i matrisen i stedet for bare tall. La flere vurdere hver for seg. Se på hva som har skjedd på andre arbeidsplasser, ikke bare egen erfaring." }
  ] },

  { navn: "Hva står det på kanna?", ferd: ["nfy-kjemikalier"], antall: [1, 1, 1, 0, 0], inn: [
    `Gulvet der maten skal serveres, er svart av femti år med fett og støv. I skolens lager står en kanne med noe sterkt. Mathias leser etiketten før han skrur av korken. Det er en god vane, og den tar tjue sekunder.`,
    { f: kanne(), t: "En etikett sier det viktigste på noen få centimeter. Produktet er funnet på, men setningene er de som faktisk brukes." },
    `Maling, hårfarge, avfetting, oppvaskmiddel og plantevern er alle **kjemikalier**. På etiketten står **faresymboler**: røde firkanter på spissen. De er avtalt i FN, så en lærling i Vietnam ser det samme merket som deg.`,
    { f: F.bilde("faremerker", { navn: true, anim: false }), t: "De ni faresymbolene.", stor: true },
    `To av dem blir ofte forvekslet, og det kan bli dyrt.

- **Utropstegnet** (helsefare) betyr at stoffet kan irritere hud og øyne eller gi allergi på huden. Du merker det gjerne fort.
- **Mennesket med stjerne på brystet** (kronisk helsefare) betyr alvorlig skade over tid: kreft, astma, skade på organer. Du merker det ofte *ikke* mens du arbeider. Derfor er det lett å ta for lett på.

Under symbolene står korte setninger. **H-setninger** forteller hva som er farlig (H for det engelske *hazard*, fare). **P-setninger** forteller hva du skal gjøre (P for *precaution*, forholdsregel).

### Databladet har alltid seksten punkter

Etiketten er kortversjonen. Alt annet står i **sikkerhetsdatabladet**. Det har alltid de samme 16 punktene i samme rekkefølge. Det er lurt laget: Når kollegaen din står med lut i øyet, har du ikke tid til å lete.`,
    { f: datablad(), t: "Punktene i et sikkerhetsdatablad, forkortet. De gule er dem du oftest får bruk for." },
    { regel: "2 farer · 4 førstehjelp · 5 brann · 6 søl · 7 lagring · 8 vern", navn: "Punkter å kunne utenat" },
    `Arbeidsgiveren skal samle databladene i et **stoffkartotek** som alle ansatte kan komme til. Vet du ikke hvor det er på arbeidsplassen din, er det et godt spørsmål til første dag i praksis.

### Hvordan kommer stoffet inn?

Riktig vern avhenger av veien inn i kroppen: gjennom **huden**, **øynene**, **lungene** eller **munnen**. Punkt 8 i databladet sier hva du trenger. To feil går igjen:

- **Feil maske.** En støvmaske er et tett nett som fanger partikler. Damp og gass er enkeltmolekyler, og de går rett igjennom. Mot damp trengs avsug, eller en maske med gassfilter for akkurat den typen stoff.
- **Feil hansker.** Hansker er ikke bare hansker. De tynne nitrilhanskene mange bruker, tåler olje og fett godt. Aceton går gjennom dem på få minutter, uten at du ser noe.`,
    { tenk: "Hvorfor er det nesten verre å ha på feil hansker enn å ikke ha hansker?", svar: "Uten hansker er du forsiktig og vasker av sølet med en gang. Med feil hansker tror du at du er beskyttet. Stoffet går gjennom og blir liggende mot varm, fuktig hud under hansken, kanskje i timer." },
    { eks: "Mathias skal blande Alkarens 40 i vann for å vaske 50 m² gulv. Finn ut hva han må vite, og hvor i databladet det står.", navn: "Mønstersvar: å bruke et datablad", los: ["**Punkt 2, farer:** Etsende for hud og øyne. Det er altså sprut han skal være redd for, ikke damp.", "**Punkt 8, vern:** Tette vernebriller og hansker av riktig materiale og med lang mansjett. Forkle hvis det kan sprute.", "**Punkt 7, håndtering:** Konsentratet helles i vannet, ikke omvendt. Da blir det mye vann med litt av det sterke i, og varmen som dannes, fordeler seg.", "**Punkt 10, reaktivitet:** Skal ikke komme borti sure midler. Mathias tar bort alt annet fra trallen.", "**Punkt 4, førstehjelp:** Skyll i minst 30 minutter. Han finner ut hvor nærmeste kran er *før* han begynner.", "**Punkt 13, avfall:** Det som er igjen av konsentratet, leveres som farlig avfall. Blandingen brukes opp."] },
    `### Hvis det går galt

Vann er førstehjelpen ved sprut, og tiden teller fra første sekund. Etsende stoffer, særlig basiske, fortsetter å arbeide seg innover lenge etter at det har sluttet å svi. Derfor skal det skylles så lenge.`,
    { regel: "1. Skyll med rennende, lunkent vann med en gang. Er stoffet etsende, skyller du **i minst 30 minutter**, både øyne og hud.\n2. Ta av tilsølte klær og ringer mens du skyller. Ta ut kontaktlinser.\n3. Rop på hjelp. En annen finner databladet, punkt 4.\n4. Ring **Giftinformasjonen 22 59 13 00** for råd. Ring **113** hvis skaden er alvorlig, eller hvis noen har svelget noe etsende.\n5. Fortsett å skylle på vei til lege.", navn: "Etsende stoff på hud eller i øyne" },
    `Har noen *svelget* noe etsende, skal du ikke få dem til å kaste opp. Da etser det en gang til på vei opp.

To regler til, som er lette å huske og lette å bryte:

- **Bland aldri rengjøringsmidler.** Et middel med klor og et surt middel kan sammen lage giftig klorgass. Det skjer på små bad hvert år, med folk som bare ville ha det ekstra rent.
- **Tøm aldri et kjemikalie over på en brusflaske.** Alle vet hva man gjør med en brusflaske.`,
    { gjor: "Finn tre produkter hjemme eller på skolen med faresymbol på etiketten. Ikke åpne dem. Skriv navnet, symbolet, varselordet og én H-setning for hvert. Søk så opp sikkerhetsdatabladet til ett av dem (produktnavn + «sikkerhetsdatablad») og noter hva punkt 4 og punkt 8 sier. Hadde dere det riktige verneutstyret?", navn: "På etikettjakt" }
  ], oppg: [
    { grad: 1, sp: "Hvilket punkt i sikkerhetsdatabladet slår du opp i?\na) Noen har fått sprut i øyet.\nb) En kanne har veltet, og væska renner utover gulvet.\nc) Du lurer på hvilke hansker du trenger.\nd) Det brenner i lageret.", svar: "a) punkt 4, førstehjelp\nb) punkt 6, søl\nc) punkt 8, vern\nd) punkt 5, brann" },
    { grad: 2, sp: "Hvilket symbol er det?\na) Utropstegn\nb) Dødninghode\nc) Væske som drypper på en hånd og en metallbit\nd) Dødt tre og død fisk", svar: "a) helsefare: kan irritere eller gi allergi\nb) akutt giftig\nc) etsende\nd) miljøfare" },
    { grad: 3, sp: "En lærling skal lakke en dør med løsemiddelbasert lakk i et lite rom, og tar på støvmaske. Forklar hvorfor det ikke hjelper, og foreslå to bedre løsninger i riktig rekkefølge.", svar: "Løsemidlet er en damp av enkeltmolekyler. De går gjennom støvfilteret.\nBedre: 1. Bytt til vannbasert lakk. 2. Flytt døra ut eller til et rom med avsug. Først når det ikke går: en maske med gassfilter for organisk damp." },
    { grad: 4, sp: "To avfettingsmidler virker like godt. A har symbolet for kronisk helsefare og koster 180 kr per kanne. B har utropstegn og koster 260 kr. Verkstedet bruker 20 kanner i året. Hva koster det ekstra å velge B, og hva mener du at sjefen skal gjøre?", svar: "Forskjellen er 260 − 180 = 80 kr per kanne. 80 · 20 = 1600 kr i året.\nVelg B. A kan gi alvorlig skade over tid, og middelet brukes hele året av de samme folkene. 1600 kr er lite mot en yrkesskade. Arbeidsgiveren har dessuten plikt til å vurdere om et farlig kjemikalie kan byttes ut med et mindre farlig.\nB er ikke ufarlig: Bruk hansker, for utropstegnet kan bety irritasjon eller hudallergi." },
    { grad: 5, sp: "En kollega heller avkalkingsmiddel (surt) i en bøtte der det står igjen litt klorvann. Etter noen sekunder lukter det skarpt, og kollegaen begynner å hoste. Beskriv hva som skjer kjemisk, hva du gjør de første to minuttene, og hva arbeidsplassen må endre etterpå.", svar: "Syren reagerer med klorforbindelsen, og det dannes klorgass. Den er giftig og etser i luftveiene.\nFørste to minutter: Få kollegaen og alle andre ut i frisk luft. Ikke løft bøtta og ikke hell noe i den. Lukk døra, og luft hvis du kan gjøre det uten å puste inn gassen. Ring 113 hvis kollegaen har pusteproblemer, ellers Giftinformasjonen 22 59 13 00.\nEtterpå: Meld hendelsen. Fjern det ene middelet hvis det går (øverste trinn). Oppbevar surt og klorholdig hver for seg, gi dem hver sin bøtte med farge, og ta det opp i opplæringen." }
  ] },

  { navn: "Test deg selv", km: "KM13892 KM13893", inn: [
    `### Den første stauren

Rektor ville ha et tall. Tiril begynner med det brannvesenet kommer til å spørre om først: Får alle ut hvis det brenner?

Reglene for nye bygg står i byggteknisk forskrift (TEK17). For et lokale uten faste sitteplasser regner man **0,6 m² gulv per person**. Utgangene skal til sammen ha **1 cm fri bredde per person**. Det skal være minst to utganger når det er mer enn 150 personer, og de skal ikke ligge ved siden av hverandre. Låven er gammel, men tallene er et godt sted å begynne.`,
    { eks: "Publikum har 210 m². Låveporten er 210 cm bred og sidedøra 120 cm. Hvor mange får plass, og hvor mange kommer seg ut?", los: ["Plass: $210:0{,}6=350$ personer.", "Dører: $210+120=330$ cm. Med 1 cm per person blir det 330 personer.", "Dørene gir det laveste tallet. Da er det dørene som bestemmer, selv om det er plass til 20 til på gulvet."], navn: "Tallet på døra: dørene" },
    { f: staurer(1), t: "Tiril skriver «330 gjester» med kritt og setter opp den første stauren. Ni igjen." },
    `Den som er på befaring fra brannvesenet, nikker og legger til: «Og dørene skal slå utover, være ulåst og ikke ha en pall med brus foran seg. *Det* er det vi pleier å finne.»

### Et tall noen kan stole på

«330» alene er verdt lite. Rektor kan ikke vite om det er regnet ut eller gjettet. Et tall som skal brukes av andre, trenger tre ting ved siden av seg:

1. **Forutsetningen.** Hva har du regnet med? «Begge dørene er åpne, og ingen står på høyloftet.»
2. **Regnestykket.** Så kort at en annen kan etterprøve det. «330 cm fri bredde, 1 cm per person.»
3. **Det som kan endre svaret.** «Blir sidedøra blokkert av snø eller utstyr, er det bare 210 cm igjen.»

Det siste punktet er det folk hopper over, og det er det mest nyttige. Det sier hva noen må passe på den kvelden det gjelder. I november kan det snø. Dermed vet de ti at noen må ha ansvar for å måke utenfor sidedøra. Regnestykket ga ikke bare et tall. Det ga en oppgave på vaktlista.`,
    { eks: "Hva ville du skrevet på stauren hvis det sto en scene foran halve låveporten, så bare 90 cm var fri?", los: ["Ny bredde: $90+120=210$ cm.", "Med 1 cm per person blir det 210 personer. Det er 120 færre enn før.", "Vurdering: Å flytte scenen koster en halv dag. Å la den stå koster 120 plasser. Flytt scenen."], navn: "Når forutsetningen endrer seg" },
    `Samme framgangsmåte går igjen i hele boka. Et tall, en grunn, og noe som kan velte det. Når du skal legge fram noe for en kunde, en mester eller en sensor, er det de tre tingene de lytter etter.

### Hva oppgaven ber om

Mange kan stoffet, men svarer på noe annet enn det de ble spurt om. Verbet i oppgaven er en bestilling, omtrent som på et verksted. «Se på bremsene» og «bytt bremsene» gir ulik regning.`,
    { tab: [["Det står", "Da skal du"], ["**beskriv**", "si hvordan noe er, uten å begrunne"], ["**forklar**", "si hvorfor det er slik, med *fordi*"], ["**regn ut**", "vise vei, svar og enhet"], ["**vurder**", "veie for og mot, og lande på noe"], ["**drøft**", "gi flere sider plass før du tar standpunkt"]] },
    `Ta døra som eksempel. *Beskriv* utgangene: Det er to, på 210 og 120 cm. *Forklar* hvorfor bredden betyr noe: Når mange vil ut samtidig, er det åpningen som avgjør hvor mange som slipper gjennom i minuttet. *Vurder* om låven er trygg nok: Bredden holder til 330, men sidedøra ligger i le for vinden og kan snø igjen, så svaret er ja hvis noen har ansvar for å måke.

Det siste svaret er lengst fordi spørsmålet var størst. Et «ja» hadde vært for lite. En hel side hadde vært for mye.

### Blandede oppgaver`,
    { regel: "- Står det *undersøk* eller *finn ut om*? Tenk variabler og hypotese.\n- Står det mange tall fra samme ting? Tenk gjennomsnitt og avviker.\n- Står det *kan gå galt*? Tenk S og K, og tiltak ovenfra og ned.\n- Er det et stoff på flaske? Tenk symbol, datablad og veien inn i kroppen.", navn: "Kjenn igjen oppgaven" }
  ], oppg: [
    { grad: 1, sp: "Hva skal du gjøre først hvis du får etsende middel på hånden?\na) finne en salve\nb) skylle med rennende vann\nc) ringe læreren\nd) tørke det av med en klut", svar: "b) skylle med rennende vann" },
    { grad: 2, sp: "Et lokale har to dører på 90 cm og én på 120 cm. Hvor mange personer kan dørene ta, etter regelen om 1 cm per person?", svar: "90 + 90 + 120 = 300 cm. 300 personer." },
    { grad: 2, sp: "Vil fuktig tre ta lengre tid å sage enn tørt? Skriv en hypotese med «fordi», og hva du ville målt.", svar: "Hypotese: Fuktig tre tar lengre tid å sage, fordi fibrene sveller og klemmer på bladet. Jeg måler antall sekunder på et kutt gjennom like tykke bord, med samme sag og samme person, tre ganger på hvert slag." },
    { grad: 3, sp: "Tre målinger av tida det tar å tømme låven i en øvelse: 2 min 10 s, 1 min 50 s og 2 min 0 s. Regn ut gjennomsnittet.", svar: "130 s, 110 s og 120 s. Summen er 360 s. 360 : 3 = 120 s, altså 2 minutter." },
    { grad: 4, sp: "Høyloftet kan ta 60 personer til på balkong, men har bare en smal trapp. Hvilken risiko ser du, og hva ville du foreslått? Bruk rekkefølgen for tiltak.", svar: "Risiko: Ved brann eller panikk blir trappa en propp, og folk kan falle eller bli klemt. K = 5.\n1. La være å bruke loftet til publikum. Det fjerner faren.\n2. Hvis loftet må brukes: rekkverk og en utgang til, for eksempel en utvendig trapp.\n3. Færre personer, vakt ved trappa og øvelse.\nVerneutstyr finnes ikke for denne faren. Da må løsningen ligge høyere oppe." },
    { grad: 5, sp: "«Vi har aldri hatt en ulykke her, så risikovurderingen vår er god.» Drøft påstanden.", svar: "Ingen ulykker kan bety god sikkerhet. Det kan også bety flaks, at det er kort tid eller få ansatte, eller at uhell ikke blir meldt. Ulykker med stor konsekvens er sjeldne, så det sier lite at de ikke har skjedd ennå.\nBedre tegn på at vurderingen er god: Nesten-uhell blir meldt og fører til endringer, vurderingen er oppdatert når utstyr eller rutiner er byttet, og de som gjør jobben, har vært med på å lage den." }
  ] }
  ],
  sam: [
    "En problemstilling er et smalt spørsmål som kan måles, telles eller sammenlignes. En hypotese er et svar du tror på, med *fordi*.",
    "Endre én ting, mål én ting, og hold resten likt.",
    "Gjennomsnitt jevner ut tilfeldige feil. Systematiske feil må du finne, for eksempel ved å kalibrere.",
    "Risikotall er sannsynlighet ganger konsekvens. Fjern faren først, og bruk verneutstyr til slutt.",
    "Etiketten gir symbol, H- og P-setninger. Databladet har 16 punkter: 2 farer, 4 førstehjelp, 5 brann, 6 søl, 7 lagring, 8 vern.",
    "Etsende stoff skylles i minst 30 minutter. Giftinformasjonen har nummer 22 59 13 00, og 113 er for alvorlig skade."
  ],
  samf: `<div style="display:grid;gap:1em;width:100%;max-height:none">${flytkort([["spørsmål", "#dbe8f5"], ["hypotese", "#fdf0c8"], ["forsøk", "#e2ecd5"], ["svar med\nforbehold", "#fbe3d6"]], { h: 66, alt: "Fire kort med piler: spørsmål, hypotese, forsøk, svar med forbehold" })}${flytkort([["fare", "#fbe3d6"], ["risiko\nS · K", "#fdf0c8"], ["tiltak\novenfra", "#e2ecd5"], ["avfall", "#dbe8f5"]], { h: 66, alt: "Fire kort med piler: fare, risiko S ganger K, tiltak ovenfra, avfall" })}</div>`
}
]);
}
