/* Matte 5: Fuglekongen skal til svart himmel. Her står figurene, rammen, ordlista og kapittel 1. Resten ligger i matte-5b.js til matte-5g.js.
   Rammen: et lag på fem sender en isoporboks med kamera under en værballong til 30 000 meter. Tallene om lufta følger standardatmosfæren, rundet av.
   Faste tall i hele boka: stigefart 300 m i minuttet, last 1200 g, boks 30 x 20 x 20 cm, fallskjerm med 8 felt, oppskyting lørdag 24. april kl. 10.00. */
{
/* ---------- Tekst ---------- */
const nb = s => s.replace(/(\d) (?=(\d{3}(?!\d)|%|kr\b|km\b|cm\b|dm\b|mm\b|hm\b|dl\b|cl\b|ml\b|kg\b|hg\b|g\b|m\b|m²|cm²|min\b|t\b|°C|L\b))/g, "$1\u00a0").replace(/ ([·:]) (?=[\d$x?_])/g, "\u00a0$1 ");
const UTEN = new Set(["f", "ferd", "km", "side", "stor", "grad", "linjer", "antall", "bred", "samf", "fig"]);
const rens = x => typeof x === "string" ? nb(x) : Array.isArray(x) ? x.map(rens) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, UTEN.has(k) ? v : rens(v)])) : x;
const fr = (t, n) => `$\\frac{${t}}{${n}}$`, bl = (h, t, n) => `$${h}\\,\\frac{${t}}{${n}}$`, M = s => `$${s}$`, FR = (t, n) => `\\frac{${t}}{${n}}`;
const O = (grad, sp, svar, mer = {}) => ({ grad, sp, svar, ...mer });
/* ---------- Byggeklosser ---------- */
const TX = (x, y, t, o = {}) => F.tx(x, y, t, { s: 16, v: 600, ...o });
const G = (x, y, s, inni, snu = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu})` : ""}${s === 1 ? "" : ` scale(${s})`}">${inni}</g>`;
const R = (x, y, b, h, f, { k = "var(--ink)", w = 2, r = 0, o = 1 } = {}) => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${fv(f)}"${o < 1 ? ` fill-opacity="${o}"` : ""} stroke="${k}" stroke-width="${w}"/>`;
const P = (d, f = "none", { k = "var(--ink)", w = 2, o = 1, st = "" } = {}) => `<path d="${d}" fill="${f === "none" ? f : fv(f)}"${o < 1 ? ` fill-opacity="${o}"` : ""} stroke="${fv(k)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${st ? ` stroke-dasharray="${st}"` : ""}/>`;
const C = (x, y, r, f, { k = "var(--ink)", w = 2, o = 1 } = {}) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${fv(f)}"${o < 1 ? ` fill-opacity="${o}"` : ""} stroke="${k}" stroke-width="${w}"/>`;
const svg = (b, h, u, alt, maks = b) => F.svg(b, h, u, { alt, maks });
// Brøk som figurtekst: x, y er midten av brøkstreken. Blandet tall: BR(x, y, [2, 1, 3])
const BR = (x, y, b, { s = 18, f = "ink", kant = false } = {}) => {
  const [h, t, n] = b.length === 3 ? b : [0, ...b], w = Math.max(String(t).length, String(n).length) * s * .6 + 4, hw = h ? String(h).length * s * .72 + 3 : 0, x0 = x - (w + hw) / 2 + hw, cx = x0 + w / 2;
  const u = (h ? F.tx(x0 - hw / 2 - 1, y + s * .4, h, { s: s * 1.22, f }) : "") + F.tx(cx, y - s * .28, t, { s, f }) + F.linje(x0, y, x0 + w, y, { b: 2, f: f === "ink" ? "ink" : f }) + F.tx(cx, y + s * 1.02, n, { s, f });
  return (kant ? `<rect x="${rd(x - (w + hw) / 2 - 3)}" y="${rd(y - s * 1.15)}" width="${rd(w + hw + 6)}" height="${rd(s * 2.4)}" fill="var(--kort)"/>` : "") + u;
};
// Tekst i figurer: et tall, "ord" eller en brøk [t, n] / [h, t, n]
const TB = (x, y, t, o = {}) => Array.isArray(t) ? BR(x, y, t, o) : F.tx(x, y + (o.s || 18) * .36, t, { s: 18, v: 700, ...o });
// Stenger av samme lengde: [{ n: antall deler, t: antall farget, f, navn, i: [tekst i delene] }]. strek: brøkverdier som får en loddrett strek
const stang = (rader, { b = 460, h = 40, luft = 12, strek = [], venstre = 58, hoyre = 14, alt = "Stenger som viser brøker", maks = b, hele = 1 } = {}) => {
  const B = b - venstre - hoyre, u = rader.map((q, j) => { const y = 8 + j * (h + luft), w = B / hele / q.n, N = q.antall || Math.round(q.n * (q.hele || 1)); let s = "";
    for (let i = 0; i < N; i++) s += R(venstre + i * w, y, w, h, i < (q.fra || 0) ? "var(--kort)" : i < (q.fra || 0) + q.t ? q.f || "rod" : q.f2 && i < (q.fra || 0) + q.t + q.t2 ? q.f2 : "var(--kort)", { w: 2 }) + (q.i && q.i[i] !== undefined ? TB(venstre + (i + .5) * w, y + h / 2, q.i[i], { s: q.s || 15, f: i < q.t && !Array.isArray(q.i[i]) ? "ink" : "ink" }) : "");
    return s + (q.navn !== undefined ? TB(venstre / 2 - 2, y + h / 2, q.navn, { s: Array.isArray(q.navn) ? 17 : 15 }) : "") + (q.etter !== undefined ? F.tx(venstre + N * w + 8, y + h / 2 + 6, q.etter, { s: 15, a: "start", v: 600 }) : ""); }).join(""), H = 8 + rader.length * (h + luft);
  return svg(b, H + 2, u + strek.map(([v, t]) => F.linje(venstre + v * B / hele, 2, venstre + v * B / hele, H - luft + 6, { f: "bla", b: 2.4, stiplet: true })).join(""), alt, maks);
};
// Brøklinje: hver hel er delt i n deler. merk: [[verdi, navn, farge, "opp"/"ned"]], hopp: [[fra, til, tekst, farge]], navn: true gir alle strekene brøknavn
const linje = ({ fra = 0, til = 1, n = 1, merk = [], hopp = [], navn = false, b = 470, heltall = v => tall(v), alt = "Tallinje", maks = b, skjul = [], fin = 0 } = {}) => {
  const ma = 30, X = v => ma + (v - fra) / (til - fra) * (b - 2 * ma - 8), opp = merk.some(m => m[3] !== "ned"), y = hopp.length ? 92 : opp ? 62 : 20; let u = F.linje(10, y, b - 6, y, { b: 2.6, pil: true });
  const ant = Math.round((til - fra) * n); for (let i = 0; i <= ant; i++) { const v = fra + i / n, hel = Math.abs(v - Math.round(v)) < 1e-9; u += F.linje(X(v), y - (hel ? 11 : 7), X(v), y + (hel ? 11 : 7), { b: hel ? 3 : 2.2 }); if (hel && !skjul.includes(Math.round(v))) u += F.tx(X(v), y + 31, heltall(Math.round(v)), { s: 18 }); else if (navn && !hel) u += BR(X(v), y + 31, [Math.round(v * n), n], { s: 14 }); }
  if (fin) for (let i = 0; i <= (til - fra) * fin; i++) u += F.linje(X(fra + i / fin), y - 4, X(fra + i / fin), y + 4, { b: 1.4 });
  hopp.forEach(([p, q, t, f = "rod"]) => { const h = Math.min(52, 24 + Math.abs(X(q) - X(p)) * .3); u += F.bue(X(p), y - 9, X(q), y - 9, h, { f }) + (t !== undefined ? TB((X(p) + X(q)) / 2, y - 15 - h * .75 - (Array.isArray(t) ? 6 : 0), t, { s: Array.isArray(t) ? 14 : 16, f }) : ""); });
  let ned = 0; merk.forEach(([v, t, f = "rod", r]) => { u += C(X(v), y, 7, f); if (t !== undefined && t !== "") { if (r === "ned") { ned = 1; u += TB(X(v), y + 34, t, { s: Array.isArray(t) ? 16 : 17, f }); } else u += TB(X(v), y - (Array.isArray(t) ? 34 : 24), t, { s: Array.isArray(t) ? 16 : 17, f }); } });
  return svg(b, y + (navn || ned && merk.some(m => m[3] === "ned" && Array.isArray(m[1])) ? 58 : 42), u, alt, maks);
};
// Kuler i rader: farger = [[antall, farge], …], ring = størrelsen på gruppene det ringes rundt (kol deles på ring)
const kuler = (farger, { kol = 6, ring = 0, r = 15, alt = "Kuler", maks } = {}) => {
  const l = farger.flatMap(([n, f]) => Array(n).fill(f)), d = r * 2.5, g = ring ? 14 : 0, per = ring || kol, X = i => 10 + r + (i % kol) * d + Math.floor((i % kol) / per) * g, Y = i => 10 + r + Math.floor(i / kol) * (d + (ring ? 10 : 0));
  let u = ring ? Array.from({ length: Math.ceil(l.length / ring) }, (_, k) => { const a = k * ring, x = X(a) - r - 6, y = Y(a) - r - 6; return R(x, y, (Math.min(ring, l.length - a) - 1) * d + 2 * r + 12, 2 * r + 12, "none", { r: 20, w: 2, k: "var(--ink)" }); }).join("") : "";
  u += l.map((f, i) => C(X(i), Y(i), r, f)).join(""); const nK = Math.min(kol, l.length), B = X(nK - 1) + r + 12, H = Y(l.length - 1) + r + 12;
  return svg(B, H, u, alt, maks || Math.min(440, B * 1.05));
};
// Hundrerute: [[antall, farge], …] kolonne for kolonne
const hundre = (l, { s = 17, alt = "Rutenett med 100 ruter", maks = 190 } = {}) => { const f = l.flatMap(([n, c]) => Array(n).fill(c)); let u = ""; for (let i = 0; i < 100; i++) u += `<rect x="${4 + Math.floor(i / 10) * s}" y="${4 + (i % 10) * s}" width="${s}" height="${s}" fill="${f[i] ? fv(f[i]) : "var(--kort)"}" stroke="var(--ink)" stroke-width=".9"/>`; u += R(4, 4, 10 * s, 10 * s, "none", { w: 2.4 }); return svg(10 * s + 8, 10 * s + 8, u, alt, maks); };
// Hopp på en tidslinje: ["14:35", "25 min", "15:00", "1 t", "16:00"]
const tidshopp = (l, { b = 480, farge = "rod", bak = false, alt = "Tidslinje med hopp", maks = b } = {}) => {
  const n = (l.length - 1) / 2, X = i => 38 + i * (b - 76) / n, y = 82; let u = F.linje(12, y, b - 10, y, { b: 2.6 });
  for (let i = 0; i <= n; i++) u += F.linje(X(i), y - 9, X(i), y + 9, { b: 3 }) + F.tx(X(i), y + 30, l[2 * i], { s: 17 });
  for (let i = 0; i < n; i++) u += (bak ? F.bue(X(i + 1) - 3, y - 10, X(i) + 3, y - 10, 46, { f: farge }) : F.bue(X(i) + 3, y - 10, X(i + 1) - 3, y - 10, 46, { f: farge })) + F.tx((X(i) + X(i + 1)) / 2, y - 45, l[2 * i + 1], { s: 16, f: farge });
  return svg(b, y + 42, u, alt, maks);
};
// Gradskive: ben på 0 og v grader. vis: skriv vinkelen, bak: også tallrekka fra den andre siden
const gradskive = (v, { vis = false, bak = true, b = 420, maks = 380, alt = "Gradskive over en vinkel", farge = "rod" } = {}) => {
  const cx = b / 2, cy = 196, Ro = 172, pt = (g, r) => [cx + r * Math.cos(g * Math.PI / 180), cy - r * Math.sin(g * Math.PI / 180)]; let u = P(`M${cx - Ro} ${cy}A${Ro} ${Ro} 0 0 1 ${cx + Ro} ${cy}z`, "bla", { o: .1 });
  for (let g = 0; g <= 180; g += 5) { const a = pt(g, Ro), q = pt(g, Ro - (g % 10 ? 7 : 13)); u += F.linje(a[0], a[1], q[0], q[1], { b: g % 10 ? 1.2 : 2 }); if (g % 10 === 0) { const t = pt(g, Ro - 24), w = pt(g, Ro - 44); u += F.tx(t[0], t[1] + 4, g, { s: 11, v: 700 }); if (bak) u += F.tx(w[0], w[1] + 4, 180 - g, { s: 10.5, v: 600, f: "bla" }); } }
  const e = pt(v, Ro + 16); const i1 = pt(v, Ro - 54), i2 = pt(v, Ro - 6); u += F.linje(cx, cy, cx + Ro - 54, cy, { b: 4, f: farge }) + F.linje(cx + Ro - 6, cy, cx + Ro + 20, cy, { b: 4, f: farge }) + F.linje(cx, cy, i1[0], i1[1], { b: 4, f: farge }) + F.linje(i2[0], i2[1], e[0], e[1], { b: 4, f: farge }) + P(`M${rd(cx + 44)} ${cy}A44 44 0 0 0 ${pt(v, 44).map(rd).join(" ")}`, "none", { k: "oransje", w: 3 }) + C(cx, cy, 5, "ink");
  if (vis) { const m = pt(v / 2, 68); u += F.tx(m[0], m[1] + 6, v + "°", { s: 17, f: "oransje" }); } return svg(b, 212, u, alt, maks);
};
// En vinkel uten skive: retning = der det første benet peker
const vinkel = (v, { b = 180, h = 130, l = 100, retning = 0, navn = "", o = [36, 104], maks = b, farge = "ink", alt = "En vinkel" } = {}) => { const p = (g, r) => [o[0] + r * Math.cos(g * Math.PI / 180), o[1] - r * Math.sin(g * Math.PI / 180)], a = p(retning, l), c = p(retning + v, l), q = p(retning, 28), w = p(retning + v, 28), t = p(retning + v / 2, 50); return svg(b, h, F.linje(o[0], o[1], a[0], a[1], { b: 3.4, f: farge }) + F.linje(o[0], o[1], c[0], c[1], { b: 3.4, f: farge }) + (v === 90 ? P(`M${p(retning, 20).map(rd).join(" ")}L${[p(retning, 20)[0] + p(retning + 90, 20)[0] - o[0], p(retning, 20)[1] + p(retning + 90, 20)[1] - o[1]].map(rd).join(" ")}L${p(retning + 90, 20).map(rd).join(" ")}`, "none", { k: "oransje", w: 2.6 }) : P(`M${q.map(rd).join(" ")}A28 28 0 ${v > 180 ? 1 : 0} 0 ${w.map(rd).join(" ")}`, "none", { k: "oransje", w: 2.6 })) + (navn ? F.tx(t[0], t[1] + 6, navn, { s: 16, f: "oransje" }) : ""), alt, maks); };
// Rutefigur: hjørner i ruter, mål utenfor sidene [[x, y, tekst]], deler = rektangler med farge [[x, y, b, h, farge]]
const grunnriss = (p, { s = 30, ruter = true, maal = [], deler = [], strek = [], alt = "En figur på rutenett", maks, luft = 34, fyll = "bla" } = {}) => {
  const bx = Math.max(...p.map(q => q[0])), hy = Math.max(...p.map(q => q[1])), X = v => luft + v * s, Y = v => luft * .8 + v * s, d = `M${p.map(q => X(q[0]) + " " + Y(q[1])).join("L")}z`, id = "gr" + Math.abs([...JSON.stringify([p, s, deler])].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)); let u = deler.length ? deler.map(([x, y, w, h, f]) => `<rect x="${X(x)}" y="${Y(y)}" width="${w * s}" height="${h * s}" fill="${fv(f)}" fill-opacity=".34"/>`).join("") : P(d, fyll, { o: .22, w: 0, k: "none" });
  if (ruter) { let g = ""; for (let i = 1; i < bx; i++) g += `<path d="M${X(i)} ${Y(0)}V${Y(hy)}" stroke="var(--ink)" stroke-width=".9" opacity=".4"/>`; for (let i = 1; i < hy; i++) g += `<path d="M${X(0)} ${Y(i)}H${X(bx)}" stroke="var(--ink)" stroke-width=".9" opacity=".4"/>`; u += `<clipPath id="${id}"><path d="${d}"/></clipPath><g clip-path="url(#${id})">${g}</g>`; }
  u += P(d, "none", { w: 3.2 }) + strek.map(([a, b, c, e]) => F.linje(X(a), Y(b), X(c), Y(e), { f: "rod", b: 2.6, stiplet: true })).join("") + maal.map(([x, y, t, f = "ink"]) => F.tx(X(x), Y(y) + 6, t, { s: 16, f })).join(""); const B = bx * s + 2 * luft, H = hy * s + 1.7 * luft; return svg(B, H, u, alt, maks || Math.min(460, B * 1.05));
};
// Oppstilling: rader med siffer mot høyre. rader: ["34 · 26", "204", …], strek etter radnummer
const stilt = (rader, { strek = [], farger = {}, noter = {}, s = 24, alt = "Oppstilling", maks } = {}) => { const w = s * .66, n = Math.max(...rader.map(r => [...r].length)), x1 = 12 + n * w, nl = Math.max(0, ...Object.values(noter).map(t => t.length * 7.6 + 18)); let u = ""; rader.forEach((r, i) => { const c = [...r]; let x = x1; [...c].reverse().forEach((q, k) => { const smal = q === " " && r.includes("·"); x -= smal ? w * .45 : w; if (q !== " ") u += F.tx(x + w / 2, 28 + i * (s + 8), q, { s, f: farger[i] || "ink" }); }); if (noter[i]) u += F.tx(x1 + 16, 26 + i * (s + 8), noter[i], { s: 14, a: "start", v: 500 }); }); strek.forEach(i => { u += F.linje(8, 36 + i * (s + 8), x1 + 2, 36 + i * (s + 8), { b: 2.4 }); }); const B = x1 + 10 + nl; return svg(B, 28 + rader.length * (s + 8) - 12, u, alt, maks || B * 1.05); };
// Deling i etapper: tallet som er igjen til venstre, gruppene til høyre
const etapper = (t, d, l, { alt = `Deling i etapper: ${t} delt på ${d}`, maks, tom = false } = {}) => { const s = 22, h = 30, x = 108; let u = F.tx(x, 26, tall(t), { s, a: "end" }) + F.tx(x + 24, 26, ": " + d, { s, a: "start" }), y = 26, r = t; l.forEach(([g, k]) => { u += F.tx(x, y + h, "− " + tall(k), { s, a: "end", f: "bla" }) + F.tx(x + 24, y + h, tom ? "" : tall(g), { s, a: "start", f: "rod" }) + F.linje(24, y + h + 8, x + 4, y + h + 8, { b: 2 }); r -= k; y += 2 * h + 2; u += F.tx(x, y, tall(r), { s, a: "end" }); }); const sum = l.reduce((a, q) => a + q[0], 0); u += F.linje(x + 14, 12, x + 14, y + 6, { b: 2 }) + F.linje(x + 20, y - 24, x + 78, y - 24, { b: 2 }) + F.tx(x + 24, y, tom ? "" : tall(sum), { s, a: "start", f: "gronn" }) + (r ? F.tx(x + 34 + String(sum).length * 14, y, "rest " + r, { s: 17, a: "start", v: 600 }) : ""); return svg(246, y + 14, u, alt, maks || 250); };
// Termometer: [[tall, navn]] på samme skala
const termo = (v, { fra = -20, til = 20, steg = 10, h = 210, navn = "", alt = "Termometer" } = {}) => { const Y = g => 20 + (til - g) / (til - fra) * (h - 60); let u = R(34, 10, 20, h - 36, "var(--kort)", { r: 10 }) + `<rect x="38" y="${rd(Y(v))}" width="12" height="${rd(h - 30 - Y(v))}" fill="${FARGE.rod}"/>` + C(44, h - 20, 15, "rod"); for (let g = fra; g <= til; g += steg / 2) u += F.linje(56, Y(g), g % steg ? 62 : 67, Y(g), { b: g % steg ? 1.4 : 2.2 }) + (g % steg ? "" : F.tx(72, Y(g) + 5, g, { s: 14, a: "start" })); return svg(118, h + (navn ? 22 : 2), u + (navn ? F.tx(56, h + 17, navn, { s: 15 }) : ""), alt, 118); };
// Terningside
const terning = (n, x = 0, y = 0, s = 44) => { const p = { 1: [[1, 1]], 2: [[0, 0], [2, 2]], 3: [[0, 0], [1, 1], [2, 2]], 4: [[0, 0], [2, 0], [0, 2], [2, 2]], 5: [[0, 0], [2, 0], [1, 1], [0, 2], [2, 2]], 6: [[0, 0], [2, 0], [0, 1], [2, 1], [0, 2], [2, 2]] }[n]; return R(x, y, s, s, "#fff", { r: s * .18, k: "#1d1a2f" }) + p.map(([i, j]) => `<circle cx="${rd(x + s * (.25 + i * .25))}" cy="${rd(y + s * (.25 + j * .25))}" r="${rd(s * .085)}" fill="#1d1a2f"/>`).join(""); };
const terninger = (l, { s = 44, maks, alt = "Terninger: " + l.join(", ") } = {}) => svg(l.length * (s + 10) + 4, s + 8, l.map((n, i) => terning(n, 4 + i * (s + 10), 4, s)).join(""), alt, maks || l.length * (s + 10) + 4);
// Lykkehjul med like store felt
const hjul = (felt, { s = 170, navn = false, pil = true, maks = s, alt } = {}) => { const c = s / 2 + 6, n = felt.length, r = s / 2 - 8; let u = ""; felt.forEach((f, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / n, b = a + 2 * Math.PI / n; u += P(`M${c} ${c}L${rd(c + r * Math.cos(a))} ${rd(c + r * Math.sin(a))}A${r} ${r} 0 0 1 ${rd(c + r * Math.cos(b))} ${rd(c + r * Math.sin(b))}z`, f); if (navn) u += F.tx(c + r * .66 * Math.cos((a + b) / 2), c + r * .66 * Math.sin((a + b) / 2) + 6, navn[i], { s: 16, f: "#1d1a2f" }); }); return svg(s + 12, s + 14, u + C(c, c, 7, "#fff") + (pil ? P(`M${c - 9} 2h18l-9 17z`, "ink") : ""), alt || `Lykkehjul med ${n} like store felt`, maks); };
/* ---------- Tegningene i rammen ---------- */
// Værballongen: x, y er knuten nederst, r er radien
const ballong = (r = 70, f = "#f4f1ea") => `<ellipse cx="0" cy="${rd(-r * 1.16)}" rx="${r}" ry="${rd(r * 1.1)}" fill="${f}" stroke="#1d1a2f" stroke-width="2.4"/><path d="M${rd(-r * .62)} ${rd(-r * 1.55)}Q${rd(-r * .5)} ${rd(-r * 1.95)} ${rd(-r * .1)} ${rd(-r * 2.05)}" fill="none" stroke="#fff" stroke-width="${rd(r * .1)}" stroke-linecap="round"/><path d="M${rd(r * .7)} ${rd(-r * .7)}Q${rd(r * .5)} ${rd(-r * .25)} ${rd(r * .12)} ${rd(-r * .13)}" fill="none" stroke="#c9c2b4" stroke-width="${rd(r * .06)}" stroke-linecap="round"/><path d="M0 ${rd(-r * .08)}l${rd(-r * .1)} ${rd(r * .14)}h${rd(r * .2)}z" fill="${f}" stroke="#1d1a2f" stroke-width="2"/>`;
// Fallskjermen sett fra siden, slapp på vei opp (apen = false) eller full av luft
const skjerm = (r = 40, apen = true, l = 60) => { const f = ["#ff7a1a", "#fff", "#ff7a1a", "#fff"]; if (!apen) return P(`M0 0l-9 16l-3 34q12 8 24 0l-3 -34z`, "#ff7a1a", { k: "#1d1a2f" }) + P(`M0 2v52M-5 16l-2 36M5 16l2 36`, "none", { k: "#1d1a2f", w: 1.4 }); let u = ""; for (let i = 0; i < 4; i++) { const a = -r + i * r / 2, b = a + r / 2, h = x => -Math.sqrt(Math.max(0, r * r - x * x)) * .86; u += `<path d="M${rd(a)} 0Q${rd(a * 1.02)} ${rd(h(a * .92) * .72)} 0 ${rd(-r * .86)}Q${rd(b * 1.02)} ${rd(h(b * .92) * .72)} ${rd(b)} 0Q${rd((a + b) / 2)} ${rd(-r * .13)} ${rd(a)} 0z" fill="${f[i]}" stroke="#1d1a2f" stroke-width="1.8" stroke-linejoin="round"/>`; } return u + P(`M${-r} 0L0 ${l}M${-r / 2} 0L0 ${l}M0 0V${l}M${r / 2} 0L0 ${l}M${r} 0L0 ${l}`, "none", { k: "#1d1a2f", w: 1.3 }); };
// Fuglekongen: isoporboksen med kamera. Bredde 60, øverst i midten er (0, 0)
const boks = () => `<path d="M-30 6L-16 -4H44L30 6z" fill="#fff" stroke="#1d1a2f" stroke-width="2.2" stroke-linejoin="round"/><path d="M30 6L44 -4V36L30 46z" fill="#d9dde6" stroke="#1d1a2f" stroke-width="2.2" stroke-linejoin="round"/><rect x="-30" y="6" width="60" height="40" fill="#f6f7fa" stroke="#1d1a2f" stroke-width="2.2"/><circle cx="-12" cy="27" r="10" fill="#3a3f55" stroke="#1d1a2f" stroke-width="2"/><circle cx="-12" cy="27" r="4.6" fill="#8fc3f5"/><path d="M8 32c0 -9 10 -11 14 -7l5 1l-4 3c1 7 -9 10 -15 3l-5 4z" fill="#7fae3a" stroke="#1d1a2f" stroke-width="1.2" stroke-linejoin="round"/><path d="M14 22.6q4 -2.6 8 0" stroke="#ffd23f" stroke-width="2.6" fill="none" stroke-linecap="round"/><circle cx="20" cy="26" r="1" fill="#1d1a2f"/><path d="M36 -1V-18" stroke="#1d1a2f" stroke-width="2"/>`;
// Hele rekka: ballong, snor, fallskjerm, snor, boks. (0, 0) er knuten på ballongen
const rekka = (r, { snor = 26, apen = false, k = 1 } = {}) => ballong(r) + P(`M0 ${r * .06}V${snor}`, "none", { k: "#1d1a2f", w: 1.8 }) + G(0, snor, k, skjerm(26, apen, 40)) + P(`M0 ${snor + 52 * k}V${snor + 52 * k + 26}M0 ${snor + 52 * k + 26}L${-26 * k} ${snor + 52 * k + 34 + 6 * k}M0 ${snor + 52 * k + 26}L${30 * k} ${snor + 52 * k + 34}`, "none", { k: "#1d1a2f", w: 1.8 }) + G(0, snor + 52 * k + 34, k, boks());
const fjell = (B, y, f, h = 60, fro = 1, sno = true) => { const r = tilfeldig(fro), p = [[0, y]]; let x = 0; while (x < B) { x += 26 + r.tall() * 44; p.push([Math.min(B, x), y - h * (.35 + r.tall() * .65)]); x += 22 + r.tall() * 40; p.push([Math.min(B, x), y - h * r.tall() * .3]); } return `<path d="M0 ${y + 90}L${p.map(q => rd(q[0]) + " " + rd(q[1])).join("L")}L${B} ${y + 90}z" fill="${f}"/>` + (sno ? p.map((q, i) => i % 2 && i + 1 < p.length && p[i - 1] ? `<path d="M${rd(q[0])} ${rd(q[1])}L${rd(q[0] + (p[i - 1][0] - q[0]) * .34)} ${rd(q[1] + (p[i - 1][1] - q[1]) * .34)}L${rd(q[0] - 2)} ${rd(q[1] + (y - q[1]) * .2)}L${rd(q[0] + (p[i + 1][0] - q[0]) * .34)} ${rd(q[1] + (p[i + 1][1] - q[1]) * .34)}z" fill="#fff"/>` : "").join("") : ""); };
const himmel = (B, H, id, st = [["0", "#05060f"], [".3", "#101b46"], [".62", "#2f6fc4"], ["1", "#bfe3ff"]]) => `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${st.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient><rect width="${B}" height="${H}" fill="url(#${id})"/>`;
const sky = (x, y, s = 1, f = "#fff") => G(x, y, s, `<path d="M-46 14a16 16 0 0 1 2 -31a24 24 0 0 1 44 -9a19 19 0 0 1 33 12a14 14 0 0 1 4 28z" fill="${f}" stroke="#1d1a2f" stroke-width="2"/>`);
const fly = (x, y, s = 1) => G(x, y, s, `<path d="M-46 2q-4 -14 2 -15l12 10h34q26 0 42 8q-14 9 -42 9h-38q-9 -4 -10 -12z" fill="#fff" stroke="#1d1a2f" stroke-width="2" stroke-linejoin="round"/><path d="M-6 6h22l-20 24h-9z" fill="#d9dde6" stroke="#1d1a2f" stroke-width="2" stroke-linejoin="round"/>`);
// Folk i jakke, sett litt på avstand. (0, 0) er mellom føttene. h/v: hånda [x, y] fra skulderen
const folk = (jakke, haar, { hud = "#e8b48c", v = [-16, 40], h = [16, 40], lue = "", hoyde = 1, langt = false, briller = false } = {}) => G(0, 0, hoyde, `<path d="M-9 -2V-44M9 -2V-44" stroke="#2f3550" stroke-width="13" stroke-linecap="round"/><path d="M-15 0h10M5 0h10" stroke="#1d1a2f" stroke-width="7" stroke-linecap="round"/><path d="M-18 -82L${-18 + v[0]} ${-84 + v[1]}M18 -82L${18 + h[0]} ${-84 + h[1]}" stroke="${jakke}" stroke-width="11" stroke-linecap="round"/><circle cx="${-18 + v[0]}" cy="${-84 + v[1]}" r="6" fill="${hud}"/><circle cx="${18 + h[0]}" cy="${-84 + h[1]}" r="6" fill="${hud}"/><path d="M-20 -40V-80q0 -11 12 -11h16q12 0 12 11v40q-20 8 -40 0z" fill="${jakke}" stroke="#1d1a2f" stroke-width="2"/><path d="M0 -90v50" stroke="#1d1a2f" stroke-width="1.4"/>${langt ? `<path d="M-19 -112q-3 22 -1 32h40q2 -14 -1 -32z" fill="${haar}"/>` : ""}<circle cx="0" cy="-109" r="17" fill="${hud}" stroke="#1d1a2f" stroke-width="2"/><path d="M-18 -109q-2 -21 18 -21t18 21q-6 -11 -18 -11t-18 11z" fill="${haar}" stroke="#1d1a2f" stroke-width="1.6"/>${lue ? `<path d="M-18 -114q0 -20 18 -20t18 20z" fill="${lue}" stroke="#1d1a2f" stroke-width="2"/><path d="M-20 -113h40" stroke="#1d1a2f" stroke-width="6" stroke-linecap="round"/>` : ""}${briller ? `<circle cx="-6" cy="-107" r="5" fill="none" stroke="#1d1a2f" stroke-width="1.6"/><circle cx="6" cy="-107" r="5" fill="none" stroke="#1d1a2f" stroke-width="1.6"/>` : ""}<circle cx="-6" cy="-107" r="1.8" fill="#1d1a2f"/><circle cx="6" cy="-107" r="1.8" fill="#1d1a2f"/><path d="M-4 -100q4 3 8 0" stroke="#1d1a2f" stroke-width="1.6" fill="none" stroke-linecap="round"/>`);
const LAGET = { tuva: o => folk("#d8452f", "#c98b3a", { langt: true, ...o }), idris: o => folk("#2f7ad8", "#241c18", { hud: "#8a5a3a", ...o }), johanne: o => folk("#e9b820", "#5a3a22", { hud: "#f0c6a4", briller: true, ...o }), sander: o => folk("#2f9e57", "#8a5a2c", { hud: "#f2cdb0", ...o }), mei: o => folk("#8b5cf6", "#16131f", { hud: "#efc79a", langt: true, ...o }), bjork: o => folk("#4a5068", "#c9c6cf", { hud: "#eac0a0", hoyde: 1.25, ...o }) };
// Fallskjermen sett ovenfra: farger per felt
const skjermOver = (felt, { s = 220, alt = `Fallskjerm med ${felt.length} like store felt`, maks = s, snorer = true } = {}) => { const c = s / 2, n = felt.length, r = s / 2 - 14; let u = ""; const p = i => [c + r * Math.cos(-Math.PI / 2 + i * 2 * Math.PI / n), c + r * Math.sin(-Math.PI / 2 + i * 2 * Math.PI / n)]; felt.forEach((f, i) => { const a = p(i), b = p(i + 1), m = [c + r * .93 * Math.cos(-Math.PI / 2 + (i + .5) * 2 * Math.PI / n), c + r * .93 * Math.sin(-Math.PI / 2 + (i + .5) * 2 * Math.PI / n)]; u += P(`M${c} ${c}L${rd(a[0])} ${rd(a[1])}Q${rd(m[0])} ${rd(m[1])} ${rd(b[0])} ${rd(b[1])}z`, f || "var(--kort)", { w: 2.4 }); if (snorer) u += C(a[0], a[1], 4, "graa", { w: 1.4 }); }); return svg(s, s, u + C(c, c, 6, "var(--kort)"), alt, maks); };
// En side fra loggboka
const logg = (naar, tekst, hvem) => ({ les: naar, tekst, av: hvem });
const FELLES = { fr, bl, M, FR, O, TX, G, R, P, C, svg, BR, TB, stang, linje, kuler, hundre, tidshopp, gradskive, vinkel, grunnriss, stilt, etapper, termo, terning, terninger, hjul, ballong, skjerm, boks, rekka, fjell, himmel, sky, fly, folk, LAGET, skjermOver, logg, rens };
/* ---------- Forsiden og kapittelbildene ---------- */
const forsiden = () => { const B = 700, H = 730, stj = tilfeldig(5); let u = himmel(B, H, "m5for", [["0", "#04050d"], [".34", "#0a1236"], [".6", "#1f55ac"], [".76", "#8cc4f4"], [".84", "#e6f5ff"], ["1", "#e6f5ff"]]);
  for (let i = 0; i < 46; i++) u += `<circle cx="${rd(stj.tall() * B)}" cy="${rd(stj.tall() * 270)}" r="${rd(.8 + stj.tall() * 1.5)}" fill="#fff" opacity="${rd(.45 + stj.tall() * .5)}"/>`;
  u += `<ellipse cx="350" cy="1510" rx="1400" ry="880" fill="#7fb7e8"/><ellipse cx="350" cy="1524" rx="1400" ry="880" fill="#2c6b8f"/>` + `<clipPath id="m5jord"><ellipse cx="350" cy="1524" rx="1400" ry="880"/></clipPath><g clip-path="url(#m5jord)"><path d="M-10 662q60 -20 120 -2t110 12q50 30 20 70t-90 40h-170z" fill="#5f9150"/><path d="M280 700q70 -36 150 -30t120 -14q90 -20 160 6v110H250q-20 -40 30 -72z" fill="#5f9150"/><path d="M330 712q60 -26 120 -20q-30 18 -60 24t-60 -4zM520 690q60 -20 130 -12q-20 22 -70 26t-60 -14z" fill="#fff" opacity=".9"/><path d="M20 690q40 -14 90 -4q-20 22 -50 20t-40 -16z" fill="#fff" opacity=".9"/></g>`;
  u += [[262, 636, .8], [176, 606, .5], [620, 628, .75], [512, 600, .45]].map(([x, y, s]) => G(x, y, s, `<path d="M-46 14a16 16 0 0 1 2 -31a24 24 0 0 1 44 -9a19 19 0 0 1 33 12a14 14 0 0 1 4 28z" fill="#fff" opacity=".93"/>`)).join("");
  // høydeskala
  const Y = m => 640 - m / 30000 * 420; u += F.linje(74, Y(0), 74, Y(9000), { f: "#1b3f78", b: 3 }) + F.linje(74, Y(9000), 74, Y(30000) - 24, { f: "#fff", b: 3 }) + [0, 5000, 10000, 15000, 20000, 25000, 30000].map(m => F.linje(74, Y(m), m % 10000 ? 86 : 94, Y(m), { f: m < 9000 ? "#1b3f78" : "#fff", b: m % 10000 ? 2 : 3 }) + (m % 10000 ? "" : `<text x="104" y="${rd(Y(m) + 7)}" font-size="21" font-weight="800" fill="${m ? "#fff" : "#1b3f78"}">${tall(m)} m</text>`)).join("");
  u += fly(604, Y(11000), .72) + `<path d="M640 ${Y(11000) - 2}h70" stroke="#fff" stroke-width="5" opacity=".6"/>`;
  u += G(392, 330, 1, ballong(134)) + P("M392 340V372", "none", { k: "#1d1a2f", w: 2.6 }) + G(392, 372, 1.5, skjerm(26, false)) + P("M392 446V478M392 478L350 498M392 478L446 494", "none", { k: "#1d1a2f", w: 2.6 }) + G(388, 490, 1.62, boks());
  return F.svg(B, H, `<clipPath id="m5ram"><rect width="${B}" height="${H}" rx="18"/></clipPath><g clip-path="url(#m5ram)">${u}</g>`, { alt: "Fuglekongen, en hvit isoporboks med kamera, henger under en stor værballong høyt over jorda der himmelen er svart", maks: 900 }); };
