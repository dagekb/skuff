/* Naturfag 6, kapittel 4: Dit ingen skulle komme. Skilt nr. 104 (månen), 110 (fjellene) og 112 (skuringsstein, det ene skiltet som er helt riktig).
   Notat 4 om nummer 47: funnet i morenen foran Tindbreen, ingen korn eller lag, avrundede groper. Jern og nikkel synker til midten av store asteroider. Her står ordet meteoritt for første gang.
   Tindbreen er funnet på: fronten har trukket seg tilbake 0 m (1750), 400 (1870), 650 (1904), 1000 (1934), 1700 (1960), 1600 (1995), 2400 (2026). Funnstedet er 500 m innenfor den ytterste morenen, isfritt rundt 1885. */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, skilt, klump, NOTAT, diagram } = BOKER["natur-6"].v;
const FASER = ["nymåne", "voksende\nmånesigd", "første kvarter", "voksende\nmåne", "fullmåne", "minkende\nmåne", "siste kvarter", "minkende\nmånesigd"];
// Månen rundt jorda sett ovenfra, og slik vi ser den herfra
const maanebane = () => { const cx = 318, cy = 268, inn1 = seri(8, i => { const a = i * Math.PI / 4, x = cx + 104 * Math.cos(a), y = cy - 104 * Math.sin(a), X = cx + 222 * Math.cos(a), Y = cy - (i % 4 === 2 ? 196 : 200) * Math.sin(a) - 14; return C(x, y, 15, "#3b3f55", 0) + P(`M${rd(x)} ${rd(y - 15)}A15 15 0 0 1 ${rd(x)} ${rd(y + 15)}Z`, "#f4f1e4", 0) + C(x, y, 15, "none", 2, "#c9d2ee") + `<clipPath id="n6mf${i}"><circle cx="${rd(X)}" cy="${rd(Y)}" r="29"/></clipPath><g clip-path="url(#n6mf${i})">${inn(F.manefase(i * 29.53 / 8 + (i ? 0 : .2), { b: 100 }), X - 36, Y - 36, 72, 72)}</g>` + C(X, Y, 28.6, "none", 1.4, "#8f9bd0") + TX(X, Y + 52, FASER[i], { s: 15.5, f: "#fff" }); });
  return fig(720, 540, R(0, 0, 720, 540, "#141733", 14, 0) + C(cx, cy, 104, "none", 2, "#6f7ab0", 'stroke-dasharray="6 7"') + inn1 + C(cx, cy, 27, "#2f7fd0", 2.4) + P(`M${cx - 18} ${cy - 12}C${cx - 6} ${cy - 24} ${cx + 6} ${cy - 18} ${cx + 2} ${cy - 6}C${cx - 2} ${cy + 4} ${cx - 12} ${cy + 2} ${cx - 18} ${cy - 12}Z`, "#59b85a", 0) + P(`M${cx + 4} ${cy + 8}C${cx + 14} ${cy + 2} ${cx + 20} ${cy + 8} ${cx + 12} ${cy + 18}Z`, "#59b85a", 0) + TX(cx, cy + 45, "jorda", { s: 15, f: "#fff" })
    + [150, 230, 310, 390].map(y => pil(704, y, 632, y, "#ffd23f", 6)).join("") + TX(668, 118, "sollys", { s: 18, f: "#ffd23f" }) + strek(`M${cx + 66} ${cy - 112}A130 130 0 0 0 ${cx + 24} ${cy - 130}`, "#9fb0f0", 0), "Månen i åtte stillinger rundt jorda, sett ovenfra, med sollyset fra høyre. Utenfor hver stilling står månen slik vi ser den fra Norge: nymåne, voksende månesigd, første kvarter, voksende måne, fullmåne, minkende måne, siste kvarter og minkende månesigd", 640); };
