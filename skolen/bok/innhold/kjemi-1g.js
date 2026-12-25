/* Kjemi 1, kapittel 7: Varme. Entalpi, kalorimeter, bindingsenergier, Hess' lov og dannelsesentalpi.
   Kilder: dannelsesentalpier fra CRC Handbook (samme tall som i fag/kjemi-12c.js, og FeS₂ −178,2, Fe²⁺(aq) −89,1, Cu²⁺(aq) +64,8, SO₄²⁻(aq) −909,3, Ca(OH)₂ −985,2, OH⁻(aq) −230,0).
   Haugen på Svalbard: Elberling mfl. 2007 og Hollesen mfl. 2011 (årsmiddel ute −5,8 °C, rundt 5 °C inni, og svovelkis alene forklarer ikke alt). Målingene i kalorimeteret er laget for boka. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, RUST, RUSTLYS, VANN, CUBLA, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, diagram, blande, etikett, ion, vannmol, beger, trippel, sym } = BOKER["kjemi-1"].v;
const haug = () => { const r = terning(19); return fig(640, 268, `<defs><radialGradient id="k7v" cx=".5" cy=".62" r=".62"><stop offset="0" stop-color="#f3a04c"/><stop offset=".5" stop-color="#b5653a"/><stop offset="1" stop-color="#5b4a44"/></radialGradient><clipPath id="k7c"><rect width="640" height="268" rx="6"/></clipPath></defs><g clip-path="url(#k7c)">` + R(0, 0, 640, 268, "#2f4157", 0, 0) + P("M-10 150L90 74L170 130L270 60L350 118L470 52L560 112L650 80V270H-10Z", "#4c6078", 0) + P("M90 74L128 101L104 98L84 92L62 100ZM270 60L306 86L280 84L258 78L240 82ZM470 52L520 86L488 80L464 72L440 76Z", "#dfe8ef", 0) + R(0, 206, 640, 64, "#e6edf2", 0, 0) + P("M96 214L214 96Q234 80 262 82H400Q428 80 446 98L560 214Z", "url(#k7v)", 2.6, "#1f262c") + seri(70, () => { const x = 140 + r() * 380, y = 120 + r() * 88; return Math.abs(x - 328) < 60 + (y - 96) * 1.35 ? P(`M${rd(x)} ${rd(y)}l${rd(5 + r() * 7)} -4l${rd(4 + r() * 5)} 5l-3 6l-10 1Z`, "#2d2624", 0, S, `opacity="${rd(.25 + r() * .3)}"`) : ""; }) + P("M96 214L150 160Q170 170 164 186Q150 200 170 214ZM560 214L506 160Q490 172 498 188Q508 200 488 214Z", "#e6edf2", 0) + [[266, 0], [322, 14], [384, 4]].map(([x, d]) => strek(`M${x} ${76 + d / 2}q-14 -16 0 -30t0 -30`, "#d7e0e7", 5, 'opacity=".55"')).join("") + TX(328, 168, "+5 °C", { s: 30, f: "#fff" }) + TX(560, 40, "−6 °C", { s: 26, f: "#fff" }) + "</g>", "Snitt gjennom en haug med gruveavfall om vinteren. Inni er det pluss 5 grader, og snøen på toppen er borte. Ute er årsmiddelet minus 6 grader", 640); };
const ferdigReaksjon = () => trippel(beger(102, 186, 88, 104, "#8fc3df", .7, { inni: P("M66 184Q80 168 102 172T138 184Z", "#a8522d", 1.2) }) + strek("M124 20V170", "#cfd7dd", 8) + strek("M124 90V170", ROD, 4) + C(124, 172, 7, ROD, 1.4) + TX(66, 48, "21,3 →\n28,2 °C", { s: 18, f: ROD }), ion(52, 60, 20, "Cu²⁺", "#7db8e0", { s: 15 }) + R(20, 130, 164, 60, "#b7bcc2", 4, 2) + seri(5, i => C(42 + i * 31, 150, 13, "#d5d9dd", 1.6)) + ion(144, 74, 19, "Fe²⁺", "#c9dfb8", { s: 15 }) + pil(62, 84, 82, 122, S, 2.6) + pil(118, 124, 136, 98, S, 2.6) + C(104, 118, 13, "#c9713f", 1.6) + TX(158, 34, "varme ut", { s: 17, f: ROD }) + TX(102, 184, "jern", { s: 17 }), sym(["Fe(s) + Cu²⁺(aq)", "→ Fe²⁺(aq) + Cu(s)", "ΔH = −154 kJ/mol"], { y: 74, d: 40, s: 18 }), "Tre bilder av jern i kobbersulfat. Vi ser at temperaturen stiger fra 21,3 til 28,2 grader og at det legger seg kobber på jernet. Partiklene: Et kobberion får elektroner av jernet, og et jernion går ut. Symbolene: Fe + Cu2+ gir Fe2+ + Cu, delta H minus 154 kilojoule per mol");
const profil = (dH, Ea) => F.energiprofil({ dH, Ea, vis: ["dH"], tallvis: false, akser: false, navn: ["reaktanter", "produkter"] });
const maaling = () => { const p = [[0, 21.3], [1, 21.3], [2, 21.3], [3, 21.3], [3.5, 25.1], [4, 26.8], [4.5, 27.4], [5, 27.6], [6, 27.36], [7, 27.08], [8, 26.8], [9, 26.52], [10, 26.24]]; return diagram({ x: [0, 10, 1], y: [20, 30, 2], xn: "minutter", yn: "temperatur (°C)", b: 600, h: 320, serier: [{ p: [[3, 28.2], [10, 26.24]], f: ROD, linje: true, punkt: false, stiplet: true }, { p: p.slice(0, 4), f: BLA, linje: true, punkt: true }, { p: p.slice(3), f: BLA, linje: true, punkt: true }], ekstra: (X, Y) => strek(`M${rd(X(3))} ${rd(Y(21.3))}V${rd(Y(28.2))}`, ROD, 2.6) + C(X(3), Y(28.2), 6, ROD, 1.6) + TX(X(3) - 10, Y(24.6), "ΔT = 6,9 °C", { s: 18, a: "end", f: ROD }) + TX(X(3) + 6, Y(28.9), "slik det ville vært uten varmetap", { s: 17, a: "start", f: ROD }) + TX(X(3) + 14, Y(20.7), "jernet i", { s: 17, a: "start", v: 500 }), alt: "Temperaturen i kalorimeteret. Den ligger på 21,3 grader i tre minutter, stiger til 27,6 og synker så sakte. Den stiplede linjen gjennom de siste punktene treffer 28,2 grader ved tre minutter" }); };
const bindinger = () => { const Y = e => 262 - e / 2600 * 226; return fig(640, 300, strek(`M40 ${Y(0)}H600`, S, 2.4) + strek(`M150 ${rd(Y(2253))}H600`, GRA, 1.8, 'stroke-dasharray="5 6"') + R(66, Y(945), 110, Y(0) - Y(945), "#7fb2de", 2, 2) + R(66, Y(2253), 110, Y(945) - Y(2253), "#b9d6ee", 2, 2) + TX(121, Y(420), "N≡N", { s: 18 }) + TX(121, Y(1560), "3 H–H", { s: 18 }) + pil(202, Y(0) - 6, 202, Y(2253) + 6, BLA, 4) + TX(216, 150, "bryte:\n2253 kJ inn", { s: 19, a: "start", f: BLA }) + R(446, Y(2253), 110, 2346 / 2600 * 226, "#eda68b", 2, 2) + TX(501, 150, "6 N–H", { s: 18 }) + pil(424, Y(2253) + 6, 424, Y(-93) - 4, ROD, 4) + TX(412, 206, "danne:\n2346 kJ ut", { s: 19, a: "end", f: ROD }) + TX(568, 22, "atomene hver for seg", { s: 17, a: "end", v: 500 }) + strek(`M560 ${Y(0)}h30M560 ${rd(Y(-93))}h30`, S, 1.8) + TX(600, 288, "−93 kJ", { s: 19, a: "end", f: MORK }).replace('y="288"', 'y="292"'), "Søyler for energi. Å bryte N trippel N og tre H H koster 2253 kilojoule. Å danne seks N H gir 2346 kilojoule. Forskjellen er minus 93", 620); };
const ring = () => fig(640, 306, [[320, 40, "CaCO₃", "kalkstein", LYSGRA], [540, 236, "CaO", "brent kalk", LYSROD], [100, 236, "Ca(OH)₂", "lesket kalk", LYSBLA]].map(([x, y, a, b, f]) => R(x - 78, y - 32, 156, 66, f, 10, 2.4) + TX(x, y - 4, a, { s: 22, f: MORK }) + TX(x, y + 22, b, { s: 18, v: 500 })).join("") + strek("M404 62Q500 100 530 194", ROD, 4) + pil(526, 176, 532, 200, ROD, 4) + strek("M456 252H190", BLA, 4) + pil(206, 252, 184, 252, BLA, 4) + strek("M110 198Q140 100 230 60", BLA, 4) + pil(214, 66, 236, 57, BLA, 4) + TX(524, 96, "+179,2 kJ", { s: 20, f: ROD, a: "start" }) + TX(524, 120, "CO₂ ut", { s: 18, v: 500, a: "start" }) + TX(324, 280, "−64,5 kJ", { s: 20, f: BLA }) + TX(324, 302, "vann inn", { s: 18, v: 500 }) + TX(118, 96, "−114,7 kJ", { s: 20, f: BLA, a: "end" }) + TX(118, 120, "CO₂ inn, vann ut", { s: 18, v: 500, a: "end" }).replace("CO₂ inn, vann ut", "CO₂ inn") + TX(324, 156, "sum: 0 kJ", { s: 24, f: MORK }), "Tre kalkstoffer i ring. Kalkstein til brent kalk krever 179,2 kilojoule. Brent kalk til lesket kalk gir 64,5. Lesket kalk tilbake til kalkstein gir 114,7. Summen er null", 620);
const pyritt = () => { const Y = v => 34 + -v / 4000 * 250; return fig(640, 312, [[0, 40, 300, "grunnstoffene: Fe, S, O₂, H₂", GRA], [-928, 40, 300, "2 FeS₂ + 7 O₂ + 2 H₂O", BLA], [-3815.4, 330, 610, "2 Fe²⁺ + 4 SO₄²⁻ + 4 H⁺", RUST]].map(([v, a, b, t, f]) => strek(`M${a} ${rd(Y(v))}H${b}`, f, 5) + TX(v ? (a + b) / 2 : 44, v === -928 ? Y(v) + 26 : Y(v) - 12, t, { s: 18, a: v ? "middle" : "start", f: MORK })).join("") + strek(`M300 ${rd(Y(0))}H610`, GRA, 2, 'stroke-dasharray="5 6"') + strek(`M300 ${rd(Y(-928))}H470`, GRA, 2, 'stroke-dasharray="5 6"') + pil(60, Y(-928) - 4, 60, Y(0) + 6, GRA, 3) + TX(74, Y(-464) + 7, "+928,0", { s: 18, a: "start", f: "#5b6671" }) + pil(590, Y(0) + 4, 590, Y(-3815) - 34, GRA, 3) + TX(580, Y(-1900), "−3815,4", { s: 18, a: "end", f: "#5b6671" }) + pil(440, Y(-928) + 4, 440, Y(-3815) - 34, RUST, 4.4) + TX(426, Y(-2100), "ΔH =\n−2887,4 kJ", { s: 20, a: "end", f: RUST }), "Entalpidiagram. Fra 2 FeS2, 7 O2 og 2 H2O på minus 928 er det 928 kilojoule opp til grunnstoffene og 3815,4 ned til produktene. Rett ned er det 2887,4 kilojoule", 620); };
const brensler = () => fig(640, 214, [["hydrogen", 141.5, "#7fb2de"], ["metan", 55.5, "#b9c3cb"], ["propan", 50.3, "#b9c3cb"], ["bensin (oktan)", 47.9, "#b9c3cb"], ["etanol", 29.7, "#e3b341"]].map(([n, v, f], i) => TX(170, 26 + i * 40, n, { s: 18, a: "end" }) + R(182, 6 + i * 40, v / 141.5 * 370, 28, f, 2, 2) + TX(192 + v / 141.5 * 370, 27 + i * 40, tall(v), { s: 18, a: "start" })).join("") + TX(636, 210, "MJ per kg", { s: 17, a: "end", v: 500 }), "Varme per kilo: hydrogen 141,5 megajoule, metan 55,5, propan 50,3, bensin 47,9 og etanol 29,7", 600);
BOKER["kjemi-1"].mer = [...(BOKER["kjemi-1"].mer || []), () => [

/* ==================== 7 VARME ==================== */
{ navn: "Varme", f: haug(),
  laer: ["skille mellom eksoterme og endoterme reaksjoner, og forklare dem med bindinger", "måle reaksjonsvarme i et kalorimeter og regne ut ΔH med usikkerhet", "bruke Hess' lov og dannelsesentalpier", "regne ut varmen i en reaksjon ingen kan måle på laben"],
  inn: [
    `På Svalbard ligger det en haug med avfall fra kullgruver. Gjennomsnittstemperaturen ute er rundt seks minusgrader, og bakken er frossen i hundrevis av meters dybde. Inni haugen er det likevel rundt fem plussgrader, hele året. Det er ingen varmekabler der. Forskere som har målt på den, har funnet at steinen varmer seg selv.

I steinen er det svovelkis, det samme mineralet som i Folldal. Når det reagerer med luft og vann, slipper det løs energi. Det er kjemien i dette kapitlet: hvor varmen kommer fra, hvordan vi måler den, og hvordan vi finner den når den ikke lar seg måle.`
  ],
  del: [
  { navn: "Hvor varmen kommer fra", ferd: ["kj1-entalpi"], km: "KM6229 KM6238", antall: [1, 1, 1, 1, 1], inn: [
    `En reaksjon som avgir varme til omgivelsene, er **eksoterm**. En som tar opp varme, er **endoterm**. En håndvarmer med jernpulver er eksoterm, og kuldeposen i førstehjelpsskrinet er endoterm.

**Entalpi**, $H$, er energien et stoff har ved konstant trykk. Hvor stor den er i alt, kan ingen måle. Men vi kan måle hvor mye den *endrer* seg:

$$\\Delta H = H(\\text{produkter}) - H(\\text{reaktanter})$$

Mister stoffene energi, er $\\Delta H$ negativ. Da har varmen gått ut til omgivelsene. Fortegnet er sett fra reaksjonen, og ikke fra den som holder glasset. Det er lett å bli forvirret av at koppen blir *varmere* når tallet er *negativt*. Tenk på det som en konto: Reaksjonen betaler ut, og saldoen går ned. Vannet får pengene.

Enheten er kilojoule, og verdien gjelder mengdene i likningen slik den er skrevet. Dobler du likningen, dobles ΔH. Derfor hører tallet alltid sammen med en balansert likning med tilstander, og et ΔH uten likning er like lite verdt som en pris uten vare.`,
    { rad: [{ f: profil(-80, 50), t: "Eksoterm: produktene ligger lavere." }, { f: profil(60, 100), t: "Endoterm: produktene ligger høyere." }] },
    `### Bindingene

Hva er det som avgir energi? Mange tror at energien ligger lagret i bindingene, og at den slipper ut når de ryker. Det er omvendt. Å bryte en binding **koster** alltid energi, for atomene trekker på hverandre. Å danne en binding **gir** energi. Er de nye bindingene sterkere til sammen enn de gamle, blir det noe til overs.`,
    { f: bindinger(), t: "N₂ + 3 H₂ → 2 NH₃. Først opp, så ned, og litt lenger ned enn opp." },
    `Energien som trengs for å bryte ett mol av en binding i gassform, kalles **bindingsenergien**. Tallene er gjennomsnitt fra mange molekyler, så svaret blir et anslag:

$$\\Delta H \\approx \\text{sum(brutt)} - \\text{sum(dannet)}$$`,
    { eks: "Finn ΔH når metan brenner til vanndamp. Bindingsenergier i kJ/mol: C–H 413, O=O 498, C=O 799, O–H 463.", los: ["$\\text{CH}_4 + 2\\,\\text{O}_2 \\rightarrow \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}$", "Brytes: $4 \\cdot 413 + 2 \\cdot 498 = 2648$ kJ", "Dannes: $2 \\cdot 799 + 4 \\cdot 463 = 3450$ kJ", "$\\Delta H = 2648 - 3450 = -802$ kJ per mol metan", "Tegn strukturene først. Den vanligste feilen er å telle fire bindinger i to vannmolekyler som to."] },
    `### Mål det selv

Et **kalorimeter** er en beholder som slipper ut så lite varme som mulig. To isoporkopper inni hverandre og et lokk gjør jobben forbausende bra.`,
    { f: F.bilde("kalorimeter", { navn: true, anim: false }), t: "Reaksjonen skjer i vannet, og vannet får varmen." },
    { regel: `**1.** Varmen vannet fikk: $q = m \\cdot c \\cdot \\Delta T$

Her er $m$ massen av løsningen og $c = 4{,}18$ J/(g · °C) for vann og tynne løsninger.

**2.** Stoffmengden som reagerte: $n$ for den begrensende reaktanten.

**3.** Per mol, med motsatt fortegn: $\\Delta H = -\\dfrac{q}{n}$

Minus fordi det vannet fikk, har reaksjonen mistet.`, navn: "Fra temperatur til ΔH" },
    `Klassen prøver med jern og kobbersulfat, den samme reaksjonen som kler spikre med kobber. De har 50,0 mL 0,200 mol/L CuSO₄ i koppen og måler temperaturen i tre minutter før de rører inn 1,5 g jernpulver.`,
    { f: ferdigReaksjon(), t: "Kobberionene tar elektroner fra jernet. Energien som blir til overs, varmer vannet." },
    { f: maaling(), t: "Toppen på 27,6 °C er for lav, for noe varme lekket ut mens reaksjonen foregikk. Forleng den synkende linjen bakover til jernet ble tilsatt." },
    { eks: "Bruk grafen til å finne ΔH for reaksjonen, med usikkerhet.", los: ["$\\Delta T = 28{,}2 - 21{,}3 = 6{,}9$ °C. Løsningen er tynn, så vi regner 50,0 g.", "$q = 50{,}0 \\text{ g} \\cdot 4{,}18 \\text{ J/(g·°C)} \\cdot 6{,}9 \\text{ °C} = 1442$ J", "$n(\\text{Cu}^{2+}) = 0{,}200 \\cdot 0{,}0500 = 0{,}0100$ mol. Jernet, 0,027 mol, er i overskudd.", "$\\Delta H = -\\dfrac{1{,}442 \\text{ kJ}}{0{,}0100 \\text{ mol}} = -144$ kJ/mol", "Usikkerhet: ΔT ± 0,2 °C er 3 %, og volum og konsentrasjon gir 2 % til. Sammen 5 %, altså ± 7 kJ/mol.", "**Svar:** −144 ± 7 kJ/mol. Tabellen gir −153,9."] },
    `Avviket er 10 kJ/mol, og det er mer enn usikkerheten. Da må det være en systematisk feil som gjør tallet for lite, og den vanligste kandidaten er varme som går til koppen, termometeret og jernet. Regningen lot som om bare vannet ble varmet opp. Merk at de *nesten* hadde fått et enda dårligere svar: Hadde de brukt toppen på 27,6 °C, ble det −132.`,
    { gjor: `Du trenger 1 dL vann, 2 ts sitronsyre, 2 ts natron, en kopp og et termometer.

1. Løs sitronsyren i vannet. Vent til temperaturen er jevn, og les av.
2. Rør inn natronet. Les av hvert tiende sekund i to minutter.
3. Er reaksjonen eksoterm eller endoterm? Hva skjer med entalpien?
4. Reaksjonen går av seg selv, men den kjøler. Hva sier det om påstanden «reaksjoner skjer fordi stoffene vil ha lav energi»?`, navn: "Kald brus" },
    { feil: "Reaksjonen er endoterm, så ΔT i vannet er positiv, for den tar opp varme.", rett: "En endoterm reaksjon tar varmen *fra vannet*. Vannet blir kaldere, ΔT er negativ, og ΔH er positiv. Reaksjon og omgivelser har alltid motsatt fortegn." }
  ], oppg: [
    { grad: 1, sp: "Er det eksotermt eller endotermt?\na) Ved brenner.\nb) Vann fordamper fra huden.\nc) ΔH = +178 kJ/mol\nd) Koppen blir varm.", svar: "a) Eksotermt. b) Endotermt. c) Endotermt. d) Eksotermt." },
    { grad: 1, sp: "Hvor mye varme skal til for å varme 200 g vann fra 20 °C til 95 °C?", svar: "q = 200 · 4,18 · 75 = 62 700 J = 62,7 kJ." },
    { grad: 2, sp: "50 mL 1,0 mol/L HCl og 50 mL 1,0 mol/L NaOH blandes. Temperaturen stiger 6,5 °C.\na) Hvor stor er q?\nb) Regn ut ΔH per mol vann som dannes.", svar: "a) 100 g · 4,18 · 6,5 = 2717 J. b) n = 0,050 mol, ΔH = −54 kJ/mol. (Tabellen gir −55,8.)" },
    { grad: 2, sp: "Finn ΔH for H₂ + Br₂ → 2 HBr. Bindingsenergier i kJ/mol: H–H 436, Br–Br 193, H–Br 366.", svar: "Brutt: 629 kJ. Dannet: 732 kJ. ΔH = −103 kJ." },
    { grad: 3, sp: "En kuldepose har 40 g ammoniumnitrat og 100 g vann. ΔH for oppløsningen er +25,7 kJ/mol, og M = 80,05 g/mol.\na) Hvor mye varme tar oppløsningen opp?\nb) Hvor mange grader synker temperaturen hvis alt kommer fra løsningen (140 g, c = 4,18)?\nc) Hvorfor blir posen mindre kald i virkeligheten?", svar: "a) 0,500 mol · 25,7 = 12,8 kJ. b) 12 840 : (140 · 4,18) = 22 °C. c) Den tar varme fra lufta, plasten og ankelen, og det er jo meningen. Saltet løser seg heller ikke på et øyeblikk." },
    { grad: 3, sp: "En spritbrenner varmer 200 g vann fra 20 °C til 55 °C og bruker 1,60 g etanol.\na) Hva blir den målte ΔH per mol etanol?\nb) Tabellen gir −1367 kJ/mol. Hvor mange prosent av varmen kom i vannet?\nc) Foreslå to forbedringer.", svar: "a) q = 29,3 kJ, n = 1,60 : 46,08 = 0,0347 mol, ΔH = −843 kJ/mol. b) 62 prosent. c) For eksempel skjerm mot trekk, lokk på boksen, kortere avstand, tynn metallboks og bedre lufttilgang så forbrenningen blir fullstendig." },
    { grad: 4, sp: "En elev skriver: «Vi fikk −130 kJ/mol i stedet for −154. Feilkilden er at isoporen ikke var tett, så kald luft kom inn og gjorde at reaksjonen avga mindre varme.»\na) Hva er riktig, og hva er galt?\nb) Skriv feilkilden på nytt, med navn, retning og størrelse.", svar: "a) Retningen er riktig: Varmetap gir et for lite tall. Men reaksjonen avgir like mye varme uansett. Det er vannet som beholder mindre av den. b) For eksempel: «Omtrent 24 av 154 kJ/mol, eller 16 prosent, nådde ikke vannet. Det gjør ΔT for lav og tallet for lite. Vi leste av toppen i stedet for å forlenge linjen, og det alene kan forklare rundt 12 kJ/mol.»" },
    { grad: 5, sp: "Du skal finne ut hvilken av tre typer håndvarmere som gir mest varme for pengene.\na) Beskriv et forsøk som måler varmen i kJ. Du kan bruke vann, isopor og termometer.\nb) Hvilken systematisk feil får du, og hvorfor er den mindre viktig når du *sammenligner*?\nc) Hvilke tall skal stå i konklusjonen?", svar: "a) Pakk håndvarmeren vanntett, legg den i en kjent masse vann i en isolert beholder, mål temperaturen til den slutter å stige, og regn q = m · c · ΔT. Gjør det tre ganger for hver type. b) Varmetapet gjør alle tallene for lave. Er det like stort for alle tre, påvirker det ikke rekkefølgen. c) kJ per håndvarmer, kJ per krone, usikkerhet, og hvor lenge den var varm. Den siste er kanskje viktigst for den som fryser." }
  ] },
  { navn: "Veien spiller ingen rolle", ferd: ["kj1-hess"], km: "KM6229 KM6237", antall: [1, 1, 1, 1, 1], inn: [
    `Reidun spør hvor mye varme svovelkisen i Folldal gir. Yonas foreslår å måle det i kalorimeteret. Det er et godt forslag med ett problem: Reaksjonen bruker år. Ingen isoporkopp er så god.

Heldigvis finnes det en snarvei. Kjemikeren Germain Henri Hess i St. Petersburg la den fram i 1840. **Hess' lov** sier at reaksjonsentalpien er den samme uansett hvilken vei reaksjonen tar. Bare start og slutt teller. Går du fra hytta til toppen, er høydeforskjellen den samme enten du går rett opp eller tar omveien om vannet.

Det er egentlig loven om energibevaring. Var det mulig å gå én vei opp og en annen ned og sitte igjen med energi, kunne vi gjort det i ring og aldri betalt strøm igjen.`,
    { f: F.entalpi(), t: "Karbon til CO₂, rett ned eller om CO. −110,5 + (−283,0) = −393,5." },
    { regel: `- Snus likningen, bytter ΔH fortegn.
- Ganges likningen med et tall, ganges ΔH med det samme.
- Legges likninger sammen, legges ΔH sammen. Det som står på begge sider, strykes.`, navn: "Tre regler" },
    `### En rundtur med kalk

Kalk er den vanligste måten å rense surt gruvevann på, og den har en fin rundtur bak seg. Kalkstein brennes til brent kalk, som blandes med vann og blir til lesket kalk. Lar du den ligge i lufta, tar den opp CO₂ og blir til kalkstein igjen.`,
    { f: ring(), t: "Tre reaksjoner, og du er tilbake der du startet. Summen må bli null." },
    { eks: "Bruk to av reaksjonene i figuren til å finne ΔH for den tredje: CaO + H₂O → Ca(OH)₂.", los: ["Vi kan: (1) CaCO₃ → CaO + CO₂, +179,2 kJ, og (2) Ca(OH)₂ + CO₂ → CaCO₃ + H₂O, −114,7 kJ.", "Snu (1): CaO + CO₂ → CaCO₃, −179,2 kJ", "Snu (2): CaCO₃ + H₂O → Ca(OH)₂ + CO₂, +114,7 kJ", "Legg sammen. CO₂ og CaCO₃ strykes: CaO + H₂O → Ca(OH)₂", "$\\Delta H = -179{,}2 + 114{,}7 = -64{,}5$ kJ"] },
    `Det er en kraftig reaksjon. Ett kilo brent kalk gir 1150 kJ, nok til å få tre liter kaldt vann opp mot kokepunktet. Begge typene kalk er merket som etsende, men bare den brente kan få vann til å koke og sprute. Derfor velger mange anlegg den leskede.

### Dannelsesentalpi

Hess' lov gjør det mulig å lage én tabell som dekker nesten all kjemi. Vi velger grunnstoffene som felles nullpunkt. **Standard dannelsesentalpi**, $\\Delta H_f$, er entalpiendringen når ett mol av et stoff dannes av grunnstoffene i sin vanlige form. For grunnstoffene selv er den null.`,
    { tab: [["Stoff", "kJ/mol", "Stoff", "kJ/mol"], ["H₂O(l)", "−285,8", "FeS₂(s)", "−178,2"], ["H₂O(g)", "−241,8", "Fe²⁺(aq)", "−89,1"], ["CO₂(g)", "−393,5", "Cu²⁺(aq)", "+64,8"], ["CO(g)", "−110,5", "SO₄²⁻(aq)", "−909,3"], ["CH₄(g)", "−74,6", "OH⁻(aq)", "−230,0"], ["CaCO₃(s)", "−1207,6", "H⁺(aq)", "0"], ["CaO(s)", "−634,9", "Ca(OH)₂(s)", "−985,2"]], t: "Ved 25 °C. H⁺(aq) er satt til null, og de andre ionene er målt mot det." },
    { regel: `Tenk at reaktantene først deles i grunnstoffer og så bygges opp igjen som produkter:

$$\\Delta H = \\text{sum }\\Delta H_f\\text{(produkter)}$$ $$-\\;\\text{sum }\\Delta H_f\\text{(reaktanter)}$$

Gang med koeffisientene, sjekk tilstandene, og sett parentes rundt alt som er negativt.`, navn: "Produkter minus reaktanter" },
    { eks: "Hvor mye varme gir det når svovelkis reagerer med luft og vann?", los: ["$2\\,\\text{FeS}_2 + 7\\,\\text{O}_2 + 2\\,\\text{H}_2\\text{O} \\rightarrow$ $2\\,\\text{Fe}^{2+} + 4\\,\\text{SO}_4^{2-} + 4\\,\\text{H}^+$", "Produkter: $2 \\cdot (-89{,}1) + 4 \\cdot (-909{,}3) + 4 \\cdot 0 = -3815{,}4$ kJ", "Reaktanter: $2 \\cdot (-178{,}2) + 7 \\cdot 0 + 2 \\cdot (-285{,}8) = -928{,}0$ kJ", "$\\Delta H = -3815{,}4 - (-928{,}0) = -2887{,}4$ kJ for to mol svovelkis", "Per mol: **−1444 kJ**. Det er mer enn halvannen gang så mye som ett mol naturgass gir."] },
    { f: pyritt(), t: "Oksidasjonen av svovelkis i et entalpidiagram, for 2 mol FeS₂." },
    `Så kan vi svare Reidun. I kapittel 4 fant vi at det løser seg 3,01 millioner mol svovelkis i året. Ganger vi med 1444 kJ og deler på sekundene i et år, blir det 138 kilowatt, døgnet rundt. Det er som om 138 panelovner på tusen watt sto på fullt inni fjellet, uten at noen har skrudd dem på. Skulle noen fristes til å lage fjernvarme av det, er varmen spredt over så mye stein at det sjelden merkes.

### Hva slags tall er dette?

Ingen har målt 138 kilowatt i Folldal. Tallet er regnet ut fra tre ting: hvor mye sulfat som renner ut, en likning, og tabellverdier målt på helt andre steder. Er én av dem feil, er svaret feil. Sulfaten er den usikreste, og likningen er en forenkling, for noe av jernet reagerer videre og gir enda mer varme.

På Svalbard kunne forskerne sammenligne med temperaturen i haugen. Der viste det seg at svovelkisen alene ikke var nok til å forklare varmen. Kullrestene i steinen oksiderte også. Det er et godt eksempel på hvordan regning og måling brukes sammen: Regnestykket var riktig, men modellen manglet en reaksjon, og det var målingen som avslørte det.

### Hva brenner best?

Med dannelsesentalpier kan vi sammenligne brensler uten å tenne på dem. Men spørsmålet må være presist. Per mol vinner bensin stort. Per kilo er det noen andre.`,
    { f: brensler(), t: "Varme per kilo når vannet blir til væske. Hydrogen er lett, og derfor ligger det så høyt." },
    { tenk: "Hydrogen gir tre ganger så mye varme per kilo som bensin. Hvorfor er det likevel vanskelig å lage en hydrogenbil som går langt?", svar: "Hydrogen er en gass og veier nesten ingenting per liter. Ved vanlig trykk gir én liter hydrogen 12 kJ, mens en liter bensin gir over 30 000 kJ. Gassen må presses til flere hundre ganger lufttrykket eller kjøles til −253 °C, og tanken veier mye mer enn innholdet." },
    { feil: "ΔH = −965,1 − 74,6 = −1039,7 kJ for metan.", rett: "Reaktantene er negative: −965,1 − (−74,6) = −890,5 kJ. Fortegnsfeil er den vanligste feilen i hele kapitlet. Skriv parentesene, også når du er sikker." },
    `### Etiketten så langt`,
    { f: etikett(7), t: "Denne linjen kan du ikke kjenne ved å holde på flaska. Du kan regne den ut." }
  ], oppg: [
    { grad: 1, sp: "Reaksjonen A → B har ΔH = −40 kJ. Hva er ΔH for:\na) B → A?\nb) 3 A → 3 B?", svar: "a) +40 kJ. b) −120 kJ." },
    { grad: 1, sp: "Hva er dannelsesentalpien for:\na) O₂(g)?\nb) Fe(s)?\nc) O₃(g): null eller ikke null?", svar: "a) 0. b) 0. c) Ikke null. O₂ er den vanlige formen av oksygen." },
    { grad: 2, sp: "Regn ut ΔH for forbrenning av propan til CO₂ og flytende vann. ΔHf for C₃H₈(g) er −103,8 kJ/mol.", svar: "C₃H₈ + 5 O₂ → 3 CO₂ + 4 H₂O. Produkter: 3 · (−393,5) + 4 · (−285,8) = −2323,7. ΔH = −2323,7 − (−103,8) = −2219,9 kJ." },
    { grad: 2, sp: "Bruk tabellen til å finne ΔH for nøytralisering: H⁺(aq) + OH⁻(aq) → H₂O(l).", svar: "−285,8 − (0 − 230,0) = −55,8 kJ/mol." },
    { grad: 3, sp: "Regn ut ΔH for Fe(s) + Cu²⁺(aq) → Fe²⁺(aq) + Cu(s), og sammenlign med det klassen målte (−144 ± 7).", svar: "−89,1 − 64,8 = −153,9 kJ/mol. Grunnstoffene er null. Målingen er 10 kJ/mol for liten, mer enn usikkerheten, så det er en systematisk feil, trolig varmetap." },
    { grad: 3, sp: "En håndvarmer inneholder 15 g jern som ruster: 4 Fe + 3 O₂ → 2 Fe₂O₃. ΔHf for Fe₂O₃ er −824,2 kJ/mol.\na) Finn ΔH per mol jern.\nb) Hvor mye varme gir posen i alt?\nc) Hvorfor blir den ikke brennvarm?", svar: "a) 2 · (−824,2) : 4 = −412 kJ/mol. b) 0,269 mol · 412 = 111 kJ. c) Rustingen går sakte, over flere timer, og varmen rekker å slippe ut. Mengden varme og farten er to ulike ting." },
    { grad: 4, sp: "I en masovn: Fe₂O₃ + 3 CO → 2 Fe + 3 CO₂. Med hydrogen: Fe₂O₃ + 3 H₂ → 2 Fe + 3 H₂O(g).\na) Regn ut ΔH for begge. ΔHf for Fe₂O₃ er −824,2.\nb) Hva betyr forskjellen i praksis?\nc) Hvorfor er det likevel interessant å bytte?", svar: "a) CO: 3 · (−393,5) − (−824,2 + 3 · (−110,5)) = −24,8 kJ. H₂: 3 · (−241,8) − (−824,2) = +98,8 kJ. b) Reaksjonen med hydrogen er endoterm, så ovnen må få tilført varme hele tiden. c) Avfallet er vanndamp i stedet for CO₂. Er strømmen og hydrogenet laget uten utslipp, blir det meste av klimautslippet fra jernverket borte." },
    { grad: 5, sp: "En avis skriver: «Gruvehaug kan varme opp 75 boliger». De har regnet 1,21 GWh i året delt på 16 000 kWh per bolig.\na) Kontroller regnestykket med 3,01 · 10⁶ mol og 1444 kJ/mol.\nb) Finn minst tre grunner til at overskriften likevel er misvisende.\nc) Skriv en overskrift som er både sann og fristende.", svar: "a) 4,35 · 10¹² J : 3,6 · 10⁶ = 1,21 · 10⁶ kWh. Delt på 16 000 er det 75. Regningen stemmer. b) Varmen er spredt i store masser ved få grader og kan ikke hentes ut med vanlig utstyr. Tallet er beregnet, og ikke målt. Å hente varmen kan slippe inn mer luft, og da løser det seg mer metall. Man ønsker jo å stoppe reaksjonen. c) Egen tekst, for eksempel: «Steinhaugen som aldri blir kald»." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6229 KM6235", antall: 0, inn: [
`En oppgave om varme kan løses på tre måter, og oppgaven sier sjelden hvilken. Se på hva du har fått oppgitt. Har du en temperatur, er det kalorimeteret. Har du bindinger eller strukturformler, er det bindingsenergier. Har du en tabell eller andre reaksjoner, er det Hess.`,
    { tab: [["Du har …", "du bruker …"], ["gram vann og grader", "$q = mc\\Delta T$, så $\\Delta H = -q/n$"], ["bindingsenergier", "brutt minus dannet, og alt som gass"], ["$\\Delta H_f$ i en tabell", "produkter minus reaktanter"], ["to eller tre andre likninger", "snu, gang og legg sammen"], ["bare en beskrivelse", "Ble omgivelsene varmere? Da er $\\Delta H$ negativ"]] },
    { eks: "Finn ΔH for forbrenning av etanol med bindingsenergier og med dannelsesentalpier. (C–H 413, C–C 346, C–O 358, O–H 463, O=O 498 og C=O 799 kJ/mol. $\\Delta H_f$ for C₂H₅OH(l) er −277,6.) Hvorfor blir svarene ulike?", navn: "To veier til samme topp", los: ["$\\text{C}_2\\text{H}_5\\text{OH} + 3\\,\\text{O}_2 \\rightarrow 2\\,\\text{CO}_2 + 3\\,\\text{H}_2\\text{O}$", "**Bindinger, brutt:** $5 \\cdot 413 + 346 + 358 + 463 + 3 \\cdot 498 = 4726$ kJ", "**Dannet:** $4 \\cdot 799 + 6 \\cdot 463 = 5974$ kJ. Altså $\\Delta H = -1248$ kJ/mol.", "**Dannelse:** $2 \\cdot (-393{,}5) + 3 \\cdot (-285{,}8) - (-277{,}6) = -1366{,}8$ kJ/mol", "**Hvorfor 119 kJ forskjell?** Det er ikke samme reaksjon. Bindingsenergiene gjelder når alt er gass. I tabellen er etanol og vann flytende.", "**Rett opp:** Når 3 mol damp blir til vann, kommer det 132 kJ til. Å fordampe etanolen koster 43. Da blir det $-1248 - 132 + 43 = -1337$.", "**Resten**, 30 kJ eller 2 prosent, kommer av at bindingsenergier er gjennomsnitt."] },
    `Tilstandssymbolene er altså ikke pynt. Forskjellen på (l) og (g) i vannet er 44 kJ per mol, og den dukker opp hver gang noe brenner.

### To svar på samme spørsmål

*«Hvorfor blir en kuldepose kald?»*`,
    { les: "Middels svar", tekst: `Fordi reaksjonen er endoterm. Den tar opp varme, og da blir det kaldt.` },
    { les: "Godt svar", tekst: `I posen ligger et salt, ofte ammoniumnitrat, og en pose vann. Når den indre posen ryker, løses saltet. Å dra ionene ut av gitteret koster energi. Når vannmolekylene legger seg rundt dem, kommer noe av den tilbake, men ikke alt. Det som mangler, 25,7 kJ per mol, hentes fra vannet, og derfor synker temperaturen. ΔH er positiv, fordi stoffene har mer energi etterpå enn før. Det rare er at det skjer av seg selv. Entalpi er altså ikke det eneste som avgjør om noe skjer.` },
    `Begge bruker ordet *endoterm* riktig. Men det første forklarer ordet med seg selv: Endoterm betyr nettopp å ta opp varme. Det andre sier *hva* som koster energi, *hvor* den hentes, og hvorfor fortegnet blir pluss. Den siste setningen åpner for et spørsmål til, og den som åpner døra selv, får som regel et spørsmål som passer.

### Er tallet rimelig?

Et svar på −1,4 kJ/mol for noe som brenner, er feil, uansett hvor pent det er regnet ut. Det hjelper å ha noen størrelser i bakhodet.`,
    { tab: [["Det som skjer med ett mol", "Omtrent, kJ"], ["is smelter", "6"], ["en hydrogenbinding brytes", "10–40"], ["vann fordamper", "44"], ["syre og base nøytraliserer hverandre", "56"], ["en enkeltbinding brytes", "150–570"], ["metan brenner", "890"], ["uran spaltes i en reaktor", "20 000 000 000"]], t: "Ved 25 °C. Den siste er ikke kjemi, og det synes." },
    `Er svaret ditt tusen ganger for stort eller for lite, har du trolig glemt å gå fra joule til kilojoule. Er det riktig størrelse, men galt fortegn, har du byttet om på vannet og reaksjonen. Det tar fem sekunder å sjekke, og det redder poeng.

### Fire feller

- **Fortegnet.** Vannet fikk varmen, så reaksjonen mistet den. Skriv minus med en gang.
- **Joule og kilojoule.** $q$ kommer ut i joule, og ΔH skal være i kilojoule per mol.
- **Feil masse.** $m$ er massen av det som blir varmet opp, altså løsningen, og ikke saltet du hadde i.
- **Feil stoffmengde.** Del på den som begrenser.

### Arket på veggen

Yonas skriver: **Elva blir for varm.** 138 kilowatt må jo gå et sted.

Det tar Oda fire linjer å regne ut. Hver kubikkmeter veier 1000 kilo, og det går 16,3 av dem i sekundet. 138 000 joule fordelt på 16 300 kilo vann er 8,5 joule per kilo. Vann trenger 4180 for å bli én grad varmere. «To tusendels grad», sier hun. «Hvis alt går i elva.»

«Kan jeg få lov til å stryke den selv?» spør Yonas.

Det er det raskeste noen har rukket å ta feil på det arket. Men nå er det regnet ut, og ingen trenger å lure på det mer.`
  ], oppg: [
    { grad: 1, sp: "100 mL 0,50 mol/L HCl og 100 mL 0,50 mol/L NaOH blandes. ΔH er −55,8 kJ/mol. Hvor mange grader stiger temperaturen hvis ingen varme går tapt?", svar: "n = 0,050 mol, q = 2,79 kJ. ΔT = 2790 : (200 · 4,18) = 3,3 °C." },
    { grad: 2, sp: "Forklar med bindinger hvorfor det er eksotermt å brenne hydrogen, selv om det må en gnist til for å starte.", svar: "Gnisten gir energi til å bryte de første H–H- og O=O-bindingene. Så dannes O–H-bindinger, som er sterkere til sammen, og det gir mer energi enn det kostet. Overskuddet bryter bindinger i nabomolekylene." },
    { grad: 3, sp: "ΔH for 2 SO₂ + O₂ → 2 SO₃ er −197,8 kJ. Regn ut ΔHf for SO₂ når ΔHf for SO₃ er −395,7 kJ/mol.", svar: "−197,8 = 2 · (−395,7) − 2x, så 2x = −791,4 + 197,8 = −593,6 og x = −296,8 kJ/mol." },
    { grad: 3, sp: "Ett kilo brent kalk blandes med tre liter vann på 10 °C.\na) Hvor varmt kan det bli? Regn 1150 kJ og bare vannet.\nb) Skriv to tiltak for den som skal gjøre det.", svar: "a) ΔT = 1 150 000 : (3000 · 4,18) = 92 °C, altså kokende. Noe går til kalken og lufta, så litt mindre i praksis. b) Ha kalken i vannet litt etter litt mens du rører, og ikke omvendt. Bruk briller og hansker, for blandingen er både varm og etsende. Aller best: kjøp ferdig lesket kalk." },
    { grad: 4, sp: "Birk mener at det er lurt å tette igjen gruvehaugen fordi det blir kaldere inni, og kulde løser problemet. Hva er rett, og hva har han byttet om på?", svar: "Tettes haugen, slipper det inn mindre oksygen. Da går reaksjonen saktere, og derfor blir det mindre varme. Kulden er en følge og ikke årsaken, selv om lavere temperatur også bremser litt." },
    { grad: 5, sp: "«Snøen smelter raskere når du strør salt, altså er det en eksoterm reaksjon mellom salt og snø.»\na) Lag et forsøk med termometer som kan avgjøre om påstanden stemmer.\nb) ΔH for å løse NaCl i vann er +3,9 kJ/mol, og å smelte is koster 6,0 kJ/mol. Hva venter du å se?\nc) Skriv en bedre forklaring på hvorfor snøen smelter.", svar: "a) For eksempel: 100 g knust is i en isoporkopp, mål temperaturen, rør inn 30 g salt og mål hvert halve minutt. Kontroll: en kopp is uten salt. b) Begge deler koster energi, så blandingen blir kaldere, gjerne godt under −10 °C. c) Saltet løses i det tynne vannlaget på isen. Ioner i veien gjør at vannmolekyler sjeldnere fester seg til isen igjen, mens de løsner som før. Isen smelter, og varmen hentes fra omgivelsene." }
  ] }
  ],
  sam: [
"**Eksoterm:** avgir varme, ΔH er negativ. **Endoterm:** tar opp varme, ΔH er positiv.",
    "Å **bryte** bindinger koster energi. Å **danne** dem gir energi.",
    "$\\Delta H \\approx$ sum(brutt) − sum(dannet), med bindingsenergier og alt som gass.",
    "**Kalorimeter:** $q = mc\\Delta T$ og $\\Delta H = -q/n$. Varmetap gjør tallet for lite.",
    "**Hess' lov:** Veien spiller ingen rolle. Snu likningen, og ΔH bytter fortegn.",
    "Med **dannelsesentalpier**: produkter minus reaktanter. Grunnstoffene er null.",
    "ΔH hører alltid til en likning med koeffisienter og tilstander.",
    "Hvor *mye* varme en reaksjon gir, sier ingenting om hvor *fort* den går."
  ],
  samf: fig(640, 300, [["eksoterm", "varme ut, ΔH negativ", "de nye bindingene er sterkest", LYSROD], ["endoterm", "varme inn, ΔH positiv", "vannet rundt blir kaldere", LYSBLA], ["måle", "q = m · c · ΔT", "ΔH = −q : n", LYSGUL], ["Hess", "bare start og slutt teller", "snu: bytt fortegn, gang: gang", LYSGRONN], ["tabell", "produkter minus reaktanter", "grunnstoffene er null", LYSLILLA]].map(([a, c, d, f], i) => { const y = 2 + i * 60; return R(2, y, 122, 52, f, 6, 2) + TX(63, y + 33, a, { s: 20, f: MORK }) + TX(140, y + 22, c, { s: 19, a: "start" }) + TX(140, y + 46, d, { s: 18, a: "start", v: 500 }); }).join(""), "Oppsummering av kapitlet: eksoterm, endoterm, måling, Hess' lov og dannelsesentalpi")
}
]];
}