const hoydebildet = () => { const B = 640, H = 400, Y = m => 356 - m / 30000 * 232; let u = himmel(B, H, "m5hoy") + fjell(B, 368, "#6f7f94", 34, 4) + `<rect y="372" width="${B}" height="40" fill="#e9eef4"/>`;
  u += F.linje(76, 356, 76, Y(30000) - 14, { f: "#fff", b: 3 }) + [0, 10000, 20000, 30000].map(m => F.linje(76, Y(m), 94, Y(m), { f: "#fff", b: 3 }) + `<text x="68" y="${rd(Y(m) + 6)}" font-size="15" font-weight="800" fill="#fff" text-anchor="end">${tall(m)}</text>`).join("") + `<text x="102" y="${rd(Y(30000) + 5)}" font-size="14" font-weight="700" fill="#fff">meter over havet</text>`;
  const hvit = (x, y, t, a = "start") => `<text x="${x}" y="${rd(y)}" font-size="15" font-weight="700" fill="#fff" text-anchor="${a}">${t}</text>`;
  u += `<path d="M150 356l22 ${rd(Y(2469) - 356)}l22 ${rd(356 - Y(2469))}z" fill="#3d4960" stroke="#fff" stroke-width="1.5"/>` + `<path d="M232 356l46 ${rd(Y(8849) - 356)}l46 ${rd(356 - Y(8849))}z" fill="#3d4960" stroke="#fff" stroke-width="1.5"/><path d="M278 ${rd(Y(8849))}l-12 24l10 -5l8 7l5 -4z" fill="#fff"/>`;
  u += `<g font-size="14" font-weight="700" fill="#0d1836"><text x="172" y="${rd(Y(2469) - 8)}" text-anchor="middle">Galdhøpiggen</text></g>` + hvit(278, Y(8849) - 10, "Mount Everest", "middle") + G(404, Y(11000), .7, fly(0, 0)) + hvit(448, Y(11000) + 4, "rutefly");
  return svg(B, H, `<clipPath id="m5hr"><rect width="${B}" height="${H}" rx="10"/></clipPath><g clip-path="url(#m5hr)">${u}${G(556, Y(30000) - 32, .5, ballong(66))}${G(556, Y(30000) - 32, .5, P("M0 0V30M0 30L-26 46M0 30L34 40", "none", { k: "#fff", w: 2.4 }) + G(0, 40, 1, boks()))}${hvit(526, Y(30000) + 5, "Fuglekongen", "end")}</g>`, "Høydene til Galdhøpiggen, Mount Everest, et rutefly og Fuglekongen på samme skala. Himmelen går fra lyseblå til svart.", 640); };
