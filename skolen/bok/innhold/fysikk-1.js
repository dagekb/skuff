/* Fysikk 1 (VG2): «Åtte tusen tonn nedover». Den røde tråden er malmtoget på Ofotbanen som fysisk system. Alt om toget er ekte.
   To spørsmål bærer boka: A) To turer Kiruna–Narvik med samme lokomotiv og nesten lik last: Hvorfor brukte den ene over dobbelt så mye energi? (svar i kapittel 6)
   B) Hvor kom jernet fra? (svar sist i kapittel 11). Ingen av svarene skal røpes på forsiden, i ordlista, i kapittelnavnene eller i figurene før det.
   Kilder for toget: Geiberger, Liu og Berg (KTH) og Domay (LKAB) 2023, Railway Sciences 2(2) 243–256 (CC BY 4.0): togets data, de to turene, bremsekraft og rullemotstand.
   Statens havarikommisjon 2019/06 (tog 9910, 8.8.2018). Trafikverket TDOK 2014:0690 (detektorene). Høydene på stasjonene: Ofotbanen, Wikipedia (Bane NOR). LKAB årsrapport 2025.
   Regnet med skript: lastet 8312 t, tomt 1829 t, 746 m. Riksgränsen–Narvik 476 m ned på 38,96 km (12,2 promille, 0,70°): 10,8 MWh. Rullemotstand 0,8. Bremset 10,0: tur 2 ga 3,45 MWh ved hjulene og 3,1 til ledningen (lest av figur 3 i artikkelen), resten varme. Tomt tog opp: 3,3 MWh.
   Tegnesakene deles gjennom BOKER["fysikk-1"].v. Ett kapittel per fil. */
{
const S = "var(--ink)", BLA = "#2d6db3", ROD = "#c4402f", GRONN = "#3f8a57", GUL = "#eeb43a", GRA = "#8b96a0", ORANSJE = "#e07b2c", LILLA = "#6b56a8", KULL = "#2c2e36", MORK = "#22272e", HVIT = "#f7f9fb", BRUN = "#8a6a4f", NATT = "#0e1a30";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 3, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
/* Tekst med senket og hevet skrift: «v_0», «m^2», «E_{ny}» */
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 600, k = "", halo = "", i = false } = {}) => String(t).split("\n").map((l, n) => {
  const deler = l.split(/([_^](?:\{[^}]*\}|.))/).filter(Boolean); let u = "", ned = 0;
  for (const d of deler) { if (/^[_^]/.test(d) && d.length > 1) { const m = d[1] === "{" ? d.slice(2, -1) : d.slice(1), dy = d[0] === "_" ? s * .24 : -s * .36; u += `<tspan dy="${rd(dy - ned)}" font-size="${rd(s * .74)}">${escT(m)}</tspan>`; ned = dy; } else { u += ned ? `<tspan dy="${rd(-ned)}">${escT(d)}</tspan>` : escT(d); ned = 0; } }
  return `<text x="${rd(x)}" y="${rd(y + n * s * 1.2)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${i ? ' font-style="italic"' : ""}${halo ? ` stroke="${halo}" stroke-width="${rd(s * .24)}" stroke-linejoin="round" paint-order="stroke"` : ""} ${k}>${u}</text>`; }).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 2.8) => { const v = Math.atan2(y2 - y1, x2 - x1), l = Math.min(6 + w * 2.6, Math.hypot(x2 - x1, y2 - y1) * .7), q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const maalpil = (x1, y1, x2, y2, f = S, w = 2) => pil((x1 + x2) / 2, (y1 + y2) / 2, x2, y2, f, w) + pil((x1 + x2) / 2, (y1 + y2) / 2, x1, y1, f, w);
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const terning = fro => { let k = fro; return () => (k = (k * 16807) % 2147483647) / 2147483647; };
const pkt = (f, a, b, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const x = a + (b - a) * i / n; return [x, f(x)]; });
const t3 = v => tall(Math.round(v * 1000) / 1000);
/* ---------- Diagram: { x: [fra, til, steg], y: […], xn, yn, serier: [{ p, f, navn, sted, punkt, linje, stiplet, feil, areal }], b, h, soner: [[x0, x1, farge, navn]], ekstra(X, Y) } ---------- */
const diagram = o => {
  const b = o.b || 560, h = o.h || 320, L = o.L || 66, T0 = o.T || 34, X1 = b - 18, Y1 = h - (o.xn ? 52 : 30), [xa, xb, xs] = o.x, [ya, yb, ys] = o.y, X = v => L + (v - xa) / (xb - xa) * (X1 - L), Y = v => Y1 - (v - ya) / (yb - ya) * (Y1 - T0); let u = "";
  for (const [a, c, f, n] of o.soner || []) u += `<rect x="${rd(X(a))}" y="${T0}" width="${rd(X(c) - X(a))}" height="${rd(Y1 - T0)}" fill="${f}" opacity=".35"/>` + (n ? TX((X(a) + X(c)) / 2, T0 + 19, n, { s: 17 }) : "");
  for (let v = ya, i = 0; v <= yb + 1e-9; v = ya + ++i * ys) u += strek(`M${L} ${rd(Y(v))}H${X1}`, S, 1, 'opacity=".2"') + TX(L - 8, Y(v) + 6, o.yt ? o.yt(v) : t3(v), { s: 17, a: "end", v: 500 });
  const Y0 = ya < 0 && yb > 0 ? Y(0) : Y1;
  for (let v = xa, i = 0; v <= xb + 1e-9; v = xa + ++i * xs) u += strek(`M${rd(X(v))} ${rd(Y1)}v6`, S, 1.6) + (o.uten ? "" : TX(X(v), Y1 + 24, o.xt ? o.xt(v) : t3(v), { s: 17, v: 500 })) + (o.rute ? strek(`M${rd(X(v))} ${T0}V${rd(Y1)}`, S, 1, 'opacity=".12"') : "");
  for (const s of o.serier) { const f = s.f || BLA, d = "M" + s.p.map(([x, y]) => `${rd(X(x))} ${rd(Y(y))}`).join("L");
    if (s.areal) u += `<path d="${d}L${rd(X(s.p[s.p.length - 1][0]))} ${rd(Y0)}L${rd(X(s.p[0][0]))} ${rd(Y0)}Z" fill="${typeof s.areal === "string" ? s.areal : f}" opacity=".22"/>`;
    if (s.linje !== false) u += strek(d, f, s.w || 3.2, s.stiplet ? 'stroke-dasharray="8 7"' : "");
    if (s.feil) u += s.p.map(([x, y]) => strek(`M${rd(X(x))} ${rd(Y(y - s.feil))}V${rd(Y(y + s.feil))}M${rd(X(x) - 6)} ${rd(Y(y - s.feil))}h12M${rd(X(x) - 6)} ${rd(Y(y + s.feil))}h12`, S, 1.8)).join("");
    if (s.punkt) u += s.p.map(([x, y]) => C(X(x), Y(y), 5, f, 1.8)).join("");
    if (s.navn) u += TX(X(s.sted[0]), Y(s.sted[1]), s.navn, { s: 18, f, halo: "#fff", a: s.a || "middle" }); }
  if (ya < 0) u += strek(`M${L} ${rd(Y0)}H${X1}`, S, 1.8);
  return fig(b, h, R(L, T0, X1 - L, Y1 - T0, "#fff", 0, 0) + u + (o.ekstra ? o.ekstra(X, Y) : "") + strek(`M${L} ${T0 - 8}V${rd(Y1)}H${X1 + 4}`, S, 2.2) + TX(4, 18, o.yn, { s: 17.5, a: "start" }) + (o.xn ? TX(X1, h - 4, o.xn, { s: 17.5, a: "end" }) : ""), o.alt, o.maks || b);
};
/* ---------- s–t, v–t og a–t under hverandre med samme tidsakse. d: [{ yn, y: [fra, til, steg], serier, soner }] ---------- */
const stabel = (t, d, alt, o = {}) => { const b = o.b || 560, H = o.H || 190, L = 66; let u = "", y = 0; const [ta, tb, ts] = t, X = v => L + (v - ta) / (tb - ta) * (b - 18 - L);
  d.forEach((g, i) => { const [ya, yb, ys] = g.y, h = g.h || H, T0 = y + 30, Y1 = y + h - 6, Y = v => Y1 - (v - ya) / (yb - ya) * (Y1 - T0), Y0 = ya < 0 && yb > 0 ? Y(0) : Y1; u += R(L, T0, b - 18 - L, Y1 - T0, "#fff", 0, 0);
    for (let v = ya, n = 0; v <= yb + 1e-9; v = ya + ++n * ys) u += strek(`M${L} ${rd(Y(v))}H${b - 18}`, S, 1, 'opacity=".2"') + TX(L - 8, Y(v) + 6, t3(v), { s: 17, a: "end", v: 500 });
    for (let v = ta, n = 0; v <= tb + 1e-9; v = ta + ++n * ts) u += strek(`M${rd(X(v))} ${T0}V${rd(Y1)}`, S, 1, 'opacity=".14"');
    for (const v of o.merke || []) u += strek(`M${rd(X(v))} ${T0 - 4}V${rd(Y1)}`, S, 1.8, 'stroke-dasharray="5 6" opacity=".6"');
    for (const s of g.serier) { const f = s.f || BLA, D = "M" + s.p.map(([x, q]) => `${rd(X(x))} ${rd(Y(q))}`).join("L"); if (s.areal) u += `<path d="${D}L${rd(X(s.p[s.p.length - 1][0]))} ${rd(Y0)}L${rd(X(s.p[0][0]))} ${rd(Y0)}Z" fill="${f}" opacity=".2"/>`; u += strek(D, f, 3.4, s.stiplet ? 'stroke-dasharray="8 7"' : ""); if (s.navn) u += TX(X(s.sted[0]), Y(s.sted[1]), s.navn, { s: 18, f, halo: "#fff" }); }
    u += (g.ekstra ? g.ekstra(X, Y) : "") + strek(`M${L} ${T0 - 8}V${rd(Y1)}M${L} ${rd(Y0)}H${b - 14}`, S, 2.2) + TX(4, y + 18, g.yn, { s: 17.5, a: "start" }); y += h + (i < d.length - 1 ? 10 : 0); });
  for (let v = ta, n = 0; v <= tb + 1e-9; v = ta + ++n * ts) u += TX(X(v), y + 16, t3(v), { s: 17, v: 500 });
  return fig(b, y + 44, u + TX(b - 18, y + 40, o.xn || "tid (s)", { s: 17.5, a: "end" }), alt, o.maks || b); };
