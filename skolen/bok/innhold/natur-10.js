/* Naturfag 10: «Øya ingen får gå i land på». Den røde tråden er Surtsey, øya som steg opp av havet sør for Island i 1963. Alt er dokumentert: ingen personer, tall eller hendelser i tråden er funnet på.
   Hvert kapittel åpner med noe som virkelig har hendt, og ender med ett punkt av SØKNADEN om å få gå i land. Skjemaet er laget for boka, kravene er de ekte reglene.
   Poenget til slutt (den sterkeste søknaden er kanskje den som ikke trenger å gå i land) røpes ikke på forsiden, i ordlista eller i kapittelnavnene.
   Fakta (kilder: Surtseyjarfélagið, Surtsey Research 14–16, Óskarsson m.fl. 2020, Magnússon m.fl. 2014 i Biogeosciences, Wasowicz m.fl. 2025 i Ecology Letters, Esperante og Óskarsson 2022, IUCN):
   to 14.11.1963 kl. 07.15  utbruddet sees fra Ísleifur II, 130 m havdyp        | areal: 1967 2,7 · 1975 2,0 · 1998 1,47 · 2002 1,40 · 2012 1,3 · 2019 1,24 km²
   fr 15.11.1963  øy        | fr 6.12.1963 første mennesker i land (21 dager)      | arter som er funnet (karplanter): 1965 1 · 67 4 · 70 6 · 75 18 · 78 21 · 85 21 · 87 24 · 90 28 · 95 44 · 2000 54 · 03 59 · 07 68 · 15 74 · 21 79
   lø 4.4.1964    lava      | to 3.6.1965 første karplante, strandreddik          | levende arter: 1975 13 · 85 11 · 90 23 · 95 35 · 2000 47 · 05 50 · 07 64 · 13 59 · 15 64 · 21 66
   1965 fredet, før utbruddet var over | ma 5.6.1967 utbruddet slutt (1299 dager) | strandarve, registrerte planter: 1970 62 · 71 53 · 72 72 · 73 536 · 74 856 · 75 418 · 76 496 · 77 617 · 78 3123
   1969 tomatplanten | 1985/86 måkekoloni | 2008 verdensarv | 2009 værstasjon | 2017 tre borehull | 2026 helikopterplassen kan utvides fra 36 til 100 m²
   Tegnesakene deles gjennom BOKER["natur-10"].v. Kapittel 1 står her, resten i natur-10b.js og utover, ett kapittel per fil. */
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
const fellesaarsak = (topp, a, b, alt) => fig(620, 214, R(190, 4, 240, 56, "#dbe8f5", 8, 2) + TX(310, 39, topp, { s: 19 }) + pil(240, 62, 150, 132, S, 3) + pil(380, 62, 470, 132, S, 3) + R(10, 136, 270, 70, "#fdf0c8", 8, 2) + TX(145, a.includes("\n") ? 164 : 177, a, { s: 18 }) + R(340, 136, 270, 70, "#fdf0c8", 8, 2) + TX(475, b.includes("\n") ? 164 : 177, b, { s: 18 }), alt, 560);
const soylediagram = (l, o) => { const b = o.b || 560, h = o.h || 270, m = Math.max(...l.map(x => x[1])), B = (b - 60) / l.length, Y = v => h - 50 - v / m * (h - 96); return fig(b, h, l.map(([n, v, f], i) => R(44 + i * B + 3, Y(v), B - 6, h - 50 - Y(v), f || "#7fa9d4", 2, 1.6) + TX(44 + i * B + B / 2, h - 28, n, { s: 16, v: 500 }) + (v > 0 ? TX(44 + i * B + B / 2, Y(v) - 7, tall(v), { s: 15.5, v: 500 }) : "")).join("") + strek(`M44 ${h - 50}H${b - 10}`, S, 2.2) + TX(b - 10, h - 5, o.xn, { s: 16, a: "end" }) + TX(4, 17, o.yn, { s: 16, a: "start" }), o.alt, o.maks || b); };
const BRUN = "#8a6a4f", TUFF = "#c9a876", LAVA = "#5a5661", HAV = "#c3dce8", SAND = "#d5d0c4", LYSGRONN = "#9fc48a";
/* ---------- Kartene: Island er regnet om fra Natural Earth (1,28 km per enhet), Surtsey er tegnet etter kartene fra 1967 og 2019 i Óskarsson m.fl. 2020 (4,63 m per enhet) ---------- */
const ISLAND = "M354 11L339 22L342 29L334 35L338 41L353 39L355 49L349 61L348 68L367 62L364 67L378 76L384 75L388 84L394 84L393 91L389 102L397 106L394 110L381 112L396 111L394 118L400 113L400 123L396 129L382 122L394 136L393 141L386 144L391 147L383 148L386 151L369 159L370 170L367 182L360 181L352 191L342 196L336 190L335 196L324 201L323 205L314 208L300 224L291 233L284 235L278 231L276 239L268 238L253 245L248 242L239 252L245 252L239 264L233 268L232 263L225 264L228 270L210 276L188 272L169 263L153 262L138 247L116 232L116 225L108 234L97 235L92 232L82 234L71 231L64 234L56 234L59 211L64 221L77 218L89 211L85 205L92 207L96 201L88 200L96 191L107 186L97 186L88 194L82 192L88 187L85 184L88 176L102 163L79 179L75 171L76 154L68 148L64 151L30 146L27 151L20 152L16 149L13 137L21 134L29 138L33 134L44 135L45 129L54 132L62 126L64 131L75 127L83 130L97 130L99 115L88 123L70 117L72 112L95 97L92 89L82 95L72 83L66 82L65 87L49 80L46 88L41 86L22 93L20 88L13 84L0 82L10 72L24 81L17 71L27 76L20 69L17 59L20 59L42 75L38 66L45 64L31 62L27 53L29 48L40 53L30 41L31 36L40 40L35 32L43 25L53 30L55 38L64 43L64 52L67 39L80 52L78 39L64 31L60 24L67 22L78 24L70 19L72 14L62 18L56 6L66 4L71 8L76 5L86 13L87 22L95 22L103 30L104 40L110 38L111 45L117 48L119 60L112 74L110 85L116 82L114 92L120 97L123 111L125 95L130 105L128 91L131 83L139 75L140 85L146 92L153 77L155 71L149 46L149 41L161 37L168 57L175 60L176 69L184 72L186 65L182 53L187 41L197 43L197 35L205 31L216 42L216 51L223 54L228 61L229 71L233 64L227 54L223 40L225 33L238 35L249 52L256 49L262 31L270 30L272 36L288 31L290 22L286 16L285 3L303 0L308 4L306 10L315 12L313 21L322 26L327 32L329 22L336 21L344 11Z";
const OY67 = "M224 22L241 23L262 32L272 38L290 59L315 107L334 178L377 229L386 239L388 257L382 281L372 301L365 329L363 401L354 425L315 461L292 489L280 495L265 496L234 489L198 487L161 474L137 457L96 439L74 414L55 394L16 351L4 318L3 309L14 289L29 232L60 182L111 136L130 127L148 112L170 75L186 43L194 34L207 25Z";
const OY19 = "M298 54L302 58L306 122L319 158L337 186L348 205L363 233L367 260L367 274L365 287L337 336L289 387L274 393L248 395L242 392L234 395L215 389L194 375L164 337L148 309L124 284L105 253L105 241L98 234L89 208L90 194L95 177L101 169L115 154L126 148L153 143L208 126L222 127L235 133L244 130L281 93Z";
const TUFFEN = "M95 177L101 169L115 154L126 148L153 143L208 126L222 127L235 133L262 137L285 150L312 168L332 196L336 216C332 240 318 262 300 270C286 274 272 262 268 250C262 236 246 232 236 238C222 246 214 262 205 282C196 290 184 290 182 276C184 250 196 214 186 194C170 176 130 176 108 186Z";
const TANGEN = "M298 54L302 58L306 122L319 158L332 180C318 170 300 152 285 146C268 138 256 134 244 130L281 93Z";
const islandskart = (o = {}) => { const k = 1.42, x0 = 20, y0 = 14, X = x => x0 + x * k, Y = y => y0 + y * k;
  let u = R(0, 0, 640, 446, HAV, 6, 0) + `<g transform="translate(${x0} ${y0}) scale(${k})">${P(ISLAND, "#dbd5c3", 1.2, "#5c6b74")}${o.plater ? P("M-14 286L61 233L115 217L176 223L229 192L262 161L278 74L287 26L230 -14", "none", 3.2, ROD, 'stroke-dasharray="8 5"') : ""}</g>`;
  if (o.plater) u += TX(X(150), Y(120), "nordamerikanske\nplate", { s: 20, halo: "#dbd5c3" }) + TX(X(322), Y(132), "eurasiske\nplate", { s: 20, halo: "#dbd5c3" });
  const punkt = (x, y, n, dx, dy, a, f) => C(X(x), Y(y), 6, f || S, 2, "#fff") + TX(X(x) + dx, Y(y) + dy, n, { s: 19, a, halo: x < 60 || y > 268 ? HAV : "#f4f1e8" });
  u += punkt(87.7, 207, "Reykjavík", 12, -8, "start") + (o.grindavik ? punkt(67.5, 232.9, "Grindavík", -8, 28, "middle") : "") + (o.carbfix ? punkt(107.7, 217.5, "Hellisheiði", 12, 10, "start") : "") + punkt(149.5, 271.9, "Heimaey", 14, 8, "start") + punkt(136.4, 282.7, "Surtsey", -14, 16, "end", ROD);
  u += strek(`M508 424h${rd(100 / 1.2776 * k)}M508 418v12M${rd(508 + 100 / 1.2776 * k)} 418v12`, S, 2.2) + TX(508 + 50 / 1.2776 * k, 412, "100 km", { s: 17, halo: HAV });
  return fig(640, 446, u, o.alt || "Kart over Island. Surtsey ligger rett sør for landet, litt sørvest for øya Heimaey", 600); };
// Kartet over øya: 1967 (stiplet) og 2019
const oykart = (o = {}) => { const k = .84, x0 = 14, y0 = 0, X = x => x0 + x * k, Y = y => y0 + y * k;
  let u = R(0, 0, 640, 428, HAV, 6, 0) + `<g transform="translate(${x0} ${y0}) scale(${k})">` + P(OY67, "#dfe7e8", 2.4, "#4d6470", 'stroke-dasharray="9 7"') + P(OY19, "#a39fa9", 2.8, "#3c3a42") + P(TANGEN, SAND, 0) + P(TUFFEN, TUFF, 1.4, "#8a6f45") + (o.koloni === false ? "" : E(231, 352, 43, 34, "#7fb069", 1.6, "#4c7a3b")) + C(155, 216, 15, "#6d6874", 2.2, "#3c3a42") + C(236, 270, 9, "#6d6874", 2.2, "#3c3a42") + (o.hull ? C(...o.hull, 7, ROD, 2.4, "#fff") : "") + "</g>";
  const lapp = (y, x, yy, t) => strek(`M372 ${y - 6}L${rd(X(x))} ${rd(Y(yy))}`, S, 1.8) + C(X(x), Y(yy), 3.6, S, 0) + TX(378, y, t, { s: 18.5, a: "start" });
  u += lapp(56, 298, 100, "tangen: sand og stein") + lapp(122, 290, 196, o.tuff || "tuffen: aske som er\nblitt til stein") + lapp(214, 326, 298, "lava") + (o.koloni === false ? "" : lapp(268, 246, 352, "måkekolonien:\ngrønt gress")) + (o.hull ? "" : "") + strek(`M372 340L${rd(X(340))} ${rd(Y(420))}`, S, 1.8) + C(X(340), Y(420), 3.6, S, 0) + TX(378, 346, "kysten i 1967", { s: 18.5, a: "start" });
  u += strek(`M480 408h${rd(500 / 4.63 * k)}M480 402v12M${rd(480 + 500 / 4.63 * k)} 402v12`, S, 2.2) + TX(480 + 250 / 4.63 * k, 396, "500 m", { s: 17 });
  return fig(640, 428, u, o.alt || "Kart over Surtsey. En stiplet strek viser kysten i 1967. Innenfor ligger øya slik den var i 2019, omtrent halvparten så stor, med en tange i nord, brun tuff i midten, grå lava i sør og et grønt felt med gress i måkekolonien", 620); };