// Avstanden til månen i riktig målestokk
const avstand = () => fig(720, 92, R(0, 0, 720, 92, "#141733", 12, 0) + C(26, 40, 10.6, "#2f7fd0", 1.6, "#fff") + C(666, 40, 2.9, "#f4f1e4", 0) + strek("M42 40H658", "#8f9bd0", 1.8, 'stroke-dasharray="4 6"') + TX(350, 30, "384 000 km, plass til 30 jordkloder på rad", { s: 17, f: "#fff" }) + TX(14, 78, "jorda", { s: 16, f: "#fff", a: "start" }) + TX(702, 78, "månen", { s: 16, f: "#fff", a: "end" }), "Jorda og månen i riktig størrelse og avstand. Jorda er en liten prikk til venstre, og månen er en enda mindre prikk langt til høyre", 640);
// To epler
const epler = () => { const eple = (x, f, k, r) => P(`M${x} 66C${x - 22} 44 ${x - 78} 48 ${x - 80} 104C${x - 80} 152 ${x - 44} 190 ${x - 20} 184C${x - 8} 180 ${x + 8} 180 ${x + 20} 184C${x + 46} 190 ${x + 80} 150 ${x + 80} 104C${x + 78} 48 ${x + 22} 44 ${x} 66Z`, f, 3.2) + strek(`M${x} 68C${x - 2} 48 ${x + 4} 36 ${x + 12} 26`, "#5b3a1e", 6) + (r || P(`M${x - 58} 92C${x - 56} 76 ${x - 44} 68 ${x - 32} 68`, "none", 6, "#fff", 'opacity=".6"')) + (r ? "" : P(`M${x + 12} 40C${x + 30} 18 ${x + 56} 24 ${x + 62} 30C${x + 48} 50 ${x + 26} 50 ${x + 12} 40Z`, "#59b85a", 2.6)); const sk = x => strek(`M${x - 62} 96C${x - 50} 88 ${x - 42} 104 ${x - 28} 94C${x - 14} 86 ${x - 6} 100 ${x + 10} 92C${x + 26} 84 ${x + 36} 102 ${x + 58} 90M${x - 66} 124C${x - 46} 116 ${x - 38} 134 ${x - 18} 122C${x + 2} 112 ${x + 12} 132 ${x + 32} 122C${x + 46} 114 ${x + 54} 126 ${x + 66} 118M${x - 54} 152C${x - 40} 144 ${x - 26} 160 ${x - 8} 150C${x + 10} 142 ${x + 24} 160 ${x + 50} 146`, "#6e2418", 3.4); return fig(460, 226, eple(110, "#e2402c") + eple(350, "#b5563f", 0, sk(350)) + pil(206, 116, 254, 116, S, 5) + TX(110, 216, "ferskt", { s: 18 }) + TX(350, 216, "etter seks uker", { s: 18 }), "Et ferskt, glatt eple og det samme eplet etter seks uker, med skrukker i skallet", 360); };
// Havnivå gjennom et døgn
const tide = () => diagram({ x: [0, 24, 3], y: [0, 200, 50], xn: "klokkeslett", yn: "vannstand (cm)", serier: [{ p: seri2(25, h => [h, 95 + 60 * Math.cos((h - 2) / 12.42 * 2 * Math.PI)]), punkt: false, f: "#2f6fe0" }], xt: x => String(x), alt: "Graf over vannstanden gjennom ett døgn. Høyvann er omtrent klokka 2 og litt etter klokka 14, og lavvann litt etter klokka 8 og klokka 20", maks: 440 });
const seri2 = (n, f) => Array.from({ length: n }, (_, i) => f(i));
// En stein fra morenen og nummer 47
const steiner = () => fig(600, 236, G(140, 104, 1, P("M-112 24C-122 -18 -96 -62 -46 -72C8 -84 78 -76 104 -38C126 -4 112 50 70 66C20 84 -92 78 -112 24Z", "#aeb4be", 3.2) + seri(20, i => C(-84 + (i * 47) % 170, -46 + (i * 31) % 92, 2 + i % 4, i % 2 ? "#7e8693" : "#e9ecf1", 0)) + strek("M-84 -26L70 -52M-94 0L96 -30M-86 24L100 -2M-60 48L84 26", "#5f6774", 2.8)) + G(440, 98, .84, klump({ merke: false })) + TX(140, 218, "stein fra morenen", { s: 18 }) + TX(440, 218, "nummer 47", { s: 18 }), "En grå, rund stein fra morenen med korn og rette riper, og nummer 47 med avrundede groper", 520);
// Asteroiden: jevn, smeltet, knust
const asteroide = () => { const kant = "M-78 6C-84 -40 -52 -76 -6 -78C46 -82 82 -48 80 -4C80 46 44 78 0 78C-46 80 -76 50 -78 6Z", t = (x, a, b) => TX(x, 206, a, { s: 17, f: "#fff" }) + TX(x, 230, b, { s: 15, v: 500, f: "#d7dcf5" });
  const bit = (x, y, s, v, f) => G(x, y, s, P("M-22 -8L-6 -20L16 -14L22 6L4 18L-18 12Z", f, 2.6), v);
  return fig(720, 246, R(0, 0, 720, 246, "#141733", 14, 0) + seri(40, i => C((i * 137) % 716, (i * 59) % 180, i % 5 ? 1.2 : 2, "#fff", 0, S, 'opacity=".7"')) + G(118, 96, 1, P(kant, "#9b8573", 3) + seri(34, i => { const r = 66 * Math.sqrt((i + .5) / 34), a = i * 2.4; return C(r * Math.cos(a), r * Math.sin(a), 4.2, i % 2 ? "#d5dbe6" : "#6d5a4b", 0); })) + pil(210, 96, 258, 96, "#ffd23f", 5) + G(350, 96, 1, P(kant, "#c98a5a", 3) + C(0, 0, 40, "#d5dbe6", 3) + seri(8, i => { const a = i * Math.PI / 4; return pil(68 * Math.cos(a), 68 * Math.sin(a), 47 * Math.cos(a), 47 * Math.sin(a), "#fff", 2); }) + TX(0, 6, "jern og\nnikkel", { s: 14 }).replace(/y="6"/, 'y="-1"')) + pil(442, 96, 490, 96, "#ffd23f", 5)
    + bit(560, 60, 1.3, 20, "#9b8573") + bit(640, 48, 1, 80, "#9b8573") + bit(556, 138, 1, -30, "#9b8573") + bit(690, 104, .9, 10, "#9b8573") + bit(620, 104, 1.35, 0, "#d5dbe6") + bit(660, 154, .8, 50, "#d5dbe6") + bit(606, 164, .7, 200, "#9b8573") + t(118, "1. Alt er blandet", "jern og stein om hverandre") + t(350, "2. Det smelter", "jernet synker innover") + t(618, "3. Krasj", "noen biter er rent metall"), "Tre bilder av en asteroide. Først er jern og stein blandet. Så smelter den, og jern og nikkel synker til midten. Til slutt blir den knust, og noen av bitene er av metall", 640); };
