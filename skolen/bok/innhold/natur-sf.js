/* Naturfag SF (VG1 studieforberedende): «Radiostille». Den røde tråden er et år på forskningsstasjonen i Ny-Ålesund, juni 2025 til juni 2026.
   Ekte: stedet, historien, reglene om radiostille, instrumentene, solhøydene og alle forskningsresultater. Funnet på (og sagt i «Slik bruker du boka»): Eirin, Tormod, Noor, Hanna og Kasper, støyen på 2,45 GHz, loggen og tallene i den.
   Hvert kapittel begynner med et stykke av LOGGEN og ender med lista over mistenkte. Svaret kommer sist i kapittel 7. Det skal ikke røpes på forsiden, i ordlista, i kapittelnavnene eller i figurene før det.
   Støyen, regnet ut med skript (solhøyden bestemmer hvor ofte den kommer: over 20° 6 i timen, 5–20° 3, under 5° 1):
   ti 27.5.2025 første rop (funnet etterpå) | 16.–28.6 fast retning 138° fra observatoriet | fr 13.6 kl 12 til lø 14.6 kl 12 mikrobølgeovnen ute | 7.7–3.8 høyst 400 m i timen | ti 19.8 5,9 km mellom to rop med 10 min imellom (minst 35 km/t)
   to 11.9.2025 kl 14.20 siste rop (10 282 i alt) | 24.10–17.2 mørketid | midnattssol fra 16.4.2026 | to 28.5.2026 kl 16.50 tilbake | lø 30.5 løst | fr 19.6.2026 kl 13.07 ett svar (12 735 rop til da)
   Kilder: Kings Bay, nyalesundresearch.no, Kartverket, Nkom, NILU/Miljødirektoratet (MOSJ), Norsk Polarinstitutt, DSA, FHI, Helsedirektoratet, Planck 2018, Lovdata, Petroff m.fl. 2015, Winters 2024 (Groningen).
   Kystlinjen på kartet er forenklet etter Norsk Polarinstitutts karttjeneste (geodata.npolar.no), 37,5 m per enhet. Tegnesakene deles gjennom BOKER["natur-sf"].v. Ett kapittel per fil. */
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
const fellesaarsak = (topp, a, b, alt) => fig(620, 214, R(190, 4, 240, 56, "#dbe8f5", 8, 2) + TX(310, 39, topp, { s: 19 }) + pil(240, 62, 150, 132, S, 3) + pil(380, 62, 470, 132, S, 3) + R(10, 136, 270, 70, "#fdf0c8", 8, 2) + TX(145, a.includes("\n") ? 164 : 177, a, { s: 18 }) + R(340, 136, 270, 70, "#fdf0c8", 8, 2) + TX(475, b.includes("\n") ? 164 : 177, b, { s: 18 }), alt, 560);
const soylediagram = (l, o) => { const b = o.b || 560, h = o.h || 270, m = Math.max(...l.map(x => x[1])), B = (b - 60) / l.length, Y = v => h - 50 - v / m * (h - 96); return fig(b, h, l.map(([n, v, f], i) => R(44 + i * B + 3, Y(v), B - 6, h - 50 - Y(v), f || "#7fa9d4", 2, 1.6) + TX(44 + i * B + B / 2, h - 28, n, { s: 16, v: 500 }) + (v > 0 ? TX(44 + i * B + B / 2, Y(v) - 7, tall(v), { s: 15.5, v: 500 }) : "")).join("") + strek(`M44 ${h - 50}H${b - 10}`, S, 2.2) + TX(b - 10, h - 5, o.xn, { s: 16, a: "end" }) + TX(4, 17, o.yn, { s: 16, a: "start" }), o.alt, o.maks || b); };
const blande = (a, b, t) => "#" + [0, 2, 4].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const aar = v => String(v);
const risikotavle = ting => { const k = [["#d9ead2", "#d9ead2", "#fbe7a8"], ["#d9ead2", "#fbe7a8", "#f3b9a6"], ["#fbe7a8", "#f3b9a6", "#e98f7c"]], n = ["lite", "litt", "svært"]; return fig(640, 318, [0, 1, 2].map(s => TX(100, 74 + (2 - s) * 84, n[s] + "\nsannsynlig", { s: 17, a: "end" }) + [0, 1, 2].map(a => R(112 + a * 176, 28 + (2 - s) * 84, 172, 80, k[s][a], 5, 1.6)).join("")).join("") + [0, 1, 2].map(a => TX(198 + a * 176, 302, n[a] + " alvorlig", { s: 17 })).join("") + ting.map(([s, a, t]) => TX(198 + a * 176, 28 + (2 - s) * 84 + 46 - (t.split("\n").length - 1) * 10, t, { s: 17, f: "#22272e" })).join(""), "Tabell med sannsynlighet oppover og alvor mot høyre. " + ting.map(([s, a, t]) => `${t.replace(/\n/g, " ")}: ${n[s]} sannsynlig og ${n[a]} alvorlig`).join(". "), 620); };
const LAND = "M237 1L240 1L240 2L241 1L243 2L244 1L252 1L257 2L265 1L267 2L267 5L268 6L269 9L271 9L272 11L281 12L289 12L292 9L301 5L304 1L357 1L364 19L369 25L369 29L370 30L373 29L373 31L366 33L366 39L364 42L361 50L360 57L362 59L355 68L356 70L353 72L348 71L347 73L343 71L342 69L332 70L322 75L316 82L315 85L313 85L309 88L310 91L306 90L300 94L300 97L301 99L299 99L299 97L297 96L293 96L291 97L288 101L285 100L284 102L281 102L277 107L273 107L273 105L270 105L268 108L267 107L264 108L266 107L265 104L268 99L266 97L262 96L261 97L259 97L258 102L256 102L257 101L255 102L253 98L250 99L248 96L245 96L244 94L243 87L244 84L240 83L240 78L238 77L239 74L239 70L237 65L234 63L233 64L234 62L232 62L233 56L228 56L231 52L229 49L227 50L228 48L227 48L226 45L227 41L226 39L223 38L225 34L223 33L222 31L224 27L225 27L225 25L227 23L227 21L225 21L225 18L229 19L234 14L235 8L234 7L232 8L232 5L234 2L236 1L237 2ZM451 1L641 1L641 428L122 428L120 426L107 428L105 425L102 425L92 419L81 418L79 420L73 417L68 418L65 415L61 415L59 413L54 412L53 408L51 407L51 405L45 399L38 395L25 391L15 375L9 372L1 370L1 68L25 78L44 82L65 91L92 109L113 129L118 132L126 135L138 136L146 139L164 141L164 144L161 149L157 163L157 173L156 168L154 168L155 169L155 173L157 175L156 179L156 186L165 191L169 195L174 196L174 199L178 202L181 201L182 199L179 199L179 194L183 191L192 197L196 197L197 195L197 200L204 204L202 206L202 214L203 217L206 221L211 223L218 234L237 235L239 237L241 236L253 241L271 238L275 249L283 250L284 252L285 251L292 251L294 259L299 263L307 265L311 273L325 274L328 278L338 280L338 291L340 296L341 297L350 297L356 299L359 304L358 313L361 317L375 319L381 318L388 314L397 313L401 312L415 314L419 317L429 315L428 321L429 325L429 333L433 339L447 352L456 352L458 353L461 360L471 369L480 375L482 378L486 379L487 382L486 383L482 381L486 386L487 386L491 383L487 381L492 382L498 379L503 380L503 389L506 390L506 391L504 390L503 394L504 396L506 396L506 397L507 393L508 396L508 394L511 391L512 385L514 383L514 377L517 372L521 369L521 365L523 357L522 350L524 348L525 341L528 341L530 338L530 325L533 318L532 312L525 311L525 302L526 301L532 302L537 299L538 296L540 294L556 291L563 289L577 280L580 280L586 274L593 272L595 269L595 265L599 261L601 258L601 254L595 249L591 249L589 246L590 240L585 239L583 235L578 236L578 228L573 227L566 224L564 222L558 219L557 219L553 223L549 230L549 236L551 239L548 243L547 263L545 266L541 261L537 264L534 264L530 267L526 262L524 262L522 265L519 266L514 263L504 253L493 250L493 243L494 236L491 232L492 227L491 225L492 219L490 216L483 201L484 189L482 182L483 172L481 159L484 155L484 153L482 151L482 146L483 144L483 137L485 135L486 129L485 123L490 113L495 110L497 106L501 102L501 97L500 97L499 89L499 87L504 87L503 83L507 82L510 85L513 85L513 87L523 89L525 93L530 94L533 99L539 101L542 95L549 93L549 92L548 92L549 90L558 88L570 80L574 80L574 78L575 80L577 75L576 73L572 71L568 65L563 63L560 58L556 57L553 52L547 49L547 47L550 42L550 36L547 34L546 28L543 27L543 20L542 20L541 19L537 19L535 16L525 12L514 16L511 21L507 20L504 21L487 25L483 23L481 17L476 20L471 20L469 18L466 18L466 15L462 18L460 16L454 17L452 12L453 12L455 10L454 10L453 5ZM394 19L396 19L396 21L393 23L391 24L391 22ZM396 23L397 23L401 32L402 40L403 40L399 44L399 52L396 52L394 48L394 43L392 42L393 37L390 34L391 29ZM385 154L387 155L387 161L386 162L385 161L383 161ZM391 171L395 171L398 175L398 180L396 183L393 182L391 179L387 178ZM405 172L406 173L409 172L411 175L412 181L415 181L415 184L418 185L417 187L415 187L415 188L414 188L412 185L406 185L405 180L406 173ZM366 181L367 181L365 183L366 194L361 197L362 199L359 200L357 205L354 202L350 194L351 190L353 189L352 187L357 183L364 184ZM401 187L402 187L404 189L407 189L403 196L401 197L401 200L400 202L398 202L397 200L396 200L395 196ZM418 195L419 195L418 199L419 202L423 205L422 208L420 204L417 202L417 200L413 201L413 197ZM217 215L219 217L223 216L221 220L219 219L217 216L215 218L213 217L213 216L215 216ZM424 222L425 222L425 226L426 228L426 234L420 234L417 232L417 225L421 223L423 223Z";
const BRE = "M537 1L605 1L640 12L641 70L623 77L620 65L607 53L578 53L567 41L551 44L541 19L527 12L516 15ZM577 75L622 91L641 107L641 287L619 275L603 274L594 279L585 275L594 271L601 258L586 239L578 236L578 228L558 219L550 227L548 242L545 244L540 237L555 190L552 136L556 125L524 98L522 90L539 101L549 90L575 80ZM44 160L54 167L56 182L62 169L77 167L70 181L58 186L62 191L51 193L50 182L39 173L38 162ZM50 210L60 211L62 223L87 224L83 227L99 226L105 232L98 243L68 251L54 264L63 277L59 281L50 276L56 283L49 287L52 294L44 296L27 295L28 282L34 280L23 252L23 242L37 244L43 252L54 248L65 232L59 234L54 224L39 242L33 221L35 215ZM136 258L140 261L141 284L165 298L181 318L193 316L185 321L193 333L193 347L188 350L189 369L169 373L163 368L171 347L156 328L142 343L150 355L140 342L134 353L137 347L132 342L130 352L125 351L118 336L124 326L121 310L106 309L106 320L97 327L85 327L82 330L86 331L77 334L65 333L77 319L63 319L63 305L70 294L64 299L55 295L60 287L75 282L81 288L101 292L106 283L104 269L113 275L125 259L130 263ZM174 259L189 260L202 271L193 299L183 295L188 282L191 275L186 273L180 278L159 278L159 268ZM207 286L213 299L218 296L221 300L207 327L209 335L205 329L199 320L203 306L210 304L210 299L202 303L209 295L204 288ZM256 291L268 299L266 335L278 342L278 349L273 360L266 360L265 352L261 351L251 362L266 360L270 375L263 375L261 369L249 379L236 371L233 374L240 377L240 383L226 390L212 383L209 368L200 372L196 356L209 347L235 346ZM533 311L610 345L641 342L641 428L587 428L528 428L495 406L502 406L502 395L508 396L514 377L521 369L522 351L530 338ZM309 322L324 330L318 354L322 366L336 367L353 360L363 367L364 382L353 376L352 381L339 381L333 389L343 410L340 417L332 418L342 428L273 428L251 420L234 422L231 418L238 407L258 399L279 400L285 404L289 401L294 412L301 413L300 422L313 415L309 425L319 418L332 418L330 411L293 398L300 386L308 388L302 377L290 377L285 385L278 380L279 369L293 360L297 332L307 329ZM397 349L410 358L399 376L403 381L396 381L399 383L394 392L395 405L400 408L397 413L420 414L431 427L345 426L348 419L359 415L377 425L375 400L361 397L363 408L358 413L353 407L351 392L358 385L377 389L381 377L395 361ZM177 376L208 381L213 389L203 397L197 394L177 390L165 398L163 386Z";
const HAV = "#c3dce8", JORD = "#dcd5c4", BRUN = "#8a6a4f", NATT = "#0e1a30", MORK = "#22272e", LYSGRONN = "#9fc48a", HVIT = "#f7f9fb";
/* ---------- Kongsfjorden: kart i 640 x 427, nord opp ---------- */
const STED = { obs: [156, 146], by: [191, 206], prins: [218, 219], vann: [198, 203], stor: [357, 189], zep: [160, 259], blom: [299, 44], obsholm: [402, 180] };
const kongskart = (o = {}) => { const id = "kk" + (o.id || "a");
  let u = `<defs><clipPath id="${id}"><rect width="640" height="427" rx="6"/></clipPath></defs><g clip-path="url(#${id})">` + R(0, 0, 640, 427, HAV, 0, 0) + P(LAND, JORD, 1.3, "#5c6b74") + `<path d="${BRE}" fill="#fff" fill-rule="evenodd" opacity=".85"/>`;
  const p = (s, n, dx, dy, a = "start", f = MORK) => C(...STED[s], 5.5, f, 2, "#fff") + TX(STED[s][0] + dx, STED[s][1] + dy, n, { s: 19, a, f: MORK, halo: "#f3f0e8" });
  if (o.under) u += o.under;
  u += (o.obsH ? p("obs", "observatoriet", 12, -6) : p("obs", "observatoriet", -10, -10, "end")) + p("by", "Ny-Ålesund", -10, 8, "end") + p("zep", "Zeppelin-\nobservatoriet", -10, 0, "end");
  if (!o.enkel) u += p("prins", "Prins Heinrichøya", 12, 14) + p("stor", "Storholmen", -6, -14, "middle") + TX(299, 60, "Blomstrand-\nhalvøya", { s: 18, f: MORK }) + TX(118, 48, "Kongsfjorden", { s: 19, f: "#2d5f7d", k: 'font-style="italic"' }) + TX(560, 190, "isbre", { s: 17, f: "#51606b" });
  if (o.over) u += o.over;
  u += strek("M472 408h133M472 401v14M605 401v14", MORK, 2.2) + TX(538, 396, "5 km", { s: 17, f: MORK, halo: "#f3f0e8" }) + pil(620, 52, 620, 14, MORK, 2.6) + TX(604, 36, "N", { s: 18, f: MORK, halo: HAV });
  return fig(640, 427, u + "</g>", o.alt || "Kart over Kongsfjorden på Svalbard. Ny-Ålesund ligger på sørsiden av fjorden. Observatoriet med antennene ligger på en odde to og en halv kilometer nordvest for husene, og Zeppelin-observatoriet på fjellet rett sør. Ute i fjorden ligger små holmer, og innerst kommer breene ned i sjøen", o.maks || 620); };
