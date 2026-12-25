/* Lærebok: Matematikk 2P. Her står tegnesakene, ordlista og kapittel 1. Kapittel 2 til 9 ligger i matte-2pb.js til matte-2pi.js.
   Figurhjelperne ligger på boka (BOKER["matte-2p"].hj), så de andre filene kan bruke dem. Tekster med formler er skrevet med D`…` (String.raw).

   DEN RØDE TRÅDEN «STEMMER DET?» (oppdiktet: Elvestrand, Elvestrand Blad, podkasten og alle folkene finnes ikke). Tallene er regnet ut med skript.
   - Podkasten «Stemmer det?» lages i mørkerommet i kjelleren under Elvestrand Blad, som la ned i 2021. Den røde lampa over døra lyser når de tar opp. Elvestrand kommune har 6 480 innbyggere.
     Tarjei (44, tømrer, programleder), Nasrin (20, lærling på et regnskapskontor), Jon Isak (17, går i VG2 og har 2P, står for lyd og program), Eldbjørg (72, korrekturleser i avisa 1977–2011, kommer med i kapittel 1).
   - Høsten 2025: åtte episoder, annenhver torsdag 11.9.–18.12. Nedlastinger de to første ukene: 520, 575, 627, 694, 760, 842, 921, 1013. Vekst 10,0 % per episode, f(x) = 520 · 1,1^x (x = episoder etter den første).
     Dagene etter episode 8 (18.12.2025): 356, 231, 150, 98, 64, 41, 27, 17, 11, 7, 5, 3, 2, 1 = 1013 (faktor 0,65).
   - Våren 2026: ni episoder, annenhver torsdag: 15.1, 29.1, 12.2, 26.2, 12.3, 26.3, 9.4, 23.4 og 7.5 (den siste med publikum i trykkeriet). Ett kapittel er én episode.
     Nedlastinger: 1046, 1071, 1058, 1090, 1077, 1102, 1084, 1096 (snitt 1078). Modellen sa 1115, 1226, 1349, 1484, 1632, 1795, 1975, 2172.
   - Regelen til Eldbjørg fra kapittel 1: rett så få ord som mulig til setningen er sann. Påstandene og rettelsene står i DOMMER.
   - Koppene: 48 stykker, trykt i januar 2026, 890 kr i oppstart og 68 kr per kopp = 4 154 kr. Teksten er «Podkasten som aldri tar feil». Eldbjørg spør på papir om det stemmer. Tarjeis grunn: De har ikke rettet én eneste ting i hele høst.
   - LØSNINGEN (står bare i kapittel 9): Hver gang en av dem sier noe galt om tall, skriver Eldbjørg i den lille boka si. Det skjer ni ganger i kapittel 1–8 (FEILENE under), og regnestykket rett etter viser alltid det riktige. Teksten sier aldri hvorfor hun skriver, før i kapittel 9.
     Hun sier at det er åtte. Jon Isak teller ni linjer. Nasrin sier at det blir ti, for tellingen var også feil. Ett ord strykes på koppen: «aldri».
     I kapittel 6: Rettelser i Elvestrand Blad per år: 2006 43 · 2007 39 · 2008 46 · 2009 41 · 2010 38 · 2011 44 · 2012 3 · 2013 1 · 2014–2021 0. Korrekturleseren ble sagt opp ved nyttår 2012. Avisa sluttet ikke å ta feil, den sluttet å finne dem.
   - FEILENE: 1 Tarjei: ti prosent sju ganger er sytti prosent (1A) · 2 Jon Isak: KPI fra 61,1 til 100 er 38,9 prosent (2C) · 3 Tarjei: 1,9 prosent i måneden er 22,8 i året (3B) · 4 Jon Isak: snur ikke ulikhetstegnet (4C) ·
     5 Nasrin: snittet av to snitt (5A) · 6 Tarjei: 88 prosent av lytterne hører hele episoden (6B) · 7 Tarjei: 1 090 mennesker hørte episode 4 (6C) · 8 Jon Isak: en modell som er dobbelt så høy, veier dobbelt så mye (7B) · 9 Jon Isak: range(1, 22) gir 22 runder (8B).
   - Øvingseksamen: del 1 i 9D, del 2 i 9E, løsninger i 9F og 9G. Laget slik eksamen er fra våren 2027 (uten datamaskin). Endres reglene hos Udir, må 9B rettes.

   EKTE TALL (slått opp i desember 2026): KPI med 2025 = 100 (SSB tabell 14711), månedslønn (SSB 11418), boliglånsrente (SSB 10748), Vågan kommune (SSB 07459, per 1. januar), skattesatser for 2026 (Skatteetaten), trappeformelen (TEK17-veiledningen § 12-14). */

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
// Stenger med biter: [{ navn, d: [[bredde, tekst, farge]], etter }], og felles bredde i samme mål
const stang = (rader, { b = 460, h = 34, luft = 12, v = 0, hele = 0, alt = "Stenger delt i biter", klamme } = {}) => { const ve = v || (rader.some(r => r.navn) ? 14 + Math.max(...rader.map(r => String(r.navn || "").length)) * 8.4 : 6), M = hele || Math.max(...rader.map(r => r.d.reduce((s, q) => s + q[0], 0))), k = (b - ve - 8) / M, y0 = klamme ? 34 : 6; let s = "";
  if (klamme) { const [p, q, t, f = "rod"] = klamme, a = ve + p * k, c = ve + q * k; s += P(`M${n1(a)} 30v-7H${n1(c)}v7`, "none", { k: f }) + tx((a + c) / 2, 16, t, { s: 15.5, f }); }
  rader.forEach((r, j) => { const y = y0 + j * (h + luft); let x = ve; if (r.navn) s += F.tx(ve - 9, y + h / 2 + 5.5, r.navn, { s: 15, a: "end" }); r.d.forEach(([w, t, f]) => { s += R(x, y, w * k, h, f || "none", { o: .34 }); if (t !== undefined && t !== "") s += F.tx(x + w * k / 2, y + h / 2 + 5.5, t, { s: Math.min(16, w * k / (String(t).length * .56)) }); x += w * k; }); });
  return svg(b, y0 + rader.length * (h + luft) - luft + 6, s, alt, 520); };
// Funksjonsmaskin: tall inn, regel, tall ut
const maskin = (inn, regel, ut, { b = 400 } = {}) => svg(b, 74, F.tx(38, 44, inn, { s: 20, f: "rod" }) + L(68, 38, 104, 38, { pil: true, b: 2.4 }) + R(108, 12, b - 216, 52, "bla", { r: 3 }) + F.tx(b / 2, 44, regel, { s: 18 }) + L(b - 106, 38, b - 72, 38, { pil: true, b: 2.4 }) + F.tx(b - 36, 44, ut, { s: 20, f: "gronn" }), "Tall inn, regel, tall ut", 460);
const stiplet = (d, f = K) => `<path d="${d}" fill="none" stroke="${fv(f)}" stroke-width="1.8" stroke-dasharray="6 5" stroke-linecap="round"/>`;
/* ---------- Statistikk og sannsynlighet ---------- */
const prikker = (l, fra, til, steg, { b = 440, merk = [], enhet = "", f = "bla" } = {}) => { const X = v => 22 + (v - fra) / (til - fra) * (b - 44), n = {}, h = Math.max(...l.map(v => { n[v] = (n[v] || 0) + 1; return n[v]; })), y = h * 14 + (merk.length ? 38 : 12); let s = L(8, y, b - 8, y); for (let v = fra; v <= til + 1e-9; v += steg) s += L(X(v), y, X(v), y + 6) + F.tx(X(v), y + 24, tall(v), { s: 15 }); const m = {}; l.forEach(v => { m[v] = (m[v] || 0) + 1; s += C(X(v), y - 8 - (m[v] - 1) * 14, 6, f, { o: .7, w: 1.4 }); }); merk.forEach(([v, t, fa = "rod", dx = 0]) => { s += L(X(v), y, X(v), 24, { f: fa, b: 2.2, stiplet: true }) + tx(X(v) + dx, 17, t, { s: 15, f: fa }); }); return svg(b, y + (enhet ? 46 : 32), s + (enhet ? F.tx(b / 2, y + 42, enhet, { s: 14.5, v: 600 }) : ""), "Prikkdiagram over " + l.length + " verdier", 540); };
// Søyler med valgfri start på aksen: [[navn, verdi, tekst?, farge?]]
const akse = (l, fra, til, steg, { b = 240, h = 210, enhet = "" } = {}) => { const v = Math.max(...[fra, til].map(x => tall(x).length)) * 8.4 + 12, Y = x => h - 32 - (x - fra) / (til - fra) * (h - 48), w = (b - v - 8) / l.length; let s = ""; for (let x = fra; x <= til + 1e-9; x += steg) s += L(v, Y(x), b - 4, Y(x), { b: 1, f: "graa" }) + F.tx(v - 6, Y(x) + 5, tall(Math.round(x * 100) / 100), { s: 14.5, a: "end" }); l.forEach(([n, x, t, f = "bla"], i) => { const q = v + i * w + w * .16; s += R(q, Y(x), w * .68, Y(fra) - Y(x), f, { o: .55 }) + (t ? tx(q + w * .34, Y(x) - 6, t, { s: 15 }) : "") + F.tx(q + w * .34, h - 12, n, { s: 14.5, v: 600 }); }); return svg(b, h, s + L(v, Y(fra), b - 4, Y(fra)), `Søylediagram der aksen starter på ${tall(fra)}: ` + l.map(x => x[0] + " " + tall(x[1])).join(", ") + (enhet ? " " + enhet : ""), b * 1.15); };
// Linjediagram: serier [[navn, [[x, y]…], farge]]
const kurve = (serier, { x, y, steg, stegY, b = 440, h = 230, visX = t => String(t), prikk = true, navnVed = "slutt", enhet = "" } = {}) => { const v = Math.max(...y.map(t => tall(t).length)) * 8.4 + 14, o = enhet ? 26 : 10, X = t => v + (t - x[0]) / (x[1] - x[0]) * (b - v - (navnVed === "slutt" && serier.some(q => q[0]) ? 14 + Math.max(...serier.map(q => String(q[0] || "").length)) * 8.6 : 16)), Y = t => h - 30 - (t - y[0]) / (y[1] - y[0]) * (h - 30 - o); let s = ""; for (let t = y[0]; t <= y[1] + 1e-9; t += stegY) s += L(v, Y(t), X(x[1]), Y(t), { b: 1, f: "graa" }) + F.tx(v - 6, Y(t) + 5, tall(Math.round(t * 100) / 100), { s: 14.5, a: "end" }); for (let t = x[0]; t <= x[1] + 1e-9; t += steg) s += L(X(t), h - 30, X(t), h - 24, { b: 1.6 }) + F.tx(X(t), h - 9, visX(t), { s: 14.5 }); s += L(v, h - 30, X(x[1]), h - 30); serier.forEach(([n, p, f = "bla", st, ved]) => { s += `<path d="M${p.map(q => n1(X(q[0])) + " " + n1(Y(q[1]))).join("L")}" fill="none" stroke="${FARGE[f]}" stroke-width="3" stroke-linejoin="round"${st ? ` stroke-dasharray="7 6"` : ""}/>` + (prikk ? p.map(q => C(X(q[0]), Y(q[1]), 4, f, { k: f })).join("") : "") + (n ? tx(X((ved || p[p.length - 1])[0]) + 9, Y((ved || p[p.length - 1])[1]) + 5, n, { s: 15, f, a: "start" }) : ""); }); if (enhet) s += F.tx(4, 14, enhet, { s: 14.5, a: "start", v: 600 }); return svg(b, h, s, "Linjediagram: " + serier.map(q => (q[0] || "") + " " + q[1].map(p => visX(p[0]) + ": " + tall(p[1])).join(", ")).join("; "), 540); };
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
const abc = (inn, ...l) => inn + "\n\n" + l.map((x, i) => `${"abcdefgh"[i]}) ${x}`).join("\n\n"), svar = (...l) => l.map((x, i) => `**${"abcdefgh"[i]})** ${x}`).join("\n");// GeoGebra på papir: det du skriver, og det du får. [["f(x) = 2x + 1", "svaret"], …]
const gg = l => `<div class="fkode" style="background:color-mix(in srgb,var(--ink) 3%,var(--kort));color:var(--ink);border:1px solid var(--strek);border-radius:4px;font-size:.86em;font-weight:500;display:block;width:max-content;max-width:100%;margin-inline:auto;white-space:normal">${l.map(([a, b], i) => `<div style="display:flex;gap:1em;padding:.45em 1em;${i ? "border-top:1px solid var(--strek)" : ""}"><span style="color:var(--svak);min-width:1em;text-align:right">${i + 1}</span><span><span style="white-space:pre-wrap">${escT(a)}</span>${b ? `<br><span style="font-family:var(--btekst);font-size:1.12em">→ ${T(b)}</span>` : ""}</span></div>`).join("")}</div>`;
// Punkter i et koordinatsystem med valgfrie kurver: som graf, men med navn på punktene
const punkter = (l, farge = "oransje") => l.map(([x, y]) => ({ x, y, farge }));
const boks = (rader, fra, til, steg, { merk = false, enhet = "", b = 440, alt } = {}) => { const v = rader.some(r => r[0]) ? 14 + Math.max(...rader.map(r => String(r[0]).length)) * 8.6 : 18, X = x => v + (x - fra) / (til - fra) * (b - v - 22), y0 = merk ? 34 : 10, H = 52, yb = y0 + rader.length * H + 4; let s = "";
  for (let x = fra; x <= til + 1e-9; x += steg) s += L(X(x), y0 - 4, X(x), yb, { b: 1, f: "graa" }) + F.tx(X(x), yb + 20, tall(Math.round(x * 100) / 100), { s: 15 });
  rader.forEach(([n, [a, q1, m, q3, z], f = ["bla", "oransje", "gronn", "lilla"][rader.findIndex(r => r[0] === n) % 4]], i) => { const y = y0 + i * H + 24; if (n) s += F.tx(v - 9, y + 5, n, { s: 15.5, a: "end" }); s += L(X(a), y, X(q1), y) + L(X(q3), y, X(z), y) + L(X(a), y - 9, X(a), y + 9) + L(X(z), y - 9, X(z), y + 9) + `<rect x="${n1(X(q1))}" y="${y - 16}" width="${n1(X(q3) - X(q1))}" height="32" fill="var(--kort)" stroke="none"/>` + R(X(q1), y - 16, X(q3) - X(q1), 32, f, { o: .38 }) + L(X(m), y - 16, X(m), y + 16, { b: 4 }); if (merk && !i) [a, q1, m, q3, z].forEach((t, j) => { s += tx(X(t), y - 24, tall(t), { s: 15.5, f: j === 2 ? "rod" : "ink" }); }); });
  return svg(b, yb + (enhet ? 44 : 28), s + (enhet ? F.tx((v + b) / 2, yb + 39, enhet, { s: 14.5, v: 600 }) : ""), alt || "Boksplott: " + rader.map(r => `${r[0] ? r[0] + " " : ""}${r[1].map(t => tall(t)).join(", ")}`).join("; "), 540); };
