/* Naturfag 9: «26 dager på isen». Tre mennesker går på ski over innlandsisen på Grønland fra vest til øst, og en pensjonert telegrafist i Florø fører basens bok.
   Leseren får loggen i samme rekkefølge som basen og må forstå tallene før neste melding kommer. Hvert kapittel ender med en PROGNOSE, og neste kapittel åpner med hvordan det gikk.
   Ragnhild Løkken (leder, isforsker), Amir Nazari (elektronikkingeniør, diabetes type 1), Hedda Myhre (sykepleier) og Grete Solvang (68, basen i Florø) er funnet på. Ruta, stedene, historien og all naturfagen er fakta.
   Norsk tid er 3 timer foran Grønland i april og mai 2026. Kveldsmeldingen kommer kl. 21 norsk tid. Regel: 24 timer uten livstegn = ring redningstjenesten på Grønland.
   dag  dato        km  sum  morgentemp   |  dag  dato        km  sum  morgentemp
    1  ma 27.4.2026   8    8  -14          |  14  sø 10.5       22  204  -24  (den ene halvdelen av solpanelet er ødelagt av stormen)
    2  ti 28.4       11   19  -16          |  15  ma 11.5       25  229  -26
    3  on 29.4       13   32  -18          |  16  ti 12.5       26  255  -27
    4  to 30.4       15   47  -17          |  17  on 13.5       27  282  -25
    5  fr 1.5        18   65  -19          |  18  to 14.5       27  309  -28
    6  lø 2.5        17   82  -21 binding  |  19  fr 15.5       28  337  -26
    7  sø 3.5        20  102  -22          |  20  lø 16.5       27  364  -29
    8  ma 4.5        21  123  -20          |  21  sø 17.5       20  384  -31  høyeste punkt, 2490 moh.
    9  ti 5.5        22  145  -19          |  22  ma 18.5       31  415  -27  siste melding kl. 21
   10  on 6.5        24  169  -23 lekkasje |  23  ti 19.5       33  448  -22  STILLE til kl. 18 (21 timer)
   11  to 7.5        13  182  -18 DYE-2    |  24  on 20.5       35  483  -15
   12  fr 8.5         0  182   -9 storm    |  25  to 21.5       38  521   -9
   13  lø 9.5         0  182  -12 storm    |  26  fr 22.5       33  554   -3  framme
   Slutten (stillheten, varslet av prognosen i kapittel 3, og at de kommer fram på dag 26) røpes ikke på forsiden, i ordlista eller i kapittelnavnene.
   Tegnesakene deles gjennom BOKER["natur-9"].v. Kapittel 1 står her, resten i natur-9b.js … natur-9f.js. */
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
/* ---------- Kart: omrisset og isen er regnet ut fra Natural Earth (fri bruk), Lamberts asimutale flatetro projeksjon, 4,73 km per enhet ---------- */
const GRL = "M181 0L194 4L178 12L178 15L196 6L200 12L210 15L208 23L189 32L189 35L191 37L195 33L204 32L209 38L211 30L216 27L220 37L219 57L224 34L234 37L234 27L239 23L246 23L252 26L251 36L248 41L250 45L244 53L248 55L248 60L243 64L237 64L237 70L249 87L244 102L249 124L252 118L260 119L261 123L257 121L255 124L257 127L265 130L269 127L272 135L272 139L264 138L260 140L258 146L254 145L253 147L257 149L262 155L269 153L277 162L282 175L275 174L271 183L267 182L271 184L274 180L278 190L278 181L281 180L288 188L290 194L285 196L284 200L275 201L273 194L272 200L276 207L288 206L290 214L280 223L274 222L265 216L263 221L256 216L263 223L256 231L247 229L253 232L247 236L249 237L262 226L268 224L285 230L289 249L274 244L267 233L256 244L267 237L270 244L268 250L271 247L294 256L293 266L295 269L294 264L298 262L307 282L301 286L298 277L299 287L294 289L288 286L280 274L268 269L259 270L259 272L269 271L271 277L266 285L253 287L256 288L257 293L251 300L269 295L270 298L264 305L266 308L268 302L278 296L294 296L304 293L305 295L300 300L301 303L295 306L297 309L293 310L294 314L288 320L289 322L286 329L281 336L260 350L254 351L251 354L247 354L249 356L246 358L233 352L236 362L229 372L222 396L214 406L207 402L210 409L204 417L202 413L201 418L197 417L194 422L189 423L194 407L186 405L190 408L187 417L183 414L186 421L167 426L173 431L170 435L167 438L159 437L160 442L163 441L168 451L162 457L154 455L160 459L164 459L165 469L163 473L160 474L156 484L151 484L148 481L154 486L151 492L139 492L148 496L146 506L148 513L143 516L146 518L141 538L138 544L127 542L136 548L136 554L134 558L127 555L130 559L121 558L124 549L119 555L110 550L110 546L115 545L118 540L110 545L103 540L102 536L106 526L94 535L83 534L83 536L78 533L84 530L77 529L77 525L71 522L68 514L68 507L74 503L65 504L67 499L59 492L60 486L67 479L60 484L51 460L52 455L65 452L63 451L64 449L52 452L51 450L55 444L65 440L69 447L68 441L64 439L62 428L62 439L57 441L57 438L49 449L48 446L49 427L47 422L57 415L62 414L56 415L49 420L41 415L44 406L42 404L65 388L46 401L40 401L44 390L48 387L54 387L43 382L44 372L57 366L73 374L68 370L70 367L63 368L58 365L45 369L53 355L64 360L67 359L70 353L61 356L51 352L56 346L60 344L67 349L74 347L75 344L71 345L74 336L81 336L74 335L83 317L68 313L63 307L56 302L53 295L56 293L66 297L80 308L82 307L77 302L79 296L75 292L81 293L79 290L67 286L69 280L78 277L65 277L68 272L67 258L65 259L66 270L61 274L61 279L54 279L50 274L54 261L59 257L53 260L53 257L56 256L54 253L59 251L62 245L61 241L59 243L57 240L61 234L57 227L60 223L59 214L53 212L57 211L58 206L61 205L53 182L55 179L55 175L44 160L34 152L30 154L29 150L21 152L20 149L16 150L14 147L13 153L6 147L3 137L13 135L6 130L8 124L2 125L2 120L5 117L14 121L20 119L27 125L29 116L23 117L20 114L15 115L12 107L16 105L10 103L8 92L13 87L18 86L31 86L36 84L47 85L59 69L62 68L52 64L54 57L69 48L72 48L73 52L76 45L80 49L88 34L93 34L98 49L94 32L111 28L112 33L110 44L115 29L120 40L125 40L122 29L125 27L140 45L143 31L139 22L150 24L152 23L138 20L138 15L140 16L147 10L152 14L154 9L161 16L159 8L161 5L181 0ZM64 315L69 319L67 327L53 330L50 326L54 325L53 323L45 318L47 312L51 313L48 310L50 305L52 304L60 308L64 315ZM76 327L74 327L74 322L77 318L80 320L76 327ZM62 289L59 286L63 283L62 289ZM60 246L55 251L52 248L53 245L60 246ZM140 38L135 31L134 24L136 23L141 29L140 38ZM275 283L277 289L272 295L269 293L259 298L259 287L267 286L272 281L275 283ZM248 71L245 75L242 70L247 66L248 71ZM288 167L295 173L288 177L284 170L288 167ZM101 536L99 539L95 536L102 532L101 536Z";
const INNLANDSIS = "M238 77L238 74L242 75L245 81L238 88L240 91L246 93L245 87L247 93L241 101L246 109L246 124L251 127L253 149L259 158L258 168L262 171L264 187L271 195L270 199L263 194L268 203L259 199L257 202L249 202L251 208L256 206L264 215L252 211L250 217L248 206L246 215L244 212L239 215L242 223L238 218L233 219L243 237L244 231L248 232L245 234L247 241L252 252L256 246L260 247L257 251L259 259L256 253L253 255L253 263L243 258L241 261L247 272L245 286L251 286L254 291L249 294L249 301L247 297L245 301L242 298L243 305L247 308L248 304L253 308L252 312L256 313L259 310L262 312L268 308L270 310L268 305L273 305L278 297L284 301L284 297L300 298L293 302L289 299L286 309L281 308L282 312L277 309L275 316L280 322L277 324L279 331L281 319L285 326L276 337L273 332L277 331L275 326L266 330L256 325L257 329L251 322L248 342L253 346L251 354L246 345L247 356L245 353L238 354L239 346L235 346L235 350L229 339L229 357L232 355L236 362L228 368L219 398L217 392L212 403L207 395L197 391L196 398L190 397L190 402L185 402L184 420L179 423L176 420L168 424L168 436L159 436L158 441L164 451L160 454L154 452L154 455L163 460L163 468L152 466L156 471L150 473L148 489L145 486L141 491L139 486L137 489L137 493L141 495L136 497L146 503L146 513L141 515L143 518L138 518L143 523L137 524L138 528L135 530L139 534L133 534L135 541L125 540L134 549L128 550L117 533L119 525L116 520L108 519L98 529L86 528L82 506L78 505L70 490L62 492L68 486L73 472L69 468L62 468L61 465L69 464L77 449L72 435L70 418L57 409L62 405L71 407L72 410L79 403L76 385L80 368L74 355L83 341L84 299L79 274L72 274L76 263L69 269L68 251L62 239L62 203L59 201L54 184L59 178L34 152L21 152L14 147L13 153L7 147L8 141L14 137L16 140L20 132L14 134L10 130L9 121L4 124L3 120L8 119L14 126L20 127L23 134L29 132L36 120L34 121L31 114L22 115L23 110L17 114L19 104L16 107L14 100L11 102L10 93L15 92L24 98L37 97L39 92L44 92L58 71L72 77L81 74L79 54L74 56L76 49L79 51L90 47L100 55L108 54L109 57L112 48L113 56L123 56L122 41L125 41L128 54L135 49L136 52L138 51L140 46L141 50L142 45L144 48L145 35L146 38L149 34L141 23L148 24L151 31L151 24L155 37L157 34L159 38L160 35L163 37L168 48L170 46L171 49L174 44L176 52L181 52L183 46L185 52L185 47L189 52L198 49L196 56L198 55L207 68L211 67L213 73L219 74L229 87L234 85L238 77Z";
const KM = [8, 11, 13, 15, 18, 17, 20, 21, 22, 24, 13, 0, 0, 22, 25, 26, 27, 27, 28, 27, 20, 31, 33, 35, 38, 33];
const SUM = KM.map((_, i) => KM.slice(0, i + 1).reduce((a, b) => a + b, 0));
const gruppe = (d, f, s, w, k = "") => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" ${k}/>`;
const RUTE = "M76 384L92 396L109 403L128 404L145 408L162 415L177 421", NANSEN = "M162 455C146 446 130 447 112 443C94 441 80 446 68 452";
// Hele Grønland og et utsnitt av ruta. o.nansen: også ruta fra 1888
const gronlandskart = (o = {}) => {
  const id = "gk" + (o.nansen ? "n" : ""), Z = 2.42, X = x => 232 + (x - 24) * Z, Y = y => 62 + (y - 352) * Z;
  const land = s => gruppe(GRL, "#d9cdb0", "#5c6b74", 1.6 / s) + gruppe(INNLANDSIS, "#fff", "#9db7c4", 1.2 / s);
  let u = `<defs><clipPath id="${id}"><rect x="232" y="20" width="408" height="332" rx="6"/></clipPath></defs>` + R(0, 20, 208, 332, "#c3dce8", 6, 0) + G(6, 24, .58, land(.58) + P(RUTE, "none", 7, ROD) + `<rect x="24" y="334.600" width="168.600" height="137.200" fill="none" stroke="var(--ink)" stroke-width="3.400"/>`);
  u += R(232, 20, 408, 332, "#c3dce8", 6, 0) + `<g clip-path="url(#${id})"><g transform="translate(${rd(232 - 24 * Z)} ${rd(62 - 352 * Z)}) scale(${Z})">${land(Z)}</g>` + strek(`M232 ${rd(Y(394.5))}C340 ${rd(Y(400.5))} 500 ${rd(Y(403))} 640 ${rd(Y(400))}`, "#7a94a2", 1.8, 'stroke-dasharray="3 7"');
  if (o.nansen) u += `<g transform="translate(${rd(232 - 24 * Z)} ${rd(62 - 352 * Z)}) scale(${Z})">${P(NANSEN, "none", 1.5, BLA, 'stroke-dasharray="3 2.400"')}</g>` + TX(X(113), Y(443) - 12, "Nansen 1888", { s: 18, f: BLA, halo: "#fff" }) + C(X(162), Y(455), 5, BLA, 1.8) + C(X(50), Y(450), 6, S, 0) + TX(X(50) + 10, Y(450) + 26, "Nuuk", { s: 17, a: "start", halo: "#fff" });
  u += `<g transform="translate(${rd(232 - 24 * Z)} ${rd(62 - 352 * Z)}) scale(${Z})">${P(RUTE, "none", 1.7, ROD)}</g>` + C(X(76), Y(384), 6, ROD, 2) + C(X(177), Y(421), 6, ROD, 2) + R(X(109) - 7, Y(403) - 7, 14, 14, GUL, 1, 2) + TX(X(76) - 6, Y(384) - 14, "Point 660", { s: 18, a: "middle", halo: "#fff" }) + TX(X(109) + 2, Y(403) - 16, "DYE-2", { s: 18, a: "start", halo: "#fff" }) + TX(X(177) - 4, Y(421) + (o.nansen ? -34 : 30), "Isortoq", { s: 18, halo: "#fff" }) + (o.nansen ? "" : TX(250, Y(394.5) + 26, "polarsirkelen", { s: 16, a: "start", v: 500, f: "#48606d", halo: "#c3dce8" })) + "</g>";
  u += strek(`M526 338h${rd(200 / 4.734 * Z)}M526 332v12M${rd(526 + 200 / 4.734 * Z)} 332v12`, S, 2.2) + TX(526 + 100 / 4.734 * Z, 326, "200 km", { s: 16, halo: "#c3dce8" });
  return fig(640, 356, u, "Kart over Grønland med innlandsisen, og et utsnitt av ruta: fra Point 660 ved vestkanten, forbi radarstasjonen DYE-2 og ut til østkysten ved Isortoq" + (o.nansen ? ". Nansens rute fra 1888 går lenger sør, fra østkysten til vestkysten" : ""), 640);
};
/* ---------- Skiløper med pulk (ser mot høyre, føttene i 0,0) ---------- */
const loper = (x, y, s, f = ROD, o = {}) => { const w = o.w || 4.5; return G(x, y, s,
  strek("M-10 -128C-60 -108 -120 -60 -176 -30", KULL, 3)                                                                                                    // drag
  + P("M-352 -4C-366 -20 -362 -34 -350 -36H-190C-172 -34 -158 -22 -150 -8C-160 0 -170 2 -190 2H-336Z", "#d8472f", w, KULL) + P("M-346 -36C-344 -64 -332 -74 -306 -76H-226C-204 -74 -194 -60 -190 -36Z", o.last || "#e9b949", w, KULL) + strek("M-300 -76V-36M-246 -76V-36", KULL, 3) // pulken
  + strek("M-106 0H98C108 0 114 -4 118 -12", KULL, 7)                                                                                                        // skia
  + strek("M-34 -152L-92 -2", KULL, 4) + P("M4 -186L-14 -160L-38 -150", "none", 17, KULL) + P("M4 -186L-14 -160L-38 -150", "none", 10, f)                      // bakre arm og stav
  + P("M-4 -120L-24 -66L-54 -10", "none", 30, KULL) + P("M-4 -120L-24 -66L-54 -10", "none", 21, "#2b3f55") + P("M2 -120L30 -70L22 -10", "none", 30, KULL) + P("M2 -120L30 -70L22 -10", "none", 21, "#3a536d") + P("M-66 0L-58 -16H-38L-30 0ZM8 0L10 -18H32L46 0Z", KULL, 2, KULL)
  + P("M-20 -112C-22 -150 -10 -188 8 -206C22 -212 38 -204 40 -190C40 -164 30 -132 22 -108C8 -102 -8 -104 -20 -112Z", f, w, KULL)                              // jakka
  + strek("M74 -168L58 -2", KULL, 4) + P("M20 -188L46 -162L74 -166", "none", 17, KULL) + P("M20 -188L46 -162L74 -166", "none", 10, f) + C(76, -167, 8, "#20262c", 2, KULL) + C(-38, -150, 8, "#20262c", 2, KULL)
  + P("M14 -204C10 -230 24 -248 44 -246C62 -244 70 -230 66 -214C62 -200 46 -194 32 -198Z", f, w, KULL) + P("M44 -238C58 -240 66 -230 64 -218C60 -206 50 -204 44 -208C38 -216 38 -230 44 -238Z", "#f0c6a4", 2.6, KULL) + P("M44 -232L68 -230L66 -218L44 -219Z", "#22313d", 2.4, KULL) + strek("M16 -210C22 -204 34 -198 44 -198", "#f4ead8", 5)); };
