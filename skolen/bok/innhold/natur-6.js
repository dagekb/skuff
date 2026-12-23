/* Naturfag 6: «Museet som tok feil». Klasse 6A går gjennom de gamle skiltene på Tindvik museum før det fyller 75 år (åpnet 1951, jubileum høsten 2026).
   Hvert kapittel begynner med ett skilt fra 1951 og noe M.F. har skrevet under med blyant. Tindvik, museet, breen, bruket og menneskene der er funnet på (boka sier det selv). Alt om naturen er fakta.
   Den lange tråden er nummer 47: skiltet sier «Slagg fra jernbruket. Uten verdi», og M.F. har skrevet «Nei! Se etter». Notatene (NOTAT) legger til ett bevis i hvert kapittel:
     1 tetthet 7,8 kg/L (slagg er rundt 3)  2 rust = jern, men det passer med alt  3 skorpelav, minst 30 år ute, funnet 1934, jernbruket startet i 1912
     4 funnet i morenen, groper som tommelmerker, asteroider med jernkjerne  5 leder strøm, 91 % jern og 8 % nikkel  6 roboten finner blyantskrift under et skap: M.F. vasket her 1951–1983
     7 blindprøven i 6B (21 av 24)  8 kladden til brevet fra Magnhild Fonn, 13 år, august 1934  9 snittet med det kryssende mønsteret: en jernmeteoritt
   Ordet meteoritt står først i kapittel 4. Forsiden, ordlista og baksiden røper ikke svaret. Skiltene heter skilt, aldri «lapp» (det er et gammelt skjellsord for samer).
   Kapittel 1 står her, resten i natur-6b.js … natur-6g.js. Tegnesakene deles gjennom BOKER["natur-6"].v. */
{
const S = "#1d1a2f", MUR = "#3d4a5c";
const P = (d, f = "none", w = 2.4, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.4, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.4, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 4, w = 2.4, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const SERIF = "Kildeserif,Georgia,serif";
const TX = (x, y, t, { s = 20, f = S, a = "middle", v = 700, k = "", serif = false, halo = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.18)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${SERIF}"` : ""}${halo ? ` stroke="${halo}" stroke-width="${rd(s * .24)}" stroke-linejoin="round" paint-order="stroke"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.4, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 3) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
// Litt luft rundt, så en ramme helt ute i kanten ikke havner nederst på forrige side
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
// Et ferdig bilde fra tegn/ inne i en annen tegning
const inn = (svg, x, y, b, h, ekstra = "") => svg.replace(/^<svg viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}" ${ekstra}>`);
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");

/* ---------- Skiltet fra 1951: tykk papp, brun ramme, skrift med seriffer. Blyanten til M.F. står på skrå under ---------- */
const skilt = (nr, tittel, linjer, blyant = [], o = {}) => {
  const b = o.b || 640, st = 25, h = 92 + linjer.length * 33 + (blyant.length ? 18 + blyant.length * 37 : 6), hull = (x, y) => C(x, y, 5, "#b9a27a", 1.6, "#7b6540") + strek(`M${x - 3} ${y - 3}l6 6`, "#7b6540", 1.6);
  return fig(b + 12, h + 12, R(8, 9, b, h, "#00000022", 6, 0) + R(4, 4, b, h, "#f6ecd2", 6, 3, "#8a6d3f") + R(12, 12, b - 16, h - 16, "none", 3, 1.4, "#b89a63") + hull(24, 24) + hull(b - 16, 24) + hull(24, h - 16) + hull(b - 16, h - 16)
    + TX(44, 52, "Nr. " + nr, { s: 21, a: "start", serif: true, f: "#7b5a2a" }) + TX(b / 2 + 4, 54, tittel, { s: 30, serif: true }) + strek(`M${b / 2 - 90} 68H${b / 2 + 98}`, "#b89a63", 1.4)
    + linjer.map((l, i) => TX(b / 2 + 4, 100 + i * 33, l, { s: st, v: 400, serif: true })).join("")
    + (blyant.length ? `<g transform="rotate(-2.2 ${b / 2} ${100 + linjer.length * 33})">` + blyant.map((l, i) => TX(b / 2 + 60, 114 + linjer.length * 33 + i * 37, l, { s: 29, v: 400, serif: true, f: "#5a6170", k: 'font-style="italic"' })).join("") + "</g>" : ""),
    `Museumsskilt nummer ${nr}: ${tittel}. ${linjer.join(" ")}${blyant.length ? " Under står det med blyant: " + blyant.join(" ") : ""}`, o.maks || 560);
};
/* ---------- Nummer 47 ---------- */
const GROPER = [[-86, -40, 27, 17, -30], [-40, -66, 25, 14, -8], [14, -62, 27, 16, 10], [70, -58, 25, 17, 24], [102, -14, 18, 25, 8], [-104, 14, 19, 26, 12], [-54, -14, 27, 19, -16], [4, -14, 28, 20, 6], [56, -8, 24, 19, -10], [-66, 38, 26, 18, 18], [-14, 38, 27, 18, -6], [40, 44, 28, 18, 8], [88, 40, 20, 17, -20], [-30, 78, 25, 12, 4], [30, 84, 22, 10, -8]];
const KLUMP = "M-140 20C-150 -30 -128 -74 -84 -92C-50 -108 -14 -96 18 -104C62 -114 108 -92 130 -50C150 -12 146 34 118 66C92 96 52 92 18 104C-24 118 -76 108 -108 84C-128 68 -138 46 -140 20Z";
const LAVFLEKK = "M-24 -10C-30 -22 -16 -30 -6 -26C2 -34 18 -30 20 -20C32 -18 32 -2 24 4C24 16 8 20 0 14C-10 22 -28 14 -26 4C-34 0 -32 -8 -24 -10Z";
const klump = (o = {}) => P(KLUMP, "#6d5142", 0) + P("M-140 20C-138 46 -128 68 -108 84C-76 108 -24 118 18 104C52 92 92 96 118 66C134 47 141 24 140 -1C128 34 96 56 58 58C10 62 -10 78 -52 70C-92 62 -122 50 -140 20Z", "#4a352c", 0) + P("M-128 -28C-116 -62 -100 -86 -72 -92C-44 -102 -14 -92 18 -98C56 -108 98 -90 120 -56C86 -78 50 -76 14 -76C-26 -74 -90 -78 -128 -28Z", "#8f6f5b", 0)
  + GROPER.map(([x, y, a, b, v]) => G(x, y, 1, E(0, 0, a, b, "#4b362d", 0) + P(`M${-a * .86} ${b * .5}C${-a * .3} ${b * 1.12} ${a * .4} ${b * 1.12} ${a * .9} ${b * .4}C${a * .4} ${b * .8} ${-a * .3} ${b * .84} ${-a * .86} ${b * .5}Z`, "#a5836b", 0), v)).join("")
  + [[-116, -10, 1], [-2, 62, .8], [82, 14, .9], [44, -86, .7], [-86, 66, .8]].map(([x, y, s]) => G(x, y, s, P("M-16 0C-14 -12 4 -14 14 -6C22 2 12 12 0 10C-10 12 -18 8 -16 0Z", "#b8642c", 0, S, 'opacity=".75"'))).join("")
  + (o.lav === false ? "" : G(-20, -42, .92, P(LAVFLEKK, "#c3cf6a", 2, "#3d4422") + [[-14, -14], [-2, -18], [10, -18], [18, -8], [8, -4], [-4, -4], [-16, 0], [-8, 8], [6, 6], [16, 2]].map(([x, y]) => C(x, y, 2.6, "#33361f", 0)).join("")))
  + P(KLUMP, "none", 3.4) + (o.merke === false ? "" : strek("M96 74C110 98 128 104 146 108", "#7b6540", 2.4) + G(176, 118, 1, E(0, 0, 32, 22, "#d9b25a", 2.6) + C(-24, 0, 3.4, "#7b6540", 0) + TX(4, 9, "47", { s: 25 }), 8));
const nr47 = (maks = 420) => fig(420, 262, G(196, 124, 1.06, klump()), "Nummer 47: en brun, tung klump på størrelse med en stor grapefrukt, med avrundede groper, rust og en liten gulgrønn flekk. Et messingmerke med tallet 47 henger i en hyssing", maks);

/* ---------- Forsiden: samlingen på Tindvik museum, med nummer 47 i midten ---------- */
const forside = () => {
  const rom = (x, y, b, h, f, inni) => R(x, y, b, h, f, 0, 0) + inni + strek(`M${x} ${y + 9}H${x + b}`, "#00000030", 18) + strek(`M${x + 7} ${y}V${y + h}`, "#00000022", 14), tre = "#8a5a34", ly = "#a8713f";
  const lite = (x, y, nr) => R(x - 31, y - 13, 62, 26, "#f6ecd2", 3, 2, "#8a6d3f") + TX(x, y + 7, "Nr. " + nr, { s: 17, serif: true });
  const pendel = G(166, 60, 1, R(-64, 0, 128, 266, "#6b3f22", 8, 3) + C(0, 62, 46, "#fbf6e6", 3) + seri(12, i => strek(`M${rd(37 * Math.sin(i * Math.PI / 6))} ${rd(62 - 37 * Math.cos(i * Math.PI / 6))}L${rd(42 * Math.sin(i * Math.PI / 6))} ${rd(62 - 42 * Math.cos(i * Math.PI / 6))}`, S, i % 3 ? 2 : 4)) + strek("M0 62L-20 44M0 62L16 28", S, 4.5) + C(0, 62, 4, S, 0) + R(-40, 122, 80, 130, "#2b2233", 4, 3) + strek("M0 124L20 212", "#e0b84e", 4.5) + C(23, 222, 17, "#ffd23f", 3));
  const manen = C(500, 190, 104, "#cfcfd8", 3) + [[460, 150, 26], [520, 132, 17], [546, 190, 24], [486, 214, 32], [446, 226, 13], [530, 246, 17], [500, 178, 9], [566, 232, 9]].map(([x, y, r]) => C(x, y, r, "#adadba", 0) + strek(`M${x - r * .75} ${y + r * .66}A${r} ${r} 0 0 0 ${x + r * .9} ${y + r * .43}`, "#e9e9ef", 2.4)).join("") + P("M500 86A104 104 0 0 1 500 294A150 150 0 0 0 500 86Z", "#1d1a2f", 0, S, 'opacity=".34"');
  const sopp = G(832, 318, 1.12, P("M-22 0C-18 -44 -20 -70 -26 -104H26C20 -70 18 -44 24 0Z", "#fdf3dd", 3) + P("M-24 -62C-40 -56 -40 -44 -30 -40C-10 -48 12 -48 30 -40C40 -46 38 -58 24 -62Z", "#fff9ea", 2.6) + P("M-98 -100C-94 -166 -46 -194 0 -194C46 -194 94 -166 98 -100C60 -88 -60 -88 -98 -100Z", "#e2402c", 3.2) + [[-52, -138, 13, 9], [-10, -166, 15, 9], [38, -146, 14, 10], [2, -122, 12, 8], [66, -114, 10, 7], [-74, -110, 9, 6], [-32, -108, 8, 5]].map(([x, y, a, b]) => E(x, y, a, b, "#fff6e4", 1.6)).join(""));
  const paere = G(166, 886, .94, C(0, -24, 104, "#ffe58a", 0, S, 'opacity=".26"') + C(0, -34, 78, "#fff0b0", 3.4) + P("M-34 34C-30 60 -30 66 -28 78H28C30 66 30 60 34 34Z", "#fff0b0", 3.4) + R(-30, 78, 60, 50, "#b9bcc8", 6, 3.2) + strek("M-30 94L30 88M-30 110L30 104", S, 2.6) + strek("M-14 78V20L-30 -26L-15 -40L0 -22L15 -40L30 -26L14 20V78", "#d2691e", 3.4));
  const robot = G(500, 1000, 1.06, R(-74, -96, 148, 82, "#5fb6c9", 18, 3.4) + R(-54, -174, 108, 74, "#e8f4f7", 20, 3.4) + C(-22, -138, 13, "#fff", 3) + C(22, -138, 13, "#fff", 3) + C(-19, -136, 6, S, 0) + C(25, -136, 6, S, 0) + strek("M-16 -115Q0 -106 16 -115", S, 3) + strek("M0 -174V-200", S, 4) + C(0, -206, 9, "#ff5a45", 3) + [-46, 46].map(x => C(x, -8, 22, "#3a3f55", 3.2) + C(x, -8, 8, "#b9bcc8", 2)).join("") + R(-44, -76, 50, 34, "#24384d", 5, 2.6) + strek("M-38 -58H-28L-22 -70L-14 -50L-8 -58H0", "#7dffb0", 2.8) + C(32, -60, 9, "#ffd23f", 2.6) + C(54, -60, 9, "#8be08f", 2.6) + strek("M74 -70C104 -66 104 -36 92 -26", S, 6) + strek("M-74 -70C-104 -66 -104 -36 -92 -26", S, 6));
  const hjerne = G(834, 884, 1.18, P("M-84 6C-96 -36 -66 -78 -24 -78C10 -98 64 -84 78 -48C100 -24 92 16 66 26C52 48 20 44 6 34C-30 50 -74 40 -84 6Z", "#f2a5ae", 3.4) + strek("M-70 -14C-46 -26 -48 -48 -26 -52M-50 16C-26 12 -24 -14 -2 -18C16 -22 12 -48 32 -52M-6 24C2 4 24 8 32 -8C42 -24 62 -14 68 -28M-10 -76C-2 -62 -12 -52 -4 -42M44 20C42 6 56 6 62 -2", "#b95a6b", 4) + P("M14 36C24 62 56 58 66 30C52 46 30 46 14 36Z", "#dd7f8f", 3) + P("M4 36C6 58 14 74 26 92L42 84C34 66 32 58 34 48Z", "#e9929f", 3));
  const midt = R(28, 366, 944, 366, "#22303f", 0, 0) + P("M300 366H700L880 732H120Z", "#ffe9a8", 0, S, 'opacity=".16"') + P("M390 366H610L740 732H260Z", "#ffe9a8", 0, S, 'opacity=".2"') + E(500, 652, 300, 30, "#0f1722", 0) + R(196, 648, 608, 84, "#6b3f22", 6, 3.2) + strek("M196 668H804", "#a8713f", 4) + G(476, 520, 1.16, klump()) + strek("M214 648V392H786V648", "#d9eef7", 5, 'opacity=".75"') + strek("M250 620V430M268 560V430", "#fff", 5, 'opacity=".5"')
    + G(500, 700, 1, R(-214, -22, 428, 48, "#f6ecd2", 4, 3, "#8a6d3f") + TX(0, 9, "Nr. 47.  Slagg. Uten verdi.", { s: 25, v: 400, serif: true })) + G(800, 660, 1, R(-88, -40, 176, 74, "#fffdf5", 3, 2.4, "#9aa0ab") + TX(0, 14, "Nei!  M.F.", { s: 38, v: 400, serif: true, f: "#4c5464", k: 'font-style="italic"' }), -7);
  return fig(1000, 1060, R(0, 0, 1000, 1060, tre, 14, 0) + rom(28, 28, 290, 312, "#d7e6df", pendel) + rom(346, 28, 308, 312, "#1c2350", seri(26, i => C(360 + (i * 97) % 284, 44 + (i * 61) % 280, i % 4 ? 1.8 : 3, "#fff", 0)) + manen) + rom(682, 28, 290, 312, "#dfe9c9", P("M682 306H972V340H682Z", "#9fbf74", 0) + sopp)
    + midt + rom(28, 758, 290, 274, "#33405a", paere) + rom(346, 758, 308, 274, "#fbe3c2", robot) + rom(682, 758, 290, 274, "#e4dcf3", hjerne)
    + strek("M332 28V340M668 28V340M332 758V1032M668 758V1032M28 353H972M28 745H972", ly, 4) + R(3, 3, 994, 1054, "none", 14, 6, "#5d3a1f") + lite(166, 353, 3) + lite(500, 353, 104) + lite(834, 353, 88) + lite(166, 1040, 130) + lite(500, 1040, 141) + lite(834, 1040, 150),
    "Hyllene på Tindvik museum: en gulvklokke, månen, en rød fluesopp, en glødelampe, en robot og en hjerne. I midten ligger nummer 47 i lyset, med skiltet «Slagg. Uten verdi» og en papirbit der det står «Nei! M.F.»", 1000);
};
const NOTAT = (n, t, f) => ({ visste: t, navn: `Nummer 47, notat ${n}`, ...(f ? { f } : {}) });
/* ---------- Diagram med målepunkter og linjer ----------  { x: [fra, til, steg], y: [fra, til, steg], xn, yn, serier: [{ p: [[x, y], …], f, navn, sted: [x, y], punkt: false, linje: false, glatt }], b, h, soner: [[x0, x1, farge, navn]], xt: x => tekst } */
const diagram = o => {
  const b = o.b || 440, h = o.h || 280, L = o.L || 58, T0 = 30, X1 = b - 16, Y1 = h - 46, [xa, xb, xs] = o.x, [ya, yb, ys] = o.y, X = v => L + (v - xa) / (xb - xa) * (X1 - L), Y = v => Y1 - (v - ya) / (yb - ya) * (Y1 - T0); let u = "";
  for (const [a, c, f, n] of o.soner || []) u += `<rect x="${rd(X(a))}" y="${T0}" width="${rd(X(c) - X(a))}" height="${Y1 - T0}" fill="${f}" opacity=".35"/>` + (n ? TX((X(a) + X(c)) / 2, T0 + 17, n, { s: 14 }) : "");
  for (let v = ya; v <= yb + 1e-9; v += ys) u += strek(`M${L} ${rd(Y(v))}H${X1}`, S, 1, 'opacity=".2"') + TX(L - 8, Y(v) + 5, tall(Math.round(v * 100) / 100), { s: 14.5, a: "end", v: 600 });
  for (let v = xa; v <= xb + 1e-9; v += xs) u += strek(`M${rd(X(v))} ${Y1}v6`, S, 1.8) + TX(X(v), Y1 + 22, o.xt ? o.xt(v) : tall(Math.round(v * 100) / 100), { s: 14.5, v: 600 });
  const glatt = p => p.map(([x, y], i) => { if (!i) return `M${rd(X(x))} ${rd(Y(y))}`; const q = p[i - 1], e = p[i - 2] || q, n = p[i + 1] || p[i]; return `C${rd(X(q[0] + (x - e[0]) / 6))} ${rd(Y(q[1] + (y - e[1]) / 6))} ${rd(X(x - (n[0] - q[0]) / 6))} ${rd(Y(y - (n[1] - q[1]) / 6))} ${rd(X(x))} ${rd(Y(y))}`; }).join("");
  for (const s of o.serier) { const f = s.f || "#2f6fe0"; if (s.linje !== false) u += strek(s.glatt === false ? "M" + s.p.map(([x, y]) => `${rd(X(x))} ${rd(Y(y))}`).join("L") : glatt(s.p), f, 3.4, s.stiplet ? 'stroke-dasharray="7 7"' : ""); if (s.punkt !== false) u += s.p.map(([x, y]) => C(X(x), Y(y), 5.5, f, 2)).join(""); if (s.navn) u += TX(X(s.sted[0]), Y(s.sted[1]), s.navn, { s: 15.5, f, halo: "#fff", a: s.a || "middle" }); }
  return fig(b, h, R(L, T0, X1 - L, Y1 - T0, "#fff", 0, 0) + u + strek(`M${L} ${T0 - 6}V${Y1}H${X1 + 4}`, S, 2.6) + TX(8, 17, o.yn, { s: 15, a: "start" }) + TX(X1, h - 4, o.xn, { s: 15, a: "end" }), o.alt, o.maks || b);
};
const V = { S, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, skilt, klump, nr47, KLUMP, LAVFLEKK, NOTAT, diagram };

/* ---------- Kapittel 1 ---------- */
const mutter = (x, y, s = 1) => G(x, y, s, P("M-15 0L-7.5 -13H7.5L15 0L7.5 13H-7.5Z", "#aab2c0", 2.4) + C(0, 0, 6, "#fff", 2));
// Seks pendler: samme lengde med ulik masse, og samme masse med ulik lengde
const pendler = (o = {}) => {
  const heng = (x, L, n, t, v) => { const a = v * Math.PI / 180, X = x + L * Math.sin(a), Y = 52 + L * Math.cos(a); return strek(`M${x} 52V${52 + L}`, "#9aa0ab", 1.6, 'stroke-dasharray="5 6"') + strek(`M${x} 52L${rd(X)} ${rd(Y)}`, S, 2.4) + C(x, 52, 4, S, 0) + G(X, Y, 1, seri(n, i => mutter([[0], [-15, 15], [-28, 0, 28]][n - 1][i], 13, .92)), -v) + (t ? TX(x, 354, t, { s: 21, f: o.f || "#c0391f" }) : ""); };
  const del = (x, tittel, inni) => R(x, 6, 372, 360, "#f7f5ef", 10, 0) + TX(x + 186, 32, tittel, { s: 18 }) + strek(`M${x + 24} 52H${x + 348}`, "#7b5a2a", 9) + inni;
  const T = o.skjul ? ["?", "?", "?", "?", "?", "?"] : ["1,4 s", "1,4 s", "1,4 s", "1,0 s", "1,4 s", "2,0 s"];
  return fig(766, 372, del(4, "Samme lengde (50 cm), ulik masse", heng(74, 120, 1, T[0], 20) + heng(188, 120, 2, T[1], 20) + heng(302, 120, 3, T[2], 20) + ["1 mutter", "2 muttere", "3 muttere"].map((t, i) => TX(74 + i * 114, 326, t, { s: 15.5, v: 600 })).join(""))
    + del(390, "Samme masse (1 mutter), ulik lengde", heng(460, 60, 1, T[3], 20) + heng(562, 120, 1, T[4], 20) + heng(664, 240, 1, "", 14) + ["25 cm", "50 cm", "100 cm"].map((t, i) => TX([460, 562, 646][i], 326, t, { s: 15.5, v: 600 })).join("") + TX(646, 354, T[5], { s: 21, f: "#c0391f" })), "Pendler av hyssing og muttere. Til venstre er snorene like lange, men antall muttere er ulikt. Til høyre er det én mutter på hver, men snorene er ulikt lange", 720);
};
const klokkeskrue = () => fig(300, 330, R(56, 6, 188, 318, "#6b3f22", 10, 3.2) + R(76, 26, 148, 278, "#2b2233", 6, 3) + strek("M150 26V214", "#e0b84e", 7) + C(150, 190, 44, "#ffd23f", 3.4) + C(150, 190, 31, "none", 2, "#b98a18") + strek("M150 234V276", "#c9ced8", 6) + seri(6, i => strek(`M144 ${240 + i * 6}l12 3`, "#6a7080", 2)) + R(134, 250, 32, 15, "#aab2c0", 3, 2.6) + pil(196, 250, 196, 178, "#7dffb0", 5) + pil(104, 178, 104, 250, "#ff9a8a", 5) + TX(206, 292, "fort", { s: 17, f: "#7dffb0" }) + TX(98, 292, "sakte", { s: 17, f: "#ffb3a6" }), "Nederst på pendelen sitter en liten mutter. Skrus den opp, går kula opp og klokka fortere. Skrus den ned, går klokka saktere", 260);
const helikopter = () => fig(320, 240, G(160, 20, 1, P("M-26 96V44L-86 20L-92 6L0 34L92 6L86 20L26 44V96Z", "#fff", 0) + P("M-24 100V50C-40 34 -70 24 -96 24V4C-60 4 -20 14 0 34C20 14 60 4 96 4V24C70 24 40 34 24 50V100Z", "#ffe08a", 3) + strek("M0 34V100M-24 100H24", S, 2.2, 'stroke-dasharray="5 5"') + P("M-12 100H12V196H-12Z", "#ffd05a", 3) + P("M-18 196H18V208H-18Z", "#aab2c0", 2.6)) + strek("M76 72C80 90 100 98 118 98M202 98C224 98 240 90 244 72", "#2f6fe0", 3) + pil(108, 97, 126, 98, "#2f6fe0", 3) + pil(243, 80, 246, 62, "#2f6fe0", 3) + TX(46, 40, "vinge", { s: 17, a: "end" }) + TX(190, 226, "binders", { s: 16, a: "start" }), "Et helikopter av papir med to vinger, et skaft og en binders nederst", 270);
// Sporene i rommet: åpent vindu, fjær, knust glass
const knust = () => fig(720, 380, R(0, 0, 720, 300, "#e9e2d2", 0, 0) + R(0, 300, 720, 80, "#b98a5d", 0, 0) + strek("M0 300H720", "#7b5a2a", 4) + seri(6, i => strek(`M${60 + i * 128} 302L${10 + i * 148} 380`, "#9c7146", 2))
  + R(40, 40, 170, 190, "#bfe3f5", 2, 5, "#fff") + R(36, 36, 178, 198, "none", 3, 4) + strek("M125 40V230M40 135H210", "#fff", 7) + P("M214 38L268 66V252L214 232Z", "#d9f0fb", 4) + strek("M241 52V242M214 135L268 158", "#fff", 6) + P("M26 30C44 90 20 170 34 250H8V30Z", "#c96a4a", 3) + strek("M34 120C70 110 80 126 104 118", "#fff", 3) + strek("M52 158C92 148 104 164 132 154", "#fff", 3)
  + R(410, 196, 240, 108, "#6b3f22", 4, 3.4) + strek("M410 222H650", "#a8713f", 3) + R(470, 236, 120, 40, "#f6ecd2", 3, 2.4, "#8a6d3f") + TX(530, 262, "Nr. 18  Terne", { s: 17, serif: true })
  + strek("M420 196V72H640V120L618 134L632 156L610 172L620 196", "#7fb3c9", 5) + strek("M420 72L520 72", "#fff", 2) + G(524, 194, 1, strek("M0 0V-26M12 0V-26", "#d9432a", 4) + P("M-48 -34C-30 -66 14 -72 40 -52C54 -56 66 -54 78 -46L56 -42C44 -20 4 -16 -20 -26C-34 -26 -46 -20 -72 -10C-66 -22 -58 -28 -48 -34Z", "#eef1f5", 3) + P("M14 -64C32 -70 48 -62 52 -50C40 -52 26 -56 14 -64Z", S, 0) + P("M78 -46L96 -42L76 -40Z", "#d9432a", 2.2) + C(56, -50, 2.6, "#fff", 0) + strek("M-40 -34C-20 -44 6 -44 22 -38", "#9aa5b5", 4))
  + [[664, 326, 0], [690, 344, 40], [640, 346, 80], [676, 362, 15], [612, 328, 120], [630, 364, 200]].map(([x, y, v]) => G(x, y, 1, P("M-12 6L0 -12L10 4Z", "#d9f0fb", 2.4), v)).join("") + [[330, 338, 20], [280, 322, -30], [366, 360, 70]].map(([x, y, v]) => G(x, y, 1, P("M-26 0C-12 -12 14 -10 26 0C14 8 -12 8 -26 0Z", "#8f97a5", 2.2) + strek("M-32 0H24", S, 1.8), v)).join(""), "Et rom i museet. Vinduet står åpent og gardinen blafrer. På golvet ligger tre grå fjær og biter av glass. Montren med en utstoppet terne har et hull i siden", 640);
// Volum med overløp
const overlop = () => { const vann = "#8ecdf0"; return fig(700, 330, R(0, 290, 700, 34, "#c79a63", 4, 2.4) + P("M86 76H338V96L372 112V124L338 114V290H86Z", "#eaf6fc", 0) + P("M86 98H338V112L366 124V128L338 118V290H86Z", vann, 0) + strek("M86 66V290H338V118M338 96V66M338 96L374 114M338 118L366 132", S, 4) + G(212, 214, .62, klump({ merke: false }) + P("M-20 -180C-60 -130 -160 -110 -164 0C-164 100 -90 132 10 128C110 132 160 60 152 -20C146 -110 50 -130 20 -180Z", "#ffffff", 3, "#5b7d8f", 'fill-opacity=".22"') + strek("M-30 -172H30", "#c0391f", 9)) + strek("M212 106V12", "#7b6540", 3.4)
  + strek("M370 126C392 134 404 148 406 168V206", vann, 9) + strek("M380 170V290H476V170", S, 4) + P("M382 214H474V288H382Z", vann, 0) + seri(6, i => strek(`M${i % 2 ? 460 : 452} ${276 - i * 13}H474`, S, 2)) + TX(488, 219, "1,05 L", { s: 24, a: "start", f: "#c0391f" }) + strek("M430 214H484", "#c0391f", 2, 'stroke-dasharray="4 4"') + TX(140, 60, "fullt til tuten", { s: 17, v: 600 }) + TX(566, 254, "vannet som\nrant over", { s: 18, v: 600 }), "En klump senkes i et kar som er fullt av vann. Vannet som renner over, samles i et målebeger og viser 1,05 liter", 640); };
// Tettheten til kjente stoffer på en skala
const TETT = [["furu", .5, "#c79a63"], ["is", .92, "#a9d8ee"], ["vann", 1, "#4a9ddb"], ["granitt", 2.7, "#b7a9a4"], ["slagg", 3, "#7a6a78"], ["jernmalm", 5.2, "#7a4a3a"], ["støpejern", 7.2, "#6b7280"], ["jern", 7.9, "#8a93a3"], ["bly", 11.3, "#4b5563"]];
const tettskala = () => fig(640, 366, TETT.map(([n, t, f], i) => { const y = 12 + i * 34; return TX(112, y + 20, n, { s: 18, a: "end", v: 600 }) + R(122, y + 2, t * 40, 25, f, 3, 2.2); }).join("") + R(122 + 7.45 * 40, 6, (8.2 - 7.45) * 40, 310, "#ffd23f", 0, 0, S, 'opacity=".45"') + strek(`M${122 + 7.8 * 40} 6V320`, "#c0391f", 3, 'stroke-dasharray="8 6"') + TETT.map(([, t], i) => TX(130 + t * 40, 32 + i * 34, tall(t), { s: 18, a: "start", halo: "#fff" })).join("") + TX(122 + 7.8 * 40, 346, "nummer 47", { s: 20, f: "#c0391f" }), "Søyler som viser tettheten i kilo per liter: furu 0,5, is 0,92, vann 1, granitt 2,7, slagg 3, jernmalm 5,2, støpejern 7,2, jern 7,9 og bly 11,3. Nummer 47 ligger på 7,8, med et felt fra 7,5 til 8,2", 580);
const rapport = () => fig(690, 196, [["1", "Spørsmål", "Hva lurte vi på?", "#cfe0ff"], ["2", "Hypotese", "Hva trodde vi, og hvorfor?", "#e6dbff"], ["3", "Framgangsmåte", "Hva gjorde vi?", "#ffe2bd"], ["4", "Resultat", "Hva målte vi?", "#d3f0d8"], ["5", "Konklusjon", "Hva betyr det?", "#ffd3cc"], ["6", "Feilkilder", "Hva kan være galt?", "#e6e4ee"]].map(([n, t, u, f], i) => { const x = 4 + (i % 3) * 234, y = 4 + Math.floor(i / 3) * 102; return R(x, y, 214, 82, f, 12, 2.6) + C(x + 24, y + 28, 14, "#fff", 2.4) + TX(x + 24, y + 34, n, { s: 17 }) + TX(x + 46, y + 35, t, { s: 19, a: "start" }) + TX(x + 14, y + 65, u, { s: 15, a: "start", v: 500 }) + (i % 3 < 2 ? pil(x + 215, y + 41, x + 233, y + 41, S, 3) : ""); }).join(""), "Seks bokser i rekkefølge: spørsmål, hypotese, framgangsmåte, resultat, konklusjon og feilkilder", 600);
const ORD = {
  "asteroide": "Et stykke av stein eller jern som går i bane rundt sola. De største er flere hundre kilometer brede.",
  "atmosfære": "Laget av gasser rundt en planet. Jordas atmosfære er lufta vår.",
  "bakterie": "En levende organisme med bare én celle. De fleste er ufarlige, og mange er nyttige.",
  "blindprøve": "En prøve der den som svarer, ikke vet hva som er hva, så forventningen ikke påvirker svaret.",
  "effekt": "Hvor fort noe bruker energi. Måles i watt (W).",
  "elektromagnet": "En spole med strøm rundt en jernkjerne. Den er magnetisk bare når strømmen er på.",
  "elektron": "En bitte liten ladd partikkel. Når mange elektroner beveger seg samme vei, har vi elektrisk strøm.",
  "erosjon": "Når vann, is eller vind graver og frakter bort løs stein, sand og jord.",
  "feilkilde": "Noe som kan gjøre at resultatet i en undersøkelse blir galt.",
  "feilsøking": "Å finne og rette feil, for eksempel i et program, ved å endre én ting om gangen.",
  "fjord": "En dal som er gravd ut av en isbre og fylt av hav.",
  "fornybar": "Blir ikke brukt opp. Sol, vind og vann er fornybare energikilder.",
  "forventning": "Det vi tror kommer til å skje. Den kan påvirke hva vi ser og måler.",
  "forvitring": "Når stein sprekker eller smuldrer på stedet der den ligger.",
  "fossil": "Rester eller spor av noe som levde for lenge siden.",
  "gjennomsnitt": "Summen av alle målingene delt på hvor mange det er.",
  "hormon": "Et stoff som går med blodet og gir beskjed til celler andre steder i kroppen.",
  "hypofysen": "En kjertel på størrelse med ei ert under hjernen. Den setter i gang puberteten.",
  "hypotese": "En gjetning med en grunn. Den må kunne prøves.",
  "isolator": "Et stoff som strømmen ikke slipper gjennom, for eksempel plast og glass.",
  "jordskorpa": "Det ytterste, tynne laget av jorda.",
  "kilowattime": "Energien som går med når noe på 1 kilowatt står på i én time. Forkortes kWh.",
  "kjemisk reaksjon": "Når stoffer blir til nye stoffer med andre egenskaper.",
  "krets": "En hel vei rundt for strømmen, fra den ene polen på batteriet til den andre.",
  "lav": "En sopp og en alge som lever sammen.",
  "leder": "Et stoff som strømmen går lett gjennom, for eksempel kobber.",
  "løkke": "En del av et program som blir gjort flere ganger.",
  "magma": "Smeltet stein under jordoverflaten. Når den kommer ut, heter den lava.",
  "mangfold": "Biologisk mangfold er alle artene, forskjellene innen hver art og alle naturtypene.",
  "mantel": "Det tykke laget av varm stein mellom jordskorpa og kjernen.",
  "metamorf bergart": "Stein som er forandret av trykk og varme, for eksempel gneis.",
  "magmatisk bergart": "Stein som er stivnet av magma eller lava, for eksempel granitt.",
  "sedimentær bergart": "Stein av sand, leire eller skjell som er presset sammen i lag.",
  "modell": "En forenklet utgave av noe som er for stort, for lite eller for skjult til at vi kan se det.",
  "morene": "Stein, grus og leire som en isbre har flyttet og lagt fra seg.",
  "mycel": "Nettet av tynne tråder som er selve soppen.",
  "månefase": "Hvor stor del av den opplyste siden av månen vi ser fra jorda.",
  "nervecelle": "En celle som tar imot og sender signaler i nervesystemet.",
  "observasjon": "Det du ser, hører eller måler.",
  "næringsnett": "Mange næringskjeder som henger sammen. Viser hvem som spiser hvem.",
  "partikkelmodellen": "En modell der alle stoffer er bygd av små partikler i bevegelse.",
  "parallellkobling": "En kobling der hver del har sin egen vei fra batteriet.",
  "plate": "En stor del av jordas ytterste lag. Platene flytter seg noen centimeter i året.",
  "refleks": "En rask bevegelse som skjer uten at du bestemmer det.",
  "samtykke": "Et ja som er frivillig og tydelig. Det kan tas tilbake.",
  "sensor": "En del som måler noe, for eksempel lys eller temperatur, og gjør det om til et tall.",
  "seriekobling": "En kobling der delene står etter hverandre på samme vei.",
  "slutning": "Det du mener at observasjonene betyr.",
  "spenning": "Hvor hardt batteriet skyver på elektronene. Måles i volt (V).",
  "spore": "En bitte liten celle som sopper sprer seg med.",
  "teori": "En forklaring i naturvitenskapen som er støttet av svært mange undersøkelser.",
  "tetthet": "Hvor mye én liter av et stoff veier.",
  "tradisjonell kunnskap": "Kunnskap som folk har prøvd ut og gitt videre gjennom mange generasjoner.",
  "variabel": "Noe som kan endre seg. I et forsøk endrer du én om gangen. I et program er det en boks med navn og verdi.",
  "vilkår": "Den delen av et program som velger, med «hvis» og «ellers»."
};
bok("natur-6", {
  navn: "Naturfag 6", under: "Museet som tok feil", fag: ["natur"], trinn: 6, sett: ["natur-7"], tegn: ["fysikk", "stoff", "natur", "dyr", "celle", "jord", "rom", "bolger", "kropp"], v: V, forside,
  om: "På Tindvik museum er skiltene like gamle som museet. På ett står det at sopp er planter. På et annet at ingen noen gang kommer til månen. Og på en tung, brun klump: «Slagg. Uten verdi.»\n\nNå fyller museet 75 år, og klasse 6A skal finne ut hvilke skilt som fortsatt stemmer. Men de får ikke ta ned et skilt fordi de tror det er feil. De må vise det.\n\nI denne boka lærer du å lage hypoteser og finne feilkilder, og hva som skjer når jern ruster og røre blir til vaffel. Du følger månen og isbreene, kobler kretser, programmerer en vaktrobot og blir kjent med hjernen og puberteten. Boka har nesten 40 forsøk og undersøkelser, oppgaver på fem nivåer, fasit og ordliste.\n\nOg så er det noen som har skrevet «Nei!» med blyant. Hvem var M.F.?",
  bruk: "Hver del starter med en forklaring. Les den rolig, og se nøye på tegningene og eksemplene. Løs så oppgavene. Begynn med de letteste, og gå videre når det sitter.\n\nSvarene står i fasiten bakerst. Prøv alltid selv før du ser etter. Skjønner du ikke hvorfor svaret er riktig, går du tilbake til forklaringen.\n\nTindvik, museet og menneskene der er funnet på. Alt om naturen, kroppen og de virkelige forskerne er sant, og tall som endrer seg, har årstall. Forsøkene er laget slik at du kan gjøre dem med ting dere har hjemme eller på skolen. Når det står at en voksen skal være med, er det en grunn til det.\n\nPå skuff.no/skolen finner du mange flere oppgaver til hver del, og modeller du kan stille på.",
  ord: ORD
}, () => [

/* ==================== 1 FORSKE ==================== */
{ navn: "Klokka som går for sakte", f: nr47(380),
  laer: ["lage en hypotese som kan prøves, og finne variablene i et forsøk", "skille mellom det du observerer, og det du slutter", "finne feilkilder og gjøre dem mindre", "regne ut gjennomsnitt og tetthet, og bruke tallene som bevis", "bruke «fordi» og «derfor» riktig når du forklarer årsak og virkning"],
  inn: [
    `Tindvik museum ligger i det gamle skolehuset ved brygga. Det åpnet i 1951, og overlærer Krag skrev alle de 240 skiltene selv, med svart blekk på tykk papp. Siden har nesten ingen rørt dem.

Nå er det høsten 2026, og museet fyller 75 år. Konservator Oddny Vik har bedt klasse 6A om hjelp til å gå gjennom skiltene før jubileet. Noen skilt er så gamle at forskerne har lært noe nytt siden. Noen var gale alt da de ble skrevet. De fleste stemmer fortsatt.

Det er én regel: **Ingen får ta ned et skilt fordi de tror det er feil. De må vise det.**

Ravna, Emil, Zahra og Tobias får den første hylla. Der oppdager de noe ingen har fortalt dem om. Under teksten på noen av skiltene har noen skrevet med blyant. Skriften er liten og bestemt, og hver gang står de samme to bokstavene til slutt.`,
    { f: skilt(47, "Slagg fra jernbruket", ["Funnet i bygda. Uten verdi."], ["Nei! Se etter.  M.F."]) },
    `Slagg er avfallet som blir igjen når man smelter jern ut av stein. Klumpen på bildet er på størrelse med en stor grapefrukt, og Tobias klarer så vidt å løfte den med én hånd.

– Hvem er M.F.? spør Emil.

– Det har jeg lurt på i elleve år, sier Oddny Vik.

For å finne ut om skiltet på nummer 47 stemmer, må gruppa først lære å arbeide som forskere. De begynner med noe enklere: ei klokke.`
  ],
  del: [
  { navn: "En gjetning med en grunn", ferd: ["nf6-hypotese"], antall: 1, inn: [
    `I gangen står ei gulvklokke fra 1840. Hver dag sakker den fem minutter, og når uka er over, går den mer enn en halv time feil. Overlærer Krag mente han visste hvorfor.`,
    { f: skilt(3, "Gulvklokke, 1840", ["Går for sakte fordi kula på pendelen er for lett.", "En tyngre kule er bestilt."], ["Kula kom i 1953. Går like sakte.  M.F."]) },
    `En **pendel** er noe som henger og svinger, som en huske eller en kule i ei snor. I ei gulvklokke er det pendelen som holder takten. For hver sving flytter et tannhjul seg ett hakk, og viserne går litt fram.

Krag hadde altså en idé om hvorfor klokka gikk feil. En idé er et fint sted å begynne. Men den må gjøres om til noe som kan prøves.

### Fra spørsmål til hypotese

Gruppa stiller et spørsmål: *Hva bestemmer hvor lang tid en pendel bruker på én svingning fram og tilbake?*

Så lager de hypoteser. En **hypotese** er en gjetning med en grunn. Den sier hva du tror, og hvorfor. Bruk gjerne mønsteret «Jeg tror at …, fordi …».

- Krag: «Jeg tror at en tung pendel svinger fortere, fordi den blir trukket hardere ned.»
- Zahra: «Jeg tror at en kort pendel svinger fortere, fordi den har kortere vei å gå.»

Begge er gode hypoteser. De har en grunn, og de kan **prøves**: Det finnes et forsøk som kan vise at de er gale. «Gamle klokker er finest» er ingen hypotese, for det er en mening. «Klokka går feil fordi den er forhekset» er heller ikke noen god hypotese. Uansett hva vi måler, kan den som tror på det, si at det var hekseriet.`,
    { regel: "En **hypotese** er et svar du tror på, med en grunn. Den må kunne prøves, og det må være mulig å finne ut at den er feil.", navn: "Hypotese" },
    `### Én ting om gangen

Alt som kan endre seg i et forsøk, kalles **variabler**. I pendelforsøket er det mange: hvor lang snora er, hvor tung kula er, hvor langt ut du slipper den, og hvor lang tid svingningen tar. For at forsøket skal være rettferdig, gir du variablene hver sin jobb:

- **én** variabel *endrer* du
- **én** variabel *måler* du
- resten *holder du like*

Skal du prøve hypotesen til Krag, endrer du bare massen. Snora må være like lang hver gang, og du må slippe fra samme høyde. Ellers vet du ikke hva som ga forskjellen.

Før du måler, lager du en **forutsigelse**: Hva venter du å se hvis hypotesen stemmer? «Hvis Krag har rett, bruker pendelen med tre muttere kortere tid enn pendelen med én.» Da har du bestemt deg på forhånd, og kan ikke lure deg selv etterpå.`,
    { f: pendler(), t: "Målingene fra Tindvik. Tallet er tiden for én svingning fram og tilbake." },
    { tenk: "Se på tegningen. Hvilken variabel er endret i det venstre forsøket, og hvilken er endret i det høyre? Hvilken hypotese får støtte?", svar: "Til venstre er massen endret (antall muttere). Til høyre er lengden endret. Tiden er lik når massen endres, men blir lengre når snora blir lengre. Zahras hypotese får støtte, og Krags får det ikke." },
    `### Hva sier tallene?

Én, to eller tre muttere: Tiden er den samme. Krags hypotese får altså **ikke støtte**. En tyngre kule blir riktignok trukket hardere ned, men den er også tyngre å sette i fart. De to tingene veier nøyaktig opp for hverandre.

Når snora blir lengre, tar svingningen lengre tid. Zahras hypotese får **støtte**. Legg merke til ordet: Vi sier at en måling *støtter* en hypotese, ikke at den er bevist en gang for alle. Noen andre kan komme med en måling i morgen som viser noe nytt.`,
    { f: diagram({ x: [0, 120, 20], y: [0, 2.5, .5], xn: "lengden på snora (cm)", yn: "tid for én svingning (s)", serier: [{ p: [[25, 1], [50, 1.42], [75, 1.74], [100, 2.01]] }], alt: "Graf som viser at tiden for én svingning øker fra 1,0 sekund ved 25 centimeter til 2,0 sekunder ved 100 centimeter", maks: 400 }), t: "Kurven stiger, men blir slakere. Snora må bli fire ganger så lang for at tiden skal bli dobbelt så lang." },
    { f: klokkeskrue(), side: true },
    `Nå vet gruppa hva som er galt med klokka. Pendelen er litt for lang. Nederst på den sitter en liten mutter. Skrus den opp, flytter kula seg oppover, og pendelen blir kortere. Emil skrur en halv omdreining om dagen og fører tabell. Etter to uker går klokka riktig.

Den nye kula som kom i 1953, hjalp ikke. Det visste M.F., for M.F. hadde **prøvd**.`,
    { feil: "Mange tror at et forsøk er mislykket når hypotesen ikke stemmer.", rett: "Et forsøk som viser at hypotesen er feil, har gitt deg noe du ikke visste. Krags tyngre kule var et godt forsøk. Det eneste som gikk galt, var at han ikke endret skiltet da svaret kom." },
    { eks: "Emil vil undersøke om planter vokser bedre med musikk. Lag et rettferdig forsøk.", los: ["**Hypotese:** «Jeg tror at karse vokser fortere med musikk, fordi lyden setter lufta og bladene i bevegelse.» Den kan prøves.", "**Endre:** musikk eller ikke. **Måle:** hvor høy karsen er etter ti dager.", "**Holde likt:** samme frø, like mye vann, samme lys og samme temperatur. Boksene må altså stå like lyst og like varmt, men så langt fra hverandre at bare den ene hører musikken.", "Boksen uten musikk er **kontrollgruppa**. Den viser hva som skjer når du ikke gjør noe spesielt. Uten den ville du ikke visst om karsen hadde vokst like fort uansett.", "**Forutsigelse:** Stemmer hypotesen, er karsen med musikk høyest. Er de like høye, får hypotesen ikke støtte, og det er også et svar."] },
    { gjor: "**Du trenger:** 120 cm hyssing, tre like muttere, en linjal, teip og ei klokke med sekunder.\n\n1. Skriv en hypotese om hva som bestemmer hvor lang tid en svingning tar.\n2. Fest snora øverst i en døråpning (et bord er for lavt når snora skal være 100 cm). Det skal være 50 cm ned til mutteren. Trekk den litt til siden, og slipp uten å dytte.\n3. Ta tiden på **ti** svingninger fram og tilbake, og del på ti. Da betyr det mindre om du trykker litt sent på klokka.\n4. Prøv med én, to og tre muttere. Knyt dem på samme sted, så de henger like langt ned.\n5. Bruk én mutter, og prøv lengdene 25, 50, 75 og 100 cm.\n\nFør tabell. Fikk du de samme tallene som i Tindvik? Hva kan være grunnen hvis du ikke fikk det?", navn: "Forsøk: pendelen" },
    { visste: "Det fortelles at **Galileo Galilei** fikk ideen om pendelen da han så ei lampe svinge i kirken i Pisa på 1580-tallet, og at han tok tiden med sin egen puls. Om det skjedde akkurat slik, vet vi ikke. Men vi vet at nederlenderen **Christiaan Huygens** bygde den første pendelklokka i 1656. Før det kunne klokker gå et kvarter feil på en dag. Med pendel var det snakk om sekunder." }
  ], oppg: [
    { grad: 1, sp: "Hvilken av disse er en hypotese?\n\na) Er is lettere enn vann?\n\nb) Jeg tror at en våt genser tørker fortere ute i vinden, fordi vinden frakter bort vanndampen.\n\nc) Høsten er den fineste årstiden.", svar: "b) er en hypotese. Den sier hva man tror, har en grunn og kan prøves. a) er et spørsmål, og c) er en mening." },
    { grad: 2, sp: "Zahra vil finne ut om papirfly med lang nese flyr lenger. Skriv hva hun skal endre, hva hun skal måle, og tre ting hun må holde like.", svar: "Endre: lengden på nesen. Måle: hvor langt flyet kommer. Holde likt for eksempel: samme papir, samme person som kaster, samme kasthøyde, inne uten vind." },
    { grad: 3, sp: "Tobias lar ti ark papir tørke. Fem våte ark henger i sola ute. Fem våte ark ligger i en bunke på badet. Arkene ute tørker først. «Sola tørker papir», sier Tobias.\n\na) Hvorfor er forsøket ikke rettferdig?\n\nb) Forklar hvordan han kan gjøre det bedre.", svar: "a) Flere ting er ulike: sol, vind, temperatur, og om arkene henger eller ligger i bunke. b) Han må endre bare én ting, for eksempel henge alle arkene likt ute på samme sted, men la fem henge i skyggen." },
    { grad: 4, sp: "En sekundviser skal flytte seg ett hakk hvert sekund. I mange gulvklokker bruker pendelen ett sekund på å svinge **én vei**. Bruk grafen til å finne omtrent hvor lang pendelen må være.", svar: "Én vei på ett sekund gir to sekunder fram og tilbake. På grafen svarer 2 sekunder til en lengde på omtrent 100 cm, altså rundt en meter." },
    { grad: 5, f: helikopter(), sp: "Klipp og brett et papirhelikopter som på tegningen. Planlegg en undersøkelse av hva som får det til å falle saktere. Skriv spørsmål, hypotese med «fordi», variabler, forutsigelse og en tom tabell med plass til tre forsøk for hver utgave. Gjennomfør den og skriv en konklusjon.", linjer: 6, svar: "For eksempel: Spørsmål: Faller helikopteret saktere med lange vinger? Hypotese: Jeg tror det, fordi lange vinger møter mer luft. Endre: vingelengden (4, 6, 8 og 10 cm). Måle: falltiden fra 2 meter. Holde likt: papir, skaft, binders, høyde og måten det slippes på. Forutsigelse: Hvis hypotesen stemmer, øker tiden med vingelengden." }
  ] },

  { navn: "Det du ser, og det du tror", ferd: ["nf6-feilkilder"], antall: 1, inn: [
    `En mandag morgen er montren til terna knust. Oddny Vik stopper gruppa i døra. «Ikke rør noe. Hva ser dere?»`,
    { f: knust(), stor: true },
    `– Noen har brutt seg inn, sier Emil.

– Det *ser* du ikke, sier Oddny. Hun har rett. Emil har hoppet over et steg.

En **observasjon** er noe du ser, hører, lukter, kjenner eller måler. En **slutning** er noe du tenker deg til ut fra observasjonene. «Vinduet er åpent» er en observasjon. «En tyv kom inn gjennom vinduet» er en slutning. Den kan stemme, men de samme sporene passer også med andre forklaringer.`,
    { tab: [["Observasjoner", "Mulige slutninger"], ["Vinduet står åpent, og gardinen blafrer.", "Noen glemte å lukke det. Vinden blåste det opp."], ["Montren har et hull i siden, og det ligger glass på golvet.", "Noe traff glasset."], ["Det ligger tre grå fjær på golvet. Terna i montren mangler ingen.", "En annen fugl har vært inne."]] },
    `Nå finnes det to forklaringer: en tyv eller en fugl. Hva kan skille dem? En tyv ville tatt noe. Ingenting er borte. En tyv mister ikke fjær. Fjærene er grå, akkurat som på byduene som sitter på mønet utenfor.

Slik er en god slutning bygd: Den passer med **alle** observasjonene, og den er bedre enn de andre forklaringene du har kommet på. Den kan likevel være feil. Derfor skriver forskere observasjoner og slutninger hver for seg.`,
    `### Når målingen lurer deg

Å måle er også å observere, men et tall kan være galt. Alt som kan gjøre en måling feil, kalles en **feilkilde**. Feilkilder finnes i alle forsøk, også hos de beste forskerne. Det gjelder å finne dem og gjøre dem små.

Først må du lese av riktig. I en **målesylinder** bøyer vannflata seg litt opp langs glasset. Hold øynene i høyde med vannet, og les av **nederst** i buen.`,
    { rad: [{ f: F.bilde("avlesing", { navn: true, anim: false }), t: "Øyet skal være i høyde med vannflata." }, { f: F.bilde("usikkerhet", { navn: true, anim: false }), t: "Pilene viser to slags feil: Alle kan bomme på samme måte, eller de kan spre seg." }] },
    `Det finnes to slags feil, og de må behandles ulikt:

**Tilfeldige feil** går litt hit og litt dit. Du trykker på klokka et øyeblikk for sent i ett forsøk og for tidlig i det neste. Slike feil blir mindre når du måler flere ganger og regner ut **gjennomsnittet**, for da jevner de hverandre ut.

**Faste feil** går samme vei hver gang. Da gruppa veide nummer 47, viste vekta 8,6 kg tre ganger på rad. Det så sikkert ut. Så løftet Ravna klumpen av, og vekta viste 0,4 kg uten noe på. Hver eneste veiing var 0,4 kg for høy! Et gjennomsnitt hjelper ikke mot det. Du må sjekke måleren.`,
    { eks: "Fire elever tar tiden på samme pendel, ti svingninger: 14,1 s, 14,3 s, 11,2 s og 14,2 s. Hva er det beste svaret?", los: ["Se på tallene først. Tre ligger tett sammen, og ett er helt annerledes. 11,2 s er en **avviker**.", "Spør hvorfor. Zahra forteller at hun talte åtte svingninger, ikke ti. Da vet vi at tallet er feil, og hvorfor.", "Mål på nytt og skriv ned hva som skjedde. Den nye målingen er 14,2 s. Vi stryker aldri et tall i smug bare fordi det ikke passer.", "Gjennomsnittet er $(14{,}1+14{,}3+14{,}2+14{,}2):4=56{,}8:4=14{,}2$ s. Én svingning tar altså 1,42 s."] },
    `En god rapport sier hvilke feilkilder som finnes, hvilken vei de drar, og hva du har gjort med dem. «Det kan ha vært feil» er ikke nok.`,
    { tab: [["Feilkilde", "Hva skjer med tallet?", "Hva kan du gjøre?"], ["Vekta viser 0,4 kg uten noe på.", "Alle målingene blir like mye for høye.", "Nullstill vekta, eller trekk fra 0,4."], ["Du starter klokka litt ujevnt.", "Noen blir for høye, andre for lave.", "Mål mange ganger, eller ta tiden på ti svingninger."], ["Termometeret står i sola.", "Alle blir for høye når sola skinner.", "Flytt det til skyggen."], ["Du vet hva du håper på.", "Du leser av litt til din egen fordel.", "La en som ikke vet det, lese av."]] },
    { tenk: "Emil måler hvor høyt en ball spretter. Han ser skrått ovenfra hver gang. Hvilken type feilkilde er det, og hjelper det å måle tjue ganger?", svar: "Det er en fast feil, for han ser fra samme kant hver gang. Tjue målinger hjelper ikke. Han må ha øynene i høyde med toppen av spretten, for eksempel ved å filme rett fra siden." },
    `### Fordi og derfor

Når du forklarer funnene dine, binder du sammen **årsak** og **virkning**: «Snora ble lengre, *derfor* tok svingningen lengre tid.» Da må du være sikker på hva som er årsaken.

Museet har solgt is om sommeren i mange år. I uker med mye issalg er det også mange som blir solbrente. Blir man solbrent av is? Nei. Både issalget og solbrentheten har en **felles årsak**: sola skinner. At to ting skjer samtidig, er ikke nok til å vite at den ene fører til den andre. Skal du finne ut det, må du gjøre et forsøk der du endrer den ene tingen og holder resten likt.`,
    { f: fig(560, 190, [["sola skinner", 280, 34, "#ffd23f"], ["folk kjøper is", 110, 150, "#cfe6ff"], ["folk blir solbrente", 450, 150, "#ffc9bf"]].map(([t, x, y, f]) => R(x - 100, y - 26, 200, 52, f, 12, 3) + TX(x, y + 7, t, { s: 19 })).join("") + pil(220, 64, 144, 120, S, 4) + pil(340, 64, 416, 120, S, 4) + strek("M214 150H346", "#c0391f", 4, 'stroke-dasharray="9 8"') + TX(280, 142, "ikke årsak", { s: 16, f: "#c0391f" }), "Sola er årsak både til at folk kjøper is og at folk blir solbrente. Det går ingen årsakspil mellom isen og solbrentheten", 460), t: "To ting kan henge sammen fordi en tredje ting styrer begge." },
    { feil: "Mange tror at det er flaut å skrive om feilkilder, for da ser forsøket dårlig ut.", rett: "Det er omvendt. Den som forteller hva som kan være galt, er til å stole på. Leseren vet hvor sikker hen kan være, og den neste som prøver, kan gjøre det bedre." },
    { tenk: "En klasse måler temperaturen ute kl. 8, 12 og 16. Termometeret henger i sola midt på dagen. Er det en tilfeldig feil eller en fast feil? Hva bør de gjøre?", svar: "Det er en fast feil: Tallet kl. 12 blir for høyt hver dag sola skinner. Å måle flere ganger hjelper ikke. Termometeret må henge i skyggen." },
    { gjor: "**Du trenger:** en gang eller et klasserom, et målebånd og ti personer.\n\n1. Alle måler lengden på rommet med egne skritt og ganger med sin egen skrittlengde. Skriv svaret i hemmelighet.\n2. Samle svarene i en tabell og regn ut gjennomsnittet.\n3. Mål med målebånd. Hvor langt unna var gjennomsnittet? Hvor langt unna var det svaret som bommet mest?\n4. Diskuter: Hvilke feil var tilfeldige? Var det noen fast feil, for eksempel at alle gikk med litt lengre skritt da de målte rommet, enn da de målte skrittet?", navn: "Undersøkelse: hvor gode er ti skritt?" }
  ], oppg: [
    { grad: 1, sp: "Skriv O for observasjon og S for slutning.\n\na) Det lukter røyk.\n\nb) Naboen griller.\n\nc) Termometeret viser 4 grader.\n\nd) Det blir frost i natt.", svar: "a) O, b) S, c) O, d) S" },
    { grad: 2, sp: "Vekta viser 30 gram når det ikke ligger noe på den. Emil veier en stein, og vekta viser 480 gram. Hvor mye veier steinen egentlig? Hva slags feil er dette?", svar: "480 − 30 = 450 gram. Det er en fast feil, for den er like stor hver gang." },
    { grad: 3, sp: "Fem målinger av hvor langt en ball ruller: 312 cm, 305 cm, 309 cm, 210 cm og 306 cm.\n\na) Hvilken er avvikeren?\n\nb) Hva bør du gjøre med den?\n\nc) Regn ut gjennomsnittet av de fire andre.", svar: "a) 210 cm. b) Finne ut hva som skjedde, måle på nytt og skrive det i rapporten. c) (312 + 305 + 309 + 306) : 4 = 1232 : 4 = 308 cm" },
    { grad: 4, sp: "En avis skriver: «Barn som har mange bøker hjemme, leser bedre. Kjøp derfor flere bøker!» Hvorfor er det ikke sikkert at bøkene i seg selv er årsaken? Foreslå minst én annen forklaring.", linjer: 3, svar: "At to ting henger sammen, viser ikke hva som er årsaken. For eksempel kan foreldre som liker å lese, både kjøpe mange bøker og lese mye høyt for barna. Da er det lesingen, og ikke antall bøker, som hjelper. Eller kanskje barn som leser godt, ønsker seg flere bøker." },
    { grad: 5, f: F.tabell([["Uke", "Regndager", "Besøkende"], ["1", "1", "42"], ["2", "5", "118"], ["3", "3", "80"], ["4", "6", "131"], ["5", "0", "35"]]), sp: "Tabellen viser fem sommeruker på museet.\n\na) Beskriv sammenhengen i tallene.\n\nb) Gi en forklaring med «fordi».\n\nc) Skriv en feilkilde, og fortell hvilke tall du ville samlet for å bli sikrere.", linjer: 5, svar: "a) Jo flere regndager, desto flere besøkende. b) For eksempel: Folk går på museet når det regner, fordi de ikke kan bade eller gå tur. c) Fem uker er lite, og andre ting kan ha skjedd samme uke, for eksempel en busstur, fellesferie eller en ny utstilling. Jeg ville samlet tall for flere somre og for hver dag, og notert hva annet som skjedde." }
  ] },

  { navn: "Hvor tett er nummer 47?", km: "KM13833 KM13834", inn: [
    `Hva er tyngst, ett kilo fjær eller ett kilo stein? De veier like mye. Men fjærene fyller en stor pose, og steinen ligger i hånda. Forskjellen heter **tetthet**: hvor mye masse det er i hver liter av stoffet.

Tetthet er nyttig fordi den hører til *stoffet* og ikke til tingen. En liten jernspiker og ei stor jerngryte har ulik masse, men samme tetthet. Finner du tettheten til en ukjent ting, har du en ledetråd til hva den er laget av. Tettheten sier også hva som flyter: Alt som er mindre tett enn vann, flyter. Derfor flyter is på vannet og tømmer på elva.`,
    { regel: "Tetthet = masse delt på volum. En liter vann veier 1 kg, så vann har tettheten 1 kg per liter.", navn: "Tetthet" },
    `Slagg har en tetthet på rundt 3 kg per liter. Den er laget av stein som har smeltet og stivnet, litt som mørkt glass, og den har ofte bobler. Stemmer skiltet på nummer 47, bør tettheten ligge der omkring. Det er en forutsigelse som kan prøves.

### Volumet av noe skeivt

Massen er grei: Etter at vekta er nullstilt, viser den **8,2 kg**. Volumet er verre. En kasse måler du med linjal, men nummer 47 er bulkete på alle kanter.

For over 2200 år siden skal **Arkimedes** på Sicilia ha løst det samme problemet for en konge som ville vite om krona hans var av ekte gull. Ideen er enkel: En ting under vann skyver bort like mye vann som den selv tar plass. Fyll et kar helt til tuten, senk tingen nedi, og mål vannet som renner over.

Oddny Vik vil ikke ha klumpen våt, så de legger den i en tett plastpose og klemmer ut lufta.`,
    { f: overlop(), t: "Vannet som renner over, har samme volum som klumpen." },
    { eks: "Nummer 47 veier 8,2 kg og skyver bort 1,05 L vann. Hvor tett er den?", los: ["Tetthet er masse delt på volum: $8{,}2:1{,}05\\approx 7{,}8$ kg per liter.", "Hvor sikkert er det? Målebegeret kan bare leses av på 0,05 L nær. Volumet er altså et sted mellom 1,00 L og 1,10 L.", "Er volumet 1,00 L, blir tettheten $8{,}2:1{,}00=8{,}2$. Er det 1,10 L, blir den $8{,}2:1{,}10\\approx 7{,}5$. Det riktige svaret ligger trolig mellom 7,5 og 8,2.", "Slagg er rundt 3. Selv med de største feilene vi kan tenke oss, er nummer 47 mer enn dobbelt så tett som slagg."] },
    { f: tettskala(), t: "Tetthet i kilo per liter. Det gule feltet viser hvor nummer 47 kan ligge når vi regner med feilkildene." },
    `Se hvor nyttig det var å regne med feilkildene. Det gule feltet er ganske bredt, så vi kan ikke si *nøyaktig* hva klumpen er. Men vi kan si noe sikkert om hva den **ikke** er: Den er ikke slagg, ikke granitt og ikke vanlig jernmalm.

### Vis det til andre

Et funn er ikke ferdig før andre kan kontrollere det. Når du presenterer en undersøkelse, bør leseren finne svar på seks ting: Hva lurte du på? Hva trodde du? Hva gjorde du? Hva målte du? Hva betyr det? Hva kan være feil? En tabell gir orden på tallene, og et diagram gjør det lett å sammenligne. Før noe blir trykt i et forskningstidsskrift, leser andre forskere arbeidet og leter etter feil.`,
    { f: rapport(), t: "Seks deler i en god rapport." },
    NOTAT(1, "Skiltet sier slagg. Tettheten er rundt 7,8 kg per liter, og slagg ligger rundt 3. **Skiltet stemmer ikke.** M.F. hadde rett i at vi burde se etter.\n\nMen vi vet ennå ikke hva klumpen er. Kanskje er det en klump jern fra det samme bruket? Da er bare halve skiltet feil."),
    { feil: "Mange tror at tunge ting synker og lette ting flyter.", rett: "Et skip på 50 000 tonn flyter, og en binders på ett gram synker. Det er tettheten som avgjør. Skipet er fullt av luft, så hele skipet sett under ett er mindre tett enn vannet." },
    { gjor: "**Du trenger:** ei kjøkkenvekt, et målebeger, vann, en stein, en potet og noen store muttere eller spikere.\n\n1. Skriv en hypotese: Hvilken ting er tettest, og hvorfor tror du det?\n2. Vei hver ting tørr.\n3. Ha 300 mL vann i målebegeret. Legg tingen forsiktig nedi, og les av på nytt. Forskjellen er volumet. 1 mL er 0,001 L.\n4. Regn ut tettheten i gram per milliliter. Det blir samme tall som kilo per liter.\n\n**Resultat:** En stein havner ofte mellom 2,5 og 3, jern nær 7,9 og en potet rett over 1.\n\n**Forklaring:** Poteten er mest vann, men har litt stivelse og sukker som gjør den tettere. Hva skjer med poteten hvis du løser mye salt i vannet? Prøv!", navn: "Forsøk: finn tettheten" }
  ], oppg: [
    { grad: 1, sp: "En kloss har tettheten 0,7 kg per liter, og en annen har 1,4 kg per liter. Hvilken flyter i vann? Forklar.", svar: "Den med tettheten 0,7. Vann har tettheten 1, og det som er mindre tett enn vann, flyter." },
    { grad: 2, sp: "En stein veier 540 g. Når den legges i et målebeger, stiger vannet fra 300 mL til 500 mL.\n\na) Hvor stort er volumet?\n\nb) Regn ut tettheten.\n\nc) Bruk skalaen i kapitlet. Hva slags stein kan det være?", svar: "a) 500 − 300 = 200 mL. b) 540 : 200 = 2,7 g per mL (det samme som kg per liter). c) Granitt" },
    { grad: 3, sp: "Emil glemte å klemme ut lufta av plastposen da han målte volumet. Ble volumet for stort eller for lite? Hva skjedde med tettheten han regnet ut?", svar: "Lufta tar også plass, så volumet ble for stort. Når massen deles på et for stort tall, blir tettheten for liten." },
    { grad: 4, sp: "En armring veier 193 g og har et volum på 15 mL. Selgeren sier at den er av rent gull. Gull har tettheten 19,3 g per mL. Snakker selgeren sant?", svar: "193 : 15 ≈ 12,9 g per mL. Det er langt under 19,3. Var ringen av rent gull, ville volumet vært 10 mL. Ringen er altså ikke av rent gull." },
    { grad: 5, sp: "Skriv en kort rapport om nummer 47 med de seks delene fra figuren i kapitlet. Den skal være så tydelig at en annen klasse kan gjøre det samme etter deg.", linjer: 7, svar: "For eksempel: Spørsmål: Er nummer 47 slagg? Hypotese: Skiltet stemmer, for det lå et jernbruk i bygda. Framgangsmåte: Vi veide klumpen, la den i en tett pose, senket den i et kar som var fullt til tuten, og målte vannet som rant over. Resultat: 8,2 kg og 1,05 L, altså rundt 7,8 kg per liter. Konklusjon: Slagg er rundt 3 kg per liter, så klumpen er ikke slagg. Feilkilder: Volumet kan bare leses av på 0,05 L nær, og det kan ha vært luft igjen i posen." }
  ] }
  ],
  sam: ["En **hypotese** er en gjetning med en grunn. Den må kunne prøves.", "I et rettferdig forsøk endrer du **én** variabel, måler **én** og holder resten like. **Kontrollgruppa** får alt som vanlig.", "En **observasjon** er det du ser eller måler. En **slutning** er det du tenker deg til.", "**Tilfeldige feil** blir mindre når du måler flere ganger og regner ut gjennomsnittet. **Faste feil** må du finne og rette.", "At to ting skjer samtidig, betyr ikke at den ene er **årsaken** til den andre.", "**Tetthet** er masse delt på volum. Den forteller hva noe kan være laget av, og om det flyter.", "Målinger **støtter** en hypotese eller gjør det ikke. En feil hypotese gir også ny kunnskap."] }
]);
}