const ORDLISTA = {
  addisjon: "Pluss. Å legge sammen.", algoritme: "En oppskrift med steg i riktig rekkefølge.", ankomst: "Tidspunktet når buss, tog eller ballong er framme.", areal: "Hvor stor en flate er. Måles for eksempel i cm² eller m².", avgang: "Tidspunktet når bussen eller toget går.",
  "blandet tall": "Et helt tall og en brøk sammen, for eksempel to og en tredel.", brøk: "Et tall skrevet med teller og nevner. Det forteller hvor stor del av en hel vi har.", brøkstrek: "Streken mellom teller og nevner. Den betyr «delt på».", budsjett: "En plan for penger inn og penger ut.", bug: "En feil i et program.",
  celle: "En rute i et regneark. Den har en adresse, for eksempel B3.", desimaltall: "Et tall med komma.", divisjon: "Deling.", faktor: "Et tall som ganges med et annet tall.", fellesnevner: "En nevner som passer til flere brøker, så de får like store biter.", forkorte: "Å dele teller og nevner på samme tall.",
  formel: "En regneoppskrift. I et regneark starter den med =.", gjennomsnitt: "Det hver får hvis alt deles likt. Summen delt på antallet.", grad: "Det vi måler vinkler i (en hel runde er 360 grader). Vi måler også temperatur i grader.", gradskive: "Redskap som måler vinkler.",
  hundredel: "En av hundre like deler. 0,01.", inntekt: "Penger som kommer inn.", kvadratcentimeter: "Arealet av et kvadrat med sider på 1 cm. Skrives cm².", likeverdige: "Brøker som ser ulike ut, men er like mye verdt.", likning: "To uttrykk med likhetstegn mellom, der minst ett tall er ukjent.",
  løkke: "En del av et program som gjentas.", løsning: "Tallet som gjør at en likning stemmer.", median: "Tallet i midten når alle tallene står i rekkefølge.", multiplikasjon: "Ganging.", "negativt tall": "Et tall som er mindre enn null.", nevner: "Tallet under brøkstreken. Det sier hvor mange like deler det er i en hel.",
  omkrets: "Hvor langt det er rundt en figur.", overskudd: "Penger som er igjen når utgiftene er betalt.", overslag: "Å regne omtrent, med runde tall.", prosent: "Av hundre. Skrives %.", regnskap: "En oversikt over penger som virkelig er kommet inn og gått ut.", rest: "Det som blir til overs når en deling ikke går opp.",
  "rett vinkel": "En vinkel på 90 grader, som hjørnet på et ark.", rettferdig: "Et spill er rettferdig når alle har like stor sjanse til å vinne.", sannsynlighet: "Hvor stor sjansen er for at noe skjer. Et tall fra 0 til 1.", "spiss vinkel": "En vinkel som er mindre enn 90 grader.", sporingstabell: "En tabell der du skriver hva som ligger i hver variabel etter hver runde i en løkke.", stambrøk: "En brøk med 1 som teller.",
  strategi: "Måten du velger å løse noe på.", "stump vinkel": "En vinkel mellom 90 og 180 grader.", teller: "Tallet over brøkstreken. Det sier hvor mange deler vi har.", tidel: "En av ti like deler. 0,1.", tidssone: "Et område på jorda der klokka er den samme.", "uekte brøk": "En brøk der telleren er like stor som eller større enn nevneren.",
  underskudd: "Når utgiftene er større enn inntektene.", utfall: "En av tingene som kan skje, for eksempel å få en femmer på terningen.", utgift: "Penger som må betales.", uttrykk: "Tall, bokstaver og regnetegn uten likhetstegn, for eksempel 3x + 2.", utvide: "Å gange teller og nevner med samme tall.",
  variabel: "En bokstav eller et navn som står for et tall. Tallet kan byttes ut.", vilkår: "Noe som er enten sant eller usant, for eksempel høyde > 100."
};
bok("matte-5", {
  navn: "Matte 5", under: "Opp til svart himmel", fag: ["matte"], trinn: 5, sett: ["matte-5"],
  om: "Tretti kilometer over bakken er himmelen svart midt på dagen. Dit skal Fuglekongen, en hvit isoporboks med kamera, hengende under en ballong.\n\nFor å få den opp og finne den igjen må laget regne: Hvor mye tåler ballongen? Hvor stor del av gassen er igjen? Hva koster det? Hvor sannsynlig er det at det blåser? Når må de starte?\n\nI denne boka lærer du brøk skikkelig: som del, som deling og som tall på tallinja, og hvordan du regner med den. Du lærer også smarte måter å regne med store tall på, desimaltall og prosent, likninger, figurer og mål, regneark, sjanse, tid og programmering. Hver metode er forklart med tegninger, så du ser hvorfor den virker. Det er oppgaver på fem nivåer, spill, fasit og ordliste.",
  forside: forsiden, ord: ORDLISTA,
  bruk: "Boka følger et prosjekt på 60 dager. Et lag på fem femteklassinger skal sende en boks med kamera opp under en ballong. Hvert kapittel begynner med en side fra loggboka deres og slutter med et sjekkpunkt. Laget og boksen er funnet på, men slike ballonger sendes opp på ordentlig hver dag, og tallene om lufta stemmer.\n\nHver del starter med en forklaring. Les den rolig, og se nøye på tegningene og eksemplene. Ha blyant og papir ved siden av deg. Løs så oppgavene. Begynn med de letteste, og gå videre når det sitter.\n\nSvarene står i fasiten bakerst. Prøv alltid selv før du ser etter. Er svaret en brøk, kan du ha skrevet den på en annen måte enn fasiten og likevel ha rett. $\\frac{2}{4}$ er like mye som $\\frac{1}{2}$. Skjønner du ikke hvorfor svaret er riktig, går du tilbake til eksemplet.\n\nPå skuff.no/skolen finner du mange flere oppgaver til hver del."
}, () => rens([

/* ==================== 1 HELE TALL OG STRATEGIER ==================== */
{ navn: "Hele tall og strategier", f: hoydebildet(),
  laer: ["Lese store tall, runde av og gjøre overslag", "Regne smart i hodet og forklare hvordan du tenker", "Gange og dele store tall, og forstå hvorfor metodene virker", "Finne ut hva resten i et delestykke betyr", "Regne skriftlig og oppdage når et svar er galt", "Bruke tall under null"],
  inn: [
    logg("Loggbok, 60 dager igjen", `I dag satte Bjørk en hvit isoporboks på bordet. Den er omtrent som en stor skoeske.

«Den skal opp til 30 000 meter,» sa hun. «Med kamera.»

Idris lo. Bjørk lo ikke. Hun har sluppet værballonger på Jan Mayen i mange år, og hun vet hva hun snakker om. En ballong med gass løfter boksen. Jo høyere den kommer, jo større blir ballongen, og til slutt sprekker den. Så daler boksen ned i fallskjerm. Da gjelder det å finne den igjen.

Mei spurte hva som er der oppe. «Nesten ingenting,» sa Bjørk. «Det er det som er så fint. Himmelen er svart midt på dagen.»

Vi sender opp lørdag 24. april klokka 10.00. Hvis vi rekker det.`, "Skrevet av Johanne, som fører loggen. Resten av laget er Tuva, Idris, Sander og Mei."),
    `Boksen trengte et navn. Sander kom på en gammel fabel: Fuglene skulle ha en konge, og det skulle bli den som fløy høyest. Ørna steg over alle de andre. Men i fjærene hennes hadde den minste fuglen gjemt seg, og da ørna ikke orket mer, fløy den ut og litt til. Siden har den hett **fuglekongen**. Den er Europas minste fugl og veier 5–6 gram.

En liten ting som kommer høyest fordi den sitter på med noe stort. Så da heter boksen det.

Laget har mye å finne ut før de slipper taket i snora. Nesten alt er regning. Dette vet de fra første dag:`,
    { tab: [["Fuglekongen", ""], ["Høyden vi vil nå", "30 000 m"], ["Fart oppover", "300 m i minuttet"], ["Alt under ballongen kan veie", "1200 g"], ["Kaldeste lag på veien", "omtrent −57 °C"], ["Dager til oppskyting", "60"]], t: "Faktaarket på veggen. Du får bruk for tallene flere ganger." }
  ],
  del: [
  { navn: "Store tall og avrunding", ferd: ["m5-store-tall"], km: "KM13268", antall: 1, inn: [
    `Tretti tusen meter. Er det mye? Galdhøpiggen er 2469 meter. Mount Everest er 8849 meter. Et rutefly holder omtrent 11 000 meter. Fuglekongen skal nesten tre ganger så høyt som flyet.

For å snakke om slike tall må vi vite hva hvert siffer er verdt. I loggen fra en av ballongene Bjørk slapp på Jan Mayen, står det at den nådde 28 457 meter. Sånn er det bygd opp:`,
    { tab: [["Titusener", "Tusener", "Hundrere", "Tiere", "Enere"], ["2", "8", "4", "5", "7"], ["20 000", "8000", "400", "50", "7"]], t: "20 000 + 8000 + 400 + 50 + 7 = 28 457" },
    `Hver plass er verdt **ti ganger så mye** som plassen til høyre for seg. Derfor kan vi skrive så store tall vi vil med bare ti sifre. Vi trenger ikke nye tegn, bare flere plasser.

Mellomrommet deler tallet i grupper på tre. Les det som står foran mellomrommet først, og si «tusen»: tjueåtte tusen, fire hundre og femtisju. Er det to mellomrom, kommer millionene først: 5 600 000 er fem millioner seks hundre tusen. Omtrent så mange bor det i Norge (2026).`,
    { eks: "Skriv tallet «førti tusen og sekstito» med siffer.", los: ["Førti tusen er 40 000. Foran mellomrommet står altså 40.", "Etter mellomrommet skal det alltid være **tre** sifre. Sekstito har bare to, så hundrerplassen må få en null: 062.", "Svaret er **40 062**. Uten nullen ville det blitt 4062, og det er ti ganger for lite."] },
    `### Å runde av er å finne en nabo

Avisa vil skrive om prosjektet. Journalisten spør hvor høyt ballongen til Bjørk kom. Ingen vil lese «28 457 meter». De vil ha et rundt tall i nærheten.

Skal vi runde av til nærmeste tusen, må vi vite hvilke to hele tusen tallet ligger mellom, og hvem av dem det er nærmest:`,
    { f: linje({ fra: 28, til: 29, n: 10, b: 480, heltall: v => tall(v * 1000), merk: [[28.457, "28 457"], [28.5, "28 500", "graa", "ned"]], alt: "Tallinje fra 28 000 til 29 000 der 28 457 ligger rett før midten" }), t: "Midten er 28 500. Tallet vårt ligger før midten, så 28 000 er nærmest." },
    `Det er alt avrunding er. Men du slipper å tegne linja hver gang. Se på **sifferet rett til høyre** for plassen du runder av til. Det sier hvilken side av midten du er på.`,
    { regel: `Finn plassen du skal runde av til. Se på sifferet rett til høyre for den.

- 0, 1, 2, 3 eller 4: rund **ned**
- 5, 6, 7, 8 eller 9: rund **opp**

Alle plassene etter blir null. Tegnet ≈ betyr «omtrent lik».`, navn: "Slik runder du av" },
    { eks: "Rund av 28 457 til nærmeste tier, hundrer, tusen og titusen.", los: ["**Tier:** 5 står på tierplassen, og til høyre står 7. Opp: 28 457 ≈ **28 460**.", "**Hundrer:** Til høyre for 4 står 5. Opp: 28 457 ≈ **28 500**.", "**Tusen:** Til høyre for 8 står 4. Ned: 28 457 ≈ **28 000**.", "**Titusen:** Til høyre for 2 står 8. Opp: 28 457 ≈ **30 000**."] },
    { tenk: "Fem er akkurat midt mellom 0 og 10. Hvorfor runder vi opp da, og ikke ned?", svar: "Det er noe folk er blitt enige om, så alle gjør likt. Det har også en fordel: Står det 5 på hundrerplassen, kommer det som regel noe etterpå (som i 28 512), og da er tallet over midten." },
    { feil: "2449 til nærmeste tusen: «Først 2450, så 2500, og så 3000.»", rett: "Rund av **én gang**, fra tallet du startet med. Sifferet til høyre for tusenplassen er 4, så 2449 ≈ **2000**. Hver gang du runder av, flytter du deg litt. Gjør du det i flere hopp, kan du ende på feil side av midten.", f: linje({ fra: 2, til: 3, n: 10, b: 440, heltall: v => tall(v * 1000), merk: [[2.449, "2449"]], alt: "2449 ligger nærmere 2000 enn 3000" }) },
    `### Overslag

Sander skal gange 7 · 389. Før han regner, tenker han: 389 er nesten 400, og 7 · 400 = 2800. Svaret må altså ligge rett under 2800. Det kalles et **overslag**. Det tar to sekunder, og det avslører de verste feilene.`,
    { eks: `En idrettsklubb har kjøpt utstyr for 398 kr, 1249 kr og 612 kr. Kassereren skriver 2859 kr i regnskapet. Kan det stemme?`, los: ["Rund av hvert tall til nærmeste hundrer: 400 + 1200 + 600.", "Overslaget er 2200 kr.", "2859 er over 600 kroner for mye. Så stort avvik kan ikke komme av avrundingen.", "Riktig svar er 398 + 1249 + 612 = **2259 kr**. Kassereren hadde skrevet feil siffer på hundrerplassen."] },
    `I ganging og deling velger du de runde tallene som gjør stykket lett. 6980 : 68 er omtrent 7000 : 70 = 100. Det gjør ingenting at 68 ble til 70, så lenge du vet at svaret bare er omtrent riktig.`,
    { snakk: `Når er et omtrentlig tall godt nok, og når er det farlig? Snakk om disse:

- hvor mye boksen veier, når grensa er 1200 gram
- hvor mange som så på oppskytingen
- hvor mange meter snor vi trenger
- hvor mange kroner som står på kontoen

Finn ett eksempel til av hver sort.`, navn: "Omtrent eller nøyaktig?" },
    { gjor: `Dere er to. Hver av dere skriver et hemmelig femsifret tall.

1. Den ene sier hva sitt tall blir når det er rundet av til nærmeste **titusen**. Den andre sier det minste og det største tallet det kan være.
2. Så får motspilleren vite hva det blir til nærmeste **tusen**, og sier minst og størst en gang til.
3. Fortsett med hundrer og tier. Hvor mange tall er det igjen å velge mellom til slutt?

Bytt roller.`, navn: "Hva kan tallet være?" }
  ], oppg: [
    O(1, "Hva er sifferet 7 verdt i hvert av tallene? a) 7350 b) 74 021 c) 18 730 d) 90 007", "a) 7000 b) 70 000 c) 700 d) 7"),
    O(2, "Skriv med siffer. a) tolv tusen og fem b) seksti tusen fire hundre c) to millioner tre hundre tusen", "a) 12 005 b) 60 400 c) 2 300 000"),
    O(2, "Ballongen er på 16 382 meter. Hva blir det når du runder av? a) til nærmeste hundrer b) til nærmeste tusen c) til nærmeste titusen", "a) 16 400 b) 16 000 c) 20 000"),
    O(3, "Gjør et overslag først. Bruk det til å finne det ene svaret som kan stemme. a) 612 + 389 + 204: 805, 1205 eller 2205 b) 49 · 31: 1519, 159 eller 15 190 c) 8910 : 9: 99, 990 eller 9900", "a) 1205 (omtrent 600 + 400 + 200) b) 1519 (omtrent 50 · 30 = 1500) c) 990 (omtrent 9000 : 9 = 1000)"),
    O(4, "Journalisten skriver at 13 000 mennesker har sett filmen fra Jan Mayen. Tallet er rundet av til nærmeste tusen. Hva er det minste og det største tallet det kan ha vært?", "Minst 12 500 og størst 13 499."),
    O(4, "Finn feilen. Elias runder av 39 962 til nærmeste hundrer og får 39 900. Hva skulle det blitt, og hva tror du Elias gjorde?", "40 000. Til høyre for hundrerplassen står 6, så det skal rundes opp. Ni hundrere og én til er ti hundrere, og da blir det en ny tusener og en ny titusener. Elias rundet ned."),
    O(5, "Bruk sifrene 1, 3, 5, 8 og 9 én gang hver. a) Lag tallet som er nærmest 40 000. b) Lag et tall som blir 60 000 når det rundes av til nærmeste titusen, og 59 000 når det rundes av til nærmeste tusen. c) Hvor mange tall finnes det som passer i b?", "a) 39 851 (det er 149 fra 40 000, og 51 389 er mye lenger unna). b) For eksempel 58 913 eller 59 138. c) Seks: 59 138, 59 183, 59 318 og 59 381 (hundreren er under 5, så det rundes ned), og 58 913 og 58 931 (hundreren er 9, så det rundes opp).")
  ] },

  { navn: "Smarte måter å regne på", ferd: ["m5-hode"], km: "KM13268", antall: [1, 1, 1, 0, 1], inn: [
    `Alt som henger under ballongen, kan veie 1200 gram. Kameraet, datamaskinen, radiosenderen og en bit tape veier 398 gram. Hvor mye er det igjen til boks, fallskjerm, snor og batterier?

Tre på laget regnet i hodet, og alle fikk 802. Men de tenkte helt ulikt.`,
    { tab: [["Hvem", "Slik tenkte de"], ["Tuva", "398 opp til 400 er 2. Fra 400 til 1200 er 800. Til sammen 802."], ["Idris", "1200 − 400 = 800. Jeg tok bort 2 for mye, så jeg legger dem til igjen: 802."], ["Mei", "Jeg legger til 2 på begge tallene. 1202 − 400 = 802."]] },
    `Måten du tenker på, kaller vi en **strategi**. Ingen strategi er best til alt. Poenget er å se på tallene *før* du begynner, og velge det som gjør akkurat dette stykket lett.

### Rund av og rett opp

364 − 199. Å ta bort 199 er tungvint, å ta bort 200 er lett. Men da har vi tatt bort 1 for mye, og den må vi gi tilbake.`,
    { f: svg(480, 142, F.linje(14, 98, 466, 98, { b: 2.6 }) + [[90, "164"], [138, "165"], [420, "364"]].map(([x, t]) => F.linje(x, 89, x, 107, { b: 3 }) + F.tx(x, 130, t, { s: 17 })).join("") + P("M420 88C420 32 96 32 91 82", "none", { k: "bla", w: 3 }) + P("M85 74L91 85L98 75", "none", { k: "bla", w: 3 }) + F.tx(268, 32, "− 200", { s: 17, f: "bla" }) + F.bue(92, 88, 136, 88, 24, { f: "rod" }) + F.tx(152, 74, "+ 1", { s: 17, f: "rod" }), "Et langt hopp tilbake fra 364 til 164, og et lite hopp fram til 165", 480), t: "Først et langt hopp tilbake til 164, så ett lite hopp fram til 165. (Hoppet på 1 er tegnet for langt. Ellers ville du ikke sett det.)" },
    { feil: "364 − 199: «364 − 200 = 164. Og så trekker jeg fra 1: 163.»", rett: "Spør deg selv: Tok jeg bort **for mye** eller **for lite**? 200 er mer enn 199, så vi tok bort 1 for mye. Da skal den legges til: 164 + 1 = **165**." },
    `### Flytt litt fra det ene til det andre

I **pluss** kan du flytte fra det ene tallet til det andre. 198 + 47: Gi 2 fra 47 til 198, så blir det 200 + 45 = 245. Ingenting er blitt borte, det har bare byttet plass.

I **minus** er det annerledes. Der er svaret *avstanden* mellom tallene, og da må begge flyttes **samme vei**. 503 − 198 er like mye som 505 − 200 = 305. Tenk på to venner på en vei: Går begge to skritt fram, er det like langt mellom dem.`,
    { rad: [{ f: svg(300, 96, R(10, 34, 172, 34, "bla", { o: .5 }) + R(182, 34, 26, 34, "rod", { o: .75 }) + R(208, 34, 82, 34, "oransje", { o: .5 }) + TX(96, 57, "198") + TX(195, 57, "2") + TX(249, 57, "45") + F.bue(195, 32, 150, 32, 20) + TX(110, 88, "blir 200", { s: 14 }) + TX(249, 88, "blir 45", { s: 14 }), "198 pluss 47. Biten på 2 flyttes fra 47 til 198.", 300), t: "**Pluss:** flytt en bit. 198 + 47 = 200 + 45" }, { f: svg(300, 96, F.linje(10, 60, 290, 60, { b: 2.4 }) + [[50, "198", "bla"], [230, "503", "bla"], [70, "200", "rod"], [250, "505", "rod"]].map(([x, t, f], i) => C(x, 60, 6, f) + TX(x, i < 2 ? 86 : 30, t, { s: 15, f })).join("") + P("M50 44H230", "none", { k: "bla", w: 0 }) + F.linje(70, 42, 250, 42, { f: "rod", b: 2.4 }) + F.linje(50, 66, 230, 66, { f: "bla", b: 2.4 }), "Avstanden fra 198 til 503 er like lang som fra 200 til 505", 300), t: "**Minus:** flytt begge like langt. 503 − 198 = 505 − 200" }] },
    `### Tell oppover

Er tallene nær hverandre, er det raskest å gå fra det minste til det største. 503 − 487: Fra 487 til 500 er 13, og så er det 3 til. Forskjellen er 13 + 3 = 16. Slik får du også igjen penger i en butikk der kassa er gått i stykker.

### Doble og halver

35 · 12 ser vanskelig ut. Men tenk på et rektangel som er 35 bredt og 12 høyt. Klipp det i to på midten, og legg den nederste halvdelen ved siden av. Nå er det 70 bredt og 6 høyt. Like mange ruter, og 70 · 6 = 420 kan du i hodet.`,
    { f: svg(520, 176, R(10, 30, 175, 60, "bla", { o: .45 }) + R(10, 90, 175, 60, "oransje", { o: .55 }) + TX(97, 22, "35") + TX(200, 65, "6", { a: "start" }) + TX(200, 125, "6", { a: "start" }) + F.linje(4, 90, 191, 90, { f: "rod", b: 2.4, stiplet: true }) + F.linje(222, 90, 246, 90, { b: 3, pil: true }) + R(256, 60, 122, 42, "bla", { o: .45 }) + R(378, 60, 122, 42, "oransje", { o: .55 }) + TX(378, 48, "70") + TX(508, 87, "6", { a: "start" }) + TX(97, 170, "35 · 12", { s: 15 }) + TX(378, 126, "70 · 6 = 420", { s: 15 }), "Et rektangel på 35 ganger 12 klippes i to og blir et rektangel på 70 ganger 6", 500), t: "Dobbelt så bredt, halvparten så høyt. Arealet er det samme." },
    { eks: "Regn ut 25 · 16 i hodet.", los: ["16 kan halveres mange ganger, så her er doble og halvere smart.", "25 · 16 = 50 · 8", "Gjør det en gang til: 50 · 8 = 100 · 4", "100 · 4 = **400**"] },
    `### Del opp

6 · 47 er 6 rader med 47. Hver rad er 40 og 7. Da er det 6 · 40 og 6 · 7: 240 + 42 = 282.

Du kan også dele opp til noe som er *litt for mye*: 6 · 47 = 6 · 50 − 6 · 3 = 300 − 18 = 282.`,
    { tab: [["Når du ser …", "kan du …", "Eksempel"], ["et tall nær en hundrer", "runde av og rette opp", "840 − 297 = 840 − 300 + 3 = 543"], ["to tall nær hverandre i minus", "telle oppover", "1004 − 988 = 12 + 4 = 16"], ["et partall i et gangestykke", "doble og halvere", "15 · 18 = 30 · 9 = 270"], ["et ensifret tall ganger noe stort", "dele opp", "7 · 68 = 420 + 56 = 476"]], t: "Se på tallene først. Så velger du." },
    { tenk: "Kan du doble og halvere i et delestykke også? Prøv: Er 300 : 12 det samme som 600 : 6? Eller er det det samme som 150 : 6?", svar: "300 : 12 = 25. 600 : 6 = 100, så det er galt. Men 150 : 6 = 25. I deling må du gjøre **det samme** med begge tallene: halvparten så mange boller på halvparten så mange folk gir like mye til hver." },
    { gjor: `Skriv 18 · 5 midt på et stort ark. Dere er to eller flere. Finn så mange ulike måter å regne det ut på som dere klarer, og tegn eller skriv hver av dem. Fire er bra. Seks er veldig bra.

Gjør det samme med 1000 − 636.

Hvilken måte ville du lært bort til en som synes matte er vanskelig? Hvorfor den?`, navn: "Hvor mange veier finnes det?" }
  ], oppg: [
    O(1, "Regn i hodet. a) 67 + 99 b) 250 − 98 c) 5 · 24 d) 302 − 295", "a) 166 b) 152 c) 120 d) 7"),
    O(2, "Fyll inn tallene som mangler. a) 298 + 56 = 300 + ___ b) 604 − 398 = 606 − ___ c) 45 · 8 = 90 · ___ d) 6 · 39 = 6 · 40 − ___", "a) 54 b) 400 c) 4 d) 6"),
    O(3, "Hvilken strategi vil du bruke, og hva blir svaret? a) 2003 − 1996 b) 35 · 14 c) 756 − 399 d) 8 · 75", "For eksempel: a) telle oppover, 7 b) doble og halvere, 70 · 7 = 490 c) runde av og rette opp, 356 + 1 = 357 d) doble og halvere, 4 · 150 = 600"),
    O(3, "Forklar for en som ikke har lest boka, hvorfor du må legge til 2 når du regner 540 − 198 som 540 − 200. Bruk gjerne penger som eksempel.", "For eksempel: Du skal betale 198 kroner og gir fra deg 200. Da har du gitt 2 kroner for mye, og de får du tilbake. 540 − 200 + 2 = 342.", { linjer: 3 }),
    O(4, "Finn feilen, og regn riktig. a) 199 · 4 = 200 · 4 − 1 = 799 b) 25 · 24 = 50 · 48 = 2400", "a) Det er tatt med 1 for mye **fire ganger**: 800 − 4 = 796. b) Begge tallene er doblet. Det ene må halveres: 50 · 12 = 600."),
    O(5, "a) 48 · 25 kan gjøres om til noe · 100. Hva blir det? b) Lag tre andre gangestykker som blir lette på samme måte. c) Hvorfor virker det ikke like godt med 47 · 25?", "a) 48 · 25 = 24 · 50 = 12 · 100 = 1200. b) For eksempel 16 · 25, 36 · 25 og 12 · 75 (= 3 · 300). c) 47 er et oddetall, så halvparten er ikke et helt tall. Men du kan regne 48 · 25 − 25 = 1175.")
  ] },

  { navn: "Gange store tall", ferd: ["m5-gange"], km: "KM13268", antall: 1, inn: [
    `Tuva har bestilt ei isoporplate til boksen. Den er 34 cm lang og 26 cm bred. Hvor stor er flaten, målt i små kvadrater på 1 cm?

Det er 26 rader med 34 i hver, altså 34 · 26. Ingen orker å telle. Men vi kan dele plata der tallene er lette: 34 er 30 og 4. 26 er 20 og 6.`,
    { f: F.areal([30, 4], [20, 6], { d: 0 }), t: "Fire biter. Hver av dem kan du regne ut i hodet." },
    `Legg sammen de fire bitene: 600 + 80 + 180 + 24 = **884**. Plata er 884 kvadratcentimeter.

Hvorfor virker det? Fordi bitene til sammen dekker hele plata, uten hull og uten at noe ligger dobbelt. Alt som finnes av gangemetoder med store tall, er egentlig denne tegningen.`,
    { feil: "34 · 26: «30 · 20 = 600 og 4 · 6 = 24. Til sammen 624.»", rett: "Da har du regnet ut to av bitene og glemt de to andre: 4 · 20 = 80 og 30 · 6 = 180. Hver del av det ene tallet skal møte **hver** del av det andre. Riktig: 600 + 80 + 180 + 24 = **884**.", f: F.areal([30, 4], [20, 6], { d: 0, vis: (x, y) => x * y === 600 || x * y === 24 ? tall(x * y) : "glemt!" }).replace("Arealmodell", "Arealmodell der to av fire biter er glemt") },
    `### Samme sak på to linjer

Du slipper å tegne. Gang hele det første tallet med enerne, så med tierne, og legg sammen.`,
    { f: stilt(["34 · 26", "204", "680", "884"], { strek: [0, 2], noter: { 1: "34 · 6   (de to nederste bitene)", 2: "34 · 20   (de to øverste)", 3: "legg sammen" }, farger: { 1: "bla", 2: "oransje", 3: "gronn" }, alt: "34 ganger 26 stilt opp med to linjer: 204 og 680, til sammen 884", maks: 420 }), t: "Den nederste raden på tegningen er 204, den øverste er 680." },
    `### Nuller bakerst

30 · 40 er 3 tiere ganger 4 tiere. Skriv det ut, og bytt om på rekkefølgen: 3 · 10 · 4 · 10 = 3 · 4 · 10 · 10 = 12 · 100 = 1200. Derfor kan du gange sifrene først og sette på nullene til slutt.

Ballongen stiger 300 meter i minuttet. På 40 minutter blir det 300 · 40. Tolv, og så tre nuller: 12 000 meter.`,
    { feil: "50 · 40 = 200. «5 · 4 er 20, og det skal være to nuller. Det er to nuller i 200.»", rett: "Nullen i 20 kommer fra 5 · 4 og teller ikke med. Først 20, og *så* to nuller: **2000**. Et overslag hjelper også: 50 · 4 er alene 200, og 40 er ti ganger så mye som 4." },
    { eks: "Datamaskinen måler temperaturen 15 ganger i minuttet. Turen varer i 150 minutter. Hvor mange målinger blir det?", los: ["Vi skal regne ut 15 · 150. Overslag: 15 · 100 = 1500 og 15 · 200 = 3000, så svaret ligger midt mellom.", "Del opp 150 i 100 og 50: 15 · 100 = 1500 og 15 · 50 = 750.", "1500 + 750 = **2250 målinger**. Det passer med overslaget."] },
    { eks: "Regn ut 128 · 23.", f: F.areal([100, 20, 8], [20, 3], { d: 0 }), los: ["Nå har det ene tallet tre sifre, og vi får seks biter i stedet for fire.", "Øverste rad: 2000 + 400 + 160 = 2560. Nederste rad: 300 + 60 + 24 = 384.", "2560 + 384 = **2944**", "Overslag: 130 · 20 = 2600. Vi rundet av 23 til 20, så svaret skal være litt større. Det er det."] },
    `### Ganging går foran pluss

Se på 6 · 40 + 6 · 7. Regner du fra venstre mot høyre uten å tenke, får du 240 + 6 = 246, og så 246 · 7. Det er helt galt. **Ganging og deling regnes alltid ut før pluss og minus.** Tenk på det som ferdige pakker: Seks pakker med 40 og seks pakker med 7. Pakkene må være klare før du kan telle dem sammen.

Vil du at noe skal regnes først likevel, setter du **parentes**: 6 · (40 + 7) = 6 · 47.`,
    { eks: "Regn ut. a) 20 − 3 · 4 b) (20 − 3) · 4", los: ["I a må gangingen gjøres først: 3 · 4 = 12. Så 20 − 12 = **8**.", "I b står det en parentes. Den tar vi først: 20 − 3 = 17. Så 17 · 4 = **68**.", "De samme tallene og tegnene, men to helt ulike svar. Derfor trenger vi en regel alle følger."] },
    { tenk: "Leila har 19 · 21 på et kort og 20 · 20 på et annet. Hun mener at de må være like, for «den ene er én mindre, og den andre er én større». Regn ut. Hvor mye skiller?", svar: "19 · 21 = 399, og 20 · 20 = 400. Det skiller 1. Tar du bort en rad på 20 og legger til en kolonne på 19, mister du 1 rute." },
    { gjor: `Dere trenger fire terninger, blyant og papir.

1. Kast alle fire terningene. Sett sammen øynene til to tosifrede tall. Kaster du 2, 3, 5 og 6, kan du velge for eksempel 23 og 56, eller 36 og 25.
2. Gang tallene. Du kan bare velge én gang, så gjør et overslag først.
3. Den som kommer nærmest **1000**, får ett poeng. Spill til fem.

Prøv også med 2000 som mål.`, navn: "Spill: Nærmest 1000", f: terninger([2, 3, 5, 6]) }
  ], oppg: [
    O(1, "Tegn et rektangel for hvert stykke, del det i to, og regn ut. a) 7 · 26 b) 4 · 58", "a) 140 + 42 = 182 b) 200 + 32 = 232"),
    O(1, "Regn ut. a) 60 · 70 b) 300 · 8 c) 20 · 500 d) 90 · 90", "a) 4200 b) 2400 c) 10 000 d) 8100"),
    O(2, "Fyll ut de fire bitene, og finn svaret på 45 · 32.", "40 · 30 = 1200, 5 · 30 = 150, 40 · 2 = 80 og 5 · 2 = 10. Til sammen 1440.", { f: F.areal([40, 5], [30, 2], { d: 0, vis: () => "" }) }),
    O(3, "Ballongen stiger 300 meter i minuttet. Hvor høyt er den? a) etter 9 minutter b) etter 25 minutter c) etter 1 time og 12 minutter", "a) 2700 m b) 7500 m c) 72 minutter: 21 600 m"),
    O(3, "Regn ut. a) 5 + 3 · 6 b) 40 − 12 : 4 c) (5 + 3) · 6 d) 7 · 8 − 6 · 5", "a) 23 b) 37 c) 48 d) 56 − 30 = 26"),
    O(4, "Snora mellom boksen og fallskjermen lages av 12 tynne tråder. Hver tråd er 185 cm. a) Hvor mange centimeter tråd trengs? b) Snella har 25 meter. Rekker det? Hvor mye blir til overs eller mangler?", "a) 12 · 185 = 2220 cm b) 25 m er 2500 cm. Det rekker, og 280 cm blir til overs."),
    O(5, "Bruk sifrene 1, 2, 3 og 4 én gang hver, og lag et stykke med to tosifrede tall som ganges. a) Finn det største svaret du kan få. b) Finn det minste. c) Hva er lurt å tenke på når du skal gjøre svaret stort?", "a) 41 · 32 = 1312 b) 13 · 24 = 312 c) De største sifrene må stå på tierplassene. Da er det bare to stykker å velge mellom, og 41 · 32 er litt mer enn 42 · 31 = 1302.")
  ] },

  { navn: "Dele og tolke resten", ferd: ["m5-dele"], km: "KM13268", antall: 1, inn: [
    `En kinosøndag i gymsalen skal gi penger til prosjektet. Det kommer 137 gjester, og stolene settes i rader med 6. Hvor mange rader må Sander sette fram?

Vi spør: Hvor mange seksere er det i 137? Å telle opp 6, 12, 18 … tar lang tid. Ta heller en **stor bit** du kjenner først. Ti rader er 60 stoler, tjue rader er 120.`,
    { f: etapper(137, 6, [[20, 120], [2, 12]], { maks: 260 }), t: "20 rader bruker opp 120. Da er det 17 igjen, og det blir 2 rader til. 5 gjester står uten stol." },
    `Vi skriver 137 : 6 = 22 rest 5. **Resten** er det som blir til overs når det ikke går opp. Den er alltid mindre enn tallet vi deler på. Hadde det vært 6 til overs, kunne vi jo fylt en rad til.

Men 22 er ikke svaret på spørsmålet! Fem gjester mangler stol. Sander må sette fram **23 rader**.

### Resten betyr ulike ting

Regnestykket 26 : 4 er alltid 6 rest 2. Men se hva det blir til:`,
    { tab: [["Spørsmål", "Hva gjør vi med resten?", "Svar"], ["26 barn skal kjøres i biler med plass til 4. Hvor mange biler?", "De to siste må også fram. **Rund opp.**", "7 biler"], ["Et merke koster 4 kr. Hvor mange får du for 26 kr?", "To kroner er ikke nok til et merke. **Rund ned.**", "6 merker"], ["26 kr deles likt på 4 barn. Hvor mye får hver?", "To kroner kan deles videre. **Del resten også.**", "6 kr og 50 øre"], ["26 flagg henges opp 4 og 4. Hvor mange er det på den siste snora?", "Det er **resten selv** vi spør om.", "2 flagg"]], t: "Samme delestykke, fire ulike svar. Det er historien som bestemmer." },
    { regel: `1. Regn ut delestykket med rest.
2. Les spørsmålet en gang til.
3. Bestem: Skal svaret rundes opp, rundes ned, deles videre, eller er det resten det spørres om?`, navn: "Når det ikke går opp" },
    `### Del opp tallet

Når tallet er stort, kan du dele det opp i biter som er lette å dele. 96 : 4: 96 er 80 og 16. Åttiseksten er ikke noe tall, men 80 : 4 = 20 og 16 : 4 = 4 er greit. Til sammen 24.

Du velger bitene selv. 96 er også 100 − 4, og 100 : 4 − 4 : 4 = 25 − 1 = 24.

En annen vei er å **halvere flere ganger**. Å dele på 4 er å halvere to ganger: 96 → 48 → 24. Å dele på 8 er å halvere tre ganger: 200 → 100 → 50 → 25.`,
    { f: svg(480, 106, R(10, 34, 367, 40, "bla", { o: .45 }) + R(377, 34, 73, 40, "oransje", { o: .55 }) + [1, 2, 3].map(i => F.linje(10 + i * 91.75, 34, 10 + i * 91.75, 74, { b: 1.4 })).join("") + [1, 2, 3].map(i => F.linje(377 + i * 18.25, 34, 377 + i * 18.25, 74, { b: 1.4 })).join("") + TX(193, 24, "80") + TX(413, 24, "16") + [0, 1, 2, 3].map(i => TX(56 + i * 91.75, 60, "20")).join("") + [0, 1, 2, 3].map(i => TX(386 + i * 18.25, 60, "4", { s: 14 })).join("") + TX(230, 98, "Hver får én bit på 20 og én på 4", { s: 14 }), "En stang på 96 delt i 80 og 16. Begge delene er delt i fire.", 470) },
    { eks: "324 : 6", los: ["Finn et tall i nærheten som er lett å dele på 6. 300 er lett, for 30 : 6 = 5, så 300 : 6 = 50.", "Det er 24 igjen: 24 : 6 = 4.", "50 + 4 = **54**", "Sjekk ved å gange tilbake: 54 · 6 = 300 + 24 = 324. Det stemmer."] },
    { eks: "Laget har 100 batterier. Hver radiosender trenger 6. Hvor mange sendere kan få batterier, og hvor mange batterier blir det til overs?", los: ["100 er 60 + 40. 60 : 6 = 10. 40 : 6 = 6 rest 4.", "100 : 6 = 16 rest 4. Det blir **16 sendere** og **4 batterier** til overs.", "Sjekk: 16 · 6 + 4 = 96 + 4 = 100."] },
    { feil: "612 : 6 = 12. «6 : 6 = 1, og 12 : 6 = 2. Altså 12.»", rett: "Sekseren i 612 er seks **hundre**. 600 : 6 = 100, og 12 : 6 = 2. Svaret er 102. Det mangler en null på tierplassen. Gang tilbake, så ser du det straks: 12 · 6 er bare 72." },
    { tenk: "Du deler et tall på 5 og får rest. Hvilke rester er mulige? Og hva kan du si om tallet hvis resten er 0?", svar: "Resten kan være 0, 1, 2, 3 eller 4. Er den 0, går 5 opp i tallet, og da slutter tallet på 0 eller 5." },
    { visste: "Tidligere lærte mange en regel for deling på 9: Legg sammen sifrene i tallet. Går 9 opp i summen, går 9 opp i tallet også. 738: 7 + 3 + 8 = 18, og 18 går opp i ni-gangen. Altså går 738 : 9 opp, og svaret er 82. Regelen virker for 3 også.", navn: "Triks med ni" },
    { gjor: `Dere er to og trenger én terning. Start på 100 hver.

Kast terningen. Del tallet du har, på det terningen viser, og skriv ned **resten**. Trekk resten fra tallet ditt, og send terningen videre. Får du 5 på 98, er resten 3, og du går ned til 95.

Den som først kommer under 80, vinner. Hvilke kast er bra? Hvorfor er det dumt å få en ener?`, navn: "Spill: Restetyven" }
  ], oppg: [
    O(1, "Regn ut, og skriv resten hvis det blir noen. a) 48 : 6 b) 50 : 6 c) 35 : 4 d) 81 : 9", "a) 8 b) 8 rest 2 c) 8 rest 3 d) 9"),
    O(2, "Del opp i to lette biter. a) 84 : 4 b) 135 : 5 c) 216 : 6 d) 232 : 8", "a) 80 + 4 gir 21 b) 100 + 35 gir 27 c) 180 + 36 gir 36 d) 160 + 72 gir 29"),
    O(3, "Skriv regnestykket, resten og svaret på spørsmålet. a) 75 boller, 8 i hver pose. Hvor mange poser må til for å få med alle? b) 75 kr. En brus koster 18 kr. Hvor mange kan du kjøpe? c) 75 cm bånd deles i 6 like lange biter. Hvor lang blir hver?", "a) 9 rest 3: 10 poser b) 4 rest 3: 4 brus c) 12 rest 3, og 3 cm delt på 6 er en halv: 12,5 cm"),
    O(3, "Lag to fortellinger til 38 : 5 = 7 rest 3. I den ene skal svaret være 7, i den andre skal det være 8.", "For eksempel: Hvor mange lag med 5 blir det av 38 elever? (7 hele lag) Hvor mange telt trengs til 38 personer når det er plass til 5 i hvert? (8 telt)", { linjer: 4 }),
    O(4, "Et tall deles på 7. Svaret blir 13 rest 4. Hvilket tall er det?", "13 · 7 + 4 = 95"),
    O(4, "Finn feilen, og rett den. a) 824 : 8 = 13 b) 59 : 7 = 7 rest 10", "a) 800 : 8 = 100 og 24 : 8 = 3, så svaret er 103. b) Resten er større enn 7, så det går en sjuer til: 8 rest 3."),
    O(5, "Jeg tenker på et tall mellom 30 og 60. Deler jeg det på 4, blir resten 1. Deler jeg det på 5, blir resten 2. Hvilke tall kan det være? Hvordan kan du være sikker på at du har funnet alle?", "37 og 57. Skriv tallene som gir rest 2 når de deles på 5: 32, 37, 42, 47, 52 og 57. Bare 37 og 57 gir rest 1 når de deles på 4.")
  ] },

  { navn: "Regne skriftlig", ferd: ["m5-skriftlig"], km: "KM13268", antall: 1, inn: [
    `Kassereren i borettslaget, kapteinen på ferja og den som bygger bruer har én ting til felles: Når tallene blir mange og store, regner de ikke i hodet. De skriver, eller de bruker maskin, og så sjekker de.

Å stille opp er å la papiret huske for deg, så du kan ta **ett siffer om gangen**.

### Pluss: ti av noe blir én av det neste

Skriv enere under enere, tiere under tiere. Start til høyre.`,
    { eks: "4785 + 2647", f: F.oppstilling("+", 4785, 2647), los: ["**Enere:** 5 + 7 = 12. Det er 1 tier og 2 enere. Skriv 2, og sett tieren over tierne.", "**Tiere:** 8 + 4 + 1 = 13. Skriv 3, og sett 1 over hundrerne.", "**Hundrere:** 7 + 6 + 1 = 14. Skriv 4, og sett 1 over tusenerne.", "**Tusener:** 4 + 2 + 1 = 7. Svaret er **7432**. Overslag: 4800 + 2600 = 7400. Bra."] },
    `### Minus: veksle når det er for lite

I minus kan det være for få å ta av. Da veksler du **én av det neste i ti av disse**, slik du veksler en hundrelapp i ti tiere. Pengene er de samme, bare i mindre biter.`,
    { eks: "5032 − 1768", f: F.oppstilling("-", 5032, 1768), los: ["**Enere:** 2 − 8 går ikke. Veksle én av de 3 tierne. Nå er det 12 enere: 12 − 8 = 4. Det er 2 tiere igjen.", "**Tiere:** 2 − 6 går ikke. På hundrerplassen står det 0, så der er det ingenting å veksle. Gå ett hakk til: Veksle 1 tusener i 10 hundrere, og så 1 av dem i 10 tiere.", "Da er det 4 tusener, 9 hundrere og 12 tiere: 12 − 6 = 6 og 9 − 7 = 2.", "**Tusener:** 4 − 1 = 3. Svaret er **3264**. Sjekk med pluss: 3264 + 1768 = 5032."] },
    { feil: "52 − 38 = 26. «8 − 2 er 6, og 5 − 3 er 2.»", rett: "Du kan ikke snu 2 − 8 til 8 − 2. Det er 38 som skal bort, ikke 32. Veksle: 12 − 8 = 4 og 4 − 3 = 1. Svaret er **14**. Overslaget avslører feilen: 50 − 40 = 10, og 26 er altfor mye." },
    `### Ganging: en linje for hvert siffer

Dette kjenner du igjen fra 1C. 58 · 47 er 58 · 7 og 58 · 40.`,
    { eks: "58 · 47", f: stilt(["58 · 47", "406", "2320", "2726"], { strek: [0, 2], noter: { 1: "58 · 7", 2: "58 · 40", 3: "legg sammen" }, farger: { 1: "bla", 2: "oransje", 3: "gronn" }, maks: 330 }), los: ["58 · 7: 7 · 8 = 56, og 7 · 50 = 350. Til sammen 406.", "58 · 40: Gang med 4 og sett på en null. 58 · 4 = 232, så det blir 2320. **Nullen er der fordi fireren er 40, ikke 4.**", "406 + 2320 = **2726**. Overslag: 60 · 50 = 3000. Begge ble rundet opp, så svaret skal være litt mindre."] },
    `### Deling på papir

Du kan dele i etapper, som i 1D. Når du deler på et tosifret tall, er det lurt å skrive opp noen svar fra tolvgangen, eller hvilken gange det nå er, før du begynner.`,
    { eks: "432 : 12", f: etapper(432, 12, [[30, 360], [6, 72]], { maks: 260 }), los: ["Hjelpetall: 12 · 10 = 120, 12 · 30 = 360, 12 · 6 = 72.", "30 tolvere er 360. Da er det 432 − 360 = 72 igjen.", "6 tolvere er 72. Da er det tomt.", "30 + 6 = **36**. Sjekk: 36 · 12 = 360 + 72 = 432."] },
    `Mange lærer en kortere måte å skrive det samme på. Da deler du ett siffer om gangen fra venstre: Hvor mange tolvere er det i 43 (tiere)? 3, og det bruker opp 36. Da er det 7 tiere igjen. Trekk ned toeren, så har du 72. Seks tolvere er 72.`,
    { rad: [{ f: stilt(["432 : 12 = 36", "36          ", "72         ", "72         ", "0         "], { strek: [1, 3], farger: { 1: "bla", 3: "bla" }, maks: 250, alt: "Kort oppstilling av 432 delt på 12. Svaret er 36." }), t: "Kort skrivemåte. 36 under 43 er egentlig 360." }, { f: etapper(432, 12, [[30, 360], [6, 72]], { maks: 230 }), t: "I etapper. De samme tallene, med nullene på plass." }] },
    { tab: [["Regn i hodet når …", "Skriv når …", "Bruk maskin når …"], ["tallene er runde eller nær runde", "det er flere siffer å holde styr på", "tallene er mange, eller feil blir dyrt"], ["399 + 250 = 649", "4785 + 2647 = 7432", "summen av 200 kvitteringer"]], t: "Alle tre er lov. Et overslag passer til alle." },
    { tenk: "Kan du regne 2000 − 1467 uten å veksle en eneste gang? Tips: Trekk 1 fra begge tallene først.", svar: "1999 − 1466 = 533. Avstanden mellom tallene er den samme når begge flyttes 1 ned, og nå er alle sifrene øverst store nok." },
    { visste: "Ordet *siffer* kommer fra det arabiske *sifr*, som betyr «tom» eller null. Sifrene vi skriver med, ble til i India og kom til Europa gjennom den arabiske verden. Før det brukte folk i Europa romertall. Prøv å stille opp MDCCLXVIII under MMMMMXXXII, så skjønner du hvorfor de byttet." }
  ], oppg: [
    O(1, "Still opp og regn ut. a) 346 + 287 b) 5208 + 1937 c) 873 − 456 d) 6004 − 2358", "a) 633 b) 7145 c) 417 d) 3646"),
    O(2, "Still opp og regn ut. a) 36 · 24 b) 72 · 58 c) 305 · 19", "a) 144 + 720 = 864 b) 576 + 3600 = 4176 c) 2745 + 3050 = 5795"),
    O(3, "Regn ut. Sjekk ved å gange tilbake. a) 384 : 16 b) 675 : 25 c) 950 : 19", "a) 24 b) 27 c) 50"),
    O(3, "Hvilke sifre mangler?", "4 **6** 8 + 2 7 **5** = 7 4 3, og 9 **0** 4 − 3 6 7 = 5 3 7", { f: svg(300, 126, [["468", "275", "743", "+", 0, [[1, 1], [2, 2]]], ["904", "367", "537", "−", 160, [[0, 1]]]].map(([a, b, c, t, x, h]) => [a, b, c].map((r, i) => [...r].map((q, k) => h.some(z => z[0] === (i === 1 ? 2 : i ? 9 : (t === "+" ? 1 : 0)) && z[1] === k) ? R(x + 40 + k * 26, 8 + i * 38, 22, 28, "var(--kort)", { k: "#c9402f", w: 1.8, r: 3 }) : F.tx(x + 51 + k * 26, 31 + i * 38, q, { s: 24 })).join("")).join("") + F.tx(x + 18, 69, t, { s: 24, f: "rod" }) + F.linje(x + 8, 79, x + 122, 79, { b: 2.4 })).join(""), "To oppstillinger med ruter der det mangler sifre", 300) }),
    O(4, "Finn feilen, og regn riktig. Tariq har regnet 46 · 32 slik: 46 · 2 = 92 og 46 · 3 = 138. 92 + 138 = 230.", "Treeren i 32 er 30, ikke 3. 46 · 30 = 1380. Svaret er 92 + 1380 = 1472."),
    O(4, "Fallskjermen er sydd av 8 felt. Til hvert felt gikk det 1365 cm² stoff, og 940 cm² ble kastet som avfall til sammen. Hvor mye stoff ble brukt i alt?", "8 · 1365 + 940 = 10 920 + 940 = 11 860 cm²"),
    O(5, "Velg tre ulike sifre, for eksempel 2, 5 og 8. Lag det største og det minste tallet du kan med dem, og trekk fra: 852 − 258. Gjør det samme med svaret: største minus minste. Fortsett. a) Hva ender du på? b) Prøv med tre andre sifre. Hva skjer? (Blir svaret tosifret, skriver du 0 foran.)", "a) 852 − 258 = 594, 954 − 459 = 495, og så blir det 495 hver gang: 954 − 459 = 495. b) Du ender alltid på 495, uansett hvilke sifre du begynner med, bare ikke alle er like.")
  ] },

  { navn: "Tall under null", ferd: ["m5-negative"], antall: 1, inn: [
    `På loggen står det −60. Det er ikke en skrivefeil. Folk som sender opp raketter og ballonger, teller dagene *før* oppskytingen med minus foran. Dag 0 er dagen det skjer. Dagen etter er dag 1.

Den samme skrivemåten bruker vi når det blir kaldere enn null grader, når noe ligger under havet, og når en konto er tom og vel så det. Tall som er mindre enn null, heter **negative tall**.

Laget har fått et værkart som viser hvor kaldt det er i lufta på vei opp:`,
    { rad: [[6, "bakken"], [-19, "4000 m"], [-32, "6000 m"], [-57, "12 000 m"]].map(([v, t]) => ({ f: termo(v, { fra: -60, til: 20, steg: 20, alt: `Termometer som viser ${v} grader` }), t: `**${tall(v)} °C** ${t}` })), t: "Termometre fra bakken til 12 000 meter. Enda høyere oppe blir det litt varmere igjen." },
    `### Tallinja går begge veier

Legg termometeret ned, så har du tallinja. De negative tallene ligger til venstre for 0, og de speiler de positive: −4 ligger like langt fra 0 som 4.`,
    { f: linje({ fra: -8, til: 8, b: 500, merk: [[-4, "−4", "bla"], [4, "4", "rod"], [-7, "−7", "gronn"]], alt: "Tallinje fra minus 8 til 8" }), t: "Jo lenger til venstre, jo mindre er tallet. −7 er mindre enn −4." },
    { feil: "«−32 er større enn −19, for 32 er større enn 19.»", rett: "Tenk på gradene. Hvor er det kaldest? På 6000 meter, der det er −32. −32 ligger lenger til **venstre** på tallinja, så det er det **minste** av de to tallene. Med negative tall går alt speilvendt." },
    { eks: "Sorter temperaturene fra kaldest til varmest: 3°, −8°, 0°, −15°, −2°.", los: ["De negative er alltid kaldere enn 0 og de positive. Blant dem er den som er **lengst fra null**, kaldest.", "Kaldest er −15°, så −8°, så −2°.", "Så kommer 0° og til slutt 3°.", "**−15°, −8°, −2°, 0°, 3°**"] },
    `### Opp og ned over null

Skal du regne med tall på hver side av null, går du innom null. Det er en trygg plass å stoppe.`,
    { eks: "Klokka 18 er det 3 °C. Til midnatt synker temperaturen 8 grader. Hvor kaldt blir det?", f: linje({ fra: -7, til: 5, b: 480, hopp: [[3, 0, "3 ned"], [0, -5, "5 til", "bla"]], alt: "Hopp fra 3 til 0 og videre til minus 5" }), los: ["Fra 3 ned til 0 er 3 grader.", "Da er det 8 − 3 = 5 grader igjen å gå, og nå er vi under null.", "Det blir **−5 °C**."] },
    { eks: "Hvor stor er forskjellen mellom bakken (6 °C) og 12 000 meter (−57 °C)?", los: ["Fra −57 opp til 0 er 57 grader.", "Fra 0 opp til 6 er 6 grader.", "57 + 6 = **63 grader**. Forskjellen er lang fordi tallene ligger på hver sin side av null."] },
    { eks: "Hva er forskjellen mellom −19 °C og −32 °C?", los: ["Nå ligger begge på samme side av null. Da trenger vi ikke innom null.", "Fra −32 opp til −19 er 32 − 19 = **13 grader**."] },
    { regel: `**Hver sin side av null:** Legg sammen avstandene til null.

**Samme side av null:** Finn forskjellen på avstandene til null.`, navn: "Avstand mellom to tall" },
    { tenk: "Loggen er på dag −60 i dag. Laget møtes hver sjette dag. Hvilke dager møtes de de fire neste gangene? Hvilket nummer har det møtet som er på selve oppskytingsdagen?", svar: "Dag −54, −48, −42 og −36. Fra −60 til 0 er det 60 dager, og 60 : 6 = 10. Det er altså det tiende møtet etter det første." },
    { visste: "Den laveste lufttemperaturen som er målt på bakken, er −89,2 °C, på forskningsstasjonen Vostok i Antarktis i juli 1983. Så kaldt blir det ikke der Fuglekongen skal i april. Da Anders Celsius laget skalaen sin i 1742, satte han forresten 100 der vannet fryser, og 0 der det koker. Etter at han døde, ble den snudd. Ellers ville vi badet i 74 grader og gått på ski i 110." },
    { gjor: `Tegn ei tallinje fra −10 til 10, og sett en brikke på 0. Dere trenger to terninger i hver sin farge, for eksempel rød og blå.

- **Rød** terning er varme: Gå så mange steg mot høyre.
- **Blå** terning er kulde: Gå så mange steg mot venstre.

Den ene spilleren prøver å få brikka til 10, den andre til −10. Kast begge terningene annenhver gang, og si høyt hvor brikka lander før du flytter den. Hvilke kast er helt bortkastet?`, navn: "Spill: Varme mot kulde" },
    { tenk: "**Sjekkpunkt 1.** Boksen skal tåle kulda. Batteriene slutter å virke når de blir kaldere enn −20 °C. Regn med at det er 40 grader varmere inne i boksen enn ute når den er høyt oppe. Klarer batteriene seg på 6000 meter? Og på 12 000 meter?", svar: "6000 meter: −32 + 40 = 8. Inne er det 8 °C, og det går fint. 12 000 meter: −57 + 40 = −17. Inne er det −17 °C, og det er 3 grader å gå på. Sjekkpunkt 1 er godkjent, men Tuva legger inn et ekstra lag isopor." }
  ], oppg: [
    O(1, "Skriv tallet. a) 3 mindre enn 0 b) 5 mindre enn 2 c) 1 større enn −8 d) 4 større enn −4", "a) −3 b) −3 c) −7 d) 0"),
    O(2, "Sett inn < eller >. a) −3 ___ 1 b) −9 ___ −6 c) 0 ___ −2 d) −15 ___ −50", "a) < b) < c) > d) >"),
    O(3, "Fyll ut tabellen.", "Oslo: −3 °C. Røros: 7 grader ned. Tromsø: 2 °C om morgenen. Kautokeino: 14 grader opp.", { f: F.tabell([["Sted", "Morgen", "Endring", "Kveld"], ["Oslo", "4 °C", "7 grader ned", ""], ["Røros", "−8 °C", "", "−15 °C"], ["Tromsø", "", "6 grader ned", "−4 °C"], ["Kautokeino", "−23 °C", "", "−9 °C"]]) }),
    O(4, "En konto har 150 kr. Så trekkes det 210 kr for en regning, og senere settes det inn 100 kr. a) Hva står det på kontoen etter regningen? b) Og til slutt?", "a) −60 kr b) 40 kr"),
    O(4, "Lufta blir omtrent 6 grader kaldere for hver tusende meter du går opp. Det er 8 °C ved havet. Hvor kaldt er det på toppen av Galdhøpiggen? Rund av høyden først.", "Galdhøpiggen er 2469 meter, omtrent 2500. Etter 2000 meter er det 12 grader kaldere: −4 °C. En halv tusenmeter til gir 3 grader: omtrent −7 °C."),
    O(5, "En snegl sitter 10 meter nede i en brønn, altså på −10. Hver dag kryper den 3 meter opp, og hver natt sklir den 2 meter ned. a) Hvor er den etter én dag og én natt? b) Hvor er den etter fem døgn? c) Hvilken dag kommer den opp til 0? (Ikke svar for fort!)", "a) −9 b) −5 c) Dag 8. Etter sju døgn er den på −3, og den åttende dagen kryper den 3 meter opp til 0 før den rekker å skli ned igjen.")
  ] }
  ],
  samf: (() => { const x0 = 40, y0 = 34, b = [156, 52], h = [94, 46], X = i => x0 + (i ? b[0] : 0), Y = j => y0 + (j ? h[0] : 0), L = v => 352 + (v + 10) * 12.4;
    let u = [[0, 0, "600", "bla"], [1, 0, "80", "gronn"], [0, 1, "180", "oransje"], [1, 1, "24", "gul"]].map(([i, j, t, f]) => R(X(i), Y(j), b[i], h[j], f, { o: .4 }) + TX(X(i) + b[i] / 2, Y(j) + h[j] / 2 + 6, t, { s: 18, v: 700 })).join("");
    u += TX(X(0) + b[0] / 2, y0 - 10, "30") + TX(X(1) + b[1] / 2, y0 - 10, "4") + TX(x0 - 18, Y(0) + h[0] / 2 + 6, "20") + TX(x0 - 18, Y(1) + h[1] / 2 + 6, "6") + TX(150, 206, "34 · 26 = 600 + 80 + 180 + 24 = 884", { s: 15, v: 700 });
    u += F.linje(L(-10) - 8, 108, L(4) + 14, 108, { b: 2.6, pil: true }) + Array.from({ length: 15 }, (_, i) => F.linje(L(i - 10), i === 10 ? 97 : 102, L(i - 10), i === 10 ? 119 : 114, { b: i === 10 ? 3 : 1.8 })).join("") + TX(L(0), 138, "0", { s: 17 }) + C(L(-9), 108, 7, "bla") + C(L(-3), 108, 7, "rod") + TX(L(-9), 88, "−9", { s: 17, f: "bla", v: 700 }) + TX(L(-3), 88, "−3", { s: 17, f: "rod", v: 700 }) + TX((L(-10) + L(4)) / 2, 206, "−9 er mindre enn −3", { s: 15, v: 700 });
    return svg(560, 216, u, "Til venstre et rektangel for 34 ganger 26, delt i fire biter: 600, 80, 180 og 24. Til høyre ei tallinje der minus 9 ligger til venstre for minus 3.", 560); })(),
  sam: [
    "Hvert siffer er verdt **ti ganger så mye** som det ville vært én plass til høyre.",
    "**Avrunding:** Se på sifferet til høyre. 0–4 ned, 5–9 opp. Rund av i ett hopp.",
    "**Overslag** er å regne med runde tall. Gjør det før du regner, så ser du om svaret kan stemme.",
    "**Strategier i hodet:** rund av og rett opp, tell oppover, doble og halver, del opp.",
    "**Gange:** Del opp tallene, og gang hver bit med hver bit. 34 · 26 blir fire biter.",
    "**Dele:** Ta en stor bit først. Resten er mindre enn det du deler på, og historien bestemmer hva du gjør med den.",
    "**Ganging og deling** regnes før pluss og minus, men det som står i parentes, regnes aller først.",
    "**Negative tall** ligger til venstre for 0. −9 er mindre enn −3."
  ] }
]));
/* Figurene og hjelperne brukes av de andre delfilene */
BOKER["matte-5"].hent = () => FELLES;
}
