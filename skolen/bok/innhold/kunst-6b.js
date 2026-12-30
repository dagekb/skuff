/* Kunst og håndverk 6, kapittel 2: kunst som sier noe */
BOKER["kunst-6"].mer = [...(BOKER["kunst-6"].mer || []), () => { const v = BOKER["kunst-6"].v(), { hel, INFO, S, N, AVIS, P, C, E, R, G, tx, TXI, scene, flate, halv, pil, ms, O, verk, verkside, ark, felt, ruter, stripe, kol, fugl } = v;
// Et tre i fire trinn: fra tegning til bare linjer
const tre = i => F.svg(150, 170, [
  P("M66 160Q72 120 60 100Q44 88 34 66M70 112Q80 92 74 60Q72 40 78 22M76 96Q98 84 112 58M84 160Q82 130 90 108Q108 94 128 88", "none", 5, "#5b3a24") + [[34, 60, 20], [58, 36, 22], [84, 24, 20], [110, 46, 22], [126, 80, 18], [78, 62, 18], [48, 82, 14]].map(q => C(...q, "#5d9a4a", 1.6)).join(""),
  P("M66 160Q72 120 60 100Q44 88 34 50M70 112Q80 92 74 60Q72 40 78 16M76 96Q98 84 116 44M84 160Q82 130 90 108Q108 94 136 82M46 80L22 74M96 74L98 40", "none", 5, "#5b3a24"),
  P("M75 162V20M75 118L30 70V30M75 96L118 54V22M75 130L132 100M30 70L10 62", "none", 5, "var(--ink)"),
  R(4, 14, 142, 146, "none", 0, 3, "var(--ink)") + P("M75 14V160M4 70H75M75 54H146M30 70V14M118 54V14M75 104H146M4 118H75", "none", 3.4, "var(--ink)") + `<rect x="77" y="56" width="67" height="46" fill="#5d9a4a"/><rect x="6" y="72" width="67" height="44" fill="#e6b23a"/>`][i], { alt: ["Et tre med blader", "Treet uten blader", "Treet av rette linjer", "Bare loddrette og vannrette linjer med to fargede felt"][i], maks: 170 });
// «Oppskriften»: bilder av tre regler
const opps = (fro) => { let q = fro * 7919 + 13; const rn = (a, b) => (q = (q * 16807) % 2147483647, a + q % (b - a)), l = []; for (let i = 0; i < 9; i++) l.push([rn(20, 200), rn(20, 140), rn(14, 26), rn(0, 360), i % 3]); return F.svg(230, 170, v.klipp(`<rect width="230" height="170" rx="6"/>`, `<rect width="230" height="170" fill="#f4efe2"/>` + [[70 + (fro % 3) * 40, 80, 62, fro * 37 % 360, 0], ...l].map(([x, y, r, a, k]) => `<path transform="translate(${x} ${y}) rotate(${a})" d="M0 ${-r}L${rd(r * .87)} ${rd(r / 2)}L${rd(-r * .87)} ${rd(r / 2)}Z" fill="${k === 1 ? "#d8432a" : "#23425a"}"/>`).join("")), { alt: "Et bilde av trekanter i mørkeblått og rødt. En trekant er mye større enn de andre.", maks: 260 }); };
const uglebok = () => F.svg(560, 150, [["due", "fred", P("M10 60Q30 30 56 50Q70 20 92 24Q82 40 86 52Q104 56 98 70Q78 92 46 82Q26 78 10 60Z", "#fff", 3) + C(88, 60, 2.4, S, 0) + P("M100 66Q112 62 118 52M108 60l8 4", "none", 2.4, "#3f8f4f")], ["vektskål", "rettferdighet", P("M60 14V92M34 96H86M18 32H102M18 32L4 62H32ZM102 32L88 62H116Z", "none", 3)], ["timeglass", "tid som går", P("M30 12H90M30 96H90M36 12Q36 40 60 54Q84 68 84 96M84 12Q84 40 60 54Q36 68 36 96", "none", 3) + P("M44 94Q60 66 76 94Z", "#e6b23a", 0)], ["ring med strek", "forbudt", C(60, 54, 38, "#fff", 8, "#c8261c") + P("M34 28L86 80", "none", 8, "#c8261c")]].map(([a, b, s], i) => G(12 + i * 138, 4, 1, s + TXI(60, 124, a, { s: 16, v: 500 }) + TXI(60, 143, b, { s: 16, v: 800 }))).join(""), { alt: "Fire symboler: due for fred, vektskål for rettferdighet, timeglass for tid og ring med strek for forbudt", maks: 560 });
const fuglene = () => F.svg(560, 170, [1, 5, 9, 12].map((n, i) => G(8 + i * 138, 6, 1, R(0, 0, 126, 126, i === 1 || i === 2 ? N : "#fff", 3, 3, N) + fugl(64, 70, 2, i === 1 || i === 2 ? "#fff" : N, 3) + TXI(63, 152, "Nr. " + n, { s: 17 }))).join(""), { alt: "Det nederste hjørnet i siste rute i stripe 1, 5, 9 og 12. Den samme fuglen i tre streker er i alle.", maks: 560 });
const forenkle = () => F.svg(560, 150, [
  P("M20 86C20 60 40 50 62 54C74 34 96 34 102 48L116 52L103 58C104 84 82 98 56 96L34 110L38 94Z", "#7f8a96", 2.4) + C(92, 48, 2.6, S, 0) + P("M40 74Q62 60 84 74Q66 90 44 84ZM50 96V112M64 96V112M48 76l30 2M46 82l26 2", "none", 2),
  P("M20 86C20 60 40 50 62 54C74 34 96 34 102 48L116 52L103 58C104 84 82 98 56 96L34 110L38 94Z", "none", 4, "var(--ink)"),
  P("M22 96Q48 100 74 74Q84 40 104 48L118 52", "none", 5, "var(--ink)") + P("M60 86Q46 60 24 56", "none", 5, "var(--ink)"),
  fugl(66, 72, 2.3, "var(--ink)", 3)].map((s, i) => G(6 + i * 140, 4, 1, s + TXI(62, 138, ["studie", "omriss", "fire streker", "tre streker"][i], { s: 16 }))).join(""), { alt: "En fugl som forenkles i fire trinn, til bare tre streker er igjen", maks: 560 });
const tellebord = (tom) => ({ tab: [["", "Nr. 1–6", "Nr. 7–12"], ["Geir holder lykta", tom ? "" : "15 ruter", tom ? "" : "8 ruter"], ["Bibbi holder lykta", tom ? "" : "0 ruter", tom ? "" : "9 ruter"], ["Ingen holder lykta", "9 ruter", "7 ruter"], ["Geir snakker først", "6 striper", "2 striper"], ["Bibbi snakker først", "0 striper", "3 striper"], ["Ingen snakker", "0 striper", "1 stripe"], ["Geir bærer nista", "0 ruter", "6 ruter"], ["Bibbi bærer nista", "11 ruter", "5 ruter"]], t: "Veggruppas telling. Hver halvdel har 24 ruter." });
return [
/* ================= 2 ================= */
{ navn: "Bilder som mener noe", f: scene(640, 290, `<rect width="640" height="290" fill="${N}"/>` + P("M0 290L150 40L230 290Z", "#f3efe4", 0) + C(420, 130, 96, "#e6b23a", 0) + C(456, 108, 84, N, 0) + Array.from({ length: 7 }, (_, i) => P(`M${520 + i * 22} 290L${600 + i * 22} 0`, "none", 3 + i * 1.6, i % 2 ? "#d9634a" : "#f3efe4")).join("") + G(300, 214, 2.6, fugl(0, 0, 1, "#f3efe4", 3)), "Et mørkt bilde med trekant, månesigd, skrå streker og en fugl i tre streker.", 640),
  laer: ["lage bilder uten motiv, og snakke om dem", "lese symboler og lage et eget tegn", "telle hvem som får gjøre hva i bilder", "lage et bilde som snur en stereotypi"],
  inn: [
    "Onsdag 15. september har veggruppa hengt alle de tolv stripene på en snor. Nå leser de dem på nytt, men ikke for historien. De ser etter *hvordan* bildene får dem til å tenke og føle.",
    { tenk: "Bla tilbake til stripe 12. Hva føler du når du ser den siste ruta? Skriv tre ord.", svar: "Det finnes ikke noe riktig svar. Noen skriver «tomt» og «skuffet». Andre skriver «spent». Det er rart, for det er ikke tegnet noe der.", linjer: 1 }
  ],
  del: [
  { navn: "Bilder uten ting", ferd: ["kh6-abstrakt"], km: "KM13540", antall: [1, 1, 1, 1, 1], inn: [
    "I stripe 10 går lykta til Bibbi og Geir ut. Det er ikke én person i hele stripa, og heller ikke en gate eller et hus.",
    { f: stripe(10, { kol: 4, maks: 680 }), t: "Stripe 10, lørdag 4. november 1978." },
    "«Den er jo bare former», sier Kian. «Likevel er det den skumleste av alle», sier Ellinor.",
    "### Med og uten motiv",
    "Det bildet viser, heter **motivet**. Et bilde der vi kjenner igjen motivet, er **figurativt**. Et bilde uten noe vi kjenner igjen, er **abstrakt**. Da er det formene, linjene og fargene selv som er innholdet. Mange bilder ligger midt imellom.",
    verk("popova", "Dekk til den oransje flaten med hånda. Hva skjer med resten av bildet?", { maks: 340 }),
    "Popova kalte bildet «arkitektonisk». Hun bygde det av flater som ligger foran og bak hverandre, slik vegger gjør i et hus. Det er ikke et bilde *av* et hus. Bildet handler om hvordan flatene dytter og bærer.",
    "### Å ta bort er å velge",
    "Å **abstrahere** betyr å forenkle. Du tar bort det som ikke er viktig, og beholder det som er igjen. Her er det samme treet i fire trinn:",
    { rad: [0, 1, 2, 3].map(i => ({ f: tre(i), t: ["Som jeg ser det", "Uten blader", "Rette linjer", "Bare linjer og felt"][i] })) },
    { gjor: "1. Velg en ting på bordet: en kopp, en sko eller en plante. Tegn den så nøye du kan på to minutter.\n2. Tegn den en gang til med høyst **ti** streker.\n3. Så med høyst **fem**.\n4. I den siste ruta bruker du bare rette, loddrette og vannrette linjer, og fyller to felt med farge.", navn: "Rett i boka", f: ruter(4, { kol: 4, w: 145, h: 145, tekst: ["to minutter", "ti streker", "fem streker", "rette linjer"] }) },
    "Hver gang du tar bort noe, må du bestemme hva som er viktigst ved tingen. Derfor er det ikke lettere å tegne enkelt. Det krever at du har sett nøye først.",
    "### Farger som lyder",
    verk("improvisasjon", "Bildet er nesten helt abstrakt. Let nederst til høyre: Der står det to kanoner. Finner du husene som heller?", { maks: 300 }),
    "Vasilij Kandinskij sammenlignet maling med musikk. En sang trenger ikke ord for å gjøre deg glad eller urolig. Han mente at farger og linjer kan virke på samme måte. Tynne, spisse streker kan kjennes som høye, korte toner. En stor, mørk flate kan ligne en dyp tone som varer.",
    { rad: [["sint", "Mye skrått og spisst, sterk kontrast"], ["rolig", "Vannrette linjer, liten kontrast"], ["energisk", "Mange retninger, mange farger"]].map(([u, t]) => ({ f: F.uttrykk(u, { navn: false, alt: "Et abstrakt bilde" }), t })), t: "Hvilke ord ville du satt på bildene?" },
    { regel: "Et abstrakt bilde har ingen fasit. Men du kan alltid si *hva du ser* (spisse former, få farger) og *hva det gjør med deg* (jeg blir urolig). Da kan en annen følge tanken din, også når de er uenige.", navn: "Slik snakker du om det" },
    verkside("keyser", "Tittelen er «Rustning». Ser du en figur? Hvor er den eneste røde formen?"),
    "Ragnhild Keyser var en av de første i Norge som malte abstrakt. Hun begynte med en figur og gjorde den om til stolper, buer og felter. Thorvald Hellesen gjorde noe lignende noen år før. Han delte et musikkinstrument i biter og viste det fra flere kanter på én gang.",
    "Å lage mønstre av bare former er mye eldre enn dette. Vevere, kurvmakere og keramikere har gjort det i tusenvis av år.",
    "### Arbeid 4: Oppskriften",
    "Noen kunstnere lager ikke bildet, men **reglene** for det. Prøv selv. Du trenger farget papir, saks, lim og 45 minutter.",
    { rad: [2, 5, 7].map(f => ({ f: opps(f), t: "" })), t: "Tre bilder etter samme oppskrift: 1. Bare trekanter. 2. To farger. 3. Én er mye større enn de andre." },
    { gjor: "1. Skriv en oppskrift med **tre** regler. Den første er om form, den andre om farge, og den tredje om plass eller størrelse.\n2. Klipp ut deler nok til et A5-ark. Prøv minst to måter å legge dem på.\n3. Lim fast den du velger.\n4. Gi oppskriften til en annen uten å vise bildet ditt.\n5. Legg bildene ved siden av hverandre. Hva ble likt? Hva ble ulikt?", navn: "Slik gjør du" },
    "**Godt nok er det når** begge bildene følger alle tre reglene, men ikke er like. Ble de helt like, var reglene for strenge. Kan ingen se at de hører sammen, var de for løse. **Gjør det til ditt:** Skriv en oppskrift for en følelse, for eksempel «venting», og se om andre gjetter hvilken."
  ], oppg: [
    O(1, "Skriv F (figurativt) eller A (abstrakt).\na) et portrett av en fisker\nb) fem svarte streker på gul bunn\nc) en hund laget av trekanter, som alle ser er en hund", "a) F  b) A  c) F, fordi motivet er lett å kjenne igjen. Hunden er *forenklet*."),
    O(2, "Se på stripe 10. Hvilken rute gjør deg mest urolig? Skriv to ting du ser i ruta som kan være grunnen.", "Eksempel: rute 4, fordi strekene er skrå og blir tykkere, og det er to mørke flekker som ligner øyne.", { linjer: 2 }),
    O(3, "Lag tre abstrakte ruter med bare blyant: *morgen*, *travelt* og *hemmelig*.", "Kjennetegn: Ingen ting har navn, og rutene er tydelig ulike i linjer, tetthet og lyshet. En annen kan ofte gjette hvilken som er hvilken.", { f: ruter(3, { kol: 3, w: 185, h: 140, tekst: ["morgen", "travelt", "hemmelig"] }), bred: true }),
    O(4, "Denne oppskriften gir nesten like bilder hver gang: «En svart sirkel midt på et hvitt ark. Sirkelen er 10 cm bred.» Endre én regel, så bildene kan bli ulike, men fortsatt henger sammen.", "Eksempel: «Tre svarte sirkler. Én er dobbelt så bred som de andre.» Nå er plassen fri."),
    O(5, "En gjest i galleriet sier: «Dette kunne lillesøsteren min ha laget.» Skriv et svar som verken er sint eller belærende. Bruk ett ord om form og ett om farge.", "Eksempel: «Kanskje det. Men prøv å flytte den røde formen i hodet. Da tipper hele bildet over til høyre. Den som malte, har prøvd seg fram til den plassen.»", { linjer: 4 })
  ] },
  { navn: "En fugl i tre streker", ferd: ["kh6-symboler"], km: "KM13540", antall: [1, 1, 1, 1, 1], inn: [
    "Yusra har sett på hjørnene. «Det står ingen navn på stripene. Men det sitter en fugl nederst til høyre. Alltid i den *siste* ruta.» Ellinor lener seg fram. «Også i nummer 12?»",
    { f: fuglene(), t: "Hjørnet i den siste ruta i fire av stripene." },
    "«Også i nummer 12», sier Yusra. «Fuglen er det siste tegneren setter. Som en signatur.» De blir stille. Hvis fuglen er på plass, var tegneren *ferdig* med den hvite ruta.",
    "### Symboler står for noe mer",
    "Et **symbol** er et tegn som betyr noe mer enn det viser. En due er en fugl, men på en plakat kan den bety fred.",
    { f: uglebok(), t: "Fire symboler mange kjenner i Norge." },
    "Hva symbolet betyr, ligger ikke i tegningen. Det er noe folk har *blitt enige om*, og det må læres. Hvitt brukes ofte i bryllup i Norge. I flere land i Asia er hvitt også knyttet til sorg og begravelser. Derfor må du alltid spørre hvor bildet kommer fra, og hvem det er laget for.",
    verk("nauny", "Finn vekten. Hjertet ligger i den ene skålen. I den andre er sannheten. Hvem passer på vekten?", { maks: 560 }),
    "Dette bildet lå i graven til Nauny, som var sanger i et tempel i Egypt for omtrent 3000 år siden. Egypterne tenkte at hjertet til den døde ble veid mot sannheten. Et tungt hjerte var et dårlig tegn. Nesten alt i bildet er symboler: vekten, hjertet, dyrehodene og til og med størrelsen på figurene.",
    verkside("nataraja", "Tell armene. Hver av dem gjør sin egen ting. Hva er det rundt figuren?"),
    "Shiva er en av de viktigste gudene i hinduismen. Her danser han i en ring av flammer. Dansen viser at verden blir skapt, varer, går under og blir skapt på nytt. Slike figurer blir fortsatt brukt i gudstjenester. For mange mennesker er dette ikke pynt, men noe hellig.",
    "### Piktogrammer: tegn som skal leses fort",
    "Et **piktogram** er en tegning forenklet så mye at alle forstår den raskt. Det skal virke på avstand, uten ord, og for folk som snakker ulike språk.",
    { rad: [{ f: F.piktogram(["buss", "telt", "fottur"], { maks: 330 }), t: "Bare én farge og ingen detaljer" }, { f: F.piktogram("sykkel", { slag: "forbud", maks: 130 }), t: "Rød ring med strek: forbudt" }] },
    "### Slik forenkler du",
    "Begynn med å se ordentlig på tingen. Spør så: Hvilken ene linje gjør at jeg kjenner den igjen? For fuglen er det buen fra vingen til nebbet. Resten kan bort.",
    { f: forenkle(), t: "Fra studie til tegn. Hva er tatt bort i hvert trinn?" },
    { gjor: "Tegn ti *ulike* forslag til et tegn for **mot**. Bruk høyst ett minutt på hvert. De første blir ofte like andres. De beste kommer gjerne mot slutten.", navn: "Ti på ti minutter, rett i boka", f: ruter(10, { kol: 5, w: 116, h: 96 }) },
    { regel: "- Noen tegn er **hellige**, som kors, om-tegnet og figurer av guder. Andre hører til ei slekt, et klubblag eller et folk.\n- Vil du bruke et tegn, finner du først ut hva det betyr, og skriver hvor det kommer fra.\n- Er du i tvil, lager du ditt eget. Det er oftest morsommere også.", navn: "Tegn som tilhører noen" },
    verkside("ikon", "Se på hånda til Maria. Hvor peker den?"),
    "I et ikon er alt bestemt av gamle regler. Maria peker på barnet, og slik blir hånda et tegn: «Se dit.» Maleren av et ikon prøver ikke å finne på noe nytt, men å føre noe videre. Det er en annen måte å tenke på enn når du lager ditt eget merke.",
    "### Arbeid 5: Ditt eget merke, som trykk",
    "Lag et merke du kan signere med. Skjær det i linoleum og trykk det så mange ganger du vil. Sett av to ganger 45 minutter.",
    { tab: [["Du trenger", "Kan byttes med"], ["Linoplate, 8 × 8 cm", "Papptrykk: Lim formen av tykk papp på et pappstykke"], ["Linokniv og benkhake", "Saks, til papptrykket"], ["Trykkfarge til vann, valse, plate", "Tykk vannmaling og en skumgummisvamp"], ["Papir, og baksiden av en skje", ""]] },
    { regel: "- Lun plata i hendene eller på en varmeovn først. Kald lino er seig, og da må du trykke for hardt.\n- Plata ligger mot en **benkhake**, så den ikke sklir.\n- Den hånda som holder plata, er alltid **bak** kniven. Skjær fra deg.\n- Grunne kutt er nok. Glipper kniven, ligger den for dypt.\n- Bruk linokniv der du har fått opplæring og læreren er med.", navn: "Trygt med linokniv" },
    ark("linotrykk", {}, "Slik lager du et linotrykk."),
    { gjor: "1. Velg det beste av de ti forslagene. Tegn det 6 × 6 cm stort, så blir det 1 cm kant rundt.\n2. Husk at trykket blir **speilvendt**. Er retningen viktig, eller er det bokstaver, tegner du merket på matpapir og snur papiret før du fører streken over.\n3. Farg det som skal bli svart, med tusj på plata. Skjær bort alt som *ikke* er farget.\n4. Lag et prøvetrykk. Kommer det svarte flekker, skjærer du litt til der.\n5. Trykk minst fem like på rad. Tell dem og skriv 1/5, 2/5 og så videre under med blyant.", navn: "Slik gjør du" },
    { tab: [["Hva skjedde?", "Prøv dette"], ["Trykket er grått og flekkete", "For lite farge, eller for lett trykk. Gni med skjea i små sirkler"], ["De fine linjene er tette", "For mye farge. Vask plata, og rull til valsen lager en svak, knitrende lyd"], ["Du skar bort for mye", "Endre merket, så hullet blir en del av det. Lino kan ikke limes på igjen"]], t: "Når det ikke går som du tenkte." },
    "**Godt nok er det når** tre av fem forstår hva merket viser, og de fem trykkene er nesten like. **Gjør det til ditt:** Signer alt du lager resten av året med merket."
  ], oppg: [
    O(1, "Hva betyr disse tegnene for de fleste i Norge?\na) en lyspære over hodet på en tegneseriefigur\nb) et rødt hjerte på et kort\nc) en hodeskalle på en flaske", "a) en idé  b) kjærlighet eller vennskap  c) giftig, farlig"),
    O(2, "Du skal lage et piktogram for sløydsalen. Hvilken ene ting ville du tegnet: en stol, en hammer eller en lampe? Skriv hvorfor de to andre passer dårligere.", "Hammeren. Stoler og lamper finnes i alle rom, så de skiller ikke sløydsalen fra resten.", { linjer: 2 }),
    O(3, "En plate skal gi trykket «R». Tegn hvordan bokstaven må stå på plata.", "Speilvendt: Den rette streken står til høyre, og buen og beinet peker mot venstre.", { f: F.svg(300, 120, R(4, 10, 110, 100, "none", 4, 2, "var(--ink)") + TXI(59, 82, "R", { s: 66, v: 800 }) + R(180, 10, 110, 100, "none", 4, 2, "var(--ink)") + pil(172, 60, 124, 60, "#c0341d"), { alt: "Trykket R og en tom plate", maks: 300 }) }),
    O(3, "To land skriver på samme brev: det ene med en hvit blomst for å gratulere, det andre med en hvit blomst for å vise sorg. Hva kan misforstås, og hvordan kan de unngå det?", "Den som får gratulasjonen, kan tro at noen er død. De kan skrive noen ord sammen med symbolet, eller finne ut hva fargen betyr i det andre landet først."),
    O(4, "Fuglen sitter i den siste ruta i alle stripene. Nå har noen sagt at den hvite ruta er en *feil*. Skriv ett argument for og ett mot.", "Mot: Tegneren signerte ruta, så hun eller han mente den var ferdig. For: Signaturen kan være satt på alle arkene på forhånd. Da ville den stått der selv om ruta ikke ble ferdig.", { linjer: 3 }),
    O(5, "Lag et tegn for *venting*. Det skal ikke være en klokke eller et timeglass. Skriv under hvordan formen passer til ideen.", "Eksempler: en tom stol, en strek som stopper rett før en ring, tre prikker. Et godt svar forklarer formen, for eksempel «ringen er åpen fordi noe mangler».", { linjer: 2, f: felt({ b: 300, h: 180, maks: 300 }) })
  ] },
  { navn: "Hvem får holde lykta?", ferd: ["kh6-stereotypier"], km: "KM13543", antall: [1, 1, 1, 1, 1], inn: [
    "«Bibbi er jo helt annerledes på slutten», sier Kian. Han holder stripe 5 og stripe 7 ved siden av hverandre.",
    { rad: [{ f: stripe(5), t: "Nr. 5, 30. september" }, { f: stripe(7), t: "Nr. 7, 14. oktober" }] },
    "«Kanskje du bare *synes* det», sier Yusra. «Vi må telle.» De tegner opp en tabell og går gjennom alle rutene.",
    tellebord(),
    "Noe har skjedd mellom nummer 6 og nummer 7. Unni blar i arkivet. I avisa fra 30. september, på siden ved siden av stripa, finner hun et lite brev. Hun leser det to ganger før hun gir det fra seg.",
    { f: v.brev78(), t: "Tangevåg Blad, lørdag 30. september 1978." },
    "To uker etter brevet holdt Bibbi lykta. «Så tegneren leste brev fra *barn*», sier Ánte. «Og gjorde noe med det.»",
    "### Stereotypier",
    "En **stereotypi** er en fast forestilling om at alle i ei gruppe er like: gutter er modige, jenter er redde, gamle folk forstår ikke mobiltelefoner. Den kan gjelde for noen, men aldri for alle. Når vi ser den samme rollen igjen og igjen i bilder, begynner den å virke som en regel.",
    "Derfor er **telling** et godt verktøy. Ett bilde av en redd jente betyr ingenting. Elleve ruter der jenta bærer nista, og null der hun holder lykta, er et mønster.",
    { gjor: "Velg ei tegneserie, ei bildebok, ei reklameavis eller en film du kjenner. Tell ti personer. Kryss av for hva de gjør. Hva fant du, og hva er tallet ditt *ikke* et svar på?", navn: "Tell selv", f: F.svg(620, 190, [["", 10, 150], ["leder", 160, 110], ["blir hjulpet", 270, 120], ["lager noe", 390, 110], ["ser pen ut", 500, 110]].map(([t, x, w]) => R(x, 8, w, 36, "#8a8fa022", 0, 1.4, "var(--ink)") + TXI(x + w / 2, 32, t, { s: 16 })).join("") + ["jenter, kvinner", "gutter, menn", "ikke lett å si"].map((t, i) => [[10, 150], [160, 110], [270, 120], [390, 110], [500, 110]].map(([x, w]) => R(x, 44 + i * 46, w, 46, "none", 0, 1.4, "var(--ink)")).join("") + TXI(20, 73 + i * 46, t, { s: 16, a: "start" })).join(""), { alt: "Tomt telleskjema med kolonnene leder, blir hjulpet, lager noe og ser pen ut", maks: 620 }) },
    "### Regler som stengte",
    "Stereotypier er ikke bare tanker. De har vært regler. Kvinner fikk lenge ikke gå på kunstakademiene. I London søkte Laura Herford med bare forbokstavene foran etternavnet. Hun ble tatt opp i 1860, fordi de ikke så at det var en kvinne som søkte.",
    { f: INFO({ slag: "tidslinje", data: [["London", 1860], ["Kristiania", 1870], ["København", 1888], ["Paris", 1897], ["Berlin", 1919]], tittel: "Kvinner får plass på kunstskolene" }), t: "I Kristiania, som nå heter Oslo, var det egne kurs. Berlin åpnet over femti år etter London." },
    verkside("labille_guiard", "Hun har på seg silkekjole og fjærhatt mens hun maler. Hvorfor viser hun fram både klærne og penslene?"),
    "Adélaïde Labille-Guiard malte seg selv sammen med to elever, Marie Gabrielle Capet og Marie Marguerite Carraux de Rosemond. Akademiet i Paris slapp bare inn noen få kvinner. Bildet er over to meter høyt. Det er ikke til å overse, og det var nok meningen.",
    "I 1971 spurte kunsthistorikeren Linda Nochlin hvorfor det «ikke fantes store kvinnelige kunstnere». Svaret hennes var at det var skolene og reglene som stengte, ikke evnene. Gruppa *Guerrilla Girls* i New York har siden 1985 telt hvor få kvinner museene viser. De bruker gorillamasker, så folk skal se på tallene og ikke på hvem de er.",
    verk("hestemarked", "Bildet er over fem meter bredt. Hvor får du følelsen av fart?", { maks: 560 }),
    "Rosa Bonheur gikk på hestemarkedet i Paris for å tegne. Da brukte hun herreklær, og det måtte hun ha *tillatelse fra politiet* til. Men se på bildet: Hestene steiler, og musklene er studert på nært hold. Ingen kan se på et maleri hvem som holdt penselen.",
    verkside("haaret_flettes", "Hva slags stund er dette? Hva kunne bildet ha fortalt hvis det var en far som flettet?"),
    "Også rolige hverdagsbilder forteller hva folk ventet av hverandre. Christian Krohg viser omsorg med stor respekt. Spør likevel: Hvem ser vi gjøre dette i bilder, og hvem ser vi sjelden?",
    "### Fire grep som snur bildet",
    { tab: [["Grep", "Hva du gjør", "Eksempel fra stripene"], ["Bytte om", "To personer bytter rolle", "Bibbi holder lykta, Geir bærer nista"], ["Utvide", "Vis flere måter å være på", "Geir er redd, og det er greit"], ["Overdrive", "Gjør det så stort at alle ser det", "Bibbi bærer ti nistebokser"], ["Ta bort", "Fjern det som peker på gruppa", "To barn med hette. Hvem er hvem?"]], t: "Velg grepet som passer til det du vil si." },
    { feil: "Mange tror at det holder å bytte om alt, så jentene er sterke og guttene er svake.", rett: "Da har du bare laget en ny stereotypi. Målet er at flere får være *hele* mennesker, som kan være både modige og redde." },
    "Bilder kan såre. Derfor gjør vi aldri narr av en person eller ei gruppe. Vi gjør narr av *forestillingen*. Bruker du bilder av noen du kjenner, spør du først, og de får se bildet før andre gjør det.",
    "### Arbeid 6: Motbildet",
    "Lag et bilde som snur en stereotypi. Det kan være en collage, en tegning eller et foto. Sett av 90 minutter.",
    { tab: [["Du trenger", "Kan byttes med"], ["Gamle blader og reklameaviser, saks, lim, A3-ark", "Egne tegninger"], ["Kamera, og klær eller ting til rollene", "Tegn av hverandre"]] },
    { gjor: "1. Skriv stereotypien i én setning: «I bilder er det alltid … som …».\n2. Tell i fem bilder om det stemmer. Behold tallet.\n3. Velg ett av de fire grepene.\n4. Lag tre raske skisser. Hvor skal blikkfanget være?\n5. Lag bildet. Lim bakgrunnen først.\n6. Gi det en tittel som hjelper, men ikke forklarer alt.\n7. Vis det til to stykker, og spør: «Hva la du merke til først? Hva tror du jeg mener?»", navn: "Slik gjør du" },
    "**Godt nok er det når** minst én av de to forstår hva du snur, uten at du sier det. Tror de at du *mener* stereotypien, må grepet bli tydeligere. **Gjør det til ditt:** Velg noe du selv er lei av å høre."
  ], oppg: [
    O(1, "Hvilke av setningene er stereotypier?\na) Alle gamle er redde for nye ting.\nb) Bestefar min liker ikke kaffe.\nc) Gutter kan ikke sy.", "a og c. De sier noe om *alle* i ei gruppe. Setning b handler om én person."),
    O(2, "Se på tabellen til veggruppa. Hvor mange ruter holder noen lykta i nr. 1–6, og hvor mange i nr. 7–12?", "15 + 0 = 15 ruter i nr. 1–6, og 8 + 9 = 17 ruter i nr. 7–12."),
    O(3, "Kian sier: «Etter brevet ble alt likt.» Bruk tre tall fra tabellen, og svar ham.", "Nesten: Bibbi holder lykta i 9 ruter og Geir i 8. Bibbi snakker først i 3 striper og Geir i 2. Nista bærer de 5 og 6 ganger. Det er ikke helt likt, men mye likere enn 0 mot 15."),
    O(4, "En barneserie har en jente som hovedperson. Er den da fri for stereotypier? Skriv to spørsmål du ville undersøkt.", "Eksempler: Hva gjør hun, og hva sier hun? Hvem løser problemet til slutt? Hvordan er de andre jentene og guttene vist? Er det noen vi aldri ser?", { linjer: 3 }),
    O(4, "Kvinner fikk plass på akademiet i Paris i 1897 og i Berlin i 1919. Hvor mange år etter London er det?", "Paris: 1897 − 1860 = 37 år. Berlin: 1919 − 1860 = 59 år."),
    O(5, "Skriv et brev på høyst 40 ord til en som lager en film, en serie eller et spill. Gjør som U. M.: Si hva du liker, still ett spørsmål, og si noe om deg selv.", "Kjennetegn: konkret, høflig og kort. Et spørsmål virker ofte bedre enn en klage.", { linjer: 5 })
  ] }
  ],
  sam: ["Figurative bilder viser noe vi kjenner igjen. Abstrakte bilder handler om form, linje og farge.", "Å abstrahere er å ta bort til bare det viktigste er igjen.", "Et symbol betyr noe mer enn det viser, og betydningen må læres.", "En stereotypi sier at alle i ei gruppe er like. Tell, så ser du mønsteret.", "Fire grep: bytte om, utvide, overdrive og ta bort.", "**Sporene så langt:** Fuglen i tre streker er signaturen, og den står i den hvite ruta også. Tegneren leste brev fra lesere, og hørte på dem."] }
]; }];
