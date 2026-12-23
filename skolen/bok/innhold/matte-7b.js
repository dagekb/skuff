/* Matte 7, kapittel 2: Regnerekkefølge og uttrykk. Tegnesakene kommer fra matte-7.js. */
{
const { rens, fr, bl, M, O, LOGG, TX, TK, G, R, P, C, L, D, svg, maal, MESS, MESSM, BLEKK, PAPIR, linjedia } = BOKER["matte-7"].h;
// Rutekvadrat med n ruter i siden
const kvadrat = (x, y, n, s, f) => { let u = ""; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) u += R(x + i * s, y + j * s, s, s, f, { o: .45, w: 1.5 }); return u + R(x, y, n * s, n * s, "none", { w: 2.6 }); };
// Regnestykke som pakker: biter = [[tekst, svar, farge] eller "+"]
const pakker = (biter, { s = 24, alt = "Regnestykke delt i pakker" } = {}) => { let x = 8, u = ""; biter.forEach(b => { if (typeof b === "string") { u += F.tx(x + 14, 42, b, { s, f: "ink" }); x += 28; return; } const w = b[0].length * s * .56 + 26; u += R(x, 14, w, 42, b[2] || "bla", { o: .2, r: 9, w: 2 }) + F.tx(x + w / 2, 43, b[0], { s }) + (b[1] ? L(x + w / 2, 60, x + w / 2, 78, { f: b[2] || "bla", b: 2.6, pil: true }) + F.tx(x + w / 2, 102, b[1], { s, f: b[2] || "bla" }) : ""); x += w + 4; }); return svg(x + 6, 112, u, alt, Math.min(560, x + 6)); };
BOKER["matte-7"].mer = [...(BOKER["matte-7"].mer || []), () => rens([
{ navn: "Regne\u00adrekkefølge og uttrykk",
  f: svg(640, 270, `<rect width="640" height="270" rx="12" fill="#6b4426"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M${i * 80} 0V270" stroke="#4d2f19" stroke-width="3"/>` + `<path d="M${i * 80 + 24} ${30 + i % 3 * 40}q10 60 -2 150" stroke="#5b391f" stroke-width="2" fill="none"/>`).join("") + R(128, 40, 384, 104, MESS, { k: BLEKK, w: 3, r: 8 }) + [[142, 54], [498, 54], [142, 130], [498, 130]].map(q => C(...q, 5, MESSM, { k: BLEKK, w: 1.6 })).join("") + F.tx(320, 80, "KODEN ER", { s: 17, f: BLEKK, v: 800 }) + F.tx(320, 118, "5² · 40 + 3 · (300 − 8)", { s: 28, f: BLEKK, v: 800 }) + R(222, 170, 196, 70, "#b9c2cf", { k: BLEKK, w: 3, r: 10 }) + [0, 1, 2, 3].map(i => R(236 + i * 43, 180, 38, 50, "#fffdf5", { k: BLEKK, w: 2.2, r: 5 }) + F.tx(255 + i * 43, 215, "0", { s: 28, f: BLEKK })).join("") + `<path d="M432 205h40v-20a20 20 0 0 0 -40 0z" fill="none" stroke="${BLEKK}" stroke-width="0"/>`, "Døra til urverket: et messingskilt med regnestykket fem i andre ganger 40 pluss 3 ganger parentes 300 minus 8, og en kodelås med fire siffer", 640),
  laer: ["Skrive og regne ut potenser, kvadrattall og tierpotenser", "Bruke riktig rekkefølge når et regnestykke har mange deler", "Skrive en tekst om til ett regneuttrykk, og omvendt", "Lage, forenkle og bruke uttrykk med bokstaver"],
  inn: [
`Hundre og tolv trappetrinn over torget stopper de foran en tung dør. Bak den tikker det. På døra henger et messingskilt og en lås med fire siffer.

– Den satte vaktmesteren opp, sier Ragnhild. – Han var lei av folk som ville inn og «bare se litt». Han sa at den som kan regne, kan passe på et urverk også.

Vetle er i gang før hun er ferdig med å snakke. Han taster inn ett tall om gangen, bortover fra venstre, og får 292 876.

– Det er seks siffer, sier Birk.

– Da er låsen feil!

– Eller du, sier Eira.

Prøv selv før du leser videre. Klarer du å finne fire siffer som passer? Vi kommer tilbake til skiltet i 2B.`
  ],
  del: [
  { navn: "Potenser", ferd: ["m7-potens"], km: "KM13287", antall: 1,
    inn: [
`Det første tegnet på skiltet er $5^2$. Det lille tallet oppe til høyre sier hvor **mange ganger** 5 skal være faktor:

$5^2 = 5 \\cdot 5 = 25$

Dette kalles en **potens**. Det store tallet er **grunntallet**, og det lille er **eksponenten**. Vi leser $5^2$ som «fem i andre». $5^3$ er «fem i tredje», og det er 5 · 5 · 5 = 125.`,
      { f: svg(420, 120, F.tx(110, 84, "5", { s: 64, f: "bla" }) + F.tx(143, 52, "3", { s: 36, f: "rod" }) + TX(20, 108, "grunntall: tallet vi ganger", { a: "start", f: "bla", v: 700 }) + TX(166, 34, "eksponent: hvor mange", { a: "start", f: "rod", v: 700 }) + TX(166, 53, "ganger det er med", { a: "start", f: "rod", v: 700 }) + F.tx(262, 84, "= 5 · 5 · 5", { s: 26 }), "Fem i tredje. Fem er grunntallet og tre er eksponenten. Det er fem ganger fem ganger fem", 440) },
`Hvorfor trenger vi en egen skrivemåte? Av samme grunn som vi har gange. 5 + 5 + 5 + 5 er tungvint, så vi skriver 4 · 5. Når det samme tallet **ganges** med seg selv mange ganger, er potenser den korte skrivemåten.

### Kvadrattall

$5^2$ kalles også «fem kvadrat», for det er arealet av et kvadrat med side 5. Tallene 1, 4, 9, 16, 25 … kalles **kvadrattall**. Lær dem utenat til 100. Du får bruk for dem hele tida på ungdomsskolen.`,
      { f: svg(500, 128, [[1, "gul"], [2, "gronn"], [3, "bla"], [4, "lilla"], [5, "rod"]].map(([n, f], i) => { const x = [14, 60, 128, 220, 336][i]; return kvadrat(x, 100 - n * 18, n, 18, f) + TX(x + n * 9, 120, `${n}² = ${n * n}`, { s: 15, v: 700 }); }).join(""), "Kvadrater med sidene 1, 2, 3, 4 og 5, delt i ruter. De har 1, 4, 9, 16 og 25 ruter", 520), t: "Hvor mange ruter må du legge til for å komme fra ett kvadrat til det neste? Se etter et mønster." },
      { tab: [["$6^2$", "$7^2$", "$8^2$", "$9^2$", "$10^2$"], ["36", "49", "64", "81", "100"]] },
      { eks: "Regn ut.\n\na) $2^5$\n\nb) $3^4$\n\nc) $(-2)^3$", los: ["a) 2 · 2 · 2 · 2 · 2. Ta ett steg om gangen: 4, 8, 16, **32**.", "b) 3 · 3 = 9, og 9 · 9 = **81**. Vi delte de fire treerne i to like grupper.", "c) (−2) · (−2) · (−2) = 4 · (−2) = **−8**. Tre minustegn gir minus."] },
      { feil: "«$2^5$ er 10.»", rett: "10 er 2 · 5, altså fem toere som legges **sammen**. $2^5$ er fem toere som **ganges**: 32." },
`### Tierpotenser

Med grunntall 10 er potensene ekstra greie: Eksponenten sier hvor mange nuller det er bak ettallet.`,
      { tab: [["Potens", "Tall", "Navn"], ["$10^2$", "100", "hundre"], ["$10^3$", "1000", "tusen"], ["$10^6$", "1 000 000", "en million"], ["$10^9$", "1 000 000 000", "en milliard"]] },
      { eks: "Pendelen i tårnet slår ett slag i sekundet. Hvor mange slag blir det i døgnet?", los: ["Det er 60 sekunder i et minutt og 60 minutter i en time: $60^2 = 3600$ slag i timen.", "Det er 24 timer i et døgn: 3600 · 24 = **86 400 slag**.", "Skriv tallet i loggboka. Hvis uret er i orden, må pendelen slå 86 400 slag hvert døgn."] },
`### Potenser vokser fort

Et ark er omtrent 0,1 mm tykt. Bretter du det på midten, blir det to lag. Bretter du en gang til, blir det fire. For hver bretting ganges antall lag med 2. Etter ti brettinger er det $2^{10}$ = 1024 lag, og da er bunken 1024 · 0,1 mm = 102,4 mm. Det er litt over 10 cm.`,
      { f: svg(520, 190, [0, 1, 2, 3, 4, 5, 6].map(n => { const h = 2 ** n * 2.1, x = 30 + n * 70; return R(x, 156 - h, 46, h, "oransje", { o: .7, w: 1.8 }) + TX(x + 23, 148 - h, `${2 ** n}`, { v: 700 }) + TX(x + 23, 180, String(n), { s: 15, v: 700 }); }).join("") + L(16, 157, 510, 157, { b: 2.4 }), "Søyler som viser antall lag papir etter 0 til 6 brettinger: 1, 2, 4, 8, 16, 32 og 64", 520), t: "Antall lag etter 0, 1, 2 … 6 brettinger. Hver søyle er dobbelt så høy som den forrige." },
      { gjor: "Ta et A4-ark og brett det på midten så mange ganger du klarer. Hvor langt kom du? Prøv med en avis, og med et matpapir. Hvorfor blir det så fort umulig, selv om papiret er tynt?", navn: "Brett et ark" }
    ],
    oppg: [
      O(1, "Skriv som potens.\na) 4 · 4 · 4\nb) 7 · 7\nc) 2 · 2 · 2 · 2 · 2 · 2", "a) $4^3$   b) $7^2$   c) $2^6$"),
      O(1, "Regn ut.\na) $8^2$\nb) $2^3$\nc) $10^4$\nd) $1^7$", "a) 64   b) 8   c) 10 000   d) 1"),
      O(2, "Hvilket tall er størst?\na) $2^3$ eller $3^2$\nb) $2^4$ eller $4^2$\nc) $10^2$ eller $2^{10}$", "a) $3^2$ = 9 er størst, for $2^3$ = 8.   b) De er like. Begge er 16.   c) $2^{10}$ = 1024 er størst."),
      O(2, "Skriv tallet som en tierpotens.\na) 1000\nb) 100 000\nc) ti millioner", "a) $10^3$   b) $10^5$   c) $10^7$"),
      O(3, "Hvilket tall mangler?\na) $☐^2 = 81$\nb) $2^☐ = 64$\nc) $☐^3 = 27$", "a) 9 (−9 passer også)   b) 6   c) 3"),
      O(3, "a) Hvor mange ruter må du legge til for å gå fra $5^2$ til $6^2$?\nb) Og fra $6^2$ til $7^2$?\nc) Uten å regne ut kvadrattallene: Hvor mye større er $21^2$ enn $20^2$?", "a) 11   b) 13   c) 41. Du legger til én rad med 20, én kolonne med 20 og én rute i hjørnet: 20 + 20 + 1."),
      O(4, "Et rykte sprer seg i Ullersund. Den første dagen vet 3 personer det. Hver dag etterpå blir det tre ganger så mange.\na) Skriv antallet den femte dagen som en potens, og regn det ut.\nb) Ullersund har 2000 innbyggere. Hvilken dag har alle hørt det, hvis det fortsetter slik?", "a) $3^5$ = 243 personer.   b) Dag 7: $3^6$ = 729 er for lite, og $3^7$ = 2187 er mer enn 2000."),
      O(4, "Regn ut, og se etter et mønster.\na) $(-1)^2$, $(-1)^3$ og $(-1)^4$\nb) Hva er $(-1)^{100}$?\nc) Er $(-3)^4$ positivt eller negativt? Regn det ut.", "a) 1, −1 og 1   b) 1, for eksponenten er et partall.   c) Positivt: 81."),
      O(5, "Et ark er 0,1 mm tykt. Tenk deg at du kan brette det på midten så mange ganger du vil.\na) Hvor tykt blir det etter 14 brettinger? Svar i meter.\nb) Tårnet i Ullersund er 32 m høyt. Hvor mange brettinger må til før bunken er høyere enn tårnet?", "a) $2^{14}$ = 16 384 lag, og 16 384 · 0,1 mm = 1638,4 mm ≈ 1,64 m.   b) 19 brettinger. For hver bretting blir det dobbelt så høyt: 15 gir 3,3 m, 16 gir 6,6 m, 17 gir 13,1 m, 18 gir 26,2 m og 19 gir 52,4 m.")
    ] },

  { navn: "Hva skal regnes først?", ferd: ["m7-rekkefolge"], km: "KM13287", antall: 1,
    inn: [
`Tilbake til skiltet: $5^2 \\cdot 40 + 3 \\cdot (300 - 8)$. Vetle regnet alt fra venstre mot høyre, slik man leser. Hva er galt med det?

Se på et enklere stykke. Du kjøper en bolle til 25 kr og tre kakao til 20 kr hver. Hva koster det? 25 + 3 · 20. Regner du fra venstre, får du 28 · 20 = 560 kr. Det er en dyr kakao!

### Gange er en pakke med pluss

3 · 20 er en kort skrivemåte for 20 + 20 + 20. Da er hele stykket egentlig

25 + 20 + 20 + 20 = 85 kr

Treeren hører sammen med 20 og ikke med 25. Derfor må pakken 3 · 20 åpnes **før** vi legger sammen. Det samme gjelder potenser: $5^2$ er en pakke med gange, så den må åpnes enda før. Rekkefølgen er altså ikke tilfeldig. Den som er mest «pakket sammen», åpnes først.

Og hvis vi ønsker en annen rekkefølge? Da setter vi **parentes**. (25 + 3) · 20 betyr at 25 + 3 hører sammen, for eksempel 28 personer som betaler 20 kr hver.`,
      { regel: "1. **Parenteser** først. Regn det som står inni.\n2. Så **potenser**.\n3. Så **gange og dele**, fra venstre mot høyre.\n4. Til slutt **pluss og minus**, fra venstre mot høyre.", navn: "Regnerekkefølgen" },
      { eks: "Hva er koden til låsen? $5^2 \\cdot 40 + 3 \\cdot (300 - 8)$", f: pakker([["5² · 40", "1000", "bla"], "+", ["3 · (300 − 8)", "876", "rod"]]), los: ["Parentesen: 300 − 8 = 292.", "Potensen: $5^2$ = 25.", "Gange: 25 · 40 = 1000 og 3 · 292 = 876.", "Pluss: 1000 + 876 = **1876**. Klikk! Låsen går opp.", "Koden er året tårnet ble bygd. Den burde de ha gjettet."] },
`Sett gjerne en strek under hver pakke før du begynner. Plussene og minusene som står utenfor parenteser, deler stykket i **ledd**. Du kan regne ut ett ledd om gangen, og så legge sammen til slutt.`,
      { eks: "Regn ut 60 − 24 : 4 · 3.", los: ["Det er to ledd: 60 og 24 : 4 · 3.", "Gange og dele er likeverdige, så vi tar dem fra **venstre**: 24 : 4 = 6, og 6 · 3 = 18.", "60 − 18 = **42**."] },
      { eks: "Regn ut $\\frac{7 + 5}{3} - 2^3$.", los: ["Brøkstreken virker som en parentes. Alt over streken hører sammen: 7 + 5 = 12.", "12 : 3 = 4, og $2^3$ = 8.", "4 − 8 = **−4**."] },
      { feil: "«20 − 8 + 5 = 7, for vi skal legge sammen før vi trekker fra.»", rett: "Pluss og minus er **likeverdige**. Vi regner fra venstre: 20 − 8 = 12, og 12 + 5 = **17**. Minustegnet gjelder bare 8-tallet, ikke 13." },
`### Kalkulatorer er ikke like

Tast 25 + 3 · 20 = på en enkel lommekalkulator, og du kan få 560. Den regner ut med en gang du trykker på neste tegn. En mobil eller et dataprogram venter til hele stykket er skrevet og bruker reglene. Prøv din egen med et stykke du kan svaret på, før du stoler på den.`,
      { tenk: "Sett inn parenteser slik at svaret blir riktig: 6 + 4 · 5 − 2 = 18. Finnes det flere måter?", svar: "6 + 4 · (5 − 2) = 6 + 12 = 18. Andre plasseringer gir andre svar, for eksempel (6 + 4) · 5 − 2 = 48 og (6 + 4) · (5 − 2) = 30." },
      { gjor: "**Fire firere.** Lag alle tallene fra 0 til 9 med nøyaktig fire firere. Du kan bruke +, −, ·, : og parenteser. For eksempel er 4 : 4 + 4 − 4 = 1. Hvem får flest på ti minutter? Alle må kontrollere hverandres rekkefølge.", navn: "Spill" }
    ],
    oppg: [
      O(1, "Regn ut.\na) 4 + 3 · 6\nb) 20 − 12 : 4\nc) (4 + 3) · 6\nd) 18 : (9 − 3)", "a) 22   b) 17   c) 42   d) 3"),
      O(1, "Hva skal regnes ut først? Skriv bare den biten.\na) 8 + 2 · 5\nb) 3 · (9 − 4)\nc) $10 + 6 \\cdot 2^2$\nd) 12 : 3 · 2", "a) 2 · 5   b) 9 − 4   c) $2^2$   d) 12 : 3"),
      O(2, "Regn ut.\na) $3 \\cdot 5^2$\nb) $(3 \\cdot 5)^2$\nc) $50 - 2 \\cdot 4^2$\nd) 9 − 3 + 2 · 6", "a) 3 · 25 = 75   b) $15^2$ = 225   c) 50 − 32 = 18   d) 9 − 3 + 12 = 18"),
      O(3, "Regn ut.\na) $\\frac{20 + 16}{4 + 2}$\nb) 48 : 6 : 2\nc) 100 − (15 + 5 · 7)\nd) −4 + 2 · (3 − 8)", "a) 36 : 6 = 6   b) 8 : 2 = 4   c) 100 − 50 = 50   d) −4 + 2 · (−5) = −14"),
      O(3, "Sett inn parenteser slik at det blir riktig.\na) 12 − 2 · 3 = 30\nb) 24 : 2 + 4 = 4\nc) 5 + 3 · 7 − 4 = 14", "a) (12 − 2) · 3 = 30   b) 24 : (2 + 4) = 4   c) 5 + 3 · (7 − 4) = 14"),
      O(3, "Tre elever regner ut 30 − 6 · 2 + 8. Aylin får 26, Jonas får 56 og Ingrid får 10. Hvem har rett, og hva har de to andre gjort?", "Aylin har rett: 30 − 12 + 8 = 26. Jonas regnet fra venstre: 24 · 2 + 8 = 56. Ingrid la sammen 12 og 8 først: 30 − 20 = 10."),
      O(4, "Vaktmesterens reservelås i kjelleren har skiltet $4 \\cdot (2 + 3)^2 + 10^3 : 2 - 7^2$. Hva er koden? Den har tre siffer.", "4 · 25 + 1000 : 2 − 49 = 100 + 500 − 49 = 551"),
      O(4, "Bruk tallene 2, 3, 5 og 10 én gang hver, og +, −, ·, : og parenteser.\na) Lag 100.\nb) Lag et tall så nær 0 som mulig, uten å få 0.\nc) Hva er det største tallet du får til?", "Flere løsninger. For eksempel:\na) (2 + 3 + 5) · 10 = 100\nb) (3 − 2) : (5 · 10) = 0,02. Enda nærmere er 2 : (3 · 5 · 10) ≈ 0,013.\nc) 2 · 3 · 5 · 10 = 300"),
      O(5, "Skiltet på døra gir 1876. Lag ditt eget skilt som gir året du er født. Det skal ha minst én potens, én parentes og to gangetegn. La noen andre kontrollere det.", "Kontroller med regnerekkefølgen, eller med en kalkulator som følger den. For 2014 kan det for eksempel stå $2 \\cdot 10^3 + 2 \\cdot (3 + 4)$.", { linjer: 3 }),
      O(5, "Er det sant alltid, noen ganger eller aldri? Vis med eksempler.\na) $(a + b)^2 = a^2 + b^2$\nb) a − b = b − a\nc) a · b + a · c = a · (b + c)", "a) Noen ganger. Med 1 og 2 blir det 9 og 5, men hvis ett av tallene er 0, stemmer det.\nb) Noen ganger. Det stemmer bare når a og b er like.\nc) Alltid. For eksempel er 2 · 3 + 2 · 4 = 14 og 2 · 7 = 14.")
    ] },

  { navn: "Fra tekst til regneuttrykk", ferd: ["m7-regneuttrykk"], km: "KM13287", antall: 1,
    inn: [
`Bak døra står urverket: et jernstativ så stort som en sofa, fullt av messinghjul som knapt ser ut til å bevege seg. Under det svinger pendelen fram og tilbake. *Tikk. Takk.*

Ragnhild gir dem hver sin arbeidsjakke og hver sin hodelykt. – Jakka koster 249 kr og lykta 89 kr, sier hun til Terje fra kommunen. – Fire av hver. Og så har vi et tilgodebeløp på 150 kr i butikken.

Terje vil ha det på **én linje**, så han kan se hva pengene går til.

### Ett uttrykk forteller hele historien

Vi kan regne i mange små steg. Men i et **regneuttrykk** står hele utregningen samlet, og andre kan se hvordan vi har tenkt:

4 · (249 + 89) − 150`,
      { f: pakker([["4", "antall", "lilla"], "·", ["(249 + 89)", "én av hver", "bla"], "−", ["150", "til gode", "rod"]], { s: 22, alt: "Fire ganger parentes 249 pluss 89, minus 150. Fire er antallet, parentesen er én av hver, og 150 er tilgodebeløpet" }), t: "Hver del av uttrykket betyr noe. Klarer du ikke å si hva en del betyr, må du se på det en gang til." },
`Parentesen er **én pakke med jakke og lykt**. Det er fire slike pakker. Til slutt trekker vi fra det de har til gode. Svaret blir 4 · 338 − 150 = 1352 − 150 = 1202 kr.

Kunne vi skrevet det uten parentes? Ja: 4 · 249 + 4 · 89 − 150. Da regner vi alle jakkene for seg og alle lyktene for seg. Svaret blir det samme.

### Slik gjør du det

1. Finn ut hva som kommer **flere ganger**, og hva som kommer **én gang**.
2. Det som hører sammen og skal ganges eller deles **samlet**, setter du i parentes.
3. Skriv tallene i den rekkefølgen ting skjer, og kontroller med regnerekkefølgen.`,
      { tab: [["Ord i teksten", "Ofte betyr det", "Eksempel"], ["hver, per, om gangen", "gange", "6 poser à 12 kr: 6 · 12"], ["fordeles likt, deles på", "dele", "90 kr på 3: 90 : 3"], ["til sammen, i alt", "pluss", "12 + 15"], ["igjen, rabatt, forskjell", "minus", "200 − 45"]], t: "Pass på: Ordene er hint, ikke regler. Les hele teksten før du bestemmer deg." },
      { eks: "Fem venner drar på kino. Billetten koster 130 kr. De kjøper én stor popkorn til 85 kr og deler alt likt. Hva skal hver betale? Skriv ett uttrykk.", los: ["Billettene kommer fem ganger, popkornet én gang: 5 · 130 + 85.", "Alt dette skal deles på 5, så det må i parentes: (5 · 130 + 85) : 5.", "(650 + 85) : 5 = 735 : 5 = **147 kr**.", "Vi kunne også skrevet 130 + 85 : 5. Hver betaler sin egen billett og en femdel av popkornet."] },
      { eks: "Lag en fortelling til uttrykket 500 − 3 · (45 + 20).", los: ["Parentesen er to ting som hører sammen, og de kommer tre ganger. 500 er det vi starter med.", "For eksempel: Nadia har 500 kr. Hun kjøper smoothie til 45 kr og en bolle til 20 kr, til seg selv og to venner. Hvor mye har hun igjen?", "500 − 3 · 65 = 500 − 195 = **305 kr**."] },
      { feil: "«Åtte poster til 12 kr og én plakat til 60 kr. Det blir 8 · 12 + 60 · 8.»", rett: "Bare postene kommer åtte ganger. Plakaten kommer én gang: 8 · 12 + 60 = **156 kr**. Spør alltid: Hvor mange er det av hver?" },
      { snakk: "Terje skriver 4 · 249 + 89 − 150 på fakturaen. Hvor mye mener han at de skal betale? Hvilken feil har han gjort, og hvem taper på den?" }
    ],
    oppg: [
      O(1, "Skriv som regneuttrykk, og regn ut.\na) Tre brus til 28 kr og en is til 35 kr.\nb) 100 kr delt på fire, og så 5 kr til.\nc) To pakker med 6 egg, og så knuser 1.", "a) 3 · 28 + 35 = 119 kr   b) 100 : 4 + 5 = 30 kr   c) 2 · 6 − 1 = 11 egg"),
      O(2, "Hvilket uttrykk passer til teksten? «Fire elever får to blyanter og ett viskelær hver.»\na) 4 + 2 + 1\nb) 4 · 2 + 1\nc) 4 · (2 + 1)", "c) 4 · (2 + 1) = 12 ting. I b får bare én elev viskelær."),
      O(2, "Skriv ett regneuttrykk. En gruppe på 26 skal opp i tårnet. Det er plass til 6 om gangen. Fire av dem har høydeskrekk og blir nede. Hvor mange turer blir det?", "(26 − 4) : 6 = 22 : 6 = 3,66 … Det må bli 4 turer."),
      O(3, "Trappa i tårnet har 112 trinn. Hvert trinn er 19 cm høyt. Dørstokken inn til trappa ligger 60 cm over bakken. Skriv ett uttrykk for hvor høyt oppe døra til urverket er, og regn ut i meter.", "(60 + 112 · 19) : 100 = (60 + 2128) : 100 = 2188 : 100 = 21,88 m. Du kan også skrive 0,60 + 112 · 0,19."),
      O(3, "Lag en fortelling som passer til uttrykket.\na) 6 · 15 − 20\nb) (6 + 15) · 2\nc) 200 : (3 + 2)", "Flere svar. For eksempel:\na) Seks klistremerker til 15 kr, med 20 kr i rabatt.\nb) Du får 6 poeng i dag og 15 i morgen, og så dobles de.\nc) 200 kr deles likt mellom 3 jenter og 2 gutter."),
      O(4, "En klasse med 24 elever skal til byen. Bussen koster 3200 kr for hele klassen, og inngangen til museet er 65 kr per elev. Klassekassa betaler 1400 kr.\na) Skriv ett uttrykk for hva hver elev må betale.\nb) Regn ut.", "a) (3200 + 24 · 65 − 1400) : 24, eller (3200 − 1400) : 24 + 65   b) 3360 : 24 = 140 kr"),
      O(4, "Skriv uttrykket på en annen måte som gir samme svar, uten å regne ut først.\na) 7 · 98\nb) 5 · 23 + 5 · 17\nc) 12 · (50 + 4)", "a) 7 · 100 − 7 · 2 = 686   b) 5 · (23 + 17) = 200   c) 12 · 50 + 12 · 4 = 648. Andre svar kan også være riktige."),
      O(5, "Birk skal male fire like vegger i vaktrommet. Hver vegg er 5 m lang og 3 m høy. I én av veggene er det en dør på 2 m², og i to av dem er det et vindu på 1 m². Én liter maling dekker 8 m², og han maler to strøk.\na) Skriv ett uttrykk for hvor mange liter han trenger.\nb) Malingen selges i spann på 3 liter. Hvor mange spann må han kjøpe?", "a) 2 · (4 · 5 · 3 − 2 − 2 · 1) : 8 = 2 · 56 : 8 = 14 liter   b) 14 : 3 = 4,66 …, så han må kjøpe 5 spann.")
    ] },

  { navn: "Uttrykk med bokstaver", ferd: ["m7-uttrykk"], km: "KM13287", antall: 1,
    inn: [
`Til innsamlingen vil Vetle lage merker med bilde av tårnet. Trykkeriet tar 8 kr per merke og 150 kr i frakt, samme hvor mange de bestiller. Hva koster det?

– Det kommer an på hvor mange, sier Nadia.

Akkurat. Da skriver vi en bokstav for det vi ikke vet ennå. La n være **antall merker**. Prisen er

$8n + 150$

Dette er et **algebraisk uttrykk**, eller bare et uttrykk. Bokstaven kalles en **variabel**, for tallet den står for, kan variere. Vi skriver 8n og mener 8 · n. Gangetegnet foran en bokstav pleier vi å sløyfe.

Nå har vi ikke regnet ut én pris. Vi har regnet ut **alle** på en gang.`,
      { tab: [["Antall merker, n", "Utregning", "Pris"], ["10", "8 · 10 + 150", "230 kr"], ["50", "8 · 50 + 150", "550 kr"], ["200", "8 · 200 + 150", "1750 kr"]], t: "Vi setter inn et tall for n og regner ut." },
`### Trekke sammen

Noen ganger kan et uttrykk gjøres kortere. 3x + 2x er tre x-er og to x-er til. Det er fem x-er: 5x. Men 3x + 2 kan ikke trekkes sammen. Vi vet jo ikke hva x er, så vi kan ikke blande x-er med enere. Det blir som å si at tre esker og to løse epler er fem esker.`,
      { f: svg(560, 118, [0, 1, 2].map(i => R(10 + i * 56, 20, 50, 40, "bla", { o: .4, r: 5 }) + F.tx(35 + i * 56, 48, "x", { s: 22 })).join("") + [0, 1].map(i => R(178 + i * 56, 20, 50, 40, "bla", { o: .4, r: 5 }) + F.tx(203 + i * 56, 48, "x", { s: 22 })).join("") + TX(146, 88, "3x + 2x = 5x", { s: 18, v: 800 }) + [0, 1, 2].map(i => R(320 + i * 56, 20, 50, 40, "bla", { o: .4, r: 5 }) + F.tx(345 + i * 56, 48, "x", { s: 22 })).join("") + [0, 1].map(i => C(504 + i * 30, 46, 12, "rod", { o: .7 })).join("") + TX(440, 88, "3x + 2 er så kort det blir", { s: 18, v: 800 }), "Til venstre fem esker merket x. Til høyre tre esker merket x og to løse epler", 580) },
      { eks: "Trekk sammen.\n\na) 7a + 5 − 2a + 1\n\nb) x + x + 4x\n\nc) 3n + 2k − n", los: ["a) Samle a-ene for seg og tallene for seg: 7a − 2a = 5a og 5 + 1 = 6. Svaret er **5a + 6**.", "b) En x alene er 1x. 1x + 1x + 4x = **6x**.", "c) 3n − n = 2n. k-ene er noe annet og må stå for seg: **2n + 2k**."] },
`### Gange inn i en parentes

Tre poser har det samme innholdet: x drops og 2 kjærligheter. Hvor mye er det i alt? 3(x + 2). Men vi kan også telle dropsene for seg og kjærlighetene for seg: 3 · x drops og 3 · 2 kjærligheter. Derfor er

$3(x + 2) = 3x + 6$

Tallet utenfor må ganges med **alt** som står inni.`,
      { f: svg(330, 142, R(40, 30, 170, 90, "bla", { o: .3 }) + R(210, 30, 80, 90, "rod", { o: .3 }) + TX(125, 22, "x", { s: 19, v: 800, f: "bla" }) + TX(250, 22, "2", { s: 19, v: 800, f: "rod" }) + TX(24, 81, "3", { s: 19, v: 800 }) + F.tx(125, 82, "3 · x = 3x", { s: 20 }) + F.tx(250, 82, "3 · 2 = 6", { s: 18 }), "Rektangel med høyde 3 og lengde x pluss 2, delt i to felt: 3x og 6", 330), t: "Et rektangel med sidene 3 og x + 2. Arealet er de to feltene til sammen." },
      { regel: "- Du kan bare trekke sammen ledd som er av **samme slag**: x-er med x-er og tall med tall.\n- Et tall foran en parentes ganges med **hvert** ledd inni.\n- Kontroller ved å sette inn et tall for bokstaven, før og etter.", navn: "Regne med bokstaver" },
      { eks: "Stemmer det at 3x + 2 = 5x? Prøv med x = 4.", los: ["Venstre side: 3 · 4 + 2 = 14.", "Høyre side: 5 · 4 = 20.", "14 er ikke 20, så uttrykkene er **ikke like**. Ett tall som ikke passer, er nok til å avsløre feilen."] },
      { feil: "«4(x + 3) = 4x + 3»", rett: "Alle fire posene har tre kjærligheter, ikke bare den ene: 4(x + 3) = **4x + 12**." },
      { visste: "Å regne med bokstaver kalles **algebra**. Ordet kommer fra det arabiske *al-jabr*. Det står i tittelen på en bok som al-Khwarizmi skrev i Bagdad for omtrent 1200 år siden. Navnet hans har gitt oss et annet ord også: **algoritme**." }
    ],
    oppg: [
      O(1, "Regn ut når x = 5.\na) x + 7\nb) 4x\nc) 2x − 3\nd) 20 − 3x", "a) 12   b) 20   c) 7   d) 5"),
      O(1, "Trekk sammen.\na) 4a + 3a\nb) 9x − x\nc) 2n + 5 + 3n\nd) 6k + 8 − 2k − 3", "a) 7a   b) 8x   c) 5n + 5   d) 4k + 5"),
      O(2, "Skriv et uttrykk.\na) Alderen til Vetle om 5 år når han er x år nå.\nb) Prisen for n boller til 25 kr.\nc) Det som er igjen av 500 kr når du har brukt k kroner.\nd) Hver sin del når p kroner deles på 4.", "a) x + 5   b) 25n   c) 500 − k   d) $\\frac{p}{4}$ eller p : 4"),
      O(3, "Mønsteret er laget av fyrstikker.\na) Hvor mange fyrstikker er det i figur 4?\nb) Skriv et uttrykk for antallet i figur n.\nc) Hvilken figur har 61 fyrstikker?", "a) 13   b) 3n + 1. Den første rammen trenger én ekstra, og hver rute trenger tre nye.   c) Figur 20: 3 · 20 + 1 = 61", { f: svg(430, 92, [1, 2, 3].map(n => { const x0 = [16, 104, 246][n - 1]; let u = ""; const f = (x1, y1, x2, y2) => L(x1, y1, x2, y2, { b: 4, f: "oransje" }) + C(x2, y2, 3.6, "rod", { w: 1 }); for (let i = 0; i < n; i++) u += f(x0 + i * 50 + 4, 14, x0 + i * 50 + 44, 14) + f(x0 + i * 50 + 4, 62, x0 + i * 50 + 44, 62) + f(x0 + (i + 1) * 50 - 1, 18, x0 + (i + 1) * 50 - 1, 57); return u + f(x0 - 1, 18, x0 - 1, 57) + TX(x0 + n * 25, 86, "figur " + n, { s: 15 }); }).join(""), "Tre figurer av fyrstikker: én rute med 4 fyrstikker, to ruter på rad med 7 og tre ruter på rad med 10", 430) }),
      O(3, "Gang inn i parentesen, og trekk sammen hvis det går.\na) 5(x + 2)\nb) 2(3a − 4)\nc) 4(n + 1) + 3n\nd) 3(x + 2) − 6", "a) 5x + 10   b) 6a − 8   c) 7n + 4   d) 3x"),
      O(3, "Lag et uttrykk for omkretsen av rektanglet, og trekk det sammen. Hva er omkretsen når x = 6?", "2 · (x + 3) + 2 · x = 4x + 6 cm. Når x = 6, er omkretsen 30 cm.", { f: svg(264, 130, R(20, 14, 180, 74, "gronn", { o: .3 }) + TX(110, 108, "x + 3 cm", { v: 700 }) + TX(206, 56, "x cm", { a: "start", v: 700 }), "Rektangel med sidene x pluss 3 cm og x cm", 280) }),
      O(4, "Trykkeri A tar 8 kr per merke og 150 kr i frakt. Trykkeri B tar 11 kr per merke og ingen frakt.\na) Skriv et uttrykk for prisen hos hver av dem.\nb) Hvem er billigst for 30 merker? For 100?\nc) Hvor mange merker må de bestille for at prisen skal være lik?", "a) A: 8n + 150. B: 11n.   b) 30 merker: A koster 390 kr og B 330 kr, så B er billigst. 100 merker: A koster 950 kr og B 1100 kr, så A er billigst.   c) 50 merker. Begge koster 550 kr."),
      O(4, "Tenk på et tall. Legg til 5. Gang med 2. Trekk fra 10. Del på 2.\na) Hva får du? Prøv med tre tall.\nb) La tallet være x, og vis med et uttrykk hvorfor det alltid blir slik.", "a) Du får tallet du tenkte på.   b) 2(x + 5) − 10 = 2x + 10 − 10 = 2x, og 2x : 2 = x."),
      O(5, "Tre hele tall som følger etter hverandre, kan skrives n, n + 1 og n + 2.\na) Skriv summen så kort som mulig.\nb) Vis at summen alltid kan deles på 3.\nc) Hva med summen av fire tall etter hverandre? Kan den alltid deles på 4?", "a) 3n + 3   b) 3n + 3 = 3(n + 1). Det er tre ganger det midterste tallet.   c) Nei. 4n + 6 kan aldri deles på 4, for 4n kan deles på 4, men 6 kan ikke. 1 + 2 + 3 + 4 = 10 er et eksempel.")
    ] },

  { navn: "Loggboka: Et uttrykk for feilen", ferd: [], km: "KM13287 KM13290",
    inn: [
`Fredag 18. september henger avlesningene fra to uker på veggen. Nadia lurer på om hun kan spare seg for å lese av hver dag.

– Hvis det alltid taper 49 minutter i døgnet, kan vi jo **regne ut** hva uret kommer til å vise, sier hun.

La d være antall døgn etter mandag 7. september. Da var avviket 195 minutter, og det synker med 49 for hvert døgn. Etter to døgn har det sunket med 49 · 2, etter fem døgn med 49 · 5, og etter d døgn med 49d. Uttrykket for avviket er

$195 - 49d$`,
      { f: linjedia(["ma", "", "on", "", "fr", "", "sø", "", "ti", "", "to", "fr"], [[[195, 146, 98, 49, 0, -49, -98, -146, -195, -244, -293, -342], "rod"]], { min: -400, max: 200, steg: 100, b: 540, h: 250, enhet: "min", alt: "Avviket fra mandag 7. til fredag 18. september. Punktene ligger på en rett linje fra 195 ned til minus 342" }), t: "Avviket kl. 12 hver dag fra mandag 7. til fredag 18. september. Prikkene ligger på en rett linje." },
      { eks: "Hva sier uttrykket om fredag 18. september? Stemmer det med avlesningen, som var 6.18?", los: ["Fra 7. til 18. september er det 11 døgn, så d = 11.", "195 − 49 · 11 = 195 − 539 = **−344 minutter**.", "344 min = 5 t 44 min. Uret skulle vist 12 t − 5 t 44 min = 6 t 16 min, altså 6.16.", "Avlesningen var 6.18. Etter elleve døgn bommer uttrykket med bare to minutter."] },
      LOGG("Fredag 18. september", `**Det vi vet nå:** Et uttrykk med bare to tall beskriver feilen nesten perfekt. Uret taper **like mye hvert eneste døgn**. Det er ingen dager der det går bedre, og ingen der det går verre.

**Hva betyr det?** Noe som skjer av og til, som et vindkast eller smuss i et hjul, ville gitt hopp i grafen. Dette må være noe som er med **hele tida**.

**Vi må sjekke:** To minutter feil på elleve døgn. Tapet er nok ikke nøyaktig 49 minutter. Kan vi finne det mer nøyaktig?

**Vi mener:** Ingen nye er strøket. Men vinden ser dårlig ut.`)
    ],
    oppg: [
      O(1, "Hva blir 195 − 49d når d har disse verdiene?\na) d = 1\nb) d = 3\nc) d = 6", "a) 146   b) 48   c) −99"),
      O(2, "Pendelen slår 60 slag i minuttet. Skriv et uttrykk for antall slag på t timer, og regn ut for t = 24.", "60 · 60 · t = 3600t. For t = 24 blir det 86 400 slag."),
      O(3, "Hva kommer uret til å vise mandag 21. september kl. 12.00 hvis uttrykket stemmer?", "d = 14: 195 − 49 · 14 = 195 − 686 = −491 minutter, altså 8 t 11 min bak. Fra 12 t blir det igjen 3 t 49 min, så uret viser 3.49. (I virkeligheten viste det 3.52.)"),
      O(4, "Uttrykket bommet med to minutter etter elleve døgn. Nadia vil bytte ut 49 med et desimaltall. Hvilket tall med én desimal gir omtrent −342 når d = 11?", "Avviket gikk fra 195 til −342. Det er 537 minutter på 11 døgn: 537 : 11 = 48,81 …, altså omtrent 48,8. Kontroll: 195 − 48,8 · 11 = 195 − 536,8 = −341,8."),
      O(5, "Et annet ur er 90 minutter **bak** en mandag kl. 12, og det vinner 15 minutter i døgnet.\na) Lag et uttrykk for avviket etter d døgn.\nb) Når viser det riktig?\nc) Vinner det like mye hver uke, og hvor mye?", "a) −90 + 15d, eller 15d − 90   b) Når d = 6, altså søndag kl. 12.   c) Ja, 7 · 15 = 105 minutter i uka.")
    ] }
  ],
  sam: ["En potens er et tall ganget med seg selv flere ganger: $2^5$ = 2 · 2 · 2 · 2 · 2 = 32.", "Rekkefølgen er parentes, potens, gange og dele, pluss og minus. Like sterke regnearter tas fra venstre.", "I et regneuttrykk skal du kunne si hva hver del betyr. Det som hører sammen, setter du i parentes.", "En bokstav står for et tall vi ikke vet, eller som kan variere. 8n + 150 er prisen for n merker.", "Trekk bare sammen ledd av samme slag: 3x + 2x = 5x, men 3x + 2 kan ikke bli kortere. 3(x + 2) = 3x + 6.", "Uret taper like mye hvert døgn: litt under 49 minutter. Avviket etter d døgn er omtrent 195 − 49d."] }
])];
}
