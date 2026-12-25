/* Norsk VG2, kapittel 4: språkhistorie og nabospråk (l12-sprakhistorie, l12-fra-norront, l12-nordisk, s12-sprakanalyse). Se merknaden øverst i norsk-12.js. */
{
const { under12, kjede12, BLA12, OKER12, ROD12, GRO12, LIL12, GRA12, BRUN12, nn, sv, da, p12, r12, c12, t12, ark12, brev12, setn12, merk12, lag12, funn12, vers12, tid12, merket12 } = BOKER["norsk-12"].v;

/* Språktre: norrønt/østnordisk */
const tre12 = (() => {
  const k = (x, y, b, navn, f, s = 18) => r12(x - b / 2, y - 18, b, 36, f, 8) + t12(x, y + 6, navn, { s, f: "#fff", v: 700 });
  const l = (a, b, c, d) => p12(`M${a} ${b}C${a} ${(b + d) / 2} ${c} ${(b + d) / 2} ${c} ${d}`, "none", "color-mix(in srgb,var(--ink) 45%,var(--kort))", 3);
  return ark12(640, 330, l(320, 40, 175, 112) + l(320, 40, 490, 112) + l(175, 130, 68, 218) + l(175, 130, 192, 218) + l(175, 130, 308, 218) + l(490, 130, 430, 218) + l(490, 130, 552, 218) + p12("M430 236V286H308V236", "none", ROD12, 3, `stroke-dasharray="7 6"`)
    + k(320, 32, 190, "urnordisk", GRA12, 20) + k(175, 120, 250, "norrønt (vestnordisk)", BRUN12, 19) + k(490, 120, 170, "østnordisk", BRUN12, 19)
    + k(68, 224, 112, "islandsk", BLA12) + k(192, 224, 112, "færøysk", BLA12) + k(308, 224, 96, "norsk", GRO12) + k(430, 224, 96, "dansk", OKER12) + k(552, 224, 104, "svensk", OKER12)
    + t12(369, 312, "dansk skriftspråk i Norge", { s: 18, f: ROD12, v: 700 }), "Språktre. Urnordisk deler seg i norrønt, som ble til islandsk, færøysk og norsk, og østnordisk, som ble til dansk og svensk. En stiplet linje går fra dansk til norsk.");
})();

(BOKER["norsk-12"].mer = [...(BOKER["norsk-12"].mer || []), () => [{ navn: "Fra ek til jeg", f: lag12(4), laer: ["hvordan norsk har utviklet seg fra urnordisk til i dag", "å finne mønstre som gjør norrøne ord lettere å kjenne igjen", "hva som skiller norsk fra svensk og dansk, og hvorfor", "å skrive en språkanalyse med fagbegreper og eksempler"],
  inn: [`*«Bergens Borgere»*, skriver Ludvig Holberg i 1737, er *«en Blanding af allehaande Slags Nationer»*, og derfor *«kand man … ikke undre sig over den Irregularitet, som findes saa vel udi Sprog som Leve-Maader»*. På dagens norsk: Folk i Bergen snakker rart fordi de kommer fra alle kanter.

Det samme kan sies om norsk. Språket vårt er satt sammen av ord fra hedenske forfedre, munker, tyske kjøpmenn, danske embetsmenn og amerikanske strømmetjenester. Endelsene er slitt ned som trinnene i en gammel trapp.`,
    { f: funn12(4, "Bylova for Bergen", [["Skrevet", "vedtatt i 1276, under kong Magnus Lagabøte"], ["Språk", "norrønt"], ["Innhold", "havn, brygger, handel, vakthold og brann"], ["Brukt", "i flere hundre år"], ["Veien hit", "Skrivere kopierte den mange ganger, for den skulle brukes. Den som skrev av den rundt 1590, måtte også oversette den."]]) },
    `Du leser norrønt med ordliste. Det måtte folk i Bergen også, tre hundre år etter at loven kom. I dette kapitlet finner du ut hva som skjedde med språket underveis, og hvorfor vi likevel forstår svensker og dansker ganske bra.`],
  del: [
    { navn: "Den samme byen, åtte hundre år", ferd: ["l12-sprakhistorie"], km: "KM14220 KM14223", inn: [
      `Her er seks setninger fra samme by. Les dem høyt i rekkefølge.`,
      { tab: [["Når", "Setning", "Fra"], ["ca. 1200", "*Gyða segir at þú gakk heim.*", "runepinne på Bryggen"], ["1276", "*en konur allar fare til með … byttum oc vatzsaam*", "Bylova, om brann"], ["1520", "*Thet bekennis wij effter skriffne menn … med thetta wore opne breff*", "brev fra lagmannen"], ["1571", "*Same dag lerde min dotter sin abcbog vd*", "Absalon Pederssøns dagbok"], ["1737", "*den Irregularitet, som findes saa vel udi Sprog som Leve-Maader*", "Holberg om Bergen"], ["i dag", "*Eg åt et eple, men bare itt.*", "bergensk talemål"]], t: "Setningen fra 1276 betyr «og alle kvinner skal komme til med bøtter og vannkar»." },
      `Noe skjer mellom andre og fjerde linje. I 1276 står det *konur allar* med endelser. I 1571 kunne setningen nesten stått i en slurvete melding: *Same dag lerde min dotter*. Den er mer enn 450 år gammel og lett å lese. Den er riktignok ikke helt norsk, for Absalon skrev dansk, men han lot norske former slippe inn: *Same dag* og *dotter*.`,
      `### Språkperiodene`,
      { f: tid12(200, 2030, [[200, "urnordisk|200–700", GRA12, 1, 60], [700, "norrønt|700–1350", BRUN12, 0, 60], [1350, "mellomnorsk|1350–1536", BLA12, 1, 0], [1536, "moderne|norsk", GRO12, 0, 60]], { alt: "Tidslinje over språkperiodene: urnordisk fra omtrent 200, norrønt fra omtrent 700, mellomnorsk fra omtrent 1350 og moderne norsk fra omtrent 1536.", h: 190 }), t: "Årstallene er runde. Ingen la seg på urnordisk og våknet på norrønt." },
      `**Urnordisk** (ca. 200–700) kjenner vi nesten bare fra korte runeinnskrifter med det eldste runealfabetet, som hadde 24 tegn. Den mest kjente sto på et gullhorn fra 400-tallet, funnet ved Gallehus i Danmark: *ek hlewagastiR holtijaR horna tawido*. Vanligvis blir den tolket som «Jeg, Lægjest, Holts sønn, laget hornet». Ordene er lange, og verbet står til slutt. *Horna* ble seinere til *horn*. Mellom omtrent 500 og 700 falt mange trykksvake vokaler bort, og ordene krympet.

**Norrønt** (ca. 700–1350) har du møtt på pinnene og i sagaene. Runealfabetet ble kortet ned til 16 tegn. Med kristendommen kom det latinske alfabetet, og da kunne man skrive lange tekster på skinn.

**Mellomnorsk** (ca. 1350–1536) er tida da endelsene ble ryddet bort. *Þú* ble *du*, *þak* ble *tak*, og kasus forsvant bit for bit. Dansk og svensk gikk samme vei, dansk først. Islandsk har beholdt alle fire kasus til i dag.

**Moderne norsk** regnes fra omtrent 1536. Da snakket folk norske dialekter, men skriftspråket var dansk.`,
      { f: tre12, t: "De nordiske språkene. Den stiplede linja er grunnen til at norsk ligner mer på dansk i skrift enn treet skulle tilsi." },
      `### Hvorfor sluttet vi å skrive norsk?

Det finnes ikke én årsak. Flere ting trakk i samme retning:

- **Svartedauden** kom til Norge i 1349. Mange av dem som kunne skrive, døde. De som lærte det etterpå, hadde færre å lære av.
- **Unionen med Danmark** fra slutten av 1300-tallet flyttet kongen og kanselliet til København. Brev fra makten kom på dansk.
- **Reformasjonen** i 1536–37 gjorde Bibelen og salmene tilgjengelige på morsmålet. Men i Norge kom de på dansk, for ingen oversatte dem til norsk.
- **Boktrykkerkunsten** gjorde det dyrt å være liten. Den første boka som ble trykt i Norge, kom i 1643. Før det måtte alt trykkes i utlandet.

De siste brevene på norsk er fra omtrent 1550. Etter det var skriftspråket dansk, og folk snakket norsk hjemme. At man skrev ett språk og snakket et annet, var ikke så rart som det høres ut. Den som var utdannet, hadde lært å skrive latin først.`,
      { regel: `**Flere grunner, én virkning.** Når du forklarer en språkendring, ser du etter *flere* årsaker som drar i samme retning. Unngå setninger som begynner med «Årsaken var».`, navn: "Å forklare endring" },
      `### Ordene kom med folk

Et lånord er et spor etter et møte.`,
      { tab: [["Møte", "Når", "Ord"], ["Kirken (latin og gresk)", "fra ca. 1000", "prest, engel, alter, kloster"], ["Hansaen (nedertysk)", "ca. 1300–1600", "betale, frakt, borger, snakke, bukse, bli"], ["Hoff og embetsmenn (fransk)", "1600–1700-tallet", "parfyme, sjåfør (seinere), adjø"], ["Handel, idrett, film, nett (engelsk)", "1800-tallet til nå", "sykkel, teip, streame"]], t: "Resten er stort sett *arveord* som har fulgt språket hele tiden: hånd, mor, ku, stein." },
      `Det nedertyske laget er det tykkeste. Rundt en tredel av de vanligste ordene våre er regnet for å komme derfra. *Borgeren betalte frakten og snakket om frihet*: Alle de fem innholdsordene i den setningen er lånt fra nedertysk.

I Bergen satt tyske kjøpmenn på Bryggen fra 1300-tallet, og det tyske kontoret ble ikke avviklet før i 1754. De hadde egne kirker og fikk ikke gifte seg med bergensere. Det hjalp ikke. Folk som handler med hverandre, må snakke sammen. Etter hvert smittet det også over på grammatikken: Bergensk har i dag bare to kjønn, og det heter *jenten* og *solen*. Når mange skal lære et språk som voksne, er kjønn noe av det første som ryker, for man blir forstått uansett.`,
      { visste: `På 1580-tallet var Morten Nilssøn byskriver i Bergen. Han skrev av den gamle bylova på norrønt og satte en oversettelse ved siden av. Loven gjaldt fortsatt, men de som skulle dømme etter den, forsto den ikke lenger uten hjelp.` },
      { eks: `Hvordan kan du bruke bylova til å vise at norsk har endret seg? Skriv ett avsnitt.`, los: [
        `**Velg få ord.** *En konur allar fare til með … byttum oc vatzsaam.*`,
        `**Finn det som er likt.** *Allar – alle*, *fare – fare*, *með – med*, *byttum – bøtter*, *vatz- – vass-/vann-*.`,
        `**Finn det som er borte.** *-um* i *byttum* er dativ flertall. I dag heter det *med bøtter*, uten noen egen form etter *med*.`,
        `**Knytt det til perioden.** «I 1276 krevde *med* dativ, og derfor står det *byttum*. Endelsen forsvant i mellomnorsk tid, og på moderne norsk er det bare *med* som viser sammenhengen. Ordet er altså det samme, men grammatikken rundt det er slitt bort.»`] }
    ], oppg: [
      { grad: 2, sp: `Se på setningene fra Bergen. Hvilken bokstav fra norrønt finner du i den første, men ikke i de tre siste? Hva er den blitt til?`, svar: `*Þ* (thorn) i *þú*. Den er blitt til *t* eller *d*: *þú* er blitt *du*. I 1520 skrives den fortsatt *th* i *thet* og *thetta*, men lyden var nok allerede borte.` },
      { grad: 4, sp: `Absalon Pederssøn skriver *Same dag* og *dotter*, mens dansk på samme tid gjerne hadde *Samme dag* og *Daatter*. Hva kan slike småting fortelle en språkforsker, og hva kan de ikke fortelle?`, svar: `De kan vise at norsk talemål skinte gjennom, og at skriveren ikke hadde en fast norm. Finnes det mange slike trekk i samme tekst, blir tolkningen sikrere. Ett enkelt ord kan være en skrivefeil eller en vanlig variant på den tiden, for stavemåten var ikke bestemt. De kan heller ikke fortelle hvordan alle i Bergen snakket, bare noe om den ene som holdt pennen.` },
      { grad: 5, sp: `*«Norge mistet skriftspråket sitt på grunn av svartedauden.»* Skriv om påstanden slik at en historiker ville godtatt den, og begrunn endringene på 150 ord.`, svar: `Eksempel: «Svartedauden var én av flere årsaker til at norsk forsvant som skriftspråk.» Pesten tok mange skrivekyndige, men brev ble skrevet på norsk i 200 år etterpå. Uten unionen, med kongemakt og kanselli i København, kunne språket ha overlevd. Reformasjonen gjorde dessuten dansk til språket i kirken. «Mistet på grunn av» gir inntrykk av ett slag, mens det var en langsom overgang med flere krefter i samme retning.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Slitte endelser", ferd: ["l12-fra-norront"], km: "KM14220 KM14215", inn: [
      `Språk endrer seg etter mønstre. Når én lyd endrer seg, gjør den det som regel i alle ord der den står på samme sted. Derfor kan du lære deg et lite antall regler og plutselig kjenne igjen flere hundre norrøne ord.`,
      { tab: [["Endring", "Norrønt", "Nynorsk", "Bokmål"], ["*þ* og *ð* forsvant", "þú, faðir, þing", "du, far, ting", "du, far, ting"], ["-r i subjektet falt bort", "hestr, dagr, ulfr", "hest, dag, ulv", "hest, dag, ulv"], ["diftongene", "steinn, lauss, heyra", "stein, laus, høyre", "sten/stein, løs, høre"], ["*hv-* først i ord", "hvat, hvítr", "kva, kvit", "hva, hvit"], ["trykksvake endelser", "augu, vika, kirkja", "auge, veke, kyrkje", "øyne, uke, kirke"]], t: "Nynorsk ligger ofte nærmere norrønt fordi Aasen bygde på dialektene. Det er likevel et moderne språk, bygd på talemålet på 1800-tallet." },
      { regel: `Prøv dette når et norrønt ord virker fremmed:

1. Bytt *þ* med *t* eller *d*, og *ð* med *d* eller ingenting.
2. Stryk en *-r* på slutten.
3. Si ordet høyt, helst på dialekt.
4. Prøv om det finnes i sammensetninger. *Kaupa* gjemmer seg i *kjøpe*, og i det islandske *kaupmaður*.`, navn: "Fire prøver" },
      `### Hvem så hvem?

I norrønt viste endelsen hvem som gjorde hva. Derfor betyr disse to setningene det samme:`,
      { f: setn12([["Úlfr", "nominativ", BLA12], ["sér", "ser", GRA12], ["mann.", "akkusativ", ROD12]], 24), t: "«En ulv ser en mann.»" },
      { f: setn12([["Mann", "akkusativ", ROD12], ["sér", "ser", GRA12], ["úlfr.", "nominativ", BLA12]], 24), t: "Fortsatt «En ulv ser en mann». *Úlfr* har *-r* og er subjekt uansett hvor det står." },
      `Prøv det samme på moderne norsk, og mannen får et helt annet problem. *En mann ser en ulv* er ikke det samme som *En ulv ser en mann*. Da endelsene ble borte, måtte noe annet ta over jobben. Det ble plassen i setningen, og små ord som *til*, *med* og *av*. Norsk ble et språk der rekkefølgen betyr mer.

Er endringen da et tap? Skaldene mistet et verktøy, for nå kunne de ikke lenger strø ordene fritt utover i strofen. Til gjengjeld slapp barna å lære sju ulike former av ordet *hest*. Språk blir sjelden bedre eller dårligere av å endre seg. Det de mister ett sted, bygger de opp et annet.`,
      `### Rester du bruker hver dag

Kasus er ikke helt borte. Du har fossiler i setningene dine:`,
      { tab: [["Rest", "Eksempel", "Forklaring"], ["Pronomen", "jeg – meg, hun – henne", "subjektsform og objektsform er bevart"], ["Genitiv etter *til*", "til fjells, til sengs, til havs", "*til* krevde genitiv i norrønt"], ["Gammel dativ", "i live, på tide, av gårde", "*-e* var dativendelse i entall"], ["Levende dativ", "egen form etter *i*, *på* og *med*", "finnes i noen dialekter, blant annet i indre Trøndelag, mest hos eldre"]] },
      `Når noen sier at det heter *til sjøs* «fordi det bare er sånn», er det altså feil. Det er sånn fordi *til* krevde genitiv, og det var alle enige om på 1200-tallet.`,
      `### Når ordet er det samme, men betydningen har flyttet seg

De farligste ordene i en norrøn tekst er dem du tror du kan. Lyden er lett å kjenne igjen, men innholdet kan ha vandret langt på åtte hundre år. *Drengr* er blitt *dreng*, men i sagaene er en god *drengr* en modig og hederlig mann, ikke en gårdsgutt. *Fe* betydde husdyr og eiendom, og siden kyr var penger, kan det ofte oversettes med *rikdom*. Det husker du fra Håvamål. *Bóndi* var husherre og fri mann, og ordet sier mer om rang enn om traktor.

Betydninger endrer seg også etter mønstre. Noen ord blir *snevrere*: Norrønt *dýr* kunne brukes om ville dyr flest, men mange steder i landet er *dyret* i dag elgen eller hjorten. Andre blir *videre*: Et *ting* var en forsamling, og så saken den behandlet, og til slutt hva som helst. Noen synker i rang. *Kjerring* var lenge et ord for ei gammel kone uten at noen ble fornærmet. Prøv det ikke i dag.

Når du oversetter, bør du derfor slå opp også de ordene du er sikker på. Det tar ett minutt og redder ofte hele tolkningen.`,
      { eks: `Hva betyr setningen, og hvilke lydendringer viser den? *Þeir sigla heim ok kaupa korn.*`, los: [
        `**Kjenn igjen.** *Heim* og *korn* er som før. *Ok* er *og*.`,
        `**Bruk reglene.** *Þeir*: *þ* blir *d*, *-r* faller bort, og vi får *dei*. Bokmålsformen *de* har dessuten mistet diftongen.`,
        `**Verbene.** *Sigla* er *segle*/*seile*, *kaupa* er *kjøpe*. I norrønt sto det *þeir sigla* i flertall, men *hann siglir* i entall. I dag er formen den samme.`,
        `**Oversett.** «De seiler hjem og kjøper korn.» Tre endringer: þ til d, tap av -r, og tap av personbøyning i verbet.`] },
      { feil: `«Nynorsk er det samme språket som norrønt.»`, rett: `Nynorsk har beholdt flere *trekk*, for eksempel diftonger og *kv-* av *hv-*, men kasus, personbøyning og mye av ordforrådet er borte. En nordmann med nynorsk som hovedmål trenger også ordliste til sagaene. En islending klarer seg langt bedre, for islandsk har beholdt det meste av bøyningen.` },
      { tenk: `Dansk har mistet flere endelser enn norsk, og engelsk har mistet nesten alle. Betyr det at dansk og engelsk er enklere språk?`, svar: `Enklere å bøye, men ikke nødvendigvis enklere totalt. Engelsk har strengere ordstilling, mange faste uttrykk og en stavemåte som følger uttalen dårlig. Dansk har komplisert uttale. Når et språk mister endelser, må meningen vises på andre måter, og de må også læres.` }
    ], oppg: [
      { grad: 3, sp: `Forklar hvorfor det heter *til fjells*, men *på fjellet*. Finn tre andre uttrykk av samme slag.`, svar: `*Til* krevde genitiv i norrønt, og *-s* er rester av genitivsendelsen. *På* krevde ikke genitiv, og derfor er det ingen *-s*. Andre eksempler: til sjøs, til lands, til bords, til sengs, til havs, til topps, til skogs.` },
      { grad: 4, sp: `Oversett til bokmål, og forklar to lydendringer: *Kona átti tvau hús ok góðan hest.*`, svar: `«Kona eide (hadde) to hus og en god hest.» *Góðan* har mistet *ð* og akkusativendelsen *-an* og er blitt *god*. *Ok* er blitt *og*. *Tvau* er intetkjønn av «to», og i dag bøyer verken bokmål eller nynorsk tallet etter kjønn. *Kona* er nesten uendret, og bokmål har både *kona* og *konen*.` },
      { grad: 5, sp: `«Språket forfaller.» Slik har voksne klaget så lenge vi har skriftlige kilder. Bruk kunnskapen om overgangen fra norrønt til norsk til å drøfte påstanden på 200 ord.`, svar: `Fra et norrønt ståsted er alt vi skriver, forfall: Kasus er borte, og verbene er strippet. Likevel kan vi si det samme, bare med andre midler, som ordstilling og preposisjoner. Endring er altså ikke det samme som tap. På den andre siden kan noe gå tapt på kort sikt: Eldre tekster blir vanskeligere å lese, og folk kan misforstå hverandre i overgangen. En rimelig konklusjon er at klagen forteller mer om den som klager, enn om språket, men at det er en god grunn til å holde skriftspråket ganske stabilt.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Tre språk om en brann", ferd: ["l12-nordisk"], km: "KM14220 KM14223", inn: [
      `Bylova fra 1276 har et eget kapittel om hva folk skal gjøre når det brenner. Her er innholdet fortalt på fire skriftspråk i dag:`,
      { rad: [{ f: brev12(`Når klokkene ringer, skal alle løpe dit det brenner. Kvinnene tar med bøtter, og to menn bærer økser. Den som ikke hjelper til, må betale en bot.`, { topp: "Bokmål", b: 300 }) }, { f: brev12(nn(`Når klokkene ringjer, skal alle springe dit det brenn. Kvinnene tek med bøtter, og to menn ber økser. Den som ikkje hjelper til, må betale ei bot.`), { topp: "Nynorsk", b: 300 }) }] },
      { rad: [{ f: brev12(sv(`När klockorna ringer ska alla springa dit där det brinner. Kvinnorna tar med sig hinkar, och två män bär yxor. Den som inte hjälper till måste betala böter.`), { topp: "Svensk", b: 300 }) }, { f: brev12(da(`Når klokkerne ringer, skal alle løbe derhen, hvor det brænder. Kvinderne tager spande med, og to mænd bærer økser. Den, der ikke hjælper til, skal betale en bøde.`), { topp: "Dansk", b: 300 }) }], t: "Fire skriftspråk, og en nordmann kan lese alle. Det er ganske uvanlig i verden." },
      `Forskjellene ser tilfeldige ut, men de følger mønstre. Skal du skrive om dem, må du først vite *hvilket nivå* i språket de gjelder.`,
      { tab: [["Nivå", "Norsk", "Svensk", "Dansk"], ["**Lyd og bokstav**", "løpe, bot, øks", "löpa, bot, yxa (ä, ö)", "løbe, bøde, økse (b, d, g)"], ["**Lyd: diftonger**", "stein, øy, laus (nynorsk)", "sten, ö, lös", "sten, ø, løs"], ["**Bøyning**", "klokkene, å kaste", "klockorna, att kasta", "klokkerne, at kaste"], ["**Setning**", "den røde bilen", "den röda bilen", "den røde bil"], ["**Ordforråd**", "gutt, vindu, bøtte", "pojke, fönster, hink", "dreng, vindue, spand"]] },
      `**Harde og bløte konsonanter.** Dansk har *b, d, g* etter vokal der norsk og svensk har *p, t, k*: *tape – tabe*, *gate – gade*, *kake – kage*. Dette er det sikreste tegnet på dansk tekst. Det er også derfor Holberg skriver *gaae* og *Skibe*, selv om bergenserne rundt ham sa *skip*.

**Dobbel bestemming.** Norsk og svensk sier at noe er bestemt to ganger, både med *den* og med endelsen: *den gode mannen*. Dansk nøyer seg med én: *den gode mand*. I formell bokmål finnes den danske varianten fortsatt: *Det hvite hus*, *den annen verdenskrig*.

**Endelser.** Svensk har beholdt flest: *flickor*, *bilar*, *kastar*. Bokmål og dansk har *-e* og *-er* nesten overalt. Nynorsk ligger mellom: *bilar*, *jenter*, *kastar* eller *kaster*.

**Kjønn.** Svensk og dansk har to kjønn i skrift. Nynorsk har tre, og bokmål kan ha to eller tre.`,
      `### Historien bak mønstrene

Hvorfor skriver vi nesten som dansker og snakker mer som svensker? Skriften kom fra København. Fra 1500-tallet til langt ut på 1800-tallet var det skrevne språket i Norge dansk, og bokmål vokste fram ved å fornorske det. Talen fulgte sin egen vei. Der har norsk og svensk mye felles, blant annet to tonelag: *bønder* og *bønner* skilles med melodien.

Noen kaller derfor norsk «dansk uttalt på svensk». Det er morsomt og ikke helt galt, men det gjelder bare bokmål, og det glemmer at mange dialekter har trekk verken dansk eller svensk har.`,
      `### Hvem forstår hvem?

Det høres rimelig ut at en nordmann forstår en danske like godt som dansken forstår nordmannen. Slik er det ikke. I undersøkelser gjør nordmenn det gjennomgående best når ungdom fra Skandinavia skal forstå nabospråkene. Én forklaring er geografien i språket: Norsk ligger i midten, med dansk ordforråd og en uttale som ligner svensk. En annen er vanen. Den som vokser opp med to skriftspråk og et par hundre dialekter, lærer tidlig å høre gjennom forskjeller.

Dansk er lettest å lese og vanskeligst å høre. Det skyldes at uttalen har forandret seg mye mer enn skriften. En dansk side fra en avis er nesten bokmål. Den samme siden lest høyt i fart er noe helt annet.

Likheten er såpass stor at den står i loven. Etter språklova fra 2021 har alle rett til å bruke svensk eller dansk når de skriver til det offentlige i Norge. Det gjelder ikke tysk eller engelsk.`,
      `### Tallene, og andre feller

Dansk har beholdt en gammel måte å telle på. *Tres* (60) er en forkortelse av *tresindstyve*, «tre ganger tjue». *Halvtreds* (50) er «halvtredje ganger tjue», altså to og en halv ganger tjue. *Halvfems* (90) er «halvfemte ganger tjue», fire og en halv ganger tjue. Systemet er helt logisk når du først vet det, og det vet de færreste dansker. På dansk skriver man også tallene med eneren først: *femoghalvtreds* er 55. Eldre nordmenn sier fortsatt *femogfemti*, men skolen gikk over til *femtifem* i 1951.

Med svensk er problemet det motsatte. Språket ser fremmedere ut enn det er, på grunn av *ä*, *ö* og *och*. Leser du høyt med norsk uttale, faller det meste på plass.

Så er det ordene som ligner, men lurer deg:`,
      { tab: [["Ord", "Betyr på norsk", "Betyr på nabospråket"], ["rolig", "stille", "svensk *rolig*: morsom"], ["glass", "til å drikke av", "svensk *glass*: iskrem"], ["frokost", "første måltid", "dansk *frokost*: lunsj"], ["grine", "gråte", "dansk *grine*: le"], ["rar", "underlig", "dansk *rar*: snill, hyggelig"]], t: "Falske venner. Den siste kan ødelegge en middag." },
      { regel: `1. Les hele avsnittet uten å stoppe.
2. Les det vanskeligste stedet høyt.
3. Prøv å bytte bokstaver: *b, d, g* med *p, t, k* i dansk, *ä* og *ö* med *æ/e* og *ø* i svensk.
4. Slå opp høyst fem ord, og ta med dem som ligner mistenkelig mye på norske.`, navn: "Å lese en nabotekst" },
      { tenk: `Islandsk og norsk kommer fra det samme norrønte språket, mens svensk hører til den østnordiske greina. Hvorfor forstår vi likevel svensker mye bedre enn islendinger?`, svar: `Slektskap er ikke det samme som likhet i dag. Norsk, svensk og dansk har vært i tett kontakt i hundrevis av år, har mistet de samme endelsene og har lånt de samme nedertyske ordene. Islandsk har stort sett beholdt bøyningen og laget egne ord i stedet for å låne. Greinene på språktreet viser opphavet, men ikke hvor mye språkene har påvirket hverandre etterpå.` }
    ], oppg: [
      { grad: 2, sp: `Finn i den danske teksten om brannen:

a) to ord med bløt konsonant der norsk har hard
b) et annet ord for *bøtte*
c) et sted der dansk setter komma og norsk også gjør det`, svar: `a) *løbe* og *bøde*. b) *spande* (flertall av *spand*). c) For eksempel etter leddsetningen først: «Når klokkerne ringer, skal alle …» Også mellom de to helsetningene foran *og*.` },
      { grad: 4, sp: `Noen mener at svenske og danske tekster ikke bør oversettes i norsk skole, slik at elevene blir bedre i nabospråkene. Skriv ett argument for, ett motargument og en avveining, til sammen 120–150 ord.`, svar: `For: Man lærer nabospråk av å møte dem, og det skrevne språket er lett tilgjengelig med litt øving. Mot: En krevende tekst blir enda vanskeligere, og elever som strever med lesing eller er nye i norsk, kan falle av. Avveining: Korte tekster på originalspråket med noen få ordforklaringer gir øving uten at innholdet forsvinner, mens lange romaner kan leses oversatt.` },
      { grad: 5, sp: `*«Norsk er dansk uttalt på svensk.»* Undersøk påstanden med minst fire eksempler fra de fire tekstene om brannen. Hva treffer den, og hva går den glipp av? Skriv omtrent 200 ord.`, svar: `Treffer: Bokmål og dansk har svært like ord og endelser i skrift (*klokkene – klokkerne*, *hjelper – hjælper*, *kvinnene – kvinderne*), og norsk og svensk deler uttale og tonelag, og også dobbel bestemming og harde konsonanter (*løpe – löpa*). Glipper: Nynorsk passer dårlig (*brenn*, *ringjer*, *ikkje*), og dialektene enda dårligere. Norsk har diftonger som verken dansk eller svensk har i skrift. Påstanden handler egentlig om ett av de to skriftspråkene våre.` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Slik skriver du en språkanalyse", ferd: ["s12-sprakanalyse"], km: "KM14220 KM14221", inn: [
      `«Svensk og norsk er ganske like, men noen ord er litt forskjellige.» Setningen er sann og helt uten verdi. En språkanalyse sier *hva* som er forskjellig, *viser* det, *navngir* det og *forklarer* det:`,
      { f: kjede12("Et avsnitt i språkanalysen", [["Påstand", "ett trekk,|ett nivå", BLA12], ["Eksempel", "fra begge|språk", OKER12], ["Forklaring", "med rett|fagbegrep", GRO12], ["Historie", "hvorfor det|ble slik", LIL12]]) },
      { eks: `Lag et analyseavsnitt om *løpe – løbe* og *bot – bøde*.`, los: [
        `**Påstand.** Dansk har stemte konsonanter etter vokal der norsk har ustemte.`,
        `**Eksempel.** I teksten om brannen står det *løpe* på bokmål og *løbe* på dansk, *bot* og *bøde*.`,
        `**Forklaring.** *P, t, k* er ustemte, *b, d, g* er stemte. Det er en systematisk lydforskjell, og den gjelder ikke bare disse to ordene: *tape – tabe*, *kake – kage*.`,
        `**Historie.** Norrønt hadde *hlaupa* og *kaka* med ustemt konsonant. Det er altså dansk som har endret seg, ikke norsk. Da de harde konsonantene kom inn i norsk skrift i 1907, var det en tilpasning til norsk uttale.`] },
      `Legg merke til siste ledd. *Hvem har endret seg?* er det spørsmålet som løfter en språkanalyse. Norrønt er dommeren: Finner du formen der, vet du hvilket språk som har beholdt den.`,
      { les: "Klokker, kvinner og bøter", av: "Hel språkanalyse, skrevet for boka", tekst: `Bylova fra 1276 og en moderne norsk tekst om det samme er skrevet med omtrent sju hundre og femti års mellomrom. Likevel er mange av ordene de samme. I lova heter det at «konur allar fare til», og hvert av de ordene finnes ennå: *koner*, *alle*, *fare*, *til*. Når setningen likevel virker fremmed, skyldes det mest bøyningen.

Det tydeligste skillet er at norrønt hadde kasus. Kvinnene skal komme «með byttum», og endelsen *-um* viser at ordet står i dativ flertall fordi preposisjonen *með* krever det. På moderne norsk er endelsen borte, og det heter bare «med bøtter». Det samme skjedde i svensk og dansk, der det heter «med hinkar» og «med spande». Tapet av kasus er altså felles for fastlandet i Norden. Islandsk har beholdt det.

På andre punkter skiller de moderne språkene lag. Svensk har fortsatt ulike flertallsendelser for ulike ord, som i *klockor* og *hinkar*, mens bokmål har *-er* i begge: *klokker*, *bøtter*. Bokmål ligger her nær dansk. Det er ikke fordi folk i Norge snakket slik, men fordi bokmål er bygd på dansk skriftspråk. Mange norske dialekter skiller fortsatt mellom *hestar* og *jenter*, og det gjør nynorsk også.

Sammenligningen viser dermed to ulike historier. I grammatikken har norsk, svensk og dansk gått samme vei bort fra norrønt. I skriften er forskjellene mellom dem et resultat av politikk: hvem som styrte hvor, og hvem som trykte bøkene.` },
      { feil: `«Norrønt er et mer avansert språk enn norsk, for det har fire kasus.»`, rett: `Beskriv, ikke vurder. «Norrønt markerer setningsledd med kasus, mens moderne norsk i hovedsak bruker ordstilling og preposisjoner.» Da sier du noe som kan sjekkes.` },
      `### Hvor mye historie skal du ha med?

Den historiske forklaringen er det leddet elever oftest hopper over, og det de oftest bommer på. Tre råd hjelper. Forklar bare det du nettopp har vist et eksempel på, ellers blir det en foredragsbit som henger løst. Skill også mellom det du vet, og det du bare slutter deg til ut fra eksemplene: *Trolig* og *kan henge sammen med* er gode ord her, for de viser at du kjenner grensen. Og bruk perioden som adresse, ikke som årsak. «Dette skjedde i mellomnorsk tid» sier når, men ikke noe mer enn det. Hvorfor det skjedde, er et annet spørsmål, og noen ganger er det ærlige svaret at forskerne ikke er enige ennå.

`+`Analysen over tar for seg to trekk og ikke ti. Hvert avsnitt begynner med påstanden, slik at leseren vet hva eksemplene skal vise, og eksemplene er satt i kursiv eller sitattegn så leseren ser hva som er språk, og hva som er omtale av språk. Bruk det grepet selv, for det sparer deg for mange misforståelser: *Hest er et dyr*, men «*hest* er et substantiv».`
    ], oppg: [
      { grad: 2, sp: `Hvilket nivå i språket gjelder hver forskjell? Velg mellom lyd, bøyning, setning og ordforråd.

a) svensk *pojke* – norsk *gutt*
b) dansk *kage* – norsk *kake*
c) svensk *bilar* – bokmål *biler*
d) dansk *min hund* – norsk *hunden min*`, svar: `a) Ordforråd. b) Lyd. c) Bøyning. d) Setning (ordstillingen, og at substantivet står i bestemt form på norsk).` },
      { grad: 3, sp: `Skriv et analyseavsnitt på 80–120 ord om *flickorna – jentene*. Bruk påstand, eksempel, forklaring og historie.`, svar: `Eksempel: «Svensk har beholdt flere flertallsendelser enn bokmål. Det heter *flickorna*, men *bilarna*, mens bokmål har *jentene* og *bilene*. Forskjellen gjelder bøyningen: Svensk viser hvilken gruppe substantivet hører til, og bokmål gjør det stort sett ikke. I norrønt var det også ulike endelser for hunkjønn og hankjønn. Svensk har derfor bevart et gammelt skille som bokmål mistet, blant annet fordi bokmål bygger på dansk skriftspråk.»` },
      { grad: 4, sp: `Her er et avsnitt med to svakheter: «Dansk er mer moderne enn norsk, for der har de tatt bort dobbel bestemming. Det heter *den røde bil*. Det er mye mer effektivt.» Finn dem, og skriv avsnittet om.`, svar: `Svakhet 1: *Moderne* og *effektivt* er vurderinger, ikke beskrivelser. Svakhet 2: Det mangler eksempel fra norsk, så leseren ser ikke hva som er forskjellig. Forslag: «Dansk markerer bestemthet én gang når det står et adjektiv foran substantivet, mens norsk gjør det to ganger. Det heter *den røde bil* på dansk og *den røde bilen* på norsk. Trekket kalles dobbel bestemming og finnes også i svensk.»` },
      { grad: 5, sp: `Velg to nettsider om det samme temaet, én norsk og én svensk eller dansk (for eksempel om sykling, råd ved forkjølelse eller en oppskrift). Skriv en språkanalyse på 300–400 ord der du går inn på minst to nivåer, og bruk norrønt som dommer minst én gang.`, svar: `Se etter dette i svaret ditt: Er hvert avsnitt bygd rundt ett trekk? Er alle eksempler hentet fra tekstene og markert? Er fagbegrepene riktige (stemt/ustemt, diftong, dobbel bestemming, bøyning, ordforråd)? Er historien brukt til å forklare, ikke bare som pynt til slutt? Er kildene oppgitt med adresse og dato?` }
    ], antall: [1, 1, 1, 1, 1] },
    { navn: "Test deg selv: tre eventyr fra 1800-tallet", ferd: [], km: "KM14220 KM14221", inn: [
      `Her er begynnelsen på tre fortellinger, en dansk, en norsk og en svensk. De er trykt med stavemåten fra sin egen tid, og de er ikke oversatt til norsk.`,
      { les: "Prindsessen paa Ærten", av: "H.C. Andersen, dansk, 1835", tekst: da(`Der var engang en Prinds; han vilde have sig en Prindsesse, men det skulde være en rigtig Prindsesse. Saa reiste han hele Verden rundt, for at finde saadan en, men allevegne var der noget i Veien, Prindsesser vare der nok af, men om det vare rigtige Prindsesser, kunde han ikke ganske komme efter, altid var der noget, som ikke var saa rigtigt. Saa kom han da hjem igjen og var saa bedrøvet, for han vilde saa gjerne have en virkelig Prindsesse.`) },
      { les: "Smørbuk", av: "Asbjørnsen og Moe, norsk, 1840-årene", tekst: `Der var engang en Kjærring som sad og bagte. Hun havde en liden Gut, han var saa tyk og fed og vilde saa gjerne have god Mad, og derfor kaldte hun ham Smørbuk; og saa havde hun en Hund de kaldte Guldtand. Ret som det var, satte Hunden i at gjø.

«Spring ud, du Smørbukken min,» sagde Kjærringen, «og se efter, hvem det er Guldtand gjør paa.»` },
      { les: "Nils Holgerssons underbara resa", av: "Selma Lagerlöf, svensk, 1906", tekst: sv(`Det var en gång en pojke. Han var så där en fjorton år gammal, lång och ranglig och linhårig. Inte stort dugde han till: han hade mest av allt lust att sova och äta, och därnäst tyckte han om att ställa till odygd.

Nu var det en söndagsmorgon, och pojkens föräldrar höllo på att göra sig i ordning för att gå i kyrkan. Pojken själv satt i skjortärmarn på bordskanten och tänkte på hur lyckligt det var, att både far och mor gingo sin väg, så att han skulle få rå sig själv under ett par timmar.`) },
      { f: merket12([["Der var engang", "dansk", OKER12], ["Der var engang", "norsk", GRO12], ["Det var en gång", "svensk", BLA12]]), t: "Tre måter å begynne på. To av dem er helt like i skrift." },
      `Noen ord til hjelp: *vare* (gammel dansk flertallsform av *var*), *komme efter* (finne ut av), *odygd* (ugagn), *höllo* og *gingo* (gammel svensk flertallsform av *höll* og *gick*), *rå sig själv* (bestemme selv).

### Se etter dette først

- Asbjørnsen og Moe skrev dansk rettskriving. Likevel er noe norsk. Hvilke ord kunne H.C. Andersen neppe ha brukt? Hvor står eiendomsordet i *Smørbukken min*?
- Den svenske teksten er yngst, men har likevel former som virker gamle. Verbet får en egen endelse når subjektet er flertall. Det samme gjør *vare* i den danske. I vanlig svensk skrift forsvant slike former først rundt midten av 1900-tallet, lenge etter at folk hadde sluttet å si dem.
- Alle tre begynner med samme formel, men ordene i formelen er ulike. *Der var* eller *det var*?
- Hvem hører du? Andersen tuller med gjentakelsen av *Prindsesse*, og Lagerlöf er ironisk i småordene. Tone er også språk, og den kan du skrive om hvis du finner ordene som lager den.`,
      { les: "Fra et svar", av: "Mønstersvar laget for boka", tekst: `Både «Prindsessen paa Ærten» og «Smørbuk» er skrevet med dansk rettskriving. Det heter *bagte* og *Mad* i «Smørbuk», ikke *bakte* og *mat*, og begge tekstene har stor forbokstav i substantivene. Leser man bare ord for ord, er det vanskelig å si hvilken av tekstene som er norsk.

Forskjellen kommer fram på andre nivåer. Setningen «Spring ud, du Smørbukken min» har norsk ordstilling, for eiendomsordet står etter substantivet, og substantivet står i bestemt form. På dansk ville det vært «min Smørbuk». Ordvalget peker samme vei. *Kjærring* er norsk talemål, og *Ret som det var* er en muntlig vending.

Asbjørnsen og Moe skrev altså et språk som så dansk ut og hørtes norsk ut. Det kan forklares med situasjonen de sto i. I 1840-årene fantes det ikke noe annet skriftspråk å bruke, men de ville ha med tonen til dem som fortalte. Løsningen var å la ordene være danske og setningene norske.` }
    ], oppg: [
      { grad: 1, sp: `Finn det svenske ordet for a) *gutt*, b) *kirke*, c) *foreldre* og d) *søndag morgen* i teksten av Selma Lagerlöf.`, svar: `a) pojke, b) kyrka (i teksten *kyrkan*), c) föräldrar, d) söndagsmorgon.` },
      { grad: 2, sp: `Oversett de to første setningene om Nils til dagens norsk.`, svar: `For eksempel: «Det var en gang en gutt. Han var omtrent fjorten år gammel, lang og ulenkelig og med lyst hår.» *Linhårig* betyr at håret er lyst som lin.` },
      { grad: 3, sp: `*Vare*, *höllo* og *gingo* viser samme trekk. Hva er det, og hvor i denne boka har du sett det før? Bruk fagbegrepet.`, svar: `Personbøyning (her: tallbøyning) av verbet. Verbet hadde egen form når subjektet sto i flertall. Norrønt hadde det samme: *hann siglir*, men *þeir sigla*. Norsk, svensk og dansk har alle mistet trekket, men det holdt seg lenge i skrift.` },
      { grad: 4, sp: `Se på mønstersvaret. Hvilke tre av de fire leddene i et analyseavsnitt finner du i det midterste avsnittet, og hvor kommer det fjerde?`, svar: `Påstand: «Forskjellen kommer fram på andre nivåer.» Eksempel: «Spring ud, du Smørbukken min» og «min Smørbuk». Forklaring: eiendomsordet etter substantivet i bestemt form. Historien, altså hvorfor det ble slik, kommer i det siste avsnittet, om situasjonen i 1840-årene.` },
      { grad: 5, sp: `Skriv en språkanalyse på 300–400 ord der du sammenligner den svenske teksten med dagens norsk. Velg to trekk, og knytt minst ett av dem til norrønt.`, svar: `Aktuelle trekk: bokstavene *ä/ö* mot *æ/ø* (skrift), *-ar* i *föräldrar* og *timmar* (flertallsendelse, jf. norrønt *-ar* og nynorsk *-ar* i hankjønn), flertallsformen *höllo* (jf. norrønt personbøyning), ordforråd (*pojke*, *odygd*). Et godt svar velger to, bruker flere eksempler på hver, og forklarer hvilket språk som har beholdt eller endret formen.` }
    ] }
  ],
  sam: ["Norsk har gått fra urnordisk via norrønt og mellomnorsk til moderne norsk. Endelsene er blitt færre hele veien.", "Norge sluttet å skrive norsk på 1500-tallet av flere grunner samtidig: pest, union, reformasjon og trykte bøker på dansk.", "Lånord viser hvem vi har møtt. Det største laget er nedertysk.", "Da kasus forsvant, måtte ordstilling og preposisjoner vise hvem som gjør hva.", "En språkanalyse har påstand, eksempel fra begge språk, forklaring med fagbegrep og en historisk grunn."],
  samf: kjede12("Slik finner du ut hvem som har endret seg", [["Finn trekket", "Ett nivå om|gangen", BLA12], ["Still opp", "Norsk, svensk,|dansk", OKER12], ["Spør norrønt", "Hvilken form|står der?", BRUN12], ["Forklar", "Hvem endret|seg, og hvorfor?", GRO12]])
}]]);
}
