/* Naturfag 9, kapittel 4: bølger og signaler. Dag 19–22 (15.–18. mai 2026). Batteriet om kvelden: dag 19: 18, 20: 13, 21: 7, 22: 2 Wh.
   Dag 21 (søndag 17. mai) er de på det høyeste punktet, 2490 moh. Mandag 18. mai kl. 21 kommer den siste kveldsmeldingen, og kl. 21.47 slutter sporsenderen. Kapitlet ender der: prognose 4 er når neste livstegn kommer.
   Etter meldingen (fortelles først i kapittel 6): Amir får lavt blodsukker, og batteriet blir liggende i pulken i 27 minusgrader natta over. Under 0 °C nekter det å lade. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, LILLA, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, telt, loper, soylediagram } = BOKER["natur-9"].v;

/* ---------- Kapittelbildet: fra isen, opp og hjem ---------- */
const satellitt = (x, y, s, v = 0) => G(x, y, s, R(-16, -22, 32, 44, "#d9e0e6", 4, 2.6, KULL) + R(-86, -14, 62, 28, "#3f78b5", 2, 2.4, KULL) + R(24, -14, 62, 28, "#3f78b5", 2, 2.4, KULL) + strek("M-24 0H-16M16 0H24M-66 -14V14M-45 -14V14M45 -14V14M66 -14V14", KULL, 2) + P("M-12 22L0 34L12 22Z", "#b9c4cc", 2.2, KULL), v);
const hjemover = () => { const r = terning(11); return fig(640, 330, `<defs><linearGradient id="hj9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0f2742"/><stop offset=".7" stop-color="#35597c"/><stop offset="1" stop-color="#c98f66"/></linearGradient></defs>` + `<rect width="640" height="330" rx="6" fill="url(#hj9)"/>` + seri(46, () => C(r() * 640, r() * 180, .8 + r() * 1.4, "#fff", 0)) + P("M0 256C120 232 260 240 330 262L340 330H6Q0 330 0 324Z", "#dfeaf1", 0) + P("M330 330V292H640V324Q640 330 634 330Z", "#26496a", 0) + P("M486 330V288L516 262L548 276L584 238L620 262L640 252V324Q640 330 634 330Z", "#3d5148", 0)
  + telt(150, 262, .5, "#e8a03c") + P("M588 296v-18l14 -12l14 12v18Z", "#a8402f", 1.6, KULL) + R(598, 282, 8, 8, "#ffe28a", 0, 1, KULL) + satellitt(330, 66, .8, -12) + satellitt(86, 40, .34, 14) + satellitt(560, 44, .34, -24) + strek("M168 222L302 96", "#ffd76a", 3, 'stroke-dasharray="10 9"') + strek("M362 92L594 256", "#ffd76a", 3, 'stroke-dasharray="10 9"') + strek("M154 206a18 18 0 0 1 26 4M146 194a34 34 0 0 1 48 8", "#ffd76a", 2.6), "Et telt med lys i på en snødekt høyde under stjernehimmel. En stiplet linje går opp til en satellitt og ned til et lite hus ved kysten", 620); };

/* ---------- Lyd ---------- */
const drønn = () => fig(620, 226, R(0, 60, 620, 40, "#f4f8fa", 0, 0) + P("M0 60H250C276 60 292 70 320 70H620V104H320C292 104 276 96 250 96H0Z", "#dfeaf0", 2, "#7ea4b8") + P("M0 96H250L276 104H0Z", "#fff", 0) + seri(17, i => strek(`M${4 + i * 15} 97v14`, "#7ea4b8", 1.8) + strek(`M${4 + i * 15} 104h9`, "#7ea4b8", 1.2)) + seri(20, i => strek(`M${330 + i * 15} 106l5 5M${336 + i * 15} 111l4 -5`, "#7ea4b8", 1.6)) + R(0, 114, 620, 46, "#c9dce6", 0, 0) + strek("M0 114H620", "#7ea4b8", 2) + loper(520, 70, .3, ROD) + pil(300, 40, 216, 40, ROD, 4) + TX(258, 28, "kollapsen løper", { s: 17, f: ROD }) + TX(120, 188, "svakt lag, ennå helt", { s: 17 }) + TX(460, 188, "svakt lag, knust", { s: 17 }) + TX(4, 52, "hard snø", { s: 17, a: "start" }) + TX(4, 214, "Gangen er noen millimeter i virkeligheten.", { s: 16, a: "start", v: 500 }), "Snitt gjennom snøen. Under et hardt lag er det et svakt, luftig lag. Under skiløperen er det knust, og knusingen løper bortover", 600);

/* ---------- Lys ---------- */
const halokrystall = () => { const c = [180, 128], L = 92, p = Array.from({ length: 6 }, (_, i) => [c[0] + L * Math.cos(i * Math.PI / 3), c[1] + L * Math.sin(i * Math.PI / 3)]);   // toppene på 0, 60, 120 … grader, så sida øverst er vannrett
  // Lyset går inn midt på sida til venstre oppe og ut midt på sida til høyre oppe. De to sidene danner en vinkel på 60 grader, som i et prisme, og strålen inni går parallelt med sida mellom dem
  const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], inn1 = m(p[3], p[4]), ut1 = m(p[5], p[0]), v = 10.9 * Math.PI / 180, l = 120, lx = r => ut1[0] + r * Math.cos(v), ly = r => ut1[1] + r * Math.sin(v), oy = r => ut1[1] - r * Math.sin(v);
  return fig(620, 232, P("M" + p.map(q => q.map(x => rd(x)).join(" ")).join("L") + "Z", "#d8ebf5", 2.6) + strek(`M${rd(inn1[0] - l * Math.cos(v))} ${rd(inn1[1] + l * Math.sin(v))}L${rd(inn1[0])} ${rd(inn1[1])}L${rd(ut1[0])} ${rd(ut1[1])}`, "#e0a019", 4.5) + pil(ut1[0], ut1[1], lx(176), ly(176), ROD, 4) + strek(`M${rd(ut1[0])} ${rd(ut1[1])}L${rd(lx(176))} ${rd(oy(176))}`, GRA, 2, 'stroke-dasharray="7 7"') + strek(`M${rd(lx(128))} ${rd(oy(128))}A128 128 0 0 1 ${rd(lx(128))} ${rd(ly(128))}`, S, 2) + TX(ut1[0] + 158, ut1[1] + 7, "22°", { s: 22 }) + TX(6, 72, "sollys", { s: 18, a: "start" }) + TX(180, 150, "iskrystall", { s: 18 }) + TX(530, 26, "retningen lyset\nville hatt", { s: 17, v: 500 }) + TX(500, 146, "til øyet ditt", { s: 18, f: ROD }), "En sekskantet iskrystall. En lysstråle brytes på vei inn og på vei ut, og ender opp 22 grader fra den opprinnelige retningen", 600); };
