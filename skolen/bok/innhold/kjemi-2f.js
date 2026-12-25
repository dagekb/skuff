/* Kjemi 2, kapittel 6: Når det regner. Løselighetsprodukt, fellesion og syre. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, MORK, VANN, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, ion, beger, trippel, sym, tonne, fraktbrev, pk, blande } = BOKER["kjemi-2"].v;
const lg = Math.log10;
const N3 = (x, y) => R(x - 20, y - 13, 40, 26, "#bfe0ef", 12, 2) + TX(x, y + 6, "NO₃⁻", { s: 15.5, f: MORK }), N4 = (x, y) => R(x - 20, y - 13, 40, 26, "#f7dc93", 12, 2) + TX(x, y + 6, "NH₄⁺", { s: 15.5, f: MORK });
const jorde = () => { const r = terning(5), leire = (x, y) => E(x, y, 40, 17, "#a9713f", 2) + seri(4, i => TX(x - 25 + i * 17, y + 7, "−", { s: 21, f: "#fff" })); return fig(640, 420, R(0, 0, 640, 128, "#dfe9ee", 0, 0) + seri(3, i => E(130 + i * 190, 30 + (i % 2) * 8, 74, 22, "#9aa9b3", 0)) + seri(34, i => strek(`M${20 + i * 18.4} ${64 + (i * 37) % 34}l-5 17`, "#5f94b3", 2.6)) + R(0, 126, 640, 210, "#c89a68", 0, 0) + R(0, 126, 640, 50, "#a5764a", 0, 0) + R(0, 336, 640, 84, "#9cc6dc", 0, 0)
  + seri(26, i => { const x = 14 + i * 24.6; return strek(`M${x} 126q-3 -22 -8 -31M${x} 126q2 -24 7 -36M${x} 126v-34`, "#4c8a45", 3); }) + seri(9, i => strek(`M${50 + i * 68} 127q-9 28 3 46M${50 + i * 68} 130q14 22 9 42`, "#efe3cf", 2.6))
  + leire(90, 214) + leire(250, 262) + leire(410, 208) + leire(566, 268) + N4(66, 190) + N4(120, 188) + N4(228, 238) + N4(286, 236) + N4(390, 183) + N4(440, 183) + N4(548, 243) + N4(604, 243)
  + N3(174, 200) + N3(330, 190) + N3(486, 246) + N3(150, 296) + N3(346, 306) + N3(476, 312) + N3(204, 366) + N3(420, 376) + N3(560, 362) + pil(174, 216, 160, 276, BLA, 3.2) + pil(332, 206, 344, 286, BLA, 3.2) + pil(484, 262, 478, 294, BLA, 3.2) + pil(148, 312, 190, 350, BLA, 3.2) + TX(16, 404, "grunnvann og bekk", { s: 19, a: "start", f: MORK, halo: "" }), "Regn over et jorde. Ammonium sitter fast på leirpartikler med negativ ladning. Nitrat følger vannet ned gjennom jorda til grunnvannet", 640); };
const krystall = () => fig(640, 270, R(0, 0, 640, 270, "#eaf3f8", 6, 0) + seri(3, j => seri(9, i => { const x = 190 + i * 33, y = 170 + j * 33; return (i + j) % 2 ? C(x, y, 17, "#c9d3da", 2) + TX(x, y + 5.5, "Ag⁺", { s: 14, f: MORK }) : C(x, y, 17, "#b7dca9", 2) + TX(x, y + 5.5, "Cl⁻", { s: 14, f: MORK }); })) + C(150, 60, 17, "#c9d3da", 2) + TX(150, 65.5, "Ag⁺", { s: 14, f: MORK }) + C(226, 88, 17, "#b7dca9", 2) + TX(226, 93.5, "Cl⁻", { s: 14, f: MORK }) + C(430, 52, 17, "#b7dca9", 2) + TX(430, 57.5, "Cl⁻", { s: 14, f: MORK }) + C(504, 92, 17, "#c9d3da", 2) + TX(504, 97.5, "Ag⁺", { s: 14, f: MORK }) + pil(280, 148, 240, 108, BLA, 3.6) + pil(228, 148, 166, 82, BLA, 3.6) + pil(436, 74, 396, 146, ROD, 3.6) + pil(492, 112, 448, 148, ROD, 3.6) + TX(74, 128, "løses", { s: 20, f: BLA }) + TX(566, 148, "felles ut", { s: 20, f: ROD }) + TX(306, 32, "like fort begge veier", { s: 20 }), "Et krystall av sølvklorid i vann. Noen ioner løsner fra overflaten mens andre setter seg fast, like fort begge veier", 640);
const Qlinje = () => { const X = v => 60 + (v + 12) * 65, K = X(lg(3.4e-9)); return fig(640, 170, R(20, 74, K - 20, 26, "#cfe6f2", 0, 0) + R(K, 74, 620 - K, 26, "#f3d2c4", 0, 0) + strek("M20 100H624", S, 2.4) + seri(9, i => strek(`M${X(-12 + i)} 100v8`, S, 2) + TX(X(-12 + i), 130, `10${["⁻¹²", "⁻¹¹", "⁻¹⁰", "⁻⁹", "⁻⁸", "⁻⁷", "⁻⁶", "⁻⁵", "⁻⁴"][i]}`, { s: 18 })) + strek(`M${K} 52V104`, ROD, 4) + TX(K, 42, "grensen: 3,4 · 10⁻⁹", { s: 19, f: ROD }) + TX(130, 94, "løses mer", { s: 18, f: BLA, halo: "" }) + TX(470, 94, "felles ut", { s: 18, f: ROD, halo: "" }) + TX(622, 162, "[Ca²⁺] · [CO₃²⁻]", { s: 18, a: "end" }), "En tallinje for produktet av kalsium og karbonat. Til venstre for 3,4 ganger ti i minus niende løses mer kalk. Til høyre felles kalk ut", 640); };
const odda = () => { const b = (x, y, w, t, f) => R(x, y, w, 62, f, 7, 2) + TX(x + w / 2, y + (t.includes("\n") ? 26 : 37), t, { s: 19, f: MORK }); return fig(640, 356, b(16, 14, 176, "fosfatstein\n(uløselig)", "#d8cdb9") + b(222, 14, 176, "salpetersyre", "#f3c9bb") + pil(104, 78, 176, 122, S, 3) + pil(310, 78, 250, 122, S, 3) + b(104, 126, 228, "alt i løsning:\nCa²⁺, NO₃⁻, H₃PO₄", "#d6e8f0") + pil(218, 190, 218, 232, BLA, 4) + TX(232, 219, "kjøles ned", { s: 19, a: "start", f: BLA }) + b(16, 236, 260, "krystaller av\nCa(NO₃)₂ · 4 H₂O", "#e4e9ec") + b(330, 236, 250, "væske med mest\nfosforsyre", "#f7e3a6") + pil(280, 267, 326, 267, S, 3) + pil(146, 300, 146, 332, S, 3) + TX(146, 350, "kalksalpeter", { s: 19 }) + pil(456, 300, 456, 332, S, 3) + TX(456, 350, "fullgjødsel, med ammoniakk og kalium", { s: 17 }) + R(416, 126, 212, 74, "none", 7, 1.8, GRA) + TX(522, 157, "kalsiumet blir en vare,\nikke gips på en haug", { s: 17 }), "Flytskjema for Odda-prosessen. Fosfatstein løses i salpetersyre. Løsningen kjøles, og kalsiumnitrat krystalliserer. Resten blir til fullgjødsel", 640); };
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 6 NÅR DET REGNER ==================== */
{ navn: "Når det regner", f: jorde(),
  laer: ["sette opp løselighetsproduktet for et salt", "regne mellom $K_{sp}$ og løselighet, begge veier", "bruke Q til å avgjøre om det blir bunnfall", "forklare og regne på fellesioneffekten", "forklare hvordan pH, temperatur og komplekser endrer løseligheten"],
  inn: [
    `Tønna står på jordet. Bonden slår av lokket, og klumpene strøs ut for hånd. Så regner det. Kalsiumnitrat er et av de mest løselige saltene som finnes. Det går over ett kilo i en liter vann, og hele tønna ville fått plass i et badekar.

Det er både poenget og problemet. Planten kan bare ta opp nitrat som er løst. Men det som løser seg så lett, følger også med vannet videre. Jorda er full av leirpartikler med negativ ladning. De holder på NH₄⁺, men støter bort NO₃⁻. Kommer det mer regn enn røttene rekker å drikke, er nitratet på vei til bekken.

Dette kapitlet handler om det motsatte ytterpunktet også: saltene som nesten ikke løser seg. Tenner, skjell, nyrestein, belegget i vannkokeren og fjellet under deg er laget av dem.`
  ],
  del: [
  { navn: "Nesten uløselig", ferd: ["kj2-ksp"], km: "KM6212 KM6239", antall: [1, 1, 1, 1, 1], inn: [
    `På ungdomsskolen lærte du at noen salter er løselige og andre uløselige. Ingen er helt uløselige. Legg sølvklorid i vann, og det ser ut som ingenting skjer. Men noen ioner løsner hele tiden fra overflaten av krystallene, og noen setter seg fast igjen. Etter kort tid går det like fort begge veier. Da er løsningen **mettet**.`,
    { f: krystall(), t: "Mettet løsning av sølvklorid. Bunnfallet ser dødt ut. Det er det ikke." },
    `Dette er en likevekt, og vi kan bruke massevirkningsloven. Det faste stoffet er ikke med, for konsentrasjonen i et krystall er den samme enten det er stort eller lite:

$$\\text{AgCl(s) ⇌ Ag⁺(aq) + Cl⁻(aq)}$$

$$K_{sp} = [\\text{Ag}^+] \\cdot [\\text{Cl}^-]$$ $$= 1{,}8 \\cdot 10^{-10}$$

Konstanten heter **løselighetsproduktet**. Bokstavene «sp» kommer av det engelske *solubility product*. Tallene foran ionene i likningen blir eksponenter, slik de alltid gjør. For kalsiumfluorid, CaF₂, er $K_{sp} = [\\text{Ca}^{2+}] \\cdot [\\text{F}^-]^2$.`,
    { tab: [["Salt", "$K_{sp}$", "Hvor du finner det"], ["CaSO₄", "4,9 · 10⁻⁵", "gips"], ["CaCO₃", "3,4 · 10⁻⁹", "kalkstein, skjell"], ["BaSO₄", "1,1 · 10⁻¹⁰", "kontrast til røntgen"], ["AgCl", "1,8 · 10⁻¹⁰", "gammel fotofilm"], ["CaF₂", "3,5 · 10⁻¹¹", "flusspat"], ["Mg(OH)₂", "5,6 · 10⁻¹²", "tabletter mot sur mage"]], t: "Løselighetsprodukt ved 25 °C. Nitrater står ikke i tabellen, for de er alle lett løselige." },
    `### Fra K til gram, og tilbake

**Løseligheten**, *s*, er hvor mange mol salt som løses i én liter. $K_{sp}$ og *s* er to ulike tall, og sammenhengen avhenger av hvor mange ioner saltet deler seg i.`,
    { regel: `- **Ett av hvert ion** (AgCl, CaCO₃): $K_{sp} = s \\cdot s = s^2$
- **Ett og to** (CaF₂, Mg(OH)₂, Ag₂CrO₄): $K_{sp} = s \\cdot (2s)^2 = 4s^3$

Skriv likningen først, sett *s* under hvert ion, og sett inn. Da slipper du å huske formlene.`, navn: "Løselighet i rent vann" },
    { eks: "Hvor mange milligram løses i én liter rent vann av:\n\na) bariumsulfat, BaSO₄ (233,4 g/mol)\n\nb) kalsiumfluorid, CaF₂ (78,1 g/mol)", navn: "To salter", los: ["**a) Likningen:** BaSO₄(s) ⇌ Ba²⁺ + SO₄²⁻. Det blir *s* av hvert ion.", "$s = \\sqrt{1{,}1 \\cdot 10^{-10}} = 1{,}05 \\cdot 10^{-5}$ mol/L. Ganget med 233,4 g/mol blir det 2,4 mg.", "**b) Likningen:** CaF₂(s) ⇌ Ca²⁺ + 2 F⁻. Det blir *s* av Ca²⁺ og 2*s* av F⁻.", "$4s^3 = 3{,}5 \\cdot 10^{-11}$, så $s = \\sqrt[3]{8{,}75 \\cdot 10^{-12}} = 2{,}1 \\cdot 10^{-4}$ mol/L. Det er 16 mg.", "**Vurdering:** CaF₂ har *lavest* $K_{sp}$ av de to, men er omtrent tjue ganger så løselig i mol. $K_{sp}$ kan bare sammenlignes direkte for salter som gir like mange ioner."] },
    `Bariumioner er giftige. Likevel drikker pasienter en grøt av bariumsulfat før magen skal røntgenfotograferes. Det går fint, for bare 2,4 mg løses per liter, og resten går rett gjennom. Kjemien her må være riktig: Bariumkarbonat er også tungt løselig i vann, men løses i magesyre, og det ville vært livsfarlig.

### Blir det bunnfall?

Her kommer Q tilbake. Gang sammen konsentrasjonene du *har*, og sammenlign med $K_{sp}$. Er Q for stor, må ioner forsvinne ut av løsningen til Q er kommet ned til $K_{sp}$. Er Q mindre, er løsningen umettet, og da skjer det ingenting.`,
    { f: Qlinje(), t: "Kalsiumkarbonat. Under grensen løses mer. Over grensen felles det ut." },
    { eks: "Vann fra en brønn i et kalkområde har 40 mg/L Ca²⁺ (40,1 g/mol) og $1{,}0 \\cdot 10^{-6}$ mol/L CO₃²⁻. Når vannet koker, driver CO₂ ut, og karbonatkonsentrasjonen stiger til $1{,}0 \\cdot 10^{-4}$ mol/L. Felles det ut kalk før eller etter koking?", navn: "Belegget i vannkokeren", los: ["**Kalsium:** 0,040 g/L : 40,1 g/mol = 1,0 · 10⁻³ mol/L.", "**Før:** $Q = 1{,}0 \\cdot 10^{-3} \\cdot 1{,}0 \\cdot 10^{-6} = 1{,}0 \\cdot 10^{-9}$. Det er mindre enn 3,4 · 10⁻⁹. Klart vann.", "**Etter:** $Q = 1{,}0 \\cdot 10^{-3} \\cdot 1{,}0 \\cdot 10^{-4} = 1{,}0 \\cdot 10^{-7}$. Det er 30 ganger for mye. Kalk felles ut.", "**Vurdering:** Vannet inneholdt ikke fast kalk, og det ble ikke tilsatt noe. Det var karbonatet som ble laget: 2 HCO₃⁻ → CO₃²⁻ + CO₂ + H₂O. I det meste av Norge er fjellet hardt og vannet bløtt, og kokeren holder seg blank."] },
    `### Å velge hvem som skal ut

Er det flere ioner i løsningen, felles det tyngst løselige saltet først. En løsning har 0,010 mol/L av både Cl⁻ og I⁻, og du drypper i Ag⁺. AgI begynner å felles når [Ag⁺] er 8,5 · 10⁻¹⁵, men AgCl først ved 1,8 · 10⁻⁸. Når kloridet begynner å gi bunnfall, er det bare 4,7 · 10⁻⁹ mol/L igjen av jodidet. De to er skilt fra hverandre bare ved at du stoppet i tide. Renseanlegg gjør noe lignende når de tilsetter jern- eller aluminiumsalt til avløpsvannet for å felle ut fosfat før vannet går i fjorden.`,
    { gjor: `**På skolen med lærer.** Finn $K_{sp}$ for kalsiumhydroksid, Ca(OH)₂.

1. Rør en teskje kalsiumhydroksid i 200 mL destillert vann. La det stå tildekket til neste time.
2. Filtrer, så du får en klar, mettet løsning. Noter temperaturen.
3. Pipetter ut 25,0 mL, og titrer med 0,100 mol/L saltsyre og fenolftalein. Gjør det tre ganger.
4. n(OH⁻) = n(HCl). Regn ut [OH⁻], og så [Ca²⁺], som er halvparten.
5. $K_{sp} = [\\text{Ca}^{2+}] \\cdot [\\text{OH}^-]^2$. Tabellverdien er omtrent 5 · 10⁻⁶.

**Risiko:** Pulveret er lesket kalk og etsende. Bruk briller og hansker, og unngå støv. Får noen det på øyet: Skyll minst 30 minutter, og ring 113. **Avfall:** Nøytraliseres og skylles ut. **Feilkilder:** Slipper korn gjennom filteret, blir svaret for høyt. Tar løsningen opp CO₂ fra lufta, felles CaCO₃, og svaret blir for lavt.`, navn: "Et løselighetsprodukt" },
    { feil: "Jo mer bunnfall det ligger i begeret, desto mer er løst.", rett: "Konsentrasjonen i en mettet løsning er den samme om det ligger ett gram eller ett kilo på bunnen. Det faste stoffet er ikke med i uttrykket. Rører du, går det fortere å *bli* mettet, men det løses ikke mer." }
  ], oppg: [
    { grad: 1, sp: "Skriv uttrykket for $K_{sp}$.\na) PbSO₄\nb) PbCl₂\nc) Ag₂CrO₄\nd) Fe(OH)₂", svar: "a) [Pb²⁺] · [SO₄²⁻]. b) [Pb²⁺] · [Cl⁻]². c) [Ag⁺]² · [CrO₄²⁻]. d) [Fe²⁺] · [OH⁻]²." },
    { grad: 2, sp: "Regn ut løseligheten av CaCO₃ i mol/L og mg/L. M = 100,1 g/mol.", svar: "s = √(3,4 · 10⁻⁹) = 5,8 · 10⁻⁵ mol/L, altså 5,8 mg/L. (I virkeligheten løses det omtrent dobbelt så mye, for noe av karbonatet reagerer med vannet og blir HCO₃⁻.)" },
    { grad: 3, sp: "Løseligheten til Mg(OH)₂ er 1,1 · 10⁻⁴ mol/L.\na) Regn ut $K_{sp}$.\nb) Hva er pH i den mettede løsningen?", svar: "a) 4 · (1,1 · 10⁻⁴)³ = 5,3 · 10⁻¹² (tabellen sier 5,6 · 10⁻¹²; forskjellen er avrunding). b) [OH⁻] = 2,2 · 10⁻⁴. pOH = 3,66 og pH = 10,34." },
    { grad: 3, sp: "100 mL 0,0020 mol/L CaCl₂ blandes med 100 mL 0,0020 mol/L Na₂SO₄. Blir det bunnfall av CaSO₄? Hva om begge var 0,10 mol/L?", svar: "Etter blanding er begge halvert. Q = 0,0010 · 0,0010 = 1,0 · 10⁻⁶, mindre enn 4,9 · 10⁻⁵: ikke bunnfall. Med 0,10 mol/L: Q = 0,050 · 0,050 = 2,5 · 10⁻³: bunnfall." },
    { grad: 4, sp: "Julie måler $K_{sp}$ for Ca(OH)₂. På 25,0 mL går det med 5,20, 5,25 og 5,15 mL 0,100 mol/L HCl.\na) Regn ut $K_{sp}$.\nb) Tabellen sier 5,0 · 10⁻⁶. Regn ut avviket i prosent.\nc) Usikkerheten i volumet er 1 %. Hvor stor blir den i $K_{sp}$, og hvorfor blir den større?\nd) Kan avviket skyldes tilfeldige feil? Foreslå en systematisk.", svar: "a) n(OH⁻) = 0,520 mmol, [OH⁻] = 0,0208 og [Ca²⁺] = 0,0104 mol/L. $K_{sp}$ = 4,5 · 10⁻⁶. b) −10 %. c) Omtrent 3 %, for [OH⁻] inngår i tredje potens (én gang gjennom [Ca²⁺] og to ganger i [OH⁻]²). d) Nei, 10 % er mye mer enn 3 %. For eksempel at løsningen ikke var mettet, at CO₂ fra lufta har felt ut noe, eller at rommet var varmere enn 25 °C (dette saltet løses dårligere når det er varmt)." },
    { grad: 5, sp: "Et avløpsvann har 5,0 mg fosfor per liter som fosfat og skal ned i 0,50 mg/L. Et forslag er å tilsette kalk, Ca(OH)₂, så det felles kalsiumfosfat. Et annet er jernklorid.\na) Hvor mange kilo fosfor er det i 10 000 m³ vann, og hvor mye fjernes?\nb) Kalk øker pH. Forklar to grunner til at det hjelper.\nc) Slammet inneholder fosfor, som verden har begrenset med. Hva må du vite før du anbefaler å spre det på jorder?", svar: "a) 50 kg inn, 5 kg ut, så 45 kg fjernes. b) Mer Ca²⁺ gir større Q. Høyere pH gjør at en større del av fosfatet er PO₄³⁻ og ikke HPO₄²⁻ eller H₂PO₄⁻, og da blir Q også større. c) Innholdet av tungmetaller og miljøgifter, hvor lett plantene får tak i fosforet (fosfat bundet til jern er vanskelig tilgjengelig), smitte, og hvor langt det må fraktes." }
  ] },
  { navn: "Når omgivelsene blander seg inn", ferd: ["kj2-felles"], km: "KM6212 KM6239", antall: [1, 1, 1, 1, 1], inn: [
    `Rent vann er sjeldent. I havet, i magen, i jorda og i fabrikken er det andre ioner til stede, og de endrer hvor mye som løses. $K_{sp}$ er den samme hele tiden. Det er *s* som forandrer seg.

### Et ion som er der fra før

Løs sølvklorid i saltvann i stedet for rent vann. Kloridet er alt på plass, og Le Chatelier sier resten: Likevekten presses mot krystallet. Det kalles **fellesioneffekten**.`,
    { eks: "Regn ut løseligheten av AgCl i 0,10 mol/L NaCl, og sammenlign med rent vann (1,3 · 10⁻⁵ mol/L).", navn: "Sølv i saltvann", los: ["**Hva er der fra før?** [Cl⁻] = 0,10 mol/L.", "**Etter at litt er løst:** [Ag⁺] = *s* og [Cl⁻] = 0,10 + *s*. Siden *s* er svært liten, er det nesten 0,10.", "$s \\cdot 0{,}10 = 1{,}8 \\cdot 10^{-10}$ gir $s = 1{,}8 \\cdot 10^{-9}$ mol/L.", "**Kontroll:** *s* er langt under 5 % av 0,10. Forenklingen holder.", "**Vurdering:** Over 7000 ganger mindre enn i rent vann. Vil du ha nesten alt sølvet ut av en løsning, tilsetter du litt for mye klorid. Men bare litt: Med mye klorid dannes det komplekset AgCl₂⁻, og da løses mer enn regnestykket sier."] },
    { f: diagram({ x: [0, 100, 20], y: [0, 15, 5], xn: "klorid tilsatt (10⁻⁶ mol/L)", yn: "løselighet (10⁻⁶ mol/L)", b: 600, h: 310, serier: [{ p: pk(0, 100, 4, c => (-c + Math.sqrt(c * c + 720)) / 2), f: BLA }], ekstra: (X, Y) => C(X(0), Y(13.4), 7, ORANSJE, 2) + TX(X(4), Y(13.7), "rent vann: 13", { s: 18, a: "start", f: ORANSJE }), alt: "Løseligheten av sølvklorid faller fra 13 til under 2 mikromol per liter når klorid tilsettes" }), t: "Løseligheten av AgCl. Selv en ørliten mengde klorid virker." },
    `Nyrestein er samme sak inne i kroppen. De fleste steinene består av kalsiumoksalat, CaC₂O₄. Rabarbra og spinat inneholder oksalat. Er urinen konsentrert, blir Q større enn $K_{sp}$, og krystallene vokser. Rådet legene gir, er å drikke nok vann. Det senker begge konsentrasjonene på en gang, og Q faller derfor med kvadratet: Dobbelt så mye vann gir en firedel av Q.

### Syre som løser stein

Mange negative ioner er svake baser: CO₃²⁻, PO₄³⁻, OH⁻ og F⁻. Kommer det syre, tar de opp protoner og blir til noe annet. Da forsvinner de fra likevekten, og mer salt løses for å erstatte dem:

$$\\text{CaCO₃(s) ⇌ Ca²⁺ + CO₃²⁻}$$

$$\\text{CO₃²⁻ + H₃O⁺ → HCO₃⁻ + H₂O}$$

AgCl og BaSO₄ bryr seg nesten ikke, for Cl⁻ og SO₄²⁻ er svært svake baser. **Spør derfor alltid om det negative ionet er basen til en svak syre.**`,
    { f: diagram({ x: [8, 13, 1], y: [-10, 2, 2], xn: "pH", yn: "lg s", b: 600, h: 320, serier: [{ p: [[8, .75], [13, -9.25]], glatt: false, f: LILLA }], ekstra: (X, Y) => C(X(10.35), Y(lg(1.12e-4)), 7, ORANSJE, 2) + TX(X(10.5), Y(-3.5), "rent vann", { s: 18, a: "start", f: ORANSJE }) + TX(X(8.15), Y(-6), "én pH-enhet surere:\n100 ganger så mye løses", { s: 17.5, a: "start" }), alt: "Logaritmen til løseligheten av magnesiumhydroksid faller rett nedover når pH øker fra 8 til 13" }), t: "Magnesiumhydroksid når pH holdes fast. [OH⁻] er i andre potens, så virkningen er stor." },
    `### Tennene

Emaljen er hydroksyapatitt, Ca₅(PO₄)₃OH. Både fosfat og hydroksid er baser. Når pH i munnen synker under omtrent 5,5, begynner emaljen å løses. Spyttet er en buffer og er mettet med kalsium og fosfat, så skaden repareres mellom måltidene. Drikker du brus i små slurker i tre timer, får det aldri tid.

Fluor virker ved å bytte seg inn: OH⁻ i krystallet erstattes med F⁻, og det dannes fluorapatitt. Fluorid er en mye svakere base enn hydroksid, og derfor tåler det nye mineralet en lavere pH. Tannkrem er altså anvendt løselighetslære to ganger om dagen.

### Odda: å løse steinen og beholde alt

Planter trenger også fosfor. Det finnes i fosfatstein, som i praksis er det samme mineralet som i tennene dine, og den er like uløselig i jorda som i munnen. Den vanlige løsningen var å behandle den med svovelsyre. Da blir kalsium felt ut som gips, og det blir store hauger av den.

Kjemikeren Erling Johnson ved Odda Smelteverk fant en annen vei i 1927–1928. Han brukte *salpetersyre*. Alle nitrater er løselige, så ingenting felles ut. Deretter **kjølte** han løsningen. Kalsiumnitrat løses dårligere i kulde, og store deler av det krystalliserte.`,
    { f: odda(), t: "Odda-prosessen, forenklet. Én stein og én syre gir to slags gjødsel." },
    `Alle løselighetsprodukter endrer seg med temperaturen. For de fleste salter er oppløsningen endoterm, og da øker løseligheten når det blir varmere. Noen gjør det motsatte. Kalsiumkarbonat, kalsiumhydroksid og (over omtrent 40 °C) gips løses dårligere i varmt vann, og derfor setter belegget seg der det er varmest: på varmeelementet, i varmtvannsrøret og på dusjhodet.

### Ionet som gjemmer seg

Noen metallioner kan omgi seg med molekyler og danne et **kompleks**. Sølvioner binder to ammoniakkmolekyler. Da blir det færre frie Ag⁺, og sølvkloridet løses opp for å fylle på:

$$\\text{AgCl(s) + 2 NH₃ ⇌ Ag(NH₃)₂⁺ + Cl⁻}$$

Sølvjodid er så mye tyngre å løse at ammoniakk ikke er nok. Slik kan du skille de to med et reagensrør og en dråpeteller. Også i jorda binder røtter og humus metallioner i komplekser. Uten det ville jern ligget som rust, og plantene ville gulnet midt i et hav av jern.`,
    { feil: "Når du tilsetter et fellesion, blir $K_{sp}$ mindre.", rett: "$K_{sp}$ endrer seg bare med temperaturen. Det er *løseligheten* som blir mindre, nettopp fordi produktet må holde seg likt. Øker den ene faktoren, må den andre ned." }
  ], oppg: [
    { grad: 1, sp: "Løses det mer eller mindre CaCO₃ når du tilsetter …?\na) CaCl₂\nb) saltsyre\nc) NaCl\nd) Na₂CO₃", svar: "a) Mindre (fellesion). b) Mer (karbonatet tar opp protoner). c) Omtrent det samme. d) Mindre (fellesion)." },
    { grad: 2, sp: "Hvilke av disse saltene løses bedre i fortynnet salpetersyre enn i vann, og hvorfor? CaF₂, AgBr, Mg(OH)₂, BaCO₃, AgI", svar: "CaF₂, Mg(OH)₂ og BaCO₃. F⁻, OH⁻ og CO₃²⁻ er baser som tar opp protoner. Br⁻ og I⁻ gjør ikke det." },
    { grad: 3, sp: "Regn ut løseligheten av CaF₂ i disse løsningene:\na) 0,010 mol/L NaF\nb) 0,010 mol/L CaCl₂\nc) Hvorfor virker fluorid sterkere enn kalsium?", svar: "a) s = 3,5 · 10⁻¹¹ : 0,010² = 3,5 · 10⁻⁷ mol/L. b) 0,010 · (2s)² = 3,5 · 10⁻¹¹ gir s = 3,0 · 10⁻⁵ mol/L. c) [F⁻] er i andre potens i uttrykket." },
    { grad: 3, sp: "Regn ut løseligheten av Mg(OH)₂ ved pH 9,0 og ved pH 12,0. Bruk svaret til å forklare hvordan man kan utvinne magnesium fra sjøvann ved å tilsette base.", svar: "pH 9: [OH⁻] = 10⁻⁵, s = 5,6 · 10⁻¹² : 10⁻¹⁰ = 0,056 mol/L. pH 12: s = 5,6 · 10⁻¹² : 10⁻⁴ = 5,6 · 10⁻⁸ mol/L. Ved høy pH felles nesten alt Mg²⁺ ut som hydroksid og kan filtreres fra." },
    { grad: 4, sp: "Du får tre umerkede reagensrør med hvite bunnfall: AgCl, BaSO₄ og CaCO₃. Du har salpetersyre, ammoniakkløsning og vann.\na) Lag en plan som skiller dem.\nb) Skriv likningene for det som skjer.\nc) Hvordan skal avfallet håndteres?", svar: "a) Drypp salpetersyre i en prøve av hver. Den som bruser og løses, er CaCO₃. Drypp ammoniakk i nye prøver av de to andre. Den som løses, er AgCl. Den siste er BaSO₄. b) CaCO₃ + 2 H₃O⁺ → Ca²⁺ + CO₂ + 3 H₂O og AgCl + 2 NH₃ → Ag(NH₃)₂⁺ + Cl⁻. c) Sølv og barium skal i dunken for tungmetaller. Sølvløsning med ammoniakk skal surgjøres med en gang og aldri lagres, for den kan danne eksplosive stoffer." },
    { grad: 5, sp: "På Sørlandet og Vestlandet kalkes noen elver for at laksen skal klare seg. Det spres finmalt CaCO₃.\na) Skriv likningen for det som skjer med H₃O⁺ i sur elv.\nb) Hvorfor løses kalken raskere i sur elv enn i nøytral?\nc) I sur jord løses også aluminium, som er giftig for fisk: Al(OH)₃ ⇌ Al³⁺ + 3 OH⁻. Hvor mange ganger så mye Al³⁺ gir det å gå fra pH 6 til pH 5?\nd) Kalkingen har pågått i mange år selv om nedbøren er blitt mye mindre sur. Drøft hvorfor det kan ta tid.", svar: "a) CaCO₃ + H₃O⁺ → Ca²⁺ + HCO₃⁻ + H₂O. b) CO₃²⁻ fjernes fra likevekten av protonene. c) [OH⁻] blir 10 ganger mindre, og den er i tredje potens: 1000 ganger så mye Al³⁺. d) Jorda har mistet mye av kalsiumet og magnesiumet sitt og dermed bufferen. Den bygges bare opp igjen når berggrunnen forvitrer, og på granitt og gneis går det svært langsomt." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6212 KM6239", antall: 0, inn: [
    `Alle oppgavene om løselighet begynner likt: Skriv likningen for saltet som løses, og finn ut hva som er i vannet fra før. Resten er å sette riktig bokstav på riktig ion.`,
    { tab: [["Ser du …", "gjør du dette"], ["«i rent vann»", "s² eller 4s³"], ["«blir det bunnfall?»", "regn ut Q etter blanding"], ["et ion som er der fra før", "sett inn den konsentrasjonen"], ["pH er oppgitt", "finn [OH⁻] først"], ["syre tilsettes", "er det negative ionet en base?"], ["ammoniakk tilsettes", "tenk kompleks"]] },
    { eks: "Et hardt vann inneholder 0,0020 mol/L Ca²⁺. Noen land tilsetter fluorid i drikkevannet, for eksempel 1,0 mg/L (19,0 g/mol).\n\na) Vil det felles CaF₂ i dette vannet?\n\nb) Hvor mye fluorid kunne vannet holdt på før det skjedde?", navn: "Fluor i hardt vann", los: ["**Hva slags spørsmål?** a er Q mot $K_{sp}$. b er fellesion, der kalsium er der fra før.", "**a)** [F⁻] = 0,0010 : 19,0 = 5,3 · 10⁻⁵ mol/L.", "$Q = 0{,}0020 \\cdot (5{,}3 \\cdot 10^{-5})^2 = 5{,}5 \\cdot 10^{-12}$. Det er mindre enn 3,5 · 10⁻¹¹. Ingen felling.", "**b)** $[\\text{F}^-] = \\sqrt{\\dfrac{3{,}5 \\cdot 10^{-11}}{0{,}0020}} = 1{,}3 \\cdot 10^{-4}$ mol/L, altså 2,5 mg/L.", "**Vurdering:** Det er litt å gå på, men ikke mye. Kjemien sier at det er *mulig*. Om det er *lurt*, handler også om helse, om hva folk alt får fra tannkrem, og om hva de vil ha i vannet sitt."] },
    `### To svar på samme spørsmål

*«Forklar hvorfor marmorstatuer i byer har fått utydelige ansikter.»*`,
    { les: "Middels svar", tekst: `Marmor er laget av kalk, og sur nedbør løser opp kalk. Derfor er statuene slitt.` },
    { les: "Godt svar", tekst: `Marmor er kalsiumkarbonat, CaCO₃, som er tungt løselig i rent vann. Bare rundt ti milligram løses per liter. Men karbonationet er en base. Når det regner surt, reagerer karbonationene med H₃O⁺ og blir til HCO₃⁻ og CO₂. Da synker [CO₃²⁻] under det $K_{sp}$ krever, og mer marmor løses. Er syren svovelsyre fra kull og olje, dannes det i tillegg gips, CaSO₄, som er mye lettere å løse og skaller av. Ytterst på nesa, der regnet treffer mest, forsvinner det først. En statue av granitt på samme torg ville nesten ikke merket det, for den inneholder ikke karbonat.` },
    `Det første svaret nevner riktig årsak. Det andre viser *mekanismen*, bruker likevekten, og legger inn en kontroll til slutt: Hva ville skjedd med en annen stein? En slik sammenligning er den enkleste måten å vise at forklaringen din faktisk forklarer noe.

### Fire feller

- **Å glemme at volumet øker.** Blander du like mye av to løsninger, halveres begge konsentrasjonene før du regner ut Q.
- **Å glemme 2-tallet to ganger.** I CaF₂ er [F⁻] = 2*s*, og den skal *også* i andre.
- **Å doble når ionet er der fra før.** Er [F⁻] oppgitt, setter du inn tallet, ikke det dobbelte.
- **Å sammenligne $K_{sp}$ for salter med ulikt antall ioner.** Regn ut *s* for hvert av dem.

### En oppgave, tatt sakte

*«Hvor mye vann må til for at nitratet fra én tønne blir trygt å drikke?»*

Tønna har 1000 mol nitrat. Den norske grensen for drikkevann er 50 mg/L NO₃⁻. **Masse:** 1000 mol · 62,0 g/mol = 62 kg. **Volum:** 62 000 g : 0,050 g/L = 1 240 000 L, altså 1240 m³. Det er et halvt olympisk svømmebasseng. **Rimelig?** Ingen heller hele tønna i brønnen. Men lekker en tiendedel ut, trengs det fortsatt 124 m³ til å fortynne den. Derfor er det regler for hvor nær vann man får gjødsle, og når på året.

Legg merke til at grensen kan skrives på to måter, og at de to tallene er svært ulike. 50 mg/L nitrat er det samme som omtrent 11 mg/L *nitrogen*, for bare 14 av 62 gram i et mol nitrat er nitrogen. Leser du en vannrapport, må du se etter om det står «NO₃⁻» eller «N» bak tallet. Forveksler du dem, bommer du med en faktor på 4,4 den ene eller den andre veien, og ingen kalkulator vil si fra.

### Fraktbrevet

Sjette linje: Ved regn løser alt seg opp. Ammonium ville blitt holdt igjen av leira. Nitrat blir det ikke. Vannet er nå på vei nedover med nitrogenet vårt, og røttene er i veien. Hvor mye de rekker å fange, kommer vi til å måle. Men først må vi se på en ting planter og fabrikker har til felles: Begge skulle gjerne hatt nitrogenet *uten* å gå veien om 3000 grader.`
  ], oppg: [
    { grad: 1, sp: "En løsning har Q < $K_{sp}$. Er den umettet, mettet eller overmettet?", svar: "Umettet. Det kan løses mer." },
    { grad: 2, sp: "PbSO₄ har $K_{sp}$ = 2,5 · 10⁻⁸ og SrSO₄ 3,4 · 10⁻⁷. Hvilket er mest løselig? Kan du avgjøre det uten å regne?", svar: "SrSO₄. Ja, for begge gir ett av hvert ion, så da er det nok å sammenligne $K_{sp}$." },
    { grad: 3, sp: "I et blybatteri er sulfatkonsentrasjonen omtrent 4 mol/L. Regn ut løseligheten av PbSO₄ i batterisyren, og i rent vann.", svar: "Batteri: 2,5 · 10⁻⁸ : 4 = 6 · 10⁻⁹ mol/L. Rent vann: √(2,5 · 10⁻⁸) = 1,6 · 10⁻⁴ mol/L. (Tallet for batterisyre er grovt, for loven gjelder egentlig fortynnede løsninger.)" },
    { grad: 3, sp: "En løsning har 0,010 mol/L Mg²⁺ og 0,010 mol/L Fe²⁺. NaOH dryppes i. Hvilket hydroksid felles først, og ved hvilken pH begynner det andre?", svar: "Fe(OH)₂ felles først ($K_{sp}$ 4,9 · 10⁻¹⁷). Mg(OH)₂ begynner når [OH⁻] = √(5,6 · 10⁻¹² : 0,010) = 2,4 · 10⁻⁵ mol/L, altså pOH 4,63 og pH 9,37." },
    { grad: 4, sp: "Havet tar opp CO₂. Mange tror at mer CO₂ gir *mer* kalk til skjellene. Forklar med to likevekter hvorfor skjell får det vanskeligere, og nevn én ting regnestykket ikke tar med.", svar: "CO₂ + H₂O + CO₃²⁻ ⇌ 2 HCO₃⁻ går mot høyre, så karbonatet minker. Da blir Q = [Ca²⁺][CO₃²⁻] mindre, og CaCO₃ felles dårligere eller løses. Regnestykket tar for eksempel ikke med at skjell bygges av levende dyr, som bruker energi på å holde pH høyere der skallet vokser, eller at temperatur og trykk varierer med dypet." },
    { grad: 5, sp: "Du skal undersøke hvor godt to jordtyper holder på nitrat og ammonium.\na) Lag en plan med jord i avkuttede plastflasker, gjødselløsning og vann. Hva måler du, og hva holder du likt?\nb) Hva venter du å finne, og hvorfor?\nc) Du får at sandjord holder igjen 5 % av nitratet og leirjord 9 %, med en usikkerhet på 5 prosentpoeng. Hva kan du si?\nd) Hva er den viktigste forskjellen mellom flasken og et ekte jorde?", svar: "a) Samme masse jord, samme mengde løsning og vann, samme tid. Mål NO₃⁻ og NH₄⁺ i vannet som renner ut, for eksempel med teststrimler eller fotometer. Minst tre flasker av hver, og en uten gjødsel som kontroll. b) At nesten alt nitratet renner ut av begge, og at leire holder mest NH₄⁺, fordi leirpartikler er negativt ladde. c) At det ikke er vist noen forskjell; tallene overlapper. Begge slipper gjennom det meste. d) På et jorde vokser det planter som tar opp nitratet, og bakterier som gjør om ammonium til nitrat." }
  ] }
  ],
  sam: [
    "Et tungt løselig salt i vann er en likevekt. $K_{sp}$ er produktet av ionene, med koeffisientene som eksponenter.",
    "I rent vann: $K_{sp} = s^2$ for ett av hvert ion, $4s^3$ for ett og to.",
    "Q større enn $K_{sp}$ gir bunnfall. Husk fortynningen når to løsninger blandes.",
    "**Fellesion** gjør at mindre løses. $K_{sp}$ er uendret.",
    "**Syre** løser salter der det negative ionet er en base: CO₃²⁻, PO₄³⁻, OH⁻, F⁻.",
    "**Komplekser** fjerner frie metallioner, så mer løses.",
    "Nitrat bindes verken i tungt løselige salter eller til leire. Det følger vannet."
  ], samf: fraktbrev(6) }
]];
}
