/* KRLE 7, kapittel 3: fagord, ting og tekster som kilder. Femke så posen i Levanger på søndag, altså nærmere Nidaros enn Munkeby. */
{
BOKER["krle-7"].mer = [...(BOKER["krle-7"].mer || []), () => {
const { PAA, skisse, dagslutt, S, FA, G, P, L, C, El, R, TX, TL, HAND, INK, toning, fig, scene, slump, mork, portrett, dagskort, gaar, flokk, aas, snitt, skog, gran, bjork, kirke, stein, aapning, himmel, strek, kortrad, logg } = BOKER["krle-7"].v();
// Byggeklossene: hver bit er en hugget stein
const kloss = (x, y, b, t, u, f) => G(x, y, 1, P(`M4 0H${b - 6}L${b} 6V${50}L${b - 5} 56H5L0 50V5Z`, f, 2.4) + L(`M9 8h${b * .3}`, "#ffffff66", 2.4) + TX(b / 2, 26, t, { s: 20, v: 800, f: "#fff" }) + TX(b / 2, 46, u, { s: 16, v: 600, f: "#fff" }));
const klosser = () => { const o = [[["mono", "én", FA.djup], ["te(os)", "gud", FA.rust], ["-isme", "lære", FA.mose]], [["poly", "mange", FA.djup], ["te(os)", "gud", FA.rust], ["-ist", "person", FA.mose]], [["a", "ikke", FA.djup], ["te(os)", "gud", FA.rust], ["-ist", "person", FA.mose]], [["teo(s)", "gud", FA.rust], ["-logi", "lære om", FA.plomme]]], ut = [["monoteisme", "troen på én gud"], ["polyteist", "en som tror på flere guder"], ["ateist", "en som ikke tror på noen gud"], ["teologi", "læren om Gud og troen"]];
  return fig(570, 280, o.map((r, j) => r.map(([t, u, f], i) => kloss(i * 102 + 1.5, j * 72 + 1.5, 97, t, u, f)).join("") + TX(320, j * 72 + 36, "=", { s: 24, v: 800, f: INK }) + TX(340, j * 72 + 25, ut[j][0], { a: "start", s: 20, v: 800, f: INK }) + TX(340, j * 72 + 46, ut[j][1], { a: "start", s: 16, v: 500, f: INK })).join(""), { maks: 580, alt: "Byggeklosser: mono, teos og isme blir monoteisme. Poly, teos og ist blir polyteist. A, teos og ist blir ateist. Teos og logi blir teologi." }); };
// Støpeformen av kleberstein: to kors og en hammer
const form = () => { const kors = "M-7 -42H7V-20H26V-6H7V38H-7V-6H-26V-20H-7Z", ham = "M-6 -44H6V2H30V28L0 36L-30 28V2H-6Z"; return fig(560, 230, R(0, 0, 560, 230, "#d9c49a", 8) + snitt(8, 8, 540, 210, 40, 3, "#ffffff66", 3) + P("M96 40Q100 30 116 30H440Q462 32 464 48L470 180Q468 198 448 200H112Q94 198 92 182Z", "#8f9a92") + P("M440 30Q462 32 464 48L470 180Q468 198 448 200H420Q446 120 440 30Z", "#77827b") + snitt(110, 40, 320, 150, 20, 8, "#ffffff44", 2.4) + G(176, 116, 1.2, P(kors, "#56605a") + L("M0 -42V-66", "#56605a", 9)) + G(284, 118, 1.2, P(ham, "#56605a") + L("M0 -44V-66", "#56605a", 9)) + G(392, 116, 1.2, P(kors, "#56605a") + L("M0 -42V-66", "#56605a", 9)), { maks: 460, alt: "En avlang støpeform av grå stein med tre fordypninger: et kors, en torshammer og et kors til." }); };
const sofia = () => { const kuppel = f => P("M-60 0V-34H-44Q-40 -74 0 -78Q40 -74 44 -34H60V0Z", f) + P("M-60 0V-22Q-74 -20 -78 0ZM60 0V-22Q74 -20 78 0Z", mork(f, .85)) + [-30, -10, 10, 30].map(x => P(`M${x - 5} -4V-16Q${x} -24 ${x + 5} -16V-4Z`, "#3f3a36")).join(""), minaret = x => R(x - 4, -96, 8, 96, "#e6dcc6") + P(`M${x - 6} -96L${x} -116L${x + 6} -96Z`, "#59646b"), felt = [["537", ["kirke"], L("M0 -78V-98M-8 -90H8", INK, 4)], ["1453", ["moské"], minaret(-92) + minaret(92) + L("M0 -78V-84", INK, 3) + P("M5 -102A10 10 0 1 0 5 -86A8 8 0 1 1 5 -102Z", INK)], ["1935", ["museum"], minaret(-92) + minaret(92) + R(-45, -112, 90, 28, FA.papir, 3, 2) + TX(0, -92, "billetter", { s: 20, v: 700 })], ["2020", ["moské igjen"], minaret(-92) + minaret(92) + L("M0 -78V-84", INK, 3) + P("M5 -102A10 10 0 1 0 5 -86A8 8 0 1 1 5 -102Z", INK)]];
  return fig(640, 152, felt.map(([a, t, x], i) => G(80 + i * 160, 98, .8, x + kuppel(["#c98d5e", "#c98d5e", "#c98d5e", "#c98d5e"][i])) + TX(80 + i * 160, 123, a, { s: 20, v: 800, f: PAA(FA.rust) }) + TX(80 + i * 160, 145, t, { s: 18, v: 600, f: INK })).join("") + L("M0 99H640", "#b9a888", 3), { maks: 680, alt: "Hagia Sofia i Istanbul gjennom tidene: kirke fra 537, moské fra 1453, museum fra 1935 og moské igjen fra 2020." }); };
const fire = l => fig(780, 236, l.map(([q, r], i) => G((i % 2) * 396, Math.floor(i / 2) * 122, 1, R(1.5, 1.5, 381, 111, FA.papir, 8, 2) + P("M1.5 10Q1.5 1.5 10 1.5H52V112.5H10Q1.5 112.5 1.5 104Z", [FA.djup, FA.fjord, FA.mose, FA.rust][i]) + TX(27, 68, i + 1, { s: 32, v: 800, f: "#fff" }) + TX(66, 31, q, { a: "start", s: 18, v: 800 }) + TL(66, 56, r, { a: "start", s: 15.5, v: 500, lh: 20 }))).join(""), { maks: 700, alt: l.map((q, i) => `${i + 1}. ${q[0]} ${q[1].join(" ")}`).join(" ") });

const kap3 = { navn: "Ting som forteller", f: aapning(3, himmel("#b7cdd0", "#efe3cb") + strek(180, 54, 1.3) + strek(620, 84, 1.1) + strek(880, 50, .8) + aas(196, 60, "#87a5a6", 14) + R(0, 196, 1000, 30, FA.fjord) + aas(240, 44, "#8fa562", 5) + P("M420 262Q440 176 560 164Q690 166 730 262Z", "#7f9a55") + snitt(450, 190, 240, 60, 20, 4, "#ffffff44") + bjork(520, 184, .6) + bjork(640, 188, .7) + kirke(250, 262, .9) + skog(250, 800, 1000, 7, .7, 5) + aas(274, 30, "#7d9a50", 9) + flokk(560, 312, .72, ["hawra", ["wiktor", { baerer: 1 }], "vy", "brage", "hallvard", "jorid"], 60), "Alstadhaug: en hvit steinkirke ved siden av en stor gravhaug der det vokser bjørker. Lag 4 går forbi, og Wiktor bærer posen."), laer: [
  "bruke fagord som myte, sekulær og monoteisme riktig",
  "bygge og forstå lange ord ved hjelp av klosser fra gresk",
  "stille fire spørsmål til en ting eller en tekst som kilde",
  "sammenligne to fortellinger fra to religioner"
], inn: [
  { les: "Loggbok for lag 4, dag 3", av: "Skrevet av Wiktor", f: dagskort("wiktor", 3, "onsdag 9. juni", "11 km å gå", "Regn fra klokka 18", ["Kan en ting fortelle sannheten?"]), tekst: `I dag er det jeg som bærer. 900 gram høres lite ut. De første fem kilometerne er det lite også. Etter ti har jeg gitt steinen et navn. Den heter Steinar.

I Levanger traff vi Femke fra Nederland. Hun har gått helt fra Sverige, og så har hun sittet tre dager på samme benk, for hun har fått et gnagsår hun beskriver som «på størrelse med Belgia». Da hun så posen, reiste hun seg likevel. «Den kjenner jeg! Den hang på sekken til en dame i rød anorakk. Vi møttes på brua her i byen på søndag. Hun sa god tur, og jeg sa god tur.»

Det første ordentlige sporet! Men så så Hawra på kartet og sa: «Vent. Levanger kommer *etter* Munkeby. Var hun her på søndag, må hun ha gått tilbake til Munkeby etterpå.»

«Hun snudde», sa Jorid. «Hun fikk vondt i kneet og ga opp. Stakkar.»

Det var sikkert sånn det var. Nå regner det så hardt at jeg skriver inne i soveposen. Steinar ligger ute i posen sin. Han er vant til det.` }
], del: [
  { navn: "Ord med deler", ferd: ["kr7-fagord"], antall: [1, 2, 2, 1, 1], inn: [
    `«Hun sto ved den greia med vann i, og så gikk hun bort til han fyren som leser, og så var det noe med en sånn duk», sa Wiktor. Han prøvde å forklare hva kusina gjorde da hun ble døpt.

«Døpefonten, presten og alteret», sa Vy.

«Det var det jeg sa.»

Et **fagord** gjør to ting. Det sparer deg for mange ord, og det gjør at andre forstår nøyaktig hva du mener.

### Ord i familie
De fleste religioner trenger tre ord: ett for religionen, ett for personen og ett som beskriver ting.`,
    { tab: [["Religion eller livssyn", "Person", "Beskriver ting"], ["kristendom", "en kristen", "en kristen salme"], ["islam", "en muslim", "en muslimsk høytid"], ["jødedom", "en jøde", "en jødisk bønn"], ["hinduisme", "en hindu", "et hinduistisk tempel"], ["buddhisme", "en buddhist", "en buddhistisk munk"], ["sikhisme", "en sikh", "en sikhisk høytid"], ["humanisme", "en humanist", "en humanistisk seremoni"]], t: "Navnene på religionene skrives med liten forbokstav på norsk. Men Gud, Allah, Bibelen og Koranen er navn og får stor." },
    `### Ord med klosser
Mange fagord er satt sammen av biter fra gresk. Kan du bitene, kan du gjette hva helt nye ord betyr. **Monoteisme** er troen på én gud, som i jødedom, kristendom og islam. **Polyteisme** er troen på flere guder. En **ateist** tror ikke at det finnes noen gud.`,
    { f: klosser(), t: "Fire ord bygd av noen få klosser. En **agnostiker** er en som mener at vi ikke kan vite om det finnes en gud. Der er *a* det samme som i ateist, og *gnosis* betyr kunnskap." },
    `### Ord som er lette å blande
- **Religion og livssyn.** Et **livssyn** er det du mener om livet, mennesket og rett og galt. En religion har også noe hellig eller guddommelig og et fellesskap med ritualer. *Tros- og livssynssamfunn* er et ord som rommer begge.
- **Sekulær og ateistisk.** **Sekulær** betyr at noe ikke er styrt av religion. En sekulær skole kan ha mange troende elever. Den er ikke imot religion.
- **Å konvertere og å forkynne.** En **konvertitt** har byttet religion. Å **forkynne** er å tale for en tro for at andre skal tro på den. I kirken er det helt vanlig. I KRLE-timen er det ikke lov.
- **Myte og løgn.** Til daglig kan *myte* bety noe som ikke stemmer. I KRLE er en **myte** en fortelling som forklarer noe stort, for eksempel hvordan verden ble til. Ordet sier ikke om den er sann.
- **Dogme og mening.** Et **dogme** er en lære som et trossamfunn regner som helt sikker. At Gud er én og tre på samme tid, er et dogme i de fleste kirker. At salmene bør synges fortere, er en mening.`,
    { eks: "Er setningen skrevet innenfra eller utenfra? «Buddha våknet og så sannheten om livet.»", los: ["**Innenfra** snakker en som deler troen. Da er *sannheten* et naturlig ord.", "**Utenfra** snakker en som beskriver. Da må det stå hvem som mener det.", "Setningen er skrevet innenfra. Utenfra kan den bli: «Buddhister tror at Buddha våknet og så sannheten om livet.»", "Begge setningene er lov. Men i en fagtekst må leseren kunne se hvem som mener hva."] },
    { feil: "«Myter er bare tull folk trodde på før.»", rett: "En myte er en fortelling som gir svar på store spørsmål. Forskere bruker ordet om fortellinger i alle religioner uten å dømme dem." },
    { visste: "*Pilegrim* kommer fra det latinske ordet *peregrinus*, som betyr fremmed eller en som kommer fra et annet sted. En pilegrim er altså først og fremst en som ikke er hjemme." }
  ], oppg: [
    { grad: 1, sp: "Skriv setningen ferdig med riktig ord:\na) En som er med i islam, er en …\nb) En bønn i jødedommen er en … bønn.\nc) En som tror på flere guder, er en …", svar: "a) muslim b) jødisk c) polyteist" },
    { grad: 3, sp: "Skriv om setningen så den er sett *utenfra*: «Gud ga Moses de ti bud på fjellet Sinai.»", linjer: 2, svar: "Eksempel: Mange jøder og kristne tror at Gud ga Moses de ti bud på fjellet Sinai." },
    { grad: 4, sp: "Klossen *mono* finnes også i ord som ikke handler om religion. Finn to slike ord, og forklar hva mono betyr i dem.", linjer: 3, svar: "Eksempel: En monolog er når én person snakker. Monopol er når bare én får selge noe. Mono betyr én eller alene." },
    { grad: 5, sp: "En skole har stille rom, halal i kantina, julegudstjeneste for dem som vil, og et annet tilbud for resten. Er skolen sekulær? Bruk det du vet om ordet, og begrunn svaret.", linjer: 5, svar: "Eksempel: Ja, hvis ingen religion styrer skolen og alle blir behandlet likt. Sekulær betyr ikke at religion er forbudt. Noen vil si at en gudstjeneste i skoletida gjør skolen mindre sekulær, også når den er frivillig." }
  ] },
  { navn: "Fire spørsmål til en ting", ferd: ["kr7-kulturarv"], antall: [1, 1, 2, 1, 1], inn: [
    `Ved Alstadhaug ligger det en gravhaug som er femtifem meter bred og nesten seks meter høy. Den er trolig fra tida mellom 400 og 700, og ingen har gravd i den. Rett ved siden av står en steinkirke fra slutten av 1100-tallet.

«Så de bygde kirken oppå det gamle?» spurte Wiktor.

«Ved siden av», sa en mann med notatbok. «Folk er glade i å bruke de samme stedene om igjen.» Han het Hogne og var pensjonert geolog. Nå gikk han fra kirke til kirke for å se på steinene de var bygd av. «Jeg er humanist», sa han. «Men jeg er svak for en god mur.»`,
    { f: portrett("hogne"), side: true },
    `### Å spørre en stein
Ting, bygninger og bilder kaller vi **materielle kilder**. De kan fortelle noe som ingen skrev ned. Men en ting snakker ikke av seg selv. Du må spørre, og det hjelper å stille de samme fire spørsmålene hver gang.

Wiktor tok fram Steinar. Hogne snudde ham mange ganger. Så skrev han:`,
    { f: fire([["Hva slags kilde er det?", ["En strandstein, slipt rund av bølger.", "Den hvite ringen er en åre av kvarts."]], ["Hvem laget den, og når?", ["Havet, over svært lang tid. Posen er", "sydd av et menneske, og ganske ny."]], ["Hva ble den brukt til?", ["Undersiden er flat og litt slitt. På den", "ene siden er det en stripe hvit maling."]], ["Hva sier den ikke?", ["Hvem som eide den, og hvorfor noen", "bar på den."]]]), t: "Hognes fire svar. **Hvilket av dem synes du er merkeligst?**" },
    `«Den er ikke fra fjellet i Sverige», sa Hogne. «Slike ligger det tusenvis av på strendene her inne i fjorden.»

### To religioner i samme form
I Danmark er det funnet en støpeform fra 900-tallet, hugget i **kleberstein**, en myk stein som tåler varme. Smeden helte flytende metall i den og kunne lage både kristne kors og torshammere.

Formen er en god kilde til at begge religionene fantes på samme tid og sted. Den forteller ikke hva smeden trodde. Kanskje var han kristen. Kanskje var han mest opptatt av å få solgt noe.`,
    { f: form(), t: "Tegning av støpeformen fra Trendgården i Danmark. Den har plass til to kors og én hammer." },
    `### Når tingen også er tekst
**Kulisteinen** sto på øya Kuløy på Smøla. Runene forteller at Tore og Hallvard reiste den, og at kristendommen da hadde vært tolv vintre i Norge. Den regnes som den eldste steinen i Norge der navnet Norge er brukt. Originalen står i Trondheim, på Vitenskapsmuseet.

En **stavkirke** er en kirke av tre, bygd rundt høye stolper. På taket sitter det ofte dragehoder ved siden av korsene. De ligner på utskjæringer fra vikingtiden. Håndverkerne brukte former de kunne fra før, også da de bygde noe nytt.

### Bilder med ulike regler
Et **ikon** viser Jesus, Maria eller en helgen, og mange ortodokse kysser det for å vise ære. I moskeer finner du sjelden bilder av mennesker. Der er det **kalligrafi**, vakkert skrevne vers fra Koranen, og **arabesker**, mønstre som kunne fortsatt i det uendelige. En **mandala** er et mønster som viser verden slik noen buddhister og hinduer forstår den. Noen munker lager mandalaer av farget sand og feier dem bort når de er ferdige.

Alle fire kan være vakre. Men en kunstner som ikke kjenner reglene, kan gjøre noe helt feil uten å vite det.`,
    { f: sofia(), t: "Hagia Sofia i Istanbul er nesten 1500 år gammel. Den samme bygningen har vært kirke, moské, museum og moské igjen." },
    `### Bøker det tok hundrevis av år å samle
Hellige bøker er både tekst og ting. De er skrevet, skrevet av, pyntet, kysset, gjemt og noen ganger brent.`,
    { tab: [["Bok", "Hvem", "Litt om den"], ["Tora", "jøder", "Fem bøker, skrevet for hånd på en rull"], ["Bibelen", "kristne", "To deler: Det gamle og Det nye testamentet"], ["Koranen", "muslimer", "114 kapitler, kalt *suraer*, på arabisk"], ["Vedaene", "hinduer", "Svært gamle sanger, lenge husket utenat"], ["Tripitaka", "buddhister", "Navnet betyr «tre kurver»: munkeregler, det Buddha lærte bort, og forklaringer"], ["Guru Granth Sahib", "sikher", "Mest sanger. Boka regnes som en levende lærer"]] },
    `Alt det vi har arvet av bygninger, ting, sanger og skikker, kaller vi **kulturarv**. Noe av den tilhører flere på en gang, og da kan den også skape strid. Hvem bestemmer over Hagia Sofia: de som ber der nå, de som bygde den, eller hele verden? Det finnes gode svar som peker i ulike retninger.`,
    { eks: "Tenk deg at forskere åpner en grav fra 900-tallet. Der ligger et lite kors av sølv ved siden av perler og en saks. Hva kan korset fortelle?", los: ["**Hva slags kilde?** Et smykke. Det henger i en ring og er slitt på kanten.", "**Hvem og når?** En smed, trolig på 900-tallet. Da blotet mange i Norge fortsatt til de norrøne gudene.", "**Hva ble det brukt til?** Til pynt, eller til å vise at eieren var kristen. Eller det var en gave eller noe hen byttet til seg.", "**Hva sier det ikke?** Hva eieren trodde. Korset viser at folk *kjente til* kristendommen. Mer kan vi ikke være sikre på."] },
    { regel: "1. Hva slags kilde er det?\n2. Hvem laget den, og når?\n3. Hva ble den brukt til?\n4. Hva sier den *ikke* noe om?", navn: "Fire spørsmål til en kilde" }
  ], oppg: [
    { grad: 2, sp: "Se på svarene til Hogne. Hvilke to ting viser at et menneske har brukt steinen eller vært nær den?", linjer: 2, svar: "Undersiden er litt slitt, og det er en stripe med hvit maling på den ene siden. (Posen er også laget av et menneske.)" },
    { grad: 4, sp: "Velg en ting du har i sekken eller på rommet. Still de fire spørsmålene, som om du fant den om fem hundre år og ikke visste hva den var.", linjer: 6, svar: "Eksempel, en ladekabel: 1) En tynn snor av plast og metall. 2) Laget i en fabrikk, omtrent 2025. 3) Kanskje brukt til å binde noe, eller som smykke. 4) Den sier ikke hva den skulle kobles til." },
    { grad: 5, sp: "Noen vil flytte en gammel altertavle fra en liten kirke til et museum, der den holder seg bedre. Menigheten vil ha den der den er. Skriv det beste argumentet for hver side, og foreslå en løsning.", linjer: 6, svar: "Eksempel: For museet: Tavla blir ikke ødelagt av kulde og fukt, og flere får se den. For kirken: Den ble laget for å brukes der, og den er en del av gudstjenesten. Løsning: Kirken får bedre lufting, og museet lager en kopi." }
  ] },
  { navn: "To sønner", km: "KM14600 KM14607", inn: [
    `Regnet slo mot teltduken. «Fortell noe», sa Brage. «Men egentlig ikke noe skummelt.»

«Pappa har en om en sønn som går hjemmefra», sa Vy. «Mamma har også en. Jeg trodde lenge at det var den samme.»

Religiøse tekster finnes i mange slag: *lover*, *salmer*, *brev*, *myter* og *lignelser*. En **lignelse** er en kort fortelling fra hverdagen med en mening til. Finn alltid ut hva slags tekst det er, før du spør hva den betyr. Den som leser en lignelse som en avisnotis, går glipp av det meste.`,
    { les: "Sønnen som ble sett på lang avstand", av: "Gjenfortalt etter Lukasevangeliet i Bibelen, kapittel 15", tekst: `En mann hadde to sønner. Den yngste ba om å få arven sin med en gang. Han reiste langt bort og brukte opp alt. Så ble det sult i landet. Han fikk arbeid med å passe griser, og han var så sulten at han ville ha spist maten deres.

Da tenkte han: «Jeg går hjem og sier at jeg ikke lenger fortjener å være sønnen hans. Kanskje jeg kan få være arbeider.» Mens han ennå var langt borte, fikk faren øye på ham. Den gamle mannen løp imot ham og omfavnet ham før han rakk å si alt han hadde øvd på. Det ble fest.

Den eldste sønnen ville ikke gå inn. «Jeg har vært her hele tida», sa han. «For meg har du aldri laget noen fest.»` },
    { les: "Sønnen som ikke kjente igjen huset", av: "Gjenfortalt etter Lotus-sutraen, en hellig tekst for mange buddhister", tekst: `En gutt gikk hjemmefra og ble borte i femti år. Han ble fattig og gikk fra by til by. Faren lette etter ham og ble samtidig svært rik.

En dag sto sønnen utenfor et stort hus. Han skjønte ikke at det var farens, og han ble redd for den fine mannen som så på ham. Faren kjente ham straks. Men da han sendte folk etter ham, trodde sønnen at han skulle bli tatt til fange, og han besvimte av skrekk.

Da gjorde faren noe annet. Han ga sønnen en enkel jobb med å måke møkk, og selv kledde han seg i skitne klær for å kunne arbeide ved siden av ham. I tjue år lot han ham få stadig mer ansvar. Først da sønnen stolte på seg selv, sa faren: «Alt dette er ditt. Det har vært ditt hele tida.»` },
    `### Like på utsiden
Begge fortellingene har en far, en sønn som drar, fattigdom og møkk. Men de lærer bort ulike ting. Mange kristne ser faren i den første som et bilde på Gud, som tar imot før noen har gjort seg fortjent til det. I den andre er poenget at alle har noe verdifullt i seg som de ikke vet om, og at Buddha lærer folk litt om gangen, i det tempoet de tåler.`,
    { tab: [["", "Lukas\u00adevangeliet", "Lotus-sutraen"], ["Hvorfor kommer sønnen?", "Han angrer og vil hjem.", "Han havner der ved en tilfeldighet."], ["Hva gjør faren?", "Løper ham i møte.", "Venter i tjue år."], ["Hva må sønnen lære?", "At han er tilgitt.", "At han er verdt noe."], ["Hvem kan faren være et bilde på?", "Gud", "Buddha"]] },
    `### Fortellinger om begynnelsen
Alle folk har spurt hvor verden kommer fra. **Skapelsesfortellinger** viser hva de som fortalte, syntes var viktig. I Bibelen skaper Gud verden på seks dager og hviler på den sjuende. I den norrøne fortellingen lager Odin og brødrene hans verden av kroppen til jotnen Yme, og de gjør to trær om til de første menneskene, Ask og Embla. I noen hinduistiske fortellinger blir verden til, går under og blir til igjen, om og om igjen.

Naturvitenskapen svarer på *hvordan* universet ble til, og *når*: for omtrent 13,8 milliarder år siden. Fortellingene svarer mest på *hvorfor*, og hva slags sted verden er. Mange troende har plass til begge deler. Noen mener at den religiøse fortellingen må forstås ordrett.`,
    { snakk: "Vy fikk to fortellinger hjemme. «Hvilken er best?» spurte Jorid.\n\n«Den første når jeg har gjort noe dumt», sa Vy. «Den andre når jeg ikke tør noe.»\n\na) Hva mener hun?\n\nb) Den eldste broren i den første fortellingen får ikke noe svar på hvordan han skal ha det. Synes dere at han har rett til å være sur?", navn: "Når trenger du hvilken fortelling?" }
  ], oppg: [
    { grad: 1, sp: "Hva er en lignelse?", linjer: 2, svar: "En kort fortelling fra hverdagen som har en mening til." },
    { grad: 1, sp: "Hvem passer til hvilken fortelling, Lukasevangeliet eller Lotus-sutraen?\na) faren som løper\nb) sønnen som besvimer\nc) den sure broren", svar: "a) Lukasevangeliet b) Lotus-sutraen c) Lukasevangeliet" },
    { grad: 2, sp: "Skriv to ting som er like i de to fortellingene om sønnen, og to ting som er ulike.", linjer: 4, svar: "Eksempel: Like: En sønn drar hjemmefra, og han blir fattig. Ulike: I den første angrer sønnen og går hjem selv, i den andre kjenner han ikke igjen huset. I den første tilgir faren med en gang, i den andre venter han i tjue år." },
    { grad: 2, sp: "Hva svarer naturvitenskapen på, og hva svarer skapelsesfortellingene mest på?", linjer: 2, svar: "Naturvitenskapen svarer på hvordan og når. Skapelsesfortellingene svarer mest på hvorfor og hva det betyr." },
    { grad: 3, sp: "Hvorfor fortalte ikke faren i Lotus-sutraen sannheten med en gang? Hva kan buddhister lære av det?", linjer: 3, svar: "Eksempel: Sønnen ville blitt redd og ikke trodd på ham. Mange buddhister lærer av fortellingen at Buddha tilpasset det han sa, så folk kunne forstå det steg for steg." },
    { grad: 3, sp: "I den norrøne fortellingen blir verden laget av kroppen til en jotne, og menneskene av to trær. Hva kan det si om hvordan norrøne folk så på naturen?", linjer: 3, svar: "Eksempel: At mennesker, trær og jord hører sammen og er laget av noe levende. Kanskje også at verden ble til gjennom kamp." },
    { grad: 4, sp: "Fortell historien om den første sønnen på nytt fra den eldste broren sin side, med 60–100 ord. Bestem om han til slutt går inn på festen.", linjer: 6, svar: "Eksempel: «Jeg hørte musikken helt fra åkeren. Ingen hadde sagt noe til meg. Alle disse årene hadde jeg stått opp før sola, og så var det han de feiret. Far kom ut i mørket. Han sa at alt hans var mitt. Det var ikke det jeg ville høre. Jeg ville høre at noen hadde lagt merke til meg. Så åpnet han døra, og jeg så broren min. Han var så tynn. Jeg gikk inn, men jeg danset ikke.»" },
    { grad: 5, sp: "To forskere finner den samme fortellingen i to religioner. Den ene sier: «Da har den ene lånt av den andre.» Finn minst to andre forklaringer, og si hva slags spor du ville lett etter for å finne ut hvem som har rett.", linjer: 6, svar: "Eksempel: 1) Mennesker overalt opplever at barn går hjemmefra, så folk kan ha funnet på lignende historier uavhengig av hverandre. 2) Begge kan ha arvet den fra en enda eldre fortelling. 3) Reisende kan ha tatt den med muntlig. Jeg ville sett etter når tekstene ble skrevet ned, om folk reiste mellom stedene, og om det er rare småting som er helt like." }
  ] }
], sam: [
  "Fagord gjør at vi sier akkurat det vi mener. Mange er bygd av klosser fra gresk, som mono, poly, teos og -isme.",
  "Innenfra forteller den som deler troen. Utenfra beskriver vi, med ord som «tror» og «mener».",
  "Ting, bygninger og bilder er materielle kilder. Vi spør hva det er, hvem som laget det, hva det ble brukt til, og hva det ikke forteller.",
  "Støpeformen med kors og hammer, Kulisteinen og Hagia Sofia viser at religioner har levd ved siden av hverandre og etter hverandre.",
  "Lignelser og skapelsesfortellinger kan ligne på hverandre fra religion til religion, men ha ulike poeng."
], samf: dagslutt(3, "77 → 66 km", ["Eieren: en dame i rød anorakk (Femke så henne).", "Søndag: på brua i Levanger, med posen på sekken.", "Tirsdag: posen ligger ved Munkeby.", "Altså: Hun snudde. Men hvor langt hadde hun kommet?", "Hvit maling? På en stein?"]) };
return [kap3]; }];
}
