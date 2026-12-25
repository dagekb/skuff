/* Naturfag SF, kapittel 8: Å endre på oppskriften. Juni 2026: Hva gjør man med en gås som roper på feil sted?
   Kilder: bioteknologiloven (lovdata, sist endret 1.10.2025, lest desember 2026: § 3-2, § 3-5, § 5-7, § 5-7 a, § 6-2), Miljødirektoratet 17.6.2026 (EUs regler for NGT-planter, seks nelliker) og mai 2024 (avslag på forsøk med steril laks),
   Casgevy (Storbritannia november 2023, EU og Norge februar 2024), KJ Muldoon (NEJM mai 2025), Nobelpriser 1993, 2020 og 2024, Larsson m.fl. 1995 (17 % av 137 hvitkinngåsunger var ikke foreldrenes egne; Østersjøen), Colossal 2025.
   Gåsa, reiret og gelen er diktet for boka. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, HAV, JORD, NATT, MORK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, aar, gaas } = BOKER["natur-sf"].v;
const lab = () => { const id = "sfh0"; let u = `<defs><clipPath id="${id}"><rect width="640" height="340" rx="6"/></clipPath></defs><g clip-path="url(#${id})">` + R(0, 0, 640, 340, "#efe8dc", 0, 0) + R(0, 248, 640, 92, "#c9a87c", 0, 0) + R(0, 240, 640, 14, "#a98656", 0, 0);
  u += R(150, 22, 340, 176, "#fff", 6, 3, "#8a7a62") + R(162, 34, 316, 152, "#cfe3ee", 0, 0) + P("M162 118L204 70L236 98L286 52L332 104L372 78L430 116L478 92V150H162Z", "#a7a39a", 0) + P("M286 52L306 74L288 82L270 70ZM204 70L216 82L200 90L192 84Z", "#fff", 0) + R(162, 138, 316, 18, "#8fb8ca", 0, 0) + P("M162 152C240 146 380 158 478 150V186H162Z", "#9aa66f", 0) + C(438, 60, 13, "#fff2c0", 0) + gaas(230, 172, .8) + gaas(330, 176, .8, -1) + gaas(386, 170, .62) + strek("M320 34V186M162 110H478", "#8a7a62", 4);
  const ror = (x, f, h) => P(`M${x - 9} 196V238C${x - 9} 250 ${x + 9} 250 ${x + 9} 238V196Z`, "#f7fbfd", 2) + P(`M${x - 7} ${240 - h}V238C${x - 7} 248 ${x + 7} 248 ${x + 7} 238V${240 - h}Z`, f, 0) + R(x - 11, 192, 22, 7, "#dbe3e8", 2, 1.6); u += R(24, 214, 126, 34, "#d9dfe4", 4, 2) + ror(46, "#e8a7b8", 26) + ror(74, "#a9cfe8", 20) + ror(102, "#f3d58a", 30) + ror(130, "#b7ddb9", 14);
  u += R(504, 176, 112, 72, "#eef1f4", 8, 2.4) + R(518, 188, 84, 26, "#1f3a55", 3, 1.6) + TX(560, 207, "95 °C", { s: 18, f: "#9fe0c0" }) + C(530, 232, 5, "#c4402f", 1.2) + C(548, 232, 5, "#4f9a5e", 1.2) + R(566, 226, 36, 12, "#c9d1d8", 2, 1.4);
  u += P("M236 306L404 262L408 270L242 316Z", "#eef3f6", 2) + P("M404 262L440 250L444 258L408 270Z", "#7fa9d4", 2) + P("M236 306L212 316L242 316Z", "#cdd8df", 1.6) + E(520, 300, 62, 20, "#f9f4e4", 2.2) + E(520, 295, 62, 20, "#fdfbf2", 2) + [[494, 292], [512, 300], [536, 290], [548, 300], [522, 288]].map(p => E(p[0], p[1], 6, 3, "#d8b25a", .8)).join("") + P("M70 296C76 276 104 272 116 288C124 302 112 316 94 314C78 314 66 308 70 296Z", "#e9ecdf", 2) + strek("M78 288l8 6l6 -8l8 8l10 -4", "#8e937f", 1.8);
  return fig(640, 340, u + "</g>", "En arbeidsbenk i et laboratorium. Det står reagensrør i et stativ, en maskin som viser 95 grader, en pipette, en skål med bakterier og et knust eggeskall. Utenfor vinduet beiter tre gjess", 640); };
const dobling = () => { const l = [[1], [2], [4], [8]]; let u = ""; const X = i => 78 + i * 156, d = (x, y, ny) => strek(`M${x - 34} ${y - 5}H${x + 34}`, ny ? BLA : ROD, 5) + strek(`M${x - 34} ${y + 5}H${x + 34}`, ny === 2 ? BLA : ny ? ROD : ROD, 5) + strek(`M${x - 24} ${y - 3}v6M${x - 8} ${y - 3}v6M${x + 8} ${y - 3}v6M${x + 24} ${y - 3}v6`, GRA, 1.6);
  [1, 2, 4, 8].forEach((n, i) => { for (let k = 0; k < n; k++) { const y = 128 + (k - (n - 1) / 2) * (i === 3 ? 25 : 42); u += d(X(i), y, i === 0 ? 0 : (k === 0 || k === n - 1) ? 1 : 2); } u += TX(X(i), 252, String(n), { s: 24 }) + (i < 3 ? pil(X(i) + 46, 128, X(i) + 104, 128, S, 3) : ""); }); return fig(620, 266, u + TX(78, 20, "start", { s: 18 }) + TX(234, 20, "1 runde", { s: 18 }) + TX(390, 20, "2 runder", { s: 18 }) + TX(546, 20, "3 runder", { s: 18 }), "Én DNA-bit blir til 2, 4 og 8 på tre runder. De to opprinnelige trådene, røde, er med hele veien. Alle de andre er nye, blå", 620); };
const gelgaas = () => { const L = [["stige", [100, 125, 150, 175, 200, 225]], ["mor", [120, 180]], ["1", [120, 150]], ["2", [180, 200]], ["3", [120, 200]], ["4", [160, 215]], ["5", [150, 180]]], Y = v => 262 - (v - 95) * 1.52, X = i => 108 + i * 76; let u = R(66, 40, 554, 236, "#e8edf6", 6, 2.4);
  u += L.map(([n, b], i) => R(X(i) - 24, 46, 48, 8, "#aab6cc", 2, 0) + b.map(v => R(X(i) - (i ? 24 : 16), Y(v) - 4, i ? 48 : 32, i ? 9 : 5, i === 1 ? ROD : i ? "#2f5f9e" : "#7c8798", 2, 0)).join("") + TX(X(i), 28, n, { s: 19 })).join("") + strek(`M${X(1) + 26} ${Y(120)}H616M${X(1) + 26} ${Y(180)}H616`, ROD, 1.6, 'stroke-dasharray="3 6"') + L[0][1].filter(v => v % 50 === 0).map(v => TX(60, Y(v) + 6, String(v), { s: 17, a: "end", v: 500 })).join("") + pil(634, 90, 634, 240, S, 2.8);
  return fig(646, 304, u + TX(626, 298, "korte biter kommer lengst", { s: 17, a: "end", v: 500 }) + TX(4, 28, "baser", { s: 17, a: "start", v: 500 }), "En gel med sju spor. Moren har bånd på 120 og 180 baser. Unge 1 har 120 og 150, unge 2 har 180 og 200, unge 3 har 120 og 200, unge 4 har 160 og 215, og unge 5 har 150 og 180. Unge 4 har ingen bånd felles med moren", 640); };
const mann = (x, y, s, f, o = "") => G(x, y, s, C(0, -50, 14, f, 2.2) + P("M-20 -32C-20 -38 20 -38 20 -32L24 6H14L12 -14V46H2V10H-2V46H-12V-14L-14 6H-24Z", f, 2.2) + o);
const arves = () => { const GF = "#e88a5a", HV = "#f3efe2"; let u = strek("M310 14V250", GRA, 2, 'stroke-dasharray="6 6"') + TX(150, 24, "kroppsceller", { s: 20 }) + TX(470, 24, "befruktet egg", { s: 20 });
  u += mann(80, 116, 1.15, HV, seri(6, i => C(-8 + (i % 3) * 8, -24 + Math.floor(i / 3) * 12, 2.6, GF, 0))) + pil(118, 116, 176, 116, S, 3) + mann(216, 128, .85, HV) + TX(80, 198, "bare blodet\ner endret", { s: 17, v: 500 }) + TX(216, 198, "barna er\nikke endret", { s: 17, v: 500 });
  u += C(364, 116, 24, GF, 2.4) + C(364, 116, 9, "#c4603a", 1.6) + pil(396, 116, 424, 116, S, 3) + mann(460, 116, 1.05, GF) + pil(490, 116, 520, 116, S, 3) + mann(552, 128, .8, GF) + mann(592, 128, .8, GF) + TX(364, 198, "ett kutt", { s: 17, v: 500 }) + TX(460, 198, "alle celler", { s: 17, v: 500 }) + TX(572, 198, "og alle\netter", { s: 17, v: 500 }); return fig(620, 252, u, "To måter å endre gener på. Til venstre: endres blodcellene hos en person, gjelder det bare dem, og barna er ikke endret. Til høyre: endres et befruktet egg, får hele mennesket endringen, og den går videre til alle etterkommerne", 620); };
const prikker = () => { const f = (x, n, t, k) => TX(x + 128, 22, t, { s: 19 }) + seri(100, i => C(x + 12 + (i % 10) * 25.6, 48 + Math.floor(i / 10) * 23, 8.4, i < k ? ROD : i < n ? ORANSJE : "#e6e8e3", 1.2)); return fig(620, 300, f(20, 10, "vanlig: 10 av 100", 10) + f(344, 12, "«15 % høyere»: 11 til 12 av 100", 10), "To rutenett med hundre prikker. I det første er 10 røde. I det andre er 10 røde og omtrent to oransje. Forskjellen er knapt synlig", 620); };
const berort = () => { const l = [["gåsa", 320, 52], ["ungene\nhennes", 506, 112], ["måle-\nstasjonene\ni verden", 506, 238], ["forskeren\ni Skottland", 320, 306], ["framtidige\nmerkede\nfugler", 134, 238], ["reglene i\nNy-Ålesund", 134, 112]]; return fig(640, 356, l.map(([, x, y]) => strek(`M320 180L${x} ${y}`, GRA, 3)).join("") + l.map(([t, x, y], i) => E(x, y, 82, 46, ["#fdf0c8", "#fdf0c8", "#dbe8f5", "#f6dccb", "#dcead4", "#e3dcf0"][i], 2.2) + TX(x, y + 7 - (t.split("\n").length - 1) * 11, t, { s: 18 })).join("") + C(320, 180, 52, "#fff", 2.6, ROD) + TX(320, 176, "svare\nhenne?", { s: 20, f: ROD }), "Et kart over hvem som blir berørt av om de svarer gåsa: gåsa, ungene hennes, målestasjonene i verden, forskeren i Skottland, framtidige merkede fugler og reglene i Ny-Ålesund", 620); };
BOKER["natur-sf"].mer = [...(BOKER["natur-sf"].mer || []), () => [

/* ==================== 8 Å ENDRE PÅ OPPSKRIFTEN ==================== */
{ navn: "Å endre på oppskriften", f: lab(),
  laer: ["forklare hvordan PCR, gelelektroforese, genspleising og CRISPR virker", "gi eksempler på hva bioteknologi brukes til", "tolke hva en gentest kan og ikke kan si", "gjøre rede for hva bioteknologiloven tillater", "drøfte et etisk spørsmål med fakta, verdier og flere syn"],
  inn: [
    `«Greit», sier Kasper. «Så vi vet hvem det er. Hva gjør vi nå?»

Det er den første uka i juni 2026, og ingen har tenkt så langt. Gåsa ligger på reiret sitt ute på Prins Heinrichøya og roper seks ganger i timen. Hun har all verdens rett til å være der. Senderen på ryggen hennes har det ikke.

Hanna har noe annet å tenke på. I fryseren ligger det fem eggeskall fra i fjor, fra det samme reiret, og en fjær. Hun samler på slikt. «Vil dere vite om ungene var hennes?» sier hun.

Det viser seg at man kan lure på det.`
  ],
  del: [
  { navn: "Verktøykassa", ferd: ["nfs-bioteknologi"], antall: [1, 2, 2, 2, 1], inn: [
    `**Bioteknologi** er å bruke levende organismer, eller deler av dem, til å lage eller finne ut noe. Gjær i brød er bioteknologi. Det nye er at vi kan lese og endre selve oppskriften.

### Kopiere: PCR

I hinnen inni et eggeskall er det noen få celler fra ungen. Det er altfor lite DNA til å se noe som helst. Da kopierer man det. **PCR** er tre temperaturer om igjen og om igjen:

1. **Rundt 95 °C:** Hydrogenbindingene mellom basene ryker. De to trådene skiller lag. Bindingene *langs* tråden er kovalente og holder.
2. **50 til 65 °C:** Korte DNA-biter, **primere**, fester seg på hver side av stedet man vil kopiere. De bestemmer *hva* som blir kopiert.
3. **72 °C:** Et enzym bygger ny tråd fra primeren og videre.

For hver runde blir det dobbelt så mye.`,
    { f: dobling(), t: "De to røde trådene er originalen. Alt det blå er bygd i maskinen." },
    { eks: "Hvor mange runder må til før én DNA-bit er blitt til en milliard?", los: [{ t: "Etter $n$ runder er det $2^n$ kopier.", f: F.kode(["antall = 1", "runder = 0", "while antall < 1000000000:", "    antall = antall * 2", "    runder = runder + 1", "print(runder, antall)"], { ut: ["30 1073741824"] }) }, "30 runder, og en runde tar et par minutter. Ferdig før lunsj.", "**Baksida:** Én celle fra den som gjør forsøket, blir også til en milliard. Derfor hansker, og derfor alltid et rør *uten* prøve ved siden av. Kommer det noe i det røret, er det søl. Det er kontrollen fra kapittel 1."] },
    { visste: "Vanlige enzymer blir ødelagt ved 95 grader. PCR ble enkelt først da man brukte et enzym fra *Thermus aquaticus*, en bakterie noen fant i en varm kilde i nasjonalparken Yellowstone i 1960-årene. De som fant den, lurte bare på om noe kunne leve der. Kary Mullis fikk ideen til PCR i 1983 og nobelprisen i 1993.", navn: "Nyttig, tjue år senere" },
    `### Sortere: gelelektroforese

Nå har vi mye DNA, men det ser ut som vann. Fosfatet i DNA er negativt ladd. Legger vi prøven i en gel og setter på spenning, vandrer bitene mot plusspolen. De korte smetter lettest gjennom og kommer lengst.

Noen steder i DNA-et har ulike individer ulikt antall gjentakelser av den samme lille biten. Da blir lengden ulik. Alle har to lengder, én fra hver forelder.`,
    { f: gelgaas(), t: "Moren (fra fjæra) og fem unger (fra eggeskallene). Faren har vi ikke." },
    { eks: "Hvilke av ungene kan ha dette dyret som mor? Hva kan du si om faren?", navn: "Eksempel: å lese en gel", los: ["**Regelen:** Hver unge må ha minst ett bånd felles med moren.", "**Moren** har 120 og 180. Unge 1 har 120. Unge 2 har 180. Unge 3 har 120. Unge 5 har 180. Det stemmer.", "**Unge 4** har 160 og 215. Ingen av dem er hennes.", "**Faren:** Det som er igjen hos ungene 1, 2, 3 og 5, er 150, 200, 200 og 150. Det passer med *én* far, med båndene 150 og 200.", "**Forbehold:** Ett sted i DNA-et er for lite. To urelaterte kan ha samme lengde ved en tilfeldighet. I virkeligheten brukes ti til tjue steder."] },
    `Unge nummer 4 er lagt der av en annen gås. Det er ikke uvanlig. I en undersøkelse av hvitkinngjess ved Østersjøen var 17 prosent av 137 unger ikke foreldrenes egne. Forskerne fant derimot ingen unge der *faren* var en annen enn makkeren. De er trofaste, og de teller ikke så nøye.

Den samme metoden brukes i kriminalsaker og farskapssaker, og for å se hvilke fisk som finnes i en fjord, bare ved å filtrere vannet for DNA.

### Flytte: genspleising

Alt liv leser nesten den samme kodontabellen. Setter du et gen fra et menneske inn i en bakterie, forstår bakterien det.`,
    { f: F.bilde("plasmid", { navn: true, anim: false }), t: "Enzymer klipper og limer. Bakterien gjør resten, og deler seg hvert tjuende minutt." },
    `Slik lages insulin i dag. Det første ble godkjent i 1982. Før det kom insulinet fra bukspyttkjertelen til griser og kyr. En organisme som har fått endret arvestoffet med genteknologi, kalles en **GMO**.

### Endre: CRISPR

Bakterier blir også syke av virus. Noen av dem tar vare på biter av DNA-et til virus de har overlevd, som et fotoalbum over kjente bråkmakere. Dukker et av dem opp igjen, lager bakterien en RNA-kopi av bildet og gir den til et protein som kutter. I 2012 viste Emmanuelle Charpentier og Jennifer Doudna at man kan bytte ut bildet. De fikk nobelprisen i 2020.`,
    { f: F.bilde("crispr", { navn: true, anim: false }), t: "Guide-RNA finner stedet, og Cas9 kutter. PAM er et kort merke på tre baser som må stå rett ved siden av, ellers kutter den ikke. Resten gjør cellen selv." },
    `Etter kuttet prøver cellen å lappe seg sammen. Gjør den det slurvete, blir genet ødelagt og *slått av*. Får den med en mal, kan den skrive inn noe *nytt*.

**Sigdcellesykdom** fra kapittel 7 var den første sykdommen som fikk en godkjent CRISPR-behandling, i Storbritannia i 2023 og i EU og Norge i 2024. Og her kommer det pene: De retter ikke feilen. Fostre har en egen variant av hemoglobin, som slås av etter fødselen. Legene tar ut stamceller fra beinmargen, ødelegger *bryteren* som slo den av, og setter cellene tilbake. Pasienten får blod som en nyfødt.

I 2025 fikk en baby i USA, KJ, en behandling som var laget for ham alene. Han manglet et enzym i leveren, og én base ble byttet. Det tok forskerne et halvt år å lage den.

### Lese: gentester

En **gentest** leser hele eller deler av DNA-et ditt. For noen få sykdommer avgjør ett gen nesten alt. For de fleste betyr hundrevis av gener litt hver, og testen gir en endret *sannsynlighet*.`,
    { f: prikker(), t: "Spør alltid: 15 prosent høyere enn hva?" },
    `En test sier dessuten noe om slektningene dine, som ikke har sagt ja til noe.

**Forutsi: KI.** Å finne formen på et protein kunne ta år. Programmet *AlphaFold* gjetter den ut fra rekken av aminosyrer, og treffer ofte svært godt. Det ga del i nobelprisen i kjemi i 2024. Det er fortsatt en modell. Den må prøves mot virkeligheten.`,
    { regel: "**PCR** kopierer. **Gel** sorterer. **Spleising** flytter. **CRISPR** endrer. **Gentest** leser.", navn: "Fem verktøy, fem verb" }
  ], oppg: [
    { grad: 1, sp: "Hvilket verktøy ville du brukt?\na) Du har ett hår og trenger mer DNA.\nb) Du vil se om to prøver har like lange biter.\nc) Du vil slå av et bestemt gen.\nd) Du vil at gjær skal lage et protein fra et menneske.", svar: "a) PCR  b) gelelektroforese  c) CRISPR  d) genspleising" },
    { grad: 2, sp: "En prøve har 20 DNA-biter. Hvor mange er det etter 25 runder med PCR?", svar: "$20 \\cdot 2^{25} = 20 \\cdot 33\\,554\\,432 \\approx 6{,}7 \\cdot 10^8$, altså omtrent 670 millioner." },
    { grad: 2, sp: "Hvorfor skilles DNA-trådene ved 95 °C uten at trådene selv går i stykker? Hvorfor må du bruke høyere temperatur når det er mye G og C?", svar: "Trådene holdes sammen av hydrogenbindinger, som er svake. Langs hver tråd er det kovalente bindinger, som er mye sterkere.\nG og C har tre hydrogenbindinger, A og T bare to. Mye G og C gir flere bindinger å bryte." },
    { grad: 3, sp: "På et annet sted i DNA-et har gåsemoren båndene 90 og 110. Ungene har: 1: 90 og 100. 2: 110 og 100. 3: 110 og 130. 4: 90 og 140. 5: 90 og 130. Hvilke bånd har faren? Hva sier dette stedet alene om unge 4? Hva lærer du av det?", svar: "Fra 1, 2, 3 og 5 blir det igjen 100, 100, 130 og 130, så faren har 100 og 130.\nUnge 4 har 90 felles med moren, så *dette* stedet utelukker henne ikke. (140 passer derimot ikke med faren.)\nEt enkelt sted kan passe ved en tilfeldighet. Derfor må man bruke mange. Ett sted som *ikke* passer, som i gelen, veier tyngre enn ett som passer." },
    { grad: 3, sp: "Behandlingen mot sigdcelle endrer blodstamceller. Forklar hvorfor den varer lenge, og hvorfor barna til pasienten ikke arver endringen.", svar: "Stamcellene deler seg og lager nye blodceller hele livet, og alle får endringen.\nBarna får DNA fra kjønnscellene. De er ikke endret, fordi behandlingen ble gjort på celler utenfor kroppen og satt tilbake i beinmargen." },
    { grad: 4, sp: "Et firma sa i 2025 at det hadde vekket den utdødde *kjempeulven* (dire wolf) til live. De hadde tatt celler fra gråulv, gjort 20 endringer i 14 gener og klonet dem. Gråulven har rundt 20 000 gener. Er det en kjempeulv? Skriv hvilken definisjon av art du bruker, og hvorfor firmaet og kritikerne kan være enige om alle fakta.", svar: "Etter slektskap er den en gråulv med 20 endringer, for nesten alt DNA-et er fra gråulv. Det sa også lederen for forskningen deres senere. Etter *utseende* ligner den på det man tror en kjempeulv var.\nDe er enige om hva som er gjort. Uenigheten er om hva ordet skal bety, og «vi har vekket den til live» selger bedre enn «vi har laget en hvit, stor gråulv»." },
    { grad: 4, sp: "Finn feilen, og forklar: «Gentesten viste at jeg har 30 % høyere risiko for en sykdom. Da er det 30 % sjanse for at jeg får den.»", svar: "30 % høyere er *relativt*. Har 2 av 100 sykdommen vanligvis, blir det $2 \\cdot 1{,}3 = 2{,}6$ av 100, altså 2,6 %. Man må kjenne utgangspunktet. Testen sier heller ikke noe sikkert om deg, bare om en gruppe med samme genvarianter." },
    { grad: 5, sp: "Du skal finne ut om det er laks i en elv, uten å fiske. Planlegg en undersøkelse med DNA fra vannet. Ta med prøvesteder, kontroller, hvorfor primerne er viktige, og tre ting som kan gi feil svar (både falskt ja og falskt nei).", svar: "Filtrer vann fra flere steder oppover elva, på flere dager. Bruk PCR med primere som bare passer til laks.\nKontroller: destillert vann (skal gi ingenting) og vann fra et oppdrettskar med laks (skal gi utslag).\nFalskt ja: søl fra utstyr eller hender, DNA fra laks i sjøen eller fra matavfall, primere som også passer til ørret. Falskt nei: DNA-et er brutt ned eller fortynnet, prøven er tatt på feil årstid.\nResultatet sier at det har vært laks-DNA der, ikke hvor mange laks det er." }
  ] },
  { navn: "Kan er ikke bør", ferd: ["nfs-etikk"], antall: [1, 1, 2, 2, 2], inn: [
    `Naturfag kan svare på hva som skjer hvis du kutter i et gen. Det kan ikke svare på om du bør. Men det betyr ikke at alle svar er like gode. Det betyr at de må begrunnes på en annen måte.

Begynn med å sortere. En diskusjon om bioteknologi går nesten alltid i stå fordi noen kaster fakta mot en verdi, eller omvendt.`,
    { tab: [["Slag", "Eksempel", "Hvordan avgjøre"], ["**fakta**", "«CRISPR kutter av og til på feil sted.»", "undersøke og måle"], ["**verdi**", "«Et barn har rett til en framtid ingen har redigert.»", "begrunne og veie"], ["**regel**", "«Det er forbudt i Norge.»", "slå opp i loven"]] },
    `### Fire måter å begrunne på

**Konsekvenser:** Hva gir best resultat for flest? Styrken er at man må tenke etter hva som faktisk skjer. Svakheten er at noen få kan bli ofret for mange.

**Plikter og rettigheter:** Finnes det noe vi ikke skal gjøre, uansett hvor nyttig det er? Det beskytter den enkelte, men gir lite hjelp når to plikter står mot hverandre.

**Føre var:** Kan skaden bli stor og umulig å angre, bør vi være forsiktige selv om vi er usikre. Svakheten er at det også kan skade noen å *la være*.

**Rettferdighet:** Hvem får nytten, og hvem bærer risikoen? Behandlingen mot sigdcelle koster rundt 2,2 millioner dollar per pasient i USA. De fleste med sykdommen bor i Afrika.

### Hva loven sier

I Norge gjelder **bioteknologiloven** for mennesker og **genteknologiloven** for planter, dyr og bakterier. Dette er noen av reglene i desember 2026. De kan endres, så slå opp på lovdata.no.`,
    { tab: [["Sak", "Regel (desember 2026)"], ["genterapi på kroppsceller", "lov, for å behandle eller hindre sykdom"], ["endringer som går i arv hos mennesker", "forbudt"], ["kloning av mennesker", "forbudt"], ["forskning på befruktede egg", "bare på egg som er til overs. De skal ødelegges innen 14 dager og aldri settes inn i en kvinne"], ["eggdonasjon", "lov siden 2021"], ["gentest av barn under 16 år", "bare når en lege har bestilt den. Det er også forbudt å bruke svar fra ulovlige tester"], ["GMO i butikken", "bare noen få nelliker er godkjent. Ingen matplanter"]] },
    { f: arves(), t: "Dette skillet er grunnen til at den ene er lov og den andre ikke." },
    `Skillet i figuren er det viktigste i hele kapitlet. En voksen pasient kan si ja til en risiko. Et barn som ikke er født, kan ikke, og det kan heller ikke barnebarna.

I november 2018 fortalte den kinesiske forskeren He Jiankui at to jenter var født med gener han hadde redigert da de var befruktede egg. Målet var å beskytte dem mot hiv. Det fantes andre, trygge måter å gjøre det på, foreldrene var dårlig informert, og endringene ble ikke slik han hadde planlagt. Nesten alle forskere tok avstand, og han ble dømt til fengsel. Det finnes i dag forskere som mener at slik redigering kan bli riktig *en gang*, for alvorlige sykdommer og når det er trygt nok. Andre mener at grensen aldri bør flyttes, fordi det er vanskelig å stoppe når man først har begynt: fra sykdom, til risiko, til ønsker.

### En sak som ble avgjort

Laks som rømmer fra oppdrett, blander genene sine med villaksen og gjør den dårligere rustet. Havforskningsinstituttet har brukt CRISPR til å lage laks som ikke kan få unger. Da skulle rømming slutte å være et genetisk problem. De søkte om å prøve 303 slike fisk i en merd i sjøen. Fra høsten 2023 til våren 2024 ble søknaden vurdert.`,
    { eks: "Bør forsøket få ja? Drøft.", navn: "Eksempel: en drøfting fra start til slutt", los: ["**Hva gjelder saken?** Ett forsøk med 303 genredigerte laks i sjøen. Ikke om all oppdrettslaks skal være slik.", "**Fakta:** Rømt laks skader villaksen i dag. Den genredigerte er steril. Men ekspertene kunne ikke utelukke at noen få bar på anlegget uten selv å være sterile. Sannsynligheten var svært lav.", "**Det beste for:** Problemet finnes *nå*, og hvert år uten løsning har en pris. Uten forsøk får vi aldri vite om det virker. Det er få fisk, og de er merket.", "**Det beste mot:** Sprer sterilitet seg til en liten bestand av villaks, kan det ikke angres. Det finnes andre måter å hindre rømming på.", "**Hva slags argumenter?** Ja-siden bruker mest konsekvenser. Nei-siden bruker mest føre var. Begge vil redde villaksen.", "**Konklusjon (min):** Nei til sjøen nå, ja til lukkede tanker på land. Jeg ville skiftet mening hvis man kunne teste at hver eneste fisk er steril før den settes ut.", "**Det som skjedde:** Miljødirektoratet sa nei i mai 2024. De skrev at formålet kan være nyttig for samfunnet, men at faren ikke kunne godtas."] },
    `Legg merke til to ting i eksemplet. Den som drøfter, har gjort *motstanderens* argument så sterkt som mulig. Og konklusjonen sier hva som ville endret den. Mangler det siste, er det ikke en konklusjon, men et standpunkt.

### Mat som er redigert

Med CRISPR kan man gi en potet motstand mot tørråte, slik at bonden sprøyter mindre. Endringen kan være så liten at den like gjerne kunne skjedd av seg selv. Skal den da regnes som en GMO? 17. juni 2026 vedtok EU enklere regler for slike planter, fra rundt midten av 2028. Produkter i butikken trenger ikke merkes, men såkornet må. Norge vurderer om reglene skal gjelde her.

Noen sier: Se på *resultatet*. Er planten lik en vanlig, er det rart å behandle den ulikt. Andre sier: Se på *måten*. Folk har rett til å velge, og da må de få vite. Begge kan alle fakta.`,
    { regel: "1. **Avgrens.** Hva er det *egentlig* spørsmål om?\n2. **Fakta,** med kilde, og hva man ikke vet.\n3. **Hvem blir berørt?** Også de som ikke kan si noe.\n4. **Det beste argumentet på hver side.**\n5. **Vei dem.** Si hva slags argument som teller mest for deg, og hvorfor.\n6. **Konkluder,** og si hva som kunne fått deg til å snu.", navn: "Seks steg i en drøfting" },
    { snakk: "En venn på 17 år har en forelder med en arvelig sykdom som bryter ut i 50-årene og ikke kan behandles. Vennen kan ta en test når hen fyller 18. Er det en plikt, en rett eller ingen av delene å vite? Hva med søsteren, som *ikke* vil vite?" }
  ], oppg: [
    { grad: 1, sp: "Fakta, verdi eller regel?\na) Det er forbudt å klone mennesker i Norge.\nb) Det er galt å patentere en plante.\nc) PCR kan kopiere DNA fra ett hår.", svar: "a) regel  b) verdi  c) fakta" },
    { grad: 2, sp: "Hvorfor er genterapi på blodceller lov, mens det er forbudt å endre et befruktet egg som skal bli til et barn? Bruk ordet *samtykke*.", svar: "Endringer i blodcellene gjelder bare pasienten, som kan gi samtykke. Endringer i et befruktet egg kommer i alle cellene, også kjønnscellene, og går i arv. Barnet og etterkommerne kan ikke samtykke." },
    { grad: 3, sp: "Hvilken måte å begrunne på er brukt?\na) «Hvis vi tar feil, kan vi ikke hente den tilbake.»\nb) «Det redder flere liv enn det koster.»\nc) «Ingen skal lages for å oppfylle andres ønsker.»\nd) «Det hjelper bare dem som har råd.»", svar: "a) føre var  b) konsekvenser  c) plikter og rettigheter  d) rettferdighet" },
    { grad: 3, sp: "En nettbutikk selger gentester til gaver. En far kjøper en til datteren på 12. Hva sier loven? Finn to grunner til at regelen er laget slik.", svar: "Det er forbudt å gentest barn under 16 år uten at en lege har bestilt det, og å bestille og selge slike tester til dem.\nGrunner: Barnet kan ikke selv velge om det vil vite noe det må leve med resten av livet. Resultatene kan være vanskelige å tolke uten hjelp. Testen avslører også noe om søsken og foreldre." },
    { grad: 4, sp: "«Mennesker har alltid avlet fram planter og dyr. CRISPR er bare det samme, litt raskere.» Hva er riktig, og hva skjuler setningen? Bruk to eksempler.", svar: "Riktig: Hvete, hunder og kyr er sterkt endret av mennesker, og noen CRISPR-endringer kunne oppstått av seg selv.\nSkjuler: *Farten* gjør at vi rekker mindre før vi ser følgene. Og man kan gjøre ting avl ikke kan, som å slå av samme gen i alle kopier på en gang eller sette inn et gen fra en helt annen art. En nellik med ny farge og en laks som ikke kan få unger, er begge genteknologi, men risikoen er svært ulik. Derfor bør man vurdere hver sak for seg." },
    { grad: 4, sp: "Skriv det beste argumentet *mot* ditt eget syn på merking av genredigert mat. Det skal være så godt at en som er enig med deg, blir usikker. Skriv så én setning om hva det gjorde med synet ditt.", svar: "Eksempel for en som vil ha merking: «Merker vi noe som er helt likt en vanlig potet, forteller vi folk at det er en forskjell der det ikke er noen. Det skremmer dem bort fra en potet som trenger mindre sprøytemidler.»\nHva det gjorde: «Jeg vil fortsatt ha merking, men den bør si *hva* som er endret og hvorfor, og ikke bare at noe er det.»" },
    { grad: 5, sp: "Bruk de seks stegene på dette: *Bør det være lov å redigere befruktede egg for å fjerne en alvorlig arvelig sykdom, når det en gang er trygt?* Skriv 250 til 350 ord.", svar: "**Slik kan svaret vurderes.** *Middels:* Har fakta og argumenter på begge sider, men blander «er forbudt» med «er galt», og konklusjonen kommer brått. *Godt:* Holder seg til spørsmålet (alvorlig sykdom, og *hvis* det er trygt), så «det er utrygt i dag» ikke avgjør saken. Tar med at foreldre ofte har andre muligheter, som å undersøke befruktede egg. Drøfter barnet som ikke kan samtykke, *og* barnet som blir født med sykdommen, som heller ikke har samtykket. Tar med dem som lever med sykdommen i dag. Sier hva som teller mest, og hva som ville snudd konklusjonen." },
    { grad: 5, sp: "Lag en regel på høyst 40 ord for når et laboratorium får sette ut en genredigert organisme i naturen. Prøv den på tre saker: steril laks, en nellik med ny farge, og mygg som ikke kan spre malaria. Hvilken av dem er vanskeligst for regelen din?", svar: "Eksempel: «Tillatt når organismen er prøvd i lukket anlegg, når spredning kan stoppes eller ikke skader, når nytten er større enn faren, og når de som bor der, er spurt.»\nNellik: ja, den sprer seg knapt. Laks: nei, så lenge man ikke kan utelukke spredning. Mygg er vanskeligst: Hele poenget er at den *skal* spre seg, så kravet om å kunne stoppe den gir nei. Men malaria dreper flere hundre tusen i året, de fleste små barn. Regelen må kanskje si noe om prisen for å la være." }
  ] },

  { navn: "Test deg selv", km: "KM13885", inn: [
    `Her er oppgaver om både hvordan og hvorfor. Når en oppgave spør om du er for eller mot noe, får du aldri poeng for svaret. Du får det for veien dit.`,
    { tab: [["Ser du …", "tenk på …"], ["«lite DNA», «ett hår»", "PCR, $2^n$"], ["bånd i en gel", "ett bånd fra hver forelder, korte biter lengst"], ["«går det i arv?»", "kroppscelle eller kjønnscelle"], ["«økt risiko»", "fra hva til hva?"], ["«bør», «rett», «galt»", "sorter: fakta, verdi, regel"], ["«drøft»", "de seks stegene"]] },
    { feil: "«Genmodifisert mat inneholder gener, og vanlig mat gjør ikke det.»", rett: "Alt som har levd, har gener. Du spiser milliarder av dem til frokost, og de brytes ned som annen mat." },
    { feil: "«Det er lov, så da er det greit.»", rett: "Loven sier hva man får straff for. Den er laget av mennesker, og den endres. Det som er lov, kan være galt, og det som er forbudt, kan en gang bli riktig." },
    { eks: "«En forsker vil ta DNA-prøver av alle på en liten øy for å finne ut hvorfor mange der har dårlig hørsel. Bør hun få lov?»", navn: "Slik tenker du når saken er ny og du ikke har noen mening ennå", los: ["**Avgrens:** Å *ta* prøver, *lagre* dem og *fortelle* folk hva hun finner, er tre ulike spørsmål.", "**Fakta jeg mangler:** Hvor mange bor der? Kan enkeltpersoner kjennes igjen? Finnes det hjelp å få?", "**Hvem berøres?** De som sier ja. De som sier *nei*, men har søsken som sier ja. Barn. Øya som helhet: Vil noen flytte dit etterpå?", "**For:** Kunnskap kan gi tidlig hjelp til barn. **Mot:** På en liten øy er en anonym prøve aldri helt anonym.", "**Svar:** Ja, hvis hver enkelt kan si nei uten å forklare seg, hvis folk selv velger om de vil vite resultatet, og hvis øya får bestemme hva som skal offentliggjøres.", "**Det som ville snudd meg:** at prøvene skal selges videre."] },
    `### Loggen: Skal vi svare henne?

*Torsdag 4. juni 2026.* Møte på kjøkkenet. Til stede: de samme fem og en telefon som ligger midt på bordet og snakker med skotsk aksent.

Forskeren i telefonen er veldig lei seg og veldig glad. Lei seg fordi senderen bråker på et sted der det er forbudt. Glad fordi han trodde den var død. Den har ikke levert noe siden i vår. Minnet har plass til omtrent fire måneder. Så begynner den å skrive over det eldste, og da forsvinner hele turen nordover.

Tormod skriver de tre mulighetene på tavla.`,
    { tab: [["Hva vi kan gjøre", "For", "Mot"], ["**Vente** til hun drar i september", "vi rører ingenting", "over 9000 rop til, og dataene forsvinner"], ["**Fange** henne når hun feller fjær i juli", "senderen kan tas av", "hun har små unger, og blir jaget når hun ikke kan fly"], ["**Svare** på radio", "tar under ett sekund, ingen rører gåsa", "det er forbudt å sende"]] },
    `«Vent», sier Eirin. «Svare?»

Senderen spør, og lytter i et kvart sekund. Får den svar med riktig nøkkel, kan den ta imot en beskjed. Forskeren i Skottland har nøkkelen. Han kan lage beskjeden: *Send meg alt du har. Sov til 1. oktober.*

«Så for å få henne til å tie», sier Kasper sakte, «må vi si noe.»

Ingen sier noe.`,
    { f: berort(), t: "Eirins ark. Ringen i midten er tegnet over flere ganger." },
    `De bruker resten av kvelden på det. Noor sier at én sending på under ett sekund er mindre støy enn det gåsa lager på en time. Tormod sier at det kan alle si, og at det er derfor det er forbudt for alle. En regel med unntak for dem som synes de har en god grunn, er ikke en regel. Hanna sier at hun ikke har noe hun skulle sagt om radio, men at hun legger seg foran døra hvis noen skal jage gåsa.

Så leser Eirin regelen høyt, hele, for første gang siden hun kom. Det står ikke at det er forbudt. Det står at det krever *tillatelse*. Noen har tenkt på dette før dem og laget en vei.

Søknaden til Nkom er på én side. Hun skriver hva de vil sende, hvor sterkt, hvor lenge, og hvorfor de andre måtene er verre. Nederst skriver hun når: mellom to måleøkter, når ingen hører etter.`
  ], oppg: [
    { grad: 1, sp: "Rett eller galt?\na) I gelelektroforese kommer de lengste bitene lengst.\nb) CRISPR er hentet fra bakterier.\nc) Genterapi på blodceller går i arv.", svar: "a) Galt, de korteste kommer lengst.  b) Rett.  c) Galt." },
    { grad: 2, sp: "Et PCR-rør uten prøve viser et tydelig bånd i gelen. Hva betyr det, og hva gjør du med de andre resultatene?", svar: "Noe er forurenset: DNA har kommet i vannet, utstyret eller kjemikaliene. De andre resultatene kan ikke stoles på. Bytt alt, og gjør forsøket på nytt." },
    { grad: 3, sp: "I et rør er det 1000 kopier av et virus-RNA som er gjort om til DNA. I et annet er det 32 000. Begge kjøres til maskinen ser en milliard. Hvor mange runder kommer den ene foran den andre?", svar: "$32\\,000 : 1000 = 32 = 2^5$. Den med mest er fem runder foran. (Slik kan man måle *hvor mye* virus det er, og ikke bare om det er der.)" },
    { grad: 3, sp: "Regn ut hvor mye støy gåsa lager i forhold til svaret. Et rop varer i 4 tusendels sekund, og det er seks i timen. Svaret varer i 0,4 sekunder. Stemmer det Noor sier?", svar: "Per time: $6 \\cdot 0{,}004 = 0{,}024$ s. Svaret på 0,4 s er som rundt 17 timer med rop. Noor tar altså feil om «en time». Men fra 4. juni til september roper gåsa i over 30 sekunder til sammen, så poenget hennes holder over hele sommeren." },
    { grad: 4, sp: "Tormod sier: «En regel med unntak for dem som synes de har en god grunn, er ikke en regel.» Eirin finner likevel en løsning. Hva er forskjellen på å *bryte* regelen med god grunn og å *søke*? Finn et eksempel til fra skolen eller samfunnet.", svar: "Den som bryter, bestemmer selv at grunnen er god nok. Den som søker, lar noen andre vurdere det, med oversikt over alle de andre som også har grunner. Søknaden setter dessuten vilkår, som tidspunkt.\nEksempler: Å kjøre for fort til sykehuset, mot en ambulanse som har lov til det. Å ta med mobilen på en prøve, mot å ha en avtale om hjelpemidler." },
    { grad: 5, sp: "Skriv søknaden til Nkom, høyst 120 ord. Bruk opplysningene i loggen. Ta med det beste argumentet mot dere selv, og svar på det.", svar: "Eksempel: «Vi søker om å sende én gang på 2,45 GHz i Ny-Ålesund i juni 2026, i høyst 0,5 sekunder og med laveste styrke som virker. Mottakeren er en GPS-sender på en hvitkinngås, merket lovlig i Skottland. Den har sendt over 11 000 korte signaler her siden mai 2025 og fortsetter til september. Beskjeden slår den av til 1. oktober.\nVi vet at ett unntak kan føre til flere. Derfor ber vi om ett tidspunkt, mellom to måleøkter og avtalt med Kartverket, og vi publiserer hva vi gjorde. Å fange fuglen ville tatt lengre tid og skadet henne og ungene. Å vente gir mer støy enn svaret.»" }
  ] }
  ],
  sam: ["**PCR** kopierer DNA: skille, feste, bygge. $2^n$ kopier etter $n$ runder.", "**Gelelektroforese** sorterer etter lengde. Korte biter kommer lengst.", "**Genspleising** flytter gener. Bakterier lager insulin fordi alle leser samme kode.", "**CRISPR** finner et sted med guide-RNA og kutter med Cas9.", "Endringer i kroppsceller går ikke i arv. Endringer i et befruktet egg gjør det hvis egget blir til et barn, og det er forbudt i Norge.", "En **gentest** gir oftest en sannsynlighet, og sier noe om slekta di også.", "Skill **fakta**, **verdi** og **regel**.", "Begrunn med konsekvenser, plikter, føre var eller rettferdighet, og si hvilken du bruker.", "En god drøfting gjør motstanderens argument sterkt og sier hva som ville snudd deg."],
  samf: flytkort([["avgrens", "#dbe8f5"], ["fakta", "#fdf0c8"], ["hvem\nberøres?", "#f6dccb"], ["for og mot,\nog vei dem", "#e3dcf0"], ["konkluder,\nog si hva\nsom snur deg", "#dcead4"]], { alt: "Fra å avgrense, til fakta, til hvem som berøres, til å veie argumenter for og mot, til å konkludere og si hva som ville snudd deg" })
}
]];
}