// Histogram: klasser [[fra, til, høyde, farge?, tekst?]]. x: [fra, til, steg], y: [til, steg]
const hist = (kl, { x, y, b = 440, h = 240, xnavn = "", ynavn = "", merk = [] } = {}) => { const v = Math.max(tall(y[0]).length, tall(y[1]).length) * 8.4 + 14, topp = ynavn ? 28 : 12, bunn = xnavn ? 48 : 30, X = t => v + (t - x[0]) / (x[1] - x[0]) * (b - v - 18), Y = t => h - bunn - t / y[0] * (h - bunn - topp); let s = "";
  for (let t = 0; t <= y[0] + 1e-9; t += y[1]) s += L(v, Y(t), b - 14, Y(t), { b: 1, f: "graa" }) + F.tx(v - 6, Y(t) + 5, tall(Math.round(t * 1000) / 1000), { s: 14.5, a: "end" });
  kl.forEach(([p, q, t, f = "bla", tekst]) => { s += R(X(p), Y(t), X(q) - X(p), Y(0) - Y(t), f, { o: .42 }) + (tekst ? F.tx((X(p) + X(q)) / 2, Y(t) - 6, tekst, { s: 15 }) : ""); });
  for (let t = x[0]; t <= x[1] + 1e-9; t += x[2]) s += L(X(t), Y(0), X(t), Y(0) + 6) + F.tx(X(t), Y(0) + 22, tall(t), { s: 14.5 });
  merk.forEach(([t, navn, f = "rod"]) => { s += L(X(t), Y(0), X(t), topp - 2, { f, b: 2.4, stiplet: true }) + tx(X(t), topp - 8, navn, { s: 15, f }); });
  return svg(b, h, s + L(v, Y(0), b - 14, Y(0)) + (ynavn ? F.tx(4, 14, ynavn, { s: 14.5, a: "start", v: 600 }) : "") + (xnavn ? F.tx((v + b) / 2, h - 6, xnavn, { s: 14.5, v: 600 }) : ""), "Histogram: " + kl.map(k => `${tall(k[0])} til ${tall(k[1])}: ${tall(k[2])}`).join(", "), 540); };
// Tegning som måler riktig på A4-arket: bredde og høyde i millimeter (høyst 170 x 98). fn får m(mm) og tegner i piksler
const MM = 96 / 25.4;
const skala = (mb, mh, fn, alt) => F.svg(n1(mb * MM), n1(mh * MM), fn(x => n1(x * MM)), { alt, maks: n1(mb * MM) });
/* ---------- Påstandene og den røde pennen ---------- */
// ["-", tekst] er strøket, ["+", tekst] er satt inn
const DOMMER = [
  ["Podkasten ", ["-", "vokser"], ["+", "vokste"], " 10 prosent for hver episode", ["-", ", så om 91 episoder hører hele Norge på"], ["+", "i høst"], "."],
  ["Lønna mi er doblet siden 2006, så jeg ", ["-", "har fått det dobbelt så bra"], ["+", "kan kjøpe 22 prosent mer"], "."],
  ["Det er ", ["-", "alltid billigst"], ["+", "som regel dyrest"], " å betale litt om gangen."],
  ["Den dyreste tørketrommelen er billigst ", ["-", "i lengden"], ["+", "etter 900 runder"], "."],
  ["Halvparten av oss tjener under ", ["-", "snittet"], ["+", "medianen"], "."],
  ["I Vågan er det flere ", ["-", "pensjonister"], ["+", "som har fylt 67,"], " enn ", ["-", "unger"], ["+", "som ikke har fylt 18"], "."],
  ["Kopierer du fra A4 til A3, blir ", ["-", "alt"], ["+", "arket"], " dobbelt så stort."],
  ["Forteller du en hemmelighet til to, som forteller den til to hver, vet ", ["-", "hele Norge det etter 22 dager"], ["+", "fire av fem det til slutt"], "."],
  ["Podkasten som ", ["-", "aldri"], " tar feil."]];
const ROD = "color-mix(in srgb,#d92d1c 80%,var(--ink))";
const penn = (biter, rett = true) => biter.map(b => typeof b === "string" ? escT(b) : b[0] === "-" ? (rett ? `<s style="text-decoration:line-through;text-decoration-color:${ROD};text-decoration-thickness:2.5px">${escT(b[1])}</s>` : escT(b[1])) : rett ? ` <span style="color:${ROD};font-style:italic;font-weight:600">${escT(b[1])}</span>` : "").join("").replace(/ ([.,])/g, "$1");
const kort = (tittel, u) => `<div style="border:1.5px solid var(--ink);border-radius:4px;background:var(--kort);color:var(--ink);padding:.7em 1.1em .8em;max-width:30em;margin-inline:auto;break-inside:avoid"><div style="font-family:var(--bhode);font-weight:700;font-size:.82em;color:var(--svak)">${escT(tittel)}</div><div style="font-size:1.22em;line-height:1.5">${u}</div></div>`;
const paastand = n => kort("Påstand " + n, "«" + penn(DOMMER[n - 1], false) + "»");
const dom = n => kort("Påstand " + n + ", rettet", "«" + penn(DOMMER[n - 1]) + "»");
const tavle = n => `<div style="border:1.5px solid var(--ink);border-radius:4px;background:var(--kort);color:var(--ink);padding:.7em 1.1em .5em;max-width:34em;margin-inline:auto"><div style="font-family:var(--bhode);font-weight:700;font-size:.82em;color:var(--svak)">Veggen i mørkerommet</div>${DOMMER.slice(0, n).map((d, i) => `<div style="display:flex;gap:.7em;padding:.35em 0;${i ? "border-top:1px solid var(--strek);" : ""}break-inside:avoid"><b style="font-family:var(--bhode);min-width:1.1em">${i + 1}</b><span>${penn(d)}</span></div>`).join("")}</div>`;

