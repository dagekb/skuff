/* Norsk 9, kapittel 3: Forhøret (l9-drama, l9-ironi, l9-unge). Romanutdrag 3 som dramatekst, slutten av «Et dukkehjem» (Henrik Ibsens skrifter, UiO), et kåseri av Noah og tre stemmer om å være ung. */
{
const { nn, r9, c9, p9, t9, ark9, aapner9, merk9, setn9, boks9, manus9, chat9, ROM3, ROD9, BLA9, GRO9, OKR9, GRA9, LIL9, SV9, ARK9 } = BOKER["norsk-9"].v;
nn("Nei. Han var ikkje limt att.");
const MORMOR = `Mormor er en av de 41 som følger nettavisa mi. Hun er også den eneste jeg kjenner som sender meldinger uten å ha oppdaget at det er gratis.

HAR FISK, skrev hun i forrige uke.

Jeg er vokst opp på nettet og har lært å være kritisk til kilder, så jeg stilte de vanlige spørsmålene. Hvem har fisk? Hvorfor forteller hun det? Hva er det meningen at jeg skal gjøre med fisken?

KOM, skrev hun.

Jeg kom. Det var ikke noe fisk. Det hadde det vært på mandag, men da hadde jeg ikke svart. «Jeg skrev jo HAR», sa mormor. «Jeg skrev ikke FÅR.»

Slik har det vært siden hun fikk telefon. Jeg har mottatt DØD (det gjaldt batteriet), BEGRAVELSE LØRDAG TA MED KAKE (det gjaldt en hamster, men kaka måtte være ordentlig) og JA. Jeg hadde ikke spurt om noe.

Min egen generasjon har løst problemet. Vi skriver så mye at ingen trenger å lure. Når jeg skal fortelle en venn at jeg kommer, sender jeg elleve meldinger. I den første står det at jeg kommer. I de neste står det at jeg kommer snart, at jeg nesten er der, et bilde av en hund, at jeg er der, at jeg mener den *andre* inngangen, og hvor er du. Hunden var fin.

Så hvem av oss er det som kaster bort tida? Jeg regnet på det. Mormors meldinger er på 1,8 ord i snitt. Mine er på 64, hvis vi teller hunden som ett.

I går skrev jeg en lang melding til henne om skolen, rettssaken og hvordan det går med meg. Jeg la til seks små ansikter, så hun skulle skjønne hvordan hun skulle ta det.

Hun svarte etter et kvarter.

GODT SVART, skrev hun. KOM. HAR FISK.

Denne gangen hadde hun det.`;
const DEUNGE = `I dag sto jeg i avisa. Ikke navnet mitt. Det sto «de unge».

De unge leser ikke lenger. De unge sover for lite. De unge er mer ensomme enn før, og de unge er mye skikkeligere enn foreldrene var, og det er visst også et problem. Alt dette hadde jeg gjort før frokost.

Jeg leste saken på bussen. Ved siden av meg satt Tiril og pugget replikker. Foran oss sov en fra 10A med åpen munn, for han hadde vært på fjøset til halv elleve. En jente jeg ikke kjenner, broderte. Hun hadde navnet på et band på det ene ermet og var i gang med det andre.

Så gikk en mann av, og han snudde seg i døra og sa til sjåføren: «Tenk, det var så stille i dag. Ungdommen nå til dags sitter bare og ser ned.»

Hun med broderiet så opp. «Hva var det han sa?» spurte hun.

«Han skrev om oss», sa jeg.`;
const SAMTALE = [
  ["", "Et klasserom etter skoletid. Tre stoler er for små. LÆREREN har en perm. FAR har fortsatt jakka på. ADRIAN, 15 år, sitter mellom dem."],
  ["LÆREREN", "Så hyggelig at dere kunne komme. Da skal vi snakke litt om hvordan Adrian har det."],
  ["FAR", "Han har det fint."],
  ["LÆREREN", "Ja, det inntrykket har jeg også. (blar) Han er en rolig gutt."],
  ["FAR", "Det har han alltid vært."],
  ["", "Adrian åpner munnen. Læreren finner arket."],
  ["LÆREREN", "Han kunne kanskje delta litt mer muntlig."],
  ["FAR", "Ja, det sier vi hjemme også. Vi får ikke et ord ut av ham."],
  ["ADRIAN", "Jeg …"],
  ["FAR", "Bare vent litt nå, Adrian, så læreren får snakke ferdig."],
  ["LÆREREN", "Er det noe du selv vil si, Adrian?"],
  ["", "Begge ser på ham. Det er første gang. Klokka på veggen tikker."],
  ["ADRIAN", "Nei."],
  ["LÆREREN", "(skriver) Der ser vi."]
];
// Tre stillinger rundt samme replikk
const mann9 = (x, arm, hode, navn) => `<g transform="translate(${x} 0)">${c9(0, 54 + hode, 21, "#c99a6b", `stroke="${SV9}" stroke-width="2.4"`)}${p9("M-30 172V112Q-30 84 0 84T30 112V172Z", BLA9, SV9, 2.4)}${arm}${t9(0, 204, navn, { s: 18 })}</g>`;
const tonefall = () => ark9(640, 214, mann9(110, p9("M28 104Q62 96 74 66", "none", BLA9, 15), -4, "lettet") + mann9(320, p9("M-28 108Q0 140 30 116", "none", "#1f4a6d", 15) + p9("M28 108Q0 146 -30 120", "none", "#1f4a6d", 15), 0, "sint") + mann9(530, p9("M28 112L40 168", "none", "#1f4a6d", 15) + p9("M-28 112L-40 168", "none", "#1f4a6d", 15), 9, "redd"), "Tre personer sier det samme. Den første løfter en arm, den andre har armene i kors, den tredje lar armene henge og ser ned.", 520);

const vetmer = () => ark9(640, 250, r9(20, 10, 600, 230, `color-mix(in srgb,${OKR9} 14%,var(--kort))`, 12, `stroke="${OKR9}" stroke-width="2.6"`) + t9(44, 46, "Det publikum vet", { s: 21, a: "start", v: 700 }) + t9(44, 74, "Brevet ligger under duken.", { s: 18, a: "start", v: 500 })
  + r9(44, 100, 270, 116, `color-mix(in srgb,${BLA9} 20%,var(--kort))`, 10, `stroke="${BLA9}" stroke-width="2.6"`) + t9(179, 140, "Det personen vet", { s: 20, v: 700 }) + t9(179, 170, "Bordet er dekket.", { s: 18, v: 500 })
  + p9("M330 158H372M360 147L373 158L360 169", "none", ROD9, 3) + t9(388, 128, "Avstanden mellom", { s: 19, a: "start" }) + t9(388, 154, "de to er ironien.", { s: 19, a: "start" }) + t9(388, 190, "«Her er alt i orden.»", { s: 19, a: "start", v: 500, kurs: true }), "Dramatisk ironi: Publikum vet at brevet ligger under duken. Personen vet bare at bordet er dekket og sier: Her er alt i orden. Avstanden mellom de to er ironien.", 480);
BOKER["norsk-9"].mer = [...(BOKER["norsk-9"].mer || []), () => [{ navn: "Forhøret", f: aapner9(3), laer: ["å lese det som skjer mellom replikkene i en dramatekst", "å skrive en scene der personene ikke sier alt de mener", "å kjenne igjen ironi, over- og underdrivelse og dramatisk ironi", "å undersøke hvordan tekster fra ulike tider framstiller det å være ung"],
  inn: [`Den tredje torsdagen var pultene flyttet til veggen. På gulvet sto det én stol. Ett kapittel i *Seks ord* er skrevet som et skuespill, og Peder forklarer hvorfor med én setning: «Jeg husker det som noe andre holdt på med.»

Elleve dager før forhøret hadde brevet fra Edvard kommet. Da Hanna leste det, forsto hun at hun skulle ha reist. Edvard klaget til Telegrafverket, og en inspektør tok skipet ut til øya. Samir er inspektøren. Tiril er Alma. Birk er Peder. Sunniva leser Hanna, for i romanen er replikkene til Hanna på nynorsk, og ingen andre får dem til uten å fnise.`,
    { f: manus9(ROM3, { b: 600, slutt: 9 }) },
    { f: manus9(ROM3, { b: 600, start: 9 }), t: "«Seks ord», kapitlet «Forhøret»." },
    `Da Tiril reiste seg, var det helt stille en stund. «Han spør om kommaet», sa Linh. «Og hun svarer på noe annet.»

«Hun svarte ikke», sa Ylva.

«Nei», sa Linh. «Det var det jeg skrev.»`],
  del: [
    { navn: "Mellom replikkene", ferd: ["l9-drama"], km: "KM14193 KM14194", inn: [
      `En dramatekst er ikke en ferdig tekst. Den er en oppskrift på noe som skal skje på en scene. Derfor mangler det vanligste hjelpemiddelet du har når du leser en roman: Det finnes ingen forteller som sier «hun ble redd». Alt må sies eller vises.

Det gir teksten et eget utseende og noen egne ord:`,
      { tab: [["Ord", "Betyr", "I forhøret"], ["replikk", "det en person sier", "ALMA: Hvert ord."], ["sceneanvisning", "det som står om sted, bevegelse og tone, ofte i kursiv eller parentes", "*Peder ser ned på støvlene sine.*"], ["dialog", "at to eller flere snakker sammen", "hele utspørringen"], ["monolog", "at én person snakker lenge, til publikum eller seg selv", "finnes ikke her"], ["konflikt", "noen vil noe, og noe står i veien", "Rieber vil ha et svar. Han får det ikke."]] },
      `### Les sceneanvisningene

Mange hopper over dem. Men de er de eneste stedene der forfatteren snakker rett til deg. «Alma ser på blanketten. Så ser hun mot benken. Peder ser ned på støvlene sine.» Tre bevegelser, og ingen sier et ord. En regissør ville brukt en halv time på den linja: Hvor lenge ser hun? Hvem ser hun på? Det sitter to på benken.

### Den samme replikken, tre ganger

Si «Da var den vel det» høyt på tre måter: lettet, sint og redd. Det er den samme replikken, og det blir tre forskjellige Alma. Skuespillere prøver seg fram slik. En leser kan gjøre det samme inni hodet, og så spørre hvilken av dem som passer med resten av teksten.`,
      { f: tonefall(), t: "Kroppen avgjør hva replikken betyr." },
      `### Hvem vil hva?

Et drama bygges rundt en **konflikt**. Den kan stå mellom to personer, mellom en person og samfunnet, eller inne i én person. I forhøret er det to på en gang. Den ytre er lett å se: Rieber spør, Alma svarer kort. Den indre må du finne ut av selv. Hun kunne ha sagt «det var et uhell» og sluppet unna med en advarsel. Hvorfor gjør hun det ikke?

Se på mønsteret i svarene hennes:`,
      { tab: [["Rieber spør", "Alma svarer", "Hva svarer hun på?"], ["Hvem har skrevet denne?", "Jeg.", "det han spurte om"], ["Hvert ord?", "Hvert ord.", "det han spurte om"], ["Kan De forklare det?", "Skriv at det var jeg som hadde vakt.", "noe annet"], ["Frøken Voll? (Var den limt?)", "Jeg limer alltid.", "hva hun pleier å gjøre"]] },
      { eks: "Den mest berømte døra i norsk teater står i «Et dukkehjem» av Henrik Ibsen fra 1879. Nora har bestemt seg for å forlate mann og barn. Hun har sagt at det bare er «det vidunderligste» som kan få henne tilbake, og hun har gått ut. Les slutten slik Ibsen skrev den, og forklar hva som skjer mellom replikk og sceneanvisning.\n\nHELMER *(ser sig om og rejser sig)* Tomt. Hun er her ikke mere. *(et håb skyder op i ham)* Det vidunderligste –?!\n*(Nedefra høres drønnet af en port, som slåes ilås.)*", los: ["**Replikken** er et håp. Helmer gjentar det Nora sa, og både tankestreken, spørsmålstegnet og utropstegnet viser at han griper etter det.", "**Sceneanvisningen** svarer ham. Ingen *sier* nei. Det er en port som sier det.", "**Lyden kommer nedefra**, altså utenfor det vi kan se. Nora er ikke lenger på scenen, og hun er ikke lenger i huset.", "**Rekkefølgen er alt.** Kom drønnet først, ville det bare vært trist. Nå kommer det rett etter håpet, og det siste ordet i stykket er ikke et ord."] },
      `Det tok ikke lang tid før folk kranglet om den slutten. Mange mente at en mor ikke kunne gå fra barna sine. For den tyske scenen skrev Ibsen selv en annen slutt, der Nora blir, for å hindre at andre gjorde det for ham. Han likte den ikke. En dramatekst kan altså endres av dem som setter den opp, og det er en av grunnene til at det samme stykket kan spilles på nytt i hundre og femti år.

### Når du skriver selv

Den vanligste feilen i elevdrama er at personene forteller hverandre ting de begge vet, fordi publikum skal få vite det:`,
      { f: merk9(`ANNA: Hei, Mats. Som du vet, skal jeg flytte til Bodø i morgen fordi moren min har fått ny jobb. [1]
MATS: Ja, og jeg er veldig lei meg, for du har vært bestevennen min siden første klasse. [2]
ANNA: Jeg er også lei meg.`, ["Mats vet det. Hvem snakker hun til?", "Sier rett ut hva han føler. Da er det ingenting igjen til skuespilleren eller publikum."], { tittel: "Første utkast" }) },
      { f: merk9(`*Et rom med esker. Anna teiper. Mats sitter på madrassen, som ikke har sengetøy.*

ANNA: Vil du ha den? *(holder opp en basketball uten luft)*
MATS: Den er jo din. [1]
ANNA: Jeg vet det. Vil du ha den?
MATS: Hvor lang tid tar det til Bodø? [2]
ANNA: Det spørs hvordan man reiser.
MATS *(tar ballen)*: Den trenger bare pumpe. [3]`, ["Han svarer på noe annet enn det hun egentlig spør om.", "Nå vet publikum at hun skal flytte, og hvor. Ingen har forklart det.", "Replikken kan bety mer enn ball. Eskene og madrassen har gjort resten."], { tittel: "Andre utkast" }), t: "Den samme situasjonen. I det andre utkastet må publikum gjøre en jobb." },
      { regel: "- Skriv navnet med store bokstaver, så replikken.\n- Sceneanvisninger er korte, i presens, og sier det man kan **se eller høre**.\n- La personene ville noe, og la noe stå i veien.\n- Ingen forteller andre det de alt vet.\n- Les høyt med to stemmer. Det som er vanskelig å si, er feil skrevet.", navn: "Slik skriver du drama" },
      { feil: "PEDER (tenker at han håper ingen spør mer): Jeg var ikke innom noen.", rett: "PEDER (gnir den ene støvelen mot den andre): Jeg var ikke innom noen.\n\nPublikum kan ikke se hva noen tenker. De kan se en fot." }
    ], oppg: [
      { grad: 1, sp: "Replikk eller sceneanvisning?\na) *Det drypper fra taket og ned i en bøtte.*\nb) RIEBER: Skipet sørover gikk fredag.\nc) *Hanna reiser seg og går ut.*", svar: "a) Sceneanvisning. b) Replikk. c) Sceneanvisning." },
      { grad: 2, sp: "Hvorfor står det at det drypper fra taket, og at døra blir stående åpen til slutt? Velg den ene, og forklar hva den gjør for stemningen.", svar: "Dryppet får oss til å høre hvor stille det er: Ingen vil si noe. Den åpne døra viser at ingen orker å bevege seg etter at Hanna gikk, eller at noe ikke kan lukkes igjen. Begge er lyder og bilder i stedet for forklaringer." },
      { grad: 3, sp: "Spill «Hva sa De til frøken Lind?» «Ingenting.» på tre måter. Skriv en sceneanvisning til hver av dem, uten å bruke ord for følelser.", svar: "For eksempel: *(retter seg opp)* Ingenting. *(så lavt at skriveren må spørre om igjen)* Ingenting. *(ser på Hanna for første gang)* Ingenting. Hver av dem gir en ny Alma: stolt, skamfull eller angrende." },
      { grad: 4, sp: "Finn alle stedene i forhøret der noen svarer på et annet spørsmål enn det de får. Sett dem i en tabell slik som i kapitlet: spørsmål, svar, hva hen svarer på. Du skal finne minst tre, og de er ikke alle hos Alma.", svar: "Alma: «Skriv at det var jeg som hadde vakt» (hvem som hadde vakt, ikke hvem som satte kommaet). Alma: «Jeg limer alltid» (hva hun pleier). Alma: «Da var den vel det» (sier seg enig uten å forklare). Peder: «Jeg var ikke innom noen» (om han besøkte noen, ikke om han gikk rett dit). Peder: «Det er ikke lov å lese andres telegrammer» (hva som er lov, ikke hva han gjorde)." },
      { grad: 5, sp: "Skriv en scene på én til to sider med to eller tre personer. Én av dem har gjort noe hen ikke vil si høyt, og en av de andre er i ferd med å skjønne det. Bruk minst fire sceneanvisninger og minst ett svar på feil spørsmål. Spill den med noen, og skriv om det stedet som ikke virket.", svar: "Vurder med listen: Vil personene noe? Forteller de hverandre ting de alt vet? Kan publikum se det som står i parentesene? En god scene slutter gjerne litt før alt er sagt." }
    ], antall: [1, 1, 0, 1, 0] },
    { navn: "Når ordene sier noe annet", ferd: ["l9-ironi"], km: "KM14192 KM14193", inn: [
      `«Der hører De», sier Rieber fornøyd. «En pålitelig gutt.» Birk leste det uten å fortrekke en mine, og halve klassen lo. Rieber mener hvert ord. Men vi har lest side 32, og vi vet at Peder har åpnet og lest et telegram før. Vi vet altså noe Rieber ikke vet.

Det er en egen form for ironi, og den kommer vi tilbake til. Først den vanlige.

### Ironi

**Ironi** er å si noe annet enn det man mener, ofte det motsatte, på en slik måte at den andre skal *forstå* det. Når søsteren din ser rommet ditt og sier «Så hyggelig at du har ryddet», er det ikke løgn. En løgner vil bli trodd. En som er ironisk, vil bli gjennomskuet.

Du kjenner igjen ironi på et **brudd**: Det som blir sagt, passer ikke med det som er sant. Jo større brudd, jo tydeligere ironi.`,
      { tab: [["Grep", "Hva det er", "Eksempel"], ["ironi", "å si noe annet enn man mener", "Regnet høljer. «Sommeren er kommet.»"], ["sarkasme", "ironi som er ment å såre", "«Bra jobba. Selv hunden hadde gjettet det.»"], ["overdrivelse", "å gjøre noe altfor stort", "«Jeg har ventet i hundre år.»"], ["underdrivelse", "å gjøre noe altfor lite", "«Det var en smule vind», om orkanen."], ["ordspill", "å utnytte at et ord har to betydninger", "Typografen hadde et *satt* liv."], ["satire", "humor som angriper noe i samfunnet", "en parodi på en politiker eller en reklame"]] },
      `### Vanskelig å se i skrift

Når noen snakker, har du ansiktet og tonefallet. I skrift har du bare ordene og det du vet fra før. Derfor blir ironi så ofte misforstått på nettet. Den som leser, ser setningen uten å se deg.`,
      { f: chat9([["Tiril", "da har jeg øvd på replikkene i fire timer"], ["Samir", "wow, for et liv du har", 1], ["Tiril", "ok"], ["Samir", "nei jeg mente det. fire timer er sykt bra", 1], ["Tiril", "punktum hadde hjulpet"], ["Samir", "punktum hadde vært verre", 1]]), t: "Ingen av dem løy, og ingen av dem var ironiske. Likevel gikk det galt." },
      `Skal du skrive ironisk, må bruddet være så tydelig at leseren kan se det uten hjelp. Er du usikker på om det holder, er svaret som regel nei.

### Kåseriet

En sjanger som lever av ironi, er **kåseriet**. Det er en kort, personlig og lett tekst i avis, radio eller på en scene, og den ser ut til å handle om noe hverdagslig. Kåsøren overdriver, gjør narr av seg selv og snakker rett til leseren. Som regel ligger det noe alvorlig under. Noah skrev dette til nettavisa si:`,
      { les: "Mormor betaler for ordene", av: "Kåseri av Noah", tekst: MORMOR },
      { f: merk9(`Jeg er vokst opp på nettet og har lært å være kritisk til kilder, så jeg stilte de vanlige spørsmålene. Hvem har fisk? Hvorfor forteller hun det? [1]

BEGRAVELSE LØRDAG TA MED KAKE (det gjaldt en hamster, men kaka måtte være ordentlig) [2]

Mormors meldinger er på 1,8 ord i snitt. Mine er på 64, hvis vi teller hunden som ett. [3]`, ["Han bruker skolens store verktøy på en fisk. Det er **overdrivelse**, og den han gjør narr av, er seg selv.", "Et **brudd**: Vi venter sorg og får en hamster. Så følger en **underdrivelse** om kaka.", "Falsk nøyaktighet. Tall med desimaler gjør tøv morsommere."]), t: "Tre steder der humoren blir laget." },
      `Under overflaten handler kåseriet om noe annet: at den som skriver minst, kanskje er den som sier mest, og at mormor vil ha besøk. Det står ikke. Siste setning får deg til å tenke det selv.

### Dramatisk ironi

Så tilbake til Rieber. Når publikum vet noe som personen på scenen ikke vet, heter det **dramatisk ironi**. Den som går i mørket, vet ikke at det ligger en rake på plenen. Det vet vi. Da blir helt vanlige replikker morsomme, eller uhyggelige. «En pålitelig gutt» er begge deler, for vi vet ikke om det er viktig at han tar feil.`,
      { eks: "Finn grepet: «Kommunen har lagt en ny og grundig plan for sykkelstien. Den er på 140 sider. Stien er på 90 meter.»", los: ["**Er noe sagt som ikke er sant?** Nei. Alle tre setningene kan være helt korrekte.", "**Hvor er bruddet?** Mellom 140 sider og 90 meter. De to tallene står ved siden av hverandre uten kommentar.", "**Hva mener skribenten?** At planen er latterlig stor i forhold til stien. Ordet *grundig* er rosende, men her er det ironisk.", "**Hvilket grep?** Ironi, laget med kontrast. Siden den angriper noe i samfunnet, er det også satire.", "**Legg merke til** at skribenten ikke skriver «dette er jo latterlig». Da hadde det ikke vært det."] },
      { feil: "Ironi er det samme som å lyve.", rett: "En løgn skal ikke oppdages. Ironi skal det.\n\nBlir ironien *ikke* oppdaget, er den mislykket, og da kan resultatet ligne på en løgn. Det er skribentens ansvar, ikke leserens." },
      { regel: "Slik avslører du ironi i en tekst:\n1. Hva står det?\n2. Hva vet jeg om saken?\n3. Passer de to sammen? Hvis ikke: Er bruddet med vilje?\n4. Hvem eller hva blir gjort narr av? (Ofte er det skribenten selv.)", navn: "Husk" },
      { tenk: "Peder er den som forteller, og han har selv tatt med replikken «En pålitelig gutt». Hvem er det han gjør narr av, over sytti år gammel?", svar: "Rieber, som lot seg lure av et svar som ikke var et svar. Men også seg selv: Han vet at han ikke var så pålitelig, og han lar leseren få vite det. En forteller som gjør det, kan virke mer ærlig. Han kan også ønske å virke mer ærlig." }
    ], oppg: [
      { grad: 1, sp: "Hvilket grep er dette?\na) «Jeg er så sulten at jeg kunne spist pulten.»\nb) «Han ble litt våt», om en som falt i elva.\nc) Bussen er førti minutter forsinket. «Så presise de er», sier hun.", svar: "a) Overdrivelse. b) Underdrivelse. c) Ironi." },
      { grad: 2, sp: "Forklar bruddet i den ironiske setningen: «Det var så stille på biblioteket at jeg bare hørte tre samtaler, to filmer og en borremaskin.»", svar: "*Stille* passer ikke med tre samtaler, to filmer og en borremaskin. Skribenten mener at det var svært bråkete, og *bare* forsterker det." },
      { grad: 3, sp: "Skriv en melding på to linjer som kan leses både som ros og som sarkasme. Skriv den så om, slik at ingen kan misforstå. Hva måtte du endre?", svar: "For eksempel: «Imponerende at du rakk det.» (Er det ros, eller er mottakeren alltid for sen?) Om igjen: «Imponerende at du rakk det, for det var jo dobbelt så mye som vi andre fikk.» Det som hjelper, er en grunn som viser hva du mener." },
      { grad: 4, sp: "Finn dramatisk ironi i en film, en serie eller en bok du kjenner. Forklar hva publikum vet, hva personen ikke vet, og hvilken replikk som får en ny mening på grunn av det.", svar: "Svaret må ha alle tre delene. Et eksempel er eventyret om Rødhette: Leseren vet at det er ulven som ligger i senga. Rødhette vet det ikke. Da blir «Så store øyne du har, bestemor» skummelt i stedet for høflig." },
      { grad: 5, sp: "Skriv et kåseri på 300–400 ord om noe helt hverdagslig (en brødrister, en gruppechat, en søskenflokk i en bil). Gjør mest narr av deg selv. Bruk overdrivelse, minst ett brudd og et sted med falsk nøyaktighet. Det skal ligge noe alvorlig under, og det skal du *ikke* forklare.", svar: "Et godt kåseri begynner midt i noe, har én gjennomgående ting (som fisken) og kommer tilbake til den i slutten. Test: La noen lese det og si hva det egentlig handler om. Treffer de, uten at du har skrevet det, har du klart det." }
    ], antall: [1, 0, 1, 1, 1] },
    { navn: "Tolv år, og femten", ferd: ["l9-unge"], km: "KM14198 KM14197", inn: [
      `Peder er tolv år og går ute i storm klokka ti om kvelden. Han får betalt for det. Ylva mente at det var nok til å tiltale Telegrafverket også. «Da var det vanlig», sa Samir. Begge har rett, og her begynner en ny måte å lese på: Hva sier en tekst om det å være ung, og hvem er det som sier det?

### Hvem forteller?

Tekster om unge er sjelden skrevet av unge. Spør derfor alltid hvem som har ordet:`,
      { tab: [["Forteller", "Kan gi deg", "Kan mangle"], ["en på femten", "slik det kjennes akkurat nå", "avstand. Hvordan gikk det?"], ["en voksen som husker", "sammenhengen, og det han skjønte først senere", "det han har glemt, eller ikke vil fortelle"], ["en voksen som ser utenfra", "mange unge på en gang, gjerne med tall", "hvordan det er å være en av dem"]] },
      `Peder er nummer to. Han var tolv da det hendte, og han er over sytti når han forteller. Det du leser, er altså ikke et barn i 1911, men en gammel manns minne om et barn i 1911, skrevet av en forfatter i 1974, og lest av deg. Fire tider ligger oppå hverandre.

### En skoletime i 1883

Alexander Kielland gikk selv på latinskole i Stavanger og likte det dårlig. I 1883 ga han ut romanen *Gift*. Den begynner i en geografitime en varm augustdag. Adjunkten, altså læreren, hører dem som sitter nederst i klassen, fordi alle må få en karakter en gang i måneden. Teksten står her slik den ble trykt:`,
      { les: "Fra «Gift»", av: "Alexander L. Kielland, 1883", tekst: `Mod Sædvane havde han læst lidt idag – den lange Tolleiv; det var Byer i Belgien; han havde læst to Gange over hjemme og en Gang paa Skolen.

Men denne Stilhed mellem hver Gang Adjunkten sagde: «flere Byer», de meget usikre Erindringer om disse belgiske Byer, naar Bryssel var nævnt, og det usædvanlige for ham i at svare, – alt dette lukkede Munden paa ham, skjønt han vidste med Bestemthed ialfald en By til, – han sad og sagde Navnet inde i sig; men han turde ikke aabne Munden; kanske var det alligevel splittergalt og som sædvanligt til almindelig Latter; det var bedst at tie.` },
      `Les den en gang til, langsomt. Substantivene har stor bokstav, *aa* er *å*, og *vidste* er *visste*. En side senere sier Tolleiv likevel navnet på byen. Læreren retter uttalen, ser ned i boka og sier at den byen «kommer ikke endnu». Etter det svarer Tolleiv ikke mer.`,
      { eks: "Hva sier utdraget om det å være ung? Bruk to spørsmål: Hva er annerledes enn i dag, og hva er likt?", los: ["**Hvem forteller?** En voksen forfatter i tredjeperson. Men synsvinkelen er hos Tolleiv: Vi får vite hva han tenker, ikke hva læreren tenker.", "**Hva er annerledes?** Elevene skulle lære byer utenat, bare gutter gikk der, og læreren kunne slå. Det siste ble forbudt senere: i 1936 i folkeskolen.", "**Hva er likt?** Å kunne svaret og ikke tørre å si det. Du trenger ikke vite hva en adjunkt er for å kjenne igjen det.", "**Hva vil teksten?** Kielland skriver «som sædvanligt til almindelig Latter». Ordet *sædvanligt* viser at dette skjer hver gang. Han kritiserer skolen, ikke eleven.", "**Konklusjon:** Teksten framstiller den unge som en som *ville*, og skolen som det som stoppet ham."] },
      `### Døm først når du vet hva som var vanlig

Lover forteller en del om hva folk regnet som rimelig. Fra 1892 var det forbudt for barn under tolv år å arbeide i fabrikk i Norge. Det betyr to ting: at noen gjorde det før, og at en på tolv fortsatt kunne. Da industrien ble talt opp i 1909, var over 9500 av arbeiderne 18 år eller yngre. Folkeskolen var sjuårig, så en på fjorten var ferdig med skolen og regnet som halvvoksen.

Peder som telegrafbud er altså ikke et sjokk for leserne på øya. Han kan være det for deg. Begge deler er nyttig å vite når du skal skrive om teksten. Du spør både «hva tenkte de den gangen?» og «hva tenker jeg?», og du holder de to svarene fra hverandre.`,
      { visste: "Ordet *tenåring* er ungt på norsk. Det er laget etter mønster av det engelske {en:teenager}, der *teen* er slutten på tallene fra 13 til 19. På norsk slutter de samme tallene på *-ten*, så det passet bra. Før det sa man for eksempel *halvvoksen*, *ungdom* eller *konfirmant*." },
      `### «De unge»

Linh skrev denne teksten etter en busstur i januar. Den handler om hvordan unge blir skrevet om nå.`,
      { les: "De unge", av: "Linh, 9B", tekst: DEUNGE },
      `Avisa i teksten har kanskje helt rette tall. Problemet er hva som skjer med tallene på veien. «41 prosent av jentene i 10. trinn svarte at …» blir til «jentene sliter», og det blir til «de unge i dag». En **generalisering** gjør noen til alle. Mannen på bussen gjør det samme på egen hånd: Han så ett blikk ned og sluttet at de ikke gjorde noe.

Slik kan du kontrollere et utsagn om unge:

1. **Hvem er spurt?** Hvor mange, hvor gamle, hvor og når?
2. **Hva ble de spurt om?** «Er du av og til ensom?» og «Er du ensom?» gir ulike svar.
3. **Hva er sammenligningen?** Mer enn hva? Enn i fjor, enn i 1990, enn voksne?
4. **Hvem har nytte av at det høres ille ut?**

Den store undersøkelsen om ungdom i Norge heter *Ungdata*. Det kommer en ny nasjonal rapport hvert år, og den kan du lese selv. Les hva spørsmålene var før du leser overskriftene om den.`,
      { feil: "Teksten viser at unge i 1883 var redde for å svare på skolen.", rett: "Teksten viser *én* gutt i en roman som er redd for å svare, og en forfatter som mener at skolen har skylda.\n\nÉn tekst gir én stemme. Vil du si noe om alle, trenger du flere kilder, og helst noen som ikke er romaner." },
      { regel: "Når du sammenligner to tekster om å være ung:\n- Hvem forteller, og når?\n- Hva var vanlig den gangen?\n- Hva er **annerledes**, og hva er **likt**?\n- Hva mener teksten om de unge: Er de helter, ofre, problemer eller vanlige folk?\n- Vis steder i begge tekstene.", navn: "Å sammenligne" },
      { snakk: "Skriv ned tre ting voksne ofte sier om «de unge». Hvilke av dem stemmer på deg? Hvilke stemmer på en voksen du kjenner?" }
    ], oppg: [
      { grad: 1, sp: "Hvem er fortelleren: en ung, en voksen som husker, eller en voksen som ser utenfra?\na) «Rapporten viser at 15-åringer sover kortere på hverdager enn i helger.»\nb) «I dag byttet hun plass, og jeg later som jeg leser.»\nc) «Det var først mange år senere jeg forsto hvorfor hun gråt.»", svar: "a) En voksen som ser utenfra. b) En ung. c) En voksen som husker." },
      { grad: 2, sp: "Skriv utdraget fra *Gift* om til moderne bokmål. Del gjerne den lange setningen i flere.", svar: "For eksempel: «Mot sedvane hadde han lest litt i dag, den lange Tolleiv. Det var byer i Belgia. Han hadde lest over to ganger hjemme og én gang på skolen. Men stillheten hver gang adjunkten sa ‘flere byer’, de usikre minnene om disse belgiske byene når Brussel var nevnt, og det uvante i å svare: Alt dette lukket munnen på ham. Han visste sikkert i hvert fall én by til. Han satt og sa navnet inni seg, men han torde ikke å åpne munnen. Kanskje var det helt galt likevel, og så ville alle le, som vanlig. Det var best å tie.»" },
      { grad: 3, sp: "Hvordan framstilles de unge i Linhs tekst, og hvordan framstilles de av mannen i døra? Finn to detaljer fra bussen som svarer på det han sier.", svar: "Linh viser enkeltmennesker med hver sin grunn: Tiril pugger replikker, en fra 10A sover fordi han har jobbet på fjøset, og en broderer. Mannen ser en gruppe som «bare ser ned». Broderiet er morsomt fordi hun faktisk så ned: Hun laget noe." },
      { grad: 4, sp: "Sammenlign Tolleiv og Peder. Begge tier på et sted der de blir spurt av en voksen. Hva er likt i situasjonen, hva er ulikt, og hva gjør forfatterne for at vi skal forstå dem? 150–200 ord.", svar: "Likt: En voksen med makt spør, andre hører på, og gutten svarer ikke. Ulikt: Tolleiv vet et svar som han ikke tør å si. Hos Peder får vi vite at han svarte på noe annet, men ikke hvorfor. Kielland lar oss høre tankene til Tolleiv. I forhøret finnes det ingen tanker, bare støvler. En god besvarelse viser til begge tekstene og bruker ord som *framstiller* og *synsvinkel*." },
      { grad: 5, sp: "Intervju en som er minst femti år eldre enn deg, om én helt vanlig dag da hen var femten. Skriv så en tekst på 300 ord om den dagen, sett innenfra, uten å pynte på den. Slutt med et kort avsnitt i eget navn: Hva i historien tror du er blitt til etterpå, i minnet?", svar: "Et godt svar har konkrete ting (hva hen spiste, hva som luktet, hva det kostet), en tydelig synsvinkel og et sluttavsnitt som ikke avslører noen, men tenker over hva minner gjør. Spør om lov før du viser teksten til andre." }
    ], antall: [1, 1, 0, 1, 1] },
    { navn: "Test deg selv", km: "KM14193 KM14192 KM14198", inn: [
      `Samir var lei av å spille inspektør og skrev sin egen scene. Den tar halvannet minutt å spille. Les den først stille. Les den så høyt med to andre. Den tredje, han som scenen handler om, har nesten ingen replikker, og det er den vanskeligste rollen.`,
      { f: manus9(SAMTALE, { b: 600, slutt: 10 }) },
      { f: manus9(SAMTALE, { b: 600, start: 10 }), t: "«Utviklingssamtale». Scene av Samir, 9B." },
      `### Slik kan du svare på en dramatekst

Begynn med det enkle: Hvem er til stede, hvor er de, og hva vil hver av dem? Læreren vil ha en hyggelig samtale. Far vil være enig med læreren. Hva vil Adrian? Det får vi ikke vite, og det er nettopp det scenen handler om, fra første til siste replikk.

Så ser du etter det publikum vet, men som personene ikke vet. Her er det mye. De voksne er enige om at han er stille, mens vi ser hvem som gjør ham stille.

Til slutt spør du hva scenen sier om noe større. Pass på å ikke gjøre den til et bevis for at «voksne aldri hører på unge». Det er én scene, og Samir har valgt hvert ord for å få deg til å se noe bestemt.

### To svar

Spørsmålet var: *Hva er ironisk i den siste replikken?*`,
      { rad: [{ f: boks9(`<b>Middels</b><p style="margin:.4em 0 0">Læreren er ironisk når hun sier «Der ser vi», for hun mener egentlig at Adrian er dum. Dette er også dramatisk ironi, for det er drama.</p>`), t: "Bruker fagordene, men blander dem." }, { f: boks9(`<b>Bedre</b><p style="margin:.4em 0 0">Læreren mener «Der ser vi» helt alvorlig: Hun synes hun har fått bevist at Adrian er stille. Vi som ser på, vet at han prøvde to ganger. Det er dramatisk ironi, fordi replikken betyr mer for publikum enn for henne.</p>`), t: "Sier hvem som vet hva." }], t: "Forskjellen: I det andre svaret er det tydelig hvem som mener hva." },
      { feil: "«Dramatisk ironi» betyr at noe er både dramatisk og ironisk.", rett: "Dramatisk ironi er at publikum (eller leseren) vet noe som personen ikke vet.\n\nPersonen er ikke ironisk selv. Det er *situasjonen* som er det." },
      `Får du en slik oppgave på en prøve, så skriv i presens og vis til replikkene: *Når far sier «så læreren får snakke ferdig», viser han hvem han synes er viktigst.* Da ser leseren både hva du mener, og hvor du har det fra.

### Prøv den på gulvet

En dramatekst er ikke ferdig før noen har stått i den. Sett opp tre stoler, og spill scenen to ganger. Første gang er far sliten og snill. Andre gang er han flau over at sønnen er så stille. Ikke ett ord i teksten er endret, og likevel er det to forskjellige historier. Den som spiller Adrian, bestemmer mer enn man skulle tro: Ser han ned hele tida, blir det lett å være enig med de voksne. Ser han på faren hver gang faren snakker, blir det nesten uutholdelig.

Snakk etterpå om hvilken utgave teksten *tillater*. Finnes det en replikk som gjør en av tolkningene umulig? Slik arbeider en regissør, og det er den samme jobben som du gjør når du tolker en novelle: Du prøver en påstand mot hvert sted i teksten og ser om den holder. Forskjellen er at du på scenen merker det i kroppen når noe ikke stemmer.

Skriv ned det dere fant ut, mens dere husker det. Tre linjer holder: hva dere prøvde, hva som virket, og hvilken replikk som avgjorde det. Den lappen er et bedre utgangspunkt for en skriftlig besvarelse enn en lang liste over alle virkemidlene du har funnet i teksten.`
    ], oppg: [
      { grad: 1, sp: "Finn tre sceneanvisninger i «Utviklingssamtale». Hva forteller den første av dem før noen har sagt noe?", svar: "For eksempel: «Tre stoler er for små», «FAR har fortsatt jakka på», «Adrian åpner munnen», «Begge ser på ham». Den første viser at møtet er ubekvemt. Jakka viser at far ikke har tenkt å bli lenge, og Adrian sitter *mellom* dem." },
      { grad: 2, sp: "Hvor mange ganger prøver Adrian å si noe, og hva stopper ham hver gang?", svar: "To ganger. Først åpner han munnen, men læreren finner arket og går videre. Så sier han «Jeg …», men far ber ham vente. Når han endelig får spørsmålet, ser begge på ham, og da sier han nei." },
      { grad: 3, sp: "Forklar den dramatiske ironien i fars replikk «Vi får ikke et ord ut av ham.»", svar: "Far mener at Adrian ikke vil snakke. Publikum har nettopp sett ham forsøke, og ser straks etter at det er far selv som stopper ham. Far vet ikke at han beskriver seg selv." },
      { grad: 4, sp: "Hvordan framstiller scenen det å være ung? Sammenlign med Tolleiv i *Gift*. Hva er det samme etter 140 år, og hva er annerledes?", svar: "Det samme: Den unge har noe å si, men situasjonen lukker munnen på ham, og de voksne tolker tausheten feil. Annerledes: Læreren til Tolleiv er streng og venter ikke noe av ham. Læreren til Adrian er vennlig og spør, men for sent. Kielland viser tankene til Tolleiv, mens Samir bare viser det publikum kan se." },
      { grad: 5, sp: "Skriv fortsettelsen: Adrian og far i bilen etterpå. Høyst tolv replikker. Noe skal være litt annerledes når scenen er slutt, men ingen får si «unnskyld» eller «jeg skjønner».", svar: "Et godt svar lar en handling vise forandringen: Far slår av radioen, tar feil avkjøring med vilje, eller venter med å starte bilen. Adrian trenger ikke å fortelle alt. En halv setning som får bli stående uten å bli avbrutt, kan være nok." }
    ] }
  ],
  sam: ["I en dramatekst finnes det ingen forteller. Sceneanvisningene er like viktige som replikkene.", "La personene ville noe, og la noe stå i veien. Ingen forteller andre det de alt vet.", "Ironi er å si noe annet enn man mener, slik at den andre forstår det. Se etter bruddet.", "Dramatisk ironi er at publikum vet noe som personen ikke vet.", "Et kåseri er en lett, personlig tekst med noe alvorlig under.", "Når du leser om å være ung: Hvem forteller, hva var vanlig, hva er likt, og hva er annerledes? Én tekst er én stemme."], samf: vetmer() }]];
}
