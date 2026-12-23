/* KRLE 7, kapittel 5: fornorskingen, jødene i Trondheim og Falstad, og rettighetene som kom etterpå. Alvorlig tone, og steinen blir liggende i sekken. */
{
BOKER["krle-7"].mer = [...(BOKER["krle-7"].mer || []), () => {
const { PAA, skisse, dagslutt, S, FA, G, P, L, C, El, R, TX, TL, HAND, INK, toning, fig, slump, mork, portrett, dagskort, flokk, aas, snitt, skog, gran, bjork, aapning, himmel, kortrad, logg } = BOKER["krle-7"].v();
const pyr = (x, y, k) => G(x, y, k, El(0, 1, 26, 5, "#00000033") + P("M-20 0L0 -30L20 0Z", "#a9aea6") + P("M0 -30L20 0H6Z", "#7e857e"));
const tynn = (x, y, h, f) => R(x, y - h, 9, h, f) + snitt(x, y - h, 9, h, 3, x | 0, "#ffffff33", 2);
const skogen = () => himmel("#dfe3cf", "#f4ecd0") + [...Array(26)].map((_, i) => tynn(14 + i * 38 + (i * 37 % 17), 236 + (i * 53 % 9), 250, i % 3 ? "#8b8670" : "#79745f")).join("") + aas(250, 26, "#8ea06a", 12) + P("M470 330C500 296 540 276 530 250C526 240 512 238 516 232L540 232C560 240 566 252 556 268C548 290 600 306 640 330Z", "#dccfa4") + [...Array(9)].map((_, i) => { const x = [20, 118, 226, 330, 704, 792, 868, 940, 610][i]; return R(x, 0, [26, 20, 30, 22, 24, 30, 20, 28, 16][i], 300 + i % 3 * 8, i % 2 ? "#5d5747" : "#6d6652") + snitt(x, 0, 20, 290, 9, i + 2, "#ffffff2e", 2.4); }).join("") + aas(318, 22, "#6f8a4c", 31) + pyr(180, 292, .8) + pyr(290, 300, 1) + pyr(414, 288, .7) + pyr(760, 304, 1) + pyr(906, 294, .8) + L("M0 60L260 330M180 0L470 300M420 0L640 230", "#fffbe033", 40);
const hus = (x, y, k, ekstra, dor) => G(x, y, k, P("M-88 0V-60H88V0Z", "#eadfc3") + P("M-96 -60L-74 -88H74L96 -60Z", "#8a4632") + P("M-26 0V-78H26V0Z", "#f3ead2") + P("M-32 -78L0 -108L32 -78Z", "#7a3b2a") + [-74, -50, 38, 62].map(a => R(a, -48, 14, 20, "#59707a")).join("") + R(-9, -66, 18, 18, "#59707a") + R(-9, -30, 18, 30, dor || "#4a3a2c") + (ekstra || ""));
const gjerde = L("M-108 6V-40M-72 6V-40M-36 6V-40M0 6V-40M36 6V-40M72 6V-40M108 6V-40", S, 3.4) + L("M-108 -34H108M-108 -20H108M-108 -6H108", S, 1.8) + L([...Array(17)].map((_, i) => `M${-104 + i * 13} -37l5 6M${-104 + i * 13} -23l5 6`).join(""), S, 1.6);
const femhus = () => fig(900, 206, [["1895–1941", ["skolehjem for gutter"], ""], ["1941–1945", ["fangeleir for", "nazistene"], gjerde, "#22262b"], ["1945–1949", ["fangeleir for dem", "som hjalp nazistene"], gjerde, "#22262b"], ["fra 2006", ["senter for historie og", "menneskerettigheter"], P("M-9 0V-30L-22 -24V6Z", "#c98d5e") + R(-9, -30, 18, 30, "#f7dfa0"), "#f7dfa0"]].map(([a, t, e, d], i) => { const x = 112 + i * 225; return hus(x, 128, .92, e, d) + TX(x, 158, a, { s: 19, v: 800, f: PAA(FA.rust) }) + TL(x, 178, t, { s: 15.5, v: 600, lh: 18, f: INK }); }).join("") + L("M0 129H900", "#b9a888", 3), { maks: 760, alt: "Huset på Falstad gjennom tidene: skolehjem for gutter fra 1895, fangeleir for nazistene 1941–1945, fangeleir for dem som hjalp nazistene 1945–1949, og senter for historie og menneskerettigheter fra 2006." });
const trinnNed = l => { const h = 96, w = 780; return fig(w, l.length * h - 6, l.map(([a, t], i) => { const x = i * 34; return G(x, i * h, 1, R(1.5, 1.5, w - l.length * 34 + 20, h - 14, ["#f4e8cf", "#e6d8bb", "#cfc2a6", "#a79c86", "#6d675c"][i], 5, 2) + TX(20, 36, a, { a: "start", s: 19, v: 800, f: i > 3 ? "#ffe2b0" : i > 2 ? "#74220f" : FA.rust }) + TX(20, 63, t, { a: "start", s: 17, v: 600, f: i > 3 ? "#fff" : S })); }).join(""), { maks: 700, alt: l.map(q => q.join(": ")).join(". ") }); };
const tilfra = () => { const boks = (x, f, t, l) => G(x, 0, 1, R(1.5, 1.5, 361, 215, FA.papir, 8, 2) + P("M1.5 10Q1.5 1.5 10 1.5H354Q362.5 1.5 362.5 10V46H1.5Z", f) + TX(182, 32, t, { s: 21, v: 800, f: "#fff" }) + l.map((q, i) => C(26, 74 + i * 34, 5, f) + TX(42, 80 + i * 34, q, { a: "start", s: 17, v: 500 })).join("")); return fig(780, 218, boks(0, FA.djup, "Frihet til", ["å tro og å skifte tro", "å be, synge og feire", "å kle deg slik troen din sier", "å fortelle andre hva du tror"]) + boks(416, FA.rust, "Frihet fra", ["å bli tvunget til å tro", "å bli straffet fordi du slutter", "å måtte være med på bønn", "å måtte si hva du tror"]), { maks: 700, alt: "Frihet til: å tro og å skifte tro, å be, synge og feire, å kle deg slik troen din sier, å fortelle andre hva du tror. Frihet fra: å bli tvunget til å tro, å bli straffet fordi du slutter, å måtte være med på bønn, å måtte si hva du tror." }); };

const kap5 = { navn: "Det som ble tatt", f: aapning(5, skogen(), "En lys furuskog med en smal sti. Mellom trærne står det noen små pyramider av stein."), laer: [
  "forklare hvordan fornorskingen rammet språk og tro",
  "fortelle hva som skjedde med jødene i Trondheim under krigen, steg for steg",
  "forklare hva religionsfrihet og ytringsfrihet er",
  "skille mellom å kritisere en tanke og å angripe mennesker"
], inn: [
  { les: "Loggbok for lag 4, dag 5", av: "Skrevet av Vy", f: dagskort("vy", 5, "fredag 11. juni", "11 km å gå", "Vindstille", ["Hvordan husker vi noe", "vi ikke har opplevd?"]), tekst: `Jeg tegner hver dag. I dag har jeg en tom side. Den skal være tom.

Vi har gått gjennom en skog der det ble gjort noe forferdelig. Fuglene sang likevel. Det syntes jeg først var galt av dem.

Hawra lurte på om steinen vår skal ligge på en grav. Hun hadde lest at mange jøder legger en stein når de besøker graver. Det finnes mange forklaringer på hvorfor. En av dem er at en stein varer lenger enn blomster.

«Kanskje», sa Eivor. «Men da må vi vite hvilken grav.»

Ingen hadde lyst til å leke detektiver i dag. Vi tok posen med, og Brage bar den. Den ble i sekken.` }
], del: [
  { navn: "Trommen som ble tatt", ferd: ["kr7-fornorsking"], antall: [1, 2, 1, 1, 1], inn: [
    `Fra Laberget fikk lag 4 følge av Maajja. Hun er sørsame fra Snåase, som på norsk heter Snåsa, og hun skulle til Tråante. Det er Trondheim på sørsamisk.

«I februar 1917 kom rundt 150 mennesker til Trondheim for å holde det første store samiske landsmøtet», fortalte hun. «Tippoldemoren min var der. Hun tok tog. Jeg går. Hun ville sagt at det var dumt.»`,
    { f: portrett("maajja"), side: true },
    `Møtet varte fra 6. til 9. februar. En av dem som fikk det til, var Elsa Laula Renberg, en sørsamisk kvinne som kjempet for rettigheter til samer. Derfor er 6. februar i dag **samenes nasjonaldag**.

### Troen før kirken
Samene er et **urfolk**. De bodde her før Norge ble en stat. I **samisk religion** var naturen full av krefter man måtte være på talefot med. Sola het *Beaivi* på nordsamisk. *Sáráhkká* hjalp de fødende og bodde under ildstedet. En **noaidi** var en religiøs ekspert som kunne søke råd hos maktene, ofte med tromme. Steder der folk ofret, heter **sieidi**.`,
    { f: F.bilde("runebomme", { navn: true, anim: false, maks: 440 }), t: "En tromme slik de ofte så ut i sør, med sola midt på." },
    `Det meste som er skrevet om dette, ble skrevet av prester som ville ha slutt på det. Husk det fjerde spørsmålet fra kapittel 3: Hva sier kilden *ikke*?

### Mannen fra Varanger
I 1691 ble trommen til noaidien **Anders Poulsen** tatt fra ham. Han var en gammel mann og måtte forklare figurene for retten i Vadsø. Han ble drept i fangenskap før dommen kom. Trommen havnet i København. I 1979 fikk museet i Karasjok *låne* den. Først i 2022 fikk samene den tilbake som sin egen, 331 år etter at den ble tatt.

### Prester på hver sin side
**Misjon** er arbeid for å spre en tro. Fra 1716 ledet **Thomas von Westen** en stor misjon blant samene, med base i Trondheim. Mange trommer ble ødelagt. Samtidig ville von Westen at samer skulle få undervisning på samisk.

Rundt 1850 snudde staten. Nå skulle alle bli norske. På skolen måtte barna snakke norsk, også de som ikke kunne et ord. Noen måtte bo på internat langt hjemmefra. Denne politikken heter **fornorsking**, og den rammet også kvener og skogfinner.

På samme tid spredte det seg en kristen vekkelse i nord, startet av presten **Lars Levi Læstadius**, som selv hadde samiske røtter. I de **læstadianske** forsamlingene ble det talt på samisk og finsk. Der fikk språkene leve da skolen sa nei.`,
    { tab: [["", "Kirke og misjon tok", "Kirke og misjon ga"], ["Språk", "Senere var kirken med på at bare norsk skulle gjelde.", "Tidlig ble det laget bøker på samisk. I forsamlingene levde språket videre."], ["Tro", "Trommer ble brent, og den gamle troen ble kalt ond.", "Mange fant en tro og et fellesskap de ble glad i."]], t: "Den samme religionen kunne både ta fra folk noe og gi dem noe." },
    `### Flere som skulle endres
Romanifolket/taterne var for det meste kristne. Likevel drev en kristen organisasjon barnehjem og arbeidskolonien **Svanviken** for staten, der familier ble holdt og kontrollert. Mange barn ble tatt fra foreldrene. I 1934 ble norske rom nektet å reise hjem til Norge, og mange av dem ble siden drept av nazistene. Det var aldri barnas skyld.

### Å gjøre opp
I 1997 sa Kirkemøtet i Den norske kirke at kirken hadde vært med på uretten mot samene. I 2023 leverte en kommisjon en stor rapport om fornorskingen, og i 2024 ba Stortinget samer, kvener og skogfinner om unnskyldning. Mange er glade for det. Mange sier også at ord må følges av noe mer, som lærere og bøker på språkene.`,
    { eks: "«Hva tror samene på?» spurte Jorid. Hvordan svarte Maajja?", los: ["«**Hvem** da?» Hun talte på fingrene: Onkelen er kirketjener. Naboen er læstadianer. Søsteren vil lære mer om den gamle troen. Selv er hun ikke sikker.", "«**Når** da?» I 1650, i 1900 og i dag er tre ulike svar.", "«Spør heller hva *noen samer* tror, eller hva *jeg* tror. Vi er ikke enige om kaffen engang.»"] }
  ], oppg: [
    { grad: 2, sp: "Hvor mange år gikk det fra trommen ble tatt, til den ble *lånt* ut til Karasjok?", linjer: 1, svar: "1979 − 1691 = 288 år." },
    { grad: 3, sp: "Forklar hvordan læstadianismen kunne hjelpe det samiske språket, selv om den var en kristen vekkelse.", linjer: 3, svar: "Eksempel: Skolen tillot bare norsk, men i de læstadianske forsamlingene ble det talt på samisk og finsk. Da fikk folk bruke språket sammen og høre det i noe som var viktig for dem." },
    { grad: 4, sp: "Museet i Karasjok fikk først låne trommen og så eie den. Hva er forskjellen, og hvorfor var den så viktig for mange?", linjer: 4, svar: "Eksempel: Når du låner noe, bestemmer en annen, og du må be om lov. Trommen var tatt med makt. Å måtte låne sin egen ting kjennes som at uretten fortsetter. Da samene fikk eie den, ble det sagt at den var deres hele tida." },
    { grad: 5, sp: "Er en unnskyldning verdt noe når de som gjorde uretten, er døde, og mange av dem som ble rammet, også er det? Skriv et svar med minst to grunner, og ta med en innvending.", linjer: 6, svar: "Eksempel: Ja. Staten finnes fortsatt, selv om menneskene er byttet ut, og den bør stå for det den gjorde. Mange som lever, mistet et språk på grunn av det. En innvending er at ord er billige. Derfor bør unnskyldningen følges av hjelp til språkene." }
  ] },
  { navn: "Huset på Ekne", km: "KM14608 KM14599", inn: [
    `På Ekne ligger et stort hus med flere liv. Ingen som gikk på skole der i 1930, kunne vite hva det skulle bli brukt til.`,
    { f: femhus(), t: "Falstad gjennom tidene. Guttene som bodde på skolehjemmet de første årene, var sendt dit fordi noen mente at de trengte oppdragelse. Mange hadde det vondt der. Etter krigen ble det skole igjen, i mange år." },
    `### Krigen
Tyskland okkuperte Norge i april 1940. Fra 1941 var Falstad fangeleir. Over 4000 mennesker fra minst tretten land satt der. Mange var norske motstandsfolk. Mange var krigsfanger og tvangsarbeidere fra Sovjetunionen og Jugoslavia. I skogen like ved ble minst 200 fanger skutt. Noen av gravene er aldri funnet.

Rundt femti av fangene var jødiske menn, de fleste fra Trondheim. De var ikke tatt for noe de hadde gjort. De var tatt fordi de var jøder. **Antisemittisme** er hat og fordommer mot jøder, og nazistene hadde gjort det til politikk.

### Steg for steg
Det begynte ikke med leirer.`,
    { f: trinnNed([["April 1941", "Tyske soldater tar synagogen i Trondheim og bruker den som sovesal."], ["Januar 1942", "Jøder må få bokstaven J stemplet i legitimasjonen."], ["Våren 1942", "De må fylle ut et skjema om familie, jobb og eiendeler."], ["Oktober 1942", "Mennene i Trondheim blir arrestert. Hjem og butikker blir tatt."], ["November 1942", "Kvinner, barn og gamle blir også hentet."]]), t: "**Når var det lettest å stoppe det?** Skriv svaret ditt på en lapp før du blar om." },
    `Den 26. november 1942 seilte skipet *Donau* fra Oslo med 529 jøder om bord. Flere ble sendt senere. Til sammen ble 773 jøder sendt fra Norge til nazistenes leirer. Færre enn 40 av dem overlevde. I hele Europa drepte nazistene seks millioner jøder. Det kaller vi **holocaust**.

De som hentet familiene i Norge, var for det meste norske politifolk. De som skrev listene, var ofte helt vanlige folk på et kontor. I 2012 sa statsministeren åpent at norske politifolk og andre nordmenn hadde vært med på det. Samme år ba politiet om unnskyldning.

### Loftet
Før tyskerne tok synagogen, ble Tora-rullene båret ut. De ble gjemt på loftet i metodistkirken i Trondheim. Der oppe innredet folk også et lite bønnerom. Jøder gikk inn én og én og opp den smale trappa for å feire sabbat, helt til de ikke kunne lenger.

Over tusen jøder klarte å flykte, de fleste til Sverige. Mange fikk hjelp av naboer, bønder og folk som kjente fjellet. De som hjalp, visste at de kunne bli straffet hardt. I 1947 ble synagogen i Trondheim åpnet igjen, og rullene kom ned fra loftet.`,
    { tab: [["Hvem", "Hva gjorde de?"], ["Politimannen som hentet familier", "Han fulgte ordre."], ["Politimannen som varslet noen kvelden før", "Han brøt ordren."], ["Naboen som tok over møblene", "Han sa at de jo sto der."], ["Metodistene som åpnet loftet", "De delte et rom og en hemmelighet."], ["Den som så det og ikke sa noe", "Han sa ingenting. Det var også et valg."]], t: "Folk av alle disse slagene fantes i Norge. Vi vet ikke hva vi selv ville gjort. Vi kan øve på det mens det er trygt." },
    { visste: "I Trondheim bor det fortsatt jøder, og synagogen er i bruk. Klassen ser den på dag 9. Antisemittisme finnes også i dag, blant annet på nettet. Den som ser det, kan si fra til en voksen, til nettstedet eller til politiet." },
    { snakk: "Da de kom ut av skogen, sa Hallvard at han hadde lagt en stein der. «Ikke *den*», sa han. «En jeg fant.»\n\na) Hvorfor tror dere han gjorde det?\n\nb) Eivor spurte: «Hvem husker vi for? De døde, de som lever, eller de som kommer etter oss?» Hva mener dere?", navn: "Å huske" },
    `Det er lov å bli stille, sint eller lei seg av å lese om dette. Snakk med en voksen, eller ring Alarmtelefonen for barn og unge på 116 111. Den er gratis.`
  ], oppg: [
    { grad: 1, sp: "Skriv ferdig:\na) Hat og fordommer mot jøder heter …\nb) Drapet på seks millioner jøder under krigen heter …", svar: "a) antisemittisme b) holocaust" },
    { grad: 1, sp: "Hvor ble Tora-rullene fra synagogen i Trondheim gjemt?", linjer: 1, svar: "På loftet i metodistkirken i Trondheim." },
    { grad: 2, sp: "Hvorfor satt det jødiske menn på Falstad? Hva var forskjellen på dem og motstandsfolkene?", linjer: 3, svar: "De jødiske mennene var arrestert bare fordi de var jøder. Motstandsfolkene var arrestert for noe de hadde gjort mot okkupasjonsmakten." },
    { grad: 2, sp: "Hva forteller huset på Falstad om at en bygning kan ha flere historier? Nevn tre ting det har vært brukt til.", linjer: 3, svar: "Det har vært skolehjem for gutter, fangeleir for nazistene, fangeleir for dem som hjalp nazistene, skole og senter for historie og menneskerettigheter." },
    { grad: 3, sp: "Velg ett av de fem trinnene i figuren. Hva kunne vanlige folk ha gjort akkurat da? Tenk både på det som var farlig, og det som ikke var det.", linjer: 4, svar: "Eksempel, skjemaet våren 1942: De på kontoret kunne ha mistet noen skjemaer eller advart dem som sto der. Naboer kunne ha spurt om de trengte hjelp. Å la være å fylle ut listene kunne gi straff, men å være vennlig og varsle noen i det skjulte var mindre farlig." },
    { grad: 4, sp: "«Jeg fulgte bare ordre.» Når er det en god unnskyldning, og når er det ikke det? Bruk et eksempel fra hverdagen og ett fra teksten.", linjer: 5, svar: "Eksempel: Når treneren sier at vi skal løpe runder, er det greit å bare gjøre det. Men en ordre om å hente barn som ikke har gjort noe galt, er noe helt annet. Da er du også ansvarlig selv. Jo mer det kan skade noen, jo mindre er ordren verdt som unnskyldning." },
    { grad: 5, sp: "Noen mener at Falstad burde vært revet etter krigen, fordi det skjedde så mye vondt der. Andre mener at huset må stå. Skriv det beste argumentet for hver side, og si hva du selv mener.", linjer: 6, svar: "Eksempel: For å rive: De som overlevde, og familiene deres slipper å se stedet. For å la det stå: Et hus er et bevis. Det er vanskeligere å si at noe ikke har skjedd når du kan gå inn i rommene. Jeg mener at det må stå, men at de som ble rammet, må få være med og bestemme hva det brukes til." }
  ] },
  { navn: "Det du har lov til å mene", ferd: ["kr7-rettigheter"], antall: [1, 2, 2, 1, 1], inn: [
    `Etter krigen spurte folk i mange land: Hvordan sørger vi for at dette aldri skjer igjen? Et av svarene kom 10. desember 1948. Da vedtok FN **Verdenserklæringen om menneskerettighetene**. En **menneskerettighet** er noe du har fordi du er et menneske. Du skal ikke måtte fortjene den, og ingen stat skal kunne ta den fra deg.

### Til og fra
Artikkel 18 handler om **religionsfrihet**. Den har to sider.`,
    { f: tilfra(), t: "Begge sidene gjelder alle: den som ber fem ganger om dagen, den som tviler, og ateisten." },
    `### Å si det høyt
Artikkel 19 handler om **ytringsfrihet**: retten til å si, skrive og tegne det du mener, også når andre blir irritert. I Norge hadde vi lenge en lov mot å spotte religion, **blasfemiparagrafen**. Den ble tatt bort i 2015, og da var det svært lenge siden noen var blitt dømt etter den. Nå er det lov å kritisere og spøke med alle religioner og livssyn.

Men det er forbudt å true folk og å spre grovt hat mot *mennesker* på grunn av for eksempel tro, hudfarge eller hvem de er glad i.`,
    { regel: "Tanker tåler kritikk.\nMennesker har krav på respekt.", navn: "Et godt skille" },
    { eks: "Tre ytringer om samme religion. Hva er lov, og hva er lurt?", los: ["«Jeg synes det er feil at bare menn kan være prester i den kirken.» Dette er **kritikk av en regel**. Lov, og en vanlig ting å diskutere.", "«Jeg synes at hele religionen er tull.» **Lov**, men ikke særlig nyttig. Den som hører det, får ikke vite hvorfor, og kan bli såret.", "«De som tror på det der, burde vært jaget ut av landet.» Dette handler om **mennesker**, og det vil ta fra dem rettighetene deres. Det kan være en hatytring, og grove hatytringer er forbudt.", "Det er altså to spørsmål: *Har jeg lov?* og *Bør jeg?* Loven svarer bare på det første."] },
    `### Rettigheter er til for de få
Den som tror det samme som alle andre, trenger sjelden hjelp av en lov. Det gjør den eneste jøden på skolen, sikhen med turban på jobbintervju og hun som går ut av en streng menighet. I noen land blir folk forfulgt for troen sin. Det gjelder blant andre kristne, muslimer, bahá'íer og ateister.

### Dine egne rettigheter
**Barnekonvensjonen** er fra 1989 og er en del av norsk lov. Foreldrene kan ta deg med i sin tro, men de skal høre på deg, og mer for hvert år. Fra du er femten, bestemmer du selv om du vil være medlem i et trossamfunn. Presser eller truer noen deg på grunn av tro, kan du snakke med en voksen du stoler på eller ringe 116 111.`,
    { f: kortrad([{ t: ["Artikkel 2"], l: ["Ingen barn skal", "behandles dårligere", "enn andre."], f: FA.papir }, { t: ["Artikkel 12"], l: ["Du skal bli hørt", "i saker som gjelder", "deg."], tf: FA.fjord }, { t: ["Artikkel 14"], l: ["Du har rett til å", "tenke, tro og", "tvile."], tf: FA.rust }, { t: ["Artikkel 30"], l: ["Du har rett til", "minoritetsspråket", "og kulturen din."], tf: FA.mose }], { w: 186, h: 124, maks: 700 }), t: "Fire artikler fra Barnekonvensjonen, fortalt med enkle ord." },
    `### Når to rettigheter møtes
På vei bort fra Falstad begynte Wiktor å synge en salme. Lavt først.

«Kan du la være?» sa Brage. «Jeg har egentlig rett til å slippe.»

«Jeg har rett til å synge», sa Wiktor.

Eivor gikk bakerst. «Dere har rett til mye», sa hun. «Hva har dere *lyst* til å gi hverandre?»

De gikk en stund uten å si noe. Så spurte Brage hva salmen handlet om. Wiktor sa at den handlet om noen som var døde. Da ba Brage ham synge den fra begynnelsen.`,
    { feil: "«Religionsfrihet betyr at ingen får si noe stygt om religionen min.»", rett: "Religionsfrihet betyr at du får ha troen din. Andre har fortsatt lov til å være uenige i den og si det. Det de ikke har lov til, er å true deg eller hisse til hat mot deg." }
  ], oppg: [
    { grad: 2, sp: "Er dette frihet *til* eller frihet *fra*?\na) Amir ber i pausen.\nb) Ella slipper å være med i bordbønnen hos en venn.\nc) Jonas melder seg ut av trossamfunnet når han er femten.", svar: "a) til b) fra c) Begge deler kan være riktig: frihet til å skifte, og frihet fra å måtte være med." },
    { grad: 3, sp: "Hadde Brage rett til å slippe å høre Wiktor synge? Bruk det du vet om religionsfrihet og ytringsfrihet.", linjer: 4, svar: "Eksempel: Brage har rett til å slippe å være med på å synge, men ikke til å slippe å høre at andre gjør det ute på en vei. Wiktor har rett til å synge, men det kan likevel være hyggelig å spørre de andre. Løsningen kom da de snakket sammen." },
    { grad: 4, sp: "Skriv om ytringen så den blir kritikk av en tanke og ikke et angrep på mennesker: «Folk i den menigheten er helt dumme som ikke lar barna gå på bursdager.»", linjer: 3, svar: "Eksempel: «Jeg er uenig i regelen om at barna ikke får gå på bursdager. Jeg tror at de kan føle seg utenfor.»" },
    { grad: 5, sp: "En bokhandel vil ikke selge en bok som gjør narr av en religion. Forfatteren sier at ytringsfriheten hans blir brutt. Har han rett? Begrunn svaret.", linjer: 5, svar: "Eksempel: Nei, ytringsfrihet betyr at staten ikke kan nekte ham å gi ut boka. Den betyr ikke at alle må selge den. Men hvis alle bokhandlene lar være fordi noen truer dem, er det et problem for ytringsfriheten likevel." }
  ] }
], sam: [
  "Fornorskingen skulle gjøre samer, kvener og skogfinner norske. Den rammet både språk, tro og selvfølelse. Læstadianske forsamlinger holdt samisk og finsk levende.",
  "Trommen til Anders Poulsen ble tatt i 1691. I 2022 fikk samene den tilbake som sin egen.",
  "Under krigen ble 773 jøder sendt fra Norge til nazistenes leirer. Færre enn 40 overlevde. Norske politifolk var med på arrestasjonene.",
  "Verdenserklæringen om menneskerettighetene er fra 1948. Religionsfrihet er både frihet til å tro og frihet fra tvang.",
  "Tanker tåler kritikk. Mennesker har krav på respekt."
], samf: dagslutt(5, "55 → 44 km", ["Ingen nye spor. Vi lette ikke.", "Hører steinen til en grav? Vi vet ikke.", "Loftet i metodistkirken: vil se det på dag 9.", "Brage bar posen hele veien uten å si «egentlig»."]) };
return [kap5]; }];
}
