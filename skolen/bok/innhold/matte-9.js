/* Lærebok: Matte 9. Her står tegnesakene, ordlista og kapittel 1. Resten ligger i matte-9b.js og utover, som henter tegnesakene med BOKER["matte-9"].hj.
   Rammen: «Mappe 214». Tangnes Seilforening (stiftet 1927) ber i 2026 om å få regnet ut om Astri Vollan (født i mars 1943) rundet Gråskallen fyr lørdag 20. juni 1959. Alt henger sammen gjennom hele boka, så ikke endre ett tall uten å regne over alle:
   - Fyret ligger 24 nm (44,448 km) fra Tangnes, rettvisende retning 230 grader. Kysten går mot 320 og 140 grader. Loggen: styrt kurs 214, 25 nm ut på 5 timer (5 knop gjennom vannet). Tegnet på kartet blir det 7 nm for langt sør. 24-25-7 er rettvinklet.
   - Løsning 1: Strømmen setter mot 320 med 1,4 knop. Fart over grunnen 4,8 knop: 1,4-4,8-5,0. Vinkelen er 16,3 grader, og 230 - 16 = 214. Hjem styrer hun 50 + 16 = 66. Avdriften på 5 timer er 7 nm.
   - Løsning 2: Fyret og Astris klokke går på normaltid. Sommertid ble innført igjen søndag 15. mars 1959. Startskuddet gikk 10.00 sommertid = 09.00 normaltid. Juryen regnet 10.00 til 14.00 = 4 timer = 6 knop, men det var 5 timer = 4,8 knop. Terna (vannlinje 5,76 m) har skrogfart 2,43 · 2,4 = 5,8 knop, Havørn (9,00 m) 7,3.
   - Loggen (normaltid): 09.00 start · 10.00 logg 5,0 · 11.15 logg 11,3, fyret i sikte litt om styrbord · 12.10 øste 23 pøser · 12.30 logg 17,5, fyret står der det sto · 13.50 skodde · 14.00 logg 25,0, rundet, ny kurs 66 · 19.00 logg 50,0 i mål (20.00 sommertid). Vind fra nordvest, laber bris.
   - Pøsene: vann i bunnen som et trekantprisme, 60 x 20 x 300 cm = 180 L. Pøsen tar 8 L. 23 · 8 = 184.
   - Loggen torsdag 18. juni 1959: 14,4 nm med strømmen på 2 t 15 min (6,4 knop), tilbake på 4 t (3,6 knop). x + y = 6,4 og x - y = 3,6 gir 5,0 og 1,4.
   - Fyrjournalen, elleve båter: 13.07 13.10 13.15 13.18 13.24 13.28 13.33 13.37 13.45 13.53 14.00. Minutter etter den første: 0 3 8 11 17 21 26 30 38 46 53. Median 21, kvartiler 8 og 38, gjennomsnitt 23.
   - Havørns egen logg sier 14.07 (sommertid). Med juryens klokke ville Havørn holdt 24 : (187/60) = 7,7 knop, mer enn skrogfarten.
   - Respitt: tid ganger rota av vannlinja delt på 3. Havørn 494 min, Terna 600 · 0,8 = 480 min. Astri vant altså med 14 minutter. Konrad Sand, som ledet juryen, eide Havørn.
   - Prøveseilasen er lørdag 19. juni 2027. Løsningen skal ikke røpes før 12D. */

