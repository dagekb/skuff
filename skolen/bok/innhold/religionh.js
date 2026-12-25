/* Religion og etikk VG3, kapittel 8: Religionskritikk. Hode og tegnehjelpere står i religion.js.
   Marx 1844, Nietzsche 1882 og Amos er gjengitt for boka etter originalen. */
{
const K = BOKER["religion"].K, { I, LYS, FA, st, re, ci, te, tl, pil, flytt } = K;
// Xenofanes: oksen maler en gud, og den ligner på en okse
const okse = () => { const el = (x, y, a, b, f, v = 0) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" stroke="${I}" stroke-width="2"${v ? ` transform="rotate(${v} ${x} ${y})"` : ""}/>`;
  const hode = (x, y, f) => st(`M${x - 24} ${y - 22}q-30 -6 -26 -34q12 18 34 18Z`, "#f2ead8", 2) + st(`M${x + 24} ${y - 22}q30 -6 26 -34q-12 18 -34 18Z`, "#f2ead8", 2) + el(x - 40, y - 12, 15, 7, f, 16) + el(x + 40, y - 12, 15, 7, f, -16) + st(`M${x - 28} ${y - 26}q28 -16 56 0q6 34 -10 58h-36q-16 -24 -10 -58Z`, f, 2.2) + el(x, y + 34, 22, 14, "#e9c6a4") + ci(x - 9, y + 34, 3.4, I, 0) + ci(x + 9, y + 34, 3.4, I, 0) + ci(x - 14, y - 4, 4, I, 0) + ci(x + 14, y - 4, 4, I, 0);
  const lerret = re(352, 14, 230, 196, "#dbe9f3", 2, 3) + ci(467, 104, 70, "#f6dd8a", 0) + Array.from({ length: 16 }, (_, i) => { const v = i * Math.PI / 8; return st(`M${(467 + 76 * Math.cos(v)).toFixed(1)} ${(104 + 76 * Math.sin(v)).toFixed(1)}L${(467 + 88 * Math.cos(v)).toFixed(1)} ${(104 + 88 * Math.sin(v)).toFixed(1)}`, "none", 3, "#d9a43a"); }).join("") + hode(467, 112, "#b98a5e") + st("M366 206q4 -30 34 -26q12 -22 40 -12q26 -16 44 4q34 -14 46 10q32 -4 36 24Z", "#fff", 2);
  const staffeli = st("M392 210L366 296M542 210L568 296M467 210V292M340 212H594", "none", 7, "#8a5a2c");
  const kropp = st("M46 172q-24 10 -18 52", "none", 5, "#7a5638") + ci(27, 230, 7, "#5a3d28", 1.5) + st("M66 226V290H88V232M112 236V290H134V236M196 234V290H218V228M230 224V288H250V214", "#8a6242", 2.2) + el(148, 186, 106, 56, "#9a6e4a") + el(120, 172, 26, 16, "#f2ead8", -10) + el(178, 204, 18, 12, "#f2ead8", 14) + hode(268, 126, "#9a6e4a") + st("M276 168L342 142", "none", 6, "#c9a36b") + st("M338 136l16 4l-13 10Z", "#f6dd8a", 1.6);
  return F.svg(640, 304, st("M8 294H632", "none", 3) + staffeli + lerret + kropp, { alt: "En okse står foran et staffeli med en pensel i munnen. På lerretet har den malt en gud med strålekrans blant skyene. Guden har okseansikt.", maks: 560 }); };

BOKER["religion"].mer = [...(BOKER["religion"].mer || []), () => [
/* ==================== 8 RELIGIONSKRITIKK ==================== */
{
  navn: "Religionskritikk",
  f: K.blad(8, "20. oktober", 10, 31, ["Reformasjonsdagen", "og halloween"], K.bilder.kritikk(), "Gresskar på bakken ved kirka i Holmvær i skumringen, og et ark som er festet på kirkedøra."),
  laer: ["Gjøre rede for sentrale religionskritikere og hva kritikken deres gjelder", "Gi kritikken i sin beste form, og finne det beste svaret på den", "Skille mellom kritikk innenfra og utenfra med eksempler fra flere religioner", "Bruke samme målestokk på religiøse og sekulære livssyn"],
  inn: [
    `Den sjette stolen er opptatt igjen. Astrid Holm er 74 år, pensjonert bioingeniør, og har med seg en mappe. I mappen ligger et innbyggerforslag med 61 underskrifter.`,
    { les: "Innbyggerforslag til Kalenderutvalget", tekst: "Vi ber om at alle religiøse dager tas ut av kommunens kalender. Kommunen skal ikke dele ut påstander som ingen kan vise er sanne, gjennom skolen, til barn. Fyll plassen med søppeltømming og tannlege. Det er også viktig, og det er bevist.", av: "Laget for boka" },
    `«Du mener vi skal stryke alt?» sier Ragnhild.

    «Jeg mener dere bør kunne si hvorfor dere ikke gjør det,» sier Astrid.

    Hun vokste opp i en streng menighet lenger sør og gikk ut av den da hun var 22. Faren skrev ikke til henne på elleve år. Hun kan Bibelen bedre enn noen andre ved bordet, Ragnhild medregnet.

    Geir sier ingenting. Han sitter og ser ned i kaffen. Han er enig i nesten alt hun sier, og han liker det ikke.

    Lisa kommer tjue minutter for sent. Hun har støv i håret.`
  ],
  del: [
  /* ---------- 8A ---------- */
  { navn: "Oksene og gudene deres", ferd: ["re-kritikk"], km: "KM1910", antall: [1, 1, 1, 1, 0], inn: [
    `Rundt 500 år før vår tidsregning la en gresk dikter ved navn **Xenofanes** merke til at etioperne mente at gudene var mørke, mens trakerne mente at de hadde blå øyne og rødt hår. Hvis okser kunne male, skrev han, ville gudene deres sett ut som okser.`,
    { f: okse(), t: "Xenofanes i ett bilde. Kritikken er 2500 år gammel. Han trodde forresten selv på én gud, som ikke lignet på noen." },
    `Religionskritikk er altså ikke noe nytt, og den kommer ikke bare fra dem som ikke tror. For å holde orden på den kan du spørre hva den *går løs på*.`,
    { f: K.kort([["Er det sant?", ["Finnes det grunner til å tro?", "Hume, Russell, Dawkins"], "bla"], ["Er det godt?", ["Gjør læren folk bedre?", "Epikur, Nietzsche"], "rod"], ["Hvem tjener på det?", ["Hvem får makt?", "Marx, Voltaire"], "oransje"], ["Hvilket behov dekker det?", ["Hvorfor trenger vi det?", "Feuerbach, Freud"], "lilla"]]), t: "Fire slags kritikk. To kritikere kan være helt uenige med hverandre." },
    `### Er det sant?
    Skotten David **Hume** (1779) skrev om argumentet for at verden må ha en skaper fordi den er ordnet som en klokke. Verden ligner like mye på en plante, svarte han, og planter vokser av seg selv. Er den ordnet, er det dessuten ikke sikkert at det er *én* byggmester, eller at han var flink. Hume var **empirist**: Kunnskap må bygge på erfaring.

    Bertrand **Russell** skrev i 1952 at han kunne påstå at en tekanne av porselen går i bane rundt sola, så liten at ingen kikkert kan se den. Ingen kan motbevise det. Det gjør ikke påstanden rimelig. Poenget er at *bevisbyrden* ligger hos den som påstår noe. Richard Dawkins og de andre *nyateistene* tok opp tråden etter 2001 og la til at tro uten belegg også er farlig.

    *Et svar:* Tekanna er en ting blant andre ting. De fleste teologer mener ikke at Gud er det. For dem er han grunnen til at det finnes noe i det hele tatt. Da er spørsmålet et annet, og en kikkert hjelper lite. *Svar på svaret:* Hvis ingenting kan telle mot påstanden, hva sier den da?

    ### Hvis Gud er god
    **Teodiséproblemet** er det eldste og tyngste. Det knyttes gjerne til Epikur: Hvis Gud vil hindre det onde, men ikke kan, er han ikke allmektig. Hvis han kan, men ikke vil, er han ikke god. Kan og vil han begge deler, hvor kommer det onde fra?

    - *Den frie viljen:* Kjærlighet krever frihet, og frihet kan misbrukes. Men et jordskjelv har ingen fri vilje.
    - *Skolen:* Mennesket vokser gjennom motstand. Men noen dør før de rekker å vokse.
    - *Vi vet ikke:* I Jobs bok får den som lider, ingen forklaring. Han får et svar som ikke er et svar, og vennene som kom med gode forklaringer, får skjenn.
    - *Gud lider med:* Flere teologer etter 1945 svarte slik. En gud som sto utenfor leirene, var ikke lenger mulig å tro på for dem.
    - *Regnskapet:* I hinduisme og buddhisme gir karma et annet svar. Prisen er at det kan høres ut som om den som lider, har fortjent det.

    Merk at spørsmålet må stilles på nytt i hver tradisjon. En religion uten en allmektig og god skaper har ikke akkurat dette problemet. Den har andre.

    ### Tre som mistenkte
    På 1800-tallet skjedde noe nytt. Kritikerne sluttet å spørre om troen var sann, og begynte å spørre hva den *egentlig* var uttrykk for.

    Ludwig **Feuerbach** (1841) mente at mennesket tar det beste i seg selv, kjærlighet, klokskap og styrke, og plasserer det i himmelen. Så kneler det for det. Dette kalles **projeksjon**. Målet hans var å hente det ned igjen.

    Karl **Marx** (1844) var enig, men syntes Feuerbach stanset for tidlig. *Hvorfor* trenger folk en himmel?`,
    { les: "Marx om religionen", tekst: "Den religiøse nøden er både et uttrykk for den virkelige nøden og en protest mot den. Religionen er den trengte skapningens sukk, hjertet i en hjerteløs verden … Den er folkets opium.", av: "Karl Marx, 1844. Gjengitt for boka" },
    `De fleste har hørt den siste setningen. Få har hørt de foran. Opium var på den tiden først og fremst smertestillende. Marx håner ikke den som tar medisinen. Han vil fjerne det som gjør vondt. Kritikken hans er likevel hard: Den som er bedøvd, gjør ikke opprør.

    Friedrich **Nietzsche** (1882) lar et galt menneske løpe inn på torget med en lykt midt på dagen og rope at Gud er død, *og at vi har drept ham*. De som ler av ham, er ikke de troende. Det er de moderne, som ikke tror, men lever som om alt er som før. Uten Gud, sier han, forsvinner også grunnlaget for moralen dere arvet. Tør dere tenke det helt ut? Det han fryktet, var **nihilisme**: at ingenting er verdt noe.

    Sigmund **Freud** (1927) kalte religion en **illusjon**. Ordet betyr hos ham ikke *feil*. Det betyr en tro som bæres av et ønske. Vi vil ha en far som passer på.`,
    { visste: "1927 var et travelt år. I mars holdt Russell foredraget *Hvorfor jeg ikke er kristen* i London. Om høsten ga Freud ut boka om religionen som illusjon. Og 25. desember brente Ambedkar og tusenvis av daliter en hellig lovtekst i den indiske byen Mahad. Alt dette fyller hundre år i 2027." },
    { regel: "**Den genetiske feilslutningen** er å avvise en påstand på grunn av hvor den kommer fra.\n\nAt jeg *ønsker* at noen elsker meg, viser ikke at ingen gjør det. At troen dekker et behov, viser ikke at den er usann. Det viser heller ikke at den er sann.", navn: "Det beste svaret på mistanken" },
    { eks: "Bruk Freuds metode på ateisten. Holder den?", los: ["*Freuds form:* «Du tror fordi du ønsker en far.»", "*Snudd:* «Du tror ikke fordi du ønsker å være fri og slippe å stå til ansvar.» Noen troende tenkere har sagt nettopp det.", "*Hva skjedde?* Begge kan si det samme om hverandre, og ingen av dem har sagt noe om hvorvidt Gud finnes.", "*Så metoden er verdiløs?* Nei. Den kan få oss til å oppdage egne ønsker, og den som vet at han *vil* at noe skal være sant, bør sjekke en gang til. Det gjelder alle ved bordet.", "*Konklusjon:* Mistanke er et godt verktøy mot seg selv og et dårlig våpen mot andre."] },
    { feil: "Mange tror at Marx sa at religion er et narkotisk stoff som makten gir folket.", rett: "Marx skrev at religionen er *folkets* opium og hjertet i en hjerteløs verden. Den er lindring som vokser fram nedenfra av ekte nød. Problemet er etter hans syn at lindringen gjør nøden mulig å holde ut." }
  ], oppg: [
    { grad: 2, sp: "Hvilken av de fire slagene er dette? a) «Presten sa at det var Guds vilje at husmannen ikke eide jord.» b) «Undre bryter med alt vi vet om naturen.» c) «Å skremme barn med helvete er grusomt.» d) «Folk finner på et liv etter døden fordi de ikke orker å miste noen.»", svar: "a) Hvem tjener på det? b) Er det sant? c) Er det godt? d) Hvilket behov dekker det?" },
    { grad: 3, sp: "Hva svarer du Astrid? «Kommunen skal ikke dele ut påstander som ingen kan vise er sanne.» Bruk linjeprøven fra kapittel 1.", svar: "Hun har rett i prinsippet, og det er derfor linjeprøven finnes. «Jesus ble født i Betlehem» er en påstand som ikke alle kan gå god for. «Kristne feirer at Jesus ble født» kan sjekkes: Gå i kirken og se. Kalenderen deler altså ikke ut troen, men kunnskap om naboene. Astrid kan svare at *valget* av dager også sier noe: Hvorfor akkurat disse? Det er et sterkere argument enn det første, og utvalget har ikke et ferdig svar." },
    { grad: 4, sp: "Nietzsche mente at man ikke kan kaste ut Gud og beholde moralen hans. Hva svarer en humanist?", svar: "Mulige svar: Moral fantes før og utenfor kristendommen, for eksempel hos Aristoteles og Konfutse. Den kan begrunnes med at vi er sårbare og trenger hverandre, eller med fornuften (Kant). At verdier har en *historie* i kristendommen, betyr ikke at de *hviler* på den. Det ville vært en genetisk feilslutning. Nietzsche kan svare at humanisten da må vise hvorfor alle er like mye verdt, også de svake, og at det er en underlig ting å tro på hvis man bare ser på naturen. Dette er et av de punktene der humanismen har mest å svare for. Se kapittel 11." },
    { grad: 5, sp: "Velg ett av svarene på teodiséproblemet. Gi det så sterkt du kan, og si så hva det ikke klarer.", svar: "Eksempel, den frie viljen: En verden der ingen *kunne* skade noen, ville være en verden av dukker. Tillit, tilgivelse og mot forutsetter at det motsatte er mulig. Det svaret ikke klarer: Naturens ondskap (sykdom, flom) er ingens valg, og ofrene har ikke samtykket i å være prisen for andres frihet. Mange mener dessuten at et ferdig svar i seg selv er et overgrep mot den som lider, og viser til Jobs venner. Gode svar skiller mellom det *logiske* problemet (går det an?) og det *menneskelige* (kan jeg si dette til en mor?)." }
  ] },
  /* ---------- 8B ---------- */
  { navn: "Kritikk på hjemmebane", ferd: ["re-innenfra"], km: "KM1910", antall: [1, 1, 1, 1, 0], inn: [
    `«Kan jeg få lese noe?» sier Astrid. Hun trenger ikke å slå opp.`,
    { les: "En gud som er lei av fester", tekst: "Jeg hater og forakter festene deres. Jeg kan ikke tåle samlingene deres. … Få bort fra meg bråket av sangene deres, jeg vil ikke høre på harpespillet. Men la retten strømme som vann og rettferden som en elv som aldri tørker ut!", av: "Profeten Amos 5,21–24, forkortet. Gjengitt for boka", dikt: true },
    `«Dette står i Bibelen,» sier hun. «Det er Gud som sier det. Jeg synes han har et poeng om kalenderen deres.»

    Ragnhild ler høyt. Så blir hun alvorlig, for hun ser hva Astrid nettopp gjorde.

    ### To målestokker
    **Ekstern kritikk** måler en religion med noe utenfra: vitenskap, menneskerettigheter, en annen tro. **Intern kritikk** måler den mot dens *egne* idealer. Den første sier: «Dette er galt.» Den andre sier: «Dere lever ikke som dere lærer.» Den siste er ofte vanskeligst å riste av seg. Du kan avvise en fremmed målestokk. Du kan ikke så lett avvise din egen.

    Et menneske utenfor kan også bruke intern kritikk. Astrid er ikke troende, og hun kritiserte Ragnhild med Amos.`,
    { f: K.tidslinje([["ca. 750 f.Kr.", ["Amos: Offer uten rettferdighet er", "verdiløst"], "gul"], ["400-t. f.Kr.", ["Buddha: Handlinger gjør et menneske", "edelt, ikke fødsel"], "oransje"], ["1517", ["Luther: Tilgivelse kan ikke kjøpes"], "bla"], ["1828", ["Ram Mohan Roy grunnlegger", "Brahmo Samaj mot enkebrenning og", "kastetvang"], "oransje"], ["1849–1905", ["Muhammad Abduh: Islam må tolkes med", "fornuft for en ny tid"], "gronn"], ["1927", ["Ambedkar brenner lovboka som begrunner", "kaste"], "rod"], ["1973", ["Mary Daly: Når Gud er mann, blir mannen", "gud"], "lilla"]], { b: 150 }), t: "Kritikk innenfra gjennom 2700 år. Noen ville reparere huset. Noen flyttet ut." },
    `### Bli eller gå
    31. oktober 1517 gikk Martin **Luther** ut mot salget av *avlat*. Kirken solgte brev som skulle korte ned straffen for synd. Når pengene klang i kista, fløy sjelen ut av skjærsilden, sa selgerne. Luther var munk. Han ville reformere kirken og endte med å dele den. Samme Luther skrev senere hatefulle bøker om jødene og ba fyrstene slå ned bøndene. En som gjør opprør mot urett, kan også gjøre urett.

    I India kjempet **Ram Mohan Roy** mot skikken der enker ble brent med mannen. Han brukte hinduiske skrifter som bevis på at den ikke var påbudt, og britene forbød den i 1829. **Ambedkar** var født urørbar. 25. desember 1927 var han med på å brenne *Manusmriti*, en lovbok som begrunner kaste. I 1956 gikk han ut av hinduismen og ble buddhist, sammen med flere hundre tusen andre. Gandhi mente at kaste kunne renses. Ambedkar mente at huset måtte rives. Den samme uretten kan altså få to slags kritikere, og begge er innenfra.

    I islam mente **Muhammad Abduh** i Egypt at de lærde hadde stivnet i gamle svar, og at *ijtihad*, selvstendig tolkning, måtte åpnes igjen. Etter ham kom både liberale og strenge retninger. De er uenige om det meste, men like enige om at de siste hundreårene tok feil.

    ### Hvis Gud er en mann
    **Feministisk teologi** finnes i flere religioner. Mary **Daly** skrev i 1973 at når Gud er mann, blir mannen gud. Språket om Gud støtter et **patriarkat**, et samfunn der menn har makten. Hun forlot til slutt kristendommen. Elisabeth **Schüssler Fiorenza** ble værende og lette fram kvinnene i Det nye testamentet, som var strøket ut av historien uten at noen avis skrev om det. Judith **Plaskow** gjør et liknende arbeid i jødedommen og Amina **Wadud** i islam.

    **Svart teologi** (James Cone, USA) og **dalitteologi** i India spør hvem Gud står sammen med. Skeive troende i flere religioner spør hvorfor de skulle være skapt til å skjules.

    Og noen sier bare fra om det de har sett. I 2002 avdekket avisa Boston Globe hvordan Den katolske kirke hadde flyttet på prester som begikk overgrep mot barn. Mange av kildene var katolikker. *Varslere* får ofte høre at de skader fellesskapet. Det er overgrepet som skader det. Har du opplevd noe slikt, er det aldri din skyld. Alarmtelefonen har nummer 116 111.`,
    { eks: "«Taushet om overgrep er å beskytte kirken.» Svar med intern og med ekstern kritikk.", los: ["*Ekstern:* Overgrep er forbudt ved lov og bryter med barns rettigheter. Den som skjuler dem, kan bli medskyldig. Ingen organisasjon står over loven.", "*Intern:* Evangeliet lar Jesus stille et barn midt blant disiplene og si at den som tar imot barnet, tar imot ham. En kirke som ofrer barna for ryktets skyld, har byttet ut det hellige med seg selv. I bibelsk språk kalles det avgudsdyrkelse.", "*Hva gjør hver av dem?* Den eksterne kan håndheves av politi og domstol. Den interne kan forandre hva folk i menigheten *vil*.", "*Trenger man begge?* Ofte. Uten den eksterne kan lederne si at dette ordner de selv. Uten den interne kan de si at angrepet kommer fra fiender."] },
    `### Samme målestokk på alle
    Astrid snur seg mot Geir. «Du er så stille,» sier hun. «Hva med din egen gjeng?»

    Geir tenker seg om. «Hva mener du?»

    Hun teller på fingrene:

    1. Humanismen sier at alle mennesker er like mye verdt. *Hvor har dere det fra?* Filosofen John Gray mener at det er kristendom med Gud strøket ut.
    2. Dere setter mennesket øverst. Hva med alt annet som lever? Er det ikke bare en ny skaperkrone?
    3. Sovjetunionen erklærte seg for vitenskapen og stengte tusenvis av kirker, moskeer og synagoger. Prester ble skutt. Gudløshet er ingen garanti.

    «Det siste er ikke rettferdig,» sier Geir. «Vi er ikke Sovjet.»

    «Nei,» sier Ragnhild. «Og jeg er ikke inkvisisjonen.»

    Det er litt av poenget. **Den samme målestokken** må brukes på alle. Dømmer du andre etter det verste de har gjort, må du tåle å bli dømt slik selv. Kapittel 1 kalte det skjev sammenligning.`,
    { f: F.tabell([["Målestokk", "Spør troende", "Spør humanister"], ["Sannhet", "Hva bygger læren på?", "Hva bygger menneskeverdet på?"], ["Makt", "Hvem bestemmer?", "Hvem bestemmer?"], ["Handling", "Lever dere som dere lærer?", "Lever dere som dere lærer?"]]), t: "To av tre spørsmål er helt like. Det er meningen." },
    { feil: "Mange tror at bare den som står utenfor en religion, kan være objektiv.", rett: "Den utenfor har også et ståsted, med egne ønsker og blinde flekker. Den innenfor vet ofte mer om hvor det gjør vondt. Gode analyser bruker begge og sier hvor de står selv." },
    `### Lisa og bjelken
    Avstemningen går fem mot null for å beholde dagene. Men Astrid har fått dem til å si hvorfor, og Ida skriver det ned. Øverst på kalenderen, over januar, skal det stå: *Dette er dager noen feirer. Ingen må.* Astrid synes det er for lite. Hun nikker likevel.

    «Hvorfor kom du for sent?» sier Yusuf til Lisa.

    «Ringemotoren i kirka gikk i går. Kirkevergen ringte meg.» Hun legger telefonen på bordet. På skjermen er det en grov bjelke, og i den har noen skåret fire tall med kniv: **1842**.

    Ingen sier noe på en stund.

    «Det er et årstall til,» sier Lisa. «Det sitter en koblingsboks midt oppå det. Den ble skrudd fast i 1987 da de satte inn motoren. Jeg må ha strømmen av og lov fra kirkevergen for å ta den ned.»

    Ida går bort til tavla og flytter det røde garnet.`,
    { snakk: "Velg noe dere selv hører til: et lag, en skole, en musikksjanger, et parti, en tro. Kom med intern kritikk av det. Er det lettere eller vanskeligere enn å kritisere andres?" }
  ], oppg: [
    { grad: 1, sp: "Intern eller ekstern? a) «Skapelsesfortellingen passer ikke med geologien.» b) «Koranen sier at det ikke er tvang i religionen. Hvorfor tvinger dere?» c) «Dere kaller dere humanister, men dere hører ikke på noen.»", svar: "a) Ekstern. b) Intern, uansett hvem som sier det. c) Intern kritikk av et sekulært livssyn." },
    { grad: 2, sp: "**Test deg selv.** Hvem mente hva? Velg mellom Feuerbach, Marx, Nietzsche, Freud og Russell. a) Bevisbyrden ligger hos den som påstår noe. b) Vi har drept Gud og må tåle følgene. c) Vi legger det beste i oss selv over på Gud. d) Troen bæres av et ønske om en far. e) Religionen lindrer nød og protesterer mot den.", svar: "a) Russell. b) Nietzsche. c) Feuerbach. d) Freud. e) Marx." },
    { grad: 3, sp: "**Test deg selv.** Gandhi og Ambedkar kritiserte begge kaste. Forklar forskjellen, og finn et liknende par i en annen religion.", svar: "Gandhi ville rense tradisjonen og mente at urørbarhet var en forvrengning. Ambedkar mente at kaste var begrunnet i tekstene og ikke kunne skilles fra dem, og gikk ut. Liknende: Schüssler Fiorenza (ble værende i kristendommen) og Daly (gikk ut). Også Luther og de katolske reformvennene som ble i kirken, passer, selv om Luther ikke gikk frivillig, men ble bannlyst." },
    { grad: 4, sp: "**Test deg selv.** Ta punkt 1 i Astrids kritikk av humanismen. Gi det i sin beste form, og svar så godt du kan.", svar: "Beste form: At hvert menneske har lik og ukrenkelig verdi, er ikke noe naturen viser oss. Naturen gjør forskjell. Tanken har historisk vært begrunnet med at mennesket er skapt i Guds bilde. Tar man bort grunnen, henger verdien i lufta. Svar: Verdier kan ha én opprinnelse og en annen begrunnelse (genetisk feilslutning). Begrunnelsen kan være erfaringen av lidelse, gjensidighet eller fornuft. Også andre tradisjoner uten kristendom har tanken. Man kan innrømme at «menneskeverd» til sist er noe vi *velger* å stå på, og spørre om det er så annerledes enn tro. Geir ville kanskje sagt ja etter litt kaffe." },
    { grad: 5, sp: "**Test deg selv.** «Religionskritikk er det beste som har hendt religionene.» Drøft.", svar: "For: Profetene ble hellig skrift. Kritikken fra Hume og Kant tvang teologer til bedre begrunnelser. Marx fikk kirker til å ta fattigdom på alvor (frigjøringsteologien). Kritikk av makt har beskyttet barn. Mot: Kritikk har også vært påskudd for forfølgelse (Sovjet, hets mot minoriteter). Noe går i stykker for mennesker som mister troen, og det er ikke gitt at noe bedre kommer i stedet. Dessuten forutsetter påstanden at religion skal *forbedres*, og det er en religiøs reformators tanke, ikke Freuds. Et godt svar skiller mellom hvem kritikken treffer, hvem som framfører den, og hva slags makt de har." }
  ] }
  ],
  sam: ["Kritikk kan gjelde om religionen er sann, om den er god, hvem den tjener, og hvilket behov den dekker.", "Feuerbach: projeksjon. Marx: lindring av virkelig nød. Nietzsche: Moralen mister grunnlaget. Freud: ønsket om en far. Russell: Bevisbyrden er din.", "Teodiséproblemet spør hvordan en god og allmektig Gud kan tillate det onde. Ingen av svarene dekker alt.", "Den genetiske feilslutningen er å avvise noe på grunn av hvor det kommer fra.", "Intern kritikk måler en tradisjon mot dens egne idealer. Ekstern kritikk bruker en målestokk utenfra.", "Den samme målestokken må gjelde for religiøse og sekulære livssyn."],
  samf: K.kort([["Utenfra", ["Er det sant? Er det godt?", "Hvem tjener? Hvilket behov?"], "bla"], ["Innenfra", ["Lever vi som vi lærer?", "Amos, Luther, Ambedkar, Daly"], "gul"], ["Beste svar på mistanken", ["At vi ønsker noe, viser ikke", "at det er usant"], "gronn"], ["Det tyngste spørsmålet", ["God og allmektig: Hvor", "kommer det onde fra?"], "rod"], ["Bli eller gå?", ["Reparere huset, eller", "flytte ut av det"], "oransje"], ["Rettferdig kritikk", ["Beste form, samme mål", "på alle, også på oss"], "lilla"]], { n: 2 })
}
]];
}