/* ---------- Askeskyen: runde skyer som lyses opp fra venstre, svarte stråler av aske nederst ---------- */
const blande = (a, b, t) => "#" + [0, 2, 4].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const askesky = (x, y, s, fro, id) => { const r = terning(fro), l = [];
  for (let i = 0; i < 92; i++) { const t = Math.pow(i / 91, .86), v = r() * 2 - 1, b = 62 + t * 215; l.push([(t * t * 150) + v * b, -26 - t * 520 + (r() - .5) * 40, 40 + t * 52 + r() * 26, v, t]); }
  l.sort((a, b) => b[3] - a[3]);
  const g = l.map(([X, Y, q, v, t]) => { const lys = Math.max(0, Math.min(1, (1 - v) / 2)), f = lys > .55 ? blande("9a93a6", "f6dcc2", (lys - .55) / .45) : blande("343849", "9a93a6", lys / .55); return C(X, Y, q, blande("20222d", f.slice(1), .9), 0) + C(X - q * .26, Y - q * .22, q * .66, blande(f.slice(1), "fff3e2", .2 + lys * .22), 0, S, 'opacity=".55"'); }).join("");
  const str = [[-100, -176, 26, 1], [36, -262, 28, 1], [98, -196, 26, 1], [-158, -96, 22], [-122, -36, 16], [-64, -206, 25], [-20, -246, 26], [70, -160, 24], [150, -108, 22], [126, -40, 16]].map(([a, b, w, bak]) => { const L = Math.hypot(a, b), nx = -b / L, ny = a / L, pk = q => [a * q * (.55 + .45 * q), b * (q + .12 * q * (1 - q))]; const side = v => seri(6, i => { const q = .16 + i * .14, [X, Y] = pk(q), [X2, Y2] = pk(q + .1), br = w * (.62 - q * .5), ut = br + 4 + r() * 6; return `L${rd(X + v * nx * ut)} ${rd(Y + v * ny * ut - 8 - r() * 10)}L${rd(X2 + v * nx * br * .7)} ${rd(Y2 + v * ny * br * .7)}`; }); const h = side(1), n = side(-1).split("L").filter(Boolean).reverse().map(s => "L" + s).join(""); return P(`M${rd(nx * w * .6)} 6${h}L${a} ${b}${n}L${rd(-nx * w * .6)} 6Z`, bak ? "#3b3a45" : "#17171d", 0); }).join("");
  return G(x, y, s, g + str + strek("M70 -330l-22 44l20 8l-30 52", "#fff6c9", 3.4) + strek("M-52 -262l16 34l-16 10l14 30", "#fff6c9", 2.6)); };
const bat = (x, y, s, f = "#2f6ea8") => G(x, y, s, P("M-92 0C-96 -14 -98 -26 -100 -38C-60 -28 40 -26 104 -46C98 -24 88 -8 78 4H-84Z", f, 3.4, KULL) + strek("M-98 -24C-50 -14 50 -14 100 -32", "#fff", 4) + P("M-66 -34V-84H-18V-32Z", "#f1ece0", 3.2, KULL) + R(-60, -76, 13, 16, "#ffd76a", 1, 2.2, KULL) + R(-40, -76, 13, 16, "#ffd76a", 1, 2.2, KULL) + strek("M-42 -84V-128M44 -34V-116M44 -108L-8 -62M44 -108L88 -44", KULL, 3.4) + C(-42, -130, 5, "#ffe9a0", 1.6, KULL));
/* ---------- Forsiden: snitt gjennom havet i november 1963 ---------- */
const forside = () => { const r = terning(63), id = "f10"; const VL = 474, BU = 934;
  let u = `<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#17233c"/><stop offset=".55" stop-color="#51597c"/><stop offset=".85" stop-color="#d98d5b"/><stop offset="1" stop-color="#f6c98a"/></linearGradient><linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f7f95"/><stop offset=".35" stop-color="#1f5570"/><stop offset="1" stop-color="#0a2233"/></linearGradient><linearGradient id="${id}k" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#4c4543"/><stop offset=".5" stop-color="#2c282b"/><stop offset="1" stop-color="#1b191d"/></linearGradient><radialGradient id="${id}g" gradientUnits="userSpaceOnUse" cx="560" cy="980" r="330"><stop offset="0" stop-color="#ffb04a" stop-opacity=".95"/><stop offset=".4" stop-color="#e8582b" stop-opacity=".5"/><stop offset="1" stop-color="#c4402f" stop-opacity="0"/></radialGradient><radialGradient id="${id}s" gradientUnits="userSpaceOnUse" cx="60" cy="452" r="360"><stop offset="0" stop-color="#fff1c9"/><stop offset=".25" stop-color="#ffd694" stop-opacity=".7"/><stop offset="1" stop-color="#ffd694" stop-opacity="0"/></radialGradient><clipPath id="${id}c"><rect width="1000" height="1060" rx="10"/></clipPath><clipPath id="${id}n"><path d="M40 ${BU + 6}C250 900 392 690 474 ${VL - 24}Q520 ${VL - 40} 540 ${VL - 14}H584Q604 ${VL - 42} 650 ${VL - 22}C730 690 860 900 1010 ${BU}V1070H-10V${BU + 4}Z"/></clipPath></defs><g clip-path="url(#${id}c)">`;
  u += R(0, 0, 1000, 480, `url(#${id}h)`, 0, 0) + R(0, 0, 1000, 480, `url(#${id}s)`, 0, 0) + seri(26, () => C(r() * 420, r() * 200, 1 + r() * 1.6, "#fff", 0, S, `opacity="${rd(.3 + r() * .5)}"`)) + askesky(562, 446, 1, 1963, id);
  // havet
  u += R(0, VL, 1000, 600, `url(#${id}v)`, 0, 0);
  // fjellet under vann
  u += `<g clip-path="url(#${id}n)">` + R(-10, 400, 1020, 700, `url(#${id}k)`, 0, 0) + seri(9, i => { const d = i * 34; return strek(`M${rd(60 + d * .9)} ${BU + 6 + d * .3}C${rd(260 + d * .72)} ${rd(900 + d * .3)} ${rd(400 + d * .5)} ${rd(690 + d * .5)} ${rd(480 + d * .28)} ${rd(VL - 20 + d * .5)}`, i % 2 ? "#6a5c55" : "#8d7a6c", 3, 'opacity=".5"') + strek(`M${rd(990 - d * .9)} ${BU + d * .3}C${rd(852 - d * .72)} ${rd(900 + d * .3)} ${rd(726 - d * .5)} ${rd(690 + d * .5)} ${rd(646 - d * .28)} ${rd(VL - 18 + d * .5)}`, i % 2 ? "#4a4144" : "#66595a", 3, 'opacity=".5"'); }) + R(-10, BU + 26, 1020, 120, "#23303b", 0, 0) + seri(6, i => strek(`M-10 ${BU + 34 + i * 22}C300 ${BU + 28 + i * 22} 700 ${BU + 42 + i * 22} 1010 ${BU + 32 + i * 22}`, "#3c4c59", 3)) + R(180, 640, 760, 430, `url(#${id}g)`, 0, 0) + P(`M520 1070C532 900 540 700 546 ${VL - 20}H578C584 700 592 900 606 1070Z`, "#e8582b", 0) + P(`M540 1070C548 900 553 700 555 ${VL - 20}H569C572 700 578 900 588 1070Z`, "#ffd06a", 0) + "</g>";
  u += strek(`M-10 ${BU + 6}C60 ${BU + 4} 90 ${BU} 130 ${BU - 8}M900 ${BU - 14}C940 ${BU - 4} 970 ${BU} 1010 ${BU}`, "#5f7382", 4);
  // damp og bobler i vannet, fisk
  u += seri(46, () => { const v = r() < .5 ? -1 : 1, h = r(); return C(562 + v * (96 + h * 150 + r() * 40), VL + 20 + h * 250, 3 + r() * 7, "none", 2, "#bfe0ea", `opacity="${rd(.25 + r() * .4)}"`); });
  const fisk = (x, y, s) => G(x, y, 1, P(`M0 0C${10 * s} ${-9 * s} ${30 * s} ${-9 * s} ${42 * s} 0C${30 * s} ${9 * s} ${10 * s} ${9 * s} 0 0L${-14 * s} ${-8 * s}V${8 * s}Z`, "#0b2b3d", 0, S, 'opacity=".75"')); u += seri(15, i => fisk(96 + (i % 5) * 58 + (Math.floor(i / 5) % 2) * 26 + r() * 8, 636 + Math.floor(i / 5) * 44 + r() * 14, .74 + r() * .2)) + G(0, 0, 1, seri(6, i => fisk(812 + (i % 3) * 54 + r() * 20, 606 + Math.floor(i / 3) * 42 + r() * 14, .8)));
  // overflaten og båten
  u += P(`M-10 ${VL}q40 -9 80 0t80 0t80 0t80 0t80 0t80 0V${VL + 22}H-10ZM650 ${VL}q30 -9 60 0t60 0t60 0t60 0t60 0t60 0V${VL + 22}H640Z`, "#6fa8ba", 0, S, 'opacity=".55"') + strek(`M-10 ${VL}q40 -9 80 0t80 0t80 0t80 0t80 0t60 -2M650 ${VL}q30 -9 60 0t60 0t60 0t60 0t60 0t60 0`, "#e8f3f5", 4) + bat(196, VL + 2, 1.02) + P(`M110 ${VL + 8}h176l-20 26h-130Z`, "#e9c98d", 0, S, 'opacity=".22"');
  // dybdeskalaen
  u += strek(`M34 ${VL}V${BU}`, "#d9eaf0", 3) + [[0, "0 m"], [50, "50"], [100, "100"], [130, "130 m"]].map(([m, t]) => strek(`M34 ${rd(VL + m * (BU - VL) / 130)}h20`, "#d9eaf0", 3) + TX(62, VL + m * (BU - VL) / 130 + (m ? 9 : 40), t, { s: 27, a: "start", f: "#eaf4f7" })).join("");
  return fig(1000, 1060, u + "</g>", "Snitt gjennom havet. Fra havbunnen på 130 meters dyp stiger et svart fjell med glødende lava i midten og bryter overflaten. Over vannet står en enorm søyle av aske og damp, opplyst av en lav sol. En liten fiskebåt ligger utenfor", 1000); };
/* ---------- Kapittel 1: figurer ---------- */
const AREAL = [[1967, 2.7], [1975, 2.0], [1998, 1.47], [2002, 1.40], [2012, 1.3], [2019, 1.24]];
const ARTER = [[1965, 1], [1967, 4], [1970, 6], [1972, 11], [1975, 18], [1978, 21], [1985, 21], [1987, 24], [1990, 28], [1995, 44], [2000, 54], [2003, 59], [2007, 68], [2013, 69], [2015, 74], [2021, 79]];
const LEVENDE = [[1975, 13], [1985, 11], [1990, 23], [1995, 35], [2000, 47], [2005, 50], [2007, 64], [2013, 59], [2015, 64], [2021, 66]];
const STRAND = [[1970, 62], [1971, 53], [1972, 72], [1973, 536], [1974, 856], [1975, 418], [1976, 496], [1977, 617], [1978, 3123]];
const aar = v => String(v);
const arealgraf = (o = {}) => diagram({ x: [1965, 2025, 10], y: [0, 3, .5], xt: aar, xn: "år", yn: "areal (km²)", b: 480, h: 300, L: 46, serier: [...(o.linje ? [{ p: [[1967, 2.7], [1997.9, 0]], f: ROD, punkt: false, glatt: false, stiplet: true, navn: "prognosen\nfra 1975", sted: [1983, .58], a: "end" }] : []), { p: o.til ? AREAL.slice(0, o.til) : AREAL, f: BLA, linje: !o.til }], alt: "Seks målte punkter for arealet av Surtsey: 2,7 kvadratkilometer i 1967, 2,0 i 1975, 1,47 i 1998, 1,40 i 2002, 1,3 i 2012 og 1,24 i 2019. Kurven faller bratt først og så slakere" + (o.linje ? ". En stiplet rett linje gjennom de to første punktene når null i 1998" : "") });
const artsgraf = (o = {}) => diagram({ x: [1965, 2025, 10], y: [0, 80, 20], xt: aar, xn: "år", yn: "antall plantearter", b: 500, h: 310, L: 42, serier: [{ p: ARTER, f: GRONN, glatt: false, navn: o.levende ? "funnet til nå" : "", sted: [2002, 66], a: "end" }, ...(o.levende ? [{ p: LEVENDE, f: ORANSJE, glatt: false, navn: "levde det året", sted: [2006, 31], a: "start" }] : [])], ekstra: o.maaker === false ? null : (X, Y) => strek(`M${rd(X(1986))} ${rd(Y(0))}V${rd(Y(70))}`, S, 2, 'stroke-dasharray="5 5"') + TX(X(1984.6), Y(70) + 6, "måkene kommer", { s: 15.5, a: "end" }), alt: "Antall plantearter som er funnet på Surtsey: 1 i 1965, 18 i 1975, 21 i 1978 og fortsatt 21 i 1985. Etter at måkene slo seg ned rundt 1986, stiger kurven til 28 i 1990, 54 i 2000 og 79 i 2021" + (o.levende ? ". En lavere kurve viser artene som levde samme år: 13 i 1975, 47 i 2000 og 66 i 2021" : "") });
const strandgraf = () => { const p = []; for (let t = 0; t <= 8.01; t += .25) p.push([1970 + t, 62 * Math.pow(1.632, t)]); return diagram({ x: [1970, 1978, 1], y: [0, 3500, 500], xt: aar, xn: "år", yn: "planter av strandarve", b: 500, h: 310, L: 58, serier: [{ p, f: ROD, punkt: false, navn: "modellen: ganger\n1,63 hvert år", sted: [1974.2, 2350] }, { p: STRAND, f: GRONN, linje: false }], alt: "Ni målte punkter for antall strandarveplanter fra 1970 til 1978, og en kurve som vokser raskere og raskere. Punktene ligger både over og under kurven" }); };
const tomat = () => fig(260, 268, P("M0 230C20 172 62 150 96 168C120 182 126 214 118 246H0Z", "#6d6874", 2.6) + P("M260 236C250 176 214 146 176 160C146 172 136 210 142 246H260Z", "#57535e", 2.6) + seri(16, i => C(14 + (i * 37) % 92, 188 + (i * 23) % 50, 2.6 + i % 3, "#3f3c46", 0)) + seri(14, i => C(160 + (i * 41) % 88, 184 + (i * 19) % 54, 2.4 + i % 3, "#3a3741", 0)) + P("M0 246H260V262Q260 264 256 264H4Q0 264 0 262Z", "#a99f90", 2.2)
  + strek("M130 246C128 206 134 160 130 104", "#4d8a3a", 6) + [[130, 206, -1], [131, 184, 1], [131, 158, -1], [130, 134, 1], [130, 110, -1]].map(([x, y, v], i) => { const l = 54 - i * 7; return strek(`M${x} ${y}q${v * l * .5} -14 ${v * l} -6`, "#4d8a3a", 3) + [.35, .62, .9].map(q => E(x + v * l * q, y - 14 * q - (q > .8 ? -4 : 6), 11 - i, 6.4 - i * .4, "#6fae4f", 1.4, "#3a6b2b", `transform="rotate(${v * (q > .8 ? 12 : -30)} ${rd(x + v * l * q)} ${rd(y - 14 * q)})"`)).join(""); }).join("") + E(130, 98, 8, 12, "#7cbb5a", 1.4, "#3a6b2b")
  + strek("M30 246V104M24 246h12M24 104h12", S, 2.2) + TX(30, 92, "15 cm", { s: 18 }), "En liten tomatplante på omtrent 15 centimeter vokser i en sprekk mellom to lavasteiner", 230);
