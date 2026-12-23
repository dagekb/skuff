/* KRLE 7, kapittel 9: båten, avsløringen (hun gikk hjemover), klodens framtid og byen med mange dører. */
{
BOKER["krle-7"].mer = [...(BOKER["krle-7"].mer || []), () => {
const { PAA, skisse, dagslutt, S, FA, G, P, L, C, El, R, TX, TL, HAND, INK, fig, slump, mork, byste, portrett, dagskort, gaar, aas, snitt, skog, gran, pose, aapning, himmel, strek, kortrad, soyler, logg } = BOKER["krle-7"].v();
const dom = (x, y, k) => G(x, y, k, R(-20, -96, 190, 96, "#aeb7ae") + P("M-26 -94L-6 -132H156L176 -94Z", "#5f8377") + [6, 34, 62, 90, 118, 146].map(a => P(`M${a - 6} -20V-62Q${a} -76 ${a + 6} -62V-20Z`, "#4c5a5c")).join("") + R(62, -176, 52, 50, "#a3ada3") + P("M58 -174L88 -290L118 -174Z", "#4f7a6c") + P("M88 -290L118 -174H88Z", "#3d6156") + L("M88 -290V-308M81 -301H95", S, 3) + R(-96, -168, 40, 168, "#b9c1b8") + R(-34, -168, 40, 168, "#a7b0a7") + P("M-100 -166L-76 -200L-52 -166ZM-38 -166L-14 -200L10 -166Z", "#5f8377") + R(-58, -120, 26, 120, "#c4cbc2") + C(-45, -86, 13, "#5d7f8d", 2.4) + L("M-45 -99V-73M-58 -86H-32M-54 -95L-36 -77M-36 -95L-54 -77", S, 1.8) + P("M-54 0V-30Q-45 -46 -36 -30V0Z", "#4c4438") + [-84, -68, -22, -6].map(a => R(a - 2, -140, 6, 30, "#4c5a5c") + R(a - 2, -90, 6, 30, "#4c5a5c")).join("") + snitt(-96, -160, 260, 150, 26, 4, "#ffffff55", 2.4));
const baat = (x, y, k) => G(x, y, k, El(0, 14, 170, 14, "#00000022") + [["wiktor", -74, 1], ["jorid", -38], ["hawra", -2], ["brage", 34], ["hallvard", -110], ["vy", -146]].map(([n, a, q]) => G(a, -22, .34, byste(n)) + (q ? "" : "")).join("") + R(66, -78, 62, 62, "#fffdf6", 3, 2.2) + R(76, -68, 42, 26, "#8fb6bf", 2, 1.6) + G(97, -36, .26, byste("vebjorn")) + R(62, -86, 74, 10, FA.rust, 3, 2) + P("M-176 -30H176Q168 14 132 22H-140Q-168 12 -176 -30Z", FA.djup, 2.4) + L("M-170 -18H172", "#ffffff88", 4) + TX(-60, 6, "HAVØRNA", { s: 19, v: 800, f: "#fff" }) + pose(-74, -40, .34));
const havna = () => himmel("#bfd5da", "#f7e2bd") + strek(160, 54, 1.2) + strek(860, 40, .9) + aas(196, 60, "#8ea79f", 28) + [[30, 60, 54], [92, 50, 70], [150, 58, 48], [216, 44, 62], [268, 60, 44], [820, 56, 60], [884, 50, 46], [942, 62, 66]].map(([x, b, h], i) => R(x, 224 - h, b, h, ["#bf6a45", "#d9b26a", "#7f9a8a", "#c9c2ad", "#a9593f"][i % 5]) + P(`M${x - 4} ${225 - h}L${x + b / 2} ${206 - h}L${x + b + 4} ${225 - h}Z`, "#4c4a48") + [.25, .65].map(q => R(x + b * q - 4, 238 - h, 9, 11, "#fff3cf")).join("")).join("") + dom(560, 226, .68) + skog(226, 330, 470, 6, .34, 3) + skog(228, 690, 800, 6, .34, 9) + R(0, 224, 1000, 120, FA.fjord) + snitt(0, 230, 1000, 90, 60, 7, "#ffffff66") + baat(270, 292, .92) + L("M600 262q10 -9 20 0q10 -9 20 0M860 286q10 -9 20 0q10 -9 20 0", "#ffffffaa", 3);
// Dagene lagt ved siden av hverandre: rødt er damen, blått er laget
const dager = () => { const X = km => 74 + km * 3.5, h = 25, l = [["to 3.", 0, 10], ["fr 4.", 10, 33], ["lø 5.", 33, 55], ["sø 6.", 55, 77], ["ma 7.", 98, 88], ["ti 8.", 88, 77], ["on 9.", 77, 66], ["to 10.", 66, 55], ["fr 11.", 55, 44], ["lø 12.", 44, 33], ["sø 13.", 33, 21], ["ma 14.", 21, 10], ["ti 15.", 10, 0]], bunn = 70 + l.length * h, RD = PAA("#d2452f");
  return fig(440, bunn + 6, TX(4, 16, "Juni", { a: "start", s: 14, v: 700, f: INK }) + [[0, "Nidaros", 0], [10, "Tautra", 1], [33, "Hellberg", 0], [55, "Laberget", 1], [77, "Munkeby", 0], [98, "Stiklestad", 1]].map(([k, n, u]) => L(`M${rd1(X(k))} ${u ? 67 : 37}V${bunn}`, "#cfc6ae", 1.6, 'stroke-dasharray="3 5"') + TX(k === 98 ? 438 : X(k), u ? 46 : 16, n, { s: 14, v: 700, f: INK, a: k === 98 ? "end" : "middle" }) + TX(k === 98 ? 438 : X(k), u ? 62 : 32, k, { s: 14, v: 800, f: PAA(FA.rust), a: k === 98 ? "end" : "middle" })).join("") + l.map(([d, a, b], i) => { const y = 83 + i * h, f = i < 4 ? RD : PAA("#2b6a7d"), s = Math.sign(b - a); return TX(50, y + 5, d, { a: "end", s: 14, v: 600, f: INK }) + L(`M${rd1(X(a))} ${y}H${rd1(X(b) - s * 6)}`, f, 6.5) + P(`M${rd1(X(b))} ${y}l${-s * 11} -8v16Z`, f, 0); }).join("") + G(X(77), 83 + 4 * h, .75, L("M-9 -9L9 9M9 -9L-9 9", RD, 6)) + TX(X(77) - 14, 83 + 4 * h + 5, "Mandag: Kneet sviktet.", { a: "end", s: 14, v: 700, f: RD }), { maks: 520, alt: "Dagene i juni. Rødt: Damen går fra Nidaros til Tautra 3. juni, til Hellberg 4. juni, til Laberget 5. juni og til Munkeby 6. juni. Mandag 7. juni sviktet kneet. Blått: Lag 4 går motsatt vei fra Stiklestad 7. juni til Nidaros 15. juni." }); };
const rd1 = v => Math.round(v * 10) / 10;
const byen = () => { const st = [[253, 432, "Nidarosdomen", "Den norske kirke, over 900 år"], [116, 446, "St. Olav domkirke", "katolsk, ny kirke fra 2016"], [190, 396, "Synagogen", "en gang jernbanestasjon"], [96, 330, "Cissi Klein", "statue i parken"], [104, 384, "Vitenskapsmuseet", "Kulisteinen står her"], [318, 250, "Metodistkirken", "loftet, og landsmøtet i 1917"]];
  return fig(780, 540, R(0, 0, 430, 540, "#e4dcc2", 8) + P("M0 8Q0 0 8 0H422Q430 0 430 8V92Q300 116 200 96Q90 80 0 112Z", "#7db0b8") + TX(120, 56, "Trondheimsfjorden", { s: 19, v: 600, f: "#fff" }) + L("M16 480C60 512 130 506 200 514C290 524 330 486 332 430C334 370 330 330 340 270C346 210 366 150 372 100", "#7db0b8", 30) + snitt(20, 130, 280, 330, 26, 5, "#ffffff77", 3) + L("M226 440V130M60 316H320M130 316V440", "#fffdf6", 9) + TX(180, 172, "Midtbyen", { s: 19, v: 700, f: "#8a7f60" }) + TX(384, 336, "Nidelva", { s: 19, v: 600, f: "#4b7f88" }) + st.map(([x, y], i) => C(x, y, 17, FA.rust, 2.4) + TX(x, y + 6, i + 1, { s: 17, v: 800, f: "#fff" })).join("") + st.map(([, , n, t], i) => C(470, 44 + i * 74, 17, FA.rust, 2) + TX(470, 50 + i * 74, i + 1, { s: 17, v: 800, f: "#fff" }) + TX(498, 42 + i * 74, n, { a: "start", s: 20, v: 800, f: INK }) + TX(498, 65 + i * 74, t, { a: "start", s: 18, v: 500, f: INK })).join("") + L("M226 520V536", FA.djup, 0) + TL(456, 488, ["Lenger sør i byen ligger", "hindutempelet", "Sri Tiller Ganesha."], { a: "start", s: 18, v: 600, lh: 22, f: INK }), { maks: 620, alt: "Forenklet kart over Trondheim sentrum med seks steder: Nidarosdomen, St. Olav domkirke, synagogen, statuen av Cissi Klein, Vitenskapsmuseet og metodistkirken. Hindutempelet ligger lenger sør." }); };

const kap9 = { navn: "Byen med mange dører", f: aapning(9, havna(), "En båt på fjorden med lag 4 om bord. Foran dem ligger Trondheim med domkirken."), laer: [
  "forklare hva forvalteransvar er i ulike religioner og livssyn",
  "drøfte hvem som har ansvar for klima og natur",
  "fortelle hva seks steder i Trondheim sier om religion i Norge",
  "oppdage når du bare ser etter det du alt tror"
], inn: [
  { les: "Loggbok for lag 4, dag 9", av: "Skrevet av hele laget, på omgang", f: dagskort("hawra", 9, "tirsdag 15. juni", "10 km å gå, og båt", "Sol på fjorden", ["Hva skylder vi dem", "som kommer etter oss?"]), tekst: `**Brage:** Egentlig begynte det med at båten stoppet. Han som kjører den, heter Vebjørn. Vi var midt på fjorden. Han stirret på posen i fanget til Wiktor. «Hvor i all verden har dere fått tak i den?» sa han.

**Wiktor:** Jeg sa: ved Munkeby. Vi har båret den i en uke, og nå skal vi til Nidaros med den. Da måtte han sette seg.

**Vy:** Jeg prøvde å tegne ansiktet hans. Det så ut som en som prøver å la være å le og å la være å gråte på én gang.

**Hawra:** Så sa han: «Den kommer *fra* Nidaros. Jeg satte henne over til Tautra for tolv dager siden. Det er tanta mi. Hun var på vei hjem.»

**Jorid:** 10. 33. 55. 77. Hun skrev dem ikke fra minst til størst. Hun skrev dem i den rekkefølgen HUN GIKK DEM.

**Hallvard:** Vi har båret den 77 kilometer. Feil vei.` }
], del: [
  { navn: "Lånt av dem som kommer", ferd: ["kr7-klode"], antall: [1, 2, 1, 1, 1], inn: [
    `Motoren var av. Det var så stille at de hørte vannet mot skroget.

Vebjørn hadde lett etter posen. Han var ved gapahuken torsdag, dagen etter regnet. «Det hang et ark der», sa han. «Det var blitt til grøt. Det sto noe om en stein, og så var det en blå flekk der nummeret hadde vært.» Hvorfor tanta hadde båret på steinen, ville han ikke si. «Det må hun fortelle selv.»

Wiktor lente seg over ripa og fisket opp en plastpose. En annen slags pose.

«Morfar fant aldri slikt», sa Vebjørn. «Vi fyller fire sekker hver vår, bare i vår egen vik.»

### En hytte på lån
Tenk deg at du får låne en hytte. Du kan bruke alt, men du skal levere den i god stand til de neste. Mange tenker slik om jorda. De er uenige om hvem vi har lånt den *av*, men ganske enige om hvem som kommer *etter*.`,
    { tab: [["Hvem", "En tanke mange deler"], ["Kristne", "**Forvalteransvar**: Gud har gitt mennesket i oppgave å dyrke og passe jorda."], ["Muslimer", "Mennesket er *khalifa*, en som passer jorda for Gud."], ["Jøder", "*Bal tashhit*: Du skal ikke ødelegge noe uten grunn."], ["Hinduer", "Elver og fjell kan være hellige. Elva Ganges er gudinnen Ganga."], ["Buddhister", "Alt henger sammen, som i et nett. Rører du én tråd, beveger de andre seg."], ["Samisk tradisjon", "Ta det du trenger, og la det være noe igjen."], ["Humanister", "Vi har ansvar for menneskene som blir født etter oss, og for alt som kan føle."]] },
    `### Hvem har sluppet ut mest?
Klima handler også om **rettferdighet**. De som har sluppet ut minst, blir ofte rammet hardest, for eksempel bønder i områder med tørke og folk på lave øyer.`,
    { f: soyler([["USA", 14.3, "14,3 tonn"], ["Kina", 8.6, "8,6 tonn"], ["Norge", 7, "7 tonn"], ["India", 2.1, "2,1 tonn"], ["Kenya", .4, "0,4 tonn"]], { v: 90, maks: 520 }), t: "Utslipp av CO₂ per person i ett år. Omtrentlige tall fra rundt 2023 etter Global Carbon Budget." },
    `### Når to gode ting krasjer
«Der borte ligger Fosen», sa Vebjørn og pekte. Bak åsene står det vindturbiner. De lager strøm nesten uten utslipp. Men de står midt i vinterbeitet til reindriftssamer. I 2021 sa Høyesterett at utbyggingen brøt med samenes rett til å bruke kulturen sin. Senere kom partene fram til avtaler, og turbinene står der fortsatt.

Her holder det ikke å være «for klimaet» eller «for naturen». Vi må spørre: *Hvem får det bedre? Hvem betaler prisen? Hvem fikk være med og bestemme?*`,
    { eks: "En by kan bygge et nytt badeanlegg på en myr. Myra lagrer karbon, og der hekker det fugler. Hva bør byen tenke på?", los: ["**Følgene for mennesker:** Mange får svømme, og barn lærer å berge livet.", "**Følgene for klimaet:** Når myra graves opp, slipper karbonet ut.", "**Naturen selv:** Arne Næss ville sagt at myra har verdi også uten oss.", "**De som kommer etter:** Et bad kan flyttes. En myr bruker tusenvis av år på å bli til.", "Det finnes flere gode svar, men et godt sted å begynne er: Må badet ligge akkurat der?"] },
    { f: F.flyt(["Forskere oppdager at ozonlaget blir tynnere", "I 1987 blir landene enige om en avtale", "Farlige gasser blir forbudt", "Ozonlaget blir sakte bedre"]), t: "Mennesker har klart noe stort sammen før. **Ozonlaget** verner oss mot farlige stråler fra sola." },
    `Hva som *skjer* med klimaet, må forskere finne ut. Hva vi *bør* gjøre, er også et spørsmål om etikk. Du skal ikke bære det alene. Voksne, og særlig de som bestemmer, har det største ansvaret. **Bærekraft** betyr å bruke det vi trenger uten å ødelegge for dem som kommer etter.`
  ], oppg: [
    { grad: 2, sp: "Se på søylene. Omtrent hvor mange ganger så mye slipper en person i Norge ut som en i Kenya? Og en i USA sammenlignet med en i Norge?", linjer: 2, svar: "7 : 0,4 er 17,5, altså omtrent 18 ganger så mye. 14,3 : 7 er omtrent 2, altså dobbelt så mye." },
    { grad: 3, sp: "Finn to rader i tabellen som sier nesten det samme med ulike ord. Hva er forskjellen på *grunnene*?", linjer: 3, svar: "Eksempel: Kristne og muslimer sier begge at mennesket skal passe jorda for Gud. Humanister sier også at vi har ansvar, men grunnen er menneskene som kommer etter oss, og ikke en gud." },
    { grad: 4, sp: "«Norge er et lite land. Det spiller ingen rolle hva vi gjør.» Finn det som er riktig i påstanden, og det som ikke holder.", linjer: 4, svar: "Eksempel: Det er riktig at Norges utslipp til sammen er små sammenlignet med hele verden. Men per person er de høye, og hvis alle små land tenkte slik, ville svært mye ikke bli gjort. Det er spørsmålet til Kant: Hva om alle gjorde det samme?" },
    { grad: 5, sp: "Skriv et brev på 60–120 ord til en som blir født i 2100. Fortell én ting vi gjorde bra, én ting vi burde gjort annerledes, og hva du håper.", linjer: 8, svar: "Eksempel: «Hei. Når du leser dette, er jeg kanskje oldemoren din. Vi klarte å redde ozonlaget, og vi begynte å lage strøm av sol og vind. Men vi brukte altfor lang tid på å slutte med olje, for den ga oss mye penger. Jeg var tolv og syntes at de voksne burde skynde seg. Jeg håper at du kan bade i fjorden, og at det er torsk der. Hvis ikke, er jeg lei for det.»" }
  ] },
  { navn: "Seks steder på én ettermiddag", km: "KM14599 KM14600 KM14608", inn: [
    `De hadde bodd i Trondheim hele livet. Likevel hadde ingen av dem gått inn alle dørene i sin egen by. «Vi går den som turister», sa Eivor. «Turister ser opp.»`,
    { f: byen(), t: "Forenklet kart. Gå ruta fra 1 til 6 med fingeren." },
    `**1. Nidarosdomen.** Folk begynte å bygge på den rundt 1070, over stedet der kong Olav skulle være gravlagt. Den er bygd av kleberstein, har brent flere ganger og ble satt i stand fra 1869 til 2001. Olavsskrinet ble tatt ned etter **reformasjonen** i 1537. Ingen vet sikkert hvor han ligger nå. Kirken var katolsk i over 400 år og har vært luthersk siden.

Ved inngangen lå det en tykk bok der pilegrimer kan skrive navnet sitt. Hawra bladde bakover. Tirsdag, mandag, søndag. Hun stoppet ved torsdag 3. juni.`,
    { f: F.kilde("Torbjørg, Verdal.\n\nKom fram.\n\nTar den med hjem.", { slag: "Fra boka ved inngangen", tittel: "Torsdag 3. juni", tenkt: true }), t: "Ingen av dem sa noe. Så skrev Hallvard under: «Vi kommer med den. Lag 4.»" },
    `**2. St. Olav domkirke.** Katolikkene kom tilbake til byen på 1800-tallet, etter at loven ble endret. Bestemoren til Wiktor går til messe her når hun er på besøk. Messen holdes på flere språk.

**3. Synagogen.** Huset var jernbanestasjon før det ble synagoge i 1925. Hallvard og Brage fikk låne hver sin **kipa** ved døra. Det bor få jøder i byen, men de har vært her siden slutten av 1800-tallet. Her er det også et museum.

**4. Cissi Klein.** I en liten park sitter en jente av bronse. **Cissi Klein** var tretten år og gikk på Kalvskinnet skole. Høsten 1942 kom politiet til skolen og hentet henne, fordi hun var jøde. I mars 1943 ble hun drept i Auschwitz sammen med faren og broren. Hun var like gammel som de eldste i 7B. Hvert år legger folk ned blomster her.

De ble stående lenge. Ingen skrev noe i loggboka.

**5. Vitenskapsmuseet.** Kulisteinen var større enn de hadde trodd. «Tolv vintre hadde kristendommen vært i Norge», leste Vy. «Den er skrevet av noen som husket hvordan det var før.»

**6. Metodistkirken.** Her møttes samene i februar 1917. Under krigen lå Tora-rullene på loftet. «Den samme kirken», sa Brage. «To ganger åpnet de for noen andre enn seg selv.»`,
    { tab: [["År", "Hva skjedde?"], ["ca. 1070", "Folk begynner å bygge over Olavs grav."], ["1537", "Reformasjonen. Bare den lutherske kirken er lov."], ["1845", "Andre kristne får danne menigheter."], ["1917", "Samer fra nord og sør møtes i metodistkirken."], ["1925", "Synagogen åpner."], ["2005", "Hindutempelet Sri Tiller Ganesha åpner."], ["2016", "Den nye katolske domkirken blir vigslet."]], t: "Trondheims dører, åpnet én etter én. Byen har også flere moskeer, frikirker og en aktiv humanistisk forening." },
    { tenk: "Hvilke av de seks stedene forteller om noe *godt* som skjedde, og hvilke forteller om *urett*? Er det steder som gjør begge deler?", svar: "Eksempel: Metodistkirken forteller om hjelp, men også om uretten som gjorde hjelpen nødvendig. Statuen av Cissi Klein forteller om urett, men at den står der, viser at byen vil huske.", linjer: 3 },
    { regel: "- Ta av skoene hvis andre gjør det, for eksempel i en moské eller et hindutempel.\n- Dekk hodet hvis du får låne noe til det.\n- Spør før du tar bilder.\n- Du trenger ikke be. Det er nok å være stille mens andre gjør det.", navn: "Gjest i et hellig rom" }
  ], oppg: [
    { grad: 1, sp: "Hvilket sted er det?\na) Det var jernbanestasjon før.\nb) Kulisteinen står der.\nc) Samene møttes der i 1917.", svar: "a) Synagogen b) Vitenskapsmuseet c) Metodistkirken" },
    { grad: 2, sp: "Hvor lenge var Nidarosdomen katolsk? Regn fra omtrent 1070 til reformasjonen.", linjer: 1, svar: "1537 − 1070 = 467 år, altså omtrent 470 år." },
    { grad: 2, sp: "Hvorfor finnes det ingen synagoge i Trondheim fra 1700-tallet?", linjer: 2, svar: "Jøder fikk ikke bo i Norge før 1851." },
    { grad: 3, sp: "Brage sa at metodistene «åpnet for noen andre enn seg selv» to ganger. Hvem var det, og hvorfor trengte de et sted å være?", linjer: 4, svar: "I 1917 var det samene, som skulle holde landsmøte om rettighetene sine. Fra 1941 var det jødene, fordi tyskerne hadde tatt synagogen. Begge var mindretall som ble presset av dem med makt." },
    { grad: 4, sp: "Bruk de fire spørsmålene til en kilde (kapittel 3) på statuen av Cissi Klein. Hva sier den *ikke* noe om?", linjer: 5, svar: "Eksempel: 1) En statue. 2) Laget av kunstnere i 1997, over femti år etter. 3) Laget for å minnes henne og de andre som ble drept. 4) Den sier ikke hvordan stemmen hennes var, hva hun lo av, eller hva klassekameratene tenkte da hun ble hentet." },
    { grad: 5, sp: "Byen skal lage et sjuende stopp på ruta. Foreslå et sted, en person eller en ting som forteller om tro eller livssyn der *du* bor. Skriv teksten til skiltet på 50–80 ord.", linjer: 7, svar: "Eksempel: «Her sto bedehuset. I 1912 bygde fjorten familier det på dugnad. I 80 år var det søndagsskole, basar og sang her. I dag er det klatreklubb i huset. Krokene til jakkene i gangen er de samme. Stå stille et øyeblikk, så hører du kanskje begge deler: de som sang, og de som faller ned på matta.»" }
  ] },
  { navn: "Bare det vi ville se", km: "KM14602 KM14604", inn: [
    `På trappa foran domkirken la Hawra loggboka i midten. «Vi hadde jo *alle* sporene», sa hun.`,
    { f: dager(), t: "**Rødt** er Torbjørg. **Blått** er lag 4. Hun gikk den ene veien, og de gikk den andre. De bommet på hverandre med én dag." },
    { tab: [["Sporet", "Det vi tenkte", "Det det var"], ["10 · 33 · 55 · 77", "Hun skrev fra minst til størst.", "Hun skrev det i rekkefølge."], ["Femke møtte henne på brua.", "Hun snudde og gikk tilbake.", "To som *møtes*, går hver sin vei."], ["Sola midt i fleisen om morgenen", "Hun var trøtt.", "Hun gikk østover. Vi hadde sola i ryggen."], ["Turid sa fredag, Ellen sa mandag.", "Mandag!", "Fredag."], ["Hun *kom* med båten.", "Hun sa feil.", "Hun sa det hun mente."]], t: "Fem spor. Laget så alle sammen og fant en bortforklaring på hvert av dem." },
    `### Fella
Når vi først tror noe, legger vi merke til det som passer. Det som ikke passer, forklarer vi bort. Det kalles **bekreftelsesfella**, og alle går i den, også forskere, lærere og Jorid.

Det var ikke dumt å tro at damen gikk til Nidaros. Nesten alle på leden gjør det. Feilen var å slutte å spørre. Tre ting hjelper:

1. Skriv ned hva som ville vist at du tar *feil*. Let etter det.
2. Hør ekstra godt på den som er uenig. Hawra spurte hver dag.
3. Tell bortforklaringene. Når du trenger fem, er det på tide å bytte forklaring.`,
    { eks: "Jorid tror at Brage er sur på henne. Han svarte ikke på en melding, og han gikk fort forbi i gangen. Hvordan kan hun sjekke om hun er i bekreftelsesfella?", los: ["Finn det hun **vet**: Han svarte ikke, og han gikk fort.", "Finn **andre forklaringer**: Mobilen er tom. Han var sen til tannlegen.", "Spør: Hva ville **vist at jeg tar feil**? For eksempel at han smiler neste gang, eller at han heller ikke svarte de andre.", "Den raskeste måten er ofte å **spørre** ham."] },
    `### Telefonen
Vebjørn hadde gitt dem nummeret. Jorid ringte, for det var hun som hadde tatt mest feil. Hun satte på høyttaleren.

«Hei. Det er Jorid i lag 4. Vi har steinen din. Vi har båret den til Nidaros for deg.»

Det var stille så lenge at Jorid så om de hadde mistet dekningen.

«Dere har båret den til *Nidaros*?» sa en stemme.

«Ja», sa Jorid. «Unnskyld.»

Da begynte damen i den andre enden å le. Hun lo så lenge at Wiktor også begynte. Så ble hun stille igjen, på en annen måte.

«Går det tog i morgen, tror du?» sa hun.`,
    { snakk: "Lag 4 gjorde en stor jobb for et fremmed menneske, og det de gjorde, var feil.\n\na) Var det bortkastet?\n\nb) Hva ville Kant sagt, som så på viljen og regelen? Hva ville Mill sagt, som så på følgene?", navn: "Godt ment" }
  ], oppg: [
    { grad: 1, sp: "Se på figuren med dagene.\na) Hvor sov Torbjørg natt til lørdag 5. juni?\nb) Hvor sov lag 4 natt til søndag 13. juni?", linjer: 2, svar: "a) På Hellberg. b) På Hellberg." },
    { grad: 2, sp: "Hvor langt fikk Torbjørg gått før kneet sviktet? Hvor mye hadde hun igjen til Verdal, som ligger 88 kilometer fra Nidaros?", linjer: 2, svar: "Hun kom 77 kilometer (båtturen er ikke regnet med). Hun hadde 88 − 77 = 11 kilometer igjen, altså omtrent én dag." },
    { grad: 3, sp: "Forklar bekreftelsesfella med egne ord, og gi et eksempel fra sport, spill eller venner.", linjer: 4, svar: "Eksempel: Du ser etter det som passer med det du alt tror. Hvis du tror at dommeren er imot laget ditt, legger du merke til hver feil han gjør mot dere, men ikke de han gjør mot de andre." },
    { grad: 3, sp: "Hvilket av de fem sporene synes du laget burde ha skjønt først? Hvorfor?", linjer: 3, svar: "Eksempel: Sola. Leden går mot sørvest, så om morgenen har de som går til Nidaros, sola bak seg. En som får sola i ansiktet, må gå den andre veien. Du kan også velge et annet spor hvis du begrunner det." },
    { grad: 4, sp: "Hawra spurte hver dag: «Hvordan vet du det?» Likevel fant hun ikke svaret alene. Hva mer måtte til?", linjer: 4, svar: "Eksempel: Hun spurte om grunnene, men laget fant ikke fram til en annen forklaring som passet bedre. De måtte ha snudd hele spørsmålet: Hva om hun ikke skulle til Nidaros? Og de trengte Vebjørn, som visste noe de ikke visste." },
    { grad: 5, sp: "Finnes det situasjoner der det er bedre å stole på det man tror, enn å lete etter grunner til at man tar feil? Drøft med ett eksempel for og ett imot.", linjer: 6, svar: "Eksempel: For: Når en venn blir anklaget for noe, kan det være riktig å stole på henne til noe annet er vist. Hvis jeg lette etter bevis mot henne hele tida, ville vi ikke vært venner. Imot: En lege som er sikker på hva som feiler deg, bør likevel sjekke, for det kan være farlig å ta feil." }
  ] }
], sam: [
  "Mange religioner og livssyn mener at vi skal passe på jorda for dem som kommer etter oss, men grunnene er ulike.",
  "Klima handler også om rettferdighet. Noen slipper ut mye, og andre blir rammet hardest.",
  "I Trondheim ligger spor etter norrøn tid, katolsk tid, reformasjon, samisk kamp, jødisk liv og nye religioner innenfor en kort spasertur.",
  "Bekreftelsesfella er at vi ser det som passer, og bortforklarer resten. Let etter det som kan vise at du tar feil.",
  "Torbjørg var på vei hjem fra Nidaros. Laget bar steinen feil vei, med gode grunner."
], samf: dagslutt(9, "10 → 0 km", ["Vi er framme. Steinen er ikke det.", "Torbjørg, Verdal. Tante til Vebjørn.", "I morgen: toget nordover. Én time og 41 minutter.", "Hvorfor lot hun den ikke bli her?"]) };
return [kap9]; }];
}
