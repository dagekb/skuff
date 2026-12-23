/* KRLE 9, kapittel 8: Medier og populærkultur, med lån nr. 9. Tegnehjelperne ligger på boka (v) i krle-9.js. Filmen, spillet, avisen og tellingen er diktet opp. */
{
BOKER["krle-9"].mer = [...(BOKER["krle-9"].mer || []), () => { const v = BOKER["krle-9"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, TING, seddel, notat, stolper, tidslinje, lys, mork } = v;
// Religion og populærkultur: tre veier
const treVeier = () => { const l = [["Religion i", "populærkulturen", ["Filmer, spill og", "sanger låner", "fortellinger og", "symboler."], FA.lilla], ["Populærkultur", "i religionen", ["Menigheter bruker", "pop, video og", "sosiale medier."], FA.sjo], ["Populærkultur", "som religion", ["Fans har faste", "sanger, steder", "og høytider."], FA.oker]]; return fig(640, 232, l.map(([a, b, t, f], i) => { const x = 4 + i * 213; return R(x, 4, 206, 224, lys(f, .88), 8, 2.4, f) + R(x, 4, 206, 66, f, 8) + R(x, 50, 206, 20, f, 0) + TL(x + 103, 32, [a, b], { s: 19, v: 800, f: i === 2 ? S : "#fff", lh: 24 }) + TL(x + 103, 104, t, { s: 18, v: 500, f: S, lh: 28 }); }).join(""), { maks: 620, alt: "Tre veier: Religion i populærkulturen, der filmer, spill og sanger låner fortellinger og symboler. Populærkultur i religionen, der menigheter bruker pop, video og sosiale medier. Populærkultur som religion, der fans har faste sanger, steder og høytider." }); };
// Hvordan et innlegg blir til et inntrykk
const kvern = () => { const l = [["Noen legger ut noe", "som gjør folk sinte", 160, 52], ["Mange svarer,", "også de som er uenige", 480, 52], ["Algoritmen viser det", "til enda flere", 480, 176], ["«Slik er de», tenker", "noen som ser det", 160, 176]]; return fig(640, 230, [["M292 52H342", 342, 52, 0], ["M480 88V136", 480, 136, 90], ["M348 176H298", 298, 176, 180], ["M160 140V92", 160, 92, 270]].map(([d, x, y, r]) => L(d, FA.rust, 5) + G(x, y, 1, P("M-4 -10L14 0L-4 10Z", FA.rust), r)).join("") + l.map(([a, b, x, y], i) => R(x - 132, y - 36, 264, 72, "#fffdf8", 8, 2.4, i === 3 ? FA.rust : "#8a7f6c") + TL(x, y - 5, [a, b], { s: 18, v: i === 3 ? 800 : 600, f: S, lh: 24 })).join(""), { maks: 600, alt: "Fire bokser i ring: Noen legger ut noe som gjør folk sinte. Mange svarer, også de som er uenige. Algoritmen viser det til enda flere. «Slik er de», tenker noen som ser det." }); };
return [
{ navn: "Medier og populærkultur", f: seddel(9, () => G(2, 0, .98, TING.merke79()), { av: "ingen. Kjøpt på tilbud, 79 kr.", dato: "2. desember 1999", naar: "til hvem?" }),
  laer: ["å finne religiøse symboler og fortellinger i film, spill, språk og reklame", "å drøfte når et lån er en hyllest, og når det sårer", "å forklare hvorfor nyheter og algoritmer gir et skjevt bilde", "å bruke pressens egne regler på en tekst om religion"],
  inn: [
    { les: "Frids liste, onsdag 23. september", av: "Rom 23. Til stede: alle tre", tekst: `**Først:** Kula ble hentet på lørdag. Sønnen til Risten hadde nesten ikke sovet, og han takket fire ganger. Nå henger den i en komse i Karasjok.

1. **Hva er det?** En Buddha med hull i hodet. I hullet skal det stå et telys. Prislappen sitter på: 79 kroner, «Zen-kos til stua».

2. **Hvem eier den?** Aud. Dette er den eneste tingen i skapet som er hennes egen.

3. **Hvem er lånt?** Ronja mener at det er bildet som er lånt. Da er spørsmålet «til hvem?» ikke dumt i det hele tatt.

4. **Hvem bør spørres?** Vi ringte Hanh Tran. Hun lo så lenge at vi trodde det var noe galt med linja. Så spurte hun om hullet *virkelig* var i hodet.` },
    `Boka du leser i, har så langt handlet om hva folk tror og gjør. Men de fleste nordmenn møter oftere religion på en skjerm, i en butikk eller i en overskrift enn i et tempel. Det møtet former hva vi tror at andre tror.`
  ],
  del: [
  { navn: "Lånt uten kvittering", km: "KM14622", inn: [
    `**Populærkultur** er film, serier, spill, musikk og nettkultur som når mange. Den er full av religion, også når ingen sier det høyt.`,
    { f: treVeier(), t: "Religion og populærkultur møtes på minst tre måter. Trafikken går begge veier." },
    `**Gospel** er et godt eksempel på den siste setningen. Den kristne musikken vokste fram i afroamerikanske kirker og har formet soul, rock og pop. Så har popen gått tilbake til kirka med trommesett og lysshow.

    ### Det du ikke hører at du sier
    Språket er fullt av lån. En **syndebukk** får skylden for det andre har gjort. Ordet kommer fra 3. Mosebok, der en geit symbolsk fikk folkets synder på seg og ble sendt ut i ørkenen. En **judas** er en forræder. Den som *vasker sine hender*, nekter for ansvaret, slik Pilatus gjorde. Når en avis skriver **David mot Goliat**, er det en liten mot en stor, enten det gjelder fotball eller strømselskaper. Fra India har vi *karma*, *guru*, *mantra* og *avatar*.

    Noen av ordene har forandret seg underveis. En *avatar* er i hinduismen en gud som stiger ned til jorda i en ny kropp. I et spill er det du som stiger ned.

    ### Allusjoner
    En skjult henvisning til en annen fortelling heter en **allusjon**. Kaller en forfatter romskipet «Arken», skal du tenke på Noah. Hvorfor låner så mange fra religionene? Fordi fortellingene er kjente, og fordi de handler om det største: liv og død, skyld og håp, godt og ondt. Den som kjenner originalen, ser mer.`,
    { les: "Den utvalgte", av: "Tekst på plakaten til en oppdiktet film", tekst: `Han ble født i en garasje, for hotellet var fullt. En mektig mann ville ha ham drept før han lærte å gå. Tolv fulgte ham. Én av dem solgte ham.

    *Tre dager senere begynner det på nytt.*

    **DEN UTVALGTE.** På kino i påsken.` },
    { eks: "Hvilke allusjoner finner du på plakaten, og hva gjør de?", los: ["**Finn:** Garasjen og det fulle hotellet (stallen og herberget), den mektige mannen (kong Herodes), tolv (disiplene), én som solgte ham (Judas), tre dager (oppstandelsen), påsken.", "**Forklar:** Alt peker mot fortellingen om Jesus i evangeliene. Ingen av ordene *Jesus*, *Gud* eller *kristen* er nevnt.", "**Vurder:** Allusjonene sier til publikum at denne mannen er mer enn han ser ut til. De sparer filmen for ti minutters forklaring. Noen kristne vil synes det er en fin hyllest, andre at det gjør det hellige til kinoreklame."] },
    `### Når et lån gjør vondt
    Hva så med Buddha og telyset? Det hellige bildet er gjort om til pynt. Når noe viktig fra en gruppe med lite makt blir brukt som pynt eller vare uten at de er spurt, kalles det ofte **kulturell appropriasjon**. Folk er uenige om hvor grensen går, også de det gjelder.

    I Thailand har organisasjonen Knowing Buddha hengt opp store plakater ved flyplassen i Bangkok. De ber turister om ikke å bruke Buddha som møbel, tatovering eller dørstopper. Hanh Tran så annerledes på det: «Buddha tåler et telys. Spørsmålet er hva *du* gjør når du tenner det.» Så ble hun stille litt. «Men ikke sett ham på do. Folk gjør det. Jeg har sett det i et blad.»`,
    { tab: [["Spør", "Peker mot hyllest", "Peker mot misbruk"], ["Hvem låner av hvem?", "Begge har noe å si", "Den sterke tar av den svake"], ["Er det gjort med kunnskap?", "Den som låner, vet hva det er", "«Det så bare kult ut»"], ["Hvem tjener på det?", "De det kommer fra, får noe igjen", "Alle andre tjener"]], t: "Tre spørsmål til et lån. Sjelden peker alle svarene i samme retning." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr uttrykkene, og hvor kommer de fra? a) en syndebukk b) å vaske sine hender c) en guru", svar: "a) en som får skylden for det andre har gjort, fra 3. Mosebok b) å nekte for ansvar, fra fortellingen om Pilatus og Jesus c) en læremester, fra religioner i India" },
    { grad: 2, sp: "Hvilken av de tre veiene er dette? a) En menighet sender gudstjenesten på video med popmusikk. b) Et spill har en demon med navn fra Bibelen. c) Supportere samles på samme sted hver søndag, synger de samme sangene og kaller gressmatta hellig.", svar: "a) populærkultur i religionen b) religion i populærkulturen c) populærkultur som religion" },
    { grad: 3, sp: "Er fotball en religion? Bruk *innhold* og *funksjon* fra 8. trinn, og kom fram til et svar.", svar: "Ser man på funksjonen, ligner det: fellesskap, ritualer, faste tider, sanger og følelser. Ser man på innholdet, mangler det noe: Fotballen svarer ikke på hvor vi kommer fra, eller hva som skjer etter døden. Man kan svare ja, nei eller «det ligner», hvis man sier hvilken definisjon man bruker." },
    { grad: 4, sp: "Hanh Tran tåler telyslykten. Knowing Buddha vil ha den bort. Begge er buddhister. Hvem skal en butikk høre på? Foreslå hva butikken bør gjøre, og begrunn.", svar: "For eksempel: Butikken bør høre på begge og velge det som sårer færrest uten å koste for mye. Den kan slutte å selge Buddha med hull i hodet, men beholde vanlige figurer, og skrive på skiltet hvem Buddha er. Man kan også mene at butikken er fri til å selge det den vil, så lenge den tåler kritikken." },
    { grad: 5, sp: "Lag en plakattekst på 40–60 ord for en oppdiktet film eller et spill med minst fire allusjoner til én religiøs fortelling. Ikke nevn religionen. Skriv en fasit under, og si hva du håper at allusjonene gjør med leseren.", svar: "Et godt svar har allusjoner som henger sammen og kommer fra samme fortelling, for eksempel Moses, Rama og Sita eller Siddharthas vei ut av palasset. Fasiten sier hva hver av dem peker mot. Håpet kan være at leseren skjønner hvem helten er, før det blir sagt." }
  ] },

  { navn: "Den vise munken uten navn", km: "KM14622", inn: [
    `«Han er alltid gammel», sa Frid. «Og han vet alltid alt. Og så dør han.»

    De satt og regnet opp religiøse folk de hadde sett på film. Munken som snakker i gåter. Presten som skjuler noe. Den strenge muslimske faren. Sjamanen med røyk rundt seg. Den jødiske vennen med mor på telefonen. Kacper sa at den eneste vanlige kristne han kom på, var naboen i en tegnefilm.

    En **stereotypi** er et fast og for enkelt bilde av en gruppe. Den trenger ikke være stygg. Problemet er at den blir *det eneste* bildet mange har. Hvordan en gruppe blir vist fram i film, spill og nyheter, kalles **representasjon**.

    Det går an å gjøre det annerledes. Våren 2017 hadde NRK-serien *Skam* en hovedperson som het Sana og var muslim. Hun var troende, morsom, sint og forelsket, gjerne i den samme episoden. Mange skrev at det var første gang de så en som lignet på dem selv. Hun var ikke der for å representere islam. Hun var der fordi serien handlet om henne.`,
    { les: "Tempelstorm", av: "Reklame for et oppdiktet spill", tekst: `I **Tempelstorm** finner du masker fra «de ville stammene» og selger dem for gull! Hver maske gir deg +10 i magi. Pass deg for sjamanen, han er alltid ute etter deg.

    Ny utvidelse: *Åpne graven og ta alt.*` },
    `Etter sju kapitler med Auds lån er det vanskelig å lese den reklamen uten å telle. Folket har ikke noe navn. Maskene er bare penger. Det eneste mennesket som vil verne dem, er skurken. Og «å ta alt fra graven» er noe som har skjedd på ordentlig, mange ganger.

    Spillet er ikke farlig. Ingen blir gravrøver av +10 i magi. Men hvis dette er den eneste gangen du møter ordet *sjaman* dette året, har det likevel lært deg noe.

    ### Å le av det hellige
    **Satire** kritiserer noe ved å gjøre det morsomt. En **karikatur** er en tegning som overdriver. Religion har vært et mål for satire så lenge begge har eksistert, for religion handler om makt, og makt tåler sjelden latter.

    Hva som er lov, har forandret seg. I januar 1980 ble Monty Python-filmen *Life of Brian* forbudt i Norge. Den ble regnet som blasfemisk, altså en krenkelse av det hellige. Senere samme år fikk den slippe til, med 18-årsgrense og enkelte replikker uten teksting. I Sverige ble den solgt som filmen som var så morsom at den var forbudt i Norge. I dag har vi ingen lov mot **blasfemi**. Det siste straffebudet ble fjernet i 2015.

    Du har altså lov til å gjøre narr av en religion. Du har ikke lov til å true folk eller hetse dem på grunn av religionen deres. Mellom de to ligger det et stort område som ikke handler om lov, men om dømmekraft. To spørsmål hjelper:

    1. **Sparker det oppover eller nedover?** Det er forskjell på å le av en leder med makt og å le av en gruppe som alt blir plaget på skolen.
    2. **Rammer det noe folk gjør, eller noe de er?**

    Karikaturer har også vært brukt til å spre hat. I tiårene før andre verdenskrig trykte vittighetsblader i mange land, også i Norge, tegninger av jøder med faste, stygge trekk. Etter hvert var tegningen det folk så når de så en jødisk nabo.`,
    { f: fig(640, 188, L("M40 96H600", "#a99f8c", 5) + P("M596 84L622 96L596 108Z", "#a99f8c") + [["En minister", 88, 0], ["En rik predikant", 216, 1], ["En lære", 342, 0], ["En hel gruppe", 464, 1], ["Én elev i klassen", 556, 0]].map(([t, x, n], i) => C(x, 96, 11, ["#5f8a63", "#8aa17a", "#d9a33a", "#cf7a45", "#b5533f"][i], 2.4, "#fffdf8") + TX(x, n ? 134 : 74, t, { s: 17.5, v: 700 })).join("") + TX(20, 24, "Har makt", { a: "start", s: 18, v: 800, f: SVAK }) + TX(620, 24, "Har lite makt", { a: "end", s: 18, v: 800, f: SVAK }) + TX(320, 174, "Spøken er den samme. Den som får den i fanget, er det ikke.", { s: 17.5, v: 500, f: SVAK }), { maks: 600, alt: "En linje fra «har makt» til «har lite makt» med fem mål for en spøk: en minister, en rik predikant, en lære, en hel gruppe og én elev i klassen." }), t: "Hvem ler du av? Plasseringen kan drøftes." }
  ], oppg: [
    { grad: 1, sp: "Hva betyr *satire*, *karikatur* og *representasjon*?", svar: "Satire: humor som kritiserer noe eller noen. Karikatur: en tegning som overdriver. Representasjon: hvordan en gruppe blir vist fram, for eksempel i film og nyheter." },
    { grad: 2, sp: "Finn tre ting i reklamen for *Tempelstorm* som gjør folket med maskene til en stereotypi.", svar: "De har ikke noe navn («de ville stammene»), religionen deres er bare magi som gir poeng, og den eneste personen er en farlig sjaman. At gravene kan tømmes, viser at ingen regner med at de har rettigheter." },
    { grad: 3, sp: "Hvorfor kan også en vennlig stereotypi, som den vise munken, være et problem? Hva kunne en manusforfatter gjort?", svar: "Munken blir bare et hjelpemiddel for helten og ikke et menneske. Forfatteren kunne gitt ham navn, en egen vilje, en dårlig dag, uenigheter med de andre munkene og en grunn til å være der som ikke handler om helten." },
    { grad: 4, sp: "«Hvis det er lov, er det greit.» Bruk skillet mellom lov og dømmekraft til å svare. Ta med ett eksempel fra skolen.", svar: "Loven sier hva staten kan straffe, ikke hva som er klokt eller snilt. Det er lov å lage en vits om maten til en medelev, men hvis det skjer hver dag, er det plaging, og skolen skal gripe inn. Man kan ha rett til å si noe og likevel gjøre rett i å la være." },
    { grad: 5, sp: "Skriv om *Tempelstorm* til et spill som er minst like spennende, men uten stereotypiene. Hvem er folket, hva vil de, og hva må spilleren gjøre? Høyst 150 ord. Forklar etterpå hva du endret, og hvorfor.", svar: "For eksempel kan spilleren være en ung kvinne fra folket som leter etter masker som ble tatt, og må overliste museer og samlere. Folket har navn, språk og uenighet om hva som skal skje med maskene. Forklaringen bør vise at spenningen nå kommer fra et ekte valg, og ikke fra at noen er «ville»." }
  ] },

  { navn: "Det du får se", ferd: ["kr9-kultur"], antall: [2, 2, 2, 1, 1], km: "KM14622 KM14620", inn: [
    `I låneboka, rett bak Buddha, lå en telling. 9A hadde i to uker i 1999 klippet ut alle avissaker om islam og sortert dem i bunker.`,
    { f: stolper([["Konflikt og kriminalitet", 14, FA.rust, "14"], ["Politikk og debatt", 9, FA.sjo, "9"], ["Høytider og kultur", 5, FA.salvie, "5"], ["Hverdagsliv", 2, FA.oker, "2"]], { venstre: 236, topp: "Antall saker (oppdiktet telling, 30 saker)" }), t: "Hver av sakene kan være helt sann. Det er *utvalget* som gir et skjevt bilde." },
    `Nyheter er det som *avviker*. At noe går bra, er sjelden en sak. «Hundrevis av millioner ba i går og gikk så hjem og spiste» kommer aldri på forsiden, enda det er det vanligste som skjer i islam hver eneste dag. Det er ikke noen skjult plan. Det er slik nyheter virker, og det må leseren vite.

    I tillegg har hver sak en **vinkling**: den siden journalisten har valgt å legge mest vekt på. De samme faktaene kan bli til flere historier:`,
    { tab: [["Overskrift", "Vinkling"], ["Naboer raser mot nytt tempel", "Konflikten"], ["Venter på å få feire sammen", "Menigheten"], ["Kommunen bryter egen frist", "Saksbehandlingen"], ["42 parkeringsplasser for lite", "Det det faktisk handlet om"]], t: "Fire overskrifter om det samme (oppdiktede) møtet i en kommune" },
    `### Pressens egne regler
    Norske redaksjoner har blitt enige om noen regler for god oppførsel, **Vær varsom-plakaten**. Punkt 4.3 gjelder deg når du skal skrive om noens tro:`,
    { f: F.kilde("Vis respekt for menneskers egenart og identitet, privatliv, etnisitet, nasjonalitet og livssyn. Vær varsom ved bruk av begreper som kan virke stigmatiserende. Fremhev ikke personlige og private forhold når dette er saken uvedkommende.", { slag: "nett", tittel: "Vær varsom-plakaten, punkt 4.3", hvem: "Norsk Presseforbund" }) },
    `*Stigmatiserende* betyr at noe setter et stempel på folk. En mann har kjørt for fort. Er det viktig at han er pinsevenn? Nesten aldri. Han er prest, og bilen tilhører menigheten? Da kan det være det. Prøven er enkel: Ville du skrevet det om han hadde tilhørt flertallet?

    ### Når ingen redaktør leser over
    På nettet er det ofte ingen redaktør. **Algoritmer** bestemmer mye av det du ser. De er laget for å holde på deg, og det som gjør folk opprørte, holder godt på dem.

    Frid, Kacper og Ronja gjorde en prøve. De søkte på det samme ordet, *Buddha*, på hver sin telefon. Kacper fikk et kampspill. Frid fikk en lampe til 299 kroner. Ronja, som hadde lest om Myanmar til samfunnsfag, fikk en video der noen ropte at alle buddhister er voldelige. Tre ungdommer i det samme rommet fikk se tre religioner. Ingen av dem fikk se Hanh Tran.`,
    { f: kvern(), t: "Slik kan ett innlegg bli til et inntrykk. Legg merke til at også de sinte motsvarene hjelper det videre." },
    { regel: "**Hvem** viser meg dette, og hva vil de? **Hva** er utelatt? **Hvordan** ville de som blir omtalt, ha fortalt det? Kan du ikke svare på det siste, har du ikke hørt på dem ennå.", navn: "Tre spørsmål før du deler" },
    { les: "Kvittering nr. 9", av: "Skrevet i låneboka", tekst: `**Telysholder, Buddha.** Ikke levert. Til hvem?

    Vi stemte. Kacper ville gi den til Hanh Tran. Hun sa nei takk, hun har en som er hel i hodet. Frid ville kaste den. Ronja sa at det er det eneste vi har sagt at vi *ikke* skal gjøre.

    Så sa hun: «Den er Auds. Hun er en långiver, akkurat som de andre. Og hun er den eneste vi ikke har ringt.»

    *Hvem har vi glemt å spørre?* Det ble helt stille. Vi har ringt sju eiere og aldri tenkt på å lete etter henne som skrev boka, for rektor sa «nok ikke blant oss», og det hørtes ut som et svar. «Nok» er ikke en kilde.` }
  ], oppg: [
    { grad: 3, sp: "Ta dette faktumet: «En moské i byen holdt åpent hus lørdag. 300 kom. To biler ble bøtelagt for feil parkering.» Skriv tre overskrifter med tre ulike vinklinger. Hvilken er mest rettferdig?", svar: "For eksempel: «300 på besøk i moskeen» (interesse), «Kaos da moskeen åpnet dørene» (konflikt) og «Her får naboene te og svar» (møtet mellom folk). Den første gir trolig det mest riktige bildet, for den nevner det de fleste opplevde. «Kaos» gjør to bøter til hovedsaken." },
    { grad: 4, sp: "Hvorfor hjelper det ikke alltid å svare sint på et hatefullt innlegg? Hva kan man gjøre i stedet?", svar: "Svar teller som interesse, så algoritmen kan vise innlegget til flere. Man kan rapportere det, støtte den det gjelder, i en egen melding, dele noe annet, eller svare kort og saklig for dem som leser uten å skrive. Noen ganger er det likevel viktig å si tydelig fra, så den som blir rammet, ikke står alene." },
    { grad: 5, sp: "Lag en undersøkelse slik 9A gjorde: Velg én religion eller ett livssyn, tell saker eller innlegg du ser i en uke, og sorter dem i 3–5 bunker. Skriv hva du fant, to svakheter ved metoden din og én ting som manglet helt.", svar: "Et godt svar har klare bunker, oppgir hvor og når du talte, og trekker ikke for store slutninger. Svakheter kan være at algoritmen har valgt ut for deg, at uka var spesiell, eller at det er vanskelig å plassere noen saker. Det som mangler, er ofte hverdagen, barn, eller at folk i gruppa får snakke selv." }
  ] },

  { navn: "Test deg selv", inn: [
    `Torsdag 2. desember 1999, den samme dagen som Aud kjøpte telysholderen, leste hun avisen med rød penn. Hun skrev opp alt som hadde med religion å gjøre.`,
    { les: "Løst ark 8: religion i avisen, 2. desember 1999", av: "Lokalavisen (oppdiktet), 28 sider", tekst: `**Side 1:** «Syndebukken går av.» *Handler om en kommunedirektør. Ingen geit.*

    **Side 5:** «Omstridt bønnerop.» *Den eneste saken i hele avisen der ordet religion blir brukt. En nabo, en politiker og en professor får uttale seg. Ingen som ber.*

    **Side 9, annonse:** «Himmelsk pris på ribbe.» *Himmelsk.*

    **Side 12, annonse:** «Finn din indre Buddha i vår nye sofa.» *Han satt på bakken.*

    **Side 17, dødsannonser:** *Fjorten stykker. Kors på ni, blomst på tre, noter på én og en fisk på én. Den siste var fisker, sa kona da jeg ringte. Eller kristen. «Begge deler», sa hun.*

    **Side 23, sport:** «David slo Goliat», «frelst på overtid», «hellig gress», «dommeren må gå kanossagang» og «Judas vendte hjem». *Fem på én side. Sportsredaksjonen kan mer Bibel og kirkehistorie enn niendeklassen min.*

    **Side 28, TV:** *Tre filmer. I alle tre redder en mann verden. I to av dem dør han først.*` },
    `Det mest interessante på arket er forskjellen på side 5 og side 17. På side 5 står det *om* religion, med overskrift og bilde. Der snakker tre personer om noen som ikke er til stede. På side 17 står det ingenting om religion, og likevel er det den siden der flest har valgt et symbol for det viktigste de vet.

    Skal du finne ut hva religion betyr for folk, må du altså lete begge steder: der ordet blir brukt, og der det ikke blir det.

    Aud gjorde også en ting en avisleser sjelden gjør. Hun ringte. Fisken i annonsen kunne være et gammelt kristent tegn, eller et tegn for et langt liv på havet. Hun gjettet ikke. Svaret hun fikk, viser hvor lite vi vet om symboler når vi ikke har spurt dem som valgte dem.

    ### Å analysere et medieinnslag
    Du kan få en film, en annonse, et spill eller en nyhetssak på prøven. Bruk den samme rekkefølgen hver gang, så glemmer du ikke noe:

    1. **Beskriv.** Hva ser og hører du? Ingen tolkning ennå.
    2. **Kjenn igjen.** Hvilke symboler, ord eller fortellinger er lånt, og hvor er de fra?
    3. **Forklar.** Hva betyr de der de kommer fra? Hva betyr de her?
    4. **Vurder.** Hva vil den som laget det? Hvem kommer til orde, og hvem mangler? Er lånet en hyllest, en spøk, en vare eller et angrep?

    De fleste hopper rett til punkt 4. Da blir svaret en mening om en ting man ikke har sett ordentlig på. Prøv å skrive minst to setninger på hvert av de tre første punktene før du mener noe som helst.`,
    { tab: [["Steg", "Annonsen på side 12"], ["Beskriv", "En sofa. Teksten sier «Finn din indre Buddha»."], ["Kjenn igjen", "Buddha, og tanken om å finne noe inni seg."], ["Forklar", "I buddhismen handler det om å våkne og å slippe begjæret. Her handler det om å kjøpe noe."], ["Vurder", "Annonsen snur meningen på hodet uten å merke det. Neppe ondt ment, men heller ikke gjennomtenkt."]], t: "Metoden brukt på én annonse" }
  ], oppg: [
    { grad: 1, sp: "Rett eller galt? a) Blasfemi er forbudt i Norge i dag. b) *Life of Brian* var en stund forbudt i Norge. c) Gospel vokste fram i afroamerikanske kirker. d) En allusjon er en feil i en tekst.", svar: "a) galt b) rett c) rett d) galt (en skjult henvisning til en annen fortelling)" },
    { grad: 2, sp: "Hvor kommer sportsordene fra side 23 fra? Finn opphavet til minst tre av dem.", svar: "David og Goliat: 1. Samuelsbok i Bibelen. Frelst: kristen tro. Judas: disippelen som forrådte Jesus. Kanossagang: En tysk konge måtte i 1077 gå til borgen Canossa og be paven om tilgivelse. Hellig gress: ordet *hellig* er brukt om en fotballbane." },
    { grad: 3, sp: "Hvem mangler i saken på side 5? Skriv to spørsmål journalisten burde ha stilt, og hvem de skulle vært stilt til.", svar: "De som ber, mangler. For eksempel: «Hva betyr bønneropet for deg?» til en som går i moskeen, og «Hvor ofte og hvor høyt skal det være?» til den som har søkt. Man kunne også spurt en nabo som ikke har noe imot det." },
    { grad: 4, sp: "Bruk de fire stegene på setningen «Finn din indre Buddha i vår nye sofa» *uten* å se på tabellen, og sammenlign etterpå. Hva fikk du med som Aud ikke hadde tenkt på?", svar: "Et godt svar beskriver før det vurderer. Noe du kan ha fått med, er at annonsen bygger på et bilde av buddhismen som ren avslapning, og at den ikke regner med at noen buddhister leser den." },
    { grad: 4, sp: "I tre filmer redder en mann verden, og i to av dem dør han først. Hvorfor går dette motivet igjen? Gi én religiøs og én ikke-religiøs forklaring.", svar: "Religiøs: Fortellingen om Jesus, som ofrer seg og står opp igjen, har formet fortellinger i Europa og Amerika i to tusen år. Ikke-religiøs: Et offer viser tydelig hva helten er villig til å gi, og en død helt som kommer tilbake, er god spenning. Forklaringene kan være riktige samtidig." },
    { grad: 5, sp: "Du er redaktør for skoleavisa. En elev vil skrive om en medelev som er sluttet i en streng menighet. Saken er viktig, og medeleven har sagt ja. Skriv en liste med fem ting du krever før du trykker den. Bruk punkt 4.3 og det du lærte i kapittel 4 og 7.", svar: "For eksempel: Medeleven får lese hele saken først og kan trekke seg. Menigheten får svare på kritikken. Vi skriver ikke «sekt», men hva som skjedde. Vi tar ikke med private ting om familien som ikke trengs. Vi skriver at andre i menigheten kan ha det annerledes. Og vi sier hvor man kan få hjelp. Et godt svar begrunner minst to av punktene." }
  ] }
  ],
  samf: v.hylle(8),
  sam: ["**Populærkultur** låner fortellinger, symboler og ord fra religioner. Trossamfunn bruker også populærkultur.", "En **allusjon** er en skjult henvisning. Den som kjenner originalen, ser mer.", "**Kulturell appropriasjon** er å bruke noe viktig fra en gruppe med lite makt uten respekt. Spør: Hvem låner, med hvilken kunnskap, og hvem tjener?", "En **stereotypi** er et for enkelt bilde. **Representasjon** er hvordan en gruppe blir vist fram.", "Det er lov å gjøre narr av religion i Norge, men ikke å true eller hetse folk. Lov og dømmekraft er to ulike ting.", "Nyheter er et **utvalg**, og hver sak har en **vinkling**. Det vanlige blir sjelden en sak.", "**Vær varsom-plakaten** sier at pressen skal vise respekt for livssyn og ikke trekke fram private ting som ikke hører til saken.", "**Algoritmer** sprer det som vekker følelser. Noe er ikke vanlig fordi du ser det ofte."] }
]; }];
}
