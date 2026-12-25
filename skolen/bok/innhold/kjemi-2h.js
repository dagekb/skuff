/* Kjemi 2, kapittel 8: Karbon kommer inn. Isomeri, reaksjonstyper, mekanismer, syntese og rensing. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, MORK, VANN, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, seri2, terning, flytkort, diagram, soylediagram, ion, beger, trippel, sym, tonne, fraktbrev, pk, blande, struk, ringat, RINGB, bue, par } = BOKER["kjemi-2"].v;
const flytt = (x, y, s) => `<g transform="translate(${x} ${y})">${s}</g>`, felt = (x, y, b, h, f = "#f3f6f7") => R(x, y, b, h, f, 7, 1.4, "#bcc6cc");
const wohler = () => fig(640, 270, felt(4, 4, 270, 226, "#eef3f6") + felt(366, 4, 270, 226, "#f8f1e6") + TX(139, 34, "ammoniumcyanat", { s: 20 }) + TX(501, 34, "urea", { s: 20 }) + flytt(0, 0, struk([[78, 124, "N"], [78, 74, "H"], [28, 124, "H"], [128, 124, "H"], [78, 174, "H"]], [[0, 1], [0, 2], [0, 3], [0, 4]], { s: 21 }) + TX(132, 82, "+", { s: 22, f: ROD }) + struk([[164, 124, "N"], [204, 124, "C"], [244, 124, "O"]], [[0, 1, 3], [1, 2]], { s: 21 }) + TX(260, 110, "−", { s: 22, f: BLA })) + TX(139, 216, "et salt, laget i en flaske", { s: 18 }) + pil(284, 118, 356, 118, ROD, 4.4) + TX(320, 98, "varme", { s: 19, f: ROD }) + struk([[501, 122, "C"], [501, 70, "O"], [448, 152, "H₂N"], [554, 152, "NH₂"]], [[0, 1, 2], [0, 2], [0, 3]], { s: 21 }) + TX(501, 216, "et stoff i urin", { s: 18 }) + TX(320, 260, "begge: N₂H₄CO", { s: 20 }), "Ammoniumcyanat blir til urea når det varmes. Begge inneholder to nitrogen, fire hydrogen, ett karbon og ett oksygen", 640);
const fire = () => { const k = (x, y, navn, info, s) => felt(x, y, 310, 150) + flytt(x, y, s) + TX(x + 155, y + 118, navn, { s: 18.5 }) + TX(x + 155, y + 139, info, { s: 17, f: BLA }); return fig(640, 312, k(4, 4, "etanol", "koker ved 78 °C", struk([[86, 52, "CH₃", { a: "end" }], [140, 52, "CH₂"], [206, 52, "OH", { a: "start" }]], [[0, 1], [1, 2]], { s: 23 })) + k(326, 4, "metoksymetan", "koker ved −25 °C", struk([[92, 52, "CH₃", { a: "end" }], [146, 52, "O"], [200, 52, "CH₃", { a: "start" }]], [[0, 1], [1, 2]], { s: 23 })) + k(4, 158, "butan", "koker ved −1 °C", struk([[70, 52, "CH₃", { a: "end" }], [122, 52, "CH₂"], [180, 52, "CH₂"], [234, 52, "CH₃", { a: "start" }]], [[0, 1], [1, 2], [2, 3]], { s: 23 })) + k(326, 158, "metylpropan", "koker ved −12 °C", struk([[98, 68, "CH₃", { a: "end" }], [152, 68, "CH"], [206, 68, "CH₃", { a: "start" }], [152, 22, "CH₃"]], [[0, 1], [1, 2], [1, 3]], { s: 23 })), "To par strukturisomerer: etanol og metoksymetan, butan og metylpropan, med kokepunkt", 640); };
const sikk = (x, y, n, dx, dy, o) => { const p = [[x, y]]; for (let i = 1; i < n; i++) p.push([x + i * dx, y + (i % 2 ? dy : 0)]); return p; };
const cis = () => { const L = p => strek("M" + p.map(q => `${q[0].toFixed(1)} ${q[1].toFixed(1)}`).join("L"), S, 3.2), rot = (p, v, c) => p.map(([x, y]) => { const a = v * Math.PI / 180, X = x - c[0], Y = y - c[1]; return [c[0] + X * Math.cos(a) - Y * Math.sin(a), c[1] + X * Math.sin(a) + Y * Math.cos(a)]; });
  const rad = (y, trans, navn, t) => { const venstre = sikk(300, y, 9, -30, -20), hoyre = sikk(336, trans ? y - 20 : y, 9, 30, trans ? 20 : -20); const hv = trans ? hoyre : rot(hoyre, 26, [336, y]), vv = trans ? venstre : rot(venstre, -26, [300, y]); return L(vv) + L(hv) + strek(`M300 ${y}L336 ${trans ? y - 20 : y}`, ORANSJE, 4) + strek(trans ? `M297 ${y - 8}L333 ${y - 28}` : `M302 ${y - 9}H334`, ORANSJE, 4) + TX(8, trans ? y + 34 : y + 38, navn, { s: 19, a: "start" }) + TX(632, trans ? y + 34 : y + 38, t, { s: 19, a: "end", f: BLA }); };
  return fig(640, 330, rad(56, false, "cis (oljesyre)", "smelter ved 13 °C") .replace(/^/, "") + rad(240, true, "trans (elaidinsyre)", "smelter ved 45 °C"), "Cis-formen har en knekk ved dobbeltbindingen. Trans-formen er nesten rett", 640); };
const speil = () => { const m = (x, d) => { const X = u => x + d * u; return struk([[x, 128, "C"], [x, 62, "H"], [X(-66), 158, "CH₃", { f: BLA }], [X(20), 200, "NH₂", { f: ROD }], [X(70), 142, d > 0 ? "COOH" : "HOOC", { f: GRONN, a: d > 0 ? "start" : "end" }]], [[0, 1], [0, 2], [0, 3, 1, { kile: 1 }], [0, 4, 1, { stiplet: 1 }]], { s: 22 }); }; return fig(640, 240, strek("M320 14V224", "#8fb2c6", 4) + seri(9, i => strek(`M326 ${24 + i * 23}l9 -9`, "#8fb2c6", 2)) + m(150, -1) + m(490, 1) + TX(150, 36, "L-alanin", { s: 20 }) + TX(490, 36, "D-alanin", { s: 20 }), "Aminosyren alanin og speilbildet av den. Karbonatomet i midten har fire ulike grupper: hydrogen, metyl, amino og karboksyl", 640); };
const kart = () => { const b = (x, y, w, t, f) => R(x, y, w, 46, f, 23, 2.2) + TX(x + w / 2, y + 30, t, { s: 19, f: MORK }), l = (x, y, t, f = S, a = "middle") => TX(x, y, t, { s: 17, f, a, v: 500, halo: "#fff" }); return fig(640, 420, b(10, 20, 170, "halogenalkan", "#cfe3ef") + b(460, 20, 170, "alken", "#f6dfa4") + b(236, 170, 170, "alkohol", "#f1c0b3") + b(10, 170, 130, "amin", "#cfe3ef") + b(500, 170, 130, "aldehyd", "#e6d5ee") + b(440, 340, 190, "karboksylsyre", "#f0b7a6") + b(236, 340, 130, "ester", "#cfe5c5") + b(10, 340, 130, "amid", "#cfe5c5")
  + pil(454, 34, 186, 34, S, 2.8) + l(320, 24, "+ HBr: addisjon") + pil(186, 54, 454, 54, S, 2.8) + l(320, 80, "− HBr: eliminasjon") + pil(150, 70, 262, 166, S, 2.8) + l(66, 134, "+ OH⁻:\nsubstitusjon", S, "start") + pil(30, 70, 30, 166, S, 2.8) + l(38, 98, "+ NH₃", S, "start") + pil(520, 70, 402, 170, S, 2.8) + l(530, 104, "+ H₂O:\naddisjon", S, "middle") + pil(384, 166, 500, 70, S, 2.8) + l(400, 116, "− H₂O", S, "middle") + pil(410, 193, 494, 193, S, 2.8) + l(452, 184, "oksideres") + pil(574, 220, 560, 336, S, 2.8) + l(562, 284, "oksideres", S, "end") + pil(320, 220, 308, 336, S, 2.8) + pil(434, 355, 372, 355, S, 2.8) + l(396, 314, "kondensasjon\n(vann ut)") + pil(372, 375, 434, 375, S, 2.8) + l(396, 412, "hydrolyse (vann inn)") + pil(72, 220, 72, 336, S, 2.8) + l(84, 284, "kondensasjon\nmed syre", S, "start"), "Kart over reaksjoner. Alken og halogenalkan går over i hverandre ved addisjon og eliminasjon. Alkohol oksideres til aldehyd og karboksylsyre. Syre og alkohol gir ester. Syre og amin gir amid", 640); };
const mark = () => fig(640, 420, felt(4, 4, 632, 198) + TX(18, 32, "1  Dobbeltbindingen tar protonet", { s: 19, a: "start" }) + struk([[120, 126, "CH₃", { a: "end" }], [176, 126, "CH"], [252, 126, "CH₂", { a: "start" }], [330, 66, "H"], [404, 66, "Br", { a: "start" }]], [[0, 1], [1, 2, 2], [3, 4]], { s: 24 }) + bue(220, 114, 262, 58, 316, 66) + bue(364, 60, 384, 26, 412, 46) + TX(18, 184, "H går dit det er flest H fra før. Da havner plussladningen i midten.", { s: 18, a: "start", v: 500 }) + felt(4, 214, 632, 198) + TX(18, 242, "2  Bromidionet gir elektronparet sitt", { s: 19, a: "start" }) + struk([[78, 326, "CH₃", { a: "end" }], [132, 326, "CH"], [186, 326, "CH₃", { a: "start" }], [214, 272, "Br", { f: BLA }]], [[0, 1], [1, 2]], { s: 24 }) + TX(132, 303, "+", { s: 24, f: ROD }) + TX(236, 264, "−", { s: 24, f: BLA }) + par(192, 270, 90, BLA) + bue(184, 270, 152, 268, 141, 300, BLA) + pil(280, 326, 360, 326, S, 3.4) + struk([[438, 344, "CH₃", { a: "end" }], [492, 344, "CH"], [546, 344, "CH₃", { a: "start" }], [492, 286, "Br"]], [[0, 1], [1, 2], [1, 3]], { s: 24 }) + TX(320, 398, "karbokation", { s: 18, f: ROD }).replace('x="320"', 'x="132"') + TX(492, 398, "2-brompropan", { s: 18 }), "Addisjon av hydrogenbromid til propen i to trinn. Først tar dobbeltbindingen protonet og det dannes et karbokation, så fester bromidionet seg", 640);
const forsap = () => { const T = (x, y, t) => TX(x, y, t, { s: 19, a: "start" }); return fig(640, 590, felt(4, 4, 632, 186) + T(18, 32, "1  Nukleofilen angriper karbonet") + struk([[230, 126, "CH₃", { a: "end" }], [288, 126, "C"], [288, 66, "O"], [348, 126, "O"], [402, 126, "CH₃", { a: "start" }], [66, 126, "HO", { f: BLA }]], [[0, 1], [1, 2, 2], [1, 3], [3, 4]], { s: 24 }) + TX(82, 108, "−", { s: 24, f: BLA }) + par(90, 126, 90, BLA) + bue(98, 126, 180, 194, 280, 142, BLA) + bue(300, 98, 330, 88, 306, 66) + TX(430, 60, "C er litt positiv,", { s: 18, a: "start", v: 500 }) + TX(430, 82, "for O trekker mest", { s: 18, a: "start", v: 500 })
  + felt(4, 200, 632, 186) + T(18, 228, "2  Et mellomprodukt faller sammen igjen") + struk([[230, 316, "CH₃", { a: "end" }], [288, 316, "C"], [288, 258, "O"], [348, 316, "O"], [402, 316, "CH₃", { a: "start" }], [288, 368, "OH"]], [[0, 1], [1, 2], [1, 3], [3, 4], [1, 5]], { s: 24 }) + TX(306, 250, "−", { s: 24, f: BLA }) + par(270, 258, 90, BLA) + bue(262, 262, 244, 284, 278, 290, BLA) + bue(318, 308, 334, 278, 350, 298) 
  + felt(4, 396, 632, 186) + T(18, 424, "3  Protonet flytter seg, og det er gjort") + struk([[104, 512, "CH₃", { a: "end" }], [158, 512, "C"], [158, 456, "O"], [212, 512, "OH", { a: "start" }], [342, 512, "O", { f: BLA }], [396, 512, "CH₃", { a: "start" }]], [[0, 1], [1, 2, 2], [1, 3], [4, 5]], { s: 24 }) + TX(344, 492, "−", { s: 24, f: BLA }) + par(323, 512, 90, BLA) + bue(316, 520, 282, 560, 242, 526, BLA) + TX(284, 520, "+", { s: 24 }) + TX(470, 482, "gir etanat", { s: 19, a: "start", f: GRONN }) + TX(470, 508, "og metanol", { s: 19, a: "start", f: GRONN }), "Hydrolyse av metyletanoat i basisk løsning i tre trinn, med buede piler som viser hvor elektronparene går", 640); };
const smelt = () => { const X = t => 50 + (t - 110) * 18; const b = (y, a, c, f, t) => R(X(a), y, X(c) - X(a), 30, f, 5, 2) + TX(X(a) - 10, y + 22, t, { s: 18, a: "end" }); return fig(640, 210, b(20, 134, 136, "#8fc58a", "to ganger krystallisert").replace(/^/, "") + b(66, 129, 134, "#f3cf6a", "én gang krystallisert") + b(112, 118, 130, "#e79a84", "rått produkt") + strek("M40 164H620", S, 2.4) + seri(7, i => strek(`M${X(110 + i * 5)} 164v8`, S, 2) + TX(X(110 + i * 5), 193, String(110 + i * 5), { s: 17, v: 500 })) + strek(`M${X(135)} 12V164`, ROD, 2.4) + TX(X(135) + 30, 40, "tabell:\n135 °C", { s: 18, a: "start", f: ROD }), "Smelteintervaller for acetylsalisylsyre. Rått produkt 118 til 130 grader, én gang krystallisert 129 til 134, to ganger 134 til 136", 640); };
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 8 KARBON KOMMER INN ==================== */
{ navn: "Karbon kommer inn", f: wohler(),
  laer: ["finne og navngi strukturisomerer, cis/trans og speilbilder", "kjenne igjen addisjon, eliminasjon, substitusjon, kondensasjon og hydrolyse", "tegne enkle mekanismer med buede piler", "planlegge en syntese og regne ut utbytte og atomøkonomi", "rense et produkt og vise hvor rent det er"],
  inn: [
    `I 1828 prøvde Friedrich Wöhler å lage ammoniumcyanat, et salt. Da han dampet inn løsningen, fikk han i stedet hvite krystaller av urea, stoffet som gir urin mesteparten av nitrogenet sitt. Han skrev til læreren sin, Berzelius, at han kunne lage urea uten å trenge en nyre.

Mange trodde den gang at stoffer fra levende vesener inneholdt en egen livskraft og aldri kunne lages i en kolbe. Det fortelles ofte at Wöhler slo i hjel den ideen på én formiddag. Så enkelt var det ikke. Cyanatet hans var laget av dyrerester, noe han påpekte selv, og ideen levde videre i flere tiår. Men en dør sto på gløtt.

Legg merke til hva som skjedde. Ingen atomer kom til, og ingen gikk. De byttet bare plass. I dag lages urea av ammoniakk og CO₂ i enorme mengder, og det er verdens mest brukte nitrogengjødsel.`
  ],
  del: [
  { navn: "Samme atomer, annet stoff", ferd: ["kj2-isomeri"], km: "KM6240 KM6217", antall: [1, 1, 1, 1, 1], inn: [
    `En molekylformel er en deleliste. Den sier hvor mange av hvert atom, men ikke hvordan de er skrudd sammen. Stoffer med samme molekylformel og ulik oppbygning heter **isomerer**. Ammoniumcyanat og urea var blant de første eksemplene kjemikerne kjente til.

### Rekkefølgen er ulik

**Strukturisomerer** har atomene bundet i ulik rekkefølge. Forgreningen kan være ulik, den funksjonelle gruppen kan sitte et annet sted, eller det kan være en helt annen gruppe.`,
    { f: fire(), t: "C₂H₆O øverst og C₄H₁₀ nederst. Forskjellen på 103 grader mellom de to øverste skyldes én O–H-binding." },
    `Etanol har O–H og kan danne hydrogenbindinger. Metoksymetan har de samme atomene, men ingen H på oksygenet. Butan og metylpropan har begge bare svake dispersjonskrefter, men det runde molekylet har mindre flate å holde fast med.

### Å finne alle

Skal du finne isomerene til en formel, trenger du system:

1. **Tell umettethet.** Et alkan har $\\text{C}_n\\text{H}_{2n+2}$. Mangler det to H, er det én dobbeltbinding eller én ring.
2. **Tegn den lengste kjeden.** Flytt gruppen langs den.
3. **Forkort kjeden** med ett karbon om gangen, og sett det på som gren.
4. **Gi alle navn.** Får to tegninger samme navn, er det samme stoff.`,
    { eks: "Finn alle strukturisomerene med formelen C₄H₁₀O som er *alkoholer*.", navn: "Fire alkoholer", los: ["**Umettethet:** $2 \\cdot 4 + 2 = 10$. Ingen dobbeltbindinger.", "**Fire på rad:** OH på karbon 1 eller 2: butan-1-ol og butan-2-ol. (OH på karbon 3 er det samme som på 2, lest fra andre siden.)", "**Tre på rad med en gren:** OH ytterst eller på karbonet i midten: 2-metylpropan-1-ol og 2-metylpropan-2-ol.", "**Svar:** Fire. Det finnes i tillegg tre etere med samme formel, men de er ikke alkoholer."] },
    `### Rekkefølgen er lik, formen er ulik

Rundt en enkeltbinding kan delene rotere. Rundt en dobbeltbinding er det låst. Sitter det **to ulike grupper på hvert av de to karbonene**, finnes det derfor to former: **cis**, med de største gruppene på samme side, og **trans**, med dem på hver sin side.

Fettsyrene i olivenolje er nesten alle cis. Knekken gjør at de ikke pakker seg tett, og oljen er flytende. Transformen er rett, pakker seg godt og er fast i romtemperatur.`,
    { f: cis(), t: "Samme atomer, samme rekkefølge. Bare vinkelen ved den oransje bindingen er ulik." },
    `Naturen lager lite trans. Når planteoljer behandles med hydrogen for å bli faste, kan noen av bindingene snu seg. Slikt fett viste seg å være dårlig for hjertet, og siden 2014 har Norge hatt en grense: høyst 2 gram industrielt framstilt transfett per 100 gram fett i mat.

En mellomting er også verdt å merke seg. Stearinsyre har samme lengde, men ingen dobbeltbinding, og smelter først ved 69 °C. Rekken 13, 45 og 69 °C forteller hva som teller: hvor godt molekylene ligger inntil hverandre. Margarinprodusenten kan altså bestemme hvor hard margarinen blir, ved å velge form på fettsyrene. Det er tre nivåer i ett: det du ser på kniven, pakkingen av molekylene og vinkelen ved én binding.

### Speilbilder

Hold hendene opp foran deg. De er like i alle mål, men passer ikke oppå hverandre. Et karbonatom med **fire ulike grupper** er et **kiralt senter**, og molekylet finnes i to former som er speilbilder av hverandre. De heter **enantiomerer**.`,
    { f: speil(), t: "Alanin, en aminosyre. Kilen peker mot deg, den stiplede bort. Proteinene dine er bygd bare av L-formen." },
    `De to har samme smeltepunkt og samme løselighet. Kroppen merker likevel forskjell, for enzymer og sanseceller er selv laget av bare den ene formen. Karvon lukter karve i den ene formen og grønnmynte i den andre. Hos ibuprofen er det nesten bare den ene som demper smerte. En hanske passer ikke på begge hender.

I en vanlig syntese blir det like mye av hver form, for reaktantene har ingen grunn til å velge side. Enzymene i en plante lager bare den ene. Skal et legemiddel ha bare én form, må kjemikeren enten skille dem etterpå eller bruke en katalysator som selv er skjev.`,
    { feil: "Alle molekyler med en dobbeltbinding har en cis- og en trans-form.", rett: "Bare når begge karbonatomene har to *ulike* grupper. Propen har to H på det ene, og da ser de to formene helt like ut. Tegn begge og se etter før du svarer." }
  ], oppg: [
    { grad: 1, sp: "Er stoffene isomerer?\na) propan-1-ol og propan-2-ol\nb) etanol og metanol\nc) but-1-en og metylpropen\nd) syklopropan og propen", svar: "a) Ja, C₃H₈O. b) Nei, ulikt antall karbon. c) Ja, C₄H₈. d) Ja, C₃H₆." },
    { grad: 2, sp: "Finnes disse i cis- og trans-form? Begrunn.\na) but-2-en\nb) but-1-en\nc) 1,2-dikloreten\nd) 1,1-dikloreten", svar: "a) Ja, CH₃ og H på hvert karbon. b) Nei, to H på karbon 1. c) Ja, Cl og H på hvert. d) Nei, to like Cl på det ene (og to H på det andre)." },
    { grad: 3, sp: "Tegn og navngi alle strukturisomerene til C₅H₁₂. Hvilken tror du har lavest kokepunkt?", svar: "Pentan, 2-metylbutan og 2,2-dimetylpropan. 2,2-dimetylpropan er rundest, har minst kontaktflate og lavest kokepunkt (10 °C, mot 36 °C for pentan)." },
    { grad: 3, sp: "Hvilke av disse har et kiralt senter? Pek det ut.\na) melkesyre, CH₃CH(OH)COOH\nb) glysin, H₂NCH₂COOH\nc) butan-2-ol\nd) propan-2-ol", svar: "a) Ja, karbon 2: H, OH, CH₃ og COOH. b) Nei, to H på karbonet. c) Ja, karbon 2: H, OH, CH₃ og C₂H₅. d) Nei, to CH₃-grupper." },
    { grad: 4, sp: "På 1950-tallet ble legemiddelet talidomid gitt mot kvalme, også til gravide. Det var en blanding av to speilbilder, og mange barn ble født med alvorlige skader. I ettertid ble det sagt at «bare den ene formen var farlig». Men formene går over i hverandre i kroppen.\na) Hva betyr det for ideen om å selge bare den «gode» formen?\nb) Hva slags prøving burde vært gjort på forhånd?\nc) Hvorfor stilles det i dag krav om å undersøke begge formene av et nytt legemiddel?", svar: "a) Den ville ikke løst problemet, for den gode formen blir delvis til den farlige. b) Undersøkelser av virkningen på drektige dyr, og oppfølging av gravide. c) De kan ha ulik virkning, og de kan gå over i hverandre. Begge må derfor kjennes." },
    { grad: 5, sp: "Et stoff har formelen C₄H₈O₂. Det reagerer ikke med natron, men blir til en syre og en alkohol når det kokes med lut og surgjøres.\na) Hva slags stoff er det?\nb) Tegn alle fire mulighetene, og gi dem navn.\nc) Alkoholen kan oksideres til et keton. Hvilket av de fire er det?", svar: "a) En ester. b) propylmetanoat, 1-metyletylmetanoat (isopropylmetanoat), etyletanoat og metylpropanoat. c) Bare en sekundær alkohol gir keton: propan-2-ol. Da er esteren 1-metyletylmetanoat." }
  ] },
  { navn: "En håndfull reaksjoner", ferd: ["kj2-reaksjonstyper"], km: "KM6240", antall: [1, 1, 1, 1, 1], inn: [
    `Det finnes mange millioner organiske stoffer, og ingen kan pugge hva de gjør. Heldigvis trengs det ikke. Karbonkjeden er stort sett kjedelig. Det skjer noe ved den **funksjonelle gruppen**, og den har bare noen få måter å reagere på. Kan du dem, kan du forutsi hva et stoff du aldri har sett, vil gjøre.`,
    { tab: [["Type", "Kjennetegn", "Eksempel"], ["addisjon", "to blir til ett, dobbeltbinding borte", "eten + Br₂"], ["eliminasjon", "ett blir til to, ny dobbeltbinding", "etanol → eten + H₂O"], ["substitusjon", "en gruppe byttes", "brometan + OH⁻"], ["kondensasjon", "to bindes, lite molekyl ut", "syre + alkohol"], ["hydrolyse", "vann inn, ett blir til to", "ester + H₂O"], ["oksidasjon", "får O eller mister H", "etanol → etanal"]] },
    `### Fram og tilbake

Typene hører sammen to og to. Eliminasjon er addisjon baklengs. Hydrolyse er kondensasjon baklengs. Hvilken vei det går, bestemmer du med det du allerede kan om likevekt. Mye vann gir hydrolyse, og fjerner du vannet, får du kondensasjon. Høy temperatur gir eliminasjon, for da blir ett molekyl til to, og entropien øker. Lav temperatur gir addisjon.`,
    { f: kart(), t: "Kartet over de vanligste veiene. Følg pilene fra det du har, til det du vil ha." },
    `### Hvor havner gruppen?

Når HBr eller vann adderes til et usymmetrisk alken, kan H gå til det ene eller det andre karbonet. **Markovnikovs regel** sier at H går dit det er flest H fra før. Propen og HBr gir derfor mest 2-brompropan og lite 1-brompropan. Du får se hvorfor i neste delkapittel.

### Alkoholer som oksideres

Hva en alkohol blir til, avhenger av hvor mange karbonatomer som sitter på karbonet med OH:

- **Primær** alkohol → aldehyd → karboksylsyre.
- **Sekundær** alkohol → keton, og der stopper det.
- **Tertiær** alkohol → ingenting, for det er ingen H å ta bort.

Vin som blir til eddik, er en primær alkohol på vei hele løpet, med bakterier som hjelpere.`,
    { eks: "Hvilke reaksjonstyper er det, og hva er produktet?\n\na) but-2-en og vann, med syre som katalysator\n\nb) propan-1-ol og etansyre, med syre\n\nc) 2-brombutan og varm, konsentrert KOH i etanol", navn: "Kjenn igjen typen", los: ["**a)** Alken og vann: addisjon. H på det ene, OH på det andre karbonet i dobbeltbindingen. Molekylet er symmetrisk, så det blir bare butan-2-ol.", "**b)** Syre og alkohol: kondensasjon. Vann går ut. Produktet er propyletanoat, en ester. Alkoholdelen nevnes først i navnet.", "**c)** Halogenalkan og sterk, varm base: eliminasjon. HBr går ut. H kan tas fra karbon 1 eller 3, så det blir but-1-en og but-2-en, mest but-2-en.", "**Vurdering:** Med kald, fortynnet NaOH i vann ville c gitt mest substitusjon, altså butan-2-ol. Forholdene bestemmer."] },
    `### Nitrogenet får en binding

I roten på jordet er nitratet nå blitt til ammonium. Planten kan ikke ha mye av det liggende, for ammoniakk er giftig. Det kobles straks til karbon. Det skjer med enzymer, men typen kjenner du: NH₃ bindes til en syregruppe, og vann går ut. Det er en kondensasjon, og bindingen som dannes, heter **amid**. Derfra flyttes nitrogenet videre og blir til **aminogrupper** i alle aminosyrene planten trenger.

Når to aminosyrer bindes sammen, er det en kondensasjon igjen, og et amid igjen. I kunststoffet nylon er det nøyaktig den samme bindingen. Urea er også et amid, med to aminogrupper på samme karbon:

$$\\text{2 NH₃ + CO₂ → (NH₂)₂CO + H₂O}$$

Når urea havner på jordet, går det motsatt vei. Det er en hydrolyse, og enzymet urease fra forrige kapittel sørger for farten.

### To enkle prøver

**Bromvann** er oransje og mister fargen når det møter en dobbeltbinding. Det er en addisjon du kan se. **Natron** bruser med karboksylsyrer, men ikke med alkoholer og estere. Med de to alene kan du skille mange umerkede flasker.`,
    { feil: "En ester er det samme som et salt, for syre og alkohol lages som syre og base.", rett: "Likningene ligner, men stoffene gjør det ikke. En syre og en base bytter et proton på et øyeblikk og gir ioner. Syre og alkohol trenger varme, katalysator og tid, og esteren har kovalente bindinger. Den lukter, smelter lavt og leder ikke strøm." }
  ], oppg: [
    { grad: 1, sp: "Hva slags reaksjonstype er det?\na) CH₂=CH₂ + H₂ → CH₃CH₃\nb) CH₃Cl + NH₃ → CH₃NH₂ + HCl\nc) CH₃CH₂CH₂OH → CH₃CH=CH₂ + H₂O\nd) CH₃COOCH₃ + H₂O → CH₃COOH + CH₃OH", svar: "a) Addisjon. b) Substitusjon. c) Eliminasjon. d) Hydrolyse." },
    { grad: 2, sp: "Skriv strukturformel og navn på hovedproduktet.\na) propen + Br₂\nb) but-1-en + HCl\nc) butansyre + metanol, med syre", svar: "a) CH₂BrCHBrCH₃, 1,2-dibrompropan. b) CH₃CHClCH₂CH₃, 2-klorbutan (Markovnikov). c) CH₃CH₂CH₂COOCH₃, metylbutanoat, og vann." },
    { grad: 3, sp: "Hva blir disse til når de oksideres så langt de kan (uten at kjeden brytes)?\na) butan-1-ol\nb) butan-2-ol\nc) 2-metylpropan-2-ol\nd) Hvorfor kan b ikke bli til en syre?", svar: "a) Butansyre (via butanal). b) Butanon. c) Reagerer ikke. d) Karbonet med O har to karbonnaboer og ingen H igjen. For å bli en syre måtte en C–C-binding brytes." },
    { grad: 3, sp: "Et fett inneholder tre esterbindinger. Skriv med ord eller tegning hva som skjer når det kokes med NaOH. Hvor mange mol NaOH trengs per mol fett, og hva brukes produktene til?", svar: "Hydrolyse (forsåping): fett + 3 NaOH → glyserol + 3 natriumsalter av fettsyrer. 3 mol. Saltene er såpe. Glyserol brukes blant annet i kremer og mat." },
    { grad: 4, sp: "Fire umerkede flasker inneholder heksan, heks-1-en, etansyre og etanol. Lag en plan med så få prøver som mulig. Hva må du gjøre for å skille heksan fra etanol, og hvilke forholdsregler tar du?", svar: "Natron: Etansyre bruser. Bromvann (i avtrekk): Heks-1-en avfarger. Vann: Etanol blander seg, heksan legger seg oppå. Tre prøver. Heksan, heksen og etanol er brannfarlige: ingen flammer. Bromvann er giftig og irriterer: hansker, avtrekk og egen avfallsflaske." },
    { grad: 5, sp: "Du har bare eten, vann, uorganiske stoffer og katalysatorer. Lag en vei til etyletanoat i så få trinn som mulig. Skriv reaksjonstype og betingelser for hvert trinn, og pek ut det trinnet du tror gir mest tap.", svar: "1) Eten + H₂O → etanol: addisjon, syrekatalysator, varme og trykk. 2) En del av etanolen oksideres til etansyre: med oksygen eller et oksidasjonsmiddel. 3) Etansyre + etanol ⇌ etyletanoat + H₂O: kondensasjon, syrekatalysator og tilbakeløp. Trinn 3 er en likevekt og stopper ved omtrent 67 % hvis de blandes likt og vannet blir værende. Trinn 1 har lite utbytte per gjennomgang, men der kan etenet sendes rundt på nytt." }
  ] },
  { navn: "Følg elektronparet", ferd: ["kj2-mekanismer"], km: "KM6240", antall: [1, 1, 1, 1, 1], inn: [
    `En reaksjonslikning viser det første og det siste bildet i en film. **Mekanismen** er filmen: hvilken binding brytes, i hvilken rekkefølge, og hvor går elektronene? Ingen har sett den direkte. Den er satt sammen av målinger av fart, spor av mellomprodukter og merkede atomer. En mekanisme er en modell, og den gjelder til noen måler noe som ikke passer.

### To spillere

Nesten alt i organisk kjemi er et møte mellom to:

- En **nukleofil** har et elektronpar å gi. Den har ofte negativ ladning eller et ledig par: OH⁻, Br⁻, NH₃, H₂O.
- En **elektrofil** mangler elektroner. Den har et atom som er positivt eller litt positivt: H⁺, et karbokation, eller karbonet i C–Br og C=O.

En **buet pil** viser hvor et *elektronpar* går. Den begynner i paret eller bindingen og ender der paret havner.`,
    { regel: `- Pilen går **fra** elektronene, aldri fra protonet.
- Når et par kommer inn til et karbon som har fire bindinger, må et annet gå ut.
- Ladningen skal være den samme før og etter.
- Karbon har aldri fem bindinger.`, navn: "Regler for buede piler" },
    `### Substitusjon i ett trinn

Brometan og OH⁻ gir etanol. C–Br-bindingen er polar, så karbonet er litt positivt. OH⁻ kommer inn bakfra, på motsatt side av bromet, og bromet går ut samtidig. Det heter **Sₙ2**. Tallet sier at *to* partikler er med i det trinnet som avgjør farten.`,
    { f: F.bilde("sn2", { navn: true, anim: false }), t: "Sₙ2: ett trinn. De tre gruppene rundt karbonet vrenges som en paraply i vind." },
    `### Substitusjon i to trinn

I 2-brom-2-metylpropan er karbonet omgitt av tre CH₃-grupper. Det er ikke plass til å komme inn bakfra. I stedet slipper bromet først, og det dannes et **karbokation**. Det er det langsomme trinnet. Så kommer nukleofilen raskt. Det heter **Sₙ1**, for bare én partikkel er med i det langsomme trinnet.`,
    { f: F.bilde("sn1", { navn: true, anim: false }), t: "Sₙ1: to trinn, med et karbokation i midten." },
    `Hvorfor går ikke primære halogenalkaner denne veien? Fordi kationet deres er for ustabilt. CH₃-grupper skyver litt elektroner mot plussladningen og demper den. Jo flere karbongrupper rundt, desto mer stabilt: tertiært er bedre enn sekundært, som er bedre enn primært.

### Der ligger Markovnikov

Nå forklarer regelen fra forrige delkapittel seg selv. Dobbeltbindingen i propen er en nukleofil og tar H⁺ fra HBr. Går H til enden, havner plussladningen i midten, der den har to CH₃-grupper. Går H til midten, havner den ytterst med bare én nabo. Det første kationet er mest stabilt og dannes raskest.`,
    { f: mark(), t: "Addisjon av HBr til propen. Røde piler viser elektronpar fra bindinger, blå fra ledige par." },
    { eks: "OH⁻ hydrolyserer metyletanoat. Tegn mekanismen, og forklar hvorfor OH⁻ angriper karbonet og ikke oksygenet.", navn: "Lut mot ester", los: ["**Finn elektrofilen:** I C=O trekker oksygen elektronparene til seg. Karbonet blir litt positivt. Oksygenet er litt negativt og frastøter OH⁻.", "**Trinn 1:** Paret på OH⁻ går til karbonet. Karbonet kan ikke ha fem bindinger, så ett par i C=O flytter seg opp på oksygenet.", "**Trinn 2:** Paret kommer ned igjen, og C=O dannes på nytt. Da må noe annet gå: CH₃O⁻ slipper.", "**Trinn 3:** CH₃O⁻ er en sterk base og tar protonet fra syren. Det blir etanat og metanol. Det siste trinnet går bare én vei, og derfor blir hydrolysen med base fullstendig, mens den med syre er en likevekt."] },
    { f: forsap(), t: "Hydrolyse av en ester med base. Legg merke til at karbonet aldri har mer enn fire bindinger." },
    `### Eliminasjon og radikaler

En base kan også ta et *proton* på nabokarbonet i stedet for å angripe karbonet. Da blir paret i C–H-bindingen til en ny dobbeltbinding, og bromet går. Det er **eliminasjon**. Sterk base og høy temperatur gir mest av den.

Ikke alle reaksjoner flytter par. Lys kan dele Cl₂ i to kloratomer med ett uparet elektron hver, to **radikaler**. Hvert av dem river løs et H-atom og lager et nytt radikal, og kjeden går til to radikaler møtes. Slike reaksjoner skjer når ozon brytes ned, når plast blir sprø i sola, og når fett harskner.`,
    { feil: "Pilen viser hvor H⁺ går.", rett: "Pilen viser hvor *elektronparet* går. I en syre-base-reaksjon starter den i basens ledige par og peker mot H, ikke omvendt. Protonet har ingen elektroner å flytte." }
  ], oppg: [
    { grad: 1, sp: "Nukleofil, elektrofil eller radikal?\na) CN⁻\nb) Cl·\nc) (CH₃)₃C⁺\nd) NH₃", svar: "a) Nukleofil. b) Radikal. c) Elektrofil. d) Nukleofil." },
    { grad: 2, sp: "Hvilken vei går substitusjonen mest sannsynlig, Sₙ1 eller Sₙ2?\na) 1-brombutan og OH⁻\nb) 2-klor-2-metylbutan og vann\nc) klormetan og I⁻", svar: "a) Sₙ2, primært. b) Sₙ1, tertiært. c) Sₙ2, minst mulig i veien." },
    { grad: 3, sp: "I en reaksjon mellom en halogenalkan og OH⁻ dobles konsentrasjonen av OH⁻, men farten er den samme.\na) Hvilken mekanisme peker det mot?\nb) Hvorfor?\nc) Hva venter du når konsentrasjonen av halogenalkanet dobles?", svar: "a) Sₙ1. b) OH⁻ er ikke med i det langsomme trinnet. c) Farten dobles." },
    { grad: 3, sp: "Tegn mekanismen for Br⁻ som reagerer med brommetan merket med en annen brom-isotop. Ser det ut som noe har skjedd? Hvordan kunne man oppdage det?", svar: "Det ledige paret på Br⁻ går til karbonet bakfra, og C–Br-paret går til det gamle bromet (Sₙ2). Produktet ser helt likt ut. Med en merket isotop kan man se i et massespektrometer at bromet er byttet." },
    { grad: 4, sp: "En elev tegner addisjon av HBr til eten med en pil fra H i HBr til dobbeltbindingen, og et mellomprodukt der ett karbon har fem bindinger.\na) Finn de to feilene.\nb) Beskriv riktige piler i trinn 1 med ord.\nc) Hvorfor får ikke eten «Markovnikov-problemet»?", svar: "a) Pilen går feil vei: Elektronene er i dobbeltbindingen. Karbon kan ikke ha fem bindinger. b) En pil fra midten av dobbeltbindingen til H, og en pil fra H–Br-bindingen til Br. c) Molekylet er symmetrisk, så begge kationene er like." },
    { grad: 5, sp: "Ett av speilbildene til 2-brombutan reagerer med OH⁻.\na) Går det med ren Sₙ2, hvilken form får produktet: samme side eller motsatt?\nb) Går det med ren Sₙ1, hvorfor får du en blanding av begge speilbildene?\nc) En måling viser 80 % av den motsatte formen og 20 % av den samme. Foreslå en tolkning, og regn ut hvor stor del som kan ha gått med Sₙ2.", svar: "a) Motsatt, for nukleofilen kommer inn bakfra og formen vrenges. b) Karbokationet er flatt og kan angripes like lett fra begge sider. c) Begge mekanismene kan ha skjedd samtidig. Sₙ1 gir like mye av hver, så 20 % samme side betyr 20 % motsatt side fra Sₙ1, altså 40 % til sammen. De siste 60 % kan være Sₙ2." }
  ] },
  { navn: "Å bygge et molekyl", ferd: ["kj2-syntese"], km: "KM6220", antall: [1, 1, 1, 1, 1], inn: [
    `En **syntese** er å lage et bestemt stoff av andre stoffer. Kjemikere planlegger den baklengs. De ser på molekylet de vil ha, og spør: Hvilken binding er lettest å lage? Kløyv den i tanken, og du ser hva du trenger. Lukten av banan i godteri er en ester, 3-metylbutyletanoat. Kløyv ved O i midten, og du står igjen med en syre og en alkohol.`,
    { regel: `1. **Likning**, balansert.
2. **Stoffmengder** av alle reaktantene. Hvem tar slutt først?
3. **Teoretisk utbytte:** masse av produktet hvis alt av den begrensende går over.
4. **Prosentutbytte:** $\\dfrac{\\text{faktisk masse}}{\\text{teoretisk masse}} \\cdot 100\\,\\%$`, navn: "Regnestykket i en syntese" },
    { eks: "10,0 mL 3-metylbutan-1-ol (0,81 g/mL, 88,15 g/mol) kokes med 15,0 mL etansyre (1,05 g/mL, 60,05 g/mol) og noen dråper svovelsyre. Det blir 8,4 g ren ester (130,19 g/mol). Finn utbyttet.", navn: "Banan", los: ["**Alkohol:** 8,10 g : 88,15 g/mol = 0,0919 mol.", "**Syre:** 15,75 g : 60,05 g/mol = 0,262 mol. Forholdet er 1 : 1, så alkoholen begrenser.", "**Teoretisk:** 0,0919 mol · 130,19 g/mol = 12,0 g.", "**Utbytte:** 8,4 : 12,0 = 70 %.", "**Er det bra?** Reaksjonen er en likevekt. Med K = 4 og så mye syre til overs kan høyst 90 % av alkoholen bli til ester. Av det som var *mulig*, fikk vi altså 78 %. Resten ble borte i vaskingen og destillasjonen."] },
    `### Hvorfor koke uten å miste noe?

Forestringen trenger en time med varme. Uten kjøler ville alt som koker, vært borte. Med **tilbakeløp** står kjøleren rett opp, dampen blir til væske igjen og drypper ned. Slik holder blandingen kokepunktet så lenge du vil.`,
    { f: F.bilde("refluks", { navn: true, anim: false }), t: "Tilbakeløp. Kjøleren er åpen i toppen. En lukket kolbe med varme under er en bombe." },
    `### Et annet mål: hvor ble atomene av?

Prosentutbyttet sier hvor flink du var. **Atomøkonomien** sier hvor flink *reaksjonen* er: Hvor stor del av massen du putter inn, havner i produktet selv om alt går perfekt?

$$\\dfrac{M(\\text{produktet})}{\\text{sum av } M(\\text{reaktantene})} \\cdot 100\\,\\%$$

For bananesteren er den 130,19 : (88,15 + 60,05) = 88 %. Bare vannet går tapt. Addisjoner har 100 %. Substitusjoner er ofte dårligere, for noe skal ut.

Har syntesen flere trinn, **ganges** utbyttene. Tre trinn på 85, 60 og 90 % gir 46 % til sammen. En vei med to gode trinn er nesten alltid bedre enn en med fem brukbare.

### Aspirin

Bark av pil har vært brukt mot feber i tusenvis av år. Stoffet som virker, blir til salisylsyre i kroppen. Ren salisylsyre er hard mot magen. Kjemikeren Felix Hoffmann hos Bayer noterte 10. august 1897 at han hadde laget acetylsalisylsyre i ren og stabil form. Kollegaen Arthur Eichengrün, som var jøde, skrev i 1949 at det var han som hadde ledet arbeidet, og at navnet hans var blitt borte. Historikerne er fortsatt ikke enige om hvem som gjorde hva.

Reaksjonen er en forestring, men OH-gruppen sitter på en benzenring og er treg. Derfor brukes **eddiksyreanhydrid** i stedet for etansyre. Den er mer reaktiv, og siden det ikke dannes vann, går reaksjonen helt ut:

$$\\text{salisylsyre + eddiksyreanhydrid }$$ $$\\text{ → acetylsalisylsyre + etansyre}$$`,
    { gjor: `**På skolen med lærer.** Acetylsalisylsyre, slik det gjøres i mange klasserom.

1. Risikovurder sammen. **Eddiksyreanhydrid** er etsende, brannfarlig og irriterer luftveiene: bare i avtrekk, med briller og hansker, uten flamme i nærheten. Fosforsyren er etsende.
2. Bland 5,00 g salisylsyre og 8,0 mL eddiksyreanhydrid i en tørr kolbe. Læreren tilsetter noen dråper konsentrert fosforsyre.
3. Varm i vannbad, omtrent 80 °C, i 15 minutter. Rør.
4. Tilsett forsiktig 2 mL vann mens kolben er varm, så resten av anhydridet brytes ned. Pek kolben bort fra folk. Tilsett så 50 mL kaldt vann, og sett den i isbad.
5. Samle krystallene på sugfilter, og skyll med litt isvann. Tørk til neste time, og vei.

Produktet skal **aldri** smakes på. Det er ikke rent nok, og glasset har vært brukt til annet. **Avfall:** Filtratet nøytraliseres før det helles ut.`, navn: "En tablett på laben" },
    { eks: "Julie og Ravn brukte 5,00 g salisylsyre (138,12 g/mol) og 8,0 mL eddiksyreanhydrid (1,08 g/mL, 102,09 g/mol). De fikk 5,21 g acetylsalisylsyre (180,16 g/mol). Finn utbytte og atomøkonomi.", navn: "Hvor bra ble det?", los: ["**Salisylsyre:** 0,0362 mol. **Anhydrid:** 8,64 g gir 0,0846 mol. Salisylsyren begrenser.", "**Teoretisk:** 0,0362 · 180,16 = 6,52 g.", "**Utbytte:** 5,21 : 6,52 = 80 %.", "**Atomøkonomi:** 180,16 : (138,12 + 102,09) = 75 %. En firedel av massen blir til etansyre.", "**Vurdering:** 80 % gjelder bare hvis produktet er rent og tørt. Det vet vi ikke ennå. Det er neste delkapittel."] },
    { feil: "Utbyttet ble 108 %, så vi fikk mer enn forventet. Bra!", rett: "Mer enn 100 % er umulig. Produktet inneholder noe annet, oftest vann eller løsemiddel som ikke har tørket, eller reaktant som ble igjen. Tørk, vei på nytt til massen er konstant, og sjekk renheten." }
  ], oppg: [
    { grad: 1, sp: "Hvilken syre og hvilken alkohol trengs for å lage disse esterne?\na) metylbutanoat (eple)\nb) etylmetanoat (rom)\nc) propyletanoat (pære)", svar: "a) Butansyre og metanol. b) Metansyre og etanol. c) Etansyre og propan-1-ol." },
    { grad: 2, sp: "En syntese har teoretisk utbytte 24,0 g. Du får 19,2 g.\na) Finn prosentutbyttet.\nb) Nevn tre steder massen kan ha blitt av.", svar: "a) 80 %. b) For eksempel: reaksjonen er en likevekt, bireaksjoner, søl og rester på glass og filter, produkt som ble igjen i løsemiddelet." },
    { grad: 3, sp: "9,21 g etanol (46,07 g/mol) og 9,00 g etansyre (60,05 g/mol) gir 8,8 g etyletanoat (88,11 g/mol). Hvilken reaktant begrenser, og hva er utbyttet?", svar: "Etanol 0,200 mol, etansyre 0,150 mol. Etansyren begrenser. Teoretisk 13,2 g. Utbytte 67 %." },
    { grad: 3, sp: "Regn ut atomøkonomien for urea laget av ammoniakk og CO₂: 2 NH₃ + CO₂ → (NH₂)₂CO + H₂O. (17,03, 44,01, 60,06 og 18,02 g/mol.) Hvor mye CO₂ bindes i 30 kg urea, og hvor blir det av når gjødselen løses i jorda?", svar: "60,06 : (34,06 + 44,01) = 77 %. 30 kg er 500 mol, så det bindes 500 mol = 22 kg CO₂. Når urease spalter urea i jorda, slippes det ut igjen." },
    { grad: 4, sp: "To veier til samme legemiddel: A har fire trinn med 90 % hver, atomøkonomi 45 % og vann som løsemiddel. B har to trinn med 75 % hver, atomøkonomi 80 % og et giftig, klorholdig løsemiddel.\na) Hvilken gir størst utbytte?\nb) Hvilken gir minst avfall av reaktanter?\nc) Hva må du vite mer om før du velger?", svar: "a) A: 0,90⁴ = 66 %. B: 0,75² = 56 %. A. b) Regnet som masse produkt per masse reaktant er A omtrent 0,66 · 45 = 30 % og B 0,56 · 80 = 45 %. B. c) Hvor mye løsemiddel som brukes, om det kan gjenvinnes, energibruk, pris, sikkerhet og hvor lett produktet blir rent. Løsemiddelet er ofte den største avfallsposten i legemiddelindustrien." },
    { grad: 5, sp: "Du skal lage 50 g etyletanoat til en demonstrasjon. Anta 65 % utbytte. Etanol er billigst. Lag en komplett plan: likning, mengder av begge reaktantene (med valgt overskudd), apparat, sikkerhet og hvordan du flytter likevekten.", svar: "Teoretisk må du sikte mot 50 : 0,65 = 77 g, altså 0,87 mol. Etansyre (begrensende): 0,87 mol = 52 g. Etanol i dobbel mengde: 1,75 mol = 81 g. Noen mL konsentrert svovelsyre (tilsettes av lærer, sakte). Tilbakeløp i 30–60 minutter med kokesteiner og varmekappe, ikke flamme. Etterpå destilleres esteren (77 °C) av, vaskes med natronløsning (slipp ut trykket) og tørkes. Overskuddet av etanol og destillasjonen flytter likevekten mot ester. Avtrekk, briller, hansker, brannteppe." }
  ] },
  { navn: "Er det rent?", ferd: ["kj2-renhet"], km: "KM6220 KM6221", antall: [1, 1, 1, 1, 1], inn: [
    `Et råprodukt er som kaffe med grut i. Det du vil ha, er der. Alt det andre også. Rensing er å finne én egenskap som er *forskjellig* mellom stoffet og resten, og bruke den til å skille dem.`,
    { tab: [["Metode", "Bruker forskjell i", "Passer til"], ["omkrystallisering", "løselighet varmt og kaldt", "faste stoffer"], ["destillasjon", "kokepunkt", "væsker"], ["ekstraksjon", "løselighet i to væsker", "stoffer i vann"], ["vasking med natron", "syre mot nøytral", "estere"], ["kromatografi", "hvor godt de fester seg", "små mengder"]] },
    `### Omkrystallisering

De fleste faste stoffer løser seg bedre i varmt enn i kaldt løsemiddel. Løs råproduktet i *så lite som mulig* av kokende løsemiddel. Filtrer bort det som ikke løses. La det avkjøles *sakte*. Når krystallene vokser, slipper de bare inn molekyler som passer i mønsteret. Urenhetene blir igjen i væsken, for det er for lite av dem til at de når metning.`,
    { f: F.bilde("krystallisering", { navn: true, anim: false }), t: "Fire trinn. Tålmodigheten ligger i det tredje." },
    { eks: "Du har 5,0 g råprodukt av benzosyre med omtrent 0,2 g av en vannløselig urenhet. 100 mL kokende vann løser 5,6 g benzosyre, og 100 mL ved 25 °C løser 0,34 g.\n\na) Hvor mye kokende vann trengs?\n\nb) Hvor mye benzosyre kan du høyst få igjen?", navn: "Prisen for renhet", los: ["**a)** Det er 4,8 g benzosyre. $\\dfrac{4{,}8}{5{,}6} \\cdot 100$ mL = 86 mL. I praksis tar du litt mer, for eksempel 100 mL, så det ikke krystalliserer i trakten.", "**b)** I 100 mL ved 25 °C blir 0,34 g værende i løsning. 4,8 − 0,34 = 4,5 g, altså 93 %.", "**Is hjelper:** Kjøler du til 0 °C, blir enda mindre værende. Skyll derfor alltid med *iskaldt* vann.", "**Vurdering:** Tok du 300 mL vann for å være på den sikre siden, ville du mistet over 1 g. Rensing koster alltid produkt."] },
    `### Vask, skill og tørk

Bananesteren kommer ut av kolben sammen med etansyre og svovelsyre. Rist den med natronløsning i en skilletrakt. Syrene blir til ioner og går over i vannet, esteren blir igjen i sitt eget lag. Det dannes CO₂, så trykket må slippes ut ofte. Tapp av laget med vann, rist esteren med litt vannfritt magnesiumsulfat som binder resten av vannet, filtrer og destiller. Alt kjemikeren gjør her, bygger på det du kan om polaritet, syrer og salter.

Flere små porsjoner tar ut mer enn én stor. Er et stoff fire ganger så løselig i den organiske væsken som i vann, blir 20 % igjen i vannet etter én runde med likt volum. Deler du det samme volumet på to runder, blir bare 11 % igjen. Regnestykket er en likevekt som stilles inn på nytt for hver runde, og oppgave tre til slutt lar deg vise det.

### Tre måter å bevise det på

**Smeltepunkt.** Et rent stoff smelter innenfor én til to grader, på riktig sted. Fremmede molekyler forstyrrer krystallen. Da smelter den ved *lavere* temperatur og over et *bredere* område.`,
    { f: smelt(), t: "Smelteområdet til acetylsalisylsyren til Julie og Ravn før og etter rensing (eksempeltall)." },
    `**En prøve på det du slett ikke vil ha.** Salisylsyre har en OH-gruppe på benzenringen. Med litt jernklorid, FeCl₃, blir den dypt fiolett. Acetylsalisylsyre blir ikke det. Et snev av fiolett avslører at noe av reaktanten er igjen.

**Titrering.** Den sier ikke bare *om* det er rent, men *hvor* rent.`,
    { eks: "0,500 g av det rensede produktet løses i kald etanol og titreres med 0,100 mol/L NaOH. Det går med 27,2 mL. Regn ut renheten. Hvilken urenhet kan metoden *ikke* oppdage?", navn: "98 prosent", los: ["**NaOH:** 0,100 mol/L · 27,2 mL = 2,72 mmol. Acetylsalisylsyre har ett surt proton, så det er 2,72 mmol av den.", "**Masse:** 2,72 mmol · 180,16 g/mol = 490 mg.", "**Renhet:** 490 : 500 = 98,0 %.", "**Svakheten:** Salisylsyre er også en syre og blir titrert sammen med resten. Den er til og med lettere, så hvert gram av den bruker *mer* NaOH. En prøve med mye salisylsyre kan derfor se ut som den er over 100 % ren. Vann og filterrester oppdages, men ikke syrer.", "**Derfor** brukes to metoder som svikter på ulike måter: titrering *og* jernklorid eller smeltepunkt."] },
    { feil: "Høyt utbytte betyr at syntesen var god.", rett: "Utbyttet må alltid oppgis sammen med renheten. 95 % utbytte av et produkt som er 80 % rent, er dårligere enn 78 % utbytte av noe som er 99 % rent. For et legemiddel kan den siste prosenten være det eneste som betyr noe." }
  ], oppg: [
    { grad: 1, sp: "Hvilken metode velger du?\na) skille etanol (78 °C) fra etyletanoat (77 °C)\nb) rense et hvitt pulver som løses godt i varm etanol\nc) få en olje ut av en blanding med vann\nd) fjerne etansyre fra en ester", svar: "a) Ikke vanlig destillasjon, for kokepunktene er for like. Vask med vann, som tar etanolen. b) Omkrystallisering. c) Skilletrakt eller ekstraksjon. d) Rist med natronløsning i skilletrakt." },
    { grad: 2, sp: "En prøve av benzosyre smelter ved 114–119 °C. Tabellverdien er 122 °C. Hva sier det, og hva gjør du videre?", svar: "Den er uren: Intervallet er bredt og for lavt. (Den kan også være fuktig.) Tørk den, krystalliser om, og mål på nytt." },
    { grad: 3, sp: "Et stoff er fire ganger så løselig i eter som i vann (samme volumenhet). 1,00 g er løst i 100 mL vann.\na) Hvor mye er igjen i vannet etter én ekstraksjon med 100 mL eter?\nb) Etter to med 50 mL?\nc) Etter fire med 25 mL?", svar: "a) 1 : (1 + 4) = 0,20 g. b) Hver runde: 1 : (1 + 2) er igjen. (1/3)² = 0,11 g. c) (1/2)⁴ = 0,063 g." },
    { grad: 3, sp: "0,250 g av et råprodukt av benzosyre (122,12 g/mol) krever 18,8 mL 0,100 mol/L NaOH. Finn renheten.", svar: "1,88 mmol · 122,12 g/mol = 230 mg. 230 : 250 = 92 %." },
    { grad: 4, sp: "Julie får 5,21 g råprodukt med 91 % renhet. Etter omkrystallisering har hun 4,30 g med 98 %.\na) Regn ut hvor mange gram ren acetylsalisylsyre hun hadde før og etter.\nb) Hvor mye gikk tapt i rensingen?\nc) Når er det verdt det, og når ikke?", svar: "a) Før: 4,74 g. Etter: 4,21 g. b) 0,53 g, altså 11 % av det rene stoffet. c) Verdt det når renheten avgjør, som i medisin eller når stoffet skal brukes videre i en ny syntese. Ikke hvis urenheten er ufarlig og stoffet bare skal brukes som mellomledd." },
    { grad: 5, sp: "En gruppe rapporterer: «Vi fikk 6,40 g produkt, som er 98 % utbytte. Smeltepunktet var 128–133 °C. FeCl₃ ga svakt fiolett farge.» Teoretisk utbytte var 6,52 g, og ren acetylsalisylsyre smelter ved 135 °C.\na) Hva sier hver av de tre opplysningene?\nb) Skriv et bedre avsnitt på 60–90 ord til rapporten deres.", svar: "a) 98 % er mistenkelig høyt, for noe går alltid tapt i filtreringen. Smeltepunktet er for lavt og for bredt. Fiolett farge viser salisylsyre. Alt peker mot et urent og kanskje fuktig produkt. b) Et godt avsnitt har med: massen og det tilsynelatende utbyttet, at smelteintervallet og fargen viser at produktet inneholder salisylsyre og trolig vann, at det virkelige utbyttet derfor er lavere enn 98 %, og hva de ville gjort videre (tørke til konstant masse, omkrystallisere, titrere)." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6240 KM6220", antall: 0, inn: [
    `Organiske oppgaver ser verre ut enn de er. Finn den funksjonelle gruppen først, sett ring rundt den, og se bort fra resten. Så spør du hva det andre stoffet er: vann, syre, base, halogen eller oksidasjonsmiddel?`,
    { tab: [["Du har …", "og …", "da får du …"], ["alken", "HBr, H₂O, H₂, Br₂", "addisjon"], ["halogenalkan", "kald OH⁻ i vann", "alkohol"], ["halogenalkan", "varm, sterk base", "alken"], ["syre + alkohol", "litt H₂SO₄, varme", "ester og vann"], ["ester", "varm NaOH", "salt og alkohol"], ["syre + amin", "varme", "amid og vann"]] },
    { eks: "Et stoff A, C₃H₇Br, reagerer med varm KOH i etanol og gir B, som avfarger bromvann. B og vann med syre gir C. C oksideres til D, som ikke bruser med natron. Finn A, B, C og D. Er A entydig?", navn: "Fire ukjente", los: ["**Begynn der du er sikker.** B har dobbeltbinding og tre karbon: propen.", "**C:** Vann adderes til propen. Markovnikov gir propan-2-ol.", "**D:** Sekundær alkohol gir keton: propanon. Det stemmer med at den ikke bruser.", "**A:** Både 1-brompropan og 2-brompropan gir propen ved eliminasjon. Opplysningene skiller dem ikke.", "**Hvordan kunne du avgjort det?** La A reagere med kald, fortynnet NaOH og oksider produktet. Blir det propansyre, som bruser med natron, var A 1-brompropan."] },
    `### To svar på samme spørsmål

*«Hvorfor gir propen og HBr mest 2-brompropan?»*`,
    { les: "Middels svar", tekst: `Det er på grunn av Markovnikovs regel, som sier at hydrogenet går til det karbonet som har flest hydrogen fra før.` },
    { les: "Godt svar", tekst: `Dobbeltbindingen er elektronrik og tar H⁺ fra HBr. H kan gå til karbon 1 eller 2. Går det til karbon 1, får karbon 2 plussladningen. Da er kationet sekundært, med to CH₃-grupper som skyver elektroner mot ladningen og demper den. Går H til karbon 2, blir kationet primært og mye mindre stabilt, og aktiveringsenergien dit er høyere. Derfor går nesten alle molekylene den første veien, og bromidionet fester seg på karbon 2. Markovnikovs regel er altså en følge av hvilket karbokation som er mest stabilt.` },
    `Det første svaret siterer regelen. Det forklarer ikke noe, for regelen er nettopp det spørsmålet gjelder. Det andre går ett lag ned. Når du får et «hvorfor», er navnet på en regel aldri nok.

### Fire feller

- **Å telle bindinger feil.** Karbon har fire, nitrogen tre, oksygen to. Tell alltid etterpå.
- **Å glemme det lille molekylet.** I kondensasjon og substitusjon er det også et produkt nummer to.
- **Å regne utbytte fra feil reaktant.** Finn stoffmengden av alle, og bruk den som tar slutt.
- **Å la pilen starte i et proton.** Den starter alltid i elektroner.

### En oppgave, tatt sakte

*«Lag amidet av etansyre og metylamin, og si hva som skjer når det kokes med lut.»*

**Gruppene:** COOH og NH₂. **Reaksjonen:** kondensasjon. OH fra syren og H fra aminet går ut som vann. **Produktet:** CH₃CONHCH₃, N-metyletanamid. **Tell:** Nitrogenet har tre bindinger, til C=O, H og CH₃. Det stemmer. **Med lut:** Hydrolyse. OH⁻ angriper karbonet i C=O, som i esteren, men den utgående gruppen er dårligere, så det går saktere. Vi får etanat og metylamin igjen. Akkurat denne bindingen er det proteiner er bygd av. Den er seig nok til å tåle et liv i vann, og ikke seigere enn at magen din kan bryte den på noen timer, med god hjelp av enzymer.

### Slik leser du en lang formel

Eksamensoppgaver viser gjerne et molekyl du aldri har sett, med tretti atomer og tre ringer. Ingen venter at du kjenner det. Gjør dette i stedet: Finn alle O og N, for der skjer det noe. Se om O sitter i C=O, i C–O–C eller i O–H. Sitter C=O og O ved siden av hverandre, er det en ester eller en syre. Sitter C=O og N ved siden av hverandre, er det et amid. Sett navn på gruppene i margen. Da har du gjort et ukjent stoff om til tre eller fire kjente, og kan svare på hva det gjør med vann, syre, lut og bromvann.

### Fraktbrevet

Åttende linje: ingen bindinger til karbon ennå. Så lenge nitrogenet lå i tønna, var det bare N og O. Nå har noen av atomene fått sin første C–N-binding, i en rot på et jorde. Men hvor mange av dem? Resten kan være hvor som helst. For å finne ut hvor et bestemt atom er blitt av, må vi kunne kjenne det igjen. Det er temaet for neste kapittel.`
  ], oppg: [
    { grad: 1, sp: "Sett navn på de funksjonelle gruppene i acetylsalisylsyre. Hva slags reaksjon får den hvis tablettene blir liggende fuktig lenge, og hvorfor lukter det da eddik?", f: F.strek("aspirin"), svar: "Karboksylsyre, ester og benzenring. Esteren hydrolyseres av vannet i lufta og gir salisylsyre og etansyre, som lukter eddik." },
    { grad: 2, sp: "Tegn og navngi produktene når propylmetanoat kokes med NaOH-løsning.", svar: "Natriummetanoat (HCOO⁻ Na⁺) og propan-1-ol (CH₃CH₂CH₂OH)." },
    { grad: 3, sp: "Et alken C₄H₈ gir bare ett produkt med HBr. Hvilket eller hvilke alkener kan det være?", svar: "But-2-en (cis eller trans), for det er symmetrisk. (But-1-en og metylpropen kan gi to, selv om ett dominerer.)" },
    { grad: 3, sp: "En syntese har trinnene 92 %, 75 % og 88 %. Hvor mye produkt får du av 0,50 mol startstoff når produktet har M = 180 g/mol, og alt er 1 : 1?", svar: "0,92 · 0,75 · 0,88 = 0,607. 0,50 · 0,607 · 180 = 55 g." },
    { grad: 4, sp: "Et vaskemiddel til kjøkkenet inneholder NaOH. En advarsel sier: «Skal ikke brukes på polyester og ull.»\na) Hvilke bindinger er det i polyester og i ull?\nb) Forklar advarselen med en mekanisme i ord.\nc) Hvorfor tåler polyeten det samme middelet?", svar: "a) Ester i polyester, amid i ull (protein). b) OH⁻ er en nukleofil og angriper karbonet i C=O. Bindingen brytes, og kjedene blir kortere. c) Polyeten har bare C–C og C–H. Der er det ikke noe karbon som er positivt nok til å bli angrepet." },
    { grad: 5, sp: "Du skal lage en ester som lukter ananas, etylbutanoat, og bevise hva du har laget.\na) Skriv likningen, og velg apparat.\nb) Hvordan renser du den for butansyre, som lukter harskt smør?\nc) Butansyre koker ved 164 °C, etanol ved 78 °C og esteren ved 121 °C. Kan du bruke destillasjon alene?\nd) Nevn to målinger som viser at det er riktig stoff, og at det er rent.", svar: "a) C₃H₇COOH + C₂H₅OH ⇌ C₃H₇COOC₂H₅ + H₂O, med syrekatalysator og tilbakeløp i avtrekk. b) Rist med natronløsning: Butansyren blir til butanat og går i vannet. c) Kokepunktene er langt fra hverandre, så det går et stykke, men etanol og vann kan følge med. Vask først, tørk, og destiller så. d) For eksempel kokepunkt (skarpt ved 121 °C), IR (C=O rundt 1740, ingen bred O–H), gasskromatogram med én topp, eller lukt som første pekepinn." }
  ] }
  ],
  sam: [
    "**Isomerer** har samme molekylformel: strukturisomerer, cis/trans ved dobbeltbinding, og speilbilder ved et karbon med fire ulike grupper.",
    "**Addisjon** og **eliminasjon** er motsatte. **Kondensasjon** og **hydrolyse** er motsatte. **Substitusjon** bytter en gruppe.",
    "Buede piler går fra et elektronpar til et sted som mangler elektroner. Nukleofil møter elektrofil.",
    "Sₙ2 skjer i ett trinn, Sₙ1 i to med karbokation. Det mest stabile kationet forklarer Markovnikovs regel.",
    "Utbytte: gå via mol, finn begrensende reaktant, del faktisk på teoretisk masse. Flere trinn ganges.",
    "Rent stoff: skarpt smeltepunkt på riktig sted. Oppgi alltid utbytte og renhet sammen."
  ], samf: fraktbrev(8) }
]];
}
