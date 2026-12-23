/* Matte 6, kapittel 4: Regneregler, likninger og tabeller (bane 4, Rørleggeren). Tegnesakene kommer fra matte-6.js. */
{
const { rens, fr, bl, O, LAPP, TX, TK, R, P, C, L, D, svg, BR, TB, G, maal, bane, ball, hull, flagg, tre, banebilde, TREL, TRE, FILT } = BOKER["matte-6"].h;
// Utregning linje for linje, der det som regnes ut nå, er merket: rader = [["2 · ", ["(7 − 4)"], " + 5"], …]
const utregn = (rader, { s = 24, noter = [], alt } = {}) => { const w = s * .6; let u = "", B = 0; rader.forEach((r, j) => { let x = 16; const y = 34 + j * s * 1.75; r.forEach(d => { const m = Array.isArray(d), t = m ? d[0] : d, l = t.length * w; if (m) u += R(x - 4, y - s * .95, l + 8, s * 1.35, "gul", { o: .55, w: 0, k: "none", r: 6 }); u += `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="700" fill="var(--ink)" xml:space="preserve" textLength="${rd(l)}" lengthAdjust="spacingAndGlyphs" style="font-family:ui-monospace,'DejaVu Sans Mono',monospace;white-space:pre">${t}</text>`; x += l; }); if (noter[j]) { u += TX(x + 26, y - 3, noter[j], { a: "start", s: 15, f: "graa" }); x += 30 + noter[j].length * 7.8; } B = Math.max(B, x + 12); }); return svg(B, 34 + (rader.length - 1) * s * 1.75 + 16, u, alt || rader.map(r => r.flat().join("")).join(", så "), B); };
// Faktortre: node = [tall, gren, gren]
const faktortre = (n, { b = 300, alt } = {}) => { let u = "", H = 0; const g = ([t, ...k], x, y, w) => { H = Math.max(H, y + 24); let s = ""; if (k.length) { const x1 = x - w / 4, x2 = x + w / 4, y2 = y + 62; s += L(x, y + 14, x1, y2 - 16, { b: 2 }) + L(x, y + 14, x2, y2 - 16, { b: 2 }) + g(k[0], x1, y2, w / 2) + g(k[1], x2, y2, w / 2); } return s + (k.length ? "" : C(x, y, 18, "gronn", { o: .25, k: "gronn", w: 2.4 })) + TX(x, y + 7, t, { s: 20, v: 700 }); }; u = g(n, b / 2, 26, b); return svg(b, H, u, alt || `Faktortre for ${n[0]}`, b); };
// Prikker i rektangel
const prikker = (r, k, { s = 22, f = "bla", alt } = {}) => svg(k * s + 8, r * s + 8, [...Array(r * k)].map((_, i) => C(4 + s / 2 + (i % k) * s, 4 + s / 2 + Math.floor(i / k) * s, s * .32, f, { w: 1.4 })).join(""), alt || `${r * k} prikker i ${r} rader med ${k} i hver`, k * s + 8);
// Tallene 1 til 100 i ruter. merk: tall som får sirkel
const hundretavle = (merk = [], { s = 34, b = 0, alt = "Tallene fra 1 til 100 i ti rader", strek = [] } = {}) => { let u = ""; for (let n = 1; n <= 100; n++) { const x = 4 + ((n - 1) % 10) * s, y = 4 + Math.floor((n - 1) / 10) * s; u += R(x, y, s, s, "var(--kort)", { w: 1 }) + (merk.includes(n) ? C(x + s / 2, y + s / 2, s * .41, "gul", { w: 2 }) : "") + TX(x + s / 2, y + s / 2 + 5.5, n, { s: 15, v: merk.includes(n) ? 800 : 500 }); } return svg(10 * s + 8, 10 * s + 8, u, alt, b || 10 * s + 8); };
Object.assign(BOKER["matte-6"].h, { utregn, faktortre, prikker, hundretavle });

BOKER["matte-6"].mer = [...(BOKER["matte-6"].mer || []), () => rens([
/* ============ 4. RØRLEGGEREN: REGNEREGLER, LIKNINGER OG TABELLER ============ */
{ navn: "Regneregler, likninger og tabeller",
  f: banebilde(250, 4, "Rørleggeren", bane([[60, 84], [250, 84], [250, 188], [60, 188]]) + bane([[430, 104], [590, 104], [590, 168], [430, 168]]) + [0, 1, 2, 3, 4].map(i => { const y1 = 94 + i * 21, y2 = 113 + i * 11.5, f = ["#e0523a", "#e8a02e", "#6b7280", "#3b7fc4", "#2f8f4e"][i]; return P(`M252 ${y1}C330 ${y1 + (i % 2 ? 26 : -26)} 350 ${y2 + (i % 2 ? -30 : 30)} 428 ${y2}`, "none", { k: "#1d1a2f", w: 14 }) + P(`M252 ${y1}C330 ${y1 + (i % 2 ? 26 : -26)} 350 ${y2 + (i % 2 ? -30 : 30)} 428 ${y2}`, "none", { k: f, w: 10 }) + C(249, y1, 8, "#1d1a2f", { k: "#fff", w: 2 }) + TX(229, y1 + 5, [1, 5, 10, 5, 1][i], { s: 14, v: 800, f: "#fff" }); }).join("") + hull(560, 136, 6) + flagg(560, 136, "4") + ball(84, 136, 5) + tre(618, 60, .9) + tre(26, 216, .9), "Bane 4, Rørleggeren, sett ovenfra. Fem rør med poengene 1, 5, 10, 5 og 1 fører ballen over til plassen med hullet"),
  laer: ["Regne i riktig rekkefølge, også med parentes", "Finne primtall og dele tall opp i faktorer", "Løse likninger og sette prøve på svaret", "Regne med fart, vei og tid", "Lage tabeller og diagrammer, og la et regneark regne"],
  inn: [
`Bane 4 har fem rør. Slår du ballen inn i det midterste, får du 10 poeng. Rørene ved siden av gir 5, og de ytterste gir 1. Hvert slag trekker 2 poeng.

– Jeg fikk 106 poeng, sier Levi. – Jeg fikk 6, sier Adil. De har brukt nøyaktig de samme slagene. Bare rekkefølgen de regnet i, er forskjellig.

I dette kapitlet handler det om regler som alle har blitt enige om. Uten dem ville det samme regnestykket gitt ulike svar på hver side av bordet.`
  ],
  del: [
  { navn: "Regnerekkefølge", ferd: ["m6-regnerekke"], km: "KM13276", antall: [1, 1, 1, 0, 1],
    inn: [
`Levi traff det midterste røret én gang og et 5-poengsrør to ganger. Han brukte 7 slag på det, og hvert slag trekker 2 poeng. Poengene er

10 + 2 · 5 − 7 · 2

Adil regnet slik: 10 + 2 · 5 = 20, 7 · 2 = 14, og 20 − 14 = **6**. Levi begynte på kalkulatoren fra venstre: 10 + 2 er 12, ganger 5 er 60, minus 7 er 53, ganger 2 er **106**. Så mange poeng går det ikke an å få på 7 slag.

Tenk på hva stykket **betyr**. 2 · 5 er de to 5-poengsrørene. De hører sammen. 7 · 2 er det slagene koster. Også de hører sammen. Først når vi vet hva hver del er verdt, kan vi legge sammen og trekke fra. Derfor går gange og dele foran pluss og minus.`,
      { regel: "1. **Parenteser** først\n2. **Gange og dele**, fra venstre mot høyre\n3. **Pluss og minus**, fra venstre mot høyre", navn: "Regnerekkefølgen" },
      { eks: "Regn ut 20 − 2 · (3 + 4) + 5.", f: BOKER["matte-6"].h.utregn([["20 − 2 · ", ["(3 + 4)"], " + 5"], ["20 − ", ["2 · 7"], " + 5"], [["20 − 14"], " + 5"], ["6 + 5 = 11"]], { noter: ["parentesen først", "så gange", "så fra venstre"] }), los: ["Skriv én linje for hver ting du regner ut. Ta med **resten av stykket** på hver linje.", "Parentesen: 3 + 4 = 7.", "Gange: 2 · 7 = 14.", "Bare pluss og minus igjen, fra venstre: 20 − 14 = 6, og 6 + 5 = **11**."] },
      { feil: "20 − 2 · 7 = 18 · 7 = 126", rett: "Minus kan ikke gå foran gange. 2 · 7 hører sammen: 20 − 14 = **6**. Tenk at du har 20 kr og kjøper 2 ting til 7 kr." },
      { feil: "12 − 5 + 3 = 12 − 8 = 4. «Pluss kommer før minus.»", rett: "Pluss og minus er **like sterke**. Da går vi fra venstre: 12 − 5 = 7, og 7 + 3 = **10**." },
`### Hva parentesen gjør

En parentes sier: «Gjør dette først, samme hva.» Den kan endre svaret helt. Fire venner kjøper hver sin billett til 40 kr og hver sin is til 25 kr:

- 4 · (40 + 25) = 4 · 65 = 260. Riktig: Hver betaler 65 kr.
- 4 · 40 + 25 = 160 + 25 = 185. Da er det bare kjøpt **én** is.`,
      { eks: "Skriv ett regnestykke, og regn ut: Mathea har 500 kr. Hun kjøper 3 pensler til 45 kr og 2 ruller til 89 kr. Hvor mye er igjen?", los: ["Alt som er kjøpt: 3 · 45 + 2 · 89.", "Det skal trekkes fra 500. Da må hele kjøpet stå i parentes: 500 − (3 · 45 + 2 · 89).", "Inne i parentesen: 135 + 178 = 313.", "500 − 313 = **187 kr**.", "Uten parentes ville bare penslene blitt trukket fra, og rullene lagt **til**."] },
      { gjor: "**Fire firere.** Bruk nøyaktig fire 4-tall, regnetegn og parenteser. Lag alle tallene fra 0 til 9. Null kan være 4 + 4 − 4 − 4, og 1 kan være (4 + 4) : (4 + 4). Hvem klarer flest på et kvarter?", navn: "Spill" }
    ],
    oppg: [
      O(1, "Regn ut.\na) 5 + 3 · 4\nb) 18 − 6 : 2\nc) (5 + 3) · 4\nd) 10 − 4 + 3", "a) 17   b) 15   c) 32   d) 9"),
      O(2, "Regn ut. Skriv én linje for hver ting du regner.\na) 30 − 4 · 6 + 2\nb) 2 · (9 − 4) + 3 · 6\nc) 24 : (2 + 4) · 3", "a) 30 − 24 + 2 = 8   b) 10 + 18 = 28   c) 24 : 6 · 3 = 4 · 3 = 12"),
      O(2, "På Rørleggeren traff Hodan 10-poengsrøret tre ganger og 1-poengsrøret én gang. Hun brukte 9 slag, og hvert slag trekker 2 poeng. Skriv ett regnestykke, og regn ut poengene.", "3 · 10 + 1 − 9 · 2 = 30 + 1 − 18 = 13 poeng"),
      O(3, "Sett inn parentes så svaret blir riktig.\na) 3 + 5 · 2 = 16\nb) 20 − 8 − 3 = 15\nc) 2 · 6 + 4 : 2 = 10", "a) (3 + 5) · 2   b) 20 − (8 − 3)   c) 2 · (6 + 4) : 2"),
      O(3, "Regn ut.\na) 0,5 · 8 + 1,2\nb) 3 · (2,5 − 0,7)\nc) 6 − 4 · 0,25", "a) 5,2   b) 5,4   c) 5"),
      O(4, "Finn feilen, og regn riktig: 6 + 4 · (10 − 7) = 6 + 4 · 3 = 10 · 3 = 30", "Den siste linjen legger sammen 6 og 4 før det ganges. 6 + 12 = 18."),
      O(4, "Lag en fortelling fra virkeligheten til hvert av stykkene. Regn dem ut.\na) 200 − 3 · 45\nb) (12 + 6) : 3", "a) 65. For eksempel: Du har 200 kr og kjøper tre pizzastykker til 45 kr.\nb) 6. For eksempel: 12 blå og 6 røde baller deles likt i 3 kurver."),
      O(5, "Bruk tallene 1, 5, 6 og 10, hvert av dem én gang, og de regnetegnene du vil.\na) Lag 24.\nb) Hvor mange av tallene fra 1 til 10 klarer du å lage?", "a) For eksempel (10 − 6) · (5 + 1) = 24.\nb) Alle går! 1 = (10 − 6) : (5 − 1), 2 = 5 + 1 − (10 − 6), 3 = 5 · 6 : 10 · 1, 4 = 5 · 6 : 10 + 1, 5 = 10 : (6 + 1 − 5), 6 = 6 · (10 : 5 − 1), 7 = 10 : 5 + 6 − 1, 8 = 10 − (6 + 1 − 5), 9 = 10 − 6 : (5 + 1), 10 = 10 + 6 − 5 − 1. Det finnes flere måter."),
      O(5, "Et regnestykke har mistet tegnene sine: 8 __ 2 __ 3 __ 1 = 13. Sett inn +, −, · eller : (uten parentes). Finnes det mer enn én løsning?", "8 + 2 · 3 − 1 = 13. Også 8 · 2 − 3 · 1, 8 + 2 + 3 · 1 og 8 : 2 · 3 + 1 blir 13. Bytter du · 1 ut med : 1, går det også.")
    ] },

  { navn: "Primtall og faktorer", ferd: ["m6-primtall"], km: "KM13276", antall: 1,
    inn: [
`I boden ligger 12 heller. Hodan vil legge dem i et rektangel uten hull. Det går på flere måter. Så finner Levi en trettende helle, og plutselig går det bare på én.`,
      { rad: [{ f: BOKER["matte-6"].h.prikker(3, 4), t: "3 · 4" }, { f: BOKER["matte-6"].h.prikker(2, 6), t: "2 · 6" }, { f: BOKER["matte-6"].h.prikker(1, 13, { s: 17, f: "rod" }), t: "13 = 1 · 13" }] },
`Tall som ganges sammen, kalles **faktorer**. 12 er 1 · 12, 2 · 6 og 3 · 4. Faktorene i 12 er derfor 1, 2, 3, 4, 6 og 12. De kommer i par, og det er fint å vite når du skal finne alle: Begynn på 1 og gå oppover, og skriv partneren ved siden av.

13 har bare to faktorer: 1 og 13. Et slikt tall er et **primtall**.`,
      { regel: "Et **primtall** er et tall som har nøyaktig **to** faktorer: 1 og seg selv.\n\nDe første er 2, 3, 5, 7, 11, 13, 17, 19, 23 og 29.\n\nTallet 1 er ikke et primtall, for det har bare én faktor.", navn: "Primtall" },
      { feil: "«Alle oddetall er primtall.»", rett: "9 = 3 · 3, 15 = 3 · 5 og 21 = 3 · 7 er oddetall, men ikke primtall. Og 2 er et partall som **er** et primtall. Det er det eneste, for alle andre partall har 2 som faktor." },
`### Byggeklossene

Alle hele tall som er større enn 1 og ikke er primtall, kan deles opp i primtall. Del tallet i to faktorer, og del dem igjen til det bare er primtall nederst. Tegningen kalles et **faktortre**.`,
      { eks: "Del 60 opp i primtall på to måter.", f: svg(640, 178, G(0, 0, 1, BOKER["matte-6"].h.faktortre([60, [6, [2], [3]], [10, [2], [5]]], { b: 310 }).replace(/^<svg[^>]*>|<\/svg>$/g, "")) + G(330, 0, 1, BOKER["matte-6"].h.faktortre([60, [4, [2], [2]], [15, [3], [5]]], { b: 310 }).replace(/^<svg[^>]*>|<\/svg>$/g, "")), "To faktortrær for 60. Det ene går via 6 og 10, det andre via 4 og 15. Begge ender i 2, 2, 3 og 5", 620), los: ["60 = 6 · 10, 6 = 2 · 3 og 10 = 2 · 5. Nederst står 2, 3, 2 og 5.", "60 = 4 · 15, 4 = 2 · 2 og 15 = 3 · 5. Nederst står 2, 2, 3 og 5.", "Samme klosser begge gangene: 60 = **2 · 2 · 3 · 5**.", "Slik er det alltid. Hvert tall har bare **ett** sett med primtall."] },
`### Hva går opp i tallet?

Du slipper å dele hver gang. Se på sifrene:

- **2** går opp når siste siffer er 0, 2, 4, 6 eller 8.
- **5** går opp når siste siffer er 0 eller 5.
- **3** går opp når **summen av sifrene** kan deles på 3. 87 har summen 8 + 7 = 15, så 3 går opp: 87 = 3 · 29.
- **9** går opp når summen av sifrene kan deles på 9.`,
      { eks: "Er 91 et primtall?", los: ["2: Nei, siste siffer er 1. 3: 9 + 1 = 10, så nei. 5: Nei.", "7: 7 · 13 = 91. Ja!", "**91 er ikke et primtall.** Det lurer mange.", "For 97 prøver vi 2, 3, 5 og 7, og ingen går opp. Må vi prøve 11? Nei, for 11 · 11 = 121 er mer enn 97. Da måtte den andre faktoren vært mindre enn 11, og de er alt prøvd. 97 er et primtall."] },
`### Når treffer de hverandre?

To lamper på Rørleggeren blinker. Den ene blinker hvert 6. sekund, den andre hvert 8. sekund. Nå blinket de samtidig. Når skjer det neste gang? Skriv opp begge gangetabellene: 6, 12, 18, **24** og 8, 16, **24**. Etter 24 sekunder. Det er den samme tanken som når du finner en fellesnevner.`,
      { eks: "En plate på 84 cm · 60 cm skal dekkes av like store kvadrater, så store som mulig, uten å kappe. Hvor store blir de?", los: ["Siden i kvadratet må gå opp i både 84 og 60.", "84 = 2 · 2 · 3 · 7 og 60 = 2 · 2 · 3 · 5.", "Begge har 2 · 2 · 3 = 12. Kvadratene blir **12 cm · 12 cm**.", "Det går 7 bortover og 5 nedover, til sammen 35 kvadrater."] }
    ],
    oppg: [
      O(1, "Skriv alle faktorene i\n\na) 10\n\nb) 18\n\nc) 17", "a) 1, 2, 5, 10   b) 1, 2, 3, 6, 9, 18   c) 1, 17"),
      O(1, "Hvilke er primtall? 4, 11, 15, 19, 21, 23, 27, 29", "11, 19, 23 og 29"),
      O(2, "Tegn et faktortre, og skriv tallet som et produkt av primtall.\na) 24\nb) 45\nc) 70", "a) 2 · 2 · 2 · 3   b) 3 · 3 · 5   c) 2 · 5 · 7"),
      O(2, "Går 3 opp i tallet? Svar uten å dele.\na) 471\nb) 1000\nc) 8208", "a) Ja (4 + 7 + 1 = 12)   b) Nei (1)   c) Ja (18). Der går også 9 opp."),
      O(3, "**Eratosthenes' sil.** Tegn av tavla i ruteboka. Kryss ut 1. Sett ring rundt 2, og kryss ut resten av 2-gangen. Ta så det neste tallet som ikke er krysset ut, sett ring rundt det, og kryss ut resten av gangetabellen til det tallet. Fortsett til 7. Hva er alle tallene som står igjen? Hvor mange er det?", "De er primtallene under 100: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67, 71, 73, 79, 83, 89 og 97. Det er 25.", { f: BOKER["matte-6"].h.hundretavle([], { s: 30, b: 250 }), bred: true }),
      O(3, "Tre busser går fra Furumo kl. 9.00. En går hvert 10. minutt, en hvert 15. minutt og en hvert 20. minutt. Når går alle tre samtidig neste gang?", "60 er det første tallet som er med i alle tre gangetabellene. Klokka 10.00."),
      O(4, "Et rektangel har arealet 36 ruter, og sidene er hele tall. Tegn alle som finnes. Hvilket har kortest vei rundt?", "1 · 36, 2 · 18, 3 · 12, 4 · 9 og 6 · 6. Kvadratet 6 · 6 har kortest vei rundt: 24."),
      O(4, "Et tall er mindre enn 60. Det kan deles på 2, 3 og 7. Hva er tallet? Hva er det neste tallet som passer, hvis det kan være større?", "2 · 3 · 7 = 42. Det neste er 84."),
      O(5, "To primtall med avstand 2, som 11 og 13, kalles primtallstvillinger. Finn alle parene under 50. Hvorfor kan ikke tre oddetall etter hverandre alle være primtall, når det minste er større enn 3?", "3 og 5, 5 og 7, 11 og 13, 17 og 19, 29 og 31, 41 og 43. Av tre oddetall etter hverandre er det alltid ett som kan deles på 3. Prøv: 11, 13, 15, og 23, 25, 27."),
      O(5, "En matematiker som het Goldbach, trodde at alle partall fra 4 og oppover kan skrives som summen av to primtall. 10 = 3 + 7. Ingen har klart å bevise at det alltid stemmer. Prøv med 24, 38 og 50. Hvor mange måter finner du?", "24 = 5 + 19 = 7 + 17 = 11 + 13. 38 = 7 + 31 = 19 + 19. 50 = 3 + 47 = 7 + 43 = 13 + 37 = 19 + 31.")
    ] },

  { navn: "Likninger", ferd: ["m6-likning"], km: "KM13276", antall: 1,
    inn: [
`Tre av rørene på bane 4 er like lange. Legger Mathea dem etter hverandre sammen med en bit på 2 meter, blir det 11 meter til sammen. Hvor langt er ett rør?

Vi kaller lengden **x**. Da kan vi skrive det vi vet med mattespråk:

3x + 2 = 11

3x betyr 3 · x. Dette er en **likning**. Den sier at det som står på venstre side, er nøyaktig like mye som det som står på høyre side. Tenk på en skålvekt i balanse.`,
      { f: F.vekt(["x", "x", "x", "2"], ["11"]), t: "Tre like rør og 2 er like mye som 11." },
`Hva kan du gjøre med vekta uten at den tipper? Hva som helst, så lenge du gjør **det samme på begge sider**. Målet er å få x alene.`,
      { eks: "Løs likningen 3x + 2 = 11.", f: BOKER["matte-6"].h.utregn([["3x + 2 = 11"], ["3x = 9"], ["x = 3"]], { noter: ["ta bort 2 på begge sider", "del begge sider på 3", "ett rør er 3 meter"] }), los: ["Ta bort 2 på begge sider: 11 − 2 = 9. Nå er det bare x-er til venstre.", "Tre like store x-er er 9 til sammen. Del begge sider på 3: **x = 3**.", "**Sett prøve:** 3 · 3 + 2 = 9 + 2 = 11. Det stemmer med høyre side."] },
      { regel: "1. Ta først bort tallet som er lagt til (eller legg til tallet som er trukket fra), på begge sider.\n2. Del så begge sider på tallet foran x.\n3. Sett prøve: Bytt ut x med svaret i den **første** likningen.", navn: "Slik løser du en likning" },
      { feil: "3x + 2 = 11, altså 3x = 11, altså x = 11 : 3.", rett: "Her er 2 tatt bort bare på den ene siden. Da tipper vekta. Det som skjer til venstre, må skje til høyre også: 3x = **9**." },
`### Den andre metoden: gå baklengs

Du kan også tenke på likningen som en rekke med ting som har skjedd med x. Først ble x ganget med 3, så ble det lagt til 2, og svaret ble 11. Går du motsatt vei, gjør du det motsatte: trekk fra 2, og del på 3.`,
      { f: svg(560, 176, [["x", 40], ["", 230], ["11", 420]].map(([t, x], i) => R(x, 60, 100, 50, "lilla", { o: .16, r: 10 }) + TX(x + 50, 92, ["x", "?", "11"][i], { s: 24, v: 800 })).join("") + F.bue(100, 56, 268, 56, 24, { f: "rod", b: 2.4 }) + TX(184, 28, "· 3", { f: "rod", v: 700, s: 18 }) + F.bue(290, 56, 458, 56, 24, { f: "rod", b: 2.4 }) + TX(374, 28, "+ 2", { f: "rod", v: 700, s: 18 }) + F.bue(458, 114, 290, 114, -46, { f: "bla", b: 2.4 }) + TX(374, 162, "− 2", { f: "bla", v: 700, s: 18 }) + F.bue(268, 114, 100, 114, -46, { f: "bla", b: 2.4 }) + TX(184, 162, ": 3", { f: "bla", v: 700, s: 18 }), "Fra x går pilene ganger 3 og pluss 2 til 11. Tilbake går de minus 2 og delt på 3", 520), t: "Framover: · 3 og + 2. Bakover: − 2 og : 3. Pluss og minus er motsatte, og det er gange og dele også." },
      { eks: "Fire like bokser spiker og en hammer på 0,6 kg veier 5,4 kg til sammen. Hva veier én boks?", los: ["La x være vekten av én boks i kilo: 4x + 0,6 = 5,4.", "Ta bort 0,6 på begge sider: 4x = 4,8.", "Del på 4: **x = 1,2**. Én boks veier 1,2 kg.", "Prøve: 4 · 1,2 + 0,6 = 4,8 + 0,6 = 5,4."] },
      { eks: "Løs likningen x : 5 − 3 = 4.", los: ["Legg til 3 på begge sider: x : 5 = 7.", "En femdel av x er 7. Gang begge sider med 5: **x = 35**.", "Prøve: 35 : 5 − 3 = 7 − 3 = 4."] },
      { tenk: "På den ene vektskåla ligger to x-er og 9. På den andre ligger fem x-er. Vekta er i balanse. Hva veier x? Tips: Hva kan du ta bort fra **begge** skålene?", svar: "Ta bort to x-er på hver side. Da er 9 = 3x, og x = 3. Prøve: 2 · 3 + 9 = 15 og 5 · 3 = 15." }
    ],
    oppg: [
      O(1, "Løs likningene i hodet.\na) x + 7 = 12\nb) 4x = 20\nc) x − 5 = 9\nd) x : 3 = 6", "a) 5   b) 5   c) 14   d) 18"),
      O(1, "Er x = 4 en løsning? Sett prøve.\na) 3x − 2 = 10\nb) 2x + 5 = 14", "a) Ja, 12 − 2 = 10.   b) Nei, 8 + 5 = 13."),
      O(2, "Løs likningene, og sett prøve.\na) 2x + 3 = 17\nb) 5x − 4 = 31\nc) 6x + 6 = 6", "a) 7   b) 7   c) 0"),
      O(2, "Skriv likningen vekta viser, og løs den.", "4x + 3 = 15. 4x = 12, så x = 3.", { f: F.vekt(["x", "x", "x", "x", "3"], ["15"]) }),
      O(3, "Skriv en likning og løs den.\na) Fem like planker og en på 2 m er 14,5 m til sammen.\nb) Du har 200 kr, kjøper tre like bøker og har 26 kr igjen.", "a) 5x + 2 = 14,5, x = 2,5 m   b) 3x + 26 = 200 (eller 200 − 3x = 26), x = 58 kr"),
      O(3, `Løs likningene.\na) 0,5x = 7\nb) 3x + 1,5 = 6\nc) x : 4 + 2 = 5`, "a) 14   b) 1,5   c) 12"),
      O(4, "Finn feilen. «2x + 8 = 20. Jeg deler på 2: x + 8 = 10. Da er x = 2.» Sett prøve, og forklar hva som gikk galt.", "Prøve: 2 · 2 + 8 = 12, ikke 20. Når du deler på 2, må **alt** på venstre side deles: x + 4 = 10, så x = 6. Det er enklere å ta bort 8 først: 2x = 12."),
      O(4, "Tre venner er til sammen 38 år. Den eldste er 2 år eldre enn den mellomste, og den yngste er 3 år yngre enn den mellomste. Hvor gamle er de?", "La den mellomste være x. x + 2 + x + x − 3 = 38 gir 3x − 1 = 38, så 3x = 39 og x = 13. De er 15, 13 og 10 år."),
      O(5, "Tre rør og to koblinger koster 182 kr. Tre rør og fem koblinger koster 239 kr. Hva koster én kobling, og hva koster ett rør? Tegn gjerne.", "Forskjellen er tre koblinger, og den er 57 kr. Én kobling koster 19 kr. Tre rør koster 182 − 38 = 144 kr, så ett rør koster 48 kr."),
      O(5, "Lag en tallgåte: «Jeg tenker på et tall. Jeg ganger det med …, legger til …, og får …» Lag den slik at svaret blir ditt eget husnummer eller favorittall. Skriv likningen som hører til. Bytt med en annen.", "Sett prøve på din egen likning først. Regn framover fra tallet ditt, så vet du hva som skal stå til høyre.")
    ] },

  { navn: "Fart", ferd: ["m6-fart"], km: "KM13276 KM13277", antall: [1, 0, 1, 0, 1],
    inn: [
`Hvor fort ruller en minigolfball? Hodan slår ballen fra enden av Linjalen, og Levi tar tiden. Ballen bruker 4 sekunder på 8 meter. Det er 2 meter for hvert sekund. Farten er **2 m/s**, og vi leser «to meter per sekund».

**Fart** forteller hvor langt noe kommer på én enhet av tiden: ett sekund, ett minutt eller én time. Skråstreken betyr «per», altså «for hver». For biler og sykler bruker vi **km/t**, kilometer per time.`,
      { f: F.graf({ x: [0, 6], y: [0, 12], b: 440, h: 300, steg: 1, stegY: 2, xnavn: "s", ynavn: "m", linje: [{ x1: 0, y1: 0, x2: 6, y2: 12, farge: "rod" }, { x1: 0, y1: 0, x2: 6, y2: 6, farge: "bla" }], punkt: [{ x: 4, y: 8, farge: "rod", navn: "8 m etter 4 s", d: 0, dx: -128, dy: 4 }], tekst: [{ x: 5, y: 11.2, t: "2 m/s", farge: "rod" }, { x: 5.4, y: 4.2, t: "1 m/s", farge: "bla" }] }), t: "Tiden går bortover og avstanden oppover. Jo raskere ballen er, jo brattere er linja." },
      { regel: "**vei = fart · tid**   fart = vei : tid   tid = vei : fart\n\nHusker du den første, kan du finne de to andre, for gange og dele er motsatte.", navn: "Vei, fart og tid" },
      { eks: "Det er 6 km fra skolen til Furumo. Adil sykler det på 20 minutter. Hvor fort er det i km/t?", los: ["Km/t spør hvor langt han kommer på en **time**, altså 60 minutter.", "60 minutter er 3 · 20 minutter. Da kommer han 3 · 6 = 18 km.", "Farten er **18 km/t**.", "Annen vei: 20 minutter er en tredels time. 6 : $\\frac{1}{3}$ = 6 · 3 = 18."] },
`### Tabell når tiden ikke er hele timer

Ofte er det lettest å finne et kort stykke først, og bygge videre. En buss kjører 60 km/t. Hvor langt kommer den på 1 time og 45 minutter?`,
      { tab: [["Tid", "15 min", "30 min", "45 min", "1 time", "1 t 45 min"], ["Vei", "15 km", "30 km", "45 km", "60 km", "60 + 45 = 105 km"]], t: "Når tiden blir dobbelt så lang, blir veien det også." },
      { feil: "1 time og 30 minutter = 1,30 timer.", rett: "En time har **60** minutter, ikke 100. 30 minutter er en halv time, altså 0,5. Det blir **1,5 timer**. 15 minutter er 0,25 time, og 6 minutter er 0,1 time." },
      { eks: "Levi går 4,5 km/t. Hvor lang tid bruker han på 6 km til Furumo hvis han går?", los: ["Tid = vei : fart = 6 : 4,5 = 60 : 45 = 1,333 … timer.", "0,333 … time er en tredels time, 20 minutter.", "Han bruker **1 time og 20 minutter**.", "Kontroll: På 1 time går han 4,5 km. På 20 minutter går han 4,5 : 3 = 1,5 km. Til sammen 6 km."] },
`Farten i slike oppgaver er **gjennomsnittsfarten**. Ingen sykler nøyaktig 18 km/t hele veien. De stopper for rødt lys og triller ned bakker. Men hvis Adil hadde holdt jevn fart, ville det vært 18.`,
      { gjor: "Mål opp 10 meter i gangen eller ute. Ta tiden når du går vanlig, når du går fort, og når du ruller en ball. Regn ut farten i m/s. Gjør hver måling tre ganger, og bruk gjennomsnittet. Hvem eller hva er raskest? Hvorfor blir ikke de tre målingene helt like?", navn: "Mål farten selv" }
    ],
    oppg: [
      O(1, "En ball ruller 3 m/s. Hvor langt kommer den på\n\na) 2 sekunder?\n\nb) 5 sekunder?", "a) 6 m   b) 15 m"),
      O(2, "Finn farten.\na) 12 m på 4 s\nb) 150 km på 3 timer\nc) 5 km på en halv time (i km/t)", "a) 3 m/s   b) 50 km/t   c) 10 km/t"),
      O(2, "Et tog holder 120 km/t. Hvor langt kommer det på 30 min, 15 min, 5 min og 1 min?", "60 km, 30 km, 10 km og 2 km."),
      O(3, "Hvor lang tid tar det?\na) 24 km i 16 km/t\nb) 200 km i 80 km/t\nc) 3 km i 12 km/t\n\nSvar i timer og minutter.", "a) 1,5 timer = 1 t 30 min   b) 2,5 timer = 2 t 30 min   c) 0,25 time = 15 min"),
      O(3, "Se på grafen over de to ballene. Hvor langt fra hverandre er de etter 3 sekunder? Når er de 5 meter fra hverandre?", "Etter 3 sekunder er de på 6 m og 3 m, altså 3 m fra hverandre. Avstanden øker med 1 m hvert sekund, så den er 5 m etter 5 sekunder."),
      O(4, "Hva er raskest: 10 m/s eller 30 km/t? Tips: Hvor mange sekunder er det i en time?", "En time er 3600 sekunder. 10 m/s er 36 000 m per time, altså 36 km/t. 10 m/s er raskest."),
      O(4, "Finn feilen. «Jeg syklet til Furumo i 20 km/t og hjem i 10 km/t. Gjennomsnittet er 15 km/t.» Veien er 6 km hver vei. Regn ut hvor lang tid turen tok, og finn den riktige gjennomsnittsfarten.", "Bort: 6 : 20 = 0,3 timer. Hjem: 6 : 10 = 0,6 timer. 12 km på 0,9 timer er 12 : 0,9 ≈ 13,3 km/t. Du bruker dobbelt så lang tid på den langsomme delen, så den teller mest."),
      O(5, "To elever står i hver sin ende av en vei på 1,2 km og går mot hverandre. Den ene går 5 km/t, den andre 4 km/t. Når møtes de, og hvor langt har hver gått?", "De nærmer seg med 9 km/t. 1,2 : 9 = 0,1333 … timer = 8 minutter. Den ene har gått 5 · 8 : 60 ≈ 0,67 km, den andre 0,53 km."),
      O(5, "Lyn og torden skjer samtidig. Lyden går omtrent 340 m/s, mens du ser lynet med en gang. Du teller 6 sekunder. Hvor langt unna er lynet? Mange sier «tell sekundene og del på 3, så får du kilometer». Er det en god regel?", "6 · 340 = 2040 m, omtrent 2 km. Regelen: 6 : 3 = 2 km. Den er god, for på 3 sekunder går lyden 1020 m, omtrent 1 km.")
    ] },

  { navn: "Tabeller, gjennomsnitt og regneark", ferd: ["m6-tabell"], km: "KM13276 KM13277", antall: 1,
    inn: [
`Tre av dem har spilt en prøverunde på alle ni banene. En **tabell** viser mye på liten plass. Radene er spillerne, og kolonnene er banene.`,
      { tab: [["Bane", "1", "2", "3", "4", "5", "6", "7", "8", "9", "Sum"], ["Mathea", "3", "2", "4", "3", "2", "5", "3", "2", "3", "27"], ["Adil", "1", "4", "2", "6", "1", "7", "2", "1", "3", "27"], ["Levi", "4", "3", "5", "4", "3", "6", "4", "3", "4", "36"]], t: "Antall slag på hver bane. Få slag er best." },
`### Gjennomsnitt

Mathea brukte 27 slag på 9 baner. Hvis hun hadde brukt **like mange på hver**, ville det vært 27 : 9 = 3. Det er **gjennomsnittet**. Tenk på søyler av klosser: Flytt klosser fra de høye til de lave til alle er like høye.`,
      { f: F.soyler([["1", 3], ["2", 2], ["3", 4], ["4", 3], ["5", 2], ["6", 5], ["7", 3], ["8", 2], ["9", 3]].map(([n, v]) => [n, v, v > 3 ? "oransje" : v < 3 ? "bla" : "gronn"]), { over: true, steg: 1, b: 460, h: 190 }), t: "Matheas slag på de ni banene. Flytter du de tre klossene over 3 til hullene, blir alle søylene 3 høye." },
`Adil har også 27 slag, altså samme gjennomsnitt. Men han spiller helt annerledes: noen hull på ett slag, og 7 slag på Speilet. Gjennomsnittet forteller ikke alt. Se på tallene bak også.`,
      { regel: "**Gjennomsnitt** = summen av tallene : hvor mange tall det er.", navn: "Gjennomsnitt" },
      { eks: "Mathea vil ha 3,0 i gjennomsnitt på ti baner. Hvor mange slag kan hun bruke på den tiende? Hva om hun vil ha 2,8?", los: ["3,0 på 10 baner er 30 slag til sammen. Hun har 27, så hun kan bruke **3**.", "2,8 på 10 baner er 28 slag. Da må den tiende gå på **ett** slag."] },
`### Et regneark regner for deg

Hodan fører regnskapet i et regneark. Hver rute har en adresse: **kolonnen** er en bokstav og **raden** et tall. Den merkede ruta er D2.`,
      { f: F.regneark([["Vare", "Antall", "Pris", "Sum"], ["Filt (m²)", "46", "174,30", "=B2\\*C2"], ["Planker (m)", "96", "39,50", "3792"], ["Lister (m)", "60", "28,50", "1710"], ["Maling (boks)", "5", "649", "3245"], ["Køller", "12", "119,20", "1430,40"], ["Baller", "40", "11,25", "450"], ["Til sammen", "", "", "=SUMMER(D2:D7)"]], { merk: ["D2"] }), t: "I D2 og D8 ser du formlene. I de andre rutene i kolonne D ser du svarene." },
`En **formel** starter med likhetstegn. =B2\\*C2 betyr «ta tallet i B2 og gang det med tallet i C2». Stjerna er gangetegnet i et regneark. Da står det 8017,80 i ruta. =SUMMER(D2:D7) legger sammen alt fra D2 **til og med** D7.

Hvorfor ikke bare skrive svaret selv? Fordi formelen regner på nytt når noe endrer seg. Kjøper de 50 m² filt i stedet for 46, bytter Hodan ett tall. Resten ordner arket.`,
      { eks: "Hva kommer det til å stå i D8? Hvor mye er igjen av 24 000 kr?", los: ["8017,80 + 3792 + 1710 + 3245 + 1430,40 + 450 = **18 645,20 kr**.", "Overslag: 8000 + 4000 + 2000 + 3000 + 1500 + 500 = 19 000. Det kan stemme.", "24 000 − 18 645,20 = **5354,80 kr**. Med formel: =24000-D8.", "Det er penger til en bane til, om de bare finner ut hvordan den skal bygges."] },
      { feil: "B2\\*C2, uten likhetstegn foran.", rett: "Da tror regnearket at det er vanlig tekst, og viser bare «B2\\*C2». Alle formler må begynne med **=**." }
    ],
    oppg: [
      O(1, "Bruk tabellen over prøverunden.\na) Hvor mange slag brukte Levi på bane 6?\nb) På hvilke baner var Adil best?\nc) Hvor mange slag brukte alle tre til sammen på bane 1?", "a) 6   b) Bane 1, 3, 5, 7 og 8. På bane 9 var han like god som Mathea.   c) 8"),
      O(2, "Finn gjennomsnittet.\na) 4, 7, 10\nb) 12, 15, 9, 8\nc) 2,5, 3,5, 3", "a) 7   b) 11   c) 3"),
      O(2, "Regn ut Levis gjennomsnitt per bane.", "36 : 9 = 4 slag"),
      O(3, "Et regneark har antall i kolonne B og pris i kolonne C.\na) Hvilken formel gir summen for rad 5?\nb) Hvilken formel legger sammen D2, D3, D4 og D5?\nc) Hvilken formel gir gjennomsnittet av de samme fire?", "a) =B5\\*C5   b) =SUMMER(D2:D5)   c) =GJENNOMSNITT(D2:D5)"),
      O(3, "Tabellen viser billetter solgt første uke. Tegn et søylediagram. Finn gjennomsnittet per dag.\n\nMandag 18, tirsdag 24, onsdag 30, torsdag 16, fredag 42, lørdag 66, søndag 49.", "Summen er 245. Gjennomsnittet er 245 : 7 = 35 billetter per dag. Tre dager ligger over gjennomsnittet."),
      O(4, "Gjennomsnittet av fire tall er 6. Tre av tallene er 3, 5 og 9. Hva er det fjerde?", "Summen må være 4 · 6 = 24. 3 + 5 + 9 = 17. Det fjerde er 7."),
      O(4, "Finn feilen. «Gutta scoret 4 og jentene 6 i gjennomsnitt. Da er gjennomsnittet for alle 5.» Det var 2 gutter og 8 jenter.", "Det er flere jenter, så de teller mer. Summen er 2 · 4 + 8 · 6 = 56, og 56 : 10 = 5,6."),
      O(5, "Lag et sett med fem tall der gjennomsnittet er 10, og der **fire** av tallene er mindre enn 10. Kan alle fem være mindre enn 10? Forklar.", "For eksempel 5, 6, 7, 8 og 24 (sum 50). Alle fem kan ikke være mindre enn 10, for da blir summen mindre enn 50."),
      O(5, "Lag et regneark (på papir eller på en maskin) for en kiosk med fire varer: innkjøpspris, salgspris, antall solgt og fortjeneste. Skriv formlene. Hvilken vare tjener dere mest på? Er det den med høyest pris?", "Fortjenesten per vare er (salgspris − innkjøpspris) · antall. Med innkjøp i B, salg i C og antall i D er formelen i E2: =(C2-B2)\\*D2. Ofte er det en billig vare som selges i store mengder, som gir mest.")
    ] },

  { navn: "Siste slag: Gå baklengs", ferd: [], km: "KM13276 KM13277",
    inn: [
`Noen oppgaver forteller deg hvordan det **endte**, og spør hvordan det begynte. Da er det tungvint å gjette. **Start i enden, og gjør det motsatte av alt som skjedde.** Det er det du gjør når du løser en likning, men det virker også når det er for mye til å skrive som likning.`,
      { eks: "Levi har en pose minigolfballer. Han gir halvparten til Adil. Så finner han 4 baller i en busk. Så gir han bort en tredel av det han har. Nå er det 12 igjen. Hvor mange var det først?", f: svg(600, 104, ["?", "?", "18", "12"].map((t, i) => R(10 + i * 156, 32, 78, 46, "turkis", { o: .18, r: 10 }) + TX(49 + i * 156, 62, ["28", "14", "18", "12"][i] && ["?", "?", "?", "12"][i], { s: 22, v: 800 })).join("") + ["halvparten bort", "+ 4", "en tredel bort"].map((t, i) => L(92 + i * 156, 55, 160 + i * 156, 55, { pil: true, b: 2.4, f: "rod" }) + TX(126 + i * 156, 44, ["halvparten", "+ 4", "en tredel"][i], { s: 13, f: "rod" }) + (i === 1 ? "" : TX(126 + i * 156, 74, "bort", { s: 13, f: "rod" }))).join(""), "Fire ruter på rad med piler mellom: halvparten bort, pluss 4, en tredel bort. Bare den siste ruta er kjent: 12", 600), los: ["Etter at en tredel er borte, er **to tredeler** igjen. To tredeler er 12, så én tredel er 6. Før det var det 18.", "Før Levi fant 4, var det 18 − 4 = 14.", "14 er halvparten. Først var det **28 baller**.", "Kontroll framover: 28, 14, 18, og en tredel av 18 er 6. 18 − 6 = 12."] },
`Legg merke til kontrollen. Når du har gått baklengs, er det lett å gå **framover** og se om du ender riktig sted. Det er en prøve, akkurat som for likninger.

Adil stikker armen inn i det midterste røret på bane 4 for å fjerne en gammel fuglerede. Der inne, tapet fast til rørveggen, sitter lapp nummer fire.`,
      LAPP("D", "Inne i 10-poengsrøret på bane 4", "D er antall vegger i Sneglehuset.\n\n3 · D + 2 · (7 − 4) = 30\n\nHusk rekkefølgen."),
      { tenk: "Finn D, og skriv tallet på planen din. Den første veggen er 4 m, og hver ny vegg er 40 cm kortere enn den forrige. Hvor lang er den siste veggen?", svar: "Parentesen er 3, og 2 · 3 = 6. Da er 3 · D + 6 = 30, 3 · D = 24 og **D = 8**. Det er sju steg fra den første til den åttende veggen: 400 − 7 · 40 = 120 cm. Den siste er 1,2 m." },
      { gjor: "Den ene tenker på et tall og gjør fire ting med det, for eksempel ganger med 3, legger til 5, deler på 2 og trekker fra 1. Skriv ned stegene, men hold starttallet hemmelig. De andre får stegene og det som kom ut til slutt, og går baklengs. Hvem finner tallet først?\n\nPrøv også steget «trekk fra halvparten». Hva er det motsatte av det? Og hvorfor kan ingen gå baklengs når ett av stegene er «gang med 0»?", navn: "Fire steg tilbake" }
    ],
    oppg: [
      O(1, "Jeg tenker på et tall. Jeg dobler det og trekker fra 5. Da får jeg 9. Hva er tallet?", "9 + 5 = 14, og 14 : 2 = 7."),
      O(2, "Skriv 36 som et produkt av primtall. Bruk det til å finne alle faktorene.", "36 = 2 · 2 · 3 · 3. Faktorene er 1, 2, 3, 4, 6, 9, 12, 18 og 36."),
      O(2, "Bussen kjører fra Furumo. På det første stoppet går halvparten av. På det andre går 5 på, og på det tredje går 3 av. Nå er det 14 passasjerer. Hvor mange var det da bussen startet?", "Baklengs: 14 + 3 = 17, 17 − 5 = 12 og 12 · 2 = 24. Kontroll: 24, 12, 17, 14."),
      O(3, "Skriv som en likning, og løs den.\na) Et tall ganges med 4. Så trekkes 6 fra, og svaret er 22.\nb) Et tall deles på 3. Så legges 5 til, og svaret er 9.", "a) 4x − 6 = 22. 4x = 28, så x = 7.\nb) x : 3 + 5 = 9. x : 3 = 4, så x = 12."),
      O(3, "Hodan må være på Furumo kl. 16.00. Det er 6 km, og Hodan sykler 15 km/t. Først skal hun lufte hunden i 25 minutter. Når må hun begynne på hundeturen?", "6 : 15 = 0,4 timer = 24 minutter. 24 + 25 = 49 minutter før 16.00 er 15.11."),
      O(4, "Finn feilen. Et tall ble først ganget med 3, og så ble 2 lagt til. Svaret ble 20. Adil går baklengs: «20 : 3 er omtrent 6,7. Så trekker jeg fra 2 og får 4,7.»", "Han må begynne med det som skjedde **sist**: 20 − 2 = 18, og 18 : 3 = 6. Kontroll: 6 · 3 + 2 = 20."),
      O(4, "To spillere bytter på å ta 1, 2 eller 3 klosser fra en haug på 12. Den som tar den **siste** klossen, vinner. Gå baklengs: Hvor mange klosser vil du at den andre skal ha foran seg? Hvem vinner når begge spiller perfekt?", "Er det 4 igjen til den andre, vinner du uansett hva som skjer. Det samme gjelder 8 og 12. Den som må begynne med 12, taper mot en som alltid fyller opp til 4. Den som spiller som nummer to, vinner."),
      O(5, "Levi har noen penger. Hver dag bruker han halvparten av det han har, og så 10 kr til. Etter tre dager er det ingenting igjen. Hvor mye hadde han først?", "Baklengs for hver dag: Legg til 10, og doble. 0 blir 20, 20 blir 60, og 60 blir 140. Levi hadde 140 kr."),
      O(5, "I et regneark står det =B2\\*2 i C2, =C2+6 i D2 og =D2/B2 i E2 (skråstreken betyr deling). Hodan skriver 3 i B2 og får 4 i E2.\na) Hva må stå i B2 for at det skal bli 5 i E2?\nb) Hva nærmer tallet i E2 seg når B2 blir veldig stort?", "E2 er (2 · B2 + 6) : B2. Med 3 blir det 12 : 3 = 4.\na) B2 = 2: (4 + 6) : 2 = 5.\nb) Det nærmer seg 2. Med 1000 i B2 er det 2006 : 1000 = 2,006. De 6 betyr mindre og mindre.")
    ] }
  ],
  sam: ["Regnerekkefølge: parenteser, så gange og dele, så pluss og minus. Er to like sterke, går du fra venstre.", "Et primtall har nøyaktig to faktorer. Alle andre tall større enn 1 kan deles opp i primtall.", "I en likning gjør du det samme på begge sider til x står alene. Sett alltid prøve.", "vei = fart · tid. Minutter må gjøres om til deler av en time: 30 min = 0,5 time.", "Gjennomsnitt er summen delt på antallet. I regneark starter alle formler med =.", "Vet du hvordan det endte, kan du gå baklengs og gjøre det motsatte."] }
])];
}