/* ---------- Radioteleskop, 13,2 m skål på søyle. v: hvor skåla peker (grader fra rett opp) ---------- */
const antenne = (x, y, s, v = 35, o = {}) => { const f = o.f || HVIT, k = o.k || KULL, sk = o.sk || "#c9d1d9"; return G(x, y, s, P("M-34 0L-22 -96H22L34 0Z", f, 3, k) + P("M4 -96H22L34 0H12Z", sk, 0) + R(-28, -116, 56, 24, f, 4, 3, k) + G(0, -128, 1, P("M-92 -22C-72 26 72 26 92 -22Z", sk, 3, k) + E(0, -22, 92, 20, f, 3, k) + strek("M-54 -14L0 -92L54 -14M-10 -40L0 -92", k, 2.6) + R(-8, -100, 16, 14, f, 2, 2.4, k), v)); };
/* ---------- Støyen slik den ser ut på skjermen: tid bortover, frekvens oppover ---------- */
const vannfall = (o = {}) => { const r = terning(245), X0 = 74, B = 550, T0 = 30, H = 210, Y = f => T0 + (2.5 - f) / .1 * H; let u = R(X0, T0, B, H, "#10243f", 0, 0);
  u += seri(620, () => { const a = r(); return R(X0 + r() * (B - 7), T0 + r() * (H - 3), 3 + r() * 4, 2, a > .8 ? "#5e8fb5" : a > .5 ? "#38658c" : "#23486c", 0, 0); });
  u += seri(12, i => R(X0 + 18 + i * 46, Y(2.4515), 5, Y(2.4485) - Y(2.4515), "#ffd257", 1, 0));
  u += [2.4, 2.42, 2.44, 2.46, 2.48, 2.5].map(f => TX(X0 - 8, Y(f) + 6, tall(f).padEnd(4, "0"), { s: 17, a: "end", v: 500 })).join("") + ["14.00", "14.30", "15.00", "15.30", "16.00"].map((t, i) => strek(`M${X0 + i * B / 4} ${T0 + H}v7`, S, 1.8) + TX(X0 + i * B / 4, T0 + H + 26, t, { s: 17, v: 500, a: i > 3 ? "end" : i ? "middle" : "start" })).join("");
  return fig(640, 296, u + TX(4, 18, "frekvens (GHz)", { s: 17, a: "start" }) + TX(624, 292, "klokka", { s: 17, a: "end" }), "Et mørkt felt med svak, jevn støy. Tid går bortover og frekvens oppover. På 2,45 gigahertz står det tolv korte, lyse merker med like stor avstand, ett hvert tiende minutt", 600); };
const ROP = { jun: [9, 9, 17, 18, 18, 18, 16, 9], aug: [3, 9, 9, 17, 18, 17, 9, 9], sep: [3, 3, 5, 9, 9, 9, 6, 3] };
const ropsoyler = (d = "jun", o = {}) => { const K = o.mat ? 6.6 : 8.4; return fig(620, 270, ROP[d].map((v, i) => R(48 + i * 70 + 4, 218 - v * K, 62, v * K, "#7fa9d4", 2, 1.6) + TX(48 + i * 70 + 35, 218 - v * K - 8, String(v), { s: 18 }) + TX(48 + i * 70 + 35, 240, `${String(i * 3).padStart(2, "0")}–${String(i * 3 + 3).padStart(2, "0")}`, { s: 17, v: 500 })).join("") + strek("M44 218H612", S, 2.2) + (o.mat ? [[8, "frokost"], [12, "lunsj"], [17, "middag"]].map(([t, n]) => TX(48 + t / 3 * 70, 50, n, { s: 18, f: ROD }) + pil(48 + t / 3 * 70, 56, 48 + t / 3 * 70, 74, ROD, 2.6)).join("") : "") + TX(4, 18, "rop per tre timer", { s: 17, a: "start" }) + TX(612, 264, "klokka", { s: 17, a: "end" }), o.alt || `Søylediagram over antall rop i hver tretimersbolk gjennom et døgn: ${ROP[d].join(", ")}`, 580); };
/* ---------- VLBI: samme bølgefront når to antenner til ulik tid ---------- */
const vlbi = () => { const v = -60 * Math.PI / 180, rx = Math.cos(v), ry = Math.sin(v), a = [120, 236], b = [470, 236], t = (b[0] - a[0]) * rx, p = [a[0] + t * rx, a[1] + t * ry];
  let u = P("M0 394C140 334 500 334 640 394V424H0Z", "#cfe3c8", 2.4) + C(592, 26, 8, "#ffd257", 2) + strek("M592 4v9M592 39v9M570 26h9M605 26h9", ORANSJE, 2.6) + TX(562, 32, "kvasar", { s: 19, a: "end" });
  u += seri(3, i => { const k = 26 * (i + 1); return strek(`M${rd(b[0] + k * rx)} ${rd(b[1] + k * ry)}L${rd(p[0] + k * rx)} ${rd(p[1] + k * ry)}`, BLA, 2.2, `opacity="${.6 - i * .15}"`); }) + strek(`M${b[0]} ${b[1]}L${rd(p[0])} ${rd(p[1])}`, BLA, 3.4) + strek(`M${b[0]} ${b[1]}l${rd(200 * rx)} ${rd(200 * ry)}M${rd(p[0])} ${rd(p[1])}l${rd(84 * rx)} ${rd(84 * ry)}`, S, 2, 'stroke-dasharray="6 6"') + strek(`M${a[0]} ${a[1]}L${rd(p[0])} ${rd(p[1])}`, ROD, 5.5);
  u += antenne(a[0], 364, .82, 30) + antenne(b[0], 364, .82, 30) + TX(a[0], 412, "Ny-Ålesund", { s: 19, f: MORK }) + TX(b[0], 412, "en annen antenne", { s: 19, f: MORK }) + TX(8, 62, "ekstra vei:\nbølgen kommer\nfram litt senere", { s: 18, f: ROD, a: "start" }) + TX(346, 218, "bølgefront", { s: 18, f: BLA });
  return fig(640, 426, u, "To radioteleskoper langt fra hverandre på jordoverflaten peker mot den samme kvasaren. Bølgefronten når det høyre teleskopet først. Til det venstre har den en ekstra strekning igjen, markert med rødt", 580); };
/* ---------- Sommer ved antennene (åpningen av boka) ---------- */
const gaas = (x, y, s, v = 1) => `<g transform="translate(${x} ${y}) scale(${v * s} ${s})">` + strek("M-3 0v9M5 0v9", "#2c2e36", 2) + P("M-16 -4C-14 -14 4 -16 12 -9L22 -8L13 -2C6 4 -12 4 -16 -4Z", "#8d99a3", 1.6, "#2c2e36") + P("M-15 -7C-20 -14 -18 -22 -14 -26C-10 -29 -6 -26 -8 -22C-10 -18 -8 -14 -6 -10Z", "#22262c", 0) + C(-13, -25, 3.6, "#f4f5f3", 0) + "</g>";
const sommer = () => { const hus = (x, f, b = 34) => R(x, 196, b, 20, f, 0, 1.4, "#4b4038") + P(`M${x - 3} 196L${x + b / 2} 184L${x + b + 3} 196Z`, "#5a4a42", 1.4, "#4b4038"); let u = `<defs><clipPath id="sfs"><rect width="640" height="330" rx="6"/></clipPath></defs><g clip-path="url(#sfs)">` + R(0, 0, 640, 330, "#d5e8f2", 0, 0) + C(92, 58, 20, "#fff2c0", 0);
  u += P("M-10 212L60 150L104 168L170 74L214 116L262 82L330 160L372 142L436 188L512 128L566 160L650 118V222H-10Z", "#a99c8d", 0) + P("M170 74L214 116L262 82L280 104L250 130L222 128L206 160L186 122L156 138L146 110ZM512 128L566 160L560 176L536 164L518 178L492 146Z", "#f7f9fb", 0) + R(0, 206, 640, 44, "#8fbccd", 0, 0) + strek("M20 226h60M150 236h80M420 228h70M540 238h60", "#c9e2ea", 2.4);
  u += [[262, "#c4402f"], [302, "#e0b04a"], [342, "#4c7f6a"], [380, "#c4402f", 24], [410, "#d8d3c8", 40]].map(a => hus(...a)).join("") + P("M-10 246C120 234 320 240 470 232C560 228 610 232 650 228V340H-10Z", "#a9b07c", 0) + P("M-10 286C160 270 380 288 650 268V340H-10Z", "#97a06b", 0) + seri(26, i => strek(`M${(i * 53) % 640} ${270 + (i * 29) % 54}l3 -8M${(i * 53) % 640 + 4} ${270 + (i * 29) % 54}l-1 -9`, "#7c8653", 1.8));
  u += antenne(116, 300, .9, -28) + antenne(544, 288, .66, -28) + gaas(270, 296, .95) + gaas(312, 306, 1.05, -1) + gaas(352, 292, .85) + gaas(420, 304, .95, -1) + gaas(488, 300, .7);
  return fig(640, 330, u + "</g>", "Sommer i Ny-Ålesund. To hvite radioteleskoper står på hver sin side av en grønn slette. Bak dem ligger noen fargerike hus, en fjord og fjell med snø. Noen gjess går og beiter", 640); };
/* ---------- Forsiden: antennene i mørketida ---------- */
const forside = () => { const r = terning(79), id = "fsf"; let u = `<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b1c"/><stop offset=".55" stop-color="#112a4c"/><stop offset="1" stop-color="#2c5a7a"/></linearGradient><linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5fe0a0" stop-opacity="0"/><stop offset=".75" stop-color="#5fe0a0" stop-opacity=".5"/><stop offset="1" stop-color="#8af0c0" stop-opacity=".1"/></linearGradient><linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6078"/><stop offset="1" stop-color="#0c1f35"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#dfeaf3"/><stop offset="1" stop-color="#8fa9c0"/></linearGradient><clipPath id="${id}c"><rect y="160" width="1000" height="850" rx="10"/></clipPath></defs><g transform="translate(0 -160)"><g clip-path="url(#${id}c)">` + R(0, 0, 1000, 1060, `url(#${id}h)`, 0, 0);
  u += seri(230, () => C(r() * 1000, Math.pow(r(), 1.2) * 640, .8 + Math.pow(r(), 5) * 3.6, r() > .85 ? "#ffe2b8" : "#fff", 0, S, `opacity="${rd(.35 + r() * .65)}"`));
  u += seri(44, i => { const x = -20 + i * 24, y = 300 + Math.sin(i / 5) * 60 + Math.sin(i / 2.3) * 16; return `<path d="M${x} ${rd(y - 190 - r() * 60)}h26V${rd(y + 60)}h-26Z" fill="url(#${id}n)" opacity="${rd(.25 + .5 * Math.abs(Math.sin(i / 3.1)))}"/>`; });
  u += P("M-10 704L70 640L128 668L214 560L268 606L330 548L420 640L470 612L548 676L640 596L706 640L790 540L858 604L918 566L1010 660V760H-10Z", "#6d88a3", 0) + P("M214 560L268 606L330 548L352 600L318 640L282 632L246 672L196 640L160 660ZM790 540L858 604L918 566L948 612L904 650L850 640L806 676L764 624ZM640 596L706 640L672 668L624 650L590 668Z", "#e3edf5", 0, S, 'opacity=".85"') + P("M-10 704L70 640L58 700L128 668L112 716H-10Z", "#cfdde9", 0, S, 'opacity=".8"');
  u += R(-10, 736, 1020, 120, `url(#${id}v)`, 0, 0) + seri(26, () => { const x = r() * 960, y = 750 + r() * 92; return strek(`M${rd(x)} ${rd(y)}h${rd(20 + r() * 70)}`, "#8fc3c9", 2, `opacity="${rd(.15 + r() * .35)}"`); });
  u += P("M-10 842C160 812 330 836 470 826C640 812 820 830 1010 806V1070H-10Z", `url(#${id}s)`, 0) + strek("M-10 900C200 870 400 902 620 884S900 880 1010 866M-10 972C240 944 480 980 700 958S940 956 1010 946", "#fff", 3, 'opacity=".5"');
  u += seri(5, i => strek(`M${rd(560 - i * 26)} ${rd(206 + i * 44)}a${190 + i * 40} ${190 + i * 40} 0 0 1 ${rd(150 + i * 14)} ${rd(96 + i * 6)}`, "#ffd98a", 3, `opacity="${rd(.6 - i * .09)}"`)) + C(720, 206, 7, "#ffe9b0", 0) + strek("M720 182v14M720 216v14M696 206h14M730 206h14", "#ffe9b0", 2.6);
  u += E(330, 948, 190, 20, "#5f7d99", 0, S, 'opacity=".5"') + E(742, 916, 134, 14, "#5f7d99", 0, S, 'opacity=".5"') + antenne(742, 914, 1.72, 32, { k: "#1b2636", f: "#eef3f7", sk: "#a9b9c8" }) + antenne(330, 944, 2.42, 32, { k: "#1b2636", f: "#f6f9fb", sk: "#b4c3d0" }) + R(318, 892, 24, 46, "#26364a", 2, 2, "#1b2636") + C(330, 636, 0, "#fff", 0);
  // liten figur med hodelykt
  u += G(520, 958, 1.05, P("M-10 0V-30L-14 -58Q0 -74 14 -58L10 -30V0H2V-28H-2V0Z", "#c4402f", 2, "#1b2636") + C(0, -74, 11, "#c4402f", 2, "#1b2636") + P("M7 -76L120 -112V-52Z", "#ffe9b0", 0, S, 'opacity=".35"') + C(8, -75, 3.4, "#fff3c4", 0));
  return fig(1000, 850, u + "</g></g>", "To store, hvite radioteleskoper står i snøen ved en fjord om natten. Bak dem er det bratte fjell, stjerner og et svakt, grønt nordlys. En person med hodelykt står liten mellom dem", 1000); };
