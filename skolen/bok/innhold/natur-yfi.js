/* Naturfag VG1 yrkesfag, kapittel 9: gård, skog og hav. Tråden: jordet, og tønna av staurer (minimumsloven).
   Kilder: SSB (arealbruk 2026), KOSTRA/Landbruksdirektoratet (1793 dekar dyrka jord omdisponert i 2025, lavest siden 1967, mål under 2000), Norsk rødliste 2021 (arealendringer påvirker omtrent ni av ti truede arter),
   gjødselbrukforskriften av 29.1.2025 (fosfor 3,5 kg per dekar ut 2027, så 2,8 og 2,5, og 2,3 fra 2033; Rogaland har 2,7 og Troms og Finnmark egne tall), Miljødirektoratet 2025 (jordbruk omtrent 10 % av utslippene), regjeringen/statsforvalteren (Oslofjorden: avløp og jordbruk rundt 75 % av det mest tilgjengelige nitrogenet), NIBIO (avløp: 12 g nitrogen og 1,8 g fosfor per person og døgn).
   Jordet: 925 m² : 25 m² = 37 biler, 37 · 2,4 = 88,8 personer, og en tredel kommer med bil: 266. Større vifte: 7000 : 26 = 269. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, KULL, TRE, TREM, LAAVE, JORD, LYSGRONN, HAVRE, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, boks, staurer } = BOKER["natur-yf"].v;
/* ---------- Åkeren med to striper ---------- */
const striper = () => { const r = terning(23), aks = (x, h) => strek(`M${x} 196V${196 - h}`, "#9a8a3c", 2.2) + (h > 40 ? E(x, 196 - h - 7, 4, 10, "#d9b64a", 1.4) : E(x, 196 - h - 4, 2.6, 6, "#b9b45a", 1.2)); return fig(640, 236, R(0, 0, 640, 200, "#dcebf4", 8, 0) + P("M0 118Q160 92 320 112T640 98V200H0Z", "#a9c08a", 0) + R(0, 196, 640, 40, JORD, 0, 0) + seri(105, i => { const x = 6 + i * 6, lav = (x > 208 && x < 258) || (x > 356 && x < 406); return aks(x, lav ? 18 + r() * 12 : 74 + r() * 20); }) + strek("M208 212H258M356 212H406", "#f3e6cf", 4) + TX(320, 228, "to striper, 40 cm brede", { s: 18, f: "#f7efe0" }), "En kornåker sett fra siden. Kornet står høyt nesten overalt, men i to smale striper er det bare en firedel så høyt", 600); };
const arealer = () => soylediagram([["skog", 38, "#6f9a5d"], ["åpen mark", 36, "#c9cf9a"], ["bart fjell", 9, "#b9bec4"], ["myr", 5.5, "#b08a5a"], ["jordbruk", 3.5, "#e3b94a"], ["bebygd", 1.8, "#c96f5a"]], { b: 600, h: 270, xn: "", yn: "prosent av landarealet i Norge (SSB, 2026)", alt: "Søylediagram: skog 38 prosent, åpen mark 36, bart fjell 9, myr 5,5, jordbruk 3,5 og bebygd 1,8 prosent" });
/* ---------- To måter å hogge på ---------- */
const hogst = () => { const gran = (x, h, f = "#4d7a4a") => R(x - 3, 168 - h * .16, 6, h * .16, "#7a5636", 0, 1.2) + P(`M${x} ${168 - h}L${x + h * .2} ${168 - h * .5}H${x + h * .12}L${x + h * .27} ${168 - h * .13}H${x - h * .27}L${x - h * .12} ${168 - h * .5}H${x - h * .2}Z`, f, 1.6), stubbe = x => R(x - 6, 158, 12, 10, "#c9a26b", 1, 1.6) + E(x, 158, 6, 2.4, "#ecd6ab", 1.2); return fig(640, 214, R(0, 0, 308, 172, "#e1edf3", 6, 0) + R(332, 0, 308, 172, "#e1edf3", 6, 0) + strek("M0 169H308M332 169H640", "#6f8f55", 5) + [30, 62, 96, 128, 160, 192, 224].map(stubbe).join("") + gran(268, 132) + gran(294, 92) + strek("M8 168h2", S, 0) + [356, 398, 470, 512, 586, 620].map((x, i) => gran(x, [128, 72, 138, 58, 120, 86][i], i % 2 ? "#7ba35f" : "#4d7a4a")).join("") + [434, 548].map(stubbe).join("") + TX(154, 202, "flatehogst", { s: 21 }) + TX(486, 202, "lukket hogst", { s: 21 }), "To skogsbilder. Til venstre flatehogst med mange stubber og to trær igjen. Til høyre lukket hogst med trær i ulike høyder og to stubber", 610); };
const kvote = () => { const lop = k => { let b = 1000; return seriL(9, i => { const p = [i, Math.max(0, b)]; b = b * 1.2 - k; return p; }); }, seriL = (n, f) => Array.from({ length: n }, (_, i) => f(i)); const a = [[0, 1000], [1, 1050], [2, 1110], [3, 1182], [4, 1268.4], [5, 1372.1]], c = [[0, 1000], [1, 950], [2, 890], [3, 818], [4, 731.6], [5, 627.9], [6, 503.5], [7, 354.2], [8, 175]]; return diagram({ x: [0, 8, 1], y: [0, 1400, 200], xn: "år", yn: "fisk i bestanden (tonn)", b: 500, h: 300, L: 56, serier: [{ p: a, f: GRONN, glatt: false, navn: "fanger 150", sted: [6.2, 1330] }, { p: [[0, 1000], [8, 1000]], f: BLA, glatt: false, punkt: false, navn: "fanger 200", sted: [6.6, 1040] }, { p: c, f: ROD, glatt: false, navn: "fanger 250", sted: [3.4, 560] }], alt: "Diagram over en fiskebestand på 1000 tonn. Fanger man 150 tonn i året, vokser den. Med 200 holder den seg. Med 250 er det nesten tomt etter åtte år", maks: 500 }); };
/* ---------- Kroppen i grunnstoffer ---------- */
const kroppen = () => { const l = [["O", 65, "#e58f7c"], ["C", 18, "#8d959e"], ["H", 10, "#e9edf1"], ["N", 3, "#8fb4e0"], ["Ca", 1.5, "#e6d9a8"], ["P", 1, "#f0b45a"], ["andre", 1.5, "#b9d3a4"]]; let x = 6; const u = l.map(([n, v, f]) => { const b = v * 6.28, s = R(x, 30, b, 64, f, 0, 1.8) + (v > 9 ? TX(x + b / 2, 70, `${n}  ${tall(v)} %`, { s: n === "H" ? 16 : 20 }) : ""); x += b; return s; }).join(""); return fig(640, 178, u + [[593, "N 3 %", 520], [607, "Ca 1,5 %", 0]].slice(0, 0).join("") + [["N 3 %", 596.5, 330], ["Ca 1,5 %", 610.6, 432], ["P 1 %", 618.5, 526], ["andre", 626.3, 602]].map(([t, a, b]) => strek(`M${a} 94L${b} 130`, S, 1.6) + TX(b, 152, t, { s: 18 })).join(""), "En stripe som viser hva kroppen er laget av etter masse: oksygen 65 prosent, karbon 18, hydrogen 10, nitrogen 3, kalsium 1,5, fosfor 1 og andre 1,5 prosent", 600); };
const avling = () => diagram({ x: [0, 20, 5], y: [0, 600, 100], xn: "kg nitrogen per dekar", yn: "kg korn per dekar", b: 480, h: 290, L: 52, serier: [{ p: [[0, 250], [5, 420], [10, 530], [15, 560], [20, 560]], f: GRONN }], alt: "Diagram: avlingen er 250 kilo uten nitrogen, 420 ved 5, 530 ved 10, 560 ved 15 og 560 ved 20 kilo per dekar", maks: 480 });
/* ---------- Tønna ---------- */
const tonne = (l, alt, enhet = "") => { const n = l.length, b = Math.min(62, 560 / n), x0 = 320 - n * b / 2, min = Math.min(...l.map(q => q[1])), H = v => 34 + v * 150, Y = 216; return fig(640, 262, l.map(([, v, f], i) => R(x0 + i * b, Y - H(v), b, H(v), f || TRE, 2, 2.2)).join("") + `<rect x="${x0}" y="${Y - H(min)}" width="${n * b}" height="${H(min)}" fill="#6fa8dc" opacity=".42"/>` + strek(`M${x0} ${Y - H(min)}H${x0 + n * b}`, BLA, 3.4) + strek(`M${x0} ${Y - 26}H${x0 + n * b}M${x0} ${Y - 8}H${x0 + n * b}`, KULL, 4) + l.map(([t, v, , tal], i) => TX(x0 + (i + .5) * b, Y + 24, t, { s: 17.5 }) + (tal ? TX(x0 + (i + .5) * b, Y - H(v) - 7, tal, { s: 17.5, v: 500 }) : "")).join("") + (enhet ? TX(320, 258, enhet, { s: 17, v: 500 }) : ""), alt, 600); };
const tonneN = () => tonne([["N", .95], ["P", .8], ["K", .42, "#e0a15a"], ["vann", .88], ["lys", 1], ["pH", .72], ["luft", .9]], "En tønne av staver med ulik høyde: N, P, K, vann, lys, pH og luft. Staven for K er lavest, og vannet i tønna når bare opp til den");
const tonneL = () => { const l = [["dører", 330], ["suppe", 360], ["buss", 300], ["luft", 269], ["strøm", 310], ["vann", 400], ["kjøling", 320], ["jordet", 266]]; return tonne(l.map(([n, v]) => [n, (v - 200) / 200, n === "jordet" ? "#e0a15a" : TRE, v]), "Tønna med staurene: dører 330, suppe 360, buss 300, luft 269, strøm 310, vann 400, kjøling 320 og jordet 266. Jordet er lavest"); };
/* ---------- Sekken og jorda ---------- */
const sekk = () => fig(360, 250, P("M60 26Q180 6 300 26L312 232Q180 246 48 232Z", "#f4f1e8", 3) + strek("M62 40Q180 22 298 40", S, 2) + TX(180, 84, "22-3-10", { s: 46 }) + ["N", "P", "K"].map((t, i) => TX([112, 183, 246][i], 118, t, { s: 26, f: [BLA, ORANSJE, GRONN][i] })).join("") + TX(180, 166, "40 kg", { s: 28 }) + TX(180, 204, "mineralgjødsel", { s: 21, v: 500 }), "En sekk mineralgjødsel på 40 kilo merket 22-3-10. Under tallene står bokstavene N, P og K", 300);
const pakking = () => { const r = terning(57), felt = (x, tett) => { const l = []; for (let i = 0; i < 9000 && l.length < (tett ? 150 : 74); i++) { const q = [x + 14 + r() * 252, 34 + r() * 132, tett ? 8 + r() * 5 : 9 + r() * 7]; if (l.every(p => Math.hypot(p[0] - q[0], p[1] - q[1]) > (p[2] + q[2]) * (tett ? .82 : 1.05))) l.push(q); } return R(x, 20, 280, 160, tett ? "#5d4433" : "#cfe4f0", 4, 2.4) + l.map(([a, b, c]) => C(a, b, c, "#9b7857", 1.4)).join("") + (tett ? "" : strek(`M${x + 40} 24q18 40-6 70t20 78M${x + 176} 24q-20 46 8 82t-10 66`, "#e9f0d8", 5) + strek(`M${x + 210} 130q24-14 46 6`, "#d98a8a", 8)) ; }; return fig(640, 216, felt(20, false) + felt(340, true) + TX(160, 208, "løs jord: luft, vann, røtter", { s: 19 }) + TX(480, 208, "pakket jord", { s: 19 }), "To snitt gjennom jord. I løs jord er det rom mellom kornene med luft, vann, røtter og en meitemark. I pakket jord ligger kornene tett uten rom", 600); };
const kortgard = () => { const l = [["areal", "lite jord,\nmye om den", "#f7e8b5"], ["kretsløp", "atomer blir\naldri brukt opp", "#dbe8f5"], ["minimum", "det laveste\nbestemmer", "#fbe3d6"], ["gjødsel", "nok, og\nikke mer", "#e2ecd5"]]; return fig(640, 112, l.map(([a, b, f], i) => R(i * 162, 0, 154, 110, f, 8, 2) + TX(i * 162 + 77, 32, a, { s: 21 }) + TX(i * 162 + 77, 66, b, { s: 18, v: 500 })).join(""), "Fire kort. Areal: lite jord, mye om den. Kretsløp: atomer blir aldri brukt opp. Minimum: det laveste bestemmer. Gjødsel: nok, og ikke mer", 620); };

