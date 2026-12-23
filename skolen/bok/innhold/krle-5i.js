/* KRLE 5, kapittel 9: etikk, religionsfrihet og slutten på gåten. Adventistene holder lørdagen fra solnedgang fredag til solnedgang lørdag.
   Tallene i søylediagrammet: Statistisk sentralbyrå, medlemmer i tros- og livssynssamfunn 1. januar 2026. */
{
BOKER["krle-5"].mer = [...(BOKER["krle-5"].mer || []), () => {
const { S, FA, rd, G, P, L, C, E, R, TX, TL, PENN, toning, fig, scene, slump, byste, FOLK, portrett, kropp, lem, ball, drakt, tavle, protokoll, kortrad, flamme, gran, pilrad, toRinger, tid } = BOKER["krle-5"].v();
// Sju hender i været og én som ikke har løftet sin: slik ble det avgjort i 1966
const hender = () => { const h = [["#e9b48f", "#7a8a9a"], ["#f0c3a0", "#a8583f"], ["#e2a983", "#5d7a6a"], ["#f0c3a0", "#8a7a4a"], ["#dfa37c", "#4a5f86"], ["#eab994", "#7a5a74"], ["#f0c3a0", "#5a6a52"], ["#e6b08a", "#96643f"]];
  return scene(1000, 300, R(0, 0, 1000, 300, "#b9a98a") + [...Array(12)].map((_, i) => L(`M${40 + i * 86} 0V300`, "#a5946f", 2.4)).join("") + R(330, 26, 340, 62, "#e9dfc4", 3, 3) + TX(500, 66, "Hov IL 1966", { s: 28, v: 800 }) + h.map(([hud, erme], i) => { const x = 92 + i * 116, y = 118 + (i * 37 % 34); return G(x, y, 1, P("M-24 190L-20 62Q0 50 20 62L26 190Z", erme, 3) + P("M-15 64V24Q-17 4 -14 -16Q-11 -26 -7 -16L-6 -2V-34Q-3 -44 1 -34V-2L4 -36Q9 -44 11 -34L10 0L15 -24Q21 -30 21 -20L17 14Q18 30 15 64Z", hud, 2.6) + L("M-15 22q-14 -10 -20 -20q-4 -9 5 -8q8 4 16 14", hud, 9) + L("M-14 30Q-30 14 -35 2q-2 -12 8 -10q9 6 12 14", S, 2.2)); }).join(""), { alt: "Åtte hender i været foran et skilt der det står Hov IL 1966" }); };
// Tribunen på siste kamp: den skeive plassen er ikke tom
const tribunen = () => { const rad = (y, f) => R(60, y, 880, 18, f, 3, 3) + [90, 330, 570, 810, 910].map(x => R(x - 6, y + 18, 12, 44, "#7d5a3a", 0, 2.4)).join("");
  return scene(1000, 340, toning(1000, 200, "#f2b877", "#fbe7c4") + P("M0 190Q200 140 420 174T1000 150V350H0Z", "#6da565", 0) + gran(44, 186, 1) + gran(956, 178, 1.2) + rad(120, "#a87d52") + G(0, 0, 1, rad(180, "#b98a56")) + rad(240, "#c99d63")
    + G(470, 244, 1, `<g transform="rotate(-3)">` + R(-74, -6, 148, 18, "#d9b07a", 3, 3) + "</g>") + G(430, 306, 1.02, kropp("arvid", { ben: [0, 0] })) + G(520, 306, 1.02, kropp("reinertg", {})) + R(60, 262, 880, 90, "#5f9a57", 0) + L("M0 266H1000", "#ffffffcc", 5) + G(700, 300, 1, protokollBok()) + ball(330, 306, 1.1), { alt: "To gamle menn på tribunen i kveldssol. Plassen på den skeive benken er ikke tom lenger." }); };
const protokollBok = () => P("M-52 -30L0 -22L52 -30V22L0 30L-52 22Z", "#f7efdc", 2.6) + L("M0 -22V30M-42 -16L-10 -11M-42 -4L-10 1M-42 8L-10 13M10 -11L42 -16M10 1L42 -4M10 13L42 8", "#8a7f6a", 2) + P("M-56 -26L-52 -30V22L0 30L52 22V-30L56 -26V28L0 36L-56 28Z", "#2f5a4a", 2.4);
const sisteSide = () => protokoll("Hov IL, smågutter 1966", ["Dato", "Mot", "Mangler", "Grunn"], [130, 90, 120, 330], [["lør. 7. mai", "Nes", "Reinert", "Sabbat"], ["lør. 14. mai", "Vik", "Reinert", "Sabbat"], ["lør. 21. mai", "Nes", "Reinert", "Sabbat"], ["tor. 26. mai", "Berg", "Reinert", "Vi spurte ikke."]], { gammel: 1, maks: 620, alt: "Den gamle siden, fylt ut. Tre ganger står det Sabbat. Ved 26. mai står det: Vi spurte ikke." });

// Den tomme tabellen i 9C
const tabellen = () => { const rad = ["Hvem står i midten?", "Hellige tekster", "Hvor samles de?", "En viktig dag", "Et symbol"], kol = ["Kristendom", "Islam", "Jødedom", "Buddhisme"], w = 170, x0 = 210, h = 46; return fig(x0 + w * 4 + 10, 40 + h * 5 + 8, R(4, 4, x0 + w * 4, 36, "#e9dcd3", 4, 1.6) + kol.map((t, i) => TX(x0 + w * i + w / 2, 29, t, { s: 19, v: 800 })).join("") + rad.map((t, j) => R(4, 40 + h * j, x0 + w * 4, h, j % 2 ? "#fbf6ee" : "#fffdf7", 0, 1.6) + TX(16, 40 + h * j + 30, t, { s: 18, a: "start", v: 700 })).join("") + kol.map((t, i) => L(`M${x0 + w * i} 4V${40 + h * 5}`, S, 1.6)).join(""), { maks: 700, alt: "En tom tabell med fire religioner bortover og fem spørsmål nedover" }); };

const kap9 = { navn: "Den siste kampen", f: tavle(["I", "M", "Z", "Y", "S", "J", "A"], "vekt", ["M508 142C560 190 600 200 624 200", "M302 66C360 40 560 20 618 42"], { i: 4 }), inn: [
  `Mandag 7. juni kom det en e-post fra kretsen. Arvid leste den høyt to ganger, og stemmen ble rarere for hver gang.

«Siste kamp: Hov mot Nes. Lørdag 12. juni klokka 12. Vinner Hov, vinner de serien.»

Det ble et hyl uten like. Anjali løp to runder rundt banen. Lukas kysset en stolpe.

Så ble det stille, først ett sted og så overalt. Rakel hadde ikke tatt fram den røde blyanten. Hun sto bare og så på skoene sine.

«Lørdag», sa Yusuf.

Hun hadde tolv mål. Ingen andre på laget hadde mer enn fem.`,
  { f: protokoll("Uke 23", ["Dato", "Mot", "Mangler", "Grunn"], [150, 100, 140, 210], [["lør. 12. juni", "Nes", "?", "?"]], { maks: 520, alt: "Protokollen for uke 23. Lørdag 12. juni mot Nes. Rubrikkene for mangler og grunn er ikke fylt ut." }), t: "Arvid hadde skrevet datoen og motstanderen. Så stoppet han." }
], laer: ["hva som er et dilemma, en fristelse og bare et valg", "å arbeide deg gjennom et dilemma i fem steg", "fire måter å tenke på når noe er vanskelig", "hva religionsfrihet, ytringsfrihet og menneskeverd betyr", "hvorfor Reinert manglet"], del: [
  { navn: "Skal vi spille uten henne?", ferd: ["kr5-dilemma"], km: "KM14604", antall: [2, 2, 2, 2, 2], inn: [
    `Et **dilemma** er et valg der det finnes gode grunner på flere sider, og der noe viktig går tapt uansett. Ikke alle valg er slik.`,
    { tab: [["Hva er det?", "Eksempel", "Hvorfor?"], ["**Bare et valg**", "Skal vi ha grønne eller hvite sokker?", "Det går bra uansett."], ["**Fristelse**", "Skal jeg si at ballen var inne, når jeg vet at den ikke var det?", "Jeg vet hva som er rett. Jeg har bare lyst til noe annet."], ["**Dilemma**", "Skal vi spille den viktigste kampen uten Rakel?", "Uansett hva vi gjør, mister noen noe som betyr mye."]] },
    `Arvid ville si noe, men Bodil la en hånd på armen hans. «La dem», sa hun. Så laget satte seg i ring på gresset.`,
    { f: F.chat([["Sindre", "Vi er åtte uten henne. Vi kan klare det."], ["Zofia", "Hadde du sagt det hvis det var deg?"], ["Anjali", "Vi har jobbet for dette i ti måneder!"], ["Jovna", "Rakel også."], ["Lukas", "Kan hun ikke bare gjøre et unntak? Én gang?"], ["Minh", "Hva med at vi spør Nes om en annen dag?"]]), t: "Noe av det som ble sagt. **Hvem bruker følger, hvem bruker rettferdighet, og hvem leter etter en ny mulighet?**" },
    `### Fire måter å tenke på
Når folk er uenige om hva som er rett, er det ofte fordi de ser etter forskjellige ting.`,
    { f: F.bilde("etikk", { navn: true, anim: false }), t: "Fire bilder på fire måter å tenke på." },
    { tab: [["Tenkemåte", "Spørsmålet", "På lørdagskampen"], ["**Plikt**", "Hvilken regel eller hvilket løfte gjelder?", "«Vi har sagt at alle på laget teller likt.»"], ["**Følger** (konsekvenser)", "Hva skjer etterpå?", "«Vinner vi, blir åtte glade. Men hva skjer med laget til høsten?»"], ["**Dyd**", "Hvem vil jeg være?", "«Jeg vil ikke være en som bare er venn når det passer.»"], ["**Nærhet** og omsorg", "Hvordan har den andre det?", "«Se på henne. Hun har ikke sagt et ord.»"]], t: "Ingen av de fire er «den riktige». Prøv gjerne flere." },
    `### Rakel sier noe
«Dere trenger ikke å flytte hele verden for meg», sa Rakel endelig. «Jeg har gått glipp av tre kamper i år. Det er greit. Jeg har *valgt* det.»

«Så da spiller vi», sa Sindre lettet.

«Men», sa Rakel. «Ingen har spurt. Dere snakker *om* meg. Jeg sitter her.»

Sindre ble rød i ansiktet. Så gjorde han noe modig. «Hva synes du vi skal gjøre?» spurte han.

Hun tenkte seg om. «Prøv å flytte den. Går det ikke, så spill. Men ikke be meg om å gjøre et unntak. Det er omtrent som om jeg skulle be deg om å spille på feil lag én gang.»`,
    { eks: "Hva gjør laget med kampen?", los: ["**Hva er problemet?** Siste kamp er på en lørdag. Rakel holder sabbat.", "**Hvem gjelder det?** Rakel, de åtte andre, laget til Nes, dommeren og foreldrene som skal kjøre.", "**Hva kan vi gjøre?** Spille uten henne. La være å stille. Be henne gjøre et unntak. Spørre Nes om en annen dag.", "**Hvilke grunner finnes?** For å spørre: Det koster lite, og alle får kanskje være med. Imot: Nes har rett til å si nei, og en ny dag kan passe dårlig for noen andre.", "**Velg, og si hvorfor.** De spør. Sier Nes nei, spiller de lørdag, og Rakel er med på å bestemme laget."], navn: "Fem steg gjennom et dilemma" },
    `### Svaret fra Nes
Nes svarte samme kveld: «Skjønner godt! Vi kan onsdag 9. juni klokka 18. Eneste dagen.»

Jubelen varte i fire sekunder.

«Onsdag flyr jeg til Polen», sa Zofia. «Mormor fyller åtti.»

Hadde du trodd at det fantes en løsning der ingen mistet noe? Det er nettopp det som er vanskelig med dilemmaer. Men noe var annerledes nå. Alle snudde seg mot Zofia. Og alle spurte samtidig.

Hun så rundt seg. «Spill», sa hun. «Men dere må ringe meg i pausen. Og jeg vil ha drakta mi hengende på stolpen.»`,
    { tenk: `Noen mener at laget bare byttet ut én urettferdighet med en annen. Hva mener du? Hva er forskjellen på at Rakel mangler lørdag, og at Zofia mangler onsdag?`, svar: `Du kan si at det ikke er noen forskjell: Én mangler uansett. Du kan også si at Zofia fikk være med på å bestemme, og at Rakel har mistet mange kamper av samme grunn før. Noen vil si at religion bør veie tyngst, andre at familie gjør det. Pass på at du har en grunn.` },
    `### Når det ikke er noe dilemma
Et løfte skal holdes. Men hvis en venn har fått deg til å love å tie om at noen skader dem, er det ikke lenger et likt valg. **Når noen er i fare, sier du fra til en voksen du stoler på.** Da er det å bryte løftet det omsorgsfulle. Er det ingen du kan snakke med, kan du ringe Alarmtelefonen på 116 111 hele døgnet.

Det finnes også dilemmaer som er mye større enn fotball. Et kjent eksempel er mannen som ikke har råd til medisinen som kan redde kona. Han har spurt alle om hjelp. Skal han stjele den? Slike tenkte dilemmaer har folk diskutert i årevis, fordi de viser hva vi bygger på.`,
    { f: F.bilde("trikk", { navn: true, anim: false }), t: "Et berømt tankeeksperiment: Vogna treffer fem hvis du ikke gjør noe, og én hvis du trekker i spaken. **Hva sier hver av de fire tenkemåtene?**" },
    `To personer kan være enige om *hva* de skal gjøre, men av helt ulike grunner. Og to som bruker samme tenkemåte, kan bli uenige. Derfor er det viktig å spørre: «Hva bygger du på?» **Uenighet** er ikke det samme som uvennskap.`
  ], oppg: [
    { grad: 1, sp: `Er dette et dilemma, en fristelse eller bare et valg?\na) Skal jeg ha syltetøy eller ost?\nb) Skal jeg si til læreren at jeg har gjort leksa, når jeg ikke har det?\nc) Skal jeg gå i bursdagen til Minh eller besøke mormor, som er syk?`, svar: `a) bare et valg b) fristelse c) dilemma` },
    { grad: 2, sp: `Hvilken tenkemåte er det: plikt, følger, dyd eller nærhet?\na) «Jeg vil være en som tør å si fra.»\nb) «Det står i reglene at alle skal få spille.»\nc) «Hvis vi gjør det, kommer ingen på trening neste uke.»\nd) «Jeg så at hun gråt.»`, svar: `a) dyd b) plikt c) følger d) nærhet` },
    { grad: 3, sp: `Skriv om disse to setningene så de blir spørsmål *til* Rakel i stedet for noe *om* henne.\na) «Hun kan vel gjøre et unntak.»\nb) «Hun er sikkert lei seg.»`, svar: `For eksempel: a) «Er det noe du kan gjøre unntak fra, eller er det uaktuelt?» b) «Hvordan har du det med dette?»`, linjer: 3 },
    { grad: 4, sp: `Laget har samlet inn 6000 kroner til en cup. Så får de vite at to på laget ikke har råd til egenandelen, og at taket på klubbhuset lekker. Gå gjennom de fem stegene.`, svar: `Problem: Pengene rekker ikke til alt. Hvem: de to, resten av laget, alle som bruker klubbhuset. Muligheter: dekke egenandelen, dele beløpet, utsette cupen, samle inn mer, søke om støtte. Grunner: Alle bør få bli med, men taket blir verre av å vente. Pass på at ingen må fortelle foran alle at familien mangler penger.`, linjer: 8 },
    { grad: 5, sp: `Lukas spurte om Rakel kunne gjøre «et unntak, én gang». Når er det greit å gjøre unntak fra noe man tror på, og hvem bestemmer det? Finn ett eksempel der du synes unntak er rett, og ett der det er galt.`, svar: `Mange religioner har unntak innebygd: Syke trenger ikke å faste, og jøder kan bryte sabbaten for å redde liv. Mange mener at det er personen selv som må avgjøre, ikke de som har fordel av det. Et eksempel på galt unntak kan være å lyve «bare denne gangen» når det går ut over en annen.`, linjer: 7 }
  ] },
  { navn: "Linjene som sto tomme", km: "KM14608 KM14604 KM14605", inn: [
    `Tirsdag kveld ble alle sittende på gresset etter trening. Det var Jovna som sa det. «Vi har skrevet til Reinert. Alle ni. Vi spurte om han ville komme på den siste kampen.»

Arvid ble hvit, og så rød. «Hva svarte han?»

«Ingenting ennå.»

Da gikk Arvid inn i garderoben og hentet den gamle protokollen. Hendene hans skalv litt. «Da får dere høre det av meg først», sa han. «Rakel hadde nesten rett. Reinert holdt sabbat. Men han var ikke jødisk. Familien hans var **adventister**.»`,
    { regel: `**Adventistene** er en kristen kirke. De tror på Jesus, og de døper dem som selv har valgt det. Men de mener at budet om hviledagen gjelder den sjuende dagen i uka, slik også jødene mener. Derfor holder de lørdagen hellig, fra solnedgang fredag til solnedgang lørdag. Navnet kommer av *advent*, «komme», fordi de venter på at Jesus skal komme igjen.

Kirka kom til Norge i 1878. I dag har den mer enn 4000 medlemmer her i landet.`, navn: "Adventistene" },
    { les: "Det Arvid fortalte", av: "Tirsdag 8. juni, på gresset", tekst: `«Reinert var elleve, som meg. Han scoret ni mål på tre kamper. Vi elsket ham, på hverdager.

På lørdager gikk han ikke på skolen heller. Den gangen hadde vi skole på lørdag, alle sammen. Vi syntes at han slapp unna. Noen kalte ham Lørdags-Reinert. Jeg lo av det. De to første gangene han manglet, skrev jeg ingen grunn. Jeg var redd for at de skulle le av ordet også.

Så tapte vi tre lørdager på rad. Etter den siste samlet treneren oss her, omtrent der dere sitter. ‘Kan vi ha en på laget som mangler annenhver gang?’ sa han. ‘Rekk opp hånda, de som synes at det er rettferdig mot dere andre.’

Ingen rakte opp hånda. ‘Og de som synes at han bør finne på noe annet?’

Jeg så på de andre. En hånd gikk opp, og så en til. Jeg visste at det var galt. Jeg kjente det i magen. Og så så jeg min egen hånd der oppe.

Reinert sto ved porten med sykkelen. Han hørte alt. Han sa ingenting, han bare syklet.

Den kvelden skulle jeg føre protokollen. ‘Mangler: Reinert.’ Det var lett å skrive. Men i rubrikken for *grunn* klarte jeg ikke å skrive noe, for nå skammet jeg meg.

Uka etter spilte vi mot Berg uten ham. Da satte jeg bare en strek under *mangler*. Som om ingen var borte. Den streken er det verste jeg har skrevet.»` },
    { f: hender(), t: "**Hvor mange av dem tror du var uenige inni seg?**" },
    `Ingen sa noe på en stund. En måke gikk over midtbanen.

«Stemte dere over *ham*?» sa Jovna til slutt.

«Ja», sa Arvid.

«Går det an å stemme over det?» spurte Minh.`,
    `### Noe man ikke kan stemme over
**Menneskeverd** er at hvert menneske er verdt like mye, uansett hva det gjør, tror eller scorer. Mange kristne og jøder sier at mennesket er skapt i Guds bilde. Mange muslimer sier at alle er like for Gud. Humanister sier at mennesket har verdi i seg selv. De bygger på ulike ting, men her er de enige.

Etter andre verdenskrig skrev mange land ned rettigheter som alle skal ha. Det ble **menneskerettighetene**, vedtatt i FN i 1948. To av dem er viktige her:

- **Religionsfrihet:** Du kan tro på det du vil, skifte tro, eller la være å tro. Du kan vise det alene eller sammen med andre. Og ingen kan tvinge deg.
- **Ytringsfrihet:** Du kan si det du mener, også om religion. Det er lov å være uenig og å kritisere. Det er ikke lov å true noen, eller å spre hat mot folk på grunn av det de tror eller hvem de er.`,
    { f: tid([["1814", ["Grunnloven stenger", "jøder ute"]], ["1845", ["Andre kristne får", "egne menigheter"]], ["1851", ["Jøder får", "komme inn"]], ["1948", ["FN vedtar", "menneskerettighetene"]], ["1964", ["Fri religion", "inn i Grunnloven"]], ["2012", ["Staten har ikke lenger", "en egen religion"]]], { b: 1040 }), t: "Veien mot religionsfrihet i Norge. **Hvor mange år gikk det fra Grunnloven til punktet om fri religion?**" },
    `Se på tallet 1964. To år etter det sto Reinert ved porten. Loven var på hans side. Men loven var ikke på treningsfeltet den dagen. Det var det bare barna og en trener som var.

En **minoritet** er en gruppe som er mindre enn de andre i et samfunn. De som er mange, merker sjelden reglene, for reglene er laget rundt dem. Søndag er fridag i Norge fordi landet lenge har vært kristent. Den som har hviledag på lørdag eller den viktigste bønnen på fredag, må spørre. Hver gang.`,
    { f: F.soyler([["Andre kristne", 391], ["Islam", 202], ["Livssyn", 159], ["Buddhisme", 23], ["Hinduisme", 15], ["Sikhisme", 5], ["Jødedom", 0.8]], { enhet: "tusen" }), t: "Medlemmer i tros- og livssynssamfunn utenfor Den norske kirke 1. januar 2026, i tusen. Den norske kirke har omtrent 3,4 millioner medlemmer. De jødiske menighetene har under tusen. Kilde: Statistisk sentralbyrå." },
    { feil: "«Reglene er like for alle, så det er rettferdig.»", rett: "Samme regel kan treffe ulikt. «Alle kamper går på lørdag» er likt for alle, men bare noen må velge mellom laget og troen sin. Å behandle folk rettferdig kan bety å spørre: Hvem er det denne regelen er vanskelig for?" },
    `### Fordommer
Lørdags-Reinert. Navnet var ment som en spøk. En **fordom** er å ha bestemt seg for hvordan noen er, før man kjenner dem. Den som har fordommer, merker det sjelden selv.

Hva hjelper mot fordommer? Mange har forsket på det. Fakta hjelper litt. Men det som ofte hjelper mest, er å gjøre noe *sammen* med folk, der alle trengs. Som å spille på samme lag.`,
    `### Onsdag 9. juni
Det var sol, og tribunen var full. Drakta til Zofia hang på stolpen. På tredje benk var det en skeiv plass der ingen satte seg.

Klokka ti på seks kom det en mann gående over parkeringsplassen. Han var 71 år og hadde sagflis på jakka. Arvid reiste seg så fort at han veltet kaffen.

«Jeg fikk et brev», sa mannen. «Med ni underskrifter og veldig dårlig håndskrift.»

«Det var de som skrev det», sa Arvid. «Jeg turte ikke.» Så tok han pusten. «Jeg rakte opp hånda. I 1966. Jeg har angret på det hver gang jeg har åpnet den boka.»

Reinert så på ham lenge.

«Jeg så det», sa han. «Jeg var sint i omtrent førti år. De siste tjue har jeg mest lurt på hvordan det gikk med deg.»

«Er det tilgitt?» spurte Lukas, for han klarte ikke å la være.

«Det er vel det», sa Reinert. «Men jeg låser sykkelen.»

Sindre pekte på den skeive plassen. «Den er ledig», sa han. «Du kan få den, hvis du ikke husker hvem vi spiller mot.»`,
    { f: tribunen(), t: "Tredje benk." },
    `I pausen ringte de Zofia. Det sto 2–2, og bak henne sang en hel familie. Rakel scoret ett til. Så scoret Nes. Det ble 3–3.

Hov ble nummer to.

Anjali gråt litt. Sindre sparket i en bøtte. Så kom Reinert ned fra tribunen. «Den venstrebeinte spissen deres», sa han til Rakel. «Du senker skulderen før du skyter. Keeperen ser det. Jeg gjorde det samme.»

Etterpå la Arvid boka på fanget hans og ga ham pennen. «Du får skrive», sa han.

Reinert bladde til mai 1966. Tre ganger skrev han det samme ordet. Så ga han pennen tilbake. «Den med streken er din», sa han.`,
    { f: sisteSide(), t: "Siden fra 1966, slik den ser ut nå. **Hvem har skrevet hva?**" },
    { snakk: `Arvid sa det først etter seksti år. Var det for seint? Hva kan en unnskyldning gjøre, og hva kan den ikke gjøre? Trengte Arvid å si det høyt foran alle?`, navn: "Bedre seint?" },
    `### Om seksti år
Den siste kampen fikk den siste linja i protokollen.`,
    { f: protokoll("Hov IL, siste side", ["Dato", "Mot", "Res.", "Mangler", "Grunn"], [130, 76, 70, 100, 270], [["ons. 9. juni", "Nes", "3–3", "Zofia", "Mormor fyller 80. Spurt."]], { maks: 600, alt: "Siste linje i årets protokoll: onsdag 9. juni, Nes, 3–3. Mangler: Zofia. Grunn: Mormor fyller 80. Spurt." }), t: "**Hvilket ord har Arvid aldri skrevet i den rubrikken før?**" },
    `Bakerst i boka er det en blank side. Bodil ba laget skrive til dem som skal spille på Hov om seksti år.

Minh skrev: «Vintrene er blitt kortere her. Vi håper at dere fortsatt har snø. Vi sluttet å kaste drakter, vi lapper dem.» Lukas skrev: «Noen hos oss hadde ikke råd til sko. Nå har vi et skap med sko som går på rundgang. Har alle råd hos dere?» Ingrid skrev bare: «Har dere det bra?»

Det er store spørsmål. Hvordan bør vi leve når jorda skal rekke til flere enn oss? Mange kristne, jøder og muslimer sier at mennesket er satt til å passe på det Gud har skapt. Mange buddhister sier at alt henger sammen, så det vi gjør mot naturen, gjør vi mot oss selv. Mange humanister sier at vi har ansvar for hverandre, også for dem som ikke er født, fordi ingen andre kommer til å ta det for oss.`,
    { gjor: `Skriv et brev til en som er like gammel som deg om seksti år. Fortell om noe som er viktig nok til at *du* står over noe annet for det. Still ett spørsmål du virkelig lurer på. Legg brevet et sted det kan bli funnet.`, navn: "Til den som mangler ennå" },
    `Øverst i den nye protokollen står det en regel. Alle ni har skrevet under, og Bodil, Arvid og en båtbygger fra Lo:

> *Vi spør før vi stryker.*`
  ], oppg: [
    { grad: 1, sp: `Er det religionsfrihet eller ytringsfrihet?\na) å skifte religion\nb) å skrive i avisen at du er uenig med en biskop\nc) å gå i moskeen\nd) å la være å tro`, svar: `a) religionsfrihet b) ytringsfrihet c) religionsfrihet d) religionsfrihet` },
    { grad: 2, sp: `Hva er likt, og hva er ulikt, mellom lørdagen til Rakel og lørdagen til Reinert?`, svar: `Likt: Begge hviler fra fredag kveld til lørdag kveld og bygger på budet om den sjuende dagen. Ulikt: Rakel er jøde, og Reinert er kristen og tror på Jesus. Og Rakel fikk si hva hun ville. Det fikk ikke han.`, linjer: 4 },
    { grad: 3, sp: `Alle sporene om Reinert lå i boka. Skriv opp minst fire av dem, og forklar hva hvert spor betydde.`, svar: `Han manglet bare på lørdager: sabbaten. Rubrikken var tom i stedet for feil: Arvid visste noe. Ved 26. mai sto det bare en strek, og siden var navnet borte: Laget hadde stemt ham ut. «Noen bærer lenger enn et døgn»: Arvid bar på skyld. «Nesten alle kristne har søndag»: Noen har lørdag. «Jeg gikk ut igjen» i 1988: Arvid turte ikke å møte ham.`, linjer: 7 },
    { grad: 4, sp: `Hvor går grensen? Sett hver setning på en linje fra «lov og greit» til «ikke lov», og forklar.\na) «Jeg tror ikke på det dere tror på.»\nb) «Jeg synes regelen i religionen din er urettferdig mot kvinner.»\nc) «Alle i den religionen er dumme.»\nd) «Jeg skal ta deg hvis du går dit igjen.»`, svar: `a) Lov og greit. b) Lov. Det er kritikk av en regel, og man kan svare på den. c) Kan være lov å si, men det er en fordom som sårer og ikke er noe argument. Slikt kan bli mobbing, og skolen må stoppe det. d) En trussel. Det er ikke lov. Snakk om hvor dere er uenige.`, linjer: 7 },
    { grad: 5, sp: `«Hvis alle skal få fri til sitt, blir det aldri fotball.» Svar på det med et argument som tar innvendingen på alvor. Finn også en regel for når et lag bør flytte en kamp, og når det ikke kan kreves.`, svar: `Innvendingen har noe for seg: Et lag kan ikke flytte alt for alle. Et svar kan være at det sjelden trengs å flytte alt, men at det alltid går an å spørre. En mulig regel: Vi prøver når det koster lite for de fleste og betyr mye for den ene. Vi kan ikke kreve det av andre lag. Regelen din kan være en annen, så lenge du kan forsvare den.`, linjer: 8 }
  ] },
  { navn: "Ekstraomganger", km: "KM14607 KM14600 KM14609 KM14602", inn: [
    `Boka er nesten slutt, men du kan spille litt til. Her er det ingen som sier hvilket kapittel svaret står i. Bla gjerne bakover.

På sommerfesten fant laget på en lek. Én sa en ting, og de andre skulle finne noe som lignet i en annen religion. «Faste!» ropte Yusuf. «Fastetida», sa Lukas. «Jom kippur», sa Rakel. Da var det Sindre som stoppet. «Men er det det *samme*?» sa han.

### Å sammenligne uten å dømme
Det er lett å sammenligne slik at noen taper. Man tar det fineste fra sitt eget og det rareste fra de andre. Slik blir det lite kunnskap av.

- **Bruk de samme spørsmålene** på alle. Hva gjør de? Når? Hvorfor?
- **Se etter både likt og ulikt.** Finner du bare det ene, har du ikke lett lenge nok.
- **Skriv «mange» eller «noen».** Ingen religion er lik hos alle som hører til den.
- **La folk forklare seg selv.** Spør en som tror på det, hva det betyr.
- **Vent med å mene.** Beskriv først. Etterpå kan du være uenig, og da vet du hvorfor.`,
    { eks: "Er ramadan, fastetida og jom kippur det samme?", los: ["**Hva gjør de?** Muslimer lar være å spise og drikke fra det lysner til sola går ned. Kristne som faster, velger ofte noe å la være, for eksempel kjøtt eller godteri. Jøder verken spiser eller drikker.", "**Når?** En hel måned, som flytter seg gjennom året. Førti dager før påske. Ett døgn om høsten.", "**Hvorfor?** Å komme nærmere Gud går igjen hos alle tre. Mange muslimer nevner også dem som sulter. Kristne forbereder seg til påske. På jom kippur ber jøder om tilgivelse.", "**Hvem?** Barn og syke slipper i både islam og jødedom. I mange kirker bestemmer hver enkelt selv.", "**Svar:** Det er samme *slags* handling, men ikke den samme."], navn: "Svaret til Sindre" },
    `### Din tabell
Lag en stor tabell på et ark, med fire religioner bortover og fem spørsmål nedover. Begynn med det du husker, og slå opp resten. Skriv til slutt ett felt der du er usikker, og finn noen du kan spørre.`,
    { f: tabellen(), t: "Slik kan tabellen se ut." },
    { f: kortrad([{ t: "1", i: G(0, 8, 1.2, L("M0 -40V40M-24 -14H24", "#8a6239", 11)) }, { t: "2", i: G(0, 6, 1.1, P("M14 -34A36 36 0 1 0 14 34A28 28 0 1 1 14 -34Z", "#4f8a4c", 2.6)) }, { t: "3", i: G(0, 8, 1.1, L("M0 -38L33 19H-33ZM0 38L33 -19H-33Z", "#3b6fb3", 6)) }, { t: "4", i: G(0, 8, 1.1, C(0, 0, 36, "none", 7, "#e2a21f") + C(0, 0, 8, "#e2a21f", 0) + [0, 45, 90, 135].map(v => `<g transform="rotate(${v})">` + L("M-36 0H36", "#e2a21f", 5) + "</g>").join("")) }, { t: "5", i: G(0, 8, 1.1, L("M0 -30V34M-34 -22H34M-34 -22L-46 8H-22ZM34 -22L22 8H46Z", "#7a5a9e", 4)) }], { w: 150, h: 160, maks: 640, alt: "Fem symboler: et kors, en halvmåne, en stjerne med seks spisser, et hjul med åtte eiker og en vekt" }), t: "**Hvilke religioner hører symbol 1 til 4 til? Hva kan nummer 5 stå for?**" }
  ], oppg: [
    { grad: 1, sp: `Hvem kan ha sagt det: en kristen, en muslim, en jøde eller en buddhist? Noen kan passe til flere.\na) «Vi leser fra rullen på lørdag.»\nb) «Jeg lærer meg den første suren utenat.»\nc) «Jeg øver meg på å gi slipp.»\nd) «I natt feirer vi at graven var tom.»`, svar: `a) jøde b) muslim c) buddhist, men en humanist kunne også sagt det d) kristen` },
    { grad: 2, sp: `Rydd opp: Fire ord har havnet feil.\n\n- Kirke: preken, nattverd, minbar\n- Moské: mihrab, imam, kalk\n- Synagoge: Torarull, menora, stupa\n- Buddhistisk tempel: røkelse, lotus, sjofar`, svar: `Minbar hører til moskeen. Kalk hører til kirka. Stupa hører til det buddhistiske tempelet. Sjofar hører til synagogen.`, linjer: 4 },
    { grad: 2, sp: `Noen skriver: «Kristne hjelper de fattige fordi de er snille. Muslimer gjør det bare fordi de må.» Hvilke av de fem rådene bryter setningen? Skriv den bedre.`, svar: `Den tar det fineste fra den ene og det dårligste fra den andre. Den spør ikke begge om det samme, og den skriver ikke «mange» eller «noen». Bedre: «Mange kristne og mange muslimer gir til fattige. I islam heter det zakat og er en av de fem søylene. I kirka heter hjelpearbeidet diakoni. Mange i begge religioner gjør det gjerne.»`, linjer: 4 },
    { grad: 3, sp: `I mange fortellinger i boka er det én som mangler, eller én ingen legger merke til. Velg to av dem. Hvem mangler, hvem oppdager det, og hva skjer så?`, svar: `For eksempel: Tomas mangler da Jesus kommer, og han får en ny sjanse. Kvinnen som feide moskeen, dør uten at noen sier det, og Muhammed spør etter henne. Kisa mangler sønnen sin og oppdager at alle hus har mistet noen. Arbeideren klokka fem har ingen villet ha, til vingårdseieren kommer.`, linjer: 7 },
    { grad: 4, sp: `Finn to steder i boka der en gammel regel møtte noe nytt. Hva var regelen, hva var nytt, og hvordan løste folk det?`, svar: `For eksempel: fasten i Tromsø i juni, der noen bruker tidene fra Mekka. Sabbaten i Trondheim, der menigheten bruker faste klokkeslett. Budet om å ikke lyve, som må tolkes når noen deler bilder på nettet. Hviledagen og seriefinalen.`, linjer: 6 },
    { grad: 4, sp: `Lag en kilde som noen kan finne om seksti år: en liste, en kvittering, en melding eller en side i en protokoll. Den skal fortelle noe om hva som er viktig for deg, uten at du skriver det rett ut. La noen andre bruke de fire kildespørsmålene på den.`, svar: `Bytt med noen og sammenlign: Fant den andre det du hadde gjemt? Fant den andre noe du ikke hadde tenkt på? Det er slik historikere arbeider, og det er derfor de er forsiktige.`, linjer: 6 },
    { grad: 5, sp: `Velg ett spørsmål du ikke ble ferdig med i denne boka. Skriv det så det blir åpent. Skriv så hva en kristen, en muslim, en jøde, en buddhist og en humanist kunne ha svart, og hva du selv heller mot akkurat nå.`, svar: `Et åpent spørsmål kan ikke besvares med ja, nei eller et tall, for eksempel: «Hva skylder vi dem som kommer etter oss?» Pass på at du skriver «noen kristne» og «mange muslimer», for ingen kan svare for alle. Og skriv gjerne «akkurat nå» om deg selv. Du kan skifte mening uten å ha tapt.`, linjer: 9 }
  ] }
], sam: ["Et **dilemma** er et valg der noe viktig går tapt uansett. En **fristelse** er når du vet hva som er rett, men har lyst til noe annet.", "Du kan arbeide i fem steg: problemet, hvem det gjelder, muligheter, grunner, valg.", "Fire tenkemåter er **plikt**, **følger**, **dyd** og **nærhet**.", "**Menneskeverd** er at alle er verdt like mye. Det kan man ikke stemme over.", "**Religionsfrihet** og **ytringsfrihet** er menneskerettigheter. I Norge kom religionsfriheten inn i Grunnloven i 1964.", "**Adventister** er kristne som holder lørdagen hellig.", "Når noen er i fare, sier du fra til en voksen.", "Reinert manglet fordi ingen spurte. Vi spør før vi stryker."] };
return [kap9];
}];
}