const telt = (x, y, s, f = "#e07b2c") => G(x, y, s, P("M-120 0C-116 -58 -62 -92 0 -92C62 -92 116 -58 120 0Z", f, 4, KULL) + strek("M-60 0C-58 -48 -34 -82 0 -92M60 0C58 -48 34 -82 0 -92", KULL, 3) + P("M-26 0C-24 -34 -12 -52 0 -56C12 -52 24 -34 26 0Z", "#b9561f", 3, KULL) + strek("M-120 0L-156 6M120 0L156 6", KULL, 2.4));
/* ---------- Kapittel 1: figurer ---------- */
const PROFIL = [[0, 660], [20, 1000], [60, 1430], [110, 1790], [182, 2110], [260, 2350], [320, 2460], [384, 2490], [430, 2420], [470, 2200], [510, 1750], [535, 1250], [548, 900], [554, 750]];
// Profilen av isen: strukket ut i høyden, og slik den egentlig er
const profil = () => {
  const X = k => 58 + k * 1.02, Y = m => 236 - m * .074, l = PROFIL.map(([k, m]) => `${rd(X(k))} ${rd(Y(m))}`).join("L");
  let u = P(`M${rd(X(0))} 236L${l}L${rd(X(554))} 236Z`, IS, 0) + strek("M" + l, "#4d7f97", 3.4) + strek("M58 40V236H640", S, 2);
  for (const m of [0, 1000, 2000]) u += strek(`M52 ${rd(Y(m))}h6`, S, 2) + TX(48, Y(m) + 6, m === 0 ? "0" : m / 1000 + " km", { s: 16, a: "end", v: 500 });
  for (const k of [0, 100, 200, 300, 400, 500]) u += strek(`M${rd(X(k))} 236v6`, S, 2) + TX(X(k), 260, k ? k + "" : "0", { s: 16, v: 500 });
  u += TX(640, 282, "km fra start", { s: 16, a: "end" }) + R(X(182) - 6, Y(2110) - 12, 12, 12, GUL, 1, 2) + TX(X(182), Y(2110) - 20, "DYE-2", { s: 17 }) + TX(X(384), Y(2490) - 14, "høyeste punkt, 2490 m", { s: 17 }) + TX(X(290), 190, "is", { s: 19, f: "#4d7f97" });
  u += TX(58, 330, "Samme is i riktig målestokk:", { s: 18, a: "start" }) + strek(`M58 358L${rd(X(384))} 355.500L${rd(X(554))} 357.300`, "#4d7f97", 3) + strek("M58 360H623", S, 1.4);
  return fig(644, 376, u, "Øverst et tverrsnitt av isen langs ruta, tegnet som en høy kuppel som når 2490 meter etter 384 kilometer. Nederst den samme isen i riktig målestokk: en nesten helt flat strek", 620);
};
const kmgraf = (o = {}) => diagram({ x: [0, o.til || 6, 1], y: [0, o.topp || 24, 4], xn: "dag", yn: "km gått den dagen", L: 46, serier: [...(o.trend !== false ? [{ p: [[.6, 5.8 + 2.4 * .6], [o.slutt || 5.6, 5.8 + 2.4 * (o.slutt || 5.6)]], f: BLA, punkt: false }] : []), { p: KM.slice(0, o.n || 5).map((k, i) => [i + 1, k]), f: ORANSJE, linje: false }], alt: o.alt || "Fem punkter: 8, 11, 13, 15 og 18 kilometer på dag 1 til 5. En rett linje stiger jevnt mellom punktene", ekstra: o.ekstra, b: 460, h: o.h || 290 });
const fellesaarsak = (topp, a, b, alt) => fig(620, 214, R(190, 4, 240, 56, "#dbe8f5", 8, 2) + TX(310, 39, topp, { s: 19 }) + pil(240, 62, 150, 132, S, 3) + pil(380, 62, 470, 132, S, 3) + R(10, 136, 270, 70, "#fdf0c8", 8, 2) + TX(145, a.includes("\n") ? 164 : 177, a, { s: 18 }) + R(340, 136, 270, 70, "#fdf0c8", 8, 2) + TX(475, b.includes("\n") ? 164 : 177, b, { s: 18 }), alt, 560);
const skala1888 = () => { const Y = t => 40 + (-t - 10) * 6.2; let u = R(126, 14, 48, 246, "#fff", 22, 3) + C(150, 262, 27, "#c4402f", 3) + R(144, Y(-41), 12, 262 - Y(-41), "#c4402f", 0, 0);
  for (let t = -10; t >= -35; t -= 5) u += strek(`M178 ${rd(Y(t))}h16`, S, 2.4) + TX(202, Y(t) + 6, "−" + -t + " °C", { s: 17, a: "start", v: 500 });
  u += strek(`M178 ${rd(Y(-37))}h26`, S, 3.4) + TX(212, Y(-37) + 12, "−37 °C, nederst på skalaen", { s: 17, a: "start" }) + pil(330, 262, 192, rd(Y(-41)) * 1 + 2, S, 2.6) + TX(338, 268, "her stanset søyla", { s: 17, a: "start" });
  return fig(520, 296, u, "Et gammelt termometer der skalaen slutter på minus 37 grader. Den røde søyla har stanset et stykke under den nederste streken", 440); };
