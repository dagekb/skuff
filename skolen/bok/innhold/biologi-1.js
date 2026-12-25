/* Biologi 1 (VG2): «Flokken i Nordfjella». Den røde tråden er skrantesjuken i Nordfjella, fra tirsdag 15. mars 2016 til 2026. ALT i tråden er ekte.
   Leseren får bare vite det som var kjent på det tidspunktet kapitlet er kommet til. At bestanden ble tatt ut, og alt som skjedde på Hardangervidda, kommer først i kapittel 10, og skal ikke røpes i ordlista, på baksiden, i kapittelnavn, i figurer eller i fasiten før det.
   ti 15.3.2016 simla faller om (Benestad m.fl. 2016: ca. 400 dyr, en pil var borte, 41,9 °C, 43 kg, 3–4 år) | ma 4.4.2016 svaret kunngjøres | 12.5 og 27.5.2016 to gamle elgkyr i Selbu, annen type
   20.8, 6.9 og 10.9.2016 tre til fra jakta (simla 10.9. først diagnostisert i april 2018, da lymfeknutene fra tidlig jakt ble analysert) | ti 28.3.2017 GPS-merket bukk avlivet | 29.3.2017 VKM | 20.4 Mattilsynet | ma 8.5.2017 departementet | 10.8.2017–1.5.2018 uttaket
   3.9.2020 Hardangervidda, bukk | sept. 2022 simle | 8.12.2022 ingen statlig uttak | 31.3.2026 rapport om ny flokk i sone 1 | 4.11.2026 Veterinærinstituttet: mer sannsynlig at det finnes smitte på Hardangervidda enn at bestanden er fri
   Kilder: Veterinærinstituttet og NINA (rapport 13/2018 og 1522, statusrapport 2026, rapport 50/2026 om samisk kunnskap om brunst), VKM 2017 og 2021, Miljødirektoratet (M-779, rødlista 2021 og fremmedartslista 2023 hos Artsdatabanken, naturindeks 2025), Mattilsynet, SNL, Landbruksdirektoratet,
   FHI (vaksinasjonsprogrammet og dekning 2025, Kreftregisteret 2025), NORM/NORM-VET 2025, WHO 2025, Lovdata (naturmangfoldloven), Stokkan m.fl. 2013, Steyaert 2018 og Arnberg 2022 (lynet på Hardangervidda).
   Funnet på (og sagt i «Slik bruker du boka»): Iselin, Deniz og Malin, og alle målingene deres. Tegnesakene deles gjennom BOKER["biologi-1"].v. Ett kapittel per fil. */
{
const S = "var(--ink)", BLA = "#2d6db3", ROD = "#c4402f", GRONN = "#3f8a57", GUL = "#eeb43a", GRA = "#8b96a0", ORANSJE = "#e07b2c", LILLA = "#6b56a8", BRUN = "#8a6a4f", MORK = "#22272e", HVIT = "#f7f9fb", HAV = "#c3dce8", JORD = "#dcd5c4", SERIF = "Kildeserif,Georgia,serif";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 3, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 600, k = "", serif = false, halo = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.2)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${SERIF}"` : ""}${halo ? ` stroke="${halo}" stroke-width="${rd(s * .24)}" stroke-linejoin="round" paint-order="stroke"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 2.8) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h, ekstra = "") => svg.replace(/^<svg [^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}" ${ekstra}>`);
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const terning = fro => { let k = fro; return () => (k = (k * 16807) % 2147483647) / 2147483647; };
const flytkort = (l, o = {}) => { const n = l.length, b = o.b || 640 / n - 22, h = o.h || 84, H = h + 8, sk = o.s || rd(Math.min(18, (b - 14) / (.475 * Math.max(...l.flatMap(x => x[0].split("\n").map(t => t.length)))))); return fig(n * (b + 26) - 26, H, l.map(([t, f], i) => R(i * (b + 26), 4, b, h, f, 8, 2) + TX(i * (b + 26) + b / 2, 4 + h / 2 + 6 - (t.split("\n").length - 1) * 11, t, { s: sk }) + (i ? pil(i * (b + 26) - 24, 4 + h / 2, i * (b + 26) - 3, 4 + h / 2, S, 2.8) : "")).join(""), o.alt || l.map(x => x[0].replace(/\n/g, " ")).join(", så "), o.maks || 600); };
const blande = (a, b, t) => "#" + [0, 2, 4].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, "0")).join("");
const lapper = (l, alt) => fig(640, l.length * 58 + 4, l.map(([a, b, f], i) => R(2, 4 + i * 58, 176, 50, f, 7, 2) + TX(90, 35 + i * 58, a, { s: 19, f: MORK }) + TX(194, b.includes("\n") ? 24 + i * 58 : 35 + i * 58, b, { s: 18, a: "start", v: 500 })).join(""), alt, 620);
/* Diagram: { x: [fra, til, steg], y: […], xn, yn, serier: [{ p, f, navn, sted, punkt, linje, glatt, stiplet, feil }], b, h, soner: [[x0, x1, farge, navn]], xt } */
const diagram = o => {
  const b = o.b || 460, h = o.h || 290, L = o.L || 62, T0 = 32, X1 = b - 16, Y1 = h - 48, [xa, xb, xs] = o.x, [ya, yb, ys] = o.y, X = v => L + (v - xa) / (xb - xa) * (X1 - L), Y = v => o.ned ? T0 + (v - ya) / (yb - ya) * (Y1 - T0) : Y1 - (v - ya) / (yb - ya) * (Y1 - T0); let u = "";
  for (const [a, c, f, n] of o.soner || []) u += `<rect x="${rd(X(a))}" y="${T0}" width="${rd(X(c) - X(a))}" height="${Y1 - T0}" fill="${f}" opacity=".35"/>` + (n ? TX((X(a) + X(c)) / 2, T0 + 17, n, { s: 15 }) : "");
  for (let v = ya; v <= yb + 1e-9; v += ys) u += strek(`M${L} ${rd(Y(v))}H${X1}`, S, 1, 'opacity=".2"') + TX(L - 8, Y(v) + 5, tall(Math.round(v * 1000) / 1000), { s: 15, a: "end", v: 500 });
  for (let v = xa; v <= xb + 1e-9; v += xs) u += strek(`M${rd(X(v))} ${Y1}v6`, S, 1.6) + TX(X(v), Y1 + 22, o.xt ? o.xt(v) : tall(Math.round(v * 1000) / 1000), { s: 15, v: 500 });
  const glatt = p => p.map(([x, y], i) => { if (!i) return `M${rd(X(x))} ${rd(Y(y))}`; const q = p[i - 1], e = p[i - 2] || q, n = p[i + 1] || p[i]; return `C${rd(X(q[0] + (x - e[0]) / 6))} ${rd(Y(q[1] + (y - e[1]) / 6))} ${rd(X(x - (n[0] - q[0]) / 6))} ${rd(Y(y - (n[1] - q[1]) / 6))} ${rd(X(x))} ${rd(Y(y))}`; }).join("");
  for (const s of o.serier) { const f = s.f || BLA; if (s.linje !== false) u += strek(s.glatt === false ? "M" + s.p.map(([x, y]) => `${rd(X(x))} ${rd(Y(y))}`).join("L") : glatt(s.p), f, 3, s.stiplet ? 'stroke-dasharray="7 7"' : ""); if (s.feil) u += s.p.map(([x, y]) => strek(`M${rd(X(x))} ${rd(Y(y - s.feil))}V${rd(Y(y + s.feil))}M${rd(X(x) - 6)} ${rd(Y(y - s.feil))}h12M${rd(X(x) - 6)} ${rd(Y(y + s.feil))}h12`, S, 1.8)).join(""); if (s.punkt !== false) u += s.p.map(([x, y]) => C(X(x), Y(y), 5, f, 1.8)).join(""); if (s.navn) u += TX(X(s.sted[0]), Y(s.sted[1]), s.navn, { s: 16, f, halo: "#fff", a: s.a || "middle" }); }
  return fig(b, h, R(L, T0, X1 - L, Y1 - T0, "#fff", 0, 0) + u + (o.ekstra ? o.ekstra(X, Y) : "") + strek(`M${L} ${T0 - 6}V${Y1}H${X1 + 4}`, S, 2.2) + TX(4, 17, o.yn, { s: 15.5, a: "start" }) + TX(X1, h - 5, o.xn, { s: 15.5, a: "end" }), o.alt, o.maks || b);
};
/* ---------- Søyler med feilstrek: [[navn, verdi, feil, farge]] ---------- */
const soyler = (l, o = {}) => { const b = o.b || 560, h = o.h || 280, L = o.L || 58, Y1 = h - (o.xn ? 50 : 32), m = o.maks, Y = v => Y1 - v / m * (Y1 - 34), B = (b - L - 12) / l.length, bb = Math.min(B * .62, o.bb || 90); let u = "";
  for (let v = 0; v <= m + 1e-9; v += o.steg) u += strek(`M${L} ${rd(Y(v))}H${b - 8}`, S, 1, 'opacity=".2"') + TX(L - 8, Y(v) + 5, tall(Math.round(v * 1000) / 1000), { s: 16, a: "end", v: 500 });
  u += l.map(([n, v, f, k], i) => { const x = L + B * (i + .5); return R(x - bb / 2, Y(v), bb, Y1 - Y(v), k || "#7fa9d4", 2, 1.8) + (f ? strek(`M${rd(x)} ${rd(Y(v - f))}V${rd(Y(v + f))}M${rd(x - 9)} ${rd(Y(v - f))}h18M${rd(x - 9)} ${rd(Y(v + f))}h18`, S, 2.2) : "") + (o.verdi === false ? "" : TX(f ? x + bb / 2 + 5 : x, Y(v) - (f ? -5 : 8), tall(v), { s: 17, a: f ? "start" : "middle" })) + TX(x, Y1 + 21, n, { s: 17 }); }).join("");
  return fig(b, h + (l.some(x => x[0].includes("\n")) ? 14 : 0), u + strek(`M${L} 28V${Y1}H${b - 6}`, S, 2.2) + TX(4, 17, o.yn, { s: 16.5, a: "start" }) + (o.xn ? TX(b - 8, h - 6, o.xn, { s: 16.5, a: "end" }) : ""), o.alt, o.bredde || b); };
/* ---------- Kapittel 1 ---------- */
const reinsdyr = (x, y, b, snu = false) => F.dyr("rein", { b, x, y, snu, tett: true, skygge: false });
const vinterfjell = () => { const r = terning(16); let u = `<defs><clipPath id="vfc"><rect width="640" height="350" rx="6"/></clipPath><linearGradient id="vfh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fc3dc"/><stop offset="1" stop-color="#e9f1f5"/></linearGradient></defs><g clip-path="url(#vfc)">` + R(0, 0, 640, 350, "url(#vfh)", 0, 0);
  u += P("M-10 150L70 92L128 118L204 58L262 104L330 74L410 128L486 86L560 122L650 80V360H-10Z", "#b9cddb", 0) + P("M204 58L262 104L240 124L214 100L188 128L168 86ZM486 86L560 122L528 136L500 112L470 132L452 104ZM70 92L128 118L96 126L62 118L40 113Z", "#f4f8fa", 0);
  u += P("M-10 190C80 150 190 176 300 160C420 142 520 172 650 146V360H-10Z", "#dfe9ef", 0) + P("M-10 236C110 200 240 226 360 214C480 202 560 214 650 200V360H-10Z", "#eef4f7", 0) + P("M-10 300C140 270 300 296 440 286C540 279 600 284 650 276V360H-10Z", "#f9fbfc", 0);
  u += seri(9, i => P(`M${rd(20 + r() * 590)} ${rd(214 + r() * 110)}q9 -11 20 -2q8 6 3 7h-22z`, "#8d98a1", 0, S, 'opacity=".55"'));
  // flokken
  const fl = []; for (let i = 0; i < 30; i++) fl.push([190 + r() * 330 + (i % 3) * 14, 150 + r() * 58]); fl.sort((a, b) => a[1] - b[1]); u += fl.map(([x, y], i) => reinsdyr(x, y - 16, 20 + (y - 150) * .36, i % 5 === 0)).join("");
  // sporet
  const p = [[214, 226], [188, 240], [165, 256], [146, 273], [131, 291], [119, 309], [108, 327], [98, 345]], bane = (d, a, b) => p.slice(a, b).map(([x, y], i) => `${i ? "L" : "M"}${x + d} ${y}`).join("");
  u += strek(bane(-3, 0, 8), "#7f96a6", 4, 'stroke-dasharray="1 9"') + strek(bane(5, 0, 4), "#7f96a6", 4, 'stroke-dasharray="1 9"') + strek(bane(6, 3, 8), "#7f96a6", 3.4);
  // helikopter
  u += G(520, 44, 1, strek("M-34 -14H34", "#33404a", 2.4) + strek("M0 -14V-6", "#33404a", 2.4) + P("M-22 0C-22 -9 -8 -9 6 -8L44 -7V-2L10 6C-6 9 -22 9 -22 0Z", "#33404a", 0) + strek("M44 -12V2M-14 12H14M-6 6v6M8 6v6", "#33404a", 2.2) + P("M-19 -1C-18 -6 -12 -6 -8 -6V0Z", "#cfe0ea", 0));
  return fig(640, 350, u + "</g>", "Snødekt høyfjell. En flokk på omtrent tretti villrein går over en rygg, og et helikopter flyr over dem. Et enslig spor går bort fra flokken og nedover. I den siste delen av sporet er det en sammenhengende strek på den ene siden, som etter et bein som slepes", 640); };
const nordfjellakart = (o = {}) => F.kart("norge", { utsnitt: [58.6, 4.4, 62.5, 12.4], punkt: [["Nordfjella", 60.75, 7.75, "rod", "h"], ["Oslo", 59.91, 10.75, "bla", "h"], ["Bergen", 60.39, 5.32, "bla", "h"], ...(o.punkt || [])], navn: [], maks: 460, alt: o.alt || "Kart over Sør-Norge. Nordfjella ligger omtrent midt mellom Bergen og Oslo, litt nærmere Bergen, og nord for Hardangervidda" });
const bokser = () => { const boks = (x, k, n, t) => { let u = strek(`M${x} 176h0`, S, 1); if (k) u += R(x - 46, 66, 92, 122, k, 16, 2.2) + seri(26, i => { const a = x - 40 + (i * 37) % 80, b = 74 + (i * 23) % 106; return strek(`M${a} ${b}q4 -5 8 0`, k === "#e9dcc0" ? "#c3ad82" : "#6f8598", 1.8); }) + (n[2] ? seri(5, i => P(`M${x - 36 + i * 18} ${194 + (i % 2) * 5}q5 8 0 11q-5 -3 0 -11z`, "#5f9fc9", 0)) : "");
    u += R(x - 29, 62, 58, 118, "#c9d1d9", 6, 2.4) + E(x, 62, 29, 7, "#e4e9ee", 2.2) + strek(`M${x} 24V104`, ROD, 4) + strek(`M${x} 24V60`, "#fff", 1.4) + C(x, 18, 0, "#fff", 0) + TX(x, 236, t, { s: 19 }); return u; };
  return fig(640, 268, strek("M20 206H620", S, 0) + boks(120, "", [], "bar boks\n(kontroll)") + boks(320, "#e9dcc0", [], "tørr ull") + boks(520, "#9db3c4", [0, 0, 1], "våt ull"), "Tre like bokser med varmt vann og termometer: en uten noe rundt, en pakket i tørr ull og en pakket i våt ull", 560); };
const blink = () => { const r = terning(77), mal = (x, p, t) => [62, 42, 22].map((k, i) => C(x, 82, k, ["#e8eef3", "#c9dbe9", "#f3c9c0"][i], 1.8)).join("") + p.map(([a, b]) => C(x + a, 82 + b, 5.4, MORK, 1.6, "#fff")).join("") + TX(x, 172, t, { s: 18 }), sp = seri; const til = Array.from({ length: 9 }, () => [(r() - .5) * 92, (r() - .5) * 92]), sys = Array.from({ length: 9 }, () => [34 + (r() - .5) * 30, -28 + (r() - .5) * 30]);
  return fig(560, 200, mal(140, til, "tilfeldige feil:\nspriker rundt midten") + mal(420, sys, "systematisk feil:\nsamlet på feil sted"), "To blinker. På den ene ligger ni treff spredt på alle kanter rundt midten. På den andre ligger ni treff tett sammen, men oppe til høyre for midten", 500); };
const LAVNAER = [10, 25, 15, 30, 5, 20, 35, 15, 25, 20], LAVLANGT = [45, 30, 55, 40, 25, 60, 35, 50, 45, 65];
const lavprikker = () => { const b = 520, h = 294, Y = v => 262 - v / 80 * 226, gr = (x, l, f, n) => { const m = l.reduce((a, c) => a + c) / l.length, s = Math.sqrt(l.reduce((a, c) => a + (c - m) ** 2, 0) / (l.length - 1)), sett = {}; return R(x - 70, Y(m + s), 140, Y(m - s) - Y(m + s), f, 0, 0, S, 'opacity=".22"') + strek(`M${x - 70} ${rd(Y(m))}h140`, f, 4) + l.map(v => { const k = sett[v] = (sett[v] || 0) + 1; return C(x + (k - 1) * 16 - 8 * (l.filter(q => q === v).length - 1), Y(v), 6, f, 1.8); }).join("") + TX(x, 286, n, { s: 18 }) + TX(x + 76, Y(m) + 6, tall(m), { s: 18, a: "start", f }); };
  let u = ""; for (let v = 0; v <= 80; v += 20) u += strek(`M50 ${rd(Y(v))}H510`, S, 1, 'opacity=".2"') + TX(42, Y(v) + 5, tall(v), { s: 16, a: "end", v: 500 });
  return fig(b, h, u + gr(170, LAVNAER, ORANSJE, "2 m fra stien") + gr(390, LAVLANGT, GRONN, "50 m fra stien") + strek("M50 30V262H512", S, 2.2) + TX(4, 17, "lavdekke (%)", { s: 16.5, a: "start" }), "Ti målinger fra hvert sted, som prikker. To meter fra stien ligger de fra 5 til 35 prosent med gjennomsnitt 20. Femti meter fra stien ligger de fra 25 til 65 med gjennomsnitt 45. Et skravert felt viser ett standardavvik til hver side", 480); };
// Alle 184 756 måter å dele de tjue rutene i to grupper på ti: hvor stor blir forskjellen i snitt?
const stokking = () => { const alle = [...LAVNAER, ...LAVLANGT], sum = alle.reduce((a, c) => a + c), ant = Array.from({ length: 11 }, () => ({})); ant[0][0] = 1; for (const v of alle) for (let k = 9; k >= 0; k--) for (const s in ant[k]) ant[k + 1][+s + v] = (ant[k + 1][+s + v] || 0) + ant[k][s]; const d = {}; for (const s in ant[10]) d[(2 * s - sum) / 10] = ant[10][s]; return d; };
const stokkfig = () => { const d = stokking(), m = Math.max(...Object.values(d)), X = v => 320 + v * 10, Y = v => 222 - v / m * 170; return fig(640, 292, Object.entries(d).map(([k, v]) => R(X(+k) - 4.4, Y(v), 8.8, 222 - Y(v), Math.abs(+k) >= 25 ? ROD : "#9fb9cf", 0, .8)).join("") + strek("M20 222H620", S, 2.2) + [-30, -20, -10, 0, 10, 20, 30].map(v => strek(`M${X(v)} 222v6`, S, 1.8) + TX(X(v), 246, tall(v), { s: 17, v: 500 })).join("") + pil(570, 130, 570, 216, ROD, 3) + TX(612, 100, "det de målte:\n25", { s: 18, f: ROD, a: "end" }) + TX(10, 18, "antall måter å dele rutene på", { s: 17, a: "start" }) + TX(630, 280, "forskjell i snitt (prosentpoeng)", { s: 17, a: "end" }), "Et klokkeformet søylediagram over alle mulige forskjeller. Toppen ligger på 0, og søylene er nesten borte ved 20. Forskjellen elevene målte, 25, ligger helt ytterst til høyre der det nesten ikke er søyler", 580); };
const oppdag = () => { const l = (p, til = 300) => Array.from({ length: 31 }, (_, i) => [i * til / 30, 100 * (1 - Math.pow(1 - p, i * til / 30))]); return diagram({ x: [0, 300, 50], y: [0, 100, 20], xn: "antall dyr som testes", yn: "sjanse for å finne minst ett sykt (%)", b: 540, h: 310, L: 50, serier: [{ p: l(.05), f: GRONN, punkt: false, navn: "5 % syke", sted: [92, 88] }, { p: l(.01), f: BLA, punkt: false, navn: "1 % syke", sted: [186, 68] }, { p: l(.002), f: ROD, punkt: false, navn: "0,2 % syke", sted: [250, 23] }], ekstra: (X, Y) => strek(`M${X(0)} ${Y(95)}H${X(300)}`, S, 1.8, 'stroke-dasharray="6 6"') + TX(X(298), Y(95) - 6, "95 %", { s: 16, a: "end" }), alt: "Tre kurver over sjansen for å finne minst ett sykt dyr når flere og flere testes. Er fem prosent syke, når kurven 95 prosent etter 59 dyr. Er én prosent syke, etter 299 dyr. Er 0,2 prosent syke, er sjansen bare 45 prosent etter 300 dyr" }); };
const prikkspredning = () => { const rad = (y, l, n, f) => strek(`M40 ${y}H600`, S, 2) + l.map((v, i) => { const x = 40 + (v - 40) / 25 * 560, k = l.slice(0, i).filter(q => q === v).length; return C(x, y - 12 - k * 15, 6.5, f, 1.8); }).join("") + TX(40, y - 52, n, { s: 18, a: "start" }); return fig(640, 210, rad(80, [50, 51, 52, 52, 52, 53, 54], "gruppe A: snitt 52, standardavvik 1,3", BLA) + rad(180, [42, 46, 50, 52, 54, 58, 62], "gruppe B: snitt 52, standardavvik 6,8", ORANSJE) + strek(`M${rd(40 + 12 / 25 * 560)} 50V188`, ROD, 2.4, 'stroke-dasharray="6 5"') + [40, 45, 50, 55, 60, 65].map(v => TX(40 + (v - 40) / 25 * 560, 204, tall(v), { s: 16, v: 500 })).join(""), "To grupper med sju målinger hver og samme snitt, 52. I gruppe A ligger prikkene tett rundt snittet. I gruppe B er de spredt fra 42 til 62", 580); };
const transekt = () => { const r = terning(41); let u = `<defs><clipPath id="trc"><rect width="640" height="300" rx="6"/></clipPath></defs><g clip-path="url(#trc)">` + R(0, 0, 640, 300, "#dfe3cf", 0, 0) + seri(90, () => { const x = r() * 640, y = r() * 300; return Math.abs(y - 236) < 26 ? "" : E(x, y, 9 + r() * 10, 5 + r() * 4, "#f3f1df", 0, S, 'opacity=".9"'); }) + P("M-10 226C160 218 420 244 650 228V250C420 266 160 240 -10 248Z", "#b79a74", 0);
  const rute = (x, y, n) => R(x - 12, y - 12, 24, 24, "#ffffffcc", 1, 2.6, ROD) + (n ? TX(x, y + 6, n, { s: 15, f: MORK }) : "");
  u += strek("M40 206H610", ROD, 2, 'stroke-dasharray="7 6"') + strek("M40 60H610", GRONN, 2, 'stroke-dasharray="7 6"') + [4, 9, 17, 22, 26, 31, 38, 41, 47, 50].map((v, i) => rute(40 + v * 11, 206)).join("") + [2, 8, 13, 19, 23, 30, 34, 40, 45, 49].map(v => R(40 + v * 11 - 12, 48, 24, 24, "#ffffffcc", 1, 2.6, GRONN)).join("");
  u += pil(20, 90, 20, 66, MORK, 2.4) + pil(20, 180, 20, 206, MORK, 2.4) + strek("M20 90V180", MORK, 2.4) + TX(34, 140, "50 m", { s: 18, a: "start", f: MORK, halo: "#eef0e2" }) + TX(600, 280, "stien", { s: 18, a: "end", f: MORK }) + TX(320, 32, "linje B, 50 meter fra stien", { s: 18, f: MORK, halo: "#eef0e2" }) + TX(320, 180, "linje A, 2 meter fra stien", { s: 18, f: MORK, halo: "#eef0e2" });
  return fig(640, 300, u + "</g>", "En sti sett ovenfra i lavmark. Langs en linje to meter fra stien ligger ti små ruter med ujevn avstand. Langs en annen linje, femti meter fra stien, ligger ti ruter til. Plassene er trukket ut", 580); };
const ruteskjema = () => { const r = terning(8), n = 10; let u = "", k = 0; const fyll = new Set(); while (fyll.size < 35) { const x = Math.floor(r() * 10), y = Math.floor(r() * 10); if (Math.hypot(x - 3, y - 4) < 3.4 || Math.hypot(x - 8, y - 8) < 1.7) fyll.add(x + "," + y); if (++k > 5000) break; } for (let x = 0; x < n; x++) for (let y = 0; y < n; y++) u += R(8 + x * 22, 8 + y * 22, 22, 22, fyll.has(x + "," + y) ? "#e9e6cf" : "#9aa786", 0, .9, "#5d6650"); return fig(236, 236, u + R(8, 8, 220, 220, "none", 0, 4, BRUN), `En ramme delt i hundre små ruter. ${fyll.size} av dem er dekket av lav`, 220); };
/* ---------- Forsiden ---------- */
const forside = () => { const r = terning(63); let u = `<defs><linearGradient id="bfh" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1c3556"/><stop offset=".5" stop-color="#5f83a6"/><stop offset=".78" stop-color="#e8cdb6"/></linearGradient><linearGradient id="bfs" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e6eef4"/><stop offset="1" stop-color="#a9bfd2"/></linearGradient><clipPath id="bfc"><rect width="1000" height="850" rx="10"/></clipPath></defs><g clip-path="url(#bfc)">` + R(0, 0, 1000, 850, "url(#bfh)", 0, 0);
  u += seri(60, () => C(r() * 1000, r() * 230, .8 + r() * 1.8, "#fff", 0, S, `opacity="${rd(.25 + r() * .6)}"`));
  u += P("M-10 420L90 330L170 372L300 250L382 322L470 276L590 380L700 300L800 366L900 290L1010 360V860H-10Z", "#6f8dab", 0) + P("M300 250L382 322L350 356L312 316L268 352L240 306ZM700 300L800 366L752 384L712 352L668 380L650 337ZM900 290L1010 360V392L946 358L894 380L866 316Z", "#dfe9f1", 0, S, 'opacity=".9"') + P("M90 330L170 372L132 384L92 362L52 386L40 375Z", "#dfe9f1", 0, S, 'opacity=".9"');
  u += P("M-10 500C160 440 330 470 520 430C720 392 860 420 1010 380V860H-10Z", "#9fb6ca", 0) + P("M-10 566C200 500 420 548 640 500C800 468 900 480 1010 458V860H-10Z", "#c3d3e0", 0);
  u += seri(24, i => { const x = 60 + i * 36 + r() * 16, y = 500 - (x > 560 ? (x - 560) * .1 : 0) + Math.sin(x / 90) * 8; return reinsdyr(x, y - 6, 34 + r() * 7, i % 9 === 4); });
  u += P("M-10 700C180 640 460 690 700 650C860 626 940 640 1010 620V860H-10Z", "url(#bfs)", 0) + strek("M-10 760C200 716 420 764 640 734S900 716 1010 706", "#fff", 4, 'opacity=".6"');
  u += seri(16, i => E(470 - i * 31, 788 + Math.sin(i / 2) * 8 + i * 2, 9, 4.6, "#8ea8bd", 0));
  u += E(690, 796, 220, 20, "#7d97ae", 0, S, 'opacity=".55"') + F.dyr("rein", { b: 640, x: 420, y: 268, tett: true, skygge: false });
  return fig(1000, 850, u + "</g>", "En villrein med gevir står i snøen i kveldslys. Bak den går en lang flokk over fjellet, og bak flokken ligger det snødekte topper", 1000); };
