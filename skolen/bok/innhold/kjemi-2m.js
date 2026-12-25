/* Kjemi 2, kapittel 13: Siste side. Øvingssett i to deler, muntlig-praktisk og svaret på tråden. Tegnesakene og kildene står i kjemi-2.js. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, KULL, LILLA, MORK, VANN, RUST, LYSGUL, LYSBLA, LYSGRONN, LYSROD, LYSLILLA, LYSGRA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, seri2, terning, flytkort, diagram, soylediagram, ion, beger, trippel, sym, tonne, fraktbrev, pk, blande, struk } = BOKER["kjemi-2"].v;
const treark = () => { const ark = (x, f, a, b, inni) => R(x, 6, 200, 236, "#fffdf6", 5, 2.2) + R(x, 6, 200, 44, f, 5, 2.2) + TX(x + 100, 36, a, { s: 21, f: "#fff" }) + inni + TX(x + 100, 226, b, { s: 18, v: 500, f: MORK }); const linjer = (x, y, n) => seri(n, i => strek(`M${x + 24} ${y + i * 20}H${x + 176 - (i % 3) * 22}`, "#c9c3b2", 2.4)); return fig(640, 250, ark(6, "#2d5f8a", "del 1", "to timer", linjer(6, 78, 3) + P("M52 176l96 -36 6 14 -96 36 -14 -4Z", "#e6b04a", 2) + P("M44 190l8 -14 6 16Z", "#4a4438", 1.4)) + ark(220, "#4d7a3a", "del 2", "tre timer", linjer(220, 78, 2) + R(284, 114, 72, 90, "#39434d", 6, 2) + R(292, 122, 56, 18, "#cfe3d5", 2, 1.2) + seri(12, i => R(293 + (i % 4) * 14, 148 + Math.floor(i / 4) * 17, 10, 11, "#e9eef1", 2, .8))) + ark(434, "#8a4a2d", "siste spørsmål", "så lenge du vil", tonne(534, 198, .72)), "Tre ark: del 1 på to timer med blyant, del 2 på tre timer med kalkulator, og til slutt tønna med det siste spørsmålet", 640); };
/* hydrogenkilder */
const kilder = () => { const rad = (y, f, a, l, k, u) => R(4, y, 632, 88, f, 7, 1.6, "#bcc6cc") + TX(24, y + 32, a, { s: 20, a: "start", f: MORK }) + TX(24, y + 66, l, { s: 19, a: "start", v: 500, f: MORK }) + TX(612, y + 40, k, { s: 24, a: "end", f: u }) + TX(612, y + 68, "per kg NH₃", { s: 17.5, a: "end", v: 500, f: "#4a4438" }); return fig(640, 288, rad(4, "#f3e6dc", "av naturgass", "CH₄ + 2 H₂O → CO₂ + 4 H₂", "1,0 kg CO₂", "#9a3412") + rad(100, "#e3e0df", "av kull", "C + 2 H₂O → CO₂ + 2 H₂", "1,9 kg CO₂", "#9a3412") + rad(196, "#e0eef6", "av vann og strøm", "2 H₂O → 2 H₂ + O₂", "0 kg CO₂", "#1f6b3a"), "Tre måter å lage hydrogen på: av naturgass gir det 1,0 kilo CO₂ per kilo ammoniakk, av kull 1,9 kilo og av vann og strøm null", 640); };
/* klimaregnskap for tusen mol nitrogen */
const DELER = [["ammoniakk", "#5a4a42"], ["salpetersyre", "#c9682f"], ["kalkstein", "#b9b3a2"], ["jorda", "#5f8f4a"]];
const REGN = [["Rjukan 1928, lysbue", [0, 0, 22, 60]], ["ny, uten rensing", [41, 120, 22, 60]], ["ny, med katalysator", [41, 12, 22, 60]], ["ny, hydrogen av vann", [0, 12, 22, 60]]];
const regnskap = () => { const X = v => 20 + v * 2.15; return fig(640, 366, REGN.map(([n, d], i) => { const y = 14 + i * 72; let a = 0; return TX(20, y + 16, n, { s: 19, a: "start" }) + d.map((v, k) => { const x = X(a); a += v; return v ? R(x, y + 26, v * 2.15, 32, DELER[k][1], 0, 1.4) + (v >= 20 ? TX(x + v * 1.075, y + 48, String(v), { s: 17.5, f: k === 2 ? MORK : "#fff" }) : "") : ""; }).join("") + TX(X(a) + 10, y + 49, a + " kg", { s: 19, a: "start" }); }).join("") + DELER.map(([n, f], k) => R([20, 168, 330, 480][k], 318, 20, 20, f, 3, 1.4) + TX([47, 195, 357, 507][k], 335, n, { s: 18, a: "start", v: 500 })).join(""), "Klimaregnskap for én tønne nitrogen i kilo CO₂-ekvivalenter. Rjukan 1928: 82. Ny uten rensing: 243. Ny med katalysator: 135. Ny med hydrogen av vann: 94", 640); };
const hundre = () => fig(640, 214, seri(100, i => { const x = 26 + (i % 20) * 31, y = 26 + Math.floor(i / 20) * 31; return C(x, y, 11.5, i < 17 ? "#4d8b46" : "#d9d2c0", 1.6); }) + C(30, 192, 11, "#4d8b46", 1.6) + TX(50, 198, "17 havnet i mat som ble spist", { s: 19, a: "start" }) + C(350, 192, 11, "#d9d2c0", 1.6) + TX(370, 198, "83 ble borte på veien", { s: 19, a: "start" }), "Hundre nitrogenatomer brukt i jordbruket. Sytten havnet i mat som ble spist, åttitre ble borte på veien", 640);
const svarkort = () => { const L = [["1", "hydrogen uten karbon"], ["2", "mye ny strøm, uten kull og gass"], ["3", "salpetersyrefabrikker som renser"], ["4", "mindre gjødsel på avveie"]]; return fig(560, 268, R(2, 2, 556, 262, "#fbf6e8", 4, 2.6) + R(9, 9, 542, 248, "none", 2, 1.2, "#8d8a80") + TX(280, 42, "KVITTERING · DET SOM SKAL TIL", { s: 20, f: MORK }) + strek("M22 55H538", MORK, 2) + L.map(([a, b], i) => C(56, 86 + i * 46, 15, i === 3 ? "#5f8f4a" : i === 2 ? "#c9682f" : "#2d5f8a", 1.8) + TX(56, 92 + i * 46, a, { s: 18, f: "#fff" }) + TX(86, 93 + i * 46, b, { s: 20, a: "start", f: MORK }) + strek(`M86 ${104 + i * 46}H532`, "#b9b3a2", 1.4)).join(""), "Kvittering med fire punkter: hydrogen uten karbon, mye ny strøm uten kull og gass, salpetersyrefabrikker som renser, og mindre gjødsel på avveie", 520); };
const V3 = "\u2003";
BOKER["kjemi-2"].mer = [...(BOKER["kjemi-2"].mer || []), () => [
/* ==================== 13 SISTE SIDE ==================== */
{ navn: "Siste side", f: treark(),
  laer: ["løse et helt øvingssett under de samme reglene som på eksamen våren 2027", "regne med logaritmer og potenser uten kalkulator", "vurdere dine egne løsninger mot en fasit med poeng", "legge fram og forklare et forsøk på muntlig-praktisk eksamen", "svare på det store spørsmålet fra første kapittel"],
  inn: [
    `Her er det ingen ny kjemi. Alt du trenger, har du lært. Kapitlet har tre deler: et øvingssett med løsninger, et eksempel på muntlig-praktisk eksamen, og til slutt svaret på spørsmålet vi har båret på siden første side.

Du får én karakter i kjemi 2. I tillegg kan du bli trukket ut til eksamen, enten skriftlig eller muntlig-praktisk. De fleste blir trukket ut i noe, men ikke nødvendigvis i kjemi. Settet er verdt å gjøre uansett. Det viser hva du kan når ingen hjelper deg.

Reglene gjelder våren 2027. De blir endret fra tid til annen, så sjekk udir.no og spør læreren din hva som gjelder for deg.`
  ],
  del: [
  { navn: "Før du begynner", ferd: [], km: "KM6222 KM6221", antall: 0, inn: [
    { tab: [["", "Del 1", "Del 2"], ["Tid", "2 timer (kl. 9–11)", "3 timer (kl. 11–14)"], ["Lov", "skrivesaker og linjal", "egne notater på papir, trykte hjelpemidler, enkel vitenskapelig kalkulator"], ["Ikke lov", "alt annet", "datamaskin, og kalkulator som tegner grafer, løser likninger eller kan programmeres"]], t: "Skriftlig eksamen i kjemi 2 våren 2027. Alt skrives for hånd. Se i eksamensveiledningen hva som følger med av tabeller." },
    `### Å regne uten kalkulator

Tallene i del 1 er laget slik at de går opp eller nesten går opp. Noen få verktøy holder langt.

- **Logaritmer:** lg 2 ≈ 0,30 og lg 3 ≈ 0,48. Resten bygger du: lg 4 = 0,60, lg 5 = 1 − 0,30 = 0,70, lg 6 = 0,78.
- **pH av et tall med potens:** $\\text{pH} = -\\lg(2 \\cdot 10^{-3}) = 3 - 0{,}30 = 2{,}7$.
- **Kvadratrot av en potens:** Gjør eksponenten til et partall. $\\sqrt{1{,}6 \\cdot 10^{-5}} = \\sqrt{16 \\cdot 10^{-6}} = 4 \\cdot 10^{-3}$.
- **Millimol:** 25 mL · 0,10 mol/L = 2,5 mmol. Slipp å dra med deg nullene.
- **Kvadrater i likevekt:** Er begge sider kvadrater, ta roten av hele likningen først.`,
    { eks: "Løs uten kalkulator. Løselighetsproduktet for et salt MX er 1,0 · 10⁻¹⁰.\n\na) Hvor mye løses i rent vann?\n\nb) Hvor mye løses når det alt er 0,10 mol/L X⁻ i løsningen?\n\nc) Hva er pH i 0,0040 mol/L HCl?", navn: "Tre på ett minutt hver", los: ["**a)** $s^2 = 1{,}0 \\cdot 10^{-10}$ gir $s = 1{,}0 \\cdot 10^{-5}$ mol/L.", "**b)** $s \\cdot 0{,}10 = 1{,}0 \\cdot 10^{-10}$ gir $s = 1{,}0 \\cdot 10^{-9}$ mol/L. Ti tusen ganger mindre.", "**c)** $4 \\cdot 10^{-3}$: pH = 3 − lg 4 = 3 − 0,60 = 2,40."] },
    `### Tiden

Regn med omtrent tre minutter per poeng i del 1 og i del 2. Les alt først. Begynn med det du kan. Står du fast i mer enn tre minutter, lar du det stå en halv side åpent og går videre. En a-oppgave du ikke fikk til, skal aldri koste deg b og c: Skriv «jeg antar at svaret i a er 0,20 mol» og regn videre. Da får du som regel poeng for metoden. Sett av ti minutter til slutt til å lese gjennom.

### Notatene

Notater hjelper bare hvis du finner fram i dem. Tre ark er bedre enn tretti. Dette bør stå der:

- likningene for likevekt, buffer, ΔG, Q = I · t og Beers lov, med *enhetene* skrevet inn,
- et ferdig regnet eksempel av hver type: titrering, tilbaketitrering, buffer, felling og elektrolyse,
- en tabell over reaksjonstypene i organisk kjemi med ett bilde av hver,
- hva hvert område i IR- og NMR-spektrene betyr,
- egne feil. Skriv dem ned mens du øver, for du gjør dem igjen.

### Slik skriver du et svar

Sensor kan bare gi poeng for det som står på arket. Et godt svar har en likning med tilstander der det trengs, en utregning med enheter, og en setning til slutt som svarer på *det det ble spurt om*. Står det «forklar», trengs et fordi. Står det «drøft», trengs minst to sider og en konklusjon. Står det «skisser», holder det med riktig form og navn på aksene.

### Hva som kan komme

Alle kompetansemålene kan bli prøvd, men noen kombinasjoner går igjen fordi de er lette å lage oppgaver av. Bruk listen til å velge hva du skal repetere:

- **Likevekt** (kapittel 3 og 4): regne ut K, bruke Q, begrunne en forskyvning, finne temperaturen der ΔG° er null.
- **Syrer og baser** (kapittel 5): en titrerkurve, valg av indikator, en buffer før og etter tilsetning.
- **Felling** (kapittel 6): blir det bunnfall, og hvor mye er igjen i løsningen?
- **Redoks** (kapittel 2): balansering, cellespenning, elektrolyse med tid og strøm.
- **Organisk** (kapittel 8 og 9): gjenkjenne reaksjonstypen, tegne en mekanisme, finne et stoff fra spektre.
- **Det levende** (kapittel 7 og 10): hva som skjer med et enzym når pH eller temperatur endres.
- **Materialer** (kapittel 11): et kort drøftingsspørsmål der tallene avgjør.

Oppgavene blander gjerne to av dem. En gjødsel kan gi både en titrering, en likevekt og et miljøspørsmål. Da hjelper det å spørre: *Hvilket kapittel er jeg i nå?* Skriv nummeret i margen før du begynner å regne. Det tar to sekunder, og det hindrer den vanligste feilen av alle: å bruke riktig metode på feil slags oppgave.

Gjør settet på nytt en måned senere. Det er da du ser hva som sitter, og hva du bare kjente igjen.`,
    { feil: "Jeg skrev riktig svar, så da trenger jeg ikke vise hvordan.", rett: "Uten vei gir et riktig tall sjelden full uttelling, og et galt tall gir ingenting. Med vei får du poeng for alt som var riktig fram til feilen." }
  ], oppg: [
    { grad: 1, sp: "Regn ut i hodet:\na) pH i 0,010 mol/L NaOH\nb) lg 8\nc) $\\sqrt{9 \\cdot 10^{-8}}$", svar: "a) 12. b) 0,90. c) 3 · 10⁻⁴." },
    { grad: 2, sp: "En buffer har like mye syre som base, og pKₐ = 4,76. Hva blir pH hvis du gjør forholdet base : syre til 2 : 1? Til 1 : 10?", svar: "4,76 + 0,30 = 5,06. 4,76 − 1 = 3,76." },
    { grad: 3, sp: "Løs uten kalkulator: $\\dfrac{x^2}{(2-x)^2} = 9$.", svar: "Ta roten: x : (2 − x) = 3. x = 6 − 3x, så x = 1,5. Roten −3 gir x = 3. Den løser også likningen, men i en likevekt kan ikke 3 mol reagere når du startet med 2, så der forkastes den." },
    { grad: 4, sp: "En medelev skriver: «n = 0,10 · 25 = 2,5 mol. m = 2,5 · 40 = 100 g NaOH.» Løsningen var 25 mL med 0,10 mol/L. Hvordan kunne eleven oppdaget feilen uten å regne på nytt?", svar: "100 g NaOH kan umulig være løst i 25 mL. Med enheter ser man det også: mol/L · mL gir mmol, ikke mol. Svaret er 2,5 mmol = 0,10 g." },
    { grad: 5, sp: "Lag en del 1-oppgave på 4 poeng om et tema du synes er vanskelig. Tallene skal gå opp uten kalkulator. Skriv også løsning med poeng, og én vanlig feil du tror andre vil gjøre.", svar: "Prøv oppgaven på noen. Den er god hvis en som kan stoffet, bruker rundt tolv minutter, og hvis den vanlige feilen gir et svar som ser rimelig ut." }
  ] },
  { navn: "Øvingssett, del 1", ferd: [], km: "KM6239 KM6215 KM6213 KM6212 KM6214 KM6240", antall: 0, inn: [
    `Settet er laget for denne boka. Et ekte sett kan ha andre oppgavetyper og en annen fordeling av poeng. Bruk bare skrivesaker og linjal, og sett av to timer. Del 1 har 40 poeng. Løsningene kommer rett etter oppgavene, så ikke bla lenger enn du må.

**Opplysninger.** E°: Zn²⁺/Zn −0,76 V, Cu²⁺/Cu +0,34 V, Fe³⁺/Fe²⁺ +0,77 V, Cl₂/Cl⁻ +1,36 V, MnO₄⁻/Mn²⁺ (surt) +1,51 V. lg 2 = 0,30.

### Oppgave 1 (10 poeng)

Skriv bokstaven for det riktige svaret. Ett poeng for hver.

**a)** Hvilke oksidasjonstall har de to nitrogenatomene i NH₄NO₃?

**A** −3 og +5${V3}**B** +3 og −5${V3}**C** begge har +1${V3}**D** −4 og +6

**b)** Volumet av en likevektsblanding N₂O₄(g) ⇌ 2 NO₂(g) halveres ved konstant temperatur. Hva skjer?

**A** K blir større${V3}**B** K blir mindre${V3}**C** K er den samme, og stoffmengden NO₂ øker${V3}**D** K er den samme, og stoffmengden N₂O₄ øker

**c)** Hva må blandes med 100 mL 0,10 mol/L CH₃COOH for å få en buffer?

**A** 100 mL 0,10 mol/L NaOH${V3}**B** 50 mL 0,10 mol/L NaOH${V3}**C** 50 mL 0,10 mol/L HCl${V3}**D** 100 mL 0,10 mol/L NaCl

**d)** Løseligheten til Ag₂CrO₄ i rent vann er *s* mol/L. Hva er løselighetsproduktet?

**A** *s*²${V3}**B** 2*s*³${V3}**C** 4*s*³${V3}**D** *s*³

**e)** Hvilken reaksjon er en eliminasjon?

**A** etanol → eten + vann${V3}**B** eten + HBr → brometan${V3}**C** brometan + OH⁻ → etanol + Br⁻${V3}**D** etanol → etanal

**f)** Hva gjør en katalysator?

**A** gjør ΔH mer negativ${V3}**B** øker K${V3}**C** flytter likevekten mot høyre${V3}**D** gir en vei med lavere aktiveringsenergi

**g)** Hvilket stoff har et kiralt karbonatom?

**A** propan-2-ol${V3}**B** butan-2-ol${V3}**C** glysin${V3}**D** propanon

**h)** En galvanisk celle er laget av Zn i Zn²⁺ og Cu i Cu²⁺. Hva er riktig?

**A** Elektronene går gjennom saltbroen.${V3}**B** Sinkelektroden blir tyngre.${V3}**C** Cu²⁺ blir redusert.${V3}**D** Kobber er anode.

**i)** En reaksjon har ΔH < 0 og ΔS < 0. Når er den spontan?

**A** bare ved lav temperatur${V3}**B** bare ved høy temperatur${V3}**C** alltid${V3}**D** aldri

**j)** Hva er PET?

**A** en addisjonspolymer${V3}**B** en herdeplast${V3}**C** en polyester${V3}**D** et polyamid

### Oppgave 2 (6 poeng)

Fe²⁺ kan titreres med permanganat i sur løsning. Produktene er Mn²⁺ og Fe³⁺.

**a)** Skriv halvreaksjonene og den balanserte likningen. *(3 p)*

**b)** Hvorfor trengs det ingen indikator? *(1 p)*

**c)** Løsningen gjøres sur med svovelsyre. Bruk opplysningene til å forklare hvorfor saltsyre er et dårlig valg. *(2 p)*

### Oppgave 3 (8 poeng)

$$\\text{H₂(g) + I₂(g) }$$ $$\\text{ ⇌ 2 HI(g)}$$

Ved en bestemt temperatur er K = 49.

**a)** Skriv uttrykket for K. *(1 p)*

**b)** 1,0 mol H₂ og 1,0 mol I₂ blandes i en beholder på 1,0 L. Finn konsentrasjonene ved likevekt. *(4 p)*

**c)** I en annen beholder er [H₂] = [I₂] = 0,10 mol/L og [HI] = 0,50 mol/L. Hvilken vei går reaksjonen? *(2 p)*

**d)** Hva skjer med likevekten hvis trykket dobles? Begrunn. *(1 p)*`,
    `### Oppgave 4 (8 poeng)

20,0 mL av en løsning med melkesyre, en enprotisk syre, titreres med 0,10 mol/L NaOH. Kurven viser resultatet.`,
    { f: F.titrerkurve({ stoff: "melkesyre", c: .1, V: 20, ct: .1, til: 40 }), t: "Til oppgave 4." },
    `**a)** Les av volumet i ekvivalenspunktet, og finn konsentrasjonen av melkesyre. *(2 p)*

**b)** Les av pKₐ, og forklar hvordan du gjorde det. *(2 p)*

**c)** Hvorfor er pH over 7 i ekvivalenspunktet? Skriv likningen. *(2 p)*

**d)** Velg mellom metylrødt (4,4–6,2) og fenolftalein (8,2–10). Begrunn. *(1 p)*

**e)** I hvilket område av kurven er løsningen en god buffer? *(1 p)*

### Oppgave 5 (8 poeng)

Stoff X har formelen C₃H₈O. Når X oksideres forsiktig, blir det til et keton.

**a)** Tegn strukturformelen til X, og gi navnet. *(2 p)*

**b)** X varmes med konsentrert svovelsyre, og det dannes en gass, Y. Skriv likningen, og si hva slags reaksjon det er. *(2 p)*

**c)** Y reagerer med HBr. Hva blir hovedproduktet? Forklar med karbokationet. *(2 p)*

**d)** Y kan også bli til plast. Tegn et stykke av kjeden med to enheter. *(1 p)*

**e)** Hvor mange signaler gir X i et ¹H-NMR-spektrum? *(1 p)*`,
    `### Løsninger til del 1

Rett ditt eget sett med en annen farge. Gi poeng for hvert steg som er riktig, også når svaret er galt. Skriv ved siden av hvilken *type* feil det var: slurv, noe du ikke forsto, eller noe du ikke rakk. De tre krever ulik øving.

### Oppgave 1

**a** A${V3}**b** D${V3}**c** B${V3}**d** C${V3}**e** A${V3}**f** D${V3}**g** B${V3}**h** C${V3}**i** A${V3}**j** C

I b endres ikke K, for temperaturen er den samme. Halvt volum er dobbelt trykk, og det favoriserer siden med færrest gassmolekyler. I c blir halve syren til base. Med 100 mL ville *alt* blitt base. I d er [Ag⁺] = 2*s*, så Ksp = (2*s*)² · *s* = 4*s*³.

### Oppgave 2

**a)** Oksidasjon *(1 p)*, reduksjon *(1 p)* og sum *(1 p)*:

$$\\text{Fe²⁺ → Fe³⁺ + e⁻}$$

$$\\text{MnO₄⁻ + 8 H⁺ + 5 e⁻ }$$ $$\\text{ → Mn²⁺ + 4 H₂O}$$

$$\\text{MnO₄⁻ + 5 Fe²⁺ + 8 H⁺ }$$ $$\\text{ → Mn²⁺ + 5 Fe³⁺ + 4 H₂O}$$

Kontroll av ladning: −1 + 10 + 8 = +17 til venstre, 2 + 15 = +17 til høyre.

**b)** Permanganat er sterkt fiolett. Første dråpe til overs farger løsningen svakt rosa.

**c)** E° for permanganat (1,51 V) er høyere enn for klor (1,36 V). Permanganat kan derfor oksidere Cl⁻ til Cl₂ *(1 p)*. Da brukes det for mye permanganat, svaret blir for høyt, og det dannes giftig gass *(1 p)*.

### Oppgave 3

**a)** $K = \\dfrac{[\\text{HI}]^2}{[\\text{H}_2][\\text{I}_2]}$

**b)** La *x* mol/L reagere. Da er [H₂] = [I₂] = 1,0 − *x* og [HI] = 2*x* *(1 p)*.

$$\\dfrac{(2x)^2}{(1{,}0 - x)^2} = 49 \\quad\\Rightarrow\\quad \\dfrac{2x}{1{,}0 - x} = 7$$

Det gir 2*x* = 7 − 7*x*, og *x* = 7/9 ≈ 0,78 *(2 p)*. [HI] = 1,56 mol/L, og [H₂] = [I₂] = 0,22 mol/L *(1 p)*.

**c)** Q = 0,50² : (0,10 · 0,10) = 25 *(1 p)*. Q < K, så reaksjonen går mot høyre *(1 p)*.

**d)** Ingenting. Det er to gassmolekyler på hver side.`,
    `### Oppgave 4

**a)** Ekvivalenspunktet er ved 20 mL *(1 p)*. Da er 2,0 mmol base brukt, og det var 2,0 mmol syre i 20,0 mL: 0,10 mol/L *(1 p)*.

**b)** Halvveis, ved 10 mL, er det like mye syre som base. Da er pH = pKₐ *(1 p)*. Avlest: omtrent 3,9 *(1 p)*.

**c)** I ekvivalenspunktet er all syren blitt til laktat, som er en svak base *(1 p)*:

$$\\text{CH₃CH(OH)COO⁻ + H₂O }$$ $$\\text{ ⇌ CH₃CH(OH)COOH + OH⁻}$$

Likningen gir det andre poenget.

**d)** Fenolftalein. pH i ekvivalenspunktet er omtrent 8,3, og spranget går gjennom 8,2–10. Metylrødt ville skiftet for tidlig.

**e)** Omtrent mellom 4 og 16 mL, nær pKₐ, der det er mye av både syre og base.

### Oppgave 5

**a)** Et keton får vi bare av en sekundær alkohol. X er **propan-2-ol**, CH₃–CH(OH)–CH₃.

**b)** Eliminasjon (dehydrering). Y er propen.

$$\\text{CH₃CH(OH)CH₃ }$$ $$\\text{ → CH₃CH=CH₂ + H₂O}$$

**c)** 2-brompropan *(1 p)*. H⁺ legger seg på det ytterste karbonet, for da havner den positive ladningen på det midterste. Et sekundært karbokation er mer stabilt enn et primært, fordi to alkylgrupper skyver elektroner mot ladningen *(1 p)*.

**d)** –CH₂–CH(CH₃)–CH₂–CH(CH₃)–

**e)** Tre: seks H i de to like CH₃-gruppene, én H på det midterste karbonet og én H i OH.`,
    { eks: "En elev svarte dette på oppgave 3b: «Jeg lar *x* reagere. $\\dfrac{x^2}{(1-x)^2} = 49$, så $\\dfrac{x}{1-x} = 7$ og x = 0,875. [HI] = 0,875 og [H₂] = [I₂] = 0,125. Kontroll: $0{,}875^2 : 0{,}125^2 = 49$. Det stemmer!» Hvor mange poeng er det verdt?", navn: "Kontrollen som lurte eleven", los: ["**Metoden** er riktig: Kaller noe *x*, setter inn, tar roten og løser. Det gir to poeng.", "**Feilen:** Når *x* mol H₂ reagerer, dannes det 2*x* mol HI, ikke *x*. Oppsettet mister poenget sitt.", "**Kontrollen** er god, men den tester bare regningen, ikke oppsettet. En bedre kontroll er å telle atomer: 2,0 mol jodatomer inn, men 0,875 + 0,25 = 1,1 mol ut. Noe er borte.", "**Poeng:** 2 av 4, eller 3 hvis sensor gir poeng for et svar som følger riktig av feilen."] }
  ], oppg: [
    { grad: 1, sp: "Uten kalkulator. Skriv uttrykket for likevektskonstanten.\na) 2 SO₂(g) + O₂(g) ⇌ 2 SO₃(g)\nb) CaF₂(s) ⇌ Ca²⁺(aq) + 2 F⁻(aq)", svar: "a) K = [SO₃]² : ([SO₂]² · [O₂]). b) Ksp = [Ca²⁺] · [F⁻]²." },
    { grad: 2, sp: "Uten kalkulator. En svak syre har Kₐ = 5,0 · 10⁻⁸. Finn pH i 0,20 mol/L.", svar: "x² = 5,0 · 10⁻⁸ · 0,20 = 1,0 · 10⁻⁸. x = 1,0 · 10⁻⁴, og pH = 4,0." },
    { grad: 3, sp: "Balanser i sur løsning: Cr₂O₇²⁻ + C₂H₅OH → Cr³⁺ + CH₃COOH.", svar: "2 Cr₂O₇²⁻ + 3 C₂H₅OH + 16 H⁺ → 4 Cr³⁺ + 3 CH₃COOH + 11 H₂O. Kontroll av ladning: −4 + 16 = +12 på begge sider." },
    { grad: 4, sp: "Uten kalkulator. 50 mL løsning med 2,0 · 10⁻⁴ mol/L Ca²⁺ blandes med 50 mL med 0,020 mol/L SO₄²⁻. $K_{sp}$ for CaSO₄ er 4,9 · 10⁻⁵.\na) Blir det bunnfall?\nb) Hva måtte [Ca²⁺] vært i blandingen for at det så vidt skulle felles?", svar: "a) Begge halveres: 1,0 · 10⁻⁴ · 0,010 = 1,0 · 10⁻⁶. Det er mindre enn $K_{sp}$, så nei. b) 4,9 · 10⁻⁵ : 0,010 = 4,9 · 10⁻³ mol/L." },
    { grad: 5, sp: "Når 2-brompropan varmes med natronlut, dannes det to organiske produkter. Hvilke, og hva er de to jobbene OH⁻ gjør? Foreslå hvordan man kan få mer av det ene.", svar: "Propan-2-ol (substitusjon: OH⁻ er nukleofil og angriper karbonet som bærer Br) og propen (eliminasjon: OH⁻ er base og tar et proton fra nabokarbonet). Høy temperatur og sterk base i etanol gir mer propen. Fortynnet lut i vann og lavere temperatur gir mer alkohol." }
  ] },
  { navn: "Øvingssett, del 2", ferd: [], km: "KM6239 KM6215 KM6213 KM6214 KM6216 KM6240 KM6218 KM6220 KM6221 KM6211", antall: 0, inn: [
    `Nå kan du bruke notater, trykte hjelpemidler og en enkel kalkulator. Sett av tre timer. Del 2 har 54 poeng. Tallene i oppgavene er laget for boka, men de er realistiske.

### Oppgave 6 (12 poeng): Gjødselen fra i dag

Mye norsk gjødsel er en blanding av NH₄NO₃ og finmalt kalkstein. Julie skal finne nitrogeninnholdet. Hun veier inn 0,500 g, tilsetter et overskudd av NaOH og varmer. All ammoniakken ledes ned i 50,0 mL 0,1500 mol/L HCl. Etterpå titrerer hun syren som er til overs, med 0,1000 mol/L NaOH. Det går med 26,80 mL.

**a)** Skriv likningene for de tre reaksjonene. *(3 p)*

**b)** Hvor mye ammoniakk ble fanget opp? *(2 p)*

**c)** Finn masseprosent NH₄NO₃ og masseprosent nitrogen i gjødselen. *(3 p)*

**d)** Hun kan velge mellom metylrødt og fenolftalein. Hvilken må hun velge, og hvorfor? *(2 p)*

**e)** En slange lekker litt ammoniakk. Blir resultatet for høyt eller for lavt? Hvordan kunne hun undersøkt om apparatet er tett? *(2 p)*

### Oppgave 7 (12 poeng): Tre brytere

$$\\text{N₂(g) + 3 H₂(g) }$$ $$\\text{ ⇌ 2 NH₃(g)}$$

ΔH° = −92 kJ og ΔS° = −199 J/K. Tabellen viser prosent NH₃ ved likevekt.`,
    { tab: [["Trykk", "400 °C", "450 °C", "500 °C"], ["1 bar", "0,4 %", "0,2 %", "0,1 %"], ["50 bar", "16 %", "9 %", "6 %"], ["200 bar", "36 %", "25 %", "17 %"], ["300 bar", "43 %", "32 %", "23 %"]], t: "Til oppgave 7. Beregnet som ideelle gasser." },
    `**a)** Regn ut ΔG° ved 25 °C. Hva betyr svaret? *(2 p)*

**b)** Hvorfor er ΔS° negativ? *(1 p)*

**c)** Finn temperaturen der ΔG° = 0. *(2 p)*

**d)** Regn ut K ved 450 °C. *(3 p)*

**e)** En fabrikk kjører ved 450 °C og 200 bar, enda utbyttet ville vært høyere ved 400 °C. Drøft valget. Bruk tall fra tabellen, og ta med minst ett tiltak som gjør at lite går tapt. *(4 p)*

### Oppgave 8 (12 poeng): Flasken uten etikett

En fargeløs væske, Z, inneholder bare C, H og O. Når 0,300 g Z brennes, dannes det 0,660 g CO₂ og 0,360 g H₂O. I massespekteret er molekylionet ved 60, og den høyeste toppen er ved 31. IR-spekteret har et bredt bånd ved 3340 og ingenting ved 1700. NMR-spekteret ser du her.`,
    { f: F.nmr("propan-1-ol", { merk: false, integral: true, tms: true }), t: "Til oppgave 8. Tallene ved toppene er antall H." },
    `**a)** Finn den empiriske formelen og molekylformelen. *(3 p)*

**b)** Finn strukturen til Z. Bruk alle fire metodene, og si hva hver av dem forteller. *(4 p)*

**c)** 1,0 mol Z og 1,0 mol etansyre settes sammen med litt svovelsyre. Likevektskonstanten er 4,0. Hvor mye ester dannes? *(2 p)*

**d)** Hvor mye ester blir det hvis mengden etansyre økes til 3,0 mol? *(2 p)*

**e)** Foreslå en metode for å kontrollere at esteren er ren. *(1 p)*

### Oppgave 9 (10 poeng): Sink med strøm

I et sinkverk elektrolyseres en renset løsning av ZnSO₄ i svovelsyre. Sink legger seg på katoden, og oksygen dannes ved anoden. En celle går på 10 000 A og 3,3 V.

**a)** Skriv halvreaksjonene. *(2 p)*

**b)** Hvor mange kilo sink kan dannes på et døgn? I virkeligheten blir det 90 % av dette. *(3 p)*

**c)** Hvor mange kilowattimer går med til hvert kilo sink? *(2 p)*

**d)** H⁺ har E° = 0 V og Zn²⁺ −0,76 V. Likevel er det mest sink som dannes. Hydrogengass dannes svært langsomt på en sinkflate. Bruk det til å forklare forskjellen på hva som er *mulig*, og hva som *skjer*. *(1 p)*

**e)** Malmen inneholder jern, som felles ut og deponeres. Nevn ett krav til et slikt deponi og ett tiltak som kunne gjort deponiet mindre. Begrunn med kjemi. *(2 p)*

### Oppgave 10 (8 poeng): Melk uten laktose

Enzymet laktase spalter melkesukker. Diagrammet viser farten ved ulike konsentrasjoner av laktose, med og uten et stoff H.`,
    { f: diagram({ x: [0, 40, 10], y: [0, 100, 20], xn: "laktose (mmol/L)", yn: "fart (µmol/min)", b: 600, h: 340, serier: [{ p: seri2(81, i => [i / 2, 80 * (i / 2) / (5 + i / 2)]), f: BLA, glatt: false }, { p: seri2(81, i => [i / 2, 80 * (i / 2) / (12.5 + i / 2)]), f: ROD, glatt: false }], ekstra: (X, Y) => strek(`M${X(0)} ${Y(80)}H${X(40)}`, GRA, 2.4, 'stroke-dasharray="8 6"') + TX(X(30), Y(84), "største mulige fart", { s: 17.5, f: GRA, v: 500 }) + TX(X(14), Y(63.5), "uten H", { s: 19, f: BLA, a: "end", halo: "#fff" }) + TX(X(24), Y(44), "med H", { s: 19, f: ROD, a: "start", halo: "#fff" }), alt: "To kurver som begge nærmer seg 80. Uten H er farten 40 ved 5 millimol per liter. Med H er farten 40 ved 12,5" }), t: "Til oppgave 10. Tallene er laget for oppgaven." },
    `**a)** Hvorfor flater kurvene ut? *(1 p)*

**b)** Finn konsentrasjonen som gir halv fart, med og uten H. *(2 p)*

**c)** Hva slags hemmer er H? Begrunn med diagrammet. *(2 p)*

**d)** Skisser hvordan farten endrer seg med temperaturen fra 0 til 80 °C, og forklar formen med det du vet om proteiner. *(3 p)*`,
    `### Løsninger til del 2

### Oppgave 6

**a)** Ett poeng for hver:

$$\\text{NH₄⁺(aq) + OH⁻(aq) }$$ $$\\text{ → NH₃(g) + H₂O(l)}$$

$$\\text{NH₃(g) + H₃O⁺(aq) }$$ $$\\text{ → NH₄⁺(aq) + H₂O(l)}$$

$$\\text{H₃O⁺(aq) + OH⁻(aq) }$$ $$\\text{ → 2 H₂O(l)}$$

**b)** Syre fra start: 50,0 mL · 0,1500 mol/L = 7,50 mmol. Til overs: 26,80 mL · 0,1000 mol/L = 2,68 mmol. Ammoniakk: 7,50 − 2,68 = **4,82 mmol**.

**c)** Det var 4,82 mmol NH₄NO₃. Masse: 4,82 mmol · 80,05 g/mol = 386 mg. Andel: 386 : 500 = **77 %** *(2 p)*. Hvert formel har *to* nitrogenatomer: 2 · 4,82 · 14,01 = 135 mg. 135 : 500 = **27,0 %** *(1 p)*.

**d)** Metylrødt *(1 p)*. Når syren er brukt opp, er det NH₄⁺ i løsningen. Den er en svak syre, så pH er under 7. Med fenolftalein ville basen også begynt å reagere med NH₄⁺ før fargen kom, og 26,80 mL ville blitt for mye *(1 p)*.

**e)** Mindre ammoniakk når fram, mer syre blir til overs, og svaret blir for *lavt* *(1 p)*. Hun kan kjøre en prøve med kjent mengde rent NH₄Cl og se om alt kommer fram *(1 p)*.

### Oppgave 7

**a)** ΔG° = −92 − 298 · (−0,199) = −92 + 59,3 = **−32,7 kJ** *(1 p)*. Negativ: Likevekten ligger på produktsiden ved 25 °C, men tallet sier ikke at det går fort *(1 p)*.

**b)** Fire gassmolekyler blir til to. Det blir færre måter å fordele energi og plass på.

**c)** T = ΔH° : ΔS° = 92 : 0,199 = **462 K**, altså 189 °C.

**d)** 450 °C er 723 K. ΔG° = −92 + 723 · 0,199 = +51,9 kJ *(1 p)*.

$$\\ln K = -\\dfrac{51\\,900}{8{,}31 \\cdot 723} = -8{,}64$$

K = **1,8 · 10⁻⁴** *(2 p)*. (ΔH° og ΔS° er målt ved 25 °C og endrer seg litt med temperaturen. Med måleverdier for 450 °C blir K omtrent 5 · 10⁻⁵, og det er den tabellen bygger på.)

**e)** Ved 200 bar gir 400 °C 36 % og 450 °C bare 25 % *(1 p)*. Men tabellen viser *likevekt*, og fabrikken rekker ikke alltid dit. Ved 400 °C går det saktere, og katalysatoren må være større *(1 p)*. Enda lavere trykk ville spart utstyr og energi, men gir bare 9 % ved 50 bar *(1 p)*. Ammoniakken kjøles ut, og resten av gassen sendes rundt igjen. Da blir nesten alt brukt til slutt, og 25 % per runde er godt nok *(1 p)*.`,
    `### Oppgave 8

**a)** C: 0,660 : 44,01 = 0,0150 mol, som er 0,180 g. H: 2 · 0,360 : 18,02 = 0,0400 mol, som er 0,0403 g. O: 0,300 − 0,180 − 0,0403 = 0,080 g = 0,0050 mol *(2 p)*. Forholdet er 3 : 8 : 1. **C₃H₈O** veier 60, og det passer med molekylionet *(1 p)*.

**b)** *IR:* O–H, ikke C=O. Altså en alkohol, ikke en eter. *MS:* Toppen ved 31 er CH₂OH⁺, som krever at OH sitter ytterst. *NMR:* Fire signaler med 3, 2, 2 og 1 H. Propan-2-ol ville gitt tre. *Forbrenning:* formelen. Z er **propan-1-ol**.

**c)** $\\dfrac{x^2}{(1-x)^2} = 4{,}0$ gir $\\dfrac{x}{1-x} = 2{,}0$ og *x* = **0,67 mol**.

**d)** $\\dfrac{x^2}{(1-x)(3-x)} = 4{,}0$ gir 3*x*² − 16*x* + 12 = 0 *(1 p)*. Løsningene er 0,90 og 4,4. Bare den første er mulig: **0,90 mol** *(1 p)*. Overskuddet flytter likevekten mot esteren.

**e)** Gasskromatografi: Er den ren, gir den én topp. IR uten det brede O–H-båndet er også et godt svar.

### Oppgave 9

**a)** Katode: Zn²⁺ + 2 e⁻ → Zn. Anode: 2 H₂O → O₂ + 4 H⁺ + 4 e⁻.

**b)** Q = 10 000 A · 86 400 s = 8,64 · 10⁸ C. n(e⁻) = 8950 mol, n(Zn) = 4480 mol, m = 293 kg *(2 p)*. 90 %: **263 kg** *(1 p)*.

**c)** 10 000 A · 3,3 V · 24 h = 792 kWh. 792 : 263 = **3,0 kWh per kg**.

**d)** E° sier hva som er *mulig*, altså hvem som helst vil ta elektronene. Farten avgjør hva som *skjer*. Når hydrogenet er tregt, vinner sinken kappløpet.

**e)** For eksempel: Det skal være tett og ha kontroll med pH, for surt vann løser metallhydroksider *(1 p)*. Deponiet blir mindre hvis malmen er rikere, hvis jernet felles i en form som kan selges, eller hvis mer sink kommer fra skrap *(1 p)*.

### Oppgave 10

**a)** Alle de aktive setene er opptatt. Mer laktose hjelper ikke.

**b)** Halv fart er 40 µmol/min. Uten H: **5 mmol/L**. Med H: omtrent **12–13 mmol/L**.

**c)** Konkurrerende *(1 p)*. Den største farten er den samme, for med mye laktose blir H fortrengt fra det aktive setet *(1 p)*.

**d)** En kurve som stiger, når en topp og så faller bratt *(1 p)*. Først går det fortere fordi flere molekyler har nok energi *(1 p)*. Så ødelegges de svake kreftene som holder formen. Enzymet denatureres, og det aktive setet er borte *(1 p)*.

### Hva poengene betyr

Det finnes ingen fast grense for hver karakter som gjelder alle år, og dette settet er ikke prøvd ut på noen klasse. Bruk poengene til å sammenligne deg med deg selv. Under halvparten: Gå tilbake til sammendragene, og øv på Øve- og Trygg-oppgavene. Mellom halvparten og fire femdeler: Finn de to oppgavene som gikk dårligst, og gjør kapitlene de hører til. Over fire femdeler: Øv på å drøfte og på å forklare for andre. Det er der de siste poengene ligger.`,
    { eks: "En elev svarte dette på oppgave 7e: «De velger 450 °C fordi reaksjonen går fortere da.» Hva mangler for full uttelling?", navn: "Ett av fire", los: ["**Det som står, er sant** og gir ett poeng: Farten øker med temperaturen.", "**Tall fra tabellen mangler.** Oppgaven ber om det: 25 % i stedet for 36 % ved 200 bar.", "**Den andre siden mangler.** *Drøft* betyr at ulempen skal med: Utbyttet blir lavere, og høyt trykk koster energi og tykke rør.", "**Tiltaket mangler:** Ammoniakken kjøles ut, og resten av gassen går en runde til.", "Tre setninger til hadde gitt tre poeng til. Les alltid oppgaveteksten en gang til når du tror du er ferdig."] }
  ], oppg: [
    { grad: 1, sp: "En strøm på 2,0 A går i 30 minutter gjennom en løsning med Cu²⁺. Hvor mange gram kobber dannes?", svar: "Q = 2,0 · 1800 = 3600 C. n(e⁻) = 0,0373 mol. n(Cu) = 0,0187 mol, m = 1,2 g." },
    { grad: 2, sp: "Finn pH i en buffer med 0,150 mol NH₃ og 0,250 mol NH₄⁺. pKₐ = 9,25.", svar: "9,25 + lg(0,150 : 0,250) = 9,25 − 0,22 = 9,03." },
    { grad: 3, sp: "I en væskekromatograf gir en standard på 20,0 mg/L arealet 34,0. En prøve som er fortynnet fem ganger, gir 51,0. Finn konsentrasjonen i den opprinnelige prøven. Hvilken antakelse bygger du på, og hvordan kan den kontrolleres?", svar: "51,0 : 34,0 · 20,0 = 30,0 mg/L, og fem ganger det er 150 mg/L. Antakelsen er at arealet er proporsjonalt med konsentrasjonen. Den kontrolleres med flere standarder, minst én over 30 mg/L." },
    { grad: 4, sp: "Paracetamol (151,16 g/mol) lages av 2,00 g 4-aminofenol (109,13 g/mol) og et overskudd av eddiksyreanhydrid. En gruppe får 2,30 g som smelter ved 162–167 °C. I tabellen står det 169–171 °C.\na) Finn utbyttet.\nb) Hva sier smeltepunktet om tallet i a?\nc) Hva bør de gjøre, og hva skjer da med utbyttet og renheten?", svar: "a) Høyst 2,00 : 109,13 · 151,16 = 2,77 g. Utbytte 83 %. b) Lavt og bredt: Stoffet er ikke rent eller ikke tørt, så noe av de 2,30 g er noe annet. c) Omkrystallisere og tørke. Utbyttet går ned, renheten opp, og smelteområdet blir smalere og høyere." },
    { grad: 5, sp: "To grupper måler K for den samme esterlikevekten ved samme temperatur. Den ene får 4,0 og den andre 2,1. Gi minst tre mulige forklaringer, si hvilken vei hver av dem drar, og foreslå hvordan de kan finne ut hvem som har rett.", svar: "For eksempel: Likevekt var ikke nådd (starter man fra syre og alkohol, blir K for lav), vann i reaktantene er ikke regnet med (K for lav), eller syrekatalysatoren er titrert med som om den var etansyre (K for lav). Prøv: Mål på nytt etter lengre tid, og start den ene fra ester og vann. Får begge retningene samme K, er det likevekten." }
  ] },
  { navn: "Med hendene og munnen", ferd: [], km: "KM6213 KM6221 KM6222", antall: 0, inn: [
    `På muntlig-praktisk eksamen får du en oppgave som du forbereder deg på, og så skal du vise og forklare kjemi for to voksne som *vil* at du skal få det til. Læreren din forteller hvordan forberedelsen foregår, og hva som er lov å bruke. Eksempelet her er laget for boka.

### Oppgaven

*Vis forskjellen på en buffer og rent vann, og forklar den. Knytt det til et sted der buffere betyr noe.*

På benken står etansyre, natriumetanoat, saltsyre og natronlut, alle 0,10 mol/L, og et pH-meter.

### Forberedelsen

Det beste man kan gjøre, er å regne ut *på forhånd* hva pH-meteret kommer til å vise. Da har du noe å sammenligne med, og sensor ser at du har forstått.`,
    { eks: "100 mL buffer lages av 50 mL av hver løsning. Hva blir pH før og etter at det tilsettes 5,0 mL 0,10 mol/L HCl? Hva skjer med 100 mL rent vann?", navn: "Spådommen", los: ["**Buffer før:** Like mye syre og base, 5,0 mmol av hver. pH = pKₐ = 4,76.", "**Etter:** 0,50 mmol H₃O⁺ gjør etanoat til etansyre. Base: 4,5 mmol. Syre: 5,5 mmol.", "$\\text{pH} = 4{,}76 + \\lg \\dfrac{4{,}5}{5{,}5} = 4{,}67$. Endringen er 0,09.", "**Vann:** 0,50 mmol i 105 mL er 4,8 · 10⁻³ mol/L. pH = 2,32. Endringen er nesten fem enheter.", "**Med NaOH i stedet:** 4,85 i bufferen og 11,68 i vannet."] },
    { gjor: `**På skolen med lærer.** Buffer mot vann.

1. Kalibrer pH-meteret i to bufferløsninger. Skyll elektroden mellom hver måling.
2. Lag 100 mL buffer av 50 mL etansyre og 50 mL natriumetanoat. Mål opp 100 mL vann i et likt glass.
3. Mål pH i begge. Tilsett 5,0 mL 0,10 mol/L HCl til begge. Rør, vent og mål.
4. Gjenta med nye løsninger og NaOH.

**Risiko:** Løsningene er tynne, men bruk briller. Søl tørkes med en gang. Etansyre lukter. **Avfall:** Blandes, så de nøytraliserer hverandre, og skylles ned etter lærerens beskjed.`, navn: "Buffer mot vann" },
    { tab: [["", "Regnet", "Målt"], ["buffer, før", "4,76", "4,70"], ["buffer + HCl", "4,67", "4,61"], ["vann, før", "7,00", "5,9"], ["vann + HCl", "2,32", "2,36"]], t: "Målingene i eksempelet. De er laget for boka." },
    { les: "Middels framlegg", tekst: `En buffer er en løsning som holder pH stabil. Vi blandet etansyre og natriumetanoat og målte 4,70. Så tilsatte vi saltsyre, og pH ble 4,61. I vannet gikk den mye mer ned, til 2,36. Det viser at bufferen virker. Buffere finnes for eksempel i blodet, og det er viktig fordi pH i blodet må være stabil.

*Sensor: Hvorfor viste vannet 5,9 og ikke 7?*

Det er sikkert en feilkilde. Kanskje pH-meteret var feil.` },
    { les: "Godt framlegg", tekst: `Før jeg begynner, vil jeg spå: Bufferen skal falle med 0,09 og vannet med nesten fem. Vi målte 0,09 og 3,5. Bufferen traff altså, og vannet traff på *slutten*, men ikke på starten. Det kommer jeg tilbake til.

Bufferen har fem millimol av hver. Når oksoniumionene kommer, tar etanoat dem opp og blir til etansyre. Vi fjerner altså en sterk syre og får en svak i stedet. Forholdet går fra 1 til 0,82, og fordi pH avhenger av *logaritmen* til forholdet, merkes det nesten ikke. Hadde vi tilsatt 50 mL, ville alt etanoatet vært brukt opp, og da var det slutt.

I blodet er det karbonsyre og hydrogenkarbonat som gjør jobben. Der kan kroppen i tillegg puste ut syren som CO₂. Det er en buffer med påfyll.

*Sensor: Hvorfor viste vannet 5,9 og ikke 7?*

Vannet har stått i lufta og løst litt CO₂, så det er svakt surt. Det trengs svært lite, for vann har ingenting å stå imot med. Det er egentlig det samme poenget en gang til. Vi kunne kokt vannet og kjølt det med lokk på for å sjekke.` },
    `Begge elevene gjorde det samme forsøket og fikk de samme tallene. Den første forteller *hva* som skjedde. Den andre sier hva som *burde* skje, forklarer hvorfor med ioner og logaritmer, vet når det slutter å virke, og bruker sensorens spørsmål til å vise mer.

### Når du ikke kan svaret

Det kommer til å skje. Sensor leter etter grensen for hva du kan, og da må noen spørsmål ligge bak den. Tenk høyt: «Jeg vet at … Da burde det bety at … Men jeg er usikker på …» Det er mye bedre enn stillhet, og langt bedre enn å late som.

### Fire feller

- **Å lære framlegget utenat.** Det første spørsmålet velter det. Lær rekkefølgen og tallene.
- **Å snakke med ryggen til.** Gjør forsøket så synlig at sensor ser skalaen.
- **Å hoppe over sikkerheten.** Si høyt hvorfor du har på briller, og hvor avfallet skal.
- **Å kalle alt en feilkilde.** Si hva, hvilken vei og omtrent hvor mye.`
  ], oppg: [
    { grad: 1, sp: "Hvilke tre ting gjør den gode eleven som den middels ikke gjør?", svar: "Spår resultatet på forhånd, forklarer på partikkelnivå og med tall, og sier når bufferen slutter å virke. Bruker også spørsmålet fra sensor til å forklare mer." },
    { grad: 2, sp: "Hvor mye 0,10 mol/L HCl må til før bufferen i eksempelet har mistet alt etanoatet?", svar: "Det er 5,0 mmol etanoat. 5,0 mmol : 0,10 mol/L = 50 mL." },
    { grad: 3, sp: "Regn ut pH hvis bufferen fortynnes til 1,0 L med vann før syren tilsettes. Regn også ut pH etter at 5,0 mL 0,10 mol/L HCl er tilsatt. Overrasker svaret deg?", svar: "Før: fortsatt 4,76, for forholdet er det samme. Etter: fortsatt 4,67, for det er *stoffmengdene* som teller. Bufferen tåler like mye syre til sammen, men i 1 L er syren mer spredt." },
    { grad: 4, sp: "Sensor spør: «Hva er forskjellen på at bufferen har riktig pH, og at den har stor kapasitet?» Skriv svaret slik du ville sagt det, på høyst 80 ord, og nevn et forsøk som viser det.", svar: "For eksempel: «pH bestemmes av forholdet mellom base og syre. Kapasiteten bestemmes av hvor mye det er av dem. En buffer med 0,01 mol/L av hver har samme pH som en med 0,1, men tåler bare en tidel så mye syre. Jeg kunne vist det ved å tilsette 5 mL syre til begge og måle.»" },
    { grad: 5, sp: "Lag din egen oppgave til muntlig-praktisk eksamen av et forsøk du har gjort. Skriv oppgaveteksten, en spådom med tall, risikovurderingen og fem spørsmål en sensor kunne stilt, fra lett til vanskelig. Skriv svar på de to vanskeligste.", svar: "Et godt opplegg har et forsøk som tar under ti minutter, et tall å spå, og minst ett spørsmål av typen «hva hvis». De vanskeligste spørsmålene handler gjerne om grenser: Når gjelder ikke modellen lenger?" }
  ] },
  { navn: "Det store spørsmålet", ferd: [], km: "KM6211 KM6214 KM6219", antall: 0, inn: [
    `Fraktbrevet er fullt. Ett spørsmål står igjen, og det er det vi begynte med: *Hva skal til for at et stoff som har mettet milliarder, kan lages uten å ødelegge klimaet?*

### Karbonet som ikke er der

Ammoniakk har ikke et eneste karbonatom. Likevel slapp ammoniakkfabrikkene ut 450 millioner tonn CO₂ i 2020, omtrent 2,4 kilo for hvert kilo. Nå kan du se hvor det kommer fra. Nitrogenet tas fra lufta. Det er **hydrogenet** som er problemet.

Nesten alt hydrogen til ammoniakk lages av naturgass og kull. Karbonet river oksygenet løs fra vann og blir selv til CO₂. Det er den samme jobben som koksen gjør i masovnen.`,
    { f: kilder(), t: "CO₂ fra selve reaksjonen. I tillegg kommer brensel til varme og trykk." },
    { eks: "Kontroller tallet for naturgass i figuren. Hvorfor er det virkelige snittet så mye høyere?", navn: "Én kilo for én kilo", los: ["**Hydrogen:** N₂ + 3 H₂ → 2 NH₃. Ett mol NH₃ trenger 1,5 mol H₂.", "**CO₂:** CH₄ + 2 H₂O → CO₂ + 4 H₂ gir ett mol CO₂ for hvert fjerde mol H₂. 1,5 : 4 = 0,375 mol CO₂.", "**Masse:** 0,375 · 44,01 = 16,5 g CO₂ for 17,03 g NH₃. Det er 0,97 kg per kg.", "**I virkeligheten** brennes det også gass for å holde ovnene varme og drive kompressorene. Og en stor del av verdens ammoniakk lages av kull, som gir dobbelt så mye."] },
    `### Rjukan hadde svaret

Det finnes en annen måte, og du har alt møtt den. Fra 1929 spaltet Hydro vann med strøm fra fossen, og hydrogenet gikk rett til ammoniakk. Ingen kull, ingen gass, ingen CO₂ fra reaksjonen. Det var ikke gjort for klimaet. Det var gjort fordi de hadde en foss og ikke kull.

I 1960-årene kom ammoniakk laget av olje og senere gass. Den var billigere, og fabrikkene kunne stå ved havna. Hydro flyttet det meste til Herøya. Det siste hydrogenanlegget på Rjukan ble stengt i 1989, etter seksti år. En metode som slapp ut nesten ingenting, ble lagt ned fordi en som slapp ut mye, kostet mindre. Ingen betalte for forskjellen.

Så svaret på spørsmålet er *ikke* en oppfinnelse vi venter på. Det kan gjøres. Det er gjort.

### Hva det koster

Hydrogenet til én tønne er 3,0 kg. Med 1,9 volt i cellene krever det 153 kWh. Lysbuen brukte 850. Det er altså mye bedre enn i 1928.

Men verden lager 185 millioner tonn ammoniakk i året, og hvert tonn trenger omtrent 9000 kWh bare til hydrogenet:

$$185 \\cdot 10^6 \\cdot 9{,}0\\ \\text{MWh} = 1{,}7 \\cdot 10^9\\ \\text{MWh} = 1700\\ \\text{TWh}$$

Norge produserte 162 TWh i 2025. Det trengs **ti ganger Norge**, og strømmen må være ny. Tar vi den fra noen andre, og de brenner kull i stedet, er vi like langt.

I 2024 åpnet et anlegg på Herøya på 24 megawatt. Det lager hydrogen av vann til 20 500 tonn ammoniakk i året. Resten av fabrikken, som er omtrent tjue ganger så stor, går fortsatt på gass. Planen om å bytte alt ble lagt på is samme år, fordi det var for dyrt. Et annet spor er å fange CO₂ fra gassen og lagre den under havbunnen. Et stort anlegg ved en ammoniakkfabrikk i Nederland, med lagring utenfor Vestlandet, kom i drift i 2026.

### Regnskapet for tønna

Men var det *alt*? I kapittel 7 så du at salpetersyrefabrikken slipper ut lystgass, N₂O. I kapittel 9 sa vi at litt av nitrogenet på jordet også blir til lystgass, og at vi skulle spare tallet. Her er det: Omtrent 1 % av nitrogenet i gjødsel blir til N₂O i jorda. Av 14 kg blir det 0,22 kg, som varmer like mye som 60 kg CO₂.`,
    { f: regnskap(), t: "Kilo CO₂-ekvivalenter for nitrogenet i én tønne, 1000 mol som kalsiumnitrat. Strøm og frakt er ikke med." },
    `Se godt på de fire stolpene. Katalysatoren mot lystgass, utviklet i Porsgrunn, fjernet mer enn det rent hydrogen ville gjort. Den gamle lysbuen er lavest, men bare fordi strømmen ikke er med. Skulle nitrogenet verden lager i dag, vært fanget på den måten, ville det krevd over 9000 TWh i året, mer enn femti ganger Norges kraftproduksjon. Og i den nederste stolpen er det grønne feltet størst. **Selv med perfekte fabrikker er det meste igjen, og det ligger på jordet.**

Tallet for jorda er usikkert. FNs klimapanel regner med 1 % i snitt, men 0,5 % der det er tørt og 1,6 % der det er vått.

### Den siste halvdelen

I 2005 ble det brukt omtrent 100 millioner tonn nitrogen i verdens jordbruk. I maten som ble spist, var det 17.`,
    { f: hundre(), t: "Av hundre nitrogenatomer endte sytten på en gaffel." },
    `I kapittel 10 regnet vi med at tønna *høyst* kunne gi protein til én person i fire år. Med 17 av 100 blir det 2,4 kg nitrogen, 15 kg protein og 248 dager. Resten ble til dyrefôr, rant ut i bekken, gikk opp i lufta eller ble kastet.

Her er det billigste tiltaket av alle. Hvert kilo gjødsel som ikke trengs, sparer hydrogen, strøm, salpetersyre og lystgass på en gang: riktig mengde til riktig tid, belgplanter som henter nitrogen selv, møkk som brukes og ikke bare spres, og mat som blir spist. Ikke noe av det er høyteknologi.`,
    { regel: `Et stoff som mettet milliarder, kan lages uten å ødelegge klimaet hvis

- hydrogenet lages uten karbon, eller karbonet fanges og lagres
- strømmen til det er ny og ren, og det er *mye* av den
- salpetersyrefabrikkene renser ut lystgassen
- langt mer av nitrogenet havner i maten og ikke i lufta og vannet

og hvis noen er villig til å betale for det.`, navn: "Svaret" },
    `De tre første er kjemi. Den fjerde er kjemi og jordbruk. Den siste linjen er politikk, og der gir ikke kjemien svar. Den kan bare si hva som følger av hvert valg.

### Begge sider

Omtrent halvparten av verdens mennesker får mat det ikke ville vært nok av uten dette stoffet. Den samme reaksjonen ga sprengstoff til to verdenskriger. Den forurenser fjorder og drikkevann. Det er ikke snakk om et godt eller et ondt stoff. Det er et stoff, og så er det det vi gjør med det.

Julie og Ravn var enige om nesten alt da de var ferdige, men ikke om dette: Var det *dumt* å legge ned Rjukan? Ravn mente ja. Julie sa at ingen i 1960-årene fikk regningen for CO₂, og at det er regningen det er noe galt med, ikke folkene. De ble sittende til læreren skulle låse.

Nitrogenet fra den siste tønna er ute et sted. Noe er i et jorde, noe er i havet, og det meste er etter hvert blitt til N₂ igjen, tilbake der Birkeland og Eyde hentet det. Trippelbindingen er like sterk som før. Det tar 945 kilojoule per mol å bryte den. Hvordan vi gjør det neste gang, er opp til dem som kan kjemi.`
  ], oppg: [
    { grad: 1, sp: "Forklar for en som ikke har kjemi, hvordan et stoff uten karbon kan gi utslipp av CO₂. Bruk høyst tre setninger.", svar: "For eksempel: «Ammoniakk lages av nitrogen og hydrogen. Hydrogenet får vi som regel ved å la naturgass eller kull reagere med vann, og da blir karbonet til CO₂. Selve ammoniakken er ren, men veien dit er det ikke.»" },
    { grad: 2, sp: "Anlegget på Herøya fra 2024 sparer 41 000 tonn CO₂ i året og gir 20 500 tonn ammoniakk.\na) Hvor mange kg CO₂ spares per kg NH₃?\nb) Sammenlign med tallet for naturgass i figuren.", svar: "a) 41 000 : 20 500 = 2,0 kg. b) Omtrent det dobbelte av 1,0. Forskjellen er brenselet som også slippes." },
    { grad: 3, sp: "Vis at nitrogenet i én tønne gir 60 kg CO₂-ekvivalenter fra jorda når 1 % av det blir til N₂O. Regn med 14,0 kg N og at N₂O varmer 273 ganger så mye som CO₂. Hva blir det med 1,6 %, som FNs klimapanel oppgir for vått klima?", svar: "0,14 kg N · 44,02 : 28,02 = 0,22 kg N₂O. 0,22 · 273 = 60 kg. Med 1,6 %: 96 kg." },
    { grad: 3, sp: "Hvor mange tonn vann trengs til å lage 1,0 tonn ammoniakk med elektrolyse? Er vannet et problem?", svar: "1,0 tonn NH₃ = 58 700 mol, som krever 88 100 mol H₂ og like mye H₂O: 1,59 tonn. Det er lite sammenlignet med vannet plantene trenger, men vannet må være rent, og i tørre strøk kan det likevel telle." },
    { grad: 4, sp: "Et land har 10 TWh ny vindkraft og kan bruke den til én av tre ting:\n(1) hydrogen til ammoniakk (9,0 MWh og 2,4 tonn CO₂ spart per tonn),\n(2) erstatte kullkraft (1,0 tonn CO₂ per MWh), eller\n(3) erstatte gasskraft (0,43 tonn per MWh).\nRegn ut hva som sparer mest. Når kan (1) likevel være riktig?", svar: "(1) 10 · 10⁶ : 9,0 · 2,4 = 2,7 millioner tonn. (2) 10 millioner tonn. (3) 4,3 millioner tonn. Så lenge det finnes kullkraft å erstatte, gir (2) mest. (1) kan være riktig når kull og gass alt er borte fra strømnettet, når kraften er langt fra folk, når det blåser mer enn nettet kan ta, eller for å lære å bygge anleggene billigere." },
    { grad: 5, sp: "Var det dumt å legge ned elektrolysen på Rjukan? Skriv en tekst på 200–300 ord. Bruk minst tre tall fra kapitlet, få med hva folk visste den gangen, og avslutt med din egen begrunnede mening og ett forbehold.", svar: "Teksten skal ha tall for energi og utslipp (for eksempel 153 kWh og 41 kg CO₂ per tønne nitrogen), skille mellom hva som var kjent i 1960-årene og hva vi vet nå, og ta med hva kraften ble brukt til i stedet. Begge konklusjoner kan gi full uttelling. Det som trekker ned, er å dømme fortiden uten å si hva alternativet ville kostet, eller å unnlate å mene noe." }
  ] }
  ],
  sam: [
    "Eksamen våren 2027: del 1 to timer uten hjelpemidler, del 2 tre timer med notater og enkel kalkulator. Alt på papir. Sjekk udir.no.",
    "Vis veien, bruk enheter, og regn videre med en antakelse hvis du står fast.",
    "På muntlig-praktisk: Spå resultatet først, forklar det etterpå.",
    "Ammoniakkens CO₂ kommer fra **hydrogenet**. Med elektrolyse forsvinner det, og Rjukan gjorde det i seksti år.",
    "All verdens ammoniakk med elektrolyse krever ca. 1700 TWh, ti ganger Norges kraftproduksjon.",
    "Når fabrikkene er rene, ligger det meste av klimaregnskapet igjen på jordet."
  ], samf: svarkort() }
]];
}