// Tre modeller for når de er framme
const tremodeller = () => { const a = [[0, 0], [43, 554]], b = [[0, 0]], c = [[0, 0]]; let sb = 0, sc = 65; for (let d = 1; d <= 19; d++) { sb += 5.8 + 2.4 * d; b.push([d, Math.min(554, sb)]); } [8, 19, 32, 47, 65].forEach((k, i) => c.push([i + 1, k])); let f = 18; for (let d = 6; sc < 554; d++) { f = Math.min(27, f + 1); sc += f; c.push([d, Math.min(554, sc)]); }
  return diagram({ x: [0, 45, 5], y: [0, 600, 100], xn: "dag", yn: "km til sammen", L: 52, b: 480, h: 330, serier: [{ p: [[0, 554], [45, 554]], f: GRA, punkt: false, stiplet: true, navn: "østkanten", sted: [38.5, 566] }, { p: a, f: ROD, punkt: false, navn: "A", sted: [36, 420] }, { p: b, f: BLA, punkt: false, navn: "B", sted: [14, 420] }, { p: c, f: GRONN, punkt: false, glatt: false, navn: "C", sted: [23, 420] }, { p: [1, 2, 3, 4, 5].map(i => [i, SUM[i - 1]]), f: ORANSJE, linje: false }], alt: "Tre kurver fra start mot østkanten 554 kilometer unna. A er rett og kommer fram på dag 43. B krummer kraftig oppover og er framme på dag 19. C krummer litt først og blir rett, og er framme på dag 25. De fem målte punktene ligger nær alle tre" }); };
const moskusgraf = () => { const p = t => 27 * Math.pow(2, t / 4), l = []; for (let t = 0; t <= 30.1; t += 1) l.push([1965 + t, p(t)]); return diagram({ x: [1965, 2005, 10], y: [0, 5000, 1000], xt: v => String(v), xn: "år", yn: "antall moskus", L: 62, b: 480, h: 310, serier: [{ p: l, f: ROD, punkt: false, navn: "dobling hvert\nfjerde år", sted: [1984.5, 4300] }, { p: [[1965, 27], [1990, 2600], [1996, 3000]], f: ORANSJE, linje: false }], alt: "En kurve som dobler seg hvert fjerde år fra 27 dyr i 1965. Den når over 5000 før 1996. Målte tall er 2600 i 1990 og omtrent 3000 i 1996, under kurven" }); };
const soylediagram = (l, o) => { const b = o.b || 560, h = o.h || 270, m = Math.max(...l.map(x => x[1])), B = (b - 60) / l.length, Y = v => h - 50 - v / m * (h - 96); return fig(b, h, l.map(([n, v, f], i) => R(44 + i * B + 3, Y(v), B - 6, h - 50 - Y(v), f || "#7fa9d4", 2, 1.6) + TX(44 + i * B + B / 2, h - 28, n, { s: 16, v: 500 }) + (v > 0 ? TX(44 + i * B + B / 2, Y(v) - 7, v, { s: 15.5, v: 500 }) : "")).join("") + strek(`M44 ${h - 50}H${b - 10}`, S, 2.2) + TX(b - 10, h - 5, o.xn, { s: 16, a: "end" }) + TX(4, 17, o.yn, { s: 16, a: "start" }), o.alt, o.maks || b); };
/* ---------- Forsiden: midnattslys på isen, halo rundt sola og en dagslinjal ---------- */
const forside = () => {
  const r = terning(41), id = "f9";
  const sx = 640, sy = 330;
  let u = `<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f4a70"/><stop offset=".5" stop-color="#6fa3bd"/><stop offset=".86" stop-color="#f6d9a6"/><stop offset="1" stop-color="#fbe9c6"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3ead8"/><stop offset=".3" stop-color="#cfe0ea"/><stop offset="1" stop-color="#7ba6bf"/></linearGradient><radialGradient id="${id}l" gradientUnits="userSpaceOnUse" cx="${sx}" cy="${sy}" r="420"><stop offset="0" stop-color="#fffbe6"/><stop offset=".1" stop-color="#fff3c4" stop-opacity=".85"/><stop offset=".5" stop-color="#ffe9b0" stop-opacity=".25"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></radialGradient><clipPath id="${id}k"><rect width="1000" height="1060" rx="10"/></clipPath></defs><g clip-path="url(#${id}k)">`;
  u += R(0, 0, 1000, 600, `url(#${id}h)`, 0, 0) + R(0, 0, 1000, 640, `url(#${id}l)`, 0, 0);
  // haloen: 22 grader, med bisoler
  u += `<circle cx="${sx}" cy="${sy}" r="236" fill="none" stroke="#fff" stroke-width="20" opacity=".34"/><circle cx="${sx}" cy="${sy}" r="225" fill="none" stroke="#f0a56a" stroke-width="5" opacity=".6"/><circle cx="${sx}" cy="${sy}" r="246" fill="none" stroke="#bfe0f2" stroke-width="5" opacity=".55"/>` + E(sx - 238, sy, 15, 26, "#ffe7b4", 0, S, 'opacity=".95"') + E(sx + 238, sy, 15, 26, "#ffe7b4", 0, S, 'opacity=".95"') + strek(`M${sx - 420} ${sy}H${sx + 420}`, "#fff", 5, 'opacity=".22"') + C(sx, sy, 36, "#fffdf0", 0);
  // isen
  u += P("M-10 560C180 530 420 520 640 524C800 526 920 536 1010 548V1070H-10Z", `url(#${id}s)`, 0) + strek("M-10 560C180 530 420 520 640 524C800 526 920 536 1010 548", "#fff", 5);
  // DYE-2 i det fjerne
  u += G(170, 536, 1, P("M-44 0V-34H44V0Z", "#33485a", 0) + strek("M-32 0V16M-12 0V16M12 0V16M32 0V16", "#33485a", 5) + C(0, -60, 32, "#4a6478", 0) + R(-26, -44, 52, 12, "#33485a", 0, 0) + strek("M-24 -76L22 -44M24 -78L-22 -44M0 -92V-34", "#5f7d92", 1.6));
  // sastrugi og skygger
  u += seri(58, i => { const y = 580 + Math.pow(r(), 1.3) * 380, x = r() * 1080 - 40, l = 30 + (y - 560) * .5 * (.4 + r()); return P(`M${rd(x)} ${rd(y)}q${rd(l / 2)} ${rd(-4 - (y - 560) * .03)} ${rd(l)} 0q${rd(-l / 2)} ${rd(3 + (y - 560) * .012)} ${rd(-l)} 0Z`, i % 3 ? "#ffffff" : "#6f9ab4", 0, S, `opacity="${rd(.25 + r() * .4)}"`); });
  const skygge = (x, y, s) => P(`M${x - 350 * s} ${y + 4}L${x + 110 * s} ${y + 4}L${x - 40 * s} ${y + 86 * s}L${x - 430 * s} ${y + 74 * s}Z`, "#345f7b", 0, S, 'opacity=".28"');
  u += strek("M-10 800C300 772 560 700 1010 640", "#8fb3c7", 5, 'opacity=".7"') + strek("M-10 812C300 784 560 712 1010 650", "#8fb3c7", 5, 'opacity=".7"');
  u += skygge(880, 664, .5) + loper(880, 664, .5, "#3f8a57", { last: "#d8dfe6" }) + skygge(690, 734, .74) + loper(690, 734, .74, "#2d6db3", { last: "#e9b949" }) + skygge(440, 850, 1.16) + loper(440, 850, 1.16, "#c4402f", { last: "#e9b949" });
  // dagslinjalen
  u += R(0, 930, 1000, 130, "#12304a", 0, 0) + strek("M44 984H956", "#ffffff", 5) + seri(26, i => { const x = 44 + i * 36.48, d = i + 1, v = d === 1 || d % 5 === 0 || d === 26; return strek(`M${rd(x)} 984v${v ? -30 : -16}`, "#fff", v ? 5 : 3.4) + (v && d !== 25 ? TX(x, 1028, d, { s: 32, f: "#fff", v: 500 }) : ""); }) + P("M190 940l-15 -26h30Z", GUL, 0);
  u += seri(46, () => C(r() * 1000, r() * 900, 1.2 + r() * 2.2, "#fff", 0, S, `opacity="${rd(.2 + r() * .5)}"`));
  return fig(1000, 1060, u + "</g>", "Tre skiløpere trekker hver sin pulk over en endeløs flate av snø. Rundt den lave sola står en lysende ring, og langt borte ligger en forlatt radarstasjon. Nederst går en linjal fra dag 1 til dag 26", 1000);
};
const ORD = {
  "abstinens": "Ubehag eller sykdom når et stoff kroppen er vant til, blir borte.",
  "adrenalin": "Hormon fra binyrene som gjør kroppen klar til å handle fort.",
  "akson": "Den lange utløperen på en nervecelle. Den fører signalet videre.",
  "amplitude": "Hvor stort utslaget på en bølge er, fra midten til toppen.",
  "analog": "Et signal som kan ha alle verdier, ikke bare 0 og 1.",
  "antibiotika": "Medisin som dreper bakterier eller hindrer dem i å formere seg. Virker ikke på virus.",
  "art": "Individer som kan få fruktbare avkom med hverandre.",
  "avhengighet": "Sykdom der hjernen krever et stoff eller en vane, også når det skader.",
  "avl": "Når mennesker bestemmer hvilke dyr eller planter som får avkom.",
  "avvik": "En måling som ligger langt fra de andre.",
  "base": "Stoff som kan ta imot hydrogenioner. pH over 7 i vann.",
  "biologisk mangfold": "Variasjonen innen artene, mellom artene og mellom økosystemene.",
  "bit": "Den minste enheten i digital informasjon: 0 eller 1.",
  "brytning": "Når lys skifter retning fordi det går over i et nytt stoff.",
  "bæreevne": "Hvor mange individer et område kan gi mat og plass til over tid.",
  "bølgelengde": "Avstanden fra en bølgetopp til den neste. Skrives λ.",
  "dendritt": "Kort utløper på en nervecelle som tar imot signaler.",
  "desibel": "Mål for lydstyrke. 10 desibel mer er ti ganger så mye energi.",
  "digital": "Et signal som bare har bestemte verdier, oftest 0 og 1.",
  "DNA": "Molekylet som bærer arvestoffet i cellene.",
  "dominant": "Genutgave som vises selv om individet bare har én av den.",
  "dopamin": "Signalstoff i hjernen som blant annet er viktig for belønning og læring.",
  "effekt": "Hvor fort energi blir brukt eller overført. Måles i watt.",
  "elektromagnet": "Spole som er magnetisk så lenge det går strøm i den.",
  "elektromagnetisk bølge": "Bølge som kan gå gjennom tomt rom, for eksempel lys, radio og røntgen.",
  "felles stamfar": "En art eller gruppe som to eller flere arter stammer fra.",
  "fornybar": "En energikilde som fylles på igjen like fort som vi bruker den.",
  "fossil": "Spor eller rester av liv fra svært lang tid tilbake.",
  "fraksjonert destillasjon": "Å skille stoffer i en blanding ved hjelp av ulike kokepunkter.",
  "frekvens": "Antall svingninger i sekundet. Måles i hertz.",
  "gen": "En del av DNA-et med oppskriften på noe cellen kan lage.",
  "generator": "Maskin som gjør bevegelse om til elektrisk strøm.",
  "glukagon": "Hormon som får leveren til å slippe ut sukker.",
  "glukose": "Druesukker. Den viktigste energikilden til hjernen.",
  "halveringstid": "Tiden det tar før halvparten av et stoff er igjen.",
  "hemoglobin": "Stoffet i røde blodceller som frakter oksygen.",
  "hertz": "Enhet for frekvens: svingninger i sekundet.",
  "hormon": "Signalstoff som lages i en kjertel og fraktes med blodet.",
  "hydrokarbon": "Stoff som bare er bygd av hydrogen og karbon.",
  "hypothalamus": "Del av hjernen som måler og styrer blant annet temperatur og hormoner.",
  "indikator": "Stoff som viser med farge om noe er surt eller basisk.",
  "insulin": "Hormon som får cellene til å ta opp sukker fra blodet.",
  "ion": "Atom eller gruppe av atomer med elektrisk ladning.",
  "karbonmonoksid": "Giftig gass uten lukt, dannet når noe brenner med for lite oksygen.",
  "kjertel": "Organ som lager og slipper ut bestemte stoffer, for eksempel hormoner.",
  "kromosom": "Tett pakket DNA i cellekjernen. Mennesker har 46.",
  "krysningsskjema": "Tabell som viser hvilke genpar avkommet kan få.",
  "legemiddel": "Stoff som brukes til å behandle eller forebygge sykdom.",
  "magnetfelt": "Området rundt en magnet eller en strøm der den kan virke på noe.",
  "meiose": "Celledelingen som lager kjønnsceller med halvparten av kromosomene.",
  "melatonin": "Hormon som gjør deg trøtt når det blir mørkt.",
  "miljøgift": "Farlig stoff som brytes sakte ned og hoper seg opp i levende vesener.",
  "modell": "En forenkling av virkeligheten som vi kan bruke til å forklare eller regne.",
  "monomer": "Den lille byggesteinen som gjentas i en polymer.",
  "motstand": "Hvor mye noe bremser elektrisk strøm. Måles i ohm.",
  "mutasjon": "Tilfeldig endring i arvestoffet.",
  "myelin": "Fettlag rundt et akson. Det får signalet til å gå fortere.",
  "naturlig utvalg": "Når de som passer best til miljøet, får flest avkom, og egenskapene deres blir vanligere.",
  "negativ tilbakekobling": "Når en endring setter i gang noe som motvirker den.",
  "nervecelle": "Celle som tar imot og sender videre signaler.",
  "nøytralisering": "Når en syre og en base reagerer og det dannes salt og vann.",
  "overgangsform": "Fossil med trekk fra både en eldre og en yngre gruppe.",
  "parallellkobling": "Kobling der strømmen har flere veier.",
  "pH": "Mål for hvor sur eller basisk en løsning er.",
  "placebo": "Medisin uten virkestoff, brukt til å sammenligne i forsøk.",
  "polymer": "Svært langt molekyl laget av mange like biter.",
  "prevensjon": "Metoder som hindrer graviditet.",
  "prognose": "Begrunnet beregning av hva som kommer til å skje.",
  "pumpe": "I synapsen: protein som rydder signalstoffet bort fra spalten.",
  "refleks": "Rask reaksjon som går via ryggmargen uten at du bestemmer det.",
  "refleksjon": "Når lys eller lyd blir kastet tilbake.",
  "resistens": "Når bakterier tåler en medisin som før drepte dem.",
  "samtykke": "Et ja som er tydelig, frivillig og kan trekkes tilbake.",
  "samvariasjon": "Når to ting endrer seg i takt. Det betyr ikke at den ene er årsak til den andre.",
  "seriekobling": "Kobling der strømmen bare har én vei.",
  "signalstoff": "Stoff som bærer beskjeden fra en nervecelle til den neste.",
  "simulere": "Å la et program prøve ut noe mange ganger i en modell.",
  "spenning": "Hvor sterkt strømmen blir dyttet. Måles i volt.",
  "sterk syre": "Syre der alle molekylene gir fra seg hydrogenioner i vann.",
  "støy": "Alt som forstyrrer et signal på vei til mottakeren.",
  "strøm": "Ladninger som flytter seg. Måles i ampere.",
  "sur nedbør": "Regn og snø med mer syre enn vanlig, oftest på grunn av svovel og nitrogen i røyk.",
  "synapse": "Stedet der en nervecelle gir signalet videre til en annen celle.",
  "syre": "Stoff som kan gi fra seg hydrogenioner. pH under 7 i vann.",
  "systematisk feil": "Målefeil som går i samme retning hver gang.",
  "teori": "I vitenskap: en forklaring som binder sammen mange observasjoner og er prøvd mange ganger.",
  "tilpasning": "Arvet egenskap som passer til miljøet.",
  "toleranse": "Når det trengs mer av et stoff for å få samme virkning.",
  "transformator": "Apparat som endrer spenningen i vekselstrøm.",
  "trendlinje": "Linje som viser hovedretningen i en samling punkter.",
  "ufullstendig forbrenning": "Forbrenning med for lite oksygen. Den kan gi sot og karbonmonoksid.",
  "usikkerhet": "Hvor mye en måling eller et svar kan bomme.",
  "vikende": "Genutgave som bare vises når individet har to av den.",
  "virkningsgrad": "Hvor stor del av energien som blir til det vi vil ha.",
  "åtteregelen": "Atomer blir stabile når de har åtte elektroner i det ytterste skallet."
};
const V = { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, LILLA, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, gronlandskart, loper, telt, fellesaarsak, soylediagram, profil, PROFIL, KM, SUM };