BOKER["natur-yf"].mer = [...(BOKER["natur-yf"].mer || []), () => [

/* ==================== 9 GÅRD, SKOG OG HAV ==================== */
{ navn: "Gård, skog og hav", f: striper(),
  laer: ["undersøke hva som skjer med natur og næring når et areal brukes på nye måter", "forklare hvorfor noen grunnstoffer er viktige for liv, og hvordan vi endrer kretsløpene", "regne ut gjødsel og bruke minimumsloven", "velge løsninger som jorda, vannet og folk kan leve med"],
  inn: [
    `En kornåker i august. Kornet står i hoftehøyde. Men i to smale striper når det så vidt over anklene.

Det er sådd det samme kornet, på samme dag, med samme gjødsel. Bonden har ikke gjort noe galt i år. Det som skjedde, skjedde for to år siden og tok et halvt minutt.

Hva var det?`,
    `Kapitlet handler om det som er under støvlene, og som de fleste går over uten å tenke på. Ellen går på naturbruk. Hun er den eneste av de ti som sier nei til noe.`
  ],
  del: [
  { navn: "Kampen om plassen", ferd: ["nfy-arealbruk"], antall: [1, 1, 0, 1, 0], inn: [
    `Norge ser stort ut på kartet. Se på hva det består av.`,
    { f: arealer(), t: "Resten er vann, is og andre arealer." },
    `Bare 3,5 prosent er **jordbruksareal**, og bare en liten del av det er god jord for matkorn. I Danmark er det over halvparten. Matjorda vår er dessuten ofte der det er lettest å bygge: flatt, sentralt og nær veien.

En centimeter matjord bruker gjerne flere hundre år på å bli til. Legger du asfalt på den, er den i praksis borte. Å ta vare på den heter **jordvern**.`,
    { eks: "I 2025 ble 1793 dekar dyrka jord godkjent til andre formål enn landbruk. Det var det laveste tallet siden målingene startet i 1967. Hvor mye mat er det?", los: ["Ett dekar er 1000 m². Én fotballbane er omtrent 7 dekar, så det er rundt 250 baner.", "Med 560 kg korn per dekar: $1793\\cdot560\\approx1\\,000\\,000$ kg korn *hvert år*.", "Ett brød trenger rundt et halvt kilo mel. Det er altså i størrelsesorden to millioner brød i året, for alltid.", "Målet er under 2000 dekar i året innen 2030. Det er nådd, men tallet legges oppå det som er bygd ned før."] },
    `### Et økosystem er ikke et kart

Et **økosystem** er alt levende i et område og det ikke-levende rundt: jord, vann, lys og klima. Tar du bort en bit, forandrer resten seg.`,
    { f: F.bilde("arealbruk", { navn: true, anim: false }), t: "Det er fortsatt skog igjen på det nederste bildet. Likevel er det et annet sted for dyrene." },
    `Når veier og hytter deler skogen i småbiter, kan elgen miste trekkveien og fuglen miste roen, selv om 90 prosent av trærne står. Ni av ti truede arter i Norge er påvirket av at arealer endres (Rødlista 2021). Noen arter trenger det motsatte av vill natur: Enger som er slått og beitet i hundrevis av år, har blomster som forsvinner når beitinga tar slutt. Bonden er da en del av økosystemet.

### Myra`,
    { f: F.bilde("myr", { navn: ["myrull", "molte", "soldogg", "torvmose", "torv", "leire"], anim: false }), t: "Torva er planterester som aldri råtnet, fordi det er for vått og for lite oksygen." },
    `En myr har samlet karbon i tusenvis av år, og den holder på vann som en svamp. Grøftes den, kommer lufta til. Da begynner nedbryterne på en jobb som har ventet siden istida, og karbonet går opp som CO₂. Derfor er det som hovedregel forbudt å dyrke opp ny myr. Skal du legge en vei, er spørsmålet «må den gå akkurat *der*?» verdt en times ekstra planlegging.

### Skogen

Skogbrukeren kan hogge alt på en gang (**flatehogst**) eller noen trær om gangen (**lukket hogst**).`,
    { f: hogst(), t: "To måter å hente ut tømmer på." },
    { tab: [["", "Flatehogst", "Lukket hogst"], ["økonomi", "billigst per tre", "dyrere, flere turer"], ["ny skog", "mye lys, plantes", "fornyer seg selv der det går"], ["dyr og sopp", "stor endring på en gang", "skogen er der hele tida"], ["passer ikke", "bratt, vått, gammel skog", "der trærne lett blåser ned"]] },
    `Uansett metode skal det stå igjen noen gamle trær, og en **kantsone** mot bekken. Den holder på jorda, skygger for ørreten og er vei for dyrene.

### Havet

En fiskebestand er som penger på konto. Lever du av renten, varer den evig.`,
    { eks: "En bestand er på 1000 tonn og vokser 20 prosent i året. Hvor mye kan fiskes?", f: kvote(), los: ["Veksten: $1000\\cdot0{,}20=200$ tonn. Fiskes akkurat det, holder bestanden seg.", "Fiskes 250, er det 950 igjen. Neste år blir veksten bare 190. Det går saktere i starten og fortere mot slutten.", "Forskjellen på 200 og 250 virker liten på kaia. I løpet av det niende året er bestanden borte.", "I virkeligheten varierer veksten med mat, temperatur og rovdyr. Derfor settes kvoten med margin, og den justeres hvert år."] },
    `**Oppdrett** gir mye mat og arbeid langs kysten. Lakselus, rømt fisk og avfall under merdene kan skade villfisken og bunnen. Lukkede anlegg kan løse mye av det, men koster mer og bruker strøm til pumper.

### Den som var der først

Reindrift og annet utmarksbruk bygger på kunnskap som er gitt videre i mange generasjoner. Reinen flytter mellom beiter gjennom året, og én vei på feil sted kan stenge en trekkvei som har vært brukt i flere hundre år. Skal et område tas i bruk til noe nytt, må du derfor spørre tre ting: Hva skjer med naturen, hva skjer med pengene, og hva skjer med *folkene* som bruker det i dag?`,
    { snakk: "Kommunen skal bygge ny ungdomsskole. Tomt A er fulldyrka jord ved busstoppet. Tomt B er skog to kilometer unna og krever ny vei og skolebuss. Tomt C er en nedlagt fabrikk med forurenset grunn som må renses for 20 millioner. Hvilken velger dere? Hvem må høres?" }
  ], oppg: [
    { grad: 1, sp: "Hvor stor del av Norge er jordbruksareal?\na) 3,5 prosent\nb) 15 prosent\nc) 38 prosent\nd) 60 prosent", svar: "a) 3,5 prosent" },
    { grad: 2, sp: "Forklar hvorfor det slipper ut CO₂ når en myr grøftes.", svar: "I myra er det så vått at det nesten ikke er oksygen, og planterestene råtner ikke. Når vannet renner bort, kommer det luft til. Da kan bakterier og sopp bryte ned torva, og karbonet blir til CO₂." },
    { grad: 3, sp: "En fiskebestand på 800 tonn vokser 15 prosent i året. Hvor mye kan fiskes uten at bestanden minker? Hva er bestanden etter ett år hvis det fiskes 160 tonn?", svar: "800 · 0,15 = 120 tonn.\nMed 160: 800 + 120 − 160 = 760 tonn." },
    { grad: 4, sp: "En hyttebygger sier: «Vi bruker bare 2 prosent av fjellområdet, så 98 prosent er urørt.» Hva mangler i regnestykket?", svar: "Tallet teller bare tomtene. Veier, løyper, støy, lys og hunder påvirker et mye større område rundt. Rein og villrein holder seg gjerne flere kilometer unna. En vei kan i tillegg dele området i to, slik at dyrene ikke kommer til beitet på den andre siden.\nSpørsmål: Hvor ligger de 2 prosentene? Er det midt i en trekkvei eller ved siden av hytter som alt er der? Er det myr?" },
    { grad: 5, sp: "En gårdbruker vil slutte med sauer og plante gran på beitet. Drøft følgene for klima, arter, landskap og økonomi, og kom med ett forslag som er et kompromiss.", svar: "Klima: Skogen tar opp CO₂ mens den vokser. Det blir også mindre metan. Men mørk skog reflekterer mindre sollys enn åpen mark om vinteren, og noe karbon slipper ut når jorda bearbeides.\nArter: Blomsterenger med lang beitehistorie har mange truede arter, og de forsvinner i skyggen. En tett granskog har færre.\nLandskap: Utsikt og ferdsel endres i 70 år.\nØkonomi: Sau krever arbeid hver dag og gir ofte lite. Skog gir inntekt først om en generasjon.\nKompromiss: Plant på den delen som alt gror igjen, og behold den artsrike enga med leid beiting. Få noen til å kartlegge plantene først.\nGode svar skiller mellom ulike deler av arealet i stedet for å velge alt eller ingenting." }
  ] },

  { navn: "Atomer på rundtur", ferd: ["nfy-grunnstoffer"], antall: [1, 1, 1, 1, 0], inn: [
    `Kroppen din er satt sammen av de samme atomene som en ku, en bjørk og en brødskive. Bare blandingen er forskjellig.`,
    { f: kroppen(), t: "Et menneske etter masse. Det er mye oksygen fordi vi er mye vann." },
    { tab: [["Grunnstoff", "Hva livet bruker det til"], ["karbon (C)", "skjelettet i alle store molekyler"], ["nitrogen (N)", "proteiner, DNA og klorofyll"], ["fosfor (P)", "DNA, bein og energistoffet ATP"], ["kalium (K)", "styrer vannet i planter, nerver hos oss"], ["magnesium (Mg)", "midt i klorofyllet"], ["jern (Fe)", "frakter oksygen i blodet"]] },
    `Et atom blir aldri brukt opp. Karbonet i kinnet ditt kan ha vært i en mammut. Det går i **kretsløp**.

### Karbon`,
    { f: F.bilde("karbonkretslop", { navn: true, anim: false }), t: "Karbonkretsløpet. De naturlige pilene er omtrent like store begge veier. Pila opp fra kull, olje og gass går bare én vei." },
    `Planter bygger seg selv av luft. Fotosyntesen tar CO₂ og vann og lager sukker, og av sukkeret lages ved, halm og poteter. Når noe spises, råtner eller brenner, går karbonet tilbake. Regnskapet går opp. Det vi har endret, er at vi henter karbon som har ligget begravd i millioner av år, og slipper det ut på noen tiår.`,
    { eks: "En kubikkmeter granvirke inneholder omtrent 200 kg karbon. Hvor mye CO₂ har treet tatt ut av lufta?", los: ["Ett karbonatom veier 12, og to oksygenatomer veier $2\\cdot16=32$. CO₂ veier altså 44.", "Hver 12 kg karbon svarer til 44 kg CO₂: $200\\cdot\\dfrac{44}{12}\\approx733$ kg.", "Låven til Gudrun har kanskje 60 kubikkmeter tre. Det er omtrent 44 tonn CO₂, lagret i veggene siden 1920-tallet.", "Rives og brennes den, er det ute igjen på en ettermiddag. Det er ett av argumentene for å pusse opp."] },
    `### Nitrogen

Lufta er 78 prosent nitrogen. Du puster det inn og ut hele dagen uten å få brukt et eneste atom. De to nitrogenatomene i N₂ holder så hardt i hverandre at verken du eller plantene får dem fra hverandre.

Noen bakterier klarer det. De bor i knoller på røttene til erter, bønner og kløver, og de bytter nitrogen mot sukker. Ertene i suppa til Hodan har altså gjødslet seg selv.`,
    { f: F.bilde("nitrogenkretslop", { navn: true, anim: false }), t: "Nitrogenkretsløpet. Bakterier gjør nesten hele jobben." },
    `I 1905 startet Kristian Birkeland og Sam Eyde det som ble Norsk Hydro. De brukte strøm fra fossen til å lage en lysbue så varm at nitrogen og oksygen i lufta reagerte. Senere kom en bedre metode, der nitrogen reagerer med hydrogen. Man regner med at omtrent halvparten av jordas befolkning i dag spiser mat som ikke ville vært der uten slik gjødsel. Prisen er energi og utslipp.

### Fosfor

Fosfor har ingen snarvei gjennom lufta. Det løses sakte ut av berg, går gjennom jord, planter og dyr, og ender på havbunnen.`,
    { f: F.bilde("fosforkretslop", { navn: true, anim: false }), t: "Fosforkretsløpet. Fra havbunnen og tilbake tar det millioner av år." },
    `Fosfat til gjødsel hentes fra gruver i noen få land. Det er en begrenset kilde. Samtidig skyller vi fosfor ut med avløpet og lar det renne av jordene. Å ta vare på fosforet i møkk, slam og fiskeavfall er derfor både miljøvern og beredskap.

### Når det blir for mye på feil sted`,
    { f: flytkort([["næring\ni vannet", "#fdf0c8"], ["mye\nalger", "#d5e6b5"], ["algene dør\nog råtner", "#e3d3b5"], ["oksygenet\nbrukes opp", "#d9e0e8"], ["dyra på\nbunnen dør", "#fbe3d6"]], { h: 80, s: 16.5, alt: "Fem kort med piler: næring i vannet, mye alger, algene dør og råtner, oksygenet brukes opp, dyra på bunnen dør" }), t: "Overgjødsling, eller eutrofiering." },
    `Dette har skjedd i Oslofjorden. Jordbruk og avløp står for rundt tre firedeler av det nitrogenet algene lettest kan bruke (Miljødirektoratet, 2025). Torsken, tareskogen og ålegresset har gått tilbake. Både bønder, kommuner og hyttefolk har en del av løsningen, og alle peker litt på hverandre. Naturen bryr seg ikke om hvem som sendte det.

Jordbruket står for omtrent en tidel av Norges utslipp av klimagasser. Det meste er metan fra vommen til kyr og sauer og lystgass fra gjødslet jord. Samtidig lager det mat av gras som vi ikke kan spise, holder landskapet åpent og kan lagre karbon i jorda. Begge deler er sant på en gang.`,
    { feil: "«Trær lager oksygen, så når et tre brenner, blir oksygenet borte.»", rett: "Når et tre brenner, bruker det like mye oksygen som det ga fra seg mens det vokste, og karbonet går tilbake til lufta. Atomene er de samme hele veien. Forskjellen ligger i *tida*: 80 år med vekst kan slippes ut på en time." }
  ], oppg: [
    { grad: 1, sp: "Hvilket grunnstoff er det mest av i lufta?\na) oksygen\nb) karbon\nc) nitrogen\nd) hydrogen", svar: "c) nitrogen (78 prosent)" },
    { grad: 2, sp: "Hvorfor trenger ikke en kløvereng like mye nitrogengjødsel som en åker med bygg?", svar: "Kløver har bakterier i rotknoller som tar nitrogen fra lufta og gjør det om til noe planten kan bruke. Bygg har det ikke." },
    { grad: 3, sp: "En ovn brenner 15 kg ved. Halvparten av massen er karbon. Hvor mye CO₂ blir det?", svar: "Karbon: 7,5 kg. CO₂: 7,5 · 44 : 12 = 27,5 kg. Det veier mer enn veden fordi oksygenet kommer fra lufta." },
    { grad: 4, sp: "Følg ett nitrogenatom fra lufta til en skål ertesuppe og tilbake til lufta igjen. Ta med minst fem steg og hvem som gjør jobben i hvert.", svar: "1. N₂ i lufta tas opp av bakterier i rotknollene (nitrogenfiksering).\n2. Erteplanten bygger det inn i et protein i erta.\n3. Du spiser suppa og bruker proteinet i kroppen.\n4. Det går ut med urin som urea, til renseanlegget.\n5. Bakterier gjør det om til ammonium og nitrat.\n6. Andre bakterier, uten oksygen, gjør nitratet om til N₂ (denitrifikasjon). Det går opp i lufta." },
    { grad: 5, sp: "En politiker sier: «Vi kan ikke gjøre noe med fosfor, det er jo naturlig.» Skriv et svar på omtrent 100 ord som viser at du har forstått kretsløpet, og foreslå to tiltak fra to ulike yrker.", svar: "Eksempel: «Fosfor er naturlig, men farten er ikke det. I naturen tar det millioner av år fra havbunnen og tilbake til jorda. Vi flytter det fra gruver til åker til fjord på noen måneder. Da har vi to problemer: for lite igjen i gruva og for mye i fjorden.\nBonden kan ta jordprøver og bare gjødsle der det mangler, og spre møkk når plantene vokser.\nRørleggeren og kommunen kan skille regnvann fra kloakk, så renseanlegget ikke renner over når det regner. Da blir fosforet igjen i slammet, og slammet kan bli gjødsel.»\nGode svar har tid (fart), sted (feil sted) og to konkrete yrker." }
  ] },

  { navn: "Nok, og ikke mer", ferd: ["nfy-gjodsling"], antall: [1, 1, 1, 1, 0], inn: [
    `Når du kjører korn ut av en åker, kjører du nitrogen, fosfor og kalium med på lasset. Fortsetter du slik uten å gi noe tilbake, blir jorda fattigere for hvert år. Derfor gjødsler vi. Kunsten er å gi nok, men ikke for mye.

### Det levende laget`,
    { f: F.bilde("jordsmonn", { navn: true, anim: false }), t: "Jordsmonnet. Det meste av livet er i de øverste 20 centimeterne." },
    `En teskje god jord kan ha flere hundre millioner bakterier. Sammen med sopp og meitemark lager de **mold** av døde planter. Mold holder på vann og næring, og den limer jorda sammen i små klumper med hulrom mellom. Hulrommene er like viktige som jorda. Der går luft, vann og røtter.

### Den laveste staven

Over hundre år før noen laget en app for det, fant kjemikere ut hvordan planter prioriterer. **Minimumsloven** sier at det stoffet det er *minst av i forhold til behovet*, bestemmer hvor mye som vokser. Tenk på en tønne der stavene er ulikt lange.`,
    { f: tonneN(), t: "Vannet når bare så høyt som den laveste staven. Her er det kalium (K)." },
    `Mangler planten kalium, hjelper det ikke å gi mer nitrogen. Det er som å bestille flere kokker når det er oppvasken som er flaskehalsen. Finn den laveste staven, løft *den*, og finn så den neste.

### Les sekken`,
    { f: sekk(), side: true },
    `Tre tall på sekken forteller hvor mange prosent det er av **N**, **P** og **K**. Resten er andre stoffer som følger med. Det er masseprosent, den samme som i kapittel 7.

Nitrogen gir blader og protein. Fosfor gir røtter og energi. Kalium gir planter som tåler tørke og frost.`,
    { eks: "En åker på 30 dekar trenger 11 kg nitrogen per dekar. Hvor mange sekker på 40 kg 22-3-10 trengs, og hvor mye fosfor følger med?", los: ["Gjødsel per dekar: $11:0{,}22=50$ kg.", "Hele åkeren: $50\\cdot30=1500$ kg. Sekker: $1500:40=37{,}5$, altså 38.", "Fosfor: $50\\cdot0{,}03=1{,}5$ kg per dekar.", "Grensen for fosfor er 3,5 kg per dekar ut 2027 og 2,3 de fleste steder fra 2033. Her er vi under. Men har åkeren fått husdyrgjødsel også, må den regnes med."] },
    `### Det siste kiloet`,
    { f: avling(), t: "Avling av korn med ulik mengde nitrogen (eksempeltall)." },
    { eks: "Korn gir 4 kr per kilo. Nitrogen koster 20 kr per kilo. Lønner det seg å gå fra 5 til 10 kg? Fra 10 til 15? Fra 15 til 20?", los: ["5 → 10: $530-420=110$ kg korn mer $=440$ kr. Kostnad: $5\\cdot20=100$ kr. Ja, klart.", "10 → 15: 30 kg mer $=120$ kr mot 100 kr. Så vidt.", "15 → 20: 0 kg mer mot 100 kr. Nei. Og nå går hele nitrogenet et annet sted: til bekken eller til lufta som lystgass.", "Grensen for lommeboka og grensen for miljøet ligger nesten på samme sted. Slik er det ofte, men ikke alltid."] },
    `### Surt eller passe

pH avgjør om plantene får tak i næringen som alt er der. De fleste kulturplanter liker 6 til 6,5. Er jorda for sur, sprer bonden **kalk**, den samme kalken som sitter i vannkokeren din. Blåbær og rododendron vil derimot ha det surt. En **jordprøve** koster lite og viser både pH og næring. Den som gjødsler uten, gjetter.

### Møkk er ikke avfall

Husdyrgjødsel og kompost er næring på vei rundt en gang til, og de gir mold i tillegg. Men de må spres når noe vokser og kan ta imot. Sprer du på frossen jord, renner det av. Regelverket fra 2025 har frister for når på året møkka kan spres, og grensen for fosfor blir strengere fram mot 2033.`,
    { regel: "Når møkk røres i en tank eller kjeller, frigjøres **hydrogensulfid**. Den kan slå ut et menneske på sekunder. I små mengder lukter den råtne egg. I store mengder lammer den luktesansen, så *ingen* lukt er ikke trygt.\n\n- Gå aldri ned i en gjødseltank.\n- Full lufting, og ingen dyr eller folk i rommet når møkka røres.\n- Faller noen om: **Ikke gå etter.** Ring 113 og 110. Mange har dødd fordi de ville redde den første.", navn: "Gassen i kjelleren" },
    `### Stripene i åkeren

Så var det de to stripene først i kapitlet. For to år siden, etter mye regn, kjørte en lastebil over åkeren for å spare en omvei.`,
    { f: pakking(), t: "Samme jord før og etter at noe tungt har kjørt over den mens den var våt." },
    { eks: "Hvor stort er trykket under en personbil på 1500 kg med dekk som til sammen har 0,08 m² mot bakken? Sammenlign med en traktor på 6000 kg med brede dekk på til sammen 1,5 m².", los: ["Bil: $\\dfrac{1500\\cdot9{,}81}{0{,}08}\\approx184\\,000$ N/m², altså 184 kPa.", "Traktor: $\\dfrac{6000\\cdot9{,}81}{1{,}5}\\approx39\\,000$ N/m² $=39$ kPa.", "Bilen veier en firedel, men trykker nesten fem ganger så hardt.", "Er jorda tørr, tåler den en del. Er den våt, fungerer vannet som smøring. Kornene glir tett sammen, hulrommene forsvinner, og røttene finner verken luft eller vann."] },
    `Dyp **jordpakking** kan vare i tiår. Meitemark og tele retter opp litt av gangen. En anleggsgartner, en telefonmontør og en festivalarrangør kan alle gjøre den skaden, og ingen av dem ser den før kornet kommer opp.`
  ], oppg: [
    { grad: 1, sp: "Hva betyr tallene på en sekk merket 12‑4‑18?", svar: "12 prosent nitrogen (N), 4 prosent fosfor (P) og 18 prosent kalium (K) av massen." },
    { grad: 2, sp: "Hvor mange kilo nitrogen er det i en sekk på 25 kg merket 18-3-15?", svar: "25 · 0,18 = 4,5 kg." },
    { grad: 3, sp: "Jordprøven på et skifte viser pH 6,3, høyt fosfor og svært lavt kalium. Bonden vil gi 22-3-10. Hva ville du sagt?", svar: "Kalium er den laveste staven. 22-3-10 har mest nitrogen og gir fosfor som ikke trengs. Velg en gjødsel med mye kalium og lite eller ikke noe fosfor. pH er fin, så det trengs ikke kalk." },
    { grad: 4, sp: "En hageeier gir plenen dobbel dose gjødsel før et varslet regnvær «så det løser seg godt». Forklar minst tre ting som kan gå galt.", svar: "1. Plenen bruker ikke mer enn den trenger. Resten er bortkastede penger.\n2. Kraftig regn vasker nitrogen og fosfor ut i avløp og bekk, og gir alger.\n3. For mye salt ved røttene trekker vann *ut* av graset (osmose), og plenen blir gul, som om den var svidd.\n4. Noe nitrogen går ut som lystgass, en sterk klimagass.\nBedre: halv dose to ganger, lett vanning etterpå, og en jordprøve først." },
    { grad: 5, sp: "En bonde har for mye husdyrgjødsel, naboen dyrker korn uten dyr og kjøper mineralgjødsel. Lag et forslag til samarbeid. Ta med fordeler, tre praktiske problemer og hvordan dere vil løse dem.", svar: "Forslag: Naboen tar imot møkk om våren og betaler med halm til strø.\nFordeler: Fosforet går i kretsløp, kornbonden får mold og sparer sekker, dyrebonden holder seg under fosforgrensen.\nProblemer: 1. Transport: Møkk er mest vann og tung. Løsning: bare til skiftene som er nærmest, eller skille ut det tørre. 2. Tunge vogner på våt jord. Løsning: slange i stedet for vogn, eller vent til det tørker. 3. Ujevnt innhold. Løsning: ta en prøve av møkka, regn ut N, P og K, og fyll på med litt mineralgjødsel der staven er lavest.\nAndre: ugrasfrø, smitte mellom gårder, lukt for hyttenaboene. Avtalen bør skrives ned." }
  ] },

  { navn: "Test deg selv", km: "KM13918 KM13919", inn: [
    `### Stauren til Ellen

En tredel av gjestene kommer i bil, viste undersøkelsen til Emil i kapittel 3. Bilene må stå et sted. Ved siden av låven ligger et jorde på seks dekar, flatt og fint.

«Problemet løst», sier Emil. «Der er det plass til over to hundre.»

«Nei», sier Ellen.

Hun har gravd et hull. Det er november, jorda er våt som en svamp, og den holder tolv plansjer med kløver og timotei i live til våren. Hun viser dem de to stripene fra åkeren til naboen.

De får bruke gårdsplassen, som er av grus: 925 kvadratmeter. Hver bil trenger 25 når det skal være plass til å kjøre ut og en fri vei for ambulansen.`,
    { eks: "Hvor mange gjester gir plassen rom for?", los: ["Biler: $925:25=37$.", "Folk i bilene, med 2,4 i hver: $37\\cdot2{,}4\\approx88{,}8$.", "De er en tredel av alle: $88{,}8\\cdot3\\approx266$."], navn: "Tallet på døra: jordet" },
    `Så gjør Ellen noe ingen andre har gjort. Hun tar ned staurene fra veggen og setter dem i en ring.

«Dette er minimumsloven», sier hun. «Det er ikke nok å ha mye av det meste.»

De løfter den laveste først. Lufta sto på 240. Yusuf har sagt at strømmen holder til den store vifta, så den blir 269. Gulvet tar de bort, for det tåler mer enn alt annet.`,
    { f: tonneL(), t: "Åtte av staurene som en tønne. Nå er det jordet som er lavest." },
    { eks: "Hva er neste stav å løfte, og bør de gjøre det?", navn: "Mønstersvar: når er det nok?", los: ["**Laveste stav** er jordet med 266. Så kommer lufta med 269.", "**Løfter de jordet** til for eksempel 300, bestemmer lufta. Gevinsten er bare tre gjester.", "**Kostnaden** er pakket jord som kan gi dårligere avling i mange år, og et løfte til Gudrun som er brutt.", "**Alternativ:** Tre gjester til kan gå, sykle eller ta bussen. Det koster ingenting.", "**Konklusjon:** De lar jordet være. En stav skal bare løftes hvis det er verdt det, og hvis den neste ikke står rett bak."] },
    `Legg merke til at Ellen ikke vant diskusjonen med å si at hun er glad i jorda. Hun viste to striper, et tall og et alternativ. Det er slik du får gjennomslag når du er den eneste i rommet som sier nei.

### Regnskapet for et jorde

Emil gir seg ikke helt. «Hva koster det egentlig, hvis vi betaler?»`,
    { eks: "Jordet gir 600 kg høy per dekar. Høy koster 3 kr per kilo. Biler på seks dekar gir 20 prosent mindre avling i fem år. Hva er tapet?", los: ["Vanlig avling: $6\\cdot600=3600$ kg, verdt $3600\\cdot3=10\\,800$ kr i året.", "20 prosent av det: 2160 kr. I fem år: 10 800 kr.", "Det er mindre enn Emil hadde trodd. Billettene til tre gjester dekker det likevel ikke.", "Dessuten står ikke alt i regnskapet: vannet som blir stående, naboens drenering, og at jorda skal brukes av noen som ikke er født ennå."], navn: "Kan vi betale oss ut av det?" },
    `Tallene er eksempler, og svaret ville blitt et annet med andre priser. Poenget er rekkefølgen: Regn først, og skriv så ned det du *ikke* fikk regnet på. Den andre lista er ofte den viktigste.

### Det som blir igjen etter en fest

Ellen har en ting til. Utenfor låven skal det stå leide toaletter.`,
    { eks: "Norske renseanlegg regner med 12 gram nitrogen og 1,8 gram fosfor per person i døgnet. Det meste kommer fra kroppen. Hvor mye legger 250 gjester igjen på åtte timer, hvis det var jevnt fordelt over døgnet?", los: ["Åtte timer er en tredel av et døgn.", "Nitrogen: $12\\cdot250:3=1000$ gram, altså 1 kg.", "Fosfor: $1{,}8\\cdot250:3=150$ gram.", "Nitrogenet er nok til å gjødsle rundt 100 m² korn. I bekken er det nok til å gjøre den grønn."], navn: "Gjødsel fra gjestene" },
    `Samme atomer, to steder. I en tank som kjøres til renseanlegget, er de på vei tilbake i kretsløpet. Bak låven, der det er mørkt og køen er kort, er de forurensning. Derfor setter Ellen toalettene nær inngangen og med lys, og et av dem er stort nok til en rullestol.

### Blandede oppgaver`,
    { regel: "- Skal noe bygges? Spør hva arealet er i dag, og hvem som bruker det.\n- Noe som mangler? Finn den laveste staven.\n- For mye av noe? Følg det videre i kretsløpet. Hvor havner det?\n- Karbon til CO₂: gang med 44 og del på 12.\n- Tungt utstyr på våt jord: vent, eller finn en annen vei.", navn: "Kjenn igjen oppgaven" }
  ], oppg: [
    { grad: 1, sp: "Hva sier minimumsloven?", svar: "At det stoffet det er minst av i forhold til behovet, bestemmer hvor mye planten vokser." },
    { grad: 2, sp: "Nevn to grunner til å la det stå igjen en kantsone mellom åkeren og bekken.", svar: "For eksempel: Den stopper jord og næring som ellers ville rent ut. Røttene holder på bekkekanten. Den gir skygge, mat og skjul for fisk, insekter og fugler." },
    { grad: 3, sp: "En hage på 200 m² skal ha 8 kg nitrogen per dekar. Hvor mye gjødsel av typen 10‑5‑20 trengs?", svar: "200 m² er 0,2 dekar. Nitrogen: 8 · 0,2 = 1,6 kg. Gjødsel: 1,6 : 0,10 = 16 kg." },
    { grad: 3, sp: "I en dam dør fisken i august etter flere uker med varmt vær og grønt vann. Forklar kjeden av hendelser.", svar: "Næring fra jorder eller avløp ga mange alger. Da de døde, ble de brutt ned av bakterier som brukte oksygen. Varmt vann holder dessuten på mindre oksygen enn kaldt. Til slutt var det for lite til fisken." },
    { grad: 4, sp: "Bruk tønna på en arbeidsplass du kjenner. Velg fem «staver» som må til for å få gjort jobben, sett tall eller høyder på dem, og forklar hva som skjer når sjefen løfter feil stav.", svar: "Eksempel (salong): stoler 6, frisører på jobb 3, vasker 2, timer åpent 8, kunder som ringer 40. Den laveste er vaskene: Tre frisører venter på to vasker.\nSjefen kjøper to nye stoler. Ingenting skjer, for det var ikke stolene som manglet. Flere venter bare i finere omgivelser.\nBedre: en vask til, eller legge klipp uten vask mellom vaskene. Når det er løst, er frisørene den laveste.\nGode svar viser at den laveste staven skifter når du har løftet den." },
    { grad: 5, sp: "En bedrift vil bygge et datasenter på 80 dekar. Valget står mellom fulldyrka jord nær et fjernvarmenett, og en myr langt fra folk. Drøft valget med kunnskap fra dette kapitlet og fra kapittel 5 og 6.", svar: "Jorda: 80 dekar gir omtrent 45 tonn korn i året (560 kg per dekar) for alltid. Den er vanskelig å erstatte, og jordvernmålet er under 2000 dekar i året for hele landet. Dette ene bygget ville brukt 4 prosent.\nMyra: Karbon lagret i tusenvis av år slipper ut, flomdemping og arter forsvinner. Langt fra folk betyr også at varmen fra maskinene går tapt, og at det trengs lange kraftlinjer.\nEnergi: Et datasenter gjør nesten all strøm om til varme. Nær et fjernvarmenett kan den brukes.\nTredje vei: et nedlagt industriområde nær byen, der grunnen alt er ødelagt, og nettet er sterkt.\nStandpunkt: Verken A eller B før C er undersøkt. Må jeg velge, begrunner jeg hvilket tap som er minst, og stiller krav, for eksempel at varmen skal brukes og matjorda flyttes. (Flyttet jord blir sjelden like god.)" }
  ] }
  ],
  sam: [
    "Bare 3,5 prosent av Norge er jordbruksareal. Matjord som bygges ned, er i praksis borte.",
    "Endret bruk av areal er den største trusselen mot arter i Norge. Myr lagrer karbon og vann.",
    "Atomer går i kretsløp. Vi har fått karbon, nitrogen og fosfor til å gå for fort og til feil sted.",
    "12 kg karbon blir til 44 kg CO₂.",
    "Minimumsloven: Det som er lavest i forhold til behovet, bestemmer.",
    "Tallene på gjødselsekken er prosent N, P og K. Det siste kiloet gir minst og renner lettest ut."
  ],
  samf: kortgard()
}
]];
}
