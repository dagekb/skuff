/* Kjemi 2, kapittel 4: To krefter i samme likning. Entropi og Gibbs-energi. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, LILLA, MORK, VANN, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, ion, beger, trippel, sym, tonne, fraktbrev, pk } = BOKER["kjemi-2"].v;
const glass = () => { const r = terning(9), g = (x, prikker, t) => P(`M${x - 74} 40L${x - 62} 236H${x + 62}L${x + 74} 40`, "none", 3) + P(`M${x - 71} 76L${x - 61} 233H${x + 61}L${x + 71} 76Z`, "#e3eef4", 0) + prikker + P(`M${x - 74} 40L${x - 62} 236H${x + 62}L${x + 74} 40`, "none", 3) + strek(`M${x - 71} 76H${x + 71}`, "#8fb2c6", 2) + TX(x, 268, t, { s: 19 }); const p = (x, y) => C(x, y, 3.4, "#a3265e", 0);
  return fig(640, 280, g(110, seri(70, () => { const a = r() * 6.28, q = 15 * Math.sqrt(r()); return p(110 + q * Math.cos(a), 100 + q * Math.sin(a)); }), "nå") + g(320, seri(70, () => { const a = r() * 6.28, q = 44 * Math.sqrt(r()); return p(320 + q * Math.cos(a), 126 + q * Math.sin(a) * 1.05); }), "om litt") + g(530, seri(70, () => p(530 + (r() - .5) * 116, 84 + r() * 142)), "til slutt"), "Tre glass vann. I det første er en tett dråpe med farge. I det andre har den spredt seg litt. I det tredje er fargen jevnt fordelt", 640); };
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 4 TO KREFTER I SAMME LIKNING ==================== */
{ navn: "To krefter i samme likning", f: glass(),
  laer: ["forklare entropi med antall måter å fordele partikler og energi på", "forutsi fortegnet på ΔS, og regne det ut fra tabeller", "regne ut Gibbs-energien og avgjøre om en reaksjon er spontan", "finne temperaturen der en reaksjon snur", "gå fra Gibbs-energi til likevektskonstant og cellespenning"],
  inn: [
    `En dråpe farge i et glass vann sprer seg. Ingen har rørt i glasset, og ingen har sagt fra. Du kan stå og se på resten av livet uten at fargen samler seg til en dråpe igjen, enda ingen naturlov forbyr hvert enkelt molekyl å snu.

Slik er det med is som smelter, jern som ruster og luft som blir til ingenting annet enn luft. Noe avgjør hvilken vei ting går. I 1903 måtte Birkeland og Eyde opp i 3000 °C for å få nitrogen og oksygen til å gå *litt* i feil retning. Dette kapitlet handler om hvorfor.`
  ],
  del: [
  { navn: "Antall måter", ferd: ["kj2-entropi"], km: "KM6215", antall: [1, 1, 1, 1, 1], inn: [
    `Ti molekyler flyr rundt i en boks. Hvor stor er sjansen for at alle ti er i venstre halvdel akkurat nå? Hvert molekyl er enten til venstre eller til høyre, så det finnes 2 · 2 · 2 … = 2¹⁰ = 1024 måter å fordele dem på. Bare én av dem er «alle til venstre».

Hvor mange måter gir fem på hver side? 252. Fordelingen midt på er vanligst fordi den kan oppstå på flest måter. Ingen kraft drar molekylene dit.`,
    { f: soylediagram([1, 10, 45, 120, 210, 252, 210, 120, 45, 10, 1].map((v, i) => [String(i), v, i === 5 ? ORANSJE : i === 0 || i === 10 ? ROD : "#a9cfe0"]), { b: 600, h: 280, xn: "molekyler til venstre", yn: "antall måter", alt: "Antall måter å få null til ti molekyler til venstre: 1, 10, 45, 120, 210, 252, 210, 120, 45, 10 og 1" }), t: "Måter å få 0, 1, 2 … 10 av ti molekyler i venstre halvdel. Til sammen 1024." },
    `Med hundre molekyler er antallet måter et tall med 31 sifre. Med et helt mol er det så stort at «alle til venstre» aldri vil skje, uansett hvor lenge du venter. Det er ikke forbudt. Det er bare så usannsynlig at forskjellen ikke har noen betydning.

**Entropi**, S, er et mål på hvor mange måter partiklene og energien kan være fordelt på. Hver slik måte kalles en *mikrotilstand*. Jo flere det er, desto høyere er entropien. **Termodynamikkens andre lov** sier at når noe skjer av seg selv, øker den *samlede* entropien.

### Fortegnet uten kalkulator

- I et **fast stoff** sitter partiklene fast. Få måter, lav entropi.
- I en **væske** kan de bytte plass. Flere måter.
- I en **gass** kan de være hvor som helst. Enormt mange måter.

Se derfor først på gassen. Blir det flere gassmolekyler, øker entropien. Blir det færre, minker den. Er det like mange, må du regne. Smelting, fordamping og oppløsning av salter øker som regel entropien, og høyere temperatur gjør det alltid.`,
    { tab: [["Stoff", "S° (J/(K·mol))", "Tilstand"], ["Fe", "27", "fast"], ["CaO", "40", "fast"], ["H₂O(l)", "70", "væske"], ["H₂O(g)", "189", "gass"], ["N₂", "192", "gass"], ["O₂", "205", "gass"], ["NO", "211", "gass"], ["NH₃", "193", "gass"], ["H₂", "131", "gass"]], t: "Standard entropi ved 25 °C. Tallene er aldri null, heller ikke for grunnstoffer." },
    { regel: `$$\\Delta S^\\circ = \\text{sum } S^\\circ\\text{(produkter)}$$ $$- \\,\\text{sum } S^\\circ\\text{(reaktanter)}$$

Gang hver S° med koeffisienten. Svaret er i **joule** per kelvin, ikke kilojoule.`, navn: "Entropiendring" },
    { eks: "Regn ut ΔS° for de to måtene å fange nitrogen på:\n\na) N₂ + O₂ → 2 NO\n\nb) N₂ + 3 H₂ → 2 NH₃", navn: "To veier ut av lufta", los: ["**Gjett først:** I a er det to gassmolekyler på hver side. ΔS bør være liten. I b blir fire til to. ΔS bør være tydelig negativ.", "**a)** $\\Delta S^\\circ = 2 \\cdot 211 - (192 + 205) = 422 - 397 = +25$ J/K.", "**b)** $\\Delta S^\\circ = 2 \\cdot 193 - (192 + 3 \\cdot 131) = 386 - 585 = -199$ J/K.", "**Vurdering:** Begge stemmer med gjetningen. Ammoniakk har mindre entropi enn gassene den er laget av."] },
    `### Hvorfor går det da?

Ammoniakk dannes av seg selv ved romtemperatur, selv om entropien *minker* med 199 J/K. Bryter det loven? Nei, for loven gjelder den *samlede* entropien. Reaksjonen avgir 92 kJ varme, og varmen havner i omgivelsene. Der får den flere partikler å fordele seg på.

$$\\Delta S_{\\text{omg}} = -\\dfrac{\\Delta H}{T}$$ $$= \\dfrac{92\\,000\\,\\text{J}}{298\\,\\text{K}} = +309\\,\\text{J/K}$$

Til sammen: −199 + 309 = +110 J/K. Positivt, så reaksjonen er spontan.

Legg merke til T under brøkstreken. Samme varme betyr *mer* i kalde omgivelser enn i varme. Hundre kroner er mye for den som ikke har noe, og lite for den som er rik. Ved 400 °C blir omgivelsenes del bare 92 000 : 673 = 137 J/K, og summen −62 J/K. Da går det motsatt vei.

### Salt i vann

Oppløsning er et tilfelle der det lønner seg å tenke to ganger. Når NaCl løses, slipper ionene fri fra gitteret, og entropien øker. Men hvert ion binder også vannmolekyler til seg, og de mister friheten sin. For ioner med liten ladning vinner det første. For små ioner med stor ladning, som Al³⁺ og PO₄³⁻, kan det andre vinne, så ΔS blir negativ. Det er én av grunnene til at salter av slike ioner ofte er tungt løselige. Regelen «oppløsning øker entropien» er altså god, men ikke ufeilbarlig.

### Orden må betales

En plante setter sammen CO₂ og vann til sukker. Entropien i selve reaksjonen minker med 262 J/K per mol glukose. Et foster, et snøkrystall og et ryddig rom er andre eksempler på at noe blir mer ordnet. Ingen av dem bryter loven. Orden på ett sted betales alltid med større spredning et annet sted: Sola sprer energi, moren avgir varme, vannet avgir varme når det fryser, og du blir svett når du rydder.`,
    { feil: "Entropi er et mål på rot.", rett: "Bildet er greit til en gang i begynnelsen, men det lurer deg. Et rotete skrivebord har nesten nøyaktig samme entropi som et ryddig, for det er like mange atomer med like mye energi. Entropi handler om *antall måter* partikler og energi kan være fordelt på." }
  ], oppg: [
    { grad: 1, sp: "Hvilket har høyest entropi?\na) 1 mol is eller 1 mol vann\nb) 1 mol N₂ ved 25 °C eller ved 500 °C\nc) 1 mol O₂ i 1 L eller i 100 L", svar: "a) Vann. b) Ved 500 °C. c) I 100 L, for det er flere steder å være." },
    { grad: 2, sp: "Er ΔS positiv, negativ eller nær null? Gjett uten tabell.\na) CaCO₃(s) → CaO(s) + CO₂(g)\nb) 2 NO(g) + O₂(g) → 2 NO₂(g)\nc) H₂(g) + Cl₂(g) → 2 HCl(g)\nd) Ag⁺(aq) + Cl⁻(aq) → AgCl(s)", svar: "a) Positiv, det dannes gass. b) Negativ, tre gassmolekyler blir to. c) Nær null, to og to. d) Negativ, frie ioner låses fast i et krystall." },
    { grad: 3, sp: "Regn ut ΔS° for forbrenning av metan: CH₄(g) + 2 O₂(g) → CO₂(g) + 2 H₂O(l). S°: CH₄ 186, O₂ 205, CO₂ 214, H₂O(l) 70 J/(K·mol).", svar: "214 + 2 · 70 − (186 + 2 · 205) = 354 − 596 = −242 J/K. Tre gassmolekyler blir ett." },
    { grad: 3, sp: "For reaksjonen i oppgaven over er ΔH° = −891 kJ. Regn ut endringen i entropi for omgivelsene og samlet ved 298 K.", svar: "Omgivelsene: 891 000 : 298 = +2990 J/K. Samlet: 2990 − 242 = +2748 J/K, altså klart spontan." },
    { grad: 4, sp: "«Livet bryter termodynamikkens andre lov, for et frø blir til et tre, og det er mye mer ordnet.» Skriv et svar på fem setninger som en på 15 år kan forstå.", svar: "For eksempel: Loven gjelder ikke treet alene, men treet og alt rundt det. Treet får energi fra sola. Sola og treet sender ut mye varme som spres i alle retninger. Spredningen er mye større enn ordenen treet bygger. Til sammen øker entropien, slik loven sier." },
    { grad: 5, sp: "En kortstokk har 52 kort, og de kan ligge på 8 · 10⁶⁷ måter.\na) Hvor mange av dem er «sortert etter farge og verdi, spar først»?\nb) Hvorfor blir en sortert stokk usortert når du stokker, og ikke omvendt?\nc) Hvor går grensen for denne sammenlikningen? Tenk på hva som driver bevegelsen, og hva som skjer med energien.", svar: "a) Én (eller 24 hvis rekkefølgen på fargene er fri). b) Det finnes så få sorterte måter at sjansen for å treffe en er forsvinnende liten. c) Kort beveger seg ikke av seg selv; noen må stokke. Molekyler er alltid i bevegelse. I en kjemisk reaksjon er det også energien som fordeles, og den er ikke med i kortstokken." }
  ] },
  { navn: "Regnskapet til Gibbs", ferd: ["kj2-gibbs"], km: "KM6215", antall: [1, 1, 1, 1, 1], inn: [
    `Å regne ut entropien i hele resten av universet hver gang er både tungvint og litt storslått for en skoletime. Amerikaneren Josiah Willard Gibbs fant på 1870-tallet en måte å slippe på. Ta summen av entropiene, gang med −T, og alt som handler om omgivelsene, blir til **entalpiendringen** ΔH. Den kjenner du fra Kjemi 1: varmen reaksjonen avgir eller tar opp ved konstant trykk. Igjen står én størrelse som bare gjelder selve reaksjonen: **Gibbs-energien**, G.`,
    { regel: `$$\\Delta G = \\Delta H - T \\cdot \\Delta S$$

- **ΔG < 0:** Reaksjonen er spontan.
- **ΔG = 0:** Det er likevekt.
- **ΔG > 0:** Reaksjonen går motsatt vei.

T er i kelvin. Gjør om ΔS til **kJ/K** før du trekker fra.`, navn: "Gibbs-energi" },
    `De to leddene er to interesser. ΔH vil ha sterke bindinger og avgitt varme. TΔS vil ha frihet. Temperaturen avgjør hvor mye friheten teller. I kulde vinner bindingene, og alt fryser. I varme vinner friheten, og alt blir til gass. Vann ved null grader er stedet der de er nøyaktig like sterke, og derfor kan is og vann ligge i samme glass uten at noen av dem tar over.`,
    { tab: [["ΔH", "ΔS", "Spontan", "Eksempel"], ["−", "+", "alltid", "sprengstoff, bål"], ["+", "−", "aldri", "CO₂ og vann til sukker"], ["+", "+", "når det er varmt", "is som smelter"], ["−", "−", "når det er kaldt", "ammoniakk"]], t: "«Aldri» betyr aldri av seg selv. Planten klarer det med hjelp av sollys." },
    { eks: "Regn ut ΔG° for N₂ + 3 H₂ → 2 NH₃ ved 25 °C og ved 400 °C. ΔH° = −92 kJ og ΔS° = −199 J/K. Ved hvilken temperatur er ΔG° null?", navn: "Reaksjonen som snur", los: ["**Enheter:** −199 J/K = −0,199 kJ/K. 25 °C = 298 K og 400 °C = 673 K.", "**25 °C:** $\\Delta G^\\circ = -92 - 298 \\cdot (-0{,}199) = -92 + 59 = -33$ kJ. Spontan.", "**400 °C:** $\\Delta G^\\circ = -92 - 673 \\cdot (-0{,}199) = -92 + 134 = +42$ kJ. Ikke spontan ved standardtilstand.", "**Snupunktet:** $T = \\dfrac{\\Delta H^\\circ}{\\Delta S^\\circ} = \\dfrac{-92\\,000}{-199} = 462$ K, altså 189 °C.", "**Vurdering:** Vi har regnet som om ΔH og ΔS er like ved alle temperaturer. Det er de nesten. Ammoniakk vil altså helst dannes under 200 °C, men da går det så sakte at ingen får glede av det."] },
    `### To linjer som krysser hverandre

Tegner vi ΔG° mot temperaturen, blir det en rett linje. Den starter i ΔH° ved 0 K og heller nedover hvis ΔS° er positiv, oppover hvis den er negativ. Her er de to måtene å fange nitrogen på i samme diagram.`,
    { f: diagram({ x: [0, 3500, 500], y: [-100, 200, 50], xn: "temperatur (K)", yn: "ΔG° (kJ)", b: 620, h: 360, serier: [{ p: [[0, 180], [3500, 92.5]], glatt: false, f: ROD, navn: "N₂ + O₂ → 2 NO", sted: [3450, 128], a: "end" }, { p: [[0, -92], [1467, 200]], glatt: false, f: BLA, navn: "N₂ + 3 H₂ → 2 NH₃", sted: [1120, 78], a: "start" }], ekstra: (X, Y) => strek(`M${X(0)} ${Y(0)}H${X(3500)}`, S, 2.4) + C(X(462), Y(0), 7, GRONN, 2) + TX(X(500), Y(-22), "462 K: snur", { s: 18, a: "start", f: GRONN }) + TX(X(3450), Y(-62), "under streken: går av seg selv", { s: 18, a: "end", f: GRONN }) + strek(`M${X(3273)} ${Y(-6)}V${Y(6)}`, ORANSJE, 5) + TX(X(3273), Y(16), "lysbuen", { s: 18, f: ORANSJE }), alt: "To linjer. Reaksjonen som gir nitrogenmonoksid, starter på 180 kilojoule og synker sakte uten å nå null. Reaksjonen som gir ammoniakk, starter på minus 92 og stiger, og krysser null ved 462 kelvin" }), t: "Den røde linja er fortsatt høyt over streken ved 3000 °C. Den blå er under, men bare i kulde." },
    `Hvor varmt måtte det vært for at den røde linja skulle nå null? 180 000 : 25 = 7200 K. Overflaten på sola er 5800 K. Å lage NO av luft er altså en reaksjon som aldri er i medvind på jorda. Lysbuen kom så høyt som mulig og måtte nøye seg med litt.

### Fra Gibbs-energi til K

Hvis ΔG° for NO er positiv også ved 3000 °C, hvorfor blir det noe NO i det hele tatt? Fordi ΔG° gjelder når alle gassene er til stede med 1 bar. Er det *ingen* NO fra start, er det alltid litt å vinne på å lage de første molekylene. Hvor langt det går, sier K:

$$\\Delta G^\\circ = -R \\cdot T \\cdot \\ln K$$ $$K = e^{-\\Delta G^\\circ/(R \\cdot T)}$$

R er gasskonstanten, 8,31 J/(K·mol), så her må ΔG° være i **joule**.`,
    { eks: "Regn ut K for N₂ + O₂ ⇌ 2 NO ved 3000 °C.", navn: "Der 6 % kom fra", los: ["**Temperatur:** 3273 K.", "**ΔG°:** $180 - 3273 \\cdot 0{,}025 = 180 - 82 = +98$ kJ $= 98\\,200$ J.", "**Eksponenten:** $-\\dfrac{98\\,200}{8{,}31 \\cdot 3273} = -3{,}61$", "**K:** $e^{-3{,}61} = 0{,}027$. Det var dette tallet vi brukte i forrige kapittel, og som ga 6 % NO.", "**Ved 25 °C:** ΔG° = 172,6 kJ, eksponenten blir −69,7 og K = 5 · 10⁻³¹."] },
    { f: diagram({ x: [0, 100, 20], y: [-6, 1, 1], xn: "% omsatt til produkt", yn: "G (kJ/mol)", b: 600, h: 310, serier: [{ p: [[0, 0], ...[.5, 1, 2, 4].map(v => { const x = v / 100; return [v, x * -3.433 + 2.4764 * (x * Math.log(x) + (1 - x) * Math.log(1 - x))]; }), ...pk(6, 98, 2, v => { const x = v / 100; return x * -3.433 + 2.4764 * (x * Math.log(x) + (1 - x) * Math.log(1 - x)); }), [99, -3.399 - .139], [100, -3.433]], f: BLA }], ekstra: (X, Y) => { const g = .8 * -3.433 + 2.4764 * (.8 * Math.log(.8) + .2 * Math.log(.2)); return C(X(80), Y(g), 8, GRONN, 2) + TX(X(80), Y(g) + 30, "likevekt", { s: 18, f: GRONN }) + pil(X(22), Y(-1.4), X(42), Y(-2.7), GRA, 3) + pil(X(99.4), Y(-2.2), X(93), Y(-3.5), GRA, 3) + TX(X(2), Y(.35), "bare A", { s: 18, a: "start" }) + TX(X(99), Y(-1.5), "bare B", { s: 18, a: "end" }); }, alt: "Gibbs-energien for en blanding av A og B har form som en dal. Bunnen er ved 80 prosent B, og der er det likevekt" }), t: "Reaksjonen A ⇌ B med K = 4. Blandingen ruller mot bunnen av dalen, uansett hvilken side den starter på." },
    `Dalen har alltid en bunn et sted mellom endene, og bunnen er likevekten. Grunnen er entropi: En blanding av A og B kan være ordnet på flere måter enn ren A eller ren B, så litt blanding er alltid en fordel. Det er også forklaringen på at ingen reaksjon mellom gasser går *helt* ut, slik vi viste i forrige kapittel. Er ΔG° sterkt negativ, ligger bunnen så langt til høyre at det ser ut som alt har reagert.

### Samme regnskap, tre språk

Nå henger tre kapitler sammen. ΔG° = −zFE° ga deg cellespenning, og ΔG° = −RT ln K gir deg likevekt. For spalting av vann, 2 H₂O(l) → 2 H₂(g) + O₂(g), er ΔH° = +572 kJ og ΔS° = +327 J/K. Ved 25 °C blir ΔG° = 572 − 298 · 0,327 = 475 kJ. Fire mol elektroner flyttes, så spenningen er 475 000 : (4 · 96 500) = 1,23 V. Der kom tallet fra elektrolysen fra.`,
    { feil: "ΔG er negativ, så reaksjonen skjer med en gang.", rett: "*Spontan* betyr at den kan gå uten hjelp, ikke at den er rask. Papiret i denne boka har en sterkt negativ ΔG for å brenne opp i lufta. Det gjør det ikke, fordi aktiveringsenergien er høy. ΔG sier hvor det bærer. Farten er en annen sak." }
  ], oppg: [
    { grad: 1, sp: "Avgjør når reaksjonen er spontan.\na) ΔH < 0 og ΔS > 0\nb) ΔH > 0 og ΔS > 0\nc) ΔH < 0 og ΔS < 0", svar: "a) Alltid. b) Når temperaturen er høy nok. c) Når temperaturen er lav nok." },
    { grad: 2, sp: "Når is smelter, er ΔH = 6,01 kJ/mol og ΔS = 22,0 J/(K·mol). Regn ut ΔG ved −10 °C, 0 °C og 10 °C, og forklar tallene.", svar: "263 K: 6,01 − 5,79 = +0,22 kJ, isen smelter ikke. 273 K: 6,01 − 6,01 = 0, likevekt. 283 K: 6,01 − 6,23 = −0,22 kJ, isen smelter av seg selv." },
    { grad: 3, sp: "I tårnene ble NO til NO₂: NO + ½ O₂ → NO₂, ΔH° = −57 kJ og ΔS° = −73,5 J/K.\na) Ved hvilken temperatur er ΔG° null?\nb) Hvorfor måtte gassen kjøles før den kunne bli til salpetersyre?", svar: "a) 57 000 : 73,5 = 776 K, omtrent 500 °C. b) Over den temperaturen er NO₂ ikke stabil, og det blir værende NO. NO løser seg nesten ikke i vann og gir ikke syre. Først når gassen er kjølig, dannes NO₂." },
    { grad: 3, sp: "Hydrogen lages i dag mest av naturgass: CH₄(g) + H₂O(g) → CO(g) + 3 H₂(g), ΔH° = +206 kJ. S°: CH₄ 186, H₂O(g) 189, CO 198, H₂ 131.\na) Finn ΔS°.\nb) Over hvilken temperatur er ΔG° negativ?", svar: "a) 198 + 3 · 131 − 186 − 189 = +216 J/K. b) 206 000 : 216 = 954 K, omtrent 680 °C. I fabrikken er det gjerne varmere." },
    { grad: 4, sp: "En elev regner ut ΔG° for kalkstein ved 298 K: 179 − 298 · 161 = −47 800 kJ, «altså svært spontan».\na) Hva har gått galt?\nb) Hva er riktig svar?\nc) Hvilken observasjon fra hverdagen burde fått eleven til å stoppe?", svar: "a) ΔS er i J/K og ΔH i kJ. b) 179 − 298 · 0,161 = +131 kJ. c) Kalkstein ligger i fjellet i millioner av år uten å falle fra hverandre. Marmorstatuer også." },
    { grad: 5, sp: "En oppfinner vil lage gjødsel ved å la nitrogen, oksygen og vann reagere til fortynnet salpetersyre ved romtemperatur: 2 N₂ + 5 O₂ + 2 H₂O → 4 HNO₃(aq). ΔG° er omtrent +29 kJ, altså litt positiv.\na) Regn ut K ved 298 K, og kommenter størrelsen.\nb) Havet er i kontakt med lufta. Hvorfor er vi glade for at reaksjonen er langsom?\nc) Oppfinneren sier at en god katalysator vil gi høyt utbytte. Hva svarer du?", svar: "a) ln K = −29 000 : (8,31 · 298) = −11,7 og K = 8 · 10⁻⁶. Liten, men langt fra null. b) Med nok luft og vann ville noe av nitrogenet og oksygenet i lufta blitt til salpetersyre i havet. Reaksjonen er ikke utelukket av energien, bare av farten. c) En katalysator gir samme likevekt, bare raskere. Men fordi syren blir svært fortynnet i mye vann, kan reaksjonen likevel gå et stykke. Prisen blir å samle den opp." }
  ] },
  { navn: "Test deg selv", ferd: [], km: "KM6215 KM6239", antall: 0, inn: [
    `Fire symboler går om hverandre i dette kapitlet: ΔH, ΔS, ΔG og K. Finn ut hvilket av dem spørsmålet handler om, og hvilke du har fått oppgitt.`,
    { tab: [["Ser du …", "begynn med …"], ["«forutsi fortegnet»", "tell gassmolekyler"], ["«er den spontan?»", "ΔG = ΔH − TΔS"], ["«ved hvilken temperatur?»", "T = ΔH : ΔS"], ["«hvor langt går den?»", "ΔG° = −RT ln K"], ["volt", "ΔG° = −zFE°"], ["«hvor fort?»", "ikke ΔG, men aktiveringsenergi"]] },
    { eks: "Etanol kan lages av eten og vann: C₂H₄(g) + H₂O(g) → C₂H₅OH(g). ΔH° = −46 kJ og ΔS° = −126 J/K. Fabrikken kjører ved 300 °C. Er reaksjonen spontan der? Hvorfor velger de en så høy temperatur?", navn: "Etanol fra gass", los: ["**Hva slags spørsmål?** Først ΔG, så en drøfting av fart mot likevekt.", "**ΔG° ved 573 K:** $-46 - 573 \\cdot (-0{,}126) = -46 + 72 = +26$ kJ. Ikke spontan ved standardtilstand.", "**K:** $e^{-26\\,200/(8{,}31 \\cdot 573)} = e^{-5{,}50} = 0{,}0041$. Lite, men ikke null.", "**Snupunktet:** 46 000 : 126 = 365 K, altså 92 °C. Under det ville utbyttet vært bedre.", "**Hvorfor så varmt?** Ved 92 °C går reaksjonen for sakte, selv med katalysator. Fabrikken velger fart, bruker høyt trykk for å flytte likevekten, og sender eten som ikke har reagert, rundt på nytt.", "**Kjenner du det igjen?** Det er nøyaktig samme kompromiss som for ammoniakk."] },
    `### To svar på samme spørsmål

*«Forklar hvorfor en kjølepakke blir kald av seg selv.»* (Den inneholder et salt og en pose vann.)`,
    { les: "Middels svar", tekst: `Når saltet løser seg i vannet, er det en endoterm reaksjon. Den tar opp varme fra omgivelsene, og derfor blir det kaldt.` },
    { les: "Godt svar", tekst: `Når saltet løses, må bindingene mellom ionene brytes. Det koster mer energi enn det gir når vannmolekylene legger seg rundt ionene, så ΔH er positiv, og løsningen tar varmen fra seg selv og hånda. Det alene skulle tale mot at det skjedde. Men ionene går fra å sitte fast i et gitter til å bevege seg fritt, så ΔS er positiv. Ved romtemperatur er TΔS større enn ΔH, og ΔG = ΔH − TΔS blir negativ. Det er altså entropien som driver det. I en fryseboks ville T vært lavere, og mindre salt ville løst seg.` },
    `Det første svaret forklarer hvorfor det blir *kaldt*. Spørsmålet var hvorfor det blir kaldt *av seg selv*. Det andre svaret ser at varmen teller i feil retning, og finner det som veier opp. Det avslutter også med en forutsigelse som kan prøves. Hver gang du har forklart noe med ΔG, kan du spørre deg selv: Hva ville skjedd ved en annen temperatur? Klarer du å svare på det, har du forstått det.

### Å bruke tabeller med vett

Tabellverdiene gjelder ved 25 °C og 1 bar. Vi bruker dem ofte ved helt andre temperaturer. Det går bra så lenge du sier det, og så lenge ingen av stoffene smelter eller koker på veien. Fordamper vannet i en reaksjon, må du bytte verdi: ΔHf° er −286 kJ/mol for flytende vann og −242 kJ/mol for damp. Forskjellen, 44 kJ, er fordampingsvarmen. Glemmer du den, blir svaret feil med mer enn det meste annet du kan gjøre galt.

### Prøv det selv

Urea er gjødsel, og det er også trygt å ta i.`,
    { gjor: `**På skolen eller hjemme.** Dere trenger urea (selges som gjødsel), et isoporkrus, et termometer og en vekt.

1. Mål opp 50 mL vann i kruset, og les av temperaturen.
2. Hell i 15 g urea, rør, og les av den laveste temperaturen.
3. Regn ut varmen: $q = 4{,}0 \\cdot 65 \\cdot \\Delta T$ joule. (4,0 J/(g·K) er anslått for løsningen.)
4. Urea er 60,06 g/mol. Finn ΔH per mol, og sammenlign med tabellverdien, omtrent +15 kJ/mol.
5. Hvilket fortegn har ΔS? Hvordan vet du det uten å måle?

**Risiko:** Lav. Ikke drikk løsningen. **Feilkilde:** Kruset slipper inn varme fra rommet. Hvilken vei drar det? **Avfall:** Kan helles på plenen, godt fortynnet.`, navn: "Kaldt av gjødsel" },
    `### Fire feller

- **Å blande J og kJ.** ΔS er i joule, ΔH i kilojoule. Denne feilen gir svar som er tusen ganger for store.
- **Å bruke °C.** T er alltid i kelvin.
- **Å si at eksoterme reaksjoner er spontane.** De fleste er det. Is som smelter og kjølepakker er unntakene som skiller.
- **Å blande ΔG og ΔG°.** Med ° gjelder den standardtilstand. Uten gjelder den blandingen du har. Ved likevekt er ΔG = 0, men ΔG° er det nesten aldri.

### Fraktbrevet

Fjerde linje: 3000 °C, ellers går det ikke. Du vet nå at Birkeland og Eyde ikke kjempet mot dårlig teknikk, men mot et fortegn. Haber gikk motsatt vei og fikk fortegnet med seg, men mistet farten. Nå er NO-en fanget og kjølt. Den blir til NO₂, møter vann og blir til en syre. Neste kapittel er surt.`
  ], oppg: [
    { grad: 1, sp: "Hvilken enhet har ΔH°, S°, ΔG° og K?", svar: "kJ (eller kJ/mol), J/(K·mol), kJ (eller kJ/mol). K skrives uten enhet." },
    { grad: 2, sp: "For N₂O₄ ⇌ 2 NO₂ er ΔH° = +57 kJ og ΔS° = +176 J/K. Ved hvilken temperatur er K = 1?", svar: "K = 1 når ΔG° = 0: T = 57 000 : 176 = 324 K, altså 51 °C." },
    { grad: 3, sp: "Svovelsyreprosessen: 2 SO₂ + O₂ ⇌ 2 SO₃, ΔH° = −198 kJ og ΔS° = −187 J/K. Regn ut ΔG° og K ved 450 °C.", svar: "723 K: ΔG° = −198 + 723 · 0,187 = −62,8 kJ. ln K = 62 800 : (8,31 · 723) = 10,45. K = 3,5 · 10⁴." },
    { grad: 3, sp: "Er det mulig å smelte aluminiumoksid fra hverandre til metall og oksygen bare med varme? ΔH° = +1676 kJ og ΔS° = +313 J/K for Al₂O₃ → 2 Al + 1½ O₂. Regn ut temperaturen, og kommenter.", svar: "1 676 000 : 313 = 5350 K, omtrent 5100 °C. Ingen ovn tåler det. Derfor brukes elektrolyse, der strømmen gjør arbeidet ved mye lavere temperatur." },
    { grad: 4, sp: "Diamant er mindre stabil enn grafitt: ΔG° = −2,9 kJ/mol for diamant → grafitt. En gullsmed reklamerer med at «en diamant varer evig».\na) Har gullsmeden rett?\nb) Hva ville skjedd om aktiveringsenergien var lav?", svar: "a) Ikke etter energien, for overgangen til grafitt er spontan. Men den er så langsom at en diamant holder i milliarder av år. I praksis har gullsmeden rett. b) Da ville diamanter blitt til blyantstift, og det ville ikke vært noe marked." },
    { grad: 5, sp: "En venn sender deg en video av en «vannmotor» som skal gå på vann uten annet drivstoff: Vann spaltes til hydrogen og oksygen, gassene brennes til vann igjen, og energien driver både bilen og spaltingen. Bruk ΔG til å forklare hvorfor det ikke går. Skriv det som en vennlig melding på høyst 100 ord.", svar: "Poengene som bør være med: Spaltingen krever minst 475 kJ (for to mol vann), og forbrenningen gir høyst de samme 475 kJ tilbake som arbeid. Summen for en runde er null, uten noe til overs til bilen. I virkeligheten går mye bort som varme både i elektrolysen og i motoren, så regnskapet går i minus. Vann er det som er igjen når drivstoffet er brukt opp." }
  ] }
  ],
  sam: [
    "**Entropi** er antall måter partikler og energi kan være fordelt på. Gass har mye høyere entropi enn væske og fast stoff.",
    "ΔS° = produkter − reaktanter, i J/K. Tell gassmolekyler for å forutsi fortegnet.",
    "Den samlede entropien øker når noe skjer av seg selv. Omgivelsene får −ΔH : T.",
    "$\\Delta G = \\Delta H - T\\Delta S$. Negativ betyr spontan, null betyr likevekt.",
    "Har ΔH og ΔS samme fortegn, snur reaksjonen ved $T = \\Delta H : \\Delta S$.",
    "$\\Delta G^\\circ = -RT \\ln K = -zFE^\\circ$. Tre måter å si det samme på.",
    "Spontan er ikke det samme som rask."
  ], samf: fraktbrev(4) }
]];
}
