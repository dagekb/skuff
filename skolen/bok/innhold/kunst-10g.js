/* Kunst og håndverk 10, kapittel 7: å slå opp i. Farge, tegning og målestokk, verktøy og skjøter, sting, stoff, leire og papir, maler å låne, fem bilder til, tidslinje, bildeord og krediteringen av bildene. */
{
const { S, ROD, GRONN, BLA, GUL, GRA, TRE, FINER, KJOK, P, C, E, R, G, TX, strek, pil, mm, fig, seri, spor, kv, steg, papir, NUM } = BOKER["kunst-10"].v;
const stor = t => t[0].toUpperCase() + t.slice(1), vt = (id, t) => ({ f: F.verktoy(id, { b: 120, alt: stor(F.VERKTOY[id].navn) }), t: `**${stor(F.VERKTOY[id].navn)}:** ${t}` }), vm = id => ({ f: F.vaskemerke(id, { b: 72 }), t: F.VASKEMERKE[id] }), sk = id => ({ f: F.treskjot(id, { b: 280, vis: "begge" }), t: `**${stor(F.TRESKJOT[id].navn)}:** ${F.TRESKJOT[id].om}` });
const ark = (id, min = 270) => ({ f: F.teknikkark(id, { min }) });
const par = (a, b, maks = 640) => ({ f: F.sammenlign(a, b, { tittel: true, maks }), stor: true });
// Alle bildene i boka, også de som står i oppgavene. Sjekket med skript mot den ferdige boka.
const VERK = "babylon_love hatshepsut bolgen regn_shono mihrab iznik waka_huia inkatunika chalchiuhtlicue enhjorning ginevra bjorn neshorn ester nattevakten merian ruysch manuel turner hestemarked jernbanen hoystakker vannliljer morisot danseklassen gogh_selv sypresser skrik syke_barn dahl_vinter brudeferd kielland_sommernatt peterssen_sommernatt barnedaap kampen tre_prinsesser nokken pesta thaulow_vinter rabarbra dans_storstuen musikkinterior libelleskaal baldishol savio_sarvvis mada improvisasjon hammershoi atkins_alge muybridge stieglitz thonet eiffel hagia_sofia".split(" ");

const riss = () => fig(620, 330, [["forfra", 60, 20, 200, 110], ["fra siden", 360, 20, 110, 110], ["ovenfra", 60, 190, 200, 110]].map(([t, x, y, b, h], i) => R(x, y, b, h, "#eef3f1", 0, 3) + (i === 0 ? strek(`M${x} ${y + 26}H${x + b}M${x + 30} ${y + 26}V${y + h}M${x + b - 30} ${y + 26}V${y + h}`, S, 2) + strek(`M${x + 90} ${y + 26}V${y + 60}H${x + 110}V${y + 26}`, S, 1.6, 'stroke-dasharray="6 5"') : i === 1 ? strek(`M${x} ${y + 26}H${x + b}`, S, 2) : strek(`M${x + b / 2} ${y - 10}V${y + h + 10}`, GRA, 1.6, 'stroke-dasharray="14 4 3 4"')) + TX(x + b / 2, y + h + 24, t, { s: 18 })).join("") + strek("M260 20H356M260 130H356M60 134V186M260 134V186", GRA, 1.2, 'stroke-dasharray="3 5"') + TX(490, 200, "hel strek: kant du ser\nstiplet: skjult kant\nstrek og prikk: midten\ntynn med piler: mål", { s: 18, v: 500 }), "Tre riss av den samme krakken, plassert slik at bredden og høyden går igjen fra riss til riss. Ved siden av er strekene forklart.");
const brett = () => fig(640, 240, [["4 sider", 0], ["6, brevfold", 1], ["8, trekkspill", 2], ["8, hefte", 3]].map(([t, i]) => G(10 + i * 158, 10, 1, (i === 0 ? P("M10 30L70 10V150L10 170Z", "#fff") + P("M70 10L130 30V170L70 150Z", "#e9e4d6") : i === 1 ? P("M4 30L50 10V150L4 170Z", "#fff") + P("M50 10L96 30V170L50 150Z", "#e9e4d6") + P("M96 30L132 16V156L96 170Z", "#fff") + strek("M96 30V170", S, 3) : i === 2 ? seri(4, k => P(`M${4 + k * 33} ${k % 2 ? 10 : 30}L${37 + k * 33} ${k % 2 ? 30 : 10}V${k % 2 ? 170 : 150}L${4 + k * 33} ${k % 2 ? 150 : 170}Z`, k % 2 ? "#e9e4d6" : "#fff")) : P("M70 24Q40 4 8 20V160Q40 144 70 164Z", "#fff") + P("M70 24Q100 4 132 20V160Q100 144 70 164Z", "#e9e4d6") + strek("M16 26Q44 12 70 30M124 26Q96 12 70 30", S, 1.4) + strek("M70 50V66M70 116V132", ROD, 4)) + TX(70, 204, t, { s: 19 }))).join(""), "Fire måter å brette et ark på: ett brett gir fire sider, brevfold gir seks, trekkspill gir åtte, og to ark i hverandre gir et hefte på åtte sider.");
const samtykke = () => papir(["Kan vi vise bildet av deg?", "Hva: ett bilde og ett klipp på 6 sekunder", "Hvor: i utstillingen, ikke på nettet", "Hvor lenge: 23. april til 21. mai", "Du kan ombestemme deg når som helst. Si fra til: …", "Navn: ……………………   Dato: …………", "Foresatte (for deg som er barn): ……………………"]);
const kasse = () => fig(560, 190, TX(280, 26, "Boks til ti sokler, 1:20", { s: 19 }) + seri(3, i => R(20 + i * 180, 44, 156, 96, ["#eef3f1", "#f6efdd", "#f3e6e2"][i], 2) + TX(98 + i * 180, 84, ["tegning", "virkelig", "tegning"][i], { s: 18, v: 500 }) + TX(98 + i * 180, 116, ["5,5 cm", "110 cm", "1:20"][i], { s: 24, v: 700 })) + pil(178, 160, 198, 160, ROD) + TX(188, 184, "· 20", { s: 19, f: ROD }) + pil(378, 160, 358, 160, ROD) + TX(368, 184, ": 20", { s: 19, f: ROD }), "Fra tegning til virkelighet ganger du med målestokken. Andre veien deler du.");
const mening = () => fig(640, 220, seri(3, i => G(20 + i * 210, 10, 1, R(0, 0, 180, 150, "#fffdf6", 0, 2.4) + [C(90, 75, 34, ROD, 0), C(150, 122, 14, ROD, 0), seri(5, k => C(18 + k * 36, 75 + (k % 2 ? 26 : -26), 13, ROD, 0))][i] + TX(90, 180, ["ro", "ensomhet, fall", "rytme"][i], { s: 20 }))), "Tre ruter med røde sirkler: én stor i midten, én liten nede i hjørnet og fem i sikksakk.");

BOKER["kunst-10"].mer = [...(BOKER["kunst-10"].mer || []), () => [
{ navn: "Å slå opp i", laer: ["å finne fakta, mål og maler mens du arbeider", "å bruke tabeller, tegninger og ordlister som verktøy", "å se lenge på et bilde, sammenligne to og si noe om dem"],
  inn: [`Dette kapitlet leser du ikke fra begynnelse til slutt. Ha det oppslått på benken. Først kommer farge, tegning og mål, så verktøy og skjøter, sting, stoff, leire og papir, og maler du kan skrive av. Til slutt er det fem bilder å bli stående foran, seks par å sammenligne, en tidslinje, bildeordene og en liste over hvor bildene kommer fra.`,
    { tab: [["Jeg står fast fordi …", "Slå opp i"], ["fargen blir feil", "7A, En farge du skal treffe"], ["målene ikke stemmer", "7A, Regn før du kutter"], ["skjøten glipper", "7B, Når det går galt"], ["sømmen buler", "7C, Når det går galt med stoff"], ["jeg har glemt hvordan", "7D, Teknikker steg for steg"], ["jeg må spørre noen om lov", "7E, Lappen om samtykke"], ["jeg ikke har noe å si om et bilde", "7F, 7G og 7H"]], t: "Hvor skal du lete?" }],
  del: [
    { navn: "Farge, tegning og mål", km: "KM13550 KM13549", inn: [
      { f: F.fargesirkel({ deler: 12, navn: true }), t: "Fargesirkelen i tolv deler. Bruk siden i farger. Farger rett overfor hverandre kalles komplementære." },
      { tab: [["Virkning", "Slik får du den", "Eksempel"], ["ro", "naboer i sirkelen", "blå, blågrønn, grønn"], ["spenning", "motsatte farger", "blå mot oransje"], ["alvor", "lav metning, mørkt", "gråblå og brunt"], ["blikkfang", "én sterk mot mange dempede", "rødt mot grått"], ["dybde", "varmt foran, kaldt bak", "okergult foran blått"]], t: "Fargevalg etter hva du vil. Farger betyr ikke det samme i alle kulturer." },
      { rad: [{ f: F.fargetrapp("rød", { slag: "lyshet", n: 6 }), t: "**Lyshet:** hvor lys eller mørk" }, { f: F.fargetrapp("rød", { slag: "metning", n: 6 }), t: "**Metning:** hvor klar eller grå" }] },
      `### En farge du skal treffe
      1. Hvilken av de tolv ligner den mest på? Bland den først, i dobbelt så stor mengde som du tror.
      2. Mys, og sammenlign lysheten. Er prøven mørkere eller lysere enn det du skal treffe?
      3. Demp med motsatt farge i små dråper. Svart gjør fort fargen skitten.
      4. Stryk en prøve, la den tørke, og hold den inntil. Fargen endrer seg når den tørker.
      5. Skriv oppskriften i deler, for eksempel 4 : 1 : ½. Da kan en annen blande mer.

      **Skjermfarger** er lys og skrives RGB. **Trykkfarger** er CMYK: cyan, magenta, gul og svart. **NCS** er systemet på malingsprøver i Norge. I *3060-Y80R* er 30 svartheten, 60 kulørtheten, og Y80R betyr gul med 80 prosent rødt.`,
      { rad: [{ f: F.skravering("parallell", .5), t: "parallell" }, { f: F.skravering("kryss", .5), t: "kryss" }, { f: F.skravering("form", .5), t: "følger formen" }, { f: F.skravering("utgnidd", .5), t: "gnidd ut" }], t: "Fire måter å lage grått med blyant" },
      `### Perspektiv
      **Horisonten** er i høyde med øynene dine. Ser du rett på en vegg, bruker du *ett* forsvinningspunkt. Ser du et hjørne, bruker du *to*. Alle linjer som er parallelle i virkeligheten, møtes i samme punkt. Loddrette streker er loddrette.`,
      { rad: [{ f: F.perspektiv("rom", { linjer: true }), t: "Ett punkt: rommet sett rett innover" }, { f: F.topunkt({ linjer: true }), t: "To punkter: hjørnet" }] },
      `### Mennesker i skissen
      En voksen er omtrent sju og et halvt hode høy, og et barn på tolv er rundt seks og et halvt til sju. Midten av kroppen er omtrent ved skrittet, og utstrakte armer er omtrent like brede som personen er høy. Det er *gjennomsnitt* til hjelp når du tegner. Kroppen foran deg går foran regelen. I et rom tegner du alle voksne som står, med øynene på horisonten når du selv står.`,
      `### Målestokk og riss`,
      { f: riss(), t: "Tre riss som henger sammen", stor: true },
      { f: kasse(), t: "Gang når du går ut i verden, del når du går inn på arket" },
      { tab: [["Målestokk", "1 cm på arket er", "Brukes til"], ["1 : 1", "1 cm", "skjøter, knagger, trykk"], ["1 : 5", "5 cm", "lampe, forkle"], ["1 : 10", "10 cm", "sokkel, møbler"], ["1 : 20", "20 cm", "innredning, modell"], ["1 : 50", "50 cm", "rom og små bygg"], ["1 : 100", "1 m", "hele lokalet"]], t: "Hvilken målestokk?" },
      `### Regn før du kutter`,
      { tab: [["Du skal finne", "Regn slik", "Eksempel"], ["like mellomrom", "(vegg − alle bildene) : antall mellomrom", "(360 − 200) : 4 = 40 cm"], ["høyden på kroken", "150 + halve høyden − snora", "150 + 20 − 6 = 164 cm"], ["lengden på en rampe", "terskel · 12, helst · 15", "12 · 15 = 180 cm"], ["våt leire", "ferdig mål : (1 − krymping)", "15 : 0,9 ≈ 16,7 cm"], ["stoff med sømrom", "ferdig mål + sømrom på begge sider", "25 + 1 + 1 = 27 cm"], ["hull i en rekke", "(lengden − begge endene) : mellomrom", "(210 − 30) : 4 = 45 mm"], ["lister av ett bord", "delene + ett sagspor per kutt", "4 · 500 + 4 · 3 = 2012 mm"], ["sider i et hefte", "ark · 4", "6 · 4 = 24 sider"]], t: "Regnestykkene i boka, samlet" },
      `### Når tegningen ikke stemmer
      - Se på den i et speil, eller ta et bilde og snu det. Skjevheter du har vent deg til, kommer fram.
      - Hold blyanten loddrett. Hva ligger rett under hva?
      - Tegn mellomrommene i stedet for tingene.
      - Er rommet for trangt, står forsvinningspunktene for nær hverandre.
      - Er alt like tydelig, må noe bli svakere. Velg det som er lengst unna det du vil vise.`,
      { rad: [{ f: F.skrift("grotesk", "Rom", { navn: true }), t: "Uten seriffer: skilt og korte tekster" }, { f: F.skrift("antikva", "Rom", { navn: true }), t: "Med seriffer: lang tekst" }, { f: F.skrift("blokk", "Rom", { navn: true }), t: "Blokkseriffer: tunge titler" }], t: "Bruk høyst to skrifter i samme utstilling" },
      `**Skilt** må prøves på stedet. Skriv samme ord med bokstaver på 1, 3 og 6 cm, heng opp arkene, og gå bakover til du ikke kan lese hvert av dem. Skriv avstandene på arkene. Da har du din egen tabell, med det lyset og den veggen skiltet skal ha.`
    ], oppg: [
      { grad: 1, sp: "Hvilken målestokk passer best? a) en skjøt b) planen av hele lokalet c) en sokkel på et A4-ark", svar: "a) 1 : 1 b) 1 : 100 c) 1 : 10" },
      { grad: 2, sp: "En kopp skal være 9 cm høy ferdig brent. Leira krymper 12 prosent. Hvor høy må du lage den?", svar: "9 : (1 − 0,12) = 9 : 0,88 ≈ 10,2 cm." },
      { grad: 3, sp: "En vegg på 4,2 m skal ha fem bilder på 50 cm. Hvor stort blir mellomrommet når det er likt overalt, også ytterst?", svar: "Bildene er 5 · 50 = 250 cm. 420 − 250 = 170 cm. Seks mellomrom: 170 : 6 ≈ 28,3 cm." },
      { grad: 4, sp: "Fargen på veggen er 3060-Y80R. Du vil ha en som er lysere og roligere, men i samme fargetone. Foreslå en kode.", svar: "For eksempel 1020-Y80R: Mindre svarthet (10) gjør den lysere, mindre kulørthet (20) gjør den roligere, og Y80R er samme fargetone." }
    ] },

    { navn: "Verktøy, tre og skjøter", km: "KM13546 KM13548", inn: [
      `Verktøyet under bruker du **der du har fått opplæring og læreren sier ja**. Står du med noe du ikke har brukt før, spør du først.`,
      `### Måle, merke og holde fast`,
      { rad: [vt("tommestokk", "lengder, brett den helt ut"), vt("vinkel", "90 grader fra en rett kant"), vt("vater", "vannrett og loddrett"), vt("tvinge", "alltid to, med trebit imellom")] },
      `### Dele`,
      { rad: [vt("ryggsag", "korte, nøyaktige kutt"), vt("gjaeringskasse", "45 og 90 grader"), vt("stikksag", "buer i plater, emnet spent fast"), vt("metallsag", "tynne rør og beslag")] },
      `### Feste og forme`,
      { rad: [vt("drill", "forbor alltid, uten hansker"), vt("stemjern", "spor, begge hendene bak eggen"), vt("rasp", "grov form"), vt("pussemaskin", "med maske og avsug")] },
      `### Papir, trykk og metall`,
      { rad: [vt("papirkniv", "tre lette drag langs stål"), vt("falsebein", "skarpe bretter"), vt("valse", "tynt, jevnt lag"), vt("blikksaks", "hansker mot skarpe kanter")] },
      { tab: [["Før du starter", "Hvorfor"], ["Emnet er spent fast", "Hendene styrer, de holder ikke."], ["Hår, ermer og snorer er borte", "Alt som går rundt, drar inn."], ["Vernebriller på", "Før du slår på, ikke etter."], ["Hansker av ved bor og pussebånd", "Stoffet kan dra med seg hånda."], ["Avsug eller maske ved støv", "Trestøv er skadelig over tid."], ["Du vet hvor nødstoppen er", "Prøv å peke på den uten å lete."]], t: "Seks ting før du slår på" },
      `### Skjøter
      Spør: Hvilken vei blir den dratt? Skal den synes? Skal den kunne åpnes igjen? I en utstilling som varer i fire uker, er skruer ofte bedre enn lim.`,
      { rad: [sk("butt"), sk("plugg")] }, { rad: [sk("blad"), sk("tapp")] }, { rad: [sk("gjaering"), sk("sink")] },
      { tab: [["Plate eller tre", "Styrke", "Pass på"], ["kryssfiner", "sterk begge veier", "fliser på baksiden, teip langs kuttet"], ["MDF", "jevn, tung", "tåler ikke vann, støver mye"], ["furu", "sterk langs fibrene", "kvister kan slå gjennom malingen"], ["bjørk", "hard og seig", "forbor, ellers sprekker den"], ["papp, 5 mm", "stiv på høykant", "brett på tvers av bølgene med riss"], ["akryl", "gjennomsiktig, stiv", "sprekker ved bor, bruk lav fart"]], t: "Det vi bygger med" },
      { tab: [["Lim", "Til", "Holdetid i tvinge"], ["trelim", "tre mot tre", "ca. en halv time, tørt neste dag"], ["kontaktlim", "store flater", "treffer med en gang, god lufting"], ["limstift", "papir", "ingen"], ["tekstillim", "stoff på stoff", "les på flaska"]], t: "Les alltid på pakken: Tidene er omtrentlige" },
      `### Når det går galt
      - **Skruen sprekker enden:** Forbor, og gå minst 20 mm fra kanten.
      - **Kassen er skjev:** Mål begge diagonalene. Er de like, er den i vinkel. Press den lange diagonalen sammen før limet tørker.
      - **Delene er 2 mm for korte:** Sag en ny. Å strekke alt annet til å passe tar lengre tid.
      - **Limsøl under oljen:** Skrap med stemjern, og puss med fibrene. Neste gang tørker du limet bort mens det er vått.
      - **Laserkuttede deler er for løse:** Sporet er bredere enn tegningen. Lag prøvestykke med tre bredder, og velg.
      - **3D-printen slipper plata:** Vask plata, og gi delen større fot.`,
      { regel: `**Kutt:** Trykk en ren klut mot såret, hold det høyt, og si fra.

      **Brannskade:** Kjøl med lunkent, rennende vann i 20 minutter.

      **Noe i øyet:** Ikke gni. Skyll, og hent en voksen.

      **Alvorlig:** Ring 113. Slå av maskinen først hvis du kan gjøre det trygt.`, navn: "Hvis noen blir skadet" }
    ], oppg: [
      { grad: 1, sp: "Hva gjør du av og på før du bruker søylebor? Vernebriller, hansker, løst hår.", svar: "Briller på, hansker av, og håret samlet. Emnet spennes fast." },
      { grad: 2, sp: "En kasse er 300 × 400 mm. Hvor lang skal diagonalen være når den er i vinkel?", svar: "√(300² + 400²) = √250 000 = 500 mm. Begge diagonalene skal være 500 mm." },
      { grad: 3, sp: "Velg skjøt og festemåte til en sokkel som skal flyttes, brukes i fire uker og så tas fra hverandre. Begrunn.", svar: "For eksempel plater skrudd i lister i hjørnene, uten lim. Listene gir skruene godt feste, skruene kan tas ut igjen, og platene kan brukes til noe annet etterpå." }
    ] },

    { navn: "Sting, stoff, leire og papir", km: "KM13546 KM13547", inn: [
      `### Sting`,
      { rad: [{ f: F.teknikk("attersting", 3, { nr: false }), t: "**Attersting:** søm som skal holde" }, { f: F.teknikk("stilkesting", 3, { nr: false }), t: "**Stilkesting:** myke linjer og skrift" }] },
      { rad: [{ f: F.teknikk("kjedesting", 3, { nr: false }), t: "**Kjedesting:** tykk linje som kan fylle flater" }, { f: F.teknikk("knappehullsting", 3, { nr: false }), t: "**Knappehullsting:** sterk kant" }] },
      `### Glidelås
      Prøv alltid på restestoff først. Merk midten på både stoffet og glidelåsen.`,
      ark("glidelaas"),
      `### Fald og falsk fald
      En **fald** brettes to ganger, så den rå kanten ligger gjemt. En **falsk fald** (belegg) er en egen stripe stoff som syes på og vendes inn, og den er god der kanten buer. Til en vanlig fald på 2 cm trenger du 3 cm ekstra: 1 cm som brettes inn først, og 2 cm som synes på vranga.`,
      `### Vaskemerker`,
      { rad: ["vask30", "vask60", "handvask", "ikkevask"].map(vm) }, { rad: ["ikkeblek", "trommellav", "ikketrommel", "heng"].map(vm) }, { rad: ["strykkald", "strykvarm", "ikkestryk", "rens"].map(vm) },
      { tab: [["Fiber", "Kjennetegn", "Godt til"], ["bomull", "myk, krymper litt i første vask", "forkle, bannere, trykk"], ["lin", "sterk, krøller, blankner ved press", "broderi, duker"], ["ull", "varm, elastisk, tover seg", "filt, varme plagg"], ["polyester", "sterk, smelter ved høy varme", "ute, foringer"], ["viskose", "tung, faller mykt, svak når den er våt", "draperinger"]], t: "Fem fibre" },
      `### Når det går galt med stoff
      - **Rede på undersiden:** Overtråden ligger feil. Løft trykkfoten, og tre på nytt.
      - **Sømmen buler:** Du drar, eller spenningen er for høy. Press sømmen flat før du dømmer den.
      - **Trykket flyter ut:** For mye farge eller for fuktig stoff. Dupp, og la stoffet være helt tørt.
      - **Plagget vrir seg:** Mønsteret lå skjevt på trådretningen. Pila skal ligge langs jarekanten.`,
      `### Leire
      Fra våt til ferdig går leira gjennom fem tilstander: **våt** (forme), **lærhard** (sette sammen, skjære), **knusktørr** (vente), **råbrent** (glasere) og **glasurbrent** (bruke). Deler settes bare sammen når begge er lærharde. Riss, slikker, press.

      Skal du bygge noe større enn hånda di, lønner det seg å tenke som en arkitekt: Tykk nok vegg nederst, og la den nederste delen stivne litt før du legger på mer. Dekk kanten du skal bygge videre på, med fuktig klut, og resten med ingenting. Skriv navn og dato i bunnen mens leira er lærhard. Etter brenningen er det for sent.`,
      { tab: [["Feil", "Årsak", "Neste gang"], ["sprekk ved skjøten", "ulik fuktighet", "legg delene sammen under plast natta over"], ["plata bøyer seg", "løftet i én ende", "snu mellom to fjøler, tørk med vekt"], ["sprekker i ovnen", "ikke tørr helt inn", "hul ut, og gi alle hulrom et lite hull"], ["glasuren renner", "for tykt lag", "hold de nederste 5 mm fri"]], t: "Når det går galt i leire" },
      `### Papir: fire måter å brette på`,
      { f: brett(), t: "Tell sidene: Hvert felt har to", stor: true },
      `Papir har **fiberretning**, akkurat som tre. Bøy arket forsiktig begge veier: Det gir minst motstand når bretten går *langs* fibrene. Bretter du på tvers, sprekker tykt papir. Lag et riss med falsebein først.

      ### Knuter
      **Båtsmannsknop** binder sammen to like tau, og er lett å løse. Den kan gli opp, så den skal aldri bære noe. **Dobbelt halvstikk** fester en snor rundt en stang, og er tegnet i neste del. En **løkke som ikke glir** (pålestikk) brukes når noe skal henge trygt i en krok. Heng aldri noe over folk med bare en knute. Bruk godkjente beslag, og la en voksen kontrollere.

      ### Vaske, spare og reparere
      Børst bort flekken først, og vask så mildt du kan. Slitte steder forsterkes *før* det blir hull, med en lapp på vranga. Restestoff over 10 cm er verdt å spare, sortert etter fiber og ikke bare etter farge. Skriv fiberen på en teipbit. Ull og bomull oppfører seg helt ulikt i den samme vasken.`
    ], oppg: [
      { grad: 1, sp: "Hvilket sting passer? a) skrive navnet ditt i broderi b) feste to stoffer som skal dras i c) kante en ullfilt", svar: "a) stilkesting b) attersting c) knappehullsting" },
      { grad: 2, sp: "Et banner skal være 90 cm langt når det er ferdig, med 2 cm vanlig fald i begge ender. Hvor langt klipper du?", svar: "Hver fald trenger 3 cm. 90 + 3 + 3 = 96 cm." },
      { grad: 3, sp: "Du skal lage en folder på åtte sider som leses i rekkefølge og kan stå på et bord. Hvilken brett velger du?", svar: "Trekkspill. Den har åtte sider når du teller begge sidene av fire felt, sidene kommer etter hverandre, og den står av seg selv." }
    ] },

    { navn: "Teknikker steg for steg", km: "KM13546", inn: [
      `Dette er teknikkene som går igjen i arbeidene. Tegningene viser *rekkefølgen*. Teksten under hver av dem handler om det tegningen ikke kan vise: hvordan det skal kjennes, og hva du ser når det er feil.`,
      `### Bore et hull`,
      ark("bore", 145),
      `Boret skal lage spon, ikke støv. Kommer det støv eller røyk, er boret sløvt, eller du presser for hardt. Skal hullet ha en bestemt dybde, setter du en teipbit på boret.`,
      `### Skru sammen`,
      ark("skru_tre", 145),
      `Skrur du i enden av en list, holder skruen dårligere enn på tvers av fibrene. Bruk da en lengre skrue, eller sett en kloss i hjørnet. Skruen skal gå minst to tredeler inn i den nederste delen.`,
      `### Lime med tvinger`,
      ark("lime", 145),
      `Legg *alt* klart før du åpner flaska: tvinger, trebiter, klut og vinkel. Prøv hele oppsettet tørt én gang. Tyter det ut små dråper langs hele skjøten, er mengden riktig. Kommer det ingenting, mangler det lim. Renner det, har du brukt for mye. Mål vinkelen etter at tvingene er strammet, for det er da delene flytter seg.`,
      `### Olje og maling på tre`,
      ark("overflate", 200),
      `Fuktig luft reiser fibrene. Pusser du lett etter det første laget, blir det andre glatt. Prøv alltid på baksiden, og la prøven tørke over natta. Kluten med linolje kan ta fyr **av seg selv**. Den legges rett i metallboksen med lokk eller i vann.`,
      `### Skjøte leire`,
      ark("skjote_leire", 145),
      `Kjenn på begge delene med baksiden av hånda. Er den ene kaldere, er den våtere. Da legger du dem sammen under plast til neste økt. En hank som settes på for tidlig, siger. En som settes på for sent, slipper.`,
      `### Glasere`,
      ark("glasere", 145),
      `Tell til tre når du dypper, og hold deg til det tallet på alle prøvene. Da er det bare *én* ting som er endret når to prøver blir ulike. Skriv glasurens navn og antall strøk under bunnen med oksidblyant eller riss.`,
      `### Linotrykk`,
      ark("linotrykk", 200),
      `Et godt fargelag lyder. Når valsen lager en jevn, knitrende lyd, er laget tynt nok. Smatter det, er det for mye farge. De første to trykkene er sjelden de beste. Varm plata i hendene først, så blir den mykere å skjære i.`,
      `### Sjablong`,
      ark("sjablong", 200),
      `Øyer midt i en bokstav, som i O og A, faller ut når du skjærer. Lag små bruer som holder dem fast. Se på sjablongskrift på trekasser: Bruene er blitt en del av stilen.`,
      `### Tre symaskinen`,
      ark("symaskin_tre", 200),
      `Ni av ti problemer på symaskinen sitter i tråden. Tre på nytt *med trykkfoten oppe* før du gjør noe annet. Hjelper ikke det, bytter du nål. En nål som har truffet en knappenål, er bøyd selv om du ikke ser det.`,
      `### Sy i en knapp`,
      ark("knapp", 145),
      `Knappen på et forkle blir dratt i, så den trenger en liten hals. Fest tråden på vranga til slutt, med to små sting oppå hverandre. En knute alene går opp i vask.`,
      `### Dobbelt halvstikk`,
      ark("halvstikk", 200),
      `Snora som ligger stramt, styrer retningen. Holder du den på skrå, blir ribben skrå. Den samme knuten fester en snor til en ramme eller en pinne.`,
      `### Lodde`,
      ark("lodde", 145),
      `En god loddeskjøt er blank og ligner et lite telt. En kule som ligger oppå, har ikke festet seg, fordi delene ikke var varme nok. Varm delene, ikke tinnet. Sitter det fast en tråd på feil sted, varmer du opp skjøten på nytt og løfter den av. Ikke rykk.`,
      { tab: [["Teknikk", "Riktig når", "Feil når"], ["bore", "lange spon", "røyk, hyl"], ["lime", "små dråper langs hele skjøten", "tørr skjøt eller pytt"], ["leire", "ingen strek i skjøten", "strek som kommer igjen etter tørking"], ["lino", "tynt lag som knitrer", "farge i sporene"], ["sy", "like på begge sider", "løkker under"], ["lodde", "blankt telt", "matt kule"]], t: "Kontroller med øyne og ører" }
    ], oppg: [
      { grad: 1, sp: "Løkker på undersiden av sømmen. Hva gjør du først?", svar: "Løfter trykkfoten og trer overtråden på nytt." },
      { grad: 2, sp: "Ordet HALL skal skjæres i lino. Hvordan må det stå på plata, og hvilke av bokstavene ser like ut speilvendt?", svar: "Hele ordet må stå speilvendt, fra høyre mot venstre. H og A er like når de speiles. L er det ikke." },
      { grad: 3, sp: "To glasurprøver ble ulike. Den ene ble dyppet i tre sekunder på råbrent leire, den andre malt i to strøk på lærhard leire. Hva kan du lære av prøvene?", svar: "Svært lite, for minst tre ting er endret: måten å legge på, tykkelsen og leiras tilstand. Gjør prøven om igjen, og endre én ting om gangen." }
    ] },

    { navn: "Maler du kan skrive av", km: "KM13551 KM13548", inn: [
      `Gode arbeidsvaner er mest gjentakelse. Her er seks maler fra Prøverommet. Skriv dem av, og stryk det du ikke trenger.

      En mal gjør ikke tenkningen for deg. Den passer på at du ikke glemmer noe når du har det travelt, og i slutten av et prosjekt har alle det travelt. Heng de to første over benken. De fire andre trengs først når noen utenfor klassen skal møte det dere har laget.`,
      `### 1. Økta på ett minutt`,
      { tab: [["Dato og tid", "Dette skjedde", "Jeg tror det skyldes", "Neste gang"], ["3.3, 90 min", "tappen sprakk", "hullet var for nær enden", "20 mm fra kanten"], ["", "", "", ""]], t: "Prosessnotatet" },
      `### 2. Brukertest
      - Hvem prøver, og hva skal de få til? Si oppgaven, ikke løsningen.
      - Ti stille. Skriv hva de gjør, ikke hva du håper.
      - Ta tida, og tell feil.
      - Spør etterpå: «Hva trodde du skulle skje da du tok i den?»
      - Endre én ting før neste person.

      Tre til fem personer er nok til å finne de største problemene. Velg noen som *ikke* har hørt deg snakke om prosjektet i ukevis. Er tingen laget for andre enn klassen, må minst én av testerne ligne på dem den er laget for: en på åtte, en på åtti, en i rullestol, en som ikke leser norsk. Takk dem, og fortell etterpå hva dere endret.`,
      `### 3. Lappen om samtykke`,
      { f: samtykke(), t: "Skriv hva, hvor og hvor lenge. Ta vare på den.", stor: true },
      `### 4. Kildelisten
      Skriv med en gang du låner noe. Det er vanskelig å finne igjen senere. Et skjermbilde av siden der du fant bildet, med adressen synlig, tar ett sekund og sparer en halv time. Husk at lyd, skrifter og mønstre også er laget av noen.`,
      { tab: [["Tittel", "Laget av, år", "Funnet hos", "Lisens"], ["Neshornet", "Albrecht Dürer, 1515", "Metropolitan Museum of Art", "CC0"], ["Lyd av sag", "egen, 2027", "verkstedet", "egen"], ["Utkast til logo", "KI-verktøy, bearbeidet for hånd", "navnet på verktøyet, dato", "merket med KI"]], t: "Fire opplysninger om alt du ikke har laget selv" },
      `### 5. Trygt nok?`,
      { tab: [["Hva kan skje?", "Hvor ille?", "Hva gjør vi?", "Hvem?"], ["sokkelen velter", "middels", "sekk med sand nederst, prøv et dult", "gruppe 2"], ["noen snubler i ledning", "middels", "teip og matte, eller batteri", "gruppe 1"], ["trangt når det er kø", "høyt", "tell folk, to utganger åpne", "læreren"]], t: "Risiko på ett ark. En voksen går gjennom den." },
      `Et eldre lokale har egne regler for hvor mange som kan være der. Det er eieren og brannvesenet som svarer på det, ikke klassen. Spør tidlig.

      Et godt tiltak fjerner faren, og et dårligere advarer mot den. «Teip fast ledningen» er bedre enn «Pass på ledningen». «Bruk batterilykt» er best.

      ### 6. Åpningen
      - **To uker før:** invitasjon med dato, klokkeslett, adresse og opplysning om rampe.
      - **Én uke før:** ferdige merkelapper, lest høyt av en annen.
      - **Dagen før:** gå runden med lyset på. Fjern alt som ikke hører til.
      - **Samme dag:** én tar imot, én svarer, én fyller på. Alle spiser før dørene åpner.
      - **Etterpå:** takk alle med navn. *Alle.*`,
      { regel: "Hvem er det for, og hvem har vi spurt?\n\nHva har vi prøvd, og hva endret vi?\n\nHva vet vi, hva tror vi, og hva vet vi ikke?\n\nHvem har vært med uten å være nevnt?", navn: "Fire spørsmål som henger på veggen i verkstedet" }
    ], oppg: [
      { grad: 2, sp: "Hva mangler på denne samtykkelappen? «Kan vi bruke bildet av deg? Ja / nei»", svar: "Hvilket bilde det gjelder, hvor det skal vises, hvor lenge, at personen kan ombestemme seg og hvem hen sier fra til, navn, dato og foresatte hvis det er et barn." },
      { grad: 3, sp: "Skriv et prosessnotat på tre linjer om noe som gikk galt for deg denne uka, i dette faget eller et annet.", svar: "Et godt notat sier hva som skjedde uten å unnskylde det, gjetter på én årsak og bestemmer én konkret ting til neste gang." }
    ] },

    { navn: "Se lenge: fem bilder til", km: "KM13554 KM13553", inn: [
      `På et museum bruker folk ofte bare noen sekunder på hvert bilde. Her er fem som tåler ti minutter. Ta ett når du står fast i ditt eget arbeid. Hvert av dem har ett grep du kan låne.

      Fordel de ti minuttene slik: tre minutter uten å skrive, tre minutter med blyant der du bare tegner opp hvor de største formene ligger, to minutter til spørsmålene under, og to minutter til å se på nytt. Det siste er det viktigste. Da oppdager du det du gikk forbi. Er dere to, sitter den ene med ryggen til og tegner etter det den andre forteller.`,
      `### Hun som kommer opp trappa`,
      kv("pesta", 260),
      `**Se:** Vi står øverst og ser ned. Hvor går linjene i panelet? Følg dem, og se hvor de slipper deg.

      **Undersøk:** Theodor Kittelsen brukte **fugleperspektiv**, som ofte gjør folk små. Her virker det motsatt. Hva er det med retningen hennes som gjør det? Hvor mye av bildet er nesten svart?

      **Prøv:** Fotografer den samme trappa ovenfra og nedenfra, med én person som står helt stille. I hvilket bilde har personen makten?`,
      `### Kjolen som blir gulv`,
      kv("mada", 250),
      `**Se:** Følg kanten av kjolen nedover med øynene. Hvor slutter den, og hvor begynner gulvet? Finn stedene der du ikke er sikker.

      **Undersøk:** Gustav Klimt ga bare ansiktet og armene skygger. Alt annet er flate og mønster. Likevel står Mäda, ni år gammel, støtt. Dekk til beina hennes. Hva forsvinner?

      **Prøv:** Tegn en person du kjenner. Bruk skygge bare i ansiktet, og fyll klær og bakgrunn med det samme mønsteret. Hva skal til for at personen ikke blir borte?`,
      `### Farten i to skjørt`,
      kv("dans_storstuen", 330),
      `**Se:** Mys til detaljene er borte. Hvor mange lyse steder er igjen? Let så etter alle som står langs veggen.

      **Undersøk:** Halfdan Egedius var 18 år da han malte dette. Skjørtene er uklare, og de som danser, holder hverandre fast. Et skarpt bilde av de samme skjørtene ville stoppet dansen. Hvilke deler *er* tydelige, og hvorfor akkurat de?

      **Prøv:** Fotografer en som snurrer, med lang lukkertid (rundt 1/8 sekund) og kameraet på et bord. Ta ti bilder. Velg det der du kjenner farten uten å miste personen.`,
      `### Ruter til å ha på seg`,
      kv("inkatunika", 260),
      `**Se:** Tell rutene i én rad. Hva skjer med rutene helt ytterst? Se på den nederste kanten.

      **Undersøk:** Tunikaen er vevd i Inkariket for rundt fem hundre år siden, i ull fra lama og alpakka. Mønsteret er vevd inn, og fine stoffer var svært verdifulle. Bare rette vinkler, tre farger, og likevel vet øyet straks hvor halsen er. Hvordan får trappene det til? Se for deg hundre slike ved siden av hverandre.

      **Prøv:** Tegn et rutenett på ti ganger tolv. Lag en drakt til en gruppe du finner på, med tre farger og ingen buer. Den skal kunne kjennes igjen på femti meters avstand.`,
      `### Bare øynene`,
      kv("nokken", 420),
      `**Se:** Hvor mye av nøkken har Kittelsen faktisk tegnet? Mål det med lillefingeren. Hvor er det lyseste stedet i bildet?

      **Undersøk:** Alt vannrett er stille. Hva er det som bryter? Bildet virker fordi noe er **utelatt**, akkurat som i en god film der monsteret kommer sent.

      **Prøv:** Tegn et rom der noe nettopp har skjedd, uten å vise hva. Tre spor er nok.`,
      { tab: [["Bilde", "Grepet", "Bruk det i"], ["Pesta i trappen", "utsiktspunkt", "film, foto, tegneserie"], ["Mäda Primavesi", "skygge bare ett sted", "portrett, plakat"], ["Dans i storstuen", "uskarphet som viser fart", "foto, maleri"], ["Tunikaen", "få farger, få former", "logo, tekstil"], ["Nøkken", "det som er utelatt", "alt"]], t: "Fem grep å låne" }
    ], oppg: [
      { grad: 1, sp: "Ett av de fem verkene er laget for å brukes på kroppen. Hvilket, og hvilken teknikk er det laget i?", svar: "Tunikaen. Den er vevd i ull." },
      { grad: 3, sp: "Pesta er 27,3 × 22,8 cm, og Mäda Primavesi er 149,9 × 110,5 cm. Omtrent hvor mange ganger så stor flate har Mäda?", svar: "27,3 · 22,8 ≈ 622 cm². 149,9 · 110,5 ≈ 16 564 cm². 16 564 : 622 ≈ 26,6, altså nesten 27 ganger så stor." },
      { grad: 4, sp: "Sammenlign Pesta og Nøkken. Begge er skumle. Hvilket av dem viser mest, og hvilket skremmer deg mest? Begrunn med virkemidler.", svar: "Pesta viser et helt ansikt og en kropp på vei mot oss, og det skumle ligger i retningen og mørket. Nøkken viser nesten bare øyne i stille vann, og det skumle ligger i det vi ikke får vite. Begge valg er rimelige når de peker på noe i bildet." }
    ] },

    { navn: "To bilder om gangen", km: "KM13554 KM13553", inn: [
      `Det er lettere å se et bilde når det står ved siden av et annet. Forskjellen peker på valg du ellers ville tatt for gitt. Bruk tre setninger til hvert par: **Begge …**, **Men i det ene …**, **Derfor …**

      Den tredje setningen er den vanskeligste. Den skal si hva forskjellen *gjør*, ikke bare at den finnes.`,
      `### Samme sommer, samme tjern`,
      par("kielland_sommernatt", "peterssen_sommernatt"),
      `Kitty Kielland og Eilif Peterssen malte begge på gården Fleskum i Bærum sommeren 1886. De så det samme vannet i det samme lyset. Hun løfter blikket mot åsen og himmelen. Han ser ned, så himmelen bare finnes som speilbilde, og månen med.

      Dekk til den øverste tredelen av Kiellands bilde. Hva ligner det på da? Hvilket av bildene ville du helst vært alene i, og hvilket tegn i bildet er grunnen?`,
      `### Vinter som minne, vinter som vær`,
      par("dahl_vinter", "thaulow_vinter"),
      `J.C. Dahl malte vinteren ved Sognefjorden i Dresden, etter en reise året før. Bautasteinen står alene mot fjellet, og ingen mennesker er å se. Frits Thaulow malte Simoa mer enn femti år senere, og han arbeidet mye ute. Her er det gjerde, hus og en som ror.

      Dahl *bygger* et landskap for å si noe om fortid og størrelse. Thaulow undersøker hvordan snø og vann ser ut akkurat den dagen. Finn tre farger i Thaulows snø som ikke er hvite. Hva ville skjedd med Dahls bilde om du satte inn roeren?`,
      `### Strøk som ligger, strøk som løper`,
      par("vannliljer", "sypresser"),
      `Claude Monet og Vincent van Gogh lar begge penselstrøkene synes. Hos Monet er de korte og ligger mest vannrett, og horisonten er borte. Hos van Gogh har strøkene retning: Kornet, treet og skyene drives av den samme vinden.

      Tegn bare *retningen* på strøkene i hvert bilde, med piler og uten motiv. Legg de to arkene ved siden av hverandre. Du har nå tegnet forskjellen på stillhet og uro.`,
      `### Makt i stein`,
      par("hatshepsut", "chalchiuhtlicue", 420),
      `Den første er Hatshepsut, en kvinne som var konge av Egypt for omtrent 3500 år siden. Den andre er vanngudinnen Chalchiuhtlicue, laget av mexicafolket før 1521. Kunstnerne kan aldri ha hørt om hverandre. Likevel er begge figurene symmetriske, tunge og vendt rett mot oss, og begge kjennes igjen på det de har på hodet.

      Hvorfor velger så mange ulike kulturer symmetri når de skal vise makt? Prøv selv: Still deg rett opp med armene likt, og be noen ta et bilde. Legg så vekten på ett bein. Hvilken av dere ser ut til å bestemme?`,
      `### Flis som retning, flis som teppe`,
      par("mihrab", "iznik", 520),
      `Begge veggene er av glaserte fliser fra den islamske verden. Mihraben fra Isfahan er satt sammen som mosaikk av små, tilskårne biter. Den viser retningen mot Mekka, og alt i den peker inn mot nisjen. Feltet fra Iznik er malt på fliser som ligger kant i kant. Det har ingen bestemt midte og kunne fortsatt i alle retninger. Det er bare kanten som stopper det.

      Skriften i mihraben er både tekst og mønster. Finn den. Hvilket av de to prinsippene passer til en inngang, og hvilket passer til en lang korridor?`,
      `### Vevd, og tenkt som vevd`,
      par("enhjorning", "tre_prinsesser", 390),
      `Enhjørningen er et ekte vevd teppe, nesten fire meter høyt, laget rundt 1500. *Tre prinsesser* er malt med vannfarge rundt 1892 av Gerhard Munthe. Han lot seg inspirere av gamle norske billedtepper, og flere av bildene hans ble vevd etterpå.

      Begge fyller flaten til kanten, og ingen av dem har skygger på bakken. Hvor mange lag av dybde finner du? Se på prinsessenes konturer. Det er en strek en vever kan følge. Hva må forenkles i *ditt* bilde hvis det skal bli tekstil?`,
      { tab: [["Når du sammenligner", "Spør"], ["utsnitt", "Hva har den ene tatt med som den andre lot være?"], ["lys", "Kommer det samme sted fra?"], ["strek og strøk", "Hvor fort virker det laget?"], ["formål", "Hvem skulle se det, og hvor?"], ["størrelse", "Hva skjer om de bytter format?"], ["tid", "Hva visste den siste som den første ikke visste?"]], t: "Seks innganger" },
      { tenk: "Finnes det to bilder det ikke er mulig å sammenligne?", svar: "Neppe. Alle bilder har kant, flate, lys og en som ser. Men sammenligningen kan være lite *nyttig*. Den er god når den får deg til å oppdage noe du ellers ville gått forbi." }
    ], oppg: [
      { grad: 1, sp: "Hvilket av de to sommernattbildene viser himmelen bare som speilbilde?", svar: "Peterssens." },
      { grad: 2, sp: "Rett opp denne sammenligningen, så den sier noe om virkning: «Det ene er lyst, det andre er mørkt.»", svar: "For eksempel: «Begge viser vann om natten. Men i det ene er himmelen med, og derfor kjennes stedet åpent. I det andre er vi stengt inne mellom trær, og månen ligger under oss.»" },
      { grad: 3, sp: "Enhjørningsteppet er 368 × 251,5 cm. Tre prinsesser er 76 × 57,5 cm. Tegn begge som rektangler i målestokk 1 : 50. Hvilke mål får de?", svar: "Teppet: 7,4 × 5,0 cm. Prinsessene: 1,5 × 1,15 cm." },
      { grad: 5, sp: "Lag et eget par: ett verk fra denne boka og én ting du har laget selv. Skriv teksten som skal henge mellom dem, på høyst 80 ord.", svar: "En god tekst bruker «begge», «men» og «derfor», peker på noe man kan se i begge, og forklarer hva forskjellen gjør. Den unnskylder ikke ditt arbeid og skryter ikke av det." }
    ] },

    { navn: "Ord, tid og bildene i boka", km: "KM13554 KM13553", inn: [
      { tab: [["Ord", "Spør deg selv", "Setning du kan bruke"], ["komposisjon", "Hvor er tyngden?", "Alt samler seg nede til venstre, så …"], ["utsnitt", "Hva er kuttet bort?", "Vi ser bare hendene, derfor …"], ["valør", "Hvor er det lysest?", "Lyset stopper ved …"], ["negativ form", "Hvordan er mellomrommet?", "Tomrommet ligner …"], ["rytme", "Hva gjentar seg?", "Vinduene går igjen, til …"], ["tekstur", "Hvordan kjennes det?", "Overflaten virker …"], ["synsvinkel", "Hvor står jeg?", "Vi ser nedenfra, og da …"], ["kontekst", "Når og for hvem?", "Bildet ble laget for …"]], t: "Åtte ord, åtte spørsmål" },
      { f: mening(), t: "Samme form og farge. Bare komposisjonen er endret." },
      { f: F.kunsttid({ ider: ["bjorn", "neshorn", "nattevakten", "merian", "turner", "stieglitz", "improvisasjon", "mada"], tittel: true }), t: "Åtte verk til på tidslinjen", stor: true },
      { tab: [["Når", "Retning", "Navn i boka"], ["ca. 1400–1600", "renessanse", "Leonardo, Dürer"], ["1600-tallet", "barokk", "Gentileschi, Rembrandt"], ["ca. 1800–1850", "romantikk", "Turner, Tidemand og Gude"], ["ca. 1850–1890", "realisme", "Bonheur, Manet, Backer"], ["1870–1890", "impresjonisme", "Monet, Morisot, Degas"], ["fra ca. 1905", "ekspresjonisme", "Kandinskij, Munch som forløper"], ["ca. 1890–1910", "jugend", "Klimt"], ["fra 1978", "samisk samtidskunst", "Marakatt-Labba, Persen, Sara, Nango"]], t: "Årstallene er omtrentlige, og flere av kunstnerne passer i mer enn én rad" },
      `### Hvor finner jeg bilder jeg kan bruke?
      Mange museer har samlingen sin åpent på nettet, også Nasjonalmuseet. Søk på motiv, teknikk eller sted. Se etter merket **CC0**, **CC BY** eller «falt i det fri», og skriv ned adressen med en gang. Verk av kunstnere som lever eller døde for mindre enn 70 år siden, må du som regel spørre om. Derfor er flere av verkene i kapittel 4 bare omtalt med ord. De er verdt å søke opp.

      Søk gjerne på mer enn det du alt kjenner. Prøv ordene *vev*, *håndtak*, *rom*, *hender* eller stedet du bor på. Når du finner noe som overrasker, lagrer du tre ting: navnet på verket, adressen og én setning om hvorfor du stoppet. Etter en måned har du din egen samling.

      ### Et bilde på sju linjer
      Trenger du en kort tekst om et bilde, kan den bygges slik: (1) hvem, hva og når. (2) Det største du ser. (3) En detalj de fleste går forbi. (4) Et virkemiddel og hva det gjør. (5) Hva som skjedde i verden da, hvis det betyr noe. (6) Hva du tror det handler om. (7) Hva du fortsatt lurer på.

      «*Sarvvis* er skåret i tre av John Savio i 1920-årene. En mann og en rein drar hver sin vei. Mellom dem går et tau som bare er en strek. Fordi det er så tynt og så stramt, kjenner vi draget i armene. Savio viste samisk arbeid innenfra i en tid da få andre gjorde det. Jeg tror det handler om to som begge har rett. Jeg lurer på hvem som slipper først.»

      ### Når to er uenige om et bilde
      En tolkning er god når den bygger på noe som er *i* bildet, og når den forklarer mer enn én detalj. Den er svak når den passer til hvilket som helst bilde. Er dere uenige, peker dere på stedet i bildet som får dere til å mene det dere mener. Ofte ser dere på hvert deres hjørne, og da har begge funnet noe.

      ### Bildene i boka
      Kunstverkene er ekte og falt i det fri. Fotografiene av dem er lagt ut av museene eller fotografene med fri lisens. Her står hvor de kommer fra. Tegningene er laget til Skolen.`,
      ...[0, 1, 2].map(i => ({ f: `<div style="font-size:.84em">` + F.kunstkilder(VERK.slice().sort((a, b) => F.KUNST[a].t.localeCompare(F.KUNST[b].t, "nb")).filter((_, n, l) => Math.floor(n * 3 / l.length) === i)) + "</div>" }))
    ], oppg: [
      { grad: 2, sp: "Beskrivelse eller tolkning? a) Sirkelen er liten. b) Sirkelen er ensom. c) Sirkelen er nederst i hjørnet.", svar: "a) beskrivelse b) tolkning c) beskrivelse" },
      { grad: 4, sp: "Velg to verk fra hver sin tidslinje i boka (kapittel 4 og her). Finn et spørsmål som passer til begge, og svar på det med tre setninger.", svar: "For eksempel Hestemarkedet og Mellomdekket, med spørsmålet «Hvem har plass i dette bildet?». I Hestemarkedet fyller dyrene nesten alt, og menneskene må holde fast. På skipet er det folk overalt, men landgangen deler dem. Begge viser hvem som må flytte seg." },
      { grad: 5, sp: "Velg et bilde i boka du ikke likte. Se på det i fem minutter, og skriv hva som endret seg, eller hvorfor ingenting gjorde det.", svar: "Svaret er ditt eget. Det er godt når du peker på noe du ikke så med en gang, og når du skiller mellom hva bildet gjør, og hva du liker." }
    ] }
  ],
  sam: ["Slå opp mens du arbeider, ikke etterpå.", "Skriv kilden i det øyeblikket du låner noe.", "Nevn alle som har vært med."] }
]];
}