const glass = () => fig(640, 232, [0, 1, 3, 5, 7].map((d, i) => G(20 + i * 124, 24, 1, P("M10 0H94V10L90 14V138Q90 146 82 146H22Q14 146 14 138V14L10 10Z", "#f7fbfd", 2.4) + (i ? P("M15 46H89V138Q89 145 82 145H22Q15 145 15 138Z", "#bcdcec", 0) + strek("M15 46H89", "#7fb0c8", 2) : "") + seri(9, j => E(26 + j * 6.6, 136 - (j * 5) % 11, 4.4, 2.8, "#a0622d", 1, "#5b3516", `transform="rotate(${j * 47} ${26 + j * 6.6} ${136 - (j * 5) % 11})"`)) + TX(52, 176, d === 1 ? "1 dag" : d + " dager", { s: 19 }))).join("") + TX(72, 224, "kontroll", { s: 17, v: 500 }), "Fem glass med frø. Det første er uten vann og er kontroll. De fire andre har saltvann, og frøene har ligget i 1, 3, 5 og 7 dager", 600);
const spiregraf = () => diagram({ x: [0, 8, 1], y: [0, 20, 4], xn: "dager i saltvann", yn: "frø som spirte (av 20)", b: 440, h: 270, L: 40, serier: [{ p: [[0, 19], [1, 18], [3, 15], [5, 11], [7, 6]], f: GRONN, glatt: false }], alt: "Fem punkter som synker: 19, 18, 15, 11 og 6 frø spirte etter 0, 1, 3, 5 og 7 dager i saltvann" });
const risikotavle = ting => { const k = [["#d9ead2", "#d9ead2", "#fbe7a8"], ["#d9ead2", "#fbe7a8", "#f3b9a6"], ["#fbe7a8", "#f3b9a6", "#e98f7c"]], n = ["lite", "litt", "svært"]; return fig(640, 318, [0, 1, 2].map(s => TX(100, 74 + (2 - s) * 84, n[s] + "\nsannsynlig", { s: 17, a: "end" }) + [0, 1, 2].map(a => R(112 + a * 176, 28 + (2 - s) * 84, 172, 80, k[s][a], 5, 1.6)).join("")).join("") + [0, 1, 2].map(a => TX(198 + a * 176, 302, n[a] + " alvorlig", { s: 17 })).join("") + ting.map(([s, a, t]) => TX(198 + a * 176, 28 + (2 - s) * 84 + 46 - (t.split("\n").length - 1) * 10, t, { s: 17, f: "#22272e" })).join(""), "Tabell med sannsynlighet oppover og alvor mot høyre. " + ting.map(([s, a, t]) => `${t.replace(/\n/g, " ")}: ${n[s]} sannsynlig og ${n[a]} alvorlig`).join(". "), 620); };
const saale = () => fig(270, 300, P("M96 6C140 0 176 26 182 74C186 112 176 146 170 176C166 206 170 224 168 250C164 286 138 296 118 294C92 292 74 276 74 246C74 220 80 200 74 170C64 134 50 104 52 68C54 34 70 10 96 6Z", "#3b3f47", 3, KULL) + seri(8, i => strek(`M${62 + Math.abs(i - 3) * 2} ${40 + i * 18}q28 12 54 0q28 -12 52 0`, "#7c828c", 7)) + seri(4, i => strek(`M84 ${216 + i * 18}h76`, "#7c828c", 7)) + [[96, 86, 20], [148, 120, -30], [118, 156, 60], [104, 244, 10], [142, 62, 80]].map(([x, y, v]) => G(x, y, 1, E(0, 0, 9, 5.4, "#e9b949", 1.8, "#6b4a12") + strek("M8 0q8 -4 12 -10M8 0q9 0 14 -3", "#e9b949", 1.8), v)).join("") + strek("M196 60L160 62M196 60L224 60", S, 2) + TX(228, 56, "frø", { s: 19, a: "start" }) + TX(196, 220, "jord", { s: 19, a: "start" }) + strek("M192 214L158 210", S, 2) + P("M96 204q10 -8 24 -2q14 -6 26 2q-6 8 -24 6q-18 4 -26 -6Z", "#7a5a3c", 1.4, "#4b3521"), "Undersiden av en støvelsåle. Fem frø og litt jord sitter fast i mønsteret", 230);
const likevekt = () => diagram({ x: [0, 100, 20], y: [0, 5, 1], xn: "antall arter på øya", yn: "arter per år", b: 460, h: 290, L: 40, serier: [{ p: [[0, 4.5], [100, .5]], f: GRONN, punkt: false, glatt: false, navn: "nye arter\nkommer", sted: [14, 3.05], a: "middle" }, { p: [[0, 0], [100, 4]], f: ROD, punkt: false, glatt: false, navn: "arter\ndør ut", sted: [86, 2.55], a: "middle" }], ekstra: (X, Y) => strek(`M${rd(X(56.25))} ${rd(Y(2.25))}V${rd(Y(0))}`, S, 2, 'stroke-dasharray="5 5"') + C(X(56.25), Y(2.25), 7, GUL, 2) + TX(X(56.25), Y(2.25) - 16, "balanse", { s: 16, halo: "#fff" }), alt: "To linjer som krysser hverandre. Når det er få arter på øya, kommer det mange nye og få dør ut. Når det er mange arter, er det omvendt. Der linjene krysses, er det balanse" });
const smitte = () => { const kj = b => { let s = .999, i = .001, l = [[0, .1]]; for (let d = 1; d <= 120; d++) { const n = b * s * i, f = .1 * i; s -= n; i += n - f; if (d % 4 === 0) l.push([d, i * 100]); } return l; }; return diagram({ x: [0, 120, 20], y: [0, 40, 10], xn: "dager", yn: "syke samtidig (prosent)", b: 480, h: 290, L: 40, serier: [{ p: kj(.36), f: ROD, punkt: false, navn: "A", sted: [41, 35] }, { p: kj(.2), f: BLA, punkt: false, navn: "B", sted: [86, 17] }], alt: "To smittekurver. A stiger raskt og når en høy topp tidlig. B har en topp som er omtrent halvparten så høy og kommer senere" }); };
const fagfelle = () => { const k = (x, y, b, t, f) => R(x, y, b, 62, f, 8, 2) + TX(x + b / 2, y + 27, t, { s: 18 }); return fig(640, 250, k(0, 8, 190, "Forskerne sender\ninn artikkelen", "#dbe8f5") + k(225, 8, 190, "Redaktøren velger\nfagfeller", "#fdf0c8") + k(450, 8, 190, "Fagfellene leter\netter svakheter", "#fdf0c8") + k(450, 168, 190, "Forskerne svarer\nog retter", "#dbe8f5") + k(225, 168, 190, "Redaktøren sier\nja eller nei", "#fdf0c8") + k(0, 168, 190, "Andre kan teste\nog gjenta", "#dcead2") + pil(192, 39, 222, 39) + pil(417, 39, 447, 39) + pil(545, 72, 545, 164) + pil(448, 199, 418, 199) + pil(223, 199, 193, 199) + strek("M590 164C616 130 612 104 590 74", GRA, 2.4, 'stroke-dasharray="6 5"') + TX(500, 126, "ofte flere\nrunder", { s: 17, v: 500 }), "Seks bokser i en runde: Forskerne sender inn artikkelen, redaktøren velger fagfeller, fagfellene leter etter svakheter, forskerne svarer og retter, redaktøren sier ja eller nei, og til slutt kan andre teste og gjenta. Mellom fagfellene og forskerne kan det gå flere runder", 620); };
const trapp = () => { const l = [["én studie", "et spennende spørsmål", "#fbe3d6"], ["flere har fått samme svar", "nå begynner det å ligne kunnskap", "#fdf0c8"], ["oversikt over alle studiene", "svakhetene i hver enkelt jevnes ut", "#e2ecd5"], ["mange metoder, samme svar", "da bygger vi hus, medisiner og lover på det", "#cfe3cf"]]; return fig(640, 292, l.map(([a, b, f], i) => R(i * 50, 222 - i * 72, 640 - i * 50, 70, f, 4, 2) + TX(i * 50 + 18, 252 - i * 72, a, { s: 19, a: "start" }) + TX(i * 50 + 18, 276 - i * 72, b, { s: 17, a: "start", v: 500 })).join(""), "En trapp med fire trinn, nedenfra: én studie, flere har fått samme svar, oversikt over alle studiene, og øverst mange metoder som gir samme svar", 620); };
// 78 arter: hvor mange har frø med en «reiseform», og hvor mange er funnet i fuglemøkk eller gulpeboller andre steder
const artsruter = () => { const rad = (y, t, f) => TX(0, y, t, { s: 18, a: "start" }) + seri(78, i => R(2 + (i % 26) * 24.4, y + 12 + Math.floor(i / 26) * 24, 21, 20, f(i), 3, 1.4)); return fig(640, 236, rad(16, "Frøet har en form som passer til en lang reise", i => i < 19 ? "#e9a93a" : i < 32 ? "#f6dfae" : "#f4f1ea") + rad(140, "Frø av arten er funnet i møkk eller gulp fra vannfugler", i => i < 62 ? "#6fae4f" : "#f4f1ea"), "To rutenett med 78 ruter hver, én for hver planteart. I det øverste er 19 ruter mørkt farget og 13 lyst farget. I det nederste er 62 ruter farget", 620); };
const planteark = (x, y, s, f = "#6fae4f") => G(x, y, s, seri(7, i => { const v = -72 + i * 24; return G(0, 0, 1, E(0, -20, 6.5, 13, f, 1.4, "#3a6b2b"), v); }) + C(0, 0, 5, "#fff", 1.4, "#3a6b2b"));
const overlapp = (rader, fra, til, steg, xn, alt) => { const X = v => 50 + (v - fra) / (til - fra) * 520, H = rader.length * 74; let u = ""; rader.forEach(([n, d, f], i) => { const m = d.reduce((a, b) => a + b, 0) / d.length, s = (Math.max(...d) - Math.min(...d)) / 2, y = 34 + i * 74; u += R(X(m - s), y - 20, X(m + s) - X(m - s), 40, f, 5, 0, S, 'opacity=".45"') + strek(`M${rd(X(m))} ${y - 24}v48`, f, 4) + d.map((v, j) => C(X(v), y + (d.indexOf(v) !== j ? 12 : 0), 6, "#fff", 2.2)).join("") + TX(14, y + 7, n, { s: 21 }); }); u += strek(`M50 ${H}H570`, S, 2.2); for (let v = fra; v <= til; v += steg) u += strek(`M${rd(X(v))} ${H}v7`, S, 1.8) + TX(X(v), H + 26, tall(v), { s: 16, v: 500 }); return fig(600, H + 50, u + TX(570, H + 46, xn, { s: 16, a: "end" }), alt, 560); };
const rovdyr = () => { let h = 40, g = 9; const a = [[0, 40]], b = [[0, 9]]; for (let i = 1; i <= 4000; i++) { const dt = .01, dh = .6 * h - .04 * h * g, dg = .012 * h * g - .6 * g; h += dh * dt; g += dg * dt; h += 0; if (i % 50 === 0) { a.push([i * dt, h]); b.push([i * dt, g]); } } return diagram({ x: [0, 40, 10], y: [0, 100, 20], xn: "år", yn: "antall dyr", b: 500, h: 280, L: 46, serier: [{ p: a, f: BLA, punkt: false, navn: "harer", sted: [3.6, 90] }, { p: b, f: ORANSJE, punkt: false, navn: "gauper", sted: [14.2, 30] }], alt: "To bølgende kurver. Toppene for harene kommer først, og toppene for gaupene kommer litt etter" }); };
/* ---------- Sammendraget: forsøket, usikkerheten og modellen i tre små bilder ---------- */
const trebilder = () => { const rute = (i, navn, under, inni) => G(i * 218, 0, 1, R(0, 0, 204, 196, "#fff", 8, 2) + TX(102, 27, navn, { s: 18 }) + inni + TX(102, 184, under, { s: 16.5, v: 500 }));
  const kopp = (x, f, t) => P(`M${x} 52L${x + 7} 128H${x + 55}L${x + 62} 52`, "none", 2.4) + P(`M${x + 2} 74L${x + 7} 128H${x + 55}L${x + 60} 74Z`, f, 1.6) + seri(5, k => E(x + 15 + k * 8, 120 - (k % 2) * 7, 4.5, 3, "#c99a5b", 1.2)) + TX(x + 31, 152, t, { s: 16.5 });
  const felt = (y, a, b, m, f) => R(a, y, b - a, 26, f, 4, 2) + strek(`M${m} ${y - 4}v34`, S, 3);
  return fig(640, 196, rute(0, "endre én ting", "alt annet er likt", kopp(26, "#bcdcec", "salt") + kopp(116, "#eef6fa", "ferskt")) + rute(1, "usikkerhet", "ingen sikker forskjell", R(84, 44, 44, 104, "#fbe3d6", 0, 0) + felt(54, 40, 128, 84, "#9fc0de") + felt(104, 84, 174, 129, "#f3c39c") + TX(24, 73, "A", { s: 17 }) + TX(24, 123, "B", { s: 17 })) + rute(2, "vekst", "ingen vekst går evig", strek("M24 50V150H188", S, 2.2) + strek("M24 142L176 98", BLA, 3) + strek("M24 144C92 140 138 124 164 50", ROD, 3) + TX(68, 106, "+ like mye", { s: 16.5, f: BLA }) + TX(88, 62, "ganger like mye", { s: 16.5, f: ROD })), "Tre små bilder. To kopper med frø der bare saltet er forskjellig. To måleområder som overlapper. En rett linje som øker like mye hver gang, og en kurve som blir brattere og brattere", 600); };
