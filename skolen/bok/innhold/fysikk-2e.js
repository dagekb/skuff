/* Fysikk 2, kapittel 5. Tegnesakene kommer fra fysikk-2.js */
{
const { r, S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, kode, rute4, samfig, rakettF, satF, folkF, kloden, kryssF, prikkF, buePil, vinkelF, logg } = BOKER["fysikk-2"].v;
/* ---------- Figurene i kapittel 5 ---------- */
/* Dipollinjer: r = L cos²λ, x langs magnetisk ekvator. Skrånende akse gjøres med rotasjon */
const dipol = (cx, cy, q, L, f, w = 2, v = 0, x = "") => [1, -1].map(s => { const l0 = Math.acos(Math.sqrt(1 / L)), p = Array.from({ length: 61 }, (_, i) => { const l = -l0 + 2 * l0 * i / 60, R0 = q * L * Math.cos(l) ** 2; return [cx + s * R0 * Math.cos(l), cy - R0 * Math.sin(l)]; }); return `<g transform="rotate(${v} ${cx} ${cy})">` + strek("M" + p.map(z => `${rd(z[0])} ${rd(z[1])}`).join("L"), f, w, x) + "</g>"; }).join("");
const aapning5 = () => { const cx = 300, cy = 176, q = 62, id = "f5a", v = 10, L = 6.4, pt = l => { const R0 = q * L * Math.cos(l) ** 2, a = v * Math.PI / 180, X = R0 * Math.cos(l), Y = -R0 * Math.sin(l); return [cx + X * Math.cos(a) - Y * Math.sin(a), cy + X * Math.sin(a) + Y * Math.cos(a)]; }; const l0 = Math.acos(Math.sqrt(1 / L));
  const sk = Array.from({ length: 300 }, (_, i) => { const l = .5 + (l0 - .5) * i / 299, [x, y] = pt(l), [x2, y2] = pt(l + .01), d = Math.hypot(x2 - x, y2 - y), n = [-(y2 - y) / d, (x2 - x) / d], w = 9 * Math.sin(i * .62) * (1 - .6 * i / 299); return [x + n[0] * w, y + n[1] * w]; });
  return fig(640, 352, `<defs><clipPath id="${id}"><rect width="640" height="352" rx="10"/></clipPath></defs><g clip-path="url(#${id})">` + R(0, 0, 640, 352, "#101d33", 10, 0) + [2.2, 3.6, 6.4, 14].map(l => dipol(cx, cy, q, l, "#6fa3dc", 1.8, v)).join("") + strek("M" + sk.map(z => `${rd(z[0])} ${rd(z[1])}`).join("L"), "#ffb067", 2.2) + kloden(cx, cy, q, { w: 1.4 }) + G(cx, cy, 1, [-1, 1].map(s => E(0, s * q * .93, q * .42, 7, "none", 5, "#5be08f")).join(""), v) + "</g>" + TX(616, 32, "elektron på vei mot nordlyset", { s: 18, a: "end", f: "#ffb067", halo: "#101d33" }) + TX(20, 330, "jordas magnetfelt", { s: 18, a: "start", f: "#9cc3ee" }) + TX(20, 34, "nordlysovalen", { s: 18, a: "start", f: "#8df0b1" }) + strek("M146 34C200 40 250 70 270 106", "#8df0b1", 1.6), "Jorda med magnetfeltet tegnet som buer fra pol til pol. En skruelinje følger en av feltlinjene inn mot jorda nær den nordlige polen, der en grønn ring viser nordlysovalen. En tilsvarende ring ligger i sør", 600); };
const ledningF = () => { const x = 150, y = 142, ring = q => C(x, y, q, "none", 2.2, BLA) + [40, 160, 280].map(g => { const a = g * Math.PI / 180; return pil(x + q * Math.cos(a), y - q * Math.sin(a), x + q * Math.cos(a) - 9 * Math.sin(a), y - q * Math.sin(a) - 9 * Math.cos(a), BLA, 2.4); }).join(""); return fig(600, 284, [38, 72, 116].map(ring).join("") + C(x, y, 15, "#fff", 2.6, ROD) + C(x, y, 5, ROD, 0) + TX(330, 66, "strømmen kommer ut av arket", { s: 18, a: "start", f: ROD }) + TX(330, 102, "feltet går mot klokka", { s: 18, a: "start", f: BLA }) + prikkF(342, 150, 5, S) + TX(364, 156, "pilspissen: mot deg", { s: 18, a: "start", v: 500 }) + kryssF(342, 190, 8, S) + TX(364, 196, "fjærene: bort fra deg", { s: 18, a: "start", v: 500 }), "En ledning sett fra enden, med strøm ut av arket. Feltlinjene er sirkler rundt ledningen med piler mot klokka. En prikk betyr mot deg, et kryss bort fra deg"); };
const kompassF = () => { const x = 150, y = 236, k = 12.5; return fig(560, 264, pil(x, y, x, y - 11 * k, BLA, 4.6) + pil(x, y, x + 13.3 * k, y, ORANSJE, 4.6) + strek(`M${x} ${y - 11 * k}H${x + 13.3 * k}V${y}`, GRA, 1.8, 'stroke-dasharray="5 6"') + pil(x, y, x + 13.3 * k, y - 11 * k, KULL, 5) + vinkelF(x, y, 58, 90, 39.6, "α", { d: 78 }) + TX(x - 12, y - 80, "fra jorda\n11,0 µT", { s: 18, a: "end", f: BLA }) + TX(x + 84, y + 24, "fra ledningen", { s: 18, f: "#b35c14" }) + TX(x, 82, "nord", { s: 18, v: 500 }) + TX(x + 13.3 * k + 14, y - 11 * k + 4, "hit peker nåla", { s: 18, a: "start" }), "Sett ovenfra: jordas vannrette felt peker mot nord, feltet fra ledningen mot øst. Kompassnåla peker langs summen, skrått mot nordøst", 480); };
const retningF = () => { const ark = (x, t, inn, op, f, n) => G(x, 34, 1, R(0, 0, 290, 210, "#f3f6fa", 6, 1.6) + seri(20, i => kryssF(34 + (i % 5) * 56, 30 + Math.floor(i / 5) * 50, 6, "#9dbbdc")) + (inn ? C(110, 105, 14, "#d9584a", 2) + strek("M103 105h14M110 98v14", "#fff", 2.6) : C(110, 105, 14, "#4a7fc0", 2) + strek("M103 105h14", "#fff", 2.6)) + pil(126, 105, 206, 105, ORANSJE, 4.4) + pil(110, op ? 89 : 121, 110, op ? 32 : 178, GRONN, 4.8) + TX(214, 112, "v", { s: 21, i: true, a: "start", f: "#b35c14", halo: "#f3f6fa" }) + TX(122, op ? 48 : 176, "F", { s: 21, i: true, a: "start", f: GRONN, halo: "#f3f6fa" })) + TX(x + 145, 20, t, { s: 19, v: 700 }); return fig(640, 250, ark(0, "proton", true, true) + ark(344, "elektron", false, false), "Magnetfelt inn i arket. Et proton på vei mot høyre får kraft oppover. Et elektron på vei mot høyre får kraft nedover"); };
const sirkelB = () => { const cx = 210, cy = 150, q = 100, p = g => [cx + q * Math.cos(g * Math.PI / 180), cy - q * Math.sin(g * Math.PI / 180)]; return fig(600, 300, R(60, 10, 300, 280, "#f3f6fa", 6, 1.6) + seri(30, i => kryssF(86 + (i % 6) * 50, 38 + Math.floor(i / 6) * 56, 6, "#9dbbdc")) + C(cx, cy, q, "none", 2.4, GRA, 'stroke-dasharray="7 6"') + [270, 30, 150].map(g => { const [x, y] = p(g), a = g * Math.PI / 180; return pil(x, y, x - 62 * Math.sin(a), y - 62 * Math.cos(a), ORANSJE, 4) + pil(x, y, x - 46 * Math.cos(a), y + 46 * Math.sin(a), GRONN, 4) + C(x, y, 11, "#d9584a", 2) + strek(`M${rd(x - 6)} ${rd(y)}h12M${rd(x)} ${rd(y - 6)}v12`, "#fff", 2.2); }).join("") + TX(384, 90, "kraften peker alltid\nmot sentrum", { s: 18, a: "start", f: GRONN }) + TX(384, 156, "farten endrer retning,\nikke størrelse", { s: 18, a: "start", f: "#b35c14" }) + TX(384, 226, "r = mv/(qB)", { s: 21, a: "start" }), "Et proton i et magnetfelt inn i arket går i sirkel mot klokka. I tre punkter peker farten langs sirkelen og kraften inn mot sentrum", 560); };
const skrueF = () => { const n = 420, p = Array.from({ length: n }, (_, i) => { const t = i / (n - 1) * 5 * 2 * Math.PI; return [70 + i * .92 + 0 * t, 116 + 34 * Math.sin(t)]; }); return fig(620, 236, [44, 80, 116, 152, 188].map(y => pil(24, y, 560, y, "#9dbbdc", 2)).join("") + strek("M" + p.map(z => z.map(rd).join(" ")).join("L"), "#fff", 7) + strek("M" + p.map(z => z.map(rd).join(" ")).join("L"), ORANSJE, 3.4) + C(p[n - 1][0], p[n - 1][1], 11, "#4a7fc0", 2) + strek(`M${rd(p[n - 1][0] - 6)} ${rd(p[n - 1][1])}h12`, "#fff", 2.4) + TX(576, 122, "B", { s: 22, i: true, f: BLA, a: "start" }) + maalpil(70 + 420 * .92 * .25, 206, 70 + 420 * .92 * .45, 206, S, 1.8) + TX(70 + 420 * .92 * .35, 230, "10 m", { s: 18 }) + TX(70, 24, "langs feltet: konstant fart", { s: 18, a: "start", v: 500 }), "En skruelinje rundt magnetfeltlinjer som går mot høyre. Elektronet går i sirkel på tvers av feltet og rett fram langs det. Avstanden mellom to runder er ti meter"); };
const stangF = () => fig(580, 246, R(70, 20, 330, 200, "#f3f6fa", 6, 1.6) + seri(24, i => kryssF(98 + (i % 6) * 55, 46 + Math.floor(i / 6) * 50, 6, "#9dbbdc")) + strek("M120 20V126M350 20V126", "#a3722b", 2.6) + R(112, 116, 246, 14, "#a7b0ba", 4, 2) + pil(160, 123, 226, 123, ROD, 4) + TX(192, 154, "I", { s: 22, i: true, f: ROD, halo: "#f3f6fa" }) + pil(262, 114, 262, 48, GRONN, 5) + pil(262, 132, 262, 198, BLA, 5) + TX(276, 66, "F", { s: 21, i: true, f: GRONN, a: "start", halo: "#f3f6fa" }) + TX(276, 194, "G", { s: 21, i: true, f: BLA, a: "start", halo: "#f3f6fa" }) + TX(420, 80, "feltet går inn\ni arket", { s: 18, a: "start", v: 500 }) + TX(420, 150, "ledningene er\nslakke", { s: 18, a: "start", v: 500 }), "En vannrett metallstang henger i to slakke ledninger i et magnetfelt inn i arket. Strømmen går mot høyre, og kraften fra feltet peker rett opp, like lang som tyngden ned", 540);
const parallellF = () => { const par = (x, s1, s2, t, d) => G(x, 0, 1, C(70, 100, 14, "#fff", 2.6, ROD) + (s1 ? C(70, 100, 5, ROD, 0) : kryssF(70, 100, 7, ROD)) + C(200, 100, 14, "#fff", 2.6, ROD) + (s2 ? C(200, 100, 5, ROD, 0) : kryssF(200, 100, 7, ROD)) + pil(70 + 20 * d, 100, 70 + 56 * d, 100, GRONN, 5) + pil(200 - 20 * d, 100, 200 - 56 * d, 100, GRONN, 5) + TX(135, 40, t, { s: 19, v: 700 }) + TX(135, 160, d > 0 ? "tiltrekning" : "frastøting", { s: 18, f: GRONN })); return fig(620, 176, par(0, true, true, "strøm samme vei", 1) + par(330, true, false, "strøm hver sin vei", -1), "To parallelle ledninger sett fra enden. Med strøm samme vei trekkes de mot hverandre. Med strøm hver sin vei dyttes de fra hverandre"); };
const masseF = () => { const x0 = 250, y0 = 270, a = 207.5 * .78, b = 228.25 * .78; return fig(640, 312, R(20, 238, 84, 64, "#dfe6ee", 6, 2) + TX(62, 276, "ionekilde", { s: 17 }) + R(124, 238, 96, 12, "#d9584a", 2, 1.6) + R(124, 290, 96, 12, "#4a7fc0", 2, 1.6) + seri(3, i => kryssF(146 + i * 26, 270, 5, "#6f9bcb")) + TX(172, 226, "filter: v = E/B", { s: 18 }) + R(x0, 8, 260, 296, "#f3f6fa", 0, 0) + seri(25, i => kryssF(x0 + 28 + (i % 5) * 50, 34 + Math.floor(i / 5) * 58, 6, "#9dbbdc")) + strek(`M${x0} 8V304`, "#6a737d", 5) + `<rect x="${x0 - 4}" y="${y0 - 5}" width="8" height="10" fill="#fff"/>` + strek(`M104 ${y0}H${x0}`, ORANSJE, 3.2) + strek(`M${x0} ${y0}A${a / 2} ${a / 2} 0 0 0 ${x0} ${rd(y0 - a)}`, ORANSJE, 3.4) + strek(`M${x0} ${y0}A${b / 2} ${b / 2} 0 0 0 ${x0} ${rd(y0 - b)}`, LILLA, 3.4) + C(x0, y0 - a, 5, ORANSJE, 0) + C(x0, y0 - b, 5, LILLA, 0) + TX(x0 - 12, y0 - a + 14, "Ne-20", { s: 18, a: "end", f: "#b35c14" }) + TX(x0 - 12, y0 - b - 2, "Ne-22", { s: 18, a: "end", f: LILLA }) + TX(524, 120, "tyngst:\nstørst radius", { s: 18, a: "start" }) + TX(524, 200, "felt inn\ni arket", { s: 18, a: "start", v: 500, f: BLA }), "Et massespektrometer. Ioner fra en kilde går gjennom et hastighetsfilter og inn i et magnetfelt, der de bøyes i halvsirkler. Neon-22 har litt større radius enn neon-20 og treffer lenger opp på detektoren"); };
const syklF = () => { const cx = 170, cy = 150; let d = ""; const p = []; for (let i = 0; i < 9; i++) { const q = 26 + i * 10.5, s = i % 2 ? 1 : -1; const y1 = i % 2 ? cy + 0 : cy; for (let g = 0; g <= 180; g += 6) { const a = g * Math.PI / 180; p.push([cx + s * (12 + q * Math.sin(a)), cy + s * -1 * -q * Math.cos(a) * 1 + (i % 2 ? -1 : 1) * 5.2 * 0]); } } return fig(600, 304, P(`M${cx - 12} 22A128 128 0 0 0 ${cx - 12} 278Z`, "#e7eff7", 2.6) + P(`M${cx + 12} 22A128 128 0 0 1 ${cx + 12} 278Z`, "#e7eff7", 2.6) + strek("M" + p.map(z => `${rd(z[0])} ${rd(z[1])}`).join("L"), ORANSJE, 2.8) + C(cx, cy, 6, "#d9584a", 1.6) + pil(p[p.length - 1][0], p[p.length - 1][1], p[p.length - 1][0] + 78, p[p.length - 1][1], ORANSJE, 3.4) + TX(340, 74, "i halvsirklene:\nmagnetfeltet svinger", { s: 18, a: "start", f: BLA }) + TX(340, 140, "i gapet: det elektriske\nfeltet gir fart", { s: 18, a: "start", f: "#b35c14" }) + TX(340, 206, "spenningen skifter vei\nto ganger per runde", { s: 18, a: "start", v: 500 }), "En syklotron sett ovenfra: to halvsirkelformede bokser med et smalt gap mellom. En partikkel starter i midten og går i halvsirkler med større og større radius til den slipper ut ytterst", 560); };
const hallF = () => fig(600, 214, P("M60 70H400V150H60Z", "#dfe6ee", 2.4) + seri(12, i => kryssF(94 + (i % 6) * 54, 92 + Math.floor(i / 6) * 38, 5, "#8fb3db")) + pil(20, 110, 56, 110, ROD, 4) + TX(34, 92, "I", { s: 21, i: true, f: ROD }) + C(226, 110, 12, "#4a7fc0", 2) + strek("M220 110h12", "#fff", 2.4) + pil(212, 110, 156, 110, ORANSJE, 3.8) + pil(226, 96, 226, 74, GRONN, 4) + TX(230, 50, "− − − − − − − −", { s: 20, f: "#3767a8" }) + TX(230, 178, "+ + + + + + + +", { s: 20, f: "#c4402f" }) + strek("M400 74H440V92M400 146H440V128", S, 2) + C(440, 110, 18, "#fff", 2.2) + TX(440, 116, "V", { s: 18 }) + TX(476, 104, "spenning\npå tvers", { s: 18, a: "start" }), "En flat leder med strøm mot høyre i et magnetfelt inn i arket. Elektronene går mot venstre og dyttes mot den øvre kanten, som blir negativ. Et voltmeter måler spenningen mellom kantene", 540);
const samfig5 = () => samfig([
  { t: "Strøm lager felt", f: "#e7eff7", u: C(64, 102, 44, "none", 2.2, BLA) + pil(64 + 44, 102, 64 + 44, 92, BLA, 2.4) + C(64, 102, 12, "#fff", 2.4, ROD) + C(64, 102, 4, ROD, 0) + TX(130, 84, "ledning: µ_0I/(2πr)", { s: 18, a: "start" }) + TX(130, 116, "spole: µ_0NI/L", { s: 18, a: "start" }) },
  { t: "Kraft på ladning", f: "#e7eff7", u: TX(16, 72, "F = qvB sin α", { s: 21, a: "start", f: GRONN }) + TX(16, 106, "vinkelrett på v og B", { s: 18, a: "start", v: 500 }) + TX(16, 138, "gjør aldri arbeid", { s: 18, a: "start" }) },
  { t: "Bane", f: "#fbf0d8", u: C(66, 100, 40, "none", 2.2, GRA, 'stroke-dasharray="6 5"') + pil(66, 140, 104, 140, ORANSJE, 3.6) + pil(66, 140, 66, 112, GRONN, 3.6) + C(66, 140, 7, "#d9584a", 1.6) + TX(134, 82, "r = mv/(qB)", { s: 20, a: "start" }) + TX(134, 114, "T = 2πm/(qB)", { s: 20, a: "start" }) + TX(134, 144, "samme T for alle v", { s: 17.5, a: "start", v: 500 }) },
  { t: "Kraft på ledning", f: "#fbf0d8", u: TX(16, 72, "F = IlB sin α", { s: 21, a: "start", f: GRONN }) + TX(16, 106, "elmotor, høyttaler", { s: 18, a: "start", v: 500 }) + TX(16, 138, "hastighetsfilter: v = E/B", { s: 18, a: "start" }) }
], "Fire ruter: felt rundt ledning og i spole, kraften på en ladning i fart, sirkelbanen og kraften på en ledning");
BOKER["fysikk-2"].mer = [...(BOKER["fysikk-2"].mer || []), () => [
{ navn: "Magnetfelt", f: aapning5(),
  laer: ["regne ut magnetfeltet rundt ledninger og i spoler, og finne retningen med høyre hånd", "finne kraften på en ladning i et magnetfelt og regne på banen den følger", "regne ut kraften på en ledning med strøm, og forklare hvordan en elmotor virker", "forklare massespektrometeret, syklotronen og Hall-sensoren steg for steg", "forklare hvorfor nordlyset kommer i en ring rundt polene"],
  inn: [
    r`I 1896 foreslo Kristian Birkeland at nordlyset skyldes elektriske partikler som fanges av jordas magnetfelt og styres mot polene. Mange av tidens fremste fysikere trodde ikke på ham. Birkeland bygde sin egen klode for å vise det: ei magnetisk kule i et kammer nesten tomt for luft. Da han sendte elektroner mot den, lyste det i ringer rundt polene på kula. Et av kamrene, og ei av kulene, finnes fortsatt i Tromsø.

Matematikeren Carl Størmer ville *regne* seg fram til det samme. Han delte banen i små steg og regnet ut kraften i hvert av dem, for hånd, med hjelp fra studentene sine, i årevis. Du kjenner metoden fra kapittel 1. Den han brukte, lever videre i dag i programmer som simulerer molekyler.

Hva er det med magnetfeltet som gjør banene så innviklede? Kraften er rar. Den virker bare på ladninger som beveger seg, og den dytter aldri dit du tror.`
  ],
  del: [
  { navn: "Strøm lager magnetfelt", ferd: ["fy2-magnetfelt"], km: "KM5138", antall: [1, 1, 1, 1, 1], inn: [
    r`Magneter har en nordpol og en sørpol. **Magnetfeltet** $\vec{B}$ i et punkt peker den veien nordenden av en kompassnål peker der. Styrken kalles **magnetisk flukstetthet** og måles i **tesla** (T). Én tesla er mye. En sterk liten magnet har noen tideler. Jordas felt er målt i milliondeler: 53,7 µT i Andenes, i desember 2026.

Et felt er noe annet enn en kraft. Feltet er der enten det er noe i det eller ikke. Et kompass, en mobil eller et elektron på vei gjennom rommet er bare måter å merke det på. Det samme sa vi om gravitasjonsfeltet og det elektriske feltet, og vi beskriver magnetfeltet på samme vis, med feltlinjer som ligger tettest der det er sterkest. Én forskjell er verdt å merke seg: Magnetiske feltlinjer begynner og slutter ikke noe sted. De går ut av nordpolen, inn i sørpolen og videre gjennom magneten, i lukkede sløyfer. Deler du en magnet i to, får du to magneter. Ingen har noensinne funnet en nordpol alene.

At jordas felt er en vektor, merkes godt i nord. I Andenes heller det 78 grader mot vannrett, altså nesten rett ned i bakken. Bare den vannrette komponenten, 11,0 µT, virker på et vanlig kompass.

### Ørsteds oppdagelse

I 1820 la dansken Hans Christian Ørsted merke til at en kompassnål flyttet seg når han slo på strømmen i en ledning ved siden av. Magnetisme og elektrisitet, som alle hadde trodd var to forskjellige ting, hang sammen. Rundt en rett ledning går feltlinjene i sirkler, og både styrken og retningen følger enkle regler.

Det gjelder også magneter uten ledning. I et jernstykke lager elektronene i hvert atom et bitte lite magnetfelt. Peker de hver sin vei, merker du ingenting. Peker mange samme vei, har du en magnet.`,
    { f: ledningF(), t: "En ledning sett fra enden. Prikk og kryss brukes i hele kapitlet: Tenk på en pil som kommer mot deg eller flyr bort." },
    { regel: r`**Rundt en rett ledning** med strømmen $I$, i avstanden $r$:

$$B = \frac{\mu_0 I}{2\pi r}$$

**Inne i en lang spole** med $N$ vindinger og lengden $L$:

$$B = \frac{\mu_0 NI}{L}$$

$\mu_0 = 4\pi \cdot 10^{-7}\text{ T·m/A}$.

**Retningen:** Høyre hånd med tommelen i strømretningen. Da krummer fingrene seg samme vei som feltet. For en spole er det omvendt: Fingrene følger strømmen, og tommelen peker ut av nordpolen.`, navn: "Magnetfelt fra strøm" },
    { f: F.bilde("hoyrehand", { navn: true }), t: "To regler med høyre hånd. Den til venstre gir feltet rundt en ledning. Den til høyre gir kraften, og den får du bruk for i resten av kapitlet." },
    r`Merk to ting om ledningen. Feltet avtar med $\frac{1}{r}$, ikke $\frac{1}{r^2}$ som for en punktladning. Og feltet peker verken mot ledningen eller bort fra den, men *rundt* den.

Inne i spolen er feltet nesten homogent, så lenge du ikke er nær endene. En jernkjerne kan gjøre det flere hundre ganger sterkere.

Er det flere kilder, legger du sammen feltene som vektorer. Et kompass gjør det for deg.`,
    { gjor: r`**Mål:** Finn styrken på den vannrette delen av jordas magnetfelt der du bor.

**Utstyr:** kompass, ledning, amperemeter, regulerbar strømkilde (2 A), linjal.

**Slik:** Legg ledningen nord–sør, vannrett, $r = 3,0$ cm over kompasset. Uten strøm peker nåla langs ledningen. Slå på $I = 2,0$ A, og les av vinkelen $\alpha$ nåla dreier. Snu strømmen og les av igjen. Bruk snittet.

**Teori:** Feltet fra ledningen peker øst–vest på kompassets plass. Da er $\tan\alpha = \frac{B_{\text{ledning}}}{B_{\text{jord}}}$.

**Risiko:** Ledningen blir varm. Slå av mellom målingene.

**Feilkilder:** jern i bordet, høyttalere, mobilen. Prøv å flytte oppsettet en meter og måle på nytt.`, navn: "Forsøk: vei jordfeltet med en ledning (på skolen med lærer)" },
    { eks: r`To grupper gjør forsøket, den ene i Andenes og den andre i Oslo. Begge har $I = 2,0$ A og $r = 3,0$ cm. Gruppa i Andenes måler 50°, den i Oslo 41°. Finn den vannrette delen av jordfeltet på de to stedene.`, navn: "Kompasset som vekt", f: kompassF(), los: [
      r`**Feltet fra ledningen:** $B = \frac{\mu_0 I}{2\pi r} = \frac{4\pi \cdot 10^{-7} \cdot 2,0}{2\pi \cdot 0,030}\text{ T} = 13,3\text{ µT}$.`,
      r`**Andenes:** $B_{\text{jord}} = \frac{13,3\text{ µT}}{\tan 50°} = 11,2\text{ µT}$.`,
      r`**Oslo:** $\frac{13,3\text{ µT}}{\tan 41°} = 15,3\text{ µT}$.`,
      r`**Rimelig?** Beregnede verdier for desember 2026 er 11,0 og 15,2 µT. Det *totale* feltet er sterkest i nord, men det peker så bratt ned at kompasset får mindre å gå etter. Nær den magnetiske polen er et kompass ubrukelig.`] },
    { feil: r`Mange tror at jordas magnetiske nordpol er en nordpol.`, rett: r`Nordenden av ei nål blir tiltrukket av en *sørpol*. Magnetisk sett ligger det altså en sørpol i Arktis. Feltlinjene går inn i jorda i nord og ut i sør.` }
  ], oppg: [
    { grad: 2, sp: r`En spole er 25 cm lang og har 400 vindinger. Strømmen er 2,0 A. Finn feltet inne i spolen. Hvor mange ganger sterkere er det enn jordfeltet i Andenes?`, svar: r`$B = \frac{4\pi \cdot 10^{-7} \cdot 400 \cdot 2,0}{0,25} = 4,0$ mT. $\frac{4,0 \cdot 10^{-3}}{53,7 \cdot 10^{-6}} = 75$ ganger.` },
    { grad: 3, sp: r`To lange, parallelle ledninger er 8,0 cm fra hverandre og fører 10 A hver sin vei. Finn feltet midt mellom dem. Hva blir det hvis strømmene går samme vei?`, svar: r`Hver gir $\frac{4\pi \cdot 10^{-7} \cdot 10}{2\pi \cdot 0,040} = 50$ µT. Med strøm hver sin vei peker feltene samme vei midt imellom, så summen er 0,10 mT. Med strøm samme vei opphever de hverandre, og summen er null.` },
    { grad: 4, sp: r`En kraftlinje fører 800 A. (Regn som om det er likestrøm.) Hvor sterkt er feltet på bakken 12 m under? Ville et kompass i Andenes slå ut hvis linja går nord–sør? Hvorfor gjør det ikke det i virkeligheten?`, svar: r`$B = \frac{4\pi \cdot 10^{-7} \cdot 800}{2\pi \cdot 12} = 13$ µT, rettet øst–vest. Det er litt mer enn den vannrette delen av jordfeltet (11 µT), så nåla ville dreid omtrent 50°.
I virkeligheten er det vekselstrøm. Feltet snur hundre ganger i sekundet, og nåla rekker ikke å følge med. En kraftlinje har dessuten tre ledninger med strømmer som nesten opphever hverandre på avstand.` },
    { grad: 5, sp: r`En lang spole skal gi 0,10 T uten jernkjerne. Ledningen tåler 5,0 A og har diameter 1,0 mm. Vis at ett lag med vindinger ikke er nok, og finn hvor mange lag som trengs. Hva blir problemet?`, svar: r`Ett lag har $\frac{N}{L} = 1000$ vindinger per meter, som gir $4\pi \cdot 10^{-7} \cdot 1000 \cdot 5,0 = 6,3$ mT. Det trengs $\frac{100}{6,3} = 16$ lag. Problemet er varme: De innerste lagene er pakket inn i 15 andre, og effekten $RI^2$ må ut. Sterke elektromagneter må ha jernkjerne, vannkjøling eller superledere.` }
  ] },
  { navn: "Ladninger på avveier", ferd: ["fy2-partikkelbane"], km: "KM5138 KM5124", antall: [1, 1, 1, 1, 1], inn: [
    { regel: r`En ladning $q$ med farten $v$ i et magnetfelt $B$ får kraften

$$F = qvB\sin\alpha$$

der $\alpha$ er vinkelen mellom farten og feltet. Kraften står vinkelrett på *både* farten og feltet.

**Retningen for en positiv ladning:** flat høyre hånd, fingrene langs farten, feltet ut av håndflaten. Da peker tommelen langs kraften. For et elektron er kraften motsatt.`, navn: "Magnetkraften på en ladning" },
    { f: retningF(), t: "Feltet går inn i arket. Prøv med høyre hånd til figuren stemmer: Håndflaten må vende *inn* mot arket." },
    r`Regelen må øves inn, og det går fort hvis du gjør det med hånda og ikke bare i hodet. Tre ting skiller magnetkraften fra alt du har møtt før:

- Ligger ladningen i ro, er kraften null. Magnetfelt drar ikke i ladninger som står stille.
- Går ladningen *langs* feltet, er kraften også null, for $\sin 0° = 0$.
- Kraften er alltid på tvers av farten. Da gjør den **aldri arbeid**. Et magnetfelt kan svinge en partikkel så mye det vil, men det kan ikke gi den energi.

### Sirkelen

En kraft som er like stor hele tida og alltid på tvers av farten, har du møtt før. Det gir jevn sirkelbevegelse.`,
    { f: sirkelB(), t: "Protonet går mot klokka når feltet går inn i arket. Et elektron ville gått med klokka." },
    r`Magnetkraften er den eneste kraften, så den er summen av kreftene mot sentrum:

$$qvB = \frac{mv^2}{r} \quad\Rightarrow\quad r = \frac{mv}{qB}$$

Sett inn $v = \frac{2\pi r}{T}$, og farten forsvinner fra omløpstida:

$$T = \frac{2\pi m}{qB}$$

En rask partikkel går i en stor sirkel, en treg i en liten, og de bruker *like lang tid*. Det høres ut som en detalj. En hel type maskiner bygger på det.`,
    { eks: r`Et elektron i nordlyset har energien 5,0 keV og farten $4,2 \cdot 10^7$ m/s. Feltet 100 km over Andøya er 51,5 µT. Finn radien og omløpstida hvis elektronet går vinkelrett på feltet.`, navn: "Fem meter", los: [
      r`**Radien:** $r = \frac{mv}{eB} = \frac{9,11 \cdot 10^{-31} \cdot 4,19 \cdot 10^7}{1,60 \cdot 10^{-19} \cdot 51,5 \cdot 10^{-6}}\text{ m} = 4,6\text{ m}$.`,
      r`**Omløpstida:** $T = \frac{2\pi m}{eB} = \frac{2\pi \cdot 9,11 \cdot 10^{-31}}{1,60 \cdot 10^{-19} \cdot 51,5 \cdot 10^{-6}}\text{ s} = 6,9 \cdot 10^{-7}\text{ s}$. Det er 1,4 millioner runder i sekundet.`,
      r`**Hva betyr det?** Elektronet har kommet flere tusen kilometer, men på tvers av feltet slipper det ikke mer enn noen meter unna. Feltet er svakt, men elektronet er lett, og derfor er det *bundet til feltlinja*.`] },
    r`### Skruen

Vanligvis har farten en komponent langs feltet også. Den merker ingenting til kraften og er konstant. Summen av en sirkel på tvers og jevn fart framover er en **skruelinje**.`,
    { f: skrueF(), t: "Et elektron på 5 keV der farten danner 70° med feltet. Det skrur seg langs feltlinja." },
    { eks: r`Farten til elektronet danner 70° med feltlinja. Finn radien i skruen og avstanden mellom to runder.`, navn: "Skru deg ned", los: [
      r`**Del farten:** på tvers $v\sin 70° = 3,94 \cdot 10^7\text{ m/s}$, langs $v\cos 70° = 1,43 \cdot 10^7\text{ m/s}$.`,
      r`**Radien** bestemmes av delen på tvers: $r = 4,63\text{ m} \cdot \sin 70° = 4,4\text{ m}$.`,
      r`**Stigningen** er veien langs feltet på én omløpstid: $1,43 \cdot 10^7 \cdot 6,95 \cdot 10^{-7}\text{ m} = 10\text{ m}$.`,
      r`**Rimelig?** Skruen er omtrent ti meter bred og ti meter mellom rundene. Sett i forhold til de tusen kilometerne elektronet skal, er det en strek.`] },
    r`### Derfor kommer nordlyset i en ring

Nå kan vi svare på det kapittel 4 lot stå. Elektronene kan gå fritt *langs* feltlinjene, men ikke på tvers. De må følge linjene dit de går. Rundt ekvator går linjene i bue høyt over bakken, og partiklene kommer aldri ned. Bare nær polene dykker linjene ned i lufta. De elektronene som lager nordlys, følger linjer som treffer jorda i to ovaler, én rundt hver magnetiske pol. Andøya ligger rett under den nordlige på en vanlig kveld med nordlys.

Du kan se feltet med egne øyne. Strålene i nordlyset står langs feltlinjene, og over Andøya heller de 12 grader fra loddrett. Det er ikke tilfeldig at det er det samme tallet som feltet mangler på å gå rett ned. Står du midt under et kraftig utbrudd, ser strålene ut til å løpe sammen i et punkt 12 grader fra rett opp, mot sør.`,
    { feil: r`Mange tror at nordlyset er partikler fra sola som flyr rett inn ved polene.`, rett: r`Solvinden trykker på jordas magnetfelt og tilfører energi. De fleste elektronene i nordlyset kommer fra halen av magnetfeltet, på *nattsiden*, og får farten sin i elektriske felt nær jorda. Derfor er det mest nordlys om natta.` },
    { sim: "partikkelbane", o: { p: "proton", v: 4, b: .5 }, tid: 1, t: "Et proton med farten 4 millioner meter per sekund i et felt på 0,5 tesla." }
  ], oppg: [
    { grad: 2, sp: r`Et proton i solvinden har farten 400 km/s og treffer det ytterste av jordas magnetfelt vinkelrett, der feltet er 60 nT. Hvor stor er radien i banen?`, svar: r`$r = \frac{mv}{qB} = \frac{1,67 \cdot 10^{-27} \cdot 4,0 \cdot 10^5}{1,60 \cdot 10^{-19} \cdot 60 \cdot 10^{-9}} = 7,0 \cdot 10^4$ m, altså 70 km. Det er lite i forhold til jorda, så protonet blir bøyd av lenge før det kommer inn på tvers av feltet.` },
    { grad: 3, sp: r`Et elektron går inn i et område med magnetfelt ut av arket. Farten er mot høyre. Hvilken vei peker kraften i det første øyeblikket? Går det med eller mot klokka?`, svar: r`For en positiv ladning: fingrene mot høyre, håndflaten mot deg (feltet ut). Tommelen peker nedover. Elektronet får motsatt kraft, altså oppover. Det svinger opp og går mot klokka.` },
    { grad: 4, sp: r`En alfapartikkel (4,0 u, ladning $2e$) har energien 5,5 MeV. Hvor sterkt magnetfelt trengs for å bøye den i en sirkel med radius 17 cm?`, svar: r`$5,5$ MeV $= 8,8 \cdot 10^{-13}$ J og $m = 6,64 \cdot 10^{-27}$ kg gir $v = \sqrt{\frac{2E_k}{m}} = 1,63 \cdot 10^7$ m/s. $B = \frac{mv}{qr} = \frac{6,64 \cdot 10^{-27} \cdot 1,63 \cdot 10^7}{3,2 \cdot 10^{-19} \cdot 0,17} = 2,0$ T.` },
    { grad: 5, sp: r`En elev skriver et program for et elektron i et magnetfelt og oppdaterer både posisjon og fart med verdiene fra *begynnelsen* av steget (Eulers metode). Elektronet går i en spiral utover, og farten øker. a) Hvordan vet du at det er feil, uten å regne? b) Vis at farten i hvert steg blir ganget med $\sqrt{1 + \left(\frac{qB\Delta t}{m}\right)^2}$.`, svar: r`a) Magnetkraften gjør ikke arbeid, så banefarten skal være konstant.
b) I hvert steg legges det til $\Delta v = \frac{qvB}{m}\Delta t$ *vinkelrett* på $\vec{v}$. Pytagoras: $v_{\text{ny}}^2 = v^2 + \left(\frac{qvB\Delta t}{m}\right)^2$, så $v_{\text{ny}} = v\sqrt{1 + \left(\frac{qB\Delta t}{m}\right)^2}$. Det er alltid mer enn $v$. Feilen blir mindre med små steg, men forsvinner aldri.` }
  ] },
  { navn: "Ledninger som flytter på seg", ferd: ["fy2-stromkraft"], km: "KM5138", antall: [1, 1, 1, 1, 1], inn: [
    r`Strøm er ladninger i bevegelse. Ligger ledningen i et magnetfelt, får hver eneste ladning en kraft, og siden de ikke kommer seg ut av metallet, tar de med seg ledningen.

Det var den samme oppdagelsen som i 1820, bare snudd: Når en strøm kan dytte på en magnet, må en magnet kunne dytte på en strøm. Newtons tredje lov krever det. Regnestykket får vi rett fra forrige delkapittel, ved å legge sammen kreftene på alle ladningene i ledningen.

På tida $t$ går ladningen $q = It$ gjennom ledningen og flytter seg $l = vt$. Da er $qv = It \cdot \frac{l}{t} = Il$, og kraften $qvB$ blir`,
    { regel: r`$$F = IlB\sin\alpha$$

$l$ er lengden av den delen av ledningen som er *i feltet*, og $\alpha$ er vinkelen mellom ledningen og feltet.

**Retningen:** flat høyre hånd, fingrene langs strømmen, feltet ut av håndflaten, tommelen viser kraften. Strømretningen er fra pluss til minus, så her skal du aldri snu for elektronene.`, navn: "Kraft på en leder" },
    { f: F.bilde("kraftleder", { navn: true }), t: "En ledning mellom polene på en hesteskomagnet. Snus strømmen eller magneten, snur kraften." },
    { eks: r`En metallstang på 12 g er 20 cm lang og henger i to slakke ledninger i et vannrett magnetfelt på 0,25 T. Hvor stor strøm må til for at ledningene skal være helt slakke, altså for at feltet alene bærer stanga?`, navn: "Stanga som svever", f: stangF(), los: [
      r`**Likevekt:** $IlB = mg$.`,
      r`**Strømmen:** $I = \frac{mg}{lB} = \frac{0,012 \cdot 9,81}{0,20 \cdot 0,25}\text{ A} = 2,4\text{ A}$.`,
      r`**Retningen:** Feltet går inn i arket, og kraften skal være opp. Fingrene må da peke mot høyre. Strømmen går mot høyre.`,
      r`**Rimelig?** 2,4 A er mindre enn en vannkoker bruker. Å holde noe lite oppe med elektromagnetiske krefter er altså ikke vanskelig. (Å holde det *stødig* er verre.)`] },
    { visste: r`Slik lager man også verdens beste vekter. Siden 2019 er kilogrammet ikke lenger definert av et metallodd i Paris, men av Plancks konstant. En **Kibble-vekt** sammenligner tyngden av et lodd med kraften på en spole i et magnetfelt. Når de er like, kan massen regnes ut av strøm, spenning og fart.`, navn: "Kilogrammet er en strøm" },
    r`### Elmotoren

Legg en firkantet spole i feltet. Strømmen går inn langs den ene siden og ut langs den andre. Da peker kreftene hver sin vei, og spolen dreier.`,
    { f: F.bilde("motor", { navn: true }), t: "Kommutatoren snur strømmen hver halve runde. Ellers ville spolen stoppet når den hadde dreid en kvart runde." },
    r`Hver vinding får sin kraft, så med $N$ vindinger blir kraften på hver side $NIlB$. En motor blir sterkere av flere vindinger, mer strøm, sterkere magnet og bredere spole.

Den største fordelen med elmotoren er at nesten all energien blir til bevegelse, ofte over 90 %. Resten blir varme, mest i ledningene i spolen.

Motorer i elbiler har ofte ikke kommutator. Der er magnetene festet på den delen som roterer, og elektronikk styrer strømmen i spolene rundt. Prinsippet er det samme: Snu strømmen i riktig øyeblikk.

En **høyttaler** er enda enklere. En spole er festet til membranen og står i feltet fra en magnet. Strømmen fra forsterkeren går fram og tilbake, og det gjør kraften også. Membranen dytter på lufta.

### To ledninger ved siden av hverandre

Den ene ledningen lager et felt, og den andre ligger i det. Kraften per meter blir

$$\frac{F}{l} = I_2B_1 = \frac{\mu_0 I_1I_2}{2\pi r}$$`,
    { f: parallellF(), t: "Motsatt av ladninger: *Like* strømretninger tiltrekker hverandre." },
    { eks: r`En kraftlinje fører 1000 A over et 300 m langt spenn i Nordland. Den loddrette delen av jordas magnetfelt er 52,5 µT. Hvor stor kraft virker på spennet? Er det noe å bry seg om?`, navn: "Kraftlinja og jordfeltet", los: [
      r`**Kraften** fra den loddrette delen er vannrett, på tvers av linja: $F = IlB = 1000 \cdot 300 \cdot 52,5 \cdot 10^{-6}\text{ N} = 16\text{ N}$.`,
      r`**Sammenlign:** Et slikt spenn veier flere hundre kilo, og vinden kan gi tusenvis av newton. 16 N er tyngden av halvannen liter melk, og med vekselstrøm snur den hundre ganger i sekundet.`,
      r`**Konklusjon:** *Kraften* fra jordfeltet betyr ingenting for nettet. Men jordfeltet kan likevel slå ut strømmen i en hel by. Hvordan, er tema i neste kapittel.`] },
    { tenk: r`Kraften på elektronene i ledningen gjør ikke arbeid. Likevel løfter en elmotor en heis. Hvor kommer energien fra?`, svar: r`Fra strømkilden. Magnetkraften på elektronene er på tvers av den *samlede* farten deres. Når ledningen flytter seg, får elektronene en fartskomponent på tvers av ledningen, og da får kraften en komponent som bremser strømmen. Strømkilden må gjøre arbeid for å holde strømmen oppe. Feltet omdanner energien, men tilfører den ikke.` }
  ], oppg: [
    { grad: 2, sp: r`En 8,0 cm lang ledning ligger vinkelrett på et felt på 0,12 T og fører 4,5 A. Finn kraften. Hva blir den når ledningen dreies så den danner 30° med feltet?`, svar: r`$F = 4,5 \cdot 0,080 \cdot 0,12 = 43$ mN. Med 30°: $43 \cdot \sin 30° = 22$ mN.` },
    { grad: 3, sp: r`En vannrett, øst–vest ledning skal bæres av jordas magnetfelt ved ekvator, der feltet er vannrett mot nord og 30 µT. Ledningen har massen 9,0 g per meter. Hvor stor strøm trengs, og hvilken vei må den gå? Er det mulig?`, svar: r`$IB = \frac{m}{l}g$ gir $I = \frac{0,0090 \cdot 9,81}{30 \cdot 10^{-6}} = 2,9 \cdot 10^3$ A, mot øst (fingrene øst, feltet nord ut av håndflaten gir tommelen opp). En så tynn ledning ville smeltet med en gang.` },
    { grad: 4, sp: r`En motorspole har 200 vindinger og er 5,0 cm lang (langs aksen) og 4,0 cm bred. Feltet er 0,15 T og strømmen 2,0 A. a) Finn kraften på hver langside. b) Finn det største dreiemomentet (kraft ganger arm, for begge sidene). c) I hvilken stilling er det null?`, svar: r`a) $F = NIlB = 200 \cdot 2,0 \cdot 0,050 \cdot 0,15 = 3,0$ N.
b) Hver side har armen 2,0 cm: $M = 2 \cdot 3,0 \cdot 0,020 = 0,12$ N·m, når spolens plan er parallelt med feltet.
c) Når spolens plan står vinkelrett på feltet. Da peker kreftene rett fra hverandre og strekker spolen uten å dreie den. Farten fører den forbi, og der snur kommutatoren strømmen.` },
    { grad: 5, sp: r`Spolen i en høyttaler har 60 vindinger, diameter 2,5 cm og står i et felt på 1,1 T som overalt er vinkelrett på ledningen. Spole og membran veier 12 g. Finn akselerasjonen når strømmen er 0,80 A. Drøft hvorfor store høyttalere er dårlige på lyse toner.`, svar: r`Ledningen er $60 \cdot \pi \cdot 0,025 = 4,7$ m lang. $F = IlB = 4,1$ N, og $a = \frac{4,1}{0,012} = 3,5 \cdot 10^2$ m/s².
En lys tone krever at membranen snur mange tusen ganger i sekundet. Akselerasjonen som trengs, øker med kvadratet av frekvensen. En stor membran er tung, så kraften strekker ikke til. Derfor har høyttalere ofte en stor membran for dype toner og en liten og lett for lyse.` }
  ] },
  { navn: "Feltene i arbeid", ferd: ["fy2-feltbruk"], km: "KM5138 KM5124", antall: [1, 1, 1, 1, 1], inn: [
    r`Med to slags felt kan man gjøre nesten hva man vil med en ladd partikkel. Du kan gi den fart, sortere den etter fart, veie den og samle den opp. Forskere og ingeniører har satt sammen de to feltene på utallige måter, men arbeidsdelingen er alltid den samme: **Elektriske felt gir fart. Magnetiske felt svinger.**

### Hastighetsfilteret

Sett et elektrisk og et magnetisk felt på tvers av hverandre, så kreftene peker hver sin vei. Den elektriske kraften er $qE$ uansett fart. Magnetkraften er $qvB$ og øker med farten. Bare én fart går rett fram:

$$qE = qvB \quad\Rightarrow\quad v = \frac{E}{B}$$

Verken ladning eller masse er med. Et slikt **hastighetsfilter** slipper gjennom alt som har riktig fart, og sender resten i veggen.

### Massespektrometeret`,
    { f: masseF(), t: "Først riktig fart, så en halvsirkel. Der ionet treffer, står massen skrevet." },
    { eks: r`Neonioner med ladningen $e$ går gjennom et filter med $E = 45$ kV/m og $B = 0,30$ T og videre inn i et felt på 0,30 T. Hvor langt fra hverandre treffer neon-20 og neon-22?`, navn: "Å veie et atom", los: [
      r`**Farten:** $v = \frac{E}{B} = \frac{45\,000}{0,30}\text{ m/s} = 1,5 \cdot 10^5\text{ m/s}$.`,
      r`**Radien for Ne-20:** $r = \frac{mv}{eB} = \frac{20 \cdot 1,66 \cdot 10^{-27} \cdot 1,5 \cdot 10^5}{1,60 \cdot 10^{-19} \cdot 0,30}\text{ m} = 0,104\text{ m}$.`,
      r`**Ne-22:** Radien er proporsjonal med massen: $0,104\text{ m} \cdot \frac{22}{20} = 0,114\text{ m}$.`,
      r`**Avstanden:** De treffer etter en halv runde, $2r$ fra åpningen: $2(0,114 - 0,104)\text{ m} = 2,1\text{ cm}$.`,
      r`**Rimelig?** To centimeter er lett å måle. To atomer med *samme* kjemi, som ingen reaksjon kan skille, havner på hvert sitt sted. Med et lignende apparat ble isotopene av neon oppdaget i 1912 og 1913.`] },
    r`Massespektrometre brukes til dopingprøver, til å finne alderen på gamle ting med karbon-14, til å måle hva slags berggrunn det er på Mars, og til å kontrollere mat.`,
    r`### Syklotronen

Vil du ha virkelig høy energi, trenger du høy spenning, og den blir fort farlig og upraktisk. Rundt 1930 fant Ernest Lawrence en vei rundt problemet: Bruk den *samme* spenningen mange ganger. La et magnetfelt svinge partiklene tilbake til start.`,
    { f: syklF(), t: "Radien øker for hver halve runde, men tida for en runde er den samme." },
    r`Her får vi bruk for at omløpstida $T = \frac{2\pi m}{qB}$ ikke avhenger av farten. Spenningen over gapet kan skifte retning i en helt fast takt, og hver partikkel møter en dytt i riktig retning hver gang den kommer, enten den er i begynnelsen eller slutten av reisen.`,
    { eks: r`En syklotron på et sykehus har feltet 1,5 T og radien 45 cm og akselererer protoner. Finn a) frekvensen til spenningen og b) energien protonene har når de slipper ut.`, navn: "Protoner til sykehuset", los: [
      r`**a)** $f = \frac{1}{T} = \frac{qB}{2\pi m} = \frac{1,60 \cdot 10^{-19} \cdot 1,5}{2\pi \cdot 1,67 \cdot 10^{-27}}\text{ Hz} = 2,3 \cdot 10^7\text{ Hz} = 23\text{ MHz}$.`,
      r`**b) Farten** ytterst, fra $r = \frac{mv}{qB}$: $v = \frac{qBr}{m} = \frac{1,60 \cdot 10^{-19} \cdot 1,5 \cdot 0,45}{1,67 \cdot 10^{-27}}\text{ m/s} = 6,5 \cdot 10^7\text{ m/s}$.`,
      r`**Energien:** $\frac{1}{2}mv^2 = 3,5 \cdot 10^{-12}\text{ J} = 22\text{ MeV}$.`,
      r`**Rimelig?** Farten er 22 % av lysfarten. Går vi mye høyere, må vi bruke relativitetsteori: Omløpstida øker, og partiklene kommer i utakt med spenningen. Det setter en grense for vanlige syklotroner.`] },
    r`Slike protoner brukes til å lage kortlivede radioaktive stoffer til PET-undersøkelser. Stoffet varer bare noen timer, så maskinen må stå i nærheten av pasienten.

### Hall-sensoren

Send strøm gjennom en flat leder i et magnetfelt. Ladningene dyttes mot den ene kanten og samler seg der. Det bygger opp et elektrisk felt på tvers, helt til det holder igjen like hardt som magnetfeltet dytter. Da er vi tilbake ved hastighetsfilteret, $E = vB$, og spenningen på tvers av en leder med bredden $b$ er

$$U = Eb = vBb$$`,
    { f: hallF(), t: "Elektronene samler seg på den ene kanten. Spenningen på tvers er et mål for magnetfeltet." },
    r`Spenningen er proporsjonal med $B$, så når sensoren først er kalibrert i et kjent felt, kan den måle et ukjent. Den er liten, billig og har ingen bevegelige deler, og den kan derfor støpes inn i nesten hva som helst. Kompasset i mobilen virker slik eller på lignende måter, og det gjør også sensorene som teller omdreininger på hjulene i en bil. Fortegnet på spenningen avslører dessuten om det er positive eller negative ladninger som bærer strømmen.

### Slik løser du en sammensatt oppgave

Ingen av disse apparatene krevde nye formler. De krevde at oppgaven ble delt opp:`,
    { regel: r`1. Tegn. Merk av hvor det er elektrisk felt, og hvor det er magnetfelt.
2. Del banen i områder. I hvert område virker bare én ting.
3. **Elektrisk felt langs farten:** energi, $qU = \frac{1}{2}mv^2$.
4. **Elektrisk felt på tvers:** kast.
5. **Magnetfelt på tvers:** sirkel, $r = \frac{mv}{qB}$.
6. Løs med bokstaver først. Farten ut av ett område er farten inn i det neste.`, navn: "Partikler gjennom flere felt" }
  ], oppg: [
    { grad: 2, sp: r`Et hastighetsfilter skal slippe gjennom ioner med farten $3,0 \cdot 10^5$ m/s. Magnetfeltet er 0,20 T. Hvor stort må det elektriske feltet være? Hva skjer med de ionene som går fortere?`, svar: r`$E = vB = 6,0 \cdot 10^4$ V/m. For de raskere ionene er magnetkraften størst, og de bøyes av i retningen til magnetkraften.` },
    { grad: 3, sp: r`Ioner med ladningen $e$ akselereres over spenningen $U$ og går inn i et magnetfelt $B$. Vis at $m = \frac{eB^2r^2}{2U}$. Karbonioner gir $r = 10,9$ cm når $U = 3,0$ kV og $B = 0,25$ T. Hvilken isotop er det?`, svar: r`$eU = \frac{1}{2}mv^2$ og $v = \frac{eBr}{m}$. Sett inn: $eU = \frac{e^2B^2r^2}{2m}$, som gir uttrykket.
$m =$ $\frac{1,60 \cdot 10^{-19} \cdot 0,25^2 \cdot 0,109^2}{2 \cdot 3000}$ $= 1,98 \cdot 10^{-26}$ kg = 11,9 u. Karbon-12.` },
    { grad: 4, sp: r`En strøm av elektroner akselereres over 250 V og går i en sirkel med diameter 8,9 cm i et magnetfelt på 1,2 mT. Bruk målingene til å finne forholdet $\frac{e}{m}$. Målingen av diameteren har en usikkerhet på 2 mm. Hvor stor blir usikkerheten i svaret fra denne alene?`, svar: r`$\frac{e}{m} = \frac{2U}{B^2r^2} = \frac{2 \cdot 250}{(1,2 \cdot 10^{-3} \cdot 0,0445)^2} = 1,75 \cdot 10^{11}$ C/kg. Tabellverdien er $1,76 \cdot 10^{11}$.
Relativ usikkerhet i $r$: $\frac{2}{89} = 2,2\,\%$. Den er kvadrert, så bidraget er 4,5 %, altså $0,08 \cdot 10^{11}$ C/kg.` },
    { grad: 5, sp: r`En Hall-sensor av et halvledermateriale er 2,0 mm bred og 0,10 mm tykk og har $1,0 \cdot 10^{22}$ frie elektroner per kubikkmeter. Strømmen er 10 mA. a) Finn farten til elektronene. b) Finn spenningen på tvers når $B = 0,50$ T. c) Hvorfor bruker man ikke kobber, som har $8,5 \cdot 10^{28}$ frie elektroner per kubikkmeter?`, svar: r`a) $I = nevA$, der $neA = 1,0 \cdot 10^{22} \cdot 1,60 \cdot 10^{-19}$ $\cdot\, 2,0 \cdot 10^{-7}\text{ C/m}$ $= 3,2 \cdot 10^{-4}\text{ C/m}$. $v = \frac{0,010}{3,2 \cdot 10^{-4}} = 31$ m/s.
b) $U = vBb = 31 \cdot 0,50 \cdot 0,0020 = 31$ mV.
c) Med $10^7$ ganger så mange elektroner trenger hvert av dem bare å gå $10^{-7}$ ganger så fort for å gi samme strøm. Spenningen blir noen nanovolt, og den drukner i støy.` }
  ] },
  { navn: "Test deg selv", km: "KM5138 KM5124", inn: [
    r`Tre felt, tre krefter. De fleste feil på dette kapitlet kommer av at en egenskap ved det ene feltet blir lånt av et annet: at magnetfeltet «trekker» på ladninger slik det elektriske gjør, eller at en ladning i ro merker det. Bruk tabellen til å finne ut hva du blander, og dekk til en kolonne av gangen.`,
    { tab: [["", "$g$", "$E$", "$B$"], ["virker på", "masse", "ladning", "ladning i fart"], ["kraft", "$mg$", "$qE$", "$qvB\\sin\\alpha$"], ["retning", "langs", "langs", "på tvers"], ["bane, homogent", "parabel", "parabel", "sirkel, skrue"], ["gjør arbeid", "ja", "ja", "nei"]], t: "«Langs» og «på tvers» er i forhold til feltet." },
    r`### Retninger på tid

Retningsoppgaver er lette poeng hvis du gjør det samme hver gang, og tilfeldige hvis du ikke gjør det:

1. Er det en *ladning* eller en *strøm*? Er ladningen negativ?
2. Høyre hånd flat. Fingrene langs farten eller strømmen.
3. Drei hånda om fingrene til feltet går *ut* av håndflaten.
4. Les av tommelen. Snu svaret hvis det er et elektron.

Kontroller med sirkelen: Kraften skal peke dit banen krummer. Gjør den ikke det, har du som regel glemt at elektronet er negativt.`,
    { eks: r`Et elektron akselereres fra ro over 1,0 kV og går så inn mellom to plater 2,0 cm fra hverandre med spenningen 300 V. Et magnetfelt på tvers gjør at elektronet går rett fram. a) Hvor sterkt er magnetfeltet? b) Platene kobles fra, men magnetfeltet står på. Hvordan blir banen?`, navn: "Tre områder i ett", los: [
      r`**Område 1 (fart):** $v = \sqrt{\frac{2eU}{m}} = \sqrt{\frac{2 \cdot 1,60 \cdot 10^{-19} \cdot 1000}{9,11 \cdot 10^{-31}}}\text{ m/s} = 1,87 \cdot 10^7\text{ m/s}$.`,
      r`**Område 2 (filter):** $E = \frac{300}{0,020}\text{ V/m} = 1,5 \cdot 10^4\text{ V/m}$, så $B = \frac{E}{v} = 0,80\text{ mT}$.`,
      r`**Uten platene:** $r = \frac{mv}{eB} = \frac{9,11 \cdot 10^{-31} \cdot 1,87 \cdot 10^7}{1,60 \cdot 10^{-19} \cdot 8,0 \cdot 10^{-4}}\text{ m} = 0,13\text{ m}$. Elektronet går i en sirkelbue mot den siden magnetkraften peker.`,
      r`**Rimelig?** Med dette oppsettet fant J.J. Thomson forholdet mellom ladning og masse for elektronet i 1897. Han visste ikke spenningen det var akselerert over, men målte farten med filteret.`] },
    { f: sirkelB(), t: "Kontroller at kraften i figuren stemmer med høyrehåndsregelen i alle tre punktene." },
    r`### To svar på samme spørsmål

*«Forklar hvorfor nordlyset opptrer i et belte rundt de magnetiske polene.»*`,
    { les: "Middels svar", tekst: r`Partiklene fra sola er elektriske, og polene er magnetiske, så partiklene blir tiltrukket av polene. Når de treffer atmosfæren, lyser den.` },
    { les: "Godt svar", tekst: r`En ladd partikkel i et magnetfelt får en kraft som er vinkelrett på både farten og feltet. Den delen av farten som er på tvers av feltet, blir derfor til en sirkel med radius $\frac{mv}{qB}$, og for elektroner i nordlyset er det bare noen meter. Delen langs feltet er ikke påvirket. Elektronene går derfor i skruelinjer og følger feltlinjene. Jordas feltlinjer går i bue høyt over ekvator og treffer atmosfæren bare i et område rundt hver magnetiske pol. Elektronene som lager nordlys, følger linjer som kommer ned i to ovaler. Magnetfeltet *leder* dem altså. Det tiltrekker dem ikke.` },
    r`Det middels svaret bruker ordet «tiltrukket» uten å si hvilken kraft det er. Ladninger blir ikke tiltrukket av magnetiske poler. Kraften står på tvers av farten, og den kan umulig dra en partikkel *mot* noe. Svaret nevner heller ikke at partiklene må i fart for å merke feltet i det hele tatt.

Det gode svaret deler farten i to komponenter og sier hva som skjer med hver av dem. Så bruker det et tall, noen meter, til å vise at partiklene er bundet til linja. Først da er det mulig å forklare *hvor* de kommer ned. Legg merke til at det ikke nevner ringer eller ovaler før forklaringen er ferdig. Mange starter i feil ende og gjentar bare spørsmålet med andre ord. Tegn gjerne: En sirkel, en pil langs den og en pil inn mot midten viser at kraften er på tvers.`,
    logg(5, r`Et magnetfelt gir ladninger retning, men aldri energi. Elektronene i nordlyset er bundet til feltlinjene og kommer ned i en ring som går over Andøya.`, r`En stang med 2,4 ampere kan holdes oppe av en magnet. Kreftene som holder noe oppe, ser ut til å være elektromagnetiske hver gang.`, r`Nordlyset er strøm i lufta, og strøm lager magnetfelt. Når det danser, *endrer* feltet seg på bakken. Betyr det noe for oss som står der?`)
  ], oppg: [
    { grad: 2, sp: r`Uten kalkulator: Et proton går i sirkel med radius $r$ og omløpstid $T$ i et magnetfelt. Hva blir radien og omløpstida hvis a) farten dobles, b) feltet dobles, c) protonet byttes med en alfapartikkel (fire ganger massen, dobbel ladning) med samme fart?`, svar: r`a) $2r$ og $T$. b) $\frac{r}{2}$ og $\frac{T}{2}$. c) $\frac{m}{q}$ blir dobbelt så stor: $2r$ og $2T$.` },
    { grad: 3, sp: r`En partikkel går rett fram med konstant fart gjennom et rom. Kan du slutte at det ikke er noe magnetfelt der? Nevn alle mulighetene.`, svar: r`Nei. Partikkelen kan være nøytral. Den kan gå parallelt med feltet. Eller det kan være et elektrisk felt i tillegg som opphever magnetkraften, som i et hastighetsfilter. (Er farten null i utgangspunktet, virker heller ingen magnetkraft.)` },
    { grad: 4, sp: r`I en kosmisk stråle er det spor etter to partikler som starter i samme punkt og går hver sin vei i motsatte spiraler i et magnetfelt. Begge spiralene blir trangere og trangere. Hva kan du si om ladningene? Hvorfor blir radien mindre? Hva kan ha skjedd i startpunktet?`, svar: r`De har motsatt ladning, for de bøyes hver sin vei. Radien $\frac{mv}{qB}$ minker fordi partiklene taper fart (de støter mot atomer og mister energi). To motsatt ladde partikler med samme utgangspunkt kan være et elektron og et positron, laget av et foton med høy energi. Det nøytrale fotonet lager ikke spor selv.` },
    { grad: 5, sp: r`Protoner i LHC gikk i en ring med omkrets 27 km og energien 6,8 TeV hver. Da er $p = \frac{E}{c}$, og fortsatt er $r = \frac{p}{qB}$. a) Hvor sterkt må magnetfeltet være hvis hele ringen var fylt med magneter? b) Magnetene er på 8,1 T. Hvor stor del av ringen svinger protonene? c) Hvorfor bygger man større ringer i stedet for sterkere magneter?`, svar: r`a) $p = \frac{6,8 \cdot 10^{12} \cdot 1,60 \cdot 10^{-19}}{3,00 \cdot 10^8} = 3,63 \cdot 10^{-15}$ kg·m/s, og $r = \frac{27\,000}{2\pi} = 4,30$ km. $B = \frac{p}{qr} = 5,3$ T.
b) $\frac{5,3}{8,1} = 65\,\%$. Resten er rette strekninger med akselerasjon, fokusering og detektorer.
c) Energien er proporsjonal med $Br$. Superledende magneter er allerede nær grensen for hva materialene tåler. En større ring er dyr, men mulig.` }
  ] }
  ],
  sam: ["Strøm lager magnetfelt: $B = \\frac{\\mu_0 I}{2\\pi r}$ rundt en ledning og $B = \\frac{\\mu_0 NI}{L}$ i en lang spole.", "$F = qvB\\sin\\alpha$, vinkelrett på både fart og felt. Flat høyre hånd for positive ladninger, motsatt for elektroner.", "Magnetkraften gjør aldri arbeid. På tvers av feltet gir den en sirkel med $r = \\frac{mv}{qB}$ og $T = \\frac{2\\pi m}{qB}$.", "Med en fartskomponent langs feltet blir banen en skrue. Derfor følger elektronene i nordlyset feltlinjene ned mot ovalene.", "$F = IlB\\sin\\alpha$ på en ledning. Strøm samme vei tiltrekker, hver sin vei frastøter.", "Hastighetsfilter: $v = \\frac{E}{B}$. Elektriske felt gir fart, magnetiske felt svinger."],
  samf: samfig5() }
]];

}
