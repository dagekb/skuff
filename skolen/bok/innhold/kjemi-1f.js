/* Kjemi 1, kapittel 6: Løsninger. Konsentrasjon og fortynning, ppm og ppb i vann og luft, løselighet, fellingsreaksjoner.
   Kilder: Skarbekken og Folla: DMF tiltaksplan 4.1.2022, Prop. 1 S (2026–2027) NFD (1,32 og 17,8 µg/L kobber i 2025, krav 7,8 µg/L). Middelvannføring 16,3 m³/s nederst i Folldal: NVE, søknad om Folla kraftverk.
   Drikkevann: drikkevannsforskriften, vedlegg. Luft: forurensningsforskriften kapittel 7 og luftkvalitetskriteriene, slik Statens vegvesen gjengir dem. CO₂ ute 425,6 ppm i 2025: NOAA (AGGI). 1000 ppm inne: Folkehelseinstituttet.
   Forsøk med vann fra Gorbekken 1:30, 1:50 og 1:100: NGI 2018, gjengitt i tiltaksplanen. Løseligheter: samme tall som i skolen/tegn/kjemi.js. pH-verdiene for hydroksidene er regnet ut fra løselighetsprodukter (CRC): pH der 1 mg/L er igjen. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, RUSTLYS, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, diagram, blande, flaske, etikett, ion, vannmol, kappe, beger, trippel, sym } = BOKER["kjemi-1"].v;
const cu = k => blande("f4f9fc", "3f8fd0", k);
const rekke = () => fig(640, 214, R(0, 168, 640, 46, "#e8edf0", 0, 0) + strek("M0 168H640", GRA, 2.4) + [["0,1", 1], ["0,01", .45], ["0,001", .16], ["0,0001", .05], ["0,00001", 0]].map(([t, k], i) => beger(68 + i * 126, 168, 86, 118, cu(k), .74) + TX(68 + i * 126, 196, t, { s: 19 }) + (i < 4 ? P(`M${92 + i * 126} 34Q${130 + i * 126} 8 ${166 + i * 126} 32`, "none", 2.4, GRA) + pil(160 + i * 126, 28, 168 + i * 126, 34, GRA, 2.6) : "")).join("") + TX(131, 14, "1 del av 10", { s: 16, v: 500, halo: "#fff" }), "Fem begerglass med kobbersulfat. Hvert glass er en tidel så konsentrert som det forrige, fra 0,1 til 0,00001 mol per liter. Fargen forsvinner etter det tredje", 640);
const likt = () => { const r = terning(5), pk = (x0, b, y0, h, n) => { const l = []; let k = 0; while (l.length < n && k++ < 4000) { const x = x0 + 10 + r() * (b - 20), y = y0 + 9 + r() * (h - 18); if (l.every(([a, c]) => Math.hypot(a - x, c - y) > 20)) l.push([x, y]); } return l.map(([x, y]) => C(x, y, 6, BLA, 1.4)).join(""); }; return fig(640, 232, beger(130, 170, 150, 150, "#d7e7f5", .9, { inni: pk(56, 148, 36, 130, 20) }) + beger(330, 170, 150, 150, "#d7e7f5", .45, { inni: pk(256, 148, 104, 62, 10) }) + beger(530, 170, 150, 150, "#d7e7f5", .9, { inni: pk(456, 148, 36, 130, 10) }) + TX(130, 196, "20 i 200 mL", { s: 18 }) + TX(330, 196, "10 i 100 mL", { s: 18 }) + TX(530, 196, "10 i 200 mL", { s: 18 }) + TX(230, 224, "samme konsentrasjon", { s: 18, f: BLA }) + TX(530, 224, "halvparten", { s: 18, f: RUST }), "Tre begerglass. Det første har 20 partikler i 200 milliliter, det andre 10 i 100 milliliter: samme konsentrasjon. Det tredje har 10 i 200 milliliter, halve konsentrasjonen", 620); };
const kolbe = (x, y, s, f, niva) => { const id = "kb" + Math.round(x) + niva, kr = "M-9 -150V-82C-9 -70 -46 -58 -46 -26Q-46 0 -20 0H20Q46 0 46 -26C46 -58 9 -70 9 -82V-150Z"; return G(x, y, s, `<clipPath id="${id}"><path d="${kr}"/></clipPath>` + P(kr, "#fbfdfe", 0) + `<g clip-path="url(#${id})"><rect x="-60" y="${-niva}" width="120" height="${niva}" fill="${f}"/></g>` + P(kr, "none", 2.8) + strek("M-13 -118H13", ROD, 2.6)); };
const maal = () => fig(640, 218, [["1. vei", "nøyaktig"], ["2. løs", "i litt vann"], ["3. hell over", "og skyll etter"], ["4. fyll opp", "til merket"]].map(([a, b], i) => TX(82 + i * 158, 184, a, { s: 19 }) + TX(82 + i * 158, 208, b, { s: 18, v: 500 })).join("")
  + R(32, 116, 100, 38, "#5a6b78", 5, 2.4) + R(44, 126, 52, 20, "#cfe6d6", 2, 1.4) + TX(70, 142, "6,24", { s: 16, f: MORK }) + R(40, 106, 84, 9, "#dfe5ea", 3, 2) + P("M58 104Q82 66 106 104Z", CUBLA, 2)
  + beger(240, 156, 84, 92, cu(.8), .5) + strek("M222 140L262 40", "#8fa2ae", 5)
  + kolbe(420, 156, .98, cu(.55), 52) + G(378, 22, 1, P("M-34 -14L10 0L-4 40L-44 26Z", "#fbfdfe", 2.6) + P("M-16 24L4 14L-4 40L-40 28Z", cu(.8), 0), 0) + strek("M390 24Q414 22 419 60", CUBLA, 3.6)
  + kolbe(556, 156, .98, cu(.4), 118) + TX(576, 47, "merke", { s: 17, a: "start", f: ROD }), "Fire steg for å lage en løsning: vei stoffet, løs det i litt vann i et beger, hell over i målekolben og skyll begeret, fyll til merket med vann", 640);
const fort = () => { const r = terning(8), pr = (x0, y0, b, h, n, d) => { const l = []; let k = 0; while (l.length < n && k++ < 6000) { const x = x0 + r() * b, y = y0 + r() * h; if (l.every(([a, c]) => Math.hypot(a - x, c - y) > d)) l.push([x, y]); } return l.map(([x, y]) => C(x, y, 5, BLA, 1.2)).join(""); }; return fig(640, 226, beger(88, 156, 60, 66, cu(.7), .72, { inni: pr(66, 114, 44, 34, 12, 11.4) }) + pil(148, 100, 232, 100, S, 3) + TX(190, 84, "+ vann", { s: 18 }) + beger(330, 156, 170, 140, cu(.12), .86, { inni: pr(254, 46, 152, 100, 12, 24) }) + TX(88, 186, "12 partikler", { s: 18 }) + TX(330, 186, "12 partikler", { s: 18 }) + TX(88, 212, "lite volum", { s: 18, v: 500 }) + TX(330, 212, "stort volum", { s: 18, v: 500 }) + TX(528, 78, "c₁ · V₁", { s: 26, f: BLA }) + TX(528, 110, "=", { s: 24 }) + TX(528, 142, "c₂ · V₂", { s: 26, f: BLA }) + TX(528, 186, "like mange mol", { s: 18, v: 500 }), "Et lite beger med 12 partikler blir til et stort beger med de samme 12 partiklene når det helles i vann. Derfor er c1 ganger V1 lik c2 ganger V2", 620); };
/* ---------- ppm ---------- */
const stige = () => { const X = v => 40 + (Math.log10(v) + 0) / 5 * 556, pt = (v, t, y, f, a = "middle", dx = 0) => strek(`M${rd(X(v))} ${y > 110 ? 124 : y + 8}V${y > 110 ? y - 18 : 104}`, GRA, 1.8) + C(X(v), 114, 8, f, 2) + TX(X(v) + dx, y, t, { s: 17, a, f: MORK }); return fig(640, 246, R(40, 106, 556, 16, "#e6ebef", 8, 1.6) + seri(6, i => strek(`M${rd(X(10 ** i))} 122v8`, S, 1.8)) + pt(1.32, "Folla\novenfor", 156, GRONN, "middle", 8) + pt(7.8, "kravet", 84, BLA) + pt(17.8, "Folla\nnedenfor", 156, RUST, "middle", 0) + pt(2000, "drikkevann", 84, BLA) + pt(68000, "flaska", 156, RUST, "middle", -4) + [["1 ppb", 1], ["1 ppm", 1e3], ["100 ppm", 1e5]].map(([t, v]) => TX(X(v), 236, t, { s: 18, f: "#5b6671" })).join("") + TX(300, 34, "kobber i vann, µg/L (hver strek er ti ganger mer)", { s: 18, v: 500 }) + ["1", "10", "100", "1000", "10 000", "100 000"].map((t, i) => TX(X(10 ** i), 212, t, { s: 16, v: 500, f: "#5b6671" })).join(""), "Logaritmisk skala fra 1 til 100 000 mikrogram kobber per liter. Folla ovenfor gruvene 1,3, kravet 7,8, Folla nedenfor 17,8, grensen i drikkevann 2000 og flaska 68 000", 620); };
const klasserom = () => diagram({ x: [0, 60, 15], y: [0, 3000, 500], xn: "minutter", yn: "CO₂ (ppm)", b: 600, h: 300, soner: [], serier: [{ p: seri2(0, 60, 2, t => 425 + 2520 * t / 60), f: RUST, linje: true, punkt: false, navn: "ikke ventilasjon", sted: [30, 2250], a: "end" }, { p: seri2(0, 60, 2, t => 425 + 572.7 * (1 - Math.exp(-4.4 * t / 60))), f: BLA, linje: true, punkt: false, navn: "med ventilasjon", sted: [59, 700], a: "end" }, { p: [[0, 1000], [60, 1000]], f: GRA, linje: true, punkt: false, stiplet: true, navn: "norm: 1000 ppm", sted: [59, 1130], a: "end" }], alt: "CO2 i et klasserom gjennom en time. Uten ventilasjon stiger den rett opp fra 425 til nesten 3000 ppm. Med ventilasjon flater den ut rett under 1000" });
const seri2 = (a, b, d, f) => { const l = []; for (let t = a; t <= b + 1e-9; t += d) l.push([t, f(t)]); return l; };
/* ---------- Løselighet ---------- */
const vekt = () => fig(640, 250, strek("M320 74V206M262 210H378", S, 5) + C(320, 70, 8, "#b8c2ca", 2.4) + strek("M118 86L522 54", S, 5) + strek("M118 86L70 146M118 86L166 146M522 54L474 114M522 54L570 114", S, 2) + P("M62 146H174Q166 172 118 172T62 146Z", LYSROD, 2.4) + P("M466 114H578Q570 140 522 140T466 114Z", LYSBLA, 2.4) + ion(90, 130, 14, "+", "#c9b2ee", { s: 20 }) + ion(121, 126, 18, "−", "#a8dca0", { s: 22 }) + ion(150, 131, 13, "+", "#c9b2ee", { s: 20 }) + vannmol(502, 94, 1, 10) + vannmol(540, 96, 1, -20) + TX(118, 200, "kreftene som", { s: 18 }) + TX(118, 224, "holder krystallen", { s: 18, v: 500 }) + TX(522, 170, "kreftene mellom", { s: 18 }) + TX(522, 194, "ioner og vann", { s: 18, v: 500 }) + TX(320, 34, "Hva veier tyngst?", { s: 20, f: MORK }) + TX(320, 238, "her: tungtløselig", { s: 18, f: RUST }), "En skålvekt. På den ene siden kreftene som holder krystallen sammen, på den andre kreftene mellom ionene og vannet. Her veier krystallen tyngst, så saltet er tungtløselig", 600);
const gass = () => F.loselighet(["O2"], { temp: 20, les: "O2" });
/* ---------- Felling ---------- */
const bunnfall = () => trippel(beger(102, 186, 96, 140, "#eef4f8", .82, { inni: P("M57 182Q60 150 80 156T112 152T147 160V182Z", "#fdfdfd", 1.4, "#b9c3cb") + seri(16, i => C(66 + (i * 29) % 74, 84 + (i * 23) % 62, 2.4, "#fff", .8, "#aab4bd")) }) + strek("M102 6V40", GRA, 5) + C(102, 52, 4.6, "#dfe8ef", 1.2), (() => { const g = seri(3, j => seri(4, i => (i + j) % 2 ? ion(62 + i * 26, 118 + j * 26, 13, "−", "#f0d77a", { s: 17 }) : ion(62 + i * 26, 118 + j * 26, 13, "+", "#9fc3e8", { s: 17 }))); return g + ion(40, 40, 13, "+", "#d9c5ef", { s: 16 }) + ion(168, 34, 13, "−", "#b9e0b4", { s: 16 }) + ion(170, 90, 13, "+", "#d9c5ef", { s: 16 }) + ion(30, 94, 13, "−", "#b9e0b4", { s: 16 }) + vannmol(92, 30, .8, 20) + vannmol(124, 64, .8, 130) + vannmol(76, 74, .8, 220); })(), sym(["Ba²⁺(aq)", "+ SO₄²⁻(aq)", "→ BaSO₄(s)"], { y: 78, d: 38, s: 20 }), "Tre bilder av samme felling. Vi ser et hvitt bunnfall i glasset. Partiklene: barium- og sulfationer i et tett mønster, mens natrium- og kloridioner svømmer fritt. Symbolene: Ba2+ pluss SO4 2− gir BaSO4 fast stoff");
const stryk = () => fig(640, 180, [["Ag⁺", 0, 0], ["NO₃⁻", 1, 1], ["Na⁺", 2, 1], ["Cl⁻", 3, 0]].map(([t, i, k]) => R(24 + i * 98, 26, 84, 50, k ? "#eceff2" : LYSBLA, 8, 2) + TX(66 + i * 98, 59, t, { s: 22, f: k ? "#7c868f" : MORK }) + (k ? strek(`M${32 + i * 98} 66L${100 + i * 98} 36`, ROD, 3) : "")).join("") + pil(420, 51, 468, 51, S, 3) + R(480, 26, 136, 50, "#fff", 8, 2.6) + TX(548, 59, "AgCl(s)", { s: 22, f: MORK }) + P("M66 82V112Q66 124 80 124H346Q360 124 360 112V82", "none", 2.6, BLA) + TX(213, 152, "de to som finner hverandre", { s: 18, f: BLA }) + TX(548, 104, "hvitt bunnfall", { s: 18, v: 500 }), "Fire ioner i rekke. Sølv og klorid finner hverandre og blir til fast sølvklorid. Nitrat og natrium er tilskuere og strøket ut", 620);
const phut = () => { const X = p => 150 + (p - 2) * 58, l = [["Fe³⁺", 2.7, "#b5562b"], ["Al³⁺", 4.3, "#aab4bd"], ["Cu²⁺", 6.6, "#4a90c4"], ["Zn²⁺", 8.2, "#8a94a0"], ["Fe²⁺", 8.2, "#6f9f74"]]; return fig(640, 292, l.map(([n, p, f], i) => { const y = 12 + i * 44; return TX(134, y + 23, n, { s: 20, a: "end" }) + R(X(2), y, X(p) - X(2), 32, "#eaf2f7", 0, 0) + R(X(p), y, X(10) - X(p), 32, f, 0, 0) + strek(`M${rd(X(p))} ${y}V${y + 32}`, S, 2.6) + TX(X(p) + 10, y + 22, i ? "felt ut" : "felt ut som hydroksid", { s: 17, a: "start", f: "#fff" }) + (p > 4 ? TX(X(p) - 10, y + 22, "i løsning", { s: 17, a: "end", v: 500 }) : ""); }).join("") + strek(`M${X(2)} 236H${X(10)}`, S, 2.2) + seri(9, i => strek(`M${X(2 + i)} 236v7`, S, 1.8) + TX(X(2 + i), 262, 2 + i, { s: 17, v: 500 })) + TX(X(10), 286, "pH", { s: 18, a: "end" }) + pil(X(2.5), 286, X(2.5), 266, RUST, 2.6) + TX(X(2.5) + 12, 288, "flaska", { s: 18, a: "start", f: RUST }), "Hvor høy pH som må til før det meste er felt ut: jern(III) fra 2,7, aluminium fra 4,3, kobber fra 6,6, sink og jern(II) fra 8,2. Flaska har pH 2,5, og da er alt i løsning", 620); };
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 6 LØSNINGER ==================== */
{ navn: "Løsninger", f: rekke(),
  laer: ["regne med mol per liter, masseprosent og ioner i løsning", "lage og fortynne en løsning nøyaktig", "bruke ppm og ppb, og vurdere vann og luft mot grenseverdier", "forklare hvorfor noe løser seg, med ladning, polaritet og temperatur", "forutsi hva som felles ut når to løsninger blandes"],
  inn: [
    `Glassene på bildet er like godt merket og like godt blandet. I det første er det 0,1 mol kobbersulfat per liter. Så er en tidel tatt ut og fylt opp med vann, fire ganger. I de to siste ser du ingenting, men tell nullene: Det siste glasset inneholder 0,64 milligram kobber per liter. Det er greit for deg og dødelig for en fisk.

Vann som ser rent ut, er altså ikke et svar på noe. Skal vi vite hvordan det står til i Skarbekken, må vi ha tall for hvor mye av hvert stoff det er **per volum**. Dette kapitlet handler om de tallene: hvordan de lages, hvordan de regnes om, hva som bestemmer hvor store de kan bli, og hvordan man får stoffene ut av vannet igjen.`
  ],
  del: [
  { navn: "Mol per liter", ferd: ["kj1-konsentrasjon"], km: "KM6235 KM6236", antall: [1, 1, 0, 1, 1], inn: [
    `Kjemikere måler konsentrasjon i **mol per liter løsning**. Det heter **stoffmengdekonsentrasjon**, og symbolet er $c$. Grunnen er den samme som sist: Reaksjoner skjer mellom antall, og ikke mellom gram.

$$c = \\dfrac{n}{V} \\qquad n = c \\cdot V$$

Volumet skal være i liter. Mange skriver M i stedet for mol/L, så 0,10 M er 0,10 mol/L.

Konsentrasjonen er en egenskap ved løsningen, og ikke ved mengden du har. Drikker du halve glasset, er resten akkurat like søt. Det er derfor kjemikere er så glade i den. To løsninger med samme konsentrasjon har like mange partikler i like store volumer, og skal du ha et bestemt antall partikler, holder det å måle opp et volum. Du slipper å veie noe som helst. En løsning med kjent konsentrasjon er altså et lager av ferdig telte partikler, og pipetten er telleapparatet.`,
    { f: likt(), t: "Tell per volum. De to første glassene er like, selv om det ene har dobbelt så mange partikler." },
    `### Ioner i løsning

Når et salt løser seg, slipper ionene hverandre. Da må du si hva du mener konsentrasjonen *av*. I 0,10 mol/L CaCl₂ finnes det ingen CaCl₂-enheter. Det er 0,10 mol/L Ca²⁺ og 0,20 mol/L Cl⁻, for hver enhet ga to kloridioner. Glukose er et molekyl og deler seg ikke, så der er det ett tall å holde styr på.`,
    { eks: "En løsning er laget av 6,24 g CuSO₄ · 5 H₂O og fylt opp til 250,0 mL. Finn konsentrasjonen av kobber(II)ioner.", los: ["$n = \\dfrac{6{,}24 \\text{ g}}{249{,}71 \\text{ g/mol}} = 0{,}02499$ mol", "$V = 250{,}0$ mL $= 0{,}2500$ L", "$c(\\text{CuSO}_4) = \\dfrac{0{,}02499 \\text{ mol}}{0{,}2500 \\text{ L}} = 0{,}100$ mol/L", "Ett kobberion per formelenhet, så $c(\\text{Cu}^{2+}) = 0{,}100$ mol/L. Sulfat har samme konsentrasjon.", "Krystallvannet blir en del av løsningen. Det teller i massen du veier, men ikke som noe ekstra etterpå."] },
    `### Lag løsningen riktig

Til en nøyaktig løsning trenger du en **målekolbe**. Den har bare én strek, og den streken er til å stole på.`,
    { f: maal(), t: "Fra pulver til 250,0 mL med 0,100 mol/L kobbersulfat." },
    `Rekkefølgen er viktig. Du fyller **til** merket og tilsetter ikke 250 mL vann, for stoffet tar også plass, og ingen vet på forhånd hvor mye. Begeret skylles to–tre ganger over i kolben, ellers står noe av stoffet igjen på glasset. Løsningen skal ha romtemperatur før du fyller de siste dråpene, for varm væske er større enn kald. Til slutt setter du på propp og snur kolben ti ganger. Det siste glemmes ofte, og da er løsningen tynnere øverst enn nederst.

### Fortynning

Heller du vann i en løsning, endrer du volumet, men ikke antall partikler. Stoffmengden er den samme før og etter:

$$c_1 \\cdot V_1 = c_2 \\cdot V_2$$`,
    { f: fort(), t: "Partiklene er de samme. De har bare fått bedre plass." },
    { eks: "Du har 0,100 mol/L kobbersulfat og trenger 50,0 mL med 0,0100 mol/L. Hva gjør du?", los: ["$V_1 = \\dfrac{c_2 \\cdot V_2}{c_1} = \\dfrac{0{,}0100 \\text{ mol/L} \\cdot 50{,}0 \\text{ mL}}{0{,}100 \\text{ mol/L}} = 5{,}00$ mL", "Mål opp 5,00 mL med pipette, ha det i en 50,0 mL målekolbe og fyll til merket.", "Enheten på volumet må være den samme på begge sider. Den kan gjerne være milliliter, for den strykes."] },
    `Skal løsningen bli svært tynn, fortynner man i flere trinn, slik som på bildet foran kapitlet. Skulle du laget det siste glasset i ett steg, måtte du målt opp et par hundredels milliliter, og da er usikkerheten større enn volumet.

### Masseprosent

På eddik, saltvann og hydrogenperoksid står det **masseprosent**: massen av stoffet delt på massen av *hele løsningen*.

$$\\text{masseprosent} = \\dfrac{m(\\text{stoff})}{m(\\text{løsning})} \\cdot 100\\,\\%$$

For å komme derfra til mol per liter trenger du tettheten. Tenk deg alltid én liter, og finn ut hva den veier.`,
    { eks: "Hydrogenperoksid fra apoteket er 3,0 % H₂O₂ og har tetthet 1,01 g/mL. Hva er konsentrasjonen i mol/L?", los: ["Én liter veier $1000 \\text{ mL} \\cdot 1{,}01 \\text{ g/mL} = 1010$ g.", "Av det er $0{,}030 \\cdot 1010 \\text{ g} = 30{,}3$ g H₂O₂.", "$n = \\dfrac{30{,}3 \\text{ g}}{34{,}02 \\text{ g/mol}} = 0{,}89$ mol", "Konsentrasjonen er 0,89 mol/L."] },
    { feil: "250 mL med 0,20 mol/L inneholder 0,20 mol.", rett: "0,20 mol er det som er i en hel liter. I 250 mL er det 0,20 mol/L · 0,250 L = 0,050 mol. Konsentrasjonen er lik i alle volumer, men stoffmengden er det ikke." },
    { tenk: "Du blander 100 mL 0,10 mol/L NaCl med 100 mL 0,30 mol/L NaCl. Hva blir konsentrasjonen? Og hva om du blander 100 mL 0,10 mol/L NaCl med 100 mL 0,10 mol/L CaCl₂? Finn konsentrasjonen av Cl⁻.", svar: "Første: 0,010 mol + 0,030 mol = 0,040 mol i 0,200 L, altså 0,20 mol/L. Andre: 0,010 mol Cl⁻ fra NaCl og 0,020 mol fra CaCl₂ er 0,030 mol i 0,200 L, altså 0,15 mol/L." }
  ], oppg: [
    { grad: 1, sp: "Hvor mange mol er det i:\na) 2,0 L med 0,50 mol/L?\nb) 100 mL med 0,20 mol/L?", svar: "a) 1,0 mol. b) 0,020 mol." },
    { grad: 1, sp: "Skriv konsentrasjonen av hvert ion i:\na) 0,10 mol/L MgCl₂\nb) 0,30 mol/L K₂SO₄", svar: "a) Mg²⁺ 0,10 og Cl⁻ 0,20 mol/L. b) K⁺ 0,60 og SO₄²⁻ 0,30 mol/L." },
    { grad: 2, sp: "Du skal lage 500 mL 0,150 mol/L NaCl.\na) Hvor mange gram trenger du?\nb) Skriv de fire stegene.", svar: "a) 0,0750 mol · 58,44 g/mol = 4,38 g. b) Vei, løs i litt vann, hell over i en 500 mL målekolbe og skyll etter, fyll til merket og bland." },
    { grad: 2, sp: "Til hvilket volum må du fortynne 25,0 mL 2,00 mol/L HCl for å få 0,100 mol/L?", svar: "V₂ = 2,00 · 25,0 : 0,100 = 500 mL. Ha litt vann i kolben først, og hell syren i vannet." },
    { grad: 3, sp: "Husholdningseddik er 7,0 % etansyre med tetthet 1,01 g/mL.\na) Finn konsentrasjonen i mol/L.\nb) Du skal ha 100 mL med 0,10 mol/L etansyre. Hvor mye eddik trenger du?", svar: "a) 70,7 g i en liter, 70,7 : 60,06 = 1,18 mol/L. b) 0,10 · 100 : 1,18 = 8,5 mL." },
    { grad: 3, sp: "En gruppe fortynner 10,00 mL av vannet i flaska til 100,0 mL, og så 10,00 mL av det til 100,0 mL igjen. Sluttløsningen måles til 0,68 mg/L kobber.\na) Hvor mange ganger er vannet fortynnet?\nb) Hva var konsentrasjonen i flaska?\nc) Hvorfor måler de ikke rett på vannet?", svar: "a) 100 ganger. b) 68 mg/L. c) Måleinstrumentet virker bare innenfor et område, og 68 mg/L ligger for høyt." },
    { grad: 4, sp: "Birk lager 0,100 mol/L ved å veie 6,24 g CuSO₄ · 5 H₂O og helle på nøyaktig 250 mL vann. Yonas bruker målekolbe. Birks løsning veies og måles etterpå: 253 mL.\na) Hva er Birks konsentrasjon?\nb) Hvor stor er feilen i prosent?\nc) Når spiller den en rolle, og når gjør den ikke det?", svar: "a) 0,02499 mol : 0,253 L = 0,0988 mol/L. b) 1,2 % for lav. c) Til en titrering eller en standardløsning er det mye. Til et forsøk der kobberet er i overskudd, eller der du bare skal se fargen, betyr det ingenting." },
    { grad: 5, sp: "«Saltet i en pose potetgull tilsvarer 1,4 L havvann.» Du vil sjekke påstanden. Havvann har omtrent 0,47 mol/L Na⁺.\na) Hvilke tall trenger du fra posen?\nb) Posen har 200 g potetgull med 1,2 g salt (NaCl) per 100 g. Regn ut hvor mye havvann det svarer til.\nc) Hva kan ha gått galt i påstanden?\nd) Lag en sammenligning som er riktig, og like lett å huske.", svar: "a) Salt per 100 g og massen av posen. b) 2,4 g NaCl er 0,0411 mol Na⁺. 0,0411 : 0,47 = 0,087 L, altså 87 mL. c) Påstanden er 16 ganger for høy. Kanskje har noen brukt gram der det skulle vært mol, eller tatt feil av desiliter og liter. d) For eksempel: «En halv kopp sjøvann». Verdens helseorganisasjon anbefaler under 5 g salt om dagen for voksne, så posen er nesten halvparten." }
  ] },
  { navn: "Én av en million", ferd: ["kj1-ppm"], km: "KM6236 KM6237", antall: [1, 1, 1, 1, 1], inn: [
    `I vann og luft er det ofte de små mengdene som avgjør. Nedenfor gruvene i Folldal var det i 2025 i snitt 17,8 mikrogram kobber i hver liter elvevann. Det er 0,00000178 prosent, og et tall med så mange nuller er det ingen som leser riktig to ganger. Derfor har vi egne enheter for små andeler.

**ppm** betyr *parts per million*, milliondeler. **ppb** er *parts per billion*, og en engelsk *billion* er en norsk milliard. Mellom dem er det en faktor på tusen: 1 ppm = 1000 ppb.

Noen følelser for størrelsen: Ett sekund av elleve og et halvt døgn er 1 ppm. Ett sekund av 32 år er 1 ppb.`,
    { regel: `I **tynne vannløsninger** veier én liter 1 kg, og ett milligram er en milliondel av et kilo. Derfor er

- 1 ppm = 1 mg/L
- 1 ppb = 1 µg/L

I **luft** er ppm en andel av *volumet*, og dermed av molekylene. Der gjelder ikke regelen over.`, navn: "ppm er to ting" },
    { f: stige(), t: "Samme stoff på tre steder, og to grenser. Fra flaska til Folla er det nesten 4000 ganger ned. Det er likevel mer enn det dobbelte av kravet." },
    `Legg merke til at det er to grenser på skalaen, og at de er 256 ganger fra hverandre. Vi mennesker får 2 milligram kobber per liter i drikkevannet og regnes for trygge. Kravet til Folla er 7,8 mikrogram. Du kan altså ikke spørre om vann er «rent». Du må spørre: rent nok for hvem?

### Fra mol til milligram

Skal du bruke tallene i en reaksjon, må du ha mol per liter. Skal du sammenligne med en grense, må du ha milligram per liter. Molmassen er broen, og så ganger du med tusen for å gå fra gram til milligram.`,
    { eks: "Hvor mange mol kobber per liter er det i Folla nedenfor gruvene, og ville det vært lov i springen?", los: ["17,8 µg/L = $17{,}8 \\cdot 10^{-6}$ g/L", "$c = \\dfrac{17{,}8 \\cdot 10^{-6} \\text{ g/L}}{63{,}55 \\text{ g/mol}} = 2{,}80 \\cdot 10^{-7}$ mol/L", "Grensen i drikkevannsforskriften er 2,0 mg/L = 2000 µg/L.", "$\\dfrac{2000}{17{,}8} = 112$. Vannet ligger 112 ganger under grensen for kobber.", "Kobberet ville altså ikke stoppet det. Men drikkevann skal også kontrolleres for bakterier, andre metaller og mye annet, så svaret sier ikke at elva er drikkevann."] },
    `### Fortynning på ordentlig

Kan vi forstå hvorfor det blir akkurat rundt 18? Hvert år renner det 8,9 tonn kobber ut av gruva. NVE har regnet ut at Folla i gjennomsnitt fører 16,3 kubikkmeter vann i sekundet nederst i Folldal.`,
    { eks: "Hvilken konsentrasjon gir 8,9 tonn kobber i året, jevnt blandet i 16,3 m³ vann i sekundet?", los: ["Vann på et år: $16{,}3 \\text{ m}^3\\text{/s} \\cdot 3{,}154 \\cdot 10^7 \\text{ s} = 5{,}14 \\cdot 10^8$ m³ $= 5{,}14 \\cdot 10^{11}$ L", "Kobber: $8{,}9$ tonn $= 8{,}9 \\cdot 10^{12}$ µg", "$$\\dfrac{8{,}9 \\cdot 10^{12} \\text{ µg}}{5{,}14 \\cdot 10^{11} \\text{ L}} = 17 \\text{ µg/L}$$"] },
    `Det er forbløffende nær det som er målt. Litt av treffet er flaks, for tallene er fra ulike år og ulike steder. Målingen er gjort lenger oppe, der elva fører mindre vann. Da skulle tallet egentlig vært høyere enn 17. At det ikke er det, passer med noe tiltaksplanen forteller: En del av metallet binder seg til bunnen like nedenfor utløpet. Men størrelsesordenen er riktig. Fortynning forklarer det meste.

Det viser også hva et mål som «90 prosent mindre kobber» er verdt. Et tidels utslipp gir rundt 2 µg/L i tillegg til det som er der fra før, og da er elva under kravet på 7,8 med god margin.

### Luft

I luft oppgis gasser både i ppm og i **mikrogram per kubikkmeter**. Broen er molvolumet. Ved 25 °C er det 24,5 liter i et mol gass, uansett hvilken:

$$\\text{mg/m}^3 = \\text{ppm} \\cdot \\dfrac{M}{24{,}5}$$

her med molmassen i g/mol. Nitrogendioksid fra trafikk er et eksempel. Grensen for årsgjennomsnittet i forurensningsforskriften er 40 µg/m³, mens Folkehelseinstituttet og Miljødirektoratet anbefaler høyst 10.`,
    { tab: [["Stoff", "Lovlig grense", "Anbefalt"], ["NO₂", "40 µg/m³", "10 µg/m³"], ["svevestøv, PM10", "20 µg/m³", "15 µg/m³"], ["svevestøv, PM2,5", "10 µg/m³", "5 µg/m³"]], t: "Årsmiddel for uteluft. PM2,5 er partikler mindre enn 2,5 mikrometer. Etter forurensningsforskriften og luftkvalitetskriteriene, lest i 2026." },
    `At det finnes to tall, er ikke en feil. Den anbefalte verdien sier hva som er best for helsen, også til dem som har astma. Den lovlige sier hva kommunen må få til. Det er lurt å oppgi hvilken man mener.

### Lufta i klasserommet

Ute var det i 2025 i snitt 425,6 ppm karbondioksid. Inne stiger det, for hver av dere puster ut omtrent 18 liter i timen. Folkehelseinstituttets norm er at det ikke bør være mer enn 1000 ppm. CO₂ er ikke farlig på det nivået. Det er et mål på hvor gammel lufta er, og på alt det andre som er i den.`,
    { f: klasserom(), t: "Regnet for 28 personer og 200 m³ luft. Med ventilasjon på 880 m³ i timen flater det ut rett under normen." },
    `Kurven er en **modell**. Den går ut fra at lufta er helt blandet og at alle puster like mye. Et måleinstrument på en pult ved vinduet vil si noe annet, og forskjellen mellom modellen og målingen er det som er verdt å undersøke. Når du får en slik graf, spør du etter tre ting: Hva er regnet, hva er målt, og hvor sto måleren?`,
    { feil: "1000 ppm CO₂ er 1000 mg CO₂ per liter luft.", rett: "Det gjelder bare i vann. I luft er det 1000 av en million *molekyler*, altså 1 mL CO₂ i hver liter luft. Regner du om, blir det 1,8 mg per liter, eller 1800 mg/m³." }
  ], oppg: [
    { grad: 1, sp: "Regn om.\na) 0,25 ppm i vann til mg/L\nb) 15 µg/L til ppb\nc) 3 ppm til ppb", svar: "a) 0,25 mg/L. b) 15 ppb. c) 3000 ppb." },
    { grad: 1, sp: "Grensene i drikkevann er 0,2 mg/L for jern og 10 µg/L for bly. En prøve har 0,15 mg/L jern og 0,012 mg/L bly. Er den innenfor?", svar: "Jern er innenfor. Bly er 12 µg/L og over grensen på 10." },
    { grad: 2, sp: "En vannprøve har 4,0 · 10⁻⁴ mol/L nitrat. Molmassen er 62,01 g/mol. Finn konsentrasjonen i mg/L, og sammenlign med grensen på 50 mg/L.", svar: "4,0 · 10⁻⁴ · 62,01 = 0,0248 g/L = 25 mg/L. Halvparten av grensen." },
    { grad: 2, sp: "Et svømmebasseng rommer 2500 m³. Hvor mange gram bly skal til for å komme opp i 10 ppb?", svar: "2,5 · 10⁶ L · 10 µg/L = 2,5 · 10⁷ µg = 25 g. Et fiskesøkke." },
    { grad: 3, sp: "Et målested viser 25 µg/m³ NO₂ i snitt over året.\na) Regn om til ppb ved 25 °C. M = 46,01 g/mol.\nb) Er det lovlig? Er det bra?", svar: "a) 0,025 mg/m³ · 24,5 : 46,01 = 0,0133 ppm = 13 ppb. b) Det er lovlig (under 40), men to og en halv gang så mye som anbefalt (10)." },
    { grad: 3, sp: "28 personer puster ut 18 L CO₂ i timen hver i et rom på 200 m³ uten ventilasjon.\na) Hvor mange ppm stiger CO₂ i timen?\nb) Når passeres 1000 ppm, hvis dere starter på 425?\nc) Nevn to ting modellen ikke tar med.", svar: "a) 504 L i 200 000 L er 0,00252 = 2520 ppm i timen. b) 575 : 2520 = 0,228 time, etter knapt 14 minutter. c) For eksempel at noe luft lekker ut og inn, at noen beveger seg mer, og at lufta ikke er helt blandet." },
    { grad: 4, sp: "Oda finner to overskrifter om samme prøve: «Vannet inneholder 0,3 ppm av miljøgiften» og «Vannet inneholder 300 milliarddeler av miljøgiften».\na) Er tallene like?\nb) Hvorfor tror du den ene høres verre ut?\nc) Hvilke to opplysninger mangler i begge?", svar: "a) Ja, 0,3 ppm = 300 ppb. b) 300 er et stort tall, og enheten leser de færreste. c) Hva grensen eller den vanlige bakgrunnsverdien er, og hvem som utsettes for det og hvor lenge. Hvilket stoff det er, bør også stå der." },
    { grad: 5, sp: "Lag en undersøkelse av lufta på skolen med CO₂-måler.\na) Skriv et spørsmål som kan besvares med tall.\nb) Hvor og når måler dere, og hva holder dere likt?\nc) Måleren har en usikkerhet på ± 50 ppm. Hva betyr det for å si at et rom er over eller under 1000?\nd) Skriv en anbefaling til rektor på tre setninger for ett tenkt resultat.", svar: "a) For eksempel: «Hvor mange minutter tar det før rom 214 passerer 1000 ppm når alle sitter inne og døra er lukket?» b) Midt i rommet i hodehøyde, ikke rett ved noen som puster på den, samme antall elever og samme start. Mål ute som kontroll: Det skal være rundt 425. c) Målinger mellom 950 og 1050 kan ikke avgjøres. Rommet kan være på begge sider. d) Egen tekst. God når den har et tall, en usikkerhet og et tiltak som passer til." }
  ] },
  { navn: "Hvorfor noe løser seg", ferd: ["kj1-loselighet"], km: "KM6227", antall: [1, 0, 1, 1, 1], inn: [
    `Rør en skje salt i vann, og den blir borte. Rør den i matolje, og den ligger der til jul. Skyldes det at olje er tykkere? Nei. Prøv med bensin eller heksan, som er tynnere enn vann, og saltet ligger der fortsatt.

Noe løser seg når de nye tiltrekningskreftene, mellom stoffet og løsemiddelet, er sterke nok til å erstatte de gamle, som holdt stoffet sammen. Det er en konkurranse mellom krefter, og alt du lærte om bindinger og polaritet i kapittel 2, kommer til nytte her.`,
    { f: F.bilde("losning", { navn: true, anim: false }), t: "Oksygensiden av vannet er litt negativ og trekker på Na⁺. Hydrogensiden er litt positiv og trekker på Cl⁻." },
    `Kraften mellom et ion og et polart molekyl kalles **ion-dipol-binding**. Hver av dem er svak sammenlignet med ionebindingen i krystallen. Men det er mange vannmolekyler om hvert ion, gjerne seks, og til sammen klarer de å dra ionet løs. Ioner med vann rundt seg heter **hydratiserte**, og det er dette (aq) betyr.

### Likt løser likt

Olje består av upolare molekyler. De trekker på hverandre med svake londonkrefter, og vann trekker nesten ikke på dem i det hele tatt. Vannmolekylene har til gjengjeld sterke hydrogenbindinger seg imellom. For at olje skulle løse seg, måtte vannet gi slipp på mange av dem og få nesten ingenting igjen. Det skjer ikke, og oljen blir liggende for seg selv.`,
    { tab: [["Stoff", "I vann (polart)", "I heksan (upolart)"], ["natriumklorid, ioner", "løses", "løses ikke"], ["sukker, mange OH", "løses", "løses ikke"], ["matolje, upolar", "løses ikke", "løses"], ["jod, I₂, upolart", "løses dårlig", "løses godt"], ["etanol, begge deler", "løses", "løses"]], t: "«Likt løser likt» er en huskeregel. Forklaringen er kreftene." },
    `Mange molekyler har to sider. Etanol har en kort, upolar hale og en OH-gruppe som lager hydrogenbindinger, og blandes med vann i alle forhold. Blir halen lengre, taper OH-gruppen. Butan-1-ol løser seg litt, og oktan-1-ol nesten ikke. Såpe utnytter dette: et langt molekyl med en ladet ende som vil være i vannet og en hale som vil være i fettet.

### Ladning

Store ladninger trekker hardt. I natriumklorid er ionene 1+ og 1−. I magnesiumoksid er de 2+ og 2−, og kreftene mellom dem er omtrent fire ganger så store av den grunn alene. Vannmolekylene trekker også hardere på de store ladningene, men som regel vinner krystallen.`,
    { f: vekt(), t: "Begge skålene blir tyngre når ladningen øker. Derfor er det ikke alltid lett å forutsi hvem som vinner." },
    `Derfor er salter der *begge* ionene har ladning 2 eller 3, ofte tungtløselige: kalk (CaCO₃), aluminiumfosfat (AlPO₄), kobbersulfid (CuS). Det er en tendens og ingen lov. Magnesiumsulfat har 2+ og 2− og løser seg utmerket, og sølvklorid har bare 1+ og 1− og løser seg nesten ikke. Modellen er god nok til å forklare det du ser. Skal du vite sikkert, slår du opp.

### Temperatur

For de fleste faste stoffer øker løseligheten når vannet varmes. Men hvor mye, varierer enormt.`,
    { f: F.loselighet(["KNO3", "NaCl"], { temp: 60, les: "KNO3", maks: 200 }), t: "Gram stoff som kan løses i 100 g vann. Ved 60 °C er det 110 g kaliumnitrat og 37 g natriumklorid." },
    `På kurven er løsningen **mettet**: Ikke mer kan løses. Under er den **umettet**. Over kurven er den **overmettet**, og det er en ustabil tilstand som kan vare til noen kikker stygt på den. Et støvkorn eller en krystall er nok, og så faller overskuddet ut. En mettet løsning er ikke i ro. Ioner løsner og fester seg hele tiden, like fort begge veier.

Den bratte kurven til kaliumnitrat er nyttig. Løs mye i varmt vann og kjøl ned, og det faller ut som rene krystaller, mens litt salt som var blandet i, blir igjen i væsken. Metoden heter **omkrystallisering**.`,
    { eks: "Du løser 100 g KNO₃ i 100 g vann ved 60 °C og kjøler til 20 °C. Hvor mye krystalliserer?", los: ["Ved 60 °C kan det løses 110 g, så alt er løst.", "Ved 20 °C kan det løses 31,6 g.", "$100 - 31{,}6 = 68$ g faller ut.", "Var det 5 g NaCl med i blandingen, ble alt det værende i løsningen, for ved 20 °C er det plass til 35,9 g."] },
    `Gasser gjør det motsatte. Molekylene i en gass er fri fra før, og mer varme gir dem bare fart nok til å stikke av. Derfor bruser lunken brus over, og derfor kan fisk mangle oksygen på varme dager.`,
    { f: gass(), t: "Oksygen i vann som er i kontakt med luft, i mg per liter. Kaldt vann har mest." },
    { gjor: `Du trenger kaffefilter, sorte tusjer av ulike merker (vannbaserte), et glass og litt vann.

1. Klipp filteret i strimler på 2 cm. Tegn en strek med blyant 2 cm fra kanten, og en prikk med tusj på streken.
2. Heng strimmelen i glasset så vannet når opp på papiret, men ikke til prikken.
3. Ta den opp når vannet er nesten øverst, og marker hvor langt det kom.
4. Mål hvor langt hver farge har gått, og del på avstanden vannet gikk.
5. Forklar: Fargene som vandret langt, liker vannet best. Hva liker de andre?
6. Prøv en vannfast tusj. Hvorfor blir den stående?`, navn: "Hva er svart laget av?" },
    { feil: "Sukker løser seg fortere i varmt vann, så det kan løses mer.", rett: "Det er to forskjellige ting. Hvor *fort* det går, øker med varme og røring. Hvor *mye* det er plass til, øker også med varme, men røring hjelper ikke. Er løsningen mettet, kan du røre til armen faller av." }
  ], oppg: [
    { grad: 1, sp: "Løses stoffet best i vann eller i heksan?\na) KCl\nb) voks (lange hydrokarboner)\nc) glukose\nd) brom, Br₂", svar: "a) Vann. b) Heksan. c) Vann. d) Heksan." },
    { grad: 1, sp: "Les av kurven eller teksten: Hvor mye NaCl kan løses i 100 g vann ved 60 °C? Hvor mye mer er det enn ved 20 °C, der det er 35,9 g?", svar: "37 g. Omtrent 1 g mer, altså nesten ingen forskjell." },
    { grad: 2, sp: "Tegn eller beskriv hvordan vannmolekylene vender seg rundt:\na) K⁺\nb) Br⁻", svar: "a) Oksygenet inn mot ionet. b) Hydrogenet inn mot ionet." },
    { grad: 2, sp: "Oksygen i vann er 14,6 mg/L ved 0 °C og 9,1 mg/L ved 20 °C.\na) Hvor mange prosent mindre er det i det varme vannet?\nb) Hvorfor er det dobbelt uheldig for fisk i varmt vann?", svar: "a) (14,6 − 9,1) : 14,6 = 38 %. b) Fisken er vekselvarm. I varmt vann bruker den mer oksygen, samtidig som det er mindre av det." },
    { grad: 3, sp: "Du har 50 g vann ved 50 °C mettet med KNO₃ (85,5 g per 100 g vann). Det kjøles til 10 °C, der løseligheten er 20,9 g per 100 g.\na) Hvor mye KNO₃ er løst i starten?\nb) Hvor mye faller ut?", svar: "a) 42,8 g. b) Ved 10 °C er det plass til 10,5 g. Det faller ut 32,3 g." },
    { grad: 3, sp: "Sett stoffene i rekkefølge etter hvor godt de løser seg i vann, og begrunn: heksan-1-ol, etanol, butan-1-ol, heksan.", svar: "Etanol, butan-1-ol, heksan-1-ol, heksan. Alle alkoholene har én OH-gruppe som kan lage hydrogenbindinger, men den upolare halen blir lengre. Heksan har ingen polar gruppe." },
    { grad: 4, sp: "En nettside skriver: «Vitamin C er vannløselig og vitamin D er fettløselig. Derfor er vitamin C trygt i alle mengder.»\na) Vitamin C har fire OH-grupper og seks karbonatomer. Vitamin D har én OH-gruppe og 27 karbonatomer. Stemmer den første setningen?\nb) Hva er rimelig i den andre, og hva er galt?", svar: "a) Ja. Mange polare grupper på et lite molekyl gir god løselighet i vann. Én OH på et stort hydrokarbonskjelett gir det motsatte. b) Vannløselige stoffer skilles lettere ut med urinen, mens fettløselige kan hope seg opp. Men «i alle mengder» følger ikke. Store doser vitamin C kan gi magetrøbbel og øke faren for nyrestein. Dosen avgjør, også for det som er vannløselig." },
    { grad: 5, sp: "Når det sure gruvevannet tilsettes kalk, faller noe av sulfaten ut som gips, CaSO₄ · 2 H₂O. Av gips løser det seg omtrent 2,4 g i en liter vann.\na) Hvor mange mg sulfat per liter er det i en mettet gipsløsning?\nb) Vannet har 4418 mg/L sulfat. Hvor mye kan kalk i beste fall fjerne?\nc) Kunne du brukt bariumioner i stedet? BaSO₄ er nesten uløselig. Drøft kjemi, giftighet og pris.\nd) Bør man rense sulfaten? Hva må du vite for å svare?", svar: "a) 2,4 : 172,18 = 0,0139 mol/L. Ganget med 96,06 er det 1340 mg/L. b) Omtrent 3080 mg/L, 70 prosent. I ekte vann kan tallet avvike, for andre ioner påvirker løseligheten. c) Kjemisk ville det virke svært godt. Men løselige bariumsalter er giftige og dyre, og et overskudd ville gå ut i elva. d) Hvor mye sulfat livet i elva tåler etter fortynning, og hva det koster. Sulfat er langt mindre giftig enn kobber. Grensen i drikkevann er 250 mg/L." }
  ] },
  { navn: "Bunnfall", ferd: ["kj1-felling"], km: "KM6227 KM6235", antall: [1, 1, 1, 1, 1], inn: [
    `Yonas drypper en klar løsning av bariumklorid i et reagensrør med vann fra flaska. Det blir hvitt på et øyeblikk, som om noen har blåst mel inn i glasset. Så tar han et nytt rør og drypper sølvnitrat i det. Nesten ingenting.

To dråper, to svar. Det er mye sulfat i vannet og svært lite klorid. Det er kanskje den billigste kjemiske analysen som finnes.`,
    { f: bunnfall(), t: "Barium- og sulfationene passer så godt sammen at vannet ikke får dem fra hverandre." },
    `En **felling** skjer når to ioner som danner et tungtløselig salt, møtes i en løsning. Bunnfallet som faller ut, er det samme saltet du ikke ville klart å løse opp. Det er derfor de to delkapitlene henger sammen: Felling er løselighet baklengs.

### Hvilke par feller ut?

Du trenger å kunne to linjer utenat, og resten er oppslag:

- Alle salter med Na⁺, K⁺, NH₄⁺ og alle nitrater er **lettløselige**.
- Karbonater, fosfater og hydroksider er **tungtløselige**, bortsett fra med ionene i linjen over.`,
    { tab: [["Ion", "Stort sett", "Unntak"], ["Cl⁻, Br⁻, I⁻", "lettløselig", "med Ag⁺ og Pb²⁺"], ["SO₄²⁻", "lettløselig", "med Ba²⁺ og Pb²⁺, og Ca²⁺ til dels"], ["CO₃²⁻, PO₄³⁻", "tungtløselig", "med Na⁺, K⁺, NH₄⁺"], ["OH⁻", "tungtløselig", "med Na⁺, K⁺, Ba²⁺, og Ca²⁺ til dels"], ["S²⁻", "tungtløselig", "med gruppe 1 og 2 og NH₄⁺"]] },
    `### Tenk ioner

Når du blander to saltløsninger, er alt som finnes i glasset, løse ioner. Glem hvilke salter de kom fra. Skriv opp ionene, prøv de *nye* parene, og slå opp.`,
    { f: stryk(), t: "AgNO₃ og NaCl blandes. Natrium og nitrat gjør ingenting. De er tilskuerioner." },
    { regel: `1. Skriv alle ionene i begge løsningene.
2. Prøv de nye parene mot tabellen.
3. Skriv formelen for bunnfallet. Ladningene skal gå opp i null.
4. Skriv nettolikningen, med koeffisienter og tilstander.
5. Ble det ingen tungtløselige par? Da skriver du «ingen reaksjon». Det er også et svar.`, navn: "Forutsi en felling" },
    { eks: "50,0 mL 0,100 mol/L CuSO₄ blandes med 50,0 mL 0,150 mol/L NaOH. Hva felles ut, og hvor mye?", los: ["Ioner: Cu²⁺, SO₄²⁻, Na⁺, OH⁻. Nye par: Cu²⁺ med OH⁻ (tungtløselig) og Na⁺ med SO₄²⁻ (løselig).", "$\\text{Cu}^{2+}\\text{(aq)} + 2\\,\\text{OH}^-\\text{(aq)} \\rightarrow \\text{Cu(OH)}_2\\text{(s)}$", "$n(\\text{Cu}^{2+}) = 0{,}100 \\cdot 0{,}0500 = 0{,}00500$ mol", "$n(\\text{OH}^-) = 0{,}150 \\cdot 0{,}0500 = 0{,}00750$ mol. Delt på 2: 0,00375.", "OH⁻ begrenser. Det blir 0,00375 mol Cu(OH)₂.", "$m = 0{,}00375 \\text{ mol} \\cdot 97{,}57 \\text{ g/mol} = 0{,}366$ g. Væsken over er fortsatt blå, for en firedel av kobberet er igjen."] },
    `### Slik renser man vann

De fleste renseanlegg for metaller bygger på én enkelt idé: Hydroksidene er tungtløselige. Hev pH, altså få mer OH⁻ i vannet, og metallionene faller ut. Men de gjør det ikke samtidig.`,
    { f: phut(), t: "Fargen begynner der bare 1 mg/L er igjen i vannet, regnet ut fra tabellverdier. I ekte vann forskyves tallene, men rekkefølgen holder." },
    `Norges Geotekniske Institutt prøvde det i 2018. De blandet gruvevann med vann fra Gorbekken, som renner like ved og har nøytralt og litt kalkrikt vann. Med 30 deler bekk til én del gruvevann kom pH opp i 3 til 3,5, og det meste av jernet falt ut. Med 50 deler var pH over 5, og aluminiumet fulgte etter. Kobberet lot seg knapt merke ved det. Selv med 100 deler forsvant bare en firedel. Sinken brydde seg ikke i det hele tatt.

Se på figuren igjen, og du ser hvorfor. Rekkefølgen er akkurat den samme. Det betyr også at metodene kan utnyttes hver for seg: Feller man jernet først og fjerner det, blir slammet etterpå rikere på kobber.

Det var forresten for lite vann i Gorbekken til at dette kunne løse saken. Skal 50 deler bekk møte alt gruvevannet, trengs det rundt 200 liter i sekundet, hele året. Løsningen ble skrinlagt som annet enn et tillegg i flomperioder.`,
    { tenk: "Fortynner man vannet med 100 deler bekk uten at noe kobber felles ut, blir konsentrasjonen 0,67 mg/L. Har man da renset vannet?", svar: "Nei. Man har fortynnet det. Like mange kilo kobber renner fortsatt ut i Folla hvert år. Rensing er å ta stoffet ut av vannet. Fortynning kan gjøre et utslipp mindre giftig akkurat der det skjer, men summen er den samme." },
    { gjor: `Du trenger to glass, grønnsåpe, vann fra springen og en flaskevannstype med mye kalsium (se etter mer enn 100 mg/L på etiketten).

1. Hell 1 dL av hvert vann i glassene.
2. Ha 5 dråper såpe i hvert, rør rolig og se etter grums.
3. Rist eller pisk. I hvilket glass skummer det best?
4. Forklar med en nettolikning. Skriv såpeionet som R⁻: Det tar to av dem for hvert Ca²⁺.
5. Hvorfor bruker man mer vaskepulver der vannet er hardt?`, navn: "Bunnfall i oppvaskkummen" },
    { feil: "Løsningene ble blandet og ingenting skjedde, så ionene reagerte og ble borte.", rett: "Ionene er der fortsatt. De har bare ikke noe tungtløselig å bli til. Å hevde at det ikke skjedde noe, er helt i orden når det er det som skjedde." },
    `### Etiketten så langt`,
    { f: etikett(6), t: "Nå er tallene i en enhet som kan sammenlignes med en grense." }
  ], oppg: [
    { grad: 1, sp: "Er saltet lettløselig eller tungtløselig?\na) KNO₃\nb) CuCO₃\nc) (NH₄)₂SO₄\nd) PbI₂", svar: "a) Lett. b) Tungt. c) Lett. d) Tungt." },
    { grad: 1, sp: "Skriv nettolikningen når det dannes:\na) AgBr\nb) Fe(OH)₂", svar: "a) Ag⁺(aq) + Br⁻(aq) → AgBr(s). b) Fe²⁺(aq) + 2 OH⁻(aq) → Fe(OH)₂(s)." },
    { grad: 2, sp: "Blir det bunnfall? Skriv nettolikning eller «ingen reaksjon».\na) Na₂CO₃ + CaCl₂\nb) KNO₃ + NaCl\nc) Pb(NO₃)₂ + Na₂SO₄", svar: "a) Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s). b) Ingen reaksjon. c) Pb²⁺(aq) + SO₄²⁻(aq) → PbSO₄(s)." },
    { grad: 2, sp: "Et renseanlegg for kloakk tilsetter Fe³⁺ for å felle fosfat.\na) Skriv nettolikningen.\nb) Hvor mange gram Fe³⁺ trengs minst for 1,0 kg PO₄³⁻?", svar: "a) Fe³⁺(aq) + PO₄³⁻(aq) → FePO₄(s). b) 1000 : 94,97 = 10,53 mol. Like mye jern: 588 g." },
    { grad: 3, sp: "Et umerket glass inneholder ett av stoffene NaCl, Na₂SO₄, Na₂CO₃ eller NaNO₃ i vann. Du har AgNO₃, BaCl₂ og litt saltsyre. Lag en plan som avgjør hvilket det er.", svar: "Ta en liten prøve og drypp i saltsyre: Bobler det, er det karbonat. Ny prøve med BaCl₂: hvitt bunnfall (og ingen bobler med syre) betyr sulfat. Ny prøve med AgNO₃: hvitt bunnfall betyr klorid. Ingen av delene: nitrat. Tilsett ikke saltsyre i samme prøve som sølv, for den inneholder klorid." },
    { grad: 3, sp: "Vannet i flaska har 46,0 mmol/L sulfat. «Da er det 0,460 g sulfat i 100 mL», sier Birk.\na) Hva har han byttet om på? Regn ut riktig tall.\nb) Hvor mye BaSO₄ felles ut av 100 mL vann med overskudd av Ba²⁺?", svar: "a) Han har lest stoffmengde som masse. Det er 4,60 mmol i 100 mL, og 4,60 · 96,06 = 442 mg = 0,442 g. At tallene er så like, er en tilfeldighet: 96 er nesten 100. b) 4,60 mmol BaSO₄ · 233,39 g/mol = 1,07 g." },
    { grad: 4, sp: "Et anlegg feller ut metallene fra gruvevannet i Folldal. Vannet har 961 mg/L Fe, 200 Al, 68 Cu og 48 Zn. Hvis alt felles som Fe(OH)₃, Al(OH)₃, Cu(OH)₂ og Zn(OH)₂, blir det 1839, 578, 104 og 73 mg per liter.\na) Vis at tallet for Cu(OH)₂ stemmer.\nb) Hvor mange tonn tørt hydroksid blir det i året med 130 800 m³ vann?\nc) Tiltaksplanen regner med 600 til 1100 m³ slam i året. Hvordan kan det bli så mye mer enn svaret i b?\nd) Kobberet er bare 2,6 prosent av slammet. Hva kan man gjøre om man vil selge det?", svar: "a) 0,068 : 63,55 · 97,57 = 0,104 g. b) 2,594 g/L · 1,308 · 10⁸ L = 3,39 · 10⁸ g = 339 tonn. c) Slammet er mest vann, og bruker man kalk, faller det også ut gips. d) Felle i to trinn: jern og aluminium ved lav pH først, og så kobberet for seg. Da blir det andre slammet lite og rikt." },
    { grad: 5, sp: "Kommunestyret i Folldal sa i 2010 at de ville ha et renseanlegg som *gjenvinner* metallene. Skriv et kort svar til en politiker som spør: «Hvorfor er ikke det bare å gjøre?»\na) Forklar i tre setninger hva felling er.\nb) Forklar hvorfor kobberet er vanskeligst å få alene.\nc) Nevn én fordel gjenvinning har, som ikke er penger.\nd) Si hva du ikke vet.", svar: "a) Egen tekst: Metallene er løst som ioner. Tilsetter vi noe basisk, dannes hydroksider som ikke løser seg. De kan filtreres fra. b) Det er 16 ganger flere jernioner enn kobberioner, og jern og aluminium faller ut før kobberet og drar noe av det med seg. c) Mindre slam som må ligge i et deponi med farlig avfall, eller mindre behov for ny gruvedrift. d) For eksempel hvor rent kobberet blir, hva det koster i drift, og om metoden tåler vinter og flom." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6227 KM6235 KM6236", antall: 0, inn: [
`Dette kapitlet har fire deler, men bare to spørsmål: *Hvor mye er løst?* og *Hvor mye kan være løst?* Det første svarer du på med regning. Det andre svarer du på med krefter eller en tabell. Mange oppgaver spør om begge uten å si det. Skriv alltid ned hvilken enhet du har, og hvilken du skal ende med, før du taster inn noe.`,
    { tab: [["Ser du …", "tenk på …"], ["mol/L og mL", "$n = c \\cdot V$, med liter"], ["«fortynnes til»", "stoffmengden er den samme før og etter"], ["mg/L, ppm, µg/m³", "Er det vann eller luft? Så molmasse eller molvolum"], ["to løsninger blandes", "skriv ionene, prøv de nye parene"], ["varmes, kjøles, mettet", "les av løseligheten ved *begge* temperaturene"], ["«hvorfor løser det seg»", "hva må brytes, og hva kommer i stedet"]] },
    { eks: "Dere har 200 mL 0,0200 mol/L Pb(NO₃)₂ som avfall og vil felle blyet med natriumsulfat. Hvor mye trengs? Kan væsken over bunnfallet helles ut etterpå?", navn: "Felt ut er ikke det samme som rent", los: ["**To spørsmål.** Det første er støkiometri, det andre er løselighet.", "**Ionene:** Pb²⁺, NO₃⁻, Na⁺, SO₄²⁻. Nytt par: $\\text{Pb}^{2+}\\text{(aq)} + \\text{SO}_4^{2-}\\text{(aq)} \\rightarrow \\text{PbSO}_4\\text{(s)}$", "**Mengden:** $n = 0{,}0200 \\cdot 0{,}200 = 0{,}00400$ mol. Like mye Na₂SO₄: $0{,}00400 \\cdot 142{,}04 = 0{,}568$ g.", "**Hva er igjen?** Tungtløselig betyr ikke uløselig. Tabellen sier 44 mg PbSO₄ i en liter vann. Av det er 30 mg bly.", "**Sammenlign:** Grensen i drikkevann er 10 µg/L. 30 mg/L er 3000 ganger så mye.", "**Svar:** 0,568 g, og helst litt mer. Nei, væsken skal i avfallsdunken den også."] },
    `Det er et vanlig sted å stoppe for tidlig. Bunnfallet er synlig og det løste er det ikke, så det *ser* ut som om jobben er gjort. Et overskudd av sulfat presser blyinnholdet lenger ned, men ikke til null.

### To svar på samme spørsmål

*«En prøve har 0,30 mg/L kobber. Er vannet rent?»*`,
    { les: "Middels svar", tekst: `Grensen for kobber er 2,0 mg/L, og 0,30 er mye mindre enn det. Så ja, vannet er rent, og det er trygt å drikke.` },
    { les: "Godt svar", tekst: `Det spørs hva det skal brukes til. Som drikkevann er det innenfor grensen for kobber, omtrent en sjuendedel av den. Men ett stoff sier ikke om vannet er rent. Jeg måtte visst om bakterier, andre metaller og nitrat også. Som elvevann er det ikke rent. 0,30 mg/L er 300 µg/L, og kravet for Folla er 7,8 µg/L. Det er nesten 40 ganger over. Samme tall kan altså være godkjent ett sted og langt over grensen et annet, fordi grensene er laget for ulike formål.` },
    `Det første svaret sammenligner riktige tall. Men det svarer på «er kobberet under grensen i drikkevann», og det var ikke det som ble spurt om. Det andre begynner med å spørre hva *rent* betyr. Det gjør også om enheten før det sammenligner, og det er der de fleste feilene skjer.

### Fem feller

- **Å fylle på 250 mL** i stedet for å fylle *til* 250 mL.
- **Å bruke ppm i luft som mg/L.** Det går bare i vann.
- **Å glemme at ett salt gir flere ioner.** 0,10 mol/L Na₂SO₄ har 0,20 mol/L Na⁺.
- **Å skrive «ingen reaksjon» uten å ha prøvd begge parene.** To salter gir to nye kombinasjoner, og det holder at én av dem er tungtløselig.
- **Å tro at fortynning er rensing.** Konsentrasjonen går ned, men stoffmengden er den samme.

### Arket på veggen

Nå har Birk det tallet han manglet. Folla fører rundt 5,1 · 10¹¹ liter vann i året, og kaldt vann har omtrent 12 milligram oksygen i literen. Det er over 6000 tonn oksygen. Hva bruker gruvevannet opp? Fire jern(II)ioner trenger ett O₂ for å bli til rust. For 130 tonn jern blir det 19 tonn.

«Nitten av seks tusen», sier Birk. «Det er 0,3 prosent.» Han stryker *Det er for lite oksygen i vannet* selv, og ser ganske fornøyd ut.

Så ser de på det første forslaget igjen, at det er noe annet enn kobber. I 2024 var det i snitt rundt 30 mikrogram sink per liter ved siden av de 20 med kobber. Kravet til sink er 11. Det forslaget kan ikke strykes. «Men ordet *annet* er feil», sier Oda, og retter det til **Det er mer enn kobber**.`
  ], oppg: [
    { grad: 1, sp: "Forklar på tre nivåer (det vi ser, partiklene, symbolene) hva som skjer når du blander løsninger av CaCl₂ og Na₂CO₃.", svar: "Vi ser at det blir hvitt og grumsete. Partiklene: Kalsium- og karbonationer møtes og fester seg i et gitter, mens natrium- og kloridioner svømmer videre. Symbolene: Ca²⁺(aq) + CO₃²⁻(aq) → CaCO₃(s)." },
    { grad: 2, sp: "10,0 mL 0,50 mol/L Na₂SO₄ fortynnes til 250 mL.\na) Hva er konsentrasjonen av natriumioner?\nb) Hvor mange mg sulfat per liter er det?\nc) Er det over grensen i drikkevann (250 mg/L)?", svar: "a) 0,020 mol/L Na₂SO₄ gir 0,040 mol/L Na⁺. b) 0,020 · 96,06 = 1,92 g/L = 1900 mg/L. c) Ja, nesten åtte ganger." },
    { grad: 3, sp: "En brønn har 0,35 mg/L jern og 6 mg/L nitrat. Grensene er 0,2 og 50.\na) Hvilken verdi er for høy?\nb) Hvorfor er grensen for jern så mye lavere enn for nitrat, når jern er noe kroppen trenger?", svar: "a) Jern. b) Grensen for jern handler om smak, farge og rustflekker. Den for nitrat handler om helse. Grenser settes av ulike grunner, og derfor kan man ikke rangere farlighet etter dem." },
    { grad: 4, sp: "Du skal rense KNO₃ som er forurenset med litt NaCl. Forklar metoden med tall fra løselighetskurvene.", svar: "Løs i minst mulig varmt vann, for eksempel 100 g KNO₃ i 100 g vann ved 60 °C (plass til 110 g). Kjøl til 20 °C: Det er plass til 31,6 g, så 68 g faller ut. NaCl har nesten samme løselighet varm og kald og blir værende i løsningen. Filtrer, og skyll med litt iskaldt vann." },
    { grad: 4, sp: "Birk vil redde fisken ved å slippe gruvevannet ut på mange steder i stedet for ett. Vurder forslaget med ordene konsentrasjon, stoffmengde og felling.", svar: "Konsentrasjonen ved hvert utslipp blir lavere, og noe jern kan felles ut raskere. Men stoffmengden kobber er den samme, og siden kobberet knapt felles ut ved pH i Folla etter fortynning, havner nesten alt i elva uansett. Nedenfor det siste utslippet er konsentrasjonen den samme som før." },
    { grad: 5, sp: "Et firma vil selge «kobberfritt» vann fra en gruvebekk. Prøven har 0,40 mg/L kobber etter rensing.\na) Hvor mange kobberioner er det i et glass på 2,0 dL?\nb) Er «kobberfritt» en påstand som kan måles? Foreslå en formulering som er både ærlig og selger.\nc) Hvilke tre andre målinger ville du krevd før du drakk det?", svar: "a) 0,080 mg : 63,55 g/mol = 1,26 · 10⁻⁶ mol, altså 7,6 · 10¹⁷ ioner. b) Nei, ikke slik det står. Alt vann har litt. For eksempel: «Mindre enn en firedel av det som er tillatt i drikkevann.» c) For eksempel bakterier, kadmium og bly, og pH." }
  ] }
  ],
  sam: [
"$c = \\dfrac{n}{V}$, i **mol per liter løsning**. Ett salt gir ofte flere ioner av hvert slag.",
    "Fortynning: $c_1 V_1 = c_2 V_2$. Fyll målekolben **til** merket, og bland.",
    "I vann er 1 **ppm** 1 mg/L og 1 **ppb** 1 µg/L. I luft er ppm andelen av volumet.",
    "En **grenseverdi** gjelder for noen og til noe. Spør alltid hvem den er laget for.",
    "Et stoff løser seg når de nye kreftene kan erstatte de gamle. **Likt løser likt** er huskeregelen.",
    "Faste stoffer løser seg som regel bedre i varmt vann. **Gasser** løser seg best i kaldt.",
    "**Felling:** Skriv ionene, prøv de nye parene, og skriv nettolikningen. Salter med Na⁺, K⁺, NH₄⁺ og NO₃⁻ er alltid løst.",
    "Når pH stiger, felles jern først, så aluminium, så kobber og til slutt sink.",
    "**Rensing** tar stoffet ut av vannet. Fortynning gjør det ikke."
  ],
  samf: fig(640, 300, [["mol/L", "c = n : V", "c₁V₁ = c₂V₂ ved fortynning", LYSBLA], ["ppm", "vann: 1 ppm = 1 mg/L", "luft: andel av volumet", LYSGUL], ["løses", "likt løser likt", "krystall mot vann, hvem vinner?", LYSGRONN], ["varme", "faste stoffer: som regel mer", "gasser: mindre", LYSROD], ["felles", "nye par → tabell → nettolikning", "Fe³⁺, Al³⁺, Cu²⁺, Zn²⁺ når pH øker", LYSLILLA]].map(([a, c, d, f], i) => { const y = 2 + i * 60; return R(2, y, 122, 52, f, 6, 2) + TX(63, y + 33, a, { s: 20, f: MORK }) + TX(140, y + 22, c, { s: 19, a: "start" }) + TX(140, y + 46, d, { s: 18, a: "start", v: 500 }); }).join(""), "Oppsummering av kapitlet: mol per liter, ppm, løselighet, temperatur og felling")
}
]];
}
