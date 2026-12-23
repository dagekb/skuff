/* Norsk 4, kapittel 7: Kveldssendinga (novelle, eventyr og sagn, fabel, dikt og sang, hørespill, egen fortelling). Alle tekstene er skrevet til boka. «Skarvene fra Utrøst» er gjenfortalt etter P. Chr. Asbjørnsen (1849), og «Gryta» etter en gammel historie om Nasreddin Hodja. */
{
const { S, P, C, E, R, G, TX, fig, klipp, person, hode, selma, maake, sau, katt, sild, sol, sky, gran, boble, bg, BLA, RODT, GRONT, GUL, LILLA, MORK, SJO, f4, port, skarv, sender, mik, bolger, mast, vakthus, HAVN, INNE, tb, brekk, skrift, LYS, skjema, kortrad, kasser, setn, GF, RF, YF, LF4, NF, lytterkart, O, ringer, ruteS } = BOKER["norsk-4"].v;
const buss = (inni = "") => R(-250, -170, 500, 150, "#3f7fc1", 22, 3.4) + R(-250, -84, 500, 14, "#ffe08a", 0, 2) + klipp([0, 1, 2, 3].map(i => `<rect x="${-228 + i * 96}" y="-152" width="84" height="60" rx="8"/>`).join("") + `<rect x="160" y="-152" width="74" height="60" rx="8"/>`, R(-250, -170, 500, 90, "#ffe9b0", 0, 0) + inni) + [0, 1, 2, 3].map(i => R(-228 + i * 96, -152, 84, 60, "none", 8, 3)).join("") + R(160, -152, 74, 60, "none", 8, 3) + R(238, -46, 16, 14, "#ffe08a", 4, 2.4) + [-150, 150].map(x => C(x, -20, 26, "#2b2b36", 3) + C(x, -20, 11, "#c8ccd4", 2)).join("");
const regn = (n, w, h, f = "#8fb0cf") => [...Array(n)].map((_, i) => `<path d="M${(i * 197) % w} ${(i * 83) % h}l-7 20" stroke="${f}" stroke-width="3" stroke-linecap="round"/>`).join("");
const krone = (x, y) => P(`M${x - 30} ${y}L${x - 36} ${y - 34}L${x - 14} ${y - 18}L${x} ${y - 42}L${x + 14} ${y - 18}L${x + 36} ${y - 34}L${x + 30} ${y}Z`, "#f3b321", 2.8);
const geit = () => P("M-34 -30C-36 -56 30 -58 38 -34L36 -26H-30Z", "#efe7da") + [-26, -14, 20, 30].map(x => R(x, -28, 8, 28, "#efe7da", 2, 2.4)).join("") + P("M36 -40L48 -64C56 -72 72 -64 70 -54L60 -44Z", "#efe7da") + P("M54 -66C50 -84 42 -88 36 -88M60 -68C60 -84 54 -92 48 -94", "none", 4) + C(60, -58, 2.6, S, 0) + P("M58 -44v14", "none", 4) + P("M-34 -46l-10 -10", "none", 5) + C(46, -38, 6, "#f3b321", 2.2);
// Fjellet: fortellingen som en kurve. t: [start, spenning, verre, topp, slutt] med tekst under
const fjell = (ord, { h = 400, tom = false } = {}) => { const p = [[110, h - 100], [310, h - 160], [500, h - 226], [690, 74], [890, h - 120]]; return fig(1000, h, R(-5, -5, 1010, h + 10, "#eaf4fa", 0, 0) + `<path d="M20 ${h - 60}C120 ${h - 84} 200 ${h - 110} 310 ${h - 134}C420 ${h - 150} 460 ${h - 180} 520 ${h - 220}C600 ${h - 270} 640 96 690 90C750 96 800 ${h - 160} 890 ${h - 96}C940 ${h - 74} 970 ${h - 66} 1010 ${h - 62}V${h + 10}H-10V${h - 56}Z" fill="#a9c79a" stroke="${S}" stroke-width="3"/>` + P("M648 142C664 110 678 92 690 90C704 92 722 112 738 142C722 132 712 148 698 134C684 150 668 130 648 142Z", "#fff", 2.4) + p.map(([x, y], i) => C(x, y + (i === 3 ? -2 : 16), 22, [YF, GF, LF4, RF, NF][i], 3) + TX(x, y + (i === 3 ? 8 : 26), String(i + 1), { s: 28 })).join("") + ord.map((t, i) => { const [x, y] = p[i], l = brekk(t, [200, 200, 200, 140, 150][i], 25); return (tom ? "" : l.map((q, j) => TX(i === 3 ? 690 : i === 4 ? 908 : x, i === 3 ? 186 + j * 30 : y + 66 + j * 30 > h - 14 ? y - 24 - (l.length - 1 - j) * 30 : y - 24 - (l.length - 1 - j) * 30, q, { s: 25 })).join("")); }).join(""), "Fortellingen som et fjell: " + ord.join(", ")); };
Object.assign(BOKER["norsk-4"].v, { buss, regn, krone, geit, fjell });

BOKER["norsk-4"].mer = [...(BOKER["norsk-4"].mer || []), () => [
/* ==================== 7 ==================== */
{
  navn: "Kveldssendinga",
  f: fig(1000, 460, R(-5, -5, 1010, 470, "#2a2f4e", 0, 0) + R(-5, 380, 1010, 90, "#4a3a36", 0, 0) + `<circle cx="470" cy="250" r="240" fill="#ffcf6b" opacity=".16"/><circle cx="470" cy="250" r="150" fill="#ffcf6b" opacity=".18"/>` + R(640, 60, 260, 150, "#1c2140", 10, 4) + C(840, 104, 20, "#fdf3d8", 0) + [[680, 90], [724, 140], [770, 84], [690, 180], [800, 180]].map(([x, y]) => C(x, y, 3, "#fff", 0)).join("") + G(150, 420, 1.05, f4("leo", { munn: "o" })) + G(300, 420, 1.05, f4("mira", { munn: "smil", se: 4 })) + G(640, 420, 1.05, f4("una", { munn: "smil", se: -4, h: [40, -60] })) + G(830, 428, .86, selma({ munn: "rolig" })) + G(470, 420, 1.1, f4("omar", { munn: "aapen", v: [-30, -70], h: [30, -70], over: R(-34, -90, 68, 44, "#fffdf6", 4, 2.8) + P("M-22 -76H22M-22 -66H14", "none", 2.4) })) + G(560, 392, 1, R(-26, -10, 52, 12, "#8b93a1", 3) + R(-20, -62, 40, 52, "#ffe08a", 6, 3) + P("M-24 -62H24L14 -80H-14Z", "#8b93a1", 3) + `<path d="M0 -20C-10 -30 -4 -40 0 -48C4 -40 10 -30 0 -20Z" fill="#e8622c"/>`) + R(4, 4, 992, 452, "none", 18, 0), "Mørkt i vaktrommet. En lykt lyser på barna mens Omar leser høyt."),
  laer: ["finne det en fortelling egentlig handler om", "se forskjell på eventyr, sagn, fabel og novelle", "lese dikt og finne bilder i dem", "lese og framføre et hørespill", "skrive en fortelling fra idé til ferdig tekst"],
  inn: [
    { les: "Åtte", tekst: `Det er mai. Tallet på lista er åtte.

Forrige fredag var det åtte. Fredagen før var det åtte. Leo har hengt opp lapper på hver eneste stolpe i havna. Det er fortsatt åtte.

«Vi må gjøre noe stort», sier Leo. «Fyrverkeri. En elefant.»

«På radio?» spør Mira.

Una ser ut av vinduet. Det lyser i leilighetene over gata. I hvert vindu sitter det noen. «Hva gjør folk når det blir kveld?» spør hun.

«Sover», sier Selma.

«*Før* de sover, da.»

De tenker. Så går Omar og skrur av taklampa. Bare den røde lampa på senderen lyser, og lykta på bordet.

«De vil at noen skal fortelle dem noe», sier han.

Slik blir *Kveldssendinga* til. Klokka åtte, hver fredag. Ingen nyheter. Bare fortellinger.` }
  ],
  del: [
    { navn: "Endestasjonen", ferd: ["l4-fortelling"], antall: [0, 0, 0, 0, 0], inn: [
      "Den første kvelden leser Omar en **novelle**. Det er en kort fortelling om noe som kunne ha hendt. Som regel handler den om få personer og kort tid. Les den i ett strekk første gang.",
      { f: fig(1000, 300, R(4, 4, 992, 292, "#5b6f8c", 18, 0) + R(4, 236, 992, 60, "#8f8a7e", 0, 0) + G(430, 256, 1.2, buss(G(-190, -84, .56, hode({ ...{ hud: "#8a5a3c", haar: "#1d1614", fris: "krøll" } }, { munn: "lukket" })) + G(196, -88, .56, hode({ hud: "#b98256", haar: "#2a211c", fris: "hale", voksen: true }, { munn: "smil", se: -5 })))) + R(860, 90, 12, 150, "#3a3f4e", 2) + C(866, 84, 22, "#ffe08a", 3) + regn(34, 990, 230), "En buss på en grusplass i regnet. En gutt sitter helt bakerst, sjåføren foran.") },
      { les: "Endestasjonen", av: "Novelle", tekst: `Bussen luktet våt hund, enda det ikke var noen hund der.

Yusuf hadde valgt setet helt bakerst, over hjulet, der det var varmt. Han la pannen mot ruta og kjente at den skalv. Han telte på samme måte som de tre andre dagene: kirka, butikken med de grønne stolene, rundkjøringen. Fire stopp til. Så var det hans.

Da han åpnet øynene igjen, var alle setene tomme.

Motoren var av. Utenfor var det en grusplass, et gjerde og en lykt som blinket. Regnet trommet på taket.

«Endestasjonen», sa en stemme. Det var sjåføren. Hun sto i midtgangen med en kost i hånda, og på skiltet hennes sto det *Farida*. «Skulle du hit?»

Yusuf ristet på hodet. Han visste ikke hva stedet het. Han visste ikke hva *hans* stopp het heller. Det hadde en gul benk.

«Er det noen jeg kan ringe til?»

Han så ned på skoene. Det var sand i sømmene. Den var fra den gamle skolegården. Han hadde ikke børstet den bort.

«Pappa er på jobb til seks», sa han. «Og telefonen min er tom.»

Det var sant. Den hadde vært tom siden mandag. Det var ikke så farlig, for det var ingen som ringte.

«Jeg kjører tilbake om tjue minutter», sa Farida. «Du kan sitte her så lenge. Men da må du jobbe.» Så ga hun ham kosten.

De ryddet bussen fra hver sin ende. De fant en vott, to billetter, en drue og en femkrone. Femkrona la Farida i et glass ved rattet. Der lå det mange.

«Hva sparer du til?» spurte Yusuf.

«Til den som mangler penger til bussen.»

Da de møttes på midten, var regnet nesten slutt. Farida tok fram en termos og to kopper. Det var *to*. Det la Yusuf merke til.

«Er det alltid noen som sovner?» spurte han.

«Nei. Men det er alltid noen som blir sittende.» Hun blåste på teen. «Den første vinteren min her kjørte jeg buss hele søndagen, bare for å høre noen si hei og ha det. Jeg satt på det setet der.»

Hun pekte. Det var bakerst, over hjulet.

Yusuf så på setet. Så så han på henne. «Hva gjorde du?»

«Til slutt sa jeg hei først», sa Farida. «Det var fryktelig. Jeg sa det feil også. Jeg sa *hai*.» Hun lo. «Men dama svarte.»

På veien tilbake satt Yusuf helt foran. Farida sa navnet på hvert stopp. Kirkebakken. Meieriet. Yusuf gjentok dem med leppene.

Ved Meieriet kom det på ei jente med våt jakke og en fotball under armen. Hun gikk i klassen hans. Hun het Live eller Liv. Hun gikk forbi ham, slik alle gjorde.

Farida så i speilet. Hun sa ingenting.

Yusuf ble tørr i munnen. Han så på sanda i skoene. Så snudde han seg.

«Hei», sa han.

Jenta stoppet midt i gangen. Det dryppet av ballen.

«Hei», sa hun. «Jeg trodde ikke du snakket.»

Bussen svingte, og hun måtte sette seg. Det ble på setet ved siden av.

Da de kom til den gule benken, reiste Yusuf seg. Så satte han seg igjen.

«Er det ikke her du skal av?» spurte Farida.

«Neste», sa Yusuf. «Vi skal bare prøve ballen først.»` },
      "### Handling og tema\n**Handlingen** er det som skjer: En gutt sovner på bussen, rydder, drikker te og blir med hjem igjen. **Temaet** er det teksten *egentlig* handler om. Det står nesten aldri skrevet. Du finner det ved å spørre: *Hva kjenner personen? Hva forandrer seg? Når har jeg kjent det samme?*",
      { eks: "Hva er temaet i «Endestasjonen»?", los: ["**Finn sporene.** Yusuf teller stopp uten å vite navnene. Han har sand fra den *gamle* skolegården i skoene. Ingen ringer til ham. Jenta går forbi «slik alle gjorde».", "**Legg dem sammen.** Han er ny, og han er ensom. Fortelleren sier det aldri rett ut.", "**Finn vendepunktet.** Det er stedet der noe forandrer seg. Her er det ett ord: «Hei».", "**Si temaet uten å nevne buss:** Novella handler om *ensomhet*, og om at det kan være skummelt, men verdt det, å ta det første skrittet."] },
      { feil: "«Temaet er en buss.»", rett: "Bussen er *stedet*. Temaet er noe som også kan stå i en helt annen fortelling, for eksempel ensomhet, vennskap, sjalusi eller mot. Prøv: *Kunne den samme fortellingen skjedd på en båt?* Ja. Da er ikke bussen temaet." },
      { snakk: "Sanda i skoene blir nevnt to ganger. Hva betyr den for Yusuf, tror du? Og hvorfor tror du forfatteren lar Farida ha *to* kopper med seg?" }
    ], oppg: [
      O(1, "Skriv hendelsene i riktig rekkefølge: *Han sier hei. Han sovner. De drikker te. Han får en kost.*", "Han sovner. Han får en kost. De drikker te. Han sier hei."),
      O(2, "Hvem sier det, og hva er det som ligger mellom linjene? *«Jeg trodde ikke du snakket.»*", "Jenta sier det. Mellom linjene: Hun har lagt merke til Yusuf, men trodde kanskje at han ikke ville snakke med noen.", { linjer: 2 }),
      O(3, "«Farida så i speilet. Hun sa ingenting.» Hva tror du hun tenkte? Skriv tankene hennes.", "For eksempel: Kom igjen, si det nå. Du klarer det. Men dette må du gjøre selv.", { linjer: 3 }),
      O(4, "Hvem har forandret seg mest fra start til slutt? Bevis det med to ting fra teksten: noe fra begynnelsen og noe fra slutten.", "Yusuf. I begynnelsen sitter han helt bakerst og vet ikke hva stoppene heter. På slutten sitter han foran, gjentar navnene, sier hei først og vil ikke gå av.", { linjer: 3 }),
      O(5, "Skriv det som skjer etterpå, eller skriv den samme bussturen sett med øynene til jenta med ballen. Hun er *jeg*. Hva la hun merke til?", "For eksempel: Han nye satt helt foran, og det gjorde han aldri. Skoene hans var fulle av sand. Jeg lurte på hvor han hadde funnet sand i november. Så sa han hei. Jeg ble så overrasket at jeg sa noe dumt.", { linjer: 8 })
    ] },
    { navn: "Kongen som lånte en stemme", ferd: ["l4-verden"], km: "KM14153", antall: [0, 0, 1, 0, 0], inn: [
      "Neste fredag vil Una ha et **eventyr**. Dette er nytt, men det er laget på den gamle måten.",
      { les: "Kongen som lånte en stemme", av: "Eventyr", tekst: `Det var en gang en konge som mistet stemmen. Han lette i senga, under trona og i syltetøyglasset, men den var og ble borte. Nå kunne han ikke gi ordrer, og det var det eneste han hadde lært.

Så lot han slå opp en plakat: *Den som låner kongen en stemme, skal få halve kongeriket.*

Først kom generalen og lånte bort sin. Kongen ville si «god morgen», men det kom bare ut «GIV AKT!» Hele slottet sto stille til langt på dag. Generalen fikk stemmen sin tilbake.

Så kom dikteren. Kongen ville ha et glass vann. Det tok elleve vers å be om det, og da var han nesten tørstet i hjel.

Til sist kom ei jente som gjette geiter. «Min er ikke mye å låne», sa hun. «Den er liten, og den har én feil. Den kan ikke lyve.»

*Det gjør ingenting*, skrev kongen på en lapp. Og jenta ga ham stemmen, og plystret til geitene så lenge.

Den første dagen kom nabokongen på besøk i splitter ny kappe. «Er den ikke praktfull?» sa han. Kongen ville si ja. «Den ligner på ei gardin», sa stemmen. Det ble så stille at man kunne høre en mus svelge. Så begynte nabokongen å le. «Det *er* ei gardin! Du er den første som tør å si det!» De ble venner den dagen, og krigen de hadde planlagt til våren, ble glemt.

Den andre dagen kom bøndene. «Er skatten rettferdig, herre konge?» Kongen ville si ja. «Nei», sa stemmen. «Jeg har tatt tre sekker av fem.» Kongen slo hånda for munnen, men nå var det sagt. Bøndene fikk kornet sitt igjen, og for første gang var det noen som vinket da kongen red forbi.

Den tredje dagen kom den minste sønnen hans. «Far», sa han, «er du glad i meg?» Kongen ville si at konger ikke snakker om slikt. «Ja», sa stemmen. «Mer enn i hele kongeriket. Jeg har bare ikke visst hvordan jeg skulle si det.»

Da begynte kongen å gråte, og med det samme løsnet hans egen stemme. Den hadde sittet fast hele tida, bak alt det han ikke hadde sagt.

Jenta fikk stemmen sin tilbake, og halve kongeriket skulle hun også få. «Nei takk», sa hun. «Men geita trenger ny bjelle.»

Det fikk den. Og når kongen siden skulle si noe viktig, øvde han først på jenta. Hun trengte ikke å si noe. Hun hørte på.

Snipp, snapp, snute.` },
      { f: fig(1000, 260, R(4, 4, 992, 252, "#f3e6d0", 18, 0) + R(4, 210, 992, 46, "#cfe5b8", 0, 0) + G(230, 244, 1.05, f4({ hud: "#f0c9a4", haar: "#cfcfd6", fris: "krans", genser: "#8d2f45", stripe: "#f3b321", bukse: "#5b3f9e", voksen: true, bart: true }, { munn: "aapen", h: [40, -120], v: [-40, -120] })) + krone(230, 66) + G(560, 244, 1.05, f4({ hud: "#d7a172", haar: "#b5521a", fris: "fletter", genser: "#3f9d58", bukse: "#7a4a2a" }, { munn: "ler", v: [-40, -70] })) + G(720, 244, 1.1, geit()) + G(850, 250, .8, geit()) + boble(290, 30, 220, 66, "Ei gardin!", { til: [20, 74], s: 28 }), "Kongen med krone snakker, og geitejenta ler") },
      "### Slik kjenner du igjen et eventyr\n- Det begynner *Det var en gang*, uten at vi får vite når eller hvor.\n- **Tretallet:** tre som prøver, tre dager, tre spørsmål. Den tredje gangen skjer det noe annet.\n- Noe umulig er helt vanlig. Ingen spør *hvordan* man låner bort en stemme.\n- Den lille og fattige klarer det de store ikke klarte.",
      "### Sagnet sier: Dette har hendt!\nEt **sagn** er også gammelt og blir fortalt fra munn til munn. Men et sagn har et *sted* og ofte et *navn*, og de som fortalte det, trodde på det, i hvert fall litt. Her er ett fra kysten:",
      { les: "Skarvene fra Utrøst", av: "Gjenfortalt etter et sagn fra Nordland som P. Chr. Asbjørnsen ga ut i 1849", f: fig(1000, 240, R(4, 4, 992, 232, "#c9d3dd", 18, 0) + klipp(`<rect x="4" y="4" width="992" height="232" rx="18"/>`, R(4, 150, 992, 90, "#4f7488", 0, 0) + [...Array(9)].map((_, i) => `<path d="M${-20 + i * 124} ${168 + (i % 3) * 18}q32 -28 64 0t64 0" fill="none" stroke="#dfe9ee" stroke-width="5"/>`).join("") + P("M330 178C400 168 640 166 700 180C690 196 350 198 330 178Z", "#8a5c38", 3) + [420, 520, 620].map(x => G(x, 172, .82, skarv({ vinger: false }))).join("")) + G(150, 66, 1, sky("#aab6c2")), "Tre skarver sitter på en rekved i stormen"), tekst: `På Værøy, langt ute i Lofoten, bodde det en fattig fisker som het Isak. En dag var han alene på fiske da stormen kom. Den var så hard at han måtte kaste all fisken over bord for å holde seg flytende. Han seilte og seilte, og han så ikke land.

Da fikk han øye på tre skarver. De satt på en rekved og så på ham. Han seilte forbi dem, og like etter lettet skodda. Foran ham lå det ei grønn øy, med åker helt ned til fjæra. Det var Utrøst, og den finnes ikke på noe kart.

På land satt en liten mann i blå klær og røkte pipe. «Du har møtt sønnene mine», sa han. «Det var de som satt på rekveden.» Isak fikk varm mat og seng, og han ble med de tre sønnene på fiske. De dro så mye fisk at båten nesten sank.

Da Isak skulle hjem, fikk han med seg et godt råd: Når han så en skarv fly mot havet, skulle han følge etter. Det gjorde han siden, og han kom aldri tomhendt hjem.` },
      { f: ringer("eventyr", "sagn", ["det var en gang", "tretall", "ingen tror på det"], ["gamle", "fortalt muntlig", "noe magisk"], ["et ekte sted", "ofte et navn", "«dette har hendt»"], { h: 380 }), t: "Sagnet om Utrøst har også et tretall. Sjangrene låner av hverandre. Værøy finnes på kartet. Det gjør Røst også, og der har kommunen tre svarte skarver i våpenet sitt." },
      { visste: "I alle land finnes det en liten en som lurer de store. I Norge heter den Askeladden, i Vest-Afrika er det edderkoppen **Anansi**, og i samiske fortellinger blir den store, dumme **Stallo** lurt gang på gang. I Tyrkia forteller de om **Nasreddin Hodja**. Én dag lånte han ei gryte av naboen. Han leverte den tilbake med ei lita gryte oppi. «Gryta di har fått barn», sa han. Naboen tok glad imot begge. Neste gang kom ikke gryta tilbake. «Den er dessverre død», sa Nasreddin. «Gryter kan ikke dø!» sa naboen. «Rart», sa Nasreddin. «At de får barn, trodde du på.»" }
    ], oppg: [
      O(1, "Er det eventyr eller sagn?\n\na) Det var en gang tre brødre som delte én sko.\n\nb) På Storsletta i Lauvdal bodde det et troll. Steinen det kastet, ligger der ennå.", "a) eventyr, b) sagn (et ekte sted, og en stein som skal være bevis)"),
      O(2, "Hvilke tre ting sa stemmen til kongen som han ikke ville si? Hva var bra med hver av dem?", "1: At kappa lignet ei gardin. De ble venner, og krigen ble glemt. 2: At skatten var urettferdig. Bøndene fikk kornet sitt igjen. 3: At han var glad i sønnen. Da kom stemmen hans tilbake.", { linjer: 3 }),
      O(4, "Hvorfor mistet kongen stemmen, tror du? Finn setningen som forklarer det, og si det med egne ord.", "«Den hadde sittet fast hele tida, bak alt det han ikke hadde sagt.» For eksempel: Han holdt inne med alt som var sant og viktig, og til slutt var det ikke plass til flere ord.", { linjer: 3 }),
      O(5, "Lag et sagn om et sted du kjenner: en stein, en bru eller et rart tre. Fortell det muntlig for noen, som om det er sant. Hva må du ha med for at de skal tro på det?", "For eksempel et navn, et årstall og noe som fortsatt er der: «Ser du sprekken i brua? Den kom natta til 3. oktober i 1887, da …»", { linjer: 5 })
    ] },
    { navn: "Dyr som ligner på folk", ferd: ["l4-fabel"], antall: [0, 0, 0, 0, 0], inn: [
      { les: "Skarven og måsen", av: "Fabel", f: fig(1000, 270, R(4, 4, 992, 262, "#d3ecf7", 18, 0) + R(4, 190, 992, 76, SJO, 0, 0) + P("M330 230C340 180 420 168 520 172C640 166 700 184 716 230Z", "#8d8f86", 3) + G(440, 176, .98, skarv()) + G(620, 172, 1.25, maake({ s: -1 })) + [[400, 206], [470, 214], [500, 200]].map(([x, y]) => `<path d="M${x} ${y}v8" stroke="#3f74c8" stroke-width="4" stroke-linecap="round"/>`).join(""), "Skarven tørker vingene på et skjær, og måsen ser på"), tekst: `Skarven hadde dykket hele morgenen. Nå satt den på skjæret med vingene ut og dryppet.

«Se på deg», sa måsen. «Våt som en klut. Jeg er helt tørr.»

«Ja», sa skarven.

«Fjærene mine er av beste slag. Vannet bare triller av.»

«Ja», sa skarven.

«Du har ikke engang vett til å holde deg på overflaten!»

Skarven ristet vingene, så det sprutet. «Nei», sa den. «Det var der nede fisken var.»

Det ble stille på skjæret. Så hørte de begge at det rumlet i måsen.` },
      "Dette er en **fabel**. Dyrene snakker, og hvert dyr har én tydelig egenskap. Men fabelen handler ikke om fugler. Den handler om *oss*. Det den vil lære oss, heter **moralen**.",
      { eks: "Hva er moralen i «Skarven og måsen»?", los: ["**Hvilken egenskap har dyrene?** Måsen skryter og holder seg på overflaten. Skarven gjør jobben, selv om den blir våt.", "**Hvordan går det?** Skarven er mett. Måsen er sulten.", "**Bytt ut dyrene med mennesker.** En som skryter av at han aldri gjør feil, men som heller aldri prøver noe vanskelig …", "**Moral:** *Den som aldri vil bli våt, får heller ingen fisk.* Vil du få til noe, må du tåle å se litt dum ut underveis."] },
      { feil: "Moralen er: «Måser bør lære å dykke.»", rett: "Da handler den bare om måser. Moralen skal passe for **alle**, også for deg på mandag." },
      { regel: "1. Velg en **egenskap** som kan bli for mye av det gode: grådig, sjalu, utålmodig, skrytete.\n2. Finn et **dyr** som passer, og et som er motsatt.\n3. La dem **møtes**, og la egenskapen lage trøbbel.\n4. Stopp når det går galt. **Moralen** kan stå til slutt, eller leseren kan finne den selv.", navn: "Slik lager du en fabel" }
    ], oppg: [
      O(1, "Skarven eller måsen?\n\na) Hvem skryter?\n\nb) Hvem svarer bare «ja»?\n\nc) Hvem er sulten til slutt? Hvordan vet du det?", "a) måsen, b) skarven, c) måsen, for det rumler i den"),
      O(2, "Hvilken egenskap passer til dyrene slik de ofte er i fabler? *lur, treg, stolt, flittig*\n\na) maur\n\nb) rev\n\nc) påfugl\n\nd) skilpadde", "a) flittig, b) lur, c) stolt, d) treg"),
      O(3, "Les fabelen, og skriv moralen: *Haren hadde sju venner. Den fortalte alle at de var bestevennen. Så hadde den bursdag, og alle sju kom for å sitte ved siden av den.*", "For eksempel: Si ikke det samme til alle bare for å bli likt. Eller: Den som lover alt til alle, får det trangt.", { linjer: 2 }),
      O(4, "Skriv din egen fabel med oppskriften over. Den skal ha minst fire replikker.", "Sjekk: Har hvert dyr én tydelig egenskap? Snakker dyrene med hverandre? Passer moralen for mennesker?", { linjer: 8 }),
      O(5, "Er skarven bare flink og måsen bare dum? Skriv en fortsettelse der **måsen** får rett i noe viktig. Hva blir moralen da?", "For eksempel: Neste dag sov skarven med våte vinger, og reven kom. Det var måsen som skrek så høyt at skarven våknet. Moral: Den som bråker, kan også være en god venn.", { linjer: 6 })
    ] },
    { navn: "Radiobølger på kjøkkenet", ferd: ["l4-dikt"], antall: [0, 0, 0, 0, 0], inn: [
      "Tredje kvelden er det dikt. Omar leser dem **to ganger** hver. «Første gang er for ørene», sier han. «Andre gang er for hodet.»",
      { les: "Radiobølger", av: "Mira", dikt: true, tekst: `Du ser dem ikke.
De går gjennom veggen
uten å banke på.

De har gått over fjorden
og gjennom ei ku.

Nå er de på kjøkkenet ditt
og forteller om været.

Slå dem av, hvis du vil.
De blir ikke sinte.
De bare går videre
og leter etter noen andre.` },
      { snakk: "**Prøv de to gangene.** Først leser én høyt, og de andre lukker øynene. Hva ser dere for dere?\n\nSå leser alle hver for seg, stille. Hva la du merke til nå, som du ikke hørte i stad?\n\nFinn linja du liker best, og si hvorfor." },
      { les: "Direktøren", av: "Leo", dikt: true, f: fig(300, 260, R(4, 4, 292, 252, "#f7c9a0", 18, 0) + C(210, 150, 46, "#f08a5c", 0) + `<path d="M150 256V150" stroke="#3a3f4e" stroke-width="10"/>` + G(150, 152, 1, skarv()), "Skarven på masta i solnedgang", 300), tekst: `Øverst på masta, med frakken så vid,
sitter en herre med all verdens tid.
Han eier en stolpe, et skjær og litt vær,
og drypper på alle som står for nær.

Han har ikke skuffer. Han har ikke skjorte.
Men hvem passer havna den dagen han er borte?` },
      "Diktet til Leo **rimer**: *vid – tid, vær – nær*. Diktet til Mira rimer ikke, men det har korte linjer og luft mellom dem. Hver linje heter en **verselinje**, og en gruppe linjer heter en **strofe**. Diktet til Mira har fire strofer.\n\n### Bilder av ord\nDikt sier mye med få ord, og da må ordene være sterke. To knep:",
      { tab: [["Knep", "Hva er det?", "Eksempel"], ["**sammenligning**", "Noe er *som* noe annet.", "Skarven henger på masta *som* en våt klut."], ["**besjeling**", "Ting oppfører seg som mennesker.", "Radiobølgene *blir ikke sinte*. De *leter* etter noen."]] },
      { eks: "Hva handler «Radiobølger» egentlig om?", los: ["**Hva ser du?** Noe usynlig som går gjennom vegger, over en fjord og gjennom ei ku.", "**Hvor er besjelingen?** Bølgene kan banke på, bli sinte og lete. De er blitt personer.", "**Hva kjenner du på slutten?** «Leter etter noen andre.» Det er litt trist og litt fint.", "**Tenk på Radio Skarv.** De sender ut, og vet ikke hvem som hører. Kanskje handler diktet om det å *håpe at noen hører på deg*. Noen vil svare noe annet, og det er greit, så lenge de kan peke på en linje."] },
      { les: "Fiskemeldinga", av: "Sang av Omar og Una", dikt: true, tekst: `Det blåser fra nordvest, det regner på skrå,
og båten til Kåre er fortsatt like blå.

*Skru på, skru på! Her kommer været*
*til deg som er hjemme, og deg ute på skjæret!*

I morgen blir det sol, og i morgen blir det ferje,
og Selma har spist noe Kåre skulle berge.

*Skru på, skru på! Her kommer været*
*til deg som er hjemme, og deg ute på skjæret!*` },
      "En sang har ofte **vers** og **refreng**. Versene er nye hver gang, og refrenget er det samme. Derfor er det refrenget du går og nynner på.\n\n*Lørdag morgen står havnesjefen på kaia og kveiler tau. «Skru på, skru på», nynner hun. Så får hun øye på Omar, og begynner å hoste.*",
      { feil: "«Et dikt må rime.»", rett: "Rim er morsomt, men det er ikke rimet som gjør det til et dikt. Dårlige rim kan ødelegge: Den som skriver «Jeg så en hval, og den var sval» tenkte mer på rimet enn på hvalen." }
    ], oppg: [
      O(1, "Hvilket ord rimer?\n\na) skjær: *skjul, bær, sjø*\n\nb) masta: *måse, kasta, natta*", "a) bær, b) kasta"),
      O(2, "Se på diktet «Radiobølger».\n\na) Hvor mange strofer har det?\n\nb) I hvilket rom er bølgene i den tredje strofen?\n\nc) Hvilket dyr har de gått gjennom?", "a) fire, b) på kjøkkenet, c) ei ku"),
      O(3, "Er det sammenligning eller besjeling?\n\na) Vinden sang i masta.\n\nb) Havet var som et speil.\n\nc) Klokka gjespet og slo ni.", "a) besjeling, b) sammenligning, c) besjeling"),
      O(4, "Lag et dikt om noe usynlig: *vinden, en lukt, natta* eller *en lyd*. Det trenger ikke å rime. Bruk minst én besjeling, og prøv å stryke hvert ord du ikke trenger.", "For eksempel: Lukten av brød / kom ned trappa på strømpelesten / og satte seg / på fanget mitt.", { linjer: 6 }),
      O(5, "Lær et dikt eller en sang utenat, og framfør det. Prøv det på to måter: først stille og sakte, så som om det var farlig. Hva skjedde med meningen?", "Svaret er ditt eget. Legg merke til hvor du trekker pusten, og hvilke ord du legger trykk på. Det samme diktet kan bli både trist og morsomt.")
    ] },
    { navn: "Heisen", ferd: ["l4-teater"], km: "KM14158", antall: [0, 0, 0, 1, 0], inn: [
      "Et **hørespill** er teater for ørene. Ingen ser noe, så alt må komme gjennom stemmer og lyder.",
      { les: "Heisen", av: "Hørespill i én scene", tekst: `**Roller:** STEMMEN (høyttaleren i heisen, alltid blid), HERR HOLM (sier at han ikke er redd), KASPER (9 år), BERIT (har med en cello)

*(Lyd: Pling. Dører går opp.)*

**STEMMEN:** Fjerde etasje. Velkommen inn!

**BERIT:** Unnskyld. Unnskyld! Kan du holde foten til celloen min?

**KASPER:** Er det en gitar som har spist for mye?

**HERR HOLM** *(svelger)*: Er det … plass til alle?

*(Lyd: Dørene går igjen. Heisen summer. Et rykk. Stille.)*

**HERR HOLM:** Hva var det?

**KASPER:** Den stoppet.

**HERR HOLM** *(veldig fort)*: Den har ikke stoppet. Den hviler. Jeg er ikke redd.

**KASPER:** Du holder meg i hånda.

**HERR HOLM:** Det er for *din* skyld.

**STEMMEN** *(blidt)*: Heisen har stoppet. Hjelpen er her om fire minutter. Vennligst ikke hopp.

*(Lyd: Et lite hopp.)*

**BERIT:** Kasper!

**HERR HOLM** *(hvisker)*: Hvor langt er det ned?

**STEMMEN:** Elleve meter.

**HERR HOLM:** Kan den HØRE oss?

**BERIT** *(rolig)*: Herr Holm. Kan du holde denne?

*(Lyd: To låser klikker opp.)*

**HERR HOLM:** Hva er det?

**BERIT:** Buen. Dra den over strengen. Sakte. Som om du stryker en katt.

*(Lyd: Et forferdelig knirk.)*

**KASPER:** Det var en sint katt.

**BERIT:** En gang til. Og pust samtidig.

*(Lyd: Én lang, dyp tone. Den fyller hele heisen. Så stille.)*

**HERR HOLM** *(forundret)*: Det var *meg*.

**STEMMEN:** Hjelpen er her om ett minutt.

**HERR HOLM:** Kan de ikke vente litt?

*(Lyd: Tonen igjen, lengre. Kasper nynner med. Et rykk. Heisen summer. Pling.)*

**STEMMEN:** Første etasje.

**HERR HOLM** *(etter en pause)*: Jeg var ganske redd.

**KASPER:** Jeg vet det. Jeg har merker i hånda.

**STEMMEN:** Ha en fin dag. *(Pause.)* Det var fint. Kom gjerne igjen.

*(Lyd: Dørene går igjen. Langt inne i heisen er det noen som nynner.)*` },
      "### Tre slags tekst\n- **Rollene** står først: Hvem er med?\n- **Replikken** er det som skal sies. Navnet foran leser du *ikke* høyt.\n- **Sceneanvisningen** står i parentes. Den sier hvordan noe skal sies, eller hva som skal skje. Leser du den høyt, blir det rart. Hopper du over den, mister du halve historien.",
      { eks: "Hvordan skal Herr Holm si «Jeg er ikke redd»?", los: ["**Se i parentesen:** veldig fort.", "**Se på det som skjer rundt:** Kasper sier «Du holder meg i hånda». Da er han redd, uansett hva han sier.", "**Prøv:** Si det høyt, fort og litt for sterkt. Prøv så å si det helt rolig. Hvilken er morsomst?", "Ordene sier én ting og stemmen en annen. Det er slik vi hører at han er redd."] },
      { tab: [["Lyden", "Slik lager du den"], ["regn", "ris som triller i en sikt"], ["en hest", "to halve kokosnøtter mot en planke"], ["skritt i snø", "potetmel i en pose som du klemmer på"], ["torden", "et stort stekebrett som du rister"], ["bål", "matpapir eller cellofan som du krøller sakte"]], t: "Lydkassa til Selma. Lukk øynene, og la en annen lage lydene." },
      { gjor: "Spill inn eller framfør «Heisen». Dere trenger fire stemmer og én som lager lyder.\n1. Les gjennom sammen, sittende.\n2. Snakk om hver rolle: Hva vil personen? Hva er personen redd for?\n3. Finn lydene, og øv på *når* de skal komme.\n4. Framfør det bak et teppe, så ingen ser dere. Får publikum bilder i hodet?", navn: "Sett opp hørespillet" },
      { feil: "Å lese alle replikkene med samme stemme.", rett: "Uten bilde må stemmen vise hvem som snakker. Gi hver rolle noe eget: fart, tonehøyde eller en vane, som at Herr Holm svelger før han snakker." }
    ], oppg: [
      O(1, "Er det rolle, replikk eller sceneanvisning?\n\na) *(hvisker)*\n\nb) KASPER (9 år)\n\nc) Kan de ikke vente litt?", "a) sceneanvisning, b) rolle, c) replikk"),
      O(2, "Hvorfor gir Berit buen til Herr Holm? Velg, og finn beviset.\n\na) Hun er lei av å holde den.\n\nb) Han skal få noe annet å tenke på.", "b) Hun sier: «Og pust samtidig.» Hun hjelper ham med å bli rolig."),
      O(3, "Skriv sceneanvisninger til de to replikkene, så de betyr hver sin ting.\n\na) (…) Så fin gave.\n\nb) (…) Så fin gave.", "For eksempel: a) (hopper av glede) b) (ser ned i esken og sukker)", { linjer: 2 }),
      O(5, "Skriv en kort scene med to roller som sitter fast et annet sted: i et pariserhjul, i et telt eller på toalettet på skolen. Den ene later som noe. Skriv minst åtte replikker, tre lyder og to parenteser om stemmen.", "Sjekk: Kan noen som ikke ser noe, forstå hva som skjer? Merker vi hva personen egentlig føler?", { linjer: 9 })
    ] },
    { navn: "Fra idé til ferdig fortelling", ferd: ["s4-fortelling"], antall: [0, 1, 1, 0, 0], inn: [
      "Nå er det din tur. Radio Skarv trenger en fortelling til. Du skal få se hvordan Omar gjorde det, også det som ikke ble bra.",
      "### 1. Ideen\nEn idé trenger ikke å være stor. Spør: *Hva om …?* Hva om en låst dør sto åpen? Hva om noen sendte deg feil brev? Omar tenkte: *Hva om lyset i kjelleren gikk?*",
      "### 2. Planen\nTenk på fortellingen som et fjell. Den begynner rolig, blir brattere, når toppen og går ned igjen.",
      { f: fjell(["Ali skal hente syltetøy", "Lyset i trappa virker ikke", "Noe knirker tilbake", "To øyne lyser i mørket", "Det er katten til naboen"]), t: "Planen til Omar. Fem stikkord er nok. Toppen er det mest spennende stedet." },
      "### 3. Utkastet\nSkriv fort, og ikke rett underveis. Et **utkast** skal være uferdig. Dette skrev Omar først:",
      { f: skrift("Det var en gutt som het Ali. Han skulle hente syltetøy. Lyset virket ikke. Han var redd. Så gikk han ned og hørte en lyd. Så så han noe. Det var en katt. Så gikk han opp igjen og spiste vafler.", { s: 34, lh: 54 }) },
      "### 4. Responsen\n**Respons** er det andre sier om teksten, så du kan gjøre den bedre. Mira gir alltid *to stjerner og et spørsmål*:\n- ⭐ Jeg vil vite hva lyden er!\n- ⭐ Det er lurt at det bare var katten.\n- ❓ *Hvordan* var han redd? Jeg ser det ikke.",
      "### 5. Skriv den bedre\nOmar strøk begynnelsen, viste redselen og byttet ut alle «så». Se:",
      { les: "Katten i kjelleren", av: "Omar, andre utkast", tekst: `Lyset i trappa virket ikke. Ali satte foten på det øverste trinnet, og det knirket.

Noe knirket tilbake.

Han holdt pusten. Der nede, mellom syltetøyglassene, lyste to grønne prikker. De blunket.

– Er det noen der? hvisket han. Stemmen ble tynn som tråd.

– Mjau, sa mørket.` },
      { eks: "Hva gjorde Omar?", los: ["**Han begynte midt i.** «Det var en gutt som het Ali» er borte. Vi er i trappa med en gang.", "**Han viste i stedet for å si.** «Han var redd» ble til *Han holdt pusten* og *Stemmen ble tynn som tråd*.", "**Han brukte korte linjer på toppen.** «Noe knirket tilbake.» Det står helt alene, og da stopper vi også.", "**Han sluttet i tide.** Vaflene er borte. Den siste linja er den morsomste, og etter den trenger vi ingenting."] },
      { regel: "**Les over tre ganger, én ting om gangen:**\n1. *Handlingen:* Henger det sammen? Er det noe leseren ikke skjønner?\n2. *Språket:* Begynner setningene ulikt? Er det for mange «så»?\n3. *Skrivemåten:* Bruk de fem rundene fra kapittel 2." },
      { feil: "«Jeg er ferdig når jeg har skrevet siste setning.»", rett: "Da er du ferdig med **utkastet**. Forfattere skriver om mange ganger. Legg teksten bort til i morgen, og les den høyt. Der du snubler, er det noe å rette." },
      { gjor: "Skriv fortellingen din, og send den inn. Den skal ha noe som går galt, minst én replikk og en topp. Den trenger ikke å være lang. «Katten i kjelleren» har færre enn femti ord.", navn: "Send inn til Radio Skarv" },
      "*Den siste kveldssendinga avslutter Omar med en fortelling fra postkassa. Den er skrevet med blyant. Det står ikke noe navn. Da han er ferdig, er det ingen som sier noe på en stund.*\n\n*«Den som har skrevet den der», sier Mira, «burde ha jobb her.»*"
    ], oppg: [
      O(1, "Hvilken begynnelse gir deg mest lyst til å lese videre? Hvorfor?\n\na) Det var en dag og det var helg.\n\nb) – Ikke se bak deg, hvisket Sofie.\n\nc) Jeg skal fortelle om en ferie.", "For eksempel b. Vi er midt i noe, og vi vil vite hva som er bak."),
      O(4, "Lag planen til din egen fortelling. Skriv ett stikkord på hvert tall.", "Sjekk: Går noe galt? Blir det verre før det blir bedre? Er det mest spennende på nummer 4?", { f: fig(1000, 200, ["start", "noe går galt", "det blir verre", "toppen", "slutten"].map((t, i) => R(6 + i * 199, 10, 188, 180, LYS[i], 16, 2.8) + TX(100 + i * 199, 48, (i + 1) + " " + t, { s: 24 }) + [96, 132, 168].map(y => `<path d="M${22 + i * 199} ${y}h156" stroke="#8b93a1" stroke-width="2"/>`).join("")).join(""), "Skjema for planen: start, noe går galt, det blir verre, toppen, slutten") }),
      O(4, "Gjør teksten bedre. Vis i stedet for å si, og bytt ut «så»: *Så kom bussen. Hanna var sint. Så gikk hun på. Så satte hun seg.*", "For eksempel: Bussen kom endelig. Hanna trampet opp trinnene og slengte sekken på setet uten å se på noen.", { linjer: 3 }),
      O(5, "Bytt tekst med noen. Gi to stjerner og et spørsmål. Skriv om teksten din etter det du fikk vite, og forklar hva du endret og hvorfor.", "Svaret er ditt eget. God respons handler om teksten og ikke om personen, og den peker på ett bestemt sted.", { linjer: 6 })
    ] }
  ],
  sam: ["**Handling** er det som skjer. **Tema** er det teksten egentlig handler om.", "**Novelle:** kort, få personer, kunne ha hendt. **Eventyr:** det var en gang, tretall og magi. **Sagn:** har et ekte sted. **Fabel:** dyr som ligner på folk, og en moral.", "**Dikt:** Les dem to ganger. Se etter sammenligning (som …) og besjeling (ting som gjør som mennesker).", "**Hørespill:** roller, replikker og sceneanvisninger i parentes. Stemme og lyd må vise alt.", "**Fortelling:** idé, plan, utkast, respons og retting. Begynn midt i, og vis i stedet for å si."],
  samf: fig(1000, 260, R(4, 4, 992, 252, "#2a2f4e", 18, 0) + [[80, 50], [190, 90], [320, 40], [700, 60], [860, 40], [930, 110]].map(([x, y]) => C(x, y, 4, "#fff", 0)).join("") + G(500, 236, 1.5, R(-26, -10, 52, 12, "#8b93a1", 3) + R(-20, -62, 40, 52, "#ffe08a", 6, 3) + P("M-24 -62H24L14 -80H-14Z", "#8b93a1", 3) + `<path d="M0 -20C-10 -30 -4 -40 0 -48C4 -40 10 -30 0 -20Z" fill="#e8622c"/>`) + G(250, 200, 1.1, skarv()) + G(740, 232, 1.2, geit()) + bolger(560, 130, { n: 4, s: 1, f: "#ffe9a8" }), "En lykt om natta, en skarv og ei geit")
}
]];
}
