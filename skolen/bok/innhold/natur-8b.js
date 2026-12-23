/* Naturfag 8, kapittel 2: stoffene rundt oss. Prøvene tas torsdag 15. oktober 2026 og undersøkes hos konservatoren.
   Klumpen: 189 g, 70 cm³, tetthet 2,7. Røntgen (XRF): 95 % kalsium, 4 % jern, 1 % annet av det apparatet kan se. Karbon, oksygen og hydrogen ser det ikke. */
{
const { S, SJO, DYP, BLEK, RUST, KALK, GUL, GRONN, ROD, BLA, GRA, BUNN, KULL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, vrakplan, nummer, skrog } = BOKER["natur-8"].v;

/* ---------- Tetthet ---------- */
const terning3 = (x, y, a, f) => P(`M${x} ${y}l${a * .32} ${-a * .26}h${a}l${-a * .32} ${a * .26}Z`, f, 2) + P(`M${x + a} ${y}l${a * .32} ${-a * .26}v${a}l${-a * .32} ${a * .26}Z`, f, 2) + P(`M${x + a} ${y}l${a * .32} ${-a * .26}v${a}l${-a * .32} ${a * .26}Z`, "#00000026", 0) + R(x, y, a, a, f, 0, 2);
const like = () => fig(650, 206, [["stearin", "0,9 g", "#f6efd9"], ["is", "0,92 g", "#dff0f8"], ["saltvann", "1,03 g", "#9cc7dc"], ["kalkstein", "2,7 g", "#d8d3c4"], ["jern", "7,9 g", "#7d858d"], ["bly", "11,3 g", "#565b66"]].map(([n, m, f], i) => { const x = 14 + i * 108; return terning3(x, 60, 62, f) + TX(x + 40, 152, n, { s: 18 }) + TX(x + 40, 178, m, { s: 18, v: 500 }); }).join("") + TX(325, 26, "1 cm³ av hvert stoff", { s: 19 }), "Seks like store terninger på én kubikkcentimeter. Stearin veier 0,9 gram, is 0,92, saltvann 1,03, kalkstein 2,7, jern 7,9 og bly 11,3 gram", 620);
const sylinder = (x, nivaa, ting) => { const Y = v => 220 - v * 1.7; return P(`M${x - 36} ${Y(nivaa)}H${x + 36}V222H${x - 36}Z`, "#a9d2e6", 0) + (ting || "") + strek(`M${x - 36} 26V222H${x + 36}V26`, S, 2.6) + R(x - 50, 222, 100, 9, "#dfe5ea", 3, 2) + seri(11, i => strek(`M${x - 36} ${Y(i * 10)}h${i % 5 ? 10 : 18}`, S, 1.6)) + [0, 50, 100].map(v => TX(x - 44, Y(v) + 6, v, { s: 16, a: "end", v: 500 })).join("") + strek(`M${x - 36} ${Y(nivaa)}H${x + 36}`, BLA, 2.4); };
const fortrenge = () => fig(560, 246, sylinder(110, 40) + sylinder(330, 60, G(330, 198, 1, P("M-20 18C-28 2 -16 -14 -2 -15C16 -18 26 -4 21 10C17 20 -10 26 -20 18Z", KALK, 2)) + strek("M330 183V8", S, 1.4)) + TX(156, 158, "40 mL", { s: 18, a: "start", f: BLA }) + TX(376, 124, "60 mL", { s: 18, a: "start", f: BLA }) + pil(212, 130, 252, 130, S, 3) + TX(456, 174, "Steinen tar\nplassen til\n20 mL = 20 cm³", { s: 17, v: 500 }), "To målesylindre. Før viser den 40 milliliter. Når steinen er senket ned, viser den 60 milliliter. Steinen har volumet 20 kubikkcentimeter", 520);
const kaldtverk = () => fig(640, 216, R(0, 78, 640, 138, "#9cc7dc", 0, 0) + G(120, 160, 1, terning3(-44, -26, 74, "#7d858d")) + pil(128, 190, 128, 212, "#fff", 3) + TX(128, 30, "massiv kloss\n1000 kg stål", { s: 18 }) + G(440, 104, 1, P("M-150 -34H150L118 38H-118Z", "#fff") + P("M-150 -34H150L118 38H-118Z", "none", 6, "#5b636b") + TX(0, 8, "luft", { s: 19, v: 500 })) + strek("M0 78H285M588 78H640", BLA, 2.6) + TX(440, 30, "skrog\n1000 kg stål", { s: 18 }) + R(0, 78, 640, 138, "none", 0, 2) + TX(440, 184, "samme masse, mye større volum", { s: 17, v: 500 }), "En massiv stålkloss synker. Den samme mengden stål formet som et åpent skrog flyter, fordi skroget også rommer luft", 600);
const lagdeling = () => { const d = diagram({ b: 330, h: 330, x: [5, 13, 2], y: [0, 40, 10], ned: true, xn: "temperatur (°C)", yn: "dybde (m)", serier: [{ p: [[11.6, 0], [11.4, 6], [10.6, 11], [8.6, 16], [7.8, 22], [7.4, 30], [7.2, 38]], f: ROD, punkt: false }], alt: "Temperaturen synker fra 11,6 grader på overflaten til 7,2 grader på 38 meter", maks: 300 }), e = diagram({ b: 330, h: 330, x: [28, 36, 2], y: [0, 40, 10], ned: true, xn: "salt (g per kg vann)", yn: "dybde (m)", serier: [{ p: [[29.4, 0], [29.7, 6], [31, 11], [32.9, 16], [33.4, 22], [33.7, 30], [33.9, 38]], f: BLA, punkt: false }], alt: "Saltinnholdet øker fra 29,4 gram per kilogram på overflaten til 33,9 på 38 meter", maks: 300 }); return { rad: [{ f: d, t: "Varmt øverst, kaldt nederst" }, { f: e, t: "Lite salt øverst, mest nederst" }], t: "Målt av en sonde på ROV-en på vei ned. På sommeren og høsten ligger det lette vannet som et lokk over det tunge." }; };

/* ---------- Atomet i skala, gullfolien ---------- */
const stadion = () => fig(640, 318, R(0, 0, 640, 318, "#eef1ee", 6, 0) + E(320, 150, 296, 134, "#d5d9dd") + E(320, 150, 226, 92, "#fff", 1.8) + R(170, 88, 300, 124, "#8fbe86", 4, 2, "#fff") + strek("M320 88V212", "#fff", 2.4) + E(320, 150, 30, 26, "none", 2.4, "#fff") + C(320, 150, 3.4, ROD, 0) + pil(382, 60, 326, 144, S, 2.2) + TX(388, 54, "kjernen: en ert", { s: 18, a: "start", halo: "#fff" }) + [[62, 96], [120, 236], [330, 30], [566, 110], [520, 236], [246, 262]].map(([x, y]) => C(x, y, 5, BLA, 1.4)).join("") + TX(320, 308, "elektronene: oppe på tribunen", { s: 18 }), "En fotballstadion sett ovenfra. Atomkjernen er en ert på midtmerket. Elektronene er på tribunen", 600);
const gullfolie = () => fig(640, 250, R(8, 96, 86, 56, "#5b636b", 6) + TX(51, 82, "alfapartikler", { s: 17 }) + R(94, 116, 12, 16, "#5b636b", 0) + R(330, 26, 9, 200, "#e8b83f", 2) + TX(334, 246, "gullfolie", { s: 17 }) + [[104], [124], [144]].map(([y]) => pil(110, y, 610, y, "#a13f7a", 2.6)).join("") + pil(110, 114, 334, 114, "#a13f7a", 2.6) + pil(338, 112, 560, 34, "#a13f7a", 2.6) + pil(330, 134, 166, 214, ROD, 3.4) + TX(168, 238, "noen få sprang tilbake", { s: 17, f: ROD }) + TX(546, 176, "de fleste gikk\nrett gjennom", { s: 17 }) + TX(560, 22, "noen bøyde av", { s: 17 }), "Alfapartikler skytes mot en tynn gullfolie. De fleste går rett gjennom, noen bøyer av, og noen få spretter tilbake", 600);

BOKER["natur-8"].mer = [...(BOKER["natur-8"].mer || []), () => [
/* ==================== 2 STOFFENE RUNDT OSS ==================== */
{ navn: "Stoffene rundt oss", f: vrakplan(2, { garn: true }),
  laer: ["regne ut massetetthet og bruke den til å kjenne igjen et stoff", "skille mellom rene stoffer og blandinger, og velge en metode for å skille dem", "forklare hvordan et atom er bygd, og hva modellene viser og ikke viser", "lese egenskapene til et grunnstoff ut av plassen i periodesystemet", "forklare hvorfor atomer binder seg sammen, og hva bindingen gjør med stoffet"],
  inn: [
    `Torsdag 15. oktober får Solveig lov til å ta en prøve. Museet har gitt tillatelse til én bit, og bare av det som ligger løst på bunnen. Henrik styrer gripearmen på ROV-en. Den lukker seg rundt en hvit klump på størrelse med en knyttneve, 38 meter under dem.

Klumpene ligger i en vifte ut fra åpningen i forskipet. De er merket med 2 på kartet. Oppe i dagslyset er klumpen hvit og hard utenpå, med små kalkrør fra ormer som har satt seg fast. Den lukter tang og gjørme.

«Stearin,» sier Kasper. «Det sto jo *lys til gruberne* i papirene. Seksti tonn stearinlys som har smeltet sammen.»

Det er en fin hypotese, for den kan testes. Og den første testen krever ikke annet enn en vekt og en bøtte vann.`
  ],
  del: [
  { navn: "Massetetthet", ferd: ["nf8-tetthet"], antall: [1, 1, 1, 2, 1], inn: [
    `Jern er tyngre enn tre, sier vi. Men en jernspiker er mye lettere enn en stokk. Det vi mener, er at jern er tyngre når vi sammenligner *like store biter*. Hvor mye stoff som er pakket inn i hver kubikkcentimeter, kalles **massetetthet**, eller bare tetthet.`,
    { f: like(), stor: true },
    { regel: "$$\\text{massetetthet}=\\frac{\\text{masse}}{\\text{volum}}$$\n\n$$\\rho=\\frac{m}{V}$$\n\nTegnet $\\rho$ er den greske bokstaven rho. Enheten er g/cm³ eller kg/m³.\n\nVann har massetettheten 1 g/cm³ = 1000 kg/m³ = 1 kg/L.", navn: "Massetetthet" },
    `**Massen** er hvor mye stoff det er i tingen. Den måler du med vekt. **Volumet** er hvor stor plass tingen tar. En rett kloss kan du måle med linjal. En klump med rare former senker du i vann. Den skyver unna like mye vann som sitt eget volum, og da stiger vannet.`,
    { f: fortrenge() },
    { eks: "Klumpen fra vraket veier 189 g. Når den senkes helt ned i vann, stiger vannet med 70 mL. Kan den være stearin?", los: ["**Volumet:** 70 mL er det samme som 70 cm³.", "**Massetettheten:** 189 g : 70 cm³ = 2,7 g/cm³.", "**Sammenlign:** Stearin har massetettheten 0,9 g/cm³. Kalkstein har 2,7.", "**Konklusjon:** Klumpen er tre ganger så tett som stearin. Dessuten ville stearin ha flytt opp fra vraket for hundre år siden. Kaspers hypotese kan forkastes."] },
    `Massetettheten er en egenskap ved *stoffet*, ikke ved tingen. Deler du klumpen i to, har begge halvdelene fortsatt 2,7 g/cm³. Derfor kan den brukes til å kjenne igjen stoffer. Men flere stoffer kan ha samme massetetthet. Aluminium har også 2,7. Testen kan stryke forslag, men sjelden bevise ett.

### Flyte eller synke

En ting synker når massetettheten er større enn i væska rundt, og flyter når den er mindre. Er den like stor, blir tingen svevende der den er.

Hvorfor flyter da et skip av stål? Fordi det ikke er en massiv blokk. Skroget rommer mest luft, og det er massetettheten til *hele skipet, med lufta i*, som teller.`,
    { f: kaldtverk(), t: "Klossen fortrenger 1000 kg stål : 7900 kg/m³ = 0,13 m³ vann. Skroget kan skyve unna mye mer." },
    `Det er dette som skjedde med «Hauktind». Da vann strømmet inn og tok plassen til lufta, økte massen mens volumet av skipet var det samme. Massetettheten steg, sakte først. I det øyeblikket den passerte sjøvannets 1,03 g/cm³, var skipet tapt.`,
    { eks: "En lekter er 20 m lang, 5 m bred og 2 m høy, som en eske uten lokk. Den veier 120 tonn. Hvor stor massetetthet har den, og hvor dypt stikker den i ferskvann?", los: ["**Volumet:** 20 m · 5 m · 2 m = 200 m³.", "**Massetettheten:** 120 000 kg : 200 m³ = 600 kg/m³. Det er mindre enn 1000, så den flyter.", "**Hvor dypt?** Den synker til den har skjøvet unna like mange kilogram vann som den selv veier. 120 000 kg vann er 120 m³.", "**Dybden:** Bunnen er 20 m · 5 m = 100 m². Da stikker den 120 m³ : 100 m² = 1,2 m ned. Det er igjen 0,8 m opp til kanten."] },
    `### Tettheten til sjøvann

Varmt vann er litt mindre tett enn kaldt, for partiklene beveger seg mer og tar større plass. Salt vann er tettere enn ferskt, for det ligger mer masse i hver liter. I en fjord legger vannet seg derfor i lag.`,
    lagdeling(),
    `Laget der alt endrer seg fort, her mellom 10 og 20 meter, kalles **sprangsjiktet**. Oksygen fra overflaten kommer dårlig gjennom, og lyd fra et ekkolodd bøyes av. Vannet rundt vraket er kaldt og temmelig likt hele året.

Is er et unntak det er verdt å stoppe ved. De fleste stoffer er tettest når de er faste. Vann er tettest ved 4 °C, og is har bare 0,92 g/cm³. Derfor legger isen seg øverst. Ellers ville innsjøer frosset fra bunnen, og fisken hadde ikke hatt noe sted å være.`,
    { gjor: "**Du trenger:** digital kjøkkenvekt, glass med vann, sytråd og ting som synker (stein, nøkkel, mynter, skrue).\n\n1. Vei tingen. Skriv ned massen.\n2. Sett glasset med vann på vekta, og null den.\n3. Heng tingen i tråden og senk den *helt under vann*, uten at den rører bunnen eller kanten. Les av.\n4. Tallet på vekta i gram er volumet i cm³.\n5. Del massen på volumet. Sammenlign med tabeller.\n\n**Hvorfor virker det?** Vannet løfter på tingen. Like mye dytter tingen tilbake på vannet, og det merker vekta. Løftet er like stort som tyngden av vannet som blir skjøvet unna, og 1 cm³ vann veier 1 g.\n\n**Sikkerhet:** Hold vekta tørr. Tørk opp søl.", navn: "Forsøk: Finn volumet med ei kjøkkenvekt" },
    { feil: "«Et tungt skip synker, og en lett stein flyter.»", rett: "Det er ikke massen som avgjør, men massetettheten. En stein på 5 g synker, og et skip på 50 000 tonn flyter." }
  ], oppg: [
    { grad: 1, sp: "En kloss veier 54 g og har volumet 20 cm³. Hva er massetettheten? Hvilket metall fra teksten kan det være?", svar: "54 g : 20 cm³ = 2,7 g/cm³. Det kan være aluminium." },
    { grad: 2, sp: "En skrue veier 23,7 g. Vannet i en målesylinder stiger fra 50 mL til 53 mL når skruen senkes ned. Finn massetettheten.", svar: "Volumet er 3 cm³. 23,7 g : 3 cm³ = 7,9 g/cm³. Skruen er sannsynligvis av jern eller stål." },
    { grad: 3, sp: "Isfjell har massetettheten 0,92 g/cm³, og sjøvann har 1,03 g/cm³. Omtrent hvor stor del av isfjellet er under vann? Forklar tankegangen.", svar: "Isfjellet må skyve unna like stor masse vann som det selv veier. 0,92 : 1,03 = 0,89. Omtrent 89 %, altså nesten ni tideler, er under vann." },
    { grad: 4, sp: "Hvor mye veier 1 L kvikksølv når massetettheten er 13,6 g/cm³? Ville en jernspiker flyte eller synke i det?", svar: "1 L = 1000 cm³. 13,6 g · 1000 = 13 600 g = 13,6 kg. Jern har 7,9 g/cm³, som er mindre enn 13,6, så spikeren flyter." },
    { grad: 5, sp: "Et jernfat fra lasten er fylt og veier 115 kg. Volumet utvendig er 80 L.\n\na) Flyter det i sjøvann?\n\nb) Et tomt fat veier 15 kg og er tett. Flyter det?\n\nc) Hva kan du si om massetettheten til innholdet, hvis fatet rommer 78 L?", svar: "a) 115 kg : 80 L = 1,44 kg/L. Det er mer enn 1,03, så det synker. b) 15 kg : 80 L = 0,19 kg/L. Det flyter. c) Innholdet veier 100 kg, og 100 kg : 78 L = 1,28 kg/L. Består innholdet av klumper med luft imellom, er selve stoffet tettere enn det." },
    { grad: 5, sp: "En ubåt ligger stille i sprangsjiktet og synker ikke videre, selv om motorene er av. Forklar hvordan det kan gå til.", svar: "Vannet under sprangsjiktet er tettere enn vannet over. En ubåt med massetetthet midt imellom synker gjennom det lette vannet, men flyter oppå det tunge. Den blir liggende i laget der massetettheten er lik dens egen." }
  ] },

  { navn: "Rene stoffer og blandinger", ferd: ["nf8-blandinger"], antall: [1, 2, 1, 1, 1], inn: [
    `Priya har fylt en flaske med sjøvann ved siden av vraket. Vannet er klart som i springen. Likevel er det minst seksti ulike grunnstoffer i det, de fleste i så små mengder at de knapt lar seg måle.

Et **rent stoff** består av bare én slags partikler. Rent vann er bare vannmolekyler, uansett hvor det kommer fra. Det har faste egenskaper: smeltepunkt 0 °C, kokepunkt 100 °C og massetetthet 1,00 g/cm³. En **blanding** har flere stoffer om hverandre, og egenskapene kommer an på hvor mye det er av hvert. Sjøvann fryser ved omtrent −1,9 °C, men brakkvann fryser nærmere null.`,
    { f: F.bilde("rentstoff", { navn: true, anim: false }), t: "Et grunnstoff har én slags atomer. En kjemisk forbindelse har flere slags, bundet i et fast mønster. Begge er rene stoffer." },
    `«Rent» betyr altså noe annet i kjemien enn i reklamen. Rent kildevann er en blanding. Koksalt er et rent stoff, selv om det er laget i en fabrikk.

En blanding er **homogen** når den er lik overalt, som luft og saltvann. Den er **heterogen** når du kan se eller finne ulike deler, som sand i vann, granitt eller melk under mikroskop.

### Når salt løser seg

Saltet i sjøen er ikke borte, og det har ikke smeltet. Vannmolekylene river løs partiklene i saltkrystallen, én etter én, og omringer dem. Til slutt er de så godt fordelt at ingen kan se dem. En slik homogen blanding kalles en **løsning**. Vannet er **løsemiddelet**, og saltet er stoffet som er løst.`,
    { f: F.bilde("losning", { navn: true, anim: false }) },
    `Tre ting får det til å gå fortere. Rører du, kommer det friskt vann til krystallen. I varmt vann beveger partiklene seg raskere og slår løs flere. Og finmalt salt har større overflate der vannet kommer til.

Men det finnes en grense. Når vannet ikke kan løse mer, er løsningen **mettet**, og resten blir liggende på bunnen. Ved 20 °C kan en liter vann løse omtrent 360 g koksalt.`,
    { regel: "**Konsentrasjonen** sier hvor mye det er av stoffet i hver liter løsning.\n\n$$\\text{konsentrasjon}=\\frac{\\text{masse løst stoff}}{\\text{volum løsning}}$$\n\n$$c=\\frac{m}{V}$$\n\nEnheten er ofte g/L.", navn: "Konsentrasjon" },
    { eks: "Elevene damper inn 250 mL sjøvann fra vraket. Skåla veier 62,3 g tom og 70,9 g med tørt salt. Hva er konsentrasjonen?", los: ["**Massen av saltet:** 70,9 g − 62,3 g = 8,6 g.", "**Volumet:** 250 mL = 0,25 L.", "**Konsentrasjonen:** 8,6 g : 0,25 L = 34,4 g/L.", "**Rimelig?** Sjøvann langt fra land har omtrent 35 g per liter. Det stemmer godt med at vannet på 38 meter er lite blandet med elvevann."] },
    `### Å skille stoffer

I en blanding er stoffene ikke bundet til hverandre. Derfor kan de skilles igjen. Trikset er alltid det samme: Finn en egenskap som er *ulik* for stoffene.`,
    { tab: [["Metode", "Ulik egenskap", "Eksempel"], ["Filtrering", "Størrelsen på bitene", "Sand fra vann"], ["Inndamping", "Kokepunkt, der det faste blir igjen", "Salt fra sjøvann"], ["Destillasjon", "Kokepunkt, der dampen samles opp", "Rent vann fra sjøvann"], ["Skilletrakt", "Massetetthet, i væsker som ikke blander seg", "Olje fra vann"], ["Magnet", "Magnetisme", "Jernspon fra sand"], ["Kromatografi", "Hvor godt stoffene fester seg til papir", "Farger i tusj"]] },
    { f: F.bilde("filtrering", { navn: true, anim: false, maks: 300 }), t: "Saltet går gjennom filteret. Partiklene er altfor små til å bli stoppet." },
    { f: F.bilde("destillasjon", { navn: true, anim: false, maks: 350 }), t: "Vannet koker, stiger, kjøles ned og drypper. Saltet blir igjen i kolben." },
    `På skip blir ferskvann laget av sjøvann på nettopp denne måten, eller ved å presse vannet gjennom en hinne med porer så små at saltet blir igjen.`,
    { eks: "Fra bunnen ved siden av skroget kommer det en prøve med sand, salt og rustflak med litt jern i. Hvordan kan de tre skilles?", los: ["**Tørk prøven, og bruk en magnet.** Jernet og en del av rusten følger magneten.", "**Ha i vann og rør.** Saltet løser seg. Sanden gjør det ikke.", "**Filtrer.** Sanden blir igjen i filteret. Skyll den med litt rent vann.", "**Damp inn filtratet.** Vannet forsvinner, og saltet er igjen.", "**Rekkefølgen:** Magneten virker best på tørr prøve. Vannet må komme før filteret, ellers er det ingenting å filtrere."] },
    { gjor: "**Du trenger:** kaffefilter, svart eller brun vannløselig tusj, glass, vann og blyant.\n\n1. Klipp en strimmel av filteret. Tegn en strek med *blyant* 2 cm fra den ene enden, og sett en tydelig prikk med tusj på streken.\n2. Heng strimmelen i et glass med 1 cm vann. Prikken skal være *over* vannet.\n3. Vent til vannet nesten er på toppen. Ta opp, merk hvor langt vannet kom, og la det tørke.\n4. Prøv flere merker av samme farge.\n\n**Det du ser:** Den svarte prikken deler seg i flere farger. Stoffene som fester seg dårligst til papiret, følger vannet lengst.\n\n**Hvorfor blyant?** Blyantstreken er grafitt, som ikke løser seg. En tusjstrek ville blitt med på turen.", navn: "Forsøk: Hva er svart laget av?", f: F.bilde("kromatografi", { navn: ["papir", "front", "farger", "start"], anim: false }), bred: true }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på en homogen og en heterogen blanding? Gi ett eksempel på hver, som ikke står i teksten.", svar: "Homogen: lik overalt, for eksempel saft og vann eller messing. Heterogen: du kan finne ulike deler, for eksempel grønnsakssuppe eller betong." },
    { grad: 2, sp: "Hva er konsentrasjonen når 15 g salt er løst i 0,5 L løsning?", svar: "15 g : 0,5 L = 30 g/L" },
    { grad: 3, sp: "Hvor mye salt er det i 3 L sjøvann med konsentrasjonen 34 g/L? Og hvor mange liter må dampes inn for å få 1 kg salt?", svar: "3 L · 34 g/L = 102 g. 1000 g : 34 g/L = omtrent 29,4 L." },
    { grad: 4, sp: "Et tau fra vraket må ligge i ferskvann i mange måneder før det får tørke. Ellers sprekker fibrene når saltet i dem krystalliserer. Forklar hvorfor vannet må byttes flere ganger.", svar: "Saltet i tauet løser seg ut i vannet til konsentrasjonen er omtrent like stor inni og utenfor. Da stopper det. Med nytt, rent vann kan mer salt gå ut. Etter mange bytter er det nesten ikke salt igjen." },
    { grad: 4, sp: "En elev sier: «Vi filtrerte sjøvannet, og det ble helt klart. Altså er det rent.» Lag en test som viser om eleven har rett, og forklar hva som skjer på partikkelnivå.", svar: "Damp inn litt av filtratet i ei skål. Blir det igjen et hvitt belegg, var det løst salt i vannet. Ionene er tusenvis av ganger mindre enn porene i filterpapiret og går rett gjennom sammen med vannmolekylene. «Klart» betyr bare at bitene er for små til å spre lyset." },
    { grad: 5, sp: "Du får et glass med vann, matolje, sukker og sand. Lag en plan som gir deg alle fire stoffene hver for seg. Skriv hvilken egenskap du bruker i hvert trinn, og hvilket trinn som er vanskeligst.", svar: "For eksempel: 1) Hell av oljen, eller bruk skilletrakt (massetetthet, og olje blander seg ikke med vann). 2) Filtrer sukkervannet fra sanden (størrelse). 3) Destiller sukkervannet: Vannet samles opp, sukkeret blir igjen (kokepunkt). Vanskeligst er det siste trinnet, for sukkeret blir brunt og brytes ned hvis det blir for varmt. La det siste vannet fordampe sakte i lav varme." }
  ] },

  { navn: "Inni atomet", ferd: ["nf8-atomer"], km: "KM13862 KM13856", antall: [1, 2, 1, 1, 2], inn: [
    `Hvis du deler den hvite klumpen i to, og så i to igjen, hvor lenge kan du fortsette? Spørsmålet er 2400 år gammelt. Grekeren Demokrit mente at det måtte finnes en minste bit, og kalte den *atomos*, udelelig. Han hadde ingen bevis. Det tok over to tusen år å skaffe dem.

I dag vet vi at **atomer** finnes, at det er 118 kjente slag, og at de likevel *kan* deles.

### Delene

Et atom har en liten, tung **kjerne** i midten. Den består av **protoner**, som har positiv ladning, og **nøytroner**, som ikke har ladning. Rundt kjernen er det **elektroner** med negativ ladning. De er nesten 2000 ganger lettere enn protonene, og holdes på plass fordi positivt og negativt tiltrekker hverandre.`,
    { f: F.bilde("atomdeler", { navn: true, anim: false }), t: "Et karbonatom. Kjernen er tegnet altfor stor." },
    `Et vanlig atom er **nøytralt**. Det har like mange elektroner som protoner, og ladningene opphever hverandre.

Antallet protoner kalles **atomnummeret**, og det bestemmer hvilket grunnstoff det er. Har atomet 26 protoner, er det jern. Har det 27, er det kobolt. Unntak finnes ikke.

**Massetallet** er protonene og nøytronene til sammen. Atomer av samme grunnstoff kan ha ulikt antall nøytroner. De kalles **isotoper**. Karbon-12 har seks nøytroner, og karbon-14 har åtte. Begge er karbon og oppfører seg likt i kjemiske reaksjoner. Men karbon-14 er ustabilt og blir sakte borte. Derfor kan arkeologer bruke det til å datere tre og bein.`,
    { regel: "- **Atomnummer** = antall protoner\n- **Massetall** = protoner + nøytroner\n- I et nøytralt atom er antall elektroner = antall protoner.", navn: "Å telle delene" },
    { eks: "Jern-56 har atomnummer 26. Hvor mange protoner, nøytroner og elektroner har et nøytralt atom?", los: ["**Protoner:** like mange som atomnummeret, altså 26.", "**Nøytroner:** 56 − 26 = 30.", "**Elektroner:** Atomet er nøytralt, så det må være 26."] },
    `### Skallene

Elektronene er fordelt i **skall** utenfor kjernen. I det innerste er det plass til to. I det neste er det plass til åtte. For de første tjue grunnstoffene fylles skallene innenfra: 2, så 8, så 8 og så videre.`,
    { rad: [{ f: F.atom("C", { tall: true, b: 150, anim: false }), t: "Karbon: 6 elektroner" }, { f: F.atom("O", { tall: true, b: 150, anim: false }), t: "Oksygen: 8 elektroner" }, { f: F.atom("Na", { tall: true, b: 175, anim: false }), t: "Natrium: 11 elektroner" }, { f: F.atom("Ca", { tall: true, b: 200, anim: false }), t: "Kalsium: 20 elektroner" }] },
    `Det ytterste skallet er det viktigste i hele kjemien. Når atomer møtes, er det bare de ytterste elektronene som kommer i kontakt. De avgjør om noe skjer. Vi kommer tilbake til dem både i neste del og i den etter.

### Hvordan vet vi det?

Ingen har sett inn i et atom. Vi vet hvordan det er bygd, fordi forskere har skutt på det og sett hva som kom ut igjen.

Rundt 1910 skjøt Hans Geiger og Ernest Marsden små, positive alfapartikler mot en svært tynn gullfolie. De arbeidet for Ernest Rutherford i Manchester. Den gangen trodde de fleste at atomet var en jevn, positiv masse med elektronene strødd utover, som rosiner i en bolle. Da burde alle partiklene gå omtrent rett gjennom.`,
    { f: gullfolie(), t: "Omtrent 1 av 8000 alfapartikler spratt tilbake." },
    `De fleste gikk gjennom. Men noen få kom *tilbake*. Rutherford skal ha sagt at det var som å skyte en granat mot et silkepapir og få den i retur. Bare én forklaring passet: Nesten all massen og all den positive ladningen måtte være samlet i en ørliten kjerne. Resten var tomrom. I 1911 la han fram en ny modell.`,
    { f: F.bilde("modeller", { navn: ["dalton", "thomson", "rutherford", "bohr", "sky"], anim: false }), stor: true },
    `Hver modell forklarte noe den forrige ikke klarte. Daltons kuler forklarte hvorfor stoffer reagerer i faste mengder. Thomson fikk plass til elektronet. Rutherford forklarte gullfolien. Niels Bohr plasserte i 1913 elektronene i skall, og kunne forklare hvorfor hydrogen sender ut lys i bestemte farger. I dag sier vi at elektronene ikke går i baner. De finnes i et område, en **elektronsky**, der vi bare kan regne ut hvor det er *sannsynlig* å treffe dem.

### En modell er et verktøy

Hvorfor tegner vi fortsatt Bohrs skall, når vi vet at de er feil? Fordi de er *nyttige*. En **modell** er en forenklet framstilling av noe. Den tar med det vi trenger, og utelater resten. Et kart er heller ikke landet. Det er derfor det får plass i lomma.`,
    { tab: [["Skallmodellen viser godt", "Skallmodellen viser ikke"], ["Hvor mange elektroner det er ytterst", "At elektronene ikke går i baner"], ["Hvorfor grunnstoffer i samme gruppe ligner", "At kjernen er titusenvis av ganger mindre enn atomet"], ["Hvordan ioner blir til", "At atomet er en kule og ikke en flat skive"]] },
    { f: stadion(), t: "Riktig målestokk for et jernatom: Er kjernen en ert på 7 mm, er de ytterste elektronene omtrent 100 meter unna." },
    { tenk: "Omtrent 99,97 % av massen i kroppen din ligger i atomkjernene, og resten av atomene er nesten tomrom. Hvorfor faller du ikke gjennom gulvet?", svar: "Elektronene i skosålen og elektronene i gulvet er alle negative og frastøter hverandre når de kommer tett på. Det er den kraften som holder deg oppe, ikke at stoffet er fullt." }
  ], oppg: [
    { grad: 1, sp: "Et atom har 8 protoner, 8 nøytroner og 8 elektroner. Hva er atomnummeret og massetallet?", svar: "Atomnummer 8 (oksygen) og massetall 16." },
    { grad: 2, sp: "Tegn skallmodellen av magnesium, som har atomnummer 12. Skriv hvor mange elektroner det er i hvert skall.", svar: "Tre skall med 2, 8 og 2 elektroner." },
    { grad: 3, sp: "Et atom av kalsium-44 og et av kalsium-40 har samme atomnummer, 20. Hva er likt, og hva er ulikt?", svar: "Begge har 20 protoner og 20 elektroner, og de reagerer likt. Kalsium-44 har 24 nøytroner og kalsium-40 har 20. Kalsium-44 er derfor tyngre." },
    { grad: 4, sp: "Forklar hvorfor resultatet av gullfolieforsøket ikke passet med Thomsons modell. Hva ville Rutherford ventet å se hvis Thomson hadde rett?", svar: "I Thomsons modell er den positive ladningen smurt jevnt utover, og ingen steder tett nok til å stoppe eller kaste tilbake en rask alfapartikkel. Alle burde gått nesten rett gjennom. At noen få snudde, krever noe lite, tungt og sterkt positivt." },
    { grad: 4, sp: "Regn ut: Et atom er omtrent 0,000 000 1 mm bredt. Hvor mange atomer får plass på rad over et hårstrå på 0,1 mm?", svar: "0,1 : 0,000 000 1 = 1 000 000. Omtrent en million atomer." },
    { grad: 5, sp: "Velg en modell du kjenner utenfor kjemien, for eksempel et t-banekart, en globus eller et værkart. Skriv to ting den viser godt, to ting den viser feil eller ikke tar med, og hvorfor den likevel er nyttig.", svar: "For eksempel t-banekartet: Det viser rekkefølgen på stasjonene og hvor man bytter linje. Det viser ikke riktig avstand eller riktig retning. Det er nyttig nettopp fordi alt det en passasjer ikke trenger, er tatt bort." }
  ] },

  { navn: "Periodesystemet", ferd: ["nf8-periodesystem"], antall: [1, 1, 1, 2, 1], inn: [
    `Hos konservatoren får elevene se et apparat på størrelse med en drill. Det sender røntgenstråler mot klumpen, og atomene svarer med stråling som er ulik for hvert grunnstoff. Etter tjue sekunder står svaret på skjermen: **kalsium 95 %, jern 4 %, annet 1 %**.

«Men det er ikke hele sannheten,» sier hun. «De letteste grunnstoffene ser ikke apparatet i det hele tatt. Hydrogen, karbon og oksygen kan det være masse av. Prosentene gjelder bare det den *kan* se.»

Jernet kommer av rust fra skipet. Men kalsium? For å forstå hva det betyr, trenger vi kartet over alle grunnstoffene.`,
    { f: F.periodesystem({ merk: ["Ca", "Fe"], vis: "symbol", alt: "Periodesystemet. Kalsium i gruppe 2 og jern midt i systemet er merket" }), stor: true },
    `### Slik leses kartet

Grunnstoffene står etter atomnummer, som bokstaver i en tekst: fra venstre mot høyre, linje for linje. Linjene kalles **perioder**. Nummeret på perioden er lik antallet elektronskall.

Kolonnene kalles **grupper**. Stoffer i samme gruppe har like mange elektroner i det ytterste skallet, og derfor oppfører de seg likt. For gruppe 1 og 2 er det tallet lik gruppenummeret. For gruppe 13 til 18 trekker du fra 10. Klor står i gruppe 17 og har 7 ytterelektroner.`,
    { regel: "**Åtteregelen:** Atomer er mest stabile når det ytterste skallet er fullt, som oftest med åtte elektroner. (For hydrogen og helium er det to.) Atomer reagerer på måter som gir dem et fullt ytterskall.", navn: "Åtteregelen" },
    { eks: "Hva kan du si om kalsium bare ut fra plassen i periodesystemet?", f: F.grunnstoff("Ca", { b: 120 }), los: ["**Atomnummer 20:** Et kalsiumatom har 20 protoner og 20 elektroner.", "**Periode 4:** Det har fire skall: 2, 8, 8 og 2.", "**Gruppe 2:** Det har to ytterelektroner. Gir det dem bort, er skallet under fullt.", "**Venstre side:** Det er et metall. Det gir lett fra seg elektroner, og reagerer derfor lett.", "**Følge:** Rent kalsium finnes ikke i naturen. Vi møter det alltid i forbindelser, som i kalkstein, skjell og bein."] },
    `### Familiene`,
    { tab: [["Gruppe", "Navn", "Egenskaper"], ["1 (uten H)", "Alkali\u00ADmetaller", "Bløte metaller. Reagerer voldsomt med vann. Oppbevares i olje."], ["2", "Jordalkali\u00ADmetaller", "Reagerer med vann og syre, men roligere."], ["17", "Halogener", "Mangler ett elektron. Giftige og svært reaktive."], ["18", "Edelgasser", "Fullt ytterskall. Reagerer nesten aldri."]] },
    `I gruppe 1 øker heftigheten nedover. Litium freser i vann, natrium smelter til en kule som farer rundt på overflaten, og kalium tar fyr. Det ytterste elektronet er lenger unna kjernen jo flere skall det er, og da er det lettere å miste.

De fleste grunnstoffene er **metaller**. De ligger til venstre og i midten, er blanke, kan formes og leder strøm og varme. **Ikke-metallene** ligger øverst til høyre. Mellom dem går en trapp av **halvmetaller**, blant annet silisium, som leder litt. Alle databrikker bygger på det.

### Systemet som kunne spå

I 1869 kjente kjemikerne 63 grunnstoffer. Russeren Dmitrij Mendelejev ordnet dem etter hvor tunge atomene var, og la dem i rader slik at stoffer med like egenskaper kom under hverandre. Flere hadde prøvd noe lignende. Men Mendelejev gjorde noe dristigere: Når ingen kjente stoffer passet, lot han plassen stå *tom*. Han påsto at stoffet fantes, og beskrev det på forhånd.`,
    { tab: [["", "Mendelejevs spådom (1871)", "Germanium (funnet i 1886)"], ["Atommasse", "72", "72,6"], ["Masse\u00ADtetthet", "5,5 g/cm³", "5,3 g/cm³"], ["Farge", "mørkegrå", "gråhvit"]], t: "Mendelejev kalte stoffet «eka-silisium». Femten år senere fant tyskeren Clemens Winkler det i et mineral." },
    `Slik kjenner du en god vitenskapelig idé: Den forklarer ikke bare det vi vet, den forutsier også noe vi *ikke* vet, og tåler at noen sjekker. Først femti år senere forsto forskerne hvorfor systemet virker. Det er elektronene ytterst som gjentar seg.`,
    { visste: "Ute på rekka fant ROV-en en liten, hvit metallbit med bolter. Den er av sink. Sink gir lettere fra seg elektroner enn jern, og ruster derfor først når de to metallene har kontakt i saltvann. Slike sinkblokker settes på skip den dag i dag for å ofre seg for skroget. De kalles offeranoder.", navn: "Metallet som ofrer seg" }
  ], oppg: [
    { grad: 1, sp: "Hvor mange elektroner har oksygen i det ytterste skallet? Oksygen står i gruppe 16.", svar: "16 − 10 = 6 ytterelektroner." },
    { grad: 2, sp: "Finn grunnstoffet:\n\na) periode 3, gruppe 1\n\nb) periode 2, gruppe 18\n\nc) periode 4, gruppe 2", svar: "a) natrium b) neon c) kalsium" },
    { grad: 3, sp: "Dykkere på store dyp puster en blanding med helium. Hvorfor er det trygt at det er en edelgass, og hvorfor ville klorgass vært en katastrofe? Bruk ytterelektronene i forklaringen.", svar: "Helium har fullt ytterskall og reagerer ikke med noe i kroppen. Klor har sju ytterelektroner og mangler ett. Det tar elektroner fra stoffene i lungene, og ødelegger dem." },
    { grad: 4, sp: "Et ukjent metall er bløtt, blankt når det blir skåret, og reagerer kraftig med vann. Det har fire elektronskall. Hvilket grunnstoff er det trolig? Begrunn.", svar: "Kalium. Bløtt og kraftig reaksjon med vann tyder på gruppe 1. Fire skall betyr periode 4." },
    { grad: 4, sp: "Røntgenapparatet viste 95 % kalsium. En avis skriver: «Klumpen fra vraket er nesten rent kalsium.» Finn to grunner til at det er feil.", svar: "Apparatet ser ikke lette grunnstoffer som hydrogen, karbon og oksygen, så prosentene gjelder bare en del av stoffet. Og kalsium reagerer lett med vann, så rent kalsium kunne aldri ligget hundre år i sjøen. Det må være en forbindelse med kalsium." },
    { grad: 5, sp: "Grunnstoff nummer 119 er ikke laget ennå. Bruk periodesystemet til å spå om det: Hvilken periode og gruppe, hvor mange ytterelektroner, og hvordan ville du ventet at det reagerer med vann? Hva kan gjøre spådommen usikker?", svar: "Nummer 118 fullfører periode 7, så 119 blir det første i periode 8, gruppe 1, med ett ytterelektron. Vi venter at det reagerer voldsomt med vann. Usikkert: Så tunge atomer faller fra hverandre på brøkdeler av et sekund, og elektronene i svært tunge atomer kan oppføre seg annerledes enn mønsteret tilsier." }
  ] },

  { navn: "Hvorfor atomer holder sammen", ferd: ["nf8-forbindelser"], antall: [1, 1, 2, 1, 1], inn: [
    `Natrium er et metall som tar fyr i kontakt med vann. Klor er en giftig, gulgrønn gass som ble brukt som våpen i første verdenskrig. Sett dem sammen, og du får koksalt. Du har det på egget.

Når atomer binder seg til hverandre, oppstår et helt nytt stoff med helt nye egenskaper. Grunnen til at de gjør det, er åtteregelen: De er ute etter et fullt ytterskall. Det kan de skaffe seg på tre måter.

### 1. Dele elektroner

To ikke-metaller mangler begge noen elektroner. Løsningen er å eie dem sammen. Et hydrogenatom har ett elektron og mangler ett. To hydrogenatomer deler et par, og da har begge to. Oksygen har seks og mangler to, så det deler par med to hydrogenatomer. Slik blir H₂O til.`,
    { f: F.bilde("kovalent", { navn: true, anim: false }), t: "**Elektronparbinding:** Begge kjernene trekker på det samme elektronparet, og det holder dem sammen." },
    `Atomer som er bundet slik, danner **molekyler**: små grupper med et bestemt antall atomer. Kreftene *inni* molekylet er sterke, men kreftene *mellom* molekylene er svake. Derfor smelter og koker slike stoffer ofte ved lave temperaturer. Vann, stearin, sukker og nesten alle gasser er bygd av molekyler.

### 2. Gi og ta

Møtes et metall og et ikke-metall, er det enklere at det ene gir og det andre tar. Natrium har ett ytterelektron. Gir det bort dette, er skallet under fullt. Klor mangler akkurat ett.`,
    { f: F.bilde("ion", { navn: true, anim: false }) },
    `Nå har natrium 11 protoner og 10 elektroner. Det har blitt et **ion**, et atom med ladning: Na⁺. Klor har 17 protoner og 18 elektroner og er blitt Cl⁻. Positivt og negativt trekker på hverandre, og det kalles **ionebinding**.

Det blir ingen molekyler av dette. Hvert ion trekker på alle naboene, og de legger seg i et fast mønster i alle retninger, et **gitter**. I et saltkorn er det milliarder på milliarder av ioner i orden. Kreftene er sterke overalt, og koksalt må opp i 801 °C før det smelter.`,
    { rad: [{ f: F.bilde("saltgitter", { navn: ["na", "cl"], anim: false }), t: "Ioner i et gitter. Annenhver er positiv og negativ." }, { f: F.bilde("metallbinding", { navn: ["ion", "e"], anim: false }), t: "Metall: positive ioner i en sjø av frie elektroner." }] },
    `### 3. Slippe elektronene løs

I et metall vil alle gi bort elektroner, og ingen vil ta imot. Da slipper atomene de ytterste elektronene fri. De beveger seg mellom ionene og tilhører alle. Dette er **metallbinding**.

Den forklarer det meste ved metaller. Frie elektroner kan flytte seg, og derfor leder metallet strøm og varme. Skyves lagene med ioner forbi hverandre, følger elektronene med, og bindingen holder. Derfor bøyer en stålplate seg i stedet for å knuse. Gjør du det samme med et saltkorn, havner positivt rett overfor positivt, og krystallen sprekker.`,
    { tab: [["", "Molekyler", "Ioner", "Metall"], ["Hva møtes?", "ikke-metaller", "metall og ikke-metall", "bare metaller"], ["Smelter", "ofte lavt", "høyt", "som oftest høyt"], ["Leder strøm?", "nei", "ja, i vann eller smeltet", "ja"], ["Slag med hammer", "varierer", "knuser", "bøyer seg"]] },
    `### Å lese en formel

En **kjemisk formel** sier hvilke atomer et stoff har, og hvor mange. Tallet står *etter* atomet det gjelder. CO₂ betyr ett karbon og to oksygen. Står det ikke noe tall, er det ett.

Noen grupper av atomer henger så godt sammen at de oppfører seg som ett ion. **Karbonationet** CO₃²⁻ er ett av dem, og **hydroksidionet** OH⁻ er et annet. I formelen Ca(OH)₂ gjelder 2-tallet for alt i parentesen: ett kalsium, to oksygen og to hydrogen.`,
    { eks: "Kalsium gir fra seg to elektroner. Hva blir formelen når kalsium binder seg til a) klor, b) karbonationet CO₃²⁻ og c) hydroksidionet OH⁻?", los: ["**Kalsiumionet** er Ca²⁺. Ladningene i stoffet må bli null til sammen.", "**a)** Kloridionet er Cl⁻. Det trengs to for å veie opp for 2+. Formelen er CaCl₂.", "**b)** Karbonationet har 2−. Ett er nok. Formelen er CaCO₃, og stoffet heter kalsiumkarbonat. Det er det kalkstein, marmor og skjell er laget av.", "**c)** Hydroksidionet har 1−. Det trengs to: Ca(OH)₂, kalsiumhydroksid."] },
    { feil: "«CO₂ og CO er nesten det samme, bare litt ulik mengde oksygen.»", rett: "Det er to helt ulike stoffer. CO₂ er det du puster ut. CO er karbonmonoksid, en gass uten lukt som kan drepe på minutter. Ett atom til eller fra gir et nytt stoff." }
  ], oppg: [
    { grad: 1, sp: "Hvor mange atomer av hvert slag er det i\n\na) C₆H₁₂O₆\n\nb) Ca(OH)₂\n\nc) CaCO₃", svar: "a) 6 karbon, 12 hydrogen, 6 oksygen b) 1 kalsium, 2 oksygen, 2 hydrogen c) 1 kalsium, 1 karbon, 3 oksygen" },
    { grad: 2, sp: "Hvilken type binding er det i\n\na) oksygengass, O₂\n\nb) kobber\n\nc) magnesiumoksid, MgO", svar: "a) elektronparbinding b) metallbinding c) ionebinding" },
    { grad: 3, sp: "Magnesium har to ytterelektroner, og fluor har sju. Hvilke ioner lager de, og hva blir formelen?", svar: "Mg²⁺ og F⁻. Det trengs to fluoridioner: MgF₂." },
    { grad: 3, sp: "Tørt koksalt leder ikke strøm, men saltvann gjør det. Forklar hvorfor.", svar: "For å lede strøm må ladninger kunne flytte seg. I tørt salt sitter ionene fast i gitteret. Løst i vann er de frie og kan bevege seg." },
    { grad: 4, sp: "Et hvitt stoff smelter ved 58 °C, leder ikke strøm og løser seg ikke i vann. Et annet hvitt stoff smelter ved 801 °C, løser seg i vann og leder da strøm. Hva slags bindinger har de, og hva kan stoffene være?", svar: "Det første er bygd av molekyler (elektronparbindinger inni og svake krefter mellom). Det kan være stearin. Det andre er bygd av ioner. Det kan være koksalt, natriumklorid." },
    { grad: 5, sp: "Forklar for en som ikke har lest dette, hvorfor en kobbertråd kan bøyes, mens en saltkrystall knuser. Bruk en tegning av lagene med partikler før og etter at de er skjøvet.", svar: "I kobber ligger like, positive ioner i en sjø av frie elektroner. Skyves et lag ett hakk, er det fortsatt elektroner mellom ionene, og de holder sammen. I salt ligger positive og negative ioner annenhver. Skyves et lag ett hakk, kommer like ladninger rett overfor hverandre. De støter hverandre fra seg, og krystallen sprekker." }
  ] },

  { navn: "Test deg selv", km: "KM13862 KM13856", inn: [
    `Å kjenne igjen et ukjent stoff er som å finne en person i en folkemengde. Ingen enkelt opplysning er nok. «Hvitt» passer på tusenvis av stoffer. «Hvitt og med massetetthet 2,7» passer på langt færre. For hver egenskap du måler, blir listen kortere.

Rekkefølgen er heller ikke likegyldig. Begynn med tester som ikke ødelegger prøven: utseende, masse, volum, magnetisme. Ta så de som bruker litt av den, som å løse et korn i vann. Det som ødelegger, tar du til slutt, og bare med en liten bit.`,
    { eks: "Du får fire hvite pulver: koksalt, sukker, potetmel og kritt (CaCO₃). Lag en plan som skiller dem uten å smake.", navn: "Mønstersvar: finn stoffene", los: ["**Ha litt av hvert i vann og rør.** Salt og sukker løser seg. Potetmel og kritt gjør vannet hvitt og synker etter hvert.", "**De to løsningene:** Test om de leder strøm. Saltvann gjør det, for ionene er frie. Sukkervann leder ikke, for sukker er molekyler uten ladning.", "**De to andre:** Drypp litt eddik på tørt pulver. Kritt bruser. Potetmel gjør det ikke.", "**Kontroll:** Gjør de samme testene med stoffer du kjenner, så du vet hvordan et ja og et nei ser ut.", "**Hvorfor dette er et godt svar:** Hvert trinn deler gruppa i to, hver test er begrunnet med oppbygningen av stoffet, og det er en kontroll med."] },
    `### Saken: den hvite klumpen

Etter to uker har gruppa tre opplysninger. Massetettheten er 2,7 g/cm³. Røntgenapparatet finner nesten bare kalsium, og ikke svovel eller silisium, som det *kan* se. Og stoffet løser seg ikke merkbart i vann. De lager en tabell over hvite stoffer som kunne ha ligget i et skip.`,
    { tab: [["Stoff", "g/cm³", "Inneholder"], ["Stearin", "0,9", "C, H, O"], ["Koksalt", "2,2", "Na, Cl"], ["Gips", "2,3", "Ca, S, O, H"], ["Porselen", "2,4", "Al, Si, O"], ["Kalsium­karbonat", "2,7", "Ca, C, O"], ["Kalsium­hydroksid", "2,2", "Ca, O, H"]] },
    { eks: "Hvor stor del av massen i kalsiumkarbonat, CaCO₃, er kalsium? Et kalsiumatom veier 40, et karbonatom 12 og et oksygenatom 16 (målt i atommasseenheten u).", navn: "Hvorfor 95 % kan bety 40 %", los: ["**Ett kalsium:** 40", "**Ett karbon og tre oksygen:** 12 + 3 · 16 = 60", "**Til sammen:** 40 + 60 = 100", "**Andelen kalsium:** 40 : 100 = 40 %.", "**Hva det betyr:** Seks tideler av klumpen er usynlig for røntgenapparatet. Av det apparatet *ser*, er likevel nesten alt kalsium. Et måletall må alltid leses sammen med hva instrumentet kan måle."] },
    `Bare én linje i tabellen passer med alt. Men Idris er ikke fornøyd. Han har lest lastelisten på nytt, linje for linje: stykkgods, post og seksti tonn i jernfat. Ingen kalkstein. Ingen kritt. Ikke sement.

«Vi vet hva det *er*,» skriver han i loggen den kvelden. «Vi vet ikke hvorfor det er der.»

Kasper har en ny idé: Kanskje det er skjell og kalkrør fra dyr som har levd på vraket i over hundre år? De er også av kalsiumkarbonat. Det er en god hypotese. Og den kan testes, både med eddik og med mikroskop.

Ravna noterer noe annet. Klumpene ligger i en vifte *ut fra* åpningen i forskipet, tettest nær kanten og færre lenger unna. Var det skjell, ville de ligget der dyrene hadde bodd, over hele vraket. Hvor noe ligger, kan være like viktig som hva det er. Derfor merker arkeologer av hvert eneste funn på et kart før de rører det.`
  ], oppg: [
    { grad: 1, sp: "Skriv ordene som mangler. En … består av bare én slags atomer. En kjemisk … har flere slags atomer bundet sammen. En … har stoffer som ikke er bundet til hverandre.", svar: "Et grunnstoff · forbindelse · blanding" },
    { grad: 2, sp: "Et sinkatom har atomnummer 30 og massetall 66. Hvor mange protoner, nøytroner og elektroner har det nøytrale atomet?", svar: "30 protoner, 66 − 30 = 36 nøytroner og 30 elektroner." },
    { grad: 3, sp: "Stryk stoffene i tabellen ett for ett, og skriv hvilken opplysning du bruker til å stryke hvert av dem.", svar: "Stearin: for lav massetetthet, og inneholder ikke kalsium. Koksalt: feil massetetthet, ikke kalsium, og løser seg i vann. Gips: feil massetetthet, og apparatet ville sett svovel. Porselen: apparatet ville sett silisium. Kalsiumhydroksid: massetettheten er for lav. Igjen står kalsiumkarbonat." },
    { grad: 3, sp: "Kobber har massetettheten 9,0 g/cm³ og sink 7,1 g/cm³. Messing er en blanding av de to. En messingplate fra broa veier 850 g og har volumet 100 cm³. Er tallet rimelig for messing?", svar: "850 : 100 = 8,5 g/cm³. Det ligger mellom sink og kobber, nærmest kobber. Det passer med messing, som har mest kobber." },
    { grad: 4, sp: "Klumpen er ikke helt ren: Den har litt rust og sand i seg. Jern og rust er tettere enn kalk, og sand har omtrent samme massetetthet som kalk. Hvordan påvirker det tallet 2,7? Kan du likevel stole på konklusjonen?", svar: "Rusten gjør tallet litt for høyt, sanden endrer det lite. Hulrom med luft ville gjort det for lavt. Tallet alene er altså usikkert. Men konklusjonen bygger på flere opplysninger som peker samme vei: massetettheten, røntgenmålingen og at stoffet ikke løser seg." },
    { grad: 5, sp: "En klassekamerat sier: «Atommodellen i boka er feil, så det er bortkastet å lære den.» Skriv et svar på 5–8 setninger med minst ett eksempel på noe modellen forklarer, og ett den ikke forklarer.", svar: "For eksempel: Alle modeller er forenklinger. Skallmodellen viser ikke at elektronene er fordelt som en sky, og målestokken er helt gal. Men den forklarer hvorfor natrium og kalium oppfører seg likt, hvorfor klor tar opp ett elektron, og hvorfor formelen for vann er H₂O. Vi bruker den enkleste modellen som gir riktig svar på spørsmålet vi har. Skal vi regne på lyset fra et atom med mange elektroner, trenger vi en bedre modell." },
    { grad: 5, sp: "Et stoff leder ikke strøm når det er fast, men gjør det når det er smeltet. Det har massetettheten 3,6 g/cm³ og inneholder magnesium. Foreslå hvilket stoff det kan være, og forklar hvordan du resonnerer.", svar: "Leder strøm bare smeltet: stoffet er bygd av ioner. Magnesium lager Mg²⁺ og er bundet til et ikke-metall, for eksempel oksygen, O²⁻. Et godt forslag er magnesiumoksid, MgO. Andre magnesiumforbindelser er mulige, og massetettheten må sjekkes i en tabell (MgO har 3,6)." }
  ] }
  ],
  sam: ["Massetetthet = masse : volum. Den er en egenskap ved stoffet. Vann har 1 g/cm³.", "En ting flyter når hele tingen, med lufta i, har lavere massetetthet enn væska.", "Et rent stoff har én slags partikler. Blandinger kan skilles ved å bruke en egenskap som er ulik.", "Konsentrasjon = masse løst stoff : volum løsning.", "Atomnummeret er antall protoner. Isotoper har ulikt antall nøytroner.", "En modell er en forenkling som er nyttig til noe bestemt. Nye forsøk kan tvinge fram en ny modell.", "Gruppen viser antall ytterelektroner, og perioden viser antall skall.", "Atomer binder seg for å få fullt ytterskall: De deler elektroner, gir og tar, eller slipper dem fri."]
}
]];
}
