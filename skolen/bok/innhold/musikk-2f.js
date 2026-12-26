/* Musikk 2, kapittel 6: vårkonserten, der gåten løses, og kapittel 7: å slå opp i. Rammen og tegnesakene står i musikk-2.js.
   Løsningen: Urmaker Lien lagde to dåser, én til datteren Asta og én til vennen Eivind i nabohuset. Astas dåse spør, og Eivinds dåse svarer. */
BOKER["musikk-2"].mer = [...(BOKER["musikk-2"].mer || []), () => {
const { S, P, C, E, R, G, TX, TL, FA, U, tf, inst, strek, flate, rekt, pp, hd, himmel, havvindu, note8, Q, SV, brygge, eivind, bolge, sky, dasen, rull, tomrull, RU, TR, trapp, stav, kile, STOFF, stoff, O, kort, rader, prat, sang, visa, scene, boble, bilde, ark, rute } = BOKER["musikk-2"].v();
const hodebak = (x, y, s, haar, trk) => G(x, y, s, P("M-46 70Q-44 24 0 24Q44 24 46 70Z", trk, 3) + C(0, 0, 32, haar, 3) + P("M-32 0Q-36 26 -22 30H22Q36 26 32 0Z", haar, 0));
const salen = () => scene(1000, 600, [
  rekt(0, 0, 1000, 600, "#f3e3cc"), R(120, 40, 640, 330, "#cfe3f4", 0, 3), rekt(120, 330, 640, 60, "#c98f55"), strek("M120 330H760M120 390H760", S, 3),
  P("M120 40H210Q196 200 170 372H120Z", "#c0341d", 3), P("M760 40H670Q684 200 710 372H760Z", "#c0341d", 3), R(280, 56, 320, 62, "#fff8ea", 10, 3), TX(440, 100, "Vårkonsert", { s: 42 }),
  G(270, 372, 1.25, pp("mira", { munn: "ler", v: [-36, -50], h: [40, -80] })), G(360, 374, 1.25, pp("omar", { munn: "ler", v: [-44, -62], h: [44, -62] })), G(460, 372, 1.25, pp("una", { munn: "ler", v: [-26, -62], h: [26, -62], over: G(0, -52, .26, dasen(1)) })), G(560, 372, 1.25, pp("leo", { munn: "o", v: [-36, -50], h: [44, -110] })), G(640, 374, .8, pp("selma", { munn: "ler", v: [-46, -110], h: [46, -110] })),
  R(800, 150, 160, 290, "#8a5630", 4, 3), R(812, 162, 136, 278, "#bfe3f6", 2, 2.4), G(880, 446, 1.35, pp("eivind", { munn: "rolig", v: [-32, -50], h: [40, -72], over: strek("M36 -72L66 -190", S, 5) + strek("M36 -72L66 -190", "#c98f55", 2.4) + G(0, -138, 1, flate("M-30 -12C-30 -38 30 -38 30 -12Z", "#7a3b2e") + strek("M-30 -12C-30 -38 30 -38 30 -12Z", S, 2.6) + P("M-34 -12H44C40 -4 -30 -4 -34 -12Z", "#7a3b2e")) })),
  ...[["#eceef3", "#c95f86"], ["#2a1c17", "#8fd0d8"], ["#8c3b2a", "#3f8f4c"], ["#6b4a2f", "#ffd23f"], ["#211a1c", "#d8432a"], ["#d9a441", "#7a5bd0"]].map(([h, t], i) => hodebak(110 + i * 130, 462, 1, h, t)),
  ...[["#211a1c", "#2f6fd0"], ["#c9ccd6", "#5b8f7a"], ["#b5623a", "#e0b23c"], ["#6b4a2f", "#8c2f3a"], ["#eceef3", "#3f4e80"], ["#1d1a22", "#ff8fb3"], ["#8c3b2a", "#4a6fa5"]].map(([h, t], i) => hodebak(50 + i * 150, 556, 1.15, h, t))
].join(""), "Salen er full. Mira, Omar, Una, Leo og Selma står på scenen, og Una holder spilledåsen. I døra bakerst står en mann med fiskestang");
const vinduene = () => { const hus = (f, side, n) => rekt(0, 60, 300, 380, f) + P("M-10 66H300V10H70Z", "#5b3b24", 3) + P("M300 10L400 84V430L300 440Z", side, 3) + P("M318 150L384 174V300L318 290Z", "#ffe08a", 3) + G(344, 262, .62, n) + rekt(371, 266, 7, 16, "#fff8ea") + E(374.5, 259, 4, 7, "#ff9a1f", 1.4) + P("M318 270L384 278V300L318 290Z", side, 2.4) + strek("M318 150V290M384 174V300", S, 3);
  return scene(1000, 440, [rekt(0, 0, 1000, 440, "#27325c"), ...[[430, 40], [520, 70], [580, 30], [470, 110]].map(([x, y]) => C(x, y, 4, "#fff6cf", 0)), C(545, 130, 24, "#fff3b0", 2.4), rekt(400, 330, 200, 110, "#22406a"),
    hus("#a45f48", "#8c4e3b", G(0, 60, 1, pp("astab", { munn: "ler", v: [-30, -60], h: [40, -96] }))), `<g transform="translate(1000 0) scale(-1 1)">${hus("#5f7d95", "#4d687e", G(0, 60, 1, pp("eivindb", { munn: "ler", v: [-30, -60], h: [40, -96] })))}</g>`,
    note8(440, 214, tf("E"), 1.3), note8(476, 194, tf("G"), 1.3), note8(526, 214, tf("G"), 1.3), note8(562, 234, tf("E"), 1.3), R(50, 210, 180, 64, "#e3cfae", 8, 3), TX(140, 254, "LIEN", { s: 40, f: "#5b3b24" })].join(""), "En kveld for 75 år siden. Et barn i hvert vindu, på hver sin side av smuget. Toner går mellom dem. På det ene huset står det Lien"); };
const begge = () => scene(1000, 480, [
  rekt(0, 0, 1000, 480, "#f7ead7"), rekt(0, 390, 1000, 90, "#c9a27a"), strek("M0 390H1000", S, 2.4), R(400, 50, 200, 150, "#cdeaf7", 6, 4) + strek("M500 50V200M400 125H600", S, 3),
  R(130, 200, 160, 210, "#5b8f7a", 28, 3), R(710, 200, 160, 210, "#5b8f7a", 28, 3),
  G(210, 446, 1.6, pp("asta", { sitt: true, munn: "ler", v: [-34, -46], h: [50, -66] })), G(790, 446, 1.6, pp("eivind", { sitt: true, munn: "ler", v: [-50, -66], h: [36, -46] })),
  R(330, 356, 340, 18, "#8a5630", 4), strek("M360 374V470M640 374V470", S, 10), G(418, 356, .55, dasen(1)), G(582, 356, .55, dasen(1))
].join(""), "Asta og Eivind sitter ved hver sin side av et bord. På bordet står to like spilledåser");
const slutten = () => scene(1000, 540, [himmel(1000, 540, "#8fd0ee", "#ffe3b8"), rekt(0, 330, 1000, 210, "#5fb3d9"), strek("M0 330H1000", S, 2.4), bolge(120, 366, 80), bolge(300, 420, 70), bolge(60, 456, 60), bolge(240, 500, 76), brygge(400, 390, 600, 150), eivind(560, 390, 1.15, { speil: true }), G(850, 416, 1.3, pp("selma", { munn: "ler", v: [-50, -90], h: [46, -60] })), G(776, 274, 1.2, TX(0, 0, "🐟", { s: 84 })), G(260, 120, 1, sky()), G(740, 90, .8, sky())].join(""), "Eivind fisker fra brygga. Ved siden av ham står Selma og holder en fisk");
const VL = "E4 G4 E4 G4 | F4:.5 E4:.5 F4:.5 E4:.5 D4:2 | G4 E4 G4 E4 | F4:.5 E4:.5 F4:.5 D4:.5 C4:2";
const visetekst = "Er du vå- ken? Er det no- en der? Jeg er vå- ken. Jeg er all- tid her.".split(" ");
const programmet = () => ark(1000, 420, [R(130, 6, 740, 408, "#fff8ea", 12, 3), TX(500, 62, "Vårkonsert med 2B", { s: 40, f: "#c0341d" }),
  ...["Sola står nå opp (alle synger)", "Pannekakeklapp (to og to)", "Trommerytmen vår (trommer i ruter)", "Pål sine høner (dans)", "Regnvær med hendene (alle i salen er med!)", "Spørsmålet", "Takk for sang (alle synger)"].map((t, i) => TX(180, 116 + i * 45, i + 1 + ".  " + t, { s: 29, a: "start", v: 600 }))].join(""), "Programmet til vårkonserten med sju nummer");
const klaver = o => F.klaver({ fra: "C4", til: "C5", ...o });
const SANGTAB = { tab: [["Når du vil …", "finner du denne i kapittel"],
  ["**danse**", "Klappedansen (4), Pål sine høner (4), La Raspa (4), Nå er det jul igjen (4)"],
  ["**leke i ring**", "Bjørnen sover (3), Jeg er en liten spillemann (3), Så går vi rundt om en enebærbusk (4), Bro, bro, brille (4), Nå går en, nå går to (4)"],
  ["**klappe og si regler**", "En, to, ta på sko (1), Matpakkerappen (1), Tommeltott (4), Pannekake, syltetøy (4), Har vi en stemme? (5)"],
  ["**spille på stavspill**", "Varme boller (1), Lille Hans (2), Lille lam (2), Summ, summ, summ (2), Regn på ruta (2)"],
  ["**marsjere**", "Jeg gikk meg over sjø og land (1), Vi ere en nasjon, vi med (5)"],
  ["**danse vals**", "Gjøken (1), Per Spelmann (3)"],
  ["**ro, rydde eller hoppe i pytter**", "Ro, ro til fiskeskjær (3), Hver ting har sitt hus (3), Plask i en pytt (5), Lille Petter Edderkopp (5)"],
  ["**feire**", "Jeg er så glad hver julekveld (4), Hurra for deg som fyller ditt år (4), Det bor en baker (4)"],
  ["**gå på skolen, begynne og slutte**", "Lisa gikk til skolen (2), Sola står nå opp (6), Takk for sang (6)"],
  ["**si god natt**", "Fola, fola Blakken (4), Blinke, blinke, stjerne (5), I måneskinnet (5), Er du våken? (6)"]], t: "Alle sangene, reglene og dansene i boka. Tallet er kapitlet." };
return [
{ navn: "Vårkonserten", f: salen(), laer: ["lage et program og øve sammen", "ta opp lyd og bruke den i musikken", "vise fram musikk for andre", "være et godt publikum"],
  inn: ["Det er mai. Plakaten har hengt i Havna i mange uker, og ingen har sagt noe om melodien. Ikke han på butikken. Ikke dama på biblioteket. Ikke måkene, og dem har Selma spurt to ganger.\n\n«Da spør vi hele salen», sier Una."],
del: [
{ navn: "Alle har en jobb", km: "KM13713 KM13715",
  inn: ["Hvem skal gjøre hva? Tiril skriver på tavla. Omar vil tromme. Mira vil spille stavspill. Leo vil danse med hønene. Selma vil ta imot blomster.",
    "Et **program** er en liste over det som skal skje. Det er lurt å blande: noe rolig, noe raskt, noe å le av. Det første nummeret bør alle kunne godt. Det siste skal folk nynne på veien hjem.",
    { f: programmet(), t: "Programmet til 2B" },
    { regel: "1. Øv på det vanskeligste først, sakte.\n2. Øv på **starten**. Hvem teller?\n3. Øv på **slutten**. Alle stopper likt.\n4. Bommer noen, fortsetter dere. Publikum merker det nesten aldri.", navn: "Slik øver dere" },
    visa("sola_staar_opp", { b: 660, t: "I starten går melodien oppover, som sola." }),
    { gjor: "**Slik gjør dere:** Sitt på huk når dere begynner. Reis dere litt for hver linje. På «Løp og hopp!» hopper alle.\n\nDen siste tonen er D. Den er ikke hjemme! Sangen er laget for å gå i ring, så syng den flere ganger. Helt til slutt synger dere «topp» på C. Da er dere hjemme.", navn: "En god start" },
    "Til nummer fem trenger de torden. Det er ikke lett å få tak i en maidag. Mira har en idé: De kan **ta opp** lyder på et nettbrett.",
    { gjor: "**Du trenger** en telefon eller et nettbrett med lydopptaker og en voksen.\n\n1. Finn fire lyder: en myk, en skarp, en mørk og en rar. Rister du ei steikeplate, låter det som torden!\n2. Ta opp hver lyd for seg. Vær stille før og etter.\n3. Hør på opptaket. Hva hører du nå som du ikke hørte før?\n4. Bestem rekkefølgen. Spill lydene av, og klapp eller syng til.\n5. Vil dere ha med stemmen til noen? **Spør om lov først.**", navn: "Lydfangeren" },
    { eks: "Mira lager torden av opptak. Hvordan setter hun lydene sammen?", f: ark(1000, 200, [["🥣", "ris i bolle", "svak"], ["🥣", "mer ris", "opp"], ["⚡", "steikeplate", "sterk"], ["🥣", "ris i bolle", "ned"]].map(([e, t, k], i) => { const x = 125 + i * 250; return R(x - 118, 6, 236, 188, "#fff", 14, 2.4) + TX(x, 70, e, { s: 50 }) + TX(x, 110, t, { s: 26 }) + kile(k, x, 154, 190, 48); }).join(""), "Fire ruter: ris i bolle svakt, mer ris sterkere, steikeplate sterkt, ris i bolle svakere"), los: ["Hun velger **mønsteret**: regn, mer regn, brak, regn.", "Hun tegner **styrken** under.", "Hun spiller av og hører etter. Braket kom for tidlig.", "Hun flytter det og prøver på nytt. Å lage musikk er å prøve mange ganger."], navn: "Klipp og lytt" },
    { feil: "Publikum gjør ingenting.", rett: "Publikum er med! De lytter, er stille når det er stille, og klapper til slutt. Uten noen som hører, har ikke Spørsmålet en sjanse." },
    { snakk: "Hvordan kjennes det i magen før du skal vise noe fram? Hva hjelper?" }],
  oppg: [
    O(1, "Hva gjør et godt publikum? Sett kryss.", ark(1000, 330, ["lytter til de som spiller", "snakker høyt med sidemannen", "klapper når musikken er ferdig", "er stille når musikken er stille"].map((t, i) => (i ? strek(`M20 ${i * 82}H980`, "#e3e6ef", 2) : "") + rute(20, i * 82 + 12, 58) + TX(104, i * 82 + 52, t, { s: 32, a: "start" })).join(""), "Fire setninger med en rute foran"), "Lytter, klapper når musikken er ferdig, og er stille når musikken er stille."),
    O(3, "Lag deres eget program med fem nummer fra denne boka. Skriv hvem som gjør hva.", "", "", { linjer: 5 }),
    O(5, "Ta opp tre lyder i huset. Spill dem av for noen med lukkede øyne. Klarer de å gjette hva det er? Skriv hva de gjettet.", "", "", { linjer: 3 })] },
{ navn: "Nummer seks", km: "KM13712 KM13715",
  inn: [{ les: "Una sveiver", av: "Les selv", dikt: true, tekst: "Salen er full.\nAsta sitter på første rad.\nUna går fram på scenen.\nHun holder dåsen mot mikrofonen.\nHun sveiver.\nDåsen spør.\nSå blir det helt stille." },
    "Én. To. Tre. Folk ser på hverandre.\n\nFire. Fem. Seks. Leo krysser alle fingrene.\n\nSju. Åtte. Ingenting.\n\nUna svelger. Da lener Asta seg fram i stolen. «En gang til», hvisker hun. Det er det første Una har hørt henne si.\n\nUna sveiver en gang til. E, G, E, G. F-E, F-E, D. Den lange tonen dør ut. Og da, helt bakerst i salen, er det noen som **plystrer**.",
    { f: rull([...Q, ...SV.map(([p, t]) => [p + 8, t])], { n: 16, navn: true, h: 36, merk: [8, 16], alt: "Hele melodien. De åtte siste rutene er fylt: G, E, G, E, F, E, F, D, C" }), t: "Hele melodien, fra første til siste slag" },
    "G, E, G, E. F-E, F-D, **C**.\n\nHjemme!\n\nHele salen snur seg. I døra står en gammel mann med hvit bart. Han har kommet rett fra brygga, og han har fiskestanga under armen.\n\nMen Asta snur seg ikke. Hun lukker øynene og smiler. Så sier hun ett ord til.\n\n«Eivind.»",
    { f: vinduene(), t: "Strandgata for 75 år siden" },
    "«Vi var naboer», forteller Eivind da alle har fått kake. «Vinduene våre så rett på hverandre. Faren til Asta var urmaker Lien. Han lagde to spilledåser, en til henne og en til meg. Når vi skulle sove, satte vi et lys i vinduet. Asta sveivet: *Er du våken? Er det noen der?* Og så sveivet jeg: *Jeg er våken. Jeg er alltid her.*»\n\nDa de var åtte år, flyttet familien til Eivind til Amerika med båt. Nå er de 83. I fjor sommer kom Eivind hjem igjen. Han spurte etter Asta Lien overalt, men ingen visste hvem det var.\n\n«Hun heter jo Asta **Holm** nå», sier pleieren.\n\nDa Asta flyttet til Solgløtt, ble huset ryddet. Dåsen havnet i en skoeske med knapper, og eska havnet på loppemarkedet. Resten vet du.",
    { gjor: "Bla tilbake til det **første bildet** i hvert kapittel, fra kapittel 1 til 5. Hvem sitter på brygga? Han plystrer to toner, først en lys og så en mørk. Hvilke to toner er det?", navn: "Bla tilbake!" },
    { tenk: "Hvorfor plystret Eivind akkurat de to tonene hele året?", svar: "Det er G og E, starten på svaret hans. Han satt rett nedenfor vinduet til Asta på Solgløtt, men ingen av dem visste det." },
    "Dagen etter står de to dåsene ved siden av hverandre på Solgløtt. Asta og Eivind sveiver samtidig. Når den ene spiller, er den andre stille. Når den ene er stille, spiller den andre. Hver dåse har tapper akkurat der den andre er glatt. Det var aldri en halv sang. Det var én sang i to esker.",
    { f: begge(), t: "To dåser, én melodi" },
    { les: "Er du våken?", av: "Laget til denne boka", f: F.hor({ n: VL, i: "klokkespill", bpm: 80, takt: "4/4" }, { takt: "4/4", b: 470, maks: 560, tekst: visetekst, akk: ["C", , , , "G7", , , , , "C", , , , "G7", , , , "C"], alt: "Noter til Er du våken?", t: "Hør" }), t: "Linje 1 er spørsmålet. Linje 2 er svaret.", dikt: true, tekst: "**1.** Er du våken? Er det noen der?\nJeg er våken. Jeg er alltid her.\n\n**2.** Er du sulten? Vil du ha litt mat?\nJeg er sulten. Jeg vil ha et fat!" },
    { gjor: "**Slik gjør dere:** Still dere på hver sin side av rommet. Den ene gruppa synger spørsmålet. Den andre gruppa svarer. Syng svakt, som om alle andre sover. Prøv også med klokkespill i stedet for ord, eller plystre.", navn: "Fra vindu til vindu" },
    { les: "Hver kveld", av: "Les selv", dikt: true, tekst: "Nå bor Eivind på Solgløtt.\nHan bor rett over gangen for Asta.\nHver kveld står begge dørene på gløtt.\nAsta sveiver. Dåsen spør.\nEivind sveiver. Dåsen svarer.\nSå sover de.\nOg Una?\nHun fikk beholde knappene." },
    { tab: [["Sporet", "Hva det betydde"], ["1. Valsen er glatt halve tida.", "Der skulle Eivind spille."], ["2. Melodien slutter på D.", "Spørsmål er ikke hjemme. Svaret går hjem til C."], ["3. Lyden er svak, og det er et vindu i lokket.", "Den skulle bare høres over smuget, til vinduet rett over."], ["4. Asta lytter og venter.", "Hun visste at noen skulle svare."], ["5. Klokka er den samme på skiltet.", "Faren til Asta var urmakeren."]], t: "De fem sporene" },
    visa("takk_for_sang", { b: 660, t: "Den siste sangen på konserten" }),
    { gjor: "**Slik gjør dere:** Klapp i hånda til en ved siden av dere på «Klapp i hånda», og nikk på «nikk farvel». Nynn melodien én gang til uten ord mens dere går ut av rommet, svakere og svakere.", navn: "Gå ut syngende" }],
  oppg: [
    O(2, "Hvor er tappene på valsen til Eivind? Sett prikker der hans dåse spiller. Husk at den er stille først.", tomrull(16, { h: 36 }), "De åtte første rutene er tomme. Så kommer G, E, G, E, F-E, F-D og en lang C."),
    O(4, "Lag et nytt vers til «Er du våken?». Spørsmålet har først 4 og så 5 stavelser. Det har svaret også.", ark(1000, 260, ["Spør:", "", "Svar:", ""].map((t, i) => TX(16, 48 + i * 62, t, { s: 30, a: "start" }) + Array.from({ length: i % 2 ? 5 : 4 }, (_, k) => R(130 + k * 170, 8 + i * 62, 160, 54, i < 2 ? "#fff6dc" : "#eaf6ee", 10, 2.4)).join("")).join(""), "Fire rader med ruter til stavelser: fire, fem, fire og fem"), "For eksempel: «Er du mett nå? Vil du ha litt mer? Jeg er mett nå. Jeg vil ikke mer.»", { fri: true }),
    O(5, "Lag en hemmelig melodi sammen med en venn. Den ene lager spørsmålet, og den andre lager svaret. Når skal dere bruke den?", tomrull(16, { h: 36 }), "", { fri: true })] }],
  sam: ["Et **program** er planen for en konsert. Øv mest på start og slutt.", "Vi kan **ta opp** lyder og sette dem sammen til musikk. Spør om lov før du tar opp andre.", "Et godt publikum lytter, også når det er stille.", "**Løsningen:** Spilledåsen spurte, og den andre dåsen svarte. De to hørte sammen, akkurat som Asta og Eivind."],
  samf: slutten() },
{ navn: "Å slå opp i", laer: ["finne tegn, toner og ord når du trenger dem", "finne igjen en sang du likte"],
  inn: ["Her står alt samlet. Bruk det når du lager din egen musikk."],
del: [
{ navn: "Tegn og toner",
  inn: ["Tegnene er korte beskjeder til den som skal spille. Noen sier hvor lenge en tone varer. Andre sier hvilken tone det er, eller hvor sterk den skal være. Du trenger ikke bruke alle på én gang.",
    { f: RU("12H0", { under: true }), t: "**ta** er ett slag. **ti-ti** er to raske på ett slag. **ta-a** varer i to slag. **Pause** er ett slag helt stille." },
    { f: ark(1000, 150, [["Marsj: én, to", [1, 0, 1, 0], 6, 420], ["Vals: én, to, tre", [1, 0, 0, 1, 0, 0], 440, 554]].map(([t, l, x, b]) => R(x, 6, b, 138, "#fbfdff", 14, 2.4) + TX(x + b / 2, 44, t, { s: 29 }) + l.map((q, i) => C(x + b / l.length * (i + .5), 100, q ? 24 : 13, q ? "#c8372d" : "#3b82f6", 2.4)).join("")).join(""), "Marsj: stort, lite, stort, lite. Vals: stort, lite, lite, stort, lite, lite"), t: "Store røde er **tunge** slag. Små blå er **lette** slag." },
    { f: trapp({ alt: "Tonetrappa C, D, E, F og G" }), t: "**Tonetrappa.** C er mørkest og er hjemme." },
    { f: F.klaver({ fra: "C4", til: "C5", navn: true }), t: "Tonene på et **piano**. C ligger rett til venstre for to svarte." },
    { f: ark(1000, 170, [["opp", "sterkere"], ["ned", "svakere"], ["bratt", "brått sterkt"], ["stopp", "brått svakt"]].map(([k, t], i) => kile(k, 125 + i * 250, 60, 200, 80) + TX(125 + i * 250, 146, t, { s: 27 })).join(""), "Fire tegn for styrke: sterkere, svakere, brått sterkt og brått svakt"), t: "Tegn for **styrke**" },
    { f: ark(1000, 210, [["tre", "tre"], ["metall", "metall"], ["skinn", "skinn"], ["streng", "strenger"], ["luft", "luft"]].map(([k, t], i) => G(100 + i * 200, 78, 1.2, stoff(k)()) + TX(100 + i * 200, 180, t, { s: 28 })).join(""), "Fem ting som lager lyd: tre, metall, skinn, strenger og luft"), t: "Hva lager lyden?" },
    { f: rull([], { n: 16, navn: true, h: 36, alt: "Tomme ruter til en egen melodi på seksten slag" }), t: "Tomme ruter. Tegn av dem på et ark, så kan du lage så mange melodier du vil." }],
  oppg: [O(2, "Lag en hel side musikk. Velg takt, skriv en rytme på åtte slag, gi den toner fra trappa, og tegn styrken under. Bruk sidene her når du lurer på noe.", ark(1000, 330, ["takt:", "rytme:", "toner:", "styrke:"].map((t, i) => R(6, 6 + i * 81, 988, 74, i % 2 ? "#fff" : "#f3f8fd", 12, 2.2) + TX(26, 54 + i * 81, t, { s: 30, a: "start" })).join(""), "Fire tomme rader: takt, rytme, toner og styrke"), "For eksempel: Marsj. Rytme: ta ta ti-ti ta, ta ta ta-a. Toner: C D E-F G, E D C. Styrke: svakt først, så sterkere.", { fri: true })] },
{ navn: "Ord og sanger",
  inn: [
    "Hver sang, regle og dans i boka står i ett av kapitlene. Her er de ordnet etter hva du har lyst til.",
    SANGTAB,
    { tab: [["Hvor fort? (tempo)", "Hvor sterkt? (styrke)", "Hva slags lyd? (klang)"], ["langsomt", "svakt", "lys eller mørk"], ["rolig", "midt imellom", "myk eller hard"], ["raskt", "sterkt", "lang eller kort"], ["fortere og fortere", "sterkere og sterkere", "blank, rusten, hul, varm …"]], t: "Ord å velge mellom når du forteller om musikk" }],
  oppg: [O(1, "Hvilke tre sanger likte du best? Skriv dem, og si «fordi» til noen. Mangler det en sang på lista? Skriv den også!", "", "", { linjer: 4 })] }],
  sam: ["Du kan lese og lage rytmer, finne toner og fortelle hva du hører.", "Sangene er dine nå. Lær dem bort!"] }];
}];
