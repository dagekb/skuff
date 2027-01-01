/* Kunst og håndverk 8: «Stol nr. 14». Fjorten like stoler fra forsamlingshuset Fram i Hallvika skal repareres og få et nytt skilt. En av dem er laget av noen andre.
   Hallvika, huset, menneskene, stolene og papirene er funnet på (boka sier det selv under «Slik bruker du boka»). Teknikkene, kunstverkene, årstallene i kunsthistorien, lovene og tallene er ekte (sjekket mot faktagrunnlaget, desember 2026).
   PERSONENE i dag: 8A ved Hallvika skole (Silje, Matheo, Bashir, Hedvig), læreren Viggo Berntsen, husstyrets leder Torill Hagen, Unni Strand (f. 1956).
   PERSONENE før: Nils Aasen, snekker, 1904–1979 · Arne Vik, lærling hos Aasen fra 1957, 1941–2015 · Ottar Moe, sløydlærer, 1912–1988, ansatt høsten 1954 · Odd Strand, båtbygger, 1925–1994 · Dagny Strand, sydame, 1929–2003 (Unnis mor, Odds søster).
   TIDSLINJEN: søndag 20.6.1937 huset åpner · tidligst lørdag 14.4.1951 nr. 14 males blå (avisa) · lørdag 7.11.1953 fotografiet · høsten 1954 Moe ansettes · mandag 3.3.1958 møteboka: «Vi har én fra før» · mandag 15.9.1958 regningen «13 stoler etter modell à 48,– = 624,–»
     · oktober 1958 alle fjorten males grønne · 1961 numrene males på · 1987 jubileumsboka: «De fjorten stolene ble tegnet og laget av snekker Nils Aasen i 1958» (feil på to måter)
     · mandag 24.8.2026 stolene kommer til skolen · mandager i 2026–27 · lørdag 8.5.2027 huset åpner igjen.
   MÅLENE i mm (alle fjorten): sete 400 x 380 x 20, setehøyde 430, rygghøyde 800. Forbein 2 à 410 x 30 x 30 (410 + 20 = 430). Bakbein 2 à 800 x 30 x 30. Sarg 4, 300 x 60 x 20 mellom beina. Stag 2, 300 x 30 x 20. Ryggbrett 2, 300 x 80 x 20.
     Utvendig ramme 360 x 360, setet stikker 20 ut foran og på sidene. Vekt: nr. 1–13 av furu 7942 cm³ · 0,52 = 4,1 kg. Nr. 14 har bein av bjørk (2178 cm³ · 0,63) og resten furu (5764 · 0,52) = 4,4 kg. Regnet over med skript.
   SPORENE: 1 regningen («13 stoler etter modell», står fra første side). 1B rette, skrå sagspor av håndsag, buer av sirkelsag på de tretten. 1C 0,3 kg tyngre, bein av bjørk, tapper i stedet for plugger. 1F (1E lærer bort mønsterhakkene) små hakk i endene (ett mot ett, to mot to) og rester av blått kritt; brunt hudlim som løses av varmt vann.
     2A beina er kappet 30 mm ETTER at stolen var blå (460 → 430). 2B hullet i høyre sarg: slitt på nr. 14, urørt på de tretten, som altså har arvet det. 2C alle har samme mål. 3B malingen: nr. 14 tre–blå–grønn, de andre tre–grønn. 3D fotografiet fra 1953 viser stolen med pose på knaggen.
     4A speilvendt avisavtrykk i den blå malingen: lørdag 14. april 1951. 5A de tretten har stempelet N. AASEN, nr. 14 et lite merke (en nål gjennom en ring) som også er brodert på en duk i huset. 5B systua på loftet.
   LØSNINGEN (kommer i kapittel 6, og skal ikke røpes i ordliste, alt-tekster, kapittelnavn, bakside eller fasit før det): nr. 14 er ikke den siste stolen, men den første. Dagny Strand tegnet og laget den våren 1951, og Aasens tretten er kopier av den. Hun brukte sydamens måte å merke på: mønster i papir, hakk og skredderkritt.
     Aasen løy ikke: «etter modell» sto på regningen. Feilen kom i jubileumsboka. Aasen ute: stempel, regning, «etter modell». Vik ute: ti år i 1951. Moe ute: kom til bygda i 1954, etter bildet. Odd ute: merket, krittet og hakkene. Papirmønsteret hos Unni passer på alle fjorten. 8A lager nr. 15 etter det.
   Hjelperne deles gjennom BOKER["kunst-8"].v. Kapittel 1 står her, resten i kunst-8b.js … */
{
const S = "var(--ink)", ROD = "#b8432f", GRONN = "#5f7d5b", BLA = "#3f78a8", GUL = "#e4ae3a", GRA = "#8d929b", PAPIR = "#fbf6ea", TRE = "#dcb27a", BJORK = "#ecd3a4", STAL = "#d5dade", MORK = "#4a3521";
const P = (d, f = "none", w = 2.2, s = S, x = "") => `<path d="${d}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"` : ""} ${x}/>`;
const C = (x, y, r, f = "#fff", w = 2.2, s = S, k = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const E = (x, y, a, b, f = "#fff", w = 2.2, s = S, k = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(b)}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const R = (x, y, b, h, f = "#fff", r = 3, w = 2.2, s = S, k = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}"${w ? ` stroke="${s}" stroke-width="${w}"` : ""} ${k}/>`;
const G = (x, y, s, inni, v = 0) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${v})` : ""}${s !== 1 ? ` scale(${s})` : ""}">${inni}</g>`;
const TX = (x, y, t, { s = 18, f = S, a = "middle", v = 600, k = "" } = {}) => String(t).split("\n").map((l, i) => `<text x="${rd(x)}" y="${rd(y + i * s * 1.22)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${k}>${escT(l)}</text>`).join("");
const strek = (d, f = S, w = 2.2, x = "") => P(d, "none", w, f, x);
const pil = (x1, y1, x2, y2, f = S, w = 2.6) => { const v = Math.atan2(y2 - y1, x2 - x1), l = 6 + w * 2.6, q = u => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`; return strek(`M${rd(x1)} ${rd(y1)}L${rd(x2 - l * .7 * Math.cos(v))} ${rd(y2 - l * .7 * Math.sin(v))}`, f, w) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.42)}L${q(-.42)}Z" fill="${f}"/>`; };
const fig = (b, h, inni, alt, maks) => F.svg(b + 8, h + 8, `<g transform="translate(4 4)">${inni}</g>`, { alt, maks: maks || b });
const inn = (svg, x, y, b, h) => svg.replace(/^[\s\S]*?<svg[^>]*?viewBox="([^"]*)"[^>]*>/, (_, v) => `<svg x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" viewBox="${v}">`).replace(/<\/svg>[\s\S]*$/, "</svg>");
const seri = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join("");
let nr = 0; const nyId = () => "ku8" + (++nr).toString(36);
const klipp = (form, inni) => { const i = nyId(); return `<clipPath id="${i}">${form}</clipPath><g clip-path="url(#${i})">${inni}</g>`; };

/* ---------- Stolen ---------- tegnet i skrå projeksjon med de ekte målene. o: tone ("gronn", "bla", "tre"), nr, knagg (pose), lang (460 mm setehøyde), s (skala) */
const TONER = { gronn: ["#7f9b79", "#a3bb9b", "#5d7859"], bla: ["#6d95b8", "#96b7d1", "#4b7296"], tre: ["#dfb67e", "#efd2a3", "#bf9258"], graa: ["#9a9a9a", "#c0c0c0", "#747474"], hvit: ["#fff", "#fff", "#eceae4"] };
const stol = (o = {}) => {
  const [f, t, r] = TONER[o.tone || "gronn"], [bf, bt, br] = o.bein ? TONER[o.bein] : [f, t, r], w = o.w || 2.4, dz = o.lang ? 30 : 0, pt = (x, y, z) => `${rd(x + y * .42)} ${rd(-(z + dz) - y * .3)}`;
  const boks = (x, y, z, b, d, h, [a, c, e] = [f, t, r]) => P(`M${pt(x, y, z)}L${pt(x + b, y, z)}L${pt(x + b, y, z + h)}L${pt(x, y, z + h)}Z`, a, w) + P(`M${pt(x, y, z + h)}L${pt(x + b, y, z + h)}L${pt(x + b, y + d, z + h)}L${pt(x, y + d, z + h)}Z`, c, w) + P(`M${pt(x + b, y, z)}L${pt(x + b, y + d, z)}L${pt(x + b, y + d, z + h)}L${pt(x + b, y, z + h)}Z`, e, w);
  const B = [bf, bt, br], ned = -dz; let u = "";
  u += boks(20, 350, ned, 30, 30, 410 + dz, B) + boks(50, 355, 350, 300, 20, 60) + boks(350, 350, ned, 30, 30, 410 + dz, B);
  u += boks(25, 50, 350, 20, 300, 60) + boks(25, 50, 130, 20, 300, 30);
  u += boks(355, 50, 130, 20, 300, 30) + boks(355, 50, 350, 20, 300, 60);
  if (o.hull !== 0) { const [hx, hy] = pt(375, 110, 380).split(" ").map(Number); u += E(hx, hy, 4, 6, "#2b2118", 1.4) + (o.knagg ? strek(`M${hx} ${hy}l16 5`, MORK, 7) + strek(`M${hx + 12} ${hy + 4}q-16 26 -14 46M${hx + 14} ${hy + 4}q22 24 20 46`, S, 2.4) + P(`M${hx - 12} ${hy + 50}q18 -8 46 0q16 52 -4 84q-24 8 -40 0q-16 -34 -2 -84Z`, o.pose || "#c9b28a", w) : ""); }
  u += boks(20, 20, ned, 30, 30, 410 + dz, B) + boks(50, 25, 350, 300, 20, 60) + boks(350, 20, ned, 30, 30, 410 + dz, B);
  u += boks(0, 0, 410, 400, 380, 20) + seri(3, i => strek(`M${pt(0, 95 * (i + 1), 430)}L${pt(400, 95 * (i + 1), 430)}`, S, w * .45, 'opacity=".5"'));
  u += boks(20, 350, 430, 30, 30, 370, B) + boks(50, 355, 560, 300, 20, 80) + boks(50, 355, 700, 300, 20, 80) + boks(350, 350, 430, 30, 30, 370, B);
  if (o.nr) { const [x, y] = pt(200, 355, o.ns ? 712 : 722).split(" ").map(Number); u += TX(x, y, o.nr, { s: o.ns || 50, f: o.nrf || "#f7f2e2", v: 700 }); }
  return u;
};
const stolfig = (o, alt, maks = 300) => fig(590, 940, G(10, 930, 1, stol(o)), alt, maks);
const rekke = (n, fra = 1, o = {}, valg = {}) => { const s = valg.s || .17, dx = valg.dx || 88; return seri(n, i => G(valg.x || 6 + i * dx, valg.y || 158, s, stol({ w: 6, hull: 0, ns: 84, ...o, nr: fra + i, ...(valg.for || (() => ({})))(fra + i) }))); };

/* ---------- Tabeller og kort som går igjen ---------- */
const spor = (l, t) => ({ tab: [["Det vi ser", "Det kan bety", "Det vi ikke vet"], ...l], t: t || "Fra arbeidsboka til 8A. Skriv din egen kolonne nummer to før du leser videre." });
let arb = 0;
const arbeid = (n, navn, o) => ({ gjor: `**Tid:** ${o.tid}\n\n**Du trenger:** ${o.trenger}${o.bytt ? `\n\n**Kan byttes:** ${o.bytt}` : ""}${o.trygt ? `\n\n**Trygt:** ${o.trygt}` : ""}`, navn: `Arbeid ${n}: ${navn}`, ...(o.f ? { f: o.f, side: true } : {}) });
const sjekk = (navn, godt, galt, ditt) => ({ regel: `**Godt nok når** ${godt}\n\n**Går det galt?** ${galt}\n\n**Gjør det til ditt:** ${ditt}`, navn: navn + ": sjekk, rett opp, gjør om" });
const kv = (id, maks = 420, o = {}) => ({ f: F.kunstverk(id, { tittel: true, maks, ...o }) });
const steg = (id, o) => ({ f: F.teknikkark(id, o), stor: true });
// Mål med piler i begge ender: mm(x1, y1, x2, y2, tekst, side)
const mm = (x1, y1, x2, y2, t, o = {}) => { const lodd = Math.abs(x1 - x2) < 1, mx = (x1 + x2) / 2, my = (y1 + y2) / 2, k = o.f || BLA; return pil(mx, my, x1, y1, k, 1.8) + pil(mx, my, x2, y2, k, 1.8) + (lodd ? `<g transform="rotate(-90 ${rd(mx - 9)} ${rd(my)})">${TX(mx - 9, my, t, { s: o.s || 18, f: k, v: 700 })}</g>` : TX(mx, my + (o.under ? 21 : -8), t, { s: o.s || 18, f: k, v: 700 })); };

/* ---------- Forsiden ---------- fjorten stoler stablet på et gulv, sett rett på */
const forside = () => {
  const gulv = P("M0 400H1000V680H0Z", "#b98a55", 0) + seri(9, i => strek(`M${i * 125} 400L${-420 + i * 230} 680`, "#8f6538", 3)) + strek("M0 400H1000", "#5d4022", 5);
  const vegg = R(0, 0, 1000, 400, "#e9e0c8", 0, 0) + seri(21, i => strek(`M${i * 50} 0V400`, "#d6caaa", 3)) + R(0, 366, 1000, 36, "#7d5a34", 0, 4, "#5d4022");
  const vindu = R(80, 24, 230, 170, "#fdfaf0", 4, 6, "#7d5a34") + R(98, 42, 92, 134, "#bcd6e2", 0, 3, "#7d5a34") + R(200, 42, 92, 134, "#cfe2e8", 0, 3, "#7d5a34");
  const skilt = R(620, 40, 300, 124, "#f7f1df", 4, 5, "#7d5a34") + TX(770, 92, "14 STOLER", { s: 40, f: "#3d2c18", v: 800, k: 'letter-spacing="3"' }) + TX(770, 138, "laget av ?", { s: 32, f: "#b8432f", v: 700 });
  const bak = seri(7, i => G(16 + i * 139, 470, .236, stol({ w: 6, nr: i + 1, hull: 0, ns: 84 }))), foran = seri(7, i => G(6 + i * 140, 658, .25, stol({ w: 6, nr: i + 8, ns: 84 })));
  return fig(1000, 680, klipp(`<rect width="1000" height="680" rx="10"/>`, vegg + vindu + skilt + gulv + bak + foran), "Fjorten grønne trestoler med numrene 1 til 14 står på to rekker i et rom med panel. På veggen henger et skilt der det står: 14 stoler, laget av hvem?");
};
const V = { S, ROD, GRONN, BLA, GUL, GRA, PAPIR, TRE, BJORK, STAL, MORK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, klipp, nyId, stol, stolfig, rekke, TONER, spor, arbeid, sjekk, kv, steg, mm };

/* ---------- Figurer til kapittel 1 ---------- */
// Sagspor på en flate: "hand" gir skrå, litt ujevne linjer, "sirkel" gir buer
const sagflate = (x, y, b, h, slag, f = TRE) => klipp(`<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="4"/>`, R(x, y, b, h, f, 4, 0) + seri(5, i => strek(`M${x} ${y + h * (i + .5) / 5}q${b / 4} ${i % 2 ? 9 : -9} ${b / 2} 0t${b / 2} 0`, "#b98a4e", 2, 'opacity=".45"')) + (slag === "hand" ? seri(Math.ceil(b / 13) + 6, i => { const a = [0, 3, -2, 4, 1, -3, 2][i % 7], X = x - 60 + i * 13 + a; return strek(`M${X} ${y + h}L${X + 44 + a} ${y}`, "#6d4a22", [1.6, 2.6, 2, 3][i % 4]); }) : seri(Math.ceil(b / 15) + 9, i => { const X = x - 90 + i * 15; return strek(`M${X} ${y + h}Q${X + 62} ${y + h * .55} ${X + 74} ${y}`, "#6d4a22", 2.2); }))) + R(x, y, b, h, "none", 4, 2.4);
const sagsporfig = navn => fig(620, 230, sagflate(6, 10, 290, 160, "hand") + sagflate(324, 10, 290, 160, "sirkel") + (navn ? TX(151, 206, navn[0], { s: 21 }) + TX(469, 206, navn[1], { s: 21 }) : TX(151, 206, "A", { s: 24 }) + TX(469, 206, "B", { s: 24 })), "To saget treflater side om side. Den venstre har skrå, rette striper med litt ulik avstand. Den høyre har like, buede striper.", 620);
// Side fra prosessboka: skisse, notater, prøve og dato
const prosesside = () => fig(640, 430, R(6, 6, 306, 416, PAPIR, 4, 2.4) + R(318, 6, 306, 416, PAPIR, 4, 2.4) + strek("M315 10V418", GRA, 3)
  + TX(26, 42, "Bordskåner, uke 38", { s: 20, a: "start", v: 700 }) + inn(F.treskjot("kryss", { vis: "fra", b: 200 }), 22, 58, 190, 130) + TX(232, 92, "for trang!", { s: 18, f: ROD }) + pil(230, 98, 176, 118, ROD) + TX(26, 226, "Prøvde: sage midt på streken.", { s: 18, a: "start", v: 500 }) + TX(26, 252, "Så: hakket ble 1 mm for bredt.", { s: 18, a: "start", v: 500 }) + TX(26, 278, "Endrer: sager på innsiden.", { s: 18, a: "start", v: 500 }) + R(26, 300, 120, 74, BJORK, 3, 2) + strek("M34 318q26 -8 52 0t52 0M34 338q26 -8 52 0t52 0M34 358q26 -8 52 0t52 0", "#c8a469", 2) + TX(158, 330, "P80, uten olje", { s: 18, a: "start", v: 500 }) + TX(158, 356, "(limt inn prøve)", { s: 18, a: "start", v: 500 })
  + TX(338, 42, "Valg", { s: 20, a: "start", v: 700 }) + ["Bjørk eller furu?", "Valgte bjørk. Den er hardere", "og får færre merker av", "gryter enn furu gjør."].map((t, i) => TX(338, 72 + i * 26, t, { s: 18, a: "start", v: 500 })).join("") + strek("M338 186H606", GRA, 1.6) + TX(338, 216, "Hjelp jeg fikk", { s: 20, a: "start", v: 700 }) + ["Hedvig holdt lista mens", "jeg merket. Idé til fasen:", "bordet i gangen."].map((t, i) => TX(338, 246 + i * 26, t, { s: 18, a: "start", v: 500 })).join("") + strek("M338 326H606", GRA, 1.6) + TX(338, 356, "Neste gang", { s: 20, a: "start", v: 700 }) + TX(338, 386, "Prøvebit først. Alltid.", { s: 18, a: "start", v: 500 }), "Et oppslag i en prosessbok. Til venstre en skisse av en skjøt med notatet «for trang», tre linjer om hva som ble prøvd og endret, og en innlimt prøve. Til høyre står valg, hjelp og neste gang.", 640);
const papirfram = l => fig(640, 40 + l.length * 32, R(4, 4, 630, 30 + l.length * 32, "#f3ead2", 2, 2.2, "#8a7447") + l.map((t, i) => TX(i ? 34 : 320, 42 + i * 32, t, { s: i ? 20 : 22, a: i ? "start" : "middle", v: i ? 500 : 700, f: "#3d2c18" })).join(""), l.join(". "), 640);
Object.assign(V, { sagflate, sagsporfig, prosesside, papirfram });

const ORD = {
  "abstrakt kunst": "kunst som ikke viser noe du kan kjenne igjen fra verden",
  "arbeidstegning": "tegning med mål som gjør at noen andre kan lage tingen",
  "binding": "måten trådene krysser hverandre på i et vevd stoff",
  "blender": "åpningen i objektivet som lyset går gjennom",
  "bunad": "festdrakt knyttet til et sted, satt sammen etter eldre lokale klær",
  "duodji": "nordsamisk ord for samisk håndverk og kunsthåndverk",
  "ekstrudere": "å dra en flat form ut til en form med tykkelse i et tegneprogram",
  "ergonomi": "kunnskap om hvordan ting kan passe til kroppen",
  "fas": "en skrå kant som er høvlet eller pusset på et skarpt hjørne",
  "fingerskjøt": "skjøt der to deler griper i hverandre med mange like tenner",
  "funksjonalisme": "retning i arkitektur og design der bruken bestemmer formen",
  "gákti": "nordsamisk ord for samekofte",
  "gapta": "sørsamisk ord for samekofte, også skrevet gaeptie",
  "glasur": "tynt lag som smelter til glass på keramikk",
  "goahti": "nordsamisk ord for gamme eller telt til å bo i",
  "halvt i halvt": "skjøt der to deler har hvert sitt hakk og ligger i samme høyde",
  "høylys": "det lyseste punktet på en ting, der lyskilden speiler seg",
  "høytrykk": "trykk der det som står igjen på plata, gir farge på papiret",
  "ISO": "innstilling for hvor følsomt kameraet er for lys",
  "jarekant": "den tette kanten langs siden av et vevd stoff",
  "kjerneskygge": "den mørkeste delen av skyggen på selve tingen",
  "klaring": "det lille mellomrommet to deler trenger for å passe i hverandre",
  "komposisjon": "måten delene i et bilde er plassert på",
  "kravliste": "liste over hva en løsning må klare, skrevet slik at det kan prøves",
  "kypert": "binding med skrå striper, som i dongeri",
  "laft": "byggemåte der tømmerstokker låses i hverandre i hjørnene",
  "limfuge": "det tynne laget med lim mellom to deler",
  "livsløpsvurdering": "regnestykke over belastningen fra råvare til avfall",
  "lukkertid": "hvor lenge kameraet slipper inn lys",
  "lyshet": "hvor lys eller mørk en farge er",
  "lærhard": "leire som er fast som ost, men fortsatt fuktig",
  "målestokk": "forholdet mellom et mål på tegningen og målet i virkeligheten",
  "metning": "hvor ren eller grå en farge er",
  "modernismen": "samlenavn på retninger som brøt med eldre kunst fra slutten av 1800-tallet",
  "negativ form": "formen på det tomme rommet rundt eller mellom ting",
  "nov": "hjørnet i et laftet hus",
  "opplag": "antallet trykk som er laget av samme bilde",
  "oppsirkulering": "å gjøre om noe brukt til noe nytt og mer verdifullt",
  "prosessbok": "bok der du samler skisser, prøver, valg og feil mens du arbeider",
  "prototype": "en enkel utgave som er laget for å prøves",
  "sarg": "listene under setet på en stol eller plata på et bord, som holder beina sammen",
  "siktemåling": "å måle med blyanten på strak arm når du tegner",
  "sjablong": "plate med hull som fargen går gjennom",
  "slagskygge": "skyggen en ting kaster på det den står på",
  "slikker": "leire rørt ut i vann, brukt som lim",
  "sømrom": "stoffet utenfor sømmen",
  "tapp": "en utstikker på en del som passer i et hull i en annen",
  "tetthet": "hvor mye en bestemt mengde av et materiale veier",
  "trådretning": "retningen til trådene som går langs jarekanten",
  "universell utforming": "å lage steder og ting slik at alle kan bruke dem, så langt det er mulig",
  "valør": "hvor lys eller mørk en flate er i et bilde"
};
ORD["rakel"] = "gummilist som drar fargen gjennom duken i silketrykk";

bok("kunst-8", { navn: "Kunst og håndverk 8", under: "Stol nr. 14", fag: ["kunst"], trinn: 8, sett: ["kunst-10"], tegn: ["kunst", "handverk", "design", "kunstverk"], forside,
  om: "Fjorten grønne stoler har stått i forsamlingshuset i Hallvika så lenge noen kan huske. På skiltet står det hvem som laget dem. Når 8A får dem inn på sløydsalen for å lime det som er løst, legger de merke til at nummer 14 er litt tyngre enn de andre.\n\nDet er starten på et år med sag, nål, leire, blyant, kamera og trykksverte. For å forstå en ting må du kunne lage den, og for å lage den må du kunne se.\n\nBoka har tjueto arbeider du kan gjøre fra idé til ferdig, et tegnekurs, over femti ekte kunstverk og en oppslagsdel til verkstedet. Og ett spørsmål som må være besvart før huset åpner igjen lørdag 8. mai: Hva skal stå på det nye skiltet?",
  ord: ORD
}, () => [
{ navn: "Materialer og verksted", laer: ["å føre en prosessbok som er til nytte mens du arbeider", "å velge, stille inn og bruke verktøy uten å skade deg eller materialet", "å skjøte tre, leire og tekstil så skjøten holder", "å vurdere hvor lenge en ting kan leve, og hva du kan gjøre for at den lever lenger"],
  inn: [
    `Mandag 24. august kjører en varebil opp foran sløydsalen på Hallvika skole. Bak i bilen står fjorten stoler, stablet to og to med ullteppe imellom.

    «De er til dere», sier Torill Hagen. Hun leder styret i forsamlingshuset Fram, det hvite huset nede ved kaia. Huset er stengt fordi inngangen og taket skal bygges om. Lørdag 8. mai åpner det igjen, og før den tid skal stolene være hele. «Halvparten av dem knirker. Tre har vært satt vekk siden i vår fordi noen holdt på å dette av.»`,
    { f: fig(640, 360, R(0, 0, 640, 252, "#ece4cf", 0, 0) + R(0, 252, 640, 108, "#c49a66", 0, 0) + strek("M0 252H640", "#7d5a34", 3) + rekke(7, 1, {}, { s: .155, dx: 89, y: 266 }) + rekke(7, 8, {}, { s: .155, dx: 89, y: 350 }), "Fjorten grønne stoler på to rekker, med numrene 1 til 14 malt på ryggen."), t: "Stolene fra Fram. Numrene ble malt på i 1961.", stor: true },
    `Stolene er grønne. De har fire bein, et flatt sete og to brett til å lene seg mot. På ryggen er det malt et nummer fra 1 til 14. Ingen ville snudd seg etter dem. De ligner på stoler.

    «Én ting til», sier Torill og tar et messingskilt opp av lomma. Det har hengt i gangen siden huset fylte femti år. Hun vil ha et nytt, for dette er så slitt at det nesten ikke kan leses. Det som skal stå på det nye, må klassen finne ut.`,
    { f: fig(600, 170, R(20, 10, 560, 146, "#d9b65a", 8, 4, "#7a5d1c") + C(44, 34, 7, "#8a6a22", 2) + C(556, 34, 7, "#8a6a22", 2) + C(44, 132, 7, "#8a6a22", 2) + C(556, 132, 7, "#8a6a22", 2) + TX(300, 70, "DE FJORTEN STOLENE I DETTE HUSET", { s: 22, f: "#4c3808", v: 700 }) + TX(300, 104, "ER LAGET AV SNEKKER", { s: 22, f: "#4c3808", v: 700 }) + TX(300, 136, "NILS AASEN · 1958", { s: 22, f: "#4c3808", v: 700 }), "Messingskilt med teksten: De fjorten stolene i dette huset er laget av snekker Nils Aasen, 1958."), t: "Skiltet fra 1987. Den nye teksten skal være ferdig til 8. mai." },
    `I en konvolutt ligger det eneste papiret huset har om stolene. Det er en regning, og noen har teipet den to ganger.`,
    { f: papirfram(["N. AASEN · SNEKKERVERKSTED · HALLVIKA", "15. september 1958", "Til Huset Fram", "", "13 stoler etter modell, à 48,–          kr. 624,–", "", "Betalt med takk.   N. Aasen"]), t: "Regningen. 13 · 48 = 624, så summen stemmer.", stor: true },
    `«Tretten», sier Silje. Hun teller stolene en gang til. «Det er fjorten her.»

    «Kanskje han ga dem én på kjøpet», sier Matheo.

    Bashir og Hedvig har alt begynt å bære. De setter dem på rekke langs veggen, etter nummer. Når Bashir løfter den siste, stopper han, setter den ned og løfter nummer 13 i stedet. Så nummer 14 igjen.

    «Den er tyngre», sier han.`,
    { tenk: "Hva vet dere så langt, og hva tror dere bare? Skriv tre ting i hver kolonne. Legg arket i boka, og se på det igjen når du kommer til kapittel 6.", svar: "Vet: Det er fjorten stoler med nummer på. Regningen er på tretten stoler og 624 kroner og er datert 15. september 1958. Skiltet sier fjorten stoler, laget av Nils Aasen. Bashir synes nummer 14 er tyngst. Resten er gjetning, også at den fjortende var en gave, og at den som er nummer 14, er laget sist." },
    { regel: `Boka følger 8A gjennom et skoleår. **Hallvika, huset Fram, stolene og menneskene som snakker, er funnet på.** Kunstverkene, teknikkene, lovene og tallene er ekte.

    Hver del har noe du skal lage. De store arbeidene er nummerert fra 1 til 22 og kan gjøres hver for seg. Ingen rekker alle på ett år. Velg sammen med læreren, eller lag dem hjemme.

    Alle mål i tre er i millimeter. Boka virker i svart-hvitt, men står det «trenger farge», må du se siden i farger. Bakerst, i kapittel 7, står det du slår opp mens hendene er opptatt.`, navn: "Slik bruker du boka" }
  ],
  del: [
    { navn: "Prosessboka", km: "KM13551", inn: [
      `Før noen får røre en stol, legger læreren, Viggo Berntsen, en bunke blanke ark på bordet. «Alt dere ser, prøver og ombestemmer dere om, skal inn i en bok», sier han. «Også det som gikk galt. Særlig det. Boka lager dere selv.»

      En **prosessbok** er arbeidsbok, ikke dagbok og ikke utstilling. Der ligger skissen du forkastet, prøven som sprakk, målet du skrev på en lapp, og grunnen til at du valgte bjørk. Den kan være av papir eller digital, eller begge deler: papir til skisser og prøver, mobil til bilder.`,
      { f: prosesside(), t: "Et oppslag fra Siljes bok. Feilen står der, og det gjør også det hun gjorde med den.", stor: true },
      `### Hvorfor skrive når du kan sage?
      Fordi du glemmer. To uker etter at du limte prøven, husker du ikke om det var limet eller sagsporet som var problemet. Noterer du det, slipper du å gjøre feilen på nytt.

      Den andre grunnen er at faget handler om mer enn det ferdige. Målet for tiende trinn er at du skal kunne «presentere valg fra idé til ferdig resultat». Et valg du ikke har skrevet ned, kan du ikke presentere. En skål som sprakk i ovnen, kan være et sterkere arbeid enn en som ble hel, hvis du kan vise hva du prøvde, hva du forsto, og hva du ville gjort nå.`,
      { tab: [["Når", "Skriv eller tegn"], ["Før du begynner", "hva du vil, for hvem, tre skisser"], ["Mens du prøver", "hva du gjorde, og hva som skjedde"], ["Når du velger", "hva du valgte bort, og hvorfor"], ["Når det går galt", "årsaken du tror på, og neste forsøk"], ["Når du er ferdig", "hva som virker, og hva du ville endret"]], t: "Fem ganger er det verdt å stoppe opp i to minutter" },
      `### Noter som en etterforsker
      «Det ble bra» forteller ingenting. «Kanten ble jevn da jeg pusset langs fibrene med P120» kan brukes av andre, og av deg om et år. Bruk tre setninger som begynner slik: *Jeg prøvde … Da skjedde … Derfor …*

      Skil mellom det du **ser**, og det du **tror**. Når 8A undersøker stolene, har de tre kolonner i boka: det vi ser, det det kan bety, og det vi ikke vet. Kolonnen i midten blir den lengste, og det er meningen. Den siste er likevel den viktigste.`,
      spor([["Regningen sier 13. Det står 14 stoler her.", "Den siste kom til på en annen måte.", "Når? Fra hvem?"], ["Nr. 14 kjennes tyngre.", "Annet tre? Flere deler?", "Hvor mye tyngre er den?"], ["Numrene er malt oppå grønnfargen.", "De kom etter malingen.", "Hvem bestemte rekkefølgen?"]], "Første side i arbeidsboka til 8A, 24. august"),
      { feil: "Å skrive prosessboka kvelden før den skal leveres. Da husker du bare det som gikk bra, og alle sidene får samme penn og samme humør.", rett: "Sett av de siste fem minuttene av hver time. Et bilde med to ord under er nok på en travel dag." },
      `### Hjelp og lån
      Skriv opp hvem som hjalp deg, og hvor ideen kom fra. Det gjelder også når du har sett en video, spurt en søster eller fått et forslag fra et program med kunstig intelligens. Å la seg inspirere er vanlig. Å skjule det er noe annet. Tegner du av et bilde for å øve, skriver du navnet på den som laget det.

      Klær, mønster og tegn som hører til et folk eller en slekt, er ikke fritt fram å låne, selv om du skriver hvor du fant dem. Det kommer vi tilbake til i 5A.`,
      `### Planlegg året ditt
      Her er alle arbeidene i boka. Velg minst ett i tre ulike materialer, så får du prøvd deg bredt før du fordyper deg i kapittel 6. Legg sammen timene, og sammenlign med hvor mange timer dere har. Legg også til en firedel. Det er så mye det pleier å gå med til tørking, leting og feil.`,
      { tab: [["Nr.", "Arbeid", "Timer", "Materiale"], ["1", "prosessbok", "1", "papir"], ["2", "bordskåner", "3", "tre"], ["3", "boks av plater", "2 + tørking", "leire"], ["4", "mappe til nettbrett", "2–3", "stoff"], ["5", "lapp som synes", "1–2", "stoff"], ["6", "prototype i papp", "3–4", "papp"], ["7", "smørkniv", "2–3", "tre"], ["8", "krakk", "4–6", "tre"], ["9", "stol i 1 : 5", "2–3", "papp, tre"], ["10", "brikke til nøkkel", "1 + utskrift", "3D-modell"], ["11", "tegning av en stol", "2", "blyant"], ["12", "tre fargevalg", "2", "maling"], ["13", "fire utsnitt", "2", "fritt"], ["14", "seks bilder", "1,5", "kamera"], ["15", "linotrykk", "4–5", "trykk"], ["16", "tre retninger", "3", "blandet"], ["17", "sjablong", "3", "maling"], ["18", "eget merke", "2 + tørking", "trykk, stoff"], ["19", "laftet hus", "4", "tre"], ["20", "inngang i 1 : 50", "4–5", "papp"], ["21", "stol i full størrelse", "10–12", "tre"], ["22", "pose etter mål", "2–3", "stoff"]], t: "Timene er anslag. Nr. 6, 13 og 16 trenger ikke verksted, bare papp eller papir, saks, lim og noe å tegne med." },
      { eks: "Åtte klassetimer er satt av til tre og stoff før jul. Rekker du nr. 2, nr. 4 og nr. 7?", los: ["Regn med det lengste anslaget: 3 + 3 + 3 = 9 timer.", "En firedel ekstra: 9 : 4 = 2,25. Til sammen 11,25 timer.", "Det går ikke. Uten nr. 7: 3 + 3 = 6, og 6 + 1,5 = 7,5 timer. Det rekker du.", "Smørkniven kan vente, eller pusses ferdig hjemme etter at formen er spikket på skolen."] },
      arbeid(1, "bind din egen prosessbok", { tid: "en time", trenger: "16 ark A4 tegnepapir, ett A4-ark tynn kartong til omslag, sterk tråd (bomull eller lin), stor synål, syl eller nål i en kork, falsebein, linjal, binders.", bytt: "Tråden kan være tanntråd eller sytråd lagt dobbelt. Falsebeinet kan være en teskje. Arkene kan være gråpapir eller baksiden av gamle utskrifter.", trygt: "Sylen er spiss. Stikk hull ned i en tykk bunke avispapir eller en kork, aldri mot hånda som holder." }),
      { f: fig(640, 270, G(10, 16, 1, seri(4, i => P(`M${8 + i * 3} ${20 - i * 2}h170v112h-170Z`, "#fff", 2)) + strek(`M102 14V138`, GRA, 2, 'stroke-dasharray="7 6"') + TX(100, 176, "1", { s: 20 })) + G(226, 16, 1, P("M14 26L94 14L174 26V136L94 124L14 136Z", "#fff", 2.2) + strek("M94 14V124", S, 2.4) + [30, 69, 108].map(y => C(94, y, 5, ROD, 1.6)).join("") + TX(94, 176, "2", { s: 20 }) + strek("M102 30H112V69H102M112 69V108H102", BLA, 2) + TX(142, 56, "7,5", { s: 17, f: BLA }) + TX(142, 95, "7,5", { s: 17, f: BLA })) + G(446, 16, 1, P("M14 26L94 14L174 26V136L94 124L14 136Z", "#f0dfb8", 2.2) + strek("M94 30V69", ROD, 4) + strek("M94 69V108", ROD, 4) + P("M94 69q26 -16 18 6q-6 12 -18 -6q-26 -16 -18 6q6 12 18 -6", "none", 3, ROD) + TX(94, 176, "3", { s: 20 })) + TX(320, 236, "1 brett · 2 stikk tre hull, 7,5 cm mellom · 3 sy, og knyt", { s: 18, v: 500 }), "Tre steg: ark brettet på midten, tre hull i bretten med 7,5 centimeters avstand, og tråd sydd gjennom med en knute i midten."), stor: true },
      `1. Brett arkene på midten, fire og fire, til A5. Dra falsebeinet langs bretten. Legg de fire heftene inni hverandre, og omslaget ytterst.
      2. Bretten er 21 cm lang. Merk midten (10,5 cm) og ett punkt 7,5 cm over og under. Da er det 3 cm igjen til hver kant. Sett på binders, og stikk hull gjennom alt.
      3. Gå ned gjennom det midterste hullet utenfra, ut gjennom det øverste, forbi midten på utsiden, inn gjennom det nederste og ut igjen i midten. Stram langs bretten, ikke rett ut.
      4. Knyt de to endene over den lange tråden. Klipp dem 1 cm fra knuten. Vil du ha rette kanter, skjærer du dem med papirkniv og stållinjal.

      Seksten ark gir 32 blader og 64 sider.`,
      sjekk("Prosessboka", "den åpner seg flatt, tråden er stram, og ingen blader faller ut når du rister den.", "Er tråden løs, løser du knuten og strammer langs bretten. Revner papiret, sto hullene for nær kanten eller tråden ble dratt rett ut.", "Trykk noe på omslaget etter 4A, eller sy en lomme til prøver på innsiden av permen.")
    ], oppg: [
      { grad: 1, sp: "Hvilken av de to setningene er mest til nytte i en prosessbok, og hvorfor? a) «Jeg er fornøyd med skåla.» b) «Kanten sprakk fordi jeg lot skåla stå i sola.»", svar: "b). Den sier hva som skjedde og hvorfor, så du kan gjøre noe annet neste gang." },
      { grad: 2, sp: "Seksten ark ga 64 sider. Hvor mange ark trenger du til en bok på 96 sider når hvert ark brettes én gang?", svar: "Hvert ark gir to blader, altså fire sider. 96 : 4 = 24 ark." },
      { grad: 3, sp: "Skriv om notatet «Limingen ble dårlig» til tre setninger: jeg prøvde, da skjedde, derfor.", svar: "For eksempel: Jeg prøvde å holde listene sammen med hendene. Da skjedde det at de skled før limet tok, og det ble en glipe. Derfor bruker jeg to tvinger neste gang. Et godt svar har en årsak som kan prøves." },
      { grad: 4, sp: "En elev leverer en feilfri krakk uten prosessbok. En annen leverer en krakk som vipper, og en bok som viser tre forsøk på å rette det. Hva kan læreren vurdere hos hver av dem?", svar: "Hos den første ser læreren håndverket, men ikke hvilke valg eleven har tatt, eller hvordan. Hos den andre ser læreren både håndverk som ikke er i mål, og evne til å finne årsaker, prøve og vurdere. Kompetansemålet sier at du skal presentere valg fra idé til ferdig resultat, så begge deler teller." },
      { grad: 5, sp: "I arbeidsboka til 8A står det: «Nr. 14 ble laget sist, siden den har det høyeste nummeret.» Hva er galt med plasseringen av denne setningen, og hva måtte de vite for å flytte den?", svar: "Den er en slutning, ikke noe de ser, så den hører hjemme i den midterste kolonnen. Numrene er malt oppå grønnfargen, altså etterpå. De måtte vite hvem som nummererte og etter hvilken rekkefølge. Kanskje sto stolene bare slik den dagen." }
    ] },

    { navn: "Verktøyet velges av jobben", ferd: ["kh8-verktoy"], antall: [2, 2, 1, 1, 1], inn: [
      `Viggo snur nummer 3 opp ned på høvelbenken og stryker hånda over undersiden av setet. «Undersiden av en møbelplate er det mest ærlige stedet på den», sier han. «Ingen pusser det ingen ser.»

      Der ligger det tette, buede striper, like jevne som ringer i vannet. Så snur Hedvig nummer 14. Også den har striper. Men de er rette, de ligger på skrå, og avstanden mellom dem er ulik.`,
      { f: sagsporfig(["nr. 14", "nr. 1–13"]), t: "Undersiden av setet på nr. 14 og på de andre stolene", stor: true },
      `Verktøy legger igjen spor. En **sirkelsag** har et rundt blad, og tennene tegner buer. En **håndsag** går fram og tilbake, og hvert tak setter en rett strek på skrå. Armen din er aldri helt jevn, og derfor er ikke strekene det heller. Den som laget nummer 14, sto altså og saget for hånd. Hvorfor, vet vi ikke.`,
      `### Tre spørsmål før du henter noe
      1. **Hva skal skje?** Skal du måle, dele, forme, holde fast eller feste?
      2. **Hvilket materiale er det?** En metallsag har små, tette tenner. En fuksvans har store, som river ut trefibrer. Bytter du om, går begge i stå.
      3. **Hvor nøyaktig må det bli?** En skjøt krever en halv millimeter. En vedkubbe krever at den går inn i ovnen.`,
      { rad: [{ f: F.verktoy("fuksvans", { b: 150, alt: "Fuksvans" }), t: "**Fuksvans.** Rask, grovt spor. Lange kutt og tykke planker." }, { f: F.verktoy("ryggsag", { b: 150, alt: "Ryggsag" }), t: "**Ryggsag.** Stiv rygg, fint spor. Skjøter og lister." }, { f: F.verktoy("lovsag", { b: 130, alt: "Løvsag" }), t: "**Løvsag.** Tynt blad i ramme. Kurver i tynne plater." }], t: "Ingen av dem er best. De er laget til hver sin jobb." },
      { tab: [["Jobben", "Verktøyet"], ["merke rett vinkel", "vinkelhake"], ["dele en list nøyaktig", "ryggsag i gjæringskasse"], ["gjøre en flate jevn", "høvel"], ["hugge ut et hakk", "stemjern og klubbe"], ["runde en kurve", "rasp, så fil, så sandpapir"], ["holde mens limet tørker", "tvinge"]], t: "Alle bildene og forklaringene står i 7B." },
      `### Målestreken har også en tykkelse
      En blyantstrek er rundt en halv millimeter bred, og et sagspor er gjerne en til to. Sager du midt på streken, blir delen for kort. Derfor merker du siden som skal bort med skravering, og sager **ved siden av streken**, så halve streken står igjen på det du skal beholde.`,
      { eks: "En list på 900 mm skal deles i fire like deler. Sagsporet er 1,5 mm bredt. Hvor lange blir delene?", los: ["Fire deler trenger tre kutt.", "Tre kutt blir til 3 · 1,5 mm = 4,5 mm sagflis.", "900 − 4,5 = 895,5 mm igjen, og 895,5 : 4 = 223,9 mm.", "Merker du av 225, 450 og 675 mm på forhånd, spiser saga av delene: Den første blir 225 mm og de tre andre 223,5. Mål, sag, mål på nytt."] },
      `### Når maskinen har motor
      En drill er en motor med to innstillinger som betyr noe. **Momentringen** bestemmer når den slutter å dra i skruen, så hodet ikke forsvinner ned i treet. **Bryteren** styrer farten: Jo lenger inn du trykker, desto fortere går den. Begynn sakte til boret har fått tak.`,
      { f: F.bilde("drill_deler", { navn: true }), t: "Momentring på lavt tall til små skruer, på bortegnet når du borer", stor: true },
      { f: F.trygg("har"), t: "Løst hår og boret som går rundt" },
      { regel: `**Spenn fast emnet.** Da er begge hendene borte fra tennene, og treet kan ikke spinne med boret.

      **Hanskene av ved alt som går rundt.** Det høres feil ut, men boret kan gripe stoffet og dra hånda med seg. Sett opp håret, brett opp ermene, ta av smykker. Vernebriller på.

      **Strømmen fra før du skifter** bor eller blad: støpselet ut, eller batteriet av.

      **Maskiner bruker du bare der du har fått opplæring, og når læreren sier ja.** En bok kan forklare, men den kan ikke stå ved siden av deg.`, navn: "Fire regler, og grunnen til hver av dem" },
      `Skarpt verktøy er tryggere enn sløvt. Et sløvt stemjern må presses, og det er når du presser at det glipper. Derfor legges høvelen på siden, stoffsaksa får aldri klippe papir, og penslene vaskes straks. Sagene på skolen kan godt være eldre enn læreren. De virker fordi noen har stelt dem.`,
      { gjor: `Spenn fast et avkapp. Merk tre streker med vinkelhake på to sider. Sag den første med fuksvans, den andre med ryggsag og den tredje med løvsag.

      Mål bredden på hvert sagspor. Legg avkappet på et ark, dra blyanten flatt over snittet, og se på mønsteret som kommer fram. Skriv navnet på saga ved hvert avtrykk. Nå har du en nøkkel til sagspor i prosessboka di.

      **Slik vet du at det virker:** Halve blyantstreken står igjen på delen du skal bruke, og vinkelhaken ligger tett inntil snittet.`, navn: "Tre sager, tre fingeravtrykk (30 minutter)" },
      `Hedvig gjør den samme prøven på et avkapp fra skolens fuksvans. Sporene ligner på dem under nummer 14. «Så noen med en vanlig håndsag», skriver hun, og fører setningen inn i den midterste kolonnen.`
    ], oppg: [
      { grad: 2, sp: "To treflater er saget med hver sin sag. Hvilken er saget for hånd, og hvordan ser du det?", f: sagsporfig(), svar: "A. Strekene er rette, ligger på skrå og har ujevn avstand, fordi armen aldri går helt likt. B har like buer etter tennene på et rundt sagblad." },
      { grad: 3, sp: "En list på 600 mm skal deles i tre like deler med en sag som tar 2 mm. Hvor lange blir de?", svar: "To kutt gir 4 mm flis. 600 − 4 = 596, og 596 : 3 = 198,7 mm, altså litt under 199 mm." },
      { grad: 4, sp: "En venn sier: «Jeg bruker alltid arbeidshansker i verkstedet, for sikkerhets skyld.» Når har vennen rett, og når er det farlig?", svar: "Hansker er bra når du bærer grove planker, plukker opp glass eller håndterer noe varmt. Ved bor, dreiebenk og andre maskiner som går rundt, er de farlige, fordi stoffet kan gripes og dra hånda inn." },
      { grad: 5, sp: "8A skriver: «Nr. 14 er saget for hånd, altså er den laget av en amatør.» Finn to ting som er galt med slutningen.", svar: "En dyktig snekker kan også sage for hånd, for eksempel hvis strømmen er borte, jobben er liten eller verkstedet ikke har sirkelsag. Og en amatør kan ha fått hjelp på et verksted med maskin. Sporet sier hvilket verktøy som ble brukt, ikke hvem som holdt i det, eller hvor øvet de var." }
    ] }
,
    { navn: "Tre som holder sammen", ferd: ["kh8-tre"], antall: [2, 1, 2, 1, 1], inn: [
      `«Hvor mye tyngre?» spør Viggo. Klassen låner ei badevekt. Matheo legger ei plate på vekta, leser av, setter en stol oppå og trekker fra plata. Nummer 1 til 13 veier omtrent 4,1 kg. Nummer 14 veier 4,4.

      Målene er de samme. Da må det være noe med materialet.`,
      `### Les fibrene først
      Tre er bygd av lange fibrer som ligger på langs av stammen, som et knippe sugerør. En planke er sterk når kreftene går på langs, og svak når de går på tvers. Derfor går fibrene alltid langs beinet på en stol og aldri på tvers av det.`,
      { sim: "fibre", o: {}, tid: 0, t: "Den samme planken, belastet på midten. Fibrene på langs gjør at den bøyer seg i stedet for å knekke." },
      `Treet arbeider også etter at det er felt. Når fukt går ut, krymper det, mest på tvers av fibrene. En planke fra midten av stokken holder seg nesten rett. En fra siden **slår seg**: Kantene bøyer seg bort fra margen. Derfor ligger det smale bord ved siden av hverandre i setet på stolene fra Fram, og ikke én bred plate.`,
      { f: F.bilde("planker", { navn: true }), t: "Hvordan plankene slår seg når de tørker", stor: true },
      `### Tunge og lette treslag
      **Tetthet** er hvor mye en bestemt mengde veier. Jo tettere et treslag er, desto hardere er det som regel, og desto bedre tåler det slitasje.`,
      { tab: [["Treslag", "g/cm³", "Fint til"], ["gran", "0,47", "hus, panel"], ["lind", "0,50", "treskjæring"], ["furu", "0,52", "møbler, laft"], ["bjørk", "0,63", "leker, redskap"], ["eik", "0,69", "båter, møbler"]], t: "Tettheten i tørt tre. Tallene er gjennomsnitt." },
      { eks: "Bein og ryggstolper på en av stolene er til sammen 2178 cm³. Resten av treet er 5764 cm³. Hva veier stolen hvis alt er furu, og hva veier den hvis beina er av bjørk?", los: ["Alt av furu: 2178 + 5764 = 7942 cm³. 7942 · 0,52 g = 4130 g, altså 4,1 kg.", "Med bein av bjørk: 2178 · 0,63 = 1372 g, og 5764 · 0,52 = 2997 g.", "1372 + 2997 = 4369 g, altså 4,4 kg.", "Det passer med vekta. Forskjellen er 240 gram, og en arm merker det."] },
      `Hedvig skraper bort en stripe maling på innsiden av et bein på nummer 14. Veden er lys og jevn, med korte, mørke streker. Det er bjørk. På nummer 9 er den gul med tydelige årringer, og det er furu.`,
      { rad: [{ f: F.stoffprove("bjork", { b: 180, alt: "Bjørk" }), t: "**Bjørk:** lys, jevn, med korte, mørke streker" }, { f: F.stoffprove("furu", { b: 180, alt: "Furu" }), t: "**Furu:** gulere, tydelige årringer, mørke kvister" }], t: "Beina på nr. 14 og beina på nr. 9" },
      `Den som laget nummer 14, brukte altså det sterkeste treet der stolen får mest juling. Det ligner ikke på slurv.`,
      `### Skjøten: stor limflate og en form som holder igjen
      Legger du enden av en list mot siden på en annen og limer, får du **butt i butt**. Endeveden suger til seg limet, og ingenting holder igjen. Den ryker første gang noen vipper på stolen. En sterk skjøt har to ting: mye flate for limet, og en form som gjør at delene sitter fast av seg selv.`,
      { rad: [{ f: F.treskjot("butt", { vis: "fra", b: 220 }), t: "**butt i butt:** svak" }, { f: F.treskjot("plugg", { vis: "fra", b: 220 }), t: "**plugg:** god, og rask når hullene bores med maskin" }], t: "De fjorten stolene har to slags skjøter under setet." },
      { rad: [{ f: F.treskjot("tapp", { vis: "fra", b: 220 }), t: "**tapp:** sterk, tar lang tid for hånd" }, { f: F.treskjot("kryss", { vis: "fra", b: 220 }), t: "**halvt i halvt:** to hakk i samme høyde" }] },
      `Når nummer 6 skal limes, tar Viggo den fra hverandre. Ut av enden på lista stikker to runde plugger, like store og med maskinrette kanter. Nummer 14 er også løs i ett hjørne. Der er det en firkantet tapp, skåret med kniv og stemjern. Den ene siden er litt skjev, og noen har lagt inn en tynn flis for å rette den opp.`,
      { tenk: "Tretten stoler har plugger, og én har tapper. Hva sier det om hvor mange stoler den som laget dem, hadde tenkt å lage?", svar: "Plugger lønner seg når du skal lage mange like: Du lager én mal, og så bores alle hullene på samme sted. En tapp for hånd tar lang tid og lønner seg ikke for tretten stoler, men er fin når du lager én." },
      { eks: "Halvt i halvt, steg for steg", los: [{ t: "Legg listene i kryss. Merk bredden på hakket direkte etter den andre lista, ikke med linjal." }, { t: "Merk halve tykkelsen på begge. Er lista 20 mm tykk, er hakket 10 mm dypt." }, { t: "Sag to kutt ned til dybdestreken, på innsiden av merkene. Sag gjerne to kutt imellom." }, { t: "Hugg ut resten med stemjern, fra begge sider mot midten, så kanten ikke fliser seg." }, { t: "Prøv uten lim. Er det for trangt, tar du et tynt spon til. Er det for romslig, må du begynne på nytt med en ny list." }], f: F.treskjot("kryss", { vis: "begge" }) },
      `### Overflaten
      Puss i trinn. **P80** fjerner merker etter saga, **P120** fjerner ripene etter P80, og **P180** gjør flaten glatt. Hopper du over et trinn, blir de grove ripene synlige når oljen kommer på. Puss alltid langs fibrene.

      Olje trekker inn i treet. Lakk legger seg som en hinne. Beis farger, og maling dekker. Skal du bruke noe med vann i, fukter du flaten først, lar den tørke og pusser lett. Vannet reiser fibrene, og det er bedre at det skjer før lakken enn under den.`,
      { regel: `En klut med **linolje** kan ta fyr av seg selv når den ligger krøllet sammen. Oljen blir varm mens den tørker, og varmen slipper ikke ut. Legg kluten i vann eller i en tett metallboks med lokk med en gang.

      Slipestøv er skadelig å puste inn. Bruk avsug, støvsug i stedet for å koste, og bruk maske når læreren sier det.`, navn: "To ting som ikke synes farlige" },
      arbeid(2, "bordskåner i halvt i halvt", { tid: "tre skoletimer", trenger: "to lister av bjørk eller furu, 20 × 40 × 180 mm, ryggsag, vinkelhake, stemjern, klubbe, tvinge, trelim, sandpapir P80, P120 og P180, olje som er laget for skjærefjøler, klut.", bytt: "Har du ikke stemjern, sager du mange tette kutt og filer bort resten. Tvingen kan være en bunke bøker med bakepapir imellom.", trygt: "Spenn fast lista. Begge hendene bak eggen på stemjernet, alltid. Har du langt hår, setter du det opp." }),
      { f: fig(640, 250, G(20, 40, 1, R(0, 50, 250, 56, BJORK, 2) + R(97, 50, 56, 56, "#c9a469", 0) + mm(0, 34, 250, 34, "180") + mm(97, 128, 153, 128, "40", { under: 1 }) + mm(0, 128, 97, 128, "70", { under: 1 }) + mm(153, 128, 250, 128, "70", { under: 1 }) + TX(125, 194, "ovenfra", { s: 18 })) + G(330, 40, 1, P("M0 62H97V76H153V62H250V90H0Z", BJORK) + mm(0, 34, 250, 34, "180") + TX(276, 84, "20", { s: 18, f: BLA, v: 700 }) + strek("M256 62V90M252 62h8M252 90h8", BLA, 1.8) + pil(125, 48, 125, 72, ROD) + TX(125, 126, "hakket er 10 dypt", { s: 18, f: ROD }) + TX(125, 194, "fra siden", { s: 18 })), "Lista sett ovenfra og fra siden. Den er 180 millimeter lang, 40 bred og 20 tykk. Hakket er 40 millimeter bredt, 10 dypt og begynner 70 millimeter fra hver ende."), t: "Alle mål i mm. 70 + 40 + 70 = 180.", stor: true },
      `1. Puss listene med P80 først. Pusser du sidene etter at hakket er laget, blir skjøten løs.
      2. Merk hakket på begge listene. Det ene hakket er på oversiden og det andre på undersiden når delene ligger i kryss.
      3. Sag, hugg og prøv, slik eksempelet viser.
      4. Stryk et tynt lag lim i begge hakkene. Sett sammen, kontroller med vinkelhaken, og sett på tvinge. Tørk bort lim som kommer ut, med en fuktig klut.
      5. La det stå så lenge det står på flaska. Puss med P120 og P180, og ta av de skarpe kantene.
      6. Gni inn med oljen, tørk av det som blir liggende, og ta hånd om kluten slik ramma over sier. Du kan også la treet være som det er.`,
      sjekk("Bordskåneren", "den ligger flatt uten å vippe, vinkelhaken viser 90 grader, og et papirark ikke går inn i skjøten.", "Vipper den, er ett av hakkene for grunt: Puss undersiden mot et sandpapir som ligger flatt på bordet. Er det glipe i siden, blander du slipestøv og trelim og fyller den.", "Gjør endene skrå, kutt et mønster av hakk langs kanten, eller lag en utgave der listene krysser utenfor midten.")
    ], oppg: [
      { grad: 1, sp: "Du skal lage en huskestang som skal tåle vekten av et barn. Skal fibrene gå langs stanga eller på tvers? Hvorfor?", svar: "På langs. Tre er sterkest når kreftene går på langs av fibrene. Går de på tvers, kan stanga knekke." },
      { grad: 3, sp: "En kloss er 10 cm × 10 cm × 5 cm og veier 315 gram. Regn ut tettheten, og bruk tabellen til å foreslå treslaget.", svar: "Volumet er 500 cm³. 315 : 500 = 0,63 g/cm³. Det passer med bjørk." },
      { grad: 4, sp: "Lag en rangering av de fire skjøtene i dette kapitlet etter hvor godt de tåler at noen drar delene fra hverandre. Begrunn den.", svar: "Et godt svar bruker limflate og form. For eksempel: tapp (stor limflate, sitter fast på alle sider), halvt i halvt (stor flate, formen hindrer vridning, men delene kan løftes fra hverandre hvis limet svikter), plugg (litt flate rundt hver pinne), butt i butt (bare endeved mot side). Om tapp eller halvt i halvt er sterkest, kommer an på hvilken vei du drar." },
      { grad: 5, sp: "Bruk det du vet til nå (sagspor, bjørk, tapper, en flis som retter opp en skjev side), og skriv fire setninger om personen som laget nummer 14. Merk hver setning med «vet» eller «tror».", svar: "Vet: Personen brukte håndsag. Vet: Personen hadde både bjørk og furu og brukte bjørka i beina. Tror: Personen visste at bjørk er sterkere. Tror: Personen laget bare én stol om gangen. Flisen tyder på en som ikke traff helt, men som kunne rette feilen. At det var en amatør, er fortsatt bare en gjetning." }
    ] },

    { navn: "Leire på vei gjennom ovnen", ferd: ["kh8-keramikk"], antall: [2, 0, 1, 1, 1], inn: [
      `Stolene får stå under en presenning mens limet herder. Neste mandag lukter sløydsalen våt kjeller. På bordet ligger ti kilo leire i plast.

      En skål kan revne tre ganger: mens den tørker, i den første brenningen, og når glasuren kommer på. Nesten alltid ligger årsaken *tidligere* enn sprekken. Derfor er det klokt å lære hele veien før du lager det første kruset.`,
      { f: F.bilde("leire_brent", { navn: true }), t: "Seks stadier. I de tre første kan leira fortsatt bløtes opp og brukes på nytt.", stor: true },
      `### Leira krymper to ganger
      Leire er svært små korn med vann imellom. Når vannet går ut, kommer kornene nærmere hverandre, og alt blir mindre. I ovnen skjer det en gang til. Hvor mye, kommer an på leira.`,
      { sim: "krymp", o: {}, tid: 0, t: "Steingods krymper omtrent 12 %. Den stiplede linja viser bredden mens leira var myk." },
      { eks: "Et krus skal være 88 mm bredt når det er ferdig brent. Leira krymper 12 %. Hvor bredt må du lage det?", los: ["Etter brenningen er det 100 % − 12 % = 88 % igjen.", "88 mm er 88 % av bredden du begynner med.", "88 : 0,88 = 100. Du må lage kruset 100 mm bredt."] },
      `Tørker kanten før bunnen, krymper de ulikt, og da kommer sprekkene. Lag veggene **like tykke**, omtrent 0,5–1 cm. Dekk tingen løst med plast, og la den tørke langsomt, helst i flere dager. Alt som er tykkere enn et par centimeter, må hules ut.`,
      `### Lærhard er øyeblikket
      Skjøter lager du når leira er **lærhard**: fast som ost, men fortsatt kjølig og fuktig. Da holder veggene formen, men kan fortsatt gro sammen. Riss begge flatene, stryk på **slikker**, og trykk delene sammen. Er den ene delen tørr og den andre våt, sprekker skjøten nesten alltid.`,
      steg("skjote_leire", { til: 2, tekst: true, min: 230 }), steg("skjote_leire", { fra: 3, tekst: true, min: 230 }),
      `### Brenne og glasere
      Før brenning skal leira være **helt tørr**. Hold den mot kinnet. Kjennes den kald, er det vann igjen, og i ovnen blir vannet til damp som kan sprenge tingen i biter. Råbrenningen går opp til 900–1000 °C. Etterpå er leira blitt keramikk. Den kan aldri bli til myk leire igjen.

      Råbrent leire suger. Når du stryker på **glasur**, trekkes vannet inn, og et tynt lag pulver blir sittende. I neste brenning smelter pulveret til glass. Bunnen skal være helt ren, ellers smelter kruset fast i ovnen.`,
      { tab: [["Slag", "Brennes ved ca.", "Resultat"], ["leirgods", "1000 °C", "porøst uten glasur"], ["steingods", "1200–1350 °C", "tett og sterkt"], ["porselen", "1300 °C og mer", "hvitt, slipper litt lys gjennom"]], t: "Glasuren må være laget for den samme temperaturen som leira. Er ovnen for varm, renner den. Er den for kald, smelter den ikke." },
      { regel: `Tørt leirstøv skal ikke pustes inn. **Tørk benken med våt svamp. Kost aldri.** På skolen brukes glasur uten bly, og de voksne blander pulveret og styrer ovnen. Selvherdende leire blir ikke vanntett og skal ikke brukes til mat eller drikke.`, navn: "Trygt med leire" },
      kv("maanekrukke", 360),
      `Månekrukka fra Korea er satt sammen av to skåler, rand mot rand, akkurat slik du skjøter lærhard leire. Se etter hvor halvdelene møtes. Formen er ikke lik på begge sider, og mange setter pris på nettopp det.

      Krukka fra Peru under er laget uten dreieskive, i former. Den er både et portrett, trolig av et bestemt menneske, og en beholder å helle fra. Hanken er en bue som blir til en tut.`,
      kv("moche", 280),
      arbeid(3, "en boks av plater", { tid: "to timer, pluss minst en uke med tørking og to brenninger", trenger: "omtrent 1 kg leire, to lister på 7 mm, kjevle, tøystykke, papp til maler, kniv, slikker, pensel, svamp, linjal.", bytt: "Har skolen ikke ovn, bruker du selvherdende leire og lager en boks til binders eller nøkler, ikke til mat.", trygt: "Tørk opp med våt svamp. Ovnen er de voksnes jobb." }),
      { f: fig(640, 250, G(20, 14, 1, R(0, 0, 130, 130, "#a08d7d", 2) + TX(65, 72, "bunn", { s: 19 }) + mm(0, 150, 130, 150, "100", { under: 1 })) + G(210, 14, 1, R(0, 40, 130, 91, "#b3a08f", 2) + TX(65, 92, "2 vegger", { s: 19 }) + mm(0, 150, 130, 150, "100", { under: 1 }) + mm(-14, 40, -14, 131, "70")) + G(394, 14, 1, R(0, 40, 112, 91, "#b3a08f", 2) + TX(56, 92, "2 vegger", { s: 19 }) + mm(0, 150, 112, 150, "86", { under: 1 }) + mm(-14, 40, -14, 131, "70")) + G(536, 14, 1, R(0, 70, 96, 40, "#a08d7d", 2) + strek("M8 82V98M88 82V98M8 90H88", S, 2) + TX(48, 60, "prøvebit", { s: 18 }) + TX(48, 136, "100", { s: 18, f: BLA })) + TX(320, 236, "Mål i mm. Leira er 7 mm tykk.", { s: 18, v: 500 }), "Fire maler: en bunn på 100 ganger 100 millimeter, to vegger på 100 ganger 70, to vegger på 86 ganger 70, og en prøvebit med et merke på 100 millimeter."), t: "To av veggene står mellom de andre. 100 − 7 − 7 = 86.", stor: true },
      `1. Kjevl leira til 7 mm mellom listene. Klipp maler av papp, og skjær ut bunnen og veggene. Alle veggene står *oppå* bunnen.
      2. La delene ligge mellom to ark til de er lærharde. Det tar fra en time til et døgn.
      3. Riss, slikker, trykk. Legg en tynn pølse av leire i hvert hjørne inni, og glatt den ut.
      4. Riss et merke på nøyaktig 100 mm i en prøvebit av den samme leira. Brenn den sammen med boksen.
      5. Dekk løst med plast den første dagen eller to. Vent til alt er helt tørt før det skal i ovnen.
      6. Mål prøvebiten etter hver brenning, og skriv tallene i prosessboka.`,
      steg("plate", { til: 2, tekst: true, min: 230 }), steg("plate", { fra: 3, tekst: true, min: 230 }),
      sjekk("Boksen", "skjøtene ikke synes fra utsiden, bunnen ligger flatt, og prøvebiten forteller hvor mye *din* leire krymper.", "En sprekk i lærhard leire kan risses opp og fylles med slikker og leire. En sprekk i helt tørr leire bør du ikke reparere: Bløt opp biten i vann, og lag delen på nytt. Sprakk den i ovnen, ser du på bruddet. Er det midt i skjøten, var delene ulikt fuktige.", "Trykk inn struktur fra blonder, bark eller et tannhjul mens platene ligger flatt. Eller lag et lokk som er 100 × 100 mm med en smal kant under.")
    ], oppg: [
      { grad: 2, sp: "Ei skål er 16 cm bred når leira er myk. Leirgodset krymper 8 % til sammen. Hvor bred er skåla når den er ferdig? Bruk én desimal.", svar: "100 % − 8 % = 92 %. 16 · 0,92 = 14,72, altså omtrent 14,7 cm." },
      { grad: 2, sp: "Du kommer tilbake til leira etter helga. Hvordan kjenner du, uten verktøy, om den er lærhard eller helt tørr? Hva kan du gjøre med den i hvert tilfelle?", svar: "Lærhard leire er fast, mørk og kjølig, og du kan lage et merke i den med neglen. Da kan du skjøte, skjære og pusse. Helt tørr leire er lys og kjennes ikke kald mot kinnet. Da kan den brennes, men ikke skjøtes, og den knekker lett." },
      { grad: 3, sp: "Prøvebiten var 100 mm. Etter råbrenning måler du 94 mm, og etter glasurbrenning 89 mm. Hvor mange prosent har leira krympet til sammen, og hvor bred blir en boks som var 100 mm?", svar: "11 %. Boksen var også 100 mm bred og blir omtrent 89 mm." },
      { grad: 4, sp: "To krus av samme leire brennes sammen. Det ene er helt, det andre har mistet hanken. Skriv ned tre mulige årsaker, og hvordan du kunne funnet ut hvilken det var.", svar: "For eksempel: Hanken var tørrere enn kruset da den ble satt på, flatene var ikke risset, eller hanken var tykkere og tørket saktere. Se på bruddflaten: Er den glatt, mangler riss og slikker. Lag to prøver der bare én ting er ulik, og brenn dem sammen." },
      { grad: 5, sp: "Du skal lage et lokk som passer oppå en boks etter brenning. Er det best å lage lokket av samme leire og brenne det sammen med boksen, eller å lage det etterpå og måle? Diskuter begge.", svar: "Samme leire og samme brenning er tryggest: Da krymper begge like mye, og du kan prøve at det passer mens leira er lærhard. Lager du det etterpå, må du regne ut krympingen, og små forskjeller i leira eller ovnen kan gi et lokk som ikke passer. Fordelen er at du kan måle den ferdige boksen. Husk plass til glasuren, som legger på litt i tykkelse." }
    ] }
,
    { navn: "Stoff har en retning", ferd: ["kh8-tekstil"], antall: [2, 1, 2, 1, 1], inn: [
      `To like bukser vaskes sammen. Den ene får en søm som vrir seg rundt leggen, den andre henger rett. Forskjellen ble bestemt før noen satte seg ved symaskinen: Den ene ble klippet skjevt i forhold til trådene i stoffet.

      Vevd stoff er tråder som krysser hverandre. De på langs heter **renning**, de på tvers heter **innslag**. Langs sidene ligger **jarekanten**, som er tett og ikke rakner. **Trådretningen** går langs jarekanten. På skrå, 45 grader, strekker stoffet seg mest. Det kan du bruke til noe som skal henge mykt, men da må det være meningen.`,
      { f: F.bilde("tradretning", { navn: true }), t: "Pila på et mønster skal alltid ligge langs jarekanten.", stor: true },
      `### Fiberen bestemmer hvordan det oppfører seg`,
      { tab: [["Fiber", "Kommer fra", "God til"], ["ull", "sau", "varme, også når den er fuktig"], ["bomull", "frøhår på en plante", "klær nær huden"], ["lin", "stilken på en plante", "duker, sommerklær"], ["polyester", "olje", "sport, fôr, tørker fort"], ["elastan", "olje", "litt strekk sammen med andre"]], t: "Se på lappen i nakken. Der står fibrene i prosent." },
      `Ull kan ta opp omtrent 30 prosent av sin egen vekt i fukt før den kjennes våt. Bomull er sterkere våt enn tørr. Viskose er omvendt og blir svakere. Derfor står det ofte «vaskes skånsomt» på en viskosebluse, og nesten aldri på et håndkle.`,
      `### Bindingen bestemmer hvor sterkt det er
      **Toskaft** går over én tråd og under én. Det gir et tett og jevnt stoff, som i laken og skjorter. **Kypert** går for eksempel over to og under to og flytter seg én tråd for hver rad. Da blir det skrå striper, som i dongeri. Kypert er mykere enn toskaft av samme garn og tåler slitasje godt.`,
      { sim: "vevtrykk", o: { bind: "kypert" }, tid: 0, t: "Ruteskjemaet til høyre viser hvilken tråd som ligger øverst." },
      kv("ikatkappe", 250),
      `Kappen er fra Sentral-Asia. Mønsteret er verken trykt eller brodert. I **ikat** blir garnet farget *før* det veves: Deler av det knyttes inn, så fargen ikke slipper til der. Se på kantene mellom fargene. De er myke fordi trådene flytter seg litt i veven.`,
      `### Fra mønster til søm
      Et **mønster** er delene tegnet på papir i full størrelse. Der står trådretningen som en pil, og der står **mønsterhakk**: små streker eller klipp i kanten som viser hvilke kanter som hører sammen. Ett hakk skal møte ett hakk, to skal møte to. Da kan delene ligge i en haug og likevel finne hverandre.

      **Sømrommet** er stoffet utenfor sømmen, vanligvis 1–1,5 cm. Det må legges til på alle kantene før du klipper. Glemmer du det, blir alt to–tre centimeter for smalt.`,
      { f: fig(640, 270, P("M60 40H280V210H60Z", "#dfe7ee") + strek("M80 60H260V190H80Z", S, 2, 'stroke-dasharray="8 6"') + strek("M60 120h14M280 120h-14M160 40v14M172 40v14", ROD, 4) + pil(170, 172, 170, 84, BLA, 3) + pil(170, 90, 170, 178, BLA, 3) + TX(202, 142, "tråd-\nretning", { s: 17, f: BLA, a: "start" }).replace(/x="202"/g, 'x="182"') + TX(330, 66, "klippelinje", { s: 18, a: "start" }) + strek("M324 60H284", S, 1.8) + TX(330, 106, "sømlinje", { s: 18, a: "start" }) + strek("M324 100H264", S, 1.8) + TX(330, 146, "ett hakk møter ett hakk", { s: 18, a: "start", f: ROD }) + strek("M324 140Q300 136 286 122", ROD, 1.8) + TX(330, 186, "to hakk møter to hakk", { s: 18, a: "start", f: ROD }) + strek("M324 180C300 150 300 24 180 32", ROD, 1.8) + TX(170, 246, "sømrom: 1–1,5 cm rundt hele", { s: 18, v: 500 }), "Et mønster med klippelinje, sømlinje innenfor, en pil for trådretningen og røde hakk i kantene."), stor: true },
      { f: F.bilde("symaskin_deler", { navn: true }), t: "Symaskinen. Løft trykkfoten når du trer, ellers ligger tråden ikke i strammeren.", stor: true },
      { tab: [["Stoff", "Nål", "Sting"], ["tynn bomull, silke", "70", "2–2,5 mm"], ["skjortestoff, laken", "80", "2,5 mm"], ["dongeri, kanvas", "90 eller 100", "3 mm"], ["strikket, elastisk", "stretchnål", "sikksakk"], ["tråkling", "som stoffet", "4–5 mm"]], t: "Nåltallet er tykkelsen i hundredels millimeter. Nr. 80 er 0,8 mm." },
      { feil: "Undersiden av sømmen er full av løkker, og du skrur på alt som kan skrus på.", rett: "Løkker *under* betyr som regel at *overtråden* er tredd feil. Løft trykkfoten, tre på nytt, og prøvesy på en restebit." },
      { f: F.trygg("symaskin"), t: "Hendene ligger flatt på hver side. Ta foten av pedalen før du trer nåla eller flytter noe." },
      `Må du sy for hånd, er **attersting** det sterkeste av de enkle stingene. Oppå ligger de tett i tett, og under er de dobbelt så lange.`,
      steg("attersting", { til: 2, tekst: true, min: 220 }), steg("attersting", { fra: 3, tekst: true, min: 220 }),
      arbeid(4, "mappe til nettbrett", { tid: "to–tre timer", trenger: "et gammelt par dongeribukser, sytråd, stoffsaks, skredderkritt, knappenåler, målebånd, strykejern, symaskin med nål nr. 90 eller 100.", bytt: "Kanvas, et gammelt forheng eller tykk ull virker like godt. Er buksebeinet for smalt eller for kort, syr du sammen to stykker og legger til 1,5 cm sømrom på hvert av dem. Uten symaskin syr du attersting for hånd og bruker en time til.", trygt: "Ta ut nålene før de kommer til trykkfoten. Strykejernet står på høykant når du ikke bruker det." }),
      { eks: "Nettbrettet er 25 cm langt, 18 cm bredt og 1 cm tykt. Mappa sys av ett stykke stoff som brettes i bunnen. Hvor stort må stykket være?", los: ["Bredden: 18 cm + 2 cm for tykkelsen + 1,5 cm sømrom på hver side = 23 cm.", "Høyden på én side: 25 cm + 1 cm for tykkelsen og 1 cm luft = 27 cm.", "Øverst skal det være en fald på 1 + 2 = 3 cm. Hver side blir 27 + 3 = 30 cm.", "Stykket brettes i bunnen: 2 · 30 = 60 cm. Klipp 23 × 60 cm, med de 60 langs trådretningen."] },
      { f: fig(640, 280, G(30, 14, 1, R(0, 0, 92, 240, "#8fb0cc", 2) + strek("M0 12H92M0 228H92", S, 1.8, 'stroke-dasharray="6 5"') + strek("M0 120H92", ROD, 2.4, 'stroke-dasharray="10 6"') + mm(108, 0, 108, 240, "60 cm").replace(/rotate\(-90 99/, "rotate(-90 126").replace('x="99"', 'x="126"') + TX(46, 262, "23 cm", { s: 18, f: BLA })) + pil(196, 134, 250, 134) + G(276, 74, 1, P("M0 0H92V120H0Z", "#8fb0cc") + strek("M6 0V120M86 0V120", ROD, 2.4, 'stroke-dasharray="7 5"') + TX(46, 146, "rett mot rett,", { s: 17, v: 500 }) + TX(46, 168, "sy sidene", { s: 17, v: 500 })) + pil(400, 134, 454, 134) + G(486, 74, 1, P("M0 0H82V118H0Z", "#5e86aa") + strek("M0 12H82", GUL, 2.4, 'stroke-dasharray="6 4"') + P("M8 0V-22H74V0", "#3a3f4a") + TX(41, 146, "vreng, press", { s: 17, v: 500 })), "Et stykke stoff på 23 ganger 60 centimeter brettes på midten, sys i sidene og vrenges."), stor: true },
      `1. Mål *ditt* nettbrett, og regn slik eksempelet viser. Klipp langs trådretningen, helst der buksa er hel.
      2. Sy en prøve på to lag restestoff. Se på begge sidene av sømmen.
      3. Fald begge kortsidene: 1 cm inn, press, 2 cm inn, press, og sy like ved den innerste kanten.
      4. Brett stykket på midten, rette mot rette. Fest nåler på tvers, og sy sidene 1,5 cm fra kanten. Sy litt fram og tilbake i begge ender, og gå sakte over faldene. Der er det seks lag stoff.
      5. Klipp de to hjørnene i bunnen på skrå, uten å klippe i sømmen. Sikksakk kantene, vreng, og press.`,
      sjekk("Mappa", "nettbrettet glir ned uten å sitte løst, og du kan dra i sømmen uten at det kommer lys gjennom den.", "Er den for trang, syr du en ny søm 5 mm nærmere kanten og spretter opp den gamle. Er den for løs, syr du en ny innenfor.", "La baklomma på buksa bli en lomme på mappa. Da må du planlegge hvor den havner, før du klipper.")
    ], oppg: [
      { grad: 2, sp: "Du skal sy et putetrekk som er 40 cm × 40 cm når det er ferdig, av to like stykker. Sømrommet er 1,5 cm. Hvor store må stykkene være?", svar: "40 + 1,5 + 1,5 = 43 cm hver vei, altså 43 cm × 43 cm." },
      { grad: 3, sp: "Regn ut stoffet til en mappe for et nettbrett som er 22 cm langt, 16 cm bredt og 1 cm tykt. Bruk den samme måten som i eksempelet.", svar: "Bredden: 16 + 2 + 3 = 21 cm. Hver side: 22 + 2 + 3 = 27 cm. Lengden: 54 cm. Stykket er 21 cm × 54 cm." },
      { grad: 4, sp: "Mønsterdelene til ei jakke ligger i en haug, og noen har glemt å tegne inn mønsterhakkene. Hvilke feil kan skje når jakka sys, og hvorfor oppdager du dem først til slutt?", svar: "To deler kan sys sammen langs feil kant, et erme kan settes inn bak fram, eller den ene kanten kan bli strukket så den ikke møter den andre. Kantene er ofte nesten like lange, så hver søm ser riktig ut alene. Først når alle delene er satt sammen, passer det ikke." }
    ] },

    { navn: "Hvor lenge skal noe leve?", ferd: ["kh8-livslop"], km: "KM13547", antall: [2, 2, 1, 1, 1], inn: [
      `Nummer 14 må tas fra hverandre. Viggo setter et par dråper varmt vann på en brun strek i skjøten og venter. Etter noen minutter blir streken blank og klissete. «Hudlim», sier han. «Kokt av skinn og bein. Snekkere brukte det i hundrevis av år. Det løser seg i varmt vann og damp.» Han vrikker, og tappen glir ut uten et knekk.

      På nummer 6 er limet hvitt og hardt. Der hjelper verken vann eller tålmodighet.`,
      { f: fig(620, 230, G(10, 10, 1, R(0, 0, 280, 170, "#f2ead6", 6, 2) + R(20, 60, 120, 60, BJORK, 2) + R(140, 72, 60, 36, BJORK, 0) + strek("M140 60V120", "#7a4a1c", 9) + strek("M140 72H200M140 108H200", "#7a4a1c", 5) + R(214, 40, 44, 100, "#e2bb84", 2) + TX(140, 204, "nr. 14: brunt lim, tapp", { s: 19 })) + G(330, 10, 1, R(0, 0, 280, 170, "#f2ead6", 6, 2) + R(20, 60, 120, 60, TRE, 2) + R(140, 68, 56, 14, "#e8cf9e", 5) + R(140, 98, 56, 14, "#e8cf9e", 5) + strek("M140 60V120", "#fff", 9) + strek("M136 60V120", S, 1.4) + R(214, 40, 44, 100, "#d6a869", 2) + TX(140, 204, "nr. 1–13: hvitt lim, plugger", { s: 19 })), "To skjøter tatt fra hverandre. Den til venstre har firkantet tapp og brunt lim. Den til høyre har to runde plugger og hvitt lim."), stor: true },
      `Når delene fra nummer 14 ligger utover benken, finner Silje noe ingen har sett før. I endene av listene, der maling og lys aldri har kommet til, er det skåret små hakk. Ett hakk på den første, og ett i beinet den satt i. To hakk på den neste, og to i beinet. Så tre. Så fire. Ved siden av ligger et støv som setter seg på fingeren. Det er blått.

      «Snekkere merker delene sine», sier Viggo. «Men de tegner en trekant over alle delene med blyant. Dette har jeg ikke sett før.»`,
      { f: fig(640, 200, seri(4, i => G(16 + i * 156, 14, 1, R(0, 20, 62, 60, i % 2 ? TRE : "#e3bd88", 2) + R(80, 0, 40, 110, BJORK, 2) + seri(i + 1, k => P(`M${52 - k * 11} 20l4 13l4 -13Z`, "#2b2118", 1) + P(`M${84 + k * 8} 0l3 12l3 -12Z`, "#2b2118", 1)) + E(30, 58, 17, 9, "#7fa9d6", 0, S, 'opacity=".55"') + TX(60, 144, String(i + 1), { s: 20 }))) + TX(320, 190, "listene fra nr. 14, og beina de satt i", { s: 18, v: 500 }), "Fire lister og fire bein. I hver liste og i beinet som hører til, er det skåret like mange små hakk: ett, to, tre og fire. På listene er det rester av blått støv."), t: "Hakkene i endene på nummer 14", stor: true },
      spor([["Hudlim på nr. 14, hvitt trelim på resten.", "To ulike verksteder, eller to ulike tider.", "Når gikk folk over til hvitt lim i Hallvika?"], ["Små hakk som viser hvilke deler som hører sammen.", "En egen måte å merke på.", "Hvem merker slik?"], ["Blått støv ved hakkene.", "Fargekritt? Maling?", "Hvorfor blått?"]], "Arbeidsboka, 14. september"),
      `### Å kunne ta noe fra hverandre
      Hudlimet er grunnen til at nummer 14 kan repareres helt. Det er et stort poeng i design: En ting som kan åpnes, kan leve lenger. Skruer kan skrus ut. Varmt lim kan mykes opp. En telefon der batteriet er limt fast bak glasset, må ofte byttes hel.

      Alt vi lager, har et **livsløp**: råvarer, produksjon, frakt, bruk, reparasjon og avfall. En **livsløpsvurdering** regner sammen belastningen i alle stegene. Da oppdager man ofte at det man trodde var verst, ikke er det. For klær er for eksempel frakten som regel en mindre del enn produksjonen.`,
      { f: F.livslop({ ting: "krakk" }), t: "Livsløpet til en krakk. Pilene inne i sirkelen er de som sparer mest.", stor: true },
      { tab: [["Genseren brukes", "Av produksjonen, per gang"], ["50 ganger", "2 %"], ["100 ganger", "1 %"], ["200 ganger", "0,5 %"]], t: "Belastningen ved å lage noe blir delt på alle gangene du bruker det." },
      `Stolene fra Fram er brukt på dugnader, basarer og konfirmasjoner siden 1958. Er hver av dem brukt førti ganger i året, er det over 2700 ganger. Den billigste stolen i bygda er den som alt er laget.`,
      `### Rekkefølgen har noe å si
      1. La være å kjøpe det du ikke trenger.
      2. Bruk det du har, lenge.
      3. Reparer.
      4. Gi eller selg det videre.
      5. Lever til materialgjenvinning.
      6. Restavfall er siste utvei.

      **Ombruk** er å bruke tingen som den er. **Oppsirkulering** er å gjøre den om til noe nytt og mer verdifullt. **Materialgjenvinning** er å bryte den ned til råvare, og det krever mer energi og gir ofte et dårligere materiale.

      I Norge kom omtrent 105 000 tonn tekstiler på markedet i 2022, og rundt 50 000 tonn havnet i restavfallet. Siden 1. januar 2025 skal alle kommuner sortere ut tekstilavfall. Hvor du leverer det, varierer, så sjekk hos kommunen din.`,
      { regel: `Når noe kalles «grønt» eller «miljøvennlig», spør du:

      **Sammenliknet med hva? I hvilken del av livsløpet? Hvem har målt?**

      Et merke fra en uavhengig kontroll sier mer enn et tegnet blad på esken.`, navn: "Tre spørsmål til reklamen" },
      `### Små biter, stort stykke
      Et lappeteppe kan lages av stoff som er for lite til noe annet. Dette ble sydd av ull i 1892, blant amishfolket i USA. De lever enkelt og bruker lite pynt. Teppet har bare noen få, ensfargede felt, men tell hvor mange røde det er, og se hva som skjer i hjørnene.`,
      kv("amishteppe", 330),
      `Når du syr lapper sammen, forsvinner det stoff i hver eneste søm. Det er den vanligste grunnen til at et lappearbeid blir for lite.`,
      { eks: "Du skal sy et putetrekk på 40 × 40 cm av fire like store ruter. Sømrommet er 1 cm. Hvor store må rutene klippes?", los: ["Hver rute skal være 40 : 2 = 20 cm når trekket er ferdig.", "Legg til 1 cm på alle fire sider: 20 + 1 + 1 = 22 cm.", "Kontroll: To ruter på 22 cm blir 22 + 22 − 2 = 42 cm når de er sydd sammen.", "Ytterst går det 1 cm til sømmen rundt på hver side: 42 − 2 = 40 cm. Det stemmer.", "Baksiden klippes i ett stykke på 42 × 42 cm."] },
      { gjor: `Klipp fire ruter på 22 × 22 cm av plagg som ikke kan repareres. Velg stoff som er omtrent like tykke. Legg dem på bordet, og flytt til du er fornøyd. Ta et bilde.

      1. Sy rutene sammen to og to, med retten mot retten og 1 cm sømrom.
      2. Press sømrommet til venstre på den ene raden og til høyre på den andre. Da blir det ikke fire lag oppå hverandre i midten.
      3. Legg de to radene mot hverandre så sømmene møtes. Sett en nål der, og sy.
      4. Legg bakstykket på med retten inn. Sy rundt, og la det være 25 cm åpent på den ene siden. Klipp hjørnene på skrå, vreng, stikk puta inn, og sy igjen for hånd.

      **Slik vet du at det holder:** De fire hjørnene møtes i midten med høyst 3 mm feil, og trekket måler 40 cm hver vei.`, navn: "Pute av fire plagg (to–tre timer)" },
      kv("rosekiste", 480),
      `Kista er fra 1796 og laget av gran med beslag av jern. Se på hjørnene, der jernet tar imot støtene. På slike kister malte man ofte navn eller forbokstaver og årstall. Den som hadde en kiste med navnet sitt på, passet på den. Å vite hvem noe tilhører, og hvem som laget det, er også en måte å gi det et langt liv på.`,
      arbeid(5, "en lapp som skal synes", { tid: "en til to timer", trenger: "et plagg med hull, en lapp av et stoff med samme slags fiber, tråd i en farge som synes (perlegarn eller sytråd lagt dobbelt), synål, nåler, saks, strykejern.", bytt: "Er hullet i strikk, stopper du det i stedet: Se framgangsmåten i 7C.", trygt: "Legg noe hardt inni ermet eller beinet, så du ikke syr gjennom begge lagene. Ta alltid av deg plagget før du syr i det." }),
      steg("lapp", { til: 2, tekst: true, min: 230 }), steg("lapp", { fra: 3, tekst: true, min: 230 }),
      `Lappen skal være minst 2 cm større enn hullet på alle sider, og kantene brettes 1 cm. Er hullet 4 × 6 cm, blir den ferdige lappen 8 × 10 cm, og du klipper 10 × 12 cm. Sy rundt kanten først. Sy så flere rader med forsting tvers over hele lappen, med en halv centimeter mellom radene. Da bærer hele flaten draget, ikke bare kanten.`,
      sjekk("Lappen", "plagget ligger flatt, og stoffet rundt hullet ikke strammer når du beveger deg i det.", "Bølger lappen seg, er den tråklet for stramt eller klippet på skrå av trådretningen. Sprett opp én side, legg den flat, og sy på nytt.", "Bruk radene med sting til å tegne noe: et rutenett, bølger eller et kart. Ingen skal være i tvil om at det er med vilje."),
      { gjor: `Velg én ting du bruker hver dag. Finn ut hva den er laget av, hvor den er laget, og omtrent hvor mange ganger du har brukt den. Tegn livsløpet som en sirkel. Sett kryss der du tror belastningen er størst, og en ring der *du* kan påvirke.

      **Slik vet du at det holder:** Du kan si hvor hver opplysning kommer fra, og hva du ikke fant ut.`, navn: "Undersøk én ting (en time)" }
    ], oppg: [
      { grad: 3, sp: "En stol er brukt førti ganger i året siden høsten 1958. Omtrent hvor mange ganger er det til høsten 2026? Hva skjer med «prisen per gang» når den kostet 48 kroner?", svar: "68 år · 40 = 2720 ganger. 48 kr : 2720 er under to øre per gang (i 1958-kroner)." },
      { grad: 4, sp: "Et hvitt lim som aldri slipper, høres best ut. Finn en ting der det er riktig valg, og en der det er bedre med lim eller skruer som kan løses opp. Begrunn.", svar: "For eksempel: En skjærefjøl skal vaskes, og da må limet tåle vann. En stol får løse skjøter etter noen tiår, og da er det en fordel å kunne ta den fra hverandre uten å ødelegge treet. Et godt svar ser på hvordan tingen brukes, og hva som slites først." },
      { grad: 5, sp: "En butikk skriver: «Denne stolen er miljøvennlig. Den er laget av tre.» Skriv et svar på tre–fire setninger med spørsmålene du ville stilt.", svar: "Et godt svar spør hva den er sammenliknet med, og hvilken del av livsløpet det gjelder, for eksempel: Hvor kommer treet fra? Hva slags lim og lakk er brukt? Kan den repareres? Hvor lenge er den laget for å vare, og hvem har kontrollert det? At den er av tre, forteller bare om råvaren." }
    ] }
  ],
  sam: ["Skriv i prosessboka mens du arbeider: Jeg prøvde, da skjedde, derfor.", "Jobben, materialet og nøyaktigheten bestemmer verktøyet. Spenn fast, ta av hanskene ved maskiner som går rundt.", "Tre er sterkt på langs. En god skjøt har stor limflate og en form som holder igjen.", "Leire krymper to ganger. Like tykke vegger, lærharde skjøter og langsom tørking hindrer sprekker.", "Legg mønsteret langs trådretningen, og legg til sømrom.", "Det som kan tas fra hverandre, kan repareres. Bruk lenge, reparer, gi videre."] }
]);
BOKER["kunst-8"].v = V;
}
