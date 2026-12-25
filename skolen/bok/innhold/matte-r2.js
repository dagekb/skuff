/* Lærebok: Matematikk R2. Formatet står i bok/OPPSKRIFT.md. Hodet, figurhjelperne og kapittel 1 er her, og hvert av de andre kapitlene har sin egen fil (matte-r2b.js …).
   Rekkefølgen er: 1 Følger og rekker, 2 Bevis, 3 Integralet, 4 Integrasjonsmetoder, 5 Volum og buelengde, 6 Numeriske metoder, 7 Trigonometriske funksjoner, 8 Vektorer i rommet, 9 Kurver og bevegelse, 10 Modeller og datasett, 11 Vurdering og eksamen.
   Fra kapittel 3 til 6 brukes de deriverte av sin og cos ikke (de utledes i kapittel 7), så trigonometriske integraler kommer først der.

   DEN RØDE TRÅDEN «ROGFAST» (ekte): den undersjøiske veitunnelen mellom Randaberg og Bokn, drevet fra flere kanter som skal møtes nesten 400 meter under havet.
   Det store spørsmålet er hvordan de vet at de møtes. Svaret kommer i 11G og skal ikke stå i ordlista, på baksiden, i kapittelnavn eller i figurer før det. Kapitlene legger ut brikkene: kvadratsummen (2B), integralet av x² (3), feil som blir mindre når steget halveres (6), vinkler i radianer (7), avstand mellom linjer i rommet (8).
   Tallene er per 25. desember 2026. Kilder: Statens vegvesen (prosjektsiden og rapport 125, eldre plan fra 2012), Skanska, Implenia, NTB, Anlegg&Transport 19. des. 2026, ENR (artikkel 61144), Kartverket (tidevann og stedsnavn), Visit Drammen (Spiralen), Innst. 294 S (2016–2017) og Prop. 1 S (2025–2026) (kostnadsrammene), høringsutgaven av håndbok N500 fra 2015 (tverrsnittet T10,5 og sikten i svinger) og I. Lewén: Use of gyrotheodolite in underground control network (KTH 2006).

   FIGURHJELPERNE ligger på boka (BOKER["matte-r2"].hj). En bok laster bare sine egne filer på siden, så en annen bok må kopiere blokken fra «{» under her til og med linja «const hj = …». Den trenger bare js/figurer.js, js/kjerne.js og js/typer.js.
   Fra Matte R1 (uendret):
   graf(o, ekstra)      F.graf med navn ved siden av kurven, stiplede kurver og ekstra tegning. Hull og sprang: del kurven med fra/til, og bruk punkt med hul: true
   under({x, fs, merk}) flere grafer under hverandre med felles x-akse, sekanter(o) sekanter og tangent i et punkt
   rute({x, y, v, p, kurve})  rutenett med like enheter: vektorer med navn, punkter og parameterkurver med tidspunkter
   fortegn, geo, trek, enhet, intervall, stolper   fortegnslinjer, geometriske figurer, enhetssirkelen (grader inn, teksten velges fritt), tallinje og stolper
   kode(linjer, {ut})   Python med linjenummer og utskrift, cas(l) et CAS-vindu, tabell(r) en tabell inne i et eksempel
   abc, svar            oppgaver med deloppgaver og fasiten til dem. UTEN og MED sier om oppgaven er med eller uten hjelpemidler
   Nytt i R2:
   areal(o, ekstra)     som graf(), med flater under og mellom grafer (flate: [{ f, g, a, b, farge, todelt }]) og summer (sum: { f, a, b, n, type: "v" | "h" | "m" | "t" })
   pigraf(o, ekstra)    som areal(), med brøkdeler av π på x-aksen. fra, til og steg er i enheter av π
   omdrei({r, a, b})    omdreiningslegeme rundt x- eller y-aksen med snitt, hull og én farget skive
   rom({x, y, z, p, v, flate, kule, sirkel, kurve})   koordinatsystem i rommet, alltid sett fra samme sted: punkter med hjelpelinjer, vektorer, plan, kuler, sirkler og kurver
   kryss, pluss, lengde, romP   vektorprodukt, sum og lengde av vektorer i rommet, og projeksjonen rom() bruker
   bak(svg, s)          tegner noe bak alt det andre i en figur */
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
/* ---------- Nytt i R2: areal, omdreiningslegemer, rommet og grafer med pi på aksen ---------- */
const bak = (svg, s) => svg.replace(/^<svg[^>]*>/, m => m + s);   // tegner noe bak alt det andre i figuren
// Som graf(), med flater og summer bak grafen. flate: [{ f, g (mangler = x-aksen), a, b, farge, o, todelt: true (rødt der f < g) }], sum: { f, a, b, n, type: "v" | "h" | "m" | "t" (venstre, høyre, midt, trapes), farge }
const areal = (o, ekstra) => {
  const M = F.grafmaal(o), [c, d] = o.y, Y = v => n1(M.Y(Math.max(c, Math.min(d, v)))), q = (x, y) => n1(M.X(x)) + " " + Y(y); let s = "";
  [].concat(o.flate || []).forEach(({ f, g = () => 0, a, b, farge = "oransje", o: op = .32, todelt }) => {
    const N = 160, x = i => a + (b - a) * i / N, del = []; let i0 = 0; if (todelt) for (let i = 1; i < N; i++) { const h0 = f(x(i)) - g(x(i)), h1 = f(x(i + 1)) - g(x(i + 1)); if (h0 * h1 < 0 || (h0 === 0 && i > i0)) { del.push([i0, i]); i0 = i; } } del.push([i0, N]);
    del.forEach(([p, r]) => { let u = "", v = ""; for (let i = p; i <= r; i++) { u += (i > p ? "L" : "M") + q(x(i), f(x(i))); v = "L" + q(x(i), g(x(i))) + v; } const m = x((p + r) / 2); s += `<path d="${u}${v}z" fill="${FARGE[todelt && f(m) < g(m) ? "rod" : farge]}" fill-opacity="${op}"/>`; });
  });
  [].concat(o.sum || []).forEach(({ f, a, b, n, type = "v", farge = "oransje" }) => { const w = (b - a) / n; for (let i = 0; i < n; i++) { const p = a + i * w, r = p + w, l = type === "t" ? [f(p), f(r)] : Array(2).fill(f(type === "h" ? r : type === "m" ? p + w / 2 : p)); s += `<path d="M${q(p, 0)}L${q(p, l[0])}L${q(r, l[1])}L${q(r, 0)}z" fill="${FARGE[farge]}" fill-opacity=".32" stroke="${FARGE.ink}" stroke-width="${n > 24 ? .6 : 1.1}"/>`; } });
  return bak(graf(o, ekstra), s);
};
// Grafer med brøkdeler av π på x-aksen. fra, til og steg er i enheter av π: pigraf({ fra: 0, til: 2, steg: .5, y: [-1.5, 1.5], stegY: .5, f: [...] }). x-verdiene i f, punkt og linje er i radianer
const piT = v => { const nv = Math.round(v * 12), g = (a, b) => b ? g(b, a % b) : Math.abs(a), k = g(nv, 12), t = nv / k, m = 12 / k; return !nv ? "0" : (t < 0 ? "−" : "") + (Math.abs(t) === 1 ? "" : Math.abs(t)) + "π" + (m > 1 ? "/" + m : ""); };
const pigraf = ({ fra = 0, til = 2, steg = .5, hopp = 1, stegY = 1, ...o }, ekstra) => {
  const l = til - fra, x = [(fra - (fra >= 0 ? .075 * l : .02)) * Math.PI, (til + .03 * l) * Math.PI], O = { h: 240, ...o, x, steg: steg * Math.PI, stegY, tallvis: false, f: (o.f || []).map(g => ({ fra: fra * Math.PI, til: til * Math.PI, ...g })) };
  return areal(O, M => { let s = ""; const y0 = M.Y(Math.min(Math.max(0, o.y[0]), o.y[1])), x0 = M.X(Math.min(Math.max(0, x[0]), x[1])); for (let i = Math.ceil(fra / steg - 1e-9); i * steg <= til + 1e-9; i++) if (i && i % hopp === 0) s += tx(M.X(i * steg * Math.PI), y0 + 17, piT(i * steg), { s: 12.5, v: 600 }); for (let i = Math.ceil(o.y[0] / stegY); i * stegY <= o.y[1] + 1e-9; i++) if (i) s += tx(x0 - 5, M.Y(i * stegY) + 4, tall(n1(i * stegY * 10) / 10), { s: 12, a: "end", v: 600 }); return s + (ekstra ? ekstra(M) : ""); });
};
// Omdreiningslegeme rundt x-aksen (rundt: "y" gir samme figur stående rundt y-aksen). r: radien som funksjon av plassen på aksen, fra a til b. hull: indre radius (ringer).
// skiver: antall snitt som vises, skive: { x, dx } én skive med farge, merk: [[plass, "navn"]] på aksen, k og kr: piksler per enhet langs aksen og radielt
const omdrei = ({ r, a, b, hull, skiver = 6, skive, merk = [], k = 40, kr = k, rundt = "x", farge = "bla", q = .24, for0 = .6, etter = .9, rnavn, ekstra, alt = "Omdreiningslegeme", maks }) => {
  const N = 80, R = Math.max(...Array.from({ length: N + 1 }, (_, i) => r(a + (b - a) * i / N))) * kr, L = (b - a + for0 + etter) * k, m = 22, st = rundt === "y", W = st ? 2 * R + 2 * m + 20 : L + 2 * m, H = st ? L + 2 * m : 2 * R + 2 * m, A0 = a - for0;
  const P = (u, v, s = 0) => st ? [W / 2 + v * kr, H - m - (u - A0) * k - s * kr] : [m + (u - A0) * k + s * kr, H / 2 - v * kr], p = (...z) => P(...z).map(n1).join(" ");
  // Halve ellipser: forsiden (mot leseren) buer mot starten av aksen, baksiden mot slutten
  const bue = (u, v, side) => { let s = ""; for (let i = 0; i <= 30; i++) { const w = Math.PI * i / 30; s += (i ? "L" : "M") + p(u, v * Math.cos(w), side * q * v * Math.sin(w)); } return s; };
  const strek = (d, o = {}) => `<path d="${d}" fill="none" stroke="${FARGE[o.f || "ink"]}" stroke-width="${o.b || 1.6}" ${o.stiplet ? `stroke-dasharray="5 5" opacity=".7"` : ""}/>`, side = (g, z, p0 = a, p1 = b) => { let s = ""; for (let i = 0; i <= N; i++) { const u = p0 + (p1 - p0) * i / N; s += (i ? "L" : "M") + p(u, z * g(u)); } return s; }, baklengs = d => d.slice(1).split("L").reverse().join("L"), topp = (u, v) => bue(u, v, -1) + "L" + baklengs(bue(u, v, 1)) + "z";
  const kropp = (g, p0, p1, f, o) => `<path d="${side(g, 1, p0, p1)}L${bue(p1, g(p1), 1).slice(1)}L${baklengs(side(g, -1, p0, p1))}L${baklengs(bue(p0, g(p0), -1))}z" fill="${FARGE[f]}" fill-opacity="${o}"/>`;
  let s = strek("M" + p(A0, 0) + "L" + p(a, 0)), t = ""; s += kropp(r, a, b, farge, .22);
  if (hull) s += strek(side(hull, 1), { stiplet: true }) + strek(side(hull, -1), { stiplet: true }) + strek(bue(a, hull(a), -1), { stiplet: true }) + strek(bue(a, hull(a), 1), { stiplet: true });
  s += strek("M" + p(a, 0) + "L" + p(b, 0), { stiplet: true });
  for (let i = 1; i < skiver; i++) { const u = a + (b - a) * i / skiver; s += strek(bue(u, r(u), -1), { b: 1 }) + strek(bue(u, r(u), 1), { b: .9, stiplet: true }); }
  s += strek(bue(a, r(a), 1), { stiplet: true }) + strek(bue(a, r(a), -1), { b: 2.2 }) + strek(side(r, 1), { b: 2.6, f: farge }) + strek(side(r, -1), { b: 2.6, f: farge });
  if (skive) { const v = r(skive.x), g = () => v; s += kropp(g, skive.x, skive.x + skive.dx, "oransje", .75) + strek(side(g, 1, skive.x, skive.x + skive.dx)) + strek(side(g, -1, skive.x, skive.x + skive.dx)) + strek(bue(skive.x, v, -1)) + `<path d="${topp(skive.x + skive.dx, v)}" fill="${FARGE.gul}" fill-opacity=".85" stroke="${FARGE.ink}" stroke-width="1.6"/>`; if (skive.navn) { const z = P(skive.x + skive.dx, v / 2); s += F.linje(...P(skive.x + skive.dx, 0), ...P(skive.x + skive.dx, v), { b: 2, f: "rod", pil: true }); t += tx(z[0] + 7, z[1] + 5, skive.navn, { s: 15, f: "rod", a: "start" }); } }
  s += `<path d="${topp(b, r(b))}" fill="${FARGE[farge]}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="2"/>`; if (hull) s += `<path d="${topp(b, hull(b))}" fill="var(--kort)" stroke="${FARGE.ink}" stroke-width="1.8"/>`;
  s += F.linje(...P(b, 0), ...P(b + etter, 0), { b: 2, pil: true }); const e = P(b + etter, 0); t += st ? tx(e[0] + 12, e[1] + 12, "y", { s: 15 }) : tx(e[0] - 5, e[1] - 9, "x", { s: 15 });
  if (rnavn) { const z = P(b, r(b) / 2, 0); s += F.linje(...P(b, 0), ...P(b, r(b)), { b: 2, f: "rod", pil: true }); t += tx(z[0] + 7, z[1] + 5, rnavn, { s: 15, f: "rod", a: "start" }); }
  merk.forEach(([u, n]) => { const z = P(u, 0); s += `<circle cx="${n1(z[0])}" cy="${n1(z[1])}" r="3" fill="${FARGE.ink}"/>`; t += st ? tx(z[0] - 8, z[1] + 5, n, { s: 14.5, a: "end" }) : tx(z[0], z[1] + 18, n, { s: 14.5 }); });
  return F.svg(W, H, s + t + (ekstra ? ekstra(P) : ""), { alt, maks: maks || W * 1.15 });
};
// Rommet, alltid sett fra samme sted (rettvinklet projeksjon, 36° til høyre for x-aksen og 22° ovenfra): x mot leseren, y mot høyre, z opp. Kuler blir sirkler, og parallelle linjer forblir parallelle.
// rom({ x: [0, 5], y: [0, 6], z: [0, 4], k: 34, steg: 1,  p: { A: [1, 2, 3, { hj: true (hjelpelinjer ned til xy-planet), dx, dy, navn, f }] }, v: [[fra, til, "navn", { f, b, stiplet, pil: false, midt, dx, dy, tekst: true }]],
//   flate: [[[P, Q, R, S], farge, gjennomsiktighet]], kule: [[S, r, farge, { ekvator: true }]], sirkel: [{ s, r, n (normal), farge, kule: S (stiplet på baksiden) }], kurve: [{ r: t => [x, y, z], fra, til, farge, stiplet }], ekstra(P, k) })
const ROM = { h: rad(36), e: rad(22) }, romP = ([x, y, z]) => [-Math.sin(ROM.h) * x + Math.cos(ROM.h) * y, Math.sin(ROM.e) * (Math.cos(ROM.h) * x + Math.sin(ROM.h) * y) - Math.cos(ROM.e) * z], romD = ([x, y, z]) => Math.cos(ROM.e) * (Math.cos(ROM.h) * x + Math.sin(ROM.h) * y) + Math.sin(ROM.e) * z;
const kryss = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], pluss = (a, b, k = 1) => a.map((x, i) => x + k * b[i]), lengde = a => Math.hypot(...a);
const rom = ({ x = [0, 5], y = [0, 5], z = [0, 5], k = 34, steg = 1, p = {}, v = [], flate = [], kule = [], sirkel = [], kurve = [], akser = true, tallvis = true, navn = ["x", "y", "z"], ekstra, kant = 20, alt = "Figur i rommet", maks }) => {
  const alle = [], mrk = q => { alle.push(romP(q)); return q; }, E = [[1, 0, 0], [0, 1, 0], [0, 0, 1]], gr = [x, y, z], sk = (q, f) => q.map(c => c * f);
  if (akser) E.forEach((e, i) => { mrk(sk(e, gr[i][0])); mrk(sk(e, gr[i][1] + .55 * steg)); }); Object.values(p).forEach(q => mrk(q.slice(0, 3))); v.forEach(q => { mrk(q[0]); mrk(q[1]); }); flate.forEach(q => q[0].forEach(mrk)); kule.forEach(([s, r]) => { const c = romP(s); alle.push([c[0] - r, c[1] - r], [c[0] + r, c[1] + r]); }); kurve.forEach(q => { for (let i = 0; i <= 40; i++) mrk(q.r(q.fra + (q.til - q.fra) * i / 40)); });
  const xs = alle.map(q => q[0]), ys = alle.map(q => q[1]), x0 = Math.min(...xs), y0 = Math.min(...ys), W = (Math.max(...xs) - x0) * k + 2 * kant, H = (Math.max(...ys) - y0) * k + 2 * kant, P = q => { const c = romP(q); return [kant + (c[0] - x0) * k, kant + (c[1] - y0) * k]; }, pt = q => P(q).map(n1).join(" "), L = (a, b, o) => F.linje(...P(a), ...P(b), o);
  let s = "", t = "", f0 = "";
  if (akser) E.forEach((e, i) => { const [a, b] = gr[i]; if (a < 0) s += L(sk(e, a), [0, 0, 0], { b: 1.6, f: "graa", stiplet: true }); s += L([0, 0, 0], sk(e, b + .55 * steg), { b: 2, pil: true }); const [tx1, ty1] = P(sk(e, b + .55 * steg)); t += tx(tx1 + [-10, 4, 12][i], ty1 + [6, 18, 8][i], navn[i], { s: 16 });
    for (let j = Math.ceil(a / steg); j * steg <= b + 1e-9; j++) if (j) { const [cx, cy] = P(sk(e, j * steg)); s += `<circle cx="${n1(cx)}" cy="${n1(cy)}" r="2.2" fill="${FARGE.ink}"/>`; if (tallvis && j > 0) t += tx(cx + [-7, 1, -7][i], cy + [-3, 16, 4][i], tall(j * steg), { s: 11.5, v: 600, a: ["end", "middle", "end"][i] }); } });
  flate.forEach(([h, f = "bla", o = .2, m = {}]) => { f0 += `<path d="M${h.map(pt).join("L")}z" fill="${FARGE[f]}" fill-opacity="${o}" stroke="${FARGE[f]}" stroke-width="${m.b ?? 1.8}" stroke-linejoin="round"/>`; });
  const baner = (pkt, foran, f, b, stiplet) => { let ut = "", d = "", sist = null; const slipp = () => { if (d) ut += `<path d="${d}" fill="none" stroke="${FARGE[f]}" stroke-width="${sist ? b : b * .75}" stroke-linecap="round" ${sist && !stiplet ? "" : `stroke-dasharray="5 5"`} ${sist ? "" : `opacity=".75"`}/>`; }; pkt.forEach((q, i) => { const g = foran(q); if (g !== sist) { slipp(); d = i ? "M" + pt(pkt[i - 1]) + "L" + pt(q) : "M" + pt(q); sist = g; } else d += "L" + pt(q); }); slipp(); return ut; };
  const rund = (S, r, n) => { const h = Math.abs(n[2]) > .9 * lengde(n) ? [1, 0, 0] : [0, 0, 1], u = kryss(n, h), U = sk(u, 1 / lengde(u)), w = kryss(n, U), V = sk(w, 1 / lengde(w)); return Array.from({ length: 97 }, (_, i) => pluss(pluss(S, U, r * Math.cos(i * Math.PI / 48)), V, r * Math.sin(i * Math.PI / 48))); };
  kule.forEach(([S, r, f = "bla", m = {}]) => { const c = P(S); f0 += `<circle cx="${n1(c[0])}" cy="${n1(c[1])}" r="${n1(r * k)}" fill="${FARGE[f]}" fill-opacity=".2" stroke="${FARGE[f]}" stroke-width="2.4"/>`; if (m.ekvator !== false) s += baner(rund(S, r, [0, 0, 1]), q => romD(q) >= romD(S), f, 1.5); });
  sirkel.forEach(q => { const pk = rund(q.s, q.r, q.n || [0, 0, 1]); if (q.fyll) f0 += `<path d="M${pk.map(pt).join("L")}z" fill="${FARGE[q.farge || "oransje"]}" fill-opacity=".3"/>`; s += baner(pk, c => !q.kule || romD(c) >= romD(q.kule) - 1e-9, q.farge || "oransje", q.b || 2.4, q.stiplet); });
  kurve.forEach(q => { s += baner(Array.from({ length: 241 }, (_, i) => q.r(q.fra + (q.til - q.fra) * i / 240)), q.foran || (() => true), q.farge || "bla", q.b || 3, q.stiplet); });
  Object.values(p).forEach(q => { if ((q[3] || {}).hj) { const [a, b, c] = q, g = { b: 1.4, f: "graa", stiplet: true }; if (c) s += L([a, b, 0], [a, b, c], g); if (a && b) s += L([a, 0, 0], [a, b, 0], g) + L([0, b, 0], [a, b, 0], g); } });
  v.forEach(([a, c, n, o = {}]) => { const f = o.f || "bla", [x1, y1] = P(a), [x2, y2] = P(c), l = Math.hypot(x2 - x1, y2 - y1) || 1, w = o.ved || 1, nx = (y2 - y1) / l * w, ny = -(x2 - x1) / l * w, m = o.midt ?? .5; s += F.linje(x1, y1, x2, y2, { f, b: o.b || 3, stiplet: o.stiplet, pil: o.pil !== false }); if (n) { const av = Math.abs(nx) * (n.length * 4 + 3) + Math.abs(ny) * 8 + 7; t += (o.tekst ? tx : vnavn)(x1 + (x2 - x1) * m + nx * av + (o.dx || 0), y1 + (y2 - y1) * m + ny * av + 6 + (ny > 0 ? 4 : 0) + (o.dy || 0), n, o.tekst ? { s: 15, f } : f); } });
  Object.entries(p).forEach(([n, q]) => { const m = q[3] || {}, c = P(q); s += `<circle cx="${n1(c[0])}" cy="${n1(c[1])}" r="4.4" fill="${FARGE[m.f || "ink"]}"/>`; const dx = m.dx ?? 9, dy = m.dy ?? -7, nv = m.navn ?? n; if (nv && nv[0] !== "_") t += tx(c[0] + dx, c[1] + dy, nv, { s: 15.5, a: dx > 3 ? "start" : dx < -3 ? "end" : "middle", f: m.f || "ink" }); });
  return F.svg(W, H, f0 + s + t + (ekstra ? ekstra(P, k) : ""), { alt, maks: maks || Math.min(470, W * 1.2) });
};
// Motoren deler ikke formler med \left … \right. Da settes det inn et mellomrom foran = og ≈ på ytterste nivå, så linja kan brytes i fasiten og på mobil. Utstilte formler ($$) røres ikke.
const delEn = t => {
  let d = 0, naa = ""; const ut = [];
  for (const x of t.match(/\\[A-Za-z]+|\\.|[^\\]/g)) {
    if (d === 0 && naa.trim().length > 7 && (x === "=" || x === "\\approx" || x === "\\leq")) { ut.push(naa.trim()); naa = ""; }
    const etterLeft = /\\left$/.test(naa), etterRight = /\\right$/.test(naa);
    if (x === "\\left" || x === "{" || (x === "(" && !etterLeft)) d++;
    else if (x === "\\right" || x === "}" || (x === ")" && !etterRight)) d--;
    naa += x;
  }
  ut.push(naa.trim());
  return ut.map(x => "$" + x + "$").join(" ");
};
const delLinje = s => String(s).split("$$").map((del, i) => i % 2 ? del : del.replace(/\$([^$]+)\$/g, (m, t) => /\\left/.test(t) && t.length > 25 ? delEn(t) : m)).join("$$");
const Dd = (...a) => delLinje(D(...a));
const hj = { vnavn, rute, under, sekanter, tabell, D: Dd, delLinje, rad, S, C, n1, tx, inni, bak, graf, areal, pigraf, piT, omdrei, rom, romP, kryss, pluss, lengde, geo, trek, enhet, fortegn, intervall, kode, cas, stolper, abc, svar, UTEN, MED };
bok("matte-r2", { navn: "Matte R2", under: "Realfagsmatematikk for VG3", fag: ["matte"], trinn: 13, kurs: "R2", sett: ["matte-R2"], hj,
  om: D`Hva blir summen av uendelig mange små tall? Hvor stort er et volum med krumme sider? Hvor nær kommer to linjer hverandre når de aldri møtes? Spørsmålene ligner lite på hverandre, men svarene bygger på den samme ideen: Del opp, legg sammen, og la bitene bli så små du vil.

  Boka følger byggingen av Rogfast, som skal bli verdens lengste undersjøiske veitunnel. Den drives fra flere kanter samtidig, og lagene skal møtes nesten 400 meter under havet. Tallene er ekte. Underveis får du verktøyet som trengs for å forstå hvorfor de tør å stole på at de treffer.

  Når du er ferdig, kan du regne med rekker, bevise med induksjon, integrere for hånd og med program, bruke trigonometriske funksjoner som modeller og regne med linjer, plan og kuler i rommet. Hver del har gjennomregnede eksempler, oppgaver på fem nivåer og full fasit. Siste kapittel har et helt øvingssett til eksamen.`,
  ord: {
    amplitude: "Det største utslaget fra likevektslinja i en svingning.",
    akselerasjonsvektor: "Den deriverte av fartsvektoren. Den forteller hvordan farten endrer seg, i både størrelse og retning.",
    antiderivert: D`En funksjon $F$ som oppfyller $F'(x)=f(x)$, er en antiderivert til $f$. Alle de antideriverte til $f$ på et intervall er $F(x)+C$.`,
    "aritmetisk følge": D`En følge der differansen $d$ mellom et ledd og det forrige alltid er den samme.`,
    "bestemt integral": D`$\int_a^b f(x)\,dx$, grenseverdien av summer av smale rektangler. Et tall, ikke en funksjon.`,
    buelengde: "Lengden av en kurve, målt langs kurven.",
    bæreevne: "Verdien en logistisk modell nærmer seg når tida går.",
    delbrøkoppspalting: "Å skrive én brøk som en sum av enklere brøker, som regel for å kunne integrere den.",
    "delvis integrasjon": D`$\int u\,v'\,dx=u\,v-\int u'\,v\,dx$. Produktregelen lest baklengs.`,
    "differanse": D`I en aritmetisk følge er differansen $d=a_{n+1}-a_n$.`,
    divergere: "En rekke divergerer når delsummene ikke nærmer seg noe tall.",
    enhetsformelen: D`$\sin^2(v)+\cos^2(v)=1$ for alle $v$.`,
    faseforskyvning: D`Tallet $-\frac{\varphi}{k}$ i $A\sin(kx+\varphi)+d$. Det forteller hvor langt grafen er flyttet langs den vannrette aksen.`,
    "fundamentalteoremet": D`Setningen som knytter integrasjon og derivasjon sammen: Når $f$ er kontinuerlig, er $\int_a^b f(x)\,dx=F(b)-F(a)$, der $F'=f$.`,
    "geometrisk følge": D`En følge der hvert ledd er det forrige ganget med samme tall, kvotienten $k$.`,
    gyldighetsområde: "Verdiene av den uavhengige variabelen der vi har grunn til å stole på en modell.",
    halveringsmetoden: "En metode som finner et nullpunkt ved å halvere et intervall om og om igjen.",
    "harmonisk svingning": D`En svingning som kan skrives $A\sin(kx+\varphi)+d$.`,
    induksjonsbevis: D`Et bevis i to deler: Påstanden stemmer for det første tallet, og hvis den stemmer for ett tall, stemmer den for det neste.`,
    induksjonsgrunnlag: "Den delen av et induksjonsbevis der påstanden kontrolleres for den første verdien.",
    induksjonstrinn: D`Den delen av et induksjonsbevis der vi viser at påstanden for $n=k$ medfører påstanden for $n=k+1$.`,
    integrasjonskonstant: D`Konstanten $C$ i $\int f(x)\,dx=F(x)+C$.`,
    konvergensområde: D`De verdiene av $x$ som gjør at en rekke konvergerer.`,
    konvergere: "En rekke konvergerer når delsummene nærmer seg ett bestemt tall. Tallet er summen av rekka.",
    kule: "Et legeme der alle punktene på overflaten har samme avstand til sentrum. Overflaten kalles en kuleflate.",
    kvotient: D`I en geometrisk følge er kvotienten $k=\frac{a_{n+1}}{a_n}$.`,
    likevektslinje: "Den vannrette linja midt mellom topp- og bunnpunktene til en svingning.",
    "motsigelsesbevis": "Et bevis der vi antar det motsatte av det vi vil vise, og kommer fram til noe umulig.",
    "Newtons metode": D`Finner nullpunkter ved å følge tangenten ned til $x$-aksen om og om igjen: $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$.`,
    normalvektor: "En vektor som står vinkelrett på et plan.",
    omdreiningslegeme: "Legemet vi får når et flatestykke dreies én gang rundt en akse.",
    parameterframstilling: "En beskrivelse av en linje eller en kurve der hver koordinat er en funksjon av en parameter, ofte tida.",
    periode: "Den korteste avstanden langs den vannrette aksen før en svingning gjentar seg.",
    radian: "Vinkelmål der vinkelen er buelengden delt på radien. En hel omdreining er 2π radianer.",
    regresjon: "Å la et digitalt verktøy finne den modellen av en bestemt type som passer best med målingene.",
    rekke: "Summen av leddene i en følge.",
    rekursjon: "Å regne ut hvert ledd fra det eller de forrige.",
    residual: "Forskjellen mellom en målt verdi og verdien modellen gir.",
    romdiagonal: "Linjestykket mellom to motstående hjørner i et prisme, tvers gjennom legemet.",
    skruelinje: "En kurve som går rundt en akse med fast avstand mens den stiger jevnt.",
    substitusjon: D`En integrasjonsmetode der en del av integranden får et nytt navn $u$. Kjerneregelen lest baklengs.`,
    summetegn: D`Tegnet $\sum$, en stor gresk sigma. $\sum_{i=1}^{4}i^2$ betyr $1+4+9+16$.`,
    tangentplan: "Planet som berører ei kule i ett punkt. Det står vinkelrett på radien til punktet.",
    teleskoprekke: "En rekke der nesten alle leddene opphever hverandre når den skrives på en lur måte.",
    tetraeder: "En pyramide med trekantet grunnflate. Alle de fire flatene er trekanter.",
    trapesmetoden: "Å regne ut et integral omtrentlig ved å legge sammen arealene av smale trapeser.",
    tverrsnitt: "Flaten vi ser når vi skjærer tvers gjennom et legeme.",
    vektorprodukt: D`$\vec{a}\times\vec{b}$, en vektor som står vinkelrett på både $\vec{a}$ og $\vec{b}$. Lengden er arealet av parallellogrammet de spenner ut.`,
    "vindskeive linjer": "To linjer i rommet som verken er parallelle eller møtes."
  } }, () => [
/* ================================================================ 1 */
{ navn: "Følger og rekker", laer: [
    "Finne formler for leddene i aritmetiske og geometriske følger",
    "Bevise og bruke sumformlene for aritmetiske og geometriske rekker",
    "Lese og skrive summer med summetegn, og regne ut noen summer som ikke er av de to typene",
    "Avgjøre når en uendelig geometrisk rekke har en sum, og finne konvergensområdet",
    "Bruke rekursjon og programmer på følger, lån og andre størrelser som endrer seg i steg"],
  inn: [
    D`Mellom Randaberg nord for Stavanger og øya Vestre Bokn ligger det to brede fjorder. I dag tar man ferge. I 2033 skal man etter planen kjøre bil gjennom Rogfast, en tunnel på 26,7 kilometer som på det dypeste ligger omtrent 390 meter under havet. Da blir den verdens lengste og dypeste undersjøiske veitunnel. Hver kjøreretning får sitt eget løp.

    Ingen graver 26,7 kilometer fra én ende. Rogfast drives fra Randaberg i sør, fra Bokn i nord og fra Kvitsøy i midten, og fra Kvitsøy går det i begge retninger. Et sted under fjorden skal lagene møtes. Etter planen skjer det i 2028 på strekningen mellom Bokn og Kvitsøy og i 2029 mellom Kvitsøy og Randaberg.

    Tenk over hva det betyr. To lag har sprengt seg gjennom fjell i årevis. De ser ikke hverandre, og GPS virker ikke der nede. Likevel regner de med at den siste salven åpner et hull rett inn til de andre. Bommer de med noen meter, må tunnelen ha en sving som ingen har tegnet. **Hvordan vet de at de kommer til å møtes?**`,
    { f: graf({ x: [0, 27], y: [-450, 100], steg: 5, stegY: 100, h: 250, b: 400, xnavn: "km", ynavn: "moh.", f: [{ f: x => { const P = [[0, 15], [6.8, -335], [14.2, -261], [16.4, -360], [18.8, -392], [21.8, -242], [25.5, 17]]; for (let i = 1; i < P.length; i++) if (x <= P[i][0]) return P[i - 1][1] + (P[i][1] - P[i - 1][1]) * (x - P[i - 1][0]) / (P[i][0] - P[i - 1][0]); return NaN; }, fra: 0, til: 25.5, farge: "bla" }] }, M => F.linje(M.X(1.2), M.Y(0), M.X(24.6), M.Y(0), { b: 5, f: "turkis" }) + tx(M.X(.4), M.Y(60), "Randaberg", { s: 14.5, a: "start" }) + tx(M.X(14.2), M.Y(28), "Kvitsøy", { s: 14.5 }) + tx(M.X(25.4), M.Y(60), "Bokn", { s: 14.5 }) + tx(M.X(13), M.Y(-110), "havet", { s: 14, f: "turkis", v: 600 })), t: "Tunnelen sett fra siden, forenklet etter en eldre plan i Statens vegvesens rapport 125 (2012). Planen er endret noe siden. Høydene er overdrevet omtrent tjue ganger: Den bratteste bakken i figuren er i virkeligheten slakere enn mange villaveier." },
    D`Det spørsmålet følger oss gjennom hele boka, og svaret kommer på de siste sidene. Det bygger på mer av R2 enn man skulle tro: summer med mange små ledd, integraler, vinkler målt i radianer og linjer i rommet. Hvert kapittel legger ut en brikke.

    Alt som står om Rogfast, er ekte, og tallene gjelder ved utgangen av 2026. De kommer fra Statens vegvesen, entreprenørene, Kartverket og fagpressen. Når vi forenkler, står det i teksten. Personene, bedriftene og målingene i de andre oppgavene er oppdiktet når det ikke står noen kilde.

    ### Med og uten hjelpemidler
    Dekk til løsningen i eksemplene, og prøv selv først. Merket *Uten hjelpemidler* betyr penn og papir. *Med hjelpemidler* betyr en enkel kalkulator eller datamaskin. Hvert kapittel slutter med «Test deg selv», der du må finne ut selv hvilken metode som passer.`
  ],
  del: [
/* ---------------------------------------------------------------- 1A */
  { navn: "Rekker med fast steg", ferd: ["m13-aritmetiske"], antall: [2, 1, 2, 1, 1], inn: [
      D`Onsdag 16. desember 2026 satte laget som driver nordover fra Kvitsøy, ny rekord: De sto 342,35 meter under havet, dypere enn noen veitunnel før. Tunnelen går nedover med 5 % fall, og de driver 50–60 meter i uka. Med 55 meter i uka kommer de $0,05\cdot 55=2,75$ meter dypere hver uke. Dybdene uke for uke blir

      $$342,35\quad 345,10\quad 347,85\quad 350,60\quad\ldots$$

      Tall i en bestemt rekkefølge kaller vi en **følge**, og hvert tall er et **ledd**. Vi skriver $a_1$ for det første leddet, $a_2$ for det andre og $a_n$ for ledd nummer $n$. Legger vi sammen leddene, $a_1+a_2+a_3+\ldots$, får vi en **rekke**. Summen av de $n$ første leddene heter $S_n$.

      I følgen over er forskjellen mellom ett ledd og det forrige alltid 2,75. En slik følge er **aritmetisk**, og det faste steget kaller vi **differansen** $d$.`,
      { regel: D`I en aritmetisk følge er $a_{n+1}-a_n=d$ for alle $n$. Da er

        $$a_n=a_1+(n-1)\cdot d$$`, navn: "Aritmetisk følge" },
      D`Hvorfor $n-1$ og ikke $n$? Fordi det første leddet ikke har noe steg bak seg. Fra $a_1$ til $a_{10}$ er det ni steg.`,
      { eks: D`Laget holder samme fart og samme fall. Hvor mange uker går det før de er mer enn 370 meter under havet?`, navn: "Når passerer vi en grense?", los: [
        D`La $a_1=342,35$ være dybden 16. desember. Da er $a_n=342,35+(n-1)\cdot 2,75$.`,
        D`Vi krever $342,35+(n-1)\cdot 2,75>370$. Det gir $(n-1)\cdot 2,75>27,65$, altså $n-1>10,05\ldots$`,
        D`Det må gå 11 hele uker. Kontroll: Etter 10 uker er dybden $342,35+27,5=369,85$ meter, og etter 11 uker $372,60$ meter.`,
        "Svaret forutsetter at farten holder seg. Møter de vann i fjellet, stopper alt mens hullene tettes."] },
      { eks: D`I en aritmetisk følge er $a_4=17$ og $a_{11}=45$. Finn $a_1$ og $d$.`, navn: "To ledd bestemmer følgen", los: [
        D`Fra ledd 4 til ledd 11 er det sju steg: $7d=45-17=28$, så $d=4$.`,
        D`Fra ledd 1 til ledd 4 er det tre steg: $a_1=17-3\cdot 4=5$.`,
        D`Følgen er $a_n=5+(n-1)\cdot 4=4n+1$. Kontroll: $a_{11}=44+1=45$.`] },
      D`### Summen
      Hva er summen av rekka $3+7+11+\ldots+39$ med ti ledd? Vi kan legge sammen ledd for ledd, men det finnes en snarvei. Skriv rekka to ganger, den andre gangen baklengs:`,
      { f: F.svg(400, 216, (() => { let s = ""; for (let i = 0; i < 10; i++) { const a = 3 + 4 * i, x = 34 + i * 34, k = 4; s += `<rect x="${x}" y="${188 - a * k}" width="30" height="${a * k}" fill="${FARGE.bla}" fill-opacity=".5" stroke="${FARGE.ink}" stroke-width="1.2"/><rect x="${x}" y="${188 - 42 * k}" width="30" height="${(42 - a) * k}" fill="${FARGE.oransje}" fill-opacity=".5" stroke="${FARGE.ink}" stroke-width="1.2"/>` + tx(x + 15, 188 - 5, String(a), { s: 14 }) + tx(x + 15, 188 - 42 * k + 16, String(42 - a), { s: 14 }); } return s + F.linje(26, 188, 382, 188, { b: 2 }) + tx(204, 208, "ti søyler, alle med høyde 3 + 39 = 42", { s: 15 }); })(), { alt: "Rekka 3 + 7 + … + 39 to ganger, den andre baklengs, gir ti like høye søyler", maks: 480 }), t: "De blå søylene er rekka, de oransje er den samme rekka baklengs. Halve rektangelet er summen." },
      D`Hver søyle får høyden $3+39=42$, for når det ene leddet øker med 4, minker det andre med 4. Det er ti søyler, så de to rekkene er til sammen $10\cdot 42=420$. Rekka er halvparten, 210. Det samme gjelder alltid:`,
      { regel: D`Summen av de $n$ første leddene i en aritmetisk rekke er

        $$S_n=n\cdot\frac{a_1+a_n}{2}$$

        Med ord: antall ledd ganger gjennomsnittet av det første og det siste leddet.`, navn: "Summen av en aritmetisk rekke" },
      { eks: D`Vis at formelen gjelder for alle aritmetiske rekker.`, navn: "Bevis", los: [
        D`Vi skriver summen forlengs og baklengs: $S_n=a_1+(a_1+d)+(a_1+2d)+\ldots+a_n$ og $S_n=a_n+(a_n-d)+(a_n-2d)+\ldots+a_1$.`,
        D`Vi legger sammen ledd for ledd. Ledd nummer $i$ er $a_1+(i-1)d$ i den første og $a_n-(i-1)d$ i den andre. Summen av dem er $a_1+a_n$, uansett $i$.`,
        D`Det er $n$ slike par, så $2S_n=n\cdot(a_1+a_n)$. Vi deler på 2, og formelen er bevist.`] },
      { eks: D`Hvor mange ledd må vi ta med for at $3+7+11+\ldots$ skal bli nøyaktig 820?`, navn: "Når antallet er ukjent", los: [
        D`Her er $a_1=3$ og $d=4$, så $a_n=3+(n-1)\cdot 4=4n-1$.`,
        D`$S_n=n\cdot\frac{3+4n-1}{2}=n\cdot(2n+1)=2n^2+n$`,
        D`Vi løser $2n^2+n-820=0$: $n=\frac{-1\pm\sqrt{1+6560}}{4}=\frac{-1\pm 81}{4}$, det vil si $n=20$ eller $n=-20,5$.`,
        D`Et antall ledd er et positivt helt tall, så svaret er 20 ledd.`] },
      D`### Hvorfor ikke bare begynne i én ende?
      Etter hver sprengning må steinen kjøres ut. Vi regner på en forenklet tunnel: 5000 meter lang, med salver på 5 meter, altså 1000 salver, og ett lass per salve. (Et ekte lass er mye mindre enn en salve, men det endrer bare tallene med en fast faktor.) Turen fram og tilbake blir 10 meter etter første salve, 20 etter andre og 10 000 etter den siste:

      $$S_{1000}=1000\cdot\frac{10+10\,000}{2}=5\,005\,000\text{ meter}\approx 5005\text{ km}$$

      Drives tunnelen fra begge ender, kjører hvert lag bare til midten. Da blir det $2\cdot 500\cdot\frac{10+5000}{2}=2\,505\,000$ meter, altså halvparten. Og det tar halve tida. Slik vil det alltid være: Når $n$ blir dobbelt så stor, blir både antall ledd og gjennomsnittet omtrent doblet, og summen firedoblet. Derfor graver man lange tunneler fra flere kanter, og derfor må lagene klare å møtes.`,
      { feil: D`Leddene er 5, 8, 11, …, så $a_{20}=5+20\cdot 3=65$.`, rett: D`Fra ledd 1 til ledd 20 er det bare 19 steg: $a_{20}=5+19\cdot 3=62$. Prøv formelen på $n=1$. Da skal den gi 5.` },
      { tenk: D`Kan summen $S_n$ av en aritmetisk rekke bli mindre når vi tar med flere ledd?`, svar: D`Ja, hvis leddene blir negative. I $10+6+2-2-6-\ldots$ er $S_3=18$ den største summen. Etter det trekker hvert nytt ledd fra.` }
    ], oppg: [
      { grad: 1, sp: abc(UTEN + D`Er følgen aritmetisk? Finn i så fall $d$.`, D`$4, 9, 14, 19, \ldots$`, D`$1, 4, 9, 16, \ldots$`, D`$7, 3, -1, -5, \ldots$`), svar: svar(D`Ja, $d=5$.`, "Nei, forskjellene er 3, 5 og 7.", D`Ja, $d=-4$.`) },
      { grad: 2, sp: abc(UTEN + D`I en aritmetisk følge er $a_3=11$ og $a_8=36$.`, D`Finn $d$ og $a_1$.`, D`Finn $S_{10}$.`), svar: svar(D`$5d=25$ gir $d=5$, og $a_1=11-10=1$.`, D`$a_{10}=46$, så $S_{10}=10\cdot\frac{1+46}{2}=235$.`) },
      { grad: 2, sp: D`Et amfi har 18 seter på første rad og to seter mer for hver rad bakover. Hvor mange rader trengs for å få plass til minst 600?`, svar: D`$a_n=2n+16$ og $S_n=n\cdot\frac{18+2n+16}{2}=n^2+17n$. $n^2+17n\geq 600$ gir $n\geq 17,4$. Det trengs 18 rader, som gir 630 seter.` },
      { grad: 3, sp: abc(UTEN + D`Finn summen av`, "alle de hele tallene fra 1 til 200", "alle tallene mellom 100 og 300 som er delelige med 7"), svar: svar(D`$200\cdot\frac{201}{2}=20\,100$`, D`Leddene er $105, 112, \ldots, 294$. $294=105+(n-1)\cdot 7$ gir $n=28$. Summen er $28\cdot\frac{105+294}{2}=5586$.`) },
      { grad: 4, sp: D`Summen av de $n$ første leddene i en rekke er $S_n=3n^2+2n$. Vis at rekka er aritmetisk, og finn $a_1$ og $d$.`, svar: D`$a_1=S_1=5$. For $n\geq 2$ er $a_n=S_n-S_{n-1}=3n^2+2n-3(n-1)^2-2(n-1)=6n-1$. Formelen stemmer også for $n=1$. $a_{n+1}-a_n=6$ for alle $n$, så rekka er aritmetisk med $a_1=5$ og $d=6$.` },
      { grad: 5, sp: abc(D`Vi ser på den forenklede tunnelen på 5000 meter med ett lass per salve på 5 meter, men lar den bli drevet fra fire steder samtidig: fra hver ende og i begge retninger fra en øy i midten.`, D`Hvor langt kjøres det til sammen, når kjøringen ut av øya ikke regnes med?`, D`Forklar hvorfor arbeidet med å få steinen ut vokser omtrent med kvadratet av lengden hvert lag driver.`, D`Nevn to grunner til at man likevel ikke starter fra tjue steder.`), svar: svar(D`Hvert lag har 250 salver: $250\cdot\frac{10+2500}{2}=313\,750$ meter. Fire lag gir $1\,255\,000$ meter, altså $1255$ km.`, D`Med $n$ salver er strekningen $n\cdot\frac{10+10n}{2}=5n^2+5n$. For store $n$ er $5n^2$ mye større enn $5n$, så strekningen følger $n^2$.`, "Hvert startsted trenger en egen vei ned, med maskiner, strøm, luft og pumper, og under en fjord finnes det nesten ingen steder å starte fra. Dessuten blir det flere møter der noe kan bomme.") }
    ] },
/* ---------------------------------------------------------------- 1B */
  { navn: "Rekker med fast faktor", ferd: ["m13-geometriske"], antall: [2, 1, 2, 1, 1], inn: [
      D`Noen størrelser endrer seg ikke med et fast *tillegg*, men med en fast *prosent*. En konto med 4 % rente vokser med faktoren 1,04 hvert år. En bil som faller 15 % i verdi i året, får 0,85 av forrige års verdi. Da ganger vi med det samme tallet hver gang.`,
      { regel: D`En følge er **geometrisk** når $\frac{a_{n+1}}{a_n}=k$ for alle $n$. Tallet $k$ heter **kvotienten**, og

        $$a_n=a_1\cdot k^{n-1}$$`, navn: "Geometrisk følge" },
      D`Kvotienten kan være negativ. Da skifter leddene fortegn annenhver gang, som i $2, -6, 18, -54, \ldots$ der $k=-3$. Den kan ikke være null, for da kunne vi ikke delt på leddene.`,
      { eks: D`I en geometrisk følge er $a_2=12$ og $a_5=\frac{3}{2}$. Finn $a_1$ og $k$.`, navn: "To ledd bestemmer følgen", los: [
        D`Fra ledd 2 til ledd 5 ganger vi med $k$ tre ganger: $12\cdot k^3=\frac{3}{2}$, så $k^3=\frac{1}{8}$.`,
        D`Den eneste reelle løsningen er $k=\frac{1}{2}$.`,
        D`$a_1=\frac{a_2}{k}=\frac{12}{1/2}=24$. Følgen er $24, 12, 6, 3, \frac{3}{2}, \ldots$`,
        D`Pass på når det er et *partall* antall steg mellom leddene. Da får vi for eksempel $k^2=9$, og både $k=3$ og $k=-3$ er mulige.`] },
      D`### Summen
      Trikset med å legge rekka baklengs hjelper ikke her, for parene blir ikke like. Vi trenger en annen idé. Når vi ganger en geometrisk rekke med $k$, blir hvert ledd til det neste. Rekka flytter seg ett hakk:`,
      { eks: D`Vis at $S_n=a_1\cdot\frac{1-k^n}{1-k}$ når $k\neq 1$.`, navn: "Bevis", los: [
        D`Vi skriver opp rekka, og rekka ganget med $k$: $S_n=a_1+a_1k+a_1k^2+\ldots+a_1k^{n-1}$ og $k\cdot S_n=a_1k+a_1k^2+\ldots+a_1k^{n-1}+a_1k^n$.`,
        D`Alle leddene fra $a_1k$ til $a_1k^{n-1}$ står i begge. Vi trekker fra, og de forsvinner: $S_n-k\cdot S_n=a_1-a_1k^n$.`,
        D`Vi faktoriserer: $S_n\cdot(1-k)=a_1\cdot(1-k^n)$.`,
        D`Når $k\neq 1$, kan vi dele på $1-k$, og formelen står der.`] },
      { regel: D`For en geometrisk rekke med $k\neq 1$ er

        $$S_n=a_1\cdot\frac{1-k^n}{1-k}=a_1\cdot\frac{k^n-1}{k-1}$$

        Er $k=1$, er alle leddene like, og $S_n=n\cdot a_1$.`, navn: "Summen av en geometrisk rekke" },
      D`De to brøkene er like. Den andre har bare motsatt fortegn oppe og nede, og den er behagelig når $k>1$. Legg merke til at eksponenten i summen er $n$, mens den i $a_n$ er $n-1$.`,
      { f: areal({ x: [0, 9], y: [0, 140], steg: 1, stegY: 20, h: 230, b: 410, xnavn: "ledd nr.", ynavn: "" }, M => { let s = ""; for (let i = 1; i <= 7; i++) { const a = 2 ** (i - 1), S = 2 ** i - 1; s += `<rect x="${n1(M.X(i - .38))}" y="${n1(M.Y(S))}" width="${n1(M.X(.36) - M.X(0))}" height="${n1(M.Y(0) - M.Y(S))}" fill="${FARGE.gronn}" fill-opacity=".45" stroke="${FARGE.ink}" stroke-width="1"/><rect x="${n1(M.X(i))}" y="${n1(M.Y(a))}" width="${n1(M.X(.36) - M.X(0))}" height="${n1(M.Y(0) - M.Y(a))}" fill="${FARGE.oransje}" fill-opacity=".6" stroke="${FARGE.ink}" stroke-width="1"/>`; } return s + tx(M.X(.4), M.Y(118), "grønn: summen så langt, 1 + 2 + 4 + …", { s: 14, f: "gronn", a: "start" }) + tx(M.X(.4), M.Y(98), "oransje: leddet", { s: 14, f: "oransje", a: "start" }); }), t: D`Når $k=2$ og $a_1=1$, er summen av alle leddene hittil alltid én mindre enn det neste leddet: $S_n=2^n-1$.` },
      { eks: D`Du setter inn 12 000 kroner 1. januar hvert år i 20 år. Renten er 4 % i året hele tida. Hvor mye står det på kontoen like etter det siste innskuddet, og ett år senere?`, navn: "Faste innskudd", los: [
        D`Det siste innskuddet har ikke fått renter, det nest siste har vokst i ett år, og det første i 19 år. Summen er $12\,000+12\,000\cdot 1,04+\ldots+12\,000\cdot 1,04^{19}$.`,
        D`Dette er en geometrisk rekke med $a_1=12\,000$, $k=1,04$ og $n=20$ ledd.`,
        D`$S_{20}=12\,000\cdot\frac{1,04^{20}-1}{1,04-1}\approx 357\,337$ kroner`,
        D`Ett år senere har alt vokst med 4 %: $357\,337\cdot 1,04\approx 371\,630$ kroner.`,
        D`Selv har du satt inn 240 000 kroner. Resten er renter, og renter av renter. Vi har ikke regnet med skatt eller prisstigning.`] },
      { eks: D`Hvor mange år tar det før en sum på en konto med 4 % rente er doblet?`, navn: "Når eksponenten er ukjent", los: [
        D`Vi vil ha $1,04^n\geq 2$.`,
        D`Logaritmen er en voksende funksjon, så vi kan ta $\ln$ på begge sider: $n\cdot\ln(1,04)\geq\ln(2)$.`,
        D`$\ln(1,04)$ er positiv, så ulikheten beholder retningen når vi deler: $n\geq\frac{\ln(2)}{\ln(1,04)}\approx 17,7$. Det tar 18 år.`,
        D`Hadde kvotienten vært mindre enn 1, ville logaritmen vært negativ. Da må ulikhetstegnet snus.`] },
      { feil: D`$3+6+12+24+48$ har fem ledd, så summen er $3\cdot\frac{2^4-1}{2-1}=45$.`, rett: D`$2^4$ hører til i det *siste leddet*, $3\cdot 2^4=48$. I summen er eksponenten antall ledd: $3\cdot\frac{2^5-1}{2-1}=93$.` },
      { visste: D`Den indiske legenden om sjakkbrettet handler om en geometrisk rekke: ett riskorn på første rute, to på andre, fire på tredje. På 64 ruter blir det $2^{64}-1\approx 1,8\cdot 10^{19}$ korn. Veier et korn 0,025 gram, er det omtrent 460 milliarder tonn, hundrevis av ganger så mye som verden høster av ris på ett år.` }
    ], oppg: [
      { grad: 1, sp: abc(UTEN + D`Finn kvotienten og det femte leddet.`, D`$2, 6, 18, \ldots$`, D`$80, -40, 20, \ldots$`), svar: svar(D`$k=3$ og $a_5=2\cdot 3^4=162$`, D`$k=-\frac{1}{2}$ og $a_5=80\cdot\frac{1}{16}=5$`) },
      { grad: 2, sp: abc(UTEN + "Regn ut summen.", D`$1+3+9+27+81+243$`, D`$64+32+16+\ldots+1$`), svar: svar(D`$\frac{3^6-1}{3-1}=\frac{728}{2}=364$`, D`Sju ledd med $k=\frac{1}{2}$: $64\cdot\frac{1-\frac{1}{128}}{\frac{1}{2}}=127$`) },
      { grad: 3, sp: D`I en geometrisk rekke er $a_1=5$ og $a_3=45$. Finn de to mulige verdiene av $S_4$.`, svar: D`$k^2=9$ gir $k=3$ eller $k=-3$. $k=3$: $S_4=5\cdot\frac{81-1}{2}=200$. $k=-3$: $S_4=5\cdot\frac{1-81}{4}=-100$. Kontroll: $5-15+45-135=-100$.` },
      { grad: 3, sp: MED + D`Hedda sparer 1500 kroner hver måned i ti år og får 0,3 % rente per måned. Hvor mye har hun like etter det siste innskuddet, og hvor mye av det er renter?`, svar: D`$S_{120}=1500\cdot\frac{1,003^{120}-1}{0,003}\approx 216\,279$ kroner. Hun har satt inn 180 000 kroner, så rentene er omtrent 36 279 kroner.` },
      { grad: 4, sp: D`Tre tall er samtidig de tre første leddene i en geometrisk følge og ledd 1, 2 og 4 i en aritmetisk følge med $d\neq 0$. Finn kvotienten.`, svar: D`Tallene er $a$, $a+d$ og $a+3d$. Geometrisk betyr $(a+d)^2=a(a+3d)$, altså $a^2+2ad+d^2=a^2+3ad$. Det gir $d^2=ad$, og siden $d\neq 0$, er $d=a$. Tallene er $a, 2a, 4a$, og kvotienten er 2.` },
      { grad: 5, sp: abc(MED + D`I 2017 vedtok Stortinget Rogfast med en kostnadsramme på 18,86 milliarder kroner. I statsbudsjettet for 2026 var kostnadsrammen 34,5 milliarder.`, D`Finn den årlige prosentvise økningen hvis veksten hadde vært jevn i ni år.`, D`En klassekamerat sier at prosjektet er blitt «nesten dobbelt så dyrt». Hvilken opplysning mangler for at vi kan si det?`), svar: svar(D`$k^9=\frac{34,5}{18,86}\approx 1,83$ gir $k\approx 1,069$, altså omtrent 6,9 % i året.`, "Beløpene er i kroner fra ulike år, og prisene i anleggsbransjen har steget mye i mellomtida. For å sammenligne må begge regnes om til samme års kroner. En del av økningen er prisstigning, en del er at arbeidet faktisk ble dyrere.") }
    ] },
/* ---------------------------------------------------------------- 1C */
  { navn: "Summetegnet", ferd: ["m13-summetegn"], antall: [2, 2, 1, 1, 1], inn: [
      D`Prikkene i $1+4+9+\ldots+100$ er greie så lenge alle ser mønsteret. Men de er en oppfordring til å gjette. **Summetegnet** sier nøyaktig hva som skal legges sammen. Det er en stor gresk S, sigma.`,
      { regel: D`$$\sum_{i=1}^{n}a_i=a_1+a_2+a_3+\ldots+a_n$$

        Under tegnet står det hvor $i$ starter. Over står det hvor $i$ slutter, og den verdien er *med*. Til høyre står regelen for leddet.`, navn: "Summetegn" },
      D`Vi leser «summen av $a_i$ for $i$ fra 1 til $n$». Bokstaven $i$ er bare en teller og forsvinner når summen er regnet ut. $\sum_{i=1}^{4}i^2$ og $\sum_{j=1}^{4}j^2$ er det samme tallet, 30.`,
      { eks: D`Skriv ut leddene og regn ut $\sum_{i=3}^{6}(2i-1)$.`, navn: "Les tegnet", los: [
        D`$i$ tar verdiene 3, 4, 5 og 6. Det gir leddene $2\cdot 3-1=5$, deretter 7, 9 og 11.`,
        D`$5+7+9+11=32$`,
        D`Antall ledd er $6-3+1=4$. Vi må legge til 1, fordi både det første og det siste tallet er med.`] },
      D`Summetegnet er en løkke i et program. Her er den samme summen i Python. Funksjonen range stopper *én før* det siste tallet, så vi må skrive 7:`,
      { f: kode(["s = 0", "for i in range(3, 7):", "    s = s + (2*i - 1)", "print(s)"], { ut: ["32"] }) },
      { regel: D`Når $c$ er en konstant, er

        - $\sum_{i=1}^{n}c\cdot a_i=c\cdot\sum_{i=1}^{n}a_i$
        - $\sum_{i=1}^{n}(a_i+b_i)=\sum_{i=1}^{n}a_i+\sum_{i=1}^{n}b_i$
        - $\sum_{i=1}^{n}c=n\cdot c$`, navn: "Regneregler for summer" },
      D`Den første regelen er å sette en felles faktor utenfor. Den andre er å bytte rekkefølgen på leddene i en endelig sum. Det finnes ingen tilsvarende regel for produkter: Summen av $a_i\cdot b_i$ er *ikke* produktet av summene.

      ### Trekanttallene
      Summen $1+2+3+\ldots+n$ dukker opp så ofte at resultatene har fått et eget navn, **trekanttallene**: 1, 3, 6, 10, 15 … Rekka er aritmetisk, så $\sum_{i=1}^{n}i=\frac{n(n+1)}{2}$. Med reglene over får vi da mange andre summer gratis.`,
      { eks: D`Finn en formel for $\sum_{i=1}^{n}(6i+1)$.`, navn: "Del opp summen", los: [
        D`$\sum_{i=1}^{n}(6i+1)=6\cdot\sum_{i=1}^{n}i+\sum_{i=1}^{n}1$`,
        D`$=6\cdot\frac{n(n+1)}{2}+n=3n^2+3n+n=3n^2+4n$`,
        D`Kontroll med $n=2$: $7+13=20$, og $3\cdot 4+4\cdot 2=20$.`] },
      D`For kvadrattallene finnes det også en formel, $\sum_{i=1}^{n}i^2=\frac{n(n+1)(2n+1)}{6}$. Den er ikke like lett å se, og det er en god grunn til at neste kapittel handler om bevis. Legg den på minnet. Den kommer tilbake tre ganger: i et bevis, i et integral og i svaret på spørsmålet om tunnelen.

      ### Teleskoprekker
      Noen summer faller sammen som et teleskop, fordi nesten alt opphever hverandre.`,
      { eks: D`Regn ut $\sum_{i=1}^{n}\frac{1}{i(i+1)}=\frac{1}{1\cdot 2}+\frac{1}{2\cdot 3}+\ldots+\frac{1}{n(n+1)}$.`, navn: "En rekke som faller sammen", los: [
        D`Hvert ledd kan deles i to brøker: $\frac{1}{i}-\frac{1}{i+1}=\frac{(i+1)-i}{i(i+1)}=\frac{1}{i(i+1)}$.`,
        D`Summen blir $\left(1-\frac{1}{2}\right)+\left(\frac{1}{2}-\frac{1}{3}\right)+\ldots+\left(\frac{1}{n}-\frac{1}{n+1}\right)$.`,
        D`Alt mellom det første og det siste leddet opphever hverandre. Vi står igjen med $1-\frac{1}{n+1}=\frac{n}{n+1}$.`,
        D`Når $n$ vokser, nærmer summen seg 1, men den når aldri helt fram.`] },
      D`### Den harmoniske rekka
      Rekka $1+\frac{1}{2}+\frac{1}{3}+\frac{1}{4}+\ldots$ kalles **den harmoniske rekka**. Leddene går mot null, så man skulle tro at summen stopper et sted. Det gjør den ikke. Vi samler leddene i grupper:

      $$1+\frac{1}{2}+\left(\frac{1}{3}+\frac{1}{4}\right)+\left(\frac{1}{5}+\ldots+\frac{1}{8}\right)+\ldots$$

      I den første parentesen er begge leddene minst $\frac{1}{4}$, så summen er minst $\frac{2}{4}=\frac{1}{2}$. I den neste er alle de fire leddene minst $\frac{1}{8}$, og summen er minst $\frac{4}{8}=\frac{1}{2}$. Slik kan vi fortsette: Neste gruppe har åtte ledd som er minst $\frac{1}{16}$. Hver gruppe gir minst en halv til, og det er uendelig mange grupper. Summen vokser derfor forbi ethvert tall. Dette argumentet er fra 1300-tallet og skyldes den franske filosofen Nicole Oresme.`,
      { f: kode(["s = 0", "n = 0", "while s < 10:", "    n = n + 1", "    s = s + 1/n", "print(n, s)"], { ut: ["12367 10.000043008275778"] }), t: "Rekka vokser over alle grenser, men den har det ikke travelt. Det trengs 12 367 ledd for å komme forbi 10." },
      { feil: D`Leddene i $1+\frac{1}{2}+\frac{1}{3}+\ldots$ går mot null, så rekka har en sum.`, rett: D`At leddene går mot null, er *nødvendig* for at en uendelig rekke skal ha en sum, men det er *ikke nok*. Den harmoniske rekka er eksemplet som viser det.` }
    ], oppg: [
      { grad: 1, sp: abc(UTEN + "Skriv ut leddene og regn ut.", D`$\sum_{i=1}^{5}3i$`, D`$\sum_{i=0}^{4}2^i$`, D`$\sum_{i=2}^{4}\frac{12}{i}$`), svar: svar(D`$3+6+9+12+15=45$`, D`$1+2+4+8+16=31$`, D`$6+4+3=13$`) },
      { grad: 2, sp: abc("Skriv med summetegn.", D`$5+10+15+\ldots+100$`, D`$1+\frac{1}{4}+\frac{1}{9}+\ldots+\frac{1}{400}$`, D`$2-4+8-16+32$`), svar: svar(D`$\sum_{i=1}^{20}5i$`, D`$\sum_{i=1}^{20}\frac{1}{i^2}$`, D`$\sum_{i=1}^{5}(-1)^{i+1}\cdot 2^i$. Andre skrivemåter er mulige.`) },
      { grad: 3, sp: abc(UTEN + D`Bruk formelene for $\sum i$ og $\sum i^2$.`, D`Regn ut $\sum_{i=1}^{10}i^2$.`, D`Regn ut $\sum_{i=1}^{10}(i+1)^2$ på to måter.`), svar: svar(D`$\frac{10\cdot 11\cdot 21}{6}=385$`, D`Med reglene: $385+2\cdot 55+10=505$. Eller: Summen er $2^2+3^2+\ldots+11^2=\frac{11\cdot 12\cdot 23}{6}-1=506-1=505$.`) },
      { grad: 4, sp: D`Finn en formel for $\sum_{i=1}^{n}\left(\sqrt{i+1}-\sqrt{i}\right)$, og bruk den til å forklare at en rekke der leddene går mot null, kan vokse over alle grenser.`, svar: D`Summen er en teleskoprekke og blir $\sqrt{n+1}-1$. Leddet $\sqrt{i+1}-\sqrt{i}=\frac{1}{\sqrt{i+1}+\sqrt{i}}$ går mot null, men summen $\sqrt{n+1}-1$ blir så stor vi vil når $n$ er stor nok.` },
      { grad: 5, sp: D`Lag en teleskoprekke der summen av de $n$ første leddene er $\frac{1}{2}-\frac{1}{n+2}$, og skriv leddet som én brøk.`, svar: D`Vi trenger ledd av typen $\frac{1}{i+1}-\frac{1}{i+2}$. For $i=1$ til $n$ blir summen $\frac{1}{2}-\frac{1}{n+2}$. Som én brøk er leddet $\frac{1}{(i+1)(i+2)}$, så rekka er $\sum_{i=1}^{n}\frac{1}{(i+1)(i+2)}=\frac{1}{6}+\frac{1}{12}+\frac{1}{20}+\ldots$` }
    ] },
/* ---------------------------------------------------------------- 1D */
  { navn: "Summer uten slutt", ferd: ["m13-uendelige"], antall: [1, 2, 1, 2, 1], inn: [
      D`Fyll halve kvadratet. Fyll så halvparten av det som er igjen, og halvparten av resten igjen. Du legger til $\frac{1}{2}$, $\frac{1}{4}$, $\frac{1}{8}$ og så videre, og det tar aldri slutt. Men du kommer aldri utenfor kvadratet heller.`,
      { f: F.svg(300, 300, (() => { let x = 20, y = 20, w = 260, h = 260, s = ""; const f = ["bla", "oransje", "gronn", "gul", "lilla", "turkis", "rod", "bla"], n = ["1/2", "1/4", "1/8", "1/16", "1/32", "", "", ""]; for (let i = 0; i < 8; i++) { if (i % 2 === 0) { w /= 2; s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${FARGE[f[i]]}" fill-opacity=".45" stroke="${FARGE.ink}" stroke-width="1.6"/>`; if (n[i]) s += F.tx(x + w / 2, y + h / 2 + 6, n[i], { s: Math.max(13, 24 - i * 3) }); x += w; } else { h /= 2; s += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${FARGE[f[i]]}" fill-opacity=".45" stroke="${FARGE.ink}" stroke-width="1.6"/>`; if (n[i]) s += F.tx(x + w / 2, y + h / 2 + 6, n[i], { s: Math.max(13, 24 - i * 3) }); y += h; } } return s + `<rect x="20" y="20" width="260" height="260" fill="none" stroke="${FARGE.ink}" stroke-width="2.4"/>`; })(), { alt: "Et kvadrat fylt med 1/2, 1/4, 1/8 og så videre", maks: 300 }), t: "Etter n steg er den ufylte delen like stor som den siste biten vi la til." },
      D`Hva kan det bety å legge sammen uendelig mange tall? Vi kan ikke gjøre det, for vi blir aldri ferdige. Det vi kan, er å se på **delsummene** $S_1, S_2, S_3, \ldots$ og spørre om de nærmer seg et bestemt tall.`,
      { regel: D`En uendelig rekke **konvergerer** når delsummene $S_n$ har en grenseverdi når $n\to\infty$. Grenseverdien kalles summen av rekka:

        $$S=\lim_{n\to\infty}S_n$$

        Har delsummene ingen grenseverdi, **divergerer** rekka. Da har den ingen sum.`, navn: "Konvergens" },
      D`For en geometrisk rekke er $S_n=a_1\cdot\frac{1-k^n}{1-k}$, og bare $k^n$ avhenger av $n$. Alt står og faller med hva $k^n$ gjør når $n$ vokser.

      - Er $-1<k<1$, går $k^n$ mot 0. Ganger du med 0,9 om og om igjen, blir det til slutt så lite du vil.
      - Er $k>1$ eller $k<-1$, vokser tallverdien av $k^n$ over alle grenser.
      - Er $k=1$, er $S_n=n\cdot a_1$, som også vokser over alle grenser. Er $k=-1$, hopper delsummene mellom $a_1$ og 0 og bestemmer seg aldri.`,
      { regel: D`En uendelig geometrisk rekke med $a_1\neq 0$ konvergerer hvis og bare hvis $-1<k<1$. Da er summen

        $$S=\frac{a_1}{1-k}$$`, navn: "Summen av en uendelig geometrisk rekke" },
      { eks: D`Skriv desimaltallet $0,272727\ldots$ som en brøk.`, navn: "Et tall som aldri slutter", los: [
        D`$0,272727\ldots=\frac{27}{100}+\frac{27}{10\,000}+\frac{27}{1\,000\,000}+\ldots$, en geometrisk rekke med $a_1=\frac{27}{100}$ og $k=\frac{1}{100}$.`,
        D`$k$ ligger mellom $-1$ og 1, så rekka konvergerer: $S=\frac{\frac{27}{100}}{1-\frac{1}{100}}=\frac{27}{99}=\frac{3}{11}$.`,
        D`På samme måte er $0,999\ldots=\frac{0,9}{1-0,1}=1$. Ikke «nesten 1», men nøyaktig 1. To skrivemåter for samme tall.`] },
      { eks: D`En ball slippes fra 2 meter. Hver gang spretter den opp til 60 % av høyden den falt fra. Hvor langt beveger den seg til sammen, hvis vi regner med at den spretter i det uendelige?`, navn: "En ball som spretter", los: [
        D`Først faller den 2 meter. Etter det går den opp og ned like langt: $2\cdot 1,2$ meter, så $2\cdot 0,72$ meter og så videre.`,
        D`Sprettene er en geometrisk rekke med $a_1=2,4$ og $k=0,6$. Summen er $\frac{2,4}{1-0,6}=6$ meter.`,
        D`Til sammen $2+6=8$ meter. Modellen forutsetter at 60 % holder også når spretten er tynnere enn et hårstrå. Det gjør den ikke, men de leddene er så små at de knapt betyr noe for summen.`] },
      D`### Konvergensområdet
      Kvotienten kan inneholde en variabel. Da avgjør $x$ om rekka har en sum. Verdiene som gir konvergens, danner **konvergensområdet**.`,
      { eks: D`Vi har rekka $1+(x-2)+(x-2)^2+(x-2)^3+\ldots$ Finn konvergensområdet og summen. For hvilken $x$ er summen 4?`, navn: "Når kvotienten er et uttrykk", los: [
        D`$a_1=1$ og $k=x-2$. Rekka konvergerer når $-1<x-2<1$, altså når $1<x<3$.`,
        D`For disse $x$ er $S(x)=\frac{1}{1-(x-2)}=\frac{1}{3-x}$.`,
        D`$\frac{1}{3-x}=4$ gir $3-x=\frac{1}{4}$, så $x=\frac{11}{4}=2,75$. Tallet ligger mellom 1 og 3, og svaret er gyldig.`,
        D`Hadde vi spurt når summen er $\frac{1}{4}$, ville likningen gitt $x=-1$. Den ligger utenfor konvergensområdet. Rekka kan altså ikke ha summen $\frac{1}{4}$.`] },
      { f: graf({ x: [0, 5], y: [-2, 6], steg: 1, stegY: 1, h: 250, f: [{ f: x => 1 / (3 - x), fra: 1, til: 2.99, navn: "S(x)", navnX: 2.35, ved: 1, farge: "bla" }, { f: x => 1 / (3 - x), fra: 0, til: 1, stiplet: true, farge: "graa" }, { f: x => 1 / (3 - x), fra: 3.02, til: 5, stiplet: true, farge: "graa" }], punkt: [{ x: 1, y: .5, hul: true, farge: "bla" }, { x: 2.75, y: 4, farge: "rod", navn: "(2,75; 4)", dx: 10, dy: 4 }] }), t: D`Formelen $\frac{1}{3-x}$ gir tall også utenfor konvergensområdet (stiplet), men der er tallene ikke summen av noe.` },
      { feil: D`$1+2+4+8+\ldots=\frac{1}{1-2}=-1$`, rett: D`Formelen $\frac{a_1}{1-k}$ gjelder bare når $-1<k<1$. Her er $k=2$, og rekka divergerer. En sum av positive tall kan uansett ikke bli negativ. Sjekk alltid $k$ *før* du bruker formelen.` },
      { snakk: D`En løper skal 100 meter. Først må hun halvveis, så halvveis av resten, så halvveis av den nye resten. Filosofen Zenon fra Elea mente for snart 2500 år siden at hun derfor aldri kommer fram. Hvor nøyaktig svikter argumentet?` }
    ], oppg: [
      { grad: 1, sp: abc(UTEN + "Konvergerer rekka? Finn i så fall summen.", D`$9+3+1+\frac{1}{3}+\ldots$`, D`$4-2+1-\frac{1}{2}+\ldots$`, D`$1-\frac{3}{2}+\frac{9}{4}-\ldots$`), svar: svar(D`$k=\frac{1}{3}$, så ja. $S=\frac{9}{1-\frac{1}{3}}=\frac{27}{2}$`, D`$k=-\frac{1}{2}$, så ja. $S=\frac{4}{1+\frac{1}{2}}=\frac{8}{3}$`, D`$k=-\frac{3}{2}$, så nei.`) },
      { grad: 2, sp: UTEN + D`Skriv $0,2333\ldots$ som en brøk.`, svar: D`$\frac{2}{10}+\frac{3}{100}+\frac{3}{1000}+\ldots=\frac{1}{5}+\frac{\frac{3}{100}}{1-\frac{1}{10}}=\frac{1}{5}+\frac{1}{30}=\frac{7}{30}$` },
      { grad: 3, sp: abc(UTEN + D`Vi har rekka $3+3\cdot 2x+3\cdot(2x)^2+\ldots$`, "Finn konvergensområdet.", D`Finn $S(x)$.`, D`For hvilken $x$ er summen 2?`), svar: svar(D`$k=2x$, så $-\frac{1}{2}<x<\frac{1}{2}$.`, D`$S(x)=\frac{3}{1-2x}$`, D`$3=2-4x$ gir $x=-\frac{1}{4}$, som ligger i konvergensområdet.`) },
      { grad: 4, sp: D`Et likesidet trekantfelt har areal 1. Vi farger den midterste av de fire like trekantene, og gjør det samme i hver av de tre trekantene som er igjen, og så videre. Hvor stort er det fargede arealet til slutt?`, svar: D`Steg 1 farger $\frac{1}{4}$. Steg 2 farger $3\cdot\frac{1}{16}$, steg 3 farger $9\cdot\frac{1}{64}$. Rekka er geometrisk med $a_1=\frac{1}{4}$ og $k=\frac{3}{4}$, og summen er $\frac{1/4}{1/4}=1$. Alt arealet blir farget, enda det alltid er noe igjen etter hvert steg. Mønsteret heter Sierpiński-trekanten.` },
      { grad: 4, sp: abc(D`Rekka $\ln(x)+(\ln(x))^2+(\ln(x))^3+\ldots$ er geometrisk.`, "Finn konvergensområdet.", "For hvilken $x$ er summen 1?", D`Kan summen bli $-1$?`), svar: svar(D`$-1<\ln(x)<1$ gir $\frac{1}{e}<x<e$.`, D`$\frac{\ln(x)}{1-\ln(x)}=1$ gir $\ln(x)=\frac{1}{2}$, så $x=\sqrt{e}$, som er i konvergensområdet.`, D`Nei. $\frac{u}{1-u}=-1$ gir $u=-1+u$, som ikke har noen løsning.`) },
      { grad: 5, sp: D`Er dette riktig? «Vi setter $S=1-1+1-1+\ldots$ Da er $1-S=1-(1-1+1-\ldots)=1-1+1-\ldots=S$, så $S=\frac{1}{2}$.» Finn feilen, og si hva utregningen faktisk viser.`, svar: D`Første linje antar at rekka *har* en sum $S$. Men delsummene er $1, 0, 1, 0, \ldots$ og har ingen grenseverdi, så rekka divergerer. Utregningen viser bare at *hvis* rekka hadde hatt en sum, måtte den vært $\frac{1}{2}$.` }
    ] },
/* ---------------------------------------------------------------- 1E */
  { navn: "Steg for steg: lån, utslipp og programmer", ferd: ["m13-rekursjon", "m13-rekker-praksis"], antall: [2, 2, 2, 1, 1], inn: [
      D`Det finnes to måter å beskrive en følge på. En **eksplisitt** formel, som $a_n=2^n-1$, gir ledd nummer $n$ med en gang. En **rekursiv** formel forteller hvordan ett ledd blir til det neste. Da må den også si hvor vi starter.`,
      { regel: D`En rekursiv beskrivelse består av en **startverdi** og en **regel** for neste ledd, for eksempel

        $$a_1=1\qquad a_{n+1}=2a_n+1$$`, navn: "Rekursjon" },
      D`Denne gir $1, 3, 7, 15, 31, \ldots$ Uten startverdien vet vi nesten ingenting: Starter vi med $a_1=-1$, blir alle leddene $-1$.

      Aritmetiske og geometriske følger er de to enkleste tilfellene. $a_{n+1}=a_n+d$ er aritmetisk, og $a_{n+1}=k\cdot a_n$ er geometrisk. Mange virkelige forløp er en blanding av de to: Noe vokser eller minker med en prosent, og så kommer det et fast beløp i tillegg. Et lån er det klassiske eksemplet.

      ### Et lån, år for år
      Noor låner 200 000 kroner til 5 % årlig rente og betaler 40 000 kroner på slutten av hvert år. Først legges rentene til, så trekkes betalingen fra. Er $L_n$ det hun skylder etter $n$ år, blir

      $$L_0=200\,000\qquad L_{n+1}=1,05\cdot L_n-40\,000$$`,
      { f: kode(["lån = 200000", "år = 0", "while 1.05*lån > 40000:", "    lån = 1.05*lån - 40000", "    år = år + 1", "    print(år, round(lån))", "print(\"Siste betaling:\", round(1.05*lån))"], { ut: ["1 170000", "2 138500", "3 105425", "4 70696", "5 34231", "Siste betaling: 35943"] }), t: "Etter fem år skylder hun 34 231 kroner, og det sjette året betaler hun ut resten med renter." },
      D`Linje 3 lar løkka gå så lenge lånet med renter er større enn én betaling. Se så på linje 4. Den høyre siden regnes ut først, med den gamle verdien av lånet, og resultatet får det samme navnet. Slik gjør en løkke nøyaktig det en rekursiv formel sier. Vil vi heller vite hva som står etter et *bestemt* antall år, bruker vi en for-løkke. Fra ledd 1 til ledd 10 er det ni steg, så løkka skal gå ni ganger hvis vi begynner med ledd 1.

      ### Fra rekursiv til eksplisitt
      Rekursjonen er lett å sette opp, men for å svare på «hvor stor må betalingen være?» trenger vi en formel. Den finner vi med en geometrisk rekke.`,
      { eks: D`Et lån på $L$ kroner med årlig vekstfaktor $v$ skal betales ned med $n$ like store beløp $T$, ett på slutten av hvert år. Finn $T$.`, navn: "Annuitetslån", los: [
        D`Tenk at banken setter lånet på en konto med samme rente. Uten betalinger ville gjelden etter $n$ år vært $L\cdot v^n$.`,
        D`Hver betaling «vokser» på samme måte. Den siste er verdt $T$, den nest siste $T\cdot v$ og den første $T\cdot v^{n-1}$. Til sammen $T\cdot\frac{v^n-1}{v-1}$.`,
        D`Lånet er nedbetalt når de to er like: $L\cdot v^n=T\cdot\frac{v^n-1}{v-1}$.`,
        D`Vi løser for $T$: $T=L\cdot\frac{v^n\cdot(v-1)}{v^n-1}$`,
        D`Med $L=3\,000\,000$, $v=1,05$ og $n=25$ blir $T\approx 212\,857$ kroner i året. Til sammen betaler låntakeren omtrent 5 321 000 kroner, og 2 321 000 av dem er renter.`] },
      { f: areal({ x: [0, 26], y: [0, 240], steg: 5, stegY: 40, h: 235, b: 400, xnavn: "år", ynavn: "tusen kr" }, M => { let L = 3000, s = ""; const T = 212.857, w = M.X(.8) - M.X(0); for (let i = 1; i <= 25; i++) { const r = L * .05, a = T - r; s += `<rect x="${n1(M.X(i - .4))}" y="${n1(M.Y(a))}" width="${n1(w)}" height="${n1(M.Y(0) - M.Y(a))}" fill="${FARGE.gronn}" fill-opacity=".6"/><rect x="${n1(M.X(i - .4))}" y="${n1(M.Y(T))}" width="${n1(w)}" height="${n1(M.Y(a) - M.Y(T))}" fill="${FARGE.oransje}" fill-opacity=".6"/>`; L = L * 1.05 - T; } return s + tx(M.X(3.6), M.Y(125), "renter", { s: 15.5, f: "oransje" }) + tx(M.X(19.5), M.Y(60), "avdrag", { s: 15.5, f: "gronn" }); }), t: "Betalingen er den samme hvert år. I starten går det meste til renter, på slutten nesten alt til avdrag. Avdragene er en geometrisk følge med kvotient 1,05." },
      D`Vi kan også gå rett på rekursjonen $a_{n+1}=k\cdot a_n+c$. Finn først **likevekten**, altså tallet som blir stående: $x=k\cdot x+c$ gir $x=\frac{c}{1-k}$. Avstanden til likevekten er en ren geometrisk følge, fordi

      $$a_{n+1}-x=(k\,a_n+c)-(k\,x+c)=k\cdot(a_n-x)$$

      For $a_{n+1}=2a_n+1$ er likevekten $x=-1$, så $a_n+1=(a_1+1)\cdot 2^{n-1}=2^n$. Det gir $a_n=2^n-1$.`,
      { eks: D`Et fjellanlegg har 60 kubikkmeter vann i en kum. Hvert døgn pumpes 70 % av vannet ut, og så renner det inn 35 kubikkmeter. Hvor mye vann er det i kummen etter lang tid?`, navn: "Pumper og innlekkasje", los: [
        D`Rekursjonen er $V_{n+1}=0,3\cdot V_n+35$ med $V_0=60$.`,
        D`Likevekten er $x=0,3x+35$, som gir $x=\frac{35}{0,7}=50$.`,
        D`Avstanden til 50 blir ganget med 0,3 hvert døgn: $V_n=50+10\cdot 0,3^n$.`,
        D`$0,3^n$ går mot 0, så vannmengden går mot 50 kubikkmeter, uansett hvor mye det var i starten.`] },
      D`### Når regelen ser lenger tilbake
      En rekursjon kan bruke mer enn ett tidligere ledd. Da trengs det også flere startverdier. Tenk deg en trapp med $n$ trinn, der du kan ta ett eller to trinn i hvert skritt. På hvor mange måter kan du gå opp? Det siste skrittet er enten ett trinn eller to. Var det ett, sto du på trinn $n-1$ rett før. Var det to, sto du på trinn $n-2$. Antall måter er derfor summen av de to forrige:

      $$T_1=1\qquad T_2=2\qquad T_{n+2}=T_{n+1}+T_n$$

      Det gir $1, 2, 3, 5, 8, 13, 21, \ldots$, tallene som kalles **fibonaccitallene**. Følgen er verken aritmetisk eller geometrisk, men se på forholdet mellom naboene: $\frac{8}{5}=1,6$, $\frac{13}{8}=1,625$, $\frac{21}{13}\approx 1,615$. Det nærmer seg 1,618, det gylne snitt. Følgen ligner altså mer og mer på en geometrisk følge.

      ### Ledd eller sum?
      I praktiske oppgaver er det sjelden formlene som er vanskelige. Det vanskelige er å se hva som blir spurt om. «Hvor mye det tiende året?» er et *ledd*. «Hvor mye til sammen på ti år?» er en *sum*. Skriv alltid ut de tre første leddene med tall før du velger formel.`,
      { eks: D`Et anlegg slipper ut 500 tonn CO₂ det første året og kutter utslippet med 6 % hvert år. Hvor mye slippes ut til sammen på ti år? Og hva er det meste anlegget kan komme til å slippe ut, hvis det fortsetter for alltid?`, navn: "Et utslippsbudsjett", los: [
        D`De første leddene er $500$, $500\cdot 0,94=470$ og $470\cdot 0,94=441,8$. Det er en geometrisk rekke med $a_1=500$ og $k=0,94$.`,
        D`$S_{10}=500\cdot\frac{1-0,94^{10}}{1-0,94}\approx 3845$ tonn`,
        D`Rekka konvergerer, og $S=\frac{500}{1-0,94}\approx 8333$ tonn. Så mye blir det aldri, men anlegget kommer så nær det vil.`,
        D`Skal det samlede utslippet aldri passere 5000 tonn, må $\frac{500}{1-k}\leq 5000$. Det gir $k\leq 0,9$, altså kutt på minst 10 % i året.`] },
      D`Avgrensningen i den siste setningen er viktig. En uendelig rekke er en *modell*, og ingen fabrikk går i det uendelige. Men modellen gir en øvre grense som er enkel å regne ut og lett å forklare, og derfor brukes den. En endelig sum med hundre ledd ligger som regel så nær grensen at forskjellen ikke betyr noe. For anlegget over er $S_{100}\approx 8316$ tonn mot grensen 8333.

      ### Tre valg i et program
      Når du oversetter en rekursjon til kode, må du ta stilling til tre ting. *Hva er startverdien*, ledd 0 eller ledd 1? *Hvor mange runder* skal løkka gå? Og *når* skal utskriften komme, før eller etter at leddet er oppdatert? En feil i ett av disse valgene flytter alt ett hakk, og svaret ser likevel troverdig ut. Test derfor alltid programmet på et ledd du har regnet ut for hånd.`,
      { feil: D`Lånet er 200 000, renten er 5 %. Først betaler hun 40 000, og så legges rentene til: $1,05\cdot(200\,000-40\,000)=168\,000$.`, rett: D`Det er en annen avtale. Betaler hun på *slutten* av året, løper rentene på hele lånet først: $1,05\cdot 200\,000-40\,000=170\,000$. Rekkefølgen i teksten bestemmer rekkefølgen i formelen.` }
    ], oppg: [
      { grad: 1, sp: abc(UTEN + "Skriv de fem første leddene.", D`$a_1=3$ og $a_{n+1}=a_n+4$`, D`$a_1=2$ og $a_{n+1}=3a_n-2$`), svar: svar(D`$3, 7, 11, 15, 19$`, D`$2, 4, 10, 28, 82$`) },
      { grad: 2, sp: D`Skriv en rekursiv beskrivelse av følgen $5, 11, 23, 47, \ldots$, og kontroller at det neste leddet blir 95.`, svar: D`$a_1=5$ og $a_{n+1}=2a_n+1$. $2\cdot 47+1=95$.` },
      { grad: 3, sp: abc(D`En pasient får 200 mg av et legemiddel hver morgen. I løpet av et døgn bryter kroppen ned 40 % av det som er der.`, "Skriv en rekursjon for mengden like etter dose nummer $n$.", "Hva nærmer mengden seg etter lang tid?", "Sett opp mengden som en geometrisk rekke, og vis at du får samme svar."), svar: svar(D`$M_1=200$ og $M_{n+1}=0,6\cdot M_n+200$`, D`$x=0,6x+200$ gir $x=500$ mg.`, D`Like etter dose $n$ er det $200+200\cdot 0,6+\ldots+200\cdot 0,6^{n-1}$. $k=0,6$, og summen går mot $\frac{200}{0,4}=500$ mg.`) },
      { grad: 3, sp: D`Programmet under skal skrive ut $a_{10}$ for følgen $a_1=1$, $a_{n+1}=2a_n+1$. Det skriver 2047. Finn feilen.`, f: kode(["a = 1", "for i in range(10):", "    a = 2*a + 1", "print(a)"], { ut: ["2047"] }), svar: D`Programmet starter med $a_1$ og går ti steg, så det skriver ut $a_{11}$. Fra ledd 1 til ledd 10 er det ni steg: range(9). Riktig svar er $2^{10}-1=1023$.` },
      { grad: 4, sp: abc(MED + D`Et lån på 1 500 000 kroner har 6 % rente i året og betales ned med like store beløp på slutten av hvert år i 20 år.`, "Hvor stort er beløpet?", "Hvor mye av den første betalingen er renter?", "Hvor mye spares i renter til sammen hvis lånet betales ned på 15 år i stedet?"), svar: svar(D`$T=1\,500\,000\cdot\frac{1,06^{20}\cdot 0,06}{1,06^{20}-1}\approx 130\,777$ kroner`, D`$0,06\cdot 1\,500\,000=90\,000$ kroner`, D`Med 15 år er $T\approx 154\,444$. Samlet: $15\cdot 154\,444\approx 2\,316\,700$ mot $20\cdot 130\,777\approx 2\,615\,500$. Forskjellen er omtrent 299 000 kroner.`) },
      { grad: 5, sp: D`Vis at avdragene i et annuitetslån er en geometrisk følge med kvotient $v$ (vekstfaktoren for renten). Avdraget det året er betalingen minus rentene.`, svar: D`La $L_n$ være restlånet etter $n$ betalinger. Avdraget nummer $n+1$ er $A_{n+1}=T-(v-1)L_n$, der $L_n=L_{n-1}-A_n$. Setter vi inn, får vi leddet $T-(v-1)L_{n-1}$, som er $A_n$, pluss $(v-1)A_n$. Til sammen er det $v\cdot A_n$.` }
    ] },
/* ---------------------------------------------------------------- 1F */
  { navn: "Test deg selv", ferd: [], km: "KM3106 KM3105", inn: [
      D`Her står oppgavene i tilfeldig rekkefølge, og ingen sier hvilken metode du skal bruke. Stopp ved hver oppgave og svar på tre spørsmål før du regner: Er det et ledd eller en sum? Er steget en differanse eller en faktor? Er det et endelig eller et uendelig antall ledd?`,
      { tab: [["Spørsmål", "Aritmetisk", "Geometrisk"], ["Hva er fast?", D`$d=a_{n+1}-a_n$`, D`$k=\frac{a_{n+1}}{a_n}$`], ["Ledd", D`$a_1+(n-1)d$`, D`$a_1\cdot k^{n-1}$`], ["Sum", D`$n\cdot\frac{a_1+a_n}{2}$`, D`$a_1\cdot\frac{1-k^n}{1-k}$`], ["Uendelig sum", D`bare når alle ledd er 0`, D`$\frac{a_1}{1-k}$ når $-1<k<1$`]], t: "De to typene side om side" },
      { eks: D`Emil får to jobbtilbud. Bedrift A gir 520 000 kroner det første året og 15 000 kroner mer for hvert år. Bedrift B gir 500 000 kroner det første året og 4 % mer for hvert år. Når har B høyest årslønn? Når har B gitt mest til sammen?`, navn: "To spørsmål som ligner", los: [
        D`Lønna i år $n$ er et *ledd*. I tusen kroner er $A_n=520+15(n-1)$ og $B_n=500\cdot 1,04^{n-1}$. Den ene følgen er aritmetisk, den andre geometrisk.`,
        D`Likningen $A_n=B_n$ kan ikke løses med vanlig algebra, så vi prøver oss fram: $A_4=565$ og $B_4\approx 562,4$, mens $A_5=580$ og $B_5\approx 584,9$. Fra og med det femte året har B høyest årslønn.`,
        D`«Til sammen» er en *sum*: $n\cdot\frac{520+520+15(n-1)}{2}$ for A og $500\cdot\frac{1,04^n-1}{0,04}$ for B.`,
        D`Etter sju år er summene 3955 og 3949,1. Etter åtte år er de 4580 og 4607,1. Først i år 8 har B tatt igjen forspranget.`,
        D`To riktige svar på to ulike spørsmål: fem år og åtte år. Blander man ledd og sum, får man det ene når det ble spurt om det andre.`] },
      { f: areal({ x: [0, 13], y: [-60, 300], steg: 1, stegY: 60, h: 235, b: 390, xnavn: "år", ynavn: "tusen kr" }, M => { let s = "", a = 0, b = 0; for (let n = 1; n <= 12; n++) { a += 520 + 15 * (n - 1); b += 500 * 1.04 ** (n - 1); const d = b - a, y = Math.min(M.Y(d), M.Y(0)); s += `<rect x="${n1(M.X(n - .36))}" y="${n1(y)}" width="${n1(M.X(.72) - M.X(0))}" height="${n1(Math.abs(M.Y(d) - M.Y(0)))}" fill="${FARGE[d < 0 ? "rod" : "gronn"]}" fill-opacity=".55" stroke="${FARGE.ink}" stroke-width="1"/>`; } return s; }), t: "Hvor mye mer B har gitt til sammen etter n år. Søylene er røde så lenge A ligger foran. Forspranget til A er størst etter fire år, rett før B får høyest årslønn." },
      D`### Fire snubletråder
      Den første er **antall ledd**. Fra $i=3$ til $i=10$ er det åtte ledd, ikke sju. Fra den første til den tiende måneden er det ni steg. Skriv opp de tre første og de to siste leddene, så ser du hva $n$ er.

      Den andre er **når pengene settes inn**. Får det første innskuddet renter i 20 år eller i 19? Tegn en tidslinje med ett merke for hvert innskudd, og skriv over merkene hvor mange år de vokser. Formelen er den samme, men $a_1$ blir ulik.

      Den tredje er **å bruke formelen for den uendelige rekka uten å sjekke $k$**. Skriv kravet $-1<k<1$ på arket *før* du setter inn. Er det en variabel i kvotienten, er dette kravet selve oppgaven.

      Den fjerde er **avrunding**. $1,04^{20}$ er 2,191123…, og bruker du 2,19, blir summen i spareeksemplet 337 kroner feil. La kalkulatoren holde på alle sifrene, og rund av til slutt.

      ### Kan du bevisene?
      Læreplanen ber deg *utforske* og *gjøre rede for*, og da holder det ikke å kunne formlene. Legg bort boka, og bevis de tre sumformlene i dette kapitlet: den aritmetiske med rekka baklengs, den geometriske med rekka ganget med $k$, og den uendelige som en grenseverdi. Forklar til slutt med dine egne ord hvorfor $1+\frac{1}{2}+\frac{1}{3}+\ldots$ ikke har noen sum, enda leddene går mot null.`
    ], oppg: [
      { grad: 2, sp: UTEN + D`En følge begynner med $6, 9, 13{,}5$. Finn det neste leddet hvis følgen er geometrisk, og forklar hvorfor den ikke kan være aritmetisk.`, svar: D`$k=1,5$, så det neste er $20,25$. Forskjellene er 3 og 4,5, altså ikke like.` },
      { grad: 2, sp: UTEN + D`Regn ut $\sum_{i=1}^{50}(4i-3)$.`, svar: D`$4\cdot\frac{50\cdot 51}{2}-3\cdot 50=5100-150=4950$` },
      { grad: 3, sp: UTEN + D`En uendelig geometrisk rekke har sum 12 og $a_1=8$. Finn $k$ og $S_3$.`, svar: D`$\frac{8}{1-k}=12$ gir $k=\frac{1}{3}$. $S_3=8+\frac{8}{3}+\frac{8}{9}=\frac{104}{9}$.` },
      { grad: 3, sp: MED + D`Sindre tar opp et lån på 80 000 kroner med 1 % rente per måned. Han vil betale det ned med like store beløp på slutten av hver måned i to år. Hvor stort er beløpet?`, svar: D`$T=80\,000\cdot\frac{1,01^{24}\cdot 0,01}{1,01^{24}-1}\approx 3766$ kroner` },
      { grad: 3, sp: UTEN + D`En steinfylling får 40 lass første dag og tre lass mer for hver dag. Etter hvor mange dager er det kommet over 1000 lass?`, svar: D`$S_n=n\cdot\frac{40+40+3(n-1)}{2}=\frac{3n^2+77n}{2}$. $S_{16}=1000$, nøyaktig. Først etter 17 dager er det over 1000: $S_{17}=1088$.` },
      { grad: 4, sp: UTEN + D`For hvilke verdier av $x$ konvergerer $1+\frac{1}{x}+\frac{1}{x^2}+\ldots$? Finn $x$ når summen er 5.`, svar: D`$-1<\frac{1}{x}<1$ gir $x<-1$ eller $x>1$. Summen er $\frac{1}{1-\frac{1}{x}}=\frac{x}{x-1}$. $\frac{x}{x-1}=5$ gir $x=\frac{5}{4}$, som er større enn 1.` },
      { grad: 4, sp: abc(D`En innsjø har 5000 ørret. Bestanden vokser med 8 % i året, og hvert år fiskes 600.`, D`Skriv en rekursjon, og finn likevekten.`, D`Forklar uten å regne videre hva som skjer med bestanden på lang sikt.`), svar: svar(D`$B_{n+1}=1,08\cdot B_n-600$. $x=1,08x-600$ gir $x=7500$.`, D`Avstanden til 7500 ganges med 1,08 hvert år. Bestanden ligger *under* likevekten, så avstanden vokser nedover og bestanden dør ut. Likevekten er ustabil fordi $k>1$.`) },
      { grad: 5, sp: D`Vis at hvis $a_1, a_2, a_3, \ldots$ er en geometrisk følge med positive ledd, er $\ln(a_1), \ln(a_2), \ln(a_3), \ldots$ en aritmetisk følge. Hva er differansen? Gjelder det motsatte også?`, svar: D`$\ln(a_{n+1})-\ln(a_n)$ er logaritmen til $\frac{a_{n+1}}{a_n}=k$, altså $\ln(k)$, som er den samme for alle $n$. Differansen er $\ln(k)$. Ja, det motsatte gjelder også: Er forskjellen alltid $d$, er $\frac{a_{n+1}}{a_n}=e^d$ for alle $n$.` }
    ] }
  ],
  sam: [
    D`En **aritmetisk** følge har fast differanse: $a_n=a_1+(n-1)d$ og $S_n=n\cdot\frac{a_1+a_n}{2}$.`,
    D`En **geometrisk** følge har fast kvotient: $a_n=a_1\cdot k^{n-1}$ og $S_n=a_1\cdot\frac{1-k^n}{1-k}$ når $k\neq 1$.`,
    D`$\sum_{i=1}^{n}a_i$ betyr $a_1+a_2+\ldots+a_n$. Konstanter kan settes utenfor, og summer kan deles opp.`,
    D`En uendelig rekke **konvergerer** når delsummene har en grenseverdi. En geometrisk rekke gjør det når $-1<k<1$, og da er summen $\frac{a_1}{1-k}$.`,
    "At leddene går mot null, er nødvendig for konvergens, men ikke nok. Den harmoniske rekka divergerer.",
    "En **rekursiv** formel trenger en startverdi og en regel. En løkke i et program gjør det samme.",
    "I praktiske oppgaver: Skriv ut de tre første leddene, og avgjør om du skal ha et ledd eller en sum."],
  samf: F.svg(640, 300, (() => { const boks = (x, y, w, h, f, l, s = 18) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2"/>` + l.map((q, i) => F.tx(x + w / 2, y + 26 + i * 25, q, { s: i ? s - 1 : s, v: i ? 600 : 700 })).join(""); return boks(190, 8, 260, 40, "ink", ["Hva gjør vi for hvert steg?"], 18) + F.linje(240, 50, 160, 82, { b: 2.4, pil: true }) + F.linje(400, 50, 480, 82, { b: 2.4, pil: true }) + F.tx(150, 66, "legger til d", { s: 17 }) + F.tx(500, 66, "ganger med k", { s: 17 }) + boks(20, 88, 280, 92, "bla", ["Aritmetisk", "ledd: a₁ + (n − 1)d", "sum: n · (a₁ + aₙ)/2"]) + boks(340, 88, 280, 92, "oransje", ["Geometrisk", "ledd: a₁ · kⁿ⁻¹", "sum: a₁ · (1 − kⁿ)/(1 − k)"]) + F.linje(480, 182, 480, 212, { b: 2.4, pil: true }) + F.tx(468, 203, "uendelig mange ledd?", { s: 16, a: "end" }) + boks(340, 218, 280, 70, "gronn", ["−1 < k < 1: a₁/(1 − k)", "ellers: ingen sum"]) + boks(20, 218, 280, 70, "lilla", ["Begge deler på en gang", "aₙ₊₁ = k·aₙ + c: rekursjon"]); })(), { alt: "Oversikt over aritmetiske og geometriske rekker", maks: 640 })
}
]);
}
