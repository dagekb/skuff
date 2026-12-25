/* Fysikk 1, kapittel 8. Tegnesakene står i fysikk-1.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, KULL, MORK, HVIT, BRUN, NATT, P, C, E, R, G, TX, strek, pil, maalpil, fig, seri, terning, pkt, t3, diagram, stabel, krefter, KF, soyler, stolper, flytkort, blande, lok, vogn, tog, vognkasse, PROFIL, profil, TUR, turer, kode, rute4, samfig, rulle, forside } = BOKER["fysikk-1"].v;
/* ---------- Figurene i kapittel 8 ---------- */
const bremsehjul = () => fig(640, 268, strek("M0 246H640", "#5b5048", 8) + C(160, 136, 104, "#a9b1b9", 3) + C(160, 136, 90, "#d58a72", 0) + C(160, 136, 74, "#a9b1b9", 0) + C(160, 136, 74, "none", 2) + C(160, 136, 26, "#8b949d", 2.4) + C(160, 136, 9, "#5d666f", 2) + P("M63 92C51 118 51 154 63 180L43 186C29 154 29 118 43 86Z", "#4a4f57", 2.4) + P("M257 92C269 118 269 154 257 180L277 186C291 154 291 118 277 86Z", "#4a4f57", 2.4) + pil(2, 136, 32, 136, S, 3.4) + pil(318, 136, 288, 136, S, 3.4) + seri(5, i => { const v = (-150 + i * 30) * Math.PI / 180; return strek(`M${rd(160 + 112 * Math.cos(v))} ${rd(136 + 112 * Math.sin(v))}l${rd(16 * Math.cos(v))} ${rd(16 * Math.sin(v))}`, ROD, 3); }) + TX(350, 60, "68 vogner med 8 hjul", { s: 19, a: "start" }) + TX(350, 100, "6564 kWh på 49 minutter", { s: 19, a: "start" }) + strek("M350 118H620", S, 1.8) + TX(350, 148, "12 kWh i hvert hjul", { s: 21, a: "start", f: ROD }) + TX(350, 184, "som sju vannkokere", { s: 19, a: "start", v: 500 }) + TX(350, 208, "på full styrke", { s: 19, a: "start", v: 500 }), "Et vognhjul med en bremsekloss på hver side. 6564 kilowattimer på 49 minutter fordelt på 68 vogner med 8 hjul gir 12 kilowattimer i hvert hjul");
const NULLP = [[0, 101.3], [20, 108.8], [40, 116.1], [60, 123.6], [80, 131], [100, 138.4]];
const nullgraf = () => diagram({ b: 600, h: 320, x: [-300, 100, 100], y: [0, 160, 40], xn: "temperatur (°C)", yn: "trykk (kPa)", serier: [{ p: [[-273.2, 0], [0, 101.32]], f: ROD, stiplet: true, w: 2.6 }, { p: [[0, 101.32], [100, 138.4]], f: BLA, w: 2.8 }, { p: NULLP, linje: false, punkt: true, f: BLA }], ekstra: (X, Y) => C(X(-273.2), Y(0), 6, ROD, 2) + TX(X(-205), Y(6), "−273 °C", { s: 19, a: "start", f: ROD }) + TX(X(50), Y(90), "målt", { s: 18, f: BLA }) + TX(X(-150), Y(72), "forlenget", { s: 18, f: ROD, a: "end" }), alt: "Trykket i en tett beholder med luft mot temperaturen. Målingene mellom 0 og 100 grader ligger på en rett linje. Forlenget treffer linja null trykk ved minus 273 grader" });
const smeltekurve = () => { const e = [0, .042, .376, .794, 3.054, 3.1], t = [-20, 0, 0, 100, 100, 122]; return diagram({ b: 600, h: 330, x: [0, 3.2, .4], y: [-40, 120, 40], xn: "tilført varme (MJ)", yn: "temperatur (°C)", serier: [{ p: e.slice(0, 5).map((v, i) => [v, t[i]]).concat([[3.1, 118]]), f: ROD, w: 3.4 }], ekstra: (X, Y) => TX(X(.08), Y(0) + 26, "smelter", { s: 18, a: "start" }) + TX(X(1.9), Y(100) + 28, "koker bort: 2,26 MJ", { s: 18 }) + TX(X(.66), Y(44), "vannet varmes: 0,42 MJ", { s: 18, a: "start", halo: "#fff" }), alt: "Temperaturen i 1 kilo is som varmes jevnt. Den står stille på 0 grader mens isen smelter, stiger til 100 grader, og står lenge stille mens vannet koker bort" }); };
const kaloribilde = () => fig(600, 236, R(20, 60, 130, 150, "#e4e9ee", 8, 2.4) + R(26, 96, 118, 110, "#f3b9a4", 4, 0) + R(60, 140, 50, 50, "#c3cad1", 4, 2.2) + strek("M85 140V30", S, 2) + TX(85, 232, "kokende vann", { s: 18, v: 500 }) + pil(178, 100, 292, 100, S, 4) + TX(235, 86, "flytt raskt", { s: 18, v: 500 }) + P("M330 50H480L466 210H344Z", "#fff", 2.6) + P("M340 104H470L461 203H349Z", "#bfdcf0", 0) + R(380, 146, 50, 50, "#c3cad1", 4, 2.2) + strek("M405 146V22", S, 2) + strek("M448 24L436 176", "#c4402f", 5) + TX(405, 232, "isoporkopp", { s: 18, v: 500 }) + TX(498, 40, "termometer", { s: 18, a: "start" }) + strek("M494 34H452", S, 1.6) + TX(498, 130, "0,250 kg\nvann", { s: 18, a: "start" }) + strek("M494 124H440", S, 1.6) + TX(498, 190, "0,200 kg\naluminium", { s: 18, a: "start" }) + strek("M494 184H424", S, 1.6), "Til venstre ligger loddet i kokende vann. Så flyttes det raskt til en isoporkopp med 0,250 kilo vann og et termometer");
const KALP = [[0, 18.6], [20, 18.6], [40, 18.6], [60, 18.6], [70, 24.5], [80, 28.2], [90, 29.8], [100, 30.1], [140, 29.8], [180, 29.5], [220, 29.2], [260, 28.9], [300, 28.6]];
const kalorigraf = () => diagram({ b: 600, h: 340, x: [0, 300, 60], y: [16, 32, 4], xn: "tid (s)", yn: "temperatur i vannet (°C)", serier: [{ p: KALP, f: BLA, w: 2.6, punkt: true }, { p: [[60, 30.4], [300, 28.6]], f: ROD, stiplet: true, w: 2.4 }], ekstra: (X, Y) => strek(`M${rd(X(60))} ${rd(Y(18.6))}V${rd(Y(30.4))}`, ROD, 2, 'stroke-dasharray="4 5"') + C(X(60), Y(30.4), 6, ROD, 2) + TX(X(50), Y(30.2), "30,4", { s: 19, a: "end", f: ROD }) + TX(X(110), Y(24.4), "høyest målt: 30,1", { s: 18, a: "start" }) + pil(X(118), Y(25.4), X(102), Y(29.7), S, 2) + TX(X(76), Y(17.4), "loddet slippes ved 60 s", { s: 18, a: "start" }), alt: "Temperaturen i vannet mot tida. Den er 18,6 til loddet slippes etter 60 sekunder, stiger til 30,1 og synker så langsomt. Forlenges den synkende linja bakover til 60 sekunder, treffer den 30,4" });
const hjulkurve = () => { const g = [[0, 5]], P0 = 14900; let T = 5; for (let s = 10; s <= 3000; s += 10) { T += (P0 - 60 * (T - 5)) / 180000 * 10; if (s % 60 === 0) g.push([s / 60, T]); } return diagram({ b: 600, h: 350, x: [0, 50, 10], y: [0, 300, 50], xn: "tid i bakken (min)", yn: "temperatur i hjulet (°C)", serier: [{ p: [[0, 5], [49, 5 + 14900 * 2940 / 180000]], f: GRA, stiplet: true, w: 2.6 }, { p: g.filter(q => q[0] <= 49), f: ROD, w: 3.4 }, { p: [[0, 250], [50, 250]], f: S, w: 1.8, stiplet: true }], ekstra: (X, Y) => TX(X(1), Y(250) - 9, "alarm: 250 °C", { s: 18, a: "start" }) + TX(X(24), Y(168), "uten kjøling", { s: 18, a: "end", f: "#5d666f", halo: "#fff" }) + TX(X(36), Y(98), "med kjøling", { s: 18, a: "start", f: ROD, halo: "#fff" }), alt: "Temperaturen i et bremset hjul. Uten kjøling stiger den jevnt til 248 grader på 49 minutter. Med kjøling bøyer kurven av og ender på 160 grader" }); };
const samfig8 = () => samfig([
  { t: "Temperatur", f: "#e7eff7", u: TX(16, 72, "snittet av bevegelsesenergien", { s: 18, a: "start", v: 500 }) + TX(16, 106, "T = t + 273", { s: 19, a: "start" }) + TX(16, 140, "0 K er det laveste", { s: 18, a: "start", v: 500 }) },
  { t: "Varme", f: "#e7eff7", u: TX(16, 72, "energi på vei", { s: 18, a: "start", v: 500 }) + TX(16, 106, "fra varmt til kaldt", { s: 18, a: "start", v: 500 }) + TX(16, 140, "ledning, strømning, stråling", { s: 18, a: "start", v: 500 }) },
  { t: "Hvor mye trengs?", f: "#fbf0d8", u: TX(16, 72, "varme opp: Q = c · m · ΔT", { s: 18, a: "start" }) + TX(16, 106, "smelte, koke: Q = l · m", { s: 18, a: "start" }) + TX(16, 140, "blanding: avgitt = mottatt", { s: 18, a: "start", v: 500 }) },
  { t: "Første lov", f: "#fbf0d8", u: TX(16, 72, "ΔU = Q + W", { s: 19, a: "start" }) + TX(16, 106, "Q: varme inn", { s: 18, a: "start", v: 500 }) + TX(16, 140, "W: arbeid på systemet", { s: 18, a: "start", v: 500 }) }
], "Fire ruter: temperatur, varme, varmemengde ved oppvarming og smelting, og termodynamikkens første lov");
BOKER["fysikk-1"].mer = [...(BOKER["fysikk-1"].mer || []), () => [
{ navn: "Temperatur og varme", f: bremsehjul(),
  laer: ["forklare temperatur med bevegelsen til partiklene, og bruke kelvinskalaen", "skille mellom temperatur, varme og indre energi", "regne på oppvarming, smelting, koking og blanding", "måle varmekapasiteten til et metall og rette for varmetapet", "bruke termodynamikkens første lov"],
  inn: [
    `På den *gode* turen ned fra Riksgränsen ble 6564 kWh til varme i bremsene. Vognene har 544 hjul, så hvert av dem må ta 12 kWh på tre kvarter. Tenk deg sju vannkokere bundet til hvert hjul, alle på full styrke, hele veien til Narvik.

Blir hjulet rødglødende? Smelter det? Eller blir det bare lunkent? Det kan regnes ut, og da må vi først vite hva temperatur er for noe.`
  ],
  del: [
  { navn: "Temperatur", ferd: ["fy1-temperatur"], antall: [1, 1, 1, 1, 1], inn: [
    `Ta på en parkbenk en kald vinterdag, først på metallbeinet og så på treplata. Metallet er iskaldt, treverket går an. Mål med et termometer, og du får samme tall på begge.

Hånda di måler altså ikke temperatur. Den måler hvor fort den *mister* energi, og metall leder energien bort mye raskere enn tre. Vi trenger noe bedre enn hender.

### Partikler i bevegelse

Alt består av partikler som aldri er i ro. I et fast stoff dirrer de rundt faste plasser, i en væske glir de forbi hverandre, og i en gass farer de fritt til de støter i noe.`,
    { f: F.bilde("faser", { navn: true }), t: "Samme partikler, ulik frihet. Røde piler krever energi, blå gir den tilbake." },
    { regel: "**Temperaturen** er et mål på den gjennomsnittlige bevegelsesenergien til partiklene. For en gass er\n\n$$\\overline{E_k} = \\frac{3}{2}kT$$\n\nder $k = 1{,}38 \\cdot 10^{-23}$ J/K er boltzmannkonstanten og $T$ er temperaturen i kelvin. (Dette er energien partiklene har fordi de flytter seg. Molekyler kan også rotere.)", navn: "Hva temperatur er" },
    `Hvorfor blir to ting like varme når de ligger inntil hverandre? Fordi raske partikler dytter på langsomme. I et støt mellom to partikler er det som regel den raskeste som gir fra seg energi (kapittel 4). Etter mange nok støt har begge sider samme gjennomsnitt, og da går det like mye energi hver vei. Vi kaller det **termisk likevekt**. Det er grunnen til at et termometer virker i det hele tatt: Det viser sin *egen* temperatur, men venter du litt, er den lik omgivelsenes.

### Det finnes en bunn

Hvis temperatur er bevegelse, må det finnes en laveste temperatur: der bevegelsen ikke kan bli mindre. Den kan vi finne uten å komme i nærheten av den. Ta en tett beholder med luft og et trykkmåler, og mål trykket ved noen temperaturer mellom 0 og 100 °C. Trykket kommer av partikler som treffer veggen, og det synker jevnt når det blir kaldere.`,
    { f: nullgraf(), t: "Målte trykk (laget for boka): 101,3, 108,8, 116,1, 123,6, 131,0 og 138,4 kPa. Den stiplede delen er en forlengelse, ikke en måling." },
    `Forlenger vi linja til trykket er null, treffer vi $-273$ °C, uansett hvilken tynn gass vi bruker. Det kalles **det absolutte nullpunktet**, og den nøyaktige verdien er $-273{,}15$ °C. (Dette er ekstrapolering, som du lærte å være skeptisk til i kapittel 1. Lufta ville blitt flytende lenge før. Det som gjør tallet troverdig, er at alle gasser peker på samme punkt, og at ingen noen gang har kommet under.)

**Kelvinskalaen** starter der. Skrittene er like store som på celsiusskalaen:

$$T = t + 273{,}15$$

En *endring* på 1 °C er derfor det samme som 1 K. Men i formler der temperaturen selv inngår, må du bruke kelvin.`,
    { eks: "Hvor fort går nitrogenmolekylene i lufta i rommet du sitter i? Temperaturen er 20 °C, og massen til et molekyl er $4{,}65 \\cdot 10^{-26}$ kg.", navn: "Lufta rundt deg", los: [
      "**Kelvin:** $T = 293\\text{ K}$.",
      "**Energien:** $\\overline{E_k} = \\frac{3}{2} \\cdot 1{,}38 \\cdot 10^{-23} \\cdot 293\\text{ J} = 6{,}07 \\cdot 10^{-21}\\text{ J}$.",
      "**Farten:** $\\frac{1}{2}mv^2 = \\overline{E_k}$ gir $v = \\sqrt{\\frac{2 \\cdot 6{,}07 \\cdot 10^{-21}}{4{,}65 \\cdot 10^{-26}}}\\text{ m/s} = 511\\text{ m/s}$.",
      "**Rimelig?** Det er 1800 km/h, raskere enn lyden (343 m/s). Det må det være, for lyd er dytt som går fra molekyl til molekyl, og kan ikke gå fortere enn de som bærer dem. Du merker det ikke fordi treffene kommer like tett fra alle kanter."] },
    { feil: "«I dag er det 20 grader, dobbelt så varmt som i går, da det var 10.»", rett: "Nullpunktet på celsiusskalaen er bare der vann fryser. I kelvin er det 293 mot 283, altså 3,5 % mer. Dobbelt så varmt som 10 °C er 293 °C." },
    `### Temperatur, varme, indre energi

Tre ord som brukes om hverandre til daglig, betyr tre ulike ting:

- **Temperatur** er *gjennomsnittet* per partikkel.
- **Indre energi** er *summen* for alle partiklene, både bevegelsen og energien i bindingene mellom dem.
- **Varme** er energi *på vei* fra noe varmt til noe kaldere, fordi temperaturen er ulik.

En gnist fra en stjernekaster holder over 1000 °C, men har så få partikler at du knapt merker den på hånda. Et badekar på 38 °C har enormt mye mer indre energi. Likevel er det gnisten som avgir varme til badevannet, ikke omvendt. *Temperaturen* bestemmer retningen.

Varmen går på tre måter: **ledning** (partikler dytter på naboen), **strømning** (varm luft eller væske flytter seg) og **stråling** (som også går gjennom tomt rom). En termos er laget for å stoppe alle tre.`,
    { f: F.bilde("termos", { navn: true }), t: "Tomrommet stopper ledning og strømning, for der er det ingen partikler. Den blanke veggen sender strålingen tilbake." },
    { tenk: "Hvorfor holder en ullgenser deg varm, og hvorfor holder den også isen kald hvis du pakker den inn i den?", svar: "Genseren lager ingen varme. Den holder på lufta mellom trådene, og stillestående luft leder svært dårlig. Den bremser varmen begge veier." },
    { visste: "I kapittel 6 sto det at varme har lavere kvalitet jo nærmere omgivelsene temperaturen er. Med kelvin kan det sies med tall. Den største delen av varmen som *kan* bli arbeid, er\n\n$$1 - \\frac{T_{\\text{kald}}}{T_{\\text{varm}}}$$\n\nSadi Carnot fant grensen i 1824, og ingen maskin kan slå den. For et hjul på 250 °C i 5 °C luft er den 47 %. For badevann på 38 °C i et rom på 20 °C er den 6 %. Vannet på badet er nesten verdiløst, slik vi påsto.", navn: "Kvalitet i tall (utenfor læreplanen)" }
  ], oppg: [
    { grad: 2, sp: "Regn om:\na) 37 °C til kelvin\nb) 77 K (flytende nitrogen) til °C\nc) en temperaturstigning på 12 °C til kelvin", svar: "a) 310 K\nb) −196 °C\nc) 12 K. En endring er lik på begge skalaene." },
    { grad: 3, sp: "Hydrogenmolekyler har massen $3{,}35 \\cdot 10^{-27}$ kg. Hvor fort går de i luft på 20 °C sammenlignet med nitrogen? Bruk svaret til å foreslå hvorfor det nesten ikke er hydrogen i lufta på jorda, mens Jupiter har masse.", svar: "Energien er den samme, $6{,}07 \\cdot 10^{-21}$ J, så $v = 1{,}9$ km/s, nesten fire ganger så fort.\nNoen molekyler går mye fortere enn snittet. De letteste kan nå farten som trengs for å forlate jorda (11 km/s), og over milliarder av år forsvinner nesten alle. Jupiter har mye sterkere tyngde og er kaldere, så der blir de." },
    { grad: 4, sp: "En elev leser av at trykket i en tett flaske er 98 kPa ved 0 °C og 131 kPa ved 100 °C.\na) Finn det absolutte nullpunktet ut fra de to målingene.\nb) Usikkerheten i hvert trykk er 1 kPa. Hvor mye kan svaret i a endre seg?\nc) Hvorfor blir usikkerheten så stor, selv om målingene er ganske gode?", svar: "a) Stigning 0,33 kPa/°C. $\\frac{98}{0{,}33} = 297$, altså −297 °C.\nb) Brattest: $\\frac{97}{0{,}35} = 277$. Slakest: $\\frac{99}{0{,}31} = 319$. Fra −277 til −319 °C, altså $-297 \\pm 21$ °C. Den riktige verdien ligger såvidt utenfor, så det kan også være en systematisk feil, for eksempel at lufta i slangen til måleren ikke ble varmet.\nc) Vi forlenger linja nesten tre ganger så langt som måleområdet. En liten feil i stigningstallet blir stor når man går langt." },
    { grad: 5, sp: "«Temperatur er bare et mål på hvor fort partiklene går.» Vurder påstanden. Bruk en blanding av hydrogen og nitrogen med samme temperatur som eksempel, og ta med at en ting kan flytte seg uten å bli varmere.", svar: "Ikke farten, men *bevegelsesenergien* i snitt er lik når temperaturen er lik. I blandingen går hydrogen nesten fire ganger så fort som nitrogen, og temperaturen er likevel den samme.\nBare den uordnede bevegelsen teller. En ball som kastes, har fått større fart på alle partiklene, men i samme retning. Den er ikke blitt varmere av den grunn.\nPåstanden er en grei huskeregel for ett bestemt stoff, men gal som definisjon." }
  ] },
  { navn: "Varme", ferd: ["fy1-varme"], antall: [1, 1, 1, 1, 1], inn: [
    `En varm julidag er sanda på stranda så varm at du må løpe over den. Vannet to meter unna er iskaldt. Sola har skint like lenge på begge. Hvordan kan de være så ulike?

### Varmekapasitet

Noen stoffer må ha mye energi for å bli én grad varmere, andre nesten ingen ting. **Spesifikk varmekapasitet** $c$ er varmen som trengs for å varme 1 kg med 1 K.`,
    { tab: [["Stoff", "$c$ i J/(kg·K)"], ["vann", "4180"], ["is", "2100"], ["aluminium", "900"], ["sand og stein, omtrent", "800"], ["jern og stål", "450"], ["kobber", "390"]], t: "Vann skiller seg ut. Derfor varmes havet langsomt om våren og kjøles langsomt om høsten, og derfor har kysten milde vintre." },
    `Dobbelt så mye masse trenger dobbelt så mye varme. Dobbelt så stor temperaturendring gjør også det. Derfor ganger vi:`,
    { regel: "$$Q = c \\cdot m \\cdot \\Delta T$$\n\nder $\\Delta T = T_{\\text{slutt}} - T_{\\text{start}}$. Er $Q$ negativ, har stoffet *avgitt* varme.", navn: "Oppvarming" },
    `### Når temperaturen står stille

Varm opp is fra fryseren med jevn effekt og følg med på termometeret. Det stiger til 0 °C. Så stopper det. Du fortsetter å varme, og ingenting skjer med temperaturen.`,
    { f: smeltekurve(), t: "Varmen som må til for å gjøre 1,0 kg is på −20 °C om til damp. Nesten tre firedeler går med på det siste vannrette stykket." },
    `Energien forsvinner ikke. Den brukes til å løsne partiklene fra hverandre, ikke til å få dem til å bevege seg fortere. *Den indre energien øker, men temperaturen gjør det ikke.* Varmen som trengs per kilogram, kaller vi **spesifikk smeltevarme** og **spesifikk fordampningsvarme**, begge med symbolet $l$:

$$Q = l \\cdot m$$

For vann er de 334 kJ/kg og 2,26 MJ/kg. Å koke bort vannet krever altså over fem ganger så mye som å varme det fra 0 til 100 °C. Går det andre veien, og dampen blir til vann, kommer den samme energien ut igjen. Det er derfor damp er så farlig: 5 g vann på 100 °C gir huden 1,4 kJ når det kjøles til 35 °C. 5 g damp gir 12,7 kJ.

Kroppen din bruker det samme trikset den gode veien. For hvert gram svette som fordamper fra huden, går over 2 kJ ut av deg.

### Blanding

Legger du noe varmt i noe kaldt og passer på at ingen varme slipper ut, må energien stemme:

$$\\text{avgitt varme} = \\text{mottatt varme}$$`,
    { eks: "Et jernlodd på 0,50 kg tas fra kokende vann (100 °C) og legges i 1,0 kg vann på 15 °C. Hva blir sluttemperaturen?", navn: "Varmt møter kaldt", los: [
      "**Ukjent:** sluttemperaturen $T$, som er den samme for begge.",
      "**Avgitt:** $450 \\cdot 0{,}50 \\cdot (100 - T) = 225(100 - T)$.",
      "**Mottatt:** $4180 \\cdot 1{,}0 \\cdot (T - 15)$.",
      "**Lik hverandre:** $22\\,500 - 225T = 4180T - 62\\,700$, så $T = \\frac{85\\,200}{4405} = 19{,}3$.",
      "**Rimelig?** Sluttemperaturen må ligge mellom 15 og 100. At den er så nær 15, stemmer med at vannet har dobbelt så stor masse og ni ganger så stor varmekapasitet. Svaret er 19 °C."] },
    `Snur vi på dette, kan vi *finne* varmekapasiteten til et ukjent metall.`,
    { f: kaloribilde(), t: "Isoporkoppen slipper lite varme gjennom og har nesten ingen masse selv." },
    { gjor: "**Utstyr:** et metallodd på omtrent 200 g i tynn snor, kokeplate og kjele, isoporkopp med lokk, termometer som viser tidels grader, vekt, klokke.\n\n**Slik gjør dere (på skolen, med lærer):**\n\n1. Vei loddet. La det henge i kokende vann i fem minutter.\n2. Vei opp 250 g kaldt vann i koppen. Mål temperaturen hvert 20. sekund i ett minutt.\n3. Løft loddet ut, rist av vannet, og senk det ned i koppen. Så raskt som mulig, men rolig.\n4. Rør forsiktig, og mål hvert 10. sekund til toppen er nådd, så hvert 40. sekund til det er gått fem minutter.\n5. Tegn temperaturen mot tida.\n\n**Risiko:** kokende vann og varmt metall. Bruk briller og grillhanske eller tang, og ha kjelen innerst på bordet. Brannskade: kjøl med lunkent rennende vann i 20 minutter.", navn: "Forsøk: varmekapasiteten til et metall" },
    `I en måleserie med 0,200 kg aluminium steg vannet fra 18,6 °C, og den høyeste temperaturen vi målte, var 30,1 °C. Bruker vi den, får vi

$$c = \\frac{4180 \\cdot 0{,}250 \\cdot (30{,}1 - 18{,}6)}{0{,}200 \\cdot (99{,}5 - 30{,}1)} = 866\\text{ J/(kg·K)}$$

Tabellen sier 900. Vi er for lave. Men grafen viser hvorfor.`,
    { f: kalorigraf(), t: "Måleserie laget for boka: 0,200 kg aluminium på 99,5 °C i 0,250 kg vann." },
    `Koppen mistet varme hele tida, også *mens* temperaturen steg. Etter toppen synker den 0,3 grader på 40 sekunder, så den var på vei ned allerede. Forlenger vi den synkende linja tilbake til det øyeblikket loddet ble sluppet, får vi temperaturen vi *ville* hatt hvis alt hadde skjedd på et blunk: 30,4 °C. Da blir

$$c = \\frac{4180 \\cdot 0{,}250 \\cdot 11{,}8}{0{,}200 \\cdot 69{,}1} = 892\\text{ J/(kg·K)}$$

Den største usikkerheten er temperaturøkningen, 11,8 ± 0,3 °C. Det er 2,5 %, og med de andre bidragene lander vi på 890 ± 30. Tabellverdien er innenfor. En *systematisk* feil ble funnet i grafen og rettet med en begrunnelse. Det er noe helt annet enn å pynte på tallene til de passer.`,
    { feil: "Å sette $\\Delta T = 30{,}4 - 18{,}6$ også for loddet.", rett: "De to har samme *slutt*temperatur, men ulik start. Loddet gikk fra 99,5 til 30,4." },
    `### Varme eller arbeid?

Gni hendene mot hverandre. De blir varme, men ingenting varmere har rørt dem. Du gjorde et *arbeid*. Den indre energien $U$ i noe kan altså øke på to måter:`,
    { regel: "**Termodynamikkens første lov:**\n\n$$\\Delta U = Q + W$$\n\n$Q$ er varmen som tilføres, og $W$ er arbeidet som gjøres *på* systemet. Avgir systemet varme, eller gjør det arbeid selv, er tallet negativt.", navn: "Første lov, med tall" },
    `Loven er energibevaring skrevet for et system. Bruk den på et bremset hjul: Klossen gjør et arbeid på 43 MJ ($W = +43$ MJ). Samtidig avgir hjulet varme til lufta, og $Q$ er negativ. Når vi sier at bremsen «lager varme», er det altså upresist. Friksjonen gjør arbeid, hjulet blir varmt, og *så* går varmen ut i lufta.`
  ], oppg: [
    { grad: 2, sp: "Hvor mye varme trengs for å varme 150 kg vann i en varmtvannsbereder fra 8 °C til 70 °C? Hvor lang tid tar det med 2,0 kW?", svar: "$Q = 4180 \\cdot 150 \\cdot 62 = 38{,}9$ MJ $= 10{,}8$ kWh\n$t = \\frac{10{,}8}{2{,}0} = 5{,}4$ timer" },
    { grad: 3, sp: "Du har 0,25 kg brus på 20 °C og vil ha den ned i 5 °C med is på 0 °C.\na) Hvor mye is må smelte? (Regn brus som vann.)\nb) Hvor mye kaldt vann på 0 °C måtte du ha brukt i stedet?", svar: "a) Brusen avgir $4180 \\cdot 0{,}25 \\cdot 15 = 15{,}7$ kJ.\nHvert kilo is tar $334 + 4{,}18 \\cdot 5 = 355$ kJ (smelter og varmes til 5 °C).\n$m = \\frac{15{,}7}{355} = 0{,}044$ kg, altså 44 g.\nb) $\\frac{15{,}7}{20{,}9} = 0{,}75$ kg. 17 ganger så mye, og brusen blir til vann." },
    { grad: 4, sp: "Vinnufossen i Sunndal er omtrent 845 m høy fra topp til bunn. Anta at all stillingsenergien blir til indre energi i vannet.\na) Hvor mye varmere blir vannet nederst?\nb) Hvorfor spiller vannmengden ingen rolle?\nc) Gi to grunner til at målingen kan vise noe helt annet.", svar: "a) $mgh = cm\\Delta T$ gir $\\Delta T = \\frac{gh}{c} = \\frac{9{,}81 \\cdot 845}{4180} = 2{,}0$ °C\nb) Massen står på begge sider og faller bort.\nc) Vannet er spredt i dråper og utveksler varme med lufta hele veien. Noe fordamper, og det kjøler mye: Fordamper bare 0,4 % av vannet, er hele oppvarmingen borte. Fjellet det renner over, har også en egen temperatur." },
    { grad: 5, sp: "En gruppe får $c = 1240$ J/(kg·K) for et lodd de vet er av aluminium. De fulgte oppskriften, men glemte å riste av det kokende vannet før loddet ble senket ned. Regn ut hvor mye vann på 100 °C som må ha fulgt med for å forklare avviket, med tallene fra eksempelet i boka ellers. Er forklaringen rimelig? Foreslå hvordan de kan kontrollere den uten å gjøre hele forsøket på nytt.", svar: "Loddet avga i virkeligheten $900 \\cdot 0{,}200 \\cdot \\Delta T$, mens de tilskrev det $1240 \\cdot 0{,}200 \\cdot \\Delta T$. Forskjellen, $68\\Delta T$, kom fra vannet: $4180m = 68$, så $m = 16$ g.\nDet er omtrent en spiseskje. Litt mye for ett lodd, men mulig hvis snora og en krok tok med vann. Trolig er det ikke hele forklaringen.\nKontroll: Vei koppen etterpå. Den skal veie 16 g mer enn vann, kopp og lodd til sammen." }
  ] },
  { navn: "Test deg selv", km: "KM5125 KM5133", inn: [
    `Oppgaver om varme er energiregnskap i forkledning. Finn ut hvem som gir, hvem som får, og om noe slipper ut. Del opp i etapper hver gang noe smelter eller koker.

### Velg riktig`,
    { tab: [["Det skjer dette", "Bruk"], ["temperaturen endrer seg", "$Q = cm\\Delta T$"], ["noe smelter, størkner, koker eller kondenserer", "$Q = lm$"], ["varmt og kaldt blandes", "avgitt = mottatt"], ["noe varmes med strøm", "$\\eta Pt = Q$"], ["noe varmes av friksjon", "$Rs = cm\\Delta T$"], ["du trenger bevegelsesenergien til partiklene", "$\\frac{3}{2}kT$, i kelvin"]], t: "Bare i den siste linja må temperaturen være i kelvin. I de andre er det endringen som teller." },
    `### Vanlige feller

- **Glemt etappe.** Is på $-20$ °C skal først varmes, så smelte, og så varmes igjen, med *ulik* varmekapasitet.
- **Gram i en formel som vil ha kilogram.** Svaret blir tusen ganger for stort, og det ser du hvis du tenker på en vannkoker.
- **Fortegnsrot i blanding.** Skriv det varme som $T_{\\text{varm}} - T$ og det kalde som $T - T_{\\text{kald}}$. Da er begge positive.
- **Svar utenfor.** Sluttemperaturen skal ligge mellom de to du startet med, så lenge ingenting smelter eller fordamper.
- **«Kulden kommer inn.»** Det er varmen som går ut.`,
    { eks: "Hvor varmt blir et hjul på vei fra Riksgränsen til Narvik? Hvert hjul får 14,9 kW i 49 minutter. Regn med at det veier 400 kg (vårt anslag, vanlig for tunge godsvogner), at det starter på 5 °C, og at det avgir 60 W for hver grad det er varmere enn lufta.", navn: "Svaret på spørsmålet", los: [
      "**Uten kjøling:** $Q = 14\\,900 \\cdot 49 \\cdot 60\\text{ J} = 43{,}8\\text{ MJ}$, og $\\Delta T = \\frac{43{,}8 \\cdot 10^6}{450 \\cdot 400} = 243$. Hjulet ville endt på 248 °C.",
      "**Men det kjøles,** og mer jo varmere det er. Da er stigningen ikke konstant, og vi trenger metoden fra kapittel 5: små steg, der effekten ut regnes på nytt hver gang.",
      { t: "**Programmet** har den samme løkka som før. Temperaturen har tatt plassen til farten, og effekten har tatt plassen til kraften:", f: kode(`m = 400
c = 450
P = 14900
T = 5.0
t = 0
dt = 10
while t < 49*60:
    ut = 60*(T - 5)
    T = T + (P - ut)/(c*m)*dt
    t = t + dt
print(round(T), "grader")`, `160 grader`) },
      "**Hvor ender det til slutt?** Når effekten ut er lik effekten inn: $60(T - 5) = 14\\,900$ gir $T = 253$ °C. Det tilsvarer grensefarten i kapittel 5.",
      "**Rimelig?** 160 °C er varmt nok til å steke en pizza, men langt fra å skade stål. Både massen og de 60 wattene per grad er våre egne anslag, så svaret er en størrelsesorden, ikke en fasit."] },
    `Figuren under viser begge beregningene. Legg merke til hvor fornuftig grensen på 250 °C er. Et *vanlig* hjul på vei ned en lang bakke når den ikke. Et hjul der bremsen sitter fast og presser dobbelt så hardt som den skal, passerer 250 grader etter drøyt en halvtime. Men hvordan måler man temperaturen på et hjul som farer forbi i 50 km/h? Det er spørsmålet i neste kapittel.`,
    { f: hjulkurve(), t: "Den vannrette linja er alarmgrensen som brukes ved svenske jernbaner for et hjul der bremsen har hengt seg opp. Vår modell gir et hjul som holder seg godt under." },
    `### To svar på samme spørsmål

*«Et stykke is på 0 °C ligger i et glass vann på 0 °C. Hva skjer? Har de samme energi?»*`,
    { les: "Middels svar", tekst: "Isen smelter etter hvert fordi vannet er varmere enn isen. De har samme temperatur, så de har like mye energi, men isen er fast stoff." },
    { les: "Godt svar", tekst: "Ingenting skjer hvis glasset er helt isolert. De har samme temperatur, så det går ingen varme mellom dem, og is og vann kan være i likevekt ved 0 °C. Men energien er ikke lik. Hvert kilo vann har 334 kJ mer indre energi enn hvert kilo is, for det var det som måtte til for å løsne partiklene fra hverandre. Den bevegelsesenergien partiklene har i snitt, er den samme. Det er energien i bindingene som er ulik. Står glasset på et bord i et varmt rom, kommer det varme inn utenfra, og da smelter isen. Temperaturen holder seg på 0 °C til den siste isen er borte." },
    "Middelssvaret motsier seg selv: Først er vannet varmere, så har de samme temperatur. Det gode svaret skiller mellom temperatur og indre energi, og sier hva som skjer *med* og *uten* varme utenfra.",
    { les: "Togets regnskap, etter kapittel 8", tekst: `**Løst:** Hvor varmen blir av. Hvert hjul får 12 kWh, blir rundt 160 °C varmt i vår modell, og resten går ut i fjellufta underveis.

**Sikkert:** På bunnen er alt like varmt som lufta igjen etter noen timer. 6600 kWh er spredt så tynt at ingen kan bruke dem.

**Mangler:** Hvordan man måler på et hjul i fart. Og hva som skjer med varmen når den forlater hjulet, også der det ikke er luft.` }
  ], oppg: [
    { grad: 2, sp: "En syklist på til sammen 90 kg bremser fra 30 km/h til 0. All energien går til to bremseskiver av stål på 0,10 kg hver. Hvor mye varmere blir de?", svar: "$E_k = \\frac{1}{2} \\cdot 90 \\cdot 8{,}33^2 = 3{,}1$ kJ\n$\\Delta T = \\frac{3125}{450 \\cdot 0{,}20} = 35$ °C" },
    { grad: 3, sp: "En smed har et emne av jern på 1,2 kg og 850 °C og senker det i 6,0 kg olje på 25 °C ($c = 1970$ J/(kg·K)).\na) Hva blir sluttemperaturen?\nb) Oljen kan ta fyr over 200 °C. Hvorfor kan det likevel brenne?", svar: "a) $T = \\frac{540 \\cdot 850 + 11\\,820 \\cdot 25}{540 + 11\\,820} = 61$ °C\nb) 61 °C er gjennomsnittet etter at alt er blandet. Oljen *inntil* jernet er mye varmere i de første sekundene. Derfor må emnet helt under med en gang, og lokk skal være klart." },
    { grad: 4, sp: "I en modell for toghjulet er temperaturen etter lang tid $T_{\\text{luft}} + \\frac{P}{k}$, der $k$ er watt per grad. Forklar hvorfor massen til hjulet ikke er med. Hva har massen å si, og hvilken betydning har det for en kort, bratt bakke sammenlignet med en lang og slak?", svar: "Etter lang tid er temperaturen konstant, og da er effekt inn lik effekt ut. Hjulet lagrer ikke mer, og massen spiller ingen rolle.\nMassen bestemmer hvor *lang tid* det tar å komme dit. I en kort bakke rekker et tungt hjul ikke å bli varmt, og da er stor masse en fordel. I en lang bakke er det kjølingen som teller." },
    { grad: 5, sp: "En vanlig husvegg har isolasjon. Lag en modell for temperaturen i et hus som mister strømmen en kald kveld, etter mønster av programmet for hjulet. Hvilke størrelser må du kjenne, og hvordan kan hver av dem anslås eller måles? Hvilke forenklinger gjør du? Hva sier modellen om forskjellen på et trehus og et murhus?", svar: "Sett $P$ til null eller til varmen fra folk og lys. Da er $T_{\\text{ny}} = T - \\frac{k(T - T_{\\text{ute}})}{cm}\\Delta t$.\n$k$: watt per grad. Kan finnes av strømforbruket en kald dag når temperaturen er jevn.\n$cm$: varmen huset lagrer per grad. Anslås av massen til vegger, gulv og innbo, eller måles ved å slå av varmen en time og se hvor fort det synker.\nForenklinger: samme temperatur overalt, ingen sol, konstant ute, ingen vind.\nMur har mye større masse. Huset kjøles langsommere, men trenger også mer tid og energi for å bli varmt igjen." }
  ] }
  ],
  sam: ["Temperatur er et mål på den gjennomsnittlige bevegelsesenergien til partiklene. $T = t + 273{,}15$.", "Varme er energi på vei fra varmt til kaldt. Den går ved ledning, strømning og stråling.", "$Q = cm\\Delta T$ når temperaturen endrer seg, $Q = lm$ når noe smelter eller koker.", "I en blanding uten tap er avgitt varme lik mottatt varme.", "Et varmetap underveis kan rettes ved å forlenge grafen tilbake til starten.", "Første lov: $\\Delta U = Q + W$. Den indre energien kan øke både av varme og av arbeid."],
  samf: samfig8() }
]];
}
