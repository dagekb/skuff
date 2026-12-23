/* Samfunnsfag 7, kapittel 3: Da Norge ble moderne. Folketall, fødte, døde, alder og utvandring fra SSB (tabell 05803 og 10211). */
{
const H = BOKER["samfunn-7"].h;
// Fossen, turbinen og slipesteinen i et tresliperi
const sliperi = () => { const pil = (x1, y1, x2, y2) => F.linje(x1, y1, x2, y2, { b: 3, pil: true }); return F.svg(560, 250, `<path d="M6 60H96Q126 62 130 100L150 206H6z" fill="${FARGE.bla}" opacity=".45"/><path d="M6 60H96Q122 62 126 92" fill="none" stroke="${FARGE.bla}" stroke-width="5"/><path d="M130 100L150 206H560V240H6V206z" fill="${FARGE.bla}" opacity=".3"/><circle cx="196" cy="176" r="34" fill="${FARGE.graa}" stroke="var(--ink)" stroke-width="3"/>` + [0, 1, 2, 3, 4, 5].map(i => `<path d="M196 176L${rd(196 + 34 * Math.cos(i * Math.PI / 3))} ${rd(176 + 34 * Math.sin(i * Math.PI / 3))}" stroke="var(--ink)" stroke-width="3"/>`).join("") + `<path d="M196 176H330" stroke="var(--ink)" stroke-width="7"/><circle cx="350" cy="150" r="46" fill="${FARGE.brun}" opacity=".55" stroke="var(--ink)" stroke-width="3"/><circle cx="350" cy="150" r="8" fill="var(--ink)"/><rect x="330" y="62" width="40" height="42" rx="5" fill="${FARGE.gul}" stroke="var(--ink)" stroke-width="2.5"/><rect x="424" y="166" width="118" height="42" rx="6" fill="var(--kort)" stroke="var(--ink)" stroke-width="2.5"/>` + pil(350, 34, 350, 58) + pil(398, 172, 421, 182) + F.tx(52, 44, "foss", { s: 16 }) + F.tx(196, 132, "vannhjul", { s: 16 }) + F.tx(350, 28, "tømmerstokk presses ned", { s: 15 }) + F.tx(350, 218, "slipestein", { s: 16 }) + F.tx(483, 184, "våt tremasse", { s: 15 }) + F.tx(483, 201, "blir til papir", { s: 13.5, v: 500 }), { alt: "Fossen driver et vannhjul, vannhjulet dreier en slipestein, og en tømmerstokk presses mot steinen og blir til våt tremasse.", maks: 540 }); };

BOKER["samfunn-7"].mer = [...(BOKER["samfunn-7"].mer || []), () => [

/* ==================== 3 DA NORGE BLE MODERNE ==================== */
{
  navn: "Da Norge ble moderne",
  f: sliperi(),
  laer: ["Forklare hva den industrielle revolusjonen var, og hvorfor den begynte i Storbritannia", "Fortelle hvordan industrien endret arbeid, byer og levekår i Norge", "Forklare hvorfor over 800 000 mennesker utvandret, og hva det førte til", "Drøfte hvordan teknologi endrer hvor folk bor og hva de lever av, før og nå"],
  inn: [
    `Lupen er lånt fra naturfagsrommet på skolen. Hamza holder den, og Tomine skriver.

    «Attenhundreognittitre», leser han på billetten øverst til venstre. «Så nitten sytten. Nitten trettien.» De tar neste rad, og så den siste. Da ser Tomine det.

    «De henger ikke tilfeldig. De henger i rekkefølge.»`,
    { f: H.tavle({ aar: true, maks: 480 }), t: "Tavla en gang til, nå med årstallene som lupen fant. Les den som en bok: bortover, og så ned." },
    `«Da vet vi noe om den tomme», sier Farah da de møtes. «Den niende reisen skjedde etter 1942 og før 1962.»

    «Eller i 1942», sier Tollef. «Senere samme år.»

    Men først den aller første billetten. Bak på den står det «Olava» og «Dakota».`
  ],
  del: [
  /* ---------- 3A ---------- */
  { navn: "Fossen som ble en fabrikk", ferd: ["sf7-industri"], km: "KM14685", inn: [
    `I 1865 bodde det 410 mennesker ved fossen. De hadde kyr, geiter, litt korn og mye skog. Klærne laget de selv, og klokka brydde de seg lite om. De sto opp når det ble lyst.

    I 1900 bodde det 2 300 mennesker på samme sted. De fleste arbeidet på Grenfoss Træsliberi. Hver morgen klokka seks blåste fabrikkfløyta så det hørtes i hele dalen. Hva hadde hendt på de 35 årene?

    ### Livet før maskinene
    I 1801 bodde ni av ti nordmenn på landsbygda. De fleste var **selvforsynte** med det meste, det vil si at de levde av det de selv kunne dyrke, fiske, jakte og lage. Langs kysten kombinerte folk en liten gård med fiske. I skogbygdene hogde de tømmer om vinteren. Mange var **husmenn**: De leide en liten jordflekk og betalte med å arbeide for bonden.`,
    `### Det begynte i Storbritannia
    På 1700-tallet begynte folk i Storbritannia å spinne og veve med maskiner i store fabrikker, i stedet for med hendene hjemme. Forandringen ble så stor at vi kaller den **den industrielle revolusjonen**. En **revolusjon** er en stor og grunnleggende forandring. Denne var ikke en krig, og den tok mange tiår.

    Hvorfor akkurat der? Flere ting falt sammen:
    - Landet hadde mye kull og jern, og korte avstander til havner.
    - Nye måter å dyrke jorda på ga mer mat med færre folk, så mange trengte arbeid.
    - Rike kjøpmenn hadde penger å satse.
    - Koloniene var både butikk og lager. Bomullen kom blant annet fra Amerika, der den ble plukket av mennesker som var gjort til slaver.

    **Dampmaskinen** satte fart på alt. James Watt tok patent på en mye bedre dampmaskin i 1769. Kull varmer vann til damp, dampen skyver et stempel, og stempelet dreier et hjul. Da kunne fabrikken ligge hvor som helst, og maskinen ble aldri trøtt. Så satte noen dampmaskinen på hjul. I 1830 åpnet en jernbane mellom Liverpool og Manchester, der tog med damplokomotiv fraktet både folk og varer.`,
    { f: F.tidslinje([[1769, "Watts dampmaskin", "bla"], [1830, "Liverpool–Manchester", "bla"], [1854, "Første tog i Norge", "rod"], [1905, "Norsk Hydro", "rod"]], {}), t: "Fra damp til strøm. Hvor mange år gikk det fra jernbanen i England til den første i Norge?" },
    `### Til Norge med vannkraft
    Norge hadde nesten ikke kull. Men landet hadde elver. I 1840-årene kom de første store tekstilfabrikkene langs Akerselva i hovedstaden, som da het Christiania. I 1854 gikk det første norske toget, fra hovedstaden til Eidsvoll.

    Da noen fant ut at papir kunne lages av tre i stedet for gamle filler, ble norsk skog plutselig verdt mye mer. Det første tresliperiet kom i 1863. Tegningen i starten av kapitlet viser hvordan det virket: Vannet drev et hjul, hjulet dreide en stor slipestein, og stokkene ble presset mot steinen til de ble en våt grøt. Av den ble det papir. Avisene i London ble trykt på skog fra bygder som Grenfoss.

    Etter 1900 ble fossene gjort om til strøm. Norsk Hydro ble stiftet i 1905. På Notodden og Rjukan brukte de enorme mengder strøm til å lage kunstgjødsel av luft, slik at åkre over hele verden ga mer mat. Rjukan vokste fra en husklynge til en by på ti år.`,
    { visste: "Før jernbanen hadde hvert sted sin egen klokke, stilt etter sola. Når den var tolv i Bergen, var den 22 minutter over tolv i Kristiania. Det går bra når du reiser med hest, men ikke når tog skal møtes på samme spor. Fra 1. januar 1895 fikk hele Norge samme tid.", navn: "Da klokka ble lik" },
    `### Rallarne
    Noen måtte bygge skinnene. **Rallare** var anleggsarbeidere som flyttet fra sted til sted og bygde jernbaner, tunneler og kraftverk. Mange kom fra Sverige. De bodde i brakker, tjente bedre enn husmenn og hadde sanger, slang og ideer med seg. Mange steder møtte folk tanken om **fagforeninger** for første gang gjennom rallarne. En fagforening er en organisasjon der arbeidere står sammen for bedre lønn og tryggere arbeid.

    ### To sider av samme sak
    Fabrikkene ga billigere varer og fast lønn. Men arbeidsdagen kunne være tolv timer, seks dager i uka. Maskinene hadde ikke gjerder, og ble du skadet, mistet du lønna. I byene bodde store familier i ett rom.`,
    { f: F.kilde("Jeg begyndte paa sliperiet da jeg var tolv. Vi var fire gutter som bar flis og feiet. Jeg gik paa skolen annenhver dag. Verst var larmen. Mor maatte rope til mig i mange aar efter.", { slag: "intervju", hvem: "Anton, født 1889", naar: "fortalt til historielaget i 1958", tenkt: true }) },
    `Slik kunne det være, også etter at loven var blitt strengere. Fra 1892 var det forbudt å la barn under tolv år arbeide i fabrikker, og de mellom tolv og fjorten kunne bare arbeide seks timer om dagen.

    Forandringen kom ikke av seg selv. I 1889 gikk nesten 400 kvinner på to fyrstikkfabrikker ved Kristiania ut i **streik**, det vil si at de sluttet å arbeide for å kreve noe. Lønna deres var blitt satt ned, og de ble syke av giften i fyrstikkene. De fikk ikke gjennom kravene der og da, men hele landet fikk vite hvordan de hadde det, og lønna ble satt opp fra nyttår. I 1899 gikk mange fagforeninger sammen i **LO**. I 1919 ble åtte timers arbeidsdag lov.`,
    { f: F.soyler([["1801", 9, "gronn"], ["1855", 32, "gul"], ["1875", 76, "oransje"], ["1900", 229, "rod"]], { over: true, steg: 50, d: -1, enhet: "tusen mennesker" }), t: "Folketallet i hovedstaden. Fram til 1925 het byen Christiania, senere skrevet Kristiania. En del av veksten kom av at byen ble gjort større på kartet." },
    { eks: "Var industrien bra eller dårlig for folk flest i Norge? Tollef leter etter tall.", los: ["Han finner et tall som sier mye om levekår: hvor mange barn som dør før de er ett år. I 1850 var det 102 av 1000. I 1900 var det 91.", "På de femti årene da fabrikkene kom, ble det altså bare litt bedre. Trange boliger og skittent vann i byene trakk ned.", "I 1950 var tallet 28, og i 2025 var det under 2. Den store framgangen kom altså *etterpå*.", "Hva hadde skjedd i mellomtiden? Rent vann, kloakk, vaksiner, bedre mat, lover, fagforeninger og leger for alle. Industrien ga landet penger, men det var valgene folk tok om hvordan pengene skulle brukes, som ga bedre levekår."] },
    { feil: "«Den industrielle revolusjonen gjorde alle rikere med en gang.»", rett: "De første tiårene fikk mange det hardt. Først da folk organiserte seg, og det kom lover, skoler og helsevesen, merket de fleste at livet ble bedre." },
    { tenk: "Se på alle årsakene til at industrien begynte i Storbritannia. Kunne den ha begynt i Norge i stedet?", svar: "Neppe. Norge hadde vannkraft, men lite kull, få rike kjøpmenn, ingen egne kolonier med bomull og svært få mennesker spredt over et stort land. Når mange årsaker må virke sammen, holder det ikke å ha én av dem." },
    { regel: "Maskiner → fabrikker → byer → nye måter å leve på. Årsaker og virkninger kommer i kjeder. Spør alltid: Hvem fikk det bedre, hvem fikk det verre, og når?", navn: "Industrien i én kjede" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordet? Forklar kort: a) streik b) fagforening c) husmann", linjer: 3, svar: "a) Når arbeidere slutter å arbeide for å kreve noe. b) En organisasjon der arbeidere står sammen for bedre lønn og tryggere arbeid. c) En som leide en liten jordflekk og betalte med å arbeide for bonden." },
    { grad: 2, sp: "Skriv tre ting i hverdagen din som ikke fantes i 1801. Hva brukte folk i stedet?", linjer: 4, svar: "For eksempel: Lyspære: talglys og lyset fra peisen. Ferdige klær: folk spant, vevde og sydde selv. Buss: de gikk, rodde eller brukte hest." },
    { grad: 3, sp: "Se på intervjuet med Anton. Han ble født i 1889 og begynte da han var tolv. a) Hvilket år var det? b) Var det lovlig? c) Hva kan være usikkert i en kilde som denne?", linjer: 4, svar: "a) 1901. b) Ja, hvis han ikke arbeidet mer enn seks timer om dagen. Fra 1892 var grensa tolv år. c) Han fortalte det 57 år senere, så han kan huske feil eller pynte på det. Men det er en førstehåndskilde: Han opplevde det selv." },
    { grad: 4, sp: "Folketallet i Kristiania ble omtrent tre ganger så stort fra 1875 til 1900. Lag en kjede med minst fire ledd som viser hva en så rask vekst kan føre til. Begynn med «Mange flytter inn på kort tid».", linjer: 5, svar: "For eksempel: Mange flytter inn på kort tid → det blir for få boliger → flere familier deler ett rom → sykdommer sprer seg lett → byen må bygge vannledninger, kloakk og nye hus." },
    { grad: 5, sp: "Året er 1889. Skriv to korte leserbrev til samme avis om streiken på fyrstikkfabrikkene: ett fra en av kvinnene og ett fra eieren. Begge skal ha gode argumenter.", linjer: 9, svar: "For eksempel: Kvinnen: Vi står tolv timer om dagen, og nå får vi mindre betalt for det samme. Av giften blir vi syke i kjeven. Vi ber ikke om gaver, bare om lønn det går an å leve av. Eieren: Prisen på fyrstikker har falt, og andre fabrikker selger billigere. Betaler jeg mer, må jeg kanskje stenge, og da har ingen lønn. (Eieren kunne også ha sagt at arbeiderne står fritt til å slutte. Et godt motsvar er at de ikke hadde noe annet å gå til.)" }
  ] },
  /* ---------- 3B ---------- */
  { navn: "Olava og Amerika", ferd: ["sf7-utvandring"], km: "KM14685 KM14697", inn: [
    { rad: [{ f: H.billett({ fra: "Grenfoss", til: "Trondhjem", dato: "18. APR. 1893", nr: "0072" }) }, { f: H.bak("Olava", "Dakota") }], t: "Den eldste billetten på tavla. Trondhjem er en eldre skrivemåte for Trondheim." },
    `Olava var 18 år og nummer fire av ni søsken på en husmannsplass. Hun hadde en adresse skrevet på en lapp, en kiste med klær og en billett som onkelen hennes hadde sendt fra Amerika. Hun så aldri foreldrene sine igjen. I 1952 kom hun tilbake på besøk, 77 år gammel, gikk opp til luka og la fra seg togbilletten. Hun hadde hatt den i bibelen i 59 år.`,
    { f: F.kart("verden", { d: -1, farg: { NO: "gronn", GB: "gul", US: "oransje" }, linje: [{ p: [[63.4, 10.4], [61.5, 3], [53.7, -.3]], farge: "bla", pil: false }, { p: [[53.7, -.3], [53.4, -3]], farge: "rod", pil: false }, { p: [[53.4, -3], [51, -10], [48, -35], [42, -62], [40.7, -74]], farge: "bla", pil: false }, { p: [[40.7, -74], [41.8, -87.6], [44.9, -93], [47.5, -97.5]], farge: "rod" }], punkt: [["Trondhjem", 63.4, 10.4, "ink", "v"], ["Hull", 53.7, -.3, "ink", "h"], ["New York", 40.7, -74, "ink", "h"], ["Nord-Dakota", 47.5, -97.5, "ink", "v"]], utsnitt: [27, -112, 71, 24], maks: 560, alt: "Kart over Olavas reise fra Trondhjem til Hull, Liverpool, New York og Nord-Dakota" }), t: "Olavas reise. Blått er skip, og rødt er tog. Den tok omtrent tre uker. De første utvandrerne, som seilte, brukte ofte to til tre måneder." },
    `### Fra 52 til 800 000
    Den 4. juli 1825 seilte den lille skuta **Restauration** fra Stavanger med 52 mennesker om bord. Etter 14 uker kom de fram til New York. Det regner vi som starten på utvandringen fra Norge til Amerika.

    I løpet av de neste hundre årene dro mer enn 800 000 nordmenn til Nord-Amerika. Det er nesten like mange som bodde i hele landet i 1801. Bare Irland mistet en større del av folket sitt til utvandring enn Norge. I toppåret 1882 reiste 28 804 mennesker. Det er omtrent 80 hver eneste dag.`,
    `### Skyv og trekk
    Folketallet i Norge ble mer enn doblet på 1800-tallet. Vaksine mot kopper, lange år med fred og poteter på bordet gjorde at flere barn vokste opp. Men det ble ikke mer jord å dele. Årsakene til at folk reiser, kan vi dele i to:
    - **Skyvkrefter** skyver folk bort fra stedet der de bor.
    - **Trekkrefter** drar dem mot et nytt sted.`,
    { tab: [["Skyver fra Norge", "Trekker mot Amerika"], ["For lite jord til alle søsknene", "Nesten gratis jord: Etter en lov fra 1862 kunne en familie få 650 mål mot å bo der og dyrke i fem år"], ["Dårlige avlinger og gjeld", "Høyere lønn i skog, fabrikk og hus"], ["Husmenn hadde lite å si", "Tro på frihet og på å bli sin egen herre"], ["Noen ble plaget for troen sin", "Brev og penger fra slektninger som alt var der"]], t: "De fleste reiste fordi noe skjøv og noe trakk på samme tid." },
    { f: F.kilde("Kjære Mor og Far.\n\nJeg er kommen vel frem. Jeg tjener hos en Familie i Byen og faar 3 Dollar Uken og Maten. Her er saa fladt at man kan se Toget en hel Time før det kommer. Der er ikke et Træ. Sproget er vanskeligt, men paa Butikken er det en Nordlending.\n\nI skal ikke være bedrøvet. Send Johan naar han er stor nok, saa skal jeg betale Billetten.\n\nEders Olava.", { slag: "brev", hvem: "Olava, 18 år", naar: "Nord-Dakota, juni 1893", tenkt: true }) },
    { tenk: "Slike brev kaltes amerikabrev, og de ble lest høyt i hele bygda. Hvorfor kunne de få enda flere til å reise? Og hva kan det hende at Olava *ikke* skrev?", svar: "Brevene kom fra noen folk kjente og stolte på, og de fortalte om lønn og jobber. Mange hadde også billetten i konvolutten. Men Olava kan ha latt være å skrive at hun var ensom, syk eller angret, for ikke å gjøre foreldrene urolige. Et brev viser det avsenderen vil vise." },
    `### Jorda var ikke tom
    Der Olava kom til, hadde dakotaer, lakotaer og andre urfolk levd i mange generasjoner. USA hadde skrevet under på avtaler om at landet var deres. Men når nybyggere, jernbaner og gull lokket, ble avtalene brutt. Folk ble presset inn i **reservater**, avgrensede områder der de måtte bo. I desember 1890, bare drøyt to år før Olava kom, drepte soldater mellom 250 og 300 lakotaer ved Wounded Knee i Sør-Dakota. Mange av dem var kvinner og barn.

    Den samme hendelsen kan altså være en ny sjanse for noen og et tap for andre. Olava hadde ikke tatt landet fra noen selv. Likevel var jorda ledig bare fordi andre var jaget bort. Begge deler er sant.

    ### Hva ble det av dem?
    Noen fikk store gårder. Noen strevde hele livet, og en god del kom hjem igjen etter noen år, med oppsparte penger og nye ideer om alt fra jordbruk til stemmerett. I Minnesota og Dakota vokste det fram norske kirker, skoler og aviser. I dag sier rundt fire millioner amerikanere at de har røtter i Norge.

    I 1920-årene satte USA strenge grenser for hvor mange som fikk komme, og den store utvandringen var over.`,
    { visste: "I 1900 var det flere kvinner enn menn i tjueårene i Norge: 8 prosent av folket mot 7. Den viktigste grunnen er at flere unge menn enn kvinner hadde reist til Amerika. Slik kan en tabell over alder fortelle om en reise.", navn: "Hullet i tallene" },
    `### Folk flytter fortsatt
    Å flytte *ut* av et land heter **utvandring**, eller emigrasjon. Å flytte *inn* heter **innvandring**, eller immigrasjon. Det er den samme personen, sett fra to kanter. Også i dag flytter folk på grunn av arbeid, familie, studier og trygghet. Den som må flykte fra krig eller forfølgelse, kalles **flyktning**. I dag kommer det flere til Norge enn det reiser fra landet. For hundre år siden var det omvendt.`,
    { snakk: "Tenk deg at familien din måtte flytte til et land der dere ikke kan språket, og at dere bare får ha med én koffert hver. Hva ville ha skjøvet dere til å reise? Hva ville ha trukket? Hva ville du ha lagt i kofferten som ikke er klær?" },
    { regel: "Folk flytter når noe skyver og noe trekker. Spør alltid tre ting: Hvorfor dro de? Hvordan ble det for dem? Og hva skjedde med dem som alt bodde der de kom?", navn: "Tre spørsmål om en reise" }
  ], oppg: [
    { grad: 1, sp: "Skyver eller trekker? a) Avlingen slår feil tre år på rad. b) Onkel skriver at lønna er høy. c) Gården er for liten til å deles. d) Staten gir bort jord.", svar: "a) skyver, b) trekker, c) skyver, d) trekker" },
    { grad: 2, sp: "Olava var 18 år i april 1893 og 77 år da hun kom på besøk i 1952. a) Hvilket år ble hun født? b) Hvor mange år hadde hun da vært borte?", svar: "a) 1875 (1893 minus 18; hun hadde altså alt hatt bursdag, eller vi regner omtrent). b) 59 år." },
    { grad: 3, sp: "Skriv svaret fra moren til Olava. Hun er stolt, men savner henne, og hun er redd for at Johan også skal reise. Vis minst én skyvkraft og én trekkraft i brevet.", linjer: 7, svar: "For eksempel: «Kjære Olava. Brevet ditt ble lest høyt her i går, og Johan har ikke snakket om annet siden. Han vil ha dine tre dollar uka. (trekk) Vi vet jo at det ikke er jord til ham her, for eldstebror skal ha plassen. (skyv) Men huset er stille nok som det er.»" },
    { grad: 4, sp: "Forklar hvordan utvandringen kunne være en sjanse for noen og et tap for andre. Bruk minst tre ulike grupper i svaret.", linjer: 6, svar: "For eksempel: Husmannsbarn fikk jord og bedre lønn. Foreldrene mistet barna sine og så dem kanskje aldri igjen. Urfolk mistet land og ble presset inn i reservater. De som ble igjen i Norge, fikk lettere arbeid og høyere lønn fordi det var færre om jobbene." },
    { grad: 5, sp: "Sammenlign Olava med en ung voksen som i dag flytter til Norge for å arbeide. Hva er likt, og hva er forskjellig? Tenk på reisen, kontakten med familien, språket, lovene og hvordan de blir møtt. Skriv en konklusjon.", linjer: 8, svar: "For eksempel: Likt: Begge vil ha bedre lønn, må lære et nytt språk, savner familien og sender ofte penger hjem. Begge kan bli møtt med fordommer. Forskjellig: Olava reiste i tre uker og kunne bare sende brev. I dag tar reisen noen timer, og man kan snakke sammen hver dag. I 1893 var grensene nesten åpne. I dag er det regler for hvem som får komme. Konklusjon: Grunnene til å reise er nesten de samme, men avstanden er blitt mye mindre." }
  ] },
  /* ---------- 3C ---------- */
  { navn: "Når teknologien flytter folk", km: "KM14685", inn: [
    `I 1974 ble Grenfoss Træsliberi lagt ned. Større fabrikker andre steder laget papiret billigere. Hamza har funnet folketallet i Grenfoss på en vegg i kommunehuset, og han har skrevet det av.`,
    { f: F.utvikling([[1865, 410], [1900, 2300], [1950, 4100], [1974, 4200], [1989, 3600], [2026, 3200]], { farge: "rod", d: -1, enhet: "innbyggere" }), t: "Folketallet i Grenfoss (oppdiktet, men mange norske industristeder har en kurve som ligner)." },
    `Kurven er en fortelling om **teknologi** og **livsgrunnlag**. Livsgrunnlaget er det folk lever av. Når det endrer seg, endrer nesten alt annet seg også: hvor folk bor, hvor mange barn de får, hvor gamle de blir, og hva de drømmer om.`,
    { tab: [["Livsgrunnlag", "Viktig teknologi", "Hvordan folk bodde"], ["Jakt, fangst og sanking", "Båt, spyd, ild", "Flyttet etter dyr og årstid"], ["Jordbruk og fiske", "Plog, seil, kvern", "Gårder spredt utover, få byer"], ["Industri", "Dampmaskin, vannkraft, jernbane", "Byer og tettsteder ved fabrikken"], ["Tjenester", "Bil, datamaskin, internett", "De fleste i og rundt byer"]], t: "Fire måter å leve av på i Norge. **Tjenester** er arbeid der du hjelper noen i stedet for å lage en vare: sykehus, skole, butikk, frisør." },
    `I dag arbeider rundt åtte av ti nordmenn med tjenester. Bare omtrent to av hundre arbeider i jordbruk, skogbruk og fiske, men de lager mer mat enn åtti av hundre gjorde i gamle dager. En melkerobot gjør det fem budeier gjorde.

    ### Et folk som blir eldre
    **Demografi** er læren om hvor mange mennesker det er, hvor gamle de er, og hvor de bor. En **befolkningspyramide** viser alderen på folket. De yngste ligger nederst.`,
    { rad: [{ f: F.pyramide([["0–9", 12.4, 12], ["10–19", 10.4, 10.1], ["20–29", 7.3, 8], ["30–39", 5.3, 6.3], ["40–49", 4.6, 5.3], ["50–59", 3.6, 4.1], ["60–69", 2.7, 3.1], ["70–79", 1.8, 2.1], ["80+", .5, .7]], { d: -1 }), t: "Norge i 1900" }, { f: F.pyramide([["0–9", 5.2, 4.9], ["10–19", 6.1, 5.7], ["20–29", 6.4, 6.1], ["30–39", 7.2, 6.9], ["40–49", 6.6, 6.3], ["50–59", 6.8, 6.5], ["60–69", 5.7, 5.6], ["70–79", 4.3, 4.6], ["80+", 2.1, 2.9]], { d: -1 }), t: "Norge i 2026" }], t: "I 1900 ligner figuren på en pyramide. I 2026 ligner den mer på en tønne. Kilde: SSB." },
    { eks: "Hva forteller de to pyramidene om livet i 1900 og i 2026?", los: ["*Se på bunnen.* I 1900 var søylene nederst svært brede. Omtrent hver tredje nordmann var under 15 år. I 2026 er det knapt hver sjette.", "*Se på toppen.* I 1900 var nesten ingen over 80. Nå er det 5 av 100.", "*Hvorfor?* Kvinner fikk i snitt fire til fem barn, men mange av barna døde. I dag får folk færre barn, nesten alle vokser opp, og vi lever lenger.", "*Hva betyr det?* Et samfunn med mange gamle trenger flere som arbeider i helse og omsorg, og det blir færre til å gjøre det. Det er en av de store sakene politikerne må finne svar på nå."] },
    { feil: "«Før i tida var alt bedre.»", rett: "Noe var kanskje bedre: mindre støy, mer fellesskap i bygda. Men i 1900 døde nesten hvert tiende barn før det fylte ett år. Et utsagn om «alt» er nesten alltid feil. Spør: Hva var bedre, og for hvem?" },
    { gjor: "Intervju en voksen som er over 60 år. Spør: Hva levde folk av der du vokste opp? Hvilken jobb hadde du aldri hørt om da du var barn? Hvilken jobb er borte nå? Hvilken oppfinnelse har endret hverdagen din mest? Skriv ned svarene, og sammenlign med det andre i klassen har funnet.", navn: "Spør en som husker" },
    `### Og nå?
    **Kunstig intelligens** er dataprogrammer som kan skrive, tegne, oversette og kjenne igjen bilder. Noen tror den vil gjøre at mange mister jobben, slik vevstolene tok arbeidet fra veverne. Andre tror den først og fremst vil hjelpe oss og skape nye jobber, slik det som regel har gått før. Ingen vet det sikkert ennå. Men historien gir oss tre gode spørsmål: Hvem får det bedre? Hvem får det verre? Og hva må vi bli enige om for at det skal gå bra?`,
    { f: H.notat("3 av 8.\n\nOlava: reiste for å få et liv.\n\nSpikrene henger etter årstall. Den tomme er nummer fem, rett etter billetten fra 1942.\n\nHaldis sier at mange i Grenfoss ikke liker å snakke om 1942.", "29. september") }
  ], oppg: [
    { grad: 1, sp: "Sett i riktig rekkefølge, fra eldst til nyest: tjenester, jakt og fangst, industri, jordbruk.", svar: "Jakt og fangst, jordbruk, industri, tjenester." },
    { grad: 2, sp: "Se på kurven over Grenfoss. a) Omtrent når var folketallet høyest? b) Hvor mange flere bodde det der i 1900 enn i 1865? c) Hva kan ha skjedd etter 1974?", svar: "a) Rundt 1974. b) 2 300 − 410 = 1 890 flere. c) Sliperiet ble lagt ned, så folk måtte reise for å finne arbeid andre steder." },
    { grad: 3, sp: "Tegn en enkel befolkningspyramide for en tenkt bygd der de unge flytter når de er 19 år, og nesten ingen flytter tilbake. Forklar formen.", linjer: 5, svar: "Pyramiden får et tydelig innhogg fra omtrent 20 til 40 år. Den er bred øverst fordi mange gamle bor igjen, og den blir smalere og smalere nederst, for det er de som er i tjue- og trettiårene, som får barn." },
    { grad: 4, sp: "Velg én teknologi, for eksempel jernbanen, traktoren, mobilen eller strøm. Skriv hvordan den har påvirket a) hva folk lever av, b) hvor de bor, c) hvordan de har det.", linjer: 6, svar: "For eksempel traktoren: a) Færre trengs i jordbruket, og flere arbeider i andre yrker. b) Folk har flyttet fra bygda til byer og tettsteder. c) Arbeidet er mindre slitsomt og maten billigere, men mange bønder arbeider mye alene." },
    { grad: 5, sp: "Du er rådgiver i en kommune der den største fabrikken nettopp har stengt. Skriv et forslag i tre punkter til hva kommunen bør gjøre det første året. Begrunn hvert punkt, og nevn hvem som kan bli uenig.", linjer: 8, svar: "For eksempel: 1) Tilby kurs og videreutdanning, for de fleste trenger ny kunnskap for å få ny jobb. Noen vil heller ha penger enn skole. 2) La nye bedrifter leie fabrikklokalet billig, så det ikke blir stående tomt. Andre bedrifter kan synes det er urettferdig. 3) Behold skolen og bussen, ellers flytter barnefamiliene. De som må betale mer i skatt eller avgift for det, kan bli uenige." }
  ] }
  ],
  sam: ["Den industrielle revolusjonen begynte i Storbritannia på 1700-tallet. Maskiner i fabrikker overtok arbeid folk før gjorde for hånd.", "I Norge kom industrien for alvor fra 1840-årene. Vannkraft og skog var viktigere enn kull.", "Industrien ga lønn og billigere varer, men også lange dager, barnearbeid og trange byer. Fagforeninger, streiker og nye lover gjorde forholdene bedre.", "Over 800 000 nordmenn utvandret til Nord-Amerika mellom 1825 og 1930. Noe skjøv, og noe trakk.", "Jorda i Amerika var ikke tom. Urfolk ble presset bort og inn i reservater.", "Når livsgrunnlaget og teknologien endrer seg, endrer det hvor folk bor, hvor gamle de blir, og hvor mange barn de får."]
}
]];
}