const blais = () => { const farge = [["rødt", "#d9452f", 60], ["gult", "#e9b832", 104], ["grønt", "#3f9a5c", 146], ["blått", "#2f6fd0", 206]]; return fig(560, 270, `<defs><linearGradient id="bi9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f2f8fb"/><stop offset="1" stop-color="#6fb0dc"/></linearGradient></defs>` + R(0, 44, 560, 222, "url(#bi9)", 0, 0) + strek("M0 44H560", "#7ea4b8", 2.4) + farge.map(([n, f, h], i) => pil(80 + i * 132, 8, 80 + i * 132, 44 + h, f, 6) + TX(80 + i * 132 + 14, 40, n, { s: 17, a: "start" }).replace('y="40"', 'y="30"')).join("") + TX(14, 256, "dypt nede er bare det blå igjen", { s: 18, a: "start" }), "Fire piler går ned i isen. Rødt lys stopper først, så gult, så grønt. Blått går dypest", 540); };

/* ---------- Signaler ---------- */
const spredning = () => { const rute = (cx, n, s) => seri(n * n, i => R(cx - n * s / 2 + (i % n) * s, 80 - n * s / 2 + Math.floor(i / n) * s, s, s, "#ffe08a", 0, 1.8)); return fig(580, 208, strek("M26 80L556 27M26 80L556 133", GRA, 1.6, 'stroke-dasharray="6 6"') + C(26, 80, 12, GUL, 2.4) + rute(176, 1, 30) + rute(326, 2, 30) + rute(476, 3, 30) + ["1 m\n1 rute", "2 m\n4 ruter", "3 m\n9 ruter"].map((t, i) => TX(176 + i * 150, 168, t, { s: 17 })).join(""), "Lys fra ett punkt sprer seg over 1 rute på 1 meters avstand, 4 ruter på 2 meter og 9 ruter på 3 meter", 560); };
const bitstoy = () => { const bits = [1, 0, 1, 1, 0, 0, 1, 0], b = 62, r = terning(23), rad = (y, t, f, d) => TX(0, y - 58, t, { s: 17, a: "start" }) + strek(`M0 ${y}H${b * 8}`, GRA, 1.4) + strek(d, f, 3.4), ren = y => "M0 " + (y - bits[0] * 44) + bits.map((x, i) => `V${y - x * 44}H${(i + 1) * b}`).join("");
  const stoy = y => { let d = ""; for (let x = 0; x <= b * 8 - 1; x += 3) { const v = bits[Math.floor(x / b)]; d += (x ? "L" : "M") + x + " " + rd(y - v * 44 - (r() - .5) * 30); } return d; };
  return fig(500, 322, rad(66, "Sendt", BLA, ren(66)) + rad(188, "Mottatt, med støy", GRA, stoy(188)).replace(`y="130"`, `y="118"`) + strek(`M0 166H${b * 8}`, ROD, 2, 'stroke-dasharray="7 6"') + rad(300, "Rundet av: over streken er 1, under er 0", GRONN, ren(300)).replace(`y="242"`, `y="238"`) + bits.map((x, i) => TX(i * b + b / 2, 320, x, { s: 17 })).join(""), "Et digitalt signal blir sendt, får støy på veien, og blir rundet av til nøyaktig det samme som ble sendt: 1 0 1 1 0 0 1 0", 500); };
const klokke500 = () => { const kake = (a, b) => { const q = v => { const u = (v * 6 - 90) * Math.PI / 180; return `${rd(130 + 96 * Math.cos(u))} ${rd(130 + 96 * Math.sin(u))}`; }; return P(`M130 130L${q(a)}A96 96 0 0 1 ${q(b)}Z`, ROD, 0); }; return fig(260, 260, C(130, 130, 118, "#fff", 5) + kake(15, 18) + kake(45, 48) + seri(60, i => { const v = i * 6 * Math.PI / 180, l = i % 5 ? 6 : 14; return strek(`M${rd(130 + 112 * Math.sin(v))} ${rd(130 - 112 * Math.cos(v))}L${rd(130 + (112 - l) * Math.sin(v))} ${rd(130 - (112 - l) * Math.cos(v))}`, S, i % 5 ? 1.4 : 3.2); }) + TX(130, 50, "12", { s: 22 }) + TX(130, 224, "6", { s: 22 }) + strek("M130 130L84 92", S, 7) + strek("M130 130L172 40", S, 4.6) + C(130, 130, 8, S, 0), "En klokke med to smale, røde felt: fra 15 til 18 minutter over og fra 15 til 12 minutter på hel time", 230); };

