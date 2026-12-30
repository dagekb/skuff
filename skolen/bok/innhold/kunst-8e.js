/* Kunst og håndverk 8, kapittel 5: kultur og sted. Rammen står øverst i kunst-8.js. Her kommer stempelet, det lille merket, systua på loftet og den blå malingen på gulvet der. Hvem som eier merket, sies først i kapittel 6. */
{
const { S, ROD, GRONN, BLA, GUL, GRA, PAPIR, TRE, BJORK, STAL, MORK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, klipp, stol, TONER, spor, arbeid, sjekk, kv, steg, mm } = BOKER["kunst-8"].v;

const nalring = (f = S, w = 5) => C(0, 0, 26, "none", w, f) + strek("M-46 34L44 -32", f, w) + E(40, -29, 9, 4.5, "none", w * .7, f, 'transform="rotate(-36 40 -29)"');
const merker = () => fig(640, 250, G(10, 10, 1, R(0, 0, 300, 170, TRE, 4) + seri(4, i => strek(`M8 ${28 + i * 38}q70 -10 142 0t142 -3`, "#b98f55", 1.8)) + R(38, 56, 224, 58, "none", 3, 4, MORK) + TX(150, 97, "N. AASEN", { s: 34, f: MORK, v: 700 }) + TX(150, 206, "nr. 1–13", { s: 20 }) + TX(150, 232, "stempel, under setet", { s: 18, v: 500 })) + G(330, 10, 1, R(0, 0, 300, 170, BJORK, 4) + seri(4, i => strek(`M8 ${28 + i * 38}q70 -10 142 0t142 -3`, "#cfae74", 1.8)) + G(150, 86, 1.15, nalring("#6b4c2c")) + TX(150, 206, "nr. 14", { s: 20 }) + TX(150, 232, "risset inn, inni sargen", { s: 18, v: 500 })), "To treflater. Den ene har et stempel i en ramme: N. AASEN. Den andre har et lite, risset tegn: en ring med en nål tvers gjennom.");
const dukmerke = () => fig(420, 210, R(0, 0, 412, 200, "#f8f6ef", 3) + seri(20, i => strek(`M${10 + i * 21} 4V196`, "#e6e1d2", 1)) + seri(10, i => strek(`M4 ${10 + i * 20}H408`, "#e6e1d2", 1)) + strek("M24 24H388V176H24Z", BLA, 4, 'stroke-dasharray="14 8"') + G(330, 128, .8, nalring(BLA, 5)) + TX(150, 108, "hjørnet av duken", { s: 19, v: 500 }), "Hjørnet av en hvit duk med blå sting langs kanten. I hjørnet er det brodert en ring med en nål tvers gjennom.", 380);
const stempler = () => fig(640, 205, seri(4, i => G(14 + i * 158, 8, 1, R(0, 0, 138, 138, "#fff", 4, 1.6) + [G(69, 72, 1, P("M-44 34V-8L0 -44L44 -8V34Z", S, 0) + P("M-12 34V4H12V34Z", "#fff", 0)), G(69, 72, 1, P("M-44 34V-8L0 -44L44 -8V34Z", S, 0) + P("M-30 24V-2L0 -28L30 -2V24Z", "#fff", 0) + P("M-12 24V4H12V24Z", S, 0)), G(69, 72, 1, P("M-44 34V-8L0 -44L44 -8V34Z", "none", 1.4) + seri(5, k => strek(`M${-36 + k * 18} -4V30`, S, 1.2)) + seri(3, k => strek(`M-40 ${4 + k * 12}H40`, S, 1.2)) + C(0, -20, 5, "none", 1.2)), G(69, 72, .22, P("M-44 34V-8L0 -44L44 -8V34Z", S, 0) + P("M-12 34V4H12V34Z", "#fff", 0))][i] + TX(69, 168, ["fylt flate", "åpne flater", "tynne streker", "1 cm-prøven"][i], { s: 18, v: 500 }) + (i === 2 ? strek("M112 112l16 16m0 -16l-16 16", ROD, 5) : ""))), "Fire utgaver av et merke formet som et hus: en fylt flate, en med åpne flater, en med mange tynne streker som er krysset ut, og den første i svært liten størrelse.");
// Laftet stokk: 150 mm med hakk på undersiden, 6 dypt og 12 bredt, midt 15 mm fra enden
const stokk = () => { const k = 3.7; return fig(640, 260, G(40, 34, 1, P(`M0 0H${150 * k}V${12 * k}H${141 * k}V${6 * k}H${129 * k}V${12 * k}H${21 * k}V${6 * k}H${9 * k}V${12 * k}H0Z`, TRE, 2.4) + mm(0, -12, 150 * k, -12, "150") + mm(9 * k, 12 * k + 16, 21 * k, 12 * k + 16, "12", { under: 1 }) + strek(`M0 ${12 * k + 30}V${12 * k + 6}`, GRA, 1.4) + TX(-2, 12 * k + 38, "9", { s: 18, f: BLA, v: 700, a: "start" }) + TX(150 * k / 2, 30, "langstokk, sett fra siden", { s: 18 })) + G(40, 160, 1, P(`M0 0H${110 * k}V${12 * k}H${101 * k}V${6 * k}H${89 * k}V${12 * k}H${21 * k}V${6 * k}H${9 * k}V${12 * k}H0Z`, BJORK, 2.4) + mm(0, 12 * k + 40, 110 * k, 12 * k + 40, "110", { under: 0 }) + TX(110 * k / 2, 30, "tverrstokk", { s: 18 }) + pil(110 * k + 96, 6 * k, 101 * k + 4, 6 * k + 2, ROD, 2.4) + TX(110 * k + 60, -6, "hakket er 6 dypt", { s: 18, f: ROD, a: "start" }).replace(/x="[\d.]+"/, `x="${110 * k + 22}"`)), "To stokker sett fra siden. Den lange er 150 millimeter, den korte 110. Begge har et hakk på undersiden nær hver ende. Hakket er 12 millimeter bredt og 6 dypt og begynner 9 millimeter fra enden."); };
const loft = () => F.plantegning({ rom: [{ x: 0, y: 0, b: 5, h: 4, navn: "Systue" }, { x: 5, y: 0, b: 4, h: 4, navn: "Lager" }], dor: [{ x: 5, y: 3.2, vei: "venstre", b: .9 }, { x: 7.5, y: 4, vei: "opp", b: .9 }], vindu: [{ x: 2.5, y: 0, l: 2 }, { x: 0, y: 2, l: 1.2, st: true }], mobler: [{ t: "spisebord", x: 2.6, y: .95, r: 0 }], mal: "1:100", maalsett: true, nord: true });
// Rampe i to løp: flatt felt på 1,5 m ved døra, 3 m ned 20 cm, felt på 1,5 m der man snur, 3 m tilbake
const rampe = () => { const k = 88, m = 64, y = 296; return fig(640, 330, G(20, 20, 1, R(0, 0, 1.5 * k, k, "#c4d0d6", 0) + R(1.5 * k, 0, 3 * k, k, "#dfe6ea", 0) + R(1.5 * k, k + 8, 3 * k, k, "#dfe6ea", 0) + R(4.5 * k, 0, 1.5 * k, 2 * k + 8, "#c4d0d6", 0) + strek(`M0 14V${k - 14}`, GRONN, 7) + pil(1.5 * k + 20, k + 8 + k / 2, 4.5 * k - 20, k + 8 + k / 2, ROD, 4) + pil(4.5 * k - 20, k / 2, 1.5 * k + 20, k / 2, ROD, 4) + TX(3 * k, k + 8 + 34, "opp 20 cm", { s: 18 }) + TX(3 * k, 34, "opp 20 cm", { s: 18 }) + TX(.75 * k, 36, "flatt felt", { s: 18 }) + TX(.75 * k, 60, "1,5 m", { s: 18, v: 500 }) + TX(5.25 * k, k - 4, "flatt felt", { s: 18 }) + TX(5.25 * k, k + 20, "1,5 m", { s: 18, v: 500 }) + TX(0, k + 34, "dør", { s: 18, a: "start", f: GRONN, v: 700 }) + mm(1.5 * k, 2 * k + 24, 4.5 * k, 2 * k + 24, "3 m", { under: 1 }) + mm(6 * k + 16, 0, 6 * k + 16, k, "") + TX(6 * k + 26, k / 2 + 6, "1 m", { s: 18, f: BLA, v: 700, a: "start" }) + TX(5.25 * k, 2 * k + 44, "ovenfra", { s: 18, v: 500 })) + G(32, y, 1, P(`M0 0L${3 * m} -15H${4.5 * m}L${7.5 * m} -30H${9 * m}V0Z`, "#dfe6ea", 2.2) + TX(1.5 * m, -26, "fra siden, brettet ut", { s: 18, v: 500 }) + TX(8.25 * m, -38, "dør", { s: 18, f: GRONN, v: 700 }) + strek(`M-10 1H${9 * m + 6}`, S, 3)), "En rampe i to løp sett ovenfra: et flatt felt på halvannen meter ved døra, tre meter rampe, et flatt felt på halvannen meter der man snur, og tre meter tilbake. Under er rampen sett fra siden som en slak stigning med et flatt felt midt i og et øverst."); };
Object.assign(BOKER["kunst-8"].v, { nalring, merker, dukmerke, stempler, stokk, loft, rampe });
const V = BOKER["kunst-8"].v;

BOKER["kunst-8"].mer.push(() => [
{ navn: "Merker, hus og steder", laer: ["å lese hva klær, mønstre og merker kan si, og hva de ikke sier", "å bruke andres kultur med respekt i ditt eget arbeid", "å forklare hvorfor hus ble bygd som de ble, og bygge et laftehjørne", "å kartlegge et sted og modellere en løsning som virker for flere"],
  inn: [
    `Mandag 8. mars er trettiåtte av femtiseks bein limt fast på nytt. Hedvig har fått ansvaret for å kontrollere undersiden av hver stol. Hun gjør det med en lommelykt som hun holder helt flatt mot treet. Da kaster selv små ujevnheter skygge.

    På nummer 1 til 13 finner hun det alle har sett før: et stempel. På nummer 14 er det ikke noe stempel. Men på innsiden av sargen, der ingen ser uten å ligge på gulvet, er det risset inn noe som er mindre enn en tommelnegl.`,
    { f: V.merker(), stor: true },
    `«Det er et tegn», sier hun. «En ring med noe tvers gjennom.»

    «En båt?» sier Bashir. «En mast?»

    Viggo bøyer seg ned. «En snekker som er stolt av jobben, setter navnet sitt der folk kan lese det. Hvem setter merket sitt der ingen ser det?»`,
    `### Der noen hører til
    Dette kapitlet handler om spor vi legger igjen: i klær, i merker, i hus og på steder. Alt sammen kan leses. Men det kan også leses feil, og da er det lurt å spørre den det gjelder.`
  ],
  del: [
    { navn: "Klær og merker som forteller", ferd: ["kh8-identitet"], antall: [2, 1, 2, 1, 1], inn: [
      `Du leser klær hver dag. En drakt, en lue eller et merke kan si hvor noen hører til, hva de arbeider med, hva de tror på, eller hvilken musikk de liker. Men **identitet** er mer enn det som synes, og folk bestemmer selv hva deres egne klær betyr.`,
      { rad: [{ f: F.drakt("beltestakk"), t: "Beltestakk, Øst-Telemark" }, { f: F.drakt("karasjok"), t: "Gákti, Kárášjohka/Karasjok" }, { f: F.drakt("kente"), t: "Kente, Ghana og Togo" }, { f: F.drakt("salwar"), t: "Salwar kameez, Sør-Asia" }], t: "Fire festdrakter som er i bruk i dag. Tegningene er forenklet." },
      `### Tradisjoner blir laget
      En **bunad** er en festdrakt som bygger på gamle folkedrakter. Det finnes rundt 450 ulike. Noen har vært i bruk hele tiden. Andre er satt sammen på nytt etter gamle plagg, bilder og beskrivelser. Nordlandsbunaden ble til i 1928. Noen bestemte altså hvordan den skulle se ut, og nå er den en tradisjon. I 2024 kom bruken av bunad på UNESCOs liste over levende kulturarv.`,
      kv("solje", 330),
      `En **sølje** er en brystnål til bunaden. Hvor mange ganger kommer den samme formen igjen? De blanke delene henger løst og glitrer når man går. Mange trodde før at sølv kunne verne mot de underjordiske.

      Den samiske kofta heter **gákti** på nordsamisk, **gáppte** på lulesamisk og **gapta** eller gaeptie på sørsamisk. Snitt, farger og bånd viser hvor man hører til. Den blir laget og brukt i dag, og den er ikke et kostyme. Mange steder forsvant den fra hverdagen da staten ville gjøre samer norske. Nå tar folk den i bruk igjen, noen ganger ved å lete fram plagg og bilder fra besteforeldrene sine. Kunnskapen bæres av folk som kan **duodji**, samisk håndverk og kunsthåndverk.`,
      `### Mønstre reiser
      Dette teppet er vevd av en kvinne i dinéfolket i Nord-Amerika en gang mellom 1860 og 1865. Man bar det rundt skuldrene. Vevingen var så god at ledere i andre folk også ville ha slike tepper.`,
      kv("navajo", 400),
      `Se på hjørnene. Hva skjer med mønsteret når teppet legges rundt en kropp og kantene møtes?

      Teppet ble ønsket, byttet og kjøpt. Andre ting har reist på en annen måte. Denne platen ble støpt av edofolkets støpere til palasset i Benin by på 1500-tallet. I 1897 angrep britiske soldater byen og plyndret palasset. Flere tusen kunstverk havnet i museer i Europa og USA. En del av dem er nå gitt tilbake til Nigeria.`,
      kv("benin_plate", 270),
      `Finn den viktigste personen. Hvordan vet du at det er ham? Og hva mangler i en utstilling som bare skriver «messing, 1500-tallet» ved siden av?`,
      { regel: `Før du bruker noe fra en annen kultur i ditt eget arbeid, spør:

      1. **Hvem** har laget det, og hva heter de?
      2. Er det **hellig**, eller hører det til en slekt?
      3. Har vi **spurt** noen som vet?
      4. **Sier vi** hvor det kommer fra?
      5. Lager vi noe **eget**, eller bare en dårligere kopi?

      Blir svaret på nummer to ja, lar du det være. Skurden på en waka huia fra maoriene, båndene på en gákti og slektsfigurene på en totempæl er ikke mønster til fri bruk.`, navn: "Fem spørsmål før du låner" },
      BOKER["kunst-8"].v.ov(12, "et mønster som er ditt", "30 minutter", `Finn en form fra et sted du kjenner: rekkverket, kumlokket, et blad fra hekken, vinduet på skolen. Tegn den fire ganger, enklere hver gang, til den består av høyst fem streker. Bruk den så i tre rader: først *gjentatt*, så *speilet*, så *dreid*.

      **Se etter:** Følg mellomrommene. I et godt mønster blir også de en form. Skriv navnet på stedet under. Da vet den som ser det, hvor det hører hjemme.`),
      { rad: [{ f: F.monster({ motiv: "blad", regel: "gjenta", kol: 4, rad: 3 }), t: "gjentatt" }, { f: F.monster({ motiv: "blad", regel: "speil", kol: 4, rad: 3 }), t: "speilet" }, { f: F.monster({ motiv: "blad", regel: "drei", kol: 4, rad: 3 }), t: "dreid" }], t: "Samme blad, tre regler" },
      `### Et navn blir et bilde
      Sultan Süleyman hadde en **tughra**, et navnetegn formet som et bilde. Den ble skrevet øverst på viktige brev, som underskrift og segl på samme tid.`,
      kv("tughra", 440),
      `I dag finnes det mange slags merker. En **logo** står for en virksomhet. Et **piktogram** skal forstås uten ord. **Sámi Duodji** er et merke som viser at noe er samisk håndverk, laget av en same. Kjøper du noe som bare *ligner*, går pengene et annet sted. Et merke kan altså også være et vern.`,
      { f: V.stempler(), t: "Et godt merke er enkelt, virker i svart-hvitt og kan leses når det er en centimeter stort. Tynne streker gror igjen." },
      arbeid(18, "ditt eget merke, trykt på stoff", { tid: "to timer og en natts tørking", trenger: "skissebok, viskelær eller gummiplate på ca. 4 × 4 cm, linokniv, trekloss, lim, stoffarge, svamp, et stykke bomull på 30 × 30 cm eller en pose.", bytt: "Skjær i en halv, tørket potet i stedet for gummi. Den holder i én time. Mosegummi klippet med saks virker også.", trygt: "Gummien er liten. Hold den fast med en tvinge eller i en benkehake, ikke mellom fingrene. Begge hendene bak eggen." }),
      `1. Skriv tre ord om deg selv eller om et fellesskap du er med i.
      2. Tegn ti små forslag, hvert i en rute på 2 × 2 cm. Bruk høyst to minutter på hvert.
      3. Velg ett. Fyll det helt svart. Kan det leses på en armlengdes avstand?
      4. Overfør det speilvendt, slik du gjorde med linosnittet. Skjær bort det som skal være lyst, med minst 2 mm tykke linjer.
      5. Lim gummien på klossen. Merk hva som er opp.
      6. Dupp på farge med svamp. Prøv på papir tre ganger, så på en stoffrest, så på det ferdige.
      7. La det tørke, og stryk fast fargen etter det som står på boksen.`,
      sjekk("Merket", "en som har sett det i fem sekunder, kan tegne det etter hukommelsen, og det kan leses når det er 1 cm stort.", "Blir trykket flekkete, er stoffet krøllet eller klossen skjev: Legg et par lag avispapir under. Gror det igjen, er det for mye farge eller for tynne kutt. Ligner merket på et som finnes, bytter du ut én form.", "Bruk det til å signere arbeidene i boka du alt har laget. Skriv i prosessboka hva det ikke forteller om deg."),
      `### Duken i kjøkkenskuffen
      Torill har sendt over huslisten til Fram, alt som finnes i skap og skuffer. Hedvig leser den i friminuttet. Etter skolen går hun ned til huset og ber om å få se nummer 22: *Duk med brodert kant, gave fra syforeningen, 1952.*`,
      { f: V.dukmerke() },
      `«Det er samme merke», sier hun mandagen etter og viser bildet på mobilen.

      «Da er det et merke for huset», sier Bashir. «Noen har merket det som var fellesskapets.»

      Hedvig sier ikke noe. Men i arbeidsboka skriver hun: «Hvorfor er det ikke på noe av det andre?»`,
      { tenk: "Bashir foreslår at merket hører til huset. Hva ville du ventet å finne hvis han har rett? Hva ville du ventet hvis merket hører til en person?", svar: "Er det husets merke, burde det være på mange ting som er eid av huset: kopper, bord, lamper og kanskje de tretten andre stolene. Hører det til en person, burde det bare være på ting den personen har laget eller eid, og de tingene kan godt være av ulike slag. Stolen er av tre og duken av lin, så personen må i så fall ha hatt med begge deler å gjøre." }
    ], oppg: [
      { grad: 2, sp: "Finn et merke hjemme eller på skolen. Tegn det så lite som 1 cm. Hva forsvinner først?", svar: "Vanligvis tynne streker, små bokstaver og detaljer inne i formen. Det som blir igjen, er det merket egentlig består av." },
      { grad: 3, sp: "Du har stoff nok til et trykk på 30 × 30 cm. Merket ditt er 4 × 4 cm, og det skal være 1 cm luft mellom merkene og minst 1 cm ut til kanten. Hvor mange merker får du plass til på en rad, og hvor mange i alt?", svar: "Hvert merke med luft tar 5 cm. Trekk fra kanten på begge sider: 30 − 2 = 28 cm. Fem merker med fire mellomrom tar 5 · 4 + 4 · 1 = 24 cm. Seks merker ville tatt 6 · 4 + 5 · 1 = 29 cm, og det er for mye. Altså fem på en rad og 5 · 5 = 25 i alt. Kanten blir (30 − 24) : 2 = 3 cm." },
      { grad: 4, sp: "«Nordlandsbunaden er fra 1928, så den er ikke en ekte tradisjon.» Forklar hva som er galt med påstanden, og hva som er riktig i den.", svar: "Riktig: Den ble satt sammen på et bestemt tidspunkt og er ikke en drakt som alltid har sett slik ut. Galt: Alle tradisjoner er begynt av noen. Det som gjør noe til en tradisjon, er at folk fortsetter å bruke det og gir det videre, og det har de gjort i nesten hundre år." },
      { grad: 5, sp: "En klesbutikk selger et skjerf med et mønster som ligner svært på et samisk bånd. På lappen står det «etnisk mønster». Bruk de fem spørsmålene, og skriv en kort e-post til butikken.", svar: "E-posten bør si at det ikke står hvem mønsteret kommer fra, at bånd kan vise hvor og hvilken familie noen hører til, og spørre om noen samiske håndverkere er spurt eller får betalt. «Etnisk» sier ingenting. Et godt forslag er å samarbeide med en som driver med duodji, eller å lage et eget mønster. Tonen bør være saklig: De kan ha gjort det uten å vite det." }
    ] },

    { navn: "Hus er svar på spørsmål", ferd: ["kh8-byggeskikk"], antall: [2, 2, 1, 1, 1], inn: [
      `Et gammelt hus er et svar på tre spørsmål: Hva fantes av **materialer** her? Hvordan var **været**? Hva skulle huset **brukes** til? Et sted som svarer likt på de tre over lang tid, får en **byggeskikk**.`,
      { rad: [{ f: F.bygg("rorbu", { b: 270 }), t: "rorbu: halvt på land, halvt på påler" }, { f: F.bygg("gamme", { b: 270 }), t: "torvgamme: varm og lun i vinden" }] },
      `**Gammen** (nordsamisk *goahti*) har buede bjørkestammer, never og torv. Neveren stenger vannet ute, og torva holder på varmen. Midt på gulvet er ildstedet, *árran*.`,
      { f: F.innside("gamme", { navn: true, tall: true }), stor: true },
      `Tenk på rekkefølgen av lagene. Hva hadde skjedd om neveren lå ytterst? Lavvo og gamme er i bruk i dag, og arkitekter lærer fortsatt av dem.`,
      `### Tømmer på tømmer
      I innlandet var det skog med lange, rette stammer. Der ble husene **laftet**: stokk på stokk, låst sammen i hjørnene. Hjørnet heter **nov**, og én runde med stokker heter et **omfar**. Et laftet hus kan tas fra hverandre, merkes og flyttes. Det er derfor mange gamle hus står et annet sted enn der de ble bygd.`,
      { f: F.bilde("lafteknute", { navn: true }), stor: true },
      arbeid(19, "et laftet hus i miniatyr", { tid: "fire timer", trenger: "fire rundstokker på 1 m, 12 mm tykke, finsag eller ryggsag, gjæringskasse, tollekniv eller rund fil, skrustikke, vinkel, blyant, sandpapir, papp til tak.", bytt: "Rette, tørre greiner på omtrent samme tykkelse gir et mer levende resultat, men da må du tilpasse hvert hakk. Uten sag: Bruk ispinner, og klipp hakkene med saks.", trygt: "Så korte stokker kan ikke holdes med hånda. Spenn dem fast. Sag mot benken, og skjær bort fra deg og hånda." }),
      { f: V.stokk(), t: "Mål i millimeter. Alle hakkene er på undersiden.", stor: true },
      `1. Kapp 12 langstokker på 150 mm og 12 tverrstokker på 110 mm. Seks langstokker går på én meter, og åtte tverrstokker, så fire rundstokker er nok.
      2. Lag en mal i papp med hakkene på 9 og 21 mm fra enden. Merk alle stokkene likt.
      3. Spenn fast. Sag ned til 6 mm på begge merkene, og fjern biten mellom med kniv eller fil.
      4. Legg to langstokker på bordet med 68 mm mellom seg. Hold en tverrstokk over: Begge hakkene skal treffe hver sin stokk.
      5. Legg to tverrstokker oppå, med hakkene ned. De griper over langstokkene.
      6. Fortsett: to langs, to på tvers. Bytt på hvilken vei den tykke enden peker, hvis du bruker greiner.
      7. Etter seks omfar er langveggene 6 · 12 = 72 mm høye. Skjær ut en dør til slutt, og lim da stokkene på hver side først.`,
      { eks: "Hvorfor skal hakket være akkurat 6 mm dypt når stokken er 12 mm tykk?", los: ["To stokker i den samme veggen skal ligge tett, altså med 12 mm fra underkant til underkant.", "Tverrstokken ligger midt imellom dem i høyden. Underkanten er 6 mm lavere enn overkanten på langstokken den hviler på.", "De 6 millimeterne må bort. Halve stokken forsvinner i hakket: 12 : 2 = 6."] },
      sjekk("Laftet", "stokkene i en vegg ligger tett, hjørnene holder uten lim, og veggen ikke flytter seg når du dytter lett.", "Er det glipper mellom stokkene, er hakkene for grunne: Fil litt til, og prøv for hver gang. Vakler hjørnet, er hakket for bredt. Legg inn en tynn flis, eller bruk den stokken øverst. Ekte laftere la mose mellom stokkene. Det kan du også gjøre.", "Gi huset et tak som passer til været der du bor, og skriv hvorfor det ble slik."),
      `### Kirker på stolper
      En **stavkirke** bæres av høye stolper, **staver**, som står på sviller over bakken, så de ikke råtner. Minst 750 ble bygd. 28 er bevart.`,
      { f: F.sammenlign("baade_borgund", "borgund", { tittel: true }), stor: true },
      `Knud Baade malte Borgund stavkirke i 1833. Hva er likt på maleriet og fotografiet? Hva har maleren gjort for at du skal kjenne noe bestemt? Legg merke til været.`,
      `### Når ideer kommer utenfra
      Ikke alle hus svarer på vær og materialer. Noen svarer på mote, brann eller lover. Etter bybrannen i Ålesund i 1904 ble det krav om å bygge i mur i alle norske byer. **Sveitserstilen**, omtrent 1840 til 1910, hadde store takutstikk, utskåret pynt og verandaer. **Funkisen**, omtrent 1920 til 1940, tok bort pynten: enkle former, flate tak og vinduer i bånd.`,
      { rad: [{ f: F.bygg("sveitserhus", { b: 270 }), t: "sveitserstil" }, { f: F.bygg("funkishus", { b: 270 }), t: "funkis" }] },
      kv("roros", 500),
      `Harald Sohlberg malte en gate i Røros i 1903. Ingen mennesker er å se. Likevel forteller husene mye om dem som bodde der. Hva slags hus er dette, og hvor tett står de? Røros er en gammel bergstad og står på verdensarvlisten.`,
      BOKER["kunst-8"].v.ov(13, "et hus du går forbi", "45 minutter", `Velg et hus som er eldre enn deg. Stå rett foran. Bruk siktemåling: Hvor mange ganger går høyden på døra opp i høyden på huset?

      1. Tegn veggen som et rektangel med riktig forhold.
      2. Tegn taket, og merk av midten.
      3. Sett inn dør og vinduer. Mål avstanden mellom dem, ikke bare størrelsen.
      4. Skriv materiale, takform og vindustype ved siden av, og gjett når det ble bygd.

      **Se etter:** Finn byggeåret på biblioteket, i lokalhistorien eller hos den som bor der. Traff du innenfor tjue år, har du lest huset godt.`),
      { f: F.fasade({ b: 9, h: 2.7, etasjer: 2, tak: "sal", vinduer: 3, dor: 1, retning: "sør", maalsett: true }), t: "En fasade er tegnet rett forfra, uten perspektiv. Alle målene kan leses av.", stor: true },
      { eks: "En dør er omtrent 2 m høy. I skissen din er døra 2,5 cm og huset 8 cm til mønet. Hvor høyt er huset?", los: ["8 : 2,5 = 3,2. Huset er 3,2 dører høyt.", "3,2 · 2 m = 6,4 m.", "Svaret er omtrentlig, for døra er målt med øyet. Skriv «ca. 6 m»."] },
      `### Oppe på loftet
      Forsamlingshuset Fram åpnet i 1937. Det er kledd med liggende panel, har rette kanter og vinduer i en rad. 8A måler opp huset for å tegne det. Silje og Matheo får loftet.`,
      { f: V.loft(), t: "Loftet på Fram, tegnet av Silje og Matheo", stor: true },
      `«Systue», leser Silje på døra. Rommet er tomt bortsett fra et langt bord under vinduet. Bordet er 72 cm høyt. Hun legger seg på kne og lyser mellom gulvplankene. Der glitrer det av knappenåler.

      Så ser hun prikkene. En halv meter fra bordet er det dråper av maling på gulvet, i en ring, som om noe med fire bein har stått midt i. De er blå.`,
      { tenk: "Hva forteller malingen på gulvet? Regn også ut avstanden fra setet på en stol (43 cm) til bordplata (72 cm), og sammenlign med det dere fant om sittehøyde i kapittel 2.", svar: "Noe med fire bein er blitt malt blått akkurat der, og nr. 14 er den eneste blå stolen vi vet om. Da er det trolig at den ble malt i systua. 72 − 43 = 29 cm. Med det første setet på 46 cm ville det bare vært 26 cm, trangere for beina og høyere enn knehasen på de fleste. Den som kappet beina, kan ha gjort det for at stolen skulle passe til dette bordet." },
      `«Så Odd lånte systua fordi lyset er godt der», sier Bashir da de forteller det.

      «Kanskje det», sier Silje.`
    ], oppg: [
      { grad: 2, sp: "Finn fire forskjeller mellom sveitserhuset og funkishuset. Si for hver om den gjelder form, pynt, tak eller vinduer.", svar: "For eksempel: Taket er bratt med store utstikk på sveitserhuset og flatt på funkishuset. Sveitserhuset har utskåret pynt, og funkishuset har glatte vegger. Vinduene er høye med små ruter eller sprosser mot brede vinduer i bånd. Sveitserhuset har veranda, mens funkishuset er satt sammen av enkle bokser." },
      { grad: 3, sp: "Du skal lafte med 16 mm tykke rundstokker og sju omfar. Hvor dype må hakkene være, og hvor høy blir langveggen?", svar: "Halve tykkelsen: 16 : 2 = 8 mm dype. Høyden blir 7 · 16 = 112 mm." },
      { grad: 4, sp: "Hvorfor legger man hakket på *undersiden* av stokken i stedet for på oversiden?", svar: "Et hakk på oversiden blir en liten skål der regnvann samler seg, og da råtner treet. På undersiden dekker stokken over hakket, og vannet renner av." },
      { grad: 5, sp: "Silje mener at systua er viktig. Bashir mener at det bare var et rom med godt lys. Hvilke tre ting kunne de undersøke for å finne ut hvem som brukte rommet våren 1951?", svar: "For eksempel: møteboka til huset (hvem lånte rommet), bilder tatt på loftet, regnskapet til syforeningen, intervju med folk som var der eller barna deres, og om det finnes spor etter snekkerarbeid som sagflis og limsøl mellom plankene. Finner de bare nåler og ikke flis, forteller det også noe: Stolen kan være malt der, men laget et annet sted." }
    ] },

    { navn: "Et sted som virker for flere", ferd: ["kh8-stedet"], antall: [2, 2, 1, 1, 1], inn: [
      `Dette er plassen foran et bibliotek. Bruk ti sekunder: Hvem er den laget for? Hvem mangler?`,
      { f: F.byrom({ etter: false }), stor: true },
      `Alle omgivelser er **formgitt**. Noen har bestemt hvor bilene står, og hvor det ikke er noe sted å sitte. Da kan det også bestemmes på nytt. Her er den samme plassen etterpå. Finn fem forskjeller, og si for hver av dem hvem som får det bedre.`,
      { f: F.byrom({ etter: true }), stor: true },
      `### Se først, mene etterpå
      Skill mellom det du ser, og det du mener. **Observasjon:** «Tolv personer gikk over plassen på ti minutter. Ingen satte seg.» **Vurdering:** «Det er kjedelig her.» Begge er nyttige, men bare den første kan kontrolleres.`,
      { tab: [["Undersøk", "Slik"], ["bevegelse", "tegn strekene folk går"], ["opphold", "tell hvem som sitter og står"], ["sanser", "noter lyd, lukt, vind og sol"], ["hindringer", "se etter trapper, kanter og mørke hjørner"], ["mangler", "spør: Hvem er ikke her, og hvorfor?"]] },
      { gjor: `Velg et sted ute som du kjenner, og stå der i ti minutter. Tegn en enkel plan. Sett prikker der folk stopper, og streker der de går. Skriv tre observasjoner, og først etterpå ett forslag. Tegn mennesker som streker, og skriv ikke navn på noen.

      **Slik vet du at det virker:** Bytt plan med en som ikke var der. Hun eller han skal kunne peke på stedet der forslaget ditt hører hjemme, og si hvorfor.`, navn: "Ti minutter på ett sted (45 minutter ute)" },
      `### Tegn planen i målestokk
      Mål med målebånd eller skritt. I 1 : 200 er 1 cm på arket 2 m i virkeligheten. Legg gjennomsiktig papir over planen, så kan du tegne mange forslag uten å ødelegge den.`,
      BOKER["kunst-8"].v.ov(14, "folk i fart", "15 minutter", `Sett deg der folk går forbi. Du har fem sekunder på hver. Tegn bare tre streker: hode til hofte, og de to beina. Fyll et helt ark. Velg fire etterpå, og legg på tyngde med siden av blyanten. Tegn ingen så nøyaktig at de kan kjennes igjen.

      **Se etter:** Bærer noen på noe, bøyer ryggen seg motsatt vei. Det er slike folk du trenger på plantegningene og i modellen din. Legg arket ved siden av øvelse 7. Hva har skjedd med streken?`),
      `### Trinnet ved døra
      Foran inngangen til Fram er det en trapp som er 40 cm høy. I åttini år har noen måttet løftes inn. Klassen er spurt om hjelp til mer enn stolene: Huset trenger et forslag til rampe.

      En rampe skal høyst stige **1 : 15**. Bare ramper under tre meter kan være litt brattere, 1 : 12. Tenk på hvem som skal bruke den: en som triller seg selv, en med barnevogn, en med rullator, en som ser dårlig.`,
      { eks: "Hvor lang må rampen være når trappa er 40 cm høy?", los: ["1 : 15 betyr at rampen må gå 15 cm bortover for hver centimeter opp.", "40 · 15 = 600 cm = 6 m.", "Øverst trengs et flatt felt på 1,5 m, så en rullestol kan stå stille mens døra åpnes: 6 + 1,5 = 7,5 m.", "Foran Fram er det bare 7 meter til veien. En rett rampe får ikke plass.", "Del den i to løp på 3 m. Hvert løp stiger 300 : 15 = 20 cm, og 20 + 20 = 40 cm.", "Der løpene møtes, trengs et flatt felt på 1,5 m til å snu på. Lengden blir 1,5 + 3 + 1,5 = 6 m. Det får plass."] },
      { f: V.rampe(), stor: true },
      arbeid(20, "modell av en inngang i 1 : 50", { tid: "fire til fem timer", trenger: "stiv papp eller kapaplate på 30 × 20 cm til bunn, kartong på 1 og 2 mm, papirkniv, stållinjal, skjærematte, lim, nåler, tynn ståltråd til rekkverk, et bilde av inngangen.", bytt: "Pappen bak på en skriveblokk er omtrent 1 mm. Bølgepapp til bunn er godt nok. Velg gjerne en inngang ved skolen i stedet for Fram.", trygt: "Hold fingrene bak kanten på stållinjalen. Skjær tre lette snitt i stedet for ett hardt." }),
      { tab: [["Del", "Virkelig", "I modellen"], ["bunnplate", "15 × 10 m", "30 × 20 cm"], ["hvert løp", "3 m × 1 m", "6 × 2 cm"], ["de to flate feltene", "1,5 m lange", "3 cm"], ["høyde øverst", "40 cm", "8 mm"], ["høyde på midten", "20 cm", "4 mm"], ["et menneske", "170 cm", "3,4 cm"]], t: "I 1 : 50 er 1 cm i modellen 50 cm i virkeligheten." },
      `1. Mål eller anslå inngangen. Tegn planen i 1 : 50 rett på bunnplata.
      2. Bygg det som er der fra før: veggen, døra og trappa. Bruk én farge på alt, gjerne hvitt.
      3. Klipp tre mennesker som er 3,4 cm høye, en som sitter i rullestol, og ett barn. De skal stå der hele tiden. Uten dem mister du størrelsen.
      4. Bygg rampen av kartong uten å lime. Stable 1 mm papp til høyden stemmer: fire lag gir 4 mm, åtte lag gir 8 mm.
      5. Prøv figurene. Kan to møtes? Kan noen snu? Hvor havner den som kommer ut av døra?
      6. Endre minst én ting, og ta bilde før og etter.
      7. Lim. Legg det nye i en annen farge enn det gamle, så forslaget synes.`,
      sjekk("Modellen", "alle målene stemmer når du ganger med 50, og en som aldri har vært der, kan vise med fingeren hvordan de fire brukerne kommer seg inn.", "Er rampen for bratt, har du målt langs skrå flate, men høyden er feil: Tell lagene. Bøyer pappen seg, limer du to lag med fiberretningen på tvers. Ser det ut som et leketøy, er det ofte menneskene som har feil størrelse.", "Legg til én ting som ikke bare gjør stedet *mulig*, men *godt*: et sted å sitte, ly for vind, eller lys som viser hvor trinnet begynner. **Kontrast** betyr forskjell i lyshet, ikke bare farge."),
      `### Slik blir et sted endret på ordentlig
      **Idé → planforslag → høring → vedtak → bygging.** Politikerne i kommunen bestemmer. På en **høring** kan alle si hva de mener, også du. Kommunen skal ta vare på interessene til barn og unge i planleggingen. Å bli hørt betyr ikke alltid at det blir slik du vil. Men en tegning med mål er vanskeligere å overse enn «det burde vært bedre».

      8A sender tegningen til kommunen. Svaret kommer etter to uker: Rampen kan bygges i tre til åpningen, så lenge den kan tas bort om det kommer en ny plan.`,
      `### En telefon
      Bashir har ett navn igjen på listen, og han vil ha det bekreftet. Odd Strand døde i 1994, men han hadde en søster, og søsteren hadde en datter. Hun heter Unni Strand og bor ti minutter fra skolen.

      «Onkel Odd?» sier Unni da han ringer. Så ler hun. «Han bygde båter, han. Det finnes ikke en rett vinkel i en båt. Det var kameraet som var moroa hans. Stoler har jeg aldri hørt noe om.»

      «Er du *sikker*?» sier Bashir.

      «Du spurte om Odd», sier Unni.`,
      { snakk: "Bashir fikk et svar han ikke ville ha. Hva har han spurt om, og hva har han ikke spurt om? Hva ville du ringt tilbake og sagt?" }
    ], oppg: [
      { grad: 1, sp: "Hvilke er observasjoner, og hvilke er vurderinger? a) Det står ni sykler ved døra. b) Benken er stygg. c) Det er for mye trafikk. d) Lykten nærmest porten lyser ikke.", svar: "a) observasjon b) vurdering c) vurdering (antallet biler på ti minutter ville vært en observasjon) d) observasjon" },
      { grad: 2, sp: "En inngang ligger 24 cm over bakken. Hvor lang må rampen være med stigning 1 : 15?", svar: "24 · 15 = 360 cm = 3,6 m." },
      { grad: 3, sp: "Hvor lang blir rampen på 3,6 m i en modell i 1 : 50, og hvor høyt er de 24 centimeterne?", svar: "360 : 50 = 7,2 cm lang og 24 : 50 = 0,48 cm, altså knapt 5 mm høy." },
      { grad: 4, sp: "En rampe på 2,4 m går opp 20 cm. Er den lov etter reglene i dette delkapitlet? Vis hvordan du tenker.", svar: "240 : 20 = 12, altså 1 : 12. Rampen er under 3 m, så 1 : 12 er tillatt. Den er på grensen, og 20 · 15 = 300 cm ville vært bedre å bruke." },
      { grad: 5, sp: "Klassen kan enten lage rampe ved hovedinngangen eller bruke en dør på baksiden som alt er uten trinn. Baksiden er billigst. Hva ville du foreslått, og hvorfor?", svar: "Et godt svar veier kostnad mot hva det betyr å måtte gå bakveien. Bakdøra gir tilgang, men deler folk i to grupper: Noen kommer inn sammen med de andre, og noen må be om å få døra åpnet. Hovedinngangen gir samme inngang for alle. Mulig løsning: Bruk bakdøra nå, og sett en dato for rampen foran." }
    ] }
  ],
  sam: ["Klær og merker kan fortelle hvor noen hører til, men folk bestemmer selv hva de betyr.", "Spør hvem, om det er hellig, om lov, om kilde og om du lager noe eget.", "Byggeskikk er svar på materialer, vær og bruk, og på ideer utenfra.", "I et laft griper hakkene halvveis i stokken og vender ned.", "Observer først, vurder etterpå.", "Rampe: høyden ganger 15 gir lengden."] }
]);
}