/* ---------- Krefter: piler med riktig lengde. k: [[x, y, retning i grader (0 = høyre, 90 = opp), størrelse, navn, farge, { dx, dy, a }]], sk = piksler per enhet ---------- */
const krefter = (k, sk) => k.map(([x, y, v, st, navn, f = S, o = {}]) => { const r = v * Math.PI / 180, x2 = x + st * sk * Math.cos(r), y2 = y - st * sk * Math.sin(r), c = Math.cos(r); return pil(x, y, x2, y2, f, o.w || 4) + (navn ? TX(x2 + (o.dx ?? (Math.abs(c) < .4 ? 14 : 14 * c)), y2 + (o.dy ?? (Math.abs(c) < .4 ? 6 : 6)), navn, { s: o.s || 20, f, a: o.a || (Math.abs(c) < .4 ? "start" : c > 0 ? "start" : "end"), halo: "#fff" }) : ""); }).join("");
const KF = { G: BLA, N: GRONN, F: ORANSJE, R: ROD, L: LILLA, S: "#a3722b" };   // tyngde, normalkraft, trekk, friksjon, luft, snordrag
const soyler = (l, o) => { const b = o.b || 560, h = o.h || 290, m = o.maksY || Math.max(...l.map(x => x[1])), B = (b - 60) / l.length, Y = v => h - 56 - v / m * (h - 106); return fig(b, h, l.map(([n, v, f], i) => R(44 + i * B + 4, Y(v), B - 8, h - 56 - Y(v), f || "#7fa9d4", 2, 1.6) + TX(44 + i * B + B / 2, h - 34, n, { s: o.s || 17, v: 500 }) + (v > 0 || o.null ? TX(44 + i * B + B / 2, Y(v) - 7, o.vt ? o.vt(v) : t3(v), { s: 17, v: 600 }) : "")).join("") + strek(`M44 ${h - 56}H${b - 10}`, S, 2.2) + (o.xn ? TX(b - 10, h - 4, o.xn, { s: 17, a: "end" }) : "") + TX(4, 18, o.yn, { s: 17, a: "start" }), o.alt, o.maks || b); };
/* ---------- Vannrette stolper: [[navn, verdi, farge, tekst]] ---------- */
const stolper = (l, o) => { const b = o.b || 600, L = o.L || 190, r = o.r || 46, m = o.maksX || Math.max(...l.map(x => x[1])); return fig(b, l.length * r + (o.topp ? 34 : 6), (o.topp ? TX(4, 20, o.topp, { s: 17.5, a: "start" }) : "") + l.map(([n, v, f, t], i) => { const y = (o.topp ? 34 : 4) + i * r, w = v / m * (b - L - (o.H || 110)); return TX(L - 10, y + r / 2 + 3 - (n.split("\n").length - 1) * 10, n, { s: 18, a: "end" }) + R(L, y + 5, Math.max(w, 1), r - 14, f || "#7fa9d4", 2, 1.6) + TX(L + w + 8, y + r / 2 + 4, t || t3(v), { s: 18, a: "start" }); }).join("") + strek(`M${L} ${o.topp ? 32 : 2}V${l.length * r + (o.topp ? 32 : 2)}`, S, 2.2), o.alt, o.maks || b); };
const flytkort = (l, o = {}) => { const n = l.length, b = o.b || 640 / n - 22, h = o.h || 84, H = h + 8, sk = o.s || rd(Math.min(18, (b - 14) / (.475 * Math.max(...l.flatMap(x => x[0].split("\n").map(t => t.length)))))); return fig(n * (b + 26) - 26, H, l.map(([t, f], i) => R(i * (b + 26), 4, b, h, f, 8, 2) + TX(i * (b + 26) + b / 2, 4 + h / 2 + 6 - (t.split("\n").length - 1) * 11, t, { s: sk }) + (i ? pil(i * (b + 26) - 24, 4 + h / 2, i * (b + 26) - 3, 4 + h / 2, S, 2.8) : "")).join(""), o.alt || l.map(x => x[0].replace(/\n/g, " ")).join(", så "), o.maks || 620); };
const blande = (a, b, t) => "#" + [0, 2, 4].map(i => Math.round(parseInt(a.slice(i + 1, i + 3), 16) * (1 - t) + parseInt(b.slice(i + 1, i + 3), 16) * t).toString(16).padStart(2, "0")).join("");
/* ---------- Toget fra siden. Koblingen foran ligger i (0, 0) på skinnene, og toget går mot venstre. 1 meter = 10 enheter ---------- */
const lok = (o = {}) => { const k = o.k || MORK, f = o.f || "#3d4f66"; return P("M4 -14V-34L18 -44H221V-14Z", f, 2.4, k) + P("M4 -34L18 -44H221V-38H12Z", "#8fa0b3", 1.4, k) + P("M8 -35L17 -42H30V-31H8Z", "#cfe0ea", 1.8, k) + seri(9, i => R(52 + i * 17, -34, 11, 9, "#26313f", 1, 1.2, k)) + R(4, -17, 217, 4, "#e2b13c", 0, 1.2, k) + seri(6, i => C([24, 45, 66, 160, 181, 202][i], -6.2, 6.2, "#8f979f", 2, k)) + R(16, -13, 58, 5, k, 1, 0) + R(152, -13, 58, 5, k, 1, 0) + (o.ned ? "" : strek("M176 -44L160 -58L178 -70M168 -70H190", k, 2.2)) + strek("M0 -9H4M221 -9H229", k, 3); };
const vogn = (o = {}) => { const k = o.k || MORK, f = o.f || "#7b4a3a"; return P("M7 -40H96L90 -15H13Z", f, 2.2, k) + strek("M25 -39L28 -16M42 -39L43 -16M61 -39L60 -16M78 -39L75 -16", k, 1.4, 'opacity=".6"') + (o.last ? P("M10 -40C24 -48 44 -46 52 -47C66 -48 82 -46 93 -40Z", "#3b3f47", 1.6, k) : "") + seri(4, i => C([19, 37, 66, 84][i], -5, 5, "#8f979f", 1.9, k)) + strek("M0 -9H103", k, 2.6); };
const tog = (x, y, s, n = 6, o = {}) => G(x, y, s, lok({ ...o, ned: true }) + (o.ett ? "" : G(229, 0, 1, lok(o))) + seri(n, i => G((o.ett ? 229 : 458) + i * 103, 0, 1, vogn({ last: true, ...o }))), o.v || 0);
const vognkasse = (x, y, s, v = 0, last = true) => G(x, y, s, G(-51.5, 0, 1, vogn({ last })), v);
/* ---------- Høydeprofilen fra Riksgränsen til Narvik ---------- */
const PROFIL = [[42.66, 523], [40.42, 514], [36.05, 457], [29.73, 374], [20.86, 265], [13.76, 178], [7.91, 103], [3.698, 47]].map(([k, h]) => [42.66 - k, h]);
const profil = (o = {}) => diagram({ b: 620, h: 330, x: [0, 40, 10], y: [0, 600, 100], xn: "kilometer fra Riksgränsen", yn: "meter over havet", serier: [{ p: PROFIL, f: BRUN, areal: "#b59a7f", punkt: true }], ekstra: (X, Y) => [["Riksgränsen", 0, 1, 14, -10, "start"], ["Katterat", 3, 0, 12, -8, "start"], ["Rombak", 4, 0, 12, -8, "start"], ["Straumsnes", 5, 0, 12, -8, "start"], ["Narvik", 7, 0, 2, -14, "end"]].map(([n, i, , dx, dy, a]) => TX(X(PROFIL[i][0]) + dx, Y(PROFIL[i][1]) + dy, n, { s: 18, a, halo: "#fff" })).join("") + (o.ekstra ? o.ekstra(X, Y) : ""), alt: o.alt || "Høydeprofil. Banen ligger 523 meter over havet ved Riksgränsen og synker nesten rettlinjet til 47 meter over havet på Narvik stasjon, 39 kilometer lenger vest" });
/* ---------- De to turene ---------- */
const TUR = { brutto: [9994, 8144], tilbake: [2936, 5112], netto: [7058, 3032], tid: [12591, 12960], km: [168.7, 168.0], last: [6489, 6483] };
const turer = (o = {}) => { const m = 10000, B = 400, L = 150, sv = o.svar; let u = TX(L, 20, "energi i kilowattimer (kWh)", { s: 17.5, a: "start" });
  [0, 1].forEach(i => { const y = 36 + i * 92; u += TX(L - 12, y + 44, `Tur ${i + 1}`, { s: 21, a: "end" }) + R(L, y + 4, TUR.brutto[i] / m * B, 30, "#e9b872", 2, 1.8) + TX(L + TUR.brutto[i] / m * B + 8, y + 26, `${tall(TUR.brutto[i])} hentet`, { s: 17.5, a: "start" }) + R(L, y + 42, TUR.tilbake[i] / m * B, 30, "#8dbb9b", 2, 1.8) + TX(L + TUR.tilbake[i] / m * B + 8, y + 64, `${tall(TUR.tilbake[i])} sendt tilbake`, { s: 17.5, a: "start" }); });
  return fig(720, 222, u + strek(`M${L} 30V216`, S, 2.2), "Stolper for to turer. Tur 1 hentet 9994 kilowattimer fra ledningen og sendte 2936 tilbake. Tur 2 hentet 8144 og sendte 5112 tilbake", 640); };
/* ---------- Forsiden: toget på vei ned mot fjorden ---------- */
const forside = () => { const r = terning(1902), id = "ff1", W = 4 * Math.PI / 180, Y = x => 566 - x * Math.tan(W); let u = `<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1f3657"/><stop offset=".6" stop-color="#8b90b4"/><stop offset="1" stop-color="#f6cfa8"/></linearGradient><linearGradient id="${id}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ea0bb"/><stop offset="1" stop-color="#22405f"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f7f8fb"/><stop offset="1" stop-color="#a7b7cd"/></linearGradient><clipPath id="${id}c"><rect width="1000" height="850" rx="10"/></clipPath></defs><g clip-path="url(#${id}c)">` + R(0, 0, 1000, 480, `url(#${id}h)`, 0, 0);
  u += P("M-10 380L70 300L128 332L226 214L296 280L360 232L452 340L560 300L700 420H-10Z", "#8794b7", 0) + P("M226 214L296 280L360 232L400 278L366 300L334 282L300 324L262 288L226 318L196 252ZM70 300L128 332L108 356L68 338L30 360L44 326Z", "#eef1f7", 0, S, 'opacity=".9"');
  u += P("M-10 452L80 410L170 424L300 366L400 392L520 300L598 322L716 176L780 214L862 96L934 150L1010 120V740H-10Z", `url(#${id}s)`, 0);
  u += P("M716 176L780 214L862 96L934 150L1010 120V210L962 196L926 250L892 206L846 300L806 262L764 330L728 268L676 352L650 300ZM520 300L598 322L574 372L532 352L486 418L456 398ZM300 366L400 392L372 420L318 404L262 446L236 424Z", "#5f697f", 0) + P("M862 96L934 150L918 176L880 150L846 196L826 148ZM716 176L780 214L760 240L722 214L690 250L676 226Z", "#fff", 0, S, 'opacity=".8"');
  u += P("M640 420L700 380L742 440L690 470ZM856 372L930 330L1010 372V440L900 430ZM420 480L486 452L520 486L452 506Z", "#7d879d", 0, S, 'opacity=".75"');
  // banen: 0,97 grader i virkeligheten, tegnet med 4
  u += P(`M-10 ${rd(Y(-10) + 6)}L1010 ${rd(Y(1010) + 6)}V${rd(Y(1010) + 26)}L-10 ${rd(Y(-10) + 26)}Z`, "#6d6866", 0) + strek(`M-10 ${rd(Y(-10) + 3)}L1010 ${rd(Y(1010) + 3)}`, "#22252c", 4);
  const kl = (x, y, q, n) => G(x, y, q, P(n ? "M0 34L26 6L70 0L104 26L120 70L96 112L64 96L40 124L6 98L-10 62Z" : "M0 20L44 0L92 14L128 52L110 88L72 78L50 104L18 84L-8 56Z", "#66708a", 0, S, 'opacity=".88"') + P(n ? "M0 34L26 6L70 0L104 26L74 30L52 20L28 40Z" : "M0 20L44 0L92 14L128 52L92 42L62 26L30 34Z", "#f4f6fa", 0));
  u += kl(16, 616, .86) + kl(150, 600, .7, 1) + kl(262, 622, .9) + kl(420, 586, .82, 1) + kl(520, 640, .66) + kl(640, 572, 1, 0) + kl(700, 660, .5, 1) + kl(800, 566, 1.05, 1) + kl(930, 590, 1.1) + kl(356, 676, .4, 1);
  u += P("M-10 724C160 706 340 720 520 712S860 704 1010 716V860H-10Z", `url(#${id}f)`, 0) + strek("M-10 724C160 706 340 720 520 712S860 704 1010 716", "#eef2f7", 5, 'opacity=".8"') + seri(46, () => { const x = r() * 960, y = 732 + r() * 112; return strek(`M${rd(x)} ${rd(y)}h${rd(16 + r() * 74)}`, "#d9e2ee", 2, `opacity="${rd(.12 + r() * .34)}"`); });
  u += seri(8, i => { const x = 40 + i * 104, y = Y(x); return strek(`M${x} ${rd(y + 6)}V${rd(y - 62)}M${x} ${rd(y - 50)}h16`, "#20242c", 2.6); }) + strek(`M-10 ${rd(Y(-10) - 49)}L820 ${rd(Y(820) - 49)}`, "#20242c", 1.7) + strek(`M-10 ${rd(Y(-10) - 60)}L820 ${rd(Y(820) - 60)}`, "#20242c", 1.3);
  u += tog(66, Y(66), .66, 8, { v: -4, k: "#191c22" }) + P(`M60 ${rd(Y(60) - 20)}L-10 ${rd(Y(-10) - 52)}V${rd(Y(-10) + 4)}L60 ${rd(Y(60) - 10)}Z`, "#fff1c9", 0, S, 'opacity=".6"');
  // snøoverbygget toget kommer ut av
  u += G(806, Y(806), 1, P("M0 8V-70L220 -70V8Z", "#7a5a43", 3, "#2a211b") + seri(13, i => strek(`M${8 + i * 17} -70V8`, "#4d382a", 2)) + P("M-12 -66L10 -92H230V-66Z", "#fbfcfe", 2.4, "#2a211b") + P("M0 8V-66H16V8Z", "#241c18", 0), -4);
  u += seri(130, () => C(r() * 1000, r() * 850, .8 + r() * 2.2, "#fff", 0, S, `opacity="${rd(.25 + r() * .6)}"`));
  const vx = 66 + (458 + 2.5 * 103) * .66 * Math.cos(W), vy = Y(vx) - 16; u += pil(vx, vy, vx, vy + 230, "#ffb238", 8) + TX(vx + 20, vy + 224, "G", { s: 52, f: "#ffb238", a: "start", i: true, halo: "#26364f" });
  return fig(1000, 850, u + "</g>", "Et langt malmtog med to lokomotiver kjører ut av et snøoverbygg og ned langs en bratt, snødekt fjellside over en fjord. En pil rett ned fra en av vognene viser tyngden", 1000); };
