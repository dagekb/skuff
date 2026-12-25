/* Kjemi 1, kapittel 8: Fart og likevekt. Kollisjonsteori, faktorer, katalysatorer, likevekt og Le Chateliers prinsipp.
   Kilder: jernoksiderende bakterier øker farten med flere tierpotenser i surt vann (oversikt: Johnson mfl. 2012, Frontiers in Microbiology; PMC3233063). Ammoniakk ved likevekt: Larson og Dodge, vanlig tabell (atm).
   Tiltakene i Folldal: DMF tiltaksplan 4.1.2022 (avskjærende grøfter, tildekking, renseanlegg). Målingene med tre flasker er laget for boka. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, RUSTLYS, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, diagram, blande, flaske, etikett, ion, vannmol, beger, trippel, sym } = BOKER["kjemi-1"].v;
const pk = (a, b, d, f) => { const l = []; for (let t = a; t <= b + 1e-9; t += d) l.push([t, f(t)]); return l; };
const tre = () => fig(640, 268, R(0, 226, 640, 42, "#d9c7a3", 0, 0) + strek("M0 226H640", "#8a7347", 2.4) + flaske(110, 228, .68, { etikett: "A", niva: 34, vann: "#dcebf0" }) + flaske(320, 228, .68, { etikett: "B", niva: 160, vann: "#eed2a8", bunn: 14 }) + flaske(530, 228, .68, { etikett: "C", niva: 160, vann: "#dcebf0" }) + [["helt full", 110], ["halvfull", 320], ["halvfull, filtrert", 530]].map(([t, x]) => TX(x, 255, t, { s: 19 })).join(""), "Tre flasker med vann fra Skarbekken. A er helt full. B er halvfull og har fått rustfarget vann og bunnfall. C er halvfull, men vannet er filtrert, og det er fortsatt klart", 640);
const flasker = () => { const b = [16.5, 16.1, 15.0, 13.1, 11.0, 9.2, 7.8, 6.8, 6.1], a = [16.5, 16.5, 16.4, 16.5, 16.4, 16.4, 16.3, 16.4, 16.3], c = [16.5, 16.4, 16.4, 16.3, 16.3, 16.2, 16.2, 16.1, 16.1]; return diagram({ x: [0, 8, 1], y: [0, 20, 5], xn: "uker", yn: "Fe²⁺ (mmol/L)", b: 600, h: 310, serier: [{ p: a.map((v, i) => [i, v]), f: BLA, linje: true, punkt: true, navn: "A: uten luft", sted: [7.9, 17.8], a: "end" }, { p: c.map((v, i) => [i, v]), f: GRONN, linje: true, punkt: true, navn: "C: luft, men filtrert", sted: [7.9, 13.9], a: "end" }, { p: b.map((v, i) => [i, v]), f: RUST, linje: true, punkt: true, navn: "B: luft og alt som bor der", sted: [4.3, 5.2], a: "end" }], alt: "Konsentrasjonen av jern(II) i åtte uker. I flaske A og C holder den seg nesten på 16,5 millimol per liter. I flaske B faller den fra 16,5 til 6,1, brattest mellom uke 2 og 4" }); };
const stot = () => fig(640, 190, [["for svakt", 8], ["feil side", 222], ["reaksjon", 436]].map(([t, x], i) => R(x, 2, 196, 146, i === 2 ? LYSGRONN : "#f5f7f9", 8, 2) + TX(x + 98, 176, t, { s: 19, f: i === 2 ? GRONN : MORK })).join("")
  + (() => { const m = (x, y, v, s = 1) => G(x, y, s, strek("M-13 0H13", S, 5) + C(-14, 0, 13, "#8fb9df", 2) + C(14, 0, 13, "#e58a76", 2), v); const q = (x, y) => C(x, y, 15, "#f0d26b", 2); return m(58, 72, 0) + q(166, 72) + strek("M30 60h-10M30 84h-10", GRA, 2.6) + pil(146, 72, 124, 72, GRA, 2.6) + m(330, 72, 0) + q(256, 72) + pil(276, 72, 296, 72, S, 4) + strek("M364 50l14 -8M366 72h16M364 94l14 8", GRA, 2.6) + C(478, 72, 13, "#8fb9df", 2) + strek("M546 72H570", S, 5) + C(546, 72, 13, "#e58a76", 2) + q(574, 72) + pil(462, 100, 446, 116, GRA, 2.6) + strek("M508 44v-16M524 48l10 -14M492 48l-10 -14", ORANSJE, 3); })(), "Tre kollisjoner. I den første er farten for lav. I den andre treffer partikkelen feil side. I den tredje brytes en binding og en ny dannes", 620);
const boltz = () => { const f = (e, t) => 2 / Math.sqrt(Math.PI) * Math.pow(t, -1.5) * Math.sqrt(e) * Math.exp(-e / t), X = e => 40 + e * 62, Y = y => 236 - y * 420, ln = t => pk(0, 9, .05, e => f(e, t)), d = (l, z = 0) => "M" + l.map(([a, b]) => rd(X(a)) + " " + rd(Y(b))).join("L") + (z ? `V${Y(0)}H${rd(X(l[0][0]))}Z` : ""), k = ln(1), v = ln(1.35), del = (l) => l.filter(([a]) => a >= 3.999); return fig(640, 276, P(d(del(v), 1), "#f0b19f", 0) + P(d(del(k), 1), "#7fb2de", 0) + strek(d(k), BLA, 3.6) + strek(d(v), ROD, 3.6) + strek(`M${X(4)} 74V236`, S, 2.6, 'stroke-dasharray="6 5"') + strek("M40 14V236H610", S, 2.6) + TX(X(4), 62, "aktiveringsenergien", { s: 18 }) + TX(140, 40, "kaldt", { s: 19, a: "start", f: BLA }) + TX(208, 104, "varmt", { s: 19, a: "start", f: ROD }) + TX(610, 262, "energien i støtet", { s: 18, a: "end" }) + TX(50, 16, "antall partikler", { s: 17, a: "start", v: 500 }) + pil(500, 160, 400, 214, S, 2) + TX(470, 146, "disse kan reagere", { s: 18, a: "start" }), "Fordelingen av energi blant partiklene ved to temperaturer. Kurven for varmt er lavere og bredere, og en mye større del av den ligger over aktiveringsenergien", 620); };
const kalk = () => diagram({ x: [0, 240, 60], y: [0, 140, 20], xn: "sekunder", yn: "CO₂ (mL)", b: 600, h: 300, serier: [{ p: pk(0, 240, 6, t => 120 * (1 - Math.exp(-.05 * t))), f: ROD, linje: true, punkt: false, navn: "pulver", sted: [52, 122], a: "start" }, { p: pk(0, 240, 6, t => 120 * (1 - Math.exp(-.015 * t))), f: BLA, linje: true, punkt: false, navn: "biter", sted: [104, 82], a: "start" }], alt: "Volumet av karbondioksid mot tid for like mye kalk i pulver og biter. Pulver når 120 milliliter etter vel ett minutt, biter etter omtrent fire. Begge ender på samme nivå" });
const kube = () => { const t = (x, y, s, f) => P(`M${x} ${y}h${s}v${s}h${-s}Z`, f, 1.8) + P(`M${x} ${y}l${s * .36} ${-s * .3}h${s}l${-s * .36} ${s * .3}Z`, blande(f.slice(1), "ffffff", .35), 1.8) + P(`M${x + s} ${y}l${s * .36} ${-s * .3}v${s}l${-s * .36} ${s * .3}Z`, blande(f.slice(1), "000000", .16), 1.8); return fig(640, 214, t(66, 62, 96, "#c9a86a") + pil(226, 110, 282, 110, S, 3) + seri(4, i => seri(4, j => t(318 + j * 38, 30 + i * 34, 22, "#c9a86a"))) + TX(122, 184, "6 cm²", { s: 20 }) + TX(122, 206, "én terning på 1 cm", { s: 17, v: 500 }) + TX(392, 184, "60 cm²", { s: 20 }) + TX(392, 206, "tusen på 1 mm", { s: 17, v: 500 }) + TX(498, 84, "like mye stein,", { s: 18, a: "start" }) + TX(498, 110, "ti ganger så", { s: 18, a: "start" }) + TX(498, 136, "mye overflate", { s: 18, a: "start" }), "En terning på 1 centimeter har 6 kvadratcentimeter overflate. Delt i tusen terninger på 1 millimeter er overflaten 60", 620); };
/* ---------- Likevekt ---------- */
const farter = () => diagram({ x: [0, 20, 5], y: [0, 1, .5], xn: "tid", yn: "fart", b: 600, h: 260, serier: [{ p: pk(0, 20, .4, t => .8 * (.25 + .75 * Math.exp(-.3 * t))), f: BLA, linje: true, punkt: false, navn: "mot høyre", sted: [3, .56], a: "start" }, { p: pk(0, 20, .4, t => .2 * (1 - Math.exp(-.3 * t))), f: ROD, linje: true, punkt: false, navn: "mot venstre", sted: [3, .04], a: "start" }], ekstra: (X, Y) => TX(X(15.5), Y(.32), "like fort: likevekt", { s: 18, f: MORK }), alt: "Farten mot høyre starter høyt og synker, farten mot venstre starter på null og øker. De møtes og blir like" });
const kons = () => diagram({ x: [0, 20, 5], y: [0, 1, .5], xn: "tid", yn: "mol/L", b: 600, h: 260, serier: [{ p: pk(0, 20, .4, t => .25 + .75 * Math.exp(-.3 * t)), f: BLA, linje: true, punkt: false, navn: "reaktant", sted: [2.4, .72], a: "start" }, { p: pk(0, 20, .4, t => .75 * (1 - Math.exp(-.3 * t))), f: ROD, linje: true, punkt: false, navn: "produkt", sted: [8, .84], a: "start" }], alt: "Konsentrasjonen av reaktanten synker fra 1 til 0,25, og av produktet øker fra 0 til 0,75. Etter en stund er begge konstante, men ikke like" });
const haber = () => { const T = [200, 300, 400, 500, 600]; return diagram({ x: [200, 600, 100], y: [0, 100, 20], xn: "temperatur (°C)", yn: "NH₃ ved likevekt (%)", b: 600, h: 310, soner: [], serier: [{ p: [89.94, 70.96, 47, 26.44, 13.77].map((v, i) => [T[i], v]), f: ROD, linje: true, punkt: true, navn: "300 atm", sted: [345, 72], a: "start" }, { p: [81.54, 52.04, 25.12, 10.61, 4.52].map((v, i) => [T[i], v]), f: BLA, linje: true, punkt: true, navn: "100 atm", sted: [300, 32], a: "end" }], alt: "Prosent ammoniakk ved likevekt mot temperatur. Ved 300 atmosfærer synker den fra 90 prosent ved 200 grader til 14 ved 600. Ved 100 atmosfærer fra 82 til 5" }); };
const brus = () => trippel(P("M74 190V84Q74 66 88 58V26H116V58Q130 66 130 84V190Q130 198 122 198H82Q74 198 74 190Z", "#6b3a22", 2.4) + R(76, 84, 52, 34, "#efe3d6", 0, 0) + P("M74 100Q88 92 102 100T130 100V84Q130 66 116 58H88Q74 66 74 84Z", "#fbf6ef", 1.4) + G(44, 34, 1, R(-14, -10, 30, 18, ROD, 3, 2), -28) + seri(9, i => C(86 + (i * 17) % 34, 124 + (i * 23) % 66, 2.6, "#e9d3c2", .8)) + strek("M94 20q-8 -8 0 -14M110 20q8 -8 0 -14", GRA, 2.4),
  strek("M0 78H204", BLA, 2.4) + [[34, 26], [96, 44], [160, 24], [64, 126], [140, 150], [30, 168]].map(([x, y], i) => G(x, y, .9, strek("M-17 0H17", S, 3) + C(-18, 0, 8, "#e4523b", 1.6) + C(18, 0, 8, "#e4523b", 1.6) + C(0, 0, 9, "#4b5560", 1.6), i * 34)).join("") + pil(100, 128, 100, 66, ROD, 4) + pil(118, 66, 118, 104, GRA, 2.4) + TX(196, 70, "gass", { s: 17, a: "end", v: 500 }) + TX(196, 98, "væske", { s: 17, a: "end", v: 500 }), sym(["CO₂(aq)", "⇌", "CO₂(g)"], { y: 72, d: 38, s: 24 }), "Tre bilder av en brus som åpnes. Det skummer. Partiklene: Flere karbondioksidmolekyler går ut av væsken enn inn. Symbolene: CO2(aq) i likevekt med CO2(g)");
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 8 FART OG LIKEVEKT ==================== */
{ navn: "Fart og likevekt", f: tre(),
  laer: ["bruke kollisjonsteorien til å forklare hva som gjør en reaksjon rask eller treg", "lese av reaksjonsfart i en graf og regne ut gjennomsnittsfarten", "forklare hva en katalysator gjør, og hva den ikke gjør", "beskrive en likevekt på partikkelnivå", "forutsi hvordan en likevekt forskyves"],
  inn: [
    `I november har Birk en mistanke. Vannet i flaska har fått en gulbrun tone, og på bunnen ligger det noe som ser ut som rust. Noe skjer der inne, og det skjer sakte.

Klassen deler vannet i tre små flasker. **A** fylles helt opp, så det ikke er luft i den. **B** blir halvfull og får luft hver uke. **C** blir også halvfull, men vannet er først presset gjennom et filter med så små hull at ikke engang bakterier slipper gjennom.

Hver mandag måler de hvor mye jern(II) som er igjen. Etter åtte uker er de tre flaskene tydelig ulike.`
  ],
  del: [
  { navn: "Hardt nok og riktig vei", ferd: ["kj1-fart"], km: "KM6230 KM6238", antall: [1, 1, 1, 1, 1], inn: [
    `En grill antennes på et sekund. En spiker ruster over år. Begge er oksidasjon med oksygen fra lufta, og begge er eksoterme. ΔH sier *hvor mye* energi vi får, men ingenting om *når*. Til det trenger vi en annen modell.

**Reaksjonsfarten** er hvor mye konsentrasjonen endrer seg per tid:

$$v = \\dfrac{\\Delta c}{\\Delta t}$$

Enheten er ofte mol/(L · s). For en langsom reaksjon kan det være mmol per liter per døgn, og for en gass milliliter per sekund. Farten oppgis alltid som et positivt tall.`,
    { f: flasker(), t: "De tre flaskene. Bratt kurve betyr stor fart." },
    { eks: "Hvor fort forsvant Fe²⁺ i flaske B mellom uke 2 (15,0 mmol/L) og uke 4 (11,0 mmol/L)?", los: ["$v = \\dfrac{(15{,}0 - 11{,}0) \\text{ mmol/L}}{14 \\text{ døgn}} = 0{,}29$ mmol/(L · døgn)", "De to første ukene var det bare 0,11, og de to siste 0,12. Farten var størst på midten."] },
    `### Kollisjonsteorien

For at to partikler skal reagere, må de møtes. Det høres enkelt ut, og i et glass vann skjer det milliarder av milliarder ganger i sekundet. Reagerte alle, ville alt i verden brent opp på et øyeblikk. Det skjer ikke, for et støt må oppfylle to krav: Det må være **hardt nok**, og det må treffe **riktig vei**.`,
    { f: stot(), t: "Den gule partikkelen må treffe den røde siden, og det må smelle hardt nok til at den gamle bindingen ryker." },
    `Den minste energien et støt må ha, er **aktiveringsenergien**, $E_a$. Den går med til å strekke og svekke de gamle bindingene før de nye får tak. Du kan se den som en bakketopp i energiprofilen, også når reaksjonen er eksoterm og dalen på den andre siden er dyp. Det er grunnen til at du kan ha papir liggende i lufta i hundre år.

### Fem måter å endre farten på

**Konsentrasjon.** Flere partikler på samme plass gir flere støt i sekundet. For gasser gjør høyere trykk det samme.

**Overflate.** Er en av reaktantene fast, kan bare det ytterste laget reagere. Knuser du den, får flere atomer være med.`,
    { f: kube(), t: "Å knuse malm til pulver er nødvendig for å få ut metallet. Det gjør også avfallet mye mer reaktivt." },
    `Dette er en stor del av forklaringen på hvorfor gruver gir surt vann, og fjell stort sett ikke gjør det. I uberørt fjell er svovelkisen pakket inn. I en haug med knust stein har luft og regn fri adgang til den.

**Temperatur.** Når det blir varmere, støter partiklene litt oftere sammen. Det betyr lite. Det som betyr mye, er at *mange flere* av støtene er harde nok. Fra 20 til 30 °C blir det bare et par prosent flere støt, men farten i mange reaksjoner dobles.`,
    { f: boltz(), t: "Energien er ujevnt fordelt. En litt varmere løsning har mange flere partikler på riktig side av streken." },
    `**Blanding.** Røring frakter nye partikler fram til overflaten og gamle vekk.

**Katalysator.** En katalysator er et stoff som får reaksjonen til å gå fortere uten å bli brukt opp. Den gjør det ved å tilby *en annen vei* med lavere aktiveringsenergi. ΔH er den samme, og det blir ikke mer produkt. Den virker like mye på reaksjonen tilbake.`,
    { f: F.energiprofil({ dH: -80, Ea: 90, kat: 45, vis: ["Ea", "kat", "dH"], tallvis: false }), t: "To veier over fjellet. Høydeforskjellen mellom start og slutt er lik." },
    `Katalysatorer i levende organismer heter **enzymer**. De er proteiner, og de er svært kresne: Hvert enzym passer til én eller noen få reaksjoner. Blir det for varmt eller for surt, mister de formen og slutter å virke.

### Hvem bor i flaske B?

Tilbake til flaskene. A og B er like, bortsett fra lufta. Uten oksygen skjer det nesten ingenting, så oksygen er en reaktant. Reaksjonen er

$$4\\,\\text{Fe}^{2+} + \\text{O}_2 + 4\\,\\text{H}^+ \\rightarrow 4\\,\\text{Fe}^{3+} + 2\\,\\text{H}_2\\text{O}$$

Men C har også luft, og der skjer det heller ikke stort. Forskjellen på B og C er noe som ble sittende igjen i filteret. Det er bakterier. Noen arter lever av å oksidere jern(II), i mørket, i vann så surt at det løser spiker. Uten dem går reaksjonen svært tregt i surt vann. Med dem går den flere tierpotenser fortere.

Det forklarer også formen på kurven. I en vanlig reaksjon er farten størst i starten, for da er det mest reaktant. I flaske B er den størst på midten. Katalysatoren formerer seg.`,
    { f: kalk(), t: "En vanlig reaksjon: 0,5 g kalk i overskudd av syre. Pulver er raskere, men begge gir 120 mL." },
    { feil: "Katalysatoren gir mer produkt, for reaksjonen går bedre.", rett: "Den går fortere, og ikke lenger. Mengden bestemmes av den begrensende reaktanten. Kurven blir brattere, men flater ut på samme høyde." },
    { gjor: `Du trenger tre glass, vann, brusetabletter, et termometer og en klokke.

1. Fyll glassene med 2 dl kaldt, lunkent og varmt (ikke kokende) vann. Mål temperaturen.
2. Slipp en halv tablett i hvert, og ta tiden til den er borte. Gjør det tre ganger for hver temperatur.
3. Tegn en graf med temperatur vannrett og tid loddrett. Omtrent hvor mange grader skal til for å halvere tiden?
4. Gjør det lunkne forsøket om igjen med en halv tablett du har knust. Hvilken av de fem faktorene er dette?
5. Hvor stor er usikkerheten i det å avgjøre når den er «borte»?`, navn: "Hvor fort bruser det?" }
  ], oppg: [
    { grad: 1, sp: "Hvilken faktor endres?\na) Du blåser på et bål.\nb) Du hakker ved til flis.\nc) Du setter melka i kjøleskapet.\nd) Du tilsetter et enzym.", svar: "a) Konsentrasjonen av oksygen (og blandingen). b) Overflaten. c) Temperaturen. d) Katalysator." },
    { grad: 1, sp: "Hvilke to krav må et støt oppfylle for å gi reaksjon?", svar: "Det må være hardt nok (minst aktiveringsenergien) og treffe riktig vei." },
    { grad: 2, sp: "Bruk grafen for kalk. Omtrent hvor mye gass er dannet av bitene etter 60 sekunder, og hva er gjennomsnittsfarten fram til da?", svar: "Omtrent 71 mL. Farten er 71 : 60 = 1,2 mL/s." },
    { grad: 2, sp: "Tegn en energiprofil for en endoterm reaksjon. Merk av Ea og ΔH, og tegn inn hvordan den ser ut med katalysator.", svar: "Produktene ligger høyere enn reaktantene. Ea er fra reaktantene til toppen, og ΔH fra reaktantene til produktene. Med katalysator er toppen lavere, men start og slutt er de samme." },
    { grad: 3, sp: "En terning på 2,0 cm deles i terninger på 1,0 mm.\na) Hvor stor er overflaten før og etter?\nb) Hvor mange ganger øker farten hvis bare overflaten teller?", svar: "a) Før: 6 · 4,0 = 24 cm². Etter: 8000 terninger · 0,060 cm² = 480 cm². b) 20 ganger." },
    { grad: 3, sp: "I flaske C falt Fe²⁺ fra 16,5 til 16,1 mmol/L på åtte uker. I B falt den fra 16,5 til 6,1.\na) Regn ut gjennomsnittsfarten i begge.\nb) Hvor mange ganger så fort gikk B?\nc) Målingene har en usikkerhet på ± 0,2 mmol/L. Hva kan du si sikkert om C?", svar: "a) C: 0,4 : 56 = 0,007 mmol/(L · døgn). B: 10,4 : 56 = 0,19. b) 26 ganger. c) Forskjellen på 0,4 er like stor som de to usikkerhetene til sammen. Reaksjonen er svært treg, og det er så vidt vi kan si at den går. Forholdet 26 er derfor også svært usikkert." },
    { grad: 4, sp: "Tiltaksplanen for Folldal har tre deler: grøfter som leder rent vann utenom, tett dekke over massene, og renseanlegg.\na) Forklar med faktorene i dette kapitlet hvordan dekket virker.\nb) Hvorfor hjelper det lite på vannet de første årene?\nc) Kunne man drept bakteriene i stedet? Drøft.", svar: "a) Det holder oksygen og vann borte, altså reaktantene. Mindre konsentrasjon gir lavere fart. b) Mye metall og sulfat er allerede løst eller ligger som salter i haugene og må vaskes ut. Inne i gruva er det også vann og luft. c) Det er prøvd med bakteriedrepende midler ved gruver i verden. Virkningen varer til midlet er vasket ut, bakteriene kommer tilbake, og stoffet havner i elva. Å stenge ute lufta virker på både bakteriene og reaksjonen." },
    { grad: 5, sp: "«Gjæren hever dobbelt så fort for hver tiende grad», står det i en kokebok.\na) Lag en hypotese og et forsøk som kan prøve påstanden mellom 5 og 60 °C.\nb) Skisser hvordan du tror grafen ser ut, og begrunn.\nc) For hvilket område gjelder regelen, og hvorfor bryter den sammen?", svar: "a) Like deiger i målebeger ved ulike temperaturer, mål høyden hvert tiende minutt, minst tre av hver. b) Farten stiger brattere og brattere opp mot rundt 35–40 °C og faller så raskt til null. c) Fra kjøleskap til omtrent kroppstemperatur kan den stemme omtrent. Over det mister enzymene i gjærcellene formen, og cellene dør. Regelen gjelder støt mellom partikler, men her er det katalysatoren som ryker." }
  ] },
  { navn: "Begge veier samtidig", ferd: ["kj1-likevekt"], km: "KM6230 KM6237", antall: [1, 1, 1, 1, 1], inn: [
    `En colaflaske som har stått uåpnet i et halvt år, er like sprudlende som da den var ny. Karbondioksidet er løst i væsken, og over den er det gass. Ingenting ser ut til å skje. Men molekylene er ikke i ro. Hvert sekund forlater noen væsken, og like mange går inn igjen.

De fleste reaksjoner kan gå begge veier. Produktene støter også sammen, og er støtet hardt nok, blir de til reaktanter igjen. Vi skriver det med dobbeltpil, ⇌. Når de to retningene går **like fort**, endrer ikke konsentrasjonene seg lenger. Da har vi **kjemisk likevekt**.`,
    { f: farter(), t: "I starten er det bare reaktanter, så farten mot høyre er størst. Så møtes de." },
    { f: kons(), t: "Samme reaksjon, sett på mengdene. De er konstante til slutt, men de er ikke like." },
    `Disse to grafene er lette å forveksle, og det er verdt et halvt minutt å se forskjellen. Ved likevekt er **fartene** like. **Konsentrasjonene** er bare uforandret. Noen likevekter har nesten bare produkter, andre nesten bare reaktanter. I flasken med eddik er mer enn 99 av 100 syremolekyler hele til enhver tid.

Vi kaller likevekten **dynamisk**, fordi begge reaksjonene fortsatt går. Det kan vises: Bytter du ut noen av atomene på den ene siden med en radioaktiv variant, finner du dem igjen på begge sider etter en stund, selv om ingen mengder har endret seg.

En likevekt trenger et **lukket system**, altså at ingenting slipper ut. Tar du korken av colaen, forsvinner gassen, og den finner aldri noen likevekt før den er flat.`,
    { f: brus(), t: "Når korken går av, blir trykket over væsken lavere. Færre molekyler går inn igjen, men like mange går ut." },
    `### Når noe forstyrres

Hva skjer hvis du rusker i en likevekt? Den franske kjemikeren Henry Le Chatelier formulerte en regel i 1880-årene som fortsatt holder.`,
    { regel: `**Blir en likevekt forstyrret, forskyves den i den retningen som motvirker endringen.**

- **Mer av et stoff:** Forskyves bort fra det stoffet.
- **Mindre av et stoff:** Forskyves mot det.
- **Høyere temperatur:** Forskyves mot den endoterme siden.
- **Mindre volum (gasser):** Forskyves mot siden med færrest mol gass.
- **Katalysator:** Ingen forskyvning. Likevekten nås bare før.`, navn: "Le Chateliers prinsipp" },
    `Regelen forteller hva som skjer, men ikke hvorfor. Forklaringen er de to fartene. Har du i mer av en reaktant, blir det flere støt mot høyre med en gang, mens farten mot venstre er den samme. Da dannes det mer produkt, helt til farten tilbake har tatt igjen forspranget. Den nye likevekten har mer produkt enn den gamle, men også mer av reaktanten du hadde i. Endringen **motvirkes**. Den blir ikke opphevet.

Med temperatur er det en nyttig vane å skrive varmen inn i likningen. For den brune gassen NO₂, som er kjent fra byluft, er det slik:

$$\\text{N}_2\\text{O}_4\\text{(g)} + \\text{varme} \\;\\text{⇌}\\; 2\\,\\text{NO}_2\\text{(g)}$$

Varmer du, blir det mer NO₂, og gassen blir mørkere. Kjøler du i isvann, blir den nesten fargeløs. Presser du den sammen i en sprøyte, blir den mørk et øyeblikk fordi alt er tettere, og så lysere igjen fordi to molekyler går sammen til ett og trenger mindre plass.`,
    { eks: "I et glass er det likevekt: Fe³⁺(aq) + SCN⁻(aq) ⇌ FeSCN²⁺(aq). Produktet er blodrødt, og reaktantene er nesten fargeløse. Forutsi fargen når du a) drypper i mer Fe³⁺, b) drypper i NaOH.", los: ["**a)** Mer av en reaktant: Likevekten forskyves mot høyre. Fargen blir **mørkere**.", "**b)** NaOH reagerer ikke med noe i likningen, men OH⁻ feller Fe³⁺ ut som Fe(OH)₃. Da blir det mindre Fe³⁺.", "Likevekten forskyves mot venstre for å lage mer. Fargen blir **lysere**, og det kommer brunt bunnfall.", "Let alltid etter indirekte virkninger. Det er de som gir uttelling på en eksamen."] },
    `### Brød av luft

I 2008 anslo en gruppe forskere at 48 prosent av verdens mennesker fikk maten sin takket være nitrogen fra fabrikker. Nitrogengass utgjør 78 prosent av lufta, men trippelbindingen gjør at nesten ingen organismer kan bruke den. I 1909 klarte Fritz Haber å få den til å reagere med hydrogen, og Carl Bosch gjorde det til industri:

$$\\text{N}_2\\text{(g)} + 3\\,\\text{H}_2\\text{(g)} \\;\\text{⇌}\\; 2\\,\\text{NH}_3\\text{(g)}$$ $$\\Delta H = -92 \\text{ kJ}$$`,
    { f: haber(), t: "Hvor mye ammoniakk det kan bli. Lav temperatur og høyt trykk er best, på papiret." },
    `Reaksjonen er eksoterm, så kaldt er bra. Det går fra fire mol gass til to, så høyt trykk er bra. Etter dette skulle fabrikken vært kald. Men trippelbindingen i N₂ er en av de sterkeste som finnes, og ved romtemperatur skjer det ingenting i det hele tatt. Ingeniørene måtte velge mellom mye ammoniakk en gang i neste årtusen og litt ammoniakk nå.

Løsningen er et kompromiss: 400 til 500 °C, 150 til 300 ganger lufttrykket og jern som katalysator. Bare 15 til 25 prosent reagerer på hver runde. Da kjøler de ut ammoniakken, som blir flytende, og sender resten tilbake. Å fjerne produktet forskyver likevekten, og til slutt er nesten alt brukt. Dette er kjemi, økonomi og energi i samme rør.

Haber fikk nobelprisen i kjemi for 1918. Han ledet også arbeidet med tysk giftgass under første verdenskrig. Kunstgjødselen brødfør milliarder av mennesker, og den samme ammoniakken har blitt til sprengstoff. Kjemien velger ikke side.`,
    { feil: "Trykket økes, så likevekten forskyves mot høyre.", rett: "Mot siden med *færrest mol gass*. Tell bare det som er merket (g). Er det like mange på begge sider, som i H₂ + I₂ ⇌ 2 HI, skjer det ingenting." },
    { tenk: "Haren og gaupa i en dal holder hverandre i sjakk: Mange harer gir flere gauper, som gir færre harer. Er det en kjemisk likevekt?", svar: "Det ligner, men nei. I en likevekt er det den samme reaksjonen som går to veier: Reaktant blir produkt og produkt blir reaktant. En gaupe blir ikke til harer igjen. Bestanden svinger dessuten opp og ned, mens en likevekt faller til ro. Bilder er nyttige så lenge du vet hvor de slutter." },
    `### Noe er galt

Birk har tenkt på flaske B i julen. «Se på likningen», sier han og skriver:

$$4\\,\\text{Fe}^{2+} + \\text{O}_2 + 4\\,\\text{H}^+ \\rightarrow 4\\,\\text{Fe}^{3+} + 2\\,\\text{H}_2\\text{O}$$

«Reaksjonen *bruker* H⁺. Når jernet reagerer, skal vannet bli **mindre** surt. Vi har målt at det blir surere.»

Reidun ser på tavla lenge. «Da har du enten feil i likningen, feil i målingen, eller så er ikke reaksjonen ferdig», sier hun. Likningen er riktig. Målingen er riktig.

### Etiketten så langt`,
    { f: etikett(8), t: "Uten luft skjer det nesten ingenting. Uten bakterier heller." }
  ], oppg: [
    { grad: 1, sp: "Hva er likt, og hva er bare konstant, ved likevekt: farten mot høyre og venstre, eller konsentrasjonene?", svar: "Fartene er like. Konsentrasjonene er konstante." },
    { grad: 1, sp: "CO₂(g) ⇌ CO₂(aq). Hvilken vei forskyves likevekten når du:\na) åpner flasken?\nb) presser inn mer CO₂?", svar: "a) Mot venstre, gassen går ut. b) Mot høyre, mer løses." },
    { grad: 2, sp: "2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g), ΔH = −198 kJ. Hvilken vei forskyves likevekten når:\na) temperaturen øker?\nb) volumet blir mindre?\nc) SO₃ fjernes?\nd) det tilsettes en katalysator?", svar: "a) Venstre. b) Høyre (fra 3 til 2 mol gass). c) Høyre. d) Ingen forskyvning." },
    { grad: 2, sp: "CaCO₃(s) ⇌ CaO(s) + CO₂(g) er endoterm. Hvorfor må kalkovner ha god trekk i tillegg til varme?", svar: "Varmen forskyver mot høyre. Trekken fjerner CO₂, og da forskyves den enda mer. I et lukket rom ville reaksjonen stoppet i likevekt." },
    { grad: 3, sp: "Les av grafen for ammoniakk.\na) Hvor mye ammoniakk er det ved 400 °C og 300 atm? Og ved 100 atm?\nb) Hvor mye høyere må trykket være ved 500 °C for å få like mye som ved 400 °C og 100 atm?\nc) Hvorfor bygger man ikke anlegg for 1000 atm?", svar: "a) 47 prosent og 25 prosent. b) Omtrent tre ganger: 300 atm gir 26 prosent. c) Det krever svært tykke og dyre rør, mye energi til kompressorene, og er farligere. Gevinsten blir spist opp." },
    { grad: 3, sp: "Tegn to grafer for en likevekt der det er tilsatt mer reaktant etter en stund: en for konsentrasjonene og en for fartene. Merk tidspunktet.", svar: "Konsentrasjoner: Reaktanten hopper rett opp, synker så litt, og produktet øker jevnt til nytt nivå. Farter: Farten mot høyre hopper opp, farten mot venstre øker gradvis, og de møtes på et nytt og høyere nivå enn før." },
    { grad: 4, sp: "På et nettsted står det: «Drikk natron, så blir blodet basisk og kreften forsvinner.» Blodet har likevektene CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻.\na) Hva skjer med likevektene når det kommer mer HCO₃⁻?\nb) Hvorfor endrer pH i blodet seg likevel så lite?\nc) Hvilke opplysninger ville du krevd før du trodde på påstanden?", svar: "a) De forskyves mot venstre: H⁺ bindes, og det dannes mer CO₂. b) CO₂ pustes ut, og nyrene skiller ut resten. Kroppen er ikke et lukket system og regulerer pH stramt, rundt 7,4. Klarer den ikke det, er det livsfarlig. c) Studier på mennesker med kontrollgruppe, publisert og kontrollert av andre, og hvem som tjener på påstanden. Mye natron kan gi alvorlig forstyrrelse i saltbalansen." },
    { grad: 5, sp: "Forklar likevekt for en på 14 år med to skåler vann og to kopper av ulik størrelse, der du øser fra den ene til den andre i begge retninger samtidig.\na) Beskriv hva du gjør, og hva eleven vil se.\nb) Hva i modellen svarer til fart, konsentrasjon og katalysator?\nc) Hvor bryter modellen sammen?", svar: "a) Start med alt vannet i den ene skålen. Øs med en kopp fra hver skål til den andre, like ofte. Etter en stund slutter nivåene å endre seg, selv om du fortsatt øser. De er ikke like hvis koppene er ulike. b) Vannet som flyttes per runde er farten, nivået er konsentrasjonen (en kopp får med mindre når det er lite vann), og en katalysator er å øse raskere med begge. c) Vannet endrer seg ikke til noe annet, og det finnes ingen partikler som må treffe hverandre. Temperatur og trykk er heller ikke med." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6230 KM6234", antall: 0, inn: [
`Spørsmål i dette kapitlet handler om *hvor fort* eller *hvor langt*, og det er forskjellige ting. Hvor fort bestemmes av støtene og aktiveringsenergien. Hvor langt bestemmes av likevekten. Finn ut hvilket av dem du er blitt spurt om, før du nevner et eneste fagord. Står det «mer produkt», er det *langt*. Står det «raskere», er det *fort*. Noen ganger er det begge.`,
    { tab: [["Ser du …", "tenk på …"], ["fort, sakte, etter 40 sekunder", "støt: hvor mange, og hvor mange som er harde nok"], ["en bratt eller flat kurve", "Bratt er fort. Høyden er mengden"], ["⇌ eller «lukket»", "farten er lik begge veier"], ["noe tilsettes, fjernes, varmes", "Hvilken vei motvirker endringen?"], ["trykk", "Tell mol gass på hver side"], ["katalysator, enzym", "lavere topp, samme start og slutt"]] },
    { eks: "Regnvann med CO₂ løser kalkstein: CaCO₃(s) + CO₂(aq) + H₂O(l) ⇌ Ca²⁺(aq) + 2 HCO₃⁻(aq). Hvorfor vokser det dryppstein i en grotte og kjelstein i en vannkoker? Og hvorfor tar det ene tusen år og det andre noen uker?", navn: "Samme likning, to steder", los: ["**Hvor langt:** Nede i jorda er det mye CO₂, for røtter og små dyr puster den ut. Likevekten går mot høyre, og kalken løses.", "**Grotten:** Vannet drypper inn i luft med mindre CO₂. Gass forlater dråpen, og likevekten forskyves mot venstre for å lage mer. Da må det også felles ut CaCO₃.", "**Vannkokeren:** Gasser løser seg dårlig i varmt vann, så CO₂ går ut. Samme retning, samme bunnfall.", "**Hvor fort:** I grotten er det rundt ti grader, og lite gass forsvinner fra hver dråpe. I kokeren er det hundre grader, alt bobler, og det kommer ny liter flere ganger om dagen.", "**Og bort igjen:** Eddik fjerner kjelstein. H⁺ tar HCO₃⁻ og CO₃²⁻, og likevekten dras mot høyre."] },
    `Likevekten forklarer *at* det skjer og i hvilken retning. Farten forklarer hvorfor ingen har sett en dryppstein vokse.

### To svar på samme spørsmål

*«Hvorfor holder melk seg lenger i kjøleskapet?»*`,
    { les: "Middels svar", tekst: `Fordi det er kaldt der, og da går reaksjonene saktere. Bakteriene liker ikke kulde.` },
    { les: "Godt svar", tekst: `Melk blir sur fordi bakterier gjør melkesukker om til melkesyre. De bruker enzymer, som er katalysatorer. Ved 4 °C har partiklene lavere energi enn ved 22 °C, så en mye mindre andel av støtene når opp til aktiveringsenergien. Antallet støt går også ned, men det betyr lite. En tommelfingerregel er at farten halveres for hver tiende grad. Da går det bare omtrent en firedel så fort. Det stopper ikke, og derfor er det en dato på kartongen. Regelen er grov, for levende celler følger den bare i et visst område.` },
    `Det første svaret er riktig så langt det går. Men «liker ikke» er ingen forklaring, og «saktere» er det samme som det ble spurt om. Det andre sier hva som reagerer, hvorfor temperaturen betyr noe på partikkelnivå, omtrent *hvor mye*, og hvor regelen slutter å gjelde.

### Fem feller

- **Likevekt betyr ikke like mye.** Det er farten som er lik.
- **En katalysator gir ikke mer produkt.** Den gir det samme før.
- **Varme virker mest fordi støtene blir hardere**, og ikke fordi de blir flere.
- **Trykk flytter bare likevekter med ulikt antall mol gass** på de to sidene.
- **Stor ΔH betyr ikke stor fart.** En vedkubbe kan ligge i hundre år.

### Arket på veggen

Bakteriene i flaske B får Birk til å gå tilbake til *Det er jernet*. I flaska var det løst jern. Men i elva er pH rundt 7, og da går reaksjonen med oksygen raskt, også uten hjelp. Jernet rekker altså ikke å være Fe²⁺ så lenge. Det blir til korn av rust.

130 tonn jern i året blir omtrent 250 tonn jernhydroksid. Noe av det legger seg på steinene.

«Fisk spiser vel ikke stein», sier Yonas.

«Nei», sier Oda, «men insektene de spiser, bor under dem.» Birk retter forslaget sitt til **Det er rust der maten skulle vært**. Det får stå. Ingen av dem tror at det er hele svaret, for rusten er tykkest nær bekken, og fisken er borte langt nedenfor.`
  ], oppg: [
    { grad: 1, sp: "Birk sier: «Når en likevekt har mest produkter, er reaksjonen mot høyre raskest.» Rett ham.", svar: "Ved likevekt går begge like fort. At det er mest produkter, betyr at farten mot høyre var størst *på vei dit*, og at likevekten ligger langt mot høyre." },
    { grad: 2, sp: "Sink og saltsyre gir hydrogen. Du får 60 mL gass på 40 sekunder, og til slutt 98 mL.\na) Hva er gjennomsnittsfarten de første 40 sekundene?\nb) Hvor mye sink reagerte (24,5 L/mol)?\nc) Hva skjer med kurven om du bruker samme mengde sinkpulver?", svar: "a) 1,5 mL/s. b) 0,098 : 24,5 = 0,0040 mol, altså 0,26 g. c) Den blir brattere, men ender på 98 mL." },
    { grad: 2, sp: "En reaksjon har ΔH = −50 kJ og Ea = 70 kJ.\na) Hva er aktiveringsenergien for reaksjonen tilbake?\nb) En katalysator senker Ea til 40 kJ. Hva blir den tilbake da?", svar: "a) 120 kJ. b) 90 kJ. Begge synker like mye, og ΔH er uendret." },
    { grad: 3, sp: "Hvorfor holder spekemat seg lenger enn rått kjøtt? Bruk minst to av faktorene for reaksjonsfart.", svar: "Vannet er trukket ut med salt, så bakteriene har lite å løse næring i, og enzymene får færre støt. Lagres den kaldt, er i tillegg færre støt harde nok. (Saltet hindrer også bakteriene i å ta opp vann.)" },
    { grad: 4, sp: "Hemoglobin (Hb) i blodet binder oksygen: Hb + O₂ ⇌ HbO₂.\na) Forklar med Le Chatelier hva som skjer i lungene og i en muskel som arbeider.\nb) Kullos, CO, binder seg mye sterkere enn O₂. Hvorfor er behandlingen rent oksygen?", svar: "a) I lungene er det mye O₂, og likevekten går mot høyre. I muskelen brukes O₂ opp, og den går mot venstre så oksygenet slippes. b) Mye oksygen gjør at O₂ vinner flere av støtene og gradvis skyver CO ut. Ved mistanke om kullos: ut i frisk luft og ring 113." },
    { grad: 5, sp: "Lag en modell av en likevekt med mynter eller terninger.\na) Beskriv regler som gjør at like mange går hver vei etter en stund, men at det er flere på den ene siden.\nb) Spill tjue runder, og tegn grafen.\nc) Forstyrr modellen ved å legge til mynter på den ene siden. Følger den Le Chatelier?\nd) Hva viser modellen bedre enn en likning, og hva viser den dårligere?", svar: "a) For eksempel: 60 terninger på side A. I hver runde kaster du alle. De på side A som viser 1, 2 eller 3, flyttes til B. De på side B som viser 1, flyttes til A. b) Det blir ro når halvparten av A er like mye som en sjettedel av B, altså rundt 15 på A og 45 på B. Tallene svinger litt. c) Ja. Legger du 20 til på A, går de fleste etter hvert over til B, og det ender rundt 20 og 60. d) Den viser at det er tilfeldig hvem som reagerer, og at det aldri stopper. Den viser ikke energi, støt eller temperatur." }
  ] }
  ],
  sam: [
"En reaksjon krever støt som er **harde nok** og treffer **riktig vei**. Den minste energien er **aktiveringsenergien**.",
    "Farten øker med konsentrasjon, overflate, temperatur og røring, og med en **katalysator**.",
    "Temperatur virker mest fordi en større andel av støtene blir harde nok.",
    "$v = \\dfrac{\\Delta c}{\\Delta t}$. Bratt kurve betyr stor fart, og flat kurve betyr at det er slutt.",
    "Ved **likevekt** går reaksjonen like fort begge veier. Mengdene er konstante, men sjelden like.",
    "**Le Chatelier:** Likevekten forskyves slik at den motvirker endringen.",
    "Varme skyver mot den endoterme siden. Høyere trykk skyver mot siden med færrest mol gass.",
    "Hvor fort og hvor langt kan trekke hver sin vei. Da må man velge et **kompromiss**, slik man gjør med ammoniakk."
  ],
  samf: fig(640, 300, [["støt", "hardt nok og riktig vei", "Eₐ er kravet", LYSBLA], ["raskere", "mer, varmere, finere,", "røring og katalysator", LYSROD], ["katalysator", "ny vei, lavere topp", "samme ΔH, samme mengde", LYSGUL], ["likevekt", "like fort begge veier", "konstant, men ikke likt", LYSGRONN], ["forskyves", "slik at endringen motvirkes", "tell mol gass, skriv inn varmen", LYSLILLA]].map(([a, c, d, f], i) => { const y = 2 + i * 60; return R(2, y, 122, 52, f, 6, 2) + TX(63, y + 33, a, { s: 19, f: MORK }) + TX(140, y + 22, c, { s: 19, a: "start" }) + TX(140, y + 46, d, { s: 18, a: "start", v: 500 }); }).join(""), "Oppsummering av kapitlet: støt, fart, katalysator, likevekt og forskyvning")
}
]];
}
