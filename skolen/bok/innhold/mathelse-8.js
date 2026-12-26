/* Mat og helse 8: «Førti dager i kantina». Klasse 8A ved Granholt skole overtar skolekantina, som stenger hvis den ikke går rundt etter 40 skoledager.
   Skolen, menneskene, varene, firmaene og regnskapet er funnet på (boka sier det selv under «Slik bruker du boka»). Matfag, lover, statistikk og datoer er fakta fra desember 2026.
   Granholt skole: ungdomsskole, 212 elever. 8A har 24 elever, seks på vakt hver dag. Kantineleder Rigmor Aas, rektor Solveig Lien. Hovedpersoner: Hedda, Yusuf, Aslak og Linh.
   Høsten: 17.8.–4.12.2026 uten høstferien = 75 skoledager. Hver dag: laget 80, solgt 60, pris 25 kr, råvarer 16,50 kr per porsjon, faste utgifter 240 kr. 1500 − 1320 − 240 = −60. 75 · −60 = −4500.
   Regnskapet for de 40 dagene står i UKER under og regnes ut av koden:
     uke 50  dag 1–5    laget 400 solgt 300  +7500 −6600 −1200          = −300   sum −4800
     uke 51  dag 6–10   laget 350 solgt 290  +7250 −5250 −1200  −640    = +160   sum −4640   (640: to steketermometre, minuttur, brynestein)
     uke 1   dag 11–15  laget 330 solgt 255  +6375 −4620 −1200          = +555   sum −4085   (35, 48, 52, 58, 62)
     uke 2   dag 16–20  laget 330 solgt 300  +7500 −4620 −1200 −3280    = −1600  sum −5685   (kjøleskapet: kastet mat 1380 + reparasjon 1900)
     uke 3   dag 21–25  laget 340 solgt 315  +7875 −5440 −1200          = +1235  sum −4450   (50, 68, 61, 68, 68. Laget 68 hver dag: tomt tre av dagene)
     uke 4   dag 26–30  laget 340 solgt 330  +8250 −4930 −1200          = +2120  sum −2330   (lista fra onsdag dag 28: 62/68, 64/68, 66/66, 68/68, 70/70)
     uke 5   dag 31–35  laget 350 solgt 345  +8625 −6475 −1200          = +950   sum −1380   (dyrere råvarer: lam og rein)
     uke 6   dag 36–39  laget 224 solgt 220  +5500 −3360 −960           = +1180  sum −200    (9. trinn på leirskole)
     dag 40  fre 12.2.  laget 120 solgt 118  +2950 −2280 −240           = +430   sum +230
   LØSNINGEN (først i kapittel 6): kantina tapte ikke på prisen, men på maten ingen spiste. 20 porsjoner i bøtta · 16,50 = 330 kr dagen, over fem ganger underskuddet.
     Tallene 80 og 60 står i boka fra første side. «Lista» (bestill og betal dagen før) fjerner både svinnet og køen (14 min → 5 min). Om kantina overlever, står bare i 7E.
   Forsiden, baksiden, ordlista og kapittelnavnene røper ingen av delene. Hjelpere deles gjennom BOKER["mathelse-8"].v. Kapittel 1 står her, resten i mathelse-8b.js … */
{
const S = "var(--ink)", ROD = "#b5402f", GRONN = "#3f7d4e", GUL = "#e9b23c", BLA = "#2f6c99", GRA = "#8b929c", LYS = "#f6efe1", KRITT = "#22332c", TRE = "#c99a63", STAL = "#d5dade";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 3, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 600, k = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.2)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 2.8) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h, ekstra = "") => svg.replace(/^<svg [^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}" ${ekstra}>`);
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
const mat = (id, x, y, b) => inn(F.mat(id, { b: 120 }), x, y, b, b * .84);
const rett = (id, x, y, b) => inn(F.rett(id, { b: 160 }), x, y, b, b * .78);
const verk = (id, x, y, b) => F.redskap(id, { b, x, y });

/* ---------- Kassaboka ---------- */
const PRIS = 25, UKER = [
  { navn: "Uke 50", dato: "7.–11. desember", dager: "1–5", laget: 400, solgt: 300, raa: 16.5, faste: 1200, annet: 0 },
  { navn: "Uke 51", dato: "14.–18. desember", dager: "6–10", laget: 350, solgt: 290, raa: 15, faste: 1200, annet: 640, om: "utstyr" },
  { navn: "Uke 1", dato: "4.–8. januar", dager: "11–15", laget: 330, solgt: 255, raa: 14, faste: 1200, annet: 0 },
  { navn: "Uke 2", dato: "11.–15. januar", dager: "16–20", laget: 330, solgt: 300, raa: 14, faste: 1200, annet: 3280, om: "kjøleskapet" },
  { navn: "Uke 3", dato: "18.–22. januar", dager: "21–25", laget: 340, solgt: 315, raa: 16, faste: 1200, annet: 0 },
  { navn: "Uke 4", dato: "25.–29. januar", dager: "26–30", laget: 340, solgt: 330, raa: 14.5, faste: 1200, annet: 0 },
  { navn: "Uke 5", dato: "1.–5. februar", dager: "31–35", laget: 350, solgt: 345, raa: 18.5, faste: 1200, annet: 0 },
  { navn: "Uke 6, mandag–torsdag", dato: "8.–11. februar", dager: "36–39", laget: 224, solgt: 220, raa: 15, faste: 960, annet: 0 },
  { navn: "Dag 40", dato: "fredag 12. februar", dager: "40", laget: 120, solgt: 118, raa: 19, faste: 240, annet: 0 }];
{ let s = -4500; for (const u of UKER) { u.inn = u.solgt * PRIS; u.raavarer = u.laget * u.raa; u.res = u.inn - u.raavarer - u.faste - u.annet; u.sum = s += u.res; } }
const kr = (n, tegn) => (n < 0 ? "−" : tegn && n > 0 ? "+" : "") + String(Math.abs(Math.round(n))).replace(/(\d)(?=(\d{3})+$)/g, "$1\u00a0") + " kr";
const kassa = (i, skjul) => { const u = UKER[i]; return { tab: [[u.navn, u.dato], ["Dager", u.dager], ["Laget", u.laget + " porsjoner"], ["Solgt", u.solgt + " porsjoner"], ["Inntekt", kr(u.inn, 1)], ["Råvarer", kr(-u.raavarer)], ["Faste utgifter", kr(-u.faste)], ...(u.annet ? [["Ekstra: " + u.om, kr(-u.annet)]] : []), ["**Resultat**", skjul ? "?" : `**${kr(u.res, 1)}**`], ["**Sum hittil**", skjul ? "?" : `**${kr(u.sum, 1)}**`]], t: `Kassaboka, ${u.navn.toLowerCase().replace(", mandag–torsdag", "")}` }; };
// Linjediagram over summen etter n uker (0 = etter høsten)
const kurve = n => {
  const p = [-4500, ...UKER.slice(0, n).map(u => u.sum)], X = i => 86 + i * 58, Y = v => 40 + (1000 - v) / 7000 * 240, xn = ["start", "50", "51", "1", "2", "3", "4", "5", "6", "40"]; let u = R(70, 40, 556, 240, "#fff", 0, 0) + R(70, 40, 556, rd(Y(0) - 40), "#dcecdc", 0, 0);
  for (let v = 1000; v >= -6000; v -= 1000) u += strek(`M70 ${rd(Y(v))}H626`, S, v ? 1 : 2.6, v ? 'opacity=".18"' : "") + (v % 2000 === 0 ? TX(62, Y(v) + 6, v ? kr(v).replace(" kr", "") : "0", { s: 17, a: "end", v: v ? 500 : 700 }) : "");
  u += strek("M" + p.map((v, i) => `${X(i)} ${rd(Y(v))}`).join("L"), ROD, 4) + p.map((v, i) => C(X(i), Y(v), 6.5, i === p.length - 1 ? GUL : "#fff", 3, ROD)).join("");
  return fig(634, 340, u + xn.map((t, i) => i < 10 ? TX(X(i), 306, t, { s: 17, v: i < p.length ? 700 : 400 }) : "").join("") + TX(6, 20, "kroner", { s: 17, a: "start" }) + TX(626, 332, "uke (siste punkt: dag 40)", { s: 17, a: "end" }), `Linjediagram over summen i kassaboka. Den starter på minus 4500 kroner` + (n ? ` og er ${kr(p[n])} etter ${UKER[n - 1].navn.toLowerCase()}` : "") + ". Grensen er null.", 634);
};
/* ---------- Tidsplan: rader [navn, start, slutt, "a" aktiv | "p" passiv, tekst] i minutter fra midnatt ---------- */
const kl = m => `${Math.floor(m / 60)}.${String(m % 60).padStart(2, "0")}`;
const plan = (rader, fra, til, steg, alt, naar) => {
  const b = 640, L = 158, X = m => L + (m - fra) / (til - fra) * (b - L - 22), H = 44 + rader.length * 42; let u = "";
  for (let m = fra; m <= til; m += steg) u += strek(`M${rd(X(m))} 34V${H}`, S, 1, 'opacity=".25"') + TX(X(m), 22, kl(m), { s: 17, v: 600 });
  rader.forEach(([n, ...d], i) => { const y = 42 + i * 42; u += TX(L - 10, y + 23, n, { s: 18, a: "end" }); for (const [a, c, slag, t] of Array.isArray(d[0]) ? d : [d]) u += R(X(a), y, X(c) - X(a), 32, slag === "a" ? ROD : "#f0d9a8", 5, 1.8) + (t ? TX((X(a) + X(c)) / 2, y + 22, t, { s: 16.5, f: slag === "a" ? "#fff" : "#2a2620" }) : ""); });
  if (naar) u += strek(`M${rd(X(naar))} 30V${H + 4}`, GRONN, 4);
  return fig(b, H + 36, u + R(L, H + 10, 20, 18, ROD, 4, 1.6) + TX(L + 28, H + 25, "du arbeider", { s: 17, a: "start", v: 500 }) + R(L + 150, H + 10, 20, 18, "#f0d9a8", 4, 1.6) + TX(L + 178, H + 25, "passer seg selv", { s: 17, a: "start", v: 500 }), alt, b);
};
// Vannrett stolpediagram: [[navn, tall, farge?]]
const liggende = (l, { enhet = "", b = 620, L = 200, alt, maks } = {}) => { const M = Math.max(...l.map(x => x[1])), rh = 40; return fig(b, l.length * rh + 6, l.map(([n, v, f], i) => TX(L - 12, i * rh + 27, n, { s: 18, a: "end" }) + R(L, i * rh + 7, Math.max(3, v / M * (b - L - 110)), 27, f || ROD, 3, 1.8) + TX(L + v / M * (b - L - 110) + 9, i * rh + 27, tall(v) + enhet, { s: 18, a: "start", v: 700 })).join(""), alt || l.map(x => `${x[0]} ${tall(x[1])}${enhet}`).join(", "), maks); };
const flytkort = (l, o = {}) => { const n = l.length, b = o.b || 640 / n - 22, h = o.h || 84; return fig(n * (b + 26) - 26, h + 8, l.map(([t, f], i) => R(i * (b + 26), 4, b, h, f, 8, 2) + TX(i * (b + 26) + b / 2, 4 + h / 2 + 6 - (t.split("\n").length - 1) * 11, t, { s: o.s || 18 }) + (i ? pil(i * (b + 26) - 24, 4 + h / 2, i * (b + 26) - 3, 4 + h / 2) : "")).join(""), o.alt || l.map(x => x[0].replace(/\n/g, " ")).join(", så ")); };
// Etter hver oppskrift: ferdig når, varier, gikk det galt
const sjekk = (navn, ferdig, varier, galt) => ({ regel: `**Ferdig når:** ${ferdig}\n\n**Varier:** ${varier}${galt ? `\n\n**Gikk det galt?** ${galt}` : ""}`, navn: navn + ": sjekk, varier, rett opp" });
const kort = o => ({ f: F.oppskrift(o), stor: true });
// Lapper på veggen
const lapper = (l, alt) => fig(640, Math.ceil(l.length / 3) * 132, l.map((t, i) => G(12 + (i % 3) * 212 + (i % 2) * 4, 12 + Math.floor(i / 3) * 128, 1, R(0, 0, 192, 104, ["#fbf0b5", "#fff", "#dff0e4", "#fbe0d4"][i % 4], 2, 1.6) + C(96, 6, 5, ROD, 1.4) + TX(96, 44 - (t.split("\n").length - 2) * 10, t, { s: 18, v: 500 }), [-1.6, 1.2, -.6, 1.8][i % 4])).join(""), alt || l.join(" / ").replace(/\n/g, " "));

/* ---------- Forsiden ---------- */
const forside = () => {
  const flis = seri(9, y => seri(11, x => R(x * 92 - (y % 2) * 46, 300 + y * 44, 90, 42, ["#dfe9e4", "#d6e3dd", "#e6eeea"][(x * 5 + y * 3) % 3], 2, 0)));
  const tavle = R(90, 40, 520, 236, "#8a5a34", 8, 5, "#4d2f1a") + R(106, 56, 488, 204, KRITT, 3, 0) + TX(350, 108, "I dag", { s: 46, f: "#f3efe0", v: 700 }) + strek("M210 126C300 120 400 130 490 122", "#f3efe0", 3) + TX(350, 176, "suppe · brød · frukt", { s: 34, f: "#f6d98a", v: 500 }) + TX(350, 234, "25 kr", { s: 42, f: "#f3efe0", v: 700 });
  const klokke = C(800, 158, 96, "#fff", 11, "#3b4048") + seri(12, i => { const v = i * Math.PI / 6; return strek(`M${rd(800 + Math.sin(v) * 78)} ${rd(158 - Math.cos(v) * 78)}L${rd(800 + Math.sin(v) * 66)} ${rd(158 - Math.cos(v) * 66)}`, "#3b4048", i % 3 ? 4 : 8); }) + strek("M800 158L770 96", "#3b4048", 10) + strek("M800 158L800 222", "#3b4048", 7) + C(800, 158, 9, ROD, 0);
  const lampe = x => strek(`M${x} -10V282`, "#3b4048", 5) + P(`M${x - 64} 344C${x - 60} 298 ${x - 26} 280 ${x} 280C${x + 26} 280 ${x + 60} 298 ${x + 64} 344Z`, ROD, 4, "#5e1d14") + E(x, 346, 58, 12, "#ffe7a6", 0) + P(`M${x - 58} 350L${x - 150} 590H${x + 150}L${x + 58} 350Z`, "#ffe9b0", 0, S, 'opacity=".28"');
  const disk = R(-10, 676, 1020, 46, "#e8dcc6", 4, 5, "#4b3a28") + R(-10, 722, 1020, 300, "#7c2f22", 0, 5, "#3d130c") + seri(10, i => strek(`M${50 + i * 104} 728V1070`, "#5e1d14", 4)) + R(340, 760, 320, 112, "#f7efdc", 6, 4, "#4b3a28") + TX(500, 806, "DAG", { s: 30, f: "#4b3a28", v: 700, k: 'letter-spacing="6"' }) + TX(500, 856, "1 av 40", { s: 46, f: "#7c2f22", v: 800 });
  const brett = G(792, 550, 1, seri(5, i => R(0, i * 24, 176, 20, ["#d7a24a", "#cf9640"][i % 2], 7, 3, "#6d4715")));
  return fig(1000, 860, `<defs><clipPath id="mh8f"><rect width="1000" height="860" rx="10"/></clipPath></defs><g clip-path="url(#mh8f)">` + R(0, 0, 1000, 1060, "#eef3ef", 0, 0) + `<g transform="translate(0 -30)">` + flis + lampe(250) + lampe(620) + tavle + klokke + disk
    + verk("gryte", 60, 470, 270) + rett("suppe", 322, 540, 210) + mat("grovbrod", 530, 546, 200) + brett + mat("eple", 700, 590, 100) + mat("rundstykke", 470, 618, 92) + "</g></g>", "En kantinedisk med gryte, suppe, brød og en stabel med brett. På veggen henger en menytavle og en klokke. På disken står det: Dag 1 av 40.");
};
const V = { S, ROD, GRONN, GUL, BLA, GRA, LYS, KRITT, TRE, STAL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, UKER, kr, kassa, kurve, plan, kl, liggende, flytkort, sjekk, kort, lapper };

const ORD = {
  "aktiv tid": "tid i en oppskrift der du må gjøre noe selv",
  "allergi": "immunforsvaret reagerer på et stoff, i mat som regel et protein",
  "aminosyrer": "byggesteinene i protein",
  "bestand": "all fisk eller alle dyr av samme art i et område",
  "bifangst": "fisk eller dyr som blir fanget uten at det var meningen",
  "bindevev": "seige fibrer i kjøtt som blir til gelatin når de varmes lenge",
  "blindtest": "test der smakerne ikke vet hva de smaker på",
  "bordskikk": "regler for hvordan man spiser sammen",
  "buffer": "ekstra tid i en plan som ikke er satt av til noe",
  "cøliaki": "sykdom der gluten skader tynntarmen",
  "drøvtyggere": "dyr med flere mager som kan leve av gras, som ku, sau og rein",
  "duodji": "nordsamisk ord for håndverk",
  "eksport": "varer som blir solgt til andre land",
  "enhetsprisen": "prisen per kilo, liter eller stykk",
  "etylen": "gass fra moden frukt som får annen frukt til å modnes",
  "faresonen": "mellom 8 og 60 grader, der bakterier formerer seg raskt",
  "faste utgifter": "utgifter som er like store uansett hvor mye du selger",
  "fiber": "karbohydrat fra planter som kroppen ikke bryter ned selv",
  "flaskehals": "det steget i en plan som alt annet må vente på",
  "forbrukermakt": "den påvirkningen folk har gjennom det de kjøper",
  "fornorsking": "statens politikk for å få samer, kvener og skogfinner til å gi fra seg språk og kultur",
  "gelatin": "det bindevev blir til når det kokes lenge",
  "gjær": "levende sopp som lager gass i deigen",
  "gjæring": "mikrober forandrer maten og gir holdbarhet og smak",
  "gluten": "protein i hvete, rug og bygg som gjør deigen seig",
  "grunnsmaker": "søtt, salt, surt, bittert og umami",
  "halal": "mat som er tillatt i islam",
  "høring": "at alle kan si sin mening om et forslag før det blir vedtatt",
  "iftar": "måltidet etter solnedgang i ramadan",
  "intoleranse": "at kroppen tåler et stoff dårlig, uten at det er en allergi",
  "jevne": "gjøre en saus eller suppe tykkere",
  "kapsaicin": "stoffet i chili som kjennes brennende",
  "karbohydrat": "sukker, stivelse og fiber",
  "kilojoule": "enhet for energi, forkortet kJ",
  "klimaavtrykk": "summen av klimagasser en vare har gitt",
  "koffein": "oppkvikkende stoff i kaffe, te, cola og energidrikk",
  "konservere": "behandle mat så den varer lenge",
  "kosher": "mat som er tillatt i jødedommen",
  "kostrådene": "myndighetenes råd om hva vi bør spise mest og minst av",
  "krysskontaminering": "at bakterier flytter seg fra én matvare til en annen",
  "kvote": "hvor mye det er lov til å fiske",
  "matavfall": "alt av mat som kastes, også skall og bein",
  "matsikkerhet": "at alle har tilgang til nok og trygg mat",
  "matsvinn": "mat som kunne vært spist, men som blir kastet",
  "merd": "notpose i sjøen der oppdrettsfisk lever",
  "metan": "klimagass, blant annet fra drøvtyggere og rismarker",
  "mettet fett": "fett som ofte er fast i romtemperatur, som smør",
  "næringsdeklarasjonen": "tabellen på pakka som viser energi og næringsstoffer",
  "oppdrett": "å ale opp fisk i anlegg",
  "passiv tid": "tid i en oppskrift der maten passer seg selv",
  "pasteurisert": "varmet kort så bakterier dør, for eksempel 72 °C i 15 sekunder",
  "porsjonsprisen": "det råvarene til én porsjon koster",
  "protein": "næringsstoff som er bygd av aminosyrer",
  "råvarer": "maten før du har laget noe av den",
  "selvforsyning": "hvor stor del av maten i et land som er laget i landet",
  "sesong": "tiden på året da en vare er moden og finnes i store mengder",
  "sjøsamisk": "samisk kultur ved kysten og fjordene",
  "skjult reklame": "reklame som ikke er merket som reklame",
  "skrei": "torsk som vandrer til kysten for å gyte om vinteren",
  "smolt": "ung laks som er klar for saltvann",
  "solanin": "giftig stoff i grønne poteter",
  "sporer": "hvileform av bakterier som tåler koking",
  "stivelse": "lange kjeder av sukker, som i brød og poteter",
  "suovas": "nordsamisk ord for saltet og røykt reinkjøtt",
  "tadka": "krydder stekt i fett og helt over retten til slutt",
  "tilskudd": "penger fra staten, for eksempel til bønder",
  "toll": "avgift på varer som kommer fra andre land",
  "umami": "den fyldige smaken i blant annet kraft, tomat og moden ost",
  "umettet fett": "fett som ofte er flytende i romtemperatur, som rapsolje",
  "utmarka": "skog og fjell som ikke er dyrket",
  "árran": "nordsamisk ord for ildsted"
};
bok("mathelse-8", {
  navn: "Mat og helse 8", under: "Førti dager i kantina", fag: ["mathelse"], trinn: 8, sett: ["mathelse-10"], tegn: ["kjokken", "mat", "matvei"], v: V, forside,
  om: "Kantina ved Granholt skole taper seksti kroner om dagen. Det høres ikke mye ut. Etter en høst er det blitt 4 500, og rektor har skrevet et brev: Om kassaboka ikke er i null etter førti skoledager, blir dørene stengt.\n\n8A sier at de kan ordne det. Det er 24 elever, ett kjøkken og en kantineleder som har hørt det før.\n\nFor å klare det må de lære det kokker kan: å regne bakover fra serveringen, å kjenne på en deig, å smake til en suppe ingen vil ha, og å se forskjell på et kostråd og en salgsplakat. De må vite hvor maten kommer fra, hva den koster, og hvem som står i køen.\n\nBoka er både lærebok og kokebok, med oppskrifter til hverdag og fest. Regnskapet ligger åpent hele veien. Alt du trenger for å finne feilen før klassen gjør det, står der fra første side.",
  bruk: "Boka har sju kapitler og et oppslag bakerst. Hver del begynner med forklaringer, eksempler og ofte en oppskrift, og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Hvert kapittel ender med «Test deg selv», der oppgavene er blandet. Skriv svarene i din egen bok. Fasiten står bakerst, sammen med en ordliste.\n\nOppskriftene er laget for å brukes. Les hele før du begynner, og se etter boksen under: Der står det når maten er ferdig, hva du kan bytte, og hva som gikk galt hvis den ikke ble som den skulle. Spør alltid om allergier før du lager mat til andre. Kapittel 8 har tabellene du trenger ved kjøkkenbenken.\n\nEn sak går gjennom hele boka: 8A har førti skoledager på å få kantina til å gå rundt. Granholt skole, menneskene, firmaene, varene og alle tallene i kassaboka er funnet på. Det som står om matlaging, bakterier, lover, helse, landbruk, klima og kultur, er fakta. Tall som endrer seg fra år til år, står med årstall.\n\nBakteriene i boka er også ekte. Vask hendene.",
  ord: ORD
}, () => [
{ navn: "Kjøkkenet som arbeidsplass", laer: ["å regne ut når du må begynne, når alt skal være ferdig samtidig", "å gjøre en oppskrift om fra fire til seksti porsjoner, og finne hva én porsjon koster", "hva bakterier trenger, hvordan de reiser, og hva som stopper dem", "å velge, bruke og stelle kniver, panner og maskiner"],
  inn: [
    `Mandag 7. desember klokka 08.20 står seks elever fra 8A i en gang som lukter kaffe og oppvaskmaskin. På døra henger to ark. Det øverste er fra rektor.`,
    { les: "Til alle på Granholt skole", av: "Oppdiktet brev", tekst: `Kantina har i høst gått med underskudd: 4 500 kroner på 75 skoledager. Skolen kan ikke dekke dette videre.

    8A har sagt seg villig til å overta driften sammen med kantineleder Rigmor Aas. De får førti skoledager, fra mandag 7. desember til og med fredag 12. februar. Underskuddet følger med. Står det null eller mer nederst i kassaboka når dag 40 er over, fortsetter kantina. Står det mindre, stenger vi før vinterferien.

    *Solveig Lien, rektor*` },
    `Det andre arket er eldre, og noen har skrevet på det med tusj: **Rydd etter deg. Dette er et kjøkken, ikke et hjem.**

    «Den er min», sier Rigmor Aas. Hun har drevet kantina i nitten år. Hun gir hver av dem et forkle og en strikk til håret, og så legger hun kassaboka på benken, slått opp på siste side.`,
    { tab: [["En vanlig dag i høst", ""], ["Laget", "80 porsjoner"], ["Solgt", "60 porsjoner à 25 kr"], ["Inntekt", "+1 500 kr"], ["Råvarer, 16,50 kr per porsjon", "−1 320 kr"], ["Faste utgifter", "−240 kr"], ["**Resultat**", "**−60 kr**"]], t: "Faste utgifter er strøm, såpe, papir og service på maskinene. De er like store om du lager én porsjon eller hundre." },
    `«Seksti kroner», sier Hedda. «Det er jo ingenting.» Hedda er best i klassen i matematikk og har til nå laget nøyaktig én rett selv, en frossenpizza.

    «Gang med syttifem», sier Rigmor.

    Yusuf har allerede hodet inne i kjøleskapet. Yusuf baker hver søndag og har meninger om mel. Linh leser på baksiden av en pose suppepulver, for Linh har cøliaki og leser på baksiden av alt. Aslak ser ut av vinduet, på avfallsdunkene. «Må dere være to om å bære den grønne?» spør Aslak.

    «Alltid», sier Rigmor. «Den er tung. Kom igjen, det er tre timer til lunsj.»`,
    { f: kurve(0), t: "Sluttsummen fra høsten er startpunktet. Linjen skal over null innen dag 40.", stor: true },
    `Dette kapitlet er den første uka. Det handler ikke om hva dere skal lage, men om det som må sitte før noen får lov til å slippe til ved gryta: tid, mengder, renhold og redskap.`,
    { tenk: "Klassen har ideer allerede: høyere pris, billigere mat, flere kunder. Se på tabellen over en vanlig dag. Hvilke tall kan de forandre, og hvilke kan de ikke? Skriv ned det du tror er feilen, og legg lappen i boka.", svar: "Prisen, antallet de lager, antallet de selger og hva råvarene koster, kan forandres. De faste utgiftene er vanskeligere å gjøre noe med. Du får svaret på hva som var feilen, lenger ut i boka. Ta vare på lappen til da." }
  ],
  del: [
    { navn: "Regn bakover", ferd: ["mh8-planlegge"], km: "KM13635", antall: 3, inn: [
      `Den første vakta lager pasta med tomatsaus. Pastaen er ferdig klokka 10.40. Klokka 10.41 er det noen som spør hvem som skulle lage sausen. Da lunsjen begynner, er pastaen en kald klump, og sausen koker over.

      Det er ingen som har gjort noe *feil*. Hver ting gikk greit. Men det er lett å lage to ting og vanskelig å få dem ferdige **samtidig**. Kokker løser det med det samme redskapet som togselskaper bruker: en ruteplan. Og de lager den baklengs.`,
      `### Les hele oppskriften først
      Les den til bunns før du tar fram en eneste bolle, helst dagen før. Du er på jakt etter to ting: varer du mangler, og **skjult tid**. Ord som «la deigen heve», «mariner i to timer», «romtemperert smør» og «la kjøttet hvile» er lette å lese forbi, og de tar mer tid enn alt det andre til sammen.

      Del så tiden i to. **Aktiv tid** er når du må stå der og gjøre noe. **Passiv tid** er når maten passer seg selv, i ovnen, i kjøleskapet eller i bollen. Et brød tar to og en halv time, men bare tjue minutter av dem er dine.`,
      { tab: [["Brød", "Tid", "Slag"], ["Elte deigen", "15 min", "aktiv"], ["Heving", "60 min", "passiv"], ["Forme", "5 min", "aktiv"], ["Etterheving", "30 min", "passiv"], ["Steking", "40 min", "passiv"]], t: "150 minutter i alt, 20 av dem aktive" },
      `### Start i den andre enden
      Skriv klokkeslettet for serveringen nederst på arket. Finn det som tar lengst tid, og trekk fra. Det er det første du begynner med. Fortsett med det nest lengste, og slik går du oppover til arket er fullt.`,
      { eks: "Laks i ovn (20 minutter), kokte poteter (35 minutter med skrubbing) og en salat (15 minutter) skal på bordet klokka 17.00. Når begynner du på hver av dem?", los: ["Potetene: 17.00 minus 35 minutter er 16.25.", "Laksen: 17.00 minus 20 minutter er 16.40.", "Salaten: 17.00 minus 15 minutter er 16.45.", "Ovnen må være varm når laksen skal inn, og det tar gjerne 10–15 minutter. Skru den på klokka 16.25, sammen med potetene."] },
      { f: plan([["ovnen", 985, 1000, "p", ""], ["poteter", [985, 995, "a", ""], [995, 1020, "p", "koker"]], ["laks", [1000, 1004, "a", ""], [1004, 1020, "p", "bakes"]], ["salat", 1005, 1020, "a", "kutt"]], 980, 1025, 10, "Tidsplan. Ovnen og potetene begynner 16.25, laksen 16.40 og salaten 16.45. Alt er ferdig klokka 17.00.", 1020), t: "Den grønne streken er serveringen. Alt er regnet derfra og bakover.", stor: true },
      `I planen over er du opptatt nesten hele tiden på slutten. Hvis salaten tar fem minutter mer enn du trodde, blir alt forsinket. Derfor legger kokker inn en **buffer**, noen ekstra minutter som ikke er satt av til noe. Finnes det ett steg som alt annet må vente på, kaller vi det en **flaskehals**. I ei vanlig skolekantine er det ovnen: Den har plass til to langpanner, uansett hvor mange dere er.`,
      { sim: "arbeidsplan", o: { potet: 60, fisk: 60, salat: 60 }, tid: 1, t: "Middagen er klokka 17. Her begynner alt på likt. Hvor lenge blir laksen stående?" },
      `### Alt på plass
      *Mise en place* er fransk og betyr «satt på plass»: Alt er vasket, veid og kuttet før plata blir varm. Grunnen er enkel. Når løken freser, har du to minutter på deg, og det er for sent å lete etter boksåpneren.

      Den passive tiden er belønningen. Mens langpanna står i ovnen, dekker du bord, lager dressing og vasker opp. Sett på et minuttur hver gang noe passer seg selv, også når du er helt sikker på at du kommer til å huske det. Særlig da.`,
      { rad: [{ f: F.redskap("kjokkenvekt", { b: 120 }), t: "veid" }, { f: F.redskap("skjaerefjol", { b: 120 }), t: "kuttet" }, { f: F.redskap("desilitermal", { b: 120 }), t: "målt" }, { f: F.redskap("minuttur", { b: 120 }), t: "stilt" }], t: "Mise en place, i den rekkefølgen som passer deg" },
      `### Når dere er flere
      En plan for én person er en liste. En plan for seks er et puslespill. Uten fordeling skjer det samme hver gang: Fire står rundt komfyren, én vasker en kopp som alt er ren, og ingen har sett på klokka.

      Proffe kjøkken deler arbeidet i **stasjoner**. Hver person har ansvar for sitt sted fra begynnelse til slutt, og bare én har ansvar for tiden. I kantina ble det slik: varm mat, kald mat, brød, servering, oppvask, og en *klokkevakt* som går rundt med planen og sier fra ti minutter før noe skal skje. Klokkevakta lager ikke mat. De første dagene syntes alle det var bortkastet. Etter uke to ville ingen klare seg uten.

      Bytt stasjon fra gang til gang. Ellers blir den som er god til å hakke løk, stående der til sommeren.`,
      `Oppskriften under er laget for å øve på dette. Den tar en time og ti minutter, men nesten alt er passiv tid. Her er planen først. Les den bakfra, fra klokka 17.00, og finn minuttene der du er ledig.`,
      { f: plan([["ovnen", 950, 965, "p", ""], ["skrell og kutt", 950, 965, "a", ""], ["i ovnen", 965, 1015, "p", "50 min"], ["dressing, bord", 975, 990, "a", ""], ["oppvask", 990, 1005, "a", ""], ["hvile", 1015, 1020, "p", ""]], 945, 1025, 15, "Tidsplan for kyllinglår klokka 17.00. Forarbeid fra 15.50, inn i ovnen 16.05, dressing og bord fra 16.15, oppvask fra 16.30, ut 16.55 og hvile til 17.00.", 1020), t: "Middag klokka 17.00. Mellom 16.05 og 16.15 har du ti minutter helt fri.", stor: true },
      { gjor: `Velg en middag med to eller tre deler. Skriv klokkeslettet for serveringen nederst på et ark, og fyll ut oppover.

      Lag maten etter planen, og noter i margen når hvert steg *egentlig* ble ferdig. De fleste bommer mest på kuttingen. Neste plan bruker du dine egne tall, ikke oppskriftens.`, navn: "Lag en plan, og test den" },
      kort({ tittel: "Kyllinglår med rotgrønnsaker", porsjoner: 4, tid: "1 t 10 min", ovn: "180 grader", bilde: F.rett("ovnsgronnsaker"), ting: [[4, "", "kyllinglår"], [6, "", "poteter"], [3, "", "gulrøtter"], [1, "", "løk"], [2, "ss", "rapsolje"], [1, "ts", "salt"], [1, "ts", "tørket timian"], "Dressing", [2, "dl", "yoghurt naturell"], [1, "", "fedd hvitløk"], [1, "krm", "salt"]], utstyr: ["langpanne", "bakepapir", "steketermometer"], steg: ["Sett ovnen på 180 grader over- og undervarme. Legg bakepapir i langpanna.", "Vask, skrell og kutt poteter og gulrøtter i biter på 2 cm. Del løken i båter.", "Vend grønnsakene i olje, timian og halvparten av saltet. Spre dem utover panna.", "Legg kyllingen oppå, og dryss på resten av saltet. Vask hendene og alt den rå kyllingen har vært borti.", "Stek i 45–50 minutter, til termometeret viser 75 grader innerst ved beinet, uten at spissen tar borti selve beinet.", "Rør hvitløk og salt i yoghurten. Dekk bordet, og ta oppvasken.", "La kyllingen hvile i 5 minutter før du serverer."], tips: "Uten kjøtt: Bak grønnsakene i 35 minutter i alt. Ha på to bokser avrente kikerter når det er 15 minutter igjen." }),
      sjekk("Kyllinglår", "termometeret viser 75 grader i den tykkeste delen av låret, like ved beinet. Stol på tallet, ikke på fargen.", "Bytt gulrot med kålrot, pastinakk eller sellerirot. Tåler noen ikke melk, bruker du dressing av olje, sitron og urter.", "Er grønnsakene brune utenpå og harde inni, var bitene for store. Er de bløte og bleke, lå de for tett. Da dampet de i stedet for å steke."),
    ], oppg: [
      { grad: 4, sp: "Rundstykkene til kantina trenger 15 minutter til elting, 60 til heving, 15 til forming, 30 til etterheving og 15 til steking. Så må de kjøle i 20 minutter. Lunsjen begynner 11.30. Når må deigen settes i gang, og hva betyr det for vakta som møter 08.30?", svar: "I alt 155 minutter, altså 2 timer og 35 minutter. 11.30 minus det er 08.55. Vakta har 25 minutter på seg før deigen må være i gang, men det forutsetter at alt får plass i ovnen på én gang. Går det ikke, må de begynne tidligere eller elte dagen før." },
      { grad: 5, sp: "Ovnen i kantina tar to langpanner. Hver plate rundstykker steker i 15 minutter, og dere skal ha fire plater. Forklar hvorfor ovnen er flaskehalsen, og foreslå to måter å løse det på.", svar: "To plater om gangen gir to runder, altså 30 minutter steking i stedet for 15. Alt som skal i ovnen etterpå, må vente. Løsninger: stek halvparten tidligere og kjøl dem, stek dagen før og varm opp, bake noe annet som langpannebrød, eller bruke varmluft hvis ovnen da tar tre plater. Ha noe annet på plata mens ovnen er opptatt." }
    ] },

    { navn: "Fra fire til seksti", km: "KM13635", inn: [
      `Oppskriften er til fire. Det kommer seksti. Yusuf ganger alt med femten i hodet, og bare to av tallene blir feil. Det ene var saltet.

      Å **skalere** en oppskrift er å gjøre den større eller mindre uten at forholdet mellom ingrediensene forandrer seg. Regnestykket er alltid det samme: Finn hvor mange ganger oppskriften skal med, og gang *alt* med det tallet.`,
      { eks: "Linsesuppa lenger ned er til 4 og bruker 3 dl røde linser. Hvor mye trengs til 60, og hvor mye veier det?", los: ["60 : 4 = 15. Alt skal ganges med 15.", "15 · 3 dl = 45 dl linser, altså 4,5 liter.", "1 dl røde linser veier omtrent 80 gram. 45 · 80 g = 3 600 g = 3,6 kg."] },
      `Legg merke til det siste steget. Når mengdene blir store, er det bedre å **veie** enn å måle. Seksti desiliter mel med litt ulik fart i hånden blir fort en halv kilo feil. Vekta bryr seg ikke om hvor hardt du pakker målet.

      `,
      { tab: [["Vare", "1 dl veier", "1 ss veier"], ["vann, melk", "100 g", "15 g"], ["siktet hvetemel", "60 g", "10 g"], ["havregryn", "40 g", "6 g"], ["ris, tørre linser", "80 g", "12 g"], ["sukker", "90 g", "14 g"], ["rapsolje", "90 g", "14 g"]], t: "En desiliter veier ikke det samme av alt. Flere varer står i kapittel 8." },
      `Tre ting kan du likevel ikke gange.

      - **Tid.** Seksti porsjoner suppe koker ikke femten ganger så lenge. Linsene trenger de samme 15 minuttene. Det som tar lengre tid, er å få en stor gryte til å *begynne* å koke, og å skrelle femten ganger så mange gulrøtter.
      - **Fordamping.** En stor gryte er dypere og har mindre overflate for hver liter. Da damper det bort mindre vann. Hold igjen litt av vannet, og ha i resten til slutt hvis suppa trenger det.
      - **Smak.** Salt, chili og sterke krydder smaker ofte mer enn ventet i store mengder. Begynn med tre firedeler, og smak deg fram.`,
      { f: fig(620, 250, verk("kasserolle", 20, 92, 130) + TX(88, 244, "4 porsjoner", { s: 19 }) + TX(200, 142, "· 15", { s: 30, f: ROD, v: 800 }) + pil(166, 162, 236, 162, ROD, 4) + verk("gryte", 250, 6, 230) + TX(368, 244, "60 porsjoner", { s: 19 }) + TX(554, 66, "gang med 15:", { s: 18, v: 700 }) + TX(554, 92, "råvarer", { s: 18, v: 500 }) + TX(554, 134, "ikke:", { s: 18, v: 700, f: ROD }) + TX(554, 160, "tid\nalt vannet", { s: 18, v: 500 }), "En liten kasserolle med fire porsjoner og en stor gryte med seksti. Råvarene ganges med 15, men ikke tiden og ikke alt vannet."), t: "Samme oppskrift, to gryter" },
      `### Hva koster én porsjon?
      Hedda vil vite om suppa er dyr. Da må hun regne ut **porsjonsprisen**: hva råvarene i hele gryta koster, delt på antallet porsjoner. Trikset er at du ikke skal ta med prisen på hele pakka, bare den delen du bruker.`,
      { tab: [["Til 4 porsjoner", "Pakka", "Du bruker"], ["240 g linser", "44,00 per kg", "10,56"], ["2 gulrøtter, 240 g", "20,00 per kg", "4,80"], ["1 løk, 120 g", "22,00 per kg", "2,64"], ["1 boks tomat", "11,00", "11,00"], ["½ sitron", "6,00 per stk.", "3,00"], ["Olje, hvitløk, krydder", "", "5,00"], ["**I alt**", "", "**37,00**"]], t: "Priser i kroner. De er oppdiktet, men rimelige i 2026." },
      `37 kroner delt på 4 er 9,25 kroner per porsjon. Legg til et rundstykke og litt frukt, så er lunsjen på omtrent 14 kroner. Til sammenligning var råvarene i høst på 16,50, mye fordi rundstykkene og sausene ble kjøpt ferdige.

      Når du handler hjemme, gjør **enhetsprisen** jobben for deg. Den står med liten skrift på hyllekanten og sier hva varen koster per kilo eller liter. Den største pakka er ikke alltid den billigste, og den billigste er ikke billig hvis halvparten blir kastet.`,
      { rad: [{ f: F.prislapp({ navn: "Røde linser", pris: 22, mengde: "500 g", enhetspris: "44,00 kr per kg" }), t: "500 gram" }, { f: F.prislapp({ navn: "Røde linser", pris: 49.5, mengde: "900 g", enhetspris: "55,00 kr per kg" }), t: "900 gram" }], t: "Les det som står med liten skrift. Hvilken pakke gir mest for pengene?" },
      { snakk: "Hedda foreslår å sette opp prisen fra 25 til 30 kroner. «Fem kroner ganger seksti er tre hundre om dagen. Da er vi i mål.» Hva må være sant for at det skal stemme? Hvem går det ut over hvis det ikke gjør det?" },
      kort({ tittel: "Rød linsesuppe", porsjoner: 4, tid: "30 min", bilde: F.rett("suppe"), ting: [[3, "dl", "røde linser"], [2, "", "gulrøtter"], [1, "", "løk"], [2, "", "fedd hvitløk"], [2, "ss", "rapsolje"], [2, "ts", "malt spisskummen"], [1, "boks", "hakkede tomater (400 g)"], [9, "dl", "vann"], [1, "ts", "salt"], [0.5, "", "sitron"], "På toppen", ["", "", "yoghurt naturell og persille"]], utstyr: ["kasserolle", "sil", "stavmikser"], steg: ["Skyll linsene i en sil til vannet er nesten klart.", "Skjær løk og gulrøtter i små terninger, og finhakk hvitløken.", "Fres løken blank i oljen på middels varme. Ha i hvitløk og spisskummen, og rør i et halvt minutt.", "Ha i gulrøtter, linser, tomater og vann. Kok opp, og skum av.", "Småkok under lokk i 15–20 minutter, til linsene går i stykker når du rører.", "Ta kasserollen av plata, og kjør suppa glatt.", "Ha i salt og sitronsaft. Smak til."], tips: "Ingen av ingrediensene i selve suppa har melk eller gluten. Yoghurten står i en skål ved siden av." }),
      sjekk("Linsesuppe", "linsene er helt møre og suppa er tykk nok til å dekke baksiden av ei skje.", "Bytt spisskummen med timian eller ingefær. En boks kokosmelk i stedet for 4 dl av vannet gir en rundere suppe. Hold linsene hele hvis du liker noe å tygge på.", "Er den for tykk, har du i vann, litt om gangen. Smaker den flatt, mangler den ofte syre og ikke salt."),
    ], oppg: [
      { grad: 1, sp: "En oppskrift til 4 bruker 2 egg. Hvor mange egg trengs til 12?", svar: "12 : 4 = 3, og 3 · 2 = 6 egg." },
      { grad: 2, sp: "Hvilke av disse kan du gange med 15 når du går fra 4 til 60 porsjoner? a) mengden linser b) koketiden c) antall tallerkener", svar: "a) Ja. b) Nei, linsene trenger like lang tid. c) Ja." },
      { grad: 3, sp: "Regn om linsesuppa til 20 porsjoner: linser, gulrøtter, bokser tomat og vann.", svar: "20 : 4 = 5. 15 dl linser, 10 gulrøtter, 5 bokser tomat og 45 dl (4,5 liter) vann. Hold gjerne igjen litt av vannet." },
      { grad: 3, sp: "Et rundstykke fra bakeriet koster 6,50 kr, og kantina bruker 80 om dagen. Hva koster det på en uke med fem skoledager?", svar: "6,50 · 80 = 520 kr om dagen, og 5 · 520 = 2 600 kr i uka." },
      { grad: 4, sp: "Hedda vil sette opp prisen fra 25 til 30 kr. I dag selger kantina 60 porsjoner. Hvor mange må fortsatt kjøpe for at inntekten ikke skal bli lavere enn før?", svar: "Inntekten i dag er 60 · 25 = 1 500 kr. 1 500 : 30 = 50. Hvis mer enn ti slutter å handle, taper kantina på det." },
      { grad: 5, sp: "En kokk skalerer en gryterett fra 4 til 80 og ganger også chilien og vannet med 20. Hva blir sannsynligvis galt med retten, og hva burde kokken ha gjort?", svar: "Retten blir for tynn, fordi mindre vann damper bort for hver liter i en stor gryte. Den blir trolig også for sterk. Kokken burde ha holdt igjen vann, begynt med rundt tre firedeler av chilien, og smakt seg fram. Chili kan ikke tas ut igjen." }
    ] },

    { navn: "Det du ikke ser", ferd: ["mh8-bakterier"], km: "KM13635", antall: 3, inn: [
      `Torsdag ettermiddag finner Rigmor en kjele med ris på benken. Den har stått der siden lunsj dagen før. Risen er hvit og fin og lukter ingenting.

      «Vi kan vel bare koke den opp igjen?» sier Aslak.

      Rigmor tømmer den i den grønne dunken uten å svare, og setter så kjelen foran Aslak. Aslak skrubber, og Rigmor forklarer.`,
      `### Hva de trenger
      Det finnes bakterier i nesten all mat, og de fleste er ufarlige. Noen gjør nytte: yoghurt, ost og gjæret kål er laget av bakterier som får jobbe i fred. Problemet er de få artene som gjør deg syk, og hvor fort de blir mange.

      Bakterier trenger **næring, vann, varme og tid**. Når alt ligger til rette, deler hver bakterie seg i to på omtrent tjue minutter. Det høres langsomt ut helt til du regner på det.`,
      { tab: [["Tid", "Antall"], ["0", "100"], ["1 time", "800"], ["2 timer", "6 400"], ["3 timer", "51 200"], ["4 timer", "409 600"]], t: "Dobling hvert 20. minutt. Tre doblinger i timen er det samme som å gange med åtte." },
      `Vann er grunnen til at en pakke tørre linser holder i årevis, mens kokte linser må i kjøleskapet. Varme er grunnen til at vi har kjøleskap. Mellom **8 og 60 grader** er **faresonen**, der bakteriene formerer seg raskt.`,
      { f: F.bilde("temperaturer", { navn: true }), t: "Kulde setter dem på pause. Varme dreper de fleste.", stor: true },
      `Så tilbake til risen. I ris og pasta finnes en bakterie som heter *Bacillus cereus*. Den kan lage **sporer**, en slags hvileform som overlever koking. Står risen lunken, våkner sporene, og bakteriene kan lage en gift som *også* tåler koking. Derfor hjalp ikke Aslaks forslag. Du kan koke bort bakteriene, men ikke giften.

      Det er også grunnen til at nesa ikke er til å stole på her. Bakteriene som får mat til å lukte vondt, er stort sett andre enn dem som gjør deg syk.`,
      { sim: "matogtid", o: { temp: 20, timer: 6 }, tid: 6, t: "Mat som har stått framme i seks timer ved 20 grader" },
      `### Hvordan de reiser
      Bakterier har ikke bein. Noen må bære dem. Veien fra ett sted til et annet kaller vi en **smittevei**, og på et kjøkken er det tre av dem som betyr mest:

      - **Fra rå mat til ferdig mat**, på kniv, fjøl og hender. Dette er **krysskontaminering**. Den kuttede salaten blir ikke varmet opp etterpå, så det som havner på den, blir der.
      - **Fra folk.** Den som er magesyk eller har et sår på hånden, kan smitte alle som spiser. Noroviruset, som gir omgangssyke, trenger bare noen få partikler.
      - **Fra jord og vann**, på grønnsaker og bær som ikke er skylt.`,
      { f: F.bilde("korshygiene", { navn: true }), t: "Rått og ferdig hver for seg: egen fjøl, egen kniv, rene hender imellom", stor: true },
      { tab: [["Smittestoff", "Vanlig kilde", "Dette hjelper"], ["Campylobacter", "rå kylling, urent vann", "75 °C, egen fjøl"], ["Salmonella", "kylling, kjøtt, noen egg", "75 °C, egen fjøl"], ["E. coli (EHEC)", "kvernet kjøtt, grønt", "gjennomstek, skyll"], ["Listeria", "røkt og gravet fisk", "kaldt, kort lagring"], ["Norovirus", "folk som er syke", "hold deg hjemme"], ["Bacillus cereus", "lunken ris og pasta", "kjøl fort"]], t: "Du trenger ikke pugge navnene. Se heller på den siste kolonnen: Fem vaner stopper nesten alt." },
      `### Hvorfor kan en biff være rosa?
      På et helt stykke storfekjøtt sitter bakteriene på *utsiden*, og de dør når overflaten stekes. I kjøttdeig er utsiden kvernet inn i resten. Derfor skal burgere, kjøttkaker, kylling og farse ha **75 grader** innerst, mens en hel biff kan være rosa. Farge er et dårlig mål. Bruk termometer.`,
      { rad: [{ f: F.mat("biff", { b: 140 }), t: "bakteriene er utenpå" }, { f: F.mat("kjottdeig", { b: 140 }), t: "bakteriene er overalt" }, { f: F.steketermometer({ grader: 75, ting: "kjottdeig" }), t: "det eneste som gir svar" }] },
      `### Det farligste skjer etter middagen
      Den store gryta er kantinas største risiko. Ti liter suppe bruker lang tid på å bli kald, og midten kan stå i faresonen til neste morgen. Regelen er at varm mat skal fra **60 til 10 grader på høyst to timer**. Det klarer du bare hvis du hjelper til: Fordel maten i små, flate bokser, sett dem i kaldt vann, og la lokket være av til dampen er borte. Først når maten er kald, skal den i kjøleskapet. Setter du den inn varm, varmer den opp melka ved siden av.

      Rester holder i to til fire dager. Når du varmer dem, skal de være rykende varme helt inn.`,
      { feil: "Jeg skyller kyllingen under springen, så blir bakteriene borte.", rett: "Vannet spruter bakteriene utover vasken, benken og deg. Det er varmen som dreper dem. La kyllingen gå rett fra pakka til panna, og vask hendene etterpå." },
      { gjor: `Sett et glass vann med termometer på den øverste hylla i kjøleskapet hjemme, og et på den nederste. Les av neste dag.

      Det skal stå **4 grader eller mindre**. Ofte er det flere grader forskjell på hyllene, og døra er varmest. Det er derfor kjøttdeigen skal nederst og sennepen kan stå i døra.`, navn: "Mål kjøleskapet" },
      { regel: "**1. Vask** hendene med såpe, og gni i minst tjue sekunder før du skyller: før du begynner, etter rått kjøtt, og etter at du har vært på do.\n\n**2. Skill** rått og ferdig. Egen kniv, egen fjøl.\n\n**3. Varm** farse og kylling til 75 grader, og hold varm mat over 60.\n\n**4. Kjøl** fort, og hold kjøleskapet på 4 grader.\n\n**5. Hold deg borte** fra kjøkkenet når du er magesyk, og to døgn etter at du er frisk.", navn: "Fem vaner" },
      `Ris som er kjølt *riktig*, er derimot en gave. Stekt ris blir faktisk best med kald ris fra dagen før, fordi kornene har tørket litt og ikke klistrer seg sammen.`,
      kort({ tittel: "Stekt ris med egg og grønnsaker", porsjoner: 2, tid: "15 min", bilde: F.rett("stektris"), ting: [[4, "dl", "kald, kokt ris fra i går"], [2, "", "egg"], [1, "", "gulrot"], [1, "", "løk"], [1, "dl", "frosne erter"], [2, "ss", "rapsolje"], [1.5, "ss", "soyasaus"]], utstyr: ["stor stekepanne eller wok"], steg: ["Bruk bare ris som ble kjølt raskt og har stått i kjøleskapet.", "Skjær gulrot og løk i små terninger. Pisk eggene med en gaffel.", "Stek gulrot og løk i halvparten av oljen på høy varme i 3 minutter.", "Ha i risen. Rør, og la den bli rykende varm.", "Skyv risen til side, hell i resten av oljen og eggene, og rør til de stivner.", "Bland alt med erter og soyasaus. Stek i 2 minutter til."], tips: "Vanlig soyasaus er laget med hvete. Bruk glutenfri soyasaus hvis noen har cøliaki." }),
      sjekk("Stekt ris", "det ryker av risen i hele panna, egget er stivnet og kornene ligger hver for seg.", "Alt du har i små mengder, passer her: paprika, brokkoli, mais, rester av kylling. Uten egg bruker du terninger av tofu.", "Ble den til en klump, var risen fortsatt varm, eller panna for full. Stek i to omganger."),
    ], oppg: [
      { grad: 4, sp: "En bakterie dobler antallet hvert 20. minutt. Det er 200 bakterier per gram i en salat klokka 11.00. Hvor mange er det klokka 13.00 hvis den blir stående i romtemperatur? Hvorfor blir svaret i virkeligheten sjelden helt nøyaktig?", svar: "To timer er seks doblinger: 200 · 2 · 2 · 2 · 2 · 2 · 2 = 200 · 64 = 12 800. I virkeligheten avhenger det av temperaturen, hvor mye vann og syre det er i maten, og hvilken bakterie det er. De bruker også litt tid på å komme i gang." },
      { grad: 5, sp: "Kantina har ti liter linsesuppe til overs klokka 12.00. Skriv en rutine på fire punkter som gjør at den trygt kan brukes i morgen, og forklar hvorfor hvert punkt er med.", svar: "For eksempel: 1) Del suppa i flate bokser, så varmen kommer fort ut. 2) Sett boksene i kaldt vann uten lokk, og mål at den går fra 60 til 10 grader på høyst to timer. 3) Sett lokk på, skriv dato, og sett den i kjøleskap på 4 grader. 4) Varm den til den er rykende varm, over 70 grader helt gjennom, og bare én gang. Alternativet er å fryse den." }
    ] },

    { navn: "Kniver, panner og maskiner", ferd: ["mh8-redskap"], km: "KM13635", antall: 3, inn: [
      `Den første som skjærer seg i kantina, er Hedda. Kniven var ikke skarp. Den var sløv, og den gled på et tomatskinn.

      Det overrasker mange, men det er den sløve kniven som er farligst. En skarp kniv går dit du vil. En sløv må presses, og når den endelig slipper taket, går den dit den selv vil.`,
      `### Tre kniver er nok
      En **kokkekniv** er arbeidshesten: grønnsaker, kjøtt, urter. En **grønnsakskniv** er til det små, som å rense et eple. En **brødkniv** har tagger og sager seg gjennom alt med hard skorpe og myk midte, også tomater. Resten av knivblokka er pynt.`,
      { rad: [{ f: F.redskap("kokkekniv", { b: 150 }), t: "kokkekniv" }, { f: F.redskap("gronnsakskniv", { b: 150 }), t: "grønnsakskniv" }, { f: F.redskap("brodkniv", { b: 150 }), t: "brødkniv" }] },
      `### Hånden som holder maten
      Alle ser på hånden med kniven. Det er den andre som er i fare. Trekk fingertuppene inn, så hånden ser ut som en klo. Det heter **bjørneklo**. Bladet glir langs knokene, og fingertuppene er ikke der kniven er. I **vippegrepet** blir spissen av kniven stående på fjøla, mens bladet vippes opp og ned. Skal du dele noe rundt i to, bruker du **tunnelgrepet**: Hånden lager en bro over maten, og kniven går under.`,
      { f: F.bilde("skjaereteknikk", { navn: true }), t: "Bjørneklo. Hold på bladet der det møter skaftet, så styrer du bedre.", stor: true },
      `Legg en fuktig klut under skjærefjøla, så ligger den stille. Er det noe rundt, som en løk eller en potet, lager du en flat side først og legger den ned.

      Løk er den beste øvelsen som finnes. Lagene i løken gjør halve jobben for deg, så lenge du lar roten være i fred til slutt. Det er den som holder alt sammen.`,
      { f: F.bilde("lokkutt", { navn: true }), t: "Slik hakker du løk", stor: true },
      `### Hvorfor like biter?
      Varmen bruker tid på å komme inn til midten. Er bitene ulike, blir de små til mos før de store er møre. Det har altså ingenting med pynt å gjøre. Små biter blir fortere ferdige enn store, og det kan du bruke: Har du dårlig tid, kutter du mindre.`,
      { f: F.bilde("kutt", { navn: true }), t: "Ulike måter å kutte på gir ulik koketid og ulik følelse i munnen", stor: true },
      `### Hold den skarp
      Vask kniven for hånd, og tørk den med en gang. I oppvaskmaskinen slår den mot annet utstyr. Legg den aldri skjult i oppvaskvannet, der neste hånd finner den. Skjær på tre eller plast, aldri på tallerken eller stein.

      Et **slipestål** retter opp eggen når den har bøyd seg litt. En **brynestein** sliper bort litt stål og lager en ny egg. Hold kniven i en vinkel på 15–20 grader mot steinen. For en kokkekniv er det litt over en centimeter fra steinen opp til knivryggen. Klassen finner en brynestein på ønskelista til neste uke, og Rigmor viser hvordan. Tomaten er prøven: Skjærer kniven seg gjennom skinnet av sin egen tyngde, er den skarp.`,
      `### Panna avgjør
      Panner ser like ut, men de tåler ulike ting.`,
      { tab: [["Panne", "God til", "Pass på"], ["Slippbelegg", "egg, fisk, pannekaker", "middels varme, ikke stål mot belegget"], ["Støpejern", "biff, flatbrød, sprø poteter", "tørk den helt, smør tynt med olje"], ["Stål", "det meste, også sauser", "varm panna før du har i fettet"]], t: "Støpejern ruster hvis det står vått. Ruster den likevel, kan den skrubbes ren og brennes inn med olje på nytt." },
      { f: fig(640, 214, verk("stekepanne", 18, 20, 180) + TX(108, 200, "steke", { s: 19 }) + verk("kasserolle", 246, 26, 160) + TX(326, 200, "koke", { s: 19 }) + verk("wok", 446, 20, 184) + TX(538, 200, "wokke", { s: 19 }), "En stekepanne, en kasserolle og en wok"), t: "Stekepanna har lave kanter, så dampen slipper bort. Kasserollen holder på den." },
      `### Maskiner
      Maskiner på kjøkkenet har én regel: **Trekk ut støpselet før du tar på knivene.** Et uhell med startknappen er nok. Bruk staven som følger med, ikke fingrene, når du skal dytte noe ned i en foodprosessor, og vent til kniven står helt stille før du åpner.

      Stavmikseren holdes *under* overflaten så lenge den går, ellers spruter den. Er suppa varm, tar du gryta av plata først.`,
      { visste: "Når du kutter løk, ødelegger kniven cellene i den. Da møtes to stoffer som lå hver for seg, og de blir til en gass som svir i øynene. En skarp kniv knuser færre celler enn en sløv. Det finnes altså en grunn til å slipe kniven før du går løs på femten løker." },
      { gjor: `Kutt tre gulrøtter: én i skiver på 2 cm, én i terninger på 1 cm og én i tynne staver. Kok dem i hver sin kasserolle, og start klokka når vannet koker.

      Stikk med en spiss kniv hvert andre minutt, og skriv ned når hver av dem er mør. Du vil se at stavene er ferdige lenge før de tykke skivene. Det er den *korteste* veien inn til midten som teller.`, navn: "Hvor mye betyr størrelsen?" },
      kort({ tittel: "Råkost med eple og kål", porsjoner: 4, tid: "15 min", bilde: F.rett("rakost"), ting: [[300, "g", "hodekål"], [2, "", "gulrøtter"], [1, "", "eple"], [1, "dl", "yoghurt naturell"], [1, "ss", "sitronsaft"], [1, "ts", "honning"], [1, "krm", "salt"]], utstyr: ["kokkekniv", "skjærefjøl", "rivjern"], steg: ["Del kålen i båter gjennom stilken, så den holder sammen. Legg en flat side ned.", "Skjær kålen i så tynne strimler du klarer. Bruk bjørneklo.", "Riv gulrøttene. Slutt i god tid før fingrene når rivjernet.", "Del eplet i fire, fjern kjernehuset og skjær det i tynne staver.", "Rør sammen yoghurt, sitronsaft, honning og salt. Vend alt sammen."], tips: "Bytt yoghurten med 2 ss rapsolje hvis noen ikke tåler melk. Honning skal ikke gis til barn under ett år." }),
      sjekk("Råkost", "strimlene er så tynne at de bøyer seg, og alt er dekket av et tynt lag dressing. Det er kutteteknikken du øver på her, så se på strimlene og ikke på klokka.", "Rødkål, kålrot og pære går like godt. Rosiner eller solsikkefrø gir noe å bite i.", "Er den vassen, har den stått for lenge. Saltet trekker vann ut av kålen, så bland inn dressingen rett før servering."),
    ], oppg: [
      { grad: 4, sp: "En oppskrift sier at rotgrønnsakene skal i «grove biter» og bakes i 40 minutter. Du har bare 25 minutter. Hva gjør du, og hvorfor virker det?", svar: "Kutt dem mindre, for eksempel i terninger på rundt 1 cm. Da er veien inn til midten kortere, og varmen når fram fortere. Spre dem utover panna, og sjekk dem tidlig, for små biter brenner seg også fortere." },
      { grad: 5, sp: "Kantina har 1 000 kroner til utstyr. Velg mellom en ny kokkekniv (450), en brynestein (190), to steketermometre (300), et minuttur (150) og en liten foodprosessor (900). Begrunn valget med hva som gjør størst forskjell for trygghet, tid og kvalitet.", svar: "Et godt svar holder seg innenfor budsjettet og sier hva hver ting løser. For eksempel brynestein, termometre og minuttur til 640 kr: steinen gjør alle de gamle knivene skarpe, termometrene gjør kylling og rester trygge, og minutturet hindrer at noe brenner. Foodprosessoren sparer tid, men tar nesten hele budsjettet og gjør ingenting for tryggheten." }
    ] },

    { navn: "Test deg selv", inn: [
      `Fredag 11. desember klokka 14 er den første uka over. Pastaen kom på bordet samtidig med sausen, tre dager på rad. Ingen har blitt syke. Rigmor har sagt «ikke dumt» én gang, til Linh, om en merkelapp.

      På benken ligger **vaktloggen**, en grønn skrivebok der hver vakt skal skrive det neste vakt trenger å vite. De har ulike oppfatninger av hva det er.`,
      { les: "Vaktloggen, uke 50", av: "Oppdiktet", tekst: `**Mandag, Hedda.** Pasta klar 10.40. Saus klar 11.25. Lærdom: 45 minutter er en lang tid å stå og se på pasta. Ny regel: Den som koker pasta, skal først spørre hvor sausen er.

      **Tirsdag, Yusuf.** Målte ovnen. Den sier 200 og er 185. Alt vi baker, må stå litt lenger enn det står i oppskriften, eller vi må lære ovnen å snakke sant.

      **Onsdag, Linh.** Jeg vasket sleiva, og så brukte noen den i pastavannet, og så i min suppe. Det holder at én person glemmer det. Fra i dag har den glutenfrie sleiva rød tape på skaftet. Rør du den, må du flytte utenlands.

      **Torsdag, Aslak.** Ris. Jeg vil ikke snakke om det. Jo, forresten: Suppe i flate bokser, fem centimeter dyp, ble 9 grader på en time og førti minutter i kaldt vann. Den store gryta var 31 grader inni etter like lang tid.

      **Fredag, Hedda.** Skar meg i fingeren med den sløve kniven. Plaster, hanske og ny jobb i kassa. Kassa har ingen egg.` },
      `Aslaks notat er det mest verdifulle i hele boka, for det er en **måling**. Den store gryta og de flate boksene inneholdt den samme suppa. Forskjellen er hvor langt varmen må gå for å slippe ut. Fem centimeter er kort, tretti er langt. Etter hundre minutter var den ene trygg å sette i kjøleskapet. Den andre sto midt i faresonen med hele kvelden foran seg.

      Linhs notat handler om noe annet. **Cøliaki** er ikke en smak eller et valg. Gluten skader tarmen hos den som har sykdommen, og det skal svært lite til. Derfor nytter det ikke å være nesten nøye. Rød tape er billig.

      Så åpner Hedda kassaboka.`,
      kassa(0),
      `Tre hundre i minus. Det er seksti kroner om dagen, på kronen det samme som i høst.

      De ser på tallet alle sammen. Det er rart å ha arbeidet så hardt for å komme til nøyaktig samme sted.

      «Men vi gjorde jo alt *riktig*», sier Hedda.

      «Ja», sier Rigmor. «Og det var ikke det som var galt.» Hun peker på brynesteinen i utstyrskatalogen. «Trettifem dager igjen. Hva har dere tenkt å gjøre på mandag?»`,
      { f: F.bilde("forstehjelp", { navn: true }), t: "Henger ved vasken: hva du gjør når noe går galt", stor: true },
      `Det Rigmor sier, er mer enn en mager trøst. Tryggheten og planen er grunnmuren. Uten dem hjelper det ikke hvor god maten er, eller hvor billig. Men en grunnmur alene er ikke et hus, og den tjener ikke penger.

      Før du går videre, bør du kunne svare på dette uten å bla: Hva er forskjellen på aktiv og passiv tid? Hvilke temperaturer ligger faresonen mellom? Hvor skal fingertuppene være når du kutter? Hvordan får du ti liter suppe trygt ned i temperatur?`
    ], oppg: [
      { grad: 1, sp: "Hvilken temperatur skal kylling og kjøttdeig ha innerst før de er trygge?", svar: "75 grader." },
      { grad: 2, sp: "Er dette aktiv eller passiv tid? a) å hakke løk b) å la deigen heve c) at kyllingen hviler d) å røre i en saus", svar: "a) Aktiv. b) Passiv. c) Passiv. d) Aktiv." },
      { grad: 2, sp: "Du brenner deg på ei varm langpanne. Hva gjør du, og hvor lenge?", svar: "Skyller med rennende vann på omtrent 20 grader i opptil 20 minutter. Ikke is, smør eller olje. Si fra til en voksen, og oppsøk lege hvis brannsåret er stort, dypt eller sitter i ansiktet, på hender eller føtter." },
      { grad: 3, sp: "Finn tre feil: «Først kuttet jeg den rå kyllingen. Så snudde jeg fjøla og kuttet salaten på den andre siden. Kyllingen stekte jeg til den ikke var rosa lenger. Resten sto på benken til neste dag, for den må jo bli kald før den settes inn.»", svar: "Å snu fjøla er ikke nok, for saft renner ned på undersiden, og kniven og hendene er de samme. Farge er ikke et sikkert tegn, så bruk termometer og sjekk at det er 75 grader. Resten skal kjøles fort, ned til 10 grader på høyst to timer, og ikke stå på benken over natta." },
      { grad: 3, sp: "Et måltid skal på bordet klokka 18.15. Gryteretten trenger 20 minutter forarbeid og 90 minutter på plata. Risen trenger 25 minutter, salaten 10. Lag en tidsplan.", svar: "16.25: begynn på gryta. 16.45: gryta småkoker. 17.50: sett på risen. 18.05: lag salaten. 18.15: server. En god plan har også litt buffer, for eksempel ved å begynne ti minutter tidligere." },
      { grad: 4, sp: "I uke 50 laget kantina 400 porsjoner og solgte 300. Hva kostet råvarene i én porsjon, og hva sitter kantina igjen med per solgte porsjon før de faste utgiftene er betalt?", svar: "Råvarene kostet 6 600 : 400 = 16,50 kr per porsjon som ble laget. Inntekten var 7 500 kr. 7 500 − 6 600 = 900 kr, og 900 : 300 = 3 kr per solgte porsjon. Det er mye mindre enn 25 − 16,50 = 8,50, og det er verdt å lure på hvorfor." },
      { grad: 5, sp: "Rigmor sier at det de gjorde riktig, «ikke var det som var galt». Hva kan hun mene? Skriv to forslag til hva underskuddet kommer av, og hvilke tall du ville ha samlet inn for å sjekke dem.", svar: "Hun mener at god planlegging og hygiene er nødvendig, men at det ikke gjør noe med regnestykket. Forslagene kan være mange: prisen er for lav, råvarene for dyre, for få kunder, for mye mat blir igjen, eller de faste utgiftene er for høye. Det viktige er at du foreslår noe som kan *måles*, for eksempel hvor mange som går forbi, hva hver vare koster, eller hvor mye som blir kastet." }
    ] }
  ],
  sam: ["Regn tiden bakover fra serveringen. Begynn med det som tar lengst tid, og legg inn en buffer.", "Aktiv tid er når du arbeider, passiv tid når maten passer seg selv. Bruk den passive.", "Gang råvarene når du skalerer, men ikke tiden. Smak deg fram med salt og sterke krydder.", "Bakterier trenger næring, vann, varme og tid. Faresonen er 8–60 °C.", "Kylling, farse og oppvarmede rester skal ha 75 °C. Kjøl varm mat fra 60 til 10 °C på høyst to timer.", "Hold rått og ferdig fra hverandre. Hold deg hjemme når du er syk.", "En skarp kniv er tryggere enn en sløv. Bruk bjørneklo, og trekk ut støpselet før du tar på knivene i en maskin."] }
]);
}
