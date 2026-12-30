/* Kunst og håndverk 9, kapittel 3: rom og sted */
{
const { S, ROD, BLA, GRONN, GUL, GRA, PAPIR, STAL, TRE, MORK, TNAVN, P, C, E, R, G, TX, strek, pil, mm, fig, inn, seri, klipp, ting, tingfig, rekke, verksted, etter, verk, steg, skisse, logg } = BOKER["kunst-9"].v;

/* ---------- Figurer ---------- */
const KROPP = (h, f = "#7b8a93") => { const k = h / 100; return C(0, -92 * k, 7.5 * k, f, 0) + P(`M${-11 * k} ${-80 * k}q${11 * k} ${-6 * k} ${22 * k} 0l${3 * k} ${34 * k}h${-6 * k}l${-1 * k} ${46 * k}h${-7 * k}l${-1 * k} ${-38 * k}l${-1 * k} ${38 * k}h${-7 * k}l${-1 * k} ${-46 * k}h${-6 * k}Z`, f, 0); };
// Høydene: de ni tingene mot øyne og hender
const hoyder = () => { const k = 1.7, B = 330, y = c => B - c * k; return fig(640, 370, strek(`M0 ${B}H640`, S, 3) + R(0, y(93), 640, 5 * k, "#e7c873", 0, 0, S, 'opacity=".75"') + [[176, 60, "voksen", 165], [150, 170, "13 år", 139], [112, 270, "6 år", 101]].map(([h, x, t, o]) => G(x, B, 1, KROPP(h * k, "#8b989f")) + strek(`M${x + 10} ${y(o)}h34`, BLA, 2.4) + TX(x + 48, y(o) + 6, o, { s: 17, a: "start", f: BLA, v: 700 }) + TX(x, B + 26, t, { s: 18 })).join("")
  + G(372, B, 1, C(0, -34 * 1.7 * .62, 33, "none", 3.4) + C(28, -9, 9, "none", 3) + strek("M-16 -62h34v26M-16 -62v-46M18 -36l14 26", S, 3.4) + C(-4, -120 * k, 12, "#8b989f", 0) + P(`M-14 ${-106 * k}q12 -8 22 2l2 60h26l4 50h-12l-6 -38h-34Z`, "#8b989f", 0)) + strek(`M386 ${y(120)}h30`, BLA, 2.4) + TX(420, y(120) + 6, "120", { s: 17, a: "start", f: BLA, v: 700 }) + TX(372, B + 26, "sittende", { s: 18 })
  + R(520, 20, 18, B - 20, "#7b858b", 0, 2) + G(529, y(90.5), .42, ting(3)) + TX(572, y(90) + 6, "88–93 cm", { s: 18, a: "start", f: "#7a5a10", v: 700 }).replace("572", "560") + TX(529, B + 26, "tingene", { s: 18 }), "Fire mennesker ved siden av en stolpe. Øyehøydene er 165 centimeter for en voksen, 139 for en på 13 år, 101 for en på 6 år og 120 for en som sitter. Tingene henger i et bånd mellom 88 og 93 centimeter, under øynene til alle.", 640); };
// Rom i ettpunkt, i fire steg. Rammen er 20 x 15, bakveggen 8 x 6, punktet 4 over gulvet
const romsteg = () => { const X = 6, Y = 3, r = (n) => { let s = R(0, 0, 200, 150, "#fff", 0, 2.4); s += strek("M0 50H200", ROD, 1.8, 'stroke-dasharray="6 4"') + C(100, 50, 4, ROD, 0); if (n > 0) s += R(60, 30, 80, 60, "#f0ece0", 0, 2.2); if (n > 1) s += strek("M0 0L60 30M200 0L140 30M0 150L60 90M200 150L140 90", S, 2.2); if (n > 2) s += seri(5, i => strek(`M${rd(100 + (i * 40 - 80 - 0) * 1)} 150L${rd(100 + (i * 40 - 80) * .4)} 90`, "#a9a493", 1.4)) + strek("M0 150L140 90M200 150L60 90", BLA, 1.6, 'stroke-dasharray="5 4"') + strek("M42.9 107.1H157.1", BLA, 2); if (n > 3) s += P("M20 130V30L38 34.5V112Z", "#d7c39a", 2) + R(84, 42, 32, 20, "#cfe0e8", 0, 2); return s; }; return fig(640, 372, [["1 Ramme, horisont, punkt", 0], ["2 Bakveggen", 1], ["3 Fire linjer utover", 2], ["4 Gulv og midten", 3], ["5 Dør og vindu", 4]].map(([t, n], i) => G(4 + (i % 3) * 216, 4 + Math.floor(i / 3) * 188, 1, r(n) + TX(100, 172, t, { s: 17 }))).join("") + G(436, 192, 1, TX(0, 26, "Målene på arket:", { s: 17, a: "start", v: 700 }) + ["ramme 20 × 15 cm", "bakvegg 8 × 6 cm", "6 cm fra hver side", "3 cm fra toppen", "horisont: 5 cm ned"].map((t, i) => TX(0, 52 + i * 23, t, { s: 17, a: "start", v: 500 })).join("")), "Et rom tegnet i fem steg: ramme med horisont og punkt, bakvegg, linjer fra punktet ut gjennom hjørnene, gulvbord og midtlinje funnet med diagonaler, og til slutt dør og vindu."); };
// Delene til modellen i 1:20
const deler = () => fig(640, 330, G(16, 20, 1, R(0, 0, 197, 161, "#e6d9bd", 0, 2.2) + TX(98, 86, "gulv 16,4 × 13,4", { s: 17 }))
  + G(236, 20, 1, R(0, 0, 197, 144, "#efe6d2", 0, 2.2) + R(68, 26, 60, 60, "#fff", 0, 1.8) + TX(98, 166, "2 langvegger 16,4 × 12", { s: 17 }))
  + G(456, 20, 1, R(0, 0, 156, 144, "#efe6d2", 0, 2.2) + R(18, 24, 54, 120, "#fff", 0, 1.8) + strek("M19 144H71", "#fff", 3) + TX(114, 80, "dør", { s: 17 }) + TX(114, 102, "4,5 × 10", { s: 17 }))
  + TX(534, 186, "2 kortvegger 13 × 12", { s: 17 })
  + G(36, 226, 1, R(0, 0, 164, 5, "#c9b27e", 0, 1.4) + R(0, 58, 164, 5, "#c9b27e", 0, 1.4) + R(0, 5, 5, 53, "#a5834a", 0, 1.4) + R(159, 5, 5, 53, "#a5834a", 0, 1.4) + TX(180, 36, "ovenfra: langveggene går utenpå", { s: 17, a: "start" })) + G(580, 314, 1, KROPP(102, "#7b8a93")) + TX(540, 268, "8,5", { s: 17, f: BLA, v: 700 }), "Delene til modellen i målestokk 1 til 20: gulvplate, to langvegger der den ene har vindu, to kortvegger der den ene har dør, og et menneske på 8,5 centimeter. Under vises at langveggene går utenpå kortveggene.");
// Kartet: 1 m = 2,3 punkter, avstandene er 42 24 54 30 72 18 48 36 m
const RUTE = (() => { const d = [42, 24, 54, 30, 72, 18, 48, 36], v = [52, 78, 0, 62, 0, 0, -80, 0], k = 2.3; let x = 30, y = 40; const q = [[x, y]]; d.forEach((m, i) => { x += Math.cos(v[i] * Math.PI / 180) * m * k; y += Math.sin(v[i] * Math.PI / 180) * m * k; q.push([x, y]); }); return q; })();
const kart = (o = {}) => { const d = [42, 24, 54, 30, 72, 18, 48, 36], q = RUTE, yk = q[4][1]; return fig(640, 330, klipp(`<rect width="640" height="330" rx="8"/>`, R(0, 0, 640, 330, "#f3efe4", 0, 0) + P(`M0 ${yk + 14}H640V330H0Z`, "#c7dce4", 0) + strek(`M0 ${yk + 14}H640`, S, 2.4) + [[86, 20, 120, 60], [230, 24, 130, 70], [130, 70, 0, 0], [380, 24, 90, 70], [190, 112, 60, 40], [296, 132, 150, 60], [10, 150, 60, 60]].filter(h => h[2]).map(([x, y, b, h]) => R(x, y, b, h, "#dcd4c2", 2, 1.4, GRA)).join("") + R(q[8][0] - 34, q[8][1] - 74, 92, 58, "#cfc2a4", 2, 2) + TX(q[8][0] + 12, q[8][1] - 38, "Valen", { s: 17 }) + strek("M" + q.map(p => p.map(rd).join(" ")).join("L"), ROD, 3, 'stroke-dasharray="7 5"')
  + (o.steg ? d.map((m, i) => { const [a, b] = [q[i], q[i + 1]], mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2, til = [[24, -8], [28, 2], [0, -14], [28, -4], [0, -14], [0, 30], [30, 6], [4, 28]][i]; return TX(mx + til[0], my + til[1] + 5, o.steg === "m" ? `${m} m` : m / 6, { s: 16, f: ROD, v: 700, k: 'stroke="#f3efe4" stroke-width="4" paint-order="stroke"' }); }).join("") : "") + q.map((p, i) => C(p[0], p[1], 12, "#fff", 2.2) + TX(p[0], p[1] + 6, i + 1, { s: 16, v: 700 })).join("") + TX(330, yk + 66, "havna", { s: 18, f: "#3d6577" }) + G(24, 296, 1, strek("M0 0H115M0 -6V6M115 -6V6", S, 2.4) + TX(130, 6, "50 m", { s: 17, a: "start" })) + G(612, 262, 1, pil(0, 22, 0, -18) + TX(0, 44, "N", { s: 17 }))), o.alt || "Kart over sentrum med havna i sør. Ni nummererte punkter ligger etter hverandre på en linje fra Garverveien i vest, ned til kaia, langs vannet og opp til Valen i øst."); };
// Åser med og uten luftperspektiv
const luft = () => { const as = [["M0 74L46 44L92 70L150 34L214 66L300 40V170H0Z", "#dbe4e8"], ["M0 96L60 72L124 100L196 66L250 92L300 76V170H0Z", "#aabbc2"], ["M0 122Q70 92 140 120T300 112V170H0Z", "#6d858d"], ["M0 148Q90 128 170 146T300 138V170H0Z", "#2f454c"]], b = (x, f, id) => G(x, 8, 1, klipp('<rect width="300" height="170" rx="4"/>', R(0, 0, 300, 170, "#f4f6f5", 0, 0) + as.map(([d, c]) => P(d, f || c, f ? 1.8 : 0)).join("")) + R(0, 0, 300, 170, "none", 4, 1.6, GRA)); return fig(640, 214, b(8, "#8fa0a6") + b(332) + TX(158, 204, "samme tone", { s: 19 }) + TX(482, 204, "luftperspektiv", { s: 19 }), "To like tegninger av fire åsrygger bak hverandre. Til venstre har alle samme grå tone og ser flate ut. Til høyre er den nærmeste mørk og de andre lysere og lysere bakover."); };
// Situasjonsplan med kotelinjer
const situasjon = () => fig(300, 250, klipp('<rect x="4" y="4" width="292" height="242" rx="4"/>', R(4, 4, 292, 242, "#eef1e4", 0, 0) + seri(5, i => strek(`M0 ${26 + i * 24 + i * i * 2.4}Q80 ${2 + i * 26 + i * i * 2.4} 160 ${30 + i * 25 + i * i * 2.4}T300 ${22 + i * 26 + i * i * 2.4}`, "#9a8f6c", 1.8)) + P("M0 202L300 192V230L0 240Z", "#cfcbc0", 1.6) + R(116, 118, 76, 48, "#b98a5a", 1, 2.6) + strek("M154 166V196", GRA, 6) + R(22, 134, 44, 40, "#ddd6c6", 1, 1.6) + R(236, 122, 42, 48, "#ddd6c6", 1, 1.6)) + R(4, 4, 292, 242, "none", 4, 1.6, GRA) + TX(154, 224, "vei", { s: 17 }) + TX(154, 148, "huset", { s: 17, f: "#fff", v: 700 }) + G(270, 54, 1, pil(0, 20, 0, -18) + TX(-16, 6, "N", { s: 17 })), "Situasjonsplan: et hus mellom to nabohus med vei foran og fem bølgete kotelinjer bak.", 300);
// Tre riss av Pinnsvinet// Tre riss av Pinnsvinet
const riss = () => { const kl = "#c99a63", sp = "#8c9298"; return fig(620, 330, G(30, 30, 1.3, R(0, 0, 88, 62, kl, 3) + seri(4, r => seri(6, k => C(9 + k * 14, 10 + r * 14, 4, sp, 1.2))) + mm(0, -4, 88, -4, "88", { s: 14 }) + mm(-6, 62, -6, 0, "62", { s: 14 })) + TX(88, 136, "forfra", { s: 18 }) + G(240, 30, 1.3, R(0, 0, 28, 62, kl, 3) + seri(4, r => R(28, 8.5 + r * 14, 10, 3, sp, 0, 1) + R(38, 6 + r * 14, 3, 8, sp, 1, 1)) + mm(0, -4, 28, -4, "28", { s: 14 }) + mm(28, 68, 41, 68, "", { s: 14 }) + TX(35, 86, "13", { s: 14, f: BLA, v: 700 })) + TX(258, 164, "fra siden", { s: 18 }) + G(30, 176, 1.3, R(0, 0, 88, 28, kl, 3) + seri(6, k => R(7.5 + k * 14, 28, 3, 10, sp, 0, 1) + R(5 + k * 14, 38, 8, 3, sp, 1, 1))) + TX(88, 256, "ovenfra", { s: 18 }) + strek("M30 116V172M144.4 116V172M150 30H236M150 110.6H236", BLA, 1.4, 'stroke-dasharray="4 4"') + G(380, 50, 1, P("M0 60L110 30L190 62V150L82 186L0 150Z", kl) + strek("M0 60L82 92L190 62M82 92V186", S, 2.2) + seri(3, r => seri(5, k => C(100 + k * 19, 108 - k * 5 + r * 24, 5, sp, 1.2))) + TX(92, 218, "skråbilde", { s: 18 })), "Ting nummer 4 tegnet forfra, fra siden og ovenfra, med mål i millimeter. Klossen er 88 bred, 62 høy og 28 tykk, og spikrene stikker 13 ut. Ved siden av er et skråbilde."); };
// Rampa: 60 cm opp på 1:15
const rampe = () => fig(620, 190, P("M30 130L560 95V130Z", "#d9d2c2") + strek("M0 130H620", S, 2.6) + strek("M560 95H620", S, 2.6) + mm(30, 146, 560, 146, "9 m bort", { under: 1 }) + mm(584, 130, 584, 95, "", {}) + TX(592, 88, "60 cm opp", { s: 18, a: "end", f: BLA, v: 700 }) + G(250, 116, .92, C(0, -18, 17, "none", 3) + strek("M-8 -34h18v14M-8 -34v-24", S, 3) + C(-2, -70, 7, "#8b989f", 0) + P("M-8 -60h10l2 26h14l2 22h-7l-4 -15h-17Z", "#8b989f", 0), -3.8) + TX(296, 40, "1 : 15 er 1 m opp for hver 15 m bort", { s: 18 }), "En rampe som går 60 centimeter opp over 9 meter. En person i rullestol er på vei opp.");
const folkhorisont = () => fig(620, 210, R(0, 0, 620, 180, "#f1ede2", 6, 1.6, GRA) + strek("M0 70H620", ROD, 2, 'stroke-dasharray="8 5"') + [[60, 172], [150, 150], [232, 122], [300, 104], [350, 94]].map(([x, y]) => { const h = (y - 70) / .94; return G(x, y, 1, KROPP(h, "#6f7f88")); }).join("") + G(470, 160, 1, KROPP(62, "#b8874a")) + G(540, 166, 1, KROPP(102, "#6f7f88")) + TX(320, 202, "øynene til alle voksne ligger på samme linje, og barnet er lavere", { s: 17 }), "Seks voksne i ulik avstand på en flat plass. Øynene til alle ligger på horisonten, mens føttene står høyere i bildet jo lenger unna de er. Et barn rekker ikke opp til linja.");
Object.assign(BOKER["kunst-9"].v, { KROPP, kart, RUTE });

BOKER["kunst-9"].mer.push(() => [
{ navn: "Rom og sted", laer: ["å tegne rom og gater i perspektiv med ett og to punkter", "å regne om til målestokk og bygge en modell som er til å stole på", "å tegne riss og snitt så andre kan lage det du har tenkt", "å se hvem et sted er laget for, og foreslå noe bedre"],
  inn: [
    `Bak i Åpent verksted ligger det gamle lønningskontoret. Det er 3,2 meter langt, 2,6 meter bredt og 2,4 meter høyt, med ett vindu, én dør og et skrivebord ingen har orket å bære ut. Margot Dahl lar 9C få det. Der skal registeret stilles ut i juni, enten tingene henger på stolpene da eller ikke.

    Før klassen kan bruke rommet, må de tegne det og bygge det. I liten utgave først.

    Og mens de likevel har målebåndet framme, begynner de å måle alt annet også.`
  ],
  del: [
    { navn: "Rom og gate i perspektiv", ferd: ["kh9-romtegning"], antall: [1, 1, 1, 1, 2], inn: [
      `Jostein skal tegne hver ting i registeret slik man ser den fra fortauet. Han får det ikke til. «Jeg må bøye meg hver gang», sier han. «Hvem henger opp noe man må bøye seg for å se på?»

      Åsne måler. Midten av alle ni ligger mellom 88 og 93 centimeter over bakken.`,
      { f: hoyder(), t: "Tall i cm over bakken. Feltet viser hvor tingene henger.", stor: true },
      `«De er laget for barn», foreslår Selina. Men en seksåring har øynene rundt 100 centimeter over bakken, og de minste ville sett rett inn i spikerne på Pinnsvinet. «For folk i rullestol?» spør Jostein. Øynene til en som sitter, er omtrent 120 centimeter oppe. Ingen av hypotesene passer. De skriver begge i registeret likevel, med strek over. En hypotese som er prøvd og forkastet, er verdt mer enn en som ingen har prøvd.`,
      `### Horisonten er deg
      **Horisonten** er alltid i høyde med øynene *dine*. Setter du deg, følger den med ned. Står du på en stige, følger den med opp. Alt som er lavere enn øynene dine, ser du ovenfra. Alt som er høyere, ser du nedenfra.

      Derfor er **horisontlinja** det første du tegner. Den bestemmer hvem som ser. Stedet øynene er, kalles **synspunktet**. Er det høyt over alt annet, heter det **fugleperspektiv**, og alt blir et kart. Er det helt nede ved bakken, heter det **froskeperspektiv**, og en postkasse blir et tårn.`,
      { rad: [{ f: F.perspektiv("rom", { y: 80, linjer: true }), t: "Høye øyne: mye gulv, lite tak" }, { f: F.perspektiv("rom", { y: 165, linjer: true }), t: "Lave øyne: mye tak. Slik ser en på fem år det samme rommet." }] },
      `### Ett punkt
      Ser du rett mot en vegg eller nedover en gate, trenger du **ett forsvinningspunkt**. Det kalles også **sentralperspektiv**. Da finnes det bare tre slags linjer:

      - Det som står **loddrett**, tegner du loddrett.
      - Det som går **på tvers**, tegner du vannrett.
      - Det som går **innover**, peker mot punktet. Det er **dybdelinjene**.

      Nesten alle feil i romtegninger er en linje av den tredje sorten som peker et annet sted.`,
      { f: F.perspektiv("gate", { linjer: true }), t: "Finn en takrenne, en vinduskarm og en fortauskant. Alle tre skal til samme punkt." },
      `Regelen for størrelse er enkel: **Dobbelt så langt unna ser halvparten så stort ut.** En stolpe på 20 meters avstand er halvparten så høy på papiret som en på 10.`,
      `### To punkter
      Står du mot hjørnet av et hus, går veggene hver sin vei. Da trenger du **to forsvinningspunkter** på den samme horisonten, og det heter **vinkelperspektiv**. Bare de loddrette linjene er uendret. Ligger punktene tett, ser huset ut som baugen på et skip. Flytt dem fra hverandre, gjerne utenfor arket: Fest et ark til på hver side med teip mens du tegner.`,
      { rad: [{ f: F.topunkt({ avstand: 380, linjer: true }), t: "Punktene tett: dramatisk" }, { f: F.topunkt({ avstand: 760, linjer: true }), t: "Punktene langt fra hverandre: rolig" }] },
      { f: F.kunstverk("paris_regn", { tittel: true, maks: 560 }), t: "Bildet er over to meter høyt. Legg linjalen langs takgesimsen til venstre og langs brosteinen: Hvor møtes de? Legg også merke til øynene til menneskene.", stor: true },
      `Gustave Caillebotte malte dette i 1877, da rette, brede gater var nye i Paris. Mannen i forgrunnen er nesten i full størrelse. De bak er en femtedel. Likevel ligger øynene deres på omtrent samme høyde i bildet, fordi alle står på den samme flate gata, og maleren var like høy som dem.`,
      `### Dybde uten linjal
      Ute i landskapet finnes det sjelden rette kanter å følge. Der bruker du andre tegn på avstand:

      - **Overlapping:** Det som dekker noe annet, er nærmest.
      - **Luftperspektiv:** Lufta mellom deg og fjellet er full av fuktighet og støv. Jo lenger unna, desto lysere, blåere og mindre skarpt.
      - **Forkortning:** Noe som peker rett mot deg, ser kortere ut enn det er. Strekk ut armen mot et speil med pekefingeren først. Fingertuppen er større enn skulderen. Tegn det du ser, ikke den armen du vet at du har.`,
      { f: luft(), t: "De samme åsene. Bare tonen er endret, og bare den til høyre har dybde.", stor: true },
      `### Ikke den eneste måten
      Sentralperspektivet ble utviklet i Firenze på 1400-tallet, blant annet av Brunelleschi og Alberti. Det er én måte å vise rom på. Japanske tresnitt, dataspill og monteringsanvisninger bruker ofte **aksonometri**, der parallelle linjer forblir parallelle. Da kan du måle på tegningen, men du får ikke følelsen av å stå der.

      Det finnes også rom uten hjelpelinjer. Vilhelm Hammershøi malte stuene i sin egen leilighet i København om og om igjen. Dybden kommer av lyset, av dører i dører og av alt han *ikke* har møblert.`,
      verk("hammershoi", "Hvor er horisonten? Se på bordkanten og på gulvlisten.", 330),
      skisse(3, "terningen som ble et rom", `Tegn en horisont tvers over arket. Sett ett punkt på den. Tegn seks terninger: to over linja, to på og to under, alle mot samme punkt.

      Velg så den ene du liker best, og tegn en ny utgave der du tar bort forsiden. Nå ser du *inn* i terningen, og den er blitt et rom. Sett inn en dør. Hele øvelsen tar tjue minutter.`, F.perspektiv("kasser", { linjer: true })),
      verksted(8, "Lønningskontoret i perspektiv", { tid: "to skoletimer", trenger: "A4-ark på tvers, hard blyant (2H) til hjelpelinjer, myk (2B) til resten, linjal, viskelær.", bytt: "Har du bare én blyant, tegner du hjelpelinjene så svakt at du nesten ikke ser dem." }),
      { f: romsteg(), stor: true },
      `1. Tegn en ramme på 20 × 15 cm. Trekk horisonten 5 cm fra toppen, og sett punktet midt på.
      2. Tegn bakveggen på 8 × 6 cm: 6 cm inn fra hver side og 3 cm ned fra toppen. I virkeligheten er den 3,2 × 2,4 m, så her er 1 cm det samme som 40 cm. Horisonten ligger 4 cm over gulvet, altså 1,6 m. Det er øynene til en voksen.
      3. Legg linjalen fra punktet gjennom hvert hjørne av bakveggen, og trekk linja videre ut til hjørnet av rammen. Treffer du, har du målt riktig.
      4. Del gulvet i åtte bord: et merke for hver 2,5 cm langs forkanten, og linjer mot punktet. Trekk så begge **diagonalene** i gulvet. Der de krysser, er midten av rommet, sett herfra.
      5. Sett døra på venstre vegg. Toppen peker mot punktet. Et menneske som står inntil bakveggen og er 1,7 m, blir 4,25 cm høyt.
      6. Møbler rommet til utstillingen: en benk, tre hyller, lys. Visk bort hjelpelinjene til slutt, eller la noen stå. De er fine de også.`,
      { eks: "En stol er 0,8 m høy og står inntil bakveggen på tegningen. Hvor høy skal den tegnes der?", los: ["1 cm på bakveggen er 40 cm i virkeligheten.", "0,8 m = 80 cm.", "80 : 40 = 2 cm.", "Flytter du stolen fram til forkanten av rommet, blir den 2,5 ganger så stor: 5 cm. For der er rammen 20 cm bred, mens bakveggen er 8."] },
      etter("linjalen treffer det samme punktet langs taklist, gulvlist, dørtopp og bordkant", "Sklir bordet ned av gulvet, peker det mot et annet punkt enn rommet. Finn kantene som går innover, og tegn dem på nytt", "Senk horisonten til 1,2 m eller 1 m over gulvet. Tegn det samme rommet sett av en som sitter, eller av et barn"),
      skisse(4, "møbler fra kasser", `Alle møbler begynner som en kasse. Tegn en kasse i topunktsperspektiv, og skjær bort det som ikke er med: En stol er en kasse der du fjerner lufta under setet og foran ryggen.

      Tegn stol, bord og lampe slik, ti minutter på hver. Behold kassa synlig med tynn strek.`)
    ], oppg: [
      { grad: 1, sp: "Du setter deg ned på gulvet. Hva skjer med horisonten i det du ser?", svar: "Den følger med ned og ligger fortsatt i høyde med øynene dine." },
      { grad: 1, sp: "Hvilket av disse er luftperspektiv? a) Linjene møtes i ett punkt. b) Åsene lengst borte er lysest. c) Armen som peker mot deg, ser kort ut.", svar: "b). a) er sentralperspektiv, og c) er forkortning." },
      { grad: 2, sp: "En lyktestolpe er 8 cm høy på tegningen. Den neste er like høy i virkeligheten, men dobbelt så langt unna. Hvor høy tegner du den?", svar: "4 cm." },
      { grad: 3, sp: "På bakveggen er 1 cm lik 40 cm. Hvor høy blir en dør på 2 m der, og hvor høyt sitter en ting på 90 cm?", svar: "Døra blir 200 : 40 = 5 cm. Tingen sitter 90 : 40 = 2,25 cm over gulvet." },
      { grad: 4, sp: "Tegn den samme gata to ganger, sett av en voksen og av en på fem år. Skriv hva som forandrer seg.", svar: "Horisonten flyttes ned. For barnet blir voksne og biler høyere enn horisonten, så de rager over den. Barnet ser undersiden av bord og skilt. Husene er like store, men virker høyere." },
      { grad: 5, sp: "Selina sa «for barn», og Jostein sa «for folk i rullestol». Begge ble forkastet med samme slags bevis. Hvilket bevis, og hva forutsatte begge hypotesene uten å si det?", svar: "De målte øyehøyden og så at tingene henger lavere enn øynene til begge gruppene. Begge hypotesene forutsatte at tingene er plassert etter hvem som skal *se* dem. Det kan være riktig, men ingen har undersøkt det." }
    ] },

    { navn: "Modell i målestokk", ferd: ["kh9-modell"], antall: [1, 1, 1, 1, 2], inn: [
      `En dør på feil sted koster et viskelær på tegningen, et kutt i pappen og en formue i et ferdig hus. Derfor bygger arkitekter modeller. Ikke for å pynte, men for å **oppdage** noe.`,
      `### Tallet etter kolon
      **1 : 20** betyr at 1 cm i modellen er 20 cm i virkeligheten. Jo mindre tallet er, jo større blir modellen. Velg etter hva du lurer på.`,
      { tab: [["Virkelighet", "1 : 20", "1 : 50", "1 : 200"], ["dør, 2 m", "10 cm", "4 cm", "1 cm"], ["rom, 5 m", "25 cm", "10 cm", "2,5 cm"], ["menneske, 1,7 m", "8,5 cm", "3,4 cm", "0,85 cm"]], t: "1 : 200 viser huset mellom naboene, 1 : 50 rommene, 1 : 20 om skapdøra går opp." },
      { eks: "Lønningskontoret er 3,2 × 2,6 × 2,4 m. Hvor stort blir det i 1 : 20?", los: ["Gjør om til centimeter: 320, 260 og 240.", "320 : 20 = 16, 260 : 20 = 13 og 240 : 20 = 12.", "Modellen blir 16 × 13 × 12 cm *innvendig*.", "Kontroll: 16 cm · 20 = 320 cm. Det stemmer."] },
      `### Tegningene modellen bygges etter
      En modell begynner som flate tegninger. Fire av dem må du kunne lese:

      - **Situasjonsplanen** viser hvor huset ligger på tomta, sett høyt ovenfra, med vei, naboer og nord.
      - **Plantegningen** viser rommene ovenfra, som om taket var løftet av og veggene skåret over en meter oppe. Tykk strek er vegg, åpning med bue er en dør og viser hvilken vei den slår.
      - **Fasaden** er en yttervegg sett rett forfra, uten perspektiv.
      - **Snittet** er huset skåret over fra tak til kjeller. Det kommer du til om noen sider.`,
      { rad: [{ f: F.plantegning({ rom: [{ x: 0, y: 0, b: 3.2, h: 2.6, navn: "Lønningskontoret" }], dor: [{ x: 0, y: 1.5, vei: "hoyre", b: 0.9 }], vindu: [{ x: 1.6, y: 0, l: 1 }], mal: "1:50", nord: false }), t: "**Plan:** lønningskontoret ovenfra" }, { f: situasjon(), t: "**Situasjonsplan** med kotelinjer: bakken stiger mot nord" }] },
      `De tynne, bølgete strekene på situasjonsplanen er **kotelinjer**. Hver strek går gjennom punkter som ligger like høyt. Tett mellom strekene betyr bratt. Skal bakken med i modellen, skjærer du ett lag papp for hver kotelinje og limer dem oppå hverandre som en trapp.

      ### Tre slags modeller
      - En **volumstudie** er noen klosser av isopor eller papp. Ingen vinduer. Den svarer på ett spørsmål: Er dette for stort her?
      - En **arbeidsmodell** er stygg med vilje. Den limes, skjæres opp og limes igjen, og den får gjerne skrift med tusj på.
      - En **presentasjonsmodell** lages når alt er bestemt. Den er for dem som skal si ja.

      Noen ganger må du helt opp i **fullskala**, altså 1 : 1. Teip opp rommet på gulvet i gymsalen, og gå gjennom det. Kroppen merker ting øyet overser. Skal du bygge en enkel eske, kan du også tegne den som en **utbrett**: alle sidene i ett stykke, med limfliker, klare til å brettes.`,
      `### Papp har tykkelse
      Her går det galt for de fleste. Lager du fire vegger som er nøyaktig 16 og 13 cm, blir rommet for lite, for veggene stjeler plass av hverandre i hjørnene. Bestem deg derfor for hvem som går **utenpå**.

      I modellen under er pappen 2 mm tykk. Langveggene går utenpå kortveggene. Kortveggene er 13 cm, og langveggene må være 16 + 0,2 + 0,2 = 16,4 cm.`,
      { f: deler(), t: "Alle mål i cm. Pappen er 0,2 cm tykk. Tak trengs ikke, for det er ovenfra du skal se.", stor: true },
      `### Stivt av nesten ingenting
      En firkant av pappstrimler kan skyves skjev. Det kan ikke en trekant. En skrå **avstiver** i ett hjørne holder derfor hele veggen. Papir kan også bære, når det får høyde: Et flatt ark faller sammen, mens et brettet ark er en bjelke.`,
      { f: fig(620, 170, G(20, 20, 1, P("M20 0H140L120 100H0Z", "none", 9, TRE) + pil(150, 6, 186, 6, ROD) + TX(70, 140, "skeiv", { s: 18 })) + G(240, 20, 1, R(0, 0, 120, 100, "none", 0, 9, TRE) + strek("M0 100L120 0", "#a5834a", 9) + TX(60, 140, "stiv", { s: 18 })) + G(430, 20, 1, strek("M0 92H170", GRA, 2) + strek("M0 60" + seri(9, i => `L${10 + i * 19} ${i % 2 ? 60 : 30}`) + "L170 60", S, 3) + strek("M10 92V60M160 92V60", S, 6) + TX(86, 140, "brettet papir bærer", { s: 18 })), "En firkantet ramme som er skjøvet skjev, den samme rammen med en skrå stang som holder den stiv, og et trekkspillbrettet papir som ligger over to støtter."), stor: true },
      `### Mennesket først
      Klipp ut et menneske på 8,5 cm før du bygger noe annet. Uten det ser alle rom passe ut. Med det ser du at hylla er for høy og gangen for trang. Lag også ett på 6 cm, som er 120 cm i virkeligheten.`,
      { feil: "Alt ser riktig ut i modellen, så hyllene blir bestilt.", rett: "Mål én ting du *ikke* brukte da du bygde, for eksempel fra døra til vinduet. Gang med 20. Stemmer det ikke innenfor 5 cm med virkeligheten, er noe målt feil." },
      verksted(9, "Et rom i 1 : 20", { tid: "tre skoletimer", trenger: "2 mm papp i A3, målebånd, linjal, papirkniv, stållinjal, skjæreunderlag, trelim, teip, tynn kartong til folk og møbler.", bytt: "En skoeske klippet ned til riktig mål. Husk å måle innvendig.", trygt: "Skjær bort fra kroppen, med tre lette drag. Bytt blad når det begynner å rive. Bladet i glass med lokk, ikke i søpla." }),
      `1. Mål rommet: lengde, bredde, høyde, dør, vindu og alt som ikke kan flyttes. Skriv målene på en skisse *med en gang*.
      2. Regn om alt til 1 : 20 i en tabell før du skjærer.
      3. Merk opp gulv og fire vegger. Skriv på hver del hva den er, og hvilken side som er opp.
      4. Skjær vindu og dør mens veggen ligger flatt.
      5. Lim kortveggene på gulvet først, så langveggene utenpå. Hold hjørnene med teip til limet tar.
      6. Bygg møblene som løse klosser, så de kan flyttes.
      7. Legg mobilen ned i døråpningen, og ta et bilde. Nå er du inne i rommet, 8,5 cm høy.
      8. Prøv tre møbleringer. Fotografer hver, og velg den der flest får plass uten å stå i kø.`,
      etter("kontrollmålet stemmer innenfor 5 cm, og et menneske på 8,5 cm kan gå fra døra til alle hyllene", "Er hjørnene glipne, er veggene skåret på skrå: Hold linjalen med hele hånda, ikke to fingre. Er rommet for smalt, gikk feil vegg utenpå", "Ta bort én vegg, og lag den på nytt på en måte rommet ikke har i dag"),
      `### Kartet er også en modell
      Kåre Myhre låner klassen et målehjul. De går fra ting til ting og måler avstanden langs fortauet. Så tegner de alt inn på et kart i 1 : 1000, der 1 cm er 10 meter.`,
      { f: kart({ steg: "m" }), t: "Kartet til 9C, tegnet ned. Avstandene er langs fortauet.", stor: true },
      `Selina legger de to tabellene ved siden av hverandre: avstandene, og hakkene under tingene.`,
      { tab: [["Fra", "Avstand", "Hakk"], ["Taket", "42 m", "7"], ["Trekkspillet", "24 m", "4"], ["Hullet", "54 m", "9"], ["Pinnsvinet", "30 m", "5"], ["Bølgen", "72 m", "12"], ["Knuten", "18 m", "3"], ["Skjeen", "48 m", "8"], ["Kinnet", "36 m", "6"]] },
      { tenk: "Del avstanden på antall hakk, for alle åtte. Hva får du? Og hva betyr det at V-en ikke har noen?", svar: "Du får 6 m hver gang. Hvert hakk er seks meter fram til neste ting. V-en har ingen hakk fordi den er den siste. Åtte av åtte kan ikke være tilfeldig." },
      `Seks meter. Hver eneste gang. «Hvorfor seks?» spør Åsne. Tarek går det opp med vanlige skritt og teller åtte. Hun prøver selv, med korte, rolige steg, og teller ti.

      Det blir stille i klassen. Tingene er ikke ni ting. De er **én vei**, 324 meter lang, og hver av dem sier hvor langt det er til den neste.

      «Fra Garverveien til fabrikken», sier Rønnaug. «Den veien gikk halve byen til jobb.»

      Klassen har en ny hypotese, og den er god: Noen har laget et minnesmerke over arbeidsveien.`
    ], oppg: [
      { grad: 1, sp: "En hylle er 90 cm bred. Hvor bred blir den i 1 : 20?", svar: "90 : 20 = 4,5 cm." },
      { grad: 1, sp: "Volumstudie, arbeidsmodell eller presentasjonsmodell? a) Klosser som viser om et hus blir for høyt. b) En ferdig modell til kommunestyret. c) En modell med tusjstreker og nye vegger limt over gamle.", svar: "a) volumstudie b) presentasjonsmodell c) arbeidsmodell" },
      { grad: 2, sp: "På et kart har du kotelinjer for hver meter. Du teller fem linjer mellom veien og huset. Hvor mye høyere ligger huset?", svar: "Omtrent 5 meter." },
      { grad: 2, sp: "På et kart i 1 : 1000 er det 7,2 cm mellom to punkter. Hvor langt er det i virkeligheten?", svar: "7,2 · 1000 = 7200 cm = 72 m." },
      { grad: 3, sp: "Et rom skal være 20 × 15 cm innvendig. Pappen er 3 mm tykk, og langveggene går utenpå. Hvor lange blir de fire veggene og gulvplata?", svar: "Kortveggene 15 cm. Langveggene 20 + 0,3 + 0,3 = 20,6 cm. Gulvplata 20,6 × 15,6 cm hvis veggene står oppå den." },
      { grad: 4, sp: "Lag en tabell over seks ting i ditt eget rom med virkelig mål og mål i 1 : 20 og 1 : 50. I hvilken målestokk ser du best om en dør kan åpnes helt?", svar: "I 1 : 20. En dør på 90 cm blir 4,5 cm og kan bygges så den svinger. I 1 : 50 er den 1,8 cm, og feilen i kuttet betyr mye mer." },
      { grad: 5, sp: "Hypotesen er at noen har laget et minnesmerke over arbeidsveien. Hva forklarer den godt, og hvilke tre ting i registeret forklarer den dårlig?", svar: "Den forklarer ruta, V-en og kanskje at tingene er laget av noen som har jobbet der. Den forklarer dårlig hvorfor de henger så lavt, hvorfor hakkene er på undersiden der ingen ser dem, hvorfor baksiden er finest, hvorfor de er blankslitte øverst, og hvorfor det måles i steg. Et minnesmerke vil vanligvis bli lagt merke til." }
    ] },

    { navn: "Riss og snitt", km: "KM13550", inn: [
      `Registeret skal kunne brukes av andre. Tar kommunen ned Pinnsvinet 1. juni, skal noen om ti år kunne lage en maken. Et foto holder ikke, for et foto har ingen mål. Et skråbilde holder heller ikke, for der lyver vinklene. Du trenger **riss**.`,
      `### Tre blikk rett på
      Et riss er en ting sett rett fra én side, uten perspektiv. Tre er som regel nok: forfra, fra siden og ovenfra. De står alltid på samme sted i forhold til hverandre, så høyden i det ene kan føres rett bort til det andre.`,
      { f: riss(), t: "Pinnsvinet i tre riss. Mål i mm. De stiplede linjene viser hvordan rissene henger sammen.", stor: true },
      { regel: `- Mål i **millimeter**, uten å skrive mm på hvert tall.
      - Målpiler står utenfor tegningen. Hvert mål skrives **én** gang.
      - Tykk strek på kanter du ser, stiplet strek på kanter som er skjult.
      - Målestokk, materiale, navn og dato nederst til høyre.
      - Rund av: 88 mm, ikke 88,3. Du kommer ikke til å sage så nøyaktig.`, navn: "Slik leser alle tegningen likt" },
      `### Snittet viser det ingen ser
      Hvor langt går spikerne inn? Hvor tykk er bunnen? Da skjærer du tingen over i tankene og tegner flaten. Det du har skåret gjennom, får skråstreker. Et snitt av et hus viser etasjer, tak og trapp på én gang.`,
      { f: F.snitt({ b: 7.8, etasjer: 2, romnavn: ["Verksted", "Lager"], trapp: true, maalsett: true }), t: "Snitt gjennom et lite verksted. Hva ser du her som ikke kan ses utenfra?" },
      `### Fra skisse til arbeidstegning
      En **skisse** er for deg selv. Den er rask, full av feil og skal være det. En **arbeidstegning** er for andre, og for deg selv om et halvt år, når du har glemt alt. Mellom de to ligger et steg mange hopper over: å bestemme seg. Skissen av knaggen din kan si «omtrent en håndsbredd». Arbeidstegningen må si 60.

      Trenger tingen flere deler, lager du i tillegg en liste over dem. Den heter **kuttliste** og sier navn, antall, mål og materiale. Tegn så delene inn på plata de skal skjæres av, og se om det går. Det er billigere å finne ut at plata er for liten *før* du har kjøpt den.`,
      { rad: [{ f: F.sammenstilling("krakk", { ut: 1, nr: true }), t: "En krakk, delene fra hverandre" }, { f: F.kuttliste("krakk", { material: "furu" }), t: "Kuttlista til den samme krakken" }] },
      `### Tegningen er en prøve på deg
      Gir du tegningen til noen som aldri har sett tingen, og de spør «hvor tykk er den?», mangler det et mål. Det er ikke dem det er noe galt med. La derfor alltid noen andre lese tegningen før du begynner å sage, og be dem si høyt hva de ville ha gjort først. Du kommer til å bli overrasket.`,
      { gjor: `Dere er to og to, med ryggen mot hverandre, 25 minutter.

      1. Den ene lager en liten ting av fire til seks klosser, leire eller papp. Den andre får ikke se.
      2. Tegn tre riss med mål. Ingen ord utenom målene.
      3. Bytt tegning. Bygg det du leser.
      4. Sett tingene ved siden av hverandre. Hver forskjell er enten en feil i tegningen eller i lesningen. Finn ut hvilken, og rett tegningen.`, navn: "Prøv det: ryggtegning" },
      skisse("4½", "det samme i tre riss", `Ta fram trådfiguren, stativet eller knaggen din. Tegn tre riss i 1 : 1, og sett på alle mål som trengs. Regn med tretti minutter. Lim tegningen inn i prosessboka ved siden av fotoet av tingen.`)
    ], oppg: [
      { grad: 1, sp: "Hvilke tre riss er vanlige?", svar: "Forfra, fra siden og ovenfra." },
      { grad: 2, sp: "En kloss er 88 mm bred, 62 mm høy og 28 mm tykk. Hvilke to mål ser du når du ser den ovenfra?", svar: "Bredden, 88, og tykkelsen, 28." },
      { grad: 3, sp: "Tegn et krus i tre riss. Hvilke to riss kan bli nesten like, og hva skiller dem?", svar: "Forfra og fra siden. Hanken synes på siden i det ene og midt på i det andre, avhengig av hvordan kruset står. Ovenfra er det to sirkler og en hank." },
      { grad: 4, sp: "Tegn et snitt av en vannkoker, en blyantspisser eller en kulepenn. Skriv hvilken del snittet viser som ikke kan ses utenfra.", svar: "For eksempel fjæra og blekkrøret i kulepennen. Et godt snitt har skråstreker der materialet er skåret gjennom, og ingen i hulrommene." },
      { grad: 5, sp: "Når er et skråbilde bedre enn tre riss, og når er et foto bedre enn begge?", svar: "Skråbildet er bedre når noen skal forstå formen fort, som i en monteringsanvisning. Rissene er bedre når noe skal lages. Fotoet er bedre når farge, slitasje og omgivelser teller, som når du skal dokumentere tilstanden." }
    ] },

    { navn: "Byrom for alle", ferd: ["kh9-byrom"], antall: [1, 1, 1, 1, 1], inn: [
      `Er veien et minnesmerke, bør noen bruke den. Torsdag 18. mars, klokka kvart på fem, stiller 9C seg opp ved Fisketorget med blokk og blyant. De teller i femten minutter.`,
      { tab: [["Kl.", "Hvem", "Hva"], ["16.46", "to med sykkel", "går, for det er trangt ved stolene"], ["16.49", "mann, barnevogn", "tar omveien rundt trappa"], ["16.51", "fire ungdommer", "sitter på muren, spiser boller"], ["16.54", "kvinne, grå jakke, stokk", "stopper ved nr. 5, står litt, går videre. Ser ikke på den"], ["16.58", "varebil", "står på fortauet"], ["17.00", "ingen", "ingen har sett på en eneste ting"]], t: "Observasjonsloggen, ført av Jostein" },
      `«Null», sier Jostein. «På et kvarter var det ingen som så på dem. For et minnesmerke.»`,
      `### Se hvem som mangler
      Når du undersøker et sted, er det lett å telle dem som er der. Det viktigste er ofte dem som *ikke* er der. Er torget fullt av folk på tjue, er det kanskje fordi de er de eneste som klarer trappa.`,
      verk("grande_jatte", "Georges Seurat brukte to år på denne søndagen ved Seinen. Tell hvem som er der: hvor mange sitter, hvor mange går, hvor mange er alene?", 520),
      `**Universell utforming** betyr at *hovedløsningen* kan brukes av flest mulig. En egen dør på baksiden, ved søppelrommet, er ikke det. Skal alle inn, skal alle inn samme vei.

      Klassen skriver liste over hvem gata må virke for: folk med rullestol, barnevogn, sekk og koffert, blinde og svaksynte, folk med vond rygg, folk som ikke leser norsk, de som er tre år, og de som kjører varer. Åsne henger lista på veggen ved siden av kartet.`,
      `### Tall som bestemmer hvem som kommer inn
      Byggteknisk forskrift har krav til nye bygg. Noen av dem er greie å kunne:

      - Rampe: høyst **1 : 15**. Er den kortere enn 3 meter, kan den være 1 : 12.
      - Hvileplan på 1,5 m for hver meter opp.
      - Dør: minst 0,86 m fri bredde.
      - Brytere og håndtak: mellom 0,8 og 1,2 m over gulvet.`,
      { f: rampe(), stor: true },
      { eks: "En inngang ligger 45 cm over bakken. Hvor lang må rampa være?", los: ["1 : 15 betyr 15 cm bort for hver centimeter opp.", "45 · 15 = 675 cm = 6,75 m.", "Det er for langt til å gå rett ut i gata. Den må legges langs veggen.", "Går det an å heve bakken i stedet? Da kan alle bruke samme inngang."] },
      `### Forskjell i lyshet
      For en som ser dårlig, forsvinner en mellomblå dør i en mellomgrå vegg, selv om fargene er ulike. Det som teller, er **luminans**: hvor mye lys flaten sender tilbake. Ta et bilde, og gjør det grått. Forsvinner døra, er kontrasten for lav. For den som ikke ser i det hele tatt, må forskjellen kunne kjennes, som riller i bakken eller en kant å følge.`,
      { rad: [{ f: F.byrom({}), t: "Et torg som er ryddig, og nesten tomt" }, { f: F.byrom({ benk: true, traer: true, lys: true, rampe: true }), t: "Det samme torget med noen grunner til å bli" }] },
      `### Hva som gjør et sted til et sted
      En **møteplass** er et sted folk blir litt lenger enn de må. Den trenger som regel ikke være dyr. Den trenger noe å sitte på, noe å lene ryggen mot, ly for vinden og noe å se på, og helst andre mennesker. Et hjørne med alt dette er fullt i februar. En stor plass uten er tom i juli.

      **Stedsidentitet** er det som gjør at du vet hvor du er uten å se på skiltet: steinen i kaimuren, lukta fra bakeriet, en bygning alle bruker som veiviser. Spør «hva ville du savnet hvis det forsvant?», så får du svar som ikke står på noe kart. Pass på det når noe skal fornyes. Den samme benken og den samme lampa finnes i to hundre byer.`,
      `### Når stedet sier: gå
      Benker med armlene midt på gjør det umulig å ligge der. Pigger på en murkant gjør det umulig å sitte. Det kalles **avvisende design**, og noen har vedtatt det. Spør alltid hvem det skal holde borte, og hvor de skal være i stedet.

      Et sted kan også bli så fint at de som bodde der, ikke har råd lenger. Det heter **gentrifisering**. Og noen ganger vil to gode ting ikke gå sammen: Bakeriet trenger stoler ute for å overleve, og stolene gjør fortauet trangt. Det er en **målkonflikt**. Da finnes det ingen riktig løsning, bare en du kan forsvare.`,
      `### Bli hørt
      Hva et område kan brukes til, står i en **reguleringsplan**. Når kommunen vil endre den, sendes forslaget på høring, og da kan alle uttale seg, også du. Plan- og bygningsloven sier at kommunen skal ha en ordning som tar vare på barn og unges interesser i planleggingen. Å bli hørt heter **medvirkning**. Det er ikke det samme som å få viljen sin, men det er umulig å ta hensyn til noe ingen har sagt.`,
      { f: folkhorisont(), t: "Står alle på flat mark, treffer horisonten alle voksne i øynene.", stor: true },
      skisse(5, "folk på et torg", `Gå ut med skisseboka i tjue minutter. Trekk en horisont i øyehøyde først. Tegn ti mennesker, tretti sekunder på hver: et hode på linja, en strek for ryggen, to for beina. De langt unna har føttene *høyere* på arket.

      Ikke tegn ansikter. Folk skal ikke kunne kjenne seg igjen i skisseboka di.`),
      verksted(10, "Ett sted, én endring", { tid: "15 minutter ute og tre skoletimer inne", trenger: "klokke, blokk, målebånd, kart eller utskrift av flyfoto, mobil til bilder *uten* folk, tegnesaker, papp til modell.", bytt: "Er det ikke mulig å gå ut, bruker du skolens inngang eller kantina.", trygt: "Dere er minst to, og læreren vet hvor. Stå ikke i veien for trafikken. Noter ikke navn eller annet som gjør at folk kan kjennes igjen." }),
      `1. **Tell** i 15 minutter: hvem går, hvem stopper, hvor lenge. Skriv også hvem du *ikke* ser.
      2. **Mål** tre ting: en kant, en dør og det smaleste stedet.
      3. Skriv problemet i én setning: *… får ikke … fordi …*
      4. Tegn seks løsninger. To av dem skal ikke koste noe.
      5. Velg én, og vis den på to måter: i perspektiv, sett i øyehøyde, og som plan eller modell i 1 : 50.
      6. Vis forslaget til to som er svært ulike deg. Skriv ned det de sa som du ikke hadde tenkt på, og endre én ting.
      7. Skriv hvem det hjelper, og hvem det kan være til bry for.`,
      etter("en som ikke var der, kan si hva problemet var, bare ved å se på tegningene dine", "Ble løsningen «flere benker», har du kanskje hoppet over steg 3. Gå tilbake til tallene, og spør hva de sier", "Tegn forslaget på natta, i november, eller om tretti år når trærne er blitt store"),
      `På vei hjem fra Fisketorget går Åsne gjennom lista på veggen i hodet en gang til. Så glemmer hun den, for det er skitur på fredag.`,
      logg([["Alle henger i 88–93 cm.", "Barn? Rullestol? Nei.", "Hva annet er i den høyden?"], ["Hvert hakk er 6 m, eller ti korte steg.", "En vei å gå, et minnesmerke.", "Hvem trenger å telle steg i en gate?"], ["På et kvarter så ingen på dem.", "Folk legger ikke merke til dem.", "Stopper noen likevel?"]], "Registeret, 18. mars")
    ], oppg: [
      { grad: 1, sp: "Biblioteket har trapp foran og rampe på baksiden. Er det universell utforming?", svar: "Nei. Noen må bruke en annen og dårligere inngang enn de andre." },
      { grad: 2, sp: "Hvor lang må rampa være når kanten er 30 cm og stigningen 1 : 15?", svar: "30 · 15 = 450 cm = 4,5 m." },
      { grad: 3, sp: "Finn to ting i klasserommet eller hjemme som er festet mellom 80 og 120 cm over gulvet. Hva har de til felles?", svar: "For eksempel dørhåndtak og lysbrytere. De er plassert der hånda når dem lett, enten du står eller sitter." },
      { grad: 4, sp: "Bakeriet vil ha ti stoler på fortauet. Etterpå er det 1 meter igjen å gå på. Skriv én setning fra bakeren, én fra en med barnevogn og et forslag begge kan leve med.", svar: "For eksempel: «Uten stoler ute går vi med underskudd om sommeren.» «Når noen kommer imot, må jeg ut i veien.» Forslag: fem stoler inntil veggen, merket område og skiltet flyttet inn på veggen, så det blir 1,8 meter fritt." },
      { grad: 5, sp: "Les observasjonsloggen fra 18. mars en gang til. Jostein konkluderer: «Ingen bruker dem.» Er det dekning for det i loggen?", svar: "Nei. Loggen sier at ingen *så* på dem. Den sier også at én stoppet ved nr. 5 og sto litt. Hva hun gjorde der, står det ikke noe om. Femten minutter én dag er dessuten lite. Han burde skrevet: «Vi så ingen se på dem mellom 16.45 og 17.00.»" }
    ] },
    ...BOKER["kunst-9"].v.ekstra.farge()
  ],
  sam: ["Horisonten ligger i høyde med øynene til den som ser.", "Det som går innover, peker mot forsvinningspunktet. Dobbelt så langt unna blir halvparten så stort.", "1 : 20 betyr at virkeligheten er tjue ganger så stor. Husk tykkelsen på pappen.", "Trekanter er stive. Firkanter er det ikke.", "Riss viser mål, snitt viser det som er skjult, og skråbilde viser formen.", "Universell utforming: Alle inn samme vei.", "Rampe 1 : 15 betyr 15 meter bort for hver meter opp.", "Skriv det du så, ikke det du tror det betyr.", "Velg yttervegger litt gråere enn prøven, og gi dørene en annen lyshet."] }
]);
}
