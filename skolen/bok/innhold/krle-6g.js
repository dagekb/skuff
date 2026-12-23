/* KRLE 6, kapittel 7: kirkesamfunn, mangfold i religionene, og bønnekranser som kilde. Vannet: 15 000 l fra 6. juli, 13 parseller (alle unntatt 13) à 40 l = 520 l i døgnet,
   7720 l igjen søndag 19. juli om kvelden, så 20 l hver (260 l i døgnet). Medlemstallene er fra SSB, 1. januar 2026. */
{
BOKER["krle-6"].mer = [...(BOKER["krle-6"].mer || []), () => {
const { notat, S, FA, HAND, G, P, L, C, E, R, TX, TL, toning, fig, scene, slump, mork, kropp, portrett, muren, hage, kortrad, sky, blad, tank, sporkort, botte, kanne } = BOKER["krle-6"].v();
// Kirkens grener som ei espaliert plante. Lengst nede er de første kristne.
const vekst = () => { const t = (x, y, l, o = {}) => TL(x, y, l, { s: 17, v: 700, lh: 20, f: "var(--ink)", ...o }), k = (x, y, a, f) => R(x - 34, y - 17, 68, 32, f, 16) + TX(x, y + 6, a, { s: 18, v: 800, f: "#fff" }); return fig(900, 560,
  [120, 230, 340, 450].map(y => L(`M20 ${y}H880`, "#c9b48c", 3)).join("")
  + L("M450 540V60", FA.trem, 15) + L("M450 470Q330 470 210 420V330", FA.trem, 11) + L("M450 390Q600 390 690 340V290", FA.trem, 11) + L("M450 270Q330 262 270 200V120", "#7d9a4f", 9) + L("M270 200Q190 190 130 150V120", "#7d9a4f", 7) + L("M450 210Q560 206 610 150V120", "#7d9a4f", 7) + L("M450 170Q700 180 790 130V112", "#7d9a4f", 7)
  + [[210, 330, -30], [210, 330, 30], [690, 290, -30], [690, 290, 30], [270, 120, -30], [270, 120, 30], [130, 120, 30], [130, 120, -30], [610, 120, 30], [610, 120, -30], [790, 112, -30], [790, 112, 30], [450, 60, -30], [450, 60, 30], [450, 320, 62], [450, 430, -62], [450, 120, -64]].map(([x, y, v]) => blad(x, y, 1.1, v, "#7fae62")).join("")
  + E(450, 542, 70, 14, "#6b4a33") + t(450, 520, ["de første kristne"], { s: 18, a: "start", v: 800 }).replace('x="450"', 'x="472"') 
  + k(384, 462, "451", "#a06a14") + t(210, 262, ["orientalsk-ortodokse", "Eritrea, Etiopia, Egypt"]) + k(520, 392, "1054", "#7b5c98") + t(690, 222, ["ortodokse", "Hellas, Russland, Serbia"]) + k(384, 262, "1517", "#b65a3c") + t(270, 62, ["lutherske"]) + t(120, 74, ["baptister"], {}) + t(610, 62, ["metodister", "Frelsesarmeen"]) + t(800, 62, ["pinsevenner"]) + t(450, 22, ["katolske"]), { maks: 760, alt: "Kirkene som greiner på ei plante. Nederst står de første kristne. Den orientalsk-ortodokse greina går ut i 451, den ortodokse i 1054 og den lutherske i 1517. Øverst er også baptister, metodister, Frelsesarmeen og pinsevenner. Stammen fortsetter til de katolske." }); };
// Fire bønnekranser: n perler i ring, med det som skiller dem ut
const krans = (n, f, r, o = {}) => [...Array(n)].map((_, i) => { const a = -Math.PI / 2 + (i + .5) / n * 2 * Math.PI, s = o.stor && i % o.stor === 0; return C(Math.round(Math.cos(a) * r * 10) / 10, Math.round(Math.sin(a) * r * 10) / 10 - 8, s ? (o.s || 6) : (o.p || 3.4), s ? (o.sf || f) : f, .8, mork(f, .6)); }).join("");
const KR = {
  rosen: krans(55, "#9a5a3a", 52, { stor: 11, s: 5.4, sf: "#6b3a24", p: 2.9 }) + [52, 61, 69, 77].map((y, i) => C(0, y, i === 0 || i === 3 ? 4.6 : 3, "#6b3a24")).join("") + L("M0 82V104M-9 89H9", "#6a6f72", 4),
  masbaha: krans(33, "#2f7391", 50, { stor: 11, s: 6, sf: "#e6bd4e", p: 4.2 }) + L("M0 46V66", "#e6bd4e", 4) + L("M0 66L-9 98M0 66L-3 100M0 66L3 100M0 66L9 98", "#2f7391", 3),
  mala: L("M0 -64A56 56 0 1 1 -.1 -64", "#6b3a24", 1) + krans(108, "#c9763f", 56, { p: 1.35 }) + C(0, 51, 6, "#e08a3c") + L("M0 57V68", "#c9463a", 3) + L("M0 68L-8 98M0 68V100M0 68L8 98", "#c9463a", 4),
  snor: krans(41, "#2b2b30", 52, { p: 3.8 }) + L("M0 47V88M-11 60H11", "#2b2b30", 8) + L("M0 88L-7 104M0 88V106M0 88L7 104", "#2b2b30", 3)
};
const brev = "Lindhavn museum, 9. juli\n\nHei, Eskil!\n\nTakk for esken. Nøkkelen er laget omkring 1910. Den passer trolig til porten på teglverket som lå der hagen er nå. Spikeren og potteskåret er like gamle.\n\nDen lille kula er noe annet. Den er skåret av bein, og formen passer med 1400-tallet. Hullet er slitt på innsiden, så det har gått en tråd der i mange år. Vi vet ikke hva den er brukt til, men vi har en idé. Har du?";

const kap = { navn: "Førti liter", f: hage({ tid: "juli", vis: [13] }), inn: [
  `Først var det bare fint vær. Så ble det for mye av det.

4. juli sto det på kommunens nettsider: *Det er forbudt å vanne hager med vann fra springen.* Regnvannstanken i Nonnehagen var full. Det var 15 000 liter i den, og det var alt de hadde.

Søndag 5. juli holdt de møte i skyggen av brakka. Tretten parseller skulle ha vann. Det var parsell 1 til 12 og fellesparsellen. Jonny var på tur med campingvogna, og Elle Máret vannet for ham. Oddvar var ikke der. Ingen hadde sett ham på ti dager, og han tok ikke telefonen.

«Skal parsell 13 ha vann?» spurte Halima.

«Der er det bare gress», sa Kåre. «Og det er ingen der til å bære det. Vi kan ikke bruke vann på noe ingen steller.»

Det ble stille lenger enn det pleide. Så ble det bestemt: førti liter per parsell hvert døgn, fra mandag morgen. Hver bøtte skulle skrives opp på arket på tanken. Ingen kunne ta mer.`,
  { f: tank(15000), t: "Tanken søndag 5. juli. Tretten parseller bruker 520 liter i døgnet til sammen. **Hvor mange døgn rekker vannet?**" }
], laer: ["hva de store kristne kirkene har felles, og hva som skiller dem", "at det finnes ulike retninger i alle religioner", "hvordan du skriver riktig om en religion uten å si «alle»", "hva en ting kan fortelle om tro"], del: [
  { navn: "Klokka elleve passet ikke", ferd: ["kr6-retninger"], km: "KM14610", antall: [2, 2, 2, 2, 1], inn: [
    `Moren til Eskil hadde foreslått å møtes klokka elleve den søndagen. Det gikk ikke.

«Da ringer jeg med klokkene», sa Kåre. Han er kirketjener i Lindhavn kirke, som hører til Den norske kirke.

«Da er jeg i messe», sa Marisol. Hun er katolikk.

«Da er vi ikke ferdige», sa Asmerom. «Vi begynner før dere står opp.» Han og Luwam er eritreisk-ortodokse.

Fra Jonny kom det en melding med bilde av et stort telt. Han var på sommerstevne med pinsemenigheten.

«Men dere er jo kristne alle sammen», sa Eskil. «Hvorfor går dere ikke i den samme kirken?»

Kåre så på Marisol. Marisol så på Asmerom.

«Hvor god tid har du?» sa Kåre.`,
    { f: vekst(), t: "Kirkene vokser fra den samme rota. Årstallene viser omtrent når greinene skilte lag. De små greinene øverst kom etter 1600." },
    `### Det de har felles
Kristne kirker tror på én Gud, på **Jesus** som Guds sønn og på at han sto opp fra de døde. De har Bibelen, dåpen og påska, og de ber Fadervår. En gruppe som deler en tro og er organisert sammen, kalles et **trossamfunn**.

### Det som skiller dem
De første kristne hadde mange menigheter og snart også mange meninger. På 400-tallet skilte noen kirker i Afrika og Asia lag med de andre. Kirken til Asmerom hører til dem. I 1054 brøt lederne i Roma og Konstantinopel med hverandre. Etter det snakker vi om den **katolske** kirken i vest og de **ortodokse** kirkene i øst. I 1517 begynte reformasjonen, og de **protestantiske** kirkene vokste fram. Den yngste av de store greinene er pinsebevegelsen. Den kom til Norge i 1906.`,
    { rad: [{ f: F.bilde("katolsk", { navn: ["skriftestol", "tabernakel", "maria"], anim: false }), t: "En katolsk kirke" }, { f: F.bilde("ortodoks", { navn: ["ikonostase", "dorer", "lys"], anim: false }), t: "En ortodoks kirke" }], t: "**Finn én ting som er lik i de to rommene, og én som er ulik.**" },
    { tab: [["", "Leder", "Sakra­menter", "Legg merke til"], ["**Katolsk**", "**paven** i Roma", "sju", "Prestene gifter seg vanlig­vis ikke. Man ber om hjelp fra **hel­gener**."], ["**Ortodoks**", "egne ledere i hvert land, ofte en **patri­ark**", "sju", "Veggen med **ikoner** heter **ikono­stase**. Prester kan være gift."], ["**Luthersk**", "bisko­per", "to: dåp og natt­verd", "Kvinner kan være prester og bisko­per."], ["**Pinse­venner**", "hver menig­het styrer mye selv", "døper dem som velger det selv", "**Den hellige ånd**, sang og bønn er viktig."], ["**Baptister**", "hver menig­het styrer mye selv", "døper dem som velger det selv", "Hele kroppen dyppes i vann."], ["**Frelses­armeen**", "en general", "bruker ikke dåp og natt­verd", "Uniform, musikk og hjelp til dem som har det vanske­lig."]], t: "Seks kristne trossamfunn. Det finnes mange flere. Et sakrament er en hellig handling." },
    { les: "Hvit bomull", av: "Luwam, 11 år, parsell 10", tekst: `På søndager går vi hjemmefra mens det fortsatt er mørkt, i hvert fall om vinteren. Jeg har på meg et hvitt sjal av tynn bomull. Alle har det. Når jeg ser ned over rommet, ligner det snø.

Vi låner en kirke av noen andre, og de kommer klokka ett. Da må vi ha ryddet. Skoene står i rekker ved døra, for vi er barbeint eller i sokker inne.

Gudstjenesten er lang. Den er på **ge'ez**, som er et gammelt språk som ingen snakker hjemme. Jeg kan mange av sangene uten å vite hva hvert ord betyr. Når de store trommene begynner, kjenner jeg det i magen.

Pappa sier at vi har sunget slik i over femten hundre år. Jeg pleier å bli sulten etter to timer. Han sier at det har de også vært i over femten hundre år.` },
    { feil: "«Det er forskjell på katolikker og kristne.»", rett: "Katolikker *er* kristne. Omtrent halvparten av alle kristne i verden er katolikker. Skriv heller «katolikker og andre kristne»." },
    { visste: "Kirkene har kriget mot hverandre. I dag samarbeider mange av dem. Det heter **økumenikk**. At Luwam og familien får låne kirken til en annen menighet, er et lite stykke av det." },
    { tenk: "Kvinner kan være prester i Den norske kirke, men ikke i den katolske kirken. Kan man si at den ene kirken er kristen og den andre ikke?", svar: "Nei. Begge er kristne. De er enige om det viktigste, som troen på Jesus, men de forstår Bibelen og tradisjonen ulikt når det gjelder prester." },
    `### Fredag 10. juli
Eskil kom til hagen før sju for å fylle bøttene mens det var kjølig. Jorda var grå og sprukken overalt. Han skulle gå forbi parsell 13.

Han stoppet. Så gikk han tilbake og la hånda på jorda.`,
    { f: sporkort("mynte", ["fre. 10. juli, 07.05", "Våt jord. Et blad."], { maks: 210 }), t: "Fra hageboka. Under tegningen har Eskil skrevet: *Det har ikke regnet. Noen har vannet gresset til Oddvar.*" }
  ], oppg: [
    { grad: 1, sp: "Hvilket år passer?\na) Kirken i øst og vest skilte lag.\nb) Reformasjonen begynte.\nc) Pinsebevegelsen kom til Norge.", svar: "a) 1054 b) 1517 c) 1906" },
    { grad: 2, sp: "Fyll ut: Kåre er ______, Marisol er ______, Asmerom er ______, og Jonny er ______.", svar: "lutheraner, katolikk, ortodoks (eritreisk-ortodoks), pinsevenn" },
    { grad: 3, sp: "Baptister og pinsevenner døper ikke babyer. Hvorfor ikke? Og hva kan Kåre svare, som liker at babyen ikke har gjort noe for å fortjene dåpen?", linjer: 4, svar: "Baptister og pinsevenner mener at man skal velge dåpen selv, og da må man være gammel nok til å tro. Kåre kan svare at dåpen er en gave fra Gud, og at en gave ikke er noe man må gjøre seg fortjent til." },
    { grad: 5, sp: "Asmerom sier: «Vi har sunget slik i over femten hundre år.» Jonny sier: «Vi lager nye sanger hvert år.» Hva kan være fint med hver av dem? Hva kan man miste?", linjer: 5, svar: "Eksempel: Med gamle sanger synger man det samme som besteforeldre og oldeforeldre, men ordene kan være vanskelige å forstå. Med nye sanger forstår alle hva de synger, men da er det ingen fortid i dem." }
  ] },
  { navn: "To stoler på parsell 11", ferd: ["kr6-mangfold"], km: "KM14610 KM14607", antall: [2, 2, 2, 2, 2], inn: [
    `Nok og Erlend deler parsell 11, og begge er buddhister. Nok er 50 år, kommer fra Thailand og driver et gatekjøkken. Erlend er 34 og kommer fra Lindhavn. Når de skal hvile, setter de seg med stolene hver sin vei.

«I tempelet mitt er det gull, røkelse, munker og femti mennesker som spiser», sier Nok. «I rommet til Erlend er det en vegg.»

«Det er en veldig fin vegg», sier Erlend.

Nok følger **theravada**, som er vanlig i Thailand og på Sri Lanka. Der er munkene og de eldste tekstene viktige. Erlend følger **zen**, en del av **mahayana**, som er vanlig i Kina, Japan og Vietnam. Han sitter stille med ansiktet mot veggen i førti minutter hver morgen. I mahayana er **bodhisattvaen** et forbilde: en som venter med å nå nirvana for å hjelpe andre. I tibetansk buddhisme heter en lærer **lama**.

Nok har aldri møtt en bodhisattva. Erlend har aldri gitt mat til en munk. Begge vil bli mindre grådige og mer oppmerksomme, og ingen av dem har tenkt å skifte.`,
    { f: fig(860, 236, R(6, 6, 848, 224, "#e9efd9", 14) + G(150, 214, .9, kropp("nok", { v: [14, 8], h: [30, 110] })) + G(710, 214, .9, kropp("erlend", { v: [30, 110], h: [14, 8] })) + TL(300, 66, ["munker", "røkelse", "gave til tempelet", "gammel, gyllen Buddha"], { s: 18, v: 600, lh: 40 }) + TL(560, 66, ["en stille sal", "en pute", "førti minutter", "en hvit vegg"], { s: 18, v: 600, lh: 40 }) + L("M430 36V206", "#8fa56a", 3, 'stroke-dasharray="8 8"'), { maks: 700, alt: "Nok nevner munker, røkelse, gave til tempelet og en gyllen Buddha. Erlend nevner en stille sal, en pute, førti minutter og en hvit vegg." }), t: "To buddhister svarer på spørsmålet: Hva tenker du på når noen sier «buddhisme»?" },
    `### Slik er det overalt
**Islam:** Mellom 85 og 90 av 100 muslimer er **sunnimuslimer**, og de fleste andre er **sjiamuslimer**. De ble uenige om hvem som skulle lede etter at profeten Muhammed døde. Halima er sunnimuslim, og sjåføren som overtar bussen hennes klokka ett, er sjiamuslim. De ber på litt ulik måte, og de er enige om at kaffeautomaten på garasjen er en skam. **Ahmadiyya** er en mindre gruppe med en stor moské på Furuset i Oslo. De regner seg som muslimer, men mange andre muslimer er uenige i det.

**Jødedom:** **Ortodokse** jøder følger de gamle reglene nøye. **Reformjøder** tilpasser flere av dem til vår tid, og der kan kvinner være **rabbinere**. Konservative er et sted imellom. Mange jøder er **sekulære**, altså ikke religiøse, men holder på høytidene, maten og historien.

Niesen til Ruth er rabbiner i Sverige. Ruth selv sitter helst på bakerste rad i synagogen i Oslo to ganger i året. «Hun tror mer enn meg», sier Ruth. «Men jeg lager bedre suppe til rosh hashana.»`,
    { f: F.soyler([["andre kristne", 391], ["islam", 202], ["livssyn", 159], ["buddhisme", 23], ["hinduisme", 15], ["sikhisme", 5]], { over: true, enhet: "tusen" }), t: "Medlemmer i tros- og livssynssamfunn utenfor Den norske kirke, i tusen, 1. januar 2026. Jødiske menigheter hadde under tusen. Den norske kirke hadde omtrent 3,4 millioner. Kilde: SSB." },
    { regel: "Når du skriver om en religion, må du velge ord som *noen, mange, de fleste, ofte, i denne retningen.* Å gå fra noen få til alle heter å **generalisere**. Et forenklet bilde av en hel gruppe heter en **stereotypi**.", navn: "Små ord som gjør setningen sann" },
    { eks: "Rett opp setningen: «Buddhister er rolige og spiser ikke kjøtt.»", los: ["**Finn «alle».** Det står ikke der, men setningen gjelder alle buddhister. Den generaliserer.", "**Finn unntak.** Nok driver et gatekjøkken der bestselgeren er kylling, og hun er ikke rolig når det er kø.", "**Finn det som er sant.** Å ikke skade levende vesener er viktig i buddhismen, og derfor er noen vegetarianere.", "**Skriv på nytt.** «Mange buddhister mener at man ikke bør skade dyr. Noen av dem er vegetarianere, og andre spiser kjøtt.»"], navn: "Fra stereotypi til fakta" },
    { snakk: "a) Finn en stereotypi om folk som bor der du bor. Hvor mye av den stemmer?\n\nb) Er det mulig å skrive noe om en religion som gjelder alle som hører til den? Prøv.\n\nc) Hvorfor kan det være slitsomt å være den eneste i klassen med en bestemt religion når temaet er KRLE?" },
    `### Mandag 13. og torsdag 16. juli
Eskil begynte å gå innom parsell 13 hver dag. Lørdag og søndag var jorda støvtørr klokka sju. Mandag var den tørr klokka sju og våt ti over åtte. Da var det skoavtrykk der, av sko med mange små hull i sålen.

Torsdag kveld lå det en vannring i støvet, av noe rundt og tungt.`,
    { rad: [{ f: sporkort("hull", ["man. 13. juli, 08.10", "Sko med hull"], { maks: 200 }), t: "Spor nummer to" }, { f: sporkort("ring", ["tor. 16. juli, 21.45", "En ring av jern?"], { maks: 200 }), t: "Spor nummer tre" }], t: "«Det må være noen som vanner gresset med vilje», sa Harleen. «Er det viktig hvem?»" },
    { tenk: "Eskil regner ut at arket på tanken stemmer på literen. Ingen har tatt mer enn førti. Hvor kommer vannet på parsell 13 fra?", svar: "Den som vanner der, må bruke av sine egne førti liter. Da får parsellen til den personen mindre vann." }
  ], oppg: [
    { grad: 1, sp: "Hvilken religion hører ordene til?\na) sunni og sjia\nb) theravada og mahayana\nc) ortodoks, konservativ og reform", svar: "a) islam b) buddhismen c) jødedommen" },
    { grad: 2, sp: "Gjør setningene sanne ved å legge til ett lite ord.\na) Kristne går i kirken hver søndag.\nb) Muslimer faster i ramadan.\nc) Jøder følger alle matreglene.", svar: "Eksempel: a) Noen kristne går i kirken hver søndag. b) De fleste muslimer faster i ramadan. c) Noen jøder følger alle matreglene." },
    { grad: 3, sp: "Hva er forskjellen på å være sekulær jøde og å ikke være jøde?", linjer: 3, svar: "En sekulær jøde er ikke religiøs, men hører til det jødiske folket og kan holde på høytider, mat og historie. En som ikke er jøde, har ikke den tilhørigheten." },
    { grad: 4, sp: "Se på søylene. Kan vi lese av dem hvor mange som *tror* på noe? Forklar.", linjer: 3, svar: "Nei. De viser hvor mange som er medlemmer. Noen medlemmer tror ikke, og noen som tror, er ikke medlemmer noe sted." },
    { grad: 5, sp: "«Det er større forskjell på Nok og Erlend enn på Erlend og Berit.» Hva kan være sant i den setningen, og hva er galt?", linjer: 5, svar: "Eksempel: Sant: Erlend og Berit har vokst opp på samme sted, og ingen av dem bruker røkelse eller gir mat til munker. Galt: Nok og Erlend deler Buddha som lærer og målet om å bli mindre grådig. Berit har et annet livssyn." }
  ] },
  { navn: "Den lille kula", ferd: [], km: "KM14600 KM14610", inn: [
    `Tirsdag 14. juli lå det et brev i postkassa. Det var fra museet.

Eskil hadde nesten glemt esken. Han åpnet brevet med spaden, for det var den han hadde i hånda.`,
    { f: F.kilde(brev, { slag: "Brev", tenkt: true }), t: "Svaret fra museet. **Hvilken av de fire tingene er eldst?**" },
    `Eskil leste brevet tre ganger. Så tok han med seg en tegning av kula og gikk rundt i hagen. Han stilte det samme spørsmålet til alle: «Har du noe som ligner på dette?»

Ammamma nikket. Halima tok fram noe fra veska. Asmerom hadde en i bilen. Marisol kom rett fra nattevakt, fortsatt med de hvite jobbskoene på. De har hull, så føttene får luft. Hun dro en snor opp av lomma på arbeidsbuksa.`,
    { f: kortrad([{ t: ["Marisol", "katolikk"], k: .84, i: KR.rosen, u: ["rosenkrans", "59 perler og et kors"] }, { t: ["Halima", "muslim"], k: .84, i: KR.masbaha, u: ["masbaha", "33 eller 99 perler"] }, { t: ["Ammamma", "hindu"], k: .84, i: KR.mala, u: ["mala", "108 perler"] }, { t: ["Asmerom", "ortodoks"], k: .84, i: KR.snor, u: ["bønnesnor", "ofte 41 eller 64"] }], { w: 210, h: 276, midt: .475 }), t: "Fire **bønnekranser**. Buddhister bruker også mala, og Nok har en rundt håndleddet." },
    `«Når jeg er på nattevakt og ikke rekker å tenke», sa Marisol, «lar jeg fingrene gjøre det.»

En bønnekrans hjelper deg med å telle bønner uten å miste tråden. En katolikk ber blant annet *Hill deg, Maria* på de små perlene og *Fadervår* på de store. Mange muslimer sier *Gud er stor* og *Lovet være Gud* mange ganger etter bønnen. En hindu kan gjenta et **mantra**, et hellig ord, for hver perle. Fingrene kjenner hvor langt du er kommet.

Fire religioner har funnet på nesten det samme. Folk har lært av hverandre på reiser, men de har også hendene til felles.

Så la Marisol tegningen ved siden av rosenkransen sin. Perlen og kula var omtrent like store.

«Hvem brukte sånne her på 1400-tallet?» spurte Eskil.

«Nesten alle», sa Kåre langsomt. «Før 1537 var folk her i byen katolikker. Bønder også. Og nonner.»`,
    { eks: "Kan vi nå si at det lå et kloster her?", los: ["**Hva vet vi?** Kula er av bein, fra 1400-tallet, og det har gått en tråd gjennom den.", "**Hva er trolig?** At den er fra en bønnekrans. Formen passer, og slike var vanlige da.", "**Hva kan det ellers være?** En knapp eller en perle fra et smykke. Den kan også være mistet av en bonde på vei til kirken.", "**Hva svarer vi?** Vi vet ikke. Perlen passer med et kloster, men den beviser det ikke. Da trengs flere funn, eller en tekst som nevner stedet."], navn: "Fra ting til kunnskap" },
    { regel: "En ting kan være like god som en tekst når vi vil vite noe om tro. Teksten forteller hva folk skulle gjøre. Slitasjen på tingen forteller hva de faktisk gjorde.", navn: "To slags kilder" },
    { gjor: "Velg en ting hjemme som noen i familien har hatt lenge. Den kan være religiøs, men den må ikke være det.\n\n1. Tegn den, og skriv hva den er laget av.\n2. Let etter slitasje. Hvor har hender tatt på den?\n3. Spør hvem som eide den, og når den blir brukt.\n4. Skriv to setninger: én om det du vet, og én om det du tror.", navn: "Spør en ting" },
    `Søndag 19. juli var det nytt møte. Tanken var halvtom, og værmeldingen viste sol så langt den rakk.

«Vi må ned på tjue», sa Kåre. Ingen protesterte. Noen så på bønnene sine og snudde seg bort.

Den kvelden sto det en ny tegning i hageboka.`,
    { rad: [{ f: tank(7720), t: "Søndag 19. juli etter siste vanning" }, { f: sporkort("knaer", ["søn. 19. juli, 20.15", "Luket, men ikke alt"], { maks: 210 }), t: "To merker etter knær. Ugresset var borte, men tustene med gress sto igjen." }], t: "**Stemmer tanken? 14 døgn med 520 liter er gått.**" }
  ], oppg: [
    { grad: 1, sp: "Hvor mange perler?\na) en rosenkrans\nb) en mala", svar: "a) 59 b) 108" },
    { grad: 2, sp: "Tanken: 14 døgn med 520 liter er brukt av 15 000. Regn ut hvor mye som skal være igjen. Stemmer det med figuren?", svar: "14 · 520 = 7280, og 15 000 − 7280 = 7720 liter. Ja, det stemmer." },
    { grad: 3, sp: "Hva kan slitasje inne i hullet på en perle fortelle som en bok ikke kan?", linjer: 2, svar: "At noen faktisk har brukt den ofte og lenge. En bok kan bare fortelle hva folk burde gjøre eller hva forfatteren mente." },
    { grad: 4, sp: "Marisol sier: «Jeg lar fingrene gjøre det.» Forklar hvordan en bønnekrans kan hjelpe en som er trøtt, redd eller urolig.", linjer: 3, svar: "Eksempel: Man slipper å huske hvor mange bønner man har bedt. Hendene har noe å holde i, og det samme gjentas rolig. Det kan gi ro." },
    { grad: 5, sp: "Om 500 år finner noen en ting fra rommet ditt. Velg tingen. Hva kan de finne ut om deg, og hva kommer de til å misforstå?", linjer: 5, svar: "Eksempel: Et nøkkelkort til svømmehallen. De kan finne ut at jeg svømte, og hvor. De kan tro at kortet var et smykke eller noe hellig, siden jeg gikk med det i en snor rundt halsen." }
  ] }
], sam: [
  "Kristne kirker har mye felles: troen på Jesus, Bibelen, dåpen og påska.",
  "Kirken i øst og vest skilte lag i 1054. De protestantiske kirkene kom etter 1517.",
  "Alle religioner har ulike retninger, for eksempel sunni og sjia i islam og theravada og mahayana i buddhismen.",
  "Å si «alle» når det gjelder noen, heter å generalisere. Skriv heller «noen», «mange» eller «de fleste».",
  "Bønnekranser finnes i flere religioner. De hjelper folk med å telle bønner.",
  "Ting og tekster er ulike kilder. Spør hva du vet, hva som er trolig, og hva det ellers kan være."
], samf: notat("Hageboka, juli", ["Mandag 6. juli: 15 000 liter", "Søndag 19. juli: 7720 liter", "Fire spor på parsell 13: et blad, sko med hull,", "en ring og to knær. Tanken stemmer hver dag.", "Hvem gir bort vannet sitt til GRESS?"]) };
return [kap]; }];
}