bok("natur-9", {
  navn: "Naturfag 9", under: "26 dager på isen", fag: ["natur"], trinn: 9, sett: ["natur-10"], tegn: ["natur", "stoff", "fysikk", "kjemi", "bolger", "jord", "kropp", "celle", "dyr"], v: V, forside,
  om: "Mandag 27. april 2026 går tre mennesker inn på innlandsisen på Grønland. De har 554 kilometer foran seg, mat til 30 dager og ett batteri som skal holde liv i alt som kan sende.\n\nVed et kjøkkenbord i Florø sitter en pensjonert telegrafist med en tykk bok. Hver kveld får hun noen få tall fra isen. Av dem skal hun forstå hvordan det går, og hva som kommer til å skje.\n\nFor å lese loggen trenger du det som står i denne boka: modeller og kode. Flammer og syrer. Strøm, lyd og radiobølger. Hvordan arter blir til, og hvordan nerver og hormoner holder et menneske i gang.\n\nHver del har forklaringer, figurer, oppgaver på fem nivåer og fasit. Forsøkene kan gjøres på skolen eller på kjøkkenet.",
  bruk: "Boka har seks kapitler. Hver del begynner med forklaringer og eksempler, og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Gå videre når det sitter, og hopp tilbake når det ikke gjør det. Hvert kapittel ender med «Test deg selv», der oppgavene er blandet og du selv må finne ut hva som gjelder. Skriv svarene i din egen bok. Fasiten står bakerst, sammen med en ordliste.\n\nGjennom hele boka følger du loggen fra en skitur over Grønland. Ragnhild, Amir, Hedda og Grete er funnet på, og det er også målingene deres. Alt det andre er ekte: ruta, radarstasjonen DYE-2, Nansens tur i 1888, forskerne som omtales, og naturen som bestemmer hvordan det går. Tall som endrer seg, har årstall. Hvert kapittel ender med en **prognose**, en beregning av hva som kommer til å skje. Lag din egen før du blar om, for neste kapittel begynner med svaret.\n\nForsøkene er laget for et vanlig skolelaboratorium eller et kjøkken. Les hele framgangsmåten og punktet om sikkerhet først. Det som er merket med en voksen, gjør du sammen med en voksen.",
  ord: ORD
}, () => [

/* ==================== 1 TALL, MODELLER OG KODE ==================== */
{ navn: "Tall, modeller og kode", f: gronlandskart(),
  laer: ["finne gjennomsnitt, spredning og trend i målinger, og si hva de forteller", "forklare hva som skiller en påstand, et belegg og en begrunnelse", "bruke en modell til å forutsi noe, og si hvor den slutter å gjelde", "lese, rette og lage små programmer som regner på og etterligner naturen", "lage en prognose som tåler å bli testet"],
  inn: [
    `Mandag 27. april 2026 klokka 13 norsk tid klikker tre mennesker seg inn i skibindingene ved vestkanten av innlandsisen på Grønland. På den andre siden av isen, 554 kilometer unna, ligger østkysten. Mellom de to kantene er det snø, vind og nesten ingenting annet. Det finnes én bygning på hele ruta, og den har stått tom siden 1988.

Ragnhild Løkken er isforsker og leder turen. Amir Nazari er elektronikkingeniør og har ansvaret for alt som går på strøm. Hedda Myhre er sykepleier. Hver av dem trekker en pulk på 64 kilo, med mat og brensel til 30 dager.

Den fjerde er ikke med på isen. Grete Solvang er 68 år og var telegrafist på Florø Radio til hun gikk av med pensjon. Nå sitter hun ved kjøkkenbordet i Florø med et kart, en kaffekopp og en tykk bok med harde permer. Hun er basen. Hver kveld klokka 21 kommer det en kort melding fra isen med tallene for dagen. Grete skriver dem inn. Så skriver hun hva hun tenker om dem.`,
    { f: fig(640, 236, P("M0 214C160 204 420 206 640 212V236H0Z", IS, 0) + strek("M0 214C160 204 420 206 640 212", "#7ea4b8", 2.4) + loper(560, 208, .62, ROD) + G(150, 206, .8, P("M-150 0C-168 -16 -164 -32 -150 -36H40C58 -34 72 -20 80 -4C70 2 60 4 40 4H-130Z", "#d8472f", 3.6) + P("M-146 -36V-96H36V-36Z", "#e9b949", 3.6) + strek("M-100 -96V-36M-10 -96V-36", S, 2.4)) + TX(32, 82, "En pulk på dag 1", { s: 19, a: "start" }) + TX(32, 108, "mat 33 kg, brensel 4 kg", { s: 17, v: 500, a: "start" }), "Til venstre en pulk lastet med mat og brensel. Til høyre en skiløper som trekker en pulk etter seg", 620), t: "Av 64 kilo er 37 mat og brensel. Det blir borte på veien, omtrent 1,2 kilo hver dag." },
    `### Regelen om 24 timer

Før avreise ble de enige om én regel. Den står på første side i Gretes bok.`,
    { regel: "Går det 24 timer uten livstegn fra isen, ringer basen redningstjenesten på Grønland.", navn: "Basens regel" },
    `Regelen er kort, og det er meningen. Men den gjør jobben til Grete vanskeligere enn den høres ut. Sendere kan gå i stykker, og batterier kan bli tomme. Blir det stille, må hun vite om stillheten er *ventet* eller ikke. Da er det ikke nok å lese tallene fra i går. Hun må kunne bruke dem til å si noe om i morgen.

En begrunnet beregning av hva som kommer til å skje, kalles en **prognose**. Værmeldingen er en prognose. Det er ikke en spådom, for den som lager den, må vise hvordan hun kom fram til den, og den kan vise seg å være feil.

I denne boka får du loggen i samme rekkefølge som Grete. Hvert kapittel ender med at du lager en prognose, og neste kapittel forteller hvordan det gikk. Her er den første siden:`,
    { tab: [["Dag", "Gått (km)", "Til sammen (km)", "Kl. 6 (°C)"], ["1, mandag", "8", "8", "−14"], ["2, tirsdag", "11", "19", "−16"], ["3, onsdag", "13", "32", "−18"], ["4, torsdag", "15", "47", "−17"], ["5, fredag", "18", "65", "−19"]], t: "De fem første dagene. Det er 489 kilometer igjen, og maten rekker til og med dag 30." },
    { les: "Basens bok", av: "Florø, fredag 1. mai", tekst: "Alt vel. Hedda har et gnagsår på hælen, Amir klager over kaffen.\n\n65 km på fem dager. Det blir 13 om dagen. 554 delt på 13 er nesten 43 dager. De har mat til 30.\n\nEnten regner jeg feil, eller så må noen snu. Ragnhild bare ler når jeg spør. «Du regner riktig, Grete. Men du bruker feil modell.»" },
    `Ragnhild har rett. Delingen er det ikke noe galt med. For å finne ut hva som er galt, må vi se nøyere på hva tallene egentlig sier.`
  ],
  del: [
  { navn: "Fra målinger til forklaring", ferd: ["nf9-analyse"], antall: [1, 1, 2, 1, 1], inn: [
    `Den femte kvelden graver Ragnhild en grop i snøen. Én meter nede stikker hun et termometer inn i veggen. Hun gjør det fem ganger, med litt avstand: −16,4 °C, −15,9 °C, −16,2 °C, −16,6 °C og −15,9 °C.

Hvorfor måle fem ganger? Fordi to målinger nesten aldri blir helt like. Termometeret kommer litt lenger inn den ene gangen, hun venter litt kortere den andre. Slike **tilfeldige feil** går begge veier, og da hjelper det å ta **gjennomsnittet**. **Spredningen** forteller hvor mye målingene spriker, og dermed hvor sikker hun kan være.`,
    { f: F.usikkerhet({ data: [-16.4, -15.9, -16.2, -16.6, -15.9], enhet: "°C" }), t: "De fem målingene på en tallinje. Det fargede feltet viser gjennomsnittet med usikkerheten til hver side." },
    { eks: "Regn ut snøtemperaturen med usikkerhet. Bruk (største − minste) : 2.", los: ["Gjennomsnittet: $\\frac{-16,4-15,9-16,2-16,6-15,9}{5}$ $=\\frac{-81,0}{5}=-16,2$ °C.", "Den høyeste målingen er −15,9 °C, og den laveste er −16,6 °C. Forskjellen er 0,7 grader.", "Usikkerheten er $0,7:2=0,35$, som rundes opp til 0,4 grader.", "Svaret skrives **−16,2 ± 0,4 °C**. Temperaturen ligger trolig et sted mellom −16,6 °C og −15,8 °C."] },
    `### Fra tabell til graf

En tabell viser hva som skjedde hver dag. En graf viser hva som *holder på* å skje. Grete setter ett punkt for hver dag, og da ser hun det med en gang: Punktene stiger.`,
    { f: kmgraf(), t: "Kilometer per dag, med en trendlinje. Den stiger med 2,4 kilometer for hver dag som går." },
    `Den blå linja er en **trendlinje**, den rette linja som passer best med alle punktene på en gang. Den går ikke fra punkt til punkt, og den trenger ikke treffe noen av dem. Den skal ha omtrent like mange punkter over seg som under seg.

Her ser vi også hva som var galt med regnestykket til Grete. Gjennomsnittet er 13 kilometer om dagen. Men når tallene vokser hele tiden, er gjennomsnittet av de *første* dagene et dårlig mål på de neste. Fra dag 4 har de gått lenger enn 13 hver eneste dag.`,
    { eks: "Trendlinja følger formelen: km per dag = 5,8 + 2,4 · dag. Hva sier den om dag 3, og hva sier den om dag 26?", los: ["Dag 3: $5,8+2,4\\cdot 3=13,0$ km. Målingen var 13. Det passer.", "Dag 26: $5,8+2,4\\cdot 26=68,2$ km. På ski med pulk går man 3–4 kilometer i timen. Da måtte de gått i rundt 20 timer.", "Regningen er riktig begge gangene. Men å lese av *mellom* målingene er ganske trygt, mens å forlenge linja langt *utenfor* dem er å gjette med linjal."] },
    `### Punktet som ikke passer

Lørdag melder isen 17 kilometer. Trendlinja sier 20. Et slikt punkt er et **avvik**. Det er fristende å stryke det, men det skal du aldri gjøre før du vet hvorfor det er der. Er det lest av feil? Kan det måles på nytt? Skjedde det noe? Denne gangen står svaret i meldingen: «Heddas binding røk. To timer til reparasjon.» Da får punktet stå, med en merknad.

Mandag 4. mai kommer et verre avvik. Ragnhilds termometer viser −12 °C klokka 14. Amirs logger, en liten boks som måler av seg selv hver time, viser +6 °C. Den har vist det samme hele ettermiddagen, mellom 5,8 og 6,2 grader.

Målingene fra loggeren ligger tett samlet, så de er **presise**. Men de er ikke **nøyaktige**, for de ligger langt fra den riktige verdien. Boksen er svart og henger på solsiden av pulken. Sola varmer selve boksen, og den måler sin egen temperatur og ikke luftas. Det er en **systematisk feil**: Alle målingene er dratt samme vei. Den blir ikke borte om de måler tusen ganger. Den blir borte når Amir henger boksen i skyggen.`,
    { regel: "**Tilfeldig feil:** spriker til begge sider. Mål flere ganger og ta gjennomsnittet.\n\n**Systematisk feil:** drar alle målingene samme vei. Finn årsaken, eller kontroller mot et instrument du stoler på.", navn: "To slags feil" },
    `### To ting som følges ad

Grete ser på tabellen igjen og gjør en oppdagelse. Den kaldeste morgenen gikk de lengst. Den mildeste gikk de kortest. Jo kaldere, jo lenger! Skal hun ønske dem kulde?

At to ting varierer i takt, heter **samvariasjon**. Det beviser ikke at den ene er årsaken til den andre. Spør alltid om det kan finnes en tredje ting bak begge.`,
    { f: fellesaarsak("Dagene går", "Høyere opp på isen:\nkaldere", "Lettere pulk, vant kropp:\nlenger", "Boksen Dagene går har piler til to andre bokser: høyere opp på isen, kaldere, og lettere pulk og vant kropp, lenger"), t: "Kulda gjør dem ikke raskere. Begge deler henger sammen med hvor lenge de har vært på vei." },
    `Forklaringen er at hver dag bringer dem høyere opp, og der er det kaldere. Og hver dag spiser og brenner de 1,2 kilo hver, så pulkene blir lettere. Kulda og farten har en **felles årsak**.

### Påstand, belegg, begrunnelse

Et mønster er ikke en forklaring. Når du skal forklare noe med data, trenger du tre deler, og alle tre må være med.`,
    { regel: "**Påstand:** Hva mener du?\n\n**Belegg:** Hvilke målinger støtter det?\n\n**Begrunnelse:** Hvilken teori forklarer *hvorfor* det blir slik?", navn: "En forklaring i tre deler" },
    { eks: "Forklar hvorfor de går stadig lenger per dag.", navn: "Mønstersvar: en forklaring med tre deler", los: ["**Påstand:** De går lenger hver dag fordi pulken blir lettere og snøen jevnere.", "**Belegg:** Distansen økte fra 8 til 18 kilometer på fem dager. I den samme tiden ble hver pulk 5 · 1,2 = 6 kilo lettere. Loggen sier at de første kilometerne gikk mellom ishauger.", "**Begrunnelse:** Friksjonen mellom pulk og snø blir mindre når pulken veier mindre. Da må de bruke mindre kraft, og den samme energien rekker lenger.", "**Forbehold:** At kroppen venner seg til arbeidet, kan også ha betydd noe. Dataene kan ikke skille de tre årsakene fra hverandre."] },
    `### Hvor god er undersøkelsen?

De samme spørsmålene gjelder når du vurderer andres målinger. Ta den kaldeste natta på Fridtjof Nansens ferd over Grønland. 11. september 1888 la han et termometer under hodeputa. Om morgenen hadde spritsøyla krøpet *under* skalaen, som sluttet på −37 °C.`,
    { f: skala1888(), t: "Hvor kaldt var det egentlig i teltet?" },
    `Senere regnet meteorologen Henrik Mohn seg fram til at det hadde vært rundt −45 °C ute de kaldeste nettene. Han hadde målinger fra kveldene, og han brukte hvor raskt temperaturen falt til å beregne hvor langt den må ha sunket.

Det tallet er altså ikke en måling. Det er en forlenget trend, laget av en som kunne faget sitt. Det kan godt være riktig. Men det er mindre sikkert enn en avlesning, og en ærlig tekst sier «omtrent» og «beregnet».`,
    { tenk: "Grete vil skrive i boka: «Turen går bedre enn planlagt.» Hvilke tall trenger hun for å kunne skrive det?", svar: "Hun trenger planen: hvor langt de hadde regnet med å være etter fem dager. Uten noe å sammenligne med er «bedre» bare en følelse." },
    { gjor: "**Du trenger:** to like kopper, varmt vann fra springen, et termometer, en ullsokk eller et skjerf, to tallerkener til lokk, klokke og papir.\n\n1. Pakk ullstoffet rundt den ene koppen. Skriv ned hva du tror kommer til å skje.\n2. Hell like mye varmt vann i begge, og legg på lokk.\n3. Mål temperaturen i begge koppene hvert femte minutt i en halv time.\n4. Tegn begge målerekkene i samme koordinatsystem.\n\n**Se etter:** Er kurvene rette linjer? Når synker temperaturen raskest? Skriv en forklaring med påstand, belegg og begrunnelse.\n\n**Vurder:** Hva er den største feilkilden, og hvilken vei drar den?\n\n**Sikkerhet:** Bruk vann fra springen, ikke kokende. Brannskader kjøles i 20 minutter med lunkent, rennende vann.", navn: "Forsøk: Kopp med ullgenser" }
  ], oppg: [
    { grad: 1, sp: "Hva er målt eller sett, og hva er en forklaring?\n\na) Termometeret viste −19 °C klokka 6.\n\nb) Det var kaldt fordi himmelen var klar.\n\nc) Fredag gikk de 18 km.\n\nd) De gikk lenger fordi pulkene var blitt lettere.", svar: "a og c er observasjoner. b og d er forklaringer. De kan være riktige, men de må ha belegg." },
    { grad: 2, sp: "Hedda måler hvilepulsen sin fem morgener på rad: 58, 61, 57, 60 og 59 slag i minuttet. Skriv pulsen med usikkerhet.", svar: "Gjennomsnittet er 295 : 5 = 59. Usikkerheten er (61 − 57) : 2 = 2. Pulsen er 59 ± 2 slag i minuttet." },
    { grad: 3, sp: "I en by selges det flest paraplyer de ukene det er flest kollisjoner. Forklar sammenhengen, og tegn den med piler.", svar: "Regn er en felles årsak: Regnvær fører til paraplysalg, og regnvær fører til glatte veier og dårlig sikt, som gir kollisjoner. Det går altså to piler fra «regn», og ingen pil mellom paraplyer og kollisjoner." },
    { grad: 4, sp: "En elev skriver: «Jeg målte temperaturen i skolegården én gang klokka 12, og det var 14 °C. Dermed er skolegården varmere enn før.» Skriv en tilbakemelding der du peker på to svakheter og foreslår hvordan undersøkelsen kan bli bedre.", svar: "For eksempel: Én måling sier ingenting om spredningen, så det trengs flere målinger, gjerne samme klokkeslett over mange dager. Det mangler også noe å sammenligne med. «Varmere enn før» krever målinger fra tidligere år, gjort på samme sted og samme måte. Termometeret må henge i skyggen." },
    { grad: 5, sp: "Grete har åtte dager med tall. Hun vil vite om de går kortere på dager med motvind. Hvilke data trenger hun, og hvilke andre forhold må hun ta hensyn til når hun sammenligner? Forklar hvorfor det er vanskelig å få et sikkert svar.", svar: "Hun trenger vindretning og vindstyrke for hver dag. Hun må ta hensyn til at de uansett går lenger for hver dag, så hun bør sammenligne med trendlinja og ikke bare med gjennomsnittet. Hun må også vite om føre, stigning, uhell og hvor mange timer de gikk. Det er vanskelig fordi mange ting endrer seg samtidig, og åtte dager er lite. Hun kan ikke gjenta dagene med alt likt unntatt vinden." },
    { grad: 5, sp: "Lag en påstand om noe du kan undersøke hjemme, for eksempel søvn, skjermtid eller hvor lang tid du bruker til skolen. Skriv hvilket belegg du må samle, hvilken begrunnelse du tror på, og hva som ville fått deg til å endre mening.", svar: "Svaret er godt når påstanden kan måles, når belegget er mange nok målinger til å se spredningen, når begrunnelsen forklarer hvorfor, og når du har skrevet ned et resultat som ville vist at du tok feil." }
  ] },

  { navn: "Modeller som ser framover", ferd: ["nf9-modeller"], antall: [1, 1, 2, 1, 0], inn: [
    `«Du bruker feil modell», sa Ragnhild. Hva mente hun?

En **modell** er en forenklet utgave av virkeligheten. Den kan være en ting, en tegning, en formel eller et program. Felles for alle modeller er at noe er tatt bort med vilje. Et kart viser ikke hver stein. Det er ikke en mangel, det er det som gjør kartet nyttig.

Kartet på kjøkkenbordet er altså en modell. Det er tegningen av isen under også, og den lyver på en interessant måte.`,
    { f: profil(), t: "To modeller av den samme isen. I den øverste er høyden strukket 70 ganger." },
    `På den øverste tegningen ser isen ut som et fjell. Den er god til å vise *hvor* det går oppover, og hvor det høyeste punktet ligger. Men får du inntrykk av at turen er en klatretur, har modellen lurt deg. I virkeligheten stiger isen i snitt bare rundt fem meter for hver kilometer de går. Den nederste streken er riktig, og nesten ubrukelig til å planlegge med.

Ingen av dem er «den ekte». Vi spør heller hva en modell er god til.`,
    { regel: "- **Styrken:** Hva viser modellen godt?\n- **Begrensningen:** Hva utelater den, eller viser den feil?\n- **Gyldighetsområdet:** Når kan den brukes, og når slutter den å stemme?", navn: "Tre spørsmål til en modell" },
    `### Tre modeller, tre svar

En modell kan også **forutsi**. Hvor mange dager bruker de på 554 kilometer? Her er tre modeller som alle bygger på de samme fem målingene:

- **Modell A:** De går 13 kilometer hver dag, som er gjennomsnittet til nå.
- **Modell B:** De følger trendlinja og går 2,4 kilometer lenger for hver dag.
- **Modell C:** De går én kilometer lenger for hver dag til de når 27. Så holder de den farten resten av veien.`,
    { f: tremodeller(), t: "De oransje punktene er målingene. Alle tre modellene er på 65 kilometer etter fem dager, akkurat som dem. Likevel er svarene dag 43, dag 19 og dag 25." },
    `Se godt på figuren, for den viser noe viktig. **At en modell passer med det som har skjedd, er ikke nok til å stole på den.** Etter fem dager er alle tre like riktige.

Forskjellen ligger i hva vi vet om virkeligheten. Modell A later som om ingenting forandrer seg. Modell B later som om forandringen aldri tar slutt, og da må de på slutten av turen gå mer enn 50 kilometer om dagen. Modell C bygger på noe Ragnhild har erfart på seks tidligere turer: Farten øker mens pulken blir lettere og kroppen venner seg til arbeidet, men et døgn har bare så mange timer man orker å gå.

Modell A og B kan være gode for noen få dager om gangen. Sier vi at trendlinja gjelder én uke fram, er den et brukbart verktøy. Den uken er **gyldighetsområdet** dens.`,
    { eks: "Brenselet følger en enkel modell: De startet med 16 liter og bruker 0,55 liter om dagen. Lag en formel, finn ut hvor mye som er igjen etter dag 20, og si når modellen slutter å gjelde.", los: ["Etter d dager er det igjen $b=16-0,55\\cdot d$ liter.", "Dag 20: $16-0,55\\cdot 20=16-11=5$ liter.", "Tanken er tom når $0,55\\cdot d=16$, altså $d=16:0,55\\approx 29$ dager.", "Etter dag 29 gir formelen negative tall, og det finnes ikke negativt brensel. Modellen gjelder altså bare fra dag 0 til dag 29. Den forutsetter også at forbruket er likt hver dag, og at ingenting blir sølt."] },
    `### Moskusene i Kangerlussuaq

Nær stedet der turen startet, går det moskus. De kom ikke dit selv. I 1962 og 1965 ble 27 unge dyr fanget på Nordøst-Grønland og sluppet fri her i vest, der det var mat i massevis og ingen fiender.

Et slikt problem passer for en modell. Si at bestanden **dobler seg hvert fjerde år**. Da blir 27 til 54, til 108, til 216 … I 1990 sier modellen omtrent 2050 dyr. Det året telte forskere fra fly og anslo bestanden til 2600.`,
    { f: moskusgraf(), t: "Oransje punkter er forskernes tall. Etter 1990 slutter modellen å passe." },
    `Etter 25 år er altså modellen fortsatt ganske god. Seks år senere bommer den grovt. Den sier nær 6000, men tallet hadde stanset på rundt 3000. Hvorfor?

Fordi noe kom til som ikke var med i modellen. I 1988 åpnet det for jakt, og etter hvert ble det felt omtrent like mange dyr som det ble født. Uten jakt ville noe annet ha satt en grense før eller siden. Et område har mat og plass til et visst antall dyr, og det antallet kalles **bæreevnen**. En dobling kan aldri fortsette for alltid.

I 2018 telte forskerne på nytt og kom til rundt 20 000 dyr. Modellen vår sier over 260 000. Men heller ikke «det stanser på 3000» holdt i lengden. Bestanden hadde vokst videre, bare mye langsommere enn før.`,
    { feil: "«Modellen bommet i 1996, så den var feil.»", rett: "Modellen var god i 25 år. Så gikk den ut av gyldighetsområdet sitt. Feilen gjør den som bruker den videre uten å sjekke." },
    `### Når modellen må byttes

Når målingene ikke lenger passer, må modellen endres. Slik er det med de store modellene i vitenskapen også. Atommodellen er byttet ut flere ganger, og hver gang fordi et forsøk viste noe den gamle ikke kunne forklare.`,
    { f: F.bilde("modeller", { navn: true, anim: false }), t: "Atomet, slik forskerne har tegnet det i ulike tider." },
    `Likevel bruker vi fortsatt skallmodellen, som er over hundre år gammel. Den er for enkel til å forklare alt, men den er god nok til mesteparten av kjemien i neste kapittel. Det er et godt valg, så lenge vi vet at det er et valg.`,
    { gjor: "**Du trenger:** en skjærefjøl, tykk sirup eller honning, en skje, linjal, klokke og noen bøker.\n\n1. Legg fjøla flatt, og ha to spiseskjeer sirup i den ene enden. Strø en stripe kanel eller pepper tvers over sirupen.\n2. Løft enden så fjøla heller. Støtt den med én bok.\n3. Mål hvor langt fronten har kommet hvert tiende sekund i to minutter.\n4. Tegn en graf. Bruk den til å forutsi hvor fronten er etter tre minutter, og sjekk.\n5. Se på krydderstripa. Hvilken form fikk den?\n\n**Tenk etter:** Dette er en modell av en isbre, som også siger under sin egen vekt, og raskest på midten. Hva er modellen god til? Nevn tre ting en bre gjør som sirupen ikke viser.", navn: "Forsøk: En isbre på kjøkkenbenken" }
  ], oppg: [
    { grad: 1, sp: "Skriv én ting hver av modellene viser godt, og én ting den ikke viser: en globus, et rutekart for buss, en plastfigur av et skjelett.", svar: "For eksempel: Globusen viser form og plassering av land, men ikke gater. Rutekartet viser hvilken rekkefølge stoppene har, men ikke riktige avstander. Skjelettet viser knoklene, men ikke muskler, og ikke hvordan knokler vokser." },
    { grad: 2, sp: "Et badekar har 150 liter vann og tømmes med 12 liter i minuttet. Lag en formel for hvor mye som er igjen etter t minutter. Hvor mye er det igjen etter 9 minutter, og når slutter modellen å gjelde?", svar: "V = 150 − 12 · t. Etter 9 minutter: 150 − 108 = 42 liter. Modellen slutter å gjelde når karet er tomt, etter 150 : 12 = 12,5 minutter. (I virkeligheten renner det litt saktere mot slutten.)" },
    { grad: 3, sp: "Bruk modell C til å fylle ut: Hvor langt går de på dag 6, 7 og 8, og hvor mange kilometer er de kommet til sammen etter dag 8? Sammenlign med kartet i begynnelsen av kapitlet: Har de passert DYE-2, som ligger 182 kilometer fra start?", svar: "Dag 5 var 18 km. Modellen gir 19, 20 og 21 km på dag 6, 7 og 8. Til sammen: 65 + 60 = 125 km. De har ikke passert DYE-2, det er 57 km igjen." },
    { grad: 4, sp: "En elev mener at tegningen av isen med strukket høyde er «juks» og burde vært forbudt. Skriv et svar der du forklarer når den strukne tegningen er best, når den riktige er best, og hva som må stå under en slik figur.", svar: "For eksempel: Den strukne er best når leseren skal se formen, hvor det går opp og ned, og hvor stedene ligger. Den riktige er best når leseren skal forstå hvor tynn og flat isen er. Under figuren må det stå at høyden er strukket, og helst hvor mange ganger." },
    { grad: 5, sp: "Moskusmodellen sier dobling hvert fjerde år fra 27 dyr i 1965. Foreslå en bedre modell som også passer etter 1988. Beskriv den med ord eller en regel, og forklar hvilke tall du måtte ha skaffet for å bruke den i dag.", svar: "For eksempel: Neste års bestand er årets bestand pluss kalver, minus dyr som dør, og minus dyr som blir skutt. Da trenger du tall på hvor mange som blir født, hvor mange som dør av andre grunner, hvor mange som skytes, og nye tellinger å kontrollere modellen mot. En enklere modell er: Bestanden dobler seg hvert fjerde år til den når 3000, og holder seg der. Den passer i 1996, men tellingen i 2018 viser at også den må byttes." },
    { grad: 5, sp: "«En modell med flere detaljer er alltid bedre enn en med få.» Drøft påstanden. Bruk minst ett eksempel fra dette kapitlet.", svar: "Flere detaljer kan gi et riktigere bilde, slik moskusmodellen blir bedre når jakta er med. Men hver detalj krever data, og er dataene usikre, blir modellen ikke bedre. En modell med mye i blir også vanskeligere å forstå og kontrollere. Skallmodellen er enkel og likevel god nok til mye. Det beste er en modell som er så enkel som mulig, men tar med det som betyr mest for spørsmålet." }
  ] },

  { navn: "Programmer som prøver framtida", ferd: ["nf9-programmering"], antall: [1, 1, 2, 1, 1], inn: [
    `Før Amir reiste, satte han en bærbar datamaskin på kjøkkenbordet til Grete. Den inneholder fire små programmer. «De gjør ingenting du ikke kan gjøre selv», sa han. «De bare blir aldri lei.»

Det er en god beskrivelse. Forskere programmerer for å **samle data**, for å **regne på dem** og for å **simulere**, altså etterligne, det som er for stort, for farlig eller for tregt å prøve på ordentlig.

### Program 1: gjennomsnittet

Programmene er skrevet i Python. En **liste** holder på flere tall, og løkka «for» går gjennom dem ett for ett. Python bruker punktum der vi bruker komma.`,
    { f: F.kode(["temp = [-16.4, -15.9, -16.2, -16.6, -15.9]", "total = 0", "for t in temp:", "    total = total + t", "snitt = total / len(temp)", "print(snitt)"], { ut: ["-16.2"] }), t: "Fem målinger inn, ett gjennomsnitt ut. len(temp) er antall tall i lista." },
    `Grete kontrollerte svaret på papir. Det er en god vane. Et program gjør nøyaktig det som står i koden, også når det som står der, er feil. Prøv alltid først med tall du kan regne ut selv.

### Program 2: turen på datamaskinen

Modell C kan skrives som et program. Løkka «while» går om og om igjen *så lenge* det er noe igjen å gå.`,
    { f: F.kode(["igjen = 489", "fart = 18", "dag = 5", "while igjen > 0:", "    dag = dag + 1", "    if fart < 27:", "        fart = fart + 1", "    igjen = igjen - fart", "print(dag)"], { ut: ["25"] }), t: "Programmet starter etter dag 5 og går én dag for hver runde i løkka." },
    { eks: "Følg de to første rundene i program 2 for hånd. Hva er verdiene etterpå?", los: ["Før løkka: igjen er 489, fart er 18, dag er 5.", "Runde 1: dag blir 6. Farten er mindre enn 27, så den blir 19. Igjen blir $489-19=470$.", "Runde 2: dag blir 7. Farten blir 20. Igjen blir $470-20=450$.", "Slik fortsetter det til igjen ikke lenger er større enn 0. Da er dag 25, og den verdien blir skrevet ut."] },
    `### Program 3: storm

Modell C har en svakhet som alle som har vært på isen, ser med en gang. Det finnes ingen dårlige dager i den. I april og mai må ekspedisjoner ofte ligge i ro fordi det blåser for hardt til å gå.

Ingen vet *når* stormen kommer. Men Ragnhild har erfart at det skjer omtrent hver tiende dag. Da kan vi la programmet trekke lodd. randint(1, 10) gir et tilfeldig tall fra 1 til 10, som å kaste en terning med ti sider. Blir tallet 1, er det storm, og de går ingen steder.`,
    { f: F.kode(["from random import randint", "igjen = 489", "fart = 18", "dag = 5", "while igjen > 0:", "    dag = dag + 1", "    if randint(1, 10) > 1:", "        if fart < 27:", "            fart = fart + 1", "        igjen = igjen - fart", "print(dag)"], { ut: ["28"] }), t: "Bare hvis tallet er større enn 1, går de videre den dagen." },
    `Kjør programmet en gang til, og svaret kan bli 27. Så 25, så 30. Hvilket svar er det riktige? Ingen av dem alene. Hvert svar er *én mulig* tur.

Derfor kjører vi simuleringen mange ganger og ser på alle svarene under ett. Med en løkke utenpå, «for tur in range(1000):», gikk Gretes datamaskin tusen turer over Grønland på under et sekund.`,
    { f: soylediagram([["25", 110], ["26", 261], ["27", 239], ["28", 202], ["29", 88], ["30", 65], ["31", 29], ["32", 5], ["33", 1]], { xn: "dag de er framme", yn: "antall turer av 1000", alt: "Søylediagram over 1000 simulerte turer. Flest kommer fram på dag 26 og 27, noen på dag 25 og noen få så sent som dag 33" }), t: "Tusen simulerte turer. 900 av dem er framme mellom dag 25 og dag 29." },
    `Nå har Grete noe som er mye bedre enn ett tall. Hun kan si: *Trolig rundt dag 27. Ni av ti ganger mellom dag 25 og dag 29. Og i 35 av 1000 turer varer det lenger enn maten.*

Slik lages værmeldingen også. Meteorologene kjører den samme modellen mange ganger med litt ulik start. Er alle kjøringene enige, er varselet sikkert. Spriker de, får du se det som «usikkert».`,
    { feil: "«Datamaskinen har regnet det ut, så det må stemme.»", rett: "Datamaskinen regner riktig på det du har fortalt den. Er sjansen for storm egentlig 2 av 10, blir alle de tusen turene feil på samme måte." },
    `### Program 4: vakta

Det siste programmet passer på regelen om 24 timer. Det spør hvor lenge det er siden sist, og velger hva som skal skje. Bare den første grenen som er sann, blir utført.`,
    { f: F.kode(["import time", "while True:", "    t = timer_siden_sist()", "    if t >= 24:", "        print(\"RING NÅ\")", "    elif t >= 12:", "        print(\"Varsle at det kan bli alvor\")", "    else:", "        print(\"Alt er som det skal\")", "    time.sleep(3600)"]), t: "timer_siden_sist() står for det mottakeren kan fortelle. time.sleep(3600) betyr vent i 3600 sekunder, altså en time." },
    `Å la en maskin måle med faste mellomrom og ta vare på tallene heter **datalogging**. Amirs svarte boks på pulken gjør det samme med temperaturen. Løkka «while True» går for alltid, og det er det en vakt skal gjøre.`,
    { gjor: "**Du trenger:** en terning, papir og blyant. Gjerne en datamaskin med Python eller et blokkprogram.\n\n1. De har 489 km igjen. Hvert kast er én dag. En ener betyr storm, 0 km. Alt annet betyr 25 km.\n2. Kast til de er framme. Hvor mange dager tok det?\n3. Gjør det fem ganger. Skriv opp svarene, og finn gjennomsnitt og spredning.\n4. Slå sammen svarene med resten av klassen, og tegn et søylediagram.\n5. Skriv det samme som et program, og la det gå tusen turer.\n\n**Tenk etter:** Hvor stor er sjansen for storm i denne utgaven? Hva skjer med svarene hvis den blir halvert?", navn: "Forsøk: Tusen turer med en terning" }
  ], oppg: [
    { grad: 1, sp: "Hva skriver programmet ut?", f: F.kode(["km = [8, 11, 13]", "total = 0", "for k in km:", "    total = total + k", "print(total)"]), svar: "32. Løkka legger sammen 8, 11 og 13." },
    { grad: 2, sp: "Hvor mange ganger går løkka, og hva skrives ut?", f: F.kode(["brensel = 16", "dag = 0", "while brensel > 14:", "    brensel = brensel - 0.5", "    dag = dag + 1", "print(dag)"]), svar: "Fire ganger: 15,5, 15,0, 14,5 og 14,0. Da er brensel ikke lenger større enn 14. Programmet skriver ut 4." },
    { grad: 3, sp: "Programmet skal gi gjennomsnittet av fire tall, men det gir feil svar. Finn feilen, forklar hva som skjer, og rett den.", f: F.kode(["tall = [20, 22, 21, 25]", "for t in tall:", "    total = 0", "    total = total + t", "print(total / len(tall))"]), svar: "total = 0 står inne i løkka, så summen blir nullstilt for hvert tall. Til slutt er total bare 25, og programmet skriver ut 6.25. Flytt total = 0 opp over løkka. Da blir summen 88 og svaret 22.0." },
    { grad: 4, sp: "Et drivhus skal ha mellom 18 og 26 grader. Skriv et program med if, elif og else som leser temperaturen og skriver «Åpne luka», «Slå på varmen» eller «Alt i orden». Forklar hvordan du ville testet det uten å vente på riktig vær.", svar: "For eksempel:\n\nt = les_temperatur()\n\nif t > 26: print(\"Åpne luka\")\n\nelif t < 18: print(\"Slå på varmen\")\n\nelse: print(\"Alt i orden\")\n\nTest det ved å bytte ut den første linja med t = 30, t = 10 og t = 22, og også grensene 18 og 26. Da vet du hva svaret skal bli." },
    { grad: 5, sp: "Endre program 3 slik at det er dobbelt så stor sjanse for storm. Hvilken linje må endres, og hvordan? Hva tror du skjer med søylediagrammet? Begrunn.", svar: "Linja med randint endres til if randint(1, 10) > 2. Da gir både 1 og 2 storm, altså 2 av 10. Søylene flytter seg mot høyre, fordi turene i snitt tar flere dager. De blir også spredt mer ut, fordi antallet stormdager kan variere mer." },
    { grad: 5, sp: "Datoen for når isen går på et vann, kan simuleres. Beskriv et program med ord: Hva er startverdien, hva endrer seg for hver runde, hva er tilfeldig, og når stanser løkka? Nevn også én ting programmet ditt ikke tar hensyn til.", svar: "For eksempel: Startverdien er istykkelsen 1. april, som 50 cm. Hver runde er én dag. Dagens temperatur trekkes tilfeldig rundt det som er vanlig for datoen, og isen smelter litt mer jo varmere det er. Løkka stanser når tykkelsen er 0, og programmet skriver ut dagen. Det kan mangle vind, regn, snø på isen eller vann som renner inn fra elver." }
  ] },

  { navn: "Test deg selv", km: "KM13855 KM13856 KM13860", inn: [
    `I de andre delene vet du hva oppgavene handler om. Her er de blandet, og du må selv finne ut om det gjelder målinger, modeller eller kode. Ofte er det alle tre.

Til slutt i hvert kapittel lager du en prognose. Den skal være så tydelig at det går an å se om den slo til. «Det går nok bra» er ingen prognose.`,
    { regel: "1. **Data:** Hvilke tall bygger du på?\n2. **Modell:** Hva regner du med kommer til å skje, og hvorfor?\n3. **Svar:** Gi et tall *og* et intervall. Hvor sikker er du?\n4. **Forbehold:** Hva kan få den til å bomme?", navn: "En prognose i fire ledd" },
    { les: "Basens bok", av: "Florø, mandag 4. mai", tekst: "Lørdag 17 km, søndag 20, mandag 21. Til sammen 123.\n\nRagnhild spør når jeg tror de er ved DYE-2. Hun har veddet en kopp kaffe med Amir. Jeg får ikke vite hvem som har sagt hva.\n\nJeg har 182 minus 123, det er 59 kilometer igjen. Og så har jeg fire programmer og en blyant." },
    { eks: "Lag en prognose for når de er framme ved DYE-2.", navn: "Mønstersvar: en kort prognose", los: ["**Data:** Etter dag 8 er det 59 km igjen. De siste tre dagene gikk de 17, 20 og 21 km.", "**Modell:** Farten øker fortsatt, men sakte. Jeg regner med 22, 23 og 24 km de neste dagene.", "**Svar:** Etter dag 9 er det igjen 37 km, og etter dag 10 er det igjen 14 km. De er framme på dag 11, torsdag 7. mai, trolig midt på dagen.", "**Forbehold:** Én dag med storm flytter det til fredag. De kan ikke komme fram før dag 11, for da måtte de gått 30 km begge de neste dagene. Jeg er ganske sikker på dag 11, og nesten helt sikker på dag 11, 12 eller 13."] },
    { f: kmgraf({ til: 9, topp: 28, n: 8, slutt: 8.6, h: 300, alt: "Åtte punkter for dag 1 til 8: 8, 11, 13, 15, 18, 17, 20 og 21 kilometer. Trendlinja fra de fem første dagene ligger over de tre siste punktene" }), t: "Trendlinja er den samme som før, laget av de fem første dagene. De tre siste punktene er nye." },
    `Se på figuren. Trendlinja er tegnet av de fem første punktene, og nå kan vi se hvordan det gikk med den. Alle de tre nye dagene ligger *under* linja. Farten øker fortsatt, men ikke så raskt som linja ville. Det var derfor prognosen brukte 22, 23 og 24 og ikke tallene fra trendlinja.

Slik arbeider alle som lager prognoser. De ser hvor de bommet, og retter modellen før neste gang. En prognose som slår feil, er ikke bortkastet, så lenge noen har skrevet den ned og går tilbake og ser på den. Meteorologene gjør det hver eneste dag: De sammenligner gårsdagens varsel med det været faktisk ble, og stiller på modellen. Derfor blir varslene stadig bedre. Et varsel for seks dager fram er i dag omtrent like godt som et varsel for fem dager var for ti år siden.

Legg også merke til det siste punktet i mønstersvaret. En god prognose sier også hva som *ikke* kan skje. Og den sier «ganske sikker» om noe og «nesten helt sikker» om noe annet, fordi det er forskjell på dem.

### Prognose 1: Når er de framme?

Nå er det din tur. Bruk alt du vet etter dag 8: 123 kilometer er gått, 431 er igjen, og maten rekker til og med dag 30. Når er de framme på østkysten? Skriv svaret med intervall og forbehold. Legg så lappen inn i boka, for den er det første du skal ta fram når du kommer til siste kapittel.`
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på en spådom og en prognose?", svar: "En prognose bygger på data og en modell som andre kan kontrollere, og den sier hvor sikker den er. En spådom gir ingen begrunnelse." },
    { grad: 2, sp: "Fire elever måler det samme tauet: 12,4 m, 12,7 m, 12,5 m og 14,6 m. Hva ville du gjort med den siste målingen før du regnet ut gjennomsnittet?", svar: "14,6 er et avvik. Først undersøke det: Er det lest av feil, for eksempel 12,6? Kan eleven måle på nytt? Finner du en feil, retter du den eller tar målingen ut og skriver hvorfor. Du skal ikke bare stryke den." },
    { grad: 3, sp: "Hva er galt med programmet? Hva skjer når du kjører det?", f: F.kode(["hoyde = 20", "time = 0", "while hoyde > 0:", "    time = time + 1", "print(time)"]), svar: "Høyden endrer seg aldri inne i løkka, så vilkåret er alltid sant. Løkka går i det uendelige, og print blir aldri nådd. Det mangler en linje som gjør høyden mindre, for eksempel hoyde = hoyde - 2.5." },
    { grad: 3, sp: "Trendlinja sa 20,2 km for dag 6, 22,6 for dag 7 og 25,0 for dag 8. De gikk 17, 20 og 21. Hvor mye bommet linja hver dag? Beskriv mønsteret, og forklar hva det betyr for modell B.", svar: "Den bommet med 3,2 km, 2,6 km og 4,0 km, og alle tre ganger var den for høy. Hadde feilene vært tilfeldige, ville noen vært for høye og andre for lave. Alle på samme side tyder på at farten øker saktere enn før. Modell B er på vei ut av gyldighetsområdet." },
    { grad: 4, sp: "Skriv prognose 1 med alle fire ledd: Når er de framme på østkysten?", svar: "For eksempel: Data: 431 km igjen etter dag 8, og de går 21 km om dagen nå. Modell: Farten øker med 1 km per dag til 27 og holder seg der. Svar: Uten storm tar det 17 dager til, og de er framme på dag 25. Med én til fire dager storm blir det dag 26 til 29. Forbehold: Mer enn fem dager storm, sykdom eller ødelagt utstyr kan gjøre at maten ikke rekker." },
    { grad: 5, sp: "Grete må bestemme når hun skal bli urolig. Et program sier at 35 av 1000 turer varer lenger enn 30 dager. Er det en liten eller en stor sjanse? Drøft, og foreslå hva laget bør gjøre med maten allerede nå.", svar: "3,5 prosent er en liten sjanse for noe som er svært alvorlig. Risiko handler om både sannsynlighet og konsekvens. Et billig tiltak nå er å spare en liten del av maten hver dag, for eksempel 5 prosent, slik at den rekker i 31–32 dager. Det koster lite tidlig, men er umulig å rette på sent." },
    { grad: 5, sp: "Finn en prognose i en avis eller på nettet, om vær, folketall, strømpris eller sport. Vurder den: Hvilke data bygger den på? Sies det noe om usikkerhet? Hva kunne fått den til å bomme?", svar: "Svaret er godt når du skiller mellom data og modell, sier om det er oppgitt et intervall eller bare ett tall, og peker på noe konkret modellen ikke kan ha tatt med." }
  ] }
  ],
  sam: ["Gjennomsnittet jevner ut tilfeldige feil. Spredningen viser hvor sikkert resultatet er. Systematiske feil drar alle målinger samme vei.", "En trendlinje passer best med alle punktene. Mellom punktene er den ganske trygg, langt utenfor er den usikker.", "Samvariasjon er ikke årsak. Let etter en felles årsak.", "En forklaring har påstand, belegg og begrunnelse.", "En modell er forenklet med vilje. Si hva som er styrken, begrensningen og gyldighetsområdet.", "Et program gjør nøyaktig det som står i koden. Test det med tall du kan regne ut selv.", "Er noe tilfeldig, kjøres simuleringen mange ganger. Se på gjennomsnitt og spredning.", "En prognose har data, modell, svar med intervall og forbehold."]
}
]);
}
