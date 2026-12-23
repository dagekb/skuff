/* Matte 6, kapittel 2: Regne med desimaltall (bane 2, Planken). Tegnesakene kommer fra matte-6.js. */
{
const { rens, fr, bl, O, LAPP, TX, TK, R, P, C, L, D, svg, TB, maal, plasstabell, stilt, brokrute, bane, ball, hull, flagg, tre, banebilde, TREL } = BOKER["matte-6"].h;
// Delestykke skrevet mot venstre: ett tegn per kolonne. strek: [[etter rad, fra kolonne, til kolonne]]
const deling = (rader, { strek = [], farge = {}, noter = {}, alt = "Delestykke stilt opp", s = 28 } = {}) => { const k0 = rader[0].indexOf(","), w = s * .82, X = i => 14 + i * w - (k0 >= 0 && i > k0 ? w * .45 : 0) + (i === k0 ? w * .27 : w / 2), Y = j => 34 + j * s * 1.25; let u = ""; rader.forEach((r, j) => { [...r].forEach((c, i) => { if (c !== " ") u += F.tx(X(i), Y(j), c, { s, f: farge[j] || "ink" }); }); if (noter[j]) u += TX(X(r.length) + 16, Y(j) - 2, noter[j], { a: "start", s: 14.5, f: farge[j] || "graa" }); }); strek.forEach(([j, a, b]) => { u += L(X(a) - w / 2, Y(j) + 8, X(b) + w / 2, Y(j) + 8, { b: 2.2 }); }); const B = Math.max(...rader.map((r, j) => X(r.length) + 10 + (noter[j] ? 16 + noter[j].length * 7.6 : 0))); return svg(B, Y(rader.length - 1) + 16, u, alt, B); };
// Enheter på rad med ganging bortover og deling tilbake
const trapp = (l, opp, ned, { w = 128, alt } = {}) => { const B = l.length * w; let u = ""; l.forEach(([t, u2], i) => { u += R(20 + i * w, 52, 88, 58, "lilla", { o: .16, r: 10 }) + TX(64 + i * w, u2 ? 78 : 88, t, { s: 21, v: 800 }) + (u2 ? TX(64 + i * w, 100, u2, { s: 13 }) : ""); if (i < l.length - 1) { u += F.bue(74 + i * w, 48, 182 + i * w - 4, 48, 30, { f: "rod", b: 2.4 }) + TX(128 + i * w, 22, opp, { f: "rod", v: 700 }) + F.bue(182 + i * w - 4, 114, 74 + i * w, 114, -52, { f: "bla", b: 2.4 }) + TX(128 + i * w, 160, ned, { f: "bla", v: 700 }); } }); return svg(B + 0, 170, u, alt || "Enheter på rad", Math.min(560, B)); };
// Gangestykke som rektangel, delt i hele og desimaler: bort = [2, 0.3], ned = [1, 0.4]
const delrekt = (bort, ned, { m = 120, svar = true, alt } = {}) => { const x0 = 46, y0 = 34, F2 = [["bla", "gronn"], ["oransje", "lilla"]]; let u = "", y = y0; ned.forEach((n, j) => { let x = x0; bort.forEach((b, i) => { u += R(x, y, b * m, n * m, F2[j][i], { o: .3, w: 2.2 }) + (svar ? TX(x + b * m / 2, y + n * m / 2 + 6, tall(Math.round(b * n * 1000) / 1000), { s: 17, v: 700 }) : ""); if (!j) u += TX(x + b * m / 2, y0 - 10, tall(b), { f: "rod", v: 700 }); x += b * m; }); u += TX(x0 - 10, y + n * m / 2 + 6, tall(n), { f: "bla", v: 700, a: "end" }); y += n * m; }); return svg(x0 + bort.reduce((a, b) => a + b, 0) * m + 14, y + 10, u, alt || "Et rektangel delt i fire biter", 400); };
Object.assign(BOKER["matte-6"].h, { deling, trapp, delrekt });

BOKER["matte-6"].mer = [...(BOKER["matte-6"].mer || []), () => rens([
/* ============ 2. PLANKEN: REGNE MED DESIMALTALL ============ */
{ navn: "Regne med desimaltall",
  f: banebilde(236, 2, "Planken", bane([[118, 84], [482, 84], [482, 142.5], [118, 142.5]]) + P("M238 88H394V138.5H238z", "#ecd9a0", { k: "#b79f6b", w: 2 }) + [...Array(34)].map((_, i) => `<circle cx="${242 + (i * 47) % 148}" cy="${92 + (i * 29) % 43}" r="1.4" fill="#b79f6b"/>`).join("") + R(233, 105, 166, 16, TREL, { k: "#5b3a1d", w: 2 }) + L(260, 113, 380, 113, { f: "#8a5a33", b: 1.2 }) + hull(456, 113, 6) + flagg(456, 113, "2") + ball(140, 113, 5) + ball(300, 113, 5) + maal(118, 174, 238, 174, "1,85 m", { s: 15 }) + maal(238, 174, 394, 174, "2,4 m", { s: 15 }) + maal(394, 174, 482, 174, "1,35 m", { s: 15 }) + tre(590, 62, 1) + tre(46, 190, .9) + tre(610, 196, .7), "Bane 2, Planken, sett ovenfra. Først 1,85 meter teppe, så en smal planke på 2,4 meter over en sandgrop, og så 1,35 meter til bakkanten"),
  laer: ["Legge sammen og trekke fra desimaltall, på papir og i hodet", "Gange og dele med 10, 100 og 1000, og bytte enhet", "Gange med desimaltall, og vite hvor kommaet skal stå", "Dele når svaret ikke blir helt, og dele på et desimaltall", "Bruke overslag til å avsløre feil"],
  inn: [
`På bane 2 skal ballen over en sandgrop. Den eneste veien er en smal planke. Den gamle planken er så råten at Levi kan stikke tommelen gjennom den.

– Vi må ha ny, sier Hodan. – Og nye kanter. Og en ny planke til bane 4, og …

– Skriv en liste, sier Gry. Furumo vel har satt av 24 000 kroner til materialer. Det høres mye ut, men det er ti baner, og alt koster penger. Nå må byggekomiteen regne med **kroner og meter samtidig**, og nesten ingen av tallene er hele.`
  ],
  del: [
  { navn: "Pluss og minus med desimaltall", ferd: ["m6-des-pluss"], km: "KM13276", antall: 1,
    inn: [
`Hvor lang er bane 2? Mathea har målt de tre delene: 1,85 m, 2,4 m og 1,35 m. De skal legges sammen.

Pluss med desimaltall er akkurat som pluss med hele tall. Regelen er den samme: **Like plasser legges sammen.** Tideler med tideler, hundredeler med hundredeler. Det kan ikke være annerledes, for 5 centimeter og 4 desimeter blir jo ikke 9 av noe. Når kommaene står rett under hverandre, havner like plasser under hverandre av seg selv.`,
      { eks: "Regn ut 1,85 + 2,4 + 1,35.", f: stilt(["1,85", "2,40", "1,35", "5,60"], { strek: [2], komma: 2, mente: [[0, 1, "1"], [0, 3, "1"]], noter: { 0: "Komma under komma", 1: "2,4 = 2,40", 3: "5 + 5 = 10 hundredeler = 1 tidel" } }), los: ["Overslag: 2 + 2 + 1 = 5. Svaret skal være litt over 5.", "Hundredeler: 5 + 0 + 5 = 10. Det er 1 tidel og 0 hundredeler.", "Tideler: 1 + 8 + 4 + 3 = 16. Det er 1 ener og 6 tideler.", "Enere: 1 + 1 + 2 + 1 = 5.", "Bane 2 er **5,60 m**, eller 5,6 m."] },
      { feil: "1,85 + 2,4 = 2,09. «85 + 24 = 109.»", rett: "Her er 4 tideler lagt sammen med 5 hundredeler, fordi tallene er satt inntil høyre side. Sett **komma under komma**, og fyll ut: 1,85 + 2,40 = **4,25**. Et overslag avslører feilen med en gang: 2 + 2 er 4, så 2,09 kan ikke stemme." },
`### Minus: veksle når det mangler

En list er 5,2 m lang. Vi trenger 1,75 m. Hvor mye blir igjen? Her er det ingen hundredeler å ta av. Da veksler vi: Én tidel er ti hundredeler, og én ener er ti tideler.`,
      { eks: "Regn ut 5,2 − 1,75.", f: stilt(["5,20", "1,75", "3,45"], { strek: [1], komma: 2, stryk: [[0, 3], [0, 1]], mente: [[0, 3, "4"], [0, 1, "11"], [0, 0, "10"]], noter: { 0: "5,2 = 5,20", 2: "Kontroll: 3,45 + 1,75 = 5,20" } }), los: ["Overslag: 5 − 2 = 3.", "Hundredeler: 0 − 5 går ikke. Veksle 1 tidel i 10 hundredeler: 10 − 5 = 5.", "Tideler: Nå er det 1 igjen, og 1 − 7 går ikke. Veksle 1 ener i 10 tideler: 11 − 7 = 4.", "Enere: 4 − 1 = 3.", "Det blir **3,45 m** igjen."] },
`### Tre strategier i hodet

Oppstilling virker alltid. Men mange stykker går fortere i hodet, om du ser på tallene først.

**1. Gjør det ene tallet helt.** 2,97 + 1,58: Flytt 0,03 fra 1,58 over til 2,97. Da blir det 3 + 1,55 = **4,55**. Summen er den samme, for det du tar fra det ene, får det andre.

**2. Tell oppover.** 6 − 4,35: Hvor langt er det fra 4,35 til 6?`,
      { f: F.tallinje({ fra: 4, til: 6, steg: .1, vis: 1, merk: [[4.35, "rod", ""], [6, "bla", ""]], hopp: [[4.35, 5, "+0,65"], [5, 6, "+1"]], b: 520 }), t: "0,65 + 1 = 1,65. Slik telles vekslepenger tilbake." },
`**3. Flytt begge like mye.** 8,4 − 3,9: Legg 0,1 til begge. 8,5 − 4 = **4,5**. Avstanden mellom to tall på tallinja er den samme når begge flytter like langt.`,
      { eks: "Penslene koster 48,50 kr og malerbakken 32,90 kr. Levi betaler med et gavekort på 100 kr. Hvor mye er igjen på kortet?", los: ["Legg sammen: 48,50 + 32,90. Gjør 32,90 til 33 ved å låne 0,10: 48,40 + 33 = 81,40.", "Tell oppover fra 81,40 til 100: 0,60 opp til 82, så 18 opp til 100.", "Det er **18,60 kr** igjen på kortet.", "Kontroll: 81,40 + 18,60 = 100."] },
      { regel: "Sett komma under komma, og fyll ut med nuller. Regn som med hele tall. Kommaet i svaret står rett under de andre. Se alltid etter en lettere vei i hodet først.", navn: "Pluss og minus" },
      { snakk: "Hvilken strategi ville du valgt her, og hvorfor?\n- 5,99 + 3,46\n- 10 − 7,25\n- 12,6 − 4,8\n- 3,47 + 2,18" }
    ],
    oppg: [
      O(1, "Regn i hodet.\na) 0,4 + 0,5\nb) 1,7 + 0,6\nc) 0,9 − 0,3\nd) 3 − 0,8", "a) 0,9   b) 2,3   c) 0,6   d) 2,2"),
      O(1, "Still opp og regn ut.\na) 3,45 + 2,31\nb) 6,87 − 4,52", "a) 5,76   b) 2,35"),
      O(2, "Still opp og regn ut.\na) 4,7 + 12,58\nb) 9,3 − 2,46\nc) 0,875 + 1,4", "a) 17,28   b) 6,84   c) 2,275"),
      O(2, "Regn i hodet, og skriv hvilken strategi du brukte.\na) 3,98 + 2,45\nb) 5 − 3,7\nc) 7,3 − 2,9", "a) 4 + 2,43 = 6,43   b) Tell oppover: 0,3 + 1 = 1,3   c) 7,4 − 3 = 4,4. Du kan ha brukt andre strategier og likevel ha rett."),
      O(3, "Hvilke siffer mangler?\n\n__,4 + 2,_5 = 6,15", "3,4 + 2,75 = 6,15. Fra hundredelene ser vi at 5-tallet kommer fra det andre tallet. 4 tideler og 7 tideler blir 11 tideler, altså 1 tidel og en ny ener.", {}),
      O(3, "En plankebit er 3,6 m. Hodan sager først av 1,25 m og så 0,8 m. Hvor mye er igjen?", "1,25 + 0,8 = 2,05. 3,6 − 2,05 = 1,55 m."),
      O(4, "Finn feilen. Adil skriver 7 − 2,38 = 5,38. Hvordan har han tenkt, og hva er riktig?", "Han har tatt 7 − 2 = 5 og bare flyttet ned 38 hundredeler, som om det sto 7,38. Men hundredelene skal **trekkes fra**: 7,00 − 2,38 = 4,62."),
      O(4, "Fire planker er 1,25 m, 0,85 m, 1,5 m og 2,05 m. Hvilke av dem kan du legge etter hverandre så lengden blir akkurat dette?\na) 2,1 m\nb) 3,6 m\nc) 4,4 m", "a) 1,25 + 0,85   b) 1,25 + 0,85 + 1,5   c) 0,85 + 1,5 + 2,05"),
      O(5, "I en magisk firkant er summen den samme i alle rader, kolonner og på begge skråstrekene. Fyll ut resten.", "Summen er 1,5 (den øverste raden: 0,4 + 0,9 + 0,2). Andre rad: 0,3   0,5   0,7. Tredje rad: 0,8   0,1   0,6.", { f: svg(170, 170, [["0,4", "0,9", "0,2"], ["", "0,5", ""], ["", "", ""]].map((r, j) => r.map((t, i) => R(6 + i * 52, 6 + j * 52, 52, 52, "var(--kort)", { w: 2 }) + (t ? TX(32 + i * 52, 39 + j * 52, t, { s: 19, v: 700 }) : "")).join("")).join(""), "Magisk firkant med 0,4, 0,9 og 0,2 øverst og 0,5 i midten", 170) }),
      O(3, "**Spill for to: Nøyaktig 10.** Start på 0. Bytt på å legge til et tall mellom 0,1 og 1,5 (høyst én desimal). Den som lander **nøyaktig** på 10, vinner. Kommer du over 10, har du tapt. Spill tre ganger. Finnes det et tall du helst vil lande på før 10?", "Ja. Lander du på 8,4, kan den andre bare komme til mellom 8,5 og 9,9. Derfra kan du alltid nå 10, for det mangler fra 0,1 til 1,5.", { bred: true })
    ] },

  { navn: "Gange og dele med 10, 100 og 1000", ferd: ["m6-des-ti"], km: "KM13276 KM13275", antall: 1,
    inn: [
`På plankene i trelasthandelen står det «48 × 98». Det er millimeter: 48 mm tykk og 98 mm bred. Tegningen til Mathea er i centimeter, og prisen gjelder for én meter. Skal de tre passe sammen, må noen bytte enhet. Da ganger eller deler vi med 10, 100 eller 1000.

### Hvorfor flytter sifrene seg?

Når du ganger et tall med 10, blir **hvert siffer verdt ti ganger så mye**. 9 enere blir 9 tiere. 8 tideler blir 8 enere. I plasstabellen flytter hvert siffer én plass mot venstre.`,
      { f: plasstabell([["9,8", "bla"], ["98,0", "rod"]], { kol: "HTEth", navn: ["9,8", "9,8 · 10"], pil: [], alt: "Plasstabell med 9,8 i øverste rad og 98,0 i raden under" }), t: "Fra 9,8 cm til 98 mm. Hvert siffer har flyttet én plass til venstre." },
`Kommaet står egentlig stille. Det er sifrene som flytter seg. Men når vi skriver tallet, ser det ut som om kommaet hopper mot høyre: én plass for hver null i 10, 100 eller 1000. Deler du, går alt motsatt vei.`,
      { regel: "- **Gange** med 10, 100, 1000: kommaet går 1, 2, 3 plasser mot **høyre**. Tallet blir større.\n- **Dele** på 10, 100, 1000: kommaet går 1, 2, 3 plasser mot **venstre**. Tallet blir mindre.\n- Mangler det siffer, fyller du på med nuller.", navn: "Kommaet og nullene" },
      { eks: "Regn ut 2,5 · 1000 og 7,2 : 100.", los: ["Tre nuller, tre plasser mot høyre. 2,5 har bare ett siffer etter kommaet, så vi fyller på: 2,500 blir **2500**.", "To nuller, to plasser mot venstre. Foran 7 er det tomt, så vi fyller på: 007,2 blir **0,072**.", "Kontroll: 7,2 : 100 skal være mye mindre enn 1. Det stemmer."] },
      { feil: "«3,4 · 10 = 3,40. Når du ganger med 10, setter du på en null.»", rett: "Det trikset virker bare for hele tall. 3,40 er like mye som 3,4, så da har ingenting skjedd. Sifrene må flytte: 3,4 · 10 = **34**." },
`### Bytte enhet

I én meter er det 10 desimeter, 100 centimeter og 1000 millimeter. Går du til en **mindre** enhet, trengs det **flere** av dem. Da ganger du. Går du til en større enhet, trengs det færre. Da deler du.`,
      { f: trapp([["m", "meter"], ["dm", "desimeter"], ["cm", "centimeter"], ["mm", "millimeter"]], "· 10", ": 10", { alt: "m, dm, cm og mm på rad. Mot høyre ganger vi med 10, mot venstre deler vi på 10" }), t: "Fra m til cm er det to steg: · 100. Fra mm til m er det tre steg tilbake: : 1000." },
      { eks: "En planke er 98 mm bred. Åtte planker legges side om side. Hvor mange meter blir det?", los: ["8 · 98 mm = 784 mm.", "Fra mm til m er tre steg mot en større enhet: 784 : 1000.", "Kommaet går tre plasser mot venstre: **0,784 m**.", "Kontroll: Banen er 0,9 m bred. Åtte planker dekker nesten hele, og det høres rimelig ut."] },
`Kilo betyr tusen og milli betyr tusendel. Derfor virker det likt for vekt og væske: 1 kg = 1000 g, og 1 liter = 1000 ml.

### Gange med 0,1

Hva er 6 · 0,1? Det er seks tideler, 0,6. Og 6 : 10 er også 0,6. **Å gange med 0,1 er det samme som å dele på 10**, for en tidel av noe er det du får når du deler det i ti. På samme måte er · 0,01 det samme som : 100.`,
      { tenk: "Hva skjer hvis du **deler** på 0,1? Prøv med 6 : 0,1. Tenk: Hvor mange tideler er det i 6?", svar: "Det er 10 tideler i 1, så i 6 er det 60. 6 : 0,1 = 60. Å dele på 0,1 er det samme som å gange med 10." }
    ],
    oppg: [
      O(1, "Regn ut.\na) 4,2 · 10\nb) 0,35 · 100\nc) 58 : 10\nd) 6,1 : 10", "a) 42   b) 35   c) 5,8   d) 0,61"),
      O(2, "Skriv i meter.\na) 235 cm\nb) 48 mm\nc) 7 dm\nd) 1050 mm", "a) 2,35 m   b) 0,048 m   c) 0,7 m   d) 1,05 m"),
      O(2, "Hvilket tall mangler?\na) 0,47 · ___ = 47\nb) ___ : 100 = 0,08\nc) 3,6 · ___ = 3600", "a) 100   b) 8   c) 1000"),
      O(3, "Skriv i den enheten som står i parentes.\na) 0,75 kg (g)\nb) 330 ml (liter)\nc) 2,4 km (m)\nd) 6 g (kg)", "a) 750 g   b) 0,33 l   c) 2400 m   d) 0,006 kg"),
      O(3, "Regn ut.\na) 24 · 0,1\nb) 350 · 0,01\nc) 8 : 0,1", "a) 2,4   b) 3,5   c) 80"),
      O(4, "En bunke med 100 like ark er 1,1 cm tykk. Hvor tykt er ett ark, i millimeter? Hvor høy blir en bunke med 1000 ark, i centimeter?", "1,1 cm = 11 mm. 11 mm : 100 = 0,11 mm per ark. 1000 ark er ti ganger så høyt som 100: 11 cm."),
      O(4, "Finn feilen. På en tegning står det at en skrue skal være 0,45 m lang. Levi ler. Hva har den som tegnet, trolig ment? Skriv målet riktig i cm og i mm.", "0,45 m er 45 cm, og det er altfor langt for en skrue. Trolig er den 45 mm, som er 4,5 cm eller 0,045 m."),
      O(5, "Et tall ganges med 100. Så deles svaret på 1000, og til slutt ganges det med 10. Hva har skjedd med tallet? Lag en egen rekke med minst fire steg som gir det samme, og én som gjør tallet ti ganger mindre.", "Tallet er det samme som før. Kommaet gikk 2 mot høyre, 3 mot venstre og 1 mot høyre: 2 − 3 + 1 = 0. En egen rekke som gir det samme, kan være · 10, · 100, : 10, : 100. En rekke som gir ti ganger mindre, må ende én plass mot venstre, for eksempel · 10, : 100, · 10, : 10."),
      O(5, "Mathea har en stabel med 24 like planker. Stabelen er 1,152 m høy. Hvilken side av planken (48 mm eller 98 mm) ligger loddrett? Vis hvordan du vet det.", "1,152 m = 1152 mm. 1152 : 24 = 48. Planken ligger flatt, så den er 48 mm høy.")
    ] },

  { navn: "Gange med desimaltall", ferd: ["m6-desimal"], km: "KM13276", antall: 1,
    inn: [
`Planken over sandgropa må være 2,4 m. I trelasthandelen koster den 39,50 kr per meter. Hva koster den?

Vi må gange 2,4 med 39,50. Før vi gjør det, ser vi på noe enklere: Hva betyr det å gange med et tall som er mindre enn 1?

### En del av en del

3 · 0,4 er lett: tre ganger 4 tideler er 12 tideler, altså 1,2. Men 0,3 · 0,4? Da skal vi ha 3 tideler **av** 4 tideler. Tegn et kvadrat med side 1, og del det i ti begge veier.`,
      { f: brokrute(3, 10, 4, 10, { b: 220, h: 220, navn: false, maks: 230, alt: "Et kvadrat med 10 ganger 10 ruter. 3 kolonner og 4 rader er farget, og 12 ruter er med i begge" }), t: "3 tideler bortover og 4 tideler nedover. 12 av 100 ruter er med i begge: 0,3 · 0,4 = 0,12." },
`Svaret er **mindre** enn begge tallene vi ganget. Det er ikke rart, for vi tok bare en del av noe som alt var en del. Tideler ganger tideler blir hundredeler.

### Slik finner du kommaet

2,3 er 23 delt på 10, og 1,4 er 14 delt på 10. Regner vi 23 · 14 = 322, er begge tallene gjort ti ganger for store. Svaret er blitt hundre ganger for stort. Da må vi dele på 100 til slutt: **3,22**. Det er dette som ligger bak den gamle regelen om å telle desimaler.`,
      { regel: "1. Regn som om det ikke var noe komma.\n2. Tell hvor mange desimaler det er i begge tallene **til sammen**.\n3. Svaret skal ha like mange.\n4. Kontroller med et overslag.", navn: "Gange med desimaltall" },
      { rad: [{ f: BOKER["matte-6"].h.delrekt([2, .3], [1, .4]), t: "2,3 · 1,4 = 2 + 0,3 + 0,8 + 0,12 = 3,22" }, { f: stilt(["  23", "· 14", "  92", " 230", " 322"], { strek: [1, 3], noter: { 2: "4 · 23", 3: "10 · 23" }, s: 26 }), t: "23 · 14 = 322, og to desimaler gir 3,22" }] },
`Se på rektangelet: De fire bitene er de fire små gangestykkene. Slik kan du også regne i hodet, ved å dele opp tallene.`,
      { eks: "Hva koster 2,4 m planke til 39,50 kr per meter?", los: ["Overslag: 2 · 40 = 80, og 0,4 · 40 = 16. Omtrent 96 kr.", "Nullen til slutt i 39,50 kan vi stryke: 39,5 · 2,4.", "Uten komma: 395 · 24 = 395 · 20 + 395 · 4 = 7900 + 1580 = 9480.", "Én desimal i hvert tall, to til sammen: 94,80.", "Planken koster **94,80 kr**. Det passer med overslaget."] },
      { feil: "0,2 · 0,3 = 0,6. «2 · 3 er 6, og så setter jeg komma foran.»", rett: "Det er én desimal i hvert tall, altså **to** til sammen: 0,2 · 0,3 = **0,06**. Tenk på ruter: 2 tideler av 3 tideler er 6 av 100 ruter." },
`### Lurt i hodet

- **Del opp:** 6 · 2,3 = 6 · 2 + 6 · 0,3 = 12 + 1,8 = 13,8
- **Doble og halver:** 2,5 · 16 = 5 · 8 = 40. Når det ene dobles og det andre halveres, blir svaret det samme.
- **Halver:** Å gange med 0,5 er å ta halvparten. 0,5 · 7,4 = 3,7.
- **Ta en firedel:** 0,25 · 12 = 12 : 4 = 3.`,
      { eks: "Når blir et svar større enn tallet vi startet med, og når blir det mindre? Undersøk med 8.", los: ["8 · 1,5 = 12. Større, for vi tar mer enn hele.", "8 · 1 = 8. Likt.", "8 · 0,5 = 4. Mindre, for vi tar bare halvparten.", "Ganger vi med noe **større enn 1**, vokser tallet. Ganger vi med noe **mellom 0 og 1**, krymper det."] }
    ],
    oppg: [
      O(1, "Regn ut.\na) 4 · 0,3\nb) 7 · 0,5\nc) 6 · 0,02\nd) 0,4 · 0,2", "a) 1,2   b) 3,5   c) 0,12   d) 0,08"),
      O(2, "Bruk at 34 · 12 = 408. Skriv svaret uten å regne på nytt.\na) 3,4 · 12\nb) 3,4 · 1,2\nc) 0,34 · 1,2\nd) 34 · 0,012", "a) 40,8   b) 4,08   c) 0,408   d) 0,408"),
      O(2, "Regn ut.\na) 5 · 3,6\nb) 1,5 · 2,4\nc) 0,8 · 0,7", "a) 18   b) 3,6 (15 · 24 = 360, to desimaler gir 3,60)   c) 0,56"),
      O(3, "Hva koster det?\na) 1,5 kg epler til 34,90 kr per kg\nb) 0,4 kg ost til 129 kr per kg\nc) 3,2 m tau til 14,50 kr per meter", "a) 52,35 kr   b) 51,60 kr   c) 46,40 kr"),
      O(3, "Regn i hodet. Skriv hvordan du tenkte.\na) 2,5 · 12\nb) 0,25 · 36\nc) 9 · 1,9", "a) 5 · 6 = 30   b) 36 : 4 = 9   c) 9 · 2 − 9 · 0,1 = 18 − 0,9 = 17,1"),
      O(4, "Hodan skal kjøpe kantlister til bane 2. Banen er 5,6 m lang og 0,9 m bred, og det skal være list på alle fire sidene. Lista koster 28,50 kr per meter.\na) Hvor mange meter list trengs?\nb) Hva koster det?", "a) 5,6 + 0,9 + 5,6 + 0,9 = 13 m   b) 13 · 28,50 = 370,50 kr"),
      O(4, "Finn feilen uten å regne ut nøyaktig. Tre av svarene er feil. Hvilke?\na) 4,9 · 3,1 = 15,19\nb) 0,6 · 21 = 126\nc) 0,9 · 0,9 = 8,1\nd) 12,5 · 0,8 = 100", "b), c) og d) er feil.\nb) Litt over halvparten av 21, altså 12,6.\nc) Må være mindre enn 0,9: 0,81.\nd) Må være mindre enn 12,5: 10.\na) 5 · 3 = 15, så den stemmer."),
      O(5, "Sett inn sifrene 1, 2, 3 og 4 i __,__ · __,__. Bruk hvert siffer én gang.\na) Hva er det største svaret du kan få?\nb) Hva er det minste?", "a) 4,1 · 3,2 = 13,12. (4,2 · 3,1 = 13,02 og 4,3 · 2,1 = 9,03.)\nb) 1,3 · 2,4 = 3,12. (1,4 · 2,3 = 3,22.)"),
      O(5, "Ganger du et tall med seg selv, får du 0,49. Hvilket tall er det? Finn også et tall som ganget med seg selv blir 0,0001.", "0,7 · 0,7 = 0,49, og 0,01 · 0,01 = 0,0001.")
    ] },

  { navn: "Dele med desimaltall", ferd: ["m6-des-dele"], km: "KM13276", antall: [1, 1, 1, 1, 0],
    inn: [
`En list på 7,5 m skal deles i 6 like lange biter. Hvor lang blir hver bit? 6 går opp i 7 én gang, og så er det 1 til rest. Men en meter kan deles videre. Vi veksler: 1 ener og 5 tideler er **15 tideler**. Nå kan vi fortsette.`,
      { eks: "Regn ut 7,5 : 6.", f: deling(["7,50 : 6 = 1,25", "6", "1 5", "1 2", "  30", "  30", "   0"], { strek: [[1, 0, 0], [3, 0, 2], [5, 2, 3]], noter: { 2: "15 tideler. Sett komma i svaret.", 4: "3 tideler til rest er 30 hundredeler." }, alt: "7,50 delt på 6 er 1,25, stilt opp" }), los: ["7 enere delt på 6 er **1** ener. Rest 1.", "1 ener og 5 tideler er 15 tideler. Vi er kommet til tidelene, så nå setter vi **komma i svaret**.", "15 tideler delt på 6 er **2** tideler. Rest 3.", "3 tideler er 30 hundredeler. 30 delt på 6 er **5** hundredeler. Ingen rest.", "Hver bit blir **1,25 m**. Kontroll: 6 · 1,25 = 7,5."] },
`Går du tom for siffer, henter du bare ned en null. Det er lov, for 7,5 = 7,50 = 7,500. Det gjelder også hele tall: 7 : 4 er det samme som 7,00 : 4 = 1,75.

Noen ganger blir det aldri slutt. 4 : 3 = 1,333 …, og det kommer nye tretall så lenge du orker. Da runder du av: 4 : 3 ≈ 1,33.

### Dele på et tall med komma

Hvor mange biter på 0,6 m kan vi sage av en planke på 4,5 m? Spørsmålet er: Hvor mange ganger får vi plass til 0,6 i 4,5?`,
      { f: (() => { const m = 118, x0 = 20; let u = R(x0, 34, 4.5 * m, 40, TREL, { w: 2.4 }); for (let i = 1; i <= 7; i++) u += L(x0 + i * .6 * m, 26, x0 + i * .6 * m, 82, { f: "rod", b: 2.4, stiplet: true }) + TX(x0 + (i - .5) * .6 * m, 60, i, { s: 18, v: 700 }); return svg(4.5 * m + 40, 122, u + maal(x0, 102, x0 + 4.5 * m, 102, "", {}) + TX(x0 + 2.25 * m, 119, "4,5 m", { f: "rod", v: 700 }) + maal(x0, 18, x0 + .6 * m, 18, "", { f: "bla" }) + TX(x0 + .6 * m + 34, 23, "0,6 m", { f: "bla", v: 700 }) + TX(x0 + 4.35 * m, 60, "rest", { s: 14 }), "En planke på 4,5 meter delt i sju biter på 0,6 meter og en rest", 571); })(), t: "Sju hele biter, og en halv bit igjen." },
`Å dele på et desimaltall er vanskelig å gjøre i hodet. Derfor bytter vi stykket ut med et lettere som har **samme svar**. Gjør begge tallene ti ganger så store: 45 : 6. Svaret er det samme, for når både planken og bitene blir ti ganger så lange, er det plass til like mange biter. Det er som å måle alt i desimeter: 45 dm delt i biter på 6 dm.`,
      { eks: "Regn ut 4,5 : 0,6.", los: ["Gang begge med 10: 45 : 6.", "6 · 7 = 42. Rest 3. 3 enere er 30 tideler, og 30 : 6 = 5.", "4,5 : 0,6 = **7,5**.", "De kan altså sage **7** hele biter. Resten er en halv bit, 0,3 m.", "Kontroll: 7 · 0,6 = 4,2, og 4,5 − 4,2 = 0,3."] },
      { regel: "Gang begge tallene med 10 (eller 100) til tallet du deler **på**, er helt. Så deler du som vanlig. Svaret endrer seg ikke når begge tallene blir like mange ganger større.", navn: "Dele på et desimaltall" },
      { feil: "6 : 0,2 = 3. «6 delt på 2 er 3.»", rett: "Da har du bare gjort det ene tallet ti ganger så stort. Begge må med: 60 : 2 = **30**. Tenk på saft: Får du plass til flere enn seks små glass på 0,2 liter i 6 liter? Ja, fem glass i hver liter." },
`Legg merke til at svaret kan bli **større** enn tallet du startet med. Det skjer når du deler på noe som er mindre enn 1. Jo mindre bitene er, jo flere blir det.`,
      { eks: "6 like køller koster 777 kroner. 1,5 kg spiker koster 119,70 kroner. Finn prisen for én kølle og for ett kilo spiker.", los: ["Kølle: 777 : 6 = 129,5. Hver kølle koster **129,50 kr**.", "Spiker: Prisen skal deles på 1,5. Gang begge med 10: 1197 : 15 = 79,8.", "Ett kilo koster **79,80 kr**.", "Kontroll: 1,5 · 79,80 = 79,80 + 39,90 = 119,70."] }
    ],
    oppg: [
      O(1, "Regn ut.\na) 6,4 : 2\nb) 9,6 : 3\nc) 2,5 : 5\nd) 3 : 0,5", "a) 3,2   b) 3,2   c) 0,5   d) 6"),
      O(2, "Regn ut. Hent ned nuller når du trenger dem.\na) 7 : 2\nb) 9 : 4\nc) 8,1 : 6", "a) 3,5   b) 2,25   c) 1,35"),
      O(2, "Skriv et lettere stykke med samme svar, og regn ut.\na) 1,8 : 0,3\nb) 5,6 : 0,7\nc) 4 : 0,8", "a) 18 : 3 = 6   b) 56 : 7 = 8   c) 40 : 8 = 5"),
      O(3, "En saftkanne rommer 3 liter. Hvor mange glass blir det når hvert glass tar så mye?\na) 0,2 liter\nb) 0,25 liter\nc) 0,4 liter", "a) 15 glass   b) 12 glass   c) 7,5, altså 7 fulle glass og et halvt"),
      O(3, "Del med rest eller med komma? Skriv svaret slik det passer.\na) 50 kr deles likt på 4 barn.\nb) 50 elever fordeles på 4 grupper.\nc) Et tau på 50 m deles i 4 like deler.", "a) 12,50 kr til hver   b) To grupper med 12 og to med 13   c) 12,5 m"),
      O(4, "Hva er billigst per kilo?\n- 0,4 kg til 35,60 kr\n- 0,75 kg til 63 kr\n- 2,5 kg til 215 kr", "35,60 : 0,4 = 89 kr. 63 : 0,75 = 84 kr. 215 : 2,5 = 86 kr. Pakken på 0,75 kg er billigst per kilo."),
      O(4, "Finn feilen. «8,4 : 0,04 = 21, for 84 : 4 = 21.» Hva er riktig, og hvordan kan et overslag vise at 21 er feil?", "Begge må ganges med 100: 840 : 4 = 210. Overslag: Det går 25 biter på 0,04 i 1. I 8 går det omtrent 200."),
      O(5, `Uten å regne ut: Sett i rekkefølge fra minst til størst.\n\n12 : 0,5   12 · 0,5   12 : 1,5   12 · 1,5   12 : 0,1`, "12 · 0,5 (6), 12 : 1,5 (8), 12 · 1,5 (18), 12 : 0,5 (24), 12 : 0,1 (120)."),
      O(5, "Lag en tekstoppgave til hvert av stykkene. I den første skal svaret være et helt antall. I den andre skal kommaet være med i svaret.\na) 3,6 : 0,4\nb) 9,3 : 6", "Svarene er 9 og 1,55. For eksempel: a) Hvor mange biter på 0,4 m får du av en list på 3,6 m? b) Seks venner deler et tau på 9,3 m likt. Hvor langt blir hvert stykke?")
    ] },

  { navn: "Siste slag: Overslag først", ferd: [], km: "KM13276",
    inn: [
`Arbeidsmåten på bane 2 tar ti sekunder, og den redder deg oftere enn noe annet: **Bestem deg for omtrent hva svaret skal bli, før du regner.** Skriv det ned. Når du er ferdig, sammenligner du. Ligger de langt fra hverandre, er noe galt. Som regel er det kommaet.

Overslaget må ikke være nøyaktig. Det holder at du vet om svaret skal være nær 0,5, nær 5 eller nær 50.`,
      { eks: "Bestillingen til bane 2: 2,4 m planke til 39,50 kr per meter, 13 m list til 28,50 kr per meter og 1,5 kg spiker til 79,80 kr per kg. Kassa viser 3919,50 kr. Kan det stemme?", los: ["Overslag: planke 2 · 40 = 80, list 13 · 30 = 390, og spiker 1,5 · 80 = 120. Til sammen omtrent 590 kr.", "3919,50 er mer enn seks ganger så mye. Noe er galt.", "Regn ut: 94,80 + 370,50 + 119,70 = **585 kr**.", "Hva har skjedd? Trekk planken og spikeren fra kassa: 3919,50 − 94,80 − 119,70 = 3705. Det er 130 · 28,50. Lista er slått inn som 130 m i stedet for 13 m."] },
      { f: svg(300, 176, P("M20 8H280V160L267 168L254 160L241 168L228 160L215 168L202 160L189 168L176 160L163 168L150 160L137 168L124 160L111 168L98 160L85 168L72 160L59 168L46 160L33 168L20 160z", "var(--kort)", { w: 2.2 }) + TX(150, 32, "KVITTERING", { s: 15, v: 700 }) + [["Planke, 2,4 m", "94,80"], ["List, 130 m", "3705,00"], ["Spiker, 1,5 kg", "119,70"], ["Å betale", "3919,50"]].map(([a, b], i) => TX(36, 60 + i * 25 + (i > 2 ? 8 : 0), a, { s: 15, a: "start", v: i > 2 ? 700 : 400 }) + TX(264, 60 + i * 25 + (i > 2 ? 8 : 0), b, { s: 15, a: "end", v: i > 2 ? 700 : 400, f: i === 1 ? "rod" : undefined })).join("") + L(36, 121, 264, 121, { b: 1.6 }), "Kvittering fra kassa: planke 94,80, list 130 meter 3705,00, spiker 119,70, å betale 3919,50", 270), side: true },
`Hodan sier fra høflig, og mannen i kassa blir glad. Det er lettere å rette en feil med en gang enn to uker etterpå.

Hjemme på bane 2 løfter Levi bort den råtne planken. Under ligger lapp nummer to, pakket i en kakeboks.`,
      LAPP("B", "Under planken på bane 2", "B er lengden på den første veggen i Sneglehuset, i meter.\n\nTenk på tallet B. Gang det med 2,5.\n\nDel svaret på 0,5.\n\nNå har du 20."),
      { tenk: "Finn B, og skriv tallet på planen din. Finnes det en snarvei? Hva skjer med et tall som først ganges med 2,5 og så deles på 0,5?", svar: "Gå baklengs: Før vi delte på 0,5, var tallet 20 · 0,5 = 10. Før vi ganget med 2,5, var det 10 : 2,5 = 4. **B = 4 m.** Snarvei: Å dele på 0,5 er å doble. Først · 2,5 og så · 2 er det samme som · 5. 4 · 5 = 20." }
    ],
    oppg: [
      O(1, "Skriv et overslag, og velg riktig svar.\na) 3,9 · 5,2:   2,028   20,28   202,8\nb) 0,48 · 61:   2,928   29,28   292,8\nc) 7,2 : 0,9:   0,8   8   80", "a) 4 · 5 = 20: 20,28   b) Halvparten av 60 er 30: 29,28   c) 7 : 1 = 7: 8"),
      O(2, "Adil har 500 kr. Han trenger 3 bokser lim til 84,90 kr og 2 ruller tape til 59,50 kr. Hvor mye har han igjen?", "3 · 84,90 = 254,70 og 2 · 59,50 = 119. Til sammen 373,70 kr. Igjen: 126,30 kr."),
      O(3, "En eske med 40 minigolfballer veier 1,96 kg. Esken alene veier 0,16 kg. Hva veier én ball, i gram?", "1,96 − 0,16 = 1,80 kg = 1800 g. 1800 : 40 = 45 g."),
      O(4, "Plankene selges i to lengder: 2,4 m og 4,2 m. Begge koster 39,50 kr per meter. De trenger åtte biter på 1,1 m og to biter på 2 m, og ingen biter kan skjøtes. Er det billigst å kjøpe bare korte eller bare lange planker?", "Korte: Hver planke gir to biter på 1,1 m eller én på 2 m. Det blir 4 + 2 = 6 planker, 14,4 m, 568,80 kr. Lange: Hver gir tre biter på 1,1 m, to på 2 m, eller én på 2 m og to på 1,1 m. De trenger 4 planker, 16,8 m, 663,60 kr. De korte er billigst."),
      O(5, "Du har tallene 0,2, 0,5, 4 og 10. Bruk alle fire, én gang hver, med +, −, · og : og parenteser.\na) Lag det største svaret du klarer.\nb) Lag et svar som er nøyaktig 1.", "a) For eksempel 4 · 10 : 0,2 : 0,5 = 400. (Deler vi på noe mindre enn 1, vokser svaret.)\nb) For eksempel 10 · 0,2 : (4 · 0,5) = 2 : 2 = 1.")
    ] }
  ],
  sam: ["Pluss og minus: komma under komma, og fyll ut med nuller. Se etter en lettere vei i hodet først.", "Gange med 10, 100 eller 1000 flytter kommaet mot høyre. Dele flytter det mot venstre. Slik bytter du også enhet.", "Gange: Regn uten komma, og gi svaret like mange desimaler som begge tallene har til sammen.", "Dele: Sett komma i svaret når du kommer til tidelene. Deler du på et desimaltall, ganger du begge tallene med 10 eller 100 først.", "Å gange med noe mindre enn 1 gjør tallet mindre. Å dele på noe mindre enn 1 gjør det større.", "Skriv et overslag før du regner."] }
])];
}
