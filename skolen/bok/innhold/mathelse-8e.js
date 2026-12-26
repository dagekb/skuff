/* Mat og helse 8, kapittel 7 A–C: norsk mat, samisk mat, metoder fra Asia (uke 5, 1.–5. februar, og mandag 8. februar 2027).
   Datoer: samefolkets dag lørdag 6. februar (feires fredag 5.), fastelavnssøndag 7. februar, nytt år i Kina og Vietnam lørdag 6. februar og i Korea søndag 7. (nymåne 6. februar kl. 15.56 UTC, altså 00.56 den 7. i Seoul), ramadan ventes å begynne mandag 8. februar (nymånen avgjør).
   Samiske ord står slik de står i øvingsdelen, alltid med hvilket språk det er: bidos, gáhkku/gáhkko/gahkkoe, suovas, árran, duodji, gáffevuostá.
   Fårikål til 70: 70 : 4 = 17,5 · 1,5 kg = 26,25 kg kjøtt og like mye kål.
   Priser (oppdiktet) for dal til 68: porsjonspris 6 kr. Boller: 72 stk. = 3 satser à 24. */
{
const { S, ROD, GRONN, GUL, BLA, GRA, LYS, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kassa, kurve, plan, liggende, flytkort, sjekk, kort, lapper } = BOKER["mathelse-8"].v;

BOKER["mathelse-8"].mer.push(() => [
{ navn: "Mat og kultur", laer: ["hvorfor norsk mat ble som den ble, og hvor mye av den som kom utenfra", "hva samisk mat er i dag, og hvorfor den er ulik fra sted til sted", "metoder fra flere land i Asia, og hvordan fett bærer smak", "hva mat sier om hvem vi er, og hvordan alle kan sitte ved samme bord"],
  inn: [
    `Med ti dager igjen har 8A lært å lage nok mat. Nå vil de bestemme *hvilken*.

    Kalenderen hjelper. I løpet av tre dager i februar 2027 faller fire ting nesten oppå hverandre: samefolkets dag, fastelavn, nyttår etter månekalenderen i blant annet Kina, Vietnam og Korea, og begynnelsen på fastemåneden ramadan. Nymånen kommer like før midnatt i Kina. Da er klokka nesten ett i Korea, og det er blitt en ny dag. Derfor feirer de på hver sin dag akkurat dette året.`,
    { f: fig(620, 250, seri(5, i => R(4 + i * 123, 4, 118, 236, i > 0 && i < 4 ? "#fff" : "#f6efe1", 6, 2.2) + TX(63 + i * 123, 34, ["fredag", "lørdag", "søndag", "mandag", "fredag"][i], { s: 18, v: 500 }) + TX(63 + i * 123, 66, ["5.", "6.", "7.", "8.", "12."][i], { s: 28, v: 800, f: ROD })) + TX(63, 108, "bidos i\nkantina", { s: 18, v: 500 }) + TX(186, 100, "samefolkets\ndag", { s: 18, v: 700 }) + TX(186, 158, "nyttår i\nKina og\nVietnam", { s: 18, v: 500 }) + TX(309, 100, "fastelavn", { s: 18, v: 700 }) + TX(309, 134, "nyttår i\nKorea", { s: 18, v: 500 }) + inn(F.rett("boller"), 265, 168, 88, 68) + TX(432, 100, "ramadan\nventes å\nbegynne", { s: 18, v: 700 }) + inn(F.rett("dal"), 385, 164, 94, 72) + TX(555, 108, "dag 40", { s: 20, v: 800, f: ROD }), "Kalender for februar 2027. Fredag 5.: bidos i kantina. Lørdag 6.: samefolkets dag, og nyttår i Kina og Vietnam. Søndag 7.: fastelavn, og nyttår i Korea. Mandag 8.: ramadan ventes å begynne. Fredag 12.: dag 40."), t: "Februar 2027. Ramadan følger månen, så den første dagen er ikke helt sikker før nymånen er sett.", stor: true },
    `«Da lager vi noe fra hver», sier Yusuf.

    «Hvem bestemmer hva som er *fra* noen?» sier Linh.

    Det er et mye bedre spørsmål enn det høres ut som, og de kommer til å holde på med det helt til dag 40.`
  ],
  del: [
    { navn: "Den lange vinteren", ferd: ["mh8-norsk"], km: "KM13641", antall: 3, inn: [
      `Hva er mest norsk: fårikål, brødskive med brunost eller taco på fredag? Alle tre er på sitt vis norske, men de kom til på svært ulik tid. For å forstå hvorfor vi spiser som vi gjør, må vi begynne med et problem, og det problemet er **vinteren**.

      I mange hundre år vokste nesten all maten på noen korte sommermåneder. Det folk høstet, slaktet og fisket, måtte vare til neste sommer. Uten kjøleskap fantes det ett svar: å **konservere**. Du har allerede lært hva bakterier trenger. Konservering er å ta ett av de fire fra dem.`,
      { f: F.bilde("konservering", { navn: true }), t: "Hver metode tar noe fra bakteriene: vann, varme eller en surhet de trives i.", stor: true },
      { tab: [["Metode", "Hva den gjør", "Eksempel"], ["tørking", "fjerner vann", "tørrfisk, flatbrød"], ["salting", "binder vann", "spekemat, sild"], ["røyking", "tørker, og røyken hemmer bakterier", "røykelaks"], ["syrning", "gjør maten sur", "surmelk, surkål"], ["frysing", "gjør vannet til is", "blåbær"]], t: "Samme mål, fem veier" },
      `Derfor er så mye norsk tradisjonsmat tørr, salt, røykt eller sur. Den ble til av nødvendighet, og så ble folk glade i den. I dag har vi kjøleskap og kunne latt være. Vi gjør det likevel.

      **Stabburet** var kjøleskap, fryser og bankkonto på en gang. Det sto på stolper, og trappa var løs, med et gap mellom det øverste trinnet og døra. Gapet var ikke en feil. Det var for musene.`,
      { f: F.bilde("stabbur", { navn: true }), t: "Et stabbur er gjennomtenkt helt ned til trappa", stor: true },
      `### Naturen skrev menyen
      Langs kysten var det fisk og sild. På Vestlandet gikk sauene ute, og jula fikk **pinnekjøtt**. I kornbygdene på Østlandet hadde folk griser, og der ble det **ribbe**. **Tørrfisk** fra nord har blitt tørket av kald vind og solgt til Europa siden vikingtida. Den er fremdeles en stor eksportvare.

      Legg merke til at ingen av disse rettene ble *funnet opp*. De er det som skjer når folk som kan faget sitt, må klare seg med det som finnes.`,
      `### Det «ekte norske» kom utenfra
      Poteten er fra Sør-Amerika og kom til Norge på 1700-tallet. Mange var skeptiske. Noen generasjoner senere kunne ingen tenke seg middag uten. Kaffen kom fra Afrika, og kanelen i bollene fra Asia. Gjærbrød ble vanlig rundt 1900. Frossenpizza kom i 1980, og i 2023 spiste rundt 13 prosent av oss taco hver fredag.

      Det som er nytt for én generasjon, er tradisjon for den neste. Besteforeldrene dine har spist retter som *deres* besteforeldre syntes var rare.`,
      { f: F.tidslinje([[1900, "Gjærbrød blir vanlig"], [1980, "Frossenpizza"]], { perioder: [[1750, 1810, "Poteten blir vanlig"], [1930, 1940, "Oslofrokosten"]] }), t: "Noen ganger maten forandret seg. Oslofrokosten var gratis skolemat i Oslo: melk, grovt brød, ost og frukt.", stor: true },
      `Hva er det som endrer matvanene? **Teknologi**, som komfyren og fryseren. **Råd og lover**. **Penger**. **Handel**. Og **mennesker som flytter**. Folk som har kommet til Norge, har tatt med seg retter som nå er hverdagsmat for mange. Nordmenn som reiste til Amerika, tok med seg lefsa, og der spises den ennå.

      Norge har dessuten hatt flere matkulturer hele tida. Samisk, kvensk, skogfinsk og romani/taternes matkultur er alle en del av historien. *Motti* er en skogfinsk rett av havremel, og kaffeost brukes i både kvensk og samisk tradisjon.`,
      `### Onsdag: fårikål
      Oppskriften kommer fra faren til Linh. Han lager den den første dagen det er frost, hvert år, og har gjort det siden før Linh ble født. Noen strør hvetemel mellom lagene. Det gjør ikke han, av grunner du kan gjette.

      Fårikål ble kåret til Norges nasjonalrett i 1972, og på nytt i 2014. Den har fire råvarer og én hemmelighet: tid. Seigt kjøtt har mye bindevev, og på to timer blir det til gelatin. Gryta begynner å koke klokka 09.00 og passer seg selv til matpausen.`,
      { f: plan([["Kål og kjøtt", 510, 535, "a", "skjær"], ["Gryta", [535, 540, "a", ""], [540, 685, "p", "småkoker"]], ["Poteter", [625, 650, "a", "vask"], [660, 685, "p", "koker"]], ["Servering", 690, 715, "a", ""]], 500, 720, 40, "Tidsplan for fårikål. Klokka 8.30 til 8.55 skjæres kål og kjøtt. Gryta småkoker fra 9.00 til 11.25. Potetene koker fra 11.00. Servering 11.30.", 690), t: "To timer og tjuefem minutter der ingen trenger å gjøre noe med gryta", stor: true },
      kort({ tittel: "Fårikål", porsjoner: 4, tid: "2 t 45 min", bilde: F.rett("farikal"), ting: [[1.5, "kg", "lammekjøtt med bein (fårikålkjøtt)"], [1.5, "kg", "hodekål"], [4, "ts", "hel svart pepper"], [2, "ts", "salt"], [3, "dl", "vann"], [1, "kg", "poteter"]], utstyr: ["stor gryte med lokk", "kokkekniv"], steg: ["Del kålen i båter. La stilken sitte i, så holder båtene sammen.", "Legg kjøtt og kål lagvis i gryta, med det feteste kjøttet nederst. Dryss salt og pepper mellom lagene.", "Hell på vannet, kok opp, og legg på lokk.", "La det småkoke i 2–2,5 timer. Retten er ferdig når kjøttet løsner fra beinet.", "Kok potetene de siste 25 minuttene.", "Server rykende varmt på varme tallerkener."], tips: "Hvorfor så lenge? Seigt kjøtt har bindevev som må bli til gelatin. Uten kjøtt: Bruk kål, rotgrønnsaker og hvite bønner, og kok i 40 minutter." }),
      sjekk("Fårikål", "kjøttet slipper beinet når du drar forsiktig i det.", "Den er bedre på dag to. Kjøl den raskt i flate bokser, og fjern det hvite fettet på toppen hvis du vil ha den mindre feit. Til en med cøliaki: ikke strø mel mellom lagene.", "Er kjøttet seigt, er det ikke stekt for lenge, men kokt for *kort*. Gi det en halvtime til. Er det svidd i bunnen, var varmen for høy."),
      `Torsdag er det fiskegrateng, og én bolle til hver. Fastelavnssøndag er siste søndag før den kristne fastetiden, og før i tiden brukte folk opp det fete og gode før den begynte. Skolens regler sier at søte bakevarer er for spesielle anledninger. Én gang i året er en anledning.`,
      kort({ tittel: "Fastelavnsboller", porsjoner: 24, enhet: "boller", tid: "2 timer", ovn: "225 grader", bilde: F.rett("boller"), ting: [[1, "kg", "hvetemel"], [6, "dl", "melk"], [150, "g", "smør"], [1.5, "dl", "sukker"], [1, "pk.", "tørrgjær"], [2, "ts", "malt kardemomme"], [0.5, "ts", "salt"], "Til å fylle med", [5, "dl", "kremfløte"], [2, "dl", "syltetøy"], [1, "ss", "melis"]], utstyr: ["bakebolle", "kasserolle", "stekebrett", "visp", "sil"], steg: ["Smelt smøret, og ha i melka. Blandingen skal være lunken, som en varm hånd.", "Bland mel, sukker, gjær, kardemomme og salt. Hell i væsken.", "Elt i 10 minutter, til deigen er glatt og slipper bollen.", "La den heve under et klede i 45–60 minutter, til den er dobbelt så stor.", "Del i 24, og trill boller. La dem etterheve på brettet i 20–30 minutter.", "Stek midt i ovnen i 6–10 minutter, til de er gylne. Avkjøl dem helt på rist.", "Skjær av et lokk. Fyll med syltetøy og pisket krem, legg på lokket og sikt over melis."], tips: "Fyll dem like før servering. Krem må stå kaldt. Hveteboller og fastelavnsboller er samme deig. Uten melk: havredrikk, plantemargarin og en plantekrem som kan piskes." })
    ], oppg: [
      { grad: 4, sp: "Fårikåloppskriften er til fire. Kantina lager 70 porsjoner. Regn ut hvor mye kjøtt, kål og pepper de trenger etter oppskriften. Hvorfor bør de likevel ikke ha i like mye vann per porsjon?", svar: "70 : 4 = 17,5. Kjøtt: 17,5 · 1,5 = 26,25 kg. Kål: det samme. Pepper: 17,5 · 4 = 70 ts, som er 3,5 dl. (Mange ville begynt med mindre og smakt.) (Kantina serverte en mindre porsjon og brukte omtrent halvparten så mye kjøtt.) Vann: I en stor gryte fordamper det mindre i forhold til mengden, og kålen slipper mye vann selv." },
      { grad: 5, sp: "Noen sier: «Taco på fredag er ikke norsk mat.» Andre sier: «Da er ikke poteter det heller.» Diskuter. Hva må til før en rett kan kalles norsk?", svar: "Et godt svar foreslår et kjennetegn og prøver det på flere retter: hvor råvarene kommer fra, hvor gammel retten er, hvor mange som lager den, eller om den har fått en egen form her. Den norske fredagstacoen er for eksempel ganske ulik meksikansk taco. Med streng målestokk forsvinner både potet, kaffe og kanelboller. Med løs målestokk blir nesten alt norsk. Det er lov å konkludere med at grensen flytter seg." }
    ] },

    { navn: "Bidos på fredag", ferd: ["mh8-samisk"], km: "KM13641", antall: 3, inn: [
      `«Aslak kan ta fredagen», sier noen. «Du har vel rein?»

      Aslak ser opp fra oppvasken. «Vi har en båt», sier han.

      Det blir litt stille, og så ler de, og så begynner det å bli interessant.

      Bestemoren til Aslak er **sjøsamisk**, fra Varanger i Øst-Finnmark. Familien har levd av fiske og en liten gård ved fjorden så langt noen kan huske. De har aldri eid en eneste rein. Reinkjøttet fikk de av slekt på vidda, i bytte mot tørrfisk. Slik har kyst og innland byttet mat med hverandre i mange hundre år.`,
      `### Ikke én matkultur, men flere
      De fleste samer driver ikke med reindrift. De bor i byer og bygder over hele landet og er lærere, elektrikere og elever i åttende klasse. Og maten er ulik fra sted til sted, fordi naturen er det.`,
      { tab: [["Område", "Mat som har vært viktig"], ["ved fjordene (sjøsamisk)", "sei, torsk, kveite, melk og sau"], ["på vidda", "rein, fisk fra vann og elver, multer"], ["lulesamisk", "fisk, bær, rein og mat fra småbruk"], ["sørsamisk", "rein, og planter som kvann og syre"], ["østsamisk", "laks, ferskvannsfisk og rein"]], t: "En grov oversikt. Naboer har alltid lært av hverandre. Kvann ligner på svært giftige planter, så den plukker du aldri på egen hånd." },
      `Mange retter er felles med norsk, kvensk og finsk mat. Det er sjelden riktig å si at en rett *bare* tilhører ett folk.`,
      { f: F.bilde("samiskmat", { navn: true }), t: "Reinkjøtt til tørk om vårvinteren. En *luovvi* er et stillas som holder mat og utstyr oppe fra bakken.", stor: true },
      `### Hele dyret
      I reindriften brukes hele dyret. Kjøtt, innmat, blod, margbein og skinn blir til mat, klær og **duodji**, som er nordsamisk for håndverk. Det er respekt for dyret, og det gir nesten ikke svinn. Klassen kjenner igjen tanken fra forrige uke.`,
      { f: F.bilde("reinvei", { navn: true }), t: "Fra vidda til måltidet", stor: true },
      `**Tørking** og **røyking** er viktige metoder. Seint på vinteren er lufta kald og tørr, og da tørker kjøttet før bakteriene får tak. **Suovas** (nordsamisk) er saltet reinkjøtt som røykes noen timer over åpen ild, og så skjæres tynt og stekes.

      Rundt **árran** (nordsamisk), ildstedet, lages maten og fortelles historiene. Å by på kaffe er gjestfrihet: Man setter seg, og man har god tid. I koppen kan det ligge **gáffevuostá** (nordsamisk), en mild kaffeost som knirker mellom tennene og ikke smelter. I dag finner du samisk mat hjemme, på hytta, på restaurant og i butikken, og hos kokker som lager nye retter av kjente råvarer.`,
      `### En brødfamilie
      **Gáhkku** (nordsamisk), **gáhkko** (lulesamisk) eller **gahkkoe** (sørsamisk) er et mykt, flatt brød som stekes i tørr panne, på en stein eller ved bålet. Det trenger ingen ovn. Slike brød finnes over store deler av verden, fordi de løser det samme problemet: Hvordan får du brød når du ikke har bakerovn?`,
      { tab: [["Brød", "Mel", "Heves?", "Stekes"], ["gáhkku", "hvete, ofte noe grovt", "i dag ofte med gjær", "panne, stein, bål"], ["lefse", "hvete, rug eller potet", "sjelden", "takke"], ["chapati", "sammalt hvete", "nei", "tørr panne"], ["tortilla", "mais eller hvete", "nei", "tørr plate"]], t: "Fire flate brød fra tre verdensdeler" },
      { f: F.bilde("gahkkusteg", { navn: true }), t: "Gáhkku, steg for steg", stor: true },
      `### Det noen lot være å si
      Aslak ringer bestemor for å spørre om bidos. Hun forklarer. Så sier hun: «Da jeg gikk på skolen, sa vi ikke at vi var samer. Vi sa at vi var fra Varanger.»

      Fra midten av 1800-tallet og langt ut på 1900-tallet førte den norske staten en politikk som skulle få samer, kvener og skogfinner til å gi fra seg språket og kulturen sin. Den kalles **fornorsking**. Barn fikk ikke bruke morsmålet sitt på skolen, og mange familier sluttet å snakke om hvem de var. I 2024 beklaget Stortinget dette offisielt.

      Maten gikk det ofte bedre med. Den sto på komfyren hver dag, og ingen skrev den ned som noe spesielt. Derfor er en oppskrift noen ganger mer enn en oppskrift.`,
      `**Bidos** er en suppe med reinkjøtt, potet og gulrot. Mange samer lager den til bryllup, konfirmasjon og 6. februar. Kjøttet trekker lenge på svak varme, og krafta får all smaken sin derfra. Hver familie har sin måte, og alle andres er litt feil.`,
      kort({ tittel: "Bidos", porsjoner: 4, tid: "1 t 45 min", bilde: F.rett("bidos"), ting: [[500, "g", "reinkjøtt til gryte, i terninger"], [1, "l", "vann"], [1, "ts", "salt"], [4, "", "poteter"], [2, "", "gulrøtter"], [1, "", "løk"]], utstyr: ["gryte med lokk", "øse", "skreller"], steg: ["Ha kjøttet i kaldt vann med salt. Kok sakte opp, og skum av med øsa.", "Legg på lokk, og la det trekke på svak varme i 1 til 1,5 time, til kjøttet er mørt.", "Skjær løk, potet og gulrot i biter på 2 cm.", "Ha dem i gryta, og la alt småkoke i 20 minutter. Noen av potetene koker litt ut og gjør suppa tykkere.", "Smak til med salt. Server med gáhkku."], tips: "Finner du ikke reinkjøtt, kan du bruke storfekjøtt til gryte (høyrygg). Da er det en gryte etter samme metode, men smaken blir en annen." }),
      sjekk("Bidos", "du kan dele kjøttet med en skje, og krafta er klar og brun.", "Noen jevner suppa, andre lar potetene gjøre det. Kraft av margbein gir mer smak.", "Er krafta grå og uklar, kokte den for hardt i begynnelsen. Den smaker likevel godt."),
      kort({ tittel: "Gáhkku", porsjoner: 15, enhet: "brød", tid: "1 t 15 min", bilde: F.mat("flatbrod"), ting: [[5, "dl", "melk"], [50, "g", "smør"], [25, "g", "fersk gjær (en halv pakke)"], [1, "ss", "sirup"], [325, "g", "hvetemel"], [325, "g", "sammalt hvete, fint"], [0.5, "ts", "salt"], [1, "ts", "malt anis, hvis du vil"]], utstyr: ["bakebolle", "kjevle", "tung stekepanne", "klede"], steg: ["Smelt smøret, og ha i melka. Væsken skal være lunken. Løs opp gjæren i den.", "Ha i sirup, salt, anis og mel. Elt i 5–8 minutter til en myk deig.", "La den heve under et klede i 40 minutter.", "Del i 15, og trykk eller kjevle ut runde brød, omtrent 1 cm tykke. Prikk dem med en gaffel.", "Stek dem i tørr panne på middels varme, 2–3 minutter på hver side.", "Pakk dem i et klede, så holder de seg myke."], tips: "Du kan også steke dem på 200 grader i 10–12 minutter. Uten melk: vann og rapsolje." }),
      sjekk("Gáhkku", "de har brune flekker på begge sider og er tørre og luftige når du river dem over.", "Stek dem på en flat stein ved bålet. Spis dem med smør, brunost eller til suppe.", "Er de rå inni og brente utenpå, var panna for varm. Skru ned, og la de neste få lenger tid.")
    ], oppg: [
      { grad: 2, sp: "Hvorfor er samisk mat ulik ved kysten og på vidda? Nevn to matvarer fra hvert sted.", svar: "Fordi naturen er ulik, og folk har brukt det som finnes der de bor. Ved fjordene: for eksempel sei, torsk, kveite, melk og sau. På vidda: rein, fisk fra vann og elver, og multer. Folk har også byttet varer med hverandre." },
      { grad: 4, sp: "Sammenlign bidos med fårikål: råvarer, metode og anledning. Finn to likheter og to forskjeller.", svar: "Likt: Begge har få råvarer, og seigt kjøtt får lang tid på svak varme så bindevevet blir til gelatin. Begge er festmat for mange. Ulikt: rein og rotgrønnsaker mot lam og kål; bidos er en suppe der potetene kokes med, fårikål dampkoker lagvis i lite vann. Fårikål er mest høstmat, bidos er vanlig 6. februar og i bryllup." },
      { grad: 5, sp: "En lærebok fra 1960-årene skriver: «Samene lever av rein og bor i telt.» Skriv om setningen slik at den blir riktig i dag, og forklar hva som var galt med den.", svar: "For eksempel: «Noen samer driver med reindrift, men de fleste har andre yrker og bor i hus i byer og bygder.» Feilen er at den gjør noe som gjelder noen få, til en regel om et helt folk. Den overser sjøsamer og andre som aldri har drevet med rein. Lávvu brukes fortsatt på tur og av mange i reindriften, men ikke som vanlig bolig." }
    ] },

    { navn: "Krydder i varmt fett", ferd: ["mh8-asia"], km: "KM13641", antall: 3, inn: [
      `«Linh kan ta mandagen», sier noen. «Noe … asiatisk?»

      Linh legger ned kniven. «Jeg er født på sykehuset her borte», sier Linh. «Jeg lager god fårikål.» Så tenker hun seg om. «Men foreldrene til mamma er fra Vietnam. Jeg kan lage *bún*, hvis noen skaffer meg fiskesaus. Hva kan du lage?»

      Den som spurte, kan lage toast.

      «Asiatisk mat» er ikke én ting. I Asia bor det over halvparten av alle mennesker, og maten i Nepal og i Japan er like ulik som maten i Norge og i Italia. Det er mer nyttig å spørre: Hvilke råvarer har de der, og hvilke metoder passer til dem?`,
      { f: F.kart("asia", { farg: { IN: "oransje", CN: "rod", JP: "lilla", VN: "gronn", TH: "bla", KR: "rosa" }, navn: ["IN", "CN", "JP", "VN", "TH", "KR"], alt: "Kart over Asia med seks land merket: India, Kina, Japan, Vietnam, Thailand og Sør-Korea" }), t: "Seks av landene kapitlet nevner", stor: true },
      `### Klimaet velger kornet
      **Ris** trives der det er varmt og vått. Lenger nord og i tørrere områder vokser hvete bedre. Derfor er nudler og dampede boller av hvete vanlige nord i Kina, og ris i sør. Nord i India er **chapati** hverdagsbrød. I sør er det mer ris. Det er akkurat samme historie som pinnekjøtt og ribbe, bare i en større målestokk.`,
      { f: F.bilde("risvei", { navn: true }), t: "Fra rismark til bolle", stor: true },
      `### Tre metoder
      **Wok** er en kinesisk panne med rund bunn. Bunnen blir svært varm, og maten er i stadig bevegelse. Alt er skåret tynt på forhånd, så selve stekingen tar noen minutter. En vanlig forklaring er at metoden sparte brensel.

      **Damping** i kurver over kokende vann gir saftige deigputer og fisk uten fett, og maten mister mindre til vannet.

      **Gjæring** gir både holdbarhet og umami. Soyasaus, miso og fiskesaus har hver sin historie, men samme idé: Salt holder farlige bakterier unna, mens gode mikrober og enzymer bryter ned protein til smak. **Kimchi** er grønnsaker gjæret med melkesyre. Slik kunne folk i Korea spise grønt hele vinteren.`,
      { tab: [["Problem", "En løsning i Asia", "En løsning i Norge"], ["grønt om vinteren", "kimchi", "surkål"], ["dyr brensel", "wok, rask steking", "høykasse"], ["fisk som skal vare", "fiskesaus", "tørrfisk, rakfisk"], ["mat til mange av lite", "ris med tilbehør", "suppe med flatbrød"]], t: "Samme problem, ulike svar. I en høykasse koker maten seg ferdig på varmen den har." },
      `Her tar Hedda fram et glass fra sekken og setter det på bordet. Det er kimchi. «Onkel lærte det i Seoul», sier Hedda. «Jeg har den på brødskiva.» Den som bare hadde laget en frossenpizza, har altså stått med hendene i kinakål og chili hver høst siden tredje klasse. «Ingen spurte om jeg hadde *gjæret* noe», sier Hedda.`,
      `### Krydder som endret verden
      Svart pepper, kanel og nellik ble en gang fraktet fra Sør- og Sørøst-Asia over land og hav til Europa og solgt for svært høye priser. Jakten på en sjøvei til krydderet er en av grunnene til at europeere begynte å seile så langt. Det førte til handel, og også til krig og kolonier.`,
      { f: F.bilde("krydderveien", { navn: true }), t: "Veiene krydderet tok", stor: true },
      `### Hvorfor fett?
      Mange aromastoffer løser seg i **fett** og ikke i vann. Drysser du spisskummen i en gryte med linser, blir mye av smaken værende inne i frøet. Steker du de samme frøene i varm olje først, går aromaen over i oljen, og oljen legger seg rundt hver eneste linse. I Sør-Asia steker mange kokker derfor hele krydder i fett og heller det over retten helt til slutt. Metoden kalles blant annet **tadka**.`,
      { f: fig(620, 214, [["i vannet", "#dbe9f2", 0], ["i varm olje først", "#fdf1c9", 1]].map(([t, f, god], k) => { const x = 14 + k * 312; return P(`M${x} 34H${x + 280}L${x + 262} 160Q${x + 140} 176 ${x + 18} 160Z`, f, 2.6) + seri(9, i => E(x + 46 + (i % 5) * 46 + (i > 4 ? 22 : 0), 84 + (i > 4 ? 44 : 0), 9, 4, "#7a5a34", 1.4)) + seri(god ? 34 : 7, i => C(x + 30 + (i * 53) % 222, 52 + (i * 37) % 100, 3.2, ROD, 0)) + TX(x + 140, 202, t, { s: 20 }); }).join(""), "To gryter med spisskummenfrø. I vannet ligger det meste av aromaen igjen i frøene. I varm olje har aromaen spredt seg i hele gryta."), t: "Like mange frø. De røde prikkene er aroma som har kommet ut.", stor: true },
      kort({ tittel: "Dal med tadka", porsjoner: 4, tid: "35 min", bilde: F.rett("dal"), ting: [[3, "dl", "røde linser"], [8, "dl", "vann"], [1, "ts", "gurkemeie"], [1, "ts", "salt"], [1, "boks", "hakkede tomater (400 g)"], [3, "dl", "ris"], "Tadka", [2, "ss", "rapsolje eller ghee"], [2, "ts", "hel spisskummen"], [1, "", "løk"], [3, "", "fedd hvitløk"], [1, "ss", "revet ingefær"], [1, "ts", "garam masala"], [1, "", "lime"]], utstyr: ["kasserolle til linsene", "kasserolle til risen", "liten stekepanne", "sil"], steg: ["Skyll linsene til vannet er nesten klart. Kok dem med vann og gurkemeie i 15 minutter. Skum av.", "Kok risen i 6 dl vann under lokk i omtrent 20 minutter.", "Ha tomat og salt i linsene, og småkok i 10 minutter til. Rør ofte mot slutten.", "Varm oljen. Ha i spisskummen, og vent til den bruser og dufter, omtrent 30 sekunder. Blir den svart, må du begynne på nytt.", "Ha i finhakket løk, og stek den gyllen. Ha i hvitløk og ingefær det siste minuttet, og rør inn garam masala.", "Hell alt over linsene. Smak til med lime og salt."], tips: "Hold ansiktet unna når krydderet går i oljen. Spisskummen er ikke det samme som karve, selv om frøene ligner." }),
      sjekk("Dal", "linsene er kokt ut, og det freser når tadkaen treffer gryta.", "Rør inn spinat til slutt, eller bruk kokosmelk i stedet for halvparten av vannet. Server med chapati i stedet for ris. Uten ghee er retten vegansk.", "Smaker den flatt, mangler det nesten alltid lime eller salt. Smaker den bittert, ble krydderet brent.")
    ], oppg: [
      { grad: 4, sp: "Finn en norsk rett eller vane der fett bærer smaken på samme måte som i tadka. Forklar.", svar: "For eksempel brunet smør med sitron eller persille over kokt torsk, løk stekt i smør til kjøttkaker, sprøstekt bacon og fettet fra den over klippfisk, eller kanel og sukker i smøret på en kanelbolle. I alle løses aromaen i fettet, og fettet fordeler den." },
      { grad: 5, sp: "Klassekameraten ba Linh lage «noe asiatisk». Mente klassekameraten noe vondt? Hva var likevel uheldig? Skriv om spørsmålet slik at det blir et godt spørsmål.", svar: "Trolig ikke. Men spørsmålet bygger på en gjetning ut fra navn eller utseende, og «asiatisk» er et altfor stort ord. Linh måtte svare for en hel verdensdel. Bedre: «Er det noen her som har en rett de gjerne vil lage?» til hele klassen, eller «Hva pleier dere å spise hjemme hos deg?» som et vanlig spørsmål til en venn, og ikke bare til den ene." }
    ] },

    { navn: "Ingen kan gjette deg", ferd: ["mh8-identitet"], km: "KM13642", antall: 3, inn: [
      `Linhs spørsmål henger fremdeles i lufta: Hvem bestemmer hva som er *fra* noen?

      Tirsdag 9. februar prøver de noe. Alle på kjøkkenet skriver en lapp uten navn: **én rett som er din.** Kanskje lager bare én person den helt riktig. Kanskje spiser dere den alltid på samme dag. Så skal de andre gjette hvem som skrev hva.`,
      { f: lapper(["Fårikål. Pappas.\nFørste dag med\nfrost.", "Sei med løk.\nIkke hyse. Sei.", "Kimchi på\ngrov skive.", "Rundstykker fra\nToten, etter\noldemor.", "Injera med linser.\nBarnebarna har en\nbestemor til.", "Kald pizza til\nfrokost på hytta."]), t: "Seks lapper. Prøv selv før du leser videre.", stor: true },
      `De gjetter seks ganger og treffer én.

      Rundstykkene fra Toten er Yusufs. Faren til Yusuf er derfra, og oppskriften står med løkkeskrift på et ark så fettete at det er gjennomsiktig. Injera er Rigmors: Datteren er gift med en mann fra Eritrea, og hver annen søndag sitter de tolv rundt ett fat. Fårikålen er Linhs, kimchien er Heddas, og seien trenger ingen forklaring.

      Den kalde pizzaen er også Heddas. Hedda skrev to.`,
      `### Hvem er jeg?
      **Identitet** er svaret på spørsmålet «hvem er jeg?», og mat er en av måtene vi viser det på. Den kan fortelle om familie, sted, tro, verdier, venner og hvor du har bodd. De fleste har *flere* identiteter på en gang. En og samme person kan elske brunost, momo og pizza, og feire både jul og id med vennene sine. Derfor kan ingen gjette hva du spiser ut fra navnet ditt. Det er det bare du som vet.`,
      `### Regler ingen har sagt høyt
      **Bordskikk** er regler vi sjelden tenker på før vi møter andre. Noen steder spiser man med kniv og gaffel, andre steder med pinner, og mange steder med høyre hånd. Ingen måte er finere enn en annen. Alle har regler for hva som er høflig, og alle synes at sine egne er de naturlige.`,
      { f: F.bilde("bordskikk", { navn: true }), t: "Ulike måter å spise på, alle med sine egne regler", stor: true },
      `### Tro på tallerkenen
      Tro kan gi regler for maten. Mange muslimer spiser **halal**, som blant annet betyr at de ikke spiser svin. Mange jøder spiser **kosher**, uten svin og skalldyr, og med kjøtt og melk hver for seg. Mange hinduer spiser ikke storfe, og noen kristne faster før påske. Andre lar være å spise kjøtt fordi de mener det er riktig, uten at det handler om tro.

      Folk følger reglene ulikt, også innenfor samme familie. Den eneste som vet hva en person spiser, er personen selv. Spør vennlig, og spør alle: «Er det noe du ikke spiser?»

      Høytider er fulle av mat med mening. Usyret brød i den jødiske høytiden *pesach* minner om et folk som måtte dra i hast. Dadler avslutter dagens faste i ramadan. Lysene i den hinduiske festen *divali* og julelysene handler begge om lyset som vinner over mørket.`,
      { f: F.bilde("hoytidsmat", { navn: true }), t: "Mat til høytid og fest. Folk feirer på ulike måter.", stor: true },
      `### Smaksprøven
      Ramadan har begynt, og Yusuf faster: ingen mat og ingen drikke fra daggry til solnedgang. Det er også den uka det er Yusufs tur til å ha vakt på kjøkkenet.

      Mange muslimer faster i ramadan, men ikke alle. Barn, syke, gravide og folk på reise trenger ikke. Noen på Yusufs alder faster hele måneden, noen faster et par dager, og noen begynner når de er eldre. Det avgjør de sammen med familien.

      «Skal du ikke bytte vakt?» sier Hedda.

      «Hvorfor det?» sier Yusuf, og bøyer seg over gryta. «Nesa mi faster ikke. Mer syre. Du må smake for meg.»

      Hedda smaker. Det mangler sitron.

      Så tar Linh opp noe praktisk. Åtte elever som faster, har ikke skrevet seg på lista denne uka. De får ingen lunsj, men de er like sultne klokka fem. Klassen gjør en liten endring: Den som vil, kan få lunsjen i en boks, kjølt raskt og satt i kjøleskapet, og ta den med hjem til **iftar**, måltidet etter solnedgang. På boksen står det: *Hold den kald. Varm til den er rykende varm.* Seks av de åtte står på lista samme ettermiddag.`,
      `### Alle ved samme bord
      Mat kan samle. Den kan også stenge ute. Når noen rynker på nesa av en matpakke, sier de egentlig noe om den som har med seg maten. Og hvis alt på festen er noe *én* ikke kan spise, blir den ene sittende med et glass vann og si at det går helt fint.

      En god vert tenker derfor ikke «hva kan den ene spise i stedet?», men: **Hvordan kan alle spise det samme?**`,
      kort({ tittel: "Pannebrød til deling med kikertkrem", porsjoner: 4, enhet: "personer", tid: "50 min", bilde: F.rett("hummus"), ting: [[4.5, "dl", "hvetemel"], [4.5, "dl", "sammalt hvetemel, fint"], [1, "ts", "salt"], [3.5, "dl", "lunkent vann"], "Kikertkrem", [2, "bokser", "kikerter (à 400 g)"], [0.5, "dl", "rapsolje"], [1, "", "sitron, saften"], [1, "", "fedd hvitløk"], [0.5, "ts", "salt"], "På bordet", [600, "g", "grønnsaker i staver eller terninger"]], utstyr: ["bakebolle", "kjevle", "stekepanne", "stavmikser"], steg: ["Rør sammen mel, salt og vann, og elt i 5 minutter. La deigen hvile under et klede i 20 minutter.", "Hell av kikertene, men spar 1 dl av vannet. Kjør dem glatte med olje, sitron, hvitløk og salt. Spe med kikertvann til kremen er myk.", "Del deigen i 8, og kjevle hver bit ut til 2–3 mm.", "Stek dem i tørr, varm panne i 1–2 minutter på hver side, til de har brune flekker.", "Legg brødene i et klede, så de holder seg myke. Sett alt midt på bordet."], tips: "Retten er uten kjøtt, melk, egg, nøtter og sesam. Har noen cøliaki, lager du brød av glutenfritt mel først, med rene redskaper." }),
      sjekk("Pannebrød", "de buler litt i panna og har mørke flekker, men er fortsatt bøyelige.", "Sett fram skåler med bakte grønnsaker, urter, egg eller rester, og la alle fylle sitt eget.", "Er de harde som kjeks, sto de for lenge på for svak varme. Høyere varme og kortere tid."),
      { tab: [["I stedet for", "Prøv"], ["en rett til alle og en egen til én", "en grunnrett alle kan spise, og tilbehør ved siden av"], ["«Du kan jo plukke det av»", "kjøtt, ost og nøtter i egne skåler"], ["å spørre den ene foran alle", "å spørre alle på forhånd"], ["«Bare smak!»", "la maten stå, og la folk være i fred"]], t: "Fire grep fra 8A" },
      { gjor: `Velg en rett som betyr noe for deg, eller for noen du kjenner. Spør den som lager den, og skriv tre setninger: Hvem lager den? Når? Hva hadde vært borte hvis retten forsvant?

      Lag den så sammen med vedkommende, og skriv ned målene mens dere holder på. De fleste gode oppskrifter finnes bare i ett hode.`, navn: "Skriv den ned" }
    ], oppg: [
      { grad: 4, sp: "Du skal lage mat til ti. Én har cøliaki, én er vegetarianer, én spiser halal, og én er allergisk mot nøtter. Finn en rett der alle kan spise det samme, og forklar hva du må passe på.", svar: "For eksempel bønnetaco med maistortilla, dal med ris, eller bakte poteter med mange fyll. Pass på: rene redskaper og glutenfrie varer hele veien (også krydderblandinger), ingen nøtter i nærheten, og ingen kjøttkraft. Kjøtt kan settes i en egen skål for dem som vil, og da halalkjøtt. Spør dem på forhånd, og vis dem ingredienslistene." },
      { grad: 5, sp: "Kantina ga dem som faster, en boks til iftar. Noen kan mene at det er urettferdig, eller at skolen ikke skal blande seg i tro. Hva ville du svart? Finn et prinsipp som også gjelder for andre enn dem som faster.", svar: "Et godt svar finner en regel som er lik for alle, for eksempel: «Alle som har bestilt lunsj, kan få den i en boks og spise den når det passer.» Da kan også den som skal til tannlegen, eller som er på trening, bruke ordningen. Skolen tar da ikke stilling til tro, men gir samme tilbud til alle. Det er også greit å mene at skolen skal være forsiktig, så lenge begrunnelsen gjelder alle likt." }
    ] },

    { navn: "Dag 40", km: "KM13642", inn: [
      `Torsdag 11. februar, etter skoletid, sitter de rundt benken med kassaboka. Niende trinn har vært på leirskole hele uka, og de har laget 56 porsjoner om dagen.`,
      kassa(6),
      kassa(7),
      `Minus 200 kroner. Én dag igjen.

      «Vi er ikke i mål», sier Hedda.

      «Nesten», sier Yusuf.

      «Nesten er et minus», sier Hedda.

      En dag med lista gir omtrent tre hundre, så det skulle holde. Men fredag er ikke en vanlig dag. Niende er hjemme igjen, det er siste dag før ferien, og de har bestemt seg for å lage den maten de *vil* lage, ikke den billigste. Linh skriver menyen.`,
      { les: "Dag 40, fredag 12. februar", av: "Oppdiktet meny", tekst: `**Ett langbord, fire gryter og et brød.** Gymsalen, klokka 11.30.

      Fårikål etter en pappa. *Uten mel.*

      Dal med tadka og ris. *Vegansk, uten gluten.*

      Fiskekaker av sei, med råkost. *Etter en bestemor som ringer og sjekker.*

      Bønner og bakte rotgrønnsaker. *For den som ikke vil bestemme seg.*

      Pannebrød til å rive og dele, og et glass kimchi i midten for de modige. *Glutenfritt brød i egen kurv, rød tape.*

      Allergener for alt henger ved døra. De som faster, får boks. Ta gjerne med en voksen.` },
      `Lista fylles før klokka 14. De må lime på et ark til. 120 navn: elever, lærere, foreldre, helsesykepleieren og en mann som viser seg å være reparatøren av kjøleskapet.

      ### Slik ble det mulig
      Se på hva som måtte sitte for å lage den menyen, og kjenn etter hvor mye av det du kan nå. Noen måtte regne bakover fra 11.30 for fire gryter med ulik koketid. Noen måtte gange opp oppskriftene til 120. Fårikålen skulle holde over 60 grader, og linsene måtte smakes til av en som ikke fastet. Fisken måtte ha sin egen fjøl. Noen måtte vite at tadka brenner på ti sekunder. Og noen måtte ha skrevet lista.`,
      { f: plan([["Fårikål", [510, 535, "a", ""], [535, 675, "p", "koker"]], ["Rotgrønt", [560, 580, "a", ""], [600, 630, "p", "ovn"]], ["Brød", [570, 600, "a", "elt"], [620, 675, "a", "stek"]], ["Dal, ris", [625, 640, "a", ""], [640, 670, "p", "koker"], [670, 685, "a", ""]], ["Fiskekaker", [600, 625, "a", "farse"], [645, 685, "a", "stek"]], ["Bordet", 660, 688, "a", "dekk"]], 500, 700, 40, "Tidsplan for dag 40. Fårikålen begynner 8.30 og koker til 11.15. Rotgrønnsaker, brød, dal og fiskekaker legges inn slik at alt er ferdig rett før 11.30.", 690), t: "Fire gryter, ett klokkeslett. Den grønne streken er 11.30.", stor: true },
      `Klokka 11.30 sitter 118 mennesker ved ett bord. To ble syke og får pengene igjen. Et øyeblikk er det bare lyden av brød som blir revet. En i tiende sitter ved siden av faren til Linh og får vite nøyaktig hvor stor en kålbåt skal være. Rigmor har satt seg. Det er det ingen som har sett henne gjøre i en matpause før.

      Ingen spør hvem som er *fra* hva.`,
      `### Oppgjøret
      Klokka 14.10 slår Hedda opp i kassaboka for siste gang. Rektor Solveig Lien står i døra. Regn du også.`,
      kassa(8, true),
      { tenk: "Fyll ut de to siste rutene. Summen før dag 40 var −200 kr.", svar: "2 950 − 2 280 − 240 = +430 kr. −200 + 430 = **+230 kr**." },
      `Hedda regner det tre ganger. Så snur hun boka mot de andre.

      To hundre og tretti kroner. *Pluss.*

      Det er stille lenge nok til at oppvaskmaskinen rekker å bli ferdig. Så sier Rigmor: «Det er ni lunsjer», og så må hun ut og se til dunken. Hun er borte en stund. Den er ikke tung.`,
      { f: kurve(9), t: "Førti dager. Linjen knakk da kjøleskapet røk, og da noen begynte å spørre.", stor: true },
      `Solveig Lien tar ned brevet sitt fra døra. Det andre arket får henge. Men noen har klippet av den siste setningen, så nå står det bare *Rydd etter deg.* Ingen vet hvem som har gjort det. Rigmor har en saks i forklelomma.

      ### Var det verdt det?
      Et pluss på 230 kroner er lite. Hadde ti til blitt syke den fredagen, hadde det vært et minus. Er kantina da en suksess eller en fiasko? Det kommer an på hva du mener en skolekantine er *til*.

      Noen mener at den skal gå rundt. Andre mener at skolemat burde være gratis, som i Finland, der alle elever har fått gratis mat siden 1948, og i Sverige, der loven sier det samme om grunnskolen. Norge har ingen slik ordning. De fleste har med matpakke. Spørsmålet har vært oppe på Stortinget mange ganger, og gode mennesker er uenige.`,
      { tab: [["Skolen bør gi gratis mat", "Familiene bør ha ansvaret"], ["alle får det samme, uansett råd", "pengene kan trenges mer til lærere og bøker"], ["fellesskap rundt ett bord", "matpakka virker for de fleste"], ["frukt og fisk til dem som får lite av det", "familier vil bestemme maten selv"], ["mindre godteri fra butikken", "forskningen er usikker på om det gir bedre læring"]], t: "Et politisk spørsmål. Begge kolonnene inneholder ting det er lett å være enig i." },
      { snakk: "Sett deg i en gruppe på fire. To argumenterer for gratis skolemat og to imot, i fem minutter. Så bytter dere side. Hvilket argument var vanskeligst å svare på?" }
    ], oppg: [
      { grad: 1, sp: "Hvor mye ble igjen i kassa da de førti dagene var over?", svar: "230 kroner." },
      { grad: 2, sp: "Finn fram lappen du skrev i kapittel 1, om hva du trodde var feil. Hvor nær var du?", svar: "Svaret er ditt. Var du inne på at de laget for mye, så du det 8A brukte 25 dager på. Trodde du at det var prisen eller smaken, tenkte du som de fleste." },
      { grad: 3, sp: "Hva ville summen etter dag 40 blitt hvis de ikke hadde innført lista, men fortsatt å lage 68 porsjoner og kaste omtrent 7 om dagen? Regn med 16 kr per porsjon i de 13 dagene fra og med dag 28.", svar: "7 · 16 · 13 = 1 456 kr mer i utgifter. 230 − 1 456 = −1 226 kr. Kantina hadde stengt." },
      { grad: 4, sp: "Klassen sa nei til 3 000 kr fra Klarhode AS i uke 2. Hadde de sagt ja, ville de endt på +3 230 kr. Ville det vært et bedre resultat? Svar ut fra det du vet nå.", svar: "Tallet er større, men de ville brutt reklameforbudet. Og de ville kanskje ikke funnet feilen, for med penger på konto er det lettere å la være å lete. Da hadde de fortsatt båret ut maten, og pengene hadde tatt slutt. Det er også lov å svare at penger er penger, men da må du forklare hvem som skulle betalt neste gang." },
      { grad: 5, sp: "8B skal overta kantina etter ferien. Skriv et brev på en halv side: de fem viktigste rådene, i riktig rekkefølge, med én grunn til hvert.", svar: "Svaret er ditt. Gode råd kan være: trygghet først (temperatur, hender, allergener), spør før dere lager (lista), smak til, mål og skriv ned, og del arbeidet i stasjoner. Rekkefølgen er en del av svaret: Hva må virke for at resten skal ha noen betydning?" }
    ] },

    { navn: "Test deg selv: hele boka", inn: [
      `Du har fulgt førti dager i en kantine som ikke finnes. Resten av denne delen handler om et kjøkken som finnes, nemlig det du har hjemme eller på skolen.

      ### Ditt eget måltid
      Den beste prøven i dette faget er ikke på papir. Lag et måltid til noen, helt fra planen til oppvasken. Du trenger ikke lage noe vanskelig. Bønnetaco eller suppe til fire holder lenge.

      1. **Hvem kommer?** Spør alle om allergier, tro og hva de ikke spiser. Spør på forhånd, og spør alle likt.
      2. **Hva lager du?** Halve tallerkenen grønn, en firedel korn eller potet, en firedel protein. Bruk det som er i kjøleskapet, og det som er i sesong.
      3. **Hvor mye?** Gang opp oppskriften. Regn ut hva det koster per porsjon.
      4. **Når begynner du?** Regn bakover fra klokkeslettet dere skal spise. Legg inn ti minutter i buffer.
      5. **Er det trygt?** Rene hender, egen fjøl til rått kjøtt og fisk, 75 grader i farse og kylling, rester i kjøleskapet innen to timer.
      6. **Smak til.** Salt, syre, sødme, fett, umami. Litt om gangen.
      7. **Dekk bordet.** Det tar to minutter, og det er da et måltid blir et måltid.
      8. **Etterpå:** Skriv ned hva du ville gjort annerledes, og hva som ble kastet.`,
      { f: flytkort([["spør", "#fbe3d6"], ["planlegg", "#fdf1c9"], ["lag", "#dff0e4"], ["smak til", "#dbe9f2"], ["spis", "#fdf1c9"], ["skriv ned", "#fbe3d6"]], { b: 88, h: 60, s: 17 }), t: "Seks steg. De fleste hopper over det første og det siste.", stor: true },
      `### Slik vurderer du deg selv
      Lærere ser gjerne på fem ting når de vurderer praktisk arbeid. Gi deg selv en setning på hver av dem, ikke et tall.`,
      { tab: [["Se etter", "Spør deg selv"], ["Planen", "Ble alt ferdig samtidig? Hvor ble jeg stående og vente?"], ["Håndverket", "Var bitene like store? Var maten ferdig, men ikke mer enn ferdig?"], ["Tryggheten", "Holdt jeg rått og ferdig atskilt hele veien?"], ["Smaken", "Hva gjorde jeg da jeg smakte til, og hva skjedde?"], ["Forklaringen", "Kan jeg si *hvorfor* jeg gjorde det slik?"]], t: "Den siste raden er den som skiller en som følger en oppskrift, fra en som kan lage mat." },
      `Det finnes ingen som får til alt. Faren til Linh har laget fårikål i tjue år og svidde den i fjor. Forskjellen på en god kokk og en dårlig er ikke at den gode aldri mislykkes, men at den gode vet hvorfor det skjedde.

      ### Fem ting å ta med seg
      Glemmer du alt det andre, husker du dette:

      - Bakterier trenger tid, vann, næring og varme. Ta fra dem ett av delene.
      - Høy varme bruner, lav varme mørner.
      - Smak, tenk, og ha i litt. Så smaker du igjen.
      - Når noen sier noe om mat, spør du hvem de er, hvorfor de sier det, og hvordan de vet det.
      - Lag nok, og ikke mer. Er du usikker på hvor mye det er, kan du spørre.

      Alt dette kan du bruke resten av livet, på hytta, på hybelen, i en jobb og en dag kanskje på et kjøkken der du lager mat for noen som er tretten og ikke liker suppe.

      Oppgavene under er fra hele boka. Blir du stående fast på en av dem, står det i parentes hvilket kapittel du kan slå opp i.`
    ], oppg: [
      { grad: 1, sp: "Mellom hvilke temperaturer ligger faresonen? (kapittel 1)", svar: "Mellom 8 og 60 grader." },
      { grad: 1, sp: "Hvor varm skal kjernen i kylling og kjøttdeig være? (kapittel 1 og 2)", svar: "75 grader." },
      { grad: 2, sp: "Hvilken grunnsmak mangler ofte når en rett er «tung»? (kapittel 3)", svar: "Surt. Litt sitron eller eddik gjør den friskere." },
      { grad: 2, sp: "Sett riktig ord på hvert tall: 37, 17, 8. (kapittel 4)", svar: "Kilojoule per gram: fett 37, karbohydrat og protein 17, fiber 8." },
      { grad: 2, sp: "Hva kalles det når noe forbrukeren skal påvirkes av, ikke er merket som reklame? (kapittel 4)", svar: "Skjult reklame. Det er forbudt." },
      { grad: 3, sp: "En suppe til 4 bruker 1,2 kg tomater. Hvor mye trenger du til 14? (kapittel 1)", svar: "14 : 4 = 3,5. 3,5 · 1,2 = 4,2 kg." },
      { grad: 3, sp: "En gryte skal koke i 2 t 15 min, og det tar 35 min å gjøre klart. Når må du begynne for å spise klokka 17.30, med ti minutter i buffer? (kapittel 1)", svar: "2 t 15 min + 35 min + 10 min = 3 timer. Du må begynne klokka 14.30." },
      { grad: 3, sp: "Forklar hvorfor både hummus med brød og dal med ris gir alle aminosyrene kroppen trenger. (kapittel 4)", svar: "Belgvekster og korn mangler litt av hver sine aminosyrer. Sammen utfyller de hverandre." },
      { grad: 4, sp: "Storfekjøtt har et klimaavtrykk på 23,7 kg per kilo, og hvit fisk på 2,9. Er det nok til å si at fisk er best for naturen? (kapittel 5 og 6)", svar: "Nei, men det er nok til å si at fisken har lavere klimaavtrykk per kilo. Du må også vite om bestanden tåler fisket, hvordan fisken er fanget, og hva dyret ga ellers, for eksempel melk, og om det beitet på jord som ikke kan brukes til annet." },
      { grad: 4, sp: "Finn tre retter i boka som bruker lang tid på svak varme, og tre som bruker kort tid på høy varme. Forklar hva råvarene i hver gruppe har til felles. (kapittel 2 og 7)", svar: "Lang tid: fårikål, bidos, bolognese. Kjøttet har mye bindevev som må bli til gelatin, eller smakene skal trekke sammen. Kort tid: stekt ris, råvarer i wok, pannebrød, pytt i panne. Bitene er små, tynne eller allerede kokt, og målet er brun skorpe." },
      { grad: 5, sp: "Velg en påstand om mat du har hørt den siste uka. Undersøk den med de tre spørsmålene, finn minst to kilder, og skriv en konklusjon på tre setninger. (kapittel 4)", svar: "Svaret er ditt. Konklusjonen skal si hvor sikkert det er, ikke bare ja eller nei: «Det ser ut til at …», «Det finnes ikke gode bevis for at …». Kildene må være uavhengige av hverandre. To nettsider som siterer den samme influenseren, er én kilde." },
      { grad: 5, sp: "Hva var det viktigste 8A gjorde riktig på førti dager? Velg én ting og forsvar valget mot en som mener noe annet. (hele boka)", svar: "Det finnes flere gode svar: at de kastet maten fra kjøleskapet, at de spurte dem som ikke spiste i kantina, at de sa nei til FokusBar, at de veide dunken, eller at de la opp til at alle kunne spise det samme. Et godt svar viser hva som hadde skjedd uten, og møter det beste motargumentet." }
    ] }
  ],
  sam: ["Mye norsk tradisjonsmat ble til fordi maten måtte vare gjennom vinteren.", "«Ekte norsk» mat er ofte kommet utenfra. Matkultur er alltid i bevegelse.", "Samisk mat er ulik ved kysten, på vidda og lenger sør. De fleste samer driver ikke med reindrift.", "Seigt kjøtt trenger lang tid på svak varme. Da blir bindevevet til gelatin.", "Mange aromastoffer løses i fett. Derfor stekes krydder i olje.", "Gjæring gir holdbarhet og umami.", "Ingen kan gjette hva du spiser. Spør alle, og spør på forhånd.", "En god vert finner retten der alle kan spise det samme."],
  samf: fig(640, 168, [["farikal", "fårikål"], ["bidos", "bidos"], ["gahkku", "gáhkku"], ["dal", "dal"], ["injera", "injera"]].map(([r, t], i) => rett(r, 4 + i * 127, 4, 118) + TX(63 + i * 127, 150, t, { s: 18 })).join(""), "Fem retter: fårikål, bidos, gáhkku, dal og injera") }
]);
}
