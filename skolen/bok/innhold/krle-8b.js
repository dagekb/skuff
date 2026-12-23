/* KRLE 8, kapittel 2: Kristendommen. Tegnehjelperne ligger på boka (v) i krle-8.js. */
BOKER["krle-8"].mer = [...(BOKER["krle-8"].mer || []), () => {
const v = BOKER["krle-8"].v(), { rom, F1, HVEM, FA, S, INK, SVAK, P, L, C, R, TX, TL, rd, fig, mork, lys } = v;
// Tre kirkerom i lite format
const rekkeRom = (l, alt) => fig(640, 208, l.map(([navn, f], i) => { const r = rom(21.5, 98 + i * 213, 54); return f(r) + TX(107 + i * 213, 194, navn, { s: 18, v: 800 }); }).join(""), { maks: 620, alt });
const bilde = (r, x, y, z, b, h, f) => r.flate([[x, y, z], [x + b, y, z], [x + b, y, z + h], [x, y, z + h]], f, 1, "#8a6420");
const treKirker = () => rekkeRom([
  ["ortodoks", r => r.skall({ gulv: "#cdbb9a", fuger: false }) + r.dor({ apen: .7 }) + r.boks(.1, .9, 0, 5.8, .12, 1.9, "#c69a3f") + [.4, 1.25, 4.1, 4.95].map(x => bilde(r, x, 1.03, .75, .6, .95, "#7d3a2c") + (([a, b]) => C(a, b, 4, "#f3d9a8", 1, "#d9a33a"))(r.p(x + .3, 1.03, 1.35))).join("") + bilde(r, 2.35, 1.03, 0, 1.3, 1.6, "#a83f33") + r.sett([[3.6, r.lysK(1.6, 2, 0, .9)], [6, r.lysK(4.4, 2, 0, .9)], [5, F1(r, "c", 2.3, 2.9, { r: "n", klaer: "#f1ede2", kjole: 1, hijab: "#f7f4ec" })], [6.4, F1(r, "b", 3.4, 3, { r: "n" })], [7.6, F1(r, "d", 4.2, 3.6, { r: "n", klaer: "#f1ede2", kjole: 1, hijab: "#f7f4ec" })]])],
  ["katolsk", r => r.skall({ gulv: "#cfc6b8", fuger: false }) + r.vindu() + r.dor({ apen: .7 }) + r.kors(2.9) + r.boks(4.7, .1, 0, .5, .4, .8, "#b9b2a4") + (([a, b]) => P(`M${a - 5} ${b}Q${a - 7} ${b - 22} ${a} ${b - 26}Q${a + 7} ${b - 22} ${a + 5} ${b}Z`, "#6f93b8") + C(a, b - 27, 3.6, "#f0d3b8"))(r.p(4.95, .3, .8)) + (([a, b]) => L(`M${a} ${b - 26}V${b}`, "#8a6420", 1.2) + C(a, b + 3, 4.5, "#c0392b", 1, "#7a1f17") + C(a, b + 2, 1.8, "#ffd87a"))(r.p(1.5, .5, 1.9)) + r.sett([[2.6, r.alter(2.9)], ...[2, 2.9, 3.8].map(y => [y + 2, r.boks(1.4, y, .36, 3.6, .3, .06, "#a8753f") + r.boks(1.4, y + .3, 0, 3.6, .06, .8, "#a8753f")])])],
  ["pinsemenighet", r => r.skall({ gulv: "#a9a6a0", fuger: false }) + r.dor({ apen: .7 }) + r.boks(1.2, .15, 0, 4.4, 1.5, .28, "#4d4a52") + r.sett([[1, bilde(r, 2.3, .02, 1.3, 2.2, 1, "#dfe9ee")], [2, (([a, b]) => C(a, b - 6, 6.5, "#b5533f", 1.2) + C(a - 8, b - 12, 4, "#e2b8a8", 1) + C(a + 8, b - 12, 4, "#e2b8a8", 1) + L(`M${a - 13} ${b - 20}h10M${a + 4} ${b - 20}h10`, "#d9a33a", 2.4))(r.p(1.9, .9, .28))], [4, F1(r, "elias", 3.4, 1.1, { r: "s", z: .28 })], [4.4, r.strek([[3.75, 1.4, .28], [3.75, 1.4, 1.6]], S, 1.4)], ...[2.5, 3.3, 4.1].flatMap(y => [1.7, 2.6, 3.5, 4.4].map((x, i) => [x + y, (i + y * 10) % 3 < 1.4 ? F1(r, "abd"[i % 3], x, y, { r: "n" }) : r.stol(x, y, "n", "#5a7a94")]))])]
], "Tre små kirkerom. Det ortodokse har en vegg med hellige bilder, lys og folk som står. Det katolske har alter, statue, en rød lampe og benker. Hos pinsemenigheten er det scene, trommer, mikrofon og stoler.");
// Kirkeåret som en ring, regnet i dager fra 1. søndag i advent
const kirkeaar = () => { const l = [["advent", 26, "#6d5a94"], ["jul", 47, "#d9a33a"], ["faste", 46, "#8a6f96"], ["påske", 49, "#c58a2e"], ["pinse og tiden etter", 196, "#7f9a6b"]], cx = 176, cy = 172, r1 = 92, r2 = 156; let a = -90; const pt = (r, g) => { const t = g * Math.PI / 180; return `${rd(cx + r * Math.cos(t))} ${rd(cy + r * Math.sin(t))}`; }; let u = "";
  const forkl = [["advent", "fire uker, venting på jul"], ["jul", "Jesus blir født"], ["faste", "40 dager før påske"], ["påske", "Jesus dør og står opp"], ["pinse og tiden etter", "Den hellige ånd og kirken"]];
  l.forEach(([n, d, f], i) => { const v2 = d / 364 * 360, b = a + v2; u += P(`M${pt(r1, a)}L${pt(r2, a)}A${r2} ${r2} 0 ${v2 > 180 ? 1 : 0} 1 ${pt(r2, b)}L${pt(r1, b)}A${r1} ${r1} 0 ${v2 > 180 ? 1 : 0} 0 ${pt(r1, a)}Z`, f, 2, "#fffdf8"); const [x, y] = pt((r1 + r2) / 2, (a + b) / 2).split(" ").map(Number); u += TX(x, y + 7, String(i + 1), { s: 22, v: 800, f: "#fff" }); a = b; });
  return fig(640, 344, u + TL(cx, cy - 6, ["kirke-", "året"], { s: 24, v: 800 }) + forkl.map(([n, t], i) => { const y = 54 + i * 60; return R(372, y - 17, 26, 26, l[i][2], 5) + TX(385, y + 2, String(i + 1), { s: 17, v: 800, f: "#fff" }) + TX(410, y, n, { a: "start", s: 19, v: 800 }) + TX(410, y + 22, t, { a: "start", s: 17, v: 500, f: SVAK }); }).join(""), { maks: 600, alt: "Kirkeåret som en ring: advent, jul, faste, påske og pinse med tiden etter, som varer lengst." }); };
// Fra fortelling til bok
const blitil = () => { const l = [["ca. 30", "fortelles", "Folk husker og", "gjenforteller"], ["50-årene", "skrives", "Paulus sender", "brev"], ["ca. 70–100", "samles", "De fire", "evangeliene"], ["367", "velges", "Første liste med", "de 27 bøkene"], ["fra 1450-årene", "trykkes", "Trykte bibler,", "nye språk"]]; return fig(660, 190, L("M66 66H594", "#c9b295", 6) + l.map(([aar, h, a, b], i) => { const x = 66 + i * 132; return C(x, 66, 25, FA.brun, 3, "#fffdf8") + TX(x, 73, String(i + 1), { s: 21, v: 800, f: "#fff" }) + TX(x, 26, aar, { s: 17, v: 800 }) + TX(x, 120, h, { s: 18, v: 800 }) + TL(x, 144, [a, b], { s: 15.5, v: 500, lh: 19 }); }).join(""), { maks: 640, alt: "Fem steg: fortelles rundt år 30, brevene til Paulus i 50-årene, evangeliene omtrent 70 til 100, listen over 27 bøker i 367, trykte bibler fra 1450-årene." }); };
return [
{ navn: "Kristendommen", f: v.kapell(),
  laer: ["å forklare hva kristne flest tror om Gud og om Jesus, med riktige ord", "å finne fram i Bibelen og si hva slags tekst du leser", "å beskrive katolske, ortodokse og protestantiske kirker: hva som er felles, og hva som skiller", "å skille mellom hva en kirke lærer, og hva den enkelte kristne tenker"],
  inn: [
    { les: "Referat, møte 2", av: "Rom 114, tirsdag 2. februar. Til stede: alle. Lidia hadde med en ikon i en strikkelue", tekst: `**Sak 1: Lyset.** Elias har en teori. Rommet var kapell. I et kapell er det et alter, på alteret står det lys, og folk som er redde, tenner lys. Flertallet nikket.

    Bergljot nikket ikke. På sykehus er det oksygen i veggene. Levende lys har vært forbudt i dette bygget siden det åpnet, også i kapellet, også i jula. Hun har perm på det. Elias spurte om noen kan ha brutt regelen. Bergljot sa at det går en alarm.

    **Sak 2: Øst.** Lidias bestemor ligger på medisinsk avdeling. Hun er eritreisk-ortodoks og ber stående, uten sko, vendt mot øst. Hun lurte på hvilken vei øst er. Vi brukte kompasset på telefonen til Vetle. Alteret i Rom 114 sto på østveggen.

    **Sak 3: Uenighet.** Elias og Lidia er begge kristne. De brukte førti minutter på å skrive en felles liste over hva kristne trenger. Den ble på fire linjer.` },
    `På lista til Elias og Lidia sto det: Gud, Jesus, Bibelen, bønn. Under streken skrev de alt de *ikke* var enige om: stoler, musikk, bilder, stillhet, om det trengs en prest, og hvor lenge det skal vare. Den andre lista var mye lengre.

    Begge listene er riktige. Kristendommen er verdens største religion, med rundt 2,3 milliarder tilhengere, og den er delt i tusenvis av kirkesamfunn. Likevel er det noe som holder den sammen. Vi begynner med det.`
  ],
  del: [
  { navn: "Hva kristne tror", ferd: ["kr8-kristendom"], inn: [
    `De fleste religioner kan beskrives uten å begynne med én bestemt person. Med kristendommen går det dårlig. Alt i den, også uenigheten, handler til slutt om hvem Jesus var.

    ### En jøde fra Nasaret
    **Jesus** levde for omtrent 2000 år siden i et land styrt av Romerriket. Han var jøde, vokste opp i Nasaret og gikk rundt som lærer med en gruppe **disipler**, elever som fulgte ham. Evangeliene forteller at han spiste med folk andre holdt seg unna, at han helbredet syke, og at han underviste i lignelser. Omkring år 30 ble han henrettet på et kors i Jerusalem.

    Så langt kan historikere være med. Resten er tro. Kristne tror at Jesus sto opp fra de døde den tredje dagen. Det er **oppstandelsen**, og uten troen på den hadde det neppe blitt noen ny religion.

    *Kristus* er ikke et etternavn. Det er gresk og betyr det samme som det hebraiske ordet **Messias**: «den salvede». Konger i det gamle Israel ble salvet med olje. Å kalle Jesus for Kristus er altså en påstand: Dette er kongen og redderen vi har ventet på.`,
    { f: F.tidslinje([[30, "Jesus dør"], [55, "Paulus skriver brev"], [70, "Markus-evangeliet"], [325, "Møtet i Nikea"], [380, "Romersk statsreligion"]], {}), t: "De første hundreårene. Årstallene før 325 er omtrentlige." },
    `De første kristne var en liten gruppe jøder. En av motstanderne deres var **Paulus**, helt til han selv ble en av dem. Han reiste rundt i Romerriket, startet menigheter og skrev brev til dem. Han mente at også folk som ikke var jøder, kunne være med. Den avgjørelsen er en av grunnene til at det finnes kristne på alle kontinenter i dag.

    ### Én Gud, tre personer
    Kristne tror på én Gud. De fleste kirker lærer også at Gud er tre personer: Faderen, Sønnen og Den hellige ånd. Det kalles **treenigheten**.`,
    { f: F.bilde("krle8-treenighet", { navn: true, anim: false }), t: "Treenigheten: tre personer, én Gud. Slike tegninger er forsøk på å vise noe mange kristne kaller et mysterium." },
    `Hvordan kan én være tre? Kristne tenkere har lett etter bilder i snart to tusen år. Noen sier at sola gir både lys og varme og fortsatt er én sol. Andre sier at alle slike bilder halter, og at det er greit at Gud ikke går helt opp for et menneske.

    Uenigheten var stor fra starten. I år 325 møttes et par hundre biskoper i **Nikea**, i dagens Tyrkia. Spørsmålet var om Jesus var like mye Gud som Faderen, eller om han var skapt og litt mindre. Flertallet bestemte det første. De fleste kirker lærer fortsatt at Jesus er helt Gud og helt menneske. At Gud ble menneske, kalles **inkarnasjonen**, og det er den kristne grunnen til å feire jul.`,
    { feil: "Mange tror at treenigheten betyr at kristne har tre guder.", rett: "Kristendommen er monoteistisk. Læren sier at det er *én* Gud. Du kan synes at det er vanskelig å forstå, og det synes mange kristne også, men en beskrivelse må ta med hva de selv mener." },
    `### Synd, nåde og frelse
    Tre ord henger sammen. **Synd** er det som skiller mennesker fra Gud og fra hverandre: det vi gjør galt, og det vi lar være å gjøre. **Nåde** er å få noe godt man ikke har fortjent. **Frelse** er å bli satt fri fra synden og døden. Mange kristne tror at Jesus gjorde dette mulig da han døde og sto opp.

    Nåde er lettest å se i noe lite. I januar mistet gruppa hovednøkkelen til første etasje. Bergljot måtte skifte elleve låser, og det kostet 6 200 kroner. Elias kom ned til henne og spurte om de skulle ta det fra budsjettet. «Det er gjort opp», sa hun og ga ham en ny nøkkel. Hun sa ikke at det var greit. Hun sa at det var gjort opp, og så ga hun ham tillit en gang til.`,
    { tenk: "Hva er forskjellen på det Bergljot gjorde, og på å si «det gjør ingenting»? Hva forteller det om ordet *nåde*?", svar: "«Det gjør ingenting» later som om det ikke har skjedd noe galt. Bergljot sier at noe gikk galt og kostet noe, men at de slipper å betale. Nåde regner med at det *var* noe å tilgi." },
    `### Hvordan bør man leve?
    Jesus samlet budene fra den jødiske tradisjonen i to: Elsk Gud, og elsk din neste som deg selv (Matt 22,37–39). Det kalles **det dobbelte kjærlighetsbudet**. Så ble han spurt hvem som er «min neste», og svarte med en lignelse (Luk 10,30–37). En mann blir slått ned og ligger i veikanten. En prest går forbi. En til fra tempelet går forbi. Den som stopper og hjelper, er en samaritan, en av dem tilhørerne ikke likte. Neste er altså ikke et spørsmål om hvem som ligner deg, men om hvem som trenger deg.

    I **Bergprekenen** (Matt 5–7) går han lenger og sier at man skal elske også fiendene sine. Kristne har aldri vært enige om hvordan det skal gjøres i praksis. Noen nekter å gå i krig på grunn av den teksten. Andre mener at man kan forsvare dem som blir angrepet.

    ### Det de gjør
    To handlinger går igjen i nesten alle kirker. Den ene er **dåpen**, der man blir tatt opp i kirken med vann. Den andre er **nattverden**, et måltid med brød og vin til minne om det siste måltidet Jesus hadde med disiplene. Slike hellige handlinger kalles **sakramenter**. Høytidene kommer igjen hvert år i en fast rekke.`,
    { f: kirkeaar(), t: "Kirkeåret forteller den kristne historien om igjen hvert år. Lengden på feltene stemmer med året 2026–2027. I ortodokse kirker faller påsken ofte på en annen dato." },
    `Mange tror at jula er den viktigste høytiden. For mange kristne er det påsken, og hver søndag er på en måte en liten påske.`,
    { eks: "Beskriv kristen påske med fire av de sju sidene.", navn: "Redskap 1 i bruk", los: ["**Fortelling:** Jesus spiser et siste måltid, blir korsfestet og står opp, slik evangeliene forteller.", "**Lære:** Mange kristne tror at døden dermed ikke har siste ord.", "**Ritual:** Nattverd skjærtorsdag, ofte stillhet langfredag og feiring søndag. I ortodokse kirker går mange til gudstjeneste midt på natta med lys i hendene.", "**Opplevelse:** Sorg først og så glede. Den som bare får høre om egg og kyllinger, har fått med seg vårfesten, men ikke dette.", "**Variasjon:** Noen kristne går i kirken hver av dagene. Andre drar på hytta og tenker lite på det. Begge kan kalle seg kristne."] },
    `### Når en kristen blir syk
    Hva trenger så en kristen pasient? Det kommer an på hvem hen er. Noen vil ha en prest som kan gi nattverd ved senga eller salve dem med olje. Noen vil at vennene i menigheten skal be høyt sammen med dem. Noen vil ha en salme på øret og ellers fred. Og noen er medlemmer av kirken og blir overrasket over spørsmålet. På norske sykehus finnes det *sykehusprester*, og de snakker med folk uansett hva de tror.`
  ], oppg: [
    { grad: 1, sp: "Hva betyr *Kristus*, og hvorfor er det ikke et etternavn?", svar: "Det betyr «den salvede» og er det greske ordet for Messias. Det er en tittel som sier hvem kristne mener at Jesus er." },
    { grad: 3, sp: "Forklar *synd*, *nåde* og *frelse* for en som aldri har hørt ordene. Bruk høyst to setninger på hvert ord.", svar: "For eksempel: Synd er det som ødelegger forholdet til Gud og andre mennesker. Nåde er å få noe godt man ikke har gjort seg fortjent til. Frelse er å bli satt fri fra synden og døden, og mange kristne tror at det skjer gjennom Jesus." },
    { grad: 4, sp: "Skriv om setningene så de blir gode fagsetninger: a) «Jesus sto opp fra de døde, det vet alle.» b) «Kristne tror på tre guder.» c) «Kristne går i kirken på søndag.»", svar: "a) Kristne tror at Jesus sto opp fra de døde. b) Kristne tror på én Gud, som de fleste kirker lærer er tre personer. c) Mange kristne går i kirken på søndager, og andre gjør det sjelden eller aldri." },
    { grad: 5, sp: "Fortell lignelsen om samaritanen på nytt med 80 til 120 ord, lagt til skolen eller stedet du bor. Hvem går forbi, og hvem stopper? Skriv til slutt hvorfor du valgte akkurat den som stopper.", svar: "Det viktigste er at den som stopper, er en tilhørerne ikke venter det av, og at de som går forbi, er folk man ellers stoler på. Hvis den som hjelper, bare er «snill», blir historien søtere, men poenget forsvinner." }
  ] },

  { navn: "Bibelen: ett bind, mange bøker", ferd: ["kr8-bibelen"], inn: [
    `I den andre esken lå det fjorten bibler på åtte språk. Noen av dem var aldri åpnet. En hadde falt fra hverandre og var lappet med kirurgisk teip, noe Bergljot mente var sløsing med kirurgisk teip.

    Ordet **bibel** kommer fra gresk og betyr egentlig «bøkene», i flertall. Det er en god beskrivelse. Bibelen er et lite bibliotek, skrevet av mange mennesker gjennom omtrent tusen år.`,
    { f: F.bilde("krle8-bokhylle", { navn: true, anim: false }), t: "De 66 bøkene i en vanlig protestantisk bibel. Katolske bibler har sju bøker til i den første delen, og noen ortodokse har enda flere." },
    `Den første delen, **Det gamle testamentet**, er stort sett skrevet på hebraisk og har det samme innholdet som den jødiske bibelen, Tanakh. Den andre delen, **Det nye testamentet**, er skrevet på gresk og handler om Jesus og de første kristne. Ordet *testamente* betyr her **pakt**, en avtale mellom Gud og mennesker.

    ### Hva slags tekst er dette?
    I et bibliotek leser du ikke kokeboka på samme måte som diktsamlingen. Slik er det også her. Bøkene har ulike **sjangre**, og den som ikke ser etter sjangeren, kommer fort til å lese feil.`,
    { tab: [["Sjanger", "Eksempel", "Spør"], ["Fortelling", "Utferden fra Egypt (2 Mos)", "Hva skal fortellingen vise?"], ["Lov", "De ti bud (2 Mos 20)", "Hvem gjaldt den for?"], ["Dikt", "Salme 23", "Hva er bildet på?"], ["Lignelse", "Samaritanen (Luk 10)", "Hva er poenget?"], ["Brev", "Paulus til Roma (Rom)", "Hva svarer han på?"]], t: "Fem sjangre, fem spørsmål" },
    `Salme 23 sier at Herren er en hyrde. Det er ikke en opplysning om et yrke. Det er et bilde fra et samfunn der alle visste hva det vil si å passe på dyr som ikke klarer seg alene. Mange kristne og jøder har lest den salmen ved sykesenger, også folk som aldri har sett en sau på nært hold.

    ### Hvordan ble den til?
    Jesus skrev ingenting selv, så vidt vi vet. Folk fortalte videre. De eldste tekstene i Det nye testamentet er brevene til Paulus. Evangeliene kom senere, og Markus regnes av de fleste forskere som det eldste.`,
    { f: blitil(), t: "Fra munn til bok. Årstallene er omtrentlige, bortsett fra 367." },
    `Mange flere tekster var i bruk i de første menighetene. Etter hvert ble man enige om hvilke som skulle regnes som hellige. En slik fast samling kalles en **kanon**. I år 367 finner vi for første gang en liste med akkurat de 27 bøkene som står i Det nye testamentet i dag.

    Siden har Bibelen vært skrevet av for hånd, trykt, forbudt, smuglet og oversatt. Ved starten av 2025 fantes hele Bibelen på 769 språk, blant dem bokmål, nynorsk og nordsamisk.

    ### Slik finner du fram
    En henvisning som **Matt 5,9** består av bok, kapittel og vers: Matteus, kapittel 5, vers 9. Tallene er stort sett de samme på alle språk. Derfor kan en lege i Skarvik og en pasient som leser tigrinja, det største språket i Eritrea, finne den samme setningen på noen sekunder.

    I gjesteboka brukte noen det som en slags kode. Den 3. mai 1985 har en person bare skrevet «Joh 1,5». Lidia slo opp. Verset handler om et lys som skinner i mørket, og om et mørke som ikke klarer å slukke det.

    «Der», sa Elias.`,
    { eks: "Beviser «Joh 1,5» at lyset i gjesteboka var et religiøst lys?", navn: "Redskap 3 i bruk", los: ["**Hva vi vet:** Én person satt i rommet i 1985 og tenkte på et bibelvers om lys. Det er en god kilde til hva *den personen* tenkte.", "**Hva vi ikke vet:** hva som fikk hen til å tenke på det. Det kan ha vært et alterlys, solnedgangen, eller noe helt annet som lyste.", "**Antall:** Det er én linje av 412. Tar du den ene som passer, og hopper over resten, har du ikke undersøkt noe. Du har lett etter en venn.", "**Konklusjon:** Linja viser at noen *tolket* lyset kristent. Den viser ikke hva lyset var."] },
    `### Tre måter å lese på
    Kristne leser Bibelen ulikt. Å lese **bokstavelig** er å forstå teksten slik den står. Å lese **historisk** er å spørre hva den betydde for dem som skrev og hørte den. Å lese **symbolsk** er å forstå den som et bilde på noe annet.

    Ta fortellingen om at Gud skaper verden på seks dager og hviler den sjuende (1 Mos 1–2). Noen kristne mener at det skjedde på seks døgn. Mange andre mener at teksten ikke vil fortelle *hvordan* verden ble til, men *hvorfor*, og at den passer godt sammen med det naturvitenskapen har funnet ut. En historiker spør i tillegg hva slags verden forfatteren kjente, og hvilke andre skapelsesfortellinger som fantes rundt omkring.

    De fleste blander. Man kan lese én bok bokstavelig og en annen symbolsk. Hvordan noen leser, sier ikke hvor *mye* de tror.`,
    { feil: "Mange tror at Bibelen kom ferdig, eller at noen satte seg ned og skrev den.", rett: "Den ble til over omtrent tusen år, i flere land og på tre språk: hebraisk, litt arameisk og gresk. Mange kristne tror at Gud har virket gjennom hele den prosessen. At teksten har en historie, og at den er hellig for noen, kan være sant på én gang." },
    { visste: "Bibelen har satt spor i norsk også hos dem som aldri har åpnet den. «Å være syndebukk», «å vaske sine hender», «å grave ned talentet sitt» og «den som graver en grav for andre» kommer alle derfra." }
  ], oppg: [
    { grad: 2, sp: "Hva betyr henvisningen «Luk 10,30»? Hvor ville du lett i en bibel på et språk du ikke kan?", svar: "Lukas, kapittel 10, vers 30. Lukas er den tredje boka i Det nye testamentet, og tallene for kapittel og vers er stort sett de samme på alle språk." },
    { grad: 3, sp: "Er Bibelen en primærkilde eller en sekundærkilde til hva de første kristne trodde? Og til hvordan verden ble til?", svar: "Til hva de første kristne trodde, er Det nye testamentet en primærkilde: Det er skrevet av folk som selv var med eller levde like etter. Til hvordan verden ble til, er det en kilde til hva folk *trodde* og fortalte, ikke til naturvitenskap. Det viser at en kilde er god *til* noe." },
    { grad: 4, sp: "«Hvis øyet ditt lokker deg til synd, så riv det ut», sier Jesus (etter Matt 5,29). Nesten ingen kristne har noen gang gjort det. Forklar med ordene *bokstavelig*, *symbolsk* og *sjanger* hvorfor.", svar: "De leser det symbolsk: som en overdrivelse som sier hvor alvorlig det er å ødelegge for seg selv og andre. Sjangeren er en tale med sterke bilder, ikke en lov eller en legeråd. Lest bokstavelig ville det stride mot andre tekster om å ta vare på kroppen og livet." },
    { grad: 5, sp: "En venn sier: «Bibelen er skrevet av mennesker, så da er den ikke hellig.» En annen sier: «Bibelen er hellig, så da er den ikke skrevet av mennesker.» Vis at de to gjør den samme feilen.", svar: "Begge tar for gitt at en tekst må være *enten* skrevet av mennesker *eller* hellig. Mange kristne mener begge deler: Mennesker skrev, og Gud var med. Det siste er tro og kan ikke måles, men det er ikke en selvmotsigelse. Et slikt «enten eller» som ikke er nødvendig, kalles et falskt dilemma." }
  ] },

  { navn: "Kirkene: samme tro, ulike rom", ferd: ["kr8-retninger"], inn: [
    `Lidia og Elias tok med seg de andre på gudstjeneste, én søndag hos hver. Vetle førte notater. Hos Lidia: «Tok av skoene. Folk sto. Lys, røkelse, bilder av hellige. Sang på et språk ingen snakker til daglig. Tre timer.» Hos Elias: «Beholdt skoene på. Folk sto da også, men fordi det var band. Kaffe. En dame ba for meg uten å spørre først. Forsterkeren var større enn den på skolen.»`,
    { f: treKirker(), t: "Tre kirkerom. Det ortodokse har en vegg av hellige bilder foran alteret. Den røde lampa i det katolske brenner alltid, for katolikker tror at Kristus er til stede der. Pinsemenigheten har scene i stedet for alter." },
    `### Ett tre, mange greiner
    Det finnes tusenvis av **kirkesamfunn**, altså organisasjoner av kristne med felles lære og ledelse. De fleste hører til tre store grener: katolske, ortodokse og protestantiske.`,
    { f: F.bilde("krle8-kirketre", { navn: true, anim: false }), t: "Kirkens grener, forenklet. Et ekte tre ville hatt mange hundre kvister." },
    `**Det som er felles**, er lett å glemme når man ser på greinene. Nesten alle har Bibelen, dåpen, nattverden, bønnen Fader vår og troen på den treenige Gud. Forskjellene handler oftest om hvem som bestemmer, hvordan man feirer, og hvordan man forstår enkelte læresetninger.

    ### Tre brudd
    **451.** Etter et kirkemøte i Kalkedon, i dagens Tyrkia, skilte flere kirker i øst lag med resten. De var uenige om hvordan man skulle uttrykke at Jesus er både Gud og menneske. Den koptiske, den etiopiske og den eritreiske kirken hører til denne familien. Det er her Lidias bestemor hører hjemme.

    **1054.** Lederne i Roma og Konstantinopel brøt med hverandre. I vest snakket man latin, i øst gresk, og de var uenige om hvor mye paven i Roma skulle bestemme. Vanlige kristne merket neppe noe den dagen. Bruddet ble dypere etter hvert. I vest ble det den **katolske** kirken, i øst de **ortodokse**.

    **1517.** Munken **Martin Luther** protesterte mot at kirken solgte **avlat**, brev som skulle gi kortere straff for synder. Han mente at mennesket blir frelst av nåde, ved tro, og at Bibelen står over paven. Det ble starten på **reformasjonen** og de **protestantiske** kirkene. Den norske kirke er luthersk, og kom til da kongen i Danmark innførte reformasjonen her i 1537.`,
    { tab: [["", "Katolsk", "Ortodoks", "Protes­tantisk"], ["Leder", "paven i Roma", "en patriark for hver kirke", "ulikt: biskoper, råd eller menig­heten"], ["Sakra­menter", "sju", "sju", "som regel to: dåp og nattverd"], ["Særpreg", "messe, helgener, skrifte­mål", "ikoner, sang, røkelse", "Bibelen og prekenen i sentrum"], ["Størst i", "Italia, Polen, Brasil", "Russland, Hellas, Etiopia", "Norden, deler av Afrika"]], t: "Tre grener. Innen hver av dem er det store forskjeller." },
    `### Katolsk
    Omtrent halvparten av alle kristne er katolikker, rundt 1,4 milliarder. Lederen er **paven** i Roma. Kirken har sju sakramenter, blant dem *skriftemål*, der man forteller presten om det man har gjort galt, og får tilgivelse. For den som er alvorlig syk, finnes *sykesalving*: Presten salver pasienten med olje og ber. Derfor kan det være viktig for en katolsk pasient at det kommer en *katolsk* prest.`,
    { feil: "Mange tror at katolikker tilber Maria og helgenene.", rett: "Den katolske kirken lærer at bare Gud skal tilbes. **Helgener** er mennesker som kirken holder fram som forbilder. Mange katolikker ber Maria eller en helgen om å *be for seg*, omtrent slik man ber en venn om det." },
    `### Ortodoks
    De ortodokse kirkene er flere søsterkirker, hver med sin egen leder, som ofte kalles **patriark**. **Ikoner** er hellige bilder. De blir kalt vinduer mot himmelen: Man ærer dem og kysser dem kanskje, men man tilber dem ikke. Mange kirker er bygd med alteret mot øst, der sola står opp, og mange ber i den retningen.

    ### Protestantisk
    Protestantene ble fort uenige med hverandre også. Skal små barn døpes, eller bare de som er gamle nok til å tro selv? Hvor viktig er det å *oppleve* Den hellige ånd? Slik vokste det fram blant annet baptister, metodister, Frelsesarmeen og **pinsebevegelsen**. Pinsebevegelsen er fra begynnelsen av 1900-tallet og vokser raskt i Afrika og Latin-Amerika. En **frikirke** er en protestantisk kirke som ikke har vært statskirke.`,
    { tenk: "Vetle skrev at en dame «ba for meg uten å spørre først». Hun mente det sikkert godt. Hvorfor kan det likevel være et problem, særlig på et sykehus?", svar: "Den som er syk, kan ikke alltid gå sin vei. Å be for noen er å gjøre noe religiøst *med* dem, og det bør de få si ja eller nei til. Hun kunne ha spurt: «Er det greit at jeg ber for deg?» Det koster fem sekunder og gjør at den andre fortsatt bestemmer." },
    `### Kan de dele rom?
    Kirkene har også nærmet seg hverandre. Arbeidet for enhet mellom kristne kalles **økumenikk**. I Norge låner katolske og ortodokse menigheter ofte lutherske kirker når de mangler sin egen.

    Lidia og Elias prøvde. Hun ville ha en ikon på østveggen. Han kunne godt leve med det, sa han, men i menigheten hans har man helst ikke bilder av hellige. Hun kunne godt leve uten forsterker. Etter tre utkast skrev de: *Det som skal på veggen, må kunne tas ned. Det som skal høres, må kunne slås av.* Det var den første regelen gruppa ble enig om, og den handlet ikke om religion i det hele tatt.`
  ], oppg: [
    { grad: 1, sp: "Hvilken gren hører disse til? a) paven b) ikoner og patriark c) Martin Luther d) Den norske kirke", svar: "a) katolsk b) ortodoks c) protestantisk d) protestantisk (luthersk)" },
    { grad: 3, sp: "Hva var de uenige om i 451, i 1054 og i 1517? Skriv én setning om hvert år.", svar: "451: hvordan man skulle uttrykke at Jesus er både Gud og menneske. 1054: blant annet hvor mye paven skulle bestemme. 1517: avlat, hvordan mennesket blir frelst, og om Bibelen står over paven." },
    { grad: 4, sp: "Lidia er født i Norge, og kirken hennes skilte lag med resten i år 451. Hvorfor er det feil å si at hun er «gresk-ortodoks eller noe sånt»? Bruk treet og teksten.", svar: "Den eritreiske kirken hører til en annen familie enn den greske. De skilte lag i 451, mens den greske og den katolske skilte lag i 1054. Begge kalles ortodokse, og mye ligner, men lære, språk, ledelse og skikker er ikke de samme. Det enkleste er å spørre henne hva kirken heter." },
    { grad: 5, sp: "Hvilken av de sju dimensjonene skiller kirkene *mest*, og hvilken skiller dem *minst*? Begrunn med minst to eksempler.", svar: "For eksempel: Minst skiller fortellingen (alle bruker fortellingene om Jesus) og mye av læren (treenigheten). Mest skiller ritualene og tingene: ikoner og røkelse mot band og scene, stående mot sittende. Man kan også argumentere for at *fellesskapet* skiller mest, fordi paven, patriarkene og menighetene leder på helt ulike måter." }
  ] },

  { navn: "Test deg selv", inn: [
    `Gruppa ba tre pasienter fortelle hva de savnet da de lå på sykehuset. Alle tre er medlemmer av en kristen kirke. Les svarene to ganger: først som et medmenneske og så som en som skal lage et rom.`,
    { les: "Vedlegg 4: tre som lå her", av: "Oppdiktede kilder. De er skrevet for denne boka", tekst: `**Renata, 58.** Jeg skulle opereres klokka åtte. Kvelden før ville jeg skrifte og få sykesalvingen. Sykehuspresten kom med en gang, og han var hyggelig, men han var luthersk. Han skjønte det før jeg hadde sagt ferdig setningen, og ringte videre. Den katolske presten kom kvart over elleve om kvelden. Han hadde kjørt i halvannen time. Vi sto i korridoren, for det var den eneste plassen der ingen sov.

    **Joakim, 34.** Vi var seks fra menigheten som ba for sønnen min. Vi ber høyt, noen gråter, noen synger. En sykepleier kom og ba oss dempe oss, og hun hadde rett. Det lå en mann på den andre siden av veggen. Men det finnes ikke noe sted å være høylytt på et sykehus når du er redd.

    **Turi, 71.** Jeg er medlem i kirken og har vært det i syttien år. Jeg tror ikke på noen Gud, og det har presten min visst siden 1983. Men jeg kan salmene, for mor sang dem. Jeg ville bare sitte et sted og nynne uten at noen spurte om jeg hadde det vondt.` },
    { f: v.trePasienter(), t: "Slik kunne de tre ha brukt Rom 114. Bare ikke samtidig." },
    `Legg merke til at ingen av de tre ber om det samme, og at ingen av dem egentlig ber om et *kirkerom*. Renata trengte en bestemt person og fem minutter i fred. Joakim trengte vegger. Turi trengte å slippe å forklare seg.

    Det er en nyttig vane å skille mellom det folk *ber om*, og det de *trenger*. En som sier «vi må ha et kapell», og en som sier «det må ikke være et kapell», kan trenge akkurat det samme. Vi kommer tilbake til det i kapittel 7.

    Legg også merke til Turi. I medlemstallene fra kapittel 1 teller Turi som én kristen. I undersøkelsen om tro teller Turi som et nei. Begge tallene er riktige, og ingen av dem sier noe om mor og salmene. Det er forskjellen på en statistikk og et menneske. Du trenger statistikken for å vite hvor mange stoler det skal være, og menneskene for å vite hva stolene er til.

    Før du begynner på oppgavene, kan du prøve å gjenfortelle hovedlinjene i kapitlet uten å bla: Hvem var Jesus, og hva tror kristne flest om ham? Hva slags bok er Bibelen? Hvilke tre år skilte kirkene lag, og hva handlet det om? Det du ikke får til, er det du skal lese en gang til. Det tar kortere tid enn å lese alt på nytt, og du husker det bedre. Har du noen å øve sammen med, kan den ene late som hen aldri har hørt om kristendommen, og spørre «hva mener du med det?» hver gang det dukker opp et fagord. De færreste holder ut mer enn fem minutter.`
  ], oppg: [
    { grad: 1, sp: "Hvilken kirkegren hører Renata til? Finn to ord i teksten som røper det.", svar: "Den katolske. «Skrifte», «sykesalvingen» og «den katolske presten» røper det." },
    { grad: 2, sp: "Hva er forskjellen på Bibelen og en vanlig bok? Nevn minst tre ting.", svar: "Den er satt sammen av mange bøker, har mange forfattere, ble til over omtrent tusen år, har mange sjangre og er hellig for noen av leserne." },
    { grad: 3, sp: "Turi er medlem i kirken og tror ikke på Gud. Hvilke to begreper fra kapittel 1 viser dette forskjellen på? Hvilken dimensjon er viktigst for Turi?", svar: "Medlemskap og tro. For Turi er ritual, fellesskap og opplevelse viktigst: salmene, minnet om moren, roen. Læren er det ikke." },
    { grad: 3, sp: "Finn feilen, og rett den: «I 1517 delte den katolske og den ortodokse kirken seg fordi Luther ikke likte ikoner.»", svar: "Den katolske og de ortodokse kirkene skilte lag i 1054, blant annet på grunn av uenighet om pavens makt. I 1517 kritiserte Luther avlaten i den katolske kirken, og det førte til de protestantiske kirkene." },
    { grad: 4, sp: "Joakim og mannen på den andre siden av veggen har begge en rimelig grunn. Hva er den grunnen for hver av dem? Foreslå én løsning som ikke går ut på at en av dem må gi seg.", svar: "Joakim trenger å være sammen med andre og be slik de pleier. Mannen trenger å sove og bli frisk. For eksempel: et rom med god lydisolering et stykke unna sengene, eller en fast tid på kvelden da det er lov å synge i Rom 114." },
    { grad: 4, sp: "Hva mener kristne som sier at «Bibelen er Guds ord»? Beskriv to ulike måter å mene det på.", svar: "Noen mener at hver setning er gitt av Gud og skal forstås slik den står. Andre mener at Gud taler *gjennom* tekstene, men at de er skrevet av mennesker i sin egen tid og må tolkes. Begge gruppene kan kalle Bibelen hellig." },
    { grad: 5, sp: "Skriv et kort innlegg (100–150 ord) der du svarer på påstanden «Kristendommen er så splittet at det ikke gir mening å kalle den én religion». Bruk minst fire fagord fra kapitlet.", svar: "Et godt innlegg nevner det som er felles (Jesus, Bibelen, dåp, nattverd, treenigheten) og det som skiller (ledelse, sakramenter, gudstjeneste), og det tar stilling. Mulige fagord: kirkesamfunn, treenighet, sakrament, reformasjon, ortodoks, patriark, ikon, økumenikk. Også motsatt syn kan begrunnes godt: at noen grupper står så langt fra hverandre at et felles navn skjuler mer enn det viser." }
  ] }
  ],
  sam: ["Kristendommen har **Jesus** i sentrum. **Kristus** er en tittel og betyr «den salvede», det samme som **Messias**.", "De fleste kirker lærer at Gud er én og tre personer: Faderen, Sønnen og Den hellige ånd (**treenigheten**).", "**Synd** skiller, **nåde** er å få noe godt man ikke har fortjent, **frelse** er å bli satt fri.", "Bibelen har to deler, mange **sjangre** og ble til over omtrent tusen år. **Matt 5,9** betyr bok, kapittel, vers.", "Tekster kan leses **bokstavelig**, **historisk** og **symbolsk**.", "**451**, **1054** og **1517** er tre store brudd. De tre store grenene er katolske, ortodokse og protestantiske kirker.", "Kirkene skiller seg mest i ledelse, sakramenter og gudstjeneste. Bibelen, dåpen, nattverden og Fader vår er felles for nesten alle.", "Det en kirke lærer, og det den enkelte kristne tror og gjør, er ikke alltid det samme."] }
]; }];
