/* Naturfag 6, kapittel 2: Rust, røre og rødkål. Skilt nr. 52: «Når jern ruster, råtner det bort og blir lettere.» M.F.: «Veide den. Tyngre!»
   Notat 2 om nummer 47: rusten viser at klumpen har jern i seg, men det passer med alle forklaringene. Et spor som passer med alt, avgjør ingenting. */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, skilt, NOTAT, diagram } = BOKER["natur-6"].v;
const ATOM = { H: ["#f4f6fb", 15], O: ["#ff6a55", 22], Fe: ["#a9b0bf", 25], C: ["#4a4f63", 20] };
const at = (x, y, k, s = 1) => C(x, y, ATOM[k][1] * s, ATOM[k][0], 2.6) + TX(x, y + 6, k, { s: 17, f: k === "C" ? "#fff" : S });
// Faseovergang og reaksjon side om side
const toveier = () => { const boks = (x, y, b, h, f) => R(x, y, b, h, f, 14, 0), isbit = (x, y) => P(`M${x - 34} ${y - 22}L${x} ${y - 38}L${x + 36} ${y - 22}V${y + 18}L${x + 2} ${y + 36}L${x - 34} ${y + 18}Z`, "#cfeaf8", 3) + strek(`M${x - 34} ${y - 22}L${x + 2} ${y - 6}L${x + 36} ${y - 22}M${x + 2} ${y - 6}V${y + 36}`, S, 2.4), dam = (x, y) => P(`M${x - 62} ${y + 14}C${x - 60} ${y - 6} ${x - 20} ${y - 2} ${x - 4} ${y - 10}C${x + 20} ${y - 18} ${x + 60} ${y - 4} ${x + 60} ${y + 12}C${x + 56} ${y + 30} ${x - 58} ${y + 32} ${x - 62} ${y + 14}Z`, "#8ecdf0", 3) + strek(`M${x - 20} ${y + 8}C${x} ${y + 2} ${x + 20} ${y + 4} ${x + 34} ${y + 8}`, "#fff", 4);
  const bolle = (x, y) => P(`M${x - 62} ${y - 20}H${x + 62}C${x + 58} ${y + 30} ${x + 30} ${y + 40} ${x} ${y + 40}C${x - 30} ${y + 40} ${x - 58} ${y + 30} ${x - 62} ${y - 20}Z`, "#6fa8d6", 3) + E(x, y - 20, 62, 13, "#fff3cf", 3) + strek(`M${x - 24} ${y - 22}C${x - 10} ${y - 28} ${x + 10} ${y - 16} ${x + 26} ${y - 22}`, "#e6cf8e", 3), vaffel = (x, y) => { let u = ""; for (let i = 0; i < 5; i++) { const v = i * 72 - 90, a = v * Math.PI / 180, px = x + 25 * Math.cos(a), py = y + 25 * Math.sin(a); u += G(px, py, 1.12, P("M0 24C-26 6 -26 -20 -11 -23C-4 -24 0 -18 0 -14C0 -18 4 -24 11 -23C26 -20 26 6 0 24Z", "#d9973f", 3) + strek("M-10 -14L8 6M-15 -4L2 14M10 -14L-8 6M15 -4L-2 14", "#a8641f", 2.6), v + 90); } return u; };
  return fig(720, 220, boks(4, 4, 346, 212, "#eaf4fa") + boks(370, 4, 346, 212, "#fdf0dc") + TX(177, 32, "Faseovergang", { s: 20 }) + TX(543, 32, "Kjemisk reaksjon", { s: 20 }) + isbit(66, 112) + dam(278, 112) + pil(116, 98, 202, 98, "#d9432a", 4.5) + pil(202, 126, 116, 126, "#2f6fe0", 4.5) + TX(159, 84, "smelter", { s: 16, f: "#b5321b" }) + TX(159, 152, "fryser", { s: 16, f: "#2459b8" }) + TX(177, 200, "vann hele tida", { s: 17, v: 600 })
    + bolle(446, 112) + vaffel(640, 110) + pil(520, 108, 584, 108, "#d9432a", 4.5) + TX(552, 92, "varme", { s: 16, f: "#b5321b" }) + TX(543, 200, "nye stoffer, ingen vei tilbake", { s: 17, v: 600 }), "Til venstre smelter en isbit til vann, og vannet kan fryse igjen. Til høyre blir vaffelrøre til en vaffel, uten vei tilbake", 640); };
// 2 H2 + O2 -> 2 H2O med atomer
const ombygging = () => { const h2 = (x, y) => at(x - 13, y, "H") + at(x + 13, y, "H"), o2 = (x, y) => at(x - 19, y, "O") + at(x + 19, y, "O"), h2o = (x, y) => at(x - 25, y + 15, "H") + at(x + 25, y + 15, "H") + at(x, y - 4, "O");
  return fig(660, 214, R(4, 4, 270, 150, "#eef3fb", 14, 0) + R(386, 4, 270, 150, "#eaf6ee", 14, 0) + h2(66, 48) + h2(66, 104) + TX(128, 86, "+", { s: 30 }) + o2(198, 78) + pil(288, 78, 372, 78, S, 5) + h2o(456, 78) + h2o(588, 78) + TX(139, 184, "før: 4 H og 2 O", { s: 19 }) + TX(521, 184, "etter: 4 H og 2 O", { s: 19 }) + TX(139, 208, "hydrogen og oksygen", { s: 15.5, v: 600 }) + TX(521, 208, "vann", { s: 15.5, v: 600 }), "To hydrogenmolekyler og ett oksygenmolekyl blir til to vannmolekyler. Det er fire hydrogenatomer og to oksygenatomer både før og etter", 560); };