const kode = (prog, ut) => F.kode(prog.split("\n"), ut ? { ut: ut.split("\n") } : {});
const rute4 = (l, b, h, o = {}) => l.map((x, i) => G((i % 2) * (b + 16), Math.floor(i / 2) * (h + 14), 1, R(0, 0, b, h, x.f || "#f5f7fa", 10, 1.8) + TX(16, 28, x.t, { s: 19, a: "start", v: 700 }) + x.u)).join("");
const samfig = (l, alt, h = 170) => fig(640, Math.ceil(l.length / 2) * (h + 14) - 14, rute4(l, 312, h), alt);   // oppsummeringen: ruter med overskrift og tegning
/* ---------- Figurene i kapittel 1 ---------- */
const aapning = () => { const m = .84, L = 746 * m, x0 = 6; let u = R(0, 0, 640, 196, "#e8eef5", 10, 0) + P("M0 150L90 92L150 120L240 60L320 112L420 74L520 120L640 84V196H0Z", "#cfd9e6", 0) + P("M0 172H640V196H0Z", "#6d6866", 0) + strek("M0 171H640", "#22252c", 3.4) + `<g clip-path="inset(0)"><svg x="0" y="0" width="640" height="196">${tog(18, 170, .92, 3)}</svg></g>`;
  u += TX(4, 232, "Hele toget i riktig målestokk:", { s: 18, a: "start" }) + R(x0, 252, 45.8 * m, 4.4 * m, "#3d4f66", 0, 0) + seri(68, i => R(x0 + (45.8 + i * 10.3 + .8) * m, 252, 8.9 * m, 4.4 * m, "#7b4a3a", 0, 0)) + strek(`M${x0} 257H${x0 + L}`, S, 1);
  u += maalpil(x0, 274, x0 + L, 274, S, 1.8) + TX(x0 + L / 2, 296, "746 m", { s: 18, halo: "#fff" });
  u += seri(7, i => R(x0 + i * 105 * m, 310, 105 * m, 68 * m, i % 2 ? "#a9cfa6" : "#bcdcb8", 0, 1.4) + strek(`M${rd(x0 + (i + .5) * 105 * m)} 310v${68 * m}`, "#fff", 1.4) + C(x0 + (i + .5) * 105 * m, 310 + 34 * m, 9.15 * m, "none", 1.4, "#fff")) + TX(x0, 392, "Sju fotballbaner på 105 meter etter hverandre", { s: 17.5, a: "start" });
  return fig(640, 400, u, "Øverst to lokomotiver og de første malmvognene. Under er hele toget tegnet i målestokk: 746 meter langt, litt lengre enn sju fotballbaner etter hverandre"); };
