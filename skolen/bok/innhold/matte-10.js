/* Lærebok: Matte 10. Her står tegnesakene, ordlista og kapittel 1. Resten ligger i matte-10b.js og utover, som henter tegnesakene med BOKER["matte-10"].hj.
   Rammen: «Runde to». Fire tiendeklassinger (Malene, Jesper, Amira og Khalid) driver en elevbedrift skoleåret 2025/26 i en nedlagt bensinstasjon i Hauksund (oppdiktet). Tallene henger sammen gjennom hele boka, så ikke endre ett tall uten å regne over alle:
   - Oddveig (født 1955) drev stasjonen fra 1984 til 2018, 34 år. Bygget skal rives sommeren 2026 og må være tomt 30. juni (tirsdag). Nøkkelen fikk de tirsdag 26. august 2025, syklene onsdag 3. september.
   - 40 sykler fra kommunens lager à 50 kr = 2 000 kr. 14 barnesykler og 21 voksensykler solgt, 4 ble til deler, 1 (nummer 17) kom tilbake til eieren. 14 + 21 + 4 + 1 = 40.
   - Salg (barn à 400, voksen à 900): lørdag 11.10.25: 3 b + 6 v = 6 600 · 22.11.25: 2 + 1 = 1 700 · 6.12.25: 3 + 0 = 1 200 · 21.3.26: 2 + 3 = 3 500 · 25.4.26: 2 + 5 = 5 300 · 30.5.26: 1 + 4 = 4 000 · 13.6.26 (siste dag, 300 og 750): 1 + 2 = 1 800. Sum 24 100.
   - Reparasjoner koster 100 kr + 150 kr per time. Jobber og timer: sep 4/5, okt 7/9, nov 5/8, des 2/2, jan 1/3, feb 2/4, mar 8/12, apr 14/18, mai 11/15, jun 6/8. 60 jobber og 84 timer = 18 600 kr. Kroner: 1150 2050 1700 500 550 800 2600 4100 3350 1800.
   - Utgifter: sykler 2 000 (sep), verktøy 3 600 (sep), strøm 400 per måned = 4 000, plakater og betalingsgebyr 320 (sep) + 200 (mar) = 520, deler 1240 860 540 0 310 480 1650 1380 920 240 = 7 620. Sum 17 740.
   - Inntekter 42 700, overskudd 24 960. Timer 624 (156 på hver) = 40 kr per time. Overskuddet per måned: -6410 7390 2460 1300 -160 -80 3850 7620 6030 2960. Hittil: -6410 980 3440 4740 4580 4500 8350 15970 22000 24960.
   - Penger inn fra start: 32 andeler à 100 = 3 200, lån fra FAU 4 000 uten renter, betalt tilbake i desember. Kassa ved månedsslutt: 790 8180 10640 7940 7780 7700 11550 19170 25200 28160 (= 3 200 + 24 960).
   - Oddveigs første år, 1984: overskudd 28 320 kr på 2 400 timer = 11,80 kr per time. KPI (2025 = 100, SSB): 1984 30,4, mai 2026 103,0. 11,80 · 103,0 : 30,4 = 40,0. Dette røpes først i kapittel 10. Generalforsamlingen er onsdag 17. juni 2026, siste skoledag fredag 19. juni.
   - Spørsmålet «Lønner det seg?» går igjen, både om penger og om metoder. */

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
// Funksjonsmaskin: tall inn, regel, tall ut
const maskin = (inn, regel, ut, { b = 400 } = {}) => svg(b, 74, F.tx(38, 44, inn, { s: 20, f: "rod" }) + L(68, 38, 104, 38, { pil: true, b: 2.4 }) + R(108, 12, b - 216, 52, "bla", { r: 3 }) + F.tx(b / 2, 44, regel, { s: 18 }) + L(b - 106, 38, b - 72, 38, { pil: true, b: 2.4 }) + F.tx(b - 36, 44, ut, { s: 20, f: "gronn" }), "Tall inn, regel, tall ut", 460);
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
/* ---------- Kvadratsetningene ---------- */
// Kvadrat med side a der to striper med bredde b er merket. t: teksten i [stor rute, stripe høyre, stripe nede, hjørne, side a, side b]
const STRIPER = (t = ["(a − b)²", "", "", "b²", "a", "b", "a − b"], { a = 132, b = 38, maks = 250 } = {}) => { const x = 40, y = 28, c = a - b; return svg(x + a + 14, y + a + 32, R(x, y, c, c, "bla", { o: .3 }) + R(x + c, y, b, c, "gul", { o: .45 }) + R(x, y + c, c, b, "gul", { o: .45 }) + R(x + c, y + c, b, b, "rod", { o: .35 }) + tx(x + c / 2, y + c / 2 + 6, t[0], { s: 17 }) + (t[1] ? tx(x + c + b / 2, y + c / 2 + 6, t[1], { s: 14 }) : "") + (t[2] ? tx(x + c / 2, y + c + b / 2 + 6, t[2], { s: 14 }) : "") + tx(x + c + b / 2, y + c + b / 2 + 6, t[3], { s: 15 }) + tx(x + a / 2, 18, t[4], { s: 18 }) + tx(x + c + b / 2, y + a + 22, t[5], { s: 17, f: "rod" }) + tx(x + c / 2, y + a + 22, t[6], { s: 17, f: "bla" }) + tx(x - 14, y + a / 2 + 6, t[4], { s: 18 }), "Kvadrat med to striper langs høyre side og nederst. Hjørnet er med i begge stripene", maks); };
// a² minus b²: hjørnet er borte, og stripa nederst flyttes opp til høyre
const KONJ = (t = ["a", "b²", "a", "b", "a − b"], { a = 112, b = 42, maks = 480 } = {}) => { const x = 40, y = 24, x2 = 236; let u = R(x, y, a, a - b, "bla", { o: .3 }) + R(x, y + a - b, a - b, b, "gul", { o: .5 }) + P(`M${x + a - b} ${y + a}h${b}v${-b}`, "none", { w: 1.6, st: "5 5" }); u += tx(x + a / 2, 17, t[0], { s: 18 }) + tx(x - 14, y + a / 2 + 6, t[0], { s: 18 }) + tx(x + a - b / 2, y + a - b / 2 + 6, t[1], { s: 16, f: "graa" }); u += L(x + a + 14, y + a / 2, x2 - 14, y + a / 2, { pil: true, b: 2.4 }); u += R(x2, y, a, a - b, "bla", { o: .3 }) + R(x2 + a, y, b, a - b, "gul", { o: .5 }) + tx(x2 + a / 2, 17, t[2], { s: 18 }) + tx(x2 + a + b / 2, 17, t[3], { s: 18 }) + tx(x2 + a + b + 9, y + (a - b) / 2 + 6, t[4], { s: 16, a: "start" }); return svg(452, 146, u, "Et kvadrat der et hjørne er borte. Bitene legges om til et rektangel som er lengre og lavere", maks); };
/* ---------- Runde to ---------- */
// En sykkel sett fra siden. (x, y) er midt under sykkelen på bakken, k er størrelsen (hjulet har radius 17 · k)
const sykkel = (x, y, k = 1, f = "bla", { ink = K, eiker = true, foran = true } = {}) => { const q = (a, b) => `${n1(x + a * k)} ${n1(y + b * k)}`, l = (p, w, c = fv(f)) => `<path d="M${p.map(a => q(...a)).join("L")}" fill="none" stroke="${c}" stroke-width="${n1(w * k)}" stroke-linecap="round" stroke-linejoin="round"/>`, hjul = h => { let s = `<circle cx="${n1(x + h * k)}" cy="${n1(y - 17 * k)}" r="${n1(17 * k)}" fill="none" stroke="${ink}" stroke-width="${n1(2.6 * k)}"/>`; if (eiker) for (let i = 0; i < 6; i++) { const v = i * Math.PI / 6 + .2, c = 16 * Math.cos(v), d = 16 * Math.sin(v); s += l([[h - c, -17 - d], [h + c, -17 + d]], .6, ink); } return s; };
  return hjul(-25) + (foran ? hjul(25) : "") + l([[-25, -17], [-4, -14.5], [18.5, -36], [16.4, -43], [-9.6, -39], [-25, -17]], 2.6) + l([[-4, -14.5], [-10.6, -43]], 2.6) + l([[18.5, -36], [25, -17]], 2.6) + l([[16.4, -43], [15.4, -48.5], [22, -49]], 2.4, ink) + l([[-17, -44.5], [-5, -44.5]], 3.4, ink) + `<circle cx="${n1(x - 4 * k)}" cy="${n1(y - 14.5 * k)}" r="${n1(4.6 * k)}" fill="none" stroke="${ink}" stroke-width="${n1(1.8 * k)}"/>` + l([[-4, -14.5], [1.5, -8]], 1.8, ink) + l([[-1, -7.4], [4.4, -7.4]], 2, ink); };
