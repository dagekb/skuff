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
    { tab: [["Minutter", "Høyde"], ["2", "300 · 2 = 600 m"], ["5", "300 · 5 = 1500 m"], ["40", "300 · 40 = 12 000 m"], ["*t*", "300 · *t*"]], t: "300 · t er et uttrykk. Det er svaret på alle spørsmålene på én gang." },
    `300 · *t* er et **uttrykk**. Det har ikke noe likhetstegn, og det kan ikke «løses». Det venter bare på et tall. Gangetegnet foran bokstaven kan vi droppe: 300t.`,
    { eks: "Hva er 3x + 2 når x = 4? Og når x = 10?", los: ["3x er 3 · x. Bytt ut x med 4: 3 · 4 + 2.", "Ganging først: 12 + 2 = **14**.", "Med 10: 3 · 10 + 2 = **32**."] },
    { feil: "«Når x = 4, er 3x = 34.»", rett: "Det ser slik ut hvis du bare setter fireren rett inn. Men det er et usynlig gangetegn der: 3x = 3 · 4 = **12**." },
    `### Fra ord til uttrykk

La x være alderen din. Da er broren som er to år eldre, x + 2. Bestemoren som er seks ganger så gammel, er 6x. Den lille søsteren som er halvparten så gammel, er x : 2.`,
    { eks: "En leiesykkel i byen koster 15 kr å låse opp og så 3 kr per minutt. Lag et uttrykk for prisen, og finn prisen for 12 minutter.", los: ["La m være antall minutter. Minuttene koster 3 · m.", "Opplåsingen kommer i tillegg, og bare én gang: **3m + 15**.", "Sett inn 12: 3 · 12 + 15 = 36 + 15 = **51 kr**."] },
    `### Mønstre

Legg kvadrater på rad med fyrstikker. Hvor mange trengs?`,
    { rad: [[1, "4"], [2, "7"], [3, "10"]].map(([n, t]) => ({ f: fyrstikker(n), t: `${n}: **${t}** fyrstikker` })) },
    `Hver gang vi legger til et kvadrat, trengs det 3 nye (blå), for den ene siden er der fra før. Det gir oss to måter å tenke på:

- Den første tar 4, og så er det 3 til for hver av de andre.
- Tenk at det ligger **én** fyrstikk helt til venstre. Da trenger *alle* kvadratene 3 hver.

Den siste er lettest å skrive: For x kvadrater er det **3x + 1** fyrstikker. Test: 3 · 3 + 1 = 10. Ja. Hundre kvadrater? 3 · 100 + 1 = 301, og vi slapp å tegne dem.`,
    { eks: "Du har 61 fyrstikker. Hvor mange kvadrater på rad kan du lage?", los: ["Nå vet vi *svaret* på uttrykket, og leter etter x. Da er det blitt en likning: 3x + 1 = 61.", "Trekk fra 1: 3x = 60. Del på 3: x = 20.", "**20 kvadrater**"] },
    { visste: "Hvorfor akkurat x? Det var franskmannen René Descartes som gjorde det vanlig, i en bok fra 1637. Han brukte de siste bokstavene i alfabetet (x, y, z) for tall han lette etter, og de første (a, b, c) for tall han kjente. Du kan bruke hvilken bokstav du vil. Den må bare bety det samme hele veien." },
    { gjor: `Lag et eget mønster med fyrstikker, knapper eller klosser som vokser på samme måte hver gang. Legg de tre første figurene.

Bytt plass. Den andre skal finne ut hvor mange som trengs til figur nummer 4, nummer 10 og nummer 100, og prøve å skrive det med x. Vanskelig? Spør: Hvor mye *øker* det hver gang? Hva var det *før* den første?`, navn: "Mønstermaker" },
    { tenk: `**Sjekkpunkt 6.** En liter helium løfter omtrent ett gram. Ballongen må løfte seg selv (600 g), lasten (1200 g) og litt ekstra for å stige raskt (600 g). La x være antall liter helium. Sett opp en likning, og løs den. Hva koster gassen når en liter koster 1 krone?`, svar: `Alt den skal løfte, er 600 + 1200 + 600. Likning: x = 2400, eller x − 600 = 1200 + 600 hvis vi trekker fra ballongen først. Begge gir 2400 liter, og det koster 2400 kr.` }
  ], oppg: [
    O(1, "Hva blir uttrykket når x = 6? a) x + 8 b) 5x c) 2x + 3 d) 20 − x", "a) 14 b) 30 c) 15 d) 14"),
    O(2, "Skriv et uttrykk. a) Prisen for x bolleposer til 38 kr hver. b) Alderen til en som er 4 år yngre enn deg, når du er x år. c) x kroner delt likt på 3. d) Omkretsen av et kvadrat der sidene er x cm.", "a) 38x b) x − 4 c) x : 3 d) 4x"),
    O(2, "Fuglekongen er x meter over bakken. a) Hva betyr x + 300? b) Hva betyr x : 2? c) Hva er x når x + 300 = 1500?", "a) 300 meter høyere opp, altså der den er ett minutt senere. b) Halvparten så høyt. c) 1200"),
    O(3, "Trekanter på rad med fyrstikker. a) Hvor mange fyrstikker er det i figur 4? b) Lag et uttrykk for figur nummer x. c) Hvor mange trengs til figur 50?", "a) 9 b) 2x + 1 c) 101", { f: svg(420, 78, [1, 2, 3].map((n, j) => { const x0 = [14, 116, 256][j]; let u = ""; const p = i => [x0 + i * 26, i % 2 ? 12 : 57]; for (let i = 0; i < n; i++) u += [[i, i + 1], [i, i + 2], ...(i === n - 1 ? [[i + 1, i + 2]] : [])].map(([a, b]) => F.linje(...p(a), ...p(b), { b: 4, f: "bla" })).join(""); return u + TX(x0 + (n + 1) * 13, 76, ["Figur 1", "Figur 2", "Figur 3"][j], { s: 13 }); }).join(""), "Tre figurer med en, to og tre trekanter på rad. De bruker 3, 5 og 7 fyrstikker.", 420) }),
    O(3, "Sjakklubben A koster 20 kr i måneden. Sjakklubben B koster 60 kr å melde seg inn i, og så 5 kr i måneden. a) Skriv et uttrykk for hver. b) Hva koster de etter 3 måneder? c) Når er de like dyre?", "a) 20x og 60 + 5x b) 60 kr og 75 kr c) Etter 4 måneder: 80 kr"),
    O(4, "Finn feilen. «Seks elever får x drops hver, og det er 4 igjen. Uttrykket er 10x.»", "De 4 som er igjen, er ikke drops til hver. Uttrykket er 6x + 4. Du kan ikke slå sammen 6x og 4, for de betyr ulike ting."),
    O(5, "Bord settes på rad i en lang rekke. Rundt ett bord er det plass til 4. Rundt to bord ved siden av hverandre er det plass til 6, og rundt tre er det plass til 8. a) Lag et uttrykk for x bord. b) Hvor mange bord trengs til 30 personer? c) Er det bedre å lage to rekker?", "a) 2x + 2 b) 2x + 2 = 30, x = 14 bord c) To rekker trenger bare 13 bord til 30 personer (to ender til gir plass til to flere): for eksempel 7 bord (16 plasser) og 6 bord (14 plasser).")
  ] }
  ],
  samf: (() => { const bit = (x, y, b, t, f) => R(x, y, b, 27, f, { o: .45 }) + TX(x + b / 2, y + 19.5, t, { s: 15, v: 700 }), X = [0, 80, 160], rad = (y, n, lodd, h, l) => X.slice(0, n).map(x => bit(12 + x, y, 80, "x", "lilla")).join("") + (lodd ? bit(252, y, 100, "100", "oransje") : "") + bit(12, y + 27, h, String(h), "gul") + TX(386, y + 33, l, { s: 18, a: "start", v: 700 }), pil = (y, t) => F.linje(400, y, 400, y + 26, { f: "rod", b: 2.6, pil: true }) + TX(416, y + 18, t, { s: 14.5, a: "start", f: "rod", v: 700 });
    return svg(560, 262, rad(6, 3, true, 340, "3x + 100 = 340") + pil(56, "−100 på begge sider") + rad(104, 3, false, 240, "3x = 240") + pil(154, ": 3 på begge sider") + rad(202, 1, false, 80, "x = 80"), "Likningen 3x pluss 100 er lik 340 løst i to steg. Først trekkes 100 fra på begge sider, og så deles begge sider på 3. x er 80.", 560); })(),
  sam: [
    "**=** betyr at det er like mye på begge sider.",
    "Gå **baklengs** fra svaret, og gjør det motsatte av hvert steg.",
    "En **likning** har et likhetstegn og et ukjent tall. Gjør det samme på begge sider til x står alene.",
    "**Test** svaret: Sett tallet inn i likningen og se om det stemmer.",
    "En **variabel** er en bokstav som står for et tall som kan byttes ut. 3x betyr 3 · x.",
    "Et **uttrykk**, som 3x + 1, gir svaret for alle tall på én gang."
  ] },