const ull = (x, y, f, k) => G(x, y, 1, P("M-52 0C-60 -26 -40 -46 -14 -46C6 -58 44 -50 52 -28C62 -8 52 4 40 4H-38C-46 4 -50 4 -52 0Z", f, 2.6) + seri(9, i => strek(`M${-44 + i * 6} ${-6 - (i * 7) % 26}C${-30 + i * 6} ${-30 + (i * 11) % 30} ${-14 + i * 6} ${-(i * 13) % 34} ${4 + i * 5} ${-14 - (i * 5) % 18}`, k, 2)));
const stalull = () => { const v = (x, t, f, k, u) => inn(F.digitalvekt(t, { ting: "" }), x, 40, 230, 210) + ull(x + 115, 136, f, k) + TX(x + 115, 26, u, { s: 19 }); return fig(560, 246, v(10, "4,0", "#c3c9d4", "#7d8696", "dag 0: ny og blank") + pil(248, 130, 312, 130, S, 5) + v(320, 4.6, "#c56a35", "#7c3a16", "dag 10: rusten og tørr"), "Den samme dotten med stålull på en vekt. Ny og blank veier den 4 gram. Etter ti dager er den rusten og tørr og veier 4,6 gram", 500); };
// Lufta som 100 ruter
const lufta = () => fig(560, 176, seri(100, i => R(6 + (i % 25) * 22, 6 + Math.floor(i / 25) * 22, 20, 20, i < 78 ? "#7fb3e6" : i < 99 ? "#ff6a55" : "#8f97a5", 3, 1.4)) + [["78 nitrogen", "#7fb3e6", 40], ["21 oksygen", "#ff6a55", 220], ["1 andre gasser", "#8f97a5", 390]].map(([t, f, x]) => C(x, 124, 10, f, 2) + TX(x + 18, 130, t, { s: 18, a: "start" })).join("") + TX(280, 164, "Av hundre deler luft er omtrent:", { s: 0.1 }), "Hundre ruter som viser hva lufta består av: 78 deler nitrogen, 21 deler oksygen og 1 del andre gasser", 480);
// Rødkålsaft i fem glass
const kaalglass = () => { const g = (x, p, t, ph) => P(`M${x - 34} 20L${x - 28} 138H${x + 28}L${x + 34} 20`, "#f3f8fc", 0) + P(`M${x - 32.5} 50L${x - 28} 138H${x + 28}L${x + 32.5} 50Z`, F.indikator("rodkal", p), 0) + E(x, 50, 32.5, 6, "#ffffff", 0, S, 'opacity=".35"') + strek(`M${x - 34} 20L${x - 28} 138H${x + 28}L${x + 34} 20`, S, 3) + TX(x, 166, t, { s: 16.5 }) + TX(x, 188, "pH " + ph, { s: 15, v: 600 }); return fig(600, 196, g(60, 2.2, "sitronsaft", "2") + g(180, 3, "eddik", "3") + g(300, 7, "rent vann", "7") + g(420, 8.4, "natron i vann", "8") + g(540, 10, "såpevann", "10"), "Rødkålsaft i fem glass: rød i sitronsaft og eddik, blålilla i rent vann, blå i natronvann og blågrønn i såpevann", 540); };
// Tre snitt: jern, malt jern med ripe, aluminium
const snitt = () => { const del = (x, t, inni) => R(x, 34, 220, 150, "#e9f3fa", 8, 0) + `<g transform="translate(${x} 34)">${inni}</g>` + R(x, 34, 220, 150, "none", 8, 2.4) + TX(x + 110, 24, t, { s: 18 }); const dr = (x, y) => P(`M${x - 28} ${y}C${x - 26} ${y - 20} ${x + 26} ${y - 20} ${x + 28} ${y}Z`, "#8ecdf0", 2);
  const flak = (x, y, v) => G(x, y, 1, P("M-16 0L-6 -7L14 -4L10 4Z", "#b8642c", 1.8, "#6e3413"), v);
  return fig(720, 252, del(6, "jern", R(0, 84, 220, 66, "#a9b0bf", 0, 0) + P("M0 84C20 74 34 92 56 82C80 72 96 94 120 84C146 74 160 92 184 82C200 76 212 84 220 82V104C200 112 186 98 160 106C130 114 118 98 92 108C66 114 44 100 24 108C12 112 6 106 0 108Z", "#b8642c", 2, "#6e3413") + flak(60, 62, -12) + flak(122, 58, 14) + flak(178, 64, -20) + dr(30, 80))
    + del(250, "malt jern med en ripe", R(0, 78, 220, 72, "#a9b0bf", 0, 0) + R(0, 62, 92, 16, "#d9432a", 0, 1.8) + R(124, 62, 96, 16, "#d9432a", 0, 1.8) + P("M80 78H138C146 92 130 104 108 104C84 104 72 92 80 78Z", "#b8642c", 2, "#6e3413") + dr(108, 64))
    + del(494, "aluminium", R(0, 78, 220, 72, "#d5dae3", 0, 0) + R(0, 68, 220, 11, "#f8fafc", 0, 1.8) + dr(110, 68))
    + [["Rusten slipper taket.", "Nytt jern kommer fram."], ["Vannet når jernet", "bare i ripa."], ["En tynn, tett hinne", "beskytter metallet."]].map((l, i) => TX(116 + i * 244, 208, l.join("\n"), { s: 15.5, v: 600 })).join(""), "Tre snitt gjennom metall. Jern får løse rustflak. Malt jern ruster bare i ripa. Aluminium har en tynn og tett hinne", 640); };
