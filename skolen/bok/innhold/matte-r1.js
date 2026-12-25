/* Lærebok: Matematikk R1. Formatet står i bok/OPPSKRIFT.md. Hodet, figurhjelperne og kapittel 1 er her, og hvert av de andre kapitlene har sin egen fil (matte-r1b.js …).
   Rekkefølgen er: 1 Grenseverdier, 2 Kontinuitet, 3 Den deriverte, 4 Potenser og logaritmer, 5 Derivasjonsregler, 6 Funksjonsdrøfting, 7 Modeller og datasett, 8 Argumentasjon og bevis (disse åtte er felles med S1),
   9 Logistisk vekst og numeriske metoder, 10 Omvendte funksjoner, 11 Vektorer i planet, 12 Parameterframstilling og bevegelse, 13 Vurdering og eksamen. Logaritmene kommer før derivasjonsreglene, så e og ln er kjent når de skal deriveres.

   DEN RØDE TRÅDEN «NIGARDSBREEN» (ekte): NVE sin måleserie for frontposisjonen (hj.BRE) og massebalansen. R(t) er tilbaketrekningen i meter siden 1900, t år etter 1900.
   Boka holder tall tilbake: til og med kapittel 8 vises bare 1900–1988 («vi står i 1988»). Kapittel 9 åpner 1988–2003, og siste kapittel 2003–2026. Tall etter 1988 må derfor ikke stå i ordlista, i figurer eller i oppgaver før det.
   Unntak: datasettet i kapittel 7 (massebalansen etter høyde i 2025) sier ingenting om fronten.

   FIGURHJELPERNE ligger på boka (BOKER["matte-r1"].hj) og kan brukes av de andre filene og av andre bøker (men en bok laster bare sine egne filer på siden, så da må de kopieres):
   graf(o, ekstra)      F.graf med navn ved siden av kurven, stiplede kurver og ekstra tegning. Hull og sprang: del kurven med fra/til, og bruk punkt med hul: true
   under({x, fs, merk}) flere grafer under hverandre med felles x-akse (f, f′ og f″), med stiplede loddrette linjer der det skjer noe
   rute({x, y, v, p, kurve})  rutenett med like enheter: vektorer med navn, punkter, linjer, parameterkurver med tidspunkter, og speiling i y = x
   sekanter(o)          grafen til f med sekanter fra ett punkt og tangenten i punktet
   serie({fra, til})    måleserien fra Nigardsbreen som punkter, med modellkurver (f) og egne punkter
   fortegn(pkt, rader)  fortegnslinjer: hel strek er positiv, stiplet er negativ
   felt, geo, trek, enhet, intervall, stolper, divisjon   arealfelter, geometriske figurer, tallinje, stolper og polynomdivisjon, som i 1T
   kode(linjer, {ut})   Python med linjenummer og utskrift, cas(l) et CAS-vindu, tabell(r) en tabell inne i et eksempel
   abc, svar            oppgaver med deloppgaver og fasiten til dem. UTEN og MED sier om oppgaven er med eller uten hjelpemidler */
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
// Måleserien: tilbaketrekningen R i meter siden 1900 (NVE Klimaprodukter bre, bre-id 2297, hentet 25. desember 2026. NVE oppgir den med motsatt fortegn). Ingen målinger 1901–02, 1904–06 og 1967–71
const BRE = { 1900: 0, 1903: 73, 1907: 64, 1908: 85, 1909: 67, 1910: 98, 1911: 93, 1912: 133, 1913: 144, 1914: 157, 1915: 182, 1916: 202, 1917: 221, 1918: 237, 1919: 258, 1920: 272, 1921: 288, 1922: 301, 1923: 324, 1924: 337, 1925: 327, 1926: 311, 1927: 327, 1928: 315, 1929: 295, 1930: 289, 1931: 298, 1932: 313, 1933: 328, 1934: 373, 1935: 398, 1936: 393, 1937: 410, 1938: 431, 1939: 481, 1940: 509, 1941: 550, 1942: 569, 1943: 607, 1944: 617, 1945: 660, 1946: 695, 1947: 808, 1948: 953, 1949: 1045, 1950: 1092, 1951: 1148, 1952: 1235, 1953: 1302, 1954: 1343, 1955: 1415, 1956: 1468, 1957: 1503, 1958: 1552, 1959: 1618, 1960: 1705, 1961: 1760, 1962: 1790, 1963: 1855, 1964: 1910, 1965: 1964, 1966: 2145, 1972: 2479, 1973: 2544, 1974: 2590, 1975: 2606, 1976: 2607, 1977: 2614, 1978: 2628, 1979: 2625, 1980: 2624, 1981: 2635, 1982: 2631, 1983: 2636, 1984: 2636, 1985: 2638, 1986: 2641, 1987: 2642, 1988: 2651, 1989: 2650, 1990: 2643, 1991: 2633, 1992: 2612, 1993: 2598, 1994: 2562, 1995: 2516, 1996: 2476, 1997: 2457, 1998: 2434, 1999: 2417, 2000: 2392, 2001: 2396, 2002: 2397, 2003: 2373, 2004: 2398, 2005: 2406, 2006: 2438, 2007: 2442, 2008: 2443, 2009: 2467, 2010: 2506, 2011: 2534, 2012: 2561, 2013: 2594, 2014: 2646, 2015: 2685, 2016: 2755, 2017: 2809, 2018: 2890, 2019: 2971, 2020: 2975, 2021: 2992, 2022: 3015, 2023: 3055, 2024: 3097, 2025: 3120, 2026: 3152 };
// Måleserien som punkter. f, punkt, y, stegY … som i graf(). År på aksen. ekstra(M) tegner mer
const serie = (o = {}, ekstra) => { const { fra = 1900, til = 1988, x = [1900, 1990], y = [0, 3000], strl = 2.9 } = o; return graf({ x, y, steg: 20, stegY: 500, h: 270, xnavn: "år", ynavn: "R (meter)", ...o }, M => Object.entries(BRE).filter(([a]) => +a >= fra && +a <= til).map(([a, r]) => `<circle cx="${n1(M.X(+a))}" cy="${n1(M.Y(r))}" r="${strl}" fill="${FARGE.bla}" stroke="var(--kort)" stroke-width=".7"/>`).join("") + (ekstra ? ekstra(M) : "")); };
// Navn på en vektor i en figur: pil over navnet. Ett tegn eller to (AB)
const vnavn = (x, y, t, f = "ink", s = 16.5) => { const w = t.length * s * .33 + 1, h = y - s * .82; return tx(x, y, t, { s, f }) + (/^[a-zæøåA-ZÆØÅ]{1,2}$/.test(t) ? `<path d="M${n1(x - w)} ${n1(h)}H${n1(x + w)}M${n1(x + w - 4)} ${n1(h - 3)}L${n1(x + w)} ${n1(h)}L${n1(x + w - 4)} ${n1(h + 3)}" fill="none" stroke="${FARGE[f] || FARGE.ink}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>` : ""); };
// Rutenett med like enheter på aksene. v: [[fra, til, "navn", { f, b, ved: 1|-1, stiplet, pil: false, midt }]] (vektorer; pil: false gir en linje), p: { A: [x, y, dx, dy] } (dx, dy flytter navnet),
// kurve: [{ r: t => [x, y], fra, til, farge, stiplet, navn: ["r", t, dx, dy], tid: [0, 1, 2], tekst: t => "t = " + t, td: [dx, dy] }]. k er bredden på en rute, enhet det en rute er verdt, akser: false tar dem bort
const rute = ({ x, y, v = [], p = {}, kurve = [], k = 30, enhet: e = 1, akser = true, tallvis = akser, flate = [], xnavn = "x", ynavn = "y", hopp = 1, ekstra, alt = "Vektorer på rutenett", maks }) => {
  const m = 16, W = (x[1] - x[0]) / e * k + 2 * m, H = (y[1] - y[0]) / e * k + 2 * m, X = a => m + (a - x[0]) / e * k, Y = a => H - m - (a - y[0]) / e * k; let s = "", t = "";
  for (let a = x[0]; a <= x[1] + 1e-9; a += e) s += `<path d="M${n1(X(a))} ${m}V${n1(H - m)}" stroke="${FARGE.ink}" stroke-width=".8" opacity=".17"/>`; for (let a = y[0]; a <= y[1] + 1e-9; a += e) s += `<path d="M${m} ${n1(Y(a))}H${n1(W - m)}" stroke="${FARGE.ink}" stroke-width=".8" opacity=".17"/>`;
  if (akser) {
    const x0 = Math.min(Math.max(0, x[0]), x[1]), y0 = Math.min(Math.max(0, y[0]), y[1]); s += F.linje(6, Y(y0), W - 3, Y(y0), { b: 2, pil: true }) + F.linje(X(x0), H - 4, X(x0), 3, { b: 2, pil: true }); t += tx(W - 5, Y(y0) - 8, xnavn, { s: 14, a: "end" }) + tx(X(x0) + 9, 14, ynavn, { s: 14, a: "start" });
    if (tallvis) { for (let i = Math.ceil(x[0] / e); i * e < x[1] - .4 * e; i++) if (i && i % hopp === 0) t += tx(X(i * e), Y(y0) + 15, tall(i * e), { s: 11.5, v: 600 }); for (let i = Math.ceil(y[0] / e); i * e < y[1] - .4 * e; i++) if (i && i % hopp === 0) t += tx(X(x0) - 5, Y(i * e) + 4, tall(i * e), { s: 11.5, v: 600, a: "end" }); }
  }
  flate.forEach(([pk, f = "gul", o = .28]) => { s += `<path d="M${pk.map(q => n1(X(q[0])) + " " + n1(Y(q[1]))).join("L")}z" fill="${FARGE[f]}" fill-opacity="${o}"/>`; });
  kurve.forEach(q => {
    const f = q.farge || "bla", P = []; for (let i = 0; i <= 160; i++) { const z = q.r(q.fra + (q.til - q.fra) * i / 160); if (z.every(isFinite) && z[0] >= x[0] - .01 && z[0] <= x[1] + .01 && z[1] >= y[0] - .01 && z[1] <= y[1] + .01) P.push(n1(X(z[0])) + " " + n1(Y(z[1]))); else if (P.length && P[P.length - 1] !== null) P.push(null); }
    s += `<path d="${P.map((z, i) => z ? (i && P[i - 1] ? "L" : "M") + z : "").join("")}" fill="none" stroke="${FARGE[f]}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" ${q.stiplet ? `stroke-dasharray="7 6"` : ""}/>`;
    (q.tid || []).forEach(a => { const z = q.r(a), d = (q.tdx || {})[a] || q.td || [9, -8]; s += `<circle cx="${n1(X(z[0]))}" cy="${n1(Y(z[1]))}" r="4.6" fill="${FARGE[f]}" stroke="#1d1a2f" stroke-width="1.6"/>`; const n = q.tekst ? q.tekst(a) : "t = " + tall(a); if (n) t += tx(X(z[0]) + d[0], Y(z[1]) + d[1], n, { s: 14, f, a: d[0] < -3 ? "end" : d[0] > 3 ? "start" : "middle" }); });
    if (q.navn) { const z = q.r(q.navn[1]); t += tx(X(z[0]) + (q.navn[2] || 0), Y(z[1]) + (q.navn[3] || 0), q.navn[0], { s: 15.5, f }); }
  });
  v.forEach(([a, c, navn, o = {}]) => { const f = o.f || "bla", X1 = X(a[0]), Y1 = Y(a[1]), X2 = X(c[0]), Y2 = Y(c[1]), L = Math.hypot(X2 - X1, Y2 - Y1) || 1, z = o.ved || 1, nx = (Y2 - Y1) / L * z, ny = -(X2 - X1) / L * z, q = o.midt ?? .5; s += F.linje(X1, Y1, X2, Y2, { f, b: o.b || 3, stiplet: o.stiplet, pil: o.pil !== false }); if (navn) { const w = navn.length > 2 ? navn.length * 3.7 : navn.length * 5, av = Math.abs(nx) * w + Math.abs(ny) * 8 + 7; t += (o.tekst ? tx : vnavn)(X1 + (X2 - X1) * q + nx * av + (o.dx || 0), Y1 + (Y2 - Y1) * q + ny * av + 6 + (ny > 0 ? 4 : 0) + (o.dy || 0), navn, o.tekst ? { s: 15, f } : f === "graa" ? "ink" : f); } });
  Object.entries(p).forEach(([navn, q]) => { s += `<circle cx="${n1(X(q[0]))}" cy="${n1(Y(q[1]))}" r="4.4" fill="${FARGE.ink}"/>`; const dx = q[2] ?? 10, dy = q[3] ?? -8; if (navn[0] !== "_") t += tx(X(q[0]) + dx, Y(q[1]) + dy, navn, { s: 16, a: dx > 3 ? "start" : dx < -3 ? "end" : "middle" }); });
  return F.svg(W, H, s + t + (ekstra ? ekstra(X, Y) : ""), { alt, maks: maks || Math.min(480, W * 1.15) });
};
// Flere grafer under hverandre med felles x-akse. fs: [{ f, navn, y: [min, maks], stegY, h, farge, fra, til, punkt: [{ x, navn, dx, dy }] }], merk: x-verdiene med loddrett stiplet linje
const under = ({ x, steg = 1, b = 360, fs, merk = [], xnavn = "x", alt = "Grafene til en funksjon og de deriverte, med felles x-akse" }) => {
  const ml = 40, mr = 14, X = v => ml + (v - x[0]) / (x[1] - x[0]) * (b - ml - mr); let s = "", t = "", o = 8;
  const hele = fs.reduce((a, g) => a + (g.h || 128) + 12, 0) + 8;
  merk.forEach(v => { s += `<path d="M${n1(X(v))} 10V${hele - 4}" stroke="${FARGE.rod}" stroke-width="1.6" stroke-dasharray="5 5" opacity=".8"/>`; });
  fs.forEach((g, i) => {
    const h = g.h || 128, [c, d] = g.y, Y = v => o + h - (v - c) / (d - c) * h, st = g.stegY || 1, f = g.farge || ["bla", "oransje", "gronn"][i % 3], y0 = Math.min(Math.max(0, c), d);
    for (let v = Math.ceil(x[0] / steg) * steg; v <= x[1] + 1e-9; v += steg) { s += `<path d="M${n1(X(v))} ${o}V${o + h}" stroke="${FARGE.ink}" stroke-width=".8" opacity=".15"/>`; if (Math.abs(v) > 1e-9 && v < x[1] - .3 * steg) t += tx(X(v), Y(y0) + 14, tall(v), { s: 11.5, v: 600 }); }
    for (let v = Math.ceil(c / st) * st; v <= d + 1e-9; v += st) { s += `<path d="M${ml} ${n1(Y(v))}H${b - mr}" stroke="${FARGE.ink}" stroke-width=".8" opacity=".15"/>`; if (Math.abs(v) > 1e-9) t += F.tx(ml - 5, Y(v) + 4, tall(v), { s: 11.5, a: "end", v: 600 }); }
    s += F.linje(ml, Y(y0), b - 3, Y(y0), { b: 1.8, pil: true }); if (x[0] <= 0 && x[1] >= 0) s += F.linje(X(0), o + h, X(0), o, { b: 1.8 });
    let P = "", inne = false; const A = g.fra ?? x[0], B = g.til ?? x[1]; for (let j = 0; j <= 240; j++) { const v = A + (B - A) * j / 240, w = g.f(v), ok = isFinite(w) && w >= c - (d - c) * .02 && w <= d + (d - c) * .02; if (ok) P += (inne ? "L" : "M") + n1(X(v)) + " " + n1(Y(w)); inne = ok; }
    s += `<path d="${P}" fill="none" stroke="${FARGE[f]}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>`; t += tx(b - 6, Y(y0) - 7, xnavn, { s: 13.5, a: "end" }) + tx(g.nx ? X(g.nx) : ml + 8, g.ny !== undefined ? Y(g.ny) : o + 14, g.navn, { s: 16.5, f, a: "start" });
    (g.punkt || []).forEach(q => { const w = g.f(q.x); s += `<circle cx="${n1(X(q.x))}" cy="${n1(Y(w))}" r="5" fill="${q.hul ? "var(--kort)" : FARGE[q.farge || "rod"]}" stroke="${q.hul ? FARGE[q.farge || "rod"] : "#1d1a2f"}" stroke-width="1.8"/>`; if (q.navn) t += tx(X(q.x) + (q.dx ?? 9), Y(w) + (q.dy ?? -8), q.navn, { s: 13.5, f: "rod", a: (q.dx ?? 9) < -3 ? "end" : (q.dx ?? 9) > 3 ? "start" : "middle" }); });
    o += h + 12;
  });
  return F.svg(b, hele, s + t, { alt, maks: b * 1.2 });
};
// Sekanter fra punktet (a, f(a)) som nærmer seg tangenten. hh: verdiene av h, navn: tekst på det andre punktet, stig: den deriverte i a (tangenten)
const sekanter = ({ f, a, hh, stig, navn = [], ...o }) => { const [p, q] = o.x, far = ["oransje", "gronn", "turkis", "lilla"], lin = (k, c) => v => f(a) + k * (v - a); return graf({ ...o, f: [{ f, navn: "f", farge: "bla", ...(o.kurve || {}) }, ...hh.map((h, i) => ({ f: lin((f(a + h) - f(a)) / h), farge: far[i % 4] })), ...(stig === undefined ? [] : [{ f: lin(stig), farge: "rod", ...(o.tan || {}) }])], punkt: [...hh.map((h, i) => ({ x: a + h, y: f(a + h), farge: far[i % 4], navn: navn[i], ...((o.pd || [])[i] || {}) })), { x: a, y: f(a), farge: "rod", ...(o.pa || {}) }] }, o.ekstra); };
const hj = { BRE, serie, vnavn, rute, under, sekanter, tabell, D, rad, S, C, n1, tx, inni, graf, geo, trek, enhet, fortegn, intervall, felt, divisjon, kode, cas, stolper, POT, abc, svar, UTEN, MED };
bok("matte-r1", { navn: "Matte R1", under: "Realfagsmatematikk for VG2", fag: ["matte"], trinn: 12, kurs: "R1", sett: ["matte-R1"], hj,
  om: D`Hvor fort endrer noe seg i ett eneste øyeblikk? Spørsmålet ser umulig ut, for i et øyeblikk rekker ingenting å endre seg. Likevel finnes det et presist svar, og det bygger moderne fysikk, økonomi og teknologi på.

  Boka følger Nigardsbreen i Jostedalen, en bre som har vært målt nesten hvert år siden 1899. Tallene er ekte. Du lager modeller av dem, deriverer modellene og får se hva de er verdt når nye målinger kommer.

  Når du er ferdig, kan du finne grenseverdier, derivere og drøfte funksjoner, regne med logaritmer og vektorer, beskrive bevegelse i planet og bevise at reglene du bruker, er sanne. Hver del har gjennomregnede eksempler, oppgaver på fem nivåer og full fasit. Siste kapittel har et helt øvingssett til eksamen.`,
  ord: {
    akselerasjon: "Hvor fort farten endrer seg. Akselerasjonsvektoren er den deriverte av fartsvektoren.",
    asymptote: "En rett linje som en graf kommer vilkårlig nær.",
    avvik: "Forskjellen mellom en målt verdi og det modellen gir. Kalles også residual.",
    banefart: "Lengden av fartsvektoren. Den sier hvor fort noe beveger seg, men ikke i hvilken retning.",
    bæreevne: "Grensen en logistisk modell nærmer seg når tida går.",
    "delt forskrift": D`Når en funksjon har ulike uttrykk for ulike deler av definisjonsmengden.`,
    derivert: D`Den momentane vekstfarten til en funksjon, definert som grenseverdien av $\frac{f(x+h)-f(x)}{h}$ når $h$ går mot null.`,
    deriverbar: D`En funksjon er deriverbar i et punkt når grenseverdien som definerer den deriverte, finnes der.`,
    andrederivert: D`Den deriverte av den deriverte, $f''$. Den sier hvordan stigningstallet endrer seg.`,
    ekstrapolasjon: "Å bruke en modell utenfor området der vi har målinger.",
    ekstremalpunkt: "Fellesnavn på toppunkter og bunnpunkter.",
    "ekvivalens": D`$P\Leftrightarrow Q$ betyr at $P$ og $Q$ alltid er sanne samtidig: $P$ hvis og bare hvis $Q$.`,
    "eulertallet": D`$e\approx 2,71828$. Grenseverdien av $\left(1+\frac{1}{n}\right)^n$ når $n\to\infty$, og grunntallet i den naturlige logaritmen.`,
    fartsvektor: "Den deriverte av posisjonsvektoren. Den peker i bevegelsesretningen, og lengden er banefarten.",
    fordoblingstid: "Tida det tar før en størrelse som vokser eksponentielt, er dobbelt så stor.",
    fortegnslinje: "En linje som viser hvor et uttrykk er positivt (hel strek) og negativt (stiplet strek).",
    grenseverdi: D`Tallet $f(x)$ kommer vilkårlig nær når $x$ nærmer seg et bestemt tall eller går mot uendelig.`,
    halveringstid: "Tida det tar før en størrelse som minker eksponentielt, er halvert.",
    "implikasjon": D`$P\Rightarrow Q$ betyr: Hvis $P$ er sann, må $Q$ være sann.`,
    "injektiv": "En funksjon er injektiv (en-entydig) når to ulike x-verdier aldri gir samme y-verdi.",
    interpolasjon: "Å bruke en modell mellom to målinger.",
    kjerne: D`Den indre funksjonen i en sammensatt funksjon. I $(x^2+1)^5$ er kjernen $x^2+1$.`,
    konjugert: D`Uttrykket med motsatt fortegn mellom leddene. Den konjugerte til $\sqrt{x}-3$ er $\sqrt{x}+3$.`,
    kontinuerlig: D`En funksjon er kontinuerlig i $a$ når $\lim_{x\to a}f(x)=f(a)$. Grafen har ikke hull eller sprang der.`,
    "kontrapositiv påstand": D`«Hvis ikke $Q$, så ikke $P$». Den er sann akkurat når $P\Rightarrow Q$ er sann.`,
    logistisk: "Vekst som først er nesten eksponentiell og så bremser fordi det finnes en øvre grense.",
    massebalanse: "Forskjellen mellom snøen en bre får om vinteren og det den mister om sommeren, målt i meter vann.",
    monoton: "Voksende hele veien eller avtakende hele veien.",
    moteksempel: "Ett eksempel som viser at en påstand ikke alltid er sann.",
    "naturlig logaritme": D`$\ln(a)$ er tallet vi må opphøye $e$ i for å få $a$.`,
    normal: "En linje som står vinkelrett på en tangent, i punktet der tangenten berører grafen.",
    "omvendt funksjon": D`Funksjonen $f^{-1}$ som gjør det motsatte av $f$: Er $f(a)=b$, er $f^{-1}(b)=a$.`,
    optimering: "Å finne den største eller minste verdien en størrelse kan ha.",
    ortogonal: "Vinkelrett. To vektorer er ortogonale når skalarproduktet er null.",
    parallell: "To vektorer er parallelle når den ene er et tall ganger den andre.",
    parameter: "En hjelpevariabel, ofte tida, som bestemmer både x og y.",
    parameterframstilling: D`En beskrivelse av en kurve der $x$ og $y$ er hver sin funksjon av en parameter $t$.`,
    posisjonsvektor: "Vektoren fra origo til et punkt.",
    regresjon: "Å finne den funksjonen av en bestemt type som passer best til et datasett.",
    retningsvektor: "En vektor som er parallell med en linje.",
    sekant: "En rett linje gjennom to punkter på en graf.",
    skalar: "Et vanlig tall, til forskjell fra en vektor.",
    skalarprodukt: D`$\vec{a}\cdot\vec{b}=x_1x_2+y_1y_2$. Et tall som også er lik $|\vec{a}|\cdot|\vec{b}|\cdot\cos(\alpha)$, der $\alpha$ er vinkelen mellom dem.`,
    sprang: "Et sted der grafen hopper fra en verdi til en annen.",
    tangent: "Linja gjennom et punkt på grafen med samme stigningstall som grafen har der.",
    terrassepunkt: "Et punkt der tangenten er vannrett, men der grafen verken har topp eller bunn.",
    uteligger: "En måling som ligger langt fra de andre.",
    vektor: "En størrelse med både lengde og retning.",
    vendepunkt: "Et punkt på grafen der krumningen skifter retning.",
    vekstfart: "Hvor fort en størrelse endrer seg. Den kan være gjennomsnittlig over et intervall eller momentan i et punkt."
  } }, () => [
/* ================================================================ 1 */
{ navn: "Grenseverdier", laer: [
    "Lese av grenseverdier fra grafer og tabeller, også fra én side om gangen",
    "Forklare hva en grenseverdi er, og hvorfor den ikke bryr seg om verdien i selve punktet",
    "Regne ut grenseverdier ved å faktorisere, forkorte og utvide med den konjugerte",
    "Finne vertikale og horisontale asymptoter",
    "Bruke grenseverdier til å si noe om det lange løp, og om øyeblikket"],
  inn: [
    D`Innerst i Jostedalen i Vestland ligger enden av Nigardsbreen, en lang tunge av is som kommer ned fra Jostedalsbreen. I 1899 begynte geologen John Bernhard Rekstad ved Bergens Museum å måle hvor brefrontene rundt Jostedalsbreen sto. Metoden var enkel, og den brukes ennå: Fra et fast merke i terrenget måles avstanden fram til iskanten, som regel i september eller oktober. Året etter måler man igjen. Forskjellen forteller om breen har gått fram eller trukket seg tilbake.

    Norges vassdrags- og energidirektorat (NVE) har samlet alle målingene fra Nigardsbreen i én tallrekke. Få norske breer har vært målt så lenge. Vi skriver $R(t)$ for hvor mange meter fronten har trukket seg tilbake siden 1900, der $t$ er antall år etter 1900. Går breen fram, blir $R$ mindre.`,
    { f: serie(), t: "Tilbaketrekningen til Nigardsbreen siden 1900. Hvert punkt er en måling. Mellom 1966 og 1972 ble det ikke målt. Kilde: NVE, glacier.nve.no." },
    D`Se på grafen en stund før du leser videre. Den er nesten flat, så stuper breen bakover, og så ser den ut til å stoppe. Hvor fort gikk det på det verste? Kommer den til å stå stille? Og kunne noen i 1950 ha regnet ut hvor fronten ville stå i 1988?

    ### To konvolutter
    Måleserien stopper ikke i 1988. Den fortsetter til i dag. Men denne boka later som om vi står i 1988, og resten av tallene ligger i to konvolutter som vi åpner senere: den første i kapittel 9 og den andre i det siste kapitlet. Du kan selvsagt slå opp resten med en gang. Da mister du sjansen til å gjøre det en forsker må: lage en modell *før* hun vet svaret. Det store spørsmålet gjennom boka er nemlig dette: **Hva kan en modell egentlig si om framtida?**

    Alt som står om Nigardsbreen, er ekte, og kilden står ved tallene. Personene, bedriftene og målingene i de andre oppgavene er oppdiktet når det ikke står noen kilde.

    Hvert delkapittel har eksempler som er regnet helt ut. Dekk til løsningen, og prøv selv først. Oppgavene går fra Start til Ekspert, og fasiten bak viser utregningen der den trengs. Hvert kapittel slutter med «Test deg selv», der du ikke får vite hvilken metode som passer. Det er den øvingen som ligner mest på en prøve.`
  ],
  del: [
/* ---------------------------------------------------------------- 1A */
  { navn: "Nesten framme", ferd: ["m12-grenser-graf"], antall: [1, 0, 1, 1, 1], inn: [
      D`Ta kalkulatoren, og regn ut $\frac{\sqrt{x+9}-3}{x}$ for $x=0$. Du får en feilmelding, for der står det $\frac{0}{0}$, og å dele på null er ikke definert. Men ingenting hindrer deg i å prøve tall som ligger svært nær null:`,
      { tab: [[D`$x$ (under 0)`, "verdi", D`$x$ (over 0)`, "verdi"], ["$-0,1$", "$0,16713$", "$0,1$", "$0,16621$"], ["$-0,01$", "$0,16671$", "$0,01$", "$0,16662$"], ["$-0,001$", "$0,16667$", "$0,001$", "$0,16666$"]], t: D`Uttrykket $\frac{\sqrt{x+9}-3}{x}$ for $x$-verdier nær null, med fem desimaler` },
      D`Fra begge sider samler verdiene seg om 0,1666…, altså $\frac{1}{6}$. Funksjonen har ingen verdi i null, og likevel er det ikke tvil om hvilken verdi den *burde* hatt. Det tallet kaller vi **grenseverdien** når $x$ går mot 0, og vi skriver

      $$\lim_{x\to 0}\frac{\sqrt{x+9}-3}{x}=\frac{1}{6}$$

      Tegnet «lim» kommer av det latinske *limes*, som betyr grense. Vi leser: «grenseverdien når $x$ går mot null».`,
      { regel: D`$\lim_{x\to a}f(x)=L$ betyr at $f(x)$ kommer så nær tallet $L$ vi bare vil, når $x$ er nær nok $a$, men ikke lik $a$.`, navn: "Grenseverdi" },
      D`To ting i denne setningen er lette å lese forbi. Det første er «så nær vi bare vil». Det holder ikke at $f(x)$ kommer *nærmere* $L$. Går vi nedover i venstre del av tabellen, kommer verdiene også nærmere 0,16, men avstanden dit blir aldri mindre enn 0,006. Vi må kunne kreve hvilken nøyaktighet som helst, og få den.

      Det andre er «men ikke lik $a$». Grenseverdien handler om det som skjer *rundt* $a$. Hva som skjer *i* $a$, spiller ingen rolle. Funksjonen kan ha en annen verdi der, eller ingen verdi i det hele tatt.`,
      { eks: D`Vi har $f(x)=2x+1$ og påstår at $\lim_{x\to 3}f(x)=7$. Hvor nær 3 må $x$ være for at $f(x)$ skal ligge mindre enn 0,01 fra 7?`, navn: "Så nær vi vil", los: [
        D`Avstanden mellom $f(x)$ og 7 er $|2x+1-7|=|2x-6|=2\cdot|x-3|$.`,
        D`Vi krever $2\cdot|x-3|<0,01$. Det gir $|x-3|<0,005$. Er $x$ mindre enn 0,005 fra 3, er kravet oppfylt.`,
        D`Hadde noen krevd 0,000 001 i stedet, ville svaret vært $|x-3|<0,000\,000\,5$. Uansett hvor strengt kravet er, kan vi oppfylle det. *Det* er grunnen til at grenseverdien er nøyaktig 7.`] },
      { f: graf({ x: [0, 6], y: [0, 12], steg: 1, stegY: 1, h: 285, f: [{ f: x => 2 * x + 1, navn: "f", navnX: 5, ved: 1 }], punkt: [{ x: 3, y: 7, farge: "rod" }] }, M => `<rect x="${n1(M.X(0))}" y="${n1(M.Y(8))}" width="${n1(M.X(6) - M.X(0))}" height="${n1(M.Y(6) - M.Y(8))}" fill="${FARGE.oransje}" opacity=".22"/><rect x="${n1(M.X(2.5))}" y="${n1(M.Y(12))}" width="${n1(M.X(3.5) - M.X(2.5))}" height="${n1(M.Y(0) - M.Y(12))}" fill="${FARGE.gronn}" opacity=".2"/>` + tx(M.X(.15), M.Y(8) - 6, "kravet: 7 ± 1", { s: 14, f: "oransje", a: "start" }) + tx(M.X(3.6), M.Y(1), "svaret: 3 ± 0,5", { s: 14, f: "gronn", a: "start" })), t: D`Kravet er et vannrett belte rundt 7. Svaret er et loddrett belte rundt 3. For hvert krav må vi finne et svar der hele grafen i det grønne beltet ligger innenfor det oransje.` },
      D`### Fra venstre og fra høyre
      På tallinja kan vi nærme oss $a$ fra to sider. Kommer vi fra tall som er mindre enn $a$, skriver vi $x\to a^-$. Kommer vi fra tall som er større, skriver vi $x\to a^+$. Vi får to **ensidige grenseverdier**, og de trenger ikke å være like.`,
      { rad: [
        { f: graf({ x: [-1, 5], y: [-1, 7], b: 260, h: 250, f: [{ f: x => x + 1, fra: -1, til: 2, farge: "bla" }, { f: x => 7 - x, fra: 2, til: 5, farge: "bla" }], punkt: [{ x: 2, y: 3, hul: true, farge: "bla" }, { x: 2, y: 5, farge: "bla" }] }), t: D`Sprang: $\lim_{x\to 2^-}f(x)=3$ og $\lim_{x\to 2^+}f(x)=5$. Grenseverdien finnes ikke.` },
        { f: graf({ x: [-1, 5], y: [-1, 7], b: 260, h: 250, f: [{ f: x => x + 2, fra: -1, til: 5, farge: "oransje" }], punkt: [{ x: 2, y: 4, hul: true, farge: "oransje" }, { x: 2, y: 1, farge: "oransje" }] }), t: D`Hull: Begge sider går mot 4, så $\lim_{x\to 2}g(x)=4$. At $g(2)=1$, spiller ingen rolle.` }] },
      { regel: D`$\lim_{x\to a}f(x)$ finnes bare når $\lim_{x\to a^-}f(x)$ og $\lim_{x\to a^+}f(x)$ begge finnes og er *like*. Da er grenseverdien det felles tallet.`, navn: "Begge sider må være enige" },
      D`I figurene betyr et **fylt** punkt at punktet hører til grafen. Et **åpent** punkt markerer en høyde grafen går mot, uten at punktet selv er med.`,
      { feil: D`$\lim_{x\to 2}g(x)=1$, for det fylte punktet ligger i høyden 1.`, rett: D`Det fylte punktet viser $g(2)$, altså verdien i selve punktet. Grenseverdien er høyden grafen er på vei mot. Legg en finger over $x=2$ og se hvor grafen peker fra hver side. Svaret er 4.` },
      { tenk: D`Kan en funksjon ha $f(2)=5$, $\lim_{x\to 2^-}f(x)=5$ og likevel mangle grenseverdi i 2?`, svar: D`Ja. Det er nok at grensen fra høyre er et annet tall, eller ikke finnes. I figuren til venstre er $f(2)=5$ og grensen fra høyre 5, men fra venstre går grafen mot 3.` },
      D`### Når tabellen lurer deg
      En tabell gir en god *gjetning*, men den er ikke et bevis. Her er et program som undersøker $\frac{\sqrt{x^2+4}-2}{x^2}$ når $x$ går mot null.`,
      { f: kode(["from math import sqrt", "", "for n in range(1, 9):", "    x = 10**(-n)", "    print(n, (sqrt(x**2 + 4) - 2)/x**2)"], { ut: ["1 0.24984394500786594", "2 0.2499984375203823", "3 0.24999998426977754", "4 0.24999997627617176", "5 0.2500000206850927", "6 0.25002222514558525", "7 0.22204460492503134", "8 0.0"] }), t: D`$x$ er 0,1 i første linje, 0,01 i andre og så videre.` },
      D`De første linjene peker klart mot 0,25. Så blir det rot, og til slutt svarer programmet 0. Det er ikke funksjonen som er rar. En datamaskin lagrer tall med omtrent 16 siffer, og når $x=10^{-8}$, er $x^2+4$ så nær 4 at maskinen ikke ser forskjell. Da blir telleren nøyaktig 0. I neste delkapittel regner vi ut at svaret er $\frac{1}{4}$, og da er det ingen tvil igjen.`
    ], oppg: [
      { grad: 2, sp: abc(D`Grafen til $f$ har et sprang i $x=4$: Fra venstre går den mot høyden 6, fra høyre mot høyden $-1$, og det fylte punktet er $(4, 6)$.`, D`Skriv de to ensidige grenseverdiene med symboler.`, D`Hva er $f(4)$?`, D`Finnes $\lim_{x\to 4}f(x)$?`), svar: svar(D`$\lim_{x\to 4^-}f(x)=6$ og $\lim_{x\to 4^+}f(x)=-1$`, D`$f(4)=6$`, "Nei, for de to ensidige grensene er ulike.") },
      { grad: 2, sp: D`Skriv en setning med egne ord som forklarer hva $\lim_{x\to 5^+}f(x)=-2$ betyr.`, svar: D`For eksempel: Når $x$ er større enn 5 og kommer nærmere og nærmere 5, kommer $f(x)$ så nær $-2$ vi vil.` },
      { grad: 3, sp: abc(D`Tegn grafen til en funksjon $f$ som oppfyller alt dette:`, D`$f(1)=2$`, D`$\lim_{x\to 1}f(x)=4$`, D`$\lim_{x\to 3^-}f(x)=0$ og $\lim_{x\to 3^+}f(x)=2$`), svar: D`Mange grafer er riktige. Kontroller at din har et åpent punkt i $(1, 4)$ og et fylt i $(1, 2)$, og at den gjør et sprang fra høyden 0 til høyden 2 når $x$ passerer 3.` },
      { grad: 3, sp: D`Bruk kalkulator, og lag en tabell med tre verdier fra hver side. Hva ser $\lim_{x\to 1}\frac{x^5-1}{x-1}$ ut til å være?`, svar: D`$x=0,9$, $0,99$ og $0,999$ gir $4,0951$, $4,9010$ og $4,9900$. $x=1,1$, $1,01$ og $1,001$ gir $6,1051$, $5,1010$ og $5,0100$. Grenseverdien ser ut til å være 5.` },
      { grad: 4, sp: D`Vi påstår at $\lim_{x\to 2}(5x-3)=7$. Hvor nær 2 må $x$ være for at $5x-3$ skal ligge mindre enn 0,001 fra 7? Forklar hvorfor det viser at påstanden er riktig.`, svar: D`$|5x-3-7|=5\cdot|x-2|<0,001$ gir $|x-2|<0,0002$. Vi kan gjøre det samme med et hvilket som helst krav $k$: $|x-2|<\frac{k}{5}$ er nok. Derfor kommer uttrykket så nær 7 vi vil.` },
      { grad: 5, sp: D`Nadia sier: «Grenseverdien er det tallet funksjonen kommer nærmere og nærmere.» Bruk $f(x)=x^2+1$ og $x\to 0$ til å vise at forklaringen ikke er god nok, og skriv en bedre.`, svar: D`Når $x$ går mot 0, kommer $x^2+1$ nærmere og nærmere 1, men også nærmere og nærmere 0 (og $-5$). Etter Nadias forklaring kunne alle disse vært grenseverdien. Det som skiller 1 fra de andre, er at avstanden til 1 kan bli så liten vi vil. En bedre forklaring: Grenseverdien er det tallet $f(x)$ kommer *så nær vi vil* når $x$ er nær nok 0.` }
    ] },
/* ---------------------------------------------------------------- 1B */
  { navn: "Å regne seg fram til grensen", ferd: ["m12-grenseverdi"], antall: [1, 2, 1, 2, 2], inn: [
      D`Tabeller gir gjetninger. Nå skal vi finne grenseverdier vi kan stole på. Vi bygger på noen få regler som sier at grenseverdier oppfører seg slik man håper. De kan bevises ut fra definisjonen, men i R1 godtar vi dem uten bevis.`,
      { regel: D`Når $\lim_{x\to a}f(x)$ og $\lim_{x\to a}g(x)$ finnes, er

        - grensen av en sum lik summen av grensene
        - grensen av et produkt lik produktet av grensene
        - grensen av en brøk lik brøken av grensene, *når grensen av nevneren ikke er null*

        Dessuten er $\lim_{x\to a}x=a$, og en konstant har seg selv som grenseverdi.`, navn: "Regneregler for grenser" },
      D`Av dette følger noe svært nyttig. Et polynom er satt sammen av $x$, konstanter, sum og produkt. Derfor er grenseverdien av et polynom det samme som å *sette inn*: $\lim_{x\to 2}(x^3-4x+1)=8-8+1=1$. Det samme gjelder en brøk med polynomer, så lenge nevneren ikke blir null. Når noen spør etter en grenseverdi, begynner du derfor alltid med å sette inn. Da kan tre ting skje:`,
      { tab: [["Du får", "Eksempel", "Det betyr"], ["et tall", D`$\lim_{x\to 1}\frac{x+3}{x+1}=2$`, "Ferdig."], [D`$\frac{0}{0}$`, D`$\lim_{x\to 2}\frac{x^2-4}{x-2}$`, "Du vet ingenting ennå. Skriv om."], [D`$\frac{c}{0}$ der $c\neq 0$`, D`$\lim_{x\to 2}\frac{x+3}{x-2}$`, "Tallverdien vokser over alle grenser. Grenseverdien finnes ikke."]], t: "Sett inn først" },
      D`Det er den midterste raden som er interessant. $\frac{0}{0}$ er ikke et tall, og det betyr verken 0 eller 1. Det er en beskjed om at teller og nevner blir null samtidig, og da avgjør *hvor fort* hver av dem går mot null. For polynomer skyldes det alltid en felles faktor. Er $x=2$ et nullpunkt både oppe og nede, er $(x-2)$ en faktor begge steder.`,
      { eks: D`Finn $\lim_{x\to 3}\frac{x^2-9}{x^2-2x-3}$.`, navn: "Faktoriser og forkort", los: [
        D`Vi setter inn $x=3$: Telleren blir $9-9=0$ og nevneren $9-6-3=0$. Altså $\frac{0}{0}$, og $(x-3)$ må være en faktor i begge.`,
        D`$x^2-9=(x-3)(x+3)$ etter konjugatsetningen, og $x^2-2x-3=(x-3)(x+1)$.`,
        D`$\frac{(x-3)(x+3)}{(x-3)(x+1)}=\frac{x+3}{x+1}$ når $x\neq 3$`,
        D`Nå kan vi sette inn: $\lim_{x\to 3}\frac{x+3}{x+1}=\frac{6}{4}=\frac{3}{2}$.`] },
      D`Hvorfor er det lov å forkorte med $x-3$, når $x-3$ går mot null? Fordi $x$ bare *nærmer* seg 3. For hver eneste $x$ vi ser på, er $x-3$ et tall ulikt null, kanskje bitte lite, og å forkorte med det er helt i orden. De to brøkene er like overalt, unntatt i $x=3$, og der ser grenseverdien uansett ikke. Skriv derfor «lim» foran hvert uttrykk helt til du setter inn tallet. Uten «lim» er det faktisk galt å skrive likhetstegn mellom uttrykkene for $x=3$.`,
      { feil: D`$\frac{x^2-9}{x-3}$ blir $\frac{0}{0}$ for $x=3$, så grenseverdien er 0. Eller 1, for et tall delt på seg selv er 1.`, rett: D`$\frac{0}{0}$ er ikke noe svar. $\frac{x^2-9}{x-3}=x+3$ når $x\neq 3$, så grenseverdien er 6. Andre uttrykk av typen $\frac{0}{0}$ kan gi 0, 1, 1000 eller ingen grenseverdi i det hele tatt.` },
      D`### Når det står en rot
      Med en rot i telleren finnes det ingen faktor å forkorte med det samme. Trikset er å lage en. Vi utvider brøken med den **konjugerte** av telleren, det vil si det samme uttrykket med motsatt fortegn mellom leddene. Da slår konjugatsetningen $(p-q)(p+q)=p^2-q^2$ til, og rota forsvinner.`,
      { eks: D`Finn $\lim_{x\to 0}\frac{\sqrt{x+9}-3}{x}$, grenseverdien vi gjettet på i forrige delkapittel.`, navn: "Utvid med den konjugerte", los: [
        D`Innsetting gir $\frac{0}{0}$. Den konjugerte til $\sqrt{x+9}-3$ er $\sqrt{x+9}+3$. Vi ganger med den oppe og nede.`,
        D`Telleren: $(\sqrt{x+9}-3)(\sqrt{x+9}+3)=(x+9)-9=x$. Brøken er blitt $\frac{x}{x\,(\sqrt{x+9}+3)}$.`,
        D`Vi forkorter med $x$, som ikke er null: $\frac{1}{\sqrt{x+9}+3}$.`,
        D`$\lim_{x\to 0}\frac{1}{\sqrt{x+9}+3}=\frac{1}{\sqrt{9}+3}=\frac{1}{6}$. Tabellen hadde rett, og nå vet vi hvorfor.`] },
      { eks: D`Finn $\lim_{x\to 1}\left(\frac{1}{x-1}-\frac{2}{x^2-1}\right)$.`, navn: "To brøker som begge vokser", los: [
        D`Begge brøkene vokser over alle grenser når $x\to 1$, så vi kan ikke ta grensen av hver av dem. Regelen om summer krever at begge grensene finnes. Vi trekker sammen først.`,
        D`Fellesnevneren er $x^2-1=(x-1)(x+1)$: $\frac{1}{x-1}-\frac{2}{x^2-1}=\frac{(x+1)-2}{(x-1)(x+1)}=\frac{x-1}{(x-1)(x+1)}$.`,
        D`Etter forkorting står det $\frac{1}{x+1}$, og $\lim_{x\to 1}\frac{1}{x+1}=\frac{1}{2}$.`] },
      D`### Når svaret er at grensen ikke finnes
      Står det $\frac{c}{0}$ med $c\neq 0$, deler vi et vanlig tall på noe som er nesten null, og tallverdien blir enorm. Fortegnet kan være ulikt på de to sidene. Vi bruker tegnene $\infty$ og $-\infty$ for å beskrive hva som skjer:

      $$\lim_{x\to 2^+}\frac{x+3}{x-2}=\infty\qquad\text{og}\qquad\lim_{x\to 2^-}\frac{x+3}{x-2}=-\infty$$

      Dette er en måte å skrive på, ikke et resultat i tall. $\infty$ er ikke et tall, så grenseverdien finnes ikke. Tegnet forteller *hvordan* den ikke finnes.

      ### Med digitalt verktøy
      I CAS-delen av GeoGebra skriver du uttrykket og tallet $x$ skal gå mot, med komma mellom. Tegnene for uendelig finner du i tastaturet i programmet.`,
      { f: cas([["Grenseverdi((sqrt(x + 9) - 3)/x, 0)", D`$\frac{1}{6}$`], ["Grenseverdi(1/(x - 1) - 2/(x^2 - 1), 1)", D`$\frac{1}{2}$`]]), t: "Linje for linje: det du skriver, og det du får" },
      D`Det er en fin kontroll. Men programmet sier ikke *hvorfor*, og på den skriftlige eksamenen våren 2027 er datamaskin ikke lov. Regn derfor for hånd først, og bruk verktøyet til å sjekke.`,
      { tab: [["Metode", "Styrke", "Svakhet"], ["For hånd", "Eksakt, og du ser hvorfor", "Krever at uttrykket kan skrives om"], ["Graf eller tabell", "Virker for alt, også målinger", "Bare en gjetning"], ["CAS", "Raskt og eksakt", "Ingen forklaring, og lett å skrive inn feil"]], t: "Tre måter å finne en grenseverdi på" }
    ], oppg: [
      { grad: 2, sp: abc("Finn grenseverdiene ved å sette inn.", D`$\lim_{x\to -1}(3x^2-x)$`, D`$\lim_{x\to 4}\frac{x-1}{x+2}$`), svar: svar(D`$3+1=4$`, D`$\frac{3}{6}=\frac{1}{2}$`) },
      { grad: 3, sp: D`Finn $\lim_{x\to 2}\frac{x^3-8}{x-2}$. Tips: $x^3-8=(x-2)(x^2+2x+4)$.`, svar: D`Etter forkorting: $\lim_{x\to 2}(x^2+2x+4)=4+4+4=12$.` },
      { grad: 4, sp: D`Finn $\lim_{x\to 0}\frac{\sqrt{x^2+4}-2}{x^2}$, og sammenlign med programmet i forrige delkapittel.`, svar: D`Utvid med $\sqrt{x^2+4}+2$: telleren blir $x^2+4-4=x^2$. Forkortet: $\frac{1}{\sqrt{x^2+4}+2}\to\frac{1}{4}$. Programmet nærmet seg 0,25 og ga så gale svar på grunn av avrunding.` },
      { grad: 4, sp: D`Bestem tallet $a$ slik at $\lim_{x\to 2}\frac{x^2+ax-6}{x-2}$ finnes. Hva blir grenseverdien?`, svar: D`Nevneren går mot 0, så telleren må også gjøre det: $4+2a-6=0$ gir $a=1$. Da er $x^2+x-6=(x-2)(x+3)$, og grenseverdien er 5. For alle andre $a$ får vi $\frac{c}{0}$ med $c\neq 0$, og grensen finnes ikke.` },
      { grad: 5, sp: D`Lag tre uttrykk som alle gir $\frac{0}{0}$ når $x=1$, men som har grenseverdiene 0, 7 og «finnes ikke».`, svar: D`For eksempel: $\frac{(x-1)^2}{x-1}=x-1\to 0$, $\frac{7(x-1)}{x-1}\to 7$ og $\frac{x-1}{(x-1)^2}=\frac{1}{x-1}$, som ikke har noen grenseverdi.` },
      { grad: 5, sp: D`Mathias skriver: «$\lim_{x\to 1}\frac{x^2-1}{x-1}=\frac{x^2-1}{x-1}=x+1=2$.» Svaret er riktig. Hva er galt med føringen?`, svar: D`«lim» er borte i de midterste uttrykkene. $\frac{x^2-1}{x-1}$ er ikke lik 2. Det er en funksjon av $x$, og for $x=1$ er den ikke engang definert. Riktig føring: $\lim_{x\to 1}\frac{x^2-1}{x-1}=\lim_{x\to 1}(x+1)=2$.` }
    ] },
/* ---------------------------------------------------------------- 1C */
  { navn: "Langt ute og rett ved", ferd: ["m12-asymptoter"], antall: [1, 2, 2, 1, 2], inn: [
      { f: graf({ x: [-6, 10], y: [-6, 10], h: 330, steg: 2, f: [{ f: x => (2 * x + 1) / (x - 2), fra: -6, til: 1.95, farge: "bla" }, { f: x => (2 * x + 1) / (x - 2), fra: 2.05, til: 10, farge: "bla", navn: "f", navnX: 5.2, ved: 1 }], asymptote: [{ x: 2, farge: "rod" }, { y: 2, farge: "gronn" }] }, M => tx(M.X(2) + 8, M.Y(-5), "x = 2", { f: "rod", s: 15, a: "start" }) + tx(M.X(-5.8), M.Y(2) - 8, "y = 2", { f: "gronn", s: 15, a: "start" })), t: D`Grafen til $f(x)=\frac{2x+1}{x-2}$ og de to linjene den nærmer seg` },
      D`Grafen over består av to buer som aldri møtes. Mellom dem står en loddrett linje, og langt ute til begge sider legger buene seg inntil en vannrett linje. Slike linjer heter **asymptoter**. I 1T kalte vi dem loddrett og vannrett. Ordene **vertikal** og **horisontal** betyr det samme, og du møter begge deler.

      Nå kan vi si nøyaktig hva en asymptote er, for den er definert med grenseverdier.`,
      { regel: D`**Vertikal asymptote** $x=a$: Tallverdien til $f(x)$ vokser over alle grenser når $x\to a$ fra minst én side.

        **Horisontal asymptote** $y=L$: $\lim_{x\to\infty}f(x)=L$ eller $\lim_{x\to -\infty}f(x)=L$.`, navn: "Asymptoter" },
      D`$x\to\infty$ leses «$x$ går mot uendelig» og betyr at $x$ blir større enn et hvilket som helst tall. $\lim_{x\to\infty}f(x)=L$ betyr da at $f(x)$ kommer så nær $L$ vi vil, bare $x$ er stor nok.

      ### Langt ute: del på den høyeste potensen
      Alt vi trenger, er at $\frac{1}{x}$, $\frac{1}{x^2}$ og så videre går mot null når $x$ blir stor. En million delt på $x$ går også mot null, det tar bare litt lengre tid. For å få fram slike ledd deler vi teller og nevner på den høyeste potensen av $x$ i nevneren.`,
      { eks: D`Finn $\lim_{x\to\infty}\frac{3x^2-2x}{x^2+1}$ og $\lim_{x\to\infty}\frac{3x-2}{x^2+1}$.`, navn: "Grenser mot uendelig", los: [
        D`Setter vi inn «uendelig», får vi «$\frac{\infty}{\infty}$», og det sier like lite som $\frac{0}{0}$. Den høyeste potensen i nevneren er $x^2$, så vi deler hvert ledd på $x^2$.`,
        D`$\frac{3x^2-2x}{x^2+1}=\frac{3-\frac{2}{x}}{1+\frac{1}{x^2}}$. Leddene $\frac{2}{x}$ og $\frac{1}{x^2}$ går mot 0, så grenseverdien er $\frac{3-0}{1+0}=3$.`,
        D`$\frac{3x-2}{x^2+1}=\frac{\frac{3}{x}-\frac{2}{x^2}}{1+\frac{1}{x^2}}$, som går mot $\frac{0-0}{1+0}=0$.`] },
      D`Eksemplet viser mønsteret for alle rasjonale funksjoner. Har telleren og nevneren *samme* grad, blir svaret forholdet mellom tallene foran de høyeste potensene. Har telleren *lavere* grad, blir svaret 0. Har telleren *høyere* grad, vokser tallverdien over alle grenser, og det finnes ingen horisontal asymptote.`,
      { tenk: D`Kan grafen til en funksjon krysse sin egen horisontale asymptote?`, svar: D`Ja. Asymptoten sier bare hva som skjer langt ute. $\frac{3x^2-2x}{x^2+1}$ har asymptoten $y=3$, og $3x^2-2x=3x^2+3$ gir $x=-\frac{3}{2}$. Der krysser grafen linja $y=3$. En *vertikal* asymptote til en rasjonal funksjon kan den derimot ikke krysse, for der er funksjonen ikke definert.` },
      D`### Rett ved: ikke alle nullpunkter i nevneren
      En rasjonal funksjon har en vertikal asymptote der nevneren går mot null *uten* at telleren gjør det. Går begge mot null, må vi forkorte og se hva som er igjen. Ofte er det bare et hull i grafen.`,
      { eks: D`Finn alle asymptotene til $g(x)=\frac{2x^2-2x}{x^2-4x+3}$.`, navn: "Hull eller asymptote?", los: [
        D`Faktoriser: $2x^2-2x=2x(x-1)$, og $x^2-4x+3=(x-1)(x-3)$. Nevneren er null for $x=1$ og $x=3$.`,
        D`For $x\neq 1$ er $g(x)=\frac{2x}{x-3}$. Når $x\to 1$, går $g(x)$ mot $\frac{2}{-2}=-1$. Der er det et *hull* i punktet $(1, -1)$, ikke en asymptote.`,
        D`Når $x\to 3$, går telleren $2x$ mot 6 og nevneren mot 0. $x=3$ er en vertikal asymptote. Rett til høyre for 3 er nevneren positiv, så $g(x)\to\infty$. Rett til venstre går $g(x)\to -\infty$.`,
        D`Samme grad oppe og nede: $\lim_{x\to\pm\infty}g(x)=\frac{2}{1}=2$. Horisontal asymptote: $y=2$.`] },
      { f: graf({ x: [-6, 12], y: [-6, 10], h: 300, steg: 2, f: [{ f: x => 2 * x / (x - 3), fra: -6, til: 2.95, farge: "bla" }, { f: x => 2 * x / (x - 3), fra: 3.05, til: 12, farge: "bla", navn: "g", navnX: 6.4, ved: 1 }], asymptote: [{ x: 3, farge: "rod" }, { y: 2, farge: "gronn" }], punkt: [{ x: 1, y: -1, hul: true, farge: "bla", navn: "(1, −1)", dx: 9, dy: 14 }] }), t: D`Grafen til $g$ med hull i $(1, -1)$, vertikal asymptote $x=3$ og horisontal asymptote $y=2$. Et digitalt verktøy viser ofte ikke hullet.` },
      { feil: D`Nevneren er null for $x=1$ og $x=3$, så begge linjene er asymptoter.`, rett: D`Sjekk telleren også. Er den null samme sted, får du $\frac{0}{0}$, og da må du forkorte før du kan si noe. Her er det bare $x=3$ som er en asymptote.` },
      D`### Eksponentialfunksjoner
      Når $0<b<1$, går $b^x$ mot 0 når $x\to\infty$. Hver gang $x$ øker med 1, ganges verdien med et tall som er mindre enn 1. Derfor har $T(x)=20+60\cdot 0,9^x$ den horisontale asymptoten $y=20$ til høyre. Til venstre er det motsatt: Når $x\to -\infty$, vokser $0,9^x$ over alle grenser. En funksjon kan altså ha en horisontal asymptote på bare den ene siden.`
    ], oppg: [
      { grad: 2, sp: D`Finn $\lim_{x\to\infty}\frac{5-2x}{x+7}$ og $\lim_{x\to\infty}\frac{4}{x^2}$.`, svar: D`$\frac{\frac{5}{x}-2}{1+\frac{7}{x}}\to -2$. $\frac{4}{x^2}\to 0$.` },
      { grad: 3, sp: D`Lag en rasjonal funksjon med asymptotene $x=-1$ og $y=4$. Kontroller svaret ditt.`, svar: D`For eksempel $f(x)=\frac{4x}{x+1}$. Nevneren er 0 for $x=-1$, og telleren er da $-4$. Forholdet mellom koeffisientene er 4. ($\frac{4x-4}{x+1}$ virker også, men ikke $\frac{4x+4}{x+1}$, for den kan forkortes til 4.)` },
      { grad: 4, sp: D`Undersøk $\lim_{x\to\infty}\frac{\sqrt{4x^2+1}}{x+3}$. Hva blir svaret når $x\to -\infty$?`, svar: D`For $x>0$ er $\sqrt{4x^2+1}=x\sqrt{4+\frac{1}{x^2}}$, så brøken er $\frac{\sqrt{4+1/x^2}}{1+3/x}\to 2$. For $x<0$ er $\sqrt{x^2}=-x$, så da går brøken mot $-2$. Grafen har to ulike horisontale asymptoter.` },
      { grad: 4, sp: abc(D`La $f(x)=\frac{x^2-x-6}{x^2-9}$.`, D`Finn asymptotene.`, D`Hva skjer med grafen i $x=3$?`, D`Krysser grafen den horisontale asymptoten?`), svar: svar(D`$f(x)=\frac{(x-3)(x+2)}{(x-3)(x+3)}=\frac{x+2}{x+3}$. Asymptoter: $x=-3$ og $y=1$.`, D`Hull i $\left(3, \frac{5}{6}\right)$.`, D`Nei. $\frac{x+2}{x+3}=1$ gir $2=3$, som er umulig.`) },
      { grad: 5, sp: D`Funksjonen $f(x)=x+\frac{4}{x}$ har ingen horisontal asymptote. Likevel kommer grafen stadig nærmere en bestemt rett linje når $x\to\infty$. Hvilken, og hvordan kan du begrunne det med en grenseverdi?`, svar: D`Linja $y=x$. Avstanden målt loddrett er $f(x)-x=\frac{4}{x}$, og $\lim_{x\to\infty}\frac{4}{x}=0$. En slik skrå linje kalles en skrå asymptote.` }
    ] },
/* ---------------------------------------------------------------- 1D */
  { navn: "Det lange løp og øyeblikket", ferd: ["m12-grense-bruk"], antall: [1, 1, 2, 1, 2], inn: [
      D`Omkring 250 år før vår tidsregning ville Arkimedes vite hvor mange ganger diameteren går opp i omkretsen av en sirkel. Han kunne ikke måle seg fram, for ingen snor er nøyaktig nok. I stedet tegnet han regulære mangekanter inni og utenpå sirkelen og regnet ut omkretsen av *dem*. Vi ser på dem som ligger inni. Med seks sider får du 3 ganger diameteren. Med tolv sider får du mer. Han stoppet ved 96 sider.

      Med trigonometrien fra 1T kan vi gjøre det samme. En regulær $n$-kant i en sirkel med diameter 1 har omkretsen $n\cdot\sin\left(\frac{180°}{n}\right)$.`,
      { rad: [
        { f: F.svg(180, 180, `<circle cx="90" cy="90" r="78" fill="none" stroke="var(--ink)" stroke-width="2.4"/><path d="M${[0, 1, 2, 3, 4, 5].map(i => n1(90 + 78 * C(60 * i)) + " " + n1(90 - 78 * S(60 * i))).join("L")}z" fill="${FARGE.bla}" fill-opacity=".2" stroke="${FARGE.bla}" stroke-width="3"/>`, { alt: "Sekskant i en sirkel", maks: 200 }), t: "6 sider: 3,0000" },
        { f: F.svg(180, 180, `<circle cx="90" cy="90" r="78" fill="none" stroke="var(--ink)" stroke-width="2.4"/><path d="M${Array.from({ length: 12 }, (_, i) => n1(90 + 78 * C(30 * i)) + " " + n1(90 - 78 * S(30 * i))).join("L")}z" fill="${FARGE.bla}" fill-opacity=".2" stroke="${FARGE.bla}" stroke-width="3"/>`, { alt: "Tolvkant i en sirkel", maks: 200 }), t: "12 sider: 3,1058" },
        { f: F.svg(180, 180, `<circle cx="90" cy="90" r="78" fill="none" stroke="var(--ink)" stroke-width="2.4"/><path d="M${Array.from({ length: 24 }, (_, i) => n1(90 + 78 * C(15 * i)) + " " + n1(90 - 78 * S(15 * i))).join("L")}z" fill="${FARGE.bla}" fill-opacity=".2" stroke="${FARGE.bla}" stroke-width="3"/>`, { alt: "24-kant i en sirkel", maks: 200 }), t: "24 sider: 3,1326" }], t: "Omkretsen av en regulær mangekant i en sirkel med diameter 1" },
      D`Med 96 sider blir omkretsen 3,1410, og med 1000 sider 3,14159. Ingen mangekant er en sirkel, uansett hvor mange sider den har. Men tallet omkretsene nærmer seg, er helt bestemt, og det heter $\pi$. Slik er grenseverdier nyttige: Vi når fram til noe vi ikke kan regne ut direkte, ved å regne ut noe som ligner mer og mer.

      ### Det lange løp
      Grenser mot uendelig brukes til å si hva en modell ender med.`,
      { eks: D`Et trykkeri tar 3000 kr for å sette i gang trykkpressen og 20 kr for hver bok. Hva koster hver bok i gjennomsnitt når opplaget blir stort?`, navn: "Kostnad per enhet", los: [
        D`Med $x$ bøker blir prisen $20x+3000$ kr til sammen, og prisen per bok $P(x)=\frac{20x+3000}{x}=20+\frac{3000}{x}$.`,
        D`$\lim_{x\to\infty}P(x)=20$. Startkostnaden fordeles på så mange bøker at den nesten ikke merkes.`,
        D`Tolkning: Prisen per bok kommer så nær 20 kr vi vil, men aldri helt ned. Skal prisen være under 21 kr, må $\frac{3000}{x}<1$, altså mer enn 3000 bøker.`] },
      { eks: D`En pasient får 100 mg av et medikament hver morgen. I løpet av et døgn fjerner kroppen 40 % av det som er der. Hvor mye medikament er det i kroppen rett etter dosen når behandlingen har vart lenge?`, navn: "Dosen som bygger seg opp", los: [
        D`La $m_n$ være mengden i mg rett etter dose nummer $n$. $m_1=100$. Neste morgen er 60 % igjen, og så kommer det 100 mg til: $m_{n+1}=0,6\cdot m_n+100$.`,
        D`Vi regner noen dager: 100, 160, 196, 217,6, 230,56, 238,34. Mengden øker, men stadig mindre.`,
        D`Finnes det en grense $L$, må mengden til slutt være så godt som uendret fra dag til dag: $L=0,6L+100$. Det gir $0,4L=100$ og $L=250$.`,
        D`I det lange løp er det omtrent 250 mg i kroppen rett etter dosen. Slike regnestykker ligger bak når det bestemmes hvor stor en fast dose kan være.`] },
      { f: graf({ x: [0, 12], y: [0, 300], stegY: 50, h: 220, xnavn: "dag", ynavn: "mg", asymptote: [{ y: 250, farge: "rod" }], punkt: [100, 160, 196, 217.6, 230.56, 238.336, 243.0016, 245.80096, 247.480576, 248.4883456, 249.0930074].map((y, i) => ({ x: i + 1, y, farge: "bla" })) }, M => tx(M.X(.3), M.Y(250) - 8, "L = 250", { f: "rod", s: 14, a: "start" })), t: "Mengden medikament rett etter hver dose i elleve dager" },
      { feil: D`Temperaturen følger $T(t)=20+60\cdot 0,9^t$, så etter lang nok tid *er* kaffen 20 °C.`, rett: D`Modellen kommer så nær 20 °C vi vil, men $0,9^t$ er aldri null, så modellen når aldri helt fram. I virkeligheten kan vi ikke måle forskjellen etter noen timer, og romtemperaturen svinger mer enn det som skiller. Si «nærmer seg» om modellen og «er i praksis» om kaffen.` },
      D`### Ser breen ut til å ha en grense?
      Tilbake til Nigardsbreen. Her er målingene fra slutten av perioden:`,
      { tab: [["År", "$R$ (m)", "År", "$R$ (m)"], ["1972", "2479", "1980", "2624"], ["1974", "2590", "1982", "2631"], ["1976", "2607", "1984", "2636"], ["1978", "2628", "1986", "2641"], ["", "", "1988", "2651"]], t: "Tilbaketrekningen annethvert år fra 1972 til 1988. Kilde: NVE." },
      D`Tallene ligner svært på medikamentet: store økninger først, så mindre og mindre. Det er fristende å skrive $\lim_{t\to\infty}R(t)\approx 2650$ og si at breen har funnet hvileplassen sin. Men stopp og tenk over hva vi vet. For medikamentet hadde vi en *regel*, $m_{n+1}=0,6m_n+100$, og grensen fulgte av regelen. For breen har vi ni tall. Ingen tabell, uansett hvor lang, kan bevise en grenseverdi. Vil vi si noe om det lange løp, trenger vi en modell og en grunn til å tro på den. Dette kommer vi tilbake til i kapittel 7 og 9.

      ### Øyeblikket
      Grenser brukes også den andre veien, der noe går mot *null*. En stein slippes fra en høy bru og har falt $s(t)=4,9t^2$ meter etter $t$ sekunder. Hvor fort faller den akkurat når det har gått 2 sekunder? Gjennomsnittsfarten fra 2 til $2+h$ sekunder er

      $$\frac{4,9(2+h)^2-4,9\cdot 2^2}{h}=19,6+4,9h$$

      når $h\neq 0$, for telleren er $4,9(4+4h+h^2)-4,9\cdot 4=19,6h+4,9h^2$. Lar vi tidsrommet $h$ krympe mot null, går farten mot 19,6 m/s. Det er farten *i* øyeblikket. Grenseverdien gir mening til et spørsmål som ellers ender i $\frac{0}{0}$. Hele kapittel 3 bygger på denne ideen.`,
      { snakk: D`Er $0,999…$ (med uendelig mange nitall) lik 1, eller bare nesten lik 1? Bruk ordet «grenseverdi» når dere argumenterer. Hint: Hva er $1-0,9$, $1-0,99$ og $1-0,999$?` }
    ], oppg: [
      { grad: 2, sp: D`En badestamp fylles slik at vannstanden etter $t$ minutter er $v(t)=80-80\cdot 0,95^t$ cm. Hva er vannstanden ved start, og hva nærmer den seg?`, svar: D`$v(0)=80-80=0$ cm. $0,95^t\to 0$, så vannstanden nærmer seg 80 cm.` },
      { grad: 3, sp: D`En sykkelutleie har 90 000 kr i faste kostnader i året og 25 kr per utleie. Finn et uttrykk for kostnaden per utleie. Hvor mange utleier må til for at kostnaden skal bli under 40 kr?`, svar: D`$K(x)=25+\frac{90\,000}{x}$. $\frac{90\,000}{x}<15$ gir $x>6000$. Grensen i det lange løp er 25 kr.` },
      { grad: 4, sp: D`I eksemplet om medikamentet dobles dosen til 200 mg. Hva blir grensen da? Og hva blir den hvis kroppen bare fjerner 20 % i døgnet, med 100 mg i dosen?`, svar: D`$L=0,6L+200$ gir $L=500$, altså dobbelt så mye. $L=0,8L+100$ gir også $L=500$. Halvert nedbrytning og dobbel dose gir samme grense.` },
      { grad: 4, sp: D`Et fotografi legges i en ramme. Hver gang det kopieres, blir bredden 90 % av den forrige. Alle kopiene legges ved siden av hverandre, og den første er 20 cm bred. Hvor lang kan raden høyst bli? Bruk samme idé som i eksemplet om medikamentet.`, svar: D`La $L$ være hele lengden. Tar vi bort den første kopien, står det igjen en rad som er 90 % så lang som hele: $L=20+0,9L$, så $L=200$. Raden kommer så nær 200 cm vi vil, men aldri over.` },
      { grad: 5, sp: D`«Fra 1982 til 1988 økte $R$ med bare 20 meter. Altså er grenseverdien omtrent 2650.» Drøft påstanden: Hva taler for, hva taler mot, og hva slags opplysninger ville du ha bedt om for å bli sikrere?`, svar: D`For: Økningene er små sammenlignet med de rundt 60 meterne i året på 1950- og 60-tallet, og kurven flater ut. Mot: Vi har bare målinger, ingen regel som sier hvorfor den skal flate ut. På 1920-tallet flatet kurven også ut, og ti år senere steg den igjen. Vi ville bedt om å få vite hva som styrer breen: hvor mye snø den får om vinteren, hvor mye som smelter om sommeren, og hvor lang tid fronten bruker på å svare.` }
    ] },
/* ---------------------------------------------------------------- 1E */
  { navn: "Test deg selv", km: "KM3110 KM3117", inn: [
      D`Her er oppgavene blandet. Det første du må avgjøre, er hva slags grense det er: mot et tall eller mot uendelig, og hva du får når du setter inn. Gjør det til en vane å skrive ned hva innsettingen gir, for eksempel «$\frac{0}{0}$», før du begynner å regne om. Da vet både du og den som leser, hvorfor du gjør det neste steget.`,
      { tab: [["Du ser", "Prøv dette"], ["Polynomer oppe og nede", "Faktoriser begge, og forkort"], ["En rot minus et tall", "Utvid med den konjugerte"], ["To brøker etter hverandre", "Felles nevner først"], [D`$x\to\infty$`, "Del på den høyeste potensen i nevneren"], ["Delt forskrift eller graf", "Se på hver side for seg"]], t: "Fem tegn å kjenne igjen" },
      { eks: D`La $f(x)=\frac{x^2-x-2}{x^2-4}$. Finn $\lim_{x\to 2}f(x)$, $\lim_{x\to\infty}f(x)$ og $\lim_{x\to -2^+}f(x)$, og skisser grafen.`, navn: "En hel undersøkelse", los: [
        D`Faktoriser først: $f(x)=\frac{(x-2)(x+1)}{(x-2)(x+2)}=\frac{x+1}{x+2}$ når $x\neq 2$.`,
        D`$x\to 2$ gir $\frac{0}{0}$ i det opprinnelige uttrykket. Etter forkorting: $\lim_{x\to 2}f(x)=\frac{3}{4}$. Grafen har et hull i $\left(2, \frac{3}{4}\right)$.`,
        D`$x\to\infty$: Del på $x$. $\frac{1+\frac{1}{x}}{1+\frac{2}{x}}\to 1$. Horisontal asymptote $y=1$.`,
        D`$x\to -2^+$: Telleren går mot $-1$, og nevneren går mot 0 gjennom positive tall. Brøken går mot $-\infty$. Vertikal asymptote $x=-2$.`,
        D`Nå er skissen nesten tegnet: to buer på hver sin side av $x=-2$, begge mot høyden 1 langt ute, null i $x=-1$ og et åpent punkt i $\left(2, \frac{3}{4}\right)$.`] },
      { f: graf({ x: [-8, 6], y: [-4, 6], h: 270, steg: 1, f: [{ f: x => (x + 1) / (x + 2), fra: -8, til: -2.05, farge: "bla" }, { f: x => (x + 1) / (x + 2), fra: -1.95, til: 6, farge: "bla", navn: "f", navnX: 4.5, ved: -1 }], asymptote: [{ x: -2, farge: "rod" }, { y: 1, farge: "gronn" }], punkt: [{ x: 2, y: .75, hul: true, farge: "bla" }] }), t: D`Skissen tegnet ut. Uten grenseverdiene ville vi trengt mange flere punkter, og hullet ville vi ikke sett.` },
      D`### Tre ting som koster poeng
      **«lim» forsvinner.** Så lenge $x$ ikke er satt inn, skal «lim» stå foran hvert uttrykk. Når tallet er satt inn, skal det bort. Den som skriver $\frac{x^2-4}{x-2}=4$, har skrevet noe galt, selv om grenseverdien er 4.

      **Svaret «finnes ikke» mangler begrunnelse.** Skriv hva som går mot null, og hva som ikke gjør det. Skriv gjerne også hva som skjer på hver side. «Telleren går mot 5 og nevneren mot 0, så tallverdien vokser over alle grenser» er en full begrunnelse. «Det går ikke» er ingen.

      **Tabellen blir brukt som bevis.** Tre tall som nærmer seg 0,25, viser at 0,25 er en god gjetning. Står det «bestem grenseverdien ved regning», må du faktorisere, utvide eller dele. Står det «undersøk», er tabellen velkommen, men si hva den er.

      Husk også at svaret ofte skal *tolkes*. En grenseverdi på 300 i en modell for fisk i en innsjø er ikke bare et tall. Den sier hvor mange tusen fisk det kan bli plass til hvis modellen holder. En setning om hva grensen betyr, og en om hvor lenge du tror på den, hører med i svaret.

      ### Spørsmål du bør kunne svare på
      Lukk boka, og prøv å forklare disse for noen: Hvorfor er det lov å forkorte med $x-2$ når $x\to 2$? Hvorfor kan $\frac{0}{0}$ gi hvilket som helst svar? Hvordan kan en funksjon ha en grenseverdi i et punkt der den ikke er definert? Kan grafen krysse en horisontal asymptote? Klarer du å svare med hele setninger, har du forstått kapitlet. Klarer du bare å regne oppgavene, har du lært en oppskrift, og den varer kortere.`
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Finn grenseverdiene.", D`$\lim_{x\to 3}(x^2-5)$`, D`$\lim_{x\to\infty}\frac{6x+1}{2x-9}$`), svar: svar("4", "3") },
      { grad: 1, sp: UTEN + D`Grafen til $f$ har et åpent punkt i $(4, 1)$ og et fylt punkt i $(4, 6)$. Fra begge sider går grafen mot det åpne punktet. Hva er $f(4)$ og $\lim_{x\to 4}f(x)$?`, svar: D`$f(4)=6$ og $\lim_{x\to 4}f(x)=1$.` },
      { grad: 2, sp: UTEN + D`Finn $\lim_{x\to -4}\frac{x^2+4x}{x+4}$.`, svar: D`$\frac{x(x+4)}{x+4}=x\to -4$` },
      { grad: 2, sp: UTEN + D`Finn asymptotene til $f(x)=\frac{1-3x}{x+5}$.`, svar: D`$x=-5$ og $y=-3$` },
      { grad: 3, sp: UTEN + D`Finn $\lim_{x\to 5}\frac{\sqrt{x+4}-3}{x-5}$.`, svar: D`Utvid med $\sqrt{x+4}+3$: $\frac{x-5}{(x-5)(\sqrt{x+4}+3)}\to\frac{1}{6}$.` },
      { grad: 3, sp: UTEN + D`Finn $\lim_{h\to 0}\frac{(3+h)^2-9}{h}$. Hva kan svaret bety?`, svar: D`$\frac{6h+h^2}{h}=6+h\to 6$. Det er den momentane vekstfarten til $x^2$ når $x=3$.` },
      { grad: 4, sp: MED + abc(D`I en innsjø er det $F(t)=\frac{900t+400}{3t+8}$ tusen fisk $t$ år etter at fisken ble satt ut.`, D`Hvor mange var det ved start?`, D`Hvor mange nærmer bestanden seg?`, D`Når er bestanden 90 % av grensen?`), svar: svar(D`$F(0)=50$, altså 50 000`, D`300 tusen`, D`$900t+400=270(3t+8)$ gir $90t=1760$ og $t\approx 19,6$ år`) },
      { grad: 4, sp: UTEN + D`Bestem $a$ og $b$ slik at $f(x)=\frac{ax+1}{x-b}$ har asymptotene $x=4$ og $y=-2$. Undersøk fortegnet til $f(x)$ rett ved siden av $x=4$.`, svar: D`$a=-2$ og $b=4$. Telleren går mot $-7$. Til høyre for 4 er nevneren positiv, så $f(x)\to -\infty$. Til venstre går $f(x)\to\infty$.` },
      { grad: 5, sp: UTEN + D`Vis at $\lim_{x\to\infty}\left(\sqrt{x^2+6x}-x\right)=3$. Hva er galt med argumentet «$\infty-\infty=0$»?`, svar: D`Utvid med den konjugerte. Telleren blir $x^2+6x-x^2=6x$, og vi får $\frac{6x}{\sqrt{x^2+6x}+x}$. Del på $x$ (der $x>0$): $\frac{6}{\sqrt{1+\frac{6}{x}}+1}\to\frac{6}{2}=3$. $\infty$ er ikke et tall, så «$\infty-\infty$» er ikke et regnestykke. Det er en beskjed om å skrive om, akkurat som $\frac{0}{0}$.` },
      { grad: 5, sp: UTEN + D`Avgjør om påstanden er sann. Bevis den eller gi et moteksempel: «Hvis $\lim_{x\to 1}(f(x)+g(x))$ finnes, må både $\lim_{x\to 1}f(x)$ og $\lim_{x\to 1}g(x)$ finnes.»`, svar: D`Usann. Moteksempel: $f(x)=\frac{1}{x-1}$ og $g(x)=-\frac{1}{x-1}$. Summen er 0 for alle $x\neq 1$, så grenseverdien er 0. Men ingen av de to grensene finnes.` }
    ] }
  ],
  sam: [
    D`$\lim_{x\to a}f(x)=L$ betyr at $f(x)$ kommer så nær $L$ vi vil når $x$ er nær nok $a$. Verdien i selve punktet teller ikke.`,
    D`Grenseverdien finnes bare når grensen fra venstre og grensen fra høyre er like.`,
    D`Sett inn først. Et tall: ferdig. $\frac{0}{0}$: faktoriser og forkort, eller utvid med den konjugerte. $\frac{c}{0}$ med $c\neq 0$: grenseverdien finnes ikke.`,
    D`Grenser mot uendelig: Del på den høyeste potensen i nevneren. Svaret gir den horisontale asymptoten.`,
    D`Vertikal asymptote der nevneren går mot null og telleren ikke gjør det. Går begge mot null, må du forkorte først.`,
    D`En tabell gir en gjetning. En utregning gir et svar.`
  ],
  samf: (() => { const boks = (x, y, w, h, l, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2.2"/>` + l.map((t, i) => F.tx(x + w / 2, y + h / 2 + 6 + (i - (l.length - 1) / 2) * 21, t, { s: 16, v: i ? 500 : 700 })).join("");
    return F.svg(560, 330, boks(185, 6, 190, 44, ["Sett inn tallet"], "graa") + F.linje(280, 50, 92, 98, { b: 2.4, pil: true }) + F.linje(280, 50, 280, 98, { b: 2.4, pil: true }) + F.linje(280, 50, 468, 98, { b: 2.4, pil: true }) +
      boks(6, 104, 172, 44, ["et vanlig tall"], "gronn") + boks(194, 104, 172, 44, ["0 delt på 0"], "oransje") + boks(382, 104, 172, 44, ["tall delt på 0"], "rod") + F.linje(92, 148, 92, 186, { b: 2.4, pil: true }) + F.linje(280, 148, 280, 186, { b: 2.4, pil: true }) + F.linje(468, 148, 468, 186, { b: 2.4, pil: true }) +
      boks(6, 192, 172, 76, ["Ferdig", "Det er svaret"], "gronn") + boks(194, 192, 172, 130, ["Skriv om", "faktoriser og forkort", "eller utvid med", "den konjugerte,", "og sett inn igjen"], "oransje") + boks(382, 192, 172, 106, ["Finnes ikke", "vertikal asymptote", "sjekk fortegnet", "på hver side"], "rod"), { alt: "Hva innsettingen forteller", maks: 620 }); })()
}
]);
}
