/* Musikk 9, kapittel 3: syntese, kode, sampling og innspilling. Rammen og svarene på gåten står øverst i musikk-9.js.
   Spor her: MIDI-tallene med «Klokker: +3», og hullrullen med en bit limt papir i den enden som gikk inn sist i 1988 (3B). */
{
const { S, NATT, PAPIR, GUL, ROD, BLA, GRONN, LILLA, TURKIS, GRA, LYS, KOBBER, P, C, E, R, G, TX, strek, pil, fig, seri, O, SIGNAL, SIG_G, laatLyd } = BOKER["musikk-9"].v;
const linje = f => { let d = ""; for (let i = 0; i <= 120; i++) d += `${i ? "L" : "M"}${rd(6 + i * 1.6)} ${rd(48 - 34 * f(i / 40 * 2 * Math.PI))}`; return d; };
const saw = v => { const t = v / (2 * Math.PI) % 1; return t < .5 ? 2 * t : 2 * t - 2; };
const boelge = (navn, f, farge) => fig(204, 96, R(0, 0, 204, 96, "#fffdf7", 8, 1.6) + strek("M6 48H198", "#c9cfdd", 1.4) + strek(linje(f), farge, 3.4), `Tre svingninger av en ${navn}`, 230);
// Omhyllingskurve. a, d, r i brøkdeler av bredden, s fra 0 til 1, slipp er der tangenten slippes
const adsr = (a, d, s, r, { navn = false, slipp = 380, b = 600, maks = 600, alt } = {}) => { const h = 170, y = v => h - 26 - v * 120, k = b / 600, X = v => rd(20 + v * k), punkt = [[0, 0], [a, 1], [a + d, s], [slipp, s], [slipp + r, 0]]; return fig(b, navn ? 204 : 178, P(punkt.map(([x, v], i) => `${i ? "L" : "M"}${X(x)} ${rd(y(v))}`).join("") + "Z", "#cfe0f4", 0) + strek(`M20 ${y(0)}H${b - 8}M20 ${y(0)}V12`, S, 2.4) + strek(punkt.map(([x, v], i) => `${i ? "L" : "M"}${X(x)} ${rd(y(v))}`).join(""), BLA, 4.5) + strek(`M${X(slipp)} ${y(1.05)}V${y(0)}`, ROD, 2.4, 'stroke-dasharray="6 6"') + (navn ? TX(X(slipp) + 8, 30, "slipper", { s: 18, a: "start", f: ROD }) + [["A", a / 2], ["D", a + d / 2], ["S", (a + d + slipp) / 2], ["R", slipp + r / 2]].map(([t, x]) => TX(X(x), y(0) + 26, t, { s: 23 })).join("") + TX(b - 10, y(0) + 26, "tid", { s: 18, a: "end", v: 500 }) + TX(30, 26, "styrke", { s: 18, a: "start", v: 500 }) : ""), alt, maks); };
const filter = () => { const y0 = 180, stolpe = i => 128 * Math.pow(.82, i); return fig(640, 226, strek(`M30 ${y0}H620`, S, 2.4) + seri(11, i => R(48 + i * 51, y0 - stolpe(i), 32, stolpe(i), i < 5 ? BLA : "#d5dbe7", 3, i < 5 ? 1.8 : 1.2)) + strek("M34 32H250C310 32 330 60 352 110T420 178", ROD, 4.5) + TX(330, 34, "lavpassfilter", { s: 20, a: "start", f: ROD }) + TX(48, y0 + 32, "mørkt", { s: 19, a: "start", v: 500 }) + TX(606, y0 + 32, "lyst", { s: 19, a: "end", v: 500 }), "Søyler for grunntonen og ti overtoner, fra mørkt til lyst. En kurve faller etter den femte søylen, og søylene til høyre for den er bleke fordi filteret tar dem bort"); };
const kjede = () => fig(640, 96, [["oscillator", "lager tonen", GUL], ["filter", "former klangen", "#8fb7e4"], ["omhylling", "former styrken", "#a9d3b6"], ["effekter", "klang, ekko", "#d5c3ea"]].map(([a, b, f], i) => R(4 + i * 162, 10, 138, 70, f, 10, 2) + TX(73 + i * 162, 40, a, { s: 20 }) + TX(73 + i * 162, 65, b, { s: 17, v: 500 }) + (i < 3 ? pil(143 + i * 162, 45, 164 + i * 162, 45, S, 3) : "")).join(""), "Signalet går fra oscillator til filter, videre til omhylling og til slutt gjennom effekter");
// Hullrullen slik den ligger etter at den er rullet ut. Radene fra høy til lav tone
const HULL = [[3, 0, 2], [2, 2, 1], [1, 3, .5], [0, 3.5, .5], [1, 4, 1], [2, 5, 1], [3, 6, 1], [4, 7, 1]];
const rull = ({ rader = false, alt, tape = true, snu = "" } = {}) => { const w = 60, x0 = 70, y = r => 34 + r * 30; let u = P("M22 16H612Q604 40 612 62T610 108T614 150T610 190H22Z", "#f1e3c3", 2) + E(22, 103, 14, 88, "#d9c49a", 2) + E(22, 103, 6, 42, "#b99d6c", 1.6) + seri(17, i => C(52 + i * 34, 24, 2.6, "#8a744f", 0) + C(52 + i * 34, 183, 2.6, "#8a744f", 0)) + (rader ? seri(5, r => strek(`M44 ${y(r) + 10}H606`, "#dcc89d", 1.4)) : "") + HULL.map(([r, s, l]) => R(x0 + s * w, y(r), l * w - 8, 20, "#2c2a28", 9, 1.4)).join(""); if (tape) u += G(574, 60, 1, P("M0 0L34 -3L32 30L36 58L33 88L-2 90L3 62L-3 34Z", "#fffaf0", 1.6) + `<g transform="translate(23 80) rotate(-90)">${TX(0, 0, "STA", { s: 20, a: "start", serif: true })}</g>`); return fig(640, 206, snu ? `<g transform="${snu}">${u}</g>` : u, alt || "En papirrull med åtte avlange hull i fem rader. Fra venstre: ett langt hull, ett vanlig, to korte og fire vanlige. Ved høyre kant er det limt på en papirbit der det står STA"); };
Object.assign(BOKER["musikk-9"].v, { rull, HULL, adsr });
const MIDI = [["1", "67", "2"], ["2", "69", "1"], ["3", "71", "½"], ["4", "74", "½"], ["5", "71", "1"], ["6", "69", "1"], ["7", "67", "1"], ["8", "62", "1"]];
const bolgeklipp = (klipp) => { let d = "M10 60"; for (let i = 0; i <= 290; i++) { const e = .35 + .65 * Math.abs(Math.sin(i / 23)) * (klipp ? 2.1 : .95), v = Math.max(-1, Math.min(1, e * Math.sin(i * 1.05))); d += `L${10 + i} ${rd(60 - 44 * v)}`; } return fig(310, 122, R(0, 0, 310, 122, "#fffdf7", 8, 1.6) + strek("M10 16H300M10 104H300", ROD, 2, 'stroke-dasharray="7 6"') + strek(d, klipp ? ROD : BLA, 1.6), klipp ? "Lydbølge der toppene er kuttet flate mot grensen" : "Lydbølge som holder seg innenfor grensene med litt luft over", 320); };
const mikser = l => fig(640, 250, R(0, 0, 640, 250, "#2b3142", 12, 2) + l.map(([n, v, p, f], i) => { const x = 66 + i * 127, y = 194 - v * 1.2; return R(x - 54, 12, 108, 226, "#3a4258", 8, 1.4, "#59637e") + C(x, 46, 18, "#e8ecf5", 2) + strek(`M${x} 46L${rd(x + 15 * Math.sin(p * 2.2))} ${rd(46 - 15 * Math.cos(p * 2.2))}`, S, 4) + TX(x - 36, 72, "V", { s: 16, f: "#c5cde0" }) + TX(x + 36, 72, "H", { s: 16, f: "#c5cde0" }) + strek(`M${x} 78V196`, "#161a26", 7) + R(x - 18, y - 9, 36, 18, f, 4, 2) + TX(x, 226, n, { s: 18, f: "#fff" }); }).join(""), "Mikser med fem spor. " + l.map(([n, v, p]) => `${n}: volum ${v}, ${p < -.1 ? "til venstre" : p > .1 ? "til høyre" : "i midten"}`).join(". "));
BOKER["musikk-9"].mer = [...(BOKER["musikk-9"].mer || []), () => [
{ navn: "Lyd og kode", f: F.bilde("elektronisk", { navn: true, anim: false }), laer: ["å bygge en lyd med oscillator, filter og omhylling", "å skrive musikk som kode, med løkker, variabler og vilkår", "å bruke et sample så det passer i tempo og tone, og vite hvem du må spørre", "å ta opp og mikse så alt får plass"],
  inn: [
`Konserten gikk bra. Nå skal «Kvart over» bli et opptak som tåler å bli hørt på mange ganger.

Hittil har alt vært laget av folk som slår, blåser, synger og klimprer. I dette kapitlet lages lyd av strøm og tall. Det er ikke lettere og heller ikke juks. En trommemaskin gjør nøyaktig det du ber den om, også når du har bedt om noe dumt.

Har du en datamaskin med et musikkprogram, så ha det åpent mens du leser. Har du ikke det, kan nesten alt gjøres på ruteark.`
  ],
  del: [
  { navn: "Syntese: bygg en lyd", ferd: ["mu9-syntese"], km: "KM13731", antall: [1, 1, 1, 0, 0], inn: [
`Malik ville ha noe under klokkene, en lyd som svulmer opp og forsvinner. I programmet lå det over tusen ferdige lyder. Etter førti minutter hadde Malik hørt på hundre og tretti av dem og likte ingen. «Lag den selv, da», sa Ebba.

En **synthesizer** bygger lyd fra bunnen av. Det heter **syntese**. Nesten alle synther er satt sammen på samme måte, enten de er kabler i et treskap fra 1960-tallet eller et bilde på en skjerm.`,
    { f: kjede(), t: "Følg signalet fra venstre mot høyre. Skru i den rekkefølgen også." },
`### Oscillatoren: råstoffet

**Oscillatoren** lager en svingning. Hvor fort den svinger, bestemmer tonehøyden. Hvilken **form** svingningen har, bestemmer klangen.`,
    { rad: [{ f: boelge("sinusbølge", v => Math.sin(v), BLA), t: "**Sinus:** rund. Bare grunntonen." }, { f: boelge("firkantbølge", v => Math.sin(v) >= 0 ? .9 : -.9, GRONN), t: "**Firkant:** hul. Litt som en klarinett." }, { f: boelge("sagtannbølge", saw, ROD), t: "**Sagtann:** skarp og fyldig." }] },
`Hvorfor klinger de så ulikt? Fordi nesten alle toner egentlig er flere toner på en gang. Over **grunntonen**, den du hører som tonehøyden, ligger det svakere **overtoner**. De svinger to, tre, fire ganger så fort, og enda fortere. Sinusen har ingen overtoner. Sagtannen har alle. Firkanten har bare annenhver: den tredobbelte, den femdobbelte, den sjudobbelte og så videre. Hullene i rekka er det du hører som hult.

En lyd med mange overtoner er som en stor stein for en billedhugger: Det er mye å ta av. Derfor begynner folk ofte med sagtann.

### Filteret: ta bort

Et **lavpassfilter** slipper det mørke gjennom og stopper det lyse. Du har hørt det mange ganger: Når naboen har fest, er det bare bassen som kommer gjennom veggen. Et **høypassfilter** gjør det motsatte. Det høres ut som en billig liten høyttaler.`,
    { f: filter(), t: "Overtonene i en sagtann. Filteret slipper gjennom de blå. Flyttes den røde kurven til venstre, blir lyden mørkere." },
    { eks: "Grunntonen er A med 220 svingninger i sekundet (220 Hz). Filteret stopper alt over 1000 Hz. Hvilke overtoner slipper gjennom?", los: ["Overtonene er 2, 3, 4, 5 … ganger grunntonen: 440, 660, 880, 1100 Hz.", "440, 660 og 880 er under 1000. De slipper gjennom.", "1100 er over og blir stoppet.", "Igjen er grunntonen og **tre overtoner**. I virkeligheten kutter ikke et filter rett av. Kurven skrår, så 1100 blir svakt og ikke helt borte."] },
    { eks: "En synth spiller en tone på 200 Hz, først med firkantbølge og så med sagtann. Hva klinger under 1100 Hz i de to?", los: ["**Sagtann:** alle ganger grunntonen: 200, 400, 600, 800 og 1000 Hz. Det er fem.", "**Firkant:** bare 1, 3 og 5 ganger grunntonen: 200, 600 og 1000 Hz. Det er tre.", "Tonehøyden er den samme, for grunntonen er 200 Hz i begge.", "Vil du ha firkanten til å likne mer på en sinus, setter du filteret under 600 Hz. Da er bare grunntonen igjen."] },
`### Omhyllingen: lydens liv

En pianotone er sterkest med en gang og dør langsomt. En fiolintone kan begynne nesten umerkelig. Den forskjellen har ikke med klangen å gjøre, men med hvordan **styrken** endrer seg over tid. Det heter **omhylling**, og den har fire deler.`,
    { f: adsr(90, 90, .55, 160, { navn: true, alt: "Kurve som viser styrken over tid. Den går opp til toppen (A), ned til et holdenivå (D), ligger der (S) og synker til null etter at tangenten slippes (R)" }), t: "**A** (attack): tida opp til toppen. **D** (decay): ned til holdenivået. **S** (sustain): styrken mens du holder tangenten. **R** (release): tida det tar å dø ut etterpå." },
    { rad: [{ f: adsr(10, 10, .95, 14, { b: 300, maks: 300, alt: "Kurve med bratt start, jevn styrke og brå slutt" }), t: "Orgel: på og av." }, { f: adsr(8, 120, .02, 30, { b: 300, maks: 300, slipp: 200, alt: "Kurve med bratt start som faller fort mot null" }), t: "Knipset streng: smell og borte." }, { f: adsr(230, 30, .85, 180, { b: 300, maks: 300, alt: "Kurve som stiger langsomt, holder seg sterk og dør langsomt ut" }), t: "Myk flate: svulmer opp og henger igjen." }] },
    { regel: "**Bølgeform** bestemmer råstoffet. **Filter** bestemmer hvor lyst det er. **Omhylling** bestemmer om det smeller eller svulmer. Skru på én av dem om gangen, ellers vet du ikke hva som gjorde hva.", navn: "Tre skruer" },
    { feil: "S i ADSR er tida lyden varer.", rett: "Sustain er en **styrke**, ikke en tid. A, D og R måles i tid. Hvor lenge S varer, bestemmer fingeren." },
`### Langsomme bølger

En lyd som står helt stille, blir fort kjedelig. Derfor har synther en ekstra oscillator som svinger så langsomt at du ikke hører den som en tone, bare noen få ganger i sekundet. Den heter **LFO** og brukes til å skru på noe for deg.

- Styrer den tonehøyden, får du **vibrato**, som når en sanger lar tonen dirre.
- Styrer den styrken, får du **tremolo**, en jevn bølging mellom sterkt og svakt.
- Styrer den filteret, åpner og lukker klangen seg, som når noen sier «wah-wah».`,
    { eks: "LFO-en skal få en basslyd til å pumpe én gang per slag i tempo 120. Hvor mange svingninger i sekundet må den ha?", los: ["120 slag i minuttet er 120 : 60 = 2 slag i sekundet.", "Én svingning per slag gir altså **2 svingninger i sekundet** (2 Hz).", "Skal den pumpe to ganger per slag, må den ha 4 Hz.", "Stiller du den på 2,3 Hz, glir pumpingen sakte bort fra trommene. Noen ganger er det fint. Som regel høres det ut som en feil."] },
    { tab: [["Lyd", "Bølge", "Filter", "Omhylling"], ["dyp bass", "sagtann", "lavt", "kort A, høy S, kort R"], ["klokke", "sinus", "åpent", "kort A, lang D, lav S"], ["myk flate", "to sagtenner", "middels", "lang A, høy S, lang R"], ["korte stikk", "firkant", "høyt", "kort A, kort D, S null"]], t: "Fire oppskrifter å begynne med. Lag dem først, og skru etterpå." },
`Malik endte med to sagtannbølger, et lavpassfilter som åpner seg langsomt, og en attack på halvannet sekund. Lyden begynner før klokkene og blir sterkest rett etter dem.`,
    { visste: "I 1963 satte Delia Derbyshire sammen kjenningsmelodien til den britiske tv-serien «Doctor Who» av lyder fra lydgeneratorer og en strammet streng, klippet ut på lydbånd, tone for tone. Melodien var skrevet av Ron Grainer. Grainer syntes Derbyshire burde stå som medkomponist, men BBC sa nei. Derbyshire døde i 2001. Navnet kom på rulleteksten i 2013." },
    { gjor: "Lag tre lyder med stemmen på samme tone, og tegn omhyllingen til hver av dem etterpå:\n\n- én som smeller\n- én som svulmer\n- én som er på og så av.\n\nLa en annen høre lydene i tilfeldig rekkefølge og peke på riktig kurve.", navn: "ADSR uten strøm" },
    { tenk: "Lyden til et klokkespill smeller i gang og dør langsomt ut. Beskriv omhyllingen med ordene kort, lang, lav og høy for A, D, S og R.", svar: "A kort, D lang, S lav (nesten null) og R lang. Klokka kan ikke holdes i gang: Når den er slått, blir den bare svakere." }
  ], oppg: [
    O(1, "Hva gjør oscillatoren i en synthesizer?", "Den lager svingningen, altså tonen med en bestemt bølgeform."),
    O(1, "Hvilket filter hører du når musikk kommer gjennom en vegg?", "Lavpass. Det mørke slipper gjennom."),
    O(2, "Hva er forskjellen på vibrato og tremolo?", "Vibrato endrer tonehøyden fram og tilbake. Tremolo endrer styrken."),
    O(2, "Hva er forskjellen på en sinusbølge og en sagtannbølge når det gjelder overtoner?", "Sinusbølgen har bare grunntonen. Sagtannen har alle overtonene."),
    O(3, "Grunntonen er 110 Hz. Skriv de fire første overtonene.", "220, 330, 440 og 550 Hz."),
    O(3, "En firkantbølge har grunntonen 300 Hz. Hvilke to overtoner er de nærmeste over den?", "900 Hz og 1500 Hz (3 og 5 ganger grunntonen)."),
    O(3, "Du vil at en lyd skal bli kortere etter at tangenten er sluppet. Hvilken del av omhyllingen endrer du?", "R (release)."),
    O(4, "En basslyd høres skarp ut og kommer for sent på hvert slag. Hvilke to innstillinger bør du endre, og i hvilken retning?", "Gjør filteret lavere (lavpass som kutter mer av det lyse), og gjør attack kortere så tonen er der med en gang.", { linjer: 4 }),
    O(4, "Tegn omhyllingen til en fløyte og en gong. Forklar forskjellen med alle fire bokstavene.", "Fløyta: kort til middels A, liten D, høy S så lenge du blåser, kort R. Gongen: kort A (eller litt svulmende på store gonger), svært lang D, S nær null, lang R. Hovedforskjellen er at fløyta kan holdes i gang, og gongen ikke.", { linjer: 6 }),
    O(5, "Lag oppskriften på en lyd til en scene der noen går alene over isen om natta. Bestem bølgeform, filter, omhylling og én effekt, og begrunn hvert valg med stemningen.", "Mange løsninger. Et eksempel er sinus eller firkant (hul og kald), lavpass som åpnes litt etter hvert, lang A og R så ingen lyd har en tydelig start, og mye klang så rommet virker stort. Begrunnelsen må gå fra stemning til innstilling, ikke bare nevne innstillingene.", { linjer: 7 })
  ] },

  { navn: "Programmer musikk", ferd: ["mu9-kode"], km: "KM13731", antall: [1, 1, 1, 0, 1], inn: [
`Datamaskiner husker ikke lyder på samme måte som vi gjør. Skal en maskin spille en tone, må den få vite det i tall. Når noen først har skrevet musikk som tall, kan man også regne med den.

### Toner som tall

I **MIDI** har hver tangent et nummer. Midt-C er 60, og hver halvtone opp gir 1 til.`,
    { f: F.klaver({ fra: "C4", til: "C5", navn: false, merk: { C4: "60", D4: "62", E4: "64", F4: "65", G4: "67", A4: "69", H4: "71", C5: "72" } }), t: "MIDI-tallene fra midt-C og en oktav opp. De svarte tangentene er tallene mellom." },
`Nå blir musikklære til hoderegning. En oktav er **+12**. En kvint er **+7**. En durakkord er grunntonen, +4 og +7. En mollakkord er grunntonen, +3 og +7. Å transponere er å legge det samme tallet til alt.

MIDI er altså ikke lyd. Det er beskjeder: hvilken tone, hvor sterkt og hvor lenge. Den samme MIDI-fila kan spilles av et piano, en synth eller tjuetre klokker i et tårn.

### Løkker

Mye musikk er gjentakelse, og det er noe datamaskiner er gode til. En **løkke** gjentar det som står i den. Her er en takt av bassen i refrenget, fire ganger, som kode. Språket er ikke et ekte programmeringsspråk, men likner på flere av dem.`,
    { f: F.kode(["gjenta 4 ganger:", "    spill(G2, 1.5 slag)", "    spill(G2, 0.5 slag)", "    spill(G2, 2 slag)"]), t: "Tolv toner på fire linjer kode." },
`Løkker kan ligge inni hverandre. Regn innenfra og ut: Den innerste løkka gjør seg ferdig før den ytterste går videre.`,
    { eks: "Hvor mange toner blir det av 2x(C4 3x(E4 G4) C5)?", los: ["Begynn innerst: 3x(E4 G4) er E G E G E G, altså 6 toner.", "Legg til C4 foran og C5 bak: 8 toner.", "Alt sammen skal spilles 2 ganger: 2 · 8 = **16 toner**."] },
`### Variabler

Skriver du 96 på førti steder og så vil ha tempoet 100, har du en lang kveld foran deg. Legg heller tallet i en **variabel**, og bruk navnet.`,
    { f: F.kode(["grunntone = 67", "tempo = 96", "", "spill(grunntone)", "spill(grunntone + 4)", "spill(grunntone + 7)"]), t: "En G-durakkord, brutt opp. Bytt 67 med 65, så er det F-dur. De tre siste linjene er uendret." },
    { eks: "Skriv verset, Em – C – G – D, som kode med én løkke.", f: F.kode(["rekke = [[64, 3], [60, 4], [55, 4], [62, 4]]", "", "for tone, ters i rekke:", "    spill_samtidig(tone, tone + ters, tone + 7)", "    vent(4 slag)"]), los: ["En akkord trenger to opplysninger: grunntonen og hvor stor tersen er. Kvinten er alltid +7.", "Moll har ters +3, dur har +4. Bare Em er moll, så bare den første får 3.", "Første runde i løkka: 64, 64 + 3 og 64 + 7 blir 64, 67 og 71, altså **E – G – H**.", "Andre runde: 60, 64 og 67, altså **C – E – G**. Sjekk de to siste selv.", "Skal alt en hel tone opp, holder det å endre de fire grunntonene, eller aller helst å legge på en variabel som heter *flytt*."] },
`### Vilkår og tilfeldighet

Et **vilkår** gjør at noe bare skjer noen ganger. Koden under legger på et crash-slag i hver fjerde takt. Tegnet % gir **resten** når du deler. Takt 8 delt på 4 gir rest 0, og da slår det til.`,
    { f: F.kode(["for takt i 1 til 16:", "    spill_beat()", "    hvis takt % 4 == 0:", "        spill_crash()", "    hvis tilfeldig(1, 10) > 7:", "        spill(velg_fra([64, 67, 69, 71, 74]))"]), t: "De to siste linjene legger på en tilfeldig tone i omtrent tre av ti takter. Utvalget er e-mollpentaton, og derfor passer alle." },
`Musikk der tilfeldigheter eller regler får bestemme, er eldre enn datamaskinen. På 1700-tallet kunne man kjøpe terningspill som satte sammen en menuett. Noen måtte ha skrevet taktene slik at alle passet sammen. Det er fortsatt den delen av jobben som krever et menneske med ører.`,
    { eks: "Hvor mange hi-hat-slag og klapp gir koden til sammen?", f: F.kode(["gjenta 4 ganger:", "    gjenta 2 ganger:", "        spill(hihat, 1 slag)", "        spill(hihat, 1 slag)", "    spill(klapp, 0 slag)"]), los: ["Den innerste løkka har to hi-hat og går to ganger: 2 · 2 = 4 slag. Det er en takt i 4/4.", "Den ytterste går fire ganger: 4 · 4 = **16 hi-hat**.", "Klappet står i den ytterste løkka, men utenfor den innerste. Det kommer én gang per runde: **4 klapp**.", "Innrykket avgjør alt. Var klappet rykket ett hakk til inn, hadde det blitt åtte."] },
    { feil: "Programmet virker ikke, så jeg skriver alt på nytt.", rett: "Endre én linje, kjør, og hør. Virker det fortsatt ikke, er feilen i den linja eller i det du trodde om den. Slik arbeider også folk som lever av det." },
    { gjor: "Skriv en beat på seksten ruter som kode, med minst to løkker og ett vilkår. Bytt med en annen. Den andre skal fylle ut rutene etter koden uten å spørre deg. Stemmer ikke rutene med det du hadde tenkt, er det koden som er uklar.", navn: "Papirmaskinen", f: F.trommer({ hihat: "................", skarptromme: "................", basstromme: "................" }, { tall: true }) },
`Vil du prøve med ekte lyd, finnes det gratis programmer der du skriver kode og hører den med en gang. **Sonic Pi** er laget for skolebruk. Språket har andre ord enn her, men løkkene, variablene og vilkårene er de samme.`,
`### Fila i tårnet

Birger Aune fikk lov til å vise fram styreprogrammet til klokkespillet. Det er fra 1988 og er flyttet fra maskin til maskin siden. Fila heter TIME.MID.`,
    { tab: [["Nr.", "MIDI", "Slag"], ...MIDI], t: "Innholdet i TIME.MID. Øverst på skjermen står det: «Klokker: +3»." },
`«Hva er pluss tre?» spurte Ebba.

«De nye klokkene ble stemt høyere enn de gamle», sa Birger. «De gamle var så slitte at de ble byttet samtidig med maskinen, i 1988. Rådhuset hadde ikke råd til de største.»

Så rullet Birger ut papiret fra esken over hele kontorbordet. Før datamaskinen ble klokkene styrt av en **hullrull**: Papiret gikk over en rad med følere, og der det var hull, slo klokka. Datamaskinen i 1988 fikk melodien ved at noen matet rullen gjennom en leser og lagret resultatet.`,
    { f: rull(), t: "Rullen fra 1952. Hver rad er én klokke, med den lyseste øverst. Et langt hull er en lang tone. Den lå på bordet i samme retning som den ble lest i 1988, fra venstre mot høyre. Ved høyre kant er det limt på en revet papirbit." },
    { tenk: "Sammenlign rullen med lista over. Hvilken tone hører til hver av de fem radene? Bruk norske tonenavn, og regn uten +3.", svar: "Øverst D (74), så H (71), A (69), G (67) og nederst D igjen, en oktav dypere (62)." },
`«Det er det samme som vi hører», sa Vetle skuffet. «Langt, middels, kort, kort, og så fire til.»

Malik tok et bilde av hele rullen, også av den revne biten. Det var mest av vane.`
  ], oppg: [
    O(1, "Hva er MIDI-tallet til midt-C, og hva er tallet en oktav høyere?", "60 og 72."),
    O(1, "Hva gjør en løkke?", "Den gjentar det som står i den, et bestemt antall ganger eller så lenge noe er sant."),
    O(2, "Hvilke toner gir 65, 69 og 72? Hvilken akkord blir det?", "F, A og C. Det er F-dur."),
    O(2, "Skriv 3x(C4 D4) E4:2 som vanlige tonenavn.", "C D C D C D E."),
    O(3, "Hvor mange toner blir det av 3x(G4 2x(A4 H4) D5)?", "Innerst 2 · 2 = 4 toner, pluss G og D gir 6. Alt tre ganger: 18 toner."),
    O(3, "Skriv MIDI-tallene til akkorden Em med E = 64. Hvordan blir tallene hvis akkorden skal opp til Gm?", "64, 67, 71. Gm er tre halvtoner høyere: 67, 70, 74."),
    O(4, "Et program spiller crash i takt 3, 6, 9 og 12. Skriv vilkåret, og forklar hva % gjør.", "hvis takt % 3 == 0. Tegnet % gir resten når takt deles på 3. Resten er 0 i taktene 3, 6, 9 og 12.", { linjer: 3 }),
    O(4, "Koden er: gjenta 4 ganger: spill(60), spill(62). Etterpå: spill(64). En elev ville ha tonene C D E fire ganger, men får noe annet. Hva kommer ut, og hvordan rettes koden?", "Ut kommer C D C D C D C D E, fordi E står utenfor løkka. Flytt spill(64) inn i løkka (med innrykk).", { linjer: 4 }),
    O(5, "Lag en plan for et program som lager en ny melodi på åtte takter hver gang det kjøres, men som likevel alltid høres ut som musikk. Skriv hvilke valg maskinen får ta, og hvilke regler du setter. Begrunn reglene med det du kan om melodi og akkorder.", "Gode regler er for eksempel: bare toner fra en pentaton skala, første tone i hver takt er en akkordtone, et motiv i takt 1 gjentas i takt 3 og 5, takt 4 slutter på trinn 2 eller 5, og takt 8 på trinn 1. Maskinen kan velge rytme fra en liste og tonene innimellom.", { linjer: 8 })
  ] },

  { navn: "Sampling", ferd: ["mu9-sampling"], km: "KM13731 KM13739", antall: [0, 1, 1, 0, 1], inn: [
`Klokkene på opptaket til Samira passet ikke. De var for høye og for trege, og en måke skrek midt i.

Et **sample** er en bit av et opptak som brukes på nytt i noe annet. Du kan **loope** den, altså gjenta den uten opphold, eller **choppe** den, altså dele den i småbiter og sette dem sammen i en ny rekkefølge. Hele musikkstiler er bygd på det.

### Få det til å gå opp

En loop må vare et helt antall slag. Er den en tidel for lang, hinker låta mer og mer for hver runde.`,
    { regel: "slag · 60 : tempo = sekunder\n\nTo takter i 4/4 er åtte slag.", navn: "Hvor lenge varer en loop?" },
    { eks: "Klokkespillet spiller de åtte slagene i tempo 80. Låta går i 96. Hvor lang er biten, og hvor lang må den bli?", los: ["I tårnet: 8 · 60 : 80 = **6 sekunder**.", "I låta: 8 · 60 : 96 = **5 sekunder**.", "Biten må altså bli fem seksdeler så lang.", "Spiller man den bare fortere, stiger også tonehøyden, som når en gammel platespiller går for fort. Dobbel fart gir en oktav opp. Her trengs **timestretch**, som endrer tempoet uten å røre tonehøyden."] },
`Etterpå skal samplet **tre halvtoner ned**, fra B-dur til låtas G-dur. De fleste programmer har en egen innstilling for det. Store flytt høres kunstige ut. Tre halvtoner går bra, og et snev av mørkere klokker var bare en fordel.

Måka ble tatt med et høypassfilter? Nei. En måke er lys. Malik klippet ut det halve slaget den skrek i, og hentet det samme slaget fra klokka 19 i stedet.`,
    { f: fig(640, 172, ["Opptak i tårnet, tempo 80", "Tempo 96, tre halvtoner ned"].map((t, i) => { const w = i ? 500 : 600, y = 30 + i * 80; return TX(6, y - 8, t, { s: 18, a: "start" }) + R(6, y, w, 44, i ? "#cfe6d6" : "#d9e4f5", 6, 2) + [2, 1, .5, .5, 1, 1, 1, 1].reduce(([u, x], l, k) => [u + (x ? strek(`M${rd(6 + x * w / 8)} ${y}v44`, S, 1.6) : "") + P(`M${rd(10 + x * w / 8)} ${y + 22}L${rd(14 + x * w / 8)} ${y + 6}L${rd(2 + (x + l) * w / 8)} ${y + 20}V${y + 24}L${rd(14 + x * w / 8)} ${y + 38}Z`, i ? GRONN : BLA, 0), x + l], ["", 0])[0] + TX(6 + w + (i ? 12 : -8), y + (i ? 29 : -8), i ? "5 s" : "6 s", { s: 19, a: i ? "start" : "end" }); }).join(""), "To lydklipp med de samme åtte tonene. Det øverste varer 6 sekunder, det nederste 5 sekunder"), t: "Samme åtte slag før og etter timestretch." },
    { eks: "Et trommeopptak på to takter i 4/4 varer 5 sekunder. Låta går i tempo 100. Hva må gjøres?", los: ["To takter er 8 slag. Tempoet i opptaket er 8 · 60 : 5 = **96**.", "I tempo 100 skal 8 slag vare 8 · 60 : 100 = **4,8 sekunder**.", "Biten skal altså bli 0,2 sekunder kortere. Det er 4 prosent, og så lite merkes ikke.", "Trommer har sjelden en tone som må stemme. Her kan du velge: timestretch, eller bare spille biten litt fortere. Det siste gir et litt lysere trommesett."] },
`Hører du et lite **klikk** hver gang loopen begynner på nytt, er bølgen kuttet midt i en svingning. Legg på en liten inntoning og uttoning (**fade**) i skjøten, noen tusendeler av et sekund, så er det borte.`,
`### Chop

Del en bit i fire like deler og nummerer dem. Rekkefølgen 1-2-3-4 er originalen. Prøv 1-1-3-2 eller 4-3-1-1. Rytmen blir ny, men klangen og stemningen fra opptaket følger med. Det er mye av grunnen til at folk sampler i stedet for å spille selv: De vil ha rommet, sprakingen og måten akkurat den trommeslageren slo på.

Ideen er eldre enn datamaskinen. I 1948 laget **Pierre Schaeffer** i fransk radio et stykke av opptak fra en jernbanestasjon. Tog, damp og skinner ble klippet ut, gjentatt og satt sammen til musikk. Snart arbeidet folk med lydbånd, saks og tape på samme måte. En loop var da bokstavelig talt en løkke: en båndbit limt sammen i endene, som gikk rundt og rundt i maskinen.

Den mest brukte trommebiten av alle kommer fra «Amen, Brother» med The Winstons, fra 1969. Trommesoloen til Gregory Coleman varer omtrent sju sekunder og er brukt i flere tusen låter. Den kalles **Amen break** og er grunnlaget for hele sjangrer, som jungle og drum and bass. Coleman døde i 2006 og fikk så vidt vi vet aldri betalt for det.

### Hvem må du spørre?

Et opptak har **to** sett med rettigheter:

- **Låta:** de som skrev musikken og teksten.
- **Innspillingen:** de som spilte, og de som ga den ut.`,
    { tab: [["Du vil", "Du må spørre"], ["bruke en bit av opptaket", "låtskriverne og eieren av opptaket"], ["spille inn biten på nytt og bruke den i din egen låt", "låtskriverne"], ["bruke et eget opptak av noe som er fritt", "ingen"], ["ta opp en person", "personen, før du tar opp"]], t: "Er låtskriveren død for mindre enn 70 år siden, må du spørre arvingene." },
`Mange legger ut lyder som andre kan bruke fritt. Les **lisensen** først. Noen sier at du kan gjøre hva du vil. Andre sier at du må oppgi navnet til den som laget lyden, og noen forbyr at du tjener penger på den. Skriv ned hvor du fant hver lyd, og hva lisensen sa, samme dag. Om et halvt år husker du det ikke.`,
    { feil: "Under tre sekunder er lov uten å spørre.", rett: "Det finnes ingen gratis sekunder i norsk lov. Spørsmålet er om det du har tatt, er beskyttet, og det kan også en kort bit være." },
`For bandet var saken delt i to. **Opptaket** er deres eget. Samira trykket selv på knappen. Men **melodien** har noen laget. Er den personen ukjent, eller død for lenge siden, eller vernet i femti år til? Det er stor forskjell på de tre svarene.`,
    { snakk: "En beatmaker sier: «Amen break er brukt i tusenvis av låter. Da er den alles.» En annen sier: «Da skylder tusenvis av folk én trommeslager penger.» Finn det beste argumentet for begge, også det du er uenig i." },
    { gjor: "Ta opp tre korte lyder der du er: noe dypt, noe skarpt og noe lyst. En skapdør, et penal og en nøkkel holder. Gi dem hver sin rad i rutene, og lag en beat. Skal noen høres på opptaket, spør dem først.", navn: "Trommesett av ingenting", f: F.trommer({ hihat: "................", klapp: "................", basstromme: "................" }, { tall: true }) }
  ], oppg: [
    O(1, "Hva er forskjellen på å loope og å choppe et sample?", "Loope er å gjenta hele biten. Choppe er å dele den opp og sette bitene sammen på nytt."),
    O(1, "Hvilke to sett rettigheter har et opptak?", "Rettighetene til låta og rettighetene til innspillingen."),
    O(2, "Hva skjer med tonehøyden hvis du spiller et sample dobbelt så fort uten timestretch?", "Den stiger en oktav."),
    O(2, "Hvor kan et klikk i skjøten på en loop komme fra, og hva hjelper?", "Bølgen er kuttet midt i en svingning. En svært kort fade inn og ut fjerner det."),
    O(3, "En loop skal være fire takter i 4/4 i tempo 120. Hvor lang er den?", "16 slag · 60 : 120 = 8 sekunder."),
    O(3, "Et sample på 8 slag varer 4 sekunder. Hva er tempoet?", "8 slag på 4 sekunder er 2 slag i sekundet, altså 120."),
    O(4, "Du finner et opptak av Beethovens femte symfoni fra 2015 på nettet og vil sample åtte sekunder. Beethoven døde i 1827. Hvem må du spørre, og hvorfor?", "Musikken er fri, men innspillingen er ny. Du må spørre den som eier opptaket, vanligvis orkesteret eller plateselskapet. Du kan også spille inn tonene selv, og da trenger du ikke spørre noen.", { linjer: 5 }),
    O(4, "Hvorfor holder det ikke at bandet selv tok opp klokkespillet?", "Da har de rettighetene til opptaket, men ikke til melodien. Den tilhører den som laget den, hvis den fortsatt er vernet.", { linjer: 3 }),
    O(5, "En venn vil gi ut en låt med et sample på to sekunder fra en kjent artist og sier: «Ingen kommer til å merke det.» Skriv et svar som er vennlig og riktig. Ta med regelen, risikoen og minst to alternativer.", "Et godt svar sier at det ikke finnes noen sekundgrense, at både låtskriver og opptakseier må spørres, og at låta ellers kan bli tatt ned eller gi krav om penger. Alternativer: ta opp egne lyder, bruke lyder med fri lisens eller fri musikk som spilles inn på nytt, eller spørre om lov.", { linjer: 7 })
  ] },

  { navn: "Innspilling og miks", ferd: ["mu9-innspilling"], km: "KM13731 KM13737", antall: [1, 1, 0, 1, 0], inn: [
`Det beste mikserådet er kjedelig: Gjør et godt opptak. Det går an å skjule mye, men det går ikke an å reparere en stemme som er tatt opp fra den andre siden av et klasserom med vifta på.

### Fra luft til tall

Når du synger, svinger lufta. Inni mikrofonen svinger en tynn **membran** med. Den er festet til en spole i et magnetfelt, og bevegelsen blir til en svak strøm.`,
    { f: F.bilde("mikrofon_deler", { navn: true, anim: false }), t: "Inni en dynamisk mikrofon. Hold i håndtaket. Hånda rundt gitteret gjør lyden grumsete og kan få det til å hyle." },
    { f: F.bilde("lydkort", { navn: true, anim: false }), t: "Lydkortet måler signalet og gjør det til tall. På cd-kvalitet er det 44 100 målinger i sekundet." },
`Mikrofonen som er skåret opp på det første bildet, er **dynamisk**. Den tåler støt og sterk lyd og tar opp mest av det som er rett foran. Derfor brukes den på scenen. I studio brukes ofte en **kondensatormikrofon**. Den er mer følsom og får med flere detaljer, men den hører også kjøleskapet. Den trenger dessuten strøm, og derfor har mange lydkort en knapp merket 48 V. Begge misliker P og B, som sender et lite vindkast rett i membranen. Et **popfilter**, en strømpebukse strukket over en henger, stopper vinden og lar lyden gå gjennom.

Mikrofonen i en telefon er liten, men god nok. Avstand og rom betyr mer enn pris.`,
`### Gain først

**Gain** er hvor mye signalet forsterkes *før* det tas opp. Er det for lavt, blir opptaket svakt og suset sterkt. Er det for høyt, blir toppene kuttet. Det heter **klipping**, og det du har mistet, kommer ikke tilbake.`,
    { rad: [{ f: bolgeklipp(false), t: "Passe. Luft over de sterkeste toppene." }, { f: bolgeklipp(true), t: "Klipping. Toppene er kuttet." }] },
    { regel: "- Be den som synger, om å synge det **sterkeste** stedet. Still gain etter det.\n- Stå en håndsbredd fra mikrofonen.\n- Slå av vifter og varsler, og lukk døra.\n- Små rom med tepper, senger og klær er bedre enn store, tomme rom.\n- Ta opp en prøve på ti sekunder, og **hør på den** før dere fortsetter.", navn: "Før dere tar opp" },
`Samira sang inn vokalen i et klesskap. Det var ikke for moro skyld. Jakker demper ekko like godt som dyre plater.

### Lag på lag

I et studio trenger ikke alle spille samtidig. Man tar opp ett spor, hører på det i hodetelefoner og legger det neste oppå. Slik kan én person være et helt kor. Et **klikk** (metronom i øret) holder sporene sammen, for det første opptaket vet ikke at det skal komme flere.

Samira sang refrenget to ganger på eget spor, så likt som mulig. De små forskjellene gjør at stemmen høres bredere ut. Hadde Malik kopiert det samme opptaket, ville det bare blitt sterkere.

### Fire verktøy

Å **mikse** er å gi hvert spor sin plass, slik at alt høres og ingenting krangler.

- **Volum:** hvor sterkt.
- **Panorering:** hvor mellom venstre og høyre.
- **EQ:** hvilke områder av klangen som skrus opp eller ned.
- **Klang:** hvor stort rommet virker.`,
    { f: mikser([["Trommer", 74, 0, GRONN], ["Bass", 68, 0, TURKIS], ["Gitar", 46, -.6, BLA], ["Klokker", 42, .6, GUL], ["Sang", 84, 0, ROD]]), t: "Miksen av låta. Basstromme, bass og sang ligger i midten. Gitar og klokker har hver sin side." },
`Bass og sang ligger nesten alltid i midten. Det er det viktigste, og lyttere med én propp i øret skal også få det med seg.

EQ brukes mest til å **ta bort**. Gitaren til Vetle hadde mye dyp klang som ingen hørte, men som gjorde bassen utydelig. Malik fjernet det med et høypassfilter. Alene hørtes gitaren tynnere ut. Sammen med de andre hørtes alt bedre ut.`,
    { eks: "Du hører ikke ordene i refrenget. Hva gjør du, i hvilken rekkefølge?", los: ["**Skru ned** det som ligger i samme leie som sangen, her gitaren.", "Hører du fortsatt ikke ordene, flytt gitaren litt ut til siden med panorering.", "Ta bort litt av gitaren med EQ i området der stemmen ligger.", "Først til slutt skrur du opp sangen. Begynner du der, ender alt på maks."] },
    { eks: "Hvor begynner man når fem spor skal mikses fra null?", los: ["Trekk alle volumene helt ned. En tom miks er et ærlig sted å starte.", "Ta opp **sangen** til den ligger godt under maks. Alt annet skal måles mot den.", "Legg inn **bass og basstromme** til foten vil være med, men ordene fortsatt er tydelige.", "Legg inn **gitaren** til du hører den, og trekk den så litt tilbake. Flytt den til venstre.", "Legg inn **klokkene** til høyre. Hør på hele låta, og la ørene hvile før du endrer noe mer.", "Klang kommer til slutt. Skru opp til du merker den, og så et hakk ned igjen."] },
    { feil: "Jeg mikser til det låter best mulig på høy styrke.", rett: "Alt høres imponerende ut når det er høyt. Miks på lav styrke, og ta en pause hvert kvarter. Ørene blir fort vant til en skjev miks, og de tåler ikke høy lyd time etter time." },
    { f: F.lyd(laatLyd(["vers", "refr", "bro", "signal", "refr"], { bpm: 96 }), { t: "Hør «Kvart over» i kortversjon: vers, refreng, bro, signal, refreng" }), t: "På nettsiden kan du høre en enkel utgave av låta, spilt av klarinett i stedet for sang." },
`### Prøv den andre steder

Hør miksen på telefonen, i en bil, på dårlige høyttalere og i hodetelefoner. Er sangen borte på telefonen, er den for svak. Er bassen borte, er det fordi telefonen er liten. Lær deg forskjellen ved å høre på en låt du kjenner godt, på de samme stedene.

Da miksen var ferdig, sto skjemaet fortsatt på pulten med det samme tomme feltet.`,
    { gjor: "Spill inn det samme verset i to rom: ett stort og tomt, og ett lite med mye tøy. Bruk samme avstand og samme gain. Spill dem for noen som ikke vet hvilket som er hvilket. Hva hører de? Hvilket ville dere brukt til en ballade, og hvilket til en rask låt?", navn: "To rom" }
  ], oppg: [
    O(1, "Hva kalles det når signalet er for sterkt og toppene blir kuttet?", "Klipping."),
    O(1, "Hva gjør et popfilter?", "Det stopper vindkastene fra lyder som P og B, så de ikke smeller i mikrofonen."),
    O(1, "Nevn de fire verktøyene i en miks.", "Volum, panorering, EQ og klang."),
    O(2, "Hvorfor bør bass og sang ligge i midten?", "De er det viktigste i låta og skal høres likt i begge ører, også når man bare har én propp eller én høyttaler."),
    O(2, "Hvorfor stiller man gain etter det sterkeste stedet i låta?", "Fordi det er der det kan klippe. Går det sterkeste bra, går resten også bra."),
    O(3, "Hvor mange målinger gjør lydkortet på 5 sekunder med cd-kvalitet, i én kanal?", "44 100 · 5 = 220 500 målinger."),
    O(3, "Hvorfor er et klesskap ofte et bedre opptaksrom enn en gymsal?", "Klærne demper ekko, og rommet er lite. I en gymsal blir gjenklangen med på opptaket, og den kan ikke fjernes helt etterpå. Man kan alltid legge til klang, men ikke ta den bort.", { linjer: 3 }),
    O(4, "To mikser har de samme sporene. I den første er alt i midten og like sterkt. Beskriv tre endringer som gir en tydeligere miks, og si hva hver av dem løser.", "For eksempel: Sangen settes sterkere enn kompet, så ordene høres. Gitar og klokker panoreres til hver sin side, så de ikke dekker hverandre og sangen. Høypass på gitaren gir bassen bunnen for seg selv.", { linjer: 6 }),
    O(5, "Lag en plan for å spille inn en låt med sang, gitar, bass og trommer på én ettermiddag med bare én mikrofon. Skriv rekkefølgen, hva de andre gjør mens én tar opp, og hva dere må kontrollere etter hvert opptak.", "En vanlig rekkefølge er en veiledende sang med metronom først, så trommer, bass, gitar og til slutt den endelige sangen. De andre hører på i hodetelefoner eller er i et annet rom. Etter hvert opptak kontrolleres klipping, støy, start og slutt, og om det holder tempoet. Metronomen er nødvendig fordi sporene tas opp hver for seg.", { linjer: 8 })
  ] }
  ], sam: ["En synth består av oscillator, filter og omhylling (ADSR). Skru på én ting om gangen.", "I MIDI er midt-C 60, og en halvtone er 1. Å transponere er å legge til samme tall overalt.", "Løkker gjentar, variabler husker, og vilkår velger.", "En loop varer slag · 60 : tempo sekunder. Timestretch endrer tempoet uten å endre tonene.", "Et opptak har to sett rettigheter: låta og innspillingen. Det finnes ingen gratis sekunder.", "Still gain etter det sterkeste stedet, og skru ned det som er i veien, i stedet for å skru opp.", "Spor i saken: tallene i TIME.MID, «Klokker: +3» og hullrullen fra 1952."] }
]];
}
