/* Mat og helse 8, kapittel 4: mat og helse (uke 2, dag 16–20) og kapittel 5: fra hav og jord (uke 3, dag 21–25).
   Kjøleskapet: 9 grader tirsdag 12. januar. Kastet mat 1380 kr + reparasjon 1900 kr = 3280 kr. Bunnpunktet, −5685 kr, etter dag 20, halvveis.
   FokusBar (oppdiktet) fra Klarhode AS: per 100 g fett 18 · karbohydrat 58 · protein 9 · fiber 4 = 666 + 986 + 153 + 32 = 1837 kJ. Sukkerarter 41 g, så 16,4 g i en bar på 40 g (8 sukkerbiter à 2 g). «9 av 10» = 18 av 20.
   Granola i panne: 120 + 60 + 28 + 21 + 60 = 289 g. Kroner: 2,40 + 4,80 + 1,00 + 2,50 + 4,20 + 0,50 = 15,40, altså 53 kr per kg og 2,13 kr for 40 g. Sukkerarter: 39 (rosiner) + 17 (honning) = 56 g, 19 per 100 g.
   Uke 3: solgt 50, 68, 61, 68, 68 = 315 av 68 laget hver dag. Tomt tirsdag, torsdag og fredag. */
{
const { S, ROD, GRONN, GUL, BLA, GRA, LYS, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kassa, kurve, plan, liggende, flytkort, sjekk, kort, lapper } = BOKER["mathelse-8"].v;
const FOKUS = { navn: "FokusBar", slogan: "Tenk klarere!", bilde: "sjokolade", slag: "eske", farge: "#3a5fa8", vekt: "40 g", ingredienser: [["melkesjokolade", 28], "glukosesirup", "havregryn", "sukker", "peanøtter", ["grønn te-ekstrakt", 0.1], "vitamin B6"], allergener: ["havre", "peanøtter", "melk"], spor: ["nøtter"], naering: { energi: 1840, fett: 18, mettet: 9, karbo: 58, sukker: 41, fiber: 4, protein: 9, salt: 0.4 }, per: 100, porsjon: 40, dato: ["Best før", "30.09.2027"], produsent: "Klarhode AS" };

/* Kjøleskapet med temperaturer */
const skapet = () => fig(620, 300, R(20, 6, 210, 286, "#e6eaee", 12, 3) + R(36, 22, 178, 254, "#f7fafc", 6, 1.8) + [92, 160, 226].map(y => strek(`M36 ${y}H214`, "#8fa3b3", 4)).join("") + mat("yoghurtnaturell", 46, 46, 56) + mat("hvitost", 110, 52, 54) + mat("egg", 162, 56, 46) + mat("kyllingfilet", 46, 112, 62) + mat("laks", 124, 112, 66) + mat("melk", 48, 172, 58) + mat("smor", 120, 182, 54) + mat("salat", 60, 234, 50) + mat("gulrot", 130, 238, 54) + R(262, 30, 344, 74, "#fbe3d6", 8, 2.4, ROD) + TX(434, 62, "tirsdag 07.50: 9 grader", { s: 22, v: 800, f: ROD }) + TX(434, 90, "mandag 14.30: 4 grader", { s: 19, v: 500 }) + TX(270, 146, "Hvor lenge har den stått slik?", { s: 19, a: "start" }) + TX(270, 172, "Kanskje to timer. Kanskje sytten.", { s: 19, a: "start", v: 500 }) + TX(270, 214, "Kylling, laks, melk, ferdig saus:", { s: 19, a: "start" }) + TX(270, 240, "kastes, for ingen kan vite.", { s: 19, a: "start", v: 500 }) + TX(270, 272, "Gulrøtter og syltetøy er i orden.", { s: 19, a: "start", v: 500 }), "Et kjøleskap med mat. Mandag klokka 14.30 viste det 4 grader, tirsdag 07.50 viste det 9. Ingen vet hvor lenge det har vært varmt. Kylling, laks, melk og ferdig saus kastes.", 620);

BOKER["mathelse-8"].mer.push(() => [
{ navn: "Mat og helse", laer: ["hva karbohydrat, fett og protein gjør i kroppen, og hvor du finner dem", "å lese en næringsdeklarasjon og sammenligne to varer", "de sju kostrådene, og hvordan de er blitt til", "å avgjøre om du kan stole på noen som sier noe om mat"],
  inn: [
    `Tirsdag 12. januar klokka 07.50 åpner Linh kjøleskapet, og det lyser ikke. Termometeret på midterste hylle viser 9 grader.

    Dagen før, klokka 14.30, sto det 4 i loggen. Et sted mellom de to tallene har motoren gitt opp. Ingen vet når.`,
    { f: skapet(), t: "Sytten timer og tjue minutter uten en eneste måling", stor: true },
    `«Kyllingen er jo kald», sier Hedda. «Kjenn på den.»

    «Ni grader er inne i faresonen», sier Linh.

    «Så vidt.»

    «I kanskje sytten timer.»

    Hedda ser på kyllingen, og så på kassaboka, og så på Rigmor. Rigmor rører seg ikke. Det er elevenes kantine nå.

    De kaster den. Kyllingen, laksen, melka, den ferdige sausen: mat for 1 380 kroner. Reparatøren tar 1 900. Da dagen er over, er alt de har tjent siden desember borte, og mye mer til.

    Det er en vanskelig ting å gjøre riktig, for ingen kommer noen gang til å takke dem for det. Når trygg mat virker, skjer det ingenting.`,
    { tenk: "Gulrøtter, egg, smør og syltetøy fikk stå. Hvorfor er de tryggere enn kylling og melk ved 9 grader? Bruk det du lærte om hva bakterier trenger.", svar: "Hele, rå gulrøtter har skall og lite næring tilgjengelig for farlige bakterier. Smør har lite vann, og syltetøy har mye sukker som binder vannet. Egg har skall og tåler romtemperatur en stund. Kylling, laks, melk og saus har mye vann og næring." }
  ],
  del: [
    { navn: "Karbohydrat, fett og protein", ferd: ["mh8-energigivende"], km: "KM13637", antall: 3, inn: [
      `Klokka 10.40, tre timer etter frokost, blir det stille i 8A på en litt trist måte. Noen legger hodet på pulten. Det handler ikke om viljestyrke. Hjernen bruker energi hele tiden, også når du bare hører på, og den kommer fra maten.

      Tre næringsstoffer gir kroppen energi: **karbohydrat, fett og protein**. De er samtidig byggemateriale. Cellene dine bygges om hele livet, og akkurat nå, når du vokser, er det mye byggevirksomhet på en gang.`,
      { f: F.bilde("kroppogmat", { navn: true }), t: "Maten er både drivstoff og byggemateriale", stor: true },
      `### Hvor mye energi?
      Energi måles i **kilojoule (kJ)**. På noen pakker står det også kalorier (kcal), som er en eldre enhet.`,
      { tab: [["Stoff", "kJ per gram"], ["Fett", "37"], ["Karbohydrat", "17"], ["Protein", "17"], ["Fiber", "8"]], t: "Fett gir mest energi per gram. Derfor er en neve nøtter god turmat." },
      `Tallene er nyttige når du skal sammenligne to varer eller pakke sekken til fjellet. De er *ikke* en karakter på maten. Du trenger ikke telle hva du spiser. Kroppen har et eget system for det, med sult og metthet, og det virker best når det får arbeide i fred.`,
      `### Karbohydrat
      Sukker, **stivelse** og **fiber** er alle karbohydrater. Sukker er korte molekyler som tas raskt opp. Stivelse er lange kjeder av sukker, som kroppen må klippe opp først. Derfor varer brød lenger enn brus.

      Hvor fort sukkeret kommer ut i blodet, avhenger av mer enn sukkeret selv. Fiber, fett og protein i det samme måltidet gjør at det går saktere.`,
      { sim: "blodsukkermat", o: { mat: "fint", fiber: 0 }, tid: 1, t: "En skisse av blodsukkeret etter fint brød alene. Med grovt brød og egg blir toppen lavere og varer lenger." },
      `**Fiber** er karbohydrat som kroppen ikke klarer å bryte ned selv. Det høres ut som en dårlig ting å spise, men bakteriene i tykktarmen lever av den, og magen virker bedre. Fiber finnes bare i mat fra planter.`,
      { f: F.soyler([["Røde\nlinser", 19], ["Havre-\ngryn", 12], ["Mandler", 11], ["Ekstra\ngrovt brød", 8], ["Halvgrovt\nbrød", 4]], { over: true }), t: "Gram fiber i 100 gram av varen, slik den er i pakka" },
      `### Fett
      Fett bygger hinnen rundt hver eneste celle, hjelper deg å ta opp vitamin A, D, E og K, og er kroppens energilager. **Umettet fett** er ofte flytende i romtemperatur: rapsolje, olivenolje, fettet i fisk og nøtter. **Mettet fett** er ofte fast: smør, fløte, ost, kokosfett. De fleste får nok av det mettede. Rådet er derfor ikke å kutte fett, men å *bytte* noe av det ene mot det andre. Bruk rapsolje i panna, og ha makrell i tomat på skiva i ny og ne.`,
      { f: F.bilde("fettsyrer", { navn: true }), t: "Mettet og umettet. De fleste matvarer har litt av begge.", stor: true },
      `### Protein
      Protein er bygd av **aminosyrer**, omtrent som ord er bygd av bokstaver. Kroppen plukker dem fra hverandre og setter dem sammen til muskler, hud, blod og enzymer. Noen av aminosyrene kan den ikke lage selv, så de må komme med maten.

      Fisk, egg, melk og kjøtt har alle sammen. Spiser du mest planter, holder det å variere, for bønner og korn utfyller hverandre. Linser med ris, hummus med brød og bønner i tortilla er tre retter fra tre verdensdeler som har løst det samme problemet.`,
      { rad: [{ f: F.rett("dal", { b: 160 }), t: "linser og ris" }, { f: F.rett("hummus", { b: 160 }), t: "kikerter og brød" }, { f: F.rett("taco", { b: 160 }), t: "bønner og mais" }] },
      `### Baksiden av pakka
      **Næringsdeklarasjonen** viser hvor mye det er av hvert stoff i 100 gram. Derfor kan du sammenligne to varer selv om pakkene er ulike. «Hvorav sukkerarter» er en *del* av karbohydratene, ikke noe i tillegg. Og ingredienslista går fra mest til minst: Det som står først, er det mest av.`,
      { f: F.vare({ navn: "Fjellgryn", slogan: "Müsli med frø", bilde: "havregryn", slag: "pose", farge: "#8a6a3a", vekt: "750 g", ingredienser: [["havregryn", 62], "rugflak", "solsikkefrø", "linfrø"], allergener: ["havre", "rug"], naering: { energi: 1670, fett: 12, mettet: 1.6, karbo: 52, sukker: 1.2, fiber: 11, protein: 13, salt: 0.02 }, per: 100, porsjon: 45, side: "bak" }), t: "Oppdiktet vare. Les kolonnen for 100 gram når du sammenligner." },
      { eks: "Stemmer energien på pakka? Regn ut kilojoule i 100 g Fjellgryn.", los: ["Fett: 12 g · 37 = 444 kJ.", "Karbohydrat: 52 g · 17 = 884 kJ.", "Protein: 13 g · 17 = 221 kJ.", "Fiber: 11 g · 8 = 88 kJ.", "I alt 444 + 884 + 221 + 88 = 1 637 kJ. På pakka står det 1 670. Forskjellen er liten og kommer av at tallene er rundet av."] },
      `Her er en frokost som har alle tre stoffene, og som lages på fem minutter kvelden før. Den virker også klokka 10.40.`,
      kort({ tittel: "Nattgrøt med bær", porsjoner: 2, tid: "5 min + natten over", bilde: F.rett("havregrot"), ting: [[2, "dl", "havregryn"], [3, "dl", "melk eller havredrikk"], [1, "dl", "yoghurt naturell"], [1, "ss", "linfrø"], [2, "dl", "norske bær, friske eller frosne"], [2, "ss", "hakkede nøtter"]], utstyr: ["to glass med lokk"], steg: ["Rør sammen havregryn, melk, yoghurt og linfrø.", "Fordel i to glass, sett på lokk og la dem stå i kjøleskapet over natten. Grynene suger opp væsken og blir myke.", "Topp med bær og nøtter om morgenen."], tips: "Bytt nøttene med solsikkefrø hvis noen har nøtteallergi. Importerte frosne bær må koke i ett minutt først." }),
      sjekk("Nattgrøt", "grynene er myke, og et spor av skja blir stående i grøten.", "Revet eple og kanel, eller banan og kakao. Uten melk: havredrikk, og litt mer gryn i stedet for yoghurt.", "Er den for tykk, rører du inn en skvett melk. Er den for tynn, trenger den en time til, eller en spiseskje linfrø."),
      { gjor: `Finn to pakker av samme slag, for eksempel to brød eller to typer müsli. Sammenlign fiber, sukkerarter og protein per 100 gram.

      Hva er den *største* forskjellen? Se så i ingredienslista, og finn grunnen. Ofte står den på linje én eller to.`, navn: "To pakker, én forskjell" }
    ], oppg: [
      { grad: 4, sp: "Regn ut energien fra fett i 100 g FokusBar, som har 18 g fett. Hvor mange prosent er det av de 1 840 kJ?", svar: "18 · 37 = 666 kJ. 666 : 1 840 = 0,36, altså omtrent 36 %." },
      { grad: 5, sp: "En klassekamerat sier: «Karbohydrater er usunt, så jeg har sluttet med dem.» Skriv et svar på fire–fem setninger som tar kameraten på alvor, retter opp feilen og ikke handler om kropp eller vekt.", svar: "Et godt svar skiller mellom ulike karbohydrater: Grovt brød, havregryn, bønner, frukt og poteter er karbohydratmat med fiber, vitaminer og energi som varer. Hjernen bruker mye av energien derfra. Det er godteri og brus rådene sier vi kan ha mindre av. Det er lov å spørre hvor kameraten har hørt det, og å foreslå Helsenorge som kilde. Blir noen bekymret for det de spiser, kan de snakke med helsesykepleieren." }
    ] },

    { navn: "Sju råd og et helt land", ferd: ["mh8-raad"], km: "KM13637", antall: 3, inn: [
      `«Spis mer fett!» «Spis mindre fett!» «Egg er farlig!» «Egg er supermat!» Overskriftene om mat peker i alle retninger, og ofte i samme uke. Hvordan kan noen da gi råd til et helt land?

      Svaret er at **kostrådene** ikke bygger på én studie, men på alt vi vet til sammen.`,
      { tab: [["", "Helsedirektoratets sju kostråd, kort sagt"], ["1", "Variert, mest fra planteriket, og spis med glede"], ["2", "Frukt, bær eller grønnsaker til alle måltider"], ["3", "Grovt brød eller annet fullkorn flere ganger om dagen"], ["4", "Oftere fisk, bønner og linser enn rødt kjøtt, og minst mulig bearbeidet kjøtt"], ["5", "Melk og meieriprodukter hver dag, helst med mindre fett"], ["6", "Begrens godteri, snacks og søte bakevarer"], ["7", "Drikk vann"]], t: "Rådene kom i august 2024 og gjelder fra du er to år" },
      `Merk deg slutten på det første rådet. *Spis med glede* står i den offisielle teksten, foran alt om grovt brød. Mat er også fellesskap, kultur og fredag kveld.`,
      `### Hvordan blir et råd til?
      Flere hundre fagfolk i Norden gikk gjennom forskningen og skrev de nordiske anbefalingene, som kom i 2023. Norge laget sine kostråd ut fra dem. Før de ble ferdige, var de på **høring**: Alle kunne si sin mening, og det kom inn 235 innspill. Rådene er begrunnet i helse, ikke i klima eller økonomi.`,
      { f: flytkort([["Mange\nstudier", "#dbe9f2"], ["Fagfolk\nser dem\nsamlet", "#fdf1c9"], ["Utkast på\nhøring", "#fbe3d6"], ["Kostråd", "#dff0e4"]], { h: 100, s: 19 }), t: "Det tar år. Det er en av grunnene til at de sjelden snur på en tirsdag.", stor: true },
      `### Mønsteret teller
      Rådene handler om hva du spiser *over tid*, ikke om hvert måltid. En kake i en bursdag ødelegger ingenting, og en gulrot redder ingenting. Tenk på uka, og på hva du kan ha **mer** av. Det er enklere enn å telle det du skal ha mindre av, og det smaker bedre. Folk med sykdom eller allergi kan trenge andre råd, og får dem av helsepersonell.`,
      `### Tallerkenen
      **Tallerkenmodellen** er rådene i praksis. Halvparten av tallerkenen er grønnsaker, frukt og bær, en firedel er korn, pasta eller potet, og en firedel er mat med mye protein: fisk, bønner, egg, kylling, kjøtt eller ost. Modellen er ikke norsk mat. Den er en måte å telle på.`,
      { f: F.bilde("tallerkener", { navn: true }), t: "Samme modell, tre kjøkken", stor: true },
      { eks: "Dagens lunsj er linsesuppe med gulrot og tomat, et grovt rundstykke og en halv appelsin. Hvordan passer den med rådene?", los: ["Grønt og frukt: gulrot, tomat, løk og appelsin. Det dekker råd 2.", "Fullkorn: rundstykket er grovt, 57 prosent sammalt. Råd 3.", "Protein: linsene. Råd 4.", "Det som mangler, er melk eller yoghurt. En skje yoghurt i suppa og vann i glasset, så er resten på plass."] },
      `### I glasset
      **Vann** er den beste tørstedrikken, og den eneste som er gratis i kantina. Sukkeret i brus er **tilsatt sukker**. Sukkeret i juice kommer fra frukten, men er løst i væske og virker på tennene omtrent som annet sukker. I melk er det melkesukker, og det er ikke tilsatt.`,
      { sim: "sukkerbiter", o: { drikke: "brus", ml: 500 }, t: "En halv liter brus. Merkene varierer, så les på flaska." },
      `**Energidrikk** har mye **koffein**: omtrent 32 milligram i en desiliter, mot omtrent 10 i cola. Koffein kan gi hjertebank, uro og dårligere søvn, og barn og unge tåler mindre enn voksne. Helsedirektoratet sier at barn og unge ikke bør drikke det. Siden 1. januar 2026 har det vært forbudt å selge energidrikk til noen under 16 år.`,
      { visste: "Skolene har egne retningslinjer fra Helsedirektoratet. Elevene bør ha minst 20 minutter å spise på, og køen og håndvasken skal komme i tillegg. Hedda har skrevet av den setningen og hengt den ved siden av lappen med «14 minutter i kø. 6 minutter å spise på.»" },
      { gjor: `Gå til **matvaretabellen.no**. Der har Mattilsynet samlet hva som er i det meste vi spiser i Norge. Søk opp tre ting du spiser ofte, for eksempel et brød, en frokostblanding og et pålegg, og finn hvor mye **fiber** det er i 100 gram av hver.

      Søk så etter en vare av samme slag med mer fiber. Hvor stor er forskjellen? Ville du merket den på smaken? Bruk tabellen til å sammenligne *matvarer*. Den er ikke laget for å gi karakter til den som spiser dem.`, navn: "Slå det opp" },
      `### Rådene på en fredag
      Fredag 15. januar serverer kantina taco. Tortillaen er korn, bønnene er protein, og resten er grønt. Ingen i køen sier ordet «kostråd».`,
      kort({ tittel: "Bønnetaco med maissalsa", porsjoner: 4, tid: "30 min", bilde: F.rett("taco"), ting: ["Bønner", [2, "bokser", "svarte bønner eller kidneybønner (400 g)"], [1, "", "løk"], [1, "ss", "rapsolje"], [2, "ts", "malt spisskummen"], [1, "ts", "paprikapulver"], [0.5, "ts", "salt"], "Salsa og tilbehør", [1, "boks", "mais (ca. 300 g)"], [3, "", "tomater"], [1, "", "lime"], [1, "", "lite salathode"], [2, "dl", "yoghurt naturell"], [8, "", "grove tortillaer"]], utstyr: ["stekepanne", "bolle", "dørslag"], steg: ["Skyll bønnene i dørslag, og la dem renne av. Finhakk løken.", "Fres løken blank i oljen. Ha i krydderet, og la det frese i et halvt minutt, så det slipper aromaen.", "Ha i bønnene, saltet og 1 dl vann. Småkok i 10 minutter, og mos noen av bønnene med en gaffel, så blir det kremet.", "Skjær tomatene i terninger. Bland med mais og saften av halve limen.", "Varm tortillaene i tørr panne. Fyll med salat, bønner, salsa og yoghurt, og skvis over resten av limen."], tips: "Bruk maistortilla hvis noen har cøliaki. Sett chilisaus ved siden av, så velger alle styrken selv." }),
      sjekk("Bønnetaco", "bønnene er tykke nok til å bli liggende på en gaffel, og salsaen smaker friskt.", "Bland halvt om halvt med kjøttdeig eller kylling. Bruk rester av bakt søtpotet. Uten melk: mos en avokado.", "Er fyllet vått og tortillaen ryker, har bønnene kokt for kort. Smaker det lite, ble krydderet hatt i vannet i stedet for i oljen."),
      { gjor: `Ta en middag du liker. Finn **én** ting som gjør at den passer enda bedre med rådene, uten at den mister det du liker ved den.

      Pizza med halvparten sammalt mel i bunnen og råkost ved siden av er fortsatt pizza. Lag den, og spør dem som spiser, om de merket det.`, navn: "Én endring" }
    ], oppg: [
      { grad: 4, sp: "Lag en lunsjmeny for fem dager i kantina: minst én fiskerett, minst to retter uten kjøtt og fisk, og noe grønt og noe grovt hver dag. Forklar hvordan to av valgene dine passer med rådene.", svar: "For eksempel: mandag linsesuppe, tirsdag fiskesuppe, onsdag byggsalat med ost, torsdag kylling med rotgrønnsaker, fredag bønnetaco, med grovt rundstykke og frukt til. Begrunnelsen kan være at fisk og bønner går igjen oftere enn rødt kjøtt (råd 4), og at det er grønt til alle måltider (råd 2)." },
      { grad: 5, sp: "Noen mener at staten ikke skal blande seg inn i hva folk spiser. Andre mener at staten bør gjøre mer enn å gi råd, for eksempel legge avgift på brus. Skriv ett sterkt argument for hver side, og forklar forskjellen på et råd, et forbud og en avgift.", svar: "Mot innblanding: Folk er i stand til å velge selv, og mat er kultur og frihet. For: Reklame og pris påvirker oss likevel, og sykdom koster samfunnet mye. Et råd kan du la være å følge. Et forbud gjør noe ulovlig, som salg av energidrikk til barn under 16. En avgift gjør noe dyrere, men det er fortsatt lov. Et godt svar gir begge sider et argument de selv ville kjent igjen." }
    ] },

    { navn: "Hvem sier det?", ferd: ["mh8-kilder"], km: "KM13638", antall: 3, inn: [
      `Onsdag, dagen etter kjøleskapet, kommer det en e-post til kantina. Hedda leser den høyt.`,
      { les: "Samarbeid?", av: "Oppdiktet e-post fra det oppdiktede firmaet Klarhode AS", tekst: `Hei, flotte kantineungdommer!

      Vi har hørt om prosjektet deres og er *dypt imponert*. Klarhode AS ønsker å støtte dere med **3 000 kroner** med en gang.

      Det eneste vi trenger: FokusBar på disken i åtte uker, to plakater ved køen og tre innlegg på skolens profil. FokusBar er utviklet av en kostholdsekspert og gir elevene konsentrasjonen de trenger. 9 av 10 merket forskjell!¹

      Svar innen fredag, da er tilbudet dessverre over.

      *Hilsen Kim i Klarhode*

      ¹ Basert på tilbakemelding fra 20 elever som fikk FokusBar gratis i to uker.` },
      `Tre tusen kroner. Kjøleskapet kostet 3 280. Det er nesten så man skulle tro at noen hadde fulgt med.

      «Vi sier ja», sier Yusuf.

      «Vi *leser* den først», sier Linh, som leser alt.`,
      { f: F.reklame({ slagord: "Tenk klarere!", vare: "sjokolade", slag: "plakat", merke: "FokusBar", pris: 22, farge: "blå", triks: ["hast", "sunn", "skjult"] }), t: "Plakaten som fulgte med e-posten. Oppdiktet vare.", stor: true },
      `### Tre spørsmål
      Alt noen sier om mat, tåler tre spørsmål. Tåler det ikke spørsmålene, er det også et svar.

      1. **Hvem sier det?** Finn **avsenderen**. Alle kan kalle seg «kostholdsekspert» eller «ernæringsrådgiver», for de titlene er ikke beskyttet. *Klinisk ernæringsfysiolog* er en beskyttet tittel som krever utdanning og godkjenning.
      2. **Hvorfor sier de det?** Tjener de penger på at du tror det? Vil de ha klikk? Eller er det jobben deres å informere?
      3. **Hvordan vet de det?** Viser de til forskning du kan finne, eller bare til en opplevelse?`,
      { tab: [["Bevis", "Hvor sterkt?"], ["«Det virket for meg»", "svakt"], ["Én liten studie", "litt"], ["Én stor, god studie", "bedre"], ["Mange studier samlet", "sterkest"]], t: "Bevis har ulik styrke. Én persons historie kalles en anekdote." },
      `### Linh leser
      Linh tar fram en penn og går gjennom e-posten setning for setning.

      *Utviklet av en kostholdsekspert.* Hvem? Det står ikke. Tittelen er ikke beskyttet.

      *9 av 10 merket forskjell.* Det er 18 av 20 elever. De fikk baren gratis, og de visste at de skulle merke noe. Ingen ble sammenlignet med en gruppe som *ikke* fikk den. Det er ikke en undersøkelse. Det er tjue personer som sa takk.

      *Tilbudet er over på fredag.* Hastverk er et triks. Et godt tilbud tåler en helg.

      Så snur Linh baren.`,
      { f: F.vare({ ...FOKUS, side: "bak" }), t: "Ingrediensene står i fallende rekkefølge. Se hva som kommer først." },
      { eks: "Hvor mye sukker er det i én FokusBar, og hvor mye av den er te-ekstraktet som skal gi «fokus»?", los: ["Sukkerarter: 41 g per 100 g. Baren veier 40 g, altså 0,4 · 41 g = 16,4 g.", "Med 2 g per sukkerbit er det omtrent 8 sukkerbiter.", "Te-ekstrakt: 0,1 % av 40 g er 0,04 g, altså 40 milligram.", "Det er rundt 400 ganger så mye sukker som te-ekstrakt. Navnet på pakka handler om det det er minst av."] },
      `### Hva loven sier
      **Reklame skal merkes.** Ordet «reklame» eller «annonse» skal være lett å se, også når noen har fått en vare gratis i bytte mot omtale. Tre innlegg på skolens profil uten et slikt merke hadde vært **skjult reklame**, og det er forbudt.

      Fra 25. oktober 2025 er det dessuten forbudt å rette reklame for blant annet godteri, brus og snacks mot alle under 18 år. Det gjelder også plakater, sponsing, spill og sosiale medier. En bar med sjokolade som første ingrediens, på en plakat i en ungdomsskole, er så tydelig som det kan bli.

      Og påstander om helse på mat er bare lov hvis de står på en godkjent liste. «Gir deg konsentrasjonen du trenger» står ikke der.`,
      { regel: "**Varselord:** «mirakel», «renser kroppen», «alle bør», «legene vil ikke at du skal vite», «100 % naturlig».\n\n**Gode tegn:** «kan», «tyder på», «i denne gruppen», og en kilde du kan åpne. God kunnskap er ofte litt kjedeligere.\n\n**KI** kan forklare godt, men også finne på både fakta og kilder. Be om kilden, åpne den, og se om den sier det samme.", navn: "Lytt etter ordene" },
      `Gode steder å begynne er helsenorge.no, helsedirektoratet.no, mattilsynet.no, matvaretabellen.no, snl.no og ung.no. Gir noe du leser om mat, deg uro eller dårlig samvittighet, er det ikke deg det er noe galt med. Snakk med en voksen du stoler på, eller helsesykepleieren. **Alarmtelefonen for barn og unge, 116 111**, er gratis og åpen hele døgnet.`,
      `### Svaret
      Fredag skriver de tilbake. Det tar fire forsøk å bli enige om tonen. Yusuf ville ha med regnestykket om sukkerbitene. Det kom med.`,
      { les: "Sv: Samarbeid?", av: "Oppdiktet", tekst: `Hei, Kim.

      Takk for tilbudet. Vi sier nei. Det er ikke lov å reklamere for sjokolade til folk under 18 år, og det er alle kundene våre.

      Vi har også lest pakka. Det er 16 gram sukker og 0,04 gram te-ekstrakt i hver bar. Vi er litt usikre på hvilken av dem som skulle hjelpe oss på matteprøven.

      Hilsen 8A, som trenger 5 685 kroner og kommer til å finne dem et annet sted.` },
      `Så lager de sin egen. Den heter ingenting, lover ingenting og er ferdig på et kvarter. En porsjon på 40 gram koster omtrent to kroner mot 22 for baren, og har under halvparten så mye sukker. Det meste av det kommer fra rosinene.`,
      kort({ tittel: "Granola i panne", porsjoner: 7, tid: "15 min", bilde: F.mat("havregryn"), ting: [[3, "dl", "havregryn"], [1, "dl", "solsikkefrø"], [2, "ss", "rapsolje"], [1, "ss", "honning"], [0.5, "ts", "kanel"], [1, "krm", "salt"], [1, "dl", "rosiner"]], utstyr: ["stor stekepanne", "sleiv", "bakepapir"], steg: ["Varm oljen på middels varme. Ha i havregryn og solsikkefrø.", "Rør nesten hele tiden i 6–8 minutter, til det lukter nøtter og grynene er gylne.", "Ta panna av plata. Rør inn honning, kanel og salt. Varmen i panna er nok.", "Hell granolaen utover bakepapir, og la den bli kald. Da blir den sprø.", "Bland i rosinene til slutt."], tips: "Havre er i seg selv uten gluten, men blir ofte blandet med hvete på veien. Kjøp havre merket glutenfri til en med cøliaki. Honning er ikke for barn under ett år." }),
      sjekk("Granola", "den er kald og knaser. Den er myk så lenge den er varm, så ikke døm for tidlig.", "Bytt rosiner med tørkede epler, og solsikkefrø med gresskarkjerner. Holder i tett boks i to–tre uker.", "Rosiner som stekes med, blir harde og bitre. Brent havre lukter før den synes, så stol på nesa.")
    ], oppg: [
      { grad: 4, sp: "En influenser med 48 000 følgere skriver: «Etter tre dager med GrønnRens var jeg et nytt menneske! Bruk koden GRØNN20.» Svar på de tre spørsmålene, og si hva som mangler for at innlegget skal følge loven.", svar: "Hvem: en influenser, ikke en fagperson. Hvorfor: Rabattkoden tyder på at personen får betalt eller får varer gratis. Hvordan vet de det: bare egen opplevelse etter tre dager, altså en anekdote. Innlegget må merkes tydelig med «reklame» eller «annonse». Kroppen renser seg selv med lever og nyrer." },
      { grad: 5, sp: "Klarhode AS vil gjøre en *ekte* undersøkelse av om FokusBar gir bedre konsentrasjon. Planlegg den: Hvor mange deltar, hva får de som ikke får baren, hva vet deltakerne, og hvordan måles konsentrasjon?", svar: "Mange deltakere som blir trukket tilfeldig til to grupper. Den ene får FokusBar, den andre en bar som ser og smaker likt, men uten stoffet som skal virke. Verken deltakerne eller de som måler, vet hvem som fikk hva. Alle tar samme konsentrasjonstest før og etter. Resultatet bør gjentas av noen som ikke tjener på svaret, og publiseres uansett hva det viser." }
    ] },

    { navn: "Test deg selv", inn: [
      `Fredag 15. januar er dag 20. Halvveis.`,
      kassa(3),
      { f: kurve(4), t: "Dag 20: halvveis i tid, men ikke i penger", stor: true },
      `Uten kjøleskapet hadde det vært det beste resultatet deres til nå: 1 680 i pluss. I stedet er de lenger nede enn da de begynte, og de har sagt nei til tre tusen kroner.

      «Var det dumt?» sier Yusuf.

      «Regn på det», sier Hedda. «Vi har tjue dager. Vi trenger 5 685 kroner. Det er 284 kroner om dagen.» Hun skriver tallet på tavla og setter ring rundt. «Uten FokusBar. Med den hadde det vært 134.»

      Aslak kommer inn fra dunkene med snø i håret. Han har båret ut det siste fra kjøleskapet. «Den var tung i dag også», sier han, til ingen.`,
      { les: "Vaktloggen, uke 2", av: "Oppdiktet", tekst: `**Tirsdag, Linh.** Kjøleskap 9 grader kl. 07.50. Kastet kylling, laks, melk, saus og kokte bønner. Beholdt gulrøtter, kål, egg, smør, syltetøy. Lunsj ble pasta med tomatsaus fra boks. Ingen merket noe. Fra nå av leser vi av temperaturen *to ganger om dagen*, også når vi går.

      **Onsdag, Aslak.** Fjerdemann i køen spurte om det var svinekjøtt i suppa. Det sto på lappen. «Jeg leser ikke lapper», sa han. Så leste jeg den for ham.

      **Torsdag, Hedda.** Hengte opp plansjen med de 14 allergenene. Krysset av for det som er i dagens mat. Det tar tre minutter, og nå spør folk om maten og ikke om oss.

      **Fredag, Yusuf.** Taco til 66. Rekord i antall hender i salsaen. Vi har kjøpt skje.` },
      { f: F.bilde("allergener", { navn: true }), t: "De 14 allergenene som alltid skal oppgis, også på mat uten pakning. I kantiner må det stå skriftlig der maten serveres.", stor: true },
      `Reglene om allergener gjelder også små kantiner drevet av trettenåringer. En **allergi** er immunforsvaret som reagerer på protein i maten, og svært lite kan være nok. Får noen tung pust, hevelse i ansiktet eller elveblest over hele kroppen etter å ha spist, ringer du **113** med en gang. Har personen adrenalinpenn, skal den settes på utsiden av låret.

      **Intoleranse** er noe annet. Den som har laktoseintoleranse, har for lite av enzymet som bryter ned melkesukker. Det gir vondt i magen, men er ikke farlig, og mange tåler litt.

      ### Hva rådene og regnskapet har til felles
      Både kostrådene og kassaboka gir mening først når du ser på mange dager samlet. En dårlig mandag er ikke en krise, verken på tallerkenen eller i regnskapet. Det er mønsteret som forteller noe. Derfor skal du heller ikke bli skremt av én overskrift, ett måltid eller ett minus på 1 600 kroner. Spør i stedet: Hva skjer hvis dette fortsetter? Og hva var egentlig årsaken?

      For kantina er svaret denne uka enkelt. Årsaken var et kjøleskap. Det kommer ikke til å ryke hver uke. Men det underskuddet de arvet, på 60 kroner hver eneste dag i høst, det var et mønster. Det har de fremdeles ikke funnet årsaken til, og nå er halve tiden brukt opp.

      Sjekk deg selv: Hvilke tre stoffer gir energi? Hvor stor del av tallerkenen er grønn? Hva er de tre spørsmålene du stiller til en påstand?`
    ], oppg: [
      { grad: 1, sp: "Hvilket næringsstoff gir mest energi per gram?", svar: "Fett, 37 kJ per gram." },
      { grad: 2, sp: "Hva står det mest av i en vare med ingredienslista «sukker, hvetemel, palmeolje, kakao, salt»?", svar: "Sukker. Ingrediensene står i fallende rekkefølge etter vekt." },
      { grad: 2, sp: "Sorter i karbohydrat, fett og protein etter hva det er mest av: rapsolje, ris, torsk, smør, pasta, egg uten plomme.", svar: "Karbohydrat: ris, pasta. Fett: rapsolje, smør. Protein: torsk, eggehvite." },
      { grad: 3, sp: "Vare A har 9 g fiber og 14 g sukkerarter per 100 g. Vare B har 5 g fiber og 6 g sukkerarter i en porsjon på 50 g. Hvilken har mest fiber per 100 g, og hvilken har mest sukker?", svar: "B har 10 g fiber og 12 g sukkerarter per 100 g. B har altså mest fiber (10 mot 9), og A har mest sukker (14 mot 12). Du må regne om til samme mengde før du sammenligner." },
      { grad: 3, sp: "Hvorfor kastet klassen maten da kjøleskapet var 9 grader, selv om den så fin ut?", svar: "9 grader er i faresonen (8–60 °C), og ingen visste om den hadde stått slik i to eller sytten timer. Bakterier som gjør oss syke, synes og lukter ofte ikke. Når du ikke kan vite, er det tryggest å kaste." },
      { grad: 4, sp: "Hedda regnet ut at de trenger 284 kroner om dagen for å komme i null. Vis regnestykket. Hvorfor kan det være misvisende å regne med et like stort beløp hver dag?", svar: "5 685 : 20 = 284,25 kr. Men dagene er ulike: Noen retter koster mer, noen dager selger dårlig, og noe kan gå i stykker igjen. Et snitt er et greit mål, men planen må ha litt å gå på." },
      { grad: 5, sp: "Var det riktig å si nei til 3 000 kroner? Skriv to argumenter for å si ja og to for å si nei, og avgjør. Hva er forskjellen på at noe er *ulovlig*, og at det er *galt*?", svar: "Ja: Kantina kan bli reddet, og elevene kan tenke selv. Nei: Reklame for sjokolade til under 18 er forbudt, påstandene er udokumenterte, og en skole skal være et sted uten kjøpepress. Ulovlig betyr at det bryter en lov. Galt handler om verdier. Noe kan være lovlig og likevel galt, for eksempel å selge en lovlig vare med et løfte du vet er oppblåst." }
    ] }
  ],
  sam: ["Karbohydrat, fett og protein gir energi og byggemateriale. Fett gir mest energi per gram.", "Fiber finnes bare i mat fra planter. Bytt gjerne noe mettet fett mot umettet.", "Næringsdeklarasjonen gjelder 100 gram. Ingrediensene står fra mest til minst.", "De sju kostrådene bygger på mye forskning, og handler om mønsteret over tid.", "Halve tallerkenen er grønn, en firedel er korn eller potet, en firedel er protein.", "Spør: Hvem sier det, hvorfor, og hvordan vet de det?", "Reklame skal merkes. Reklame for godteri og brus rettet mot barn og unge er forbudt.", "Allergener skal stå skriftlig der maten serveres. Tung pust eller hevelse etter mat: ring 113."],
  samf: flytkort([["Hvem\nsier det?", "#dbe9f2"], ["Hvorfor\nsier de det?", "#fdf1c9"], ["Hvordan\nvet de det?", "#dff0e4"]], { h: 84, s: 20, alt: "Tre spørsmål til en påstand om mat: Hvem sier det, hvorfor sier de det, og hvordan vet de det" }) },

{ navn: "Fra hav og jord", laer: ["hvorfor Norge lager mye melk og kjøtt, men lite korn og frukt", "veien fra åker, fjøs og fjord til tallerkenen", "hva folk er uenige om i landbruk, fiske og oppdrett", "å velge mellom varer når pris, smak, dyr og natur ikke peker samme vei"],
  inn: [
    `Kjøleskapet er reparert og nesten tomt, og det gir en mulighet. Når nesten alt skal kjøpes inn på nytt, kan man bestemme seg for *hva*.

    Mandag 18. januar står det «NORSK UKE» på tavla. Det var Aslaks forslag. Bestemoren hans bor i Varanger og ringer hver søndag, og hun hadde spurt hva kantina serverte.

    «Pasta», sa Aslak.

    «Med hvilken fisk?» sa hun.

    Rigmor finner fram handlelista for en vanlig uke. De går gjennom den med en gul tusj og setter strek under alt som er dyrket, fisket eller laget i Norge. Melka. Osten. Potetene, gulrøttene, løken. Kyllingen. Så blir det langt mellom strekene. Melet er blandet. Linsene er fra Canada, tomatene fra Italia, risen fra Pakistan, bananene fra Costa Rica.

    «Hvorfor dyrker vi ikke linser?» sier Yusuf.

    Ingen vet det.`,
    { f: F.bilde("selvforsyning", { navn: true }), t: "Så mye av maten vi spiser, er laget i Norge. Hvorfor er det så stor forskjell?", stor: true },
    { snakk: "Åpne kjøleskapet eller matskapet hjemme i tankene. Hvilke tre varer tror du er mest norske? Hvilke tre har reist lengst? Sjekk når du kommer hjem." }
  ],
  del: [
    { navn: "Tre prosent", ferd: ["mh8-landbruk"], km: "KM13639", antall: 3, inn: [
      `Ta en brødskive med gulost og tomat. Osten er trolig norsk. Tomaten kan være fra Rogaland eller Spania. Og kornet i brødet? Det er oftere importert enn norsk. For å forstå hvorfor må du se på landet ovenfra.`,
      `### Lite jord, mye gras
      Bare omtrent **3 prosent** av Norge er jordbruksjord. Resten er fjell, skog, vann og myr. Og bare rundt en tredel av jorda har klima og kvalitet som passer til korn som skal bli til mat. På mye av resten vokser det gras.

      Gras kan ikke vi spise. Men det kan kyr, sauer og geiter. De er **drøvtyggere**, dyr med flere mager og hjelpsomme mikrober som gjør gras om til energi. Derfor har Norge i lang tid gjort gras til melk, ost og kjøtt. Sauer og storfe beiter også i **utmarka**, i skog og fjell der ingen ville satt en plog.`,
      { f: fig(620, 222, seri(100, i => R(18 + (i % 20) * 29.4, 30 + Math.floor(i / 20) * 29.4, 26, 26, i < 97 ? "#cfd8d2" : i < 99 ? "#7fb069" : GUL, 2, 1.2)) + TX(18, 18, "Hele Norge i hundre ruter", { s: 18, a: "start" }) + R(18, 188, 22, 22, "#cfd8d2", 2, 1.2) + TX(48, 205, "fjell, skog, vann", { s: 18, a: "start", v: 500 }) + R(214, 188, 22, 22, "#7fb069", 2, 1.2) + TX(244, 205, "gras og fôr", { s: 18, a: "start", v: 500 }) + R(372, 188, 22, 22, GUL, 2, 1.2) + TX(402, 205, "kan gi matkorn", { s: 18, a: "start", v: 500 }), "Hundre ruter som viser Norge. 97 er fjell, skog, vann og annet, 2 er jordbruksjord som passer best til gras og fôr, og 1 kan gi matkorn."), t: "Tre av hundre ruter er jordbruksjord. Bare én av dem passer til matkorn.", stor: true },
      `Så kom svaret på Yusufs spørsmål: Linser vil ha lang, varm og tørr sommer. Noen norske bønder har begynt å dyrke erter og åkerbønner, og litt linser, men mengdene er små. Det er ikke latskap. Det er vær.`,
      `### Fra jord til bord
      Mange er med på veien fra åker til brød. Kornet **treskes**, tørkes og renses, males på mølla og bakes før det havner i butikken. Hvert ledd koster penger, hvert ledd er noens jobb, og i hvert ledd kan noe gå tapt.`,
      { f: F.bilde("kornvei", { navn: true }), t: "Fra korn til brød", stor: true },
      `Melk er en *kjølekjede*. Den holdes kald fra kua er melket, til du heller den i glasset. På meieriet blir den **pasteurisert**: varmet til 72 grader i 15 sekunder. Da dør bakterier som kan gjøre oss syke, og smaken blir værende. Kjøleskapet i forrige kapittel var altså siste ledd i en lang kjede, og det holder at ett ledd ryker.`,
      `### Hvem lager maten?
      I 1999 var det rundt 70 000 gårdsbruk i Norge. I 2025 var det omtrent 37 000. Jorda drives av færre og større bruk. Staten er med og bestemmer: Den gir **tilskudd** til bønder og tar **toll** på mye av maten som blir importert. Uten det ville mye mat utenfra vært billigere enn den norske, og mange gårder lagt ned.

      Av all energien i maten vi spiser, er omtrent **41 prosent** laget i Norge (2025). Det kalles **selvforsyning**. Trekker vi fra det som er laget av importert dyrefôr, blir tallet omtrent 36. Begge tallene er riktige. De svarer på hvert sitt spørsmål.`,
      { tab: [["Mer norsk mat gir …", "Mer import gir …"], ["beredskap når noe skjer i verden", "ofte lavere priser"], ["arbeid og liv i bygdene", "større utvalg hele året"], ["jord og beite som holdes i bruk", "mat dyrket der den trives best"], ["kontroll med dyrevelferd og medisinbruk", "inntekter til bønder i andre land"]], t: "Hvor mye mat bør Norge lage selv? Begge kolonnene har gode argumenter." },
      `Hva du mener om dette, handler om verdier, og der kan to kloke personer være uenige. Men fakta må være i orden på begge sider.

      Bygg er kornet som tåler norsk klima best, og det har vært dyrket langt mot nord i mange hundre år. Her får det være hovedperson i en middag der alle råvarene kan komme fra Norge.`,
      kort({ tittel: "Lun byggsalat med bakte rotgrønnsaker", porsjoner: 4, tid: "50 min", ovn: "210 grader", bilde: F.rett("ovnsgronnsaker"), ting: [[3, "dl", "byggryn (perlebygg)"], [4, "", "gulrøtter"], [0.25, "", "kålrot"], [2, "", "rødløk"], [4, "ss", "rapsolje"], [1, "ts", "salt"], [1, "ss", "eplecidereddik"], [1, "ts", "honning"], [1, "ts", "sennep"], [150, "g", "hvitost i terninger"], [1, "", "potte persille"]], utstyr: ["langpanne", "gryte", "dørslag", "bolle"], steg: ["Sett ovnen på 210 grader. Kok opp 1,5 liter vann med halvparten av saltet.", "Skrell og skjær gulrot, kålrot og løk i like store biter, omtrent 2 cm. Da blir alt ferdig samtidig.", "Vend grønnsakene i halvparten av oljen og resten av saltet. Bak i 30 minutter. Snu dem én gang.", "Kok byggrynene så lenge det står på pakka, ofte 25–30 minutter. Hell av vannet.", "Visp sammen resten av oljen, eddik, honning og sennep.", "Vend alt sammen med ost og persille. Server lunt."], tips: "Bygg har gluten. Bruk kokte poteter eller ris hvis noen har cøliaki. Uten ost, men med bønner, blir den vegansk når du bytter honningen med sirup." }),
      sjekk("Byggsalat", "byggrynene er myke med litt motstand i midten, og grønnsakene har brune kanter.", "Alt som ligger på lager om vinteren, passer: pastinakk, rødbete, selleri, epler. Om sommeren tar du nykål og sukkererter.", "Er salaten tørr, har grynene sugd opp dressingen mens den sto. Spar litt dressing, og hell over like før servering. Dressing på *varme* gryn gir mest smak."),
      { gjor: `Finn fem råvarer i butikken, og se etter opprinnelsesland. Det skal stå på blant annet frisk frukt og grønt, ferskt kjøtt, fisk og honning.

      Hvor mange er norske? Gjør det igjen om et halvt år, og sammenlign. Hvilke av varene har byttet land, og hvorfor?`, navn: "Hvor kommer den fra?" }
    ], oppg: [
      { grad: 4, sp: "Norge er nesten selvforsynt med kjøtt (97 %), men bare 41 % av energien i maten vår er laget her. Hvordan kan begge deler stemme?", svar: "41 % gjelder *alt* vi spiser, også korn, sukker, ris, frukt og planteoljer, som for det meste er importert og gir mye energi. Kjøtt er bare en del av maten. I tillegg er en del av dyrefôret importert. Trekker vi fra det, blir tallet omtrent 36 %." },
      { grad: 5, sp: "Noen foreslår at Norge skal slutte å bruke jord til gras og heller dyrke mat direkte til mennesker. Finn det som er riktig i forslaget, og det som gjør det vanskelig.", svar: "Riktig: Det går med mye mindre jord og energi når vi spiser plantene selv i stedet for å gi dem til dyr. Det gjelder særlig korn som brukes til fôr. Vanskelig: Bare rundt en tredel av den norske jorda egner seg til matkorn. Mye av resten og utmarka gir bare gras, som mennesker ikke kan spise. En mellomløsning er å bruke kornjorda til mat, og la dyr beite der ingenting annet kan vokse." }
    ] },

    { navn: "Det meste ligger under vann", ferd: ["mh8-havet"], km: "KM13639", antall: 3, inn: [
      `Tirsdag klokka 07.15 ringer Aslak bestemor, og setter henne på høyttaler på kjøkkenbenken.

      «Sei», sier hun. «Kjøp sei. Den er billig fordi folk er dumme.»

      Så forklarer hun hvordan en fiskeburger skal være, i omtrent ti minutter, mens fire elever noterer. Klokka 11.44 er alle 68 burgerne borte, og det står ni mennesker igjen i køen.`,
      `### Et land som vender ryggen til
      Norge har en av verdens lengste kystlinjer og en liten befolkning. Vi henter mye mer mat ut av havet enn vi klarer å spise, og det meste blir solgt til andre land. I 2025 eksporterte Norge sjømat for 181,5 milliarder kroner. Bare olje og gass er en større **eksport**.

      Sjømaten kommer fra to næringer. **Fiske** er å høste vill fisk. **Oppdrett** er å ale opp fisk i anlegg.`,
      { f: F.bilde("fiskevei", { navn: true }), t: "Villfiskens vei. Fisk blir dårlig fortere enn kjøtt, så hvert ledd må være kaldt og raskt.", stor: true },
      `### Fiske
      Fiskerne velger redskap etter hva de skal ha. **Garn** står stille, og fisken svømmer inn i det. **Line** har kroker på rekke. **Teine** er et bur, **not** ringer inn en hel stim, og **trål** trekkes etter båten. Får de noe annet enn det de er ute etter, kalles det **bifangst**.

      Hvis alle fisket så mye de ville, kunne en **bestand**, all fisk av samme art i et område, bli fisket bort. Det skjedde nesten med silda på slutten av 1960-tallet. Nå regner havforskere ut hvor mye fisk det er, og så bestemmer myndighetene en **kvote**: hvor mye det er lov til å ta det året. Målet er å høste uten å tømme.`,
      { f: fig(600, 232, [["forskerne\nteller", 300, 40, "#dbe9f2"], ["kvoten\nbestemmes", 500, 116, "#fdf1c9"], ["fiskerne\nfisker", 300, 192, "#fbe3d6"], ["nok fisk\nfår gyte", 100, 116, "#dff0e4"]].map(([t, x, y, f]) => R(x - 76, y - 36, 152, 72, f, 10, 2.2) + TX(x, y - 5, t, { s: 19 })).join("") + pil(384, 40, 470, 72, S, 3) + pil(470, 160, 384, 194, S, 3) + pil(216, 194, 130, 160, S, 3) + pil(130, 72, 216, 40, S, 3) + TX(300, 124, "hvert år", { s: 19, f: ROD, v: 700 }), "En sirkel med fire steg: Forskerne teller, kvoten bestemmes, fiskerne fisker, og nok fisk får gyte. Så begynner det på nytt hvert år."), t: "Kvoter forvalter noe ingen kan se", stor: true },
      `Torsken som vandrer fra Barentshavet til Lofoten og Vesterålen for å gyte om vinteren, heter **skrei**. Den kommer i januar, akkurat i tide til norsk uke.`,
      `### Oppdrett
      Laksen begynner livet i ferskvann på land. Når den er klar for saltvann, heter den **smolt** og settes ut i en **merd**, en stor notpose i sjøen. Den slaktes når den veier fire til fem kilo.`,
      { f: F.bilde("laksevei", { navn: true }), t: "Fra rogn til middag", stor: true },
      `Oppdrett er en stor næring, og folk er uenige om hvor stor den bør være. Se på begge sider før du bestemmer deg.`,
      { tab: [["Fordeler folk peker på", "Problemer folk peker på"], ["arbeid langs kysten", "lakselus smitter til villaks"], ["mye mat med omega-3", "14 % av fisken døde i sjøen i 2025"], ["lavere klimautslipp enn storfe", "rømt laks blander seg med villaks"], ["store inntekter til landet", "avføring og fôrrester under merdene"]], t: "Noen anlegg prøver lukkede merder for å få bukt med lus og rømming. Det er dyrere." },
      `Merker kan hjelpe når du velger. **MSC** gjelder vill fisk fra bestander som blir godt forvaltet. **ASC** gjelder oppdrett som følger strengere krav til miljø og arbeid. På pakka skal det også stå om fisken er fisket eller oppdrettet, og hvor.`,
      `### Velg fisk
      **Mager** fisk har fettet i leveren, og kjøttet er hvitt og mildt. **Fet** fisk har fettet i kjøttet, og med det følger omega-3 og vitamin D. Begge deler er god mat, men de vil ikke det samme på kjøkkenet. Fet fisk tåler sterkere varme og kraftigere krydder.`,
      { tab: [["Fisk", "Slag", "God til"], ["torsk", "mager", "damping, ovn, suppe"], ["sei", "mager", "burgere, gryte, panne"], ["hyse", "mager", "fiskekaker, panering"], ["laks", "fet", "ovn, panne, grill"], ["makrell", "fet", "panne, grill, på skiva"], ["sild", "fet", "panne, sylting"]], t: "Bestemor til Aslak har én innvending: Sei passer til alt." },
      `### Fisk i gryta
      Fiskens muskler har lite bindevev. Derfor er den ferdig på noen minutter og faller fra hverandre når den får for mye. I suppa skal den i *helt* til slutt, i en gryte som ikke lenger koker.`,
      kort({ tittel: "Fiskesuppe med rotgrønnsaker", porsjoner: 4, tid: "35 min", bilde: F.rett("fiskesuppe"), ting: [[400, "g", "sei eller torsk"], [2, "", "poteter"], [2, "", "gulrøtter"], [1, "", "løk eller en bit purre"], [1, "ss", "rapsolje"], [8, "dl", "fiske- eller grønnsakskraft"], [1.5, "dl", "matfløte"], [0.5, "", "sitron"], [2, "ss", "hakket dill eller gressløk"], ["", "", "salt"]], utstyr: ["gryte", "skjærefjøl til grønt", "skjærefjøl til fisk"], steg: ["Skjær poteter og gulrøtter i små terninger, og løken i tynne skiver.", "Fres løken blank i oljen. Ha i poteter, gulrøtter og kraft.", "Kok under lokk i 10–12 minutter, til grønnsakene er møre.", "Skjær fisken i terninger på 2–3 cm på sin egen fjøl. Vask hender og redskaper etterpå.", "Ha i fløten, og gi suppa et oppkok. Trekk gryta av varmen, og ha i fisken. La den trekke i 3–4 minutter, til den flaker seg.", "Smak til med sitron og salt. Dryss på urter."], tips: "Kraft er ofte salt nok, så smak før du salter. Bruk havrefløte hvis noen ikke tåler melk. Er noen allergiske mot fisk, lager du en egen gryte med bønner." }),
      sjekk("Fiskesuppe", "fisken er hvit helt inn og deler seg i flak.", "Ha i reker, blåskjell eller laks. Safran eller karri gir en gul og litt eksotisk utgave. Uten fløte, med tomat og hvitløk, er du i Middelhavet.", "Er fisken blitt til trevler, kokte suppa etter at den kom i. Har fløten skilt seg, kom sitronen i mens det kokte."),
      `### Hvorfor en burger holder sammen
      En **farse** er fisk eller kjøtt som er malt og rørt til en seig masse. Limet er proteinet i fisken selv. Salt løser det opp, og når du rører, legger proteinene seg i hverandre og blir til et nett. I varmen stivner nettet og holder på vannet. Derfor skal saltet i *først*, sammen med den rene fisken, og derfor må fisken være kald. Blir farsen varm før den kommer i panna, slipper nettet taket.

      Det er samme idé som gluten i en brøddeig: et nett av protein som holder på noe.`,
      { gjor: `Kjør 100 gram kald sei med en firedels teskje salt. Kjør 100 gram til uten salt. Form én liten kake av hver, og stek dem i samme panne.

      Løft dem forsiktig med stekespaden. Den ene er en fiskekake. Den andre er stekt fisk i biter. Smak også: Er det bare saltet du kjenner forskjell på?`, navn: "Med og uten lim" },
      `Og her er bestemors burger, slik den ble skrevet ned av fire personer samtidig. Den er til deg som sier at du ikke liker fisk.`,
      kort({ tittel: "Fiskeburger av sei", porsjoner: 4, tid: "35 min", bilde: F.rett("fiskeburger"), ting: [[500, "g", "seifilet uten skinn og bein"], [1, "ts", "salt"], [1, "", "egg"], [2, "ss", "potetmel"], [1.5, "dl", "kald melk"], [1, "", "liten løk, finhakket"], [2, "ss", "rapsolje"], "Til servering", [4, "", "grove rundstykker"], [2, "dl", "råkost"], [1, "dl", "lettrømme med sitron"]], utstyr: ["foodprosessor", "stekepanne", "stekespade"], steg: ["Fisken skal være kald. Skjær den i biter, og kjør den kort med saltet til en seig masse.", "Ha i egg og potetmel. Spe med melka, litt om gangen, mens du kjører.", "Rør inn løken for hånd.", "Form fire burgere med våte hender, omtrent 2 cm tykke.", "Stek dem i oljen på middels varme, 4–5 minutter på hver side, til de har 75 grader i midten.", "Legg burgeren i rundstykket med råkost og rømme."], tips: "Fisk, egg, melk og gluten er alle blant de 14 allergenene. Heng opp lista." }),
      sjekk("Fiskeburger", "den er gyllen, fast når du trykker på den, og 75 grader i midten.", "Bruk hyse eller torsk. Bytt melka med vann eller havredrikk. Lag dem små, og du har fiskekaker.", "Faller farsen fra hverandre, var fisken for varm, eller saltet kom i for sent. Saltet løser proteinet, og det er proteinet som er limet."),
    ], oppg: [
      { grad: 4, sp: "En fiskebestand er regnet til 800 000 tonn. Forskerne sier at det er trygt å ta 25 prosent. Hvor stor blir kvoten? Hva kan skje hvis forskerne har regnet feil, og det egentlig bare er 500 000 tonn?", svar: "25 % av 800 000 er 200 000 tonn. Er bestanden egentlig 500 000 tonn, tar fiskerne 40 % av den, og det blir færre igjen til å gyte. Fortsetter det i flere år, kan bestanden bli liten. Derfor teller forskerne på nytt hvert år og legger inn en sikkerhetsmargin." },
      { grad: 5, sp: "Et oppdrettsselskap vil doble produksjonen i en fjord. Skriv en kort uttalelse fra to av disse: en som arbeider på slakteriet, en som fisker villaks i elva, en i kommunestyret, en kokk. La begge ha et godt argument.", svar: "For eksempel: Den ansatte peker på faste jobber året rundt og unge som kan bli boende. Laksefiskeren peker på lus og rømt laks som kan svekke villaksen. Politikeren veier inntekter mot natur og kan foreslå lukkede merder. Kokken vil ha jevn tilgang på god fisk, men vil vite hvordan den har hatt det. Et godt svar bruker fakta fra teksten og latterliggjør ingen." }
    ] },

    { navn: "Handlelista", km: "KM13639", inn: [
      `Onsdag har Linh og Yusuf 700 kroner å handle for, og de blir stående foran gulrøttene i elleve minutter.

      Det er tre slag. Norske, i pose. Norske økologiske, i en mindre pose. Importerte, i løs vekt. Prisene er ulike, posene er ulike, og en eldre dame spør om de har tenkt å flytte seg.`,
      { rad: [{ f: F.prislapp({ navn: "Gulrøtter, norske", pris: 20, mengde: "1 kg", enhetspris: "20,00 kr per kg" }), t: "norske" }, { f: F.prislapp({ navn: "Gulrøtter, øko", pris: 21, mengde: "600 g", enhetspris: "35,00 kr per kg" }), t: "norske, økologiske" }, { f: F.prislapp({ navn: "Gulrøtter, import", pris: 17, mengde: "1 kg", enhetspris: "17,00 kr per kg" }), t: "importerte" }], t: "Oppdiktede priser. Hvilken ville du valgt?" },
      `### Når målene krangler
      Det finnes sjelden en vare som er billigst, best, mest rettferdig og snillest mot naturen på en gang. Da hjelper det å si høyt *hva du legger vekt på*, og gi poeng etter det.

      Linh lager en tabell bak på handlelista. Hun gir 1 til 3 poeng i hver rute. Så blir de enige om at prisen teller dobbelt, for kassaboka er som den er.`,
      { tab: [["", "Norsk", "Øko", "Import"], ["Pris (dobbelt)", "2 · 2 = 4", "1 · 2 = 2", "3 · 2 = 6"], ["Smak nå", "3", "3", "2"], ["Miljø", "2", "3", "1"], ["Beredskap", "3", "3", "1"], ["**Sum**", "**12**", "**11**", "**10**"]], t: "Poengene er deres, ikke fasit. Et annet valg av vekt gir en annen vinner." },
      `Legg merke til raden «smak nå». I januar har alle de norske gulrøttene ligget på lager siden i høst. De er gode likevel, for gulrot tåler lagring. Hadde det vært tomater, ville tallene sett annerledes ut.

      Tabellen bestemmer ikke. Den viser dem hva de egentlig er uenige om. Yusuf ville gitt økologisk mer for miljø. Linh synes smaken er lik. Hadde prisen telt fem ganger i stedet for to, hadde den importerte vunnet.`,
      `### Merkene
      Et **merke** er en snarvei: Noen andre har sjekket noe for deg. Men du må vite *hva* de har sjekket. Et merke for økologi sier ingenting om smaken, og et norsk flagg sier ingenting om sukker.`,
      { f: fig(620, 200, [["norsk", "norske\nråvarer"], ["okologisk", "økologisk\ndyrket"], ["fiske", "bærekraftig\nvillfisk"], ["nokkelhull", "sunnere i sin\nvaregruppe"]].map(([m, t], i) => inn(F.merke(m, { b: 110 }), 22 + i * 152, 6, 116, 116) + TX(80 + i * 152, 152, t, { s: 18, v: 500 })).join(""), "Fire merker: norske råvarer, økologisk dyrket, bærekraftig villfisk og sunnere i sin varegruppe"), t: "Skisser av fire slags merker. De ekte ser litt annerledes ut.", stor: true },
      `- **Norske råvarer** (Nyt Norge): kjøtt, egg og melk er helt norsk, i sammensatte varer er minst 75 prosent av råvarene det, og varen er laget og pakket her.
      - **Økologisk** (Debios Ø): dyrket uten kunstgjødsel og med strenge regler for sprøytemidler. Kontrollert.
      - **Beskyttede betegnelser**: navnet hører til et sted eller en oppskrift. «Tørrfisk fra Lofoten» *må* være fra Lofoten.
      - **Nøkkelhullet**: et sunnere valg innenfor samme varegruppe. Styres av myndighetene.

      Det finnes også ord som *ser ut* som merker: «landlig», «ekte», «fra gården». De er ikke kontrollert av noen.`,
      { eks: "Kantina skal ha 12 kg gulrøtter. Hva koster det mer å velge norske framfor importerte, og hvor mye blir det per porsjon når de serverer 68 om dagen i fem dager?", los: ["Norske: 12 · 20 = 240 kr. Importerte: 12 · 17 = 204 kr. Forskjellen er 36 kr.", "Porsjoner i uka: 68 · 5 = 340.", "36 : 340 = 0,106 kr. Det er omtrent *elleve øre* per porsjon."] },
      `Elleve øre. De tar de norske, og går. Noen avgjørelser føles store helt til man deler dem på antall tallerkener.`,
      `### Makt i en handlevogn
      Én pose gulrøtter endrer ingenting. Men butikken teller hva som blir solgt, og bestiller mer av det. Når mange velger likt over tid, merkes det helt tilbake til åkeren. Det kalles **forbrukermakt**. Den er ikke like stor for alle, for den som har dårlig råd, har færre valg. Derfor bestemmes mye av det viktigste et annet sted: i lover, i avtaler og av dem som kjøper inn for tusenvis, som kommuner, sykehus og skoler. En kantine er liten, men den er større enn en handlevogn.`
    ], oppg: [
      { grad: 1, sp: "Hvilket merke handler om helse: Nøkkelhullet, Debios Ø eller merket for norske råvarer?", svar: "Nøkkelhullet." },
      { grad: 2, sp: "Gulrøttene koster 21 kr for 600 g. Hva er prisen per kilo?", svar: "21 : 0,6 = 35 kr per kg." },
      { grad: 3, sp: "Bruk tabellen til Linh, men la prisen telle *én* gang i stedet for to. Hvilken gulrot vinner nå?", svar: "Norsk: 2 + 3 + 2 + 3 = 10. Øko: 1 + 3 + 3 + 3 = 10. Import: 3 + 2 + 1 + 1 = 7. Norsk og økologisk får like mange poeng." },
      { grad: 4, sp: "På en pakke står det «Ekte gårdsskinke» med bilde av en rød låve. Hvordan finner du ut hva du egentlig kjøper?", svar: "Se på baksiden: ingredienslista (hvor mye kjøtt, hva er tilsatt), opprinnelsesland, hvem som har laget den, og om det finnes et kontrollert merke. «Ekte» og «gård» er ord uten fast betydning, og låven er en tegning." },
      { grad: 5, sp: "Lag din egen poengtabell for ett valg du faktisk tar, for eksempel lunsj, drikke eller middag. Bruk minst tre krav, og la ett telle dobbelt. Forklar hvorfor, og hva som måtte til for at et annet alternativ skulle vinne.", svar: "Svaret er ditt. Det skal ha minst to alternativer, tre krav, ett dobbelt krav med en begrunnelse, og riktig utregnet sum. Den siste delen er viktigst: Den viser at resultatet kommer av vektingen, og ikke av at ett valg er riktig for alle." }
    ] },

    { navn: "Test deg selv", inn: [
      `Norsk uke ble en suksess med et problem. Se på tallene. De laget 68 porsjoner hver dag.`,
      { tab: [["Dag", "Rett", "Solgt", "Snudde i døra"], ["Man", "byggsalat", "50", "0"], ["Tir", "fiskeburger", "68, tomt", "9"], ["Ons", "fiskesuppe", "61", "0"], ["Tor", "kyllinglår", "68, tomt", "4"], ["Fre", "langpannepizza", "68, tomt", "13"]], t: "Uke 3. Yusuf talte dem som gikk uten mat." },
      kassa(4),
      `Det beste resultatet til nå. Og likevel står Linh og ser på den siste kolonnen. 26 mennesker kom for å kjøpe lunsj og fikk ingenting. Noen av dem kom ikke tilbake.

      «Da må vi lage mer», sier Yusuf.

      «Mandag kastet vi atten byggsalater», sier Hedda.

      «Da må vi lage mindre.»

      «Tirsdag gikk det tomt på fjorten minutter.»

      De ser på hverandre. Det finnes ikke noe tall som er riktig både mandag og tirsdag.

      Rigmor tørker av benken. «Jeg har laget åtti om dagen i femten år», sier hun. «Det føltes trygt.»`,
      { les: "Fra telefonen til Aslak, søndag 24. januar", av: "Oppdiktet", tekst: `**Bestemor:** Hvordan gikk det med seien?

      **Aslak:** Tomt på fjorten minutter

      **Bestemor:** Selvfølgelig

      **Bestemor:** Hva gjorde dere med hodene?

      **Aslak:** Vi kjøpte filet

      **Bestemor:** Filet

      **Bestemor:** Da jeg var liten, tok vi det vi trengte, og vi visste hvor mange vi var. Ti rundt bordet, ti fisker. Ingen lagde til elleve for sikkerhets skyld

      **Aslak:** Men hvordan visste dere hvem som kom?

      **Bestemor:** Vi *spurte*` },
      `Legg den siste meldingen på minnet.

      ### Å ha for mye og å ha for lite
      En fisker, en bonde og en kantine har samme problem: De må bestemme seg *før* de vet svaret. Bonden sår i mai uten å vite hvordan sommeren blir. Fiskeren går ut uten å vite hvor stimen er. Kantina koker klokka ti uten å vite hvem som er sulten halv tolv.

      Da finnes det tre veier. Du kan lage for mye og være trygg. Du kan lage for lite og være sparsom. Eller du kan skaffe deg bedre opplysninger. Havforskerne teller fisk av akkurat den grunnen, og de første stormvarslene ble laget for folk på sjøen.

      Klassen har nå prøvd de to første veiene samme uke. Begge kostet penger. I de to siste oppgavene i kapitlet kan du regne ut hvor mye. Den tredje veien har de ikke prøvd ennå, og akkurat nå er det bare én person som vet det. Hun bor i Varanger.

      I dette kapitlet har du sett at mat har en lang historie før den når fram til deg. Landet har lite jord, men mye gras og en lang kyst, og det forklarer mye av det vi er gode til. Bønder, fiskere, forskere, møllere, sjåfører og ansatte i butikken har gjort sitt. Du har også sett at folk er uenige om hvordan det bør gjøres, og at begge sider ofte har et poeng.

      Prøv til slutt å forklare for noen hjemme hvorfor Norge er god på melk og dårlig på linser. Forklar hva en kvote er, uten å bruke ordet «bestemt». Finn to argumenter for og to imot mer lakseoppdrett, og kjenn etter om du klarer å si dem like overbevisende.`
    ], oppg: [
      { grad: 1, sp: "Omtrent hvor stor del av Norge er jordbruksjord?", svar: "3 prosent." },
      { grad: 2, sp: "Hva er forskjellen på fiske og oppdrett?", svar: "Fiske er å høste vill fisk. Oppdrett er å ale opp fisk i anlegg." },
      { grad: 2, sp: "Sett stegene i rekkefølge: maling, tresking, baking, dyrking, butikk.", svar: "Dyrking, tresking, maling, baking, butikk." },
      { grad: 3, sp: "I 1999 var det rundt 70 000 gårdsbruk, i 2025 omtrent 37 000. Hvor mange prosent har tallet gått ned?", svar: "70 000 − 37 000 = 33 000. 33 000 : 70 000 = 0,47, altså omtrent 47 %." },
      { grad: 3, sp: "Hva betyr det at melka er pasteurisert, og hvorfor må den likevel stå i kjøleskapet?", svar: "Den er varmet til 72 grader i 15 sekunder, så bakterier som gjør oss syke, dør. Noen andre bakterier overlever, og nye kan komme til når pakka åpnes. Kulde gjør at de vokser langsomt." },
      { grad: 4, sp: "Hvor mye tapte kantina i uke 3 på å ha for *lite* mat? Regn med 25 kr i pris og 16 kr i råvarer, og bruk antallet som snudde i døra.", svar: "26 personer · (25 − 16) kr = 26 · 9 = 234 kr. I tillegg kan de ha mistet kunder som ikke prøver igjen, og det synes ikke i regnestykket." },
      { grad: 5, sp: "Hvor mye tapte kantina i uke 3 på å ha for *mye* mat? Sammenlign med svaret i forrige oppgave. Hva forteller de to tallene deg?", svar: "De laget 340 og solgte 315. 25 porsjoner · 16 kr = 400 kr. Å ha for mye kostet altså mer enn å ha for lite, enda det var omtrent like mange porsjoner. En kastet porsjon koster hele råvareprisen (16 kr), en manglende porsjon koster fortjenesten (9 kr). Begge deler er dyrt, og ingen av dem forsvinner ved å gjette et annet tall." }
    ] }
  ],
  sam: ["Bare 3 prosent av Norge er jordbruksjord, og en tredel av den passer til matkorn. Mye av resten gir gras til dyr.", "Omtrent 41 prosent av energien i maten vår er laget i Norge (2025). Melk, egg og kjøtt er mest norsk, korn og frukt minst.", "Pasteurisering er å varme melka til 72 °C i 15 sekunder.", "Kvoter bestemmer hvor mye fisk det er lov til å ta, så nok får gyte.", "Oppdrett gir arbeid, mat og inntekter, men også lus, rømming og fisk som dør.", "Fisk har lite bindevev og er ferdig på få minutter.", "Når målene krangler: Bestem hva du legger vekt på. Et merke forteller bare det det er laget for."] }
]);
}