const V = { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, BRUN, MORK, HVIT, HAV, JORD, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, blande, lapper, diagram, soyler, reinsdyr, vinterfjell, nordfjellakart, bokser, blink, lavprikker, stokkfig, stokking, oppdag, prikkspredning, transekt, ruteskjema, forside };
const ORD = {
  "abiotisk faktor": "Ikke-levende forhold i et miljø, som temperatur, lys, pH og nedbør.",
  "aktiv transport": "Transport av stoff gjennom en membran mot konsentrasjonsgradienten. Krever energi fra ATP.",
  "allel": "En av flere varianter av det samme genet.",
  "antigen": "Et stoff immunforsvaret kjenner igjen som fremmed, ofte et protein på overflaten av et smittestoff.",
  "antistoff": "Protein fra B-celler som binder seg til et bestemt antigen og merker det for ødeleggelse.",
  "art": "En gruppe individer som kan få fruktbart avkom med hverandre. Grensen er uskarp i praksis.",
  "ATP": "Molekylet cellen bruker som energivaluta. Energi frigjøres når en fosfatgruppe spaltes av.",
  "avhengig variabel": "Det du måler i et forsøk.",
  "bakterie": "Encellet organisme uten cellekjerne. Noen gjør nytte, noen gjør skade, de fleste gjør ingen av delene.",
  "biologisk mangfold": "Variasjonen mellom økosystemer, mellom arter og mellom individer innen en art.",
  "biotisk faktor": "Levende forhold i et miljø, som mat, konkurranse, rovdyr, parasitter og samarbeid.",
  "celleånding": "Nedbrytningen av næringsstoffer med oksygen, som gir ATP, karbondioksid og vann.",
  "cellemembran": "Dobbeltlaget av fosfolipider som omgir cellen og bestemmer hva som slipper inn og ut.",
  "cellevegg": "Stivt lag utenpå cellemembranen hos planter, sopp og bakterier. Hos planter av cellulose.",
  "DNA": "Molekylet som bærer arveinformasjonen, bygd av to tråder med basene A, T, G og C.",
  "diffusjon": "Spredning av et stoff fra høy til lav konsentrasjon, drevet av tilfeldig bevegelse.",
  "diploid": "Celle med kromosomene i par, ett fra hver forelder. Hos mennesket 46 kromosomer.",
  "dobbeltblindt forsøk": "Forsøk der verken deltakeren eller den som måler, vet hvem som får behandling.",
  "egenverdi": "At naturen har verdi i seg selv, ikke bare som nytte for mennesker. Et standpunkt, ikke et måleresultat.",
  "enzym": "Protein som setter opp farten på en bestemt kjemisk reaksjon uten å bli brukt opp.",
  "eukaryot": "Organisme med celler som har cellekjerne og organeller. Dyr, planter, sopp og protister.",
  "evolusjon": "Endring i arvelige egenskaper i en bestand over generasjoner.",
  "flokkimmunitet": "At så mange er immune at smitten ikke finner nok nye verter, og dør ut av seg selv.",
  "fotosyntese": "Prosessen der planter bruker lysenergi til å lage karbohydrat av karbondioksid og vann.",
  "fremmed art": "Art som er ført inn av mennesker til et område der den ikke hører hjemme.",
  "føre-var-prinsippet": "Naturmangfoldloven § 9: Er det risiko for alvorlig eller irreversibel skade på naturmangfoldet, skal mangel på kunnskap ikke brukes som begrunnelse for å utsette eller unnlate tiltak.",
  "gen": "Et avsnitt av DNA-et som koder for et protein eller et RNA-molekyl.",
  "haploid": "Celle med bare ett kromosom av hvert par, som en kjønnscelle.",
  "homeostase": "At kroppen holder indre forhold som temperatur, pH og blodsukker innenfor et smalt område.",
  "homolog": "Om trekk med samme opprinnelse hos ulike arter, selv om de brukes til ulike ting. Motsatt: analog.",
  "hormon": "Signalstoff som skilles ut i blodet og virker på celler med riktig reseptor.",
  "hypotese": "En påstand som kan vise seg å være feil, og som undersøkelsen skal prøve.",
  "immunforsvar": "Kroppens forsvar mot smittestoffer, med en medfødt og en ervervet del.",
  "inkubasjonstid": "Tiden fra smitte til de første symptomene.",
  "kapillær": "Den minste blodåren, med vegg på én celle, der utvekslingen med vevet skjer.",
  "karbohydrat": "Næringsstoff bygd av sukkerenheter. Gir energi, og i planter også struktur.",
  "klorofyll": "Det grønne fargestoffet i kloroplastene som fanger lysenergi.",
  "kontroll": "Ledd i et forsøk som er likt resten, bortsett fra det du undersøker.",
  "korrelasjon": "At to størrelser varierer sammen. Det er ikke det samme som at den ene forårsaker den andre.",
  "kreft": "Celler som deler seg uten å stoppe, fordi flere kontrollmekanismer er satt ut av spill.",
  "kromosom": "DNA pakket sammen med protein. Mennesket har 46, altså 23 par.",
  "meiose": "Celledelingen som lager kjønnsceller. Ett kromosom i hvert par går til hver celle.",
  "mitose": "Celledelingen som lager to like celler med samme antall kromosomer som morcellen.",
  "mutasjon": "Endring i DNA-sekvensen. Kan være skadelig, nøytral eller sjelden til nytte.",
  "nisje": "Den rollen en art har i økosystemet: hva den spiser, hvor den lever og når den er aktiv.",
  "nøkkelart": "Art som betyr langt mer for økosystemet enn antallet skulle tilsi.",
  "næringskjede": "Rekkefølgen energien går gjennom: produsent, førsteforbruker, andreforbruker.",
  "næringsnett": "Alle næringskjedene i et økosystem sett under ett.",
  "organ": "Flere vevstyper satt sammen til en enhet med en bestemt oppgave.",
  "osmose": "Diffusjon av vann gjennom en membran, fra lav til høy konsentrasjon av oppløst stoff.",
  "parasitt": "Organisme som lever på eller i en annen art og tar næring fra den.",
  "pH": "Mål på hvor surt eller basisk noe er. Lav pH er surt.",
  "prevalens": "Hvor stor andel av en bestand som har en sykdom på et gitt tidspunkt.",
  "prion": "Et feilfoldet protein som får andre proteiner av samme slag til å folde seg feil. Har verken arvestoff eller membran.",
  "produsent": "Organisme som lager organisk stoff selv ved fotosyntese, for eksempel en plante.",
  "prokaryot": "Organisme uten cellekjerne, altså bakterier og arkeer.",
  "protein": "Molekyl bygd av aminosyrer i en bestemt rekkefølge. Form og funksjon henger sammen.",
  "recessiv": "Allel som bare kommer til uttrykk når individet har to kopier av det.",
  "reseptor": "Protein som kjenner igjen et bestemt signalstoff og setter i gang en reaksjon i cellen.",
  "resistens": "At bakterier tåler et antibiotikum som før tok livet av dem.",
  "ribosom": "Der proteinene settes sammen etter oppskriften i mRNA.",
  "RNA": "Enkelttrådet molekyl som blant annet frakter oppskriften fra DNA til ribosomet.",
  "rødliste": "Oversikt over arter som er vurdert med tanke på risiko for å dø ut i Norge.",
  "sammenheng": "At to ting opptrer sammen. Årsak må vises på en annen måte.",
  "signalstoff": "Stoff som overfører beskjed mellom celler, i nervesystemet eller gjennom blodet.",
  "smittevei": "Hvordan et smittestoff kommer fra en vert til en ny: kontakt, luft, mat, vann, vektor eller miljø.",
  "standardavvik": "Mål på hvor mye målingene spriker rundt gjennomsnittet.",
  "stamcelle": "Celle som fortsatt kan dele seg og bli til flere ulike celletyper.",
  "suksesjon": "Forutsigbar endring i artssammensetningen over tid, fra pionerarter mot et mer stabilt samfunn.",
  "systematisk feil": "Feil som trekker alle målingene samme vei. Blir ikke mindre av flere målinger.",
  "tilfeldig feil": "Feil som spriker i begge retninger. Blir mindre når du måler flere ganger.",
  "tilpasning": "At et trekk passer til miljøet. Sier ikke at arten har villet det.",
  "toleransekurve": "Kurve som viser hvor godt en art klarer seg ved ulike verdier av en abiotisk faktor.",
  "uavhengig variabel": "Det du endrer på i et forsøk.",
  "alveole": "Lungeblære. Den tynnveggede sekken der oksygen går over i blodet.",
  "antibiotika": "Medisiner som dreper bakterier eller hindrer dem i å vokse. Virker ikke mot virus.",
  "fagocytt": "Hvit blodcelle som spiser mikrober og rester av celler.",
  "hemoglobin": "Jernholdig protein i de røde blodcellene som binder oksygen.",
  "mitokondrie": "Organellen der celleåndingen foregår og det meste av ATP-et lages.",
  "nefron": "Enheten i nyren som filtrerer blodet og lager urin. Hver nyre har omkring en million.",
  "silrør": "Rørene i planten som frakter sukker fra bladene til resten av planten.",
  "spore": "Hvilestadium hos noen bakterier og sopp. Tåler varme og tørke, og spirer når forholdene blir bedre.",
  "synapse": "Overgangen mellom to nerveceller, der signalet går over som et signalstoff.",
  "transpirasjon": "Fordampingen av vann fra bladene, som drar vann oppover i planten.",
  "vedrør": "Rørene i planten som frakter vann og salter fra røttene og opp.",
  "vaksine": "Et preparat som viser immunforsvaret et antigen, slik at det er forberedt ved ekte smitte.",
  "vev": "Mange like celler som gjør den samme jobben.",
  "virus": "Arvestoff i en kapsel. Formerer seg bare inne i en celle, og regnes ikke som levende.",
  "zoonose": "Sykdom som kan smitte mellom dyr og mennesker.",
  "økosystem": "Alt levende i et område sammen med de ikke-levende forholdene rundt."
};
bok("biologi-1", {
  navn: "Biologi 1", under: "Flokken i Nordfjella", fag: ["biologi"], trinn: 12, sett: ["bio-1"], tegn: ["natur", "dyr", "celle", "kropp", "jord"], v: V, forside,
  om: "En tirsdag i mars 2016 finner noen en døende reinsimle i Nordfjella. De leter etter noe helt annet. Tre uker senere vet de hva hun døde av, og da begynner problemet: Ingen i Europa har sett sykdommen i naturen før, og 2000 dyr kan være i fare.\n\nBoka følger den ekte saken fra den dagen. Underveis lærer du biologien på VG2: metode og statistikk, slektskap, celler og celledeling, organer, planter, nerver og hormoner, sykdom og forsvar, økologi og forvaltning. Du får vite det forskerne visste, når de visste det. Så kan du selv tenke over hva du ville gjort.",
  bruk: "Boka har ti kapitler. De ni første følger læreplanen i biologi 1. Hver del begynner med forklaringer og eksempler og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Kapitlene ender med «Test deg selv», der du må finne ut hva oppgavene handler om. Det tiende kapitlet handler om vurdering og muntlig-praktisk eksamen, og der får du også vite hvordan saken gikk. Fasiten står bakerst, sammen med en ordliste.\n\nI hvert kapittel står det en tavle med tre spalter: det man vet, det man ikke vet, og det man må velge likevel. Den er fra den ekte saken, og den blir fylt ut etter hvert.\n\n**Hva som er ekte:** Alt om villreinen, skrantesjuken og Nordfjella har skjedd. Datoer, tall og funn er hentet fra forskere og myndigheter, blant andre Veterinærinstituttet, NINA og Miljødirektoratet. Tall som endrer seg, har årstall.\n\n**Hva som er funnet på:** Iselin, Deniz og Malin, som går i samme biologigruppe, og alle målingene de gjør. De tallene er laget så du kan øve, og de er omtrent slik du kunne ha fått dem selv.",
  ord: ORD
}, () => [

/* ==================== 1 BIOLOGENS ARBEIDSMÅTE ==================== */
{ navn: "Biologens arbeidsmåte", f: vinterfjell(),
  laer: ["gjøre en observasjon om til en problemstilling og en hypotese som kan vise seg å være feil", "planlegge et forsøk med variabler, kontroll og nok målinger, og vite når feltarbeid passer bedre", "regne ut gjennomsnitt, median, standardavvik og prosent, og lese en figur med feilfelt", "si hvor mye det betyr at du har lett etter noe uten å finne det", "føre et feltarbeid fram til en rapport som andre kan stole på"],
  inn: [
    `Tirsdag 15. mars 2016 flyr et helikopter over Nordfjella, fjellet mellom Hallingdal og Sognefjorden. Under det går omtrent 400 villrein. Om bord er det folk som skal feste en radiosender på et av dyrene. De vil finne ut hvordan rein og mennesker deler fjellet.

En bedøvelsespil er borte, og noen må ut i snøen og lete etter den.

I stedet finner de et spor. Det går bort fra flokken og nedover bakken. Først ser det ut som et vanlig spor. Så begynner beinet på den ene siden å slepe.

Nederst ligger en simle. Øynene hennes reagerer, og hun kan røre beina, men hun kommer seg ikke opp. Hun har 41,9 grader i kroppen. Kort tid etter er hun død.

Hun veier 43 kilo og er tre–fire år. Rein dør i fjellet hele tiden, av ras, sult, jerv og uhell. Folkene kunne ha latt henne ligge. De tok henne med, og hun ble sendt til Veterinærinstituttet.

Denne boka handler om det som kom etterpå. Alt om simla og flokken har skjedd. Du får vite det forskerne visste, på det tidspunktet de visste det, og ikke før.`
  ],
  del: [
  { navn: "Et spørsmål naturen kan svare på", ferd: ["bi1-undersokelse"], antall: [2, 1, 1, 1, 1], inn: [
    `På obduksjonsbordet finner veterinærene mye. Muskler i bakparten har revnet og blødd. Lungene er våte og betente. Hun er i dårlig hold, med lite fett på kroppen, men ikke avmagret.

Hva døde hun av? «Vi vet ikke» er en god begynnelse. Den gale begynnelsen er å velge den første forklaringen som passer.

### Fra observasjon til hypotese

En **observasjon** er noe du har sett eller målt: Beinet slepte. Temperaturen var 41,9 °C. En **problemstilling** er et spørsmål som kan undersøkes: *Hvilken sykdom gjorde at simla falt fra flokken?* En **hypotese** er et mulig svar som kan prøves, og som kan vise seg å være feil.

Skriv ned det du venter å finne, *før* du leter. Her er tre hypoteser om simla:`,
    { tab: [["Hvis hun døde av …", "da venter vi å finne …", "Funnet?"], ["å bli jaget for hardt", "skadde muskler, høy temperatur", "ja"], ["lungebetennelse", "betennelse i lungene", "ja"], ["en sykdom i hjernen", "skader i hjernestammen", "ikke undersøkt ennå"]] },
    `De to første stemte. Mange ville stoppet der. Men en forklaring som passer, er ikke alltid den eneste som passer, og spørsmålet er også hva som kom *først*. Hvorfor var det akkurat denne simla som ikke klarte å løpe, når 400 andre gjorde det?

Derfor tok de en prøve av hjernestammen også.`,
    { regel: "En god hypotese\n\n- er et svar på problemstillingen\n- sier hva du venter å måle eller se\n- kan felles av et resultat\n\n«Rein liker ikke mennesker» duger ikke. Hvordan måler du hva en rein liker? «Rein går minst 1 kilometer unna en sti som er i bruk» kan måles, og den kan være feil.", navn: "Hypotesen må kunne få nei" },
    `### Forsøk: endre én ting

Noen ganger kan du gjøre mer enn å se på. Reinen tåler kulde svært godt når pelsen er tørr, men en regnvåt vinter kan være farlig. Iselin og Deniz i biologigruppa vil finne ut hvor mye det betyr at pelsen er våt. De har ingen rein. De har brusbokser, ull og varmt vann.`,
    { f: bokser(), t: "Like mye vann på 60 °C i alle boksene. Hver type gjøres fire ganger." },
    { regel: "**Uavhengig variabel:** det du endrer. *Hva boksen er pakket inn i.*\n\n**Avhengig variabel:** det du måler. *Temperaturen etter 20 minutter.*\n\n**Kontrollerte variabler:** det du holder likt. *Boksen, vannmengden, starttemperaturen, rommet, tiden og mengden ull.*\n\n**Kontroll:** sammenligningen uten behandling. *Den bare boksen.* Uten den vet du ikke hva vannet hadde gjort av seg selv.", navn: "Variablene i et forsøk" },
    { f: soyler([["bar boks", 43.2, .3, "#c9d1d9"], ["tørr ull", 52.2, .4, "#e9dcc0"], ["våt ull", 44.3, .5, "#9db3c4"]], { maks: 60, steg: 10, yn: "temperatur etter 20 min (°C)", b: 480, h: 280, alt: "Søylediagram. Den bare boksen holdt 43,2 grader etter 20 minutter, den med tørr ull 52,2 og den med våt ull 44,3" }), t: "Snitt av fire bokser av hver slag. Målingene er laget for denne boka. Strekene på søylene forklares i neste del." },
    `Vannet i den bare boksen falt 16,8 grader. Med tørr ull falt det bare 7,8. Våt ull hjalp nesten ikke: 15,7 grader. Forklaringen er luft. Ull isolerer fordi den holder på stillestående luft, og luft leder varme dårlig. Fylles mellomrommene med vann, leder de varmen mye bedre, og vannet som fordamper, tar med seg enda mer.

Hypotesen «våt ull isolerer dårligere enn tørr ull» er **støttet**. Den er ikke *bevist*, og noe om rein har de ikke vist i det hele tatt. En boks har ikke stoffskifte, og reinens pels er bygd helt annerledes enn et stykke ull. Forsøket gjør forklaringen med luft mer troverdig. Det er alt, og det er ikke lite.`,
    { tenk: "Deniz veier ullen før og etter at den er gjort våt. Den går fra 20 til 90 gram. Er vekten av det som ligger rundt boksen, en kontrollert variabel?", svar: "Nei. Når ullen blir våt, blir det også mer masse rundt boksen, og den massen må varmes opp av vannet inni. To ting endret seg på en gang: om ullen holdt på luft, og hvor mye som skulle varmes. En ekstra kontroll kunne vært våt ull som er varmet til 60 grader først." },
    `### Når forsøkspersonen vet for mye

Mennesker blir ofte bedre av å tro at de får behandling. Derfor får kontrollgruppen i medisinske forsøk gjerne **placebo**, en behandling uten virkestoff som ser helt lik ut. I et **dobbeltblindt** forsøk vet verken deltakerne eller de som måler, hvem som har fått hva. Ellers kan den som måler, komme til å se det hen håper på.

Hvem som havner i hvilken gruppe, avgjøres ved loddtrekning, altså **randomisering**. Får de ivrigste velge selv, er gruppene ulike før forsøket har begynt.

Forsøk på mennesker krever **informert samtykke**: Deltakerne skal vite hva de er med på, og kunne trekke seg uten å forklare hvorfor. Forsøk på dyr skal være godkjent. Kan svaret finnes uten dyr, skal det gjøres uten dyr.

### Når du ikke kan endre noe

Ingen kan flytte et fjell for å se om reinen følger med. Da må du ut og måle verden slik den er. **Feltarbeid** er observasjoner og målinger i naturen, etter en plan som er bestemt på forhånd.`,
    { f: F.bilde("feltarbeid", { navn: true }), t: "En prøverute er en ramme med kjent areal. Den legges ut etter loddtrekning, ikke der det er finest." },
    `Det vanskelige med feltarbeid er at mange ting varierer samtidig. Når to størrelser følger hverandre, heter det **korrelasjon**. Det kan bety at den ene er årsaken til den andre. Det kan også bety at årsaken er motsatt, eller at noe tredje styrer begge.

Et eksempel fra saken: Sommeren 2016 begynte Norge å teste mange hjortedyr. Der det ble testet flest, ble det også funnet flest syke. Betyr det at testing gjør dyr syke? Nei. Det betyr at funnene viser hvor folk har *lett*, og ikke bare hvor sykdommen er. Den fella skal du få bruk for gjennom hele boka.`,
    { feil: "Mange skriver at forsøket «beviste» hypotesen.", rett: "Et resultat kan støtte eller svekke en hypotese. Noe annet kan ha gitt det samme resultatet. Jo flere ulike forsøk som peker samme vei, desto tryggere blir vi." },
    { eks: "En hytteeier sier: «Det var mye mer rein her før de bygde den nye veien. Veien har skremt bort reinen.» Gjør påstanden om til en undersøkelse.", navn: "Mønstersvar: fra påstand til undersøkelse", los: ["**Observasjon:** færre rein ved hytta nå enn før. Den bygger på hukommelsen, så først må vi vite om den stemmer.", "**Problemstilling:** Bruker reinen områdene nær veien mindre enn områdene lenger unna?", "**Hypotese:** Det er færre reinspor per kilometer nær veien (0–1 km) enn 5–6 km unna.", "**Metode:** Gå like lange, faste ruter i begge avstander samme dag, tell spor, og gjenta mange ganger gjennom året.", "**Det som feller den:** like mange spor begge steder.", "**Andre forklaringer:** Veien kan ligge i en dal der det alltid har vært lite rein. Best er det å ha tellinger fra *før* veien kom.", "**Hva vi kan si:** Færre spor nær veien *passer* med at den skremmer. Alene viser det ikke at veien er årsaken."] }
  ], oppg: [
    { grad: 1, sp: "Sett riktig ord på hver del av boksforsøket: uavhengig variabel, avhengig variabel, kontrollert variabel eller kontroll.\na) boksen uten noe rundt\nb) temperaturen etter 20 minutter\nc) om ullen er tørr eller våt\nd) hvor mye vann det er i boksen", svar: "a) kontroll\nb) avhengig variabel\nc) uavhengig variabel\nd) kontrollert variabel" },
    { grad: 2, sp: "Hvilke av disse er hypoteser som kan prøves? Skriv om dem som ikke er det.\na) Villrein går unna stier der det går mer enn 100 mennesker om dagen.\nb) Fjellet har det best når det er stille.\nc) Bjørk spretter tidligere på en sørvendt skråning enn på en nordvendt.", svar: "a) og c) kan prøves.\nb) sier ikke hva som skal måles. For eksempel: «Det hekker flere fuglepar per kvadratkilometer der det går under ti mennesker om dagen, enn der det går over hundre.»" },
    { grad: 3, sp: "Et firma prøver et fôrtilskudd på 40 kalver. Bonden får velge hvilke 20 som får det, og veier alle etter en måned. Kalvene med tilskudd har lagt på seg mest. Finn to svakheter, og si hvordan du ville rettet dem.", svar: "Bonden kan ha valgt de kalvene som så best ut fra før. Gruppene bør trekkes ut ved loddtrekning.\nBonden vet hvem som får tilskudd, og kan gi dem mer stell eller lese av vekten vennligere. Den som steller og veier, bør ikke vite det (blinding), og de andre bør få et likt fôr uten virkestoff.\nKalvene bør også veies før forsøket, så det er *økningen* som sammenlignes." },
    { grad: 4, sp: "Veterinærene fant både skadde muskler og betente lunger hos simla. Drøft: Hvorfor var det likevel riktig å undersøke hjernen? Bruk ordene hypotese, årsak og rekkefølge.", svar: "De to første hypotesene passet med funnene, men de forklarer ikke hvorfor akkurat hun falt fra når resten av flokken klarte seg. Skadene kan være *følger* av noe annet: Et dyr som er sykt i hjernen, snubler, løper seg i hjel og kan få noe galt ned i lungene.\nSkal vi si noe om årsaken, må vi vite rekkefølgen. En forklaring som passer, må derfor prøves mot andre som også passer. Hadde de stoppet ved lungebetennelse, ville svaret vært delvis riktig og hovedsaken oversett." },
    { grad: 5, sp: "Du skal finne ut om musikk gjør at elever husker flere ord på en gloseprøve. Planlegg forsøket: problemstilling, hypotese, variabler, kontroll, hvem som får hva, hvor mange, og hva som ville felt hypotesen. Si til slutt hvorfor det er umulig å gjøre dette forsøket dobbeltblindt.", svar: "Eksempel. Problemstilling: Husker elever flere gloser når de har øvd med musikk?\nHypotese: De som øver med rolig musikk, husker færre av 30 nye gloser enn de som øver i stillhet.\nUavhengig: musikk eller stille. Avhengig: antall riktige etter én dag. Kontrollert: ordene, tiden, rommet, klokkeslettet. Kontroll: stille.\n40 elever trekkes i to grupper. Enda bedre: Alle prøver begge deler med hver sin ordliste, i tilfeldig rekkefølge. Da blir ingen sammenlignet med noen som er flinkere i språk.\nHypotesen felles hvis musikkgruppen husker like mange eller flere.\nDeltakerne hører selv om det er musikk. Men den som *retter* prøvene, trenger ikke vite hvem som er hvem, så halve blindingen er mulig." }
  ] },

  { navn: "Hva tallene sier, og ikke sier", ferd: ["bi1-statistikk"], antall: [2, 1, 1, 1, 1], inn: [
    { f: nordfjellakart(), side: true, t: "Nordfjella ligger mellom Bergen og Oslo, nord for Hardangervidda." },
    `Prøven fra hjernestammen var positiv. Den ble tatt på nytt, med andre metoder, og var positiv igjen. Mandag 4. april 2016 fortalte Veterinærinstituttet hva det var: **skrantesjuke**, på engelsk *chronic wasting disease*, CWD. Det er en dødelig hjernesykdom hos hjortedyr. Den var kjent fra Nord-Amerika. I Europa var den aldri funnet før, og ingen steder i verden var den funnet hos vill rein.

Var det nytt, eller hadde ingen sett etter? Fra 2004 til 2015 ble omkring 2200 norske hjortedyr testet for sykdommen, uten funn. Det høres betryggende ut til man spør hvor mange av dem som var villrein. Svaret er ti. Ingen av de ti kom fra Nordfjella.

Hvor mye er «ti uten funn» verdt? For å svare trenger du statistikk.

### Midten

Levende ting varierer. Fem blåskjell fra samme stein måler 41, 44, 46, 47 og 52 millimeter, og ingen av dem er feil. **Gjennomsnittet** $\\bar{x}$ er summen delt på antallet:

$$\\bar{x} = \\frac{41 + 44 + 46 + 47 + 52}{5} = \\frac{230}{5} = 46 \\text{ mm}$$

**Medianen** er tallet i midten når målingene står i rekkefølge, her også 46. Er antallet et partall, tar du snittet av de to midterste.

Skriver noen 152 i stedet for 52, hopper gjennomsnittet til 66 millimeter, og da er fire av fem skjell under snittet. Medianen står på 46. Den bryr seg bare om rekkefølgen. Spriker snitt og median mye, er det verdt å lete etter ekstreme verdier. De skal kontrolleres, ikke slettes i stillhet.

### Spredningen`,
    { f: prikkspredning(), t: "Samme snitt, helt ulike grupper. Hver prikk er én måling." },
    `**Variasjonsbredden** er største minus minste verdi. Den er enkel, men den bygger på bare to av målingene. **Standardavviket** bruker alle. Det sier omtrent hvor langt en vanlig måling ligger fra snittet:

$$s = \\sqrt{\\frac{\\text{summen av } (x - \\bar{x})^2}{n - 1}}$$`,
    { eks: "Regn ut standardavviket til blåskjellene: 41, 44, 46, 47 og 52 mm.", navn: "Standardavvik for hånd", los: ["**Finn avvikene fra snittet:** $-5$, $-2$, $0$, $1$ og $6$. Summen av dem er alltid 0, så de kan ikke bare legges sammen.", "**Kvadrer dem,** så minus forsvinner og store avvik teller mest: $25 + 4 + 0 + 1 + 36 = 66$.", "**Del på antallet minus én:** $66 : 4 = 16{,}5$. Vi deler på $n - 1$ fordi snittet er regnet ut av de samme målingene. Da ligger de litt for tett på det, og vi retter opp ved å dele på et mindre tall.", "**Ta kvadratroten,** så enheten blir millimeter igjen: $s = \\sqrt{16{,}5} \\approx 4{,}1$ mm.", "**Skriv svaret:** $46 \\pm 4{,}1$ mm, $n = 5$. Regnearket gjør det samme med =STDAV.S(A1:A5)."] },
    { regel: "Når målingene fordeler seg som en klokke rundt snittet, ligger omtrent 68 % av dem innenfor ett standardavvik fra snittet og omtrent 95 % innenfor to.", navn: "Tommelfingerregel for standardavviket" },
    `Strekene på et søylediagram heter **feilfelt**. I denne boka viser de ett standardavvik opp og ned. Andre steder kan de vise noe annet, for eksempel usikkerheten i selve snittet, så det skal alltid stå hva de betyr. Se tilbake på boksene med ull. Mellom tørr og våt ull er det 7,9 grader, og feilfeltene er på et halvt. Den forskjellen skyldes ikke at hånda skalv.

### Tilfeldige og systematiske feil`,
    { f: blink(), t: "Midten av blinken er det riktige svaret. Flere målinger hjelper bare mot feilen til venstre." },
    `En **tilfeldig feil** trekker like ofte opp som ned. Med mange målinger jevner den seg ut. En **systematisk feil** trekker alltid samme vei. En vekt som viser 2 gram for mye, gjør det tusende gangen også. Den blir ikke borte av flere målinger, den må finnes. Vei noe du kjenner vekten av.

### Prosent: husk hva du deler på

Prosent endring regnes av *startverdien*. En potetbit går fra 8,0 til 7,2 gram: $\\frac{7{,}2 - 8{,}0}{8{,}0} = -0{,}10 = -10\\,\\%$. En annen går fra 4,0 til 3,2 gram. Den har også mistet 0,8 gram, men det er 20 %. Skal du sammenligne biter som var ulike fra start, er prosenten det rettferdige tallet.

### Er forskjellen tilfeldig?

Biologigruppa har vært på fjellet. De har målt hvor mye av bakken som er dekket av lav, i ti ruter 2 meter fra en tursti og i ti ruter 50 meter unna.`,
    { f: lavprikker(), t: "Lavdekke i ti ruter hvert sted. Feltet bak viser ett standardavvik til hver side. Målingene er laget for denne boka." },
    `Snittene er 20 og 45 prosent, og standardavvikene 9,1 og 12,9. Men rutene varierer jo uansett. Kan de ha hatt flaks og truffet de bare flekkene ved stien?

Tenk deg at stien *ikke* betyr noe. Da er de tjue tallene bare tjue tall, og det er tilfeldig hvilke ti som havnet i gruppen «ved stien». Skriv tallene på kort, stokk dem, del ut to bunker på ti og regn ut forskjellen i snitt. Det finnes 184 756 måter å dele kortene på, og en datamaskin går gjennom alle på et øyeblikk:`,
    { f: stokkfig(), t: "Forskjellen mellom de to bunkene i alle mulige delinger. De røde søylene er så lave at de nesten ikke synes." },
    `Bare 44 av de 184 756 delingene gir en forskjell på 25 prosentpoeng eller mer, i den ene eller den andre retningen. Det er 0,02 prosent. Enten har de hatt usedvanlig flaks, eller så er det faktisk mindre lav nær stien. Det siste er mye rimeligere.

Dette tallet kalles **p-verdien**: sannsynligheten for å få en så stor forskjell, eller en enda større, hvis det i virkeligheten ikke er noen forskjell. Er den under 5 prosent, sier man gjerne at forskjellen er **statistisk signifikant**. Grensen er en vane, ikke en naturlov. Et regneark gjør en lignende beregning, en t-test, med funksjonen =T.TEST. Du trenger ikke kunne den til bunns, men du skal kunne lese svaret.`,
    { feil: "Signifikant betyr viktig, og ikke signifikant betyr at det ikke er noen forskjell.", rett: "Signifikant betyr at forskjellen neppe er tilfeldig. Den kan fortsatt være så liten at den ikke har noe å si. «Ikke signifikant» kan bety at det ikke er noen forskjell, eller at du har målt for få til å se den." },
    `### Hva det er verdt å lete uten å finne

Tilbake til de ti villreinene. Tenk deg at én av hundre rein i Norge var syk i 2015. Sjansen for at *ett* tilfeldig valgt dyr er friskt, er da 0,99. Sjansen for at alle ti er friske, er

$$0{,}99^{10} \\approx 0{,}904$$

Altså er det 90 prosent sjanse for å teste ti dyr uten å finne noe, *selv om sykdommen er der*. Ti prøver uten funn sa nesten ingenting.`,
    { regel: "Er andelen syke $p$, og du tester $n$ tilfeldige dyr med en test som aldri bommer, er sjansen for å finne minst ett sykt\n\n$$1 - (1 - p)^n$$", navn: "Sjansen for å oppdage noe sjeldent" },
    { f: oppdag(), t: "Jo sjeldnere sykdommen er, desto flere må testes. Mot null syke kommer du aldri helt fram." },
    { eks: "Hvor mange dyr må testes for å være 95 % sikker på å oppdage en sykdom som 1 % har?", navn: "Hvor mange er nok?", los: ["**Hva skal være sant?** Sjansen for å finne *ingen* skal ned til 5 %: $0{,}99^n = 0{,}05$.", "**Løs likningen** med logaritmer, eller prøv deg fram: $0{,}99^{100} \\approx 0{,}37$, $0{,}99^{200} \\approx 0{,}13$ og $0{,}99^{299} \\approx 0{,}0495$.", "**Svar:** 299 dyr. Finner du ingen, kan du si: «Vi er 95 % sikre på at færre enn 1 % er syke.»", "**Det du ikke kan si:** «Det finnes ingen syke.» Skulle bare 0,2 % være syke, måtte du testet 1497.", "**Hva regnestykket tar for gitt:** at dyrene er tilfeldig valgt, at flokken er stor, og at testen alltid finner de syke. Er en syk rein ikke påvisbar de første månedene, må tallet opp."] },
    `Norge sluttet altså ikke å være uten skrantesjuke i mars 2016. Norge sluttet å *tro* det. Hvor lenge den hadde vært der, visste ingen.`
  ], oppg: [
    { grad: 1, sp: "Fem reinkalver veier 5, 4, 6, 5 og 10 kilo ved fødselen, står det i en feltbok. Finn gjennomsnittet og medianen. Hvilket tall ville du kontrollert?", svar: "Gjennomsnitt: 30 : 5 = 6 kg. Sortert: 4, 5, 5, 6, 10. Medianen er 5 kg.\n10 kg skiller seg ut og trekker snittet opp. Det bør kontrolleres." },
    { grad: 2, sp: "Regn ut gjennomsnitt og standardavvik for lengden av fem løpebiller: 12, 14, 15, 15 og 19 mm.", svar: "Snitt: 75 : 5 = 15 mm. Avvik: −3, −1, 0, 0 og 4. Kvadratene: 9 + 1 + 0 + 0 + 16 = 26.\n26 : 4 = 6,5, og s = √6,5 ≈ 2,5 mm." },
    { grad: 3, sp: "I et tamreindistrikt er 5 % av dyrene smittet av en parasitt. En veterinær tester 20 tilfeldige dyr.\na) Hva er sjansen for at ingen av de 20 er smittet?\nb) Hva er sjansen for å oppdage parasitten?\nc) Hvor mange må testes for at den skal bli minst 95 %? Prøv deg fram.", svar: "a) 0,95²⁰ ≈ 0,358, altså 36 %.\nb) 1 − 0,358 = 0,642, altså 64 %.\nc) 0,95⁵⁸ ≈ 0,051 og 0,95⁵⁹ ≈ 0,049. Det trengs 59 dyr." },
    { grad: 4, sp: "Biologigruppa teller også arter av planter i fem ruter hvert sted. Ved stien: 6, 8, 5, 7, 9. Lenger unna: 7, 9, 6, 8, 10. En gruppe skriver: «Det er flere arter langt fra stien.» Regn ut snitt og standardavvik, og vurder konklusjonen.", svar: "Ved stien: snitt 7 og s = √(10 : 4) ≈ 1,6. Lenger unna: snitt 8 og s ≈ 1,6.\nForskjellen er 1 art, mindre enn standardavviket, og det er bare fem ruter i hver gruppe. Den kan godt være tilfeldig: Stokker man kortene, gir over fire av ti delinger minst så stor forskjell.\nBedre: «Vi fant i snitt én art mer lenger unna, men med fem ruter kan vi ikke si om det er en virkelig forskjell. Vi trenger flere ruter.»" },
    { grad: 5, sp: "Etter funnet i mars 2016 sa noen: «Vi har testet over 2000 dyr siden 2004 og aldri funnet noe. Da må sykdommen være helt ny.» Lag et svar på åtte til ti setninger som bruker tall fra kapitlet, og som skiller mellom hva prøvene viser og ikke viser.", svar: "Eksempel: Omtrent 2200 hjortedyr høres mye ut, men de var elg, hjort, rådyr og rein fra hele landet. Bare ti var villrein, og ingen av dem var fra Nordfjella. Hadde én av hundre rein vært syk, ville sjansen for å teste ti uten funn vært rundt 90 %. For villreinen sa prøvene altså nesten ingenting. I Nordfjella var det testet null, og null prøver kan aldri vise noe. For elg kan tallene bety mer, men da må vi vite hvor mange elger det var og hvor de kom fra. Prøvene viser at sykdommen neppe var *vanlig* blant de artene og stedene det ble testet mest. De viser ikke at den var fraværende. Vi kan altså ikke vite om den er ny. Det må undersøkes på andre måter, for eksempel ved å teste mange nå." }
  ] },

  { navn: "Et feltarbeid fra start til slutt", km: "KM6282", inn: [
    `Å planlegge en undersøkelse er lett til du står der med en ramme i hånda, og det regner. Her er hele feltarbeidet til Iselin, Deniz og Malin, fra den første ideen til rapporten. Tallene kjenner du allerede.

### Planen

Lav er vinterføden til reinen. Den har ingen røtter, vokser oppå bakken og går i stykker når noen trår på den, særlig når den er tørr. En lavmatte på fem–seks centimeter har trengt 15–25 år uten forstyrrelser. Gruppa spør:

> Er det mindre lav nær en mye brukt tursti enn lenger unna?

**Hypotese:** Dekningen av lav er lavere 2 meter fra stien enn 50 meter fra stien, fordi folk går utenfor stien og sliter på den.`,
    { f: transekt(), t: "To linjer på 50 meter, parallelt med stien. Langs hver linje er ti plasser trukket ut mellom 0 og 50 meter." },
    `**Hvorfor 2 og 50 meter?** Avstanden fra stien er den uavhengige variabelen. På 2 meter går det folk som møter andre eller går rundt en dam. På 50 meter går det nesten ingen.

**Hvorfor trekke plassene?** Legger de ruta der de tilfeldigvis står, blir det gjerne der det er tørt og fint. Med tilfeldige tall fra telefonen bestemmer ingen av dem hvor ruta havner.

**Hvorfor holde resten likt?** Høyde over havet, helning og himmelretning virker også på lav. Derfor ligger begge linjene på det samme flate partiet, og alt måles samme dag av den samme personen.`,
    { f: ruteskjema(), side: true, t: "Med hundre små ruter blir øyemålet bedre. Her er 35 av 100 dekket." },
    `**Hva måles?** *Dekningsgrad*: hvor mange prosent av rammen som er dekket av lav. Rammen er 0,5 × 0,5 meter, med snorer som deler den i hundre små ruter. En liten rute teller med når minst halvparten av den er lav. Tallet rundes av til nærmeste 5.

**Før de begynner,** øver alle tre på den samme rammen til de er enige. Så bestemmer de at Malin leser av alle rutene. Da blir en eventuell skjev vurdering lik på begge linjene.`,
    { gjor: "**Før dere drar ut**\n\n1. Sjekk på kartet om området er vernet, og om det er hensyn å ta til vilt. Dyr med unger skal ha ro om våren og forsommeren.\n2. Sjekk værmeldingen, kle dere etter den, og si fra til noen hvor dere er og når dere er tilbake. Gå aldri alene.\n3. Lag skjemaet ferdig hjemme: sted, koordinater, dato, klokkeslett, vær, hvem som måler, rutenummer, dekning, og en rad for det dere ikke har tenkt på.\n4. Ta bilde av hver rute rett ovenfra.\n\n**Ute**\n\n5. Trå minst mulig på det dere skal måle. Ikke rykk opp planter eller lav, og snu steiner tilbake slik de lå.\n6. Skriv med blyant. Den virker i regn.", navn: "Feltregler" },
    { tab: [["Rute", "2 m fra stien (%)", "50 m fra stien (%)"], ["1", "10", "45"], ["2", "25", "30"], ["3", "15", "55"], ["4", "30", "40"], ["5", "5", "25"], ["6", "20", "60"], ["7", "35", "35"], ["8", "15", "50"], ["9", "25", "45"], ["10", "20", "65"], ["**Snitt**", "**20**", "**45**"], ["**Standardavvik**", "**9,1**", "**12,9**"]], t: "Rådataene. De skal alltid være med i rapporten, eller som vedlegg." },
    `### To rapporter om de samme tallene

Iselin og Deniz skriver hver sin diskusjon. Les begge, og finn forskjellen før du leser vurderingen.`,
    { les: "Diskusjonen til Deniz", av: "utkast", tekst: "Resultatene viser at det er mindre lav ved stien. Hypotesen vår var altså riktig. Dette beviser at turgåere ødelegger laven. Laven er mat for reinen, så stien er dårlig for reinen.\n\nFeilkilder kan være at vi målte feil, eller at været var dårlig. Neste gang burde vi hatt bedre tid. Alt i alt var det et vellykket feltarbeid." },
    { les: "Diskusjonen til Iselin", av: "utkast", tekst: "Dekningen var i snitt 20 % (s = 9,1) to meter fra stien og 45 % (s = 12,9) femti meter fra stien, med ti ruter hvert sted. Forskjellen på 25 prosentpoeng er større enn standardavvikene, og bare 44 av 184 756 tilfeldige delinger av rutene gir like stor forskjell. Resultatet støtter hypotesen.\n\nVi har likevel ikke vist at tråkk er årsaken. Stier legges gjerne der det er tørt og lett å gå, og der kan det ha vært mindre lav fra før. Rein og sau kan også følge stien. Hadde vi målt på 5, 10 og 20 meter, og dekningen økte jevnt utover, ville tråkk vært en bedre forklaring. Det beste ville vært en gammel og en ny sti.\n\nMalin leste av alle rutene, så hvis hun ser for mye lav, gjelder det begge linjene og påvirker forskjellen lite. Hun visste derimot hvilken linje hun sto på. Vi kunne tatt bilder og latt en annen lese dem av uten å vite hvor de var fra.\n\nUndersøkelsen gjelder én sti, én dag. Den sier ingenting om hvor mye reinen bruker området." },
    { tab: [["", "Deniz", "Iselin"], ["Tallene", "ingen", "snitt, spredning og antall"], ["Årsak", "«beviser»", "skiller mellom sammenheng og årsak"], ["Feilkilder", "gjelder alle forsøk", "sier hvilken vei feilen trekker"], ["Rekkevidde", "hele landets stier", "én sti, én dag"], ["Forbedring", "«bedre tid»", "en ny måling som kan skille forklaringene"]], t: "Hvorfor den ene diskusjonen er middels og den andre god." },
    { regel: "**Innledning:** Hvorfor er dette verdt å vite? Problemstilling og hypotese.\n\n**Metode:** Så nøyaktig at en fremmed kan gjøre det samme.\n\n**Resultater:** Tabell og figur, uten forklaringer.\n\n**Diskusjon:** Hva betyr tallene? Hvilke andre forklaringer finnes? Hvilken feilkilde betyr mest, og hvilken vei trekker den?\n\n**Konklusjon:** Svaret, ikke større enn målingene rekker.\n\n**Kilder.**", navn: "Rapporten" },
    { feil: "En god feilkilde-liste er lang.", rett: "Den er kort og regnet ut. Velg de to som kan ha endret svaret, og si om de gjør forskjellen større eller mindre. «Vi kan ha målt feil» gjelder alt som noen gang er målt." }
  ], oppg: [
    { grad: 1, sp: "Hva er den uavhengige variabelen, den avhengige variabelen og to kontrollerte variabler i feltarbeidet med lav?", svar: "Uavhengig: avstanden fra stien. Avhengig: dekningen av lav i prosent. Kontrollerte: høyden over havet, helningen, hvem som leser av, størrelsen på ramma, dagen (to holder)." },
    { grad: 2, sp: "I en ramme med 100 små ruter er 28 dekket av reinlav, 14 av krekling og 9 av stein. Hvor mange prosent er ikke noen av delene? Hvor stort areal med reinlav er det, når ramma er 0,5 × 0,5 meter?", svar: "100 − 28 − 14 − 9 = 49 %.\nRamma er 0,25 m². 28 % av det er 0,07 m², altså 700 cm²." },
    { grad: 3, sp: "Malin foreslår å måle i fem avstander i stedet for to: 2, 5, 10, 20 og 50 meter, med fire ruter i hver. Hva vinner de, og hva taper de?", svar: "De vinner å se *formen* på sammenhengen. Øker dekningen gradvis utover, taler det for at tråkk er årsaken.\nDe taper sikkerhet i hver avstand, for et snitt av fire ruter er mer usikkert enn et snitt av ti. Har de tid til 50 ruter, får de begge deler." },
    { grad: 4, sp: "Skriv om diskusjonen til Deniz så den blir god, men ikke like lang som Iselins. Høyst seks setninger.", svar: "Eksempel: «Dekningen av lav var 20 % ved stien og 45 % femti meter unna (ti ruter hvert sted). Forskjellen er større enn spredningen og er neppe tilfeldig, så den støtter hypotesen. Vi kan ikke si sikkert at tråkk er årsaken, for stien kan være lagt der det var lite lav fra før. Den viktigste svakheten er at Malin visste hvilken linje hun målte på, og det kan ha gjort forskjellen større. Målinger på flere avstander ville vist om dekningen øker gradvis. Resultatet gjelder denne stien, ikke stier generelt.»" },
    { grad: 5, sp: "Planlegg ditt eget feltarbeid i nærheten av skolen. Velg én miljøfaktor (lys, fuktighet, pH i jorda, avstand til vei eller vann) og én ting du kan telle eller måle. Lever problemstilling, hypotese, variabler, hvordan du trekker ut rutene, et tomt skjema, risikovurdering og hvordan du vil bruke snitt, standardavvik og en figur. Skriv også hvilket resultat som ville felt hypotesen.", svar: "Eksempel. Problemstilling: Påvirker lyset hvor mye mose det er i plenen?\nHypotese: Det er større dekning av mose i skyggen på nordsiden av skolen enn på sørsiden.\nUavhengig: side av bygget (lys måles i lux i hver rute). Avhengig: dekning av mose i prosent. Kontrollert: avstand fra veggen, rammestørrelse, dag, hvem som leser av.\nTi ruter på hver side, 2–6 meter fra veggen, plassert med tilfeldige tall. Skjema med rutenummer, lux, dekning, merknad.\nRisiko: liten, men hold avstand til parkeringsplassen.\nFigur: søyler med feilfelt, og et punktdiagram med lux mot dekning.\nFelles av: like mye mose på begge sider, eller mest på sørsiden.\nGod plan: rutene er trukket ut, variablene er målbare, og du vet på forhånd hva som ville vært et nei." }
  ] },

  { navn: "Test deg selv", km: "KM6282", inn: [
    `Her er oppgavene blandet, og det står ikke hvilken del de hører til. Spør først hva slags spørsmål det er: Handler det om å planlegge, om å regne eller om hva man har lov til å slutte?`,
    { tab: [["Ser du …", "tenk på …"], ["«påvirker», «hva skjer hvis»", "variabler og kontroll"], ["snitt, ±, streker på søyler", "spredning, antall målinger"], ["to ting som følger hverandre", "årsak, motsatt årsak eller noe tredje"], ["«ingen funn», «ikke påvist»", "hvor mange er undersøkt, og hvor?"], ["ulike startverdier", "prosent av startverdien"]] },
    { eks: "«I kommune A er det påvist fire ganger så mange flåttbitt med borreliose som i kommune B. Er det farligere i A?»", navn: "Slik tenker du når oppgaven ikke sier hva den handler om", los: ["**Hva slags spørsmål er det?** Det ligner et tallspørsmål, men det handler om hva funnene kan bety.", "**Hvor mange bor der?** Bor det fire ganger så mange i A, er risikoen lik. Vi trenger tilfeller per 100 000 innbyggere.", "**Hvor mye er det lett?** Leger som har sett mye borreliose, tester oftere. Da finner de mer.", "**Hvor ble folk bitt?** De som bor i A, kan ha hytte i B.", "**Svar:** Vi kan ikke si det ut fra dette tallet alene. Vi trenger innbyggertall, antall tester og hvor bittene skjedde."] },
    { eks: "«Elever som spiser frokost, har bedre karakterer. Skolen bør servere frokost, så går karakterene opp.» Hva holder, og hva holder ikke?", navn: "Slik tenker du når konklusjonen kommer for fort", los: ["**Observasjonen:** To ting følger hverandre, frokost og karakterer. Den kan godt stemme.", "**Påstanden om årsak:** At frokosten *gir* karakterene. Den er ikke vist.", "**Noe tredje:** Søvn, ro hjemme og tid om morgenen kan gi både frokost og bedre arbeid.", "**Motsatt vei:** De som har kontroll på skolearbeidet, kan ha lettere for å komme seg opp.", "**Slik kunne det prøves:** Trekk ut klasser som får frokost på skolen, og klasser som ikke får det, og sammenlign *endringen* gjennom et halvt år.", "**Svar:** Frokost kan være en god ting av mange grunner. Men denne observasjonen alene viser ikke at karakterene går opp."] },
    `### Saken: to elger og et lynnedslag

I mai 2016 ble to gamle elgkyr funnet syke i Selbu i Trøndelag, langt nord for Nordfjella. Også de testet positivt for skrantesjuke. Var sykdommen over hele Norge? Da prøvene ble studert nærmere, så den annerledes ut hos elgene. De var 13 og 14 år, mye eldre enn elger flest blir, og sykdommen fantes bare i hjernen, ikke i lymfeknutene. Det kan bety at det er to ulike sykdommer med samme navn. Den ene funnet hos en ung simle i en flokk, den andre hos gamle dyr som går alene.

Fredag 26. august 2016 slo lynet ned på Hardangervidda. 323 villrein døde på et område på størrelse med noen fotballbaner. For forskerne var det en sjelden mulighet: Jegere velger hvilke dyr de skyter. Lynet velger ikke. Dyrene kunne si noe om flokken slik den var. Hodene ble fløyet ut og prøvene tatt. De var negative, både i hjernen og i lymfeknutene.

### Tavla, sommeren 2016

I biologi må man ofte handle før alt er kjent. Etter hvert kapittel står det her hva folk visste om flokken i Nordfjella, og hva de måtte velge likevel.`,
    { tab: [["Vet", "Vet ikke", "Må velge"], ["Ei simle hadde skrantesjuke. Sykdommen er dødelig.", "Er flere i flokken syke? Hvor lenge har den vært der?", "Hvor mange dyr skal testes, og hvem skal gjøre det?"], ["Ti villrein var testet før. Ingen fra Nordfjella.", "Hvor kom den fra?", "Skal folk advares, og mot hva?"]], t: "Tavla før jakta i 2016." },
    `Levende rein kunne ikke testes i noe antall. Prøven måtte tas fra hodet på døde dyr. Men 20. august begynte villreinjakta, og da ville jegerne stå med akkurat det Veterinærinstituttet trengte.

Her møtes kapitlet og virkeligheten. Et laboratorium kan analysere noen tusen prøver. Villreinen lever i fjellet, og hvert hode veier atskillige kilo. Derfor ble jegerne en del av undersøkelsen: De fikk utstyr, merkelapper og beskjed om hva som skulle tas vare på og hvor det skulle leveres. En undersøkelse er ikke bedre enn innsamlingen, og innsamlingen var det folk i felt som gjorde.

Og her er det statistikken fra forrige del bestemmer alt. Hvis omtrent ett av hundre dyr er sykt, trengs det nesten 300 prøver bare fra den ene flokken for å være rimelig sikker på å finne ett. Er andelen under én prosent, trengs det enda flere, og flokken i Nordfjella ble regnet til omtrent 2000 dyr. Det setter en grense for hvor sikker noen kan bli, uansett hvor flinke de er.

Et siste poeng, som kommer igjen i hele boka: Prøvene viste hvor man hadde lett. Ingen hadde testet villrein i Nordfjella før 2016. Det som ble funnet der, kunne like gjerne ha ligget der i årevis.`
  ], oppg: [
    { grad: 1, sp: "En elev måler pulsen til fem klassekamerater i hvile: 62, 70, 58, 74 og 66 slag i minuttet. Regn ut gjennomsnitt, median og variasjonsbredde.", svar: "Snitt: 330 : 5 = 66. Median: 66. Variasjonsbredde: 74 − 58 = 16 slag i minuttet." },
    { grad: 2, sp: "To potetbiter ligger i saltvann. A går fra 6,0 til 5,4 gram, B fra 3,0 til 2,6 gram. Hvilken har mistet mest masse, og hvilken har mistet mest i prosent?", svar: "A mistet 0,6 g, B 0,4 g, så A mistet mest masse.\nA: 0,6 : 6,0 = 10 %. B: 0,4 : 3,0 ≈ 13 %. B mistet mest i prosent." },
    { grad: 2, sp: "Si at 300 av dyrene som lynet drepte, ble testet, og at alle var friske. Hvor sikker kan man være på at under 1 % av flokken var syk?", svar: "Hadde 1 % vært syke, ville sjansen for å finne minst én vært $1 - 0{,}99^{300} \\approx 0{,}95$. Man kan altså være omtrent 95 % sikker, hvis testen alltid finner de syke." },
    { grad: 3, sp: "Et diagram viser at fuglekasser med ull i har høyere temperatur (31 °C) enn kasser uten (29 °C). Feilfeltene er på 3 grader, og det er fire kasser av hver. Hva kan du si, og hva ville du gjort videre?", svar: "Forskjellen er mindre enn feilfeltene, og det er få kasser. Den kan godt være tilfeldig. Vi kan verken si at ull virker, eller at den ikke gjør det.\nVidere: flere kasser, trekk hvilke som får ull, og mål dem samtidig så været er likt." },
    { grad: 4, sp: "En kommune skriver: «Alle prøver av drikkevannet var fine i år.» Det ble tatt fire prøver. Anta at vannet er forurenset 5 % av tiden. Hva er sjansen for at fire tilfeldige prøver alle er fine? Hva bør kommunen skrive?", svar: "0,95⁴ ≈ 0,81, altså 81 %. Fire gode prøver sier lite om forurensning som kommer sjelden.\nBedre: «Vi tok fire prøver i år, og ingen viste forurensning. Det utelukker ikke korte perioder med dårlig vann.» Det bør også tas prøver når risikoen er størst, for eksempel etter mye regn." },
    { grad: 5, sp: "Du leser: «Norge har aldri hatt sykdom X. Den er aldri påvist her.» Lag en liste med fem spørsmål du må ha svar på før du vet hvor mye setningen er verdt. Skriv etter hvert spørsmål hva som ville gjort deg tryggere.", svar: "Eksempel:\n1. Hvor mange er testet? Tryggere hvis tallet er stort nok til å oppdage en sjelden sykdom.\n2. Hvor er de testet? Tryggere hvis prøvene kommer fra hele landet og alle bestander.\n3. Hvem er testet? Tryggere hvis også syke og døde dyr er med, for der er sjansen størst.\n4. Hvor god er testen, og hvor tidlig virker den? Tryggere hvis den finner sykdommen før dyrene får tegn.\n5. Hvor nylig er det? Tryggere hvis det testes hvert år.\n«Aldri påvist» er bare så mye verdt som letingen bak." }
  ] }
  ],
  samf: flytkort([["observasjon", "#dbe8f5"], ["hypotese", "#dcead4"], ["måling", "#fdf0c8"], ["drøfting", "#f6dccb"]], { h: 74 }),
  sam: [
    "En hypotese er et mulig svar som kan prøves, og som kan vise seg å være feil. Skriv ned hva du venter å se, før du ser etter.",
    "I et forsøk endrer du den uavhengige variabelen, måler den avhengige og holder resten likt. Kontrollen viser hva som skjer uten behandling.",
    "Forsøk på mennesker bør ha loddtrekning, placebo og blinding når det går, og alltid informert samtykke.",
    "Feltarbeid viser hvordan det er der ute. Korrelasjon er ikke det samme som årsak.",
    "Gjennomsnittet trekkes av ekstreme verdier, medianen gjør det ikke. Standardavviket er den vanlige avstanden fra snittet: kvadrer avvikene, del på $n - 1$ og ta kvadratroten.",
    "Tilfeldige feil jevner seg ut med flere målinger. Systematiske feil må finnes og rettes.",
    "p-verdien er sannsynligheten for å få en så stor forskjell, eller en enda større, hvis det i virkeligheten ikke er noen forskjell. Under 5 % kalles gjerne signifikant.",
    "«Ikke funnet» er ikke «finnes ikke». Sjansen for å oppdage noe er $1 - (1 - p)^n$.",
    "En god diskusjon har tall, andre forklaringer og feilkilder som sier hvilken vei de trekker."
  ] }
]);
}