const maalelinje = () => { const X = k => 40 + (k - 167.6) / 1.5 * 560, y = 74; return fig(640, 132, R(X(168), y - 26, X(168.7) - X(168), 52, "#8dbb9b", 0, 0, S, 'opacity=".5"') + strek(`M40 ${y}H600`, S, 2.2) + seri(16, i => strek(`M${rd(X(167.6 + i * .1))} ${y - (i % 5 === 4 ? 9 : 5)}V${y + (i % 5 === 4 ? 9 : 5)}`, S, 1.6)) + [168, 168.5, 169].map(k => TX(X(k), y + 48, k % 1 ? tall(k) : `${k},0`, { s: 18, v: 500 })).join("") + C(X(168), y, 7, BLA) + C(X(168.7), y, 7, BLA) + strek(`M${rd(X(168.35))} ${y - 22}V${y + 22}`, ROD, 3.4) + TX(X(168) - 8, y - 34, "tur 2", { s: 18, f: BLA }) + TX(X(168.7) + 8, y - 34, "tur 1", { s: 18, f: BLA }) + TX(X(168.35), y - 34, "middel 168,35", { s: 18, f: ROD }) + TX(620, y + 6, "km", { s: 18, v: 500 }), "Tallinje fra 167,6 til 169,1 kilometer. De to målingene 168,0 og 168,7 er merket, med middelverdien 168,35 midt imellom"); };
const PL = [.2, .4, .6, .8, 1], PTT = [.88, 1.27, 1.56, 1.79, 2.01], PT2 = [.77, 1.61, 2.43, 3.2, 4.04];
const pendelT = () => diagram({ b: 580, h: 320, x: [0, 1.2, .2], y: [0, 2.5, .5], xn: "lengde L (m)", yn: "svingetid T (s)", serier: [{ p: PL.map((l, i) => [l, PTT[i]]), linje: false, punkt: true, f: BLA }], alt: "Svingetida mot lengden. Punktene ligger på en bue som blir slakere mot høyre" });
const pendelT2 = () => diagram({ b: 580, h: 350, x: [0, 1.2, .2], y: [0, 5, 1], xn: "lengde L (m)", yn: "T² (s²)", serier: [{ p: pkt(l => 4.065 * l - .029, .008, 1.18, 1), f: ROD, navn: "stigningstall 4,06 s²/m", sted: [.42, 3.2] }, { p: PL.map((l, i) => [l, PT2[i]]), linje: false, punkt: true, f: BLA }], alt: "Kvadratet av svingetida mot lengden. Punktene ligger på en rett linje som går nesten gjennom origo" });
const modellsirkel = () => { const K = (x, y, t, f) => R(x - 92, y - 30, 184, 60, f, 10, 2) + TX(x, y + 6 - (t.includes("\n") ? 11 : 0), t, { s: 19 }); return fig(640, 300, K(120, 60, "Virkeligheten", "#dfe8f1") + K(520, 60, "Modellen", "#fbe9c6") + K(520, 238, "Et svar\nmed tall", "#fbe9c6") + K(120, 238, "En måling", "#dfe8f1") + pil(218, 60, 422, 60) + TX(320, 46, "forenkle", { s: 18, v: 500 }) + pil(520, 94, 520, 202) + TX(508, 154, "regne", { s: 18, a: "end", v: 500 }) + pil(120, 94, 120, 202) + TX(132, 154, "måle", { s: 18, a: "start", v: 500 }) + maalpil(218, 238, 422, 238, ROD, 3) + TX(320, 224, "sammenligne", { s: 18, f: ROD }) + TX(320, 268, "Er modellen god nok?", { s: 17.5, v: 500 }), "Fra virkeligheten går det en vei gjennom forenkling til modellen og videre gjennom regning til et svar. En annen vei går gjennom måling. Til slutt sammenlignes svaret med målingen"); };
const liten = (x, y, t, likn, f, xb, yb, merke) => G(x, y, 1, TX(0, 18, t, { s: 18, a: "start" }) + TX(290, 18, likn, { s: 18, a: "end", i: true, v: 500 }) + R(24, 30, 262, 150, "#fff", 0, 0) + seri(3, i => strek(`M24 ${180 - (i + 1) * 45}H286M${24 + (i + 1) * 65} 180V30`, S, 1, 'opacity=".16"')) + strek("M" + pkt(f, xb[0], xb[1], 50).map(([a, b]) => `${rd(24 + a * 65)} ${rd(180 - b * 45)}`).join("L"), BLA, 3.4) + merke.map(a => strek(`M${24 + a * 65} 180V${rd(180 - f(a) * 45)}H24`, ROD, 1.8, 'stroke-dasharray="5 5"') + C(24 + a * 65, 180 - f(a) * 45, 5, ROD, 1.6)).join("") + strek("M24 24V180H292", S, 2.2));
const fireSammenhenger = () => fig(640, 410, liten(0, 0, "Proporsjonal", "y = kx", x => .8 * x, [0, 4], 0, [1.5, 3]) + liten(330, 0, "Lineær", "y = ax + b", x => 1 + .55 * x, [0, 4], 0, [1.5, 3]) + liten(0, 214, "Kvadratisk", "y = kx²", x => .3 * x * x, [0, 3.3], 0, [1.5, 3]) + liten(330, 214, "Omvendt proporsjonal", "y = k/x", x => 2 / x, [.6, 4], 0, [1.5, 3]), "Fire grafer: en rett linje gjennom origo, en rett linje som starter over origo, en parabel og en hyperbel. I hver er to punkter merket, der det andre har dobbelt så stor x");
const RM = { A: 50.2, B: .149, C: .103 }, rulle = v => RM.A + RM.B * v + RM.C * v * v;
const rullegraf = () => diagram({ b: 580, h: 320, x: [0, 20, 5], y: [0, 100, 20], xn: "fart (m/s)", yn: "motstand (kN)", serier: [{ p: [[0, 50.2], [20, 50.2]], f: BRUN, areal: true, stiplet: true, w: 2.2 }, { p: pkt(rulle, 0, 20), f: BLA }, { p: [0, 5, 10, 15, 20].map(v => [v, rulle(v)]), linje: false, punkt: true, f: BLA }], ekstra: (X, Y) => TX(X(10), Y(24), "rullemotstand, lik hele veien", { s: 18, f: "#6b4f38" }) + TX(X(14), Y(86), "luftmotstand kommer i tillegg", { s: 18, f: BLA, a: "end", halo: "#fff" }), alt: "Motstanden mot farten. Kurven starter på 50 kilonewton og krummer oppover til 94 kilonewton ved 20 meter per sekund" });
const gyldig = () => diagram({ b: 580, h: 320, x: [0, 60, 10], y: [0, 500, 100], xn: "fart (m/s)", yn: "motstand (kN)", soner: [[0, 16.7, "#9ccaa8", ""]], serier: [{ p: pkt(rulle, 0, 16.7, 20), f: BLA, w: 4 }, { p: pkt(rulle, 16.7, 60), f: GRA, stiplet: true }], ekstra: (X, Y) => TX(X(8.4), Y(420), "prøvd\n0–60 km/h", { s: 18, f: "#2c6a41" }) + TX(X(34), Y(310), "bare regnet ut", { s: 18, f: "#5f6a74", halo: "#fff" }), alt: "Den samme modellen tegnet helt til 60 meter per sekund. Bare området opp til 16,7 meter per sekund er prøvd. Resten er stiplet" });
const samfig1 = () => samfig([
  { t: "Mål", f: "#e7eff7", u: TX(16, 66, "x = (målt ± usikkert) enhet", { s: 18, a: "start", v: 500 }) + strek("M30 122H282", S, 2) + R(118, 104, 76, 36, "#8dbb9b", 0, 0) + strek("M156 98V146", ROD, 3.4) + seri(9, i => strek(`M${30 + i * 31.5} 116v12`, S, 1.6)) },
  { t: "Endre én ting av gangen", f: "#e7eff7", u: TX(16, 70, "endres → måles", { s: 18, a: "start" }) + TX(16, 104, "alt annet holdes likt", { s: 18, a: "start", v: 500 }) + TX(16, 138, "gjenta, ta middelverdien", { s: 18, a: "start", v: 500 }) },
  { t: "Gjør linja rett", f: "#fbf0d8", u: strek("M30 150V52M30 150H140", S, 2.2) + strek("M" + pkt(x => 88 * Math.sqrt(x), 0, 1).map(([a, b]) => `${rd(30 + a * 100)} ${rd(150 - b)}`).join("L"), BLA, 3.4) + pil(146, 100, 178, 100) + strek("M190 150V52M190 150H296", S, 2.2) + strek("M190 150L286 60", ROD, 3.4) + TX(280, 124, "a", { s: 20, f: ROD, i: true }) },
  { t: "Prøv modellen", f: "#fbf0d8", u: TX(16, 70, "avvik < usikkerhet: god nok", { s: 18, a: "start", v: 500 }) + TX(16, 104, "avvik > usikkerhet: noe mangler", { s: 18, a: "start", v: 500 }) + TX(16, 138, "Gjelder bare der den er prøvd", { s: 18, a: "start" }) }
], "Fire ruter: Mål med usikkerhet, endre én ting av gangen, gjør linja rett og prøv modellen mot målingen");
const bru = () => { const m = .3, x0 = 300, b = 180 * m, L = 746 * m, rad = (y, front, t, tx) => strek(`M10 ${y}H630`, S, 3) + P(`M${x0} ${y + 2}h${b}l-12 26h${-(b - 24)}Z`, "#cfd9e6", 2) + strek(`M${x0 + b / 2} ${y + 28}v12`, S, 2) + R(front, y - 13, 45.8 * m, 11, "#3d4f66", 1, 1.2) + R(front + 45.8 * m, y - 11, L - 45.8 * m, 9, "#7b4a3a", 1, 1.2) + TX(tx, y - 24, t, { s: 18 }); return fig(640, 260, rad(54, x0 + b, "Fronten når brua", x0 + b + L / 2) + rad(150, x0 - L, "Siste vogn forlater brua", x0 - L / 2) + strek(`M${x0 + b} 60V214M${rd(x0 - L)} 156V214`, S, 1.6, 'stroke-dasharray="5 5"') + maalpil(x0 - L, 214, x0, 214, ROD, 2.4) + maalpil(x0, 214, x0 + b, 214, ROD, 2.4) + strek(`M${x0} 180V222`, S, 1.6, 'stroke-dasharray="5 5"') + TX(x0 - L / 2, 240, "L", { s: 21, i: true, f: ROD }) + TX(x0 + b / 2, 240, "b", { s: 21, i: true, f: ROD }) + pil(560, 100, 500, 100, S, 2.6) + TX(570, 106, "v", { s: 20, i: true, a: "start" }), "To bilder av et tog og en bru. Øverst har fronten nettopp nådd brua. Nederst forlater siste vogn brua. Fronten har flyttet seg brulengden pluss toglengden"); };
const V = { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside };
const ORD = {
  "absolutt nullpunkt": "0 K, altså −273,15 °C. Lavere temperatur finnes ikke",
  "akselerasjon": "hvor mye farten endrer seg per sekund. Måles i m/s²",
  "albedo": "hvor stor del av strålingen en flate kaster tilbake. 0 er helt svart, 1 er helt hvit",
  "alfapartikkel": "to protoner og to nøytroner som henger sammen, altså en heliumkjerne",
  "arbeid": "energi som overføres når en kraft virker langs en vei",
  "atommasseenhet": "enhet for massen til atomer og kjerner. 1 u er $1{,}66 \\cdot 10^{-27}$ kg",
  "bevegelsesenergi": "energien noe har fordi det er i fart",
  "bevegelsesmengde": "masse ganger fart. Har retning og er bevart i støt",
  "bindingsenergi": "energien som må til for å ta en kjerne helt fra hverandre",
  "bølgelengde": "avstanden fra én bølgetopp til den neste",
  "dekomponere": "å dele en kraft i to deler som står vinkelrett på hverandre",
  "drivhuseffekt": "at gasser i lufta tar opp stråling fra jorda og sender noe av den ned igjen, så bakken blir varmere",
  "effekt": "hvor mye energi som overføres per sekund. Måles i watt",
  "ekstrapolere": "å bruke en modell utenfor området der du har målt",
  "elastisk støt": "støt der den samlede bevegelsesenergien er like stor før og etter",
  "elektronvolt": "liten energienhet for atomer. 1 eV er $1{,}60 \\cdot 10^{-19}$ J",
  "elementærladning": "ladningen til ett proton, $1{,}60 \\cdot 10^{-19}$ C. Elektronet har like stor, men negativ",
  "emissivitet": "hvor godt en flate stråler sammenlignet med et svart legeme. Et tall fra 0 til 1",
  "empirisk": "som bygger på målinger og ikke er utledet fra en teori",
  "energinivå": "en av de bestemte energiene et atom kan ha",
  "feilkilde": "noe bestemt som får målingen til å avvike, og som du kan si hvilken vei trekker",
  "fjærkonstant": "hvor stiv en fjær er: kraften som trengs per meter den strekkes",
  "foton": "den minste porsjonen lys. Energien avhenger av frekvensen",
  "frekvens": "hvor mange svingninger det er per sekund. Måles i hertz",
  "friksjonstall": "friksjonen delt på normalkraften. Avhenger av hvilke to flater som møtes",
  "fritt fall": "bevegelse der bare tyngden virker",
  "fusjon": "at lette atomkjerner smelter sammen til en tyngre",
  "glidefriksjon": "friksjonen når to flater glir mot hverandre",
  "grensefart": "den jevne farten noe får når luftmotstanden er blitt like stor som tyngden",
  "gyldighetsområde": "der en modell er god nok til å brukes",
  "hvilefriksjon": "friksjonen når flatene ikke glir. Den blir så stor som den må, opp til en grense",
  "hypotese": "en begrunnet forventning som kan prøves med en måling",
  "impuls": "kraft ganger tid. Lik endringen i bevegelsesmengde",
  "indre energi": "energien til molekylene inne i et stoff",
  "innstrålingstetthet": "strålingseffekten som treffer hver kvadratmeter. Måles i W/m²",
  "interpolere": "å bruke en modell mellom målepunktene",
  "isotoper": "atomer av samme grunnstoff med ulikt antall nøytroner",
  "kapasitetsfaktor": "hvor mye et kraftverk lager i forhold til full drift hele året",
  "kilowattime": "energienhet. 1 kWh er 3,6 MJ",
  "klimafølsomhet": "hvor mye varmere det blir på lang sikt når strålingspådrivet øker. Oppgis per W/m² eller per dobling av CO₂",
  "kraft": "det som kan endre farten eller formen til noe. Måles i newton",
  "ladning": "egenskap som gjør at partikler tiltrekker eller frastøter hverandre. Måles i coulomb",
  "ladningstall": "antall protoner i kjernen. Bestemmer hvilket grunnstoff det er",
  "linearisere": "å velge akser slik at en sammenheng blir en rett linje",
  "luftmotstand": "kraft fra lufta mot noe som beveger seg. Øker med farten",
  "massesvinn": "massen som mangler når kjerner er satt sammen. Den er blitt til energi",
  "mekanisk energi": "summen av bevegelsesenergi og stillingsenergi",
  "modell": "en forenklet beskrivelse som kan brukes til å regne ut eller forutsi noe",
  "normalkraft": "kraften fra et underlag, vinkelrett på flaten",
  "nukleontall": "antall protoner og nøytroner i kjernen til sammen",
  "numerisk": "regnet ut steg for steg med tall i stedet for med en ferdig formel",
  "parallellkobling": "kobling der strømmen kan velge flere veier",
  "partikkelmodell": "å regne med en ting som om den var ett punkt",
  "relativ usikkerhet": "usikkerheten i prosent av det målte tallet",
  "resistans": "hvor mye en leder holder igjen strømmen. Måles i ohm",
  "seriekobling": "kobling der den samme strømmen går gjennom alt etter tur",
  "solarkonstanten": "det sola gir vinkelrett på hver kvadratmeter der jorda er, 1361 W/m²",
  "spektrallinje": "lys med én bestemt bølgelengde, som en gass sender ut eller tar opp",
  "spenning": "energien hver coulomb gir fra seg mellom to punkter. Måles i volt",
  "spesifikk varmekapasitet": "energien som trengs for å varme ett kilo av et stoff én grad",
  "spesifikk smeltevarme": "energien som trengs for å smelte ett kilo som alt er ved smeltepunktet",
  "standardform": "tall skrevet som noe mellom 1 og 10 ganger en tierpotens",
  "stillingsenergi": "energien noe har fordi det er høyt oppe",
  "strålingsbalanse": "at det kommer inn like mye stråling som det går ut",
  "strålingspådriv": "hvor mye balansen til jorda er endret, i W/m², sammenlignet med før",
  "strøm": "hvor mye ladning som passerer per sekund. Måles i ampere",
  "supernova": "en stjerne som eksploderer",
  "svart legeme": "noe som tar opp all stråling som treffer det. Hva det sender ut, avhenger bare av temperaturen",
  "termisk likevekt": "at to ting har samme temperatur, så ingen av dem gir varme til den andre",
  "tilbakekopling": "at en endring setter i gang noe som forsterker eller demper den",
  "tyngdeakselerasjon": "akselerasjonen i fritt fall. Rundt 9,82 m/s² i Norge ved havnivå. Vi regner med 9,81",
  "uelastisk støt": "støt der noe av bevegelsesenergien blir til indre energi",
  "usikkerhet": "hvor langt unna den målte verdien den riktige kan ligge",
  "varme": "energi som går fra noe varmt til noe kaldere",
  "vekselstrøm": "strøm som skifter retning mange ganger i sekundet",
  "virkningsgrad": "nyttig energi delt på tilført energi"
};
bok("fysikk-1", {
  navn: "Fysikk 1", under: "Åtte tusen tonn nedover", fag: ["fysikk"], trinn: 12, sett: ["fysikk-1"], tegn: ["fysikk", "bolger", "stoff", "jord", "rom", "kjemi"], v: V, forside,
  om: "Ti ganger i døgnet ruller et tog på over åtte tusen tonn ned fra svenskegrensa til Narvik. Når det bremser, lager det strøm. To slike turer, med samme lokomotiv og nesten nøyaktig lik last, ble målt. Den ene brukte over dobbelt så mye energi som den andre.\n\nBoka bruker toget til å lære deg fysikken på VG2: målinger, bevegelse, krefter, energi, kretser, varme, stråling, atomer og stjerner. Underveis får du det du trenger for å svare på to spørsmål. Hvor ble det av energien? Og hvor kom egentlig jernet i vognene fra?",
  bruk: "Boka har elleve kapitler. De ti første følger læreplanen i Fysikk 1. Hver del begynner med forklaringer og eksempler og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Kapitlene ender med «Test deg selv», der du selv må finne ut hva oppgavene handler om. Det siste kapitlet viser hvordan du blir vurdert, og hvordan du forbereder deg til muntlig-praktisk eksamen. Fasiten står bakerst, sammen med en ordliste.\n\nDu trenger kalkulator, linjal og gradskive, og et sted der du kan tegne grafer og kjøre Python (GeoGebra, et regneark og en gratis Python-side holder). Forsøkene er merket med om de kan gjøres hjemme eller hører til på skolen med lærer. Les alltid avsnittet om risiko først.\n\n**Hva som er ekte:** Toget, banen, de to turene og tallene om dem. De kommer fra en forskningsartikkel fra 2023 (Geiberger, Liu, Berg og Domay i *Railway Sciences*), fra Statens havarikommisjon, Trafikverket, Bane NOR og LKAB. Tall som endrer seg, har årstall.\n\n**Hva som er laget for boka:** Målingene i forsøkene. De er regnet ut med riktig fysikk og litt tilfeldig feil, slik ekte målinger er. Det står hver gang.\n\nDe to spørsmålene om toget blir ikke besvart med en gang. Etter hvert kapittel står det hva vi vet så langt. Energien får sin forklaring i kapittel 6. Jernet må vente til slutten.",
  ord: ORD
},
() => [

/* ==================== 1 FYSIKERENS VERKTØY ==================== */
{ navn: "Fysikerens verktøy", f: aapning(),
  laer: ["regne om enheter, bruke standardform og riktig antall gjeldende siffer", "anslå usikkerheten i en måling og i noe du regner ut av flere målinger", "planlegge et forsøk der én størrelse endres, og gjøre en krum sammenheng om til en rett linje", "finne en størrelse fra stigningstallet til en linje", "kjenne igjen proporsjonale, lineære og kvadratiske sammenhenger, og si hvor en modell slutter å gjelde"],
  inn: [
    `Ti ganger i døgnet ruller et tog på drøyt åtte tusen tonn ned fra svenskegrensa til Narvik. Det er 746 meter langt. Det har 68 vogner med jernmalm, to lokomotiver og én fører, og fra grensa til havna er det nedoverbakke hele veien.

Det er svært mye tog, men det er ikke derfor det står i denne boka. Det står her fordi det er så enkelt. Ett tog, ett spor, én bakke. Nesten all fysikken i Fysikk 1 kan prøves på det, og noen har målt hva som skjer.`,
    { f: turer(), t: "To turer fra Kiruna til Narvik, målt med strømmåleren om bord. Kilde: Geiberger, Liu, Berg og Domay, *Railway Sciences* 2023." },
    `### To turer

Lokomotivene får strøm fra ledningen over sporet. Når toget bremser, kan motorene kjøres som generatorer og sende strøm tilbake. En måler om bord teller begge veier, for selskapet betaler for forskjellen.

Forskere ved KTH i Stockholm og gruveselskapet LKAB gikk gjennom slike målinger og fant to turer som var nesten like. Det samme lokomotivparet, det samme sporet, ingen stopp underveis. Lasten skilte seg med 6 tonn av nesten 6500. Likevel brukte tur 1 over dobbelt så mye energi som tur 2 når regnskapet var gjort opp.`,
    { tab: [["", "Tur 1", "Tur 2"], ["Hentet fra ledningen", "9994 kWh", "8144 kWh"], ["Sendt tilbake", "2936 kWh", "5112 kWh"], ["Netto", "7058 kWh", "3032 kWh"], ["Tid", "12 591 s", "12 960 s"], ["Strekning", "168,7 km", "168,0 km"], ["Last", "6489 t", "6483 t"]], t: "De to turene. Forskerne valgte dem blant ti turer uten stopp nettopp fordi lasten var mest lik og energien mest ulik. De er altså ikke typiske." },
    `Forskjellen er 4026 kilowattimer på én tur. Det er mer enn en fjerdedel av strømmen en norsk husholdning bruker på et helt år (knapt 14 700 kWh i 2024, ifølge SSB). **Hvor ble den av?**

Det er det første av to spørsmål som skal følge oss. For å svare trenger du fart, krefter, arbeid og virkningsgrad, og svaret kommer når du har det, i kapittel 6.

Det andre spørsmålet er større og enklere å stille. I vognene ligger det over fire tusen tonn jern. **Hvor kom det fra?** «Fra gruva i Kiruna» er riktig, men det er ikke et svar, bare det forrige stedet. Den historien må vente helt til siste side.`
  ],
  del: [
  { navn: "Tall med enhet", ferd: ["fy1-maaling"], antall: [1, 1, 1, 1, 0], inn: [
    `Se på tabellen en gang til. Tur 1 var 168,7 kilometer og tur 2 var 168,0. Det er de samme skinnene. Kiruna har ikke flyttet på seg mellom turene.

Ingen av tallene er feil. De er *målt*, og en måling treffer aldri helt. Måleren teller hvor mange ganger hjulene går rundt, hjulene er litt slitt, og de kan slure litt. Skal du bruke et tall til noe i fysikk, må du derfor vite tre ting om det: hva det er tall *på*, hvor stort det er, og hvor langt du kan stole på det.

### Størrelsen er tallet ganger enheten

En **størrelse** er noe som kan måles, for eksempel lengde, tid eller kraft. Den skrives som et tall ganger en enhet: $L = 746\\text{ m}$. Uten enhet sier tallet ingenting. Symbolene for størrelser står i kursiv ($m$ for masse), og enhetene står rett (m for meter), så de ikke blandes.

Verden har blitt enig om sju **grunnenheter**. Du trenger fem av dem i dette faget: meter, kilogram, sekund, ampere og kelvin. Resten bygges av dem. Fart er meter per sekund, og kraft, som du møter i kapittel 3, er kilogram ganger meter per sekund i andre.`,
    { tab: [["Størrelse", "Symbol", "Enhet", "Bygget av"], ["fart", "$v$", "m/s", "m/s"], ["kraft", "$F$", "newton (N)", "kg·m/s²"], ["energi, arbeid", "$E$, $W$", "joule (J)", "N·m"], ["effekt", "$P$", "watt (W)", "J/s"], ["ladning", "$Q$", "coulomb (C)", "A·s"]], t: "Noen avledede enheter. Alle kan føres tilbake til kilogram, meter, sekund og ampere." },
    { visste: "Til 2019 var kilogrammet definert som massen til en metallsylinder i et hvelv utenfor Paris. Problemet var at sylinderen og kopiene av den sakte fikk ulik masse, noen titalls mikrogram på hundre år, og ingen kunne si hvem av dem som hadde forandret seg. Siden 20. mai 2019 er alle enhetene definert ut fra naturkonstanter som er gitt en fast verdi. Lysfarten er nøyaktig 299 792 458 m/s, og Plancks konstant er nøyaktig 6,626 070 15 · 10⁻³⁴ J·s.", navn: "Kiloet som forandret seg" },
    `### Store og små tall

Tur 2 brukte netto 3032 kilowattimer. En **kilowattime** er energien du bruker når effekten er 1000 watt i 3600 sekunder: $1000 \\cdot 3600 = 3\\,600\\,000$ joule. Da blir forbruket

$$3032 \\cdot 3\\,600\\,000\\text{ J} = 10\\,915\\,200\\,000\\text{ J}$$

Slike tall er umulige å lese. På **standardform** skriver vi et tall mellom 1 og 10 ganger en tierpotens: $1{,}092 \\cdot 10^{10}\\text{ J}$. Eller vi bruker en forstavelse foran enheten: $10{,}92\\text{ GJ}$.`,
    { tab: [["Forstavelse", "Betyr", "Eksempel"], ["giga (G)", "$10^{9}$", "10,9 GJ: energien tur 2 brukte"], ["mega (M)", "$10^{6}$", "10,8 MW: største effekt for de to lokomotivene"], ["kilo (k)", "$10^{3}$", "15 kV: spenningen i ledningen over sporet"], ["milli (m)", "$10^{-3}$", "1 ms: steget i en god fallsimulering"], ["mikro (µ)", "$10^{-6}$", "10 µm: varmestrålingen fra huden din"], ["nano (n)", "$10^{-9}$", "550 nm: grønt lys"]], t: "Ett trinn i tabellen er tusen ganger." },
    `Når du gjør om enheter, kan du tenke på enheten som en faktor du bytter ut med noe som er like stort. En time er 3600 sekunder, og en kilometer er 1000 meter:

$$50\\text{ km/h} = 50 \\cdot \\frac{1000\\text{ m}}{3600\\text{ s}} = \\frac{50}{3{,}6}\\text{ m/s} = 13{,}9\\text{ m/s}$$

Derfor deler vi på 3,6 fra km/h til m/s, og ganger med 3,6 tilbake. Er du usikker på retningen: Tallet i m/s skal være det minste.`,
    { regel: "- Alle siffer fra det første som ikke er null, teller: 0,0340 har tre gjeldende siffer (3, 4 og 0).\n- **Gange og dele:** Svaret får like mange gjeldende siffer som tallet med færrest.\n- **Legge sammen og trekke fra:** Svaret får like mange desimaler som tallet med færrest desimaler.\n- Rund av til slutt. Ta med et par ekstra siffer i mellomregningene.", navn: "Gjeldende siffer" },
    `Regelen er en grov måte å være ærlig på. Skriver du 13,8889 m/s, påstår du at du kjenner farten på en tidels millimeter i sekundet. Det gjør du ikke når du begynte med «50 km/h». Nuller bakerst er vanskelige: Er «6500 tonn» målt på tonnet eller på hundre tonn nær? Med $6{,}50 \\cdot 10^{3}$ er det ingen tvil. Der det ikke går fram av teksten, regner vi hele tall som er gitt i oppgaver, som nøyaktige nok.

### Usikkerheten

Mål den samme tingen flere ganger, og svarene spriker. Middelverdien er det beste anslaget, og halve avstanden fra minste til største måling er et enkelt mål på **usikkerheten**:

$$\\Delta x = \\frac{x_{\\text{størst}} - x_{\\text{minst}}}{2}$$

For avstanden fra Kiruna til Narvik gir de to turene 168,35 km i snitt og $(168{,}7 - 168{,}0) : 2 = 0{,}35$ km, og vi skriver $(168{,}4 \\pm 0{,}4)$ km. Usikkerheten rundes normalt til ett gjeldende siffer, og målingen rundes til samme desimal.`,
    { f: maalelinje(), t: "To målinger av den samme strekningen. Den sanne verdien ligger trolig et sted i det grønne feltet, men målingene kan ikke si hvor." },
    `Om 0,4 km er mye, kommer an på hva du måler. På vei til butikken er det halve turen, og på vei til Narvik er det nesten ingenting. Den **relative usikkerheten** deler usikkerheten på målingen:

$$\\frac{\\Delta x}{x} = \\frac{0{,}35}{168{,}35} = 0{,}0021 = 0{,}21\\,\\%$$

Usikkerheten kommer av to slags feil. **Tilfeldige feil** går like gjerne opp som ned: reaksjonstiden på stoppeklokka, vinden, avlesningen. De blir mindre når du måler mange ganger. **Systematiske feil** drar alle målingene samme vei: en vekt som viser 0,2 gram når den er tom, eller et slitt hjul som teller for mange omdreininger. Dem hjelper det ikke å gjenta. De må du finne ved å måle noe du vet svaret på, eller ved å måle på en annen måte.`,
    { f: F.bilde("usikkerhet", { navn: true }), t: "Presis er ikke det samme som nøyaktig. Bare det siste betyr at du treffer." },
    { regel: "Regner du ut en størrelse ved å **gange eller dele**, legger du sammen de *relative* usikkerhetene:\n\n$$\\frac{\\Delta v}{v} = \\frac{\\Delta s}{s} + \\frac{\\Delta t}{t}$$\n\nLegger du **sammen eller trekker fra**, legger du sammen de *absolutte* usikkerhetene.", navn: "Usikkerhet i noe du regner ut" },
    `Hvorfor er det slik? Tenk på et rektangel der begge sidene kan være litt for lange. Er lengden 1 % for stor og bredden 2 % for stor, blir arealet $1{,}01 \\cdot 1{,}02 = 1{,}0302$ ganger så stort, altså 3 % for stort. De to siste titusendelene er produktet av to små tall, og det kan vi se bort fra. Regelen gir det verste tilfellet, der begge feilene drar samme vei. Statistikken har finere metoder, men de trenger du ikke her.`,
    { eks: "Du står på perrongen og tar tida på et malmtog som passerer. Fra første lokomotiv til siste vogn går det 54,2 sekunder, og du regner med å bomme med høyst 0,5 sekunder til sammen. Toget er 746 meter langt, og vi antar at tallet er riktig på 1 meter. Hvor fort kjører toget? (Målingen er laget for boka.)", navn: "Farten til toget, med usikkerhet", los: [
      "**Kjent:** $s = 746\\text{ m} \\pm 1\\text{ m}$ og $t = 54{,}2\\text{ s} \\pm 0{,}5\\text{ s}$. **Ukjent:** farten $v$ og usikkerheten $\\Delta v$.",
      "**Likning:** Toget flytter seg sin egen lengde mens det passerer deg, så $v = \\frac{s}{t}$.",
      "**Tall:** $v = \\frac{746\\text{ m}}{54{,}2\\text{ s}} = 13{,}76\\text{ m/s}$.",
      "**Relative usikkerheter:** $\\frac{1}{746} = 0{,}13\\,\\%$ og $\\frac{0{,}5}{54{,}2} = 0{,}92\\,\\%$. Til sammen 1,06 %.",
      "**Absolutt usikkerhet:** $0{,}0106 \\cdot 13{,}76\\text{ m/s} = 0{,}15\\text{ m/s}$.",
      "**Svar:** $v = (13{,}8 \\pm 0{,}2)\\text{ m/s}$, som er rundt 50 km/h.",
      "**Rimelig?** Ja. Målingene fra tur 1 og 2 viser at togene holder omtrent 50 km/h nedover. Legg også merke til at tida står for nesten hele usikkerheten. Vil du ha et bedre svar, må du ta tida bedre. Et nøyaktigere målebånd hjelper ikke."] },
    { feil: "Å oppgi «usikkerhet: menneskelige feil». Det er ikke en feilkilde, det er en unnskyldning.", rett: "Skriv hva som kan bli galt, hvilken vei det drar svaret, og omtrent hvor mye: «Jeg trykker trolig litt sent ved start og stopp. Det gir inntil 0,5 s, tilfeldig vei.»" },
    { tenk: "Du måler tida for ti svingninger av en pendel til 15,6 s og usikkerheten til 0,2 s. Hva blir tida for én svingning, og hvor stor er usikkerheten i den?", svar: "Én svingning tar 1,56 s. Usikkerheten blir også delt på ti: 0,02 s. Den *relative* usikkerheten er den samme, 1,3 %. Hadde du målt én svingning direkte, ville usikkerheten fortsatt vært rundt 0,2 s, altså 13 %. Det er derfor vi måler mange svingninger på en gang." }
  ], oppg: [
    { grad: 1, sp: "Gjør om.\na) 72 km/h til m/s\nb) 25 m/s til km/h\nc) 8312 tonn til kg, på standardform\nd) 0,45 µm til m, på standardform", svar: "a) 72 : 3,6 = 20 m/s\nb) 25 · 3,6 = 90 km/h\nc) $8{,}312 \\cdot 10^{6}$ kg\nd) $4{,}5 \\cdot 10^{-7}$ m" },
    { grad: 2, sp: "Hvor mange gjeldende siffer har tallene?\na) 746 m\nb) 0,0054 s\nc) 88,90 %\nd) $1{,}50 \\cdot 10^{4}$ V", svar: "a) 3  b) 2  c) 4  d) 3" },
    { grad: 3, sp: "Tur 1 brukte 12 591 s på 168,7 km. Tur 2 brukte 12 960 s på 168,0 km. Regn ut gjennomsnittsfarten for begge i km/h med tre gjeldende siffer. Kan forskjellen i fart forklare at tur 1 brukte mest energi? Hva må du eventuelt vite mer om?", svar: "Tur 1: 168 700 m : 12 591 s = 13,40 m/s = 48,2 km/h.\nTur 2: 168 000 m : 12 960 s = 12,96 m/s = 46,7 km/h.\nTur 1 var 1,5 km/h raskere, omtrent 3 %. Energien var 133 % større. Det er lite trolig at en så liten forskjell i snittfart er hele forklaringen, men snittet skjuler hvordan farten *varierte*. Vi må vite mer om gasspådrag og bremsing underveis, og om hvordan motstanden avhenger av farten." },
    { grad: 4, sp: "En gruppe måler massen til en vogn med den samme vekta fem ganger og får 0,512 kg hver gang. De skriver: «Usikkerheten er null.» Forklar hva som er galt, og hva de burde skrevet.", svar: "Vekta viser bare tre desimaler, så alt mellom 0,5115 og 0,5125 kg gir samme svar. Usikkerheten er minst en halv enhet i siste siffer, 0,0005 kg, og ofte står det i bruksanvisningen at den er større. I tillegg kan vekta ha en systematisk feil som er lik hver gang: den kan være feil nullstilt eller stå skjevt. At fem målinger er like, viser at den tilfeldige feilen er mindre enn det vekta kan vise. Det sier ingenting om den systematiske. De burde skrevet for eksempel (0,512 ± 0,001) kg og fortalt at de kontrollerte vekta med et lodd med kjent masse." },
    { grad: 5, sp: "Tettheten til en metallkloss finnes ved å måle massen til (81,2 ± 0,1) g og sidene til (20,0 ± 0,1) mm, (30,1 ± 0,1) mm og (50,0 ± 0,1) mm. Finn tettheten med usikkerhet. Avgjør om klossen kan være aluminium (2,70 g/cm³), og foreslå hvilken måling det lønner seg å forbedre.", svar: "Volum: 2,00 cm · 3,01 cm · 5,00 cm = 30,1 cm³. Tetthet: 81,2 g : 30,1 cm³ = 2,698 g/cm³.\nRelative usikkerheter: masse 0,12 %, sidene 0,50 %, 0,33 % og 0,20 %. Til sammen 1,15 %.\nAbsolutt: 0,0115 · 2,698 = 0,03 g/cm³.\nTettheten er (2,70 ± 0,03) g/cm³. Aluminium er godt innenfor. Det *beviser* ikke at det er aluminium, for noen legeringer og glasstyper har nesten samme tetthet.\nDen korteste siden har størst relativ usikkerhet. Den bør måles med mikrometerskrue. En bedre vekt ville nesten ikke hjulpet." }
  ] },
  { navn: "Fra punkter til linje", ferd: ["fy1-forsok"], antall: [1, 1, 1, 1, 1], inn: [
    `Heng en nøkkelring i en snor og la den svinge. Tar én svingning lengre tid når du slipper den fra større høyde? Når du bytter nøkkelringen med noe tyngre? Når du gjør snora lengre?

De fleste gjetter ja på alle tre. Bare ett av svarene er ja, og med en snor, et målebånd og en klokke finner du ut hvilket på ti minutter. Hemmeligheten er å spørre om én ting av gangen.

### Variablene

I et forsøk er det én størrelse du bestemmer og endrer. Den heter **uavhengig variabel**. Den du måler, heter **avhengig variabel**. Alt annet som kunne påvirket resultatet, må du holde likt. Det kalles **kontrollvariabler**. Endrer du lengden og massen samtidig, vet du at noe virket inn, men ikke hva.`,
    { tab: [["Spørsmål", "Endres", "Måles", "Holdes likt"], ["Hva gjør lengden?", "lengden", "svingetida", "masse, utslag"], ["Hva gjør massen?", "massen", "svingetida", "lengde, utslag"], ["Hva gjør utslaget?", "utslaget", "svingetida", "lengde, masse"]], t: "Tre forsøk, ikke ett." },
    { gjor: "**Utstyr:** tynn snor (1,2 m), en liten og tung ting (en stor mutter, 50–100 g), tape, målebånd, telefon med stoppeklokke.\n\n**Slik gjør du:**\n\n1. Fest snora i en list eller en bordkant, så den kan svinge fritt. Heng på mutteren.\n2. Mål lengden $L$ fra festet til *midten* av mutteren. Begynn med 0,20 m.\n3. Trekk mutteren omtrent 10 grader ut og slipp. Ta tida på ti hele svingninger, altså fram *og* tilbake ti ganger.\n4. Gjenta to ganger til og bruk middelverdien.\n5. Gjør det samme med 0,40, 0,60, 0,80 og 1,00 m. Skriv alt i en tabell.\n\n**Risiko:** liten. Pass på at ingen får mutteren i ansiktet, og at listen tåler vekten.\n\n**Avfall:** ingenting.", navn: "Forsøk: Pendelen" },
    `En gruppe fikk disse målingene (tallene er laget for boka, men de er slik ekte målinger pleier å være):`,
    { tab: [["$L$ (m)", "10 svingninger (s)", "$T$ (s)", "$T^2$ (s²)"], ["0,20", "8,8", "0,88", "0,77"], ["0,40", "12,7", "1,27", "1,61"], ["0,60", "15,6", "1,56", "2,43"], ["0,80", "17,9", "1,79", "3,20"], ["1,00", "20,1", "2,01", "4,04"]], t: "Svingetida $T$ er tida for én hel svingning. Den siste kolonnen forklares under." },
    `### Når grafen er krum

Setter vi den uavhengige variabelen bortover og den avhengige oppover, får vi grafen under. Punktene ligger på en bue. En bue er vanskelig å tolke med øyet. Er det en rot? En parabel? Noe helt annet?`,
    { f: pendelT(), t: "Svingetida mot lengden. Fire ganger så lang snor gir omtrent dobbelt så lang tid (0,20 m → 0,80 m gir 0,88 s → 1,79 s)." },
    `Teorien for små svingninger sier at $T = 2\\pi\\sqrt{\\frac{L}{g}}$, der $g$ er tyngdeakselerasjonen. (Den utledes i Fysikk 2.) Opphøyer vi begge sidene i andre, forsvinner rota:

$$T^2 = \\frac{4\\pi^2}{g} \\cdot L$$

Sammenlign med en rett linje gjennom origo, $y = a \\cdot x$. Her er $T^2$ i rollen som $y$, og $L$ i rollen som $x$. Setter vi av $T^2$ i stedet for $T$, skal punktene altså ligge på en rett linje hvis modellen stemmer, og stigningstallet skal være $a = \\frac{4\\pi^2}{g}$. Dette knepet heter å **linearisere**.`,
    { f: pendelT2(), t: "De samme målingene med $T^2$ oppover. Nå er linja rett, og stigningstallet er 4,06 s²/m." },
    `Legg merke til hvordan linja er lagt. Den går *mellom* punktene, og den trenger ikke å treffe et eneste av dem. Å tegne strek fra punkt til punkt ville vært å påstå at naturen hakker. Den beste linja kan du finne med linjal og øyemål, eller med regresjon i GeoGebra, i et regneark eller i Python:`,
    { f: kode(`import numpy as np

L = np.array([0.20, 0.40, 0.60, 0.80, 1.00])
T = np.array([0.88, 1.27, 1.56, 1.79, 2.01])

a, b = np.polyfit(L, T**2, 1)   # rett linje: T**2 = a*L + b
print("stigningstall:", round(a, 2))
print("konstantledd:", round(b, 2))
print("g =", round(4*np.pi**2/a, 2))`, `stigningstall: 4.06
konstantledd: -0.02
g = 9.72`), t: "Lineær regresjon i Python. To stjerner betyr opphøying, og desimaltall skrives med punktum." },
    { eks: "Bruk stigningstallet 4,06 s²/m til å finne tyngdeakselerasjonen $g$. Prøv deg med linjalen: Den bratteste linja som ennå passer med målingene, har stigningstallet 4,16 s²/m, og den slakeste 4,01 s²/m. Finn også usikkerheten.", navn: "Fra stigningstall til tyngdeakselerasjon", los: [
      "**Symboler først:** $a = \\frac{4\\pi^2}{g}$ gir $g = \\frac{4\\pi^2}{a}$.",
      "**Tall med enhet:** $g = \\frac{4\\pi^2}{4{,}06\\text{ s}^2\\text{/m}} = 9{,}72\\text{ m/s}^2$. Enheten stemmer: 1 delt på s²/m er m/s².",
      "**Usikkerheten i stigningstallet:** $\\frac{4{,}16 - 4{,}01}{2} = 0{,}075\\text{ s}^2\\text{/m}$, som er 1,85 %.",
      "$4\\pi^2$ er nøyaktig, så $g$ får den samme relative usikkerheten: $0{,}0185 \\cdot 9{,}72 = 0{,}18$.",
      "**Svar:** $g = (9{,}7 \\pm 0{,}2)\\text{ m/s}^2$.",
      "**Rimelig?** I Norge er $g$ omtrent 9,82 m/s². Det ligger innenfor 9,5 til 9,9. Målingen er enig med tabellen."] },
    `### Hva linja forteller

Stigningstallet har en enhet, og enheten avslører hva det betyr. Er $y$ målt i meter og $x$ i sekunder, er stigningstallet meter per sekund, altså en fart. **Konstantleddet**, der linja krysser $y$-aksen, betyr også noe. For pendelen skal det være null. Programmet fikk −0,02 s², og det er mindre enn målefeilen. Hadde det vært tydelig ulikt null, måtte vi lett etter en systematisk feil. Måler du til *toppen* av mutteren i stedet for midten, blir alle lengdene for korte, og linja forskyves oppover.`,
    { regel: "1. Skriv likningen modellen gir.\n2. Omform den til $y = a \\cdot x + b$, der $y$ og $x$ kan regnes ut fra det du måler.\n3. Tegn $y$ mot $x$. Ligger punktene på en rett linje innenfor usikkerheten, støtter det modellen.\n4. Finn det du er ute etter, fra stigningstallet eller konstantleddet.", navn: "Å linearisere" },
    { tab: [["Modell", "$y$", "$x$", "Stigningstall"], ["$s = \\frac{1}{2}at^2$", "$s$", "$t^2$", "$\\frac{1}{2}a$"], ["$v^2 = 2gh$", "$v^2$", "$h$", "$2g$"], ["$R = \\mu N$", "$R$", "$N$", "$\\mu$"], ["$U = R \\cdot I$", "$U$", "$I$", "$R$"]], t: "Fire forsøk du skal møte senere i boka, og hva linja gir i hvert av dem." },
    `### Konklusjonen skal svare på spørsmålet

«Forsøket gikk bra» er ikke en konklusjon. En konklusjon svarer på problemstillingen, viser til dataene og sier hvor sikker du er: *«Svingetida øker med lengden. Grafen av $T^2$ mot $L$ er en rett linje gjennom origo innenfor usikkerheten, slik modellen forutsier. Av stigningstallet får vi $g = (9{,}7 \\pm 0{,}2)$ m/s². Den største feilkilden er reaksjonstida, som vi gjorde mindre ved å måle ti svingninger.»*

Passer resultatet ikke med det du ventet, skal det stå der likevel. Et punkt som stikker seg ut, kan være en skrivefeil, men det kan også være det eneste interessante du målte den dagen.`,
    { feil: "Å la linja gå gjennom origo fordi «den skal det».", rett: "La målingene bestemme. Krysser den beste linja et annet sted, er det informasjon: en systematisk feil, eller en modell som mangler noe." },
    { snakk: "To grupper måler $g$. Den ene får 9,81 ± 0,60 og er fornøyd, for svaret er «helt riktig». Den andre får 9,72 ± 0,04 og er lei seg. Hvem har gjort det beste arbeidet? Hvem har et problem?" }
  ], oppg: [
    { grad: 1, sp: "En gruppe undersøker hvordan bremselengden til en sykkel avhenger av farten. Hva er uavhengig og avhengig variabel? Nevn tre kontrollvariabler.", svar: "Uavhengig: farten idet bremsingen begynner. Avhengig: bremselengden.\nKontrollvariabler, for eksempel: samme sykkel og syklist, samme underlag, samme trykk i dekkene, like hard bremsing." },
    { grad: 2, sp: "En annen gruppe undersøkte om massen til loddet betyr noe for svingetida. Lengden var 0,60 m hele tida. De fikk 1,55 s med 50 g, 1,57 s med 100 g og 1,56 s med 200 g, alle med usikkerheten 0,02 s. Skriv en konklusjon på to setninger.", svar: "Eksempel: Svingetida endret seg ikke målbart når massen ble fire ganger så stor, for alle de tre målingene er like innenfor usikkerheten på 0,02 s. Vi kan ikke utelukke en forskjell som er mindre enn et par hundredels sekund, men massen betyr i alle fall svært lite." },
    { grad: 3, sp: "En vogn starter fra ro og ruller ned en renne. Modellen er $s = \\frac{1}{2}at^2$. Målingene er:\n\n$t$ = 1,0 s: 0,16 m · 2,0 s: 0,61 m · 3,0 s: 1,34 m · 4,0 s: 2,42 m.\n\na) Hva må du sette av på aksene for å få en rett linje?\nb) Regn ut de nye verdiene, og finn stigningstallet ut fra første og siste punkt.\nc) Finn akselerasjonen.", svar: "a) $s$ oppover og $t^2$ bortover.\nb) $t^2$: 1,0, 4,0, 9,0 og 16,0 s². Stigningstall: (2,42 − 0,16) m : (16,0 − 1,0) s² = 2,26 : 15,0 = 0,151 m/s².\nc) Stigningstallet er $\\frac{1}{2}a$, så $a = 2 \\cdot 0{,}151 = 0{,}30$ m/s²." },
    { grad: 4, sp: "En elev vil vise at strekningen en bil bruker på å stanse, er proporsjonal med kvadratet av farten. Han tegner bremselengden mot farten, ser at grafen krummer oppover, og skriver: «Det stemmer, for grafen er krum.» Forklar hvorfor det ikke er godt nok, og hva han kan gjøre i stedet.", svar: "Mange sammenhenger krummer oppover: $v^2$, $v^3$, $2^v$ og summer av flere ledd. At grafen er krum, viser bare at sammenhengen ikke er lineær.\nHan bør tegne bremselengden mot $v^2$. Blir det en rett linje *gjennom origo* innenfor usikkerheten, støtter det påstanden. En rett linje som krysser aksen over null, vil bety at noe mer er med, for eksempel strekningen bilen ruller før bremsene tar tak." },
    { grad: 5, sp: "Du har en fjær, fem lodd med kjent masse og en linjal. Planlegg et forsøk som avgjør om forlengelsen er proporsjonal med kraften, og som finner hvor stiv fjæra er. Ta med variabler, antall målinger, hva du setter på aksene, hva stigningstallet betyr, og minst én systematisk feil du må passe på.", svar: "Eksempel: Uavhengig variabel er kraften $F = mg$ fra loddene, avhengig er forlengelsen $x$. Samme fjær og samme temperatur hele tida.\nMål lengden uten lodd først, og trekk den fra hver gang. Mål med alle de fem loddene, både når du legger på og når du tar av, så ser du om fjæra er blitt varig strukket.\nTegn $F$ oppover og $x$ bortover. Er sammenhengen proporsjonal, blir det en rett linje gjennom origo, og stigningstallet er fjærkonstanten $k$ i N/m.\nSystematiske feil: Leser du av linjalen skrått ovenfra, blir alle avlesningene feil samme vei. Er egenvekten til kroken ikke tatt med, blir linja forskjøvet, men stigningstallet blir riktig likevel." }
  ] },
  { navn: "Modeller", ferd: ["fy1-modeller"], antall: [1, 1, 1, 1, 1], inn: [
    `Et malmtog har 284 hjulaksler, to lokomotiver fulle av elektronikk, en fører med matpakke og flere tusen skruer. I resten av dette kapitlet er det et punkt.

Det er ikke latskap. Skal du regne ut hvor lang tid det tar fra Kiruna til Narvik, spiller det ingen rolle hvor førerens matpakke ligger. Toget er 746 meter langt, og turen er 168 000 meter. Lengden er under en halv prosent av strekningen, så vi kan late som om hele massen er samlet ett sted. Det heter **partikkelmodellen**, og med den går det meste av kapittel 2 til 6.

En **modell** er en forenkling som likner på virkeligheten der det trengs for spørsmålet du stiller. Den kan være en tegning, en likning, en graf eller et dataprogram. Spørsmålet er aldri om modellen er *sann*, for det er ingen av dem. Spørsmålet er om den er god nok til dette.`,
    { f: modellsirkel(), t: "Slik brukes en modell. Det viktigste skrittet er det siste." },
    `Forskerne bak tallene våre kunne faktisk *ikke* bruke ett punkt. De skulle regne ut energien nøyaktig, og et tog på 746 meter ligger ofte i flere bakker samtidig: Lokomotivet kan være på vei opp mens de bakerste vognene fortsatt ruller ned. De delte derfor toget i mange punkter, med litt masse i hvert. Samme tog, annet spørsmål, annen modell.

### Hva slags sammenheng er det?

Mange modeller i fysikk sier hvordan to størrelser henger sammen. Fire typer dekker det meste i Fysikk 1.`,
    { f: fireSammenhenger(), t: "Fire vanlige sammenhenger. Alle fire er tegnet ut fra likningen over grafen." },
    { regel: "- **Proporsjonal**, $y = kx$: Dobbel $x$ gir dobbel $y$. Forholdet $\\frac{y}{x}$ er det samme for alle målingene.\n- **Lineær**, $y = ax + b$: Like store skritt i $x$ gir like store skritt i $y$, men $y$ er ikke null når $x$ er null.\n- **Kvadratisk**, $y = kx^2$: Dobbel $x$ gir fire ganger så stor $y$. Forholdet $\\frac{y}{x^2}$ er det samme.\n- **Omvendt proporsjonal**, $y = \\frac{k}{x}$: Dobbel $x$ gir halv $y$. Produktet $x \\cdot y$ er det samme.", navn: "Slik kjenner du dem igjen i en tabell" },
    `Et eksempel på den første er **Hookes lov**: Når du strekker en fjær, trekker den tilbake med en kraft som er proporsjonal med forlengelsen, $F = kx$. Tallet $k$ heter **fjærkonstanten** og sier hvor stiv fjæra er, i newton per meter. Loven gjelder så lenge fjæra går tilbake til samme lengde etterpå. Drar du for hardt, blir den varig strukket, og da er modellen ubrukelig, ikke bare unøyaktig.`,
    { eks: "Tabellen viser motstanden et malmtog møter når det ruller på flatt spor (regnet ut fra forskernes modell for et lastet tog). Er motstanden proporsjonal med farten? Er den proporsjonal med kvadratet av farten? Er den noe annet?\n\n0 m/s: 50,2 kN · 5 m/s: 53,5 kN · 10 m/s: 62,0 kN · 15 m/s: 75,6 kN · 20 m/s: 94,3 kN", navn: "Hvilken sammenheng?", los: [
      "**Proporsjonal?** Da måtte motstanden vært null når farten er null. Den er 50,2 kN. Nei.",
      "**Lineær?** Da måtte like store skritt i farten gi like stor økning. Økningene er 3,3, 8,5, 13,6 og 18,7 kN. Nei.",
      "**Kvadratisk?** Heller ikke, for den er ikke null i null.",
      "Trekker vi fra 50,2 kN, står vi igjen med den delen som avhenger av farten: 3,3, 11,8, 25,4 og 44,1 kN. Når farten dobles fra 10 til 20 m/s, blir denne delen $\\frac{44{,}1}{11{,}8} = 3{,}7$ ganger så stor. Det er nesten fire, altså nesten kvadratisk.",
      { t: "**Svar:** Modellen har tre ledd: $F = A + Bv + Cv^2$. Det første er rullemotstand i hjul og lagre, og det er like stort uansett fart. Det siste er luftmotstand. Det midterste er lite.", f: rullegraf() },
      "**Rimelig?** Et lastet tog veier like mye som før når det kjører fortere, men lufta merker forskjellen."] },
    `Avrundet er tallene i modellen for det lastede toget $A = 50{,}2$ kN, $B = 0{,}149$ kN per m/s og $C = 0{,}103$ kN per (m/s)². De er funnet ved å tilpasse modellen til målinger, ikke ved å tenke. Slike kaller vi **empiriske** modeller. En modell som er utledet av grunnleggende lover, som $T = 2\\pi\\sqrt{\\frac{L}{g}}$, kaller vi **teoretisk**. Begge må prøves mot virkeligheten.

### Hvor langt rekker den?

Forskerne kontrollerte modellen for tog som kjører opptil 60 km/h. Setter vi inn 55 km/h, bruker vi den *mellom* målingene. Det heter **interpolering** og går som regel bra. Setter vi inn 200 km/h, kommer det også et tall ut, og tallet ser like fint ut som de andre. Men nå **ekstrapolerer** vi: Vi er utenfor det som er prøvd, og ingenting i regnestykket sier fra om at det er tull. Området der en modell er prøvd og virker, heter **gyldighetsområdet**. Det hører med til modellen like mye som likningen.`,
    { f: gyldig(), t: "Innenfor og utenfor det som er målt." },
    `### Hvor god er god nok?

Når modellen gir ett tall og målingen et annet, oppgir vi **avviket** i prosent av målingen:

$$\\text{avvik} = \\frac{\\text{modell } - \\text{ måling}}{\\text{måling}} \\cdot 100\\,\\%$$

Så sammenligner vi med usikkerheten. Er avviket mindre enn usikkerheten, kan vi ikke si at noe er galt med modellen. Er det klart større, mangler modellen noe som betyr noe. Det er ikke et nederlag. Et avvik som ikke lar seg forklare, er ofte det mest verdifulle i hele forsøket, for det peker på det du ikke har tenkt på.`,
    { eks: "En ball slippes fra 1,50 m. Modellen for fritt fall uten luftmotstand gir falltida 0,553 s. Dere måler (0,565 ± 0,006) s. Finn avviket i prosent, og vurder modellen.", navn: "Modell mot måling", los: [
      "Avvik: $\\frac{0{,}553 - 0{,}565}{0{,}565} = -0{,}021 = -2{,}1\\,\\%$. Modellen gir for kort tid.",
      "Målingen sier mellom 0,559 og 0,571 s. Modellen ligger utenfor.",
      "Avviket er altså større enn usikkerheten, og det går i den retningen vi ville ventet hvis lufta bremser ballen.",
      "**Svar:** Modellen er god nok hvis 2 % feil er i orden. Vil du ha det bedre, må luftmotstanden med. Det gjør vi i kapittel 5."] },
    { feil: "«Modellen er feil, så den er ubrukelig» og «modellen er bevist, for den stemte».", rett: "Alle modeller er forenklinger. En måling kan støtte en modell eller vise at den ikke strekker til. Bevist for alltid blir den aldri." },
    { tenk: "Værmeldingen, et busskart og skjelettet på biologirommet er alle modeller. Hva er tatt med i hver av dem, og hva er bevisst utelatt?", svar: "Værmeldingen (et dataprogram) har med trykk, temperatur, vind og fuktighet i ruter på noen kilometer. Den har ikke med hvert tre og hvert hus. Busskartet har med rekkefølgen på stoppene og hvor man kan bytte. Avstander og svinger er ofte feil med vilje. Skjelettet viser form og plassering av knoklene, men ikke vekt, farge eller at levende bein er et vev som bygges om hele tida. I alle tre er det utelatte det som gjør modellen lett å bruke." }
  ], oppg: [
    { grad: 1, sp: "Hvilken type sammenheng er det?\na) Prisen på mandler i løsvekt mot massen du kjøper\nb) Tida på en gitt strekning mot farten\nc) Arealet av et kvadrat mot sidelengden\nd) Prisen på en drosjetur (startpris pluss pris per kilometer) mot avstanden", svar: "a) proporsjonal  b) omvendt proporsjonal  c) kvadratisk  d) lineær, men ikke proporsjonal" },
    { grad: 2, sp: "En fjær blir 6,0 cm lengre når den trekkes med 4,8 N. Finn fjærkonstanten i N/m. Hvor stor kraft trengs for å strekke den 9,0 cm? Hva må du anta?", svar: "$k = \\frac{F}{x} = \\frac{4{,}8\\text{ N}}{0{,}060\\text{ m}} = 80$ N/m.\n$F = 80 \\cdot 0{,}090 = 7{,}2$ N.\nVi må anta at Hookes lov fortsatt gjelder ved 9,0 cm, altså at fjæra ikke er blitt varig strukket. Det er en ekstrapolering." },
    { grad: 3, sp: "Bruk modellen $F = A + Bv + Cv^2$ med tallene for det lastede toget ($A = 50{,}2$ kN, $B = 0{,}149$, $C = 0{,}103$, med $v$ i m/s og $F$ i kN).\na) Regn ut motstanden ved 50 km/h.\nb) Hvor stor del av motstanden avhenger av farten?\nc) Modellen gir 430 kN ved 60 m/s. Hvorfor bør du ikke stole på det?", svar: "a) 50 km/h = 13,9 m/s. $F = 50{,}2 + 0{,}149 \\cdot 13{,}9 + 0{,}103 \\cdot 13{,}9^2 = 50{,}2 + 2{,}1 + 19{,}9 = 72{,}2$ kN.\nb) (2,1 + 19,9) : 72,2 = 0,30. Omtrent 30 %.\nc) 60 m/s er 216 km/h. Modellen er tilpasset tog som kjører inntil 60 km/h, og vognene er ikke laget for mer. Dette er ekstrapolering langt utenfor gyldighetsområdet." },
    { grad: 4, sp: "En klasse måler hvor langt en vogn ruller på gulvet etter en renne. De får 0,8 m fra 10 cm høyde, 1,6 m fra 20 cm og 2,4 m fra 30 cm. De skriver: «Sammenhengen er proporsjonal. Fra 2 meters høyde ruller vogna 16 meter.» Vurder begge setningene.", svar: "Den første er rimelig: Forholdet er 8 m per meter høyde for alle tre målingene. Men tre målinger er få, og de burde oppgitt usikkerheten.\nDen andre er en ekstrapolering til nesten sju ganger den største høyden de har prøvd. Med så stor fart kan luftmotstanden begynne å bety noe, vogna kan svinge eller velte, og gulvet må være 16 meter og likt hele veien. Tallet kan være et anslag, men det bør stå at det er langt utenfor det som er målt." },
    { grad: 5, sp: "Lag en modell for hvor lang tid det tar for deg å komme til skolen. Skriv den som en likning med minst to ledd, forklar hva hvert tall betyr og hvordan du ville målt det, og si når modellen ikke gjelder lenger. Hvilket ledd bidrar mest til usikkerheten?", svar: "Eksempel: $t = t_0 + \\frac{s}{v} + n \\cdot t_{\\text{lys}}$. Her er $t_0$ tida fra du bestemmer deg til du er ute av døra, $s$ avstanden, $v$ gangfarten og $n$ antall lyskryss med rødt.\n$s$ måles på kart, $v$ ved å ta tida på en kjent strekning, og $t_0$ og $t_{\\text{lys}}$ ved å ta tida flere dager og bruke middelverdien.\nModellen gjelder ikke når det er glatt, når du går sammen med noen, eller når du tar buss.\nUsikkerheten kommer trolig mest fra $t_0$ og de røde lysene, for avstanden er nesten den samme hver dag." }
  ] },
  { navn: "Test deg selv", km: "KM5136 KM5137", inn: [
    `Oppgavene her er blandet, og det står ikke hvilken metode du skal bruke. Slik er det på en prøve, og slik er det i virkeligheten. Det meste av jobben er gjort når du har funnet ut hva oppgaven handler om.

### En fast måte å løse oppgaver på

Alle regneeksemplene i boka følger de samme skrittene. De ser omstendelige ut på lette oppgaver, og det er meningen: Du øver på dem når du ikke trenger dem, så de sitter når du gjør det.

1. **Tegn.** En skisse med piler, retninger og det du vet.
2. **Skriv ned kjent og ukjent**, med symboler og enheter. Gjør om til meter, kilogram og sekund med en gang.
3. **Finn likningen** som binder dem sammen, og si hvorfor den gjelder her.
4. **Løs med symboler først.** Da ser du hva svaret avhenger av, og du kan kontrollere enheten før du har slått inn et eneste tall.
5. **Sett inn tall med enheter**, og rund av til slutt.
6. **Er svaret rimelig?** Sammenlign med noe du kjenner. En mann på 700 kilogram eller en sykkel i 400 km/h er et regnestykke som har gått galt.

Skritt 4 er det de fleste hopper over. Se hva det kan gi.`,
    { eks: "Et tog med lengden $L$ kjører med farten $v$ over en bru med lengden $b$. Hvor lenge er noe av toget på brua? Norddalsbrua på Ofotbanen var 180 meter lang. Bruk 746 m og 50 km/h.", navn: "Symboler først", los: [
      "**Tegn:** Toget er på brua fra lokomotivet når den første enden, til den siste vogna forlater den andre.",
      "**Kjent:** $L = 746$ m, $b = 180$ m, $v = 50\\text{ km/h} = 13{,}9\\text{ m/s}$. **Ukjent:** tida $t$.",
      "**Likning:** I denne tida har fronten på toget flyttet seg hele brua *og* sin egen lengde: $s = b + L$. Farten er konstant, så $t = \\frac{s}{v}$.",
      "**Symboler:** $t = \\frac{b + L}{v}$. Enheten er m delt på m/s, som er s. Bra.",
      "**Tall:** $t = \\frac{180\\text{ m} + 746\\text{ m}}{13{,}9\\text{ m/s}} = 67\\text{ s}$.",
      "**Rimelig?** Ja. Formelen forteller også noe vi ikke spurte om: Er brua veldig kort ($b \\approx 0$), blir $t = \\frac{L}{v} = 54$ s. Det er tida toget bruker på å passere en person. Nesten hele tida skyldes toget, ikke brua."] },
    { f: bru(), t: "Toget er på brua fra øverste bilde til nederste. Fronten har da flyttet seg $b + L$." },
    `### Hvilket verktøy trenger du?

Se etter ord i oppgaven som røper hva slags oppgave det er.`,
    { tab: [["Står det …", "… så tenk på"], ["«målt til … ± …»", "relativ usikkerhet, legg sammen"], ["«undersøk hvordan A avhenger av B»", "variabler og kontrollvariabler"], ["en tabell med målinger", "forholdet $\\frac{y}{x}$ eller $\\frac{y}{x^2}$, og så en graf"], ["«bruk grafen til å finne»", "stigningstall med enhet"], ["«vurder modellen»", "avvik mot usikkerhet, gyldighetsområde"]] },
    `### To svar på samme spørsmål

Mange oppgaver i fysikk spør ikke etter et tall, men etter en vurdering. Da avgjør begrunnelsen. Spørsmålet her er: *«Gruppa fikk $g = (9{,}7 \\pm 0{,}2)$ m/s² med pendelen. Hvor god er målingen?»*`,
    { les: "Middels svar", tekst: "Målingen er ganske god, for 9,7 er nesten 9,82. Feilen skyldes unøyaktig måling og reaksjonstid. Hadde vi hatt bedre utstyr, ville svaret blitt riktig." },
    { les: "Godt svar", tekst: "Verdien for Norge, 9,82 m/s², ligger innenfor usikkerheten, så målingen stemmer med det som er kjent. Usikkerheten er 2 %. Den kommer mest fra tidtakingen, som teller dobbelt fordi $T$ er opphøyd i andre. Lengden bidrar mindre: 2 mm av 60 cm er 0,3 %. Vil vi ha et bedre svar, bør vi derfor ta tida på 30 svingninger i stedet for 10. Et nytt målebånd hjelper lite." },
    "Det andre svaret er ikke bedre fordi det er lengre. Det er bedre fordi hver påstand har et tall bak seg, og fordi forslaget til forbedring følger av tallene.",
    `### Hva vi vet om toget så langt

Hver gang et kapittel er ferdig, gjør vi opp status. Vi har to turer og to spørsmål.`,
    { les: "Togets regnskap, etter kapittel 1", tekst: `**Sikkert:** Tur 1 brukte 4026 kWh mer enn tur 2, netto. Målingene av strekningen er enige på 0,4 %, så det er ikke målefeil av den størrelsen som lager forskjellen.

**Utelukket:** Lasten. Den var 6 tonn større på tur 1, altså 0,09 %. Energien var 133 % større.

**Mistenkt:** Farten. Tur 1 var 3 % raskere i snitt. Luftmotstanden øker med farten, men i modellen vår er det rullemotstanden som er størst, og den bryr seg ikke om farten.

**Mangler:** Hva som skjedde *underveis*. Et gjennomsnitt skjuler alt som er interessant.` }
  ], oppg: [
    { grad: 1, sp: "Hvilken størrelse måles i disse enhetene?\na) kg·m/s²\nb) J/s\nc) A·s\nd) N/m", svar: "a) kraft (newton)  b) effekt (watt)  c) elektrisk ladning (coulomb)  d) fjærkonstant, altså stivheten til en fjær" },
    { grad: 2, sp: "Vognene på malmtoget er 10,3 m lange og de to lokomotivene til sammen 45,8 m. Regn ut lengden med 68 vogner. I august 2018 undersøkte havarikommisjonen et malmtog med 66 vogner. Hvor langt var det?", svar: "45,8 m + 68 · 10,3 m = 746,2 m ≈ 746 m.\n45,8 m + 66 · 10,3 m = 725,6 m ≈ 726 m. (Det siste er tallet i rapporten fra kommisjonen.)" },
    { grad: 3, sp: "Fire elever måler tida en kule bruker ned en renne: 1,42 s, 1,38 s, 1,47 s og 1,41 s. Rennen er (1,200 ± 0,005) m lang. Finn gjennomsnittsfarten med usikkerhet.", svar: "Middelverdi: 5,68 s : 4 = 1,42 s. Usikkerhet: (1,47 − 1,38) : 2 = 0,045 s, som er 3,2 %.\nLengden har relativ usikkerhet 0,005 : 1,200 = 0,4 %.\n$v$ = 1,200 m : 1,42 s = 0,845 m/s. Relativ usikkerhet 3,6 %, altså 0,03 m/s.\nSvar: $v = (0{,}85 \\pm 0{,}03)$ m/s." },
    { grad: 3, sp: "Effekten til en vindturbin er proporsjonal med *tredje* potens av vindfarten, så lenge turbinen ikke er på full effekt. Hvor mange ganger større blir effekten når vinden øker fra 6 til 9 m/s? Hva må du sette av på aksene for å få en rett linje?", svar: "$\\left(\\frac{9}{6}\\right)^3 = 1{,}5^3 = 3{,}4$ ganger så stor.\nSett av effekten $P$ oppover og $v^3$ bortover. Linja skal gå gjennom origo." },
    { grad: 4, sp: "En gruppe har tegnet $v^2$ mot høyden $h$ for en vogn som ruller ned en renne. Den beste linja er $v^2 = 17{,}9 \\cdot h - 0{,}05$, med $v$ i m/s og $h$ i meter. Modellen uten friksjon sier at $v^2 = 2gh$.\na) Hvilken enhet har stigningstallet?\nb) Hvor stort er avviket fra modellen i prosent av det modellen sier?\nc) Gi to forklaringer: én der modellen mangler noe, og én der målingen er systematisk feil.", svar: "a) (m/s)² : m = m/s².\nb) $2g = 19{,}62$ m/s². Avvik: (17,9 − 19,62) : 19,62 = −0,088, altså 9 % for lavt.\nc) Modellen mangler friksjon og rullende hjul: Noe av energien blir varme, og noe går til å få hjulene til å snurre, så farten blir mindre. Systematisk feil: Høyden er målt til bakenden av vogna i stedet for til tyngdepunktet, slik at den virkelige høydeforskjellen er mindre enn de tror, eller fotocellen måler litt for lang tid." },
    { grad: 5, sp: "I tabellen over de to turene står det 168,7 km og 168,0 km. I den samme artikkelen brukes 164,73 km når forskerne simulerer turen. Foreslå to ulike forklaringer på at simuleringen har en kortere strekning, og fortell hvordan du ville undersøkt hvem av dem som er riktig. Hvilken av de tre tallene ville du brukt til å regne ut energi per kilometer, og hvorfor?", svar: "Eksempler: 1) Turene er målt fra malmterminalen i Kiruna til kaia i Narvik, mens simuleringen går mellom to stasjoner. 2) Måleren om bord teller hjulomdreininger, og slitte hjul eller litt sluring gir for lang strekning.\nUndersøke: Slå opp kilometerpælene for start og stopp, og sammenlign med GPS-spor. Er hjulene årsaken, skal feilen være like stor i prosent på alle turer med samme lokomotiv, og den skal endre seg når hjulene dreies. Er det ulike endepunkter, skal forskjellen være like mange kilometer hver gang.\nTil energi per kilometer bør du bruke strekningen som hører til den målingen energien kom fra (168,7 for tur 1 og 168,0 for tur 2), så teller og nevner gjelder den samme turen. Forskjellen er uansett bare 2 %." }
  ] }
  ],
  sam: ["En størrelse er et tall ganger en enhet. Regn med enhetene, så sier de fra når noe er galt.", "Svaret får like mange gjeldende siffer som det minst nøyaktige tallet i en gange- eller delestykke.", "Usikkerheten er halve avstanden mellom største og minste måling. De relative usikkerhetene legges sammen når du ganger og deler.", "Tilfeldige feil blir mindre når du måler flere ganger. Systematiske feil må du finne på andre måter.", "Endre én variabel av gangen. Lineariser modellen, og les av svaret i stigningstallet.", "En modell er god nok eller ikke god nok til et bestemt spørsmål. Den gjelder bare der den er prøvd."],
  samf: samfig1() }

]
);
}
