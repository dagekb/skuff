/* Lærebok: Matematikk S1. Formatet står i bok/OPPSKRIFT.md. Hodet, figurhjelperne og kapittel 1 er her, og hvert av de andre kapitlene har sin egen fil (matte-s1b.js … matte-s1n.js).
   Rekkefølgen er: 1 Potenser og logaritmer (med renter), 2 Grenseverdier, 3 Kontinuitet, 4 Den deriverte, 5 Derivasjonsregler, 6 Funksjonsdrøfting, 7 Det beste valget (økonomi), 8 Modeller og tall fra samfunnet,
   9 Språk og bevis, 10 Kombinatorikk, 11 Sannsynlighet, 12 Binomisk og hypergeometrisk fordeling, 13 Simulering, 14 Eksamen og det siste valget. Kapittel 1–6, 8 og bevisene er felles stoff med R1, men skrevet for S1 med egne eksempler.

   DEN RØDE TRÅDEN «SISTE BRIKKE» (oppdiktet): Ylva og Kasim driver en brettspillkafé i ett år, fra mandag 1. september 2025 til søndag 30. august 2026. x er spilletimer per uke og p prisen for en spilletime.
   KAFE nedenfor har alle ukene, og regnskapet går opp: 100 000 kr ved åpning og 96 550 kr til slutt. Boka holder tall tilbake: Kapitlene følger tida, og slutten står bare i kapittel 14. Tall etter uke 39 skal derfor ikke stå i ordlista,
   i figurer eller i oppgaver før det. Avtalen om 100 000 kr står i kapittel 1. Boka for S2 følger de samme to videre.

   FIGURHJELPERNE ligger på boka (BOKER["matte-s1"].hj) og brukes av de andre filene. De fleste er de samme som i matte-r1 (kopiert, for bøkene må virke hver for seg):
   graf(o, ekstra)      F.graf med navn ved siden av kurven, stiplede kurver og ekstra tegning. Hull og sprang: del kurven med fra/til, og bruk punkt med hul: true
   under({x, fs, merk}) flere grafer under hverandre med felles x-akse, med stiplede loddrette linjer der det skjer noe
   konto({fra, til})    kontoen til kafeen etter hver uke som punkter, med modellkurver (f) og egne punkter
   sekanter(o)          grafen til f med sekanter fra ett punkt og tangenten i punktet
   fortegn(pkt, rader)  fortegnslinjer: hel strek er positiv, stiplet er negativ
   tusen(tre)           naturlige frekvenser: 1000 delt i to grupper, og hver av dem i to
   felt, intervall, stolper   arealfelter, tallinje og stolper. fordeling(l) er stolpediagram for en stokastisk variabel
   kode(linjer, {ut})   Python med linjenummer og utskrift, cas(l) et CAS-vindu, tabell(r) en tabell inne i et eksempel
   abc, svar            oppgaver med deloppgaver og fasiten til dem. UTEN og MED sier om oppgaven er med eller uten hjelpemidler */
{
const D = String.raw, n1 = x => Math.round(x * 10) / 10;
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
    (g.punkt || []).forEach(q => { const w = q.y ?? g.f(q.x); s += `<circle cx="${n1(X(q.x))}" cy="${n1(Y(w))}" r="5" fill="${q.hul ? "var(--kort)" : FARGE[q.farge || "rod"]}" stroke="${q.hul ? FARGE[q.farge || "rod"] : "#1d1a2f"}" stroke-width="1.8"/>`; if (q.navn) t += tx(X(q.x) + (q.dx ?? 9), Y(w) + (q.dy ?? -8), q.navn, { s: 13.5, f: "rod", a: (q.dx ?? 9) < -3 ? "end" : (q.dx ?? 9) > 3 ? "start" : "middle" }); });
    o += h + 12;
  });
  return F.svg(b, hele, s + t, { alt, maks: b * 1.2 });
};
// Sekanter fra punktet (a, f(a)) som nærmer seg tangenten. hh: verdiene av h, navn: tekst på det andre punktet, stig: den deriverte i a (tangenten)
const sekanter = ({ f, a, hh, stig, navn = [], ...o }) => { const [p, q] = o.x, far = ["oransje", "gronn", "turkis", "lilla"], lin = (k, c) => v => f(a) + k * (v - a); return graf({ ...o, f: [{ f, navn: "f", farge: "bla", ...(o.kurve || {}) }, ...hh.map((h, i) => ({ f: lin((f(a + h) - f(a)) / h), farge: far[i % 4] })), ...(stig === undefined ? [] : [{ f: lin(stig), farge: "rod", ...(o.tan || {}) }])], punkt: [...hh.map((h, i) => ({ x: a + h, y: f(a + h), farge: far[i % 4], navn: navn[i], ...((o.pd || [])[i] || {}) })), { x: a, y: f(a), farge: "rod", ...(o.pa || {}) }] }, o.ekstra); };
// Kafeen uke for uke: spilletimer og pris. Hver spilletime gir pris + 10 kr, og ukene koster 20 000 kr. I tillegg: ny pumpe til kaffemaskinen i uke 16, og 400 kr for tirsdagsgjengen i uke 24–42 (uten uke 43–50) og 51–52
const KAFE = { x: [96, 142, 175, 207, 226, 249, 260, 271, 285, 288, 297, 299, 305, 330, 352, 341, 117, 210, 396, 236, 483, 163, 322, 418, 431, 452, 447, 436, 455, 398, 429, 451, 446, 462, 433, 449, 441, 438, 454, 402, 371, 344, 352, 318, 287, 274, 291, 326, 369, 391, 408, 417], p: [...Array(18).fill(60), 50, 70, 40, 80, 60, ...Array(29).fill(45)] };
KAFE.konto = KAFE.x.reduce((l, x, i) => (l.push(l[i] + (KAFE.p[i] + 10) * x - 20000 - (i === 15 ? 8000 : 0) - ((i >= 23 && i <= 41) || i >= 50 ? 400 : 0)), l), [100000]);
// Kontoen i tusen kroner etter hver uke, som punkter. f, punkt, x, y, stegY … som i graf(). ekstra(M) tegner mer
const konto = (o = {}, ekstra) => { const { fra = 0, til = 13, strl = 4 } = o; return graf({ x: [0, til + 1.5], y: [0, 120], steg: til > 26 ? 4 : til > 14 ? 2 : 1, stegY: 20, h: 260, xnavn: "uker", ynavn: "tusen kr", ...o }, M => KAFE.konto.map((k, i) => i < fra || i > til ? "" : `<circle cx="${n1(M.X(i))}" cy="${n1(M.Y(k / 1000))}" r="${strl}" fill="${FARGE.bla}" stroke="var(--kort)" stroke-width=".7"/>`).join("") + (ekstra ? ekstra(M) : "")); };
// Naturlige frekvenser: tusen("1000 spill", [["mangler noe", 40, [["utslag", 36], ["ikke utslag", 4]]], ["hele", 960, [["utslag", 96], ["ikke utslag", 864]]]], { merk: [0, 2] })
const tusen = (topp, gr, { merk = [], b = 440, alt = "Frekvenstre" } = {}) => {
  const boks = (x, y, w, t1, t2, f, m) => `<rect x="${n1(x - w / 2)}" y="${y}" width="${n1(w)}" height="44" rx="4" fill="${m ? FARGE.gul : f ? FARGE[f] : "var(--kort)"}" fill-opacity="${m ? .55 : f ? .16 : 1}" stroke="${FARGE[f || "ink"]}" stroke-width="2"/>` + F.tx(x, y + 19, t1, { s: 16.5, f: m ? "#1d1a2f" : "ink" }) + F.tx(x, y + 36, t2, { s: 13, v: 600, f: m ? "#1d1a2f" : "ink" });
  const X2 = [b * .27, b * .73], X3 = [b * .135, b * .385, b * .615, b * .865], far = ["oransje", "bla"]; let s = "";
  gr.forEach((g, i) => { s += F.linje(b / 2, 48, X2[i], 82, { b: 2, f: "graa" }); g[2].forEach((q, j) => { s += F.linje(X2[i], 126, X3[2 * i + j], 160, { b: 2, f: "graa" }); }); });
  s += boks(b / 2, 4, 150, ...topp.split(" | ")); gr.forEach((g, i) => { s += boks(X2[i], 82, 140, g[1] === null ? "?" : tall(g[1]), g[0], far[i]); g[2].forEach((q, j) => { s += boks(X3[2 * i + j], 160, b * .218, tall(q[1]), q[0], far[i], merk.includes(2 * i + j)); }); });
  return F.svg(b, 208, s, { alt, maks: b * 1.15 });
};
// Stolpediagram for en stokastisk variabel: fordeling([[0, .25], [1, .5], …], { merk: x => x <= 2 }). Høyden er sannsynligheten, og tallet står over
const fordeling = (l, { b = 400, h = 210, merk = () => false, des = 3, xnavn = "k", tallOver = true, topp, begge, farge = "bla" } = {}) => {
  const M = topp || Math.max(...l.map(q => Math.max(q[1], q[2] || 0))), w = (b - 34) / l.length, Y = v => h - 30 - v / M * (h - 62), rund = v => tall(Math.round(v * 10 ** des) / 10 ** des);
  return F.svg(b, h, l.map(([k, v, v2], i) => { const x = 10 + i * w, bb = v2 === undefined ? w * .72 : w * .38, st = (z, xx, f) => `<rect x="${n1(xx)}" y="${n1(Y(z))}" width="${n1(bb)}" height="${n1(h - 30 - Y(z))}" fill="${FARGE[f]}" fill-opacity=".6" stroke="${FARGE.ink}" stroke-width="1.4"/>`; return st(v, x + w * .12, merk(k) ? "oransje" : farge) + (v2 === undefined ? "" : st(v2, x + w * .5, "oransje")) + (tallOver ? F.tx(x + w * (v2 === undefined ? .48 : .31), Y(v) - 5, rund(v), { s: Math.min(14.5, w * .42), v: 600 }) : "") + F.tx(x + w * .48, h - 12, typeof k === "number" ? tall(k) : k, { s: Math.min(15.5, w * .7), v: 600 }); }).join("") + F.linje(4, h - 30, b - 4, h - 30, { b: 2, pil: true }) + F.tx(b - 6, h - 38, xnavn, { s: 15, a: "end" }), { alt: "Sannsynlighetsfordeling", maks: b * 1.15 });
};
// Fasiten står i smale spalter. Lange formler deles derfor ved «=» og «≈», så linja kan brytes der. kap() gjør det med alle oppgavene i et kapittel
const lengde = f => { let t = f, u; do { u = t; t = t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, a, c) => a.length > c.length ? a : c).replace(/\\(sqrt|text|overline|binom|lim)(\[[^\]]*\])?(_?)\{([^{}]*)\}/g, "$4").replace(/([_^])\{([^{}]*)\}/g, "$2"); } while (t !== u); return t.replace(/\\(lg|ln|lim)/g, "aa").replace(/\\(cdot|approx|leq|geq|to|Rightarrow|cap|cup|mid)/g, "x ").replace(/\\(left|right)/g, "").replace(/\\[,;: ]|[{}^_ ]/g, "").replace(/\\[A-Za-z]+/g, "x").length; };
const smal = (s, m = 17) => typeof s !== "string" ? s : s.replace(/(\$\$?)([^$]+)\1/g, (h, d, f) => { if (d === "$$" || /\\cases/.test(f) || lengde(f) <= m) return h; const l = [""]; let n = 0; for (const x of f.match(/\\[A-Za-z]+|\\.|[^\\]/g) || []) { if (/^[([{]$/.test(x)) n++; else if (/^[)\]}]$/.test(x)) n--; if (!n && /^(=|\\approx|\\Leftrightarrow|\\Rightarrow|\\leq|\\geq)$/.test(x) && l[l.length - 1].trim()) l.push(""); l[l.length - 1] += x; } const u = []; l.forEach(x => { if (u.length && lengde(u[u.length - 1] + x) <= m) u[u.length - 1] += x; else u.push(x); }); return u.map(x => "$" + x.trim() + "$").join(" "); });
const kap = l => (l.forEach(k => k.del.forEach(d => (d.oppg || []).forEach(o => { o.svar = smal(o.svar); }))), l);
const hj = { kap, KAFE, konto, tusen, fordeling, under, sekanter, tabell, D, n1, tx, inni, graf, fortegn, intervall, felt, kode, cas, stolper, abc, svar, UTEN, MED };
bok("matte-s1", { navn: "Matte S1", under: "Matematikk for samfunn og økonomi", fag: ["matte"], trinn: 12, kurs: "S1", sett: ["matte-S1"], fro: 2, hj,
  om: D`Hva er det beste valget når du bare får prøve én gang? Hva skal en vare koste, hvor mye tåler lånet, og hvor overrasket skal du være når noe går galt?

  Boka følger Ylva og Kasim, som åpner en kafé med 300 brettspill og har ett år på å få det til å gå rundt. Derivasjon finner prisen, kombinatorikk teller mulighetene, og sannsynlighet forklarer kveldene som ikke ble som planlagt. Kafeen er oppdiktet, men tallene om priser, arbeid og befolkning i Norge er ekte.

  Når du er ferdig, kan du derivere og drøfte funksjoner, finne beste pris og størst overskudd, regne med logaritmer, lage modeller av tall fra samfunnet og regne på tilfeldigheter. Hver del har gjennomregnede eksempler, oppgaver på fem nivåer og full fasit. Siste kapittel har et helt øvingssett til eksamen.`,
  ord: {
    andrederivert: D`Den deriverte av den deriverte, $f''$. Den sier om stigningstallet øker eller minker.`,
    asymptote: "En rett linje som en graf kommer vilkårlig nær.",
    avvik: "Forskjellen mellom en målt verdi og det modellen gir. Kalles også residual.",
    "betinget sannsynlighet": D`$P(A\mid B)$, sannsynligheten for $A$ når vi vet at $B$ har skjedd.`,
    binomialkoeffisient: D`$\binom{n}{k}$, antall måter å velge $k$ ting blant $n$ når rekkefølgen ikke teller.`,
    "binomisk fordeling": "Fordelingen til antall treff i et bestemt antall uavhengige delforsøk med samme sannsynlighet for treff.",
    "delt forskrift": "Når en funksjon har ulike uttrykk for ulike deler av definisjonsmengden.",
    derivert: D`Den momentane vekstfarten til en funksjon, definert som grenseverdien av $\frac{f(x+h)-f(x)}{h}$ når $h$ går mot null.`,
    "effektiv rente": "Den årlige renta du faktisk betaler når rente av renter er regnet med.",
    ekstrapolasjon: "Å bruke en modell utenfor området der vi har målinger.",
    ekvivalens: D`$P\Leftrightarrow Q$ betyr at $P$ og $Q$ alltid er sanne samtidig: $P$ hvis og bare hvis $Q$.`,
    enhetskostnad: D`Kostnaden per enhet, $\frac{K(x)}{x}$.`,
    etterspørsel: "Hvor mye kundene vil kjøpe til en bestemt pris.",
    eulertallet: D`$e\approx 2,71828$. Det én krone vokser til på et år med 100 prosent rente når renta legges til hele tida.`,
    fakultet: D`$n!$ er produktet av alle hele tall fra $n$ ned til 1. Det er antall rekkefølger av $n$ ulike ting.`,
    "faste kostnader": "Kostnader som er de samme uansett hvor mye man selger, som husleie.",
    fordoblingstid: "Tida det tar før en størrelse som vokser eksponentielt, er dobbelt så stor.",
    forventningsverdi: D`$E(X)$, gjennomsnittet av en stokastisk variabel i det lange løp.`,
    grensekostnad: D`$K'(x)$, omtrent det det koster å lage én enhet til.`,
    grenseverdi: D`Tallet $f(x)$ kommer så nær vi vil når $x$ nærmer seg et bestemt tall eller går mot uendelig.`,
    halveringstid: "Tida det tar før en størrelse som minker eksponentielt, er halvert.",
    hendelse: "En samling av ett eller flere utfall i et tilfeldig forsøk.",
    "hypergeometrisk fordeling": "Fordelingen til antall treff når vi trekker uten tilbakelegging fra en mengde med to slag.",
    implikasjon: D`$P\Rightarrow Q$ betyr: Hvis $P$ er sann, må $Q$ være sann.`,
    interpolasjon: "Å bruke en modell mellom to målinger.",
    kontinuerlig: D`En funksjon er kontinuerlig i $a$ når $\lim_{x\to a}f(x)=f(a)$. Grafen har verken hull eller sprang der.`,
    kontrapositiv: D`«Hvis ikke $Q$, så ikke $P$». Den er sann akkurat når $P\Rightarrow Q$ er sann.`,
    kumulativ: D`En kumulativ sannsynlighet er en sum: $P(X\leq k)$ er sannsynligheten for høyst $k$.`,
    logaritme: D`$\lg(a)$ er tallet vi må opphøye 10 i for å få $a$. $\ln(a)$ er det samme med grunntallet $e$.`,
    marginal: "Som gjelder den siste enheten. Marginalskatt er skatten på den siste krona du tjener.",
    modell: "En forenklet beskrivelse av virkeligheten, her som regel en funksjon eller en sannsynlighetsfordeling.",
    moteksempel: "Ett eksempel som viser at en påstand ikke alltid er sann.",
    "naturlige frekvenser": "Å regne med antall av for eksempel 1000 i stedet for med prosenter.",
    optimering: "Å finne den største eller minste verdien en størrelse kan ha.",
    "ordnet utvalg": "Et utvalg der rekkefølgen teller, som en kode eller en seierspall.",
    "Pascals trekant": "Talltrekant der hvert tall er summen av de to over. Tallene er binomialkoeffisientene.",
    prosentpoeng: "Forskjellen mellom to prosenttall. Fra 4 til 6 prosent er det 2 prosentpoeng, men 50 prosent.",
    regresjon: "Å finne den funksjonen av en bestemt type som passer best til et datasett.",
    sekant: "En rett linje gjennom to punkter på en graf.",
    simulering: "Å etterligne et tilfeldig forsøk mange ganger, som regel med et program.",
    sprang: "Et sted der grafen hopper fra en verdi til en annen.",
    "stokastisk variabel": "Et tall som bestemmes av et tilfeldig forsøk.",
    "store talls lov": "Den relative frekvensen kommer nærmere sannsynligheten jo flere ganger forsøket gjentas.",
    tangent: "Linja gjennom et punkt på grafen med samme stigningstall som grafen har der.",
    terrassepunkt: "Et punkt der tangenten er vannrett, men der grafen verken har topp eller bunn.",
    tidsserie: "Målinger av den samme størrelsen på flere tidspunkter.",
    "uavhengige hendelser": "Hendelser der det ene ikke forteller noe om sannsynligheten for det andre.",
    "uordnet utvalg": "Et utvalg der bare innholdet teller, ikke rekkefølgen.",
    utfall: "Et mulig resultat av et tilfeldig forsøk.",
    "variable kostnader": "Kostnader som vokser med hvor mye man lager eller selger.",
    vekstfaktor: D`Tallet vi ganger med når noe endrer seg med en prosent. Vokser noe med $p$ prosent, er den $1+\frac{p}{100}$.`,
    vekstfart: "Hvor fort en størrelse endrer seg. Den kan være gjennomsnittlig over et intervall eller momentan i et punkt.",
    vendepunkt: "Et punkt på grafen der krumningen skifter retning. Der er vekstfarten størst eller minst."
  } }, () => kap([
/* ================================================================ 1 */
{ navn: "Potenser og logaritmer", laer: [
    "Regne med vekstfaktor, renter av renter og effektiv rente",
    "Bruke potensreglene også når eksponenten er negativ eller en brøk",
    "Forklare hva en logaritme er, og bruke logaritmesetningene",
    "Løse likninger der den ukjente står i eksponenten eller inni en logaritme",
    "Lese og bruke skalaer der hvert skritt betyr å gange"],
  inn: [
    D`Skobutikken på hjørnet hadde stått tom i et år da Ylva og Kasim leide den. Det luktet fortsatt skokrem, og i kjelleren sto det 41 tomme esker. De to vennene hadde snakket om det siden videregående: et sted der folk kunne sitte rundt et bord og spille noe annet enn telefonen. 300 brettspill i hyllene, kaffe i koppen, og betaling for tida, ikke for spillene.

    Kafeen heter **Siste brikke**. Den er oppdiktet, og det er Ylva og Kasim også, men regnestykkene deres ligner på dem folk har når de starter noe eget. Ylva fører regnskapet. Hun liker regler, og hun vil vite det verste først. Kasim kan reglene til alle de 300 spillene og har stor tro på folk og på neste måned.`,
    { tab: [["Penger inn", "kr", "Penger ut", "kr"], ["Egne penger, 150 000 fra hver", "300 000", "300 brettspill", "84 000"], ["Lån", "200 000", "Ombygging", "120 000"], ["", "", "10 bord og 40 stoler", "60 000"], ["", "", "Kaffemaskin og kjøkken", "76 000"], ["", "", "Husleie juni, juli og august", "60 000"], ["**Sum**", "**500 000**", "**Sum**", "**400 000**"]], t: "Kassaboka fram til åpningsdagen, mandag 1. september 2025. På kontoen står det 100 000 kr." },
    D`Kvelden før de åpnet, skrev de en avtale på baksiden av en kvittering. Det var Ylvas idé:

    **Står det under 100 000 kr på kontoen søndag 30. august 2026, legger vi ned.**

    Kasim syntes det var strengt. «Vi får jo bare prøve én gang», sa han. «Nettopp», sa Ylva.

    Det er også spørsmålet i denne boka: **Hva er det beste valget når du bare får prøve én gang?** Hva skal en time koste? Hvor mange bord skal det være? Er 43 gjester i et lokale med 40 stoler uflaks, eller kunne noen ha regnet det ut? Kapitlene følger året på kafeen, fra lånet før åpningen til den siste kvelden, og regnskapet går opp hele veien.

    Dekk til løsningen når du kommer til et eksempel, og prøv selv først. Hvert kapittel slutter med «Test deg selv», der du ikke får vite hvilken metode som passer. Det er den øvingen som ligner mest på en prøve. Står det en kilde ved tallene, er de ekte. Kafeen og de andre personene og bedriftene er oppdiktet.

    Vi begynner med det som skjedde først: De lånte penger.`
  ],
  del: [
/* ---------------------------------------------------------------- 1A */
  { navn: "Rente på renta", ferd: ["m12-renter-vekst"], km: "KM3122", antall: [2, 1, 0, 1, 0], inn: [
      D`Den 1. juni 2025 fikk Ylva og Kasim 200 000 kr i lån. Renta er 0,5 prosent per måned, og de slipper å betale noe de første 15 månedene. Det høres raust ut. Men renta blir ikke borte av at ingen betaler den. Den legges til gjelda hver måned, og neste måned regnes renta av en litt større gjeld.

      Etter én måned er gjelda $200\,000+0,005\cdot 200\,000=200\,000\cdot 1,005$. Tallet 1,005 er **vekstfaktoren**: Å legge til 0,5 prosent er det samme som å gange med 1,005. Etter to måneder har vi ganget to ganger, og etter $n$ måneder $n$ ganger.`,
      { regel: D`Endrer en størrelse seg med $p$ prosent i hver periode, er vekstfaktoren $a=1+\frac{p}{100}$, og etter $n$ perioder er verdien

        $$K_n=K_0\cdot a^n$$

        Går den *ned* med $p$ prosent, er vekstfaktoren $1-\frac{p}{100}$.`, navn: "Vekst med samme prosent hver gang" },
      { eks: "Hvor stor er gjelda 1. september 2026, når det har gått 15 måneder? Hvor mye av det er rente av renta?", navn: "Lånet til kafeen", los: [
        D`$200\,000\cdot 1,005^{15}\approx 215\,536,55$. Gjelda er omtrent 215 537 kr.`,
        D`Uten rente av renta ville det blitt $200\,000\cdot(1+15\cdot 0,005)=215\,000$ kr.`,
        "Forskjellen er 537 kr. Det er rente som er regnet av tidligere rente. På så kort tid betyr det lite."] },
      { f: graf({ x: [0, 32], y: [0, 1300], steg: 5, stegY: 200, h: 250, xnavn: "år", ynavn: "tusen kr", f: [{ f: x => 200 * 1.005 ** (12 * x), navn: "rente på renta", navnX: 22.5, ved: 1, farge: "rod", til: 30 }, { f: x => 200 * (1 + .06 * x), navn: "uten rente på renta", navnX: 24, ved: -1, farge: "bla", til: 30 }] }), t: D`Lånet på 200 000 kr hvis ingen betalte noe på 30 år. Etter 15 måneder ser man knapt forskjell på kurvene. Etter 30 år er det 1 204 515 kr mot 560 000 kr.` },
      D`### Effektiv rente
      0,5 prosent per måned høres ut som 6 prosent i året. Men på 12 måneder ganger vi med $1,005^{12}\approx 1,0617$. Gjelda vokser altså med 6,17 prosent i året. Det tallet heter **effektiv rente**, og det er det du må sammenligne når to lån har ulike vilkår. Banker og kredittkortselskaper har plikt til å oppgi den.`,
      { eks: D`Et kredittkort tar 1,9 prosent rente per måned. Hva er den effektive renta? Hva har en regning på 8 000 kr vokst til etter to år hvis ingen betaler?`, navn: "En liten rente per måned", los: [
        D`Vekstfaktoren for et år er $1,019^{12}\approx 1,2534$. Den effektive renta er omtrent 25,3 prosent, ikke $12\cdot 1,9=22,8$ prosent.`,
        D`To år er 24 måneder: $8\,000\cdot 1,019^{24}\approx 12\,568$ kr. Regningen har vokst med mer enn halvparten.`] },
      { feil: "Prisen gikk opp 20 prosent og så ned 20 prosent, så nå er den tilbake der den var.", rett: D`Vekstfaktorene er 1,20 og 0,80, og $1,20\cdot 0,80=0,96$. Prisen er 4 prosent lavere enn før. Nedgangen regnes av et større tall enn oppgangen, så de to kan ikke oppheve hverandre.` },
      D`### Når renta er den ukjente
      Noen ganger kjenner vi start og slutt, og lurer på hvor fort det har gått i snitt. Da står den ukjente i grunntallet, og vi må ta en rot.`,
      { eks: "1. januar 2000 bodde det 4 478 497 mennesker i Norge. 1. januar 2026 var det 5 627 400 (SSB, tabell 05803). Hvor mange prosent har folketallet vokst per år i gjennomsnitt?", navn: "Gjennomsnittlig vekst per år", los: [
        D`Vi søker vekstfaktoren $a$ per år, og det har gått 26 år: $4\,478\,497\cdot a^{26}=5\,627\,400$.`,
        D`$a^{26}=\frac{5\,627\,400}{4\,478\,497}\approx 1,25654$`,
        D`$a=1,25654^{\frac{1}{26}}\approx 1,0088$. Folketallet har i snitt vokst med omtrent 0,88 prosent i året.`,
        D`Kontroll: Hele veksten er 25,7 prosent. $\frac{25,7}{26}=0,99$ prosent ville vært for mye, for da glemmer vi at veksten regnes av et tall som blir større hvert år.`] },
      D`### Oftere og oftere
      Hva skjer når renta legges til oftere enn hver måned? Tenk deg en bank som gir 100 prosent rente i året, og at du setter inn 1 krone. Legges renta til én gang, har du 2 kr. Legges den til to ganger, med 50 prosent hver gang, har du $1,5^2=2,25$ kr. Slik går det videre:`,
      { tab: [["Renta legges til", D`Regnestykke`, "Kroner etter ett år"], ["1 gang", D`$\left(1+\frac{1}{1}\right)^1$`, "2"], ["hver måned", D`$\left(1+\frac{1}{12}\right)^{12}$`, "2,61304"], ["hver dag", D`$\left(1+\frac{1}{365}\right)^{365}$`, "2,71457"], ["hver time", D`$\left(1+\frac{1}{8760}\right)^{8760}$`, "2,71813"], ["en million ganger", D`$\left(1+\frac{1}{1\,000\,000}\right)^{1\,000\,000}$`, "2,71828"]], t: "En krone med 100 prosent årlig rente" },
      D`Beløpet vokser, men ikke over alle grenser. Det nærmer seg et bestemt tall, **eulertallet** $e\approx 2,71828$. Matematikeren Jacob Bernoulli fant det nettopp gjennom et slikt rentespørsmål på 1680-tallet. Med renta $r$ (skrevet som desimaltall) i stedet for 100 prosent blir vekstfaktoren for et år $e^r$. For lånet på kafeen ville rente *hele tida* gitt $e^{0,06}\approx 1,06184$, altså 6,18 prosent. Det er knapt mer enn 6,17. Etter noen få ganger i året betyr det nesten ingenting at renta legges til enda oftere.`,
      { tenk: D`To banker låner ut penger. Bank A tar 0,8 prosent per måned. Bank B tar 9,9 prosent én gang i året. Hvilken er billigst?`, svar: D`Bank A har effektiv rente $1,008^{12}-1\approx 10,03$ prosent. Bank B er billigst.` }
    ], oppg: [
      { grad: 2, sp: abc("En spillsamling er verdt 84 000 kr som ny. Verdien synker med 15 prosent i året.", "Hva er vekstfaktoren?", "Hva er samlingen verdt etter 4 år?", "Hvor mange prosent har den tapt i alt?"), svar: svar("0,85", D`$84\,000\cdot 0,85^4\approx 43\,849$ kr`, D`$0,85^4\approx 0,522$, så den har tapt omtrent 47,8 prosent.`) },
      { grad: 3, sp: D`Prisen på kaffe i norske butikker har indeksen 64,4 for 2019 og 100,0 for 2025 (SSB, tabell 14700, snitt av månedene). Hvor mange prosent steg prisen per år i gjennomsnitt?`, svar: D`$64,4\cdot a^6=100$ gir $a=\left(\frac{100}{64,4}\right)^{\frac{1}{6}}\approx 1,0761$. I snitt 7,6 prosent i året.` },
      { grad: 3, sp: D`Ylva setter 30 000 kr på en konto med 4 prosent rente i året, og Kasim setter 30 000 kr på en konto med 0,33 prosent per måned. Hvem har mest etter 3 år, og hvor stor er forskjellen?`, svar: D`Ylva: $30\,000\cdot 1,04^3\approx 33\,746$ kr. Kasim: $30\,000\cdot 1,0033^{36}\approx 33\,778$ kr. Kasim har omtrent 32 kr mer. Effektiv rente hos ham er $1,0033^{12}-1\approx 4,03$ prosent.` },
      { grad: 4, sp: D`En butikk setter opp alle priser med 25 prosent uka før et salg. Så annonserer den «30 prosent på alt». Hvor mange prosent sparer kundene egentlig? Hva måtte det stått på plakaten for at prisene skulle blitt de samme som før?`, svar: D`$1,25\cdot 0,70=0,875$, så kundene sparer 12,5 prosent av den gamle prisen. For å komme tilbake må $1,25\cdot a=1$, altså $a=0,80$: «20 prosent på alt».` },
      { grad: 5, sp: D`Forklar hvorfor den effektive renta alltid er høyere enn 12 ganger månedsrenta når renta er positiv. Bruk $(1+r)^2=1+2r+r^2$ som et første eksempel.`, svar: D`Med to perioder er $(1+r)^2=1+2r+r^2$. Leddet $r^2$ er renta av den første renta, og det er alltid positivt. Uten rente av renter ville vi hatt $1+2r$. For hver ny periode kommer flere slike positive ledd til, så $(1+r)^{12}$ er alltid større enn $1+12r$.` }
    ] },
/* ---------------------------------------------------------------- 1B */
  { navn: "Når eksponenten er en brøk", ferd: ["m12-potensregler"], antall: [0, 1, 1, 1, 0], inn: [
      D`Lånet vokser med 0,5 prosent per måned. Hvor mye vokser det på en *halv* måned? Ikke med 0,25 prosent, for to halve måneder skal til sammen gi vekstfaktoren 1,005. Kaller vi faktoren for en halv måned $h$, må $h\cdot h=1,005$. Da er $h=\sqrt{1,005}\approx 1,0024969$.

      Samtidig er det fristende å skrive $h=1,005^{\frac{1}{2}}$, for en halv måned er $n=\frac{1}{2}$ i formelen $a^n$. Skal formelen virke for alle tidspunkter, *må* altså $a^{\frac{1}{2}}$ bety $\sqrt{a}$. Slik blir potensene utvidet: Vi bestemmer hva nye eksponenter betyr, slik at de gamle reglene fortsatt gjelder.`,
      { regel: D`For $a>0$ og $b>0$, og for alle eksponenter $p$ og $q$:

        - $a^p\cdot a^q=a^{p+q}$ og $\frac{a^p}{a^q}=a^{p-q}$
        - $(a^p)^q=a^{p\cdot q}$
        - $(ab)^p=a^p\cdot b^p$ og $\left(\frac{a}{b}\right)^p=\frac{a^p}{b^p}$`, navn: "Potensreglene" },
      D`Av den første regelen følger resten. $a^p\cdot a^0$ skal være $a^{p+0}=a^p$, så $a^0$ må være 1. $a^p\cdot a^{-p}$ skal være $a^0=1$, så $a^{-p}$ må være $\frac{1}{a^p}$. Og $\left(a^{\frac{1}{n}}\right)^n$ skal være $a^1$, så $a^{\frac{1}{n}}$ må være tallet som ganget med seg selv $n$ ganger gir $a$.`,
      { tab: [["Eksponent", "Betyr", "Eksempel"], ["null", D`$a^0=1$`, D`$1,005^0=1$ (ingen tid har gått)`], ["negativ", D`$a^{-p}=\frac{1}{a^p}$`, D`$2^{-3}=\frac{1}{8}$ (tre skritt tilbake)`], ["stambrøk", D`$a^{\frac{1}{n}}=\sqrt[n]{a}$`, D`$81^{\frac{1}{4}}=\sqrt[4]{81}=3$`], ["brøk", D`$a^{\frac{m}{n}}=\left(\sqrt[n]{a}\right)^m$`, D`$8^{\frac{2}{3}}=2^2=4$`]], t: "Fire slags eksponenter" },
      { f: (() => { const v = [["a⁰", 1, "graa"], ["a^⅓", 2, "bla"], ["a^⅔", 4, "bla"], ["a¹", 8, "oransje"], ["a^(4/3)", 16, "bla"]]; const b = 420, h = 214, Y = x => h - 34 - x * 9.2; let s = F.linje(8, h - 34, b - 6, h - 34, { b: 2 }); v.forEach(([, y], i) => { const x = 28 + i * 80; s += `<rect x="${x}" y="${n1(Y(y))}" width="46" height="${n1(h - 34 - Y(y))}" fill="${FARGE[v[i][2]]}" fill-opacity=".55" stroke="${FARGE.ink}" stroke-width="2"/>` + F.tx(x + 23, Y(y) - 7, String(y), { s: 16 }) + F.tx(x + 23, h - 12, ["x = 0", "x = ⅓", "x = ⅔", "x = 1", "x = 1⅓"][i], { s: 15, v: 600 }); if (i < 4) s += tx(x + 63, Math.min(Y(y), Y(v[i + 1][1]) + 26) - 14, "· 2", { s: 15, f: "rod" }); }); return F.svg(b, h, s, { alt: "Stolper for 8 opphøyd i 0, en tredel, to tredeler, 1 og fire tredeler", maks: 480 }); })(), t: D`$8^x$ i like store skritt. Tre skritt skal gi faktoren 8, så hvert skritt må gange med $\sqrt[3]{8}=2$.` },
      D`Figuren viser poenget. Skal du gå fra 1 til 8 i tre like skritt ved å *legge til*, er hvert skritt $\frac{7}{3}$. Skal du gjøre det ved å *gange*, er hvert skritt $\sqrt[3]{8}=2$. Renter, priser og folketall går den andre veien: De vokser med like store faktorer. Derfor er det brøkeksponenter vi trenger når vi spør hva som skjer midt i en periode.`,
      { eks: D`Regn ut $16^{-\frac{3}{4}}$ uten kalkulator.`, navn: "Ta én ting om gangen", los: [
        D`Minustegnet sier «én delt på»: $16^{-\frac{3}{4}}=\frac{1}{16^{\frac{3}{4}}}$.`,
        D`Nevneren i eksponenten er rota, og telleren er potensen: $16^{\frac{3}{4}}=\left(\sqrt[4]{16}\right)^3=2^3=8$.`,
        D`Svaret er $\frac{1}{8}$. Ta rota først, så slipper du å regne ut $16^3=4096$.`] },
      { eks: D`Skriv så enkelt som mulig: $\frac{(2a^2b)^3}{4a^4\cdot b^{-1}}$`, navn: "Samle bokstav for bokstav", los: [
        D`Telleren: Hver faktor i parentesen får eksponenten 3, også tallet. $(2a^2b)^3=8a^6b^3$.`,
        D`Tallene: $\frac{8}{4}=2$. For $a$: $a^{6-4}=a^2$. For $b$: $b^{3-(-1)}=b^4$.`,
        D`Svaret er $2a^2b^4$.`] },
      { eks: D`Skriv $\frac{\sqrt[4]{x^3}\cdot\sqrt{x}}{x}$ som én potens, der $x>0$.`, navn: "Gjør røttene om til potenser", los: [
        D`$\sqrt[4]{x^3}=x^{\frac{3}{4}}$ og $\sqrt{x}=x^{\frac{1}{2}}$`,
        D`Eksponenten blir $\frac{3}{4}+\frac{1}{2}-1=\frac{3}{4}+\frac{2}{4}-\frac{4}{4}=\frac{1}{4}$.`,
        D`Svaret er $x^{\frac{1}{4}}$, eller $\sqrt[4]{x}$ om du vil.`] },
      { feil: D`$2^5+2^5=2^{10}$, for eksponentene legges sammen.`, rett: D`Eksponentene legges sammen når potensene *ganges*. Her er det en sum: $2^5+2^5=2\cdot 2^5=2^6=64$. Det finnes ingen regel for sum av potenser, bare for produkt og brøk. Det beste du kan gjøre med en sum, er å faktorisere.` },
      D`Faktorisering av potenser dukker opp hver gang du skal løse eksponentiallikninger. Se på $2^{n+3}-2^n$. Den første potensen kan deles opp: $2^{n+3}=2^n\cdot 2^3=8\cdot 2^n$. Da er $2^{n+3}-2^n=8\cdot 2^n-2^n=7\cdot 2^n$.

      ### Hvorfor må grunntallet være positivt?
      For hele eksponenter kan grunntallet være hva som helst: $(-2)^3=-8$. Men $(-2)^{\frac{1}{2}}$ ville vært et tall som ganget med seg selv gir $-2$, og det finnes ikke blant de tallene vi bruker. For at $a^x$ skal ha mening for *alle* $x$, bestemmer vi derfor at $a$ er større enn null. For vekstfaktorer er det ingen begrensning i praksis. Den minste vekstfaktoren vi noen gang får bruk for, er 0, og det er når alt er borte på én gang.

      ### Vekstfaktorer for kortere og lengre perioder
      Nå kan vi regne om mellom perioder. Kjenner du vekstfaktoren for et år, finner du faktoren for en måned ved å opphøye i $\frac{1}{12}$. En rente på 4 prosent i året svarer til $1,04^{\frac{1}{12}}\approx 1,00327$, altså 0,327 prosent per måned. Det er litt mindre enn $\frac{4}{12}=0,333$ prosent, og nå vet du hvorfor: Den lille renta får selv rente resten av året. Den andre veien opphøyer du i 12. Slik kan du alltid sammenligne to tilbud, også når det ene er oppgitt per måned og det andre per kvartal: Regn begge om til samme periode først.`,
      { tenk: D`Hvilket tall er størst: $2^{30}$ eller $3^{20}$? Svar uten kalkulator.`, svar: D`Skriv begge med eksponenten 10: $2^{30}=(2^3)^{10}=8^{10}$ og $3^{20}=(3^2)^{10}=9^{10}$. Da er $3^{20}$ størst.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Regn ut.", D`$9^{\frac{1}{2}}$`, D`$27^{\frac{1}{3}}$`, D`$5^{-2}$`, D`$7^0$`), svar: svar("3", "3", D`$\frac{1}{25}$`, "1") },
      { grad: 1, sp: UTEN + abc("Skriv som én potens.", D`$x^3\cdot x^4$`, D`$\frac{x^2}{x^5}$`, D`$(x^3)^2$`), svar: svar(D`$x^7$`, D`$x^{-3}$`, D`$x^6$`) },
      { grad: 2, sp: UTEN + abc("Regn ut.", D`$25^{\frac{3}{2}}$`, D`$8^{-\frac{1}{3}}$`, D`$\left(\frac{4}{9}\right)^{\frac{1}{2}}$`, D`$0,01^{-\frac{1}{2}}$`), svar: svar("125", D`$\frac{1}{2}$`, D`$\frac{2}{3}$`, "10") },
      { grad: 3, sp: UTEN + D`Skriv så enkelt som mulig: $\frac{(3x^2y)^2\cdot y^{-3}}{9x\cdot y^{-2}}$`, svar: D`$\frac{9x^4y^2\cdot y^{-3}}{9xy^{-2}}=x^{4-1}\cdot y^{2-3+2}=x^3y$` },
      { grad: 3, sp: MED + D`En ny telefon taper 40 prosent av verdien på et år. Hva er vekstfaktoren per måned når verdien synker like mye i prosent hver måned? Hvor mange prosent synker den per måned?`, svar: D`$0,60^{\frac{1}{12}}\approx 0,9583$. Den synker med omtrent 4,2 prosent per måned.` },
      { grad: 4, sp: UTEN + D`Vis at $\frac{3^{n+2}-3^n}{3^{n+1}+3^n}=2$ for alle $n$.`, svar: D`$\frac{9\cdot 3^n-3^n}{3\cdot 3^n+3^n}=\frac{8\cdot 3^n}{4\cdot 3^n}=2$` },
      { grad: 5, sp: UTEN + D`Vi krever $a>0$ når eksponenten er en brøk. Se på $(-8)^{\frac{1}{3}}$ og $(-8)^{\frac{2}{6}}$ og forklar hva som ville gått galt uten kravet.`, svar: D`$\frac{1}{3}=\frac{2}{6}$, så de to burde være like. Den første ville vært $\sqrt[3]{-8}=-2$, mens den andre ville vært $\sqrt[6]{(-8)^2}=\sqrt[6]{64}=2$. Samme potens ville fått to ulike verdier. Med $a>0$ kan ikke det skje.` }
    ] },
/* ---------------------------------------------------------------- 1C */
  { navn: "Spør etter eksponenten", ferd: ["m12-logaritmeregler"], antall: [0, 1, 1, 1, 1], inn: [
      D`Brettspillet go spilles på et brett med 361 kryss. Hvert kryss er tomt, svart eller hvitt, så brettet kan se ut på høyst $3^{361}$ måter. Hvor stort er det? Kalkulatoren gir opp. Den tåler som regel bare tall under $10^{100}$.

      Spørsmålet blir lettere når vi snur det: Hvilken tierpotens er det samme som $3^{361}$? Det er logaritmens jobb.`,
      { regel: D`$\lg(a)$ er tallet vi må opphøye 10 i for å få $a$: $10^{\lg(a)}=a$.

        $\ln(a)$ er tallet vi må opphøye $e$ i for å få $a$: $e^{\ln(a)}=a$.

        Begge finnes bare når $a>0$.`, navn: "Logaritmer" },
      D`Les regelen en gang til, for den er hele kapitlet på én linje. En logaritme er ikke en ny regneart som må læres utenat, men et *spørsmål*: «10 opphøyd i hva blir dette?» Når du står fast på en oppgave med logaritmer, hjelper det nesten alltid å stille spørsmålet høyt.

      En logaritme *er* altså en eksponent. $\lg(1000)=3$ fordi $10^3=1000$. $\lg(0,01)=-2$ fordi $10^{-2}=0,01$. $\ln(e^5)=5$ fordi $e$ er opphøyd i nettopp 5. Og $\lg(1)=\ln(1)=0$, for alt opphøyd i null er 1. Negative tall har ingen logaritme: Uansett hva du opphøyer 10 i, blir svaret positivt.`,
      { f: (() => { const b = 470, X = v => 30 + v * 125; let s = F.linje(16, 62, b - 8, 62, { b: 2.4, pil: true }); [0, 1, 2, 3].forEach(k => { s += F.linje(X(k), 52, X(k), 72, { b: 2.6 }) + F.tx(X(k), 40, String(10 ** k).replace("1000", "1 000"), { s: 18, f: "bla" }) + F.tx(X(k), 94, String(k), { s: 18, f: "rod" }); }); [2, 3, 5, 20, 30, 50, 200, 300, 500].forEach(v => { const x = X(Math.log10(v)); s += F.linje(x, 57, x, 67, { b: 1.6 }); if (/^[25]/.test(String(v))) s += F.tx(x, 44, String(v), { s: 13.5, v: 600, f: "bla" }); }); s += F.tx(X(Math.log10(2)), 90, "0,30", { s: 13, v: 600, f: "rod" }) + F.tx(X(Math.log10(20)), 90, "1,30", { s: 13, v: 600, f: "rod" }) + F.tx(X(Math.log10(200)), 90, "2,30", { s: 13, v: 600, f: "rod" }) + F.tx(b - 4, 40, "a", { s: 17, f: "bla", a: "end" }) + F.tx(b - 2, 94, "lg(a)", { s: 15, f: "rod", a: "end" }); return F.svg(b, 104, s, { alt: "Tallinje med tallet over og logaritmen under", maks: 520 }); })(), t: D`Tallet står over linja, og logaritmen under. Å gange med 10 er å gå ett skritt. Å gange med 2 er å gå 0,30 skritt, uansett hvor du starter.` },
      D`Figuren viser hvorfor logaritmer er nyttige: **Å gange tallene er det samme som å legge sammen logaritmene.** Fra 2 til 200 er det to skritt, for 200 er $2\cdot 100$. Slik ble store regnestykker gjort før kalkulatoren. Den som skulle gange to sekssifrede tall, slo opp de to logaritmene i en tabell, la dem sammen og slo opp tilbake. En vanskelig multiplikasjon var blitt til en lett addisjon. Slike tabeller var i bruk i skoler og på kontorer helt til lommekalkulatoren tok over på 1970-tallet.`,
      { regel: D`For $a>0$ og $b>0$:

        - $\lg(a\cdot b)=\lg(a)+\lg(b)$
        - $\lg\left(\frac{a}{b}\right)=\lg(a)-\lg(b)$
        - $\lg(a^p)=p\cdot\lg(a)$

        De samme reglene gjelder for $\ln$.`, navn: "Logaritmesetningene" },
      { eks: "Hvorfor gjelder den første og den tredje regelen?", navn: "Bevis", los: [
        D`Kall logaritmene $u=\lg(a)$ og $v=\lg(b)$. Da er $a=10^u$ og $b=10^v$.`,
        D`Produktet er $a\cdot b=10^u\cdot 10^v=10^{u+v}$. Eksponenten til 10 er altså $u+v$, og eksponenten *er* logaritmen: $\lg(ab)=u+v=\lg(a)+\lg(b)$.`,
        D`For potensen: $a^p=(10^u)^p=10^{p\cdot u}$, så $\lg(a^p)=p\cdot u=p\cdot\lg(a)$.`,
        "Hver logaritmeregel er en potensregel lest baklengs. Den andre regelen beviser du selv i oppgavene."] },
      { eks: D`Hvor stort er $3^{361}$?`, navn: "Tilbake til go", los: [
        D`$\lg(3^{361})=361\cdot\lg(3)\approx 361\cdot 0,477121\approx 172,24$`,
        D`Altså er $3^{361}\approx 10^{172,24}=10^{0,24}\cdot 10^{172}\approx 1,74\cdot 10^{172}$. Tallet har 173 sifre.`] },
      { visste: D`Ikke alle de $3^{361}$ stillingene er lov etter reglene i go. I 2016 klarte informatikeren John Tromp å telle de lovlige: omtrent $2,08\cdot 10^{170}$, altså litt over én av hundre. Tallet på atomer i den synlige delen av universet anslås ofte til rundt $10^{80}$.` },
      { feil: D`$\lg(a+b)=\lg(a)+\lg(b)$`, rett: D`Regelen gjelder et *produkt* inni logaritmen, ikke en sum. Prøv med tall: $\lg(10+10)=\lg(20)\approx 1,30$, mens $\lg(10)+\lg(10)=2$. For $\lg(a+b)$ finnes det ingen regel.` },
      { eks: D`Skriv så enkelt som mulig: $\lg(a^2b)-2\lg\left(\frac{a}{b}\right)$`, navn: "Regn med reglene", los: [
        D`Første ledd: $\lg(a^2b)=2\lg(a)+\lg(b)$`,
        D`Andre ledd: $2\lg\left(\frac{a}{b}\right)=2\lg(a)-2\lg(b)$`,
        D`Differansen: $2\lg(a)+\lg(b)-2\lg(a)+2\lg(b)=3\lg(b)$. Husk at minus foran en parentes snur *begge* fortegnene.`] },
      D`### lg eller ln?
      I praksis kan du velge. $\lg$ passer når du tenker i tierpotenser, og $\ln$ passer når det står $e$ i uttrykket. I kapittel 5 får du se at $\ln$ er den enkleste å derivere. Du trenger ikke lære to sett med regler, for setningene er de samme. Pass bare på at du bruker den samme logaritmen på begge sider av en likning. Forholdet mellom de to er fast: $\ln(a)=\frac{\lg(a)}{\lg(e)}\approx 2,3026\cdot\lg(a)$.`,
      { tenk: D`Hvor mange sifre har tallet $2^{100}$?`, svar: D`$100\cdot\lg(2)\approx 30,10$, så $2^{100}\approx 10^{30,10}$. Tall mellom $10^{30}$ og $10^{31}$ har 31 sifre.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Regn ut.", D`$\lg(100\,000)$`, D`$\lg(0,001)$`, D`$\ln(e^4)$`, D`$10^{\lg(7)}$`), svar: svar("5", D`$-3$`, "4", "7") },
      { grad: 1, sp: UTEN + D`Mellom hvilke to hele tall ligger $\lg(4600)$? Begrunn.`, svar: D`Mellom 3 og 4, for $10^3=1000$ og $10^4=10\,000$, og 4600 ligger mellom dem.` },
      { grad: 2, sp: UTEN + abc("Regn ut.", D`$\lg(200)+\lg(5)$`, D`$\lg(300)-\lg(3)$`, D`$\ln(e^3\cdot\sqrt{e})$`), svar: svar(D`$\lg(1000)=3$`, D`$\lg(100)=2$`, D`$3+\frac{1}{2}=3,5$`) },
      { grad: 3, sp: UTEN + D`Vi får vite at $\lg(2)\approx 0,301$ og $\lg(3)\approx 0,477$. Finn omtrentlige verdier for $\lg(6)$, $\lg(1,5)$, $\lg(8)$ og $\lg(5)$.`, svar: D`$\lg(6)\approx 0,778$, $\lg(1,5)\approx 0,176$, $\lg(8)=3\lg(2)\approx 0,903$ og $\lg(5)=\lg\left(\frac{10}{2}\right)=1-\lg(2)\approx 0,699$` },
      { grad: 4, sp: UTEN + D`Bevis regelen $\lg\left(\frac{a}{b}\right)=\lg(a)-\lg(b)$ på samme måte som i eksemplet.`, svar: D`La $u=\lg(a)$ og $v=\lg(b)$, så $a=10^u$ og $b=10^v$. Da er $\frac{a}{b}=\frac{10^u}{10^v}=10^{u-v}$. Eksponenten til 10 er $u-v$, så $\lg\left(\frac{a}{b}\right)=u-v=\lg(a)-\lg(b)$.` },
      { grad: 4, sp: UTEN + D`Skriv $2\ln(x)-\ln(x^2+x)+\ln(x+1)$ så enkelt som mulig når $x>0$.`, svar: D`$x^2+x=x(x+1)$, så uttrykket er $2\ln(x)-\ln(x)-\ln(x+1)+\ln(x+1)=\ln(x)$.` },
      { grad: 5, sp: MED + D`Kasim påstår: «Antall sifre i et helt tall $n$ er $\lg(n)$ rundet opp.» Prøv med 999, 1000 og 1001. Rett påstanden så den alltid stemmer.`, svar: D`$\lg(999)\approx 2,9996$ rundes opp til 3, og $\lg(1001)\approx 3,0004$ rundes opp til 4. Det stemmer. Men $\lg(1000)=3$ nøyaktig, og 1000 har 4 sifre. Påstanden svikter for tierpotenser. Riktig: Rund $\lg(n)$ *ned* til nærmeste hele tall, og legg til 1.` }
    ] },
/* ---------------------------------------------------------------- 1D */
  { navn: "Når er vi der?", ferd: ["m12-eksponentiallikninger"], antall: [0, 1, 1, 1, 0], inn: [
      D`«Når er gjelda på en kvart million?» spør Kasim. Han vil vite hvor lenge de kan la være å betale. Likningen er $200\,000\cdot 1,005^n=250\,000$, og for første gang står den ukjente oppe i eksponenten. Verken deling eller rot kan hente den ned. Det kan logaritmen, for den har regelen $\lg(a^p)=p\cdot\lg(a)$.`,
      { eks: D`Løs likningen $200\,000\cdot 1,005^n=250\,000$.`, navn: "Hent ned eksponenten", los: [
        D`Potensen skal stå alene. Vi deler på 200 000: $1,005^n=1,25$.`,
        D`Så tar vi logaritmen på begge sider: $\lg(1,005^n)=\lg(1,25)$, og eksponenten kommer ned: $n\cdot\lg(1,005)=\lg(1,25)$.`,
        D`$n=\frac{\lg(1,25)}{\lg(1,005)}\approx 44,74$`,
        D`Renta legges til én gang i måneden, så $n$ må være et helt tall. Etter 44 måneder er gjelda under 250 000 kr, og etter 45 er den over.`] },
      { feil: D`$\frac{\lg(1,25)}{\lg(1,005)}=\lg\left(\frac{1,25}{1,005}\right)$`, rett: D`Å dele to logaritmer er noe annet enn logaritmen av en brøk. Til venstre står det omtrent 44,74, til høyre omtrent 0,095. Regelen for brøk sier at $\lg\left(\frac{a}{b}\right)$ er en *differanse* av logaritmer.` },
      { f: graf({ x: [0, 84], y: [150, 325], steg: 12, stegY: 25, h: 240, xnavn: "måneder", ynavn: "tusen kr", f: [{ f: x => 200 * 1.005 ** x, navn: "gjelda", navnX: 66, ved: 1, farge: "rod", til: 80 }, { f: () => 250, stiplet: true, farge: "graa", til: 80 }], linje: [{ x1: 44.74, y1: 150, x2: 44.74, y2: 250, farge: "bla", stiplet: true }], punkt: [{ x: 44.74, y: 250, navn: "44,7", dx: 14, dy: 20 }] }), t: "Å løse likningen er å finne hvor kurven krysser høyden 250." },
      D`Framgangsmåten er alltid den samme: *Få potensen alene, ta logaritmen, og løs den enkle likningen som er igjen.* Står det $e$ i likningen, er $\ln$ raskest, for $\ln(e^x)=x$.

      ### Fordobling og halvering
      Hvor lang tid tar det før noe er doblet? Da er $a^t=2$, og svaret er $t=\frac{\lg(2)}{\lg(a)}$ uansett hva du starter med. Startverdien forsvinner fra likningen. Derfor har eksponentiell vekst én fast **fordoblingstid**, og eksponentiell nedgang én fast **halveringstid**.`,
      { eks: D`I oktober 1923 steg prisene i Tyskland med omtrent 29 500 prosent på én måned (Hanke og Krus, 2012). Hvor lang tid tok det før prisene var doblet, når vi regner med jevn prosentvis vekst gjennom måneden?`, navn: "Den verste måneden", los: [
        D`Vekstfaktoren for måneden er $1+\frac{29\,500}{100}=296$.`,
        D`$296^t=2$ gir $t=\frac{\lg(2)}{\lg(296)}\approx 0,1218$ måneder.`,
        D`Oktober har 31 dager: $0,1218\cdot 31\approx 3,8$ dager. Lønna du fikk utbetalt på fredag, var bare verdt halvparten på tirsdag.`,
        D`Per dag er vekstfaktoren $296^{\frac{1}{31}}\approx 1,20$, altså 20 prosent hver eneste dag.`] },
      { visste: D`En gammel huskeregel sier at fordoblingstida er omtrent 72 delt på prosenten. Med 4 prosent vekst gir den $\frac{72}{4}=18$ år. Det riktige er $\frac{\lg(2)}{\lg(1,04)}\approx 17,7$. Regelen virker bra for renter mellom 2 og 12 prosent, og den kan tas i hodet.` },
      D`### Når det står potenser på begge sider`,
      { eks: "I kommune A bor det 18 000 mennesker, og folketallet vokser med 1,4 prosent i året. I kommune B bor det 25 000, og folketallet synker med 0,8 prosent i året. Når er de like store, hvis utviklingen fortsetter?", navn: "To kommuner", los: [
        D`Likningen er $18\,000\cdot 1,014^t=25\,000\cdot 0,992^t$.`,
        D`Vi samler potensene på én side ved å dele på $0,992^t$ og på 18 000: $\left(\frac{1,014}{0,992}\right)^t=\frac{25\,000}{18\,000}$`,
        D`$t=\frac{\lg\left(\frac{25}{18}\right)}{\lg\left(\frac{1,014}{0,992}\right)}\approx 14,98$. Det tar omtrent 15 år.`,
        D`Da bor det omtrent $18\,000\cdot 1,014^{15}\approx 22\,170$ i hver av dem. «Hvis utviklingen fortsetter» er et stort hvis. Det kommer vi tilbake til i kapittel 8.`] },
      { eks: D`Løs likningen $4^x-10\cdot 2^x+16=0$.`, navn: "En andregradslikning i forkledning", los: [
        D`$4^x=(2^2)^x=(2^x)^2$. Setter vi $u=2^x$, står det $u^2-10u+16=0$.`,
        D`Likningen har løsningene $u=2$ og $u=8$, for $2\cdot 8=16$ og $2+8=10$.`,
        D`$2^x=2$ gir $x=1$, og $2^x=8$ gir $x=3$. Begge er løsninger.`,
        D`Hadde vi fått en negativ $u$, måtte vi forkastet den, for $2^x$ er alltid positiv.`] },
      D`### Ulikheter snur når du deler på noe negativt
      Når er en maskin som taper 15 prosent av verdien i året, verdt mindre enn en fjerdedel? Vi må ha $0,85^t<0,25$. Logaritmen vokser alltid, så $t\cdot\lg(0,85)<\lg(0,25)$. Men $\lg(0,85)$ er *negativ*, og når vi deler på et negativt tall, snur ulikheten: $t>\frac{\lg(0,25)}{\lg(0,85)}\approx 8,53$. Etter ni år er den verdt mindre enn en fjerdedel. Kontroller med sunn fornuft: Verdien synker med tida, så det må bli «større enn».`,
      { tenk: D`Hvorfor har likningen $5\cdot 2^x=-20$ ingen løsning?`, svar: D`$2^x=-4$ er umulig, for en potens med positivt grunntall er alltid positiv. Prøver du logaritmen, får du $\lg(-4)$, som ikke finnes.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Løs likningene.", D`$2^x=32$`, D`$10^x=0,01$`, D`$e^x=1$`, D`$3\cdot 5^x=75$`), svar: svar(D`$x=5$`, D`$x=-2$`, D`$x=0$`, D`$5^x=25$ gir $x=2$`) },
      { grad: 2, sp: UTEN + abc(D`Løs likningene, og gi svarene med logaritmer.`, D`$10^x=7$`, D`$e^{2x}=9$`, D`$6\cdot 10^x=30$`), svar: svar(D`$x=\lg(7)$`, D`$x=\frac{\ln(9)}{2}=\ln(3)$`, D`$x=\lg(5)$`) },
      { grad: 2, sp: MED + D`Prisen på en kinobillett er 160 kr og øker med 3,5 prosent i året. Når passerer den 200 kr?`, svar: D`$160\cdot 1,035^t=200$ gir $t=\frac{\lg(1,25)}{\lg(1,035)}\approx 6,49$. I løpet av det sjuende året.` },
      { grad: 3, sp: UTEN + D`Løs likningen $e^{2x}-4e^x+3=0$.`, svar: D`$u=e^x$ gir $u^2-4u+3=0$, altså $u=1$ eller $u=3$. $x=\ln(1)=0$ eller $x=\ln(3)$.` },
      { grad: 3, sp: MED + D`Yusuf har 30 000 kr på en konto med 4,5 prosent rente. Søsteren hans har 40 000 kr på en konto med 2 prosent. Når har de like mye?`, svar: D`$30\,000\cdot 1,045^t=40\,000\cdot 1,02^t$ gir $t=\frac{\lg\left(\frac{4}{3}\right)}{\lg\left(\frac{1,045}{1,02}\right)}\approx 11,9$ år. Da har de omtrent 50 600 kr hver.` },
      { grad: 4, sp: UTEN + D`Løs likningen $3\cdot 2^x=5^{x-1}$. Gi svaret som én brøk med logaritmer.`, svar: D`$3\cdot 2^x=\frac{5^x}{5}$ gir $15=\left(\frac{5}{2}\right)^x$, så $x=\frac{\lg(15)}{\lg(2,5)}$ (omtrent 2,96).` },
      { grad: 5, sp: D`En elev løser $2^x+2^x=64$ slik: «$\lg(2^x)+\lg(2^x)=\lg(64)$, altså $2x\cdot\lg(2)=6\cdot\lg(2)$ og $x=3$.» Finn feilen, og løs likningen riktig.`, svar: D`Eleven tok logaritmen av hvert ledd i en sum. Det går ikke: $\lg(a+b)$ er ikke $\lg(a)+\lg(b)$. Riktig: $2\cdot 2^x=64$ gir $2^{x+1}=2^6$ og $x=5$. Kontroll: $32+32=64$.` }
    ] },
/* ---------------------------------------------------------------- 1E */
  { navn: "Tilbake fra logaritmen", ferd: ["m12-logaritmelikninger"], antall: [0, 1, 1, 1, 0], inn: [
      D`Ylva har funnet en modell for hvor mange som melder seg på et arrangement når man bruker $k$ kroner på annonser: $N(k)=12\ln(k)-40$. De første hundrelappene gir mye, de neste gir stadig mindre. Hun vil ha 50 påmeldte. Hvor mye må hun bruke? Nå er den ukjente låst *inne i* logaritmen.

      Nøkkelen er definisjonen. $\ln(k)=7,5$ betyr at 7,5 er tallet vi må opphøye $e$ i for å få $k$. Altså er $k=e^{7,5}$.`,
      { eks: D`Løs likningen $12\ln(k)-40=50$.`, navn: "Fra logaritme til potens", los: [
        D`Logaritmen skal stå alene: $12\ln(k)=90$, så $\ln(k)=7,5$.`,
        D`Bruk definisjonen: $k=e^{7,5}\approx 1808$.`,
        D`Hun må bruke omtrent 1 800 kr. For å komme fra 50 til 60 påmeldte må hun opp i $e^{\frac{100}{12}}\approx 4\,160$ kr. De ti siste er dyrere enn de femti første.`] },
      { regel: D`$\lg(x)=c$ betyr $x=10^c$, og $\ln(x)=c$ betyr $x=e^c$.

        Er det flere logaritmer, samler du dem til én først. *Sett svarene inn i den opprinnelige likningen til slutt.* Uttrykket inne i hver logaritme må være positivt.`, navn: "Logaritmelikninger" },
      { eks: D`Løs likningen $\lg(x)+\lg(x-3)=1$.`, navn: "Når det kommer en løsning for mye", los: [
        D`Begge logaritmene må finnes, så $x>0$ og $x-3>0$. Samlet: $x>3$.`,
        D`Produktregelen baklengs: $\lg(x(x-3))=1$. Definisjonen: $x(x-3)=10^1=10$.`,
        D`$x^2-3x-10=0$ gir $x=5$ eller $x=-2$.`,
        D`$x=-2$ er ikke større enn 3, så den må forkastes. Løsningen er $x=5$. Kontroll: $\lg(5)+\lg(2)=\lg(10)=1$.`] },
      { f: graf({ x: [-3, 9], y: [-3, 3], steg: 1, h: 235, f: [{ f: x => x > 3 ? Math.log10(x) + Math.log10(x - 3) : NaN, navn: "lg(x) + lg(x − 3)", navnX: 6.4, ved: 1, farge: "bla", dx: -6, dy: -6 }, { f: x => x * (x - 3) > 0 && x < 0 ? Math.log10(x * (x - 3)) : NaN, stiplet: true, farge: "oransje", navn: "lg(x(x − 3))", navnX: -2.6, ved: 1, dx: 6, dy: -16 }, { f: () => 1, stiplet: true, farge: "graa" }], punkt: [{ x: 5, y: 1, navn: "x = 5", dx: 20, dy: 20 }, { x: -2, y: 1, hul: true, farge: "oransje" }] }), t: D`Den blå kurven finnes bare for $x>3$. Uttrykket $\lg(x(x-3))$ finnes også for negative $x$ (stiplet), og det er der den falske løsningen $x=-2$ kommer fra.` },
      D`Hvorfor dukker det opp en falsk løsning når alle stegene så riktige ut? Fordi ett av stegene bare går én vei. Er $\lg(x)+\lg(x-3)=1$, så *må* $\lg(x(x-3))=1$. Men det motsatte er ikke sikkert: $x=-2$ gjør produktet $x(x-3)$ positivt, selv om begge faktorene er negative. Vi har fått med et tall som passer i den nye likningen, men ikke i den gamle. Det samme skjer når du opphøyer begge sider av en likning i andre: Fra $x=3$ får du $x^2=9$, og den har også løsningen $-3$. I kapittel 9 får du symboler for dette, $\Rightarrow$ og $\Leftrightarrow$. Foreløpig holder det å vite at **kontrollen er en del av løsningen**, ikke pynt.`,
      { eks: D`Løs likningen $2\ln(x)=\ln(x+6)$.`, navn: "Logaritme på begge sider", los: [
        D`Krav: $x>0$. (Da er $x+6$ også positiv.)`,
        D`$2\ln(x)=\ln(x^2)$, så likningen er $\ln(x^2)=\ln(x+6)$. To logaritmer er like bare når tallene inni er like: $x^2=x+6$.`,
        D`$x^2-x-6=0$ gir $x=3$ eller $x=-2$. Bare $x=3$ oppfyller kravet.`] },
      { feil: D`$\ln(x)=\ln(2x)-\ln(5)$ betyr $x=2x-5$.`, rett: D`Du kan ikke «stryke ln» ledd for ledd. Samle høyre side først: $\ln(2x)-\ln(5)=\ln\left(\frac{2x}{5}\right)$. Likningen blir $x=\frac{2x}{5}$, som bare har løsningen $x=0$. Men $\ln(0)$ finnes ikke, så likningen har ingen løsning.` },
      { eks: D`Løs likningen $(\ln x)^2-\ln x-6=0$.`, navn: "Bytt ut logaritmen", los: [
        D`Sett $u=\ln x$. Da er $u^2-u-6=0$, som gir $u=3$ eller $u=-2$.`,
        D`$\ln x=3$ gir $x=e^3\approx 20,1$, og $\ln x=-2$ gir $x=e^{-2}\approx 0,135$.`,
        D`Begge er positive, så begge er løsninger. At *logaritmen* er negativ, er helt greit. Det er tallet inni som må være positivt.`] },
      D`### Hvilken metode passer?
      Se etter hvor mange logaritmer det er. Er det *én*, får du den alene og bruker definisjonen. Er det *flere av første grad*, samler du dem til én med logaritmesetningene. Er det en logaritme *i andre*, setter du $u$ for logaritmen og løser en andregradslikning. Og står det logaritmer på begge sider og ingenting annet, kan du sette tallene inni lik hverandre, for to ulike tall har aldri samme logaritme.`,
      { tenk: D`Hva er forskjellen på $(\ln x)^2$ og $\ln(x^2)$?`, svar: D`I den første opphøyer du logaritmen i andre. I den andre opphøyer du $x$, og da er $\ln(x^2)=2\ln(x)$ når $x>0$. For $x=e^3$ er de $9$ og $6$.` }
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Løs likningene.", D`$\lg(x)=2$`, D`$\ln(x)=0$`, D`$\lg(x)=-1$`, D`$3\ln(x)=6$`), svar: svar(D`$x=100$`, D`$x=1$`, D`$x=0,1$`, D`$x=e^2$`) },
      { grad: 2, sp: UTEN + abc("Løs likningene.", D`$2\lg(x)+1=7$`, D`$\ln(x-4)=0$`, D`$\lg(2x)=3$`), svar: svar(D`$\lg(x)=3$, så $x=1000$`, D`$x-4=1$, så $x=5$`, D`$2x=1000$, så $x=500$`) },
      { grad: 3, sp: UTEN + D`Løs likningen $\lg(x)+\lg(x+15)=2$.`, svar: D`$x^2+15x-100=0$ gir $x=5$ eller $x=-20$. Krav: $x>0$. Løsningen er $x=5$.` },
      { grad: 3, sp: UTEN + D`Løs likningen $\ln(x+2)-\ln(x)=\ln(3)$.`, svar: D`$\ln\left(\frac{x+2}{x}\right)=\ln(3)$ gir $x+2=3x$ og $x=1$. Kravet $x>0$ er oppfylt.` },
      { grad: 4, sp: UTEN + D`Løs likningen $(\lg x)^2+\lg(x^3)=4$ for $x>0$.`, svar: D`$u=\lg x$ gir $u^2+3u-4=0$, altså $u=1$ eller $u=-4$. $x=10$ eller $x=0,0001$.` },
      { grad: 4, sp: MED + D`Et språkkurs regner med at en deltaker husker $H(t)=90-18\ln(t+1)$ prosent av ordene $t$ uker etter kurset. Når husker deltakeren halvparten av ordene? Hva sier modellen etter tre år (156 uker), og hva viser det?`, svar: D`$90-18\ln(t+1)=50$ gir $\ln(t+1)=\frac{40}{18}$ og $t=e^{2,222}-1\approx 8,2$ uker. Etter 156 uker er $H\approx 90-18\cdot 5,056=-1,0$ prosent. En negativ prosent er umulig, så modellen kan ikke brukes så langt fram.` },
      { grad: 5, sp: UTEN + D`Lag en logaritmelikning som gir to kandidater når du regner, men der bare $x=4$ er en løsning. Forklar hvordan du tenkte.`, svar: D`For eksempel $\lg(x)+\lg(x-3)=\lg(4)$. Den gir $x^2-3x-4=0$ med $x=4$ og $x=-1$, og kravet $x>3$ stryker $x=-1$. Tanken: Velg en andregradslikning $(x-4)(x+1)=0$, og del $x^2-3x$ i to faktorer som begge er negative for $x=-1$.` }
    ] },
/* ---------------------------------------------------------------- 1F */
  { navn: "Skritt som ganger", ferd: ["m12-logaritmer-bruk"], antall: [0, 0, 1, 1, 0], inn: [
      D`Ett bord i samtale lager omtrent 58 desibel midt i lokalet. Lørdag kveld er det sju bord. Blir det da $7\cdot 58=406$ desibel? Heldigvis ikke. Et jetfly som tar av like ved, er på rundt 140. Desibel er en skala der hvert skritt betyr å *gange*, og slike skalaer har egne regneregler.

      Vi bruker dem når størrelsene spenner over så mange tierpotenser at vanlige tall blir ubrukelige. Den svakeste lyden et menneske hører, har intensiteten $I_0=10^{-12}$ watt per kvadratmeter. En lyd som gjør vondt, er omkring tusen milliarder ganger sterkere.`,
      { regel: D`**Lydnivå** i desibel: $L=10\cdot\lg\left(\frac{I}{10^{-12}}\right)$

        **Surhet:** $\text{pH}=-\lg(c)$, der $c$ er konsentrasjonen av hydrogenioner i mol per liter

        Ganges det målte med 10, går lydnivået *opp* med 10, og pH går *ned* med 1.`, navn: "To logaritmiske skalaer" },
      { eks: "Hvor høyt blir det når sju bord lager like mye lyd hver, 58 dB?", navn: "Lørdag på Siste brikke", los: [
        D`Intensitetene kan legges sammen, men det kan ikke desibelene. Sju bord gir $7I$.`,
        D`$L=10\lg\left(\frac{7I}{I_0}\right)$ $=10\lg\left(\frac{I}{I_0}\right)+10\lg(7)$ $=58+8,45\approx 66,5$ dB`,
        D`Produktregelen gjør jobben: Å gange intensiteten med 7 er å *legge til* $10\lg(7)$ desibel. Dobbelt så mye lyd gir $10\lg(2)\approx 3$ dB mer, uansett hvor høyt det var fra før.`] },
      { eks: "Svart kaffe har pH rundt 5, og sitronsaft rundt 2. Hvor mange ganger surere er sitronsaften?", navn: "Et forhold, ikke en forskjell", los: [
        D`Fra definisjonen er $c=10^{-\text{pH}}$. Kaffe: $10^{-5}$. Sitronsaft: $10^{-2}$.`,
        D`Forholdet er $\frac{10^{-2}}{10^{-5}}=10^{3}=1000$. Det er tusen ganger så høy konsentrasjon av hydrogenioner i sitronsaften.`] },
      { feil: "80 desibel er dobbelt så mye lyd som 40 desibel.", rett: D`40 dB forskjell er *fire* tierskritt, altså $10^4=10\,000$ ganger så høy intensitet. Kravet på norske arbeidsplasser viser hvor bratt det er: Den som er utsatt for støy hele arbeidsdagen, skal ikke ligge over 85 dB i snitt. Hver gang nivået øker med 3 dB, er halve tida nok til å få like mye lydenergi inn i øret.` },
      D`### En akse som ganger
      Samme idé kan brukes på en graf. På en **logaritmisk akse** betyr like store avstander like mange *ganger*. Her er folketallet i Norge fra 1735 til 2026. Hver linje oppover er det dobbelte av den under.`,
      { f: (() => { const P = [[1735, 616109], [1750, 641980], [1769, 739180], [1800, 881499], [1825, 1035345], [1850, 1384149], [1875, 1796752], [1900, 2217971], [1925, 2738298], [1950, 3249954], [1975, 3997525], [2000, 4478497], [2026, 5627400]], b = 420, h = 266, X = a => 74 + (a - 1735) / 291 * (b - 92), Y = n => h - 34 - Math.log2(n / 500000) * 56; let s = ""; [500000, 1e6, 2e6, 4e6, 8e6].forEach(n => { s += `<path d="M74 ${n1(Y(n))}H${b - 6}" stroke="${FARGE.ink}" stroke-width="1" opacity=".3"/>` + F.tx(68, Y(n) + 5, n < 1e6 ? "500 000" : tall(n / 1e6) + " mill.", { s: 14, a: "end", v: 600 }); }); [1750, 1800, 1850, 1900, 1950, 2000].forEach(a => { s += `<path d="M${n1(X(a))} ${h - 34}V8" stroke="${FARGE.ink}" stroke-width=".8" opacity=".16"/>` + F.tx(X(a), h - 14, String(a), { s: 14, v: 600 }); }); s += F.linje(74, h - 34, 74, 6, { b: 2, pil: true }) + `<path d="M${P.map(q => n1(X(q[0])) + " " + n1(Y(q[1]))).join("L")}" fill="none" stroke="${FARGE.bla}" stroke-width="2.6"/>` + P.map(q => `<circle cx="${n1(X(q[0]))}" cy="${n1(Y(q[1]))}" r="4.4" fill="${FARGE.bla}" stroke="var(--kort)"/>`).join(""); return F.svg(b, h, s, { alt: "Folketallet i Norge på en logaritmisk akse", maks: 480 }); })(), t: "Folketallet i Norge med logaritmisk akse. Kilde: SSB, tabell 05803." },
      D`Hvorfor er dette nyttig? Er veksten eksponentiell, $N=N_0\cdot a^t$, så er $\lg(N)=\lg(N_0)+t\cdot\lg(a)$. Det er en *rett linje* i $t$, med stigningstallet $\lg(a)$. På en logaritmisk akse betyr rett linje altså fast prosentvis vekst, og jo brattere linja er, desto høyere er prosenten.

      I figuren er linja slakest i starten. Fra 1735 til 1800 vokste folketallet med 0,55 prosent i året. Mellom 1825 og 1925 er kurven nesten rett, og veksten var 0,98 prosent i året, selv om hundretusener utvandret til Amerika. Fra 1950 til 2026 har den vært 0,72 prosent. På en vanlig akse ville de siste årene sett brattest ut, for i de siste tiårene har det kommet til flest *mennesker* i året.`,
      { feil: "Kurven på den logaritmiske aksen er nesten rett, så folketallet øker med like mange mennesker hvert år.", rett: "Rett linje på en logaritmisk akse betyr like mange *prosent* hvert år. Antallet mennesker øker mer og mer. Se alltid på tallene langs aksen før du tolker en graf i en avis: Er avstanden fra 1 til 2 like stor som fra 2 til 4, er aksen logaritmisk." },
      { tenk: D`Hvor er null på en logaritmisk akse?`, svar: "Den finnes ikke. Går du nedover, halveres tallet for hvert skritt, og du kommer aldri til null. Derfor kan en logaritmisk akse ikke brukes for størrelser som kan være null eller negative, som et overskudd." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`En lyd har intensiteten $10^{-5}$ watt per kvadratmeter. Hva er lydnivået?`, svar: D`$L=10\lg\left(\frac{10^{-5}}{10^{-12}}\right)=10\cdot 7=70$ dB` },
      { grad: 1, sp: UTEN + abc(D`Hvor mange ganger sterkere er lyden når nivået øker med`, "10 dB?", "20 dB?", "50 dB?"), svar: svar("10 ganger", "100 ganger", "100 000 ganger") },
      { grad: 2, sp: UTEN + D`En løsning har $c=10^{-3}$ mol per liter, og en annen har $c=10^{-8}$. Finn pH i begge. Hvilken er surest?`, svar: "pH 3 og pH 8. Den med pH 3 er surest, for den har høyest konsentrasjon." },
      { grad: 2, sp: MED + D`Ett kopieringsapparat gir 52 dB. Hvor høyt er det når fem like apparater går samtidig?`, svar: D`$52+10\lg(5)\approx 59$ dB` },
      { grad: 3, sp: MED + D`Naboen over kafeen klager når lydnivået er over 70 dB. Hvor mange bord à 58 dB kan det være i samtale samtidig før grensen er nådd?`, svar: D`$58+10\lg(n)\leq 70$ gir $\lg(n)\leq 1,2$ og $n\leq 10^{1,2}\approx 15,8$. Høyst 15 bord.` },
      { grad: 4, sp: D`En avis viser antall brukere av en ny betalingstjeneste på logaritmisk akse. Kurven er bratt det første året og slakere det andre, men den stiger hele tida. Overskriften er «Veksten har stoppet opp». Skriv tre setninger der du forklarer hva grafen egentlig viser.`, svar: D`For eksempel: Kurven stiger fortsatt, så tjenesten får flere brukere. At den er slakere, betyr at den *prosentvise* veksten er lavere enn det første året. Antallet nye brukere kan likevel være høyere enn før, for en mindre prosent av et mye større tall kan være flere mennesker.` },
      { grad: 5, sp: MED + D`Folketallet i en by er 12 000, 15 600 og 20 280 med ti års mellomrom. Vis at veksten er eksponentiell, både med forholdstall og med logaritmer. Hva blir stigningstallet per år når $\lg(N)$ tegnes mot tida?`, svar: D`$\frac{15\,600}{12\,000}=\frac{20\,280}{15\,600}=1,3$. Logaritmene er 4,0792, 4,1931 og 4,3071, som øker like mye hver gang (0,1139). Per år er stigningstallet $0,01139=\lg(a)$, så $a\approx 1,0266$: 2,7 prosent i året.` }
    ] },
/* ---------------------------------------------------------------- 1G */
  { navn: "Test deg selv", km: "KM3122", inn: [
      D`I dette kapitlet har du egentlig bare hatt én likning: $K_0\cdot a^n=K$. Fire tall inngår, og alt avhenger av hvilket av dem du mangler. Se etter det før du velger metode. De fleste feilene på en prøve kommer ikke av at eleven ikke kan regne, men av at hen begynte på feil av de fire. Bruk ti sekunder på å skrive opp hva du vet, og sett et spørsmålstegn ved det du ikke vet. Pass også på at tida og renta hører sammen: Er renta per måned, må du telle måneder.`,
      { tab: [["Ukjent", "Spørsmålet kan være", "Metode"], [D`$K$`, "Hvor mye er gjelda om 15 måneder?", "Regn ut potensen"], [D`$K_0$`, "Hva må jeg sette inn nå?", "Del på potensen"], [D`$a$`, "Hvor mange prosent i året?", D`Ta rot: opphøy i $\frac{1}{n}$`], [D`$n$`, "Når er den doblet?", "Ta logaritmen"]], t: "Samme likning, fire metoder" },
      { eks: "Kasim vil at de skal ha 60 000 kr til nye spill om 3 år. Kontoen gir 3,8 prosent rente. Hvor mye må de sette inn nå? Og hvor lenge måtte de ventet hvis de bare hadde 45 000 kr å sette inn?", navn: "To av de fire", los: [
        D`Først er $K_0$ ukjent: $K_0\cdot 1,038^3=60\,000$ gir $K_0=\frac{60\,000}{1,038^3}\approx 53\,649$ kr.`,
        D`Så er $n$ ukjent: $45\,000\cdot 1,038^n=60\,000$ gir $n=\frac{\lg\left(\frac{4}{3}\right)}{\lg(1,038)}\approx 7,71$. Renta legges til én gang i året, så de må vente i 8 år.`] },
      D`Det andre spørsmålet i tabellen, «hva må jeg sette inn nå?», er begynnelsen på noe du møter i S2. Der heter svaret *nåverdien*.

      ### Slik ser en god løsning ut
      Skriv likningen før du begynner å regne, og si hva bokstaven står for. Behold tallene nøyaktige helt til slutt, og rund av i svaret. Kontroller at svaret er rimelig: Er gjelda større enn lånet? Er tida positiv? Går verdien ned når vekstfaktoren er under 1? Avslutt med en setning som svarer på spørsmålet. $n=7,71$ er ikke et svar på «hvor mange år», men «de må vente i 8 år» er det.

      ### Tre feil som går igjen
      **Å blande ganger og pluss.** Potensregler og logaritmesetninger handler om produkter, brøker og potenser. Møter du en sum, som $2^x+2^{x+1}$ eller $\lg(x+3)$, finnes det ingen regel å slå opp. Faktoriser summen, eller la logaritmen stå.

      **Å regne prosent av feil tall.** Når du går *baklengs*, deler du på vekstfaktoren. Koster noe 750 kr etter at prisen ble satt ned med 25 prosent, kostet det $\frac{750}{0,75}=1000$ kr før. Legger du til 25 prosent av 750 i stedet, får du 937,50 kr, og det er feil.

      **Å glemme kravet i logaritmelikninger.** Skriv det øverst i løsningen, før du begynner å regne. Da slipper du å huske det når svaret plutselig ligger der.

      ### Hva du må kunne for hånd
      Uten kalkulator skal du kunne kvadrattallene til 15, de første potensene av 2, 3 og 5, og logaritmene av tierpotensene. $16^{\frac{3}{4}}$, $\lg(0,01)$ og $\ln(e^2)$ skal gå i hodet. Du skal også kunne la et svar stå som $\frac{\lg(15)}{\lg(2,5)}$. Det er et helt nøyaktig svar, og det gir full uttelling når oppgaven ikke ber om en desimal.`
    ], oppg: [
      { grad: 1, sp: UTEN + abc("Regn ut.", D`$4^{\frac{3}{2}}$`, D`$\lg(50)+\lg(2)$`, D`$\ln(e^{-2})$`, D`$2^{-1}+2^0$`), svar: svar("8", "2", D`$-2$`, D`$\frac{3}{2}$`) },
      { grad: 2, sp: UTEN + abc("Løs likningene.", D`$2\cdot 3^x=54$`, D`$\lg(x+1)=2$`, D`$e^{x-1}=5$`), svar: svar(D`$x=3$`, D`$x=99$`, D`$x=1+\ln(5)$`) },
      { grad: 2, sp: UTEN + D`Skriv $\frac{a^{\frac{1}{2}}\cdot a^{-1}}{a^{\frac{1}{4}}}$ som én potens, der $a>0$.`, svar: D`$a^{\frac{1}{2}-1-\frac{1}{4}}=a^{-\frac{3}{4}}$` },
      { grad: 3, sp: MED + D`Et par enkle VR-briller koster 1 200 kr og taper 30 prosent av verdien hvert år. Et dyrt par koster 4 000 kr og taper 45 prosent hvert år. Når er de verdt like mye?`, svar: D`$1200\cdot 0,70^t=4000\cdot 0,55^t$ gir $\left(\frac{0,70}{0,55}\right)^t=\frac{10}{3}$ og $t=\frac{\lg(3,3333)}{\lg(1,2727)}\approx 4,99$. Etter omtrent 5 år.` },
      { grad: 3, sp: UTEN + D`Løs likningen $\lg(x-1)+\lg(x+2)=1$.`, svar: D`$(x-1)(x+2)=10$ gir $x^2+x-12=0$, altså $x=3$ eller $x=-4$. Kravet er $x>1$, så $x=3$.` },
      { grad: 4, sp: MED + D`Et beløp står i $n$ år. Halvparten av tida er renta 2 prosent, og resten av tida er den 6 prosent. Blir resultatet det samme som med 4 prosent hele tida? Undersøk med $n=10$, og forklar.`, svar: D`$1,02^5\cdot 1,06^5\approx 1,4774$ og $1,04^{10}\approx 1,4802$. Nei, litt mindre. $1,02\cdot 1,06=1,0812$, mens $1,04^2=1,0816$. Med samme sum av rentene blir produktet av vekstfaktorene størst når de er like.` },
      { grad: 4, sp: UTEN + D`Vis at $\lg(4)+2\lg(5)-\lg(10)=1$ uten å bruke kalkulator.`, svar: D`$\lg(4)+\lg(25)-1=\lg(100)-1=2-1=1$` },
      { grad: 5, sp: MED + D`Lånet til kafeen vokser med 0,5 prosent per måned. Hvor mye måtte Ylva og Kasim betalt *hver måned* fra starten for at gjelda skulle stått stille på 200 000 kr? Hva skjer med gjelda på lang sikt hvis de betaler litt mindre enn det, og litt mer?`, svar: D`Renta den første måneden er $0,005\cdot 200\,000=1000$ kr. Betaler de akkurat det, er gjelda alltid 200 000. Betaler de litt mindre, vokser gjelda, og da vokser renta også, så avstanden øker fortere og fortere. Betaler de litt mer, synker gjelda, renta blir mindre, og en stadig større del av beløpet går til å senke gjelda, til den er borte.` }
    ] }
  ],
  sam: [
    D`Vekst med $p$ prosent per periode: $K_n=K_0\cdot a^n$ med vekstfaktoren $a=1+\frac{p}{100}$. Effektiv rente er vekstfaktoren for et helt år minus 1.`,
    D`$a^0=1$, $a^{-p}=\frac{1}{a^p}$ og $a^{\frac{m}{n}}=\left(\sqrt[n]{a}\right)^m$ er valgt slik at potensreglene gjelder for alle eksponenter.`,
    D`En logaritme er en eksponent: $10^{\lg(a)}=a$ og $e^{\ln(a)}=a$, for $a>0$.`,
    D`$\lg(ab)=\lg(a)+\lg(b)$, $\lg\left(\frac{a}{b}\right)=\lg(a)-\lg(b)$ og $\lg(a^p)=p\cdot\lg(a)$. Det finnes ingen regel for $\lg(a+b)$.`,
    D`Eksponentiallikninger: Få potensen alene, og ta logaritmen. Logaritmelikninger: Samle til én logaritme, bruk definisjonen, og kontroller svarene.`,
    D`På en logaritmisk skala betyr like store skritt like mange ganger. Fast prosentvis vekst blir en rett linje.`
  ],
  samf: (() => { const b = 460, h = 190; let s = ""; const bx = (x, y, w, t, f) => `<rect x="${x}" y="${y}" width="${w}" height="42" rx="4" fill="${FARGE[f]}" fill-opacity=".16" stroke="${FARGE[f]}" stroke-width="2"/>` + F.tx(x + w / 2, y + 27, t, { s: 19 }); s += bx(20, 30, 150, "10ˣ = y", "bla") + bx(290, 30, 150, "x = lg(y)", "rod") + F.linje(178, 44, 282, 44, { b: 2.4, pil: true }) + F.linje(282, 58, 178, 58, { b: 2.4, pil: true }) + F.tx(230, 34, "ta lg", { s: 15, f: "rod" }) + F.tx(230, 78, "opphøy 10 i", { s: 15, f: "bla" }); [["gange", "legge sammen"], ["dele", "trekke fra"], ["opphøye i p", "gange med p"]].forEach((q, i) => { const y = 112 + i * 27; s += F.tx(95, y, q[0], { s: 16.5, f: "bla" }) + F.linje(172, y - 6, 282, y - 6, { b: 1.6, pil: true, f: "graa" }) + F.tx(365, y, q[1], { s: 16.5, f: "rod" }); }); return F.svg(b, h, s, { alt: "Potenser og logaritmer gjør hverandre om", maks: 520 }); })()
}
]));
}
