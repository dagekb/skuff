/* Mat og helse 7, kapittel 4: Les før du kjøper (torsdag formiddag). Rammen, tallene og tegnesakene står i mathelse-7.js. Butikken, varene og prisene er tenkte. */
{
const { S, SNO, VARM, ROD, GRONN, BLA, ORA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, flate, klipp, byste, tavle, blaatall, under, kr, HAND } = BOKER["mathelse-7"].v;
// Butikkhylla, med laget foran
const butikk = () => fig(640, 300, flate(0, 0, 640, 300, ["#f3ecdd", "#e2d3b6"], 14) + R(20, 22, 600, 176, "#d8c3a0", 4) + [22, 82, 140].map(y => R(20, y + 50, 600, 9, "#a98055", 2, 1.8)).join("") + [["sammalt", "havregryn", "ris", "pasta", "linser", "sukker", "havregryn", "sammalt", "couscous"], ["juice", "sjokolade", "honning", "syltetoy", "kakao", "peanott", "sjokolade", "juice", "sjokolade"], ["linser", "bonner", "havregryn", "ris", "linser", "kikerter", "erter", "havregryn", "bonner"]].map((l, k) => l.map((m, i) => inn(F.mat(m, { b: 120, skygge: false }), 30 + i * 65, 24 + k * 59, 56, 48)).join("")).join("") + ["ylva", "emre", "kaia", "biret", "sander"].map((n, i) => byste(n, 76 + i * 122, 236, 1)).join("") , "Laget fra 7A står foran en butikkhylle med mange varer", 600);
// Penselstrøkene under tallerkenen, forstørret
const lupe = () => fig(560, 230, flate(0, 0, 560, 230, ["#e6edf6", "#cfdcec"], 14) + under(126, 114, 88) + strek("M188 170L236 206", "#5b6677", 10) + C(150, 124, 46, "none", 6, "#5b6677") + pil(214, 100, 268, 100, S, 3.4) + C(412, 114, 104, "#faf8f2", 7, "#5b6677") + klipp(`<circle cx="412" cy="114" r="100"/>`, P("M352 78C330 84 326 148 352 156C372 160 380 146 380 128L356 126L358 116L396 118C396 160 380 178 350 174C306 166 308 70 352 62C372 60 384 68 390 80L376 88C370 78 362 74 352 78Z", "#2b5597", 0) + P("M452 62C416 64 410 170 452 172C494 170 490 62 452 62ZM452 80C472 82 474 154 452 156C430 154 432 82 452 80Z", "#2b5597", 0) + strek("M336 84C326 100 324 130 334 150M330 92C324 110 324 124 330 142M432 78C422 100 422 134 432 156M472 80C482 104 482 130 472 154", "#7fa2d6", 3) + strek("M390 80L397 74M394 118L402 121M376 170L384 178", "#2b5597", 4)), "Merket under tallerkenen forstørret. Strekene er ujevne og viser spor etter pensel", 520);
const MUS = { navn: "Fjellgry müsli", slogan: "Knas til frokost", bilde: "havregryn", slag: "eske", farge: "#2f6aa8", vekt: "500 g", ingredienser: [["havregryn", 46], ["rosiner", 15], "sukker", "glukosesirup", ["solsikkefrø", 7], "rapsolje", "honning", "salt"], allergener: ["havre"], spor: ["mandler", "hasselnøtter"], naering: { energi: 1710, fett: 12, mettet: 1.4, karbo: 62, sukker: 24, fiber: 7.5, protein: 9, salt: .1 }, porsjon: 45, dato: ["Best før", "14. oktober"], opprinnelse: "Norge", produsent: "Tenkte varer AS" };
Object.assign(BOKER["mathelse-7"].v, { MUS });

BOKER["mathelse-7"].mer = [...(BOKER["mathelse-7"].mer || []), () => [
{ navn: "Les før du kjøper", f: butikk(),
  laer: ["finne det viktigste på en matpakning", "sammenligne varer med tall per 100 gram og pris per kilo", "bruke nettbutikker, tabeller og regneark uten å bli lurt", "gjenkjenne virkemidler i reklame, og si for og imot"],
  inn: [`Torsdag formiddag kjører Øyvind laget til butikken inne i fjorden. Det tar en halvtime. Veien er bar og tørr, og brøytekantene står som vegger på begge sider.

De har **3 600 kroner** igjen av budsjettet. For de pengene skal de kjøpe resten av det de trenger til torsdag og fredag. Emre har regnearket, Ylva har lista, og Kaia har tallerkenen med blå kant i en pappeske på fanget.

«Skal *den* på handletur?» spør Sander.

«GOŚĆ», sier Kaia. «Det må være et merke. Finner vi butikken som selger dem, finner vi kanskje den som eier den.»`,
    { tab: [["Budsjettet for uka", "Kroner"], ["40 personer · 5 dager · 75 kr", "15 000"], ["lageret: tørrvarer, melk, brød, grønnsaker", "−8 000"], ["torsk", "−1 300"], ["kyllinglår", "−700"], ["reinkjøtt til fredag", "−1 400"], ["**igjen torsdag morgen**", "**3 600**"]], t: "Tenkte tall." }],
  del: [
  { navn: "Snu pakken", ferd: ["mh7-merking"], km: "KM13629", antall: [1, 1, 1, 1, 1], inn: [
    `Kaia leser alltid baksiden først. «Forsiden er skrevet av dem som vil selge», sier hun. «Baksiden er skrevet av loven.»

Det er nesten helt sant. Forsiden *kan* si «Knas til frokost». Baksiden *må* fortelle hva varen inneholder, og reglene for det er strenge.`,
    { tab: [["Dette kan stå på forsiden", "Dette må stå på pakken"], ["«Knas til frokost»", "alle ingrediensene, etter vekt"], ["et bilde av bær, selv om det er lite av dem", "hvor mange prosent bær det er, når bildet lover bær"], ["«Bestemors oppskrift»", "hvem som har laget varen"], ["«Kilde til fiber» (bare hvis det er nok)", "næringsinnhold per 100 g"], ["en glad bjørn", "allergener, dato og nettovekt"]], t: "Venstre side skal friste. Høyre side skal opplyse." },
    `Legg merke til linje to. Er det bilde av jordbær foran, må det stå bak hvor mange prosent jordbær det er i. «Med smak av jordbær» er noe annet: Da kan det være uten et eneste bær.

Kaia har en fast vei gjennom pakningen. Først allergenene, så ingredienslista, så tabellen. Det tar henne elleve sekunder. Hun har gjort det siden hun var sju.`,
    { f: F.vare(MUS), t: "En tenkt müsli. Hva er det mest av? Hva er det nest mest av?" },
    `### Fem ting baksiden forteller

1. **Ingredienslista** går etter vekt. Det det er mest av, står først. Er sukker nummer tre, er det mye sukker. Sukker har dessuten mange navn: glukosesirup, honning, fruktose, druesukker.
2. **Allergenene** står med uthevet skrift i lista. Det er fjorten av dem, og alle må merkes. «Kan inneholde spor av» betyr at varen *kan* ha fått i seg litt ved et uhell. For den som er allergisk, er det like alvorlig.
3. **Næringsinnholdet** står alltid **per 100 gram** eller 100 milliliter. Det er det tallet du skal sammenligne, for hver produsent bestemmer selv hvor stor en porsjon er.
4. **Datoen.** «Siste forbruksdag» på fersk kylling og fisk er en grense. «Best før» er et løfte om kvalitet. Etterpå ser du, lukter og smaker.
5. **Opprinnelse og oppbevaring:** hvor varen kommer fra, og hvordan den skal lagres.`,
    { eks: "Hvor mye sukker er det i en porsjon Fjellgry på 45 gram?", los: ["Tabellen sier 24 g sukkerarter per 100 g.", "45 g er 0,45 av 100 g.", "0,45 · 24 = 10,8 g. En sukkerbit veier omtrent 2 g, så det er **litt over fem sukkerbiter**.", "Noe av det kommer fra rosinene, som har sukker fra før. Tabellen skiller ikke mellom det og tilsatt sukker, men ingredienslista gir deg et hint."], navn: "Eksempel: fra 100 gram til skåla" },
    `### Merker som hjelper

Et merke er en snarvei. Noen andre har allerede sjekket. Men et merke svarer bare på *ett* spørsmål.`,
    { rad: [{ f: F.merke("nokkelhull", { b: 90, alt: "Nøkkelhullet" }), t: "**Nøkkelhullet:** sunnere enn andre varer av *samme type*." }, { f: F.merke("grov3", { b: 90, alt: "Brødskalaen med tre av fire felt fylt" }), t: "**Brødskala'n:** hvor mye av melet som er sammalt." }, { f: F.merke("okologisk", { b: 90, alt: "Merke for økologisk mat" }), t: "**Økologisk:** *hvordan* maten er dyrket." }, { f: F.merke("matkontakt", { b: 90, alt: "Et glass og en gaffel" }), t: "**Glass og gaffel:** trygt å ha mat i." }] },
    { tab: [["Brødskala'n", "Sammalt mel og hele korn"], ["fint", "0–25 %"], ["halvgrovt", "26–50 %"], ["grovt", "51–75 %"], ["ekstra grovt", "76–100 %"]], t: "Andelen regnes av alt melet, ikke av hele brødet." },
    { eks: "Hvor grove er rundstykkene fra tirsdag? De har 420 g hvetemel, 275 g sammalt mel og 40 g havregryn.", los: ["Mel og gryn til sammen: 420 + 275 + 40 = 735 g.", "Sammalt mel og hele korn: 275 + 40 = 315 g.", "315 : 735 ≈ 0,43 = **43 %**. De er halvgrove.", "Bytter du 1 dl hvetemel (60 g) med sammalt, blir det 375 g av 735 g. Det er 51 %, og da er de grove."], navn: "Eksempel: lag ditt eget merke" },
    { feil: "Mange tror at mørkt brød er grovt brød.", rett: "Fargen kan komme fra malt eller sirup. Det er bare tallet på Brødskala'n som forteller hvor grovt det er." },
    `### Og tallerkenen?

Kaia snur den en gang til. Nye tallerkener har gjerne symbolet med glass og gaffel, eller navnet på fabrikken. Her er det ingen av delene. Bare fire bokstaver, to av dem med små streker over, og et tall.`
  ], oppg: [
    { grad: 1, sp: "Se på pakningen med Fjellgry.\na) Hva er det mest av?\nb) Hvilket allergen er merket?\nc) Hva kan den inneholde spor av?\nd) Hvor mye fiber er det per 100 g?", svar: "a) Havregryn  b) Havre  c) Mandler og hasselnøtter  d) 7,5 g" },
    { grad: 2, sp: "Finn tre navn på sukker i ingredienslista til Fjellgry. Hvorfor tror du ikke alt bare heter «sukker»?", svar: "Sukker, glukosesirup og honning. Rosinene har også sukker i seg. De er ulike ingredienser og må skrives hver for seg. Da havner de lenger ned i lista enn om de sto samlet." },
    { grad: 3, sp: "I skapet finner du to esker. A: yoghurt med «best før» i går, uåpnet. B: kyllingfilet med «siste forbruksdag» i går. Hva gjør du med hver av dem, og hvorfor?", svar: "Yoghurten: Åpne, se, lukt og smak. Er alt normalt, kan den spises, for datoen handler om kvalitet. Kyllingen: Kast den. «Siste forbruksdag» er en sikkerhetsgrense, og farlige bakterier kan ikke alltid ses eller luktes.", linjer: 3 },
    { grad: 4, sp: "Et brød er bakt av 300 g siktet hvetemel, 150 g sammalt rugmel og 150 g sammalt hvetemel.\na) Hvor mange prosent er sammalt?\nb) Hvilket felt på Brødskala'n?\nc) Hvor mye av det siktede melet må byttes for å nå 75 %?", svar: "a) 300 : 600 = 50 %  b) Halvgrovt  c) 75 % av 600 g er 450 g. Det er 150 g mer enn nå, så 150 g siktet må byttes med sammalt." },
    { grad: 5, sp: "Et merke på forsiden sier «Uten tilsatt sukker». På baksiden står det 26 g sukkerarter per 100 g. Kan begge deler være sant? Hva bør du sjekke?", svar: "Ja. Sukkeret kan komme fra tørket frukt eller juice som er brukt i varen. Kroppen merker ikke stor forskjell på det og vanlig sukker. Sjekk ingredienslista etter dadler, rosiner, fruktpuré og juice, og sammenlign sukkerartene per 100 g med andre varer av samme slag.", linjer: 4 }
  ] },
  { navn: "Regnearket går på butikken", ferd: ["mh7-produkt"], km: "KM13630", antall: [1, 1, 1, 1, 1], inn: [
    `Det finnes fire slags havregryn i hylla. Den ene har bilde av et fjell, en annen er på tilbud. Emre ser ikke på noen av delene. Han leser den lille skriften på hyllelappen.`,
    { rad: [{ f: F.prislapp({ navn: "Havregryn, liten", pris: 15.9, mengde: "500 g", enhetspris: "31,80 kr per kg" }), t: "Koster minst." }, { f: F.prislapp({ navn: "Havregryn, stor", pris: 23.9, mengde: "1,1 kg", enhetspris: "21,73 kr per kg" }), t: "Er billigst." }] },
    { regel: "Enhetspris = pris delt på mengde. 15,90 kr : 0,5 kg = 31,80 kr per kg. Husk å gjøre gram om til kilo først.", navn: "Hva koster en kilo?" },
    `**Enhetsprisen** gjør at pakker i ulik størrelse kan sammenlignes, akkurat som «per 100 gram» gjør det med næringen. Men den store pakken er bare billigst hvis du bruker den opp.

### Digitalt: raskere, men ikke nøytralt

På bussen har Emre allerede sett i en nettbutikk. Der kan han **filtrere** (vise bare varer med Nøkkelhullet) og **sortere** (lavest kilopris øverst). På ti sekunder er han nede i seks varer. Det hadde tatt en halvtime i butikken.

Men nettbutikken *vil selge*. Varene øverst kan være betalt plass. Derfor sjekker han tre ting: Hvem har laget siden? Hva vil de med den? Sier en annen kilde det samme? Tallene om næring kan han slå opp i **Matvaretabellen**, der ingen tjener penger på svaret.`,
    { tab: [["Müsli og gryn", "kr per kg", "sukker", "fiber", "salt"], ["Fjellgry müsli", "89,80", "24 g", "7,5 g", "0,1 g"], ["Morgenknas", "71,00", "31 g", "4 g", "0,8 g"], ["Havregryn, stor", "21,73", "1 g", "12 g", "0 g"], ["Lagets egen", "ca. 60", "10 g", "9 g", "0 g"]], t: "Per 100 g. Tenkte varer og priser, bortsett fra tallene for havregryn, som er fra Matvaretabellen." },
    { eks: "Hvilken frokostblanding skal laget velge til fredag? 40 personer spiser 50 g hver.", los: ["Mengde: 40 · 50 g = 2 000 g = 2 kg.", "Fjellgry: 2 · 89,80 = 179,60 kr. Morgenknas: 2 · 71,00 = 142,00 kr. Lagets egen: omtrent 2 · 60 = 120 kr.", "Morgenknas er billigst av de kjøpte, men har mest sukker og minst fiber.", "De velger å lage den selv. Grunnen er *ikke bare* prisen: De bestemmer sukkeret, og de vet at det ikke er nøtter i kjøkkenet."].map(x => x.replace(/\*/g, "")), navn: "Eksempel: å begrunne et valg" },
    `### Drøfte

Å **drøfte** er å legge fram det som taler *for*, og det som taler *mot*, før du bestemmer deg. Fjellgry er ferdig og holder lenge. Den hjemmelagde tar en halvtime, men gir mer fiber. Ingen av delene er «riktig». Det kommer an på hva du trenger. Det viktigste er at den som hører på, kan se hvordan du tenkte.`,
    { feil: "Mange tror at hjemmelaget alltid er sunnere.", rett: "Det kommer an på hva du har i. Laget hadde først dobbelt så mye honning og rosiner. Da ble det 17 g sukker per 100 g. De kuttet begge i to og kom ned i 10. Uten regnearket hadde de aldri merket det." },
    { f: F.regneark([["Vare", "Gram", "Sukker per 100 g", "Sukker"], ["havregryn", "200", "1", "2"], ["frø", "130", "2", "2,6"], ["rosiner", "60", "65", "39"], ["honning", "40", "80", "32"], ["olje", "22", "0", "0"], ["til sammen", "452", "", "75,6"]], { merk: ["D4"] }), t: "Emres første utgave. I D4 står det =B4*C4/100." },
    { eks: "Bruk regnearket. Hvor mye sukker er det per 100 g i den første utgaven? Hva skjer når rosiner og honning halveres?", los: ["Første utgave: 75,6 g sukker i 452 g müsli. 75,6 : 452 ≈ 0,167, altså **17 g per 100 g**.", "Halvert: Rosinene gir 19,5 g og honningen 16 g. Med gryn og frø blir det 2 + 2,6 + 19,5 + 16 = 40,1 g.", "Vekten blir 452 − 30 − 20 = 402 g.", "40,1 : 402 ≈ 0,10, altså **10 g per 100 g**. Emre endret bare to ruter, og resten regnet regnearket ut selv."], navn: "Eksempel: én rute, nytt svar" },
    { f: F.oppskrift({ tittel: "Ristet müsli", porsjoner: 8, tid: "10 min + 25 min i ovnen", ovn: "150 °C", voksen: "ved ovnen", bilde: F.mat("havregryn", { b: 150, alt: "En skål med gryn" }), ting: [[5, "dl", "havregryn (200 g)"], [1, "dl", "solsikkefrø (65 g)"], [1, "dl", "gresskarkjerner (65 g)"], [2, "ss", "rapsolje"], [1, "ss", "honning"], [0.5, "ts", "kanel"], [0.5, "dl", "rosiner (30 g)"]], utstyr: ["stekebrett", "bakepapir", "bolle"], steg: ["Sett ovnen på 150 grader. Bland alt unntatt rosinene godt i en bolle.", "Bre blandingen tynt ut på brettet.", "Rist i 25 minutter. Rør om hvert åttende minutt, for kantene blir brune først.", "Ta ut brettet, og bland inn rosinene. Avkjøl helt.", "Hell i et tett glass, og skriv dato på det."], tips: "Holder seg sprø i en måned. Bruk glutenfrie gryn hvis noen har cøliaki." }) },
    "**Slik vet du at den er ferdig:** Den dufter av nøtt og er lys gyllen. Den blir ikke sprø før den er kald.\n\n**Dette lærer müslien deg:** Du er produsent nå. Skriv din egen ingrediensliste etter vekt. Rosinene skal i til slutt. I ovnen ville de blitt harde som småstein."
  ], oppg: [
    { grad: 1, sp: "Regn ut kiloprisen.\na) 400 g linser til 20 kr\nb) 2 kg poteter til 32 kr\nc) 250 g ost til 40 kr", svar: "a) 20 : 0,4 = 50 kr per kg  b) 16 kr per kg  c) 40 : 0,25 = 160 kr per kg" },
    { grad: 2, sp: "Hva er forskjellen på å filtrere og å sortere i en nettbutikk? Gi ett eksempel på hver når du leter etter brød.", svar: "Å filtrere tar bort varer som ikke passer, for eksempel alle brød uten Nøkkelhullet. Å sortere bestemmer rekkefølgen, for eksempel lavest kilopris øverst." },
    { grad: 3, sp: "Tilbudet er «3 for 2» på yoghurt à 24 kr. Dere trenger én.\na) Hva koster tre med tilbudet?\nb) Hva blir prisen per beger?\nc) Når lønner det seg?", svar: "a) 48 kr  b) 16 kr  c) Bare hvis alle tre blir spist. Blir to kastet, har dere betalt 48 kr for ett beger." },
    { grad: 4, sp: "Lag en tabell over tre varer av samme slag, for eksempel tre slags knekkebrød eller yoghurt. Bruk en nettbutikk, Matvaretabellen eller pakkene i skapet. Ta med pris per kilo, sukker, fiber eller salt, og skriv kilden for hvert tall.", svar: "Tabellen bør ha samme enhet hele veien (per 100 g og per kg), minst tre varer og kilde. Avslutt med én setning om hvilken du ville valgt, og hvorfor.", linjer: 7, bred: true },
    { grad: 5, sp: "Drøft: «Skolen bør bare kjøpe den billigste maten.» Skriv to grunner for og to grunner mot, og hva du selv mener.", svar: "For: Pengene rekker til flere, og billig mat som havregryn, linser og poteter kan være svært god. Mot: Det billigste kan ha mer salt eller sukker og mindre fiber, noen tåler ikke det billigste alternativet, og prisen sier ingenting om dyr, miljø eller lønna til dem som dyrket det. Din egen mening er god når den bygger på grunnene.", linjer: 6, bred: true }
  ] },
  { navn: "Noen vil ha pengene dine", ferd: ["mh7-reklame"], km: "KM13630", antall: [1, 1, 1, 1, 1], inn: [
    `Sander har stått stille foran en plakat i to minutter.

«Agurkbrus», sier han. «Det finnes *agurkbrus*.»

Han har aldri tenkt at han trenger agurkbrus. For tre minutter siden visste han ikke at det var mulig. Nå er det nesten vondt å gå videre. Det er akkurat det plakaten er laget for.`,
    { f: F.reklame({ slagord: "Bare i dag: Knall agurk!", vare: "brus", merke: "Knall", pris: "2 for 40", farge: "grønn", slag: "plakat", triks: ["hast", "kjent", "sunn", "skjult"], vis: true, liten: "Gjelder ved kjøp av fire flasker" }), t: "Fire virkemidler på én plakat." },
    `Et **virkemiddel** er noe reklamen bruker for å få deg til å føle eller gjøre noe. **Målgruppen** er de den er laget for. Her er noen av de vanligste:`,
    { tab: [["Virkemiddel", "Slik høres det ut", "Tanken bak"], ["hast", "«Bare i dag!»", "Du skal ikke rekke å tenke."], ["kjent person", "«Jeg drikker den hver dag.»", "Du skal ville være som dem."], ["sunne ord", "«Naturlig smak av agurk»", "Det høres sunt ut, men betyr lite."], ["alle andre", "«Alle snakker om den!»", "Du skal ikke ville stå utenfor."], ["figur og spill", "en morsom frosk på pakken", "Barn skal kjenne den igjen og mase."], ["liten skrift", "«Gjelder ved kjøp av fire»", "Du skal oppdage det for sent."]], t: "Navngi trikset, så mister det mye av kraften." },
    `### Butikken selger også

Hylla er ikke tilfeldig ordnet. Varer butikken gjerne vil selge, står i **øyehøyde**. De billigste ligger ofte helt nede. Melken er gjerne innerst, så du må forbi alt det andre. Og ved kassa, der du venter og er litt lei, ligger det små ting som er lette å ta med. Noe du kjøper uten å ha tenkt på det før, kalles et **impulskjøp**.`,
    { f: F.bilde("butikken"), t: "Følg veien fra døra til kassa." },
    `### Reklame som ikke ser ut som reklame

I sosiale medier er det vanskeligere. En person du liker, viser fram en matpakke, og det ser ut som et råd fra en venn. Har hen fått penger *eller varer gratis*, er det reklame. Da skal det stå «reklame» eller «annonse» så tydelig at du ser det med en gang. Skjult reklame er forbudt.

Siden oktober 2025 er det også forbudt i Norge å rette reklame for den mest usunne maten, som godteri, snacks og brus, mot folk under 18 år. Det gjelder i sosiale medier og i spill også.`,
    { tab: [["Hvor?", "Sterke sider for den som selger", "Se etter"], ["plakat og butikk", "Du er der, med penger i lomma.", "liten skrift, plasseringen"], ["sosiale medier", "Den vet hva du liker.", "ordet «annonse» eller «reklame»"], ["dataspill", "Du får belønning for å se på.", "merker inne i spillet"], ["idrett og konserter", "Du er glad og husker merket.", "logoer på drakter og flasker"], ["selve pakken", "Den står på bordet hver morgen.", "figurer, sunne ord"]], t: "Samme vare, ulike medier." },
    { eks: "Knall koster 2 for 40, men bare hvis du kjøper fire. Normalprisen er 22 kr. Hvor mye sparer du, og hvor mye bruker du?", los: ["Fire flasker på tilbud: 2 · 40 = 80 kr. Til vanlig: 4 · 22 = 88 kr.", "Du sparer 8 kroner.", "Men Sander hadde bare lyst til å smake én. Da hadde han brukt 22 kr. Nå bruker han 80.", "Tilbudet får ham altså til å bruke **58 kroner mer**."], navn: "Eksempel: spart eller brukt?" },
    { regel: "Får du veldig lyst på noe du nettopp har sett reklame for, så vent i 24 timer. Vil du fortsatt ha det i morgen, er det *du* som vil.", navn: "Døgnregelen" },
    `Er all reklame dum? Nei. Den kan fortelle at noe finnes, hva det koster, og når butikken er åpen. Mange små produsenter hadde aldri fått solgt noe uten. Forskjellen ligger mellom **opplysning**, som du kan kontrollere, og **lokking**, som bare skal vekke en følelse.`,
    { gjor: "**Lag to plakater for samme mat.** Velg noe enkelt, for eksempel et eple eller havregrøt. Den første skal bare ha opplysninger som kan kontrolleres. Den andre skal bruke tre virkemidler fra tabellen. Heng dem opp ved siden av hverandre, og spør fem personer hvilken de får mest lyst på maten av, og hvilken de stoler mest på.", navn: "Prøv selv" },
    `### Penselstrøkene

I kassa legger Kaia tallerkenen på båndet. Dama som ekspederer, løfter den opp i lyset.

«Den der har vi aldri solgt», sier hun. «Det er ikke noe merke heller. Se på bokstavene. De er malt med pensel, og så er den brent en gang til. Noen har gjort dette selv.» Hun snur den en siste gang. «94 er vel året.»`,
    { f: lupe(), t: "Et trykt merke er likt hver gang. Dette er det ikke." }
  ], oppg: [
    { grad: 1, sp: "Hvilket virkemiddel er det?\na) «Tilbudet er over om 10 minutter!»\nb) En fotballspiller holder en yoghurt.\nc) En tegnet bjørn på frokostblandingen.\nd) «Alle elsker den!»", svar: "a) hast  b) kjent person  c) figur  d) alle andre" },
    { grad: 2, sp: "Er det opplysning eller lokking?\na) «Inneholder 60 % frukt.»\nb) «Sommerens beste øyeblikk.»\nc) «29,90 kr for 500 g.»\nd) «Fordi du fortjener det.»", svar: "Opplysning: a og c. Lokking: b og d." },
    { grad: 3, sp: "En influenser skriver: «Fikk tilsendt disse, og de er SÅ gode!» Under står ingenting mer. Er det lov? Hva skulle det stått?", svar: "Nei, hvis varene ble sendt for at de skulle vises fram. Gratis varer er også betaling, og da er innlegget reklame. Det skulle stått «Reklame» eller «Annonse» tydelig med en gang.", linjer: 3 },
    { grad: 4, sp: "Gå gjennom en butikk eller se på en kundeavis i ti minutter. Finn ett eksempel på hver: hast, sunne ord, noe i øyehøyde og noe ved kassa. Hvem tror du er målgruppen for hvert av dem?", svar: "Skriv ned nøyaktig hva som sto, og hvor. Målgruppen kan du gjette ut fra farger, figurer, ord og hvor høyt varen står. Varer for små barn står ofte lavere enn varer for voksne.", linjer: 5 },
    { grad: 5, sp: "Bør det være forbudt å ha godteri ved kassa? Drøft med ett argument for butikken, ett for foreldre og ett for deg selv. Hva lander du på?", svar: "Butikken: De tjener på det, og folk bestemmer selv. Foreldre: Det blir mas når alle er trøtte, og det er vanskelig å si nei hver gang. Du selv: Du kan ha lyst på det, men også synes det er greit å slippe å bli fristet. En god konklusjon viser til minst to av argumentene.", linjer: 5 }
  ] }
  ],
  sam: ["Ingredienslista går etter vekt. Sammenlign alltid per 100 gram.", "«Best før» handler om kvalitet, «siste forbruksdag» om trygghet.", "Enhetspris = pris delt på kilo.", "En digital kilde kan også ville selge noe. Sjekk hvem som står bak.", "Reklame har en målgruppe og bruker virkemidler. Skjult reklame er forbudt."],
  samf: tavle(4)
}
]];
}