BOKER["natur-6"].mer = [...(BOKER["natur-6"].mer || []), () => [

/* ==================== 4 MÅNEN OG JORDA ==================== */
{ navn: "Dit ingen skulle komme", f: skilt(104, "Månen", ["Avstand 384 000 km.", "Dit kommer ingen noen gang."], ["Vent og se.  M.F.", "21. juli 1969: Hva sa jeg?"]),
  laer: ["forklare månefaser, formørkelser og tidevann", "gjøre rede for hvorfor det kan leve noe på jorda, og sammenligne den med andre planeter", "forklare hvordan plater, vulkaner, is og vann bygger opp og sliter ned landskapet", "lese historien i stein og fossiler"],
  inn: [
    `Under skiltet til månen har M.F. skrevet to ganger. Den første linja er svak og nesten borte. Den andre er tydeligere, og den har en dato.

– 21. juli 1969, leser Zahra. – Det var da de første menneskene gikk på månen!

M.F. var altså på museet både før og etter månelandingen. Emil skriver det i notatboka: *M.F. har vært her lenge.*

I 1951 visste ingen om det var mulig å reise til månen. Mange av de lærde visste heller ikke at bakken under føttene våre flytter seg. Dette kapitlet handler om steder du ikke ser til daglig: langt der oppe og dypt der nede.`
  ],
  del: [
  { navn: "Månen som skifter form", ferd: ["nf6-mane"], antall: 1, km: "KM13835", inn: [
    `Månen lager ikke lys selv. Den er en kald, grå kule av stein, og lyset vi ser, kommer fra **sola**. Den er omtrent en fjerdedel så bred som jorda. De mørke flekkene kalles *hav*, men er sletter av lava som stivnet for milliarder av år siden. De runde **kratrene** er merker etter steiner som har truffet månen. Avstanden dit er større enn folk flest tror.`,
    { f: avstand(), t: "Jorda, månen og avstanden mellom dem i riktig målestokk." },
    `Kjører du 100 km i timen uten stopp, er du framme etter fem måneder. Astronautene i 1969 brukte tre dager. Lyset bruker litt over ett sekund.

### Fasene

Sola lyser alltid på *halve* månen. Når månen går rundt jorda, ser vi den opplyste halvdelen fra ulike kanter. Noen ganger ser vi hele den lyse siden, noen ganger bare en kant. Det er dette vi kaller **månefaser**.`,
    { f: maanebane(), stor: true, t: "Innerst: månen sett ovenfra. Den høyre halvdelen er alltid lys, for sola står til høyre. Ytterst: slik ser månen ut fra Norge." },
    { tenk: "Finn fullmånen på figuren. Hvor står sola, jorda og månen da? Og hvorfor ser vi ikke nymånen?", svar: "Ved fullmåne står jorda mellom sola og månen, så vi ser rett på den lyse siden. Ved nymåne står månen mellom jorda og sola. Da er den lyse siden vendt bort fra oss." },
    `Fra nymåne til nymåne går det omtrent **29,5 døgn**. Ordet *måned* kommer fra månen. I Norge er det **høyre** side som lyser når månen vokser, og **venstre** når den minker.

Vi ser alltid den samme siden av månen. Det er fordi den snurrer nøyaktig én gang rundt seg selv på den tiden den bruker rundt jorda. Prøv med en stol: Gå én runde rundt den og se på den hele tiden. Da har du også snurret én gang rundt deg selv.`,
    { feil: "Mange tror at månefasene er skyggen av jorda.", rett: "Jorda kaster bare skygge på månen ved en måneformørkelse, og det skjer et par ganger i året. Fasene kommer av at vi ser den lyse halvdelen fra ulike vinkler." },
    `### Når noen står i veien

Kommer månen nøyaktig mellom sola og jorda, faller skyggen dens på oss. Da er det **solformørkelse**. Kommer jorda mellom sola og månen, faller skyggen av jorda på månen, og det er **måneformørkelse**. Månen blir mørkerød, for litt sollys blir bøyd gjennom lufta rundt jorda.`,
    { rad: [{ f: F.bilde("solformorkelse", { navn: true, anim: false }), t: "Solformørkelse: ved nymåne." }, { f: F.bilde("maneformorkelse", { navn: true, anim: false }), t: "Måneformørkelse: ved fullmåne." }] },
    `Hvorfor skjer det ikke hver måned? Månens bane er litt på skrå. Som oftest går månen over eller under skyggen. Den neste totale måneformørkelsen som kan ses fra Norge i mørket, kommer nyttårsaften 2028.

**Se aldri på sola** uten ordentlige formørkelsesbriller, heller ikke når den er delvis dekket. Solbriller er ikke nok, og øyet kan få varig skade uten at det gjør vondt. En måneformørkelse er trygg å se på.

### Flo og fjære

Månen trekker i jorda og i havet. Vannet på siden mot månen blir trukket litt ekstra, og på motsatt side blir det liggende litt igjen. Derfor buler havet ut på to steder. Mens jorda snurrer, passerer vi begge bulene, og vannet stiger og synker to ganger på litt over et døgn.`,
    { f: F.bilde("tidevannet", { navn: true, anim: false }) },
    `Høyvann heter **flo**, og lavvann heter **fjære**. Når sola og månen trekker på samme linje, ved nymåne og fullmåne, blir forskjellen størst. Det heter *springflo*.

Kysten bestemmer også mye. I Oslo er forskjellen på flo og fjære rundt 35 cm ved springflo, i Bergen omtrent 1,2 meter og i Kirkenes 2,7 meter.`,
    { f: tide(), t: "Vannstanden på ett sted gjennom et døgn." },
    { eks: "Bruk grafen. Zahra vil lete etter krabber i fjæra. Når bør hun gå?", los: ["Hun må gå når vannet er lavest. Bunnpunktene på kurven er litt etter kl. 8 og litt etter kl. 20.", "Høyvann er omtrent kl. 2 og litt etter kl. 14. Fra topp til topp er det rundt 12 timer og 25 minutter.", "Forskjellen på høyvann og lavvann er $155-35=120$ cm.", "I morgen kommer lavvannet omtrent 50 minutter senere, for månen har flyttet seg videre i banen sin. Zahra bør sjekke tidevannstabellen, og aldri gå så hun blir fanget når vannet stiger."] },
    { visste: "I april 2026 reiste fire astronauter rundt månen med **Artemis II**. De var 406 771 km fra jorda på det meste. Så langt hjemmefra har ingen mennesker vært før. De landet ikke, men tok bilder av baksida, den siden vi aldri ser herfra. Fotsporene fra 1969 er der trolig fortsatt, for på månen er det verken vind eller regn." },
    { gjor: "**Du trenger:** ei lampe uten skjerm, en lys ball på en blyant og et mørkt rom.\n\n**Hypotese:** Hvor må ballen være i forhold til lampa for å bli «fullmåne»? Tegn det du tror.\n\n1. Lampa er sola, ballen er månen, og hodet ditt er jorda. Hold ballen i utstrakt arm, litt høyere enn hodet.\n2. Vend deg mot lampa. Hvor mye av den lyse siden ser du?\n3. Snu deg sakte mot *venstre*, en hel runde, med blikket på ballen. Stopp ved hver åttendedel og tegn det du ser.\n4. Senk ballen til den er i høyde med hodet, og gå runden på nytt. Hva skjer når hodet ditt kommer mellom lampa og ballen?\n\n**Forklaring:** I punkt 4 lagde du en måneformørkelse. Hva er likt i modellen og virkeligheten, og hva er galt med størrelsene?", navn: "Forsøk: månen på en blyant" }
  ], oppg: [
    { grad: 1, sp: "Hvorfor kan vi se månen, selv om den ikke lager lys?", svar: "Fordi sola skinner på den, og månen sender noe av lyset videre til oss." },
    { grad: 2, sp: "Det er første kvarter i kveld. Omtrent hvor mange døgn er det til\n\na) fullmåne?\n\nb) neste nymåne?", svar: "En hel runde er 29,5 døgn. a) En kvart runde: omtrent 7 døgn. b) Tre kvarte runder: omtrent 22 døgn." },
    { grad: 3, sp: "En film viser en kveld rett etter solnedgang. En stor fullmåne står over havet der sola akkurat gikk ned. Hva er galt?", svar: "Ved fullmåne står månen på motsatt side av jorda i forhold til sola. Da stiger den opp i øst omtrent når sola går ned i vest. Den kan ikke stå på samme sted som sola." },
    { grad: 4, sp: "Et skip stikker 4,0 m ned i vannet. I havna er det 4,2 m dypt ved fjære og 5,4 m ved flo. Kapteinen vil ha minst 0,8 m klaring under skipet.\n\na) Kan skipet komme inn ved fjære?\n\nb) Tegn omtrent hvordan dybden endrer seg gjennom 12 timer, og vis når skipet kan gå inn.", linjer: 4, svar: "a) Nei. Skipet trenger 4,0 + 0,8 = 4,8 m. b) Kurven går fra 4,2 m opp til 5,4 m etter omtrent 6 timer og ned igjen. 4,8 m er midt mellom, så skipet kan gå inn fra omtrent 3 timer etter fjære til 3 timer etter flo." },
    { grad: 5, sp: "Tenk deg at du står på månen, på den siden vi ser fra jorda. Beskriv hvordan jorda ser ut på himmelen gjennom en måned. Går den opp og ned? Har den faser? Forklar.", linjer: 5, svar: "Månen vender alltid samme side mot jorda, så jorda blir stående på omtrent samme sted på himmelen hele tiden. Den har faser, men motsatt av månen: Når vi har nymåne, ser man «fulljord» fra månen, og når vi har fullmåne, er det «nyjord». Man ser også jorda snurre rundt på et døgn." }
  ] },

  { navn: "Passe langt fra sola", ferd: ["nf6-jordliv"], antall: 1, inn: [
    `Astronomene har funnet over **6000 planeter** rundt andre stjerner (2026). Vi vet om liv på nøyaktig én planet, og den står du på. Hva har jorda som de andre mangler?

### Vann som er flytende

Alt liv vi kjenner, trenger **flytende vann**. Vannet løser opp stoffer og frakter dem rundt, både i en bakterie og i deg. Is kan ikke gjøre den jobben, og det kan ikke damp heller.

Om vannet er flytende, avhenger mest av temperaturen. Området rundt en stjerne der en planet kan ha flytende vann, kalles **den beboelige sonen**. Er stjernen varm, ligger sonen langt ute. Er den kald, ligger den tett inntil.`,
    { f: F.bilde("livsvilkar", { navn: true, anim: false }), stor: true },
    { tab: [["", "Venus", "Jorda", "Mars"], ["Avstand fra sola", "108 mill. km", "150 mill. km", "228 mill. km"], ["Gjennomsnitt på overflata", "464 °C", "15 °C", "rundt −60 °C"], ["Trykk fra lufta", "over 90 ganger jordas", "1", "under en hundredel"], ["Vann", "svært lite, bare damp", "hav, is og damp", "is, litt damp"]] },
    `### Et teppe av luft

Se på Venus i tabellen. Den er nærmere sola, men det alene kan ikke forklare 464 grader. Merkur er enda nærmere, og der er det kaldere. Forskjellen er **atmosfæren**.

Atmosfæren til Venus er tykk og består nesten bare av karbondioksid. Den slipper inn sollys, men holder varmen igjen. Det samme gjør vanndampen og karbondioksidet i lufta vår, bare i en mildere utgave. Vi kaller det **drivhuseffekten**. Uten den ville det vært rundt 18 minusgrader på jorda i gjennomsnitt, og havet ville vært is.`,
    { rad: [{ f: F.termometer(-18, { min: -20, maks: 20, h: 230 }), t: "Jorda uten drivhusgasser." }, { f: F.termometer(15, { min: -20, maks: 20, h: 230 }), t: "Jorda slik den er." }] },
    `Drivhuseffekten er altså en betingelse for liv. Problemet vi har i dag, er at mennesker slipper ut så mye karbondioksid at teppet blir tykkere enn det var.

Atmosfæren gjør mer enn å varme. Den gir oss oksygen, den brenner opp de fleste småsteinene som kommer farende fra rommet, og **ozonlaget** stopper mye av den farlige strålingen fra sola.

### Tung nok og med en magnet inni

Hvorfor har ikke månen luft? Den er for liten. **Tyngdekraften** der er en sjettedel av jordas, og gassene glapp ut i rommet for lenge siden.

Dypt inne i jorda er det flytende jern i bevegelse. Det lager et **magnetfelt** som strekker seg langt ut. Sola sender hele tiden ut en strøm av små partikler, *solvinden*. Magnetfeltet leder det meste rundt oss. Noe slipper inn nær polene. Når partiklene treffer lufta høyt oppe, begynner den å lyse. Det er **nordlyset**.`,
    { rad: [{ f: F.bilde("solvind", { navn: true, anim: false }), t: "Magnetfeltet leder solvinden rundt jorda." }, { f: F.bilde("nordlys", { navn: true, anim: false }), t: "Oksygen gir grønt og rødt lys. Nitrogen gir blått og lilla." }] },
    { visste: "Nordmannen **Kristian Birkeland** laget nordlys i en glasskasse rundt 1900. Han satte en magnetisk kule i lufttomt rom og sendte små, ladde partikler mot den. Da lyste det i ringer rundt polene på kula. Mange trodde ikke på forklaringen hans. Den ble bekreftet da satellittene kom, femti år etter at han døde." },
    `### Livet forandret lufta

Jorda var ikke alltid slik. For tre milliarder år siden var det nesten ikke oksygen i lufta. Så begynte bakterier i havet å bruke sollys til å lage mat, og **oksygen** ble til overs. Først ble det brukt opp av jern i havet, som rustet. Det gikk rundt to milliarder år før det var nok til at dyr kunne puste. Livet trengte jorda, og jorda ble forandret av livet.`,
    { eks: "En ny planet blir oppdaget: Den er like stor som jorda og ligger midt i den beboelige sonen. «Der er det liv!» skriver en nettavis. Hva er galt?", los: ["Finn ut hva vi *vet*: størrelsen og avstanden. Det er to av flere betingelser.", "Finn ut hva vi *ikke* vet: Har den vann? Har den en atmosfære, og hva er den laget av? Har den et magnetfelt?", "Venus ligger nær kanten av den beboelige sonen til sola og er nesten like stor som jorda. Der kan ingenting vi kjenner, leve.", "**Bedre overskrift:** «Ny planet kan ha flytende vann. Nå skal lufta undersøkes.» Ordet *kan* er viktig. Ingen har funnet liv utenfor jorda (2026)."] },
    { feil: "Mange tror at det bare er avstanden til sola som bestemmer hvor varmt det er på en planet.", rett: "Månen har samme avstand til sola som jorda. Der er det over 100 °C om dagen og under −150 °C om natta, for den har ingen atmosfære som jevner ut." },
    { gjor: "**Du trenger:** to like termometre, to like små tallerkener med mørk jord, en stor glassbolle eller et syltetøyglass, og sol eller ei sterk lampe. En voksen ser til lampa.\n\n**Hypotese:** Hvor blir det varmest, og hvor fort blir det kaldt igjen når lyset forsvinner?\n\n1. Legg et termometer på jorda på hver tallerken. Sett glasset opp ned over den ene.\n2. Les av hvert andre minutt i ti minutter med lys på.\n3. Slå av lampa, og les av i ti minutter til.\n\n**Resultat:** Tegn to kurver i samme diagram, og merk av hvor lyset ble slått av.\n\n**Forklaring:** Glasset holder den varme lufta på plass. Atmosfæren virker på en litt annen måte: Gassene tar opp varmestråling og sender noe av den tilbake. Modellen viser *resultatet*, men ikke *måten*.", navn: "Forsøk: et glass med luft rundt" }
  ], oppg: [
    { grad: 1, sp: "Hva er den beboelige sonen?", svar: "Området rundt en stjerne der en planet kan ha flytende vann" },
    { grad: 2, sp: "Bruk tabellen.\n\na) Omtrent hvor mange grader varmere er det på jorda enn på Mars?\n\nb) Hvilken planet har mest luft over seg?\n\nc) Hvilken er kaldest, og hva betyr det for vannet der?", svar: "a) 15 − (−60) = 75 grader. b) Venus. c) Mars. Vannet der er is." },
    { grad: 3, sp: "Forklar hvorfor hver av disse er viktig for livet på jorda:\n\na) atmosfæren\n\nb) magnetfeltet\n\nc) tyngdekraften", svar: "a) Gir oksygen, holder på varmen og stopper farlig stråling og småstein. b) Leder partikler fra sola rundt jorda, så de ikke sliter på atmosfæren og livet. c) Holder på lufta og vannet." },
    { grad: 4, sp: "Noen måner langt ute i solsystemet, som Europa, har et hav under et tykt islag. De er langt utenfor den beboelige sonen. Hvorfor leter forskerne likevel etter liv der?", linjer: 3, svar: "Fordi det trolig er flytende vann under isen, og flytende vann er det alt liv vi kjenner, trenger. Varmen kommer innenfra, ikke fra sola. Den beboelige sonen sier bare hvor vannet kan være flytende på overflata." },
    { grad: 5, sp: "Du skal bygge en base for ti mennesker på Mars. Lag en liste over det jorda gir oss gratis, og som basen må ordne selv. Velg de tre viktigste, og begrunn rekkefølgen.", linjer: 6, svar: "For eksempel: oksygen, lufttrykk, varme, flytende vann, mat og vern mot stråling. En rimelig rekkefølge er trykk og oksygen først (uten det dør man på minutter), så varme (timer), så vann (dager) og mat (uker). Andre rekkefølger er i orden hvis de er godt begrunnet." }
  ] },

  { navn: "Fjell av havbunn", ferd: ["nf6-geologi"], antall: 1, inn: [
    { f: skilt(110, "Hvordan fjellene ble til", ["Jorda er blitt kaldere og har krympet.", "Da ble den skrukkete som et eple.", "Landene har alltid ligget der de ligger."], ["Hvorfor passer da", "Brasil og Afrika sammen?  M.F."]) },
    `Skiltet er ikke dumt. Mange kjente forskere trodde på **skrukketeorien**, og den forklarer noe. Et eple som tørker, krymper inni, og skallet blir for stort.`,
    { f: epler(), side: true },
    `Men en god forklaring må passe med *alt* vi ser. Hvorfor ligger fjellkjedene i lange belter og ikke jevnt fordelt, slik som skrukkene på eplet? Hvorfor finnes de samme fossilene i Brasil og sør i Afrika, med et hav imellom? Og hvorfor passer kystene sammen som to biter av et puslespill?

På toppen av Mount Everest, 8849 meter over havet, er det kalkstein med rester av dyr som levde på havbunnen. Noe må ha løftet den. Hva?`,
    `### Jorda inni

Jorda er bygd i lag. Ytterst er **skorpa**, som er tynn: fra rundt 5 km under havet til 70 km under de høyeste fjellene. Under ligger **mantelen**. Den er av stein, men så varm at den siger, seigere enn kald sirup. Innerst er **kjernen** av jern og nikkel. Den ytre delen er flytende, og den indre er fast.`,
    { f: F.bilde("jordlag", { navn: true, anim: false }) },
    { visste: "Ingen har vært i mantelen. Det dypeste hullet som er boret, er på Kolahalvøya i Russland, bare noen kilometer fra grensa til Norge. Det er litt over 12 km dypt, og da boringen stanset, var det 180 °C der nede. Hvis jorda var et eple, hadde de ikke kommet gjennom skallet. Hvordan vi likevel vet hva som er i midten, leser du om i kapittel 8." },
    `### Plater på vandring

Skorpa og det øverste av mantelen er delt i store **plater**. De flytter seg noen centimeter i året, omtrent så fort som neglene dine vokser. Det høres ikke ut som mye, men jorda har god tid. For 250 millioner år siden hang alt land sammen i ett kontinent, **Pangea**.`,
    { rad: [{ f: F.pangea(200, { navn: true }), t: "For 200 millioner år siden." }, { f: F.bilde("platekart", { navn: true, anim: false }), t: "I dag. De røde strekene er grensene mellom platene." }] },
    `### Hvordan kan vi vite det?

Ingen var der og så på. Men flere bevis peker samme vei, og skrukketeorien kan ikke forklare dem:

- Kystene av Afrika og Sør-Amerika passer sammen.
- **Fossiler** av de samme landdyrene er funnet på begge sider. De kunne ikke svømme over et hav.
- Bergarter som slutter ved kysten i Brasil, fortsetter i Afrika.
- **Havbunnen er yngst midt i Atlanterhavet**, og eldre jo nærmere land du kommer. Ny havbunn blir altså til i midten og skyves ut til begge sider.
- I dag måler satellitter hvordan kontinentene flytter seg, millimeter for millimeter.`,
    { f: F.bilde("bevis", { navn: true, anim: false }), t: "Tallene i det nederste bildet er millioner år." },
    { eks: "Atlanterhavet mellom Nord-Afrika og USA er omtrent 5000 km bredt. Platene glir fra hverandre med rundt 2,5 cm i året. Omtrent når begynte det å åpne seg?", los: ["Gjør om til samme enhet: 1 km er 100 000 cm. $5000\\cdot 100\\,000=500\\,000\\,000$ cm.", "Del på farten: $500\\,000\\,000:2{,}5=200\\,000\\,000$ år.", "Svaret er omtrent 200 millioner år. Det passer godt med alderen på de eldste steinene på havbunnen der.", "Feilkilde: Vi regnet som om farten alltid har vært den samme. Den har skiftet litt underveis, så svaret er et anslag."] },
    `Det skjer noe der platene møtes:

- Går de **fra hverandre**, stiger magma opp og blir til ny havbunn. Slik er det midt i Atlanterhavet. Island ligger på denne grensa.
- Går en havplate **under** en annen, kommer det vulkaner og jordskjelv.
- **Kolliderer** to kontinenter, folder steinen seg og blir til høye fjell.`,
    { f: F.bilde("platermot", { navn: true, anim: false }), t: "Havplata går under den andre. Der kommer det jordskjelv og vulkaner." },
    { rad: [{ f: F.bilde("platerfra", { navn: true, anim: false }), t: "Fra hverandre: ny havbunn." }, { f: F.bilde("platerkollisjon", { navn: true, anim: false }), t: "Mot hverandre: foldede fjell." }] },
    `Der har vi svaret på Everest. India krasjet inn i Asia for rundt 50 millioner år siden. Havbunnen som lå imellom, ble presset sammen og løftet. Himalaya vokser fortsatt noen millimeter i året. Fjellene i Norge ble til på samme måte da Grønland og Norge kolliderte for over 400 millioner år siden. De var en gang like høye som Himalaya, men har hatt lang tid på å bli slitt ned.

### Fossiler og lag

Et **fossil** er rester eller spor av noe som levde for lenge siden. De fleste døde dyr blir spist eller råtner bort. Noen få blir dekket av leire eller sand før det skjer.`,
    { f: F.bilde("fossilisering", { navn: true, anim: false }) },
    `Lagene er som sidene i ei bok. Det som la seg først, ligger **nederst** og er eldst, så lenge ingenting har snudd dem. Finner du havdyr i et lag og bregner i laget over, har havbunnen blitt til land.

Den eldste steinen i Norge er nesten 3 milliarder år gammel og ligger i Øst-Finnmark. Jorda selv er omtrent 4,6 milliarder år.`,
    { gjor: "**Du trenger:** et stort syltetøyglass med lokk, vann, småstein, sand og jord eller leire.\n\n**Hypotese:** I hvilken rekkefølge tror du kornene legger seg, og hvorfor?\n\n1. Fyll en tredel med blandingen og resten med vann. Skru på lokket, og rist i ett minutt.\n2. Sett glasset i ro. Tegn det etter ett minutt, etter én time og neste dag.\n3. Når alt er klart, heller du forsiktig ned litt farget sand gjennom vannet. Det er en ny «flom».\n\n**Resultat:** De største kornene ligger nederst, de minste øverst. Den nye flommen lager et nytt lag oppå.\n\n**Forklaring:** Store korn synker fortest. Slik kan en geolog se på et snitt i bakken og si at vannet her gikk fort først og sakte etterpå.", navn: "Forsøk: lag din egen havbunn" },
    `### Tre slags stein

En stein er ikke ferdig en gang for alle. Den kan bli til på tre måter, og den kan gå fra den ene til den andre. Reisen heter **det geologiske kretsløpet**.`,
    { f: F.bilde("bergartskretslop", { navn: true, anim: false }), stor: true },
    { rad: [{ f: F.stein("granitt"), t: "**Granitt.** Magmatisk: stivnet sakte dypt nede. Store korn." }, { f: F.stein("sandstein"), t: "**Sandstein.** Sedimentær: sand presset sammen i lag." }, { f: F.stein("gneis"), t: "**Gneis.** Metamorf: forandret av trykk og varme. Bølgete striper." }] },
    NOTAT(4, "Vi sammenlignet nummer 47 med alle bergartene i skuffen. Den har ikke korn, ikke lag og ikke striper. Den har avrundede groper, som om noen har trykket tommelen ned i leire. Steinene fra Tindbreen er grå, med korn og rette riper.\n\nVi spurte oss selv: Hvor finnes det store klumper av jern i naturen? Svaret er nesten bare langt inne i jorda, og dit kommer ingen. Men i verdensrommet finnes det knuste **asteroider**. Noen av dem var så store at de smeltet, og jernet sank til midten før de ble slått i biter. En slik bit som lander på jorda, heter en **jernmeteoritt**.\n\nVi har altså en ny hypotese. Den må kunne prøves.", steiner()),
    { f: asteroide(), stor: true },
    { feil: "Mange tror at platene flyter på et hav av smeltet stein.", rett: "Mantelen er nesten helt fast. Den er så varm at den siger svært sakte, omtrent som en isbre gjør. Magma finnes bare noen steder, for eksempel under vulkaner." }
  ], oppg: [
    { grad: 1, sp: "Skriv lagene i jorda fra ytterst til innerst.", svar: "Skorpa, mantelen, den ytre kjernen (flytende) og den indre kjernen (fast)" },
    { grad: 2, sp: "Magmatisk, sedimentær eller metamorf?\n\na) Lava som har stivnet.\n\nb) Leire på en sjøbunn som er presset til stein.\n\nc) Kalkstein som er blitt til marmor dypt nede.", svar: "a) magmatisk, b) sedimentær, c) metamorf" },
    { grad: 3, sp: "I en fjellvegg er det fire lag. Nederst: stein med skjell. Så: stein med bregneblad. Så: et tynt lag aske. Øverst: stein med skjell igjen. Fortell hva som har skjedd på stedet, i riktig rekkefølge.", linjer: 3, svar: "Først var det hav. Så ble det land der det vokste bregner. Så var det et vulkanutbrudd i nærheten. Til slutt ble stedet hav igjen." },
    { grad: 4, sp: "Afrika og Sør-Amerika glir fra hverandre med omtrent 3 cm i året.\n\na) Hvor langt flytter de seg i løpet av 80 år?\n\nb) Hvor lang tid tar det å flytte seg 1 km?\n\nc) Hvorfor merker vi det ikke, og hvordan kan forskerne likevel måle det?", linjer: 3, svar: "a) 80 · 3 = 240 cm, altså 2,4 meter. b) 1 km = 100 000 cm. 100 000 : 3 ≈ 33 000 år. c) Det går så sakte og jevnt. Forskerne måler avstanden med satellitter (GPS) år etter år." },
    { grad: 5, sp: "Skriv et nytt skilt om hvordan fjellene ble til. Forklar hvorfor plateteorien er bedre enn skrukketeorien. Bruk minst tre bevis.", linjer: 6, svar: "Gode bevis: Kystene passer sammen, de samme fossilene og bergartene finnes på begge sider av havet, havbunnen er yngst i midten av Atlanterhavet, fjellkjeder og jordskjelv ligger i belter langs plategrensene, og bevegelsen kan måles med satellitter. Skrukketeorien forklarer at det blir folder, men ikke hvor de kommer, eller hvorfor kontinentene passer sammen." }
  ] },

  { navn: "Spor etter is og vann", ferd: ["nf6-landskap"], antall: 1, inn: [
    { f: skilt(112, "Skurt stein fra Tindbreen", ["Ripene er laget av steiner i isen."], ["Stemmer!  M.F."]) },
    `Endelig et skilt som er riktig! Den flate steinen har lange, rette riper, alle i samme retning. Hvem har skrevet på den? Isen.

Noen krefter **bygger opp** landskapet: plater som kolliderer, og vulkaner. Andre krefter **sliter det ned**: frost, vann, is og vind. Det du ser fra vinduet, er stillingen i den kampen akkurat nå.

### Først i biter, så på flyttefot

Når stein sprekker eller smuldrer der den ligger, heter det **forvitring**. Når bitene blir flyttet, heter det **erosjon**.`,
    { f: F.bilde("forvitring", { navn: true, anim: false }), side: true },
    `Den vanligste måten i Norge er **frostsprengning**. Vann renner inn i en sprekk og fryser. Is tar omtrent en tidel mer plass enn vannet, og den dytter hardt. Tiner og fryser det mange ganger, løsner hele blokker. Derfor ligger det ofte en haug med stein, ei ur, under bratte fjell.

Røtter kan også sprenge, og surt regnvann løser sakte opp noen steinslag, som kalkstein.`,
    `### Isen som gravemaskin

En **isbre** blir til der det snør mer om vinteren enn det smelter om sommeren. Snøen blir presset sammen til is under sin egen vekt. Når isen er tykk nok, begynner den å sige nedover. Norske breer flytter seg ofte noen centimeter i døgnet, og noen steder mye mer.`,
    { f: F.bilde("bre", { navn: true, anim: false }), stor: true },
    `Ren is er myk. Det som skurer, er steinene som er frosset fast i bunnen av den, som korn i sandpapir. Foran breen blir alt den har dyttet og båret, liggende i en voll. Den heter en **morene**.

For 20 000 år siden lå det is over hele Norge, på det tykkeste et sted mellom to og tre kilometer. Isen fulgte dalene som elvene hadde laget. Ei elv graver bare i bunnen, så dalen blir smal som en V. En bre fyller hele dalen og sliper både bunnen og sidene. Da blir den bred som en U.`,
    { f: F.bilde("udal", { navn: true, anim: false }) },
    `Da isen smeltet, rant havet inn i de dypeste dalene. En slik dal heter en **fjord**. Sognefjorden er 1303 meter på det dypeste. Det meste av Nordsjøen er til sammenligning grunnere enn 100 meter. Det sier noe om hva is kan klare.`,
    { f: F.bilde("fjord", { navn: true, anim: false }) },
    { tenk: "Du står i en dal med flat bunn og bratte sider. I sida henger en liten dal med en foss ytterst. Hva har skjedd her?", svar: "Dalen er en U-dal som er gravd av en stor isbre. I sidedalen lå det en mindre bre som ikke klarte å grave like dypt. Da isen smeltet, ble den lille dalen hengende høyt over den store, og elva faller ut som en foss." },
    { visste: "Isen var så tung at den presset landet ned. Da den forsvant, begynte landet å heve seg igjen, og det gjør det fortsatt, noen millimeter i året i deler av Norge. Derfor kan du finne skjell og gammel havleire langt over dagens strand." },
    { f: diagram({ x: [1750, 2030, 40], y: [0, 2500, 500], xn: "årstall", yn: "meter fra den ytterste morenen", serier: [{ p: [[1750, 0], [1870, 400], [1904, 650], [1934, 1000], [1960, 1700], [1995, 1600], [2026, 2400]], f: "#2f6fe0", glatt: false }], xt: x => String(x), alt: "Graf over hvor langt fronten på Tindbreen har trukket seg tilbake: 0 meter i 1750, 400 i 1870, 650 i 1904, 1000 i 1934, 1700 i 1960, 1600 i 1995 og 2400 i 2026", maks: 470 }), t: "Tindbreen har trukket seg tilbake siden 1750. Breen er funnet på, men mange norske breer har en liknende historie." },
    { eks: "Nummer 47 ble funnet 500 meter innenfor den ytterste morenen. Når kom stedet fram fra isen?", los: ["Finn 500 på den loddrette aksen og gå bort til kurven.", "Punktet ligger mellom 1870 (400 m) og 1904 (650 m). På 34 år trakk breen seg 250 meter tilbake, altså rundt 7 meter i året.", "Fra 400 til 500 er det 100 meter. $100:7\\approx 14$ år. $1870+14=1884$.", "Stedet ble isfritt rundt 1885. Det passer med laven, som måtte ha minst 30 år før 1934. To *ulike* metoder peker samme vei, og det gjør oss sikrere."] },
    `De fleste breene i Norge har minket siden midten av 1700-tallet, og det har gått fort de siste tiårene fordi det er blitt varmere. Den største, Jostedalsbreen, var 458 km² i 2019.

### Vann graver og bygger

Elver arbeider hver dag. Der vannet går fort, graver det. Der det går sakte, slipper det sand og leire. Når elva møter havet og stanser, vokser det fram et **delta**.`,
    { f: F.bilde("elv", { navn: true, anim: false }), side: true },
    `I en sving går vannet fortest i yttersvingen og sakte i innersvingen. Derfor blir den ene bredden gravd ut mens den andre vokser. Svingene blir større og større, til elva en dag tar snarveien og etterlater en kroksjø.

### Fort gjort

Det meste skjer sakte, men ikke alt. I november 1963 så noen fiskere sør for Island røyk stige opp av havet. De trodde det var et skip som brant. Det var en **vulkan** som bygde en ny øy, og den fikk navnet *Surtsey*. Norge har også en aktiv vulkan: Beerenberg på Jan Mayen, som sist hadde utbrudd i 1985.`,
    `**Skred** er stein, jord eller snø som plutselig raser. Mye regn, rask snøsmelting og bratte sider øker faren. Kvikkleire er gammel havbunn som ble land da landet hevet seg. Regnvann har vasket ut saltet som holdt den sammen, og den kan bli flytende på sekunder.

Fagfolk følger med og varsler på **varsom.no**. Gå aldri i bratte sider med mye snø, eller under dem, uten kyndige voksne som har sjekket varselet.`,
    { rad: [{ f: F.bilde("vulkan", { navn: ["aske", "krater", "lava", "magma"], anim: false }), t: "En vulkan bygger seg opp, lag på lag." }, { f: F.bilde("skred", { navn: true, anim: false }), t: "Fire slags skred." }] },
    { feil: "Mange tror at isbreer står stille, og at de går bakover når de minker.", rett: "Isen i en bre siger alltid nedover. Når breen «trekker seg tilbake», er det fordi det smelter mer i fronten enn det kommer ny is ovenfra." },
    { gjor: "**Du trenger:** to like små begre, sand og småstein, vann, en fryser, et stykke såpe eller fast leire og en voksen som ser på.\n\n**Hypotese:** Hvilken «bre» lager dypest spor, og hvorfor?\n\n1. Ha sand og småstein i bunnen av det ene begeret. Fyll begge med vann, og frys dem.\n2. Ta ut isen. Skyv den rene isen sakte over såpa mens du trykker lett. Gjør det samme med den andre, med sanda ned.\n3. La isklumpen med sand smelte på et fat.\n\n**Resultat:** Tegn sporene, og tegn haugen som ligger igjen på fatet.\n\n**Forklaring:** Bruk ordene *skuringsstriper* og *morene*. Hva måtte du holdt likt for å kunne si at det er sanda som gjør forskjellen?", navn: "Forsøk: en bre på kjøkkenbenken" },
    { gjor: "**Du trenger:** ei plastflaske med skrukork, vann og en fryser. Bruk aldri glass.\n\n1. Fyll flaska *helt* full, og skru på korken. Mål hvor høy den er, og hvor stor den er rundt livet.\n2. Legg den i en pose, og la den ligge i fryseren over natta.\n3. Mål på nytt.\n\n**Forklaring:** Hva ville skjedd om flaska var en sprekk i fjellet?", navn: "Forsøk: frosten som sprenger" }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på forvitring og erosjon?", svar: "Forvitring er at stein går i stykker der den ligger. Erosjon er at bitene blir flyttet av vann, is eller vind." },
    { grad: 2, sp: "Hvem har laget landskapet, ei elv eller en isbre?\n\na) en fjord\n\nb) et delta\n\nc) en smal V-dal\n\nd) en morene", svar: "a) isbre (og så kom havet inn), b) elv, c) elv, d) isbre" },
    { grad: 3, sp: "Bruk grafen over Tindbreen.\n\na) I hvilken periode vokste breen?\n\nb) Hvor langt trakk den seg tilbake fra 1995 til 2026?\n\nc) Hvor mange meter er det i året?", svar: "a) Mellom 1960 og 1995 (tallet går fra 1700 til 1600). b) 2400 − 1600 = 800 m. c) 800 : 31 ≈ 26 m i året" },
    { grad: 4, sp: "En kommune vil bygge boliger ved foten av en bratt fjellside med ei stor ur. Hva forteller ura? Skriv tre spørsmål kommunen bør få svar på før den bestemmer seg.", linjer: 4, svar: "Ura viser at stein løsner og faller ned der igjen og igjen. Gode spørsmål: Når falt det stein sist, og hvor ofte skjer det? Hvor langt ut har de største steinene rullet? Kan det sikres med voller eller nett, og hva koster det? Finnes det et tryggere sted?" },
    { grad: 5, sp: "Velg et landskap du kjenner: en dal, ei strand, en ås eller en park. Tegn det, og sett navn på minst tre spor etter is, vann, frost eller mennesker. Fortell hva du *observerer*, og hva du *slutter* deg til.", linjer: 6, svar: "Et godt svar skiller tydelig mellom det du ser (for eksempel runde steiner, en flat dalbunn, riper i berget, en grøft), og det du tror har laget det (elv, isbre, frost, gravemaskin). Hver slutning har en grunn." }
  ] }
  ],
  sam: ["Månen lyser av **sollys**. Fasene kommer av at vi ser den lyse halvdelen fra ulike kanter. En runde fra nymåne til nymåne tar 29,5 døgn.", "**Solformørkelse:** månen står i veien. **Måneformørkelse:** jorda står i veien. Se aldri rett på sola.", "Månen og sola trekker i havet og lager **flo og fjære**.", "Livet på jorda trenger **flytende vann**, atmosfære, tyngdekraft og magnetfelt.", "Jordskorpa er delt i **plater** som flytter seg noen centimeter i året. Der de møtes, blir det fjell, vulkaner og jordskjelv.", "Stein går i **kretsløp**: magmatisk, sedimentær og metamorf.", "**Forvitring** bryter ned stein, og **erosjon** flytter bitene. Breer lager U-daler, og elver lager V-daler og delta."] }
]];
}
