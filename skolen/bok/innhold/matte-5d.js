/* Matte 5, kapittel 6 og 7: likninger og ukjente tall, og figurer og mål. Figurene og hjelperne ligger i matte-5.js. */
{
const { fr, bl, M, FR, O, TX, G, R, P, C, svg, BR, TB, stang, linje, stilt, gradskive, vinkel, grunnriss, logg, rens, boks, fjell, himmel, rekka } = BOKER["matte-5"].hent();
const HV = "var(--kort)", V = (v, h, o) => F.vekt(v.map(String), h.map(String), o);
/* Kapittelbildet: skålvekta med tre batteripakker og et lodd på den ene siden */
const skaalvekta = () => { const B = 640, H = 330, lodd = (x, y, b, h, t, f = "#c9a227") => `<rect x="${x - b * .22}" y="${y - h - 12}" width="${b * .44}" height="14" rx="4" fill="${f}" stroke="#1d1a2f" stroke-width="2"/><path d="M${x - b / 2} ${y}V${y - h + 8}q0 -8 8 -8h${b - 16}q8 0 8 8V${y}z" fill="${f}" stroke="#1d1a2f" stroke-width="2.4"/><text x="${x}" y="${y - h / 2 + 7}" font-size="${b > 44 ? 18 : 14}" font-weight="800" text-anchor="middle" fill="#1d1a2f">${t}</text>`, pakke = x => `<rect x="${x - 27}" y="130" width="54" height="46" rx="4" fill="#3d7fd6" stroke="#1d1a2f" stroke-width="2.4"/><path d="M${x - 27} 145h54" stroke="#1d1a2f" stroke-width="2"/><text x="${x}" y="168" font-size="22" font-weight="800" font-style="italic" text-anchor="middle" fill="#fff">x</text><path d="M${x - 14} 130v-6h9v6M${x + 5} 130v-6h9v6" fill="#d9dde6" stroke="#1d1a2f" stroke-width="2"/>`;
  return svg(B, H, `<rect width="${B}" height="${H}" rx="12" fill="#efe3cf"/><rect y="284" width="${B}" height="46" fill="#b98d60"/><path d="M0 284H${B}" stroke="#1d1a2f" stroke-width="2.4"/><path d="M314 80h12v190h-12z" fill="#8a8fa3" stroke="#1d1a2f" stroke-width="2.4"/><path d="M250 286q0 -20 24 -20h92q24 0 24 20z" fill="#5b6075" stroke="#1d1a2f" stroke-width="2.4"/><path d="M150 84H490" stroke="#1d1a2f" stroke-width="12" stroke-linecap="round"/><path d="M150 84H490" stroke="#8a8fa3" stroke-width="7" stroke-linecap="round"/><circle cx="320" cy="84" r="14" fill="#c9a227" stroke="#1d1a2f" stroke-width="2.4"/><path d="M320 70V40" stroke="#c9402f" stroke-width="4"/><path d="M300 42q20 -12 40 0" fill="none" stroke="#1d1a2f" stroke-width="3"/><path d="M150 84L46 178M150 84L254 178M490 84L386 178M490 84L594 178" stroke="#1d1a2f" stroke-width="2.4"/><path d="M34 178H266q-10 34 -60 34H94q-50 0 -60 -34zM374 178H606q-10 34 -60 34H434q-50 0 -60 -34z" fill="#c4c9d8" stroke="#1d1a2f" stroke-width="2.6" stroke-linejoin="round"/>` + pakke(76) + pakke(134) + pakke(192) + lodd(241, 178, 40, 34, "100") + lodd(416, 178, 58, 52, "200") + lodd(474, 178, 46, 40, "100") + lodd(524, 178, 34, 28, "20", "#e2c766") + lodd(566, 178, 34, 28, "20", "#e2c766"), "En skålvekt i balanse. Til venstre ligger tre like pakker merket x og et lodd på 100 gram. Til høyre ligger lodd på 200, 100, 20 og 20 gram.", 640); };
/* Fyrstikkmønster: n kvadrater på rad. Den første i en egen farge */
const fyrstikker = (n, { forste = 4 } = {}) => { const s = 40, st = (x1, y1, x2, y2, f) => { const l = Math.hypot(x2 - x1, y2 - y1), a = [(x2 - x1) / l, (y2 - y1) / l]; return F.linje(x1 + a[0] * 5, y1 + a[1] * 5, x2 - a[0] * 5, y2 - a[1] * 5, { b: 4.5, f }) + `<circle cx="${rd(x1 + a[0] * 6)}" cy="${rd(y1 + a[1] * 6)}" r="4" fill="${FARGE.rod}"/>`; }; let u = ""; for (let i = 0; i < n; i++) { const x = 10 + i * s, f = i || forste === 1 ? "bla" : "oransje"; u += st(x, 10, x + s, 10, f) + st(x + s, 10, x + s, 10 + s, f) + st(x, 10 + s, x + s, 10 + s, f) + (i ? "" : st(x, 10, x, 10 + s, "oransje")); } return svg(20 + n * s, 20 + s, u, `${n} kvadrater på rad, lagt med ${3 * n + 1} fyrstikker`, 26 + n * s * 1.1); };
/* Trikset med et hemmelig tall: poser (det hemmelige tallet) og prikker */
const poser = (n, p) => { let u = ""; for (let i = 0; i < n; i++) u += `<path d="M${10 + i * 34} 34q-6 -18 6 -22l-3 -6h16l-3 6q12 4 6 22z" fill="${FARGE.gul}" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>` + TX(21 + i * 34, 30, "?", { s: 14, f: "#1d1a2f" }); const x0 = 14 + n * 34; for (let i = 0; i < p; i++) u += C(x0 + 5 + Math.floor(i / 2) * 15, 14 + (i % 2) * 15, 5.5, "bla", { w: 1.6 }); return svg(Math.max(44, x0 + Math.ceil(p / 2) * 15 + 4), 40, u, `${n} poser og ${p} prikker`, Math.max(50, (x0 + Math.ceil(p / 2) * 15) * 1.1)); };

BOKER["matte-5"].mer = [...(BOKER["matte-5"].mer || []), () => rens([
/* ==================== 6 LIKNINGER OG UKJENTE TALL ==================== */
{ navn: "Likninger og ukjente tall", f: skaalvekta(),
  laer: ["Bruke likhetstegnet riktig: like mye på begge sider", "Finne et ukjent tall ved å gå baklengs eller bruke en vekt", "Løse likninger, og teste om svaret stemmer", "Bruke bokstaver for tall og lage uttrykk til mønstre"],
  inn: [
    logg("Loggbok, 31 dager igjen", `Den digitale vekta er tom for strøm. (Ja, batteriene ligger i Fuglekongen.) Bjørk fant en gammel skålvekt på naturfagrommet. Den har ingen tall. Den bare vipper.

Sander skal finne ut hva en batteripakke veier. Vi har tre helt like pakker. Han la alle tre i den ene skåla, sammen med et lodd på 100 gram. I den andre la han lodd til det ble balanse: 200, 100, 20 og 20.

«Én pakke hadde vært lettere å veie,» sa Mei. «Ja,» sa Sander, «men lodda mine passet ikke.»`, "Skrevet av Johanne. Se bildet over."),
    `Hva veier én pakke? Du skal finne det ut uten å gjette. Tallet vi ikke vet, får et navn mens vi leter: **x**.`
  ],
  del: [
  { navn: "Finn det ukjente tallet", ferd: ["m5-ukjent"], km: "KM13274", antall: 1, inn: [
    `Hva betyr tegnet =? Mange tenker «her kommer svaret». Det gjør det ikke. Det betyr at det er **like mye på begge sider**, akkurat som en skålvekt som ikke vipper.`,
    { f: V([7, 5], [12]), t: "7 + 5 = 12. Men også 12 = 7 + 5, og 7 + 5 = 4 + 8." },
    { feil: "8 + 4 = ___ + 5: «Det skal stå 12, for 8 + 4 er 12.»", rett: "Setter du inn 12, er det 12 på den ene siden og 12 + 5 = 17 på den andre. Vekta vipper. Hele høyresiden skal være 12, så det mangler **7**.", f: V([8, 4], ["?", 5]) },
    `### Ta bort like mye

Nå legger vi en lukket eske på vekta. Vi vet ikke hva den veier, så vi kaller det x. Resten av lodda kjenner vi.`,
    { eks: "x + 5 = 12. Hva er x?", f: V(["x", 5], [12]), los: ["Vi vil ha esken alene. Ta bort loddet på 5.", "Da vipper vekta, hvis vi ikke tar bort 5 på den **andre** siden også: 12 − 5 = 7.", "Nå er det bare x på den ene siden og 7 på den andre. **x = 7**", "Test: 7 + 5 = 12. Det stemmer."] },
    { eks: "Tre like esker veier 18 til sammen. Hva veier én?", f: V(["x", "x", "x"], [18]), los: ["Eskene er like, så de må dele de 18 likt mellom seg.", "18 : 3 = 6", "**x = 6**"] },
    `### Baklengs

«Jeg tenker på et tall. Jeg ganger det med 3 og legger til 4. Da får jeg 19.» For å finne tallet spoler du filmen tilbake. Du begynner bakerst, og gjør **det motsatte** av hvert steg.`,
    { f: svg(480, 150, [[60, "?"], [240, "?"], [420, "19"]].map(([x, t], i) => R(x - 34, 52, 68, 46, i === 2 ? "gul" : HV, { r: 8, o: i === 2 ? .6 : 1 }) + TX(x, 82, t, { s: 22 })).join("") + F.bue(82, 48, 218, 48, 24, { f: "bla" }) + F.bue(262, 48, 398, 48, 24, { f: "bla" }) + TX(150, 26, "· 3", { s: 17, f: "bla" }) + TX(330, 26, "+ 4", { s: 17, f: "bla" }) + P("M398 104Q330 134 266 108", "none", { k: "rod", w: 3 }) + P("M274 102L264 107L272 117", "none", { k: "rod", w: 3 }) + P("M218 104Q150 134 86 108", "none", { k: "rod", w: 3 }) + P("M94 102L84 107L92 117", "none", { k: "rod", w: 3 }) + TX(330, 146, "− 4", { s: 17, f: "rod" }) + TX(150, 146, ": 3", { s: 17, f: "rod" }), "Tre ruter. Framover: gange med 3 og legge til 4 gir 19. Bakover: trekke fra 4 og dele på 3.", 480), t: "Framover (blått) og bakover (rødt)." },
    `Bakover: 19 − 4 = 15, og 15 : 3 = 5. Tallet var 5. Sjekk framover: 5 · 3 = 15, og 15 + 4 = 19.`,
    { tenk: "Hvorfor må vi ta bort 4 *før* vi deler på 3? Hva blir svaret hvis du gjør det i feil rekkefølge? Tenk på det med sokker og sko.", svar: "19 : 3 går ikke en gang opp. Det siste som ble gjort, må gjøres om først. Sokkene kommer på før skoene, men skoene må av før sokkene." },
    { eks: "Et rektangel er 9 cm langt. Omkretsen er 28 cm. Hvor bredt er det?", los: ["Omkretsen er to lengder og to bredder. De to lengdene er 18 cm.", "28 − 18 = 10 cm. Det er de to breddene til sammen.", "10 : 2 = **5 cm**", "Test: 9 + 5 + 9 + 5 = 28."] },
    { gjor: `Dette er et triks. Få en venn til å tenke på et tall og **ikke** si det. Så sier du:

1. Legg til 5.
2. Gang med 2.
3. Trekk fra 4.
4. Del på 2.
5. Trekk fra tallet du tenkte på.

«Nå har du 3!» Prøv med flere tall. Det blir alltid 3. Bildet under er hemmeligheten: Posen er tallet du ikke vet, og prikkene er enerne. Følg med på hva som skjer i hvert steg. Kan du lage et triks som alltid ender på 10?`, navn: "Tankeleseren", f: svg(480, 62, [[1, 5, "+ 5"], [2, 10, "· 2"], [2, 6, "− 4"], [1, 3, ": 2"], [0, 3, "− tallet"]].map(([n, p, t], i) => { const x = [4, 92, 214, 322, 412][i]; let u = TX(x, 14, t, { s: 13, a: "start", f: "rod" }); for (let k = 0; k < n; k++) u += `<path d="M${x + k * 24} 56q-4 -14 5 -17l-2 -5h12l-2 5q9 3 5 17z" fill="${FARGE.gul}" stroke="var(--ink)" stroke-width="1.8" stroke-linejoin="round"/>`; for (let k = 0; k < p; k++) u += C(x + n * 24 + 6 + Math.floor(k / 2) * 11, 40 + (k % 2) * 11, 4, "bla", { w: 1.4 }); return u; }).join(""), "Trikset vist med poser og prikker: 1 pose og 5 prikker, 2 poser og 10, 2 poser og 6, 1 pose og 3, og til slutt bare 3 prikker", 480) },
  ], oppg: [
    O(1, "Hvilket tall mangler? a) 8 + ___ = 21 b) ___ − 9 = 14 c) 6 · ___ = 54 d) ___ : 5 = 7", "a) 13 b) 23 c) 9 d) 35"),
    O(1, "Vekta er i balanse. Hva veier x?", "a) 14 − 6 = 8 b) 20 : 4 = 5", { f: `<div style="display:flex;gap:8px;flex-wrap:wrap;justify-content:center"><div style="flex:1 1 150px"><b>a</b>${V(["x", 6], [14])}</div><div style="flex:1 1 150px"><b>b</b>${V(["x", "x", "x", "x"], [20])}</div></div>` }),
    O(2, "Hvilket tall mangler? a) 9 + 6 = ___ + 3 b) 20 − 4 = 8 + ___ c) 5 · 4 = 2 · ___ d) ___ + 7 = 30 − 5", "a) 12 b) 8 c) 10 d) 18"),
    O(3, "Finn tallet. a) Jeg ganger med 4 og trekker fra 3. Da får jeg 25. b) Jeg deler på 2 og legger til 8. Da får jeg 14. c) Jeg legger til 6 og ganger med 5. Da får jeg 50.", "a) 28 : 4 = 7 b) 6 · 2 = 12 c) 50 : 5 − 6 = 4"),
    O(3, "Hvert tegn står for et tall. ▲ + ▲ + ▲ = 24 og ▲ + ● = 15. Hva er ▲, og hva er ●?", "▲ = 8 og ● = 7"),
    O(4, "Et rektangel er dobbelt så langt som det er bredt. Omkretsen er 36 cm. Hvor langt og bredt er det?", "Omkretsen er seks bredder: 36 : 6 = 6. Det er 6 cm bredt og 12 cm langt."),
    O(5, "Lag ditt eget «tenk på et tall»-triks med minst fire steg, der alle ender på det samme tallet. Tegn poser og prikker for å vise at det alltid virker.", "For eksempel: Legg til 10, gang med 2, trekk fra 10, del på 2, trekk fra tallet. Poser og prikker: 1 og 10, 2 og 20, 2 og 10, 1 og 5, og til slutt 5.", { linjer: 5 })
  ] },

  { navn: "Likninger", ferd: ["m5-likning"], km: "KM13274", antall: 1, inn: [
    `På vekta til Sander ligger tre pakker og 100 gram på den ene siden, og 340 gram på den andre. Med symboler:

$$3x+100=340$$

Et slikt stykke, med likhetstegn og et ukjent tall, heter en **likning**. *3x* er en kortere måte å skrive 3 · x på: tre like pakker. Å **løse** likningen er å finne tallet som gjør at det stemmer.`,
    { eks: "Løs likningen 3x + 100 = 340.", f: V(["x", "x", "x", 100], [340]), los: ["Vi vil ha pakkene alene. Ta bort 100 på **begge** sider: 3x = 240.", "Tre like pakker veier 240. Del på 3 på begge sider: x = 80.", "Test ved å sette inn: 3 · 80 + 100 = 240 + 100 = 340. Det stemmer.", "Én batteripakke veier **80 gram**."] },
    { regel: `**Gjør det samme på begge sider**, til x står alene.

1. Ta først bort det som ligger utenfor eskene (pluss og minus).
2. Del så på antallet esker.
3. Sett tallet inn i likningen og se om det stemmer.`, navn: "Slik løser du en likning" },
    { feil: "4x + 6 = 30. «4x = 30, så jeg deler på 4.» Eller: «4x = 36, for jeg flyttet 6 over.»", rett: "I begge tilfellene er det bare gjort noe på **én** side, eller gjort ulike ting på hver side. Tar du bort 6 til venstre, må du ta bort 6 til høyre også: 4x = 24, og x = **6**. Hadde du testet svaret, ville du oppdaget feilen selv." },
    `### Å teste er å sette inn

Du trenger ikke kunne løse en likning for å sjekke et svar. Er x = 5 en løsning av 3x + 2 = 14? Bytt ut x med 5: 3 · 5 + 2 = 17. Nei. Med 4 blir det 3 · 4 + 2 = 14. Ja.

Sånn kan du også *finne* løsningen når du står fast: Prøv et tall, se om det ble for mye eller for lite, og prøv igjen.`,
    { eks: "Finn x ved å prøve: 7x − 9 = 40", f: F.tabell([["x", "7x − 9", "Er det 40?"], ["5", "35 − 9 = 26", "for lite"], ["8", "56 − 9 = 47", "for mye"], ["7", "49 − 9 = 40", "ja!"]]), los: ["Med 5 ble det for lite, og med 8 for mye. Da ligger svaret mellom.", "7 passer. **x = 7**", "Med regelen: Legg til 9 på begge sider, 7x = 49, og del på 7."] },
    `### Fra fortelling til likning

Inngangen til klatreparken koster 45 kr. Hver tur koster x kr. Emil tar fem turer og betaler 120 kr i alt. Hva koster en tur?

Fem turer er 5x. Så kommer inngangen i tillegg, og alt sammen skal bli 120:`,
    { eks: "5x + 45 = 120", f: svg(470, 86, [0, 1, 2, 3, 4].map(i => R(10 + i * 56, 30, 56, 38, "turkis", { o: .55 }) + TX(38 + i * 56, 55, "x", { s: 18 })).join("") + R(290, 30, 168, 38, "gul", { o: .55 }) + TX(374, 55, "45") + P("M11 24v-7H457v7", "none") + TX(234, 13, "120", { s: 15 }), "En stang på 120 som består av fem biter x og en bit på 45", 460), los: ["Trekk fra 45 på begge sider: 5x = 75.", "Del på 5: x = 15.", "En tur koster **15 kr**. Test: 5 · 15 + 45 = 75 + 45 = 120."] },
    { eks: "Hva med disse: a) x − 14 = 20 b) x : 6 = 7", los: ["Gjør alltid det motsatte. I a er det trukket fra 14, så vi legger til 14 på begge sider: **x = 34**.", "I b er det delt på 6, så vi ganger med 6 på begge sider: **x = 42**.", "Test: 34 − 14 = 20 og 42 : 6 = 7."] },
    { visste: "Likhetstegnet er bare fra 1557. Da ble den walisiske legen og mattelæreren Robert Recorde lei av å skrive «er lik» hele tiden. Han valgte to like lange streker, for, som han skrev, ingen to ting kan være likere." },
    { tenk: "På denne vekta er det esker på **begge** sider. Hvordan kan du finne x?", f: V(["x", "x", "x", 2], ["x", 10]), svar: "Ta bort én eske på hver side. Da er det 2x + 2 = 10 igjen. Ta bort 2: 2x = 8. x = 4. Test: 3 · 4 + 2 = 14 og 4 + 10 = 14." }
  ], oppg: [
    O(1, "Løs likningene. a) x + 9 = 15 b) 7x = 42 c) x − 5 = 11 d) x : 3 = 8", "a) x = 6 b) x = 6 c) x = 16 d) x = 24"),
    O(1, "Er x = 4 en løsning? Sett inn og sjekk. a) 5x + 1 = 21 b) 2x + 6 = 16 c) 30 − x = 26", "a) ja b) nei, det blir 14 c) ja"),
    O(2, "Løs likningene, og test svaret. a) 2x + 5 = 17 b) 6x − 8 = 34 c) 10x + 30 = 100", "a) x = 6 b) x = 7 c) x = 7"),
    O(3, "Lag en likning til hver fortelling, og løs den. a) Lea kjøper fire like penner og en viskelærpakke til 22 kr. Hun betaler 90 kr. b) Kasper hadde x kr. Så brukte han 65 kr og har 48 kr igjen.", "a) 4x + 22 = 90, x = 17 kr b) x − 65 = 48, x = 113 kr"),
    O(3, "Lag en fortelling som passer til 3x + 20 = 95. Løs den.", "x = 25. For eksempel: Leie av kano koster 20 kr i fast pris og x kr per time. Tre timer kostet 95 kr.", { linjer: 3 }),
    O(4, "Finn feilen i løsningen. Likning: 5x − 10 = 35. Steg 1: 5x = 25. Steg 2: x = 5.", "Det er trukket fra 10 i stedet for lagt til. 5x = 45, og x = 9. Test: 45 − 10 = 35."),
    O(5, "Jorunn er x år. Broren hennes er tre år eldre, og søsteren er dobbelt så gammel som Jorunn. Til sammen er de 43 år. a) Skriv en likning. b) Hvor gamle er de?", "a) x + (x + 3) + 2x = 43, altså 4x + 3 = 43 b) x = 10. Jorunn er 10, broren 13 og søsteren 20.")
  ] },

  { navn: "Bokstaver for tall", ferd: ["m5-variabler"], km: "KM13274", antall: 1, inn: [
    `I en likning er x ett bestemt tall som vi leter etter. Men en bokstav kan også stå for et tall som *får lov til å variere*. Da kaller vi den en **variabel**.

Ballongen stiger 300 meter i minuttet. Etter 2 minutter er den 300 · 2 meter oppe. Etter 5 minutter er den 300 · 5. Etter 40 minutter: 300 · 40. Vi kan skrive hele lista på én linje. La *t* være antall minutter:`,
    { tab: [["Minutter", "Høyde"], ["2", "300 · 2 = 600 m"], ["5", "300 · 5 = 1500 m"], ["40", "300 · 40 = 12 000 m"], ["*t*", "**300 · *t***"]], t: "300 · t er et uttrykk. Det er svaret på alle spørsmålene på én gang." },
    `**300 · t** er et **uttrykk**. Det har ikke noe likhetstegn, og det kan ikke «løses». Det venter bare på et tall. Gangetegnet foran bokstaven kan vi droppe: 300t.`,
    { eks: "Hva er 3x + 2 når x = 4? Og når x = 10?", los: ["3x er 3 · x. Bytt ut x med 4: 3 · 4 + 2.", "Ganging først: 12 + 2 = **14**.", "Med 10: 3 · 10 + 2 = **32**."] },
    { feil: "«Når x = 4, er 3x = 34.»", rett: "Det ser slik ut hvis du bare setter fireren rett inn. Men det er et usynlig gangetegn der: 3x = 3 · 4 = **12**." },
    `### Fra ord til uttrykk

La x være alderen din. Da er broren som er to år eldre, x + 2. Bestemoren som er seks ganger så gammel, er 6x. Den lille søsteren som er halvparten så gammel, er x : 2.`,
    { eks: "Et stativ for sparkesykler tar 15 kr for å låse opp og 3 kr per minutt. Lag et uttrykk for prisen, og finn prisen for 12 minutter.", los: ["La m være antall minutter. Minuttene koster 3 · m.", "Opplåsingen kommer i tillegg, og bare én gang: **3m + 15**.", "Sett inn 12: 3 · 12 + 15 = 36 + 15 = **51 kr**."] },
    `### Mønstre

Legg kvadrater på rad med fyrstikker. Hvor mange trengs?`,
    { rad: [[1, "4"], [2, "7"], [3, "10"]].map(([n, t]) => ({ f: fyrstikker(n), t: `${n}: **${t}** fyrstikker` })) },
    `Hver gang vi legger til et kvadrat, trengs det 3 nye (blå), for den ene siden er der fra før. Det gir oss to måter å tenke på:

- Den første tar 4, og så er det 3 til for hver av de andre.
- Tenk at det ligger **én** fyrstikk helt til venstre. Da trenger *alle* kvadratene 3 hver.

Den siste er lettest å skrive: For x kvadrater er det **3x + 1** fyrstikker. Test: 3 · 3 + 1 = 10. Ja. Hundre kvadrater? 3 · 100 + 1 = 301, og vi slapp å tegne dem.`,
    { eks: "Du har 61 fyrstikker. Hvor mange kvadrater på rad kan du lage?", los: ["Nå vet vi *svaret* på uttrykket, og leter etter x. Da er det blitt en likning: 3x + 1 = 61.", "Trekk fra 1: 3x = 60. Del på 3: x = 20.", "**20 kvadrater**"] },
    { gjor: `Lag et eget mønster med fyrstikker, knapper eller klosser som vokser på samme måte hver gang. Legg de tre første figurene.

Bytt plass. Den andre skal finne ut hvor mange som trengs til figur nummer 4, nummer 10 og nummer 100, og prøve å skrive det med x. Vanskelig? Spør: Hvor mye *øker* det hver gang? Hva var det *før* den første?`, navn: "Mønstermaker" },
    { tenk: `**Sjekkpunkt 6.** En liter helium løfter omtrent ett gram. Ballongen må løfte seg selv (600 g), lasten (1200 g) og litt ekstra for å stige raskt (600 g). La x være antall liter helium. Sett opp en likning, og løs den. Hva koster gassen når en liter koster 1 krone?`, svar: `Alt den skal løfte, er 600 + 1200 + 600. Likning: x = 2400, eller x − 600 = 1200 + 600 hvis vi trekker fra ballongen først. Begge gir 2400 liter, og det koster 2400 kr.` }
  ], oppg: [
    O(1, "Hva blir uttrykket når x = 6? a) x + 8 b) 5x c) 2x + 3 d) 20 − x", "a) 14 b) 30 c) 15 d) 14"),
    O(2, "Skriv et uttrykk. a) Prisen for x bolleposer til 38 kr hver. b) Alderen til en som er 4 år yngre enn deg, når du er x år. c) x kroner delt likt på 3. d) Omkretsen av et kvadrat der sidene er x cm.", "a) 38x b) x − 4 c) x : 3 d) 4x"),
    O(3, "Trekanter på rad med fyrstikker. a) Hvor mange fyrstikker er det i figur 4? b) Lag et uttrykk for figur nummer x. c) Hvor mange trengs til figur 50?", "a) 9 b) 2x + 1 c) 101", { f: svg(420, 78, [1, 2, 3].map((n, j) => { const x0 = [14, 116, 256][j]; let u = ""; const p = i => [x0 + i * 26, i % 2 ? 12 : 57]; for (let i = 0; i < n; i++) u += [[i, i + 1], [i, i + 2], ...(i === n - 1 ? [[i + 1, i + 2]] : [])].map(([a, b]) => F.linje(...p(a), ...p(b), { b: 4, f: "bla" })).join(""); return u + TX(x0 + (n + 1) * 13, 76, ["Figur 1", "Figur 2", "Figur 3"][j], { s: 13 }); }).join(""), "Tre figurer med en, to og tre trekanter på rad. De bruker 3, 5 og 7 fyrstikker.", 420) }),
    O(3, "Sjakklubben A koster 20 kr i måneden. Sjakklubben B koster 60 kr å melde seg inn i, og så 5 kr i måneden. a) Skriv et uttrykk for hver. b) Hva koster de etter 3 måneder? c) Når er de like dyre?", "a) 20x og 60 + 5x b) 60 kr og 75 kr c) Etter 4 måneder: 80 kr"),
    O(4, "Finn feilen. «Seks elever får x drops hver, og det er 4 igjen. Uttrykket er 10x.»", "De 4 som er igjen, er ikke drops til hver. Uttrykket er 6x + 4. Du kan ikke slå sammen 6x og 4, for de betyr ulike ting."),
    O(5, "Bord settes på rad i en lang rekke. Rundt ett bord er det plass til 4. Rundt to bord ved siden av hverandre er det plass til 6, og rundt tre er det plass til 8. a) Lag et uttrykk for x bord. b) Hvor mange bord trengs til 30 personer? c) Er det bedre å lage to rekker?", "a) 2x + 2 b) 2x + 2 = 30, x = 14 bord c) To rekker trenger bare 13 bord til 30 personer (to ender til gir plass til to flere): for eksempel 7 bord (16 plasser) og 6 bord (14 plasser).")
  ] }
  ],
  sam: [
    "**=** betyr at det er like mye på begge sider.",
    "Gå **baklengs** fra svaret, og gjør det motsatte av hvert steg.",
    "En **likning** har et likhetstegn og et ukjent tall. Gjør det samme på begge sider til x står alene.",
    "**Test** svaret: Sett tallet inn i likningen og se om det stemmer.",
    "En **variabel** er en bokstav som står for et tall som kan byttes ut. 3x betyr 3 · x.",
    "Et **uttrykk**, som 3x + 1, gir svaret for alle tall på én gang."
  ] },