// Forsiden: koppen, mikrofonen og den røde lampa. Lydbølgen til venstre går over i en graf
const forside = () => { const I = "#1b1626", r = (x, y, b, h, f, m = "") => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${f}" ${m}/>`, t = (x, y, s, f, u, m = "") => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${f}" text-anchor="middle" ${m}>${u}</text>`;
  let s = `<defs><radialGradient id="stl" cx=".5" cy=".12" r="1"><stop offset="0" stop-color="#8c2430"/><stop offset=".45" stop-color="#4a1a2c"/><stop offset="1" stop-color="#1f1526"/></radialGradient><clipPath id="stk"><rect width="400" height="400"/></clipPath></defs>` + r(0, 0, 400, 400, "url(#stl)");
  // Lampa
  s += `<path d="M200 0V24" stroke="${I}" stroke-width="5"/><path d="M176 40Q176 22 200 22Q224 22 224 40z" fill="${I}"/><path d="M180 40H220Q220 66 200 66Q180 66 180 40z" fill="#ff5a45"/><path d="M188 44Q188 56 196 60" fill="none" stroke="#ffd0c4" stroke-width="3" stroke-linecap="round"/>`;
  // Filmstrimmel med fem ruter på snora
  s += `<path d="M0 92Q200 128 400 92" fill="none" stroke="#e9ddd0" stroke-width="2" stroke-opacity=".7"/>`;
  [[52, 101, -3, "%"], [118, 108, -1, "x̄"], [282, 108, 1, "≤"], [348, 101, 3, "1,1ˣ"]].forEach(([x, y, v, u]) => { s += `<g transform="rotate(${v} ${x} ${y})">` + r(x - 25, y, 50, 62, "#f6efe4", `stroke="${I}" stroke-width="1.5"`) + r(x - 20, y + 5, 40, 40, "#4a1a2c") + t(x, y + 32, u.length > 2 ? 15 : 22, "#ffd9cf", u) + r(x - 4, y - 7, 8, 14, "#c9a26b", `stroke="${I}" stroke-width="1"`) + `</g>`; });
  // Bordet
  s += r(0, 320, 400, 80, "#6b4630") + r(0, 320, 400, 7, "#8a5d40");
  // Lydbølgen som går over i en graf
  const h = [8, 18, 34, 14, 42, 26, 52, 20, 38, 12, 24, 8]; h.forEach((x, i) => { s += `<path d="M${16 + i * 9} ${262 - x / 2}V${262 + x / 2}" stroke="#ffb4a4" stroke-width="4.5" stroke-linecap="round"/>`; });
  let g = "M124 262"; for (let i = 1; i <= 30; i++) g += `L${n1(124 + i * 8.7)} ${n1(264 - 2 * 1.148 ** i)}`; s += `<path d="${g}" fill="none" stroke="#ffd35c" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>`;
  // Mikrofonen
  s += r(76, 306, 64, 14, I, `rx="4"`) + `<path d="M108 306V262Q108 240 92 236" fill="none" stroke="${I}" stroke-width="7"/><g transform="rotate(-24 84 214)">` + r(62, 176, 44, 72, "#d9d4dc", `rx="22" stroke="${I}" stroke-width="3"`) + [190, 202, 214].map(y => `<path d="M64 ${y}H104" stroke="${I}" stroke-width="2"/>`).join("") + r(60, 224, 48, 8, "#d92d1c", `stroke="${I}" stroke-width="2"`) + `</g>`;
  // Koppen
  s += `<path d="M330 214Q374 210 374 248Q374 288 328 288" fill="none" stroke="${I}" stroke-width="20"/><path d="M330 214Q374 210 374 248Q374 288 328 288" fill="none" stroke="#fbf7ee" stroke-width="13"/><path d="M192 192H336V322Q336 336 322 336H206Q192 336 192 322z" fill="#fbf7ee" stroke="${I}" stroke-width="3.5"/><ellipse cx="264" cy="192" rx="72" ry="11" fill="#3a2418" stroke="${I}" stroke-width="3.5"/>`;
  s += t(264, 236, 20, I, "Podkasten") + t(264, 260, 20, I, "som aldri") + t(264, 284, 20, I, "tar feil") + `<path d="M222 302H306" stroke="#d92d1c" stroke-width="3" stroke-linecap="round"/>`;
  // Den røde pennen på bordet
  s += `<g transform="rotate(-7 210 366)">` + r(128, 358, 150, 15, "#d92d1c", `rx="3" stroke="${I}" stroke-width="2"`) + `<path d="M278 358L300 365.5L278 373z" fill="#f2e2c8" stroke="${I}" stroke-width="2" stroke-linejoin="round"/><path d="M293 363L300 365.5L293 368z" fill="#d92d1c"/></g>`;
  return F.svg(400, 400, `<g clip-path="url(#stk)">${s}</g>`, { alt: "Et mørkerom med rød lampe. På bordet står en mikrofon og en kopp der det står: Podkasten som aldri tar feil. Foran ligger en rød penn, og en lydbølge går over i en graf" }); };

const hj = { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, stang, maskin, stiplet, prikker, akse, kurve, boks, hist, skala, MM, kode, ark, tabell, stolper, O, abc, svar, gg, punkter, DOMMER, penn, kort, paastand, dom, tavle };
bok("matte-2p", { navn: "Matematikk 2P", under: "Stemmer det?", fag: ["matte"], trinn: 12, kurs: "2P", sett: ["matte-2P"], hj, forside,
  om: D`«Lønna mi er doblet, så jeg har fått det dobbelt så bra.» «Halvparten av oss tjener under snittet.» «Det er alltid billigst å betale litt om gangen.» I et gammelt mørkerom under en nedlagt lokalavis sitter fire mennesker og regner på påstander som lytterne sender inn. De begynner med to stempler: *stemmer* og *stemmer ikke*. Det viser seg fort at to ikke er nok.

  Denne boka følger podkasten gjennom en vårsesong, og på veien får du hele faget matematikk 2P: vekst og modeller, lønn, skatt og kroneverdi, lån og kredittkort, likninger og ulikheter, statistikk om virkelige folk og steder, målestokk og arbeidstegninger, og enkle programmer.

  Hver regel blir forklart før den står i ramme, og alle eksemplene viser mellomregningen. Siste kapittel har en full øvingseksamen med løsninger, slik eksamen blir fra våren 2027.`,
  bruk: D`Boka har ni kapitler, og hvert av dem er delt i avsnitt som heter 1A, 1B og så videre. **Eksemplene** er regnet helt ut. Dekk gjerne til løsningen og prøv selv først. **Regelen** i ramme kommer etter begrunnelsen, for det du har skjønt, trenger du ikke pugge. Spørsmål med nummer midt i teksten er der for at du skal tenke før du leser videre.

  Oppgavene har fem nivåer, og du trenger ikke gjøre alle. Begynn der du får til noe, og gå ett nivå opp når det går greit. Skriv alltid mellomregningen. Den viser hvor det eventuelt gikk galt, og det er den du får uttelling for på en prøve. Svarene står bakerst. Står det «for eksempel», finnes det flere riktige svar.

  Gjennom boka følger du podkasten «Stemmer det?». **Podkasten, byen Elvestrand, avisa Elvestrand Blad og alle folkene er oppdiktet, og tallene om dem er det også.** De henger sammen fra første til siste kapittel, så du kan kontrollere dem selv. Tall om Norge, om Vågan kommune og om lønn, skatt, renter og priser er ekte, og de har årstall og kilde. De endrer seg, og derfor viser boka også hvordan du finner de nyeste. Står det ingen kilde, er tallene laget til oppgaven.

  Hvert kapittel tar for seg én påstand. Én påstand handler om podkasten selv, og den får ikke svar før i siste kapittel. Vil du finne svaret før dem, må du følge med på hva folk sier, og på hva de gjør mens andre snakker.

  Du trenger kalkulator i mange av oppgavene. Noen steder viser boka regneark, graftegner og programmer. Da står det hva du skriver, og hva du får, så du kan følge med uten maskin. Fra våren 2027 er eksamen uten datamaskin. Hva det betyr, står i kapittel 9. På skuff.no/skolen finner du flere oppgaver til hvert avsnitt og prøver på hver vanskelighetsgrad.`,
  ord: {
    "algoritme": "Nøyaktig oppskrift, steg for steg, på hvordan noe skal gjøres.",
    "alminnelig inntekt": "Det som er igjen av inntekten når fradragene er trukket fra. I denne boka er personfradraget også trukket fra. Skatten er 22 % av det.",
    "annuitetslån": "Lån der du betaler like mye hver gang. Rentedelen er størst først, og avdraget blir større for hver gang.",
    "arbeidstegning": "Tegning med mål i millimeter og målestokk, så nøyaktig at en annen kan bygge etter den.",
    "avdrag": "Den delen av en innbetaling som gjør gjelda mindre.",
    "avvik": "Forskjellen mellom to verdier, for eksempel mellom en måling og gjennomsnittet.",
    "basisår": "Året en indeks blir sammenlignet med. Da er indeksen 100.",
    "betalingsanmerkning": "Opplysning om at en person ikke har betalt gjelda si. Den kan gjøre det vanskelig å få lån, mobilabonnement og leilighet.",
    "boksplott": "Tegning som viser minste verdi, kvartilene, medianen og største verdi.",
    "bruttolønn": "Lønna før skatt og andre trekk.",
    "budsjett": "Plan for hva du skal tjene og bruke.",
    "dobbeltulikhet": "To ulikheter i én, som $5<x<9$.",
    "effektiv rente": "Hva et lån koster i prosent per år når gebyrer og renter av renter er regnet med.",
    "eksplisitt formel": "Formel som gir tall nummer $n$ direkte, uten at du trenger tallene før.",
    "eksponentiell modell": "Modell der noe endrer seg med like mange prosent hver gang: $f(x)=a\\cdot b^x$.",
    "ekstrapolasjon": "Å bruke en modell utenfor det området der du har målinger.",
    "feilmargin": "Hvor mye et resultat fra et tilfeldig utvalg kan være unna det riktige. Den måles i prosentpoeng.",
    "feriepenger": "Penger du tjener opp ett år og får utbetalt året etter, i stedet for lønn når du har ferie.",
    "flytende rente": "Rente som banken kan endre underveis.",
    "formlike figurer": "Figurer med samme form, men ofte ulik størrelse. Alle lengder er ganget med det samme tallet.",
    "fradrag": "Beløp som trekkes fra inntekten før skatten blir regnet ut.",
    "frafall": "De som var trukket ut til en undersøkelse, men ikke svarte.",
    "frekvens": "Hvor mange ganger en verdi forekommer.",
    "gjennomsnitt": "Summen av alle verdiene delt på antallet.",
    "gruppert materiale": "Data som er samlet i klasser, for eksempel aldersgrupper.",
    "gyldighetsområde": "De verdiene av $x$ som en modell er til å stole på for.",
    "histogram": "Diagram for grupperte data. Arealet av søylene viser hvor mange det er, og høyden er frekvens delt på klassebredde.",
    "hypotenus": "Den lengste siden i en rettvinklet trekant.",
    "innsettingsmetoden": "Å løse et likningssett ved å finne et uttrykk for den ene ukjente og sette det inn i den andre likningen.",
    "inntrinn": "Dybden på et trappetrinn, der du setter foten.",
    "interpolasjon": "Å bruke en modell mellom målinger du har.",
    "kjøpekraft": "Hvor mye du kan kjøpe for pengene dine.",
    "klassemidtpunkt": "Tallet midt i en klasse. Det brukes når du regner ut snittet i et gruppert materiale.",
    "konsumprisindeks": "Forkortes KPI. Viser hvordan prisene på det folk vanligvis kjøper, har endret seg.",
    "korrelasjon": "Sammenheng mellom to størrelser som endrer seg i takt. Den sier ikke at den ene er årsak til den andre.",
    "kredittkort": "Kort der banken betaler først, og du betaler banken etterpå. Betaler du for sent, blir det dyre renter.",
    "kroneverdi": "Hva en krone er verdt sammenlignet med basisåret: $\\frac{100}{\\text{KPI}}$.",
    "kumulativ frekvens": "Hvor mange som har denne verdien eller en lavere.",
    "kvartil": "Kvartilene deler sorterte data i fire like store deler.",
    "kvartilbredde": "Øvre kvartil minus nedre kvartil. Den viser hvor bredt den midterste halvparten ligger.",
    "likning": "Påstand om at to uttrykk er like. Å løse den er å finne de verdiene av den ukjente som gjør den sann.",
    "likningssett": "To eller flere likninger som skal stemme samtidig.",
    "lineær modell": "Modell der noe endrer seg like mye hver gang: $f(x)=ax+b$.",
    "løkke": "Del av et program som gjentas.",
    "løpetid": "Tida det tar å betale ned et lån.",
    "median": "Den midterste verdien når dataene er sortert. Halvparten ligger på hver side.",
    "minstefradrag": "Fradrag som alle med lønn får automatisk.",
    "moteksempel": "Ett eksempel som viser at en påstand er gal.",
    "målestokk": "Forholdet mellom en lengde på tegningen og den samme lengden i virkeligheten.",
    "nettolønn": "Det du får utbetalt etter skatt og andre trekk.",
    "nominell lønn": "Lønna i kroner, uten å ta hensyn til prisene.",
    "nominell rente": "Renta uten gebyrer og renter av renter.",
    "opptrinn": "Høyden på et trappetrinn.",
    "overslag": "Rask utregning med runde tall, for å se omtrent hva svaret skal bli.",
    "overtid": "Arbeid ut over vanlig arbeidstid. Loven krever minst 40 % tillegg.",
    "populasjon": "Alle du vil vite noe om i en undersøkelse.",
    "potensmodell": "Modell på formen $f(x)=a\\cdot x^b$.",
    "prosentpoeng": "Forskjellen mellom to prosenttall.",
    "reallønn": "Lønna målt i hva du kan kjøpe for den: $\\frac{\\text{lønn}\\cdot 100}{\\text{KPI}}$.",
    "regresjon": "Å la en datamaskin finne den modellen som passer best til målingene.",
    "rekursiv": "En rekursiv beskrivelse forteller hvordan du kommer fra ett tall til det neste.",
    "relativ frekvens": "Andelen som har en verdi, altså frekvensen delt på antallet.",
    "rentefritt": "Uten rente. Du betaler akkurat det du har lånt.",
    "representativt utvalg": "Utvalg som ligner på hele populasjonen i det som betyr noe for spørsmålet.",
    "riss": "Tegning av en ting sett fra én side, for eksempel ovenfra eller forfra.",
    "sensor": "Person som er med på å sette karakteren på en eksamen.",
    "sentralmål": "Tall som sier hvor midten er: gjennomsnitt, median eller typetall.",
    "serielån": "Lån der avdraget er like stort hver gang. Da blir innbetalingene mindre og mindre.",
    "spredningsmål": "Tall som sier hvor mye dataene spriker, for eksempel standardavvik og kvartilbredde.",
    "standardavvik": "Mål for hvor langt verdiene vanligvis ligger fra gjennomsnittet.",
    "terminbeløp": "Det du betaler på et lån hver gang: rente, avdrag og gebyr.",
    "trinnskatt": "Skatt av den delen av lønna som ligger over bestemte grenser. Prosenten øker for hvert trinn.",
    "trygdeavgift": "Avgift av lønna som går til folketrygden.",
    "typetall": "Den verdien det er flest av.",
    "ulikhet": "Påstand om at noe er mindre eller større enn noe annet, som $3x+2<14$.",
    "uteligger": "Verdi som ligger langt unna alle de andre.",
    "utvalg": "De du faktisk får svar fra i en undersøkelse.",
    "variabel": "Bokstav eller navn som står for et tall. I et program kan verdien endre seg underveis.",
    "varians": "Gjennomsnittet av kvadratene av avvikene. Kvadratroten av den er standardavviket.",
    "variasjonsbredde": "Største verdi minus minste verdi.",
    "vekstfaktor": "Tallet du ganger med når noe endrer seg med en bestemt prosent. 8 % økning gir 1,08."
  }
}, () => [
/* ============================================================ Kapittel 1 */
{ navn: "Vekst og modeller", laer: [
    "Regne med vekstfaktor framover og bakover, også når endringene er ulike",
    "Finne den gjennomsnittlige endringen i prosent per periode",
    "Kjenne igjen lineære modeller, eksponentielle modeller og potensmodeller, og finne formelen",
    "Regne en modell steg for steg når det skjer to ting samtidig",
    "Avgjøre hvor langt en modell gjelder, og hvor mye den bommer"],
  inn: [D`Under de gamle lokalene til Elvestrand Blad ligger et mørkerom. Her fremkalte avisfotografene film helt til kameraene ble digitale. I 2021 ble avisa lagt ned. Nå er mørkerommet studio, for det er det stilleste rommet i byen. Den røde lampa over døra virker ennå. Når den lyser, tar de opp.

    Tre stykker lager podkasten *Stemmer det?* Lytterne sender inn en påstand med et tall i, laget regner, og til slutt får påstanden et stempel. Det finnes to av dem: STEMMER og STEMMER IKKE. Tarjei (44) er tømrer og snakker mest. Nasrin (20) er lærling på et regnskapskontor og regner mest. Jon Isak (17) går i VG2, har 2P og styrer lyden.

    Torsdag 8. januar 2026 planla de vårsesongen. To ting lå på bordet. Den ene var noe Tarjei hadde sagt i den siste episoden før jul:`,
    { f: paastand(1) },
    D`Den andre var en eske med 48 kopper som Tarjei hadde fått trykt uten å spørre noen. På alle sammen sto det *Podkasten som aldri tar feil*. Én av dem sto alt i vinduet hos bakeren.

    Så banket det på. Utenfor sto en dame i syttiårene med et ark i hånda. «Jeg ville sende det i posten», sa hun, «men dere har ikke postkasse.» På arket sto det med rød penn: *Det står på koppen at dere aldri tar feil. Stemmer det?*

    Hun het Eldbjørg. Hun hadde vært korrekturleser i avisa i 34 år, altså den som leste alt før det ble trykt og rettet det som var galt.

    «Vi har ikke rettet en eneste ting i hele høst», sa Tarjei.

    «Nei», sa Eldbjørg. «Det har dere ikke.» Hun satte seg på den ledige stolen, fant fram en liten bok fra veska og ble sittende.`,
    D`Spørsmålet om koppen får svar i den siste episoden. Først må de lære å undersøke en påstand. I dette kapittelet begynner vi med det som oftest går galt når noen spår framtida: prosent som gjentar seg.`],
  del: [
/* ---------------------------------------------------------------- 1A */
  { navn: "Vekstfaktor", ferd: ["m12p-vekst"], antall: [1, 1, 0, 1, 0], inn: [
      D`Øker en pris med 10 %, betaler du alt du betalte før (100 %), og 10 % til. Det er 110 %, eller 1,10 ganger så mye. Synker prisen med 15 %, er det 85 % igjen, og du betaler 0,85 ganger så mye. Tallet vi ganger med, heter **vekstfaktoren**. Den er større enn 1 når noe vokser, og mindre enn 1 når noe minker.`,
      { tab: [["Endring", "Det du har igjen", "Vekstfaktor"], ["10 % opp", "110 %", "1,10"], ["3,3 % opp", "103,3 %", "1,033"], ["15 % ned", "85 %", "0,85"], ["0,5 % ned", "99,5 %", "0,995"], ["100 % opp", "200 %", "2"]], t: "Hundre prosent opp er en dobling. Hundre prosent ned er ingenting igjen." },
      { regel: D`$$\text{vekstfaktor}=1+\frac{p}{100}\quad\text{når noe øker med }p\,\%$$

        $$\text{vekstfaktor}=1-\frac{p}{100}\quad\text{når noe minker med }p\,\%$$

        Ny verdi er gammel verdi **ganger** vekstfaktoren. Gammel verdi er ny verdi **delt på** vekstfaktoren.`, navn: "Vekstfaktor" },
      { eks: D`Finn prisene: a) Husleia på 8 500 kr øker med 3,3 %. Hva blir den nye? b) En jakke koster 1 020 kr etter 15 % avslag. Hva kostet den før?`, los: [
        D`a) Vekstfaktoren er $1+\frac{3,3}{100}=1,033$. Den nye husleia er $8\,500\cdot 1,033=8\,780,50$ kr.`,
        D`b) Vekstfaktoren er 0,85, og $\text{før}\cdot 0,85=1\,020$. Da er $\text{før}=\frac{1\,020}{0,85}=1\,200$ kr.`,
        D`Kontroll av b): 15 % av 1 200 kr er 180 kr, og $1\,200-180=1\,020$ kr.`] },
      { feil: D`Jakka koster 1 020 kr etter 15 % avslag. 15 % av 1 020 er 153, så den kostet 1 173 kr.`, rett: D`Avslaget ble regnet av den *gamle* prisen, ikke av den nye. Skal du bakover, deler du på vekstfaktoren.` },
      D`### Prosent eller prosentpoeng?
      I oktober 2021 var renta på nye boliglån 1,86 % i snitt. I oktober 2023 var den 5,46 % (kilde: SSB). Hvor mye steg den? Trekker vi fra, får vi $5,46-1,86=3,60$. Det er forskjellen mellom to prosenttall, og den måles i **prosentpoeng**. Vil vi vite hvor mange *prosent* renta økte, deler vi: $\frac{5,46}{1,86}\approx 2,94$. Renta økte altså med 194 %. Den ble nesten tredoblet.

      Begge svarene er riktige, men de sier hver sin ting. Skriver noen at renta økte med 3,6 %, er det galt. Da skulle den bare ha steget til 1,93 %.`,
      D`### Prosent på prosent
      Tilbake i mørkerommet. Jon Isak hadde tallene fra høsten: 520 nedlastinger av første episode, og 1 013 av den åttende. «Ti prosent sju ganger», sa Tarjei. «Sytti prosent mer på én høst.»

      Eldbjørg skrev noe i den lille boka si.

      Nasrin tok kalkulatoren. For hver episode ble tallet omtrent 1,1 ganger så stort, og den neste økningen regnes av det *nye*, større tallet. Da må faktorene ganges:

      $$1,1\cdot 1,1\cdot 1,1\cdot 1,1\cdot 1,1\cdot 1,1\cdot 1,1=1,1^7\approx 1,949$$

      Det er 94,9 % mer, ikke 70 %. Nesten en dobling.`,
      { f: stang([{ navn: "Start", d: [[200, "200 kr", "bla"]] }, { navn: "20 % opp", d: [[200, "200 kr", "bla"], [40, "40", "oransje"]] }, { navn: "20 % ned", d: [[192, "192 kr", "bla"], [48, "48", "none"]] }], { b: 470, hele: 250, alt: "Tre stenger. Start: 200 kr. 20 prosent opp: 200 pluss 40 kr. 20 prosent ned: 48 kr forsvinner av 240 kr, og det er 192 kr igjen" }), t: D`20 % opp og så 20 % ned gir ikke det du begynte med. Nedgangen regnes av 240 kr, og derfor er den større enn økningen.` },
      { regel: D`Når noe endrer seg med prosent flere ganger, **ganger** du vekstfaktorene. Er de like, blir det en potens:

        $$\text{ny verdi}=\text{gammel verdi}\cdot b^n$$

        der $b$ er vekstfaktoren og $n$ er antall perioder.`, navn: "Flere perioder" },
      { eks: D`Strømregninga steg med 40 % det ene året og sank med 40 % det neste. Hvor mye endret den seg i alt?`, los: [
        D`Vekstfaktorene er 1,40 og 0,60.`,
        D`Samlet vekstfaktor: $1,40\cdot 0,60=0,84$.`,
        D`Det er 84 % igjen. Regninga er 16 % lavere enn før det hele begynte, ikke den samme.`] },
      D`### Den gjennomsnittlige endringen
      Fra 520 til 1 013 nedlastinger er det sju steg. Økningen var ikke helt lik hver gang: 10,6 %, 9,0 %, 10,7 % og så videre. Hvilken *fast* vekstfaktor ville gitt samme resultat? Kall den $b$. Da er

      $$520\cdot b^7=1\,013\qquad\text{og}\qquad b^7=\frac{1\,013}{520}\approx 1,948$$

      Vi leter etter tallet som ganget med seg selv sju ganger blir 1,948. Det er sjuenderota: $b=\sqrt[7]{1,948}\approx 1,100$. Den gjennomsnittlige veksten var 10,0 % per episode. Så langt har Tarjei rett.`,
      { regel: D`Går en verdi fra $A$ til $B$ på $n$ perioder, er den gjennomsnittlige vekstfaktoren

        $$b=\sqrt[n]{\frac{B}{A}}$$

        Du kan *ikke* dele den samlede prosenten på antall perioder.`, navn: "Gjennomsnittlig vekst" },
      { eks: D`Vågan kommune i Lofoten hadde 9 023 innbyggere 1. januar 2010 og 9 905 innbyggere 1. januar 2026 (kilde: SSB). Hvor mange prosent vokste folketallet med i året i gjennomsnitt?`, los: [
        D`Samlet vekstfaktor: $\frac{9\,905}{9\,023}\approx 1,0978$. Kommunen vokste med 9,8 % i alt.`,
        D`Det er 16 år: $b=\sqrt[16]{1,0978}\approx 1,00585$.`,
        D`Veksten var omtrent 0,6 % i året.`,
        D`På kalkulatoren kan du bruke $1,0978^{\frac{1}{16}}$ hvis du ikke finner tasten for høyere røtter. Husk parentes rundt brøken i eksponenten.`] },
      { eks: D`Husleia er 11 200 kr. Den er satt opp med 4 % hvert av de tre siste årene. Hva var den for tre år siden?`, los: [
        D`Kall den gamle husleia $x$. Da er $x\cdot 1,04^3=11\,200$.`,
        D`$x=\frac{11\,200}{1,04^3}\approx\frac{11\,200}{1,124864}\approx 9\,957$ kr.`,
        D`Trekker du 4 % fra tre ganger, får du 9 909 kr. Det er nesten riktig, og det er nettopp derfor feilen er lett å overse.`] },
      { tenk: D`En aksje synker med 50 %. Hvor mange prosent må den stige for å komme tilbake til der den var?`, svar: D`100 %. Etter fallet er vekstfaktoren 0,5, og $0,5\cdot 2=1$. Den må dobles.` }
    ], oppg: [
      O(1, D`Skriv vekstfaktoren: a) 7 % økning b) 22 % nedgang c) 1,5 % økning d) 60 % nedgang`, D`a) 1,07 b) 0,78 c) 1,015 d) 0,40`),
      O(1, D`Hvor mange prosent er endringen når vekstfaktoren er: a) 1,35 b) 0,92 c) 1,004 d) 3?`, D`a) 35 % opp b) 8 % ned c) 0,4 % opp d) 200 % opp`),
      O(2, D`En sykkel koster 6 400 kr og settes ned med 25 %. Uka etter settes den ned med 10 % til. Hva koster den da, og hvor mange prosent er den satt ned i alt?`, D`$6\,400\cdot 0,75\cdot 0,90=4\,320$ kr. $0,75\cdot 0,90=0,675$, så den er satt ned 32,5 %.`),
      O(2, D`Boliglånsrenta gikk fra 5,53 % i oktober 2024 til 5,10 % i oktober 2025 (kilde: SSB). Hvor mange prosentpoeng sank den, og hvor mange prosent?`, D`0,43 prosentpoeng. $\frac{5,10}{5,53}\approx 0,922$, så den sank med 7,8 %.`),
      O(3, D`En kommune går fra 4 200 til 3 780 innbyggere på 9 år. Finn den gjennomsnittlige årlige endringen i prosent.`, D`$\sqrt[9]{\frac{3\,780}{4\,200}}=\sqrt[9]{0,9}\approx 0,9884$. Omtrent 1,2 % ned i året.`),
      O(3, D`En bruktbil er verdt 148 000 kr. Den har tapt 14 % av verdien hvert år i fire år. Hva var den verdt for fire år siden?`, D`$\frac{148\,000}{0,86^4}\approx\frac{148\,000}{0,547}\approx 270\,600$ kr.`),
      O(4, D`En butikk setter først opp alle prisene med 25 % og holder så «25 % på alt». Hva er kundenes egentlige avslag? Hvor stort måtte avslaget vært for å komme tilbake til den gamle prisen?`, D`$1,25\cdot 0,75=0,9375$. Avslaget er 6,25 %. For å komme tilbake må faktoren være $\frac{1}{1,25}=0,80$, altså 20 % avslag.`),
      O(4, D`Prisen på en vare steg med 12 %, 3 % og 6 % tre år på rad. Finn den samlede økningen i prosent og den gjennomsnittlige per år. Forklar hvorfor gjennomsnittet ikke er helt 7 %.`, D`$1,12\cdot 1,03\cdot 1,06\approx 1,2228$, altså 22,3 %. $\sqrt[3]{1,2228}\approx 1,0693$, altså 6,9 % i året. Prosentene regnes av ulike tall, så de kan ikke legges sammen og deles på tre.`),
      O(5, D`Noe øker med $p$ % og minker så med $p$ %. Vis at den samlede vekstfaktoren er $1-\left(\frac{p}{100}\right)^2$, og forklar hva det betyr.`, D`Med $k=\frac{p}{100}$ er faktoren $(1+k)(1-k)=1-k^2$. Den er alltid mindre enn 1, så du ender alltid lavere enn du begynte. Er $p=20$, er faktoren $1-0,04=0,96$.`)
    ] },
/* ---------------------------------------------------------------- 1B */
  { navn: "Tre slags modeller", ferd: ["m12p-modell"], antall: 1, inn: [
      D`En **modell** er en forenkling av noe virkelig: en formel, en graf eller en tabell som oppfører seg omtrent som det vi vil forstå. I dette kapittelet er modellene funksjoner. Du setter inn et tall for $x$, for eksempel antall uker, og får ut et tall, for eksempel antall nedlastinger. Tre typer går igjen så ofte at det lønner seg å kjenne dem på gangen.`,
      { rad: [
        { f: graf({ x: [0, 6], y: [0, 12], b: 230, h: 200, steg: 2, stegY: 4, f: [{ f: x => 1.5 * x + 2, farge: "bla" }] }), t: D`**Lineær:** $y=ax+b$` },
        { f: graf({ x: [0, 6], y: [0, 12], b: 230, h: 200, steg: 2, stegY: 4, f: [{ f: x => 1.35 ** x * 2, farge: "oransje" }] }), t: D`**Eksponentiell:** $y=a\cdot b^x$` },
        { f: graf({ x: [0, 6], y: [0, 12], b: 230, h: 200, steg: 2, stegY: 4, f: [{ f: x => .3 * x * x, farge: "gronn" }] }), t: D`**Potens:** $y=a\cdot x^b$` }
      ] },
      D`- I en **lineær** modell øker $y$ med *like mye* hver gang $x$ øker med 1. Eksempel: 48 kopper koster 890 kr i oppstart og 68 kr per kopp, $K(x)=68x+890$.
      - I en **eksponentiell** modell øker $y$ med *like mange prosent* hver gang $x$ øker med 1. $a$ er startverdien, og $b$ er vekstfaktoren.
      - I en **potensmodell** ganges $y$ med det samme tallet hver gang $x$ blir *dobbelt så stor*. Bremselengden til en bil er slik: Dobbel fart gir fire ganger så lang bremselengde, for $2^2=4$.

      Legg merke til forskjellen på de to siste. I $2^x$ står $x$ oppe. I $x^2$ står $x$ nede. Det ser ut som en detalj, men $2^{20}$ er over en million, og $20^2$ er 400.

      ### Hvordan ser vi hvilken det er?
      Regn ut to ting for hvert steg: hvor mye tallet økte, og hvor mange prosent det økte. Slik så høsten ut for podkasten:`,
      { tab: [["Episode", "Nedlastinger", "Økning", "Prosent"], ["1", "520", "", ""], ["2", "575", "55", "10,6"], ["3", "627", "52", "9,0"], ["4", "694", "67", "10,7"], ["5", "760", "66", "9,5"], ["6", "842", "82", "10,8"], ["7", "921", "79", "9,4"], ["8", "1 013", "92", "10,0"]], t: "Nedlastinger de to første ukene for hver episode, høsten 2025." },
      D`Økningen blir større og større, fra rundt 50 til rundt 90. Prosenten holder seg rundt 10. Da passer en eksponentiell modell best. Hadde økningen vært omtrent like stor hver gang, ville vi valgt en lineær.`,
      { regel: D`- Like stor økning i **antall**: lineær.
        - Like stor økning i **prosent**: eksponentiell.
        - Dobbelt så stor $x$ gir alltid like mange **ganger** så stor $y$: potens.

        Virkelige tall går aldri helt opp. «Omtrent like» er godt nok.`, navn: "Velge modelltype" },
      { eks: D`Lag en eksponentiell modell for nedlastingene, og bruk den til å spå episode 9. La $x$ være antall episoder etter den første.`, los: [
        D`Startverdien er $a=520$, for den første episoden har $x=0$.`,
        D`Vekstfaktoren fant vi i forrige avsnitt: $b\approx 1,10$. Modellen er $f(x)=520\cdot 1,1^x$.`,
        D`Kontroll: $f(7)=520\cdot 1,1^7\approx 1\,013$. Det stemmer med episode 8.`,
        D`Episode 9 har $x=8$: $f(8)=520\cdot 1,1^8\approx 1\,115$ nedlastinger.`] },
      { feil: D`Episode 8 må ha $x=8$.`, rett: D`Det kommer an på hva $x$ er. Her er $x$ antall episoder *etter den første*, og da har episode 8 $x=7$. Skriv alltid ned hva $x$ betyr før du regner. Denne feilen er så vanlig at den har et eget navn: gjerdestolpefeilen. Et gjerde med åtte stolper har bare sju mellomrom.` },
      { eks: D`En episode blir lastet ned mest den første dagen. Etter episode 8 så dagene slik ut: 356, 231, 150, 98, 64. Finn en modell ut fra den første og den tredje dagen.`, los: [
        D`La $x$ være antall dager etter den første. Da er $a=356$, og $356\cdot b^2=150$.`,
        D`$b^2=\frac{150}{356}\approx 0,4213$, så $b=\sqrt{0,4213}\approx 0,65$.`,
        D`Modellen er $g(x)=356\cdot 0,65^x$. Nedlastingene synker med 35 % hver dag.`,
        D`Kontroll med den femte dagen: $g(4)=356\cdot 0,65^4\approx 64$. Det stemmer.`] },
      { eks: D`Bremselengden på tørr asfalt er omtrent 8 meter i 40 km/h, og den er proporsjonal med *kvadratet* av farten. Finn modellen, og bruk den til å regne ut bremselengden i 80 km/h.`, los: [
        D`Potensmodellen er $s(v)=a\cdot v^2$.`,
        D`Sett inn det vi vet: $a\cdot 40^2=8$. Da er $a=\frac{8}{1\,600}=0,005$.`,
        D`$s(80)=0,005\cdot 80^2=0,005\cdot 6\,400=32$ meter.`,
        D`Dobbel fart ga fire ganger så lang bremselengde: $8\cdot 4=32$.`] },
      D`### Regresjon
      Med mange målinger lar vi helst et digitalt verktøy finne formelen. Det heter **regresjon**: Verktøyet prøver seg fram til den grafen av en bestemt type som samlet ligger nærmest punktene. I GeoGebra legger du punktene i en liste, her kalt L1, og velger type selv.`,
      { f: gg([["RegLin(L1)", "$h(x)=70,1x+498,5$"], ["RegEksp(L1)", "$g(x)=520,6\\cdot 1,1^x$"], ["h(7)", "$989$"], ["g(7)", "$1\\,014$"]]), t: "Verktøyet svarer på begge. Det sier ikke fra om at den ene er et dårlig valg." },
      { f: graf({ x: [0, 17], y: [0, 2500], b: 460, h: 280, steg: 2, stegY: 500, xnavn: "x", ynavn: "nedlastinger", f: [{ f: x => 520.6 * 1.0999 ** x, navn: "eksponentiell", navnX: 11.4, ved: 1, farge: "oransje" }, { f: x => 70.14 * x + 498.5, navn: "lineær", navnX: 14.5, ved: -1, farge: "bla" }], punkt: punkter([[0, 520], [1, 575], [2, 627], [3, 694], [4, 760], [5, 842], [6, 921], [7, 1013]], "rod") }), t: "Så lenge vi har målinger, er de to modellene nesten like gode. Etterpå skiller de lag." },
      D`For $x=7$ er det bare 25 nedlastinger mellom de to modellene. For $x=16$ gir den lineære 1 621 og den eksponentielle 2 389. Og for $x=98$, som er 91 episoder etter den åttende, gir den ene 7 400 og den andre nesten 5,9 millioner. Valget av modelltype betyr altså lite nå og alt senere. Derfor er det du som må velge, og verktøyet kan ikke gjøre det for deg.`,
      { tenk: D`Et gullsmykke veier 4 gram når det er 1 cm langt. Et som har samme form og er dobbelt så langt, veier 32 gram. Hvilken modelltype er det?`, svar: D`En potensmodell. Dobbel lengde gir 8 ganger så stor vekt, og $8=2^3$, så modellen er $m(x)=4\cdot x^3$.` }
    ], oppg: [
      O(1, D`Er modellen lineær, eksponentiell eller en potensmodell? a) $y=3x^2$ b) $y=3\cdot 2^x$ c) $y=3-2x$ d) $y=0,9^x$`, D`a) potens b) eksponentiell c) lineær d) eksponentiell`),
      O(1, D`Et treningssenter tar 299 kr i innmelding og 389 kr i måneden. Lag en modell for hva $x$ måneder koster.`, D`$K(x)=389x+299$`),
      O(2, D`Hvilken type passer? A: 40, 46, 52, 58. B: 40, 46, 52,9, 60,8.`, D`A øker med 6 hver gang: lineær. B øker med 15 % hver gang: eksponentiell.`),
      O(2, D`En bil koster 360 000 kr og taper 16 % av verdien hvert år. a) Lag en modell. b) Hva er den verdt etter 5 år?`, D`a) $V(x)=360\,000\cdot 0,84^x$ b) $V(5)\approx 150\,600$ kr`),
      O(3, D`En bakteriekultur vokser eksponentielt. Ved start er det 2 000 bakterier, og etter 3 timer er det 9 826. Finn vekstfaktoren per time og modellen.`, D`$b^3=\frac{9\,826}{2\,000}=4,913$ og $b=\sqrt[3]{4,913}=1,7$. $N(x)=2\,000\cdot 1,7^x$.`),
      O(3, D`En rund pizza med diameter 30 cm trenger 180 gram ost. Osten er proporsjonal med kvadratet av diameteren. Hvor mye ost trengs til en pizza på 40 cm?`, D`$a=\frac{180}{900}=0,2$, og $0,2\cdot 40^2=320$ gram.`),
      O(4, D`En plante var 12 cm høy ved start og 18 cm etter to uker. a) Lag en lineær og en eksponentiell modell. b) Hva sier hver av dem etter 4 uker? c) Etter 10 uker? d) Hvilken ville du brukt?`, D`a) $L(x)=3x+12$. $b^2=1,5$ gir $b\approx 1,225$ og $E(x)=12\cdot 1,225^x$. b) 24 cm og 27 cm. c) 42 cm og omtrent 91 cm. d) To målinger er for lite til å velge. For en vanlig plante er 91 cm etter 10 uker mindre rimelig, men det kommer an på arten.`),
      O(5, D`Du får vite at $y$ er 10 når $x=1$, og 40 når $x=2$. Lag én modell av hver type som passer. Hva sier de tre modellene når $x=4$?`, D`Lineær: $y=30x-20$ gir 100. Eksponentiell: $b=4$ og $a=\frac{10}{4}=2,5$, så $y=2,5\cdot 4^x$ gir 640. Potens: $y=10x^2$ gir 160.`)
    ] },
/* ---------------------------------------------------------------- 1C */
  { navn: "Steg for steg", ferd: ["m12p-steg"], antall: [1, 1, 1, 1, 0], inn: [
      D`Noen ganger skjer det to ting på en gang. Podkasten har støttemedlemmer som betaler 49 kr i måneden. Ved nyttår var det 60 av dem. Hver måned slutter omtrent 5 %, og 8 nye kommer til. Hvor mange er det om et år?

      Ingen av modellene fra forrige avsnitt passer. Den eksponentielle kan ta de 5 prosentene, og den lineære kan ta de 8 nye, men ikke begge samtidig. Løsningen er å la være å lete etter én formel. Vi regner én måned om gangen.`,
      { f: svg(500, 118, R(4, 34, 112, 50, "bla", { r: 4 }) + F.tx(60, 65, "forrige", { s: 17 }) + L(118, 59, 162, 59, { pil: true, b: 2.4 }) + R(166, 34, 84, 50, "oransje", { r: 4 }) + F.tx(208, 65, "· 0,95", { s: 17 }) + L(252, 59, 284, 59, { pil: true, b: 2.4 }) + R(288, 34, 70, 50, "gronn", { r: 4 }) + F.tx(323, 65, "+ 8", { s: 17 }) + L(360, 59, 398, 59, { pil: true, b: 2.4 }) + R(402, 34, 92, 50, "bla", { r: 4 }) + F.tx(448, 65, "neste", { s: 17 }) + P("M448 86V106H60V90", "none", { w: 2 }) + P("M54 97L60 88L66 97", "none", { w: 2 }) + F.tx(254, 24, "5 % slutter, så kommer 8 nye", { s: 16, v: 500 }), "Fra forrige verdi ganges det med 0,95, så legges det til 8, og det blir neste verdi. Den blir forrige verdi i neste runde", 560), t: "Det som kommer ut, går inn igjen i neste runde." },
      { eks: D`Regn ut antall støttemedlemmer etter én, to og tre måneder.`, los: [
        D`Etter én måned: $60\cdot 0,95+8=57+8=65$.`,
        D`Etter to: $65\cdot 0,95+8=61,75+8=69,75\approx 70$.`,
        D`Etter tre: $69,75\cdot 0,95+8\approx 74,3$, altså 74.`,
        D`Rund av når du svarer, men regn videre med det tallet du har på kalkulatoren.`] },
      { regel: D`$$\text{ny verdi}=\text{gammel verdi}\cdot\text{vekstfaktor}\pm\text{fast endring}$$

        Regelen er den samme i hver runde. Det er bare den gamle verdien som er ny.`, navn: "En stegvis modell" },
      D`### Regnearket gjør det samme
      Tolv runder for hånd er kjedelig, og kjedelig arbeid gir feil. I et regneark skriver du regelen én gang i B3 og kopierer den nedover. Da peker den alltid på cella rett over seg.`,
      { f: ark([["Måned", "Medlemmer"], ["0", "60"], ["1", "=B2*0,95+8"], ["2", "=B3*0,95+8"], ["3", "=B4*0,95+8"]], ["B3"]), t: "Formlene, ikke svarene. Etter 12 måneder viser regnearket 106,0." },
      D`Vil du kunne prøve ulike tall, legger du dem i egne celler, for eksempel 0,95 i E1 og 8 i E2, og skriver =B2*$E$1+$E$2. Dollartegnene låser cellene, så de ikke flytter seg når formelen kopieres. Det er samme måte som du brukte i 1P.

      ### Når står det stille?
      Etter ett år er det 106 medlemmer, etter to år 131 og etter tre år 144. Det går saktere og saktere. Hvorfor? Jo flere medlemmer, jo flere er de 5 prosentene som slutter. Til slutt slutter like mange som det kommer til:

      $$0,05\cdot x=8\qquad\text{gir}\qquad x=\frac{8}{0,05}=160$$

      Ved 160 medlemmer slutter 8 og kommer 8. Tallet kan ikke vokse forbi det, uansett hvor lenge de holder på, så lenge de to tallene er de samme.`,
      { f: kurve([["fra 60", Array.from({ length: 13 }, (_, i) => [i * 4, 160 - 100 * .95 ** (i * 4)]), "bla"], ["fra 240", Array.from({ length: 13 }, (_, i) => [i * 4, 160 + 80 * .95 ** (i * 4)]), "oransje"]], { x: [0, 48], y: [0, 250], steg: 12, stegY: 50, b: 460, h: 250, enhet: "medlemmer", visX: t => t + " mnd" }), t: "Begynner de over 160, synker tallet. Begynner de under, stiger det. Begge nærmer seg 160." },
      { eks: D`I Storvatnet ved Elvestrand er det 2 400 ørreter. Bestanden vokser med 8 % i året, og jeger- og fiskerforeningen vil selge fiskekort slik at det blir tatt opp like mange hvert år. a) Hva skjer hvis de tar opp 260? b) Hvor mange kan de ta opp uten at bestanden synker?`, los: [
        D`a) Etter ett år: $2\,400\cdot 1,08-260=2\,332$. Etter to: $2\,332\cdot 1,08-260\approx 2\,259$. Bestanden synker, og den synker mer for hvert år: først med 68, så med 73.`,
        D`Etter 12 år er den på 1 110. Da er veksten bare 89 fisk i året, og de tar fortsatt 260.`,
        D`b) Uttaket må være like stort som veksten: $2\,400\cdot 0,08=192$.`,
        D`Kontroll: $2\,400\cdot 1,08-192=2\,592-192=2\,400$.`] },
      { feil: D`$(60+8)\cdot 0,95=64,6$, så det er det samme som $60\cdot 0,95+8=65$.`, rett: D`Nesten, men ikke helt. I den første rekkefølgen er de 8 nye med blant dem som kan slutte den samme måneden. Les hva som skjer først, og regn i den rekkefølgen. Ved lån, der renta er stor, kan rekkefølgen bety mye.` },
      { gjor: D`Mål hvor varm en kopp te er rett etter at du har helt den opp, og hvert femte minutt i en halv time. Trekk romtemperaturen fra hvert tall. Hvor mange prosent er igjen av forskjellen for hvert femte minutt? Lag en stegvis modell, og se hvor godt den treffer etter 40 minutter.`, navn: "Te i kulda" }
    ], oppg: [
      O(1, D`Du har 2 000 kr på en konto uten rente. Hver måned kommer det inn 350 kr. Skriv de fire første månedene som en rekke tall. Hvilken type modell er det?`, D`2 350, 2 700, 3 050, 3 400. Det er en lineær modell, for det er ingen prosent med.`),
      O(2, D`En koloni har 300 maur. Antallet øker med 20 % i uka, men 45 blir tatt av en fugl hver uke. Finn antallet etter tre uker.`, D`$300\cdot 1,2-45=315$, $315\cdot 1,2-45=333$, $333\cdot 1,2-45=354,6\approx 355$.`),
      O(2, D`Hva er regelen, i ord og tall, når formelen i et regneark er =B7*0,88+20?`, D`Tallet synker med 12 % og får så 20 til i hver runde.`),
      O(3, D`En skog har 1 500 trær av en art. Hvert år dør 10 %, og det plantes 100 nye. a) Hvor mange er det etter tre år? b) Hvor mange blir det til slutt?`, D`a) 1 450, 1 405, 1 364,5, altså 1 364 eller 1 365. b) $0,10x=100$ gir 1 000 trær.`),
      O(3, D`I et basseng forsvinner 30 % av kloren hvert døgn. Hver morgen tilsettes 60 gram. Bassenget er uten klor den første morgenen før de tilsetter. Hvor mye er det rett etter påfylling dag 1, 2, 3 og 4?`, D`Dag 1: 60 g. Dag 2: $60\cdot 0,7+60=102$ g. Dag 3: $102\cdot 0,7+60=131,4$ g. Dag 4: 152 g (151,98).`),
      O(4, D`Podkasten vil ha 200 støttemedlemmer til slutt, ikke 160. a) Hvor mange nye må de få hver måned hvis 5 % slutter? b) Hvor mange prosent kan slutte hvis det kommer 8 nye? c) Hvilken av de to tror du er lettest å få til? Begrunn.`, D`a) $0,05\cdot 200=10$ nye. b) $\frac{8}{200}=0,04=4\,\%$. c) Her er flere svar riktige. For eksempel: Det er ofte lettere å beholde noen som alt er med, enn å finne to nye hver måned.`),
      O(5, D`Lag en egen stegvis modell med en prosentvis nedgang og en fast økning. Velg tallene slik at det stopper på nøyaktig 500. Vis at det stemmer.`, D`For eksempel 4 % ned og 20 opp: $0,04\cdot 500=20$, og $500\cdot 0,96+20=480+20=500$. Alle par der den faste økningen er prosenten av 500, er riktige.`)
    ] },
/* ---------------------------------------------------------------- 1D */
  { navn: "Hvor langt gjelder den?", ferd: ["m12p-gyldighet"], antall: [1, 1, 1, 0, 1], inn: [
      D`En tønne med 200 liter vann tømmes med 8 liter i minuttet. Modellen er $V(x)=200-8x$. Etter 25 minutter er tønna tom. Etter 30 minutter sier modellen at det er $-40$ liter i den. Formelen har ikke regnet feil. Vi har brukt den på et sted der den ikke gjelder.

      De $x$-verdiene modellen gir fornuftige svar for, kalles **gyldighetsområdet**. Her er det $0\le x\le 25$. Det står aldri i formelen selv. Du må tenke deg til det.`,
      { regel: D`- Bruker du modellen **mellom** målingene, **interpolerer** du. Det går oftest bra.
        - Bruker du den **utenfor** målingene, **ekstrapolerer** du. Det blir mer usikkert jo lenger ut du går.
        - **Avviket** er forskjellen mellom det modellen sier, og det som ble målt.`, navn: "Tre ord om modeller" },
      { f: graf({ x: [0, 17], y: [0, 2500], b: 460, h: 280, steg: 2, stegY: 500, xnavn: "x", ynavn: "nedlastinger", f: [{ f: x => 520 * 1.1 ** x, fra: 0, til: 7, farge: "bla" }, { f: x => 520 * 1.1 ** x, fra: 7, til: 16.5, farge: "bla", stiplet: true }], punkt: punkter([[0, 520], [1, 575], [2, 627], [3, 694], [4, 760], [5, 842], [6, 921], [7, 1013]], "rod") }, M => R(M.X(0), M.Y(2500), M.X(7) - M.X(0), M.Y(0) - M.Y(2500), "gronn", { o: .1, w: 0 }) + tx(M.X(3.5), M.Y(2200), "målt", { s: 16, f: "gronn" }) + tx(M.X(11), M.Y(2200), "gjettet", { s: 16, f: "graa" })), t: D`Til venstre har vi målinger. Til høyre har vi bare formelen $f(x)=520\cdot 1,1^x$.` },
      { eks: D`Vårsesongen begynte 15. januar 2026. To uker senere viste målingen at den første episoden, nummer 9 i alt, var lastet ned 1 046 ganger. Modellen sa 1 115. Hvor stort er avviket i antall og i prosent av det som ble målt?`, los: [
        D`Avviket er $1\,115-1\,046=69$ nedlastinger.`,
        D`I prosent av målingen: $\frac{69}{1\,046}\approx 0,066=6,6\,\%$.`,
        D`Modellen lå for høyt. Én bom beviser ikke at den er gal, men det er et tegn vi bør følge med på.`] },
      D`### Fire spørsmål til en modell
      Før du stoler på en modell, spør du:

      1. **Hvilke tall bygger den på?** Hvor mange målinger, og fra hvilken tid?
      2. **Hva skjer når $x$ blir veldig stor?** Eller negativ?
      3. **Finnes det en naturlig grense?** En tønne blir tom, en kaffekopp blir ikke kaldere enn rommet, og det finnes et bestemt antall mennesker.
      4. **Er det noe som kan endre seg?** En modell regner med at alt fortsetter som før.

      Det tredje spørsmålet er det som oftest feller eksponentielle modeller. Ingenting vokser med en fast prosent for alltid, for før eller siden er det tomt for plass, penger eller folk.

      En modell trenger likevel ikke være riktig for å være nyttig. Værmeldinga bommer med en grad eller to, og vi kler oss etter den allikevel. Det som betyr noe, er om den er god *nok* til det vi skal bruke den til, og at vi vet når den slutter å være det. Derfor hører gyldighetsområdet til svaret, akkurat som enheten gjør det.`,
      { eks: D`En termos har kaffe på 88 °C i et rom på 22 °C. En elev lager modellen $T(x)=88\cdot 0,95^x$, der $x$ er timer, fordi temperaturen sank med 5 % den første timen. Hva sier modellen etter to døgn, og hva er galt?`, los: [
        D`$T(48)=88\cdot 0,95^{48}\approx 7,5$ °C.`,
        D`Kaffe blir ikke kaldere enn rommet den står i. Den naturlige grensa er 22 °C.`,
        D`Modellen passer når $x$ er liten, for eksempel den første dagen. Skal den gjelde lenger, må det være *forskjellen* til romtemperaturen som synker med en fast prosent.`] },
      { tenk: D`Rett denne setningen med så få ord som mulig: «Barnet vokser 1 cm i måneden, så om 15 år er det 2,5 meter høyt.»`, svar: D`For eksempel: «Barnet vokste 1 cm i måneden i fjor.» Alt etter kommaet strykes. Vekst i ett år sier lite om de neste femten.` }
    ], oppg: [
      O(1, D`Et stearinlys er 24 cm og blir 3 cm kortere hver time. a) Lag en modell. b) Hva er gyldighetsområdet?`, D`a) $h(x)=24-3x$ b) $0\le x\le 8$`),
      O(1, D`Modellen sier 54, og målingen er 50. Hvor stort er avviket i antall og i prosent av målingen?`, D`4, og $\frac{4}{50}=8\,\%$.`),
      O(2, D`En idrettsskole måler hvor langt en gruppe hopper i lengde hvert år fra de er 10 til de er 14. Er det interpolasjon eller ekstrapolasjon å bruke modellen for disse aldrene, og hvilken er mest usikker? a) 12,5 år b) 16 år c) 40 år`, D`a) Interpolasjon. b) og c) Ekstrapolasjon. 40 år er mest usikker, for da har de fleste for lengst sluttet å vokse.`),
      O(3, D`Folketallet i en bygd er $f(x)=1\,200-15x$, der $x$ er antall år etter 2020. a) Når er bygda tom etter modellen? b) Hvorfor er det neppe riktig? c) Foreslå et rimelig gyldighetsområde.`, D`a) $\frac{1\,200}{15}=80$ år, altså i 2100. b) Nedgangen er neppe like stor hvert år i 80 år. Når det er færre igjen, er det også færre som kan flytte. c) For eksempel $0\le x\le 15$. Andre svar kan også være rimelige.`),
      O(3, D`Her er modell og måling for tre år: 210 og 200, 260 og 250, 330 og 300. Regn ut avviket i prosent hvert år. Hva ser du?`, D`5 %, 4 % og 10 %. Modellen ligger over hver gang, og det siste avviket er størst. Det kan tyde på at modellen vokser for fort.`),
      O(4, D`Regn ut hva modellen $f(x)=520\cdot 1,1^x$ sier om podkasten *før* den fantes: $f(-10)$ og $f(-65)$. Hva betyr svarene? Hvilket gyldighetsområde ville du gitt modellen?`, D`$f(-10)\approx 200$ og $f(-65)\approx 1$. Men det fantes ingen episoder før den første. Et rimelig område er $0\le x\le 7$, der det er målinger, og kanskje et par episoder til.`),
      O(5, D`Finn en påstand om framtida i en avis eller på nettet, for eksempel «innen 2040 vil …». Bruk de fire spørsmålene. Rett så få ord som mulig.`, D`Her er svarene ulike. Et godt svar sier hvilke målinger påstanden bygger på, nevner minst én naturlig grense og gjør setningen sann ved å si når eller under hvilke forutsetninger den gjelder.`)
    ] },
/* ---------------------------------------------------------------- 1E */
  { navn: "Dommen, og test deg selv", km: "KM447", inn: [
      D`Den første episoden i vårsesongen ble tatt opp torsdag 15. januar. Fra da av telte de på nytt, så den heter episode 1. Nasrin hadde regnet ut når modellen når hele Norge. Ved nyttår 2026 bodde det 5 627 400 mennesker her (kilde: SSB). Hun prøvde seg fram fra den siste episoden i høst:

      $$1\,013\cdot 1,1^{90}\approx 5\,380\,000\qquad 1\,013\cdot 1,1^{91}\approx 5\,920\,000$$

      Regnestykket til Tarjei stemte altså. Med en episode hver fjortende dag fra 15. januar kommer nummer 99 torsdag 28. juni 2029, og da hører alle på, også spedbarna. «Og to uker etter?» spurte Eldbjørg. Jon Isak tastet: 6,5 millioner. Det er nesten 900 000 flere enn det finnes folk.`,
      { les: "To stempler", tekst: D`Nasrin holdt det ene stempelet. «Tallene fra i høst er riktige. Ti prosent er riktig. Regnestykket er riktig. *Stemmer*.»

        Jon Isak holdt det andre. «Det bor 6 480 mennesker i Elvestrand, og naboen min på 91 har aldri hørt en podkast. *Stemmer ikke*.»

        De så på Tarjei. Han så på arket.

        «I avisa», sa Eldbjørg, «hadde vi ikke stempler. Når noe var galt, strøk vi det som var galt. Ikke hele saken. Så få ord som mulig, til setningen var sann.» Hun skrudde av hetta på en rød penn.` },
      { f: dom(1), t: "To streker og tre nye ord." },
      D`Hva skjedde egentlig? *Vokser* er en påstand om nå og om framtida. *Vokste i høst* sier bare noe om den tida de har målinger fra. Det Eldbjørg skrev inn, er gyldighetsområdet. Det var det eneste som manglet.

      Stemplene havnet i papirkurven. Arket ble hengt på den gamle snora der fotografiene pleide å tørke, og fra da av hadde podkasten én regel: Rett så få ord som mulig, til setningen er sann.`,
      D`### Test deg selv
      Her er alt fra kapittelet blandet. Ingen av oppgavene sier hvilken regel du skal bruke. Begynn med tre spørsmål: Er endringen i prosent eller i antall? Skjer det én ting eller to? Skal jeg framover eller bakover i tid?`,
      { eks: D`En hytte ble kjøpt for 1 450 000 kr i 2016 og solgt for 2 320 000 kr i 2026. a) Hvor mye steg verdien i året i snitt? b) Lag en modell. c) Hva sier modellen om 2036, og hvor sikkert er det?`, navn: "Alt i én oppgave", los: [
        D`a) $\frac{2\,320\,000}{1\,450\,000}=1,6$. Det er 60 % på ti år, men ikke 6 % i året.`,
        D`$b=\sqrt[10]{1,6}\approx 1,048$. Verdien steg med omtrent 4,8 % i året.`,
        D`b) $V(x)=1\,450\,000\cdot 1,048^x$, der $x$ er antall år etter 2016.`,
        D`c) Ti år til gir en ny faktor på 1,6: $2\,320\,000\cdot 1,6\approx 3\,700\,000$ kr.`,
        D`Modellen bygger på bare to tall. Vi vet ikke om prisen steg jevnt, og ti år er like langt ut som hele måleperioden. Svaret er et anslag under forutsetning av at alt fortsetter som før.`] },
      { tab: [["Det står i oppgaven", "Da tenker du"], ["«Øker med 40 kr hver måned»", "Lineær. Pluss"], ["«Øker med 4 % hver måned»", "Eksponentiell. Gange"], ["«Øker med 4 %, og så tar vi ut 500 kr»", "Stegvis. Én runde om gangen"], ["«Hva var det for tre år siden?»", "Del på vekstfaktoren"], ["«I gjennomsnitt per år»", "Rot"], ["«Hva sier modellen om 2060?»", "Regn, og vurder om den gjelder"]], t: "Ordene i oppgaven røper oftest hva slags regnestykke det er." }
    ], oppg: [
      O(1, D`En vare koster 250 kr og settes opp med 8 %. Hva koster den?`, D`$250\cdot 1,08=270$ kr.`),
      O(1, D`Et parti gikk fra 12 % til 15 % oppslutning. Hvor stor er økningen i prosentpoeng og i prosent?`, D`3 prosentpoeng, og $\frac{3}{12}=25\,\%$.`),
      O(2, D`En leilighet er verdt 3 180 000 kr etter å ha steget 6 % på ett år. Hva var den verdt før?`, D`$\frac{3\,180\,000}{1,06}=3\,000\,000$ kr.`),
      O(2, D`Et tre er 1,8 m høyt og vokser 0,4 m i året. a) Lag en modell. b) Når er treet 5 meter etter modellen? c) Kan modellen gjelde i 200 år?`, D`a) $h(x)=0,4x+1,8$ b) $x=\frac{3,2}{0,4}=8$ år c) Nei. Da ville treet vært nesten 82 meter høyt. Trær slutter å vokse i høyden.`),
      O(3, D`Antall lesere av et nettsted gikk fra 8 000 til 3 380 på 3 år. Finn den gjennomsnittlige årlige endringen i prosent og en eksponentiell modell.`, D`$\sqrt[3]{0,4225}\approx 0,750$, altså 25 % ned i året. $L(x)=8\,000\cdot 0,75^x$.`),
      O(3, D`Du setter 4 000 kr i et fond i januar og 4 000 kr til hver januar etterpå. Fondet stiger 5 % i året. Hvor mye har du rett etter innskuddet i det fjerde året?`, D`4 000, $4\,000\cdot 1,05+4\,000=8\,200$, $8\,200\cdot 1,05+4\,000=12\,610$, $12\,610\cdot 1,05+4\,000=17\,240,50$ kr.`),
      O(4, D`To land har like mange elbiler. I land A øker antallet med 30 000 i året. I land B øker det med 30 % i året. Hvor mange har de nå hvis de fortsatt har like mange etter ett år? Hvem har flest etter to år, og hvor mange flere?`, D`30 % av antallet er 30 000, så de har 100 000 hver. Etter to år: A 160 000, B $100\,000\cdot 1,3^2=169\,000$. B har 9 000 flere.`),
      O(4, D`En innsjø får tilført 12 kg fosfor i året, og 15 % av det som er der, renner ut hvert år. I dag er det 200 kg. a) Hvor mye er det om to år? b) Hva ender det på? c) Hvor mye må tilførselen ned for at det skal ende på 40 kg?`, D`a) $200\cdot 0,85+12=182$, $182\cdot 0,85+12=166,7$ kg. b) $\frac{12}{0,15}=80$ kg. c) $0,15\cdot 40=6$ kg i året, altså halvparten.`),
      O(5, D`En venn sier: «Jeg har økt løpeturen med 10 % hver uke i åtte uker. Om et år løper jeg fra Oslo til Trondheim.» Turen er nå 6 km. a) Hvor lang var den for åtte uker siden? b) Hva sier modellen om 52 uker? c) Rett påstanden med så få ord som mulig.`, D`a) $\frac{6}{1,1^8}\approx 2,8$ km. b) $6\cdot 1,1^{52}\approx 852$ km. Det er langt nok, for det er rundt 50 mil fra Oslo til Trondheim. c) For eksempel: «Jeg har økt løpeturen med 10 % hver uke i åtte uker.» Den siste setningen strykes.`)
    ] }
  ],
  sam: [
    D`**Vekstfaktoren** er $1\pm\frac{p}{100}$. Gang framover, del bakover.`,
    D`**Flere perioder:** Gang faktorene. Gjennomsnittlig faktor er $\sqrt[n]{\frac{B}{A}}$.`,
    D`**Prosentpoeng** er forskjellen mellom to prosenttall. **Prosent** er endringen delt på det du begynte med.`,
    D`**Lineær:** like mye hver gang. **Eksponentiell:** like mange prosent. **Potens:** like mange ganger når $x$ dobles.`,
    D`**To ting samtidig:** ny verdi = gammel verdi · vekstfaktor ± fast endring, én runde om gangen.`,
    D`**Gyldighetsområdet** står ikke i formelen. Spør etter naturlige grenser, og vær forsiktig utenfor målingene.`],
  samf: svg(480, 196, [["+ 40", "+ 40", "Lineær: like mye", "bla"], ["· 1,1", "· 1,1", "Eksponentiell: like mange prosent", "oransje"], ["· 0,95 + 8", "· 0,95 + 8", "Stegvis: to ting samtidig", "gronn"]].map(([a, b, t, f], i) => { const y = 34 + i * 58; return F.tx(8, y - 14, t, { s: 15.5, a: "start", f }) + [0, 1, 2].map(j => C(24 + j * 200, y + 12, 9, f, { o: .5 })).join("") + [a, b].map((u, j) => L(38 + j * 200, y + 12, 208 + j * 200, y + 12, { pil: true, b: 2.2, f }) + tx(122 + j * 200, y + 5, u, { s: 16 })).join(""); }).join(""), "Tre rader med piler. Lineær: pluss 40 hver gang. Eksponentiell: ganger 1,1 hver gang. Stegvis: ganger 0,95 pluss 8 hver gang", 540) }
]);
}
