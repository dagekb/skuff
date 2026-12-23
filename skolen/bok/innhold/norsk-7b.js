/* Norsk 7, kapittel 2 og 3. Rammen står øverst i norsk-7.js. Kapittel 2 er uke 15 (avis nr. 2 fredag 16. april), kapittel 3 er uke 16 (avis nr. 3 fredag 23. april). */
{
const { PAPIR, BL, OSP, OSP2, GUL, ROD, BLAA, LILLA, GRONN, ORA, GRAA, MONO, p7, r7, c7, e7, g7, t7, ark7, pil7, maskin, logg, blad, avis, vegg, setn, maskinSvg, konvolutt, uker7 } = BOKER["norsk-7"].v;
/* Trestammen til anonym, pseudonym og synonym */
const nymTre = ark7(440, 214, r7(140, 158, 160, 48, "color-mix(in srgb,#2f7a4c 20%,var(--kort))", 8, `stroke="#2f7a4c" stroke-width="2.4"`) + t7(220, 179, "-onym", { s: 19 }) + t7(220, 197, "av gresk for «navn»", { s: 13, v: 600 }) + [[70, "an-", "uten", "anonym"], [220, "pseudo-", "falsk", "pseudonym"], [370, "syn-", "sammen", "synonym"]].map(([x, a, b, c]) => pil7(220 + (x - 220) * .42, 156, x, 102, "#2f7a4c") + r7(x - 62, 10, 124, 88, "var(--kort)", 8, `stroke="#2f7a4c" stroke-width="2"`) + t7(x, 33, a, { s: 17, f: "#2f7a4c" }) + t7(x, 51, `«${b}»`, { s: 13, v: 600 }) + t7(x, 82, c, { s: 18 })).join(""), "Tre ord med samme rot: anonym er uten navn, pseudonym er falskt navn, synonym er navn på det samme.");
/* Setningslengdene i «Skolen klokka sju» som søyler (telt i teksten) */
const lengder = (() => { const l = [10, 7, 27, 12, 5, 5, 11, 14, 4, 7, 2, 7, 20, 7, 6, 5], h = 150; return ark7(460, 200, l.map((n, i) => r7(24 + i * 27, h - n * 4.8, 19, n * 4.8, i === l.length - 1 ? ROD : i === 2 || i === 12 ? ORA : BLAA, 3) + t7(33.5 + i * 27, h - n * 4.8 - 5, n, { s: 13 })).join("") + p7(`M16 ${h}H452`, "none", "var(--ink)", 2) + t7(33, 168, "først", { s: 13, v: 600 }) + t7(430, 168, "sist", { s: 13, v: 600 }) + t7(232, 190, "Setningene i rekkefølge, antall ord i hver", { s: 14, v: 600 }), "Søyler som viser antall ord i hver av de seksten setningene. Den tredje er lengst med 27 ord, den ellevte er kortest med 2, og den siste har 5."); })();
const kapittel2 = { navn: "Spor i språket", laer: ["å kjenne alle de ti ordklassene og skille pronomen fra determinativ", "å finne indirekte objekt og predikativ", "å skille helsetninger fra leddsetninger", "å beskrive stilen i en tekst med fagord og tall", "å skrive fremmedord riktig og finne norske ord"],
  inn: [`Avisa ble utsolgt på elleve minutter. Den var riktignok gratis.

I nr. 1 sto det en liten rute nederst på siste side:`,
    { f: F.ark("**Kjære Ingen!** Vi trykte teksten din. Den er den beste i avisa, og det sier jeg som har skrevet tre av de andre. Send mer. Og hvem ER du?\n\nHilsen Vilde, redaktør", { farge: "rod" }) },
    { f: logg([["Mandag 12. april", "Jeg fant fire vitser, ei tegning av en hai og en handleliste. Ingenting fra Ingen.", "Inga"], ["Onsdag 14. april", "Jeg fant to leserinnlegg om måka. Ingen Ingen.", "Zofia"], ["Fredag 16. april", "INGENTING. Hvorfor svarer han ikke?? Eller hun!", "Vilde"]]) },
    `«Vi har to ark», sa Yusuf. «Det er 149 ord i det ene og 30 i det andre. Hvis vi ikke får flere, må vi bruke dem bedre.»

Det går an. En tekst er full av valg: hvilke ord, hvilken rekkefølge, hvor lang en setning skal være. De fleste valgene tar vi uten å tenke, og nettopp derfor røper de oss. For å snakke om slikt trenger du navn på tingene. Det navneverket heter **grammatikk**.`],
  del: [
    { navn: "Hva slags ord er Ingen?", ferd: ["s7-ordklasser"], antall: [1, 1, 2, 1, 1], inn: [
      `For nærmere 2700 år siden diktet grekerne om Odyssevs, som ble fanget i hula til en kjempe med ett øye. «Hva heter du?» spurte kjempen. «Ingen», svarte Odyssevs. Om natta stakk han ut øyet på kjempen. Kjempen hylte, og naboene kom løpende. «Hvem har skadet deg?» ropte de. «Ingen! Ingen har skadet meg!» ropte kjempen.

Så gikk naboene hjem igjen, og neste morgen kom Odyssevs seg ut.

Knepet virker fordi **ett ord kan gjøre ulike jobber**. Naboene hørte et *pronomen*. Kjempen mente et *navn*. For å se forskjellen må du kjenne ordklassene, og det er ti av dem.`,
      { tab: [["Ordklasse", "Jobben", "Fra «Skolen klokka sju»"], ["substantiv", "navn på ting, folk, steder, ideer", "skole, knagger, stemmer"], ["verb", "det som skjer eller er", "låser, lukter, faller"], ["adjektiv", "beskriver", "våte, løs"], ["pronomen", "står i stedet for et substantiv", "jeg, den, ingen"], ["determinativ", "står til et substantiv og peker det ut", "**di** (jakka di), **ett** (ett rom)"], ["preposisjon", "viser plass og forhold", "i, på, langs"], ["adverb", "når, hvor, hvor mye, og ordet *ikke*", "ikke, der, så"], ["konjunksjon", "binder sammen likt og likt: *og, eller, men*", "og"], ["subjunksjon", "innleder leddsetninger", "før, at"], ["interjeksjon", "utrop, står alene", "(ingen! prøv *hysj*)"]], t: "De ti ordklassene" },
      `### Alene eller sammen med noen?

**Determinativ** er den klassen de fleste blander med pronomen. Det kalles også *bestemmerord*. Forskjellen er enkel når du ser på naboen:

- Står ordet **alene**, i stedet for et substantiv, er det *pronomen*: **Den** er løs.
- Står det **til et substantiv**, er det *determinativ*: **Den** knaggen er løs.`,
      { rad: [{ f: setn([["Ingen", "pronomen", "bla"], ["så det", ""]]), t: "Ingen står alene" }, { f: setn([["Ingen", "determinativ", "oransje"], ["lærere", "substantiv", "gronn"], ["så det", ""]]), t: "Ingen står til «lærere»" }] },
      { eks: "Hva er *ingen* i disse tre setningene? *Vi fant ingen. Vi fant ingen spor. Vi fant Ingen.*", los: ["*Vi fant ingen.* Ordet står alene og betyr «ikke noen». Pronomen.", "*Vi fant ingen spor.* Ordet står til substantivet *spor*. Determinativ.", "*Vi fant Ingen.* Stor bokstav midt i setningen. Da er det et navn, og navn er substantiv (egennavn).", "Den første og den siste høres helt like ut, men betyr det motsatte. Bare den store bokstaven skiller dem. Slik lurte Odyssevs kjempen, for et rop har ingen stor bokstav."] },
      `### Samme ord, ny jobb

Du kan ikke lære utenat at et ord *er* en ordklasse. Du må se hva det gjør i setningen. Prøv med bøyning og bytting: Kan du sette *en* eller *et* foran, er det et substantiv (*et rom*). Kan du sette *å* foran, er det et verb (*å låse*). Kan du bytte ordet med *han* eller *hun*, er det et pronomen.

Ordet *for* kan være tre ting. I «et brev **for** deg» er det preposisjon. I «Vi ventet, **for** kassa var tom» er det konjunksjon og betyr «fordi». I «Det er **for** mørkt» er det adverb og sier hvor mye.`,
      { feil: "Mange tror at adverb er det samme som adjektiv, siden begge «beskriver noe».", rett: "Adjektiv beskriver *substantiv*: en **rask** penn. Adverb sier noe om *verb, adjektiv eller hele setningen*: Han kommer **aldri**. Den er **veldig** løs. Vanlige adverb er *ikke, aldri, alltid, nå, her* og *kanskje*." },
      { tenk: "Vilde skrev i loggen: «INGENTING. Hvorfor svarer han ikke?? Eller hun!» Finn tre pronomen.", svar: "*Ingenting*, *han* og *hun*. (*Hvorfor* er et spørreadverb.)" },
      `Yusuf talte ordklasser i begge arkene fra Ingen til øynene rant. Han fant 0 interjeksjoner. I de fem første setningene var det bare ett ord som beskrev hvordan noe er: *våte*. «Ingen roper ikke», sa han. Det tok et par sekunder før de andre skjønte setningen.`],
      oppg: [
        { grad: 1, sp: "Finn ordklassen til de uthevede ordene: Vaktmesteren **låser** opp en **dør** **jeg** **ikke** kan se.", svar: "låser: verb. dør: substantiv. jeg: pronomen. ikke: adverb." },
        { grad: 2, sp: "Pronomen eller determinativ? a) **Dette** er rart. b) **Dette** arket er gammelt. c) **Noen** har skrevet det. d) **Noen** tekster er bedre enn andre. e) Er kassa **vår** full?", svar: "a) Pronomen. b) Determinativ. c) Pronomen. d) Determinativ. e) Determinativ." },
        { grad: 3, sp: "Skriv to setninger med ordet *bygg*, slik at det er verb i den ene og substantiv i den andre. Gjør det samme med *løp* og *svar*.", linjer: 6, svar: "For eksempel: Bygg en hytte! / Et høyt bygg. De løp hjem. / Et langt løp. Svar meg! / Et godt svar." },
        { grad: 4, sp: "Hva betyr disse to overskriftene, og hvilken ordklasse er *ingen* i hver? a) *Ingen vant tegnekonkurransen* b) *Ingen elever strøk*. Skriv en overskrift som er morsom hvis en leser tror at *Ingen* er et navn.", linjer: 4, svar: "a) Pronomen. Det var ikke noen vinner, eller vinneren heter Ingen! b) Determinativ. Alle besto. For eksempel: *Ingen kom på festen, og alle hadde det gøy*." },
        { grad: 5, sp: "I hvilken setning er *så* konjunksjon, og i hvilken er det adverb? a) *Så kommer de første.* b) *Kassa var tom, så vi gikk hjem.* Forklar hvordan du kan prøve deg fram.", linjer: 3, svar: "a) Adverb: Det betyr «deretter» og kan byttes med *da*. b) Konjunksjon: Det binder sammen to helsetninger og betyr «derfor»." }] },
    { navn: "Hvem ga hvem hva?", ferd: ["s7-ledd-2"], antall: [1, 0, 1, 2, 1], inn: [
      `«Ingen ga oss en tekst», sa Zofia langsomt. «Hvem er det som gjør noe i den setningen?»

En setning er et lite teater. Noen gjør noe, noen får noe, og noe blir gitt. Rollene heter **setningsledd**. Ordklassen sier hva slags ord det er. Setningsleddet sier hvilken rolle det spiller akkurat nå. Skuespilleren er den samme, men rollen kan skifte: *Zofia* er subjekt i «Zofia tegner» og objekt i «Alle liker Zofia».

Du har møtt fire av dem før. **Verbalet** er det som skjer, **subjektet** er den som gjør det, det **direkte objektet** er det handlingen går ut over, og **adverbialet** sier når, hvor, hvordan eller hvorfor. Nå kommer det to til.

### Indirekte objekt: den som får`,
      { f: setn([["Ingen", "S"], ["ga", "V"], ["redaksjonen", "IO"], ["en gåte", "DO"], ["i april", "A"]]) },
      `Det **indirekte objektet** er den som får noe, eller som noe blir gjort for. Det dukker opp etter verb som *gi, sende, vise, låne, fortelle, love* og *skylde*, og det står rett foran det direkte objektet.

**Til-prøven** avslører det: Flytt leddet bakerst, og sett *til* foran. *Ingen ga en gåte **til redaksjonen**.* Går det, var det et indirekte objekt. (Ved noen verb passer *for* bedre: *Hun åpnet meg døra* blir *Hun åpnet døra for meg*.)

### Predikativ: det samme som subjektet`,
      { f: setn([["Yusuf", "S"], ["er", "V"], ["en ivrig teller", "P"]]) },
      `Etter verb som *være, bli, hete* og *kalles* kommer det ikke noe objekt. Der kommer et **predikativ**, og det forteller hva subjektet *er* eller *er som*. Tenk på verbet som et likhetstegn: Yusuf = en ivrig teller. Predikativet kan være et substantiv (*Hun er redaktør*) eller et adjektiv (*Kassa er rød*).`,
      { regel: `1. Finn **verbalet**. Hva skjer?
2. Spør: *Hvem eller hva + verbalet?* Svaret er **subjektet**.
3. Er verbalet *er, blir* eller *heter*? Da er det som beskriver subjektet, **predikativ**.
4. Ellers spør du: *Hva + verbal + subjekt?* Svaret er **direkte objekt**.
5. Spør: *Til hvem?* Svaret er **indirekte objekt**.
6. Resten er som regel **adverbial**.`, navn: "Slik finner du leddene" },
      { eks: "Finn leddene i *I morgen viser Inga vaktmesteren den nye avisa.*", los: ["Verbal: *viser*.", "Hvem viser? *Inga*. Subjektet står etter verbalet fordi setningen begynner med noe annet.", "*Viser* er ikke et likhetstegn. Så: Hva viser Inga? *den nye avisa*. Direkte objekt.", "Til hvem? *vaktmesteren*. Prøven: Inga viser den nye avisa **til vaktmesteren**. Indirekte objekt.", "*I morgen* sier når. Adverbial."] },
      { feil: "Mange tror at det første i setningen alltid er subjektet, og svarer «i morgen» eller «kassa» i *Kassa malte Reidar rød*.", rett: "Spør verbalet: Hvem malte? Reidar. Han er subjektet selv om han står etter. Kassa kan ikke male. Det er det direkte objektet, flyttet fram for å få oppmerksomhet." },
      `### Hvorfor er dette nyttig?

Fordi rekkefølgen er et valg. Det som står først, får lyset på seg. *Ingen la en konvolutt i kassa* handler om en person. *I kassa lå en konvolutt* handler om et sted der noe venter. Det siste er mer spennende. Bruker du alltid subjektet først, blir teksten en rekke like sko: *Jeg gikk. Jeg så. Jeg fant.* Flytt et adverbial fram, og bevegelsen er i gang: *Bak kassa lå det en knapp.*`,
      { gjor: "Skriv denne setningen på fem lapper: *Reidar / lånte / Zofia / en stige / i går*. Hvor mange rekkefølger kan du lage som er riktig norsk? Hva skjer med betydningen når Zofia og Reidar bytter plass?", navn: "Setningen i biter" }],
      oppg: [
        { grad: 1, sp: "Direkte objekt eller predikativ? a) Kassa er *rød*. b) Yusuf teller *ord*. c) Avisa heter *Ospeløvet*. d) Zofia ble *stille*. e) Vilde skrev *et brev*.", svar: "a) Predikativ. b) Direkte objekt. c) Predikativ. d) Predikativ. e) Direkte objekt." },
        { grad: 2, sp: "Finn det indirekte objektet, og bruk til-prøven: a) Magnhild lånte Yusuf en bok. b) Rektor har lovet oss et større rom. c) Send meg teksten!", svar: "a) Yusuf (lånte en bok til Yusuf). b) oss (lovet et større rom til oss). c) meg (send teksten til meg)." },
        { grad: 2, sp: "Finn subjektet: a) På veggen henger en gul lapp. b) Den lappen skrev Inga. c) I dag er alle trøtte.", svar: "a) en gul lapp. b) Inga. c) alle." },
        { grad: 3, sp: "Del i ledd: *Etter møtet sendte Vilde trykkeriet en ny e-post.*", linjer: 3, svar: "Etter møtet: adverbial. sendte: verbal. Vilde: subjekt. trykkeriet: indirekte objekt. en ny e-post: direkte objekt." },
        { grad: 4, sp: "Lag en setning med dette mønsteret: adverbial + verbal + subjekt + indirekte objekt + direkte objekt. Flytt så om på leddene, slik at det direkte objektet kommer først.", linjer: 3, svar: "For eksempel: *I går ga farmor meg en kikkert.* / *En kikkert ga farmor meg i går.*" },
        { grad: 5, sp: "«*Hun kalte ham en helt*» og «*Hun ga ham en helt*» ser like ut. (I den andre får han en leke, en liten figur.) Forklar hvilken rolle *en helt* har i hver. Tips: Hva er lik hva?", linjer: 5, svar: "I den første er *ham* = *en helt*. Leddet beskriver ham, og *ham* er direkte objekt. (Det kalles objektspredikativ.) I den andre er *ham* og *en helt* to forskjellige. *En helt* er direkte objekt, og *ham* er indirekte objekt." }] },
    { navn: "Kan den stå alene?", ferd: ["s7-helsetning-leddsetning"], antall: [1, 1, 1, 1, 1], inn: [
      `Zofia klippet en kopi av følgebrevet i biter og la dem på bordet. «Noen av bitene klarer seg selv», sa hun. «Andre ser ut som de mangler noen.»`,
      { rad: [{ f: setn([["Dere kan trykke den", "hel"]]), t: "Klarer seg alene" }, { f: setn([["hvis dere vil", "ledd"]]), t: "Mangler noen" }] },
      `En **helsetning** kan stå alene med stor bokstav og punktum. En **leddsetning** har også subjekt og verbal, men den er et *ledd* i en større setning, akkurat som et adverbial eller et objekt. Alene blir den hengende i lufta: *hvis dere vil …* Hva da?

En ting er lett å glemme: Leddsetningen er **en del av** helsetningen, ikke noe som henger på utsiden. I *Dere kan trykke den hvis dere vil* er hele rekka én helsetning, og leddsetningen er adverbialet i den.

### Tre måter å avsløre en leddsetning på

**1. Se på det første ordet.** Leddsetninger begynner som regel med en subjunksjon: *at, om, hvis, når, da, fordi, før, mens, selv om* eller *som*.

**2. Bytt den ut med ett ord.** *Jeg vet **at kassa er tom*** kan bli *Jeg vet **det***. *Han kom **da klokka ringte*** kan bli *Han kom **da***.

**3. Sett inn «ikke».** Dette er den sikreste prøven, og den virker på grunn av en regel som norsk deler med svensk og dansk: I en leddsetning hopper *ikke* foran verbet.`,
      { tab: [["", "Plassen til *ikke*", "Eksempel"], ["Helsetning", "etter verbet", "Kassa **er ikke** tom."], ["Leddsetning", "foran verbet", "… fordi kassa **ikke er** tom."]], t: "Ikke-prøven" },
      { eks: "Finn leddsetningene i *Den har vært løs så lenge at ingen ser det lenger.*", los: ["Jeg leter etter verb: *har vært* og *ser*. To verbaler kan bety to setninger.", "Foran *ser* står *at ingen*. *At* er en subjunksjon.", "Ikke-prøven: … *at de **ikke ser** det lenger*. *Ikke* står foran verbet. Leddsetning.", "Den første delen, *Den har vært løs så lenge*, kan stå alene. Prøven: Den **har ikke** vært løs så lenge."] },
      `### Når leddsetningen kommer først

Leddsetningen kan flyttes fram. Da skjer det to ting: Den får komma etter seg, og subjekt og verb bytter plass i resten. *Vi går hjem hvis kassa er tom* blir *Hvis kassa er tom, **går vi** hjem*. Du gjør det helt automatisk når du snakker. Mange som lærer norsk som voksne, må øve på det i årevis.`,
      { feil: "Mange setter punktum foran en leddsetning i en fagtekst: «Vi trykte teksten. Fordi den var god.»", rett: "*Fordi den var god* kan ikke stå alene. Skriv: *Vi trykte teksten fordi den var god.* Det skal ikke være komma foran *fordi* når leddsetningen kommer sist, for da er den bare et adverbial på sin vanlige plass." },
      `### Men Ingen gjør det jo!

I «Skolen klokka sju» står det: *Fire hundre stemmer på en gang.* Der er det ikke noe verb i det hele tatt. Det er altså ingen setning, men et brudd på en regel. I noveller, dikt og reklame er det lov å bryte regler når du **vet at du gjør det og hvorfor**. Uten verb blir stemmene stående som en vegg av lyd. I en rapport hadde det bare sett ut som en feil.`,
      { snakk: "Yusuf sa: «Leddsetninger er som småsøsken. De må ha med seg noen.» Inga sa: «Eller som en gjeng. Ingen klarer seg alene, men de fleste later som.» Lag din egen sammenligning. Passer den hele veien, eller sprekker den et sted?" }],
      oppg: [
        { grad: 1, sp: "Kan den stå alene? a) da vi åpnet kassa b) kassa var tom c) som lå på gulvet d) i dag kom det et brev", svar: "a) Nei. b) Ja. c) Nei. d) Ja." },
        { grad: 2, sp: "Fullfør, så leddsetningen får noe å høre til: a) Når avisa er ferdig, … b) … selv om det regnet. c) … at noen hadde vært der.", linjer: 3, svar: "For eksempel: a) Når avisa er ferdig, spiser vi kake. b) Vi delte ut aviser selv om det regnet. c) Reidar så at noen hadde vært der." },
        { grad: 3, sp: "Flytt leddsetningen først, og sett komma: a) Vi låser døra når vi går. b) Zofia tegner hvis hun kjeder seg. Hva skjer med subjekt og verb i resten?", linjer: 2, svar: "a) Når vi går, låser vi døra. b) Hvis hun kjeder seg, tegner Zofia. (Eller: Hvis Zofia kjeder seg, tegner hun.) Verbet kommer foran subjektet." },
        { grad: 4, sp: "Rett teksten, så ingen leddsetning står alene: *Vi fant to ark. Som var skrevet på maskin. Vi vet ikke navnet. Fordi det ikke står på arket. Når vi finner det ut. Skal vi skrive om det.*", linjer: 4, svar: "Vi fant to ark som var skrevet på maskin. Vi vet ikke navnet fordi det ikke står på arket. Når vi finner det ut, skal vi skrive om det." },
        { grad: 5, sp: "Skriv fem setninger om et mørkt rom. Én av dem skal bryte en regel med vilje, for eksempel mangle verb. Skriv under hvilken regel du brøt, og hva du ville oppnå.", linjer: 7, svar: "For eksempel: *Døra gled igjen bak meg. Jeg lette etter bryteren. Kald mur. Noe rundt og glatt. Så klikket det.* «Kald mur» mangler verb. Jeg ville at leseren skulle kjenne veggen i samme øyeblikk som jeg gjorde det." }] },
    { navn: "Stilen røper", ferd: ["l7-sprakblikk"], antall: 1, inn: [
      `«Alle har et fingeravtrykk når de skriver», sa Magnhild. «Det heiter *stil*.»

**Stil** er summen av valgene i en tekst: hvilke ord du velger, hvor lange setningene er, hva du legger vekt på, og hva du lar være. For å beskrive stil holder det ikke å si at noe er *bra* eller *spennende*. Du må peke på et **grep** og si hva det **gjør**.`,
      { tab: [["Grep", "Se etter", "Ofte slik virkning"], ["verb", "Er de presise? *gå, liste seg, trampe*", "viser hvordan noen har det"], ["adjektiver", "Få eller mange?", "noen få gir klart bilde, mange gjør det grøtete"], ["setningslengde", "Korte, lange, blanding?", "korte gir fart, alvor eller stopp, lange gir ro"], ["gjentakelse", "Samme ord eller mønster flere ganger", "gir rytme og trykk"], ["passiv", "Er den som gjør det, borte?", "skjuler eller toner ned"], ["siste setning", "Hva slutter det med?", "det siste blir husket"]], t: "Lupen: seks ting å se etter" },
      `### Yusuf teller

Yusuf stolte ikke på følelser. Han talte ordene i hver eneste setning i «Skolen klokka sju».`,
      { f: lengder, t: "Seksten setninger, 149 ord. Det blir omtrent ni ord i hver." },
      `Tallene sier noe øynene ikke så. Den lengste setningen handler om lyset som går gjennom huset, og den er lang fordi vandringen er lang. Den nest lengste handler om dem som går langs veggen. Du må gå hele veien sammen med dem. To setninger før står den korteste: *Noen løper.* De er allerede borte.

Og helt til slutt: fem ord, alene på en linje. Forfatteren bremser. Når alt annet er sagt, står det én ting igjen.`,
      { eks: "Forklar virkningen av den siste setningen, *Jakka mi ligger på gulvet*, med fagord.", los: ["Hva er grepet? Setningen er kort, og den står alene som eget avsnitt.", "Hva står foran? *Klokka åtte er det en skole igjen. Fire hundre stemmer på en gang.* Bråk, mange, stort.", "Hva gjør overgangen? Fra 400 til én. Fra lyd til stillhet.", "Ferdig svar: *Den korte setningen står alene i sitt eget avsnitt, akkurat som jakka og den som eier den. Fordi den kommer rett etter fire hundre stemmer, blir stillheten rundt den tydeligere.*"] },
      `### Tre skribenter til sammenligning

Et tall er bare nyttig når du har noe å måle det mot. Yusuf hentet to tekster til fra korridoren.`,
      { f: F.ark("Dette er en dør. Den skal lukkes. Ikke sparkes.\n\nReidar", { tittel: "Oppslag på døra til garderoben", farge: "bla" }) },
      { f: F.ark("I løpet av kommende uke vil det bli gjennomført en kontroll av alle sykler som er parkert foran inngangspartiet. Sykler som ikke er merket med navn, vil bli plassert i boden bak gymsalen.", { tittel: "Fra ukebrevet til rektor Tveit", farge: "gronn" }) },
      { tab: [["", "Ord per setning", "Kjennetegn"], ["Ingen", "ca. 9", "blander korte og lange, få adjektiver, kort slutt"], ["Reidar", "3", "bare korte setninger, bydende, tørr humor"], ["Rektor Tveit", "ca. 17", "lange setninger i passiv: *vil bli gjennomført*"]] },
      `«Det er ikke rektor», sa Vilde. «Ingen med vettet i behold bruker ordet *inngangsparti*.»

«Reidar, da?» sa Zofia. «Han er her klokka sju. Han kjenner alle knaggene. Og han er morsom på en trist måte.»

Yusuf skrev *Reidar* på en gul lapp. Med spørsmålstegn.`,
      { feil: "Mange skriver: «Forfatteren bruker mange virkemidler, og det gjør teksten spennende.»", rett: "Det kan stå om hvilken som helst tekst. Si *hvilket* grep, *hvor* det står, og *hva* det gjør: «I fjerde avsnitt er en av setningene bare på to ord, *Noen løper*. Det gjør at vi nesten ikke rekker å se dem.»" },
      { visste: "Forskere bruker datamaskiner til å telle ord og finne ut hvem som kan ha skrevet en tekst uten navn. Det kalles *stilometri*. De teller ikke de fine ordene, men de små: *og, i, på, som*. Dem tenker nemlig ingen på når de skriver." }],
      oppg: [
        { grad: 1, sp: "Hva forteller verbene om personen? a) Hun *smatt* inn. b) Han *trampet* inn. c) De *veltet* inn.", svar: "For eksempel: a) Hun var rask og ville ikke bli sett. b) Han var sint eller ville bli hørt. c) De var mange, i godt humør eller i full fart." },
        { grad: 2, sp: "Rett den overlessede setningen. Behold høyst to adjektiver, og bruk et bedre verb: *Den store, brune, gamle, slitne og triste hunden gikk veldig sakte over den lange, brede, tomme veien.*", svar: "For eksempel: *Den gamle hunden slepte seg over den tomme veien.*" },
        { grad: 3, sp: "Regn ut ord per setning i oppslaget til Reidar og i ukebrevet. Vis at tallene i tabellen stemmer.", svar: "Reidar: 4 + 3 + 2 = 9 ord, og 9 : 3 = 3. Ukebrevet: 19 + 14 = 33 ord, og 33 : 2 = 16,5, altså ca. 17." },
        { grad: 4, sp: "Zofia mistenker Reidar. Finn én setning i «Skolen klokka sju» som taler *mot* at han har skrevet den.", linjer: 3, svar: "«Vaktmesteren låser opp en dør jeg ikke kan se.» Der er vaktmesteren en annen enn «jeg». (Det beviser det ikke helt, for en forfatter kan late som. Men det taler mot.)" },
        { grad: 5, sp: "Lag en stilprofil av deg selv. Ta en tekst du har skrevet, minst ti setninger. Finn ord per setning, den lengste og den korteste, ett ord du bruker ofte, og hvordan du pleier å slutte. Hva ble du overrasket over?", linjer: 7, svar: "For eksempel: 13 ord per setning. Lengst: 31, kortest: 4. Jeg bruker *liksom* og *plutselig* ofte, og jeg slutter nesten alltid med at noen går hjem. Jeg visste ikke at jeg brukte *plutselig* seks ganger." }] },
    { navn: "Lånte ord", ferd: ["s7-fremmedord"], antall: [1, 1, 1, 1, 0], inn: [
      `«Hva *betyr* egentlig anonym?» spurte Inga.

Hun slo det opp. Ordet kommer fra gresk, og det er satt sammen av to biter: *an-*, som betyr «uten», og et ord for «navn». Så fant hun bitene igjen i flere ord.`,
      { f: nymTre, t: "Kjenner du bitene, kan du gjette nye ord." },
      `Norsk har alltid lånt ord. *Vindu* er norrønt, men *skole, frukt* og *avis* har kommet reisende. Et **fremmedord** er et lånord som fortsatt viser at det kommer utenfra, i skrivemåten eller lyden: *restaurant, atmosfære, layout*. Etter hvert blir de fleste mer norske: *Tøff* kommer av engelsk *tough*, og *sjåfør* av fransk *chauffeur*.

### Mønstre du kan stole på

Fremmedord virker vanskelige fordi de ikke følger norske lydregler. Men mange følger faste mønstre, og da trenger du ikke pugge dem ett for ett.`,
      { tab: [["Mønster", "Eksempler"], ["engelsk -tion → norsk **-sjon**", "stasjon, tradisjon, informasjon"], ["verb på -ere → substantiv på **-sjon**", "å demonstrere → en demonstrasjon"], ["fransk lyd på slutten → **-asje** i norsk", "garasje, reportasje, bagasje"], ["gresk ps- og -sf-", "psykolog, atmosfære (p-en i *ps* høres nesten ikke)"], ["å skrive noe → **-graf/-grafi**", "fotografi, biografi, autograf"]], t: "Mønstre i lånte ord" },
      { eks: "Hva heter substantivet til *å redigere*? Og hva kalles de som gjør det?", los: ["Jeg prøver mønsteret *-ere → -sjon*: å reagere, en reaksjon. Å redigere … en *redigersjon*? Det låter galt.", "Noen ord bytter litt i stammen på veien: *å produsere, en produksjon*. Så *å redigere, en redaksjon*.", "Jeg slår opp i ordbøkene.no for å være sikker. *Redaksjon* står der, og det betyr både arbeidet og gjengen som gjør det.", "Den som redigerer, er *redaktør*. Tre ord fra samme familie."] },
      `### Klatreruter for feller

Noen ord må du bare lære. Lag en huskeregel for hvert av dem, gjerne en tåpelig en, for de sitter best:

- **interessant:** én r og to s-er. *Inter* er en fotballklubb. *Essant* er det ikke.
- **komité:** én m, én t. *Få folk, få bokstaver.*
- **definitivt:** ikke noe a. Det er *fin* i det.
- **restaurant:** *au* i midten. Au, så dyrt!
- **konsekvens:** som *sekvens*, med *kv*.

### Trenger du egentlig lånordet?

Språkrådet foreslår norske ord for nye engelske. Noen slår an: *minnepinne, strømme, nettbrett*. I redaksjonen ble det krangel om dette. Vilde ville skrive *deadline* og *layout*. Magnhild foreslo *frist* og *sideoppsett*. «Et ord er ikkje betre fordi det er norsk», sa hun. «Men det er betre når alle forstår det.»`,
      { feil: "Noen tror at en tekst blir smartere av mange fremmedord: «Skribenten *eksponerer* en *kompleks atmosfære*.»", rett: "Bruk fremmedordet når det er det mest *presise*. *Anonym* er kortere og klarere enn «en som ikke vil si hva han eller hun heter». Men *eksponere* er ikke bedre enn *vise*." },
      { regel: "Uten navn: **anonym**. Med et navn du har funnet på: **pseudonym**. Med ditt eget navn: **signert**. Alle tre er lov, og alle tre kan ha gode grunner.", navn: "Tre måter å skrive under på" },
      { visste: "De tre søstrene Brontë i England ga ut bøker på 1840-tallet som Currer, Ellis og Acton Bell. De trodde at bøkene ville bli vurdert annerledes hvis folk visste at kvinner hadde skrevet dem. Den norske forfatteren André Bjerke skrev dikt under sitt eget navn og krim som Bernhard Borge." },
      `Yusuf hadde sett etter fremmedord i de to arkene. Han fant ingen engelske. Ikke et eneste ord en på 13 ville ha slengt inn. «Voksen», skrev han på lappen. «Kanskje *veldig* voksen.» Han så på aa-ene og ble stille en stund.`],
      oppg: [
        { grad: 1, sp: "Finn det norske ordet: a) screenshot b) deadline c) streaming d) crowded. Bruk ordbok hvis du trenger det.", svar: "a) skjermbilde b) frist c) strømming d) fullt, stappfullt" },
        { grad: 2, sp: "Lag substantivet på *-sjon*: a) å informere b) å konsentrere seg c) å illustrere d) å motivere e) å diskutere", svar: "a) informasjon b) konsentrasjon c) illustrasjon d) motivasjon e) diskusjon" },
        { grad: 3, sp: "Fem av fremmedordene er skrevet feil, og ett er riktig. Finn dem, og rett feilene: *Reportagen var interresant, men kommiteen syntes atmossfæren i garagen var definitivt for mørk.*", svar: "Feil: reportasjen, interessant, komiteen, atmosfæren og garasjen. Riktig: *definitivt*." },
        { grad: 4, sp: "Hva tror du ordene betyr, ut fra bitene? *auto-* = selv, *bio-* = liv, *tele-* = fjern, *-graf* = skrive. a) biograf b) autograf c) telegraf d) autobiografi. Slå opp og sjekk.", svar: "a) En som skriver om livet til noen. b) Underskrift man har skrevet selv. c) Noe som skriver over lang avstand. d) En bok om sitt eget liv." },
        { grad: 5, sp: "Skriv en kort anmeldelse av skolematen med minst fem fremmedord, slik at den låter skikkelig viktig. Skriv den så om til klart norsk. Hvilken ville du trykt, og hvorfor?", linjer: 8, svar: "For eksempel: *Konsistensen var kompakt, og kombinasjonen av ingredienser ga en definitiv assosiasjon til kartong.* → *Brødskiva var hard og smakte papp.* Jeg ville trykt den siste, for den er morsommere og kan forstås av alle." }] }],
  samf: "<div>" + setn([["Ingen", "S"], ["ga", "V"], ["avisa", "IO"], ["en gåte.", "DO"]]) + `<div style="height:16px"></div>` + setn([["Gåten", "S"], ["er", "V"], ["vanskelig.", "P"]]) + `<div style="height:16px"></div>` + setn([["Når kassa er full,", "ledd"], ["tømmer vi den.", "resten av helsetningen", BLAA]]) + "</div>",
  sam: ["Det finnes **ti ordklasser**. Ordklassen avhenger av hvilken jobb ordet gjør i setningen.", "Står ordet alene, er det **pronomen**. Står det til et substantiv, er det **determinativ**.", "**Indirekte objekt** er den som får noe (til-prøven). **Predikativ** beskriver subjektet etter *være, bli, hete*.", "En **helsetning** kan stå alene. En **leddsetning** kan det ikke, og der står *ikke* foran verbet.", "Når du skriver om **stil**, sier du hvilket grep, hvor det står, og hva det gjør.", "**Fremmedord** følger ofte mønstre: *-tion* blir *-sjon*, og *-ere* gir *-sjon*."] };
/* ---------- Kapittel 3 ---------- */
const T2 = `Bussen var nesten tom. Jo satt bakerst, der motoren varmer setet, og så på tre prikker.

De kom og gikk nederst på skjermen. Noen skrev. Så sluttet de. Så skrev de igjen.

Det hadde begynt før skolen. Noen hadde lagt ut et bilde i klassegruppa, og under det sto det ingenting, for det trengtes ikke. Tjuetre hadde sett det. Nitten hadde ledd. Jo var nummer nitten.

Det var ikke engang morsomt. Det var bare det at de andre atten allerede sto der på rad, som sko i en gang.

I storefri hadde Aron gått langs veggen. Det pleide han ikke. Da Jo kom forbi, så han opp, og det varte så kort at det nesten ikke hadde skjedd.

Nå var det ikke gruppa som lyste på skjermen. Øverst sto det bare *Aron*. Prikkene var hans.

«Neste stopp Kirkeveien», sa stemmen i taket.

Det var der Jo bodde. Tommelen lå klar på stoppknappen. Den var rød og kald.

*Det var bare en spøk.* Jo skrev det og så på det. Hvis det bare var en spøk, hvorfor var det da så vanskelig å sende? Jo slettet det, bokstav for bokstav, bakfra.

Prikkene kom tilbake. Jo holdt pusten. Bak så mange prikker måtte det ligge en hel setning.

Så ble de borte.

Dørene gikk opp på Kirkeveien, selv om ingen hadde trykket. Kald luft kom inn og satte seg. Dørene gikk igjen. Postkassene gled forbi, og hekken, og lyset på kjøkkenet hjemme.

Jo gikk av tre stopp senere. Oppgangen luktet middag fra fire forskjellige hjem. Lyset i trappa slo seg på av seg selv, én etasje om gangen. Jo hadde ikke øvd på noe.

I tredje etasje sto det et navn på ei dør, med ei tegning av en båt over.

Jo løftet hånda og ringte på.

Innenfor kom det skritt. De kom nærmere.

Så stoppet de.`;
const kurve3 = (() => { const y = q => 236 - q, P = [[20, 40], [74, 58], [138, 84], [206, 112], [262, 160], [318, 150], [384, 196], [452, 206]], d = "M" + P.map(([x, h]) => `${x} ${y(h)}`).join("L"); const m = [[20, 40, "Jo på bussen", "start"], [138, 84, "Jo var nummer nitten", "start"], [262, 160, "Kjører forbi", "end"], [452, 206, "Skrittene stopper", "end"]];
  return ark7(480, 262, p7(`M14 244H470M14 244V14`, "none", "var(--ink)", 2.4) + t7(20, 22, "spenning", { s: 13, a: "start", v: 600 }) + t7(466, 259, "tid", { s: 13, a: "end", v: 600 }) + p7(d, "none", BLAA, 4) + p7(`M452 ${y(206)}l22 -6`, "none", BLAA, 3, `stroke-dasharray="3 7"`) + m.map(([x, h, t, a], i) => c7(x, y(h), i === 2 ? 8 : 6, i === 2 ? ROD : BLAA) + t7(a === "end" ? x - 12 : x + 8, y(h) + (a === "end" ? -14 : 22), t, { s: 14, a })).join("") + t7(248, y(160) + 2, "(vendepunktet)", { s: 13, a: "end", v: 600, f: ROD }) + t7(466, y(206) - 14, "?", { s: 20, f: BLAA }), "Spenningskurve for Tre prikker. Den stiger fra Jo på bussen, til Jo var nummer nitten, til vendepunktet da bussen kjører forbi, og stopper midt i stigningen når skrittene stopper."); })();
const klokke3 = (() => { const boks = (x, t, u, f) => r7(x, 14, 128, 62, "var(--kort)", 8, `stroke="${f}" stroke-width="3"`) + t7(x + 64, 48, t, { s: 27, f }) + t7(x + 64, 67, u, { s: 13, v: 600 }); return ark7(460, 92, boks(6, "14.02", "lyset går", BLAA) + pil7(140, 45, 160, 45) + boks(166, "14.05", "det drypper", ORA) + pil7(300, 45, 320, 45) + boks(326, "14.10", "Reidar låser", ROD), "Tre klokkeslett: 14.02 lyset går, 14.05 det drypper, 14.10 Reidar låser."); })();
const kapittel3 = { navn: "Tre prikker", laer: ["å lese en novelle og finne vendepunkt, frampek og tema", "å skille mellom handling og tema", "å bygge spenning med utsettelse, tidspress og sanser", "å sette komma etter leddsetninger inni setningen"],
  inn: [`Yusuf hadde funnet noe. Han hadde brukt hele helgen på det, og nå la han arket på bordet som om det var et bevis i en rettssak.

«Ingen skriver aldri *å*. Det står *paa* og *ogsaa* og *lørdag*. Ø har han. Æ har han. Men ikke å.»

«Så?» sa Vilde.

«Bokstaven å ble innført i norsk i 1917. Før det skrev nesten alle *aa*. Så Ingen må ha lært å skrive før 1917. Hvis han var sju år da …» Yusuf la fram kladden. «2027 minus 1917 er 110. Pluss sju. Ingen er minst **117 år**.»

Det ble helt stille.

«Da er det en veldig sprek dame», sa Zofia. «Kassa henger i andre etasje.»

Regnestykket var riktig. Likevel var det noe galt med svaret. Husk på det: Et regnestykke er ikke bedre enn det du putter inn i det.`,
    { f: logg([["Mandag 19. april", "En konvolutt ble lagt i kassa før første time. Fem ark.", "Sindre"], ["Mandag 19. april", "JEG VISSTE DET!", "Vilde"]]) },
    `Denne gangen hadde teksten overskrift. Den het *Tre prikker*. I avisa satte de inn å-ene igjen.`],
  del: [
    { navn: "En hel verden på tre sider", ferd: ["l7-novelle"], antall: [1, 0, 1, 0, 1], inn: [
      { les: "Tre prikker", av: "Novelle av Ingen", tekst: T2 },
      `En **novelle** er en kort fortelling med få personer, kort tid og *én* viktig hendelse. En roman har plass til en hel barndom. En novelle har plass til en busstur. Derfor må hver setning gjøre mer enn én ting.

### Starten: rett inn

Vi får ikke vite hvem Jo er, hvor gammel Jo er eller hvor bussen skal. Vi får et varmt sete og tre prikker. Novella stoler på at du klarer deg, og nettopp fordi noe mangler, begynner du å lete.

### Vendepunktet: der noe snur

**Vendepunktet** er stedet der noe forandrer seg for hovedpersonen. Det trenger ikke være bråk. I «Tre prikker» er det noe som *ikke* skjer: Bussen kjører, og Jo trykker ikke på knappen. Før det er Jo en som venter på en melding. Etterpå er Jo en som er på vei.`,
      { f: kurve3, t: "Kurven til «Tre prikker». Den går ikke ned igjen på slutten." },
      `### Handling er ikke tema

**Handlingen** er det som skjer. **Temaet** er det teksten egentlig handler om, og det kan ofte sies med ett ord eller to: *skyld, mot, savn, vennskap*. Handlingen er unik for denne novella. Temaet kan du finne igjen i tusen andre.`,
      { eks: "Hva er temaet i «Tre prikker»?", los: ["Først handlingen: Jo har ledd av et bilde i klassechatten, angrer på bussen og drar hjem til Aron.", "Så spør jeg: *Hva har Jo lært eller gjort som er nytt?* Jo ler fordi de andre gjør det. På slutten står Jo alene ved ei dør.", "Hva står det mye om? «Som sko i en gang» handler om å stille seg i rekka. Den tomme meldingen handler om at det er vanskelig å si unnskyld.", "Svar: Temaet er *å ta ansvar når man har vært med på noe galt*. Et kortere svar er *anger og mot*."] },
      { feil: "Mange svarer med handlingen når de blir spurt om temaet: «Temaet er en som tar bussen og kjører for langt.»", rett: "Det er det som *skjer*. Prøv å fullføre setningen «Den handler egentlig om hvordan det er å …». Da kommer du under overflaten." },
      `### Frampek og åpen slutt

Et **frampek** er et lite hint om noe som skal komme. Midt i novella står det at tommelen «lå klar» på stoppknappen. Legg merke til at vi får beskjed om knappen *før* den blir viktig. Setningen «Bak så mange prikker måtte det ligge en hel setning» er også et frampek: Noen skal få sagt noe, men kanskje ikke på en skjerm.

Slutten er **åpen**. Vi får aldri vite om døra blir åpnet. Det er ikke fordi forfatteren gikk tom for papir. Han eller hun vil at du skal stå der i trappa sammen med Jo og kjenne etter: *Ville jeg ha åpnet?*`,
      { tenk: "Er Jo gutt eller jente? Let i teksten.", svar: "Det står ikke. Forfatteren skriver *Jo* hver gang og bruker aldri *han* eller *hun*. Da kan hvem som helst være Jo, også den som leser." },
      `«Hvem *teller* hvor mange som ler?» sa Vilde da hun hadde lest ferdig. «Det er litt urealistisk.»

Ingen svarte.`,
      { snakk: "Slutten på «Tre prikker» er åpen. Noen lesere elsker det, andre blir irriterte. Hvilken gruppe hører du til? Finn en grunn som ikke er «fordi det er kjedelig»." }],
      oppg: [
        { grad: 1, sp: "Finn i novella: a) hvor den foregår, b) hvor lang tid den varer (omtrent), c) hvor mange personer som er med i handlingen.", svar: "a) På en buss og i en oppgang. b) Under en time. (Bildet og storefri er minner.) c) To: Jo og Aron. Noen andre nevnes, men de har ingen rolle nå." },
        { grad: 2, sp: "Handling eller tema? a) Noen får ei melding på bussen. b) Hvor vanskelig det er å si unnskyld. c) Å følge flokken. d) Jo går av tre stopp for sent.", svar: "a) Handling. b) Tema. c) Tema. d) Handling." },
        { grad: 3, sp: "«De andre atten sto allerede der på rad, som sko i en gang.» Hva sier sammenligningen om hvorfor Jo lo?", linjer: 3, svar: "For eksempel: Sko i en gang blir satt der alle de andre skoene står, uten at noen tenker over det. Jo lo fordi de andre hadde gjort det, ikke fordi det var morsomt." },
        { grad: 4, sp: "Skriv fem setninger til som avslutter novella på en lukket måte. Les begge sluttene for en annen. Hva vant du, og hva mistet du?", linjer: 7, svar: "For eksempel: Døra gikk opp. Aron hadde ei gaffel i hånda. «Jeg er lei for det», sa Jo. Aron så på gaffelen. «Vi har fiskekaker», sa han. (Jeg vant et svar, men leseren slipper å lure på hva Aron følte.)" },
        { grad: 5, sp: "Sammenlign «Skolen klokka sju» og «Tre prikker». Finn minst tre ting som er like, i innhold eller stil. Hva tror du er viktig for den som har skrevet dem?", linjer: 7, svar: "For eksempel: Noen går langs veggen i begge. Begge har skritt, og lys som slår seg på bit for bit. Begge slutter med en kort setning på egen linje. Begge handler om noen som blir oversett. Forfatteren er trolig opptatt av hvordan det er å være utenfor." }] },
    { navn: "Hodelykta i kartrommet", ferd: ["l7-spenning"], antall: [1, 1, 0, 1, 1], inn: [
      `Zofia ville også skrive. Hun ville lage en **føljetong**, altså en fortelling som kommer i biter, en i hvert nummer. Den skulle handle om kartrommet, det låste rommet innerst i andre etasje som ingen hadde vært inne i på år og dag. Det første utkastet lød slik:`,
      { f: F.ark("Det var kjempeskummelt. Amalie gikk inn i kartrommet, og det var utrolig spennende. Plutselig hørte hun en veldig uhyggelig lyd! Hun ble kjemperedd.", { tittel: "Utkast 1", farge: "oransje" }) },
      `«Ble du redd?» spurte hun Sindre.

«Nei», sa han. «Men jeg ser at *hun* ble det.»

Der har du hele hemmeligheten. Et ord som *skummelt* forteller hva du skal føle. Det får deg ikke til å føle det. **Spenning er å vente på et svar.** Forfatteren planter et spørsmål i hodet ditt, og så lar hun deg vente.`,
      { tab: [["Grep", "Slik gjør du", "Hvorfor det virker"], ["utsettelse", "Gi leseren noe annet når svaret nesten er der", "hjernen slipper ikke spørsmålet"], ["tidspress", "La en klokke tikke", "leseren regner med"], ["korte setninger", "Punktum ofte, når det er farlig", "pusten blir kort når du leser"], ["sanser", "Lyd, lukt, noe mot huden", "leseren er i rommet, ikke utenfor"], ["frampek", "La leseren se noe før personen skjønner det", "leseren vil rope «snu!»"], ["cliffhanger", "Stopp midt i det verste", "du må lese neste nummer"]], t: "Verktøykassa for spenning" },
      { les: "Kartrommet, del 1", av: "Av Zofia. Utkast 4", tekst: `Klokka 14.02 gikk lyset.

Amalie sto med hånda på et rullet kart som var kaldere enn det burde være. Rommet hadde ingen vinduer. Det hadde hun sett på vei inn. Hun hadde også sett at døra ikke hadde håndtak på innsiden.

Reidar låser ti over to. Hver dag.

Hun talte. Støvet kilte i halsen. Et sted til venstre for henne dryppet det, langsomt, og hun kunne ikke huske at det var noen vask der.

Drypp.

Fem minutter igjen, sikkert. Kanskje fire. Hun fant veggen med fingertuppene og fulgte den: kart, kart, hylle, kart.

Drypp.

Så noe mykt. Det var varmt. Og det trakk seg unna.

*Fortsettelse i nr. 4*` },
      { f: klokke3, t: "Klokka i teksten. Leseren vet at tida går, og kan ikke gjøre noe med det." },
      { eks: "Hvordan lager Zofia spenning i «Kartrommet»? Finn tre grep.", los: ["Hvilke spørsmål sitter jeg med? *Rekker hun det? Hva er det som drypper? Hva var det varme?*", "Tidspresset: Lyset går 14.02, og Reidar låser 14.10. Jeg regner ut at hun har åtte minutter, uten at noen har bedt meg om det.", "Frampeket: Døra mangler håndtak på innsiden. Vi får vite det tidlig, helt rolig, og først etterpå skjønner vi hva det betyr.", "Sansene: kaldt kart, støv i halsen, drypp, noe mykt. Ingen av dem er synet, for det er mørkt. Og så kommer cliffhangeren i siste linje."] },
      `Hvor ble det av ordet *skummelt*? Det trengs ikke. Zofia bruker det ikke en eneste gang.

### Utsettelse er ikke å snakke seg bort

Det er forskjell på å la leseren vente og å kjede leseren. Når det drypper *drypp* mellom setningene, venter vi, men vi er fortsatt i rommet. Hadde Zofia brukt et avsnitt på hva Amalie hadde spist til lunsj, ville lufta ha gått ut. Regelen er at det du fyller ventetida med, må gjøre spørsmålet **større**.`,
      { feil: "Mange legger på mer og mer: blod, monstre, eksplosjoner og ordet *plutselig* fire ganger.", rett: "Det nære er ofte verst. En dør du lukket, som står på gløtt. En stol som er varm. Spenning kommer av at noe *ikke stemmer*, og at leseren oppdager det selv." },
      { gjor: "Skriv ti setninger der ei helt vanlig kaffekanne blir skummel. Du får ikke bruke ordene *skummel, uhyggelig, redd* eller *plutselig*. Les høyt for noen. Se på dem mens du leser, ikke på arket: Når slutter de å bevege seg?", navn: "Kaffekanna" }],
      oppg: [
        { grad: 1, sp: "Hvilket grep er det? a) *Toget går om seks minutter.* b) *Han la ikke merke til at gulvet var vått.* c) *Hun åpnet. Så bleknet hun. Fortsettelse følger.* d) *Det luktet brent.*", svar: "a) Tidspress. b) Frampek. c) Cliffhanger. d) Sanser." },
        { grad: 2, sp: "Skriv om til korte setninger, så pulsen stiger: *Hun løp ned trappa mens hun hørte at noen kom etter henne, og da hun kom til døra, viste det seg at den var låst.*", linjer: 3, svar: "For eksempel: *Hun løp. Ned. Skritt bak henne. Døra! Hun rev i den. Låst.*" },
        { grad: 3, sp: "Skriv om uten å bruke følelsesordet. Vis det med sanser og handling: a) Det var uhyggelig i kjelleren. b) Han var livredd for hunden.", linjer: 5, svar: "For eksempel: a) Pæra i kjelleren blunket. Det luktet jord, og et sted innerst tok noen en slurk av noe. b) Han sto helt stille og kjente hjertet slå i tennene." },
        { grad: 4, sp: "Skriv «Kartrommet, del 2» på høyst 120 ord. Gi svar på *ett* av spørsmålene fra del 1, still *ett* nytt, og slutt med en cliffhanger.", linjer: 9, svar: "For eksempel: Det varme var en katt, og katten hadde halsbånd. På halsbåndet sto det AMALIE. … Sjekk at du har ett svar, ett nytt spørsmål og en slutt som får noen til å si «nei!»." },
        { grad: 5, sp: "Hvor kommer spenningen fra i «Tre prikker»? Der er det verken mørke rom eller monstre. Bruk minst to fagord fra verktøykassa.", linjer: 6, svar: "For eksempel: Prikkene er *utsettelse*. De lover et svar og tar det tilbake. Dørene på bussen gir *tidspress*, for Jo må velge før de lukker seg. «Så stoppet de» er en *cliffhanger* som aldri får noen fortsettelse." }] },
    { navn: "Kommaet som ga hele klassen anmerkning", ferd: ["s7-komma-2"], antall: [1, 1, 2, 1, 1], inn: [
      `Onsdag sto det en lang rekke sinte elever fra 7B utenfor redaksjonen. I forrige nummer hadde Ospeløvet skrevet:`,
      { f: setn([["Elevene i 7B, som hadde glemt boka, fikk anmerkning.", ""]], 19), t: "Trykt i nr. 2" },
      `«Det var *tre stykker!*» ropte en av dem. «Her står det at alle hadde glemt boka!»

De hadde rett. To små komma hadde gitt tjuefem elever anmerkning. Vilde trodde først at de overdrev. Så forklarte Magnhild hvorfor.

### Komma etter en innskutt leddsetning

Du kan regelen for en leddsetning som står **først**: *Når kassa er full, tømmer vi den.* Komma der den slutter.

Leddsetningen kan også være **skutt inn** midt i setningen. Som regel begynner den med *som* og forteller om et substantiv. Da gjelder det samme: **komma der leddsetningen slutter**.`,
      { f: setn([["Teksten", ""], ["som lå i kassa", "ledd"], [",", "komma", "rod"], ["var fem ark lang.", ""]]), t: "Leddsetningen er skutt inn. Kommaet kommer når den er ferdig." },
      `Hvorfor trengs det? Fordi leseren må vite hvor sidesporet slutter og hovedsporet fortsetter. Uten kommaet kan du snuble: *Den som ler sist ler best.* To verb kolliderer. *Den som ler sist, ler best.* Der er det plass til å puste.

**Trikset:** Se etter to verb som nesten møtes. Kommaet skal stå mellom dem.

Noen ganger er ordet *som* usynlig: *Skoene (som) jeg kjøpte i går, er for små.* Kommaet skal være der likevel. Leddsetningen er der jo, selv om *som* har gått hjem.

### Ett komma eller to?

Nå kommer det som skjedde med 7B. Det finnes to slags som-setninger.`,
      { rad: [{ f: ark7(210, 128, Array.from({ length: 12 }, (_, i) => c7(24 + (i % 6) * 32, 26 + Math.floor(i / 6) * 34, 12, i < 3 ? ROD : "var(--kort)", `stroke="var(--ink)" stroke-width="2"`)).join("") + t7(105, 100, "Ett komma: velger ut noen", { s: 14 }) + t7(105, 119, "«de elevene som …»", { s: 13, v: 600 }), "Tolv ringer der bare tre er røde"), t: "Elevene i 7B som hadde glemt boka, fikk anmerkning." }, { f: ark7(210, 128, Array.from({ length: 12 }, (_, i) => c7(24 + (i % 6) * 32, 26 + Math.floor(i / 6) * 34, 12, ROD, `stroke="var(--ink)" stroke-width="2"`)).join("") + t7(105, 100, "To komma: gjelder alle", { s: 14 }) + t7(105, 119, "«og de hadde forresten …»", { s: 13, v: 600 }), "Tolv ringer der alle er røde"), t: "Elevene i 7B, som hadde glemt boka, fikk anmerkning." }] },
      { eks: "Skal det være ett eller to komma? *Vaktmesteren som heter Reidar låser døra.* (Skolen har bare én vaktmester.)", los: ["Finn leddsetningen: *som heter Reidar*. Den slutter foran verbet *låser*, så der skal det uansett være komma.", "Prøv å stryke den: *Vaktmesteren låser døra.* Vet vi fortsatt hvem det er? Ja, for det er bare én.", "Da er leddsetningen en *ekstra opplysning*, og den skal ha komma på begge sider.", "Svar: *Vaktmesteren, som heter Reidar, låser døra.* (Hadde skolen hatt tre vaktmestere, ville det vært ett komma, for da trengs navnet for å vite hvem.)"] },
      { feil: "Mange setter komma «der man puster»: *Den gamle grønne skrivemaskinen på loftet, virker ennå.*", rett: "Her er det ingen leddsetning, bare et langt subjekt. Da skal det ikke være noe komma mellom subjektet og verbalet. Puste får du gjøre når du vil." },
      { regel: `- Leddsetning først: komma etter den. *Da den kom, jublet vi.*
- Leddsetning midt inni: komma etter den. *Brevet som kom, var kort.*
- Bare en ekstra opplysning: komma på begge sider. *Brevet, som kom mandag, var kort.*
- Leddsetning sist: som regel ikke komma. *Vi jublet da den kom.*
- Langt subjekt uten leddsetning: ikke komma.`, navn: "Komma og leddsetninger" },
      `I nr. 3 trykte de en rettelse: *Tre elever i 7B hadde glemt boka. De andre tjueto hadde den med. Det var kommaet som glemte seg.* Å rette feil raskt og tydelig er en regel i alle ordentlige aviser. 7B klippet ut rettelsen og hengte den på døra.`,
      { f: uker7(14, 17, { 14: "tekst fra Ingen", 16: "tekst fra Ingen" }), t: "Yusuf har begynt på ei ny liste: ukene det har kommet tekster fra Ingen." }],
      oppg: [
        { grad: 1, sp: "Sett ett komma: a) Den som graver en grav for andre faller selv i den. b) Boka jeg fikk til jul er borte. c) At kassa var tom overrasket ingen.", svar: "a) … for andre, faller … b) … til jul, er … c) … var tom, overrasket …" },
        { grad: 2, sp: "Komma eller ikke? a) Den lange køen utenfor kiosken ble bare lengre. b) Køen som sto utenfor kiosken ble bare lengre. c) Ei jente med rød lue vant løpet.", svar: "a) Ikke komma. b) Komma etter *kiosken*. c) Ikke komma." },
        { grad: 3, sp: "Hva er forskjellen? a) *Broren min, som bor i Bergen, er kokk.* b) *Broren min som bor i Bergen, er kokk.* Hvor mange brødre har de to som skriver?", linjer: 3, svar: "a) Én bror. At han bor i Bergen, er en ekstra opplysning. b) Minst to. Leddsetningen forteller hvilken av dem." },
        { grad: 4, sp: "Sett inn alle komma som mangler: *Da vi åpnet kassa lå det et brev der. Brevet som var skrevet på maskin luktet støv. Den som hadde skrevet det kunne ikke være langt unna for konvolutten var ennå kald av regnet.*", linjer: 3, svar: "Da vi åpnet kassa, lå det et brev der. Brevet, som var skrevet på maskin, luktet støv. Den som hadde skrevet det, kunne ikke være langt unna, for konvolutten var ennå kald av regnet." },
        { grad: 5, sp: "Lag en setning som betyr to forskjellige ting med ett og med to komma. Tegn ringer for begge, slik som i figuren.", linjer: 4, svar: "For eksempel: *Hundene som bjeffet, fikk godbit.* (Bare de som bjeffet.) *Hundene, som bjeffet, fikk godbit.* (Alle bjeffet, og alle fikk.)" }] }],
  sam: ["En **novelle** har få personer, kort tid og én viktig hendelse, og den starter gjerne midt i.", "**Vendepunktet** er der noe forandrer seg. **Frampek** er hint. En **åpen slutt** lar leseren tenke videre.", "**Handlingen** er det som skjer. **Temaet** er det teksten egentlig handler om.", "**Spenning** er å vente på et svar: utsettelse, tidspress, korte setninger, sanser og cliffhanger.", "Sett **komma** der en innskutt leddsetning slutter. Er den bare en ekstra opplysning, skal den ha komma på begge sider."] };
BOKER["norsk-7"].mer = [...(BOKER["norsk-7"].mer || []), () => [kapittel2, kapittel3]];
}