BOKER["natur-9"].mer = [...(BOKER["natur-9"].mer || []), () => [

/* ==================== 4 BØLGER OG SIGNALER ==================== */
{ navn: "Bølger og signaler", f: hjemover(),
  laer: ["forklare hva en bølge er, og regne med fart, frekvens og bølgelengde", "forklare hvordan lyd og lys når fram til øret og øyet, og hvordan du passer på dem", "bruke det elektromagnetiske spekteret til å forklare forskjellen på lys, varme, radio og UV", "beskrive et system med sender, signal, kode og mottaker", "vurdere hva det betyr når et signal ikke kommer fram"],
  inn: [
    `Prognose 3 må ligge litt til. Batteriet er på 25 wattimer, og de går fortsatt.

De er nå så høyt oppe at det ikke finnes noe å feste blikket på. Hvitt nede, blått oppe, og en rett strek mellom. I slike omgivelser begynner sansene å lete. Alle tre har sluttet å snakke mens de går. De lytter.`,
    { tab: [["Dag", "Gått (km)", "Kl. 6 (°C)", "Batteri (Wh)"], ["19, fredag", "28", "−26", "18"], ["20, lørdag", "27", "−29", "13"], ["21, søndag", "20", "−31", "7"]], t: "Søndag 17. mai når de det høyeste punktet på ruta, 2490 meter over havet. De har gått 384 kilometer og har 170 igjen." },
    { les: "Basens bok", av: "Florø, søndag 17. mai", tekst: "De har gått i tog. Tre deltakere, ett flagg, 31 kuldegrader. Talen var kort.\n\nHedda skriver at de har sett en ring rundt sola i dag tidlig, med to ekstra soler på hver sin side. Og at bakken laget en lyd da de stanset, som en stor dør som ble lukket under dem.\n\nHadde det vært noen andre, ville jeg trodd de trengte søvn." },
    `Både ringen, døra og meldingen Grete satt og leste, har noe felles. De er **bølger**. Noe svinger et sted, og litt senere merkes det et annet sted. Det er den eneste måten isen kan nå fram til Florø på.`
  ],
  del: [
  { navn: "Drønnet i snøen", ferd: ["nf9-lyd"], antall: [1, 1, 2, 1, 1], inn: [
    `Lyden Hedda hørte, er velkjent for dem som ferdes på store snøflater. Under den harde overflaten kan det ligge et svakt lag med store, løse krystaller. Trår noen på det, bryter laget sammen. Da mister snøen ved siden av støtten sin og bryter også sammen, og så den neste. Et dumpt drønn løper bortover. Forskere på Grønland har målt farten til rundt 30 meter i sekundet, og noen ganger går det flere hundre meter.`,
    { f: drønn(), t: "Når det svake laget knuses, synker snøen over det litt. Kollapsen sprer seg som en rekke dominobrikker." },
    `Legg merke til hva som flytter seg, og hva som blir liggende. Snøen under Heddas ski synker et par millimeter og blir der. Likevel når drønnet fram til noen hundre meter unna. Det er kjennetegnet på en **bølge**: Den frakter *energi* uten å frakte stoffet med seg.

### Tre mål på en bølge

- **Bølgelengden** er avstanden fra en topp til den neste. Tegnet er den greske bokstaven λ, som uttales lambda.
- **Amplituden** er hvor stort utslaget er, fra midten til toppen.
- **Frekvensen** er hvor mange bølger som passerer hvert sekund. Den måles i **hertz** (Hz).`,
    { f: F.bilde("bolge", { navn: true, anim: false, maks: 600 }), t: "Delene av en bølge." },
    { regel: "$$v=f\\cdot \\lambda$$\n\nBølgefarten er frekvensen ganger bølgelengden. Kommer det 5 bølger i sekundet, og hver er 2 meter, har bølgen flyttet seg 10 meter på et sekund.", navn: "Bølgeformelen" },
    `### Lyd er trykk som reiser

Når noe vibrerer, dytter det på lufta ved siden av. Partiklene blir presset sammen til en **fortetning**, de dytter på sine naboer, og bak dem blir det glissent, en **fortynning**. Partiklene svinger fram og tilbake i *samme* retning som lyden går. Derfor kalles lyd en **langsbølge**. Bølger på et tau går opp og ned på tvers, og er **tverrbølger**.

Siden lyd er partikler som dytter på partikler, må det finnes partikler. I tomt rom er det stille.`,
    { f: F.bilde("lyd", { navn: true, anim: false, maks: 600 }), t: "Fortetninger og fortynninger på vei fra kilden til øret." },
    `Farten avhenger av stoffet. I vann går lyden rundt 1500 m/s, i stål 5000 m/s. I luft er den omtrent 340 m/s ved vanlig sommertemperatur. Men i kald luft beveger molekylene seg saktere, og da bruker de lengre tid på å gi dyttet videre. Ved −28 °C går lyden bare 314 m/s.`,
    { eks: "Ragnhild roper «Hei!» mot veggen på den gamle radarstasjonen. Ekkoet kommer etter 1,2 sekunder. Lydfarten er 320 m/s. Hvor langt unna er veggen?", los: ["Lyden har gått fram *og* tilbake: $s=v\\cdot t=320\\cdot 1,2=384$ m.", "Veggen er halvparten så langt unna: $384:2=192$ m.", "Bruker hun 340 m/s, får hun 204 m. Tolv meter feil, bare fordi hun glemte at det var kaldt."] },
    `### Høyt og lavt, sterkt og svakt

**Tonehøyden** bestemmes av frekvensen. Et ungt øre hører fra omtrent 20 til 20 000 Hz, og den øverste grensen synker med alderen. **Lydstyrken** bestemmes av amplituden. En mygg lager en *høy* tone, men en *svak* lyd. Et tordenskrall er en *lav* tone og en *sterk* lyd.

Lydstyrke måles i **desibel** (dB). Skalaen likner på pH-skalaen: Hvert trinn på 10 dB betyr ti ganger så mye energi. 80 dB er altså ikke litt mer enn 60 dB. Det er hundre ganger så mye.`,
    { f: F.bilde("desibel", { navn: true, anim: false, maks: 600 }), t: "Desibelskalaen. Hvert trinn på 10 er en tidobling av energien." },
    `### Øret tåler mye, men ikke alt

I det indre øret sitter et kammer formet som et sneglehus, fylt av væske. Der står rundt 15 000 **hårceller** på rad. Lydbølgene får dem til å bøye seg, og hver gang sender de et signal til hjernen. Hårceller som blir slitt i stykker, vokser ikke ut igjen hos mennesker.

Det er *dosen* som teller, altså styrke ganger tid. Ved 85 dB kan øret tåle rundt åtte timer på en dag. For hver 3 dB ekstra halveres den tiden.`,
    { eks: "Hvor lenge kan du trygt være ved en høyttaler på 100 dB?", los: ["85 dB: 8 timer. Så halverer vi tiden for hver 3 dB.", "88 dB: 4 timer. 91 dB: 2 timer. 94 dB: 1 time. 97 dB: 30 minutter.", "100 dB: **15 minutter**. En konsert varer gjerne i to timer. Det er derfor de deler ut ørepropper ved inngangen."] },
    { feil: "«Det piper i ørene, men det går over til i morgen. Da er alt i orden.»", rett: "Pipingen er et tegn på at hårcellene har fått for mye. De fleste henter seg inn, men noen kan være borte for godt. Skader legger seg oppå hverandre, og du merker dem først etter mange år." },
    { gjor: "**Du trenger:** to telefoner med en stoppeklokke-app som startes av lyd (for eksempel phyphox, som er gratis), et målebånd, to steiner eller klosser og et termometer.\n\n1. Legg telefonene 10 meter fra hverandre. En person står ved hver.\n2. Den første klapper steinene sammen. Begge klokkene *starter*.\n3. Den andre klapper. Begge klokkene *stopper*.\n4. Regn ut forskjellen mellom de to tidene. Lyden har på den tiden gått 20 meter til sammen.\n5. Gjenta ti ganger, og finn gjennomsnitt og spredning for lydfarten.\n6. Gjør det samme på en kald og en mild dag.\n\n**Vurder:** Hva er den største feilkilden? Stemmer forskjellen med det boka sier om temperatur?\n\n**Sikkerhet:** Ikke slå steinene hardt sammen nær ansiktet.", navn: "Forsøk: Lydfart med to telefoner" }
  ], oppg: [
    { grad: 1, sp: "Hva endrer seg når du\n\na) skrur opp lyden på høyttaleren\n\nb) går fra en dyp til en lys tone\n\nVelg mellom amplitude og frekvens.", svar: "a) amplituden, b) frekvensen" },
    { grad: 2, sp: "En tone har frekvensen 440 Hz. Lydfarten er 340 m/s. Hvor lang er bølgen?", svar: "340 : 440 ≈ 0,77 m" },
    { grad: 3, sp: "Du ser lynet og hører tordenet 6 sekunder senere. Hvor langt unna er lynet når lydfarten er 340 m/s? Hvorfor trenger du ikke ta hensyn til hvor lang tid lyset brukte?", svar: "340 · 6 = 2040 m, omtrent 2 km. Lyset går 300 000 km i sekundet og bruker mindre enn en hundretusendels sekund på to kilometer. Det er så lite at det ikke betyr noe." },
    { grad: 4, sp: "I filmer hører vi eksplosjoner i verdensrommet. Forklar for regissøren hvorfor det er feil, og hva astronauter inne i en romstasjon likevel ville merket hvis noe traff veggen utenfra.", svar: "Lyd er partikler som dytter på naboene. I verdensrommet er det nesten ingen partikler, så ingenting kan bære bølgen. Men stasjonen er av metall og er full av luft. Et treff ville satt veggen i vibrasjon, og vibrasjonen ville gått gjennom metallet og ut i lufta inne. Da ville de hørt et smell." },
    { grad: 5, sp: "Forskerne målte at kollapsen i snøen løp 30 m/s, mens lyd i luft går over 300 m/s. En som står 600 meter unna, legger øret mot snøen. Hvilke to ting merker vedkommende, og med hvor lang tid imellom? Forklar hvorfor kollapsen er så mye tregere enn lyden. (Bruk 315 m/s for lyden.)", svar: "Først lyden gjennom lufta etter 600 : 315 ≈ 1,9 s, så kollapsen etter 600 : 30 = 20 s, omtrent 18 sekunder senere. (Lyd gjennom isen kommer enda før lufta, for is leder lyd raskere.) Lyd er et dytt som går videre fra partikkel til partikkel. Kollapsen må vente på at hvert stykke snø skal bøye seg og brekke det svake laget foran seg før det neste kan falle, og det tar lengre tid." }
  ] },

  { navn: "Ringen rundt sola", ferd: ["nf9-lys"], antall: [1, 1, 2, 1, 1], inn: [
    `Søndag morgen står det en stor ring rundt sola. Den er svakt rødlig på innsiden, og på hver side skinner det en ekstra, uklar sol. Ragnhild holder armen strak ut og spriker med fingrene. Dekker hun sola med tommelen, når lillefingeren akkurat ut til ringen. Hun gjør det samme dagen etter. Ringen er like stor.

Det er ikke tilfeldig. Ringen heter en **halo**, og den er *alltid* 22 grader fra sola. For å finne ut hvorfor, må vi vite hva lys er.

### Bølger uten noe som bølger

Lys er **elektromagnetiske bølger**. I motsetning til lyd trenger de ikke noe stoff. De går best gjennom tomt rom, og der er farten 300 000 kilometer i sekundet. Lyset som treffer isen, forlot sola for litt over åtte minutter siden.

Det vi kaller lys, er bare en smal stripe av alle slike bølger. Resten er usynlig for oss.`,
    { f: F.bilde("emspekter", { navn: true, anim: false, maks: 620 }), t: "Det elektromagnetiske spekteret. Jo kortere bølger, jo mer energi har de." },
    `Radiobølgene fra Amirs sender, varmen fra brenneren og lyset fra hodelykta er altså samme slags bølge. Bare bølgelengden er ulik. **Radiobølger** kan være meterlange. **Infrarød** stråling merker vi som varme. Synlig lys går fra rødt, med de lengste bølgene, til fiolett, med de korteste. **Ultrafiolett** (UV), **røntgen** og **gamma** har så mye energi at de kan skade celler.

### Lys som snur, og lys som bøyer av

Når lys treffer noe, kan tre ting skje. Det kan bli kastet tilbake (**refleksjon**), gå gjennom eller bli slukt (**absorpsjon**).

Et speil kaster lyset tilbake med samme vinkel som det kom inn. Snø er ujevn, så hvert korn kaster lyset i sin retning. Nesten alt blir kastet tilbake, i alle farger. Derfor er snø hvit.

Går lyset på skrå *inn* i et stoff der det går saktere, bøyer det av. Det heter **brytning**. Tenk på en pulk som glir på skrå fra hard is over i dyp snø: Den ene siden bremses først, og pulken svinger.`,
    { f: halokrystall(), t: "Lyset brytes på vei inn i iskrystallen og på vei ut. Til sammen blir det omtrent 22 grader." },
    `Der har vi haloen. Høyt oppe svever millioner av små iskrystaller, og de har seks kanter fordi vannmolekylene i is binder seg i sekskanter. Alle gjør det samme med lyset. De som ligger 22 grader fra sola, sett fra deg, sender lyset inn i øyet ditt. Til sammen blir det en ring. Rødt lys brytes minst og havner innerst.

Et **prisme** gjør det samme, og det gjør vanndråper i en **regnbue** også. Newton viste på 1660-tallet at fargene ikke lages i glasset. De er i det hvite lyset fra før, og glasset sorterer dem.`,
    { eks: "Hvor lang tid bruker lyset fra sola til jorda? Avstanden er 150 millioner kilometer.", los: ["$t=\\frac{s}{v}=\\frac{150\\,000\\,000}{300\\,000}=500$ sekunder.", "$500:60\\approx 8,3$ minutter.", "Når du ser sola gå ned bak horisonten, ser du altså hvor den var for åtte minutter siden."] },
    `### Hvorfor gammel is er blå

I gropa Ragnhild graver, blir lyset svakt blått jo dypere hun kommer. Isen er ikke farget. Men den *sluker* litt rødt lys for hver meter, og nesten ikke noe blått. En tynn skive ser klar ut. Etter noen meter er det bare det blå som er igjen til å komme ut mot øyet.

Slik er det med alle ting: **Fargen vi ser, er den tingen ikke har slukt.** Teltet er oransje fordi stoffet sluker blått og kaster tilbake rødt og gult.`,
    { f: blais(), t: "Is slipper blått lys lengst. Rødt blir slukt først." },
    `På en skjerm er det omvendt. Den *sender ut* lys fra røde, grønne og blå punkter. Når lys legges sammen, blir det lysere: Rødt og grønt gir gult, og alle tre gir hvitt.

### Øyet, og hva snøen gjør med det

Øyet er en mottaker for lys. **Hornhinnen** og **linsen** bryter lyset så det samles på **netthinnen** bakerst. Der sitter to slags celler: **staver**, som virker i svakt lys, og **tapper**, som ser farger. De gjør lyset om til nervesignaler.`,
    { f: F.bilde("oye", { navn: true, anim: false, maks: 600 }), t: "Øyet i snitt. Bildet på netthinnen er opp ned, og hjernen snur det." },
    `Nysnø kan kaste tilbake opptil 80 prosent av UV-strålingen. Øynene får den altså både ovenfra og nedenfra, og den er sterkere i høyden. Hornhinnen kan bli solbrent. Det merkes ikke før 6–12 timer senere, og da kjennes det som sand under øyelokkene. Det heter **snøblindhet** og går som regel over på et døgn eller to.

Folk i Arktis har løst problemet i minst tusen år. Snøbriller av tre eller bein med en smal spalte slipper inn akkurat nok lys til å se, og nesten ingen UV.`,
    { feil: "«All stråling er farlig.»", rett: "Lys fra en lampe og varme fra en ovn er også stråling. Det avgjørende er hvor mye energi strålingen har, og hvor mye du får. Radiobølger har for lite energi til å ødelegge molekyler. UV har nok, og derfor trenger huden og øynene beskyttelse." },
    { gjor: "**Du trenger:** et glass med rette sider, vann, en blyant, et hvitt ark, en mynt og en skål som ikke er gjennomsiktig.\n\n1. Tegn en pil på arket. Se på den gjennom glasset uten vann. Hell i vann, og flytt arket langsomt bakover. Hva skjer med pila, og hvorfor?\n2. Sett blyanten på skrå i vannet, og tegn det du ser fra siden.\n3. Legg mynten i skåla. Gå bakover til kanten akkurat skjuler den. Få noen til å helle i vann uten å flytte mynten. Hva ser du?\n\n**Forklar** hver av de tre med brytning. Tegn lysstrålen fra mynten til øyet før og etter at vannet kom i.\n\n**Sikkerhet:** Se aldri rett på sola, verken med øynene, briller eller et glass vann. Det kan gi varig skade uten at det gjør vondt.", navn: "Forsøk: Pila som snur" }
  ], oppg: [
    { grad: 1, sp: "Sett i rekkefølge fra lengst til kortest bølgelengde: røntgen, rødt lys, radiobølger, blått lys, infrarødt, UV.", svar: "Radiobølger, infrarødt, rødt lys, blått lys, UV, røntgen." },
    { grad: 2, sp: "Hvilken farge ser vi?\n\na) En rød genser i hvitt lys\n\nb) Den samme genseren i rent grønt lys\n\nc) Rødt og blått lys som treffer det samme stedet på en hvit vegg", svar: "a) Rød. b) Svart eller svært mørk, for det er ikke noe rødt lys å kaste tilbake. c) Rosa-lilla, som kalles magenta." },
    { grad: 3, sp: "En landmåler måler avstand med laser. Lyset kommer tilbake etter 2 mikrosekunder (0,000002 s). Hvor langt unna er veggen laseren peker på?", svar: "Lyset har gått 300 000 km/s · 0,000002 s = 0,6 km = 600 m fram og tilbake. Avstanden er 300 m." },
    { grad: 4, sp: "Hvorfor blir en regnbue bare synlig når du har sola i ryggen, mens en halo står *rundt* sola? Bruk ordene brytning og refleksjon.", svar: "I regnbuen går lyset inn i dråpen med brytning, blir reflektert på baksiden og kommer ut igjen omtrent samme vei. Derfor må du ha sola bak deg. I haloen går lyset tvers gjennom iskrystallene og bøyes bare 22 grader. Det fortsetter altså nesten rett fram, og du må se mot sola for å fange det." },
    { grad: 4, sp: "En på laget glemmer brillene og går i overskyet vær. «Det er jo ingen sol», sier vedkommende. Skriv et svar som forklarer risikoen, når plagene kommer, og hva som bør gjøres hvis øynene begynner å svi.", svar: "For eksempel: UV går gjennom tynne skyer, og snøen kaster det meste tilbake, så øynene får stråling både ovenfra og nedenfra. Du merker ingenting nå, men om 6–12 timer kan det kjennes som sand i øynene. Da må du være i mørket eller ha tette briller, ikke gni, ta ut linser, og få hjelp av lege hvis det ikke er bedre etter et døgn eller to." },
    { grad: 5, sp: "Den samme haloen er 22 grader i Norge, på Grønland og i Australia. Bruk det til å argumentere for at iskrystaller har samme form overalt. Hva ville du tenkt hvis noen fant en ring på 46 grader?", svar: "Vinkelen bestemmes av formen på krystallen og av hvor mye is bryter lyset. Når den er lik overalt, må både formen og stoffet være like, altså sekskanter av is. En ring på 46 grader betyr at lyset har gått inn og ut gjennom to flater som står i en annen vinkel til hverandre, for eksempel inn på en side og ut gjennom endeflaten. (Slike ringer finnes, og de er sjeldnere og svakere.) Det trenger altså ikke bety at krystallene er annerledes." }
  ] },

  { navn: "Fra isen til Florø", ferd: ["nf9-sender"], antall: [1, 1, 2, 1, 1], inn: [
    `Kvelden i Florø er lys. Kl. 21 plinger det i mobilen til Grete: «20 km. Sum 384. −31. Batteri 7. Vi er på toppen.» Det tok to sekunder fra Amir trykket på knappen, til hun leste det. Meldingen har vært innom verdensrommet.

### Det samme systemet hver gang

All kommunikasjon er bygd likt, enten det er røyksignaler, morse eller mobil:`,
    { f: flytkort([["informasjon", "#fdeec7"], ["sender:\nkoder", "#dbe9f6"], ["signal\npå vei", "#f6d9cf"], ["mottaker:\ntolker", "#dbe9f6"], ["informasjon", "#fdeec7"]], { s: 17, b: 116, alt: "Fem bokser med piler: informasjon, sender som koder, signal på vei, mottaker som tolker, informasjon" }), t: "Sender og mottaker må bruke den samme koden." },
    `**Senderen** gjør informasjon om til et **signal**. **Mottakeren** gjør signalet tilbake til informasjon. Begge må kjenne den samme **koden**, ellers er signalet bare støy. Grete kunne morsekode. For henne var «··· --- ···» et rop om hjelp. For andre var det piping.

Radiobølger lages ved at elektroner svinger fram og tilbake i en antenne. Når bølgen treffer en annen antenne, får den elektronene der til å svinge i takt. En jevn bølge bærer ikke noe budskap. For å sende noe må senderen *forandre* den: styrken, frekvensen eller tidspunktet. Det heter **modulasjon**.

### Alt blir til tall

Moderne utstyr sender **digitalt**: bare nuller og enere. Ett slikt siffer er en **bit**. Med én bit kan du skille mellom to ting, og for hver ny bit dobles antallet. Åtte bit er en **byte** og gir 256 muligheter.`,
    { eks: "Hver tiende minutt sender sporsenderen et nummer, posisjonen, batterinivået og en kontroll. Hvor stor er meldingen, og hvor mye blir det på et døgn?", los: ["Nummeret: 24 bit. Breddegrad: 24 bit. Lengdegrad: 24 bit. Klokkeslett: 16 bit. Batteri: 8 bit. Kontroll: 8 bit.", "Til sammen $24+24+24+16+8+8=104$ bit $=13$ byte.", "I døgnet: $6\\cdot 24=144$ meldinger, altså $144\\cdot 13=1872$ byte. Under to kilobyte.", "Et bilde fra mobilen er på rundt 3 millioner byte. Det er like mye som sporsenderen bruker på over fire *år*. Derfor får Grete tall og ikke bilder."] },
    { tenk: "Hvor nøyaktig kan en posisjon bli med 24 bit?", svar: "24 bit gir $2^{24}$, nesten 17 millioner mulige verdier. Rundt hele jorda er det 40 000 kilometer. Da blir hvert trinn omtrent 2,4 meter. Nøyaktig nok til å finne et telt." },
    `### Hvorfor nuller og enere slår alt annet

På veien blir signalet svakere, og det får **støy** fra annet utstyr, fra været og fra sola. Et **analogt** signal, der styrken kan ha alle verdier, blir ødelagt litt etter litt, og ingen kan vite hva som var der fra begynnelsen. Et digitalt signal har bare to mulige verdier. Da kan mottakeren runde av.`,
    { f: bitstoy(), t: "Så lenge støyen er mindre enn halve avstanden mellom 0 og 1, blir meldingen helt perfekt." },
    `Blir støyen for stor, blir noen bit feil. Derfor sender alle gode systemer med en **kontroll**. Den enkleste er å legge til én bit slik at det alltid er et *partall* enere. Kommer det fram et oddetall, vet mottakeren at noe er galt, og ber om å få det en gang til.`,
    { eks: "Grete får disse med kontrollbit til slutt: 1011 0100 1 og 0110 0011 0. Kan hun stole på dem?", los: ["Den første: 1 + 0 + 1 + 1 + 0 + 1 + 0 + 0 + 1 = 5 enere. Det er et oddetall. Noe er feil.", "Den andre: 0 + 1 + 1 + 0 + 0 + 0 + 1 + 1 + 0 = 4 enere. Det er et partall, så den ser riktig ut.", "Helt sikker er hun ikke. Er *to* bit snudd, blir antallet fortsatt et partall. Bedre kontroller bruker flere bit."] },
    `### Opp i rommet og ned igjen

Hvor går meldingen? Ikke rett til Florø. Jorda er rund, og radiobølgene fra en slik sender går i rette linjer. De ville forsvunnet ut i rommet. Men omtrent 780 kilometer over isen går det satellitter. Det er 66 av dem i nettet Amir bruker, og hver suser rundt jorda på cirka 100 minutter. Det er alltid minst én over horisonten. Satellitten sender videre til naboen, og til slutt går meldingen ned til en stasjon på bakken. Resten går i fiberkabler, som lysglimt.

Signalet blir svakt på en slik reise. Det sprer seg ut til alle kanter, og jo lenger unna, jo større flate skal det dekke.`,
    { f: spredning(), t: "Dobbelt så langt unna: en firedel av energien på hver rute. Tre ganger så langt: en nidel." },
    { regel: "- **Senderen** har ikke strøm, er for kald, eller er i stykker.\n- **Veien** er sperret: fjell, metall, tykk våt snø, eller ingen satellitt i sikte.\n- **Mottakeren** hører ikke etter, eller bruker feil kode.\n- **Det er ingenting å sende.**\n\nStillhet er altså også et signal. Men den sier ikke *hvilken* av de fire det er.", navn: "Fire grunner til at det er stille" },
    `### De som lyttet til stillheten

Grete vet mer om stillhet enn de fleste. Da hun begynte på Florø Radio, sendte skip nødmeldinger med morse på én bestemt frekvens, 500 kilohertz. Problemet var at alle andre også snakket der. Et svakt nødrop kunne drukne.

Løsningen var genial og enkel. To ganger hver time, i tre minutter, skulle alle stasjoner i hele verden *tie stille* og bare lytte. På klokkene i radiorommene var de minuttene malt røde.`,
    { f: klokke500(), t: "Klokka i radiorommet. I de to røde feltene var det forbudt å sende noe annet enn nødmeldinger." },
    { les: "Basens bok", av: "Florø, lørdag 16. mai", tekst: "Klokka fra radiorommet henger på kjøkkenet. Den tok jeg med da de skrudde av morsen i 1999.\n\nFolk tror telegrafister var flinke til å snakke. Vi var flinke til å høre etter. Tre minutter er lenge når du ikke hører noe og er nødt til å bestemme deg for om det er fordi alt er bra.\n\nAmir skriver at batteriet er på 13." },
    `### Når bølgen er et måleinstrument

Sender og mottaker kan også være på samme sted. Da sender du et signal, venter på ekkoet og regner ut avstanden. Slik har forskere kartlagt bunnen under innlandsisen. Et fly sender radiobølger rett ned. Isen slipper dem gjennom, men fjellet under kaster dem tilbake.`,
    { eks: "Et radarfly over toppen av ruta får ekko fra fjellet 30 mikrosekunder etter ekkoet fra overflaten. I is går radiobølger 168 meter per mikrosekund. Hvor tykk er isen?", los: ["Bølgen har gått $168\\cdot 30=5040$ m gjennom isen.", "Det er ned *og* opp. Tykkelsen er $5040:2=2520$ m.", "Isen er altså omtrent to og en halv kilometer tykk. Overflaten ligger 2490 meter over havet. Fjellet der nede ligger på høyde med havet, presset ned av vekten."] },
    { gjor: "**Lag et varslingssystem for fire.** Dere trenger to lommelykter, papir, blyant og en lang korridor eller et uteområde.\n\n1. Velg ti meldinger det er bruk for på tur, for eksempel «alt vel», «vi venter», «trenger mat», «send hjelp».\n2. Gi hver av dem en kode med fire bit: langt blink er 1, kort er 0. Legg til en kontrollbit.\n3. Del dere i sender og mottaker. Send fem meldinger. Skriv ned bit for bit.\n4. Øk avstanden, eller la noen lage støy ved å blinke med en tredje lykt. Når begynner det å bli feil?\n5. Bestem en regel: Hva gjør mottakeren når det ikke kommer noe?\n\n**Vurder:** Hva er sender, signal, kode og mottaker hos dere? Hvilken forbedring ga størst virkning?\n\n**Sikkerhet:** Ikke lys inn i øynene på noen.", navn: "Gjør dette: Lyskoden" }
  ], oppg: [
    { grad: 1, sp: "Hva er sender, signal og mottaker når\n\na) en dørklokke ringer\n\nb) en fjernkontroll skrur på TV-en", svar: "a) Sender: knappen og klokka. Signal: lyd. Mottaker: øret ditt. b) Sender: fjernkontrollen. Signal: infrarødt lys. Mottaker: en sensor i TV-en." },
    { grad: 2, sp: "Hvor mange ulike meldinger kan du lage med\n\na) 3 bit\n\nb) 5 bit\n\nc) 10 bit?", svar: "a) 8, b) 32, c) 1024" },
    { grad: 3, sp: "Tre meldinger kommer fram med kontrollbit til slutt (partall enere). Hvilken er feil?\n\na) 1100 1\n\nb) 0111 1\n\nc) 1001 0", svar: "a. Den har tre enere, som er et oddetall. De to andre har fire og to." },
    { grad: 4, sp: "Et talesignal måles 8000 ganger i sekundet med 8 bit hver gang. Hvor mange bit blir det i sekundet? Musikk på CD måles 44 100 ganger i sekundet med 16 bit i to kanaler. Hvor mange ganger mer er det? Hva får vi igjen for det?", svar: "Tale: 8000 · 8 = 64 000 bit i sekundet. CD: 44 100 · 16 · 2 = 1 411 200 bit i sekundet, omtrent 22 ganger så mye. Flere målinger gjør at også lyse toner kommer med, og flere bit gir finere trinn, så lyden ligner mer på originalen. I en telefonsamtale er det nok å forstå ordene." },
    { grad: 5, sp: "Sporsenderen slutter å virke. Lag et skjema med de fire grunnene til stillhet. For hver av dem: Hva ville Grete ventet å se *før* det ble stille? Hva kan hun gjøre fra Florø for å skille dem fra hverandre?", svar: "Senderen uten strøm: Batteritallene har sunket jevnt i flere dager, og tidspunktet stemmer med prognosen. Veien sperret: Meldingene kommer ujevnt eller blir borte bare på bestemte steder. Hun kan se på kart og værvarsel. Mottakeren: Hun kan be en annen sjekke nettsiden, eller spørre selskapet om andre sendere virker. Ingenting å sende eller noe galt med laget: Uventet tid, god strøm, kanskje dårlig vær eller en rar siste melding. Hun kan også se etter om nødpeilesenderen er utløst. Er den *ikke* det, er det et godt tegn, men ikke et bevis." },
    { grad: 5, sp: "Regelen om de tre tause minuttene krevde at alle i hele verden fulgte den. Drøft hvorfor den virket så lenge, og om noe lignende kunne fungert på nettet i dag.", svar: "Den virket fordi alle hadde nytte av den: Neste gang kunne det være ditt eget skip. Det var få sendere, de som brukte dem, var utdannet, og brudd ble hørt av alle. På nettet er det milliarder av brukere, få felles regler og ingen felles klokke. Til gjengjeld trengs det kanskje ikke, for nødsamtaler har egne nummer og egne frekvenser, og systemene kan gi dem forrang automatisk. Et godt svar skiller mellom teknikk (kanaler nok) og folk (vilje til å tie)." }
  ] },

  { navn: "Test deg selv", km: "KM13859 KM13856", inn: [
    `Oppgavene om bølger ser ulike ut, men nesten alle handler om fart, tid og avstand, eller om hva som skjer på grensen mellom to stoffer. Sjekk alltid tre ting: Hvilken bølge er det? Hvilket stoff går den i? Går den én vei eller fram og tilbake?`,
    { tab: [["Bølge", "Fart omtrent", "Trenger stoff?"], ["lyd i luft", "340 m/s", "ja"], ["lyd i vann", "1500 m/s", "ja"], ["lys og radio i luft", "300 000 km/s", "nei"], ["radio i is", "168 000 km/s", "nei"]], t: "Fire farter det er greit å ha i hodet. Lyd går raskere i tette stoffer, lys går saktere." },
    { eks: "Et skip sender en lydpuls og en lyspuls ned i sjøen samtidig. Bunnen ligger 750 meter nede. Hvor lenge er lyden borte, og hvorfor brukes ikke lyset?", navn: "Mønstersvar: tall og forklaring i samme svar", los: ["Lyden går ned og opp: $2\\cdot 750=1500$ m.", "$t=\\frac{s}{v}=\\frac{1500}{1500}=1$ sekund.", "Lyset er mye raskere, men sjøvann sluker det. Etter et par hundre meter er nesten alt borte, også det blå. Det kommer ikke noe tilbake.", "Raskest er altså ikke alltid best. Signalet må kunne *komme fram*. Det er grunnen til at ubåter og hvaler bruker lyd."] },
    `### Mandag 18. mai

Så kommer dagen. Det er utforbakke for første gang på tre uker, og de går 31 kilometer. Klokka 21 plinger det i Florø.`,
    { les: "Melding fra isen", av: "mandag 18. mai kl. 21.00", tekst: "31 km. Sum 415. −27 i dag tidlig. Batteri 2.\n\nAlt vel. Mye vind i trynet, god fart. Blir det stille nå, vet du hvorfor. God natt, Grete." },
    { les: "Basens bok", av: "Florø, mandag 18. mai", tekst: "Kl. 21.03: Svarte «God natt. Pass på dere selv». Ikke bekreftet lest.\n\nKl. 21.47: Siste posisjon fra sporsenderen. Etter det ingenting.\n\nKl. 22.30: Fortsatt ingenting. Jeg hadde skrevet «tomt natt til tirsdag, pluss minus en dag» den 14. mai. Det ligger foran meg på bordet.\n\nJeg har rett. Det er en rar ting å være lei seg for." },
    `Prognose 3 slo til. Sporsenderen stanset omtrent sju timer før linja sa, godt innenfor intervallet. Et kaldt batteri gir ikke fra seg det siste, akkurat som du kunne regne med.

Men hør på hva Grete egentlig vet. Hun vet at stillheten kom *når den skulle*. Hun vet ikke at alt er bra. En forklaring som passer, er ikke det samme som et bevis. Regelen på side 1 står der for akkurat dette: Kommer det ikke et livstegn innen klokka 21 tirsdag, ringer hun redningstjenesten, uansett hvor gode forklaringer hun har.

### Prognose 4: Når kommer neste livstegn?

Batteriet er tomt, men panelet virker. Bruk det du vet:

- Halve panelet gir på det meste 9 W når sola står høyt. I snitt gir det 10 Wh om dagen.
- Telefonen bruker 2 W. Å starte den, finne en satellitt og sende en kort melding tar rundt et kvarter.
- Batteriet nekter å lade når det er under 0 °C. Hvor det ligger om natta, vet ikke Grete.
- Målt i norsk tid står sola opp omtrent klokka 7 og går ned halv tre om natta. Høyest står den rundt klokka 17.

Regn også på hva som må til. Hvor mye energi krever en melding, og hvor fort kan panelet skaffe den? Da ser du om det er energien, kulda eller tiden på døgnet som bestemmer. Når bør det komme noe? Hva er det tidligste som er rimelig? Hvilket klokkeslett ville gjort *deg* urolig? Skriv det ned før du blar om.`
  ], oppg: [
    { grad: 1, sp: "Hvilke av disse er tverrbølger, og hvilke er langsbølger?\n\na) lyd\n\nb) lys\n\nc) en bølge på et hoppetau", svar: "a) Langsbølge. b) og c) Tverrbølger." },
    { grad: 2, sp: "En radiostasjon sender på 100 MHz, altså 100 000 000 Hz. Radiobølger går 300 000 000 m/s. Hvor lang er bølgen?", svar: "300 000 000 : 100 000 000 = 3 m" },
    { grad: 3, sp: "Finn og rett tre feil: «Radiobølger er en slags lyd som vi ikke kan høre. De går med 340 m/s og trenger luft for å komme fram.»", svar: "Radiobølger er elektromagnetiske bølger, som lys, ikke lyd. De går med 300 000 km/s. De trenger ikke luft eller noe annet stoff." },
    { grad: 3, sp: "Hvor mye energi trengs det for å sende én melding, når telefonen bruker 2 W i et kvarter? Hvor lang tid bruker halve panelet på å lade det når det gir 9 W?", svar: "E = 2 · 0,25 = 0,5 Wh. t = 0,5 : 9 ≈ 0,056 timer, litt over tre minutter. Energien er altså ikke problemet når sola først skinner. Problemet kan være at batteriet er for kaldt til å lades, eller at det må ha litt mer i seg før elektronikken våkner." },
    { grad: 4, sp: "Skriv prognose 4 med fire ledd: Når kommer neste livstegn?", svar: "For eksempel: Data: Batteriet stanset 21.47. Panelet gir opptil 9 W, og en melding krever bare 0,5 Wh. Modell: De går til vanlig på dagen, og Amir varmer batteriet før han lader. Svar: Tidligst tirsdag midt på dagen, mest trolig mellom klokka 15 og 21, når sola står høyt. Forbehold: Er det overskyet, eller er batteriet frosset, kan det ta lenger tid. Uro: Er det ikke kommet noe til klokka 21, har det gått et helt døgn, og da skal det ringes uansett. Et godt råd er å gjøre klar meldingen til redningstjenesten på forhånd." },
    { grad: 5, sp: "Grete kan gjøre to feil: ringe når alt er bra, eller la være når noe er galt. Hva koster hver av dem? Drøft hvorfor de bestemte grensen på 24 timer *før* turen, og ikke overlot det til Grete å vurdere underveis.", svar: "Falsk alarm: Et helikopter blir sendt ut i unødig fare, det koster penger, og turen kan bli avbrutt. For sen alarm: Noen kan dø. Den andre feilen er mye mer alvorlig, så grensen må settes slik at den sjelden skjer, selv om det gir flere falske alarmer. Når regelen er bestemt på forhånd, av alle, slipper Grete å forhandle med seg selv midt på natta. Hun er sliten og vil gjerne tro at alt er bra, og da er det lett å finne en god forklaring. (Det er bekreftelsesfella.) Ulempen er at regelen ikke tar hensyn til det hun vet, for eksempel at batteriet var ventet tomt." }
  ] }
  ],
  sam: ["En bølge frakter energi uten å frakte stoffet med seg: $v=f\\cdot \\lambda$.", "Lyd er en langsbølge og trenger et stoff. Frekvensen gir tonehøyden, amplituden gir lydstyrken.", "10 dB mer er ti ganger så mye energi. For hver 3 dB over 85 halveres den trygge tiden.", "Lys, radio, varme og UV er elektromagnetiske bølger med ulik bølgelengde.", "Lys brytes når det går på skrå inn i et nytt stoff. Fargen vi ser, er den som ikke blir slukt.", "Informasjon → kode → sender → signal → mottaker → tolking.", "Digitale signaler tåler støy fordi mottakeren kan runde av til 0 eller 1.", "Stillhet kan ha fire grunner: senderen, veien, mottakeren eller at det ikke er noe å sende."]
}
]];
}