// Tannhjul med n tenner
const tannhjul = (x, y, r, n, f = "graa") => { let d = ""; for (let i = 0; i < n; i++) { const v = i / n * 2 * Math.PI, w = Math.PI / n, p = (a, q) => `${n1(x + q * Math.cos(a))} ${n1(y + q * Math.sin(a))}`; d += (i ? "L" : "M") + p(v - w * .55, r - 3) + "L" + p(v - w * .22, r + 3) + "L" + p(v + w * .22, r + 3) + "L" + p(v + w * .55, r - 3); } return `<path d="${d}z" fill="${fv(f)}" fill-opacity=".3" stroke="${K}" stroke-width="1.8" stroke-linejoin="round"/>` + C(x, y, 5, "var(--kort)"); };
// Forsiden: stasjonen i skumringen, med sykler på rekke
const forside = () => { const r = (x, y, b, h, f, m = "") => `<rect x="${x}" y="${y}" width="${b}" height="${h}" fill="${f}" ${m}/>`, t = (x, y, s, f, u, m = "") => `<text x="${x}" y="${y}" font-size="${s}" font-weight="700" fill="${f}" text-anchor="middle" ${m}>${u}</text>`; let s = `<defs><linearGradient id="rthim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#22315c"/><stop offset=".62" stop-color="#7a6a92"/><stop offset="1" stop-color="#f1a878"/></linearGradient><linearGradient id="rtlys" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe9b0" stop-opacity=".6"/><stop offset="1" stop-color="#ffe9b0" stop-opacity="0"/></linearGradient><clipPath id="rtk"><rect width="400" height="400"/></clipPath></defs>` + r(0, 0, 400, 262, "url(#rthim)");
  s += `<path d="M0 262V214L40 196L86 210L138 182L190 206L250 188L310 208L362 190L400 204V262z" fill="#3b4270"/>` + r(0, 260, 400, 140, "#434a63");
  // Bygget med åpen port
  s += r(196, 150, 204, 118, "#efe6d2") + r(196, 142, 204, 12, "#c5413a") + r(214, 174, 104, 94, "#ffdf8e") + r(214, 174, 104, 10, "#b9ad95") + r(334, 178, 52, 44, "#bfe3f3", `stroke="#6d6250" stroke-width="3"`) + `<path d="M360 178v44M334 200h52" stroke="#6d6250" stroke-width="2.4"/>` + `<path d="M214 268L318 268L356 330L180 330z" fill="url(#rtlys)"/>`;
  s += `<path d="M232 262v-44M232 218h22" stroke="#6b5636" stroke-width="3" fill="none"/>` + sykkel(262, 246, .82, "#1f7a8c", { ink: "#30323f" });
  // Taket over pumpene
  s += r(58, 122, 13, 160, "#d9dcea") + r(172, 122, 13, 160, "#d9dcea") + r(8, 84, 232, 42, "#c5413a") + r(8, 118, 232, 8, "#fff") + t(124, 112, 25, "#fff", "RUNDE TO", `letter-spacing="2"`);
  const pumpe = x => r(x, 208, 36, 72, "#f7f3e8", `rx="4"`) + r(x + 6, 216, 24, 17, "#26304f") + t(x + 18, 229, 11, "#ffd35c", "0,00") + r(x + 6, 240, 24, 6, "#c5413a") + `<path d="M${x + 36} 222q12 4 9 24t-8 18" fill="none" stroke="#26304f" stroke-width="3"/>` + r(x - 5, 278, 46, 7, "#8d93ab"); s += pumpe(82) + pumpe(130);
  const folk = (x, y, h, f, hud, haar, arm) => { const w = h * .15; return `<g transform="translate(${x} ${y})"><path d="M${n1(-w * .7)} 0V${n1(-h * .46)}H${n1(w * .7)}V0H${n1(w * .12)}V${n1(-h * .3)}H${n1(-w * .12)}V0z" fill="#26304f"/><path d="M${n1(-w)} ${n1(-h * .44)}V${n1(-h * .72)}Q${n1(-w)} ${n1(-h * .82)} 0 ${n1(-h * .82)}T${n1(w)} ${n1(-h * .72)}V${n1(-h * .44)}z" fill="${f}"/><path d="M${n1(arm * w * .8)} ${n1(-h * .74)}L${n1(arm * w * 2.2)} ${n1(-h * .52)}" stroke="${f}" stroke-width="${n1(w * .6)}" stroke-linecap="round"/><circle cy="${n1(-h * .9)}" r="${n1(h * .09)}" fill="${hud}"/><path d="M${n1(-h * .095)} ${n1(-h * .89)}a${n1(h * .095)} ${n1(h * .1)} 0 0 1 ${n1(h * .19)} 0q${n1(-h * .1)} ${n1(-h * .05)} ${n1(-h * .19)} 0z" fill="${haar}"/></g>`; };
  s += folk(296, 272, 78, "#f2c14e", "#c98a5e", "#2a1d18", -1) + folk(218, 276, 76, "#3bb273", "#f0c9a4", "#c98a3a", 1) + folk(32, 296, 84, "#f4f1ea", "#a8714a", "#1f1a17", 1) + folk(360, 292, 84, "#5b8def", "#eec39c", "#6b4327", -1);
  s += r(0, 366, 400, 34, "#383e55") + `<path d="M0 366h400" stroke="#8d93ab" stroke-width="2"/>`;
  [["#e4572e", 46, 8], ["#3bb273", 122, 17], ["#f2c14e", 198, 23], ["#5b8def", 274, 31], ["#c77dff", 350, 40]].forEach(([f, x, n]) => { s += sykkel(x, 384, .93, f, { ink: "#151827" }) + r(x - 12, 343, 24, 18, "#fff", `rx="3" stroke="#151827" stroke-width="1.2"`) + t(x, 356.5, 13, "#151827", n); });
  return F.svg(400, 400, `<g clip-path="url(#rtk)">${s}</g>`, { alt: "En gammel bensinstasjon i skumringen med skiltet Runde to, fire ungdommer og fem nummererte sykler" }); };
