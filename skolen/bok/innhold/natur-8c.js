/* Naturfag 8, kapittel 3: kjemiske reaksjoner. Syretesten gjøres torsdag 12. november 2026.
   Skorpa på klumpen: CaCO3 (bruser med eddik, gassen blakker kalkvann). Kjernen, på størrelse med en hasselnøtt: Ca(OH)2 (bruser ikke, og løst i vann ER det kalkvann).
   Platene var 11,0 mm nye. Midtskips er det 4,1 mm igjen, ved de hvite klumpene 8,5 mm (107 år: 6,9 mm = 0,064 mm/år og 2,5 mm = 0,023 mm/år). */
{
const { S, SJO, DYP, BLEK, RUST, KALK, GUL, GRONN, ROD, BLA, GRA, BUNN, KULL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, vrakplan } = BOKER["natur-8"].v;

const boks = (o, x = {}) => F.partikkelboks(o, { r: 15, b: 190, ...x });
/* En hel reaksjon som partikler på én linje: [[{ CH4: 1 }, "metan"], …], pil etter ledd nr. etter */
const reaksjon = (ledd, etter, alt) => { const n = ledd.length, b = 150, gap = 38, W = n * b + (n - 1) * gap; return fig(W, 160, ledd.map(([o, t], i) => { const x = i * (b + gap); return inn(boks(o, { r: 19, fro: 3 + i }), x, 4, b, 106) + TX(x + b / 2, 136, t, { s: 19 }) + (i ? i === etter ? pil(x - gap + 3, 57, x - 4, 57, S, 3.4) : TX(x - gap / 2, 66, "+", { s: 30 }) : ""); }).join(""), alt, Math.min(660, W * .92)); };
const begerkurver = () => diagram({ b: 540, h: 290, x: [0, 10, 2], y: [0, 40, 10], xn: "tid (minutter)", yn: "temperatur (°C)", serier: [{ p: [[0, 20], [1, 27], [2, 32], [3, 34], [5, 32], [7, 29.5], [10, 27]], f: ROD, navn: "eksoterm", sted: [7.4, 32.5], punkt: false }, { p: [[0, 20], [1, 13], [2, 9], [3, 7.5], [5, 9], [7, 11], [10, 13.5]], f: BLA, navn: "endoterm", sted: [7.4, 6.2], punkt: false }], alt: "To kurver som starter på 20 grader. Den røde stiger til 34 grader og synker sakte. Den blå synker til 7 grader og stiger sakte igjen", maks: 500 });
/* Hvorfor rust går fort i saltvann: jern gir elektroner ett sted, oksygenet tar dem et annet */
const rustdraape = () => fig(640, 268, P("M60 178C70 70 190 26 320 26C450 26 570 70 580 178Z", "#b5d8e8", 2.4) + R(0, 178, 640, 86, "#8d959c", 0, 0) + P("M250 178C264 214 292 226 320 226C348 226 376 214 390 178Z", "#b5d8e8", 2) + strek("M0 178H250M390 178H640", S, 2.4) + R(0, 178, 640, 86, "none", 0, 2)
  + C(320, 156, 21, "#e39a5e") + TX(320, 162, "Fe²⁺", { s: 17 }) + pil(320, 212, 320, 181, S, 2.4) + pil(290, 244, 168, 244, BLA, 3) + pil(350, 244, 472, 244, BLA, 3) + TX(320, 252, "elektroner", { s: 18, f: "#fff", halo: "#4a5159" }) + pil(150, 238, 140, 186, BLA, 3) + pil(490, 238, 500, 186, BLA, 3)
  + [[134, 146], [506, 146]].map(([x, y]) => C(x, y, 22, "#fff") + TX(x, y + 6, "OH⁻", { s: 17 })).join("") + pil(60, 40, 112, 108, ROD, 2.8) + pil(580, 40, 528, 108, ROD, 2.8) + TX(56, 30, "O₂", { s: 20, f: ROD }) + TX(584, 30, "O₂", { s: 20, f: ROD }) + P("M196 118c14 -14 34 -14 46 -2c14 -8 30 6 22 18c-10 14 -62 14 -72 2c-6 -8 -2 -14 4 -18Z", RUST, 2) + P("M392 118c14 -14 34 -14 46 -2c14 -8 30 6 22 18c-10 14 -62 14 -72 2c-6 -8 -2 -14 4 -18Z", RUST, 2) + TX(320, 84, "rust legger seg her", { s: 18 }) + pil(276, 90, 246, 110, S, 2) + pil(364, 90, 394, 110, S, 2) + TX(84, 214, "jern", { s: 19, f: "#fff", halo: "#4a5159" }) + TX(320, 56, "saltvann", { s: 18, v: 500 }),
  "En saltvannsdråpe på en jernplate. I midten går jern ut i vannet som ioner. Elektronene går gjennom platen til kantene, der oksygen tar imot dem", 600);
const plater = () => { const pl = (y, navn, mm, f, t) => TX(0, y + 21, navn, { s: 18, a: "start" }) + R(230, y, 28 * 11, 30, "#fff", 0, 1.4, GRA, 'stroke-dasharray="5 5"') + R(230, y, 28 * mm, 30, f, 0, 2) + TX(230 + 28 * 11 + 12, y + 21, t, { s: 18, a: "start" }); return fig(640, 152, pl(4, "Nye plater, 1897", 11, "#7d858d", "11,0 mm") + pl(58, "Ved de hvite klumpene", 8.5, "#a8724e", "8,5 mm") + pl(112, "Midtskips", 4.1, RUST, "4,1 mm"), "Tykkelsen på platene i skroget. Nye var de 11 millimeter. Ved de hvite klumpene er det 8,5 millimeter igjen, midtskips bare 4,1", 580); };
const kalkvannstest = () => { const glass = (x, y, f) => P(`M${x - 46} ${y}V${y + 92}H${x + 46}V${y}`, "none", 2.6) + R(x - 44, y + 30, 88, 60, f, 0, 0); return fig(560, 224, P("M74 72H126V104L160 190H40L74 104Z", "#fff") + P("M62 134L40 190H160L138 134Z", "#f3e8bf", 0) + [[78, 176, 15], [104, 180, 12], [124, 174, 10]].map(([x, y, r]) => E(x, y, r, r * .8, KALK, 1.8)).join("") + seri(12, i => C(68 + (i * 29) % 66, 168 - (i * 17) % 40, 3, "#fff", 1.2)) + P("M74 72H126V104L160 190H40L74 104Z", "none") + R(72, 60, 56, 16, "#8a6a4a", 3) + strek("M100 66V24H330V176", S, 9) + strek("M100 66V24H330V176", "#e9eef1", 5) + glass(330, 108, "#eef1ee") + seri(6, i => C(330 + [4, -10, 12, -4, 8, -14][i], 186 - i * 8, 3.4, "#fff", 1.4)) + TX(178, 152, "skorpe\nog eddik", { s: 18, a: "start" }) + TX(390, 146, "kalkvann:\nklart først,\nså melkehvitt", { s: 18, a: "start" }) + TX(216, 16, "gass", { s: 18 }), "En kolbe med eddik og biter av skorpa. Gassen går gjennom et rør og ned i et glass med kalkvann, som blir melkehvitt", 520); };
const kalkring = () => { const k = (x, y, t, f) => R(x, y, 190, 72, f, 8, 2.4) + TX(x + 95, y + 31, t, { s: 19 }); return fig(640, 300, k(225, 4, "kalkstein\nCaCO₃", KALK) + k(430, 214, "brent kalk\nCaO", "#f3d9b0") + k(20, 214, "lesket kalk\nCa(OH)₂", "#d8e6ee") + strek("M420 44C510 56 536 120 530 196", ROD, 4) + pil(531, 190, 528, 210, ROD, 4) + strek("M424 252H240", BLA, 4) + pil(236, 252, 214, 252, BLA, 4) + strek("M112 210C106 120 136 60 206 46", GRONN, 4) + pil(202, 47, 221, 43, GRONN, 4) + TX(500, 104, "varme\nCO₂ går ut", { s: 18, a: "end", f: ROD }) + TX(322, 236, "vann, gir varme", { s: 18, f: BLA }) + TX(140, 104, "CO₂ går inn\nvann går ut", { s: 18, a: "start", f: "#25633a" }), "Kalkstein varmes til brent kalk mens karbondioksid går ut. Brent kalk og vann blir til lesket kalk. Lesket kalk tar opp karbondioksid og blir til kalkstein igjen", 480); };
const klumpsnitt = () => fig(520, 224, P("M50 128C40 66 104 24 172 26C246 28 290 72 282 128C274 184 214 206 156 202C96 198 58 176 50 128Z", KALK, 2.6) + seri(46, i => { const a = i * 2.4, q = .42 + (i * 37 % 50) / 100; return strek(`M${rd(166 + 104 * q * Math.cos(a))} ${rd(115 + 78 * q * Math.sin(a))}l${rd(5 * Math.cos(i * 1.7))} ${rd(5 * Math.sin(i * 1.7))}`, "#b9b09a", 2); }) + E(164, 119, 26, 18, "#ffffff", 2) + seri(5, i => C(58 + i * 52, 60 - [(-16), 24, 32, 26, -4][i], 7, "none", 2.4, "#9b9484")) + pil(326, 62, 262, 84) + TX(334, 58, "hard skorpe:\nbruser med eddik", { s: 18, a: "start" }) + pil(326, 142, 194, 122) + TX(334, 140, "myk, hvit kjerne:\nbruser ikke", { s: 18, a: "start" }), "Klumpen delt i to. Ytterst er en tykk, hard skorpe. Helt inne er en myk, hvit kjerne på størrelse med en hasselnøtt", 480);
const flaskevekt = () => fig(560, 236, [[90, "1. Skilt", "318,4", false, true], [280, "2. Reagert", "318,4", true, true], [470, "3. Åpnet", "316,1", true, false]].map(([x, t, g, b, k]) => R(x - 60, 156, 120, 40, "#dfe5ea", 6) + R(x - 40, 164, 80, 24, "#22343f", 3, 1.4) + TX(x, 183, g + " g", { s: 17, f: "#bfe6c9" }) + P(`M${x - 28} 154V74C${x - 28} 56 ${x - 10} 54 ${x - 10} 36H${x + 10}C${x + 10} 54 ${x + 28} 56 ${x + 28} 74V154Z`, "#f4fafc") + R(x - 27, 122, 54, 31, "#f3e8bf", 0, 0) + (b ? seri(8, i => C(x - 20 + (i * 13) % 40, 146 - (i * 11) % 24, 2.6, "#fff", 1.1)) : R(x - 9, 60, 18, 14, "#fff", 2, 1.8)) + (k ? R(x - 13, 24, 26, 13, ROD, 3) : pil(x, 30, x, 6, GRA, 2.6)) + TX(x, 222, t, { s: 19 })).join(""), "Tre flasker på vekt. Før og etter reaksjonen viser vekta 318,4 gram når korken er på. Når korken skrus av, synker tallet til 316,1", 540);
const V3 = { klumpsnitt, reaksjon }; Object.assign(BOKER["natur-8"].v, V3);

BOKER["natur-8"].mer = [...(BOKER["natur-8"].mer || []), () => [
/* ==================== 3 KJEMISKE REAKSJONER ==================== */
{ navn: "Kjemiske reaksjoner", f: rustdraape(),
  laer: ["kjenne igjen en kjemisk reaksjon og skille den fra en fysisk endring", "forklare rust og forbrenning, og hvorfor forbrenning betyr så mye for oss", "skrive og balansere enkle reaksjonslikninger", "bruke loven om massebevaring til å forklare og regne"],
  inn: [
    `Da «Hauktind» ble bygd i 1897, var skroget 11 millimeter tykt stål. I november 2026 måler Henrik tykkelsen med ultralyd fra ROV-en. Midtskips er det 4,1 millimeter igjen. Resten er ikke slitt bort. Det har *reagert*.

Et vrak er en kjemisk reaksjon som har pågått i over hundre år. Den går langsomt nok til at du kan svømme rundt i den. Forbrenningen i kjelen som en gang drev skipet, var en annen, og den gikk så fort at den lyste.

Fredag 14. februar 1919 var det enda en: et brak, og så en flamme som brant *på vannet* i timevis. Hva slags reaksjon var det? Det vet vi ikke ennå. Men etter dette kapitlet kan du stille mye bedre spørsmål om den.`
  ],
  del: [
  { navn: "Når nye stoffer blir til", ferd: ["nf8-reaksjoner"], km: "KM13861", antall: [1, 1, 1, 2, 1], inn: [
    `Is som smelter, er fortsatt vann. Sukker som knuses, er fortsatt sukker. Slike forandringer kalles **fysiske endringer**: Partiklene får en ny plass eller fart, men de er de samme.

I en **kjemisk reaksjon** blir stoffene borte, og nye oppstår. Bindinger mellom atomer brytes, atomene bytter partnere, og nye bindinger dannes. Stoffene du starter med, heter **reaktanter**. De du ender med, heter **produkter**.

Du kan ikke se atomene, så du må lete etter tegn:

- fargen endrer seg uten at du har tilsatt farge
- det kommer gass (bobler eller lukt)
- et fast stoff dannes i en klar væske
- temperaturen stiger eller synker av seg selv
- det kommer lys

Tegnene er spor, ikke bevis. Kokende vann bobler uten at det er noen reaksjon. Boblene er vanndamp, og kjøler du den ned, får du vann igjen. Det avgjørende spørsmålet er alltid: *Er det blitt et nytt stoff?*

### Varme inn eller ut

Det koster energi å bryte bindinger, og det frigjøres energi når nye dannes. Regnskapet kan ende begge veier.`,
    { f: begerkurver(), t: "To reaksjoner i hvert sitt glass, begge ved 20 °C fra start. Etterpå nærmer de seg romtemperatur igjen." },
    `En reaksjon som gir fra seg varme, kalles **eksoterm**. En som tar varme fra omgivelsene, kalles **endoterm**. En engangspose som blir iskald når du klemmer på den, bruker et endotermt trinn. Bål, stearinlys og kroppen din er eksoterme.

Selv en eksoterm reaksjon trenger ofte en dytt for å komme i gang. Ved tar ikke fyr av seg selv i romtemperatur, selv om det er nok oksygen. Først må noen bindinger brytes, og det krever varme fra en fyrstikk. Når det brenner, varmer flammen opp resten.

### Rust

At et metall reagerer med omgivelsene og blir brutt ned, heter **korrosjon**. Når metallet er jern, kaller vi det rust. Jern ruster når det har både vann og oksygen. Mangler det ene, skjer det ingenting.`,
    { f: F.bilde("rust", { navn: true, anim: false }), t: "Tre glass etter noen uker. Kokt vann har mistet det meste av lufta, og oljen stenger ny luft ute." },
    `Figuren først i kapitlet viser hva som skjer. Jernatomer gir fra seg elektroner og går ut i vannet som ioner. Elektronene vandrer gjennom metallet til et sted der det er oksygen. Der blir de tatt imot av oksygen og vann, som blir til hydroksidioner, OH⁻. Jernionene reagerer så videre til det brune stoffet vi kaller rust.

For at dette skal gå rundt, må ladninger kunne bevege seg i vannet også. I saltvann er det fullt av ioner som kan ta seg av den jobben. Derfor ruster biler ved sjøen fortere enn i innlandet.

Rust er porøs og flasser av. Under ligger det nytt jern klart. Aluminium oppfører seg annerledes. Det reagerer også med oksygen, men får en tett hinne som stopper reaksjonen. Vil du beskytte jern, må du stenge ute vann og luft med maling, olje eller et lag av et annet metall.`,
    { gjor: "**Du trenger:** stålull uten såpe, eddik, et høyt, smalt glass, ei dyp skål, vann, tusj og hansker.\n\n1. Ta på hansker. Legg en dott stålull i eddik i ett minutt. Klem ut det meste. Eddiken fjerner beskyttelsen på stålet.\n2. Trykk dotten fast i bunnen av glasset. Snu glasset på hodet i skåla, med 2 cm vann i.\n3. Merk av vannhøyden *inni* glasset. Vent til neste dag.\n4. Merk på nytt. Hvor stor del av glasset har vannet fylt?\n\n**Det du ser:** Stålulla er blitt brun, og vannet har steget omtrent en femdel opp i glasset.\n\n**Forklaringen:** Jernet har bundet oksygenet i lufta. Omtrent 21 % av lufta er oksygen, og vannet har tatt den plassen.\n\n**Sikkerhet:** Stålull gir fine fliser i fingrene. Hold den unna batterier og åpen flamme, for den brenner lett.", navn: "Forsøk: Rust som spiser luft" },
    `### Forbrenning

Når et stoff reagerer raskt med oksygen og gir varme og lys, kaller vi det **forbrenning**. Stearin er bygd av karbon og hydrogen (og litt oksygen). Med nok oksygen blir karbonet til karbondioksid og hydrogenet til vann.`,
    { f: F.bilde("forbrenning", { navn: true, anim: false }) },
    `Blir det for lite oksygen, er forbrenningen **ufullstendig**. Da får ikke alle karbonatomene to oksygenatomer hver. Noen får ett, og det blir karbonmonoksid, CO. Andre får ingen, og det blir **sot**, som er nesten rent karbon.

De glødende sotpartiklene er det som får en flamme til å lyse gult. En gass med mye karbon brenner derfor med en *lys* og *sotende* flamme, mens en gassbrenner med god lufttilførsel har en blå flamme som nesten ikke synes.`,
    { regel: "**Karbonmonoksid (CO)** er en gass uten farge, lukt og smak. Den tar plassen til oksygenet i blodet. Bruk aldri grill eller primus i telt, bod eller andre lukkede rom, heller ikke når glørne ser døde ut. Tegn er hodepine, kvalme og døsighet. Få alle ut i frisk luft, og ring 113.", navn: "Livsfarlig og usynlig" },
    `### Hvorfor forbrenning betyr så mye

Uten kontrollert ild ville vi verken hatt kokt mat, brent leire, jern eller glass. «Hauktind» gikk på kull: Kullet brant under kjelen, vannet ble til damp, og dampen dyttet på stemplene. De fleste biler, fly og kraftverk i verden brenner fortsatt noe. Reaksjonen er den samme hver gang, og hver gang kommer det karbondioksid ut.

Kroppen din gjør også noe lignende. I cellene reagerer sukker med oksygen og blir til karbondioksid og vann. Det går i mange små trinn og uten flamme, og heter **celleånding**. Den møter du i neste kapittel.`,
    { tenk: "I sjøforklaringen står det at det «brændte en lys, sotende flamme paa vandet». Hva forteller «lys» og «sotende» deg om stoffet som brant?", svar: "Flammen lyste fordi det var glødende sot i den. Sot er karbon. Stoffet som brant, må altså ha inneholdt mye karbon, og det må ha vært mer enn oksygenet i lufta rakk å forbrenne helt." }
  ], oppg: [
    { grad: 1, sp: "Kjemisk reaksjon eller fysisk endring?\n\na) Et egg stekes.\n\nb) Smør smelter.\n\nc) En spiker ruster.\n\nd) Vann koker.", svar: "a) kjemisk b) fysisk c) kjemisk d) fysisk" },
    { grad: 2, sp: "Hva må til for at jern skal ruste? Skriv tre måter å beskytte en sykkelkjede eller et sykkelstyre på, og hva de stenger ute.", svar: "Vann og oksygen. Olje, maling eller lakk og et belegg av et annet metall (sink, krom) stenger begge deler ute. Å holde sykkelen tørr stenger vannet ute." },
    { grad: 3, sp: "Forklar hvorfor flammen på et stearinlys er gul, mens flammen på en gassplate er blå.", svar: "I stearinlyset er det for lite oksygen inne i flammen. Det blir sotpartikler som gløder gult. Gassplata blander gass og luft på forhånd, så nesten alt karbonet brenner helt. Da er det lite sot, og flammen er blå." },
    { grad: 4, sp: "Et vrak på 38 meter ruster ikke like fort overalt. Forklar hvorfor det kan gå fortere der strømmen er sterk, og saktere der skroget er begravd i leire.", svar: "Strømmen fører med seg nytt, oksygenrikt vann og sliter løs rust, så nytt jern kommer fram. I leira er vannet stillestående, og oksygenet blir raskt brukt opp. Da stopper det meste av reaksjonen." },
    { grad: 5, sp: "Platene på vraket var 11,0 mm tykke. Etter 107 år er det 4,1 mm igjen midtskips og 8,5 mm ved de hvite klumpene.\n\na) Hvor mye har forsvunnet per år på de to stedene?\n\nb) Når er platene midtskips borte hvis farten holder seg?\n\nc) Hvorfor er svaret i b usikkert?", f: plater(), bred: true, svar: "a) Midtskips: 6,9 mm : 107 år = 0,064 mm per år. Ved klumpene: 2,5 mm : 107 år = 0,023 mm per år. b) 4,1 mm : 0,064 mm per år = omtrent 64 år. c) Farten er et gjennomsnitt og har trolig ikke vært lik hele tiden. Vraket kan også falle sammen lenge før platene er helt borte." },
    { grad: 5, sp: "En elev blander to klare væsker, og det kommer et hvitt, fast stoff. En annen elev sier at det bare er noe som var løst fra før, og som har krystallisert. Foreslå et forsøk som kan avgjøre hvem som har rett.", svar: "For eksempel: Filtrer ut det hvite stoffet, vask det og prøv å løse det i vann igjen. Er det et av de opprinnelige stoffene, bør det løse seg slik de gjorde. Løser det seg ikke, er det et nytt stoff. De kan også måle smeltepunkt eller massetetthet, eller avkjøle hver av væskene for seg og se om noe av dem krystalliserer alene." }
  ] },

  { navn: "Språket for reaksjoner", ferd: ["nf8-formler"], km: "KM13861", antall: [1, 1, 2, 1, 1], inn: [
    `«Metan og oksygen blir til karbondioksid og vann.» Setningen er riktig, men den sier ikke hvor *mye* av hvert. En kokk ville bedt om mengdene. Kjemikere skriver oppskriften som en **reaksjonslikning**.`,
    { regel: "$$\\text{reaktanter}\\;\\rightarrow\\;\\text{produkter}$$\n\nPila leses «blir til». Pluss leses «og».\n\nEn likning er **balansert** når det er like mange atomer av hvert slag på begge sider.", navn: "Reaksjonslikning" },
    `Atomer kan ikke forsvinne eller bli til i en kjemisk reaksjon. Derfor *må* det være like mange på begge sider. Se på forbrenningen av metan, som er det meste av naturgassen fra Nordsjøen:`,
    { f: reaksjon([[{ CH4: 1 }, "metan"], [{ O2: 2 }, "oksygen"], [{ CO2: 1 }, "karbondioksid"], [{ H2O: 2 }, "vann"]], 2, "Ett metanmolekyl og to oksygenmolekyler blir til ett karbondioksidmolekyl og to vannmolekyler"), stor: true },
    { eks: "Balanser likningen for forbrenning av metan: CH₄ + O₂ → CO₂ + H₂O.", los: ["**Tell karbon:** 1 til venstre, 1 til høyre. Det stemmer.", "**Tell hydrogen:** 4 til venstre, 2 til høyre. Sett 2 foran vann: CH₄ + O₂ → CO₂ + **2** H₂O.", "**Tell oksygen til slutt:** 2 til venstre. Til høyre er det 2 i CO₂ og 2 i vannet, altså 4. Sett 2 foran O₂.", "**Ferdig:** CH₄ + 2 O₂ → CO₂ + 2 H₂O", "**Kontroll:** C 1 = 1, H 4 = 4, O 4 = 4."] },
    `Tallet foran formelen heter **koeffisient**. Den gjelder hele formelen: 2 H₂O er to vannmolekyler, til sammen fire hydrogen og to oksygen. Står det ikke noe tall, er det én.`,
    { feil: "«Det mangler ett oksygen til høyre, så jeg skriver H₂O₂ i stedet for H₂O.»", rett: "Du kan aldri endre tallene *inni* en formel. Da får du et annet stoff. H₂O₂ er hydrogenperoksid, som brukes til å bleke hår. Du kan bare endre *hvor mange* molekyler det er, altså tallet foran." },
    { regel: "1. Skriv riktige formler for alle stoffene.\n2. Begynn med metaller og karbon.\n3. Ta så hydrogen.\n4. Ta oksygen til slutt, for det finnes ofte flere steder.\n5. Tell alt én gang til. Kan alle koeffisientene deles på samme tall, så gjør det.", navn: "Slik balanserer du" },
    { eks: "Jern reagerer med oksygen og blir til jernoksid, Fe₂O₃. Balanser likningen Fe + O₂ → Fe₂O₃.", los: ["**Jern:** Det er 2 til høyre. Vi venter litt, for oksygenet lager trøbbel.", "**Oksygen:** Til venstre kommer det i par, til høyre tre og tre. Det minste tallet som passer med begge, er 6.", "**6 oksygen:** 3 O₂ til venstre og 2 Fe₂O₃ til høyre.", "**Jern igjen:** 2 Fe₂O₃ har 4 jern. Sett 4 foran Fe.", "**Ferdig:** 4 Fe + 3 O₂ → 2 Fe₂O₃. Kontroll: Fe 4 = 4, O 6 = 6. (Ekte rust har dessuten bundet vann.)"] },
    `### Fast, flytende, gass eller løst

Bokstavene i parentes forteller hvordan stoffet er: **(s)** er fast stoff, **(l)** er væske, **(g)** er gass, og **(aq)** er løst i vann. De kommer av *solid*, *liquid*, *gas* og det latinske *aqua*.

Forskjellen kan være viktig. H₂O(g) er damp, og den tar 1700 ganger så stor plass som H₂O(l). Det er det som driver en dampmaskin. Og det er det som gjør en dampkjel farlig.

### Kalkens tre reaksjoner

Du kan nå lese det som skjer i en murers verden. Kalkstein varmes i en ovn til over 900 °C:

$$\\text{CaCO₃(s)}\\;\\rightarrow\\;\\text{CaO(s)}+\\text{CO₂(g)}$$

Det hvite stoffet som blir igjen, heter **brent kalk**. Tilsetter mureren vann, blir blandingen kokende varm:

$$\\text{CaO(s)}+\\text{H₂O(l)}\\;\\rightarrow\\;\\text{Ca(OH)₂(s)}$$

Nå er det **lesket kalk**. Den blandes med sand til mørtel og legges mellom steinene. I årene som følger, tar den opp karbondioksid fra lufta og blir hard:

$$\\text{Ca(OH)₂(s)}\\;+\\;\\text{CO₂(g)}$$
$$\\rightarrow\\;\\text{CaCO₃(s)}+\\text{H₂O(l)}$$

Dermed er kalken tilbake der den begynte. Mange middelalderkirker holdes sammen av denne ringen.`,
    { f: F.flyt(["Kalkstein **CaCO₃** varmes, og CO₂ går ut", "Brent kalk **CaO** får vann og blir kokende varm", "Lesket kalk **Ca(OH)₂** tar opp CO₂", "Kalkstein **CaCO₃** igjen"]) },
    { gjor: "Lag atomer av modellkitt, perler eller papirsirkler: 4 svarte (karbon), 12 hvite (hydrogen) og 14 røde (oksygen).\n\nBygg reaktantene i C₂H₄ + O₂ → CO₂ + H₂O. C₂H₄ er eten, som får bananer til å modnes. Ta dem fra hverandre, og bygg produktene. Hent nye O₂-molekyler til alt går opp uten rester.\n\nSkriv likningen. Prøv deretter 2 C₂H₆ + 7 O₂, og se om du har nok atomer.", navn: "Balanser med hendene" }
  ], oppg: [
    { grad: 1, sp: "Hvor mange atomer av hvert slag er det i\n\na) 3 CO₂\n\nb) 2 H₂O₂\n\nc) 2 Ca(OH)₂", svar: "a) 3 C og 6 O b) 4 H og 4 O c) 2 Ca, 4 O og 4 H" },
    { grad: 2, sp: "Balanser likningene.\n\na) H₂ + O₂ → H₂O\n\nb) Mg + O₂ → MgO\n\nc) N₂ + H₂ → NH₃", svar: "a) 2 H₂ + O₂ → 2 H₂O b) 2 Mg + O₂ → 2 MgO c) N₂ + 3 H₂ → 2 NH₃" },
    { grad: 3, sp: "Propan, C₃H₈, er gassen i grillen. Skriv og balanser likningen for fullstendig forbrenning.", svar: "C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Kontroll: C 3 = 3, H 8 = 8, O 10 = 6 + 4." },
    { grad: 4, sp: "En elev balanserer slik: 2 Na + Cl₂ → 2 NaCl. En annen skriver: Na + Cl → NaCl. En tredje skriver: 4 Na + 2 Cl₂ → 4 NaCl. Vurder de tre svarene.", svar: "Det første er riktig. Det andre går opp i antall, men klorgass består av molekyler, Cl₂, og ikke enkle atomer. Det tredje har like mange atomer på begge sider, men alle tallene kan deles på 2, så det er ikke forkortet." },
    { grad: 4, sp: "Skriv likningen for ufullstendig forbrenning av metan der karbonet blir til karbonmonoksid, CO, og hydrogenet til vann. Sammenlign oksygenmengden med fullstendig forbrenning.", svar: "2 CH₄ + 3 O₂ → 2 CO + 4 H₂O. For to metanmolekyler trengs det 3 O₂, mens fullstendig forbrenning trenger 4 O₂." },
    { grad: 5, sp: "Konservatoren forteller at en saltsyreløsning brukes til å løse opp kalk: CaCO₃ + HCl → CaCl₂ + H₂O + CO₂. Balanser likningen, sett på (s), (l), (g) og (aq), og forklar hva du ville sett i glasset. (Saltsyre er HCl løst i vann.)", svar: "CaCO₃(s) + 2 HCl(aq) → CaCl₂(aq) + H₂O(l) + CO₂(g). Det faste stoffet blir borte, og det bruser av gassen CO₂. Kalsiumklorid er løst og synes ikke." }
  ] },

  { navn: "Ingenting blir borte", ferd: ["nf8-massebevaring"], km: "KM13861", antall: [1, 1, 1, 1, 2], inn: [
    `Brenner du en vedkubbe på to kilo, sitter du igjen med en neve aske. Hvor ble det av resten? I hundrevis av år var svaret at stoffer *forsvinner* når de brenner.

Franskmannen Antoine Lavoisier satte ikke pris på slike svar. På 1770-tallet gjorde han noe enkelt som få hadde tenkt på: Han lukket beholderen før han varmet den, og veide før og etter. Tinn som ble varmet i en lukket kolbe, ble hvitt og fikk større masse. Men kolben med *alt* innholdet veide akkurat det samme. Metallet hadde altså tatt noe fra lufta. Han kalte det oksygen.

Mye av dette arbeidet gjorde han sammen med Marie-Anne Paulze Lavoisier. Hun førte protokollene, oversatte britenes artikler og tegnet utstyret så nøyaktig at andre kunne gjenta forsøkene.`,
    { regel: "**Massen er like stor før og etter en kjemisk reaksjon.**\n\nAtomene er de samme. De har bare byttet partnere.", navn: "Loven om massebevaring" },
    `### Åpent eller lukket

Loven gjelder alltid. Men vekta di ser bare det som ligger på den. I et **åpent system** kan stoffer komme inn eller gå ut, og oftest er det gass. I et **lukket system** kan ingenting slippe inn eller ut.

Vedkubben er et åpent system. Regnskapet stemmer når du tar med alt: ved og oksygen inn, aske, karbondioksid og vanndamp ut. Det som går opp gjennom pipa, veier mer enn kubben gjorde.`,
    { f: flaskevekt(), t: "Eddik og natron i en brusflaske med kork. Massen er den samme helt til korken skrus av." },
    { gjor: "**Du trenger:** brusflaske av plast (1,5 L) med kork, eddik, natron, kjøkkenpapir, kjøkkenvekt.\n\n1. Hell 1 dl eddik i flaska. Pakk 1 teskje natron i en liten bit kjøkkenpapir.\n2. Vei flaska, korken og pakken sammen. Skriv ned.\n3. Slipp pakken oppi, skru korken på med en gang, og vent til det slutter å bruse. Vei.\n4. Skru korken *sakte* av. Hør. Vei på nytt med korken.\n\n**Det du ser:** Massen er den samme i trinn 2 og 3. Etter at gassen er sluppet ut, er den et par gram mindre.\n\n**Tenk over:** Mange gjør dette med en ballong over flaska i stedet. Da kan vekta vise *litt mindre*, selv om systemet er lukket. Ballongen skyver unna luft, og lufta løfter den litt, slik vann løfter en stein.\n\n**Sikkerhet:** Bruk aldri glassflaske, og ikke mer natron enn dette. Trykket øker. Pek flaska bort fra ansikter, og bruk vernebriller.", navn: "Forsøk: Hold på gassen" },
    `### Å regne med massebevaring

Når du vet massen av alt unntatt ett stoff, kan du regne ut resten. Blandingsforholdet i en reaksjon er alltid det samme. 12 gram karbon trenger 32 gram oksygen og gir 44 gram karbondioksid. Med dobbelt så mye karbon blir alt dobbelt.`,
    { f: fig(640, 116, R(0, 40, 164, 62, "#4b4f58", 4) + TX(82, 78, "12 g karbon", { s: 19, f: "#fff" }) + TX(188, 80, "+", { s: 28 }) + R(212, 40, 190, 62, "#f0c1b4", 4) + TX(307, 78, "32 g oksygen", { s: 19 }) + pil(410, 71, 442, 71, S, 3.4) + R(450, 40, 190, 62, "#cfd8cc", 4) + TX(545, 64, "44 g", { s: 19 }) + TX(545, 88, "karbondioksid", { s: 19 }) + TX(320, 22, "C + O₂ → CO₂", { s: 20 }), "12 gram karbon og 32 gram oksygen blir til 44 gram karbondioksid", 580) },
    { eks: "«Hauktind» brente omtrent 8 tonn kull i døgnet. Kullet var tre firedeler karbon. Hvor mye karbondioksid slapp skipet ut på de fem døgnene fra Bergen?", los: ["**Kull på fem døgn:** 5 · 8 t = 40 t.", "**Karbon:** $\\frac{3}{4}$ av 40 t = 30 t.", "**Forholdet:** 12 g karbon gir 44 g karbondioksid. Da gir 1 g karbon 44 : 12 = 3,67 g.", "**Karbondioksid:** 30 t · 44 : 12 = 110 t.", "**Rimelig?** Utslippet veier nesten tre ganger så mye som kullet. Det ser galt ut, men resten er oksygen fra lufta."] },
    { eks: "En jernspiker på 5,60 g ruster helt i fuktig luft. Rusten veier 8,90 g. Er massen bevart?", los: ["**Økningen:** 8,90 g − 5,60 g = 3,30 g.", "**Hvor kommer den fra?** Jernet har bundet oksygen og vann fra lufta.", "**Regnskapet:** 5,60 g jern + 3,30 g oksygen og vann = 8,90 g rust.", "**Svar:** Ja. Spikeren lå i et åpent system, og 3,30 g kom inn utenfra."] },
    `### Hva «borte» egentlig betyr

Loven har en praktisk side. Ingenting vi kaster, slipper ut eller heller i vasken, *forsvinner*. Atomene finnes fortsatt et sted. Blyet i et gammelt bilbatteri, plasten i havet og karbonet i bensinen har bare flyttet seg eller gått sammen med noe annet. Skal vi bli kvitt et problem, må vi vite hvor atomene tar veien.

Det gjelder også på bunnen av Tangnesfjorden. Av de 11 millimeterne stål ligger det meste fortsatt der, som et rødbrunt lag i sanden rundt skroget.`,
    { tenk: "Et tre på 500 kg vokser opp i en potte på 100 kg jord. Etterpå er det nesten like mye jord igjen i potta. Bryter det med loven om massebevaring?", svar: "Nei. Treet er et åpent system og har tatt inn det meste av massen fra luft og vann: karbondioksid og vann. Mer om det i kapittel 5." }
  ], oppg: [
    { grad: 1, sp: "4 g hydrogen reagerer med 32 g oksygen, og alt blir til vann. Hvor mye vann blir det?", svar: "4 g + 32 g = 36 g" },
    { grad: 2, sp: "100 g kalkstein varmes til den er helt omdannet til 56 g brent kalk. Hvor mye karbondioksid har gått ut?", svar: "100 g − 56 g = 44 g" },
    { grad: 3, sp: "Hvor mye oksygen trengs for å brenne 60 g karbon fullstendig, og hvor mye karbondioksid blir det? Bruk at 12 g karbon trenger 32 g oksygen.", svar: "60 g er 5 ganger 12 g. Oksygen: 5 · 32 g = 160 g. Karbondioksid: 5 · 44 g = 220 g. Kontroll: 60 + 160 = 220." },
    { grad: 4, sp: "Et lys av parafin på 50 g brenner helt opp i et åpent rom. Det gir omtrent 157 g karbondioksid og 64 g vann. Hvor mye oksygen er brukt? Forklar for en som mener at lyset «ble borte».", svar: "157 g + 64 g = 221 g produkter. 221 g − 50 g = 171 g oksygen. Atomene i parafinen finnes fortsatt, men i karbondioksid og vanndamp i lufta. De har bundet seg til oksygen, og derfor veier produktene mer enn lyset gjorde." },
    { grad: 5, sp: "En gruppe har brusetablett og vann i et åpent glass på vekta. Før: 212,6 g. Etter: 211,4 g. De skriver: «Loven om massebevaring gjelder ikke for brusetabletter.» Skriv et svar til gruppa, og et forslag til hvordan de kan vise at de tar feil.", svar: "Glasset er åpent, og 1,2 g karbondioksid har gått ut i lufta. Loven gjelder alt som var med, også gassen. De kan gjøre forsøket i en plastflaske med tett kork og veie før, etter, og når korken er åpnet. Da vil massen være lik til gassen slipper ut." },
    { grad: 5, sp: "Bruk likningen Ca(OH)₂ + CO₂ → CaCO₃ + H₂O. 74 g lesket kalk gir 100 g kalkstein og 18 g vann. Hvor mye karbondioksid er tatt opp? Forklar hvorfor en mur av kalkmørtel blir tyngre de første årene, når vi ser bort fra vannet.", svar: "100 g + 18 g − 74 g = 44 g. For hver 74 g lesket kalk kommer 44 g karbondioksid inn fra lufta, mens 18 g vann går ut. Den tørre mørtelen blir altså 26 g tyngre for hver 74 g lesket kalk." }
  ] },

  { navn: "Test deg selv", km: "KM13861 KM13855", inn: [
    `Oppgaver om reaksjoner ser ofte vanskeligere ut enn de er. Prøv å dele dem i to. Først: Hvilke stoffer var det før, og hvilke er det etterpå? Skriv dem på hver sin side av en pil. Så: Er regnskapet riktig, både i atomer og i gram? Er det noe som mangler, er det nesten alltid en gass.`,
    { eks: "Hydrogenperoksid, H₂O₂, i en flaske blir sakte til vann og oksygen. En flaske med 340 g innhold veier noen måneder senere 336 g. Korken har et lite hull. Skriv likningen, og forklar hva som har skjedd.", navn: "Mønstersvar: hvor ble det av massen?", los: ["**Før og etter:** H₂O₂ → H₂O + O₂.", "**Balanser:** Hydrogen er 2 og 2. Oksygen er 2 mot 3. Prøv med to H₂O₂: 2 H₂O₂ → 2 H₂O + O₂. Nå er det 4 H og 4 O på hver side.", "**Massen:** 340 g − 336 g = 4 g mangler.", "**Forklaringen:** Oksygenet er en gass og har gått ut gjennom hullet. Flaska er et åpent system.", "**Det en god besvarelse har med:** en balansert likning, tallet på det som mangler, og *hvor* det er blitt av. Hullet er dessuten nødvendig. Uten det ville trykket økt."] },
    { eks: "Elevene blander 50 g vann på 20,0 °C med 5 g av et ukjent, hvitt pulver. Temperaturen stiger til 41,5 °C, og det kommer ingen bobler. Hva kan de si om det som skjer, og hva kan de ikke si?", navn: "Mønstersvar: tolke en måling", los: ["**Det de vet:** Temperaturen steg 21,5 °C uten at noen varmet. Det frigjøres altså energi. Prosessen er eksoterm.", "**Det de også vet:** De har ikke sett noen gass.", "**Det de ikke vet:** hvilket stoff det er. Brent kalk passer, men andre stoffer gjør det også. Enkelte salter gir varme bare av å løse seg.", "**Neste steg:** Filtrer, og blås i løsningen. Blir den hvit, tyder det på lesket kalk, og da var pulveret trolig brent kalk."] },
    `### Saken: skorpe og kjerne

Torsdag 12. november. Konservatoren har delt klumpen i to med en fin sag. Ytterst er det en tykk, hard skorpe. Men helt inne ligger en kjerne på størrelse med en hasselnøtt. Den er kritthvit og myk som ost.`,
    { f: klumpsnitt() },
    `Thea drypper eddik på et stykke av skorpa. Det bruser. De leder gassen ned i klart kalkvann, og vannet blir melkehvitt. Slik kjenner man igjen karbondioksid. Skorpa er kalsiumkarbonat, akkurat som de trodde.`,
    { f: kalkvannstest() },
    `Så drypper hun eddik på kjernen. Ingenting. Den løser seg stille opp. De rører et annet korn av den ut i vann og filtrerer. Vannet er helt klart. Idris blåser i det gjennom et sugerør, og det blir hvitt.

«Det der *er* kalkvann,» sier konservatoren. Kalkvann er vann med litt **lesket kalk**, Ca(OH)₂, løst i seg.

Klumpen har altså vært lesket kalk tvers igjennom. Gjennom hundre år har karbondioksid fra sjøvannet gjort den om til kalkstein, utenfra og innover. Skjell og kalkrør er kalsiumkarbonat helt fra starten av, og har ingen slik kjerne. Kaspers hypotese om skjell står svakt.

Men lesket kalk var det heller ikke på lastelisten. Den blir til når noe annet møter vann. Brent kalk er det vanligste, og det var et stoff som gjorde sjøfolk nervøse: Kom det vann til, kunne det bli varmt nok til å tenne på treverket. Ravna skriver det på tavla som ny hypotese. Så setter hun et spørsmålstegn bak.`,
    { snakk: "Ravna sier: «Brent kalk forklarer den leskede kalken. Den forklarer kanskje varme og brann. Men se på likningen: CaO + H₂O → Ca(OH)₂. Hva er det som *ikke* stemmer med vitnene?»\n\nSe på protokollen i kapittel 1, og på det du har lært om forbrenning. Bli enige om hva stoffet i fatene må kunne gjøre når det møter vann.", navn: "Snakk sammen: Hva mangler i likningen?" }
  ], oppg: [
    { grad: 1, sp: "Hva er tegnene på at det skjer en kjemisk reaksjon når Thea drypper eddik på skorpa?", svar: "Det bruser, altså dannes det en gass, og det faste stoffet blir borte." },
    { grad: 2, sp: "Balanser: Al + O₂ → Al₂O₃", svar: "4 Al + 3 O₂ → 2 Al₂O₃" },
    { grad: 3, sp: "Hvorfor måtte de filtrere vannet med kjernen i før Idris blåste i det?", svar: "Biter som ikke hadde løst seg, ville gjort vannet hvitt fra før. Da kunne de ikke sett om det ble hvitt av karbondioksidet." },
    { grad: 3, sp: "En dotter stålull på 3,0 g brenner i luft. Etterpå veier den 3,9 g. Hvor kommer massen fra, og hvor mye oksygen er bundet?", svar: "Fra oksygenet i lufta. 3,9 g − 3,0 g = 0,9 g oksygen er bundet." },
    { grad: 4, sp: "Hvorfor måtte Idris blåse gjennom et sugerør, og hva er likningen for det som skjer i glasset?", svar: "Lufta vi puster ut, har mer karbondioksid enn vanlig luft (omtrent 4 % mot 0,04 %). Ca(OH)₂ + CO₂ → CaCO₃ + H₂O. Kalsiumkarbonatet løser seg nesten ikke, og gjør vannet hvitt. (I et slikt forsøk brukes vernebriller, og man må ikke suge.)" },
    { grad: 4, sp: "Fem kilo brent kalk blir til lesket kalk når vannet kommer til. 56 g brent kalk trenger 18 g vann. Hvor mye lesket kalk blir det av fem kilo?", svar: "56 g + 18 g = 74 g lesket kalk for hver 56 g brent kalk. 5 kg · 74 : 56 = 6,6 kg." },
    { grad: 5, sp: "Skriv et avsnitt der du vurderer hypotesen «Lasten var brent kalk». Ta med det som støtter den, det den ikke kan forklare, og hva du nå ville lett etter.", svar: "Støtter: Brent kalk og vann gir lesket kalk, som er funnet inni klumpen, og reaksjonen gir mye varme. Forklarer ikke: Det dannes ingen gass i reaksjonen CaO + H₂O → Ca(OH)₂. Da kan den ikke forklare at sjøen «kokte» i timevis, at en lys, sotende flamme brant på vannet, eller lukten av hvitløk. Vi må lete etter et stoff som inneholder kalsium, og som med vann gir både lesket kalk og en gass som brenner." },
    { grad: 5, sp: "Bruk loven om at atomer ikke blir til eller forsvinner. Lasten møtte vann og ga Ca(OH)₂ og en gass som brant med sotende flamme. Hvilke grunnstoffer *må* ha vært i lasten? Hvilke kan ha kommet fra vannet?", svar: "Kalsium må ha vært i lasten, for vannet har nesten ikke noe av det. Den sotende flammen viser at gassen inneholdt karbon, og karbon er det ikke i vann. Karbonet må altså også ha kommet fra lasten. Hydrogen og oksygen i den leskede kalken kan ha kommet fra vannet, og det samme kan eventuelt hydrogen i gassen." }
  ] }
  ],
  samf: kalkring(),
  sam: ["I en kjemisk reaksjon brytes bindinger, atomene bytter partnere, og det blir nye stoffer.", "Eksoterme reaksjoner gir fra seg varme. Endoterme tar opp varme.", "Jern ruster når det har både vann og oksygen. Salt gjør at det går fortere.", "Fullstendig forbrenning av stoffer med karbon og hydrogen gir CO₂ og vann. Med for lite oksygen blir det sot og giftig CO.", "I en balansert likning er det like mange atomer av hvert slag på begge sider. Endre bare tallene foran formlene.", "Massen er den samme før og etter. Ser det ikke slik ut, har noe kommet inn eller gått ut.", "12 g karbon og 32 g oksygen gir 44 g karbondioksid."]
}
]];
}
