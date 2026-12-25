/* Lærebok: Matematikk S2. Formatet står i bok/OPPSKRIFT.md. Hodet, figurhjelperne og kapittel 1 er her, og hvert av de andre kapitlene har sin egen fil (matte-s2b.js … matte-s2k.js).
   Rekkefølgen er: 1 Følger og rekker, 2 Nåverdi, sparing og lån, 3 Integralet, 4 Kostnad, inntekt og overskudd, 5 Numeriske metoder, 6 Modeller og datasett, 7 Stokastiske variabler, 8 Fordelinger og simulering,
   9 Normalfordelingen (med standardnormaltabellen), 10 Hypotesetesting, 11 Eksamen og terningen. Kapittel 1, 3, 5 og 6 er felles stoff med R2, men skrevet for S2 med egne forklaringer og eksempler.

   DEN RØDE TRÅDEN «IKKE RYDD BORT» (oppdiktet): Ylva og Kasim fra kafeen «Siste brikke» (se matte-s1.js) lager et brettspill sammen med tirsdagsgjengen, fra 1. september 2026 til høsten 2027.
   Spillet: 36 brikker i eska. Blank side (den avslitte eneren): legg én tilbake. 2–5: ta én. 6: ta tre. Den som tar den siste brikken, vinner. Resultatet av et kast er X med verdiene −1, 1 og 3.
   Boka holder tilbake svaret på hva som er galt med terningen: det står bare i kapittel 11. Det skal ikke stå i ordlista, i figurer, i fasiten eller i oppgaver før det. Alle tallene i tråden er regnet ut eller simulert med fast frø.
   Tall som må stemme: lån 100 000 kr, 0,6 % per måned, 24 terminer. K(x) = 0,1x² + 90x + 64 000, p(x) = 590 − 0,4x, 500 esker til 390 kr, overskudd 61 000 kr. En full eske veier i snitt 1240 g med standardavvik 6 g.

   FIGURHJELPERNE ligger på boka (BOKER["matte-s2"].hj) og brukes av de andre filene. Mange er de samme som i matte-s1 og matte-r2 (kopiert, for bøkene må virke hver for seg):
   graf(o, ekstra)      F.graf med navn ved siden av kurven, stiplede kurver og ekstra tegning
   areal(o, ekstra)     som graf, med skraverte flater og rektangelsummer bak grafen
   under, fortegn, intervall, stolper, fordeling   grafer med felles x-akse, fortegnslinjer, tallinje og stolpediagrammer
   klokke(o)            normalkurve med skraverte arealer. histo(l, o) er et histogram, ki(l, o) er konfidensintervaller, ztabell() er standardnormaltabellen
   tidslinje(l, o)      innskudd og betalinger på en tidslinje
   kode(linjer, {ut})   Python med linjenummer og utskrift, tabell(r) en tabell inne i et eksempel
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
// Stolpediagram for en stokastisk variabel: fordeling([[0, .25], [1, .5], …], { merk: x => x <= 2 }). Høyden er sannsynligheten, og tallet står over
const fordeling = (l, { b = 400, h = 210, merk = () => false, des = 3, xnavn = "k", tallOver = true, topp, begge, farge = "bla" } = {}) => {
  const M = topp || Math.max(...l.map(q => Math.max(q[1], q[2] || 0))), w = (b - 34) / l.length, Y = v => h - 30 - v / M * (h - 62), rund = v => tall(Math.round(v * 10 ** des) / 10 ** des);
  return F.svg(b, h, l.map(([k, v, v2], i) => { const x = 10 + i * w, bb = v2 === undefined ? w * .72 : w * .38, st = (z, xx, f) => `<rect x="${n1(xx)}" y="${n1(Y(z))}" width="${n1(bb)}" height="${n1(h - 30 - Y(z))}" fill="${FARGE[f]}" fill-opacity=".6" stroke="${FARGE.ink}" stroke-width="1.4"/>`; return st(v, x + w * .12, merk(k) ? "oransje" : farge) + (v2 === undefined ? "" : st(v2, x + w * .5, "oransje")) + (tallOver ? F.tx(x + w * (v2 === undefined ? .48 : .31), Y(v) - 5, rund(v), { s: Math.min(14.5, w * .42), v: 600 }) : "") + F.tx(x + w * .48, h - 12, typeof k === "number" ? tall(k) : k, { s: Math.min(15.5, w * .7), v: 600 }); }).join("") + F.linje(4, h - 30, b - 4, h - 30, { b: 2, pil: true }) + F.tx(b - 6, h - 38, xnavn, { s: 15, a: "end" }), { alt: "Sannsynlighetsfordeling", maks: b * 1.15 });
};
// Fasiten står i smale spalter. Lange formler deles derfor ved «=» og «≈», så linja kan brytes der. kap() gjør det med alle oppgavene i et kapittel
const lengde = f => { let t = f, u; do { u = t; t = t.replace(/\\frac\{([^{}]*)\}\{([^{}]*)\}/g, (_, a, c) => a.length > c.length ? a : c).replace(/\\(sqrt|text|overline|binom|lim)(\[[^\]]*\])?(_?)\{([^{}]*)\}/g, "$4").replace(/([_^])\{([^{}]*)\}/g, "$2"); } while (t !== u); return t.replace(/\\(lg|ln|lim)/g, "aa").replace(/\\(cdot|approx|leq|geq|to|Rightarrow|cap|cup|mid)/g, "x ").replace(/\\(left|right)/g, "").replace(/\\[,;: ]|[{}^_ ]/g, "").replace(/\\[A-Za-z]+/g, "x").length; };
const smal = (s, m = 17) => typeof s !== "string" ? s : s.replace(/(\$\$?)([^$]+)\1/g, (h, d, f) => { if (d === "$$" || /\\cases/.test(f) || lengde(f) <= m) return h; const l = [""]; let n = 0; for (const x of f.match(/\\[A-Za-z]+|\\.|[^\\]/g) || []) { if (/^[([{]$/.test(x)) n++; else if (/^[)\]}]$/.test(x)) n--; if (!n && /^(=|\\approx|\\Leftrightarrow|\\Rightarrow|\\leq|\\geq)$/.test(x) && l[l.length - 1].trim()) l.push(""); l[l.length - 1] += x; } const u = []; l.forEach(x => { if (u.length && lengde(u[u.length - 1] + x) <= m) u[u.length - 1] += x; else u.push(x); }); return u.map(x => "$" + x.trim() + "$").join(" "); });
const kap = l => (l.forEach(k => k.del.forEach(d => (d.oppg || []).forEach(o => { o.svar = smal(o.svar); }))), l);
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
// Standardnormalfordelingen: phi er tettheten og Phi arealet til venstre (rekkeutvikling, riktig på alle desimalene boka bruker)
const phi = z => Math.exp(-z * z / 2) / Math.sqrt(2 * Math.PI), Phi = z => { if (z < -6) return 0; if (z > 6) return 1; let s = z, l = z; for (let n = 1; n < 160; n++) { l *= z * z / (2 * n + 1); s += l; } return .5 + s * phi(z); };
// Normalkurve med skraverte arealer. del: [[fra, til, farge]] (null = uendelig), merk: [[x, tekst]] under aksen, tekst: [[x, høyde 0–1, tekst]]. Uten merk settes tallene på mu, mu ± sigma …
const klokke = ({ mu = 0, sigma = 1, del = [], merk, tekst = [], b = 420, h = 190, fra = 3.4, til = 3.4, xnavn = "x", flere = [], alt = "Normalfordeling med skravert areal", maks } = {}) => {
  const X = z => 14 + (z + fra) / (fra + til) * (b - 34), topp = Math.max(1, ...flere.map(q => sigma / q[1])), Y = v => h - 34 - v / phi(0) / topp * (h - 56), Z = x => (x - mu) / sigma, N = 160; let s = "";
  const kurve = (a, c, m, g) => { let p = ""; for (let i = 0; i <= N; i++) { const z = a + (c - a) * i / N, x = mu + z * sigma; p += (i ? "L" : "M") + n1(X(z)) + " " + n1(Y(phi((x - m) / g) * sigma / g)); } return p; };
  del.forEach(([p, q, f = "oransje"]) => { const a = p === null ? -fra : Math.max(-fra, Z(p)), c = q === null ? til : Math.min(til, Z(q)); s += `<path d="${kurve(a, c, mu, sigma)}L${n1(X(c))} ${n1(Y(0))}L${n1(X(a))} ${n1(Y(0))}z" fill="${FARGE[f]}" fill-opacity=".4"/>`; [p, q].forEach(v => { if (v !== null) s += F.linje(X(Z(v)), Y(0), X(Z(v)), Y(phi(Z(v))), { b: 1.6 }); }); });
  s += `<path d="${kurve(-fra, til, mu, sigma)}" fill="none" stroke="${FARGE.bla}" stroke-width="3"/>` + flere.map(([m, g, f = "oransje"]) => `<path d="${kurve(-fra, til, m, g)}" fill="none" stroke="${FARGE[f]}" stroke-width="3" stroke-dasharray="7 5"/>`).join("") + F.linje(6, Y(0), b - 4, Y(0), { b: 2, pil: true }) + tx(b - 8, Y(0) - 18, xnavn, { s: 15, a: "end" });
  (merk || [-2, -1, 0, 1, 2].map(k => [mu + k * sigma, tall(Math.round((mu + k * sigma) * 1000) / 1000)])).forEach(([x, t]) => { s += F.linje(X(Z(x)), Y(0) - 4, X(Z(x)), Y(0) + 5, { b: 1.8 }) + F.tx(X(Z(x)), Y(0) + 22, t, { s: 15, v: 600 }); });
  tekst.forEach(([x, v, t, f]) => { s += tx(X(Z(x)), Y(v * phi(0)), t, { s: 16, f: f || "ink" }); });
  return F.svg(b, h, s, { alt, maks: maks || b * 1.15 });
};
// Histogram: l er høydene i klasser med bredde w fra x0. f er en kurve i samme måleenhet, merk(x midt) farger en klasse, tall under aksen for hver steg
const histo = (l, { x0 = 0, w = 1, f, steg, b = 420, h = 200, xnavn = "x", merk = () => false, topp, linje = [], alt = "Histogram", des = 0, maks, farge = "bla", l2, ny = 40 } = {}) => {
  const n = l.length, x1 = x0 + n * w, X = x => 12 + (x - x0) / (x1 - x0) * (b - 40), M = topp || Math.max(...l, ...(l2 || [0]), ...(f ? Array.from({ length: 101 }, (_, i) => f(x0 + (x1 - x0) * i / 100)) : [0])), Y = v => h - 32 - v / M * (h - 50); let s = "";
  l.forEach((v, i) => { s += `<rect x="${n1(X(x0 + i * w))}" y="${n1(Y(v))}" width="${n1(X(x0 + w) - X(x0))}" height="${n1(h - 32 - Y(v))}" fill="${FARGE[merk(x0 + (i + .5) * w) ? "oransje" : farge]}" fill-opacity=".5" stroke="${FARGE.ink}" stroke-width="${n > 40 ? .5 : 1}"/>`; });
  if (l2) { let p = `M${n1(X(x0))} ${n1(Y(0))}`; l2.forEach((v, i) => { p += `L${n1(X(x0 + i * w))} ${n1(Y(v))}L${n1(X(x0 + (i + 1) * w))} ${n1(Y(v))}`; }); s += `<path d="${p}L${n1(X(x1))} ${n1(Y(0))}" fill="none" stroke="${FARGE.oransje}" stroke-width="2.6"/>`; }
  if (f) { let p = ""; for (let i = 0; i <= 200; i++) { const x = x0 + (x1 - x0) * i / 200; p += (i ? "L" : "M") + n1(X(x)) + " " + n1(Y(f(x))); } s += `<path d="${p}" fill="none" stroke="${FARGE.oransje}" stroke-width="3"/>`; }
  linje.forEach(([x, t, dx = 6]) => { s += `<path d="M${n1(X(x))} 8V${h - 32}" stroke="${FARGE.rod}" stroke-width="2" stroke-dasharray="6 4"/>` + tx(X(x) + dx, 20, t, { s: 15, f: "rod", a: dx < 0 ? "end" : "start" }); });
  s += F.linje(4, h - 32, b - 4, h - 32, { b: 2, pil: true }) + tx(b - 6, h - ny, xnavn, { s: 15, a: "end" }); const st = steg || w; for (let x = Math.ceil(x0 / st - 1e-9) * st; x <= x1 + 1e-9; x += st) s += F.linje(X(x), h - 36, X(x), h - 27, { b: 1.6 }) + F.tx(X(x), h - 11, tall(Math.round(x * 1000) / 1000), { s: 14, v: 600 });
  return F.svg(b, h, s, { alt, maks: maks || b * 1.15 });
};
// Betalinger på en tidslinje: l = [[tid, tekst, beløp (pluss opp, minus ned), farge]]. bue: true tegner piler tilbake til tid 0, tekst0 er teksten der
const tidslinje = (l, { fra = 0, til, navn = "år", b = 440, h = 170, topp, bue = false, tekst0 = "", steg = 1 } = {}) => {
  const T1 = til ?? Math.max(...l.map(q => q[0])), X = t => 34 + (t - fra) / (T1 - fra) * (b - 78), M = topp || Math.max(...l.map(q => Math.abs(q[2]))), ned = l.some(q => q[2] < 0), y0 = bue ? h - 52 : ned ? h * .58 : h - 34; let s = F.linje(12, y0, b - 6, y0, { b: 2, pil: true }) + F.tx(b - 6, y0 + 22, navn, { s: 14.5, a: "end" });
  for (let t = fra; t <= T1; t += steg) s += F.linje(X(t), y0 - 4, X(t), y0 + 4, { b: 1.6 }) + (l.some(q => q[0] === t && q[2] < 0) ? "" : F.tx(X(t), y0 + 21, String(t), { s: 14, v: 600 }));
  l.forEach(([t, txt, v, f]) => { const L = Math.max(8, Math.abs(v) / M * (ned ? y0 - 30 : y0 - 34)), y = v > 0 ? y0 - L : y0 + L * .8; s += F.linje(X(t), y0, X(t), y, { b: 5, f: f || (v > 0 ? "gronn" : "rod") }) + tx(X(t), v > 0 ? y - 7 : y + 17, txt, { s: 14.5 }); });
  if (bue) { l.filter(q => q[0] > fra).forEach(([t]) => { const x = X(t), a = X(fra), d = 10 + (x - a) * .12; s += `<path d="M${n1(x)} ${y0 + 26}Q${n1((x + a) / 2)} ${n1(y0 + 26 + d)} ${n1(a + 6)} ${y0 + 27}" fill="none" stroke="${FARGE.graa}" stroke-width="1.6"/>`; }); s += `<path d="M${n1(X(fra))} ${y0 + 24}l9 -2l-2 8z" fill="${FARGE.graa}"/>` + tx(X(fra), y0 - 12, tekst0, { s: 17, f: "bla" }); }
  return F.svg(b, h + (bue ? 16 : 0), s, { alt: "Tidslinje med betalinger", maks: b * 1.15 });
};
// Konfidensintervaller under hverandre: l = [[midt, feilmargin]], mu = den ekte verdien. De som bommer, blir røde
const ki = (l, { mu, fra, til, steg = 1, b = 420, xnavn = "", navn } = {}) => { const H = 30 + l.length * 13, X = x => 14 + (x - fra) / (til - fra) * (b - 34); let s = `<path d="M${n1(X(mu))} 6V${H}" stroke="${FARGE.ink}" stroke-width="1.8" stroke-dasharray="5 4"/>` + (navn ? tx(X(mu) + 7, 16, navn, { s: 15, a: "start" }) : ""); l.forEach(([m, d], i) => { const y = 28 + i * 13, f = Math.abs(m - mu) > d ? "rod" : "bla"; s += F.linje(X(m - d), y, X(m + d), y, { b: 3, f }) + `<circle cx="${n1(X(m))}" cy="${y}" r="3.4" fill="${FARGE[f]}"/>`; }); s += F.linje(6, H, b - 4, H, { b: 2, pil: true }); for (let x = Math.ceil(fra / steg) * steg; x <= til + 1e-9; x += steg) s += F.linje(X(x), H - 4, X(x), H + 5, { b: 1.6 }) + F.tx(X(x), H + 21, tall(Math.round(x * 100) / 100), { s: 14, v: 600 }); return F.svg(b, H + 28, s + (xnavn ? F.tx(b - 6, H - 8, xnavn, { s: 14.5, a: "end" }) : ""), { alt: "Konfidensintervaller", maks: b * 1.15 }); };
// Standardnormaltabellen: arealet til venstre for z, med fire desimaler
const ztabell = (fra = 0, til = 3.4) => `<div style="display:flex;flex-wrap:wrap;justify-content:center;gap:.6em 1.6em">${[0, 5].map(k => `<table class="b-tab" style="font-size:.8em;margin:0"><tr><th>z</th>${[0, 1, 2, 3, 4].map(j => `<th>0,0${j + k}</th>`).join("")}</tr>${Array.from({ length: Math.round((til - fra) * 10) + 1 }, (_, i) => { const z = fra + i / 10; return `<tr><td><b>${z.toFixed(1).replace(".", ",")}</b></td>${[0, 1, 2, 3, 4].map(j => `<td>${Phi(z + (j + k) / 100).toFixed(4).replace(".", ",")}</td>`).join("")}</tr>`; }).join("")}</table>`).join("")}</div>`;
const hj = { kap, tidslinje, fordeling, under, tabell, D: Dd, n1, tx, inni, bak, graf, areal, fortegn, intervall, kode, cas, stolper, abc, svar, UTEN, MED, phi, Phi, klokke, histo, ki, ztabell };
bok("matte-s2", { navn: "Matte S2", under: "Penger, tilfeldigheter og bevis", fag: ["matte"], trinn: 13, kurs: "S2", sett: ["matte-S2"], fro: 2, hj,
  om: D`Hvor sikker må du være før du kan si at du vet? En bank vil ha svaret i kroner, en fabrikk i gram, og en forsker i en p-verdi. Matematikken bak er den samme: Legg sammen mange små biter, og finn ut hvor mye summen kan svinge.

  Boka følger Ylva, Kasim og en gjeng ungdommer som skal lage og selge sitt eget brettspill. De låner penger, regner ut hva en eske koster, veier hundrevis av dem og får mistanke til en terning. Spillet er oppdiktet. Tallene om renter, røyking, bredbånd, fødsler og regn i Bergen er ekte.

  Når du er ferdig, kan du regne på sparing og lån, integrere, finne størst overskudd, lage modeller av datasett, bruke normalfordelingen og gjennomføre en hypotesetest uten å si mer enn du har grunnlag for. Hver del har gjennomregnede eksempler, oppgaver på fem nivåer og full fasit. Siste kapittel har et helt øvingssett til eksamen.`,
  bruk: D`Hvert delkapittel har en forklaring, gjennomregnede eksempler og oppgaver på fem nivåer. Dekk til løsningen når du kommer til et eksempel, og prøv selv først. Regn med blyant, også der boka bruker program, for på eksamen er det ingen datamaskin.

  **Hva er oppdiktet?** Kafeen Siste brikke, Ylva, Kasim, tirsdagsgjengen, spillet «Ikke rydd bort» og alle tallene om dem er oppdiktet. Det gjelder også andre personer og bedrifter uten kilde. Står det en kilde ved tallene, er de ekte. Dataene fra spillkveldene er laget med en datamaskin, slik at de oppfører seg som ekte målinger.

  Fortellingen går gjennom hele boka og har et spørsmål som ikke blir besvart før i siste kapittel. Du kan bruke kapitlene hver for seg, men begynn med kapittel 1 før kapittel 2, med kapittel 3 før kapittel 4 og 8, og med kapittel 7, 8 og 9 før kapittel 10. Du trenger ikke å ha lest læreboka for S1.

  Svarene står i fasiten bakerst. Kommer du til et annet svar, er det som regel ett steg i forklaringen som mangler: Gå tilbake og finn det. På skuff.no/skolen finner du flere oppgaver til hvert delkapittel.`,
  ord: {
    "alternativ hypotese": D`$H_1$, påstanden vi er ute etter å finne støtte for i en hypotesetest.`,
    annuitetslån: "Et lån der terminbeløpet er like stort hver gang.",
    antiderivert: D`$F$ er en antiderivert til $f$ når $F'(x)=f(x)$.`,
    "aritmetisk følge": D`En følge der differansen $d$ mellom et ledd og det forrige alltid er den samme.`,
    avdrag: "Den delen av en betaling som gjør lånet mindre.",
    "bestemt integral": D`$\int_a^b f(x)\,dx$, grenseverdien til summer av smale rektangler. Et tall, ikke en funksjon.`,
    bæreevne: "Verdien en logistisk modell nærmer seg når tiden går.",
    "effektiv rente": "Renten per år når renters rente og gebyrer er regnet med.",
    enhetskostnad: D`Samlet kostnad delt på antall enheter, $\frac{K(x)}{x}$.`,
    "feil av type I": "Å forkaste en nullhypotese som er sann. Falsk alarm.",
    "feil av type II": "Å beholde en nullhypotese som er gal. En oversett forskjell.",
    feilmargin: "Halve bredden av et konfidensintervall.",
    forventningsverdi: D`$E(X)$ eller $\mu$, det en stokastisk variabel blir i snitt i det lange løp.`,
    fundamentalteoremet: D`Setningen som knytter integrasjon og derivasjon sammen: $\int_a^b f(x)\,dx=F(b)-F(a)$ når $F'=f$ og $f$ er kontinuerlig.`,
    "geometrisk følge": D`En følge der hvert ledd er det forrige ganget med samme tall, kvotienten $k$.`,
    grenseinntekt: D`$I'(x)$, omtrent hva én solgt enhet til gir i økt inntekt.`,
    grensekostnad: D`$K'(x)$, omtrent hva én produsert enhet til koster.`,
    gyldighetsområde: "Verdiene av den uavhengige variabelen der vi har grunn til å stole på en modell.",
    halveringsmetoden: "En metode som finner et nullpunkt ved å halvere et intervall om og om igjen.",
    konfidensintervall: "Et intervall laget med en metode som treffer den ekte verdien i en bestemt andel av utvalgene, for eksempel 95 %.",
    kontinuitetskorreksjon: D`Å flytte grensen en halv når en diskret fordeling med hele tall erstattes av normalfordelingen.`,
    konvergensområde: D`De verdiene av $x$ som gjør at en rekke konvergerer.`,
    konvergere: "En rekke konvergerer når delsummene nærmer seg ett bestemt tall. Tallet er summen av rekken.",
    kvotient: D`I en geometrisk følge er kvotienten $k=\frac{a_{n+1}}{a_n}$.`,
    "logistisk vekst": "Vekst som først ligner på eksponentiell vekst, og så bremser når den nærmer seg en øvre grense.",
    "Newtons metode": D`Finner nullpunkter ved å følge tangenten til $x$-aksen om og om igjen: $x_{n+1}=x_n-\frac{f(x_n)}{f'(x_n)}$.`,
    normalfordeling: D`En klokkeformet, symmetrisk fordeling som er bestemt av forventningsverdien $\mu$ og standardavviket $\sigma$.`,
    nullhypotese: D`$H_0$, påstanden vi regner som sann mens vi undersøker hvor godt dataene passer med den.`,
    nåverdi: "Det en framtidig betaling er verdt i dag, med en bestemt rente.",
    "p-hacking": "Å prøve mange tester, grupper eller grenser og bare fortelle om dem som slo ut.",
    "p-verdi": D`Sannsynligheten for et resultat som er minst så langt fra nullhypotesen som det vi fikk, gitt at nullhypotesen er sann.`,
    rekke: "Summen av leddene i en følge.",
    "rekursiv formel": "En formel som regner ut et ledd fra det eller de forrige.",
    residual: "Forskjellen mellom en målt verdi og det modellen gir.",
    sentralgrensesetningen: "Summen og gjennomsnittet av mange uavhengige variabler med samme fordeling er tilnærmet normalfordelt.",
    serielån: "Et lån der avdraget er like stort hver gang.",
    signifikansnivå: "Den største sannsynligheten for falsk alarm vi godtar i en test. Bestemmes før vi ser dataene.",
    standardavvik: D`$\sigma$, kvadratroten av variansen. Et mål på hvor langt fra forventningsverdien verdiene pleier å ligge.`,
    "standard\u00adnormalfordelingen": D`Normalfordelingen med $\mu=0$ og $\sigma=1$. Den står i tabellen i 9A.`,
    "stokastisk variabel": "Et tall som bestemmes av et tilfeldig forsøk.",
    styrke: "Sannsynligheten for at en test forkaster nullhypotesen når en bestemt annen verdi er den riktige.",
    terminbeløp: "Det du betaler på et lån hver gang: avdrag pluss renter.",
    tetthetsfunksjon: "En funksjon der arealet under grafen er sannsynlighet.",
    varians: D`$\text{Var}(X)$, forventningsverdien til det kvadrerte avviket fra $\mu$.`,
    "z-verdi": D`Hvor mange standardavvik en verdi ligger fra forventningsverdien.`
  }
}, () => kap([
/* ================================================================ 1 */
{ navn: "Følger og rekker", laer: [
    "Kjenne igjen aritmetiske og geometriske følger, og finne et hvilket som helst ledd",
    "Regne ut summen av en rekke, og forklare hvorfor formlene virker",
    "Lese og skrive summer med summetegn, og bruke triks på rekker som ikke passer i noen formel",
    "Avgjøre når uendelig mange ledd har en endelig sum",
    "Sette opp en rekursiv formel for en virkelig situasjon og la et program regne den ut"],
  inn: [
    D`Tirsdag 1. september 2026 satt Ylva alene ved vindusbordet og stirret på lokket til en skoeske. Noen hadde tegnet ruter på innsiden med blå penn. I rutene sto et tårn uten hest, en gul bonde, en liten plastku og en terning der eneren var slitt bort, så den ene siden var blank.

    Kafeen heter **Siste brikke**. Ylva og Kasim åpnet den for nøyaktig ett år siden i en nedlagt skobutikk: 300 brettspill i hyllene, 45 kroner timen, kaffe ved siden av. Det første året holdt på å bli det siste. På kontoen står det 96 550 kroner, og til banken skylder de 215 537. Ylva fører regnskapet og vil vite det verste først. Kasim kan reglene til alle de 300 spillene og tror på folk og på neste måned.

    Klokka to kom tirsdagsgjengen. Det er ti stykker, litt flere når det regner, og de sitter gratis hver tirsdag utenom sommerferien. De satte seg rundt lokket og fortsatte der de slapp i forrige uke. «Hva er reglene?» sa Ylva. Hun fikk fire svar. En halv time senere hadde hun skrevet dem ned på en kassarull:`,
    { regel: D`Legg 36 løse brikker i en eske. Kast terningen etter tur.

      - **Blank:** Legg én brikke tilbake i esken.
      - **To, tre, fire eller fem:** Ta én brikke, og sett den på brettet.
      - **Sekser:** Ta tre.

      Den som tar den siste brikken, vinner.`, navn: "Ikke rydd bort" },
    D`Navnet tok de fra lappen gjengen pleier å legge ved siden av brettet når de går hjem.

    «Dette kan vi selge», sa Kasim da han hadde tapt to ganger. «Hva koster det å finne ut om det stemmer?» sa Ylva. Slik begynte det. Boka følger spillet fra kassarullen til det står i butikken, med lån, trykkeri, priser og 500 esker som skal veies. Underveis dukker det samme spørsmålet opp i stadig nye former: **Hvor sikker må du være før du kan si at du vet?**

    Kafeen, menneskene og spillet er oppdiktet. Regnestykkene er det ikke.`
  ],
  del: [
/* ---------------------------------------------------------------- 1A */
  { navn: "Samme tillegg hver gang", ferd: ["m13-aritmetiske"], antall: [1, 2, 2, 0, 1], inn: [
      D`Kasim setter en syltekrukke bak disken. På den skriver han «Spillet». Den første måneden legger han 500 kroner i den, og hver måned etterpå 75 kroner mer enn måneden før: 500, 575, 650, 725 og så videre. Ylva lurer på to ting. Hvor mye skal han legge i den tolvte måneden? Og hvor mye er det i krukka da?

      Tall i en bestemt rekkefølge kalles en **følge**. Hvert tall er et **ledd**, og vi skriver $a_1, a_2, a_3, \ldots$ der den lille indeksen sier hvilket nummer leddet har. Kasims følge er **aritmetisk**: Forskjellen mellom et ledd og det forrige er alltid den samme. Den kalles **differansen** $d$, og her er $d=75$.

      For å komme fra den første til den tolvte måneden må du legge til 75 kroner *elleve* ganger, ikke tolv. Mellom tolv gjerdestolper er det elleve mellomrom. Derfor blir $a_{12}=500+11\cdot 75=1325$.`,
      { regel: D`En følge er **aritmetisk** når $a_{n+1}-a_n=d$ for alle $n$. Da er ledd nummer $n$

        $$a_n=a_1+(n-1)\cdot d$$`, navn: "Aritmetisk følge" },
      D`Legger du sammen leddene, får du en **rekke**: $500+575+650+\ldots+1325$. En følge er altså en liste, og en rekke er et regnestykke. Summen av de $n$ første leddene kaller vi $S_n$.

      Tolv tall kan du legge sammen med en kalkulator. Med hundre ledd blir det kjedelig, og med $n$ ledd er det umulig. Trikset er å se på rekken to ganger. Skriv den én gang forlengs og én gang baklengs, og legg sammen loddrett. Første par er $a_1+a_n$. I det neste paret har det øverste tallet vokst med $d$ og det nederste minket med $d$, så summen er den samme. Slik fortsetter det: Alle de $n$ parene er like store.`,
      { f: (() => { const l = Array.from({ length: 12 }, (_, i) => 500 + 75 * i), b = 420, w = 32; return F.svg(b, 200, l.map((v, i) => { const x = 18 + i * w, H = v / 1825 * 150; return `<rect x="${x}" y="${n1(168 - H)}" width="${w - 4}" height="${n1(H)}" fill="${FARGE.bla}" fill-opacity=".45" stroke="${FARGE.ink}" stroke-width="1.2"/><rect x="${x}" y="${n1(18)}" width="${w - 4}" height="${n1(150 - H)}" fill="${FARGE.oransje}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="1.2"/>` + F.tx(x + 14, 187, String(i + 1), { s: 14, v: 600 }); }).join("") + F.linje(8, 168, 412, 168, { b: 2 }), { alt: "To like rekker stablet oppå hverandre, den ene snudd", maks: 480 }); })(), t: D`Blå søyler: Det Kasim legger i krukka hver måned. Oransje: de samme beløpene baklengs. Hvert par er $500+1325=1825$ kroner høyt.` },
      { regel: D`Summen av de $n$ første leddene i en aritmetisk følge er

        $$S_n=\frac{n\cdot(a_1+a_n)}{2}$$`, navn: "Aritmetisk rekke" },
      D`**Bevis.** Skriv summen to ganger, den andre baklengs:

      $$S_n=a_1+(a_1+d)+\ldots+(a_n-d)+a_n$$

      $$S_n=a_n+(a_n-d)+\ldots+(a_1+d)+a_1$$

      Legg sammen ledd for ledd. Hvert av de $n$ parene blir $a_1+a_n$, så $2S_n=n\cdot(a_1+a_n)$. Del på 2. Les formelen som «antall ledd ganger gjennomsnittet av det første og det siste». Da er den vanskelig å glemme.

      I krukka er det etter tolv måneder $\frac{12\cdot(500+1325)}{2}=10\,950$ kroner. «Det holder til esker», sier Kasim. «Uten noe i», sier Ylva.`,
      { eks: D`I en aritmetisk følge er $a_4=31$ og $a_{10}=73$. Finn $a_1$, $d$ og summen av de 20 første leddene.`, navn: "To ledd er nok", los: [
        D`Fra ledd 4 til ledd 10 er det seks steg: $6d=73-31=42$, så $d=7$.`,
        D`Vi går tre steg tilbake fra ledd 4: $a_1=31-3\cdot 7=10$.`,
        D`$a_{20}=10+19\cdot 7=143$`,
        D`$S_{20}=\frac{20\cdot(10+143)}{2}=1530$`] },
      { eks: "En nettside for brettspill får 18 nye medlemmer den første uka, og så to flere hver uke enn uka før. Når passerer medlemstallet 500?", navn: "Hvor mange uker?", los: [
        D`Her er $n$ den ukjente: $a_1=18$, $d=2$ og $a_n=18+(n-1)\cdot 2=2n+16$.`,
        D`$S_n=\frac{n(18+2n+16)}{2}=\frac{n(2n+34)}{2}=n^2+17n$`,
        D`Vi løser $n^2+17n=500$ med abc-formelen: $n=\frac{-17\pm\sqrt{289+2000}}{2}$. Den positive løsningen er $n\approx 15,4$.`,
        D`Etter 15 uker er det $225+255=480$ medlemmer, og etter 16 uker $256+272=528$. De passerer 500 i løpet av **uke 16**. Kontrollen er verdt et halvt minutt, for her skal avrundingen gå oppover, også når desimalen er liten.`] },
      D`En følge kan også være beskrevet **rekursivt**: Du får det første leddet og en regel for å komme til det neste. Kasims følge er $a_1=500$ og $a_{n+1}=a_n+75$. Den regelen er lett å følge, men du må gjennom alle leddene for å nå fram til det hundrede. Formelen $a_n=500+75(n-1)=75n+425$ er **eksplisitt**. Den hopper rett dit du vil. Legg merke til at $a_n$ er en lineær funksjon av $n$ med stigningstallet $d$. En aritmetisk følge er en rett linje der bare de hele tallene er med.`,
      { feil: D`$a_{12}=500+12\cdot 75$`, rett: D`$a_{12}=500+11\cdot 75$. Det første leddet har allerede fått startverdien, så det skal legges til $n-1$ ganger. Sjekk alltid formelen med $n=1$.` }
    ], oppg: [
      { grad: 1, sp: abc("Er følgen aritmetisk? Finn i så fall $d$.", D`$4, 11, 18, 25, \ldots$`, D`$3, 6, 12, 24, \ldots$`, D`$20, 17, 14, 11, \ldots$`), svar: svar(D`Ja, $d=7$.`, D`Nei. Forskjellene er 3, 6 og 12.`, D`Ja, $d=-3$.`) },
      { grad: 2, sp: UTEN + D`Finn $a_{15}$ og $S_{15}$ når $a_1=6$ og $d=4$.`, svar: D`$a_{15}=6+14\cdot 4=62$ og $S_{15}=\frac{15\cdot(6+62)}{2}=510$` },
      { grad: 3, sp: D`Regn ut summen av alle de tresifrede tallene som kan deles på 7.`, svar: D`Det første er 105 og det siste 994. Antallet er $\frac{994-105}{7}+1=128$, og summen er $\frac{128\cdot(105+994)}{2}=70\,336$.` },
      { grad: 4, sp: abc("Ylva vil heller ha en krukke der de legger inn like mye mindre hver måned: 1500 kroner den første måneden og så 80 kroner mindre for hver måned.", "Hvor mye legger de inn den tolvte måneden?", "Etter hvor mange måneder er det for første gang mer enn 10 950 kroner i krukka?", "Hva skjer med formelen etter måned 19? Er det en feil i matematikken?"), svar: svar(D`$1500-11\cdot 80=620$ kr`, D`$S_n=\frac{n(3000-80(n-1))}{2}=1540n-40n^2$. $S_9=10\,620$ og $S_{10}=11\,400$, så etter ti måneder.`, D`$a_{19}=60$ og $a_{20}=-20$. Formelen sier at de skal ta penger ut. Matematikken er riktig, men modellen gjelder ikke lenger.`) },
      { grad: 5, sp: D`Vis at i enhver aritmetisk følge er $a_n$ gjennomsnittet av naboene: $a_n=\frac{a_{n-1}+a_{n+1}}{2}$. Gjelder det motsatte? Hvis hvert ledd er gjennomsnittet av naboene sine, må følgen da være aritmetisk?`, svar: D`$a_{n-1}=a_n-d$ og $a_{n+1}=a_n+d$, så summen er $2a_n$. Ja: Av $2a_n=a_{n-1}+a_{n+1}$ følger $a_n-a_{n-1}=a_{n+1}-a_n$. Differansen er altså den samme for alle nabopar.` }
    ] },
/* ---------------------------------------------------------------- 1B */
  { navn: "Samme faktor hver gang", ferd: ["m13-geometriske"], antall: [1, 2, 2, 1, 1], inn: [
      D`Kasim filmer gjengen mens de spiller, og legger ut femten sekunder av det. Første dag får videoen 40 visninger. Dagen etter får den 30 prosent flere, og slik fortsetter det. Etter fire dager ligner det ikke lenger på krukka: 40, 52, 67,6, 87,9. Tillegget er større for hver dag, men **faktoren** er den samme. Hver dag ganger vi med 1,3.

      En slik følge er **geometrisk**, og faktoren kalles **kvotienten** $k$. Du finner den ved å dele et ledd på det forrige. Fra dag 1 til dag 10 er det ni steg, så $a_{10}=40\cdot 1,3^9\approx 424$.`,
      { regel: D`En følge er **geometrisk** når $\frac{a_{n+1}}{a_n}=k$ for alle $n$. Da er ledd nummer $n$

        $$a_n=a_1\cdot k^{n-1}$$`, navn: "Geometrisk følge" },
      { f: graf({ x: [0, 11], y: [0, 480], steg: 1, stegY: 100, h: 230, b: 400, xnavn: "dag", ynavn: "visninger", f: [{ f: x => 40 * 1.3 ** (x - 1), fra: 1, til: 10.3, stiplet: true, farge: "graa" }, { f: x => 40 + 12 * (x - 1), fra: 1, til: 10.6, stiplet: true, farge: "graa" }], punkt: [...Array.from({ length: 10 }, (_, i) => ({ x: i + 1, y: 40 * 1.3 ** i, farge: "bla" })), ...Array.from({ length: 10 }, (_, i) => ({ x: i + 1, y: 40 + 12 * i, farge: "oransje" }))] }), t: D`Blått: 30 prosent flere hver dag. Oransje: 12 flere hver dag. De to følgene starter likt, og de tre første dagene er det knapt forskjell.` },
      D`Hvor mange har sett videoen til sammen etter ti dager? Å snu rekken virker ikke her, for parene blir ikke like store. Vi trenger et annet triks. Skriv opp summen, og gang den med $k$. Da får du nesten den samme rekken, bare flyttet ett hakk:

      $$S_n=a_1+a_1k+a_1k^2+\ldots+a_1k^{n-1}$$

      $$k\cdot S_n=a_1k+a_1k^2+\ldots+a_1k^n$$

      Trekk den øverste fra den nederste. Alt som står i begge, forsvinner. Igjen står bare det siste leddet nede og det første oppe: $k\cdot S_n-S_n=a_1k^n-a_1$. Sett $S_n$ utenfor en parentes, og del.`,
      { regel: D`Summen av de $n$ første leddene i en geometrisk følge er

        $$S_n=a_1\cdot\frac{k^n-1}{k-1}\qquad (k\neq 1)$$

        Er $k=1$, er alle leddene like, og $S_n=n\cdot a_1$.`, navn: "Geometrisk rekke" },
      D`Videoen får $40\cdot\frac{1,3^{10}-1}{0,3}\approx 1705$ visninger på ti dager. Legg merke til eksponentene: I leddformelen står det $n-1$, i sumformelen $n$. Det kommer av at det siste leddet ble ganget med $k$ en gang til.

      Prosent og geometriske følger hører sammen. Vokser noe med 2,5 prosent i året, er $k=1,025$. Faller det med 12 prosent, er $k=0,88$. Kvotienten kan også være negativ. Da skifter leddene fortegn annenhver gang, som i $5, -10, 20, -40, \ldots$ der $k=-2$.`,
      { eks: "Kafeen betaler 260 000 kroner i leie det første året. Kontrakten sier at leien stiger med 2,5 prosent per år. Hvor mye er leien det tiende året, og hvor mye har de betalt til sammen på ti år?", navn: "Leiekontrakten", los: [
        D`$a_1=260\,000$ og $k=1,025$. Det tiende året er $a_{10}=260\,000\cdot 1,025^9\approx 324\,704$ kr.`,
        D`Summen er $S_{10}=260\,000\cdot\frac{1,025^{10}-1}{0,025}\approx 2\,912\,879$ kr.`,
        D`Uten økningen ville det blitt 2,6 millioner. En liten prosent koster over 300 000 kroner på ti år, for den virker på alt som har kommet før.`] },
      { eks: D`I en geometrisk følge med positive ledd er $a_3=18$ og $a_6=486$. Finn $a_1$, $k$ og $S_8$.`, navn: "Finn kvotienten", los: [
        D`Fra ledd 3 til ledd 6 er det tre steg, så $k^3=\frac{486}{18}=27$ og $k=3$.`,
        D`$a_1=\frac{18}{3^2}=2$`,
        D`$S_8=2\cdot\frac{3^8-1}{3-1}=6561-1=6560$`] },
      D`Spør du *når* summen passerer en grense, står $n$ i eksponenten, og da trenger du logaritmer. Når har videoen fått 5000 visninger? Vi setter $40\cdot\frac{1,3^n-1}{0,3}=5000$. Det gir $1,3^n=38,5$ og

      $$n=\frac{\ln 38,5}{\ln 1,3}\approx 13,9$$

      Altså på dag 14, *hvis* veksten fortsetter. På dag 60 ville det vært over 200 millioner visninger på ett døgn, av et spill med en plastku. Ingen virkelig ting vokser med samme prosent for alltid. Det er en av grunnene til at vi i kapittel 6 trenger flere modeller.`,
      { snakk: "Venner tilbyr seg å hjelpe deg å spare: enten 100 kroner den første dagen og 100 kroner mer hver dag i en måned, eller én krone den første dagen og dobbelt så mye hver dag. Hvor langt ut i måneden er den første avtalen best? Gjett før du regner." }
    ], oppg: [
      { grad: 1, sp: abc("Finn kvotienten.", D`$5, 15, 45, \ldots$`, D`$80, 40, 20, \ldots$`, D`En pris som faller med 8 prosent hver måned.`), svar: svar(D`$k=3$`, D`$k=\frac{1}{2}$`, D`$k=0,92$`) },
      { grad: 2, sp: UTEN + D`Finn $a_5$ og $S_5$ når $a_1=3$ og $k=2$.`, svar: D`$a_5=3\cdot 2^4=48$ og $S_5=3\cdot\frac{2^5-1}{2-1}=93$` },
      { grad: 3, sp: D`Finn summen av rekken $5-10+20-40+\ldots$ med åtte ledd.`, svar: D`$k=-2$, og $S_8=5\cdot\frac{(-2)^8-1}{-2-1}=5\cdot\frac{255}{-3}=-425$.` },
      { grad: 3, sp: MED + D`En butikk selger for 90 000 kr i januar, og salget øker med 4 prosent per måned. Hvor mye selger den for i løpet av hele året?`, svar: D`$90\,000\cdot\frac{1,04^{12}-1}{0,04}\approx 1\,352\,322$ kr` },
      { grad: 5, sp: D`En elev påstår: «Tar jeg logaritmen av alle leddene i en geometrisk følge med positive ledd, får jeg en aritmetisk følge.» Undersøk med et eksempel, og bevis eller avkreft påstanden.`, svar: D`Påstanden er riktig. $\ln(a_1k^{n-1})=\ln a_1+(n-1)\ln k$. Det er en aritmetisk følge med første ledd $\ln a_1$ og differanse $\ln k$. Eksempel: $\ln 2, \ln 6, \ln 18$ øker med $\ln 3$ hver gang.` }
    ] },
/* ---------------------------------------------------------------- 1C */
  { navn: "Summetegnet, og rekker uten formel", ferd: ["m13-summetegn"], antall: [1, 2, 2, 1, 1], inn: [
      D`Å skrive tre ledd, tre prikker og et sluttledd er greit så lenge leseren gjetter riktig på hva prikkene betyr. Vil du være presis, bruker du **summetegnet** $\sum$, den store greske bokstaven sigma. Kasims krukke etter tolv måneder er

      $$\sum_{i=1}^{12}(425+75i)=500+575+\ldots+1325$$

      Under tegnet står det første nummeret, over står det siste, og til høyre står regelen for hvert ledd. Du setter inn $i=1$, så $i=2$ og så videre, og legger sammen. Bokstaven $i$ er bare en plassholder. Det blir samme sum om du skriver $k$ eller $m$. Tenker du på det som en løkke i et program, er du inne på noe: Løkka «for i in range(1, 13)» går over de samme tallene. I Python er det siste tallet *ikke* med, i summetegnet er det det.`,
      { regel: D`$$\sum_{i=1}^{n}c\,a_i=c\cdot\sum_{i=1}^{n}a_i$$

        $$\sum_{i=1}^{n}(a_i+b_i)=\sum_{i=1}^{n}a_i+\sum_{i=1}^{n}b_i$$

        $$\sum_{i=1}^{n}c=n\cdot c$$

        Fra $i=p$ til $i=q$ er det $q-p+1$ ledd.`, navn: "Regler for summer" },
      D`Reglene er ikke noe nytt. Den første sier at du kan sette en felles faktor utenfor, den andre at rekkefølgen ikke betyr noe når du legger sammen. Du får bruk for dem i kapittel 7, der forventningsverdi og varians er summer.`,
      { eks: D`Regn ut $\sum_{i=1}^{20}(3i-1)$ og $\sum_{i=3}^{10}2^i$.`, navn: "To summer", los: [
        D`Den første er aritmetisk. Første ledd er 2, siste er 59, og det er 20 ledd: $\frac{20\cdot(2+59)}{2}=610$.`,
        D`Med reglene får vi det samme: $3\cdot\frac{20\cdot 21}{2}-20=630-20=610$.`,
        D`Den andre er geometrisk med første ledd $2^3=8$ og $k=2$. Fra 3 til 10 er det $10-3+1=8$ ledd: $8\cdot\frac{2^8-1}{2-1}=2040$.`] },
      D`### Alle mot alle
      Gjengen setter opp en turnering der alle skal møte alle én gang. Med to spillere er det én kamp. Kommer en tredje, må hun møte de to som er der, så det blir to kamper til. Den fjerde gir tre nye. Med $n+1$ spillere er antall kamper

      $$1+2+3+\ldots+n=\sum_{i=1}^{n}i=\frac{n(n+1)}{2}$$

      Tallene 1, 3, 6, 10, 15 kalles **trekanttallene**. Følgen er verken aritmetisk (tillegget vokser) eller geometrisk. Men *tilleggene* danner en aritmetisk følge, og derfor finnes det en formel. Med ti spillere er $n=9$ og $\frac{9\cdot 10}{2}=45$ kamper. Kasim begynte å skrive en liste og ga opp ved kamp 17.`,
      D`### Rekker som faller sammen
      Noen rekker ser håpløse ut til du skriver om leddene. Se på

      $$\frac{2}{1\cdot 3}+\frac{2}{2\cdot 4}+\frac{2}{3\cdot 5}+\ldots+\frac{2}{n(n+2)}$$

      Hvert ledd kan skrives som en differanse: $\frac{2}{i(i+2)}=\frac{1}{i}-\frac{1}{i+2}$. Kontroller med fellesnevner. Skriver du ut noen ledd, ser du at det som trekkes fra i ett ledd, kommer igjen med pluss to ledd senere. Alt i midten forsvinner. Bare de to første plussleddene og de to siste minusleddene står igjen:

      $$S_n=1+\frac{1}{2}-\frac{1}{n+1}-\frac{1}{n+2}$$

      En slik rekke kalles en **teleskoprekke**, fordi den skyves sammen som en gammeldags kikkert. For $n=10$ er summen $1,5-\frac{1}{11}-\frac{1}{12}\approx 1,326$. Når $n$ vokser, går de to siste brøkene mot null, og summen nærmer seg 1,5.`,
      { eks: D`Vis at $\sum_{i=1}^{99}\left(\sqrt{i+1}-\sqrt{i}\right)$ er et helt tall.`, navn: "Teleskop med røtter", los: [
        D`Vi skriver ut starten og slutten: $(\sqrt 2-\sqrt 1)+(\sqrt 3-\sqrt 2)+\ldots+(\sqrt{100}-\sqrt{99})$.`,
        D`$\sqrt 2$ forsvinner mot $-\sqrt 2$, $\sqrt 3$ mot $-\sqrt 3$ og så videre. Igjen står $\sqrt{100}-\sqrt 1=10-1=9$.`] },
      D`### Rekorder og den harmoniske rekken
      Hvor mange salgsrekorder kan en butikk vente å sette på et år? Den første dagen er alltid rekord. Dag to er rekord med sannsynlighet $\frac{1}{2}$ hvis dagene er like gode og tilfeldige, for den beste av to dager er like gjerne den siste som den første. Dag $n$ er rekord med sannsynlighet $\frac{1}{n}$. Forventet antall rekorder på $n$ dager er derfor

      $$H_n=1+\frac{1}{2}+\frac{1}{3}+\ldots+\frac{1}{n}$$

      Det er den **harmoniske rekken**. På 30 dager gir den 3,99, og på 365 dager 6,48. Å komme over 10 krever 12 367 dager, nesten 34 år. Leddene går mot null, og summen vokser så sakte at det ser ut som den stopper. Det gjør den ikke.`,
      { f: (() => { const H = [0]; for (let i = 1; i <= 60; i++) H.push(H[i - 1] + 1 / i); return graf({ x: [0, 63], y: [0, 5.4], steg: 10, stegY: 1, h: 220, b: 400, xnavn: "n", ynavn: "", punkt: H.slice(1).map((y, i) => ({ x: i + 1, y, farge: "bla" })) }, M => tx(M.X(44), M.Y(3.4), "Summen Hₙ", { s: 16, f: "bla" })).replace(/r="6"/g, 'r="2.6"'); })(), t: "Den harmoniske rekken etter 60 ledd. Den flater ut, men har ikke noe tak." },
      D`Beviset er nesten sju hundre år gammelt. Samle leddene i grupper: $\frac{1}{3}+\frac{1}{4}$ er mer enn $\frac{1}{4}+\frac{1}{4}=\frac{1}{2}$. De fire neste, $\frac{1}{5}$ til $\frac{1}{8}$, er hver minst $\frac{1}{8}$, og til sammen mer enn $\frac{1}{2}$. De åtte neste gir også mer enn en halv, og slik kan vi fortsette så lenge vi vil. Legger du sammen uendelig mange halve, kommer du over ethvert tall. Rekken har altså ingen sum: Den **divergerer**, selv om leddene går mot null.`,
      { feil: D`«Leddene blir mindre og mindre, så summen må stoppe et sted.»`, rett: D`Små ledd er nødvendig, men ikke nok. $\sum\frac{1}{i}$ vokser over alle grenser, mens $\sum\frac{2}{i(i+2)}$ stopper ved 1,5. Det avgjørende er hvor *raskt* leddene blir små.` }
    ], oppg: [
      { grad: 1, sp: abc("Skriv ut leddene, og regn ut summen.", D`$\sum_{i=1}^{4}i^2$`, D`$\sum_{i=2}^{5}(10-i)$`, D`$\sum_{i=1}^{6}4$`), svar: svar(D`$1+4+9+16=30$`, D`$8+7+6+5=26$`, D`$6\cdot 4=24$`) },
      { grad: 2, sp: abc("Skriv med summetegn.", D`$7+14+21+\ldots+140$`, D`$1+\frac{1}{3}+\frac{1}{9}+\ldots+\frac{1}{729}$`), svar: svar(D`$\sum_{i=1}^{20}7i$`, D`$\sum_{i=0}^{6}\frac{1}{3^i}$ (eller fra 1 til 7 med $3^{i-1}$)`) },
      { grad: 3, sp: D`I en serie spilles det 120 kamper når alle møter alle én gang. Hvor mange lag er det?`, svar: D`$\frac{n(n+1)}{2}=120$ gir $n^2+n-240=0$ og $n=15$. Det er 16 lag.` },
      { grad: 4, sp: D`Vis at $\sum_{i=1}^{n}\ln\frac{i+1}{i}=\ln(n+1)$. Leddene går mot null når $i$ vokser. Hva forteller dette eksemplet om påstanden «når leddene går mot null, har rekken en sum»?`, svar: D`$\ln\frac{i+1}{i}=\ln(i+1)-\ln i$, så rekken er en teleskoprekke, og summen er $\ln(n+1)-\ln 1$. Den vokser over alle grenser når $n\to\infty$. Påstanden er gal.` },
      { grad: 5, sp: D`Vis at $\sum_{i=1}^{n}(2i-1)=n^2$ på to måter: med en formel og med en figur. Forklar hva hvert ledd er i figuren.`, svar: D`Formel: Første ledd er 1, siste er $2n-1$, så summen er $\frac{n\cdot 2n}{2}=n^2$. Figur: Et kvadrat med side $n-1$ blir til et kvadrat med side $n$ når du legger på en vinkel med $2n-1$ ruter. Hvert oddetall er én slik vinkel.` }
    ] },
/* ---------------------------------------------------------------- 1D */
  { navn: "Uendelig mange ledd", ferd: ["m13-uendelige"], antall: [1, 2, 2, 1, 1], inn: [
      D`En kommune deler ut 10 millioner kroner i sommerjobber. Ungdommene bruker 60 prosent av pengene i butikker og på kafeer i byen. Resten spares, går til skatt eller brukes andre steder. Butikkene og kafeene har fått 6 millioner, og de bruker også 60 prosent i byen: 3,6 millioner til. Slik går det videre, i stadig mindre runder. Hvor mye omsetning blir det av de 10 millionene til sammen?

      Regnestykket er $10+6+3,6+2,16+\ldots$ og det har ingen siste runde. Likevel vokser ikke summen fritt. Etter to runder er den 16, etter tre 19,6, etter fem 23,06 og etter ti 24,85. Det ser ut som den er på vei mot et bestemt tall.`,
      { f: fordeling([[1, 10], [2, 16], [3, 19.6], [4, 21.8], [5, 23.1], [6, 23.8], [7, 24.3], [8, 24.6], [9, 24.7], [10, 24.8]], { des: 1, xnavn: "", b: 420, h: 200, topp: 27 }), t: "Samlet omsetning i millioner kroner etter hver runde. Hver runde fyller 40 prosent av det som mangler opp til 25." },
      D`Sumformelen forklarer hvorfor. For $k<1$ er det ryddigst å skrive den med positive tall over og under brøkstreken:

      $$S_n=a_1\cdot\frac{1-k^n}{1-k}$$

      Det er bare $k^n$ som avhenger av antall ledd. Ligger $k$ mellom −1 og 1, blir $k^n$ mindre og mindre, og kommer så nær null du vil. Med $k=0,6$ er $k^{10}\approx 0,006$ og $k^{50}$ mindre enn én milliarddel. Da står bare $\frac{a_1}{1-k}$ igjen.`,
      { regel: D`En uendelig geometrisk rekke **konvergerer** når $-1<k<1$ (eller når $a_1=0$). Summen er da

        $$S=\frac{a_1}{1-k}$$

        Ellers **divergerer** rekken, og har ingen sum.`, navn: "Uendelig geometrisk rekke" },
      D`For sommerjobbene er $S=\frac{10}{1-0,6}=25$ millioner kroner. Økonomer kaller $\frac{1}{1-k}$ for en **multiplikator**: Hver krone blir til 2,50 i omsetning. Legg merke til hvor følsom den er. Er andelen 0,5, blir multiplikatoren 2, og er den 0,8, blir den 5. Hele uenigheten om slike regnestykker handler gjerne om hvor stor $k$ er, og om pengene ville blitt brukt i byen uansett.

      Hva betyr det at uendelig mange tall *har en sum*? Ikke at noen har lagt dem sammen. Det betyr at delsummene $S_n$ kommer så nær ett bestemt tall vi vil, og blir der, bare $n$ er stor nok.`,
      { eks: D`Skriv $0,454545\ldots$ som en brøk.`, navn: "Desimaltall uten ende", los: [
        D`Tallet er en uendelig rekke: $0,45+0,0045+0,000045+\ldots$ med $a_1=0,45$ og $k=0,01$.`,
        D`$S=\frac{0,45}{1-0,01}=\frac{0,45}{0,99}=\frac{45}{99}=\frac{5}{11}$`,
        D`Kontroll: 5 delt på 11 gir $0,4545\ldots$. Det samme regnestykket med $0,999\ldots$ gir $\frac{0,9}{1-0,1}=1$. Ikke nesten 1, men 1.`] },
      D`### Når kvotienten inneholder $x$
      Er kvotienten et uttrykk med $x$, avgjør $x$ om rekken konvergerer. De verdiene som virker, danner **konvergensområdet**. I konvergensområdet er summen en funksjon av $x$. Utenfor finnes den ikke, selv om formelen fortsatt gir et tall.`,
      { eks: D`En rekke er $1+2x+4x^2+8x^3+\ldots$ Finn konvergensområdet og summen $S(x)$. For hvilke $x$ er $S(x)=4$, og når er $S(x)=\frac{1}{3}$?`, navn: "Hvor virker formelen?", los: [
        D`Kvotienten er $k=2x$. Rekken konvergerer når $-1<2x<1$, altså når $-\frac{1}{2}<x<\frac{1}{2}$.`,
        D`I dette området er $S(x)=\frac{1}{1-2x}$.`,
        D`$S(x)=4$ gir $1-2x=\frac{1}{4}$ og $x=\frac{3}{8}$. Det ligger i konvergensområdet, så svaret er godkjent.`,
        D`$S(x)=\frac{1}{3}$ gir $1-2x=3$ og $x=-1$. Det ligger *utenfor*. Da er rekken $1-2+4-8+\ldots$ som ikke har noen sum. Likningen har ingen løsning.`] },
      { f: graf({ x: [-1.4, 1], y: [-2, 6.4], steg: .5, stegY: 1, h: 240, b: 380, f: [{ f: x => 1 / (1 - 2 * x), fra: -.5, til: .42, farge: "bla", navn: "S(x)", navnX: .28, ved: 1, dx: -6 }, { f: x => 1 / (1 - 2 * x), fra: -1.4, til: -.5, stiplet: true, farge: "graa" }], punkt: [{ x: .375, y: 4, farge: "rod" }, { x: -.5, y: .5, hul: true, farge: "bla" }, { x: -1, y: 1 / 3, farge: "graa", hul: true }] }, M => `<path d="M${n1(M.X(.5))} ${n1(M.Y(-2))}V${n1(M.Y(6.4))}M${n1(M.X(-.5))} ${n1(M.Y(-2))}V${n1(M.Y(6.4))}" fill="none" stroke="${FARGE.rod}" stroke-width="1.6" stroke-dasharray="5 5"/>`), t: D`Summen finnes bare mellom de røde linjene. Den grå stiplede delen er grafen til $\frac{1}{1-2x}$, men der er den ikke summen av rekken.` },
      { eks: "Kasim tror de selger 60 esker den første uka, og at salget så faller med 12 prosent hver uke. Hvor mange esker selger de til sammen hvis spillet er til salgs for alltid? Når er 400 av dem solgt?", navn: "Et opplag på 500", los: [
        D`$a_1=60$ og $k=0,88$. Rekken konvergerer: $S=\frac{60}{1-0,88}=\frac{60}{0,12}=500$ esker.`,
        D`Etter $n$ uker er det solgt $S_n=500\cdot(1-0,88^n)$. Vi setter $S_n=400$ og får $0,88^n=0,2$.`,
        D`$n=\frac{\ln 0,2}{\ln 0,88}\approx 12,6$. De 400 første går på 13 uker. De siste hundre tar resten av evigheten.`,
        D`Modellen sier altså at 500 er akkurat for mye. Den bygger på to tall Kasim har tatt ut av lufta, så Ylva skriver «gjetning» øverst på arket. Vi får bruk for det tallet likevel.`] },
      { feil: D`$2+4+8+\ldots=\frac{2}{1-2}=-2$`, rett: D`Kvotienten er 2, så rekken divergerer. Formelen gjelder ikke, og et negativt svar på en sum av positive tall burde fått alarmen til å gå. Sjekk $k$ før du setter inn.` }
    ], oppg: [
      { grad: 1, sp: abc("Konvergerer rekken? Finn i så fall summen.", D`$12+6+3+\ldots$`, D`$3-6+12-\ldots$`, D`$8-2+\frac{1}{2}-\ldots$`), svar: svar(D`Ja, $k=\frac{1}{2}$ og $S=24$.`, D`Nei, $k=-2$.`, D`Ja, $k=-\frac{1}{4}$ og $S=\frac{8}{1,25}=6,4$.`) },
      { grad: 2, sp: UTEN + D`Skriv $0,777\ldots$ og $0,121212\ldots$ som brøk.`, svar: D`$\frac{0,7}{0,9}=\frac{7}{9}$ og $\frac{0,12}{0,99}=\frac{4}{33}$` },
      { grad: 3, sp: D`I sommerjobb-eksemplet vil kommunen at 10 millioner skal bli til 40 millioner i omsetning. Hvor stor andel må brukes lokalt i hver runde?`, svar: D`$\frac{10}{1-k}=40$ gir $k=0,75$, altså 75 prosent.` },
      { grad: 4, sp: abc(D`Gitt rekken $3+3(x-1)+3(x-1)^2+\ldots$`, "Finn konvergensområdet.", D`Finn $S(x)$.`, D`Løs $S(x)=12$ og $S(x)=1$.`), svar: svar(D`$-1<x-1<1$, altså $0<x<2$`, D`$S(x)=\frac{3}{1-(x-1)}=\frac{3}{2-x}$`, D`$2-x=\frac{1}{4}$ gir $x=\frac{7}{4}$, som er med. $2-x=3$ gir $x=-1$, som er utenfor. Ingen løsning.`) },
      { grad: 5, sp: D`Er $a_1>0$ og rekken konvergerer, kan summen da bli mindre enn det første leddet? Kan den bli mindre enn halvparten av det? Begrunn.`, svar: D`Ja, når $k$ er negativ. $S=\frac{a_1}{1-k}$, og med $-1<k<0$ er nevneren mellom 1 og 2. Da ligger summen mellom $\frac{a_1}{2}$ og $a_1$. Den kan komme så nær halvparten vi vil, men aldri bli mindre.` }
    ] },
/* ---------------------------------------------------------------- 1E */
  { navn: "Rekker og rekursjon i praksis", ferd: ["m13-rekker-praksis", "m13-rekursjon"], antall: [1, 1, 1, 1, 1], inn: [
      D`I en oppgave med overskriften «Geometriske rekker» er det vanskeligste gjort for deg. Utenfor læreboka står det ingen overskrift. Da hjelper det å stille tre spørsmål i fast rekkefølge.

      1. **Hvordan blir ett ledd til det neste?** Legger vi til det samme, ganger vi med det samme, eller begge deler?
      2. **Er det et ledd eller en sum vi er ute etter?** «Hvor mye det tiende året» er et ledd. «Hvor mye på ti år» er en sum.
      3. **Hvilket ledd er det første, og hvor mange er det?** Skriv ut de tre første leddene før du setter inn i en formel.`,
      { eks: "Et verksted kjøper 800 kilo stål det første året. De skal kutte forbruket med 5 prosent hvert år. Hvor mye stål bruker de på åtte år? Hvor stort måtte kuttet vært for at de aldri skulle bruke mer enn 10 000 kilo til sammen?", navn: "Fram og baklengs", los: [
        D`Leddene er $800,\ 760,\ 722, \ldots$ med $k=0,95$. Vi skal ha en sum med åtte ledd: $S_8=800\cdot\frac{1-0,95^8}{0,05}\approx 5385$ kg.`,
        D`«Aldri mer enn» handler om den uendelige rekken: $\frac{800}{1-k}=10\,000$.`,
        D`Det gir $1-k=0,08$. Kuttet måtte vært **8 prosent** i året. Med 5 prosent er grensen $\frac{800}{0,05}=16\,000$ kg.`] },
      D`### Litt av begge deler
      Mange størrelser i økonomi og samfunn endrer seg både med en prosent og med et fast tall. Et treningssenter mister 5 prosent av medlemmene hver måned og får 30 nye. Starter det med 100 medlemmer, er det 125 etter én måned, for $0,95\cdot 100+30=125$. Så blir det 148,75, og så 171,3. Følgen er verken aritmetisk eller geometrisk, men den har en enkel **rekursiv** formel:

      $$a_0=100\qquad a_{n+1}=0,95\cdot a_n+30$$

      Les den som en bruksanvisning: «Neste måned er 95 prosent av denne, pluss 30.» Den trenger to ting, en startverdi og en regel. Mangler startverdien, er den ubrukelig. Her starter vi på $a_0$, fordi $n$ da er antall måneder som har gått.`,
      { f: kode(["a = 100        # medlemmer ved start", "n = 0          # måneder som har gått", "while a <= 500:", "    a = 0.95 * a + 30", "    n = n + 1", "print(n, round(a, 1))"], { ut: ["32 503.1"] }), t: D`Programmet regner måned for måned til medlemstallet passerer 500. Linje 4 er den rekursive formelen: Det nye tallet lagres oppå det gamle.` },
      D`Hvor ender det? Jo flere medlemmer, jo flere forsvinner. På et tidspunkt mister de akkurat 30 i måneden, og da står tallet stille. Den **likevekten** finner vi ved å sette $a_{n+1}=a_n=L$: $L=0,95L+30$ gir $0,05L=30$ og $L=600$.

      Likevekten er også nøkkelen til en eksplisitt formel. Se på *avstanden* opp til 600. Den er 500 ved start, 475 etter én måned og 451,25 etter to. Den ganges med 0,95 hver gang, så den er geometrisk! Altså er $600-a_n=500\cdot 0,95^n$ og

      $$a_n=600-500\cdot 0,95^n$$`,
      { regel: D`Når $a_{n+1}=k\cdot a_n+c$ og $k\neq 1$, er likevekten $L=\frac{c}{1-k}$, og

        $$a_n=L+(a_0-L)\cdot k^n$$

        Er $-1<k<1$, nærmer følgen seg $L$ uansett hvor den starter.`, navn: "Prosent og fast tillegg" },
      D`**Bevis.** Trekk $L=kL+c$ fra $a_{n+1}=ka_n+c$. Da får vi $a_{n+1}-L=k\,(a_n-L)$. Avstanden til $L$ er altså en geometrisk følge med kvotient $k$, og ledd nummer $n$ er $(a_0-L)\cdot k^n$.

      Den samme formelen beskriver lån (kapittel 2), kopper med te som blir kalde, og folketall med flytting.`,
      { f: graf({ x: [0, 63], y: [0, 1050], steg: 10, stegY: 200, h: 230, b: 400, xnavn: "n", ynavn: "", linje: [], f: [{ f: () => 600, stiplet: true, farge: "graa", navn: "L = 600", navnX: 11, ved: -1 }], punkt: [...Array.from({ length: 31 }, (_, i) => ({ x: 2 * i, y: 600 - 500 * .95 ** (2 * i), farge: "bla" })), ...Array.from({ length: 31 }, (_, i) => ({ x: 2 * i, y: 600 + 400 * .95 ** (2 * i), farge: "oransje" }))] }, M => tx(M.X(17), M.Y(850), "start 1000", { s: 15, f: "oransje", a: "start" }) + tx(M.X(17), M.Y(250), "start 100", { s: 15, f: "bla", a: "start" })).replace(/r="6"/g, 'r="3"'), t: "To treningssentre med samme regel. Det ene starter med 100 medlemmer og det andre med 1000. Begge nærmer seg 600." },
      { eks: "En kommune har 8000 innbyggere. Hvert år blir tallet 1,2 prosent lavere fordi flere dør og flytter enn det fødes barn, men det kommer 60 nye innflyttere. Hva sier modellen om folketallet om ti år, og på lang sikt?", navn: "Kommunen", los: [
        D`Rekursjonen er $a_{n+1}=0,988\cdot a_n+60$ med $a_0=8000$.`,
        D`$L=\frac{60}{0,012}=5000$, så $a_n=5000+3000\cdot 0,988^n$.`,
        D`$a_{10}=5000+3000\cdot 0,988^{10}\approx 7659$ innbyggere.`,
        D`På lang sikt nærmer tallet seg 5000. Halvveis dit (6500) er de når $0,988^n=0,5$, altså etter omtrent 57 år. Så lenge er det neppe noen som holder verken fødselstall eller flytting konstant.`] },
      { feil: "«Programmet skal vise ledd nummer 12, så løkka må gå 12 ganger.»", rett: D`Det kommer an på hvor du starter. Er startverdien $a_0$, er det 12 steg til $a_{12}$. Er den $a_1$, er det 11. Kjør løkka for hånd to runder og se hva variabelen inneholder.` },
      D`### Fra tall til formel
      Noen ganger er det tallene du har, og regelen du leter etter. Lånetallene på et lite bibliotek er 40, 52, 61,6 og 69,28 de fire første ukene etter åpning. Se på *endringene*: 12, 9,6 og 7,68. De er geometriske, for $\frac{9,6}{12}=\frac{7,68}{9,6}=0,8$. Når endringene ganges med $k$, passer regelen $a_{n+1}=k\cdot a_n+c$. Vi finner $c$ av de to første tallene: $52=0,8\cdot 40+c$ gir $c=20$. Kontroll: $0,8\cdot 52+20=61,6$. Likevekten er $\frac{20}{0,2}=100$ utlån i uka.

      Virkelige tall treffer aldri så pent. Da får du kvotienter som 0,79 og 0,82, og må avgjøre om de er like *nok*. Det spørsmålet kommer tilbake i kapittel 6.`,
      D`### Når reglene endrer seg
      Et fond på 200 000 kroner gir 4 prosent avkastning i året. De fem første årene deles det ut 15 000 kroner per år, og deretter 25 000. Hvor lenge varer det? Ingen av formlene passer, for regelen bytter midt i. Rekursjonen bryr seg ikke. Den trenger bare å vite hva som gjelder *akkurat nå*.`,
      { f: kode(["f = 200000", "aar = 0", "while f > 0:", "    aar = aar + 1", "    if aar <= 5:", "        uttak = 15000", "    else:", "        uttak = 25000", "    f = 1.04 * f - uttak", "print(aar)"], { ut: ["13"] }), t: "Et program med en regel som bytter etter fem år. Fondet er tomt i løpet av det trettende året." },
      D`### Rekursjon eller formel?
      Den rekursive formelen er nesten alltid lettest å *finne*, for den sier bare hva som skjer fra én dag til den neste. Den eksplisitte er lettest å *bruke*. Endrer reglene seg underveis, for eksempel at tilskuddet stopper etter to år, er rekursjon og program ofte eneste vei. På eksamen er det ingen datamaskin. Da må du kunne regne de første leddene for hånd, kjenne igjen likevekten og lese et program du får på papir.

      Å lese et program på papir er en egen ferdighet. Lag en liten tabell med én kolonne for hver variabel, og fyll ut én rad per runde i løkka. Skriv verdiene slik de er *etter* at runden er ferdig. Stopp når betingelsen ikke lenger holder, og se til slutt på hva som skrives ut, og når. Står «print» inne i løkka, kommer det en linje for hver runde. Står den utenfor, kommer det bare én. To mellomrom for lite foran en linje er nok til at programmet gjør noe annet enn du tror.

      Spør deg også hva slags størrelse variabelen *er*. I programmet om fondet er «f» det som står igjen etter årets uttak, ikke før. Bytter du om på avkastning og uttak, varer fondet et annet antall år, og ingen feilmelding forteller deg det.`
    ], oppg: [
      { grad: 2, sp: D`En følge er gitt ved $a_1=4$ og $a_{n+1}=2a_n+3$. Finn $a_4$. Hvor mange ganger må en løkke gå for å komme fra $a_1$ til $a_{20}$?`, svar: D`$a_2=11$, $a_3=25$ og $a_4=53$. Løkka må gå 19 ganger.` },
      { grad: 3, sp: "Hva skriver programmet ut? Forklar med ord hva det regner ut.", f: kode(["s = 0", "for i in range(1, 6):", "    s = s + 2 * i", "print(s)"]), svar: D`Det skriver ut 30. Løkka går for $i=1$ til 5, og programmet regner ut $\sum_{i=1}^{5}2i=2+4+6+8+10$.` },
      { grad: 3, sp: abc("Et bibliotek har 12 000 bøker. Hvert år kasseres 8 prosent av bøkene, og det kjøpes inn 1200 nye.", D`Sett opp en rekursiv formel, og finn antallet etter to år.`, "Hva nærmer antallet seg?", "Hvor mange bøker må de kjøpe inn hvert år for at samlingen skal holde seg på 12 000?"), svar: svar(D`$a_{n+1}=0,92a_n+1200$. $a_1=12\,240$ og $a_2\approx 12\,461$.`, D`$L=\frac{1200}{0,08}=15\,000$`, D`$0,08\cdot 12\,000=960$ bøker`) },
      { grad: 4, sp: "En strømmetjeneste mister 4 prosent av abonnentene hver måned. Markedssjefen lover minst 50 000 abonnenter «i overskuelig framtid». Hvor mange nye må de ha per måned for at det skal være mulig på lang sikt? De har 30 000 i dag og får 2100 nye per måned. Når passerer de 45 000?", svar: D`$\frac{c}{0,04}\geq 50\,000$ gir $c\geq 2000$. Med 2100 er $L=52\,500$ og $a_n=52\,500-22\,500\cdot 0,96^n$. $a_n=45\,000$ gir $0,96^n=\frac{1}{3}$ og $n\approx 26,9$, altså etter 27 måneder.` },
      { grad: 5, sp: D`Undersøk følgen $a_{n+1}=k\cdot a_n+c$ når $k=1$, når $k=-0,5$ og når $k=1,1$. Velg selv $a_0$ og $c$, regn ut noen ledd, og beskriv forskjellen. Hva skjer hvis du starter nøyaktig på $L$ når $k=1,1$?`, svar: D`$k=1$: aritmetisk følge med $d=c$, ingen likevekt. $k=-0,5$: leddene hopper fra side til side av $L$ og nærmer seg. $k=1,1$: avstanden til $L$ vokser med 10 prosent hver gang. Starter du nøyaktig på $L$, blir du der, men det minste avvik vokser. Likevekten er ustabil.` }
    ] },
/* ---------------------------------------------------------------- 1F */
  { navn: "Test deg selv", km: "KM3131 KM3130", inn: [
      D`Oppgavene er blandet, og det står ikke hvilken metode som passer. Bruk de tre spørsmålene fra 1E. Dekk til løsningen i eksemplet, og finn ut hva slags følge det er før du leser videre.`,
      { eks: "En forening har 900 medlemmer. I fjor økte tallet med 45. Styret regner med at økningen blir 80 prosent av året før for hvert år som kommer. Hvor mange medlemmer får foreningen på lang sikt?", navn: "Hva slags følge er dette?", los: [
        D`Medlemstallet er verken aritmetisk eller geometrisk. Men *økningene* er geometriske: Neste år er økningen $0,8\cdot 45=36$, så $28,8$, så $23,04$.`,
        D`Summen av alle økningene som kommer, er $\frac{36}{1-0,8}=180$.`,
        D`På lang sikt nærmer tallet seg $900+180=1080$ medlemmer. Den vanligste feilen er å starte rekken med 45, som alt har skjedd.`] },
      D`### Slik løser du en oppgave uten overskrift
      Start med å skrive de tre første leddene som tall, også når oppgaven ikke ber om det. Da ser du nesten alltid om det er en aritmetisk, en geometrisk eller en blandet følge. Skriv så *hva $n$ betyr*. Er $n=1$ i dag, om en måned eller ved slutten av det første året? De fleste feilene i dette kapitlet er feil på ett ledd, og de blir synlige når $n$ har fått en forklaring.

      Avgjør deretter om svaret er et ledd eller en sum, og anslå størrelsen før du regner. Ti innskudd på rundt 1000 kroner skal gi litt over 10 000, ikke 1000 og ikke 100 000. Et anslag tar ti sekunder og fanger opp de verste feilene.

      ### Hva må sitte for hånd?
      På den delen av eksamen der du ikke har kalkulator, er tallene valgt slik at regningen går opp. Da er det tre ting som må sitte: potenser av 2 og 3, brøkregning med $\frac{a_1}{1-k}$ når $k$ er en brøk, og andregradslikningen du får når antall ledd er ukjent. Du skal også kunne utlede sumformlene. Det er lettere enn å pugge dem, for hvert bevis består av én idé: Snu rekken, eller gang den med $k$.

      Med kalkulator er det andre fallgruver. Skriv nevneren i parentes, og sjekk at eksponenten bare gjelder kvotienten, ikke hele produktet $a_1\cdot k$. Rund av til slutt, ikke underveis. En kvotient som er rundet av fra 1,0416 til 1,04, gir en merkbar feil etter tretti ledd.

      Når $n$ skal være et helt tall, må du velge om svaret skal rundes opp eller ned. Spør hva som skjer med tallet under og tallet over, og sett begge inn. «Når passeres grensen?» rundes opp. «Hvor mange får vi råd til?» rundes ned. Skriv til slutt svaret som en hel setning med enhet. Setningen avslører ofte om du har svart på noe annet enn det du ble spurt om, for eksempel om du har funnet et ledd der oppgaven ba om en sum.`,
      { f: tabell([["Det skjer hver gang", "Følge", "Ledd og sum"], [D`legg til $d$`, "aritmetisk", D`$a_1+(n-1)d$ og $\frac{n(a_1+a_n)}{2}$`], [D`gang med $k$`, "geometrisk", D`$a_1k^{n-1}$ og $a_1\frac{k^n-1}{k-1}$`], [D`gang med $k$, legg til $c$`, "rekursiv", D`$L+(a_0-L)k^n$ der $L=\frac{c}{1-k}$`]]), t: "De tre vanligste følgene. Finn først ut hva som skjer hver gang." }
    ], oppg: [
      { grad: 1, sp: UTEN + D`En følge starter $7, 10, 13, \ldots$ og en annen starter $7, 14, 28, \ldots$ Finn ledd nummer 8 i begge.`, svar: D`$7+7\cdot 3=28$ og $7\cdot 2^7=896$` },
      { grad: 2, sp: UTEN + D`Regn ut $\sum_{i=1}^{30}(2i+1)$.`, svar: D`Første ledd 3, siste 61: $\frac{30\cdot 64}{2}=960$` },
      { grad: 2, sp: UTEN + D`Finn summen av rekken $18+12+8+\ldots$`, svar: D`$k=\frac{2}{3}$, så $S=\frac{18}{1-\frac{2}{3}}=54$.` },
      { grad: 3, sp: UTEN + D`I en aritmetisk rekke er $a_1=3$ og $S_{10}=255$. Finn $d$.`, svar: D`$\frac{10(3+a_{10})}{2}=255$ gir $a_{10}=48$. Da er $9d=45$ og $d=5$.` },
      { grad: 3, sp: MED + "En tekstilfabrikk brukte 40 000 kubikkmeter vann i fjor. Fra og med i år skal forbruket ned 6 prosent per år. Hvor mye vann bruker den i alt de neste ti årene, i år medregnet?", svar: D`Første ledd er $40\,000\cdot 0,94=37\,600$. $S_{10}=37\,600\cdot\frac{1-0,94^{10}}{0,06}\approx 289\,146$ m³.` },
      { grad: 4, sp: MED + abc(D`En innsjø får tilført 24 kg av et stoff hvert år. I løpet av et år forsvinner 15 prosent av det som ligger der. Ved start er det 50 kg.`, D`Forklar at $a_{n+1}=0,85a_n+24$.`, "Hva nærmer mengden seg?", "Når er det mer enn 150 kg?"), svar: svar(D`85 prosent blir igjen, og så kommer det 24 kg til.`, D`$L=\frac{24}{0,15}=160$ kg`, D`$160-110\cdot 0,85^n=150$ gir $0,85^n=\frac{1}{11}$ og $n\approx 14,8$, altså etter 15 år.`) },
      { grad: 4, sp: "En elev skal finne summen av $4+8+12+\\ldots+400$ og skriver $400\\cdot\\frac{4+400}{2}$. Finn feilen, og regn riktig.", svar: D`Eleven har brukt det siste leddet som antall ledd. Antallet er $\frac{400}{4}=100$, så summen er $100\cdot\frac{404}{2}=20\,200$.` },
      { grad: 5, sp: D`For hvilke $x$ konvergerer $1+\ln x+(\ln x)^2+\ldots$? Finn $S(x)$, og løs $S(x)=2$. Hva er den minste verdien $S(x)$ kan komme i nærheten av?`, svar: D`$-1<\ln x<1$, altså $\frac{1}{e}<x<e$. $S(x)=\frac{1}{1-\ln x}$. $S(x)=2$ gir $\ln x=\frac{1}{2}$ og $x=\sqrt{e}$, som er med. $1-\ln x$ er mindre enn 2, så $S(x)>\frac{1}{2}$.` }
    ] }
  ],
  sam: [
    D`Aritmetisk: legg til $d$. $a_n=a_1+(n-1)d$ og $S_n=\frac{n(a_1+a_n)}{2}$.`,
    D`Geometrisk: gang med $k$. $a_n=a_1k^{n-1}$ og $S_n=a_1\cdot\frac{k^n-1}{k-1}$.`,
    D`Uendelig geometrisk rekke: $S=\frac{a_1}{1-k}$, men bare når $-1<k<1$.`,
    "At leddene går mot null, er ikke nok til at en rekke konvergerer.",
    D`$a_{n+1}=k\,a_n+c$ nærmer seg $\frac{c}{1-k}$ når $-1<k<1$.`],
  samf: graf({ x: [0, 13], y: [0, 26], steg: 2, stegY: 5, h: 240, b: 400, xnavn: "n", ynavn: "", f: [], punkt: [...Array.from({ length: 12 }, (_, i) => ({ x: i + 1, y: 2 + 2 * i, farge: "bla" })), ...Array.from({ length: 12 }, (_, i) => ({ x: i + 1, y: 2 * 1.26 ** i, farge: "oransje" })), ...Array.from({ length: 12 }, (_, i) => ({ x: i + 1, y: 14 - 12 * .7 ** i, farge: "gronn" }))] }, M => tx(M.X(8.6), M.Y(21.6), "legg til 2", { s: 15.5, f: "bla", a: "end" }) + tx(M.X(9.8), M.Y(5.4), "gang med 1,26", { s: 15.5, f: "oransje" }) + tx(M.X(.4), M.Y(18.6), "gang med 0,7,", { s: 15.5, f: "gronn", a: "start" }) + tx(M.X(.4), M.Y(16.4), "legg til 4,2", { s: 15.5, f: "gronn", a: "start" })) }
]));
}