/* ==================== 7 FIGURER OG MÅL ==================== */
{ navn: "Figurer og mål", f: (() => { const B = 640, H = 340, S = 3, X = x => 214 + x * S, Y = y => 40 + y * S, iso = "#fbfbf7";
    const flate = (x, y, b, h) => `<rect x="${X(x)}" y="${Y(y)}" width="${b * S}" height="${h * S}" fill="${iso}" stroke="#1d1a2f" stroke-width="2.4"/>`;
    let prikk = ""; for (let i = 0; i < 90; i++) prikk += `<circle cx="${rd(X((i * 37) % 69 + .5))}" cy="${rd(Y((i * 53) % 79 + .5))}" r="1.6" fill="#dfe3e8"/>`;
    const net = `M${X(20)} ${Y(0)}H${X(50)}V${Y(20)}H${X(70)}V${Y(40)}H${X(50)}V${Y(80)}H${X(20)}V${Y(40)}H${X(0)}V${Y(20)}H${X(20)}z`;
    return svg(B, H, `<defs><clipPath id="m5bord"><rect width="${B}" height="${H}" rx="12"/></clipPath><clipPath id="m5net"><path d="${net}"/></clipPath></defs><g clip-path="url(#m5bord)"><rect width="${B}" height="${H}" fill="#c99a68"/>` + [60, 128, 196, 262, 318].map((y, i) => `<path d="M0 ${y}q160 ${i % 2 ? 10 : -10} 320 0t320 0" fill="none" stroke="#b07f4e" stroke-width="2"/>`).join("") + `<path d="${net}" fill="#7a5a3a" opacity=".35" transform="translate(6 7)"/><path d="${net}" fill="${iso}"/><g clip-path="url(#m5net)">${prikk}</g><path d="${net}" fill="none" stroke="#1d1a2f" stroke-width="2.6"/><path d="M${X(20)} ${Y(20)}H${X(50)}M${X(20)} ${Y(40)}H${X(50)}M${X(20)} ${Y(60)}H${X(50)}M${X(20)} ${Y(20)}V${Y(40)}M${X(50)} ${Y(20)}V${Y(40)}" stroke="#2f7ad8" stroke-width="2.4" stroke-dasharray="8 6"/>` + TX(X(35), Y(-3), "30 cm", { s: 17, v: 800, f: "#1d1a2f" }) + TX(X(60), Y(17), "20 cm", { s: 17, v: 800, f: "#1d1a2f" }) + TX(X(55), Y(53), "20 cm", { s: 17, v: 800, f: "#1d1a2f", a: "start" })
      /* gradskive */ + `<g transform="translate(118 250) rotate(-12)"><path d="M-92 0A92 92 0 0 1 92 0z" fill="#bfe3f7" fill-opacity=".85" stroke="#1d1a2f" stroke-width="2.4"/>${Array.from({ length: 19 }, (_, i) => { const a = i * Math.PI / 18, r = i % 3 ? 82 : 74; return `<path d="M${rd(92 * Math.cos(a))} ${rd(-92 * Math.sin(a))}L${rd(r * Math.cos(a))} ${rd(-r * Math.sin(a))}" stroke="#1d1a2f" stroke-width="1.8"/>`; }).join("")}<path d="M-30 0A30 30 0 0 1 30 0" fill="none" stroke="#1d1a2f" stroke-width="1.8"/><circle r="3" fill="#1d1a2f"/></g>`
      /* linjal */ + `<g transform="translate(470 296) rotate(-7)"><rect x="-4" y="0" width="164" height="26" fill="#f2c94c" stroke="#1d1a2f" stroke-width="2.4"/>${Array.from({ length: 16 }, (_, i) => `<path d="M${6 + i * 10} 0v${i % 5 ? 7 : 13}" stroke="#1d1a2f" stroke-width="1.6"/>`).join("")}</g>`
      /* kniv */ + `<g transform="translate(520 92) rotate(38)"><path d="M0 -7h70q12 0 12 7t-12 7H0z" fill="#d8452f" stroke="#1d1a2f" stroke-width="2.4"/><path d="M0 -6H-30L-16 7H0z" fill="#d9dde6" stroke="#1d1a2f" stroke-width="2"/><rect x="24" y="-3" width="22" height="6" rx="3" fill="#1d1a2f"/></g>`
      /* tape */ + `<circle cx="572" cy="226" r="34" fill="#8a8fa3" stroke="#1d1a2f" stroke-width="2.6"/><circle cx="572" cy="226" r="19" fill="#c99a68" stroke="#1d1a2f" stroke-width="2.4"/><path d="M572 260H628" stroke="#1d1a2f" stroke-width="7"/><path d="M572 260H640" stroke="#8a8fa3" stroke-width="3.4"/>`
      /* blyant */ + `<g transform="translate(64 66) rotate(20)"><path d="M0 -6h86v12H0z" fill="#2f9e57" stroke="#1d1a2f" stroke-width="2.2"/><path d="M0 -6L-18 0L0 6z" fill="#f0d2a8" stroke="#1d1a2f" stroke-width="2" stroke-linejoin="round"/><path d="M-12 -2L-18 0L-12 2z" fill="#1d1a2f"/></g></g>`, "Et arbeidsbord sett ovenfra. Midt på ligger boksen skåret ut i ett flatt stykke isopor: fire rektangler under hverandre og et kvadrat på hver side. Rundt ligger gradskive, linjal, kniv, tape og blyant.", 640); })(),
  laer: ["Måle, tegne og regne ut vinkler i grader", "Finne omkrets og areal av figurer som er satt sammen av rektangler", "Velge riktig enhet og gjøre om mellom enheter"],
  inn: [
    logg("Loggbok, 25 dager igjen", `I dag skar vi isopor. Tuva hadde tegnet boksen brettet ut, så vi bare kunne skjære, brette og teipe. Se bildet over.

Det gikk nesten bra. Da vi teipet sammen den siste kanten, var det en sprekk i hjørnet som jeg kunne stikke en finger inn i. Der oppe er det minus 57 grader.

Tuva la gradskiva inntil hjørnet. «Femogåtti,» sa hun. «Det skulle vært nitti. Fem grader feil er alt som skal til.» Så gikk hun for å se om det var nok isopor igjen til en ny.`, "Skrevet av Johanne")
  ],
  del: [
  { navn: "Vinkler i grader", ferd: ["m5-vinkler"], antall: 1, inn: [
    `Still deg opp og snu deg helt rundt. Du har snudd deg **360 grader**, og vi skriver 360°. En snøbrettkjører som gjør en «three-sixty», har gjort akkurat det. Snur du deg halvveis, er det 180°, og en kvart runde er 90°.

En **vinkel** forteller hvor mye noe er snudd. Tenk deg at de to strekene begynte oppå hverandre, og at den ene har svingt ut:`,
    { rad: [[40, "**Spiss:** mindre enn 90°"], [90, "**Rett:** akkurat 90°, som hjørnet på et ark"], [135, "**Stump:** mellom 90° og 180°"]].map(([v, t]) => ({ f: vinkel(v, { b: 190, o: v > 90 ? [88, 104] : [36, 104], l: 92 }), t })) },
    { feil: "«Vinkel B er størst, for strekene er lengst.»", rett: "Begge vinklene er 40°. Strekene kan være så lange du vil. Det er bare **åpningen** mellom dem som teller, altså hvor mye den ene er snudd.", f: svg(400, 150, `<g transform="translate(0 20)">${F.linje(20, 100, 90, 100, { b: 3.4 })}${F.linje(20, 100, 20 + 70 * Math.cos(40 * Math.PI / 180), 100 - 70 * Math.sin(40 * Math.PI / 180), { b: 3.4 })}${TX(24, 40, "A", { s: 18 })}</g><g transform="translate(150 20)">${F.linje(20, 100, 230, 100, { b: 3.4 })}${F.linje(20, 100, 20 + 170 * Math.cos(40 * Math.PI / 180), 100 - 170 * Math.sin(40 * Math.PI / 180), { b: 3.4 })}${TX(24, 40, "B", { s: 18 })}</g>`, "To like store vinkler. A har korte streker, og B har lange.", 400) },
    `### Slik måler du

1. Legg midten av gradskiva på spissen av vinkelen (**toppunktet**).
2. Legg nullstreken langs det ene benet.
3. Følg skiva fra **0** og oppover til det andre benet. Les av.

Gradskiva har to tallrekker, for du kan begynne fra begge sider. Følg alltid den rekka som starter på 0 ved benet ditt.`,
    { eks: "Hvor stor er vinkelen?", f: gradskive(50), los: ["Det nederste benet ligger mot høyre. Der er 0 i den ytterste rekka.", "Følg den ytterste rekka oppover: 10, 20, 30, 40, 50.", "**50°**", "Sjekk: Vinkelen er spiss, så 130 (det blå tallet) kan ikke være riktig."] },
    { regel: "**Se før du leser av.** Er vinkelen spiss, er svaret mindre enn 90°. Er den stump, er det mer. Da velger du aldri feil tallrekke.", navn: "Spiss eller stump først" },
    `### Vinkler du kan regne ut

Noen vinkler trenger du ikke måle.`,
    { eks: "Fallskjermen har åtte like felt. Hvor stor er vinkelen i spissen på hvert felt?", f: BOKER["matte-5"].hent().skjermOver(["oransje", "", "", "", "", "", "", ""], { s: 150 }), los: ["Rundt midten er det en hel runde, 360°.", "360 : 8 = **45°**", "Tuva tegner feltene med en mal på 45°. Da passer de sammen uten hull."] },
    { eks: "De to vinklene ligger på en rett linje. Den ene er 130°. Hvor stor er den andre?", f: svg(360, 130, F.linje(20, 108, 340, 108, { b: 3.4 }) + F.linje(180, 108, 180 + 118 * Math.cos(50 * Math.PI / 180), 108 - 118 * Math.sin(50 * Math.PI / 180), { b: 3.4 }) + P(`M150 108A30 30 0 0 1 ${rd(180 + 30 * Math.cos(50 * Math.PI / 180))} ${rd(108 - 30 * Math.sin(50 * Math.PI / 180))}`, "none", { k: "oransje", w: 2.6 }) + P(`M224 108A44 44 0 0 0 ${rd(180 + 44 * Math.cos(50 * Math.PI / 180))} ${rd(108 - 44 * Math.sin(50 * Math.PI / 180))}`, "none", { k: "bla", w: 2.6 }) + TX(146, 72, "130°", { f: "oransje", s: 17 }) + TX(248, 88, "?", { f: "bla", s: 18 }), "En rett linje med en strek ut fra midten. Vinkelen til venstre er 130 grader, og den til høyre har spørsmålstegn.", 350), los: ["En rett linje er en halv runde: 180°.", "180 − 130 = **50°**"] },
    { visste: "Hvorfor 360 og ikke 100? Vi har arvet tallet fra babylonerne, som bodde der Irak ligger nå. De regnet med 60 som grunntall. Derfor har også timen 60 minutter og minuttet 60 sekunder. 360 er et praktisk tall, for det kan deles likt på nesten alt: 2, 3, 4, 5, 6, 8, 9, 10 og 12." },
    { gjor: `Du kan lage en gradskive uten å måle noe.

1. Klipp ut en sirkel. Tegn gjerne rundt en skål.
2. Brett den på midten: 180°. Brett en gang til: 90°.
3. Brett en gang til. Hvor stor er spissen nå? Og én gang til?
4. Brett ut, og skriv gradene på alle brettene, fra 0° til 360°.

Bruk den til å måle fem vinkler i rommet du er i: ei halvåpen dør, en saks som er åpen, taket på et dukkehus. Mål etterpå med en vanlig gradskive. Hvor langt unna var du?`, navn: "Brett en gradskive" },
    { tenk: "Hvor stor er vinkelen mellom viserne når klokka er 3? Når den er 5? Og, litt verre, når den er halv 4?", svar: "Mellom to tall på klokka er det 360 : 12 = 30°. Klokka 3 er det 90°, og klokka 5 er det 150°. Klokka halv 4 peker den lange på 6 og den korte midt mellom 3 og 4. Det er to og et halvt hopp: 75°." }
  ], oppg: [
    O(1, "Er vinkelen spiss, rett eller stump? a) 35° b) 100° c) 90° d) 179° e) 89°", "Spiss: a, e. Rett: c. Stump: b, d."),
    O(1, "Hvor stor er vinkelen?", "110°", { f: gradskive(110) }),
    O(2, "Hvor mange grader har du snudd deg? a) en halv runde b) tre kvarte runder c) to hele runder d) en tredels runde", "a) 180° b) 270° c) 720° d) 120°"),
    O(2, "Tegn vinklene med linjal og gradskive. Skriv ved siden av om de er spisse, rette eller stumpe. a) 30° b) 145° c) 75° d) 90°", "a) spiss b) stump c) spiss d) rett. La en annen måle etter."),
    O(3, "a) En pai deles i ni like stykker. Hvor stor er vinkelen i spissen? b) Et kakestykke har en spiss på 60°. Hvor mange slike blir det av hele kaka? c) Tre vinkler ligger på en rett linje. To av dem er 40° og 75°. Hvor stor er den tredje?", "a) 40° b) 6 c) 65°"),
    O(4, "Du står og ser mot nord. a) Du snur deg 90° til høyre, så 180°, og så 90° til venstre. Hvilken vei ser du? b) Du snur deg 45° til høyre fem ganger. Hvilken vei ser du?", "a) Sør (øst, så vest, så sør) b) 225° til høyre: sørvest"),
    O(5, "Idris retter kameraet rett ut, mot horisonten (0°). Han vil ha bilder der det peker 0°, 15°, 30° og så videre nedover, helt til det peker rett ned. a) Hvor mange bilder blir det? b) Han vil heller ha akkurat fem bilder med like stor vinkel mellom dem, fra rett ut til rett ned. Hvor stor blir vinkelen?", "a) 0, 15, 30, 45, 60, 75 og 90: sju bilder b) Fem bilder har fire mellomrom: 90 : 4 = 22,5°")
  ] },

  { navn: "Omkrets og areal av sammensatte figurer", ferd: ["m5-sammensatt"], antall: 1, inn: [
    `Tape går *rundt* kanten av en isoporplate. Maling går *utover* flaten. Det er to forskjellige spørsmål, og de har hver sin enhet:`,
    { rad: [{ f: grunnriss([[0, 0], [5, 0], [5, 3], [0, 3]], { s: 26, ruter: false, maal: [[2.5, -.5, "5 cm"], [5.95, 1.5, "3 cm"]], fyll: "graa", alt: "Et rektangel på 5 ganger 3 cm med tykk kant" }), t: "**Omkrets:** 5 + 3 + 5 + 3 = 16 cm. Så langt er det rundt." }, { f: grunnriss([[0, 0], [5, 0], [5, 3], [0, 3]], { s: 26, maal: [[2.5, -.5, "5 cm"], [5.95, 1.5, "3 cm"]], alt: "Det samme rektanglet delt i 15 ruter" }), t: "**Areal:** 5 · 3 = 15 cm². Så mange ruter får plass." }] },
    `Hvorfor ganger vi? Fordi rutene ligger i 3 rader med 5 i hver. Én slik rute, 1 cm på hver side, heter en **kvadratcentimeter**, cm².

### Når det mangler et hjørne

Nesten ingen ting i virkeligheten er rene rektangler. Et rom har et skap i hjørnet, og en hage har et skur. Men kan du rektangler, kan du mye. Denne plata er 10 cm bred og 8 cm høy, og det er skåret ut et hakk på 6 · 3 cm:`,
    { f: grunnriss([[0, 0], [4, 0], [4, 3], [10, 3], [10, 8], [0, 8]], { s: 24, ruter: false, maal: [[2, -.5, "?", "rod"], [5.05, 1.5, "3 cm"], [7, 2.45, "6 cm"], [10.6, 5.5, "?", "rod"], [5, 8.6, "10 cm"], [-1, 4, "8 cm"]], alt: "En L-figur: 10 cm nederst, 8 cm på venstre side, et hakk på 6 ganger 3 cm øverst til høyre. To sider er merket med spørsmålstegn.", luft: 48 }), t: "To sider mangler tall. Dem finner vi først." },
    { eks: "Finn de to sidene som mangler, og omkretsen.", los: ["Toppen: Hele bredden er 10 cm, og hakket tar 6 av dem. 10 − 6 = **4 cm**.", "Høyre side: Hele høyden er 8 cm, og hakket tar 3. 8 − 3 = **5 cm**.", "Gå rundt kanten fra ett hjørne til du er tilbake: 4 + 3 + 6 + 5 + 10 + 8 = **36 cm**.", "Tell: Seks hjørner, altså seks sider. Vi har tatt med seks tall."] },
    { feil: "Omkretsen er 10 + 8 + 3 + 6 = 27 cm.", rett: "Bare sidene som *sto* på tegningen, er tatt med. De to andre finnes også. Sett fingeren på et hjørne og gå hele runden." },
    `### Areal på to måter`,
    { rad: [{ f: grunnriss([[0, 0], [4, 0], [4, 3], [10, 3], [10, 8], [0, 8]], { s: 19, ruter: false, deler: [[0, 0, 4, 3, "oransje"], [0, 3, 10, 5, "bla"]], strek: [[0, 3, 4, 3]], maal: [[2, 1.5, "4 · 3"], [5, 5.5, "10 · 5"]], alt: "L-figuren delt i to rektangler, 4 ganger 3 og 10 ganger 5" }), t: "**Del opp og legg sammen:** 12 + 50 = 62 cm²" }, { f: grunnriss([[0, 0], [4, 0], [4, 3], [10, 3], [10, 8], [0, 8]], { s: 19, ruter: false, strek: [[4, 0, 10, 0], [10, 0, 10, 3]], maal: [[7, 1.4, "6 · 3", "rod"], [4, 5.5, "10 · 8"]], alt: "L-figuren med hakket tegnet inn, så det blir et stort rektangel" }), t: "**Stort minus hakk:** 80 − 18 = 62 cm²" }] },
    `Regn alltid med begge når du har tid. Får du samme svar på to ulike måter, er det nesten sikkert riktig.`,
    { tenk: "Omkretsen av L-figuren er 36 cm. Hva er omkretsen av det store rektangelet på 10 cm · 8 cm, før hakket ble skåret ut? Hvorfor blir det slik?", svar: "Også 36 cm. Sidene i hakket er like lange som de bitene som ble borte, de er bare flyttet innover. Arealet blir mindre, men omkretsen er den samme. (Et hakk midt på en side gjør derimot omkretsen større.)" },
    { gjor: `Bruk ruteark. En figur skal ha **fem hele ruter**, og rutene må henge sammen side mot side. (Bare hjørne mot hjørne teller ikke.)

Det finnes **tolv** forskjellige. Hvor mange klarer du å finne? To figurer er like hvis den ene kan snus eller vendes så den passer oppå den andre.

Klipp dem ut til slutt, og prøv å legge noen av dem sammen til et rektangel.`, navn: "Fem ruter" },
    { tenk: "Alle figurene med fem ruter har areal 5. Elleve av dem har omkrets 12, men én skiller seg ut. Hvilken, og hvorfor?", svar: "Den som har et helt kvadrat på 2 · 2 ruter i seg, og én rute til. Den har omkrets 10. I kvadratet ligger flere sider inntil hverandre, og da blir det færre igjen på utsiden." },
    { eks: "Boksen skal skjæres ut i ett stykke, som på bildet først i kapitlet. Hvor mye isopor er det i den?", f: grunnriss([[2, 0], [5, 0], [5, 2], [7, 2], [7, 4], [5, 4], [5, 8], [2, 8], [2, 4], [0, 4], [0, 2], [2, 2]], { s: 23, ruter: false, deler: [[2, 0, 3, 2, "bla"], [2, 2, 3, 2, "bla"], [2, 4, 3, 2, "bla"], [2, 6, 3, 2, "bla"], [0, 2, 2, 2, "oransje"], [5, 2, 2, 2, "oransje"]], strek: [[2, 2, 5, 2], [2, 4, 5, 4], [2, 6, 5, 6], [2, 2, 2, 4], [5, 2, 5, 4]], maal: [[3.5, -.45, "30 cm"], [6.4, 1.5, "20 cm"], [6.4, 5, "20 cm"], [3.5, 1, "600"], [3.5, 3, "600"], [3.5, 5, "600"], [3.5, 7, "600"], [1, 3, "400"], [6, 3, "400"]], alt: "Boksen brettet ut: fire rektangler på 30 ganger 20 cm og to kvadrater på 20 ganger 20 cm" }), los: ["Figuren er satt sammen av seks deler. Fire av dem er 30 · 20 = 600 cm².", "To er 20 · 20 = 400 cm².", "4 · 600 + 2 · 400 = 2400 + 800 = **3200 cm²**"] },
    { eks: "Du har 24 meter gjerde og vil lage en firkantet innhegning til kaninene. Hvordan får de størst plass?", f: F.tabell([["Lengde", "11 m", "10 m", "9 m", "8 m", "7 m", "6 m"], ["Bredde", "1 m", "2 m", "3 m", "4 m", "5 m", "6 m"], ["Areal", "11 m²", "20 m²", "27 m²", "32 m²", "35 m²", "36 m²"]]), los: ["To sider til sammen må være 12 m, for det er halve omkretsen.", "Sett opp alle mulighetene, og regn ut arealet.", "**Kvadratet** gir mest: 36 m². Den lange, smale gir bare 11 m² med like mye gjerde."] },
    { tenk: "Fallskjermen er en sirkel, og den er 120 cm tvers over. På tegningen er hver rute 10 cm på hver side. Hvor stort areal har den, omtrent? Finn en lur måte å telle på.", f: svg(260, 262, (() => { let u = ""; const s = 20, o = 10; for (let i = 0; i <= 12; i++) u += `<path d="M${o + i * s} ${o}V${o + 12 * s}M${o} ${o + i * s}H${o + 12 * s}" stroke="var(--ink)" stroke-width="1" opacity=".45"/>`; return C(o + 6 * s, o + 6 * s, 6 * s, "oransje", { o: .4, w: 3 }) + u; })(), "En sirkel som akkurat får plass i et rutenett på 12 ganger 12 ruter", 270), svar: "Tell hele ruter i en firedel: 22. De delte rutene der er 11, og de er omtrent halve: 5,5. En firedel er altså ca. 27,5 ruter, og hele sirkelen ca. 110. Hver rute er 10 · 10 = 100 cm², så det blir omtrent 11 000 cm². (Det nøyaktige svaret er litt over 11 300.)" }
  ], oppg: [
    O(1, "Finn omkretsen og arealet av rektanglene. a) 7 cm og 4 cm b) 10 m og 6 m c) 9 cm og 9 cm", "a) 22 cm og 28 cm² b) 32 m og 60 m² c) 36 cm og 81 cm²"),
    O(1, "Omkrets eller areal? Hva må du finne når du skal gjøre dette? a) kjøpe gulvbelegg b) sette list rundt gulvet c) løpe rundt en fotballbane d) så gress på fotballbanen", "Omkrets: b og c. Areal: a og d."),
    O(2, "Hver rute er 1 cm². Finn arealet og omkretsen av figuren.", "Areal 20 cm², omkrets 22 cm", { f: grunnriss([[0, 0], [3, 0], [3, 2], [7, 2], [7, 4], [0, 4]], { s: 26, alt: "En L-figur på rutenett. Den er 7 ruter bred nederst, 4 ruter høy til venstre, 3 ruter bred øverst og 2 ruter høy til høyre." }) }),
    O(3, "Se på figuren. a) Finn sidene som mangler. b) Finn omkretsen. c) Finn arealet, gjerne på to måter.", "a) Øverst er det 12 − 7 = 5 cm, og til høyre 9 − 4 = 5 cm. b) 42 cm c) 5 · 4 + 12 · 5 = 80 cm², eller 108 − 28 = 80 cm²", { f: grunnriss([[0, 0], [5, 0], [5, 4], [12, 4], [12, 9], [0, 9]], { s: 18, ruter: false, luft: 48, maal: [[2.5, -.6, "?", "rod"], [6.4, 2, "4 cm"], [8.5, 3.2, "7 cm"], [12.8, 6.5, "?", "rod"], [6, 9.8, "12 cm"], [-1.4, 4.5, "9 cm"]], alt: "En L-figur, 12 cm bred nederst og 9 cm høy til venstre. Hakket øverst til høyre er 7 cm bredt og 4 cm høyt." }) }),
    O(3, "Et klasserom er 9 m langt og 7 m bredt. En scene på 3 m · 2 m står i det ene hjørnet. Resten av gulvet skal ha nytt belegg. a) Hvor mange kvadratmeter er det? b) Belegget koster 200 kr per kvadratmeter. Hva blir prisen?", "a) 63 − 6 = 57 m² b) 11 400 kr"),
    O(4, "Tegn to figurer som begge har areal 12 ruter, men der den ene har mye større omkrets enn den andre. Skriv omkretsen på.", "For eksempel 3 · 4 (omkrets 14) og 1 · 12 (omkrets 26)."),
    O(4, "Finn feilen. «En L-figur er delt i to rektangler. Omkretsen av det ene er 14 cm og av det andre 20 cm. Da er omkretsen av hele figuren 34 cm.»", "Streken der figuren ble delt, er regnet med to ganger, og den er ikke en del av kanten. Arealer kan legges sammen, men ikke omkretser."),
    O(5, "Et bilde på 20 cm · 30 cm skal ha en ramme av papp som er 5 cm bred på alle kanter. a) Hvor stor blir hele rammen utvendig? b) Hvor mange kvadratcentimeter papp er det i den?", "a) 30 cm · 40 cm b) 1200 − 600 = 600 cm²")
  ] },

  { navn: "Fra stor til liten enhet", ferd: ["m5-maaleenheter"], antall: 1, inn: [
    `«Boksen er 300 lang,» sier Sander. 300 hva? Han mener millimeter. Tuva tror han mener centimeter og ser for seg en boks på størrelse med en bil. **Et mål uten enhet er ikke et mål.**

Navnene på enhetene er bygd som lego. Den siste delen sier hva vi måler, og den første sier hvor mye av det:`,
    { tab: [["Forstavelse", "Betyr", "Lengde", "Vekt", "Væske"], ["kilo (k)", "tusen", "1 km = 1000 m", "1 kg = 1000 g", ""], ["desi (d)", "tidel", "1 dm = 0,1 m", "", "1 dl = 0,1 L"], ["centi (c)", "hundredel", "1 cm = 0,01 m", "", "1 cl = 0,01 L"], ["milli (m)", "tusendel", "1 mm = 0,001 m", "1 mg = 0,001 g", "1 ml = 0,001 L"]], t: "Lær fire ord, så kan du alle. Meter, gram og liter er grunnenhetene." },
    `### Trappa

Det er alltid 10 mellom ett trinn og det neste:`,
    { f: svg(460, 178, ["m", "dm", "cm", "mm"].map((t, i) => { const x = 40 + i * 95, y = 34 + i * 32; return P(`M${x} ${y}h95v32`, "none", { w: 3.4 }) + TX(x + 47, y - 8, t, { s: 20 }) + (i < 3 ? P(`M${x + 66} ${y - 20}q34 -2 40 32`, "none", { k: "bla", w: 2.6 }) + P(`M${x + 100} ${y + 4}l6 9l6 -9`, "none", { k: "bla", w: 2.6 }) + TX(x + 122, y - 4, "· 10", { s: 14, f: "bla" }) : ""); }).join("") + P("M40 34V162H420V130", "none", { w: 3.4 }) + TX(150, 140, "opp: del på 10", { s: 15, f: "rod" }), "En trapp med fire trinn nedover: m, dm, cm og mm. Ned et trinn ganger du med 10, opp et trinn deler du på 10.", 440), t: "Ned til en **mindre** enhet: gang. Opp til en **større** enhet: del." },
    `Hvorfor *ganger* vi når enheten blir *mindre*? Fordi det trengs flere av de små. Du kan fylle en bøtte med tre bøtter vann eller med tretti kopper. Det er like mye vann.`,
    { eks: "Hvor mange cm er 3 m og 45 cm?", los: ["Fra m til cm er det to trinn ned: · 10 · 10, altså · 100.", "3 · 100 = 300. Legg til de 45: **345 cm**.", "Med desimaltall er det 3,45 m. Hundredelene er centimeterne."] },
    { eks: "Hvor mange km er 4500 m?", los: ["Kilo betyr tusen, og vi går opp til en større enhet. Vi deler på 1000.", "4500 : 1000 = **4,5 km**", "Sjekk: Det skal bli *færre* av de store. 4,5 er færre enn 4500. Bra."] },
    { eks: "En pose mel veier 1,5 kg. Du bruker 350 g. Hvor mye er igjen?", los: ["Vi kan ikke trekke gram fra kilo. Gjør om, så begge har samme enhet: 1,5 kg = 1500 g.", "1500 − 350 = **1150 g**, altså 1,15 kg."] },
    { feil: "2 km = 0,002 m. «Jeg delte på 1000.»", rett: "Det er to kilometer til butikken. To *tusendels* meter er bare tykkelsen på en mynt. Meter er mindre, så det må bli **flere**: 2 · 1000 = **2000 m**." },
    `### Tid er annerledes

Tida følger ikke titrappa. En time har 60 minutter, og et minutt har 60 sekunder. Derfor er 1,5 time ikke 1 time og 50 minutter. Det er en og en *halv* time: 1 time og **30** minutter. Mer om det i kapittel 11.`,
    { visste: "I 1999 mistet NASA en romsonde til omtrent en milliard kroner på grunn av en enhet. Mars Climate Orbiter skulle gå i bane rundt Mars. Ett lag hadde regnet kraft i den engelske enheten *pund*, og et annet trodde tallene var i *newton*. Ingen oppdaget det. Sonden kom altfor nær planeten og gikk tapt." },
    { gjor: `To eller flere spiller. Dere trenger målebånd og kjøkkenvekt.

1. En velger en ting i rommet og sier hva som skal måles: lengde, høyde eller vekt.
2. Alle skriver et anslag **med enhet**.
3. Mål. Den som var nærmest, får 1 poeng. Den som glemte enheten, får ikke være med i runden.

Spill til 5. Blir du bedre etter hvert? Finn deg noen faste merker å sammenligne med. En dør er omtrent 2 meter høy, og en melkekartong på en liter veier omtrent en kilo.`, navn: "Gjett målet" },
    { tenk: "En kvadratmeter er et kvadrat med sider på 1 m. Hvor mange kvadratcentimeter er det? Mange svarer 100. Hva har de glemt?", svar: "Hver side er 100 cm, så det er 100 rader med 100 ruter: 100 · 100 = 10 000 cm². De som svarer 100, har bare regnet med én rad." },
    { tenk: "**Sjekkpunkt 7.** Dette er alt laget har igjen av isopor. a) Hvor stort areal har plata? b) En ny boks trenger 3200 cm². Er det nok? c) Boksen trenger fire biter på 30 · 20 cm og to biter på 20 · 20 cm. Kan alle seks skjæres ut av denne plata? Tegn!", f: grunnriss([[0, 0], [6, 0], [6, 3], [10, 3], [10, 5], [0, 5]], { s: 32, ruter: false, luft: 52, fyll: "graa", maal: [[3, -.35, "60 cm"], [7, 1.5, "30 cm"], [8, 2.7, "40 cm"], [5, 5.5, "100 cm"], [-.85, 2.5, "50 cm"]], alt: "En L-formet isoporplate: 100 cm nederst, 50 cm høy til venstre, 60 cm øverst. Hakket er 40 cm bredt og 30 cm høyt." }), svar: `a) 100 · 50 − 40 · 30 = 5000 − 1200 = 3800 cm². b) Ja, 600 cm² mer enn nok. c) Ja, for eksempel slik. Nederst er det en stripe på 100 · 20: to lange og to korte biter. Øverst er det 60 · 30 igjen, og der er det plass til tre til når de står på høykant. Laget trenger bare to av dem.` }
  ], oppg: [
    O(1, "Hvilken enhet passer? a) avstanden fra Oslo til Bergen b) tykkelsen på en bok c) vekta av en sykkel d) saft i et glass", "a) km b) mm (eller cm) c) kg d) dl"),
    O(1, "Gjør om. a) 5 m = ___ cm b) 3 km = ___ m c) 2 L = ___ dl d) 4 kg = ___ g", "a) 500 b) 3000 c) 20 d) 4000"),
    O(2, "Gjør om. a) 70 mm = ___ cm b) 800 cm = ___ m c) 45 dl = ___ L d) 2500 g = ___ kg", "a) 7 b) 8 c) 4,5 d) 2,5"),
    O(3, "Sett inn <, > eller =. a) 1,2 m ___ 130 cm b) 0,5 L ___ 5 dl c) 3 kg ___ 2900 g d) 4 cm 5 mm ___ 54 mm", "a) < b) = c) > d) <"),
    O(3, "En flaske har 1,5 L vann. Hvor mange glass på 2 dl kan du fylle, og hvor mye blir igjen?", "1,5 L er 15 dl. 15 : 2 = 7 rest 1. Sju glass, og 1 dl igjen."),
    O(4, "Finn feilen, og rett den. a) 6 L = 0,6 dl b) 350 m = 3,5 km c) 1,25 timer = 1 time og 25 minutter", "a) 60 dl. Desiliter er mindre, så det må bli flere. b) 0,35 km. Det skal deles på 1000. c) 1 time og 15 minutter. 0,25 er en firedel av 60."),
    O(5, "Fuglekongen stiger 300 meter i minuttet. a) Hvor mange meter er det i sekundet? b) Hvor mange kilometer i timen er det? c) Tenk deg at den fortsatte i samme fart til verdensrommet, 100 km opp. Hvor lang tid ville det ta?", "a) 5 m b) 300 · 60 = 18 000 m, altså 18 km c) 100 000 : 300 er litt over 333 minutter, omtrent 5 og en halv time")
  ] }
  ],
  sam: [
    "Vinkler måles i grader. Hel runde 360°, rett linje 180°, rett vinkel 90°.",
    "**Spiss** er under 90°, og **stump** er mellom 90° og 180°. Sjekk det først.",
    "**Omkrets** er veien rundt (cm). **Areal** er flaten (cm²).",
    "Sammensatte figurer: Del i rektangler, eller regn stort minus hakk.",
    "Ned til en mindre enhet: gang. Opp til en større: del. Kilo betyr 1000, milli tusendel.",
    "Gjør om til samme enhet **før** du plusser, trekker fra eller sammenligner."
  ] }
])];
}
