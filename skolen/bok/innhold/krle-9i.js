/* KRLE 9, kapittel 9: Forbilder, med lån nr. 10. Tegnehjelperne ligger på boka (v) i krle-9.js. Kristoffer og oldefaren er diktet opp. Kildene til de gylne reglene: Matteus 7,12, Talmud (Shabbat 31a), Analektene 15,24, an-Nawawis hadith 13. Egne gjengivelser. */
{
BOKER["krle-9"].mer = [...(BOKER["krle-9"].mer || []), () => { const v = BOKER["krle-9"].v(), { FA, S, INK, SVAK, SERIF, P, L, C, E, R, G, TX, TL, fig, TING, seddel, notat, tidslinje, lys, mork } = v;
// Saltmarsjen: flere og flere langs veien
const saltmarsj = () => { let d = ""; const rad = (x, n) => { let u = ""; for (let i = 0; i < n; i++) { const k = i % 3, r = Math.floor(i / 3); u += C(x + r * 13, 88 - k * 14 + (r % 2) * 4, 5, FA.brun); } return u; }; [[34, 2], [92, 4], [160, 7], [246, 12], [354, 18]].forEach(([x, n]) => d += rad(x, n)); return fig(640, 206, P("M476 206C470 160 500 130 492 96C486 60 520 30 516 0H640V206Z", "#bcd8de") + L("M500 100Q520 92 540 100T580 100T620 100M508 140Q528 132 548 140T588 140T628 140", "#8fb7c0", 3) + L("M22 108H486", "#a99f8c", 6, `stroke-dasharray="3 10"`) + d + P("M548 80Q576 40 604 80Z", "#fffdf8", 2.4, "#8a8274") + TX(576, 104, "salt", { s: 18, v: 800 }) + TL(20, 140, ["12. mars 1930", "79 mennesker"], { a: "start", s: 18.5, v: 800, lh: 24 }) + TX(252, 152, "ca. 390 km", { s: 18, v: 500, f: SVAK }) + TL(470, 140, ["5. april", "tusenvis"], { a: "end", s: 18.5, v: 800, lh: 24 }), { maks: 600, alt: "Saltmarsjen tegnet som en vei mot havet. 12. mars 1930 går 79 mennesker. Punktene blir flere og flere langs veien, som er omtrent 390 kilometer. 5. april er de tusenvis ved havet, der saltet ligger." }); };
// Personen, handlingen og ideen
const treLag = () => fig(640, 196, [["Personen", ["Hvem var hen?", "Hva gjorde hen galt?"], FA.sjo], ["Handlingen", ["Hva skjedde?", "Hvem ble hjulpet?"], FA.rust], ["Ideen", ["Hva kan sies", "til alle?"], FA.oker]].map(([a, t, f], i) => { const x = 4 + i * 214; return R(x, 30, 204, 122, lys(f, .86), 10, 2.6, f) + TX(x + 102, 68, a, { s: 22, v: 800, f: S }) + TL(x + 102, 102, t, { s: 18, v: 500, f: S, lh: 26 }); }).join("") + TX(106, 184, "kan svikte", { s: 18, v: 700, f: SVAK }) + TX(320, 184, "kan være stor likevel", { s: 18, v: 700, f: SVAK }) + TX(534, 184, "må tåle å bli prøvd", { s: 18, v: 700, f: SVAK }), { maks: 620, alt: "Tre ting å skille mellom. Personen: Hvem var hen, og hva gjorde hen galt? Kan svikte. Handlingen: Hva skjedde, og hvem ble hjulpet? Kan være stor likevel. Ideen: Hva kan sies til alle? Må tåle å bli prøvd." });
return [
{ navn: "Forbilder", f: seddel(10, () => G(0, 0, 1.05, TING.salt()), { av: "Kristoffer, 8A (etter oldefar)", dato: "25. januar 2000", naar: "når noen kan bevise at det er ekte" }),
  laer: ["å gjøre rede for etiske ideer hos forbilder fra ulike religioner og livssyn", "å sammenligne ulike utgaver av den gylne regel", "å forklare hva ikkevold og sivil ulydighet er", "å skille mellom personen, handlingen og ideen når et forbilde blir kritisert"],
  inn: [
    { les: "Frids liste, mandag 28. september", av: "Rom 23. Til stede: alle tre og Kristoffer, 40", tekst: `1. **Hva er det?** Et syltetøyglass med grått salt. Etiketten sier «Dandi 1930».

2. **Hvem eier det?** Kristoffer. Han driver jernvarehandelen i Storgata. Oldefaren hans var sjømann og sa at han hadde fått saltet av en som hadde fått det av Gandhi.

3. **Betingelsen.** «Når noen kan bevise at det er ekte.» Aud skrev: «Så da blir det her.»

4. **Undersøkelse.** Kacper ringte universitetet. En kjemiker sa at salt er salt. Hun kunne kanskje finne ut om det kom fra havet. Hun kunne aldri finne ut hvem som hadde *gitt* det til hvem.` },
    `«Oldefar var full av historier», sa Kristoffer. «Han hadde også bokset med en kenguru.»

    Ronja skrudde av lokket og luktet. «Hvis det ikke er ekte», sa hun, «er det da noe galt med Gandhi?» Det var et bedre spørsmål enn hun var klar over.`
  ],
  del: [
  { navn: "Noen som nekter", km: "KM14625", inn: [
    `I 1930 styrte Storbritannia India. En lov sa at ingen indere fikk lage eller selge salt uten å betale skatt til britene. I et varmt land trenger alle salt, og de fattigste merket skatten mest.

    12. mars begynte **Mahatma Gandhi** å gå. Han var 60 år og hadde med seg 78 følgesvenner. De gikk omtrent 390 kilometer, og i hver landsby kom det flere. Om morgenen 6. april bøyde han seg på stranda i Dandi og tok opp litt salt. Dermed hadde han brutt loven, foran hele verden. Titusener gjorde det samme etterpå, og rundt 60 000 mennesker ble arrestert det året.`,
    { f: saltmarsj(), t: "Saltmarsjen. Målet var ikke saltet, men at alle skulle se hvem som fikk problemer når noen tok det." },
    `Gandhi var hindu og bygde på **ahimsa**, å ikke skade levende vesener. Det er en gammel idé i hinduisme, buddhisme og jainisme. Han gjorde den til en måte å *kjempe* på og kalte den **satyagraha**, å holde fast ved sannheten. Ingen skulle slå, heller ikke slå tilbake. Poenget var ikke å vinne over motstanderen, men å vinne ham for saken.

    ### Setet på bussen
    I Montgomery i USA måtte svarte passasjerer sitte bakerst i bussen og reise seg for hvite. 2. mars 1955 nektet **Claudette Colvin** å reise seg. Hun var 15 år. Ni måneder senere gjorde **Rosa Parks** det samme. Da lot svarte innbyggere i byen være å ta bussen i over et år, til loven falt. Den som ledet dem, var en 26 år gammel prest som het **Martin Luther King**.

    King hadde lært av både Jesus og Gandhi. I et brev fra fengselet i 1963 forklarte han hvorfor han brøt loven. En lov er urettferdig når den krenker menneskeverdet, skrev han, og da kan man bryte den. Men det må gjøres *åpent*, *uten vold* og med *vilje til å ta straffen*. Slik viser man respekt for loven som idé, samtidig som man sier nei til akkurat denne. Det kalles **sivil ulydighet**.

    Brevet var et svar til åtte religiøse ledere i byen, som hadde bedt ham vente til tida var moden. King svarte at han ennå ikke hadde vært med på en aksjon som kom til rett tid, hvis man spurte dem som ikke led under uretten. Samme sommer holdt han talen om at han hadde en drøm.`,
    { eks: "Er dette sivil ulydighet? a) En gruppe setter seg på veien foran en maskin og blir sittende til politiet bærer dem bort. b) Noen knuser rutene hos firmaet om natta og stikker av.", los: ["**Bruk de tre kravene:** åpent, uten vold, villig til å ta straffen.", "**a)** De gjør det åpent, ingen blir skadet, og de venter på politiet. Ja.", "**b)** De skjuler seg, ødelegger og stikker av. Nei, uansett hvor god saken er.", "**Merk:** At noe *er* sivil ulydighet, betyr ikke at det er *riktig*. Det må drøftes for seg. Folk har brukt metoden for saker du ville vært helt uenig i."] },
    `### Etterpå
    Å stanse en urett er én ting. Hvordan skal folk leve sammen etterpå? I Sør-Afrika hadde **apartheid** delt folk etter hudfarge i over førti år. Da det tok slutt, ledet erkebiskop **Desmond Tutu** en kommisjon der ofre fikk fortelle og overgripere kunne be om amnesti hvis de fortalte hele sannheten. Målet var **forsoning**, ikke hevn. Tutu brukte ordet **ubuntu**, som finnes i flere språk i det sørlige Afrika:`,
    { f: F.kilde("Et menneske er et menneske gjennom andre mennesker.", { slag: "Ordtak", hvem: "kjent på flere språk i det sørlige Afrika" }) },
    `Den som gjør andre mindre, blir altså selv mindre. Ikke alle var fornøyde. Noen mente at forsoningen ble betalt av ofrene, som måtte se overgriperne gå fri.`
  ], oppg: [
    { grad: 1, sp: "Hvilke tre krav stilte King til den som bryter en urettferdig lov?", svar: "Det må skje åpent, uten vold og med vilje til å ta straffen." },
    { grad: 2, sp: "Forklar *ahimsa* og *satyagraha*. Hva er forskjellen?", svar: "Ahimsa er å ikke skade levende vesener. Satyagraha er Gandhis metode: å holde fast ved sannheten og kjempe mot urett uten vold. Ahimsa er ideen, og satyagraha er måten å bruke den på." },
    { grad: 3, sp: "Hvorfor valgte Gandhi *salt* og ikke for eksempel jernbanen eller silke? Finn minst to grunner.", svar: "Alle trengte salt, også de fattigste, så alle forsto saken og kunne være med. Det var enkelt å bryte loven uten vold: Man bøyde seg og tok det. Og det så urimelig ut å straffe noen for å plukke opp noe fra stranda." },
    { grad: 4, sp: "Claudette Colvin er mye mindre kjent enn Rosa Parks. Hva kan grunnene være, og hva sier det om hvordan forbilder blir til?", svar: "Hun var bare 15 år, og lederne mente at en voksen, kjent kvinne ville få flere med seg. Forbilder blir altså ikke bare skapt av det de gjør, men også av hvem som velger å fortelle om dem. Det finnes trolig mange modige vi aldri har hørt om." },
    { grad: 5, sp: "Kommisjonen i Sør-Afrika ga amnesti til overgripere som fortalte sannheten. Skriv én replikk fra en som mener at det var riktig, én fra en som mener at det var galt, og en tredje fra deg selv.", svar: "For eksempel: «Uten amnesti hadde de tiet, og vi hadde aldri fått vite hvor sønnen min ligger.» «Han fortalte det med tørr stemme og gikk hjem til middag. Jeg fikk sannheten, men ikke rettferdighet.» «Jeg forstår begge. Kanskje burde de som slapp straff, i det minste ha gitt noe tilbake.»" }
  ] },

  { navn: "Den samme regelen med ulike ord", km: "KM14625", inn: [
    `Rabbineren **Hillel** ble en gang bedt om å lære bort hele Toraen mens spørreren sto på ett bein. Det var ment som en spøk. Hillel svarte omtrent slik: Det du selv hater, skal du ikke gjøre mot andre. Resten er forklaringer. Gå og lær!

    Det siste blir ofte glemt.

    **Den gylne regel** finnes i svært mange religioner og livssyn. Den ble ikke funnet opp ett sted og sendt rundt. Folk har kommet fram til den igjen og igjen.`,
    { f: F.bilde("gyldenregel", { navn: true, anim: false }), t: "Seks religioner og humanismen rundt den samme tanken. Ordene er ikke de samme." },
    { tab: [["Hvem", "Omtrent slik", "Form"], ["Jesus", "Alt dere vil at andre skal gjøre mot dere, skal dere gjøre mot dem.", "Gjør"], ["Hillel", "Det du selv hater, skal du ikke gjøre mot andre.", "La være"], ["Konfucius", "Det du ikke ønsker for deg selv, skal du ikke gjøre mot andre.", "La være"], ["Muhammed", "Ingen av dere tror på ordentlig før han ønsker for sin bror det han ønsker for seg selv.", "Ønsk"]], t: "Fire utgaver. Se på verbet." },
    `### Gjør, la være eller ønsk?
    Forskjellen er større enn den ser ut til. «La være»-regelen kan du følge ved å sitte helt stille. Den verner folk mot deg. «Gjør»-regelen krever at du reiser deg. Men den kan også bli påtrengende: Den som elsker overraskelsesfester, bør ikke uten videre lage en for en som hater dem. Muhammeds utgave, som er overlevert i en *hadith*, handler ikke først om handlingen, men om hva du *unner* andre.

    Kritikere har pekt på at regelen forutsetter at andre vil det samme som deg. Forsvarerne svarer at det du egentlig ønsker for deg selv, er å bli *hørt*. Da betyr regelen: Finn ut hva den andre trenger.

    ### Hvem er «andre»?
    Det virkelig vanskelige ordet er *andre*. Gjelder det naboen, de som tror det samme, alle? Forbildene i flere religioner er kjent nettopp fordi de flyttet den grensen utover.

    - **Jesus** fortalte om samaritaneren, en mann fra et folk tilhørerne så ned på, som hjalp en fremmed da de fromme gikk forbi. Å hjelpe den som er i nød, uten å kreve noe igjen, heter **barmhjertighet**. Han sa også at man skal elske fiendene sine.
    - **Buddha** lærte at hat aldri tar slutt ved hat, men ved at noen slutter å hate. **Medfølelsen** skal gjelde alt som lever.
    - **Muhammed** sa ifølge overleveringene i en tale mot slutten av livet at ingen er bedre enn andre på grunn av folk eller hudfarge. Det som teller, er hvordan man lever.
    - **Guru Nanak**, den første guruen i sikhismen, gjorde det til mat. I et samfunn der folk av ulik kaste ikke spiste sammen, satte han rik og fattig på det samme gulvet til det samme måltidet.`,
    { f: F.bilde("langar", { navn: true, anim: false }), t: "Langar, det felles måltidet i en gurdwara. Alle sitter i samme høyde. Det gjelder også statsministeren, hvis hen er sulten." },
    `Legg merke til hva Nanak gjør. Han holder ikke en tale om likeverd. Han lager en *situasjon* der det er umulig å late som noe annet. 1. januar 2026 var det 4 518 medlemmer i sikhiske trossamfunn i Norge, og i gurdwaraene her blir det fortsatt servert mat til alle som kommer, uansett tro. *Kilde: SSB.*`
  ], oppg: [
    { grad: 1, sp: "Hvem sa omtrent dette? a) «Resten er forklaringer. Gå og lær!» b) «Hat tar aldri slutt ved hat.» c) «Elsk fiendene deres.»", svar: "a) Hillel b) Buddha c) Jesus" },
    { grad: 2, sp: "Hvilken idé ligger bak måltidet *langar*? Hva er det Nanak viser uten å si det?", svar: "At alle mennesker er like mye verdt. Når rik og fattig sitter på samme gulv og spiser den samme maten, blir forskjellen mellom dem borte mens måltidet varer." },
    { grad: 3, sp: "Finn en situasjon der «la være»-regelen er nok, og en der den ikke er nok. Hva sier «gjør»-regelen i den siste?", svar: "Nok: Du har lyst til å dele et flaut bilde av en venn, og lar være. Ikke nok: Noen sitter alene hver dag. Da gjør du ingenting galt mot dem, men heller ikke noe godt. «Gjør»-regelen sier at du skal gå bort dit, slik du ville ønsket at noen gjorde for deg." },
    { grad: 4, sp: "«Behandle andre slik *de* vil bli behandlet.» Noen kaller dette en bedre regel enn den gylne. Er den det? Finn en styrke og en svakhet.", svar: "Styrke: Man må spørre i stedet for å gjette, og respektere at folk er ulike. Svakhet: Andre kan ønske noe som er skadelig eller urimelig, for eksempel at du skal lyve for dem. Da hjelper det å spørre hva du selv ville godtatt." },
    { grad: 5, sp: "Nanak gjorde en idé om til et måltid. Velg en annen idé fra kapitlet, og lag en vane eller en situasjon på skolen som viser den uten at noen må holde tale. Hva kan gå galt?", svar: "For eksempel ubuntu: En klasse får poeng i en konkurranse bare for den som ligger *sist*, så alle må hjelpe hverandre opp. Det som kan gå galt, er at den som er sist, føler seg som et problem. Et godt svar viser både hvordan ideen blir synlig, og en ærlig innvending." }
  ] },

  { navn: "Når forbildet har flekker", ferd: ["kr9-forbilder"], antall: [2, 2, 1, 1, 0], km: "KM14625", inn: [
    `Frid hadde lest videre om Gandhi. Hun var ikke glad. «Han skrev stygge ting om svarte i Sør-Afrika», sa hun. «Da han bodde der som ung advokat.»

    Det stemmer. Han brukte nedsettende ord om dem og ville ikke at indere skulle bli regnet sammen med dem. Han var dessuten hard mot flere i sin egen familie. Historikere er uenige om hvor mye han forandret seg siden, men tekstene finnes.

    «Skal vi stryke ham, da?» sa Kacper.`,
    { f: treLag(), t: "Tre ting å holde fra hverandre når du vurderer et forbilde" },
    `Å vite at et forbilde gjorde noe galt, gjør ikke ideen usann. Ideen om at man kan kjempe uten vold, ble brukt av King, som selv var svart, og av svarte i Sør-Afrika, landet der Gandhi hadde skrevet de stygge tingene. De tok ideen og lot fordommene ligge. Men det motsatte er også feil: å tie om flekkene fordi saken var god. Den som blir stående uten feil, er ikke lenger et menneske vi kan lære av, bare en statue.

    ### Fire til
    **Abdul Sattar Edhi** (1928–2016) begynte med en liten klinikk og én gammel varebil i Karachi i Pakistan. Da han døde, var tjenesten hans en av verdens største frivillige ambulansetjenester. Han var muslim, eide nesten ingenting selv og hjalp alle. Folk spurte ham hvorfor han hentet kristne og hinduer i ambulansen sin. «Fordi ambulansen er mer muslimsk enn dere», skal han ha svart. Setningen er gjenfortalt så mange ganger at det er vanskelig å vite nøyaktig hva han sa.

    **Albert Schweitzer** (1875–1965) var prest, organist og lege og drev et sykehus i Gabon i store deler av livet. Ideen hans var **ærefrykt for livet**: Alt som lever, vil leve, akkurat som jeg. Han fikk Nobels fredspris for 1952. Han er også blitt kritisert for å behandle afrikanere som barn som trengte en voksen.

    **Bertha von Suttner** (1843–1914) mente at krig ikke er en naturlov. Mennesker har laget den, og da kan de slutte. Romanen *Ned med våpnene!* fra 1889 ble lest over hele Europa, og i 1905 var hun den første kvinnen som fikk Nobels fredspris. Motstanderne lo av henne og kalte henne naiv. Hun døde noen uker før første verdenskrig brøt ut.

    **Konfucius** (551–479 f.Kr. etter tradisjonen) snakket lite om guder og mye om riktige *forhold* mellom mennesker: barn og foreldre, venner, folk og leder. Og han snakket om øving. Man blir ikke et godt menneske ved å mene det rette, men ved å gjøre det igjen og igjen, til det sitter. Omtrent som å spille piano.`,
    { tab: [["Hvem", "Bygger på", "Idé"], ["Gandhi", "Hinduisme", "Kjemp uten å skade"], ["King", "Kristendom", "Bryt urettferdige lover åpent"], ["Edhi", "Islam", "Hjelp alle, uansett tro"], ["Suttner", "Humanistiske ideer", "Krig er noe vi kan slutte med"], ["Konfucius", "Kinesisk tradisjon", "Det gode må øves"]], t: "Ulike begrunnelser kan føre til ideer som ligner" },
    { regel: "1. Hva *gjorde* personen? 2. Hvorfor, og hva bygde hen på? 3. Hvilken etisk idé viser det? 4. Hva kan kritiseres, og hva sier det om ideen?", navn: "Fire spørsmål til et forbilde" },
    { les: "Kvittering nr. 10", av: "Skrevet i låneboka", tekst: `**Salt, 90 gram.** Levert tilbake til Kristoffer mandag 28. september.

    Betingelsen kan ikke oppfylles. Ingen kan bevise at saltet er ekte. Ronja sa at ingen kan bevise at det ikke er det heller, og at det er et dårligere argument enn det høres ut som.

    Kristoffer har skrevet ny etikett: «Kanskje Dandi. Kanskje 1930. Marsjen er ekte.»

    *Hvem har vi glemt å spørre?* Frid har regnet. Side 12 begynner i oktober 2001 og har én linje for hver oktober. Det er 25 linjer. Da er den siste fra i fjor. Men Aud sluttet i 2010. *Hvem har skrevet de seksten siste?* Vi la to av dem ved siden av hverandre, den første og den siste. Det er den samme hånden. Den skjelver bare mer.` }
  ], oppg: [
    { grad: 3, sp: "Hva er galt med argumentet «ingen kan bevise at det *ikke* er ekte»? Lag et eksempel som viser det.", svar: "Det flytter jobben fra den som påstår noe, til den som tviler. Da kan man påstå hva som helst. For eksempel: «Det bor en usynlig katt i klasserommet. Ingen kan bevise at den ikke er der.» Den som påstår noe, må vise hvorfor vi bør tro det." },
    { grad: 4, sp: "Bruk *personen*, *handlingen* og *ideen* på Schweitzer eller Gandhi. Hva bør en lærebok ta med?", svar: "For eksempel Schweitzer. Personen: en dyktig og viljesterk mann som også så ned på afrikanere. Handlingen: Han drev et sykehus og hjalp mange tusen syke. Ideen: Alt som lever, har verdi. En lærebok bør ta med alle tre. Uten kritikken blir bildet usant, og uten handlingen og ideen blir det bare en dom." },
    { grad: 5, sp: "Suttner arbeidet mot krig hele livet, og så kom første verdenskrig. Mislyktes hun? Drøft, og bruk ordene *handling*, *følge* og *idé*.", svar: "Hvis man bare ser på følgene i 1914, mislyktes hun. Men ideen hennes levde videre i arbeidet for avtaler og organisasjoner mellom land, og handlingene hennes kan være riktige selv om målet ikke ble nådd. Man kan også innvende at gode hensikter ikke er nok, og at hun kanskje undervurderte hva som måtte til." },
    { grad: 5, sp: "Skolen din skal få nytt navn etter et menneske. Lag tre krav til personen. Prøv dem på Gandhi, King og Schweitzer, og si hva du gjorde da noen av dem ikke klarte alle kravene.", svar: "For eksempel: Personen må ha gjort noe som hjalp andre, ideen må kunne gjelde for alle, og vi må kunne snakke åpent om feilene. Et krav som «må ha vært god mot alle» stopper trolig alle tre. Da må du enten senke kravet, velge et annet slags navn eller si at et skolenavn hyller *ideen* og ikke hele personen. Alle tre løsningene kan forsvares hvis du sier hvorfor." }
  ] },

  { navn: "Test deg selv", inn: [
    `Det niende løse arket er en stil. Kristoffer skrev den i åttende klasse, og Aud beholdt en kopi. Han fikk lese den igjen på mandagen, stående, med jakka på. Han hadde ikke sett den på 26 år.`,
    { les: "Løst ark 9: «Mitt forbilde»", av: "Kristoffer, 8A, februar 2000. Auds merknader i kursiv.", tekst: `Mitt forbilde er oldefaren min. Han løy om i hvert fall tre ting. *God åpning.*

    Han sa at han hadde bokset med en kenguru, men mormor sier at det var en plakat. Han sa at han hadde møtt en som hadde møtt Gandhi. Og han sa at han hadde sluttet å røyke.

    I 1942 ble båten hans senket i Atlanterhavet. Han lå i vannet og holdt fast i en mann han ikke likte. Han hadde skyldt ham penger og ble plaget for det hver dag. Han holdt ham i fire timer. Dette er ikke løgn, for den andre mannen har skrevet det i et brev. *Hvor er brevet? Fint at du nevner det.*

    Mormor spurte hvorfor han ikke slapp. Han sa: «Da hadde jeg jo måttet ligge der og være en som slapp.»

    Derfor er han mitt forbilde. *Du har skrevet om en person med feil, en handling med bevis og en idé som er verdt å tenke på. Det er mer enn de fleste får til om Gandhi. 6.*` },
    `Legg merke til at Kristoffer ikke prøver å gjøre oldefaren bedre enn han var. Løgnene kommer først. Det gjør det lettere å tro på resten, særlig når han viser til et brev fra en som ikke hadde noen grunn til å skryte av ham.

    Se også på begrunnelsen: «Da hadde jeg jo måttet ligge der og være en som slapp.» Han sier ikke at det ville fått gode følger. Mannen var ikke en venn. Han sier heller ikke at Gud ville det, eller at det var en regel. Han snakker om *hva slags menneske* han ville være. Filosofer kaller det **dydsetikk**: Det viktigste er ikke enkelthandlingen, men dydene, altså de gode egenskapene du øver opp, som mot, ærlighet og tålmodighet. Når det du gjør, stemmer med det du mener, også når det koster, har du **integritet**. Konfucius ville nikket. I neste kapittel møter du to filosofer som ville stilt helt andre spørsmål til mannen i vannet.

    ### Å sammenligne to forbilder
    Får du en oppgave der du skal sammenligne, må du velge *hva* du sammenligner. «Gandhi og King var begge flinke» er ikke en sammenligning. Bygg den opp i fire steg:`,
    { tab: [["Steg", "Gandhi og King"], ["1. Ett spørsmål til begge", "Hva gjør man når loven er urettferdig?"], ["2. Likhet, med eksempel", "Begge brukte ikkevold, åpent og foran alle: saltet og bussene."], ["3. Forskjell, med forklaring", "Gandhi hentet ideen fra ahimsa, King fra Bergprekenen og fra Gandhi."], ["4. Så hva?", "Ulike religioner kan føre til den samme metoden. Folk kan samarbeide uten å være enige om hvorfor."]], t: "En sammenligning i fire steg" },
    `Steg 4 er det som skiller et middels svar fra et godt et. Mangler du noe å skrive der, prøv å fullføre setningen «Det er overraskende at …». Det er for eksempel overraskende at en kinesisk lærer, en rabbiner og en snekkersønn fra Nasaret har sagt nesten det samme uten å ha møtt hverandre, eller at en ung mann med fordommer fant på en metode som andre brukte mot fordommer.`
  ], oppg: [
    { grad: 1, sp: "Koble sammen: *Edhi*, *Suttner*, *Tutu*, *Hillel* med a) ubuntu og forsoning b) ambulanser til alle c) «Ned med våpnene!» d) hele Toraen på ett bein.", svar: "Edhi b, Suttner c, Tutu a, Hillel d" },
    { grad: 2, sp: "Hvorfor tror Aud mer på fortellingen om vannet enn på den om kenguruen? Bruk ordet *kilde*.", svar: "Fordi det finnes en kilde til: et brev fra mannen han holdt, som ikke hadde noen grunn til å pynte på det. Om kenguruen har vi bare oldefaren selv, og mormoren sier noe annet." },
    { grad: 3, sp: "Hva betyr «Da hadde jeg jo måttet ligge der og være en som slapp»? Si det samme med andre ord, og finn en situasjon fra skolen der setningen passer.", svar: "Han ville ikke bli en person som svikter andre for å redde seg selv. Fra skolen: Du vet hvem som har skrevet noe stygt, og kan la en annen få skylden. Du sier fra, ikke fordi noen vil oppdage det, men fordi du ellers må gå rundt og være en som lot være." },
    { grad: 4, sp: "Sammenlign Edhi og Guru Nanak etter de fire stegene. Velg selv spørsmålet du stiller til begge.", svar: "For eksempel: Hvem skal ha hjelp? Likhet: Begge ga til alle, uansett tro og rikdom, med mat og ambulanser. Forskjell: Nanak laget et måltid der alle *deltar* likt, og bygde på at det guddommelige finnes i alle. Edhi *hentet* dem som ikke klarte seg, og så det som kjernen i islam. Så hva: Likeverd kan vises både ved å sitte sammen og ved å rykke ut." },
    { grad: 4, sp: "En klassekamerat sier: «Moder Teresa blir hyllet for omsorg og kritisert for dårlig medisinsk hjelp. Da kan man ikke bruke henne til noe.» Svar.", svar: "Man kan bruke begge deler. Handlingen, å bli hos dem ingen ville være hos, kan være verdt å lære av, og kritikken lærer oss at gode hensikter ikke er nok når noen er syke. Skillet mellom person, handling og idé gjør at vi slipper å velge mellom å hylle og å stryke." },
    { grad: 5, sp: "Skriv «Mitt forbilde» på 150–200 ord om noen som *ikke* er kjent. Begynn med en feil personen har. Ta med én handling, én kilde til at den skjedde, og én idé som kan gjelde for alle. Spør personen først hvis hen lever.", svar: "En god tekst har en ekte feil og ikke en liksomfeil («hun er for snill»), en handling som blir vist og ikke bare skrytt av, og en kilde som ikke er deg selv. Ideen bør kunne sies i én setning." }
  ] }
  ],
  samf: v.hylle(9),
  sam: ["**Ahimsa** er å ikke skade. Gandhi brukte ideen i **satyagraha**, kamp uten vold. Saltmarsjen var i 1930.", "**Sivil ulydighet** er å bryte en urettferdig lov åpent, uten vold og med vilje til å ta straffen.", "Desmond Tutu brukte ordet **ubuntu**: Vi er mennesker gjennom hverandre. Målet var **forsoning**.", "**Den gylne regel** finnes i svært mange tradisjoner. Noen sier hva du skal gjøre, andre hva du skal la være å gjøre.", "**Guru Nanak** viste likeverd med et måltid. **Edhi** hentet alle, uansett tro.", "**Schweitzer** snakket om ærefrykt for livet, **Suttner** om at krig kan ta slutt, og **Konfucius** om at det gode må øves.", "Skill mellom **personen**, **handlingen** og **ideen**. En flekk på personen gjør ikke ideen usann, men skal ikke skjules.", "**Dydsetikk** spør hva slags menneske du vil være."] }
]; }];
}
