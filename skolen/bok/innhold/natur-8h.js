/* Naturfag 8, kapittel 8: teknologi, og løsningen på saken. Fotogrammetri torsdag 20. mai 2027, rapporten torsdag 10. juni 2027.
   Lokket: «CALCIUMCARBID – HOLDES TØR». CaC2 + 2 H2O -> C2H2 + Ca(OH)2: 64 + 36 = 26 + 74 = 100 g. 10 kg karbid gir 4,06 kg acetylen. Teknisk karbid gir omtrent 300 L gass per kg.
   200 kg karbid -> 60 m3 i et lasterom på 312 m3 = 19 %. Acetylen kan eksplodere fra omtrent 3 til 80 % i luft (slått opp i desember 2026: nedre grense 2,2–2,5 %, øvre 80–82 %, og INRS oppgir 80–100 %).
   Lyd i sjøvann 1500 m/s: 38 m ned og opp tar 0,0507 s. Kamera: 1920 · 1080 · 24 bit · 25 bilder = 1,24 milliarder bit i sekundet. */
{
const { S, SJO, DYP, BLEK, RUST, KALK, GUL, GRONN, ROD, BLA, GRA, BUNN, KULL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, vrakplan, skrog, rovtegn } = BOKER["natur-8"].v;

const seri2 = (n, f) => Array.from({ length: n }, (_, i) => f(i));
/* ---------- Fatlokket ---------- */
const lokk = hel => { const r = terning(hel ? 12 : 11), bue = (id, y, opp) => `<path id="${id}" d="M${320 - 104} ${y}A104 104 0 0 ${opp ? 1 : 0} ${320 + 104} ${y}" fill="none"/>`, t = (id, tekst, ekstra = "") => `<text font-size="27" font-weight="700" fill="#2a1710" letter-spacing="2"${ekstra}><textPath href="#${id}" startOffset="50%" text-anchor="middle">${tekst}</textPath></text>`, k = hel ? "h" : "r";
  return fig(640, 300, `<defs>${bue("lo" + k, 150, true)}<clipPath id="lk${k}"><circle cx="320" cy="150" r="138"/></clipPath></defs>` + C(320, 150, 142, "#a8562c", 4) + C(320, 150, 130, "#b9683a", 2) + `<g clip-path="url(#lk${k})">` + seri(60, () => { const a = r() * 6.28, q = r() * 134; return E(320 + q * Math.cos(a), 150 + q * Math.sin(a), 4 + r() * 15, 3 + r() * 9, ["#8a4322", "#cf8350", "#7a381b"][Math.floor(r() * 3)], 0, S, 'opacity=".5"'); }) + "</g>" + C(320, 150, 34, "#8f4826", 3) + C(320, 150, 22, "#6d3218", 2)
    + (hel ? t("lo" + k, "CALCIUMCARBID") + TX(320, 236, "HOLDES TØR", { s: 24, f: "#2a1710", v: 700 }) : TX(404, 96, "B", { s: 27, f: "#2a1710", v: 700, k: 'transform="rotate(48 404 96)"' }) + TX(419, 118, "I", { s: 27, f: "#2a1710", v: 700, k: 'transform="rotate(66 419 118)"' }) + TX(425, 142, "D", { s: 27, f: "#2a1710", v: 700, k: 'transform="rotate(82 425 142)"' }) + TX(342, 236, "DES TØR", { s: 24, f: "#2a1710", v: 700 }) + `<g clip-path="url(#lk${k})">` + P("M176 60C220 20 330 0 372 30C388 60 350 84 306 78C268 88 262 128 228 138C196 150 176 120 176 60Z", "#5d2a14", 0) + P("M196 214C230 200 262 222 262 252C240 280 210 262 196 214Z", "#5d2a14", 0) + "</g>")
    + strek("M500 262H600M500 254v16M600 254v16", S, 3) + TX(550, 246, "20 cm", { s: 19 }), hel ? "Fatlokket med teksten tegnet inn: calciumcarbid, holdes tør" : "Et rustent, rundt fatlokk. Bare bokstavene BID og DES TØR kan leses. Resten er borte i rust", 500); };
/* ---------- Systemet i ROV-en ---------- */
const boksT = (x, y, b, h, t, f) => R(x, y, b, h, f, 8, 2.2) + TX(x + b / 2, y + h / 2 + 7 - (t.split("\n").length - 1) * 11.5, t, { s: 19 });
const rovsystem = () => fig(640, 268, boksT(4, 20, 170, 210, "", "#dbeaf5") + TX(89, 46, "SENSORER", { s: 19 }) + TX(89, 80, "kamera\nsonar\ntrykk (dybde)\ntemperatur\nkompass", { s: 18, v: 500 }) + boksT(262, 20, 150, 74, "datamaskin\nog program", "#f8e3a9") + boksT(262, 156, 150, 74, "Henrik med\nspakene", "#e6e0f1") + boksT(500, 20, 136, 74, "propeller", "#d3e8cf") + boksT(500, 156, 136, 74, "lys og\ngripearm", "#d3e8cf") + pil(178, 57, 258, 57, BLA, 4) + pil(416, 57, 496, 57, ROD, 4) + pil(320, 98, 320, 152, BLA, 4) + pil(356, 152, 356, 98, ROD, 4) + strek("M416 74L452 74L452 193L484 193", ROD, 4) + pil(470, 193, 496, 193, ROD, 4) + TX(218, 44, "målinger", { s: 17, f: "#1f5590" }) + TX(456, 44, "ordrer", { s: 17, f: "#a02a1c" }) + TX(218, 260, "sanse", { s: 19, f: "#1f5590" }) + TX(337, 260, "bestemme", { s: 19 }) + TX(568, 260, "gjøre", { s: 19, f: "#25633a" }), "Systemet i ROV-en. Sensorene sender målinger til en datamaskin med et program. Den og piloten Henrik sender ordrer til propeller, lys og gripearm", 600);
const vifte = () => fig(640, 290, R(0, 0, 640, 290, "#cfe5ee", 6, 0) + P("M0 48H640V290H0Z", "#2b6684", 0) + seri(17, i => { const a = (-64 + i * 8) * Math.PI / 180, L = Math.min(168 / Math.cos(a), 400), x = 320 + L * Math.sin(a), y = 60 + L * Math.cos(a); return strek(`M320 60L${rd(x)} ${rd(Math.min(y, 228))}`, "#ffe58a", 2, 'opacity=".85"'); }) + P("M0 226C120 222 200 232 280 230C330 216 380 214 420 228C500 236 580 224 640 230V290H0Z", BUNN) + G(306, 172, .13, skrog({})) + P("M270 44H372L358 66H284Z", "#e8e3d6") + R(300, 26, 34, 18, "#fff", 2) + strek("M22 272H618M22 264v16M618 264v16", S, 2.6) + TX(320, 260, "bredden er omtrent fire ganger dybden", { s: 19, halo: BUNN }) + strek("M604 52V222M596 52h16M596 222h16", "#fff", 2.4) + TX(592, 142, "38 m", { s: 20, f: "#fff", a: "end" }), "En båt sender en vifte av lydstråler ned mot bunnen. Viften dekker en stripe som er omtrent fire ganger så bred som dybden", 580);
const stoy = () => { const r = terning(5), sinus = (x0, y0, s) => "M" + seri2(40, i => `${rd(x0 + i * 5.6)} ${rd(y0 - 26 * Math.sin(i / 39 * 2 * Math.PI * 1.5) + (s ? (r() - .5) * 26 : 0))}`).join("L"), bits = [1, 0, 1, 1, 0, 0, 1, 0], firk = (x0, y0, s) => "M" + bits.flatMap((b, i) => seri2(6, k => `${rd(x0 + i * 28 + k * 5.6)} ${rd(y0 - (b ? 26 : -26) + (s ? (r() - .5) * 26 : 0))}`)).join("L"); return fig(640, 284, TX(170, 20, "sendt", { s: 19 }) + TX(500, 20, "mottatt med støy", { s: 19 }) + strek(sinus(58, 82, false), BLA, 3) + pil(300, 82, 366, 82, S, 3) + strek(sinus(388, 82, true), BLA, 2.4) + strek(firk(58, 200, false), ROD, 3) + pil(300, 200, 366, 200, S, 3) + strek(firk(388, 200, true), ROD, 2.4) + strek("M388 200H612", S, 1.4, 'stroke-dasharray="5 5"') + TX(24, 88, "analog", { s: 18, k: 'transform="rotate(-90 24 88)"' }) + TX(24, 206, "digital", { s: 18, k: 'transform="rotate(-90 24 206)"' }) + bits.map((b, i) => TX(388 + i * 28 + 14, 260, b, { s: 20, f: ROD })).join("") + TX(170, 262, "1 0 1 1 0 0 1 0", { s: 20, f: ROD }), "Øverst et analogt signal som blir ødelagt av støy. Nederst et digitalt signal med støy der det fortsatt går an å se hva som er 1 og 0", 580); };
/* ---------- Lysmåleren ---------- */
const oppsett = () => fig(600, 280, R(196, 0, 90, 26, "#3a3f47", 5) + P("M212 26H270L282 46H200Z", "#fff6c9", 2) + P("M206 46L180 236H302L276 46Z", "#fff3b0", 0, S, 'opacity=".55"') + P("M176 76V226H306V76", "none", 3) + R(178, 112, 126, 112, "#d5dcc8", 0, 0) + seri(26, i => C(188 + (i * 37) % 108, 120 + (i * 29) % 96, 2, "#fff", 0)) + P("M176 76V226H306V76", "none", 3) + R(192, 232, 98, 30, "#1f2d3a", 5) + seri(5, i => C(213 + i * 14, 247, 3, "#e2573f", 0)) + strek("M150 112V224M142 112h16M142 224h16", S, 2.2) + TX(134, 174, "vannhøyde", { s: 18, a: "end" }) + TX(300, 18, "lampe, alltid på samme sted", { s: 18, a: "start" }) + TX(322, 160, "vann med litt melk", { s: 18, a: "start" }) + TX(304, 254, "sender", { s: 18, a: "start" }) + strek("M384 240q10 8 0 18M396 234q16 14 0 30M408 228q22 20 0 42", BLA, 3) + R(452, 226, 98, 40, "#1f2d3a", 5) + TX(501, 253, "71", { s: 22, f: "#ff8a6a", v: 700 }) + TX(501, 216, "mottaker", { s: 18 }), "En lampe lyser ned gjennom et glass med uklart vann. Under glasset måler senderen lyset og sender tallet med radio til mottakeren", 540);
const lysmaaling = () => diagram({ b: 520, h: 280, x: [0, 12, 2], y: [0, 200, 50], xn: "vannhøyde (cm)", yn: "lysnivå på mottakeren", serier: [{ p: [[0, 198], [2, 143], [4, 99], [6, 71], [8, 51], [10, 34], [12, 26]], f: GRONN }], alt: "Lysnivået synker fra 198 uten vann til 26 ved 12 centimeter. Det halveres for omtrent hver fjerde centimeter", maks: 480 });
/* ---------- Fotogrammetri ---------- */
const fotogram = () => fig(640, 250, strek("M120 60L330 206M320 44L330 206M520 60L330 206", "#c98a1b", 3, 'stroke-dasharray="8 6"') + [[120, 60, 35], [320, 40, 2], [520, 60, -37]].map(([x, y, v]) => G(x, y, 1, R(-28, -20, 56, 34, "#30363c", 5) + R(-10, 12, 20, 14, "#5d6873", 2), -v)).join("") + E(330, 214, 92, 22, "#a8562c", 2.6) + C(330, 206, 7, ROD, 2) + TX(120, 22, "bilde 1", { s: 19 }) + TX(320, 12, "bilde 2", { s: 19 }) + TX(520, 22, "bilde 3", { s: 19 }) + TX(434, 204, "samme punkt i\nalle tre bildene", { s: 19, a: "start" }), "Tre kameraer ser samme punkt på et fatlokk fra hver sin kant. Der siktelinjene møtes, ligger punktet", 560);
/* ---------- Kjemien i lasten ---------- */
const masser = () => fig(640, 112, [[0, 156, "64 g\nkalsiumkarbid", "#c9ccd2"], [188, 96, "36 g\nvann", "#bfe0ee"], [340, 118, "26 g\nacetylen", "#f8dfae"], [490, 150, "74 g\nlesket kalk", KALK]].map(([x, b, t, f]) => R(x, 14, b, 78, f, 5) + TX(x + b / 2, 48, t, { s: 19 })).join("") + TX(172, 62, "+", { s: 28 }) + pil(290, 54, 334, 54, S, 3.6) + TX(474, 62, "+", { s: 28 }), "64 gram kalsiumkarbid og 36 gram vann blir til 26 gram acetylen og 74 gram lesket kalk", 600);
const lampe = () => fig(600, 290, R(0, 0, 600, 290, "#27303a", 6, 0) + P("M250 138L600 4V290H470Z", "#ffe9a0", 0, S, 'opacity=".32"') + strek("M196 66V40C196 16 232 16 232 40V48", "#cfd6dc", 5) + R(146, 66, 100, 74, "#c9a24a", 12, 2.8) + R(154, 76, 12, 52, "#ecd08a", 5, 0) + R(174, 54, 44, 14, "#a9822f", 4, 2.4) + R(146, 156, 100, 88, "#c9a24a", 14, 2.8) + R(154, 168, 12, 62, "#ecd08a", 5, 0) + R(136, 136, 120, 24, "#a9822f", 6, 2.6) + seri(11, i => strek(`M${146 + i * 10} 140V156`, "#6d5317", 2)) + P("M256 118C276 112 292 92 298 66C312 104 312 172 298 208C292 184 276 164 256 158Z", "#dfe5ea", 2.6) + P("M300 138C314 122 338 126 356 138C338 150 314 154 300 138Z", "#fff6c4", 2) + TX(322, 58, "speil", { s: 20, f: "#fff", a: "start" }) + TX(366, 145, "flamme", { s: 20, f: "#fff", a: "start" }) + TX(130, 112, "messing", { s: 20, f: "#fff", a: "end" }), "En gammel gruvelampe av messing sett utenfra. En liten, lys flamme brenner foran et blankt speil, og lyset faller framover i mørket", 520);
const omraade = () => { const X = v => 150 + v * 4.6; return fig(640, 200, [["naturgass", 5, 15, "#a9c6e4"], ["bensindamp", 1.4, 7.6, "#f3c98a"], ["acetylen", 3, 80, "#e79a86"]].map(([n, a, b, f], i) => { const y = 30 + i * 42; return TX(140, y + 21, n, { s: 19, a: "end" }) + R(X(0), y, 460, 30, "#fff", 0, 1.4, GRA) + R(X(a), y, (b - a) * 4.6, 30, f, 0, 1.8); }).join("") + strek(`M${X(19)} 18V156`, ROD, 3.4, 'stroke-dasharray="7 5"') + TX(X(19) + 8, 20, "19 % i lasterommet", { s: 18, a: "start", f: "#a02a1c" }) + [0, 20, 40, 60, 80, 100].map(v => strek(`M${X(v)} 156v7`, S, 2) + TX(X(v), 182, v + " %", { s: 17, v: 500 })).join("") + strek(`M${X(0)} 156H${X(100)}`, S, 2.2), "Hvor stor del gass det må være i lufta for at blandingen kan eksplodere. Naturgass fra 5 til 15 prosent, bensindamp fra 1,4 til 7,6 og acetylen fra 3 til 80", 580); };

BOKER["natur-8"].mer = [...(BOKER["natur-8"].mer || []), () => [
/* ==================== 8 TEKNOLOGI ==================== */
{ navn: "Teknologi", f: lokk(false),
  laer: ["beskrive et teknologisk system med sender, signal og mottaker", "velge riktig signal for jobben og forklare hvorfor", "forklare forskjellen på analoge og digitale signaler, og regne med bit", "lage og prøve ut et system med sensor, program og radio", "forklare hvordan forskere samarbeider og kontrollerer hverandre", "drøfte et spørsmål der fakta alene ikke gir svaret"],
  inn: [
    `Torsdag 20. mai 2027 ligger ROV-en på bunnen med magen i sanden. Foran kameraet er et rundt lokk, førti centimeter bredt. Det lå opp ned, og derfor er det noe igjen av skriften. På rekka og platene har rusten spist alt.

Men det er bare noen få bokstaver, og de er knapt til å se. Når Henrik lyser rett på, forsvinner de helt.

«Vi trenger ikke bedre øyne,» sier Solveig. «Vi trenger bedre *signaler*.»

Alt elevene vet om vraket, har de fått gjennom en kabel på 60 meter. Ingen av dem har vært der. Hvordan kan det gå an å vite så mye om et sted man aldri har sett? Og hvor sikker kan man være på det maskinene forteller?`
  ],
  del: [
  { navn: "Fra sender til mottaker", ferd: ["nf8-teknologi"], km: "KM13859", antall: [1, 1, 2, 1, 1], inn: [
    `Alle systemer som flytter informasjon, har tre deler: en **sender**, et **signal** og en **mottaker**. Senderen gjør noe om til et signal som kan reise. Mottakeren fanger det og gjør det om til noe vi forstår.

Når du roper over en fjord, er stemmen senderen, lyden signalet og øret til den andre mottakeren. En mobil er begge deler, og den snakker aldri rett med en annen mobil. Signalet går via en mast og et nett av kabler:`,
    { f: F.bilde("mobilnett", { navn: true, anim: false }), stor: true },
    `### Hvilket signal passer?

**Radiobølger** og **lys** er samme slags bølger. De går 300 000 kilometer i sekundet og trenger ikke noe stoff å bevege seg i. **Lyd** er noe helt annet: svingninger i et stoff, der partiklene dytter på hverandre. Den går mye saktere, omtrent 340 meter i sekundet i luft og 1500 meter i sekundet i sjøvann.

Så hvorfor bruker noen lyd under vann?`,
    { tab: [["Signal", "I luft", "I sjøvann"], ["Radio", "mange mil", "borte etter få centimeter"], ["Lys", "til horisonten", "noen titalls meter"], ["Lyd", "noen hundre meter", "mange kilometer"], ["Kabel", "så langt den rekker", "så langt den rekker"]], t: "Hvor langt signalet når. Omtrent, for utstyr i vanlige størrelser." },
    `Sjøvann leder strøm, og derfor blir radiobølger slukt nesten med en gang. Lyset klarer seg bedre, men også det blir borte. Lyden liker seg derimot i vann. Partiklene ligger tett, og dyttet går lett videre.

Derfor er ROV-en koblet til båten med **kabel**, og derfor er fjorden kartlagt med lyd.`,
    { feil: "«Radio er lyd som flyr gjennom lufta.»", rett: "Radiobølger er ikke lyd, og du kan ikke høre dem. Mikrofonen gjør lyden om til et elektrisk signal, senderen gjør det om til radiobølger, og først i høyttaleren blir det lyd igjen." },
    `### Ekkoloddet

Et **ekkolodd** sender et kort pip og måler hvor lang tid det går før ekkoet kommer tilbake. Et **multistråle-ekkolodd** sender hundrevis av stråler i en vifte på en gang. Slik ble vraket oppdaget i juni året før.`,
    { f: vifte(), stor: true },
    { regel: "**dybde = fart · tid : 2**\n\nLyden skal både ned og opp. Derfor deler vi på 2.", navn: "Dybde med ekko" },
    { eks: "Ekkoet kom tilbake etter 0,0507 sekunder. Hvor dypt er det? Hvor stor blir feilen hvis farten på lyden egentlig er 1480 m/s?", los: ["**Med 1500 m/s:** 1500 · 0,0507 : 2 = 38,0 m.", "**Med 1480 m/s:** 1480 · 0,0507 : 2 = 37,5 m.", "**Feilen:** 0,5 m.", "**Hva slags feil er det?** En systematisk feil. Alle målingene blir forskjøvet samme vei. Farten avhenger av temperatur og salt, og derfor senker oppmålerne en sensor gjennom vannet først."] },
    `### Analogt og digitalt

Temperaturen i fjorden endrer seg jevnt. Et slikt signal, som kan ha alle verdier, er **analogt**. En datamaskin kan bare lagre tegnene 0 og 1. Ett slikt tegn er en **bit**. For å få temperaturen inn må den *måles* med jevne mellomrom og *rundes av* til nærmeste trinn. Da er signalet **digitalt**.`,
    { f: F.bilde("digital", { navn: true, anim: false }), stor: true },
    { regel: "Med 1 bit kan du skille mellom 2 verdier. For hver bit du legger til, blir det dobbelt så mange: 2, 4, 8, 16 … 8 bit gir 256 trinn.", navn: "Bit og trinn" },
    { eks: "Kameraet på ROV-en tar 25 bilder i sekundet. Hvert bilde har 1920 · 1080 punkter, og hvert punkt trenger 24 bit. Hvor mange bit er det i sekundet?", los: ["**Punkter i ett bilde:** 1920 · 1080 = 2 073 600.", "**Bit i ett bilde:** 2 073 600 · 24 = 49 766 400.", "**På ett sekund:** 49 766 400 · 25 = 1 244 160 000 bit, omtrent 1,2 milliarder.", "**Derfor** blir video pakket sammen før den sendes. Programmet lagrer bare det som har endret seg fra forrige bilde."] },
    `Du mister noe når du runder av. Hva er vitsen? Den ser du når signalet har reist langt.`,
    { f: stoy(), stor: true, t: "Støy fra motorer og andre signaler legger seg oppå. Mottakeren spør bare: Er det over eller under streken?" },
    `Det analoge signalet er skadet for alltid, for mottakeren kan ikke vite hva som er støy. Det digitale kan gjenskapes *helt nøyaktig*, så lenge støyen ikke er stor nok til å gjøre en 0 til en 1.

### Maskiner som bestemmer

En **sensor** er en mottaker som gjør noe i omgivelsene om til et elektrisk signal: lys, trykk, temperatur, avstand. Koblet sammen med et program og noe som kan bevege seg, blir det et **styringssystem**. ROV-en holder seg på samme dybde uten at Henrik rører spakene. Trykksensoren måler, programmet sammenligner med dybden den skal ha, og propellene retter opp. Det skjer mange ganger i sekundet.`,
    { f: rovsystem(), stor: true },
    { tenk: "Trådløse ørepropper virker dårligere når du svømmer med mobilen i en vanntett pose under vann. Hvorfor?", svar: "De bruker radiobølger, og de blir slukt av vann. Saltvann er verst, men også ferskvann og kroppen din demper signalet mye." }
  ], oppg: [
    { grad: 1, sp: "Finn sender, signal og mottaker når du bruker fjernkontrollen til en tv.", svar: "Sender: lysdioden i fjernkontrollen. Signal: infrarødt lys. Mottaker: sensoren i tv-en." },
    { grad: 2, sp: "Hvor mange trinn kan du skille med\n\na) 3 bit\n\nb) 5 bit\n\nc) 10 bit", svar: "a) 8 b) 32 c) 1024" },
    { grad: 3, sp: "Et ekkolodd får ekko etter 0,2 sekunder. Hvor dypt er det?", svar: "1500 m/s · 0,2 s : 2 = 150 m" },
    { grad: 4, sp: "En ubåtdrone uten kabel skal arbeide på 200 meter og sende data hjem. Foreslå hvordan den kan gjøre det, og forklar hvorfor ikke alle signalene i tabellen passer.", svar: "Radio og lys når ikke opp fra 200 meter. Lyd når fram, men kan bare sende små mengder data om gangen, for eksempel posisjon og enkle beskjeder. En god løsning er å lagre alle dataene om bord, sende korte meldinger med lyd underveis, og overføre resten med radio når dronen er oppe på overflaten." },
    { grad: 5, sp: "Programmet som holder dybden på ROV-en, har denne regelen: «Er dybden over 38,0 m, kjør opp. Er den under 38,0 m, kjør ned.» I praksis rykker ROV-en opp og ned hele tiden. Forklar hvorfor, og skriv en bedre regel.", svar: "Målingen vil nesten aldri være nøyaktig 38,0 m, så propellene er alltid i gang, først den ene veien og så den andre. ROV-en rekker dessuten å skyte forbi før neste måling. Bedre: «Er dybden over 38,2 m, kjør opp. Er den under 37,8 m, kjør ned. Ellers: gjør ingenting.» Enda bedre er å bruke lite kraft når feilen er liten og mer når den er stor." }
  ] },

  { navn: "Lag et system selv", km: "KM13859 KM13860", inn: [
    `I kapittel 5 brukte du en modell der lyset ble halvert for hver femte meter. Stemmer det at lys oppfører seg slik i uklart vann? Det kan du finne ut med to små kretskort, et glass og litt melk.

Systemet har alle delene fra forrige delkapittel: en sensor, en sender, et signal og en mottaker. En **micro:bit** har alt dette på et kort som er mindre enn et bankkort. Den måler lys med de samme lysdiodene som den viser tall med.`,
    { f: oppsett(), stor: true },
    `### Begynn med hva den skal gjøre

Skriv systemet med vanlige ord først. Hva skal måles? Hvor ofte? Hva skal sendes? Hva skal mottakeren gjøre? Først når det er klart, lager du programmet.`,
    { f: F.kode(["SENDER", "radiogruppe = 8", "gjenta for alltid:", "    lys = lysnivå", "    send lys", "    vent 1 sekund"]) },
    { f: F.kode(["MOTTAKER", "radiogruppe = 8", "når tall kommer:", "    vis tallet", "    hvis tall < 40:", "        spill tone"]) },
    "Det første programmet måler og sender. Det andre tar imot og varsler.",
    `Dette er ikke skrevet i ett bestemt språk. Du kan lage det med blokker eller i Python, og rekkefølgen blir den samme. Legg merke til tre ting:

- **Variabelen** «lys» er en merkelapp på det siste målte tallet.
- **Løkka** gjentar målingen til du slår av.
- **Vilkåret** («hvis tall < 40») er stedet der systemet *bestemmer* noe.

Radiogruppen er som en kanal. Har to grupper i klasserommet samme tall, får de hverandres målinger.`,
    { gjor: "**Du trenger:** to micro:bit med batteri, et høyt, klart glass, en lampe, linjal, vann, melk, gjennomsiktig plastpose.\n\n1. Lag de to programmene, og prøv dem uten glass først. Hold hånda over senderen. Synker tallet?\n2. Legg senderen i plastposen med lysdiodene opp. Sett glasset oppå, og lampa rett over. Merk av hvor alt står.\n3. Bland 1 liter vann med noen få dråper melk.\n4. Les av tallet med tomt glass. Hell i 2 cm av blandingen om gangen, og les av etter hver gang.\n5. Tegn en graf: vannhøyde bortover, lysnivå oppover.\n\n**Kontroller:** Lampa skal stå på samme sted hele tiden, og resten av rommet må være mørkt.\n\n**Uten micro:bit:** Bruk en lysmåler på en mobil under glasset, eller en krets med batteri, lysfølsom motstand og amperemeter.\n\n**Sikkerhet:** Hold lampe og ledninger unna vannet.", navn: "Forsøk: Lys gjennom uklart vann" },
    { f: lysmaaling(), t: "Målinger fra ei gruppe i 8B." },
    { eks: "Passer målingene med modellen «lyset halveres for hver nte centimeter»? Finn n.", los: ["**Start:** 198 ved 0 cm.", "**Halvparten er 99.** Det leser vi av ved 4 cm.", "**Halvparten av 99** er omtrent 50. Målt: 51 ved 8 cm.", "**Halvparten av 51** er omtrent 25. Målt: 26 ved 12 cm.", "**Svar:** Ja. Lyset halveres for omtrent hver fjerde centimeter i denne blandingen.", "**Forbehold:** Tallene fra micro:biten er ikke nøyaktige lysmål. De kan brukes til å sammenligne innenfor *samme* forsøk."] },
    `Mønsteret er det samme som i fjorden, bare over hundre ganger tettere. Nå har du brukt teknologi til å prøve en modell fra biologien.

### Når det ikke virker

Det gjør det sjelden første gang. Å finne feilen heter **feilsøking**, og det er samme metode som i kapittel 1: Lag en hypotese, og endre én ting av gangen.

1. Virker *senderen* alene? La den vise tallet på seg selv.
2. Virker *mottakeren* alene? Send et fast tall, for eksempel 7.
3. Har de samme radiogruppe?
4. Er det *verdien* i vilkåret som er feil? Skriv ned hva sensoren faktisk viser i lys og mørke.`,
    { feil: "Et varsel som slår seg på under 40 og av over 40, begynner å hakke når lyset ligger rundt 40.", rett: "Bruk to grenser: på under 35 og av over 45. Da må lyset endre seg tydelig før systemet skifter mening. Termostaten i en panelovn virker på samme måte." },
    `### Hva kan gå galt med et system som virker?

Når systemet er ferdig, bør noen prøve å ødelegge det. Hva skjer når batteriet er tomt? Vet mottakeren forskjell på «alt er i orden» og «senderen er død»? Et godt varslingssystem sender en melding hele tiden, også når ingenting er galt. Da er det *stillheten* som er alarmen.

Ingeniører tenker også over hvem systemet angår. En lyssensor i et klasserom er harmløs. Bytt den ut med en bevegelsessensor, og du har plutselig en logg over når folk er der. Samme teknikk, et helt annet spørsmål.`
  ], oppg: [
    { grad: 1, sp: "Hva er sensor, sender, signal og mottaker i lysmåleren?", svar: "Sensor: lysdiodene på den første micro:biten. Sender: radioen på den samme. Signal: radiobølger. Mottaker: den andre micro:biten." },
    { grad: 2, sp: "Senderen måler én gang i sekundet. Hvor mange målinger blir det på en skoletime på 45 minutter?", svar: "45 · 60 = 2700 målinger" },
    { grad: 3, sp: "Skriv et program med vanlige ord som varsler når det har vært mørkt i et rom i mer enn ti sekunder.", svar: "For eksempel: teller = 0. Gjenta for alltid: les lysnivå. Hvis lys < 35: legg 1 til teller. Ellers: sett teller = 0. Hvis teller > 10: send varsel. Vent 1 sekund." },
    { grad: 4, sp: "En gruppe får disse tallene: 0 cm: 180, 4 cm: 92, 8 cm: 47, 12 cm: 61. Hvilken måling er trolig feil? Hva kan ha skjedd, og hva bør de gjøre?", svar: "Den siste. Lyset skal ikke øke når det blir mer vann. Kanskje lampa ble flyttet, noen slo på taklyset, eller senderen lå skjevt. De bør måle 12 cm på nytt, og helst hele serien, og skrive at målingen er gjentatt. De skal ikke bare stryke tallet uten å si fra." },
    { grad: 5, sp: "Planlegg et system med sender og mottaker som løser et ekte problem på skolen din. Tegn det med bokser og piler, skriv reglene, og pek på to måter det kan svikte på og én grunn til at noen kan være imot det.", svar: "For eksempel et varsel om at døra til kjøleskapet i skolekjøkkenet står åpen: lyssensor i skapet → program (hvis lys i mer enn 60 sekunder) → radio → mottaker på lærerrommet med lyd. Svikt: tomt batteri, radiosignal som ikke når gjennom metallet i skapet. Innvending: Noen kan føle seg overvåket hvis systemet også viser *hvem* som var der. Løsning: Det lagrer bare om døra er åpen." }
  ] },

  { navn: "Slik blir kunnskap til", km: "KM13858 KM13855", inn: [
    `Bokstavene på lokket er bare en brøkdel av en millimeter høyere enn rusten rundt. Ett bilde viser dem ikke. Men 340 bilder gjør det.

### Fotogrammetri

Teknikken heter **fotogrammetri**. ROV-en tar bilder fra mange kanter, slik at hvert bilde overlapper med det forrige. Et program finner de samme punktene igjen i flere bilder. Når det vet hvor kameraene sto, kan det regne ut hvor siktelinjene møtes.`,
    { f: fotogram(), stor: true },
    `Kjenner du det igjen? Det er **méd**, det samme som áhkku brukte på fjorden. Linjer som krysser, gir et sted.

Resultatet er en modell i tre dimensjoner. Den kan man lyse på fra siden, så lavt at hver ujevnhet kaster skygge. Det gjør de torsdag 20. mai, i et kaldt rom med åtte mennesker rundt én liten pc. Konservatoren tegner det de ser.`,
    { f: lokk(true) },
    `**Calciumcarbid**. Kalsiumkarbid, CaC₂. Holdes tørt.

«Hva skjer hvis det *ikke* holdes tørt?» spør Kasper. Konservatoren skriver svaret på tavla:

$$\\text{CaC₂}+2\\,\\text{H₂O}\\;\\rightarrow\\;\\text{C₂H₂}+\\text{Ca(OH)₂}$$`,
    { f: masser(), stor: true },
    `Ca(OH)₂ er lesket kalk, stoffet i kjernen av klumpen. Og C₂H₂ er **acetylen**, en gass som brenner med en flamme så lys at den ble brukt i fyrlykter, sykkellykter og gruvelamper. Karbid var ganske enkelt *lys på boks*.`,
    { f: lampe(), stor: true, t: "En gruvelampe fra begynnelsen av 1900-tallet. Speilet kastet lyset framover." },
    `Gå tilbake til listen fra mars. Kalsium og karbon. Lesket kalk. En gass som brenner med lys og sotende flamme. «Lys til gruberne». Ren acetylen lukter nesten ingenting, men teknisk karbid har små mengder forurensninger. En av dem gir gassen fosfin, og den gjør at det lukter *hvitløk*.

Fyrbøter Lian hadde rett. Det var noe galt ved forluken.`,
    { eks: "Kan to våte fat være nok til å gjøre et helt lasterom farlig? Rommet var omtrent 12 m langt, 6,5 m bredt og 4 m høyt. 1 kg teknisk karbid gir omtrent 300 L gass. Hvert fat hadde 100 kg.", navn: "Test av hypotesen: Er det nok gass?", los: ["**Rommet:** 12 · 6,5 · 4 = 312 m³.", "**Gassen:** 200 kg · 300 L = 60 000 L = 60 m³.", "**Andelen:** 60 : 312 = 0,19, altså 19 %, når vi regner som om rommet var tomt for last.", "**Grensene:** Acetylen kan eksplodere når det er fra omtrent 3 til 80 % av den i lufta.", "**Svar:** Ja. To av 600 fat er mer enn nok. Med last i rommet er det mindre luft, og da trengs enda mindre."] },
    { f: omraade(), stor: true, t: "Naturgass må treffe et smalt vindu for å eksplodere. Acetylen gjør det i nesten enhver blanding." },
    { regel: "Kalsiumkarbid og acetylen er livsfarlig å eksperimentere med. Gassen kan eksplodere av en gnist fra en lysbryter. Finner du gammel karbid i et uthus, så la den ligge, og be en voksen ringe brannvesenet for råd.\n\nSer du noe på havbunnen eller i fjæra som kan være farlig, som en mine, ammunisjon eller et fat, så ikke rør det. Gå unna, merk deg stedet, og ring politiet på 112.", navn: "Ikke prøv dette" },
    `### Hvordan gjør man et funn til kunnskap?

Åtte mennesker i et kaldt rom er overbevist. Det er ikke nok. Før det kan kalles kunnskap, må andre få sjansen til å finne feilen.

Solveig sender bildene, tallene og metoden til to forskere som ikke har vært med. Det heter **fagfellevurdering**. Den ene er kjemiker og spør om *mengden* kalk stemmer. Den andre er ekspert på vrak og spør om platene kan være bøyd av noe annet. Begge spørsmålene må besvares før artikkelen kan komme på trykk.

Det er slik det meste av ny kunnskap blir til i dag: i grupper, med folk som kan ulike ting, og med noen som har som oppgave å være vanskelige. Tre eksempler fra virkeligheten:

- **«Titanic», 2022.** Et selskap skannet hele vraket med to undervannsfarkoster og tok over 700 000 bilder. Modellen blir brukt til å prøve gamle teorier om hvordan skipet brakk.
- **«Endurance», 2022.** Skipet til Ernest Shackleton ble funnet på 3008 meter i Weddellhavet. Det er svært godt bevart, for dyr som spiser treverk, finnes nesten ikke der. Forskerne filmet og målte, men rørte ingenting.
- **Mjøsa, 2022.** Under leting etter gammel ammunisjon fant en undervannsdrone et velbevart treskip på omtrent 410 meter. Ingen lette etter det.

Langs kysten pågår også et stort arbeid med å lage **marine grunnkart**: detaljerte kart over dybde og bunn. Der er det fortsatt mye igjen, og mange vrak ingen vet om.`,
    { les: "Fra rapporten om vraket i Tangnesfjorden", av: "Torsdag 10. juni 2027. Forfattere: Solveig Aune, Henrik Dahl og Priya Nair, med Ravna, Kasper, Thea og Idris i 8B.", tekst: "**Hva vi mener har skjedd.** DS «Hauktind» hadde 60 tonn kalsiumkarbid i jernfat om bord. I stormen onsdag 12. februar 1919 slo sjøen over forluken og rev opp presenningen. Vann kom ned i lasterommet, og noen av fatene var ikke tette. Det ble dannet acetylen. De neste to døgnene samlet gassen seg under luken.\n\nFredag kjente fyrbøter Lian lukten. Da det mørknet, gikk lettmatros Moe forut med en lykt. Flammen tente gassen.\n\nSkipet sank, og resten av karbiden møtte sjøvann. Den ga gass i flere timer. Det var dette som fikk sjøen til å «koke», og det var denne gassen som brant på vannet.\n\n**Hva vi er sikre på.** Eksplosjonen kom innenfra. Kjelen var hel. Lasten var kalsiumkarbid.\n\n**Hva vi ikke vet.** Hvor mange fat som lekket. Om det var flere gnister enn den fra lykta. Hvorfor lasten bare sto som «lys til gruberne» i papirene. Det kan ha vært en vane, eller et forsøk på å slippe ekstra betaling for farlig last.\n\n**Hva vi mener bør rettes.** Retten skrev at årsaken antagelig var en mine. Det var det ikke." }
  ], oppg: [
    { grad: 1, sp: "Hva er fagfellevurdering?", svar: "At andre forskere på området, som ikke har vært med på arbeidet, leser og kontrollerer det før det blir publisert." },
    { grad: 2, sp: "Vis at likningen CaC₂ + 2 H₂O → C₂H₂ + Ca(OH)₂ er balansert.", svar: "Venstre: 1 Ca, 2 C, 4 H, 2 O. Høyre: 1 Ca, 2 C, 2 + 2 = 4 H, 2 O. Det er likt." },
    { grad: 3, sp: "64 g kalsiumkarbid gir 26 g acetylen og 74 g lesket kalk. Hvor mye acetylen og hvor mye lesket kalk gir 32 kg karbid?", svar: "32 kg er halvparten av 64, regnet i kilo: 13 kg acetylen og 37 kg lesket kalk." },
    { grad: 3, sp: "Balanser likningen for forbrenning av acetylen: C₂H₂ + O₂ → CO₂ + H₂O. Hvorfor soter flammen?", svar: "2 C₂H₂ + 5 O₂ → 4 CO₂ + 2 H₂O. Acetylen inneholder svært mye karbon: 24 av 26 gram. Det trengs mye oksygen, og på vannet rakk ikke lufta å blande seg godt nok. Da blir det sot." },
    { grad: 4, sp: "Forklar hele veien fra karbid til den harde skorpa på klumpen med to likninger. Hvor kom karbonet i skorpa fra?", svar: "CaC₂ + 2 H₂O → C₂H₂ + Ca(OH)₂. Så: Ca(OH)₂ + CO₂ → CaCO₃ + H₂O. Karbonet i skorpa kom fra karbondioksid (og andre karbonstoffer) løst i sjøvannet. Karbonet i karbiden gikk ut med acetylenet." },
    { grad: 5, sp: "Kjemikeren spurte om mengden kalk stemmer. Lasten var 60 tonn karbid.\n\na) Hvor mye lesket kalk kan det ha blitt til sammen?\n\nb) Hvor mye kalsiumkarbonat, når 74 g lesket kalk gir 100 g?\n\nc) På bunnen finner de omtrent 25 tonn. Må de forkaste forklaringen?", svar: "a) 60 t · 74 : 64 = 69 t b) 69,4 t · 100 : 74 = 94 t c) Nei. Tallet er det høyeste mulige. Lesket kalk løser seg litt i vann, så mye kan ha blitt vasket bort de første årene. Noe kan ligge under vraket eller i sanden, og karbiden var ikke helt ren. Hadde de funnet *mer* enn 94 tonn, ville det vært et problem." }
  ] },

  { navn: "Test deg selv", km: "KM13859 KM13858 KM13855", inn: [
    `Den siste delen handler om det tredje spørsmålet. Det skiller seg fra de to andre. «Er det Hauktind?» og «Hvorfor sank det?» har svar som kan være riktige eller gale. «Hva *bør* skje med vraket?» har ikke det. Fakta kan si hva som følger av hvert valg, men ikke hva som er viktigst.

Å **drøfte** er å veie. Du trenger minst to sider, fakta til begge, og en konklusjon som viser at du har hørt på den andre siden.`,
    { f: vrakplan(8, { ut: true }), stor: true, t: "Alle funnene. Nummer 8 er fatlokket." },
    { tab: [["Valg", "For", "Mot"], ["La ligge", "Fred for de to som døde. Leveområde for dyr.", "Ruster bort"], ["Hente opp noe", "Kan bevares og vises fram", "Dyrt, og funnstedet blir ødelagt"], ["Åpne for dykkere", "Folk får oppleve det", "Slitasje, tyveri og fare på 38 m"], ["Digital modell", "Alle kan se det. Ingenting blir rørt.", "En kopi er ikke det samme"]] },
    `I Norge gir kulturminneloven staten eiendomsretten til skipsvrak som er mer enn hundre år gamle, når det ikke lenger er rimelig å finne en eier. Ingen kan ta med seg noe derfra uten tillatelse. (En ny lov er under arbeid. Dette gjelder i desember 2026.) Men loven sier ikke hva som er *best* for akkurat dette vraket.`,
    { eks: "Skriv et avsnitt som argumenterer for å la fatlokket ligge, og ta stilling til det sterkeste motargumentet.", navn: "Mønstersvar: et avsnitt som drøfter", los: ["**Påstand:** Fatlokket bør bli liggende.", "**Begrunnelse med fakta:** Det er fotografert fra 340 vinkler, så skriften er bevart med større nøyaktighet enn øyet kan se. Jern som har ligget i salt vann, sprekker opp når det tørker, og må behandles i årevis.", "**Motargumentet:** Rusten fortsetter, og om noen tiår er lokket borte. En modell på en datamaskin kan ikke undersøkes med metoder vi ennå ikke har funnet opp.", "**Avveining:** Det er et godt argument. En løsning er å hente opp én liten prøve, og la resten ligge.", "**Hvorfor det er bra:** Avsnittet nevner det *sterkeste* motargumentet, ikke det svakeste, og lar det påvirke konklusjonen."] },
    `### Saken: det siste arket

Torsdag 10. juni er det møte på Tangnes skole. Det er fullt. Áhkku sitter på første rad. Bakerst sitter en mann på åtti år som har kjørt fra Bodø. Faren hans var nevøen til Anton Lian, og i familien har de alltid sagt at Anton «var i maskinen da minen gikk».

Thea legger fram hypotesene de strøk. Kasper forklarer hvorfor det var nyttig å ta feil to ganger. Idris viser modellen av lokket. Ravna leser siste side.

De foreslår at vraket får ligge, at det blir målt med samme metode hvert femte år, og at modellen blir åpen for alle. Så er det stemmer for og imot. En fisker vil ha bedre merking på kartet. En i kommunen vil ha dykketurister. Priya sier noe om torsken. Ingen er helt enige, og det er ingenting feil i det.

Etterpå kommer mannen fra Bodø bort til tavla. Han leser utdraget fra protokollen, linje for linje, og stopper ved én av dem. *Utpaa eftermiddagen klaget fyrbøter Lian over en stram lugt.*

«Han sa jo fra,» sier han.

Protokollen fra 1919 kan ikke endres. Men i arkivet ligger det nå et ark til i mappen, datert 10. juni 2027. Det er på én side. Nederst står fire navn fra 8B.`,
    { snakk: "Hva mener dere bør skje med vraket? Bruk tabellen og funnene fra alle kapitlene. Hver av dere skal si ett argument *mot* sin egen mening før dere konkluderer.", navn: "Snakk sammen: Hva bør skje?" }
  ], oppg: [
    { grad: 1, sp: "Hvilken observasjon i protokollen fra 1919 pekte mot en gass, og hvilke to andre passer med det?", svar: "Lian kjente en stram lukt av hvitløk ved forluken. Sjøen «kokte» etterpå (gassbobler), og det brant en lys, sotende flamme på vannet." },
    { grad: 2, sp: "Et ekkolodd på en fiskebåt får ekko fra en stim etter 0,04 s og fra bunnen etter 0,12 s. Hvor dypt står stimen, og hvor dypt er det?", svar: "Stimen: 1500 · 0,04 : 2 = 30 m. Bunnen: 1500 · 0,12 : 2 = 90 m." },
    { grad: 3, sp: "Lag en tabell med tre kolonner: *funn*, *fag* og *hva det fortalte*. Ta med minst fem av de åtte funnene på kartet.", svar: "For eksempel: Åpningen (krefter): platene er bøyd ut, trykket kom innenfra. Hvite klumper (kjemi): kalkstein utenpå, lesket kalk inni. Rustistapper (biologi): bakterier hjelper til med å bryte ned jernet. Livet på masta (økologi): vraket er blitt et leveområde. Kjelen (krefter): hel, altså ingen kjeleksplosjon. Kullboksen (geologi): kull fra Svalbard, altså «Hauktind». Fatlokket (teknologi): lasten var kalsiumkarbid." },
    { grad: 4, sp: "Hvorfor var ikke lasterommet farlig da skipet lå i Bergen? Skriv de tre tingene som måtte være på plass samtidig for at det skulle smelle, og når hver av dem kom.", svar: "Brensel: acetylen, som først ble dannet da sjøvann kom ned i rommet onsdag 12. februar. Oksygen: fantes i lufta hele tiden. Varme: flammen i lykta til Moe fredag 14. februar. I Bergen var karbiden tørr, og da var det ingen gass." },
    { grad: 4, sp: "Priya spør om det kan ligge igjen tørr karbid i hele fat. Jernet i fatene var 1,0 mm tykt. Ved de hvite klumpene har jernet rustet med omtrent 0,023 mm i året. Hva svarer du?", svar: "1,0 mm : 0,023 mm per år = omtrent 43 år. Fatene bør ha vært rustet hull i lenge før 2027, og da har vannet kommet til. Det er lite sannsynlig med tørr karbid. Men tallet er et gjennomsnitt, så ingen andre enn fagfolk bør røre et fat." },
    { grad: 5, sp: "Retten i 1919 hadde ikke ROV, røntgen eller fotogrammetri. Kunne de likevel ha funnet ut hva som skjedde? Bruk protokollen, og foreslå to spørsmål de burde ha stilt.", svar: "Ja, trolig. De kunne spurt rederiet hva «lys til gruberne» var, og en kjemiker hva som lukter hvitløk og gir en gass som brenner på vann. Karbid var godt kjent i 1919. De kunne også spurt Lians kamerater hvor lukten kom fra, og når den begynte. De hadde nettopp hørt om to mineulykker, og stoppet ved den forklaringen som lå nærmest (bekreftelsesfella)." },
    { grad: 5, sp: "Velg ett av de fire valgene i tabellen, og skriv en tekst på omtrent en halv side til dem som skal bestemme. Bruk fakta fra minst tre kapitler.", svar: "En god tekst har et tydelig standpunkt, minst tre fakta (for eksempel rustfarten på 0,064 mm i året, 2400 kolonier på skutesiden, at to mennesker aldri ble funnet, at karbiden er borte, at det finnes en digital modell), det sterkeste motargumentet og et svar på det, og et konkret forslag til hva som skal gjøres, av hvem og når." }
  ] }
  ],
  sam: ["Et system for å flytte informasjon har en sender, et signal og en mottaker.", "Radio og lys går 300 000 km/s, men når kort i sjøvann. Lyd går 1500 m/s i sjøen og når langt.", "Dybde med ekko = fart · tid : 2.", "Analoge signaler kan ha alle verdier. Digitale er 0 og 1, og kan gjenskapes nøyaktig selv om det er litt støy.", "Et styringssystem sanser, bestemmer og gjør.", "Ny kunnskap blir til når flere samarbeider, og når andre får prøve å finne feilen.", "Kalsiumkarbid og vann gir acetylen og lesket kalk: CaC₂ + 2 H₂O → C₂H₂ + Ca(OH)₂.", "Fakta kan si hva som følger av et valg. Hva som er viktigst, må drøftes."]
}
]];
}
