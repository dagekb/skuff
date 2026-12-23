/* Lærebok: Matte 8. Her står tegnesakene, ordlista og kapittel 1. Resten ligger i matte-8b.js og utover, som henter tegnesakene med BOKER["matte-8"].hj.
   Rammen: fire elever låner veverihallen i Kverndal (finnes ikke) i 40 uker. Tallene henger sammen gjennom hele boka, så ikke endre ett uten å regne over alle:
   - Gulvet er 24 m x 18 m = 432 m2. Soner: verksted 144 (1/3), scene 108 (1/4), kafé 72 (1/6), stille sone 54 (1/8), gang og lager 54 (1/8). Høyden inne under himlingen er 4,2 m, veggen ute er 84 skift à 7,7 cm, altså ca. 6,5 m.
   - Avtalen: høyst 120 personer, kontingent høyst 120 kr per hallår, høyst 6 utleiekvelder, lyset betaler gjengen selv, 40 000 kr i startstøtte én gang, og i uke 38 et budsjett for neste år uten støtte.
   - Lys: 48 lamper à 125 W = 6 kW. Åpent 30 timer i uka. 180 kWh à 1,50 kr = 270 kr i uka, 10 800 kr på 40 uker. LED-lamper: 48 à 300 kr = 14 400 kr, og halvt forbruk.
   - Utleie: 250t + 400 kr. En kveld på 5 timer er 1650 kr, seks kvelder 9900 kr.
   - Medlemmer: 60 i uke 4, 120 i uke 20, 150 i uke 38. Skolen har 240 elever.
   - Neste år. Inn: 150 · 120 = 18 000, utleie 9900, kafé 3200 = 31 100. Ut: lys 10 800, internett 3600, materialer 12 000, vedlikehold og renhold 9600 = 36 000. Det mangler 4900 kr.
   - Tallene på stolpen: 956 1056 824 160 1852 0 6606 9513 9678 9480 6408. 14 tråder, alle er mindre enn 2^14 = 16 384. Hvert tall er en rad i totallsystemet, og mønsteret er to ord. Løsningen står bare i 12D og i fasiten der.
   - Taket: seks tagger, hver med grunnlinje 4 m og loddrett side 2,3 m (4,2 + 2,3 = 6,5), vinkler 90, 60 og 30 grader. Lyset kan stå av halve tiden: 0,5 · 10 800 = 5400, og budsjettet går 500 kr i pluss.
   - Veveriet stengte fredag 30. november 1979. Himlingen kom i 1974. Taket ble lagt om i 1996. */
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
/* ---------- Hallen ---------- */
// Grunnplanen, 24 m x 18 m. sone: navn eller areal i sonene
const SONER = [["Verksted", 0, 0, 8, 18, "bla", 144], ["Scene", 8, 0, 12, 9, "oransje", 108], ["Kafé", 8, 9, 8, 9, "gronn", 72], ["Stille", 16, 9, 6, 9, "lilla", 54]];
const hall = ({ m = 15, navn = true, areal = false, rute = 0, mal = true, soner = true, ekstra, alt = "Grunnplan av hallen, 24 meter lang og 18 meter bred" } = {}) => { const x0 = 12, y0 = mal ? 34 : 8, X = v => x0 + v * m, Y = v => y0 + (18 - v) * m; let s = "";
  if (soner) { SONER.forEach(([t, x, y, b, h, f, a]) => { s += R(X(x), Y(y + h), b * m, h * m, f, { w: 1.6 }) + (navn ? F.tx(X(x + b / 2), Y(y + h / 2) + (areal ? -2 : 6), t, { s: 16 }) : "") + (areal ? F.tx(X(x + b / 2), Y(y + h / 2) + 18, a + " m²", { s: 15, v: 600 }) : ""); }); s += P(`M${X(20)} ${Y(0)}V${Y(9)}H${X(22)}V${Y(18)}H${X(24)}V${Y(0)}z`, "graa", { w: 1.6 }) + (navn ? F.tx(X(22), Y(4.5) + (areal ? -2 : 6), "Lager", { s: 15 }) : "") + (areal ? F.tx(X(22), Y(4.5) + 18, "54 m²", { s: 14, v: 600 }) : ""); }
  if (rute) for (let v = rute; v < 24; v += rute) { s += L(X(v), Y(0), X(v), Y(18), { b: 1.6, f: "rod" }); if (v < 18) s += L(X(0), Y(v), X(24), Y(v), { b: 1.6, f: "rod" }); }
  s += R(X(0), Y(18), 24 * m, 18 * m, "none", { w: 3.4 }); if (mal) s += maal(X(0), 24, X(24), 24, "24 m") + maal(X(24) + 13, Y(18), X(24) + 13, Y(0), "18 m", { dx: 8, dy: 5, a: "start" });
  return svg(24 * m + (mal ? 74 : 24), y0 + 18 * m + 8, s + (ekstra ? ekstra(X, Y) : ""), alt, 480); };
const STOLPE = [956, 1056, 824, 160, 1852, 0, 6606, 9513, 9678, 9480, 6408];
// Tallene på stolpen, slik de står: på en gul lapp med rød skrift
const stolpe = () => svg(300, 196, R(4, 4, 292, 188, "gul", { o: .16, w: 1.6 }) + F.tx(150, 32, "Siste mønster · 14 tråder", { s: 17 }) + L(24, 42, 276, 42, { b: 1.4 }) + STOLPE.map((t, i) => F.tx(i < 6 ? 128 : 236, 66 + (i % 6) * 22, tall(t), { s: 18, f: "rod", a: "end" })).join(""), "Elleve tall under teksten «Siste mønster, 14 tråder»: " + STOLPE.map(t => tall(t)).join(", "), 330);
// Vevmønster: rader som tekst med X der tråden er hevet
const vev = (rader, { s = 22, f = "rod", tal, vekt, kol = 14, maks } = {}) => { const v = tal ? 76 : 6, o = vekt ? 48 : 6; let u = ""; if (vekt) for (let i = 0; i < kol; i++) u += `<g transform="rotate(-90 ${v + i * s + s / 2 + 4.5} ${o - 6})">${F.tx(v + i * s + s / 2 + 4.5, o - 6, tall(2 ** (kol - 1 - i)), { s: 13.5, a: "start", v: 600 })}</g>`;
  rader.forEach((r, j) => { if (tal) u += F.tx(v - 10, o + j * s + s * .74, tall(tal[j]), { s: 16, a: "end" }); for (let i = 0; i < kol; i++) u += `<rect x="${v + i * s}" y="${o + j * s}" width="${s}" height="${s}" fill="${r[i] === "X" ? fv(f) : "var(--kort)"}" stroke="${K}" stroke-width="1" stroke-opacity=".55"/>`; });
  return svg(v + kol * s + 6, o + rader.length * s + 6, u, "Rutenett med fylte og tomme ruter", maks || (v + kol * s) * 1.15); };
