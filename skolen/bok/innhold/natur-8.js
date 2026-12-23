/* Naturfag 8: «Vraket på 38 meter». Fire elever i 8B ved Tangnes skole får følge undersøkelsen av et skipsvrak gjennom skoleåret 2026–2027.
   Skipet DS «Hauktind», fjorden, stedet og menneskene er funnet på (boka sier det selv under «Slik bruker du boka»). Korrosjonen, artene, dybden, kjemien og teknologien er fakta.
   Skipet: bygd 1897, 48,2 m langt, 412 brt. Avgikk fra Bergen søndag 9.2.1919, storm over Vestfjorden onsdag 12.2, sank fredag 14.2.1919 i skumringen. Sjøforklaring tirsdag 18.2.1919.
     15 om bord, 13 berget. Fyrbøter Anton Lian og lettmatros Peder Moe ble aldri funnet. Konklusjonen i 1919: «antagelig en mine».
   Undersøkelsen: sonar onsdag 3.6.2026 · første dykk med ROV torsdag 10.9 · prøver torsdag 15.10 · syretest 12.11 · mikroskop 14.1.2027 · livet på vraket 18.2 · klar sikt 11.3 · skiferbiten 15.4 · fotogrammetri 20.5 · rapporten torsdag 10.6.2027.
   LØSNINGEN (bare i kapittel 8, og ordet står ikke noe annet sted): lasten var KALSIUMKARBID til gruvelampene. Sjøvann trengte inn i luka i stormen, CaC2 + 2 H2O -> C2H2 + Ca(OH)2,
     og lykta til Moe tente gassen (acetylen). Spor: hvitløkslukten (forurensning i teknisk acetylen), «lys til gruverne», den sotende flammen på vannet (k1) · den hvite klumpen er for tung for stearin, og mest kalsium (k2)
     · syretesten: kalk utenpå, lesket kalk inni, og den lages når brent kalk eller «noe annet» møter vann (k3) · klumpen er ikke laget av levende (k4) · platene er bøyd ut og kjelen er hel (k6) · bladavtrykket i kullet fra Svalbard knytter vraket til «Hauktind» (k7) · fatlokket (k8).
   Forsiden, baksiden, ordlista og kapittelnavnene røper ikke løsningen. Tegnesakene deles gjennom BOKER["natur-8"].v. Kapittel 1 står her, resten i natur-8b.js … natur-8h.js. */
{
const S = "var(--ink)", SJO = "#3d84a8", DYP = "#123a50", BLEK = "#e6f0f4", RUST = "#b4582a", KALK = "#f3efe2", GUL = "#eeb43a", GRONN = "#3f8a57", ROD = "#c4402f", BLA = "#2d6db3", GRA = "#8b96a0", BUNN = "#b9a98a", KULL = "#2c2e36";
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

/* ---------- Vraket sett fra siden ---------- */
const nummer = (x, y, n, tx, ty) => (tx ? strek(`M${x} ${y}L${tx} ${ty}`, "#fff", 4.4) + strek(`M${x} ${y}L${tx} ${ty}`, S, 2) : "") + C(x, y, 15, "#fff", 2.2) + TX(x, y + 6.5, n, { s: 18, v: 700 });
// Skroget: baugen til venstre. o.garn: gammelt garn over åpningen, o.ut: platene vises (bøyd ut), o.hel: skipet slik det var
const skrog = (o = {}) => {
  const farge = o.hel ? "#5d3b34" : "#7b5a48", dekk = o.hel ? 0 : 1;
  let u = P("M62 176C120 192 200 200 320 200H520C580 199 620 192 660 178C656 214 640 244 612 262H132C100 246 74 214 62 176Z", farge);
  u += strek("M70 196C140 212 220 218 330 218H520C580 217 624 210 655 198", "#00000055", 1.6) + strek("M100 238C200 244 400 244 634 240", "#00000040", 1.4);
  u += P("M626 262C640 262 652 256 656 246L668 246V286H658L650 266H600Z", farge) + E(640, 272, 5, 15, "#a98f58", 1.8);
  u += P("M306 200V158H404V200Z", o.hel ? "#efe9da" : "#8c8272") + R(316, 128, 74, 30, o.hel ? "#efe9da" : "#8c8272", 2) + seri(3, i => R(324 + i * 21, 136, 14, 13, "#22343f", 1, 1.4)) + seri(4, i => C(322 + i * 22, 180, 5.5, "#22343f", 1.4));
  u += P("M508 199V174H606V194", o.hel ? "#efe9da" : "#8c8272") + seri(3, i => C(528 + i * 26, 186, 5, "#22343f", 1.4));
  u += o.hel ? P("M430 199V104H466V199Z", "#2f3138") + R(430, 116, 36, 14, "#c4402f", 0, 1.6) : G(474, 214, 1, P("M0 -14L88 34L80 60L-10 10Z", "#3a3c42") + E(84, 47, 6, 14, "#1f2024", 1.8, S, 'transform="rotate(28 84 47)"'));
  u += o.hel ? strek("M150 190V52M546 176V70", S, 5) + strek("M150 60L306 130M150 60L74 178M546 78L466 112M546 78L648 180", S, 1.3) + strek("M150 118L238 86", S, 4) : strek("M150 190V84", "#4a3a30", 7) + strek("M150 128L226 160", "#4a3a30", 4) + strek("M546 176L560 122", "#4a3a30", 5);
  if (!dekk) return u;
  // Åpningen i forskipet
  u += P("M186 199L178 214L190 222L182 240L200 250L214 262H262L276 250L268 236L282 224L274 210L284 200Z", "#0c1c26") + (o.last !== false ? seri(5, i => G(206 + i * 15, 252 - (i % 2) * 14, 1, R(-7, -10, 14, 19, "#8d4a28", 2, 1.5))) : "");
  if (o.ut) u += [["M186 199L168 184L176 176L198 197Z"], ["M178 214L150 210L154 200L184 206Z"], ["M182 240L156 252L152 242L184 230Z"], ["M284 200L306 178L314 186L288 206Z"], ["M282 224L312 220L310 232L276 234Z"], ["M276 250L300 266L290 272L266 258Z"]].map(([d]) => P(d, "#a8724e", 2)).join("");
  if (o.garn) u += `<g opacity=".85">` + seri(9, i => strek(`M${168 + i * 15} ${186 + (i % 2) * 5}C${172 + i * 14} 214 ${164 + i * 15} 238 ${172 + i * 14} 264`, "#cfd6c4", 1.5)) + seri(6, i => strek(`M166 ${194 + i * 13}C200 ${202 + i * 13} 250 ${190 + i * 13} 296 ${198 + i * 12}`, "#cfd6c4", 1.5)) + "</g>";
  u += seri(7, i => strek(`M${420 + i * 13} 199v${12 + (i * 7) % 11}`, "#c97a3b", 4)); // rustistapper
  return u;
};
const VRAKTING = [["åpningen i forskipet", 230, 150, 232, 206], ["hvite klumper", 128, 322, 206, 280], ["jernfat", 312, 322, 250, 260], ["rustistapper", 470, 150, 460, 200], ["liv på masta", 90, 92, 146, 116], ["dampkjelen", 398, 322, 398, 240], ["kullboksen", 350, 100, 362, 222], ["fatlokket", 216, 326, 238, 282]];
const vrakplan = (til = 1, o = {}) => {
  const H = 350, id = "vp" + til + (o.garn ? "g" : "") + (o.ut ? "u" : "");
  let u = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#79b0c8"/><stop offset="1" stop-color="#28607c"/></linearGradient></defs>` + R(0, 0, 700, H, `url(#${id})`, 6, 0) + P(`M0 276C60 268 120 270 180 272C300 276 420 268 540 270C600 272 660 262 700 266V${H}H0Z`, BUNN, 0) + skrog({ garn: o.garn, ut: o.ut });
  u += P("M0 290C80 278 160 276 260 284C380 290 520 276 700 282V" + H + "H0Z", "#c9ba9b", 0);
  if (til >= 2) u += [[196, 279, 11], [214, 283, 8], [230, 278, 6], [178, 284, 6]].map(([x, y, r]) => E(x, y, r * 1.3, r * .8, KALK, 1.6)).join("");
  if (til >= 5) u += seri(6, i => P(`M${146 + (i % 2) * 6} ${100 + i * 14}c${i % 2 ? 6 : -6} -8 ${i % 2 ? 14 : -14} -4 ${i % 2 ? 13 : -13} 3c0 6 ${i % 2 ? -8 : 8} 8 ${i % 2 ? -13 : 13} 5Z`, i % 3 ? "#f3e6d0" : "#ef9a4c", 1.4)) + seri(7, i => inn(F.dyr("torsk", { b: 60 }), 180 + (i % 4) * 34 - (i > 3 ? 14 : 0), 44 + Math.floor(i / 4) * 24 + (i % 2) * 9, 36, 22));
  if (til >= 6) u += E(398, 236, 30, 19, "#a9a49a", 2.2) + E(384, 236, 5, 17, "#8f8a80", 1.4);
  if (til >= 7) u += P("M344 246C348 230 356 226 364 230C372 234 372 244 374 248Z", KULL, 1.6);
  if (til >= 8) u += E(240, 284, 14, 5.5, "#8d4a28", 1.8);
  u += VRAKTING.slice(0, til).map(([, x, y, tx, ty], i) => nummer(x, y, i + 1, tx, ty)).join("");
  if (o.maal !== false) u += pil(330, 30, 64, 30, "#fff", 2.4) + pil(400, 30, 660, 30, "#fff", 2.4) + TX(365, 37, "48 m", { s: 20, f: "#fff" });
  return fig(700, H, u + R(0, 0, 700, H, "none", 6, 2), o.alt || `Vraket sett fra siden, 48 meter langt, på sandbunn. Baugen peker mot venstre. Merket av: ${VRAKTING.slice(0, til).map((x, i) => `${i + 1} ${x[0]}`).join(", ")}`, o.maks || 640);
};
/* ---------- Dybdekartet fra 3. juni 2026 ---------- */
const sonarkart = () => {
  const f = ["#f2c14e", "#d8cf6a", "#9fcf8a", "#62b79a", "#3a93a6", "#2c6b93", "#23467a"], r = terning(41);
  const kurve = (k, d) => `M-10 ${rd(60 + k * 58)}C90 ${rd(20 + k * 60 + d)} 190 ${rd(92 + k * 52)} 300 ${rd(58 + k * 58 + d)}S520 ${rd(30 + k * 60)} 720 ${rd(78 + k * 50 + d)}V420H-10Z`;
  let u = `<defs><clipPath id="sok8"><rect width="700" height="380" rx="6"/></clipPath></defs><g clip-path="url(#sok8)">` + R(0, 0, 700, 380, f[0], 0, 0) + f.slice(1).map((c, i) => P(kurve(i, i % 2 ? 14 : -10), c, 1.2, "#ffffff88")).join("");
  u += seri(26, () => { const x = r() * 700, y = r() * 380; return E(x, y, 6 + r() * 16, 4 + r() * 8, "#ffffff", 0, S, 'opacity=".12"'); });
  // skyggen og skipet, sett ovenfra
  u += G(392, 236, 1, P("M-112 4C-70 26 70 32 128 22L150 46C70 66 -60 54 -118 26Z", "#0e2233", 0, S, 'opacity=".55"') + P("M-120 0C-96 -18 -60 -22 90 -20C112 -18 120 -8 122 0C120 8 112 18 90 20C-60 22 -96 18 -120 0Z", "#f0a63c", 1.6) + P("M-80 -14L-64 -4L-74 6L-60 16L-34 14L-40 2L-30 -10L-46 -18Z", "#2c6b93", 1.2) + R(-10, -12, 34, 24, "#ffd98a", 2, 1.2) + E(40, 0, 7, 7, "#ffd98a", 1.2), -14);
  u += "</g>" + strek("M270 316L510 256", "#fff", 2.6) + strek("M267 306l6 20M507 246l6 20", "#fff", 2.6) + TX(392, 322, "48 m", { s: 22, f: "#fff", halo: DYP });
  u += R(560, 16, 124, 176, "#ffffffee", 4, 1.6) + TX(622, 40, "Dybde", { s: 18 }) + ["10 m", "15 m", "20 m", "25 m", "30 m", "35 m", "40 m"].map((t, i) => R(574, 50 + i * 19, 30, 19, f[i], 0, 1) + TX(614, 65 + i * 19, t, { s: 16, a: "start", v: 500 })).join("");
  return fig(700, 380, u + R(0, 0, 700, 380, "none", 6, 2), "Dybdekart over en del av fjorden. Fargene går fra gult på 10 meter til mørk blått på 40 meter. På det dype ligger en form som en båt, 48 meter lang, med en mørk skygge bak seg", 640);
};
/* ---------- Fjorden fra siden med båten og farkosten ---------- */
const dykket = () => fig(700, 330, R(0, 0, 700, 330, "#dcebf2", 6, 0) + P("M0 70H700V330H0Z", SJO, 0) + P("M0 150H700V330H0Z", "#2b6684", 0) + P("M0 230H700V330H0Z", "#1c4a63", 0) + P("M0 118C50 130 90 200 160 236C240 276 330 286 430 288C540 290 620 262 700 214V330H0Z", BUNN) + P("M0 118C-10 90 0 40 0 20C20 34 40 60 58 70C66 90 40 110 60 136Z", "#6f7b6a")
  + G(470, 66, 1, P("M-86 -14H78L60 20H-70Z", "#e8e3d6") + P("M-30 -14V-44H26V-14Z", "#fff") + R(-20, -36, 38, 12, "#22343f", 1, 1.4) + strek("M40 -14V-54L66 -40", S, 3)) + strek("M536 40C548 120 470 170 420 214C408 226 398 236 394 246", GUL, 3)
  + G(384, 254, 1, R(-22, -11, 44, 14, GUL, 4) + R(-18, 3, 36, 12, "#30363c", 2) + C(-18, 9, 4, "#fff", 1.4) + P("M-22 9L-92 -2V34Z", "#fff6c9", 0, S, 'opacity=".55"')) + G(140, 200, .3, skrog({ garn: true }), 3)
  + strek("M620 72V286", "#fff", 2.2) + pil(620, 200, 620, 282, "#fff", 2.4) + pil(620, 160, 620, 74, "#fff", 2.4) + TX(620, 188, "38 m", { s: 22, f: "#fff", halo: DYP }) + TX(560, 44, "arbeidsbåten", { s: 18, a: "start" }) + TX(412, 214, "ROV-en", { s: 18, f: "#fff", halo: DYP, a: "start" }) + TX(462, 150, "kabel", { s: 18, f: "#fff", halo: DYP, a: "end" }) + R(0, 0, 700, 330, "none", 6, 2), "Fjorden sett fra siden. En arbeidsbåt ligger på overflaten, og en kabel går ned til en liten farkost som lyser på vraket på 38 meters dyp", 640);

/* ---------- Kapittel 1 ---------- */
// Tre slags variabler rundt isforsøket
const isglass = (x, salt) => P(`M${x - 40} 40L${x - 34} 148H${x + 34}L${x + 40} 40`, "#fff") + P(`M${x - 37} 64L${x - 32} 146H${x + 32}L${x + 37} 64Z`, salt ? "#a9cfe0" : "#cfe6f1", 0) + (salt ? P(`M${x - 37} 64H${x + 37}L${x + 35} 90H${x - 35}Z`, "#e4f3fa", 0) : "") + P(`M${x - 40} 40L${x - 34} 148H${x + 34}L${x + 40} 40`, "none") + R(x - 15, 52, 30, 28, "#f8fdff", 5, 1.8);
const isforsok = () => fig(560, 156, G(0, -30, 1, isglass(46, false) + isglass(330, true) + strek("M40 86C36 104 40 118 36 136M52 86C56 106 50 120 56 138", BLA, 2.4) + TX(46, 178, "ferskvann", { s: 18 }) + TX(330, 178, "saltvann", { s: 18 }) + pil(98, 96, 62, 104, BLA, 2.4) + TX(104, 88, "smeltevannet\nsynker og blandes\nmed resten", { s: 16.5, a: "start", v: 500 }) + pil(392, 80, 364, 78, BLA, 2.4) + TX(398, 74, "smeltevannet\nlegger seg øverst\nog holder isen kald", { s: 16.5, a: "start", v: 500 })), "To glass med en isbit i hvert. I ferskvannet synker smeltevannet. I saltvannet legger det kalde smeltevannet seg som et lokk på toppen, rundt isbiten", 540);
const variabelkart = () => fig(640, 154, G(0, -62, 1, R(232, 64, 176, 86, "#fff", 8) + TX(320, 100, "FORSØKET", { s: 19 }) + TX(320, 126, "to glass, én isbit i hvert", { s: 14.5, v: 500 }) + R(2, 64, 176, 86, "#f8dfae", 8) + TX(90, 92, "Uavhengig", { s: 19 }) + TX(90, 116, "det du endrer:", { s: 15.5, v: 500 }) + TX(90, 137, "salt eller ikke", { s: 15.5, v: 500 }) + R(462, 64, 176, 86, "#c9dff2", 8) + TX(550, 92, "Avhengig", { s: 19 }) + TX(550, 116, "det du måler:", { s: 15.5, v: 500 }) + TX(550, 137, "tiden til isen er borte", { s: 15.5, v: 500 }) + pil(180, 107, 230, 107) + pil(410, 107, 460, 107)
  + R(120, 176, 400, 34, "#d8e8d3", 8) + TX(320, 199, "Kontrollert: vannmengde, temperatur, isbit, glass", { s: 16 }) + pil(320, 175, 320, 153)), "Den uavhengige variabelen, salt eller ikke, går inn i forsøket. Den avhengige, tiden til isen er borte, kommer ut. Vannmengde, temperatur, isbit og glass holdes like", 600);
// Presis og nøyaktig
const blinker = () => { const sett = [[[0, -4], [6, 3], [-6, 2], [2, 8], [-2, -9]], [[30, -26], [36, -20], [28, -18], [35, -30], [40, -25]], [[-26, -14], [22, -28], [30, 20], [-18, 28], [-4, -2]], [[34, 12], [8, 38], [44, -20], [-12, 26], [30, 44]]], navn = ["nøyaktig\nog presis", "presis, men\nikke nøyaktig", "nøyaktig,\nmen ikke presis", "ingen av\ndelene"]; return fig(660, 206, sett.map((p, i) => { const x = 78 + i * 168; return C(x, 74, 66, "#fff") + C(x, 74, 44, "#dbe7ee") + C(x, 74, 22, "#f1b9ae") + C(x, 74, 4, S, 0) + p.map(([a, b]) => C(x + a, 74 + b, 5.5, BLA, 1.4, "#fff")).join("") + TX(x, 164, navn[i], { s: 17 }); }).join(""), "Fire skyteskiver. På den første ligger treffene samlet i midten, på den andre samlet utenfor midten, på den tredje spredt rundt midten og på den fjerde spredt og skjevt", 620); };
// Lengden på vraket mot to skip i registeret
const lengdemaaling = () => { const X = v => 40 + (v - 43) * 88; return fig(660, 168, seri(7, i => strek(`M${X(43 + i)} 92v12`, S, 2) + TX(X(43 + i), 126, 43 + i, { s: 17, v: 500 })) + strek("M30 98H620", S, 2.4) + TX(620, 150, "lengde i meter", { s: 16, a: "end", v: 500 }) + R(X(47.6), 60, X(48.4) - X(47.6), 38, "#9fc3e6", 2, 1.6) + [47.6, 48.4, 47.9, 48.3, 47.8].map((v, i) => C(X(v), 79 - (i % 2) * 6, 5, BLA, 1.4)).join("") + pil(X(48.2), 34, X(48.2), 58, ROD) + TX(X(48.2), 26, "«Hauktind» 48,2 m", { s: 17, f: ROD }) + pil(X(44), 34, X(44), 92, GRA) + TX(X(44), 26, "«Fjeldrein» 44,0 m", { s: 17 }), "Tallinje fra 43 til 49 meter. De fem målingene ligger mellom 47,6 og 48,4. Hauktind på 48,2 meter ligger inne i feltet, Fjeldrein på 44,0 langt utenfor", 620); };
const skjevfeil = () => { const X = v => 60 + v * 54, rad = (y, navn, p, f) => TX(24, y - 48, navn, { s: 18, a: "start" }) + strek(`M40 ${y}H620`, S, 2.4) + strek(`M${X(5)} ${y - 38}V${y + 12}`, GRONN, 3.4, 'stroke-dasharray="7 5"') + p.map(([x, k]) => C(X(x), y - 12 - (k || 0) * 16, 7, f, 1.8)).join(""); return fig(660, 226, rad(82, "Tilfeldig feil: spredt på begge sider", [[2.8], [3.9], [4.6], [5.3], [6.2], [7.1], [4.2, 1], [5.8, 1]], "#6ea9dc") + rad(182, "Systematisk feil: alle er forskjøvet samme vei", [[7.2], [7.7], [8.1], [8.6], [7.5, 1], [8.2, 1], [7.9, 2], [8.4, 2]], "#e79a4a") + TX(X(5) + 8, 212, "den riktige verdien", { s: 16, a: "start", f: "#25633a" }), "To tallinjer med målinger. Øverst ligger målingene på begge sider av den riktige verdien. Nederst ligger de samlet, men alle for langt til høyre", 600); };
// Risikomatrise
const risikomatrise = (merker = []) => { let u = ""; for (let k = 1; k <= 5; k++) for (let s = 1; s <= 5; s++) { const v = k * s, x = 96 + (s - 1) * 76, y = 20 + (5 - k) * 50; u += R(x, y, 76, 50, v >= 12 ? "#eba79c" : v >= 6 ? "#f7dd96" : "#bfdcb9", 0, 1.4) + TX(x + 38, y + 31, v, { s: 19, v: 500 }); } u += seri(5, i => TX(134 + i * 76, 290, i + 1, { s: 18 }) + TX(82, 252 - i * 50, i + 1, { s: 18, a: "end" })); u += merker.map(([s, k, t]) => { const x = 96 + (s - 1) * 76 + 58, y = 20 + (5 - k) * 50 + 14; return C(x, y, 12, "#fff", 1.8) + TX(x, y + 6, t, { s: 16, v: 700 }); }).join(""); return fig(500, 326, u + TX(286, 318, "sannsynlighet", { s: 18 }) + `<g transform="translate(36 146) rotate(-90)">${TX(0, 0, "konsekvens", { s: 18 })}</g>`, "Et rutenett med sannsynlighet fra 1 til 5 bortover og konsekvens fra 1 til 5 oppover. Tallet i hver rute er de to ganget sammen. Lave tall er grønne, middels gule og høye røde", 460); };
const trekant = () => fig(420, 262, P("M210 20L376 226H44Z", "#fff", 0) + strek("M210 20L376 226", "#d98a2b", 9) + strek("M44 226H376", "#8a5a34", 9) + strek("M44 226L210 20", BLA, 9) + TX(96, 112, "oksygen", { s: 19, a: "end", f: BLA }) + TX(320, 112, "varme", { s: 19, a: "start", f: "#8a5210" }) + TX(210, 254, "brensel", { s: 19, f: "#6b4322" }) + P("M210 206C172 206 164 174 184 150C188 162 194 164 198 162C190 134 206 118 214 98C222 124 248 140 250 172C252 196 236 206 210 206Z", "#f0a53a") + P("M212 206C194 206 190 188 204 172C214 184 226 176 226 190C226 202 220 206 212 206Z", "#ffe08a", 1.6), "En trekant rundt en flamme. Sidene er oksygen, varme og brensel", 380);
/* ---------- Forsiden: baugen i lyset fra ROV-en ---------- */
const doedhand = (x, y, s, f, v = 0) => G(x, y, s, P("M-7 0C-9 -14 -26 -20 -24 -36C-22 -46 -10 -42 -8 -30C-10 -48 -8 -62 2 -62C12 -62 12 -46 8 -32C14 -44 28 -46 28 -34C28 -20 10 -14 7 0Z", f, 2.2) + seri(9, i => C([-18, -14, -2, 4, 2, 20, 16, 0, -4][i], [-34, -26, -52, -42, -30, -34, -24, -16, -8][i], 1.8, "#ffffffbb", 0)).slice(0), v);
const rovtegn = (x, y, s, snu = 1) => G(x, y, s, G(0, 0, 1, R(-78, -64, 156, 52, GUL, 16, 4) + strek("M-60 -40H60", "#00000033", 4) + R(-72, -12, 144, 62, "#262c33", 6, 4) + R(-60, 0, 46, 38, "#3c454f", 4, 3) + R(-6, 0, 30, 38, "#3c454f", 4, 3) + strek("M-72 58H72M-52 50V58M52 50V58", "#14181c", 8) + C(50, 14, 21, "#0f1b24", 4) + C(50, 14, 12, "#7fc1dc", 2) + C(46, 10, 4, "#fff", 0) + R(66, -10, 20, 18, "#fff8d2", 4, 3) + R(66, 30, 20, 16, "#fff8d2", 4, 3) + strek("M58 46C84 52 92 60 96 70L110 66M96 70L104 82", "#8b96a0", 6)).replace(/^<g transform="([^"]*)"/, `<g transform="$1 scale(${snu} 1)"`));
const forside = () => {
  const r = terning(23), id = "f8";
  const skrogd = "M392 356C420 366 446 372 480 374C640 384 830 372 1020 344V930H560C508 900 470 820 446 700C424 590 404 470 392 356Z";
  return fig(1000, 1060, `<defs><linearGradient id="${id}v" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3f88a5"/><stop offset=".4" stop-color="#17506b"/><stop offset="1" stop-color="#051a27"/></linearGradient><radialGradient id="${id}l" gradientUnits="userSpaceOnUse" cx="250" cy="560" r="700"><stop offset="0" stop-color="#fffbe0" stop-opacity=".95"/><stop offset=".4" stop-color="#e9f3cf" stop-opacity=".5"/><stop offset="1" stop-color="#b9dcd0" stop-opacity="0"/></radialGradient><radialGradient id="${id}s" gradientUnits="userSpaceOnUse" cx="440" cy="560" r="560"><stop offset="0" stop-color="#d98652"/><stop offset=".35" stop-color="#9a4e2c"/><stop offset=".75" stop-color="#3f2a2a"/><stop offset="1" stop-color="#10212b"/></radialGradient><clipPath id="${id}k"><rect width="1000" height="1060" rx="10"/></clipPath><clipPath id="${id}h"><path d="${skrogd}"/></clipPath></defs><g clip-path="url(#${id}k)">` + R(0, 0, 1000, 1060, `url(#${id}v)`, 0, 0)
    + seri(5, i => P(`M${120 + i * 190} -20L${40 + i * 230} 520H${130 + i * 236}L${190 + i * 196} -20Z`, "#ffffff", 0, S, 'opacity=".045"'))
    + inn(F.dyr("torsk", { b: 200 }), 560, 170, 150, 84, 'opacity=".55"') + inn(F.dyr("torsk", { b: 200 }), 760, 90, 120, 68, 'opacity=".4"') + inn(F.dyr("torsk", { b: 200 }), 730, 236, 170, 96, 'opacity=".62"')
    // Baugen
    + P(skrogd, `url(#${id}s)`, 5, "#0a161d") + `<g clip-path="url(#${id}h)">` + seri(6, i => strek(`M380 ${430 + i * 84}C560 ${452 + i * 82} 800 ${446 + i * 80} 1030 ${418 + i * 80}`, "#00000050", 4)) + seri(9, i => strek(`M${520 + i * 62} 340C${510 + i * 62} 520 ${530 + i * 62} 760 ${560 + i * 60} 940`, "#00000030", 3))
    + seri(70, () => { const x = 400 + r() * 560, y = 390 + r() * 480; return P(`M${rd(x)} ${rd(y)}c${rd(10 + r() * 20)} ${rd(-8 + r() * 10)} ${rd(24 + r() * 24)} ${rd(6 + r() * 14)} ${rd(8 + r() * 20)} ${rd(18 + r() * 24)}c-14 6 -34 -10 -${rd(8 + r() * 20)} -${rd(20 + r() * 16)}Z`, ["#e8a066", "#c96a35", "#5c2f22", "#2f2220"][Math.floor(r() * 4)], 0, S, 'opacity=".45"'); }) + seri(24, () => { const x = 420 + r() * 560, y = 384 + r() * 330; return strek(`M${rd(x)} ${rd(y)}v${rd(50 + r() * 130)}`, r() > .5 ? "#f0b077" : "#6e2f1b", 4 + r() * 6, 'opacity=".32"'); }) + "</g>" + P(skrogd, "none", 6, "#0a161d")
    // rekka, klyss og anker
    + strek("M396 304C420 314 446 320 480 322C640 332 830 320 1020 292", "#c98a5a", 9) + [398, 470, 560, 650, 740, 830, 920].map((x, i) => strek(`M${x} ${[306, 322, 326, 326, 322, 314, 304][i]}V${[356, 372, 380, 380, 376, 368, 358][i]}`, "#a4653d", 8)).join("")
    + E(538, 470, 26, 34, "#140d0c", 6, "#5c2f22") + strek("M538 484C540 560 548 610 552 640", "#20130f", 15) + strek("M538 484C540 560 548 610 552 640", "#a4623c", 8, 'stroke-dasharray="13 9"') + G(554, 650, 1.25, strek("M0 0V104M-24 18H24M-50 66C-46 98 -22 110 0 110C22 110 46 98 50 66", "#20130f", 23) + strek("M0 0V104M-24 18H24M-50 66C-46 98 -22 110 0 110C22 110 46 98 50 66", "#b06a40", 13) + P("M-62 74L-50 46L-36 76ZM62 74L50 46L36 76Z", "#b06a40", 5, "#20130f"), 6)
    + [[404, 312, 1.25, "#fbeed6", -14], [446, 324, 1, "#f39a45", 6], [508, 330, 1.3, "#fbeed6", 0], [590, 334, 1.05, "#f39a45", 8], [676, 334, 1, "#f6dcb6", -6], [772, 328, .9, "#d9a878", 5], [452, 690, .9, "#f6dcb6", -70], [424, 560, .8, "#f39a45", -84]].map(([x, y, s, f, v]) => doedhand(x, y, s, f, v)).join("")
    // lyskjegla og farkosten
    + P("M308 552L1060 200V950L308 606Z", `url(#${id}l)`, 0, S, 'opacity=".62"') + strek("M150 -20C190 140 90 250 128 372C142 430 214 440 222 506", "#12303d", 13) + strek("M150 -20C190 140 90 250 128 372C142 430 214 440 222 506", GUL, 7) + rovtegn(222, 566, 1)
    + seri(90, () => C(r() * 1000, r() * 940, 1.2 + r() * 2.6, "#ffffff", 0, S, `opacity="${rd(.12 + r() * .4)}"`))
    // bunnen
    + P("M-20 934C160 906 330 942 520 916C700 894 860 930 1020 900V1080H-20Z", "#3a4d4c", 0) + P("M-20 972C200 946 420 988 640 960C800 942 920 968 1020 950V1080H-20Z", "#22383c", 0) + [[300, 942, 1], [356, 960, .7], [720, 950, .9]].map(([x, y, s]) => G(x, y, s, C(0, -18, 26, "#8c4c59", 4, "#0a161d") + seri(9, i => strek(`M0 -18L${rd(38 * Math.cos(i * .7 + 3.1))} ${rd(-18 + 38 * Math.sin(i * .7 + 3.1))}`, "#d99aa3", 3)))).join("")
    // dybdemåleren
    + strek("M52 60V914", "#ffffffaa", 4) + seri(20, i => strek(`M52 ${60 + i * 44.95}h${i % 5 ? 14 : 26}`, "#ffffffaa", 4)) + [[0, "0"], [5, "10"], [10, "20"], [15, "30"]].map(([i, t]) => TX(88, 70 + i * 44.95, t, { s: 30, f: "#fff", a: "start", v: 500 })).join("") + P("M52 914l-22 -15v30Z", GUL, 0) + TX(72, 926, "38 m", { s: 38, f: GUL, a: "start", v: 700 })
    + "</g>", "En gul undervannsfarkost lyser på baugen av et rustent skip på havbunnen. En dybdemåler langs kanten viser 38 meter", 1000);
};
const ORD = {
  "abiotisk faktor": "Noe ikke-levende som påvirker livet på et sted, for eksempel lys, temperatur eller saltinnhold.",
  "akselerasjon": "Hvor mye farten endrer seg på ett sekund.",
  "analogt signal": "Signal som kan ha alle verdier. Skiller seg fra *digitalt signal*.",
  "atom": "Den minste delen av et grunnstoff. Har en kjerne av protoner og nøytroner, med elektroner rundt.",
  "atomnummer": "Antall protoner i kjernen. Bestemmer hvilket grunnstoff det er.",
  "árbediehtu": "Nordsamisk ord for overført, erfaringsbasert kunnskap.",
  "avhengig variabel": "Det du måler i et forsøk.",
  "bakterie": "Encellet organisme uten cellekjerne.",
  "balansert likning": "Reaksjonslikning med like mange atomer av hvert slag på begge sider.",
  "bekreftelsesfelle": "Det at vi lettest legger merke til det som passer med det vi alt tror.",
  "bestand": "Alle av samme art som lever i et område samtidig.",
  "biotisk faktor": "Noe levende som påvirker andre levende på et sted, for eksempel rovdyr eller smitte.",
  "bit": "Den minste mengden digital informasjon: 0 eller 1.",
  "blanding": "To eller flere stoffer som er sammen uten å ha reagert med hverandre.",
  "branntrekanten": "De tre tingene en brann trenger: brensel, oksygen og varme.",
  "brent kalk": "Kalsiumoksid, CaO. Blir til når kalkstein varmes sterkt opp. Etsende.",
  "bæreevne": "Den største bestanden et område kan ha mat og plass til over tid.",
  "bærekraftig": "På en måte som gjør at de som kommer etter, også får dekket behovene sine.",
  "celle": "Den minste levende enheten. Alt liv er bygd av celler.",
  "celleånding": "Reaksjonen der celler bruker glukose og oksygen til å skaffe energi. Gir karbondioksid og vann.",
  "cellekjerne": "Delen av cellen som inneholder DNA. Mangler hos bakterier.",
  "cellemembran": "Den tynne hinnen rundt cellen. Den bestemmer hva som slipper inn og ut.",
  "cellevegg": "Stivt lag utenfor cellemembranen hos planter, sopp og bakterier.",
  "cytoplasma": "Den geleaktige væsken inne i cellen.",
  "digitalt signal": "Signal som er gjort om til 0 og 1.",
  "DNA": "Stoffet som inneholder oppskriften på cellen.",
  "drøfte": "Veie grunner for og imot før du konkluderer.",
  "dyphavsgrop": "Lang og dyp renne i havbunnen der en havplate bøyer seg ned under en annen plate.",
  "ekkolodd": "Utstyr som måler dybde ved å sende ut lyd og ta tiden til ekkoet kommer tilbake.",
  "eksoterm": "Reaksjon som gir fra seg varme.",
  "elektron": "Liten partikkel med negativ ladning. Finnes utenfor kjernen i atomet.",
  "elektronsky": "Området rundt atomkjernen der det er mest sannsynlig å finne elektronene.",
  "endoterm": "Reaksjon som tar opp varme fra omgivelsene.",
  "energi": "Det som må til for å få noe til å skje. Kan ikke lages eller forsvinne, bare gå over i andre former. Måles i joule.",
  "energikjede": "Oversikt som viser hvordan energi går fra en form eller ting til den neste.",
  "energikvalitet": "Hvor mye av energien som kan brukes til å gjøre arbeid.",
  "fagfellevurdering": "At andre forskere på området kontrollerer et arbeid før det blir publisert.",
  "fast stoff, væske og gass": "De tre vanligste tilstandene et stoff kan ha. Skrives (s), (l) og (g) i en likning.",
  "feilfelt": "Strek på et punkt i en graf som viser hvor usikker målingen er.",
  "feilkilde": "Noe i forsøket som kan ha gjort resultatet feil eller usikkert.",
  "feilsøking": "Lete etter feil ved å undersøke én del av systemet om gangen.",
  "forbrenning": "Rask reaksjon med oksygen som gir varme og lys.",
  "forbruker": "Organisme som får energi ved å spise andre organismer.",
  "forkastning": "Sprekk i jordskorpa der bergmassene på hver side har flyttet seg.",
  "fossil": "Rester eller avtrykk av liv fra gammel tid.",
  "fotogrammetri": "Metode for å lage en modell i tre dimensjoner av mange bilder som overlapper.",
  "fotosyntese": "Reaksjonen der planter og alger bruker lys til å lage glukose og oksygen av karbondioksid og vann.",
  "friksjon": "Kraft som virker mot bevegelse mellom to flater som berører hverandre.",
  "glukose": "Druesukker, C₆H₁₂O₆. Lages i fotosyntesen.",
  "gitter": "Fast mønster av ioner eller atomer som gjentar seg i alle retninger.",
  "grunnstoff": "Stoff som bare består av én slags atomer.",
  "gruppe": "Loddrett kolonne i periodesystemet. Stoffer i samme gruppe ligner på hverandre.",
  "guohtun": "Nordsamisk ord for hvor lett reinen kommer til beitet under snøen.",
  "heterogen blanding": "Blanding der du kan se de ulike delene.",
  "homogen blanding": "Blanding som er helt lik overalt.",
  "hypotese": "Et mulig svar eller en mulig forklaring som kan prøves.",
  "ion": "Atom eller gruppe av atomer med elektrisk ladning, fordi det har for mange eller for få elektroner.",
  "ionebinding": "Tiltrekningen mellom positive og negative ioner.",
  "isotoper": "Atomer av samme grunnstoff med ulikt antall nøytroner.",
  "jordplate": "Stort, stivt stykke av skorpa og den øverste delen av mantelen.",
  "jordskjelv": "Rystelser når spenning i berggrunnen plutselig slipper taket.",
  "joule": "Enheten for energi. Skrives J.",
  "kalibrere": "Kontrollere et måleinstrument mot noe du vet verdien av.",
  "karbonkretsløpet": "Veien karbon går mellom luft, hav, levende organismer og berggrunn.",
  "kjemisk formel": "Skrivemåte som viser hvilke atomer et stoff er bygd av, og hvor mange det er av hvert slag.",
  "kjemisk reaksjon": "Endring der atomer kobles sammen på nye måter, så det blir nye stoffer.",
  "kloroplast": "Den grønne delen av en plantecelle der fotosyntesen skjer.",
  "klorofyll": "Det grønne fargestoffet som fanger lyset i fotosyntesen.",
  "koeffisient": "Tallet foran en formel i en reaksjonslikning. Gjelder hele formelen.",
  "konsentrasjon": "Hvor mye det er av et stoff i en viss mengde blanding eller løsning.",
  "kontrollert variabel": "Noe du holder likt gjennom hele forsøket.",
  "konveksjon": "Varme som flytter seg fordi varm væske, gass eller myk stein stiger og kald synker.",
  "korrosjon": "At et metall reagerer med stoffer rundt seg og blir brutt ned. Rust er korrosjon av jern.",
  "kraft": "Et dytt eller et drag. Måles i newton.",
  "lesket kalk": "Kalsiumhydroksid, Ca(OH)₂. Blir til når brent kalk får vann. Etsende.",
  "løsning": "Homogen blanding der et stoff er løst i et annet, som salt i vann.",
  "magma": "Smeltet stein under jordoverflaten.",
  "mantel": "Laget mellom jordskorpa og kjernen. Nesten helt fast, men kan sige.",
  "marin snø": "Døde rester som daler ned gjennom havet og gir mat til livet på dypet.",
  "masse": "Hvor mye stoff det er i noe. Måles i kilogram.",
  "massetall": "Protoner og nøytroner i kjernen til sammen.",
  "massetetthet": "Masse delt på volum. Måles ofte i g/cm³.",
  "meahcci": "Nordsamisk ord for utmarka der man høster.",
  "menisk": "Den buede overflaten til en væske i et smalt rør. Les av i bunnen av buen.",
  "metallbinding": "Binding der elektronene er felles for alle atomene i et metall.",
  "midthavsrygg": "Fjellkjede under havet der plater går fra hverandre og ny havbunn blir til.",
  "mikrometer": "En tusendels millimeter. Skrives µm.",
  "mitokondrie": "Den delen av cellen der det meste av celleåndingen skjer.",
  "modell": "Forenklet framstilling av noe, laget for å forklare eller forutsi.",
  "molekyl": "To eller flere atomer som er bundet sammen ved å dele elektroner.",
  "mottaker": "Den delen av et system som fanger opp et signal.",
  "méd": "Måte å finne et sted på sjøen på, ved å bruke to linjer mellom merker på land. Skrives også med.",
  "nedbryter": "Organisme som lever av døde rester, og som gjør at stoffene kan brukes på nytt.",
  "newton": "Enheten for kraft. Skrives N.",
  "næringsnett": "Alle næringskjedene i et økosystem, koblet sammen.",
  "nøytron": "Partikkel uten ladning i atomkjernen.",
  "nøyaktig": "Nær den sanne verdien.",
  "observasjon": "Noe du har sett, hørt eller målt.",
  "organ": "Del av kroppen som er satt sammen av flere slags vev og har en bestemt oppgave.",
  "periode": "Vannrett rad i periodesystemet.",
  "platetektonikk": "Teorien om at jordas ytterste lag er delt i plater som beveger seg.",
  "ppm": "Milliondeler. 427 ppm er 427 av en million.",
  "preparat": "En tynn prøve som er gjort klar til å se på i mikroskop.",
  "presis": "At gjentatte målinger ligger tett sammen.",
  "produkt": "Stoff som blir til i en kjemisk reaksjon.",
  "produsent": "Organisme som lager sin egen næring, som planter og alger.",
  "proton": "Partikkel med positiv ladning i atomkjernen.",
  "radiobølger": "Samme slags bølger som lys, men med mye større bølgelengde. Trenger ikke noe stoff å gå gjennom.",
  "reaktant": "Stoff som blir brukt opp i en kjemisk reaksjon.",
  "reaksjonslikning": "Skrivemåte for en kjemisk reaksjon, med formlene til stoffene.",
  "rent stoff": "Stoff som bare har én slags byggesteiner, som destillert vann.",
  "risikovurdering": "Tenke gjennom hva som kan gå galt, hvor sannsynlig og alvorlig det er, og hva du gjør med det.",
  "sender": "Den delen av et system som gjør informasjon om til et signal.",
  "sensor": "Del som gjør noe i omgivelsene om til et elektrisk signal.",
  "sjøforklaring": "Rettsmøte etter en ulykke til sjøs, der de om bord forteller hva som skjedde.",
  "skall": "Område rundt atomkjernen med plass til et bestemt antall elektroner.",
  "spøkelsesgarn": "Fiskeredskap som er mistet, men som fortsetter å fange.",
  "sprangsjikt": "Lag i vannet der temperatur eller saltinnhold endrer seg fort.",
  "subduksjon": "At en jordplate synker ned under en annen.",
  "systematisk feil": "Feil som gjør alle målingene gale i samme retning.",
  "temperatur": "Mål på hvor fort partiklene i et stoff beveger seg i gjennomsnitt.",
  "teori": "Forklaring som er prøvd mange ganger på mange måter, og som har holdt.",
  "tilfeldig feil": "Små utslag i begge retninger fra måling til måling.",
  "trykk": "Kraft delt på areal. Måles i pascal.",
  "tyngde": "Kraften jorda trekker på noe med. Måles i newton.",
  "uavhengig variabel": "Det du endrer med vilje i et forsøk.",
  "usikkerhet": "Hvor mye en måling kan være feil. Skrives med ±.",
  "vakuole": "Væskefylt rom i cellen. Stort i planteceller.",
  "varme": "Energi som går fra noe med høy temperatur til noe med lavere temperatur.",
  "varmekapasitet": "Hvor mye energi som skal til for å varme ett kilogram av et stoff én grad.",
  "vev": "Mange celler av samme slag som arbeider sammen.",
  "virkningsgrad": "Hvor stor del av energien som blir til nytte.",
  "økosystem": "Alt levende i et område, sammen med det ikke-levende og alt som skjer mellom dem.",
  "åpent system": "System der stoffer kan komme inn eller slippe ut.",
};
const V = { S, SJO, DYP, BLEK, RUST, KALK, GUL, GRONN, ROD, BLA, GRA, BUNN, KULL, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, nummer, skrog, vrakplan, doedhand, rovtegn, risikomatrise };

bok("natur-8", {
  navn: "Naturfag 8", under: "Vraket på 38 meter", fag: ["natur"], trinn: 8, sett: ["natur-10"], tegn: ["fysikk", "stoff", "kjemi", "celle", "natur", "dyr", "jord", "bolger"], v: V, forside,
  om: "Tre dager inn i juni 2026 kjører et oppmålingsskip fram og tilbake over en fjord i Nord-Norge. På skjermen om bord dukker det opp en form som er altfor rett til å være stein: 48 meter lang, på 38 meters dyp.\n\nEt skip forsvant her en vinterkveld i 1919. Retten trengte bare én dag på å finne ut hvorfor. Men protokollen er full av ting ingen spurte om.\n\nFire elever i 8B får følge undersøkelsen gjennom et helt skoleår. For å forstå hva som ligger der nede, trenger de alt som står i denne boka: tetthet, atomer og reaksjoner. Celler og næringsnett. Energi, krefter, jordplater og signaler gjennom vann.\n\nHver del har forklaringer, figurer, oppgaver på fem nivåer og fasit. Forsøkene kan gjøres på skolen eller på kjøkkenet.",
  bruk: "Boka har åtte kapitler. Hver del begynner med forklaringer og eksempler, og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Gå videre når det sitter, og hopp tilbake når det ikke gjør det. Hvert kapittel ender med «Test deg selv», der oppgavene er blandet og du selv må finne ut hva som gjelder. Skriv svarene i din egen bok. Fasiten står bakerst, sammen med en ordliste.\n\nEn sak går gjennom hele boka: undersøkelsen av et vrak på 38 meters dyp. Skipet «Hauktind», Tangnes, Tangnesfjorden, sjøforklaringen og alle som undersøker vraket, er funnet på. Naturen er ikke det. Stoffene, artene, dybdene, kreftene og metodene er slik de er i virkeligheten, og historiske personer, skip og forskningsresultater som omtales utenom saken, er ekte. Tall som endrer seg, har årstall. Sporene i saken er nok til å finne løsningen før den står i siste kapittel.\n\nForsøkene er laget for et vanlig skolelaboratorium eller et kjøkken. Les hele framgangsmåten og punktet om sikkerhet først. Det som er merket med en voksen, gjør du sammen med en voksen.",
  ord: ORD
}, () => [

/* ==================== 1 ARBEIDE SOM EN FORSKER ==================== */
{ navn: "Arbeide som en forsker", f: sonarkart(),
  laer: ["gjøre noe du lurer på, om til et spørsmål og en hypotese som kan testes", "planlegge et forsøk der bare én variabel endres", "regne ut gjennomsnitt og usikkerhet, og finne feilkilder", "si hva en måling viser, og hva den ikke viser", "vurdere risiko og vite hva du gjør hvis noe går galt"],
  inn: [
    `Onsdag 3. juni 2026 lå et oppmålingsskip og kjørte i rette striper over Tangnesfjorden i Nord-Norge. Under skroget satt et ekkolodd som sendte lyd mot bunnen og målte hvor lang tid ekkoet brukte tilbake. Slik lages nye, nøyaktige kart over havbunnen langs kysten.

Midt i stripe 14 kom det fram noe med to rette kanter. Det var 48 meter langt og lå på 38 meters dyp. Det er bildet øverst i kapitlet.

Alle på Tangnes visste at det kunne være et skip der ute. Dampskipet «Hauktind» gikk ned i fjorden en vinterkveld i 1919. Men ingen visste hvor, og ingen hadde lett siden 1930-tallet.

### Hvem eier et vrak?

Skip som er mer enn hundre år gamle, tilhører staten når ingen eier lar seg finne. Det står i kulturminneloven. Alderen regnes fra året skipet ble bygd. Slike vrak er vernet: Du kan se på dem, men ikke ta med deg så mye som en skrue. Finner du et, skal du melde fra til politiet eller til museet som har ansvaret. Og ligger det noe der som kan være farlig, som en mine, ammunisjon eller et fat med ukjent innhold, holder du avstand og ringer 112.

Derfor er det marinarkeolog Solveig Aune som leder undersøkelsen. Med seg har hun Henrik Dahl, som styrer undervannsfarkosten, og marinbiolog Priya Nair. Og så har hun gjort en avtale med Tangnes skole, som ligger ni hundre meter fra stedet: Fire elever i 8B får være med gjennom hele skoleåret. Ravna, Kasper, Thea og Idris fører loggen.`,
    { f: dykket(), t: "Grensen for vanlig sportsdykking er 40 meter, og der nede har en dykker bare noen få minutter. Derfor bruker de en ROV, en fjernstyrt undervannsfarkost." },
    `Undersøkelsen har tre spørsmål. Er dette «Hauktind»? Hvorfor sank skipet? Og hva skal skje med vraket nå?

Det andre spørsmålet har egentlig et svar allerede. I februar 1919 var det **sjøforklaring**, et rettsmøte der de som overlevde, fortalte hva som hadde skjedd. Protokollen er på to sider.`,
    { les: "Fra sjøforklaringen etter DS «Hauktind»", av: "Tirsdag 18. februar 1919. Utdrag. Skrivemåten er fra tiden.", tekst: "Kapteinen forklarte: Skibet avgik fra Bergen søndag den 9de februar med 60 ton i jernfat, i papirene opført som «lys til gruberne», samt stykgods og post.\n\nOnsdag den 12te hadde man haardt veir over Vestfjorden. Sjøen stod over forluken det meste av dagen, og presenningen blev delvis revet op.\n\nFredag den 14de var det klart og stille med streng kulde. Kjelen var efterset i januar, og maskinen gik jevnt. Utpaa eftermiddagen klaget fyrbøter Lian over en stram lugt, som av hvitløk, ved forluken. Da det mørknet, gik letmatros Moe forut med lygte for at se til luken. Litt efter hørtes et voldsomt brak, og lukelemmene fløi til veirs.\n\nSkibet sank efter omtrent ti minutter. 13 av 15 mand blev berget i livbaaten. Ingen saa nogen mine. Efterat skibet var borte, kokte sjøen paa stedet som i en gryte, og det brændte en lys, sotende flamme paa vandet til langt paa kveld.\n\nFyrbøter Anton Lian og letmatros Peder Moe er ikke gjenfundet.\n\n*Retten finder at aarsaken antagelig har været en mine.*" },
    `Minen var ingen dum gjetning. Første verdenskrig hadde nettopp sluttet, og sjøen var full av miner som hadde slitt seg. To ekte norske fartøyer, dampskipet «Egeria» og motorkutteren «Marie», gikk ned etter å ha truffet miner utenfor Haugesund og Karmøy bare to–tre uker før.

Men retten i 1919 hadde ikke sett vraket. De så at noe *kunne* stemme, og stoppet der. En forsker gjør noe annet. Hun spør: Hvis dette er riktig, hva må vi da finne? Og så går hun for å se etter.`
  ],
  del: [
  { navn: "Fra spørsmål til forsøk", ferd: ["nf8-metode"], antall: [1, 1, 2, 1, 1], inn: [
    `Et spørsmål i naturfag må kunne besvares med noe du kan observere eller måle. «Er sjøen farlig?» er for vagt. «Hvor fort synker kroppstemperaturen i vann på 4 °C?» kan undersøkes. «Bør vrak få ligge i fred?» er et viktig spørsmål, men ingen måling kan svare på det alene. Det handler om hva vi mener er rett.

Når spørsmålet er klart, lager du en **hypotese**: et forslag til svar som kan testes. En god hypotese har tre ledd.`,
    { regel: "**Hvis** jeg gjør dette, **så** skjer dette, **fordi** …\n\nLeddet etter «så» er det du forventer å se. Leddet etter «fordi» er forklaringen din. Du må skrive hypotesen *før* du gjør forsøket. Ellers er det lett å tilpasse den til svaret.", navn: "Hypotesen" },
    `En hypotese er mer enn en gjetning, for den har en begrunnelse. Og den er mindre enn en **teori**. I dagligtale betyr «teori» ofte en løs tanke. I naturvitenskapen er en teori en grundig testet forklaring som passer med svært mange observasjoner. Atomteorien og teorien om platetektonikk er slike.

### Variablene

Thea og Idris legger merke til noe i skolekjøkkenet: En isbit i et glass saltvann ser ut til å bli liggende uvanlig lenge. Salt på isen om vinteren får den til å smelte. Burde ikke isbiten bli borte *fortere* i saltvann?

De skriver: *Hvis vi legger isbiter i saltvann og ferskvann med samme temperatur, så smelter isbiten i saltvann først, fordi salt får is til å smelte.*

Alt som kan endre seg i et forsøk, kalles **variabler**. Du må vite hvilken rolle hver av dem har.`,
    { f: variabelkart(), t: "Du endrer én variabel, måler en annen og holder resten like." },
    { regel: "- Den **uavhengige variabelen** er den du endrer med vilje.\n- Den **avhengige variabelen** er den du måler. Den kan *avhenge* av det du endret.\n- De **kontrollerte variablene** holder du like, så de ikke forstyrrer.", navn: "Tre roller" },
    `Hvorfor bare endre én ting? Tenk deg at saltvannet også var varmere. Da ville du ikke visst om det var saltet eller temperaturen som gjorde forskjellen. Glasset med ferskvann er forsøkets **kontroll**: Det viser hva som skjer uten saltet.

Elevene gjorde forsøket fem ganger. I ferskvann var isbiten borte etter omtrent 5 minutter. I saltvann tok det 9.

Hypotesen var altså feil. Er forsøket da mislykket? Tvert imot. Det har vist noe de ikke visste, og nå må de finne en ny forklaring.`,
    { f: isforsok(), t: "Kaldt ferskvann fra isbiten er lettere enn saltvann på 20 °C. Det blir liggende rundt isen som et kaldt lokk." },
    `Salt senker frysepunktet, og det er derfor det smelter is på veien. Men her er vannet mange grader over frysepunktet uansett. Det som betyr noe, er hvor lett det varme vannet kommer til. I ferskvannet synker det kalde smeltevannet, og varmere vann strømmer til. I saltvannet stopper den strømmen.

En ny forklaring må også testes. Hva ville du ventet hvis du rørte rundt i begge glassene hele tiden? Da er lokket borte, og forskjellen bør bli mye mindre. En hypotese er god når den kan vise seg å være *feil*.`,
    { eks: "Kasper vil finne ut om lengden på snora bestemmer hvor lang tid en pendel bruker på én svingning. Lag en hypotese, og finn variablene.", los: ["**Hypotese:** Hvis jeg gjør snora lengre, så bruker pendelen lengre tid på hver svingning, fordi loddet må gjennom en lengre bue.", "**Uavhengig variabel:** lengden på snora. Han velger for eksempel 20, 40, 60 og 80 cm.", "**Avhengig variabel:** tiden på én svingning. Den er kort og vanskelig å måle, så han tar tiden på ti svingninger og deler på ti.", "**Kontrollerte variabler:** loddet og hvor langt ut han slipper det."] },
    `### Når du ikke kan gjøre forsøket

Ingen kan senke «Hauktind» én gang til. Slik er det ofte: Vi kan ikke gjenta en istid eller et jordskjelv. Da må hypotesen testes på en annen måte. Vi regner ut hva som *må* finnes i dag hvis den stemmer. Det kalles en **forutsigelse**. Så ser vi etter.

Solveig ber elevene om å gjøre akkurat det, før farkosten har vært nede. Til hver hypotese skal de skrive hva de venter å finne, og hva som ville fått dem til å forkaste den. Det skal du også få prøve i «Test deg selv».

Husk også på at to ting kan følge hverandre uten at den ene er årsak til den andre. Det selges mest is i de ukene flest drukner. Isen er uskyldig. Begge deler skyldes varmt vær, og det kalles en **felles årsak**. Vil du vise at noe er en årsak, må du kunne forklare *hvordan* det virker, eller gjøre et forsøk der bare det endres.`,
    { gjor: "**Du trenger:** to like glass, vann med romtemperatur, salt, to like isbiter, klokke, skje og gjerne konditorfarge.\n\n1. Ha 2 dl vann i hvert glass. Løs 2 spiseskjeer salt i det ene. Vent til begge har samme temperatur.\n2. Skriv hypotesen din.\n3. Slipp en isbit oppi hvert glass samtidig. Ikke rør.\n4. Drypp én dråpe farge på hver isbit, og se hvor fargen tar veien.\n5. Mål hvor lang tid det går til isen er borte.\n\n**Det du ser:** I ferskvann synker fargen i striper. I saltvannet blir den liggende øverst.\n\n**Videre:** Gjenta med røring. Stemmer forklaringen med lokket?\n\n**Sikkerhet:** Ikke smak på vannet, og hell det i vasken etterpå.", navn: "Forsøk: Hvilken isbit varer lengst?" }
  ], oppg: [
    { grad: 1, sp: "Hvilke av spørsmålene kan undersøkes med målinger?\n\na) Er blått finere enn grønt?\n\nb) Ruster en spiker raskere i saltvann enn i ferskvann?\n\nc) Burde alle lære å svømme?\n\nd) Hvor langt ned i vannet kan du se en hvit skive?", svar: "b og d. Svaret på a og c kommer an på hva folk liker eller mener er riktig." },
    { grad: 2, sp: "Ravna vil vite om karse spirer raskere i lys enn i mørke. Hva er den uavhengige variabelen, hva er den avhengige, og hva må hun holde likt? Nevn minst tre ting.", svar: "Uavhengig: lys eller mørke. Avhengig: tiden til frøene spirer (eller hvor mange som har spirt etter tre dager). Likt: antall frø, frø fra samme pose, vannmengde, temperatur og underlag." },
    { grad: 3, sp: "Gjør gjetningen om til en ordentlig hypotese med hvis, så og fordi: «Jeg tror varm brus bruser mest.»", svar: "For eksempel: Hvis brusen er varmere, så kommer det mer skum når flaska åpnes, fordi varm væske kan holde på mindre gass enn kald." },
    { grad: 4, sp: "En gruppe tester såpe: De vasker en genser med fettflekk i 60 °C med såpe A og en annen genser med ketsjupflekk i 40 °C med såpe B. Genseren med såpe A ble renest. De konkluderer med at såpe A er best. Finn feilene, og skriv hvordan de burde gjort det.", svar: "Tre ting var ulike på en gang: såpe, temperatur og type flekk. Kanskje genserne også. De må bruke samme stoff, samme flekk, samme temperatur og samme mengde såpe, og bare bytte type såpe. De bør også ha en kontroll uten såpe og gjenta forsøket." },
    { grad: 5, sp: "Forklar forskjellen på en hypotese, en teori og en mening. Bruk vraket som eksempel på hypotesen, og finn egne eksempler på de to andre.", svar: "Hypotese: et forslag som kan testes, for eksempel at skipet traff en mine. Teori: en grundig testet forklaring som passer med mange observasjoner, for eksempel atomteorien. Mening: noe som ikke kan avgjøres med målinger, for eksempel at vrak bør få ligge i fred." },
    { grad: 5, sp: "«Elever som sover mest, får best karakterer. Altså gjør søvn deg flinkere.» Gi to andre forklaringer på sammenhengen, og beskriv en undersøkelse som kunne skilt mellom dem.", svar: "For eksempel: De som strever med skolen, kan bli liggende våkne (motsatt årsak). Et roligere hjem kan gi både mer søvn og bedre arbeidsro (felles årsak). Undersøkelse: La tilfeldig valgte elever legge seg en time tidligere i noen uker, og sammenlign med en like stor gruppe som ikke endrer noe." }
  ] },

  { navn: "Data som er til å stole på", ferd: ["nf8-data"], antall: [1, 2, 1, 1, 1], inn: [
    `Torsdag 10. september var ROV-en nede for første gang. Sikten var dårlig, for sjøen er full av plankton om sommeren. Over forskipet hang et gammelt fiskegarn, og Henrik holdt god avstand. En propell i garnet, og farkosten blir en del av vraket.

Men de fikk målt lengden. ROV-en har to laserpunkter som alltid står nøyaktig 10 cm fra hverandre. De lyser på vraket og virker som en linjal. Fem ganger kjørte de langs skroget, og fem ganger fikk de ulikt svar: 47,6 m, 48,4 m, 47,9 m, 48,3 m og 47,8 m.

Hvilken måling er riktig? Kanskje ingen. Alle målinger har en **usikkerhet**. Det betyr ikke at noen har gjort noe galt. Det betyr at vi vet svaret *innenfor visse grenser*, og en god måling sier hvor grensene går.`,
    { regel: "**Gjennomsnittet** er summen av målingene delt på antallet.\n\n**Usikkerheten** kan du anslå slik: (største måling − minste måling) : 2\n\nSvaret skrives som gjennomsnitt ± usikkerhet, med samme antall desimaler. Tegnet ± leses «pluss minus».", navn: "Gjennomsnitt og usikkerhet" },
    { eks: "Hvor langt er vraket? Kan det være «Hauktind» (48,2 m) eller «Fjeldrein» (44,0 m), som forsvant i samme område?", f: lengdemaaling(), los: ["**Summen:** 47,6 + 48,4 + 47,9 + 48,3 + 47,8 = 240,0", "**Gjennomsnittet:** 240,0 m : 5 = 48,0 m", "**Usikkerheten:** (48,4 − 47,6) : 2 = 0,8 : 2 = 0,4", "**Lengden** er 48,0 ± 0,4 m, altså mellom 47,6 og 48,4 m.", "**Konklusjon:** «Hauktind» ligger innenfor. «Fjeldrein» er fire meter for kort og kan strykes. Målingen *støtter* at det er «Hauktind», men beviser det ikke. Mange skip er omtrent 48 meter lange."] },
    `### Presis er ikke det samme som nøyaktig

En måling er **nøyaktig** når den ligger nær den riktige verdien. Den er **presis** når gjentatte målinger ligger nær hverandre. Du kan godt være presis og ta feil hver eneste gang.`,
    { f: blinker(), stor: true },
    `Det kommer av at det finnes to slags feil. **Tilfeldige feil** slår ut begge veier: en skjelvende hånd, et vindkast, en knapp som trykkes litt for sent. Mot dem hjelper det å måle mange ganger. Da jevner feilene seg ut i gjennomsnittet.

En **systematisk feil** slår ut like mye og samme vei hver gang. En vekt som viser 3 g når den er tom, gjør alle svarene 3 g for store. Da hjelper det ikke å måle hundre ganger. Du må finne feilen. Kontroller måleinstrumentet mot noe du kjenner, og still det på null før du begynner. Det kalles å **kalibrere**.`,
    { f: skjevfeil(), stor: true },
    { feil: "Skrive «menneskelig svikt» eller «vi kan ha målt feil» under feilkilder i rapporten.", rett: "En **feilkilde** må være bestemt, og du må si hvilken vei den virker: «Vi startet klokka for hånd. Reaksjonstiden på 0,2–0,3 s kan gjøre tidene litt for lange eller for korte.»" },
    `### Å lese av og skrive ned

Les av med øyet i høyde med skalaen. Vann i et trangt glass bøyer seg opp langs kantene. Den buede flaten kalles en **menisk**, og du leser av i bunnen av den. Skriv alltid ned enheten med en gang, og skriv ned *alle* målingene, også dem som ser rare ut. En rar måling kan strykes bare når du vet hvorfor den er gal. Ellers må du si at den finnes.`,
    { f: F.bilde("avlesing", { navn: true, anim: false, maks: 380 }), t: "Les av i bunnen av menisken, med øyet i riktig høyde." },
    "På en digital vekt er det siste sifferet usikkert. Viser den 52,4 g, skriver du 52,4 ± 0,1 g.",
    `Tabeller viser tallene, og grafer viser mønsteret. Den uavhengige variabelen settes på den vannrette aksen og den avhengige på den loddrette. Skriv navn og enhet på begge. Sammenligner du ting som ikke har tall på aksen, bruker du søyler.

Strekene i grafen under er **feilfelt**. De viser usikkerheten. En forskjell er bare til å stole på når den er tydelig større enn usikkerheten.`,
    { f: diagram({ b: 520, h: 300, x: [0, 100, 20], y: [0, 2.5, .5], xn: "lengde på snora (cm)", yn: "tid per svingning (s)", serier: [{ p: [[20, .91], [40, 1.26], [60, 1.57], [80, 1.8]], feil: .08, f: BLA, linje: true }], alt: "Graf for pendelforsøket. Tiden øker fra 0,9 sekunder ved 20 cm til 1,8 sekunder ved 80 cm. Hvert punkt har et lite feilfelt", maks: 500 }), t: "Kaspers pendel. Feilfeltene er mye mindre enn forskjellen mellom punktene, så vi kan stole på at lengden betyr noe." },
    { eks: "En klasse måler tiden på ti svingninger med lett lodd og med tungt lodd. Lett: 15,7 ± 0,4 s. Tungt: 15,9 ± 0,5 s. Bruker det tunge loddet lengre tid?", los: ["**Grensene for lett lodd:** 15,3 til 16,1 s.", "**Grensene for tungt lodd:** 15,4 til 16,4 s.", "**Sammenlign:** Områdene overlapper nesten helt.", "**Konklusjon:** Vi kan ikke se noen forskjell. Det betyr ikke at forskjellen er *null*, men at den i så fall er mindre enn det vi greier å måle."] },
    `### Rapporten

En rapport skrives for at andre skal kunne sjekke arbeidet. **Hensikt og hypotese** sier hva du ville finne ut. **Metode** sier hva du brukte og gjorde, så nøyaktig at noen kan gjøre det etter deg. **Resultater** er tall og observasjoner, uten forklaringer. I **drøftingen** forklarer du resultatene, sammenligner med teori og vurderer feilkildene. **Konklusjonen** svarer på hensikten, og sier ikke mer enn dataene holder til.`
  ], oppg: [
    { grad: 1, sp: "Fire elever måler det samme bordet: 122 cm, 123 cm, 121 cm og 122 cm. Hva er gjennomsnittet?", svar: "488 cm : 4 = 122 cm" },
    { grad: 2, sp: "En isbit smelter i saltvann fem ganger: 9,1 · 8,5 · 9,7 · 8,8 · 8,9 minutter. Regn ut gjennomsnitt og usikkerhet.", svar: "Summen er 45,0. Gjennomsnittet er 9,0 min. Usikkerheten er (9,7 − 8,5) : 2 = 0,6. Svar: 9,0 ± 0,6 min." },
    { grad: 3, sp: "Hvilken slags feil er dette, tilfeldig eller systematisk?\n\na) Linjalen har mistet den første centimeteren, men du måler fra kanten likevel.\n\nb) Du løfter blikket litt ulikt hver gang du leser av termometeret.\n\nc) Klokka går ti minutter for fort.", svar: "a) systematisk b) tilfeldig c) systematisk" },
    { grad: 3, sp: "I ferskvann smeltet isbiten på 5,2 ± 0,4 minutter, og i saltvann på 9,0 ± 0,6 minutter. Hvordan kan du se at forskjellen er til å stole på?", svar: "Grensene er 4,8–5,6 min og 8,4–9,6 min. De overlapper ikke, og forskjellen på 3,8 min er mye større enn usikkerhetene." },
    { grad: 4, sp: "To grupper måler massen til samme lodd på 100,0 g. Gruppe 1 får 99,1 · 100,8 · 100,3 · 99,8 g. Gruppe 2 får 97,1 · 97,0 · 97,1 · 97,2 g.\n\na) Hvem er mest presis?\n\nb) Hvem er mest nøyaktig?\n\nc) Hva tror du er galt hos den andre gruppa, og hvordan kan det rettes?", svar: "a) Gruppe 2: målingene ligger tett sammen (97,1 ± 0,1 g). b) Gruppe 1: gjennomsnittet er 400,0 g : 4 = 100,0 g. c) Gruppe 2 har en systematisk feil på omtrent −2,9 g. Vekta er sannsynligvis ikke stilt på null. Null den, eller kontroller den mot et kjent lodd." },
    { grad: 5, sp: "I en rapport står det: «Resultater: Planten med gjødsel vokste best, fordi gjødsel er bra for planter. Vi hadde én plante med og én uten.» Skriv hva som er galt, og lag en bedre tekst om resultatene. Finn på fornuftige tall.", svar: "Resultatene mangler tall, og forklaringen («fordi») hører hjemme i drøftingen. Med bare én plante av hver kan forskjellen være tilfeldig. Bedre, for eksempel: «Etter tre uker var de ti plantene med gjødsel i gjennomsnitt 14,2 ± 1,3 cm høye, og de ti uten gjødsel 9,6 ± 1,1 cm.»" }
  ] },

  { navn: "Risiko og sikkerhet", ferd: ["nf8-risiko"], antall: [1, 1, 2, 1, 1], inn: [
    `Før farkosten settes i vannet, leser Henrik høyt fra et ark. *Garn i propellen. Kabelen rundt masta. Noen faller i sjøen. Motorstopp nær land.* Til hver fare står det hva de gjør for at den ikke skal inntreffe, og hva de gjør hvis den gjør det likevel. Det tar fire minutter. Elevene synes det er litt langdrygt, helt til de skjønner at det er arket som gjør at de får være med.

Dette er en **risikovurdering**, og den skal du gjøre før forsøk også. Risiko handler ikke bare om hvor farlig noe er. Den har to deler: hvor sannsynlig det er at det skjer, og hvor alvorlig det blir hvis det skjer.`,
    { regel: "**risiko = sannsynlighet · konsekvens**\n\nBegge deler får et tall fra 1 (liten) til 5 (stor). Risikotallet blir mellom 1 og 25.", navn: "Risikotallet" },
    { f: risikomatrise([[5, 1, "A"], [2, 4, "B"], [1, 5, "C"]]), t: "A: Søle vann på gulvet. B: Etsende væske i øyet. C: Alvorlig brann. Tallene er anslag, og folk kan være uenige om dem." },
    `Tallene er ikke målinger. De er anslag, og poenget er samtalen dere har mens dere setter dem. En fare med høy konsekvens fortjener oppmerksomhet selv om risikotallet er lavt.

### Tiltak

Et **tiltak** gjør risikoen mindre. Noen tiltak senker *sannsynligheten*: Begerglasset står midt på benken, håret er satt opp, bare én om gangen henter varmt vann. Andre senker *konsekvensen*: Vernebrillene stopper spruten når uhellet først er ute.

De beste tiltakene fjerner faren helt. Kan du bruke eddik i stedet for saltsyre? Kan du klare deg med mindre mengde, eller med svakere løsning? Spør om det først. Hansker og briller er det siste laget, ikke det første.`,
    { eks: "Elevene skal dryppe eddik på biter av kalkstein og se hva som skjer. Lag en risikovurdering.", los: ["**Farer:** Eddik kan sprute i øynene. Glass kan knuse. Noen kan få det for seg å smake.", "**Eddik i øyet:** sannsynlighet 2, konsekvens 3. Risikotall 2 · 3 = 6. Vanlig eddik er 7 % og svir kraftig. Eddikessens på 35 % er etsende og ville gitt konsekvens 5.", "**Tiltak:** Bruk vanlig eddik, ikke essens (mindre konsekvens). Drypp med pipette i stedet for å helle (mindre sannsynlighet). Vernebriller på alle, også dem som bare ser på.", "**Etter tiltakene:** sannsynlighet 1, konsekvens 2. Risikotallet er nede i 2.", "**Hvis det likevel skjer:** Skyll øyet med lunkent vann med en gang, og si fra."] },
    `### Merkene på flaskene

Kjemikalier som selges, har faremerker. De samme merkene brukes i store deler av verden, slik at du kan lese dem selv om du ikke kan språket. Les også signalordet: «Fare» er mer alvorlig enn «Advarsel».`,
    { rad: [{ f: F.fare("etsende"), t: "Etsende" }, { f: F.fare("brannfarlig"), t: "Brannfarlig" }, { f: F.fare("giftig"), t: "Akutt giftig" }, { f: F.fare("kronisk"), t: "Kan gi varig skade på helsen" }], t: "Fire av de ni faremerkene. Utropstegnet, som ikke er vist her, betyr irriterende eller helseskadelig." },
    `På laboratoriet gjelder dette alltid: Ikke spis, drikk eller smak. Lukt ved å vifte lufta mot deg. Bruk vernebriller når noen i rommet varmer opp eller bruker kjemikalier. Skal en syre fortynnes, heller du syren sakte i vannet, aldri omvendt. Hell ikke rester tilbake i flaska. Vask hendene når du er ferdig.

### Når noe går galt`,
    { tab: [["Uhell", "Hva du gjør"], ["Etsende stoff på huden eller i øyet", "Skyll med rennende, lunkent vann med en gang, i minst 30 minutter. Ta av tilsølte klær og kontaktlinser. Ring Giftinformasjonen: 22\u00a059\u00a013\u00a000."], ["Brannskade", "Kjøl med lunkent, rennende vann (omtrent 20 °C) i 20 minutter. Ikke bruk is."], ["Kutt", "Press noe rent mot såret, og hold det høyt."], ["Brann du ikke kan slokke straks", "Varsle, gå ut, lukk døra. Ring 110 fra et trygt sted."], ["Alvorlig skade", "Ring 113."], ["Du finner noe ute som kan være ammunisjon eller giftig avfall", "Ikke rør det. Gå unna, merk deg stedet, og ring politiet på 112."]] },
    `Si alltid fra til læreren, også om små uhell. Det er ikke for å gi noen skylda. Et uhell ingen får vite om, skjer én gang til.

### Brann

En brann trenger tre ting samtidig: noe som kan brenne, oksygen og nok varme. Det kalles **branntrekanten**. Tar du bort én side, slokner brannen.`,
    { f: trekant(), side: true },
    `Et lokk på kjelen stenger oksygenet ute. Vann på et leirbål tar bort varmen. Skrur du av gassen, tar du bort brenselet.

Hell aldri vann på brennende fett. Fettet er mye varmere enn 100 °C, og flyter på vannet. Vannet synker, blir til damp på et øyeblikk og kaster det brennende fettet ut i rommet. Bruk lokk eller brannteppe, og slå av plata.`,
    { tenk: "I sjøforklaringen står det at Moe gikk til luken med lykt, etter at Lian hadde kjent en stram lukt der. Hvilken side av branntrekanten kan lykta ha vært, hvis det var noe brennbart i lufta?", svar: "Lykta kan ha vært varmen. Oksygen er det i lufta. Da er spørsmålet hva brenselet i så fall var. Protokollen sier ingenting om det." }
  ], oppg: [
    { grad: 1, sp: "Hvilke tre ting må til for at noe skal brenne?", svar: "Brensel (noe som kan brenne), oksygen og nok varme." },
    { grad: 2, sp: "En fare har sannsynlighet 3 og konsekvens 4. Etter et tiltak er sannsynligheten 1. Hva var risikotallet før, og hva er det etterpå?", svar: "Før: 3 · 4 = 12. Etterpå: 1 · 4 = 4." },
    { grad: 2, sp: "Du får sprut av et etsende rensemiddel i øyet hjemme. Hva gjør du, hvor lenge, og hvem ringer du?", svar: "Skyll straks med lunkent, rennende vann i minst 30 minutter. Ta ut kontaktlinser. Få noen til å ringe Giftinformasjonen, 22\u00a059\u00a013\u00a000, mens du skyller." },
    { grad: 3, sp: "Hvilken side av branntrekanten fjernes?\n\na) Et brannteppe legges over en brennende kjele.\n\nb) Skogbrannfolk hogger en bred gate uten trær.\n\nc) Et bål blir overøst med vann.", svar: "a) oksygenet b) brenselet c) varmen (vannet og dampen kjøler, og dampen stenger også ute noe av lufta)" },
    { grad: 4, sp: "En gruppe skal varme en saltløsning i en skål over en brenner til vannet er borte. Mot slutten kan salt sprette ut av skåla. Lag en risikovurdering med to farer, tall før og etter tiltak, og si om tiltakene virker på sannsynlighet eller konsekvens.", svar: "For eksempel: Salt spretter i øyet: 3 · 3 = 9. Tiltak: Slå av brenneren før det er helt tørt (sannsynlighet 1) og bruk vernebriller (konsekvens 1): 1 · 1 = 1. Brannskade av varm skål: 3 · 3 = 9. Tiltak: Bruk digeltang og vent til skåla er kald (sannsynlighet 1): 1 · 3 = 3. Andre tall kan være like gode når de er begrunnet." },
    { grad: 5, sp: "Matrisen gir samme risikotall, 5, til «søle vann på gulvet» (5 · 1) og «alvorlig brann» (1 · 5). Er de to farene like viktige å gjøre noe med? Drøft hva risikotallet fanger opp, og hva det skjuler.", svar: "Tallet er like stort, men farene er ulike. Vannsølet kan tørkes opp, mens en alvorlig brann ikke kan gjøres om. Mange velger derfor å alltid ha tiltak når konsekvensen er 4 eller 5, uansett sannsynlighet. Tallet er nyttig for å sortere og diskutere, men det er bygd på anslag og kan ikke ta avgjørelsen alene." }
  ] },

  { navn: "Test deg selv", km: "KM13854 KM13855 KM13857", inn: [
    `I de andre delene vet du hva oppgavene handler om. Her vet du det ikke, og det er forskjellen på å øve og å kunne. Les hele oppgaven før du svarer, og spør deg selv: Er dette et spørsmål om variabler, om usikkerhet, om årsak eller om risiko? Ofte er det flere på en gang.

Når du skal **vurdere** en undersøkelse andre har gjort, kan du gå gjennom de samme fire spørsmålene hver gang.`,
    { regel: "1. **Var sammenligningen rettferdig?** Var bare én ting ulik?\n2. **Hvor mange målinger?** Er forskjellen større enn usikkerheten?\n3. **Kan det finnes en annen forklaring?** En felles årsak, eller tilfeldigheter?\n4. **Sier konklusjonen mer enn dataene?**", navn: "Fire spørsmål til en undersøkelse" },
    { eks: "En nettbutikk skriver: «Vi ga 12 personer vår nye øretelefon. Etter en måned sa 10 av dem at de hørte bedre musikk enn før. Det er vitenskapelig bevist at den virker!» Vurder påstanden.", navn: "Mønstersvar: vurdere en påstand", los: ["**Sammenligning:** Det var ingen kontrollgruppe. De visste også hvilken øretelefon de fikk, og det påvirker hva folk synes de hører. En bedre test er å la dem prøve to øretelefoner uten å vite hvilken som er hvilken.", "**Antall:** 12 personer er få. Med et annet utvalg kunne tallet blitt et ganske annet.", "**Andre forklaringer:** Nye øretelefoner er nesten alltid bedre enn gamle, slitte. Det sier ingenting om akkurat denne.", "**Konklusjonen:** «Vitenskapelig bevist» er for sterkt. Det undersøkelsen viser, er at 10 av 12 var fornøyde.", "**Hva svaret viser:** Det peker på bestemte svakheter, og det sier hvordan undersøkelsen kunne vært bedre. «Dette er dårlig forskning» er ikke nok."] },
    `### Saken: fire hypoteser

Før kameraene har vært nær forskipet, skriver gruppa opp alle forklaringene de kan komme på. De ender med fire. Så gjør de det retten ikke gjorde i 1919: De skriver ned hva de venter å finne, *før* de ser etter.`,
    { tab: [["Hypotese", "Hvis den stemmer, må vi finne …"], ["Skipet traff en **mine**", "Et hull under vannlinja der platene er presset *inn*. Minen går av utenfor skroget."], ["Skipet gikk på **grunn**", "En lang flenge eller skrapemerker langs bunnen, og et skjær i nærheten."], ["**Kjelen** eksploderte", "En sprengt kjel og store skader midtskips."], ["Noe i **lasten** gikk av", "Skader rundt lasterommet, med plater som er presset …"]], t: "Den siste ruta står åpen. Den skal du fylle ut selv." },
    `Legg merke til hva dette gjør med undersøkelsen. Nå kan de ta feil. Finner de ut at platene peker den veien minehypotesen ikke kan forklare, er de nødt til å forkaste den, enten de liker det eller ikke. Uten forutsigelsene kunne de ha sett på det samme hullet og sagt: «Ja, se der, akkurat som en mine.»

Den fella har et navn, **bekreftelsesfella**: Vi legger merke til det som passer med det vi alt tror, og overser resten. Retten hadde hørt om to minesprengte fartøyer bare noen uker før. Da de fikk høre om et brak, visste de svaret. Fyrbøter Lians klage over lukten kom med i protokollen, men ingen stilte et eneste spørsmål om den.

Elevene kan ikke undersøke forskipet ennå. Garnet er i veien, og sikten er dårlig til planktonet er borte. Det første de får opp fra vraket, blir noe helt annet: en hvit klump, litt større enn et egg.`,
    { f: vrakplan(1, { garn: true }), t: "Kartet over vraket i september 2026. Det får flere tall etter hvert som gruppa finner mer." }
  ], oppg: [
    { grad: 1, sp: "Forklar hva som skiller en systematisk feil fra en tilfeldig feil, med ett eksempel på hver.", svar: "En systematisk feil slår ut like mye og samme vei hver gang, for eksempel en vekt som ikke er nullstilt. En tilfeldig feil slår ut begge veier, for eksempel at du trykker litt ulikt på stoppeklokka." },
    { grad: 2, sp: "Fire dybdemålinger over vraket ga 38,1 · 37,8 · 38,3 og 37,8 m. Skriv dybden med usikkerhet. Rund av til én desimal.", svar: "Summen er 152,0 m, og gjennomsnittet er 38,0 m. Usikkerheten er (38,3 − 37,8) : 2 = 0,25 m, altså omtrent 0,3 m. Dybden er 38,0 ± 0,3 m." },
    { grad: 3, sp: "Fyll ut den åpne ruta i tabellen over hypotesene. Begrunn svaret.", svar: "Platene må være presset ut. Kreftene kommer innenfra, og da bøyes platene bort fra lasterommet." },
    { grad: 3, sp: "Dybden varierer med tidevannet. Målingene i juni ble gjort ved fjære og målingene i september ved flo, og forskjellen er 2 m. Er dette en tilfeldig eller en systematisk feil hvis man glemmer å rette for det? Hvordan kan den rettes?", svar: "Systematisk: Alle målingene ved flo blir for store, og like mye. Den rettes ved å trekke fra vannstanden på det tidspunktet, slik at alle dybder regnes fra samme nivå." },
    { grad: 4, sp: "En gruppe undersøker om vannets temperatur bestemmer hvor mye sukker som kan løses. De bruker 100 mL vann hver gang og får 180 g ved 0 °C, 205 g ved 20 °C, 240 g ved 40 °C og 290 g ved 60 °C. Skriv en konklusjon som ikke sier for mye, og nevn to feilkilder med retning.", svar: "Konklusjon: I forsøket løste det seg mer sukker jo varmere vannet var, fra 180 g ved 0 °C til 290 g ved 60 °C. Vi vet ikke hva som skjer over 60 °C. Feilkilder: Vannet kan ha blitt kaldere mens de rørte, så målingen ved 60 °C kan være for lav. Vann som fordamper, gjør at det er plass til mindre sukker, og det gir også for lavt tall." },
    { grad: 5, sp: "Et funn kan passe med to hypoteser på en gang. Et stort hull i forskipet passer både med en mine og med noe i lasten. Forklar hvorfor det er bedre å lete etter funn som *skiller* mellom hypotesene, enn etter funn som bekrefter en av dem.", svar: "Et funn som passer med begge, endrer ikke hvem av dem som er mest sannsynlig. Først når hypotesene forutsier ulike ting, for eksempel plater bøyd inn eller ut, kan en observasjon vise at en av dem er feil. Leter man bare etter bekreftelser, finner man dem nesten alltid." },
    { grad: 5, sp: "Lag en risikovurdering for å ta fire elever med på arbeidsbåten i september. Finn tre farer, sett tall før og etter tiltak, og skriv hvilken fare du mener er viktigst, med begrunnelse.", svar: "For eksempel: Falle i sjøen: 2 · 5 = 10, med redningsvest, rekkverk og regler for hvor man får stå: 1 · 3 = 3. Klemme fingre i vinsjen: 3 · 3 = 9, med avstand og bare én som styrer: 1 · 3 = 3. Kulde: 3 · 2 = 6, med varme klær og korte økter: 1 · 2 = 2. Å falle i sjøen er viktigst fordi konsekvensen kan være døden." }
  ] }
  ],
  sam: ["En hypotese er et forslag til svar som kan testes: hvis … så … fordi. En teori er en grundig testet forklaring.", "Endre den uavhengige variabelen, mål den avhengige, og hold de kontrollerte like.", "Kan du ikke gjøre et forsøk, lager du forutsigelser: Hva må finnes hvis hypotesen stemmer?", "Skriv målinger som gjennomsnitt ± usikkerhet. Usikkerheten er omtrent (størst − minst) : 2.", "Tilfeldige feil spriker til begge sider. Systematiske feil drar alle samme vei og må finnes.", "At to ting følges ad, beviser ikke at den ene er årsaken.", "Risiko = sannsynlighet · konsekvens. Gjør tiltak før forsøket begynner.", "Etsende stoff skylles i minst 30 minutter. Brannskader kjøles i 20 minutter."]
}
]);
}
