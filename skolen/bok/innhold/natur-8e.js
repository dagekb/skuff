/* Naturfag 8, kapittel 5: økosystemet. Livet på vraket undersøkes torsdag 18. februar 2027.
   Lysmodellen: lyset halveres for hver femte meter (K = 0,14 per meter), så det er 1,6 % igjen på 30 m og 0,5 % på 38 m.
   Ravnas áhkku (f. 1952) kjente stedet som et sted der garn blir sittende: faren hennes mistet et garn der i 1971. Det er garnet over forskipet. */
{
const { S, SJO, DYP, BLEK, RUST, KALK, GUL, GRONN, ROD, BLA, GRA, BUNN, KULL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, vrakplan, skrog, doedhand } = BOKER["natur-8"].v;

const lyssoner = () => { const Y = m => 34 + m * 8.6; let u = `<defs><linearGradient id="lz8" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a5d3e4"/><stop offset=".3" stop-color="#4b90b0"/><stop offset=".7" stop-color="#1f5774"/><stop offset="1" stop-color="#103347"/></linearGradient></defs>` + R(56, 34, 584, 362, "url(#lz8)", 0, 0);
  u += P(`M56 34H${56 + 200}` + seri(39, i => `L${rd(56 + 200 * Math.pow(.5, i / 5))} ${rd(Y(i))}`) + `V${Y(38)}H56Z`, "#ffe58a", 0, S, 'opacity=".8"') + P(`M640 34L618 90L560 176L520 240L470 ${Y(33)}L350 ${Y(38)}H56V396H640Z`, "#8d8268", 2);
  u += [[606, 104, -30], [584, 138, -34], [556, 180, -36], [532, 218, -36], [516, 244, -36]].map(([x, y, v], i) => G(x, y, 1, seri(5, k => strek(`M0 0C${-14 + k * 6} -${20 - i * 1.6} ${-22 + k * 10} -${30 - i * 2} ${-26 + k * 12} -${46 - i * 4}`, k % 2 ? "#7a6a1e" : "#93802a", 5)), v)).join("") + G(74, Y(38) - 77, .3, skrog({ garn: true })) + inn(F.dyr("torsk", { b: 90 }), 296, 296, 54, 34);
  u += seri(5, i => strek(`M50 ${Y(i * 10)}h8`, S, 2) + TX(44, Y(i * 10) + 6, i * 10, { s: 17, a: "end", v: 500 })) + TX(4, 18, "dybde (m)", { s: 17, a: "start" }) + TX(176, 18, "lys: 100 %", { s: 17 });
  u += [[5, "50 %"], [10, "25 %"], [20, "6 %"], [30, "1,6 %"]].map(([m, t]) => TX(64 + Math.max(200 * Math.pow(.5, m / 5), 10) + 2, Y(m) + 6, t, { s: 17, a: "start", f: "#fff", halo: "#1c4a63" })).join("") + TX(498, 92, "tang og tare", { s: 18, a: "end", f: "#fff", halo: "#1c4a63" }) + TX(498, 114, "trenger lys", { s: 17, a: "end", f: "#fff", halo: "#1c4a63", v: 500 }) + strek(`M118 ${Y(30)}H494`, "#fff", 1.6, 'stroke-dasharray="6 6"') + TX(440, Y(30) - 9, "tarens grense, ca. 30 m", { s: 17, a: "end", f: "#fff", halo: "#1c4a63" });
  return fig(644, 398, u + R(56, 34, 584, 362, "none", 0, 2), "Snitt gjennom fjorden fra overflaten til 40 meter. Lyset er halvert for hver femte meter. Taren vokser ned til omtrent 30 meter. Vraket ligger på 38 meter, der det er en halv prosent lys igjen", 620); };

/* ---------- Næringsnettet på vraket ---------- */
const NETT = { plante: [96, 392, "planteplankton"], doed: [400, 392, "dødt materiale"], dyre: [96, 268, "raudåte"], hand: [250, 268, "dødmannshånd"], reke: [400, 268, "reke"], krabbe: [548, 268, "krabbe"], sild: [96, 146, "sild"], torsk: [400, 146, "torsk"], sel: [250, 38, "sel"] };
const vraknett = () => { const tegn = { plante: () => [[-20, -14, 13], [14, -20, 10], [24, 8, 12]].map(([x, y, q]) => C(x, y, q, "#9fc65c", 2) + seri(8, i => strek(`M${x} ${y}l${rd(q * .8 * Math.cos(i * .785))} ${rd(q * .8 * Math.sin(i * .785))}`, "#4f7a22", 1.2)) + C(x, y, 3, "#4f7a22", 0)).join("") + seri(4, i => R(-34 + i * 12, 14, 11, 9, "#c3cf52", 2, 1.6)), dyre: () => E(4, 0, 28, 11, "#f0a58a", 2) + P("M30 2l16 -7v14Z", "#f0a58a", 2) + strek("M-22 -4C-16 -30 14 -34 34 -26M-22 4C-16 28 12 32 30 26", S, 2) + strek("M-10 10l-6 10M0 11l-4 11M10 10l-2 11", S, 1.8) + C(-20, -1, 3, "#b0302a", 1), hand: () => doedhand(0, 26, .9, "#fbe3c8"), doed: () => seri(16, i => C(-34 + (i * 23) % 70, -22 + (i * 17) % 44, 2.4 + i % 3, i % 3 ? "#a8a08c" : "#6f6757", 1)) };
  let u = [["plante", "dyre"], ["plante", "hand"], ["plante", "doed"], ["dyre", "hand"], ["dyre", "sild"], ["doed", "reke"], ["doed", "krabbe"], ["reke", "torsk"], ["krabbe", "torsk"], ["sild", "torsk"], ["sild", "sel"], ["torsk", "sel"]].map(([a, b]) => { const [x1, y1] = NETT[a], [x2, y2] = NETT[b], d = Math.hypot(x2 - x1, y2 - y1), ux = (x2 - x1) / d, uy = (y2 - y1) / d, opp = Math.abs(uy) > .5, p = opp ? 36 : 60, q = !opp ? 60 : Math.abs(ux) > .3 ? 66 : 58; return pil(x1 + ux * p, y1 + uy * p, x2 - ux * q, y2 - uy * q, "#6a7680", 2.8); }).join("");
  u += Object.entries(NETT).map(([k, [x, y, n]]) => G(x, y, 1, (tegn[k] ? tegn[k]() : inn(F.dyr(k, { b: 100 }), -43, -36, 86, 66)) + TX(0, 46, n, { s: 18, halo: "#fff" }))).join("");
  return fig(640, 446, u, "Næringsnett på vraket. Planteplankton blir spist av raudåte og dødmannshånd. Raudåte blir spist av sild og dødmannshånd. Dødt materiale blir spist av reke og krabbe. Torsken spiser sild, reke og krabbe, og selen spiser sild og torsk", 600); };
const ruter = () => { const valgt = { 3: 4, 11: 7, 18: 2, 26: 5, 37: 7 }; return fig(620, 212, seri(40, i => { const x = 10 + (i % 10) * 60, y = 4 + Math.floor(i / 10) * 44, v = valgt[i]; return R(x, y, 60, 44, v ? "#fff" : "#a8765a", 0, v ? 3 : .8, v ? S : "#6d4433") + (v ? TX(x + 30, y + 29, v, { s: 21, v: 700 }) : ""); }) + TX(310, 206, "skutesiden, delt i ruter på 0,25 m²", { s: 18, v: 500 }), "Skutesiden delt i 40 ruter. Fem av dem er trukket ut tilfeldig, og tallene i dem er 4, 7, 2, 5 og 7", 560); };
const seri2 = (n, f) => Array.from({ length: n }, (_, i) => f(i));
const baereevne = () => diagram({ b: 560, h: 300, x: [0, 12, 2], y: [0, 800, 200], xn: "tid (år)", yn: "antall dyr i bestanden", serier: [{ p: seri2(8, i => [i * .7, 20 * Math.pow(2, i * .7)]).filter(p => p[1] < 800), f: GRA, navn: "uten grense", sted: [3, 620], punkt: false, stiplet: true }, { p: seri2(13, i => [i, 500 / (1 + 24 * Math.pow(.44, i))]), f: BLA, navn: "med bæreevne", sted: [9.2, 400], punkt: false }], ekstra: (X, Y) => strek(`M${X(0)} ${Y(500)}H${X(12)}`, ROD, 2.4, 'stroke-dasharray="8 6"') + TX(X(11.9), Y(500) - 9, "bæreevnen", { s: 16, a: "end", f: ROD }), alt: "To kurver som starter på 20 dyr. Den ene dobler seg hvert år og går ut av diagrammet. Den andre flater ut ved 500, som er bæreevnen", maks: 520 });

/* ---------- Fotosyntese ---------- */
const gjennom = () => { const k = (x, y, b, t, f) => R(x, y, b, 58, f, 8, 2.4) + TX(x + b / 2, y + 36, t, { s: 19 }); return fig(640, 280, k(86, 40, 150, "produsenter", "#cfe6c2") + k(300, 40, 150, "forbrukere", "#f3cfa9") + k(196, 178, 150, "nedbrytere", "#d9c9b4") + pil(4, 69, 82, 69, "#e2a11e", 7) + TX(30, 48, "lys", { s: 19 }) + pil(240, 69, 296, 69, "#e2a11e", 5) + pil(400, 102, 330, 174, "#e2a11e", 4) + pil(454, 69, 530, 69, ROD, 5) + pil(350, 207, 530, 207, ROD, 5) + strek("M200 38V12H480V34", ROD, 0) + TX(538, 145, "varme ut", { s: 20, a: "start", f: "#a02a1c" }) + strek("M192 207C120 206 112 160 122 116", BLA, 4) + pil(121, 122, 126, 102, BLA, 4) + TX(104, 176, "stoffene\ntilbake", { s: 18, a: "end", f: BLA }) + TX(320, 268, "energi går rett gjennom, stoffer går i ring", { s: 19 }), "Lys går inn til produsentene, videre til forbrukere og nedbrytere, og ut som varme. Stoffene går tilbake fra nedbryterne til produsentene", 500); };
const kretsgang = () => fig(640, 250, E(130, 124, 104, 62, "#a9d18e", 2.6) + seri(4, i => R(66 + i * 34, 98 + (i % 2) * 10, 26, 9, "#4f8f3d", 4, 1.4) + R(66 + i * 34, 111 + (i % 2) * 10, 26, 9, "#4f8f3d", 4, 1.4)) + E(510, 124, 104, 62, "#f3bd8e", 2.6) + strek("M422 124C432 92 444 92 452 124S474 156 484 124S506 92 516 124S538 156 548 124S572 92 598 124", "#b4582a", 3.4) + TX(130, 162, "kloroplast", { s: 18 }) + TX(510, 176, "mitokondrie", { s: 18 }) + strek("M176 62C250 22 390 22 452 62", GRONN, 5) + pil(440, 54, 462, 70, GRONN, 5) + strek("M464 190C390 232 250 232 188 194", ROD, 5) + pil(200, 200, 178, 184, ROD, 5) + TX(320, 66, "sukker + oksygen", { s: 19, f: "#25633a", halo: "#fff" }) + TX(320, 196, "karbondioksid + vann", { s: 19, f: ROD, halo: "#fff" }) + pil(34, 14, 78, 66, "#e2a11e", 5) + TX(48, 16, "lys inn", { s: 18, a: "start" }) + pil(574, 70, 614, 20, "#e2a11e", 5) + TX(604, 14, "energi til cellen", { s: 18, a: "end" }), "Kloroplasten bruker lys, karbondioksid og vann og lager sukker og oksygen. Mitokondrien bruker sukker og oksygen og gir energi, karbondioksid og vann", 600);
const doegn = () => diagram({ b: 560, h: 290, x: [0, 24, 4], y: [0, 20, 5], xn: "klokka", yn: "karbondioksid per time (enheter)", serier: [{ p: [[0, 0], [5, 0], [7, 4], [9, 11], [11, 16], [13, 18], [15, 16], [17, 11], [19, 4], [21, 0], [24, 0]], f: GRONN, navn: "fotosyntese", sted: [20, 12], punkt: false, glatt: false }, { p: [[0, 4], [24, 4]], f: ROD, navn: "celleånding", sted: [12, 2], punkt: false }], alt: "Fotosyntesen er null om natta, passerer celleåndingen klokka 7 og 19 og er størst midt på dagen. Celleåndingen er 4 hele døgnet", maks: 520 });
const skiver = () => diagram({ b: 520, h: 280, x: [0, 12, 2], y: [0, 10, 2], xn: "tid (minutter)", yn: "bladskiver som flyter", serier: [{ p: [[0, 0], [2, 0], [4, 1], [6, 4], [8, 7], [10, 9], [12, 10]], f: GRONN, navn: "sterkt lys", sted: [5.4, 7.2] }, { p: [[0, 0], [2, 0], [4, 0], [6, 0], [8, 1], [10, 1], [12, 2]], f: GRA, navn: "svakt lys", sted: [10, 3.2] }], alt: "I sterkt lys flyter ti av ti skiver etter tolv minutter. I svakt lys flyter to", maks: 480 });

/* ---------- Karbon ---------- */
const lagre = () => { const k = 1.28, b = (v) => Math.sqrt(v) * k, hav = b(38000); return fig(620, 268, R(0, 8, hav, hav, "#6fa9c4", 4) + TX(hav / 2, 124, "havet", { s: 21 }) + TX(hav / 2, 150, "38 000", { s: 21, v: 700 }) + [["jord", 1700, "#a5845c", 292], ["lufta", 900, "#cfe3ee", 392], ["planter", 450, "#86b46f", 486]].map(([n, v, f, x]) => R(x + 30 - b(v) / 2, 258 - b(v), b(v), b(v), f, 3) + TX(x + 30, 258 - b(v) - 36, n, { s: 19 }) + TX(x + 30, 258 - b(v) - 13, tall(v), { s: 19, v: 700 })).join("") + TX(286, 30, "Arealet viser hvor mye karbon,\ni milliarder tonn", { s: 18, a: "start", v: 500 }), "Fire kvadrater der arealet viser hvor mye karbon som er lagret. Havet 38 000, jord 1700, lufta 900 og planter 450 milliarder tonn", 580); };
const ppm = () => diagram({ b: 560, h: 300, x: [1960, 2030, 10], y: [300, 440, 20], xn: "år", yn: "CO₂ i lufta (ppm), årsmiddel, Hawaii", xt: v => v, serier: [{ p: [[1960, 317], [1970, 326], [1980, 339], [1990, 354], [2000, 370], [2010, 390], [2020, 414], [2025, 427]], f: ROD }], alt: "Mengden karbondioksid i lufta har økt fra 317 ppm i 1960 til 427 ppm i 2025, og økningen er blitt raskere", maks: 520 });

/* ---------- Samisk kunnskap ---------- */
const snolag = () => { const r = terning(9), lag = [[44, 40, "#f7fbfd", "nysnø"], [84, 44, "#d9e8f0", "čearga: vindpakket, hard"], [128, 16, "#8fc3dc", "islag etter regn"], [144, 66, "#eef5f9", "seaŋáš: løse, store korn"]]; return fig(640, 288, R(0, 0, 640, 44, "#c3d9e6", 0, 0) + lag.map(([y, h, f, t], i) => R(0, y, 380, h, f, 0, 1.6) + TX(392, y + h / 2 + 6, t, { s: 18, a: "start" })).join("") + seri(46, () => { const x = 8 + r() * 362, y = 152 + r() * 50; return P(`M${rd(x)} ${rd(y)}l7 -5l6 6l-6 6Z`, "#fff", 1, "#8aa8b8"); }) + seri(27, i => strek(`M${6 + i * 14} 226c-3 -8 -6 -8 -4 -16M${6 + i * 14} 226c2 -7 6 -9 5 -15`, "#c9cfa0", 3)) + R(0, 224, 380, 40, "#7d6a4e", 0, 1.6) + TX(392, 222, "lav", { s: 18, a: "start" }) + TX(392, 250, "bakken, rundt 0 °C", { s: 18, a: "start" }) + TX(12, 29, "lufta, −25 °C", { s: 18, a: "start" }) + [90, 190, 290].map(x => pil(x, 214, x, 158, ROD, 3)).join("") + TX(190, 284, "vanndamp stiger oppover i snøen", { s: 17, f: ROD }), "Snitt gjennom snøen: nysnø øverst, så hard vindpakket čearga, et islag, og løs seaŋáš nederst mot laven. Røde piler viser vanndamp som stiger", 600); };
const kryssmed = () => fig(620, 310, R(0, 0, 620, 310, "#8dbfd6", 6, 0) + P("M0 0H620V56C540 74 470 48 380 62C290 78 220 60 150 86C110 102 84 150 70 200C58 246 66 280 60 310H0Z", "#a9b88c") + strek("M300 26L404 238", ROD, 2.8, 'stroke-dasharray="9 6"') + strek("M22 176L520 226", ROD, 2.8, 'stroke-dasharray="9 6"') + P("M268 40L300 4L332 40Z", "#7f7466") + P("M290 15L300 4L310 15L304 20L298 15Z", "#fff", 1) + R(310, 48, 20, 15, "#b5452f", 1, 1.8) + P("M307 49L320 38L333 49Z", "#5b4334", 1.6) + R(12, 160, 18, 18, "#fff", 1, 1.8) + P("M12 160L21 134L30 160Z", "#5b4334", 1.6) + P("M58 178c4 -14 22 -14 26 0c2 10 -28 10 -26 0Z", "#8b8f93", 1.8) + P("M372 208C376 200 408 198 420 212C408 226 376 224 372 208Z", "#f3e3c2", 2) + TX(438, 206, "båten", { s: 19, a: "start" }) + TX(344, 32, "toppen står rett over naustet", { s: 18, a: "start" }) + TX(96, 152, "kirken står rett\nbak den store steinen", { s: 18, a: "start" }) + TX(420, 264, "der linjene krysser:\nher blir garn sittende", { s: 18, a: "start" }) + R(0, 0, 620, 310, "none", 6, 2), "En fjord sett ovenfra. Den ene siktelinjen går fra en fjelltopp over et naust og ut på fjorden, den andre fra en kirke over en stor stein. Båten ligger der linjene krysser hverandre", 580);

BOKER["natur-8"].mer = [...(BOKER["natur-8"].mer || []), () => [
/* ==================== 5 ØKOSYSTEMET ==================== */
{ navn: "Økosystemet", f: lyssoner(),
  laer: ["forklare hvordan levende og ikke-levende faktorer bestemmer hvem som kan leve et sted", "følge energien gjennom et næringsnett og forklare hvorfor det blir lite igjen øverst", "forklare fotosyntese og celleånding, og hvordan de henger sammen", "beskrive karbonkretsløpet og hva mennesker har endret i det", "gi eksempler på samisk kunnskap om naturen og drøfte hvordan den kan brukes i forvaltning"],
  inn: [
    `Ti minutter etter at «Hauktind» sank i 1919, var det en død ting på en nesten naken bunn. I dag er det et av de travleste stedene i fjorden. Masta er kledd i dødmannshånd, et dyr som ser ut som en oppsvulmet hånd av gelé. Torsken står i le bak dampkjelen. Under platene sitter krabbene.

Hva var det som skjedde? Ingen har satt ut noe av dette. Vraket ga bare noe som er mangelvare på en flat bunn av leire og sand: noe hardt å sitte fast på, og steder å gjemme seg.

På figuren ser du det andre vraket *mangler*. På 38 meter er det igjen omtrent en halv prosent av lyset fra overflaten. Ingen planter vokser der nede. Likevel vrimler det. Et sted må energien komme fra.`
  ],
  del: [
  { navn: "Hvem kan leve hvor?", ferd: ["nf8-okosystem"], km: "KM13868 KM13856", antall: [1, 1, 1, 1, 1], inn: [
    `Et **økosystem** er alt som lever i et område, sammen med det ikke-levende rundt. En fjord er et økosystem. En råtten stubbe er det også. Det er du som setter grensen, etter hva du vil undersøke.

Hvem som kan leve et sted, avgjøres av to slags faktorer:

- **Abiotiske faktorer** er ikke levende: lys, temperatur, saltinnhold, oksygen, strøm og hva bunnen er laget av.
- **Biotiske faktorer** kommer fra det levende: mat, rovdyr, konkurranse om plassen, sykdom og samarbeid.

De to virker på hverandre. Lyset bestemmer hvor taren kan vokse. Men taren stenger selv lyset ute for det som står under den.

### Grenser for hva man tåler

Hver art har et område der den trives, og grenser den ikke kan leve utenfor. Tegner vi det som en kurve, får vi en **toleransekurve**.`,
    { f: F.bilde("toleranse", { navn: true, anim: false }), t: "Toleransekurve for ørret. Den dør ikke straks utenfor det beste området, men vokser dårlig og får færre unger." },
    `Det holder at *én* faktor er feil. Vraket ligger i kaldt, oksygenrikt vann med god strøm, og det er utmerket for dødmannshånd. Tare kunne tålt temperaturen og saltet. Men den trenger lys, og på Norskekysten går grensen for de store tareartene ved omtrent 30 meter.

### Energien går én vei

Planter og alger fanger lys og lager sin egen mat. De er **produsenter**. Alle andre er **forbrukere** og må spise noe. **Nedbrytere**, som sopp og bakterier, lever av det døde.

Et **næringsnett** viser hvem som blir spist av hvem. Pila går *fra maten til den som spiser*, for den viser hvor energien tar veien.`,
    { f: vraknett(), stor: true, t: "En forenklet modell av næringsnettet på vraket. Raudåte er en hoppekreps på størrelse med et riskorn." },
    `Nå kan du se hvor vraket får energien fra. Planteplankton vokser i de øverste meterne, der det er lys. Det drysser døde alger, skall og avføring ned gjennom vannet hele tiden. Det kalles **marin snø**. Og strømmen fører med seg raudåte og andre smådyr. Dødmannshånda trenger ikke lete etter mat. Den holder ut armene og venter.`,
    { regel: "Når noe blir spist, går omtrent **10 %** av energien videre til den som spiser. Resten er brukt til bevegelse, varme og vekst som ikke blir spist, eller går ut som avføring.\n\nTallet varierer mye. Det er en tommelfingerregel, ikke en lov.", navn: "Tiprosentregelen" },
    { eks: "Planteplankton i et område binder 200 000 kJ. Hvor mye når fram til selen gjennom kjeden planteplankton → raudåte → sild → sel?", los: ["**Raudåte:** 10 % av 200 000 kJ = 20 000 kJ.", "**Sild:** 10 % av 20 000 kJ = 2000 kJ.", "**Sel:** 10 % av 2000 kJ = 200 kJ.", "**Svar:** 200 kJ, altså en tusendel. Derfor er det milliarder av raudåte i fjorden, tusenvis av sild og bare noen få seler."] },
    `Energien må fylles på hele tiden, for den ender som varme. **Stoffene** gjør ikke det. Nitrogenet og fosforet i en død torsk blir frigjort av nedbryterne og kan bygge nye alger. Energi *strømmer* gjennom et økosystem. Stoffer går i *kretsløp*.

### Bestander og bæreevne

Alle torskene av samme art i fjorden er en **bestand**. Med nok mat og plass vokser en bestand raskere og raskere. Men det varer ikke. Før eller siden blir det for lite av noe. Antallet området kan ha over tid, kalles **bæreevnen**.`,
    { f: baereevne(), t: "To modeller av samme bestand. Den stiplede kan stemme de første årene, men aldri i lengden." },
    `Begge kurvene er **modeller**: forenklede utgaver av virkeligheten som vi kan regne på. En modell er god når den hjelper oss å forutsi noe, og vi må vite hva den utelater. Modellen med bæreevne tar ikke med sykdom, fiske eller en uvanlig kald vinter.

### Å telle det du ikke kan telle

Priya vil vite hvor mange kolonier av dødmannshånd det er på skutesiden. Å telle alle tar for lang tid. I stedet deler hun siden i ruter, trekker noen *tilfeldig* og teller i dem.`,
    { f: ruter() },
    { eks: "I de fem rutene er det 4, 7, 2, 5 og 7 kolonier. Hver rute er 0,25 m². Skutesiden er 120 m². Omtrent hvor mange kolonier er det?", los: ["**Gjennomsnitt:** (4 + 7 + 2 + 5 + 7) : 5 = 25 : 5 = 5 kolonier per rute.", "**Per kvadratmeter:** Det går 4 ruter på 1 m²: 5 · 4 = 20 kolonier.", "**Hele siden:** 20 · 120 = 2400 kolonier.", "**Hvor sikkert?** Rutene varierer fra 2 til 7. Med bare fem ruter er anslaget grovt. Flere ruter gir sikrere svar."] },
    { gjor: "**Du trenger:** en pose tørre bønner eller makaroni (ikke telt), en tusj, en bolle.\n\n1. Ta ut 40 bønner, og sett et merke på hver. Dette er dyrene du har fanget og merket.\n2. Legg dem tilbake i bollen, og rør godt.\n3. Ta en ny håndfull på omtrent 50 uten å se. Tell alle, og tell hvor mange som er merket.\n4. Regn ut: **antall i alt = merkede · fanget : gjenfanget med merke**.\n5. Gjør det tre ganger, og ta gjennomsnittet. Tell så alle.\n\n**Eksempel:** 40 merkede. Du tar 50, og 5 av dem er merket. Da er det omtrent 40 · 50 : 5 = 400 bønner.\n\n**Tenk over:** Hva måtte vært sant om ekte dyr for at regnestykket skulle holde? Hva hvis merkede dyr blir lettere tatt av rovdyr?", navn: "Forsøk: Merk og fang på nytt" }
  ], oppg: [
    { grad: 1, sp: "Skriv tre abiotiske og tre biotiske faktorer som påvirker torsken ved vraket.", svar: "For eksempel abiotiske: temperatur, oksygen, strøm, saltinnhold, skjulesteder i vraket. Biotiske: mengden reke og sild, sel som jakter, konkurranse med andre fisker, sykdom." },
    { grad: 2, sp: "Hva skjer med torsken og raudåta hvis silda blir borte fra fjorden et år? Bruk næringsnettet.", svar: "Torsken mister en viktig matkilde. Den må spise mer reke og krabbe, og det blir trolig færre eller magrere torsk. Raudåta blir spist av færre og kan bli flere, så lenge den har nok planteplankton." },
    { grad: 3, sp: "I en innsjø merkes 60 ørret. En uke senere fanges 45, og 9 av dem er merket. Omtrent hvor mange ørret er det?", svar: "60 · 45 : 9 = 300 ørret" },
    { grad: 4, sp: "Hvorfor må rutene på skutesiden trekkes tilfeldig? Hva kan gå galt hvis Priya velger ruter som «ser typiske ut»?", svar: "Da velger hun lett ruter med mange tydelige dyr, og anslaget blir for høyt. Det er en systematisk feil, og den blir ikke mindre av å telle flere ruter på samme måte. Tilfeldig trekning gir alle ruter samme sjanse." },
    { grad: 4, sp: "Hvor mye mer energi fra planteplankton trengs det for å lage 1 kg torsk enn 1 kg blåskjell? Torsken er tredje ledd etter planteplanktonet, blåskjellet er første. Bruk tiprosentregelen, og regn med at kiloene inneholder like mye energi.", svar: "Blåskjellet får 10 % av energien i planteplanktonet. For torsken er det tre ledd: 10 % av 10 % av 10 %, altså 0,1 %. Det trengs omtrent 100 ganger så mye planteplankton til torsken." },
    { grad: 5, sp: "En forsker setter ut en betongblokk på 38 meter for å se om det var *skjulestedene* eller den *harde overflaten* som gjorde vraket så rikt. Beskriv hvordan forsøket bør legges opp, hvilke variabler som må være like, og hva hun må finne for å kunne svare.", svar: "Hun trenger minst to slags blokker med samme overflate: noen glatte uten hulrom og noen med hulrom, og helst flere av hver. De må ha samme dybde, materiale, størrelse, strøm og tid i vannet, og en flate med bare bunn er kontroll. Er det flest dyr der det er hulrom, betyr skjulestedene mye. Er det like mye på de glatte, er det overflaten. Fisk og fastsittende dyr bør telles hver for seg, for svaret kan være ulikt." }
  ] },

  { navn: "Fotosyntese og celleånding", ferd: ["nf8-fotosyntese"], km: "KM13870", antall: [1, 1, 1, 1, 1], inn: [
    `På 1600-tallet plantet Jan van Helmont i Brussel et piletre i en krukke med nøye veid jord. I fem år ga han det bare vann. Da hadde treet lagt på seg over 70 kilo, mens jorda bare var blitt omtrent 60 gram lettere. Van Helmont mente at treet måtte være laget av vann.

Med det du vet om massebevaring fra kapittel 3, kan du se at han manglet noe i regnskapet. Han tenkte ikke på *lufta*. Det var ikke så rart, for gasser var knapt oppdaget.

### Treet er laget av luft

Planter tar inn karbondioksid gjennom bladene og vann gjennom røttene. Med energien i lyset setter de sammen atomene til **glukose**, som er et sukker. Oksygen blir til overs.`,
    { regel: "karbondioksid + vann → glukose + oksygen\n\n$$6\\,\\text{CO₂}+6\\,\\text{H₂O}$$\n$$\\rightarrow\\;\\text{C₆H₁₂O₆}+6\\,\\text{O₂}$$\n\nReaksjonen trenger lys.", navn: "Fotosyntesen" },
    `Dette er en endoterm reaksjon. Energien fra lyset forsvinner ikke. Den blir lagret i glukosen, sammen med oksygenet den kan reagere med.

Tell atomene: 6 karbon, 12 hydrogen og 18 oksygen på hver side. Alt karbonet i planten kommer fra lufta. Det gjelder også karbonet i gulrota du spiste i går, og dermed det meste av karbonet i deg.

### Bladet er bygd for jobben

Et blad er flatt og fanger mye lys. Det er tynt, så gassene har kort vei. Under et gjennomsiktig lag ligger **palisadecellene** tett, stappfulle av kloroplaster.`,
    { f: F.bilde("bladsnitt", { navn: true, anim: false }), stor: true },
    `Inni kloroplastene sitter **klorofyll**, som fanger lyset. Det bruker mest rødt og blått lys. En del av det grønne slipper unna og blir sendt tilbake til øyet ditt. Derfor er bladet grønt.

Karbondioksid kommer inn gjennom **spalteåpninger** på undersiden. Når de står åpne, slipper det også ut vann. I tørt vær må planten velge: lukke igjen og spare på vannet, eller holde åpent og lage sukker.`,
    { gjor: "**Du trenger:** ferske spinatblader, sugerør, sprøyte uten spiss (10–20 mL), et klart glass, 2 dl vann, en knivspiss natron, én dråpe oppvaskmiddel, en sterk lampe.\n\n1. Bland vann og natron. Natronet gir plantene karbondioksid. Tilsett oppvaskmiddelet, og rør forsiktig så det ikke skummer.\n2. Stans ut ti små skiver av bladet med sugerøret. Unngå de tykke årene.\n3. Legg skivene i sprøyta, og sug opp litt av blandingen. Hold en finger tett over åpningen, og dra stempelet ut. Slipp. Gjenta til skivene synker.\n4. Hell alt i glasset, og sett det 15 cm fra lampa. Tell hvert minutt hvor mange skiver som flyter.\n5. Gjør det samme på nytt i svakt lys.\n\n**Forklaringen:** Du har sugd lufta ut av hulrommene i bladet, så skivene er tettere enn vann. I lyset lager de oksygen. Boblene fester seg, massetettheten synker, og skivene stiger.\n\n**Sikkerhet:** Hold lampe og ledning unna vannet. Lampa kan bli varm.", navn: "Forsøk: Blader som stiger" },
    { f: skiver(), t: "Resultatene til ei gruppe. Med svakt lys går det langsomt, men det går." },
    `### Energien ut igjen

Sukkeret er et lager, og lagre skal brukes. I mitokondriene reagerer glukosen med oksygen, og energien blir frigjort i en form cellen kan bruke. Det er **celleånding**.`,
    { regel: "glukose + oksygen → karbondioksid + vann\n\n$$\\text{C₆H₁₂O₆}+6\\,\\text{O₂}$$\n$$\\rightarrow\\;6\\,\\text{CO₂}+6\\,\\text{H₂O}$$\n\nReaksjonen frigjør energi.", navn: "Celleåndingen" },
    { f: kretsgang(), stor: true },
    `Stoffene er de samme i begge likningene, bare med motsatt retning. Det er fristende å si at den ene er den andre baklengs. Men energien går ikke i ring. Den kommer inn som lys og går ut som arbeid og varme.`,
    { feil: "«Dyr har celleånding, og planter har fotosyntese.»", rett: "Planter har *begge deler*. Cellene i en plante trenger energi hele døgnet, også i røttene, der det er stummende mørkt. Celleånding går alltid. Fotosyntese går bare når det er lys." },
    { f: doegn(), t: "Et blad gjennom et sommerdøgn. Fotosyntesen tar inn karbondioksid, celleåndingen gir det ut. Der kurvene krysser, er bladet i balanse." },
    { eks: "En plante tar inn 160 mg karbondioksid i løpet av dagen. Celleåndingen gir ut 4 mg i timen hele døgnet. Hvor mye har planten tatt opp til sammen etter ett døgn?", los: ["**Celleånding:** 24 timer · 4 mg per time = 96 mg ut.", "**Regnskapet:** 160 mg − 96 mg = 64 mg.", "**Svar:** 64 mg karbondioksid er bundet i planten. Det er dette overskuddet den vokser av.", "**Hva om det var overskyet?** Tar planten inn mindre enn 96 mg, tærer den på lagrene."] },
    `Det planten ikke bruker med en gang, blir til **cellulose** i stilker og stammer, eller **stivelse** i poteter og korn. Omtrent halvparten av all fotosyntese på jorda skjer i havet, i alger som er for små til å se.

Det er også de som bestemmer når det er sikt nok til å filme et vrak. Om vinteren er det for lite lys i nord, og vannet er klart. Når sola kommer tilbake, eksploderer algene i en **våroppblomstring**. I Nord-Norge topper den seg vanligvis i april. Henrik har derfor satt opp det viktigste dykket i mars.`
  ], oppg: [
    { grad: 1, sp: "Hvilke to stoffer trenger fotosyntesen, og hvilke to lager den?", svar: "Trenger karbondioksid og vann. Lager glukose og oksygen." },
    { grad: 2, sp: "Hvor i cellen skjer\n\na) fotosyntesen\n\nb) celleåndingen", svar: "a) i kloroplastene b) i mitokondriene" },
    { grad: 3, sp: "Se på kurven for døgnet.\n\na) Når er bladet i balanse?\n\nb) Hvor mye karbondioksid gir bladet ut i løpet av natta, fra klokka 21 til 5?", svar: "a) Omtrent klokka 7 og klokka 19 b) 8 timer · 4 enheter = 32 enheter" },
    { grad: 3, sp: "Hvorfor kan ikke Idris bruke rent, kokt vann uten natron i forsøket med bladskivene?", svar: "Det meste av gassene er kokt ut av vannet, så det er nesten ikke noe karbondioksid der. Da går fotosyntesen svært sakte, og det blir for lite oksygen til å løfte skivene." },
    { grad: 4, sp: "Lyset halveres for hver femte meter ned i fjorden. En alge trenger minst 1 % av lyset ved overflaten for å lage mer sukker enn den bruker. Finn ut omtrent hvor dypt den kan leve, og forklar hva som skjer med den litt dypere.", svar: "30 m: 1,6 %. 35 m: 0,8 %. Grensen ligger altså mellom 30 og 35 m, nærmere 33 m. Dypere driver algen fortsatt litt fotosyntese, men celleåndingen bruker mer sukker enn den lager. Den tærer på lagrene og dør til slutt." },
    { grad: 5, sp: "En elev setter en plante og en mus i hver sin tette glasskuppel i lys, og en plante og en mus sammen i en tredje. Eleven venter at den tredje musa klarer seg lengst. Forklar hvorfor, og hvorfor forsøket likevel ikke går rundt for alltid. (Dette er et tankeeksperiment. Joseph Priestley gjorde noe lignende på 1770-tallet, men i dag er det dyrevelferdsloven som setter grensen.)", svar: "Planten lager oksygen i lyset og bruker karbondioksidet fra musa. Derfor varer lufta lenger. Men en liten plante lager mye mindre oksygen enn en mus bruker, den lager ikke noe om natta, og musa mangler mat. For at det skal gå rundt, må det være mange planter per dyr, og energien må fylles på utenfra som lys." },
    { grad: 5, sp: "Sammenlign forbrenning av ved med celleånding. Hva er likt, hva er ulikt, og hvorfor brenner du ikke opp når kroppen «brenner» sukker?", svar: "Likt: Begge bruker oksygen, gir karbondioksid og vann og frigjør like mye energi for samme stoff. Ulikt: Forbrenning går fort, med flamme og høy temperatur. Celleånding går i mange små trinn styrt av enzymer, ved 37 °C, og en del av energien blir fanget i stoffer cellen kan bruke, i stedet for å bli varme med en gang." }
  ] },

  { navn: "Karbonets reise", ferd: ["nf8-karbon"], km: "KM13870 KM13868", antall: [1, 1, 1, 1, 2], inn: [
    `Et karbonatom i tommelen din kan ha vært i pusten til en dinosaur. Det kan ha ligget i kalkstein i 200 millioner år før det. Atomer blir ikke slitt. De flytter bare på seg.

Fotosyntesen tar karbon *ut av* lufta. Celleånding, nedbryting og forbrenning sender det *tilbake*. Havet gjør begge deler. Til sammen kalles det **karbonkretsløpet**.`,
    { f: F.bilde("karbonkretslop", { navn: true, anim: false }), stor: true },
    `### To hastigheter

**Den raske delen** tar fra timer til noen hundre år. Et gressstrå tar opp karbondioksid i juni, en sau spiser det i juli, og sauen puster det ut i august. En gran kan holde på karbonet i to hundre år før den råtner. I det lange løp går det omtrent like mye opp som ned.

**Den langsomme delen** tar millioner av år. Noen planter og alger ble begravd i myr eller slam uten oksygen, så nedbryterne ikke slapp til. Under trykk og varme ble plantene til kull, og alger og plankton ble til olje og gass. Annet karbon endte som skall på havbunnen og ble til kalkstein.`,
    { f: lagre(), stor: true, t: "Omtrentlige tall. Berggrunnen har mange ganger mer enn alt dette til sammen, men det karbonet er nesten avskåret fra resten." },
    `Havet er størst fordi karbondioksid løser seg i vann, og mest i kaldt vann. Der reagerer noe av det og blir til andre karbonstoffer. Det gjør havet litt surere, og da blir det vanskeligere for skjell og koraller å bygge kalk.`,
    { gjor: "**Du trenger:** rødkål, varmt vann, to glass, sugerør, kaldt vann fra springen.\n\n1. Riv et rødkålblad i biter, og la dem trekke i en kopp varmt vann i ti minutter. Hell av den blå eller lilla væsken.\n2. Fyll begge glassene med 1 dl kaldt vann. Ha like mye rødkålsaft i hvert, til fargen er tydelig.\n3. Blås rolig ut gjennom sugerøret og ned i det ene glasset i to minutter. Ikke sug.\n4. Hold glassene mot et hvitt ark.\n\n**Det du ser:** Vannet du har blåst i, er blitt rødere enn det andre.\n\n**Forklaringen:** Rødkålsaft skifter farge når vannet blir surere. Karbondioksidet i pusten har løst seg. Det samme skjer i havet, bare mye svakere og over mange år.\n\n**Hvorfor to glass?** Det andre er kontrollen. Uten det ville du ikke visst om fargen hadde endret seg av seg selv.", navn: "Forsøk: Surere av pusten" },
    `### Snarveien

Kullet i fyrrommet på «Hauktind» var plantemateriale som hadde ligget i berget i millioner av år. På fem døgn var 40 tonn av det blitt til gass over Norskehavet. Slik flytter vi karbon fra det langsomme lageret til lufta, mye fortere enn det noen gang ble lagret.

I 2025 slapp menneskene ut omtrent 42 milliarder tonn karbondioksid. Rundt 38 av dem kom fra kull, olje, gass og sement. Resten kom fra hogst og endret bruk av land. Omtrent halvparten blir værende i lufta. Hav og planter tar opp resten.

Siden 1958 er mengden målt så å si hver dag på vulkanen Mauna Loa på Hawaii, langt fra fabrikker og veier. Den som begynte, het Charles David Keeling, og han måtte flere ganger kjempe for å få penger til å fortsette. Måleserien hans er nå en av de viktigste i naturvitenskapen.`,
    { f: ppm(), t: "Merk at aksen begynner på 300. **Ppm** betyr milliondeler: 427 ppm vil si 427 av en million molekyler." },
    { eks: "Hvor mye har CO₂-mengden økt i gjennomsnitt per år fra 1960 til 1970, og fra 2010 til 2020? Hva forteller forskjellen?", los: ["**1960–1970:** 326 − 317 = 9 ppm på 10 år = 0,9 ppm per år.", "**2010–2020:** 414 − 390 = 24 ppm på 10 år = 2,4 ppm per år.", "**Forskjellen:** Økningen var nesten tre ganger så rask i det siste tiåret.", "**Tolkning:** Det passer med at utslippene har økt i perioden."] },
    `### Hvordan vet vi at det er oss?

Hver gang noe brenner, går det med oksygen, og målingene viser at oksygenmengden i lufta faktisk synker litt, akkurat så mye som ventet. I tillegg har fossilt karbon en annen blanding av isotoper enn resten av lufta (kapittel 2). Det mangler for eksempel karbon-14, som er brutt ned for lenge siden. Lufta har endret seg i nettopp den retningen.

Karbondioksid er ikke unaturlig. Uten ville det ikke vært planter. Det er *endringen*, og farten på den, som gir problemer, fordi gassen holder på varme. Hvordan det virker, og hva det gjør med klimaet, kommer du tilbake til på 10. trinn. *Hva* vi bør gjøre med det, er et politisk spørsmål, og der er folk uenige.`,
    { tenk: "Å brenne ved slipper også ut karbondioksid. Hvorfor blir det likevel regnet annerledes enn å brenne kull?", svar: "Treet tok karbonet ut av lufta for noen tiår siden. Vokser det opp et nytt tre, blir like mye tatt opp igjen på omtrent like lang tid. Karbonet i kull ble tatt ut av lufta for mange millioner år siden, og det tar like lang tid å lage nytt. Men regnestykket for ved går bare opp hvis det faktisk vokser opp ny skog." }
  ], oppg: [
    { grad: 1, sp: "Går karbonet inn i lufta eller ut av den?\n\na) En hund puster.\n\nb) En bjørk får blader.\n\nc) En død hval råtner.\n\nd) En moped kjører.", svar: "a) inn b) ut c) inn d) inn" },
    { grad: 2, sp: "Hvorfor ble noen planter til kull, mens de fleste råtnet?", svar: "De ble begravd i myr eller slam der det ikke var oksygen. Da kunne ikke nedbryterne bryte dem ned. Trykk og varme gjennom millioner av år gjorde resten." },
    { grad: 3, sp: "Bruk tallene fra figuren med lagrene. Hvor mange ganger så mye karbon er det i havet som i lufta?", svar: "38 000 : 900 = omtrent 42 ganger" },
    { grad: 4, sp: "Kurven fra Mauna Loa går litt opp og ned hvert år, også når vi ser bort fra den jevne stigningen. Nivået er høyest i mai og lavest i september–oktober. Forklar hvorfor. (Det meste av landjorda og skogen ligger på den nordlige halvkulen.)", svar: "Om sommeren vokser plantene på den nordlige halvkulen og tar opp mer karbondioksid enn det som slippes ut. Nivået synker til høsten. Om vinteren er det lite fotosyntese, mens celleånding og nedbryting fortsetter, og nivået stiger fram til våren." },
    { grad: 4, sp: "Aksen på figuren med CO₂ begynner på 300 ppm. Hvordan ville kurven sett ut hvis den begynte på 0? Er det juks å begynne på 300?", svar: "Den ville sett flatere ut, for økningen fra 317 til 427 er omtrent en tredel. Det er ikke juks når det står tydelig, og det gjør det lettere å lese av verdiene. Men den som bare ser på formen, kan tro at mengden er blitt mange ganger større. Derfor må man alltid lese tallene på aksen." },
    { grad: 5, sp: "Slippes det ut 7,8 milliarder tonn karbondioksid, øker mengden i lufta med omtrent 1 ppm hvis alt blir der.\n\na) Hvor mye ville 42 milliarder tonn økt den?\n\nb) Fra 2020 til 2025 økte mengden fra 414 til 427 ppm. Hvor mye er det per år?\n\nc) Hvor stor del av utslippet ble altså i lufta, og hvor er resten?", svar: "a) 42 : 7,8 = 5,4 ppm b) 13 ppm : 5 år = 2,6 ppm per år c) 2,6 : 5,4 = 0,48, altså omtrent halvparten. Resten er tatt opp av havet og av planter og jord." }
  ] },

  { navn: "Kunnskap som er brukt lenge", ferd: ["nf8-samisk"], km: "KM13869", antall: [1, 2, 1, 1, 1], inn: [
    `Da elevene viste fram dybdekartet hjemme, lente bestemoren til Ravna seg over kjøkkenbordet. «Der, ja,» sa hun. «Der setter vi ikke garn.»

Ravnas *áhkku* vokste opp i en sjøsamisk familie på andre siden av fjorden, der folk levde av fiske og noen få sauer. Hun hadde aldri hørt om noe vrak. Men alle visste at på akkurat det stedet ble garn sittende. I 1971 mistet faren hennes et nytt garn der. Hun var nitten år og satt i båten.

Uten GPS visste de nøyaktig hvor det var.`,
    { f: kryssmed(), stor: true },
    `Teknikken heter å ta **méd**. Du finner to landemerker på linje i én retning og to i en annen. Der linjene krysser hverandre, er du. Slike méd ble gitt videre i familier og kunne være nøyaktige på få meter. Garnet over forskipet er nesten helt sikkert oldefarens.

Ingen hadde spurt. Det er poenget med dette delkapitlet.

### Hva er árbediehtu?

På nordsamisk heter overført, erfaringsbasert kunnskap **árbediehtu**. Samene har levd av naturen i Sápmi i flere tusen år, i områder som i dag ligger i Norge, Sverige, Finland og Russland. De fleste samer driver ikke med rein, og mange har alltid levd ved sjøen. Kunnskapen er derfor ulik fra sted til sted. Felles er måten den blir til på: Den bygger på observasjoner gjennom hele året, over mange generasjoner, og den blir prøvd hver dag. Tar du feil av isen, merker du det.

Den blir lært ved å være med. Og den ligger i språket.`,
    { f: F.bilde("reindrift", { navn: true, anim: false }), stor: true, t: "I reindriften deles året i åtte. Årstidene følger ikke datoer, men det som skjer med snøen, beitet og dyrene." },
    `### Snøen som fagspråk

Om vinteren lever reinen mest av **lav**, og den må grave seg ned til den. Om det går, avhenger av hvert eneste lag i snøen. Nordsamisk har presise ord for dem:`,
    { tab: [["Ord", "Betyr"], ["**čearga**", "snø som vinden har pakket hard"], ["**cuoŋu**", "skare om våren som bærer folk og dyr"], ["**seaŋáš**", "løs, grovkornet snø nederst mot bakken"], ["**guohtun**", "hvor lett reinen kommer til beitet"]] },
    { f: snolag(), stor: true },
    `Se på figuren med øynene til en fysiker. Bakken er rundt 0 °C, mens lufta er 25 minusgrader. Nederst i snøen fordamper litt is. Dampen siver oppover mot kulden og fryser til igjen som store, løse krystaller. Resultatet er seaŋáš. Den renner nesten som sukker, og reinen graver lett gjennom den.

Så kommer en mild dag med regn. Vannet fryser til is i snøen. Nå er beitet *låst*. Laven er der, men reinen når den ikke. Det kan bli krise på noen dager, og en reindriftsutøver må avgjøre fort: flytte, fôre eller vente?

**Guohtun** samler alt dette i ett ord: snø, is, lav, vær og dyr på en gang. Det er en abiotisk og en biotisk vurdering samtidig. I 2013 la samiske og andre forskere fram en studie der de sammenlignet samiske snøord med den internasjonale inndelingen av snø. De to måtene å vite på overlappet ikke helt. Den internasjonale beskriver krystallene. Den samiske beskriver også hva snøen betyr for den som skal leve i den. Forskerne mente at man trenger begge.

### Fra kunnskap til forvaltning

**Bærekraftig forvaltning** er å bruke naturen slik at de som kommer etter, kan bruke den også. I samisk tradisjon finnes det regler for det: Ta ikke mer enn du trenger. Flytt før beitet er slitt. La de beste dyrene formere seg. Utmarka der man høster ved, bær, fisk og vilt, heter **meahcci**.

Hvordan kan slik kunnskap brukes i dag?

- **Fjorden.** Forskningsnettverket Fávllis har samlet det sjøsamiske fiskere vet om fjordene i nord. De fortalte om lokal fjordtorsk som ble borte, og om tareskog som forsvant mens kråkebollene ble flere. Slikt finnes sjelden i gamle måleserier.
- **Elva.** I Deatnu, Tanaelva, var laksefisket stengt hver sommer fra 2021 til og med 2026, fordi det er for lite laks. Mange lokale fiskere har ment at det de vet om elva, i for liten grad har vært med når reglene ble laget.
- **Vidda.** Når noen vil bygge vei, hytter, gruve eller vindkraftverk, har samiske interesser etter loven rett til å bli hørt. Hvor reinen går i dårlige år, vet ofte bare de som driver der.`,
    { tab: [["", "Overført kunnskap", "Måleserier"], ["**Styrke**", "Lang tid, ett sted, mange faktorer sett i sammenheng", "Tall som kan sammenlignes mellom steder"], ["**Svakhet**", "Vanskelig å bruke andre steder, og kan gå tapt", "Ofte korte, og ser bare det man valgte å måle"]] },
    `Ingen av delene er ufeilbarlige. Forskere har tatt feil, og det har fiskere også. Derfor er det nyttig når de er *uenige*: Da er det noe man bør undersøke. Hva som skal veie tyngst når interesser står mot hverandre, kan naturfag ikke avgjøre. Det kan bare sørge for at de som bestemmer, vet hva de bestemmer over.`
  ], oppg: [
    { grad: 1, sp: "Hva betyr ordene árbediehtu, guohtun og meahcci?", svar: "Árbediehtu er overført, erfaringsbasert kunnskap. Guohtun er hvor lett reinen kommer til beitet under snøen. Meahcci er utmarka der man høster." },
    { grad: 2, sp: "Forklar hvorfor én mild dag med regn midt på vinteren kan være verre for reinen enn en uke med streng kulde.", svar: "Regnet fryser til et islag i eller på snøen, og da når ikke reinen laven under. Kulde alene gjør ikke det. Reinen tåler kulde godt så lenge den får mat." },
    { grad: 3, sp: "Hvorfor blir det mest seaŋáš når det er tidlig snø og streng kulde, og lite når det er mildt? Bruk temperaturen i bakken og i lufta.", svar: "Seaŋáš dannes når det er stor temperaturforskjell mellom bakken og lufta. Da går det mye vanndamp oppover i snøen, og den fryser til løse krystaller. Er lufta nær 0 °C, er forskjellen liten, og det skjer nesten ikke." },
    { grad: 4, sp: "Et temperaturkart fra en værstasjon og en reindriftsutøver gir ulikt svar på om et område er godt vinterbeite. Hva kan hver av dem vite som den andre ikke vet? Hvordan kunne de undersøkt det sammen?", svar: "Værstasjonen har nøyaktige tall for temperatur, nedbør og vind over tid, men bare der den står. Utøveren vet hvordan snøen legger seg i terrenget, hvor laven er, og hvordan dyrene oppfører seg. De kan grave snøprofiler flere steder, beskrive lagene med begge språkene, måle temperaturen og se hvor reinen faktisk beiter." },
    { grad: 5, sp: "En kommune skal bestemme hvor en ny vei skal gå. To mulige traseer koster like mye. Skriv hvem du ville spurt, hva slags kunnskap du ville hentet inn fra hver av dem, og hvilke deler av spørsmålet naturfag *ikke* kan svare på.", svar: "For eksempel: reindriftsutøvere (flytteveier, kalvingsland, beite i dårlige år), biologer (arter og leveområder), geologer (ras og grunnforhold), beboere (trafikk og behov), målinger av snø og flom. Naturfag kan si hva som trolig skjer med beite, dyr og ras. Det kan ikke avgjøre hvor mye en kortere skolevei er verdt sammenlignet med et beite. Det er et spørsmål om verdier og må avgjøres politisk." },
    { grad: 5, sp: "«Det er ikke kunnskap før det er målt.» Drøft påstanden. Bruk minst ett eksempel fra kapitlet på hver side.", svar: "For: Målinger kan sammenlignes, kontrolleres og gjentas av andre, slik som CO₂-serien fra Mauna Loa. Uten tall er det lett å huske feil. Mot: Áhkku visste med få meters nøyaktighet at det var noe på bunnen, lenge før sonaren så det, og kunnskapen var prøvd av mange. Sjøsamiske fiskere har sett endringer i fjordene som ingen målte. En rimelig konklusjon er at kunnskap må kunne *prøves*, men at det finnes flere måter å prøve den på enn med instrumenter." }
  ] },

  { navn: "Test deg selv", km: "KM13868 KM13870 KM13869 KM13855", inn: [
    `Oppgaver om økosystemer spør nesten alltid «hva skjer hvis …». Ikke hopp rett til svaret. Gå én pil av gangen, og skriv hvert ledd. Husk at det er flere veier gjennom nettet, og at virkningen kan komme sent.

Skill også mellom *energi* og *stoff*. Spørsmålet «hvor kommer energien fra?» slutter nesten alltid ved sola. Spørsmålet «hvor kommer atomene fra?» slutter aldri. Det går i ring, fra lufta til algen, fra algen til raudåta og til slutt tilbake til lufta. Energien er annerledes. Den kommer inn som lys og går ut som varme, og den må fylles på hver dag.`,
    { eks: "I en fjord blir det mye færre steinbit og andre fisker som spiser kråkeboller. Kråkeboller spiser tare. Forklar hva som kan skje med taren, fisken og karbonet.", navn: "Mønstersvar: en kjede av følger", los: ["**Første ledd:** Færre som spiser kråkeboller gir flere kråkeboller.", "**Andre ledd:** Flere kråkeboller spiser mer tare. Tareskogen kan bli helt nedbeitet.", "**Tredje ledd:** Taren er skjulested for småfisk og yngel. Uten den blir det færre fisk, og kanskje enda færre som kan spise kråkeboller. Da holder endringen seg selv i gang.", "**Karbonet:** Mindre tare gir mindre fotosyntese og mindre karbon lagret i levende planter.", "**Forbehold:** Svaret gjelder hvis ikke noe annet, som sykdom eller krabber, holder kråkebollene nede. Et godt svar sier hva det forutsetter."] },
    `### Saken: hvem eier vraket nå?

Torsdag 18. februar. Priya har fått fire timer med ROV-en. Hun filmer langs faste linjer, og elevene teller i prøveruter. Dødmannshånda sitter tettest på rekka og masta, der strømmen er sterkest. Fisken står i le.`,
    { f: vrakplan(5, { garn: true }), stor: true, t: "Funn nummer fem: livet på masta." },
    `Thea legger merke til noe annet. Hun har delt rutene i to grupper: de som ligger midt blant de hvite klumpene, og de som ligger like langt fra skroget på den andre siden.`,
    { tab: [["Rute", "Blant klumpene", "Andre siden"], ["1", "6", "5"], ["2", "3", "6"], ["3", "7", "4"], ["4", "5", "3"], ["5", "4", "7"]], t: "Antall dyr over 1 cm i hver rute på 0,25 m²." },
    `Det er ingen forskjell. Gjennomsnittet er 5 på begge sider. Fem ruter på hver side er et grovt mål, men ingenting tyder på at det som lå i fatene, er giftig for livet på bunnen nå.

Det betyr noe for det tredje spørsmålet: Hva skal skje med vraket? Solveig har tegnet to kolonner på tavla, *la ligge* og *hente opp*, og ber elevene fylle dem etter hvert som de lærer mer. Priya skriver først: «Hjem for 2400 kolonier.» Under skriver Idris: «Men det ruster bort.»

Og så er det garnet. Et tapt garn slutter ikke å fiske. Det kalles **spøkelsesgarn**, og på figuren kan du se at det dekker nettopp det alle vil se: åpningen i forskipet. Ravna ringer sin áhkku og spør om lov. Svaret er kort: Det er på tide.

I begynnelsen av mars løfter to dykkere garnet av. De slipper ut fire krabber og en torsk, og de ruller sammen femten kilo garn som har fisket i 56 år uten at noen har spist fangsten. Et lite stykke får áhkku. Hun henger det på veggen i naustet, ved siden av de andre.

Så er det bare å vente på klart vann.`,
    { snakk: "Er vraket på 38 meter et *naturlig* økosystem? Hva legger dere i ordet naturlig? Ville svaret vært et annet hvis skipet var senket med vilje for å gi fisken et sted å være?", navn: "Snakk sammen: Hva er naturlig?" }
  ], oppg: [
    { grad: 1, sp: "Sett i riktig rekkefølge fra først til sist i næringskjeden: torsk, planteplankton, sel, raudåte, sild.", svar: "planteplankton → raudåte → sild → torsk → sel" },
    { grad: 2, sp: "Regn ut gjennomsnittet i de to gruppene til Thea, og finn største og minste verdi i hver.", svar: "Blant klumpene: 25 : 5 = 5, fra 3 til 7. Andre siden: 25 : 5 = 5, fra 3 til 7." },
    { grad: 3, sp: "Hvor kommer energien til krabbene på 38 meter fra? Følg den hele veien tilbake til sola.", svar: "Krabben spiser dødt materiale og smådyr. Det kommer fra plankton som levde høyere oppe. Planteplanktonet fanget lys fra sola ved fotosyntese i de øverste meterne." },
    { grad: 3, sp: "Hvilke to av faktorene er abiotiske: strøm, konkurranse om plassen, sel, saltinnhold?", svar: "Strøm og saltinnhold" },
    { grad: 4, sp: "Hvorfor valgte Thea ruter *like langt fra skroget* på den andre siden, og ikke bare et sted ute på sanden?", svar: "Avstanden til skroget påvirker hvor mange dyr det er. Ved å holde den lik er det bare klumpene som er ulike mellom gruppene. Da kan en forskjell skyldes klumpene. Avstanden er en kontrollert variabel." },
    { grad: 4, sp: "En ny plan er å fjerne all rust fra vraket og male det for å bevare det. Bruk det du kan om økosystemer til å forklare to følger.", svar: "For eksempel: Dødmannshånd og andre fastsittende dyr forsvinner, og de tar mange år på å komme tilbake. Fisken mister mat og skjulesteder. Bakteriene i rustistappene blir borte. Maling mot begroing kan dessuten være giftig for dyrene rundt." },
    { grad: 5, sp: "Et tapt garn kan fange fisk i mange år. Forklar hvordan ett garn kan påvirke et helt næringsnett. Foreslå så et tiltak, og hvordan du ville undersøkt om det virker.", svar: "Garnet tar torsk og krabbe. Da blir det færre som spiser reke og sild. Døde dyr i garnet trekker til seg åtseletere som krabber, og de blir også fanget. Tiltak: merking av garn, plikt til å melde fra om tap, eller opprydding. Virkningen kan undersøkes ved å telle fisk og krabber før og etter i områder med og uten opprydding, over flere år." },
    { grad: 5, sp: "Lag en modell, som tegning med piler eller som regneark, av karbonet på vraket: fra karbondioksid i lufta til det er lagret i skallet til en krabbe, og videre. Skriv to ting modellen din utelater.", svar: "For eksempel: CO₂ i lufta → løst i havet → planteplankton (fotosyntese) → raudåte → reke → krabbe → skall med kalk → krabben dør → noe blir løst eller brutt ned (CO₂ i vannet), noe blir begravd i slammet og kan bli kalkstein. I hvert ledd går noe tilbake som CO₂ ved celleånding. Utelatt: for eksempel mengder, hvor lang tid hvert ledd tar, andre dyr og transport med strømmen." }
  ] }
  ],
  samf: gjennom(),
  sam: ["Abiotiske faktorer er ikke levende, biotiske er det. Én faktor utenfor tålegrensen er nok til å stenge en art ute.", "I et næringsnett går pilene fra maten til den som spiser. Omtrent 10 % av energien går videre i hvert ledd.", "Energi strømmer gjennom økosystemet. Stoffer går i kretsløp.", "Fotosyntese: 6 CO₂ + 6 H₂O → C₆H₁₂O₆ + 6 O₂, med energi fra lys. Celleånding går motsatt vei og frigjør energi.", "Planter har celleånding hele døgnet.", "Karbon går raskt mellom luft, liv og hav, og langsomt gjennom berggrunnen. Å brenne kull, olje og gass flytter karbon fra det langsomme lageret til lufta.", "Árbediehtu er overført kunnskap som blir prøvd i bruk. Sammen med målinger gir den et bedre grunnlag for forvaltning."]
}
]];
}
