/* Norsk 8, kapittel 5: språklige bilder, dikt, virkemidler, samme by i tre tider. Se norsk-8.js for rammen rundt.
   Obstfelder: «Jeg ser», Digte (1893), kontrollert mot den tekstkritiske utgaven hos Bokselskap. Rudolf Nilsen: «Storby-nat», På stengrunn (1925), strofe 1 og 3 av 4. Begge er falt i det fri (d. 1900 og 1929). */
{
const { NATT, AMB, GUL8, ROD8, BLA8, GRO8, LIL8, ORA8, GRA8, PAP8, BLK8, nn, p8, r8, c8, t8, ark8, skilt8, boks8, rapport, ramme8, merk8, setn8, lapper8, hode8 } = BOKER["norsk-8"].v;

const STOPPER = `Byen skrur av seg selv
ett vindu om gangen.

I ruta har jeg et ansikt til.
Det sitter ute i regnet
og skal samme vei som meg.

Vi stopper for rødt
selv om ingen kommer.

Mamma sier god natt på tre språk,
og på alle tre betyr det
at jeg skal legge meg.

Noen trykker på knappen.
Et lys går på:
*Stopper.*

Det er det eneste ordet i byen
som gjør det det sier.`;
const JEGSER = `Jeg ser paa den hvide himmel,
jeg ser paa de graablaa skyer,
jeg ser paa den blodige sol.
Dette er altsaa verden.
Dette er altsaa klodernes hjem.

En regndraabe!

Jeg ser paa de høie huse,
jeg ser paa de tusende vinduer,
jeg ser paa det fjerne kirketaarn.

Dette er altsaa jorden.
Dette er altsaa menneskenes hjem.

De graablaa skyer samler sig. Solen blev borte.

Jeg ser paa de velklædte herrer,
jeg ser paa de smilende damer,
jeg ser paa de ludende heste.

Hvor de graablaa skyer blir tunge.

Jeg ser, jeg ser . . . .
Jeg er vist kommet paa en feil klode!
Her er saa underligt . . . .`;
const STORBY = `Jeg går og drømmer i den lange gate
på bunden av den milevide by.
Så langt jeg øiner løper denne flate,
som skinner med en glans lik valset bly
i skjæret fra de høie buelamper.
For det er natt. Og det er lyst og godt
her nede på de asfalterte dybder.
Forlengst er dagen og dens mørke gått.

En prikk av lys blir synlig langt derhenne
hvor gaten ender i en loddrett sprekk.
Det dirrer av en lyd jeg skulde kjenne . . .
Og prikken blev en bil. Men den er vekk.
Jeg hører motorsurret langsomt svinne
langt inne mellem disse tause hus.
Men fjernt, som fra en kjempestor konkylje,
slår byen ut sitt monotone sus.`;

/* Bussruta om natta: ansiktet utenfor er speilbildet */
const rute8 = () => ark8(560, 270, r8(6, 6, 548, 258, "#8b9099", 12) + r8(24, 24, 512, 222, NATT, 6) + [[60, 150, 60, 96], [128, 120, 44, 126], [420, 130, 52, 116], [480, 165, 50, 81]].map(([x, y, b, h], i) => r8(x, y, b, h, "#22345a") + r8(x + 10, y + 14, 10, 13, i % 2 ? GUL8 : "#3a5080") + r8(x + 28, y + 40, 10, 13, i % 2 ? "#3a5080" : GUL8)).join("") + `<g opacity=".55" stroke="#9fb6de" stroke-width="2">${Array.from({ length: 26 }, (_, i) => `<path d="M${40 + (i * 53) % 490} ${34 + (i * 37) % 190}l-7 20"/>`).join("")}</g>` + `<g opacity=".5" transform="translate(330 118) scale(2.6)">${c8(0, 0, 14, "#cdb79a")}${p8("M-24 47C-24 24 -12 17 0 17S24 24 24 47Z", "#8fa3c6")}${p8("M-5 -1h.1M5 -1h.1", "none", "#2a2520", 2.4)}${p8("M-3 7h6", "none", "#2a2520", 1.6)}</g>` + `<g transform="translate(196 196) scale(3)">${c8(0, 0, 14, "#101828")}${p8("M-18 15.5C-14 16 -8 15.4 0 15.4S14 16 18 15.5Z", "#101828")}</g>` + `<path d="M112 246C116 226 148 236 196 232S276 226 280 246Z" fill="#101828"/>` + r8(6, 240, 548, 24, "#8b9099", 6), "En bussrute om natta. Ute er det regn og hus med noen få lys. En passasjer sitter i mørket, og ansiktet speiler seg i ruta.", 480);

const kapittel5 = { navn: "Natt i byen", f: skilt8(5), laer: ["å kjenne igjen og lage sammenligning, metafor, besjeling og symbol", "å lese et dikt og begrunne en tolkning", "å forklare hva et virkemiddel gjør med leseren", "å sammenligne dikt fra ulike tider", "å skrive dikt i fri og bunden form"],
  inn: [`Fra Kvernbrua ser man hele Tverrsund på en gang. Der pleide Dawit å slutte å tegne og bare se ut. En kveld i oktober skrev han noe på baksiden av en skisse. Halvard fikk øye på det.

«Er det et dikt?» spurte han.

«Nei», sa Dawit. «Det er bare noen linjer.»

«Det er det et dikt er», sa Halvard.

Dette kapitlet handler om språk som gjør mer enn å gi opplysninger. Du finner det i dikt, men også i reklame, i sanger, i leserinnlegg og i det du selv sier når du skal forklare hvordan noe *var*. Diktet til Dawit ble den femte ramma. Vi kommer til det i delkapittel 5B. Først må vi ha noen verktøy.`],
  del: [
    { navn: "Bilder av ord", ferd: ["l8-sprakbilder"], km: "KM14192 KM14193", inn: [
      `I «Klokka to» skriver Tor-Arne om lukta av brød: *«Den går ut gjennom lufteluka og ned Industriveien, og der går den og ser seg om etter noen.»* Lukt har ikke bein, og den ser seg ikke om. Likevel skjønner alle hva han mener, og de husker det bedre enn «det lukter brød ute på gata».

Slike uttrykk kalles **språklige bilder**. De låner egenskaper fra én ting og gir dem til en annen. Det finnes flere slag, og forskjellen er *hvordan* lånet skjer:`,
      { tab: [["Bilde", "Slik virker det", "Eksempel"], ["**sammenligning**", "sier at noe ligner, med *som* eller *lik*", "Ruta var svart som en skjerm uten strøm."], ["**metafor**", "sier at noe *er* noe annet", "Ruta var et speil med by inni."], ["**besjeling**", "gir ting, dyr eller natur menneskelige trekk", "Motoren mumlet i søvne."], ["**symbol**", "en ting vi kan se, står for noe vi ikke kan se", "Den siste lampa i vinduet: at noen venter."]] },
      `### Metafor og sammenligning

En metafor er en sammenligning der *som* er strøket. Det høres ut som en liten forskjell, men den kjennes. «Hun var som en mur» lar deg se to ting ved siden av hverandre. «Hun var en mur» lar deg bare se muren.

Når du tolker en metafor, spør du hva de to tingene har **felles**. En mur er hard, høy og stengt. Er *hun* hard, høy og stengt? Vi mener neppe høyden. Leseren velger ut det som passer, uten å tenke over det.`,
      { f: F.svg(640, 200, `<ellipse cx="230" cy="104" rx="200" ry="82" fill="${BLA8}" opacity=".16" stroke="${BLA8}" stroke-width="3"/><ellipse cx="410" cy="104" rx="200" ry="82" fill="${ROD8}" opacity=".16" stroke="${ROD8}" stroke-width="3"/>` + t8(120, 72, "nattbussen", { s: 21, v: 700 }) + t8(126, 104, "hjul, rute,", { s: 17, v: 500 }) + t8(126, 126, "sjåfør", { s: 17, v: 500 }) + t8(520, 72, "en livbåt", { s: 21, v: 700 }) + t8(514, 104, "årer, sjø,", { s: 17, v: 500 }) + t8(514, 126, "redningsvest", { s: 17, v: 500 }) + t8(320, 88, "plukker opp folk", { s: 18 }) + t8(320, 112, "som ellers ikke", { s: 18 }) + t8(320, 136, "kommer hjem", { s: 18 }), { alt: "To ovaler som overlapper: nattbussen og en livbåt. I midten står det de har felles: plukker opp folk som ellers ikke kommer hjem.", maks: 580 }), t: "«Nattbussen er en livbåt.» Metaforen bruker bare det som ligger i midten." },
      `### Besjeling

**Besjeling** kommer av *sjel*. Vinden *klager*, trappa *stønner*, klokka *nekter* å gå fortere. Besjeling gjør omgivelsene levende, og ofte sier den mer om personen enn om tingene. Er huset *surt*, er det som regel den som bor der, som er det. (Noen bruker ordet *personifikasjon* når en ting eller en idé opptrer som en hel person: *Døden banket på.* Skillet er ikke skarpt.)

### Symbol

Et **symbol** er en konkret ting som også står for noe mer, ofte en idé. Noen symboler er felles for mange: Ei hvit due er fred, et hjerte er kjærlighet, en krone er makt. Andre blir til inne i en tekst. Ingen i verden bruker tøfler som symbol på en mor, men i «Tøfler» gjør de det, og fra da av kan man ikke se på et par blå filttøfler på samme måte.

### Bilder som er slitne

*Bordbein, flaskehals, å falle i søvn.* Alt dette var bilder en gang. Nå er de bare ord. De kalles **døde metaforer**, og dem kan du bruke så mye du vil. Verre er det med bilder som ikke er døde, men veldig trøtte: *kald som is, rød som en tomat, stille som i graven*. De heter **klisjéer**. Leseren hopper over dem uten å se noe.`,
      { eks: "Lag et nytt bilde for stillheten i en buss klokka ett om natta. Unngå «stille som i graven».", los: ["Skriv ned hva slags stillhet det er. Den er ikke tom: Motoren går, noen puster, alle er sammen om den.", "Let etter noe annet som har det samme. Et venterom? En vaskemaskin i naborommet? Et fly?", "Prøv som sammenligning: «Det var stille *som* i et hus der alle later som de sover.»", "Prøv som metafor: «Stillheten var et pledd de delte.» Den første er mer nøyaktig, den andre er varmere. Velg etter hva scenen trenger."] },
      { feil: "«Byen er et dyr som aldri sover» er en sammenligning, for det står «som» der.", rett: "Det er en metafor. Byen *er* et dyr. Her betyr ikke *som* «på samme måte som»; det viser tilbake til *dyr* («et dyr som …»).\n\nPrøv deg fram: Blir to ting *lignet med hverandre* ved hjelp av *som* eller *lik*? Bare da er det en sammenligning." },
      { regel: "- Sier teksten at noe **ligner** på noe annet (*som, lik*)? Sammenligning.\n- Sier den at noe **er** noe annet? Metafor.\n- **Gjør** en ting noe bare mennesker gjør? Besjeling.\n- Er det en **ekte ting** i teksten som også betyr noe mer? Symbol.", navn: "Fire spørsmål" },
      { tenk: "«Vi sitter på samme buss, men vi har ikke samme dato», skriver Tor-Arne. Er det et språklig bilde? Hva gjør setningen?", svar: "Det er en påstand som bokstavelig talt er feil: Alle på bussen har samme dato. Men den er sann på en annen måte, for passasjerene er på slutten av fredagen, mens han er i gang med lørdagen. Man kan kalle det en metafor for å leve i ulike døgn. Poenget er å se at den ikke skal leses bokstavelig, og å si hva den får fram." }
    ], oppg: [
      { grad: 1, sp: "Sammenligning, metafor eller besjeling?\na) Regnet trommet utålmodig på taket.\nb) Naboen er en ulv i fåreklær.\nc) Han var så stiv som en dørmatte om vinteren.", svar: "a) Besjeling (*utålmodig*). b) Metafor. c) Sammenligning." },
      { grad: 2, sp: "Hva har de to tingene felles i disse metaforene?\na) Rommet hans er en slagmark.\nb) Hun er limet i klassen.", svar: "a) Ting ligger strødd, det er kaos etter noe som har skjedd. b) Hun holder folk sammen, så de ikke faller fra hverandre." },
      { grad: 3, sp: "Bytt ut klisjeen med et eget bilde:\na) Hun løp som vinden.\nb) Han var rød som en tomat.\nc) Det var kaldt som is.", svar: "For eksempel: a) Hun løp som om noen hadde ropt at det var gratis pizza. b) Han var rød som et stoppskilt, og han stoppet også. c) Det var så kaldt at klinka bet. Et godt bilde får leseren til å se noe, og det passer til stemningen i teksten." },
      { grad: 4, sp: "Velg en ting du har i sekken eller lomma. Skriv seks–åtte setninger der tingen blir et symbol på noe, uten at du sier hva den står for.", svar: "Tingen må være med som en ekte ting først. Den kan bli et symbol ved at den dukker opp igjen når noe viktig skjer, eller ved at noen behandler den på en uventet måte. For eksempel en reservenøkkel som ingen har bruk for lenger, men som ingen vil kaste." },
      { grad: 5, sp: "Politikere og journalister bruker metaforer hele tida: *en bølge av flyktninger, en kamp mot kreft, økonomien er syk, et hull i budsjettet*. Velg to. Hva får bildet oss til å legge merke til, og hva skjuler det?", svar: "For eksempel: *Bølge* får oss til å tenke på noe stort som ikke kan stoppes, og som skyller over oss. Bildet skjuler at det er enkeltmennesker med hver sin grunn. *Kamp mot kreft* gjør den syke til en som er modig, men det kan også få det til å virke som om den som dør, ikke kjempet nok. *Hull i budsjettet* får det til å se ut som noe som bare har oppstått, ikke som resultatet av valg." }
    ], antall: 1 },
    { navn: "Linjer som stopper", ferd: ["l8-dikt"], km: "KM14193", inn: [
      { f: ramme8(5, `<b style="font-size:1.2em">Stopper</b><br><span style="font-size:.86em;opacity:.75">Dawit Tesfay</span>${STOPPER.split("\n\n").map(v => `<p style="margin:.75em 0 0">${v.split("\n").map(l => T(l)).join("<br>")}</p>`).join("")}`) },
      `Les diktet en gang til, høyt, og ta en liten pause der linja slutter. Det er ikke det samme som å lese det som prosa: *«Byen skrur av seg selv ett vindu om gangen.»* Delt over to linjer rekker du å tro at byen skrur seg av på en gang, før den neste linja sier at det går langsomt. Linjeskiftet gjør en jobb som ingen ord gjør.

Et **dikt** sier mye med få ord. Da betyr alt noe: hvor linja brytes, hva som blir gjentatt, og hva som ikke blir sagt.

### Ordene du trenger`,
      { tab: [["Ord", "Betydning", "I «Stopper»"], ["**verselinje**", "én linje i diktet", "15 stykker"], ["**strofe**", "en gruppe linjer, som et avsnitt", "seks stykker"], ["**diktets jeg**", "den som snakker i diktet", "en som sitter ved vinduet"], ["**motiv**", "det vi ser i diktet", "en busstur om natta"], ["**tema**", "det diktet dypest sett handler om", "det må vi diskutere"]] },
      { f: rute8(), t: "«I ruta har jeg et ansikt til.» Motivet er noe alle har sett. Når ble det et bilde på noe?" },
      `Den som snakker i diktet, er ikke nødvendigvis dikteren. Dawit har lov til å finne på. Derfor sier vi «diktets jeg» og ikke «Dawit» når vi skriver om diktet.

### Fri form og bunden form

«Stopper» er i **fri form**: Det har ikke rim og ingen fast rytme. Men det har form. Strofene er korte, og hver av dem er et lite bilde. Det siste ordet i nest siste strofe står helt alene.

Dikt i **bunden form** følger et mønster. Emine skrev dette til Oddgeir:`,
      { les: "Til sjåføren", av: "Emine Yılmaz", tekst: `Den siste bussen går i ring
med lys i hvert et rom.
Den samler opp hver gjenglemt ting
og kommer aldri tom.`, dikt: true },
      `Rimene står i enden av linjene og heter **enderim**. Vi skriver mønsteret med bokstaver: *ring* (a), *rom* (b), *ting* (a), *tom* (b). Rimer annenhver linje, **a b a b**, heter det **kryssrim**. Står rimene to og to etter hverandre, **a a b b**, heter det **parrim**. Når det er begynnelsen på ordene som ligner, som i *hus og hjem*, heter det **bokstavrim**.

**Rytmen** er vekslingen mellom sterke og svake stavelser. Klapp på de sterke: *Den SIS-te BUS-sen GÅR i RING*. Fire slag, så tre, så fire, så tre. Du kan gå til det. Du kan også kjøre buss til det.`,
      { f: merk8(`Den **sis**te **bus**sen **går** i **ring** (a)

med **lys** i **hvert** et **rom**. (b)

Den **sam**ler **opp** hver **gjen**glemt **ting** (a)

og **kom**mer **al**dri **tom**. (b) [1]`, ["Det korte, tunge rimet til slutt gjør at diktet lukker seg. Prøv med «og kommer nesten tom». Rytmen er den samme, men da er det et trist dikt."], { tittel: "Fire slag, tre slag" }) },
      `### Å tolke et dikt

Å **tolke** er å finne en mening som ikke står rett ut, og å vise hvor i teksten du ser den. Det finnes ikke én hemmelig fasit, men det finnes dårlige tolkninger. Det er dem som ikke kan vise til noe.

Hva handler «Stopper» om? Emine mente ensomhet: Jeget sitter alene med speilbildet sitt. Jakob mente trygghet: Moren sier god natt, bussen stopper når man ber om det. Live sa ikke noe først. Så sa hun at det handler om ord. *Mamma sier god natt på tre språk*, og så kommer det ene ordet «som gjør det det sier». «Alle andre ord må du stole på», sa hun. «Det der kan du bare trykke på.»`,
      { eks: "Skriv et avsnitt som tolker «Stopper». Bruk oppbygningen påstand, bevis, forklaring.", los: ["**Påstand:** «Jeg mener at diktet handler om å ikke stole helt på ord.»", "**Bevis:** «Moren sier god natt på tre språk, men på alle tre ‘betyr det at jeg skal legge meg’.»", "**Forklaring:** «Ordene sier én ting og betyr en annen. *God natt* er et ønske, men her er det en beskjed.»", "**Knytt til slutten:** «Derfor blir ordet *Stopper* viktig. Når det lyser, stopper bussen. Diktets jeg er lettet over å finne ett ord som er til å stole på.»"] },
      { regel: "Slik leser du et dikt:\n1. Les det høyt, to ganger.\n2. Si hva du **ser** (motiv), før du sier hva det **betyr** (tema).\n3. Se etter det som gjentas, og det som bryter mønsteret.\n4. Spør om hver tolkning: **Hvor ser jeg det?**", navn: "Husk" },
      { feil: "Diktet er tregt fordi det ikke rimer, og man skjønner ikke hva forfatteren mener.", rett: "Diktet er i fri form. Det går langsomt, og de korte strofene gir pauser som passer til en buss som stopper og kjører. Jeg er usikker på hva speilbildet betyr, men jeg tror …\n\nDet er lov å være usikker i en tolkning. Det er ikke lov å slutte å lete." },
      { gjor: "Gå en runde på skolen eller hjemme, og skriv av ti korte tekster du finner: skilt, etiketter, beskjeder, knapper. Velg fem av dem, og sett dem under hverandre i den rekkefølgen som gjør dem til et dikt. Du kan gjenta en linje, men du kan ikke legge til ord. Gi det en tittel.", navn: "Dikt av skilt" },
      { tenk: "Prøv å flytte den siste strofen i «Stopper» til begynnelsen. Hva blir annerledes?", svar: "Da begynner diktet med en gåte: Hvilket ord? Svaret kommer mot slutten, og leseren leter hele veien. Men strofen mister kraften den har som avslutning. Slik det står, kommer den som en oppdagelse, og den får oss til å lese strofen om de tre språkene på nytt." }
    ], oppg: [
      { grad: 1, sp: "Finn i «Til sjåføren»:\na) rimordene\nb) navnet på rimmønsteret\nc) et ord som viser hvor mange ting bussen samler opp", svar: "a) ring–ting og rom–tom. b) Kryssrim. c) *hver* («hver gjenglemt ting»)." },
      { grad: 2, sp: "Finn to linjeskift i «Stopper» der linjeskiftet gjør en forskjell. Skriv hva du tror før du leser neste linje, og hva du får vite.", svar: "For eksempel: «Vi stopper for rødt / selv om ingen kommer»: Først er det en helt vanlig opplysning, så blir det litt ensomt eller litt rart. «Mamma sier god natt på tre språk, / og på alle tre betyr det / at jeg skal legge meg»: Man venter noe høytidelig, og så blir det en vanlig beskjed." },
      { grad: 3, sp: "Skriv en strofe til «Til sjåføren». Den skal ha kryssrim og fire, tre, fire, tre slag. Klapp rytmen før du er ferdig.", svar: "For eksempel: «Og sovner du med kinn mot rute / en time eller to, / så passer han på alt der ute / og lar deg sitte i ro.» Her rimer *rute–ute* og *to–ro*. Går det ikke opp når du klapper, er linja for lang eller for kort. Bytt heller rim enn rytme." },
      { grad: 4, sp: "Hvem har rett om «Stopper»: Emine (ensomhet), Jakob (trygghet) eller Live (ord man kan stole på)? Velg én tolkning og forsvar den med minst to steder i diktet. Skriv så én setning om hva som er det beste argumentet for en av de andre.", svar: "Alle tre kan forsvares. Ensomhet: ansiktet «ute i regnet», «ingen kommer». Trygghet: moren, det at bussen stopper når noen ber om det, at speilbildet «skal samme vei som meg». Ord: de tre språkene og den siste strofen. Et sterkt svar viser at diktet tåler flere tolkninger, men at din har godt feste." },
      { grad: 5, sp: "Skriv et dikt i fri form på åtte til femten linjer om et sted der du venter. Ingen linje skal være på mer enn sju ord. La ett ord stå alene på en linje. Skriv etterpå tre setninger om hvorfor akkurat det ordet står alene.", svar: "Et godt dikt har konkrete ting i seg (et ur, en automat, noens sko) og sier ikke rett ut hva det føles som. Begrunnelsen for ordet som står alene, bør handle om hva leseren gjør i pausen: stopper, venter, tror noe annet." }
    ], antall: [1, 1, 1, 0, 1] },
    { navn: "Hva gjør teksten med deg?", ferd: ["l8-virkemidler"], km: "KM14192", inn: [
      `Emine hadde laget en plakat til kampen for nattlinja. Den var på fire linjer, og Halvard spurte om han fikk bruke den i timen.`,
      { f: boks8(`<div style="text-align:center;font:700 1.2em/1.5 'Schibsted Bok',system-ui,sans-serif">Du kom deg ut.<br>Du kom deg fram.<br>Du kom deg på fest, på vakt, på sykehuset.<br><span style="font-size:1.15em">Hvem sa at du skulle komme deg hjem?</span></div>`), t: "Plakaten til Emine." },
      `Det er lett å si at plakaten er god. Det er vanskeligere å si hvorfor. Da trenger du navn på grepene. Et **virkemiddel** er et grep en skribent bruker for å gjøre noe med leseren: overbevise, røre, skremme eller more. De språklige bildene fra 5A er virkemidler. Her er flere:`,
      { tab: [["Virkemiddel", "Slik er det", "Eksempel"], ["**gjentakelse**", "samme ord eller mønster flere ganger", "Du kom deg ut. Du kom deg fram."], ["**tretallsregel**", "tre ledd på rad", "på fest, på vakt, på sykehuset"], ["**kontrast**", "to motsetninger ved siden av hverandre", "Alle kom inn. Ingen kom ut."], ["**overdrivelse**", "større enn det er", "Vi ventet i hundre år."], ["**underdrivelse**", "mindre enn det er", "Det blåste litt. (orkan)"], ["**retorisk spørsmål**", "et spørsmål som ikke vil ha svar", "Skal vi finne oss i dette?"]] },
      `### Tre er et godt tall

*Frihet, likhet, brorskap. Klar, ferdig, gå.* Med to ledd får vi et par. Med tre får vi et mønster, og mønstre er lette å huske. Ofte er det tredje leddet lengst eller viktigst. På plakaten går det fra *fest* til *vakt* til *sykehuset*, og alvoret stiger. Bytt om på rekkefølgen, og se hvor mye som blir borte.

### Det retoriske spørsmålet

«Hvem sa at du skulle komme deg hjem?» Emine venter ikke på et svar. Hun vet at du kommer til å svare inni deg: *Det er jo helt selvfølgelig at jeg skal komme meg hjem.* Da er meningen blitt din, og ikke hennes. Derfor er retoriske spørsmål så sterke, og derfor skal du være på vakt når du møter dem.

### Oddgeir er en mester i underdrivelse

Han ville ha ledd av den setningen. Men se på rapportene: *«Alle har badehette. Eg spør ikkje.»* En annen ville skrevet «Det var helt utrolig, dere skulle ha sett det!» Underdrivelsen lar leseren legge til resten selv, og det blir morsommere enn noe utropstegn kunne gjort det.`,
      { f: F.svg(640, 176, p8("M40 96H600", "none", "var(--ink)", 3) + [[80, 7, "Det blåste.", "underdrivelse"], [320, 13, "Det var storm.", "nøyaktig"], [560, 21, "Verden blåste bort.", "overdrivelse"]].map(([x, r, t, n], i) => c8(x, 96, r, [BLA8, GRA8, ROD8][i]) + t8(x, 52, t, { s: 18, a: i === 0 ? "start" : i === 2 ? "end" : "middle" }).replace(/x="80"/, 'x="22"').replace(/x="560"/, 'x="622"') + t8(x, 144, n, { s: 18, a: i === 0 ? "start" : i === 2 ? "end" : "middle", v: 700 }).replace(/x="80"/, 'x="22"').replace(/x="560"/, 'x="622"')).join(""), { alt: "En linje fra underdrivelse til overdrivelse, med nøyaktig i midten: Det blåste. Det var storm. Verden blåste bort.", maks: 560 }), t: "Tre måter å si noe om samme uvær på." },
      `### Navnet er bare halve svaret

Mange skriver analyser som dette: «Forfatteren bruker gjentakelse, kontrast og et retorisk spørsmål.» Det er en liste, og en liste er ingen forklaring. Det viktige er **virkningen**. Bruk denne formen:

> Skribenten bruker …, for eksempel når det står «…». Det gjør at leseren …`,
      { eks: "Skriv om virkemidlene i plakaten til Emine, slik at du forklarer virkningen.", los: ["**Navn og sitat:** «Skribenten bruker gjentakelse. Tre setninger begynner med *Du kom deg*.»", "**Virkning:** «Det gir en fast rytme, og leseren venter at den fjerde linja skal være lik de andre.»", "**Koblingen:** «Når det i stedet kommer et spørsmål, kjennes det som om noe stopper. Det passer, for det er nettopp bussen som skal slutte å gå.»", "Legg merke til at bare ett virkemiddel er nevnt. Ett som er forklart, slår fem som er ramset opp."] },
      { feil: "Han bruker en overdrivelse: «Alle på skolen snakker om det.» Det er løgn.", rett: "«Alle på skolen snakker om det» er en overdrivelse. Ingen leser det bokstavelig, og det viser hvor stor saken kjennes.\n\nEn overdrivelse er ment å bli gjennomskuet. Er den ikke det, for eksempel i en nyhet, er det et problem." },
      { regel: "Navn + sitat + virkning. Si alltid hva grepet **gjør med leseren**. Kan du bytte ut virkemidlet med en vanlig setning uten at noe går tapt, var det kanskje ikke så viktig.", navn: "Husk" },
      `*Ironi*, der man mener det motsatte av det man sier, er også et virkemiddel. Den kan være vanskelig å oppdage på trykk, og du får arbeide grundig med den på 9. trinn.`,
      { tenk: "Halvard spurte om plakaten kunne virke mot sin hensikt. Kan noen bli irritert av «Hvem sa at du skulle komme deg hjem?» Hvem, og hvorfor?", svar: "Den som er for å bruke pengene på noe annet, kan synes at spørsmålet er urettferdig, som om hen vil at folk ikke skal komme hjem. Et retorisk spørsmål som legger noen ord i munnen, kan få folk til å gå i forsvar. Derfor virker det best på dem som alt er halvveis enige." }
    ], oppg: [
      { grad: 1, sp: "Hvilket virkemiddel er det?\na) Jeg har sagt det tusen ganger.\nb) Ute var det tjue minus. Inne var det sommer.\nc) Er det slik vi vil ha det?", svar: "a) Overdrivelse. b) Kontrast. c) Retorisk spørsmål." },
      { grad: 2, sp: "Lag en setning med tretallsregel. La det tredje leddet overraske.\na) om mandager\nb) om maten i kantina", svar: "For eksempel: a) Mandager har alt: mørke, matte og meg uten matpakke. b) Suppa var varm, våt og ellers uten feil." },
      { grad: 3, sp: "Skriv om vaktrapporten til en overdrivelse, og så til en underdrivelse:\n«Etter kampen gikk åtti fotballsupportere på bussen. De sang.»", svar: "For eksempel: Overdrivelse: «Hele byen gikk på, og taket løftet seg en halv meter.» Underdrivelse: «Etter kampen var det litt lyd.» Legg merke til at underdrivelsen virker best når leseren vet hvordan det egentlig var." },
      { grad: 4, sp: "Finn en reklame, en sangtekst eller en overskrift med minst to virkemidler. Skriv et avsnitt om ett av dem med formen navn, sitat og virkning.", svar: "Avsnittet skal si *hva* grepet er, *hvor* det er (sitat) og *hva det gjør*. «Det gjør det mer interessant» er for vagt. Si heller hva leseren tror, kjenner eller får lyst til." },
      { grad: 5, sp: "Lag to plakater til nattlinja med samme budskap: én som bruker overdrivelse og retorisk spørsmål, og én som bruker underdrivelse og nesten ingen virkemidler. Hvem ville du brukt den første overfor? Hvem ville du gitt den andre? Begrunn valgene.", svar: "Den første kan passe i sosiale medier og blant folk som alt bryr seg. Den andre kan virke bedre på politikere eller folk som er trøtte av reklame, for eksempel: «Neste avgang: ingen.» Begrunnelsen skal handle om mottakeren, ikke bare om hva du selv liker." }
    ], antall: 1 },
    { navn: "Samme by, tre tider", km: "KM14197 KM14193 KM14187", inn: [
      `Dawit er ikke den første som har sett ut på en by og skrevet det ned. Her er to som gjorde det lenge før ham. Rettskrivningen er slik den var, så *paa* er *på*, og *hvide* er *hvite*.`,
      { les: "Jeg ser", av: "Sigbjørn Obstfelder, fra «Digte» (1893)", tekst: JEGSER, dikt: true },
      `**1893.** Byene vokste raskt, og hus med mange etasjer var noe nytt. Sigbjørn Obstfelder kom fra Stavanger. Han hadde bodd i Amerika i 1890 og 1891 og opplevd storbyen der, men han fant seg ikke til rette og reiste hjem. Dikt på norsk pleide å ha rim og fast rytme. Dette har ingen av delene, og diktene hans vakte strid da de kom. I dag regnes Obstfelder som en av de første modernistene i norsk litteratur, og de siste linjene i dette diktet er blant de mest kjente i landet.`,
      { les: "Storby-nat", av: "Rudolf Nilsen, fra «På stengrunn» (1925). Første og tredje strofe av fire", tekst: STORBY, dikt: true },
      `**1925.** Rudolf Nilsen vokste opp på østkanten i Kristiania, som Oslo het den gangen, blant leiegårdene der arbeiderne bodde. En *buelampe* er en sterk elektrisk gatelampe, *valset bly* er bly som er rullet ut til blanke plater, og en *konkylje* er et stort sneglehus der man kan høre et sus. En bil om natta var noe man la merke til. Dette diktet har rim og jevn rytme, og byen er ikke fremmed i det hele tatt. I den siste strofen, som ikke er med her, skriver han at han går der varm av lykke, og at han har sitt hjem og sin rot i dette dypet.

### Slik sammenligner du

Å sammenligne er ikke å skrive om det ene diktet og så om det andre. Finn de samme **punktene** i begge, og sett dem side om side:`,
      { tab: [["", "Obstfelder", "Nilsen", "Dawit"], ["år", "1893", "1925", "2027"], ["form", "fri", "bunden", "fri"], ["byen er", "fremmed", "et hjem", "et sted underveis"], ["lyset", "sola blir borte", "lamper, godt", "vinduer slukner"], ["jeget", "hører ikke til", "hører til", "midt imellom?"]] },
      `Så må du spørre **hvorfor**. Noe av svaret ligger i tida. Den som ser en by med tusen vinduer for første gang, ser noe annet enn den som er født der. Dette kaller vi **historisk kontekst**: det som gjelder i samfunnet når en tekst blir til. Men tida forklarer ikke alt. Det fantes folk i 1893 som elsket byen, og folk i 1925 som hatet den. En dikter er også seg selv.

Konteksten til *leseren* spiller også inn. Når vi leser *«Jeg er vist kommet paa en feil klode!»* i dag, tenker noen på romfart. Det kan ikke Obstfelder ha ment på samme måte som oss. Men følelsen av å ikke passe inn trenger ingen ordliste.`,
      { eks: "Skriv tre setninger som sammenligner gjentakelsene hos Obstfelder med rimene hos Nilsen.", los: ["Finn noe felles: Begge har et mønster som holder diktet sammen.", "Finn forskjellen: «Hos Obstfelder er det *Jeg ser paa* som kommer igjen og igjen, som hos en som stirrer og ikke skjønner. Hos Nilsen er det rimene, og de gir en jevn gang.»", "Si hva det betyr: «Gjentakelsen gjør jeget hos Obstfelder urolig, mens rimet hos Nilsen lar jeget vandre trygt.»"] },
      { regel: "Når du sammenligner to tekster:\n- Velg to eller tre punkter, og bruk de samme for begge.\n- Finn både likheter og forskjeller.\n- Bruk ord som *begge, mens, derimot, på samme måte*.\n- Spør til slutt: Hvorfor? Er det tida, sjangeren eller dikteren?", navn: "Husk" },
      `### Skriv videre på en gammel tekst

Obstfelder ga oss en form som er lett å låne: tre linjer med *Jeg ser på*, to med *Dette er altså*, og så noe som bryter mønsteret. Live prøvde den på skolegården. Hun begynte slik: *«Jeg ser på de like jakkene, / jeg ser på de like skoene, / jeg ser på den ene som ikke ser opp. / Dette er altså friminuttet.»* Hun sa at det bare var en øvelse.`,
      { tenk: "Obstfelder skriver «de graablaa skyer» tre ganger, og hver gang gjør de noe nytt. Følg skyene gjennom diktet. Hva skjer med dem, og hva skjer med jeget samtidig?", svar: "Først bare ser han på dem. Så «samler» de seg, og sola blir borte. Til slutt «blir» de «tunge». Uværet bygger seg opp samtidig som jeget blir mer og mer utilpass. Skyene viser det som skjer inni ham, uten at han sier at han er redd." }
    ], oppg: [
      { grad: 1, sp: "Finn i «Jeg ser»:\na) tre ting i naturen som jeget ser på\nb) tre slags levende vesener\nc) den linja der gjentakelsen stopper opp", svar: "a) Himmelen, skyene og sola. b) Herrer, damer og hester. c) «Jeg ser, jeg ser . . . .» Setningen blir ikke fullført." },
      { grad: 2, sp: "Finn rimordene i den siste strofen av «Storby-nat» slik den er trykt her. Hvilke linjer rimer, og hvilke gjør det ikke?", svar: "derhenne–kjenne, sprekk–vekk, hus–sus. Linje 1 og 3 rimer, 2 og 4 rimer, og 6 og 8 rimer. Linje 5 (*svinne*) og 7 (*konkylje*) rimer ikke." },
      { grad: 3, sp: "«Forlengst er dagen og dens mørke gått», skriver Nilsen. Vanligvis er det natta som er mørk. Hva kan han mene med at dagen er mørk?", svar: "Om natta er det lyst av buelampene, og gata er stille og hans egen. Dagen kan ha vært mørk fordi den var full av arbeid, slit og mas. Han snur bildet vi venter oss, og viser at for ham er natta det gode." },
      { grad: 4, sp: "Skriv et dikt etter mønsteret til Obstfelder om et sted du kjenner. Behold *Jeg ser på* og *Dette er altså*, og la den siste strofen bryte mønsteret. Forklar etterpå hva formen gjorde med stedet.", svar: "Mange oppdager at formen gjør et vanlig sted fremmed, som om man ser det for første gang. *Altså* er et viktig ord: Det høres ut som en som prøver å forstå noe andre tar for gitt. Bruddet til slutt bør si noe nytt og ikke oppsummere." },
      { grad: 5, sp: "Skriv en sammenligning av «Jeg ser» og «Stopper» på 150–200 ord. Velg to punkter, bruk sitater, og avslutt med en setning om hvorvidt forskjellen skyldes tida eller diktene selv.", svar: "Mulige punkter: jegets forhold til byen (fremmed mot vant), gjentakelsen (*Jeg ser* mot *Vi stopper*, *Stopper*), været eller lyset, slutten. En god avslutning tar stilling, men forsiktig: «Obstfelder var vant til mindre byer, og det kan forklare noe av uroen. Men *ute i regnet* sitter det et ansikt hos Dawit også.»" }
    ] },
    { navn: "Test deg selv", km: "KM14192 KM14193 KM14187", inn: [
      `Natt til søndag 31. oktober ble klokka stilt tilbake fra sommertid til vintertid. Den nattlige timen mellom to og tre kom to ganger. To i Tverrsund skrev om det. Den ene gjorde det kort. Den andre gjorde det i et kåseri, og det skal du arbeide mest med. Les begge to før du svarer på noe, og se etter hva de har til felles.`,
      { f: rapport("Natt til søndag 31. oktober 2027", [["00.05", "Kvernbrua. Tre skjelett går på. Det er halloween. Eg spør ikkje."], ["01.55", "Kaia. Vakta er slutt. Tre skjelett søv. Vekte dei."], ["02.40", "Heime."], ["03.00", "Klokka er to. Eg får ein time eg ikkje har bede om. Set meg på trappa."]], "Fin time."), t: "Oddgeir førte rapporten ferdig hjemme." },
      { les: "Timen som kommer to ganger", av: "Emine Yılmaz", tekst: `Én gang i året ombestemmer natta seg.

Klokka går til tre, og så angrer den. Den går tilbake til to og later som ingenting. Alle klokkene i hele landet gjør det samtidig, helt stille, og ingen ser det, for alle sover. Det er den største hemmeligheten i Norge, og den står i avisa.

Jeg oppdaget det da jeg var sju. Jeg skulle være våken og se det skje. Jeg satte meg foran klokka på komfyren med en skål frokostblanding og ventet på at tida skulle snu. Jeg vet ikke hva jeg hadde tenkt meg. Et smell, kanskje. At katta gikk baklengs. Klokka 01.59 lukket jeg øynene ett øyeblikk, og da jeg åpnet dem igjen, var det morgen, og jeg hadde cornflakes i håret. Klokka på komfyren viste feil helt til jul, for ingen husket hvordan man stilte den.

Hva gjør man med en time man får gratis? De fleste sover den bort. De våkner om morgenen, litt mer uthvilte enn ellers, og vet ikke hvorfor. Mamma var på vakt. Hun fikk timen, hun også, men hun måtte jobbe i den. «Jeg var tretti timer på jobb i et døgn på tjuefem», sa hun. Det var en overdrivelse. Det var ikke en stor overdrivelse.

Jeg tenker på dem som gjorde noe dumt klokka halv tre. De får den tida en gang til. Tenk om det virket. Tenk om du kunne gå tilbake til halv tre og la være å sende meldingen, la være å si det du sa, la være å gå. Klokka i gangen lover det. Den viser halv tre, akkurat som sist. Den er en god løgner.

For tida går ikke tilbake. Den går rett fram som den alltid gjør, og ser seg ikke om. Det er bare vi som flytter på tallene, sånn som man flytter klokka fem minutter fram i håp om å lure seg selv til å komme tidsnok.

I mars tar de timen igjen. De kommer om natta da også. Ingen spør om du er ferdig med den.

Hvor blir den av?

Jeg har en teori. Jeg tror den ligger på hittegodskontoret i Havnegata, i en eske bakerst, mellom et brudeslør og en enslig vott, og venter på at noen skal komme og si: Unnskyld, jeg tror jeg har mistet en time. Den er omtrent så stor. Jeg hadde den i oktober.` },
      `En slik tekst, som er lett og personlig og leker med en tanke, kalles gjerne et **kåseri**. Det ligner på en artikkel, men det skal ikke informere. Det skal være godt selskap. Skriveren har lov til å overdrive, hoppe fra det ene til det andre og påstå ting som ikke er sant, så lenge leseren er med på leken.`
    ], oppg: [
      { grad: 1, sp: "Finn ett eksempel på hver i kåseriet:\na) besjeling\nb) retorisk spørsmål\nc) tretallsregel", svar: "For eksempel: a) «så angrer den», «later som ingenting». b) «Hva gjør man med en time man får gratis?» c) «la være å sende meldingen, la være å si det du sa, la være å gå»." },
      { grad: 2, sp: "«Den er en god løgner.» Hva er *den*? Er dette en metafor, en besjeling eller begge deler? Begrunn.", svar: "*Den* er klokka i gangen. Setningen sier at klokka *er* en løgner (metafor), og den gir klokka et menneskelig trekk (besjeling). Begge svarene er riktige når de er begrunnet." },
      { grad: 3, sp: "Moren sier «tretti timer på jobb i et døgn på tjuefem». Emine skriver: «Det var en overdrivelse. Det var ikke en stor overdrivelse.» Hva får hun fram med den andre setningen?", svar: "At moren virkelig hadde jobbet svært lenge. Den andre setningen er en underdrivelse som følger opp overdrivelsen, og den gjør det både morsomt og litt alvorlig." },
      { grad: 4, sp: "Rapporten og kåseriet handler om samme time. Sammenlign dem på to punkter. Hvilken av dem sier mest om hvordan det *kjennes* å få en time til?", svar: "Mulige punkter: lengde, virkemidler, stemme, hva som blir gjort med timen. Kåseriet sier mye rett ut og leker med tanken. Rapporten sier bare «Set meg på trappa» og «Fin time». Man kan mene at den ene setningen sier mest, fordi den viser en som bruker timen til ingenting. Man kan også mene at Emine får fram angeren, som rapporten ikke nevner." },
      { grad: 5, sp: "Skriv et dikt eller et kort kåseri om timen som *forsvinner* i mars. Bruk minst tre virkemidler. Sett strek under dem, og skriv i margen hva hvert av dem gjør med leseren.", svar: "Vurder margen like nøye som teksten. «Besjeling: gjør timen til en som går uten å si ha det, og da blir det trist og ikke bare irriterende» er en virkning. «Besjeling: for å gjøre det spennende» er ingen forklaring." }
    ] }
  ],
  sam: ["En sammenligning sier at noe ligner. En metafor sier at noe er noe annet. Besjeling gir ting menneskelige trekk.", "Et symbol er en konkret ting som også står for noe mer.", "Motivet er det vi ser i diktet. Temaet er det diktet dypest sett handler om.", "En tolkning må kunne svare på: Hvor ser jeg det?", "Si alltid hva virkemidlet gjør med leseren: navn, sitat og virkning.", "Når du sammenligner tekster fra ulike tider, bruker du de samme punktene for begge og spør hvorfor de er forskjellige."] };

BOKER["norsk-8"].mer = [...(BOKER["norsk-8"].mer || []), () => [kapittel5]];
}