// Glasset med stålull på hodet i vann
const oksygenglass = () => { const g = (x, nivaa, ullf, uk, t) => P(`M${x - 92} 150H${x + 92}L${x + 78} 214H${x - 78}Z`, "#8ecdf0", 0) + P(`M${x - 38} ${nivaa}H${x + 38}V206H${x - 38}Z`, "#6dbbe8", 0) + G(x, 62, .62, ull(0, 0, ullf, uk)) + strek(`M${x - 38} 206V30Q${x - 38} 22 ${x - 30} 22H${x + 30}Q${x + 38} 22 ${x + 38} 30V206`, S, 3.4) + strek(`M${x - 96} 136L${x - 78} 214H${x + 78}L${x + 96} 136`, S, 3.4) + strek(`M${x - 50} ${nivaa}H${x + 50}`, "#c0391f", 2.4, 'stroke-dasharray="5 4"') + TX(x, 242, t, { s: 18 }); return fig(480, 250, g(110, 150, "#c3c9d4", "#7d8696", "ved start") + pil(214, 100, 262, 100, S, 4.5) + g(368, 116, "#c56a35", "#7c3a16", "etter tre dager"), "Et glass står opp ned i en bolle med vann. I bunnen av glasset sitter fuktig stålull. Etter tre dager er ulla rusten, og vannet har steget omtrent en femdel opp i glasset", 430); };
BOKER["natur-6"].mer = [...(BOKER["natur-6"].mer || []), () => [

/* ==================== 2 STOFFER ==================== */
{ navn: "Rust, røre og rødkål", f: skilt(52, "Skipsspiker av jern", ["Når jern ruster, råtner det bort", "og blir lettere."], ["Veide en. Den ble tyngre!  M.F."]),
  laer: ["kjenne igjen en kjemisk reaksjon og skille den fra en faseovergang", "forklare hva som skjer med atomene, og hvorfor massen er den samme", "bruke ordene grunnstoff, forbindelse, blanding, formel og pH", "arbeide trygt med stoffer hjemme og på skolen", "undersøke hva som får jern til å ruste, og hvordan vi kan beskytte det"],
  inn: [
    `Spikeren på hylle to er lang som en underarm. Den satt en gang i et skip som gikk på land utenfor Tindvik. Nå er den brun, tykk og ujevn, og i kassa under ligger det et lag med rødbrunt pulver.

– Den ser jo ut som om den har råtnet, sier Tobias.

– Men M.F. har veid en, sier Zahra. – Og den ble *tyngre*.

Kan noe som smuldrer opp, bli tyngre? For å svare på det må du vite hva som egentlig skjer når ett stoff blir til et annet. Du har sett det mange ganger: i vaffeljernet, i peisen og når du løser opp en brusetablett.`
  ],
  del: [
  { navn: "Når stoffer blir til nye stoffer", ferd: ["nf6-reaksjoner"], antall: 1, km: "KM13852", inn: [
    { f: toveier(), stor: true },
    `Når en isbit smelter, blir den til vann. Men is *er* vann, bare i fast form. Du kan fryse det og få isen tilbake. Slikt kalles en **faseovergang**, og ingen nye stoffer blir til.`,
    { f: F.bilde("faser", { navn: true, anim: false }), side: true },
    `**Partikkelmodellen** kan forklare det. Alle stoffer er bygd av bitte små partikler som aldri er helt i ro. I isen sitter vannpartiklene på faste plasser og skjelver. Får de mer energi, løsner de og glir forbi hverandre. Da er isen blitt til vann. Får de enda mer, farer de hver sin vei som gass.

Hele tida er det de *samme* partiklene. Bare farten deres og avstanden mellom dem er ny. Derfor kan du gå tilbake igjen.

I vaffeljernet skjer det noe annet. Røra er lys og bløt. Vaffelen er brun, sprø og lukter helt annerledes. Stoffene i egg, mel og sukker har blitt til **nye stoffer** med nye egenskaper. Det er en **kjemisk reaksjon**.

### Tegn å se etter

Du kan ikke se atomene. Derfor må du lete etter tegn. Disse tyder på at det skjer en kjemisk reaksjon:

- det kommer bobler av en gass
- fargen forandrer seg
- det lukter noe nytt
- det blir varmt eller kaldt av seg selv, eller det lyser
- det dannes et nytt fast stoff

Ett tegn alene er ikke nok. Vann som koker, bobler også, men boblene er bare vanndamp. Og blander du rød og gul maling, får du oransje uten at det er blitt noe nytt stoff. Spør alltid: *Er det kommet et stoff som ikke var der før?*`,
    { f: F.bilde("bakepulver", { navn: true, anim: false }), side: true },
    `Natron er et hvitt pulver som brukes i baking. Heller du eddik på, skummer det over. Boblene er **karbondioksid**, en gass som verken var i eddiken eller i natronet. Eddiken smaker mindre surt etterpå, for syren er brukt opp.

Den samme gassen lager hullene i boller og brød. Bakepulver inneholder både natron og et surt pulver. Så lenge det er tørt, skjer det ingenting. Når du tilsetter melk eller vann, kan stoffene møtes, og gassen løfter deigen.`,
    `### Atomene bygges om

Alt er bygd av bittesmå byggesteiner som heter **atomer**. I en kjemisk reaksjon slipper atomene taket i hverandre og setter seg sammen på **nye måter**. Tenk på byggeklosser: Du plukker en bil fra hverandre og bygger et romskip. Klossene er de samme, men tingen er ny.`,
    { f: ombygging(), t: "Når hydrogen brenner, blir det vann. H er hydrogenatomer, og O er oksygenatomer. Tell dem før og etter." },
    `Atomene blir verken borte eller flere. Derfor er massen lik før og etter, så lenge ingenting slipper ut eller kommer til. Det kalles **massebevaring**.

Hva da med bålet? Ei stor vedkubbe blir til en neve aske. Resten er ikke forsvunnet. Den har blitt til gasser, mest karbondioksid og vanndamp, som steg til værs. Kunne du samlet all røyken og gassen, ville de veid *mer* enn kubben, for de har tatt opp oksygen fra lufta.`,
    { regel: "I en **kjemisk reaksjon** blir atomene bygd om til nye stoffer. Ingen atomer blir borte, og derfor er massen den samme før og etter.", navn: "Kjemisk reaksjon" },
    { eks: "Zahra slipper en brusetablett på 4 g i et glass med 100 g vann. Når tabletten er borte, veier innholdet 103 g. Er massebevaringen feil?", los: ["Før: $4+100=104$ g. Etter: 103 g. Det mangler 1 g.", "Se etter hva som kan ha sluppet ut. Tabletten bruste, altså ble det laget en gass.", "Gassen er karbondioksid, og den forsvant opp i rommet. Den veide 1 g.", "Gjøres det samme i ei tykk flaske med tett lokk, viser vekta det samme før og etter. Slike forsøk er bare for lærere, for trykket kan sprenge et vanlig glass."] },
    { f: F.bilde("massebevaring", { navn: true, anim: false }), t: "Med lokket på kan ikke gassen slippe ut. Da er massen den samme." },
    `Det var franskmannen **Antoine Lavoisier** som gjorde veiing til kjemiens viktigste verktøy på 1770-tallet. Han varmet opp metaller i lukkede glasskolber og veide både før og etter. **Marie-Anne Paulze Lavoisier** arbeidet sammen med ham i laboratoriet. Hun førte notater, oversatte arbeider fra engelsk og tegnet utstyret så nøyaktig at andre kunne bygge det.

### Brann er en kjemisk reaksjon

I en flamme reagerer et brennbart stoff med oksygen fra lufta, og det avgir varme og lys. En brann trenger tre ting på samme tid. Tar du bort én av dem, slokner den.`,
    { f: F.bilde("branntrekant", { navn: true, anim: false }), side: true },
    `Derfor hjelper det å legge et lokk over en kjele som brenner: Oksygenet blir stengt ute. Vann på et bål tar bort varmen. Men vann i brennende fett er livsfarlig. Vannet synker, koker på et øyeblikk og slenger brennende fett ut i rommet.

Tenn aldri lys, fyrstikker eller bål uten en voksen. Brenner det, og du ikke får slokt med en gang: Gå ut, og ring **110**.`,
    `### Fort eller sakte?

En fyrstikk brenner opp på få sekunder. En spiker bruker år på å ruste i stykker. To ting får de fleste reaksjoner til å gå fortere:

- **Varme.** Da farer de små delene fortere rundt og treffer hverandre oftere og hardere. Derfor holder melk seg lenger i kjøleskapet.
- **Små biter.** Reaksjonen skjer på overflata, og mange små biter har mye mer overflate enn én stor. Derfor tenner du på med fliser og ikke med hele kubben.`,
    { feil: "Mange tror at et stoff som brenner, blir til ingenting.", rett: "Atomene i stearinlyset finnes fortsatt. De sitter bare sammen på nye måter, i karbondioksid og vanndamp. Får du en voksen til å holde en kald skje et stykke over flammen, ser du dugg fra vannet." },
    { gjor: "**Du trenger:** vanlig eddik (7 %), natron, ei vekt som viser hele gram, et stort glass og en liten kopp.\n\n**Hypotese:** Skriv hva du tror vekta viser etter at skummet har lagt seg.\n\n1. Ha 1 dL eddik i det store glasset og 1 teskje natron i koppen. Sett begge på vekta samtidig, og les av.\n2. Hell natronet i eddiken over vasken. Rist forsiktig, og vent til det ikke bobler mer.\n3. Sett både glasset og den tomme koppen på vekta igjen.\n\n**Resultat:** Vekta viser vanligvis rundt 2 gram mindre.\n\n**Forklaring:** Gassen er borte fra glasset, men ikke fra verden. Atomene i de 2 grammene svever nå rundt i rommet. Hvordan kan du kontrollere at det ikke bare var søl?", navn: "Forsøk: gassen som forsvant fra vekta" },
    { gjor: "**Du trenger:** fire brusetabletter med C-vitamin, fire like glass, kaldt og varmt vann fra springen, ei klokke. Bruk åpne glass, og drikk det ikke.\n\n**Hypotese:** Skriv hvilket glass du tror blir ferdig først, og hvorfor.\n\n1. Fyll to glass med like mye kaldt vann og to med like mye varmt vann.\n2. Knus to av tablettene til pulver.\n3. Slipp en hel tablett i ett kaldt og ett varmt glass, og pulveret i de to andre. Ta tiden til det slutter å bruse.\n\n**Resultat:** Før tidene i en tabell med to rader (hel, knust) og to kolonner (kaldt, varmt).\n\n**Forklaring:** Bruk ordene *overflate* og *varme* når du forklarer hvem som vant.", navn: "Forsøk: den raskeste tabletten" }
  ], oppg: [
    { grad: 1, sp: "Faseovergang eller kjemisk reaksjon?\n\na) En sølepytt fryser.\n\nb) Et brød blir brunt i brødristeren.\n\nc) Smør smelter i panna.\n\nd) En fyrstikk brenner.", svar: "a) faseovergang, b) kjemisk reaksjon, c) faseovergang, d) kjemisk reaksjon" },
    { grad: 2, sp: "Hvilken del av branntrekanten blir borte?\n\na) Du legger et brannteppe over flammen.\n\nb) Du heller vann på bålet.\n\nc) Skogvokterne hogger en bred gate uten trær foran en skogbrann.", svar: "a) oksygen, b) varme, c) det som kan brenne" },
    { grad: 3, sp: "10 g jern reagerer med svovel, og det blir 15,7 g av et nytt stoff. Alt jernet ble brukt opp, og ingenting slapp ut. Hvor mye svovel var med i reaksjonen?", svar: "15,7 − 10 = 5,7 g svovel. Massen er den samme før og etter." },
    { grad: 4, sp: "Emil sier: «Når sukker løses opp i te, er det en kjemisk reaksjon, for sukkeret forsvinner.» Forklar hva som er feil, og foreslå hvordan Emil kan vise at sukkeret fortsatt er der.", linjer: 3, svar: "Sukkeret er ikke blitt til et nytt stoff. Det har delt seg i så små biter at vi ikke ser dem. Teen smaker søtt. Lar han vannet fordampe, ligger sukkeret igjen. Han kan også veie: Teen med sukker veier like mye som te og sukker hver for seg." },
    { grad: 5, sp: "En terning av tre har sider på 2 cm. Du kan kutte den i åtte terninger med sider på 1 cm.\n\na) Regn ut hele overflata før og etter kuttingen.\n\nb) Forklar hvorfor de små terningene brenner fortere.\n\nc) Mel og sagflis som virvler i lufta, kan eksplodere hvis det kommer en gnist. Forklar hvorfor.", linjer: 4, svar: "a) Før: 6 · 2 · 2 = 24 cm². Etter: 8 · 6 · 1 · 1 = 48 cm², altså dobbelt så mye. b) Reaksjonen med oksygen skjer på overflata, og den er dobbelt så stor. De små bitene blir også fortere varme. c) Støv har enorm overflate i forhold til massen, og hvert korn er omgitt av oksygen. Alt kan brenne nesten samtidig." }
  ] },

  { navn: "Hva er det laget av?", ferd: ["nf6-kjemi"], antall: 1, km: "KM13836", inn: [
    `Med 29 bokstaver kan du skrive alle ord som finnes på norsk. Naturen gjør noe liknende. Det er kjent 118 slags atomer, og omtrent 90 av dem finnes i naturen på jorda. Av dem er alt bygd: fjell, regn, katter og tannkrem.

Et stoff med bare én slags atomer kalles et **grunnstoff**. Gull, jern, oksygen og karbon er grunnstoffer. Henger atomer av ulike slag fast i hverandre, har du en **kjemisk forbindelse**. Vann er en forbindelse av hydrogen og oksygen. En **blanding** er flere stoffer om hverandre som ikke henger sammen, som saft, luft og havvann.`,
    { f: F.bilde("rentstoff", { navn: true, anim: false }), stor: true },
    `En kjemisk forbindelse har helt andre egenskaper enn grunnstoffene den er laget av. Natrium er et mykt metall som freser i vann. Klor er en giftig, grønngul gass. Når de reagerer, blir det vanlig bordsalt.

### Formelen er en oppskrift

Kjemikere skriver stoffer som **formler**. Hvert grunnstoff har et tegn: H er hydrogen, O er oksygen, C er karbon og N er nitrogen. Et lite tall forteller hvor mange atomer det er av tegnet *foran*. Står det ikke noe tall, er det ett.`,
    { tab: [["Stoff", "Formel", "Atomer i én enhet"], ["vann", "H₂O", "2 hydrogen, 1 oksygen"], ["karbondioksid", "CO₂", "1 karbon, 2 oksygen"], ["oksygengass", "O₂", "2 oksygen"], ["bordsalt", "NaCl", "1 natrium, 1 klor"], ["natron", "NaHCO₃", "1 natrium, 1 hydrogen, 1 karbon, 3 oksygen"]] },
    { tenk: "Oksygengass er O₂. Er det et grunnstoff eller en kjemisk forbindelse?", svar: "Et grunnstoff. Det er to atomer, men de er av samme slag. En kjemisk forbindelse må ha minst to ulike slags atomer." },
    `### Å skille en blanding

Stoffene i en blanding henger ikke sammen, så du kan skille dem uten en kjemisk reaksjon. Du må finne en egenskap som er ulik. Sand løser seg ikke i vann, så et **filter** stopper den. Jern er magnetisk, så en **magnet** henter spikrene ut av sagflisa. Salt fordamper ikke, så når vannet i saltvann **fordamper**, blir saltet igjen.

Lufta er også en blanding. Vi merker den knapt, men den består av flere gasser.`,
    { f: lufta(), t: "Tenk deg hundre like deler luft. Bare rundt 0,04 av delene er karbondioksid." },
    `### Surt og basisk

Sitron, eddik og tomat er **sure**. Såpe, natron og salmiakk er **basiske**. Midt imellom er rent vann, som er **nøytralt**. Vi måler dette med **pH**. Tall under 7 er surt, og tall over 7 er basisk. Jo lenger fra 7, desto sterkere. De som er lengst ute på hver side, kan **etse**: De ødelegger hud og øyne.`,
    { f: F.bilde("phskala", { navn: true, anim: false }), t: "pH-skalaen med ting fra hjemmet." },
    `Hvordan vet vi hvor surt noe er uten å smake? Noen fargestoffer skifter farge etter pH. De kalles **indikatorer**, og ett av dem kan du lage selv av rødkål.`,
    { f: kaalglass(), t: "Den samme rødkålsaften i fem glass. Den er rød i surt, blålilla i nøytralt og blågrønn i basisk." },
    { visste: "Kokes rødkålen med eddik eller sure epler, blir den rød. Kokes den i vann som er litt basisk, blir den blå. I Tyskland heter den samme grønnsaken derfor *Rotkohl* (rødkål) noen steder og *Blaukraut* (blåkål) andre steder." },
    { eks: "Du får en gråhvit blanding av salt, sand og jernspon. Hvordan får du de tre stoffene hver for seg?", los: ["Finn egenskapene: Jern er magnetisk. Salt løser seg i vann. Sand gjør ingen av delene.", "Pakk en magnet i plast og før den gjennom blandingen. Jernsponet følger med. Ta magneten ut av plasten, så faller sponet av.", "Rør resten ut i varmt vann. Saltet løser seg. Hell det gjennom et kaffefilter. Sanda blir liggende.", "La vannet stå på et fat til det har fordampet. Da ligger saltet igjen som små krystaller."] },
    `### Trygg med stoffer

Det samme stoffet kan være nyttig og farlig. Avløpsåpner løser opp hår i røret, men også hud. Derfor har flasker og bokser **faremerker**.`,
    { rad: [{ f: F.fare("etsende"), t: "Etser hud og øyne." }, { f: F.fare("giftig"), t: "Giftig, også i små mengder." }, { f: F.fare("brannfarlig"), t: "Tar lett fyr." }, { f: F.fare("miljofare"), t: "Skader livet i vann og jord." }] },
    `Tre regler gjelder alltid:

- **Bland aldri rengjøringsmidler.** Klor sammen med noe surt gir en giftig gass som skader lungene.
- **Smak aldri** på et stoff for å finne ut hva det er, og hell det aldri over i en brusflaske. Noen kan komme til å drikke det.
- Har noen fått i seg noe farlig, ring **Giftinformasjonen 22 59 13 00**. De svarer døgnet rundt. Er personen slapp eller har vanskelig for å puste, ring **113**.`,
    { feil: "Mange tror at «kjemikalier» er farlige, og at det som er naturlig, er trygt.", rett: "Alt er laget av kjemiske stoffer, også vann, epler og du. Om noe er farlig, kommer an på *hvilket* stoff det er, og *hvor mye*. Hvit fluesopp er helt naturlig og kan ta livet av et voksent menneske." },
    { gjor: "**Du trenger:** rødkål, varmt vann, sil, fem små glass og ting å teste: sitronsaft, eddik, natron, brus og vann der du har gnidd et fast såpestykke. En voksen heller det varme vannet.\n\n**Hypotese:** Skriv for hver ting om du tror den er sur, nøytral eller basisk, og hvorfor.\n\n1. Riv opp to blader rødkål, og hell varmt vann over. Vent i ti minutter, og sil av saften.\n2. Ha like mye saft i alle glassene. La ett glass stå urørt som **kontroll**.\n3. Ha en teskje av hver ting i hvert sitt glass. Bruk ren skje hver gang, og bland aldri to av prøvene.\n\n**Resultat:** Skriv fargen, og ordne tingene fra surest til mest basisk.\n\n**Forklaring:** Fargestoffet i rødkål heter antocyan. Det endrer form når det blir surt eller basisk, og da ser vi en annen farge. Søl kan sette flekker. Prøv gjerne flytende håndsåpe også: Den er ofte laget litt sur, slik huden er.", navn: "Forsøk: rødkål som måler" }
  ], oppg: [
    { grad: 1, sp: "Skriv G for grunnstoff, F for kjemisk forbindelse og B for blanding.\n\na) jern\n\nb) vann\n\nc) luft\n\nd) gull\n\ne) karbondioksid\n\nf) sjøvann", svar: "a) G, b) F, c) B, d) G, e) F, f) B" },
    { grad: 2, sp: "Hvor mange atomer er det til sammen i én enhet av hvert stoff?\n\na) CO₂\n\nb) H₂O₂\n\nc) C₆H₁₂O₆ (druesukker)", svar: "a) 3, b) 4, c) 6 + 12 + 6 = 24" },
    { grad: 3, sp: "Du tester fem væsker med rødkålsaft. A blir rød, B blir blågrønn, C forandrer seg ikke, D blir rosa og E blir blå. Hvilke er sure, og hvilke er basiske?", svar: "A og D er sure. B og E er basiske. C er omtrent nøytral." },
    { grad: 4, sp: "Noen har heldt ut litt matolje, sand og salt i ei bøtte med vann. Lag en plan for å skille alle fire stoffene fra hverandre. Skriv hvilken egenskap du bruker i hvert steg.", linjer: 4, svar: "Oljen flyter på vannet (mindre tett) og kan skummes av. Sanda løser seg ikke og stoppes av et filter. Saltvannet kan stå til vannet fordamper, så ligger saltet igjen. Vil man ha vannet også, må dampen avkjøles så den kondenserer i et annet kar." },
    { grad: 5, sp: "På ei flaske står det: «100 % naturlig og helt fri for kjemikalier.» Skriv et kort leserbrev der du forklarer hvorfor den setningen ikke kan stemme, og hva produsenten heller burde fortelle.", linjer: 6, svar: "Et godt svar har med at alle stoffer er kjemiske stoffer, også vann og planteoljer, så ingenting kan være fritt for dem. At noe er naturlig, sier heller ikke om det er trygt. Det som hjelper kunden, er en liste over hva som er i flaska, hvor mye, og om det er merket som farlig." }
  ] },

  { navn: "Hva får jern til å ruste?", km: "KM13841 KM13833", inn: [
    `Tilbake til spikeren. Gruppa har to påstander foran seg. Skiltet sier *lettere*. M.F. sier *tyngre*. Det er ingen vits i å krangle om det. Det kan veies.

De bruker **stålull**, tynne tråder av jern, fordi mye overflate gir rask rust. Dotten blir fuktet med saltvann og ligger i ei skål i ti dager. Så skyller de forsiktig ut saltet og tørker den før den veies igjen.`,
    { f: stalull() },
    { tenk: "Hvorfor var det viktig å tørke ulla før den ble veid den siste gangen?", svar: "Vann veier også. Var ulla våt, ville vekta vist vannet i tillegg, og vi kunne ikke visst hvor mye som kom av rusten." },
    `M.F. hadde rett. Dotten ble 0,6 gram tyngre. Men *noe* kan ikke bli til av ingenting. Hvor kom de ekstra grammene fra?

Fra lufta. Når jern **ruster**, reagerer det med **oksygen** og **vann**. Jernatomene binder seg til oksygenatomer, og det blir et nytt stoff: rust. Rusten er altså jernet *pluss* det som kom til. Derfor er den tyngre.

Skipsspikeren kan likevel ha blitt lettere. Rusten er sprø og faller av, og pulveret ligger jo i kassa. Skiltet blandet sammen to ting: å ruste, og å miste biter.`,
    `### Vann, luft eller begge?

Hva må til? Prøv med tre glass. I ett ligger spikeren i vanlig vann, med luft over. I det andre er vannet kokt, så oksygenet er drevet ut, og et lag olje holder ny luft ute. I det tredje er det bare tørr luft.`,
    { f: F.bilde("rust", { navn: true, anim: false }), t: "Bare spikeren som har både vann og oksygen, ruster." },
    `Bare den ene ruster. Jern trenger **både** vann **og** oksygen. Derfor kan jernting holde seg svært lenge i en tørr ørken, og derfor ruster et vrak saktere på bunnen av et hav der vannet nesten ikke har oksygen.

Salt gjør at det går fortere. I saltvann kan elektriske ladninger flytte seg lettere, og rusting er i virkeligheten en reaksjon der små ladninger vandrer mellom atomene. Biler i kyststrøk og på saltede vinterveier ruster derfor raskere.`,
    { f: diagram({ x: [0, 10, 2], y: [4, 5.2, .2], xn: "dager", yn: "masse (g)", serier: [{ p: [[0, 4], [2, 4.2], [4, 4.4], [6, 4.5], [8, 4.6], [10, 4.6]], f: "#c0391f", navn: "saltvann", sted: [8.8, 4.68] }, { p: [[0, 4], [2, 4.05], [4, 4.1], [6, 4.15], [8, 4.2], [10, 4.25]], f: "#2f6fe0", navn: "ferskvann", sted: [8.8, 4.3] }, { p: [[0, 4], [2, 4], [4, 4], [6, 4], [8, 4], [10, 4]], f: "#5b6470", navn: "tørt", sted: [8.8, 4.05] }], alt: "Graf over massen til tre dotter stålull i ti dager. I saltvann øker den fra 4,0 til 4,6 gram, i ferskvann til 4,25 gram, og den tørre er 4,0 gram hele tida", maks: 460 }), t: "Tre dotter stålull på 4,0 gram. Målingene fra Tindvik. Hver dott er skylt og tørket før den blir veid. Legg merke til at den loddrette aksen begynner på 4,0." },
    `### Et lag imellom

Rust er dobbelt lumsk. Den tar mer plass enn jernet, sprekker opp og slipper taket. Da kommer nytt jern til overflata, og det hele fortsetter til jernet er borte.`,
    { f: snitt(), stor: true },
    `Aluminium reagerer også med oksygen, og det går mye fortere. Men hinnen som dannes, er tynn og tett og sitter fast. Den stenger oksygenet ute. Metallet beskytter seg selv.

Jern må få hjelp. Vi kan legge noe *imellom*: maling, olje eller et lag sink. Eiffeltårnet i Paris er bygd av jern og blir malt på nytt omtrent hvert sjuende år. Vi kan også blande jernet med krom. Da får vi rustfritt stål, som lager en tett hinne akkurat som aluminium.`,
    NOTAT(2, "Klumpen er rusten på utsida. Da vet vi at den inneholder jern.\n\nMen hva forteller det egentlig? Jern fra bruket ruster. Slagg med jernrester kan bli brun. Et gammelt anker ruster. **Et spor som passer med alle forklaringene, hjelper oss ikke å velge.** Vi fører det opp og leter videre.\n\nTobias ville vaske den med stålbørste. Oddny Vik sa bestemt nei: Da ville vi fjernet det ytterste laget for alltid, og det kan være der de beste sporene er."),
    { feil: "Mange tror at rust er skitt som legger seg på jernet utenfra.", rett: "Rust er laget *av* jernet. Skrubber du bort rusten, skrubber du bort jern som har reagert. Derfor blir en rusten bolt tynnere for hver gang du pusser den." },
    { gjor: "**Du trenger:** fire like spikere som ikke er rustfrie, fire små glass, vann, salt, matolje og neglelakk.\n\n**Hypotese:** Ranger spikerne fra den som ruster minst, til den som ruster mest. Gi en grunn.\n\n1. **A** står i vann. **B** står i saltvann. **C** er malt med neglelakk og står i saltvann. **D** er smurt med olje og står i saltvann.\n2. La spikerne stikke halvveis opp av vannet.\n3. Tegn dem hver dag i ei uke. Sett karakter fra 0 (blank) til 5 (helt rusten).\n4. Skrap et lite hakk i lakken på C, og se hva som skjer de neste dagene.\n\n**Forklaring:** Hvor på spikeren kom rusten først? Bruk ordene *vann* og *oksygen*. Hvilke to spikere må du sammenligne for å si noe om saltet?", navn: "Forsøk: fire spikere" },
    { gjor: "**Du trenger:** en dott stålull uten såpe, et høyt, smalt glass, en bolle med vann og en tusj.\n\n**Hypotese:** Hva tror du skjer med vannet i glasset når ulla ruster, og hvorfor?\n\n1. Fukt ulla og klem den fast i bunnen av glasset, så den sitter når glasset snus.\n2. Sett glasset opp ned i bollen med vann. Merk av hvor høyt vannet står inne i glasset.\n3. La det stå i tre dager. Merk av på nytt, og mål.\n\n**Resultat:** Vannet stiger ofte omtrent en femdel av høyden.\n\n**Forklaring:** Ulla bruker opp oksygenet i lufta når den ruster. Oksygen er omtrent en femdel av lufta, og vannet stiger opp og tar plassen. Du har målt lufta med en dott stålull!", navn: "Forsøk: hvor mye oksygen er det i lufta?" },
    { f: oksygenglass() }
  ], oppg: [
    { grad: 1, sp: "Hvilke to stoffer må jern ha tilgang til for å ruste?", svar: "Vann og oksygen" },
    { grad: 2, sp: "Se på grafen over de tre dottene.\n\na) Hvor mye veide dotten i saltvann på dag 4?\n\nb) Hvor mye tyngre var den på dag 10 enn på dag 0?\n\nc) Hvilken dott er kontrollen?", svar: "a) 4,4 g. b) 4,6 − 4,0 = 0,6 g. c) Den tørre." },
    { grad: 3, sp: "Kjedet på en sykkel er av stål, og det er ikke malt. Hvorfor bør du tørke det og ha på olje etter en tur i regn og slaps?", svar: "Regn og saltet slaps gir vann og salt, som får stålet til å ruste fort. Når kjedet er tørt og har et lag olje, kommer ikke vannet og oksygenet til metallet." },
    { grad: 4, sp: "I grafen flater kurven for saltvann ut etter dag 8. Foreslå to mulige forklaringer, og fortell hvordan du kunne funnet ut hvilken som stemmer.", linjer: 4, svar: "For eksempel: 1) Nesten alt jernet på overflata har reagert. 2) Dotten fikk for lite vann de siste dagene. Fukt noen dotter ekstra på dag 8 og la andre være. Stiger massen igjen bare hos dem som fikk mer vann, var det vannet som manglet." },
    { grad: 5, sp: "Oddny Vik vil ha et nytt skilt til skipsspikeren. Skriv det på høyst 50 ord. Det skal være riktig, og en på åtte år skal skjønne det. Skriv også én setning til M.F.", linjer: 5, svar: "For eksempel: «Denne spikeren satt i et skip. Jernet har reagert med vann og oksygen fra lufta og blitt til rust. Rust er tyngre enn jernet den ble laget av, men den er sprø og faller av.» Og til M.F.: «Vi veide også. Du hadde rett.»" }
  ] }
  ],
  sam: ["I en **faseovergang** er stoffet det samme. I en **kjemisk reaksjon** blir det nye stoffer.", "Atomene bygges om, men ingen blir borte. **Massen er bevart.**", "En brann trenger **varme**, **oksygen** og **noe som kan brenne**. Reaksjoner går fortere med varme og små biter.", "Et **grunnstoff** har én slags atomer. En **forbindelse** har ulike atomer som henger sammen. En **blanding** kan skilles igjen.", "**pH** under 7 er surt, 7 er nøytralt og over 7 er basisk. En **indikator** viser det med farge.", "Bland aldri rengjøringsmidler. **Giftinformasjonen: 22 59 13 00.** Haster det: 113.", "Jern ruster når det har både **vann og oksygen**, og blir tyngre av oksygenet det tar opp."] }
]];
}