/* ---------- Kapittel 1: figurer ---------- */
const REIN = [12, 18, 22, 26, 38, 46, 56, 77, 96, 119, 135, 202, 212, 230, 288, 360, 78, 102, 86, 112, 165, 205, 192, 160, 112, 152, 128, 137, 112, 142, 157, 121, 54, 183, 101, 105, 99, 84, 107, 135, 152, 104, 124, 136, 186, 185, 162, 158, 191].map((v, i) => [1978 + i, v]);   // MOSJ/Norsk Polarinstitutt. 2006 er anslått
const reingraf = (o = {}) => { const til = o.til || 1993, m = []; for (let a = 1978; a <= Math.min(til, 1994) + 1e-9; a += .5) m.push([a, 12 * Math.pow(1.25, a - 1978)]); const n = []; if (o.tak) { let N = 78; n.push([1994, N]); for (let a = 1995; a <= 2026; a++) { N += .25 * N * (1 - N / 135); n.push([a, N]); } }
  return diagram({ x: o.tak ? [1990, 2026, 6] : til > 1993 ? [1978, 1996, 3] : [1978, 1993, 3], y: [0, til > 1993 && !o.tak ? 500 : 400, 100], xt: aar, xn: "år", yn: "reinsdyr på Brøggerhalvøya", b: 520, h: 310, L: 50, serier: [...(o.tak ? [{ p: n, f: ROD, punkt: false, navn: "modell 2", sted: [2022, 62] }] : [{ p: m, f: ROD, punkt: false, navn: "modellen:\nganger 1,25 hvert år", sted: [til > 1993 ? 1986.2 : 1985, til > 1993 ? 330 : 270] }]), { p: REIN.filter(([a]) => a <= (o.tak ? 2026 : til > 1993 ? 1996 : til) && a >= (o.tak ? 1990 : 1978)), f: BLA, linje: !!o.tak, glatt: false, navn: o.tak ? "talt" : "", sted: [2004, 215] }], alt: o.tak ? "Telte reinsdyr fra 1990 til 2026: toppen på 360 i 1993, fallet til 78 i 1994 og siden svingninger mellom 54 og 205. Modellen stiger jevnt fra 78 og flater ut på 135" : `Telte reinsdyr fra 1978 til ${til > 1993 ? 1996 : til}, fra 12 til 360 i 1993${til > 1993 ? ", og så 78 i 1994. Modellen fortsetter til 426" : ". Modellen følger punktene tett"}` }); };
