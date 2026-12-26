/* Mat og helse 10: «Langbordet». Klasse 10A skal dekke ett bord gjennom Storgata i Haugbru til de 200 som bor der, lørdag 5. juni 2027 kl. 16, med ett måltid alle kan spise.
   Haugbru, menneskene, kortene, prisene og regnskapet er funnet på (boka sier det selv under «Slik bruker du boka»). Matfag, lover, statistikk og datoer er fakta fra desember 2026.
   Tidslinja (ukedagene er regnet ut): tirsdag 17.11.2026 slutter fru Lorentzen (Storgata 6) å hente avisa, torsdag 26.11. får ikke den niende plass (aviser alle dager unntatt søndag: 17.–25.11. = 8).
     Hjemme igjen fredag 4.12. Onsdager 2027: 13.1. start · 27.1. kortene ut · 10.2. svarfrist · 3.2. versjon 1 til 24 · 3.3. versjon 2 · 17.3. versjon 3 · 7.4. versjon 4 · 21.4. strømbrudd 10.40–14.55 · 28.4. versjon 5 ·
     12. og 19.5. oppskrifter fra naboene · fredag 4.6. forberedelser · lørdag 5.6. bordet.
   Bordet: 34 bord à 1,8 m = 61,2 m, 6 plasser per bord = 204, fem åpninger à 2,4 m = 73,2 m i alt. Samfunnshuset: Storgata 12, to ovner (to brett i hver), fire plater, tre gryter på 50 liter med gassbrenner.
   Kortene: 200 nummererte kort uten navn. 199 svarer ja. 58 kort har minst ett kryss (73 kryss i alt). KRAV under.
   KORT 200 (røpes ikke før 6E, og døra står bare i fasiten): «Dere regner feil. Det blir 199.» Seks beskjeder, fem spor:
     1 ser rett inn på kjøkkenet i nr. 12 (altså over gata, mot gata: ut går E og H) · 2 har to plater og ikke ovn (ut går B og F) · 3 flyttet inn før fiskehandleren i nr. 4 la ned i 2012 (ut går G) ·
     4 ser køen ovenfra (ut går C i 1. etasje) · 5 36 trinn, 18 per etasje = 3. etasje (ut går A). Igjen: dør D, Storgata 11, 3. etasje mot gata. Slutten: en kurv i et tau. «Dere regnet riktig.»
   Gryta: versjon 1 (røde linser, kokosmelk) til versjon 6 (gule splitterter, potet, rotgrønnsaker). Versjon 6 til fire = 2,2 l. Faktor 36 = 79 l = 4 dl til hver.
   Regnskapet regnes ut av REGN under. Hjelpere deles gjennom BOKER["mathelse-10"].v. Kapittel 1 står her, resten i mathelse-10b.js … g.js */
{
const S = "var(--ink)", PET = "#1f6f78", TEGL = "#b65235", OKER = "#d99a2b", SALV = "#7d9a6a", GRA = "#8b929c", PAPIR = "#f8f1e2", LYS = "#eef4f3", BLEKK = "#27435a", TRE = "#b9895a", SAND = "#ead9b8", SERIF = "Kildeserif,Georgia,serif";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 3, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 600, k = "", serif = false } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.24)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${serif ? ` font-family="${SERIF}"` : ""} ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 2.8) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h) => String(svg).replace(/^<svg [^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`);
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const mat = (id, x, y, b) => inn(F.mat(id, { b: 120 }), x, y, b, b * .84);
const rett = (id, x, y, b) => inn(F.rett(id, { b: 160 }), x, y, b, b * .78);
const verk = (id, x, y, b) => F.redskap(id, { b, x, y });
const kr = (n, tegn) => (n < 0 ? "−" : tegn && n > 0 ? "+" : "") + String(Math.abs(Math.round(n))).replace(/(\d)(?=(\d{3})+$)/g, "$1\u00a0") + " kr";
const kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`;

/* ---------- Kravene fra kortene (en gjest kan stå i flere rader) ---------- */
const KRAV = [["Cøliaki (ikke gluten)", 3], ["Melkeallergi", 2], ["Laktoseintoleranse", 11], ["Eggallergi", 3], ["Nøtteallergi", 5], ["Peanøttallergi", 2], ["Fiskeallergi", 2], ["Skalldyrallergi", 3], ["Soyaallergi", 1], ["Sesamallergi", 1], ["Vegetarianer", 14], ["Veganer", 4], ["Spiser ikke svin", 22]];
/* ---------- Regnskapet: 9000 kr inn, det som er brukt, regnet ut av mengdene ---------- */
const GRYTE = [["Løk", 7.2, "kg", 20], ["Gulrot", 9, "kg", 22], ["Kålrot", 7.2, "kg", 25], ["Potet", 14.4, "kg", 16], ["Gule splitterter", 5.76, "kg", 40], ["Røde linser", 2.88, "kg", 45], ["Hakkede tomater", 36, "bokser", 12], ["Rapsolje", 1.08, "liter", 40]];
const REGN = [["Råvarer til gryta", GRYTE.reduce((a, x) => a + Math.round(x[1] * x[3]), 0)], ["Krydder, eddik og salt", 213], ["Knekkebrød, 17 brett à 18 kr", 306], ["Syltet løk og urteolje", 354], ["Dessert", 570], ["Prøvesmakinger", 1860], ["Gass", 480], ["Leie av varebil til bordene", 700], ["Servietter og merkelapper", 350]];
const INNT = 9000, BRUKT = REGN.reduce((a, x) => a + x[1], 0);

/* ---------- Storgata sett rett forfra: oddetallssiden. o: bord, lys [[husnr, etasje, vindu]], nr, kurv, kveld ---------- */
const HUS = [[5, 98, "#c9a27a", 0], [7, 108, "#8fa9a6", 1], [9, 96, "#d8b98a", 2], [11, 122, "#a9c0b4", 0], [13, 104, "#c48a72", 1], [15, 104, "#b9b3c4", 2]];
const gata = (o = {}) => {
  const kv = o.kveld, B = 640, y0 = 262; let x = 4, u = R(0, 0, B, 372, kv ? "#3a4d66" : "#dfeaee", 6, 0) + R(0, y0, B, 110, kv ? "#4c5058" : "#c9c5bb", 0, 0) + R(0, y0, B, 9, kv ? "#6b6f78" : "#aaa598", 0, 0);
  for (const [nr, b, f, tak] of o.naer ? [] : HUS) { const f2 = kv ? mork(f, .28) : f, h = 196, y = y0 - h;
    u += (tak === 0 ? P(`M${x - 3} ${y}L${x + b / 2} ${y - 46}L${x + b + 3} ${y}Z`, kv ? "#4b3a3a" : "#8a5a4c", 2) : tak === 1 ? P(`M${x - 3} ${y}L${x + 14} ${y - 34}H${x + b - 14}L${x + b + 3} ${y}Z`, kv ? "#33414e" : "#566674", 2) : R(x - 3, y - 14, b + 6, 14, kv ? "#4c443a" : "#8f8371", 2, 2)) + R(x, y, b, h, f2, 0, 2.2);
    for (let e = 2; e <= 3; e++) { const n = b > 110 ? 3 : 2, vb = 24, mell = (b - n * vb) / (n + 1); for (let i = 0; i < n; i++) { const vx = x + mell + i * (vb + mell), vy = y0 - 72 - (e - 1) * 56, paa = (o.lys || []).some(l => l[0] === nr && l[1] === e && l[2] === i + 1); u += R(vx, vy, vb, 34, paa ? "#ffdf7e" : kv ? "#263241" : "#f4f8f9", 1, 2) + strek(`M${rd(vx + vb / 2)} ${rd(vy)}v34M${rd(vx)} ${rd(vy + 13)}h${vb}`, S, 1.3); } }
    u += R(x + 8, y0 - 62, b - 48, 44, kv ? "#2b3947" : "#eaf1f1", 1, 2) + P(`M${x + 4} ${y0 - 62}h${b - 40}l4 12h-${b - 32}Z`, [TEGL, PET, OKER][nr % 3], 1.8) + R(x + b - 32, y0 - 60, 22, 60, kv ? "#3a2f28" : "#6f5140", 1, 2) + (o.nr !== false ? R(x + b - 34, y0 - 80, 26, 17, "#fff", 2, 1.4) + TX(x + b - 21, y0 - 66.5, nr, { s: 14.5, v: 700, f: "#26303a" }) : "");
    x += b; }
  // Nært: én vegg uten nummer, så bildet ikke røper hvilket hus kurven kommer fra
  if (o.naer) { u += R(0, 0, B, y0 + 2, "#e4ddcf", 0, 0) + R(0, 116, B, 9, "#cfc6b3", 0, 0) + strek(`M0 ${y0 + 1}H${B}`, "#aaa598", 3); for (let e = 0; e < 2; e++) for (let i = 0; i < 5; i++) { const vx = 40 + i * 122, vy = 20 + e * 122, paa = !e && i === 3; u += R(vx - 5, vy + 76, 82, 8, "#bdb39d", 1, 1.8) + R(vx, vy, 72, 76, paa ? "#ffdf7e" : "#f4f8f9", 1, 2.4) + strek(`M${vx + 36} ${vy}v76M${vx} ${vy + 28}h72`, S, 1.8); }
    u += strek(`M${40 + 3 * 122 + 36} 104V${o.kurv - 18}`, "#6b5232", 3) + G(40 + 3 * 122 + 36, o.kurv, 1, P("M-32 0H32L23 38H-23Z", "#c79a55", 2.4) + strek("M-32 0q32 -38 64 0", "#6b5232", 3) + strek("M-29 12h58M-26 25h52M-16 0l4 38M0 0v38M16 0l-4 38", "#6b5232", 1.8)); }
  if (o.bord) { for (let i = 0; i < 26; i++) u += R(6 + i * 24.6, 292, 15, 26, TRE, 3, 1.6, "#6f4d2d"); u += R(-2, 306, B + 4, 30, "#fffdf7", 0, 2) + strek(`M0 312H${B}`, "#d9d3c4", 1.4); for (let i = 0; i < 26; i++) u += E(13.5 + i * 24.6, 306, 7.5, 2.6, "#fff", 1.4) + (i % 3 === 1 ? R(24 + i * 24.6, 295, 5, 11, "#cfe3e6", 1, 1.2) : ""); for (let i = 0; i < 25; i++) u += R(18 + i * 24.6, 326, 16, 30, "#cf9f68", 3, 1.6, "#6f4d2d") + strek(`M${rd(20 + i * 24.6)} 356v10M${rd(32 + i * 24.6)} 356v10`, "#6f4d2d", 2.4); }
  return u;
};
/* ---------- Forsiden: bordet i perspektiv gjennom gata ---------- */
const forside = () => {
  const cx = 280, cy = 176, H = 1.95, f = 430, X = (x, z) => rd(cx + f * x / z), Y = (y, z) => rd(cy + f * (H - y) / z), Q = (l, fy, w = 0, s = S) => P("M" + l.map(([x, y, z]) => `${X(x, z)} ${Y(y, z)}`).join("L") + "Z", fy, w, s); let u = `<defs><linearGradient id="mh10h" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fa9b5"/><stop offset=".55" stop-color="#e9d2a4"/><stop offset="1" stop-color="#f1b877"/></linearGradient><clipPath id="mh10k"><rect width="560" height="470" rx="10"/></clipPath></defs>`, g = R(0, 0, 560, 200, "url(#mh10h)", 0, 0) + R(0, 176, 560, 300, "#b7b0a2", 0, 0);
  g += Q([[-6, 0, 74], [6, 0, 74], [6, 5, 74], [-6, 5, 74]], "#8a5a4c", 1) + Q([[-1.4, 5, 74], [1.4, 5, 74], [1.4, 9.4, 74], [-1.4, 9.4, 74]], "#9c6a58", 1) + C(cx, Y(7.8, 74), 4.6, "#fbf3dc", 1.4);
  const HV = [[6, 15, 10.4, "#8fa9a6"], [15, 24, 9.2, "#d8b98a"], [24, 34, 11, "#c48a72"], [34, 45, 9.6, "#b9b3c4"], [45, 57, 10.6, "#cfae83"], [57, 72, 9.4, "#a9c0b4"]], HH = [[6, 14, 9.4, "#c48a72"], [14, 24, 10.8, "#b9b3c4"], [24, 33, 9.4, "#cfae83"], [33, 44, 10.8, "#a9c0b4"], [44, 56, 9.6, "#8fa9a6"], [56, 72, 10.8, "#d8b98a"]];
  for (const [sd, l] of [[-1, HV], [1, HH]]) for (const [a, b, h, fa] of [...l].reverse()) { const x = 5.2 * sd; g += Q([[x, 0, a], [x, h, a], [x, h, b], [x, 0, b]], sd < 0 ? fa : mork(fa, .12), 2) + Q([[x, h, a], [x + sd * 1.6, h + 1.7, a], [x + sd * 1.6, h + 1.7, b], [x, h, b]], "#6d5a55", 1.6);
    const n = 3; for (let e = 0; e < 3; e++) for (let i = 0; i < n; i++) { const L = (b - a) / n, z1 = a + L * (i + .28), z2 = a + L * (i + .72), y1 = e ? 1.1 + e * 2.9 : .5, y2 = y1 + (e ? 1.6 : 1.9), paa = e > 0 && (a * 7 + e * 5 + i * 3) % 8 === 0; g += Q([[x, y1, z1], [x, y2, z1], [x, y2, z2], [x, y1, z2]], paa ? "#ffe17a" : e ? "#e8f0f0" : "#4e5f66", 1.5); } }
  for (const z of [44, 32, 23, 16.5, 12]) { const y = 5.3, n = 9; let d = "", lp = ""; for (let i = 0; i <= n; i++) { const t = i / n, xx = -5.2 + 10.4 * t, yy = y - 1.1 * 4 * t * (1 - t); d += `${i ? "L" : "M"}${X(xx, z)} ${Y(yy, z)}`; if (i && i < n) lp += C(X(xx, z), Y(yy, z) + 46 / z, 52 / z, ["#fff1b8", "#f6c453", "#ec8e5a"][i % 3], 1.2); } g += strek(d, "#4b4540", 1.4) + lp; }
  const stol = (sd, z) => { const x = .98 * sd, w = z < 4 ? 2 : 1; return Q([[x * .72, .46, z - .2], [x, .46, z - .2], [x, .46, z + .2], [x * .72, .46, z + .2]], "#a87647", w) + Q([[x, .1, z - .2], [x, .95, z - .2], [x, .95, z + .2], [x, .1, z + .2]], "#c08e58", w) + (z < 9 ? strek(`M${X(x, z - .1)} ${Y(.92, z - .1)}V${Y(.48, z - .1)}M${X(x, z + .08)} ${Y(.92, z + .08)}V${Y(.48, z + .08)}`, "#7c5631", w) : ""); };
  const zs = []; for (let z = 2.35; z < 62; z += z < 26 ? .62 : 1.24) zs.unshift(z);
  for (const z of zs) g += stol(-1, z) + stol(1, z);
  g += Q([[-.44, .75, 1.7], [.44, .75, 1.7], [.44, .75, 63], [-.44, .75, 63]], "#fffdf6", 2) + Q([[-.44, .75, 1.7], [.44, .75, 1.7], [.44, .42, 1.7], [-.44, .42, 1.7]], "#efe8d8", 2);
  for (const z of zs) if (z < 30) for (const sd of [-1, 1]) { const a = .125 * f / z, b = .125 * f * (H - .75) / z / z * 1.05; g += E(X(.26 * sd, z), Y(.75, z), a, Math.max(.5, b), "#fff", z < 8 ? 1.8 : 1, "#5c6b70") + (z < 8 ? E(X(.26 * sd, z), Y(.75, z), a * .66, b * .62, "#f4f1ea", 1, "#b7b2a5") : ""); }
  for (const z of [22, 15, 10.4, 7.2, 5.1, 3.7]) { const s = f / z; g += P(`M${rd(cx - .05 * s)} ${Y(.76, z)}L${rd(cx - .065 * s)} ${Y(.98, z)}H${rd(cx + .065 * s)}L${rd(cx + .05 * s)} ${Y(.76, z)}Z`, PET, 1.4) + seri(5, i => C(cx + (i - 2) * .045 * s, Y(1.03 + (i % 2) * .05, z), .045 * s, ["#e9b43c", "#fff", "#d9705a"][i % 3], z < 8 ? 1.4 : .8)); }
  return fig(560, 470, u + `<g clip-path="url(#mh10k)">${g}</g>` + R(0, 0, 560, 470, "none", 10, 2.6), "Et langt dekket bord med hvit duk går gjennom en hel gate, fra forgrunnen og bort til en liten stasjonsbygning med klokketårn. Stolene på begge sider er tomme. Lyslenker henger mellom husene, og i noen av vinduene er lyset på", 560);
};
/* ---------- Bordet sett ovenfra: moduler med seks plasser ---------- */
const bordplan = () => { const b = 156; let u = ""; for (let i = 0; i < 3; i++) { const x = 40 + i * b; u += seri(3, k => R(x + 14 + k * 46, 16, 32, 24, TRE, 5, 1.8) + R(x + 14 + k * 46, 126, 32, 24, TRE, 5, 1.8)) + R(x, 48, b, 70, "#fffdf6", 1, 2.4) + seri(3, k => C(x + 30 + k * 46, 65, 11, "#fff", 1.6) + C(x + 30 + k * 46, 101, 11, "#fff", 1.6)); }
  u += strek("M40 172v12M196 172v12M40 178H196") + TX(118, 206, "1,8 m", { s: 19 }) + strek("M522 48h12M522 118h12M528 48V118") + TX(572, 90, "0,75 m", { s: 19 }) + TX(352, 206, "3 plasser på hver side av hvert bord", { s: 18, v: 500 });
  return fig(616, 216, u, "Tre bord satt inntil hverandre, sett ovenfra. Hvert bord er 1,8 meter langt og 0,75 meter bredt og har tre plasser på hver side", 616); };
/* ---------- Kortet fra nummer 200 ---------- */
const kort200 = (tekst, dato, o = {}) => { const l = tekst.split("\n"), h = Math.max(150, 84 + l.length * 32); return fig(600, h, R(3, 5, 594, h - 8, "#d9d2c0", 6, 0) + R(0, 0, 594, h - 6, "#fffcf3", 6, 2, "#8f866f") + strek(`M0 34H594`, "#c25b46", 1.6) + TX(18, 24, dato, { s: 17, a: "start", v: 500, f: "#6d6552" }) + R(508, -2, 70, 40, PET, 4, 0) + TX(543, 26, "200", { s: 22, v: 800, f: "#fff" }) + l.map((t, i) => TX(28, 76 + i * 32, t, { s: 23, a: "start", v: 400, serif: true, f: BLEKK, k: 'font-style="italic"' })).join(""), `Et svarkort merket 200. Med skråskrift står det: ${tekst.replace(/\n/g, " ")}`, o.maks || 540); };
/* ---------- Tidsplan: [navn, [start, slutt, "a" | "p", tekst], …] i minutter fra midnatt ---------- */
const tidsplan = (rader, fra, til, steg, alt, naar) => {
  const b = 640, L = 150, X = m => L + (m - fra) / (til - fra) * (b - L - 22), H = 44 + rader.length * 42; let u = "";
  for (let m = fra; m <= til; m += steg) u += strek(`M${rd(X(m))} 34V${H}`, S, 1, 'opacity=".22"') + TX(X(m), 22, kl(m), { s: 17, v: 600 });
  rader.forEach(([n, ...d], i) => { const y = 42 + i * 42; u += TX(L - 10, y + 23, n, { s: 18, a: "end" }); for (const [a, c, slag, t] of d) u += R(X(a), y, X(c) - X(a), 32, slag === "a" ? PET : SAND, 4, 1.8) + (t ? TX((X(a) + X(c)) / 2, y + 22, t, { s: 16.5, f: slag === "a" ? "#fff" : "#2a2620" }) : ""); });
  if (naar) u += strek(`M${rd(X(naar))} 30V${H + 4}`, TEGL, 4);
  return fig(b, H + 36, u + R(L, H + 10, 20, 18, PET, 4, 1.6) + TX(L + 28, H + 25, "du arbeider", { s: 17, a: "start", v: 500 }) + R(L + 150, H + 10, 20, 18, SAND, 4, 1.6) + TX(L + 178, H + 25, "passer seg selv", { s: 17, a: "start", v: 500 }), alt, b);
};
/* Vannrett stolpediagram [[navn, tall, farge?]] */
const liggende = (l, { enhet = "", b = 620, L = 200, alt, maks, M } = {}) => { M = M || Math.max(...l.map(x => x[1])); const rh = 38; return fig(b, l.length * rh + 6, l.map(([n, v, f], i) => TX(L - 12, i * rh + 26, n, { s: 18, a: "end" }) + R(L, i * rh + 7, Math.max(3, v / M * (b - L - 110)), 25, f || PET, 3, 1.8) + TX(L + v / M * (b - L - 110) + 9, i * rh + 26, tall(v) + enhet, { s: 18, a: "start", v: 700 })).join(""), alt || l.map(x => `${x[0]} ${tall(x[1])}${enhet}`).join(", "), maks); };
/* Smaksprofil: fem grunnsmaker og tekstur, 0–5, for én eller to versjoner */
const profil = (navn, a, b2, o = {}) => { const rh = 40, L = 120, W = 420, N = ["Søtt", "Salt", "Surt", "Bittert", "Umami", "Sprøtt"], X = v => L + v / 5 * W; return fig(620, 44 + 6 * rh + 40, seri(6, i => strek(`M${rd(X(i))} 30V${34 + 6 * rh}`, S, 1, 'opacity=".22"') + TX(X(i), 20, i, { s: 17, v: 500 })) + N.map((n, i) => { const y = 44 + i * rh; return TX(L - 12, y + 18, n, { s: 18, a: "end" }) + R(L, y, Math.max(3, a[i] / 5 * W), b2 ? 13 : 24, SAND, 2, 1.6) + (b2 ? R(L, y + 14, Math.max(3, b2[i] / 5 * W), 13, PET, 2, 1.6) : ""); }).join("") + navn.map((n, i) => R(L + i * 210, 46 + 6 * rh, 20, 18, i ? PET : SAND, 3, 1.6) + TX(L + 28 + i * 210, 61 + 6 * rh, n, { s: 17, a: "start", v: 500 })).join(""), o.alt || `Smaksprofil på en skala fra 0 til 5. ${navn[0]}: ${N.map((n, i) => n.toLowerCase() + " " + a[i]).join(", ")}.${b2 ? ` ${navn[1]}: ${N.map((n, i) => n.toLowerCase() + " " + b2[i]).join(", ")}.` : ""}`, 600); };
/* Bokser med piler */
const flyt = (l, o = {}) => { const n = l.length, g = 26, b = o.b || (640 - g * (n - 1)) / n, h = o.h || 84; return fig(n * (b + g) - g, h + 8, l.map(([t, f], i) => R(i * (b + g), 4, b, h, f || LYS, 7, 2) + TX(i * (b + g) + b / 2, 4 + h / 2 + 6 - (t.split("\n").length - 1) * 11, t, { s: o.s || 18, f: "#22303a" }) + (i ? pil(i * (b + g) - g + 2, 4 + h / 2, i * (b + g) - 3, 4 + h / 2) : "")).join(""), o.alt || l.map(x => x[0].replace(/\n/g, " ")).join(", så ")); };
/* Linjediagram: serier [[navn, farge, [[x, y], …]]], akser */
const linje = (serier, { x0, x1, xs, y0 = 0, y1, ys, xt, yt, alt, b = 620, h = 300, band = [], maks }) => { const L = 62, T = 30, W = b - L - 16, H = h - T - 54, X = v => L + (v - x0) / (x1 - x0) * W, Y = v => T + H - (v - y0) / (y1 - y0) * H; let u = R(L, T, W, H, "#fff", 0, 0) + band.map(([a, c, f, t]) => R(L, Y(c), W, Y(a) - Y(c), f, 0, 0) + (t ? TX(L + W - 8, Y(c) + 20, t, { s: 17, a: "end", v: 500, f: "#4a3a30" }) : "")).join("");
  for (let v = y0; v <= y1 + 1e-9; v += ys) u += strek(`M${L} ${rd(Y(v))}H${L + W}`, S, v === y0 ? 2.2 : 1, v === y0 ? "" : 'opacity=".2"') + TX(L - 8, Y(v) + 6, tall(v), { s: 17, a: "end", v: 500 }); for (let v = x0; v <= x1 + 1e-9; v += xs) u += strek(`M${rd(X(v))} ${T + H}v6`, S, 1.6) + TX(X(v), T + H + 24, tall(v), { s: 17, v: 500 });
  u += serier.map(([n, f, p, plass]) => strek("M" + p.map(([a, c]) => `${rd(X(a))} ${rd(Y(c))}`).join("L"), f, 4) + (n ? TX(X(plass[0]), Y(plass[1]), n, { s: 18, a: plass[2] || "start", f, v: 700, k: 'style="paint-order:stroke" stroke="#fff" stroke-width="4"' }) + TX(X(plass[0]), Y(plass[1]), n, { s: 18, a: plass[2] || "start", f, v: 700 }) : "")).join("") + strek(`M${L} ${T}V${T + H}`);
  return fig(b, h, u + TX(L - 50, 16, yt, { s: 17, a: "start" }) + TX(L + W, h - 4, xt, { s: 17, a: "end" }), alt, maks || b); };
/* Lapper på veggen, og ruter med tegning og tekst */
const lapper = (l, alt) => fig(640, Math.ceil(l.length / 3) * 124, l.map((t, i) => G(8 + (i % 3) * 212 + (i % 2) * 4, 12 + Math.floor(i / 3) * 122, 1, R(0, 0, 196, 98, ["#fbf0c8", "#fff", "#dcebe7", "#f6ddd2"][i % 4], 2, 1.6) + C(98, 6, 5, TEGL, 1.4) + TX(98, 42 - (t.split("\n").length - 2) * 10, t, { s: 18, v: 500, f: "#26303a" }), [-1.4, 1.1, -.6, 1.5][i % 4])).join(""), alt || l.join(" / ").replace(/\n/g, " "));
const ruter = (l, alt, b = 156) => fig(l.length * b, 172, l.map(([t, n], i) => R(i * b + 3, 0, b - 10, 116, "#fbf8f1", 6, 1.8, "#c9bda4") + G(i * b + (b - 104) / 2, 13, 1, t) + TX(i * b + (b - 4) / 2, 138, n, { s: 17 })).join(""), alt, l.length * b);
/* Etter hver oppskrift */
const sjekk = (navn, ferdig, varier, galt) => ({ regel: `**Ferdig når:** ${ferdig}\n\n**Varier:** ${varier}${galt ? `\n\n**Gikk det galt?** ${galt}` : ""}`, navn: navn + ": sjekk, varier, rett opp" });
const kort = o => ({ f: F.oppskrift(o), stor: true });
const V = { S, PET, TEGL, OKER, SALV, GRA, PAPIR, LYS, BLEKK, TRE, SAND, SERIF, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kr, kl, KRAV, GRYTE, REGN, INNT, BRUKT, HUS, gata, bordplan, kort200, tidsplan, liggende, profil, flyt, linje, lapper, ruter, sjekk, kort };

/*ORD0*/const ORD = {
  "allergen": "stoff i mat som kan gi allergi; fjorten av dem skal alltid framheves i ingredienslista",
  "allergi": "at kroppens forsvar reagerer på noe ufarlig i maten; kan være livsfarlig selv ved små mengder",
  "anslag": "et tall som er beregnet så godt det går, men ikke målt nøyaktig",
  "artsmangfold": "hvor mange ulike arter av dyr, planter og andre levende ting det er på et sted",
  "bacalao": "gryte av klippfisk, potet, løk, tomat og olje; på spansk betyr ordet torsk",
  "bekreftelsesfellen": "at vi legger merke til det som støtter det vi tror, og overser resten",
  "belgvekster": "linser, bønner, erter og kikerter; frø som vokser i en belg",
  "berbere": "krydderblanding med chili fra Etiopia og Eritrea",
  "beredskap": "å være forberedt på at noe går galt, for eksempel at strømmen blir borte",
  "bidos": "samisk festmat: reinkjøtt som koker lenge i egen kraft, ofte med potet og gulrot",
  "bindevev": "det seige som holder muskelfibrene sammen i kjøtt; blir til gelatin når det koker lenge",
  "blindtest": "smakstest der de som smaker, ikke vet hva som er hva",
  "bruning": "at overflaten får farge og ny smak når den er tørr og varmere enn omtrent 140 °C",
  "cøliaki": "sykdom der gluten skader tarmen; behandles med glutenfri mat hele livet",
  "CO₂-ekvivalenter": "felles mål for klimagasser, der alle gassene er regnet om til den varmen CO₂ ville gitt",
  "duodji": "samisk håndverk og kunsthåndverk (nordsamisk)",
  "emulsjon": "blanding av fett og vann som holder sammen, for eksempel majones",
  "enhetspris": "hva varen koster per kilo, liter eller stykk",
  "faktor": "tallet du ganger mengdene med: nye porsjoner delt på porsjonene i oppskriften",
  "faresonen": "mellom 8 og 60 °C, der bakterier i mat formerer seg raskt",
  "flaskehals": "det i en plan som går saktest og bestemmer hvor lang tid alt tar",
  "forbruker": "den som kjøper eller bruker en vare",
  "fornorsking": "politikken som presset samer, kvener og andre til å legge bort språk og kultur",
  "gáffevuostá": "mild ost som legges i kaffen (nordsamisk)",
  "gáhkku": "mykt, samisk brød stekt i panne, på takke eller ved ildstedet (nordsamisk)",
  "grønnvasking": "å få noe til å virke mer miljøvennlig enn det er",
  "hallusinere": "når en KI-tjeneste finner på noe og skriver det som om det var sant",
  "hāngī": "maorisk måte å lage mat på varme steiner i en grop i jorda",
  "høykasse": "isolert kasse eller dyne der en kokende gryte blir ferdig uten mer strøm",
  "identitet": "det vi opplever som oss selv, og som andre kjenner oss igjen på",
  "injera": "stort, surt og mykt flatbrød av teff, vanlig i Etiopia og Eritrea",
  "kantsone": "stripe med planter mellom åker og vann; fanger jord og næring",
  "klimaavtrykk": "alle klimagassene en vare har gitt fra jord til bord",
  "klippfisk": "fisk som er saltet og så tørket",
  "kokegrop": "grop i jorda der mat blir stekt på varme steiner under torv og jord",
  "kontrollgruppe": "de i et forsøk som ikke får det som testes, så man har noe å sammenligne med",
  "kostråd": "myndighetenes råd om hva slags mat folk bør spise mest og minst av",
  "kritisk punkt": "det siste stedet i oppskriften der en fare kan stoppes",
  "kryssmitte": "at bakterier flyttes fra rå mat til ferdig mat, for eksempel med en kniv",
  "laktoseintoleranse": "at tarmen ikke bryter ned melkesukker; gir vondt i magen, men er ikke farlig",
  "loddtrekning": "å la tilfeldigheten bestemme hvem som havner i hvilken gruppe i et forsøk",
  "matsikkerhet": "at alle, hele tiden, har tilgang til nok, trygg og næringsrik mat",
  "matsvinn": "mat som kunne vært spist, men som blir kastet",
  "mattrygghet": "at maten ikke gjør oss syke",
  "overgjødsling": "at for mye næring havner i vann, så algene tar over og oksygenet blir brukt opp",
  "placebo": "behandling uten virkestoff, brukt for å sammenligne i forsøk",
  "samvariasjon": "at to ting endrer seg i takt, uten at den ene nødvendigvis er årsaken til den andre",
  "selvforsyning": "hvor mye av maten vi spiser, som er laget i landet selv, oftest målt i energi",
  "språkmodell": "dataprogram som lager tekst ved å regne ut hvilke ord som pleier å følge etter hverandre",
  "standpunktkarakter": "karakteren som viser hva du kan ved slutten av opplæringen i faget",
  "stivelse": "karbohydrat i korn og potet som binder væske når det varmes opp",
  "teff": "glutenfritt korn med svært små frø, dyrket i Etiopia og Eritrea",
  "TONE": "huskeord for å vurdere kilder: troverdighet, objektivitet, nøyaktighet og egnethet",
  "tredje faktor": "noe skjult som påvirker to ting, så det ser ut som om den ene gir den andre",
  "trekanttest": "smakstest med tre prøver der to er like, og du skal finne den som er ulik",
  "tørrfisk": "fisk som er tørket i kald luft uten salt",
  "umami": "grunnsmaken som er fyldig og rund, for eksempel i moden ost, soyasaus og stekt sopp",
  "umettet fett": "fett som ofte er flytende, for eksempel i rapsolje, nøtter og fet fisk",
  "vannavtrykk": "alt vannet som er brukt for å lage en vare, også regnet",
  "Wigilia": "julaften og julaftensmåltidet i Polen"
};/*ORD1*/

bok("mathelse-10", {
  navn: "Mat og helse 10", under: "Langbordet", fag: ["mathelse"], trinn: 10, sett: ["mathelse-10"], tegn: ["kjokken", "mat", "matvei"], v: V, forside,
  om: "I Storgata i Haugbru bor det 200 mennesker. I november sto det åtte aviser i postkassa til en av dem før noen spurte hvor hun var.\n\nDet gikk bra. Men det var flaut, og en tiendeklasse bestemmer seg for å gjøre noe med det: ett bord gjennom hele gata, 61,2 meter, og ett måltid som alle kan spise.\n\nSå kommer svarkortene. Tre kan ikke spise gluten, fem tåler ikke nøtter, tjueto spiser ikke svin. Og kort nummer 200 sier bare: «Dere regner feil. Det blir 199.»\n\nDette er den siste boka i mat og helse. Den lærer deg å planlegge, smake, velge, regne, tvile og dekke bord. Etterpå skal du klare deg på ditt eget kjøkken.",
  bruk: "Boka har sju kapitler. Hver del begynner med forklaringer, figurer og eksempler, og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. De seks første kapitlene ender med «Test deg selv», der oppgavene er blandet, slik de er på prøver. Kapittel 7 er et oppslag for ditt eget kjøkken: mål, tider, temperaturer, bytter og planer. Skriv svarene i din egen bok. Fasiten står bakerst, sammen med en ordliste. Der fasiten begynner med «For eksempel», finnes det flere gode svar.\n\nOppskriftene er til å lage. Les hele oppskriften før du begynner, og finn fram alt du trenger. Rutene foran ingrediensene er til å krysse av i. De fleste oppskriftene er til fire. Allergener står ved ingrediensene, men les alltid på pakka.\n\nHaugbru, Storgata, klasse 10A, svarkortene, prisene og regnskapet er funnet på. Prisene ligner på vanlige priser i 2026, men sjekk dem der du handler. Matfaget, lovene, historien, statistikken og tallene om klima og helse er ekte, og viktige tall har årstall, for de endrer seg.\n\nFaget har ikke eksamen. Du får én standpunktkarakter til slutt. Mest teller det du gjør når du lager, utforsker og vurderer mat, men også hvor godt du forklarer det du kan. Side for side er boka laget for å øve på nettopp det: planlegge, gjennomføre, vurdere og begrunne.",
  ord: ORD
}, () => [

/* ==================== 1 PLANLEGGE OG LAGE ==================== */
{ navn: "Planlegge og lage",
  laer: ["regne om en oppskrift til mange, og vite hva som ikke følger faktoren", "finne farene i en oppskrift og bestemme hvor de skal stoppes", "velge metode etter råvaren, og redde mat som er på vei galt", "lage hverdagsmiddager som er gode, rimelige og skånsomme mot naturen", "lede et kjøkken med flere som arbeider samtidig"],
  inn: [
    `Eskil Rønning leverer aviser i Storgata i Haugbru før skolen. Torsdag 26. november 2026 klokka ti over seks fikk han ikke den siste avisa ned i postkassa til fru Lorentzen i nummer 6. Det lå åtte der fra før.

Han ringte på. Ingen åpnet. Han ringte på hos naboen, som sa at hun sikkert var bortreist. Naboen over sa det samme. Naboen i underetasjen visste ikke at det bodde noen der.

Fru Lorentzen lå på sykehuset. Hun hadde fått lungebetennelse og var blitt hentet i ambulanse ni døgn tidligere. Det gikk bra, og 4. desember var hun hjemme igjen. Men Eskil klarte ikke å slutte å tenke på det.

«Det bor to hundre mennesker i den gata», sa han da mat og helse-timen begynte. «Og det eneste noen spurte meg om, var om de kunne få avisa hennes så lenge.»

Det ble stille. Så sa Dawid Wójcik: «Sett dem rundt samme bord, da.»

«Det bordet blir langt», sa Amina.

Birgitte Solheim, som har klasse 10A i mat og helse, spurte hvor langt.`,
    { f: fig(640, 372, gata({ nr: true }), "Storgata i Haugbru sett rett forfra: seks hus med tre etasjer, mest butikker nederst og leiligheter over. Husene har numrene 5, 7, 9, 11, 13 og 15", 640), t: "Oddetallssiden av Storgata, sett fra Samfunnshuset i nummer 12. Mest butikker nede, og folk oppe." },
    `Amina regnet på baksiden av en oppskrift. Et vanlig klappbord er 1,8 meter langt og har plass til tre på hver side. To hundre gjester delt på seks blir 33 bord og to til overs, altså 34 bord. $34 \\cdot 1{,}8 = 61{,}2$ meter. Med fem åpninger så folk kommer forbi, blir det 73. Storgata er litt lengre enn det, fra brua til stasjonen.

«Det går», sa hun, og hørtes ut som om hun hadde håpet på noe annet.

I januar har klassen fått ja fra kommunen, låneavtale på bordene og 9 000 kroner fra velforeningen og sparebankens gavefond. På veggen på skolekjøkkenet henger dette:`,
    { tab: [["Langbordet", ""], ["Når", "Lørdag 5. juni 2027 klokka 16"], ["Hvem", "Alle som bor i Storgata: 200"], ["Penger", "9 000 kr, altså 45 kr per gjest"], ["Kjøkken", "Samfunnshuset, Storgata 12: fire plater, to ovner, tre gryter på 50 liter med gassbrenner"], ["Kokker", "10A, 24 elever"]], t: "Oppdraget. Resten vet de ikke ennå." },
    `Under tabellen har Birgitte skrevet tre spørsmål: Hva **kan** alle spise? Hva **vil** alle spise? Og **hvorfor** skal de komme?

Boka følger klassen fram til bordet står der. Men den handler om deg. Dette er siste året med mat og helse, og etterpå er det du som står på kjøkkenet på en vanlig tirsdag, med det som er i skapet og de pengene du har. Alt klassen trenger å kunne for to hundre, trenger du for én: å planlegge, å gjøre det trygt, å rette opp og å få det til å smake.`
  ],
  del: [

/* ---------- 1A ---------- */
{ navn: "Mat til mange", ferd: ["mh10-stort"], km: "KM13635", antall: [1, 2, 1, 2, 1],
  inn: [
    `Den første gryta klassen lager i januar, er en linsegryte til fire. Den er god nok. Uka etter skal den lages til hele klassen, og Eskil foreslår det alle foreslår: gang alt med seks.

Det er nesten riktig. **Mengdene** kan ganges. **Tiden**, **utstyret** og **temperaturen** følger andre regler, og det er der store måltider går galt.

### Hvor mye mat er nok?
Begynn med porsjonen, ikke med oppskriften. Tallene under er tommelfingerregler for voksne til middag. Serverer du flere retter, trenger du mindre av hver.`,
    { tab: [["Til middag", "Per person"], ["poteter", "200 g"], ["tørr pasta", "80–100 g"], ["ris, ukokt", "¾–1 dl"], ["fisk eller kjøtt", "125–150 g"], ["suppe eller gryte som hovedrett", "ca. 4 dl"], ["saus", "ca. 1 dl"]], t: "Porsjoner å regne med når du lager til mange." },
    `### Faktoren
**Omregningsfaktoren** forteller hvor mange ganger større din utgave er enn oppskriften. Del antallet du skal servere, på antallet oppskriften er til. Gang så alle ingrediensene med faktoren.

Når mengdene blir store, veier du i stedet for å måle. Tjuefire desiliter linser med et desilitermål er tjuefire sjanser til å telle feil. På vekta er det ett tall.`,
    { eks: "Linsegryta er til 4 og bruker 4 dl røde linser, 6 dl vann og 1 ts salt. Klassen er 24. Hvor mye trenger de? 1 dl linser veier 80 g.", navn: "Fra 4 til 24", los: ["Faktoren er $\\frac{24}{4} = 6$.", "Linser: $6 \\cdot 4 = 24$ dl. Det er $24 \\cdot 80 = 1920$ g, altså litt over 1,9 kg.", "Vann: $6 \\cdot 6 = 36$ dl = 3,6 liter. Hold igjen omtrent en halv liter til du ser hvor tykk gryta blir.", "Salt: $6 \\cdot 1 = 6$ ts. Ta fire først, og smak til."] },
    { regel: "**Følger faktoren:** råvarene, vekten, antall porsjoner.\n\n**Følger ikke faktoren:**\n- *Sterkt krydder, chili og salt:* Begynn med tre firedeler, og smak deg fram. Det kan alltid komme mer i.\n- *Koketiden etter at det koker:* Den er omtrent den samme. En linse er like stor i en stor gryte.\n- *Oppkoket:* Det tar mye lengre tid, for all væsken skal varmes.\n- *Væsken:* Mindre damper bort per liter i en dyp, full gryte. Hold litt igjen.", navn: "Hva som kan ganges" },
    `### Flaskehalsen
Oppskriften til fire gir omtrent 2,2 liter gryte. Til 24 blir det 13 liter. En kokeplate på 2 kW trenger grovt regnet 4–5 minutter per liter, så det tar en time bare å få det i kok. Vilde, som har ansvaret for varmen, fordeler maten på fire gryter og fire plater. Da tar det et kvarter.

Så regner hun på bordet i juni: 110 liter, hvis alle skal ha like mye som i oppskriften. En gryte med 36 liter bruker mellom to og tre timer på å koke opp på en vanlig plate. Platene er en **flaskehals**: det ene stedet alt annet må vente på. Derfor har klassen lånt tre gassbrennere.

Se alltid etter flaskehalsen før du velger rett. Har du én stekepanne med plass til fire, betyr 24 karbonader seks omganger à åtte minutter. De siste spiser 40 minutter etter de første. Velg heller metoder som tåler mange: gryte, ovn, salat og kald saus. Og fordel arbeidet, så platene, ovnen og den kalde benken er i bruk samtidig.`,
    { tenk: "En klasse på 24 skal ha pannekaker, to til hver. En panne lager én pannekake på 3 minutter. Hvor lenge må de steke med fire panner?", svar: "$24 \\cdot 2 = 48$ pannekaker. Fire panner lager fire på 3 minutter, så det blir 12 omganger: $12 \\cdot 3 = 36$ minutter. Det går, hvis de ferdige holdes varme i ovnen. Med én panne ville det tatt 2 timer og 24 minutter." },
    `### Baklengs fra serveringen
Ett tidspunkt kan ikke flyttes: når maten skal stå på bordet. Derfor planlegger kokker **baklengs**. Hva må være ferdig sist? Hvor lang tid tar det? Trekk fra, og du vet når du må begynne.

Tidsplanen under viser prøvelunsjen 3. februar. De mørke feltene er tid noen arbeider. De lyse er tid maten passer seg selv, og det er der oppvasken og borddekkingen skal ligge.`,
    { f: tidsplan([["Vask, finn fram", [600, 610, "a"]], ["Grønnsaker", [610, 635, "a", "vask, kutt"]], ["Fire gryter", [635, 647, "a", "fres"], [647, 665, "p", "kok opp"], [665, 685, "p", "småkok"], [685, 700, "a"]], ["Bordet", [648, 666, "a", "dekk"]], ["Oppvask", [667, 684, "a", "vask"]]], 600, 705, 15, "Tidsplan for lunsj klokka 11.40. Vask og finn fram fra 10.00, grønnsaker fra 10.10 til 10.35, fire gryter freses fra 10.35, kokes opp til 11.05, småkoker til 11.25 og smakes til fram til 11.40. Bordet dekkes og oppvasken tas mens grytene passer seg selv", 700), t: "Prøvelunsj til 24, servering 11.40. Den siste tida brukes til å smake til." },
    `En plan trenger også folk. Del kjøkkenet i **stasjoner**, med én ansvarlig på hver: skjæring, gryte, bord, oppvask. Og gi én person klokka. Når alle passer på tiden, er det ingen som gjør det.

### Stort er farlig lunkent
En vanlig kasserolle med rester blir kald på benken i løpet av noen timer. En gryte på ti liter gjør det ikke. Midten holder seg lunken i mange timer, og mellom 8 og 60 °C vokser bakterier fort. Tre regler gjelder for alle store porsjoner:
- Maten holdes **over 60 °C** til den serveres.
- Det som skal spares, skal fra 60 til 10 °C på **høyst to timer**.
- Rester varmes opp til **75 °C** og er bare varme én gang til.`,
    { f: fig(640, 236, R(20, 40, 170, 150, "#cfd6d9", 8, 2.4) + R(30, 58, 150, 122, "#d9803f", 4, 0, S) + E(105, 122, 44, 34, "#b8402c", 0) + TX(105, 118, "50 °C\ni midten", { s: 18, f: "#fff" }) + TX(105, 216, "etter to timer", { s: 18, v: 500 }) + pil(210, 114, 268, 114) + seri(3, i => R(290, 52 + i * 50, 330, 34, "#cfd6d9", 5, 2.2) + R(296, 60 + i * 50, 318, 20, i === 1 ? "#dc9a5d" : "#dfa56c", 3, 0)) + TX(455, 75, "høyst 5 cm dypt", { s: 18, f: "#2a2620" }) + TX(455, 216, "under 10 °C etter to timer", { s: 18, v: 500 }), "Til venstre en dyp gryte som fortsatt er 50 grader i midten etter to timer. Til høyre tre lave former med mat som er høyst fem centimeter dyp, og som er under ti grader etter to timer", 620), t: "Samme mat, to måter å kjøle den på. Lave former i kaldt vannbad, uten lokk, og så i kjøleskapet. Tallene er eksempler." },
    { feil: "Vi setter den store gryta i kjøleskapet med en gang, så blir den fort kald.", rett: "Den varmer opp kjøleskapet i stedet, og midten er lunken til neste dag. Fordel maten i lave former, kjøl dem i kaldt vannbad, og sett dem inn når de er kalde." },
    kort({ tittel: "Linsegryte, versjon 1", porsjoner: 4, tid: "40 min", bilde: F.rett("dal", { b: 190 }), ting: [[4, "dl", "røde linser"], [6, "dl", "vann"], [2, "bokser", "hakkede tomater"], [1, "boks", "kokosmelk"], [2, "stk.", "løk"], [3, "stk.", "gulrøtter"], [2, "ss", "rapsolje"], [1, "ss", "mild karri"], [1, "ts", "salt"], [0.5, "stk.", "sitron"]], utstyr: ["gryte", "sil", "skjærefjøl og kniv", "sleiv"], steg: ["Skyll linsene i en sil til vannet er klart. La dem renne av.", "Hakk løken, og skjær gulrøttene i små terninger. Like store biter blir ferdige samtidig.", "Varm oljen på middels varme. Fres løken blank, ca. 5 minutter. Rør inn karrien det siste minuttet, så lukten kommer fram.", "Ha i linser, gulrot, tomat, kokosmelk og det meste av vannet. Kok opp mens du rører i bunnen.", "Småkok under lokk i 15–20 minutter. Rør ofte: Linser synker og svir seg.", "Rør inn salt og saften av sitronen. Smak. Trenger den mer, tar du litt om gangen."], tips: "Lag den til fire hjemme før du lager den til mange. Da vet du hvordan den skal smake." }),
    sjekk("Linsegryta", "linsene har gått i stykker og gjør gryta tykk, og gulroten gir etter for en gaffel.", "bytt karri med spisskummen og paprika, eller kjør halvparten glatt med stavmikser. Den er uten gluten, melk, egg, nøtter og kjøtt, men les på krydderet.", "*For tynn:* kok uten lokk i fem minutter. *For tykk:* mer vann. *Svidd i bunnen:* ikke rør. Hell det øverste over i en ny gryte, og la det svidde ligge."),
    `Klassen spiste opp. Så hengte de opp lista som følger dem gjennom resten av boka: «Versjon 1. Alle kunne spise den. Ingen spurte om mer.»`
  ],
  oppg: [
    { grad: 1, sp: "En oppskrift er til 4. Finn faktoren når du skal lage til a) 8 b) 20 c) 2 d) 6.", svar: "a) 2 b) 5 c) 0,5 d) 1,5" },
    { grad: 2, sp: "Pastasalat til 6 bruker 480 g pasta, 3 paprikaer og 1,5 dl dressing. Regn om til 30.", svar: "Faktoren er 5: 2400 g pasta (2,4 kg), 15 paprikaer og 7,5 dl dressing." },
    { grad: 3, sp: "Kjøttkaker til 32 gjester skal stekes i ovn. Hver gjest får tre, det er plass til 24 på et brett, og ovnen tar to brett om gangen. Stekingen tar 15 minutter. Hvor lenge er ovnen i bruk?", svar: "$32 \\cdot 3 = 96$ kjøttkaker, som er $96 : 24 = 4$ brett. To brett om gangen gir to omganger: 30 minutter, pluss litt til bytte av brett." },
    { grad: 3, sp: "Maten skal serveres klokka 18.00. Potetene skal koke i 25 minutter, og vannet bruker 10 minutter på å koke opp. Fisken skal stå i ovnen i 18 minutter og hvile i 2. Salaten tar 10 minutter å lage. Lag en tidsplan for én kokk.", svar: "For eksempel: 17.20 vask og finn fram, og skrell potetene. 17.25 poteter og vann på plata (i kok 17.35, ferdige 18.00). Ovnen på 17.20. Salaten 17.28–17.38. Fisken inn 17.40, ut 17.58, hvile til 18.00. Bordet dekkes mellom 17.40 og 17.55. Poenget er at potetene må på plata senest 17.25 og fisken inn senest 17.40." },
    { grad: 4, sp: "Eskil har kokt gryta til 24 i en halvtime ekstra «fordi den er seks ganger så stor». Forklar hva han har misforstått, og hva som faktisk tar lengre tid.", svar: "Koketiden etter at det koker, er omtrent den samme, for hver linse er like stor og ligger i like varm væske. Det som tar lengre tid, er oppkoket, fordi seks ganger så mye væske skal varmes med den samme plata. En halvtime ekstra gir bare mos og fare for at det svir seg." },
    { grad: 4, sp: "Klassen har tolv liter gryte til overs klokka 13. En elev vil la den stå på benken til den er avkjølt, og sette den i kjøleskapet før hen går hjem klokka 15.30. Hva kan gå galt, og hva skal de gjøre i stedet?", svar: "Tolv liter i én gryte er fortsatt lunken i midten etter to og en halv time. Mellom 8 og 60 °C vokser bakteriene fort, og noen lager giftstoffer som tåler ny oppvarming. Fordel gryta i lave former, høyst 5 cm dypt, sett dem i kaldt vannbad uten lokk og rør. Under 10 °C innen klokka 15, så lokk, dato og kjøleskap." },
    { grad: 5, sp: "Du skal servere varm lunsj til 60 på et kjøkken med fire plater og én ovn med plass til to brett. Lag en meny med tre deler, der plater, ovn og kald benk brukes samtidig. Pek ut flaskehalsen i menyen din, og si hvordan du kommer rundt den.", svar: "For eksempel: Grønnsakssuppe i to store gryter på platene, grove rundstykker i ovnen og eplesalat på den kalde benken. Ovnen er flaskehalsen: 60 rundstykker med 15 på hvert brett blir fire brett, altså to omganger. Løsningen er å bake den første omgangen tidlig om morgenen eller dagen før. Et godt svar har regnet på flaskehalsen, ikke bare nevnt den." }
  ] },

/* ---------- 1B ---------- */
{ navn: "Farene i en oppskrift", ferd: ["mh10-risiko"], km: "KM13635", antall: [1, 1, 2, 1, 2],
  inn: [
    `Onsdag 27. januar går klassen fra dør til dør med 200 kort. Hvert kort har et nummer, men ingen plass til navn. Det er Amina som har bestemt det. Hva folk er allergiske mot, er opplysninger om helsa deres, og de fleste har ikke lyst til å fortelle hele gata om tarmen sin.

På kortet står tre spørsmål: *Kommer du? Er det noe du ikke kan spise? Hva kan du tenke deg å dele?* To uker senere ligger 200 kort i kassa på Samfunnshuset.`,
    { tab: [["Kryss på kortene", "Antall"], ...KRAV], t: "58 av de 200 kortene hadde minst ett kryss. Noen hadde flere, så radene kan ikke legges sammen til antall gjester. De 17 som bare spiser halalslaktet kjøtt, er blant de 22 som ikke spiser svin." },
    `Alle kortene er høflige. Ett er kort. Det har nummer 200.`,
    { f: kort200("Allergier: ingen. Kommer du? Nei.\nDere regner feil. Det blir 199.\nLyset på kjøkkenet i nr. 12 sto på\ni hele natt. Jeg ser det fra stua mi.", "10. februar") },
    `«Fikk vi *kjeft*?» sier Vilde. Dawid går og sjekker lyset.

Kravene ser umulige ut. De er det ikke, men de må tas på alvor, for noen av dem handler om liv og død. Resten av delen handler om hvordan man går gjennom en oppskrift med samme blikk som et storkjøkken.

### Fire slags farer
En oppskrift forteller hva du skal gjøre. Den forteller sjelden hva som kan gå galt. Storkjøkken lister derfor opp farene på forhånd, og det finnes fire slag.`,
    { tab: [["Fare", "For eksempel", "Tiltak"], ["biologisk", "bakterier, virus", "vask, kulde, varme, kort tid"], ["allergen", "nøtter, melk, gluten", "les på pakka, hold atskilt"], ["kjemisk", "vaskemiddel, solanin i grønne poteter", "egen plass, skjær bort"], ["fysisk", "glass, bein, plaster", "se etter, bytt fjøl"]], t: "Bakterier og allergener kan du ikke se. Derfor er det de som oftest overrasker." },
    `### Det kritiske punktet
Følg råvaren fra kjøleskapet til tallerkenen. Rå kylling har ofte bakterier på seg. Varmen dreper dem, men bare de som blir varmet. Det som har rent ned på fjøla, kniven eller krana, overlever og kan havne i salaten. Det heter **kryssmitte**.

Et **kritisk punkt** er det siste stedet der en fare kan stoppes. For kyllingen er det stekingen: Blir den ikke 75 °C tvers igjennom i panna, kommer det ingen ny sjanse. For salaten er det den rene fjøla, for salat blir aldri varmet.`,
    { f: F.bilde("korshygiene", { navn: true, maks: 600 }), t: "Kryssmitte: Bakteriene flytter seg med fjøla, kniven og hendene." },
    { regel: "Gå gjennom en ny rett i denne rekkefølgen:\n1. Har noen allergi? Spør først, for svaret kan endre hele retten.\n2. Les hele oppskriften.\n3. Hvilke råvarer kan ha farlige bakterier?\n4. Hva blir ikke varmet opp? Det må holdes helt unna det rå.\n5. Hvor er det kritiske punktet, og hvordan måler du at faren er stoppet?\n6. Hva skjer med restene?", navn: "To minutter før du tar fram kniven" },
    `### Ris og andre luringer
Noen farer overlever koking. Bakterien *Bacillus cereus* lager sporer, en slags hvilekapsler, som tåler at risen koker. Blir risen stående lunken, våkner sporene, og bakteriene kan lage en gift. Giften tåler også ny koking. Derfor nytter det ikke å varme gårsdagens lunkne ris ekstra godt. Den må kjøles fort med en gang, eller kastes. Det samme gjelder pasta.

To andre som ofte blir glemt: **Utenlandske frosne bær** har flere ganger gitt utbrudd av hepatitt A og norovirus, og skal koke i ett minutt før de brukes i dessert eller smoothie. **Tørkede kidneybønner** inneholder lektin, et stoff som gjør folk kraftig syke. De skal ligge i bløt over natta, få nytt vann, koke i en halv time og deretter til de er møre. Bønner på boks er ferdig kokt.`,
    `### Når litt er for mye
For en gjest med **allergi** kan spor av maten være nok. **Cøliaki** er ingen allergi, men en sykdom der gluten skader tynntarmen, også når gjesten ikke merker noe der og da. **Laktoseintoleranse** er noe tredje: Kroppen bryter ikke ned melkesukkeret, og resultatet er vondt i magen, ikke fare. Folk med laktoseintoleranse kan ofte spise fast ost og litt smør. Folk med melkeallergi kan ikke.

I EU og Norge skal 14 allergener alltid framheves i ingredienslista, for eksempel med fet skrift, også når maten selges uten pakning.`,
    { f: F.bilde("allergener", { navn: true, maks: 620 }), t: "De 14 allergenene som skal merkes." },
    { eks: "En gjest på Langbordet har nøtteallergi. I menyen er det en salat med ristede valnøtter. Hvordan løser klassen det?", navn: "Nøtter ved bordet", los: ["Første mulighet er å bytte. Ristede solsikkekjerner gir samme knas, og da er faren borte. Det er alltid det sikreste.", "Må nøttene være med, lages den nøttefrie salaten først, med rent utstyr, på en benk der nøttene ikke er åpnet.", "Nøttene serveres i en egen, merket bolle med egen skje, langt fra de andre fatene.", "Klassen valgte å bytte. På et bord der 200 forsyner seg, kan ingen passe på en skje."] },
    { regel: "Tung pust, hevelse i ansikt eller hals, eller utslett over hele kroppen etter mat kan være en alvorlig allergisk reaksjon. **Ring 113 med en gang.** Har gjesten adrenalinpenn, skal den brukes med en gang. La gjesten sitte eller ligge slik det er lettest å puste, og bli der.", navn: "Når det haster" },
    kort({ tittel: "Kylling og ris i én gryte", porsjoner: 4, tid: "45 min", bilde: F.rett("jollofris", { b: 190 }), ting: ["Først, på ren fjøl", [1, "stk.", "løk"], [2, "stk.", "gulrøtter"], [1, "stk.", "paprika"], [2, "fedd", "hvitløk"], "Så, på egen fjøl", [500, "g", "kyllinglår uten bein"], "Resten", [2, "ss", "rapsolje"], [2, "ts", "malt spisskummen"], [3, "dl", "langkornet ris"], [6, "dl", "varmt vann"], [1.5, "ts", "salt"], [1, "stk.", "lime eller sitron"]], utstyr: ["vid gryte med tett lokk", "to skjærefjøler", "steketermometer"], steg: ["Kutt alle grønnsakene først, på en ren fjøl. Sett dem unna.", "Skjær kyllingen i store biter på en annen fjøl. Vask hender, kniv og fjøl med varmt vann og såpe med en gang.", "Brun kyllingen i oljen på god varme, i to omganger, ca. 2 minutter på hver side. Den skal ikke være ferdig ennå. Ta den opp på en egen tallerken.", "Fres løk og gulrot i samme gryte i 3 minutter. Ha i hvitløk, spisskummen og ris, og rør i ett minutt.", "Hell på vannet, og skrap løs det brune i bunnen. Ha i saltet. Legg kyllingen og kyllingsaften på toppen.", "Kok opp. Skru ned til laveste varme, legg på lokk, og la gryta stå i 18 minutter. Ikke løft på lokket.", "Mål temperaturen i den tykkeste kyllingbiten. Den skal være 75 °C. Legg paprikaen på, og la gryta hvile under lokk i 5 minutter. Klem over lime."], tips: "Rester skal ut av gryta og ned i en lav form med en gang. Husk at risen er like ømfintlig som kyllingen." }),
    sjekk("Kylling og ris", "termometeret viser 75 °C midt i den tykkeste biten, og risen har sugd opp all væsken.", "bytt kyllingen med to bokser kikerter. Da forsvinner det ene kritiske punktet, men ikke det andre. Retten er uten gluten, melk, egg og nøtter.", "*Risen er hard og gryta tørr:* 1 dl kokende vann, lokk på, fem minutter til. *Risen er grøt:* for mye vann, eller for mye røring."),
    { snakk: "Klassen spurte ikke om navn på kortene. Hva vant de på det, og hva mistet de? Hva ville du gjort hvis to hundre gjester skulle få trygg mat, og du ikke visste hvem som hadde nøtteallergi?" }
  ],
  oppg: [
    { grad: 1, sp: "Skriv hvilket slag fare det er: a) en bit skall i eggerøra b) valnøtter i brownien c) rå kyllingsaft på salaten d) rester av vaskemiddel i en bolle.", svar: "a) fysisk b) allergen c) biologisk d) kjemisk" },
    { grad: 2, sp: "Hvor varm skal a) kyllingen være når den er ferdig b) gryta holdes til den serveres c) kjøleskapet være? d) Mellom hvilke temperaturer vokser bakterier fort?", svar: "a) 75 °C b) over 60 °C c) 4 °C d) mellom 8 og 60 °C" },
    { grad: 3, sp: "Forklar forskjellen på melkeallergi og laktoseintoleranse, og gi et eksempel på en matvare den ene gjesten kan spise og den andre ikke.", svar: "Melkeallergi er en reaksjon på protein i melka og kan være farlig, også i små mengder. Laktoseintoleranse betyr at kroppen ikke bryter ned melkesukkeret, og gir magetrøbbel. For eksempel kan den som er laktoseintolerant, som regel spise fast hvitost eller laktosefri melk, mens den med melkeallergi ikke kan spise noen av delene." },
    { grad: 3, sp: "Finn det kritiske punktet i hver rett, og si hvordan du sjekker det: a) karbonader b) tomatsalat laget på samme benk som kylling c) kokt ris til i morgen.", svar: "a) Stekingen: 75 °C i midten, målt med termometer. b) Den rene fjøla og de rene hendene, for salaten varmes aldri. Lag den før kyllingen tas fram. c) Avkjølingen: fra 60 til under 10 °C på høyst to timer, i en lav form." },
    { grad: 4, sp: "«Vi har varmet risen til den dampet, så da er den trygg.» Forklar når dette stemmer, og når det ikke gjør det.", svar: "Det stemmer hvis risen ble kjølt fort og har stått kaldt i høyst noen få dager. Da dreper varmen de fleste bakteriene. Det stemmer ikke hvis risen sto lunken i mange timer først. Da kan Bacillus cereus ha laget en gift som tåler varme. Bakteriene dør, men giften er der." },
    { grad: 4, sp: "Se på tabellen med kryssene. Hvor mange rader blir borte hvis klassen velger en rett uten kjøtt, melk, egg og gluten? Hvilke rader må de fortsatt passe på?", svar: "Borte: cøliaki, melkeallergi, laktoseintoleranse, eggallergi, vegetarianer, veganer og «spiser ikke svin», altså sju av 13 rader. Fisk og skalldyr er også ute når retten er vegansk, og da er ni borte. De må fortsatt passe på nøtter, peanøtter, soya og sesam. Sesam kan ligge i brød og hummus, og soya i buljong og sauser." },
    { grad: 5, sp: "Velg en middag du kjenner godt. Skriv en risikoliste med fire kolonner: råvare eller steg, fare, tiltak, hvordan jeg sjekker det. Merk av de kritiske punktene. Lag så en variant der den største faren er borte, og vurder hva retten har tapt på det.", svar: "Et godt svar følger hver råvare fra kjøleskap til rester, har minst én biologisk fare og ett allergen, og peker ut punktet der det ikke finnes noen senere sjanse. For eksempel taco: rå kjøttdeig (75 °C), salat på samme fjøl (ren fjøl, lages først), rømme (melk), rester av kjøttdeig (kjøles i lav form). Varianten kan være bønner i stedet for kjøttdeig. Da er det rå kjøttet borte, men retten mister noe av bruningen og fettet, og det må erstattes med for eksempel brunet løk og røkt paprika." }
  ] },

/* ---------- 1C ---------- */
{ navn: "Metoder og redningsaksjoner", ferd: ["mh10-mestre"], km: "KM13635", antall: [1, 1, 2, 1, 2],
  inn: [
    `To elever følger samme oppskrift på brunet løk. Hos Dawid blir den mørk, blank og søt. Hos Eskil blir den blek, våt og slapp. Eskil mener det er noe galt med løken.

Det er ikke noe galt med løken. Oppskriften sa «stek løken til den er brun», og det er omtrent like nyttig som «kjør til du er framme». Den som lager god mat hver gang, vet hva som **skjer** i panna. Da kan man velge riktig metode, og rette opp underveis.

### Brunt eller mykt?
Det første spørsmålet er alltid om maten skal bli brun. **Bruning** begynner rundt 140 °C, når protein og sukker reagerer med hverandre i tørr varme og lager hundrevis av nye smaksstoffer. Vann kommer ikke over 100 °C. Så lenge det ligger vann i panna, blir ingenting brunt.`,
    { f: F.bilde("bruning", { navn: true, maks: 620 }), t: "Fra blekt til svidd. Bruningen starter først når overflaten er tørr." },
    `Det forklarer Eskils løk. Han hadde fire løk i ei lita panne. Kald, fuktig mat slipper vann, temperaturen faller, og maten koker i sin egen saft. **En full panne er den vanligste feilen på et kjøkken.** Tørk av maten, la panna bli varm først, og stek halvparten om gangen.

Når maten har fått farge, sitter det brune fast i bunnen. Det er ikke skitt. Hell på litt vann, kraft eller eddik, og skrap med en tresleiv: Bunnfallet løser seg og blir saus. Det kalles å **koke ut panna**.

### Hvor kraftig skal det koke?
Alt som koker, koker ved 100 grader. Men boblene slår, og det betyr noe. Fisk faller fra hverandre i fosskok og skal bare *trekke*, rett under kokepunktet. Pasta trenger bevegelse, ellers klistrer den seg. Seige kjøttstykker vil *småkoke* i timevis: Bindevevet, som er laget av proteinet kollagen, blir langsomt til myk gelatin. Mørt kjøtt som koteletter har lite bindevev og blir bare tørt av det samme.`,
    { f: F.bilde("koking", { navn: true, maks: 620 }), t: "Se på boblene, ikke på bryteren." },
    { tab: [["Råvare", "Metode", "Hvorfor"], ["høyrygg, bog, lår", "småkoke i 2–3 timer", "seigt bindevev må bli til gelatin"], ["filet, koteletter", "fort og varmt", "lite bindevev, blir tørt av lang tid"], ["fisk", "trekke eller ovn", "faller lett fra hverandre"], ["rotgrønnsaker", "ovn på 220 °C", "tørr varme gir farge og sødme"], ["grønne blader", "kort damp eller panne", "fargen og saften forsvinner fort"]], t: "Velg metoden etter råvaren, ikke etter det du pleier." },
    `### Når det klumper og sprekker
**Stivelse** i mel sveller og tykner væske når den blir varm, fra omtrent 65 grader. Kommer tørt mel rett i den varme væsken, stivner utsiden av hver klump med en gang, og inni ligger det tørt mel. Rør derfor melet ut i *kaldt* vann eller i smeltet *smør* først. Er skaden skjedd, tar du stavmikser eller sil.

**Olje og vann** skiller seg. Eggeplomme og sennep kan holde små oljedråper fra hverandre i en **emulsjon**, som i majones og dressing. Kommer oljen for fort, finner dråpene sammen igjen, og majonesen sprekker. Redningen er en ny plomme i en ren bolle. Visp den sprukne majonesen inn i den, noen dråper om gangen.`,
    { feil: "Gryta er for salt. Legg i en rå potet, så suger den opp saltet.", rett: "Poteten suger opp salt *vann*, og resten er like salt som før. Saltet forsvinner ikke. Det eneste som hjelper, er mer av alt det andre: usaltet væske, grønnsaker, bønner eller fløte." },
    { tab: [["Problem", "Årsak", "Redning"], ["smaker flatt", "mangler syre, ikke salt", "sitron eller eddik, litt om gangen"], ["for salt", "saltet er løst i væsken", "gjør porsjonen større"], ["for sterkt", "chili løser seg i fett", "fløte, yoghurt, kokosmelk"], ["svidd i bunnen", "for varmt, for lite røring", "hell over i ny gryte, ikke skrap"], ["for tynt", "for mye vann", "kok uten lokk, eller jevn"], ["tørt kjøtt", "for lang tid", "skjær tynt, og ha i varm saus"]], t: "Seks redningsaksjoner. Finn årsaken før du gjør noe." },
    { eks: "Vilde har kokt en liter suppe og hatt i 15 g salt. Hun synes 10 g per liter er passe. Hvor mye usaltet væske og grønnsaker må hun ha i?", navn: "Hvor mye skal til?", los: ["15 g salt skal bli 10 g per liter. Da må det være $15 : 10 = 1{,}5$ liter suppe.", "Hun har 1 liter og må ha i 0,5 liter til, for eksempel 3 dl vann og 2 dl kokte linser.", "Smak også på de andre krydderne etterpå. De ble tynnet ut like mye."] },
    `### Løken på fire trinn
Nesten alle gryter i boka begynner med løk. Hvor lenge du steker den, bestemmer hva gryta blir.`,
    { f: fig(640, 176, [["blank", "5 min", "#f3e6b4", "skarp blir mild"], ["gyllen", "10–15 min", "#e0b04c", "søt"], ["brun", "35–45 min", "#8f5a2a", "søt og umami"], ["svidd", "for lenge", "#2f2622", "bitter, kast"]].map(([n, t, f, s], i) => { const x = 82 + i * 158; return C(x, 54, 46, "#7f8890", 2.4) + C(x, 54, 38, "#5c656d", 1.6) + seri(5, k => { const v = k * 1.257 + i * .4, a = x + Math.cos(v) * 19, c = 54 + Math.sin(v) * 19; return P(`M${rd(a - 11)} ${rd(c)}a11 11 0 0 1 22 0a11 7 0 0 1 -22 0Z`, f, 1.6); }) + TX(x, 124, n, { s: 19, v: 700 }) + TX(x, 146, t, { s: 17, v: 500 }) + TX(x, 168, s, { s: 17, v: 500, f: BLEKK }); }).join(""), "Løk i fire panner: blank etter fem minutter er mild, gyllen etter 10 til 15 minutter er søt, brun etter 35 til 45 minutter er søt og har umami, og svidd løk er bitter og må kastes", 640), t: "Tiden gjelder et tykt lag løk på middels varme." },
    { gjor: "Del en løk i to. Stek den ene halvdelen i ei varm, vid panne med god plass, og den andre i ei lita kald panne med lokk. Bruk like mye olje og like mye salt. Smak etter 10 og 20 minutter, og skriv ned farge, lukt og smak. Du har nå stekt og dampet den samme råvaren.", navn: "To halve løk" },
    kort({ tittel: "Løksuppe med stekt brød", porsjoner: 4, tid: "1 t 15 min", ovn: "250 °C grill", bilde: F.rett("suppe", { b: 190 }), ting: [[1, "kg", "gul løk"], [3, "ss", "rapsolje"], [1, "ts", "salt"], [1, "ss", "hvetemel"], [2, "ss", "eplesidereddik"], [1.2, "l", "grønnsaksbuljong"], [1, "ts", "tørket timian"], [4, "skiver", "grovt brød, gjerne tørt"], [100, "g", "revet ost"]], utstyr: ["vid, tykkbunnet gryte", "tresleiv", "stekebrett"], steg: ["Skrell løken, del den i to, og skjær den i tynne skiver. Varm oljen i gryta på middels varme.", "Ha i løk og salt. De første 15 minuttene slipper løken vann og blir blank. Rør av og til.", "Når vannet er borte, begynner bruningen. Rør oftere. Etter 35–45 minutter er løken mørk og gyllen. Svir den seg i bunnen, tar du en spiseskje vann og skraper.", "Strø over melet, og rør i ett minutt. Hell i eddiken, og kok ut bunnen.", "Ha i buljong og timian. Småkok i 15 minutter. Smak til. Buljong er salt, så smak før du salter.", "Legg brødet på brettet med osten på, og grill det til osten bobler, 2–3 minutter. Bli stående ved ovnen. Legg brødet på suppa."], tips: "Løken skrumper inn til en tredel. Det er meningen: Det er vannet som går, og smaken som blir igjen." }),
    sjekk("Løksuppa", "løken er brun tvers igjennom og smaker søtt, og suppa har farge som mørk te.", "uten gluten: jevn med 2 ts maisstivelse rørt ut i kaldt vann, og bruk glutenfritt brød. Uten melk: dropp osten, og stek brødet i olje med hvitløk.", "*Løken ble svart i kantene, men rå inni:* for høy varme. *Suppa smaker brent:* den kan ikke reddes. Begynn på nytt, for brent smak brer seg.")
  ],
  oppg: [
    { grad: 1, sp: "Hva slags koking passer best til a) torskefilet b) pasta c) gryterett av høyrygg?", svar: "a) trekke b) fosskoke c) småkoke" },
    { grad: 2, sp: "Hvorfor blir ikke mat brun når den koker i vann?", svar: "Vann blir ikke varmere enn 100 °C, og bruningen begynner først rundt 140 °C i tørr varme." },
    { grad: 3, sp: "Finn årsaken og redningen: a) Sausen har hvite klumper. b) Kyllingbitene ligger i en dam og er grå. c) Majonesen har skilt seg. d) Tomatsausen smaker kjedelig, men er salt nok.", svar: "a) Melet kom tørt i varm væske: stavmikser eller sil. b) Panna var for full eller for kald: ta ut halvparten, hell av væsken, og stek i omganger. c) Oljen kom for fort: ny eggeplomme i ren bolle, og visp den sprukne inn litt etter litt. d) Den mangler syre eller umami: noen dråper sitron eller eddik, eller litt tomatpuré." },
    { grad: 3, sp: "Bog og filet er fra samme dyr. Hvorfor får du seig mat hvis du steker bogen i fem minutter, og tørr mat hvis du koker fileten i tre timer?", svar: "Bogen har mye bindevev. Det trenger lang tid i fuktig varme for å bli til gelatin. Fileten har lite bindevev, så lang tid gir ingen gevinst. Den mister bare saft." },
    { grad: 4, sp: "En oppskrift sier: «Ha 800 g kjøtt, 3 løk og 400 g sopp i stekepanna, og stek til alt er brunt, ca. 5 minutter.» Finn feilene, og skriv steget på nytt så det virker.", svar: "Panna blir overfylt, alt slipper vann, og ingenting når 140 °C på fem minutter. Bedre: «Tørk kjøttet. Brun det i tre omganger på god varme, 2–3 minutter per side, og ta det opp. Stek soppen i tørr panne til vannet er borte, ha i olje og brun den. Stek løken til slutt på middels varme. Kok ut panna med litt vann, og bland alt.»" },
    { grad: 4, sp: "«Smaker maten lite, trenger den mer salt.» Når stemmer det, og hvordan finner du ut hva som mangler uten å ødelegge hele gryta?", svar: "Det stemmer når maten er undersaltet. Er den alt salt nok, er det oftere syre, umami eller bruning som mangler. Ta en skje i hver av tre kopper. Ha et saltkorn i den ene, en dråpe sitron i den andre og litt tomatpuré i den tredje. Den som smaker best, viser hva hele gryta trenger." },
    { grad: 5, sp: "Du skal lære bort bruning til en som aldri har laget mat. Lag en øvelse på ti minutter med én råvare, der hen selv oppdager hva som går galt når panna er for full. Skriv hva hen skal se etter, og hvilke spørsmål du vil stille.", svar: "For eksempel: Stek 100 g sopp i ei vid panne og 400 g i ei like stor panne ved siden av. Etter tre minutter er den ene brun, mens den andre ligger i vann. Spørsmål: Hva hører du? (Freser det eller surkler det?) Hvor kommer vannet fra? Hvor varmt kan det bli mens vannet er der? Et godt svar lar eleven observere først og forklarer etterpå." }
  ] },

/* ---------- 1D ---------- */
{ navn: "Hverdagsmat som holder", ferd: ["mh10-middag"], km: "KM13635 KM13640", antall: [1, 1, 2, 1, 1],
  inn: [
    `Langbordet er én dag. Resten av livet består av tirsdager.

Klokka er halv fem, du er sulten, og middagen skal være god, billig, sunn, rask og grei for kloden. Alt på en gang går sjelden. Men det går an å være ganske bra på alle fem, hvis du vet hvilke valg som betyr mest, og hvilke du kan la ligge.

### De store og de små valgene
For klimaet er det **hva** du spiser som betyr mest, ikke hvor langt det har reist eller om det er plast rundt. Tallene er for mat som blir spist i Norge.`,
    { f: liggende([["storfe", 23.7, TEGL], ["laks", 8.2], ["svin", 6.4], ["kylling", 5.5], ["egg", 4.3], ["hvit fisk", 2.9], ["bønner, linser", 2.0, SALV], ["grønnsaker", 1.1, SALV]], { enhet: "", L: 160, alt: "Klimaavtrykk i kilo CO₂-ekvivalenter per kilo mat: storfe 23,7, laks 8,2, svin 6,4, kylling 5,5, egg 4,3, hvit fisk 2,9, bønner og linser 2,0 og grønnsaker 1,1" }), t: "Kilo klimagass (CO₂-ekvivalenter) per kilo mat i norsk kosthold. Kilde: CICERO, tall fra 2021." },
    `Ingen spiser en kilo. Regn derfor **per porsjon**, og se på hele retten. Kapittel 5 går grundig inn i tallene. Her holder det med én regel: Det hjelper mer å bruke halvparten så mye storfekjøtt enn å bytte ut alt det andre på tallerkenen.`,
    { eks: "Kjøttsaus til fire bruker 500 g storfekjøttdeig. Hva skjer med avtrykket per porsjon hvis halvparten byttes med kokte linser?", navn: "Halv og halv", los: ["Per porsjon: $500 : 4 = 125$ g, altså 0,125 kg. Avtrykk: $0{,}125 \\cdot 23{,}7 \\approx 3{,}0$ kg.", "Halvparten kjøtt: $0{,}0625 \\cdot 23{,}7 \\approx 1{,}5$ kg. Halvparten linser: $0{,}0625 \\cdot 2{,}0 \\approx 0{,}1$ kg.", "Til sammen 1,6 kg. Det er litt over halvparten, og sausen smaker fortsatt av kjøtt."] },
    `### Sesong og lager
Norsk grønt finnes hele året, men ikke det samme. Gulrot, kål, kålrot, løk og potet lagres gjennom vinteren og er billige når alt annet er dyrt. Asparges har bare noen få uker, og jordbær og sukkererter hører sommeren til. Kjøper du dem da, er de bedre, billigere og har ofte kortere vei.`,
    { tab: [["Norsk vare", "I butikken, omtrent"], ["asparges", "mai–juni"], ["jordbær", "juni–september"], ["brokkoli", "juni–oktober"], ["sukkererter", "juli–september"], ["mais", "august–september"], ["gresskar", "september–november"], ["grønnkål", "september–mars"], ["rosenkål", "september–januar"], ["gulrot, kål, løk, potet", "hele året, fra lager om vinteren"]], t: "Sesongen flytter på seg med været og landsdelen." },
    `### Det dyreste er det du kaster
I 2024 ble det kastet 73 kg spiselig mat per innbygger i Norge, regnet fra gårdene til kjøkkenbordet. Nesten halvparten, 35 kg, ble kastet hjemme. Mat i søpla koster det samme som mat på tallerkenen og har det samme avtrykket.

Derfor er **plan B** en del av middagen. Bestem før du handler hva resten skal bli. Kokte poteter blir pytt i panne, tomatsaus blir suppe, ris blir stekt ris. Og finn fram det som må brukes først, før du bestemmer hva du har lyst på.`,
    { f: F.bilde("rester", { navn: true, maks: 620 }), t: "Rester er ferdig arbeid. Noen har alt skrelt, kokt og betalt." },
    { regel: "**Grunnformen for en hverdagsmiddag:** noe grønt (halve tallerkenen) + noe med stivelse (en firedel) + noe med protein (en firedel) + noe som binder det sammen (saus, dressing, krydder).\n\nBytt ut én del om gangen. Med fire valg av hver får du $4 \\cdot 4 \\cdot 4 \\cdot 4 = 256$ middager.", navn: "256 middager" },
    { tab: [["Grønt", "Stivelse", "Protein", "Binder"], ["kål, stekt", "potet", "linser", "tomatsaus"], ["gulrot, rå", "bygg", "egg", "yoghurt og urter"], ["brokkoli", "pasta", "sei", "sennep"], ["rotgrønnsaker, bakt", "ris", "kylling", "karri og kokos"]], t: "Velg én fra hver kolonne. Noen kombinasjoner er bedre enn andre. Finn ut hvilke." },
    `### Når valgene drar hver sin vei
Bærekraft er mer enn klima. Lam som har beitet i fjellet, har høyt avtrykk fordi drøvtyggere lager metan, men det bruker gress i utmark der vi ikke kan dyrke korn. Kylling har lavt avtrykk, men spiser korn og soya som mennesker kunne spist. Laks er sunt og norsk, men fôret kommer langveisfra. Og den som har lite penger, har færre valg enn den som har mye. Du skal kunne se avveiningene og begrunne hvor du lander. Du skal ikke lande samme sted som alle andre.`,
    { tenk: "Du har igjen to stekte seistykker, en halv kål og fire poteter. Hva blir middagen i morgen?", svar: "For eksempel fiskekaker i panne: Mos potetene, bland med fisken, et egg og litt mel, og stek. Eller en suppe med kål, potet og fisken i til slutt. Fisken skal varmes til 75 °C, for den er en rest." },
    { snakk: "Kjøkkenet på et sykehjem har penger til én av to ting: fersk fisk to ganger i uka, eller mer frukt og grønt hver dag. Hva bør de velge? Hvem bør få være med og bestemme, og hva vil dere vite før dere svarer?" },
    kort({ tittel: "Sei i langpanne med potet og purre", porsjoner: 4, tid: "50 min, 15 av dem arbeid", ovn: "220 °C", bilde: F.mat("torsk", { b: 170 }), ting: [[800, "g", "poteter"], [1, "stk.", "purre"], [3, "ss", "rapsolje"], [1, "ts", "salt"], [600, "g", "seifilet, fersk eller tint"], [2, "ss", "grov sennep"], [1, "ss", "honning"], [1, "stk.", "sitron"], "Ved siden av", [0.25, "stk.", "hodekål"], [2, "stk.", "epler"], [1, "ss", "eddik"]], utstyr: ["langpanne med bakepapir", "bolle", "steketermometer"], steg: ["Sett ovnen på 220 °C. Vask potetene, og skjær dem i skiver på en halv centimeter. Skrell dem bare hvis de trenger det.", "Vend potetene i 2 ss olje og halvparten av saltet. Spre dem i ett lag. Stek dem midt i ovnen i 20 minutter.", "Skyll purren godt mellom lagene, og skjær den i ringer. Snu potetene, og strø purren over. Stek i 5 minutter.", "Rør sammen sennep, honning og 1 ss olje. Tørk fisken, del den i fire, salt den, og smør på blandingen. Legg fisken på potetene, og stek i 10–12 minutter.", "Riv kål og epler imens, og vend dem i eddik og en klype salt.", "Klem sitronen over fisken. Server fra langpanna."], tips: "Mens ovnen arbeider, har du 25 minutter til kålsalat, bord og oppvask. Da er kjøkkenet ryddig når maten er ferdig." }),
    sjekk("Seien", "fisken deler seg i flak når du stikker en gaffel i den og vrir. Kjøttet er matt helt inn, ikke blankt og glassaktig.", "bytt sei med en boks kikerter og 150 g feta, og stek alt i 15 minutter. Bytt purre med løk eller kålrot. Retten er uten gluten, melk og egg, men har fisk og sennep.", "*Potetene er harde:* for tykke skiver eller for fullt brett. *Fisken er tørr:* den gikk inn for tidlig.")
  ],
  oppg: [
    { grad: 1, sp: "Nevn fire norske grønnsaker som finnes i butikken i februar.", svar: "For eksempel gulrot, hodekål, kålrot, løk, potet, rødbete og grønnkål." },
    { grad: 2, sp: "Bruk 256-tabellen, og sett sammen tre middager du kunne spist. Skriv hva du må ha i skapet fra før.", svar: "For eksempel: stekt kål, potet, linser og tomatsaus. Rå gulrot, bygg, egg og yoghurt med urter. Bakte rotgrønnsaker, ris, kylling og karri. I skapet: olje, salt, hermetiske tomater, linser, ris eller bygg, karri." },
    { grad: 3, sp: "Regn ut avtrykket per porsjon for a) 150 g sei b) 150 g kylling c) 150 g storfebiff. d) Hvor mange seiporsjoner tilsvarer én biff?", svar: "a) $0{,}15 \\cdot 2{,}9 \\approx 0{,}44$ kg b) $0{,}15 \\cdot 5{,}5 \\approx 0{,}83$ kg c) $0{,}15 \\cdot 23{,}7 \\approx 3{,}6$ kg d) omtrent 8" },
    { grad: 3, sp: "En familie kaster 700 g mat i uka. Hvor mye er det på et år, og hva koster det hvis maten i snitt kostet 90 kr per kilo?", svar: "$0{,}7 \\cdot 52 = 36{,}4$ kg. $36{,}4 \\cdot 90 \\approx 3300$ kr." },
    { grad: 4, sp: "To middager: A) laks, ris og brokkoli i januar. B) byggotto med kålrot, løk og hvite bønner. Sammenlign dem på pris, helse, klima og tid. Hvilken ville du valgt på en tirsdag, og hvorfor?", svar: "Et godt svar vurderer alle fire og lander på noe. B er billigst, har lavest avtrykk og mye fiber, og grønnsakene er norske og på lager. A gir omega-3 og D-vitamin og går fortere, men koster mer, har høyere avtrykk og bruker brokkoli utenfor sesong. Begge valg kan begrunnes." },
    { grad: 4, sp: "«Det viktigste jeg kan gjøre for klimaet, er å kjøpe agurk uten plast.» Vurder påstanden.", svar: "Emballasjen er en liten del av avtrykket, og plasten rundt en agurk gjør at den holder lenger, så mindre blir kastet. Det betyr mer hva slags mat man velger, særlig hvor mye storfe og lam, og at maten blir spist. Plast er likevel et problem når den havner i naturen, så det er ikke feil å bry seg om den. Den er bare ikke det viktigste for klimaet." },
    { grad: 5, sp: "Lag en middagsplan for fire dager for to personer, der ingenting blir kastet. Rester fra én dag skal brukes senere, minst to middager skal være uten kjøtt, og hele handlelista skal koste under 400 kr. Vis handlelista, og forklar to avveininger du gjorde.", svar: "Et godt svar har en plan der råvarene går igjen (for eksempel en hel kål, en pose poteter og en boks bønner over flere dager), en handleliste med priser som er sjekket, og avveininger som faktisk dro hver sin vei, for eksempel ferdig rød linsegryte mot fersk fisk: billigere og lavere avtrykk mot omega-3 og jod." }
  ] },

/* ---------- Test deg selv 1 ---------- */
{ navn: "Test deg selv: kapittel 1",
  inn: [
    `Hvert av de seks første kapitlene ender slik: først en side om hvordan du viser det du kan, så én sak med oppgaver. Oppgavene er blandet, og de fleste handler om mer enn én ting. Slik er de på prøver, og slik er det alltid på et kjøkken.

### Slik viser du det: den praktiske prøven
Mat og helse har **ikke eksamen**. Du får én **standpunktkarakter** til slutt, og læreren setter den ut fra det du viser i praktisk arbeid, muntlig og skriftlig. Mange skoler har en praktisk prøve på våren: Du får en oppgave på forhånd, for eksempel «lag en rimelig og bærekraftig middag til fire, der én er allergisk mot melk», og så planlegger, lager og vurderer du den. Hvordan den er lagt opp på din skole, får du vite av læreren din. Det læreren ser etter, er omtrent det samme overalt.`,
    { tab: [["Læreren ser på", "Det viser at du kan mye"], ["Plan", "Du har tidsplan og handleliste, og planen virker når du bruker den."], ["Arbeid", "Du arbeider systematisk og rydder underveis. Du trenger ikke spørre om hvert steg."], ["Trygghet", "Du kan si hvor det kritiske punktet er, og du måler."], ["Smak", "Du smaker til flere ganger og kan si hva du endret."], ["Begrunnelse", "Du forklarer hvorfor du valgte råvaren og metoden, også hva du valgte bort."], ["Vurdering", "Du sier hva som ble bra, hva som ikke ble det, og hva du ville gjort neste gang."]], t: "Seks ting å øve på. Bare to av dem handler om hvordan maten smaker." },
    `Legg merke til den siste linja. En middag som ikke ble helt som planlagt, og en elev som kan forklare nøyaktig hvorfor, er mer verdt enn en vellykket middag ingen kan si noe om. Si høyt det du tenker mens du arbeider: «Jeg steker i to omganger, for ellers slipper kjøttet vann.» Da slipper læreren å gjette.

Tre feil går igjen på praktiske prøver. Den første er å velge en rett man aldri har laget. Den andre er å begynne å kutte før man har lest hele oppskriften. Den tredje er å glemme klokka til det er ti minutter igjen. Alle tre løses før prøven begynner.

### Saken
Fotballaget skal ha middag etter en cup. Dere er fire på kjøkkenet, og forslaget til meny er tomatsuppe med makaroni, grove rundstykker og fruktsalat.`,
    { tab: [["Cupmiddagen", ""], ["Når", "lørdag klokka 17.00"], ["Gjester", "40"], ["Hensyn", "to med cøliaki, én med fiskeallergi, seks spiser ikke svin"], ["Kjøkken", "fire plater, én ovn med plass til to brett"], ["Penger", "1 800 kr"]], t: "Det dere vet." },
    `Suppeoppskriften er til fire og gir 1,6 liter. Den bruker to bokser hakkede tomater, 8 dl vann, én løk, to gulrøtter, to spiseskjeer olje og en terning grønnsaksbuljong. Den er prøvd før, og den er god. Rundstykkene er det 16 av på hvert brett, og de steker i 14 minutter. Fruktsalaten har ingen laget ennå, men frukt kan alle.

Les hele saken én gang til før du begynner. Strek under tallene. Regn så ut det som må regnes ut, og begrunn det som må begrunnes. Der det finnes flere gode svar, er det begrunnelsen som teller.`
  ],
  oppg: [
    { grad: 1, sp: "Hvor mye suppe trenger dere til 40 hvis suppa er hovedretten?", svar: "$40 \\cdot 4 = 160$ dl = 16 liter." },
    { grad: 2, sp: "Oppskriften på suppa er til 4 og gir 1,6 liter. Den bruker 2 bokser tomat, 8 dl vann og 1 løk. Finn faktoren, og regn ut mengdene.", svar: "Faktoren er 10: 20 bokser tomat, 8 liter vann og 10 løk." },
    { grad: 2, sp: "Hvor mye penger er det per person? Er det nok til dette forslaget? Begrunn.", svar: "$1800 : 40 = 45$ kr per person. Ja, for suppe, rundstykker og frukt er rimelige råvarer. Et overslag på for eksempel 20 kr for suppa, 8 for rundstykkene og 12 for frukten gir 40 kr." },
    { grad: 3, sp: "Finn alle allergenene og problemene i menyen, og foreslå endringer.", svar: "Makaroni og rundstykker har gluten. Server makaronien ved siden av, ikke i suppa, og ha glutenfri pasta og glutenfrie rundstykker til de to, lagd først og med rent utstyr. Les på buljongen: Den kan ha selleri og gluten. Rundstykker kan ha melk og sesam. Menyen er uten fisk og svin. Skilt på alle fatene." },
    { grad: 3, sp: "Hvor er flaskehalsen hvis hver skal ha to rundstykker, det er plass til 16 på et brett og steketiden er 14 minutter? Hvordan løser dere det?", svar: "80 rundstykker på 5 brett gir tre omganger: minst 42 minutter i ovnen. Det går, men ovnen er opptatt siste timen. Bak dem om morgenen, eller stek dem dagen før og varm dem raskt." },
    { grad: 4, sp: "Lag en tidsplan baklengs fra 17.00 for fire personer. Få med oppkoket.", svar: "For eksempel: 17.00 servering. 16.40–17.00 smak til, hold over 60 °C, kok makaroni. 16.15–16.40 suppa småkoker. 15.40–16.15 oppkok, 16 liter fordelt på fire gryter à 4 liter: ca. 20 minutter på hver plate, pluss margin. 15.15–15.40 fres løk og ha i tomat og vann. Rundstykker i ovnen 14.30–15.15. Fruktsalat 16.00–16.30 på kald benk. Bord og skilt 16.30–16.50. Et godt svar har klokkeslett, ansvarlige og margin." },
    { grad: 4, sp: "Klokka 16.45 oppdager dere at suppa er svidd i en av de fire grytene, og for salt i en annen. Hva gjør dere med hver av dem?", svar: "Den svidde: Hell det øverste over i en ren gryte uten å skrape, og smak. Smaker den brent, må den kastes. Ikke bland den med de andre før du har smakt. Den salte: Bland den med de to gode grytene og litt vann, for saltet må fordeles på mer mat." },
    { grad: 5, sp: "Klokka 18.30 er det sju liter suppe til overs. Skriv en beskjed til dem som skal rydde, så ingen kan misforstå hva som skal gjøres, og hvorfor.", svar: "For eksempel: «Suppa skal være under 10 °C innen klokka 20.30. Hell den i lave former, høyst 5 cm dypt. Sett formene i vasken med kaldt vann og is, uten lokk, og rør hvert tiende minutt. Mål med termometer. Så lokk, lapp med dato og innhold (selleri i buljongen), og inn i kjøleskapet. Brukes innen to til fire dager og varmes til 75 °C. Hvorfor: I en stor gryte er suppa lunken til i morgen, og da vokser bakteriene.»" }
  ] }
  ],
  sam: ["Faktoren er antall gjester delt på antall porsjoner. Råvarene følger faktoren. Koketid, oppkok, krydder og væske gjør det ikke.", "Finn flaskehalsen før du velger rett, og planlegg baklengs fra serveringen.", "Et kritisk punkt er det siste stedet en fare kan stoppes. Det som ikke varmes opp, må aldri møte det rå.", "Store porsjoner holdes over 60 °C eller kjøles til under 10 °C på høyst to timer i lave former.", "Bruning krever tørr overflate og over 140 °C. En full panne koker maten.", "Finn årsaken før du redder: Flat smak trenger ofte syre, og for mye salt fjernes bare med mer mat.", "For klimaet teller hva du spiser og hva du kaster, mer enn reise og emballasje."] },
]);
}
