/* Lærebok: Matte 1T. Formatet står i bok/OPPSKRIFT.md. Kapittel 1–4 er her, resten i matte-1tb.js, matte-1tc.js og matte-1td.js.
   Figurhjelperne under ligger på boka (BOKER["matte-1t"].hj), så de andre filene kan bruke dem. Tekster med formler er skrevet med D`…` (String.raw). */
{
const D = String.raw, rad = g => g * Math.PI / 180, S = g => Math.sin(rad(g)), C = g => Math.cos(rad(g)), n1 = x => Math.round(x * 10) / 10;
// Tekst med en kant i papirets farge rundt, så den kan leses oppå linjer
const tx = (x, y, t, o = {}) => F.tx(x, y, t, { s: 16, ...o }).replace("<text ", `<text paint-order="stroke" stroke="var(--kort)" stroke-width="4" stroke-linejoin="round" `);
const inni = (svg, mer) => svg.replace(/<\/svg>\s*$/, mer + "</svg>");
// F.graf med navn som legges ved siden av kurven. f: [{ f, navn, navnX, ved: 1 (over/venstre) | -1 (under/høyre), stiplet }]. ekstra(M) tegner mer, M.X og M.Y gjør om fra koordinater
const graf = (o, ekstra) => {
  const M = F.grafmaal(o), px = M.X(1) - M.X(0), py = M.Y(0) - M.Y(1), [a, b] = o.x || [-5, 5], [c, d] = o.y || [-5, 5], fs = (o.f || []).map((g, i) => ({ farge: ["bla", "oransje", "gronn", "lilla", "turkis", "rod"][i % 6], ...g }));
  let s = "";
  fs.filter(g => g.stiplet).forEach(g => { let p = "", inne = false; for (let i = 0; i <= 200; i++) { const x = (g.fra ?? a) + ((g.til ?? b) - (g.fra ?? a)) * i / 200, y = g.f(x), ok = isFinite(y) && y >= c && y <= d; if (ok) p += (inne ? "L" : "M") + n1(M.X(x)) + " " + n1(M.Y(y)); inne = ok; } s += `<path d="${p}" fill="none" stroke="${FARGE[g.farge]}" stroke-width="2.6" stroke-dasharray="7 6" stroke-linecap="round"/>`; });
  fs.forEach(g => {
    if (!g.navn) return; const v = g.navnX ?? a + (b - a) * .8, e = (b - a) / 1e4, k = (g.f(v + e) - g.f(v - e)) / 2 / e * py / px, l = Math.hypot(1, k), z = g.ved || 1, nx = -k / l * z, ny = 1 / l * z;
    s += tx(M.X(v) + nx * 11 + (g.dx || 0), M.Y(g.f(v)) - ny * 11 + 5.5 * (1 - ny) + (g.dy || 0), g.navn, { s: 15.5, f: g.farge, a: nx > .4 ? "start" : nx < -.4 ? "end" : "middle" });
  });
  return inni(F.graf({ ...o, f: fs.filter(g => !g.stiplet).map(g => ({ ...g, navn: "", anim: false })) }).replace(/max-width:[\d.]+px/, `max-width:${o.maks || (o.b || 360) * 1.15}px`), s + (ekstra ? ekstra(M) : ""));
};
// Geometrisk figur i riktig fasong. p: { A: [x, y] }, l: [["AB", "tekst", { f, b, stiplet, ved: -1, pil }]], v: [["BAC", "40°" | "90" | "", { f, R, rt }]] (toppunktet i midten), flate: [["ABC", "bla", .16]], n: { A: "navn" eller ["navn", dx, dy] eller "" }
const geo = ({ p, l = [], v = [], flate = [], n = {}, prikk = [], b = 360, hoy = 260, kant = 34, ekstra, alt = "Geometrisk figur", maks }) => {
  const P = Object.entries(p), xs = P.map(q => q[1][0]), ys = P.map(q => q[1][1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = Math.min((b - 2 * kant) / (x1 - x0 || 1), (hoy - 2 * kant) / (y1 - y0 || 1)), H = (y1 - y0) * k + 2 * kant, ox = (b - (x1 - x0) * k) / 2;
  const X = x => ox + (x - x0) * k, Y = y => H - kant - (y - y0) * k, q = c => [X(p[c][0]), Y(p[c][1])], biter = s => Array.isArray(s) ? s : [...s];
  const synlig = P.filter(e => n[e[0]] !== ""), cx = P.reduce((s, e) => s + X(e[1][0]), 0) / P.length, cy = P.reduce((s, e) => s + Y(e[1][1]), 0) / P.length; let s = "", t = "";
  flate.forEach(([h, f, o]) => { s += `<path d="M${biter(h).map(c => q(c).map(n1).join(" ")).join("L")}z" fill="${FARGE[f || "bla"]}" fill-opacity="${o || .16}"/>`; });
  v.forEach(([h, tekst, m = {}]) => {
    const [a, o, c] = biter(h).map(q), v1 = Math.atan2(a[1] - o[1], a[0] - o[0]), v2 = Math.atan2(c[1] - o[1], c[0] - o[0]); let dv = v2 - v1; while (dv > Math.PI) dv -= 2 * Math.PI; while (dv < -Math.PI) dv += 2 * Math.PI;
    const pt = (w, r) => `${n1(o[0] + r * Math.cos(w))} ${n1(o[1] + r * Math.sin(w))}`, f = m.f || "oransje";
    if (tekst === "90") { s += `<path d="M${pt(v1, 13)}L${n1(o[0] + 13 * Math.cos(v1) + 13 * Math.cos(v2))} ${n1(o[1] + 13 * Math.sin(v1) + 13 * Math.sin(v2))}L${pt(v2, 13)}" fill="none" stroke="${FARGE[f]}" stroke-width="2.2"/>`; return; }
    const R = m.R || 25, w = v1 + dv / 2, rt = m.rt || Math.max(R + 15, Math.min(80, (String(tekst).length * 4.2 + 4) / Math.max(.12, Math.sin(Math.abs(dv) / 2))));
    s += `<path d="M${pt(v1, R)}A${R} ${R} 0 0 ${dv > 0 ? 1 : 0} ${pt(v2, R)}" fill="none" stroke="${FARGE[f]}" stroke-width="2.4"/>`; if (tekst) t += tx(o[0] + rt * Math.cos(w), o[1] + rt * Math.sin(w) + 5, tekst, { s: 15, f });
  });
  l.forEach(([h, tekst, m = {}]) => {
    const [a, c] = biter(h).map(q), L = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; let nx = (c[1] - a[1]) / L, ny = -(c[0] - a[0]) / L; const mx = a[0] + (c[0] - a[0]) * (m.midt ?? .5), my = a[1] + (c[1] - a[1]) * (m.midt ?? .5);
    if ((mx + nx - cx) ** 2 + (my + ny - cy) ** 2 < (mx - cx) ** 2 + (my - cy) ** 2) { nx = -nx; ny = -ny; } if (m.ved === -1) { nx = -nx; ny = -ny; }
    s += F.linje(a[0], a[1], c[0], c[1], { b: m.b || 2.8, f: m.f || "ink", stiplet: m.stiplet, pil: m.pil }); if (tekst) t += tx(mx + nx * 9 + (m.dx || 0), my + ny * 9 + 5.5 + ny * 5 + (m.dy || 0), tekst, { s: 16, f: m.tf || (m.f && m.f !== "graa" ? m.f : "rod"), a: nx > .35 ? "start" : nx < -.35 ? "end" : "middle" });
  });
  prikk.forEach(c => { const [x, y] = q(c); s += `<circle cx="${n1(x)}" cy="${n1(y)}" r="4.5" fill="${FARGE.ink}"/>`; });
  P.forEach(([c]) => { const m = n[c]; if (m === "" || (m === undefined && c.length > 1)) return; const [navn, dx, dy] = Array.isArray(m) ? m : [m || c], [x, y] = q(c), d = Math.hypot(x - cx, y - cy) || 1; t += tx(x + (dx ?? (x - cx) / d * 15), y + 6 + (dy ?? (y - cy) / d * 15), navn, { s: 17 }); });
  return F.svg(b, H, s + t + (ekstra ? ekstra(X, Y) : ""), { alt, maks: maks || b * 1.25 });
};
// Trekant ut fra vinkel A og sidene b (AC) og c (AB). Gir punktene til geo()
const trek = (vA, b, c) => ({ A: [0, 0], B: [c, 0], C: [b * C(vA), b * S(vA)] });
// Enhetssirkelen. pk: [{ v: grader, navn, t: "140°", farge, ned: true (loddrett strek), bue: radius }], hel: hele sirkelen
const enhet = ({ pk = [], hel = false, s = 360, ekstra, akser = true } = {}) => {
  const R = s / 2 - 42, cx = s / 2, cy = hel ? s / 2 : R + 34, H = hel ? s : cy + 34, X = x => cx + R * x, Y = y => cy - R * y; let u = "", t = "";
  u += F.linje(8, cy, s - 6, cy, { b: 2, pil: true }) + F.linje(cx, hel ? H - 6 : cy + 14, cx, 6, { b: 2, pil: true }) + (hel ? `<circle cx="${cx}" cy="${cy}" r="${R}" fill="none" stroke="${FARGE.ink}" stroke-width="2.6"/>` : `<path d="M${cx - R} ${cy}A${R} ${R} 0 0 1 ${cx + R} ${cy}" fill="none" stroke="${FARGE.ink}" stroke-width="2.6"/>`);
  if (akser) t += tx(cx + R + 4, cy + 18, "1", { s: 14 }) + tx(cx - R - 4, cy + 18, "−1", { s: 14 }) + tx(cx - 9, cy - R - 5, "1", { s: 14, a: "end" });
  pk.forEach((q, i) => {
    const x = C(q.v), y = S(q.v), f = q.farge || "bla", r = q.bue || 26 + i * 12;
    if (q.ned) u += F.linje(X(x), Y(y), X(x), cy, { f: "rod", b: 3 }) + F.linje(cx, cy, X(x), cy, { f: "gronn", b: 4 });
    u += F.linje(cx, cy, X(x), Y(y), { f, b: 3 }); if (q.t) { u += `<path d="M${cx + r} ${cy}A${r} ${r} 0 ${q.v > 180 ? 1 : 0} 0 ${n1(cx + r * x)} ${n1(cy - r * y)}" fill="none" stroke="${FARGE.oransje}" stroke-width="2.4"/>`; const w = q.tv ?? q.v / 2; t += tx(cx + (r + (q.tr || 17)) * C(w), cy - (r + (q.tr || 17)) * S(w) + 5, q.t, { s: 15, f: "oransje" }); }
    u += `<circle cx="${n1(X(x))}" cy="${n1(Y(y))}" r="5.5" fill="${FARGE[f]}" stroke="#1d1a2f" stroke-width="1.8"/>`; if (q.navn) t += tx(X(x) + (q.dx ?? (x >= 0 ? 10 : -10)), Y(y) + (q.dy ?? -8), q.navn, { s: 15, f, a: x >= -.02 ? "start" : "end" });
  });
  return F.svg(s, H, u + t + (ekstra ? ekstra(X, Y) : ""), { alt: "Enhetssirkelen", maks: s * 1.2 });
};
// Fortegnslinje: hel strek er positiv, stiplet er negativ. rader: [[navn, [fortegn i hvert intervall], [tegn i hvert punkt]], …]. los: [[fra, til], …] merker løsningen med gult (nummer på punktene, -1 og n er endene)
const fortegn = (pkt, rader, { los = [], b = 400 } = {}) => {
  const n = pkt.length, V = 18 + Math.max(...rader.map(r => r[0].length)) * 8.6, B = b, x = i => i < 0 ? V : i >= n ? B - 8 : V + (i + 1) * (B - 8 - V) / (n + 1), H = 50 + rader.length * 32; let s = los.map(([p, q]) => `<rect x="${n1(x(p))}" y="40" width="${n1(x(q) - x(p))}" height="${H - 46}" fill="${FARGE.gul}" opacity=".3"/>`).join("") + F.linje(V - 4, 32, B - 4, 32, { b: 2, pil: true }) + F.tx(B - 8, 23, "x", { s: 15 });
  pkt.forEach((p, i) => { s += F.tx(x(i), 20, typeof p === "number" ? tall(p) : p, { s: 16 }) + F.linje(x(i), 27, x(i), H - 6, { b: 1.2, f: "graa" }); });
  rader.forEach(([navn, sg, t], j) => { const y = 62 + j * 32; if (j === rader.length - 1 && j) s += F.linje(4, y - 17, B - 8, y - 17, { b: 1, f: "graa" }); sg.forEach((w, i) => { s += F.linje(i ? x(i - 1) + ((t || [])[i - 1] ? 11 : 0) : V, y, i < n ? x(i) - ((t || [])[i] ? 11 : 0) : B - 10, y, { f: w > 0 ? "gronn" : "rod", b: 3.4, stiplet: w < 0 }); }); (t || []).forEach((q, i) => { if (q) s += tx(x(i), y + 5.5, q, { s: 16 }); }); s += F.tx(4, y + 5.5, navn.replace(/-/g, "−"), { s: 15.5, a: "start" }); });
  return F.svg(B, H, s, { alt: "Fortegnslinje", maks: 500 });
};
// Intervaller på tallinja: iv: [[fra, til, fraMed, tilMed]], fra eller til null = uendelig
const intervall = (fra, til, iv, { steg = 1, b = 420, under } = {}) => {
  const X = v => 20 + (v - fra) / (til - fra) * (b - 46), y = 30; let s = F.linje(8, y, b - 6, y, { b: 2, pil: true });
  for (let v = fra; v <= til + 1e-9; v += steg) s += F.linje(X(v), y - 5, X(v), y + 5, { b: 2 }) + F.tx(X(v), y + 25, tall(v), { s: 14.5 });
  iv.forEach(([a, c, ma, mc], i) => { const f = ["bla", "oransje", "gronn"][i % 3], p = a === null ? 8 : X(a), q = c === null ? b - 14 : X(c); s += F.linje(p, y, q, y, { f, b: 6, pil: false }); if (a !== null) s += `<circle cx="${n1(p)}" cy="${y}" r="7" fill="${ma ? FARGE[f] : "var(--kort)"}" stroke="${FARGE[f]}" stroke-width="3"/>`; if (c !== null) s += `<circle cx="${n1(q)}" cy="${y}" r="7" fill="${mc ? FARGE[f] : "var(--kort)"}" stroke="${FARGE[f]}" stroke-width="3"/>`; });
  return F.svg(b, 62, s, { alt: "Intervall på tallinja", maks: 500 });
};
// Rektangel delt i felter med riktige forhold: bredder, høyder og teksten i hvert felt (rad for rad)
const felt = (bb, hh, tekst, { navnB = [], navnH = [], farger = [], k = 40, stiplet = [], ekstra } = {}) => {
  const W = bb.reduce((a, c) => a + c, 0) * k, HH = hh.reduce((a, c) => a + c, 0) * k; let s = "", y = 30;
  hh.forEach((h, j) => { let x = 44; if (navnH[j]) s += F.tx(34, y + h * k / 2 + 6, navnH[j], { s: 17, f: "gronn", a: "end" }); bb.forEach((w, i) => { const m = j * bb.length + i, st = stiplet.includes(m); if (!j && navnB[i]) s += F.tx(x + w * k / 2, 20, navnB[i], { s: 17, f: "rod" }); s += `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w * k)}" height="${n1(h * k)}" fill="${st ? "none" : FARGE[farger[m] || ["bla", "gul", "gul", "turkis"][m % 4]]}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="2.2" ${st ? `stroke-dasharray="6 5"` : ""}/>`; if (tekst[m]) s += F.tx(x + w * k / 2, y + h * k / 2 + 6, tekst[m], { s: Math.min(18, w * k / (String(tekst[m]).length * .56)) }); x += w * k; }); y += h * k; });
  return F.svg(W + 60, HH + 44, s + (ekstra ? ekstra(44, 30, k) : ""), { alt: "Rektangel delt i felter", maks: Math.min(430, (W + 60) * 1.25) });
};
// Polynomdivisjon stilt opp. P og N er koeffisientene, høyeste grad først: divisjon([1, -2, -5, 6], [1, -1])
const POT = ["", "x", "x²", "x³", "x⁴", "x⁵"];
const divisjon = (P, N) => {
  const g = P.length - 1, m = N.length - 1, ledd = (c, d, forst) => (c < 0 ? "−" : forst ? "" : "+") + (forst ? "" : " ") + (Math.abs(c) === 1 && d ? "" : tall(Math.abs(c))) + POT[d], hel = K => { let f = true; return K.map((c, i) => { if (!c) return ""; const t = ledd(c, K.length - 1 - i, f); f = false; return t; }).filter(Boolean).join(" ") || "0"; };
  const X = i => 62 + i * 62, R = P.slice(), Q = []; let y = 28, s = "";
  P.forEach((c, i) => { s += F.tx(X(i), y, ledd(c, g - i, !i), { s: 17, a: "end" }); }); s += F.tx(X(0) - 44, y, "(", { s: 18 }) + F.tx(X(g) + 5, y, ")", { s: 18 });
  for (let i = 0; i <= g - m; i++) {
    const q = R[i] / N[0]; Q.push(q); if (!q && i < g - m) continue; if (!q) continue; y += 25; s += F.tx(X(i) - 44, y, "−(", { s: 17, f: "rod" });
    N.forEach((c, j) => { s += F.tx(X(i + j), y, c || !j ? ledd(q * c, g - i - j, !j) : "", { s: 17, a: "end", f: "rod" }); R[i + j] -= q * c; }); s += F.tx(X(i + m) + 5, y, ")", { s: 17, f: "rod" }) + F.linje(X(i) - 52, y + 7, X(i + m) + 6, y + 7, { b: 1.8 }); y += 27;
    const nest = R.slice(i + 1, i + m + (i < g - m ? 2 : 1)); let f = true; nest.forEach((c, j) => { const d = g - i - 1 - j, siste = i >= g - m; if (c || !siste && j || (siste && j === nest.length - 1 && nest.every(z => !z))) { s += F.tx(X(i + 1 + j), y, c || !siste ? ledd(c, d, f) : "0", { s: 17, a: "end", f: siste ? "bla" : "ink" }); f = false; } });
  }
  const rest = R.slice(g - m + 1), harRest = rest.some(z => z); s += F.tx(X(g) + 12, 28, ": (" + hel(N) + ") =", { s: 17, a: "start" }); const nx = X(g) + 12 + (": (" + hel(N) + ") =").length * 8.9 + 8; s += F.tx(nx, 28, hel(Q), { s: 17, a: "start", f: "gronn" });
  return F.svg(Math.max(nx + hel(Q).length * 9 + 10, X(g) + 60), y + 12, s, { alt: "Oppstilt polynomdivisjon", maks: 560 });
};
// Python med linjenummer. ut: det programmet skriver. Alle programmene i boka er kjørt
const kode = (l, { ut } = {}) => {
  if (globalThis.KODELISTE) globalThis.KODELISTE.push([l, ut]); const farg = t => escT(t).replace(/(#.*$)|(&quot;.*?&quot;)|\b(def|return|for|in|while|if|elif|else|import|from|and|or|not|True|False|break)\b/g, (m, k, s, o) => k ? `<span style="color:var(--svak);font-weight:500">${k}</span>` : s ? `<span style="color:var(--t-gronn,#167a3e)">${s}</span>` : `<b style="color:var(--fs,#4c3fc4)">${o}</b>`);
  return `<div class="fkode" style="background:color-mix(in srgb,var(--ink) 5%,var(--kort));color:var(--ink);border:1px solid var(--strek);border-radius:4px;font-size:.86em;font-weight:500;display:block;width:max-content;max-width:100%;margin-inline:auto"><div class="fk-inn">${l.map((t, i) => `<div><span style="display:inline-block;width:1.7em;margin-right:.9em;text-align:right;color:var(--svak);user-select:none;-webkit-user-select:none">${i + 1}</span>${farg(t) || " "}</div>`).join("")}</div>${ut ? `<div class="fk-ut" style="background:none;border-top:1px solid var(--strek)"><small style="color:var(--svak);font-family:var(--bhode)">Programmet skriver</small>${ut.map(t => `<div>${escT(t) || " "}</div>`).join("")}</div>` : ""}</div>`;
};
// CAS-vindu: [["Løs(x^2 = 9)", "$x=-3$ eller $x=3$"], …]
const cas = l => `<div class="fkode" style="background:color-mix(in srgb,var(--ink) 3%,var(--kort));color:var(--ink);border:1px solid var(--strek);border-radius:4px;font-size:.86em;font-weight:500;display:block;width:max-content;max-width:100%;margin-inline:auto;white-space:normal">${l.map(([a, b], i) => `<div style="display:flex;gap:1em;padding:.45em 1em;${i ? "border-top:1px solid var(--strek)" : ""}"><span style="color:var(--svak);min-width:1em;text-align:right">${i + 1}</span><span><span style="white-space:pre-wrap">${escT(a)}</span><br><span style="font-family:var(--btekst);font-size:1.12em">→ ${T(b)}</span></span></div>`).join("")}</div>`;
// Stolper ved siden av hverandre der høyden er tallet: [["Før", 400, "bla", "400 kr"], …]
const stolper = (l, { b = 360, h = 190, topp } = {}) => { const M = topp || Math.max(...l.map(x => x[1])), w = (b - 20) / l.length; return F.svg(b, h, l.map(([navn, v, f, t], i) => { const H = v / M * (h - 62), x = 10 + i * w + w * .18; return `<rect x="${n1(x)}" y="${n1(h - 30 - H)}" width="${n1(w * .64)}" height="${n1(H)}" fill="${FARGE[f || "bla"]}" fill-opacity=".55" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(x + w * .32, h - 37 - H, t, { s: 15.5 }) + F.tx(x + w * .32, h - 11, navn, { s: 14.5, v: 600 }); }).join("") + F.linje(6, h - 30, b - 6, h - 30, { b: 2 }), { alt: "Stolpediagram", maks: b * 1.2 }); };
// Oppgaver med deloppgaver: abc("Innledning", "første", "andre"), og fasiten: svar("første", "andre")
const abc = (inn, ...l) => inn + "\n\n" + l.map((x, i) => `**${"abcdefgh"[i]}** ${x}`).join("\n\n"), svar = (...l) => l.map((x, i) => `**${"abcdefgh"[i]}** ${x}`).join("\n"), UTEN = "*Uten hjelpemidler.* ", MED = "*Med hjelpemidler.* ";
const hj = { D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED };
bok("matte-1t", { navn: "Matte 1T", under: "Teoretisk matematikk for VG1", fag: ["matte"], trinn: 11, kurs: "1T", sett: ["matte-1T"], hj,
  om: "Matte 1T.",
  ord: {} }, () => [
{ navn: "Tall, potenser og røtter", laer: [
    "Forklare hvorfor potensreglene er sanne, og bruke dem i begge retninger",
    "Regne med eksponenter som er null, negative eller brøker",
    "Skrive og regne med tall på standardform",
    "Forenkle rotuttrykk og gi eksakte svar uten kalkulator"],
  inn: [D`Et virus er omtrent $0,0000001$ meter bredt. Avstanden til sola er omtrent $150\,000\,000\,000$ meter. Slike tall er vonde å lese og lette å skrive feil. Med potenser blir de til $10^{-7}$ og $1,5\cdot 10^{11}$, og regnestykkene kan gjøres i hodet.

  Potenser er likevel mer enn kort skrivemåte. Reglene i dette kapitlet dukker opp igjen når du forkorter brøker med bokstaver, løser likninger med røtter, regner på renter og deriverer. Derfor bruker vi tid på *hvorfor* de er sanne. En regel du kan begrunne, trenger du ikke pugge.`],
  del: [
  { navn: "Potenser", ferd: ["m11-potenser"], inn: [
      D`Ta et ark papir og brett det på midten. Nå er det to lag. Brett en gang til, så er det fire, og så åtte. Arket er omtrent 0,1 mm tykt. Hvor tykk blir bunken om du kunne brette 42 ganger?

      Svaret er omtrent 440 000 km. Det er lenger enn til månen. Tykkelsen er $2\cdot 2\cdot 2\cdot\ldots\cdot 2\cdot 0,1$ mm med 42 toere, og det er et uttrykk ingen orker å skrive helt ut. Derfor skriver vi $2^{42}$.

      En **potens** er gjentatt multiplikasjon. I $2^5$ er 2 **grunntallet** og 5 **eksponenten**, og eksponenten teller hvor mange faktorer det er:

      $$2^5=2\cdot 2\cdot 2\cdot 2\cdot 2=32$$`,
      D`### Reglene er bare telling
      Se på $a^3\cdot a^4$. Skriver vi alt ut, står det først tre faktorer og så fire. Det er sju faktorer til sammen:

      $$a^3\cdot a^4=(a\cdot a\cdot a)\cdot(a\cdot a\cdot a\cdot a)=a^7$$

      Når vi deler, forkorter vi faktorer over og under brøkstreken. Tre av de fem forsvinner:

      $$\frac{a^5}{a^3}=\frac{a\cdot a\cdot a\cdot a\cdot a}{a\cdot a\cdot a}=a^2$$

      Og $(a^2)^3$ betyr $a^2\cdot a^2\cdot a^2$: tre grupper med to faktorer i hver, altså seks. De samme tre tankene virker for alle hele positive eksponenter. Det gir reglene:`,
      { regel: D`$$a^m\cdot a^n=a^{m+n}\qquad\frac{a^m}{a^n}=a^{m-n}\qquad(a^m)^n=a^{m\cdot n}$$

        $$(a\cdot b)^n=a^n\cdot b^n\qquad\left(\frac{a}{b}\right)^n=\frac{a^n}{b^n}$$

        De tre første gjelder når **grunntallet er det samme**. De to siste gjelder når **eksponenten er den samme**.`, navn: "Potensreglene" },
      { eks: D`Skriv $\frac{x^5\cdot x^2}{x^4}$ så enkelt som mulig.`, los: [
        D`Telleren har samme grunntall, så vi legger sammen eksponentene: $x^5\cdot x^2=x^{5+2}=x^7$.`,
        D`Vi deler to potenser med samme grunntall og trekker fra: $\frac{x^7}{x^4}=x^{7-4}=x^3$.`] },
      { feil: D`$2^3\cdot 5^2=10^5$, eller $a^2+a^3=a^5$.`, rett: D`I det første er både grunntall og eksponenter ulike, så ingen av reglene passer. Regn hver potens for seg: $8\cdot 25=200$. I det andre står det pluss, og reglene gjelder bare ganging og deling. Prøv $a=2$: $4+8=12$, men $2^5=32$.` },
      D`### Eksponenten null og negative eksponenter
      Hva skal $2^0$ bety? «Null toere ganget sammen» gir ingen mening. Vi må velge en betydning, og vi velger den som gjør at mønsteret og reglene fortsetter å stemme.`,
      { f: stolper([["2³", 8, "bla", "8"], ["2²", 4, "bla", "4"], ["2¹", 2, "bla", "2"], ["2⁰", 1, "oransje", "1"], ["2⁻¹", .5, "oransje", "½"], ["2⁻²", .25, "oransje", "¼"]], { b: 400, h: 200 }), t: D`Hver gang eksponenten blir 1 mindre, halveres verdien. Mønsteret tvinger fram $2^0=1$, $2^{-1}=\frac{1}{2}$ og $2^{-2}=\frac{1}{4}$.` },
      D`Regelen for deling sier det samme. På den ene siden er $\frac{a^3}{a^3}=1$, for et tall delt på seg selv er 1. På den andre siden gir regelen $a^{3-3}=a^0$. Skal begge deler være riktig, må $a^0=1$.

      På samme måte er $\frac{a^2}{a^5}=\frac{1}{a^3}$ når vi forkorter, mens regelen gir $a^{2-5}=a^{-3}$. En negativ eksponent betyr altså «én delt på». Den gjør ikke tallet negativt.`,
      { regel: D`$$a^0=1\qquad a^{-n}=\frac{1}{a^n}\qquad\left(\frac{a}{b}\right)^{-n}=\left(\frac{b}{a}\right)^n\qquad(a\neq 0,\ b\neq 0)$$`, navn: "Null og negative eksponenter" },
      { eks: D`Regn ut $\left(\frac{2}{3}\right)^{-2}$ og skriv $\frac{(2a^2b)^3}{4a^4b^{-1}}$ enklest mulig.`, los: [
        D`Minustegnet i eksponenten snur brøken, og så opphøyer vi teller og nevner: $\left(\frac{2}{3}\right)^{-2}=\left(\frac{3}{2}\right)^2=\frac{9}{4}$.`,
        D`I det andre uttrykket gjelder eksponenten 3 **alle** faktorene i parentesen: $(2a^2b)^3=2^3\cdot(a^2)^3\cdot b^3=8a^6b^3$.`,
        D`Så tar vi tall, $a$ og $b$ hver for seg: $\frac{8a^6b^3}{4a^4b^{-1}}=\frac{8}{4}\cdot a^{6-4}\cdot b^{3-(-1)}=2a^2b^4$.`,
        D`Kontroller med tall, for eksempel $a=1$ og $b=2$: Over brøkstreken står $(2\cdot 1\cdot 2)^3=64$ og under $4\cdot 1\cdot\frac{1}{2}=2$. Brøken er 32, og $2\cdot 1^2\cdot 2^4=32$. Det stemmer.`] },
      D`### Når eksponenten er en brøk
      Hva er $9^{\frac{1}{2}}$? Igjen lar vi reglene bestemme. Regelen $(a^m)^n=a^{m\cdot n}$ gir

      $$\left(9^{\frac{1}{2}}\right)^2=9^{\frac{1}{2}\cdot 2}=9^1=9$$

      Tallet $9^{\frac{1}{2}}$ er altså et tall som blir 9 når vi ganger det med seg selv. Det er $\sqrt{9}=3$. På samme måte er $a^{\frac{1}{3}}=\sqrt[3]{a}$, for opphøyd i tredje blir det $a$. Er telleren et annet tall enn 1, gjør den jobben til en vanlig eksponent.`,
      { regel: D`$$a^{\frac{1}{n}}=\sqrt[n]{a}\qquad a^{\frac{m}{n}}=\sqrt[n]{a^m}=\left(\sqrt[n]{a}\right)^m\qquad(a>0)$$

        **Nevneren** forteller hvilken rot. **Telleren** er en vanlig potens.`, navn: "Brøk i eksponenten" },
      { eks: D`Regn ut $8^{-\frac{2}{3}}$ uten kalkulator.`, los: [
        D`Eksponenten gir tre beskjeder: minus betyr «én delt på», 3 i nevneren betyr tredjerot, og 2 i telleren betyr «i andre».`,
        D`Ta roten først, så blir tallene små: $\sqrt[3]{8}=2$, fordi $2^3=8$.`,
        D`Så andre potens, $2^2=4$, og til slutt minustegnet: $8^{-\frac{2}{3}}=\frac{1}{4}$.`] },
      { eks: D`Skriv $\frac{x\cdot\sqrt{x}}{\sqrt[3]{x}}$ som én potens. ($x>0$)`, los: [
        D`Skriv alle røttene som potenser: $\frac{x^1\cdot x^{\frac{1}{2}}}{x^{\frac{1}{3}}}$. Nå gjelder de vanlige reglene.`,
        D`Eksponenten blir $1+\frac{1}{2}-\frac{1}{3}=\frac{6+3-2}{6}=\frac{7}{6}$.`,
        D`Svaret er $x^{\frac{7}{6}}$. Vi kan også skrive det som $x\cdot\sqrt[6]{x}$.`] },
      { f: graf({ x: [-3, 4], y: [0, 9], h: 260, f: [{ f: x => 2 ** x, navn: "f(x) = 2ˣ", navnX: 2.4 }], punkt: [{ x: -1, y: .5, farge: "oransje" }, { x: 0, y: 1, farge: "oransje" }, { x: .5, y: Math.SQRT2, farge: "rod" }, { x: 1, y: 2, farge: "bla" }, { x: 2, y: 4, farge: "bla" }, { x: 3, y: 8, farge: "bla" }] }), t: D`Grafen til $f(x)=2^x$. Alle punktene ligger på samme glatte kurve: hele eksponenter, null, negative eksponenter og $2^{\frac{1}{2}}=\sqrt{2}\approx 1,41$ (rødt). Det er slik vi vet at valgene våre henger sammen.` },
      { feil: D`$-3^2=9$.`, rett: D`Eksponenten gjelder bare det den står rett ved. $-3^2$ betyr $-(3\cdot 3)=-9$. Skal minustegnet være med, må det stå i parentesen: $(-3)^2=9$.` },
      { tenk: D`Hvorfor krever vi at $a>0$ når eksponenten er en brøk? Prøv å regne ut $(-8)^{\frac{1}{3}}$ og $(-8)^{\frac{2}{6}}$ med reglene over.`, svar: D`Den første blir $\sqrt[3]{-8}=-2$. Den andre blir $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$. Men $\frac{1}{3}=\frac{2}{6}$, så det samme tallet ville fått to verdier. Derfor holder vi oss til positive grunntall.` },
      { eks: D`Hvilket tall er størst, $2^{60}$ eller $3^{40}$? Kalkulator er ikke lov.`, los: [
        D`Verken grunntall eller eksponent er like, så vi kan ikke sammenlikne direkte. Men 60 og 40 har den felles faktoren 20.`,
        D`Vi bruker $(a^m)^n=a^{m\cdot n}$ baklengs: $2^{60}=(2^3)^{20}=8^{20}$ og $3^{40}=(3^2)^{20}=9^{20}$.`,
        D`Nå er eksponentene like, og da er det grunntallet som avgjør. $9>8$, så $3^{40}$ er størst.`] },
      { visste: D`I en gammel fortelling får oppfinneren av sjakken velge sin egen lønn: ett riskorn på den første ruta på brettet, to på den neste, fire på den tredje, og dobbelt så mye for hver rute. På hele brettet blir det $2^{64}-1\approx 1,8\cdot 10^{19}$ korn. Veier ett korn 25 mg, er det rundt 460 milliarder tonn ris, flere hundre års verdensproduksjon.` }
    ], oppg: [
      { grad: 2, sp: D`Skriv så enkelt som mulig: $\frac{(3x^2)^2\cdot x}{9x^3}$`, svar: D`$\frac{9x^4\cdot x}{9x^3}=x^2$` },
      { grad: 3, sp: D`Forklar med ord, uten å vise til regelen, hvorfor $(a^4)^3=a^{12}$ og ikke $a^7$.`, linjer: 3, svar: D`For eksempel: $(a^4)^3$ betyr $a^4\cdot a^4\cdot a^4$. Det er tre grupper med fire faktorer i hver, altså $3\cdot 4=12$ faktorer.` },
      { grad: 4, sp: D`Ordne tallene fra minst til størst uten kalkulator: $2^{40}$, $3^{30}$, $5^{20}$.`, svar: D`Felles eksponent 10: $2^{40}=16^{10}$, $3^{30}=27^{10}$ og $5^{20}=25^{10}$. Rekkefølgen er $2^{40}<5^{20}<3^{30}$.` },
      { grad: 5, sp: D`Finn $x$ når $4^x\cdot 8=\frac{1}{2^{x}}$.`, svar: D`Skriv alt med grunntallet 2: $2^{2x}\cdot 2^3=2^{-x}$. Da er $2x+3=-x$, og $x=-1$. Kontroll: $\frac{1}{4}\cdot 8=2$ og $\frac{1}{2^{-1}}=2$.` }
    ] },
  { navn: "Tall på standardform", ferd: ["m11-standardform"], inn: [
      D`Kalkulatoren viser 3.2E−7. Har den gått i stykker? Nei. Den skriver $3,2\cdot 10^{-7}$ på sin måte, fordi 0,00000032 er vanskelig å lese. Forskere, ingeniører og datamaskiner skriver svært store og svært små tall på den samme måten.`,
      { regel: D`Et tall på **standardform** er skrevet som $k\cdot 10^n$, der $1\leq k<10$ og $n$ er et helt tall.`, navn: "Standardform" },
      D`Kravet om at $k$ skal være minst 1 og mindre enn 10, gjør at hvert tall bare kan skrives på én måte. Da kan vi sammenlikne størrelser med et blikk: Se på eksponenten først. $2\cdot 10^9$ er større enn $9\cdot 10^8$, selv om 9 er større enn 2.`,
      { tab: [["Hva", "Vanlig skrivemåte", "Standardform"], ["Lysfarten (m/s)", "300 000 000", D`$3\cdot 10^8$`], ["Avstanden til sola (m)", "150 000 000 000", D`$1,5\cdot 10^{11}$`], ["Tykkelsen på et hårstrå (m)", "0,00008", D`$8\cdot 10^{-5}$`], ["Bredden på et virus (m)", "0,0000001", D`$1\cdot 10^{-7}$`]], t: "Avrundede verdier. Et hårstrå varierer fra omtrent 0,02 til 0,1 mm." },
      { f: (() => { const X = n => 26 + (n + 10) * 17.4, pk = [[-10, "atom", 0], [-7, "virus", 1], [-4.1, "hårstrå", 0], [.2, "menneske", 0], [3.4, "Galdhøpiggen", 1], [7.1, "jorda", 0], [11.2, "til sola", 0], [16, "ett lysår", 1]]; let s = F.linje(10, 74, 494, 74, { b: 2, pil: true }); for (let n = -10; n <= 16; n++) { s += F.linje(X(n), n % 2 ? 71 : 68, X(n), n % 2 ? 77 : 80, { b: 1.6 }); if (n % 4 === 0) s += F.tx(X(n) - 3, 100, "10", { s: 14.5 }) + F.tx(X(n) + 7, 93, String(n).replace("-", "−"), { s: 10.5, a: "start" }); } pk.forEach(([n, t, h]) => { s += F.linje(X(n), 70, X(n), h ? 30 : 50, { b: 1.4, f: "graa" }) + `<circle cx="${X(n)}" cy="74" r="5" fill="${FARGE.oransje}" stroke="#1d1a2f" stroke-width="1.6"/>` + F.tx(X(n), h ? 24 : 44, t, { s: 13, f: "bla", a: n < -9 ? "start" : n > 15 ? "end" : "middle" }); }); return F.svg(504, 108, s, { alt: "Lengder på en skala med tierpotenser", maks: 620 }); })(), t: "Lengder i meter på en skala der hvert steg er ti ganger så langt som det forrige. På en vanlig tallinje ville alt fra atomet til jorda ligget oppå hverandre i null.", stor: true },
      D`### Hvorfor eksponenten teller plasser
      Å gange med 10 flytter hvert siffer én plass til venstre i plassverdisystemet, og da ser det ut som kommaet flytter seg én plass til høyre. Ganger vi med $10^4$, skjer det fire ganger. Derfor er $6,35\cdot 10^4=63\,500$. Ganger vi med $10^{-3}$, deler vi på 1000, og kommaet går tre plasser til venstre: $6,35\cdot 10^{-3}=0,00635$.`,
      { eks: D`Skriv 0,0000472 og $385\cdot 10^6$ på standardform.`, los: [
        D`I 0,0000472 må kommaet fem plasser til høyre før vi får 4,72. Da har tallet foran blitt $10^5$ ganger for stort, og det retter vi opp med $10^{-5}$: $4,72\cdot 10^{-5}$.`,
        D`I $385\cdot 10^6$ er tallet foran for stort. $385=3,85\cdot 10^2$, så $385\cdot 10^6=3,85\cdot 10^2\cdot 10^6=3,85\cdot 10^8$.`] },
      D`### Regne med tall på standardform
      Når vi ganger eller deler, kan vi bytte om på rekkefølgen av faktorene. Vi samler de vanlige tallene for seg og tierpotensene for seg. Til slutt ser vi etter om tallet foran må justeres.`,
      { eks: D`Regn ut $(6\cdot 10^5)\cdot(4\cdot 10^{-9})$ og $\frac{1,2\cdot 10^4}{3\cdot 10^{-2}}$.`, los: [
        D`Ganging: $6\cdot 4\cdot 10^{5+(-9)}=24\cdot 10^{-4}$. Tallet foran er over 10, så vi skriver $24=2,4\cdot 10^1$ og får $2,4\cdot 10^{-3}$.`,
        D`Deling: $\frac{1,2}{3}\cdot 10^{4-(-2)}=0,4\cdot 10^6$. Tallet foran er under 1, så vi skriver $0,4=4\cdot 10^{-1}$ og får $4\cdot 10^5$.`,
        D`Gjør et overslag: $12\,000$ delt på tre hundredeler må bli et stort tall. $400\,000$ er rimelig.`] },
      { eks: D`Hvor lang tid bruker lyset fra sola til jorda?`, los: [
        D`Tid er strekning delt på fart: $t=\frac{s}{v}=\frac{1,5\cdot 10^{11}\text{ m}}{3\cdot 10^8\text{ m/s}}$.`,
        D`$\frac{1,5}{3}=0,5$ og $10^{11-8}=10^3$. Det gir $0,5\cdot 10^3=500$ sekunder.`,
        D`500 s er 8 minutter og 20 sekunder. Sola du ser, er altså åtte minutter gammel.`] },
      D`Ved **addisjon og subtraksjon** er det annerledes. Vi kan ikke legge sammen 3 hundretusener og 4 titusener uten å gjøre om til samme «sort», akkurat som vi ikke kan legge sammen meter og centimeter direkte. Skriv begge tallene med samme tierpotens først.`,
      { eks: D`Regn ut $3\cdot 10^5+4\cdot 10^4$.`, los: [
        D`Gjør om det minste tallet så det får samme tierpotens som det største: $4\cdot 10^4=0,4\cdot 10^5$.`,
        D`Nå er $10^5$ en felles faktor: $3\cdot 10^5+0,4\cdot 10^5=(3+0,4)\cdot 10^5=3,4\cdot 10^5$.`] },
      { feil: D`$3\cdot 10^5+4\cdot 10^4=7\cdot 10^9$`, rett: D`Her er regelen for ganging brukt på en sum. Overslag avslører det: $300\,000+40\,000$ kan ikke bli sju milliarder.` },
      { eks: D`Et hydrogenatom har massen $1,67\cdot 10^{-24}$ g. Hvor mange atomer er det i 1 g hydrogen?`, los: [
        D`Antallet er hele massen delt på massen til ett atom: $\frac{1}{1,67\cdot 10^{-24}}$.`,
        D`$\frac{1}{1,67}\approx 0,599$ og $\frac{1}{10^{-24}}=10^{24}$. Til sammen: $0,599\cdot 10^{24}=5,99\cdot 10^{23}$.`,
        D`Det er omtrent $6\cdot 10^{23}$ atomer. Hadde alle i verden (8 milliarder) telt ett atom i sekundet, ville det tatt over to millioner år.`] },
      { tenk: D`Standardform sier også noe om hvor nøyaktig et tall er. Hva er forskjellen på å oppgi en avstand som $1,5\cdot 10^{11}$ m og som $1,496\cdot 10^{11}$ m?`, svar: D`Med to sifre foran tierpotensen sier vi at avstanden er rundet av til nærmeste $0,1\cdot 10^{11}$ m, altså 10 millioner km. Med fire sifre er den oppgitt til nærmeste $0,001\cdot 10^{11}$ m, altså 100 000 km. Skrevet som $150\,000\,000\,000$ kan vi ikke se hvor mange av nullene som er målt.` }
    ], oppg: [
      { grad: 3, sp: D`En datamaskin gjør $4\cdot 10^9$ regneoperasjoner i sekundet. Hvor lang tid bruker den på $10^{13}$ operasjoner?`, svar: D`$\frac{10^{13}}{4\cdot 10^9}=0,25\cdot 10^4=2500$ s, omtrent 42 minutter.` },
      { grad: 4, sp: D`I 2026 bodde det omtrent $5,6\cdot 10^6$ mennesker i Norge. Fastlandet er $3,2\cdot 10^5$ km². Hvor mange kvadratmeter er det per person? Svar på standardform.`, svar: D`$3,2\cdot 10^5\text{ km}^2=3,2\cdot 10^{11}\text{ m}^2$. Delt på $5,6\cdot 10^6$ blir det $\approx 5,7\cdot 10^4$ m² per person.` },
      { grad: 5, sp: D`Brett et ark på 0,1 mm så mange ganger du vil. Finn det minste antallet brettinger som gjør bunken høyere enn Galdhøpiggen (2469 m). Forklar hvordan du tenker.`, linjer: 3, svar: D`Tykkelsen er $2^n\cdot 10^{-4}$ m. Vi trenger $2^n>2469\cdot 10^4=2,469\cdot 10^7$. $2^{24}\approx 1,68\cdot 10^7$ er for lite, og $2^{25}\approx 3,36\cdot 10^7$ er nok. Svaret er 25 brettinger.` }
    ] },
  { navn: "Røtter", ferd: ["m11-rotter"], inn: [
      D`Et A4-ark er 297 mm langt og 210 mm bredt. Hvorfor akkurat de tallene? Brett arket på midten, så får du A5. Det har nøyaktig samme form som A4, bare mindre. Derfor kan en kopimaskin forminske to sider til én uten hvite striper.`,
      { f: F.svg(400, 200, `<rect x="20" y="20" width="226" height="160" fill="${FARGE.bla}" fill-opacity=".14" stroke="${FARGE.ink}" stroke-width="2.4"/>` + F.linje(133, 20, 133, 180, { stiplet: true, f: "rod", b: 2.4 }) + F.tx(133, 14, "x", { s: 17, f: "rod" }) + F.tx(11, 106, "1", { s: 17, f: "gronn" }) + `<rect x="280" y="20" width="113" height="160" fill="${FARGE.oransje}" fill-opacity=".18" stroke="${FARGE.ink}" stroke-width="2.4"/>` + F.tx(336, 14, "x/2", { s: 17, f: "rod" }) + F.tx(271, 106, "1", { s: 17, f: "gronn" }) + F.tx(76, 106, "A5", { s: 18 }) + F.tx(190, 106, "A5", { s: 18 }) + F.tx(336, 106, "A5", { s: 18 }), { alt: "Et A4-ark brettet på midten gir to A5-ark", maks: 440 }), t: D`Et A4-ark der kortsiden er 1 og langsiden er $x$. Halvparten har sidene 1 og $\frac{x}{2}$.` },
      D`Skal formen være den samme, må langside delt på kortside være likt i de to arkene: $\frac{x}{1}=\frac{1}{x/2}=\frac{2}{x}$. Da er $x^2=2$. Langsiden må være tallet som gir 2 når det ganges med seg selv. Det tallet skriver vi $\sqrt{2}$, og $297:210\approx 1,414$ er så nær $\sqrt{2}$ som man kommer med hele millimeter.`,
      { regel: D`**Kvadratroten** $\sqrt{a}$ er det **ikke-negative** tallet som ganget med seg selv gir $a$. Den finnes bare når $a\geq 0$.

        **Tredjeroten** $\sqrt[3]{a}$ er tallet som opphøyd i tredje gir $a$. Generelt er $\left(\sqrt[n]{a}\right)^n=a$.`, navn: "Røtter" },
      D`Både $5^2$ og $(-5)^2$ er 25, men $\sqrt{25}$ betyr bare 5. Vi har bestemt at rottegnet skal gi *ett* tall. Skal vi ha med begge, må vi skrive det: Likningen $x^2=25$ har løsningene $x=\pm\sqrt{25}=\pm 5$.

      Tall som $\sqrt{2}$ kan ikke skrives som en brøk av hele tall. Desimalene fortsetter for alltid uten noe mønster som gjentar seg: 1,41421356… I kapittel 13 beviser vi det. Derfor er $\sqrt{2}$ den eneste **eksakte** skrivemåten, mens 1,41 er en tilnærming. I algebraen lar vi rottegnet stå så lenge vi kan.`,
      D`### Regelen for ganging, og hvorfor den er sann
      Vi påstår at $\sqrt{a}\cdot\sqrt{b}=\sqrt{a\cdot b}$. For å vise det kvadrerer vi venstresiden:

      $$\left(\sqrt{a}\cdot\sqrt{b}\right)^2=\left(\sqrt{a}\right)^2\cdot\left(\sqrt{b}\right)^2=a\cdot b$$

      Tallet $\sqrt{a}\cdot\sqrt{b}$ er ikke negativt, og kvadratet av det er $a\cdot b$. Men det er akkurat det $\sqrt{a\cdot b}$ *betyr*. Altså er de to like. For deling er beviset det samme.`,
      { regel: D`$$\sqrt{a}\cdot\sqrt{b}=\sqrt{a\cdot b}\qquad\frac{\sqrt{a}}{\sqrt{b}}=\sqrt{\frac{a}{b}}\qquad(a\geq 0,\ b>0)$$

        For **pluss og minus** finnes det ingen slik regel.`, navn: "Å regne med røtter" },
      { f: geo({ p: { A: [0, 0], B: [4, 0], C: [4, 3] }, flate: [["ABC", "bla"]], l: [["AB", "√16 = 4"], ["BC", "√9 = 3"], ["AC", "√25 = 5", { f: "bla" }]], v: [["ABC", "90"]], n: { A: "", B: "", C: "" }, b: 330, hoy: 190 }), t: D`Hvorfor $\sqrt{16+9}$ ikke er $\sqrt{16}+\sqrt{9}$: Etter Pytagoras er hypotenusen $\sqrt{16+9}=5$. Å gå langs katetene er en omvei på $4+3=7$. Snarveien er alltid kortere.` },
      { eks: D`Skriv $\sqrt{72}$ så enkelt som mulig.`, los: [
        D`Vi leser regelen baklengs og leter etter et kvadrattall (4, 9, 16, 25, 36, 49 …) som går opp i 72. Det største er 36.`,
        D`$\sqrt{72}=\sqrt{36\cdot 2}=\sqrt{36}\cdot\sqrt{2}=6\sqrt{2}$.`,
        D`Ser du bare 9 først, går det også bra: $\sqrt{72}=3\sqrt{8}$. Men 8 inneholder kvadrattallet 4, så du må fortsette: $3\cdot 2\sqrt{2}=6\sqrt{2}$.`] },
      { eks: D`Trekk sammen $\sqrt{50}+\sqrt{18}-\sqrt{8}$.`, los: [
        D`Røttene er ulike, så vi kan ikke trekke sammen ennå. Forenkle hver av dem: $\sqrt{25\cdot 2}+\sqrt{9\cdot 2}-\sqrt{4\cdot 2}=5\sqrt{2}+3\sqrt{2}-2\sqrt{2}$.`,
        D`Nå er $\sqrt{2}$ felles, akkurat som $x$ i $5x+3x-2x$. Svaret er $6\sqrt{2}$.`] },
      D`### Bort med roten i nevneren
      $\frac{6}{\sqrt{3}}$ er et helt riktig tall, men det er vanskelig å se for seg hva det er å dele på 1,732… Vi kan gange over og under med $\sqrt{3}$. Det er å gange med 1, så verdien er den samme:

      $$\frac{6}{\sqrt{3}}=\frac{6\cdot\sqrt{3}}{\sqrt{3}\cdot\sqrt{3}}=\frac{6\sqrt{3}}{3}=2\sqrt{3}$$

      Er nevneren en sum, som $\sqrt{5}-1$, hjelper det ikke å gange med $\sqrt{5}$. Da bruker vi at $(a-b)(a+b)=a^2-b^2$, så begge røttene kvadreres. (Mer om den regelen i kapittel 5.)`,
      { eks: D`Skriv $\frac{4}{\sqrt{5}-1}$ uten rot i nevneren.`, los: [
        D`Gang over og under med $\sqrt{5}+1$, altså nevneren med motsatt fortegn i midten: $\frac{4(\sqrt{5}+1)}{(\sqrt{5}-1)(\sqrt{5}+1)}$.`,
        D`Nevneren blir $(\sqrt{5})^2-1^2=5-1=4$.`,
        D`Da kan vi forkorte: $\frac{4(\sqrt{5}+1)}{4}=\sqrt{5}+1$. Kontroll på kalkulator: begge er omtrent 3,236.`] },
      { eks: D`Et kvadrat har diagonalen 10 cm. Finn en eksakt verdi for siden og arealet.`, los: [
        D`Diagonalen deler kvadratet i to rettvinklede trekanter. Pytagoras: $s^2+s^2=10^2$, så $2s^2=100$ og $s^2=50$.`,
        D`Arealet er $s^2=50$ cm². Vi trengte ikke siden for å finne det.`,
        D`Siden er $s=\sqrt{50}=\sqrt{25\cdot 2}=5\sqrt{2}$ cm. (Den negative løsningen forkaster vi, for en lengde er positiv.)`] },
      { tenk: D`Er $\sqrt{x^2}=x$ for alle tall $x$? Prøv $x=3$ og $x=-3$.`, svar: D`Nei. For $x=-3$ er $\sqrt{(-3)^2}=\sqrt{9}=3$, ikke $-3$. Regelen er $\sqrt{x^2}=|x|$, altså tallet uten fortegn.` }
    ], oppg: [
      { grad: 2, sp: D`Mellom hvilke to hele tall ligger $\sqrt{90}$? Hvilket av dem er den nærmest?`, svar: D`$9^2=81$ og $10^2=100$, så $9<\sqrt{90}<10$. Siden $9,5^2=90,25$, er roten litt mindre enn 9,5, og 9 er nærmest.` },
      { grad: 4, sp: D`Vis at $\sqrt{12}+\sqrt{27}=\sqrt{75}$, selv om $12+27\neq 75$.`, svar: D`$2\sqrt{3}+3\sqrt{3}=5\sqrt{3}$ og $\sqrt{75}=\sqrt{25\cdot 3}=5\sqrt{3}$.` },
      { grad: 5, sp: D`Et A0-ark har arealet 1 m², og langside delt på kortside er $\sqrt{2}$. Finn kortsiden eksakt, og kontroller med at A0 er 841 mm bredt.`, svar: D`Kortsiden $k$ og langsiden $\sqrt{2}k$ gir $\sqrt{2}k^2=1$, så $k^2=\frac{1}{\sqrt{2}}=2^{-\frac{1}{2}}$ og $k=2^{-\frac{1}{4}}\approx 0,841$ m.` }
    ] },
  { navn: "Test deg selv", km: "KM12756 KM12764", inn: [
      D`Hvert kapittel slutter med et blandet oppgavesett. Her får du ikke vite hvilken regel som passer, og det er en egen ferdighet å se det selv. Slik er det på prøver og eksamen også. Der er det vanlig med en del uten hjelpemidler og en del med, så oppgavene er merket.

      ### Hvordan se hva du skal gjøre
      Mange oppgaver med potenser og røtter ser vanskelige ut fordi det skjer flere ting på en gang. Still disse spørsmålene i rekkefølge:

      1. Er det **ganging og deling** eller **pluss og minus**? Potensreglene og rotreglene gjelder bare det første.
      2. Kan alt skrives med **samme grunntall**? 4, 8 og 16 er potenser av 2. 9 og 27 er potenser av 3.
      3. Er det **røtter**? Skriv dem som potenser med brøk, eller se etter kvadrattall som kan tas ut.
      4. Er svaret **rimelig**? Gjør et overslag, eller sett inn et enkelt tall for bokstaven i starten og slutten.`,
      { eks: D`Regn ut $\frac{4^{\frac{3}{2}}\cdot 2^{-1}\cdot\sqrt{8}}{\sqrt{2}}$ uten kalkulator.`, navn: "En sammensatt oppgave", los: [
        D`Bare ganging og deling, og alle tallene er potenser av 2. Da skriver vi alt med grunntallet 2.`,
        D`$4^{\frac{3}{2}}=(2^2)^{\frac{3}{2}}=2^3$, $\sqrt{8}=(2^3)^{\frac{1}{2}}=2^{\frac{3}{2}}$ og $\sqrt{2}=2^{\frac{1}{2}}$.`,
        D`Eksponenten blir $3+(-1)+\frac{3}{2}-\frac{1}{2}=3$. Svaret er $2^3=8$.`,
        D`En annen vei: $\frac{\sqrt{8}}{\sqrt{2}}=\sqrt{4}=2$, og $4^{\frac{3}{2}}\cdot 2^{-1}=8\cdot\frac{1}{2}=4$. Da er svaret $4\cdot 2=8$. To veier til samme svar er den beste kontrollen som finnes.`] },
      { eks: D`Lysfarten er $3\cdot 10^8$ m/s. Et lysår er avstanden lyset går på ett år. Skriv ett lysår i meter på standardform, og finn hvor lang tid en sonde i 17 km/s bruker til Proxima Centauri, som er 4,2 lysår unna.`, navn: "En oppgave med hjelpemidler", los: [
        D`Ett år er $365\cdot 24\cdot 3600=31\,536\,000\approx 3,15\cdot 10^7$ sekunder.`,
        D`Ett lysår er $3\cdot 10^8\cdot 3,15\cdot 10^7=9,45\cdot 10^{15}\approx 9,5\cdot 10^{15}$ m.`,
        D`Avstanden er $4,2\cdot 9,5\cdot 10^{15}\approx 4,0\cdot 10^{16}$ m, og farten er $1,7\cdot 10^4$ m/s. Tiden blir $\frac{4,0\cdot 10^{16}}{1,7\cdot 10^4}\approx 2,4\cdot 10^{12}$ s.`,
        D`Vi gjør om til år: $\frac{2,4\cdot 10^{12}}{3,15\cdot 10^7}\approx 7,5\cdot 10^4$, altså omtrent 75 000 år. Sonden Voyager 1 har omtrent denne farten.`] },
      { tab: [["Kjennetegn", "Prøv dette"], ["Rot av et stort tall", "Finn det største kvadrattallet som går opp i det"], ["Bokstaver med ulike eksponenter over og under brøkstreken", "Ta én bokstav om gangen, og trekk fra eksponentene"], ["Ulike grunntall, men samme «familie»", D`Skriv alt med det minste grunntallet, som $27=3^3$`], ["Rot i nevneren", "Gang over og under med roten"], ["Sum av tall på standardform", "Gjør tierpotensene like først"]], t: "En liten huskeliste" },
      { tab: [["Når det står …", "… vil oppgaven ha"], ["Regn ut, bestem, finn", "Et svar med mellomregning"], ["Eksakt", "Røtter og brøker, ikke desimaltall"], ["Vis at", "Svaret er gitt. Det er veien dit du får poeng for, så hvert steg må stå der"], ["Forklar, begrunn", "Setninger, gjerne sammen med en figur eller en utregning"], ["Vurder, drøft", "Argumenter for og imot, og en konklusjon"]], t: "Ordene i oppgaven forteller hva slags svar som ventes. De er de samme i hele boka og på eksamen." },
      D`Regn oppgavene på et ark, med mellomregning. Sammenlign med fasiten til slutt, ikke underveis. Står du fast, går du tilbake til eksemplet som likner mest, og prøver så oppgaven en gang til uten å se.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Regn ut $5^0+2^{-2}+16^{\frac{1}{2}}$.`, svar: D`$1+\frac{1}{4}+4=\frac{21}{4}$, altså 5,25.` },
      { grad: 1, sp: UTEN + D`Skriv 0,00036 på standardform.`, svar: D`$3,6\cdot 10^{-4}$` },
      { grad: 2, sp: UTEN + D`Skriv så enkelt som mulig: $\frac{(a^2b)^3\cdot b^{-1}}{a^4\cdot b^2}$`, svar: D`$\frac{a^6b^3b^{-1}}{a^4b^2}=a^2b^0=a^2$` },
      { grad: 2, sp: UTEN + D`Trekk sammen: $\sqrt{45}-\sqrt{20}+\sqrt{5}$`, svar: D`$3\sqrt{5}-2\sqrt{5}+\sqrt{5}=2\sqrt{5}$` },
      { grad: 3, sp: UTEN + D`Regn ut og skriv svaret på standardform: $\frac{4,5\cdot 10^{-3}\cdot 2\cdot 10^7}{3\cdot 10^{-2}}$`, svar: D`$\frac{9\cdot 10^4}{3\cdot 10^{-2}}=3\cdot 10^6$` },
      { grad: 3, sp: UTEN + D`Skriv som én potens av 3: $\frac{9^2\cdot\sqrt{3}}{27}$`, svar: D`$3^4\cdot 3^{\frac{1}{2}}\cdot 3^{-3}=3^{\frac{3}{2}}$` },
      { grad: 4, sp: UTEN + D`En rettvinklet trekant har katetene $\sqrt{6}$ og $\sqrt{10}$. Finn hypotenusen og arealet eksakt.`, svar: D`Hypotenusen er $\sqrt{6+10}=4$. Arealet er $\frac{\sqrt{6}\cdot\sqrt{10}}{2}=\frac{\sqrt{60}}{2}=\sqrt{15}$.` },
      { grad: 4, sp: MED + D`Et rødt blodlegeme er omtrent $8\cdot 10^{-6}$ m bredt. En voksen har rundt $2,5\cdot 10^{13}$ av dem. Hvor lang blir rekka hvis alle ligger etter hverandre? Hvor mange ganger rundt ekvator ($4,0\cdot 10^7$ m) er det?`, svar: D`$8\cdot 10^{-6}\cdot 2,5\cdot 10^{13}=2\cdot 10^8$ m, altså 200 000 km. Det er $\frac{2\cdot 10^8}{4\cdot 10^7}=5$ ganger rundt jorda.` },
      { grad: 5, sp: UTEN + D`Vis at $\frac{1}{\sqrt{2}+1}+\frac{1}{\sqrt{3}+\sqrt{2}}+\frac{1}{2+\sqrt{3}}=1$.`, svar: D`Gang over og under med differansen. Første brøk: $\frac{\sqrt{2}-1}{2-1}=\sqrt{2}-1$. De to neste: $\sqrt{3}-\sqrt{2}$ og $2-\sqrt{3}$. Summen er $\sqrt{2}-1+\sqrt{3}-\sqrt{2}+2-\sqrt{3}=1$.` },
      { grad: 5, sp: UTEN + D`Løs likningen $9^{x+1}=27^{x-2}$.`, svar: D`$3^{2x+2}=3^{3x-6}$, så $2x+2=3x-6$ og $x=8$.` }
    ] }
  ],
  sam: [
    D`Når grunntallet er det samme, legger vi sammen eksponentene når vi ganger, og trekker fra når vi deler. En potens av en potens: gang eksponentene.`,
    D`$a^0=1$, $a^{-n}=\frac{1}{a^n}$ og $a^{\frac{m}{n}}=\sqrt[n]{a^m}$. Vi har valgt disse betydningene fordi reglene da gjelder for alle eksponenter.`,
    D`Standardform er $k\cdot 10^n$ med $1\leq k<10$. Gang og del tallene og tierpotensene hver for seg. Gjør tierpotensene like før du legger sammen.`,
    D`$\sqrt{a}\cdot\sqrt{b}=\sqrt{ab}$, men $\sqrt{a+b}$ er **ikke** $\sqrt{a}+\sqrt{b}$.`,
    D`Forenkle en rot ved å ta ut det største kvadrattallet: $\sqrt{72}=\sqrt{36\cdot 2}=6\sqrt{2}$.`,
    D`$\sqrt{a}$ er aldri negativ. Likningen $x^2=a$ har to løsninger, $x=\pm\sqrt{a}$, når $a>0$.`] },
{ navn: "Prosent og enheter", laer: [
    "Bruke vekstfaktor til å regne framover, bakover og over flere perioder",
    "Skille mellom prosent, promille og prosentpoeng",
    "Regne med sammensatte enheter, og bruke enheten som kontroll",
    "Sette opp enkle formler for størrelser som endrer seg i samme takt"],
  inn: [D`«Boligprisene steg med 8 %.» «Renta gikk opp et halvt prosentpoeng.» «Bilen bruker 0,6 liter per mil.» Slike setninger er små matematiske modeller. De forteller hvordan én størrelse henger sammen med en annen.

  I dette fjellet av tall er det én idé som gjør nesten hele jobben: å gange med én faktor. Den idéen bærer langt. Når du senere møter eksponentialfunksjoner, er det vekstfaktoren herfra som dukker opp igjen.`],
  del: [
  { navn: "Prosent og vekstfaktor", ferd: ["m11-vekstfaktor"], inn: [
      D`En jakke koster 800 kr og settes opp 15 %. Du kan finne 15 % av 800, som er 120, og legge til. Det tar to steg. Men tenk på hva du betaler til slutt: hele den gamle prisen (100 %) og 15 % til, altså 115 % av 800 kr. Det er ett steg:

      $$800\cdot 1,15=920$$

      Tallet 1,15 kaller vi **vekstfaktoren**. Vi skriver den ofte som $v$.`,
      { f: F.svg(420, 176, `<rect x="60" y="22" width="260" height="42" fill="${FARGE.bla}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(190, 49, "800 kr = 100 %", { s: 17 }) + F.tx(52, 49, "før", { s: 16, a: "end" }) + `<rect x="60" y="86" width="260" height="42" fill="${FARGE.bla}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="2"/><rect x="320" y="86" width="39" height="42" fill="${FARGE.oransje}" fill-opacity=".55" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(190, 113, "100 %", { s: 17 }) + F.tx(340, 113, "15 %", { s: 14 }) + F.tx(52, 113, "etter", { s: 16, a: "end" }) + F.tx(210, 162, "115 % av 800 kr = 1,15 · 800 kr = 920 kr", { s: 17, f: "rod" }), { alt: "Prosentvis økning vist med søyler", maks: 460 }), t: "Den nye prisen er hele den gamle og 15 % til." },
      D`Hvorfor virker det alltid? La den gamle verdien være $G$. Øker den med $p$ prosent, legger vi til $\frac{p}{100}$ av $G$. Da er $G$ en felles faktor:

      $$G+\frac{p}{100}\cdot G=G\cdot\left(1+\frac{p}{100}\right)$$

      Parentesen er vekstfaktoren. Går verdien ned, trekker vi fra i stedet. Settes jakka ned 30 %, betaler du 70 %, og $v=0,70$.`,
      { regel: D`**Økning på $p$ %:** $v=1+\frac{p}{100}$. **Nedgang på $p$ %:** $v=1-\frac{p}{100}$.

        $$\text{ny verdi}=\text{gammel verdi}\cdot v\qquad v=\frac{\text{ny verdi}}{\text{gammel verdi}}$$`, navn: "Vekstfaktor" },
      { eks: D`Folketallet i Norge var 5 594 340 ved starten av 2025 og 5 627 400 ett år senere. Hvor mange prosent økte det?`, los: [
        D`Finn vekstfaktoren ved å dele ny verdi på gammel: $v=\frac{5\,627\,400}{5\,594\,340}\approx 1,0059$.`,
        D`Oversett tilbake: 1,0059 betyr 100,59 % av det gamle. Økningen er 0,59 %.`,
        D`Kontroll: 1 % av 5,6 millioner er 56 000. Folketallet økte med 33 060, litt over halvparten av det. Det stemmer. (Tall fra Statistisk sentralbyrå.)`] },
      { eks: D`En sykkel koster 6 960 kr etter at prisen er satt ned 20 %. Hva kostet den før?`, los: [
        D`Vi kjenner den *nye* verdien. Nedgang på 20 % gir $v=0,80$, så $G\cdot 0,80=6960$.`,
        D`Del på vekstfaktoren: $G=\frac{6960}{0,80}=8700$. Sykkelen kostet 8700 kr.`,
        D`Kontroll: 20 % av 8700 er 1740, og $8700-1740=6960$.`] },
      { feil: D`Sykkelen koster 6960 kr etter 20 % avslag. Før kostet den $6960\cdot 1,20=8352$ kr.`, rett: D`De 20 prosentene ble regnet av den **gamle** prisen, som var høyere. Å legge til 20 % av den nye prisen gir for lite. Å gange med 0,80 oppheves av å *dele* på 0,80.` },
      D`### Flere endringer etter hverandre
      En aksje til 500 kr stiger 20 % det første året og faller 20 % det neste. Er vi tilbake ved start? Følg faktorene: $500\cdot 1,20=600$, og så $600\cdot 0,80=480$. Nei, vi har tapt 20 kr.

      Den samlede vekstfaktoren er $1,20\cdot 0,80=0,96$. Det er en nedgang på 4 %. Grunnen er at fallet på 20 % ble regnet av 600 kr, ikke av 500 kr. Prosenter av ulike grunnlag kan ikke legges sammen, men faktorer kan ganges.`,
      { f: stolper([["Start", 500, "bla", "500 kr"], ["Etter +20 %", 600, "gronn", "600 kr"], ["Etter −20 %", 480, "oransje", "480 kr"]], { b: 400, h: 190 }), t: "Opp 20 % og ned 20 % fører ikke tilbake til start." },
      { regel: D`Endrer en størrelse seg flere ganger, er den samlede vekstfaktoren **produktet** av vekstfaktorene. Er endringen like stor $n$ ganger på rad, blir verdien

        $$G\cdot v^n$$`, navn: "Flere perioder" },
      { eks: D`Leila setter 20 000 kr på en konto med 3,5 % rente i året. Hvor mye står det der etter 6 år? Hvor mange prosent har beløpet vokst med til sammen?`, los: [
        D`Vekstfaktoren er $1+\frac{3,5}{100}=1,035$. Den virker seks ganger: $20\,000\cdot 1,035^6\approx 24\,585$.`,
        D`Det står omtrent 24 585 kr på kontoen.`,
        D`Samlet vekstfaktor er $1,035^6\approx 1,229$. Beløpet har vokst med omtrent 22,9 %. Det er mer enn $6\cdot 3,5\,\%=21\,\%$, fordi Leila også får renter av rentene.`] },
      { eks: D`Et beløp vokste med til sammen 44 % på to år, like mange prosent hvert år. Hvor mye var det per år?`, los: [
        D`Kall den årlige vekstfaktoren $v$. To like endringer gir $v\cdot v=1,44$, altså $v^2=1,44$.`,
        D`Da er $v=\sqrt{1,44}=1,20$. En vekstfaktor kan ikke være negativ, så vi bruker bare den positive roten.`,
        D`Veksten var 20 % per år, ikke 22 %. Halvparten av 44 er for mye, for det andre året regnes 20 % av et større beløp.`] },
      { tenk: D`Butikken har «30 % på alt, og 20 % ekstra i kassa». Er det 50 % til sammen? Betyr det noe hvilket avslag som trekkes først?`, svar: D`$0,70\cdot 0,80=0,56$. Du betaler 56 %, så avslaget er 44 %. Rekkefølgen betyr ingenting, for $0,80\cdot 0,70$ er det samme.` }
    ], oppg: [
      { grad: 3, sp: D`En genser selges med 25 % merverdiavgift lagt til og koster da 625 kr. Hvor mange kroner av prisen er avgift? Hvor mange prosent av *utsalgsprisen* er det?`, svar: D`Uten avgift: $\frac{625}{1,25}=500$ kr. Avgiften er 125 kr. $\frac{125}{625}=0,20=20\,\%$ av utsalgsprisen.` },
      { grad: 4, sp: D`En pris settes først ned 20 %. Hvor mange prosent må den settes opp for å komme tilbake til det den var?`, svar: D`$0,80\cdot v=1$ gir $v=\frac{1}{0,80}=1,25$. Den må opp 25 %.` },
      { grad: 5, sp: D`En pris settes opp $p$ % og deretter ned $p$ %. Vis at den alltid ender lavere enn den startet (når $p>0$).`, linjer: 4, svar: D`Skriv $x=\frac{p}{100}$. Samlet vekstfaktor er $(1+x)(1-x)=1-x^2$. Siden $x^2>0$, er faktoren mindre enn 1, og prisen har gått ned.` }
    ] },
  { navn: "Promille og prosentpoeng", ferd: ["m11-promille"], inn: [
      D`Flåmsbana går fra fjorden i Aurland til Myrdal på høyfjellet, 864 meter over havet. Der linja er brattest, er stigningen 55 promille. Det høres ikke mye ut. Likevel er den en av de bratteste jernbanene i verden med vanlige skinner. For å forstå tallet må vi vite hva en promille er, og hva stigning betyr.`,
      { regel: D`**Prosent** (%) betyr «av hundre» og **promille** (‰) betyr «av tusen»:

        $$1\,\%=\frac{1}{100}=0,01\qquad 1\,‰=\frac{1}{1000}=0,001\qquad 1\,\%=10\,‰$$`, navn: "Prosent og promille" },
      D`Vi bruker promille når andelen er så liten at prosenten ville fått mange nuller. Havvann inneholder omtrent 35 ‰ salt, altså 35 gram i hvert kilo. Vi kunne skrevet 3,5 %, og det er den samme andelen. Regnemåten er også den samme, bare med 1000 i stedet for 100.`,
      { eks: D`En kommune krever 3 ‰ eiendomsskatt av et hus som er verdsatt til 2 400 000 kr. Hvor stor er skatten?`, los: [
        D`3 ‰ er $\frac{3}{1000}=0,003$.`,
        D`$2\,400\,000\cdot 0,003=7200$. Skatten er 7200 kr i året.`,
        D`Overslag: 1 ‰ av 2,4 millioner er 2400 kr. Tre av dem er 7200 kr.`] },
      D`### Stigning
      **Stigning** er høyden opp delt på avstanden bortover. En vei som går 8 meter opp på 100 meter bortover, har stigningen $\frac{8}{100}=8\,\%$. På jernbane bruker vi promille, for tog klarer bare svært slake bakker.`,
      { f: geo({ p: { A: [0, 0], B: [10, 0], C: [10, 1.6] }, flate: [["ABC", "gronn"]], l: [["AB", "1000 m bortover"], ["BC", "55 m opp"], ["AC", "", { f: "bla" }]], v: [["ABC", "90"]], n: { A: "", B: "", C: "" }, b: 400, hoy: 130, kant: 40, ekstra: (X, Y) => "" }), t: D`Stigning på 55 ‰. Tegningen er gjort brattere enn virkeligheten, ellers ville den sett nesten flat ut.` },
      { eks: D`Flåmsbana er 20,2 km lang, og den stiger fra 2 til 864 meter over havet. Hva er den gjennomsnittlige stigningen?`, los: [
        D`Høyden er $864-2=862$ m. Lengden er 20 200 m. Vi regner i samme enhet.`,
        D`Stigningen er $\frac{862}{20\,200}\approx 0,0427=42,7\,‰$.`,
        D`20,2 km er målt langs skinnene, ikke rett bortover. For så slake bakker er forskjellen liten: Pytagoras gir $\sqrt{20\,200^2-862^2}\approx 20\,182$ m. Stigningen blir fremdeles 42,7 ‰. Å se om en forenkling betyr noe, er en viktig del av modellering.`] },
      D`### Poeng eller prosent?
      Renta på et lån går fra 4 % til 5 %. Har den økt med 1 % eller med 25 %? Begge tallene er på bordet, men de svarer på ulike spørsmål.

      - **Forskjellen** mellom satsene er $5-4=1$. Vi kaller det ett **prosentpoeng**.
      - **I prosent** måler vi forskjellen mot det vi startet med: $\frac{5-4}{4}=0,25=25\,\%$.

      Den som betaler renter av 2 millioner, går fra 80 000 til 100 000 kr i året. Det er 25 % mer, så økningen merkes godt selv om det «bare» er ett poeng.`,
      { f: stolper([["Før", 4, "bla", "4 %"], ["Etter", 5, "oransje", "5 %"]], { b: 300, h: 180, topp: 5.4 }), t: "Forskjellen er 1 prosentpoeng. Søylen er blitt 25 % høyere." },
      { feil: D`Et parti gikk fra 10 % til 15 % på en meningsmåling og «økte med 5 %».`, rett: D`Det økte med 5 **prosentpoeng**. I prosent økte det med $\frac{5}{10}=50\,\%$. Ordet «poeng» forteller at vi snakker om forskjellen mellom to prosenttall.` },
      { eks: D`I 2015 var 17,1 % av de nye personbilene i Norge elbiler. I 2025 var andelen 95,9 %. Beskriv endringen med både prosentpoeng og vekstfaktor.`, los: [
        D`Forskjellen er $95,9-17,1=78,8$ prosentpoeng.`,
        D`Vekstfaktoren er $\frac{95,9}{17,1}\approx 5,61$. Andelen ble mer enn fem ganger så stor.`,
        D`Kan den vokse like mye en gang til? Nei. En andel kan aldri bli mer enn 100 %. Det skal vi huske når vi lager modeller i kapittel 11. (Tall fra Statistisk sentralbyrå.)`] },
      { tenk: D`To medisiner halverer risikoen for en sykdom. Den ene fra 20 % til 10 %, den andre fra 2 ‰ til 1 ‰. Er de like nyttige? Bruk ordene prosent og poeng i svaret.`, svar: D`I prosent er nedgangen like stor, 50 %. Men i poeng er den første 10 prosentpoeng og den andre bare 0,1 prosentpoeng. Av 1000 personer slipper 100 sykdommen med den første og 1 med den andre.` }
    ], oppg: [
      { grad: 3, sp: D`En rullestolrampe skal ikke være brattere enn 1 : 15. Hvor mange promille er det? Hvor lang må den være (bortover) for å komme 45 cm opp?`, svar: D`$\frac{1}{15}\approx 0,0667=66,7\,‰$. Lengden er $45\cdot 15=675$ cm $=6,75$ m.` },
      { grad: 4, sp: D`En avis skriver: «Arbeidsledigheten falt fra 4,0 % til 3,6 %, en nedgang på 0,4 %.» Rett setningen på to måter, slik at begge blir riktige.`, svar: D`«… en nedgang på 0,4 prosentpoeng.» Eller: $\frac{0,4}{4,0}=10\,\%$, altså «… en nedgang på 10 %.»` },
      { grad: 5, sp: D`En løsning på 2 kg inneholder 9 ‰ salt. Hvor mye rent vann må tappes i for at saltinnholdet skal bli 6 ‰?`, svar: D`Saltet veier $2000\cdot 0,009=18$ g. Da må hele løsningen veie $\frac{18}{0,006}=3000$ g. Det må i 1 kg vann.` }
    ] },
  { navn: "Sammensatte enheter", ferd: ["m11-enheter"], inn: [
      D`I 1999 brant romsonden *Mars Climate Orbiter* opp i atmosfæren til Mars. Et dataprogram oppga skyvekraften i en amerikansk enhet, mens et annet trodde tallet var i den metriske. Regningen var riktig, men enheten var feil. Tall uten enhet er bare halve svaret.`,
      { regel: D`En **sammensatt enhet** er bygd av andre enheter. Ordet «per» betyr **delt på**:

        $$\text{fart}=\frac{\text{km}}{\text{h}}\qquad\text{tetthet}=\frac{\text{g}}{\text{cm}^3}\qquad\text{literpris}=\frac{\text{kr}}{\text{L}}$$

        Enheten forteller altså hvilket regnestykke som ligger bak.`, navn: "Sammensatte enheter" },
      D`### Enheter kan regnes med
      Vi kan gange, dele og forkorte enheter som om de var bokstaver. Kjører du 80 km/h i 1,5 timer, blir det

      $$80\,\frac{\text{km}}{\text{h}}\cdot 1,5\,\text{h}=120\,\text{km}$$

      Timene over og under brøkstreken forsvinner, og kilometer står igjen. Hadde du delt i stedet, ville enheten blitt km/h², og da vet du at regnestykket er feil. Dette er den raskeste kontrollen som finnes, og den virker for alle formler.`,
      D`### Å regne om
      Å regne om er å bytte ut enheten med noe som er like mye. Fra km/h til m/s bytter vi 1 km med 1000 m og 1 h med 3600 s:

      $$72\,\frac{\text{km}}{\text{h}}=72\cdot\frac{1000\,\text{m}}{3600\,\text{s}}=\frac{72}{3,6}\,\frac{\text{m}}{\text{s}}=20\,\frac{\text{m}}{\text{s}}$$

      Tallet 3,6 er ikke magisk. Det er $\frac{3600}{1000}$. Glemmer du om du skal gange eller dele, kan du tenke at en rask gåtur er 5 km/h, og at det ikke er mer enn et par meter i sekundet.`,
      { f: F.svg(420, 140, [[70, "km/h", "bla"], [350, "m/s", "gronn"]].map(([x, t, f]) => `<rect x="${x - 55}" y="46" width="110" height="48" rx="6" fill="${FARGE[f]}" fill-opacity=".22" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(x, 77, t, { s: 20 })).join("") + F.linje(130, 58, 290, 58, { pil: true, b: 2.6, f: "rod" }) + F.linje(290, 84, 130, 84, { pil: true, b: 2.6, f: "oransje" }) + F.tx(210, 44, "del på 3,6", { s: 17, f: "rod" }) + F.tx(210, 110, "gang med 3,6", { s: 17, f: "oransje" }), { alt: "Omregning mellom km/h og m/s", maks: 420 }) },
      { eks: D`Usain Bolt løp 100 meter på 9,58 sekunder i 2009. Hva var snittfarten i km/h?`, los: [
        D`Farten er strekning delt på tid: $\frac{100\,\text{m}}{9,58\,\text{s}}\approx 10,44$ m/s.`,
        D`Fra m/s til km/h ganger vi med 3,6: $10,44\cdot 3,6\approx 37,6$ km/h.`,
        D`Rimelig? Det er raskere enn en syklist i bytrafikk, men tregere enn en bil. Toppfarten midt i løpet var enda høyere, for snittet tar med starten.`] },
      { eks: D`Gull har tettheten 19,3 g/cm³. Hvor stort er volumet til en gullbarre på 1 kg?`, los: [
        D`Tetthet er masse delt på volum: $\rho=\frac{m}{V}$. Vi vil ha $V$, så vi ganger med $V$ og deler på $\rho$: $V=\frac{m}{\rho}$.`,
        D`Massen må være i gram, siden tettheten er i gram: $V=\frac{1000\,\text{g}}{19,3\,\text{g/cm}^3}\approx 51,8$ cm³.`,
        D`Det er en liten kloss, omtrent $3\cdot 4\cdot 4,3$ cm. En kartong melk full av gull ville veid 19,3 kg.`] },
      { f: F.svg(400, 170, `<rect x="30" y="30" width="110" height="110" fill="${FARGE.gul}" fill-opacity=".25" stroke="${FARGE.ink}" stroke-width="2.2"/>` + Array.from({ length: 9 }, (_, i) => F.linje(41 + i * 11, 30, 41 + i * 11, 140, { b: .8, f: "graa" }) + F.linje(30, 41 + i * 11, 140, 41 + i * 11, { b: .8, f: "graa" })).join("") + `<rect x="30" y="129" width="11" height="11" fill="${FARGE.rod}" fill-opacity=".8"/>` + F.tx(85, 22, "1 m = 10 dm", { s: 16 }) + F.tx(85, 162, "1 m² = 100 dm²", { s: 16, f: "bla" }) + F.tx(176, 64, "Lengder: gang med 10", { s: 16, a: "start" }) + F.tx(176, 92, "Arealer: gang med 10² = 100", { s: 16, a: "start" }) + F.tx(176, 120, "Volumer: gang med 10³ = 1000", { s: 16, a: "start" }), { alt: "En kvadratmeter delt i hundre kvadratdesimeter", maks: 440 }), t: D`Ett steg i lengde blir to steg i areal og tre i volum. Derfor er 1 m³ = 1000 dm³ = 1000 liter.` },
      { feil: D`1 time og 45 minutter er 1,45 timer.`, rett: D`Det er 60 minutter i en time, ikke 100. $\frac{45}{60}=0,75$, så det er 1,75 timer. Regner du med 1,45, blir farten altfor høy.` },
      { eks: D`En bil bruker 0,55 liter bensin per mil. Bensinen koster 21,50 kr per liter, og bilen kjører 1200 mil i året. Hvor mye koster bensinen?`, los: [
        D`Skriv opp enhetene først og se hva som må forkortes: $\frac{\text{L}}{\text{mil}}\cdot\frac{\text{kr}}{\text{L}}\cdot\text{mil}=\text{kr}$. Alt skal ganges.`,
        D`$0,55\cdot 21,50\cdot 1200=14\,190$. Bensinen koster 14 190 kr i året.`,
        D`Den samme tenkemåten gir en formel. Kjører bilen $x$ mil, er kostnaden $K(x)=0,55\cdot 21,50\cdot x=11,825x$ kroner. Tallet foran $x$ er kroner per mil.`] },
      { tenk: D`Du sykler til skolen i 10 km/h og hjem samme vei i 30 km/h. Hvorfor er ikke snittfarten 20 km/h? Finn den riktige.`, svar: D`Du bruker mye lengre tid på den sakte turen, så den teller mest. Velg for eksempel 30 km hver vei: 3 timer dit og 1 time hjem. Det er 60 km på 4 timer, altså 15 km/h. Lengden på veien betyr ikke noe for svaret.` }
    ], oppg: [
      { grad: 2, sp: D`Vann har tettheten 1000 kg/m³. Hvor mange g/cm³ er det?`, svar: D`$\frac{1000\cdot 1000\,\text{g}}{1\,000\,000\,\text{cm}^3}=1$ g/cm³` },
      { grad: 4, sp: D`I en formel for bremselengde står det $s=\frac{v^2}{2\cdot a}$, der $v$ er fart i m/s og $a$ er i m/s². Vis at enheten til $s$ blir meter.`, svar: D`$\frac{(\text{m/s})^2}{\text{m/s}^2}=\frac{\text{m}^2}{\text{s}^2}\cdot\frac{\text{s}^2}{\text{m}}=\text{m}$. Tallet 2 har ingen enhet.` },
      { grad: 5, sp: D`Du sykler en strekning i farten $a$ og samme vei tilbake i farten $b$. Vis at snittfarten er $\frac{2ab}{a+b}$.`, linjer: 4, svar: D`La strekningen være $s$. Tiden er $\frac{s}{a}+\frac{s}{b}=\frac{s(a+b)}{ab}$. Snittfarten er $2s$ delt på dette: $\frac{2ab}{a+b}$.` }
    ] },
  { navn: "Test deg selv", km: "KM12756 KM12762", inn: [
      D`Oppgaver med prosent og enheter er sjelden vanskelige å regne ut. Det vanskelige er å oversette teksten til et regnestykke. Her er tre spørsmål som sorterer nesten alt:

      1. **Hva er 100 %?** Prosent er alltid *av* noe. Skriv opp hva grunnlaget er, og om du kjenner det. Kjenner du det ikke, må du dele på vekstfaktoren.
      2. **Skjer det én eller flere endringer?** Flere endringer betyr å gange faktorer, aldri å legge sammen prosenter.
      3. **Hvilken enhet skal svaret ha?** Skriv enhetene ved siden av tallene og se hvilke som må forkortes.`,
      { f: F.svg(440, 150, [[70, "gammel verdi", "bla", 112], [370, "ny verdi", "gronn", 100]].map(([x, t, f, b]) => `<rect x="${x - b / 2}" y="50" width="${b}" height="48" rx="6" fill="${FARGE[f]}" fill-opacity=".22" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(x, 80, t, { s: 16 })).join("") + F.linje(132, 62, 314, 62, { pil: true, b: 2.6, f: "rod" }) + F.linje(314, 88, 132, 88, { pil: true, b: 2.6, f: "oransje" }) + F.tx(222, 48, "gang med vekstfaktoren", { s: 16, f: "rod" }) + F.tx(222, 114, "del på vekstfaktoren", { s: 16, f: "oransje" }), { alt: "Fra gammel til ny verdi og tilbake", maks: 440 }), t: "Framover ganger du. Bakover deler du." },
      { eks: D`Verdien av en bil faller 18 % det første året og deretter 12 % hvert år. Etter fire år er den verdt 223 500 kr. Hva kostet den som ny?`, navn: "Bakover gjennom flere endringer", los: [
        D`Sett opp historien framover først. La nyprisen være $x$. Ett år med 0,82 og tre år med 0,88 gir $x\cdot 0,82\cdot 0,88^3=223\,500$.`,
        D`Den samlede vekstfaktoren er $0,82\cdot 0,88^3\approx 0,5588$. Bilen har altså mistet omtrent 44 % av verdien.`,
        D`Del på faktoren: $x=\frac{223\,500}{0,5588}\approx 399\,964$. Bilen kostet omtrent 400 000 kr.`,
        D`Kontroll framover: $400\,000\cdot 0,82\cdot 0,88^3\approx 223\,525$. Det passer med det vi fikk oppgitt.`] },
      { eks: D`Regnet et døgn var 40 mm. Et tak er 120 m² (sett ovenfra). Hvor mange liter vann falt på taket?`, navn: "Når enhetene er oppgaven", los: [
        D`40 mm regn betyr et 40 mm høyt lag vann over hele flaten. Volumet er grunnflate ganger høyde.`,
        D`Bruk samme enhet: 40 mm = 0,040 m. Da er $V=120\,\text{m}^2\cdot 0,040\,\text{m}=4,8\,\text{m}^3$.`,
        D`1 m³ er 1000 liter, så det falt 4800 liter. Det er fint å huske at 1 mm regn alltid er 1 liter per kvadratmeter.`] },
      D`Legg merke til at begge eksemplene starter med å beskrive situasjonen i vanlige ord eller med en enkel likning. Først etterpå kommer tallene. Den vanen sparer deg for de fleste feilene i tekstoppgaver.

      En modell med vekstfaktor bygger alltid på en antakelse: at endringen er *like mange prosent* i hver periode. En bil som faller 12 % hvert år, blir aldri verdt null i modellen, men i virkeligheten havner den på skraphaugen en dag. En befolkning som vokser 1 % i året, kan ikke gjøre det i tusen år. Spør derfor hvor langt fram det er rimelig å regne, og skriv det i svaret. Det gir uttelling på eksamen, og det er god vane ellers også.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Skriv vekstfaktoren til a) 7 % økning, b) 0,5 % økning og c) 35 % nedgang.`, svar: D`a) 1,07 b) 1,005 c) 0,65` },
      { grad: 1, sp: UTEN + D`Gjør om 54 km/h til m/s.`, svar: D`$\frac{54}{3,6}=15$ m/s` },
      { grad: 2, sp: UTEN + D`En vare koster 360 kr etter en prisøkning på 20 %. Hva kostet den før?`, svar: D`$\frac{360}{1,20}=300$ kr` },
      { grad: 2, sp: UTEN + D`En sats går fra 8 ‰ til 10 ‰. Beskriv økningen med promillepoeng og med prosent.`, svar: D`2 promillepoeng, og $\frac{2}{8}=25\,\%$.` },
      { grad: 3, sp: MED + D`En hytte steg 5 %, 8 % og 11 % i verdi tre år på rad. Hvor mange prosent steg den til sammen?`, svar: D`$1,05\cdot 1,08\cdot 1,11\approx 1,259$, altså 25,9 %.` },
      { grad: 3, sp: MED + D`Lyd går omtrent 340 m/s i luft. Du ser et lyn og hører tordenen 7 sekunder senere. Hvor mange km unna var lynet? Forklar hvorfor «del på tre» er en god tommelfingerregel.`, svar: D`$340\cdot 7=2380$ m, omtrent 2,4 km. På 3 s går lyden $1020$ m, altså omtrent 1 km.` },
      { grad: 4, sp: MED + D`Et kakestykke på 80 g inneholder 26 % sukker. Et annet på 120 g inneholder 16 %. Du spiser begge. Hvor mange prosent sukker var det i maten til sammen?`, svar: D`Sukker: $80\cdot 0,26+120\cdot 0,16=20,8+19,2=40$ g av 200 g. Det er 20 %.` },
      { grad: 4, sp: MED + D`Prisen på en vare økte like mange prosent to år på rad, fra 250 kr til 302,50 kr. Hvor mange prosent var det hvert år?`, svar: D`$v^2=\frac{302,50}{250}=1,21$, så $v=1,10$. Det var 10 % hvert år.` },
      { grad: 5, sp: UTEN + abc(D`Lønna til Jonas øker med $p$ % i året. Prisene øker med 2 % i året.`, D`Lønna øker 5 % ett år. Hvor mange prosent mer kan han kjøpe for lønna, omtrent? Sett opp regnestykket.`, D`Hvorfor er ikke svaret nøyaktig 3 %?`), svar: svar(D`$\frac{1,05}{1,02}\approx 1,029$, altså omtrent 2,9 %.`, D`Kjøpekraften er lønn *delt på* priser. Vi deler vekstfaktorer, vi trekker ikke fra prosenter.`) }
    ] }
  ],
  sam: [
    D`Vekstfaktoren er $1+\frac{p}{100}$ ved økning og $1-\frac{p}{100}$ ved nedgang. Ny verdi er gammel verdi ganger vekstfaktoren.`,
    D`Regner du bakover, **deler** du på vekstfaktoren.`,
    D`Flere endringer: gang vekstfaktorene. Like store endringer $n$ ganger gir $G\cdot v^n$.`,
    D`Promille er tusendeler: $1\,\%=10\,‰$. **Poeng** er forskjellen mellom to satser, **prosent** er forskjellen målt mot starten.`,
    D`«Per» betyr delt på. Regn med enhetene som med bokstaver, og bruk dem til å kontrollere svaret.`,
    D`Fra km/h til m/s deler du på 3,6. Fra m/s til km/h ganger du med 3,6.`] },
]);
}