const ORD = {
  "absorpsjon": "At et stoff tar opp stråling, for eksempel lys eller varme.",
  "aktiveringsenergi": "Energien som må til for å få en reaksjon i gang.",
  "albedo": "Hvor stor del av sollyset en flate kaster tilbake.",
  "allmenning": "Noe alle kan bruke, men ingen eier alene, som havet eller lufta.",
  "aminosyre": "Byggestein i proteiner. Det finnes tjue slag i kroppen.",
  "analog": "Et signal som kan ha alle verdier, ikke bare bestemte trinn.",
  "antibiotika": "Medisin som dreper bakterier eller stopper veksten deres. Virker ikke på virus.",
  "antigen": "Den delen av en inntrenger som immunforsvaret kjenner igjen.",
  "antistoff": "Protein som passer til ett bestemt antigen og fester seg til det.",
  "atomnummer": "Antall protoner i kjernen. Bestemmer hvilket grunnstoff det er.",
  "betennelse": "Kroppens raske svar på en skade: rødt, varmt, hovent og vondt.",
  "biologisk mangfold": "Variasjonen i gener, arter og økosystemer.",
  "blindprøve": "En prøve uten det du leter etter. Den viser hva du ville målt uansett.",
  "bæreevne": "Hvor mange individer et område kan gi mat og plass til over tid.",
  "CRISPR": "Metode for å klippe i arvestoffet på et bestemt sted.",
  "drivhuseffekt": "At gasser i lufta tar opp varmestråling fra jorda og sender noe av den tilbake.",
  "effekt": "Energi i sekundet. Måles i watt.",
  "eksoterm": "En reaksjon som gir fra seg varme.",
  "eksponentiell vekst": "Vekst der noe øker med en fast prosent i hvert tidsrom.",
  "elektromagnetiske bølger": "Bølger som går med lysfarten: radio, varmestråling, lys, røntgen og flere.",
  "endosymbiose": "At én celle lever inne i en annen. Slik ble mitokondriene til.",
  "endoterm": "En reaksjon som tar opp varme fra omgivelsene.",
  "energikvalitet": "Hvor stor del av energien som kan gjøre et arbeid.",
  "enzym": "Protein som får en bestemt reaksjon i cellen til å gå fortere.",
  "eukaryot": "Celle med kjerne, som i dyr, planter og sopp.",
  "eutrofiering": "At vann får for mye næring, så algene vokser og oksygenet på bunnen blir brukt opp.",
  "flaskehals": "Når en bestand har vært svært liten og derfor har mistet genetisk variasjon.",
  "flokkimmunitet": "At så mange er immune at smitten dør ut og også beskytter dem som ikke er det.",
  "fossil": "Spor eller rester av liv fra svært lang tid tilbake.",
  "fotosyntese": "At planter, alger og noen bakterier lager sukker av karbondioksid og vann med energi fra lys.",
  "fusjon": "At lette atomkjerner smelter sammen. Slik får stjernene energi.",
  "gen": "En del av arvestoffet med oppskriften på noe cellen kan lage.",
  "gyldighetsområde": "Det en modell er prøvd på, og der vi kan stole på den.",
  "halveringstid": "Tiden det tar før halvparten av et stoff er igjen.",
  "hukommelsescelle": "Hvit blodcelle som husker en inntrenger i mange år.",
  "hypotese": "Et mulig svar med en begrunnelse, som kan vise seg å være galt.",
  "immunforsvar": "Alt i kroppen som stopper, finner og husker inntrengere.",
  "isotoper": "Atomer av samme grunnstoff med ulikt antall nøytroner.",
  "karbonkretsløp": "Karbonets vei mellom luft, liv, hav, jord og stein.",
  "kodon": "Tre baser etter hverandre i arvestoffet. De står for én aminosyre.",
  "kontrollbit": "Ekstra bit som gjør at mottakeren kan merke en feil.",
  "korrelasjon": "At to ting endrer seg i takt. Det betyr ikke at den ene er årsaken til den andre.",
  "kryptering": "Å gjøre en melding uleselig for alle som ikke har nøkkelen.",
  "lysår": "Avstanden lyset går på ett år, omtrent 9,5 billioner kilometer.",
  "maskinlæring": "At et program stiller inn seg selv etter mange eksempler.",
  "massetall": "Antall protoner og nøytroner i kjernen til sammen.",
  "metan": "Drivhusgass med ett karbonatom og fire hydrogenatomer. Virker sterkt, men forsvinner raskere enn karbondioksid.",
  "mitokondrie": "Del av cellen der mesteparten av celleåndingen skjer.",
  "mutasjon": "En endring i arvestoffet.",
  "naturlig utvalg": "At de som passer best til omgivelsene, får flest avkom som vokser opp.",
  "nitrogenfiksering": "Å gjøre nitrogen fra lufta om til stoffer plantene kan bruke.",
  "nøytrino": "Svært liten partikkel som nesten aldri støter bort i noe.",
  "plasmid": "Liten ring av arvestoff i en bakterie.",
  "platetektonikk": "Teorien om at jordskorpa er delt i plater som beveger seg.",
  "prokaryot": "Celle uten kjerne, som en bakterie.",
  "reproduserbar": "At andre kan gjøre undersøkelsen på nytt og få det samme.",
  "resistens": "At en bakterie tåler et middel som før tok livet av den.",
  "risikovurdering": "Å tenke gjennom hva som kan gå galt, og hva du gjør for å unngå det.",
  "sensor": "Del som gjør noe i naturen om til et elektrisk signal. Også den som vurderer deg på eksamen.",
  "spekter": "Lyset delt opp etter bølgelengde.",
  "stamcelle": "Celle som kan bli til flere andre slags celler.",
  "tilbakekobling": "Når virkningen av noe påvirker årsaken, og gjør den sterkere eller svakere.",
  "tuff": "Bergart av vulkansk aske som er blitt hard.",
  "usikkerhet": "Hvor mye en måling kan bomme, ofte skrevet med ±.",
  "vaksine": "Noe som lærer immunforsvaret å kjenne igjen en sykdom uten at du får den.",
  "varmepumpe": "Maskin som flytter varme fra et kaldt sted til et varmere.",
  "virkningsgrad": "Hvor stor del av energien som blir til det du ville ha."
};
const V = { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, LILLA, BRUN, TUFF, LAVA, HAV, SAND, LYSGRONN, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, fellesaarsak, islandskart, oykart, askesky, bat, blande, OY67, OY19, AREAL, ARTER, LEVENDE, STRAND, aar, planteark, ISLAND };