const hj = { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, maskin, stiplet, ROM, rom, prikker, tregren, venn, akse, kurve, kode, ark, tabell, stolper, STRIPER, KONJ, sykkel, tannhjul, O, abc, svar };
bok("matte-10", { navn: "Matte 10", under: "Lønner det seg?", fag: ["matte"], trinn: 10, sett: ["matte-10"], hj, forside,
  om: D`Fire tiendeklassinger får låne en nedlagt bensinstasjon i ti måneder. De har førti gamle sykler, ei kassabok og et spørsmål fra hun som drev stedet før dem: Lønner det seg?

  Denne boka følger regnskapet deres fra den første skiftenøkkelen til generalforsamlingen i juni. På veien får du alt du skal kunne etter 10. trinn: kvadratsetninger og bevis, likningssett, fire typer funksjoner, prosentvis vekst, lønn, skatt, sparing og lån, modeller og Python. Du får også med det du trenger av geometri og sannsynlighet, og til slutt øver du på eksamen slik den er i dag.

  Hver regel blir forklart før den står i ramme. Du får flere metoder og hjelp til å velge mellom dem. Oppgavene har fem nivåer, og fasiten viser også hvordan du kan tenke.`,
  bruk: D`Boka har ti kapitler, og hvert av dem er delt i avsnitt som heter 1A, 1B og så videre. **Eksemplene** er regnet helt ut. Dekk gjerne til løsningen og prøv selv først. **Regelen** i ramme kommer etter begrunnelsen, for du husker bedre det du har skjønt. Spørsmål med nummer midt i teksten er der for at du skal tenke før du leser videre.

  Oppgavene har fem nivåer, og du trenger ikke gjøre alle. Skriv mellomregningen. Blir svaret galt, er det den som viser hvor det gikk feil. Svarene står i fasiten bakerst. Står det «for eksempel», finnes det flere riktige svar.

  Gjennom boka følger du elevbedriften Runde to. **Hauksund, stasjonen, bedriften og alle folkene er oppdiktet, og regnskapet er det også.** Tallene henger sammen, så du kan kontrollere dem selv. Tall fra Norge i dag, som skatt, renter og priser, har årstall og kilde. De endrer seg, og derfor viser boka også hvordan du finner de nyeste. Står det ingen kilde, er tallene laget til oppgaven.

  Du trenger kalkulator eller regneark i mange av oppgavene, og et graftegneprogram i kapittel 2 til 5. Har du ikke det, kan du tegne på ruteark. På skuff.no/skolen finner du flere oppgaver til hvert avsnitt og prøver på hver vanskelighetsgrad.`,
  ord: {
    "andregradsfunksjon": "Funksjon med $x^2$ som høyeste potens, som $f(x)=ax^2+bx+c$. Grafen er en parabel.",
    "annuitetslån": "Lån der du betaler like mye hver gang. I starten er mye av det renter.",
    "asymptote": "Linje som en graf kommer nærmere og nærmere uten å nå.",
    "avdrag": "Den delen av en innbetaling som gjør gjelden mindre.",
    "avvik": "Forskjellen mellom det du planla eller regnet ut, og det som ble målt eller skjedde.",
    "betinget sannsynlighet": "Sannsynligheten når du vet noe fra før.",
    "bindingstid": "Tiden du må beholde en avtale før du kan si den opp.",
    "brøkfunksjon": "Funksjon der $x$ står i nevneren, som $\\frac{12}{x}$.",
    "bruttolønn": "Lønna før skatt er trukket fra.",
    "budsjett": "Plan for inntekter og utgifter.",
    "buffer": "Penger du har spart til noe uventet.",
    "bunnpunkt": "Det laveste punktet på en graf i et område.",
    "definisjonsmengde": "Alle $x$-verdiene en funksjon gjelder for.",
    "effektiv rente": "Den virkelige årsrenta når gebyrer og renters rente er regnet med.",
    "egenandel": "Det du må betale selv når forsikringen dekker en skade.",
    "egenkapital": "Den delen av kjøpesummen du betaler med egne penger.",
    "eksponentialfunksjon": "Funksjon der $x$ står i eksponenten, som $500\\cdot 1,04^x$. Den endrer seg like mange prosent per enhet.",
    "ekstrapolasjon": "Å bruke en modell utenfor området du har målinger for.",
    "endring per enhet": "Hvor mye $y$ endrer seg når $x$ øker med 1.",
    "faktorisere": "Å skrive noe som et produkt.",
    "felles faktor": "Tall eller bokstav som går opp i alle leddene.",
    "formlik": "Med samme form, men ikke nødvendigvis samme størrelse.",
    "førpris": "Den laveste prisen de siste 30 dagene før et salg.",
    "geometrisk sted": "Alle punktene som oppfyller et krav.",
    "halveringslinje": "Linje som deler en vinkel i to like store deler.",
    "hosliggende katet": "Kateten som ligger inntil vinkelen du ser fra.",
    "hypotenus": "Den lengste siden i en rettvinklet trekant, rett overfor den rette vinkelen.",
    "hypotese": "Påstand du tror er riktig, men som ikke er bevist.",
    "inkasso": "Innkreving av en regning som ikke er betalt i tide.",
    "interpolasjon": "Å finne en verdi mellom to målinger.",
    "konjugatsetningen": "$(a+b)(a-b)=a^2-b^2$. Kalles også tredje kvadratsetning.",
    "konstantledd": "Leddet uten $x$. Det forteller hvor grafen krysser $y$-aksen.",
    "konsumprisindeks": "Tall som viser hvordan prisene på varer og tjenester endrer seg over tid. Forkortes KPI.",
    "kvadratsetning": "Regel for å gange ut $(a+b)^2$ eller $(a-b)^2$.",
    "likningssett": "To eller flere likninger som skal være sanne samtidig.",
    "lineær funksjon": "Funksjon på formen $f(x)=ax+b$. Grafen er en rett linje.",
    "merverdiavgift": "Avgift til staten som legges på prisen på varer og tjenester. Forkortes mva.",
    "midtnormal": "Linje som står vinkelrett på midten av et linjestykke.",
    "modell": "Forenklet beskrivelse av noe virkelig, laget med tall, formler eller grafer.",
    "moteksempel": "Ett eksempel som viser at en påstand er feil.",
    "motstående katet": "Kateten som ligger rett overfor vinkelen du ser fra.",
    "nettolønn": "Det du får utbetalt når skatten er trukket fra.",
    "nullpunkt": "$x$-verdi som gjør funksjonen lik null.",
    "omvendt proporsjonal": "Når $x$ blir dobbelt så stor, blir $y$ halvparten så stor. Produktet $xy$ er fast.",
    "overslag": "Rask utregning med runde tall.",
    "parabel": "Kurven som er grafen til en andregradsfunksjon.",
    "proporsjonal": "Når $x$ blir dobbelt så stor, blir $y$ også det. Forholdet $\\frac{y}{x}$ er fast.",
    "prosentpoeng": "Forskjellen mellom to prosenttall. Fra 4 % til 5 % er det 1 prosentpoeng.",
    "rasjonalt uttrykk": "Brøk med en variabel i nevneren.",
    "reallønn": "Lønn der prisveksten er regnet med, så ulike år kan sammenliknes.",
    "realrente": "Renta når prisveksten er trukket fra.",
    "regnskap": "Oversikt over inntekter og utgifter som virkelig har vært.",
    "regresjon": "Å finne funksjonen som ligger nærmest en samling målinger.",
    "restgjeld": "Det som er igjen å betale på et lån.",
    "romdiagonal": "Linje gjennom en kasse fra et hjørne til det motsatte hjørnet.",
    "serielån": "Lån der avdragene er like store, så innbetalingene blir lavere og lavere.",
    "stigningstall": "Hvor bratt en rett linje er: hvor mye $y$ endrer seg når $x$ øker med 1.",
    "styringsrente": "Renta Norges Bank bestemmer, og som påvirker rentene i andre banker.",
    "symmetrilinje": "Linje som deler en figur i to speilvendte deler. For en parabel går den gjennom topp- eller bunnpunktet.",
    "tankefeil": "Feil i et program som kjører, men gir galt svar.",
    "terminbeløp": "Det du betaler hver gang på et lån, avdrag og renter til sammen.",
    "toppunkt": "Det høyeste punktet på en graf i et område.",
    "trinnskatt": "Skatt på den delen av lønna som er over bestemte grenser.",
    "vekstfaktor": "Tallet du ganger med ved en prosentvis endring. 4 % økning er 1,04, og 4 % nedgang er 0,96.",
    "verdimengde": "Alle $y$-verdiene en funksjon kan gi."
  } }, () => [
{ navn: "Regneregler og bevis", laer: [
    "Gange ut parenteser og faktorisere, og velge hva som lønner seg",
    "Forklare de tre kvadratsetningene med en tegning og med bokstaver",
    "Bruke kvadratsetningene til hoderegning",
    "Bevise at noe stemmer for alle tall, og felle en påstand med ett moteksempel",
    "Forkorte, trekke sammen og løse likninger der bokstaven står under brøkstreken"],
  inn: [D`Bensinstasjonen ved innkjørselen til Hauksund har stått tom siden 2018. Tirsdag 26. august 2025 låste Oddveig opp døra for fire tiendeklassinger. Hun hadde drevet stedet i 34 år. Nå var tomta solgt, og bygget skulle rives sommeren etter. Fram til da kunne de låne det, på ett vilkår: 30. juni 2026 måtte det være tomt.

    Malene, Jesper, Amira og Khalid hadde fått tilbud om førti sykler som kommunen ikke visste hva den skulle gjøre med. De ville reparere dem og selge dem videre, og føre regnskap over alt. De kalte det *Runde to*.

    Oddveig så på syklene og stilte ett spørsmål: «Lønner det seg?» Ingen av dem visste det. «Det lurte jeg også på det første året», sa hun. «Svaret mitt står i en kassabok. Dere skal få se den når dere har funnet deres eget.»`,
    D`Regnskapet til Runde to går gjennom hele boka. Det gjør spørsmålet også, for det gjelder mer enn penger. I matematikken har du ofte flere veier til samme svar, og da er det verdt å spørre hvilken som lønner seg. Vi begynner med bokstavregningen, for den skal du bruke i alle kapitlene.`],
  del: [
/* ---------------------------------------------------------------- 1A */
  { navn: "Gange ut og faktorisere", ferd: ["m10-regneregler"], antall: [1, 1, 0, 1, 1], inn: [
      D`Et rektangel er $x+5$ langt og $x+3$ bredt. Du kan regne ut arealet på to måter: gange sidene, eller legge sammen fire biter.`,
      { f: felt([3.6, 2], [3.6, 1.2], ["x²", "5x", "3x", "15"], { navnB: ["x", "5"], navnH: ["x", "3"], k: 34, maks: 240, alt: "Rektangel med sidene x pluss 5 og x pluss 3, delt i fire felter: x i andre, 5x, 3x og 15" }), t: D`$(x+5)(x+3)=x^2+3x+5x+15=x^2+8x+15$` },
      D`Å gå fra produktet til summen heter å **gange ut**. Hvert ledd i den ene parentesen møter hvert ledd i den andre, og derfor blir det fire biter. Å gå motsatt vei, fra summen til produktet, heter å **faktorisere**.

      ### Minus foran parentesen
      Et minustegn foran en parentes betyr at *hele* innholdet trekkes fra. $20-(x-3)$ er mer enn $20-x$, for du skulle bare trekke fra $x-3$, altså litt mindre enn $x$. Derfor blir det $20-x+3$. Alle fortegnene i parentesen skifter.

      Den samme regelen forklarer noe mange bare har fått beskjed om å huske: hvorfor minus ganger minus blir pluss. Ta $(-4)\cdot (3+(-3))$. Parentesen er null, så svaret må bli null. Ganger vi ut, får vi $-12+(-4)\cdot (-3)$. Skal det bli null, *må* $(-4)\cdot (-3)$ være $+12$.`,
      { eks: D`Skriv så enkelt som mulig: a) $3(2x-5)-4(x-2)$ b) $(x+6)(x-2)$`, los: [
        D`a) Tallet foran parentesen tar med seg fortegnet: $3(2x-5)=6x-15$ og $-4(x-2)=-4x+8$. Til sammen $6x-15-4x+8=2x-7$.`,
        D`b) $x\cdot x+x\cdot (-2)+6\cdot x+6\cdot (-2)=x^2-2x+6x-12=x^2+4x-12$.`,
        D`Kontroller b med et tall, for eksempel $x=3$: $(3+6)(3-2)=9$, og $3^2+4\cdot 3-12=9$. Det stemmer.`] },
      { feil: D`$5-(x-3)=5-x-3=2-x$`, rett: D`Minustegnet gjelder begge leddene: $5-(x-3)=5-x+3=8-x$. Prøv med $x=3$: Parentesen er null, så svaret skal bli 5.` },
      D`### Fra sum til produkt
      Se først etter en **felles faktor**. I $6x^2-15x$ går både 3 og $x$ opp i begge leddene: $6x^2-15x=3x\cdot 2x-3x\cdot 5=3x(2x-5)$.

      Uttrykk som $x^2+8x+15$ har ingen felles faktor, men figuren over viser hva du skal lete etter. De to feltene med $x$ er til sammen $8x$, og hjørnet er 15. Du trenger altså to tall som har *sum 8* og *produkt 15*. Det er 3 og 5. Generelt er

      $$(x+p)(x+q)=x^2+(p+q)x+pq$$`,
      { regel: D`Skal du faktorisere:
        1. Sett utenfor det som er felles i alle leddene.
        2. Har du $x^2+bx+c$ igjen, finn to tall med *sum* $b$ og *produkt* $c$. Begynn med produktet, for der er det færre muligheter.
        3. Kontroller ved å gange ut.`, navn: "Å faktorisere" },
      { eks: D`Faktoriser $x^2-x-12$ og $2x^2+14x+24$.`, los: [
        D`Produktet er $-12$, så tallene har ulike fortegn. Summen er $-1$, så det negative er størst. $3\cdot (-4)=-12$ og $3+(-4)=-1$. Altså $(x+3)(x-4)$.`,
        D`Her er 2 felles: $2(x^2+7x+12)$. Tallene 3 og 4 har sum 7 og produkt 12: $2(x+3)(x+4)$.`] },
      { tab: [["Gang ut når du skal", "Faktoriser når du skal"], ["trekke sammen", "forkorte en brøk"], ["sammenlikne to uttrykk", "finne når noe er null"], ["rydde i en likning", "se hva noe er bygd av"]], t: "Når lønner det seg?" },
      { tenk: D`Hvilken form er lettest å bruke hvis du skal finne verdien av $x^2+8x+15$ når $x=97$? Regn den ut i hodet.`, svar: D`$(97+3)(97+5)=100\cdot 102=10\,200$. Den faktoriserte formen er lettest her, fordi den ene parentesen blir 100.` }
    ], oppg: [
      O(1, abc(D`Gang ut og trekk sammen.`, D`$4(x+3)-2x$`, D`$7-(2x-1)$`, D`$(x+4)(x+2)$`), svar(D`$2x+12$`, D`$8-2x$`, D`$x^2+6x+8$`)),
      O(1, D`Faktoriser: a) $8x+20$ b) $x^2-7x$ c) $12ab-18b$`, D`a) $4(2x+5)$ b) $x(x-7)$ c) $6b(2a-3)$`),
      O(2, D`Faktoriser de fire, og finn ut hva som skiller dem: a) $x^2+9x+20$ b) $x^2-9x+20$ c) $x^2+x-20$ d) $x^2-x-20$`, D`a) $(x+4)(x+5)$ b) $(x-4)(x-5)$ c) $(x-4)(x+5)$ d) $(x+4)(x-5)$. Er konstanten positiv, har tallene samme fortegn. Er den negativ, har de ulike, og fortegnet foran $x$ sier hvilket som er størst.`),
      O(2, D`En hage er 9 m bred og 14 m lang. Den blir utvidet med $x$ meter både i lengden og bredden. Skriv det nye arealet uten parenteser.`, D`$(x+9)(x+14)=x^2+23x+126$`),
      O(3, D`Finn feilen, og rett den: $2(x+3)-3(x-1)=2x+6-3x-3=-x+3$. Hvordan kunne du oppdaget den ved å sette inn $x=1$?`, D`$-3\cdot (-1)=+3$. Riktig svar er $-x+9$. Med $x=1$ er oppgaven $2\cdot 4-3\cdot 0=8$, men $-1+3=2$.`),
      O(3, D`Skriv så enkelt som mulig: $(x+5)(x-3)-(x-1)(x+3)$. Hva forteller svaret deg?`, D`Den første delen er $x^2+2x-15$, den andre $x^2+2x-3$. Svaret er $-12$. Forskjellen er alltid 12, uansett hva $x$ er.`),
      O(4, D`Finn alle hele tall $k$ som gjør at $x^2+kx+18$ kan faktoriseres med hele tall.`, D`Tallparene med produkt 18 er 1 og 18, 2 og 9, 3 og 6, og de samme med minus. $k$ er altså 19, 11, 9, $-19$, $-11$ eller $-9$.`),
      O(4, D`Faktoriser $x^3-4x^2-21x$ helt. For hvilke verdier av $x$ er uttrykket null?`, D`$x(x^2-4x-21)=x(x+3)(x-7)$. Et produkt er null når en av faktorene er null: $x=0$, $x=-3$ eller $x=7$.`),
      O(5, D`Lag et uttrykk med $x^2$, $x$ og et tall som er null akkurat når $x=2$ og når $x=-6$. Finnes det flere?`, D`$(x-2)(x+6)=x^2+4x-12$. Ja: Du kan gange med et hvilket som helst tall utenom null, for eksempel $3x^2+12x-36$.`),
      O(5, D`Et prisoverslag er skrevet som $a(b+c)-b(a-c)$. Forklar for en som synes bokstaver er vanskelig, hvorfor svaret ikke avhenger av produktet $ab$.`, D`$ab+ac-ab+bc=ac+bc=c(a+b)$. For eksempel: Det første leddet inneholder $a\cdot b$ én gang, og det andre trekker akkurat det samme fra igjen, så det forsvinner uansett hva tallene er.`)
    ] },
/* ---------------------------------------------------------------- 1B */
  { navn: "Kvadratsetningene", ferd: ["m10-kvadratsetninger"], antall: [1, 1, 1, 1, 1], inn: [
      D`Verkstedet på stasjonen var først et kvadrat på 9 m x 9 m. Senere ble det utvidet med 3 meter mot to sider, så det fortsatt var kvadratisk. Hvor mye større ble det?`,
      { f: felt([9, 3], [9, 3], ["81 m²", "27 m²", "27 m²", "9 m²"], { navnB: ["9 m", "3 m"], navnH: ["9 m", "3 m"], k: 17, ky: 17, alt: "Kvadrat på 12 meter delt i et kvadrat på 9 meter, to striper på 9 ganger 3 og et lite hjørne på 3 ganger 3", maks: 330 }), t: "81 + 27 + 27 + 9 = 144, og 12 · 12 = 144." },
      D`Mange ville svart 81 + 9 = 90 m² og glemt de to stripene. De er på 54 m², altså mer enn halvparten av det gamle rommet. Bytt nå ut 9 med $a$ og 3 med $b$. Tegningen er den samme:

      $$(a+b)^2=a^2+ab+ab+b^2=a^2+2ab+b^2$$

      ### Når siden blir kortere
      Tegn et kvadrat med side $a$, og ta bort en stripe med bredde $b$ langs to av sidene. Det som er igjen, er et kvadrat med side $a-b$.`,
      { f: STRIPER(), t: D`Hver stripe er $a$ lang og $b$ bred. Den røde ruta er med i begge.` },
      D`Trekker du fra $ab$ for den ene stripa og $ab$ for den andre, har du trukket fra den røde ruta to ganger. Den må legges til igjen én gang. Derfor får det siste leddet *pluss*:

      $$(a-b)^2=a^2-ab-ab+b^2=a^2-2ab+b^2$$

      ### Summen ganger differansen
      Klipp en liten rute $b^2$ ut av hjørnet på et kvadrat $a^2$. Flytt stripa som er igjen nederst, opp til høyre. Den er akkurat like høy som resten.`,
      { f: KONJ(), t: D`Arealet er det samme før og etter: $a^2-b^2=(a+b)(a-b)$.` },
      { regel: D`$$(a+b)^2=a^2+2ab+b^2\qquad (a-b)^2=a^2-2ab+b^2$$

        $$(a+b)(a-b)=a^2-b^2$$

        De heter **første** og **andre kvadratsetning** og **konjugatsetningen** (eller tredje kvadratsetning).`, navn: "Kvadratsetningene" },
      D`Tegningene krever at $a$ og $b$ er lengder, og i de to siste må $b$ være kortere enn $a$. Algebraen har ikke den begrensningen. Ganger du ut $(a+b)(a-b)=a^2-ab+ab-b^2$, forsvinner de to midterste leddene for *alle* tall, også negative.`,
      { eks: D`Gang ut: a) $(x+7)^2$ b) $(3x-4)^2$ c) $(5x+2)(5x-2)$`, los: [
        D`a) $a=x$ og $b=7$: $x^2+2\cdot 7x+49=x^2+14x+49$.`,
        D`b) $a=3x$ og $b=4$: $(3x)^2-2\cdot 3x\cdot 4+4^2=9x^2-24x+16$. Hele $3x$ skal opphøyes, ikke bare $x$.`,
        D`c) $(5x)^2-2^2=25x^2-4$.`] },
      { feil: D`$(x+6)^2=x^2+36$`, rett: D`Stripene mangler. $(x+6)^2=x^2+12x+36$. For $x=1$ er $7^2=49$, mens $1+36$ bare er 37.` },
      D`### Baklengs
      Setningene er mest verdt når du leser dem fra høyre mot venstre. $x^2+10x+25$ er et kvadrat fordi $25=5^2$ *og* $10x=2\cdot 5\cdot x$. Begge deler må stemme. $x^2-49$ er en differanse mellom to kvadrater, og da er det konjugatsetningen: $(x+7)(x-7)$.`,
      { eks: D`Er uttrykkene fullstendige kvadrater? a) $x^2+12x+36$ b) $x^2+12x+40$ c) $4x^2-20x+25$`, los: [
        D`a) $36=6^2$ og $2\cdot 6\cdot x=12x$. Ja: $(x+6)^2$.`,
        D`b) Halvparten av 12 er 6, og $6^2=36$. Her er det 4 for mye: $x^2+12x+40=(x+6)^2+4$. Ikke et kvadrat, men et kvadrat pluss 4.`,
        D`c) $4x^2=(2x)^2$, $25=5^2$ og $2\cdot 2x\cdot 5=20x$. Ja: $(2x-5)^2$.`,
        D`Svaret i b forteller noe nyttig. Et kvadrat er aldri negativt, så $(x+6)^2+4$ kan aldri bli mindre enn 4.`] },
      { visste: D`Kvadratsetningene er eldre enn bokstavregningen. Euklid beviste den første omtrent 300 f.Kr. som en setning om rektangler, med en tegning av samme slag som den over verkstedet. Bokstaver for ukjente tall ble vanlig først rundt 1600.` }
    ], oppg: [
      O(1, D`Gang ut: a) $(x+3)^2$ b) $(x-8)^2$ c) $(x+10)(x-10)$`, D`a) $x^2+6x+9$ b) $x^2-16x+64$ c) $x^2-100$`),
      O(1, D`Et kvadratisk bilde har side $x$ cm. Rundt det er det en ramme som er 4 cm bred på alle sider. Hvorfor er den ytre siden $x+8$ og ikke $x+4$? Skriv det ytre arealet uten parentes.`, D`Rammen er på begge sider, så det blir $4+4$ mer. $(x+8)^2=x^2+16x+64$ cm².`),
      O(2, D`Faktoriser: a) $x^2-81$ b) $x^2+18x+81$ c) $x^2-18x+81$ d) $25x^2-1$`, D`a) $(x+9)(x-9)$ b) $(x+9)^2$ c) $(x-9)^2$ d) $(5x+1)(5x-1)$`),
      O(2, D`Hvilket tall mangler? a) $(x+\ldots)^2=x^2+14x+49$ b) $(2x-3)^2=4x^2-\ldots x+9$ c) $x^2+\ldots x+64$ er et kvadrat`, D`a) 7 b) 12 c) 16 (eller $-16$)`),
      O(3, D`Tegn et rektangel som viser hvorfor $(a+b)^2$ og $a^2+b^2$ er like *bare* når $a$ eller $b$ er null.`, D`Forskjellen er de to stripene, $2ab$. De er borte bare hvis den ene siden er null.`, { bred: 1 }),
      O(3, D`Skriv så enkelt som mulig: $(x+4)^2-(x-4)^2$. Forklar svaret med en tegning av et stort og et lite kvadrat.`, D`$x^2$ og 16 faller bort, og $8x-(-8x)=16x$. Mellom et kvadrat med side $x+4$ og et med side $x-4$ er det en ramme som er 4 bred. Den kan deles i fire rektangler på $x\cdot 4$.`),
      O(4, D`Skriv som «kvadrat pluss et tall». Finn så den minste verdien uttrykket kan ha, og for hvilken $x$ det skjer: a) $x^2+6x+13$ b) $x^2-10x+21$`, D`a) $(x+3)^2+4$: minst 4, når $x=-3$. b) $(x-5)^2-4$: minst $-4$, når $x=5$.`),
      O(4, D`Khalid måler to kvadratiske plater. Den ene har 10 cm lengre side enn den andre, og arealet er 900 cm² større. Hvor store er de?`, D`$(x+10)^2-x^2=20x+100=900$, så $x=40$. Platene er 40 cm x 40 cm og 50 cm x 50 cm. ($2500-1600=900$.)`),
      O(5, D`Finn en formel for $(a+b+c)^2$. Tegn først et kvadrat delt i ni felter.`, D`$a^2+b^2+c^2+2ab+2ac+2bc$. De tre kvadratene ligger på diagonalen, og hvert av de andre produktene finnes to ganger.`),
      O(5, D`Finn to positive tall med sum 20 som har størst mulig produkt. Sett tallene til $10+d$ og $10-d$, og bevis svaret.`, D`Produktet er $(10+d)(10-d)=100-d^2$. $d^2$ er aldri negativt, så produktet er størst når $d=0$: Begge tallene er 10, og produktet er 100.`)
    ] },
/* ---------------------------------------------------------------- 1C */
  { navn: "Hoderegning med kvadratsetningene", ferd: ["m10-hoderegning"], antall: [1, 1, 1, 1, 1], inn: [
      D`En nettbutikk tilbød 48 pakker med bremseklosser til 52 kroner per pakke. Før Jesper hadde funnet telefonen, sa Malene: «Fire kroner under 2500. Det har vi ikke råd til.» Hvordan visste hun det?

      48 og 52 ligger like langt fra 50. Et rektangel på 48 x 52 kan lages av et kvadrat på 50 x 50 der en rute på 2 x 2 er klippet av hjørnet:`,
      { f: KONJ(["50", "2²", "50", "2", "48"], { b: 24 }), t: "Den gule stripa er 48 lang og 2 bred, og den passer akkurat i enden. Ruta på 2 x 2 blir til overs. (Ikke i riktige forhold.)" },
      D`$$48\cdot 52=(50-2)(50+2)=50^2-2^2=2500-4=2496$$

      Trikset virker bare når de to tallene ligger *like langt fra et tall som er lett å opphøye i andre*. Kvadratene klarer du med de to andre setningene:`,
      { eks: D`Regn ut i hodet: a) $52^2$ b) $97^2$ c) $6,1^2$`, los: [
        D`a) $(50+2)^2=2500+200+4=2704$. Det midterste leddet er dobbelt av $50\cdot 2$.`,
        D`b) $(100-3)^2=10\,000-600+9=9409$.`,
        D`c) $(6+0,1)^2=36+1,2+0,01=37,21$.`] },
      { eks: D`Regn ut $51^2-49^2$ uten å finne kvadratene.`, los: [
        D`Konjugatsetningen baklengs: $(51+49)(51-49)=100\cdot 2=200$.`] },
      D`Hvorfor øve på dette når alle har en kalkulator i lomma? Den ene grunnen er at du oppdager feil. Skal 48 pakker til 52 kroner koste rundt 2500 kroner, og kassa viser 24 960, har noen skrevet et siffer for mye. Den andre er at du etter hvert blir vant til å se *form* i tall. Det er den samme evnen du trenger når tallene er byttet ut med bokstaver.

      ### Velg etter tallene
      Her er fire regnestykker og fire ulike veier:`,
      { tab: [["Regnestykke", "Omskriving", "Svar"], [D`$19\cdot 21$`, D`$20^2-1$`, "399"], [D`$41^2$`, D`$40^2+80+1$`, "1681"], [D`$98\cdot 25$`, D`$100\cdot 25-50$`, "2450"], [D`$75^2-25^2$`, D`$100\cdot 50$`, "5000"]], t: "Se på tallene før du velger metode." },
      D`Den tredje raden bruker *ikke* en kvadratsetning. 98 og 25 ligger ikke rundt et felles midttall. Da lønner det seg å bruke at 98 er nesten 100, og å trekke fra to ganger 25 til slutt.

      ### Tall som slutter på 5
      $35^2=1225$, $65^2=4225$ og $85^2=7225$. Se på tallene foran 25: $12=3\cdot 4$, $42=6\cdot 7$ og $72=8\cdot 9$. Er det alltid slik? Et tall som slutter på 5, kan skrives $10n+5$:

      $$(10n+5)^2=100n^2+100n+25=100\cdot n(n+1)+25$$

      Der står forklaringen. $n(n+1)$ hundrere, og så 25 til slutt. Nå vet vi at regelen gjelder for alle, ikke bare de tre vi prøvde.`,
      { regel: D`- Like langt fra et rundt tall: $(a-b)(a+b)=a^2-b^2$.
        - Kvadratet av et tall nær et rundt tall: første eller andre kvadratsetning.
        - Differansen mellom to kvadrater: summen ganger differansen.
        - Ingen av delene: del opp på en annen måte, eller bruk papir.`, navn: "Når lønner det seg?" },
      { feil: D`$97^2=100^2-3^2=9991$`, rett: D`$100^2-3^2$ er $97\cdot 103$. Kvadratet er $(100-3)^2=10\,000-600+9=9409$.` },
      { tenk: D`Et gjerde på 80 meter skal stå rundt et rektangel. Hva er størst, 20 m x 20 m, 18 m x 22 m eller 15 m x 25 m? Svar uten å regne ut arealene.`, svar: D`20 m x 20 m. De andre er $20^2-2^2$ og $20^2-5^2$. Jo lenger sidene er fra midten, desto mer mister du.` }
    ], oppg: [
      O(1, D`Regn i hodet: a) $29\cdot 31$ b) $53\cdot 47$ c) $21^2$ d) $49^2$`, D`a) 899 b) 2491 c) 441 d) 2401`),
      O(1, D`Regn i hodet: a) $45^2$ b) $95^2$ c) $115^2$`, D`a) 2025 b) 9025 c) 13 225`),
      O(2, D`Regn i hodet: a) $62^2-58^2$ b) $85^2-15^2$ c) $101^2-99^2$`, D`a) 480 b) 7000 c) 400`),
      O(2, D`Regn i hodet: a) $5,9\cdot 6,1$ b) $1,02^2$ c) $19,9^2$`, D`a) 35,99 b) 1,0404 c) 396,01`),
      O(3, D`Amira har 40 fliser på 25 cm x 25 cm. Rommet er 1,9 m x 2,1 m. Har hun nok, om vi ser bort fra kapp?`, D`Rommet er $2^2-0,1^2=3,99$ m². Hver flis er $0,0625$ m², og 40 fliser er 2,5 m². Nei. Hun trenger minst 64.`),
      O(3, D`Hvilken metode lønner seg? Velg, og regn ut: a) $32\cdot 28$ b) $32\cdot 25$ c) $32\cdot 32$ d) $32\cdot 99$`, D`a) $900-4=896$ b) $8\cdot 100=800$ c) $900+120+4=1024$ d) $3200-32=3168$. Andre veier er også mulige.`),
      O(4, D`$43\cdot 47=2021$ og $62\cdot 68=4216$. Begge har samme tier, og enerne har sum 10. Finn regelen, og vis hvorfor den stemmer.`, D`Tieren ganger tieren over gir hundrerne, og produktet av enerne kommer bak: $4\cdot 5=20$ og $3\cdot 7=21$. Bevis: $(10n+a)(10n+10-a)$ blir $100n^2+100n+a(10-a)$, altså $100\cdot n(n+1)+a(10-a)$.`),
      O(4, D`Regn ut $2027^2-2026^2$ i hodet. Hvilket mønster ser du når tallene følger etter hverandre?`, D`$(2027+2026)\cdot 1=4053$. Differansen er summen av de to tallene.`),
      O(5, D`Lag tre regnestykker som ser vonde ut, men som kan regnes i hodet med hver sin kvadratsetning. Bytt med noen, og forklar etterpå hvordan dere kom fram til dem.`, D`For eksempel $397\cdot 403=160\,000-9=159\,991$, $\;103^2=10\,609$ og $998^2=996\,004$.`)
    ] },
/* ---------------------------------------------------------------- 1D */
  { navn: "Vis at det alltid stemmer", ferd: ["m10-bevis"], antall: [1, 1, 1, 1, 1], inn: [
      D`Legg sammen to oddetall: $3+5=8$, $\;7+11=18$, $\;1+9=10$. Svaret blir et partall hver gang. Vil det alltid bli det? Du kan prøve med førti eksempler til, men det finnes uendelig mange oddetall. Eksempler kan gi deg troen på at noe er sant. De kan ikke bevise det.

      Skal du si noe om *alle* tall, må du skrive tallene slik at de står for alle. Da trengs bokstaver:`,
      { tab: [["Tallet er", "Skriv det som"], ["et partall", D`$2n$`], ["et oddetall", D`$2n+1$`], ["delelig med 3", D`$3n$`], ["to tall på rad", D`$n$ og $n+1$`], ["to vilkårlige partall", D`$2m$ og $2n$`]], t: D`$n$ og $m$ er hele tall.` },
      { eks: D`Bevis at summen av to oddetall alltid er et partall.`, los: [
        D`La tallene være $2m+1$ og $2n+1$. Vi bruker *to* bokstaver, for oddetallene trenger ikke være like.`,
        D`Summen er $2m+1+2n+1=2m+2n+2=2(m+n+1)$.`,
        D`Det er 2 ganger et helt tall, altså et partall. Vi har ikke bestemt $m$ og $n$, så dette gjelder for alle oddetall.`] },
      { f: svg(420, 122, [[20, 3, "bla"], [150, 5, "oransje"], [262, 8, "gronn"]].map(([x, n, f], j) => { let s = ""; const m = n >> 1; if (j < 2) { for (let i = 0; i < m; i++) for (let k = 0; k < 2; k++) s += C(x + i * 22, 34 + k * 22, 8, f, { o: .6 }); s += C(x + m * 22, 34, 8, f, { o: .6 }); } else { for (let i = 0; i < 1; i++) for (let k = 0; k < 2; k++) s += C(x + i * 22, 34 + k * 22, 8, "bla", { o: .6 }); for (let i = 2; i < 4; i++) for (let k = 0; k < 2; k++) s += C(x + 22 * i, 34 + k * 22, 8, "oransje", { o: .6 }); s += C(x + 22, 34, 8, "bla", { o: .6 }) + C(x + 22, 56, 8, "oransje", { o: .6 }); } return s + F.tx(x + (j < 2 ? m * 11 : 33), 98, ["2m + 1", "2n + 1", "2(m + n + 1)"][j], { s: 17 }); }).join("") + F.tx(108, 52, "+", { s: 24 }) + F.tx(228, 52, "=", { s: 24 }), "Prikker i to rader. Hvert oddetall har én prikk uten makker, og de to som er til overs, blir et par"), t: "Hvert oddetall har én prikk uten makker. Settes de sammen, får de to hverandre." },
      D`### Slik bygger du et bevis
      1. Skriv det du vet, med bokstaver.
      2. Regn, og gjør bare steg som alltid er lov.
      3. Skriv om til du *ser* det du skulle vise. Er det partall, skal 2 stå utenfor en parentes.
      4. Avslutt med en setning som sier hva du har vist.`,
      { eks: D`Forskjellen mellom to kvadrattall på rad: $4-1=3$, $\;9-4=5$, $\;16-9=7$. Vis at det alltid blir et oddetall, og finn hvilket.`, f: svg(236, 172, (() => { let s = ""; const f = ["graa", "bla", "gronn", "oransje", "rod"]; for (let i = 0; i < 5; i++) for (let k = 0; k < 5; k++) { const m = Math.max(i, k); s += C(24 + i * 30, 24 + k * 30, 10, f[m], { o: .55 }); } return s + [1, 3, 5, 7, 9].map((n, i) => tx(24 + 5 * 30 + 26, 29 + i * 30, "+ " + n, { s: 17, f: f[i] })).join("").replace("+ 1<", "1<"); })(), "Fem ganger fem prikker delt i vinkler med 1, 3, 5, 7 og 9 prikker", 260), los: [
        D`La tallene være $n$ og $n+1$. Forskjellen er $(n+1)^2-n^2$.`,
        D`Første kvadratsetning: $n^2+2n+1-n^2=2n+1$.`,
        D`$2n+1$ er et oddetall. Fra $n^2$ til $(n+1)^2$ er forskjellen altså summen av $n$ og $n+1$.`,
        D`Figuren viser det samme: Hver ny vinkel har to prikker mer enn den forrige. Derfor er også $1+3+5+7+9=5^2$.`] },
      D`### Ett moteksempel er nok
      Skal du vise at en påstand *ikke* alltid stemmer, trenger du bare ett tilfelle der den svikter. Det kalles et **moteksempel**.`,
      { eks: D`«Kvadratet av et tall er alltid større enn tallet.» Stemmer det?`, los: [
        D`Prøv tall av ulike slag, ikke bare 2, 3 og 4: null, én, brøker og negative tall.`,
        D`$0,5^2=0,25$, og det er mindre enn 0,5. Påstanden er feil. Den stemmer for tall over 1 og for negative tall, men det er ikke «alltid».`] },
      { feil: D`$n(n+1)$ er alltid et partall, for $1\cdot 2=2$, $\;2\cdot 3=6$ og $3\cdot 4=12$.`, rett: D`Påstanden er sann, men dette beviser den ikke. Et bevis: Av to tall på rad er alltid det ene et partall. Da inneholder produktet en faktor 2, og det er også et partall.` },
      { les: "Oddveigs kassetriks", av: "Hengt opp ved kassa på stasjonen", tekst: D`Tenk på et tall. Legg til 5. Gang med 2. Trekk fra 4. Del på 2. Trekk fra tallet du tenkte på. *Du står igjen med 3 kroner. De kan du bruke på en kaffekopp.*` },
      { tenk: D`Hvorfor virker kassetrikset for alle tall? Skriv det med $x$.`, svar: D`$x\to x+5\to 2x+10\to 2x+6\to x+3\to 3$. Tallet du tenkte på, blir trukket fra til slutt, og 3 står igjen.` }
    ], oppg: [
      O(1, D`Finn et moteksempel: a) «Alle primtall er oddetall.» b) «Når du deler på et tall, blir svaret mindre.» c) «Er $x^2=25$, så er $x=5$.»`, D`a) 2 b) For eksempel $6:0,5=12$ c) $x=-5$`),
      O(1, D`Skriv med bokstaver: a) tre hele tall på rad b) et tall som er 1 større enn et tall i femgangen c) summen av to partall`, D`For eksempel a) $n,\;n+1,\;n+2$ b) $5n+1$ c) $2m+2n$`),
      O(2, D`Bevis at summen av tre hele tall på rad alltid er delelig med 3. Hvilket av tallene er en tredel av summen?`, D`$n+(n+1)+(n+2)=3n+3=3(n+1)$. Det midterste.`),
      O(2, D`Lag et talltriks med minst fem steg som alltid ender på 10. Vis med $x$ at det virker.`, D`For eksempel: Tenk på et tall ($x$), gang med 3 ($3x$), legg til 30 ($3x+30$), del på 3 ($x+10$), trekk fra tallet du tenkte på (10).`),
      O(3, D`Bevis at produktet av to oddetall alltid er et oddetall.`, D`$(2m+1)(2n+1)=4mn+2m+2n+1=2(2mn+m+n)+1$. Det er 1 mer enn et partall.`),
      O(3, D`Alltid, noen ganger eller aldri? Begrunn. a) $2n+3$ er et oddetall b) $n^2+n+1$ er et partall c) $3n$ er et oddetall ($n$ er et helt tall)`, D`a) Alltid: $2(n+1)+1$. b) Aldri: $n^2+n=n(n+1)$ er alltid et partall, og så legges 1 til. c) Noen ganger, når $n$ er et oddetall.`),
      O(4, D`Et tresifret tall har sifrene $a$, $b$ og $c$. Vis at tallet er delelig med 9 når tverrsummen $a+b+c$ er det.`, D`Tallet er $100a+10b+c=99a+9b+(a+b+c)$. $99a+9b=9(11a+b)$ er alltid delelig med 9. Er tverrsummen også det, er hele summen det.`),
      O(4, D`Velg et tosifret tall med to ulike sifre, bytt om på sifrene og trekk det minste fra det største. Hva har alle svarene felles? Bevis det.`, D`$10a+b-(10b+a)=9a-9b=9(a-b)$. Svaret er alltid i nigangen.`),
      O(5, D`Hvor er feilen? $a=b$ gir $a^2=ab$, så $a^2-b^2=ab-b^2$, så $(a+b)(a-b)=b(a-b)$, så $a+b=b$. Med $a=b=1$ blir det $2=1$.`, D`I det siste steget er det delt på $a-b$. Siden $a=b$, er det null, og det er ikke lov å dele på null.`),
      O(5, D`Vis at $n(n+1)(n+2)(n+3)+1$ er et kvadrattall for $n=1$, 2 og 3. Finn et bevis for alle $n$. Hint: Gang $n$ med $n+3$ og $n+1$ med $n+2$, og kall $n^2+3n$ for $p$.`, D`$25=5^2$, $\;121=11^2$, $\;361=19^2$. $n(n+3)=p$ og $(n+1)(n+2)=p+2$. Da er $p(p+2)+1=p^2+2p+1=(p+1)^2$.`)
    ] },
/* ---------------------------------------------------------------- 1E */
  { navn: "Rasjonale uttrykk", ferd: ["m10-rasjonale"], antall: [1, 1, 1, 1, 1], inn: [
      D`Strømmen på verkstedet koster 4000 kroner for alle de ti månedene. Er de fire om det, blir det 1000 kroner på hver. Er de $x$ personer, blir det $\frac{4000}{x}$ kroner. Et slikt uttrykk, en brøk med bokstaver i, kalles et **rasjonalt uttrykk**. Det dukker opp hver gang noe skal deles på et antall du ikke kjenner ennå.

      Du regner med det som med vanlige brøker, men du må passe på én ting: Nevneren kan ikke være null. I $\frac{4000}{x}$ er $x=0$ forbudt, og i $\frac{6}{x-2}$ er $x=2$ det.

      ### Forkorte
      $\frac{12}{18}$ kan forkortes fordi $\frac{6\cdot 2}{6\cdot 3}$ inneholder den *samme faktoren* over og under streken. $\frac{6}{6}$ er 1, og å gange med 1 endrer ingenting. Med bokstaver er det likt. Derfor må du faktorisere før du forkorter:`,
      { eks: D`Forkort: a) $\frac{6x+12}{9}$ b) $\frac{x^2-9}{x+3}$ c) $\frac{x^2+5x}{x^2-25}$`, los: [
        D`a) $\frac{6(x+2)}{9}=\frac{2(x+2)}{3}$`,
        D`b) Konjugatsetningen: $\frac{(x+3)(x-3)}{x+3}=x-3$. Det gjelder når $x\ne -3$.`,
        D`c) $\frac{x(x+5)}{(x+5)(x-5)}=\frac{x}{x-5}$. Det gjelder når $x\ne -5$, og $x\ne 5$ er fortsatt forbudt.`] },
      { feil: D`$\frac{x+8}{8}=x$, for åtterne kan strykes.`, rett: D`Bare *faktorer* kan strykes, ikke ledd. Med $x=8$ er brøken $\frac{16}{8}=2$, ikke 8. Du kan dele den opp: $\frac{x+8}{8}=\frac{x}{8}+1$.` },
      D`### Legge sammen
      Brøker må ha samme nevner før de kan legges sammen. Tenk på biter: $\frac{x}{2}$ er halve og $\frac{x}{3}$ tredeler. Del begge i sjettedeler, så kan du telle dem.`,
      { f: stang([{ navn: "x", d: [[6, "", "bla"]] }, { navn: "x/2", d: [[1, "", "gul"], [1, "", "gul"], [1, "", "gul"]] }, { navn: "x/3", d: [[1, "", "gronn"], [1, "", "gronn"]] }], { b: 420, h: 26, v: 44, alt: "En stang med lengde x, en halvpart delt i tre sjettedeler og en tredel delt i to sjettedeler" }), t: "Tre sjettedeler og to sjettedeler av x er til sammen fem sjettedeler av x." },
      { eks: D`Skriv som én brøk: a) $\frac{x}{2}+\frac{x}{3}$ b) $\frac{3}{x}-\frac{1}{2x}$ c) $\frac{x+1}{4}-\frac{x-3}{6}$`, los: [
        D`a) Fellesnevner 6: $\frac{3x}{6}+\frac{2x}{6}=\frac{5x}{6}$.`,
        D`b) Fellesnevner $2x$: $\frac{6}{2x}-\frac{1}{2x}=\frac{5}{2x}$.`,
        D`c) Fellesnevner 12: $\frac{3(x+1)-2(x-3)}{12}=\frac{3x+3-2x+6}{12}=\frac{x+9}{12}$. Brøkstreken virker som en parentes, så begge leddene i den andre telleren skifter fortegn.`] },
      D`### Likninger med $x$ i nevneren
      Gang begge sider med nevneren, så er brøken borte. Kontroller til slutt at løsningen ikke er et av de forbudte tallene.`,
      { eks: D`En gjeng deler en regning på 900 kroner. Tre av dem har glemt kortet, og de andre må betale 180 kroner hver. Hvor mange er de i gjengen?`, los: [
        D`Er de $x$, er det $x-3$ som betaler: $\frac{900}{x-3}=180$.`,
        D`Gang med $x-3$: $900=180(x-3)$. Del på 180: $5=x-3$.`,
        D`$x=8$. Nevneren er da 5 og ikke null. De er åtte, og fem betaler 180 kroner hver.`] },
      { regel: D`- *Forkorte:* faktoriser teller og nevner, og stryk felles faktorer.
        - *Legge sammen og trekke fra:* finn fellesnevner, og sett parentes rundt tellerne.
        - *Gange:* teller ganger teller, nevner ganger nevner. *Dele:* gang med den omvendte brøken.
        - *Likninger:* gang med nevneren.
        - Tall som gjør en nevner til null, er aldri lov.`, navn: "Brøk med bokstaver" },
      { tenk: D`Regn ut $\frac{x^2-9}{x+3}$ for $x=-2,9$ og $x=-3,1$. Hva skjer for $x=-3$? Er $\frac{x^2-9}{x+3}$ og $x-3$ det samme?`, svar: D`$-5,9$ og $-6,1$. For $x=-3$ står det $\frac{0}{0}$, og det er ikke et tall. Uttrykkene er like overalt ellers, så de er nesten, men ikke helt, det samme.` }
    ], oppg: [
      O(1, D`Forkort: a) $\frac{10x}{15}$ b) $\frac{4x+8}{4}$ c) $\frac{x^2}{3x}$`, D`a) $\frac{2x}{3}$ b) $x+2$ c) $\frac{x}{3}$ (når $x\ne 0$)`),
      O(1, D`Hvilke verdier av $x$ er forbudt? a) $\frac{5}{x-7}$ b) $\frac{x-7}{5}$ c) $\frac{1}{x(x+4)}$`, D`a) 7 b) ingen c) 0 og $-4$`),
      O(2, D`Skriv som én brøk: a) $\frac{x}{4}+\frac{x}{6}$ b) $\frac{2}{x}+\frac{5}{x}$ c) $\frac{x+3}{2}-\frac{x}{4}$`, D`a) $\frac{5x}{12}$ b) $\frac{7}{x}$ c) $\frac{x+6}{4}$`),
      O(2, D`Løs likningene: a) $\frac{24}{x}=3$ b) $\frac{30}{x+1}=5$ c) $\frac{x}{2}+\frac{x}{5}=14$`, D`a) $x=8$ b) $x=5$ c) $x=20$`),
      O(3, D`Forkort: a) $\frac{x^2-16}{2x+8}$ b) $\frac{x^2+6x+9}{x+3}$ c) $\frac{x^2+7x+10}{x^2+2x}$`, D`a) $\frac{x-4}{2}$ b) $x+3$ c) $\frac{(x+2)(x+5)}{x(x+2)}=\frac{x+5}{x}$`),
      O(3, D`Finn feilen: $\frac{x^2+4}{x+2}=x+2$. Prøv med $x=1$, og forklar hva eleven har tenkt.`, D`$\frac{5}{3}$ er ikke 3. Eleven har trodd at $x^2+4=(x+2)^2$, eller strøket ledd for ledd. $x^2+4$ kan ikke faktoriseres, så brøken kan ikke forkortes.`),
      O(4, D`Regn ut: a) $\frac{x}{3}\cdot \frac{6}{x^2}$ b) $\frac{x+1}{4}:\frac{x+1}{8}$ c) $\frac{x^2-1}{5}\cdot \frac{10}{x-1}$`, D`a) $\frac{2}{x}$ b) 2 c) $2(x+1)$`),
      O(4, D`En klasse leier buss for 6000 kr. Kommer det fem elever til, blir det 40 kr billigere på hver. Sett opp en likning, og prøv deg fram til hvor mange som var med først.`, D`$\frac{6000}{x}-\frac{6000}{x+5}=40$. $x=25$ gir $240-200=40$.`),
      O(5, D`Vis at $\frac{1}{n}-\frac{1}{n+1}=\frac{1}{n(n+1)}$. Bruk det til å regne ut $\frac{1}{1\cdot 2}+\frac{1}{2\cdot 3}+\frac{1}{3\cdot 4}+\ldots +\frac{1}{39\cdot 40}$.`, D`$\frac{n+1-n}{n(n+1)}=\frac{1}{n(n+1)}$. Summen blir $1-\frac{1}{2}+\frac{1}{2}-\frac{1}{3}+\ldots -\frac{1}{40}$. Alt i midten faller bort, og svaret er $1-\frac{1}{40}=\frac{39}{40}$.`)
    ] },
/* ---------------------------------------------------------------- 1F */
  { navn: "Test deg selv", inn: [
      D`Den første uka på stasjonen gikk med til å rydde. Bak en hylle med gamle kart fant Khalid lappen med kassetrikset. Han prøvde det på alle som kom innom, og ingen klarte å lure det. «Det er ikke rart», sa Amira. «Du kan ikke prøve deg fram til at det alltid virker. Men du kan regne det ut én gang.» Hun skrev $x$ på baksiden av lappen.

      Når du har vist noe med bokstaver, er du ferdig med det. Du trenger ikke prøve igjen med nye tall.

      ### Slik angriper du et uttrykk
      I avsnittene før visste du hvilken regel du skulle øve på. Her, på en prøve og på eksamen er oppgavene blandet, og da må du kjenne igjen formen selv. Se på uttrykket et øyeblikk før du skriver. Spør: Er dette en sum eller et produkt? Hvilken form trenger jeg til slutt?`,
      { tab: [["Ser du …", "Prøv"], ["samme tall eller bokstav i alle ledd", "å sette den utenfor"], ["to kvadrater med minus mellom", D`$(a+b)(a-b)$`], [D`$x^2$, $x$ og et tall`, "sum og produkt"], ["en brøk med flere ledd", "å faktorisere først"], ["en påstand om alle tall", "et moteksempel, og så et bevis"]], t: "Kjennetegn og verktøy." },
      D`Står du fast, kan du sette inn et tall for $x$. Det løser ikke oppgaven, men det viser om to uttrykk kan være like, og det avslører de fleste fortegnsfeil. Velg et tall som ikke er 0, 1 eller 2, for der kan ulike uttrykk få samme verdi ved en tilfeldighet: $2^2=2\cdot 2=2+2$.

      Når flere veier fører fram, velg den med færrest steg der noe kan gå galt. Her er et eksempel på hvor mye det kan bety:`,
      { eks: D`Vis at $\frac{(x+4)^2-(x-4)^2}{8}$ alltid er $2x$, og bruk det til å regne ut $\frac{104^2-96^2}{8}$ i hodet.`, los: [
        D`Telleren kan ganges ut, men konjugatsetningen er raskere: $(x+4+x-4)(x+4-x+4)=2x\cdot 8=16x$.`,
        D`$\frac{16x}{8}=2x$.`,
        D`104 og 96 er $100+4$ og $100-4$, så $x=100$ og svaret er 200.`,
        D`Den lange veien er $104^2=10\,816$ og $96^2=9216$, differansen 1600, og så dele på 8. Den gir også 200, men med fire regnestykker i stedet for ett.`] },
      D`Dette bør du kunne før du går videre:
      - gange ut og faktorisere, og kontrollere med et tall
      - tegne figuren som hører til hver kvadratsetning
      - velge en lur måte å regne i hodet på
      - skrive et bevis med bokstaver, og finne et moteksempel
      - forkorte en brøk ved å faktorisere først`
    ], oppg: [
      O(1, D`Gang ut: a) $(x+9)^2$ b) $(x-1)(x+6)$ c) $10-2(x-3)$`, D`a) $x^2+18x+81$ b) $x^2+5x-6$ c) $16-2x$`),
      O(1, D`Regn i hodet: a) $39\cdot 41$ b) $102^2$ c) $25^2-15^2$`, D`a) 1599 b) 10 404 c) 400`),
      O(2, D`Faktoriser: a) $x^2-36$ b) $x^2+3x-28$ c) $5x^2-45$ d) $x^2-6x+9$`, D`a) $(x+6)(x-6)$ b) $(x+7)(x-4)$ c) $5(x+3)(x-3)$ d) $(x-3)^2$`),
      O(3, D`Forkort $\frac{x^2-x-12}{x^2-16}$. Hvilke verdier av $x$ er ikke lov?`, D`$\frac{(x+3)(x-4)}{(x+4)(x-4)}=\frac{x+3}{x+4}$. $x$ kan ikke være 4 eller $-4$.`),
      O(3, D`«Er $a>b$, så er $a^2>b^2$.» Finn et moteksempel. Hva må du legge til for at påstanden skal være sann?`, D`For eksempel $a=1$ og $b=-3$. Den er sann når begge tallene er positive.`),
      O(4, D`Bevis at summen av fire hele tall på rad *aldri* er delelig med 4.`, D`$4n+6=4(n+1)+2$. Resten når du deler på 4, er alltid 2.`),
      O(4, D`En kvadratisk plen med side $x$ meter får en gangvei som er 1 m bred på alle fire sider, utenfor plenen. Gangveien er 44 m². Hvor stor er plenen?`, D`$(x+2)^2-x^2=4x+4=44$, så $x=10$. Plenen er 100 m².`),
      O(5, D`Velg tre tall på rad. Gang det første med det siste, og sammenlikn med kvadratet av det midterste. Gjør det samme med tallene $n-2$, $n$ og $n+2$. Formuler en regel, og bevis den.`, D`$(n-1)(n+1)=n^2-1$ og $(n-2)(n+2)=n^2-4$. Regel: Produktet av to tall som ligger $d$ fra $n$ på hver side, er $d^2$ mindre enn $n^2$. Det er konjugatsetningen.`)
    ] }
  ],
  sam: [
    D`Å gange ut er å gå fra produkt til sum. Å faktorisere er å gå motsatt vei.`,
    D`$x^2+bx+c=(x+p)(x+q)$ når $p$ og $q$ har sum $b$ og produkt $c$.`,
    D`$(a+b)^2=a^2+2ab+b^2$, $\;(a-b)^2=a^2-2ab+b^2$ og $(a+b)(a-b)=a^2-b^2$.`,
    D`Et bevis med bokstaver gjelder for alle tall. Eksempler beviser ingenting, men ett moteksempel er nok til å felle en påstand.`,
    D`Bare felles faktorer kan forkortes. Faktoriser derfor først, og husk at nevneren aldri kan være null.`],
  samf: `<div style="display:flex;flex-wrap:wrap;gap:.8em 1.6em;align-items:center;justify-content:center;width:100%"><div style="width:11.5em">${felt([3, 1.2], [3, 1.2], ["a²", "ab", "ab", "b²"], { navnB: ["a", "b"], navnH: ["a", "b"], k: 38 })}</div><div style="width:12em">${STRIPER()}</div><div style="width:23em;max-width:100%">${KONJ()}</div></div>` }
]);
}