const retning = (o = {}) => { const [x, y] = STED.obs, L = 620, d = g => [x + L * Math.sin(g * Math.PI / 180), y - L * Math.cos(g * Math.PI / 180)], a = d(136), b = d(140), c = d(138); return kongskart({ id: "r", under: P(`M${x} ${y}L${a.map(rd).join(" ")}L${b.map(rd).join(" ")}Z`, ROD, 0, S, 'opacity=".35"') + strek(`M${x} ${y}L${c.map(rd).join(" ")}`, ROD, 2.6, 'stroke-dasharray="9 6"') + (o.kompass ? strek(`M${x} ${y}L${d(128).map(rd).join(" ")}`, BLA, 2.6, 'stroke-dasharray="4 6"') : ""), over: TX(326, 366, "138° ± 2°", { s: 21, f: ROD, halo: "#f3f0e8", a: "end" }) + (o.kompass ? TX(452, 330, "128°: kompasset", { s: 18, f: BLA, halo: "#f3f0e8", a: "start" }) : ""), alt: "Kartet over Kongsfjorden med en smal kile fra observatoriet mot sørøst, 138 grader. Den går over vannet, over Prins Heinrichøya og videre inn på land på sørsiden av fjorden" }); };
const kompass = () => fig(300, 262, C(150, 142, 108, HVIT, 3) + seri(36, i => { const v = i * 10 * Math.PI / 180, l = i % 9 ? 8 : 15; return strek(`M${rd(150 + 104 * Math.sin(v))} ${rd(142 - 104 * Math.cos(v))}L${rd(150 + (104 - l) * Math.sin(v))} ${rd(142 - (104 - l) * Math.cos(v))}`, S, 1.8); }) + strek("M150 142V46", S, 3) + TX(144, 22, "geografisk nord", { s: 18, a: "end" }) + strek("M146 26L150 40", S, 1.6) + G(150, 142, 1, P("M0 -84L9 0H-9Z", ROD, 1.6) + P("M0 84L9 0H-9Z", "#d9dee3", 1.6) + C(0, 0, 6, S, 0), 9.9) + strek("M150 74A68 68 0 0 1 161.700 75", ORANSJE, 5) + TX(176, 78, "9,9°", { s: 21, a: "start", f: ORANSJE }) + TX(196, 22, "nåla", { s: 18, a: "start", f: ROD }) + strek("M194 26L170 50", ROD, 1.6), "Et kompass i Ny-Ålesund. Nåla peker 9,9 grader øst for geografisk nord", 280);
const atlant = () => diagram({ x: [1984, 1992, 2], y: [0, 30, 10], xt: aar, xn: "publisert", yn: "Europa og Amerika, mm fra hverandre per år", b: 440, h: 270, L: 44, serier: [{ p: [[1986, 19]], f: BLA, linje: false, feil: 10 }, { p: [[1990, 16]], f: BLA, linje: false, feil: 3 }], alt: "To målinger av hvor fort Europa og Nord-Amerika går fra hverandre. Den første er 19 pluss minus 10 millimeter i året, den neste 16 pluss minus 3. Feilstrekene overlapper" });
const luksgraf = (o = {}) => { const m = []; for (let r = 20; r <= 100; r += 2) m.push([r, 64 / Math.pow(r / 100, 2)]); return diagram({ x: [0, 100, 20], y: [0, 2000, 500], xn: "avstand (cm)", yn: "lys (lux)", b: 480, h: 290, L: 58, serier: [{ p: m, f: ROD, punkt: false, navn: "modellen: 64 / r²", sted: [52, 900], a: "start" }, { p: [[20, 1590], [40, 404], [60, 184], [80, 107], [100, 70]], f: BLA, linje: false }], alt: "Fem målepunkter: 1590 lux på 20 centimeter, 404 på 40, 184 på 60, 107 på 80 og 70 på 100. Kurven for modellen faller bratt og følger punktene" }); };
const luksoppsett = () => fig(640, 190, strek("M20 168H620", S, 3) + P("M70 168V96H98V168Z", "#d9dee3", 2.4) + C(84, 70, 24, "#ffe08a", 2.6) + strek("M76 92h16M78 98h12", S, 2.4) + strek("M84 30v-14M48 52l-10 -8M120 52l10 -8", ORANSJE, 2.6) + R(402, 40, 24, 56, "#2c2e36", 4, 2.2) + R(404, 48, 5, 10, "#a9cfe0", 1, 0) + P("M392 168V98H436V168Z", "#c9a876", 2.4) + strek("M84 128H404M84 120v16M404 120v16", BLA, 2.6) + TX(244, 118, "avstanden r", { s: 19, f: BLA }) + TX(446, 62, "telefon med\nlysmåler", { s: 18, a: "start" }) + TX(140, 40, "én pære, ingen skjerm", { s: 18, a: "start" }), "Oppsettet på et bord i et mørkt rom: en pære til venstre og en telefon med lysmåler til høyre, i samme høyde. Avstanden mellom dem er r", 600);
const spredning = () => { const r = terning(17), p = Array.from({ length: 24 }, (_, i) => { const t = i % 24, sol = 12.4 + 11 * (1 - Math.cos((t - .5) / 24 * 2 * Math.PI)); return [Math.max(0, Math.round((sol - 12) / 1.55 + r() * 5)), sol >= 20 ? 6 : 3]; }); return diagram({ x: [0, 20, 5], y: [0, 8, 2], xn: "kopper kaffe som drikkes i messa per time", yn: "rop per time", b: 400, h: 270, L: 34, serier: [{ p, f: BLA, linje: false }], alt: "Et punktdiagram. Når det drikkes mye kaffe i messa, kommer det seks rop i timen. Når det drikkes lite, kommer det tre" }); };
const lapper = (l, alt) => fig(640, l.length * 58 + 4, l.map(([a, b, f], i) => R(2, 4 + i * 58, 176, 50, f, 7, 2) + TX(90, 35 + i * 58, a, { s: 19, f: MORK }) + TX(194, b.includes("\n") ? 24 + i * 58 : 35 + i * 58, b, { s: 18, a: "start", v: 500 })).join(""), alt, 620);
const rapportfig = () => lapper([["spørsmål", "Hva lurer vi på, og hva tror vi?", "#dbe8f5"], ["metode", "Hva gjorde vi? Så nøyaktig\nat andre kan gjøre det likt.", "#dcead4"], ["resultat", "Hva målte vi? Tabell og graf, uten forklaringer.", "#fdf0c8"], ["drøfting", "Hva betyr det, hva kan ha blitt feil,\nog hvor mye?", "#f6dccb"], ["konklusjon", "Svaret på spørsmålet, så langt målingene rekker.", "#e3dcf0"], ["kilder", "Hva bygde vi på?", "#e4e8ec"]], "Delene i en rapport i rekkefølge: spørsmål, metode, resultat, drøfting, konklusjon og kilder");
const V = { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, LILLA, HAV, JORD, BRUN, NATT, MORK, LYSGRONN, HVIT, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, fellesaarsak, risikotavle, blande, aar, STED, kongskart, antenne, vannfall, ROP, ropsoyler, vlbi, sommer, gaas, REIN, reingraf, lapper };
const mistenkt = l => ({ tab: [["Mistenkt", "Taler for", "Taler mot"], ...l.map(([n, a, b]) => [n[0] === "-" ? `{graa:${n.slice(1)}} (strøket)` : `**${n}**`, a, b])] });
Object.assign(V, { mistenkt });
const ORD = {
  "aktivitet": "Antall kjerner som går i stykker per sekund i en radioaktiv kilde. Måles i becquerel (Bq).",
  "allel": "En av flere varianter av samme gen. Du har to av de fleste, én fra hver forelder.",
  "aminosyre": "Byggestein i proteiner. Det finnes 20 vanlige.",
  "antakelse": "Noe en modell tar for gitt.",
  "bakenforliggende faktor": "En tredje ting som henger sammen med to andre og får dem til å følge hverandre.",
  "bakgrunnsstråling": "Svak mikrobølgestråling fra alle kanter av himmelen, sendt ut 380 000 år etter big bang.",
  "base": "I DNA: en av de fire «bokstavene» A, T, G og C. I kjemi ellers: et stoff som tar opp H⁺.",
  "bioteknologi": "Å bruke levende organismer, eller deler av dem, til å lage eller finne ut noe.",
  "bit": "Den minste mengden informasjon: 0 eller 1.",
  "bølgelengde": "Avstanden fra topp til topp i en bølge.",
  "bæreevne": "Hvor mange individer et område kan holde liv i over tid.",
  "CRISPR": "En metode der et guide-RNA finner et sted i DNA-et, og et enzym kutter det.",
  "dominant": "Om et allel som synes selv om det bare er ett av det. Det motsatte er vikende.",
  "dopplereffekten": "At bølger blir kortere når kilden kommer mot deg, og lengre når den går bort.",
  "dose": "Hvor mye strålingsenergi en kropp har tatt opp. Effektiv dose måles i sievert (Sv).",
  "drivhuseffekt": "At gasser i lufta tar opp varmestråling fra jorda og sender en del av den tilbake.",
  "ester": "Organisk stoff laget av en syre og en alkohol. Mange lukter av frukt.",
  "evolusjon": "At andelen av ulike genvarianter i en bestand endrer seg fra generasjon til generasjon.",
  "fagfellevurdering": "At andre fagfolk leser og kritiserer en artikkel før den blir trykt.",
  "feilkilde": "Noe som kan gjøre at en måling blir gal.",
  "flokkimmunitet": "Når så mange er immune at en smitte ikke finner nye å gå til.",
  "foton": "En pakke av lys eller annen elektromagnetisk stråling.",
  "frekvens": "Antall svingninger i sekundet. Måles i hertz (Hz).",
  "fusjon": "At små atomkjerner smelter sammen til større. Det holder stjerner varme.",
  "føre var": "Å være forsiktig når skaden kan bli stor og umulig å angre, selv om man er usikker.",
  "gelelektroforese": "Metode som sorterer DNA-biter etter lengde med elektrisk spenning.",
  "gen": "En bit av DNA-et med oppskriften på ett eller flere proteiner eller RNA.",
  "genetisk drift": "At tilfeldigheter endrer hvilke genvarianter som er vanlige, særlig i små bestander.",
  "genotype": "Hvilke genvarianter et individ har. Det som synes, kalles fenotype.",
  "GMO": "En organisme som har fått endret arvestoffet med genteknologi.",
  "gyldighetsområde": "De forholdene en modell er prøvd for, og der man kan stole på den.",
  "halveringstid": "Tiden det tar før halvparten er borte.",
  "homeostase": "At kroppen holder ting som temperatur og blodsukker innenfor trange grenser.",
  "hydrogenbinding": "Tiltrekning mellom molekyler der hydrogen sitter på oksygen, nitrogen eller fluor.",
  "hypotese": "Et mulig svar som kan prøves, og som kan vise seg å være feil.",
  "ioniserende stråling": "Stråling med nok energi til å slå løs elektroner fra atomer.",
  "isomerer": "Stoffer med samme molekylformel, men ulik struktur.",
  "kodon": "Tre baser etter hverandre i mRNA som sier hvilken aminosyre som skal inn.",
  "korrelasjon": "At to ting følger hverandre. Det betyr ikke at den ene er årsaken.",
  "kovalent binding": "At to atomer deler elektroner.",
  "kvasar": "Svært lyssterkt sentrum i en fjern galakse, drevet av et stort sort hull.",
  "meiose": "Celledelingen som lager kjønnsceller med halvparten av kromosomene.",
  "miljøgift": "Stoff som er giftig, brytes sakte ned og hoper seg opp i levende organismer.",
  "modell": "En forenkling som ligner på virkeligheten der det trengs.",
  "modulasjon": "Å endre en bølge slik at den bærer informasjon.",
  "mutasjon": "En endring i rekkefølgen av baser i DNA.",
  "mørk materie": "Noe som har tyngdekraft, men som verken sender ut eller stopper lys. Ingen vet hva det er.",
  "naturlig utvalg": "At de som passer best til forholdene, i snitt får flest unger som selv får unger.",
  "PCB": "En gruppe miljøgifter som ble brukt i blant annet maling og elektrisk utstyr. Ny bruk har vært forbudt i Norge siden 1980.",
  "PCR": "Metode som kopierer en bestemt bit av DNA, dobbelt så mange for hver runde.",
  "polart": "Om et molekyl med en litt negativ og en litt positiv side.",
  "polymer": "Et kjempelangt molekyl satt sammen av mange like biter.",
  "problemstilling": "Et avgrenset spørsmål som en undersøkelse skal svare på.",
  "radon": "Radioaktiv gass som siver opp fra grunnen og kan samle seg i hus.",
  "resistens": "At bakterier tåler et antibiotikum som før virket.",
  "risikovurdering": "Å skrive ned hva som kan gå galt, hvor sannsynlig og alvorlig det er, og hva man gjør med det.",
  "rødforskyvning": "At lys er strukket til lengre bølger. Viser at universet utvider seg.",
  "stamcelle": "Celle som kan dele seg mange ganger og bli til andre celletyper.",
  "supernova": "Eksplosjon når en stor stjerne dør, eller når en hvit dverg får for stor masse.",
  "systematisk feil": "Feil som trekker alle målingene samme vei. Den blir ikke mindre av å måle flere ganger.",
  "teori": "En forklaring som binder sammen mange observasjoner og er prøvd mange ganger.",
  "tilfeldig feil": "Feil som går begge veier og blir mindre når du tar gjennomsnittet av mange målinger.",
  "upolart": "Om et molekyl uten tydelig positiv og negativ side, som fett og bensin.",
  "usikkerhet": "Hvor mye en måling kan være feil, for eksempel ± 2.",
  "utakt": "At to ting i naturen som før skjedde samtidig, glir fra hverandre.",
  "variabel": "Noe som kan endre seg i et forsøk. Du bestemmer den uavhengige og måler den avhengige.",
  "vikende": "Om et allel som bare synes når det er to av det."
};
bok("natur-sf", {
  navn: "Naturfag SF", under: "Radiostille", fag: ["natur"], trinn: 11, kurs: "Studieforberedende", sett: ["natur-vg1"], tegn: ["natur", "stoff", "fysikk", "kjemi", "bolger", "jord", "kropp", "celle", "rom", "dyr"], v: V, forside,
  om: "På 79 grader nord ligger et tettsted der trådløst nett er forbudt. To radioteleskoper lytter etter signaler som har vært på vei i milliarder av år, og de tåler ingen konkurranse. Så begynner noe å rope på 2,45 gigahertz.\n\nBoka følger ett år på forskningsstasjonen i Ny-Ålesund på Svalbard. Underveis lærer du naturfaget på VG1: metode og modeller, bølger og stråling, universet, bindinger og karbon, mat og helse, gener, evolusjon og bioteknologi. Du får de samme sporene som dem på stasjonen, og du kan løse saken før dem.",
  bruk: "Boka har ni kapitler. De åtte første følger læreplanen i naturfag på VG1 studieforberedende. Hver del begynner med forklaringer og eksempler og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Det du husker fra ungdomsskolen, er samlet i korte avsnitt, så du kan friske det opp uten å lete. Kapitlene ender med «Test deg selv», der du selv må finne ut hva oppgavene handler om. Det niende kapitlet handler om muntlig-praktisk eksamen. Fasiten står bakerst, sammen med en ordliste.\n\n**Hva som er ekte:** Ny-Ålesund finnes, og det gjør også antennene, observatoriene, reglene om radiostille og alle forskningsresultatene. Tall som endrer seg, har årstall.\n\n**Hva som er funnet på:** Eirin, Tormod, Noor, Hanna og Kasper, støyen de leter etter, og loggen Eirin skriver. Støyen kunne ha skjedd. Det har den, så vidt vi vet, ikke. Der boka har laget målinger så du kan øve, står det.\n\nHvert kapittel gir nye spor i saken og ender med lista over mistenkte. Skriv av lista på et eget ark, og før den selv. Svaret kommer i kapittel 7, men sporene er nok til at du kan være ferdig før det.",
  ord: ORD
}, () => [

/* ==================== 1 FORSKERENS VERKTØY ==================== */
{ navn: "Forskerens verktøy", f: sommer(),
  laer: ["gjøre en undring om til en hypotese som kan få nei til svar, og velge metode", "si hvor sikre målingene dine er, og skille tilfeldige feil fra systematiske", "vurdere risiko for deg, for andre og for det du undersøker", "lage og prøve en modell i Python, og si hva den ikke kan", "føre en egen undersøkelse helt fram til en rapport"],
  inn: [
    `Mandag 2. juni 2025 går Eirin av flyet i Ny-Ålesund. Hun er 24 år og skal være teknisk assistent ved Kartverkets observatorium i ett år. Mannen som møter henne, heter Tormod. Han peker på lomma hennes før han sier navnet sitt.

Trådløst nett: av. Bluetooth: av. Klokka på armen: av. Øreproppene kan hun legge i en skuff til neste sommer.

Ringe kan hun. Mobilmasta i Ny-Ålesund sender på 700, 800 og 900 megahertz, og det går bra. Problemet begynner på 2 gigahertz.`,
    { f: kongskart(), t: "Kongsfjorden på Svalbard, 79 grader nord. Kart: forenklet etter Norsk Polarinstitutt." },
    `### Naboen som må ha det stille

På en odde to og en halv kilometer utenfor husene står to radioteleskoper. Skålene er 13,2 meter brede og svinger rundt i alle slags vær. De lytter etter **kvasarer**, som er lyssterke sentre i galakser milliarder av lysår unna. Radiobølgene som kommer fram, er nesten ikke til å finne. Hadde noen lagt igjen en mobiltelefon på månen og latt den sende mot jorda, ville den vært omtrent ti ganger sterkere enn en vanlig kvasar på lista deres.

Derfor er det forbudt å sende radiosignaler mellom 2 og 32 gigahertz innenfor to mil fra Ny-Ålesund uten egen tillatelse. Trådløst nett, Bluetooth og de fleste droner ligger der. Det er nok at én person glemmer klokka si.`,
    { f: vlbi(), t: "Den samme bølgen når to antenner til litt ulik tid. Av forskjellen kan man regne ut hvor langt det er mellom dem." },
    `### Hva man får igjen for stillheten

Antennene i Ny-Ålesund måler sammen med antenner i andre verdensdeler. En bølge fra en kvasar kommer fram til dem til litt ulik tid. Forskjellen måles i billiondels sekunder, og av den kan man regne ut avstanden mellom antennene på noen få millimeter. Slik vet vi hvor fort Europa og Amerika går fra hverandre, hvor fort jorda snurrer akkurat i dag, og hvor satellittene bak kartet i telefonen din egentlig er.

Målet for observatoriet er 1 millimeter. Støy ødelegger det.

Den første uka lærer Eirin seg rutinene. Den andre finner hun noe som ikke skal være der.`
  ],
  del: [
  { navn: "Et spørsmål som kan få nei", ferd: ["nfs-forskning"], antall: [1, 2, 1, 1, 1], inn: [
    { les: "Loggen, tirsdag 10. juni 2025", tekst: "Lyse streker på støymottakeren, alltid på 2,45 GHz. Hver varer noen tusendels sekunder. Det går ti minutter mellom dem, så kommer en ny. Jeg trodde det var et problem med skjermen. Tormod så på dem lenge og sa at det var et problem med alt.", av: "Eirin" },
    { f: vannfall(), t: "To timer på støymottakeren. Hver lys strek er et kort utbrudd på 2,45 GHz." },
    `Hun leter i arkivet. Den første streken kom tirsdag 27. mai, seks dager før hun landet. Så hun er i alle fall ikke skyldig selv.

Kasper på kjøkkenet får høre om det til middag. «Er det mikrobølgeovnen?» spør han. Det er ikke dumt. En mikrobølgeovn varmer mat med radiobølger på nettopp 2,45 gigahertz.

### Fra undring til problemstilling

«Hva er det som bråker?» er en undring. Den er et fint sted å starte, men den sier ikke hva du skal gjøre i morgen. En **problemstilling** er et avgrenset spørsmål som undersøkelsen skal svare på:

> Kommer utbruddene på 2,45 GHz fra mikrobølgeovnen i messa?

En **hypotese** er et mulig svar med en begrunnelse: «Ja, for ovnen bruker den samme frekvensen, og litt kan lekke ut når døra ikke er helt tett.»

Hypotesen er god av én grunn: Vi vet hva som ville felt den. Da kan vi skrive ned hva vi venter å se *før* vi ser etter.`,
    { tab: [["Hvis det er mikrobølgeovnen …", "Da skal vi se …", "Det som feller den"], ["Den er i bruk til måltidene", "flest utbrudd rundt frokost, lunsj og middag", "like mange om natten"], ["Den må ha strøm", "ingen utbrudd når støpselet er ute", "utbrudd likevel"]], t: "Forutsigelsene skrives ned først. Ellers er det lett å si «det var det jeg mente» etterpå." },
    { f: ropsoyler("jun", { mat: true, alt: "Søylediagram over antall utbrudd i hver tretimersbolk onsdag 11. juni: 9, 9, 17, 18, 18, 18, 16, 9. Piler viser når måltidene er. Søylene er like høye mellom måltidene" }), t: "Onsdag 11. juni 2025, 114 utbrudd. De har fått navnet **rop** i loggen." },
    `Ropene bryr seg ikke om middagen. De er tettest hele dagen og færrest om natten. Det svekker hypotesen, men feller den ikke helt: Kanskje bruker folk ovnen på merkelige tider.

Derfor gjør de noe med verden i stedet for bare å se på den. Fredag 13. juni klokka 12 drar Kasper ut støpselet. Det skal være ute i nøyaktig ett døgn.`,
    { regel: "**Uavhengig variabel:** det du bestemmer og endrer. *Om ovnen har strøm.*\n\n**Avhengig variabel:** det du måler. *Antall rop i døgnet.*\n\n**Kontrollvariabler:** alt annet som kan virke inn, og som du holder likt. *Samme mottaker, samme innstillinger, like lang tid.*", navn: "Variablene i et forsøk" },
    { tab: [["Døgn (fra kl. 12)", "Ovnen", "Rop"], ["12.–13. juni", "i kontakten", "114"], ["13.–14. juni", "ute", "114"], ["14.–15. juni", "i kontakten", "114"]], t: "Døgnene før og etter er kontrollen." },
    `Hypotesen er **forkastet**. En ovn uten strøm sender ingenting.

### Hvorfor nei er mer verdt enn ja

Hadde ropene sluttet, ville de *ikke* bevist at ovnen var skyldig. Noe annet kunne ha stoppet samme dag. Et ja gjør at vi stoler mer på hypotesen, og hvert nytt ja gjør den sterkere. Et klart nei kan felle den med én gang. Derfor skriver forskere at resultatene *støtter* eller *svekker* en hypotese, og sjelden at den er bevist.

En hypotese som aldri kan få nei, er til gjengjeld ubrukelig. «Det er energier i fjellet som ikke lar seg måle» kan ingen motsi, og derfor får ingen vite noe av den heller.`,
    { visste: "I 1998 begynte radioteleskopet i Parkes i Australia å fange opp korte, sterke pulser som lignet på noe fra verdensrommet. De ble kalt perytoner, og i sytten år visste ingen hva de var. I desember 2014 satte forskerne opp en støymottaker. Måneden etter kom tre nye perytoner samtidig med støy mellom 2,3 og 2,5 GHz, og de gamle hadde hopet seg opp rundt lunsjtid. 17. mars 2015 gjorde de forsøket: Når noen åpnet døra på mikrobølgeovnen før den var ferdig, kom det en peryton. Ovnen var skyldig den gangen. Kasper hadde lest om saken.", navn: "Den gangen det var ovnen" },
    `### Metoden følger spørsmålet

Forsøket med støpselet er et **eksperiment**: Du endrer én ting og ser hva som skjer. Det er den sterkeste måten å finne en årsak på, men det går ikke alltid. Ingen kan slå av sola for å se om ropene stopper.`,
    { tab: [["Metode", "Passer når …", "Svakhet"], ["Eksperiment", "du kan endre én ting om gangen", "laben kan være ulik virkeligheten"], ["Feltarbeid", "du vil vite hvordan det er der ute", "mye skjer samtidig"], ["Spørre-undersøkelse", "du vil vite hva folk gjør eller mener", "folk husker feil og pynter på svaret"], ["Modell", "tingen er for stor, liten, farlig eller langt fram i tid", "svaret er ikke bedre enn antakelsene"]] },
    `### Da beviset var feil og teorien riktig

Alfred Wegener mente at kontinentene flytter seg. I dag vet alle at han hadde rett. Færre vet at det han selv regnet som det beste beviset, var galt.

Wegener sammenlignet målinger av hvor Grønland lå i 1823, 1870 og rundt 1907. Øya så ut til å drive vestover med omtrent *30 meter i året*. I 1932 målte den norske astronomen Hans S. Jelstrup på nytt, med bedre klokker og tidssignaler over radio. Nå så det ut som 10 meter i året. På vestsiden målte danskene fra den samme steinsøylen i 1927 og i 1936, og fikk i praksis det samme svaret begge ganger. De gamle målingene hadde vært for grove. Den farten Wegener hadde sett, var målefeil.

Wegener døde på Grønlandsisen i 1930. Teorien om platene ble godtatt i 1960-årene, og da av andre grunner: alderen på havbunnen, magnetiske striper i den, og hvor jordskjelvene kommer. *Farten* ble først målt direkte i 1980-årene, med radioteleskoper av samme slag som i Ny-Ålesund. Kontinentene flytter seg et par centimeter i året. Wegener bommet med mer enn tusen ganger og hadde likevel rett i det viktigste.`,
    { f: F.bilde("bevis", { navn: true }), t: "Ingen enkelt måling bærer teorien. Den holder fordi mange ulike spor peker samme vei." },
    { regel: "- **Hypotese:** et mulig svar som kan prøves.\n- **Modell:** en forenkling som ligner på virkeligheten der det trengs, for eksempel et kart, en tegning eller et program.\n- **Lov:** en regel for *hva* som skjer, ofte som en formel. Den sier ikke hvorfor.\n- **Teori:** en forklaring som binder sammen mange observasjoner og er prøvd mange ganger. En teori blir ikke til en lov når den er sikker nok. De svarer på ulike spørsmål.", navn: "Fire ord som ofte blandes" },
    `Slik endrer kunnskap seg vanligvis: Nye målinger passer ikke, modellen må forbedres, og av og til må den byttes ut. Atommodellen er gått gjennom det flere ganger, fra Daltons kuler til dagens elektronskyer. De gamle modellene ble ikke tull av den grunn. Bohrs modell med elektroner i skall er god nok til det meste du trenger i kapittel 5.

Før et resultat blir trykt i et vitenskapelig tidsskrift, blir det lest av andre som kan faget. Det heter **fagfellevurdering**. De ser etter feil i metoden, men gjør sjelden forsøket selv. Den virkelige prøven kommer etterpå, når andre prøver å få til det samme. Da danskene målte på nytt fra den samme søylen, var det **etterprøving**.`,
    { eks: "Neste mistenkt er folks egne telefoner og klokker. Lag en hypotese, skriv hva du venter å se, og planlegg en test.", navn: "Mønstersvar: en hypotese om telefoner", los: ["**Hypotese:** Ropene kommer fra en telefon eller klokke som noen har glemt å slå av trådløst nett på. Slike sender korte signaler på 2,4 GHz når de leter etter et nett.", "**Forutsigelse 1:** Folk flytter seg. Da skal retningen til ropene endre seg i løpet av dagen.", "**Forutsigelse 2:** Folk reiser. Da skal ropene stoppe eller endre seg når det kommer og går fly.", "**Test:** Mål retningen til hvert rop i flere døgn, og sammenlign med når folk er på jobb, sover og reiser.", "**Det som feller den:** at retningen er den samme natt og dag i lang tid. Folk sitter ikke så stille.", "**Etikk:** Ingen skal få lommene gjennomsøkt. Vi spør alle, og ingen trenger å si hvorfor telefonen var på."] }
  ], oppg: [
    { grad: 1, sp: "Skriv tre setninger om ovnen i messa: én undring, én problemstilling og én hypotese.", svar: "Eksempel. Undring: Hva er det som lager strekene?\nProblemstilling: Kommer strekene på 2,45 GHz fra mikrobølgeovnen?\nHypotese: Ja, fordi ovnen bruker den samme frekvensen og kan lekke litt." },
    { grad: 2, sp: "Hvorfor telte de rop også i døgnet før og døgnet etter at støpselet var ute?", svar: "Uten dem vet vi ikke hva som er vanlig. 114 rop med ovnen ute sier først noe når vi vet at det også er 114 med ovnen i kontakten. Døgnene før og etter er kontrollen, og de viser også at tallet ikke er på vei opp eller ned av andre grunner." },
    { grad: 3, sp: "Se på tabellen med metoder. Hvilken metode passer best til hvert spørsmål? Begrunn.\na) Sover elever på VG1 mindre enn elever på 10. trinn?\nb) Hvor mye varme slipper gjennom en ullsokk?\nc) Hvor mange hekkende par ærfugl er det på en holme?\nd) Hvor høyt står havet i 2100?", svar: "a) Spørreundersøkelse, helst med søvndagbok i en uke, siden folk husker dårlig.\nb) Eksperiment: Du kan bytte sokk og holde resten likt.\nc) Feltarbeid: Noen må telle der ute, og på en måte som ikke skremmer fuglene.\nd) Modell: Framtiden kan ikke måles." },
    { grad: 4, sp: "Noen sier: «Wegener hadde rett, så da var de som avviste ham i 1920-årene dårlige forskere.» Drøft påstanden. Bruk ordene måling, mekanisme og teori.", svar: "Mot påstanden: Den målingen Wegener la mest vekt på, var gal med mer enn tusen ganger. Han hadde heller ingen mekanisme som kunne flytte kontinenter. Å kreve bedre målinger og en forklaring som holder, er god vitenskap.\nFor påstanden: Han hadde også gode observasjoner, som like fossiler og bergarter på hver side av havet. De som avviste *alt* fordi ett bevis var svakt, gikk for langt.\nEn teori kan være riktig selv om et av bevisene for den er feil. Derfor må den bæres av mange uavhengige spor." },
    { grad: 5, sp: "Ta en påstand du har sett på nettet om helse, hud, trening eller vær. Skriv den om til en hypotese som kan få nei. Fortell hva du ville målt, hva som ville felt den, og hvorfor den opprinnelige påstanden var vanskelig å motsi.", svar: "Eksempel. Påstand: «Kaldt vann om morgenen gir et bedre liv.» Den er vanskelig å motsi fordi «bedre liv» ikke er bestemt.\nHypotese: Elever som dusjer kaldt om morgenen i fire uker, løser flere regnestykker på fem minutter i første time enn elever som dusjer varmt.\nMåle: antall riktige svar hver morgen, med loddtrekning om hvem som dusjer kaldt.\nDet som feller den: ingen forskjell, eller at de varme gjør det bedre.\nEn svakhet er at alle vet hvilken gruppe de er i. Det kan påvirke hvor mye de anstrenger seg." }
  ] },
  { navn: "Hvor sikker er du?", ferd: ["nfs-data"], antall: [2, 1, 1, 0, 1], inn: [
    { les: "Loggen, mandag 16. juni 2025", tekst: "Har fått låne en retningsantenne på stativ. Den er som en taklampe som bare virker én vei: Du dreier til ropet er sterkest, og leser av på kompasset. Fem rop, fem avlesninger: 127, 129, 128, 130, 126. Hvilken er riktig?", av: "Eirin" },
    `Ingen av dem, trolig. Når du måler noe flere ganger, får du sjelden nøyaktig det samme. Hånda skjelver litt, nåla flyter litt, og du bestemmer deg litt for tidlig. Dette er **tilfeldige feil**. De går like ofte opp som ned, og derfor blir de mindre når du tar gjennomsnittet av flere målinger:

$$\\frac{127 + 129 + 128 + 130 + 126}{5} = 128$$

Gjennomsnittet er det beste anslaget. Det sier ingenting om hvor godt anslaget er. Til det trenger du **usikkerheten**. En enkel måte er å ta halve **variasjonsbredden**, altså halve avstanden fra den minste til den største verdien: $(130 - 126) : 2 = 2$. Eirin skriver $128° \\pm 2°$.`,
    { regel: "$$\\text{usikkerhet} = \\frac{\\text{største} - \\text{minste}}{2}$$\n\n$$\\text{relativ usikkerhet} = \\frac{\\text{usikkerhet}}{\\text{gjennomsnitt}} \\cdot 100\\,\\%$$", navn: "Usikkerhet i en måleserie" },
    `Usikkerheten bestemmer også hvor mange siffer du skriver. Skriv aldri 128,333° ± 2°. Når graden er usikker, er tredjedelen av en grad pynt.

### Tormod spør om hvilket nord

Eirin tegner linjen på kartet, og den går gjennom et stykke fjord der det ikke er noe som helst. Tormod ser på notatene. «Hvilket nord?» sier han.

Et kompass peker mot den magnetiske nordpolen, og den ligger et annet sted enn den geografiske. Forskjellen heter **misvisning**. I Oslo er den rundt 5 grader, og folk flest merker den ikke. I Ny-Ålesund var den 9,9 grader i juni 2025. Den endrer seg også: I 2010 var den bare drøyt 3, fordi den magnetiske polen flytter på seg.`,
    { f: kompass(), t: "Misvisningen i Ny-Ålesund i juni 2025, regnet ut med verdensmodellen for magnetfeltet (WMM)." },
    `Alle fem målingene var altså 10 grader feil, og *samme vei*. Det er en **systematisk feil**. Femti målinger til ville ikke hjulpet. Gjennomsnittet ville bare blitt et veldig nøyaktig galt svar. En systematisk feil må du finne ved å tenke, sammenligne med et annet instrument eller måle noe du vet svaret på.

Riktig retning er $128° + 10° = 138°$, fortsatt med ± 2 grader.`,
    { f: retning({ kompass: true }), t: "Den røde kilen er 138° ± 2°. Den blå linjen er det kompasset viste. Så langt ute som den nærmeste holmen er kilen 250 meter bred." },
    { f: F.bilde("usikkerhet", { navn: true }), t: "Mange målinger gjør deg mer *presis*. De gjør deg ikke mer *nøyaktig* hvis alle er feil på samme måte." },
    `En retning er en linje, ikke et sted. Støykilden kan stå på holmen, i en båt ute på vannet eller på andre siden av fjorden. Men én ting er merkelig. Fra 16. til 28. juni måler Eirin morgen og kveld, og svaret er hver gang innenfor de to gradene. Det som roper, rører seg ikke. Dermed er folk med telefoner et dårlig forslag.`,
    { eks: "Eirin måler tiden mellom ropene midt på dagen: 598, 603, 600, 605 og 594 sekunder. Finn gjennomsnittet, usikkerheten og den relative usikkerheten.", los: ["Gjennomsnitt: $3000 : 5 = 600$ sekunder.", "Variasjonsbredde: $605 - 594 = 11$ sekunder. Halvparten er 5,5, og vi runder opp til 6.", "Svar: $600 \\pm 6$ sekunder.", "Relativ usikkerhet: $6 : 600 = 0{,}01$, altså 1 %.", "Det er påfallende jevnt. Lite i naturen skjer hvert 600. sekund. Klokker gjør det."] },
    `### Når to målinger er enige

I 1986 kom et av de første svarene på hvor fort Europa og Nord-Amerika går fra hverandre, målt med radioteleskoper: $19 \\pm 10$ millimeter i året. Noen år senere var svaret $16 \\pm 3$. Har farten gått ned? Nei. Det første svaret sa «et sted mellom 9 og 29», og det andre «et sted mellom 13 og 19». De overlapper, og da kan du ikke si at noe har endret seg. Målingen er blitt bedre, og kontinentene gjør som før.`,
    { f: atlant(), t: "Strekene viser usikkerheten. Når de overlapper, er målingene enige." },
    { regel: "**Overlapper områdene**, kan du ikke påstå at det er en forskjell.\n\n**Overlapper de ikke**, er det god grunn til å tro at forskjellen er virkelig. Da gjenstår spørsmålet om *hvorfor*.", navn: "Er det en forskjell?" },
    `### Kaffen som ropte

Noor, som måler klimagasser på fjellet, får se tallene og legger noe ved siden av dem: hvor mange kopper kaffe som drikkes i messa hver time. Punktene ligger pent. Når det drikkes mye kaffe, kommer det mange rop.`,
    { f: spredning(), t: "En tydelig **korrelasjon**: To størrelser endrer seg i takt." },
    `Ingen tror at kaffen roper. Folk drikker kaffe om dagen, og det som roper, er også mest i gang om dagen. En tredje ting henger sammen med begge, og den kalles en **bakenforliggende faktor**. Her er det tida på døgnet, eller noe som følger den.`,
    { f: fellesaarsak("tida på døgnet", "folk drikker kaffe", "det kommer mange rop", "Tida på døgnet henger sammen med både kaffedrikkingen og ropene. Det er ingen pil mellom kaffen og ropene") },
    `Kaffe og rop er lett å gjennomskue. Verre er det når historien virker rimelig. «De som spiser frokost, får bedre karakterer.» Kanskje hjelper frokosten. Kanskje har de som spiser frokost, også sovet lenger. Tre spørsmål hjelper deg:

- Kan det være omvendt, at B fører til A?
- Kan en tredje ting stå bak begge?
- Er det nok data til at det ikke er flaks?

Vil du vite om noe er en årsak, må du som regel endre det selv og se hva som skjer. Det var derfor støpselet ble dratt ut.

### Grafen skal ikke lyve

Sett den uavhengige variabelen bortover og den avhengige oppover, med navn og enhet på begge aksene. Tegn målingene som punkter, og legg kurven *mellom* dem. En strek som svinger innom hvert eneste punkt, tegner målefeilene dine. Se også etter hvor aksen begynner. En søyle på 412 ser dobbelt så høy ut som en på 406 hvis aksen starter på 400.

Stikker ett punkt seg ut, skal det stå der. Finner du ut hvorfor det ble galt, kan du la det være utenfor beregningen, men da skriver du at du gjorde det og hvorfor.`
  ], oppg: [
    { grad: 1, sp: "Er dette en tilfeldig eller en systematisk feil?\na) Vekta viser 0,3 gram når den er tom.\nb) Du trykker på stoppeklokka litt for tidlig noen ganger og litt for sent andre ganger.\nc) Linjalen er slitt, så den første millimeteren mangler.\nd) Vinden rister i termometeret mens du leser av.", svar: "a) systematisk  b) tilfeldig  c) systematisk  d) tilfeldig" },
    { grad: 2, sp: "Fem elever måler høyden på den samme flaggstanga med hver sin metode: 8,1 m, 7,9 m, 8,4 m, 8,0 m og 8,1 m. Finn gjennomsnittet, usikkerheten og den relative usikkerheten.", svar: "Gjennomsnitt: 40,5 : 5 = 8,1 m.\nUsikkerhet: (8,4 − 7,9) : 2 = 0,25 m, som vi runder til 0,3 m.\nSvar: (8,1 ± 0,3) m.\nRelativ usikkerhet: 0,3 : 8,1 = 0,037, altså rundt 4 %." },
    { grad: 3, sp: "Hvor bred kilen på kartet er, avhenger av avstanden. Med ± 2 grader er den 250 meter bred på 3,6 kilometers avstand. Omtrent hvor bred er den på 7,7 kilometer, der Storholmen ligger? Hva kan Eirin gjøre for å finne ut *hvor langt unna* støykilden er?", svar: "Bredden øker like mye som avstanden: 250 · 7,7 : 3,6 ≈ 535 meter.\nHun må måle retningen fra to steder. Der de to linjene krysser hverandre, er kilden. (Styrken på signalet alene er ikke nok, for hun vet ikke hvor sterk senderen er.)" },
    { grad: 4, sp: "En avis skriver: «Kommuner med mange tannleger har flere hull i tennene. Bør vi si opp tannlegene?» Finn to forklaringer på sammenhengen, og forklar hvordan du kunne undersøkt hvilken som stemmer.", svar: "1. Omvendt årsak: Der folk har mange hull, trengs det flere tannleger.\n2. Bakenforliggende faktor: Der det er mange eldre, er det både flere hull og flere tannleger.\nEn tredje mulighet er at flere tannleger *finner* flere hull.\nUndersøke: Sammenlign kommuner med like mange eldre. Se også på rekkefølgen: Kom tannlegene før eller etter hullene?" },
    { grad: 5, sp: "En klasse måler farten til lyd og får 351 ± 6 m/s. Tabellverdien ved den temperaturen er 340 m/s. Læreren sier: «Resultatet deres er presist, men ikke nøyaktig.» Forklar hva læreren mener, og foreslå to systematiske feil som kan gi for *høy* verdi når man måler tida fra et klapp til ekkoet kommer.", svar: "Presist: Usikkerheten er liten (under 2 %), så målingene ligner på hverandre. Ikke nøyaktig: Området går fra 345 til 357, og 340 er utenfor. Da holder det ikke å skylde på tilfeldige feil.\nFart er strekning delt på tid. For høy fart kommer av for lang strekning eller for kort tid. Forslag: De målte avstanden til veggen for lang, for eksempel med slakt målebånd. Eller de startet klokka for sent hver gang fordi de reagerte på klappet, men stoppet den riktig fordi de forutså ekkoet." }
  ] },

  { navn: "Hva kan gå galt, og for hvem?", ferd: ["nfs-risiko"], antall: [2, 1, 1, 1, 1], inn: [
    `Før Eirin får gå ut av tettstedet, må hun på kurs. Utenfor husene i Ny-Ålesund går man ikke uten våpen og signalpistol, på grunn av isbjørn. Inne mellom husene er det omvendt: Der skal våpenet være tomt. En egen vakt ser etter bjørn, og når sirenen går, skal alle inn.

Reglene er skrevet av noen som har tenkt gjennom to spørsmål på forhånd: Hvor *sannsynlig* er det at dette skjer, og hvor *alvorlig* blir det? Det er det en **risikovurdering** er.

$$\\text{risiko} = \\text{sannsynlighet} \\cdot \\text{konsekvens}$$

Du trenger sjelden tall. En tavle holder. Eirin skal være med Hanna, som er biolog, ut til en holme i fjorden for å telle fugl. Sjøen er noen få grader varm. Slik ser tavla deres ut:`,
    { f: risikotavle([[2, 0, "våte føtter"], [2, 1, "skremme fugl\nfra reirene"], [1, 1, "motorstopp"], [1, 2, "falle i sjøen"], [0, 2, "isbjørn på\nholmen"], [0, 0, "myggstikk"]]), t: "Tavla før tiltak. Det røde må gjøres noe med før noen løsner fortøyningene." },
    `Legg merke til fuglene. Risikoen gjelder også det du undersøker. Skremmes en fugl av reiret i kulda, kan eggene være kalde før den er tilbake. Hanna har tillatelse til å gå i land, og i den står det hvor mange ganger og hvor lenge.

### Tiltak har en rekkefølge

Folk begynner ofte med redningsvesten. Den bør komme til slutt, for den hjelper først når noe alt har gått galt.`,
    { f: lapper([["1. fjern", "Tell fra land med teleskop, så ingen må ut i båt.", "#cfe5c4"], ["2. bytt", "Bruk en større båt med to motorer.", "#e2ebc0"], ["3. skill", "Hold avstand til reirene, og gå bare langs stranda.", "#fbefb8"], ["4. rutiner", "Vind under 5 m/s. Si fra hvor dere er,\nog når dere er tilbake.", "#fbdcae"], ["5. utstyr", "Redningsdrakt, vest, radio og signalpistol.", "#f4c3b0"]], "Tiltakene i rekkefølge: fjerne faren, bytte til noe tryggere, skille folk fra faren, gode rutiner og til slutt verneutstyr"), t: "De øverste tiltakene virker uansett hva folk husker. De nederste virker bare når alle gjør det de skal." },
    `På skolelaben er trappa den samme. Kan forsøket gjøres med eddik i stedet for saltsyre, bytter du. Må det være saltsyre, bruker du lite og tynn. Så kommer avtrekksskap, orden på benken og til slutt briller og hansker.

### Å lese en flaske

Alt som er farlig, er merket. **Faremerket** viser hva slags fare det er. **H-setningene** sier hva som kan skje (H for *hazard*, fare), og **P-setningene** hva du skal gjøre (P for *precaution*, forholdsregel). Resten står i **sikkerhetsdatabladet**: førstehjelp, brann, søl og avfall.`,
    { f: F.bilde("faremerker", { navn: true }), t: "De ni faremerkene. De samme brukes i store deler av verden." },
    { tab: [["Saltsyre", "Slik er den merket"], ["konsentrert, 37 %", "H314 Gir alvorlige etseskader på hud og øyne. H335 Kan irritere luftveiene. H290 Kan være etsende for metaller."], ["fortynnet til 1 mol/L, rundt 3,6 %", "Bare H290. Under 10 % regnes den ikke som irriterende."]], t: "Samme stoff, ulik fare. Konsentrasjonen avgjør. Vernebriller hører med uansett, for et øye tåler lite." },
    { regel: "- **Etsende stoff på huden eller i øyet:** Skyll med lunkent vann i minst 30 minutter. Fortsett mens noen ringer.\n- **Brannskade:** Kjøl med lunkent vann i 20 minutter.\n- **Svelget noe farlig, eller i tvil:** Giftinformasjonen, 22 59 13 00, hele døgnet.\n- **Svelget knappcellebatteri eller livsfare:** Ring 113 med en gang.", navn: "Hvis noe går galt" },
    `### Avfallet er også en del av forsøket

Saltvann og sukkervann kan i vasken. Rester med kobber, sølv eller andre tungmetaller skal i dunken for tungmetaller, og organiske løsemidler i sin egen dunk. Renseanlegg er bygd for kloakk, og metallene går rett gjennom eller havner i slammet. Knust glass har en egen boks. Er du i tvil, spør læreren *før* du heller.

### Når det du undersøker, er mennesker

Skal du spørre folk om søvn, helse eller hva de spiser, er risikoen en annen: at noen blir lei seg, eller at svar kommer på avveie. Da gjelder tre regler:

- Folk skal vite hva du skal bruke svarene til, og de skal kunne si nei. Det heter **samtykke**.
- Spør aldri om mer enn du trenger, og samle inn uten navn når det går.
- Ta vare på svarene så bare dere ser dem, og slett dem når dere er ferdige.

Forsøk på dyr krever tillatelse fra Mattilsynet. På skolen gjør dere ikke forsøk der dyr kan ha det vondt.`,
    { eks: "Dere skal undersøke hvor fort et stearinlys brenner i luft med ulikt innhold av karbondioksid. Lag en kort risikovurdering for forsøket, som gjøres på skolen med lærer.", navn: "Mønstersvar: en risikovurdering", los: ["**Hva kan gå galt?** Brann i hår eller papir, varmt glass, søl av eddik i øyet.", "**Sannsynlighet og konsekvens:** Hår i flammen er litt sannsynlig og svært alvorlig (rødt). Varmt glass er svært sannsynlig og litt alvorlig (rødt). Eddik i øyet er lite sannsynlig og litt alvorlig (grønt).", "**Fjerne eller bytte:** Bruk telys i stedet for høye lys. Bruk husholdningseddik på 7 %.", "**Skille:** Ingenting brennbart nærmere enn en halv meter.", "**Rutiner:** Langt hår i strikk. Én tenner, og én har klokka. Glasset står i to minutter før noen tar i det.", "**Utstyr:** Vernebriller. Brannteppe og slokker er sjekket *før* vi starter.", "**Avfall:** Eddik og natron i vasken med mye vann. Lysstumper i restavfallet når de er kalde.", "**Etterpå:** Alt det røde er blitt gult eller grønt. Da kan vi begynne."] },
    `### Den som blir skadet, kan være en måling

Radiostillheten er også et tiltak mot risiko. Ingen blir syk av trådløst nett i Ny-Ålesund. Det som kan bli skadet, er en måling som folk over hele verden bruker, og den som skader den, merker det ikke. Slike farer er de vanskeligste å huske på. Derfor er regelen enkel, og den gjelder også dem som bare er innom på dagsbesøk.`
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på en H-setning og en P-setning? Gi et eksempel på hver, med egne ord.", svar: "En H-setning sier hva som er farlig, for eksempel at stoffet er svært brannfarlig. En P-setning sier hva du skal gjøre, for eksempel holde stoffet unna flammer eller bruke vernebriller." },
    { grad: 2, sp: "Sett hver fare i riktig rute på en risikotavle, og si om den er grønn, gul eller rød.\na) få papirkutt når du skriver rapport\nb) falle gjennom isen når du tar vannprøver i mars\nc) søle varm te på hånda", svar: "Det finnes ikke én fasit, men begrunnelsen må henge sammen. Eksempel:\na) litt sannsynlig, lite alvorlig: grønn\nb) litt sannsynlig, svært alvorlig: rød\nc) svært sannsynlig, litt alvorlig: rød, helt til koppen har lokk" },
    { grad: 3, sp: "På skolen skal dere løse opp kobbersulfat (H302 Farlig ved svelging, H318 Gir alvorlig øyeskade, H410 Meget giftig med langtidsvirkning for liv i vann). Hva betyr de tre setningene for hva du gjør før, under og etter forsøket?", svar: "Før: Ingen mat eller drikke på laben. Finn fram vernebriller og dunken for tungmetaller.\nUnder: Vernebriller hele tida, også når du bare ser på. Ikke smak, og vask hendene etterpå.\nEtter: Alle rester i dunken for tungmetaller, også skyllevannet fra første skylling. Ingenting i vasken, for kobber skader livet i vann selv i små mengder." },
    { grad: 4, sp: "En gruppe skriver: «Risikoen er lav, for vi bruker vernebriller.» Hva er galt med resonnementet, selv om vernebriller er lurt?", svar: "Brillene gjør skaden mindre hvis noe spruter, men faren er der fortsatt. Brillene kan dugge, tas av eller sitte dårlig, og de verner bare øynene. Gruppa har hoppet over de øverste trinnene: Kan stoffet byttes, kan mengden være mindre, kan det gjøres i avtrekksskap? Risikoen skal vurderes først uten utstyr, så med alle tiltakene." },
    { grad: 5, sp: "Hanna vil vite om fuglene på holmen blir skremt av at hun kommer. Lag en plan for en undersøkelse som svarer på det *uten* å gjøre skaden større. Ta med risiko for folk og fugl, og si når dere ville avbrutt.", svar: "Eksempel. Metode: Sett ut et viltkamera tidlig, før fuglene legger egg, og se hvor lenge de er borte fra reiret på dager med og uten besøk. Hanna drar likevel til holmen i jobben, så ingen ekstra turer trengs.\nMåle: minutter borte fra reiret. Sammenligne: dager med besøk og de samme klokkeslettene dagen før.\nRisiko for fugl: kalde egg og rovfugl som tar egg når reiret står tomt. Tiltak: høyst et kvarter i land, bare i mildt og tørt vær, gå samme vei hver gang.\nRisiko for folk: kaldt vann. Tiltak: to personer, redningsdrakt, vind under 5 m/s, avtalt tid tilbake.\nAvbryt: hvis fugler ikke er tilbake etter ti minutter, hvis været snur, eller hvis en isbjørn er sett i fjorden." }
  ] },
  { navn: "En modell av tolv reinsdyr", ferd: ["nfs-modellering"], antall: [1, 1, 1, 1, 2], inn: [
    `I 1978 ble 15 reinsdyr sluppet ut på Brøggerhalvøya, landet rundt Ny-Ålesund. Rein hadde ikke levd der på nesten hundre år. Ved den første tellingen fant de tolv. Det var rikelig med mat og ingen rovdyr av betydning, og flokken vokste. I 1993 talte Norsk Polarinstitutt 360 dyr.

Hva ville du spådd for 1994?

En **modell** er en forenkling du kan regne på. Den enkleste modellen for en flokk som har det godt, sier at den vokser med en fast andel hvert år. Fra 12 til 360 er 30 ganger så mange på 15 år. Hvilken **vekstfaktor** gir det? Prøv deg fram: $1{,}2^{15} \\approx 15$, det er for lite. $1{,}3^{15} \\approx 51$, det er for mye. $1{,}25^{15} \\approx 28$, og det er nær nok. Flokken vokste altså med rundt 25 % i året.`,
    { f: F.kode(["rein = 12", "for aar in range(1979, 1994):", "    rein = rein * 1.25", "print(aar, round(rein))"], { ut: ["1993 341"] }), t: "Modell 1. Løkka går én gang for hvert år fra 1979 til og med 1993. Siste tall i range er ikke med." },
    `Les programmet som en oppskrift. **Startverdien** er 12. **Løkka** gjentar den innrykkede linjen én gang for hvert år. Linjen «rein = rein · 1.25» ser rar ut som likning, men er en ordre: Regn ut det til høyre, og legg svaret tilbake i *rein*. Til slutt skrives året og antallet, rundet av til hele dyr.`,
    { f: reingraf(), t: "Punktene er talt av Norsk Polarinstitutt. Kurven er modell 1. Så langt ser det bra ut." },
    `Modellen gir 341, og tellingen ga 360. Det er bare 5 % feil. Punktene ligger litt over kurven underveis, men formen er riktig. Modellen er laget av fire linjer og treffer femten år med ekte dyr. Det er lett å bli forelsket i en slik modell.

### Vinteren den ikke visste om

La løkka gå ett år til. Modellen sier 426. Våren 1994 fant de 78.`,
    { f: reingraf({ til: 1994 }), t: "Det samme programmet, ett år for langt." },
    `Høsten og vinteren 1993 var uvanlig mild på Brøggerhalvøya. Det regnet på snøen, og så frøs det. Et lag av is la seg over plantene, og reinen kom ikke gjennom. Mange sultet, og noen gikk derfra.

Modellen regnet ikke feil. Den regnet riktig på en verden der ingenting endrer seg. Alt en modell tar for gitt, kalles **antakelser**, og denne har flere: at maten aldri tar slutt, at alle vintrer er like, og at ingen dyr kommer eller går. En modell gjelder bare så lenge antakelsene gjør det. Det er **gyldighetsområdet** dens.

### Et tak på veksten

Den første antakelsen er lett å rette på. Et område har mat til et visst antall dyr, og det kalles **bæreevnen**, $K$. Når flokken er liten, vokser den nesten som før. Jo nærmere den kommer $K$, desto mindre blir veksten:

$$\\text{vekst} = r \\cdot N \\cdot \\left(1 - \\frac{N}{K}\\right)$$

Her er $N$ antallet dyr og $r$ vekstraten, 0,25. Parentesen er bremsen. Er flokken liten, er den nesten 1. Er flokken på bæreevnen, er den 0, og veksten stopper. Er flokken *større* enn bæreevnen, blir den negativ, og flokken minker.`,
    { f: F.kode(["rein = 78", "r = 0.25", "K = 135", "for aar in range(1995, 2027):", "    vekst = r * rein * (1 - rein / K)", "    rein = rein + vekst", "    if aar % 8 == 2:", "        print(aar, round(rein))"], { ut: ["2002 124", "2010 134", "2018 135", "2026 135"] }), t: "Modell 2 starter etter krasjet. aar % 8 er resten når årstallet deles på 8, så bare hvert åttende år skrives ut." },
    { f: reingraf({ tak: true }), t: "Modell 2 mot tellingene fram til 2026." },
    `Hvor kommer 135 fra? Det er omtrent gjennomsnittet av tellingene etter 1994. Da er det ikke så rart at modellen ender der. En modell som er *stilt inn* etter noen tall, blir ikke prøvd av de samme tallene. Skal du **validere** den, trenger du målinger den ikke har sett.

Og se på grafen: Modellen sier 135 hvert år, mens tellingene hopper mellom 54 og 205. Nivået treffer den. Hvert enkelt år bommer den på, fordi antakelsen om like vintrer står der fortsatt.

### Legge til flaks og uflaks

Vi vet ikke hvilke vintrer som får is. Vi kan likevel la programmet trekke lodd: Hvert år er det 20 % sjanse for en isvinter som tar 40 % av flokken. Tallene er våre egne antakelser, valgt for å prøve ideen.`,
    { f: F.kode(["import random", "random.seed(7)", "rein = 78", "for aar in range(1995, 2027):", "    rein = rein + 0.35 * rein * (1 - rein / 200)", "    if random.random() < 0.2:", "        rein = rein * 0.6", "    if aar % 8 == 2:", "        print(aar, round(rein))"], { ut: ["2002 80", "2010 61", "2018 129", "2026 117"] }), t: "Modell 3. random.random() gir et tilfeldig tall mellom 0 og 1. Tallet i seed bestemmer hvilken rekke av tilfeldigheter du får, så du kan kjøre den samme om igjen." },
    `Bytt ut 7 med 1 eller 3, og historien blir en annen. Derfor gir en slik modell aldri «svaret for 2026». Kjører du den tusen ganger, får du vite hvor *ofte* flokken havner under 60. Værvarselet lages på samme måte: Den samme modellen kjøres mange ganger med litt ulik start, og «70 % sjanse for regn» betyr at det regnet i omtrent sju av ti.`,
    { regel: "1. **Startverdi:** Hvor begynner vi?\n2. **Regel:** Hva skjer i hvert steg?\n3. **Antakelser:** Hva tar vi for gitt? Skriv dem ned.\n4. **Kjør og sammenlign** med målinger modellen ikke er laget av.\n5. **Vurder:** Hvor treffer den, hvor bommer den, og hvorfor?\n6. **Forbedre** én ting om gangen.", navn: "Å lage og prøve en modell" },
    { eks: "En modell er laget av tellingene fra 1978 til 1988, da flokken gikk fra 12 til 135. Hva spår den for 1993, og hva lærer vi av det?", los: ["Fra 12 til 135 er $135 : 12 = 11{,}25$ ganger så mange på 10 år.", "Vekstfaktoren er 1,274, for $1{,}274^{10} \\approx 11{,}25$.", "Fem år til: $135 \\cdot 1{,}274^5 \\approx 453$ dyr i 1993.", "Tellingen ga 360. Modellen bommet med nesten 100 dyr, altså 26 %.", "**Hva vi lærer:** Veksten hadde alt begynt å avta *før* isvinteren. Det kan tyde på at maten begynte å bli knapp. Modell 1 skjulte det, fordi den var laget av alle tallene, også 1993."] },
    `### Klimamodeller er slektninger

En klimamodell er langt større. Den deler jorda i millioner av ruter og regner på luft, hav, is og stråling i hver av dem. Men spørsmålene er de samme. Hva er startverdien? Hvilke regler gjelder? Hva er antatt om framtida? For utslippene vet ingen, og derfor kjøres modellen med flere **scenarioer**. Den blir prøvd ved å la den starte i 1850 og se om den treffer det som er målt siden. Sier noen «det er bare en modell», er det et godt svar å spørre: Hvor er den prøvd, og hvor mye bommet den?`
  ], oppg: [
    { grad: 1, sp: "Hva skriver programmet?", f: F.kode(["kopper = 80", "for time in range(3):", "    kopper = kopper / 2", "print(kopper)"]), svar: "10.0. Løkka går tre ganger: 80, 40, 20, 10. Divisjon gir alltid desimaltall i Python, derfor 10.0." },
    { grad: 2, sp: "Bruk formelen for vekst med $r = 0{,}25$ og $K = 135$.\na) Hvor stor er veksten når $N = 27$?\nb) Hvor stor er den når $N = 135$?\nc) Hva skjer når $N = 200$?", svar: "a) 0,25 · 27 · (1 − 27/135) = 6,75 · 0,8 = 5,4 dyr.\nb) 0. Bremsen er helt på.\nc) 0,25 · 200 · (1 − 200/135) ≈ 50 · (−0,48) ≈ −24. Flokken minker med 24 dyr." },
    { grad: 3, sp: "Skriv et program for en kopp kakao på 80 °C i et rom på 20 °C. Hvert minutt minker forskjellen til rommet med 10 %. Skriv ut temperaturen etter 10 minutter.", svar: "Eksempel:\nT = 80\nfor minutt in range(10):\n    T = T - 0.1 * (T - 20)\nprint(round(T, 1))\n\nSvaret er 40.9. (Forskjellen er 60 · 0,9¹⁰ ≈ 20,9 grader, pluss 20.)" },
    { grad: 4, sp: "To grupper har laget hver sin modell for reinen. Gruppe A treffer alle tellingene fra 1978 til 2026 nøyaktig, med en formel som har 49 tall de har stilt inn. Gruppe B har to tall og treffer omtrent. Hvilken modell ville du brukt til å si noe om 2030? Begrunn.", svar: "Gruppe B. Med 49 tall for 49 tellinger kan formelen treffe hva som helst, også tilfeldighetene. Den har lært svarene utenat og vet ingenting om et nytt år (det kalles overtilpasning). Gruppe Bs modell er enklere, og begge tallene betyr noe: hvor fort flokken vokser og hvor mange det er plass til. Best er det å prøve begge på tellinger de ikke har sett." },
    { grad: 5, sp: "Utvid modell 2 så isvintrer blir vanligere utover i tida, for eksempel fordi det regner oftere om vinteren når det blir varmere. Skriv ned antakelsene, og forklar hvordan du ville prøvd om modellen er noe verdt.", svar: "Eksempel: Bytt linjen med loddtrekningen ut med\nsjanse = 0.1 + 0.005 * (aar - 1995)\nif random.random() < sjanse:\n    rein = rein * 0.6\n\nAntakelser: Sjansen starter på 10 % og øker med et halvt prosentpoeng i året. Hver isvinter tar 40 %, uansett hvor mange dyr det er. Varmere somrer gir ikke mer mat (det er tvilsomt, for det gjør de).\nPrøve: Kjør modellen mange ganger og sammenlign hvor *ofte* flokken faller mye, med hvor ofte det skjedde i tellingene. Finn værdata for regn om vinteren og se om fallene kommer de samme årene. Holder en bort de siste ti årene mens en stiller inn modellen, kan de brukes til prøven." }
  ] },
  { navn: "En egen undersøkelse, fra spørsmål til rapport", km: "KM13876 KM13877 KM13879", inn: [
    `Du skal gjøre en undersøkelse selv i løpet av året, med et spørsmål du velger. Her følger vi en fra start til slutt. Den er laget for boka av «Aksel i 1STB», og målingene er slike man pleier å få. Alt han bruker, er en lampe og en telefon.

### 1 Finn et spørsmål som er passe stort

Aksel starter med noe Eirin også lurer på: Hvor mye svakere blir et signal når du kommer lenger unna? Radiosignaler er vanskelige å måle hjemme. Men lys er samme slags bølger, og telefoner har lysmåler. Han skriver ned tre forslag og stryker to:

- «Hvordan virker lys?» Strøket. For stort, og kan ikke måles.
- «Er lys fra LED bedre enn dagslys?» Strøket. «Bedre» er ikke bestemt.
- «Hvordan avtar lysstyrken med avstanden fra en lyspære?» Denne.

**Hypotese:** Lyset sprer seg ut i alle retninger. Dobbelt så langt unna må det dekke en flate som er *fire* ganger så stor. Da bør lysstyrken bli en firedel når avstanden dobles.`,
    { f: luksoppsett(), t: "Oppsettet. Pæra og lysmåleren står i samme høyde, og rommet er mørkt." },
    `### 2 Lag en plan andre kan følge

**Endrer:** avstanden fra midten av pæra til telefonen: 20, 40, 60, 80 og 100 cm.
**Måler:** lysstyrken i lux, med en gratis lysmåler-app.
**Holder likt:** samme pære (LED uten skjerm), samme telefon, samme vinkel, gardinene trukket for.
**Gjentar:** tre målinger på hver avstand. Han flytter telefonen bort og tilbake mellom hver, for ellers måler han bare hvor stødig bordet er.
**Risiko:** Pæra blir varm, så han tar ikke på den med en gang. Han ser ikke rett inn i den på kort avstand. Ledningen ligger ikke der noen går i mørket.

### 3 Gjør en prøverunde

Prøverunden tok ti minutter og viste to ting. Skjermen på telefonen lyste på veggen, så han skrudde ned lysstyrken på den. Og på 10 cm viste appen det samme hele tida: Sensoren var mettet. Derfor starter han på 20.

### 4 Mål, og skriv ned alt`,
    { tab: [["Avstand", "Tre målinger (lux)", "Snitt ± usikkerhet"], ["20 cm", "1580 · 1610 · 1580", "1590 ± 15"], ["40 cm", "401 · 398 · 413", "404 ± 8"], ["60 cm", "186 · 181 · 185", "184 ± 3"], ["80 cm", "107 · 105 · 109", "107 ± 2"], ["100 cm", "70 · 71 · 69", "70 ± 1"]], t: "Målingene er laget for boka." },
    `### 5 Sammenlign med modellen

Er hypotesen riktig, skal lysstyrken $E$ følge formelen $E = \\frac{k}{r^2}$, der $r$ er avstanden i meter og $k$ et tall som hører til pæra. Aksel finner $k$ fra målingen på 40 cm: $404 \\cdot 0{,}4^2 \\approx 64{,}6$. Han runder til 64 fordi det passer best på de tre første punktene, og tegner kurven.`,
    { f: luksgraf(), t: "Punktene ligger på kurven. Nesten." },
    { tab: [["Avstand", "Målt", "Modellen", "For mye"], ["20 cm", "1590", "1600", "−10"], ["40 cm", "404", "400", "4"], ["60 cm", "184", "178", "6"], ["80 cm", "107", "100", "7"], ["100 cm", "70", "64", "6"]], t: "Grafen så fin ut. Tabellen avslører et mønster." },
    `Fra 40 cm og utover er målingene alltid litt *for høye*, med omtrent seks lux. På 1 meter er det 9 %, og usikkerheten er bare 1 lux. Det kan ikke være tilfeldige feil, for da ville noen vært for lave. Noe legger til omtrent like mye lys hver gang.

### 6 Let etter feilen med et forsøk til

Mange rapporter slutter her, med «feilkilder kan være at rommet ikke var helt mørkt». Aksel går et skritt videre. Han skrur av lampa: 0 lux. Rommet er mørkt nok. Så henger han et svart teppe over den hvite veggen bak telefonen og måler på 1 meter igjen. Nå får han 65 lux.

Lyset kom fra veggen. Det gikk fra pæra, traff den hvite malingen og ble kastet tilbake på telefonen. Feilkilden er ikke lenger en gjetning. Den er funnet, målt og forklart.`,
    { f: rapportfig(), t: "Delene i en rapport." },
    { les: "Lysstyrke og avstand", tekst: "**Spørsmål.** Hvordan avtar lysstyrken med avstanden fra en lyspære? Hypotesen var at den blir en firedel når avstanden dobles, fordi lyset fordeles på en flate som er fire ganger så stor.\n\n**Metode.** En LED-pære uten skjerm sto på et bord i et mørkt rom. En telefon med lysmåler-app ble plassert 20, 40, 60, 80 og 100 cm fra midten av pæra, i samme høyde og rettet mot den. Hver avstand ble målt tre ganger, og telefonen ble flyttet bort mellom målingene.\n\n**Resultat.** Se tabell 1 og figur 1. Fra 20 til 40 cm falt lysstyrken fra 1590 ± 15 til 404 ± 8 lux, og fra 40 til 80 cm til 107 ± 2 lux.\n\n**Drøfting.** Resultatene støtter hypotesen: 1590 delt på 404 er 3,9, og 404 delt på 107 er 3,8. Begge er litt mindre enn 4. Fra 40 cm og utover lå målingene 4 til 7 lux over modellen. Med et svart teppe over den hvite veggen falt målingen på 1 meter fra 70 til 65 lux. Det meste av avviket skyldes altså lys kastet tilbake fra veggen. Appen er ikke kalibrert, så tallene i lux kan være feil, men det har lite å si når vi sammenligner målinger med samme telefon.\n\n**Konklusjon.** Mellom 20 og 100 cm avtar lysstyrken fra pæra med kvadratet av avstanden, innenfor noen få prosent. Vi vet ikke om det gjelder tettere på, der pæra ikke lenger kan regnes som et punkt.", av: "Aksel, 1STB (eksempel laget for boka)" },
    { regel: "- **Begrunnet valg:** Leseren skjønner hvorfor avstandene, antallet målinger og metoden ble som de ble.\n- **Tall i drøftingen:** «litt mindre enn 4», «4 til 7 lux», ikke «omtrent som ventet».\n- **Feilkilder som har virket inn**, med retning og størrelse. «Vi kan ha målt feil» gjelder alltid og sier derfor ingenting.\n- **Konklusjon som holder seg til dataene**, og som sier hvor de slutter.", navn: "Det som løfter en rapport" },
    `### Velg ditt eget spørsmål

Start med noe du har lagt merke til. Hvorfor fryser vannpytten på fortauet før den i gresset? Hvilken brødskive blir først hard? Hvor lenge holder telefonen en samtale i en kald lomme? Gjør det om til *hvordan påvirker A størrelsen B*, og sjekk at du kan måle B med det du har.`,
    { gjor: "**Forslag som går hjemme eller på skolen, uten farlige stoffer:**\n\n1. Hvordan påvirker temperaturen hvor fort en brusetablett løser seg? (Vann under 50 grader.)\n2. Hvordan påvirker fallhøyden hvor høyt en ball spretter? (Film i sakte film.)\n3. Hvordan påvirker mengden salt hvor fort isen smelter? (Vekt og isbiter.)\n4. Hvordan påvirker underlaget hvor mye lyd fra et ur som slipper gjennom? (Lydmåler-app.)\n\n**Før du starter:** Lever en halv side med problemstilling, variabler, metode og risikovurdering. Læreren skal ha sagt ja. Gjør en prøverunde.\n\n**Mens du holder på:** Skriv ned alt med en gang, også det som går galt, med dato og klokkeslett.\n\n**Avfall:** Alt i forslagene kan i vasken eller restavfallet.", navn: "Undersøkelsen din" }
  ], oppg: [
    { grad: 1, sp: "Hvilken av de tre variablene er det?\na) lysstyrken i lux\nb) hvilken pære som brukes\nc) avstanden til pæra", svar: "a) avhengig  b) kontrollvariabel  c) uavhengig" },
    { grad: 2, sp: "Modellen til Aksel er $E = \\frac{64}{r^2}$, med $r$ i meter. Hvor mange lux gir den på 50 cm og på 2 meter?", svar: "50 cm: 64 : 0,25 = 256 lux.\n2 meter: 64 : 4 = 16 lux." },
    { grad: 3, sp: "Hvorfor så Aksel ikke feilen i grafen, men i tabellen med forskjeller? Hva sier det om å bare vise en graf som «ser bra ut»?", svar: "Grafen går fra 0 til 2000 lux. Et avvik på 6 lux er da tynnere enn streken. Når man trekker modellen fra målingene, blir bare avviket igjen, og mønsteret synes. En graf som ser bra ut, kan altså skjule en systematisk feil. Det er lurt å se på forskjellene for seg." },
    { grad: 4, sp: "Her er en drøfting fra en annen gruppe: «Forsøket gikk bra. Feilkilder kan være at vi målte feil, at appen var unøyaktig eller at rommet ikke var mørkt. Resultatene stemte ganske godt med hypotesen.» Skriv den om så den blir god. Bruk tallene til Aksel.", svar: "Eksempel: «Lysstyrken falt til 1/3,9 da avstanden ble doblet fra 20 til 40 cm. Hypotesen sa 1/4, så resultatet støtter den. Fra 40 cm lå målingene 4–7 lux over modellen. Rommet var mørkt (0 lux med lampa av), så lyset må ha kommet fra pæra via noe annet, trolig den hvite veggen. Det gir for høye verdier, og mest i prosent langt unna. Appen kan vise feil nivå, men den feilen er lik i alle målingene.»\nForskjellen er at feilene har fått en retning, en størrelse og en grunn." },
    { grad: 5, sp: "Aksel vil bruke modellen sin til å finne avstanden til en fjern lampe: Han måler 4 lux og regner ut at den er 4 meter unna. Nevn minst tre ting som må være sant for at svaret skal være riktig. Hva betyr det for Eirin, som vil finne avstanden til det som roper?", svar: "Det må være den samme pæra (samme k), ingenting i veien, ingen flater som kaster lys tilbake, ikke annet lys i rommet, og avstanden må være innenfor det området modellen er prøvd på (den er prøvd til 1 meter).\nFor Eirin: Hun vet ikke hvor sterk senderen er. Et svakt rop kan komme fra en svak sender like ved eller en sterk langt unna. Styrken alene gir ikke avstanden. Hun trenger retninger fra to steder, eller styrken målt på to kjente avstander." }
  ] },

  { navn: "Test deg selv", km: "KM13876 KM13877 KM13878 KM13879", inn: [
    `Her står det ikke hvilken del oppgavene hører til. Å finne ut det er halve jobben. Les hele oppgaven, og spør deg selv hva slags spørsmål det er: om metode, om hvor sikkert noe er, om fare eller om en modell.`,
    { tab: [["Ser du …", "tenk på …"], ["«påvirker», «hva skjer hvis»", "variabler, kontroll, hypotese"], ["±, gjennomsnitt, flere målinger", "usikkerhet, systematisk eller tilfeldig feil"], ["to ting som følger hverandre", "omvendt årsak, bakenforliggende faktor"], ["«trygt», «farlig», H eller P", "sannsynlighet, konsekvens, tiltakstrappa"], ["en løkke eller en prognose", "startverdi, regel, antakelser, gyldighet"]] },
    { eks: "«Byen Vik byttet alle gatelysene i 2023. Året før var det 412 innbrudd, og året etter 371. Virket lysene?»", navn: "Slik tenker du når oppgaven ikke sier hva den handler om", los: ["**Hva slags spørsmål er det?** «Virket det» spør om en årsak. Da er det fristende å bare regne ut nedgangen, men tallet er ikke svaret.", "**Regn likevel, så du vet hva du snakker om:** $412 - 371 = 41$ færre, og $41 : 412 \\approx 10\\,\\%$.", "**Hvor mye svinger tallet vanligvis?** To år sier lite. Var det 380 i 2020 og 430 i 2021, er 371 innenfor det vanlige.", "**Kontroll:** Hva skjedde i nabobyen som ikke byttet lys? Falt det 10 % der også, var det noe annet.", "**Andre forklaringer:** flere politifolk, en gjeng som ble tatt, en ny måte å telle på.", "**Svar:** Tallene passer med at lysene hjalp, men viser det ikke. Jeg ville sett på flere år og på en by uten nye lys.", "Du trengte ikke vite noe om gatelys eller innbrudd. Du trengte kontroll, usikkerhet og bakenforliggende faktorer."] },
    `### Loggen: hvem er igjen?

I Ny-Ålesund går sommeren fort. Snøen er borte fra tunet, gjess spaserer mellom husene som om de eide dem, og sola har ikke vært nede siden april. Eirin har sluttet å legge merke til at det er natt når hun går hjem.

Hun har målt retningen morgen og kveld i tretten døgn og fått 138 grader hver gang. Så, natt til søndag 29. juni, er den 135. Neste kveld er den 141. Det som roper, har begynt å flytte på seg, men veldig sakte.

I mellomtiden har hun prøvd noe annet. En mottaker av et helt annet merke, som står i et kontor inne i Ny-Ålesund, ble satt på 2,45 gigahertz i en time. Den hørte ropene på de samme sekundene. To ulike mottakere kan ikke ha den samme feilen på det samme sekundet, og da er det i alle fall ikke antennene som innbiller seg noe.

Tormod har laget en liste på baksiden av et vaktskjema. Han mener at den som prøver å *finne* den skyldige, fort finner den han liker best. Det er tryggere å stryke. Et navn kan bare strykes når noe vi har målt, ikke kunne ha skjedd hvis det var den skyldige. «Det virker usannsynlig» er ikke nok.

Han har skrevet én regel til nederst på arket: Vi stryker *forklaringer*, ikke folk. Finner vi en telefon, er det telefonen som er funnet.

Skriv av lista, og før den selv gjennom året. Tre er alt strøket.`,
    mistenkt([["-Mikrobølgeovnen", "samme frekvens", "ropte uten strøm"], ["-Feil i mottakeren", "ingen andre klaget", "en annen mottaker hører det samme"], ["-Folks telefoner", "bruker 2,4 GHz", "retningen var lik i 13 døgn"], ["Sola", "flest rop når den står høyt", ""], ["Satellitt eller fly", "mange av dem sender", ""], ["Mobilmasta", "sender hele tida", ""], ["Skip og båter", "cruiseskip kommer om sommeren", ""], ["Glemt måle-instrument", "sto i ro og går på klokke", "hvorfor flytter det seg nå?"]]),
    `Legg merke til kolonnen «taler for». Alle som står på lista, har noe der. Det er derfor de står på lista, og det er derfor kolonnen ikke avgjør noe. Mikrobølgeovnen hadde den sterkeste grunnen av alle, den samme frekvensen, og var uskyldig.

En god test er en som gir *ulikt* svar for ulike mistenkte. Å telle rop én gang til skiller ikke mellom sola og et måleinstrument med solcelle, for begge følger dagen. Å se på hva slags signal det er, skiller med én gang. Det er det neste de gjør.`
  ], oppg: [
    { grad: 1, sp: "En gruppe måler pulsen etter 0, 1, 2 og 3 minutters hvile. Hva er den uavhengige variabelen, og hva bør holdes likt?", svar: "Uavhengig: hviletiden. Likt: samme person eller like mange personer på hver tid, samme aktivitet før, samme måte å måle på, samme stilling mens de hviler." },
    { grad: 2, sp: "Et termometer viser 1,5 °C i en blanding av is og vann, der temperaturen skal være 0 °C. Du måler sjøvannet til 5,3 °C med det samme termometeret. Hva er trolig riktig temperatur, og hva slags feil er dette?", svar: "Trolig 5,3 − 1,5 = 3,8 °C, hvis termometeret viser like mye feil overalt. Det er en systematisk feil. Prøven i isvann var en måte å finne den på." },
    { grad: 3, sp: "En bestand på 200 par minker med 5 % i året. Regn ut hvor mange det er etter tre år. Hva er antakelsen som gjør svaret usikkert?", svar: "200 · 0,95³ = 200 · 0,857 ≈ 171 par. Antakelsen er at nedgangen er like stor hvert år. En hard vinter, en sykdom eller en god sommer kan endre det." },
    { grad: 3, sp: "To målinger av den samme breen sier at den minker med 12 ± 4 meter i året og 17 ± 3 meter i året. Kan du si at breen minker fortere nå enn før?", svar: "Den første går fra 8 til 16, den andre fra 14 til 20. De overlapper (14 til 16), så nei. Det *kan* være slik, men disse målingene viser det ikke." },
    { grad: 4, sp: "Tormod skriver «folks telefoner» på lista over dem som er ute. Kasper protesterer: «Retningen var lik i 13 døgn, men en telefon kan ha ligget glemt i en koffert.» Har han rett? Hva ville du gjort for å avgjøre det?", svar: "Han har rett i at en *glemt* telefon ligger stille. Det er en annen hypotese enn telefoner folk går med. Den kan prøves: En telefon som ligger glemt, går tom for strøm etter noen dager, og ropene hadde alt vart i 33 døgn. Den kan heller ikke begynne å flytte på seg etter 28. juni. Hypotesen står altså svakt, men av andre grunner enn dem Tormod skrev." },
    { grad: 5, sp: "Se på lista over mistenkte. Velg én som er igjen, og skriv: hva du venter å se hvis den er skyldig, hva som ville felt den, og hvilken måling du ville gjort først. Hvilken av de fem ville du undersøkt først, og hvorfor?", svar: "Eksempel, sola: Er den skyldig, skal støyen være jevn eller tilfeldig og komme fra retningen til sola, som flytter seg rundt hele himmelen i løpet av døgnet. Det som feller den, er at retningen var 138 grader både morgen og kveld. (Da er sola alt nesten ute, selv om ropene følger dagen.)\nEksempel, satellitt: Den flytter seg over himmelen på noen minutter, så retningen skal skifte fra rop til rop.\nRekkefølgen bør følge hvor billig testen er, og hvor mye den kan utelukke. Å se *hva slags* signal det er, sier noe om alle fem på en gang." }
  ] }
  ],
  sam: ["En **problemstilling** er et avgrenset spørsmål. En **hypotese** er et mulig svar som kan vise seg å være galt.", "Endre én ting, mål én ting, hold resten likt, og ha en kontroll.", "Resultater støtter eller svekker en hypotese. En **teori** binder sammen mange uavhengige spor.", "Tilfeldige feil blir mindre med flere målinger. **Systematiske feil** må du finne ved å tenke.", "Oppgi alltid usikkerheten. Overlapper to områder, kan du ikke påstå at det er forskjell.", "At to ting følger hverandre, betyr ikke at den ene er årsaken.", "**Risiko** er sannsynlighet og konsekvens sammen. Fjern faren først, og ta verneutstyret til slutt.", "En modell gjelder så lenge **antakelsene** gjør det. Prøv den på tall den ikke har sett."],
  samf: flytkort([["undring", "#dbe8f5"], ["hypotese", "#dbe8f5"], ["test", "#dcead4"], ["resultat\n± usikkerhet", "#fdf0c8"], ["støtter eller\nsvekker", "#f6dccb"]], { alt: "Fra undring til hypotese, test, resultat med usikkerhet, og til slutt støtter eller svekker" })
}
]);
}
