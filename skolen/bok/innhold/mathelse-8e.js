/* Mat og helse 8, kapittel 7 A–C: norsk mat, samisk mat, metoder fra Asia (uke 5, 1.–5. februar, og mandag 8. februar 2027).
   Datoer: samefolkets dag lørdag 6. februar (feires fredag 5.), fastelavnssøndag 7. februar, nytt år i Kina, Vietnam og Korea lørdag 6. februar, ramadan ventes å begynne mandag 8. februar (nymånen avgjør).
   Samiske ord står slik de står i øvingsdelen, alltid med hvilket språk det er: bidos, gáhkku/gáhkko/gahkkoe, suovas, árran, duodji, gáffevuostá.
   Fårikål til 70: 70 : 4 = 17,5 · 1,5 kg = 26,25 kg kjøtt og like mye kål.
   Priser (oppdiktet) for dal til 68: porsjonspris 6 kr. Boller: 72 stk. = 3 satser à 24. */
{
const { S, ROD, GRONN, GUL, BLA, GRA, LYS, P, C, E, R, G, TX, strek, pil, fig, inn, seri, mat, rett, verk, kassa, kurve, plan, liggende, flytkort, sjekk, kort, lapper } = BOKER["mathelse-8"].v;

BOKER["mathelse-8"].mer.push(() => [
{ navn: "Mat og kultur", laer: ["hvorfor norsk mat ble som den ble, og hvor mye av den som kom utenfra", "hva samisk mat er i dag, og hvorfor den er ulik fra sted til sted", "metoder fra flere land i Asia, og hvordan fett bærer smak", "hva mat sier om hvem vi er, og hvordan alle kan sitte ved samme bord"],
  inn: [
    `Med ti dager igjen har 8A lært å lage nok mat. Nå vil de bestemme *hvilken*.

    Kalenderen hjelper. I løpet av tre dager i februar 2027 faller fire ting nesten oppå hverandre: samefolkets dag, fastelavn, nyttår etter månekalenderen i blant annet Kina, Vietnam og Korea, og begynnelsen på fastemåneden ramadan.`,
    { f: fig(620, 250, seri(5, i => R(4 + i * 123, 4, 118, 236, i > 0 && i < 4 ? "#fff" : "#f6efe1", 6, 2.2) + TX(63 + i * 123, 34, ["fredag", "lørdag", "søndag", "mandag", "fredag"][i], { s: 18, v: 500 }) + TX(63 + i * 123, 66, ["5.", "6.", "7.", "8.", "12."][i], { s: 28, v: 800, f: ROD })) + TX(63, 108, "bidos i\nkantina", { s: 18, v: 500 }) + TX(186, 100, "samefolkets\ndag", { s: 18, v: 700 }) + TX(186, 158, "nyttår i\nKina,\nVietnam\nog Korea", { s: 18, v: 500 }) + TX(309, 108, "fastelavn", { s: 18, v: 700 }) + inn(F.rett("boller"), 262, 130, 96, 80) + TX(432, 100, "ramadan\nventes å\nbegynne", { s: 18, v: 700 }) + inn(F.rett("dal"), 385, 164, 94, 72) + TX(555, 108, "dag 40", { s: 20, v: 800, f: ROD }), "Kalender for februar 2027. Fredag 5.: bidos i kantina. Lørdag 6.: samefolkets dag, og nyttår i Kina, Vietnam og Korea. Søndag 7.: fastelavn. Mandag 8.: ramadan ventes å begynne. Fredag 12.: dag 40."), t: "Februar 2027. Ramadan følger månen, så den første dagen er ikke helt sikker før nymånen er sett.", stor: true },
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
      Poteten er fra Sør-Amerika og kom til Norge på 1700-tallet. Mange var skeptiske. Noen generasjoner senere kunne ingen tenke seg middag uten. Kaffen kom fra Afrika, og kanelen i bollene fra Asia. Gjærbrød ble vanlig rundt 1900. Frossenpizza kom i 1980, og rundt 13 prosent av oss spiser taco på en vanlig fredag.

      Det som er nytt for én generasjon, er tradisjon for den neste. Besteforeldrene dine har spist retter som *deres* besteforeldre syntes var rare.`,
      { f: F.tidslinje([["1700-t.", "poteten"], ["ca. 1900", "gjærbrød"], ["1930-årene", "Oslo-\nfrokosten"], ["1980", "frossen-\npizza"], ["2023", "taco på\nfredag"]], { alt: "Tidslinje: poteten på 1700-tallet, gjærbrød rundt 1900, Oslofrokosten i 1930-årene, frossenpizza 1980, taco på fredag 2023." }), t: "Norsk mat i bevegelse", stor: true },
      `Hva er det som endrer matvanene? **Teknologi**, som komfyren og fryseren. **Råd og lover**. **Penger**. **Handel**. Og **mennesker som flytter**. Folk som har kommet til Norge, har tatt med seg retter som nå er hverdagsmat for mange. Nordmenn som reiste til Amerika, tok med seg lefsa, og der spises den ennå.

      Norge har dessuten hatt flere matkulturer hele tida. Samisk, kvensk, skogfinsk og romani/taternes matkultur er alle en del av historien. *Motti* er en skogfinsk rett av havremel, og kaffeost brukes i både kvensk og samisk tradisjon.`,
      `### Onsdag: fårikål
      Oppskriften kommer fra faren til Linh. Han lager den den første dagen det er frost, hvert år, og har gjort det siden før Linh ble født. Noen strør hvetemel mellom lagene. Det gjør ikke han, av grunner du kan gjette.

      Fårikål ble kåret til Norges nasjonalrett i 1972, og på nytt i 2014. Den har fire råvarer og én hemmelighet: tid. Seigt kjøtt har mye bindevev, og på to timer blir det til gelatin. Gryta begynner å koke klokka 09.00 og passer seg selv til matpausen.`,
      { f: plan([["Kål og kjøtt", 505, 535, "a", "skjær"], ["Gryta", [535, 540, "a", ""], [540, 685, "p", "småkoker"]], ["Poteter", [625, 650, "a", "vask"], [660, 685, "p", "koker"]], ["Servering", 690, 715, "a", ""]], 500, 720, 40, "Tidsplan for fårikål. Klokka 8.25 til 8.55 skjæres kål og kjøtt. Gryta småkoker fra 9.00 til 11.25. Potetene koker fra 11.00. Servering 11.30.", 690), t: "To timer og tjuefem minutter der ingen trenger å gjøre noe med gryta", stor: true },
      kort({ tittel: "Fårikål", porsjoner: 4, tid: "2 t 45 min", bilde: F.rett("farikal"), ting: [[1.5, "kg", "lammekjøtt med bein (fårikålkjøtt)"], [1.5, "kg", "hodekål"], [4, "ts", "hel svart pepper"], [2, "ts", "salt"], [3, "dl", "vann"], [1, "kg", "poteter"]], utstyr: ["stor gryte med lokk", "kokkekniv"], steg: ["Del kålen i båter. La stilken sitte i, så holder båtene sammen.", "Legg kjøtt og kål lagvis i gryta, med det feteste kjøttet nederst. Dryss salt og pepper mellom lagene.", "Hell på vannet, kok opp, og legg på lokk.", "La det småkoke i 2–2,5 timer. Retten er ferdig når kjøttet løsner fra beinet.", "Kok potetene de siste 25 minuttene.", "Server rykende varmt på varme tallerkener."], tips: "Hvorfor så lenge? Seigt kjøtt har bindevev som må bli til gelatin. Uten kjøtt: Bruk kål, rotgrønnsaker og hvite bønner, og kok i 40 minutter." }),
      sjekk("Fårikål", "kjøttet slipper beinet når du drar forsiktig i det.", "Den er bedre på dag to. Kjøl den raskt i flate bokser, og fjern det hvite fettet på toppen hvis du vil ha den mindre feit. Til en med cøliaki: ikke strø mel mellom lagene.", "Er kjøttet seigt, er det ikke stekt for lenge, men kokt for *kort*. Gi det en halvtime til. Er det svidd i bunnen, var varmen for høy."),
      `Torsdag er det fiskegrateng, og én bolle til hver. Fastelavnssøndag er siste søndag før den kristne fastetiden, og før i tiden brukte folk opp det fete og gode før den begynte. Skolens regler sier at søte bakevarer er for spesielle anledninger. Én gang i året er en anledning.`,
      kort({ tittel: "Fastelavnsboller", porsjoner: 24, enhet: "boller", tid: "2 timer", ovn: "225 grader", bilde: F.rett("boller"), ting: [[1, "kg", "hvetemel"], [6, "dl", "melk"], [150, "g", "smør"], [1.5, "dl", "sukker"], [1, "pk.", "tørrgjær"], [2, "ts", "malt kardemomme"], [0.5, "ts", "salt"], "Til å fylle med", [5, "dl", "kremfløte"], [2, "dl", "syltetøy"], [1, "ss", "melis"]], utstyr: ["bakebolle", "kasserolle", "stekebrett", "visp", "sil"], steg: ["Smelt smøret, og ha i melka. Blandingen skal være lunken, som en varm hånd.", "Bland mel, sukker, gjær, kardemomme og salt. Hell i væsken.", "Elt i 10 minutter, til deigen er glatt og slipper bollen.", "La den heve under et klede i 45–60 minutter, til den er dobbelt så stor.", "Del i 24, og trill boller. La dem etterheve på brettet i 20–30 minutter.", "Stek midt i ovnen i 6–10 minutter, til de er gylne. Avkjøl dem helt på rist.", "Skjær av et lokk. Fyll med syltetøy og pisket krem, legg på lokket og sikt over melis."], tips: "Fyll dem like før servering. Krem må stå kaldt. Hveteboller og fastelavnsboller er samme deig. Uten melk: havredrikk, plantemargarin og en plantekrem som kan piskes." })
    ], oppg: [
      { grad: 4, sp: "Fårikåloppskriften er til fire. Kantina lager 70 porsjoner. Regn ut hvor mye kjøtt, kål og pepper de trenger etter oppskriften. Hvorfor bør de likevel ikke ha i like mye vann per porsjon?", svar: "70 : 4 = 17,5. Kjøtt: 17,5 · 1,5 = 26,25 kg. Kål: det samme. Pepper: 17,5 · 4 = 70 ts, som er 3,5 dl. (Mange ville begynt med mindre og smakt.) Vann: I en stor gryte fordamper det mindre i forhold til mengden, og kålen slipper mye vann selv." },
      { grad: 5, sp: "Noen sier: «Taco på fredag er ikke norsk mat.» Andre sier: «Da er ikke poteter det heller.» Diskuter. Hva må til før en rett kan kalles norsk?", svar: "Et godt svar foreslår et kjennetegn og prøver det på flere retter: hvor råvarene kommer fra, hvor gammel retten er, hvor mange som lager den, eller om den har fått en egen form her. Den norske fredagstacoen er for eksempel ganske ulik meksikansk taco. Med streng målestokk forsvinner både potet, kaffe og kanelboller. Med løs målestokk blir nesten alt norsk. Det er lov å konkludere med at grensen flytter seg." }
    ] },

    { navn: "Bidos på fredag", ferd: ["mh8-samisk"], km: "KM13641", antall: 3, inn: [
      `«Aslak kan ta fredagen», sier noen. «Du har vel rein?»

      Aslak ser opp fra oppvasken. «Vi har en båt», sier Aslak.

      Det blir litt stille, og så ler de, og så begynner det å bli interessant.

      Bestemoren til Aslak er **sjøsamisk**, fra Varanger i Øst-Finnmark. Familien har levd av fiske og en liten gård ved fjorden så langt noen kan huske. De har aldri eid en eneste rein. Reinkjøttet fikk de av slekt på vidda, i bytte mot tørrfisk. Slik har kyst og innland byttet mat med hverandre i mange hundre år.`,
      `### Ikke én matkultur, men flere
      De fleste samer driver ikke med reindrift. De bor i byer og bygder over hele landet og er lærere, elektrikere og elever i åttende klasse. Og maten er ulik fra sted til sted, fordi naturen er det.`,
      { tab: [["Område", "Mat som har vært viktig"], ["ved fjordene (sjøsamisk)", "sei, torsk, kveite, melk og sau"], ["på vidda", "rein, fisk fra vann og elver, multer"], ["lulesamisk", "rein, fjellfisk, bær og småbruk"], ["sørsamisk", "rein, og planter som kvann og syre"], ["østsamisk", "laks, ferskvannsfisk og rein"]], t: "En grov oversikt. Naboer har alltid lært av hverandre." },
      `Mange retter er felles med norsk, kvensk og finsk mat. Det er sjelden riktig å si at en rett *bare* tilhører ett folk.`,
      { f: F.bilde("samiskmat", { navn: true }), t: "Noen matvarer og retter i samisk mat i dag", stor: true },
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
      sjekk("Gáhkku", "de har brune flekker på begge sider og høres hule ut når du banker på dem.", "Stek dem på en flat stein ved bålet. Spis dem med smør, brunost eller til suppe.", "Er de rå inni og brente utenpå, var panna for varm. Skru ned, og la de neste få lenger tid.")
    ], oppg: [
      { grad: 4, sp: "Sammenlign bidos med fårikål: råvarer, metode og anledning. Finn to likheter og to forskjeller.", svar: "Likt: Begge har få råvarer, og seigt kjøtt får lang tid på svak varme så bindevevet blir til gelatin. Begge er festmat for mange. Ulikt: rein og rotgrønnsaker mot lam og kål; bidos er en suppe der potetene kokes med, fårikål dampkoker lagvis i lite vann. Fårikål er mest høstmat, bidos er vanlig 6. februar og i bryllup." },
      { grad: 5, sp: "En lærebok fra 1960-årene skriver: «Samene lever av rein og bor i telt.» Skriv om setningen slik at den blir riktig i dag, og forklar hva som var galt med den.", svar: "For eksempel: «Noen samer driver med reindrift, men de fleste har andre yrker og bor i hus i byer og bygder.» Feilen er at den gjør noe som gjelder noen få, til en regel om et helt folk. Den overser sjøsamer og andre som aldri har drevet med rein. Lávvu brukes fortsatt på tur og av mange i reindriften, men ikke som vanlig bolig." }
    ] },

    { navn: "Krydder i varmt fett", ferd: ["mh8-asia"], km: "KM13641", antall: 3, inn: [
      `«Linh kan ta mandagen», sier noen. «Noe … asiatisk?»

      Linh legger ned kniven. «Jeg er født på sykehuset her borte», sier Linh. «Jeg lager god fårikål.» Så tenker Linh seg om. «Men foreldrene til mamma er fra Vietnam. Jeg kan lage *bún*, hvis noen skaffer meg fiskesaus. Hva kan du lage?»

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