const biter = t => t.toString(2).padStart(14, "0").replace(/1/g, "X").replace(/0/g, ".");
/* ---------- Mønstre ---------- hver figur er [bredde, høyde, tegning], og rekkefig setter dem ved siden av hverandre */
const MON = {
  kvadrat: (n, s = 30) => { let u = ""; for (let i = 0; i <= n; i++) { u += L(i * s, 0, i * s, s, { f: i ? "bla" : "rod", b: 4 }); if (i < n) u += L(i * s + 3, 0, i * s + s - 3, 0, { f: "bla", b: 4 }) + L(i * s + 3, s, i * s + s - 3, s, { f: "bla", b: 4 }); } return [n * s, s, u]; },
  trekant: (n, s = 34) => { const h = s * .87; let u = ""; const p = i => [i * s / 2, i % 2 ? 0 : h]; for (let i = 0; i <= n; i++) { u += L(...p(i), ...p(i + 1), { f: i ? "bla" : "rod", b: 4 }); if (i < n) u += L(...p(i), ...p(i + 2), { f: "bla", b: 4 }); } return [(n + 1) * s / 2, h, u]; },
  bord: (n, s = 26) => { let u = R(10, 13, n * s, s, "bla"); for (let i = 1; i < n; i++) u += L(10 + i * s, 13, 10 + i * s, 13 + s, { b: 1.6 }); for (let i = 0; i < n; i++) u += C(10 + (i + .5) * s, 5, 5, "oransje", { w: 1.4 }) + C(10 + (i + .5) * s, 21 + s, 5, "oransje", { w: 1.4 }); return [n * s + 20, s + 26, u + C(4, 13 + s / 2, 5, "rod", { w: 1.4 }) + C(16 + n * s, 13 + s / 2, 5, "rod", { w: 1.4 })]; },
  bed: (n, s = 17) => { let u = ""; for (let i = 0; i < n + 2; i++) for (let j = 0; j < 3; j++) u += R(i * s, j * s, s, s, j === 1 && i > 0 && i <= n ? "gronn" : "graa", { o: j === 1 && i > 0 && i <= n ? .5 : .16, w: 1.4 }); return [(n + 2) * s, 3 * s, u]; },
  trapp: (n, s = 18) => { let u = ""; for (let i = 0; i < n; i++) for (let j = 0; j <= i; j++) u += R(i * s, (n - 1 - j) * s, s, s, "oransje", { o: .4, w: 1.4 }); return [n * s, n * s, u]; },
  dobbel: (n, s = 18) => { let u = ""; for (let i = 0; i <= n; i++) for (let j = 0; j < n; j++) u += R(i * s, (n - 1 - j) * s, s, s, i > j ? "oransje" : "bla", { o: .4, w: 1.4 }); return [(n + 1) * s, n * s, u]; },
  kant: (n, s = 18) => { let u = ""; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) u += R(i * s, (n - 1 - j) * s, s, s, ["bla", "oransje", "gronn", "lilla", "rod", "turkis"][Math.max(i, j) % 6], { o: .42, w: 1.4 }); return [n * s, n * s, u]; },
  kryss: (n, s = 14) => { let u = R(n * s, n * s, s, s, "rod", { o: .6, w: 1.4 }); for (let i = 1; i <= n; i++) for (const [x, y] of [[0, 1], [0, -1], [1, 0], [-1, 0]]) u += R((n + x * i) * s, (n + y * i) * s, s, s, "bla", { o: .4, w: 1.4 }); return [(2 * n + 1) * s, (2 * n + 1) * s, u]; },
  ramme: (n, s = 15) => { let u = ""; for (let i = 0; i < n + 2; i++) for (let j = 0; j < n + 2; j++) { const k = i === 0 || j === 0 || i === n + 1 || j === n + 1; u += R(i * s, j * s, s, s, k ? "lilla" : "none", { o: .4, w: k ? 1.4 : .6 }); } return [(n + 2) * s, (n + 2) * s, u]; }
};
const rekkefig = (slag, ns, { luft = 34, navn = n => "Figur " + n, under, alt } = {}) => { const l = ns.map(n => MON[slag](n)), H = Math.max(...l.map(x => x[1])), B = l.map(x => Math.max(x[0], 52)); let x = 8, u = ""; l.forEach(([b, h, t], i) => { u += `<g transform="translate(${n1(x + (B[i] - b) / 2)} ${n1(8 + H - h)})">${t}</g>` + F.tx(x + B[i] / 2, H + 32, navn(ns[i]), { s: 15 }) + (under ? F.tx(x + B[i] / 2, H + 52, under(ns[i]), { s: 15, f: "rod" }) : ""); x += B[i] + luft; }); return svg(x - luft + 8, H + (under ? 60 : 40), u, alt || "Figur " + ns.join(", ") + " i et mønster", Math.min(560, (x - luft) * 1.15)); };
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
// Den tomme hallen sett innenfra i perspektiv. x er bredden (0–18 m), z lengden (0–24 m) og y høyden
const forside = () => {
  const p = (x, y, z) => { const k = 200 / (z + 5.4); return [n1(200 + (x - 9) * k), n1(132 - (y - 5.4) * k)]; }, fl = (h, f, o = 1, m = "") => `<path d="M${h.map(q => p(...q).join(" ")).join("L")}z" fill="${f}" fill-opacity="${o}" ${m}/>`, st = (a, b, f, w, m = "") => `<path d="M${p(...a).join(" ")}L${p(...b).join(" ")}" stroke="${f}" stroke-width="${w}" stroke-linecap="round" ${m}/>`, N = -4.4; let s = `<rect width="400" height="400" fill="#2c3352"/>`;
  s += fl([[0, 8, N], [18, 8, N], [18, 8, 24], [0, 8, 24]], "#3a4268") + fl([[0, 0, N], [0, 8, N], [0, 8, 24], [0, 0, 24]], "#b5674f") + fl([[18, 0, N], [18, 8, N], [18, 8, 24], [18, 0, 24]], "#9c5644") + fl([[0, 0, 24], [18, 0, 24], [18, 8, 24], [0, 8, 24]], "#c67a5f") + fl([[0, 0, N], [18, 0, N], [18, 0, 24], [0, 0, 24]], "#e6d3b0");
  for (let z = -2; z < 24; z += 6) s += fl([[6.5, 8, z], [11.5, 8, z], [11.5, 8, z + 3.4], [6.5, 8, z + 3.4]], "#cfe8f7");
  [["#5b8def", 0, 0, 18, 8], ["#e98a3a", 9, 8, 18, 20], ["#2f9e6e", 0, 8, 9, 16], ["#8a63d2", 0, 16, 9, 22]].forEach(([f, a, z, b, y]) => { s += fl([[a + .25, 0, z + .3], [b - .25, 0, z + .3], [b - .25, 0, y - .3], [a + .25, 0, y - .3]], f, .5, `stroke="${f}" stroke-width="2.4"`); });
  for (const x of [0, 18]) for (let z = -3; z < 23; z += 5) { const q = [[x, 2.2, z], [x, 6.6, z], [x, 6.6, z + 3], [x, 2.2, z + 3]]; s += fl(q, "#d8eefb", 1, `stroke="#5e3327" stroke-width="2.4"`) + st([x, 4.4, z], [x, 4.4, z + 3], "#5e3327", 1.6) + st([x, 2.2, z + 1.5], [x, 6.6, z + 1.5], "#5e3327", 1.6); if (!x) s += fl([[0, 0, z + .4], [0, 0, z + 3.4], [6.6, 0, z + 5.4], [6.6, 0, z + 2.4]], "#fffbe6", .34); }
  for (let z = 3; z <= 24; z += 5) s += st([0, 7.2, z], [18, 7.2, z], "#1d2238", n1(50 / (z + 6))) + st([0, 7.2, z], [9, 8, z], "#1d2238", n1(26 / (z + 6))) + st([18, 7.2, z], [9, 8, z], "#1d2238", n1(26 / (z + 6)));
  s += fl([[6.6, 0, 24], [11.4, 0, 24], [11.4, 4.4, 24], [6.6, 4.4, 24]], "#4a2a22") + st([9, 0, 24], [9, 4.4, 24], "#c67a5f", 1.2);
  // målebånd langs gulvet, og fire som måler
  s += st([12.6, 0, .2], [12.6, 0, 23], "#c1263b", 3) + st([12.1, 0, 23], [13.1, 0, 23], "#c1263b", 2.4) + st([12.1, 0, .2], [13.1, 0, .2], "#c1263b", 3) + st([1, 0, 23.4], [17, 0, 23.4], "#c1263b", 2.2);
  const folk = (x, z, f, b, arm) => { const [a, y] = p(x, 0, z), h = 1.7 * 200 / (z + 5.4), w = h * .15; return `<g transform="translate(${a} ${y})"><ellipse rx="${n1(w * 1.7)}" ry="${n1(w * .4)}" fill="#1d2238" fill-opacity=".3"/><path d="M${n1(-w * .7)} 0V${n1(-h * .46)}H${n1(w * .7)}V0H${n1(w * .12)}V${n1(-h * .3)}H${n1(-w * .12)}V0z" fill="#26304f"/><path d="M${n1(-w)} ${n1(-h * .44)}V${n1(-h * .72)}Q${n1(-w)} ${n1(-h * .82)} 0 ${n1(-h * .82)}T${n1(w)} ${n1(-h * .72)}V${n1(-h * .44)}z" fill="${f}"/><path d="M${n1(arm * w * .8)} ${n1(-h * .74)}L${n1(arm * w * 2.3)} ${n1(-h * .56)}" stroke="${f}" stroke-width="${n1(w * .6)}" stroke-linecap="round"/><circle cy="${n1(-h * .91)}" r="${n1(h * .088)}" fill="${b}"/></g>`; };
  s += folk(15.2, 13, "#f2c14e", "#3b2a22", -1) + folk(3.4, 9.5, "#e4572e", "#7a4a2b", 1) + folk(6.3, 3.4, "#3bb273", "#1f1a17", -1) + folk(11.6, .6, "#f4f1ea", "#a4663a", 1);
  const merke = (x, y, t, b) => `<rect x="${x - b / 2}" y="${y - 17}" width="${b}" height="25" rx="4" fill="#fff"/>` + F.tx(x, y + 2, t, { s: 17, f: "rod" }); return F.svg(400, 400, `<defs><clipPath id="hallk"><rect width="400" height="400"/></clipPath></defs><g clip-path="url(#hallk)">${s}</g>` + merke(268, 218, "24 m", 58) + merke(200, 152, "18 m", 58), { alt: "En tom fabrikkhall med soner malt på gulvet og fire som måler" });
};
const hj = { D, K, n1, tx, L, R, C, P, svg, inni, maal, graf, geo, linje, intervall, felt, stang, tre, maskin, hall, SONER, stolpe, STOLPE, vev, biter, MON, rekkefig, kode, ark, tabell, stolper, O, abc, svar };
bok("matte-8", { navn: "Matte 8", under: "Tall, bokstaver og en tom hall", fag: ["matte"], trinn: 8, sett: ["matte-8"], hj, forside,
  om: D`Fire elever får låne en tom veverihall i 40 uker. Skal de få beholde den, må tallene gå opp: gulvet, lyset, prisene og budsjettet. På en stolpe står det elleve tall som ingen skjønner.

  Dette er året da bokstavene kommer inn i matematikken for alvor. Du lærer å lage uttrykk og formler, løse likninger og ulikheter, vise sammenhenger med grafer og skrive små programmer i Python. Du regner med potenser, røtter, brøk og prosent, og du finner ut hvorfor reglene er sanne, før de står i ramme.

  Hver del har gjennomregnede eksempler, oppgaver på fem nivåer og full fasit. Hvert kapittel slutter med «Test deg selv», der du må finne ut selv hva slags oppgave du har foran deg.`,
  bruk: D`Boka har tolv kapitler, og hvert kapittel er delt i avsnitt som heter 1A, 1B og så videre. **Eksemplene** er regnet helt ut. Dekk gjerne til løsningen og prøv selv først. **Regelen** i ramme kommer etter begrunnelsen, for en regel du skjønner, er lettere å huske. Spørsmål med nummer midt i teksten er der for at du skal tenke før du leser videre.

  Oppgavene har fem nivåer. Du trenger ikke gjøre alle. Regn i egen bok, og skriv mellomregningen: Når svaret er galt, er det den du trenger. Svarene står i fasiten bakerst. Har oppgaven flere mulige svar, står det «for eksempel».

  Gjennom hele boka følger vi fire elever som låner en tom fabrikkhall. **Stedet Kverndal, veveriet, avtalen og folkene er oppdiktet.** Prisene er også våre egne, men de ligner på priser i Norge i 2026. Matematikken er ekte, og det er også alt som står under «Visste du?».

  På skuff.no/skolen finner du flere oppgaver til hvert avsnitt og prøver på hver vanskelighetsgrad.`,
  ord: {
    algoritme: "En oppskrift som er så nøyaktig at en maskin kan følge den.",
    "assosiativ lov": D`Rekkefølgen på utregningene kan velges fritt når det bare er pluss eller bare gange: $(a+b)+c=a+(b+c)$.`,
    celle: "En rute i et regneark. Den har navn etter kolonnen og raden, for eksempel B2.",
    "det hele": "Det som er 100 % i et regnestykke med prosent.",
    "distributiv lov": D`$a(b+c)=ab+ac$. Tallet utenfor parentesen ganges med hvert ledd inni.`,
    eksponent: D`Det lille tallet i en potens. I $2^5$ er eksponenten 5.`,
    faktor: "Et tall eller uttrykk som ganges med et annet.",
    fellesnevner: "Et tall alle nevnerne går opp i. Den minste er minste felles multiplum av nevnerne.",
    "forkorte (brøk)": "Dele teller og nevner på det samme tallet. Verdien er den samme.",
    formel: "En regel skrevet med bokstaver og likhetstegn, som viser hvordan én størrelse regnes ut fra andre.",
    frekvens: "Hvor mange ganger en verdi er med.",
    "funksjon (matematikk)": D`En sammenheng der hver $x$ gir nøyaktig én $y$.`,
    "funksjon (programmering)": "En navngitt bit kode som tar imot verdier og kan gi et svar tilbake.",
    generalisere: "Finne en regel som gjelder for alle tilfeller, ikke bare for dem du har prøvd.",
    gjennomsnitt: "Summen av verdiene delt på hvor mange de er.",
    grunntall: D`Tallet som ganges med seg selv i en potens. I $2^5$ er grunntallet 2.`,
    hendelse: "Det du vil finne sannsynligheten for. Den kan bestå av ett eller flere utfall.",
    "høyde (i en figur)": "Avstanden fra grunnlinja til toppen, målt vinkelrett på grunnlinja.",
    innrykk: "Mellomrommet foran en kodelinje. Det viser hva som hører til en løkke, et vilkår eller en funksjon.",
    "kommutativ lov": D`Rekkefølgen spiller ingen rolle i pluss og gange: $a+b=b+a$ og $a\cdot b=b\cdot a$.`,
    konstant: "Et tall i et uttrykk som ikke endrer seg.",
    konstantledd: D`Tallet $b$ i $y=ax+b$. Det viser hvor grafen krysser $y$-aksen.`,
    kvadratrot: D`Kvadratroten av $a$ er tallet som ikke er negativt, og som ganget med seg selv gir $a$. $\sqrt{49}=7$.`,
    ledd: "De delene av et uttrykk som er skilt med pluss og minus. Også tallene i en tallfølge.",
    likebeint: "En trekant med to like lange sider. Vinklene ved grunnlinja er like store.",
    likning: "To uttrykk med likhetstegn mellom, der minst ett tall er ukjent.",
    "lineær funksjon": D`En funksjon som kan skrives $y=ax+b$. Grafen er en rett linje.`,
    "logisk feil": "En feil som gjør at programmet kjører, men gir galt svar.",
    løkke: "Kode som gjentas.",
    median: "Verdien i midten når tallene står i rekkefølge. Med to i midten er det gjennomsnittet av dem.",
    "minste felles multiplum (mfm)": "Det minste tallet som to eller flere tall går opp i.",
    moteksempel: "Ett eksempel som viser at en påstand ikke alltid er sann.",
    "motsatt tall": D`Tallet like langt fra null på den andre siden. Det motsatte av $-4$ er 4.`,
    nabovinkler: "To vinkler som ligger ved siden av hverandre på en rett linje. Summen er 180°.",
    parallell: "To linjer som har samme retning og aldri møtes.",
    parallellogram: "En firkant med to par parallelle sider.",
    potens: D`Gjentatt ganging med samme tall: $2^5=2\cdot 2\cdot 2\cdot 2\cdot 2$.`,
    primtall: "Et helt tall større enn 1 som bare 1 og tallet selv går opp i.",
    primtallsfaktorisering: D`Et tall skrevet som et produkt av primtall: $60=2^2\cdot 3\cdot 5$.`,
    promille: "Av tusen. 1 ‰ er 0,1 %.",
    prosent: "Av hundre. 35 % er 35 hundredeler.",
    prosentpoeng: "Forskjellen mellom to prosenttall.",
    "prøve (likning)": "Kontroll der du setter løsningen inn i den opprinnelige likningen.",
    regneark: "Et rutenett der cellene kan regne ut verdier fra andre celler.",
    "regulær mangekant": "En mangekant der alle sidene og alle vinklene er like store.",
    "relativ frekvens": "Antall ganger noe skjedde, delt på antall forsøk.",
    "samsvarende vinkler": "Vinkler på samme plass i to kryss med den samme linja. De er like store når linjene er parallelle.",
    sannsynlighet: "Et tall mellom 0 og 1 som sier hvor stor sjansen er for at noe skjer.",
    snitt: "En tegning av noe slik det ville sett ut hvis det var skåret over.",
    standardform: D`Et tall fra og med 1 og opp til 10 ganget med en tierpotens: $3,2\cdot 10^5$.`,
    stigningstall: D`Tallet $a$ i $y=ax+b$. Det sier hvor mye $y$ øker når $x$ øker med 1.`,
    "største felles faktor (sff)": "Det største tallet som går opp i to eller flere tall.",
    tallfølge: "Tall i en bestemt rekkefølge, ofte etter en regel.",
    toppvinkler: "Vinkler rett overfor hverandre der to linjer krysser. De er like store.",
    totallsystemet: "Tallsystemet der alle tall skrives med bare to tegn, og plassene er verdt 1, 2, 4, 8 og så videre. Kalles også det binære tallsystemet.",
    trapes: "En firkant med to parallelle sider.",
    typetall: "Verdien som er med flest ganger.",
    ulikhet: D`To uttrykk med $<$, $>$, $\leq$ eller $\geq$ mellom.`,
    utfall: "Det som kan skje når du prøver noe tilfeldig, for eksempel de seks sidene på en terning.",
    utligger: "En verdi som ligger langt fra de andre.",
    uttrykk: "Tall, bokstaver og regnetegn satt sammen, uten likhetstegn.",
    utvalg: "Gruppen som svarer på en undersøkelse.",
    variabel: "En bokstav eller et navn som står for et tall som kan endre seg.",
    variasjonsbredde: "Største verdi minus minste verdi.",
    vilkår: "Noe som er sant eller usant, og som et program kan bruke til å velge."
  } }, () => [
{ navn: "Regnelover og strategier", laer: [
    "Regne med negative tall, og forklare hvorfor minus ganger minus blir pluss",
    "Bruke den kommutative, den assosiative og den distributive loven til å gjøre stygge stykker pene",
    "Velge mellom flere regnemåter og si hvorfor den ene lønner seg",
    "Avgjøre om en påstand om tall alltid, noen ganger eller aldri er sann"],
  inn: [D`### En nøkkel og en avtale
    Kverndal veveri stengte fredag 30. november 1979. Siden har hallen stått tom, bortsett fra noen år som lager for gravemaskiner. I august får fire elever på ungdomsskolen nøkkelen. Runa tegner alt hun ser. Idris fører regnskap. Marte bygger ting og skriver programmer. Jonatan har ett spørsmål som han stiller til alle: «Hvordan vet du det?»

    Kommunen eier bygget og har skrevet en avtale på én side.`,
    { les: "Avtalen", av: "Kverndal kommune, uke 1", tekst: D`1. Gjengen låner hallen gratis i 40 uker. Kommunen betaler varme, vann og forsikring.
      2. Det kan være høyst 120 personer i hallen samtidig.
      3. Kontingenten skal være høyst 120 kroner for et helt hallår, så alle har råd.
      4. Hallen kan leies ut høyst seks kvelder i året.
      5. Strømmen til lyset betaler gjengen selv.
      6. Kommunen gir 40 000 kroner i startstøtte. Det skjer bare denne ene gangen.
      7. I uke 38 legger gjengen fram et budsjett for neste hallår, uten støtte. Går det i null eller pluss, får de beholde hallen. Hvis ikke blir den leid ut som lager.` },
    D`Det er punkt 7 som avgjør. Tallene må gå opp, og de fire har 38 uker på seg.

    Første dag finner Runa noe på en av stolpene, der den siste vevstolen sto. Noen har skrevet elleve tall med rød blyant. Vaktmesteren, Torunn, vet hvem. «Det er mors håndskrift», sier hun. «Solveig vevde her til den siste dagen. Hun sa aldri hva det var.»`,
    { f: stolpe(), t: "Tallene på stolpen. De er med oss gjennom hele boka." }],
  del: [
/* ---------------------------------------------------------------- 1A */
  { navn: "Negative tall", ferd: ["m8-negative"], antall: [1, 1, 1, 1, 0], inn: [
      D`Støtten på 40 000 kr kommer først i uke 3, men hallen trenger lås, søppelsekker og vaskeutstyr med en gang. Torunn legger ut 1850 kr. Idris åpner regnskapet og skriver det første tallet: $-1850$.

      Negative tall er tall under null. På tallinja ligger de til venstre, og hvert tall har en makker like langt fra null på den andre siden. $3$ og $-3$ er **motsatte tall**. Legger du dem sammen, får du alltid 0. Den egenskapen er nøkkelen til alt i dette avsnittet.`,
      { f: linje(-6, 6, { merk: [[-3, "rod", "−3"], [3, "bla", "3"], [0, "gul"]] }), t: D`Motsatte tall ligger like langt fra null: $3+(-3)=0$.` },
      D`### Pluss og minus
      Å legge til et negativt tall er å gå mot venstre. $4+(-6)$ er det samme som $4-6=-2$. Men hva er $4-(-6)$? Se på hva som skjer når tallet vi trekker fra, blir mindre og mindre:

      $$4-2=2\qquad 4-1=3\qquad 4-0=4\qquad 4-(-1)=5\qquad 4-(-2)=6$$

      Svaret øker med 1 for hvert steg, og det kan ikke plutselig slutte når vi passerer null. I regnskapet gir det mening også. Torunn finner ut at 600 kr av utlegget var til hennes egen hage, og stryker det. Da blir en *gjeld* på 600 kr tatt bort: $-1850-(-600)=-1250$. Å miste gjeld er å bli rikere.`,
      { regel: D`Å trekke fra et tall er det samme som å legge til det motsatte tallet:

        $$a-b=a+(-b)\qquad a-(-b)=a+b$$`, navn: "Pluss og minus" },
      { eks: D`I uke 2 starter kontoen på $-1250$ kr. Så skjer dette: 300 kr i pant kommer inn, 480 kr går til maling, og Torunn stryker 95 kr av gjelden fordi hun fant en pose spiker. Hva står det på kontoen?`, los: [
        D`Skriv alt som ett stykke, med ett ledd for hver ting: $-1250+300-480-(-95)$.`,
        D`Gjør om det siste leddet: å ta bort 95 kr i gjeld er å legge til 95. Stykket blir $-1250+300-480+95$.`,
        D`Samle det som er pluss, og det som er minus: $300+95=395$ og $-1250-480=-1730$.`,
        D`$-1730+395=-1335$. Kontoen står i minus 1335 kr.`] },
      D`### Hvorfor blir minus ganger minus pluss?
      $4\cdot(-150)$ er lett å forstå: Fire ganger blir det tatt 150 kr, altså $-150-150-150-150=-600$. Bytter vi om på faktorene, er $(-150)\cdot 4$ også $-600$. Ulike fortegn gir altså minus.

      $(-4)\cdot(-150)$ er verre, for ingen kan gjøre noe «minus fire ganger». Vi lar regnereglene bestemme. Vi vet at $150+(-150)=0$, og at noe ganger null er null:

      $$(-4)\cdot(150+(-150))=(-4)\cdot 0=0$$

      Ganger vi $-4$ med hvert ledd i parentesen, må svarene også bli null til sammen:

      $$(-4)\cdot 150+(-4)\cdot(-150)=0$$

      $$-600+(-4)\cdot(-150)=0$$

      Det finnes bare ett tall som gir null sammen med $-600$, og det er $600$. Derfor *må* $(-4)\cdot(-150)=600$. Det er ikke noe vi har funnet på. Hadde svaret vært noe annet, ville de andre reglene sluttet å virke.`,
      { regel: D`Når du **ganger eller deler** to tall:

        - Like fortegn gir pluss: $(-6)\cdot(-2)=12$ og $(-6):(-2)=3$.
        - Ulike fortegn gir minus: $6\cdot(-2)=-12$ og $(-6):2=-3$.`, navn: "Fortegn" },
      D`Regelen for deling følger av regelen for ganging, for deling er å spørre baklengs. $(-6):(-2)$ er tallet som ganget med $-2$ gir $-6$, og det er $3$.`,
      { eks: D`Regn ut $-8-3\cdot(-5)+(-12):4$.`, los: [
        D`Ganging og deling går foran pluss og minus. Finn dem først: $3\cdot(-5)=-15$ og $(-12):4=-3$.`,
        D`Sett inn, og behold tegnene som sto foran: $-8-(-15)+(-3)$.`,
        D`Fjern parentesene: $-8+15-3$.`,
        D`Regn fra venstre: $7-3=4$.`] },
      { feil: D`«To minus blir pluss», så $-3-4=7$.`, rett: D`Regelen om like fortegn gjelder når du **ganger og deler**. $-3-4$ er pluss og minus: Du står på $-3$ og går fire til venstre, og havner på $-7$. Det er bare når to minustegn står rett ved siden av hverandre, som i $-3-(-4)$, at de blir til pluss.` },
      D`### Når minus møter en eksponent
      $(-3)^2$ og $-3^2$ ser nesten like ut, men er to forskjellige tall. Eksponenten gjelder det den står rett ved. I det første er det hele parentesen, i det andre bare treeren:

      $$(-3)^2=(-3)\cdot(-3)=9\qquad\qquad -3^2=-(3\cdot 3)=-9$$

      Mange kalkulatorer svarer $-9$ når du taster det siste, og det er riktig.`,
      { tenk: D`Er $-a$ alltid et negativt tall?`, svar: D`Nei. $-a$ betyr det motsatte av $a$. Er $a=5$, er $-a=-5$. Men er $a=-5$, er $-a=-(-5)=5$, som er positivt. Og er $a=0$, er $-a$ også 0. En bokstav uten minustegn foran kan godt stå for et negativt tall.` },
      { eks: D`Er $a\cdot b$ positivt eller negativt når $a-b$ er positivt? Undersøk med tall.`, los: [
        D`$a-b$ er positivt når $a$ er størst. Det sier ikke noe om fortegnene ennå.`,
        D`Prøv $a=5$ og $b=2$: $a\cdot b=10$, positivt. Prøv $a=5$ og $b=-2$: $a\cdot b=-10$, negativt.`,
        D`To eksempler som gir hvert sitt svar, er nok til å konkludere: Vi kan ikke vite det. Det kunne også blitt null, hvis ett av tallene er null.`] }
    ], oppg: [
      O(1, abc(D`Regn ut.`, D`$-7+12$`, D`$4-9$`, D`$-3-8$`, D`$-5-(-11)$`), svar("5", D`$-5$`, D`$-11$`, "6")),
      O(1, abc(D`Regn ut.`, D`$6\cdot(-4)$`, D`$(-7)\cdot(-3)$`, D`$(-45):9$`, D`$(-32):(-8)$`), svar(D`$-24$`, "21", D`$-5$`, "4")),
      O(2, D`Kontoen starter uka på $-1335$ kr. Mandag kommer det inn 250 kr. Onsdag går det ut 180 kr. Torsdag blir en gjeld på 90 kr strøket. Fredag kommer det inn 45 kr. Hva står det på kontoen fredag kveld?`, D`$-1335+250-180+90+45=-1130$. Kontoen står i minus 1130 kr.`),
      O(2, abc(D`Regn ut. Se nøye på hva eksponenten gjelder.`, D`$(-5)^2$`, D`$-5^2$`, D`$(-2)^3$`, D`$-(-4)^2$`), svar("25", D`$-25$`, D`$-8$`, D`$-16$`)),
      O(3, D`Jonatan regner slik: $-6-(-2)\cdot 5=-4\cdot 5=-20$. Hva har han gjort feil, og hva er riktig svar?`, D`Han trakk fra før han ganget. Ganging går først: $(-2)\cdot 5=-10$, og $-6-(-10)=-6+10=4$.`),
      O(3, D`I en tallmur er hver stein summen av de to steinene under. Fyll ut resten.`, D`Nederst: $-4$, 7, $-9$, 2. Neste rad: 3, $-2$, $-7$. Så 1 og $-9$. Øverst: $-8$.`, { f: (() => { const v = [["−4", "", "−9", ""], ["3", "", "−7"], ["", ""], [""]]; let s = ""; v.forEach((r, j) => r.forEach((t, i) => { const x = 8 + i * 66 + j * 33, y = 116 - j * 36; s += R(x, y, 66, 36, t ? "gul" : "none", { o: .3 }) + (t ? F.tx(x + 33, y + 24, t, { s: 18 }) : ""); })); return svg(280, 160, s, "Tallmur med fire rader. Nederst står minus 4, tom, minus 9, tom. I neste rad står 3, tom, minus 7.", 290); })() }),
      O(4, D`Bruk hvert av tallene $-6$, $-2$, $3$ og $5$ én gang i $□\cdot□-□\cdot□$. Hva er det største svaret du kan få, og hva er det minste?`, D`Størst: $(-2)\cdot 3-(-6)\cdot 5=-6+30=24$. Minst: $(-6)\cdot 5-(-2)\cdot 3=-30+6=-24$.`),
      O(4, abc(D`Er påstanden alltid sann? Forklar, eller finn et eksempel som velter den.`, "Summen av et positivt og et negativt tall er negativ.", "Produktet av tre negative tall er negativt.", "Trekker du et negativt tall fra et negativt tall, blir svaret negativt."), svar(D`Nei. $5+(-2)=3$. Det kommer an på hvilket tall som er lengst fra null.`, D`Ja. To av dem gir et positivt tall, og det ganget med det tredje negative tallet blir negativt.`, D`Nei. $-2-(-5)=3$.`)),
      O(5, D`Regn ut $(-1)^1+(-1)^2+(-1)^3+\ldots+(-1)^{99}$. Hva blir svaret hvis rekka slutter på $(-1)^{100}$ i stedet?`, D`Leddene er $-1$, 1, $-1$, 1 og så videre. To og to blir null. Med 99 ledd blir det 49 par og ett ledd til overs, og det er $-1$. Svaret er $-1$. Med 100 ledd går alt opp i par, og svaret er 0.`),
      O(5, D`Lag et regnestykke med tre negative tall og minst ett gangetegn, der svaret er 10. Lag ett til der svaret er $-10$.`, D`For eksempel: $(-2)\cdot(-8)+(-6)=16-6=10$ og $(-2)\cdot(-3)+(-16)=6-16=-10$.`)
    ] },
/* ---------------------------------------------------------------- 1B */
  { navn: "Regnelovene", ferd: ["m8-regnelover"], antall: [1, 1, 1, 0, 1], inn: [
      D`Idris leser opp fire priser: 17, 8, 92 og 83 kroner. Før han får fram telefonen, sier Marte 200. Hun la ikke sammen fra venstre. Hun så at $17+83$ er 100 og at $8+92$ er 100.

      Hvordan vet hun at det er lov? Når vi regner fra venstre, står det egentlig $((17+8)+92)+83$. Marte byttet rekkefølge på tallene *og* valgte selv hvilke hun tok først. Det er to ulike ting, og de har hver sin lov.`,
      { rad: [{ f: F.rutenett(3, 5, { s: 22 }), t: D`$3\cdot 5=15$` }, { f: F.rutenett(5, 3, { s: 22 }), t: D`$5\cdot 3=15$` }], t: "Snur du bordet en kvart runde, blir rader til kolonner. Ingen prikker har kommet til eller blitt borte." },
      D`At vi kan **bytte om**, kalles den **kommutative** loven. Figuren viser hvorfor den gjelder for ganging, og bytter du ut 3 og 5 med to andre tall, holder forklaringen like godt.

      At vi kan **velge hvilke vi tar først**, kalles den **assosiative** loven. For ganging kan du tenke på en stabel med esker: 4 i bredden, 3 i dybden og 5 i høyden. Teller du ett lag først, er det $(4\cdot 3)\cdot 5$. Teller du én skive forfra først og ganger med dybden, er det $4\cdot 5$ ganger 3. Eskene bryr seg ikke om hvordan du teller dem.`,
      { regel: D`**Kommutativ lov:** $a+b=b+a$ og $a\cdot b=b\cdot a$

        **Assosiativ lov:** $(a+b)+c=a+(b+c)$ og $(a\cdot b)\cdot c=a\cdot(b\cdot c)$

        Til sammen betyr de: I et stykke med **bare pluss** eller **bare gange** kan du ta tallene i den rekkefølgen du vil.`, navn: "Bytte om og slå sammen" },
      { eks: D`Regn ut $4\cdot 17\cdot 25$ og $125\cdot 7\cdot 8$ i hodet.`, los: [
        D`Let etter tall som gir runde svar sammen. $4\cdot 25=100$ og $125\cdot 8=1000$ er verdt å kunne utenat.`,
        D`$4\cdot 17\cdot 25=(4\cdot 25)\cdot 17=100\cdot 17=1700$.`,
        D`$125\cdot 7\cdot 8=(125\cdot 8)\cdot 7=1000\cdot 7=7000$.`] },
      D`### Dobling og halvering
      $16\cdot 35$ er ikke hyggelig, men $8\cdot 70$ er det. Svaret er det samme, og grunnen er den assosiative loven. 16 er $8\cdot 2$, og toeren kan flyttes over til 35:

      $$16\cdot 35=(8\cdot 2)\cdot 35=8\cdot(2\cdot 35)=8\cdot 70=560$$

      Du kan fortsette så lenge det er noe å halvere. $24\cdot 25=12\cdot 50=6\cdot 100=600$. Metoden lønner seg når det ene tallet er et partall og det andre slutter på 5. For $17\cdot 23$ hjelper den ikke, for der er det ingenting å halvere.`,
      { f: (() => { const u = [16, 8, 4].map((h, i) => { const b = 35 * 2 ** i, B = b * 1.55, H = h * 5.4; return [B, H, h, b]; }); let y = 28, s = ""; u.forEach(([B, H, h, b], i) => { s += R(46, y, B, H, ["bla", "gronn", "oransje"][i], { o: .3 }) + F.tx(46 + B / 2, y - 7, b, { s: 15, f: "rod" }) + F.tx(37, y + H / 2 + 5, h, { s: 15, f: "gronn", a: "end" }) + F.tx(46 + B / 2, y + H / 2 + 5, B > 70 ? "560" : "560", { s: B > 70 ? 16 : 14 }); y += H + 32; }); return svg(276, y - 22, s, "Tre rektangler: 35 ganger 16, 70 ganger 8 og 140 ganger 4. Alle har arealet 560.", 330); })(), t: "Halvparten så høyt og dobbelt så bredt gir det samme arealet." , side: true},
      D`Tenk på et rektangel som klippes i to på tvers. Legger du bitene etter hverandre, blir det halvparten så høyt og dobbelt så bredt. Papiret er det samme.`,
      D`### Minus og deling er ikke med på leken
      $9-4=5$, men $4-9=-5$. $8:2=4$, men $2:8=0,25$. Minus og deling er altså verken kommutative eller assosiative. Likevel er det en vei rundt: Vi skriver minus som pluss med et negativt tall. Da er alt pluss, og lovene gjelder igjen. Det viktige er at **fortegnet flytter sammen med tallet**.`,
      { eks: D`Regn ut $37-58+63-42$ på en lur måte.`, los: [
        D`Se på leddene med fortegn: $37$, $-58$, $63$ og $-42$. Mellom dem er det pluss, så de kan stokkes fritt.`,
        D`Legg sammen det som passer: $37+63=100$ og $-58-42=-100$.`,
        D`Svaret er $100-100=0$. Fra venstre hadde det blitt $-21$, $42$ og $0$. Samme svar, men flere steder å trå feil.`] },
      { feil: D`$100-37-13=100-(37-13)=100-24=76$`, rett: D`Parentesen endrer hva som skjer med 13. I det første stykket trekkes *begge* tallene fra. Da må de legges sammen inne i parentesen: $100-(37+13)=100-50=50$. Et minustegn foran en parentes gjelder alt som står inne i den.` },
      { tab: [["", "Bytte om?", "Slå sammen fritt?"], ["Pluss", "Ja", "Ja"], ["Gange", "Ja", "Ja"], ["Minus", D`$9-4\neq 4-9$`, D`$(9-4)-1\neq 9-(4-1)$`], ["Deling", D`$8:2\neq 2:8$`, D`$(8:4):2\neq 8:(4:2)$`]], t: "Hva lovene gjelder for. Ett moteksempel er nok til å si nei." },
      { tenk: D`Når du kler på deg, betyr rekkefølgen noe for sokker og sko, men ikke for lue og votter. Finn på to par med handlinger til, ett som er kommutativt og ett som ikke er det.`, svar: D`For eksempel: Å ta på seg belte og klokke er kommutativt. Å skru på lokket og helle i vannet er det ikke. Poenget er det samme som i matematikken: Bytter du rekkefølgen, må resultatet bli likt.` }
    ], oppg: [
      O(1, abc(D`Regn ut i hodet. Si hvilke tall du tar først.`, D`$36+17+64$`, D`$5\cdot 13\cdot 20$`, D`$2,5\cdot 7\cdot 4$`), svar(D`$36+64=100$, og svaret er 117.`, D`$5\cdot 20=100$, og svaret er 1300.`, D`$2,5\cdot 4=10$, og svaret er 70.`)),
      O(2, abc(D`Regn ut på en lur måte.`, D`$28+45+72+55$`, D`$125\cdot 3\cdot 8$`, D`$64-29+36-71$`), svar(D`$100+100=200$`, D`$1000\cdot 3=3000$`, D`$100-100=0$`)),
      O(3, abc(D`Bruk dobling og halvering.`, D`$14\cdot 45$`, D`$32\cdot 25$`, D`$18\cdot 15$`, D`$12\cdot 7,5$`), svar(D`$7\cdot 90=630$`, D`$8\cdot 100=800$`, D`$9\cdot 30=270$`, D`$6\cdot 15=90$`)),
      O(3, D`Velg tre av stykkene og regn dem ut i hodet. Skriv hvilken lov eller hvilket triks du brukte: $\;4\cdot 9\cdot 25$, $\;\;0,5\cdot 86\cdot 2$, $\;\;19+48+81$, $\;\;22\cdot 35$, $\;\;250-73-27$.`, D`$100\cdot 9=900$. $1\cdot 86=86$. $100+48=148$. $11\cdot 70=770$. $250-100=150$. De tre første bruker at rekkefølgen er fri, den fjerde er dobling og halvering, og i den siste legges 73 og 27 sammen før de trekkes fra.`),
      O(4, D`En i klassen under deg skjønner ikke at $(3\cdot 4)\cdot 5$ må bli det samme som $3\cdot(4\cdot 5)$. Forklar det uten å regne ut svaret. Bruk gjerne en tegning.`, D`For eksempel: Tenk på en kasse klosser som er 3 bred, 4 dyp og 5 høy. $(3\cdot 4)\cdot 5$ er antallet i ett lag ganget med fem lag. $3\cdot(4\cdot 5)$ er antallet i én skive fra siden ganget med tre skiver. Det er de samme klossene, bare telt i ulik rekkefølge.`),
      O(4, D`Finn et tall $a$ som gjør at $12-a=a-12$. Finnes det flere? Hva sier det om påstanden «minus er aldri kommutativt»?`, D`Bare $a=12$, for da er begge sider 0. Påstanden er for sterk: Loven gjelder ikke *alltid*, men det finnes tilfeller der byttet går bra. En lov må gjelde for alle tall.`),
      O(5, D`Regn ut $1-2+3-4+\ldots+99-100$ uten å ta leddene ett for ett.`, D`Slå sammen to og to: $(1-2)+(3-4)+\ldots+(99-100)$. Det blir 50 par, og hvert par er $-1$. Svaret er $-50$.`),
      O(5, D`Vi finner opp en ny regneart: $a∗ b=\frac{a+b}{2}$, altså gjennomsnittet av de to tallene. Er $∗$ kommutativ? Er den assosiativ? Prøv med 2, 4 og 8.`, D`Kommutativ, ja: $\frac{a+b}{2}=\frac{b+a}{2}$. Assosiativ, nei: $(2∗ 4)∗ 8=3∗ 8=5,5$, mens $2∗(4∗ 8)=2∗ 6=4$. De to lovene følger altså ikke av hverandre.`)
    ] },
/* ---------------------------------------------------------------- 1C */
  { navn: "Del opp og gang", ferd: ["m8-distributiv"], antall: [1, 1, 1, 0, 0], inn: [
      D`Runa har gått opp hallen med målebånd. Den er 24 meter lang og 18 meter bred. Hvor stort er gulvet?

      Hun tegner det på ruteark og deler det der tallene er greie. $20+4$ den ene veien, $10+8$ den andre. Da blir gulvet fire rektangler, og hvert av dem er lett å regne ut.`,
      { f: felt([20, 4], [10, 8], ["200", "40", "160", "32"], { navnB: ["20", "4"], navnH: ["10", "8"], k: 13, farger: ["bla", "oransje", "gronn", "lilla"], alt: "Rektangel på 24 ganger 18 delt i fire felter: 200, 40, 160 og 32" }), t: D`$24\cdot 18=200+40+160+32=432$. Gulvet er 432 m².` },
      D`Dette er den **distributive loven**, og den er den viktigste av de tre. Den kobler sammen ganging og pluss: Når du ganger med en sum, må **hvert ledd** ganges. I figuren er det umulig å glemme noe, for da ville det manglet en bit av gulvet.`,
      { f: felt([6, 3.2], [3], ["a · b", "a · c"], { navnB: ["b", "c"], navnH: ["a"], k: 34 , alt: "Rektangel med høyde a og bredde b pluss c" }), t: D`Hele rektangelet er $a\cdot(b+c)$. Delt i to er det $a\cdot b+a\cdot c$. Det er det samme arealet.` },
      { regel: D`$$a\cdot(b+c)=a\cdot b+a\cdot c\qquad\qquad a\cdot(b-c)=a\cdot b-a\cdot c$$

        Loven virker begge veier. Fra høyre til venstre heter det å **sette en felles faktor utenfor**.`, navn: "Den distributive loven" },
      { eks: D`Regn ut $24\cdot 18$ på to måter til, uten fire felter.`, los: [
        D`**Rund opp, og trekk fra.** 18 er $20-2$. Da er $24\cdot 18=24\cdot 20-24\cdot 2=480-48=432$.`,
        D`**Del bare det ene tallet.** $24\cdot 18=24\cdot 10+24\cdot 8=240+192=432$.`,
        D`Tre veier, samme svar. Den første er raskest her fordi 18 ligger like under et rundt tall. Hadde det vært $24\cdot 13$, ville det vært lettere å dele opp enn å runde.`] },
      { eks: D`Idris skal betale for seks malerkoster til 198 kr og åtte pakker skruer til 4,95 kr. Regn i hodet.`, los: [
        D`Seks koster til 200 kr er 1200 kr. Han har regnet 2 kr for mye på hver, altså 12 kr: $6\cdot 198=1200-12=1188$.`,
        D`Åtte pakker til 5 kr er 40 kr. Her er det 5 øre for mye på hver: $8\cdot 4,95=40-0,40=39,60$.`,
        D`Det er det samme trikset. Butikkprisene er laget for at du skal runde *ned* i hodet. Rund opp i stedet.`] },
      D`### Baklengs
      Lyset i hallen koster 270 kr i uka. Hva koster det i de 12 første ukene og de 28 siste til sammen? Du kan regne ut $12\cdot 270$ og $28\cdot 270$ hver for seg. Eller du kan se at 270 er felles:

      $$12\cdot 270+28\cdot 270=(12+28)\cdot 270=40\cdot 270=10\,800$$

      Se alltid etter en felles faktor før du setter i gang. Den gjemmer seg ofte i stykker som er satt sammen av flere like ting. Merk deg tallet også. 10 800 kr er mye penger for gjengen, og lyset kommer til å plage dem lenge.`,
      { eks: D`Regn ut $936:12$ i hodet.`, los: [
        D`Del opp tallet som *skal deles*, i biter som 12 går opp i. $12\cdot 70=840$, så vi tar 840 først. Da er det 96 igjen.`,
        D`$936:12=840:12+96:12=70+8=78$.`,
        D`Kontroll: $78\cdot 12=780+156=936$.`] },
      { tenk: D`Kan du dele opp tallet du deler *på* også, slik at $936:12$ blir $936:10+936:2$? Bruk et overslag til å svare.`, svar: D`Nei. $936:10$ er over 90 alene, og $936:2=468$. Summen er over 500, mens svaret er 78. Når 12 venner deler en pose, får ikke hver av dem det samme som når 10 deler en pose og 2 deler en annen.` },
      { feil: D`$23\cdot 14=20\cdot 10+3\cdot 4=212$`, rett: D`Her er to av fire felter glemt. Hver del av 23 skal ganges med hver del av 14. Feltene $20\cdot 4=80$ og $3\cdot 10=30$ mangler. Riktig svar er $212+80+30=322$.`, f: felt([20, 3], [10, 4], ["200", "?", "?", "12"], { navnB: ["20", "3"], navnH: ["10", "4"], k: 12, ky: 11, stiplet: [1, 2], farger: ["bla", "", "", "bla"], maks: 340, alt: "Rektangel på 23 ganger 14 der to av fire felter er glemt" }) },
      D`### Når lønner hva seg?
      Oppstilt ganging på papir er også den distributive loven, bare pakket sammen. Den virker alltid, men den er sjelden raskest. Før du regner, bruker du to sekunder på å se på tallene:`,
      { tab: [["Tallene ser slik ut", "Prøv dette"], ["Like under eller over et rundt tall, som 198", D`Rund av, og rett opp etterpå`], ["Partall og noe som slutter på 5", "Dobling og halvering"], [D`Den samme faktoren to ganger, som $7\cdot 38+7\cdot 62$`, "Sett den utenfor"], ["Et tall som passer med 4, 25, 125 eller 8", "Bytt rekkefølge"], ["Ingenting av dette", "Fire felter eller oppstilling"]], t: "Se først, regn etterpå." }
    ], oppg: [
      O(1, abc(D`Del opp, og regn i hodet.`, D`$7\cdot 52$`, D`$6\cdot 103$`, D`$5\cdot 39$`), svar(D`$350+14=364$`, D`$600+18=618$`, D`$200-5=195$`)),
      O(2, D`Gjengen kjøper 24 klappstoler til 198 kr stykket. Regn ut prisen i hodet, og skriv hvordan du tenkte.`, D`$24\cdot 200-24\cdot 2=4800-48=4752$ kr.`),
      O(2, abc(D`Finn den felles faktoren først.`, D`$8\cdot 17+8\cdot 83$`, D`$45\cdot 9-45\cdot 7$`, D`$6,5\cdot 4+3,5\cdot 4$`), svar(D`$8\cdot 100=800$`, D`$45\cdot 2=90$`, D`$10\cdot 4=40$`)),
      O(3, D`Regn ut $35\cdot 16$ på tre ulike måter. Hvilken synes du er enklest, og hvorfor?`, D`For eksempel: $30\cdot 16+5\cdot 16=480+80=560$. $35\cdot 20-35\cdot 4=700-140=560$. Dobling og halvering: $70\cdot 8=560$. Den siste har bare ett steg, fordi 35 slutter på 5 og 16 er et partall.`),
      O(3, abc(D`Regn ut i hodet ved å dele opp tallet som skal deles.`, D`$748:4$`, D`$1236:12$`, D`$665:7$`), svar(D`$800:4-52:4$ $=200-13=187$`, D`$1200:12+36:12=100+3=103$`, D`$700:7-35:7$ $=100-5=95$`)),
      O(4, D`Et rektangel er delt i fire med to rette streker. Tre av arealene er kjent. Finn det fjerde, og finn et gangestykke med to tosifrede tall som passer til hele rektangelet.`, D`Det fjerde er 30. Øverst er det venstre feltet 5 ganger så stort som det høyre ($600:120$), og slik må det være nederst også: $150:5=30$. Hele rektangelet er 900, for eksempel $36\cdot 25$ med oppdelingen $30+6$ og $20+5$.`, { f: felt([5, 1.6], [3, 1.2], ["600", "120", "150", "?"], { k: 42, ky: 34, farger: ["bla", "oransje", "gronn", "gul"], maks: 330, alt: "Rektangel delt i fire felter: 600, 120, 150 og et ukjent" }) }),
      O(4, D`Runa påstår at $19\cdot 21=20\cdot 20-1$. Stemmer det? Prøv også $29\cdot 31$ og $18\cdot 22$. Hva er mønsteret?`, D`Ja: $19\cdot 21=399$ og $400-1=399$. $29\cdot 31=899=900-1$. $18\cdot 22=396=400-4$. Er begge tallene like langt fra et rundt tall, tar du kvadratet av det runde tallet og trekker fra kvadratet av avstanden.`),
      O(5, D`Forklar hvorfor Runas mønster stemmer, ved å skrive 19 som $20-1$ og 21 som $20+1$ og gange ut alle fire feltene.`, D`$(20-1)\cdot(20+1)=20\cdot 20+20\cdot 1-1\cdot 20-1\cdot 1=400+20-20-1=399$. De to midterste feltene er like store, men har motsatt fortegn, så de forsvinner. Det skjer uansett hvilket rundt tall du starter med.`),
      O(5, D`Slik ganger du et tosifret tall med 11: Skriv summen av sifrene mellom dem. $11\cdot 53=583$, fordi $5+3=8$. Forklar hvorfor det virker. Når går det galt, og hva må du gjøre da?`, D`$11\cdot 53=10\cdot 53+53=530+53$. På tierplassen møtes 3 og 5, og derfor kommer summen i midten. Blir summen 10 eller mer, må du veksle: $11\cdot 58$ gir $5+8=13$, så det blir $580+58=638$.`),
      O(5, D`Lag et gangestykke som er lett med dobling og halvering, men tungvint med avrunding. Lag så et som er omvendt. Bytt med en annen.`, D`For eksempel: $16\cdot 45=8\cdot 90=720$ går raskt med dobling og halvering. $7\cdot 299=2100-7=2093$ går raskt med avrunding, men der hjelper det ikke å halvere noe.`)
    ] },
/* ---------------------------------------------------------------- 1D */
  { navn: "Test deg selv", km: "KM13303", inn: [
      D`Hvert kapittel slutter med et blandet sett. Her får du ikke vite hvilken regel som passer, og det er en egen ferdighet å se det selv. Regn på papir uten hjelpemidler, og se i fasiten når du er ferdig, ikke underveis.

      ### Først et overslag
      I uke 3 kommer støtten på 40 000 kr. Samme dag handler gjengen: 48 brukte stoler til 98 kr, 12 bord til 350 kr og 5 spann maling til 749 kr. Før Idris regner nøyaktig, vil Jonatan ha et overslag. «Da merker vi om du taster feil.»`,
      { eks: D`Hvor mye er igjen av støtten etter handelen?`, los: [
        D`**Overslag:** $48\cdot 100=4800$, $12\cdot 350=4200$ og $5\cdot 750=3750$. Til sammen omtrent 12 750 kr.`,
        D`**Stolene:** $48\cdot 98=4800-48\cdot 2=4800-96=4704$.`,
        D`**Bordene:** $12\cdot 350=6\cdot 700=4200$, med dobling og halvering. **Malingen:** $5\cdot 749=3750-5=3745$.`,
        D`**Sum:** $4704+4200+3745=12\,649$. Overslaget var 12 750, så det virker rimelig.`,
        D`**Igjen:** $40\,000-12\,649=27\,351$ kr. En kjapp vei er $27\,350+1$, siden $40\,000-12\,650=27\,350$.`] },
      { tab: [["Spørsmål å stille seg", "Hvorfor det hjelper"], ["Omtrent hvor stort blir svaret?", "Overslaget avslører kommafeil og fortegnsfeil"], ["Hva skal regnes først?", "Parentes, så potens, så gange og dele, så pluss og minus"], ["Finnes det en snarvei i tallene?", "Et rundt tall, en felles faktor eller et par som passer"], ["Kan jeg regne det på en annen måte?", "To veier til samme svar er den beste kontrollen som finnes"]], t: "Fire spørsmål som er verdt å bruke på alle oppgaver i boka." },
      { eks: D`Skoleturen kostet 23 elever 387 kr hver. Idris fikk 8901 kr på telefonen, Marte fikk 890,1. Hvem har rett, og hvordan kan du se det uten å regne nøyaktig?`, los: [
        D`Overslag: 387 er nesten 400, og 23 er litt over 20. $20\cdot 400=8000$. Svaret må ligge litt over 8000, så 890,1 er utelukket.`,
        D`Siste siffer: $3\cdot 7=21$, så svaret må slutte på 1. Det gjør 8901.`,
        D`Nøyaktig: $23\cdot 387=23\cdot 400-23\cdot 13=9200-299=8901$. Marte har satt et komma der det ikke skulle være noe.`] },
      D`Legg merke til at det finnes flere veier i begge eksemplene. Det gjør ikke noe hvilken du velger, så lenge du kan si hvorfor den er lov. Overslag og siste siffer er to små kontroller som ikke koster noe. Den ene sier om svaret er omtrent så stort som det skal, den andre om enden stemmer. Går begge bra, er sjansen liten for at noe er galt.

      Gjør oppgavene i den rekkefølgen du vil. Står du fast på en, går du tilbake til eksemplet som ligner mest, og prøver igjen uten å se.`
    ], oppg: [
      O(1, D`Regn ut $-9+4\cdot(-2)$.`, D`$-9-8=-17$`),
      O(1, D`Regn ut $5\cdot 18\cdot 2$ i hodet.`, D`$10\cdot 18=180$`),
      O(2, D`Regn ut $62-(-18)+(-30)$.`, D`$62+18-30=50$`),
      O(2, D`Regn ut $15\cdot 99$ i hodet, og forklar hvordan.`, D`$15\cdot 100-15=1485$`),
      O(3, D`Ute er det $-6$ °C. I hallen er det 17 grader varmere enn ute. På lageret er det 9 grader kaldere enn i hallen. Hvor mange grader er det på lageret, og hvor mye varmere er det der enn ute?`, D`Hallen: $-6+17=11$ °C. Lageret: $11-9=2$ °C. Forskjellen er $2-(-6)=8$ grader.`),
      O(3, abc(D`Sett inn parentes i $4\cdot 7-2\cdot 3+1$ så svaret blir`, "61", "79", "20"), svar(D`$4\cdot(7-2)\cdot 3+1=61$`, D`$(4\cdot 7-2)\cdot 3+1=79$`, D`$4\cdot 7-2\cdot(3+1)=20$`)),
      O(4, abc(D`Er likheten sann alltid, noen ganger eller aldri? Er svaret «noen ganger», skriver du når.`, D`$a\cdot b=b\cdot a$`, D`$a-b=b-a$`, D`$a\cdot 0=a$`, D`$a-b=-(b-a)$`), svar("Alltid.", D`Noen ganger: bare når $a=b$.`, D`Noen ganger: bare når $a=0$.`, D`Alltid. For eksempel er $9-4=5$ og $-(4-9)=5$.`)),
      O(4, abc(D`To hele tall har produktet $-36$. Finn dem når summen er`, "5", D`$-16$`, "0"), svar(D`9 og $-4$`, D`$-18$ og 2`, D`6 og $-6$`)),
      O(5, D`Skriv tallene fra 0 til 10 ved å bruke fire firere hver gang, sammen med regnetegn og parenteser. For eksempel er $44:44=1$.`, D`For eksempel: $0=4+4-4-4$, $\;1=44:44$, $\;2=4:4+4:4$, $\;3=(4+4+4):4$, $\;4=4+4\cdot(4-4)$, $\;5=(4\cdot 4+4):4$, $\;6=4+(4+4):4$, $\;7=4+4-4:4$, $\;8=4\cdot 4-4-4$, $\;9=4+4+4:4$, $\;10=(44-4):4$. Det finnes flere løsninger.`),
      O(5, D`Skriv ned et tosifret tall. Gang det med 99. Legg sammen sifrene i svaret. Gjør det med tre tall til. Hva legger du merke til, og kan du forklare hvorfor?`, D`Summen er alltid 18. For eksempel er $37\cdot 99=3663$ og $3+6+6+3=18$. Forklaring: $37\cdot 99=3700-37=3663$. De to første sifrene er tallet minus 1, altså 36. De to siste er $100-37=63$. Sifrene i 36 og 63 utfyller hverandre til 9 og 9: $3+6=9$ og $6+3=9$. Slik blir det for alle tosifrede tall.`)
    ] }
  ],
  sam: [
    D`Å trekke fra et tall er å legge til det motsatte tallet: $a-(-b)=a+b$.`,
    D`Når du ganger eller deler, gir like fortegn pluss og ulike fortegn minus. Regelen gjelder ikke for pluss og minus.`,
    D`$(-3)^2=9$, men $-3^2=-9$. Eksponenten gjelder det den står rett ved.`,
    D`Pluss og gange er kommutative og assosiative: Rekkefølgen er fri. Minus og deling er det ikke, men $a-b$ kan skrives som $a+(-b)$.`,
    D`Den distributive loven: $a\cdot(b+c)=a\cdot b+a\cdot c$. Alle leddene skal ganges. Baklengs setter du en felles faktor utenfor.`,
    D`Se på tallene før du regner. Et rundt tall i nærheten, en felles faktor eller et par som passer, sparer deg for mye arbeid.`] }
]);
}
