/* Fysikk 2 (VG3): «Hva holder den oppe?». Den røde tråden er Andøya: rakettene, satellittene og nordlyset. Alt om stedet er ekte.
   Spørsmålet: Den første Spectrum-raketten falt i havet etter 30 sekunder (30.3.2025). Den neste kom i bane (5.9.2026). Hva holder den oppe?
   Kapittel 3 sier at ingenting holder satellitten oppe: den faller. Kapittel 7 snur spørsmålet (fritt fall er rett fram). Selve poenget
   (det er du på stranda som holdes oppe, av elektriske krefter og kvantefysikk i bakken) kommer først sist i kapittel 10.
   Det skal ikke stå på forsiden, i ordlista, i kapittelnavnene eller i figurene før det.
   Kilder: ESA (Spectrum, 4DSpace-Daedalus/ICI-5b), SatNOGS (FramSat-1, baneelementer 25.12.2026: 97,41°, e 0,0056, 15,030 runder i døgnet),
   History of Geo- and Space Sciences 9, 2018 (Ferdinand 1), IGRF-14 (jordfeltet: Andenes 53,7 µT, 78° mot vannrett), SSB, Energifakta Norge, SNL.
   Tegnesakene deles gjennom BOKER["fysikk-2"].v. Ett kapittel per fil. r`…` er rå tekst, så formlene kan skrives med én skråstrek.
   Hjelperne er de samme som i fysikk-1. */
{
const r = String.raw;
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
const kode = (prog, ut) => F.kode(prog.split("\n"), ut ? { ut: ut.split("\n") } : {});
const rute4 = (l, b, h, o = {}) => l.map((x, i) => G((i % 2) * (b + 16), Math.floor(i / 2) * (h + 14), 1, R(0, 0, b, h, x.f || "#f5f7fa", 10, 1.8) + TX(16, 28, x.t, { s: 19, a: "start", v: 700 }) + x.u)).join("");
const samfig = (l, alt, h = 170) => fig(640, Math.ceil(l.length / 2) * (h + 14) - 14, rute4(l, 312, h), alt);   // oppsummeringen: ruter med overskrift og tegning
/* ---------- Tegnesaker som går igjen i boka ---------- */
const rakettF = (x, y, s, v = 0, o = {}) => G(x, y, s, (o.flamme ? P("M-7 2C-12 24 -4 34 0 58C4 34 12 24 7 2Z", "#f2a03d", 0) + P("M-4 2C-6 16 -2 22 0 36C2 22 6 16 4 2Z", "#fff1b8", 0) : "") + P("M-9 0V-96C-9 -116 -4 -128 0 -136C4 -128 9 -116 9 -96V0Z", o.f || "#f4f6f8", 2) + R(-9, -62, 18, 7, "#2c3e58", 0, 1.2) + P("M-9 -16L-16 0H-9ZM9 -16L16 0H9Z", "#2c3e58", 1.6), v);   // spissen opp, bunnen i (0, 0)
const satF = (x, y, s = 1, v = 0) => G(x, y, s, R(-9, -9, 18, 18, "#dfe6ee", 2, 2) + R(-6, -6, 12, 7, "#2d5f9c", 0, 1) + strek("M9 -4L22 -10M9 4L22 10", S, 1.6), v);
const folkF = (x, y, s = 1, f = KULL) => G(x, y, s, C(0, -31, 5, f, 0) + P("M-6 -25H6L5 -12L4 0H1L0 -11L-1 0H-4L-5 -12Z", f, 0));   // en liten person sett på avstand, føttene i (0, 0)
const kloden = (x, y, q, o = {}) => C(x, y, q, o.f || "#7fb0dc", o.w ?? 2.2) + (o.uten ? "" : G(x, y, q / 60, P("M-34 -36C-20 -50 6 -52 14 -40C20 -28 4 -24 2 -12C-2 2 -20 -4 -30 -14C-38 -22 -40 -30 -34 -36ZM14 -8C28 -14 44 -4 42 10C40 26 26 40 16 32C8 24 14 14 8 6C4 0 8 -6 14 -8ZM-36 12C-26 8 -14 16 -18 28C-22 38 -32 34 -38 26C-42 20 -42 14 -36 12Z", "#7fb27a", 0)));
const kryssF = (x, y, q = 7, f = BLA) => strek(`M${rd(x - q)} ${rd(y - q)}L${rd(x + q)} ${rd(y + q)}M${rd(x + q)} ${rd(y - q)}L${rd(x - q)} ${rd(y + q)}`, f, 2.4);   // felt inn i arket
const prikkF = (x, y, q = 4, f = BLA) => C(x, y, q, f, 0) + C(x, y, q * 2.1, "none", 1.8, f);   // felt ut av arket
const buePil = (cx, cy, q, a, b, f = S, w = 2.8) => { const A = a * Math.PI / 180, B = b * Math.PI / 180, n = 28, p = Array.from({ length: n + 1 }, (_, i) => { const t = A + (B - A) * i / n; return [cx + q * Math.cos(t), cy - q * Math.sin(t)]; }); return strek("M" + p.slice(0, -1).map(z => z.map(rd).join(" ")).join("L"), f, w) + pil(...p[n - 2], ...p[n], f, w); };   // bue med pil, vinkler i grader mot klokka fra høyre
const vinkelF = (cx, cy, q, a, b, t, o = {}) => { const A = a * Math.PI / 180, B = b * Math.PI / 180, M = (A + B) / 2, d = o.d || q + 16; return strek(`M${rd(cx + q * Math.cos(A))} ${rd(cy - q * Math.sin(A))}A${q} ${q} 0 0 ${b > a ? 0 : 1} ${rd(cx + q * Math.cos(B))} ${rd(cy - q * Math.sin(B))}`, o.f || S, 2) + (t ? TX(cx + d * Math.cos(M), cy - d * Math.sin(M) + 6, t, { s: 19, f: o.f || S, halo: "#fff" }) : ""); };
const logg = (n, sikkert, nytt, mangler) => ({ les: `Hva holder den oppe? Etter kapittel ${n}`, tekst: `**Sikkert:** ${sikkert}\n\n**Nytt:** ${nytt}\n\n**Mangler:** ${mangler}` });
/* ---------- Forsiden: natt på Andøya, med nordlys, en rakett på vei opp og en satellitt i bane ---------- */
const forside = () => { const q = terning(1962), id = "ff2"; let u = `<defs><linearGradient id="${id}h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050b1c"/><stop offset=".55" stop-color="#0f2743"/><stop offset="1" stop-color="#28506b"/></linearGradient><linearGradient id="${id}n" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c0445e" stop-opacity="0"/><stop offset=".28" stop-color="#a14b72" stop-opacity=".42"/><stop offset=".55" stop-color="#4fd68c" stop-opacity=".66"/><stop offset=".92" stop-color="#9df2b4" stop-opacity=".85"/><stop offset="1" stop-color="#9df2b4" stop-opacity="0"/></linearGradient><linearGradient id="${id}s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f6072"/><stop offset="1" stop-color="#0b1d2e"/></linearGradient><clipPath id="${id}c"><rect width="1000" height="850" rx="10"/></clipPath></defs><g clip-path="url(#${id}c)">` + R(0, 0, 1000, 850, `url(#${id}h)`, 0, 0);
  u += seri(170, () => C(q() * 1000, q() * 560, .6 + q() * 1.5, "#fff", 0, S, `opacity="${rd(.3 + q() * .6)}"`));
  const slor = (x0, y0, b, h, f, k) => seri(b, i => { const t = i / b, x = x0 + i * 7.4, y = y0 + 58 * Math.sin(t * k + f) + 20 * Math.sin(t * k * 2.7 + f * 2), H = h * (.72 + .28 * Math.sin(t * 19 + f)); return `<path d="M${rd(x)} ${rd(y - H)}L${rd(x + 8.4)} ${rd(y - H + 5)}L${rd(x + 8.4)} ${rd(y)}L${rd(x)} ${rd(y)}Z" fill="url(#${id}n)" opacity="${rd(.34 + .5 * Math.abs(Math.sin(t * 11 + f * 3)))}"/>`; });
  u += slor(-20, 372, 142, 290, .4, 6.2) + slor(120, 480, 122, 200, 2.2, 5.1);
  // Banen til satellitten: et stykke av en sirkel rundt jorda
  u += strek("M-20 208A1500 1500 0 0 1 1020 170", "#e8eef6", 2, 'stroke-dasharray="3 11" opacity=".85"') + satF(700, 91, 1.9, 6) + pil(700, 122, 700, 262, "#ffb238", 8) + TX(724, 254, "G", { s: 50, f: "#ffb238", a: "start", i: true, halo: "#12283f" });
  u += P("M-10 660L60 612L118 566L150 584L206 500L240 540L282 470L330 548L372 520L430 596L500 566L560 620L640 640H1010V760H-10Z", "#0c1a2b", 0) + P("M206 500L240 540L228 560L206 532L186 552ZM282 470L330 548L304 540L284 508L264 530ZM118 566L150 584L134 600L112 588Z", "#8fb3c4", 0, S, 'opacity=".55"');
  u += P("M640 640L720 604L770 622L840 560L884 590L930 548L1010 610V700H640Z", "#13273b", 0);
  u += P("M-10 652H1010V860H-10Z", `url(#${id}s)`, 0) + seri(60, () => { const x = q() * 960, y = 664 + q() * 96; return strek(`M${rd(x)} ${rd(y)}h${rd(14 + q() * 80)}`, "#a6f0c4", 2, `opacity="${rd(.08 + q() * .3)}"`); });
  // Raketten med røykspor fra odden
  u += strek("M172 646C176 560 196 470 246 376", "#fff4d6", 13, 'opacity=".22"') + strek("M172 646C176 560 196 470 246 376", "#fff4d6", 5, 'opacity=".5"') + C(172, 648, 30, "#ffd98a", 0, S, 'opacity=".5"') + rakettF(252, 362, .62, 27, { flamme: true });
  u += P("M-10 780C140 744 360 752 560 768S880 772 1010 742V860H-10Z", "#07111c", 0) + folkF(520, 772, 1.75, "#04090f") + folkF(560, 774, 1.5, "#04090f");
  return fig(1000, 850, u + "</g>", "Natt på Andøya. Grønt og rødt nordlys over mørke fjell og hav. En rakett er på vei opp til venstre, en satellitt går i en stiplet bane øverst, og en pil rett ned fra satellitten viser tyngden. To mennesker står på stranda", 1000); };
/* ---------- Figurene i kapittel 1 ---------- */
const aapning = () => { const natt = (x, t, k, u, dag) => G(x, 0, 1, R(0, 0, 312, 330, dag ? "#cfe2f0" : "#142a45", 10, 0) + P("M0 270H312V320Q312 330 302 330H10Q0 330 0 320Z", dag ? "#6f9fb3" : "#2f6072", 0) + P("M0 272L30 250L62 236L84 252L112 224L138 256L170 272Z", dag ? "#5c6b78" : "#0c1a2b", 0) + u + TX(16, 30, t, { s: 19, a: "start", f: dag ? "#1c2733" : "#fff", v: 700 }) + TX(16, 54, k, { s: 18, a: "start", f: dag ? "#1c2733" : "#dce6f0", v: 500 }));
  return fig(640, 330, natt(0, "30. mars 2025", "kl. 12.30", strek("M92 262C94 220 100 190 118 172C146 146 182 184 196 262", "#7a4a1e", 3, 'stroke-dasharray="7 7"') + rakettF(122, 166, .42, 62, { flamme: true }) + C(197, 268, 9, "#f2a03d", 0) + C(197, 268, 4, "#fff1b8", 0) + TX(214, 226, "30 s", { s: 20, f: "#1c2733", a: "start" }), true) + natt(328, "5. september 2026", "kl. 22.12", strek("M92 262C94 200 108 150 150 122C200 94 250 88 318 86", "#fff4d6", 3, 'stroke-dasharray="7 7"') + rakettF(106, 200, .42, 14, { flamme: true }) + satF(262, 88, 1, 4) + TX(196, 128, "bane", { s: 20, f: "#fff", a: "start" })), "To ruter fra det samme stedet. 30. mars 2025: en rakett letter, velter og treffer havet etter 30 sekunder. 5. september 2026: en rakett letter, og banen bøyer av til den går parallelt med bakken, der en liten satellitt fortsetter"); };
const skiver = () => { const sk = (x, t, p) => G(x, 0, 1, [62, 44, 26, 9].map((q, i) => C(70, 72, q, ["#e7eff7", "#cbdcec", "#a9c5df", "#c4402f"][i], 1.8)).join("") + p.map(([a, b]) => C(70 + a, 72 + b, 5, "#22272e", 1.4, "#fff")).join("") + TX(70, 160, t, { s: 18 })); return fig(640, 190, sk(40, "små tilfeldige,\nstor systematisk", [[34, -30], [40, -24], [31, -22], [38, -34], [42, -31]]) + sk(250, "store tilfeldige,\ningen systematisk", [[-26, 12], [18, 30], [28, -20], [-12, -34], [-6, 14]]) + sk(460, "små av\nbegge slag", [[-4, 3], [5, 2], [1, -6], [-3, -3], [4, 6]]), "Tre skiver. På den første ligger treffene tett, men langt fra midten. På den andre ligger de spredt rundt midten. På den tredje ligger de tett i midten"); };
const NLH = [104, 98, 107, 101, 110, 96, 105, 103];
const nlLinje = () => { const X = k => 40 + (k - 92) / 22 * 560, y = 78; return fig(640, 140, R(X(103 - 4.6), y - 30, X(103 + 4.6) - X(103 - 4.6), 60, "#bcd3ea", 0, 0) + R(X(101.4), y - 30, X(104.6) - X(101.4), 60, "#8dbb9b", 0, 0) + strek(`M30 ${y}H610`, S, 2.2) + seri(12, i => strek(`M${rd(X(92 + 2 * i))} ${y - 6}V${y + 6}`, S, 1.6) + (i % 2 ? "" : TX(X(92 + 2 * i), y + 52, String(92 + 2 * i), { s: 18, v: 500 }))) + NLH.map(k => C(X(k), y, 6, BLA)).join("") + strek(`M${rd(X(103))} ${y - 38}V${y + 32}`, ROD, 3.2) + TX(X(103), 26, "middelverdi 103 km", { s: 18, f: ROD }), "Tallinje i kilometer med åtte målinger mellom 96 og 110. Middelverdien 103 er merket. Et bredt blått felt viser ett standardavvik til hver side, og et smalt grønt felt viser standardavviket i middelverdien"); };
const fallOppsett = () => { const s1 = strek("M40 20V262M28 20H52M28 262H52", S, 2.2) + TX(26, 146, "2,00 m", { s: 18, a: "end" }) + strek("M70 262H292", S, 3) + R(134, 232, 64, 30, "#c9ab87", 2, 2) + folkF(166, 232, 5.4) + strek("M146 104L110 20", KULL, 11) + C(106, 10, 10, "#8f979f", 2) + strek("M106 26V250", GRA, 2, 'stroke-dasharray="5 7"') + folkF(262, 262, 5.4, "#4a5c6e") + strek("M236 134L216 148", "#4a5c6e", 11) + R(204, 126, 18, 26, "#dfe6ee", 3, 2) + TX(262, 24, "stoppe-\nklokke", { s: 18 }) + strek("M230 50L216 120", S, 1.4);
  const s2 = strek("M60 54V262M48 54H72M48 262H72", S, 2.2) + TX(44, 164, "h", { s: 20, a: "end", i: true }) + strek("M80 262H270", S, 3) + E(130, 14, 15, 18, "#e88b8b", 2) + strek("M130 32V36", S, 1.8) + C(130, 45, 9, "#8f979f", 2) + strek("M130 60V250", GRA, 2, 'stroke-dasharray="5 7"') + strek("M210 262V164", S, 4) + R(198, 130, 24, 34, "#dfe6ee", 3, 2) + TX(230, 140, "mobil\nmed lyd-\nopptak", { s: 18, a: "start" }) + strek("M150 22C178 38 194 74 200 120M150 250C178 234 194 212 202 174", ORANSJE, 2, 'stroke-dasharray="3 5"');
  return fig(640, 312, G(56, 34, 1, s1) + G(324, 34, 1, s2) + TX(150, 18, "Runde 1", { s: 19, v: 700 }) + TX(450, 18, "Runde 2", { s: 19, v: 700 }), "To oppsett. Runde 1: en person på en krakk slipper ei kule fra 2,00 meter, og en annen tar tida med stoppeklokke. Runde 2: kula henger i en ballong i høyden h, og en mobil midt mellom ballongen og gulvet tar opp lyden når ballongen sprekker og når kula treffer"); };
const FALLH = [.5, 1, 1.5, 2, 2.5], FALLT = [[.320, .317, .318], [.443, .458, .455], [.552, .555, .554], [.636, .642, .637], [.712, .711, .715]].map(x => (x[0] + x[1] + x[2]) / 3);
const fallGraf = () => diagram({ b: 580, h: 350, x: [0, .6, .1], y: [0, 3, .5], xn: "t² (s²)", yn: "høyde h (m)", serier: [{ p: [[0, -.003 + .003], [.56, 4.9198 * .56 - .003]], f: ROD, navn: "stigningstall 4,92 m/s²", sted: [.18, 1.62] }, { p: FALLT.map((t, i) => [t * t, FALLH[i]]), linje: false, punkt: true, f: BLA }], alt: "Høyden mot kvadratet av falltida. De fem punktene ligger på en rett linje nesten gjennom origo med stigningstall 4,92" });
const komponenter = () => { const x0 = 70, y0 = 250, L = 300, a = 35 * Math.PI / 180, x = x0 + L * Math.cos(a), y = y0 - L * Math.sin(a); return fig(520, 290, strek(`M40 ${y0}H470M${x0} 276V40`, S, 1.6, 'opacity=".5"') + TX(480, y0 + 6, "x", { s: 19, i: true }) + TX(x0, 30, "y", { s: 19, i: true }) + strek(`M${rd(x)} ${rd(y)}V${y0}M${x0} ${rd(y)}H${rd(x)}`, GRA, 2, 'stroke-dasharray="6 6"') + pil(x0, y0, x, y0, BLA, 4.4) + pil(x0, y0, x0, y, GRONN, 4.4) + pil(x0, y0, x, y, ORANSJE, 5) + vinkelF(x0, y0, 56, 0, 35, "α") + TX(x0 + 120, y0 - 112, "v", { s: 24, i: true, f: ORANSJE }) + TX((x0 + x) / 2 + 20, y0 + 30, "v_x = v cos α", { s: 20, f: BLA }) + TX(x0 + 14, y - 14, "v_y = v sin α", { s: 20, f: GRONN, a: "start" }), "En fartsvektor på skrå oppover til høyre med vinkelen alfa mot x-aksen. Den vannrette komponenten er v cos alfa og den loddrette v sin alfa"); };
const baneretning = () => { const x0 = 400, y0 = 330, k = 38, u = [-2.764, 7.058], j = [.164, 0], w = [u[0] - j[0], u[1]]; const p = v => [x0 + v[0] * k, y0 - v[1] * k]; const [a, b] = [p(u), p(w)]; return fig(620, 360, R(0, 0, 620, 360, "#eef3f8", 8, 0) + strek(`M${x0} ${y0}V24`, S, 1.6, 'stroke-dasharray="5 6"') + TX(x0 + 12, 34, "nord", { s: 18, a: "start" }) + pil(x0, y0, ...a, BLA, 4.6) + pil(x0, y0, ...b, ORANSJE, 4.6) + vinkelF(x0, y0, 120, 90, 111.4, "21°", { d: 142 }) + C(x0, y0, 6, KULL) + TX(x0 + 14, y0 + 6, "Andøya", { s: 18, a: "start" }) + TX(x0 + 16, a[1] + 84, "farten banen\ntrenger: 7,58 km/s", { s: 18, a: "start", f: BLA }) + TX(b[0] - 14, b[1] + 60, "farten raketten\nmå gi selv:\n7,64 km/s", { s: 18, a: "end", f: ORANSJE }) + TX(24, 326, "Jorda gir 0,16 km/s mot øst.\nPila er for kort til å tegnes her.", { s: 18, a: "start", v: 500 }), "Kart med nord opp. Fra Andøya går to nesten like lange piler 21 til 23 grader vest for nord. Den ene er farten banen krever, den andre er farten raketten må gi selv, som er litt lenger og peker litt mer mot vest"); };
const deltaV = () => { const v = 210, a = 55 * Math.PI / 180, x0 = 330, y0 = 210; return fig(600, 240, strek("M40 220C150 220 210 180 232 60", GRA, 22, 'opacity=".25"') + strek("M40 220C150 220 210 180 232 60", S, 1.6, 'stroke-dasharray="8 8"') + pil(70, 219, 166, 212, BLA, 4.4) + pil(214, 126, 238, 36, GRONN, 4.4) + TX(100, 200, "v_1", { s: 21, i: true, f: BLA }) + TX(252, 60, "v_2", { s: 21, i: true, f: GRONN, a: "start" }) + pil(x0, y0, x0 + v, y0, BLA, 4.4) + pil(x0, y0, x0 + v * Math.cos(a), y0 - v * Math.sin(a), GRONN, 4.4) + pil(x0 + v, y0, x0 + v * Math.cos(a) + 3, y0 - v * Math.sin(a) + 3, ROD, 4.4) + TX(x0 + v / 2, y0 + 26, "v_1", { s: 21, i: true, f: BLA }) + TX(x0 + 44, y0 - 100, "v_2", { s: 21, i: true, f: GRONN, a: "end" }) + TX(x0 + v * .8 + 16, y0 - 92, "Δv", { s: 22, i: true, f: ROD, a: "start" }), "En vei som svinger, med fartspilen før og etter svingen. Til høyre er de to pilene tegnet fra samme punkt. Pilen fra spissen av den første til spissen av den andre er endringen i fart"); };
const puckF = () => { const O = [250, 130], k = 46, d = Math.PI / 180, A = [O[0] + 2.5 * k * Math.cos(30 * d), O[1] - 2.5 * k * Math.sin(30 * d)], B = [O[0] + 2.22 * k * Math.cos(34.3 * d), O[1] + 2.22 * k * Math.sin(34.3 * d)]; return fig(560, 240, strek("M20 130H520", S, 1.4, 'stroke-dasharray="6 7" opacity=".6"') + C(44, 130, 13, BLA) + pil(60, 130, 60 + 4 * k * .9, 130, BLA, 4.4) + TX(140, 112, "4,0 m/s", { s: 19, f: BLA }) + pil(...O, ...A, BLA, 4.4) + pil(...O, ...B, ROD, 4.4) + C(...O, 13, "#e9b0a8", 2) + vinkelF(O[0], O[1], 64, 0, 30, "30°", { d: 84 }) + vinkelF(O[0], O[1], 56, 0, -34.3, "β", { d: 74 }) + TX(A[0] + 8, A[1] - 6, "A: 2,5 m/s", { s: 19, f: BLA, a: "start" }) + TX(B[0] + 8, B[1] + 18, "B: v_B = ?", { s: 19, f: ROD, a: "start" }), "En blå puck kommer fra venstre med 4,0 meter per sekund og treffer en rød som ligger i ro. Etterpå går den blå 30 grader opp til høyre med 2,5, og den røde nedover til høyre i en ukjent vinkel beta"); };
const toMynter = () => { const g = 9.81, k = 210, X = 120, Y = 30, t = [0, .1, .2, .3, .4]; return fig(600, 250, R(20, Y + 6, 92, 14, "#b59a7f", 2, 1.8) + strek(`M24 ${Y + 20}V232M20 232H580`, S, 2.4) + t.map(q => { const y = Y + g * q * q / 2 * k * 1.2, x = X + 24 + q * 1.8 * k * 2.2; return strek(`M${X + 6} ${rd(y)}H${rd(x)}`, GRA, 1.4, 'stroke-dasharray="4 6"') + C(X + 6, y, 8, "#e7c04c", 1.8) + C(x, y, 8, "#d9e2ec", 1.8); }).join("") + TX(X + 26, 222, "slippes", { s: 18, a: "start" }) + TX(566, 168, "skytes vannrett", { s: 18, a: "end" }), "To mynter fra samme bordkant, tegnet hvert tidels sekund. Den ene faller rett ned, den andre går i en bue bortover. I hvert øyeblikk er de like høyt over gulvet"); };
const kastbane = () => { const g = 9.81, v = 25, a = 40 * Math.PI / 180, vx = v * Math.cos(a), vy = v * Math.sin(a), k = 8.6, X = x => 40 + x * k, Y = y => 196 - y * k, m = 2.6, T = 2 * vy / g; let u = strek(`M20 196H610`, S, 2.6) + strek("M" + pkt(t => 0, 0, T, 60).map(([t]) => `${rd(X(vx * t))} ${rd(Y(vy * t - g * t * t / 2))}`).join("L"), GRA, 2.6, 'stroke-dasharray="7 7"');
  [0, T / 4, T / 2, 3 * T / 4, T].forEach((t, i) => { const x = X(vx * t), y = Y(vy * t - g * t * t / 2), w = vy - g * t; u += pil(x, y, x + vx * m, y, BLA, 3.4) + (Math.abs(w) > .1 ? pil(x, y, x, y - w * m, GRONN, 3.4) : "") + C(x, y, 7, "#fff", 2.2); });
  return fig(640, 262, G(0, 14, 1, u + TX(X(vx * T / 2), Y(13.16) - 20, "toppen: v_y = 0", { s: 18 }) + TX(X(0) + 60, 220, "v_x hele tida lik", { s: 18, f: BLA, a: "start" }) + TX(X(0) + 14, Y(0) - 52, "v_y", { s: 19, f: GRONN, a: "start", i: true })), "Banen til en fotball med startfart 25 meter per sekund i 40 grader. I fem punkter er fartskomponentene tegnet. Den vannrette pilen er like lang hele veien. Den loddrette krymper, er null på toppen og vokser nedover"); };
/* Fotball med luftmotstand: m = 0,43 kg, k = 0,0058 kg/m, 25 m/s i 40° */
const fotball = (k, dt = .001, cromer = true) => { const g = 9.81, m = .43, a = 40 * Math.PI / 180; let x = 0, y = 0, vx = 25 * Math.cos(a), vy = 25 * Math.sin(a), n = 0; const p = [[0, 0]]; while (y >= 0) { const v = Math.hypot(vx, vy), ax = -k * v * vx / m, ay = -g - k * v * vy / m; if (cromer) { vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt; } else { x += vx * dt; y += vy * dt; vx += ax * dt; vy += ay * dt; } if (++n % Math.max(1, Math.round(.05 / dt)) === 0 || y < 0) p.push([x, Math.max(0, y)]); } return p; };
const luftbaner = () => diagram({ b: 620, h: 300, x: [0, 70, 10], y: [0, 15, 5], xn: "vannrett avstand (m)", yn: "høyde (m)", serier: [{ p: fotball(0), f: GRA, stiplet: true, navn: "uten luft", sted: [52, 11.6], a: "start" }, { p: fotball(.0058), f: ROD, navn: "med luft", sted: [22, 4.6] }], alt: "To baner for samme spark. Uten luft er banen en symmetrisk parabel på 62,7 meter. Med luft er den lavere, skjev og lander bratt etter 39,8 meter" });
const stegF = () => { const f = t => .55 + 2.9 * Math.exp(-t / 2.1), X = t => 60 + t * 100, Y = a => 210 - a * 54; return fig(580, 260, seri(5, i => R(X(i), Y(f(i)), 100, 210 - Y(f(i)), "#bcd3ea", 0, 1.6)) + strek("M" + pkt(f, 0, 5, 40).map(([t, a]) => `${rd(X(t))} ${rd(Y(a))}`).join("L"), ROD, 3.4) + strek("M60 20V210H572", S, 2.2) + TX(66, 16, "akselerasjon", { s: 18, a: "start" }) + TX(572, 234, "tid", { s: 18, a: "end" }) + maalpil(X(1), 224, X(2), 224) + TX(X(1.5), 246, "Δt", { s: 20, i: true }) + TX(X(2.5), 60, "slik den er", { s: 18, f: ROD, a: "start" }) + TX(X(2.5), 86, "slik metoden regner", { s: 18, f: BLA, a: "start" }), "En kurve for akselerasjonen som synker med tida, og en trapp av rektangler over den. I hvert steg regnes akselerasjonen som konstant, lik verdien ved starten av steget"); };
const samfig1 = () => samfig([
  { t: "Mål flere ganger", f: "#e7eff7", u: TX(16, 64, "middelverdi", { s: 18, a: "start", v: 500 }) + TX(16, 94, "s: hvor mye målingene spriker", { s: 17.5, a: "start", v: 500 }) + TX(16, 124, "s/√n: hvor sikker", { s: 18, a: "start" }) + TX(16, 148, "middelverdien er", { s: 18, a: "start" }) },
  { t: "Del i komponenter", f: "#e7eff7", u: pil(40, 148, 170, 148, BLA, 4) + pil(40, 148, 40, 58, GRONN, 4) + pil(40, 148, 168, 60, ORANSJE, 4.4) + TX(186, 86, "v cos α", { s: 19, a: "start", f: BLA }) + TX(186, 116, "v sin α", { s: 19, a: "start", f: GRONN }) },
  { t: "Kast", f: "#fbf0d8", u: strek("M20 150H292", S, 2.2) + strek("M" + pkt(x => 4 * 78 * x * (1 - x), 0, 1).map(([a, b]) => `${rd(26 + a * 160)} ${rd(150 - b)}`).join("L"), BLA, 3.4) + pil(106, 72, 106, 114, ROD, 3.6) + TX(196, 88, "a = g,\nalltid ned", { s: 18, a: "start", f: ROD }) },
  { t: "Steg for steg", f: "#fbf0d8", u: TX(16, 68, "krefter → akselerasjon", { s: 18, a: "start", v: 500 }) + TX(16, 100, "→ ny fart → ny posisjon", { s: 18, a: "start", v: 500 }) + TX(16, 134, "halver steget og sjekk", { s: 18, a: "start" }) }
], "Fire ruter: middelverdi og standardavvik, komponenter av en vektor, et kast med akselerasjonen g rett ned, og stegene i en numerisk metode");
const V = { r, S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, kode, rute4, samfig, rakettF, satF, folkF, kloden, kryssF, prikkF, buePil, vinkelF, logg, forside };
const ORD = {
  "akselerator": "maskin som gir ladde partikler høy energi med elektriske felt",
  "antipartikkel": "partikkel med samme masse og motsatt ladning. Positronet er antipartikkelen til elektronet",
  "banefart": "lengden av fartsvektoren",
  "baryontall": "tall som er 1 for protoner og nøytroner og −1 for antipartiklene deres. Summen er bevart",
  "boson": "i Standardmodellen: partiklene som formidler kreftene, og Higgs-bosonet",
  "bølgefunksjon": "det som beskriver et kvanteobjekt. Kvadratet av den gir sannsynligheten for å finne objektet et sted",
  "Coulombs lov": "kraften mellom to ladninger er proporsjonal med ladningene og avtar med kvadratet av avstanden",
  "de Broglies bølgelengde": "bølgelengden $\\lambda = \\frac{h}{p}$ som hører til en partikkel med bevegelsesmengde $p$",
  "detektor": "apparat som registrerer partikler eller stråling",
  "dossering": "at veien heller innover i en sving",
  "effektivverdi": "likespenningen som gir like stor effekt som en vekselspenning. For en sinuskurve er den toppverdien delt på $\\sqrt{2}$",
  "egenlengde": "lengden av noe, målt av en som er i ro i forhold til det",
  "egentid": "tida mellom to hendelser, målt med en klokke som er til stede ved begge",
  "eksentrisitet": "tall som sier hvor avlang en ellipse er. 0 er en sirkel",
  "ekvivalensprinsippet": "at du ikke kan skille gravitasjon fra akselerasjon med målinger i et lite, lukket rom",
  "elektrisk felt": "kraft per ladning i et punkt. Måles i N/C eller V/m",
  "elektromotorisk spenning": "spenningen en kilde eller en induksjon lager. Forkortes ems",
  "elektronvolt": "energien et elektron får når det går gjennom 1 volt. $1{,}60 \\cdot 10^{-19}$ J",
  "energinivå": "en av de bestemte energiene et elektron kan ha i et atom",
  "Euler–Cromer": "regning i små steg der den nye farten brukes til å finne den nye posisjonen",
  "Eulers metode": "regning i små steg der den gamle farten brukes til å finne den nye posisjonen",
  "Faradays lov": "indusert spenning er endringen i fluks per tid, ganger antall vindinger",
  "feltlinje": "linje som viser retningen til et felt i hvert punkt. Tette linjer betyr sterkt felt",
  "fluks": "hvor mye magnetfelt som går gjennom en flate. Måles i weber (Wb)",
  "fotoelektrisk effekt": "at lys slår elektroner løs fra et metall",
  "foton": "den minste mengden lys av en bestemt frekvens. Har energien $hf$",
  "fritt fall": "bevegelse der bare gravitasjonen virker",
  "geostasjonær bane": "sirkelbane over ekvator der satellitten bruker ett døgn og står stille over samme sted",
  "gravitasjonsbølge": "krusning i romtida som brer seg med lysfarten",
  "gravitasjonsfelt": "kraft per masse i et punkt. Måles i N/kg, som er det samme som m/s²",
  "gravitasjonskonstanten": "$G = 6{,}67 \\cdot 10^{-11}$ N·m²/kg²",
  "grensefrekvens": "den laveste frekvensen lys kan ha og fortsatt slå elektroner løs fra et metall",
  "grunntilstand": "tilstanden med lavest mulig energi",
  "Hall-sensor": "måler magnetfelt ved hjelp av spenningen som oppstår på tvers av en leder med strøm",
  "hastighetsfilter": "elektrisk og magnetisk felt på tvers av hverandre, der bare partikler med farten $\\frac{E}{B}$ går rett fram",
  "homogent felt": "felt med samme styrke og retning overalt",
  "hvileenergi": "energien $mc^2$ som noe har bare ved å ha masse",
  "indusert spenning": "spenning som oppstår når den magnetiske fluksen endrer seg",
  "interferens": "at bølger forsterker eller svekker hverandre der de møtes",
  "Keplers lover": "tre lover for planetbaner: ellipser, like arealer på like tider, og $T^2$ proporsjonal med $a^3$",
  "kvantebit": "kvanteobjekt med to mulige tilstander, brukt til å regne med",
  "kvantisert": "som bare kan ha bestemte verdier",
  "kvark": "elementærpartikkel som protoner og nøytroner er laget av",
  "lengdekontraksjon": "at noe som er i fart, måles kortere i fartsretningen",
  "Lenz' lov": "indusert strøm går slik at den motvirker endringen som lager den",
  "lepton": "gruppe elementærpartikler. Elektronet, myonet og nøytrinoene er leptoner",
  "leptontall": "tall som er 1 for elektroner, myoner og nøytrinoer og −1 for antipartiklene deres. Summen er bevart",
  "Lorentz-faktoren": "tallet $\\gamma$ som sier hvor mye tida strekkes og lengder krympes ved en fart",
  "løsrivningsarbeid": "den minste energien som må til for å få et elektron ut av et metall",
  "magnetisk flukstetthet": "styrken til et magnetfelt. Måles i tesla (T)",
  "massespektrometer": "apparat som skiller partikler etter masse ved hjelp av banen i et magnetfelt",
  "middelverdi": "summen av målingene delt på antallet",
  "myon": "elementærpartikkel som ligner elektronet, men er 207 ganger så tung og lever i 2,2 mikrosekunder",
  "nordlysovalen": "beltet rundt den magnetiske polen der nordlyset er vanligst",
  "normal": "linje som står vinkelrett på en flate",
  "nøytrino": "nesten masseløs partikkel uten ladning som sjelden reagerer med noe",
  "Paulis utelukkelsesprinsipp": "at to elektroner ikke kan være i nøyaktig samme tilstand",
  "Plancks konstant": "$h = 6{,}63 \\cdot 10^{-34}$ J·s. Knytter energien til et foton til frekvensen",
  "potensial": "potensiell energi per ladning (elektrisk) eller per masse (gravitasjon)",
  "referansesystem": "det du måler posisjon, tid og fart i forhold til",
  "relativ usikkerhet": "usikkerheten delt på måleverdien, ofte i prosent",
  "romtid": "de tre retningene i rommet og tida, sett som én helhet",
  "sammenfiltring": "at to eller flere kvanteobjekter må beskrives sammen, også når de er langt fra hverandre",
  "samtidighet": "at to hendelser skjer på samme tid. Avhenger av referansesystemet når de skjer på ulike steder",
  "sentralfelt": "felt der kraften alltid peker mot eller bort fra ett punkt",
  "sentripetalakselerasjon": "akselerasjonen inn mot sentrum når noe går i sirkel, $\\frac{v^2}{r}$",
  "skalar": "størrelse som bare er et tall med enhet, uten retning",
  "solvind": "strøm av ladde partikler fra sola",
  "sort hull": "område der romtida er så krum at ikke engang lys slipper ut",
  "standardavvik": "mål på hvor mye målinger spriker rundt middelverdien",
  "Standardmodellen": "teorien for elementærpartiklene og kreftene mellom dem, unntatt gravitasjonen",
  "stoppspenning": "spenningen som så vidt stanser de raskeste elektronene i fotoelektrisk effekt",
  "superposisjon": "at et kvanteobjekt er i en kombinasjon av flere tilstander på en gang",
  "syklotron": "akselerator der partiklene går i en spiral i et magnetfelt og får energi to ganger per runde",
  "systematisk feil": "feil som går samme vei hver gang du måler",
  "tidsutvidelse": "at en klokke i fart går langsommere, målt av en som ser den fare forbi",
  "tilfeldig feil": "feil som går like ofte i begge retninger",
  "total energi": "summen av kinetisk og potensiell energi. I relativitetsteorien: hvileenergi og kinetisk energi til sammen",
  "transformator": "to spoler rundt samme jernkjerne som endrer vekselspenning",
  "tunnelering": "at et kvanteobjekt kan komme gjennom en vegg det ikke har energi til å komme over",
  "unnslipningsfart": "farten som så vidt er nok til å komme uendelig langt bort uten mer motor",
  "uskarphetsrelasjonen": "at posisjon og bevegelsesmengde ikke kan være skarpt bestemt samtidig",
  "vektor": "størrelse med både lengde og retning",
  "virvelstrøm": "indusert strøm som går i ringer inne i et stykke metall"
};
bok("fysikk-2", {
  navn: "Fysikk 2", under: "Hva holder den oppe?", fag: ["fysikk"], trinn: 13, sett: ["fysikk-2"], tegn: ["fysikk", "bolger", "rom"], v: V, forside,
  om: "Søndag 30. mars 2025 lettet en rakett fra Andøya. Den skulle til bane rundt jorda, men etter tretti sekunder lå den i havet. I september 2026 lettet en ny av samme slag. Den kom fram, og en liten terning bygd av studenter går fortsatt rundt jorda, femten ganger i døgnet.\n\nHva holder den oppe?\n\nBoka bruker Andøya til å lære deg fysikken på VG3: kast og baner, gravitasjon, elektriske og magnetiske felt, induksjon, relativitet og kvantefysikk. Raketter har gått opp herfra siden 1962 for å finne ut hva nordlyset er. Underveis skifter spørsmålet mening flere ganger. Svaret kommer på de siste sidene.",
  bruk: r`Boka har ti kapitler. De ni første følger læreplanen i Fysikk 2. Hver del begynner med forklaringer og eksempler og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Kapitlene ender med «Test deg selv», der du selv må finne ut hva oppgavene handler om. Det siste kapitlet har et helt øvingssett til skriftlig eksamen, et eksempel på muntlig-praktisk eksamen og løsninger på begge. Fasiten står bakerst, sammen med en ordliste.

Du trenger kalkulator, linjal og gradskive, og et sted der du kan tegne grafer og kjøre Python. Boka bygger på Fysikk 1 og bruker de samme symbolene. Bruk $g = 9,81\text{ m/s}^2$ når ikke noe annet står. Forsøkene er merket med om de kan gjøres hjemme eller hører til på skolen med lærer. Les alltid avsnittet om risiko først.

**Hva som er ekte:** Andøya, rakettene, satellittene, nordlyset, kraftnettet og tallene om dem. De er hentet fra blant andre den europeiske romorganisasjonen ESA, Andøya Space, Universitetet i Oslo, Statistisk sentralbyrå og offentlige banedata. Tall som endrer seg, har årstall, og boka skiller mellom det som er skjedd, og det som var planlagt da den ble skrevet i desember 2026.

**Hva som er laget for boka:** Måleseriene i forsøkene. De er regnet ut med riktig fysikk og litt tilfeldig feil, slik ekte målinger er. Det står hver gang.

Spørsmålet på forsiden blir ikke besvart med en gang. Etter hvert kapittel står det hva vi vet så langt. Prøv å svare selv før du leser det.`,
  ord: ORD
},
() => [

/* ==================== 1 MÅLINGER OG BEVEGELSE ==================== */
{ navn: "Målinger og bevegelse", f: aapning(),
  laer: ["regne ut middelverdi, standardavvik og usikkerheten i en sammensatt størrelse", "bruke usikkerheten til å avgjøre om et resultat er gyldig, og forbedre et forsøk", "dele vektorer i komponenter og regne på bevegelse og støt i to dimensjoner", "regne ut tid, høyde, rekkevidde og fart i kast", "bruke Python til å regne på kast med luftmotstand, og sjekke om svaret er til å stole på"],
  inn: [
    `Andøya ligger ytterst i Vesterålen, på 69 grader nord. Mot vest er det bare hav. Lørdag 18. august 1962, klokka ni minutter over sju om morgenen, ble den første raketten skutt opp herfra. Den het Ferdinand 1, etter oksen i barneboka som helst ville lukte på blomster. Den nådde 101,5 kilometer. Den skulle finne ut hva som skjer med radiobølger når det er nordlys, og så falt den i havet, slik den skulle.

Siden har over tusen forskningsraketter gjort det samme. Alle har falt ned igjen.`,
    `### To oppskytinger

Søndag 30. mars 2025 sto det en annen slags rakett på øya. Den het Spectrum, var 28 meter høy og laget av det tyske selskapet Isar Aerospace. Den skulle ikke falle ned igjen. Den skulle bli den første raketten som gikk i bane fra det europeiske fastlandet utenom Russland. Klokka halv ett lettet den. Etter omtrent 30 sekunder lå den i havet. Ingen ble skadet. En ventil hadde åpnet seg da den ikke skulle, og raketten mistet styringen.

Lørdag 5. september 2026, klokka 22.12, sto en ny av samme slag klar. Den lettet, ble borte i mørket og kom ikke ned. Om bord var det fem små satellitter. En av dem heter FramSat-1, er en terning på ti centimeter og er bygd av studenter i organisasjonen Orbit NTNU i Trondheim. Da denne boka ble skrevet, i desember 2026, hadde den gått 1657 ganger rundt jorda. Den bruker 96 minutter på en runde og holder seg mellom 520 og 610 kilometer over bakken.

Samme strand, samme rakettype, samme tyngdekraft. Den ene falt ned etter et halvt minutt. Den andre har ikke falt ned ennå. **Hva holder den oppe?**`,
    { tab: [["Et vanlig svar", "Et spørsmål tilbake"], ["Motoren", "Den ble slått av for lengst. Hva så?"], ["Det er ingen tyngdekraft der oppe", "Hvorfor går den da i ring og ikke rett fram?"], ["Den er utenfor atmosfæren", "Ferdinand 1 var også det. Den kom ned."], ["Farten", "Hvordan kan fart *sidelengs* holde noe *oppe*?"]], t: "Fire svar mange gir. Ingen av dem er godt nok, men ett er på sporet." },
    `Spørsmålet er enkelt nok til at alle har en mening om det. Å svare ordentlig tar et helt skoleår: bevegelse i to dimensjoner, gravitasjon, elektriske og magnetiske felt, relativitet og til slutt kvantefysikk. Ett sted på veien kommer spørsmålet til å snu seg på hodet. Vi begynner med det du trenger for å regne på de første tretti sekundene, og det aller første er å vite hvor mye et tall er verdt.`
  ],
  del: [
  { navn: "Usikkerhet og gyldighet", ferd: ["fy2-usikkerhet"], km: "KM5117", antall: [1, 1, 1, 1, 1], inn: [
    r`Hvor høyt oppe er nordlyset? På 1800-tallet spente svarene fra «rett over fjelltoppene» til mange hundre kilometer. I 1910 reiste matematikeren Carl Størmer til Bossekop i Alta med kameraer og telefon. To fotografer sto noen kilometer fra hverandre, avtalte tidspunktet over telefonen og tok bilde av det samme nordlyset samtidig. Mot stjernene så det ut til å stå litt forskjellige steder på de to bildene, og forskjellen ga høyden. Trekanter hadde Størmer greie på.

Senere fulgte tusenvis av målinger. Ingen av dem ga nøyaktig samme svar som den forrige. Likevel visste Størmer til slutt at den nederste kanten som regel ligger omtrent 100 kilometer oppe. Hvordan kan man vite noe sikkert av tall som spriker?

### Middelverdi og standardavvik

Her er åtte høyder for underkanten av nordlyset, i kilometer. De er laget for boka, men ligner på ekte målinger:

$$104 \quad 98 \quad 107 \quad 101 \quad 110 \quad 96 \quad 105 \quad 103$$

Det beste anslaget er **middelverdien**, summen delt på antallet: $\overline{x} = 103$ km. I Fysikk 1 brukte du halve avstanden fra minste til største måling som usikkerhet, her 7 km. Det er raskt, men grovt. Det bruker bare to av tallene, og det blir *større* jo flere ganger du måler, for før eller siden kommer en måling som er helt på jordet.

**Standardavviket** $s$ bruker alle tallene. For hver måling finner vi avviket fra middelverdien, kvadrerer det, og tar «gjennomsnittet» av kvadratene. Så tar vi roten:

$$s = \sqrt{\frac{(x_1 - \overline{x})^2 + (x_2 - \overline{x})^2 + \dots + (x_n - \overline{x})^2}{n - 1}}$$

Vi kvadrerer for at avvik over og under ikke skal oppheve hverandre. Vi deler på $n - 1$ og ikke $n$ fordi middelverdien er laget av de samme tallene og derfor ligger litt for nær dem. Kalkulatoren gjør jobben: Se etter $s_x$ eller $\sigma_{n-1}$.

Standardavviket sier hvor mye *én* måling pleier å bomme. Er feilene tilfeldige, ligger omtrent to av tre målinger innenfor ett standardavvik fra middelverdien, og 95 av 100 innenfor to.

### Standardavviket i middelverdien

Det vi egentlig vil vite, er noe annet: Hvor sikker er *middelverdien*? Den er sikrere enn hver måling, for feil i den ene retningen veies opp av feil i den andre. Regnestykket sier at usikkerheten i middelverdien er

$$\Delta x = \frac{s}{\sqrt{n}}$$

Fire ganger så mange målinger gir halvparten så stor usikkerhet. Det er godt nytt og dårlig nytt på en gang. Å måle flere ganger hjelper alltid mot tilfeldige feil, men det koster mer og mer.`,
    { eks: r`Regn ut middelverdien, standardavviket og standardavviket i middelverdien for de åtte høydene. Hvordan skrives resultatet?`, navn: "Åtte høyder", los: [
      r`**Middelverdien:** Summen er 824 km. $\overline{x} = \frac{824\text{ km}}{8} = 103\text{ km}$.`,
      r`**Avvikene** i km: $1, -5, 4, -2, 7, -7, 2, 0$. Kvadratene er $1, 25, 16, 4, 49, 49, 4, 0$, og summen er 148.`,
      r`**Standardavviket:** $s = \sqrt{\frac{148}{7}}\text{ km} = 4,6\text{ km}$.`,
      { t: r`**I middelverdien:** $\Delta x = \frac{4,6\text{ km}}{\sqrt{8}} = 1,6\text{ km}$. Med ett gjeldende siffer i usikkerheten: $(103 \pm 2)$ km.`, f: nlLinje() },
      r`**Rimelig?** Fem av de åtte målingene ligger innenfor ett standardavvik (98,4 til 107,6). Det er omtrent to av tre. Middelverdien er kjent mye bedre enn noen av målingene hver for seg.`] },
    r`### To slags feil

Alt dette gjelder **tilfeldige feil**, de som går like ofte i begge retninger. **Systematiske feil** går samme vei hver gang: en vekt som ikke er nullstilt, en klokke som startes for sent, et målebånd som har strukket seg. De blir ikke mindre av at du måler flere ganger. Du får bare det gale svaret med flere desimaler.`,
    { f: skiver(), t: "Sentrum er den sanne verdien. Den første skytteren er *presis*, men ikke *nøyaktig*. Middelverdien hjelper den andre, ikke den første." },
    r`### Usikkerhet i det du regner ut

Sjelden måler du det du vil vite. Du måler en lengde og en tid og regner ut en fart. Da følger usikkerheten med.

**Absolutt usikkerhet** $\Delta x$ har samme enhet som målingen. **Relativ usikkerhet** er $\frac{\Delta x}{x}$ og skrives gjerne i prosent. Er en side i et rektangel 2 % for lang og den andre 3 % for lang, blir arealet $1,02 \cdot 1,03 \approx 1,05$ ganger for stort. De relative usikkerhetene legges sammen. En potens er gange flere ganger, så $r^3$ får tre ganger den relative usikkerheten i $r$.`,
    { regel: r`- **Pluss og minus:** legg sammen de *absolutte* usikkerhetene.
- **Gange og dele:** legg sammen de *relative* usikkerhetene.
- **Potens** $x^n$: gang den relative usikkerheten med $n$. For $\sqrt{x}$ ganger du med $\frac{1}{2}$.
- Tall uten måling bak seg ($4$, $\pi$) har ingen usikkerhet.
- Rund usikkerheten til ett gjeldende siffer, og resultatet til samme desimal.`, navn: "Regneregler for usikkerhet" },
    r`Reglene gir det verste tilfellet, der alle feilene drar samme vei. Det er trygt, men strengt. På universitetet lærer du å kombinere uavhengige feil med Pytagoras, og da blir usikkerheten litt mindre.`,
    { eks: r`Ei kule går i sirkel med radius $r = (0,80 \pm 0,01)$ m og omløpstid $T = (1,25 \pm 0,03)$ s. Akselerasjonen er $a = \frac{4\pi^2 r}{T^2}$ (formelen kommer i kapittel 2). Finn $a$ med usikkerhet. Hvilken måling lønner det seg å forbedre?`, navn: "Tida teller dobbelt", los: [
      r`**Verdien:** $a = \frac{4\pi^2 \cdot 0,80}{1,25^2}\text{ m/s}^2 = 20,2\text{ m/s}^2$.`,
      r`**Relative usikkerheter:** $\frac{0,01}{0,80} = 1,25\,\%$ for $r$ og $\frac{0,03}{1,25} = 2,4\,\%$ for $T$.`,
      r`**Samlet:** $T$ står i andre potens, så $1,25\,\% + 2 \cdot 2,4\,\% = 6,05\,\%$.`,
      r`**Absolutt:** $\Delta a = 0,0605 \cdot 20,2\text{ m/s}^2 = 1,2\text{ m/s}^2$. Svaret er $a = (20 \pm 1)\text{ m/s}^2$.`,
      r`**Hva lønner seg?** Tida står for 4,8 av de 6,05 prosentene. Mål ti runder i stedet for én, så blir usikkerheten i $T$ ti ganger mindre. Å måle radien bedre hjelper nesten ikke.`] },
    r`### Er resultatet gyldig?

Et resultat med usikkerhet kan sammenlignes med noe. Ligger tabellverdien innenfor intervallet ditt, stemmer målingen med den. Ligger den litt utenfor, kan det være tilfeldig. Er avstanden mer enn to eller tre ganger usikkerheten, må du se etter en systematisk feil, eller etter noe modellen din har glemt.

**Gyldighet** er mer enn at tallet treffer. Du må også ha målt det du trodde du målte, under de forholdene modellen gjelder for. En svært presis måling av falltida til en ballong sier lite om tyngdeakselerasjonen.`,
    { feil: r`Mange tror at «usikkerhet» betyr at den som målte, har gjort en dårlig jobb, og at 9,8 uten noe bak er et sikrere svar enn $9,8 \pm 0,3$.`, rett: r`Alle målinger har usikkerhet. Den som oppgir den, forteller hva tallet kan brukes til. Et tall uten usikkerhet er ikke sikrere. Det er bare tausere.` },
    { tenk: r`En gruppe måler tyngdeakselerasjonen til $(9,3 \pm 0,2)\text{ m/s}^2$ og skriver at «usikkerheten er nok litt større enn vi trodde». Hva er en bedre forklaring?`, svar: r`Avviket fra 9,81 er 0,5, altså over to ganger usikkerheten. Da er det mer sannsynlig at det finnes en *systematisk* feil, for eksempel luftmotstand eller en klokke som stoppes for sent. Den finner de ved å lete i oppsettet, ikke ved å gjøre usikkerheten større etterpå.` }
  ], oppg: [
    { grad: 2, sp: r`Fem målinger av tida for ti svingninger ga 12,1 s, 12,4 s, 12,0 s, 12,3 s og 12,2 s. Finn middelverdien, standardavviket og standardavviket i middelverdien.`, svar: r`$\overline{x} = 12,2$ s, $s = 0,16$ s og $\frac{0,158}{\sqrt{5}} = 0,07$ s. Tida for ti svingninger er $(12,20 \pm 0,07)$ s, og for én $(1,220 \pm 0,007)$ s.` },
    { grad: 3, sp: r`Ei metallkule har diameteren $(24,0 \pm 0,1)$ mm og massen $(56,0 \pm 0,2)$ g. Finn massetettheten med usikkerhet. Kan kula være av jern ($7,87\text{ g/cm}^3$)?`, svar: r`$V = \frac{\pi d^3}{6} = 7,24\text{ cm}^3$ og $\rho = 7,74\text{ g/cm}^3$.
Relativt: $3 \cdot 0,42\,\% + 0,36\,\% = 1,6\,\%$, altså $0,12\text{ g/cm}^3$.
$\rho = (7,7 \pm 0,1)\text{ g/cm}^3$. Jern ligger like utenfor, men avviket er bare litt større enn usikkerheten. Kula kan være av jern eller stål.` },
    { grad: 4, sp: r`To grupper har målt $g$. Den ene fikk $(9,6 \pm 0,3)\text{ m/s}^2$, den andre $(9,74 \pm 0,02)\text{ m/s}^2$. Hvilket resultat er mest presist? Hvilket stemmer med tabellverdien 9,82? Hvilken gruppe bør lete etter feil i oppsettet?`, svar: r`Den andre er mest presis (usikkerheten er femten ganger mindre). Den første stemmer: 9,82 ligger mellom 9,3 og 9,9. Den andre stemmer ikke: avviket er 0,08, fire ganger usikkerheten. Det er den *presise* gruppa som har oppdaget noe, nemlig en systematisk feil. Den første kan ha den samme feilen uten å kunne se den.` },
    { grad: 5, sp: r`Du har ti målinger med standardavviket 0,040 s og vil ha usikkerheten i middelverdien ned til 0,004 s. Hvor mange målinger trenger du? Klokka er av en type som starter 0,02 s for sent. Drøft om det er verdt å gjøre alle målingene.`, svar: r`$\frac{0,040}{\sqrt{n}} = 0,004$ gir $\sqrt{n} = 10$, altså 100 målinger.
Det er ikke verdt det: Den systematiske feilen på 0,02 s er fem ganger større enn usikkerheten du får, og den blir ikke mindre. Først må klokka byttes eller feilen måles og trekkes fra. Flere målinger lønner seg bare til den tilfeldige usikkerheten er omtrent like stor som den systematiske.` }
  ] },
  { navn: "Et forsøk i to runder", km: "KM5117 KM5120", inn: [
    r`Det første forsøket man gjør, er sjelden det beste. Forskere planlegger, måler, ser hva som gikk galt, og gjør det om igjen. Her følger vi ett forsøk gjennom to runder. Målet er tyngdeakselerasjonen, og den kjenner vi fra før. I Norge ligger den mellom 9,82 og 9,83 m/s² ved havnivå, litt mer enn 9,81, som er en vanlig verdi i oppgaver. Det er nettopp derfor forsøket er lærerikt: Vi kan se når metoden bommer. Tallene er laget for boka.`,
    { f: fallOppsett(), t: "De to oppsettene. I runde 2 er mobilen like langt fra ballongen som fra gulvet." },
    { gjor: r`**Hypotese:** Ei tung kule faller med konstant akselerasjon $g$, så $h = \frac{1}{2}gt^2$ og $g = \frac{2h}{t^2}$.

**Utstyr:** stålkule, målebånd, mobil med stoppeklokke, noe mykt å lande på.

**Slik:** Én person slipper kula fra $h = (2,00 \pm 0,01)$ m, og en annen tar tida. Ti forsøk.

**Risiko:** Ei stålkule på tåa gjør vondt. Hold føttene unna, og stå støtt.

**Resultat** (s): 0,60 · 0,57 · 0,58 · 0,50 · 0,65 · 0,63 · 0,58 · 0,62 · 0,60 · 0,57`, navn: "Runde 1: stoppeklokke (hjemme eller på skolen)" },
    { eks: r`Finn $g$ med usikkerhet fra målingene i runde 1, først med halve spredningen og så med standardavviket i middelverdien. Hva forteller de to svarene?`, navn: "Runde 1: noe er galt", los: [
      r`**Middelverdien:** $\overline{t} = 0,590$ s, så $g = \frac{2 \cdot 2,00}{0,590^2}\text{ m/s}^2 = 11,5\text{ m/s}^2$.`,
      r`**Halve spredningen:** $\frac{0,65 - 0,50}{2}\text{ s} = 0,075\text{ s}$, altså 13 %. Usikkerheten i $g$ blir $0,5\,\% + 2 \cdot 13\,\% = 26\,\%$, og $g = (11 \pm 3)\text{ m/s}^2$. Det stemmer med 9,82, men det stemmer med nesten alt.`,
      r`**Standardavviket:** $s = 0,041$ s, og i middelverdien $\frac{0,041}{\sqrt{10}}\text{ s} = 0,013\text{ s}$, altså 2,2 %. Usikkerheten i $g$ blir $0,5\,\% + 2 \cdot 2,2\,\% = 4,9\,\%$, og $g = (11,5 \pm 0,6)\text{ m/s}^2$.`,
      r`**Tolkning:** Avviket fra 9,82 er 1,7, nesten tre ganger usikkerheten. Det er for mye til å være tilfeldig. Fra 2,00 m skal fallet ta 0,638 s. Tidene er altså i snitt 0,05 s *for korte*.`,
      r`**Hvorfor for korte?** Klokka startes først når du *ser* at kula har sluppet, og da har det gått litt tid. Når den lander, kan du forberede deg, så klokka stoppes nesten i riktig øyeblikk. Reaksjonstida trekker fra i starten, men legger ikke like mye til på slutten.`] },
    r`Legg merke til hva som skjedde. Den grove usikkerheten skjulte feilen, og den bedre avslørte den. Et lite tall bak ± er ikke bare pynt. Det er det som gjør at du kan oppdage noe.

### Hva må endres?

Å slippe kula hundre ganger til ville ikke hjulpet. Vi må finne kilden til hver feil og velge et tiltak som treffer den:`,
    { tab: [["Svakhet i runde 1", "Tiltak i runde 2"], ["Reaksjonstida, systematisk", "Lyden starter og stopper klokka"], ["Lyden bruker tid på veien", "Mobilen står midt mellom, så forsinkelsen er lik og faller bort"], ["Bare én høyde", "Fem høyder og rett linje"], ["En fast feil i tida ville ikke synes", "Den viser seg: Linja går da ikke gjennom origo"]], t: "Videreutvikling er å koble hvert tiltak til en bestemt svakhet." },
    { gjor: r`**Utstyr:** stålkule i kort tråd under en liten ballong, nål på en pinne, målebånd, mobil med lydopptaker, og et program som viser lydbølgen (det finnes gratis).

**Slik:** Heng ballongen så kula er i høyden $h$. Ta opp lyd, og stikk hull. Smellet er starten, og dunket i gulvet er slutten. Les av tida mellom dem i lydbølgen. Fem høyder, tre ganger hver.

**Risiko:** Bruk vernebriller når ballongen sprekker, og advar dem som ikke liker smell. Hold avstand til den som står på stol.

**Feilkilder:** Kula får kanskje et lite rykk når ballongen sprekker. Høyden måles fra *undersiden* av kula.`, navn: "Runde 2: lydopptak (på skolen med lærer)" },
    { tab: [["$h$ (m)", "$t$ (s), tre ganger", "$\\overline{t}$ (s)", "$\\overline{t}^2$ (s²)"], ["0,50", "0,320 · 0,317 · 0,318", "0,3183", "0,1013"], ["1,00", "0,443 · 0,458 · 0,455", "0,4520", "0,2043"], ["1,50", "0,552 · 0,555 · 0,554", "0,5537", "0,3065"], ["2,00", "0,636 · 0,642 · 0,637", "0,6383", "0,4075"], ["2,50", "0,712 · 0,711 · 0,715", "0,7127", "0,5079"]], t: "Målingene i runde 2. Tallene er laget for boka." },
    r`Formelen $h = \frac{1}{2}g \cdot t^2$ er en rett linje gjennom origo når vi tegner $h$ mot $t^2$. Stigningstallet er $\frac{1}{2}g$.`,
    { f: fallGraf(), t: "Alle femten målingene bidrar til ett tall: stigningstallet." },
    r`Linja kan tegnes med linjal, men et program finner den beste, og det kan samtidig fortelle hvor sikkert stigningstallet er. Kravet er at summen av kvadratene av avvikene fra linja skal være så liten som mulig. Slik ser det ut i Python:`,
    { f: kode(`import numpy as np

h = np.array([0.50, 1.00, 1.50, 2.00, 2.50])
t = np.array([0.3183, 0.4520, 0.5537, 0.6383, 0.7127])

linje, cov = np.polyfit(t**2, h, 1, cov=True)
a, b = linje
da, db = np.sqrt(np.diag(cov))
print(f"stigningstall: {a:.3f} +- {da:.3f}")
print(f"skjæring med h-aksen: {b:.3f} +- {db:.3f}")
print(f"g = {2*a:.2f} +- {2*da:.2f}")`, `stigningstall: 4.919 +- 0.015
skjæring med h-aksen: -0.003 +- 0.005
g = 9.84 +- 0.03`) },
    r`Resultatet er $g = (9,84 \pm 0,03)\text{ m/s}^2$. Verdien 9,82 ligger innenfor. Skjæringspunktet er mindre enn usikkerheten sin, så linja går gjennom origo så vidt vi kan se. Det finnes altså ikke noe tegn til en fast feil i tidene.

Usikkerheten gikk fra 0,6 til 0,03, tjue ganger bedre. Men det viktigste er ikke at den ble mindre. Det viktigste er at den systematiske feilen ble borte, og at vi har et *bevis* for at den er borte.`,
    { les: "Middels konklusjon", tekst: "Vi fikk 9,84 i runde 2, og det er nesten riktig. Runde 1 ble ikke så bra fordi vi var unøyaktige. Feilkilder kan være luftmotstand, reaksjonstid og at vi målte feil. Man kunne gjort flere målinger." },
    { les: "God konklusjon", tekst: r`Runde 1 ga $(11,5 \pm 0,6)\text{ m/s}^2$, nesten tre usikkerheter fra tabellverdien. Tidene var i snitt 0,05 s for korte, og det passer med reaksjonstida når klokka startes. I runde 2 fjernet vi den feilen ved å la lyden styre klokka, og vi varierte høyden for å kunne oppdage en fast tidsfeil. Skjæringspunktet $(-0,003 \pm 0,005)$ m viser at den er borte. Resultatet er $(9,84 \pm 0,03)\text{ m/s}^2$, som stemmer med 9,82. Luftmotstanden på ei stålkule er på det meste rundt én prosent av tyngden ved disse fartene. Den endrer $g$ med omtrent to promille, mindre enn usikkerheten. Det neste som bør forbedres, er målingen av høyden.` },
    r`Forskjellen er ikke lengden. Det gode svaret sier *hvilken* feil, *hvor stor* den er, *hvilken vei* den virker, og *hvordan vi vet* at tiltaket hjalp. «Flere målinger» er bare riktig svar når problemet er tilfeldige feil.`
  ], oppg: [
    { grad: 2, sp: r`Hvilke av disse feilene kan du gjøre mindre ved å måle flere ganger? Ujevn reaksjonstid, målebånd som starter på 1 cm, avrunding på et display, ei fjær som er blitt slapp.`, svar: "Ujevn reaksjonstid blir mindre, og avrundingen kan også bli det hvis målingene varierer nok. Målebåndet og fjæra gir systematiske feil, og de står igjen." },
    { grad: 3, sp: r`Bruk bare raden for $h = 2,00$ m i runde 2. Finn $g$ med usikkerhet når $h$ har usikkerheten 0,01 m og tida 0,002 s. Er resultatet like godt som det fra den rette linja?`, svar: r`$g = \frac{4,00}{0,6383^2} = 9,82\text{ m/s}^2$. Relativt: $0,5\,\% + 2 \cdot 0,31\,\% = 1,1\,\%$, altså $\pm 0,1$.
Verdien er god, men usikkerheten er over tre ganger så stor som fra linja. Og en fast feil i tida ville ikke blitt oppdaget.` },
    { grad: 4, sp: r`En gruppe glemmer å sette mobilen i midten og legger den på gulvet. Lydfarten er 340 m/s. Blir tidene for korte eller for lange? Hvor mye utgjør det i $g$ når $h = 2,00$ m?`, svar: r`Smellet fra ballongen bruker $\frac{2,00}{340} = 0,0059$ s på veien ned, mens dunket høres med en gang. Klokka starter for sent, så tidene blir for korte: 0,632 s i stedet for 0,638 s.
Det er 0,9 %, og $g$ blir 1,9 % for stor, omtrent 10,0 m/s². Det er en systematisk feil som er mye større enn usikkerheten i runde 2.` },
    { grad: 5, sp: r`Planlegg en runde 3. Velg den største gjenværende feilkilden, foreslå et tiltak, og forklar hvordan du skal se av målingene at det virket.`, svar: r`Flere svar er mulige. Et eksempel: Høyden er målt på 0,5 cm nær, og ved 0,50 m er det 1 %. Tiltak: Mål høyden med en stiv målestav og et vater, og bruk større høyder (3 til 6 m i et trapperom), så både høyde og tid får mindre relativ usikkerhet. Tegn på at det virket: Punktene ligger nærmere linja, og usikkerheten i stigningstallet synker. Samtidig må du sjekke at luftmotstanden fortsatt er liten, for eksempel ved å slippe to like store kuler med ulik masse. Et godt svar har ett tydelig tiltak, begrunner det med tall og sier hva som ville vist at det *ikke* virket.` }
  ] },
  { navn: "Vektorer i to dimensjoner", ferd: ["fy2-vektorer"], km: "KM5119 KM5124", antall: [1, 1, 1, 1, 1], inn: [
    r`I Fysikk 1 gikk nesten alt langs en rett linje, og retningen kunne skrives med pluss eller minus. Nå skal ting bevege seg bortover og oppover på en gang. Da trenger vi **vektorer**: størrelser som har både lengde og retning. Fart, akselerasjon, kraft, felt og bevegelsesmengde er vektorer. Tid, masse, energi og ladning er **skalarer**, bare tall.

Vi skriver $\vec{v}$ når vi mener vektoren og $v$ når vi mener lengden av den. Lengden av fartsvektoren kalles **banefart**.

### Komponenter

Hver vektor kan deles i to **komponenter**, én langs x-aksen og én langs y-aksen. De tre pilene lager en rettvinklet trekant, og resten er trigonometri:`,
    { f: komponenter(), t: r`Cosinus hører til komponenten som ligger *inntil* vinkelen. Er vinkelen målt fra loddrett, bytter sinus og cosinus plass.` },
    r`Den andre veien, fra komponenter til vektor, bruker vi Pytagoras for lengden og tangens for vinkelen:

$$v = \sqrt{v_x^2 + v_y^2} \qquad \tan\alpha = \frac{v_y}{v_x}$$

Poenget med komponentene er dypere enn at de er praktiske. Retninger som står vinkelrett på hverandre, blander seg ikke. En kraft mot nord gir ingen akselerasjon mot øst. Derfor gjelder Newtons andre lov for hver retning for seg:

$$\Sigma F_x = ma_x \qquad \Sigma F_y = ma_y$$

Ett vanskelig problem i to dimensjoner er altså to lette problemer i én.

### Vektorer legges sammen spiss mot hale

Summen av to vektorer finner du ved å tegne den andre fra spissen av den første. Summen går fra start til slutt. I tall legger du sammen x-ene for seg og y-ene for seg. Lengdene kan du bare legge sammen når pilene peker samme vei.

En rakett til bane er et godt eksempel. FramSat-1 går i en bane som heller 97,4° mot ekvator. Det betyr at den går nesten rett over polene, men litt bakover, mot jordas rotasjon. Skal den komme inn i banen rett fra Andøya, må den fly 21° vest for nord. (Hvorfor akkurat den vinkelen er lett å se når du holder en ring rundt en globus.) Farten i banen er 7,58 km/s.

Men raketten står ikke stille før den letter. Jorda går rundt og tar Andøya med seg mot øst.`,
    { eks: r`Andøya ligger på 69,3° nord, og jordradien er 6370 km. a) Hvor fort går bakken der mot øst? b) Raketten skal ha farten 7,58 km/s i retningen 21,4° vest for nord. Hvilken fart må raketten selv legge til, i størrelse og retning?`, navn: "Med jorda på slep", los: [
      r`**a)** Stedet går i en sirkel rundt jordaksen med radius $6370\text{ km} \cdot \cos 69,3° = 2252\text{ km}$. Ett omløp tar 23 h 56 min = 86 160 s. Farten er $\frac{2\pi \cdot 2252\text{ km}}{86\,160\text{ s}} = 0,164\text{ km/s}$.`,
      { t: r`**b) Komponenter** med x mot øst og y mot nord. Farten banen trenger:

$v_x = -7,58 \cdot \sin 21,4° = -2,77$ og $v_y = 7,58 \cdot \cos 21,4° = 7,06$ (km/s).`, f: baneretning() },
      r`**Trekk fra det jorda gir:** Raketten må selv lage $-2,77 - 0,16 = -2,93$ mot øst (altså 2,93 mot vest) og 7,06 mot nord.`,
      r`**Lengde og retning:** $\sqrt{2,93^2 + 7,06^2}\text{ km/s} = 7,64\text{ km/s}$, og $\tan\beta = \frac{2,93}{7,06}$ gir $\beta = 22,5°$ vest for nord.`,
      r`**Rimelig?** Jordrotasjonen er til bry her, fordi banen går litt mot vest. Det koster 0,06 km/s. Skulle raketten rett østover fra ekvator, fikk den 0,46 km/s gratis. Derfor ligger mange utskytingssteder nær ekvator, men for baner over polene er Andøya like godt.`] },
    { feil: r`Mange tror at $\vec{a} = 0$ så lenge speedometeret står stille på det samme tallet.`, rett: r`Akselerasjon er endring i farts*vektoren* per tid. Endrer retningen seg, er det akselerasjon, selv om banefarten er konstant.` },
    { f: deltaV(), t: r`$\Delta\vec{v}$ går fra spissen av $\vec{v}_1$ til spissen av $\vec{v}_2$. Den peker inn i svingen.` },
    { eks: r`En bil kjører i 20 m/s og svinger 55° uten å endre banefart. Svingen tar 4,0 s. Finn størrelsen på den gjennomsnittlige akselerasjonen.`, navn: "Sving uten å bremse", los: [
      r`**Figuren:** De to fartspilene er like lange, 20 m/s, med 55° mellom. $\Delta v$ er grunnlinja i en likebeint trekant.`,
      r`**Del trekanten i to:** $\Delta v = 2v\sin\frac{55°}{2} = 2 \cdot 20 \cdot \sin 27,5°\text{ m/s} = 18,5\text{ m/s}$.`,
      r`**Akselerasjonen:** $a = \frac{\Delta v}{\Delta t} = \frac{18,5}{4,0}\text{ m/s}^2 = 4,6\text{ m/s}^2$.`,
      r`**Rimelig?** Det er nesten halvparten av $g$. Svingen er krapp, og passasjerene merker det godt, selv om speedometeret ikke rører seg.`] },
    r`### Støt i to dimensjoner

Bevegelsesmengden $\vec{p} = m\vec{v}$ er en vektor. Virker det ingen ytre krefter som betyr noe, er den bevart, og da er den bevart i *hver retning for seg*.`,
    { eks: r`Puck A (170 g) glir på glatt is med 4,0 m/s og treffer puck B med samme masse, som ligger i ro. Etter støtet går A med 2,5 m/s i 30° fra den opprinnelige retningen. Finn farten til B. Er støtet elastisk?`, navn: "Skrått støt", f: puckF(), los: [
      r`**Bevaring i x-retning** (massene er like og faller bort): $4,0 = 2,5\cos 30° + v_{Bx}$, så $v_{Bx} = 1,83\text{ m/s}$.`,
      r`**I y-retning** er summen null før støtet og derfor også etter: $0 = 2,5\sin 30° + v_{By}$, så $v_{By} = -1,25\text{ m/s}$.`,
      r`**Sett sammen:** $v_B = \sqrt{1,83^2 + 1,25^2}\text{ m/s} = 2,2\text{ m/s}$, og $\tan\beta = \frac{1,25}{1,83}$ gir $\beta = 34°$ til motsatt side.`,
      r`**Energien:** Før: $\frac{1}{2} \cdot 0,170 \cdot 4,0^2\text{ J} = 1,36\text{ J}$. Etter: $\frac{1}{2} \cdot 0,170 \cdot (2,5^2 + 2,22^2)\text{ J} = 0,95\text{ J}$. Støtet er uelastisk. 0,41 J er blitt til varme og lyd.`,
      r`**Rimelig?** Energien ble mindre, ikke større. I et elastisk støt mellom like masser ville vinkelen mellom dem vært 90°. Her er den 64°.`] },
    { regel: r`1. Tegn vektorene, og velg x- og y-akse. Legg gjerne én akse langs bevegelsen.
2. Finn komponentene, med fortegn.
3. Regn i hver retning for seg.
4. Sett sammen med Pytagoras og tangens. Si hva vinkelen er målt fra.`, navn: "Fire steg for alt i to dimensjoner" }
  ], oppg: [
    { grad: 2, sp: r`Ei fjernstyrt båt styrer rett over ei elv med 1,5 m/s. Elva renner med 0,80 m/s og er 45 m bred. Hvor lang tid tar det å komme over? Hvor langt nedover har båten drevet?`, svar: r`Bare farten på tvers fører båten over: $t = \frac{45}{1,5} = 30$ s. På den tida driver den $0,80 \cdot 30 = 24$ m nedover.` },
    { grad: 3, sp: r`To krefter virker på en kasse: 60 N mot øst og 45 N i retningen 40° nord for øst. Finn summen, i størrelse og retning.`, svar: r`$F_x = 60 + 45\cos 40° = 94,5$ N og $F_y = 45\sin 40° = 28,9$ N. $F = 98,8$ N ≈ 99 N, og $\tan\alpha = \frac{28,9}{94,5}$ gir 17° nord for øst.` },
    { grad: 4, sp: r`En ball med massen 0,15 kg treffer en vegg med 12 m/s i 35° mot veggen (målt fra veggen) og spretter tilbake med 12 m/s i 35° på den andre siden. Kontakten varer i 8,0 ms. Finn den gjennomsnittlige kraften fra veggen, og forklar hvorfor den står vinkelrett på veggen.`, svar: r`Langs veggen er farten uendret, $12\cos 35°$. Vinkelrett på veggen snur den: $\Delta v = 2 \cdot 12\sin 35° = 13,8$ m/s.
$F = \frac{m\Delta v}{\Delta t} = \frac{0,15 \cdot 13,8}{0,0080} = 0,26$ kN.
Siden bare komponenten vinkelrett på veggen endrer seg, peker $\Delta\vec{v}$, og dermed kraften, rett ut fra veggen (uten friksjon).` },
    { grad: 5, sp: r`En forskningsrakett eksploderer ikke, men deler seg med vilje: Fra en nyttelast på 120 kg med vannrett fart 300 m/s mot nord skytes to like små målere på 2,0 kg ut, én mot øst og én mot vest, begge med 8,0 m/s målt fra nyttelasten. Hva blir farten til nyttelasten etterpå? Hva ville skjedd om bare den ene ble skutt ut?`, svar: r`Bevegelsesmengden mot øst og vest er null før og må være det etter. De to målerne opphever hverandre, så nyttelasten får ingen fart sidelengs. Farten mot nord er uendret for alle.
Med bare én (mot øst) får resten, 118 kg, farten $u$ mot vest, der $118u = 2,0(8,0 - u)$. $u = \frac{16}{120} = 0,13$ m/s. Det er lite, men nyttelasten kan også begynne å rotere. Derfor skytes slike målere ut i par.` }
  ] },
  { navn: "Kast", ferd: ["fy2-kast"], km: "KM5119", antall: [1, 1, 1, 1, 1], inn: [
    r`Legg en mynt på bordkanten og gi en annen et knips så den farer vannrett ut. Slipp den første i samme øyeblikk. Hvilken treffer gulvet først?`,
    { f: toMynter(), t: "To mynter, tegnet hvert tidels sekund. De er alltid like høyt." },
    r`De treffer samtidig, og du kan høre det. Den vannrette farten hjelper ikke mynten med å holde seg oppe, ikke det minste. Husk det. Det slår i hjel et av svarene i tabellen først i kapitlet, i hvert fall i den formen det ble gitt der.

### Hvorfor

Når en ting har sluppet hånda, er tyngden den eneste kraften på den, så lenge vi ser bort fra lufta. Newtons andre lov sier da, med y-aksen oppover:

$$\Sigma F_x = 0 \;\Rightarrow\; a_x = 0 \qquad \Sigma F_y = -mg \;\Rightarrow\; a_y = -g$$

Vannrett går tingen med konstant fart. Loddrett oppfører den seg som noe du kaster rett opp eller slipper rett ned. De to bevegelsene foregår samtidig og vet ikke om hverandre. Det eneste de har felles, er **tida**.`,
    { regel: r`Med startfart $v_0$ i vinkelen $\alpha$ over vannrett, og start i origo:

**Vannrett:** $v_x = v_0\cos\alpha$ hele veien, og $x = v_0\cos\alpha \cdot t$.

**Loddrett:** $v_y = v_0\sin\alpha - gt$, og $y = v_0\sin\alpha \cdot t - \frac{1}{2}gt^2$.

Gjelder når bare tyngden virker og $g$ er konstant.`, navn: "Kast uten luftmotstand" },
    { f: kastbane(), t: r`Et spark på 25 m/s i 40°. $v_x$ er lik hele veien. $v_y$ krymper, blir null på toppen og vokser nedover.` },
    r`Setter du $t = \frac{x}{v_0\cos\alpha}$ inn i likningen for $y$, får du $y$ som en andregradsfunksjon av $x$. Banen er en **parabel**.

De fleste oppgaver om kast handler om å kjenne igjen hva et sted på banen betyr:

- **Toppen:** $v_y = 0$. Farten er ikke null, for $v_x$ er der fortsatt. Akselerasjonen er ikke null, den er $g$ nedover, som ellers.
- **Bakken på flat mark:** $y = 0$. Tida ned er lik tida opp.
- **En klippekant eller et tak:** $y$ er høydeforskjellen med fortegn.
- **Kastet vannrett:** $v_{0y} = 0$.`,
    { eks: r`En fotball sparkes fra flat mark med 25,0 m/s i 40°. Se bort fra lufta. Hvor høyt går den, hvor lenge er den i lufta, og hvor langt går den?`, navn: "Sparket på 25 m/s", los: [
      r`**Komponenter:** $v_{0x} = 25,0\cos 40° = 19,15\text{ m/s}$ og $v_{0y} = 25,0\sin 40° = 16,07\text{ m/s}$.`,
      r`**Toppen:** $v_y = 0$ gir $t = \frac{v_{0y}}{g} = \frac{16,07}{9,81}\text{ s} = 1,638\text{ s}$.`,
      r`**Høyden:** $h = \frac{v_{0y}^2}{2g} = \frac{16,07^2}{2 \cdot 9,81}\text{ m} = 13,2\text{ m}$.`,
      r`**Tida i lufta:** $2 \cdot 1,638\text{ s} = 3,28\text{ s}$.`,
      r`**Rekkevidden:** $x = v_{0x}t = 19,15 \cdot 3,276\text{ m} = 62,7\text{ m}$.`,
      r`**Rimelig?** Et utspark på 60 meter finnes, men da sparkes det hardere enn 25 m/s. I virkeligheten kommer ballen kortere. Om litt regner vi ut hvor mye.`] },
    r`For flat mark kan vi sette sammen svaret til én formel. Tida er $\frac{2v_0\sin\alpha}{g}$, og med $2\sin\alpha\cos\alpha = \sin 2\alpha$ blir rekkevidden

$$R = \frac{v_0^2\sin 2\alpha}{g}$$

Den er størst når $\sin 2\alpha = 1$, altså ved 45°. To vinkler som til sammen er 90°, gir like lang rekkevidde. Men pass på: Formelen gjelder bare når start og landing er like høyt, og bare uten luft. Er landingen lavere enn starten, lønner det seg å sikte lavere enn 45°.`,
    { eks: r`En stein kastes ut fra en 20 m høy klippe med 12 m/s i 30° over vannrett. Hvor langt fra klippen treffer den vannet, og hvor stor er farten da?`, navn: "Ut fra klippen", los: [
      r`**Komponenter:** $v_{0x} = 10,39\text{ m/s}$ og $v_{0y} = 6,00\text{ m/s}$. Origo i utkastet, så vannet er på $y = -20\text{ m}$.`,
      r`**Tida:** $-20 = 6,00t - 4,905t^2$, altså $4,905t^2 - 6,00t - 20 = 0$. Løsningene er

$t = \frac{6,00 \pm \sqrt{36,0 + 392,4}}{9,81}\text{ s}$, altså 2,72 s eller −1,50 s. Den negative hører til før kastet.`,
      r`**Avstanden:** $x = 10,39 \cdot 2,72\text{ m} = 28\text{ m}$.`,
      r`**Farten:** $v_y = 6,00 - 9,81 \cdot 2,72 = -20,7\text{ m/s}$, så $v = \sqrt{10,39^2 + 20,7^2}\text{ m/s} = 23\text{ m/s}$.`,
      r`**Kontroll med energi:** $v = \sqrt{v_0^2 + 2gh} = \sqrt{144 + 392}\text{ m/s} = 23,2\text{ m/s}$. Stemmer. Energien bryr seg ikke om vinkelen.`] },
    r`### En rakett er også et kast

Den 11. mars 2026 skjøt Universitetet i Oslo og Andøya Space opp en forskningsrakett rett inn i begynnelsen av et kraftig nordlys. Motorene brant i begynnelsen av ferden. Resten av tida var raketten et kast: Bare tyngden virket. Den nådde 304 kilometer.`,
    { eks: r`Lat som om raketten fikk hele farten sin ved bakken og gikk rett opp til 304 km. Hvor stor måtte farten være, og hvor lang tid tok ferden opp og ned? Hva er galt med modellen?`, navn: "304 kilometer opp", los: [
      r`**Farten:** På toppen er $v = 0$. $v_0 = \sqrt{2gh} = \sqrt{2 \cdot 9,81 \cdot 304\,000}\text{ m/s} = 2,44\text{ km/s}$.`,
      r`**Tida:** $t = \frac{v_0}{g} = \frac{2442}{9,81}\text{ s} = 249\text{ s}$ opp og like lenge ned, til sammen 8 minutter og 18 sekunder.`,
      r`**Svakheter:** Farten kommer ikke på et øyeblikk, og lufta bremser de første kilometerne. Og $g$ er ikke 9,81 hele veien. Hvor mye mindre den er 304 km oppe, finner vi i kapittel 3.`,
      r`**Hva betyr det?** I omtrent åtte minutter kan instrumentene måle *inne i* nordlyset. En satellitt kan ikke gå så lavt som 100 til 200 kilometer uten å bli bremset av lufta, og en ballong kommer ikke så høyt.`] },
    { tenk: r`En ball kastes skrått oppover. Tegn kraften på den (uten luft) på vei opp, på toppen og på vei ned. Hvorfor tegner mange en ekstra pil framover?`, svar: r`Det er bare én pil i alle tre tilfellene: tyngden, like lang og rett ned. Pilen framover tegnes fordi ballen *beveger seg* framover, og det føles som om noe må drive den. Men hånda har sluppet. Fart trenger ingen kraft. Bare endring i fart gjør det.` }
  ], oppg: [
    { grad: 2, sp: r`En kule ruller ut fra kanten av et 0,80 m høyt bord med 1,8 m/s. Hvor lenge er den i lufta, og hvor langt fra bordet lander den?`, svar: r`$t = \sqrt{\frac{2 \cdot 0,80}{9,81}} = 0,40$ s og $x = 1,8 \cdot 0,404 = 0,73$ m.` },
    { grad: 3, sp: r`En basketball kastes fra 2,00 m høyde med 9,0 m/s i 52°. Kurven er 3,05 m over gulvet og 4,60 m unna, målt vannrett. Er ballen over eller under kurven når den er 4,60 m unna, og er den på vei opp eller ned?`, svar: r`$v_{0x} = 5,54$ m/s og $v_{0y} = 7,09$ m/s. $t = \frac{4,60}{5,54} = 0,830$ s.
$y = 2,00 + 7,09 \cdot 0,830 - 4,905 \cdot 0,830^2 = 4,51$ m. Den er nesten halvannen meter over kurven.
$v_y = 7,09 - 9,81 \cdot 0,830 = -1,05$ m/s, så den er så vidt på vei ned. Kastet er for hardt.` },
    { grad: 4, sp: r`Et fly slipper en pakke med redningsutstyr mens det flyr vannrett i 60 m/s, 120 m over havet. Hvor langt før målet må den slippes? Hvor er flyet når pakken treffer? Hvordan ser banen ut for piloten, og hvordan for dem i båten?`, svar: r`$t = \sqrt{\frac{240}{9,81}} = 4,95$ s og $x = 60 \cdot 4,95 = 0,30$ km før målet.
Flyet er rett over pakken hele tida, også når den treffer (uten luftmotstand), for de har samme vannrette fart.
Piloten ser pakken falle rett ned. De i båten ser en parabel. Begge har rett: Fart avhenger av hvem som måler. Det blir viktig igjen i kapittel 7.` },
    { grad: 5, sp: r`Vis at banen til et kast uten luft er $y = x\tan\alpha - \frac{gx^2}{2v_0^2\cos^2\alpha}$. Bruk den til å finne hvilken startfart ballen i basketoppgaven (52°, fra 2,00 m, 4,60 m unna, kurven på 3,05 m) burde hatt.`, svar: r`$t = \frac{x}{v_0\cos\alpha}$ inn i $y = v_0\sin\alpha \cdot t - \frac{1}{2}gt^2$ gir $y = x\frac{\sin\alpha}{\cos\alpha} - \frac{gx^2}{2v_0^2\cos^2\alpha}$, som er formelen.
Med $y = 1,05$ m: $\frac{gx^2}{2v_0^2\cos^2\alpha} = 4,60\tan 52° - 1,05 = 4,838$.
$v_0 = \sqrt{\frac{9,81 \cdot 4,60^2}{2 \cdot 0,3790 \cdot 4,838}} = 7,5$ m/s.` }
  ] },
  { navn: "Når formlene ikke strekker til", ferd: ["fy2-numerisk"], km: "KM5120 KM5119", antall: [1, 1, 1, 1, 1], inn: [
    r`Fotballen skulle gå 62,7 meter. Spark en ekte ball like hardt, og den lander rundt 40 meter unna. Det er ikke en liten korreksjon. En tredel av svaret er borte, og det er lufta som har tatt den.

Fra Fysikk 1 kjenner du modellen for **luftmotstanden**: $L = kv^2$, rettet mot farten. (Noen bruker bokstaven $R$.) Tallet $k$ avhenger av størrelse, form og hvor tett lufta er. For en fotball er det omtrent 0,0058 kg/m. Ved 25 m/s er luftmotstanden 3,6 N. Tyngden av ballen er 4,2 N. De to kreftene er nesten like store.

Da er akselerasjonen ikke konstant lenger, verken i størrelse eller retning, og alle formlene i forrige delkapittel faller. Ingen vet om en pen formel for banen. Men det gjør ikke noe, for vi trenger den ikke.

### Kraften i to dimensjoner

Luftmotstanden peker rett mot fartsvektoren. Komponentene finner vi ved å bruke at pilen for $\vec{L}$ og pilen for $\vec{v}$ danner formlike trekanter:

$$L_x = -L\frac{v_x}{v} = -kv \cdot v_x \qquad L_y = -L\frac{v_y}{v} = -kv \cdot v_y$$

Da gir Newtons andre lov

$$a_x = -\frac{k}{m}v v_x \qquad a_y = -g - \frac{k}{m}v v_y \qquad v = \sqrt{v_x^2 + v_y^2}$$

Her blander x og y seg likevel, for banefarten $v$ står i begge. Det er derfor det ikke finnes noen enkel løsning.

### Små steg

Ideen fra Fysikk 1 virker fortsatt: Del tida i små steg $\Delta t$. I et kort nok steg rekker kreftene nesten ikke å endre seg, så vi regner som om akselerasjonen er konstant. Så finner vi ny fart, ny posisjon, nye krefter, og tar neste steg.`,
    { f: stegF(), t: "I hvert steg brukes akselerasjonen ved starten av steget. Jo smalere trinn, jo mindre feil." },
    { eks: r`Fotballen ($m = 0,43$ kg, $k = 0,0058$ kg/m) har startfarten $v_x = 19,15$ m/s og $v_y = 16,07$ m/s. Regn ut farten etter ett steg på 0,10 s for hånd.`, navn: "Ett steg for hånd", los: [
      r`**Banefarten:** $v = \sqrt{19,15^2 + 16,07^2}\text{ m/s} = 25,0\text{ m/s}$.`,
      r`**Akselerasjonen:** $\frac{k}{m}v = \frac{0,0058 \cdot 25,0}{0,43}\text{ s}^{-1} = 0,337\text{ s}^{-1}$. Da er

$a_x = -0,337 \cdot 19,15 = -6,46$ og

$a_y = -9,81 - 0,337 \cdot 16,07 = -15,2$ (m/s²).`,
      r`**Ny fart:** $v_x = 19,15 - 6,46 \cdot 0,10 = 18,50\text{ m/s}$ og $v_y = 16,07 - 15,2 \cdot 0,10 = 14,55\text{ m/s}$.`,
      r`**Ny posisjon:** $x = 18,50 \cdot 0,10\text{ m} = 1,85\text{ m}$ og $y = 14,55 \cdot 0,10\text{ m} = 1,45\text{ m}$.`,
      r`**Rimelig?** Begge farter synker. På vei opp bremser både tyngden og lufta den loddrette farten, så $a_y$ er større enn $g$ i tallverdi.`] },
    r`Tretti slike steg gir hele banen, og tre tusen gir den godt. Det er en jobb for en maskin:`,
    { f: kode(`import math

g = 9.81
m = 0.43
k = 0.0058
v0 = 25
alfa = math.radians(40)
vx = v0*math.cos(alfa)
vy = v0*math.sin(alfa)
x = 0
y = 0
t = 0
dt = 0.001
while y >= 0:
    v = math.sqrt(vx**2 + vy**2)
    ax = -k*v*vx/m
    ay = -g - k*v*vy/m
    vx = vx + ax*dt
    vy = vy + ay*dt
    x = x + vx*dt
    y = y + vy*dt
    t = t + dt
print(f"rekkevidde {x:.1f} m, tid {t:.2f} s")`, `rekkevidde 39.8 m, tid 2.86 s`) },
    { f: luftbaner(), t: "Samme spark med og uten luft. Begge kurvene er regnet ut med programmet." },
    r`Se på formen. Uten luft er banen symmetrisk. Med luft er den skjev: Toppen kommer senere enn midt på, og ballen faller brattere enn den steg (51° mot 40°). Beste vinkel er heller ikke 45° lenger. Prøver du programmet med alle vinkler, finner du at omtrent 41° gir lengst spark.

### Kan vi stole på svaret?

Et program gir alltid et tall. Om tallet er riktig, må du finne ut selv. Tre prøver tar nesten alle feil:

1. **Kjent tilfelle:** Sett $k = 0$. Programmet skal gi 62,7 m, som formelen.
2. **Halver steget:** Endrer svaret seg i de sifrene du bryr deg om, er steget for stort.
3. **Rimelighet:** Går ballen lenger med luft enn uten? Da er et fortegn galt.

### To nesten like metoder

Rekkefølgen på linjene i løkka er ikke likegyldig. I programmet over finner vi først ny fart og bruker den *nye* farten til å flytte ballen. Slik gjorde vi det i Fysikk 1 også, og der kalte vi det rett og slett Eulers metode. Skal vi være nøyaktige, heter denne utgaven **Euler–Cromer**. Bruker vi den *gamle* farten til å flytte ballen, er det den opprinnelige **Eulers metode**. I denne boka må vi skille dem fra hverandre.`,
    { tab: [["$\\Delta t$ (s)", "Euler", "Euler–Cromer"], ["0,1", "41,4 m", "38,4 m"], ["0,01", "40,0 m", "39,6 m"], ["0,001", "39,9 m", "39,8 m"]], t: "Rekkevidden med de to metodene. De bommer hver sin vei og møtes når steget blir lite." },
    r`Feilen blir omtrent ti ganger mindre når steget blir ti ganger mindre, for begge. Til et spark er de like gode. I kapittel 3 skal de to metodene få i oppgave å holde en satellitt i bane, og da viser det seg at den ene lyver om energien.

Du skal kunne lese slike programmer og regne et par steg for hånd, også uten datamaskin. På skriftlig eksamen våren 2027 er alt på papir. I forsøk og prosjekter er programmet derimot det beste verktøyet du har.`,
    { feil: r`Mange tror at et mindre steg alltid gir et riktigere svar, og at $\Delta t = 0,000\,000\,01$ derfor er best.`, rett: r`Mindre steg fjerner bare feilen fra *metoden*. Er $k$ feil, er svaret feil samme hvor små stegene er. Og ti milliarder steg tar lang tid og samler opp avrundingsfeil. Velg det største steget som gir sifrene du trenger.` }
  ], oppg: [
    { grad: 2, sp: r`En tennisball ($m = 0,058$ kg, $k = 0,0012$ kg/m) er på toppen av banen og har farten 30 m/s vannrett. Finn akselerasjonen i x- og y-retning akkurat da.`, svar: r`$a_x = -\frac{0,0012 \cdot 30^2}{0,058} = -18,6$ m/s², altså nesten to ganger $g$ bakover. $a_y = -9,81$ m/s², for den loddrette farten er null der, så lufta virker bare bakover.` },
    { grad: 3, sp: r`I et program for et fall med luftmotstand setter en elev linja som regner ut akselerasjonen, foran løkka i stedet for inne i den. Programmet kjører uten feilmelding. Hva regner det ut? Hvordan kunne eleven oppdaget feilen?`, svar: r`Akselerasjonen regnes bare ut én gang, med startfarten, og er konstant etterpå. Starter tingen i ro, blir svaret det samme som fritt fall uten luft. Eleven kunne sett at farten aldri flater ut, eller at svaret er det samme uansett verdien av «k».` },
    { grad: 4, sp: r`Det blåser medvind på 5,0 m/s. Hvordan må programmet for fotballen endres? Skriv de linjene som blir annerledes, og forklar hvorfor.`, svar: r`Luftmotstanden avhenger av farten *mot lufta*, ikke mot bakken. Med vind i x-retning:
«ux = vx - 5.0»
«v = math.sqrt(ux\*ux + vy\*vy)»
«ax = -k\*v\*ux/m»
Resten er likt. Posisjonen finnes fortsatt av farten mot bakken, «vx». Medvind gjør at ballen bremses mindre og går lenger.` },
    { grad: 5, sp: r`Vis ved regning at Eulers metode og Euler–Cromer gir ulik falldybde for et fall uten luft fra ro i 2,0 s med $\Delta t = 0,5$ s, og at det riktige svaret ligger midt mellom dem. Forklar hvorfor.`, svar: r`Riktig: $\frac{1}{2} \cdot 9,81 \cdot 4 = 19,62$ m. Fartene etter hvert steg er 4,905, 9,81, 14,715 og 19,62 m/s.
Euler bruker farten *før* steget. Summen av 0, 4,905, 9,81 og 14,715 er 29,43, og $0,5 \cdot 29,43 = 14,7$ m.
Euler–Cromer bruker farten *etter*. Summen av de fire fartene er 49,05, og $0,5 \cdot 49,05 = 24,5$ m.
Middelverdien er 19,62 m. Farten øker jevnt, så gjennomsnittsfarten i et steg er midt mellom farten før og etter. Euler tar for liten fart, Euler–Cromer like mye for stor.` }
  ] },
  { navn: "Test deg selv", km: "KM5119 KM5120 KM5117", inn: [
    r`Oppgavene her er blandet. Det står ikke hvilket delkapittel de hører til, og det gjør det ikke på en eksamen heller. Begynn med å spørre: Hvilke krefter virker? Er akselerasjonen konstant? Hva vet jeg, og hva spør de om?`,
    { tab: [["Kjennetegn", "Verktøy"], ["bare tyngden virker", "kast: x og y hver for seg, samme $t$"], ["luft eller annen kraft som endrer seg", "små steg, eller drøft med ord"], ["støt eller deling", "bevegelsesmengde i hver retning"], ["bare fart og høyde, ikke tid", "energi"], ["flere målinger", "middelverdi, $\\frac{s}{\\sqrt{n}}$, eller rett linje"]], t: "Hvor du kan begynne." },
    r`### De første tretti sekundene

La oss prøve verktøyene på en rakett. Isar Aerospace har ikke offentliggjort alle tall for Spectrum, så dette er en *tenkt* rakett med runde tall: massen ved start er 60 tonn, skyvekraften er 780 kN, og motorene bruker 270 kg drivstoff i sekundet. Den går rett opp, og vi ser bort fra lufta.

Like etter start er akselerasjonen

$$a = \frac{F - mg}{m} = \frac{780\,000}{60\,000}\text{ m/s}^2 - 9,81\text{ m/s}^2 = 3,2\text{ m/s}^2$$

Det er mindre enn en bil som akselererer fort. En rakett letter langsomt. Tre firedeler av skyvekraften går med til å bære den. I de første sekundene er altså svaret på bokas spørsmål enkelt: Det som holder den oppe, er **skyvekraften**, og den koster 270 kilo drivstoff i sekundet.

Men massen synker, så akselerasjonen øker. Da må vi regne i steg.`,
    { f: kode(`F = 780000
m = 60000
g = 9.81
v = 0
h = 0
t = 0
dt = 0.01
while t < 30:
    a = F/m - g
    v = v + a*dt
    h = h + v*dt
    m = m - 270*dt
    t = t + dt
print(f"a = {a:.2f} m/s2, v = {v:.0f} m/s, h = {h:.0f} m")`, `a = 5.22 m/s2, v = 125 m/s, h = 1719 m`) },
    { eks: r`Motorene på den tenkte raketten stopper etter 30 sekunder. Da er farten 125 m/s rett opp og høyden 1719 m. Hvor høyt kommer den, og hvor lang tid går det før den treffer bakken?`, navn: "Når motoren stopper", los: [
      r`**Hvilken modell?** Bare tyngden virker etterpå (vi ser bort fra lufta). Da er raketten et kast rett opp, med konstant akselerasjon.`,
      r`**Toppen:** $h = 1719\text{ m} + \frac{125^2}{2 \cdot 9,81}\text{ m} = 1719\text{ m} + 796\text{ m} = 2,5\text{ km}$. Den fortsetter altså oppover en god stund.`,
      r`**Tida til bakken:** $0 = 1719 + 125t - 4,905t^2$ gir $t = \frac{125 + \sqrt{125^2 + 4 \cdot 4,905 \cdot 1719}}{9,81}\text{ s} = 35\text{ s}$.`,
      r`**Rimelig?** Farten ved bakken blir $\sqrt{125^2 + 2 \cdot 9,81 \cdot 1719}\text{ m/s} = 222\text{ m/s}$. En ekte rakett er stor, lett når den er tom, og bremses av lufta. Den treffer saktere. Men den treffer.`] },
    r`Et halvt minutt med motor ga et halvt minutt til i lufta. Fart oppover holder ingenting oppe særlig lenge. Raketten som kom i bane, må ha gjort noe annet enn å gå opp.

Se også hva vi gjorde med metodene: Den første delen trengte små steg, fordi massen endret seg. Den andre delen trengte bare en andregradslikning, fordi ingenting endret seg. Det lønner seg å dele en bevegelse der kreftene skifter, og bruke det enkleste verktøyet i hver del. Farten og høyden på slutten av den ene delen er startverdiene i den neste.

### To svar på samme spørsmål

*«En ball kastes på skrå oppover. Forklar hvorfor banen blir en parabel, og hva som endrer seg når du tar med luftmotstanden.»*`,
    { les: "Middels svar", tekst: "Ballen har en kraft framover fra kastet og en kraft nedover fra tyngden. Etter hvert blir kraften framover brukt opp, og da faller ballen ned. Med luftmotstand går det fortere å bruke opp kraften, og banen blir kortere." },
    { les: "Godt svar", tekst: r`Når ballen har forlatt hånda, er tyngden den eneste kraften uten luft. Vannrett er summen av kreftene null, så $v_x$ er konstant og $x$ øker jevnt med tida. Loddrett er akselerasjonen $-g$, så $y$ er en andregradsfunksjon av tida. Siden $t$ er proporsjonal med $x$, blir $y$ også en andregradsfunksjon av $x$, og det er en parabel. Med luftmotstand får vi en kraft rett mot farten. Da synker $v_x$ hele veien, og siden den er størst i begynnelsen, blir banen skjev: Toppen er nærmere landingen enn starten, og ballen faller brattere enn den steg.` },
    logg(1, r`Tyngden virker på alt hele tida. Fart i én retning hjelper ikke mot fall i en annen. Skyvekraften kan bære en rakett så lenge det er drivstoff, og ikke et sekund lenger.`, r`FramSat-1 har ingen motor. Den er altså et kast, som mynten på bordkanten. Mynten som gikk fort sidelengs, landet lenger unna, men like tidlig.`, r`Hvorfor FramSat-1 ikke har landet. Noe i regnestykket med mynten må være feil når «sidelengs» blir langt nok. Hva er det vi har tatt for gitt om gulvet?`)
  ], oppg: [
    { grad: 2, sp: r`En kloss glir $(1,500 \pm 0,005)$ m på $(0,42 \pm 0,01)$ s med konstant fart. Finn farten med usikkerhet. Hvilken måling bør forbedres?`, svar: r`$v = \frac{1,500}{0,42} = 3,57$ m/s. Relativt: $0,33\,\% + 2,4\,\% = 2,7\,\%$, altså 0,10 m/s. $v = (3,6 \pm 0,1)$ m/s. Tida bør måles bedre. Den gir nesten hele usikkerheten.` },
    { grad: 3, sp: r`En skihopper forlater hoppet vannrett med 26 m/s. Bakken heller 35° nedover fra hoppkanten. Hvor langt nede i bakken lander hopperen uten luftkrefter? Ekte hopp med den farten er lengre. Hva mangler i modellen?`, svar: r`På bakken er $y = -x\tan 35°$: $\frac{1}{2}gt^2 = 26t\tan 35°$, så $t = \frac{2 \cdot 26 \cdot \tan 35°}{9,81} = 3,7$ s. $x = 96,5$ m, og langs bakken $\frac{96,5}{\cos 35°} = 118$ m.
Hopperen bruker skiene som vinger. Lufta gir en kraft oppover (løft) som er større enn bremsingen koster, så svevet blir lengre.` },
    { grad: 4, sp: r`En bil på 1400 kg kjører mot øst i 15 m/s, en på 1100 kg mot nord i 20 m/s. De kolliderer på glatt is og henger sammen. Finn farten etterpå, i størrelse og retning. En av førerne påstår at den andre kjørte mye fortere enn 20 m/s. Hvordan kan sporene på isen avgjøre saken?`, svar: r`$p_x = 21\,000$ og $p_y = 22\,000$ kg·m/s. Felles masse 2500 kg: $v_x = 8,4$ og $v_y = 8,8$ m/s, så $v = 12$ m/s i 46° nord for øst.
Vinkelen på sporene gir forholdet $\frac{p_y}{p_x}$. Kjenner man massene og den ene farten, følger den andre. Kjørte den nordgående i 30 m/s, ville vinkelen vært 58°, for $\tan 58° \approx \frac{33}{21}$.` },
    { grad: 4, sp: r`Her er en løkke for den tenkte raketten. Finn tre feil, og forklar hva hver av dem fører til.`, f: kode(`a = F/m - g
while t < 30:
    h = h + v*dt
    v = v - a*dt
    m = m + 270*dt
    t = t + dt`), svar: r`1. «a» regnes ut bare én gang, foran løkka. Akselerasjonen blir ikke oppdatert når massen synker.
2. «v = v - a\*dt» har feil fortegn. Raketten får fart nedover.
3. «m = m + 270\*dt» gjør raketten tyngre i stedet for lettere.
At posisjonen oppdateres før farten, er ikke en feil. Det er Eulers metode, og den gir nesten samme svar når steget er lite.` },
    { grad: 5, sp: r`En elev filmer et kast og leser av $x$ og $y$ i hvert bilde. $y$ mot $t$ passer til en parabel med $g = 9,8\text{ m/s}^2$. $x$ mot $t$ er ikke helt rett: Farten synker fra 6,1 til 5,8 m/s på 0,60 s. Ballen har massen 0,058 kg. Bruk tallene til å anslå $k$ i $L = kv^2$. Drøft om resultatet er til å stole på når farten er lest av med en usikkerhet på 0,1 m/s.`, svar: r`$a_x = -\frac{0,3}{0,60} = -0,5$ m/s². Regner vi banefarten som omtrent lik $v_x \approx 6,0$ m/s, er $k = \frac{m|a_x|}{v \cdot v_x} = \frac{0,058 \cdot 0,5}{36} = 8 \cdot 10^{-4}$ kg/m.
Fartsendringen er $(0,3 \pm 0,2)$ m/s, for de absolutte usikkerhetene legges sammen ved minus. Det er 67 %. $k$ ligger altså et sted mellom $3 \cdot 10^{-4}$ og $13 \cdot 10^{-4}$. Riktig størrelsesorden (en tennisball har omtrent $12 \cdot 10^{-4}$), men ikke mer. Eleven bør bruke et kast med høyere fart og lengre tid, og finne $a_x$ fra alle bildene med en rett linje i stedet for bare første og siste.` }
  ] }
  ],
  sam: ["Middelverdien er det beste anslaget. Standardavviket $s$ sier hvor mye én måling spriker, og $\\frac{s}{\\sqrt{n}}$ hvor sikker middelverdien er.", "Absolutte usikkerheter legges sammen ved pluss og minus, relative ved gange og deling. En potens ganger den relative usikkerheten.", "Flere målinger hjelper mot tilfeldige feil. Systematiske feil krever en bedre metode.", "Vektorer deles i komponenter, og hver retning regnes for seg. Det gjelder krefter, fart og bevegelsesmengde.", "I et kast uten luft er $a_x = 0$ og $a_y = -g$ hele veien. Tida binder de to retningene sammen.", "Når kreftene endrer seg underveis, regner vi i små steg: krefter, akselerasjon, ny fart, ny posisjon. Prøv alltid svaret på et kjent tilfelle og med et mindre steg."],
  samf: samfig1() }
]);
}