bok("natur-10", {
  navn: "Naturfag 10", under: "Øya ingen får gå i land på", fag: ["natur"], trinn: 10, sett: ["natur-10"], tegn: ["natur", "stoff", "fysikk", "kjemi", "bolger", "jord", "kropp", "celle", "rom", "dyr"], v: V, forside,
  om: "En novembermorgen i 1963 steg det en øy opp av havet sør for Island. Før utbruddet var over, ble den stengt for alle. Siden har forskere fulgt med på hva som skjer når et sted begynner helt på nytt.\n\nDu følger dem gjennom grunnskolens siste naturfagår: stein som blir til på ett år, energi, klima, gener og arter, jorda og stjernene, kroppen din og sendere som virker uten folk. Underveis skriver du din egen søknad om å få gå i land.",
  bruk: "Boka har ni kapitler. De åtte første følger naturfaget på 10. trinn. Hver del begynner med forklaringer og eksempler, og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Gå videre når det sitter, og hopp tilbake når det ikke gjør det. Kapitlene ender med «Test deg selv», der du selv må finne ut hva oppgavene handler om. Det niende kapitlet handler om eksamen. Skriv svarene i din egen bok. Fasiten står bakerst, sammen med en ordliste.\n\nØya i boka heter Surtsey, og alt du leser om den, har hendt. Ingen er funnet på. Tallene er hentet fra forskernes egne artikler, og tall som endrer seg, har årstall. Der boka selv har laget en undersøkelse så du kan øve, står det.\n\nHvert kapittel ender med ett punkt av **Søknaden**. For å gå i land på Surtsey må man søke. Skjemaet er laget for denne boka, men reglene du må følge, er de ekte. Skriv svarene i et eget dokument eller bak i boka di. Etter åtte kapitler har du en søknad, og i det niende legger du den fram.",
  ord: ORD
}, () => [

/* ==================== 1 SLIK BLIR KUNNSKAP TIL ==================== */
{ navn: "Slik blir kunnskap til", f: islandskart(),
  laer: ["gjøre et løst spørsmål om til et forsøk som kan gi svar, og vurdere risikoen", "si hvor gode målinger er, og oppdage når en sammenheng ikke er en årsak", "bruke modeller for vekst, halvering og balanse, og si hvor de slutter å gjelde", "forklare hvordan forskere samarbeider, kontrollerer hverandre og skifter mening", "skrive et forskningsspørsmål som tåler å bli lest av andre"],
  inn: [
    `Torsdag 14. november 1963, klokka 07.15. Fiskebåten Ísleifur II ligger sør for Island, og det er ennå mørkt. Kokken om bord ser det først: en svart søyle av røyk rett opp fra havet. Kapteinen tror det kan være et skip som brenner, og setter kursen dit for å hjelpe.

Det var ikke noe skip. Det var havbunnen.

130 meter under båten hadde et vulkanutbrudd begynt, trolig noen dager før. Neste dag stakk det en øy opp av sjøen. Ti uker senere var den 174 meter høy. Den fikk navnet Surtsey, etter Surtr, jotnen med ild i den norrøne mytologien. Utbruddet varte i 1299 dager, til 5. juni 1967. Da var øya 2,7 km² stor.`,
    { f: oykart(), t: "Surtsey i 2019. Bølgene har tatt mer enn halvparten av øya siden utbruddet var over." },
    `### Et sted som begynner på nytt

På Surtsey fantes det ingenting. Ikke et strå, ikke en bille, ikke jord å vokse i. Biologer visste godt hva som lever på gamle øyer. Men hvordan kommer livet *dit*? I hvilken rekkefølge? Det hadde nesten ingen kunnet se fra begynnelsen.

Den nye øya ga dem sjansen. Den kunne også bli ødelagt med det samme. En eneste gjest med gress i støvlene, og man ville aldri mer få vite hva naturen hadde gjort på egen hånd. Derfor ble Surtsey fredet i 1965, mens utbruddet fortsatt var i gang. I 2008 kom øya på verdensarvlista til UNESCO.`,
    { regel: "- Du kan ikke gå i land uten skriftlig tillatelse.\n- Du kan ikke ta med dyr, planter, frø eller jord dit.\n- Du kan ikke forstyrre noe eller ta med deg noe uten at det står i tillatelsen.\n- Alt avfall skal være med tilbake.", navn: "Reglene på Surtsey" },
    `Hver sommer får en liten gruppe forskere være der noen dager. Resten av året er det måker, seler og en værstasjon.

Vil *du* dit, må du søke. Det skal du gjøre i denne boka, med ett punkt i hvert kapittel. Først trenger du et spørsmål. Det er vanskeligere enn det høres ut.`
  ],
  del: [
  { navn: "Spørsmål naturen kan svare på", ferd: ["nf10-forsok"], antall: [1, 1, 1, 1, 1], inn: [
    `Sommeren 1969 fant botanikeren Ágúst Bjarnason en plante ingen hadde ventet. Mellom to lavasteiner sto det en tomatplante, omtrent 15 centimeter høy.

Fugler hadde ikke brakt den dit, og ikke havet. Forklaringen lå i klumpen planten vokste i. En av dem som var på øya, hadde ikke rukket fram til toalettet, og tomatfrø tåler turen gjennom en tarm. Planten ble fjernet. Folk flest fikk ikke høre historien før rundt 2014, 45 år senere.`,
    { f: tomat(), side: true, t: "Tomatplanten fra 1969. Tegningen er laget etter beskrivelsen." },
    `Episoden er mer enn morsom. Surtsey er på en måte et stort forsøk der naturen får holde på uten hjelp. Da må ingen dytte borti. Det gjelder alle forsøk: Du må vite hva som virker inn på resultatet, og du må holde deg selv utenfor.

### Fra undring til spørsmål

«Hvordan kommer planter til en øy?» er et godt sted å begynne og et umulig sted å måle. Hvilke planter? Hvor langt? Hva skal du telle?

Den første karplanten på Surtsey var strandreddik, funnet 3. juni 1965 nede ved vannkanten. Kanskje kom frøet flytende. Da kan du spørre om noe som lar seg prøve:

> Hvor mange frø spirer etter å ha ligget i saltvann i 0, 1, 3, 5 og 7 dager?

Nå vet du hva du skal endre, hva du skal telle, og hva svaret vil si.`,
    { regel: "**Uavhengig variabel:** det du bestemmer og endrer. *Dager i saltvann.*\n\n**Avhengig variabel:** det du måler. *Antall frø som spirer.*\n\n**Kontrollvariabler:** alt annet som kan virke inn, og som du holder likt. *Slags frø, saltmengde, temperatur, lys og vann etterpå.*", navn: "Variablene i et forsøk" },
    { f: glass(), t: "Forsøket på en benk. Frøene i det første glasset har aldri ligget i saltvann. De er **kontrollen** du sammenligner med." },
    `Uten kontrollen vet du ingenting. Spirer bare 12 av 20 frø etter en uke i saltvann, kan det være saltet. Det kan også være gamle frø.

### Hypotesen må kunne tape

En **hypotese** er et mulig svar med en begrunnelse: «Jo lenger frøene ligger i saltvann, desto færre spirer, *fordi* saltet trekker vann ut av dem.» Den er god fordi du vet hva som ville felt den. Spirer det like mange etter sju dager som etter null, tok du feil.

«Noen frø klarer seg kanskje bedre enn andre» kan aldri tape. Da kan den heller ikke lære deg noe.

Charles Darwin gjorde nettopp dette forsøket. I 1850-årene la han frø av 87 slag i saltvann. Etter 28 dager spirte 64 av dem fortsatt. Noen få tålte 137 dager. Det overrasket ham. Etterpå regnet han ut hvor langt en havstrøm kunne bære et frø på 28 dager.`,
    { eks: "Planlegg forsøket med frø i saltvann så godt at en annen kan gjøre det likt.", navn: "Mønstersvar: en forsøksplan", los: ["**Hypotese:** Jo lenger frøene ligger i saltvann, desto færre spirer, fordi saltet trekker vann ut av frøet.", "**Endrer:** 0, 1, 3, 5 og 7 dager. Fem verdier er nok til å se en form, og 0 dager er kontrollen.", "**Måler:** hvor mange av 20 karsefrø som har spirt fem dager etter at de ble tatt opp og lagt på vått papir.", "**Holder likt:** frø fra samme pose, 3,5 gram salt per desiliter, samme rom, samme mengde vann på papiret.", "**Gjentar:** 20 frø i hvert glass i stedet for ett, og helst to glass av hvert slag.", "**Prøver først:** noen få frø i vanlig vann, for å se at de i det hele tatt spirer."] },
    `### Hva kan gå galt?

Før du begynner, gjør du en **risikovurdering**. Risiko er to ting sammen: hvor *sannsynlig* det er at noe går galt, og hvor *alvorlig* det blir. Slik kan den se ut for en dag på Surtsey:`,
    { f: risikotavle([[2, 0, "våte sko"], [1, 1, "skli på\nlavakanter"], [1, 2, "falle i sjøen\nved landing"], [0, 2, "ras fra\nklippene"], [2, 1, "storm: ingen\nhenter deg"]]), t: "Rødt må gjøres noe med før du reiser. Grønt kan du leve med." },
    `Tiltakene har en rekkefølge. **Fjern faren** hvis du kan: Ikke gå under klippene. **Gjør den mindre** hvis du ikke kan fjerne den: Land bare i stille vær, og ha mat til flere dager. **Verneutstyr** kommer sist, for det hjelper først når noe alt har gått galt.

På skolelaben er det likt. Kan du bruke eddik i stedet for saltsyre, trenger du ikke diskutere hvor gode vernebrillene er.`,
    { regel: "- **Etsende stoff på huden eller i øyet:** Skyll med lunkent vann i minst 30 minutter. Fortsett mens noen ringer.\n- **Brannskade:** Avkjøl med lunkent vann i 20 minutter.\n- **Svelget noe:** Ring Giftinformasjonen, 22 59 13 00, hele døgnet. Er det et knappcellebatteri, ring 113 med en gang.\n- **Livsfare:** Ring 113.", navn: "Hvis uhellet er ute" },
    { f: saale(), side: true, t: "Den største faren på Surtsey er ikke for deg. Den er for øya." },
    `Forskerne på Surtsey må vurdere en risiko til. I en tillatelse fra 2021 står det at alle klær og alt utstyr skal renses grundig for jord, frø og levende organismer, og at en oppsynsperson kan nekte deg å reise hvis det ikke er gjort. Borrelås, lommer og støvelsåler er de verste.

Altså: Hva kan forsøket gjøre med deg, og hva kan *du* gjøre med det du forsker på?`,
    { gjor: "**Du trenger:** karsefrø, fem glass, salt, kjøkkenvekt, desilitermål, tørkepapir, fem fat og en sil.\n\n1. Løs opp 3,5 gram salt i 1 desiliter vann. Det er omtrent like salt som havet ved Island.\n2. Tell opp 20 frø til hvert glass. Hell saltvann i fire av dem, og merk dem 1, 3, 5 og 7 dager. Det femte er kontrollen og står tørt.\n3. Når tiden er ute, siler du frøene, skyller dem i vanlig vann og legger dem på vått papir på et fat.\n4. Tell hvor mange som har spirt fem dager etter.\n5. Lag en graf, og sammenlign med hypotesen din.\n\n**Tenk etter:** Karsefrø blir slimete i vann. Hva kan det ha å si for hvor langt de kan flyte?\n\n**Sikkerhet:** Lite kan gå galt, men ikke spis spirene. Fuktige frø er også et godt sted for bakterier.", navn: "Forsøk: Tåler frøene turen?" }
  ], oppg: [
    { grad: 1, sp: "Du vil finne ut om lyd påvirker hvor fort folk løser et sudoku. Hva er den uavhengige variabelen, og hva er den avhengige?", svar: "Uavhengig: lyden (for eksempel stille, musikk med sang, musikk uten sang). Avhengig: tiden de bruker." },
    { grad: 2, sp: "Hvilke av disse kan prøves i et forsøk, slik de står? Skriv om dem som ikke kan det.\na) Er kaffe bra?\nb) Spirer karse raskere ved 20 °C enn ved 10 °C?\nc) Lever planter bedre når noen er glad i dem?", svar: "b) kan prøves slik den står.\na) og c) må skrives om. For eksempel: «Reagerer folk raskere på et lyssignal 30 minutter etter en kopp kaffe?» og «Vokser bønneplanter mer når noen snakker til dem fem minutter hver dag?»" },
    { grad: 3, sp: "Se på risikotavla for Surtsey. Velg én fare i en rød rute, og gi ett tiltak av hvert slag: fjerne, gjøre mindre, verneutstyr.", svar: "Eksempel: Falle i sjøen ved landing.\nFjerne: Reis med helikopter i stedet for båt.\nGjøre mindre: Land bare i rolig sjø, én om gangen, med noen som tar imot.\nVerneutstyr: redningsvest og tørrdrakt." },
    { grad: 3, sp: "En elev sår 5 karsefrø i saltvann og 20 i vanlig vann. I saltvannet spirer 3, i det vanlige vannet 12. Eleven skriver: «Frøene i saltvannet gjorde det best.» Er du enig?", svar: "3 av 5 er 60 %, og 12 av 20 er også 60 %. Tallene viser ingen forskjell. Dessuten er 5 frø så få at ett eneste frø gir 20 prosentpoeng. Eleven skulle brukt like mange frø i begge glassene, og flere." },
    { grad: 4, sp: "Tomatplanten på Surtsey ble fjernet. Noen vil si at den burde fått stå, fordi også mennesker er en del av naturen. Skriv det sterkeste argumentet du finner for hver side.", svar: "Fjerne: Hele øya er et forsøk som skal vise hva naturen gjør uten oss. Blir planten stående, vet ingen etterpå hvilke dyr og planter som kom på grunn av den. Skaden kan ikke rettes opp.\nLa stå: Mennesker sprer frø overalt på jorda, akkurat som fugler. En øy helt uten spor av mennesker er noe vi lager, ikke noe naturlig.\nMerk at det siste er et spørsmål om hva vi mener øya er *til*. Det kan ikke avgjøres med en måling." },
    { grad: 5, sp: "Planlegg et forsøk som kan vise om frø kan reise i støvelsåler. Ta med hypotese, variabler, kontroll, gjentak og en risikovurdering. Husk at du ikke skal spre fremmede planter.", svar: "Eksempel. Hypotese: Såler med dype spor bærer med seg flere frø enn glatte såler, fordi jord setter seg fast i sporene.\nUavhengig variabel: hvor dype sporene er. Avhengig: antall frø som spirer fra jorda i sålen.\nHoldes likt: samme sti, 200 skritt, samme vær, samme person.\nKontroll: rene såler som ikke har vært ute, børstet på samme måte. Spirer det noe der, kom frøene fra børsten eller såjorda.\nGjentak: minst fem turer med hver såle.\nMetode: Børst sålen over et fat med sterilisert jord, vann og tell spirer etter to uker.\nRisiko: Jord kan inneholde bakterier (vask hendene). Frøene kan være fremmede arter: Kast alt i restavfallet, ikke i naturen." }
  ] },

  { navn: "Hvor gode er tallene?", ferd: ["nf10-kvalitet"], antall: [1, 1, 2, 1, 1], inn: [
    `6. desember 1963, tre uker etter at øya kom til syne, gikk de første menneskene i land på Surtsey. Det var tre franskmenn, sendt av et ukeblad. De plantet et flagg, vulkanen våknet, og de måtte rømme.

Hvor lenge var de der? I en forskningsartikkel fra 2022 står det «a quarter of an hour» i teksten. I en tabell to spalter lenger bort, i den *samme* artikkelen, står det «about 45 min».

Ingen har løyet. Artikkelen har hentet tallene fra to eldre kilder som ikke er enige. Hva gjør du da? Du leter etter en kilde som står nærmere det som skjedde. Finner du ingen, skriver du det som er sant: *mellom et kvarter og tre kvarter*.

Et tall er altså ikke bare et tall. Det har en historie og en usikkerhet.`,
    { f: F.bilde("usikkerhet", { navn: true, anim: false, maks: 560 }), t: "**Presis** betyr at målingene ligger tett sammen. **Nøyaktig** betyr at de ligger rundt det riktige." },
    `**Tilfeldige feil** får målingene til å sprike i begge retninger. De jevner seg ut når du måler mange ganger. **Systematiske feil** drar alle målingene samme vei. En badevekt som alltid viser to kilo for mye, blir ikke bedre av at du veier deg ti ganger.

### Pluss-minus

Spredningen i målingene dine sier noe om hvor sikker du kan være. Den enkle måten på skolen: Ta halvparten av avstanden mellom den største og den minste.`,
    { eks: "To grupper måler hvor lenge et frø flyter i et glass med bølger. Gruppe A får 41, 38, 44, 40 og 42 sekunder med strandreddik. Gruppe B får 36, 47, 39, 43 og 50 sekunder med strandarve. Er det forskjell på frøene? *(Tallene er laget for boka.)*", los: ["Gjennomsnitt for A: $\\frac{41+38+44+40+42}{5}=\\frac{205}{5}=41$ sekunder.", "Usikkerhet for A: $\\frac{44-38}{2}=3$. Altså $41\\pm3$ sekunder, fra 38 til 44.", "Gjennomsnitt for B: $\\frac{36+47+39+43+50}{5}=\\frac{215}{5}=43$ sekunder.", "Usikkerhet for B: $\\frac{50-36}{2}=7$. Altså $43\\pm7$ sekunder, fra 36 til 50.", "Områdene **overlapper**. Forskjellen på 2 sekunder er mindre enn usikkerheten. Målingene viser ingen sikker forskjell."], f: overlapp([["A", [41, 38, 44, 40, 42], BLA], ["B", [36, 47, 39, 43, 50], ORANSJE]], 30, 55, 5, "sekunder", "To rader med målinger på en tallinje. A har gjennomsnitt 41 og går fra 38 til 44. B har gjennomsnitt 43 og går fra 36 til 50. Områdene overlapper") },
    `Legg merke til formuleringen. Du skriver ikke «frøene flyter like lenge». Du skriver at *målingene ikke viser* en forskjell. Kanskje finnes den, og kanskje ville tretti målinger ha funnet den.

### Måkene og plantene

Rundt 1986 begynte store måker å hekke på lavaen sør på Surtsey. Se hva som skjedde med plantene:`,
    { f: artsgraf(), t: "Hvor mange arter av karplanter som er funnet på Surtsey til sammen. Tallene er lest av figurer i Magnússon m.fl. (2014) og oppdatert med senere telling." },
    `Fra 1978 til 1986 ble det ikke funnet en eneste ny art. Så kom måkene, og kurven skjøt i været. Det er en **sammenheng**, eller en *korrelasjon* på forskerspråk. Er det også en **årsak**?

Når to ting følger hverandre, finnes det fire muligheter: A gir B, B gir A, noe tredje gir begge, eller det er tilfeldig. Prøv dem her.

- **Måkene ga plantene.** Mulig, og på to måter. Fuglene kan ha båret med seg frø i tarmen. Eller de kan ha gjødslet lavaen, så frø som kom på andre måter, endelig fikk noe å vokse i.
- **Plantene ga måkene.** Lite trolig i begynnelsen. Måkene kom til nesten bar lava.
- **Noe tredje ga begge.** Mildere somre kunne hjelpe både fugler og planter. Det kunne også forskere som lette grundigere.`,
    { f: fellesaarsak("varmere somre?", "flere måker", "flere plantearter", "En boks med spørsmålet varmere somre øverst, med piler ned til to bokser: flere måker og flere plantearter"), t: "En **bakenforliggende faktor** påvirker begge, så det ser ut som om de påvirker hverandre." },
    `Hvordan skiller man dem? Ved å måle flere ting. Forskerne har faste ruter både inne i kolonien og langt unna. Hele øya har samme sommer. Hadde varmen vært forklaringen, skulle plantene ha trivdes like godt overalt. Men inne i kolonien fant de nesten fem ganger så mye plantemasse som utenfor. Varmen alene forklarer det ikke.

Om måkene mest brakte frø eller mest gjødslet, er vanskeligere. Det kommer vi tilbake til mot slutten av kapitlet.

### Hvem har du målt?

Tenk deg at noen bare teller planter inne i måkekolonien og skriver: «Surtsey er dekket av gress.» Tallene er riktige, og konklusjonen er feil. **Utvalget** var skjevt. Et godt utvalg er *stort nok* og *tilfeldig trukket* fra det du vil si noe om. Et stort utvalg som er skjevt, er fortsatt skjevt. 40 000 svar på en nettavstemning forteller hva de som hadde lyst til å svare, mener.`,
    { f: fig(620, 238, (() => { const s = (x, t, min, maks, steg) => { const Y = v => 186 - (v - min) / (maks - min) * 138; let u = TX(x + 130, 20, t, { s: 18 }); for (let v = min; v <= maks + .001; v += steg) u += strek(`M${x + 44} ${rd(Y(v))}h196`, S, 1, 'opacity=".25"') + TX(x + 38, Y(v) + 6, tall(rd(v)), { s: 16, a: "end", v: 500 }); return u + [["2012", 1.3], ["2019", 1.24]].map(([n, v], i) => R(x + 70 + i * 86, Y(v), 58, 186 - Y(v), i ? "#e07b2c" : "#7fa9d4", 2, 1.8) + TX(x + 99 + i * 86, 208, n, { s: 17, v: 500 })).join("") + strek(`M${x + 44} 40V186h196`, S, 2.2); }; return s(0, "A", 0, 1.5, .5) + s(330, "B", 1.2, 1.32, .04); })(), "To søylediagrammer med de samme tallene: 1,3 kvadratkilometer i 2012 og 1,24 i 2019. I A starter aksen på 0, og søylene er nesten like høye. I B starter aksen på 1,2, og den andre søylen er mindre enn halvparten så høy", 600), t: "Arealet av Surtsey i km², vist to ganger. Begge figurene er riktige. Bare den ene er ærlig." },
    `Øya krympet med omtrent 5 prosent på sju år. I figur B ser det ut som om den er i ferd med å forsvinne. Les alltid tallene på aksen før du ser på søylene.`,
    { eks: "«Elever som spiser frokost hver dag, får bedre karakterer. Altså gir frokost bedre karakterer.» En skole har spurt 60 elever som meldte seg frivillig. Vurder undersøkelsen.", navn: "Mønstersvar: å vurdere en undersøkelse", los: ["**Utvalget:** 60 er ikke mange, og de meldte seg selv. Elever som liker skolen, svarer kanskje oftere.", "**Målingen:** Elevene fortalte selv hva de spiste. Folk husker feil, og noen svarer det de tror er riktig.", "**Årsaken:** Sammenhengen kan være ekte uten at frokosten er årsaken. Nok søvn gir både tid til frokost og bedre konsentrasjon.", "**Hva som ville hjulpet:** Trekk elever tilfeldig. Eller la en tilfeldig halvpart få frokost på skolen i et halvt år, og sammenlign.", "**Konklusjon:** Undersøkelsen viser en sammenheng hos disse 60. Den viser ikke at frokost gir bedre karakterer."] },
    { regel: "1. Hvor mange er målt, og hvordan ble de valgt?\n2. Hva er det sammenlignet med?\n3. Hvor stor er usikkerheten?\n4. Kan noe annet forklare det samme?\n5. Hvem laget undersøkelsen, og hvem betalte?\n6. Har andre fått samme svar?", navn: "Seks spørsmål til en undersøkelse" },
    { snakk: "Still de seks spørsmålene til deres egen siste labrapport. Hvilket er mest ubehagelig å svare på?" }
  ], oppg: [
    { grad: 2, sp: "En gruppe måler høyden på en bønneplante fem ganger: 18, 21, 19, 20 og 22 cm. Finn gjennomsnittet og usikkerheten, og skriv svaret med ±.", svar: "Gjennomsnitt: (18 + 21 + 19 + 20 + 22) : 5 = 100 : 5 = 20 cm.\nUsikkerhet: (22 − 18) : 2 = 2 cm.\nSvar: 20 ± 2 cm." },
    { grad: 3, sp: "Fra 1967 til 1975 mistet Surtsey 0,70 km². Fra 2012 til 2019 mistet den 0,06 km². Regn ut hvor mange hektar øya mistet i året i hver periode. (1 km² = 100 hektar)", svar: "1967–1975: 70 hektar på 8 år gir 70 : 8 = 8,75 hektar i året.\n2012–2019: 6 hektar på 7 år gir 6 : 7 ≈ 0,9 hektar i året.\nØya forsvinner mye saktere nå enn i begynnelsen." },
    { grad: 3, sp: "En nettavis skriver: «Folk som eier hund, blir eldre enn andre.» Foreslå én forklaring der hunden er årsaken, og én der den ikke er det.", svar: "Hunden er årsaken: Eieren må gå tur hver dag, og mosjon er bra for hjertet.\nHunden er ikke årsaken: Folk som alt er friske, orker å ha hund. Da er helsa den bakenforliggende faktoren." },
    { grad: 4, sp: "Tenk deg at antall forskerdager på Surtsey ble doblet samme år som måkene kom. Forklar hvordan det kunne ha lurt oss, og hva du ville ha undersøkt for å finne det ut.", svar: "Jo mer man leter, desto mer finner man. Da ville antall arter ha steget uten at det hadde kommet flere, og måkene ville ha fått æren.\nMan kan undersøke hvor lenge det ble lett hvert år, og regne ut nye arter per letedag. Man kan også se bare på de faste rutene, som blir undersøkt like grundig hver gang. Øker det der også, er økningen ekte." },
    { grad: 4, sp: "To artikler oppgir ulikt areal for Surtsey da utbruddet sluttet: 2,65 og 2,7 km². Gi to forklaringer på at begge kan være riktige.", svar: "2,65 avrundet til én desimal er 2,7 (vanlig avrunding), så det kan være det samme tallet.\nArealet kan også være målt ulikt: på forskjellige bilder, ved flo eller fjære, eller på forskjellige dager mens bølgene alt var i gang." },
    { grad: 5, sp: "Lag to diagrammer av de samme tallene: ett som får utslippet i en kommune til å se ut til å stupe, og ett som er ærlig. Tallene er 82, 81, 81 og 80 tusen tonn fra 2021 til 2024. Skriv to setninger om hva du gjorde.", svar: "Det første diagrammet kan ha en akse fra 79 til 82,5 tusen tonn. Da ser nedgangen dramatisk ut. Det andre har en akse fra 0, og da ser du at nedgangen er liten: 2 av 82, altså omtrent 2,4 %.\nGode setninger sier at begge diagrammene viser riktige tall, men at den avkortede aksen får en liten forskjell til å se stor ut." }
  ] },

  { navn: "Når modellen bommer", ferd: ["nf10-modellbruk"], antall: [1, 0, 2, 1, 1], inn: [
    `I 1975 kunne du ha tatt fram en linjal og regnet ut når Surtsey ville være borte. Øya hadde vært 2,7 km² i 1967 og var nå 2,0. Den mistet nesten 9 hektar i året. Fortsatte det slik, ville den siste biten forsvinne i 1998.

I 1998 var Surtsey 1,47 km² stor.`,
    { f: arealgraf({ linje: true }), t: "Den stiplede linjen er modellen. Punktene er målingene." },
    `Regningen var riktig. Det var *modellen* som ikke holdt. Den sa at bølgene tar like mye hvert år. Men bølgene begynner ytterst, og ytterst lå det løs sand og tynne kanter av lava. Lenger inne er øya laget av noe seigere, og kystlinjen de kan bite i, er blitt kortere.

Forskerne bruker nå en modell der bølgene tar omtrent én hektar i året. Da er det rundt hundre år til bare kjernen av hard stein står igjen. De kan ta feil de også. Forskjellen er at de sier *hva* modellen bygger på, så det går an å se når den slutter å gjelde.

### Like mye, eller like mange ganger så mye?

To modeller går igjen overalt. **Lineær** vekst legger til *like mye* hver gang. **Eksponentiell** vekst ganger med *det samme tallet* hver gang.

Strandarve er en liten, tykkbladet strandplante. Den var den første arten som klarte en vinter på Surtsey, og forskerne telte hver eneste plante.`,
    { f: strandgraf(), t: "Strandarve på Surtsey. Punktene er forskernes telling. Kurven er en modell som starter på 62 planter og ganger med 1,63 hvert år." },
    `Planter får frø som blir til planter som får frø. Da er eksponentiell vekst en rimelig modell, og hovedformen stemmer. Men se på årene hver for seg. I 1973 var det dobbelt så mange planter som modellen sa, og i 1975 bare litt over halvparten så mange. En storm eller en tørr vår bryr seg ikke om formler.`,
    { eks: "Bruk modellen (62 planter i 1970, ganger 1,63 hvert år) til å regne ut antall planter i 1978 og i 2000. Er svarene rimelige?", los: ["1978 er 8 år etter: $62\\cdot1,63^8\\approx3100$. Forskerne telte 3123. Bra.", "2000 er 30 år etter: $62\\cdot1,63^{30}\\approx144$ millioner planter.", "Surtsey var omtrent 1,4 km², altså 1,4 millioner m². Det blir over 100 planter på hver eneste kvadratmeter, også på bratte klipper.", "Svaret er umulig. Modellen gjelder bare så lenge det er plass, vann og næring nok. Den brukes utenfor **gyldighetsområdet** sitt."] },
    `Ingen vekst går evig. Før eller siden møter den en grense, og kurven flater ut. Den grensen kalles **bæreevnen**.

### Halvering

Eksponentiell modell går også nedover. **Halveringstid** er tiden det tar før halvparten er igjen. Koffein har en halveringstid på omtrent fem timer hos voksne. Drikker noen en kopp med 100 mg klokka 17, er det 50 mg igjen klokka 22, 25 mg klokka 3 og 12,5 mg klokka 8. Det blir aldri helt null, men til slutt så lite at det ikke betyr noe.

### Systemer som skrur på seg selv

Hva skjer når to ting påvirker hverandre? Flere harer gir mer mat til gaupene. Flere gauper gir færre harer. Færre harer gir sultne gauper, og da kan harene ta seg opp. Slik **tilbakekobling** får systemer til å svinge.`,
    { rad: [{ f: rovdyr(), t: "Rovdyr og byttedyr: Gaupene når toppen litt etter harene." }, { f: smitte(), t: "Smitte: I B møter folk færre andre enn i A." }] },
    `Smittemodellen deler alle i tre grupper: de som kan bli smittet, de som er syke, og de som er friske igjen. I A er det nok smittsomme møter til at toppen blir høy. Blir det omtrent halvparten så mange møter, som i B, blir toppen lavere og kommer senere. Da får sykehusene tid.

Modellen viser hva som *følger* av et valg. Hvilket valg som er riktig, kan den ikke si. Den vet ingenting om hva det koster å være alene.

### Hvor mange arter er det plass til?

I 1963, samme år som Surtsey steg opp av havet, la to biologer i USA fram en enkel modell for livet på øyer. Når det er få arter på en øy, er nesten alle som kommer, nye. Når det er mange arter, er det flere som kan dø ut. Et sted møtes de to linjene.`,
    { f: likevekt(), t: "Øymodellen. Tallene på aksene er laget for boka, det er *formen* som teller. På en mindre øy ligger den røde linjen brattere." },
    `Modellen forutsier at en øy får et ganske stabilt *antall* arter, men at det stadig skiftes ut *hvilke*. Og en liten øy får færre arter enn en stor.

Prøv den mot virkeligheten. I 2021 var det funnet 79 plantearter på Surtsey siden 1965, men bare 66 levde der. Tretten var kommet og gått. De små øyene rundt har 4 til 24 plantearter. Surtsey er på vei mot å bli en liten øy den også. Forskerne venter derfor at antallet når en topp og så synker, mens øya krymper. Når det skjer, vet ingen ennå.`,
    { regel: "1. Hva tar modellen med, og hva hopper den over?\n2. Hva forutsier den? Skriv det ned *før* du måler.\n3. Hvor er den prøvd? Utenfor det området er den en gjetning.\n4. Stemmer den ikke, er det et spor: Hva mangler?", navn: "Slik bruker du en modell" },
    { gjor: "**Du trenger:** 12 papirlapper med tall fra 1 til 12, en terning, papir og blyant. Tallene er plantearter på fastlandet.\n\n1. Øya er tom. Hver runde er fem år.\n2. Trekk to lapper. De artene kommer til øya. Skriv dem opp, og legg lappene tilbake. Er en av dem der fra før, skjer det ingenting.\n3. Kast terningen én gang for hver art på øya. Får den en ener, dør den ut.\n4. Skriv ned hvor mange arter som er igjen. Spill 12 runder, og tegn en graf.\n5. Spill en gang til med en mindre øy: Nå dør arten ut på ener *og* toer.\n\n**Sammenlign** med resten av klassen. Er det antallet eller artene som blir like?\n\n**Tenk etter:** Hva i denne modellen er helt urimelig? Nevn to ting.", navn: "Forsøk: Øya i en eske" }
  ], oppg: [
    { grad: 1, sp: "Er veksten lineær eller eksponentiell?\na) Du legger 50 kroner i en krukke hver uke.\nb) En bakterie deler seg i to hvert 20. minutt.\nc) Et lys brenner ned 2 cm i timen.", svar: "a) lineær (like mye hver gang)\nb) eksponentiell (ganger med 2 hver gang)\nc) lineær (men nedover)" },
    { grad: 2, sp: "Et legemiddel har halveringstid 4 timer. Du får 80 mg klokka 8. Hvor mye er igjen klokka 20?", svar: "Fra klokka 8 til 20 er det 12 timer, altså 3 halveringer.\n80 → 40 → 20 → 10. Det er 10 mg igjen." },
    { grad: 3, sp: "I «Øya i en eske» får du flest arter på den store øya. Forklar hvorfor antallet ikke bare øker og øker, selv om det kommer to lapper hver runde.", svar: "Jo flere arter det er på øya, desto oftere trekker du en lapp som alt er der, så det kommer færre *nye*. Samtidig kaster du terningen flere ganger, så flere dør ut. Til slutt er det omtrent like mange som kommer og går." },
    { grad: 4, sp: "Hvor mange år etter 1975 ville øya ha vært borte hvis den mistet 1 hektar i året, slik den gjør nå? Forklar hvorfor heller ikke det er et godt svar.", svar: "2,0 km² er 200 hektar. Med 1 hektar i året blir det 200 år, altså til 2175.\nMen tapet var ikke 1 hektar i året i 1975, og det kommer ikke til å være det hele veien framover heller. Når bare den harde kjernen er igjen, vil det gå enda saktere." },
    { grad: 4, sp: "En influenser viser at hun har fått dobbelt så mange følgere hver måned i fire måneder, fra 500 til 8000. Hun sier at hun har over to milliarder om halvannet år. Regn etter, og vurder modellen.", svar: "Fra 8000 om 18 måneder: 8000 · 2¹⁸ = 8000 · 262 144 ≈ 2,1 milliarder. Regningen stemmer.\nModellen gjelder ikke så langt fram. Det finnes en grense for hvor mange som er på nettet og bryr seg om temaet. Veksten vil flate ut lenge før. Fire måneder er dessuten et kort grunnlag." },
    { grad: 5, sp: "Lag en modell for hvor mange i klassen som har hørt et rykte, time for time gjennom en skoledag. Bestem reglene, regn ut fem timer, og skriv én styrke og én begrensning.", svar: "Eksempel: 28 elever. Én kan ryktet første time. Hver time forteller alle som kan det, det videre til én som ikke har hørt det, så lenge det finnes noen.\nEtter 1, 2, 3, 4 og 5 timer: 2, 4, 8, 16, 28 (ikke 32, for klassen er tom for folk som ikke vet).\nStyrke: Viser at det går sakte først, så fort, og stopper når ingen er igjen.\nBegrensning: Regner som om alle snakker med alle, og at ingen lar være å si det videre." }
  ] },

  { navn: "Da forskerne skiftet mening", ferd: ["nf10-forskning"], antall: [1, 1, 2, 1, 1], inn: [
    `Du har kanskje lært dette: Løvetannfrø har fallskjerm og reiser med vinden. Borrefrø har kroker og reiser i pels. Kokosnøtter flyter. Formen på frøet forteller hvordan det reiser.

På Surtsey kunne man for første gang prøve om regelen holder. Se hva som skjedde.

- **1960- og 70-årene.** De første artene var strandplanter, og de sto ved vannkanten. Forskerne mente at havet og vinden var viktigst.
- **2014.** Etter at måkene var kommet, anslo forskerne at 75 prosent av artene var kommet med fugler, 15 prosent med vind og 10 prosent med havet.
- **2025.** Fire forskere fra Island, Ungarn og Spania sjekket alle artene på øya. Hadde de som klarte turen, oftere frø med «riktig» form?`,
    { f: artsruter(), t: "Hver rute er en av de 78 planteartene i undersøkelsen fra 2025. Oransje er arter med en reiseform. De lyse er arter der oppslagsverkene ikke er enige." },
    `Svaret var nei. Bare 24 til 41 prosent av artene hadde frø med en form som skal passe til en lang reise. De fleste hadde helt vanlige, tørre frø uten vinger, kroker eller bær. Men hos 62 av de 78 artene var det funnet frø i møkk eller gulp fra vannfugler andre steder.

Formen på frøet kunne altså *ikke* forutsi hvem som kom til Surtsey. Fuglene kunne.

Er det et nederlag for dem som mente havet i 1970? Nei. De hadde seks arter å se på, og for dem var havet et godt svar. Kunnskapen ble bedre fordi noen fortsatte å telle i seksti år, og fordi noen våget å prøve en regel som sto i alle lærebøkene.

### Før det blir publisert

Artikkelen fra 2025 ble sendt til tidsskriftet *Ecology Letters* 10. juni. Den ble godtatt 29. september. Hva skjedde i de 111 dagene?`,
    { f: fagfelle(), t: "**Fagfellevurdering:** Andre forskere på samme felt leser artikkelen før den blir publisert. Ofte får ikke forfatterne vite hvem de er." },
    `Fagfeller spør om det du lærte i forrige del. Er utvalget godt? Finnes det en annen forklaring? Følger konklusjonen av tallene? Forfatterne må svare på alt, rette det som er feil, og sende inn på nytt. Den rettede utgaven av denne artikkelen kom 17. september. Metoden må dessuten være beskrevet så nøye at andre kan gjøre det samme og få det samme. Da er resultatet **reproduserbart**.

Vurderingen er ingen garanti. Fagfeller får ikke prøve forsøkene selv, og de overser ting. Den er et filter, og det viktigste filteret kommer *etterpå*, når andre forsøker å få det samme svaret.`,
    { f: trapp(), t: "Hvor mye du kan bygge på et resultat, avhenger av hvor på trappa det står." },
    `Det er dette folk blander når de sier at «forskerne skifter jo mening hele tiden». Nederst på trappa skiftes det mye. Øverst skjer det nesten aldri. At jorda går rundt sola, eller at stoffer er bygd av atomer, står ikke for fall fordi en artikkel om blåbær ble motsagt.`,
    { feil: "«Det er bare en teori.»", rett: "I dagligtale er en teori en gjetning. I naturvitenskapen er det en forklaring som er prøvd mange ganger og henger sammen med mye annet vi vet. Atomteorien, evolusjonsteorien og platetektonikken står øverst på trappa." },
    `### Hvem gjør det, og med hva?

Nesten ingen forsker alene lenger. Fire funn fra 2020-årene viser hvordan det går for seg:

- **IceCube.** Over 5000 lysfølere er senket ned i en kubikkilometer is på Sydpolen. De fanger spor av *nøytrinoer*, partikler som flyr rett gjennom nesten alt. Hundrevis av forskere fra mange land samarbeider. Lederen, Francis Halzen, fikk Nobelprisen i fysikk i 2026.
- **CRISPR.** Forskere som lurte på hvordan *bakterier* forsvarer seg mot virus, fant et verktøy som klipper i DNA. Det ga Nobelprisen i kjemi i 2020. Ingen av dem lette etter en ny medisin.
- **AlphaFold.** Et program med kunstig intelligens forutsier hvordan proteiner folder seg. Forskerne bak fikk en del av Nobelprisen i kjemi i 2024. Programmet er trent på proteiner som mennesker hadde målt i laboratoriet gjennom femti år.
- **Et spedbarn i USA** fikk i 2025 en genbehandling som var laget for det ene barnet, mot en sjelden og livsfarlig sykdom. Den ble utviklet på omtrent et halvt år.

Kunstig intelligens foreslår raskt og mye. Noen må fortsatt måle om forslaget stemmer, og stå for det med navnet sitt.

### Fra artikkel til overskrift`,
    { tab: [["Hvor", "Hva det står"], ["Artikkelen", "Funnene *tyder på* at spredning med fugler er en viktig drivkraft for tørre frø."], ["Pressemeldingen", "Fuglene, ikke havet eller vinden, formet livet på øya."], ["Overskriften", "Måkene skapte øya!"]], t: "Artikkelen og pressemeldingen er gjengitt kort med våre ord. Overskriften er laget for boka, men du har sett slike." },
    `På hvert trinn forsvinner et forbehold. Skal du finne ut hva forskerne faktisk fant, må du gå motsatt vei: Finn navnet på tidsskriftet eller en av forskerne i nyhetssaken, og let deg fram til sammendraget. Det er ofte på en halv side.`,
    { eks: "Du leser: «Ny studie: Mobilfri skole gir gladere elever.» Hvordan går du fram?", navn: "Mønstersvar: å gå bak en overskrift", los: ["**Finn kilden.** Hvem har gjort studien, og hvor er den publisert? Er den fagfellevurdert?", "**Se på utvalget.** Hvor mange skoler var med? Valgte skolene selv å bli mobilfrie?", "**Se på målingen.** Hvordan måler man «gladere»? Spurte de elevene, lærerne eller foreldrene?", "**Se på sammenligningen.** Var det skoler *med* mobil som ble målt på samme måte i samme tid?", "**Se etter andre.** Hva sier oversikter over flere studier?", "**Konkluder forsiktig:** «Én studie fra … tyder på at …, men …»"] },
    { visste: "Forskerne på Surtsey har sitt eget tidsskrift, *Surtsey Research*. I nummer 16, fra 2025, ble noen av artiklene for første gang vurdert av anonyme fagfeller. Tidsskriftet ble altså strengere med seg selv etter seksti år.", navn: "Strengere med seg selv" },
    { snakk: "En lege sier «vi vet ikke», og en på nettet sier «jeg er helt sikker». Hvem stoler folk mest på? Hvem burde de stole på?" }
  ], oppg: [
    { grad: 2, sp: "Sett i riktig rekkefølge: andre gjentar forsøket, forskerne sender inn artikkelen, fagfeller leser, forskerne samler data, artikkelen blir publisert.", svar: "Forskerne samler data → de sender inn artikkelen → fagfeller leser → artikkelen blir publisert → andre gjentar forsøket." },
    { grad: 3, sp: "Hvorfor var «havet og vinden» en god forklaring i 1970, og ikke en feil forskerne burde skamme seg over?", svar: "Den passet med det de hadde å se på: seks arter, de fleste strandplanter som vokste ved vannkanten. Måkekolonien fantes ikke. En forklaring er god når den stemmer med alle dataene man har. Den må skiftes ut når det kommer nye data den ikke passer med." },
    { grad: 3, sp: "Forklar forskjellen på en teori i dagligtale og en teori i naturvitenskapen. Bruk et eksempel på hver.", svar: "I dagligtale betyr teori en antagelse: «Min teori er at Ali kommer for sent fordi bussen er full.» I naturvitenskapen er det en forklaring som er prøvd mange ganger og stemmer med mye annet, for eksempel evolusjonsteorien eller atomteorien." },
    { grad: 4, sp: "En kritiker sier: «Studien fra 2025 beviser ikke at fuglene brakte frøene til Surtsey. Den viser bare at fugler *kan* gjøre det.» Har kritikeren rett? Hva slags data ville ha gjort konklusjonen sterkere?", svar: "Kritikeren har et poeng. At frø av en art er funnet i fuglemøkk andre steder, viser at det er mulig, ikke at det var slik akkurat denne arten kom hit.\nSterkere data: spiredyktige frø funnet i møkk og gulp på selve Surtsey, eller DNA som viser at plantene på øya ligner mest på dem på fuglenes beiteplasser.\nMen formen på frøet var et dårligere svar enn fuglene. Det viser studien." },
    { grad: 5, sp: "Du er fagfelle. En forsker vil publisere: «Jeg har undersøkt en strand på Surtsey og fant 40 frø. 30 av dem spirte. Altså kom plantene på øya med havet.» Skriv tre spørsmål eller krav til forskeren.", svar: "Eksempler:\n1. Du undersøkte bare stranda. Hva finner du med samme metode midt på øya?\n2. Hvordan vet du at frøene kom med havet og ikke falt av fugler eller planter som alt vokser der?\n3. Hvilke arter var det? Er det de samme artene som vokser inne på øya?\n4. At frø spirer i laboratoriet, betyr ikke at de klarer seg på sand i storm. Hva skjedde med dem ute?\n5. Konklusjonen gjelder alle plantene, men dataene gjelder 40 frø på ett sted. Skriv om." }
  ] },

  { navn: "Test deg selv", km: "KM13854 KM13855 KM13856 KM13857 KM13858", inn: [
    `Her er oppgavene blandet, så du må selv finne ut hva de handler om.`,
    { regel: "- Står det *planlegg* eller *undersøk*? Tenk variabler, kontroll og risiko.\n- Står det mange målinger? Tenk gjennomsnitt og ±.\n- Står det *hva skjer hvis det fortsetter*? Tenk modell og grense.\n- Er det en overskrift eller en påstand? Tenk utvalg, årsak og kilde.", navn: "Kjenn igjen oppgaven" },
    `Men først er det tid for det første punktet i søknaden.

De som gir tillatelse, får to slags søknader. Den ene sier: «Jeg vil forske på plantene på Surtsey.» Den andre sier hva som skal måles, hvor, hvor mange ganger, og hva svaret kan brukes til. Du skal skrive den andre.`,
    { tab: [["Løst", "Skarpt"], ["Hvordan har dyrene det?", "Finnes det flere billearter per rute inne i måkekolonien enn utenfor?"], ["Blir øya varmere?", "Hvor mye endrer bakken temperatur gjennom ett døgn i lava, sand og gress?"], ["Hvordan er jorda?", "Hvor tykt er jordlaget i ruter der det har vært måker i 10, 20 og 30 år?"]], t: "Tre spørsmål før og etter en runde med blyant." },
    { eks: "Vis hvordan punkt 1 kan se ut når det er gjort ordentlig.", navn: "Mønstersvar: punkt 1 i en søknad", los: ["**Spørsmål:** Hvor mange billearter finnes det i ruter inne i måkekolonien sammenlignet med ruter utenfor?", "**Hypotese:** Det er flere arter inne i kolonien, fordi tett gress gir både mat og skjul. Finner jeg like mange eller flere utenfor, tok jeg feil.", "**Sammenligner:** 10 ruter inne og 10 ruter utenfor, hver på 1 m². Rutene trekkes tilfeldig på et kart før jeg reiser, så jeg ikke velger de fineste.", "**Måler:** antall billearter i små felleglass som er gravd ned og tømmes etter to døgn.", "**Holder likt:** glassene, tiden, underlaget (sandete lava) og været. Alle rutene undersøkes de samme to døgnene.", "**Risiko for meg:** Ras (jeg går aldri under klippene). Vind (jeg har mat for tre dager ekstra).", "**Risiko for øya:** Frø i borrelås og såler. Alt vaskes, støvsuges og sjekkes med lupe dagen før. Felleglassene er nye. Fellene kan drepe sjeldne arter: Jeg tømmer dem levende og slipper dyrene ut igjen der de ble fanget."] },
    `Se på det siste punktet. Den som skrev det, oppdaget at *metoden* var en risiko for øya, og endret den. Det er den typen setning som får en komité til å lene seg framover.

Merk også hva som *ikke* står der, for det teller minst like mye som resten. Det står ikke at dette aldri er gjort før, eller at det kommer til å redde verden. Det står hva som skal gjøres.`,
    { gjor: "Velg ett spørsmål om Surtsey som *du* er nysgjerrig på. Det kan handle om stein, planter, dyr, vær, kysten eller fuglene. Skriv:\n\n1. **Spørsmålet**, så skarpt at en annen kunne ha målt det for deg.\n2. **Hypotesen**, med «fordi». Hva ville felt den?\n3. **Hva du endrer eller sammenligner, hva du måler, og hva du holder likt.**\n4. **Risiko for deg.** To farer med tiltak.\n5. **Risiko for øya.** Hva kan du komme til å ta med deg, og hvordan renser du det?\n\nLa en annen lese. Den andre skal bare stille spørsmål, ikke gi råd. Rett, og ta vare på arket.", navn: "Søknaden, punkt 1: Spørsmålet" }
  ], oppg: [
    { grad: 1, sp: "Hva er en hypotese?\na) et bevis\nb) et mulig svar som kan vise seg å være galt\nc) en oppsummering av resultatene", svar: "b) et mulig svar som kan vise seg å være galt" },
    { grad: 2, sp: "Fire målinger av tiden en ball bruker på å falle: 0,62 s, 0,58 s, 0,60 s og 0,64 s. Skriv resultatet med usikkerhet.", svar: "Gjennomsnitt: (0,62 + 0,58 + 0,60 + 0,64) : 4 = 2,44 : 4 = 0,61 s.\nUsikkerhet: (0,64 − 0,58) : 2 = 0,03 s.\nSvar: 0,61 ± 0,03 s." },
    { grad: 3, sp: "I 1978 fant forskerne 3123 strandarveplanter, mot 617 året før. Hvor mange ganger så mange? Hva sier modellen «ganger 1,63 hvert år» om det samme spranget?", svar: "3123 : 617 ≈ 5,1 ganger så mange. Modellen sier 1,63 ganger så mange. Modellen passer altså på hele perioden, men ikke på hvert enkelt år." },
    { grad: 3, sp: "Forklar med egne ord hvorfor en forsker som skal til Surtsey, må støvsuge lommene sine.", svar: "Det kan ligge frø, jord og smådyr i lommene. Kommer de til øya, kan de spre seg, og da vet ingen lenger hva naturen har gjort selv. Skaden kan ikke rettes opp." },
    { grad: 4, sp: "Lag en setning av hvert slag om plantene på Surtsey: en måling, en hypotese, en modell og et forbehold.", svar: "Eksempler:\nMåling: I 2021 var det funnet 79 plantearter siden 1965.\nHypotese: Plantene vokser best i måkekolonien fordi møkka gir næring.\nModell: Når øya krymper, blir det færre arter, slik som på de små naboøyene.\nForbehold: Tallene gjelder arter som ble funnet, så noen kan være oversett." },
    { grad: 5, sp: "Velg en sannhet du er helt sikker på i naturfag. Skriv hvor den står på trappa, hvordan vi vet det, og hva som måtte til for at du skulle skifte mening.", svar: "Eksempel: Sykdommer som meslinger skyldes virus. Øverst på trappa: Viruset er sett i elektronmikroskop, arvestoffet er lest, smitten kan følges fra person til person, og vaksiner mot akkurat det viruset stopper sykdommen.\nJeg ville ha skiftet mening hvis noen viste at folk får meslinger uten viruset, og andre fikk samme resultat.\nEt godt svar kan peke på noe konkret som ville felt påstanden. Kan du ikke det, er det ikke lenger naturvitenskap." }
  ] }
  ],
  sam: [
    "Et godt forsøk endrer én ting, måler én ting, holder resten likt og har en kontroll å sammenligne med. Hypotesen må kunne tape.",
    "Risiko er sannsynlighet og alvor sammen. Fjern faren først, gjør den så mindre, og bruk verneutstyr til slutt.",
    "Usikkerheten er halve spredningen. Overlapper to resultater, har du ikke vist noen forskjell. Følger to ting hverandre, kan noe tredje være årsaken.",
    "En modell er nyttig der den er prøvd. Lineær vekst legger til like mye, eksponentiell vekst ganger med samme tall, og ingen vekst går evig.",
    "Forskere kontrollerer hverandre med fagfellevurdering og ved å gjenta. Én studie er et spørsmål. Mange metoder med samme svar er kunnskap."
  ],
  samf: `<div style="display:grid;gap:1em;width:100%;max-height:none">${flytkort([["spørsmål", "#dbe8f5"], ["måling", "#fdf0c8"], ["forklaring", "#e2ecd5"], ["kontroll", "#fbe3d6"]], { alt: "Fire kort med piler: spørsmål, måling, forklaring, kontroll", h: 62 })}${trebilder()}</div>`
}
]);
}
