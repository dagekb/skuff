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
const a2 = Math.abs(nx) * g.navn.length * 4.1 + Math.abs(ny) * 7 + 7; // hele navnet skal ligge på samme side av kurven
    if (globalThis.KODELISTE) { const lx = M.X(v) + nx * a2 + (g.dx || 0), ly = M.Y(g.f(v)) - ny * a2 + (g.dy || 0), w = g.navn.length * 4.3; if (!(lx - w > -4 && lx + w < M.b + 4 && ly > 6 && ly < M.h - 4)) console.log("  navn utenfor: " + g.navn, Math.round(lx - w), Math.round(lx + w), Math.round(ly), M.b, M.h); }
    s += tx(M.X(v) + nx * a2 + (g.dx || 0), M.Y(g.f(v)) - ny * a2 + 5.5 + (g.dy || 0), g.navn, { s: 15.5, f: g.farge });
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
  if (globalThis.KODELISTE) globalThis.KODELISTE.push([l, ut]); const farg = t => escT(t).replace(/\*\*/g, "*<span></span>*").replace(/(#.*$)|(&quot;.*?&quot;)|\b(def|return|for|in|while|if|elif|else|import|from|and|or|not|True|False|break)\b/g, (m, k, s, o) => k ? `<span style="color:var(--svak);font-weight:500">${k}</span>` : s ? `<span style="color:var(--t-gronn,#167a3e)">${s}</span>` : `<b style="color:var(--fs,#4c3fc4)">${o}</b>`);
  return `<div class="fkode" style="background:color-mix(in srgb,var(--ink) 5%,var(--kort));color:var(--ink);border:1px solid var(--strek);border-radius:4px;font-size:.86em;font-weight:500;display:block;width:max-content;max-width:100%;margin-inline:auto"><div class="fk-inn">${l.map((t, i) => `<div><span style="display:inline-block;width:1.7em;margin-right:.9em;text-align:right;color:var(--svak);user-select:none;-webkit-user-select:none">${i + 1}</span>${farg(t) || " "}</div>`).join("")}</div>${ut ? `<div class="fk-ut" style="background:none;border-top:1px solid var(--strek)"><small style="color:var(--svak);font-family:var(--bhode)">Programmet skriver</small>${ut.map(t => `<div>${escT(t) || " "}</div>`).join("")}</div>` : ""}</div>`;
};
// CAS-vindu: [["Løs(x^2 = 9)", "$x=-3$ eller $x=3$"], …]
const cas = l => `<div class="fkode" style="background:color-mix(in srgb,var(--ink) 3%,var(--kort));color:var(--ink);border:1px solid var(--strek);border-radius:4px;font-size:.86em;font-weight:500;display:block;width:max-content;max-width:100%;margin-inline:auto;white-space:normal">${l.map(([a, b], i) => `<div style="display:flex;gap:1em;padding:.45em 1em;${i ? "border-top:1px solid var(--strek)" : ""}"><span style="color:var(--svak);min-width:1em;text-align:right">${i + 1}</span><span><span style="white-space:pre-wrap">${escT(a)}</span><br><span style="font-family:var(--btekst);font-size:1.12em">→ ${T(b)}</span></span></div>`).join("")}</div>`;
// Stolper ved siden av hverandre der høyden er tallet: [["Før", 400, "bla", "400 kr"], …]
const stolper = (l, { b = 360, h = 190, topp } = {}) => { const M = topp || Math.max(...l.map(x => x[1])), w = (b - 20) / l.length; return F.svg(b, h, l.map(([navn, v, f, t], i) => { const H = v / M * (h - 62), x = 10 + i * w + w * .18; return `<rect x="${n1(x)}" y="${n1(h - 30 - H)}" width="${n1(w * .64)}" height="${n1(H)}" fill="${FARGE[f || "bla"]}" fill-opacity=".55" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(x + w * .32, h - 37 - H, t, { s: 15.5 }) + F.tx(x + w * .32, h - 11, navn, { s: 14.5, v: 600 }); }).join("") + F.linje(6, h - 30, b - 6, h - 30, { b: 2 }), { alt: "Stolpediagram", maks: b * 1.2 }); };
// Oppgaver med deloppgaver: abc("Innledning", "første", "andre"), og fasiten: svar("første", "andre")
const abc = (inn, ...l) => inn + "\n\n" + l.map((x, i) => `${"abcdefgh"[i]}) ${x}`).join("\n\n"), svar = (...l) => l.map((x, i) => `**${"abcdefgh"[i]})** ${x}`).join("\n"), UTEN = "*Uten hjelpemidler.* ", MED = "*Med hjelpemidler.* ";
// Tabell inne i et eksempel, i samme stil som tabellene ellers i boka
const tabell = r => `<table class="b-tab">${r.map((q, i) => `<tr>${q.map(c => i ? `<td>${T(c)}</td>` : `<th>${T(c)}</th>`).join("")}</tr>`).join("")}</table>`;
const hj = { tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED };
bok("matte-1t", { navn: "Matte 1T", under: "Teoretisk matematikk for VG1", fag: ["matte"], trinn: 11, kurs: "1T", sett: ["matte-1T"], hj,
  om: D`Hvorfor er en regel sann? Boka gir deg grunnen først, og så regelen.

  Du starter med tall og bokstaver og ender med å finne toppunkter med den deriverte, regne ut høyden på et fjell uten å gå dit, og bevise at $\sqrt{2}$ aldri kan bli en brøk. Underveis lager du modeller av ekte tall og små programmer som løser likninger ingen formel hjelper deg med.

  Hver del har gjennomregnede eksempler der hvert steg er forklart, oppgaver på fem nivåer og full fasit. Hvert kapittel slutter med «Test deg selv», med oppgaver både med og uten hjelpemidler. Når du er ferdig, står du støtt til både R- og S-matematikken.`,
  ord: {
    algoritme: "En oppskrift med så klare steg at en maskin kan følge den.",
    andregradslikning: D`En likning som kan skrives $ax^2+bx+c=0$ med $a\neq 0$.`,
    arealsetningen: D`Arealet av en trekant er $\frac{1}{2}bc\sin A$, der $A$ er vinkelen mellom sidene $b$ og $c$.`,
    asymptote: "En linje som en graf nærmer seg mer og mer.",
    avvik: "Forskjellen mellom en målt verdi og det modellen gir. Avviket kan være absolutt (i enheter) eller relativt (i prosent).",
    bevis: "En rekke slutninger som viser at noe alltid er sant.",
    bruddpunkt: D`En $x$-verdi der en rasjonal funksjon ikke er definert, fordi nevneren er null.`,
    bunnpunkt: "Et punkt på en graf som er lavere enn punktene rett ved siden av.",
    CAS: "Program som regner med bokstaver og gir eksakte svar.",
    cosinus: "I en rettvinklet trekant: hosliggende katet delt på hypotenusen. På enhetssirkelen: førstekoordinaten til punktet.",
    cosinussetningen: D`$a^2=b^2+c^2-2bc\cos A$. Den gjelder i alle trekanter.`,
    definisjonsmengde: D`Alle $x$-verdiene en funksjon kan brukes på.`,
    derivert: D`Den momentane vekstfarten til en funksjon. $f'(a)$ er stigningstallet til tangenten der $x=a$.`,
    diskriminant: D`Tallet $b^2-4ac$. Fortegnet sier hvor mange løsninger andregradslikningen har.`,
    doblingstid: "Tiden det tar før noe som vokser eksponentielt, er blitt dobbelt så stort.",
    drøfte: "Å finne ut hvor en graf stiger og synker, og hvor topp- og bunnpunktene ligger.",
    "eksakt verdi": D`Et svar uten avrunding, for eksempel $\sqrt{2}$ i stedet for 1,41.`,
    eksponent: D`Det lille tallet oppe i en potens. I $2^5$ er eksponenten 5.`,
    eksponentialfunksjon: D`En funksjon $f(x)=a\cdot b^x$. Den endres med samme prosent hver gang $x$ øker med 1.`,
    ekstrapolasjon: "Å bruke en modell utenfor området der vi har målt.",
    ekvivalens: D`Et «hvis og bare hvis». $P\Leftrightarrow Q$ betyr at pila går begge veier.`,
    enhetssirkel: "En sirkel med sentrum i origo og radius 1.",
    faktor: "Et tall eller uttrykk som ganges med et annet.",
    faktorisere: D`Å skrive et uttrykk som et produkt: $x^2-9=(x+3)(x-3)$.`,
    "falsk løsning": "Et svar som dukker opp i regningen, for eksempel når vi kvadrerer, men som ikke passer i den opprinnelige likningen.",
    formlike: "Figurer med samme form, men ulik størrelse. Vinklene er like, og sidene har samme forhold.",
    fortegnslinje: "En figur som viser hvor et uttrykk er positivt, negativt og null.",
    "fullstendig kvadrat": D`Et uttrykk som er kvadratet av en parentes, som $x^2+6x+9=(x+3)^2$.`,
    funksjon: D`En sammenheng der hver $x$-verdi gir nøyaktig én $y$-verdi.`,
    "gjennomsnittlig vekstfart": "Hvor mye en størrelse endres per enhet i snitt over et intervall. Den er stigningstallet til sekanten.",
    grad: "Den høyeste eksponenten i et polynom.",
    grenseverdi: "Tallet et uttrykk nærmer seg når variabelen nærmer seg en bestemt verdi.",
    grunntall: D`Tallet som ganges med seg selv i en potens. I $2^5$ er grunntallet 2.`,
    gyldighetsområde: "Verdiene en modell kan brukes for.",
    halveringsmetoden: "Å finne et nullpunkt ved å halvere et intervall om og om igjen og beholde halvdelen der fortegnet skifter.",
    hypotenus: "Den lengste siden i en rettvinklet trekant, rett overfor den rette vinkelen.",
    identitet: "En likhet som er sann for alle verdier av variabelen.",
    implikasjon: D`En «hvis …, så …»-setning. Den skrives $P\Rightarrow Q$.`,
    "irrasjonalt tall": D`Et tall som ikke kan skrives som en brøk av hele tall, for eksempel $\sqrt{2}$ og $\pi$.`,
    katet: "En av de to sidene som danner den rette vinkelen i en rettvinklet trekant.",
    konjugatsetningen: D`$(a+b)(a-b)=a^2-b^2$`,
    konstantledd: "Leddet uten variabel i et uttrykk.",
    kontrapositiv: "Setningen «hvis ikke Q, så ikke P». Den er sann akkurat når «hvis P, så Q» er sann.",
    korrelasjon: "At to størrelser varierer i takt. Det betyr ikke at den ene er årsak til den andre.",
    kvadratsetningene: D`$(a+b)^2=a^2+2ab+b^2$ og $(a-b)^2=a^2-2ab+b^2$.`,
    ledd: "Deler av et uttrykk som er skilt med pluss eller minus.",
    likningssett: "To eller flere likninger som skal være sanne samtidig.",
    "lineær funksjon": D`En funksjon $f(x)=ax+b$. Grafen er en rett linje.`,
    logaritme: D`$\lg a$ er tallet vi må opphøye 10 i for å få $a$.`,
    løkke: "En del av et program som gjentas.",
    modell: "En forenklet matematisk beskrivelse av noe virkelig.",
    "momentan vekstfart": D`Hvor fort en størrelse endres akkurat i ett punkt. Den er stigningstallet til tangenten.`,
    moteksempel: "Et eksempel som viser at en påstand er gal.",
    nullpunkt: D`En $x$-verdi der $f(x)=0$. Der treffer grafen $x$-aksen.`,
    optimering: "Å finne den største eller minste mulige verdien av noe.",
    parabel: "Grafen til en andregradsfunksjon.",
    parameter: "En bokstav som står for et fast, men ukjent tall i en funksjon eller likning.",
    polynom: D`En sum av ledd der $x$ har hele, ikke-negative eksponenter, som $x^3-2x+5$.`,
    polynomdivisjon: "Å dele et polynom på et annet, omtrent som når vi deler flersifrede tall.",
    potens: D`Et tall ganget med seg selv flere ganger: $2^5=2\cdot 2\cdot 2\cdot 2\cdot 2$.`,
    potensfunksjon: D`En funksjon $f(x)=a\cdot x^b$.`,
    promille: "Tusendeler.",
    prosentpoeng: "Forskjellen mellom to prosenttall.",
    "rasjonal funksjon": "En funksjon som er en brøk med polynomer i teller og nevner.",
    regresjon: "Å finne funksjonen som passer best til målte punkter.",
    sekant: "En rett linje gjennom to punkter på en graf.",
    selvmotsigelse: "Noe som ikke kan være sant. I et bevis ved selvmotsigelse antar vi det motsatte og viser at det fører til noe umulig.",
    sinus: "I en rettvinklet trekant: motstående katet delt på hypotenusen. På enhetssirkelen: andrekoordinaten til punktet.",
    sinussetningen: D`$\frac{a}{\sin A}=\frac{b}{\sin B}=\frac{c}{\sin C}$ i alle trekanter.`,
    standardform: D`Et tall skrevet som $a\cdot 10^n$, der $a$ er fra 1 opp til 10 og $n$ er et helt tall.`,
    stigningstall: D`Hvor mye $y$ endres når $x$ øker med 1.`,
    substitusjon: "Å gi et uttrykk et nytt navn for å gjøre regningen enklere.",
    symmetrilinje: "Linja som deler en figur i to speilbilder. En parabel har en loddrett symmetrilinje gjennom topp- eller bunnpunktet.",
    tangens: "I en rettvinklet trekant: motstående katet delt på hosliggende katet. Det er også sinus delt på cosinus.",
    tangent: "En rett linje som har samme stigning som grafen i punktet der de møtes.",
    terrassepunkt: "Et punkt der den deriverte er null, men der grafen verken har topp- eller bunnpunkt.",
    toppunkt: "Et punkt på en graf som er høyere enn punktene rett ved siden av.",
    ulikhet: D`En påstand med $<$, $>$, $\leq$ eller $\geq$.`,
    utsagn: "En setning som er enten sann eller usann.",
    vekstfaktor: "Tallet du ganger med når noe øker eller minker med en bestemt prosent. En økning på 5 % gir 1,05.",
    verdimengde: D`Alle $y$-verdiene en funksjon kan gi.`
  } }, () => [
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
        D`Vi leser regelen baklengs og leter etter et kvadrattall (4, 9, 16, 25, 36, 49 …) som går opp i 72. Det største er 36.`,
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
      D`Hvert kapittel slutter med et blandet oppgavesett. Her får du ikke vite hvilken regel som passer, og det er en egen ferdighet å se det selv. Slik er det på prøver og eksamen også. Der er det vanlig med en del uten hjelpemidler og en del med. Derfor er oppgavene merket.

      Fra og med våren 2027 er datamaskin ikke lov på noen av delene av eksamen i matematikk på videregående. På delen med hjelpemidler kan du ha egne notater på papir, trykte hjelpemidler og en enkel vitenskapelig kalkulator, men ikke en som tegner grafer eller løser likninger (Udir, desember 2026). Digitale verktøy er fortsatt en del av faget, og du bruker dem gjennom året. Reglene kan bli endret, så sjekk udir.no det året du har faget.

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
        D`Avstanden er $4,2\cdot 9,5\cdot 10^{15}\approx 4,0\cdot 10^{16}$ m, og farten er $1,7\cdot 10^4$ m/s. Tiden blir $\frac{4,0\cdot 10^{16}}{1,7\cdot 10^4}\approx 2,35\cdot 10^{12}$ s.`,
        D`Vi gjør om til år: $\frac{2,35\cdot 10^{12}}{3,15\cdot 10^7}\approx 7,5\cdot 10^4$, altså omtrent 75 000 år. Sonden Voyager 1 har omtrent denne farten.`] },
      { tab: [["Kjennetegn", "Prøv dette"], ["Rot av et stort tall", "Finn det største kvadrattallet som går opp i det"], ["Bokstaver med ulike eksponenter over og under brøkstreken", "Ta én bokstav om gangen, og trekk fra eksponentene"], ["Ulike grunntall, men samme «familie»", D`Skriv alt med det minste grunntallet, som $27=3^3$`], ["Rot i nevneren", "Gang over og under med roten"], ["Sum av tall på standardform", "Gjør tierpotensene like først"]], t: "En liten huskeliste" },
      { tab: [["Når det står …", "… vil oppgaven ha"], ["Regn ut, bestem, finn", "Et svar med mellomregning"], ["Eksakt", "Røtter og brøker, ikke desimaltall"], ["Vis at", "Svaret er gitt. Det er veien dit du får poeng for, så hvert steg må stå der"], ["Forklar, begrunn", "Setninger, gjerne sammen med en figur eller en utregning"], ["Vurder, drøft", "Argumenter for og imot, og en konklusjon"]], t: "Ordene i oppgaven forteller hva slags svar som ventes. De er de samme i hele boka og på eksamen." },
      D`Regn oppgavene på et ark, med mellomregning. Sammenlign med fasiten til slutt, ikke underveis. Står du fast, går du tilbake til eksemplet som likner mest, og prøver så oppgaven en gang til uten å se. Da lærer du mest.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Regn ut $5^0+2^{-2}+16^{\frac{1}{2}}$.`, svar: D`$1+\frac{1}{4}+4=\frac{21}{4}$, altså 5,25.` },
      { grad: 1, sp: UTEN + D`Skriv 0,00036 på standardform.`, svar: D`$3,6\cdot 10^{-4}$` },
      { grad: 2, sp: UTEN + D`Skriv så enkelt som mulig: $\frac{(a^2b)^3\cdot b^{-1}}{a^4\cdot b^2}$`, svar: D`$\frac{a^6b^3b^{-1}}{a^4b^2}=a^2b^0=a^2$` },
      { grad: 2, sp: UTEN + D`Trekk sammen: $\sqrt{45}-\sqrt{20}+\sqrt{5}$`, svar: D`$3\sqrt{5}-2\sqrt{5}+\sqrt{5}=2\sqrt{5}$` },
      { grad: 3, sp: UTEN + D`Regn ut og skriv svaret på standardform: $\frac{4,5\cdot 10^{-3}\cdot 2\cdot 10^7}{3\cdot 10^{-2}}$`, svar: D`$\frac{9\cdot 10^4}{3\cdot 10^{-2}}=3\cdot 10^6$` },
      { grad: 3, sp: UTEN + D`Skriv som én potens av 3: $\frac{9^2\cdot\sqrt{3}}{27}$`, svar: D`$3^4\cdot 3^{\frac{1}{2}}\cdot 3^{-3}=3^{\frac{3}{2}}$` },
      { grad: 4, sp: UTEN + D`En rettvinklet trekant har katetene $\sqrt{6}$ og $\sqrt{10}$. Finn hypotenusen og arealet eksakt.`, svar: D`Hypotenusen er $\sqrt{6+10}=4$. Arealet er $\frac{\sqrt{6}\cdot\sqrt{10}}{2}=\frac{\sqrt{60}}{2}=\sqrt{15}$.` },
      { grad: 4, sp: MED + D`Et rødt blodlegeme er omtrent $8\cdot 10^{-6}$ m bredt. En voksen har rundt $2,5\cdot 10^{13}$ av dem. Hvor lang blir rekka hvis alle ligger etter hverandre? Hvor mange ganger rundt ekvator ($4,0\cdot 10^7$ m) er det?`, svar: D`$8\cdot 10^{-6}\cdot 2,5\cdot 10^{13}=2\cdot 10^8$ m, altså 200 000 km. Det er $\frac{2\cdot 10^8}{4\cdot 10^7}=5$ ganger rundt jorda.` },
      { grad: 5, sp: UTEN + D`Vis at $\frac{1}{\sqrt{2}+1}+\frac{1}{\sqrt{3}+\sqrt{2}}+\frac{1}{2+\sqrt{3}}=1$.`, svar: D`Gang over og under med differansen. Første brøk: $\frac{\sqrt{2}-1}{2-1}=\sqrt{2}-1$. De to neste: $\sqrt{3}-\sqrt{2}$ og $2-\sqrt{3}$. Summen er $\sqrt{2}-1+\sqrt{3}-\sqrt{2}$ $+\,2-\sqrt{3}=1$.` },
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
  inn: [D`«Boligprisene steg med 8 %.» «Renta gikk opp et halvt prosentpoeng.» «Bilen bruker 0,6 liter per mil.» Slike setninger er små matematiske modeller. De forteller hvordan én størrelse henger sammen med en annen.

  Én idé gjør nesten hele jobben i dette kapitlet: å gange med én faktor. Når du senere møter eksponentialfunksjoner, er det vekstfaktoren herfra som dukker opp igjen.`],
  del: [
  { navn: "Prosent og vekstfaktor", ferd: ["m11-vekstfaktor"], inn: [
      D`En jakke koster 800 kr og settes opp 15 %. Du kan finne 15 % av 800, som er 120, og legge til. Det tar to steg. Men tenk på hva du betaler til slutt: hele den gamle prisen (100 %) og 15 % til, altså 115 % av 800 kr. Det er ett steg:

      $$800\cdot 1,15=920$$

      Tallet 1,15 kaller vi **vekstfaktoren**. Vi skriver den ofte som $v$.`,
      { f: F.svg(420, 176, `<rect x="60" y="22" width="260" height="42" fill="${FARGE.bla}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(190, 49, "800 kr = 100 %", { s: 17 }) + F.tx(52, 49, "før", { s: 16, a: "end" }) + `<rect x="60" y="86" width="260" height="42" fill="${FARGE.bla}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="2"/><rect x="320" y="86" width="39" height="42" fill="${FARGE.oransje}" fill-opacity=".55" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(190, 113, "100 %", { s: 17 }) + F.tx(340, 113, "15 %", { s: 14 }) + F.tx(52, 113, "etter", { s: 16, a: "end" }) + F.tx(210, 162, "115 % av 800 kr = 1,15 · 800 kr = 920 kr", { s: 17, f: "rod" }), { alt: "Prosentvis økning vist med søyler", maks: 460 }), t: "Den nye prisen er hele den gamle og 15 % til." },
      D`Hvorfor virker det alltid? La den gamle verdien være $G$. Øker den med $p$ prosent, legger vi til $\frac{p}{100}$ av $G$. Da er $G$ en felles faktor:

      $$G+\frac{p}{100}\cdot G=G\cdot\left(1+\frac{p}{100}\right)$$

      Parentesen er vekstfaktoren. Går verdien ned, trekker vi fra i stedet. Settes jakka ned 30 %, betaler du 70 %, og $v=0,70$.`,
      { regel: D`**Økning på $p$ %:** $v=1+\frac{p}{100}$. **Nedgang på $p$ %:** $v=1-\frac{p}{100}$.

        $$\text{ny verdi}=\text{gammel verdi}\cdot v\qquad v=\frac{\text{ny verdi}}{\text{gammel verdi}}$$`, navn: "Vekstfaktor" },
      { eks: D`Folketallet i Norge var 5 594 340 ved starten av 2025 og 5 627 400 ett år senere. Hvor mange prosent økte det?`, los: [
        D`Finn vekstfaktoren ved å dele ny verdi på gammel: $v=\frac{5\,627\,400}{5\,594\,340}\approx 1,0059$.`,
        D`Oversett tilbake: 1,0059 betyr 100,59 % av det gamle. Økningen er 0,59 %.`,
        D`Kontroll: 1 % av 5,6 millioner er 56 000. Folketallet økte med 33 060, litt over halvparten av det. Det stemmer. (Tall fra Statistisk sentralbyrå.)`] },
      { eks: D`En sykkel koster 6 960 kr etter at prisen er satt ned 20 %. Hva kostet den før?`, los: [
        D`Vi kjenner den *nye* verdien. Nedgang på 20 % gir $v=0,80$, så $G\cdot 0,80=6960$.`,
        D`Del på vekstfaktoren: $G=\frac{6960}{0,80}=8700$. Sykkelen kostet 8700 kr.`,
        D`Kontroll: 20 % av 8700 er 1740, og $8700-1740=6960$.`] },
      { feil: D`Sykkelen koster 6960 kr etter 20 % avslag. Før kostet den $6960\cdot 1,20=8352$ kr.`, rett: D`De 20 prosentene ble regnet av den **gamle** prisen, som var høyere. Å legge til 20 % av den nye prisen gir for lite. Å gange med 0,80 oppheves av å *dele* på 0,80.` },
      D`### Flere endringer etter hverandre
      En aksje til 500 kr stiger 20 % det første året og faller 20 % det neste. Er vi tilbake ved start? Følg faktorene: $500\cdot 1,20=600$, og så $600\cdot 0,80=480$. Nei, vi har tapt 20 kr.

      Den samlede vekstfaktoren er $1,20\cdot 0,80=0,96$. Det er en nedgang på 4 %. Grunnen er at fallet på 20 % ble regnet av 600 kr, ikke av 500 kr. Prosenter av ulike grunnlag kan ikke legges sammen, men faktorer kan ganges.`,
      { f: stolper([["Start", 500, "bla", "500 kr"], ["Etter +20 %", 600, "gronn", "600 kr"], ["Etter −20 %", 480, "oransje", "480 kr"]], { b: 400, h: 190 }), t: "Opp 20 % og ned 20 % fører ikke tilbake til start." },
      { regel: D`Endrer en størrelse seg flere ganger, er den samlede vekstfaktoren **produktet** av vekstfaktorene. Er endringen like stor $n$ ganger på rad, blir verdien

        $$G\cdot v^n$$`, navn: "Flere perioder" },
      { eks: D`Leila setter 20 000 kr på en konto med 3,5 % rente i året. Hvor mye står det der etter 6 år? Hvor mange prosent har beløpet vokst med til sammen?`, los: [
        D`Vekstfaktoren er $1+\frac{3,5}{100}=1,035$. Den virker seks ganger: $20\,000\cdot 1,035^6\approx 24\,585$.`,
        D`Det står omtrent 24 585 kr på kontoen.`,
        D`Samlet vekstfaktor er $1,035^6\approx 1,229$. Beløpet har vokst med omtrent 22,9 %. Det er mer enn $6\cdot 3,5\,\%=21\,\%$, fordi Leila også får renter av rentene.`] },
      { eks: D`Et beløp vokste med til sammen 44 % på to år, like mange prosent hvert år. Hvor mye var det per år?`, los: [
        D`Kall den årlige vekstfaktoren $v$. To like endringer gir $v\cdot v=1,44$, altså $v^2=1,44$.`,
        D`Da er $v=\sqrt{1,44}=1,20$. En vekstfaktor kan ikke være negativ, så vi bruker bare den positive roten.`,
        D`Veksten var 20 % per år, ikke 22 %. Halvparten av 44 er for mye, for det andre året regnes 20 % av et større beløp.`] },
      { tenk: D`Butikken har «30 % på alt, og 20 % ekstra i kassa». Er det 50 % til sammen? Betyr det noe hvilket avslag som trekkes først?`, svar: D`$0,70\cdot 0,80=0,56$. Du betaler 56 %, så avslaget er 44 %. Rekkefølgen betyr ingenting, for $0,80\cdot 0,70$ er det samme.` }
    ], oppg: [
      { grad: 3, sp: D`En genser selges med 25 % merverdiavgift lagt til og koster da 625 kr. Hvor mange kroner av prisen er avgift? Hvor mange prosent av *utsalgsprisen* er det?`, svar: D`Uten avgift: $\frac{625}{1,25}=500$ kr. Avgiften er 125 kr. $\frac{125}{625}=0,20=20\,\%$ av utsalgsprisen.` },
      { grad: 4, sp: D`En pris settes først ned 20 %. Hvor mange prosent må den settes opp for å komme tilbake til det den var?`, svar: D`$0,80\cdot v=1$ gir $v=\frac{1}{0,80}=1,25$. Den må opp 25 %.` },
      { grad: 5, sp: D`En pris settes opp $p$ prosent og deretter ned $p$ prosent. Vis at den alltid ender lavere enn den startet (når $p>0$).`, linjer: 4, svar: D`Skriv $x=\frac{p}{100}$. Samlet vekstfaktor er $(1+x)(1-x)=1-x^2$. Siden $x^2>0$, er faktoren mindre enn 1, og prisen har gått ned.` }
    ] },
  { navn: "Promille og prosentpoeng", ferd: ["m11-promille"], antall: 1, inn: [
      D`Flåmsbana går fra fjorden i Aurland til Myrdal på høyfjellet, 866 meter over havet. Der linja er brattest, er stigningen 55 promille. Det høres ikke mye ut. Likevel er den en av de bratteste jernbanene i verden med vanlige skinner. For å forstå tallet må vi vite hva en promille er, og hva stigning betyr.`,
      { regel: D`**Prosent** (%) betyr «av hundre» og **promille** (‰) betyr «av tusen»:

        $$1\,\%=\frac{1}{100}=0,01\qquad 1\,‰=\frac{1}{1000}=0,001\qquad 1\,\%=10\,‰$$`, navn: "Prosent og promille" },
      D`Vi bruker promille når andelen er så liten at prosenten ville fått mange nuller. Havvann inneholder omtrent 35 ‰ salt, altså 35 gram i hvert kilo. Vi kunne skrevet 3,5 %, og det er den samme andelen. Regnemåten er også den samme, bare med 1000 i stedet for 100.`,
      { eks: D`En kommune krever 3 ‰ eiendomsskatt av et hus som er verdsatt til 2 400 000 kr. Hvor stor er skatten?`, los: [
        D`3 ‰ er $\frac{3}{1000}=0,003$.`,
        D`$2\,400\,000\cdot 0,003=7200$. Skatten er 7200 kr i året.`,
        D`Overslag: 1 ‰ av 2,4 millioner er 2400 kr. Tre av dem er 7200 kr.`] },
      D`### Stigning
      **Stigning** er høyden opp delt på avstanden bortover. En vei som går 8 meter opp på 100 meter bortover, har stigningen $\frac{8}{100}=8\,\%$. På jernbane bruker vi promille, for tog klarer bare svært slake bakker.`,
      { f: geo({ p: { A: [0, 0], B: [10, 0], C: [10, 1.6] }, flate: [["ABC", "gronn"]], l: [["AB", "1000 m bortover"], ["BC", "55 m opp"], ["AC", "", { f: "bla" }]], v: [["ABC", "90"]], n: { A: "", B: "", C: "" }, b: 400, hoy: 130, kant: 40, ekstra: (X, Y) => "" }), t: D`Stigning på 55 ‰. Tegningen er gjort brattere enn virkeligheten, ellers ville den sett nesten flat ut.` },
      { eks: D`Flåmsbana er 20,2 km lang, og den stiger fra 2 til 866 meter over havet. Hva er den gjennomsnittlige stigningen?`, los: [
        D`Høyden er $866-2=864$ m. Lengden er 20 200 m. Vi regner i samme enhet.`,
        D`Stigningen er $\frac{864}{20\,200}\approx 0,0428=42,8\,‰$.`,
        D`20,2 km er målt langs skinnene, ikke rett bortover. For så slake bakker er forskjellen liten: Pytagoras gir $\sqrt{20\,200^2-864^2}\approx 20\,182$ m. Stigningen blir fremdeles 42,8 ‰. Å se om en forenkling betyr noe, er en viktig del av modellering.`] },
      D`### Poeng eller prosent?
      Renta på et lån går fra 4 % til 5 %. Har den økt med 1 % eller med 25 %? Begge tallene er på bordet, men de svarer på ulike spørsmål.

      - **Forskjellen** mellom satsene er $5-4=1$. Vi kaller det ett **prosentpoeng**.
      - **I prosent** måler vi forskjellen mot det vi startet med: $\frac{5-4}{4}=0,25=25\,\%$.

      Den som betaler renter av 2 millioner, går fra 80 000 til 100 000 kr i året. Det er 25 % mer, så økningen merkes godt selv om det «bare» er ett poeng.`,
      { f: stolper([["Før", 4, "bla", "4 %"], ["Etter", 5, "oransje", "5 %"]], { b: 300, h: 180, topp: 5.4 }), t: "Forskjellen er 1 prosentpoeng. Søylen er blitt 25 % høyere." },
      { feil: D`Et parti gikk fra 10 % til 15 % på en meningsmåling og «økte med 5 %».`, rett: D`Det økte med 5 **prosentpoeng**. I prosent økte det med $\frac{5}{10}=50\,\%$. Ordet «poeng» forteller at vi snakker om forskjellen mellom to prosenttall.` },
      { eks: D`I 2015 var 17,1 % av de nye personbilene i Norge elbiler. I 2025 var andelen 95,9 %. Beskriv endringen med både prosentpoeng og vekstfaktor.`, los: [
        D`Forskjellen er $95,9-17,1=78,8$ prosentpoeng.`,
        D`Vekstfaktoren er $\frac{95,9}{17,1}\approx 5,61$. Andelen ble mer enn fem ganger så stor.`,
        D`Kan den vokse like mye en gang til? Nei. En andel kan aldri bli mer enn 100 %. Det skal vi huske når vi lager modeller i kapittel 11. (Tall fra Statistisk sentralbyrå.)`] },
      { tenk: D`To medisiner halverer risikoen for en sykdom. Den ene fra 20 % til 10 %, den andre fra 2 ‰ til 1 ‰. Er de like nyttige? Bruk ordene prosent og poeng i svaret.`, svar: D`I prosent er nedgangen like stor, 50 %. Men i poeng er den første 10 prosentpoeng og den andre bare 0,1 prosentpoeng. Av 1000 personer slipper 100 sykdommen med den første og 1 med den andre.` }
    ], oppg: [
      { grad: 1, sp: D`Skriv som promille: **a)** 4 % $\quad$ **b)** 0,015 $\quad$ **c)** $\frac{1}{200}$`, svar: D`**a)** 40 ‰ **b)** 15 ‰ **c)** $\frac{5}{1000}=5\,‰$` },
      { grad: 2, sp: D`Vannet i de store havene inneholder omtrent 35 ‰ salt. Hvor mye salt er det i 2 kg havvann? Hvor mye havvann må dampe bort for å gi 1 kg salt?`, svar: D`$2000\cdot 0,035=70$ g. $\frac{1}{0,035}\approx 28,6$ kg.` },
      { grad: 3, sp: D`En rullestolrampe har stigningen 1 : 15. Hvor mange promille er det? Hvor lang må den være (bortover) for å komme 45 cm opp?`, svar: D`$\frac{1}{15}\approx 0,0667=66,7\,‰$. Lengden er $45\cdot 15=675$ cm $=6,75$ m.` },
      { grad: 4, sp: D`En avis skriver: «Arbeidsledigheten falt fra 4,0 % til 3,6 %, en nedgang på 0,4 %.» Rett setningen på to måter, slik at begge blir riktige.`, svar: D`«… en nedgang på 0,4 prosentpoeng.» Eller: $\frac{0,4}{4,0}=10\,\%$, altså «… en nedgang på 10 %.»` },
      { grad: 5, sp: D`En løsning på 2 kg inneholder 9 ‰ salt. Hvor mye rent vann må tappes i for at saltinnholdet skal bli 6 ‰?`, svar: D`Saltet veier $2000\cdot 0,009=18$ g. Da må hele løsningen veie $\frac{18}{0,006}=3000$ g. Det må i 1 kg vann.` }
    ] },
  { navn: "Sammensatte enheter", ferd: ["m11-enheter"], antall: 1, inn: [
      D`I 1999 mistet NASA romsonden *Mars Climate Orbiter* ved Mars. Den kom for lavt inn og gikk trolig i stykker i atmosfæren. Et dataprogram på bakken oppga virkningen av styrerakettene i en amerikansk enhet, mens et annet regnet med at tallet var i den metriske. Regningen var riktig, men enheten var feil. Tall uten enhet er bare halve svaret.`,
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
      { grad: 1, sp: abc("Gjør om:", "72 km/h til m/s", "15 m/s til km/h", "2,5 m² til dm²"), svar: svar("20 m/s", "54 km/h", "250 dm²") },
      { grad: 3, sp: D`En dusj bruker 12 liter vann i minuttet. Fire personer dusjer 6 minutter hver, hver dag i et år. Hvor mange kubikkmeter vann blir det?`, svar: D`$12\cdot 6\cdot 4\cdot 365=105\,120$ liter. $1$ m³ er 1000 liter, så det er omtrent 105 m³.` },
      { grad: 2, sp: D`Vann har tettheten 1000 kg/m³. Hvor mange g/cm³ er det?`, svar: D`$\frac{1000\cdot 1000\,\text{g}}{1\,000\,000\,\text{cm}^3}=1$ g/cm³` },
      { grad: 4, sp: D`I en formel for bremselengde står det $s=\frac{v^2}{2\cdot a}$, der $v$ er fart i m/s og $a$ er i m/s². Vis at enheten til $s$ blir meter.`, svar: D`$\frac{(\text{m/s})^2}{\text{m/s}^2}=\frac{\text{m}^2}{\text{s}^2}\cdot\frac{\text{s}^2}{\text{m}}=\text{m}$. Tallet 2 har ingen enhet.` },
      { grad: 5, sp: D`Du sykler en strekning i farten $a$ og samme vei tilbake i farten $b$. Vis at snittfarten er $\frac{2ab}{a+b}$.`, linjer: 4, svar: D`La strekningen være $s$. Tiden er $\frac{s}{a}+\frac{s}{b}=\frac{s(a+b)}{ab}$. Snittfarten er $2s$ delt på dette: $\frac{2ab}{a+b}$.` }
    ] },
  { navn: "Test deg selv", km: "KM12756 KM12762", inn: [
      D`Oppgaver med prosent og enheter er sjelden vanskelige å regne ut. Det vanskelige er å oversette teksten til et regnestykke. Her er tre spørsmål som sorterer nesten alt:

      1. **Hva er 100 %?** Prosent er alltid *av* noe. Skriv opp hva grunnlaget er, og om du kjenner det. Kjenner du det ikke, må du dele på vekstfaktoren.
      2. **Skjer det én eller flere endringer?** Flere endringer betyr å gange faktorer, aldri å legge sammen prosenter.
      3. **Hvilken enhet skal svaret ha?** Skriv enhetene ved siden av tallene og se hvilke som må forkortes.`,
      { f: F.svg(440, 150, [[72, "gammel verdi", "bla", 132], [374, "ny verdi", "gronn", 100]].map(([x, t, f, b]) => `<rect x="${x - b / 2}" y="50" width="${b}" height="48" rx="6" fill="${FARGE[f]}" fill-opacity=".22" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(x, 80, t, { s: 16 })).join("") + F.linje(144, 62, 318, 62, { pil: true, b: 2.6, f: "rod" }) + F.linje(318, 88, 144, 88, { pil: true, b: 2.6, f: "oransje" }) + F.tx(231, 44, "gang med vekstfaktoren", { s: 16, f: "rod" }) + F.tx(231, 114, "del på vekstfaktoren", { s: 16, f: "oransje" }), { alt: "Fra gammel til ny verdi og tilbake", maks: 440 }), t: "Framover ganger du. Bakover deler du." },
      { eks: D`Verdien av en bil faller 18 % det første året og deretter 12 % hvert år. Etter fire år er den verdt 223 500 kr. Hva kostet den som ny?`, navn: "Bakover gjennom flere endringer", los: [
        D`Sett opp historien framover først. La nyprisen være $x$. Ett år med 0,82 og tre år med 0,88 gir $x\cdot 0,82\cdot 0,88^3=223\,500$.`,
        D`Den samlede vekstfaktoren er $0,82\cdot 0,88^3\approx 0,5588$. Bilen har altså mistet omtrent 44 % av verdien.`,
        D`Del på faktoren: $x=\frac{223\,500}{0,5588}\approx 399\,964$. Bilen kostet omtrent 400 000 kr.`,
        D`Kontroll framover: $400\,000\cdot 0,82\cdot 0,88^3\approx 223\,523$. Det passer med det vi fikk oppgitt.`] },
      { eks: D`Regnet et døgn var 40 mm. Et tak er 120 m² (sett ovenfra). Hvor mange liter vann falt på taket?`, navn: "Når enhetene er oppgaven", los: [
        D`40 mm regn betyr et 40 mm høyt lag vann over hele flaten. Volumet er grunnflate ganger høyde.`,
        D`Bruk samme enhet: 40 mm = 0,040 m. Da er $V=120\,\text{m}^2\cdot 0,040\,\text{m}=4,8\,\text{m}^3$.`,
        D`1 m³ er 1000 liter, så det falt 4800 liter. Det er fint å huske at 1 mm regn alltid er 1 liter per kvadratmeter.`] },
      { tab: [["Teksten sier", "Regnestykket"], ["«Hvor mye er 12 % av 450?»", D`$450\cdot 0,12$`], ["«Prisen økte med 12 %»", D`$450\cdot 1,12$`], ["«Prisen er 504 kr etter 12 % økning»", D`$\frac{504}{1,12}$`], ["«Hvor mange prosent er 54 av 450?»", D`$\frac{54}{450}$`], ["«Den økte 12 % hvert år i fem år»", D`$450\cdot 1,12^5$`], ["«Den ble tre ganger så stor»", D`$450\cdot 3$, altså 200 % økning`]], t: "Små forskjeller i teksten gir ulike regnestykker." },
      D`Den siste linja i tabellen lurer mange. Tre ganger så stort er 300 % *av* det gamle, men det er bare 200 % *mer* enn det gamle. Les derfor alltid om det står «av» eller «mer enn». Det samme gjelder nedover: En vare som selges til en tredel av prisen, er satt ned med to tredeler, altså omtrent 67 %. Og ingenting kan falle med mer enn 100 %, for da er det ikke noe igjen.`,
      D`Legg merke til at begge eksemplene starter med å beskrive situasjonen i vanlige ord eller med en enkel likning. Først etterpå kommer tallene. Den vanen sparer deg for de fleste feilene i tekstoppgaver.

      En modell med vekstfaktor bygger alltid på en antakelse: at endringen er *like mange prosent* i hver periode. En bil som faller 12 % hvert år, blir aldri verdt null i modellen, men i virkeligheten havner den på skraphaugen en dag. En befolkning som vokser 1 % i året, kan ikke gjøre det i tusen år. Spør derfor hvor langt fram det er rimelig å regne, og skriv det i svaret. Det gir uttelling på eksamen, og det er god vane ellers også.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`Skriv vekstfaktoren til a) 7 % økning, b) 0,5 % økning og c) 35 % nedgang.`, svar: D`a) 1,07 b) 1,005 c) 0,65` },
      { grad: 1, sp: UTEN + D`Gjør om 54 km/h til m/s.`, svar: D`$\frac{54}{3,6}=15$ m/s` },
      { grad: 2, sp: UTEN + D`En vare koster 360 kr etter en prisøkning på 20 %. Hva kostet den før?`, svar: D`$\frac{360}{1,20}=300$ kr` },
      { grad: 2, sp: UTEN + D`En sats går fra 8 ‰ til 10 ‰. Beskriv økningen med promillepoeng og med prosent.`, svar: D`2 promillepoeng, og $\frac{2}{8}=25\,\%$.` },
      { grad: 3, sp: MED + D`En hytte steg 5 %, 8 % og 11 % i verdi tre år på rad. Hvor mange prosent steg den til sammen?`, svar: D`$1,05\cdot 1,08\cdot 1,11\approx 1,259$, altså 25,9 %.` },
      { grad: 3, sp: MED + D`Lyd går omtrent 340 m/s i luft. Du ser et lyn og hører tordenen 7 sekunder senere. Hvor mange km unna var lynet? Forklar hvorfor «del på tre» er en god tommelfingerregel.`, svar: D`$340\cdot 7=2380$ m, omtrent 2,4 km. På 3 s går lyden $1020$ m, altså omtrent 1 km.` },
      { grad: 4, sp: MED + D`Et kakestykke på 80 g inneholder 26 % sukker. Et annet på 120 g inneholder 16 %. Du spiser begge. Hvor mange prosent sukker var det i maten til sammen?`, svar: D`Sukker: $80\cdot 0,26+120\cdot 0,16=20,8+19,2=40$ g av 200 g. Det er 20 %.` },
      { grad: 4, sp: MED + D`Prisen på en vare økte like mange prosent to år på rad, fra 250 kr til 302,50 kr. Hvor mange prosent var det hvert år?`, svar: D`$v^2=\frac{302,50}{250}=1,21$, så $v=1,10$. Det var 10 % hvert år.` },
      { grad: 5, sp: UTEN + abc(D`Lønna til Jonas øker med 5 % ett år. Samme år øker prisene med 2 %.`, D`Hvor mange prosent mer kan han kjøpe for lønna, omtrent? Sett opp regnestykket.`, D`Hvorfor er ikke svaret nøyaktig 3 %?`), svar: svar(D`$\frac{1,05}{1,02}\approx 1,029$, altså omtrent 2,9 %.`, D`Kjøpekraften er lønn *delt på* priser. Vi deler vekstfaktorer, vi trekker ikke fra prosenter.`) }
    ] }
  ],
  sam: [
    D`Vekstfaktoren er $1+\frac{p}{100}$ ved økning og $1-\frac{p}{100}$ ved nedgang. Ny verdi er gammel verdi ganger vekstfaktoren.`,
    D`Regner du bakover, **deler** du på vekstfaktoren.`,
    D`Flere endringer: gang vekstfaktorene. Like store endringer $n$ ganger gir $G\cdot v^n$.`,
    D`Promille er tusendeler: $1\,\%=10\,‰$. **Poeng** er forskjellen mellom to satser, **prosent** er forskjellen målt mot starten.`,
    D`«Per» betyr delt på. Regn med enhetene som med bokstaver, og bruk dem til å kontrollere svaret.`,
    D`Fra km/h til m/s deler du på 3,6. Fra m/s til km/h ganger du med 3,6.`] },
{ navn: "Likninger og formler", laer: [
    "Løse likninger av første grad, også med brøker og parenteser",
    "Forklare hvorfor hvert steg er lov, og hvorfor svaret bør kontrolleres",
    "Snu på formler slik at en annen størrelse står alene",
    "Oversette en tekst til en likning"],
  inn: [D`Rundt år 820 skrev Muhammad ibn Musa al-Khwarizmi i Bagdad en bok om å løse likninger. Ordet *al-jabr* i tittelen betydde omtrent «å gjenopprette», altså å fjerne et ledd som trekkes fra, ved å legge det til på begge sider. Derfra kommer ordet algebra. Navnet hans har gitt oss ordet algoritme.

  Metoden hans er den vi bruker ennå: Gjør det samme på begge sider til den ukjente står alene. I dette kapitlet øver vi på den med brøker og bokstaver, for det er der det pleier å gå galt.`],
  del: [
  { navn: "Likninger", ferd: ["m11-likninger"], inn: [
      D`En **likning** er en påstand om at to uttrykk er like. Den er sann for noen verdier av den ukjente og usann for andre. Å løse likningen er å finne *alle* verdiene som gjør den sann. I $2x+3=11$ er $x=4$ en løsning, for $2\cdot 4+3=11$, og det er den eneste.`,
      { f: F.vekt(["x", "x", "3"], ["11"], { helling: 0 }), t: D`$2x+3=11$ som en vekt i balanse. Tar vi bort 3 fra begge skålene, er den fremdeles i balanse. Da veier to x-er 8, og én x veier 4.` },
      { regel: D`Likningen beholder de samme løsningene når vi
        - legger til eller trekker fra det samme på begge sider
        - ganger eller deler begge sider med det samme tallet, så lenge det **ikke er null**`, navn: "Det er lov å" },
      D`Når vi «flytter» et ledd over på den andre siden, er det den første regelen vi bruker. I $5x=2x+12$ trekker vi fra $2x$ på begge sider. Til høyre blir leddet borte, og til venstre dukker det opp med motsatt fortegn: $5x-2x=12$. Leddet har ikke hoppet noe sted. Derfor skifter det fortegn.

      ### Pilene mellom linjene
      Mellom to likninger som har nøyaktig de samme løsningene, kan vi skrive $\Leftrightarrow$. Tegnet leses «er ekvivalent med» og betyr at vi kan gå begge veier. En enkel pil, $\Rightarrow$, betyr «medfører»: Det øverste gir det nederste, men kanskje ikke omvendt. Som oftest skriver vi bare linjene under hverandre, men tanken om å kunne gå tilbake er det som gjør at metoden virker.`,
      { eks: D`Løs likningen $3(x-2)-(x-5)=9$.`, los: [
        D`Løs opp parentesene. Minustegnet foran den andre parentesen gjelder begge leddene: $3x-6-x+5=9$.`,
        D`Trekk sammen: $2x-1=9$.`,
        D`Legg til 1 på begge sider og del på 2: $2x=10$, så $x=5$.`,
        D`Kontroll i den *opprinnelige* likningen: $3\cdot(5-2)-(5-5)=9-0=9$. Det stemmer.`] },
      { feil: D`$3x-6-(x-5)=3x-6-x-5$`, rett: D`Minus foran en parentes skifter fortegn på **alle** leddene: $-(x-5)=-x+5$. Tenk at du ganger parentesen med $-1$.` },
      D`### Likninger med brøker
      Brøker gjør likningen uoversiktlig, men de kan fjernes med ett grep. Ganger vi alle leddene med **fellesnevneren**, går hver nevner opp, og vi står igjen med hele tall.`,
      { eks: D`Løs likningen $\frac{x}{3}+2=\frac{x-1}{2}$.`, los: [
        D`Fellesnevneren til 3 og 2 er 6. Gang **hvert** ledd med 6, også 2-tallet: $6\cdot\frac{x}{3}+6\cdot 2=6\cdot\frac{x-1}{2}$.`,
        D`Forkort: $2x+12=3(x-1)$. Sett parentes rundt telleren, for hele $x-1$ skal ganges med 3.`,
        D`Løs opp: $2x+12=3x-3$. Trekk fra $2x$ og legg til 3: $15=x$.`,
        D`Kontroll: Venstre side er $\frac{15}{3}+2=7$. Høyre side er $\frac{14}{2}=7$.`] },
      { eks: D`Løs likningen $\frac{2x+1}{4}-\frac{x-3}{6}=\frac{x}{3}+1$.`, los: [
        D`Fellesnevneren er 12. Leddene ganges med 12, og tellerne får parentes: $3(2x+1)-2(x-3)=4x+12$.`,
        D`Løs opp og pass på minustegnet: $6x+3-2x+6=4x+12$.`,
        D`Trekk sammen: $4x+9=4x+12$. Trekker vi fra $4x$, får vi $9=12$.`,
        D`Det er aldri sant, uansett hva $x$ er. Likningen har **ingen løsning**. Regningen er riktig, og det er svaret også.`] },
      D`En likning av første grad har altså tre mulige utfall. Som regel er det én løsning. Forsvinner den ukjente og det som står igjen er usant, som $9=12$, finnes det ingen. Er det som står igjen alltid sant, som $5=5$, er alle tall løsninger. En slik likning kaller vi en **identitet**, og den møter du igjen i kapittel 5.`,
      { f: graf({ x: [-3, 7], y: [-1, 8], h: 250, f: [{ f: x => 3 * x - 4, navn: "y = 3x − 4", navnX: 3.5 }, { f: x => .5 * x + 1, navn: "y = ½x + 1", navnX: 5, ved: -1 }], punkt: [{ x: 2, y: 2, farge: "rod" }] }), t: D`Likningen $3x-4=\frac{1}{2}x+1$ sett som to linjer. De er like der linjene krysser, i $x=2$. Er linjene parallelle, finnes det ingen løsning. Er de den samme linja, er alle $x$ løsninger.` },
      D`### Fra tekst til likning
      I tekstoppgaver er det å *sette opp* likningen som er jobben. Start alltid med å skrive hva $x$ skal bety. Uttrykk så de andre størrelsene ved hjelp av $x$, og let etter noe i teksten som sier at to ting er like.`,
      { eks: D`Amir, Berit og Chen deler en premie på 9000 kr. Berit får 500 kr mer enn Amir, og Chen får dobbelt så mye som Berit. Hvor mye får hver?`, los: [
        D`La $x$ være beløpet Amir får, i kroner. Da får Berit $x+500$ og Chen $2(x+500)$.`,
        D`«Deler en premie på 9000» betyr at summen er 9000: $x+(x+500)+2(x+500)=9000$.`,
        D`Løs opp og trekk sammen: $4x+1500=9000$, så $4x=7500$ og $x=1875$.`,
        D`Amir får 1875 kr, Berit 2375 kr og Chen 4750 kr. Kontroll: $1875+2375+4750=9000$.`] },
      { tenk: D`Likningen $x^2=5x$ kan se ut som om den løses ved å dele begge sider på $x$. Hva blir svaret da? Hvilken løsning mister du, og hvilken av reglene er brutt?`, svar: D`Du får $x=5$, men $x=0$ passer også, for $0=0$. Vi har ikke lov til å dele på null, og $x$ kan være null. Trekk heller fra $5x$ og faktoriser: $x(x-5)=0$.` }
    ], oppg: [
      { grad: 3, sp: D`Finn feilen: $\frac{x}{2}+3=\frac{x}{4}+5$ blir til $2x+3=x+20$. Løs likningen riktig.`, svar: D`Når vi ganger med 4, skal også 3 ganges: $2x+12=x+20$, så $x=8$. Kontroll: $4+3=7$ og $2+5=7$.` },
      { grad: 4, sp: D`For hvilken verdi av $a$ har likningen $ax+4=2(x+3)$ ingen løsning?`, svar: D`$ax+4=2x+6$ gir $(a-2)x=2$. Når $a=2$, står det $0=2$, og det finnes ingen løsning.` },
      { grad: 5, sp: D`Et tosifret tall har tverrsummen 11. Bytter vi om sifrene, blir tallet 27 større. Finn tallet.`, svar: D`La tierne være $x$ og enerne $11-x$. Tallet er $10x+(11-x)=9x+11$. Omvendt: $10(11-x)+x=110-9x$. $110-9x=9x+11+27$ gir $18x=72$ og $x=4$. Tallet er 47.` }
    ] },
  { navn: "Å snu på formler", km: "KM12755", inn: [
      D`En **formel** er en likning med flere bokstaver, der hver bokstav står for en størrelse. $s=v\cdot t$ gir strekningen når vi kjenner fart og tid. Men ofte er det farten eller tiden vi vil vite. Da løser vi formelen for den bokstaven, akkurat som om de andre var tall.`,
      { rad: [
        { f: F.svg(210, 130, F.tx(105, 30, "s = v · t", { s: 22 }) + F.linje(105, 42, 105, 72, { pil: true, b: 2.4, f: "rod" }) + F.tx(116, 63, "del på v", { s: 15, f: "rod", a: "start" }) + F.tx(105, 100, "t = s : v", { s: 22, f: "bla" }), { alt: "Fra s = v · t til t = s : v", maks: 210 }), t: "Med bokstaver" },
        { f: F.svg(210, 130, F.tx(105, 30, "150 = 60 · t", { s: 22 }) + F.linje(105, 42, 105, 72, { pil: true, b: 2.4, f: "rod" }) + F.tx(116, 63, "del på 60", { s: 15, f: "rod", a: "start" }) + F.tx(105, 100, "t = 2,5", { s: 22, f: "bla" }), { alt: "Fra 150 = 60 · t til t = 2,5", maks: 210 }), t: "Med tall" }], t: "Stegene er de samme. Med bokstaver blir svaret en formel som virker hver gang." },
      D`Hvorfor bry seg med bokstavene, når vi kan sette inn tallene først? Fordi vi da slipper å løse en ny likning for hvert eksempel. Snur du formelen én gang, kan du legge den inn i et regneark eller et program og regne ut tusen verdier. Du ser også *hvordan* størrelsene henger sammen: I $t=\frac{s}{v}$ ser vi at dobbel fart gir halv tid.`,
      { regel: D`1. Fjern brøker ved å gange med nevneren.
        2. Samle alle leddene med bokstaven du vil ha, på én side.
        3. Står bokstaven i flere ledd, setter du den utenfor en parentes.
        4. Del på det som er ganget med bokstaven.`, navn: "Når du skal snu en formel" },
      { eks: D`Sammenhengen mellom grader fahrenheit og celsius er $F=\frac{9}{5}C+32$. Finn en formel for $C$, og regn om 350 °F.`, los: [
        D`Trekk fra 32 på begge sider, så leddet med $C$ står alene: $F-32=\frac{9}{5}C$.`,
        D`Gang med 5 og del på 9: $C=\frac{5(F-32)}{9}$. Parentesen må være med, for hele $F-32$ skal ganges.`,
        D`$F=350$ gir $C=\frac{5\cdot 318}{9}\approx 177$. En amerikansk oppskrift på 350 °F steker altså på omtrent 175 °C.`] },
      { eks: D`Arealet av et trapes er $A=\frac{(a+b)\cdot h}{2}$. Finn en formel for $b$.`, los: [
        D`Gang med 2: $2A=(a+b)\cdot h$.`,
        D`Del på $h$ før du løser opp parentesen, det er raskest: $\frac{2A}{h}=a+b$.`,
        D`Trekk fra $a$: $b=\frac{2A}{h}-a$.`,
        D`Kontroller med tall. Er $a=3$, $b=5$ og $h=4$, er $A=16$. Formelen gir $\frac{32}{4}-3=5$.`] },
      D`I de to eksemplene sto bokstaven vi lette etter bare ett sted. Når den står flere steder, trenger vi trikset i steg 3. Å sette utenfor parentes er det samme som å trekke sammen $5x+2x=(5+2)x$, bare at tallene er bokstaver.`,
      { eks: D`To motstander $a$ og $b$ i parallell virker som én motstand $R$, der $\frac{1}{R}=\frac{1}{a}+\frac{1}{b}$. Finn en formel for $a$.`, los: [
        D`Fellesnevneren er $Rab$. Gang hvert ledd med den: $ab=Rb+Ra$.`,
        D`Nå står $a$ i to ledd. Samle dem på samme side: $ab-Ra=Rb$.`,
        D`Sett $a$ utenfor: $a(b-R)=Rb$.`,
        D`Del på parentesen: $a=\frac{Rb}{b-R}$. Det krever at $b\neq R$.`,
        D`Kontroll: $b=6$ og $R=2$ gir $a=\frac{12}{4}=3$, og $\frac{1}{3}+\frac{1}{6}=\frac{1}{2}$.`] },
      { feil: D`$ab=Rb+Ra$ gir $a=\frac{Rb+Ra}{b}$.`, rett: D`Hvert steg er lov, men $a$ står fortsatt på begge sider. Da er ikke formelen løst. Bokstaven skal stå **alene på den ene siden og ikke på den andre**.` },
      D`### Kvadrat og rot i formler
      Er bokstaven kvadrert, avslutter vi med kvadratrot. Er den under et rottegn, kvadrerer vi begge sider. Husk at de fleste størrelser i praktiske formler er positive, så da holder det med den positive roten.`,
      { eks: D`En stein som slippes, faller $s=\frac{1}{2}gt^2$ meter på $t$ sekunder, der $g=9,81$ m/s². Finn en formel for $t$. Hvor lang tid bruker den på 20 meter?`, los: [
        D`Gang med 2 og del på $g$: $t^2=\frac{2s}{g}$.`,
        D`Ta kvadratroten: $t=\sqrt{\frac{2s}{g}}$. Tiden er positiv, så vi trenger ikke $\pm$.`,
        D`$s=20$ gir $t=\sqrt{\frac{40}{9,81}}\approx 2,02$ sekunder.`,
        D`Formelen regner ikke med luftmotstand. For en stein på 20 meter betyr det lite. For et blad er modellen ubrukelig.`] },
      { tenk: D`Se på $t=\sqrt{\frac{2s}{g}}$. Hvor mange ganger høyere må du slippe steinen fra for at falltiden skal bli dobbelt så lang?`, svar: D`Fire ganger. $\sqrt{\frac{2\cdot 4s}{g}}=2\cdot\sqrt{\frac{2s}{g}}$, for $\sqrt{4}=2$.` }
    ], oppg: [
      { grad: 1, sp: D`Løs $U=R\cdot I$ for $I$.`, svar: D`$I=\frac{U}{R}$` },
      { grad: 2, sp: D`Omkretsen av et rektangel er $O=2a+2b$. Finn en formel for $a$, og bruk den når $O=30$ og $b=6$.`, svar: D`$a=\frac{O-2b}{2}=\frac{O}{2}-b$. Med tallene: $a=15-6=9$.` },
      { grad: 3, sp: D`Volumet av en kjegle er $V=\frac{\pi r^2h}{3}$. Finn en formel for $r$.`, svar: D`$3V=\pi r^2h$, så $r^2=\frac{3V}{\pi h}$ og $r=\sqrt{\frac{3V}{\pi h}}$.` },
      { grad: 3, sp: D`En pendel med lengden $L$ bruker tiden $T=2\pi\sqrt{\frac{L}{g}}$ på å svinge fram og tilbake. Finn en formel for $L$. Hvilken enhet får $L$ når $g$ er i m/s² og $T$ i s?`, svar: D`Del på $2\pi$ og kvadrer: $\frac{T^2}{4\pi^2}=\frac{L}{g}$, så $L=\frac{gT^2}{4\pi^2}$. Enheten er $\frac{\text{m}}{\text{s}^2}\cdot\text{s}^2=\text{m}$.` },
      { grad: 4, sp: D`Løs $S=\frac{a}{1-k}$ for $k$.`, svar: D`$S(1-k)=a$ gir $S-Sk=a$, så $Sk=S-a$ og $k=\frac{S-a}{S}=1-\frac{a}{S}$.` },
      { grad: 5, sp: D`Løs $y=\frac{x+2}{x-1}$ for $x$. Hvilken verdi kan $y$ aldri få?`, svar: D`$y(x-1)=x+2$ gir $xy-y=x+2$, så $x(y-1)=y+2$ og $x=\frac{y+2}{y-1}$. Nevneren kan ikke være null, så $y\neq 1$.` }
    ] },
  { navn: "Test deg selv", km: "KM12762 KM12755", inn: [
      D`Å løse likninger er et håndverk. Den som har øvd nok, trenger ikke tenke på hvert steg og kan bruke kreftene på det som er vanskelig: å se hvilken likning som skal løses. Derfor er oppgavene her en blanding av rene likninger og situasjoner fra virkeligheten.

      ### En fast arbeidsmåte
      Lag deg en vane, og følg den hver gang:

      1. **Les hele oppgaven** og finn ut hva det spørres om. Strek under tallene.
      2. **Skriv «La $x$ være …»** med enhet. Det tar fem sekunder og hindrer de fleste misforståelser.
      3. **Sett opp likningen** ved å skrive den samme størrelsen på to måter.
      4. **Løs den**, med ett steg per linje og likhetstegnene under hverandre.
      5. **Kontroller** ved å sette svaret inn i *teksten*, ikke bare i likningen. Er likningen satt opp feil, hjelper det ikke at den er løst riktig.
      6. **Svar med en setning** og riktig enhet.`,
      { eks: D`Et tog kjører fra Oslo mot Trondheim i 100 km/h. En halvtime senere starter en bil fra samme sted langs samme strekning i 80 km/h. Når er toget dobbelt så langt fra Oslo som bilen?`, navn: "Tid, fart og én ukjent", los: [
        D`La $t$ være antall timer etter at **toget** startet. Da har bilen kjørt i $t-0,5$ timer.`,
        D`Strekningene er $100t$ og $80(t-0,5)$ kilometer. «Dobbelt så langt» gir $100t=2\cdot 80(t-0,5)$.`,
        D`Løs opp: $100t=160t-80$. Trekk fra $160t$: $-60t=-80$, så $t=\frac{80}{60}=\frac{4}{3}$.`,
        D`Det er 1 time og 20 minutter etter at toget startet. Toget er da $133$ km unna, og bilen har kjørt i 50 minutter og er $67$ km unna. Det stemmer.`] },
      { eks: D`En blanding skal inneholde 40 % jordbær. Du har 600 g av en blanding med 25 % jordbær. Hvor mange gram rene jordbær må du ha i?`, navn: "Blandingsoppgaver", los: [
        D`La $x$ være antall gram rene jordbær som legges til. Jordbærmengden er størrelsen vi kan skrive på to måter.`,
        D`Fra før er det $0,25\cdot 600=150$ g jordbær. Etterpå er det $150+x$. Det skal være 40 % av hele blandingen, som veier $600+x$: $150+x=0,40(600+x)$.`,
        D`Løs opp: $150+x=240+0,40x$. Da er $0,60x=90$ og $x=150$.`,
        D`Kontroll: 300 g jordbær av 750 g til sammen er $\frac{300}{750}=40\,\%$.`] },
      { f: F.svg(430, 130, [["før", 0, 150, 600, "600 g"], ["etter", 60, 300, 750, "750 g"]].map(([n, y, j, t, l]) => { const k = .42; return F.tx(52, y + 34, n, { s: 16, a: "end" }) + `<rect x="60" y="${y + 10}" width="${j * k}" height="36" fill="${FARGE.rod}" fill-opacity=".4" stroke="${FARGE.ink}" stroke-width="2"/><rect x="${60 + j * k}" y="${y + 10}" width="${(t - j) * k}" height="36" fill="${FARGE.bla}" fill-opacity=".18" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(60 + j * k / 2, y + 34, j + " g", { s: 14.5 }) + F.tx(66 + t * k, y + 34, l, { s: 16, a: "start" }); }).join(""), { alt: "Blandingen før og etter, med jordbær i rødt", maks: 470 }), t: "Det blå feltet er like stort før og etter. Det er bare jordbær som er lagt til, og derfor øker også totalen." },
      D`Den vanligste feilen i blandingsoppgaver er å skrive $150+x=0,40\cdot 600$, som om totalen ikke forandret seg. En liten tegning som den over avslører det med en gang. Tegn derfor heller én figur for mye enn én for lite.

      Likningene i dette kapitlet har $x$ i første potens. Da holder det alltid å samle $x$-ene på én side. Når $x^2$, $x^3$ eller $2^x$ dukker opp senere, trenger vi nye metoder. Men de tre første punktene på lista er de samme, og kontrollen til slutt er like viktig. Noen av de nye metodene kan til og med gi falske løsninger, og da er kontrollen det eneste som avslører dem.`,
      { tab: [["Oppgavetype", "Størrelsen som skrives på to måter"], ["To som møtes, eller som tar igjen hverandre", "Strekningen"], ["Blandinger", "Mengden av ett av stoffene"], ["Deling av penger", "Summen"], ["To tilbud som koster det samme", "Prisen"]] }
    ], oppg: [
      { grad: 1, sp: UTEN + D`Løs likningen $5x-7=2x+8$.`, svar: D`$3x=15$, så $x=5$.` },
      { grad: 2, sp: UTEN + D`Løs likningen $\frac{x}{2}-\frac{x}{5}=6$.`, svar: D`Gang med 10: $5x-2x=60$, så $x=20$.` },
      { grad: 2, sp: UTEN + D`Løs $E=\frac{1}{2}mv^2$ for $v$, når $v>0$.`, svar: D`$v^2=\frac{2E}{m}$, så $v=\sqrt{\frac{2E}{m}}$.` },
      { grad: 3, sp: UTEN + D`Løs likningen $\frac{x-1}{3}-\frac{2x+1}{6}=\frac{x}{2}$.`, svar: D`Gang med 6: $2x-2-(2x+1)=3x$. Da er $-3=3x$ og $x=-1$.` },
      { grad: 3, sp: UTEN + D`Moren til Ida er tre ganger så gammel som Ida. Om 12 år er hun dobbelt så gammel. Hvor gammel er Ida?`, svar: D`La Ida være $x$ år. $3x+12=2(x+12)$ gir $x=12$. Moren er 36. Om 12 år er de 24 og 48.` },
      { grad: 4, sp: MED + D`En telefon koster 40 % mindre enn en annen. Til sammen koster de 13 600 kr. Hva koster hver av dem?`, svar: D`La den dyreste koste $x$. $x+0,60x=13\,600$ gir $x=8500$. Den andre koster 5100 kr.` },
      { grad: 4, sp: UTEN + D`For hvilke verdier av $k$ er løsningen av $3x-k=x+4$ et positivt tall?`, svar: D`$2x=k+4$, så $x=\frac{k+4}{2}$. Den er positiv når $k>-4$.` },
      { grad: 5, sp: UTEN + D`To kraner fyller et basseng. Den ene alene bruker 6 timer, den andre 3 timer. Hvor lang tid tar det når begge står på? Begrunn likningen din.`, svar: D`På $t$ timer fyller de $\frac{t}{6}$ og $\frac{t}{3}$ av bassenget. Hele bassenget er 1: $\frac{t}{6}+\frac{t}{3}=1$. Gang med 6: $t+2t=6$, så $t=2$ timer.` },
      { grad: 5, sp: UTEN + abc(D`Se på likningen $a(x-1)=x+a$.`, D`Løs den for $x$.`, D`Hva skjer når $a=1$?`), svar: svar(D`$ax-a=x+a$ gir $x(a-1)=2a$, så $x=\frac{2a}{a-1}$.`, D`Da står det $x-1=x+1$, altså $-1=1$. Det finnes ingen løsning.`) }
    ] }
  ],
  sam: [
    D`En likning er en påstand som er sann for noen verdier. Å løse den er å finne alle verdiene.`,
    D`Gjør det samme på begge sider. Du kan ikke gange eller dele med null.`,
    D`Brøker: gang **alle** ledd med fellesnevneren, og sett parentes rundt tellerne.`,
    D`En likning kan ha én løsning, ingen løsning eller være sann for alle tall.`,
    D`En formel løses som en likning. Står bokstaven i flere ledd, samler du dem og setter den utenfor parentes.`,
    D`Skriv hva $x$ betyr, og kontroller svaret i teksten.`] },
{ navn: "Funksjoner og rette linjer", laer: [
    "Forklare hva en funksjon er, og bruke skrivemåten $f(x)$",
    "Finne definisjonsmengde og verdimengde fra uttrykk, graf og situasjon",
    "Finne funksjonsuttrykket til en rett linje og tolke stigningstallet",
    "Skrive et lite Python-program som lager en verditabell"],
  inn: [D`Temperaturen gjennom et døgn. Høyden til en ball som er kastet. Prisen på en taxitur. I alle tre tilfellene henger to størrelser sammen: Kjenner du klokkeslettet, tiden eller lengden, er den andre størrelsen bestemt. Funksjoner er språket vi bruker for å beskrive slike sammenhenger, og resten av boka handler mye om dem.

  Den samme funksjonen kan vises på fire måter: med ord, som en tabell, som en graf og som en formel. Den som er god i matematikk, bytter mellom dem hele tiden og velger den som passer best til spørsmålet.`],
  del: [
  { navn: "Funksjoner, definisjonsmengde og verdimengde", ferd: ["m11-funksjonsbegrep"], inn: [
      D`Tenk på en maskin. Du putter inn et tall, maskinen gjør noe med det, og ut kommer et nytt tall. Putter du inn det samme tallet en gang til, kommer det samme ut. Det siste er viktig: En maskin som ga 7 én gang og 9 den neste, ville vært til liten nytte.`,
      { f: F.svg(440, 130, `<rect x="140" y="30" width="160" height="70" rx="8" fill="${FARGE.bla}" fill-opacity=".2" stroke="${FARGE.ink}" stroke-width="2.4"/>` + F.tx(220, 60, "f", { s: 22, f: "bla" }) + F.tx(220, 86, "kvadrer, trekk fra 3", { s: 14.5, v: 600 }) + F.linje(66, 65, 132, 65, { pil: true, b: 2.6 }) + F.linje(308, 65, 372, 65, { pil: true, b: 2.6 }) + F.tx(44, 72, "4", { s: 24, f: "rod" }) + F.tx(404, 72, "13", { s: 24, f: "gronn" }) + F.tx(44, 112, "inn: x", { s: 15 }) + F.tx(400, 112, "ut: f(x)", { s: 15 }), { alt: "En funksjon som en maskin", maks: 460 }), t: D`Funksjonen $f(x)=x^2-3$ som en maskin. $f(4)=4^2-3=13$.` },
      { regel: D`En **funksjon** $f$ er en regel som til hver tillatt verdi av $x$ gir **nøyaktig én** verdi $f(x)$.

        $f(x)$ leses «f av x» og kalles **funksjonsverdien**. **Grafen** er alle punktene $(x, f(x))$.`, navn: "Funksjon" },
      D`Parentesen i $f(4)$ betyr altså ikke gange. Den forteller hva som puttes inn. Alt som står i parentesen, skal inn på hver plass der det står $x$, også når det er et helt uttrykk.`,
      { eks: D`La $f(x)=x^2-3x$. Finn $f(-2)$, $f(a+1)$ og $f(a)+1$.`, los: [
        D`Sett parentes rundt det du setter inn, særlig når det er negativt: $f(-2)=(-2)^2-3\cdot(-2)=4+6=10$.`,
        D`$f(a+1)=(a+1)^2-3(a+1)=a^2+2a+1-3a-3=a^2-a-2$.`,
        D`$f(a)+1=a^2-3a+1$. Det er noe helt annet. I $f(a+1)$ endrer vi det som går **inn** i maskinen. I $f(a)+1$ endrer vi det som kommer **ut**.`] },
      D`### Å lese en graf i to retninger
      Grafen kan svare på to slags spørsmål. «Hva er $f(3)$?» betyr at vi kjenner $x$. Start på $x$-aksen, gå loddrett til grafen og så vannrett til $y$-aksen. Svaret er alltid ett tall. «Når er $f(x)=3$?» betyr at vi kjenner $y$. Start på $y$-aksen, gå vannrett og finn alle punktene der du treffer grafen. Da kan det bli flere svar, ett eller ingen.`,
      { f: graf({ x: [-1, 7], y: [-2, 8], h: 270, f: [{ f: x => .5 * x * x - 3 * x + 4, fra: -1, til: 7, navn: "f", navnX: 6.6, ved: 1 }], linje: [{ x1: 0, y1: 1.5, x2: 5, y2: 1.5, farge: "rod", stiplet: true }, { x1: 1, y1: 0, x2: 1, y2: 1.5, farge: "rod", stiplet: true }, { x1: 5, y1: 0, x2: 5, y2: 1.5, farge: "rod", stiplet: true }], punkt: [{ x: 1, y: 1.5, farge: "rod" }, { x: 5, y: 1.5, farge: "rod" }] }), t: D`$f(5)=1,5$: ett svar. Men $f(x)=1,5$ har to løsninger, $x=1$ og $x=5$.` },
      { rad: [
        { f: graf({ x: [-3, 4], y: [-3, 4], b: 220, h: 200, f: [{ f: x => .5 * x * x - 2 }], linje: [{ x1: 1.6, y1: -3, x2: 1.6, y2: 4, farge: "gronn", stiplet: true }], punkt: [{ x: 1.6, y: -.72, farge: "gronn" }] }), t: "Grafen til en funksjon" },
        { f: graf({ x: [-3, 4], y: [-3, 4], b: 220, h: 200, f: [{ f: x => Math.sqrt(x + 2), fra: -2, farge: "oransje" }, { f: x => -Math.sqrt(x + 2), fra: -2, farge: "oransje" }], linje: [{ x1: 1.6, y1: -3, x2: 1.6, y2: 4, farge: "rod", stiplet: true }], punkt: [{ x: 1.6, y: Math.sqrt(3.6), farge: "rod" }, { x: 1.6, y: -Math.sqrt(3.6), farge: "rod" }] }), t: "Ikke grafen til en funksjon" }], t: "**Loddrettprøven:** Kan du trekke en loddrett linje som treffer kurven mer enn én gang, har én $x$ flere $y$-verdier. Da er kurven ikke grafen til en funksjon." },
      D`### Hvilke tall er lov?
      Alle $x$-verdiene som er tillatt, kaller vi **definisjonsmengden**, $D_f$. Det er to grunner til at noen tall ikke er med.

      - **Regningen forbyr det.** Vi kan ikke dele på null, og vi kan ikke ta kvadratroten av et negativt tall. $f(x)=\frac{5}{x-2}$ er ikke definert for $x=2$. $g(x)=\sqrt{x-2}$ krever $x\geq 2$.
      - **Situasjonen forbyr det.** Er $x$ antall timer siden en tank begynte å lekke, gir ikke $x=-3$ mening, selv om formelen kan regnes ut.

      **Verdimengden**, $V_f$, er alle verdiene som faktisk kommer ut. På grafen kan du tenke deg at lys fra sidene kaster grafen som en skygge inn på $y$-aksen. Definisjonsmengden er på samme måte skyggen på $x$-aksen.`,
      { f: graf({ x: [-2, 5], y: [-3, 8], h: 290, f: [{ f: x => x * x - 2 * x - 1, fra: -1, til: 4, navn: "f", navnX: 3.6, ved: 1 }], punkt: [{ x: -1, y: 2, farge: "bla" }, { x: 4, y: 7, farge: "bla" }, { x: 1, y: -2, farge: "rod" }] }, M => F.linje(M.X(-1), M.Y(0), M.X(4), M.Y(0), { f: "gronn", b: 6 }) + F.linje(M.X(0), M.Y(-2), M.X(0), M.Y(7), { f: "oransje", b: 6 }) + tx(M.X(2.6), M.Y(0) - 10, "D", { f: "gronn", s: 17 }) + tx(M.X(0) - 24, M.Y(4), "V", { f: "oransje", s: 17 })), t: D`$f(x)=x^2-2x-1$ med $D_f=[-1, 4]$ (grønt). Den laveste verdien er i bunnpunktet, ikke i et endepunkt. Derfor er $V_f=[-2, 7]$ (oransje).` },
      { regel: D`$[a, b]$: alle tall fra og med $a$ til og med $b$, altså $a\leq x\leq b$.

        $\langle a, b\rangle$: alle tall mellom $a$ og $b$, uten endepunktene, altså $a<x<b$.

        $\langle a, b]$ er en blanding. Er det ingen grense, bruker vi $\infty$, som i $[2, \rightarrow\rangle$ eller $[2, \infty\rangle$. $\mathbb{R}$ er alle reelle tall.`, navn: "Intervaller" },
      { f: intervall(-4, 6, [[-3, 1, true, false], [3, null, true]]), t: D`$[-3, 1\rangle$ i blått og $[3, \infty\rangle$ i oransje. Fylt sirkel betyr at tallet er med, åpen at det ikke er med.` },
      { eks: D`Finn definisjonsmengden til $f(x)=\frac{\sqrt{x+4}}{x-1}$.`, los: [
        D`Roten krever $x+4\geq 0$, altså $x\geq -4$.`,
        D`Brøken krever $x-1\neq 0$, altså $x\neq 1$.`,
        D`Begge kravene må være oppfylt: alle tall fra og med $-4$ og oppover, bortsett fra 1. Med intervaller: $D_f=[-4, 1\rangle\cup\langle 1, \infty\rangle$. Tegnet $\cup$ betyr «sammen med».`] },
      { eks: D`En ball kastes opp, og høyden etter $t$ sekunder er $h(t)=1,8+12t-5t^2$ meter. Ballen treffer bakken etter omtrent 2,5 sekunder. Finn $h(0)$ og $h(1)$, og forklar hva de betyr. Hva er en fornuftig definisjonsmengde?`, los: [
        D`$h(0)=1,8$. Ballen forlater hånda 1,8 meter over bakken.`,
        D`$h(1)=1,8+12-5=8,8$. Etter ett sekund er ballen 8,8 meter oppe.`,
        D`Modellen gjelder fra kastet til ballen lander, altså omtrent $D_h=[0; 2,5]$. For større $t$ blir $h$ negativ, som om ballen fortsatte ned gjennom bakken. Regningen protesterer ikke, så det må vi gjøre selv.`] },
      { feil: D`$f(0)=2$ betyr at grafen skjærer $x$-aksen i 2.`, rett: D`$f(0)=2$ betyr at $x=0$ gir $y=2$. Det er punktet $(0, 2)$ på **$y$-aksen**. Skjæring med $x$-aksen i 2 skrives $f(2)=0$. En slik $x$-verdi kalles et **nullpunkt**.` },
      { tenk: D`Hvert menneske har én høyde. Er «høyde» en funksjon av «menneske»? Er «menneske» en funksjon av «høyde»?`, svar: D`Den første er en funksjon, for hvert menneske har nøyaktig én høyde (på et gitt tidspunkt). Den andre er det ikke, for mange mennesker er 170 cm.` }
    ], oppg: [
      { grad: 2, sp: D`La $f(x)=5-2x$. Løs likningen $f(x)=11$, og regn ut $f(f(1))$.`, svar: D`$5-2x=11$ gir $x=-3$. $f(1)=3$, så $f(f(1))=f(3)=-1$.` },
      { grad: 4, sp: D`Finn definisjonsmengden og verdimengden til $f(x)=3+\sqrt{x-2}$.`, svar: D`$D_f=[2, \infty\rangle$. En rot er aldri negativ, så $V_f=[3, \infty\rangle$.` },
      { grad: 5, sp: D`Skisser en graf som passer til alt dette: $D_f=[-3, 4]$, $V_f=[-2, 5]$, $f(0)=3$, og $f$ har nøyaktig to nullpunkter. Forklar hvordan du tenkte.`, linjer: 5, svar: D`Mange svar er riktige. Kontroller at grafen starter i $x=-3$ og slutter i $x=4$, at laveste verdi er $-2$ og høyeste 5, at den går gjennom $(0, 3)$, og at den treffer $x$-aksen to ganger. Den må også bestå loddrettprøven.` }
    ] },
  { navn: "Lineære funksjoner", ferd: ["m11-lineaer"], inn: [
      D`En drosje koster 95 kr når du setter deg inn, og så 18 kr per kilometer. For hver kilometer øker prisen like mye, enten det er den første eller den tjuende. Slike sammenhenger gir en rett linje, og de kalles **lineære**.

      $$T(x)=18x+95$$

      Tallet 95 er starten, og 18 er økningen per kilometer. Alle lineære funksjoner har den samme oppbygningen.`,
      { regel: D`En **lineær funksjon** er $f(x)=ax+b$.

        **Stigningstallet** $a$ er endringen i $y$ når $x$ øker med 1. **Konstantleddet** $b$ er verdien når $x=0$, og linja skjærer $y$-aksen i $(0, b)$.`, navn: "Lineær funksjon" },
      D`Hvorfor er $a$ akkurat endringen per steg? Regn ut hvor mye $f$ øker når $x$ øker med 1:

      $$f(x+1)-f(x)=a(x+1)+b-(ax+b)=a$$

      $x$ forsvant! Økningen er den samme uansett hvor vi er på linja, og derfor blir grafen rett. Går vi $\Delta x$ steg bortover, blir endringen $a\cdot\Delta x$. Tegnet $\Delta$ (delta) betyr «endring i». Snur vi på det, får vi formelen for stigningstallet.`,
      { f: graf({ x: [-1, 6], y: [-1, 9], h: 290, f: [{ f: x => 1.5 * x + 1, navn: "y = 1,5x + 1", navnX: 2, ved: 1 }], linje: [{ x1: 1, y1: 2.5, x2: 5, y2: 2.5, farge: "gronn" }, { x1: 5, y1: 2.5, x2: 5, y2: 8.5, farge: "rod" }, { x1: 0, y1: 1, x2: 1, y2: 1, farge: "gronn" }, { x1: 1, y1: 1, x2: 1, y2: 2.5, farge: "rod" }], punkt: [{ x: 1, y: 2.5 }, { x: 5, y: 8.5 }] }, M => tx(M.X(3), M.Y(2.5) + 20, "Δx = 4", { f: "gronn", s: 16 }) + tx(M.X(5) + 8, M.Y(5.5), "Δy = 6", { f: "rod", s: 16, a: "start" })), t: D`Fra $(1; 2,5)$ til $(5; 8,5)$ er $\Delta x=4$ og $\Delta y=6$. Stigningstallet er $\frac{6}{4}=1,5$, og du får det samme med hvilke to punkter du vil.` },
      { regel: D`Går linja gjennom $(x_1, y_1)$ og $(x_2, y_2)$, er

        $$a=\frac{\Delta y}{\Delta x}=\frac{y_2-y_1}{x_2-x_1}$$

        Linja med stigningstall $a$ gjennom $(x_1, y_1)$ er $\;y-y_1=a(x-x_1)$. Den kalles **ettpunktsformelen**.`, navn: "Stigningstall og ettpunktsformel" },
      { eks: D`Finn funksjonsuttrykket til linja gjennom $(-2, 7)$ og $(4, -5)$.`, los: [
        D`Trekk fra i samme rekkefølge oppe og nede: $a=\frac{-5-7}{4-(-2)}=\frac{-12}{6}=-2$.`,
        D`Stigningstallet er negativt, og det stemmer: Når vi går fra venstre mot høyre, synker $y$ fra 7 til $-5$.`,
        D`Sett inn i ettpunktsformelen: $y-7=-2(x-(-2))$, altså $y=-2x-4+7=-2x+3$.`,
        D`Kontroller med punktet du **ikke** brukte: $-2\cdot 4+3=-5$. Riktig.`] },
      { feil: D`$a=\frac{4-(-2)}{-5-7}=-\frac{1}{2}$`, rett: D`Her er brøken snudd. Endringen i $y$ skal **over** brøkstreken: $a$ svarer på «hvor mye $y$ per $x$». Husk enheten på en modell: kroner per kilometer betyr kroner delt på kilometer.` },
      D`To linjer er **parallelle** når de har samme stigningstall og ulikt konstantledd. En **vannrett** linje har $a=0$ og likningen $y=b$. En **loddrett** linje har samme $x$ hele veien, for eksempel $x=3$. Den er ikke grafen til en funksjon, og stigningstallet finnes ikke, for $\Delta x=0$ ville stått i nevneren.

      ### Modeller med rette linjer
      En lineær modell passer når noe endrer seg med *like mye* for hver enhet. Da er arbeidet alltid det samme: Finn ut hva de to tallene betyr, med enhet.`,
      { eks: D`Et stearinlys er 27 cm langt når det tennes. Etter 3 timer er det 19,5 cm. Lag en modell for lengden $L(t)$, og finn når lyset er brent ned.`, los: [
        D`To punkter er kjent: $(0; 27)$ og $(3; 19,5)$. Stigningstallet er $a=\frac{19,5-27}{3-0}=-2,5$. Lyset blir 2,5 cm kortere per time.`,
        D`Konstantleddet er startlengden, 27 cm. Modellen er $L(t)=-2,5t+27$.`,
        D`Lyset er brent ned når $L(t)=0$: $2,5t=27$, så $t=10,8$. Det er 10 timer og 48 minutter.`,
        D`Modellen gjelder for $D_L=[0; 10,8]$. Den bygger på at lyset brenner like fort hele tiden, så det må være like tykt over det hele.`] },
      { eks: D`Et mobilabonnement koster 199 kr i måneden pluss 0,49 kr per minutt. Et annet koster 349 kr med fri ringetid. Når lønner det siste seg?`, los: [
        D`La $x$ være antall minutter. Kostnadene er $A(x)=0,49x+199$ og $B(x)=349$.`,
        D`Finn ut når de er like: $0,49x+199=349$ gir $0,49x=150$ og $x\approx 306$.`,
        D`Ringer du mer enn omtrent 306 minutter i måneden, altså litt over 10 minutter hver dag, lønner det faste abonnementet seg.`] },
      { f: graf({ x: [0, 600], y: [0, 500], steg: 100, stegY: 100, h: 230, xnavn: "min", ynavn: "kr", f: [{ f: x => .49 * x + 199, navn: "A(x) = 0,49x + 199", navnX: 330, ved: 1 }, { f: () => 349, navn: "B(x) = 349", navnX: 490, ved: -1 }], punkt: [{ x: 306.1, y: 349, farge: "rod" }] }), t: "Til venstre for krysset er A billigst, til høyre er B billigst." },
      { tenk: D`Punktene $(1, 3)$, $(3, 7)$ og $(8, 17)$ er gitt. Hvordan kan du avgjøre om de ligger på samme linje uten å tegne?`, svar: D`Regn ut stigningstallet mellom to og to. Fra 1 til 3 er det $\frac{4}{2}=2$, og fra 3 til 8 er det $\frac{10}{5}=2$. De er like, så punktene ligger på samme linje, $y=2x+1$.` }
    ], oppg: [
      { grad: 2, sp: D`En linje går gjennom $(3, 1)$ og er parallell med $y=-4x+9$. Finn likningen.`, svar: D`$y-1=-4(x-3)$ gir $y=-4x+13$.` },
      { grad: 4, sp: D`Lufttemperaturen synker omtrent 6,5 grader per kilometer oppover. Det er 14 grader ved foten av et fjell, 300 moh. Lag en modell for temperaturen $x$ meter over havet. Når passerer vi null grader?`, svar: D`$a=-0,0065$ grader per meter. $T(x)=14-0,0065(x-300)=-0,0065x+15,95$. $T(x)=0$ gir $x\approx 2450$ moh.` },
      { grad: 5, sp: D`Vis at linja gjennom $(a, a^2)$ og $(b, b^2)$ har stigningstallet $a+b$ når $a\neq b$.`, svar: D`$\frac{b^2-a^2}{b-a}=\frac{(b-a)(b+a)}{b-a}=a+b$. (Vi bruker konjugatsetningen, se kapittel 5.)` }
    ] },
  { navn: "Ditt første program: en verditabell", km: "KM12756", inn: [
      D`En verditabell er enkel å lage for hånd med fire–fem verdier. Skal du ha hundre, er det en jobb for en datamaskin. Her skriver vi et program i **Python**. Alle programmene i boka er korte nok til å skrives av, og du bør gjøre det. Du lærer mer av å skrive ett program og få det til å virke enn av å lese ti.

      Du trenger et sted å skrive koden, for eksempel et program på PC-en eller en nettside med Python-editor som skolen bruker. Skriv koden, kjør den og sammenlign med utskriften her.`,
      { f: kode(["def f(x):", "    return x**2 - 2*x - 1", "", "for x in range(-1, 5):", "    print(x, f(x))"], { ut: ["-1 2", "0 -1", "1 -2", "2 -1", "3 2", "4 7"] }), t: D`Verditabell for $f(x)=x^2-2x-1$, den samme funksjonen som tidligere i kapitlet.` },
      D`### Linje for linje
      - **Linje 1 og 2** lager funksjonen. **def** betyr «definer», og **return** sier hva som skal komme ut. Én stjerne er gange, og to stjerner etter hverandre er potens. Python forstår ikke $2x$ uten gangetegn.
      - **Linje 4** er en **løkke**. Den gjør det samme flere ganger, med $x=-1$, $0$, $1$, $2$, $3$ og $4$. Merk at **range(-1, 5)** stopper *før* 5.
      - **Linje 5** skriver ut $x$ og $f(x)$ ved siden av hverandre.

      **Innrykket** foran linje 2 og 5 er ikke pynt. Det forteller Python hva som hører til funksjonen og løkka. Bruk fire mellomrom. Kolonet på slutten av linje 1 og 4 må også være med.`,
      { eks: D`Endre programmet så det skriver ut verdiene for $x=0$, $0,5$, $1$ og opp til 3.`, los: [
        D`**range** kan bare telle med hele tall. Vi lar derfor en teller $i$ gå fra 0 til 6 og regner ut $x$ som halvparten av den.`,
        { t: D`Funksjonen er den samme. Bare løkka endres:`, f: kode(["def f(x):", "    return x**2 - 2*x - 1", "", "for i in range(7):", "    x = i * 0.5", "    print(x, f(x))"], { ut: ["0.0 -1.0", "0.5 -1.75", "1.0 -2.0", "1.5 -1.75", "2.0 -1.0", "2.5 0.25", "3.0 2.0"] }) },
        D`Python bruker **punktum** i desimaltall, ikke komma. Skriver du 0,5, tror Python at det er to tall.`,
        D`Mellom $x=2$ og $x=2,5$ skifter $f$ fortegn. Der må det være et nullpunkt. Å lete etter fortegnsskifter i en tabell er en metode vi bygger videre på i kapittel 14.`] },
      { feil: D`return 2x + 1`, rett: D`Python svarer med en feilmelding: **SyntaxError**. Det må stå **2\*x + 1**. Les alltid den siste linja i en feilmelding, og se hvilket linjenummer den viser til. Feilen er ofte på linja før.` },
      D`### Hva er programmet godt for?
      En graftegner lager fine tabeller og grafer uten at du skriver kode. Hvorfor programmere da? Fordi du kan spørre om ting graftegneren ikke har en knapp for. Her leter vi etter det minste hele tallet $x$ der taxituren $T(x)=18x+95$ blir dyrere enn 500 kr:`,
      { f: kode(["x = 0", "while 18*x + 95 <= 500:", "    x = x + 1", "print(\"Mer enn 500 kr fra\", x, \"km\")"], { ut: ["Mer enn 500 kr fra 23 km"] }), t: "En løkke som fortsetter så lenge noe er sant." },
      D`Ordet **while** betyr «så lenge». Programmet starter på 0 og øker $x$ med 1 så lenge prisen er 500 kr eller mindre. Når betingelsen ikke lenger er sann, går det videre til linje 4. Legg merke til linje 3: I matematikk er $x=x+1$ umulig, men i Python betyr likhetstegnet «regn ut det til høyre og lagre det i $x$».

      Vi kan kontrollere med en ulikhet: $18x+95>500$ gir $x>22,5$, og det minste hele tallet er 23.`,
      { tenk: D`Hva ville skjedd hvis linje 3 manglet i det siste programmet?`, svar: D`$x$ ville vært 0 for alltid, så betingelsen ville alltid vært sann. Programmet stopper aldri. Det kalles en evig løkke, og du må avbryte det selv.` }
    ], oppg: [
      { grad: 2, sp: D`Skriv et program som lager en verditabell for $g(x)=3x-7$ for $x=0, 1, 2, …, 10$. For hvilken $x$ blir verdien positiv første gang?`, svar: D`Som programmet i teksten, med **return 3\*x - 7** og **range(11)**. $g(2)=-1$ og $g(3)=2$, så det skjer ved $x=3$.` },
      { grad: 3, sp: D`Et beløp på 1000 kr vokser med 4 % i året. Skriv et program med **while** som finner hvor mange år det tar før beløpet er doblet.`, svar: D`**b = 1000**, **n = 0**, og så **while b < 2000:** med **b = b\*1.04** og **n = n + 1** inni. Skriv ut **n**. Svaret er 18 år.` },
      { grad: 4, sp: D`Hva skriver programmet ut? Svar uten å kjøre det.`, f: kode(["s = 0", "for i in range(1, 5):", "    s = s + i**2", "print(s)"]), svar: D`Det summerer kvadrattallene $1+4+9+16=30$.` }
    ] },
  { navn: "Test deg selv", km: "KM12768 KM12757", inn: [
      D`I dette kapitlet har det samme innholdet dukket opp i fire drakter: tekst, tabell, graf og formel. Mange oppgaver går ut på å bytte drakt. Tabellen under er en oversikt over hva du leter etter i hver av dem når funksjonen er lineær.`,
      { tab: [["", "Stigningstallet a", "Konstantleddet b"], ["Tekst", "Prisen per enhet, farten, økningen per år", "Startverdien, fastprisen"], ["Tabell", D`Økningen i $y$ når $x$ øker med 1`, D`Verdien ved $x=0$`], ["Graf", "Hvor mye linja stiger for ett steg bortover", D`Skjæringen med $y$-aksen`], ["Formel", D`Tallet foran $x$`, D`Tallet uten $x$`]], t: "Den samme informasjonen i fire drakter" },
      { eks: D`Tabellen viser vannstanden i et basseng som tappes. Undersøk om en lineær modell passer, og finn når bassenget er tomt.`, navn: "Fra tabell til modell", f: F.tabell([["Tid (min)", "0", "10", "25", "40"], ["Høyde (cm)", "180", "165", "142,5", "120"]], {}), los: [
        D`Tidsstegene er ulike, så vi kan ikke bare se på forskjellene. Vi må regne ut endring *per minutt*.`,
        D`Fra 0 til 10: $\frac{165-180}{10}=-1,5$. Fra 10 til 25: $\frac{142,5-165}{15}=-1,5$. Fra 25 til 40: $\frac{120-142,5}{15}=-1,5$.`,
        D`Endringen per minutt er den samme hele veien, så en lineær modell passer: $h(t)=-1,5t+180$.`,
        D`Tomt basseng betyr $h(t)=0$: $t=\frac{180}{1,5}=120$. Bassenget er tomt etter 2 timer, dersom vannet renner like fort hele tiden. I virkeligheten renner det saktere når trykket blir mindre, så dette er nok et litt for lavt anslag.`] },
      { eks: D`En funksjon er gitt ved $f(x)=\frac{1}{2}x-3$ med $D_f=[-2, 10]$. Finn nullpunktet og verdimengden. For hvilke $x$ er $f(x)<1$?`, navn: "Alt om én linje", los: [
        D`Nullpunkt: $\frac{1}{2}x-3=0$ gir $x=6$. Tallet er i definisjonsmengden, så det er et gyldig nullpunkt.`,
        D`Linja stiger, så den laveste verdien er i venstre endepunkt og den høyeste i høyre: $f(-2)=-4$ og $f(10)=2$. Derfor er $V_f=[-4, 2]$.`,
        D`$\frac{1}{2}x-3<1$ gir $\frac{1}{2}x<4$ og $x<8$. Vi må holde oss i definisjonsmengden: $x\in[-2, 8\rangle$.`] },
      { f: graf({ x: [-3, 11], y: [-5, 3], h: 220, f: [{ f: x => .5 * x - 3, fra: -2, til: 10, navn: "f", navnX: 9, ved: 1 }], linje: [{ x1: -3, y1: 1, x2: 11, y2: 1, farge: "oransje", stiplet: true }], punkt: [{ x: -2, y: -4 }, { x: 10, y: 2 }, { x: 8, y: 1, hul: true, farge: "rod" }, { x: 6, y: 0, farge: "gronn" }] }, M => tx(M.X(-1.4), M.Y(1) - 7, "y = 1", { f: "oransje", s: 15 })), t: D`Grafen til $f$ i eksemplet. $f(x)<1$ der grafen ligger under den stiplede linja.` },
      D`Når du tegner en rett linje for hånd, holder det med to punkter, men ta alltid et tredje som kontroll. Ligger ikke alle tre på linje, har du regnet feil et sted. Sett navn på aksene med enhet, og velg en skala der grafen fyller mesteparten av arket. En graf uten navn på aksene kan ikke leses av andre, og på eksamen trekker det ned.`,
      D`Spør deg også om det er meningsfullt å tegne en sammenhengende linje. Prisen på $x$ konsertbilletter er bare definert for hele tall, så egentlig er grafen en rekke prikker. Vi tegner ofte linja likevel fordi det er enklere å lese, men et svar som «12,7 billetter» må rundes av med omtanke. Har du råd til 12,7 billetter, får du 12. Trenger du 12,7 busser, må du bestille 13.

      Når du har funnet et funksjonsuttrykk, bør du alltid teste det på et tall du kjenner fra før. Sett inn startverdien, eller et av punktene i oppgaven. Det tar ti sekunder, og det avslører både fortegnsfeil og ombyttede tall. Gjør det også når du har brukt et digitalt verktøy, for verktøyet vet ikke hva tallene skulle bety. Det er det bare du som vet, og derfor er den siste kontrollen alltid din.`
    ], oppg: [
      { grad: 1, sp: UTEN + D`La $f(x)=3x^2-x$. Regn ut $f(2)$ og $f(-1)$.`, svar: D`$f(2)=10$ og $f(-1)=4$` },
      { grad: 1, sp: UTEN + D`Hva er stigningstallet og konstantleddet til $y=\frac{5-2x}{4}$?`, svar: D`$y=-\frac{1}{2}x+\frac{5}{4}$, så $a=-\frac{1}{2}$ og $b=\frac{5}{4}$.` },
      { grad: 2, sp: UTEN + D`Finn linja gjennom $(2, 3)$ og $(6, 1)$. Hvor skjærer den $x$-aksen?`, svar: D`$a=\frac{1-3}{6-2}=-\frac{1}{2}$. $y=-\frac{1}{2}x+4$. Den skjærer $x$-aksen i $x=8$.` },
      { grad: 2, sp: UTEN + D`Finn definisjonsmengden til $f(x)=\frac{3}{\sqrt{5-x}}$.`, svar: D`Vi trenger $5-x>0$ (null er heller ikke lov, for vi deler på roten). $D_f=\langle\leftarrow, 5\rangle$, altså $x<5$.` },
      { grad: 3, sp: UTEN + D`En funksjon $f$ er lineær, $f(1)=4$ og $f(4)=-2$. Finn $f(10)$.`, svar: D`$a=\frac{-2-4}{3}=-2$. Fra 4 til 10 synker $f$ med 12, så $f(10)=-14$.` },
      { grad: 3, sp: MED + D`En idrettshall kan leies for 1500 kr pluss 450 kr per time, eller for 750 kr per time uten fastpris. Sett opp to modeller, og finn når det første tilbudet er billigst.`, svar: D`$A(x)=450x+1500$ og $B(x)=750x$. De er like når $300x=1500$, altså $x=5$. A er billigst ved leie i mer enn 5 timer.` },
      { grad: 4, sp: UTEN + D`Trekanten med hjørner i origo, $(a, 0)$ og $(0, b)$ har arealet 12. Hypotenusen ligger på linja $y=-\frac{2}{3}x+b$, der $b>0$. Finn $b$.`, svar: D`Linja skjærer $x$-aksen når $x=\frac{3b}{2}$, så $a=\frac{3b}{2}$. Arealet er $\frac{1}{2}\cdot\frac{3b}{2}\cdot b=\frac{3b^2}{4}=12$. Da er $b^2=16$ og $b=4$.` },
      { grad: 4, sp: MED + D`Folketallet i Norge var 5 165 802 i 2015 og 5 594 340 i 2025 (1. januar, SSB). Lag en lineær modell, og bruk den til å anslå folketallet i 2026. Sammenlign med det riktige tallet, 5 627 400.`, svar: D`$a=\frac{5\,594\,340-5\,165\,802}{10}\approx 42\,854$ per år. For 2026: $5\,594\,340+42\,854\approx 5\,637\,200$. Det er omtrent 9800 for mye, under 0,2 % feil.` },
      { grad: 5, sp: UTEN + D`La $f(x)=ax+b$, der $a\neq 0$. Vis at $f\left(\frac{p+q}{2}\right)=\frac{f(p)+f(q)}{2}$ for alle tall $p$ og $q$. Gjelder det også for $g(x)=x^2$?`, linjer: 4, svar: D`Begge sider blir $\frac{a(p+q)}{2}+b$. For $g$ holder det med ett moteksempel: $p=0$, $q=2$ gir $g(1)=1$, mens gjennomsnittet er $\frac{0+4}{2}=2$.` }
    ] }
  ],
  sam: [
    D`En funksjon gir nøyaktig én verdi ut for hver tillatt verdi inn. Grafen er alle punktene $(x, f(x))$.`,
    D`$D_f$ er alle $x$ som er lov, $V_f$ er alle verdiene som kommer ut. Se opp for null i nevneren og negative tall under roten.`,
    D`$[a, b]$ har med endepunktene, $\langle a, b\rangle$ har dem ikke med.`,
    D`$f(x)=ax+b$: $a=\frac{\Delta y}{\Delta x}$ er endringen per steg, og $b$ er verdien ved $x=0$.`,
    D`Ettpunktsformelen: $y-y_1=a(x-x_1)$.`,
    D`I Python lager **def** en funksjon, **for** gjentar et bestemt antall ganger, og **while** gjentar så lenge noe er sant.`] }
]);
}
