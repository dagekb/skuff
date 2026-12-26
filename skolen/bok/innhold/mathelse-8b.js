/* Mat og helse 8, kapittel 2: varme og deig (uke 51, dag 6–10) og kapittel 3: smak og kvalitet (uke 1, dag 11–15).
   Rundstykket: fra bakeriet 6,50 kr. Eget: sammalt 8,00 + siktet 4,50 + gjær 2,00 + olje 1,00 + salt og bakepapir 0,50 = 16,00 kr for 16, altså 1 kr. Bakt to av fem dager i uke 51, alle dager fra uke 1.
   Suppeuka: solgt 35, 48, 52, 58, 62 = 255. Lappene: 31 + 22 + 14 + 9 + 8 = 84.
   Smakstesten: A 3 4 3 4 3 5 4 3 4 3 = 36 (3,6) · B 5 4 5 4 5 5 4 6 5 4 = 47 (4,7) · C 2 6 1 6 3 6 1 6 2 6 = 39 (3,9). */
{
const { S, ROD, GRONN, GUL, BLA, GRA, LYS, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kassa, kurve, plan, liggende, flytkort, sjekk, kort, lapper } = BOKER["mathelse-8"].v;

/* Tre glass deig etter en time */
const treglass = () => fig(620, 250, [["i kjøleskapet", "4 grader", .28, BLA], ["på benken", "22 grader", .62, GUL], ["i vannbad", "35 grader", .92, ROD]].map(([a, b, h, f], i) => { const x = 40 + i * 200, H = 138; return R(x, 34, 130, H, "#eef5f8", 10, 2.4) + `<g>${P(`M${x + 3} ${168}V${rd(172 - H * h + 12)}Q${x + 65} ${rd(172 - H * h - 12)} ${x + 127} ${rd(172 - H * h + 12)}V168Q${x + 127} 170 ${x + 120} 170H${x + 10}Q${x + 3} 170 ${x + 3} 168Z`, "#ecd3a0", 2)}${seri(Math.round(h * 22), k => C(x + 16 + (k * 37) % 98, 162 - (k * 23) % Math.max(10, H * h - 24), 2.5 + (k % 3), "#fff6df", 1, "#b98f4e"))}</g>` + strek(`M${x - 10} ${172 - H * .28}H${x + 140}`, S, 1.8, 'stroke-dasharray="6 5"') + TX(x + 65, 200, a, { s: 19 }) + TX(x + 65, 226, b, { s: 19, f: f === GUL ? "#8a6410" : f, v: 700 }); }).join("") + TX(4, 20, "etter en time (streken viser starten)", { s: 17, a: "start", v: 500 }), "Tre glass med lik mengde deig etter en time. I kjøleskapet har den nesten ikke hevet, på benken er den omtrent dobbelt så stor, og i vannbad på 35 grader er den størst.", 620);
/* Varmen inn i en potet */
const varmeinn = () => fig(620, 230, [["etter 5 min", 10], ["etter 12 min", 26], ["etter 22 min", 60]].map(([t, inne], i) => { const x = 104 + i * 206, id = "vi" + i; return `<defs><radialGradient id="${id}"><stop offset="0" stop-color="${["#fbf3d0", "#f8dfa0", "#ee9a5a"][i]}"/><stop offset="${[.72, .45, .2][i]}" stop-color="${["#f9e4a8", "#f3b56c", "#e4794a"][i]}"/><stop offset="1" stop-color="#d9482f"/></radialGradient></defs>` + E(x, 92, 84, 62, `url(#${id})`, 3, "#8a5a2c") + TX(x, 100, ["hard", "halvveis", "mør"][i], { s: 21, f: "#2a1c10", v: 700 }) + TX(x, 192, t, { s: 19 }); }).join(""), "Snitt gjennom en potet som koker. Etter 5 minutter er bare det ytterste varmt og midten hard. Etter 12 minutter er den halvveis, og etter 22 minutter er varmen nådd helt inn.", 620);

(BOKER["mathelse-8"].mer = BOKER["mathelse-8"].mer || []).push(() => [
{ navn: "Varme og deig", laer: ["hvordan varme kommer inn i maten, og hvorfor det betyr noe", "å velge mellom koking, damping, steking, baking og woking", "hva som skjer når du elter, hever og steker en deig", "å finne feilen når bakst eller mat ikke ble som den skulle"],
  inn: [
    `Uke 51 er den siste før jul. Hedda har gått gjennom kvitteringene fra høsten og funnet noe rart: Et rundstykke fra bakeriet koster 6,50 kroner. Det er nesten 40 prosent av det råvarene til en hel lunsj koster.

    «Hva er det *i* et rundstykke?» spør Hedda.

    «Mel, vann, salt og gjær», sier Yusuf. «Og et hull der pengene deres pleide å være.»`,
    { tab: [["16 rundstykker, laget selv", "Kroner"], ["400 g sammalt hvetemel", "8,00"], ["300 g siktet hvetemel", "4,50"], ["½ pakke gjær", "2,00"], ["2 ss olje", "1,00"], ["Salt og bakepapir", "0,50"], ["**I alt**", "**16,00**"], ["**Per rundstykke**", "**1,00**"]], t: "Mot 6,50 kroner fra bakeriet. Forskjellen er lønn, lokaler og transport, og hos bakeren er det en rimelig pris. Her er arbeidet gratis." },
    `Klassen bestemmer seg for å bake selv to av dagene den uka, og bruker 640 kroner på utstyr: to steketermometre, et minuttur og en brynestein. Rigmor sier ingenting. Men hun rydder plass på benken ved siden av ovnen.

    Dette kapitlet handler om det som skjer *i* maten når den blir varm, og når den hever. Når du forstår det, slutter oppskrifter å være trylleformler. Da kan du redde dem også.`,
    { rad: [{ f: F.mat("rundstykke", { b: 150 }), t: "kjøpt: 6,50" }, { f: F.mat("rundstykke", { b: 150 }), t: "bakt selv: 1,00" }], t: "Den ene er laget av en i 8A. Ingen i køen spurte hvilken." }
  ],
  del: [
    { navn: "Varmen bestemmer", ferd: ["mh8-varmemetoder"], km: "KM13635", antall: 3, inn: [
      `Kok en potet, og den blir myk og mild. Bak den samme poteten, og den får sprø skorpe og smaker nesten av nøtter. Råvaren er den samme. Bare varmen er forskjellig.

      Vi varmer mat av tre grunner: Den blir tryggere, den blir lettere å tygge og fordøye, og den får smaker den ikke hadde.`,
      `### Tre veier inn
      Varme beveger seg alltid fra det varme til det kalde, og den har tre måter å gjøre det på. **Varmeledning** er berøring: fra plata til panna til biffen, og fra panna til hånden din hvis du tar i håndtaket. **Varmestrømning** er varme som følger med vann eller luft i bevegelse, som i en gryte eller en varmluftsovn. **Varmestråling** går gjennom lufta uten å berøre noe, som fra glødetråden i grillen eller fra et bål.`,
      { f: F.bilde("varmeoverforing", { navn: true }), t: "Ledning, strømning og stråling. De fleste metoder bruker mer enn én av dem.", stor: true },
      `Når varmen først har nådd overflaten, må den videre innover, og *der* går det sakte. Mat leder varme dårlig. Derfor kan en stor potet være klar utenpå og hard inni, og derfor er små biter fortere ferdige.`,
      { f: varmeinn(), t: "Hele poteter i kokende vann. Temperaturen utenfor er den samme hele tiden.", stor: true },
      `### Fuktig varme
      Koking, trekking, posjering og damping bruker vann eller damp. Vann blir aldri varmere enn **100 grader** ved havoverflaten, samme hvor høyt du skrur plata. Når det først koker, går den ekstra energien bare til å lage damp. Du kan altså skru ned uten å tape noe, og gryta koker sjeldnere over.

      Fuktig varme er skånsom, og maten blir ikke brun. Men det er stor forskjell på vann som så vidt rører seg, og vann som fosser. Fisk faller fra hverandre i fosskok. Pasta klistrer seg sammen uten.`,
      { f: F.bilde("koking", { navn: true }), t: "Lær å se forskjellen. Da trenger du ikke termometer i gryta.", stor: true },
      `### Tørr varme
      Panne, ovn og grill er tørr varme. Her kan overflaten bli mye varmere enn 100 grader. Fra rundt **140 grader** begynner protein og sukker å reagere med hverandre. Det gir den brune skorpa og hundrevis av nye smaker. Kjemikere kaller det *maillardreaksjonen*. Kokker kaller det god farge.

      Den har én fiende: vann. Så lenge overflaten er våt, holder den seg rundt 100 grader, for varmen går med til å tørke den. Tørk derfor kjøtt, fisk og tofu med papir før det skal i panna. Og ikke fyll panna full: Da damper maten i sin egen væske og blir grå.`,
      { f: F.bilde("bruning", { navn: true }), t: "Mellom gyllent og svart er det ofte bare et par minutter.", stor: true },
      `### Velg metode
      To spørsmål holder langt. **Er råvaren mør eller seig?** Mørt kjøtt, fisk og egg vil ha kort tid. Seigt kjøtt har mye **bindevev**, hinner som må ha lang, fuktig varme for å bli myke. **Skal den bli sprø eller myk?** Sprøtt krever tørr varme.`,
      { tab: [["Metode", "Varme", "Passer til"], ["Trekke", "vann, 75–85 °C", "fisk, kjøttkaker i saus"], ["Koke", "vann, 100 °C", "poteter, pasta, egg"], ["Dampe", "damp, under lokk", "brokkoli, fisk"], ["Småkoke lenge", "vann, svak varme", "gryter, linser, seigt kjøtt"], ["Steke i panne", "varm flate og fett", "egg, fisk, tynne biter"], ["Wokke", "svært varm flate", "små biter, rørt hele tiden"], ["Bake i ovn", "varm luft", "rotgrønnsaker, bakst, store stykker"]], t: "Sju metoder du klarer det meste med" },
      `### Hva blir igjen i kokevannet?
      Vitamin C og noen av B-vitaminene løser seg i vann og tåler varme dårlig. Koker du brokkoli lenge i mye vann, heller du en god del av dem i vasken. Bruk lite vann, kort tid og lokk, eller damp grønnsakene. Lager du suppe, spiser du kokevannet, og da er det ikke borte.`,
      { eks: "Du skal lage laks, poteter og brokkoli til fire. Hvilken metode passer til hver, og hvorfor?", los: ["Potetene er harde og fulle av stivelse. De må ha vann og tid: Kok dem i 20–25 minutter.", "Laksen er mør og stivner ved lav temperatur. Bak den ved moderat varme, 180 grader, i 10–15 minutter.", "Brokkolien er tynn og full av vitamin C. Damp den i 4–5 minutter, så den fortsatt er grønn og har litt motstand.", "Rekkefølgen kommer av tiden: poteter først, så laks, så brokkoli."] },
      { regel: "**Brenner det i fett: aldri vann.** Vannet blir til damp på et øyeblikk og kaster brennende fett utover. Legg på et lokk hvis du kan gjøre det trygt, og skru av plata. La lokket ligge til gryta er kald. Rop på en voksen med en gang. Blir det stort: Gå ut, lukk døra, og ring 110.", navn: "Når fettet tar fyr" },
      { f: F.bilde("brann", { navn: true }), t: "Fett som ryker, er for varmt. Skru ned før det tar fyr.", stor: true },
      kort({ tittel: "Laks med kokte poteter og dampet brokkoli", porsjoner: 4, tid: "40 min", ovn: "180 grader", bilde: F.rett("laks"), ting: [[600, "g", "laksefilet"], [800, "g", "poteter"], [1, "", "brokkoli"], [1, "", "sitron"], [1, "ss", "rapsolje"], [1, "ts", "salt"], [2, "dl", "lettrømme"]], utstyr: ["ildfast form", "to kasseroller", "sil eller dampinnsats"], steg: ["Sett ovnen på 180 grader. Skrubb potetene, og del de store i to.", "Kok potetene i lettsaltet vann under lokk til de er møre, 20–25 minutter.", "Legg laksen i en smurt form. Dryss på halvparten av saltet, og legg på sitronskiver.", "Bak laksen i 10–15 minutter. Den er ferdig når den flaker seg.", "Damp brokkolien i sil over litt kokende vann, under lokk, i 4–5 minutter.", "Rør litt sitronsaft og en klype av saltet i rømmen. Bruk resten på poteter og brokkoli."], tips: "Bytt laks med sei eller torsk, eller bak tofu og kikerter hvis noen ikke spiser fisk." }),
      sjekk("Laks med poteter og brokkoli", "laksen deler seg i flak når du trykker lett med en gaffel, og en spiss kniv glir gjennom poteten uten motstand.", "Bak potetene i båter på 210 grader i stedet for å koke dem, og kjenn forskjellen. Tåler noen ikke melk, bruker du olje, sitron og dill i stedet for rømme.", "Hvite klumper på laksen er protein som presses ut når varmen er for høy eller tiden for lang. Den er ufarlig å spise, men tørrere enn den kunne vært."),
      { gjor: `Kok én gulrot i skiver, damp en annen og bak en tredje i ovnen på 210 grader. Bruk like tykke skiver og ingen krydder. Smak på alle tre med lukkede øyne.

      Skriv ett ord om smaken og ett om konsistensen for hver. Den bakte er ofte søtest. Vann har dampet bort, og sukkeret i gulrota er blitt konsentrert og litt brunt.`, navn: "Én gulrot, tre metoder" }
    ], oppg: [
      { grad: 4, sp: "Aslak steker 60 kyllingbiter i én panne på en gang. De blir grå og ligger i væske. Forklar hva som skjer, og gi to råd.", svar: "Panna er for full. Den kalde maten senker temperaturen, og væsken som kommer ut, rekker ikke å dampe bort. Da holder overflaten seg rundt 100 grader, og bruning trenger omtrent 140. Råd: Stek i flere omganger, tørk kyllingen med papir først, og la panna bli varm igjen mellom hver omgang. En annen løsning er å bruke ovnen." },
      { grad: 5, sp: "Du har to kjøttstykker: en indrefilet og en bit høyrygg med mye bindevev. Du har én gryte, én panne og tre timer. Hva gjør du med hver av dem, og hva ville skjedd hvis du byttet?", svar: "Indrefileten er mør og stekes raskt i varm panne. Høyryggen brunes først og småkoker så i vann eller kraft i to–tre timer, til bindevevet er blitt mykt. Bytter du, blir høyryggen seig som en støvelsåle, og indrefileten blir tørr og trevlet, fordi den ikke har bindevev som kan bli til gelatin." }
    ] },

    { navn: "Deiger som hever", ferd: ["mh8-deiger"], km: "KM13635", antall: 3, inn: [
      `Bland mel og vann, og du får klister. Elt det i ti minutter, og du får en glatt ball som spretter tilbake når du trykker på den. Ingenting er tilsatt. Hva har skjedd?`,
      `### Nettet
      I hvete, rug og bygg finnes det proteiner som binder seg sammen når de blir våte og blir eltet. De danner et seigt, elastisk nett som heter **gluten**. Nettet gjør to ting: Det holder deigen sammen, og det stenger gassen inne. Uten nett får du luftbobler som sprekker, og et brød som ligner en murstein.`,
      { f: F.bilde("gluten", { navn: true }), t: "Før elting ligger proteinene hulter til bulter. Etterpå er de et nett.", stor: true },
      `Melet avgjør hvor sterkt nettet blir. **Hvete** gir det sterkeste, rug og bygg svakere. **Sammalt mel** har med hele kornet, også skallet, og de skarpe skallbitene skjærer i nettet mens du elter. Det er derfor et brød av bare sammalt mel blir tettere. Men det er også der fiberen er. Bland grovt mel med **siktet** hvetemel, så får du begge deler.`,
      `### Gassen
      Et nett uten gass blir et knekkebrød. Det finnes fire måter å få luft i bakst på: gjær, bakepulver eller natron, damp, og luft som er pisket inn i egg. Bare én av dem er levende.

      **Gjær** er en liten sopp. Den spiser sukker fra melet og lager gassen **karbondioksid**, og litt smak på kjøpet. Varmen bestemmer farten. I kjøleskapet går det svært langsomt, og rundt 35 grader går det fort. Rundt 50 grader dør gjæren. Vannet skal derfor kjennes verken varmt eller kaldt på fingeren.`,
      { f: treglass(), t: "Samme deig, samme tid, tre temperaturer. Alle tre hadde blitt like store til slutt.", stor: true },
      `Legg merke til bildeteksten. Den kalde deigen er ikke ødelagt, bare treg. Setter du den i kjøleskapet over natta, er den klar om morgenen, og den smaker mer, fordi gjæren og melet har fått god tid. Det heter **kaldheving**, og for en vakt som begynner klokka 08.30, er det en liten revolusjon.

      **Bakepulver** er noe helt annet: natron, et surt pulver og litt stivelse. Når det blir vått og varmt, kommer gassen med en gang. Da må røra rett i ovnen. Og her vil du *ikke* ha noe sterkt nett. Elter du en muffinsrøre, blir muffinsene seige. Rør til melet er borte, og stopp.`,
      `### Når gluten er problemet
      For den som har **cøliaki**, er gluten ikke et nyttig nett, men noe som skader tarmen. Da må alt mel av hvete, rug og bygg byttes ut, og alt utstyr være rent. Mel av ris, mais og bokhvete har ikke gluten, og derfor finnes det heller ikke noe nett. Glutenfrie oppskrifter bruker noe annet til å holde på luften, ofte *fiberhusk*, skallet av frø fra en plante. Det suger opp mye vann og blir til en seig gelé.

      Du kan altså ikke bare bytte melet i oppskriften under. Linh har prøvd. Resultatet kunne brukes til å holde døra åpen.`,
      { feil: "Deigen hever dårlig, så jeg har i mer gjær.", rett: "Mer gjær hever fortere, men gir gjærsmak og store hull. Vanligvis er det ikke gjæren som mangler. Det er tid eller varme. Vent en halvtime til." },
      `### Fra mel til brød
      Hvert steg i brødbakingen har en grunn. **Elting** bygger nettet. **Heving** gir gass og smak. **Forming** strammer overflaten, så brødet reiser seg i stedet for å flyte ut. **Etterheving** erstatter gassen du presset ut da du formet. I ovnen utvider gassen seg en siste gang, og så stivner glutenet og stivelsen. Da er formen låst.`,
      { f: F.bilde("deigsteg", { navn: true }), t: "Seks steg. De to stegene der du ikke gjør noe, er de viktigste.", stor: true },
      { eks: "Rundstykkene under har 400 g sammalt og 300 g siktet mel. Hvor grove er de etter brødskalaen?", los: ["Alt mel: 400 g + 300 g = 700 g.", "Andelen sammalt: 400 : 700 = 0,57 = 57 %.", "Brødskalaen: fint 0–25 %, halvgrovt 26–50 %, grovt 51–75 %, ekstra grovt 76–100 %. 57 % er **grovt**."] },
      kort({ tittel: "Grove rundstykker", porsjoner: 16, enhet: "stykker", tid: "2 t 15 min", ovn: "225 grader", bilde: F.mat("rundstykke"), ting: [[400, "g", "sammalt hvetemel"], [300, "g", "siktet hvetemel"], [0.5, "pk.", "gjær (25 g fersk)"], [1.5, "ts", "salt"], [2, "ss", "rapsolje"], [5, "dl", "lunkent vann"]], utstyr: ["bakebolle", "kjøkkenvekt", "stekebrett", "rist"], steg: ["Løs gjæren i det lunkne vannet. Det skal kjennes verken varmt eller kaldt på fingeren.", "Ha i olje, salt og nesten alt melet. Elt i 15 minutter for hånd eller 10 i maskin, og ha i resten av melet litt etter litt. Deigen skal være myk.", "Dekk bollen, og la deigen heve til den er omtrent dobbelt så stor, rundt en time.", "Del deigen i 16 emner på omtrent 80 gram. Trill dem glatte, og legg dem på brettet.", "Etterhev under klede i 30 minutter. Sett ovnen på 225 grader.", "Stek midt i ovnen i 12–15 minutter.", "Avkjøl på rist, så bunnen ikke blir fuktig."], tips: "Frys det du ikke spiser samme dag. Rug og bygg har også gluten, så til en med cøliaki må du bruke glutenfritt mel og en egen oppskrift." }),
      sjekk("Grove rundstykker", "de er gylne og låter hult når du banker på undersiden. En deig som er ferdig eltet, kan strekkes tynt mellom fingrene uten å ryke.", "Kaldhev: Bruk kaldt vann og bare en firedel av gjæren, og la deigen stå tildekket i kjøleskapet over natta. Ha i en håndfull solsikkefrø eller revet gulrot.", "Flate rundstykker har hevet for lenge, eller deigen var for bløt. Tette og tunge har fått for mye mel eller for kort tid."),
      { gjor: `Lag en liten deig av 2 dl hvetemel og ¾ dl vann, og elt den i fem minutter. Hold så klumpen under rennende, kaldt vann mens du klemmer.

      Vannet blir hvitt. Det er stivelsen som renner ut. Etter noen minutter sitter du igjen med noe grått og seigt som ligner tyggegummi. Dra i det. Det er gluten, og nå vet du hva deigen er bygget av. (Denne er ikke for deg som har cøliaki.)`, navn: "Vask ut nettet" }
    ], oppg: [
      { grad: 4, sp: "Yusuf vil at 60 rundstykker skal være nystekte klokka 11.00. Vakta begynner 08.30. Hvordan kan kaldheving løse problemet, og hva må gjøres dagen før?", svar: "Dagen før: Lag deigen med kaldt vann og mindre gjær, form gjerne rundstykkene, dekk dem og sett dem i kjøleskapet. Om morgenen: La dem stå framme mens ovnen blir varm, og stek dem i omganger. Da tar morgenen under en time i stedet for over to, og ovnen kan være ferdig med dem før lunsjen skal inn." },
      { grad: 5, sp: "To like brød: Det ene er eltet i 15 minutter, det andre i 2. Hvordan tror du de blir ulike, og hvordan ville du gjort forsøket rettferdig?", svar: "Det første får et sterkere glutennett og holder bedre på gassen, så det blir høyere og luftigere. Det andre blir trolig lavere og tettere. Et rettferdig forsøk har samme mel, vann, gjær, temperatur, hevetid, vekt og ovn. Bare eltetiden er ulik. Mål høyden og vei brødene, og bak gjerne to av hver." }
    ] },

    { navn: "Når det går galt", km: "KM13635", inn: [
      `Tirsdag kommer Yusufs rundstykker ut av ovnen som små, brune diskoser. Yusuf ser på dem lenge. «De smaker godt», sier Linh, som ikke kan smake på dem. Hun er høflig.

      Alle som lager mat, mislykkes. Forskjellen på en som blir god, og en som gir opp, er hva som skjer etterpå. Proffe kjøkken har en vane som ligner på feilsøking i et dataprogram: Finn det *første* stedet der noe ble annerledes enn det skulle, og forandre **én ting om gangen**.`,
      { tab: [["Hva du ser", "Trolig årsak", "Neste gang"], ["Flatt brød", "hevet for lenge, eller for bløtt", "stek når deigen er dobbel"], ["Tett brød", "for mye mel, for kort tid", "vei melet, vent lenger"], ["Sprukket topp", "for kort etterheving", "la det heve ti minutter til"], ["Brun utenpå, rå inni", "for varm ovn", "lavere varme, lengre tid"], ["Seige muffins", "rørt for mye", "stopp når melet er borte"], ["Klumpete saus", "for varm væske på melet", "rør ut i kald væske først"], ["Vannete gryte", "lokk hele tiden", "kok inn uten lokk"]], t: "Feilsøking. Sju vanlige feil, og hvor de kommer fra" },
      `Yusuf går gjennom stegene. Gjæren var fersk. Vannet var lunkent. Heving: Her er det noe. Deigen sto i halvannen time i stedet for en, fordi det var brannøvelse. Da hadde gjæren brukt opp mye av kreftene, nettet var strukket til det nesten røk, og luften sank ut i ovnen. Neste dag setter Yusuf på minutturet, og tar det med seg ut.`,
      { f: flytkort([["Hva ble\nannerledes?", "#fbe3d6"], ["Hva kan ha\nskjedd?", "#fdf1c9"], ["Forandre\néin ting", "#dff0e4"], ["Test, og\nskriv ned", "#dbe9f2"]].map(x => [x[0].replace("éin", "én"), x[1]]), { h: 92, s: 19 }), t: "Forandrer du tre ting på en gang, vet du aldri hvilken av dem som hjalp.", stor: true },
      `Den siste ruta er den de fleste hopper over. Skriv i margen av oppskriften, med dato. «Ovnen vår: fire minutter til.» Om et år er den kokeboka mer verdt enn en ny.`,
      `### Kan maten reddes?
      Som regel. Det meste som går galt på et kjøkken, er for mye eller for lite av noe, og det kan rettes mens gryta fortsatt står på plata. Bare én ting kan ikke reddes: mat som har stått for lenge i faresonen.`,
      { tab: [["Problemet nå", "Redningen"], ["for tynn saus", "kok inn uten lokk, eller jevn med 1 ss maisstivelse i litt kaldt vann"], ["for tykk suppe", "spe med vann eller kraft, og smak til på nytt"], ["klumper i sausen", "sil den, eller kjør den med stavmikser"], ["svidd i bunnen", "hell over i en ren gryte, og ikke skrap"], ["tørr kylling", "skjær den i biter, og vend dem i saus"], ["for myk pasta", "ha den i en form med saus og ost, og gratiner"]], t: "Førstehjelp for middager" },
      `### Når du ikke har tid til å vente
      Noen dager er det ikke tid til gjær. Scones er bakepulverbakst i sin enkleste form: Du rører sammen, klasker deigen på brettet og er ferdig på en halvtime. Kefiren er sur og setter fart i natronet i bakepulveret. Deigen skal være løs og klissete. Er den pen og fast, trenger den en skvett kefir til.`,
      kort({ tittel: "Grove kefirscones", porsjoner: 12, enhet: "stykker", tid: "30 min", ovn: "230 grader", bilde: F.mat("rundstykke"), ting: [[2, "dl", "siktet hvetemel"], [4, "dl", "sammalt hvetemel, fint"], [3, "ts", "bakepulver"], [1, "ts", "salt"], [2, "ts", "sukker"], [4, "dl", "kefir"]], utstyr: ["bolle", "slikkepott", "stekebrett", "bakepapir"], steg: ["Sett ovnen på 230 grader. Legg bakepapir på brettet.", "Bland alt det tørre godt, så bakepulveret blir jevnt fordelt.", "Hell i kefiren, og rør så vidt sammen med slikkepotten. Deigen skal være klumpete og løs. Er den tørr, har du i litt mer kefir.", "Legg 12 klatter på brettet med ei skje. Ikke form dem.", "Stek midt i ovnen i 12–15 minutter, til de er gylne. Spis dem ferske."], tips: "Har du ikke kefir, rører du 1 ss sitronsaft i 4 dl melk og venter i fem minutter. Laktosefri kefir går like godt." }),
      sjekk("Kefirscones", "en tannpirker kommer ut uten deig på, og bunnen er gyllen.", "Ha i revet ost og gressløk, eller tørket frukt. Bytt halvparten av det sammalte melet med havregryn.", "Er de tette og seige, har du rørt for lenge. Er de flate, har røra stått og ventet mens ovnen ble varm. Gassen forsvant før de kom inn."),
      `### Samme deig, ny middag
      Gjærdeigen kan du nå. Rull den flat, og du har fredag. Her er bunnen halvgrov, og den stekes så varmt ovnen klarer. Høy varme gir sprø bunn før fyllet rekker å bli vått.`,
      kort({ tittel: "Langpannepizza", porsjoner: 4, tid: "1 t 30 min", ovn: "250 grader", bilde: F.rett("pizza"), ting: ["Bunn", [4, "dl", "siktet hvetemel"], [3, "dl", "sammalt hvetemel, fint"], [3, "dl", "lunkent vann"], [0.5, "pk.", "gjær"], [2, "ss", "rapsolje"], [0.5, "ts", "salt"], "Fyll", [3, "dl", "tomatsaus"], [400, "g", "grønnsaker i tynne skiver"], [200, "g", "revet hvitost"], [1, "ts", "tørket oregano"]], utstyr: ["bakebolle", "langpanne", "bakepapir", "kjevle"], steg: ["Løs gjæren i vannet. Ha i olje, salt og melet, og elt i 10 minutter.", "La deigen heve under klede i 45–60 minutter.", "Sett ovnen på 250 grader. Kjevle eller trykk deigen ut på bakepapir i langpanna.", "Smør på saus, men la det være en kant. Fordel grønnsaker og ost, og dryss på oregano.", "Stek nederst i ovnen i 10–15 minutter, til kanten er brun og osten bobler.", "La den stå i tre minutter før du deler den."], tips: "Sopp, squash og fersk tomat gir fra seg vann. Stek dem raskt i panne først, så blir bunnen sprø." }),
      sjekk("Langpannepizza", "undersiden er brun når du løfter et hjørne.", "Bønner, tunfisk, rester av kylling eller bare løk og ost. Tåler noen ikke melk, bruker du plantebasert ost eller mye bakte grønnsaker. 3 av 7 dl mel er sammalt, altså omtrent 43 prosent. Prøv å øke litt for hver gang.", "En våt midte kommer av for mye saus eller fyll. Pizza er brød med noe på, ikke omvendt.")
    ], oppg: [
      { grad: 1, sp: "Hva er det første du gjør når noe er blitt mislykket, hvis du vil lære av det?", svar: "Finner det første stedet der noe ble annerledes enn det skulle, og forandrer én ting neste gang." },
      { grad: 2, sp: "Hvorfor skal sconesdeigen rett i ovnen, mens rundstykkedeigen må vente?", svar: "Bakepulver lager gass med en gang det blir vått, og gassen forsvinner hvis røra står. Gjær lager gass langsomt og trenger tid." },
      { grad: 3, sp: "Du åpner ovnen etter ti minutter. Brødet er nesten svart på toppen, men midten er rå. Hva gjør du nå, og hva gjør du neste gang?", svar: "Nå: Skru ned varmen, legg folie eller bakepapir løst over toppen og stek videre til det låter hult. Neste gang: Lavere temperatur, lengre tid og en plass lenger ned i ovnen." },
      { grad: 4, sp: "Yusuf er misfornøyd med smaken på rundstykkene og endrer tre ting på en gang: mer salt, lengre hevetid og en ny type mel. De blir bedre. Hva er problemet?", svar: "Yusuf vet ikke hvilken av endringene som hjalp. Kanskje gjorde en av dem dem til og med dårligere, uten at det syntes. Forandre én ting om gangen, og sammenlign med den gamle utgaven." },
      { grad: 5, sp: "Hvor stor del av melet i pizzabunnen er sammalt, og hvilken grovhet er det på brødskalaen? Hvor mange desiliter måtte du ha byttet for at bunnen skulle bli «grov»?", svar: "3 : 7 = 0,43, altså 43 %, som er halvgrovt (26–50 %). Med 4 av 7 dl blir det 57 %, og det er grovt. Du må altså bytte 1 dl til. (Regnet i desiliter. Sammalt mel veier litt mindre per dl enn siktet, så i gram blir andelen litt lavere.)" }
    ] },

    { navn: "Test deg selv", inn: [
      `Fredag 18. desember er det grøt i store gryter, og ingen snakker om penger før halv to. Da setter Hedda seg på en melsekk med kassaboka på fanget.`,
      kassa(1),
      `Det er det første plusset. Det er lite, men det er der *etter* at utstyret er betalt. Råvarene gikk fra 16,50 til 15 kroner per porsjon, selv om de bare bakte to av dagene og la på mer frukt.

      «Uten utstyret hadde det vært åtte hundre», sier Hedda.

      «Uten termometrene hadde vi gjettet på kyllingen», sier Linh.

      Aslak har gått ut med avfallet. Yusuf holder døra. De bruker fortsatt fire armer på det.`,
      { les: "Vaktloggen, uke 51", av: "Oppdiktet", tekst: `**Mandag, Aslak.** Kokte poteter til 58. Første gryte: fosskok, så skallet sprakk og de gikk i oppløsning. Andre gryte: skrudde ned da det kokte. Like fort ferdig, og hele. Vann er 100 grader uansett hvor sint det ser ut.

      **Tirsdag, Yusuf.** Diskoser. Se eget avsnitt. Hevet i 90 minutter i stedet for 60 fordi hele skolen sto i skolegården.

      **Onsdag, Linh.** Damp slår koking til brokkoli. Jeg la halvparten i kasserolle og halvparten i sil, og spurte ti stykker. Åtte valgte den dampede, én valgte den kokte, og én spurte om det fantes pølse.

      **Torsdag, Yusuf.** Rundstykkene er runde. De er *runde*. Kaldhevet over natta, 75 gram gjær spart, og jeg fikk sove til halv åtte.

      **Fredag, Hedda.** I går viste steketermometeret 71 på kyllingen etter tiden som sto i oppskriften. Fire minutter til, så 76. Ovnen lyver fortsatt med 15 grader. Nå står det på en lapp på ovnsdøra.` },
      `Les loggen en gang til, og finn begrepene fra kapitlet i den. Aslak beskriver at vann har et *kokepunkt*. Linh har gjort et lite forsøk med to metoder og ti smakere. Yusuf har brukt *kaldheving*, og Hedda har målt i stedet for å stole på klokka. Ingen av dem har skrevet «vi fulgte oppskriften». De skriver hva som skjedde da de gjorde det.

      Det er forskjellen på å lage mat etter en oppskrift og å lage mat med hodet på. Oppskriften er skrevet av noen med en annen ovn, andre poteter og bedre tid. Tallene i den er et utgangspunkt. Det er øynene, fingrene og termometeret ditt som avgjør når maten er ferdig.

      Legg også merke til at loggen har fått flere *tall* enn i uke 50. Nitti minutter, åtte av ti, 71 grader. Tall gjør det mulig for den neste vakta å gjøre det samme på nytt, eller noe annet med vilje. «Litt mye varme» hjelper ingen. «Plata på 6 i stedet for 8» gjør det. Den neste som leser, var ikke der og ser ikke for seg det samme som du gjør.

      Når du har laget en rett tre ganger på denne måten, skjer det noe fint. Du slutter å lese oppskriften som en ordre og begynner å lese den som et brev fra en som har prøvd før deg.

      Test deg selv på dette først: Hvorfor blir maten brun i panna, men ikke i gryta? Hva gjør gluten? Hvorfor er det greit at en deig hever sakte?`
    ], oppg: [
      { grad: 1, sp: "Hvor varmt kan vann bli i en vanlig kasserolle?", svar: "Omtrent 100 grader." },
      { grad: 2, sp: "Er det ledning, strømning eller stråling? a) varmen fra kasserollebunnen til hånden din når du tar på den b) varmlufta i ovnen c) varmen fra et bål en meter unna", svar: "a) Ledning. b) Strømning. c) Stråling." },
      { grad: 2, sp: "Hva er forskjellen på gjær og bakepulver? Skriv to ting.", svar: "Gjær er levende (en sopp) og bruker lang tid. Bakepulver er kjemi, og gassen kommer med en gang røra blir våt og varm. Gjær gir også smak, og bakepulver trenger ikke elting." },
      { grad: 3, sp: "En pakke suppe er merket «grovt brød følger med». På brødposen står det 45 % sammalt mel. Stemmer det?", svar: "Nei. 45 % er halvgrovt (26–50 %). Grovt begynner på 51 %." },
      { grad: 3, sp: "Hvorfor skrur en erfaren kokk ned plata når potetene har begynt å koke?", svar: "Vannet blir ikke varmere enn 100 grader uansett. Fosskok gir bare mer damp, bruker mer strøm og kan ødelegge potetene. Svak koking er like rask." },
      { grad: 4, sp: "Klassen sparer 5,50 kr per rundstykke på å bake selv. Hvor mye sparer de på en uke der de baker 70 om dagen i fem dager? Hvorfor er ikke hele beløpet «gratis penger»?", svar: "5,50 · 70 · 5 = 1 925 kr. Men det koster arbeidstid, strøm og ovnsplass, og ovnen kan ikke brukes til noe annet imens. I en vanlig bedrift ville lønnen spist opp mye av forskjellen." },
      { grad: 5, sp: "Skriv en feilsøking på fem linjer for en rett du selv har mislykkes med. Ta med hva du så, to mulige årsaker, og hvilken du ville testet først.", svar: "Et godt svar beskriver noe konkret du *så* eller smakte, ikke bare «det ble dårlig». Årsakene skal kunne undersøkes hver for seg, og du begrunner hvorfor du tester den ene først, for eksempel fordi den er lettest å prøve eller mest sannsynlig." }
    ] }
  ],
  sam: ["Varme kommer inn i maten ved ledning, strømning og stråling. Inne i maten går den sakte.", "Vann blir ikke varmere enn 100 °C. Bruning begynner rundt 140 °C og trenger en tørr overflate.", "Mør mat vil ha kort tid. Seig mat med bindevev vil ha lang, fuktig varme.", "Gluten er et seigt nett som holder på gassen. Elting bygger det.", "Gjær er levende og trenger tid. Bakepulver virker med en gang.", "Kaldheving er langsom heving i kjøleskapet. Den gir god smak og sparer tid om morgenen.", "Når noe går galt: Finn det første som ble annerledes, og forandre én ting om gangen."],
  samf: flytkort([["elte", "#fbe3d6"], ["heve", "#fdf1c9"], ["forme", "#fbe3d6"], ["etterheve", "#fdf1c9"], ["steke", "#dff0e4"]], { h: 70, alt: "Veien til et brød: elte, heve, forme, etterheve og steke" }) },

{ navn: "Smak og kvalitet", laer: ["å kjenne igjen de fem grunnsmakene, og bruke dem til å rette opp en rett", "å vurdere råvarer med sansene, og velge riktig vare til riktig bruk", "å teste mat på en rettferdig måte og lese resultatet", "å forbedre en oppskrift, én endring om gangen"],
  inn: [
    `Mandag 4. januar er det 14 minusgrader og suppeuke. Linsesuppe til 66. Hedda har regnet ut porsjonsprisen til øret, og den er den laveste noensinne.

    Klokka 11.55 er lunsjen over. De har solgt 35.

    Suppa står igjen i gryta, blank og tykk og helt etter oppskriften. En jente i tiende setter fra seg en nesten full skål. «Den er ikke vond», sier hun. «Den er bare … suppe.»

    Det er vanskelig å finne en verre anmeldelse.`,
    { f: F.soyler([["man", 35], ["tir", 48], ["ons", 52], ["tor", 58], ["fre", 62]], { over: true }), t: "Solgte porsjoner i suppeuka. Dette kapitlet handler om hva som skjedde mellom mandag og fredag." },
    `Alt var riktig med suppa, bortsett fra smaken. Den hadde Hedda hoppet over. «Det sto *smak til* i siste punkt», sier Yusuf. «Hva gjorde du der?»

    «Jeg smakte», sier Hedda. «Det sto ikke hva jeg skulle gjøre etterpå.»

    Det er en rettferdig innvending. Her er svaret.`
  ],
  del: [
    { navn: "Smake til", ferd: ["mh8-smakstil"], km: "KM13636", antall: 3, inn: [
      `Å **smake til** er å smake, finne ut hva som mangler, og rette det opp rett før servering. De fleste griper etter saltet. Noen ganger er det riktig. Andre ganger mangler det litt sitron, eller noe rundt og fyldig. For å vite forskjellen må du ha ord for det du kjenner.`,
      `### Fem grunnsmaker
      Tunga kjenner fem **grunnsmaker**: søtt, salt, surt, bittert og **umami**. Umami er den fyldige smaken i kraft, moden ost, tomat, sopp og soyasaus. Ordet er japansk, og smaken ble beskrevet av kjemikeren Kikunae Ikeda i 1908.`,
      { f: F.bilde("grunnsmaker", { navn: true }), t: "De fem grunnsmakene, og mat som har mye av hver", stor: true },
      `Hele tunga kan kjenne alle fem. Kartet med «søtt foran og bittert bak» finnes fortsatt i mange bøker, men det er feil.

      Og mye av det du kaller smak, er egentlig **lukt**. Aromaen går opp i nesa bakveien, gjennom svelget. Hold for nesa og spis en bit sjokolade: Du kjenner søtt og bittert, men ikke sjokolade. Slipp nesa, og der er den. Det er derfor mat smaker så lite når du er forkjølet.`,
      `### Verktøykassa
      Smakene påvirker hverandre. Det er hele hemmeligheten. Salt demper det bitre, sødme demper det sure, og syre gjør fet mat frisk.`,
      { tab: [["Maten er …", "Prøv", "Hvorfor"], ["flat", "salt", "løfter andre smaker"], ["tung og fet", "syre", "gjør den frisk"], ["for sur", "sødme eller fett", "demper det sure"], ["bitter", "salt eller sødme", "demper det bitre"], ["tynn", "umami, eller kok inn", "gir fylde"], ["for sterk", "yoghurt, fett", "tar brodden"]], t: "Verktøykassa. Heng den ved komfyren." },
      `**Fett** er ikke en grunnsmak, men det bærer aroma og gir en rund følelse i munnen. **Chili** er heller ikke en smak. Stoffet **kapsaicin** virker på nerver som kjenner varme og smerte, så kroppen din tror på ordentlig at det brenner. Kapsaicin løser seg i fett og nesten ikke i vann. Derfor hjelper melk og yoghurt bedre enn et glass vann.`,
      `### Slik gjør du det
      1. Smak med en ren skje.
      2. Spør: Hva er det for mye av? Hva mangler?
      3. Ha i *litt*, rør godt, og vent et øyeblikk.
      4. Smak på nytt, med en ny ren skje.

      Du kan alltid ha i mer. Du kan aldri ta ut igjen. Salt derfor mot slutten, særlig hvis retten skal **koke inn**. Når vannet damper bort, blir saltet igjen, og sausen blir saltere uten at du har gjort noe.`,
      { eks: "Linsesuppa fra mandag smaker «bare suppe». Hvordan ville du ha funnet feilen?", los: ["Smak: Den er mild og litt søt av gulrot. Ingenting stikker seg fram. Den er *flat*.", "Ta tre små skåler. Ha en klype salt i den ene, noen dråper sitron i den andre, og begge deler i den tredje.", "Skåla med salt smaker mer. Skåla med sitron smaker friskere. Skåla med begge smaker mest *linser*.", "Regn om til hele gryta: litt og litt, og smak hver gang."] },
      { feil: "Suppa er for salt. Kok en potet i den, så trekker poteten ut saltet.", rett: "Poteten suger opp litt av væsken, men væsken som er igjen, er like salt som før. Lag heller *mer* av retten uten salt: mer vann, tomat, linser eller grønnsaker." },
      { f: fig(620, 214, [["for salt", "#dbe9f2"], ["mer mat,\nikke mer salt", "#dff0e4"], ["passe", "#fdf1c9"]].map(([t, f], i) => { const x = 20 + i * 206, h = [50, 100, 100][i]; return P(`M${x} 30H${x + 160}L${x + 146} 150Q${x + 80} 160 ${x + 14} 150Z`, "#fff", 2.4) + P(`M${x + 14 - h * .1} ${150 - h}H${x + 146 + h * .1}L${x + 146} 149Q${x + 80} 159 ${x + 14} 149Z`, f, 1.6) + seri(12, k => C(x + 28 + (k * 47) % 104, 146 - (k * 29) % Math.max(20, h - 14), 3.4, S, 0)) + TX(x + 80, 184, t, { s: 18 }) + (i < 2 ? pil(x + 168, 92, x + 198, 92, ROD, 3.4) : ""); }).join(""), "Tre skåler med like mange saltkorn. I den første er det lite mat, og den er for salt. I de to neste er det dobbelt så mye mat, og saltet er fordelt på mer."), t: "Like mye salt i alle tre. Det er mengden mat som er forskjellig.", stor: true },
      `### Krydder har også en tid
      Tørkede krydder og urter slipper mest smak i varmt *fett*. Fres dem i oljen et halvt minutt før du har i væsken, så smaker den samme teskjeen mye mer. Lenger tåler de ikke. Brent krydder er bittert.

      Friske, myke urter som persille, koriander og basilikum er motsatt. Aromaen fordamper når de koker, så de skal i helt til slutt. Timian og rosmarin har harde blad og tåler å være med fra begynnelsen. Har du bare tørkede urter der oppskriften sier friske, bruker du omtrent en tredel, for vannet er borte og smaken er tettere.`,
      { tab: [["Krydder eller urt", "Passer til", "Når?"], ["spisskummen", "linser, bønner, kikerter", "i varm olje"], ["paprikapulver", "kylling, bønner", "kort i olje, brenner lett"], ["timian", "rotgrønnsaker, kylling", "fra begynnelsen"], ["tørket oregano", "pizza, tomatsaus", "i sausen"], ["kanel", "grøt, epler, gryter", "fra begynnelsen"], ["fersk persille", "fisk, suppe, poteter", "helt til slutt"], ["fersk basilikum", "tomat og ost", "helt til slutt"]], t: "Sju smaker som får deg gjennom det meste" },
      { gjor: `Fyll fem glass med lunkent vann, og ha litt av hver i: sukker, salt, sitronsaft, kald, sterk te, og soyasaus. Spør først om noen er allergiske. Vanlig soyasaus har både soya og hvete.

      La noen smake med lukkede øyne og finne grunnsmaken. Ett av glassene har to grunnsmaker samtidig. Hvilket? (Soyasausen er både salt og umami.)`, navn: "Fem glass" },
      `Tomatsaus er den beste retten å øve på. Den kan bli for sur, for flat eller for tung, og alt kan rettes opp på et par minutter.`,
      kort({ tittel: "Tomatsaus du smaker til selv", porsjoner: 4, tid: "35 min", bilde: F.rett("pasta"), ting: [[1, "", "løk"], [2, "", "fedd hvitløk"], [2, "ss", "rapsolje eller olivenolje"], [1, "ss", "tomatpuré"], [3, "bokser", "hermetiske tomater (400 g)"], [1, "ts", "tørket basilikum"], [0.5, "ts", "salt"], "Til å smake til med", ["", "", "sukker, eddik, salt og pepper"]], utstyr: ["kasserolle", "sleiv", "flere teskjeer"], steg: ["Hakk løk og hvitløk. Fres dem i oljen på middels varme til løken er blank.", "Rør inn tomatpuréen, og la den frese i ett minutt. Da blir smaken dypere.", "Ha i tomatene og basilikum. Småkok uten lokk i 20 minutter.", "Smak. Skriv ned hva du kjenner.", "Er den sur? Ha i en halv teskje sukker. Er den flat? Ha i litt av saltet. Er den tung? Noen dråper eddik.", "Smak på nytt etter hver endring."], tips: "Vil du ha mer umami, rører du inn revet parmesan, eller en skje soyasaus." }),
      sjekk("Tomatsaus", "sleiva lager et spor i bunnen av kasserollen som lukker seg langsomt, og du ikke lenger kommer på noe som mangler.", "Kok inn til halvparten, og du har pizzasaus. Ha i linser, og den blir middag. Spe med vann, og den er suppe.", "Ble den brent i bunnen, må du ikke skrape. Hell den over i en ren kasserolle, og la det svarte bli igjen."),
    ], oppg: [
      { grad: 4, sp: "En gulrotsuppe smaker søtt og litt kjedelig. Du har salt, sitron, sukker, fløte og soyasaus. Hvilke to velger du først, og i hvilken rekkefølge? Begrunn.", svar: "Salt og sitron er gode valg. Salt løfter smaken av gulrot, og syre balanserer sødmen og gjør suppa frisk. Begynn med litt salt, rør og smak, og ha så i noen dråper sitron. Soyasaus kan også begrunnes, for den gir salt og umami. Sukker og fløte gjør suppa enda søtere og rundere, og det er ikke det som mangler." },
      { grad: 5, sp: "En saus med riktig saltsmak skal kokes inn fra 8 dl til 4 dl. Hva skjer med saltet, og hvordan ville du planlagt dette?", svar: "Vannet damper bort, men saltet blir igjen. Når sausen er halvert, er den omtrent dobbelt så salt per desiliter. Salt derfor lite eller ingenting i starten, og smak til når sausen har fått riktig tykkelse. Pass også på ingredienser som har salt i seg, som buljong og soyasaus." }
    ] },

    { navn: "Råvarer", ferd: ["mh8-kvalitet"], km: "KM13636", antall: 3, inn: [
      `Tirsdag skal det bli tomatsuppe. Linh og Aslak er i butikken før skolen. To kasser tomater står ved siden av hverandre. Den ene er knallrød, hard og lukter ingenting. Den andre er merket «klasse 2» og er litt bulkete, litt mørkere og lukter tomatplante på to meters hold. Den koster halvparten.

      «De ser gamle ut», sier Linh.

      «Det gjør bestemor også», sier Aslak. «Hun vinner likevel hver gang vi spiller kort.»`,
      `### Bruk sansene i fast rekkefølge
      **Kvalitet** er at varen er god til det du skal bruke den til. Det kan du lære deg å kjenne igjen. **Se** på farge og overflate. **Kjenn** på fasthet og vekt. **Lukt** ved stilken eller snittet. **Lytt**: En fersk gulrot knekker, en gammel bøyer seg. **Smak** til slutt, når det er trygt.`,
      { tab: [["Råvare", "God", "Dårlig"], ["Hel fisk", "blanke øyne, røde gjeller, lukter hav", "matte øyne, brune gjeller, sterk lukt"], ["Fiskefilet", "blank og fast", "sprekker, ligger i væske"], ["Bladgrønt", "sprøtt, friskt snitt", "slapt, brune kanter"], ["Gulrot", "hard og tung", "bøyer seg, tørr"], ["Bær", "tørre og hele", "våt bunn i kurven, mugg"], ["Kjøtt", "fuktig og fast", "klissete, sur lukt"]], t: "Hva du ser etter i butikken" },
      `Egg har sin egen test. Skallet er fullt av bitte små porer. Vann damper ut, og luft kommer inn, så luftlomma i egget vokser uke for uke. Legg egget i vann, og du ser hvor gammelt det er. At det reiser seg, betyr ikke at det er bedervet. Slå det ut i en kopp og lukt. Er det dårlig, trenger du ikke lure.`,
      { f: F.bilde("eggtest", { navn: true }), t: "Alderen på et egg, uten å knuse det", stor: true },
      `### Maten lever videre
      Frukt og grønnsaker er levende også etter at de er plukket. Bananer, avokado, pærer og tomater **modnes** videre hjemme og blir mykere. Bananer og epler gir fra seg gassen **etylen**, som får annen frukt til å modnes fortere. Legg en hard avokado i en pose sammen med en banan, så går det gjerne et par dager raskere. Jordbær og druer modnes nesten ikke etter plukking. De må være gode når du kjøper dem.`,
      { rad: [{ f: F.mat("banan", { b: 130 }), t: "modnes hjemme" }, { f: F.mat("avokado", { b: 130 }), t: "modnes hjemme" }, { f: F.mat("jordbaer", { b: 130 }), t: "må være modne" }, { f: F.mat("drue", { b: 130 }), t: "må være modne" }] },
      `Riktig lagring tar vare på kvaliteten. Poteter skal ligge **mørkt og kjølig**, ellers blir de grønne og danner **solanin**, som er giftig. Skjær bort små, grønne flekker, og kast poteter som er helt grønne. Tomater mister aroma i kjøleskapet. Brød blir fortest tørt der, men holder seg fint i fryseren.`,
      `### Når på året?
      En norsk jordbærkurv i juli og en importert i januar heter det samme og er to forskjellige ting. Bær som skal reise langt, plukkes før de er helt modne, så de tåler turen. **Sesong** er den tiden på året da en vare er moden og finnes i store mengder der du bor. Da er den ofte best, og ofte billigst.

      I januar er det rotgrønnsakene som har sesong, eller rettere sagt: de ligger på lager og har det bra der. Kålrot, gulrot, hodekål, løk og potet er høstet i september og oktober og holder langt ut på våren. Hermetiske tomater er et godt vintervalg, for de er plukket modne og lagt på boks med en gang.`,
      `### Hva datoen sier
      To datoer ser like ut og betyr helt ulike ting. **Siste forbruksdag** står på mat som fort blir farlig, som kjøttdeig og fersk kylling. Den handler om trygghet, og du skal ikke spise maten etter datoen. **Best før** handler om kvaliteten. Se, lukt og smak: Yoghurt er ofte like fin to uker senere.`,
      { f: fig(620, 214, R(6, 8, 292, 190, "#fbe3d6", 8, 2.6, ROD) + TX(152, 44, "Siste forbruksdag", { s: 23, v: 800 }) + TX(152, 78, "08.01.2027", { s: 22, v: 500 }) + TX(152, 124, "handler om trygghet", { s: 19 }) + TX(152, 160, "Etter datoen: kast", { s: 19, f: ROD, v: 700 }) + R(322, 8, 292, 190, "#dff0e4", 8, 2.6, GRONN) + TX(468, 44, "Best før", { s: 23, v: 800 }) + TX(468, 78, "08.01.2027", { s: 22, v: 500 }) + TX(468, 124, "handler om kvalitet", { s: 19 }) + TX(468, 160, "Etter datoen:\nse, lukt, smak", { s: 19, f: GRONN, v: 700 }), "To merkelapper. Siste forbruksdag handler om trygghet, og etter datoen kastes maten. Best før handler om kvalitet, og etter datoen ser, lukter og smaker du."), t: "Datoen gjelder uåpnet mat som er lagret riktig", stor: true },
      `### Pen, dyr eller god?
      En skjev gulrot smaker som en rett. En myk tomat er dårlig i salat og perfekt i suppe, for den har mer sødme og aroma. Og det er kiloprisen, ikke størrelsen på pakka, som forteller hva du betaler. Spør alltid: Hva skal jeg bruke den til?

      Linh og Aslak kjøper kassa med bulkete tomater. Ovnen gjør resten: Vann damper bort, sukkeret blir konsentrert, og kantene brunes.`,
      { snakk: "Butikken selger tomater i klasse 2 til halv pris. Hvorfor er det likevel mange som kjøper de dyre? Hva skulle til for at flere valgte de bulkete?" },
      kort({ tittel: "Ovnsbakt tomatsuppe", porsjoner: 4, tid: "1 time", ovn: "210 grader", bilde: F.rett("suppe"), ting: [[1.2, "kg", "modne tomater"], [2, "", "løk"], [4, "", "fedd hvitløk"], [2, "ss", "rapsolje"], [1, "ts", "salt"], [3, "dl", "vann"], [1, "ts", "tørket basilikum"]], utstyr: ["langpanne", "gryte", "stavmikser"], steg: ["Sett ovnen på 210 grader. Skjær bort bløte flekker, og kast tomater med mugg.", "Del tomatene i to og løken i båter. La hvitløken ha skallet på.", "Legg alt i langpanna. Drypp på olje, og dryss på salt.", "Bak i 40 minutter, til kantene er mørke.", "Press hvitløken ut av skallet. Ha alt i en gryte med vann og basilikum.", "Kok opp, ta gryta av plata og kjør glatt med stavmikser. Smak til."], tips: "Server med kokt egg eller bønner og grovt brød, så blir det en hel middag." }),
      sjekk("Ovnsbakt tomatsuppe", "kantene på tomatene er mørke før du tar dem ut, og suppa er blank og jevn etter miksingen.", "Bytt en tredel av tomatene med paprika eller gresskar. En skvett matfløte eller havrefløte gjør den mildere.", "Er den tynn, var tomatene vassne: Kok inn uten lokk. Er den bitter, ble noe svart i ovnen. Mørkebrunt er smak, svart er det ikke."),
    ], oppg: [
      { grad: 4, sp: "Du skal lage tre ting: en tomatsalat, en tomatsuppe og smørbrød som skal stå i to dager. Du finner harde tomater til 40 kr per kg og myke til 20 kr per kg. Hva kjøper du til hva, og hvorfor?", svar: "Myke til suppa: De smaker mer, og konsistensen forsvinner likevel. Faste, modne til salaten, fordi de holder formen når du skjærer dem. Til smørbrød som skal stå, også de faste, for de slipper mindre væske. (Eller legg tomaten på like før servering.)" },
      { grad: 5, sp: "«Dyr mat har høyere kvalitet enn billig mat.» Finn ett eksempel som støtter påstanden, ett som sier det motsatte, og formuler en setning som er mer presis.", svar: "Støtter: En ost som er lagret i to år, koster mer og har mer smak enn en ung ost. Imot: Bulkete tomater er billigere og kan smake mer enn pene, og noen dyre varer er dyre på grunn av merket eller emballasjen. Mer presist: «Prisen sier noe om hva det har kostet å lage, frakte og selge varen. Kvaliteten avhenger av hva du skal bruke den til.»" }
    ] },

    { navn: "Smakstesten", km: "KM13636", inn: [
      `Onsdag vil Yusuf ha hummus på rundstykkene. De har laget tre utgaver, og hele gjengen er enige om at den ene er best. Problemet er at de er enige om hver sin.

      «Vi stemmer», sier Aslak.

      «Vi tester», sier Hedda.`,
      `### Hva er en rettferdig test?
      Når du *vet* hva du smaker på, smaker du delvis det du venter. Folk gir høyere poeng til det de tror er dyrt, det de har laget selv, og det venninnen nettopp sa var godt. Derfor bruker de som utvikler mat, en **blindtest**: Smakerne vet ikke hvilken utgave som er hvilken.

      - Merk skålene med koder, for eksempel A, B og C. Ikke 1, 2 og 3, for mange tenker at 1 er best.
      - Forandre *én* ting mellom utgavene. Ellers vet du ikke hva du målte.
      - La alle smake alene og skrive ned poengene før noen sier noe.
      - Bytt rekkefølgen fra person til person. Det første du smaker, får ofte mer oppmerksomhet.
      - Drikk vann mellom hver smaksprøve.`,
      `Tenk også på hvem du spør. Ti venner som vet at du har laget maten, gir deg ti høflige svar. Et godt spørsmål er dessuten åpent. «Var den god?» får nesten alltid ja. «Hva ville du forandret?» får deg videre.

      Hedda lager et skjema på en halv side: kode, poeng for smak, poeng for konsistens, og én linje til egne ord. Den linjen viser seg å være den nyttigste.`,
      { f: fig(620, 210, [["A", "som i\noppskriften", "#f0dcae"], ["B", "dobbelt så\nmye sitron", "#f5e6a8"], ["C", "dobbelt så\nmye salt", "#e9d3a6"]].map(([k, t, f], i) => { const x = 104 + i * 206; return E(x, 76, 82, 30, "#fff", 2.4) + P(`M${x - 82} 76C${x - 78} 128 ${x - 34} 138 ${x} 138C${x + 34} 138 ${x + 78} 128 ${x + 82} 76`, "#eef1f3", 2.4) + E(x, 78, 70, 23, f, 1.6) + strek(`M${x - 34} 80C${x - 10} 64 ${x + 20} 92 ${x + 36} 76`, "#b9954c", 2.6) + R(x - 20, 100, 40, 30, "#fff", 3, 1.8) + TX(x, 123, k, { s: 22, v: 800 }) + TX(x, 170, t, { s: 18, v: 500 }); }).join("") + TX(4, 20, "Bare prøvelederen vet dette:", { s: 18, a: "start" }), "Tre skåler hummus merket A, B og C. A er som i oppskriften, B har dobbelt så mye sitron og C har dobbelt så mye salt."), t: "Forsøket. Smakerne ser bare bokstavene.", stor: true },
      kort({ tittel: "Hummus", porsjoner: 8, tid: "10 min", bilde: F.rett("hummus"), ting: [[2, "bokser", "kikerter (400 g)"], [1, "ss", "tahini (sesampasta)"], [0.5, "", "sitron, saften"], [2, "", "fedd hvitløk"], [1, "dl", "rapsolje"], [0.5, "ts", "salt"], [0.5, "ts", "malt spisskummen"]], utstyr: ["stavmikser eller foodprosessor", "sil", "bolle"], steg: ["Hell av kikertene i en sil over en bolle. Spar 1 dl av væsken.", "Ha kikerter, tahini, sitronsaft, hvitløk, salt og spisskummen i en høy bolle.", "Kjør til det er grovt mos. Skrap ned kantene.", "Hell i oljen litt etter litt mens du kjører.", "Spe med kikertvann, en spiseskje om gangen, til hummusen er luftig og myk.", "Smak til med salt og sitron."], tips: "Tahini er laget av sesam, som er et av de 14 allergenene. Uten tahini, og med litt mer olje, blir det en fin kikertkrem." }),
      sjekk("Hummus", "den er så glatt at du ikke kjenner korn mot ganen, og et spor av skja blir stående.", "Bak en rødbete eller en paprika og kjør den med. Bytt halvparten av kikertene med hvite bønner. Hummus kommer fra Midtøsten, og hver by har sin rette utgave.", "Er den kornete, har du kjørt for kort eller hatt i for lite væske. Er den bitter, er det ofte tahinien eller for mye rå hvitløk."),
      `### Resultatet
      Ti elever fra andre klasser smaker og gir poeng fra 1 til 6.`,
      { tab: [["Utgave", "Poengene fra ti smakere", "Snitt"], ["A", "3 4 3 4 3 5 4 3 4 3", "3,6"], ["B", "5 4 5 4 5 5 4 6 5 4", "4,7"], ["C", "2 6 1 6 3 6 1 6 2 6", "3,9"]], t: "Se på mer enn snittet" },
      `B vinner. Men se på C. Snittet er nesten som A, og det er en helt annen historie bak: Halvparten elsket den, og halvparten syntes den var for salt til å spise. Ingen ga den 4. Snittet på 3,9 beskriver altså *ingen* av smakerne.

      Linjen med egne ord forklarer resten. De som ga C lave poeng, skrev «salt», «saltvann» og «hjelp». De som ga den høye, skrev «endelig smak». De har smakt på det samme og kjent hver sin ting. Noe av det er vane: Den som er vant til mye salt, merker mindre av det.

      Det er verdt å huske neste gang noen sier at «folk flest» mener noe. Ofte er det to grupper som mener hver sitt.

      Klassen velger B, og setter salt på bordet. Da kan de som ga C en sekser, ordne resten selv.`,
      { snakk: "En restaurant vil ha retter som alle synes er greie. En annen vil ha retter som noen elsker og andre ikke tåler. Hvem av dem ville valgt A, B og C? Hva bør en skolekantine velge?" }
    ], oppg: [
      { grad: 1, sp: "Hva er en blindtest?", svar: "En test der smakerne ikke vet hvilken utgave de smaker på." },
      { grad: 2, sp: "Finn to ting som er galt med denne testen: «Jeg satte fram min hummus og en fra butikken, sa hvilken som var min, og spurte alle høyt hvilken som var best.»", svar: "Smakerne visste hvilken som var hvilken, og de hørte hverandres svar. Den som laget den ene, sto dessuten og så på. Alt dette påvirker svarene." },
      { grad: 3, sp: "Fem smakere gir en suppe poengene 4, 5, 3, 5 og 3. Regn ut snittet.", svar: "4 + 5 + 3 + 5 + 3 = 20, og 20 : 5 = 4." },
      { grad: 4, sp: "To utgaver av tomatsausen får samme snitt, 4,0. Den ene fikk 4 4 4 4 4, den andre 6 2 6 2 4. Hvilken ville du servert i kantina, og hvilken ville du satset på hvis du skulle selge saus på glass i en spesialbutikk?", svar: "I kantina passer den første best, for ingen misliker den, og alle må spise det samme. I en spesialbutikk kan den andre være bedre: Det holder at noen liker den svært godt og kommer tilbake. Et godt svar sier at snittet skjuler forskjellen." },
      { grad: 5, sp: "Du vil finne ut om grove rundstykker smaker bedre når de er kaldhevet. Skriv en plan for testen: hva du holder likt, hva du forandrer, hvordan du unngår at smakerne gjetter, og hvor mange du spør.", svar: "Likt: mel, vann, salt, størrelse, steketid, avkjøling og hvor gamle rundstykkene er når de smakes. Ulikt: bare hevingen (og gjærmengden må tilpasses, så det må du si fra om). Skjær dem i like biter, merk dem med koder, bytt rekkefølge og la alle svare skriftlig. Ti smakere er et minimum. Med få smakere kan resultatet være flaks, og da bør testen gjentas." }
    ] },

    { navn: "Test deg selv", inn: [
      `Fra tirsdag til fredag sto det en kasse ved utgangen med en blokk og et spørsmål: **Hvorfor spiser du ikke her?** Klassen regnet med å få ti svar. De fikk 84.`,
      { f: lapper(["Rekker det ikke.\nKøen er lengre\nenn pausen.", "Jeg har matpakke.\nDen er god.\nHilsen meg", "Hva er det i\nsuppa? Spurte.\nIngen visste.", "14 minutter i kø.\n11 minutter å\nspise på.", "Tåler ikke egg.\nTør ikke.", "Den suppa på\nmandag.\nUnnskyld."]), t: "Seks av de 84 lappene", stor: true },
      { f: liggende([["rekker det ikke", 31], ["egen mat, fornøyd", 22], ["vet ikke hva som er i", 14], ["liker ikke maten", 9], ["for dyrt", 8]], { L: 220, alt: "Svarene fordelt: rekker det ikke 31, egen mat og fornøyd 22, vet ikke hva som er i maten 14, liker ikke maten 9, for dyrt 8." }), t: "84 svar, sortert av Hedda", stor: true },
      `Aslak leser dem høyt. Det blir stille etter den om egg.

      Hva gjør man med 84 lapper? Hedda og Linh sorterte dem i hauger etter hva de *handlet om*, ikke hvor sinte de var. Lappen med seks utropstegn og lappen med blyant og små bokstaver teller like mye. Noen lapper passet i to hauger. Da ble de enige om en regel: Den første grunnen på lappen teller.

      Hele uka har de trodd at det handlet om smaken. Det gjorde det også, for salget steg fra 35 til 62 da suppa ble bedre. Men bare ni av 84 svarte at de ikke liker maten. Den største gruppa er de som *gir opp køen*. Og fjorten stykker lar være å spise fordi ingen har fortalt dem hva som er i maten. Det er ikke et smaksproblem. Det er en skål suppe og en lapp unna.

      Åtte synes det er for dyrt. Hedda ser lenge på det tallet, og på forslaget sitt om å sette opp prisen. Så stryker hun det ut.`,
      kassa(2),
      { f: kurve(3), t: "Tre uker, 25 dager igjen", stor: true },
      `Et pluss på 555, enda mandagen var den dårligste dagen siden de begynte. Når råvarene koster 14 kroner, tåler regnskapet en skål suppe som ingen vil ha. Hvor mange *skåler* det tåler, er det foreløpig ingen som har regnet på.

      Torsdag skrev Linh en liste over alt som var i suppa, og hengte den ved siden av gryta. Det tok fire minutter. Eleven som ikke tåler egg, sto og leste den lenge, tok et brett og sa «takk» til ingen spesiell. Dagen etter sto vedkommende der igjen, med en venn.

      Det er én kunde til, kanskje to. Det synes nesten ikke i kassaboka. Men det er også et svar på hvem en skolekantine er for.

      Legg også merke til hva som *ikke* skjedde. Ingen skrev at de savnet pizza, og ingen skrev at de ville ha brus. Klassen hadde på forhånd gjettet på begge deler, og de hadde tatt helt feil. Å gjette hva andre mener, er lett. Å la være å gjette er vanskeligere, og det koster bare en kasse, en blokk og litt mot til å lese svarene.

      Smak er et fag med to halvdeler. Den ene er å kjenne etter: Er det flatt, surt, tungt? Den andre er å spørre andre uten å legge ordene i munnen på dem. I denne uka har klassen gjort begge deler, og de fikk svar på noe de ikke hadde spurt om. Det er et godt tegn på at spørsmålet var åpent nok.

      Før du begynner på oppgavene: Kan du de fem grunnsmakene? Vet du hva du gjør med en saus som er for sur, og en som er for salt? Vet du forskjellen på de to datoene?`
    ], oppg: [
      { grad: 1, sp: "Skriv de fem grunnsmakene, og én matvare til hver.", svar: "For eksempel: søtt (honning), salt (oliven), surt (sitron), bittert (kakao, grapefrukt), umami (parmesan, soyasaus, sopp)." },
      { grad: 2, sp: "Sausen er for sur. Hva kan du ha i? a) eddik b) litt sukker c) fløte d) sitron", svar: "b) og c). Sødme og fett demper det sure. Eddik og sitron gjør den surere." },
      { grad: 2, sp: "Kjøttdeigen har siste forbruksdag i går. Yoghurten har best før i går. Hva gjør du med hver av dem?", svar: "Kjøttdeigen kastes, for datoen handler om trygghet. Yoghurten ser, lukter og smaker du på. Er den fin, kan du spise den." },
      { grad: 3, sp: "Hvor mange prosent av de 84 svarene handlet om køen? Rund av til hele prosent.", svar: "31 : 84 = 0,369, altså 37 %." },
      { grad: 3, sp: "Hvorfor er rekkefølgen «se, kjenn, lukt, smak» lur når du skal vurdere mat?", svar: "Du begynner med det som er tryggest og går til det som er mest risikabelt. Ser eller lukter maten dårlig, slipper du å smake på den. Husk likevel at farlige bakterier ofte ikke synes eller lukter." },
      { grad: 4, sp: "Hedda strøk ut forslaget om høyere pris etter at hun leste lappene. Åtte av 84 skrev at det er for dyrt. Er det nok til å la være? Argumenter for og imot.", svar: "For å la være: Noen har allerede sluttet på grunn av prisen, og flere kan følge etter. Lunsjen skal også være for dem med lite penger. Imot: Åtte er under ti prosent, og resten nevnte andre ting. Lappene kom dessuten bare fra dem som *ikke* spiser i kantina og gadd å svare, så de forteller ikke hva kundene mener. Et godt svar ser at tallet må tolkes." },
      { grad: 5, sp: "Klassen fikk svar fra 84 av 212 elever. Hvem mangler i undersøkelsen, og hvordan kan det gjøre resultatet skjevt? Foreslå en bedre måte å spørre på.", svar: "De som allerede spiser i kantina, de som ikke gikk forbi kassa, og de som ikke orket å skrive. Kanskje svarte de misfornøyde oftere enn andre. Bedre: Trekk tilfeldig ut elever fra alle klasser og spør dem, eller la alle svare i en skoletime. Still samme åpne spørsmål til alle, også til kundene." }
    ] }
  ],
  sam: ["Smak til rett før servering: smak, finn ut hva som mangler, ha i litt, og smak igjen.", "Salt løfter, syre frisker opp, sødme og fett demper surt. Umami gir fylde.", "Er maten for salt, må du lage mer av den uten salt.", "Kvalitet er at varen passer til det du skal bruke den til. Pen og dyr er ikke det samme som god.", "Siste forbruksdag handler om trygghet. Best før handler om kvalitet.", "I en blindtest vet ikke smakerne hva de smaker på. Forandre én ting om gangen.", "Se på alle poengene, ikke bare snittet."],
  samf: flytkort([["smak", "#fdf1c9"], ["hva\nmangler?", "#fbe3d6"], ["ha i litt", "#dff0e4"], ["smak igjen", "#fdf1c9"]], { h: 80, s: 20, alt: "Å smake til: smak, finn ut hva som mangler, ha i litt, og smak igjen" }) }
]);
}
