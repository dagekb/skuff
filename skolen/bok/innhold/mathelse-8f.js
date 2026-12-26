/* Mat og helse 8, kapittel 8: oppslag ved kjøkkenbenken. Tallene er de samme som i kapittel 1–7 og i øvingsdelen.
   1 dl veier: vann 100, hvetemel 60, sammalt 55, havregryn 40, sukker 90, ris og tørre linser 80, olje 90, smeltet smør 90, sirup og syltetøy 125, rosiner 60, kakao 40, revet ost 40, potetmel 70. */
{
const { S, ROD, GRONN, GUL, BLA, GRA, LYS, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, liggende, flytkort, kort, sjekk } = BOKER["mathelse-8"].v;
/* Termometeret: 0 til 260 grader med viktige punkter */
const varmestige = () => { const X = g => 30 + (g + 20) / 280 * 570; return fig(630, 268, R(X(-20), 118, 570, 26, "#fff", 13, 2.6) + R(X(8), 119.5, X(60) - X(8), 23, "#f2b7a6", 0, 0) + [[-18, "fryser\n−18", 0], [4, "kjøleskap\n4", 1], [60, "hold varmt\n60", 0], [75, "farse, kylling\n75", 1], [100, "vann\nkoker", 0], [140, "maten\nbrunes 140", 1], [180, "fisk og\nkylling 180", 0], [225, "boller\n225", 1], [250, "pizza\n250", 0]].map(([g, t, ned]) => strek(`M${rd(X(g))} ${ned ? 144 : 118}V${ned ? 178 : 84}`, S, 2) + C(X(g), 131, 6, ROD, 2) + TX(g < 0 ? X(g) + 14 : X(g), ned ? 198 : 54, t, { s: 17 })).join("") + TX(X(34), 254, "rødt felt: faresonen, 8–60", { s: 17, f: ROD, a: "middle" }), "Viktige temperaturer på en linje: fryser minus 18, kjøleskap 4, faresonen 8 til 60, hold varm mat over 60, farse og kylling 75, vann koker 100, maten brunes fra 140, fisk og kylling i ovn 180, boller 225 og pizza 250."); };

BOKER["mathelse-8"].mer.push(() => [
{ navn: "Oppslag ved kjøkkenbenken", laer: ["å finne mål, tider og temperaturer raskt", "å bytte ut råvarer uten at retten går i stykker", "hvor alle oppskriftene i boka står"],
  inn: [
    `Dette kapitlet er laget for å ligge oppslått på benken med mel på. Det inneholder nesten ikke noe nytt, men samler det du trenger når du står der med våte hender og ikke orker å lete.

    8A ved Granholt skole laget det til 8B, som overtar kantina etter vinterferien. Notatene i margen er deres.`
  ],
  del: [
    { navn: "Mål, vekt og mengder", km: "KM13635", inn: [
      `Skjeer og desilitermål er like over hele Norden, og oppskriftene i boka bruker *strøkne* mål. Det betyr at du stryker av toppen med en kniv. En «god spiseskje» finnes ikke som mål. Den er en stemning.`,
      { tab: [["Mål", "Tilsvarer"], ["1 kryddermål (krm)", "1 ml, omtrent en klype"], ["1 teskje (ts)", "5 ml"], ["1 spiseskje (ss)", "15 ml = 3 ts"], ["1 desiliter (dl)", "100 ml, knapt 7 ss"], ["1 liter (l)", "10 dl"], ["1 kilo (kg)", "1 000 g = 10 hg"]], t: "Målene i boka" },
      { f: F.skjemaal(["1 ss", "1 ts", "1 krm"]), t: "Spiseskje, teskje og kryddermål" },
      `### Hva en desiliter veier
      Vekt er sikrere enn volum når du baker, for mel kan være løst eller pakket. Har du bare desilitermål, hjelper denne tabellen.`,
      { tab: [["1 dl …", "veier"], ["vann, melk, fløte", "100 g"], ["sirup, syltetøy", "125 g"], ["sukker, rapsolje, smeltet smør", "90 g"], ["ris, røde linser", "80 g"], ["potetmel", "70 g"], ["hvetemel, rosiner", "60 g"], ["sammalt mel", "55 g"], ["havregryn, kakao, revet ost", "40 g"]], t: "Omtrentlige tall. Pakker du hvetemelet hardt, veier det mer." },
      `### Hvor mye til én?
      Dette er et utgangspunkt for en middag, ikke en regel. Folk er ulike, og den som kommer fra trening, er mer sulten enn den som kom fra kino. Lag heller litt lite av det som er dyrt, og ha brød på bordet.`,
      { tab: [["Mat", "Per person"], ["tørr pasta", "70–80 g"], ["tørr ris", "¾ dl, 60 g"], ["poteter", "2–3 stk., 200–250 g"], ["fisk eller kjøtt uten bein", "100–150 g"], ["tørre linser", "¾ dl, 60 g"], ["suppe som middag", "4–5 dl"], ["grønnsaker", "150–200 g"]], t: "Mengder til middag for en ungdom" },
      `### Å gange opp
      1. Regn ut faktoren: antall du skal lage til, delt på antallet i oppskriften. 68 : 4 = 17.
      2. Gang alle råvarene med faktoren. Regn om til kilo og liter med en gang, så er det lettere å handle.
      3. Hold igjen på salt, sterkt krydder og vann. Ha i tre firedeler, og smak til.
      4. Koketiden for hver *bit* er den samme. Men det tar mye lenger tid å få en stor gryte til å koke, og å få den kald igjen.
      5. Stek i flere omganger. En full panne koker maten i stedet for å brune den.

      *Notat fra Hedda:* Skriv faktoren øverst på arket og sett ring rundt. To personer som har ganget med hvert sitt tall, er slik vi fikk elleve liter tomatsaus til tjue mennesker.`,
      { eks: "Regn om til 14 personer: en oppskrift til fire bruker 3 dl byggryn og 4 ss olje.", los: ["Faktor: 14 : 4 = 3,5.", "Byggryn: 3 · 3,5 = 10,5 dl, altså litt over en liter.", "Olje: 4 · 3,5 = 14 ss = 210 ml, altså omtrent 2 dl."] },
      `Står du uten vekt og mål? Da er en vanlig kaffekopp omtrent halvannen desiliter, og et vannglass omtrent to. Bruk den samme koppen til alt, så blir *forholdet* mellom råvarene riktig selv om mengden ikke er det. Folk bakte brød i flere tusen år før noen fant opp desiliteren.

      ### Les mengden riktig
      «2 dl ris, kokt» og «2 dl kokt ris» er ikke det samme. I den første måler du rå ris og koker den etterpå. I den andre måler du ferdig ris. Ris og pasta blir to til tre ganger så stor når den koker, så forskjellen er stor nok til å velte en middag.

      Til bakst er forholdet det viktigste du kan lære utenat. En vanlig gjærdeig har omtrent dobbelt så mye mel som væske, målt i dl: 6 dl væske til litt over 12 dl mel gir en myk deig. En pannekakerøre er omvendt, med dobbelt så mye melk som mel. Husker du disse to, kan du lage begge deler uten oppskrift, og resten er å se og kjenne etter.`
    ], oppg: [
      { grad: 1, sp: "Hvor mange teskjeer er det i to spiseskjeer?", svar: "6. Det er 3 ts i 1 ss." },
      { grad: 2, sp: "Oppskriften sier 240 g hvetemel. Hvor mange desiliter er det?", svar: "240 : 60 = 4 dl." },
      { grad: 3, sp: "Du skal lage pasta til 22 personer og regner 75 g per person. Hvor mange pakker på 500 g trenger du?", svar: "22 · 75 = 1 650 g. 1 650 : 500 = 3,3, så du må ha 4 pakker. (Det blir 350 g igjen. Skriv det på pakka og sett den fremst.)" },
      { grad: 4, sp: "En bolledeig har 1 kg hvetemel og 6 dl melk. Stemmer det med regelen om dobbelt så mye mel som væske, målt i desiliter? Regn ut.", svar: "1 000 : 60 = 16,7 dl mel til 6 dl melk. Det er nesten tre ganger så mye mel. Men i deigen er det også 150 g smør, som er flytende når det er smeltet (omtrent 1,7 dl), og sukker som blir bløtt. 16,7 : 7,7 = 2,2. Da stemmer regelen omtrent." }
    ] },

    { navn: "Varme, tid og holdbarhet", km: "KM13635", inn: [
      { f: varmestige(), t: "Alt i grader celsius. Heng den ved ovnen.", stor: true },
      `### Kjernetemperatur
      Mål midt i den tykkeste delen, uten å treffe beinet. Fisk er ferdig når den flaker seg og er hvit eller ugjennomsiktig helt inn, uansett hva klokka sier.`,
      { tab: [["Mat", "Ferdig når"], ["kjøttdeig, burger, fiskefarse", "75 °C i midten"], ["kylling", "75 °C, også ved beinet"], ["hele stykker av storfe og lam", "godt stekt utenpå"], ["fisk", "den flaker seg"], ["rester", "rykende varme, over 70 °C"], ["brød", "det høres hult ut under"]], t: "Bruk termometer når du er i tvil, og når du lager til andre" },
      `### I ovnen og på plata
      Tidene gjelder en varm ovn. Skru den på i god tid. Kantina sin ovn viste 15 grader for mye hele vinteren, så lær din egen å kjenne. Alle temperaturene i boka er for over- og undervarme. Bruker du varmluft, setter du ovnen omtrent 20 grader lavere.`,
      { tab: [["Mat", "Varme", "Tid"], ["laksefilet, 600 g", "180 °C", "10–15 min"], ["kyllinglår", "180 °C", "45–50 min"], ["rotgrønnsaker i biter", "210 °C", "30–45 min"], ["boller", "225 °C", "6–10 min"], ["scones", "230 °C", "12–15 min"], ["pizza", "250 °C", "10–15 min"]], t: "Ovnen" },
      { tab: [["Kok", "Tid"], ["poteter", "20–25 min"], ["ris (1 dl ris, 2 dl vann)", "ca. 20 min"], ["røde linser", "15–20 min"], ["byggryn", "25–30 min"], ["egg, smilende", "6–7 min"], ["egg, hardkokt", "opp mot 10 min"], ["fiskebiter i suppe", "3–4 min, trekker"]], t: "I gryta. Egg legges i kokende vann." },
      `### Hvor lenge holder det?
      Tidene gjelder mat som er kjølt raskt og står på 4 grader. Fryseren stopper bakteriene, men dreper dem ikke, så maten er like gammel når du tiner den som da du frøs den.`,
      { tab: [["Mat", "Kjøleskap, 4 °C", "Fryser, −18 °C"], ["rester av middag", "2–4 dager", "2–3 måneder"], ["kokt ris og pasta", "2–3 dager", "1–2 måneder"], ["hummus, kikertkrem", "3–4 dager", "ca. 1 måned"], ["brød", "blir tørt", "ca. 3 måneder"], ["kraft", "2–3 dager", "ca. 6 måneder"]], t: "Anslag. Skriv alltid dato på boksen." },
      { regel: "1. Fordel maten i flate bokser, høyst fem centimeter dypt.\n2. Sett boksene i kaldt vann, uten lokk.\n3. Fra 60 til 10 grader på under to timer.\n4. Lokk, dato, kjøleskap.", navn: "Slik kjøler du rester" },
      `### Når kjøleskapet tier
      Et kjøleskap sier ikke fra når det slutter å virke. Ha et termometer på den midterste hylla, og se på det når du likevel henter melka. Står det 4 eller lavere, er alt i orden. Står det 5–7, skrur du ned og sjekker igjen neste dag. Står det 8 eller mer, og ingen vet hvor lenge, kaster du kjøtt, fisk, melk og ferdiglaget mat.

      Sett varene der de har det best. Kjøtt og fisk skal ligge nederst, der det er kaldest, og slik at ingenting kan dryppe på det som er under. Frukt og grønt har egne skuffer. Døra er varmest. Der passer syltetøy, sennep og smør, men ikke melk som skal vare lenge. Tine mat gjør du i kjøleskapet, på et fat, natten før.`,
      `### Når noe går galt
      - **Brannskade:** temperert vann, omtrent 20 grader, i 20 minutter. Ikke is, ikke smør.
      - **Kutt:** trykk med noe rent, og hold hånden høyt. Dra til lege hvis kuttet er dypt eller spriker, eller hvis det fortsatt blør etter 20 minutter. Blør det kraftig, ringer du 113.
      - **Brann i fett:** lokk på, plata av. **Aldri vann.**
      - **Setter noe seg fast i halsen:** la den som kan hoste, hoste. Ellers fem slag mellom skulderbladene, så fem støt i magen, og ring 113.
      - **Allergisk sjokk:** adrenalinpenn på utsiden av låret, ring 113.
      - **Giftinformasjonen:** 22 59 13 00, hele døgnet.

      *Notat fra Linh:* Telefonnumrene henger ved siden av komfyren, ikke på kontoret. Ingen som brenner seg, har lyst til å gå til kontoret.`,
      { f: F.bilde("forstehjelp", { navn: true }), t: "Førstehjelp på kjøkkenet. Brann 110, politi 112, ambulanse 113.", stor: true }
    ], oppg: [
      { grad: 1, sp: "Hvor lenge skal du kjøle en brannskade?", svar: "Omtrent 20 minutter i temperert vann, rundt 20 grader." },
      { grad: 2, sp: "Det er torsdag. Bolognesen ble laget søndag og har stått i kjøleskapet siden. Kan du spise den?", svar: "Søndag til torsdag er fire dager, altså på grensen. Var den kjølt raskt og står kaldt, kan du varme den til den er rykende varm. Er du i tvil, kaster du den. Neste gang fryser du halvparten på søndag." },
      { grad: 3, sp: "Du skal steke kyllinglår og bake rotgrønnsaker i samme ovn. Hva gjør du med temperaturen og tiden?", svar: "Velg en temperatur imellom, omtrent 195–200 grader. Kyllingen trenger da litt kortere tid, rundt 40–45 minutter, og grønnsakene litt lengre. Sett dem inn samtidig, og mål kyllingen: 75 grader." },
      { grad: 4, sp: "Noen har frosset en kjøttrett på den siste dagen den var god, og tatt den opp etter to måneder. Hvor lenge kan den stå i kjøleskapet etter tining? Forklar.", svar: "Den bør spises samme dag. Fryseren stanser tiden for bakteriene, men skrur den ikke tilbake. Var maten fire dager gammel da den ble frosset, er den fire dager gammel når den er tint." }
    ] },

    { navn: "Bytt ut, og finn fram", km: "KM13635", inn: [
      `Nesten alle oppskrifter kan lages om. Men en råvare har ofte en *jobb* i retten, og det er jobben du må erstatte, ikke bare råvaren. Egg i en burger er lim. Egg i en kake er lim, luft og farge.`,
      { tab: [["Tåler ikke", "Bytt med", "Husk"], ["melk", "havre- eller soyadrikk, rapsolje", "soya er også et allergen"], ["egg som lim", "potetmel, mosede bønner, linfrø i vann", "1 ss knust linfrø + 3 ss vann per egg"], ["hvete, gluten", "ris, mais, potet, bokhvete, glutenfritt mel", "bygg og rug har også gluten"], ["nøtter", "solsikke- eller gresskarfrø", "les om pakka kan ha spor"], ["fisk", "bønner, egg, kylling", "fiskesaus og buljong"], ["sesam", "utelat tahini, litt mer olje", "sesam finnes på mange brød"]], t: "Vanlige bytter. Ved allergi: Les ingredienslista hver eneste gang." },
      { regel: "**Allergi:** immunforsvaret reagerer. Svært lite kan være farlig.\n\n**Cøliaki:** gluten skader tarmen. Alt må være glutenfritt, også redskapene.\n\n**Laktoseintoleranse:** for lite av enzymet som bryter ned melkesukker. Mange tåler litt, og vanlig gulost er nesten uten laktose.", navn: "Tre ting som ikke er det samme" },
      `### Lag den uten kjøtt
      Kjøtt gir protein, umami og noe å tygge på. Bytter du det ut, må du få tilbake alle tre. **Protein** får du fra bønner, linser, egg, ost eller tofu. **Umami** får du fra soyasaus, tomatpuré, sopp eller moden ost. **Tyggemotstand** får du ved å la halvparten av bønnene være hele, eller ved å steke noe til det får skorpe.

      ### Lag den billigere
      Bruk halvparten så mye av den dyreste råvaren, og dobbelt så mye av den billigste. Kjøp det som er i sesong. Kok bønner fra tørr vare når du har tid: Bløtlegg over natta, og la dem koke kraftig. Hell av bløtleggingsvannet. Røde kidneybønner må koke i minst en halv time, for rå bønner inneholder **lektin**, som gir kvalme og magesmerter. Hermetiske er ferdig kokt.`,
      `### En oppskrift til overs
      Denne fikk ikke plass i de førti dagene. Den krever ingen gjær, ingen elting og ikke noe hvetemel, og Linh har spist den opp før de andre rakk å smake, to ganger.`,
      kort({ tittel: "Frøknekkebrød uten hvete", porsjoner: 1, enhet: "stekebrett", tid: "1 t 15 min", ovn: "150 grader", bilde: F.mat("knekkebrod"), ting: [[2, "dl", "maismel, fint"], [1, "dl", "solsikkefrø"], [1, "dl", "linfrø"], [1, "dl", "gresskarkjerner"], [0.5, "ts", "salt"], [0.5, "dl", "rapsolje"], [2, "dl", "kokende vann"]], utstyr: ["bolle", "bakepapir", "stekebrett", "kjevle"], steg: ["Sett ovnen på 150 grader. Bland maismel, frø og salt i en bolle.", "Hell i olje og kokende vann. Rør, og la røren stå i 5 minutter. Linfrøene suger opp vann og blir til lim.", "Legg røren på bakepapir, legg et ark til oppå, og kjevle den så tynt du kan. Den skal dekke brettet.", "Trekk av det øverste arket. Rut opp med en kniv.", "Stek i omtrent en time, til de er helt tørre og lysegylne.", "Avkjøl på rist, og bryt dem fra hverandre."], tips: "Kjøp maismel som er merket glutenfritt når du baker til en med cøliaki." }),
      sjekk("Frøknekkebrød", "de er helt tørre i midten. Er de bøyelige når de er kalde, må de inn igjen i ti minutter.", "Bytt gresskarkjernene med sesamfrø hvis ingen er allergiske. Dryss havsalt eller revet ost over før steking.", "Faller de fra hverandre, var vannet ikke varmt nok, eller linfrøene fikk for kort tid."),
      `### Oppskriftene i boka
      Alle er laget til fire hvis det ikke står noe annet.`,
      { tab: [["Oppskrift", "Kapittel", "Øver på"], ["Kyllinglår med rotgrønnsaker", "1A", "å planlegge bakover"], ["Rød linsesuppe", "1B", "å gange opp, porsjonspris"], ["Stekt ris", "1C", "trygge rester"], ["Råkost med eple og kål", "1D", "kniv og rivjern"], ["Laks med poteter og brokkoli", "2A", "tre slags varme"], ["Grove rundstykker", "2B", "gjærdeig"], ["Grove kefirscones", "2C", "bakepulver"], ["Langpannepizza", "2C", "én deig, mye varme"], ["Tomatsaus", "3A", "å smake til"], ["Ovnsbakt tomatsuppe", "3B", "å velge råvarer"], ["Hummus", "3C", "å teste utgaver"]], t: "Kapittel 1 til 3" },
      { tab: [["Oppskrift", "Kapittel", "Øver på"], ["Nattgrøt med bær", "4A", "karbohydrat, fett, protein"], ["Bønnetaco", "4B", "tallerkenmodellen"], ["Granola i panne", "4C", "å lese en pakke"], ["Lun byggsalat", "5A", "norsk korn"], ["Fiskesuppe", "5B", "skånsom varme"], ["Fiskeburger av sei", "5B", "farse som binder"], ["Halvt om halvt-bolognese", "6A", "å bytte halvparten"], ["Pytt i panne", "6B", "restemat"], ["Fårikål", "7A", "bindevev og tid"], ["Fastelavnsboller", "7A", "søt gjærdeig"], ["Bidos", "7B", "kraft"], ["Gáhkku", "7B", "brød uten ovn"], ["Dal med tadka", "7C", "krydder i fett"], ["Pannebrød med kikertkrem", "7D", "mat alle kan dele"], ["Frøknekkebrød", "8C", "baking uten gluten"]], t: "Kapittel 4 til 8. Til sammen er det tjueseks." },
      `Har du lest så langt, har du nok merket at oppskriftene ligner på hverandre. Linsesuppe, dal og bolognese begynner alle med løk i olje. Rundstykker, pizza og boller er én deig med ulik fyll og form. Pannebrød, gáhkku og chapati er fettere. Når du ser familiene, trenger du ikke tjueseks oppskrifter lenger. Du trenger seks, og mot til å bytte ut litt.

      *Notat fra Yusuf:* Skriv i boka. Dette er en arbeidsbok nå. Den fineste kokeboka vi har hjemme, er den ingen lenger klarer å lese.

      *Notat fra Aslak:* Og vei dunken en gang i måneden. Ikke fordi noe er galt, men for å vite at det ikke er det.`
    ], oppg: [
      { grad: 2, sp: "Hvilken jobb har egg i en fiskeburger, og hva kan du bruke i stedet?", svar: "Egget er lim som holder farsen sammen. Du kan bruke litt mer potetmel, eller knust linfrø rørt ut i vann." },
      { grad: 3, sp: "Gjør bønnetacoen trygg for en som har både cøliaki og melkeallergi. Hva må du bytte, og hva må du sjekke?", svar: "Bytt tortillaene med maistortilla merket glutenfri, og yoghurten med mos av avokado eller et plantebasert alternativ uten melk (sjekk at også det er glutenfritt, for havre kan være blandet med hvete). Sjekk krydderblandinger, og bruk rene redskaper og ren panne." },
      { grad: 4, sp: "Lag en ukemeny for fire middager med oppskrifter fra boka. Restene fra én dag skal brukes en annen dag. Forklar hvordan.", svar: "For eksempel: mandag dal med ris (kok dobbelt så mye ris og kjøl den raskt), tirsdag stekt ris, onsdag bakt laks med poteter (kok ekstra), torsdag pytt i panne. Et godt svar passer på holdbarheten: Risen brukes dagen etter, potetene innen to–tre dager." },
      { grad: 5, sp: "Finn «familiene» i oppskriftene selv. Del de tjueseks inn i høyst seks grupper etter metode, ikke etter råvare, og gi hver gruppe et navn. Hvilken oppskrift var vanskeligst å plassere?", svar: "Ett forslag: supper og gryter som begynner med løk i olje, kjøtt som trekker lenge, deiger som heves, flate brød og kjeks, mat fra varm panne, og kaldt og rørt (hummus, råkost, nattgrøt). Vanskelige tilfeller er byggsalat, som både kokes og bakes, og tomatsuppe, som begynner i ovnen. At noen er vanskelige å plassere, er ikke en feil. Slik er det med de fleste familier." }
    ] }
  ],
  sam: ["1 ss = 3 ts = 15 ml. 1 dl = 100 ml, men veier ulikt for ulike varer.", "Faktor = antall du lager til, delt på antallet i oppskriften.", "75 °C i farse og kylling. Rester skal være rykende varme.", "Kjøl fra 60 til 10 grader på under to timer.", "Når du bytter en råvare, må du erstatte jobben den gjør.", "Seks familier av oppskrifter er nok til å lage det meste."] }
]);
}