{
const D = String.raw, K = "var(--ink)", n1 = x => Math.round(x * 10) / 10;
/* ---------- Byggeklosser ---------- */
// Tekst med en kant i papirets farge rundt, så den kan leses oppå linjer
const tx = (x, y, t, o = {}) => F.tx(x, y, t, { s: 16, ...o }).replace("<text ", `<text paint-order="stroke" stroke="var(--kort)" stroke-width="4" stroke-linejoin="round" `);
const L = (x1, y1, x2, y2, o = {}) => F.linje(x1, y1, x2, y2, { b: 2, ...o });
const R = (x, y, b, h, f = "none", { o = .22, w = 2, k = K, r = 0 } = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(b)}" height="${n1(h)}" rx="${r}" fill="${f === "none" ? f : fv(f)}" fill-opacity="${o}" stroke="${fv(k)}" stroke-width="${w}"/>`;
const C = (x, y, r, f = "none", { o = 1, w = 2, k = K } = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${r}" fill="${f === "none" ? f : fv(f)}" fill-opacity="${o}" stroke="${fv(k)}" stroke-width="${w}"/>`;
const P = (d, f = "none", { o = .22, w = 2, k = K, st = "" } = {}) => `<path d="${d}" fill="${f === "none" ? f : fv(f)}" fill-opacity="${o}" stroke="${fv(k)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${st ? ` stroke-dasharray="${st}"` : ""}/>`;
const svg = (b, h, u, alt, maks) => F.svg(b, h, u, { alt, maks: maks || Math.min(560, b * 1.2) });
const inni = (s, mer) => s.replace(/<\/svg>\s*$/, mer + "</svg>");
// Målpil med tekst: maal(x1, y1, x2, y2, "24 m")
const maal = (x1, y1, x2, y2, t, { f = "rod", s = 16, dx = 0, dy = -7, a = "middle" } = {}) => { const v = Math.atan2(y2 - y1, x2 - x1), q = (x, y, r) => L(x, y, x + 8 * Math.cos(r + .45), y + 8 * Math.sin(r + .45), { f }) + L(x, y, x + 8 * Math.cos(r - .45), y + 8 * Math.sin(r - .45), { f }); return L(x1, y1, x2, y2, { f }) + q(x1, y1, v) + q(x2, y2, v + Math.PI) + (t ? tx((x1 + x2) / 2 + dx, (y1 + y2) / 2 + dy, t, { f, s, a }) : ""); };
/* ---------- Grafer og geometri ---------- */
// F.graf med navn som legges ved siden av kurven. f: [{ f, navn, navnX, ved: 1 (over/venstre) | -1 (under/høyre), stiplet }]. ekstra(M) tegner mer, M.X og M.Y gjør om fra koordinater
const graf = (o, ekstra) => {
  const M = F.grafmaal(o), px = M.X(1) - M.X(0), py = M.Y(0) - M.Y(1), [a, b] = o.x || [-5, 5], [c, d] = o.y || [-5, 5], fs = (o.f || []).map((g, i) => ({ farge: ["bla", "oransje", "gronn", "lilla", "turkis", "rod"][i % 6], ...g }));
  let s = "";
  fs.filter(g => g.stiplet).forEach(g => { let p = "", inne = false; for (let i = 0; i <= 200; i++) { const x = (g.fra ?? a) + ((g.til ?? b) - (g.fra ?? a)) * i / 200, y = g.f(x), ok = isFinite(y) && y >= c && y <= d; if (ok) p += (inne ? "L" : "M") + n1(M.X(x)) + " " + n1(M.Y(y)); inne = ok; } s += `<path d="${p}" fill="none" stroke="${FARGE[g.farge]}" stroke-width="2.6" stroke-dasharray="7 6" stroke-linecap="round"/>`; });
  fs.forEach(g => {
    if (!g.navn) return; const v = g.navnX ?? a + (b - a) * .8, e = (b - a) / 1e4, k = (g.f(v + e) - g.f(v - e)) / 2 / e * py / px, l = Math.hypot(1, k), z = g.ved || 1, nx = -k / l * z, ny = 1 / l * z, a2 = Math.abs(nx) * g.navn.length * 4.1 + Math.abs(ny) * 7 + 7;
    if (globalThis.KODELISTE) { const lx = M.X(v) + nx * a2 + (g.dx || 0), ly = M.Y(g.f(v)) - ny * a2 + (g.dy || 0), w = g.navn.length * 4.3; if (!(lx - w > -4 && lx + w < M.b + 4 && ly > 6 && ly < M.h - 4)) console.log("  navn utenfor: " + g.navn, Math.round(lx - w), Math.round(lx + w), Math.round(ly), M.b, M.h); }
    s += tx(M.X(v) + nx * a2 + (g.dx || 0), M.Y(g.f(v)) - ny * a2 + 5.5 + (g.dy || 0), g.navn, { s: 15.5, f: g.farge });
  });
  return inni(F.graf({ ...o, f: fs.filter(g => !g.stiplet).map(g => ({ ...g, navn: "", anim: false })) }).replace(/max-width:[\d.]+px/, `max-width:${o.maks || (o.b || 360) * 1.15}px`), s + (ekstra ? ekstra(M) : ""));
};
// Geometrisk figur i riktig fasong. p: { A: [x, y] }, l: [["AB", "tekst", { f, b, stiplet, ved: -1, pil }]], v: [["BAC", "40°" | "90" | "", { f, R, rt }]] (toppunktet i midten), flate: [["ABC", "bla", .16]], n: { A: "navn" eller ["navn", dx, dy] eller "" }
const geo = ({ p, l = [], v = [], flate = [], n = {}, prikk = [], b = 360, hoy = 260, kant = 34, ekstra, alt = "Geometrisk figur", maks }) => {
  const Q = Object.entries(p), xs = Q.map(q => q[1][0]), ys = Q.map(q => q[1][1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), k = Math.min((b - 2 * kant) / (x1 - x0 || 1), (hoy - 2 * kant) / (y1 - y0 || 1)), H = (y1 - y0) * k + 2 * kant, ox = (b - (x1 - x0) * k) / 2;
  const X = x => ox + (x - x0) * k, Y = y => H - kant - (y - y0) * k, q = c => [X(p[c][0]), Y(p[c][1])], biter = s => Array.isArray(s) ? s : [...s];
  const synlig = Q.filter(e => n[e[0]] !== ""), cx = Q.reduce((s, e) => s + X(e[1][0]), 0) / Q.length, cy = Q.reduce((s, e) => s + Y(e[1][1]), 0) / Q.length; let s = "", t = "";
  flate.forEach(([h, f, o]) => { s += `<path d="M${biter(h).map(c => q(c).map(n1).join(" ")).join("L")}z" fill="${FARGE[f || "bla"]}" fill-opacity="${o || .16}"/>`; });
  v.forEach(([h, tekst, m = {}]) => {
    const [a, o, c] = biter(h).map(q), v1 = Math.atan2(a[1] - o[1], a[0] - o[0]), v2 = Math.atan2(c[1] - o[1], c[0] - o[0]); let dv = v2 - v1; while (dv > Math.PI) dv -= 2 * Math.PI; while (dv < -Math.PI) dv += 2 * Math.PI;
    const pt = (w, r) => `${n1(o[0] + r * Math.cos(w))} ${n1(o[1] + r * Math.sin(w))}`, f = m.f || "oransje";
    if (tekst === "90") { s += `<path d="M${pt(v1, 13)}L${n1(o[0] + 13 * Math.cos(v1) + 13 * Math.cos(v2))} ${n1(o[1] + 13 * Math.sin(v1) + 13 * Math.sin(v2))}L${pt(v2, 13)}" fill="none" stroke="${FARGE[f]}" stroke-width="2.2"/>`; return; }
    const r = m.R || 25, w = v1 + dv / 2, rt = m.rt || Math.max(r + 15, Math.min(80, (String(tekst).length * 4.2 + 4) / Math.max(.12, Math.sin(Math.abs(dv) / 2))));
    s += `<path d="M${pt(v1, r)}A${r} ${r} 0 0 ${dv > 0 ? 1 : 0} ${pt(v2, r)}" fill="none" stroke="${FARGE[f]}" stroke-width="2.4"/>`; if (tekst) t += tx(o[0] + rt * Math.cos(w), o[1] + rt * Math.sin(w) + 5, tekst, { s: 15, f });
  });
  l.forEach(([h, tekst, m = {}]) => {
    const [a, c] = biter(h).map(q), len = Math.hypot(c[0] - a[0], c[1] - a[1]) || 1; let nx = (c[1] - a[1]) / len, ny = -(c[0] - a[0]) / len; const mx = a[0] + (c[0] - a[0]) * (m.midt ?? .5), my = a[1] + (c[1] - a[1]) * (m.midt ?? .5);
    if ((mx + nx - cx) ** 2 + (my + ny - cy) ** 2 < (mx - cx) ** 2 + (my - cy) ** 2) { nx = -nx; ny = -ny; } if (m.ved === -1) { nx = -nx; ny = -ny; }
    s += F.linje(a[0], a[1], c[0], c[1], { b: m.b || 2.8, f: m.f || "ink", stiplet: m.stiplet, pil: m.pil }); if (tekst) t += tx(mx + nx * 9 + (m.dx || 0), my + ny * 9 + 5.5 + ny * 5 + (m.dy || 0), tekst, { s: 16, f: m.tf || (m.f && m.f !== "graa" ? m.f : "rod"), a: nx > .35 ? "start" : nx < -.35 ? "end" : "middle" });
  });
  prikk.forEach(c => { const [x, y] = q(c); s += C(x, y, 4.5, "ink"); });
  Q.forEach(([c]) => { const m = n[c]; if (m === "" || (m === undefined && c.length > 1)) return; const [navn, dx, dy] = Array.isArray(m) ? m : [m || c], [x, y] = q(c), d = Math.hypot(x - cx, y - cy) || 1; t += tx(x + (dx ?? (x - cx) / d * 15), y + 6 + (dy ?? (y - cy) / d * 15), navn, { s: 17 }); });
  return F.svg(b, H, s + t + (ekstra ? ekstra(X, Y) : ""), { alt, maks: maks || b * 1.2 });
};
/* ---------- Tall ---------- */
// Tallinje med hopp og prikker. hopp: [[fra, til, tekst, farge]], merk: [[tall, farge, tekst]]
const linje = (fra, til, { hopp = [], merk = [], steg = 1, vis = steg, b = 440, alt = "Tallinje" } = {}) => {
  const X = v => 26 + (v - fra) / (til - fra) * (b - 58), h = hopp.map(q => Math.min(54, 18 + Math.abs(X(q[1]) - X(q[0])) * .3)), y = hopp.length ? Math.max(...h) + 30 : merk.some(m => m[2]) ? 38 : 20; let s = L(6, y, b - 5, y, { pil: true });
  for (let i = 0; i <= Math.round((til - fra) / steg); i++) { const v = Math.round((fra + i * steg) * 1e6) / 1e6, st = Math.abs(v / vis - Math.round(v / vis)) < 1e-6; s += L(X(v), y - (st ? 7 : 4), X(v), y + (st ? 7 : 4)); if (st) s += F.tx(X(v), y + 26, tall(v), { s: 15 }); }
  hopp.forEach(([p, q, t, f = "rod"], i) => { s += F.bue(X(p), y - 6, X(q), y - 6, h[i], { f, b: 2.6 }) + (t ? tx((X(p) + X(q)) / 2, y - 12 - h[i] * .5, t, { s: 15.5, f }) : ""); });
  merk.forEach(([v, f = "rod", t]) => { s += C(X(v), y, 6, f) + (t ? tx(X(v), y - 14, t, { s: 15.5, f }) : ""); });
  return svg(b, y + 34, s, alt, 520);
};
// Løsningsmengder på tallinja: iv: [[fra, til, fraMed, tilMed]], fra eller til null = uendelig
const intervall = (fra, til, iv, { steg = 1, vis = steg, b = 420 } = {}) => {
  const X = v => 20 + (v - fra) / (til - fra) * (b - 46), y = 22; let s = L(8, y, b - 6, y, { pil: true });
  for (let v = fra; v <= til + 1e-9; v += steg) { s += L(X(v), y - 5, X(v), y + 5); if (Math.abs(v / vis - Math.round(v / vis)) < 1e-6) s += F.tx(X(v), y + 25, tall(v), { s: 15 }); }
  iv.forEach(([a, c, ma, mc], i) => { const f = ["bla", "oransje", "gronn"][i % 3], p = a === null ? 8 : X(a), q = c === null ? b - 16 : X(c); s += L(p, y, q, y, { f, b: 6 }); if (a !== null) s += C(p, y, 7, ma ? f : "var(--kort)", { k: f, w: 3 }); if (c !== null) s += C(q, y, 7, mc ? f : "var(--kort)", { k: f, w: 3 }); });
  return svg(b, 54, s, "Tallinje med en markert del", 480);
};
// Rektangel delt i felter med riktige forhold: bredder, høyder og teksten i hvert felt (rad for rad)
const felt = (bb, hh, tekst, { navnB = [], navnH = [], farger = [], k = 40, stiplet = [], ekstra, alt = "Rektangel delt i felter", ky = k, maks } = {}) => {
  const W = bb.reduce((a, c) => a + c, 0) * k, HH = hh.reduce((a, c) => a + c, 0) * ky, v = navnH.some(Boolean) ? 14 + Math.max(...navnH.map(t => String(t || "").length)) * 9.5 : 8, o = navnB.some(Boolean) ? 30 : 6; let s = "", y = o;
  hh.forEach((h, j) => { let x = v; if (navnH[j]) s += F.tx(v - 9, y + h * ky / 2 + 6, navnH[j], { s: 17, f: "gronn", a: "end" }); bb.forEach((w, i) => { const m = j * bb.length + i, st = stiplet.includes(m); if (!j && navnB[i]) s += F.tx(x + w * k / 2, 20, navnB[i], { s: 17, f: "rod" }); s += `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(w * k)}" height="${n1(h * ky)}" fill="${st ? "none" : FARGE[farger[m] || ["bla", "gul", "gul", "turkis"][m % 4]]}" fill-opacity=".3" stroke="${K}" stroke-width="2.2" ${st ? `stroke-dasharray="6 5"` : ""}/>`; if (tekst[m]) s += F.tx(x + w * k / 2, y + h * ky / 2 + 6, tekst[m], { s: Math.min(18, w * k / (String(tekst[m]).length * .56)) }); x += w * k; }); y += h * ky; });
  return F.svg(W + v + 8, HH + o + 6, s + (ekstra ? ekstra(v, o, k) : ""), { alt, maks: maks || Math.min(440, (W + v) * 1.25) });
};
// Stenger med biter: [{ navn, d: [[bredde, tekst, farge]], etter }], og felles bredde i samme mål
const stang = (rader, { b = 460, h = 34, luft = 12, v = 0, hele = 0, alt = "Stenger delt i biter", klamme } = {}) => { const ve = v || (rader.some(r => r.navn) ? 14 + Math.max(...rader.map(r => String(r.navn || "").length)) * 8.4 : 6), M = hele || Math.max(...rader.map(r => r.d.reduce((s, q) => s + q[0], 0))), k = (b - ve - 8) / M, y0 = klamme ? 34 : 6; let s = "";
  if (klamme) { const [p, q, t, f = "rod"] = klamme, a = ve + p * k, c = ve + q * k; s += P(`M${n1(a)} 30v-7H${n1(c)}v7`, "none", { k: f }) + tx((a + c) / 2, 16, t, { s: 15.5, f }); }
  rader.forEach((r, j) => { const y = y0 + j * (h + luft); let x = ve; if (r.navn) s += F.tx(ve - 9, y + h / 2 + 5.5, r.navn, { s: 15, a: "end" }); r.d.forEach(([w, t, f]) => { s += R(x, y, w * k, h, f || "none", { o: .34 }); if (t !== undefined && t !== "") s += F.tx(x + w * k / 2, y + h / 2 + 5.5, t, { s: Math.min(16, w * k / (String(t).length * .56)) }); x += w * k; }); });
  return svg(b, y0 + rader.length * (h + luft) - luft + 6, s, alt, 520); };
// Faktortre: tre([60, 2, [30, 2, [15, 3, 5]]]). Primtallene får ring
const tre = (t, { w = 46, h = 50, skjul = [] } = {}) => { let x = 0, s = "", dyp = 0; const gaa = (n, d) => { dyp = Math.max(dyp, d); if (!Array.isArray(n)) { const q = 24 + x++ * w; return { x: q, y: 24 + d * h, t: n, blad: 1 }; } const barn = n.slice(1).map(m => gaa(m, d + 1)), q = barn.reduce((a, c) => a + c.x, 0) / barn.length, y = 24 + d * h; barn.forEach(c => { s += L(q, y + 11, c.x, c.y - (c.blad ? 16 : 13)); }); return tegn({ x: q, y, t: n[0] }, barn); }, tegn = (n, barn) => { barn.filter(c => c.blad).forEach(c => { s += C(c.x, c.y, 16, "gronn", { o: .22 }) + F.tx(c.x, c.y + 6, c.t, { s: 17, f: "gronn" }); }); s += F.tx(n.x, n.y + 6, n.t, { s: 18 }); return n; }; gaa(t, 0); return svg(x * w + 2, dyp * h + 46, s, "Faktortre for " + t[0], (x * w + 2) * 1.15); };
// Funksjonsmaskin: tall inn, regel, tall ut
const maskin = (inn, regel, ut, { b = 400 } = {}) => svg(b, 74, F.tx(38, 44, inn, { s: 20, f: "rod" }) + L(68, 38, 104, 38, { pil: true, b: 2.4 }) + R(108, 12, b - 216, 52, "bla", { r: 3 }) + F.tx(b / 2, 44, regel, { s: 18 }) + L(b - 106, 38, b - 72, 38, { pil: true, b: 2.4 }) + F.tx(b - 36, 44, ut, { s: 20, f: "gronn" }), "Tall inn, regel, tall ut", 460);
/* ---------- Kartet ---------- */
// Kartet over Tangnes og Gråskallen i riktige forhold. k: punkter per nautisk mil. vis: "rett" (24), "logg" (25), "gap" (7), "pos" (merker på loggen), "vinkel", "strom". Nord er opp
const NM = (r, d) => [d * Math.sin(r * Math.PI / 180), d * Math.cos(r * Math.PI / 180)];
const kart = ({ vis = ["rett", "logg", "gap"], k = 13, tekst = {}, ekstra, alt = "Kart med Tangnes øverst til høyre og Gråskallen fyr nede til venstre", maks = 470 } = {}) => {
  const b = 30.4 * k, h = 24.5 * k, X = x => n1(b - 4.6 * k + x * k), Y = y => n1(2.6 * k - y * k), q = p => [X(p[0]), Y(p[1])], T0 = [0, 0], Fy = NM(230, 24), Lo = NM(214, 25), ln = (p, c, o) => L(...q(p), ...q(c), o), midt = (p, c, m = .5) => [p[0] + (c[0] - p[0]) * m, p[1] + (c[1] - p[1]) * m];
  const kyst = [[-2.2, 2.5], [-1.9, 1.9], [-1.1, 1.5], [-.9, .7], [-.2, .35], [.25, -.1], [.7, -.9], [1.5, -1.3], [1.9, -2.5], [2.9, -3.3], [3.3, -4.6], [4.5, -5.6]]; let s = `<path d="M${kyst.map(p => q(p).join(" ")).join("L")}V${Y(2.5)}z" fill="${FARGE.gul}" fill-opacity=".28" stroke="${K}" stroke-width="2" stroke-linejoin="round"/>` + tx(X(2.6), Y(.3), "LAND", { s: 14, f: "graa" });
  if (vis.includes("gap")) s += ln(Lo, Fy, { f: "rod", b: 2.6, stiplet: true }) + tx(...q(midt(Lo, Fy)).map((v, i) => v + (i ? 18 : -12)), tekst.gap ?? "7 nm", { f: "rod", a: "end" });
  if (vis.includes("rett")) s += ln(T0, Fy, { f: "bla", b: 2.6, stiplet: true }) + tx(...q(midt(T0, Fy, .56)).map((v, i) => v + (i ? -12 : -8)), tekst.rett ?? "24 nm", { f: "bla", a: "end" });
  if (vis.includes("logg")) s += ln(T0, Lo, { f: "ink", b: 3 }) + tx(...q(midt(T0, Lo, .56)).map((v, i) => v + (i ? 14 : 10)), tekst.logg ?? "25 nm", { a: "start" }) + C(...q(Lo), 4.5, "ink");
  if (vis.includes("pos")) [11.25, 17.5].forEach((d, i) => { s += C(...q(NM(214, d)), 4.5, "oransje") + tx(...q(NM(214, d)).map((v, j) => v + (j ? 6 : 10)), ["11.15", "12.30"][i], { s: 15, f: "oransje", a: "start" }); });
  s += C(...q(T0), 5, "ink") + tx(X(-.6), Y(-.2), "Tangnes", { s: 16, a: "end" }) + `<path d="M${X(Fy[0])} ${Y(Fy[1]) - 9}l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z" fill="${FARGE.gul}" stroke="${K}" stroke-width="1.6"/>` + tx(X(Fy[0]) - 13, Y(Fy[1]) + 6, "Gråskallen", { s: 16, a: "end" });
  s += L(24, 66, 24, 24, { pil: true, b: 2.2 }) + tx(24, 84, "N", { s: 16 });
  return svg(b, h, s + (ekstra ? ekstra(X, Y, q) : ""), alt, maks);
};
// Kurser fra nord med sola: pil i retning r
const kompass = (piler, { s = 250 } = {}) => { const c = s / 2, R0 = c - 38, pt = (r, d) => [n1(c + d * Math.sin(r * Math.PI / 180)), n1(c - d * Math.cos(r * Math.PI / 180))]; let u = C(c, c, R0, "none", { w: 2 }); for (let r = 0; r < 360; r += 10) u += L(...pt(r, R0), ...pt(r, R0 - (r % 90 ? 5 : 10)), { b: 1.4 }); [["0", 0], ["90", 90], ["180", 180], ["270", 270]].forEach(([t, r]) => { const [x, y] = pt(r, R0 + (r % 180 ? 21 : 14)); u += tx(x, y + 5, t + "°", { s: 14.5 }); }); piler.forEach(([r, t, f = "rod", m = .62]) => { const [x, y] = pt(r, R0 - 10), [x2, y2] = pt(r + 17, R0 * m); u += L(c, c, x, y, { pil: true, f, b: 3 }) + tx(x2, y2 + 5, t, { s: 15.5, f }); }); return svg(s, s, u + C(c, c, 4, "ink"), "Kompassrose med kurser", s * 1.25); };
/* ---------- Romfigurer i riktige forhold ---------- hver er [bredde, høyde, tegning], og rom() setter dem ved siden av hverandre. k: punkter per lengdeenhet */
const stiplet = (d, f = K) => `<path d="${d}" fill="none" stroke="${fv(f)}" stroke-width="1.8" stroke-dasharray="6 5" stroke-linecap="round"/>`;
const ROM = {
  kasse: (l, b, h, { k = 20, t = [], f = "bla", v = 0 } = {}) => { const w = l * k, H = h * k, dx = b * k * .42, dy = b * k * .3, x = v || (t[2] ? String(t[2]).length * 8.6 + 12 : 4), y = dy + 4; return [x + w + dx + (t[1] ? String(t[1]).length * 8.6 : 4), y + H + (t[0] ? 26 : 4), P(`M${x} ${y}h${w}v${H}h${-w}z`, f, { o: .26 }) + P(`M${x} ${y}l${n1(dx)} ${n1(-dy)}h${w}l${n1(-dx)} ${n1(dy)}z`, f, { o: .42 }) + P(`M${x + w} ${y}l${n1(dx)} ${n1(-dy)}v${H}l${n1(-dx)} ${n1(dy)}z`, f, { o: .14 }) + stiplet(`M${n1(x + dx)} ${n1(y - dy)}v${H}h${w}M${n1(x + dx)} ${n1(y - dy + H)}L${x} ${y + H}`) + (t[0] ? tx(x + w / 2, y + H + 20, t[0], { f: "rod" }) : "") + (t[1] ? tx(x + w + dx / 2 + 6, y + H - dy / 2 + 12, t[1], { f: "bla", a: "start" }) : "") + (t[2] ? tx(x - 8, y + H / 2 + 6, t[2], { f: "gronn", a: "end" }) : "")]; },
  sylinder: (r, h, { k = 20, t = [], f = "turkis" } = {}) => { const a = r * k, c = a * .3, H = h * k, x = 4 + a, y = c + (t[0] ? 22 : 4); return [2 * a + 8 + (t[1] ? String(t[1]).length * 8.6 + 8 : 0), y + H + c + 4, P(`M${n1(x - a)} ${n1(y)}v${H}a${a} ${c} 0 0 0 ${2 * a} 0v${-H}`, f, { o: .26 }) + `<ellipse cx="${x}" cy="${n1(y)}" rx="${a}" ry="${c}" fill="${fv(f)}" fill-opacity=".42" stroke="${K}" stroke-width="2"/>` + stiplet(`M${n1(x - a)} ${n1(y + H)}a${a} ${c} 0 0 1 ${2 * a} 0`) + (t[0] ? L(x, y, x + a, y, { f: "rod", b: 2.4 }) + tx(x + a / 2, y - c - 5, t[0], { f: "rod" }) : "") + (t[1] ? tx(x + a + 9, y + H / 2 + 6, t[1], { f: "gronn", a: "start" }) : "")]; },
  kjegle: (r, h, { k = 20, t = [], f = "oransje" } = {}) => { const a = r * k, c = a * .3, H = h * k, x = 4 + a, y = 6; return [2 * a + 8 + (t[2] ? 14 : 0), y + H + c + (t[0] ? 24 : 4), P(`M${x} ${y}L${n1(x - a)} ${y + H}a${a} ${c} 0 0 0 ${2 * a} 0z`, f, { o: .28 }) + stiplet(`M${n1(x - a)} ${y + H}a${a} ${c} 0 0 1 ${2 * a} 0`) + (t[1] ? stiplet(`M${x} ${y}V${y + H}`, "gronn") + tx(x - 6, y + H * .72, t[1], { f: "gronn", a: "end" }) : "") + (t[0] ? L(x, y + H, x + a, y + H, { f: "rod", b: 2.4 }) + tx(x + a / 2, y + H + c + 16, t[0], { f: "rod" }) : "") + (t[2] ? tx(x + a / 2 + 9, y + H / 2, t[2], { f: "bla", a: "start" }) : "")]; },
  kule: (r, { k = 20, t = [], f = "lilla" } = {}) => { const a = r * k, x = a + 4, y = a + 4; return [2 * a + 8, 2 * a + 8, C(x, y, a, f, { o: .26 }) + P(`M${x - a} ${y}a${a} ${a * .3} 0 0 0 ${2 * a} 0`, "none", { w: 1.8 }) + stiplet(`M${x - a} ${y}a${a} ${a * .3} 0 0 1 ${2 * a} 0`) + (t[0] ? L(x, y, x + a, y, { f: "rod", b: 2.4 }) + tx(x + a / 2, y - 7, t[0], { f: "rod" }) : "")]; },
  halvkule: (r, { k = 20, t = [], f = "lilla" } = {}) => { const a = r * k, x = a + 4, y = a * .3 + (t[0] ? 22 : 4); return [2 * a + 8, y + a + 4, P(`M${x - a} ${n1(y)}a${a} ${a} 0 0 0 ${2 * a} 0`, f, { o: .26 }) + `<ellipse cx="${x}" cy="${n1(y)}" rx="${a}" ry="${a * .3}" fill="${fv(f)}" fill-opacity=".4" stroke="${K}" stroke-width="2"/>` + (t[0] ? L(x, y, x + a, y, { f: "rod", b: 2.4 }) + tx(x + a / 2, y - a * .3 - 5, t[0], { f: "rod" }) : "")]; },
  pyramide: (g, h, { k = 20, t = [], f = "gul" } = {}) => { const w = g * k, H = h * k, dx = w * .42, dy = w * .3, x = 4, y = 6, bx = x + (w + dx) / 2, by = y + H, A = [x, by + dy / 2], B = [x + w, by + dy / 2], CC = [x + w + dx, by - dy / 2], DD = [x + dx, by - dy / 2], m = p => p.map(n1).join(" "); return [w + dx + 8, H + dy / 2 + y + (t[0] ? 24 : 4), P(`M${m([bx, y])}L${m(A)}L${m(B)}z`, f, { o: .34 }) + P(`M${m([bx, y])}L${m(B)}L${m(CC)}z`, f, { o: .18 }) + stiplet(`M${m(A)}L${m(DD)}L${m(CC)}M${m(DD)}L${m([bx, y])}`) + (t[1] ? stiplet(`M${m([bx, y])}V${n1(by)}`, "gronn") + tx(bx - 6, y + H * .72, t[1], { f: "gronn", a: "end" }) : "") + (t[2] ? L(bx, y, (A[0] + B[0]) / 2, A[1], { f: "bla", b: 2.4 }) + tx((bx + (A[0] + B[0]) / 2) / 2 - 10, y + H * .5, t[2], { f: "bla", a: "end" }) : "") + (t[0] ? tx(x + w / 2, by + dy / 2 + 20, t[0], { f: "rod" }) : "")]; },
  // Liggende prisme med trekant foran: grunnlinje g, høyde h, lengde l. t: [g, h, l]
  telt: (g, h, l, { k = 20, t = [], f = "gronn", ned = false } = {}) => { const w = g * k, H = h * k, dx = l * k * .5, dy = l * k * .28, x = 4, y = dy + 4 + (ned && t[0] ? 20 : 0), a = ned ? [x + w / 2, y + H] : [x + w / 2, y], b1 = ned ? [x, y] : [x, y + H], b2 = ned ? [x + w, y] : [x + w, y + H], fl = p => [p[0] + dx, p[1] - dy], m = p => p.map(n1).join(" "); return [x + w + dx + 8 + (t[2] ? 10 : 0), y + H + (t[0] && !ned ? 26 : 6), (ned ? P(`M${m(b1)}L${m(b2)}L${m(fl(b2))}L${m(fl(b1))}z`, f, { o: .3 }) + P(`M${m(b2)}L${m(a)}L${m(fl(a))}L${m(fl(b2))}z`, f, { o: .16 }) : P(`M${m(a)}L${m(b2)}L${m(fl(b2))}L${m(fl(a))}z`, f, { o: .18 }) + stiplet(`M${m(b1)}L${m(fl(b1))}L${m(fl(b2))}M${m(fl(b1))}L${m(fl(a))}`)) + P(`M${m(a)}L${m(b1)}L${m(b2)}z`, f, { o: .4 }) + (t[1] ? stiplet(`M${m([x + w / 2, y])}V${n1(y + H)}`, "gronn") + tx(x + w / 2 + 5, y + H * (ned ? .45 : .7), t[1], { f: "gronn", a: "start", s: 15.5 }) : "") + (t[0] ? tx(x + w / 2, ned ? y - 8 : y + H + 20, t[0], { f: "rod" }) : "") + (t[2] ? tx(x + w + dx / 2 + 8, (ned ? y : y + H) - dy / 2 + (ned ? -8 : 16), t[2], { f: "bla", a: ned ? "middle" : "start" }) : "")]; }
};
const rom = (l, { luft = 34, navn = [], alt = "Romfigur", maks } = {}) => { const H = Math.max(...l.map(x => x[1])), B = l.map((x, i) => Math.max(x[0], String(navn[i] || "").length * 8.4)); let x = 6, u = ""; l.forEach(([b, h, t], i) => { u += `<g transform="translate(${n1(x + (B[i] - b) / 2)} ${n1(H - h + 4)})">${t}</g>` + (navn[i] ? F.tx(x + B[i] / 2, H + 28, navn[i], { s: 16 }) : ""); x += B[i] + luft; }); return svg(x - luft + 6, H + (navn.length ? 38 : 10), u, alt, maks || Math.min(560, (x - luft + 6) * 1.2)); };
/* ---------- Statistikk og sannsynlighet ---------- */
// Boksplott: rader [navn, [min, Q1, median, Q3, maks], farge]. merk: skriv de fem tallene over den første
const boks = (rader, fra, til, steg, { merk = false, enhet = "", b = 440, alt } = {}) => { const v = rader.some(r => r[0]) ? 14 + Math.max(...rader.map(r => String(r[0]).length)) * 8.6 : 18, X = x => v + (x - fra) / (til - fra) * (b - v - 22), y0 = merk ? 34 : 10, H = 52, yb = y0 + rader.length * H + 4; let s = "";
  for (let x = fra; x <= til + 1e-9; x += steg) s += L(X(x), y0 - 4, X(x), yb, { b: 1, f: "graa" }) + F.tx(X(x), yb + 20, tall(Math.round(x * 100) / 100), { s: 15 });
  rader.forEach(([n, [a, q1, m, q3, z], f = ["bla", "oransje", "gronn", "lilla"][rader.findIndex(r => r[0] === n) % 4]], i) => { const y = y0 + i * H + 24; if (n) s += F.tx(v - 9, y + 5, n, { s: 15.5, a: "end" }); s += L(X(a), y, X(q1), y) + L(X(q3), y, X(z), y) + L(X(a), y - 9, X(a), y + 9) + L(X(z), y - 9, X(z), y + 9) + `<rect x="${n1(X(q1))}" y="${y - 16}" width="${n1(X(q3) - X(q1))}" height="32" fill="var(--kort)" stroke="none"/>` + R(X(q1), y - 16, X(q3) - X(q1), 32, f, { o: .38 }) + L(X(m), y - 16, X(m), y + 16, { b: 4 }); if (merk && !i) [a, q1, m, q3, z].forEach((t, j) => { s += tx(X(t), y - 24, tall(t), { s: 15.5, f: j === 2 ? "rod" : "ink" }); }); });
  return svg(b, yb + (enhet ? 44 : 28), s + (enhet ? F.tx((v + b) / 2, yb + 39, enhet, { s: 14.5, v: 600 }) : ""), alt || "Boksplott: " + rader.map(r => `${r[0] ? r[0] + " " : ""}${r[1].map(t => tall(t)).join(", ")}`).join("; "), 540); };
// Prikkdiagram: én prikk per verdi
const prikker = (l, fra, til, steg, { b = 440, merk = [], enhet = "", f = "bla" } = {}) => { const X = v => 22 + (v - fra) / (til - fra) * (b - 44), n = {}, h = Math.max(...l.map(v => { n[v] = (n[v] || 0) + 1; return n[v]; })), y = h * 14 + (merk.length ? 38 : 12); let s = L(8, y, b - 8, y); for (let v = fra; v <= til + 1e-9; v += steg) s += L(X(v), y, X(v), y + 6) + F.tx(X(v), y + 24, tall(v), { s: 15 }); const m = {}; l.forEach(v => { m[v] = (m[v] || 0) + 1; s += C(X(v), y - 8 - (m[v] - 1) * 14, 6, f, { o: .7, w: 1.4 }); }); merk.forEach(([v, t, fa = "rod", dx = 0]) => { s += L(X(v), y, X(v), 24, { f: fa, b: 2.2, stiplet: true }) + tx(X(v) + dx, 17, t, { s: 15, f: fa }); }); return svg(b, y + (enhet ? 46 : 32), s + (enhet ? F.tx(b / 2, y + 42, enhet, { s: 14.5, v: 600 }) : ""), "Prikkdiagram over " + l.length + " verdier", 540); };
// Valgtre: [[navn, sannsynlighet, [barn…], farge]]. slutt: tekst bak hver ende
const tregren = (gren, { b = 430, slutt = [], h = 40, kol } = {}) => { const blad = g => g[2] ? g[2].reduce((s, x) => s + blad(x), 0) : 1, dyp = g => 1 + (g[2] ? Math.max(...g[2].map(dyp)) : 0), n = gren.reduce((s, g) => s + blad(g), 0), D0 = Math.max(...gren.map(dyp)), H = n * h + 12, sl = slutt.length ? Math.max(...slutt.map(t => String(t).length)) * 8.2 + 26 : 0, dx = kol || (b - 34 - sl) / D0; let u = "", e = 0;
  const gaa = (l, x, y, topp, kx) => { let yy = topp; l.forEach(([navn, p, barn, f]) => { const hh = l === undefined ? 0 : blad([navn, p, barn]) * h, my = yy + hh / 2, nx = kx + dx, w = String(navn).length * 8.6; u += L(x, y, nx - w / 2 - 7, my, { b: 2.2 }) + (p === "" || p === undefined ? "" : tx((x + nx - w / 2 - 7) / 2, (y + my) / 2 + (my <= y ? -5 : 5) + (my <= y ? 0 : 9), p, { s: 15, f: "rod" })) + F.tx(nx, my + 6, navn, { s: 16.5, f: f || "ink" }); if (barn) gaa(barn, nx + w / 2 + 6, my, yy, nx + 4); else if (slutt.length) u += F.tx(nx + w / 2 + 16, my + 6, slutt[e++], { s: 15.5, f: "bla", a: "start", v: 600 }); yy += hh; }); };
  gaa(gren, 12, H / 2, 6, 14); return svg(b, H, C(10, H / 2, 4.5, "ink") + u, "Valgtre", Math.min(540, b * 1.2)); };
// Venndiagram med tall og navn
const venn = (a, begge, c, u, na, nb) => svg(360, 196, R(4, 4, 352, 188, "none", { w: 2 }) + C(140, 104, 72, "bla", { o: .24 }) + C(220, 104, 72, "oransje", { o: .24 }) + F.tx(84, 26, na, { s: 16, f: "bla" }) + F.tx(276, 26, nb, { s: 16, f: "oransje" }) + F.tx(104, 111, a, { s: 20 }) + F.tx(180, 111, begge, { s: 20 }) + F.tx(256, 111, c, { s: 20 }) + F.tx(334, 180, u, { s: 18, a: "end" }), `Venndiagram: bare ${na} ${a}, begge ${begge}, bare ${nb} ${c}, ingen ${u}`, 420);
// Søyler med valgfri start på aksen: [[navn, verdi, tekst?, farge?]]
const akse = (l, fra, til, steg, { b = 240, h = 210, enhet = "" } = {}) => { const v = Math.max(...[fra, til].map(x => tall(x).length)) * 8.4 + 12, Y = x => h - 32 - (x - fra) / (til - fra) * (h - 48), w = (b - v - 8) / l.length; let s = ""; for (let x = fra; x <= til + 1e-9; x += steg) s += L(v, Y(x), b - 4, Y(x), { b: 1, f: "graa" }) + F.tx(v - 6, Y(x) + 5, tall(Math.round(x * 100) / 100), { s: 14.5, a: "end" }); l.forEach(([n, x, t, f = "bla"], i) => { const q = v + i * w + w * .16; s += R(q, Y(x), w * .68, Y(fra) - Y(x), f, { o: .55 }) + (t ? tx(q + w * .34, Y(x) - 6, t, { s: 15 }) : "") + F.tx(q + w * .34, h - 12, n, { s: 14.5, v: 600 }); }); return svg(b, h, s + L(v, Y(fra), b - 4, Y(fra)), `Søylediagram der aksen starter på ${tall(fra)}: ` + l.map(x => x[0] + " " + tall(x[1])).join(", ") + (enhet ? " " + enhet : ""), b * 1.15); };
// Linjediagram: serier [[navn, [[x, y]…], farge]]
const kurve = (serier, { x, y, steg, stegY, b = 440, h = 230, visX = t => String(t), prikk = true, navnVed = "slutt", enhet = "" } = {}) => { const v = Math.max(...y.map(t => tall(t).length)) * 8.4 + 14, o = enhet ? 26 : 10, X = t => v + (t - x[0]) / (x[1] - x[0]) * (b - v - (navnVed === "slutt" && serier.some(q => q[0]) ? 14 + Math.max(...serier.map(q => String(q[0] || "").length)) * 8.6 : 16)), Y = t => h - 30 - (t - y[0]) / (y[1] - y[0]) * (h - 30 - o); let s = ""; for (let t = y[0]; t <= y[1] + 1e-9; t += stegY) s += L(v, Y(t), X(x[1]), Y(t), { b: 1, f: "graa" }) + F.tx(v - 6, Y(t) + 5, tall(Math.round(t * 100) / 100), { s: 14.5, a: "end" }); for (let t = x[0]; t <= x[1] + 1e-9; t += steg) s += L(X(t), h - 30, X(t), h - 24, { b: 1.6 }) + F.tx(X(t), h - 9, visX(t), { s: 14.5 }); s += L(v, h - 30, X(x[1]), h - 30); serier.forEach(([n, p, f = "bla", st]) => { s += `<path d="M${p.map(q => n1(X(q[0])) + " " + n1(Y(q[1]))).join("L")}" fill="none" stroke="${FARGE[f]}" stroke-width="3" stroke-linejoin="round"${st ? ` stroke-dasharray="7 6"` : ""}/>` + (prikk ? p.map(q => C(X(q[0]), Y(q[1]), 4, f, { k: f })).join("") : "") + (n ? tx(X(p[p.length - 1][0]) + 9, Y(p[p.length - 1][1]) + 5, n, { s: 15, f, a: "start" }) : ""); }); if (enhet) s += F.tx(4, 14, enhet, { s: 14.5, a: "start", v: 600 }); return svg(b, h, s, "Linjediagram: " + serier.map(q => (q[0] || "") + " " + q[1].map(p => visX(p[0]) + ": " + tall(p[1])).join(", ")).join("; "), 540); };
/* ---------- Bilagene i mappa ---------- */
const bilag = (nr, tittel, tekst) => ({ les: `Bilag ${nr}: ${tittel}`, tekst });
// To skalaer på samme linje: over og under er lister [plass 0–1, tekst]
const dobbel = (over, under, { b = 420, navn = ["", ""], f = ["rod", "bla"] } = {}) => { const v = navn[0] ? 12 + Math.max(...navn.map(t => t.length)) * 8.4 : 16, X = p => v + 26 + p * (b - v - 62); let s = L(v, 44, b - 6, 44, { pil: true }); over.forEach(([p, t]) => { s += L(X(p), 36, X(p), 44, { f: f[0] }) + tx(X(p), 28, t, { s: 15.5, f: f[0] }); }); under.forEach(([p, t]) => { s += L(X(p), 44, X(p), 52, { f: f[1] }) + tx(X(p), 70, t, { s: 15.5, f: f[1] }); }); if (navn[0]) s += F.tx(v - 4, 28, navn[0], { s: 15, a: "end", v: 600 }) + F.tx(v - 4, 70, navn[1], { s: 15, a: "end", v: 600 }); return svg(b, 82, s, "Dobbel tallinje: " + over.map((o, i) => o[1] + (under[i] ? " og " + under[i][1] : "")).join("; "), 500); };
/* ---------- Kode, regneark og tabeller ---------- */
// Python med linjenummer. ut: det programmet skriver. Alle programmene i boka er kjørt
const kode = (l, { ut, feil } = {}) => {
  if (globalThis.KODELISTE) globalThis.KODELISTE.push([l, ut, feil]); const farg = t => escT(t).replace(/\*\*/g, "*<span></span>*").replace(/(#.*$)|(&quot;.*?&quot;)|\b(def|return|for|in|while|if|elif|else|import|from|and|or|not|True|False|break)\b/g, (m, k, s, o) => k ? `<span style="color:var(--svak);font-weight:500">${k}</span>` : s ? `<span style="color:var(--t-gronn,#167a3e)">${s}</span>` : `<b style="color:var(--fs,#4c3fc4)">${o}</b>`);
  return `<div class="fkode" style="background:color-mix(in srgb,var(--ink) 5%,var(--kort));color:var(--ink);border:1px solid var(--strek);border-radius:4px;font-size:.86em;font-weight:500;display:block;width:max-content;max-width:100%;margin-inline:auto"><div class="fk-inn">${l.map((t, i) => `<div><span style="display:inline-block;width:1.7em;margin-right:.9em;text-align:right;color:var(--svak);user-select:none;-webkit-user-select:none">${i + 1}</span>${farg(t) || " "}</div>`).join("")}</div>${ut ? `<div class="fk-ut" style="background:none;border-top:1px solid var(--strek)"><small style="color:var(--svak);font-family:var(--bhode)">Programmet skriver</small>${ut.map(t => `<div>${escT(t) || " "}</div>`).join("")}</div>` : ""}</div>`;
};
const ark = (rader, merk = []) => F.regneark(rader, { merk });
// Tabell inne i et eksempel eller en oppgave, i samme stil som tabellene ellers i boka
const tabell = r => `<table class="b-tab">${r.map((q, i) => `<tr>${q.map(c => i ? `<td>${T(String(c))}</td>` : `<th>${T(String(c))}</th>`).join("")}</tr>`).join("")}</table>`;
// Stolper ved siden av hverandre der høyden er tallet: [["Før", 400, "bla", "400 kr"], …]
const stolper = (l, { b = 360, h = 190, topp } = {}) => { const M = topp || Math.max(...l.map(x => x[1])), w = (b - 20) / l.length; return F.svg(b, h, l.map(([navn, v, f, t], i) => { const H = v / M * (h - 62), x = 10 + i * w + w * .18; return R(x, h - 30 - H, w * .64, H, f || "bla", { o: .5 }) + F.tx(x + w * .32, h - 37 - H, t, { s: 15.5 }) + F.tx(x + w * .32, h - 11, navn, { s: 14.5, v: 600 }); }).join("") + L(6, h - 30, b - 6, h - 30), { alt: "Stolpediagram", maks: b * 1.2 }); };
/* ---------- Oppgaver ---------- */
const O = (grad, sp, svar, mer = {}) => ({ grad, sp, svar, ...mer });
const abc = (inn, ...l) => inn + "\n\n" + l.map((x, i) => `${"abcdefgh"[i]}) ${x}`).join("\n\n"), svar = (...l) => l.map((x, i) => `**${"abcdefgh"[i]})** ${x}`).join("\n");
/* ---------- Forsiden ---------- */
// Mappa på et skrivebord: et sjøkart, et gammelt bilde av «Terna» og et stempel. Ingen kurs og ingen strøm er tegnet inn, for den gåten skal leseren løse selv
const forside = () => {
  const p = (d, f, s = "none", w = 2, m = "") => `<path d="${d}" fill="${f}" stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${m}/>`, r = (x, y, b, h, f, m = "") => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${f}" ${m}/>`, t = (x, y, s, o = "") => `<text x="${x}" y="${y}" font-family="var(--bhode)" font-weight="700" ${o}>${s}</text>`;
  let u = r(0, 0, 400, 400, "#5a3d2b"); for (let i = 0; i < 9; i++) u += r(0, i * 46 + 43, 400, 3, "#4a3123") + p(`M${(i * 97) % 260} ${i * 46 + 20}q60 ${i % 2 ? 7 : -7} 150 0`, "none", "#664733", 2);
  // Mappa
  u += `<g transform="rotate(-3 200 200)">` + r(36, 66, 340, 300, "#000", `fill-opacity=".28" rx="5"`) + p("M30 62V44q0-7 7-7h112q6 0 8 6l5 19z", "#cfa765") + r(30, 60, 340, 300, "#dcb878", `rx="5"`) + p("M30 74H370", "none", "#c49b58", 2) + r(48, 41, 88, 24, "#f7f1e1", `rx="2"`) + t(92, 60, "214", `font-size="20" fill="#33261c" text-anchor="middle" letter-spacing="2"`) + `</g>`;
  // Sjøkartet
  const rose = (x, y, q) => { let s = `<circle cx="${x}" cy="${y}" r="${q}" fill="none" stroke="#7a4b6d" stroke-width="1.6"/><circle cx="${x}" cy="${y}" r="${q - 9}" fill="none" stroke="#7a4b6d" stroke-width="1"/>`; for (let g = 0; g < 360; g += 10) { const a = g * Math.PI / 180, i = g % 30 ? q - 5 : q - 9; s += p(`M${n1(x + q * Math.sin(a))} ${n1(y - q * Math.cos(a))}L${n1(x + i * Math.sin(a))} ${n1(y - i * Math.cos(a))}`, "none", "#7a4b6d", 1.2); } for (let g = 0; g < 360; g += 90) { const a = g * Math.PI / 180, e = (v, l) => `${n1(x + l * Math.sin(a + v))} ${n1(y - l * Math.cos(a + v))}`; s += p(`M${e(0, q - 11)}L${e(.6, 9)}L${x} ${y}z`, "#7a4b6d") + p(`M${e(0, q - 11)}L${e(-.6, 9)}L${x} ${y}z`, "#f4eeda", "#7a4b6d", 1); } return s + t(x, y - q - 5, "N", `font-size="15" fill="#7a4b6d" text-anchor="middle"`); };
  let k = r(4, 6, 300, 250, "#000", `fill-opacity=".25"`) + r(0, 0, 300, 250, "#f4eeda") + r(9, 9, 282, 232, "#cfe4ec");
  k += `<g clip-path="url(#m9kart)">` + p("M96 0Q112 34 150 44T196 92T238 128T262 176T300 206V0z", "#e2f0f3") + p("M128 0Q140 24 170 30T214 74T256 108T282 156T300 170V0z", "#eef6f5");
  for (let i = 1; i < 6; i++) k += p(`M${i * 50} 0V250`, "none", "#9fbecb", .8) + p(`M0 ${i * 42}H300`, "none", "#9fbecb", .8);
  k += p("M166 0L172 12L186 14L190 27L204 30L210 44L224 48L228 64L243 72L247 90L262 98L268 116L282 124L286 142L300 150V0z", "#ecd49a", "#6d5836", 1.8) + p("M206 14Q222 22 234 40M236 12Q252 24 264 50M262 14Q274 26 284 48", "none", "#cbb074", 1.4);
  [[60, 40, 48], [112, 34, 31], [152, 150, 40], [160, 190, 55], [26, 70, 57], [76, 74, 62], [178, 118, 27], [262, 186, 9]].forEach(([x, y, n]) => { k += t(x, y, n, `font-size="10.5" fill="#6d8f9e" font-weight="500" text-anchor="middle"`); });
  k += rose(216, 172, 32) + `</g>` + r(9, 9, 282, 232, "none", `stroke="#6d5836" stroke-width="1.6"`);
  k += `<circle cx="198" cy="33" r="5" fill="#c1263b"/><g transform="translate(84 -34) scale(.8)">` + p("M52 170l5-13h12l5 13z", "#8b8578") + p("M57 157l2-24h8l2 24z", "#fff", "#8b2331", 1.4) + p("M58 149h10M59 141h8", "none", "#c1263b", 4) + r(58, 125, 10, 8, "#f2c14e", `stroke="#8b2331" stroke-width="1.2"`) + p("M56 125h14l-7-8z", "#8b2331") + p("M56 127L26 117V135zM70 127L100 117V135z", "#f2c14e", "none", 0, `fill-opacity=".75"`) + "</g>";
  u += `<defs><clipPath id="m9kart"><rect x="9" y="9" width="282" height="232"/></clipPath><clipPath id="m9foto"><rect x="9" y="9" width="142" height="118"/></clipPath></defs><g transform="translate(66 92) rotate(2)">` + k + `</g>`;
  // Bildet av båten
  let b = r(4, 5, 160, 152, "#000", `fill-opacity=".3"`) + r(0, 0, 160, 152, "#f5f3ee") + `<g clip-path="url(#m9foto)">` + r(9, 9, 142, 118, "#c9c8c4") + p("M9 40Q40 30 74 38T151 30V62H9z", "#d8d7d3") + p("M9 84L30 78L52 82L84 74L118 81L151 76V92H9z", "#a5a49f") + r(9, 88, 142, 40, "#7c7c79");
  b += `<g transform="rotate(7 82 96)">` + p("M84 20V98", "none", "#3c3b39", 2.4) + p("M87 22Q118 58 124 91L87 92z", "#f7f6f2", "#5a5956", 1.2) + p("M81 30Q66 64 48 93L81 92z", "#eceae5", "#5a5956", 1.2) + t(103, 78, "17", `font-size="15" fill="#3c3b39" text-anchor="middle"`) + p("M44 97H134L127 111Q124 114 118 114H62Q52 113 44 97z", "#efeeea", "#3c3b39", 1.6) + p("M46 101H132", "none", "#5a5956", 1.6) + `<circle cx="121" cy="86" r="4.6" fill="#4a4946"/>` + p("M114 98Q115 91 121 91T128 98z", "#5f5e5b") + `</g>`;
  b += p("M9 112Q28 104 46 112T84 112T122 112T160 112V130H9z", "#6b6b68") + p("M20 121q10-5 20 0M66 122q12-6 24 0M112 120q10-5 20 0", "none", "#a9a8a4", 1.6) + `</g>` + t(80, 144, "«Terna», 1959", `font-size="12.5" fill="#4d4a44" text-anchor="middle" font-weight="500"`);
  u += `<g transform="translate(20 214) rotate(-7)">` + b + p("M128 -13V24Q128 31 134 31T140 24V-7Q140 -17 131 -17T122 -7V18", "none", "#8d939b", 3.4) + `</g>`;
  // Stempelet
  u += `<g transform="translate(280 346) rotate(-7)" opacity=".88"><rect x="-92" y="-25" width="184" height="44" rx="5" fill="none" stroke="#b3202f" stroke-width="4.5"/>` + t(0, 8, "STRØKET", `font-size="32" fill="#b3202f" text-anchor="middle" letter-spacing="3"`) + `</g>`;
  return F.svg(400, 400, `<g clip-path="url(#m9alt)">${u}</g><defs><clipPath id="m9alt"><rect width="400" height="400"/></clipPath></defs>`, { alt: "En mappe merket 214 på et skrivebord, med et sjøkart, et gammelt bilde av seilbåten Terna og et rødt stempel der det står STRØKET" });
};
const hj = { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, NM, kart, kompass, stiplet, ROM, rom, boks, prikker, tregren, venn, akse, kurve, bilag, dobbel, maskin, kode, ark, tabell, stolper, O, abc, svar };
bok("matte-9", { navn: "Matte 9", under: "Mappe 214", fag: ["matte"], trinn: 9, sett: ["matte-9"], hj, forside,
  om: D`Sommeren 1959 kom en sekstenåring i mål etter ti timer alene i en seilbåt, og ble strøket av lista. Hun hadde ikke rundet fyret, sa juryen. De hadde et kart og en klokke som beviste det. Nå ligger papirene foran deg: tolv bilag i en mappe, og du skal finne ut hvem som regnet riktig.

  For å klare det trenger du det du lærer på 9. trinn: fart og andre sammensatte enheter, formlikhet, Pytagoras, volum, statistikk, sannsynlighet og simulering. Du finner ut hvorfor reglene er sanne, før de står i ramme, og du får en forsmak på algebraen, funksjonene og økonomien på 10. trinn.

  Hver del har gjennomregnede eksempler, oppgaver på fem nivåer og full fasit. Hvert kapittel slutter med «Test deg selv» og en linje i protokollen: Holder påstanden, eller holder den ikke?`,
  bruk: D`Boka har tolv kapitler, og hvert kapittel er delt i avsnitt som heter 1A, 1B og så videre. **Eksemplene** er regnet helt ut. Dekk gjerne til løsningen og prøv selv først. **Regelen** i ramme kommer etter begrunnelsen, for en regel du skjønner, er lettere å huske. Spørsmål med nummer midt i teksten er der for at du skal tenke før du leser videre.

  Oppgavene har fem nivåer, og du trenger ikke gjøre alle. Regn i egen bok, og skriv mellomregningen: Når svaret er galt, er det den du trenger. Svarene står i fasiten bakerst. Har oppgaven flere mulige svar, står det «for eksempel». I oppgaver med sirkler kan du bruke $\pi\approx 3,14$ eller knappen på kalkulatoren. Svarene kan da bli litt ulike i siste siffer.

  Gjennom hele boka går saken i mappe 214. **Tangnes, Gråskallen fyr, seilforeningen, båtene, avisa og alle folkene i saken er oppdiktet, og tallene fra dem er det også.** Saken er laget slik at den kan løses med det som står i boka, og løsningen kommer i det siste avsnittet. Tall fra Norge i dag har år og kilde. Står det ingen kilde, er tallene laget til oppgaven.

  Kapittel 10, 11 og 12 er en forsmak på 10. trinn. På skuff.no/skolen finner du flere oppgaver til hvert avsnitt og prøver på hver vanskelighetsgrad.`,
  ord: {
    "addisjon (likningssett)": "En måte å løse likningssett på. Likningene legges sammen slik at en av de ukjente forsvinner.",
    annuitetslån: "Et lån der du betaler like mye hver gang. Avdragene er små i starten og vokser.",
    avdrag: "Den delen av betalingen som gjør lånet mindre.",
    boksplott: "En figur som viser minste verdi, nedre kvartil, median, øvre kvartil og største verdi.",
    diagonal: "En strek mellom to hjørner som ikke ligger ved siden av hverandre.",
    "effektiv rente": "Den årlige prisen på et lån når gebyrene også er regnet med.",
    enhetspris: "Prisen per kilo, liter, meter eller stykk.",
    "faktorisere": "Å skrive et tall eller uttrykk som et gangestykke.",
    "forventet gevinst": "Det du i gjennomsnitt får igjen per spill når du spiller svært mange ganger.",
    formlike: "To figurer med samme form. Vinklene er like, og alle lengdene er ganget med samme tall.",
    frekvens: "Hvor mange ganger en verdi er med.",
    fortrengning: "Volumet av vannet en båt skyver unna. Det veier like mye som båten.",
    framskriving: "Å regne videre med en modell utenfor det som er målt.",
    grunnflate: "Flaten et romlegeme står på, eller de to like endeflatene i et prisme.",
    gjennomsnitt: "Summen av verdiene delt på hvor mange de er.",
    halvkule: "En kule som er delt i to like deler.",
    hypotenus: "Den lengste siden i en rettvinklet trekant. Den ligger rett overfor den rette vinkelen.",
    "innsetting (likningssett)": "En måte å løse likningssett på. Den ene ukjente byttes ut med et uttrykk fra den andre likningen.",
    interessekonflikt: "Når noen skal avgjøre en sak og samtidig har noe å tjene på svaret.",
    katet: "En av de to sidene som danner den rette vinkelen i en rettvinklet trekant.",
    kjegle: "Et romlegeme med en sirkel til grunnflate og én spiss.",
    knop: "En nautisk mil per time. Omtrent 1,85 km/t.",
    kombinatorikk: "Å telle hvor mange måter noe kan gjøres på.",
    kongruente: "To figurer med samme form og samme størrelse. De kan legges oppå hverandre.",
    konjugatsetningen: D`$(a+b)(a-b)=a^2-b^2$`,
    konstantledd: D`Tallet $b$ i $y=ax+b$. Det er verdien av $y$ når $x=0$.`,
    "korrigert tid": "Seilt tid som er regnet om, slik at båter av ulik størrelse kan sammenliknes.",
    krysstabell: "En tabell der de samme personene eller tingene er delt inn på to måter samtidig.",
    kvadratsetningene: D`$(a+b)^2=a^2+2ab+b^2$ og $(a-b)^2=a^2-2ab+b^2$`,
    kvartil: "Verdiene som deler et ordnet tallmateriale i fire like store deler. Medianen er den midterste av dem.",
    kvartilbredde: "Øvre kvartil minus nedre kvartil. Den midterste halvparten av verdiene ligger der.",
    likningssett: "To eller flere likninger som skal stemme samtidig.",
    logg: "Et apparat som måler hvor langt en båt har gått gjennom vannet. Også boka der målingene føres.",
    massetetthet: "Masse delt på volum, for eksempel i g/cm³.",
    median: "Tallet i midten når alle verdiene står i rekkefølge.",
    modell: "En forenklet beskrivelse av noe virkelig, for eksempel med en formel.",
    målestokk: D`Forholdet mellom lengden på tegningen og lengden i virkeligheten. $1:50\,000$ betyr at 1 cm er 500 m.`,
    "nautisk mil": "1852 meter. Forkortes nm.",
    "omvendt proporsjonale": D`Størrelser der produktet $x\cdot y$ alltid er det samme. Dobles den ene, halveres den andre.`,
    overflate: "Arealet av alle flatene på et romlegeme til sammen.",
    "parallelle linjer": "Linjer som aldri møtes, uansett hvor langt de forlenges.",
    parallellogram: "En firkant der de motstående sidene er parallelle.",
    prisindeks: "Et tall som viser hvor mye vanlige varer og tjenester koster, sammenliknet med et bestemt år.",
    prisme: "Et romlegeme med to like og parallelle endeflater og flate sider mellom dem.",
    produktregelen: "Skal du gjøre flere valg etter hverandre, ganger du antall muligheter i hvert valg.",
    proporsjonale: D`Størrelser der forholdet $\frac{y}{x}$ alltid er det samme.`,
    prosentpoeng: "Forskjellen mellom to prosenttall. Fra 20 % til 25 % er 5 prosentpoeng.",
    pyramide: "Et romlegeme med en mangekant til grunnflate og trekanter som møtes i en spiss.",
    "Pytagoras-setningen": D`I en rettvinklet trekant er $a^2+b^2=c^2$, der $c$ er hypotenusen.`,
    reallønn: "Hva lønna er verdt når prisøkningen er trukket fra.",
    "regulær mangekant": "En mangekant der alle sidene er like lange og alle vinklene like store.",
    "relativ frekvens": "Antall treff delt på antall forsøk.",
    rente: "Betaling for å låne penger. Oppgis som regel i prosent per år.",
    "renters rente": "Rente av renten du alt har fått eller skylder.",
    "sammensatt måleenhet": "En enhet laget av to andre, for eksempel km/t og kr/kg.",
    sentralmål: "Ett tall som sier hva som er vanlig: gjennomsnitt, median eller typetall.",
    serielån: "Et lån der avdraget er like stort hver gang. Du betaler mest i begynnelsen.",
    sidehøyde: "Høyden langs den skrå flaten på en pyramide eller kjegle.",
    simulering: "Å etterligne noe tilfeldig mange ganger, ofte med en datamaskin.",
    skrogfart: "Omtrent den høyeste farten en tung båt kan seile i. Den avhenger av lengden i vannlinja.",
    spredning: "Hvor langt fra hverandre verdiene ligger.",
    stigningstall: D`Tallet $a$ i $y=ax+b$. Det sier hvor mye $y$ endrer seg når $x$ øker med 1.`,
    "store talls lov": "Når antall forsøk øker, nærmer den relative frekvensen seg sannsynligheten.",
    styrbord: "Høyre side av en båt når du ser framover.",
    sylinder: "Et romlegeme med to like sirkler som ender.",
    terminbeløp: "Det du betaler på et lån hver gang: avdrag pluss renter.",
    typetall: "Verdien det er flest av.",
    uavhengige: "Hendelser der den ene ikke endrer sannsynligheten for den andre.",
    "uniform modell": "En modell der alle utfallene er like sannsynlige.",
    utfall: "Et mulig resultat av et forsøk.",
    utvalg: "De som blir spurt eller undersøkt i en undersøkelse.",
    valgtre: "En tegning av flere valg eller trekk etter hverandre, med sannsynligheten på hver gren.",
    vannlinje: "Der vannflaten møter skroget på en båt. Lengden av den kalles også vannlinja.",
    variasjonsbredde: "Største verdi minus minste verdi.",
    vekstfaktor: "Tallet du ganger med når noe øker eller synker med en prosent. 5 % økning gir 1,05.",
    venndiagram: "En tegning med sirkler som overlapper, brukt til å vise hvem som hører til én eller flere grupper."
  } }, () => [
{ navn: "Sammensatte måleenheter", laer: [
    "Lese og bruke enheter som er satt sammen av to: km/t, g/cm³, kr/kg og liter per mil",
    "Regne ut fart, strekning og tid, og finne riktig gjennomsnittsfart",
    "Bruke massetetthet til å finne ut hva noe veier, eller hva det er laget av",
    "Gjøre om sammensatte enheter, én del om gangen",
    "Sammenlikne priser, lønn og forbruk på like vilkår"],
  inn: [D`Mappa er brun, og på ryggen står det *214*. Den har ligget i arkivet til Tangnes Seilforening siden 1959. Foreningen fyller hundre år i 2027, og styret vil rydde opp i en gammel sak før festen. De har spurt om noen utenfra kan regne gjennom papirene. Det er tolv bilag. Dette er det første:`,
    { les: "Bilag 1: Juryens avgjørelse", av: "Tangnes, lørdag 20. juni 1959", tekst: D`Årets seilas gikk fra Tangnes rundt Gråskallen fyr og tilbake. Avstanden til fyret er 24 nautiske mil. «Terna», ført av frøken Astri Vollan (16), strykes av resultatlista.

      1. Starten gikk kl. 10.00. Etter fyrvokterens journal rundet et seil fyret kl. 14.00. Nummeret kunne ikke leses på grunn av skodde. Frøken Vollan hevder at det var henne. Det blir 24 nautiske mil på 4 timer. Så fort kan ikke «Terna» seile.
      2. Loggen hennes viser en kurs som fører båten nesten 7 nautiske mil fra fyret, på feil side.
      3. I loggen står det at hun startet kl. 09.00 og kom i mål kl. 19.00. Alle på brygga så at det var kl. 10.00 og kl. 20.00.

      Loggen kan ikke være sann. *Konrad Sand, regattasjef*` },
    D`I hvert kapittel møter du et nytt bilag og en påstand. Matematikken i kapitlet er verktøyet, og til slutt fører du påstanden inn i en protokoll: *holder*, *holder ikke* eller *vet ikke ennå*. Vi begynner der juryen begynte, med farten.`],
  del: [
/* ---------------------------------------------------------------- 1A */
  { navn: "Fart og massetetthet", ferd: ["m9-enheter"], antall: [1, 1, 1, 1, 0], inn: [
      D`En bil kjører i 60 km/t. Skråstreken leses «per» og betyr «delt på»: 60 kilometer *for hver* time. En slik enhet, som er satt sammen av to andre, kalles en **sammensatt måleenhet**. Den er nyttig fordi den viser regnestykket. Står det km/t, har noen delt kilometer på timer.`,
      { f: dobbel([[0, "0 km"], [.25, "60 km"], [.5, "120 km"], [.875, "210 km"]], [[0, "0 t"], [.25, "1 t"], [.5, "2 t"], [.875, "3,5 t"]], { navn: ["strekning", "tid"] }), t: "Farten er 60 km/t hele veien. Strekningen er alltid 60 ganger så stor som tiden." },
      D`Farten $v$ er altså strekningen $s$ delt på tiden $t$. Ganger vi med $t$ på begge sider, får vi strekningen alene, og deler vi så på $v$, får vi tiden. Det er én formel, ikke tre.`,
      { regel: D`$$v=\frac{s}{t}\quad\Rightarrow\quad s=v\cdot t\quad\Rightarrow\quad t=\frac{s}{v}$$

        Tiden må være i den enheten farten bruker. 1 t 15 min er 1,25 timer, ikke 1,15.`, navn: "Fart, strekning og tid" },
      D`Til sjøs måles avstander i **nautiske mil** (nm). Én nautisk mil er 1852 meter. Farten én nautisk mil per time har fått et eget navn: **knop**. 5 knop er altså 5 nm per time, og skråstreken har gjemt seg i navnet.

      Tunge seilbåter har en øvre grense for farten. Båten lager en bølge som blir lengre jo fortere den går, og til slutt blir den liggende og stampe i sin egen bølgedal. Farten der det skjer, kalles **skrogfarten**. Den avhenger av hvor lang båten er i vannlinja, $L$, målt i meter:

      $$\text{skrogfart i knop}\approx 2,43\cdot \sqrt{L}$$`,
      { eks: D`«Terna» er 5,76 m lang i vannlinja. Undersøk juryens første påstand.`, los: [
        D`Farten juryen regnet ut: $v=\frac{24\text{ nm}}{4\text{ t}}=6$ knop.`,
        D`Skrogfarten: $\sqrt{5,76}=2,4$, og $2,43\cdot 2,4\approx 5,8$ knop.`,
        D`6 er mer enn 5,8. Dessuten er skrogfarten noe båten så vidt kan nå i god vind, ikke noe den holder i fire timer. Juryen har regnet riktig.`] },
      D`### Gjennomsnittsfart
      Noen ganger skifter farten underveis. Da er gjennomsnittsfarten *hele* strekningen delt på *hele* tiden.`,
      { eks: D`Emre sykler 12 km til jobben i 24 km/t og de samme 12 km hjem i motvind i 12 km/t. Hva er gjennomsnittsfarten?`, los: [
        D`Tid til jobb: $\frac{12}{24}=0,5$ t. Tid hjem: $\frac{12}{12}=1$ t.`,
        D`Hele turen: 24 km på 1,5 timer. $v=\frac{24}{1,5}=16$ km/t.`] },
      { feil: D`Gjennomsnittet av 24 og 12 er 18, så gjennomsnittsfarten er 18 km/t.`, rett: D`Emre bruker dobbelt så lang *tid* i 12 km/t som i 24 km/t. Den lave farten teller derfor mest. 18 hadde vært riktig hvis han syklet like *lenge* i hver fart.` },
      D`### Massetetthet
      En kubikkcentimeter jern veier 7,9 gram. En like stor bit furu veier omtrent et halvt gram. Hvor mye stoffet veier per volum, kalles **massetetthet**. Enheten g/cm³ viser regnestykket: masse delt på volum.`,
      { tab: [["Stoff", "g/cm³", "Stoff", "g/cm³"], ["Kork", "0,2", "Aluminium", "2,7"], ["Tørr furu", "0,5", "Jern", "7,9"], ["Is", "0,92", "Sølv", "10,5"], ["Ferskvann", "1,0", "Bly", "11,3"], ["Sjøvann", "1,03", "Gull", "19,3"]], t: "Omtrentlige verdier. Treslag og sjøvann varierer." },
      { regel: D`$$\text{massetetthet}=\frac{\text{masse}}{\text{volum}}\qquad \text{masse}=\text{massetetthet}\cdot \text{volum}$$

        En ting flyter når massetettheten er mindre enn vannets.`, navn: "Masse per volum" },
      { eks: D`Kjølen på «Terna» er av jern og har volumet 60 dm³. Hvor tung er den? 1 cm³ jern veier 7,9 g, og da veier 1 dm³ jern 7,9 kg.`, los: [
        D`Masse = massetetthet · volum $=7,9\text{ kg/dm}^3\cdot 60\text{ dm}^3=474$ kg.`,
        D`Hvorfor blir g/cm³ og kg/dm³ det samme tallet? 1 dm³ er 1000 cm³, og 1 kg er 1000 g. Både teller og nevner blir tusen ganger så store.`] },
      { tenk: D`En båt av jern flyter, enda jern er nesten åtte ganger så tungt som vann. Hvordan går det an?`, svar: D`Det er massetettheten til *hele* båten under rekka som teller, også luften inni. Skallet er tynt, og det meste av volumet er luft. Tar båten inn vann, byttes luft med noe som veier 1 kg per liter, og til slutt er snittet høyere enn vannets.` }
    ], oppg: [
      O(1, abc(D`Regn ut det som mangler.`, "En buss kjører 150 km på 2,5 timer. Hva er farten?", "Du går i 5 km/t i 3 timer. Hvor langt kommer du?", "Et tog holder 120 km/t. Hvor lang tid tar 300 km?"), svar("60 km/t", "15 km", "2,5 timer")),
      O(1, D`Skriv 45 minutter, 1 t 20 min og 2 t 6 min som timer med desimaltall.`, D`0,75 t, omtrent 1,33 t og 2,1 t.`),
      O(2, D`En stein har masse 540 g og volum 200 cm³. Hva er massetettheten? Hvilket stoff i tabellen har samme tall, og kan du være sikker på at det er det stoffet?`, D`$540:200=2,7$ g/cm³, som aluminium. Nei, flere stoffer kan ha samme massetetthet. Vanlig granitt har også omtrent 2,7.`),
      O(3, D`En båt er 9,00 m lang i vannlinja, en annen 4,00 m. Regn ut skrogfarten til begge. Hvor lang tid bruker de minst på 24 nautiske mil?`, D`$2,43\cdot 3=7,29$ knop og $2,43\cdot 2=4,86$ knop. Tidene blir $24:7,29\approx 3,3$ timer og $24:4,86\approx 4,9$ timer.`),
      O(3, D`Zofia kjører 90 km i 60 km/t og så 90 km i 90 km/t. Finn gjennomsnittsfarten. Hvor lenge måtte hun ha kjørt i hver fart for at svaret skulle bli 75 km/t?`, D`$1,5+1=2,5$ timer på 180 km gir 72 km/t. 75 får hun hvis hun kjører like *lenge* i hver fart, for eksempel én time i 60 og én time i 90: 150 km på 2 timer.`),
      O(4, D`En isblokk er 2 m³. Hvor mye veier den, og hvor mye vann blir det når den smelter? Forklar hvorfor en full flaske kan sprekke i fryseren.`, D`2 m³ er 2000 dm³, og $0,92\cdot 2000=1840$ kg. Smeltevannet veier det samme og fyller 1840 liter. Motsatt vei tar vannet omtrent 9 % større plass når det fryser ($1:0,92\approx 1,09$), og det er det ikke plass til i flaska.`),
      O(4, D`Du får en «gullring» som veier 9,5 g. Legger du den i et smalt måleglass, stiger vannet med 0,9 cm³. Er den av rent gull?`, D`$9,5:0,9\approx 10,6$ g/cm³. Rent gull har 19,3, så den er ikke det. Den kan være av sølv (10,5) eller en blanding.`),
      O(5, D`Juryens regnestykke er riktig: 24 delt på 4 er 6. Betyr det at konklusjonen er riktig? Skriv opp alle opplysningene de bygger på, og hvordan hver av dem kunne vært kontrollert.`, D`Nei. Svaret er ikke sikrere enn tallene som går inn: at avstanden er 24 nm (kan måles i et sjøkart), at starten gikk kl. 10.00, at seilet kl. 14.00 var «Terna», at begge klokkene gikk riktig, og at formelen for skrogfart passer for denne båten. Hvert av dem kan kontrolleres mot andre kilder, for eksempel de andre båtenes logger.`)
    ] },
/* ---------------------------------------------------------------- 1B */
  { navn: "Gjøre om sammensatte enheter", ferd: ["m9-omgjoring"], antall: [1, 1, 1, 0, 0], inn: [
      D`En sprinter løper 10 m/s. En elsykkel gir hjelp opp til 25 km/t. Hvem er raskest? Du kan ikke sammenlikne før tallene har samme enhet.

      En sammensatt enhet har to deler, én over brøkstreken og én under. Gjør om *én del om gangen*, så går det ikke i surr. 72 km/t er 72 kilometer på 1 time:

      $$72\text{ km/t}=\frac{72\text{ km}}{1\text{ t}}=\frac{72\,000\text{ m}}{3600\text{ s}}=20\text{ m/s}$$

      Over streken ganget vi med 1000. Under streken ganget vi med 3600. Til sammen ble tallet delt på $\frac{3600}{1000}=3,6$. Slik er det for alle farter, og derfor finnes snarveien.`,
      { f: dobbel([[0, "0"], [.2, "18"], [.4, "36"], [.6, "54"], [.8, "72"], [1, "90"]], [[0, "0"], [.2, "5"], [.4, "10"], [.6, "15"], [.8, "20"], [1, "25"]], { navn: ["km/t", "m/s"] }), t: "Tallet i km/t er alltid 3,6 ganger tallet i m/s." },
      { regel: D`Fra km/t til m/s: **del** på 3,6. Fra m/s til km/t: **gang** med 3,6.

        Er du usikker på veien, spør: På ett sekund rekker du mye kortere enn på en time. Altså må tallet i m/s være minst.`, navn: "km/t og m/s" },
      { eks: D`Hvem er raskest, sprinteren på 10 m/s eller elsykkelen på 25 km/t? Hvor fort er 5 knop i km/t og i m/s?`, los: [
        D`$10\cdot 3,6=36$ km/t. Sprinteren er raskest, så lenge kreftene varer.`,
        D`5 knop er 5 nm per time: $5\cdot 1,852\text{ km}=9,26$ km/t.`,
        D`$9,26:3,6\approx 2,57$ m/s.`] },
      D`### Pris og tetthet
      Metoden er den samme for alle sammensatte enheter. Prisen 14 kr/hg betyr 14 kroner for hver hekto. En kilo er ti hekto, så prisen er 140 kr/kg. Legg merke til at *kilo er større enn hekto, og derfor blir tallet større*. Det er motsatt av det mange venter. Når enheten under streken blir større, får du med mer i hver bit.

      For massetetthet er det enkelt å ta feil av volumet. En kubikkmeter er ikke 100 kubikkcentimeter:`,
      { f: rom([ROM.kasse(1, 1, 1, { k: 112, t: ["100 cm", "100 cm", "100 cm"] })], { maks: 260 }), t: "1 m³ er 100 · 100 · 100 = 1 000 000 cm³." },
      { eks: D`Massetettheten til vann er 1 g/cm³. Gjør om til kg/m³.`, los: [
        D`Under streken: 1 m³ er $1\,000\,000$ cm³. Hver av dem veier 1 g, så hele kubikkmeteren veier $1\,000\,000$ g.`,
        D`Over streken: $1\,000\,000\text{ g}=1000\text{ kg}$.`,
        D`Altså er 1 g/cm³ det samme som 1000 kg/m³. Jern har da $7,9\cdot 1000=7900$ kg/m³.`] },
      { feil: D`1 m³ er 100 cm³, så 1 g/cm³ er 100 g/m³, og det er 0,1 kg/m³.`, rett: D`Da ville et badekar med vann veid mindre enn et eple. Bare *lengden* er 100 ganger så stor. Volumet har tre lengder, så det blir $100^3=1\,000\,000$.` },
      { eks: D`En krane drypper 20 dråper i minuttet, og hver dråpe er 0,05 mL. Hvor mye vann er det i liter per døgn og i kubikkmeter per år?`, los: [
        D`Per minutt: $20\cdot 0,05=1$ mL.`,
        D`Per døgn: Et døgn har $24\cdot 60=1440$ minutter. Det blir 1440 mL $=1,44$ L.`,
        D`Per år: $1,44\cdot 365\approx 526$ L $\approx 0,53$ m³.`] },
      { visste: D`Knop kommer av knuter. Sjøfolkene slapp ut en plate i enden av et tau med knuter på, og telte hvor mange knuter som løp ut mens et timeglass rant. Det ga farten rett i nautiske mil per time.` }
    ], oppg: [
      O(1, D`Gjør om til m/s: 36 km/t, 90 km/t og 5,4 km/t. Gjør om til km/t: 3 m/s og 12,5 m/s.`, D`10 m/s, 25 m/s og 1,5 m/s. 10,8 km/t og 45 km/t.`),
      O(2, D`Osten koster 18,90 kr per hekto i ferskvaredisken og 169 kr per kilo i kjøledisken. Hvor er den billigst?`, D`$18,90\cdot 10=189$ kr/kg, så den er billigst i kjøledisken.`),
      O(2, D`Vinden er 12 m/s. Hva er det i km/t? Ville vinden tatt igjen en syklist i 30 km/t?`, D`$12\cdot 3,6=43,2$ km/t. Ja.`),
      O(3, D`En bilfører er uoppmerksom i 2 sekunder. Hvor mange meter kjører bilen på den tiden i 50 km/t, og hvor mange i 80 km/t?`, D`$50:3,6\approx 13,9$ m/s gir omtrent 28 m. $80:3,6\approx 22,2$ m/s gir omtrent 44 m.`),
      O(3, D`Sjøvann har massetetthet omtrent 1025 kg/m³. Hvor mye veier 180 liter?`, D`180 liter er 0,18 m³, og $1025\cdot 0,18\approx 185$ kg.`),
      O(4, D`En dusj bruker 9 liter i minuttet. En familie dusjer til sammen 40 minutter om dagen. Hvor mange kubikkmeter blir det på et år? Hva sparer de i kroner på å halvere tiden, hvis vann og avløp koster 60 kr/m³ og oppvarmingen 50 kr/m³?`, D`$9\cdot 40=360$ L per dag, og $360\cdot 365=131\,400$ L $=131,4$ m³. Halvparten er 65,7 m³. $65,7\cdot 110\approx 7230$ kr i året.`),
      O(4, D`Finn feilen, og rett den: «Et rutefly flyr 900 km/t. $900\cdot 3,6=3240$, så det er 3240 m/s.» Hvordan kunne eleven ha oppdaget det selv?`, D`Det skal deles: $900:3,6=250$ m/s. 3240 m/s er over 3 km i sekundet, altså fra Oslo til Bergen på halvannet minutt. Lyden går 340 m/s, og rutefly flyr ikke fortere enn lyden.`),
      O(5, D`Snarveien «del på 3,6» gjelder bare km/t og m/s. Lag en tilsvarende snarvei mellom L/min og m³/t, og en mellom knop og m/s. Vis hvor tallene kommer fra.`, D`1 L/min er 60 L per time $=0,06$ m³/t: gang med 0,06. 1 knop er 1852 m på 3600 s: $1852:3600\approx 0,514$, så gang med 0,514 (omtrent halvparten).`)
    ] },
/* ---------------------------------------------------------------- 1C */
  { navn: "Pris, lønn og forbruk", ferd: ["m9-pris"], antall: [1, 0, 0, 1, 0], inn: [
      D`Regattaen i 1959 kostet 5 kroner å være med på. Var det mye? Vi vet ikke før vi sammenlikner med noe, for eksempel hva folk tjente i timen. Mange av valgene du tar med penger, handler om å finne prisen *per* noe: per kilo, per time, per kilometer eller per gang.

      **Enhetsprisen** er prisen delt på mengden. Enheten forteller deg igjen hva du skal dele: I kr/kg står kronene øverst.`,
      { eks: D`Müsli selges i tre størrelser. Hvilken er billigst per kilo?`, f: ark([["Størrelse (kg)", "Pris (kr)", "Per kilo"], ["0,4", "32,00", "=B2/A2"], ["0,75", "51,00", "=B3/A3"], ["1,2", "84,00", "=B4/A4"]], ["C2", "C3", "C4"]), los: [
        D`Gram må bli kilo før du deler: 400 g er 0,4 kg.`,
        D`$32:0,4=80$ kr/kg, $\;51:0,75=68$ kr/kg, $\;84:1,2=70$ kr/kg.`,
        D`Mellomstørrelsen er billigst. Den største pakken er *ikke* alltid best, og det er noe butikkene vet.`] },
      D`I et regneark skriver du formelen én gang og kopierer den nedover. Da kan du bytte priser uten å regne på nytt.

      ### Når du velger hva som skal stå øverst
      Du kan dele begge veier, men svarene betyr ulike ting. $\frac{51\text{ kr}}{0,75\text{ kg}}$ er kroner per kilo, og da er *lavt* best. $\frac{0,75\text{ kg}}{51\text{ kr}}$ er kilo per krone, og da er *høyt* best. Begge gir samme vinner. Skriv alltid enheten bak tallet, ellers vet du ikke hva du har regnet ut.`,
      { regel: D`- Finn ut hvilken enhet du vil ha. Den sier hva som skal deles på hva.
        - Gjør om til samme enhet *før* du deler (gram til kilo, minutter til timer, kilometer til mil).
        - Sammenlikn bare tall som har samme enhet.`, navn: "Pris per enhet" },
      { eks: D`Thea jobber på et lager. Timelønna er 170 kr, og etter kl. 18 får hun 40 % tillegg. En dag jobber hun fra kl. 15.30 til 20.00. Hva tjener hun, og hva blir lønna i snitt per time?`, los: [
        D`Fra 15.30 til 18.00 er 2,5 timer: $2,5\cdot 170=425$ kr.`,
        D`Kveldslønn: $1,40\cdot 170=238$ kr/t. To timer gir $2\cdot 238=476$ kr.`,
        D`I alt $425+476=901$ kr på 4,5 timer: $901:4,5\approx 200$ kr/t.`] },
      { eks: D`En bensinbil bruker 0,6 liter per mil. En elbil bruker 1,8 kWh per mil. Bensinen koster 21 kr per liter, og strømmen 1,50 kr per kWh hjemme og 5,50 kr per kWh på hurtiglader. Hva koster drivstoffet for en tur på 240 km?`, los: [
        D`240 km er 24 mil.`,
        D`Bensin: $24\cdot 0,6=14,4$ L, og $14,4\cdot 21\approx 302$ kr.`,
        D`El hjemme: $24\cdot 1,8=43,2$ kWh, og $43,2\cdot 1,50\approx 65$ kr.`,
        D`El på hurtiglader: $43,2\cdot 5,50\approx 238$ kr. Hvor du lader, betyr mer enn hvor fort du kjører.`] },
      { f: stolper([["Bensin", 302.4, "graa", "302 kr"], ["Hurtiglader", 237.6, "oransje", "238 kr"], ["Hjemme", 64.8, "gronn", "65 kr"]]), t: "Drivstoffet for 240 km. Prisene er satt til oppgaven og svinger mye i virkeligheten." },
      { tenk: D`Enhetene kan hjelpe deg når du har glemt formelen. Hva får du når du ganger L/mil med mil? Og kr/L med L?`, svar: D`$\frac{\text{L}}{\text{mil}}\cdot \text{mil}=\text{L}$, og $\frac{\text{kr}}{\text{L}}\cdot \text{L}=\text{kr}$. Enhetene forkortes som tall. Får du feil enhet til slutt, har du regnet feil vei.` },
      { feil: D`Bilen bruker 0,6 liter per mil, og turen er 150 km. Da går det $150\cdot 0,6=90$ liter.`, rett: D`Forbruket gjelder per *mil*, og 150 km er 15 mil. $15\cdot 0,6=9$ liter. 90 liter er mer enn det går i tanken på en vanlig bil.` }
    ], oppg: [
      O(1, D`Finn kiloprisen: 250 g kaffe til 62 kr, 1,5 kg mel til 27 kr og 80 g sjokolade til 28 kr.`, D`248 kr/kg, 18 kr/kg og 350 kr/kg.`),
      O(2, D`En seksten år gammel sommervikar får 146 kr/t og jobber 7,5 timer om dagen i 15 dager. Hva blir lønna før skatt?`, D`$146\cdot 7,5\cdot 15=16\,425$ kr.`),
      O(2, D`Fire ruller tørkepapir koster 48 kr, og hver rull har 50 ark. En annen pakke har to ruller à 120 ark til 54 kr. Finn prisen per 100 ark.`, D`Den første: 200 ark til 48 kr, altså 24 kr per 100 ark. Den andre: 240 ark til 54 kr, altså 22,50 kr per 100 ark.`),
      O(3, D`Leila har valget mellom 175 kr i timen eller 5 kr per kurv med bær. Hun plukker 33 kurver på en time når hun er uthvilt, og 28 når hun er sliten. Hva bør hun velge? Hva kan være grunnen til at bonden heller vil betale per kurv?`, D`33 kurver gir 165 kr og 28 gir 140 kr. Timelønn er best for henne, også når hun er uthvilt. Hun må plukke mer enn 35 i timen for at kurvene skal lønne seg. Bonden betaler da bare for det som blir plukket, og de raske blir oppmuntret.`),
      O(3, D`En mobil bruker 0,004 kW når den lader, og lader i 3 timer hver natt. En varmtvannstank bruker 9 kWh i døgnet. Strømmen koster 1,40 kr/kWh. Hva koster hver av dem på et år?`, D`Mobilen: $0,004\cdot 3\cdot 365=4,38$ kWh, altså omtrent 6 kr. Tanken: $9\cdot 365=3285$ kWh, altså omtrent 4600 kr.`),
      O(4, D`En butikk selger «3 for 2» på sjampo til 45 kr for 250 mL. Naboen selger 400 mL til 52 kr. Finn literprisen begge steder. Når kan det dyreste likevel være det beste kjøpet?`, D`Tilbudet: 90 kr for 750 mL, altså 120 kr/L. Naboen: $52:0,4=130$ kr/L. Hvis du bare trenger én flaske, betaler du 45 kr eller 52 kr. Trenger du verken tre flasker eller en stor, er det billigste per liter ikke nødvendigvis det minste beløpet.`),
      O(4, D`I regnearket over står det **=B2/A2** i C2. En elev skrev **=A2/B2** og kopierte nedover. Hva viser cellene da? Kan eleven likevel finne det beste kjøpet?`, D`De viser kilo per krone: 0,0125, omtrent 0,0147 og 0,0143. Ja, men nå er det *høyeste* tallet best. Rad 3 vinner uansett.`),
      O(5, D`Lag en oppgave om to abonnementer eller to pakker der den som ser billigst ut, er dyrest per enhet. Svaret skal bli at forskjellen er nøyaktig 10 kr per enhet. Beskriv hvordan du gikk fram.`, D`For eksempel: 500 g til 45 kr og 800 g til 64 kr. Kiloprisene er 90 og 80 kr. Framgangsmåte: Bestem enhetsprisene først (90 og 80), velg mengder, og gang.`)
    ] },
/* ---------------------------------------------------------------- 1D */
  { navn: "Test deg selv", inn: [
      D`Oppgavene her er blandet, slik de er på en prøve og i livet ellers. Ingen overskrift sier hva slags oppgave det er. Her er et eksempel der du må bruke flere ting på en gang.`,
      { eks: D`En båt går 18 nm i 6 knop, ligger stille i 45 minutter og går så 8 nm i 4 knop. Hva er gjennomsnittsfarten for hele turen, i knop og i km/t? Motoren bruker 2,5 liter i timen når den går. Hvor mye drivstoff går med per nautisk mil?`, los: [
        D`Tid: $\frac{18}{6}=3$ t, pausen er 0,75 t, og $\frac{8}{4}=2$ t. I alt 5,75 t.`,
        D`Strekning: $18+8=26$ nm. $\frac{26}{5,75}\approx 4,5$ knop, og $4,52\cdot 1,852\approx 8,4$ km/t.`,
        D`Motoren går i 5 timer: $5\cdot 2,5=12,5$ L. Per nautisk mil: $12,5:26\approx 0,48$ L.`,
        D`Pausen teller med i tiden for gjennomsnittsfarten, men ikke for motoren. Les alltid hva spørsmålet gjelder.`] },
      D`### Protokollen, linje 1
      Nå kan du føre den første linja. Juryen sier: *«Terna» måtte holdt 6 knop, og det kan den ikke.*

      Regnestykket er riktig, og formelen for skrogfart er god. Men et regnestykke er aldri sikrere enn tallene som går inn i det. Det er to av dem her: 24 nautiske mil og 4 timer. Avstanden kan hvem som helst måle i et sjøkart. Tiden er forskjellen mellom to klokkeslett, det ene tatt på brygga i Tangnes, det andre på et skjær 44 kilometer ute i havet. Ingen har sammenliknet de to klokkene.

      Skriv: *Regningen holder. Tallene er ikke kontrollert.*

      Legg også merke til punkt 3 i avgjørelsen. Loggen bommer med én time på starten og én time på målgangen. Juryen brukte det som bevis på slurv. Men en klokke som viser feil hele dagen, viser likevel riktig *hvor lang tid* noe tok. Er en klokke én time for sein både når du drar og når du kommer hjem, blir forskjellen den samme.

      Slik er det i mange målinger. En badevekt som viser et halvt kilo for mye, kan fortsatt fortelle deg hvor mye kofferten veier: Du veier deg med og uten, og trekker fra. Feilen er med begge ganger og forsvinner.

      ### Før du begynner
      - Finn ut hvilken enhet svaret skal ha. Den viser hva du skal dele på hva.
      - Gjør om til samme enhet før du regner. Minutter blir desimaltall ved å dele på 60.
      - Gjennomsnittsfart er hele strekningen delt på hele tiden.
      - Er svaret rimelig? Sammenlikn med noe du kjenner.`
    ], oppg: [
      O(1, D`En løper bruker 50 minutter på 10 km. Hva er farten i km/t?`, D`$10:\frac{50}{60}=12$ km/t.`),
      O(1, D`Gjør om 54 km/t til m/s og 2,7 g/cm³ til kg/m³.`, D`15 m/s og 2700 kg/m³.`),
      O(2, D`En planke er 0,012 m³ og veier 6 kg. Hva er massetettheten? Flyter den?`, D`$6:0,012=500$ kg/m³. Ja, det er halvparten av vannets.`),
      O(2, D`450 g jordbær koster 54 kr. En kurv på 2 kg koster 210 kr. Hvor mye sparer du per kilo på kurven?`, D`$54:0,45=120$ kr/kg og $210:2=105$ kr/kg. 15 kr per kilo.`),
      O(3, D`Lyden går omtrent 340 m/s. Du ser et lyn og hører tordenen 6 sekunder etter. Hvor langt unna slo det ned? Hvorfor kan du regne som om du så lynet med en gang?`, D`$340\cdot 6=2040$ m, altså omtrent 2 km. Lyset går 300 000 km i sekundet, så det bruker så godt som ingen tid på 2 km.`),
      O(3, D`Et tre binder omtrent 20 kg CO₂ i året. En bil slipper ut 1,2 kg CO₂ per mil og kjører 12 000 km i året. Hvor mange trær må til for å binde det samme?`, D`1200 mil gir 1440 kg. $1440:20=72$ trær. (Tallet for treet er et grovt anslag og varierer med treslag og alder.)`),
      O(4, D`Hodan kjører til hytta, 180 km. Halve *strekningen* går i 60 km/t og resten i 90 km/t. Broren hennes kjører samme vei, men i 60 km/t i halve *tiden* og 90 km/t i resten. Hvem kommer først fram? Vis det ved å regne.`, D`Hodan: $90:60+90:90=2,5$ t. Broren har gjennomsnittsfarten 75 km/t og bruker $180:75=2,4$ t. Han er 6 minutter raskere, for han kjører lenger i høy fart.`),
      O(4, D`En krone av «gull» veier 965 g og har volum 60 cm³. Gull har massetetthet 19,3 g/cm³ og sølv 10,5 g/cm³. Hvor mye for lett er kronen? Hvor mange kubikkcentimeter er byttet ut, hvis resten er sølv?`, D`I rent gull ville den veid $19,3\cdot 60=1158$ g, så den er 193 g for lett. For hver kubikkcentimeter som er byttet ut med sølv, blir kronen $19,3-10,5=8,8$ g lettere. $193:8,8\approx 22$ cm³ er byttet, litt over en tredel av kronen.`),
      O(5, D`To elever går fra hver sin ende av en 9 km lang vei. Den ene går i 5 km/t og den andre i 4 km/t. En hund løper fram og tilbake mellom dem i 12 km/t til de møtes. Hvor langt løper hunden? Finn en måte som slipper alle de små turene.`, D`Elevene nærmer seg hverandre med $5+4=9$ km/t og møtes etter 1 time. Da har hunden løpt i 1 time: 12 km.`),
      O(5, D`Finn en påstand med en sammensatt enhet i en avis, på en matvare eller i en reklame. Skriv hva enheten betyr, regn den om til en annen, og vurder om tallet er rimelig.`, D`Åpen oppgave. En god besvarelse sier hva som er delt på hva, viser omregningen og sammenlikner med noe kjent.`)
    ] }
  ],
  samf: svg(520, 144, [["5 knop", 62, 108, 8, "bla"], ["9,26 km/t", 258, 124, 8, "gronn"], ["2,57 m/s", 456, 116, 8, "oransje"], ["2,7 g/cm³", 62, 108, 88, "bla"], ["2,7 kg/L", 258, 124, 88, "gronn"], ["2700 kg/m³", 456, 116, 88, "oransje"]].map(([t, x, b, y, f]) => R(x - b / 2, y, b, 46, f, { r: 4, o: .26 }) + tx(x, y + 29, t, { s: 17.5 })).join("")
    + L(120, 31, 190, 31, { pil: true }) + tx(154, 22, "· 1,852", { s: 15 }) + L(324, 31, 392, 31, { pil: true }) + tx(357, 22, ": 3,6", { s: 15 })
    + tx(156, 118, "=", { s: 24 }) + L(324, 111, 392, 111, { pil: true }) + tx(357, 102, "· 1000", { s: 15 }), "5 knop er 9,26 km/t og 2,57 m/s. 2,7 g/cm³ er 2,7 kg/L og 2700 kg/m³", 560),
  sam: [
    D`En sammensatt enhet viser hva som er delt på hva: km/t er kilometer delt på timer.`,
    D`$v=\frac{s}{t}$, $\;s=v\cdot t$ og $t=\frac{s}{v}$. Gjennomsnittsfart er hele strekningen delt på hele tiden.`,
    D`Massetetthet er masse per volum. Det som har lavere massetetthet enn vann, flyter.`,
    D`Gjør om én del av enheten om gangen. Fra km/t til m/s deler du på 3,6. 1 g/cm³ er 1000 kg/m³.`,
    D`Enhetspriser må ha samme enhet før de kan sammenliknes. Enhetene kan forkortes som tall, og avslører om du har regnet feil vei.`,
    D`En nautisk mil er 1852 m, og en knop er en nautisk mil per time.`] }
]);
}
