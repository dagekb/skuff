/* Samfunnsfag 7, kapittel 4: Krig og fred. Holocaust i Norge: SNL og HL-senteret. Døde: SSB. Konflikter og flukt: FN, UNHCR. Rettigheter: UNESCO/UNICEF, Reportere uten grenser 2026. */
{
const H = BOKER["samfunn-7"].h;
const PROTOKOLL = [["414", "25/11", "6 ruller papir", "Kvisla", "1 240 kg"], ["415", "26/11", "2 sekker mel", "Storåsen", "100 kg"], ["416", "26/11", "1 sykkel", "Vardmoen", "14 kg"], ["417", "27/11", "1 kasse symaskindeler", "Vardmoen", "31 kg"], ["418", "27/11", "3 melkespann, tomme", "Vardmoen", "21 kg"]];
// Konflikttrappa: slik blir en uenighet større, trinn for trinn
const trapp = () => { const L = [["Uenighet", "Vi vil ikke det samme.", "gronn"], ["Sak blir til person", "«Du er alltid sånn.»", "gul"], ["Vi slutter å snakke", "Vi snakker om hverandre.", "oransje"], ["Fiendebilde", "«De er alle like.»", "rod"], ["Skade", "Nå gjelder det bare å vinne.", "lilla"]]; return F.svg(560, 286, L.map(([n, t, f], i) => { const x = 6 + i * 74, y = 226 - i * 50; return `<path d="M${x} ${y}H552V${y + 50}H${x}z" fill="${FARGE[f]}" opacity=".78" stroke="var(--ink)" stroke-width="2"/><text x="${x + 14}" y="${y + 23}" font-size="16.5" font-weight="700" fill="#1d1a2f">${i + 1}. ${n}</text><text x="${x + 14}" y="${y + 41}" font-size="13.5" font-weight="600" fill="#1d1a2f">${t}</text>`; }).join(""), { alt: "En trapp med fem trinn: uenighet, sak blir til person, vi slutter å snakke, fiendebilde og skade.", maks: 520 }); };

BOKER["samfunn-7"].mer = [...(BOKER["samfunn-7"].mer || []), () => [

/* ==================== 4 KRIG OG FRED ==================== */
{
  navn: "Krig og fred",
  f: H.linjekart(),
  laer: ["Fortelle hvordan andre verdenskrig rammet Norge, og hvordan folk gjorde motstand", "Forklare hvordan jødene i Norge ble forfulgt, og hvorfor vi må kjenne til det", "Forklare hvordan FN virker, og sammenligne hvordan menneskerettighetene blir fulgt i ulike land", "Forklare hvorfor konflikter oppstår, og hva som gjør dem større eller mindre"],
  inn: [
    { rad: [{ f: H.billett({ fra: "Grenfoss", til: "Vardmoen", dato: "26. OKT. 1942", nr: "1187", klipt: false }) }, { f: H.bak("S.", "Reiste aldri.") }], t: "Billett nummer fire. Sammenlign den med de andre billettene i boka. Hva mangler?" },
    `«Den er ikke klippet», sier Tomine.

    Når konduktøren går gjennom toget, klipper han et hakk i billetten, så den ikke kan brukes igjen. Alle de andre billettene har et slikt hakk. Denne er hel.

    Haldis fra historielaget har tatt på seg brillene, men hun ser ikke på billetten. Hun ser ut av vinduet, mot perrongen. «Jeg vet hvem S. var», sier hun. «Han het Samuel, og han var skredder. Det finnes folk i Grenfoss som fortsatt ikke liker at vi snakker om det. Derfor skal vi gjøre det skikkelig.»

    Øverst ser du linjen slik den var da. Fra Vardmoen gikk det en sti gjennom skogen. Etter elleve kilometer sto du i Sverige.`
  ],
  del: [
  /* ---------- 4A ---------- */
  { navn: "Fem år under okkupasjon", ferd: ["sf7-krigen"], km: "KM14682", inn: [
    `### Hvordan kunne det bli krig?
    Første verdenskrig sluttet i 1918. Tyskland tapte, mistet land og måtte betale enorme summer til vinnerne. I årene etter ble millioner arbeidsløse. Mange var sinte og redde, og de lette etter noen å skylde på.

    Det utnyttet **Adolf Hitler** og partiet hans, nazistene. **Nazismen** gikk ut på at noen folkeslag var mer verdt enn andre, at én leder skulle bestemme alt, og at Tyskland trengte mer land. De ga jødene skylden for alt som var galt. Det var løgn, men løgnen ble gjentatt så ofte at mange begynte å tro på den. I 1933 fikk Hitler makten. I løpet av noen måneder forbød han alle andre partier.

    1. september 1939 angrep Tyskland Polen, og andre verdenskrig var i gang.`,
    { f: F.kart("norden", { d: -1, farg: { NO: "gul", SE: "gronn", DK: "graa" }, punkt: [["Oslo", 59.91, 10.75, "ink", "h"], ["Kristiansand", 58.15, 8, "ink", "v"], ["Stavanger", 58.97, 5.73, "ink", "v"], ["Bergen", 60.39, 5.32, "ink", "v"], ["Trondheim", 63.43, 10.4, "ink", "v"], ["Narvik", 68.44, 17.43, "ink", "v"], ["Kiruna", 67.86, 20.23, "rod", "h"]], linje: [{ p: [[67.86, 20.23], [68.44, 17.43]], farge: "rod" }], utsnitt: [56.5, 0, 70.5, 25], maks: 420, alt: "Kart som viser byene som ble angrepet 9. april 1940, og jernmalmen som gikk med tog fra Kiruna i Sverige til Narvik" }), t: "De svarte punktene viser noen av byene som ble angrepet tidlig om morgenen 9. april 1940. Den røde pilen viser hvor jernmalmen fra Sverige kom til havet." },
    `### Kongens nei
    Norge hadde erklært seg **nøytralt**, det vil si at landet ikke ville være med på noen av sidene. Det hjalp ikke. Tyskland ville ha havnene langs kysten og den svenske jernmalmen som ble skipet ut fra Narvik, for av jern lager man våpen. Natt til **9. april 1940** kom krigsskip og fly.

    Tyskerne krevde at kong Haakon skulle utnevne Vidkun Quisling, lederen for det norske nazipartiet Nasjonal Samling, til statsminister. Kongen sa til regjeringen at han heller ville gå av enn å si ja. Regjeringen støttet ham. Kampene i Norge varte i to måneder. Den 7. juni reiste kongen og regjeringen fra Tromsø til London og fortsatte arbeidet derfra.`,
    `### Hverdag i et okkupert land
    Å bli **okkupert** betyr at et annet land tar kontrollen med våpen. Skolen, butikken og toget gikk nesten som før. Men det var tyske soldater i gatene, over 300 000 av dem mot slutten av krigen. Avisene ble **sensurert**: Alt som sto der, måtte godkjennes på forhånd. Høsten 1941 måtte folk levere inn radioene sine. Mat, klær og sko ble **rasjonert**. Du fikk kjøpe bare det merkene i rasjoneringskortet ga deg lov til.

    ### Motstand
    Noen kjempet med våpen. **Milorg**, den hemmelige militære organisasjonen, hadde rundt 40 000 medlemmer da krigen sluttet. Andre sprengte jernbaner og fabrikker. Rundt 30 000 sjøfolk seilte på norske skip med mat, olje og våpen til de landene som kjempet mot Tyskland. Mer enn 3 000 av dem døde.

    Men mye av motstanden var uten våpen. I 1942 bestemte Quislings regjering at alle lærere måtte være med i en nazistisk organisasjon, og at alle barn skulle inn i en ungdomsbevegelse. Rundt 11 000 lærere skrev det samme korte brevet: De nektet. Over tusen ble arrestert, og mer enn seks hundre ble sendt til hardt arbeid i Kirkenes. Titusener av foreldre protesterte også. Da ga regjeringen opp planen. Lærerne hadde vunnet uten å løsne et skudd.`,
    { rad: [{ f: F.kilde("Endel av skolens lærere er av politiet blitt hentet til tjeneste. Myndighetene opplyser at alt foregår i ro og orden. Skolen holder stengt inntil videre på grund av mangel på brensel.", { slag: "avis", tittel: "Fra skolen", hvem: "Grenfoss Blad", naar: "mars 1942", tenkt: true }) }, { f: F.kilde("Fredag morgen blev tre av våre lærere arrestert fordi de har nektet å bli nazister. Hundrevis er tatt over hele landet. Skolene er IKKE stengt av mangel på ved. Les og gi videre. Brenn arket hvis noen banker på.", { slag: "avis", tittel: "Nytt fra London", hvem: "hemmelig avis, skrevet på maskin", naar: "mars 1942", tenkt: true }) }], t: "To kilder om den samme fredagen. Hvem har skrevet dem, og hva vil de at leseren skal tro?" },
    { eks: "Hamza skal finne ut hva som skjedde den fredagen. Han går fram slik:", los: ["*Hva er de enige om?* At noen lærere er borte, og at skolen er stengt. Det er trolig sant.", "*Hva er de uenige om?* Hvorfor lærerne ble tatt, og hvorfor skolen er stengt.", "*Hvem har grunn til å skjule noe?* Den ene avisen var sensurert og fikk ikke skrive hva den ville. Den andre var forbudt, og de som laget den, risikerte livet.", "*Kan den hemmelige avisen ta feil?* Ja. Den ville få folk til å gjøre motstand, og kan ha overdrevet. Derfor sjekker han mot en tredje kilde: listene over lærerne som ble sendt til Kirkenes."] },
    `### Ikke alle gjorde motstand
    De fleste prøvde bare å komme seg gjennom. Noen tjente penger på å bygge flyplasser og veier for tyskerne. Over 12 000 nordmenn meldte seg som soldater på tysk side, og omtrent en tredel av dem kom til fronten. Politiet i Norge fikk ordre fra nazistene, og mange fulgte dem. Etter krigen ble titusener straffet for landssvik.

    ### Slutten
    Høsten 1944 trakk tyskerne seg ut av Finnmark og Nord-Troms. De brente nesten alt og tvang omtrent 50 000 mennesker til å flytte. Over 20 000 rømte og levde vinteren gjennom i huler, gammer og båter. Mange av dem var samer og kvener.

    **8. mai 1945** var krigen over i Norge. Ute i verden fortsatte den til Japan ga seg i august, etter at USA hadde sluppet to atombomber over Hiroshima og Nagasaki. Over 10 000 nordmenn mistet livet i krigen. I hele verden døde mer enn 60 millioner, de fleste av dem ikke soldater.`,
    { f: F.tidslinje([[1939, "Krigen starter", "graa"], [1940, "Norge angrepet", "rod"], [1942, "Jødene arrestert", "lilla"], [1944, "Finnmark brennes", "oransje"], [1945, "Fred", "gronn"]], {}), t: "Fem år på én linje." },
    { visste: "Høsten 1940 begynte studenter i Oslo å gå med en binders på jakka. Den betydde «vi holder sammen», og snart var det mange som hadde en. Da okkupantene skjønte hva den sto for, kunne du bli arrestert for en binders. Noen byttet den ut med en kam i brystlomma: «Vi greier oss selv.»", navn: "Binders" },
    { regel: "Krig har nesten alltid flere årsaker: urett, frykt, maktbegjær og løgner som får vokse. Skill mellom det som *gjorde krigen mulig* (nød og hat) og det som *startet den* (angrepet på Polen).", navn: "Årsaker i to lag" }
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordene? a) okkupert b) sensur c) rasjonering", linjer: 3, svar: "a) At et annet land har tatt kontrollen med våpen. b) At noen bestemmer hva som får stå i avisene, og stopper resten. c) At hver person bare får kjøpe en bestemt mengde av en vare." },
    { grad: 2, sp: "Skriv to årsaker til at Tyskland angrep Norge, selv om Norge var nøytralt.", linjer: 2, svar: "Tyskland ville ha havnene langs kysten (blant annet til ubåter og krigsskip) og sikre jernmalmen fra Sverige som ble sendt ut fra Narvik." },
    { grad: 3, sp: "Lærerne hadde ingen våpen. Hvorfor virket motstanden deres likevel?", linjer: 4, svar: "For eksempel: De var mange som gjorde det samme på samme tid, så det var umulig å straffe alle uten at skolen stoppet. Foreldrene støttet dem. Da myndighetene arresterte noen, ble resten av folket sintere, ikke reddere." },
    { grad: 4, sp: "Skriv den lille notisen om lærerne slik en fri avis ville ha skrevet den, med to kilder som sier hver sin ting. Bruk høyst seks setninger.", linjer: 6, svar: "For eksempel: Tre lærere i Grenfoss ble arrestert fredag morgen. Politiet sier at de er hentet til tjeneste. Familiene sier at de ble tatt fordi de nektet å melde seg inn i den nye lærerorganisasjonen. Skolen er stengt. Kommunen oppgir vedmangel som grunn, men vaktmesteren sier at det er nok ved i kjelleren. Avisen har ikke fått svar fra lærerne selv." },
    { grad: 5, sp: "En mann i Grenfoss drev et sagbruk. I 1941 fikk han valget: selge planker til en tysk flyplass, eller stenge og si opp tjue arbeidere. Hva taler for og imot hvert valg? Hva tror du at du hadde gjort? Vær ærlig.", linjer: 8, svar: "For eksempel: Selge: Tjue familier får mat, og noen andre ville ha solgt plankene uansett. Men flyplassen hjelper okkupanten å vinne. Stenge: Han slipper å hjelpe fienden, men arbeiderne mister lønna, og tyskerne kan ta sagbruket. Noen fant en mellomting: Arbeide sakte, levere dårlige planker og melde fra til Milorg. Det er lett å være modig når man leser om det. Et godt svar viser at du ser hvor vanskelig det var." }
  ] },
  /* ---------- 4B ---------- */
  { navn: "Samuel", km: "KM14682 KM14689 KM14684", inn: [
    `Samuel var skredder. Han ble født i Litauen i 1901 og kom til Norge med foreldrene sine da han var fire år, fordi jøder ble forfulgt der de bodde. I 1930 åpnet han verksted i Storgata i Grenfoss. Han sydde dressen til ordføreren og drakten til korpset. Kona hans døde av sykdom i 1940. Etter det var det bare ham og datteren Judith, som var ni år i 1942 og gikk i tredje klasse på Grenfoss skole.

    Samuel er oppdiktet. Men det som skjedde med ham, skjedde med mennesker over hele Norge.

    ### Steg for steg
    Før krigen bodde det omtrent 2 100 jøder i Norge. De var leger, handelsfolk, musikere, håndverkere og skoleelever. **Antisemittisme**, hat og fordommer mot jøder, hadde funnes i Europa i mange hundre år. Nazistene gjorde den til lov. De begynte ikke med å drepe. De begynte med små skritt som gjorde at andre vente seg til det:`,
    { f: F.flyt(["Mai 1940: Jødene må levere inn radioene sine, over ett år før alle andre.", "1941: Noen mister retten til å arbeide i yrket sitt.", "Januar 1942: Alle jøder må ha en rød J stemplet i legitimasjonskortet og fylle ut et skjema om hva de eier.", "26. oktober 1942: Alle jødiske menn over 15 år skal arresteres. Alt de eier, blir tatt.", "26. november 1942: Kvinner, barn og gamle blir hentet."], { farger: ["gul", "gul", "oransje", "rod", "lilla"], d: -1 }), t: "Fem steg i Norge. J-en gjorde det lett for politiet å finne dem." },
    `### Mandag 26. oktober
    Samuel hadde hørt rykter. Den morgenen kjøpte han billett til Vardmoen med toget 9.40. Der skulle han finne en **grenselos**, en som kjente stiene og kunne vise dem over til Sverige. Så ville han komme tilbake og hente Judith.

    Lensmannen i Grenfoss hadde fått ordren samme morgen. Den kom fra tyskerne, men det var norsk politi som skulle utføre den. Han gikk til verkstedet, fant det låst og gikk til stasjonen. Samuel sto på perrongen med billetten i hånda.

    Billetten ble liggende igjen.

    Mennene fra Østlandet ble sendt til fangeleiren Berg utenfor Tønsberg. En måned senere, om morgenen **26. november 1942**, ble de fraktet til kaia i Oslo. Samtidig hentet politiet kvinner, barn og gamle, i Oslo mange av dem i drosjer. 529 mennesker ble tvunget om bord i skipet **Donau**. Fem dager senere var de i leiren **Auschwitz** i det okkuperte Polen. Kvinnene, barna og de gamle ble drept samme dag. Samuel levde til januar.`,
    { f: F.kart("europa", { d: -1, farg: { NO: "gul", SE: "gronn", PL: "graa", DE: "rod" }, punkt: [["Oslo", 59.91, 10.75, "ink", "v"], ["Stettin", 53.43, 14.55, "ink", "v"], ["Auschwitz", 50.03, 19.2, "ink", "h"]], linje: [{ p: [[59.7, 10.6], [57.8, 10.6], [56.1, 11.2], [54.8, 11.5], [54.3, 13.6], [53.6, 14.5]], farge: "bla" }, { p: [[53.43, 14.55], [51.8, 17], [50.1, 19.1]], farge: "rod" }], utsnitt: [47.8, 3, 60.4, 25], maks: 440, alt: "Kart over deportasjonen fra Oslo med skip til Stettin og med tog til Auschwitz" }), t: "Veien fra Oslo til Auschwitz. Blått er skip, og rødt er tog. Landegrensene er slik de er i dag. Den gangen var hele Polen okkupert." },
    `### Holocaust
    Å tvangssende mennesker ut av et land heter **deportasjon**. I alt ble 773 jøder deportert fra Norge. Færre enn førti av dem overlevde. Over tusen klarte å flykte til Sverige.

    I hele Europa drepte nazistene seks millioner jøder. Dette kalles **holocaust**. Det var et **folkemord**, et forsøk på å utrydde et helt folk. Nazistene drepte også flere hundre tusen romer og mange mennesker med funksjonsnedsettelser, og de fengslet politiske motstandere og homofile.`,
    `### Ulike roller
    Når vi spør hvordan noe slikt kunne skje, er det nyttig å se på hva hver enkelt gjorde. De som forsker på holocaust, bruker ofte ord som disse:`,
    { tab: [["Rolle", "Hva det kunne være i Norge i 1942"], ["Offer", "Den som ble forfulgt, arrestert eller drept"], ["Gjerningsmann", "Den som ga ordren, eller utførte den"], ["Medløper", "Den som kjørte drosjen, skrev listene eller kjøpte de stjålne møblene billig"], ["Tilskuer", "Den som så det, men ikke sa eller gjorde noe"], ["Hjelper", "Den som varslet, skjulte noen på loftet eller viste vei til grensa"]], t: "Samme person kunne ha flere roller. Noen politimenn arresterte om dagen og varslet andre om kvelden." },
    { tenk: "Lensmannen i Grenfoss sa etter krigen at han bare hadde fulgt ordre. Er det en god nok forklaring?", svar: "De fleste vil si nei. Alle mennesker har ansvar for det de gjør, også når noen har gitt en ordre. Samtidig kunne det være farlig å nekte, og mange visste ikke hva som skulle skje i Polen. Men de visste at uskyldige mennesker ble hentet. Forklaringen kan hjelpe oss å forstå ham, men den gjør det ikke riktig." },
    `### Judith
    «Hva skjedde med jenta?» spør Tomine.

    Haldis har brukt mange år på det. «Klara, som bodde ved siden av, tok henne til seg samme dag som faren ble arrestert. Tidlig om morgenen 26. november kom lensmannen dit også. Da var det ingen Judith i huset. Hun står ikke på lista fra Donau og ikke på noen av de andre listene heller. Jeg har spurt HL-senteret i Oslo, som vet mest om dette. Men ingen her har hørt noe om henne siden.»

    Hun legger fram en tung bok i brunt skinn. «Dette er alt jeg har fra stasjonen den høsten. **Godsprotokollen**. Der skrev de opp alt som ble sendt med toget, bortsett fra folk.»`,
    { f: H.protokoll("Grenfoss st. Avgående gods, nov. 1942", PROTOKOLL), t: "En halv side fra protokollen. De to nederste linjene er skrevet med en annen håndskrift enn resten." },
    `«Noen prøvde å redde symaskinen hans», sier Haldis og peker på nummer 417. «Det er i alle fall det jeg alltid har trodd.»`,
    { visste: "I fortauene i mange norske byer ligger det små steiner av messing med navn på. De heter snublesteiner. Hver av dem ligger der en jøde bodde, og forteller når han eller hun ble født, deportert og drept. I 2012 ba statsministeren om unnskyldning på vegne av Norge for det norske politiet og andre nordmenn hadde gjort.", navn: "Steiner med navn" },
    { regel: "Holocaust begynte med ord, så kom lister og lover, og til slutt drap. Derfor er det viktig å si fra tidlig, når noen blir gjort til «de andre».", navn: "Hvorfor vi husker" },
    `Dette er tungt å lese om. Det er det for voksne også. Hvis det blir med deg etterpå, så snakk med noen du stoler på. Du kan også ringe Alarmtelefonen for barn og unge på 116 111, hele døgnet.`
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordene? a) antisemittisme b) deportasjon c) folkemord", linjer: 3, svar: "a) Hat og fordommer mot jøder. b) Å tvangssende mennesker ut av et land. c) Et forsøk på å utrydde et helt folk." },
    { grad: 2, sp: "Les godsprotokollen. a) Hvor mange av varene skulle til Vardmoen? b) Hvilken var tyngst? c) Hvor mye veide ett tomt melkespann, hvis alle tre var like?", svar: "a) Tre: 416, 417 og 418. b) Papiret, 1 240 kg. c) 21 kg : 3 = 7 kg." },
    { grad: 3, sp: "Forklar hvorfor det røde J-stempelet i januar 1942 ble så farlig ti måneder senere, selv om det bare var et stempel.", linjer: 4, svar: "Stempelet og skjemaene ga politiet lister over hvem som var jøder, og hvor de bodde. Da ordren kom i oktober, var det lett å finne dem. Det viser hvorfor det kan være farlig at en stat registrerer folk etter religion eller hvem de er." },
    { grad: 4, sp: "En drosjesjåfør kjørte en familie til kaia 26. november. Etterpå sa han: «Jeg visste ikke hva som skulle skje med dem.» Hvilken rolle hadde han? Begrunn, og skriv hva du ville ha spurt ham om.", linjer: 5, svar: "For eksempel: Han var medløper, for han hjalp til å gjennomføre arrestasjonen, selv om han ikke bestemte. Men han kan også ha vært tvunget. Jeg ville ha spurt: Så du at det var barn? Kunne du ha sagt nei? Sa du noe til noen etterpå? (Andre roller kan godtas med god begrunnelse.)" },
    { grad: 5, sp: "Noen i Grenfoss mener at Samuels historie ikke hører hjemme i et museum på stasjonen, fordi barnebarna til lensmannen fortsatt bor i byen. Andre mener at den *må* være der. Skriv et svar som tar begge på alvor, og foreslå hvordan historien kan fortelles.", linjer: 8, svar: "For eksempel: Barnebarna har ikke gjort noe galt, og de skal ikke få skylden for det bestefaren deres gjorde. Men hvis vi lar være å fortelle, glemmer vi Samuel en gang til. Jeg foreslår at museet forteller hva som skjedde, og at det var norsk politi som gjorde det, uten å bruke lensmannens navn. Familien hans kan få lese teksten først og si hva de tenker. Teksten bør også fortelle om Klara, som tok til seg Judith." }
  ] },
  /* ---------- 4C ---------- */
  { navn: "Aldri mer", ferd: ["sf7-fn"], km: "KM14689 KM14692", inn: [
    `Lørdag 24. oktober 2026 henger det et blått flagg utenfor rådhuset i Grenfoss. Det er FN-dagen. To dager senere er det 84 år siden Samuel sto på perrongen. Det er mer enn en tilfeldighet at disse to historiene hører sammen.`,
    `### En klubb for alle land
    Da krigen sluttet i 1945, møttes femti land i San Francisco for å lage noe som kunne hindre den neste. Det ble **FN**, De forente nasjoner. I dag er 193 land med. Den første generalsekretæren, som leder arbeidet i FN, var nordmannen Trygve Lie.`,
    { tab: [["Del av FN", "Hvem og hva"], ["Generalforsamlingen", "Alle 193 land. Hvert land har én stemme, enten det heter India eller Island. Kan anbefale, men ikke tvinge."], ["Sikkerhetsrådet", "15 land. Kan vedta straffetiltak og sende fredsstyrker. USA, Russland, Kina, Storbritannia og Frankrike er alltid med og har **veto**: Sier ett av dem nei, blir det nei."], ["UNICEF", "Barn"], ["WHO", "Helse"], ["UNHCR", "Flyktninger"], ["WFP", "Mat til dem som sulter"]], t: "FN er mange organisasjoner. Fire av dem ser du nederst. Hovedkvarteret ligger i New York." },
    `Vetoretten er omstridt. De som forsvarer den, sier at de mektigste landene ellers ville ha forlatt FN, og at det kunne ha ført til krig mellom stormakter. De som er mot, sier at ett land kan stoppe alle de andre, også når det selv har begynt en krig. I februar 2022 la Russland ned veto mot et forslag som krevde at Russland trakk soldatene sine ut av Ukraina.`,
    `### Tretti artikler
    I 1948 vedtok FN **Verdenserklæringen om menneskerettigheter**. **Menneskerettigheter** er rettigheter du har fordi du er et menneske. Du trenger ikke å gjøre deg fortjent til dem. Tollef slår opp og leser med Samuels historie i hodet:`,
    { tab: [["Hva som skjedde", "Artikkel som ble skrevet etterpå"], ["Samuel ble arrestert uten å ha gjort noe galt.", "9: Ingen skal arresteres vilkårlig, altså uten god grunn."], ["Han fikk ikke forlate landet.", "13: Alle har rett til å forlate et land."], ["Verkstedet og sparepengene ble tatt.", "17: Alle har rett til å eie noe."], ["Han ble forfulgt for den han var.", "2: Rettighetene gjelder alle, uansett religion, hudfarge og kjønn."], ["Han ble drept.", "3: Alle har rett til liv, frihet og sikkerhet."]], t: "Erklæringen er nesten som et svar på krigen, punkt for punkt." },
    { f: F.kilde("Alle mennesker er født frie og med samme menneskeverd og menneskerettigheter.", { slag: "lov", tittel: "Verdenserklæringen, artikkel 1", naar: "1948" }), t: "Første setning i artikkel 1. Alle land som er med i FN, har lovet å arbeide for rettighetene." },
    { f: F.bilde("menneskerett", { navn: true, anim: false }), t: "Rettighetene gjelder for alle, over hele verden." },
    `I 1989 kom **Barnekonvensjonen**, som gir alle under 18 år egne rettigheter. Fire tanker går igjen i den: Ingen barn skal diskrimineres. Det som er best for barnet, skal telle mye. Barn har rett til liv og utvikling. Og barn har rett til å si meningen sin og bli hørt. I Norge er Barnekonvensjonen lov.

    ### Hvor godt blir rettighetene fulgt?
    Å skrive under er én ting. Å følge reglene er en annen. Se på to rettigheter i dag:`,
    { tab: [["Rettighet", "Her blir den fulgt godt", "Her blir den brutt"], ["Ytringsfrihet", "I Norge kan avisene kritisere regjeringen uten å spørre noen.", "I Eritrea finnes det ingen frie aviser, og journalister har sittet i fengsel i over 20 år uten rettssak."], ["Skolegang", "I Rwanda går omtrent like mange jenter som gutter på skole.", "I Afghanistan har jenter siden 2021 ikke fått gå på skole etter barneskolen."]], t: "Eksempler fra 2026. Kilder: Reportere uten grenser, UNESCO og UNICEF." },
    `Et land er sjelden bare bra eller bare dårlig. USA har sterk ytringsfrihet, men flere av delstatene har dødsstraff. Også Norge får kritikk. FNs barnekomité har flere ganger sagt at barn mellom 15 og 18 år som kommer alene til Norge for å søke beskyttelse, burde få like god omsorg som de yngre.

    FN har ikke noe verdenspoliti. Når et land bryter rettighetene, bruker FN rapporter, samtaler og press. Vanlige folk og organisasjoner som Amnesty skriver brev og lager oppmerksomhet. Det virker ikke alltid, men oftere enn man skulle tro, for få regjeringer liker å bli avslørt.`,
    { feil: "«Menneskerettighetene er noe som gjelder i fattige land.»", rett: "De gjelder likt i alle land, også i Norge. Og de blir brutt i rike land også. Det viktige er om folk kan klage, og om landet retter opp feilen." },
    { snakk: "Rettigheter kan stå mot hverandre. En avis vil skrive om en kjent person som er syk. Ytringsfrihet mot rett til privatliv: Hvem bør vinne, og hva avhenger det av?" },
    { regel: "Alle har menneskerettigheter, bare fordi de er mennesker. *Staten* har plikt til å passe på dem. FN passer på statene.", navn: "Hvem har rett, og hvem har plikt?" }
  ], oppg: [
    { grad: 1, sp: "Hvilken FN-organisasjon trengs? Skriv UNICEF, WHO, UNHCR eller WFP. a) En ny smittsom sykdom sprer seg. b) Familier har flyktet over grensa og trenger telt. c) Avlingen er ødelagt, og folk har ikke mat. d) Barn i et land mangler skolebøker og vaksiner.", svar: "a) WHO, b) UNHCR, c) WFP, d) UNICEF" },
    { grad: 2, sp: "I Generalforsamlingen stemmer 140 land ja og 5 nei til et forslag. I Sikkerhetsrådet stemmer 13 land ja, ett land lar være å stemme, og Kina stemmer nei. Hva blir resultatet hvert sted?", linjer: 2, svar: "I Generalforsamlingen blir forslaget vedtatt, men det er bare en anbefaling. I Sikkerhetsrådet faller forslaget, for Kina har veto." },
    { grad: 3, sp: "Hvilken av de fire tankene i Barnekonvensjonen handler det om? a) En dommer spør en elleveåring hvor han vil bo etter at foreldrene er skilt. b) En skole kan ikke nekte en elev plass fordi hun sitter i rullestol. c) Et barn får behandling på sykehus selv om familien er fattig.", linjer: 3, svar: "a) Å bli hørt. b) Ikke å bli diskriminert. c) Retten til liv og utvikling. (Det beste for barnet kan også nevnes i alle tre.)" },
    { grad: 4, sp: "Velg én rettighet, for eksempel skolegang, trosfrihet eller ytringsfrihet. Sammenlign hvordan den ble tatt vare på i Norge i 1942, i Norge i dag og i ett annet land i dag. Finn kildene selv.", linjer: 8, svar: "For eksempel ytringsfrihet: I Norge i 1942 var avisene sensurert, og folk ble fengslet for å lage hemmelige aviser. I dag kan alle kritisere regjeringen, men det er forbudt med trusler og hatefulle ytringer. I Eritrea finnes det ingen frie aviser. Det viser at rettigheter kan forsvinne og komme tilbake, også i Norge. Kilder: denne boka og Reportere uten grenser." },
    { grad: 5, sp: "Bør vetoretten i Sikkerhetsrådet fjernes? Skriv det beste argumentet for, det beste argumentet mot og din egen konklusjon.", linjer: 7, svar: "For eksempel: For å fjerne den: Ett land kan stoppe hjelp til millioner, og de fem landene ble valgt i 1945, da verden så annerledes ut. Mot: Uten veto kan stormaktene melde seg ut, og da har FN enda mindre makt. Min konklusjon: Retten bør begrenses, slik at et land ikke kan bruke veto når det selv er part i krigen." }
  ] },
  /* ---------- 4D ---------- */
  { navn: "Når uenighet blir farlig", km: "KM14682", inn: [
    `Ungdomsrådet krangler. Tollef vil si til politikerne at stasjonen må bli ungdomshus. Farah mener at de først må vite hva andre ungdommer vil. «Du skal alltid gjøre alt så vanskelig», sier Tollef. «Og du skal alltid bestemme», sier Farah. Så blir det stille.

    Det var en **konflikt**. En konflikt er en uenighet der partene føler at de vil hver sin ting, og at det betyr noe. Konflikter er ikke farlige i seg selv. Uten dem ville ingen ha fått stemmerett eller åtte timers arbeidsdag. Det farlige er måten de kan vokse på.`,
    { f: trapp(), t: "Konflikttrappa. Jo høyere du kommer, jo vanskeligere er det å gå ned igjen." },
    `Tollef og Farah kom til trinn 2 på under ett minutt. Da sluttet de å snakke om stasjonen og begynte å snakke om hverandre. Det samme mønsteret finnes mellom land. På trinn 4 ser man ikke lenger enkeltmennesker, bare «dem». Det heter å ha et **fiendebilde**, og det var det nazistene laget av jødene.

    ### Hvorfor blir det konflikt?
    De fleste konflikter, små som store, handler om én eller flere av disse tingene:
    - **Ressurser:** land, vann, olje, penger. Eller den siste plassen på laget.
    - **Makt:** hvem som skal bestemme.
    - **Verdier og identitet:** tro, språk, hvem vi er.
    - **Urett og frykt:** noe vondt som har skjedd før, eller redsel for at det skal skje.`,
    { eks: "Hvorfor angrep Russland Ukraina i februar 2022? Farah bruker de fire ordene.", los: ["*Verdier og identitet:* Russlands president sa at ukrainere og russere egentlig er ett folk. De fleste ukrainere er helt uenige. De har eget språk, egen stat og egen historie.", "*Makt:* Russland vil ikke at nabolandet skal knytte seg til EU og forsvarsalliansen NATO. Ukraina mener at det må de få bestemme selv.", "*Ressurser:* Ukraina har god jord, havner og mineraler.", "*Hva sier reglene?* FN-pakten forbyr land å ta land fra andre med makt. I mars 2022 stemte 141 land i Generalforsamlingen for å kreve at Russland trakk seg ut. Fem stemte mot.", "*Konklusjon:* Det finnes flere årsaker, men det var Russland som valgte å angripe. Å forklare noe er ikke det samme som å unnskylde det."] },
    `I desember 2026 var det forhandlinger, men ennå ikke fred. I **Sudan** begynte en krig i april 2023, da to militære ledere som hadde delt makten, ble uenige om hvem som skulle ha mest. I 2026 var over elleve millioner mennesker drevet hjemmefra. Det er den største fluktkrisen i verden, men du ser sjelden noe om den i norske nyheter. Også det er verdt å tenke over.

    ### Krig i nyhetene
    I en krig vil begge parter vinne tilliten din. De bruker ulike ord om det samme: Den ene siden kaller noen «frihetskjempere», og den andre kaller dem «terrorister». I konflikten mellom Israel og palestinerne, som har vart i mange tiår, har begge folk sterke bånd til det samme landområdet, og begge har mistet mange mennesker. Der er folk uenige også om hvilke ord som er riktige. Når du leser om krig, så spør: Hvem har talt? Hvem har fått komme til orde? Hva sier FN eller Røde Kors, som ikke er part i krigen?`,
    `### Terror
    **Terror** er vold mot uskyldige for å skape frykt og tvinge fram noe politisk. Den 22. juli 2011 ble Norge rammet. En norsk høyreekstrem mann drepte 77 mennesker, først med en bombe ved regjeringsbygningene i Oslo og så på Utøya, der Arbeidernes ungdomsfylking hadde sommerleir. De fleste av de drepte var ungdommer. Han mente at de var forrædere fordi de ville ha et samfunn med plass til alle.

    Dagene etterpå fylte folk gatene med roser. Gjerningsmannen fikk en vanlig rettssak og ble dømt til den strengeste straffen Norge har. Slik viste landet at det ville svare med lov og fellesskap, ikke med hevn. Men mange som overlevde, har fått trusler og hets i årene etterpå, og de ber oss om å fortsette å snakke om det hatet som lå bak.`,
    `### Veien ned trappa
    Hva hjelper? Det samme i skolegården og i verden:
    1. **Stopp opp.** Ingen løser noe på trinn 4.
    2. **Skill mellom sak og person.** «Jeg er uenig i forslaget», ikke «du er håpløs».
    3. **Spør hva den andre trenger**, ikke bare hva den andre krever.
    4. **Få hjelp av noen utenfra.** Å hjelpe to parter til å snakke sammen heter å **mekle**.
    5. **Lag en avtale** som begge kan leve med, og avtal hva som skjer hvis noen bryter den.`,
    { tenk: "To barn krangler om én appelsin og deler den i to. Etterpå viser det seg at det ene bare ville ha saften, og at det andre bare trengte skallet til en kake. Hva gjorde de feil?", svar: "De spurte ikke *hvorfor* den andre ville ha den. De så bare på kravet (hele appelsinen) og ikke på behovet (saft og skall). Hadde de spurt, kunne begge ha fått alt de trengte. Slik er det ofte i store konflikter også." },
    `Norge har hjulpet til i flere fredsforhandlinger, blant annet om Colombia, der staten og en opprørsgruppe skrev under på en fredsavtale i 2016 etter over femti år med krig. Avtaler holder ikke alltid. Men hver dag uten krig er en dag der noen får leve.

    Tollef kommer bort til Farah. «Hvorfor er det så viktig for deg å spørre de andre?» sier han. Hun tenker seg om. «Fordi ingen spurte oss da de la ned kinoen.» Det tar dem fem minutter å bli enige om å gjøre begge deler.`,
    { regel: "Sak, ikke person. Behov, ikke bare krav. Og jo tidligere du går ned trappa, jo kortere er veien.", navn: "Tre råd om konflikter" },
    { f: H.notat("4 av 8.\n\nSamuel kom aldri av gårde. Hvorfor henger billetten hans på en tavle om reiser?\n\nHaldis viste meg noe i dag. Symaskinen til Samuel står i kjelleren til historielaget. Hel. Ikke en skrue mangler. «Da må delene ha vært til en annen maskin», sa hun. Kanskje.\n\nDen tomme spikeren henger rett etter Samuel.", "30. oktober") }
  ], oppg: [
    { grad: 2, sp: "Hvilket av de fem rådene på veien ned trappa blir brukt her? a) «Vi tar en pause og snakkes i morgen.» b) En lærer sitter sammen med to elever som krangler. c) «Hva er det du er redd for skal skje?» d) «Vi bytter annenhver uke. Glemmer noen det, møtes vi igjen.»", svar: "a) Stopp opp. b) Få hjelp av noen utenfra. c) Spør hva den andre trenger. d) Lag en avtale." },
    { grad: 3, sp: "To oppdiktede aviser skriver om den samme byen i en krig. Den ene: «Frigjøringsstyrker tok tilbake byen.» Den andre: «Angripere tok byen med makt.» a) Hva er de enige om? b) Hvilke ord viser hvem de heier på? c) Skriv en nøytral setning.", linjer: 3, svar: "a) At byen har skiftet hender. b) «Frigjøringsstyrker» og «tok tilbake» mot «angripere» og «med makt». c) For eksempel: «Byen er nå kontrollert av soldater fra den andre siden.» Er det kjent hvem de er, bør navnet på hæren stå der." },
    { grad: 4, sp: "Du leser kommentaren: «Sånne som dem har alltid vært løgnere.» Skriv to kjennetegn som viser at dette er et fiendebilde. Skriv så et svar som ikke gjør konflikten verre.", linjer: 4, svar: "For eksempel: Den gjelder en hel gruppe («sånne som dem»), og den sier «alltid», som om ingen kan være annerledes. Svar: «Hva er det som har skjedd? Jeg kjenner flere som ikke er slik, så si heller hvem og hva du mener.»" },
    { grad: 1, sp: "Sett trinnene i konflikttrappa i rekkefølge fra lavest til høyest. a) «De er alle like.» b) Vi vil ikke det samme. c) Vi slutter å snakke. d) «Du er alltid sånn.»", svar: "b, d, c, a" },
    { grad: 2, sp: "Hva handler konflikten mest om: ressurser, makt eller verdier? a) To land vil begge bruke vannet i samme elv. b) To i klassen vil begge være kaptein. c) Naboene er uenige om det er greit å jobbe i hagen på søndager.", svar: "a) ressurser, b) makt, c) verdier. (Flere kan passe hvis du begrunner det.)" },
    { grad: 3, sp: "Skriv om setningene så de handler om saken og ikke om personen. a) «Du er så egoistisk!» b) «Du hører aldri etter!» c) «Bare idioter vil rive stasjonen.»", linjer: 4, svar: "For eksempel: a) «Jeg synes det er urettferdig at du fikk velge begge gangene.» b) «Jeg ble lei meg da du så på mobilen mens jeg snakket.» c) «Jeg er uenig i at stasjonen skal rives, for vi mister et hus mange er glade i.»" },
    { grad: 4, sp: "Velg en konflikt du har hørt om i nyhetene eller lært om i historien. Skriv a) hvem partene er, b) hva den handler om, c) hva som gjorde den større, d) hva som kunne ha gjort den mindre.", linjer: 8, svar: "For eksempel lærerne i 1942: a) Quislings regjering og lærerne. b) Makt og verdier: hva barna skulle lære, og hvem som skulle bestemme det. c) Regjeringen arresterte over tusen lærere. d) Den ble løst da regjeringen ga opp kravet. Hadde den hørt på protestbrevene med en gang, kunne arrestasjonene ha vært unngått." },
    { grad: 5, sp: "«Hvis alle bare kunne snakke sammen, ville det ikke bli krig.» Drøft påstanden. Når hjelper det å snakke? Når er det ikke nok?", linjer: 8, svar: "For eksempel: Å snakke hjelper når begge parter har noe å vinne på fred, og når de tidlig forstår hva den andre trenger. I Colombia førte år med samtaler til en avtale. Men i 1940 hadde Norge ikke noen strid med Tyskland å snakke om. Tyskland ville ha havnene uansett. Da trengs det også regler, andre land som står sammen, og noen ganger forsvar. Jeg mener at samtaler nesten alltid er verdt å prøve, men at de ikke alltid er nok." }
  ] }
  ],
  sam: ["Andre verdenskrig begynte 1. september 1939. Norge ble okkupert fra 9. april 1940 til 8. mai 1945.", "Mange gjorde motstand, både med og uten våpen. Lærerne nektet å følge nazistene, og regjeringen ga opp planen sin.", "Holocaust var et folkemord der nazistene drepte seks millioner jøder. Fra Norge ble 773 deportert, og færre enn førti overlevde. Norsk politi utførte arrestasjonene.", "FN ble stiftet i 1945 og har 193 medlemsland. I Sikkerhetsrådet har fem land veto.", "Menneskerettighetene gjelder alle. Staten har plikt til å passe på dem, og noen land bryter dem mye oftere enn andre.", "Konflikter handler ofte om ressurser, makt, verdier og frykt. De vokser når vi går fra sak til person, og de kan løses med samtale, mekling, avtaler og felles regler."]
}
]];
}
