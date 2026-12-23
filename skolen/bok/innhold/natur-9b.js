/* Naturfag 9, kapittel 2: bindinger, forbrenning, syrer og organiske stoffer. Dag 9–13 (5.–9. mai 2026).
   Brensel: 16 L fra start, 0,55 L per dag. Dag 10 har en flaske lekket 1,5 L: 16 − 5,5 − 1,5 = 9,0 L. Dag 11–13 brukes 1,0 L til sammen: 8,0 L igjen etter stormen.
   Regnestykkene: C7H16 (100 g) + 11 O2 (352 g) -> 7 CO2 (308 g) + 8 H2O (144 g). 1 L heptan = 0,68 kg = 30 MJ. 1 kg snø på −20 °C: 42 + 334 = 376 kJ til vann på 0 °C, og 418 kJ til for å koke. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, DYP, KULL, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, telt, soylediagram } = BOKER["natur-9"].v;

/* ---------- DYE-2 i storm ---------- */
const dye2 = (x, y, s, f = "#5b6f7e") => G(x, y, s, seri(6, i => R(-92 + i * 34, -4, 9, 60, "#3a4955", 0, 0)) + P("M-108 -4V-56H108V-4Z", f, 3, KULL) + seri(9, i => R(-96 + i * 22, -42, 12, 12, "#25333d", 1, 1.4, KULL)) + R(-46, -78, 92, 22, "#4d5f6c", 0, 3, KULL) + C(0, -124, 54, "#d9e2e6", 3.4, KULL) + strek("M-46 -152L30 -78M46 -152L-30 -78M-54 -124H54M0 -178V-74M-38 -86L-6 -176M38 -86L6 -176", "#8fa2ad", 1.6));
const uvaer = () => { const r = terning(7); return fig(640, 330, `<defs><linearGradient id="uv9" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7c93a3"/><stop offset="1" stop-color="#dbe6ec"/></linearGradient><clipPath id="uvk9"><rect width="640" height="330" rx="6"/></clipPath></defs><g clip-path="url(#uvk9)">` + R(0, 0, 640, 330, "url(#uv9)", 0, 0) + dye2(430, 196, 1.05, "#6f8391") + P("M0 238C160 222 260 246 380 236C480 228 560 240 640 232V330H0Z", "#eef4f7", 0)
  + `<ellipse cx="150" cy="238" rx="150" ry="60" fill="#ffe6a3" opacity=".55"/>` + telt(150, 262, .92, "#e8a03c") + P("M20 266C60 236 90 250 118 262L40 276ZM196 266C230 246 262 248 300 268L210 276Z", "#fff", 0) + seri(130, () => { const x = r() * 700 - 40, y = r() * 330, l = 18 + r() * 60; return strek(`M${rd(x)} ${rd(y)}l${rd(l)} ${rd(l * .13)}`, "#fff", 1.4 + r() * 2.2, `opacity="${rd(.35 + r() * .55)}"`); }) + "</g>", "Snøstorm. Et telt med lys i står halvt begravd i snø ved siden av en stor, forlatt bygning på søyler med en rund kuppel på taket", 620); };

/* ---------- Bindinger ---------- */
const ion = (x, y, plus, r = 21) => C(x, y, r, plus ? "#f3b3a4" : "#b9d3ee", 2) + TX(x, y + 7, plus ? "+" : "−", { s: 22, v: 700 });
const gitterslag = () => { const lag = (x, y, dx, tegn) => seri(3, j => seri(4, i => tegn(x + i * 46 + (j < 1 ? dx : 0), y + j * 46, (i + j) % 2 === 0)));
  const hammer = (x, y) => pil(x, y, x + 46, y, ROD, 6);
  let u = TX(0, 18, "Salt (ionebinding)", { s: 19, a: "start" }) + hammer(4, 58) + lag(84, 58, 0, ion) + pil(286, 104, 336, 104, S, 3) + lag(376, 58, 46, ion).replace(/$/, "") + strek("M352 81H606", ROD, 3, 'stroke-dasharray="6 6"') + TX(596, 180, "Like ladninger møtes: sprekk!", { s: 17, a: "end" }).replace('y="180"', 'y="190"');
  const metall = (x, y) => C(x, y, 20, "#c9d2da", 2) + TX(x, y + 7, "+", { s: 21, v: 700 }); const sjo = (x, y, b, n, fro) => { const r = terning(fro); return R(x, y, b, 142, "#eef3f6", 10, 0) + seri(n, () => C(x + 8 + r() * (b - 16), y + 8 + r() * 126, 4, BLA, 0)); };
  u += `<g transform="translate(0 222)">` + TX(0, 18, "Metall (metallbinding)", { s: 19, a: "start" }) + sjo(58, 33, 190, 34, 5) + hammer(4, 58) + lag(84, 58, 0, metall) + pil(286, 104, 336, 104, S, 3) + sjo(350, 33, 236, 42, 9) + lag(376, 58, 46, metall) + TX(596, 202, "Elektronene følger med: bøyes", { s: 17, a: "end" }) + "</g>";
  return fig(620, 430, u, "To rader. Øverst et saltgitter der det øverste laget skyves ett hakk, slik at pluss havner over pluss og minus over minus, og krystallen sprekker. Nederst et metall der laget skyves, men de frie elektronene følger med og holder det sammen", 580); };
const skall = (navn, l, f, x) => { let u = C(x, 92, 24, f, 2) + TX(x, 99, navn, { s: 19 }); l.forEach((n, k) => { const r = 40 + k * 18; u += C(x, 92, r, "none", 1.6, GRA) + seri(n, i => { const v = -Math.PI / 2 + i * 2 * Math.PI / n + k * .3; return C(x + r * Math.cos(v), 92 + r * Math.sin(v), 5, BLA, 1.2); }); }); return u; };
const alkoksid = () => fig(600, 230, skall("Mg", [2, 8, 2], "#e8d7f2", 110) + skall("O", [2, 6], "#f7c9c0", 330) + pil(188, 60, 262, 66, ROD, 3.4) + pil(188, 118, 262, 112, ROD, 3.4) + TX(225, 48, "2 elektroner", { s: 17, f: ROD }) + TX(110, 214, "2, 8, 2 blir 2, 8: Mg²⁺", { s: 17 }) + TX(330, 214, "2, 6 blir 2, 8: O²⁻", { s: 17 }) + TX(510, 88, "MgO", { s: 26 }) + TX(510, 114, "like mange\nav hver", { s: 17, v: 500 }), "Et magnesiumatom med skallene 2, 8, 2 gir to elektroner til et oksygenatom med skallene 2, 6. Begge får åtte elektroner ytterst", 580);

/* ---------- Forbrenning ---------- */
const masse = () => { const k = 600 / 452, rad = (y, l, t) => { let x = 0; return TX(0, y - 12, t, { s: 18, a: "start" }) + l.map(([m, n, f]) => { const b = m * k, u = R(x, y, b, 58, f, 4, 2) + TX(x + b / 2, y + 26, n, { s: 17 }) + TX(x + b / 2, y + 48, m + " g", { s: 17, v: 500 }); x += b; return u; }).join(""); };
  return fig(604, 212, rad(30, [[100, "heptan", "#f6d9a0"], [352, "oksygen fra lufta", "#cfe3f5"]], "Før: 452 g") + rad(146, [[308, "karbondioksid", "#d5d9dd"], [144, "vann", "#a9d3e8"]], "Etter: 452 g"), "To like lange rader. Før: 100 gram heptan og 352 gram oksygen. Etter: 308 gram karbondioksid og 144 gram vann. Begge er 452 gram til sammen", 580); };
const brenner = (x, y, f) => R(x - 46, y, 92, 16, "#8b96a0", 4, 2.4) + R(x - 16, y + 16, 32, 26, "#6c7780", 2, 2.4) + strek(`M${x - 60} ${y + 42}H${x + 60}`, S, 4) + f;
const flammer = () => fig(600, 268, brenner(140, 150, seri(5, i => P(`M${104 + i * 18} 150C${98 + i * 18} 132 ${108 + i * 18} 122 ${110 + i * 18} 104C${116 + i * 18} 122 ${122 + i * 18} 132 ${116 + i * 18} 150Z`, "#8fc3ef", 1.8, "#2d6db3"))) + brenner(440, 150, P("M392 150C370 116 400 96 402 66C420 84 424 60 438 32C452 66 462 60 470 82C486 98 510 122 488 150Z", "#f7b93e", 2, "#b9661b") + P("M416 150C404 128 424 118 432 88C446 112 470 122 460 150Z", "#ffe48a", 0) + seri(9, i => C(404 + (i * 29) % 78, 44 - (i * 13) % 40, 2.6 + i % 3, KULL, 0, S, 'opacity=".7"'))) + TX(140, 222, "Nok oksygen", { s: 19 }) + TX(140, 248, "CO₂ og vann", { s: 18, v: 500 }) + TX(440, 222, "For lite oksygen", { s: 19 }) + TX(440, 248, "CO, sot og vann", { s: 18, v: 500, f: ROD }), "To brennere. Til venstre små, blå flammer med nok oksygen: karbondioksid og vann. Til høyre en stor, gul flamme med sot og for lite oksygen: karbonmonoksid, sot og vann", 560);
const blodceller = () => { const celle = (x, t, l) => E(x, 90, 122, 66, "#d8604f", 2.6) + E(x, 90, 70, 30, "#c4483a", 0) + l.map(([n, f], i) => C(x + [-74, -26, 26, 74][i], 90 + [0, -30, 30, 0][i], 22, f, 2) + TX(x + [-74, -26, 26, 74][i], 96 + [0, -30, 30, 0][i], n, { s: 16, v: 700 })).join("") + TX(x, 188, t, { s: 18 }); return fig(600, 200, celle(140, "Plass til oksygen", [["O₂", "#dcebf9"], ["O₂", "#dcebf9"], ["O₂", "#dcebf9"], ["O₂", "#dcebf9"]]) + celle(452, "CO tar plassen", [["CO", "#f3d56b"], ["O₂", "#dcebf9"], ["CO", "#f3d56b"], ["CO", "#f3d56b"]]), "To røde blodceller. Den ene bærer fire oksygenmolekyler. På den andre har karbonmonoksid tatt tre av de fire plassene", 560); };

/* ---------- Syrer ---------- */
const isgraf = () => { const r = terning(17), l = []; for (let a = 1750; a <= 2010; a += 5) { let y = 1.2 + r() * .35; if (a > 1900) y += Math.max(0, 1.9 * Math.exp(-Math.pow((a - 1970) / 24, 2))); l.push([a, y]); } const p = l.filter(([a]) => a !== 1785); p.push([1781, 1.3], [1783, 5.4], [1786, 1.35]); p.sort((a, b) => a[0] - b[0]);
  return diagram({ x: [1750, 2010, 50], y: [0, 6, 2], xt: v => String(v), xn: "året snøen falt", yn: "surhet i isen (forenklet)", L: 40, b: 540, h: 290, serier: [{ p, f: BLA, punkt: false, glatt: false }], ekstra: (X, Y) => TX(X(1783) + 12, Y(5.1), "Laki, 1783", { s: 17, a: "start" }) + TX(X(1950), Y(3.6), "svovel fra kull og olje", { s: 17 }), alt: "En kurve over surheten i isen fra 1750 til 2010. Den er lav og jevn, med en høy, smal topp i 1783. Fra rundt 1930 stiger den, når en bred topp rundt 1970 og synker nesten tilbake igjen", maks: 540 }); };
const partikler = () => { const r = terning(3), H = (a, b) => C(a, b, 6, ROD, 1.4), A = (a, b) => C(a, b, 9, "#b9d3ee", 1.4);
  const glass = (x, t, n, hel) => { let u = P(`M${x} 20V150Q${x} 164 ${x + 14} 164H${x + 116}Q${x + 130} 164 ${x + 130} 150V20`, "#eef6fb", 2.6); const pl = [], m = n + hel; let v = 0; while (pl.length < m && v++ < 9000) { const a = [x + 16 + r() * 98, 42 + r() * 106]; if (pl.every(b => Math.hypot(a[0] - b[0], a[1] - b[1]) > (hel > 1 ? 21 : 25))) pl.push(a); } u += pl.map(([a, b], i) => i < hel ? H(a, b) : i < 2 * hel ? A(a, b) : A(a + 7, b + 3) + H(a, b)).join(""); return u + TX(x + 65, 190, t, { s: 17 }); };
  return fig(600, 214, glass(30, "sterk syre", 9, 9) + glass(330, "svak syre", 9, 1) + C(490, 56, 6, ROD, 1.4) + TX(506, 62, "H⁺", { s: 17, a: "start" }) + C(490, 92, 9, "#b9d3ee", 1.4) + TX(506, 98, "resten av\nsyra", { s: 17, a: "start", v: 500 }), "To glass med like mye syre. I den sterke syra har alle hydrogenionene løsnet. I den svake syra sitter nesten alle fast", 560); };

/* ---------- Organiske stoffer ---------- */
const kokepunkt = () => { const l = [["metan", 1, -162], ["etan", 2, -89], ["propan", 3, -42], ["butan", 4, -1], ["pentan", 5, 36], ["heksan", 6, 69], ["heptan", 7, 98]]; return diagram({ x: [0, 8, 1], y: [-200, 100, 50], xn: "karbonatomer i kjeden", yn: "kokepunkt (°C)", L: 58, b: 520, h: 330, xt: v => v && v < 8 ? String(v) : "", serier: [{ p: l.map(x => [x[1], x[2]]), f: ORANSJE }], ekstra: (X, Y) => l.map(([n, c, t]) => TX(X(c) + (c < 4 ? 12 : -12), Y(t) + (c < 4 ? 18 : -9), n, { s: 16, a: c < 4 ? "start" : "end", v: 500 })).join("") + strek(`M${X(0)} ${rd(Y(-25))}H${X(8)}`, BLA, 2.6, 'stroke-dasharray="8 6"') + TX(X(8) - 4, Y(-25) + 20, "−25 °C: natt på isen", { s: 16, a: "end", f: BLA }), alt: "Kokepunktet stiger med lengden på kjeden: metan −162, etan −89, propan −42, butan −1, pentan 36, heksan 69 og heptan 98 grader. En stiplet linje ved −25 grader går mellom propan og butan" }); };
const taarn = () => { const l = [["gass", "1–4 C", "#dfeaf3"], ["bensin", "5–12 C", "#f8e3a8"], ["parafin", "10–16 C", "#f2c879"], ["diesel", "14–20 C", "#d99b4a"], ["tungolje, asfalt", "over 20 C", "#5a4a3c"]]; return fig(560, 330, R(150, 10, 130, 300, "#e9edf0", 34, 3) + l.map(([n, c, f], i) => { const y = 24 + i * 57; return R(156, y + 6, 118, 44, f, 4, 1.6) + pil(280, y + 28, 330, y + 28, S, 3) + TX(342, y + 25, n, { s: 18, a: "start" }) + TX(342, y + 46, c, { s: 16, a: "start", v: 500 }); }).join("") + pil(60, 288, 146, 288, S, 4) + TX(78, 262, "varm\nråolje", { s: 17 }).replace(/y="262"/, 'y="246"').replace(/y="282.4"/, 'y="268"') + TX(134, 40, "kaldest", { s: 17, a: "end", f: BLA }) + TX(134, 210, "varmest", { s: 17, a: "end", f: ROD }) + pil(110, 190, 110, 60, GRA, 2.6), "Et høyt tårn der varm råolje kommer inn nederst. Lette stoffer som gass og bensin tas ut øverst, der det er kaldest. Parafin og diesel kommer ut lenger ned, og tungolje og asfalt nederst", 500); };
const pulkkarbon = () => fig(640, 262, strek("M10 226H630", "#7ea4b8", 2.4) + P("M150 220C132 200 136 182 152 178H470C492 180 510 198 520 214C508 222 496 224 470 224H170Z", "#d8472f", 3.4) + P("M156 178V104H466V178Z", "#e9b949", 3.4) + R(176, 122, 74, 48, "#fff", 4, 2) + TX(213, 152, "smør", { s: 17 }) + R(264, 122, 84, 48, "#fff", 4, 2) + TX(306, 152, "sukker", { s: 17 }) + R(364, 118, 34, 54, "#f1c0b5", 5, 2) + R(374, 108, 14, 10, S, 2, 0) + R(410, 118, 34, 54, "#f1c0b5", 5, 2) + R(420, 108, 14, 10, S, 2, 0) + strek("M213 120L172 62M306 120L306 62M404 104L446 62M486 206L560 170M160 110L96 128", S, 2) + TX(172, 50, "fett", { s: 18 }) + TX(306, 50, "karbohydrat", { s: 18 }) + TX(452, 50, "heptan", { s: 18 }) + TX(566, 160, "polyeten", { s: 18 }) + TX(62, 148, "nylon", { s: 18 }), "En pulk med smør, sukker og brenselsflasker. Pekere viser at smør er fett, sukker er karbohydrat, brenselet er heptan, pulken er av polyeten og trekket av nylon", 620);

/* ---------- Oppsummering: de tre bindingene, og to reaksjoner ---------- */
const trebind = () => { const atom = (x, y, t, f = "#dbe7f3") => C(x, y, 19, f, 2.2) + TX(x, y + 6, t, { s: 17 }), el = (x, y) => C(x, y, 4.5, BLA, 1.4), ORJ = "#fff7df", linje = (y, v, h, n) => R(0, y, 268, 38, ORJ, 7, 2) + TX(134, y + 25, v, { s: 17 }) + pil(274, y + 19, 308, y + 19, S, 2.6) + R(314, y, 306, 38, "#eef3f6", 7, 2) + TX(467, y + 25, h, { s: 17 });
  return fig(620, 282, TX(97, 18, "ionebinding", { s: 18, v: 700 }) + TX(310, 18, "kovalent binding", { s: 18, v: 700 }) + TX(523, 18, "metallbinding", { s: 18, v: 700 })
    + atom(52, 66, "Na⁺", "#f6d3cc") + atom(142, 66, "Cl⁻") + pil(76, 66, 119, 66, ROD, 2.6) + el(97, 53) + TX(97, 114, "elektroner flyttes", { s: 17, v: 500 })
    + C(284, 66, 30, "#dbe7f3", 2.2, S, 'fill-opacity=".7"') + C(336, 66, 30, "#dbe7f3", 2.2, S, 'fill-opacity=".7"') + TX(274, 72, "H", { s: 18 }) + TX(346, 72, "H", { s: 18 }) + el(310, 59) + el(310, 74) + TX(310, 116, "elektronpar deles", { s: 17, v: 500 })
    + [0, 1, 2].map(i => C(479 + i * 44, 50, 13, "#d5dade", 2) + TX(479 + i * 44, 56, "+", { s: 17 }) + C(479 + i * 44, 84, 13, "#d5dade", 2) + TX(479 + i * 44, 90, "+", { s: 17 })).join("") + [[501, 60], [545, 47], [501, 88], [546, 78], [458, 68], [589, 66]].map(([x, y]) => el(x, y)).join("") + TX(523, 116, "elektroner går fritt", { s: 17, v: 500 })
    + linje(142, "hydrokarbon + nok oksygen", "karbondioksid + vann") + linje(190, "hydrokarbon + lite oksygen", "karbonmonoksid, sot og vann") + linje(238, "syre + base", "salt + vann"), "Oppsummering. Tre bindinger: I ionebinding flyttes elektroner, i kovalent binding deles elektronpar, og i metallbinding går elektronene fritt. Tre reaksjoner: Hydrokarbon og nok oksygen gir karbondioksid og vann. Med lite oksygen dannes karbonmonoksid, sot og vann. Syre og base gir salt og vann", 600); };

BOKER["natur-9"].mer = [...(BOKER["natur-9"].mer || []), () => [

/* ==================== 2 BINDINGER, FLAMMER OG SYRER ==================== */
{ navn: "Bindinger, flammer og syrer", f: uvaer(),
  laer: ["forklare hvorfor atomer binder seg til hverandre, og hva bindingen gjør med stoffet", "skrive reaksjonslikninger for forbrenning og gjøre rede for hvor massen tar veien", "forklare hvorfor kullos er farlig, og hva du gjør hvis noen blir dårlig", "bruke pH-skalaen og forklare hva syrer og baser gjør med hverandre", "kjenne igjen alkaner, alkoholer og andre stoffer som er bygd av karbon"],
  inn: [
    `Kaffekoppen gikk til Amir. De var framme ved DYE-2 på dag 11, torsdag 7. mai klokka 14, og det var det han hadde sagt.

DYE-2 er en radarstasjon fra den kalde krigen. Rundt 1960 bygde USA den midt ute på isen for å oppdage fly fra nord. Den står på søyler som kunne jekkes opp etter hvert som snøen la seg rundt dem. I 1988 ble den stengt og forlatt. Nå står den der med dører som slår i vinden, 182 kilometer fra kanten.

De satte opp teltet på lesiden. Om kvelden falt lufttrykket.`,
    { tab: [["Dag", "Gått (km)", "Til sammen (km)", "Kl. 6 (°C)"], ["9, tirsdag", "22", "145", "−19"], ["10, onsdag", "24", "169", "−23"], ["11, torsdag", "13", "182", "−18"], ["12, fredag", "0", "182", "−9"], ["13, lørdag", "0", "182", "−12"]], t: "Dag 9 til 13. De to siste dagene blåser det full storm." },
    { les: "Basens bok", av: "Florø, onsdag 6. mai", tekst: "Dårlige nyheter fra kjøkkenavdelingen. Korken på en av brenselsflaskene har ikke vært skrudd til. 1,5 liter har rent ut i snøen bak pulken, og ingen merket det før det luktet bensin av soveposene.\n\nDe startet med 16 liter. Ti dager har kostet 5,5. Og så dette.\n\n16 − 5,5 − 1,5 = 9 liter. Jeg har skrevet tallet med rødt." },
    `Brenselet er viktigere enn maten. Uten det blir snø aldri til vann, og uten vann går ingen langt. Tallet 9 skal følge oss gjennom hele kapitlet, for til slutt må Grete vite om det er nok.

For å svare trenger hun kjemi. Hun må vite hva som egentlig skjer når noe brenner, hvor mye varme det gir, og hvor den blir av. Og alt begynner med noe enda mer grunnleggende: hvorfor atomer i det hele tatt holder sammen.`
  ],
  del: [
  { navn: "Hvorfor atomer holder sammen", ferd: ["nf9-bindinger"], antall: [1, 1, 2, 1, 0], inn: [
    `Fredag blåser det så hardt at de ikke kan stå oppreist. I teltet ligger det som trengs til middag: en pose salt, en pose sukker, en kasserolle av aluminium og en haug med snø.

Salt og sukker ser nesten like ut. Begge er hvite korn. Begge løser seg i vann. Men saltvann leder strøm, og det gjør ikke sukkervann. Sukker smelter og blir brunt på bunnen av kasserollen, mens saltet ligger der uten å bry seg. Og kasserollen kan du bulke med knyttneven, men et saltkorn går i stykker.

Hva er forskjellen? Alt er bygd av atomer. Det som skiller dem, er hvordan atomene **holder fast i hverandre**.

### Det ytterste skallet bestemmer

Elektronene i et atom ligger i skall utenfor kjernen, og bare det ytterste skallet møter andre atomer. Edelgassene har fullt ytterskall. De reagerer nesten aldri med noe. Alle andre atomer blir mer stabile hvis de også får åtte elektroner ytterst (de aller minste nøyer seg med to). Det kalles **åtteregelen**, og det finnes tre måter å oppnå det på: flytte elektroner, dele dem eller slippe dem løs.

### Ionebinding: elektroner flyttes

Magnesium har skallene 2, 8, 2. De to ytterste elektronene er lette å gi fra seg. Oksygen har 2, 6 og mangler to. Møtes de, flytter elektronene over.`,
    { f: alkoksid(), t: "Magnesium gir fra seg to elektroner, og oksygen tar imot dem. Begge får åtte ytterst." },
    `Nå har begge fullt ytterskall. Men magnesium har mistet to minusladninger og er blitt et ion med ladningen 2+. Oksygen har fått to og er blitt 2−. Pluss og minus trekker på hverandre, og *det* er bindingen.

Du trenger ikke tegne skallene hver gang. Gruppen i periodesystemet sier hvilken ladning ionet får.`,
    { tab: [["Gruppe", "Ytterst", "Ionet", "Eksempel"], ["1", "1", "1+", "Na⁺"], ["2", "2", "2+", "Mg²⁺"], ["13", "3", "3+", "Al³⁺"], ["16", "6", "2−", "O²⁻"], ["17", "7", "1−", "Cl⁻"]], t: "Metallene gir bort. Ikke-metallene tar imot til de har åtte." },
    { eks: "Kalsium står i gruppe 2 og klor i gruppe 17. Hva er formelen for saltet, og hva heter det?", los: ["Kalsium gir fra seg to elektroner og blir $\\text{Ca}^{2+}$.", "Klor tar imot ett elektron og blir $\\text{Cl}^-$.", "Et salt må til sammen ha ladningen null. Det trengs to kloridioner for hvert kalsiumion: $2-1-1=0$.", "Formelen er **CaCl₂**. Metallet nevnes først, og ikke-metallet får endelsen *-id*: **kalsiumklorid**."] },
    `Et ion trekker ikke bare på ett annet ion. Det trekker på alle med motsatt ladning, i alle retninger. Derfor stabler de seg i et fast mønster, et **iongitter**. Å rive det fra hverandre krever mye energi. Vanlig salt smelter først ved 801 °C, og kasserollen kommer ikke i nærheten.

Mønsteret forklarer også hvorfor salt er sprøtt. Se hva som skjer når laget øverst får et slag:`,
    { f: gitterslag(), t: "Et slag flytter ett lag i saltet, og like ladninger havner overfor hverandre. I metallet holder de frie elektronene lagene sammen." },
    { feil: "«Salt består av NaCl-molekyler.»", rett: "Det finnes ingen par i et saltkorn. Hvert natriumion har seks kloridioner rundt seg, og omvendt. Formelen NaCl sier bare at det er like mange av hvert slag." },
    { visste: "I 1913 sendte Lawrence Bragg og faren William røntgenstråler gjennom et saltkorn. Strålene kom ut i et mønster av prikker, og fra det regnet de ut hvor ionene satt: som rutene på et sjakkbrett, uten et eneste molekyl. Ikke alle likte det. Så sent som i 1927 skrev kjemikeren Henry Armstrong et sint innlegg i tidsskriftet Nature med tittelen «Poor Common Salt!». Bragg hadde rett. Han fikk nobelprisen i 1915, 25 år gammel.", navn: "Hvordan vet vi det?" },
    `### Kovalent binding: elektroner deles

Når to ikke-metaller møtes, vil begge *ha* elektroner. Ingen vil gi bort. Løsningen er å eie et elektronpar **sammen**. Da teller paret med i begge skallene. Slik blir **molekyler** til.`,
    { rad: [{ f: F.lewis("vann", { prikker: true }), t: "vann" }, { f: F.lewis("karbondioksid", { prikker: true }), t: "karbondioksid" }, { f: F.lewis("nitrogen", { prikker: true }), t: "nitrogen" }], t: "To prikker mellom atomene er ett felles elektronpar. Vann har enkeltbindinger, karbondioksid har dobbeltbindinger, og nitrogen har en trippelbinding." },
    `Bindingene *inne* i molekylet er sterke. Men *mellom* molekylene er det bare svake krefter, og det er dem du må overvinne for å smelte stoffet. Når is smelter, holder vannmolekylene seg hele. De slipper bare taket i naboene. Derfor har stoffer av små molekyler lave smelte- og kokepunkter, og mange av dem er gasser.

Molekyler har heller ingen ladning. Løser du sukker i vann, svømmer det rundt hele, nøytrale molekyler. Da er det ingenting som kan frakte strøm.

### Metallbinding: elektronene slipper løs

I et metall gir alle atomene fra seg de ytterste elektronene, men det er ingen som tar imot. Elektronene driver fritt mellom metallionene, som en sjø. Alle ionene holdes fast av den samme sjøen.

Frie elektroner kan flytte seg, og derfor leder metaller **strøm**. De frakter også energi raskt videre, og derfor leder de **varme**. Får du bar hud mot aluminium i 25 minusgrader, fryser fuktigheten på huden fast på et øyeblikk. Metallet er ikke kaldere enn snøen ved siden av. Det trekker bare varmen ut av fingeren mye raskere.`,
    { tab: [["Binding", "Elektronene", "Leder strøm", "Slag"], ["Ione (NaCl)", "flyttes", "smeltet eller løst", "sprekker"], ["Kovalent (sukker)", "deles i par", "nei", "smuldrer"], ["Metall (Al)", "er frie", "ja", "bøyes"]], t: "Tre måter å binde på, og hva de fører til. Grafitt er et unntak: kovalent binding, men leder strøm." },
    { tenk: "Fast salt leder ikke strøm, men saltvann gjør det. Hva har forandret seg? Ionene er jo de samme.", svar: "I fast salt sitter ionene fast i gitteret. I vann er de skilt fra hverandre og kan bevege seg. Strøm er ladninger som flytter seg." },
    { gjor: "**Du trenger:** salt, sukker, natron og potetmel, åtte små glass, vann, eddik, teskje, lupe og et multimeter med motstandsmåling. Få noen til å blande opp rekkefølgen, så du ikke vet hva som er hva.\n\n1. Se på kornene i lupe. Hvilke har rette kanter?\n2. Rør en halv teskje av hvert stoff i et halvt glass vann. Hva løser seg?\n3. Hold målepinnene like langt fra hverandre i hvert glass. Hvor er motstanden lavest?\n4. Ha en halv teskje av hvert tørt stoff i et nytt glass, og drypp på litt eddik. Hva bruser?\n5. Bestem hva som er hva. Begrunn med minst to observasjoner for hvert stoff.\n\n**Sikkerhet:** Smak aldri på stoffer i et forsøk, heller ikke når du tror du vet hva det er. Bruk briller når du drypper eddik. Multimeteret skal aldri i stikkontakten.", navn: "Forsøk: Fire hvite stoffer" }
  ], oppg: [
    { grad: 1, sp: "Hvilken slags binding er det i\n\na) kobber\n\nb) karbondioksid\n\nc) kaliumklorid", svar: "a) metallbinding, b) kovalent binding, c) ionebinding" },
    { grad: 2, sp: "Finn formelen og navnet på saltet som dannes av\n\na) litium og fluor\n\nb) magnesium og klor\n\nc) natrium og oksygen", svar: "a) LiF, litiumfluorid. b) MgCl₂, magnesiumklorid. c) Na₂O, natriumoksid." },
    { grad: 3, sp: "Aluminium og oksygen danner et salt. Finn formelen, og vis at ladningen blir null.", svar: "Al₂O₃, aluminiumoksid. To aluminiumioner gir $2\\cdot 3=6$ pluss, og tre oksidioner gir $3\\cdot 2=6$ minus. Til sammen blir det null." },
    { grad: 3, sp: "Et ukjent stoff smelter ved 146 °C, leder ikke strøm når det er løst i vann, og smuldrer når du slår på det. Hvilken binding har det trolig? Bruk alle tre opplysningene.", svar: "Kovalent binding. Lavt smeltepunkt tyder på svake krefter mellom molekyler. At løsningen ikke leder, betyr at det ikke er ioner i den. Metaller ville blitt bøyd og ledet strøm." },
    { grad: 4, sp: "En kniv av keramikk kan være skarpere enn en stålkniv, men den går i stykker hvis du mister den i gulvet. Mange keramiske stoffer er bygd av ioner. Forklar forskjellen på de to knivene med det du vet om gitteret og elektronene.", svar: "I stålet kan lagene med metallioner gli litt fordi de frie elektronene holder dem sammen hele tiden. Stålet får en bulk. I keramikken er det ingen frie elektroner. Når et lag forskyves, kommer like ladninger overfor hverandre og støter fra, og stoffet sprekker." },
    { grad: 5, sp: "Kalium og klor danner et salt med smeltepunkt 770 °C. Kalsium og oksygen danner et med smeltepunkt over 2500 °C. Begge har iongitter. Foreslå en forklaring på den store forskjellen, og si hvordan du kunne testet den.", svar: "Kalium og klorid har ladningene 1+ og 1−, mens kalsium og oksid har 2+ og 2−. Større ladninger trekker sterkere på hverandre, så det trengs mer energi for å rive gitteret fra hverandre. Du kan teste det ved å se i en tabell om andre salter med doble ladninger, som MgO, også smelter ved mye høyere temperatur enn salter med enkle, som NaCl og LiF." }
  ] },

  { navn: "Flammen og det den etterlater", ferd: ["nf9-forbrenning"], antall: [1, 1, 2, 1, 1], inn: [
    `Lørdag morgen er teltet snødd ned til mønet. Hedda har fyrt opp brenneren for å smelte snø. Etter en time har Amir vondt i hodet. Så sier Ragnhild at hun også har det. Så kjenner Hedda det selv.

«Alle ut», sier hun. «Nå.»

Hun hadde forstått hva flammen holdt på med. For å se det hun så, må vi følge atomene.

### Det er dampen som brenner

**Forbrenning** er en kjemisk reaksjon der et stoff reagerer raskt med oksygen og avgir varme og lys. Brenselet på turen er nesten rent **heptan**, en væske som ligner bensin. Men det er ikke væsken som brenner. Det er dampen over den.

Det merker de hver morgen. Under omtrent −4 °C gir heptan så lite damp at den ikke lar seg tenne. Derfor må brenneren varmes opp først. De tenner litt tennpasta under den, røret blir varmt, og heptanet som renner gjennom, blir til gass. Etter det holder flammen seg i gang med sin egen varme.

### Hvor blir massen av?

Heptan er bygd av karbon og hydrogen. Når det er nok oksygen, blir alt karbonet til karbondioksid og alt hydrogenet til vann. Det heter **fullstendig forbrenning**.`,
    { eks: "Lag en balansert reaksjonslikning for fullstendig forbrenning av heptan, C₇H₁₆.", los: ["Skriv stoffene: C₇H₁₆ + O₂ → CO₂ + H₂O.", "Karbon først: 7 til venstre, så det må bli **7 CO₂**.", "Så hydrogen: 16 til venstre, og hvert vannmolekyl har 2. Det blir **8 H₂O**.", "Oksygen til slutt: Høyre side har $7\\cdot 2+8\\cdot 1=22$ atomer. Det er **11 O₂**.", "C₇H₁₆ + 11 O₂ → 7 CO₂ + 8 H₂O. Tell over en gang til: 7 C, 16 H og 22 O på begge sider."] },
    `Grete lurte på hvor de fem og en halv literne var blitt av. De er ikke borte. Atomene er like mange som før, men de henger sammen på en ny måte, og nesten alle svever nå rundt i lufta over Grønland.`,
    { f: masse(), t: "100 gram heptan trenger 352 gram oksygen. Produktene veier mer enn brenselet, fordi oksygenet er med." },
    { regel: "**Massen er bevart:** Reaktantene veier alltid like mye som produktene. Atomene blir verken borte eller til, de bytter bare partnere.", navn: "Massebevaring" },
    `### Hvorfor det blir varmt

Å rive molekyler fra hverandre *koster* energi. Når atomene binder seg på nytt, blir det *frigitt* energi. I karbondioksid og vann sitter atomene fastere sammen enn i heptan og oksygen. Derfor får vi mer tilbake enn vi betalte, og resten merker vi som varme. Gnisten i starten er bare betalingen for de første molekylene.

Én liter heptan veier 0,68 kilo og gir omtrent 30 MJ (megajoule). Er det mye? Se hva snøen krever.`,
    { eks: "Hvor mye energi går med for å gjøre 1 kg snø på −20 °C til kokende vann?", los: ["Varme snøen til 0 °C: 2,1 kJ per grad gir $2,1\\cdot 20=42$ kJ.", "Smelte den: 334 kJ. Temperaturen står på 0 °C hele tiden mens det skjer.", "Varme vannet fra 0 til 100 °C: 4,18 kJ per grad gir $4,18\\cdot 100=418$ kJ.", "Til sammen: $42+334+418=794$ kJ. Mer enn halvparten går til det siste leddet. Skal du bare drikke vannet, holder det med $42+334=376$ kJ."] },
    `Legg merke til tallet i midten. Å *smelte* snøen koster nesten like mye som å koke opp vannet etterpå. Det er grunnen til at brenselet er så dyrebart: Hver slurk vann må først rives løs fra et gitter av is.`,
    { feil: "«Sprit gir mer varme enn noe annet i forhold til vekten.» Det skrev Fridtjof Nansen etter Grønlandsferden i 1888.", rett: "Etanol, som er det kjemiske navnet på sprit, gir omtrent 27 MJ per kilo. Parafin gir omtrent 43 og heptan 45. Etanolmolekylet inneholder alt et oksygenatom, så det er på en måte litt brent fra før. Nansen brukte parafin på den neste store ferden." },
    `### For lite oksygen

I teltet hadde snøen tettet luftingen. Flammen brukte opp oksygenet raskere enn det kom nytt inn. Da får ikke hvert karbonatom to oksygenatomer. Noen får bare ett og blir **karbonmonoksid**, CO, også kalt kullos. Noen får ingen og blir **sot**. Dette er **ufullstendig forbrenning**.`,
    { f: flammer(), t: "Gul flamme og sot er et varsel. Men CO kan også dannes uten at flammen blir gul." },
    `Karbonmonoksid har ingen farge og ingen lukt. Det farlige er at gassen ligner på oksygen for de røde blodcellene. Den setter seg på de samme plassene i **hemoglobinet**, og den sitter omtrent 200 ganger sterkere. Blodet strømmer som før, men det frakter ikke oksygen. Hjernen merker det først.`,
    { f: blodceller(), t: "Forenklet: Plassene er opptatt, og oksygenet slipper ikke til." },
    { regel: "**Tegn:** hodepine, svimmelhet, kvalme, tretthet. Ekstra mistenkelig når *flere* i samme rom får det samtidig, og når det går over i frisk luft.\n\n**Gjør dette:** Få alle ut i frisk luft uten å bli lenge inne selv. Er noen sløve, forvirrede eller bevisstløse, ring **113**. Er plagene milde, ring Giftinformasjonen, **22 59 13 00**.\n\n**Unngå det:** Bruk aldri grill, primus eller aggregat i telt, bobil, båt eller hus uten lufting. En CO-varsler koster lite.", navn: "Kullos" },
    { les: "Basens bok", av: "Florø, lørdag 9. mai", tekst: "Hodepine hos alle tre i dag tidlig. Hedda fikk dem ut i stormen med en gang. Etter en halvtime var de bedre, etter tre timer bra. De har gravd ut luftingen og laget en regel: Den som fyrer, sitter ved åpningen.\n\nJeg spurte hvordan hun kunne vite det så fort. «Tre ulike kropper får ikke hodepine på samme klokkeslett av tilfeldigheter», skrev hun.\n\nDet er visst det de kaller en felles årsak." },
    `Hvorfor går det så langsomt over? CO slipper taket bare litt etter litt mens du puster frisk luft. Derfor får de som er hardt rammet, rent oksygen på sykehus. Da går det flere ganger raskere.

### Betydningen av en flamme

Mennesker har brukt ild i flere hundre tusen år, til varme, lys og mat som er lettere å fordøye. I 2023 kom rundt 80 prosent av energien verden brukte, fra kull, olje og gass. Det driver biler, skip og kraftverk. Det slipper også ut karbondioksid, og mengden i lufta er mer enn 50 prosent høyere enn før industrien begynte. Hva det gjør med klimaet, kommer i Naturfag 10.

Kroppen din gjør det samme uten flamme. I **celleåndingen** reagerer glukose med oksygen og blir til karbondioksid og vann, i mange små steg som gir fra seg litt energi om gangen. Tre kropper i et telt er tre langsomme bål.`,
    { gjor: "**Du trenger:** fire telys, tre glass i ulik størrelse, en kald metallskje, stoppeklokke, desilitermål og et underlag som tåler varme. **Gjør det sammen med en voksen.**\n\n1. Mål hvor mye vann hvert glass rommer. Tørk dem godt.\n2. Tenn tre lys. Sett glassene over samtidig, og ta tiden til hvert lys slukker. Gjør det tre ganger.\n3. Tegn en graf: volum på den ene aksen, tid på den andre.\n4. Hold skjeen noen centimeter over det fjerde lyset i to sekunder. Hva ser du på metallet?\n\n**Forklar:** Hvorfor er det duggen som viser at det dannes vann? Slukker lyset når *alt* oksygenet er brukt opp? (Nei. En stearinflamme gir seg når det er rundt 15 prosent igjen.)\n\n**Sikkerhet:** Samle langt hår, og hold papir og klær unna. Glassene blir varme. Brannskader kjøles i 20 minutter med lunkent, rennende vann.", navn: "Forsøk: Lys under glass" }
  ], oppg: [
    { grad: 1, sp: "Hvilke stoffer dannes ved\n\na) fullstendig forbrenning av bensin\n\nb) ufullstendig forbrenning av bensin", svar: "a) Karbondioksid og vann. b) Karbonmonoksid, sot (karbon) og vann, i tillegg til litt karbondioksid." },
    { grad: 2, sp: "Balanser likningene:\n\na) CH₄ + O₂ → CO₂ + H₂O\n\nb) C₂H₄ + O₂ → CO₂ + H₂O\n\nc) C₄H₁₀ + O₂ → CO₂ + H₂O", svar: "a) CH₄ + 2 O₂ → CO₂ + 2 H₂O\n\nb) C₂H₄ + 3 O₂ → 2 CO₂ + 2 H₂O\n\nc) 2 C₄H₁₀ + 13 O₂ → 8 CO₂ + 10 H₂O" },
    { grad: 3, sp: "I figuren gir 100 g heptan 308 g karbondioksid. Hvor mye karbondioksid slipper ekspedisjonen ut når de brenner 0,55 liter på en dag? Én liter veier 0,68 kg.", svar: "0,55 · 0,68 = 0,374 kg heptan, altså 374 g. 3,74 · 308 g ≈ 1150 g. Det blir omtrent 1,15 kg karbondioksid om dagen." },
    { grad: 4, sp: "Fire venner sover i en hytte med vedovn. Om natta våkner den ene med hodepine og kvalme. En annen er vanskelig å vekke. Skriv hva de bør gjøre, i riktig rekkefølge, og begrunn hvert steg.", svar: "1. Få alle ut, eller i det minste åpne dører og vinduer på veien ut. Luften inne kan være farlig, og den som hjelper, puster også. 2. Ring 113 med en gang, for den som er vanskelig å vekke, kan ha alvorlig forgiftning. Si at dere mistenker kullos. 3. Hold dem våkne og varme ute, og følg med på pusten. 4. Ikke gå inn igjen før noen har sjekket ovnen og luftet. Grunnen til mistanken er at flere er dårlige samtidig i et rom med ild." },
    { grad: 5, sp: "Grete leser et råd på nettet: «Bruk mindre vann i kasserollen, så går det mindre energi til spille.» Et annet sier: «Fyll kasserollen helt opp.» Hvem har rett? Drøft med det du vet om energi, varmetap og hvor lenge brenneren står på.", svar: "Snøen trenger like mye energi per kilo uansett. Men hver gang brenneren startes, går det med energi til å varme brenneren og kasserollen, og varme forsvinner ut i lufta. En full kasserolle fordeler dette tapet på mer vann, så brenselet per liter blir mindre. Samtidig tar en full kasserolle lengre tid, og noe varme tapes så lenge den står der. Rådet om å fylle opp er best når de uansett trenger vannet. Å varme mer enn de trenger, er sløsing." },
    { grad: 5, sp: "En klasse setter et telys i et fat med vann og setter et glass over. Lyset slukker, og vannet stiger inn i glasset. En gruppe skriver: «Vannet stiger fordi oksygenet blir borte.» Finn det som er galt med forklaringen, og foreslå en bedre. Hvordan kunne de testet hvem som har rett?", svar: "Oksygenet blir ikke bare borte. For det meste blir det til karbondioksid og vanndamp, som også er gasser. Vannet stiger mest *etter* at lyset er slukket. Da kjøles den varme lufta i glasset, trekker seg sammen, og vanndampen blir til vann. Lufttrykket utenfor presser vannet inn. De kan teste det ved å bruke flere lys: Oksygenmengden i glasset er den samme, men lufta blir varmere. Stiger vannet mer med flere lys, er det temperaturen som betyr mest." }
  ] },

  { navn: "Isen som husker surt regn", ferd: ["nf9-syrer"], antall: [1, 1, 2, 1, 1], inn: [
    `Lørdag ettermiddag løyer det litt. Ragnhild graver en grop ved siden av teltet og tar med seg snø fra den i små, rene flasker. Når snøen er smeltet, dypper hun et pH-meter i hver av dem. «5,4», skriver hun. Snøen er altså sur. Er det forurensning?

Nei. For å se hvorfor, må vi vite hva «sur» betyr når det ikke handler om smak.

### Et proton for mye eller for lite

En **syre** er et stoff som gir fra seg hydrogenioner, $\\text{H}^+$, når det løses i vann. En **base** gjør det motsatte: Den tar opp hydrogenioner, eller gir fra seg hydroksidioner, $\\text{OH}^-$, som gjør det.

Et hydrogenion er ganske spesielt. Hydrogen har bare ett elektron. Når det er borte, er det bare kjernen igjen, ett ensomt proton. Det er lite, det har pluss, og det trekker kraftig på elektroner i andre stoffer. Det er derfor syrer kan løse opp metall, bryte ned mat i magen og ødelegge hud.`,
    { f: F.bilde("phskala", { navn: true, anim: false, maks: 620 }), t: "pH-skalaen. Lavt tall betyr mange hydrogenioner." },
    `**pH-skalaen** forteller hvor mange hydrogenioner det er i løsningen. Under 7 er surt, 7 er nøytralt, og over 7 er basisk. To ting overrasker de fleste:

- Skalaen går *baklengs*. Jo surere, jo lavere tall.
- Hvert trinn er en **tidobling**. pH 4 er ikke litt surere enn pH 5. Den er ti ganger surere.`,
    { eks: "Regnvann har pH omtrent 5,6, og sitronsaft har omtrent 2,6. Hvor mange ganger surere er sitronsaften?", los: ["Forskjellen er $5,6-2,6=3$ trinn.", "Hvert trinn er en tidobling: $10\\cdot 10\\cdot 10=1000$.", "Sitronsaften har altså 1000 ganger så mange hydrogenioner i hver dråpe."] },
    `### Hvorfor er ren snø sur?

Karbondioksid fra lufta løser seg i vann. Litt av den reagerer med vannet og danner **karbonsyre**, som gir fra seg noen få hydrogenioner. Derfor har helt rent regn pH rundt 5,6. Ragnhilds snø på 5,4 er omtrent slik naturen lager den. Regn regnes som forurenset, **sur nedbør**, først når det er klart lavere enn dette.

Det var det i store deler av Europa på 1960- og 1970-tallet. Kull og olje inneholder svovel. Når de brenner, dannes svoveldioksid, som blir til svovelsyre i lufta. Vinden tok den med over havet, og den regnet ned over Norge. Fisken forsvant fra tusenvis av innsjøer og elver på Sørlandet.

### Et arkiv i is

Hvordan vet vi hvordan regnet var i 1783? Ingen målte det. Men snøen som falt på Grønland da, ligger der ennå, godt gjemt under alle vintrene som kom etter. Forskere borer opp lange søyler av is, **iskjerner**, og teller årslagene nedover som årringer i et tre.

I 1980 viste den danske forskeren Claus Hammer at han kunne lese av surheten ved å føre to elektroder langs isen. Hydrogenioner leder strøm. Der isen var sur, slo nåla ut.`,
    { f: isgraf(), t: "Hovedtrekkene i surheten i isen på Grønland, forenklet. Hvert år har sitt lag." },
    `Den høye toppen er vulkanen Laki på Island. Fra juni 1783 til februar 1784 slapp den ut rundt 120 millioner tonn svoveldioksid. På Island døde over halvparten av husdyrene, og omtrent en femdel av menneskene, de fleste av sult. Alt dette kan leses som ett tynt, surt lag i isen på Grønland.

Den brede bakken lenger fram er oss. Den stiger med industrien, er på topp rundt 1970, og så faller den. Landene i Europa ble enige om å kutte svovelutslippene. Fra 1980 til 2018 gikk mengden sulfat i nedbøren over Norge ned med mellom 77 og 98 prosent, alt etter hvor det ble målt. Dette er et miljøproblem som i hovedsak ble løst, og isen har kvitteringen.`,
    { visste: "Naturen er tregere enn avtalene. Jorda på Sørlandet mistet mye av kalken sin på 1900-tallet, og den kommer sakte tilbake. Derfor strør Norge fortsatt kalk i over tjue lakseelver og rundt tusen innsjøer. Kalk er en base." },
    `### Når syre møter base

Heller du syre og base sammen i riktig mengde, finner hydrogenionene og hydroksidionene hverandre og blir til vann. Restene blir et **salt**. Det kalles **nøytralisering**, og det blir varmt.`,
    `Saltsyre og natriumhydroksid, to stoffer du aldri må ta på, blir til vanlig saltvann:

$$\\text{HCl} + \\text{NaOH} \\to \\text{NaCl} + \\text{H}_2\\text{O}$$`,
    { regel: "**Syre + base → salt + vann**\n\nMetallet i saltet kommer fra basen. Resten kommer fra syra: Saltsyre gir *klorider*, svovelsyre gir *sulfater*, og salpetersyre gir *nitrater*.", navn: "Nøytralisering" },
    `### Sterk er ikke det samme som mye

Eddik og saltsyre er begge syrer. Men har du like mye av dem i to glass, er saltsyra mye surere. Grunnen er at saltsyre slipper *alle* hydrogenionene sine i vannet. Den er en **sterk syre**. Eddiksyre holder på de fleste. Den er en **svak syre**.`,
    { f: partikler(), t: "Like mye syre i begge glassene. I den svake syra har bare én av ni sluppet taket. I vanlig eddik er det enda færre." },
    `At en løsning er **konsentrert**, betyr noe annet: at det er mye syre i lite vann. Du kan altså ha en *fortynnet* løsning av en *sterk* syre, og en konsentrert løsning av en svak. Begge kan etse.

Baser etser også, og de er lette å undervurdere fordi de ikke svir med en gang. Avløpsåpner er en sterk base. Den løser opp fett, og øyet er dekket av celler med fett i veggene.`,
    { regel: "- Bruk vernebriller. Ha alltid syre i vann, aldri vann i syre.\n- Bland *aldri* rengjøringsmidler. Klorin og syre gir klorgass, som er giftig.\n- Etsende stoff på hud eller i øyne: Skyll med lunkent, rennende vann i *minst 30 minutter*. Ring Giftinformasjonen, **22 59 13 00**, mens du skyller.", navn: "Sikkerhet med syrer og baser" },
    { gjor: "**Du trenger:** en kvart rødkål, kokende vann, sil, seks glass, sitronsaft, eddik, farris, vann, natron og litt flytende håndsåpe. **Voksen heller det kokende vannet.** Bruk briller.\n\n1. Kutt kålen, hell kokende vann over, og la det stå i ti minutter. Sil av det lilla vannet, og la det bli kaldt.\n2. Hell to centimeter i hvert glass. Ha én teskje av hvert stoff i hvert sitt glass, og rør.\n3. Ranger glassene fra surest til mest basisk etter fargen: rødt, rosa, lilla, blått, grønt.\n4. Hell eddiken dråpevis i glasset med natron. Hva skjer med fargen, og hva bruser?\n\n**Forklar:** Fargestoffet i kålen er en **indikator**. Molekylet skifter form når det får eller mister hydrogenioner, og da slipper det gjennom andre farger.\n\n**Sikkerhet:** Bruk bare det som står på lista. Ikke prøv andre vaskemidler. Hell alt i vasken etterpå, og ikke drikk noe av det.", navn: "Forsøk: Kål som måler" }
  ], oppg: [
    { grad: 1, sp: "Sett løsningene i rekkefølge fra surest til mest basisk: såpevann (pH 10), kaffe (pH 5), magesaft (pH 1,5), sjøvann (pH 8), rent regn (pH 5,6).", svar: "Magesaft, kaffe, rent regn, sjøvann, såpevann." },
    { grad: 2, sp: "Hvilke salter dannes når disse blandes?\n\na) saltsyre og kaliumhydroksid\n\nb) salpetersyre og natriumhydroksid\n\nc) svovelsyre og kalsiumhydroksid", svar: "a) Kaliumklorid, b) natriumnitrat, c) kalsiumsulfat. Det blir også vann i alle tre." },
    { grad: 3, sp: "I 1974 ble det målt regn med pH 2,4 i Skottland. Omtrent hvor mange ganger surere er det enn rent regn på 5,6? Mellom hvilke to tierpotenser ligger svaret?", svar: "Forskjellen er 5,6 − 2,4 = 3,2 trinn. Det er litt mer enn 1000 ganger, og langt under 10 000 ganger. (Med kalkulator: 10 opphøyd i 3,2 er omtrent 1600.)" },
    { grad: 3, sp: "Ragnhild tar en ny prøve rett ved teltet og får pH 7,9. Hun kaster den. Foreslå en forklaring på tallet, og si om det var riktig å kaste prøven.", svar: "Snøen er trolig forurenset av noe basisk fra leiren, for eksempel såpe eller tannkrem. Prøven skulle vise ren snø, og det gjør den ikke. Det er riktig å ikke bruke den, men hun bør skrive ned at den ble tatt bort og hvorfor, og ta en ny prøve lenger unna og mot vinden." },
    { grad: 4, sp: "Et vann har pH 4,8, og ørreten er borte. Kommunen kan strø kalk i vannet hvert år, eller arbeide for lavere utslipp i andre land. Sammenlign tiltakene: Hva virker raskt, hva virker lenge, og hva gjør de med årsaken?", svar: "Kalk er en base som nøytraliserer syra, og den virker i løpet av dager eller uker. Men den gjør ikke noe med årsaken, så den må strøs igjen så lenge det kommer sur nedbør. Lavere utslipp fjerner årsaken, men krever avtaler mellom land og tar mange år. Jorda må også få tid til å bygge seg opp. Norge har gjort begge deler: kalket mens avtalene fikk tid til å virke." },
    { grad: 5, sp: "«Isen på Grønland er et arkiv.» Forklar hva forskerne kan lese der, hvordan de vet hvilket år et lag er fra, og hva som kan gjøre avlesningen usikker.", svar: "De kan lese hvor sur snøen var, og dermed store vulkanutbrudd og forurensning. (De kan også finne støv og luftbobler fra gammel tid.) Årene finner de ved å telle lag, fordi sommer- og vintersnø er forskjellig, og ved å kontrollere mot utbrudd som har kjent dato, som Laki i 1783. Usikkerheten kommer av at lagene presses tynnere og flyter ut nedover, at vind kan blåse bort snø, at smeltevann kan flytte stoffer, og at noen kan telle feil. Flere kjerner fra ulike steder gjør svaret sikrere." }
  ] },

  { navn: "Karbon kan nesten alt", ferd: ["nf9-organisk"], antall: [1, 1, 2, 1, 1], inn: [
    `Søndag morgen skal de videre. Før det tar Hedda alt ut av pulken sin, banker av snøen og pakker på nytt. Hun legger merke til noe rart: Nesten alt hun løfter på, er laget av det samme grunnstoffet.`,
    { f: pulkkarbon(), t: "Mat, brensel, pulk og trekk. Alt er karbonforbindelser." },
    `Kjemien til karbonforbindelsene heter **organisk kjemi**. Det finnes mange millioner slike stoffer, flere enn av alle andre til sammen. Hvorfor akkurat karbon?

Karbon har fire elektroner ytterst og mangler fire. Derfor lager det nesten alltid **fire bindinger**. Og det binder seg villig til andre karbonatomer. Slik kan det bygge kjeder, greiner og ringer, nesten uten grense. Det finnes ikke noe annet atom som gjør det like godt.

### Alkaner: de enkleste kjedene

Stoffer med bare karbon og hydrogen heter **hydrokarboner**. Er alle bindingene enkle, heter de **alkaner**, og navnet slutter på *-an*. Forstavelsen teller karbonatomene: met 1, et 2, prop 3, but 4, pent 5, heks 6, hept 7.`,
    { f: F.strek("propan", { type: "full", navn: true }), t: "Propan har tre karbonatomer. Tell strekene rundt hvert av dem: alltid fire." },
    { eks: "Alkaner har formelen CₙH₂ₙ₊₂. Finn formelen for heptan, og forklar hvor tallet 2 på slutten kommer fra.", los: ["Hept betyr 7 karbonatomer.", "Hydrogen: $2\\cdot 7+2=16$. Formelen er **C₇H₁₆**, den samme som vi brukte i likningen.", "Hvert karbonatom i kjeden har to hydrogenatomer, ett opp og ett ned. I tillegg får de to endene ett hver. Det er de to ekstra."] },
    `### Hvorfor gassboksen ble hjemme

På vanlige teltturer bruker mange en boks med gass, en blanding av butan og propan. Hvorfor drar de med seg flasker med flytende brensel i stedet?

Jo lengre kjede, jo flere steder kan to molekyler dra i hverandre. Da trengs det mer varme for å skille dem, og **kokepunktet** blir høyere. Butan koker ved −1 °C. I et telt med −25 °C blir butanet bare liggende som væske i bunnen av boksen, og flammen dør. Propan ville virket, men krever tykke, tunge flasker. Heptan er flytende hele tiden, og en liten pumpe på flaska presser det fram.`,
    { f: kokepunkt(), t: "Kokepunktet til de sju minste alkanene. Under linja koker de lett i kulda. Over den er de væsker." },
    `### Fra havbunn til brenselsflaske

Heptanet kommer fra **olje**. For mange millioner år siden sank døde alger og andre småorganismer til bunns i havet, der det var lite oksygen. De ble dekket av leire og sand. Trykk og varme gjorde dem om til en blanding av hundrevis av hydrokarboner.

I et **raffineri** varmes oljen opp til det meste blir damp. Dampen stiger i et høyt tårn som er kaldere jo lenger opp du kommer. Hvert stoff blir væske igjen i den høyden der temperaturen passer med kokepunktet, og kan tappes ut der. Det heter **fraksjonert destillasjon**.`,
    { f: taarn(), t: "Korte kjeder når toppen. Lange kjeder blir væske lenger ned. C står for karbonatomer." },
    `### Ett atom fra eller til

Bytt ut en liten del av molekylet, og du har et helt annet stoff. Slike deler kalles **funksjonelle grupper**.`,
    { tab: [["Gruppe", "Endelse", "Eksempel", "Finnes i"], ["C=C", "-en", "eten, C₂H₄", "umoden frukt, plast"], ["OH", "-ol", "etanol, C₂H₅OH", "sprit"], ["COOH", "-syre", "etansyre, CH₃COOH", "eddik"]], t: "Tre stoffer med to karbonatomer hver, og svært ulike egenskaper." },
    { feil: "«Alkohol er alkohol. Litt hjemmebrent er vel ikke verre enn annet.»", rett: "Metanol, CH₃OH, ligner på etanol både i lukt og smak, men kroppen gjør den om til et stoff som ødelegger synsnerven. Smuglersprit med metanol tok flere liv i Norge i 2002–2004. Den som får tåkesyn, magesmerter eller pusteproblemer etter å ha drukket noe av ukjent opphav, må til lege med en gang. Ring 113. Det finnes behandling, og den virker best tidlig." },
    `### Kjemper

Små molekyler kan kobles til kjeder på mange tusen ledd. Leddet heter **monomer**, og kjeden heter **polymer**. I eten sitter det to bindinger mellom karbonatomene. Åpnes den ene, får hvert atom en ledig hånd å gripe naboen med. Slik blir eten til **polyeten**, som pulken er støpt av.

Bindingene i kjeden er like sterke som i et alkan, og få organismer har enzymer som kan kutte dem. Det er grunnen til at en plastpose holder så lenge, både i pulken og i havet.

Naturen lager også polymerer. Stivelse og cellulose er kjeder av sukker, proteiner er kjeder av aminosyrer.

### Karbon på tallerkenen

Maten i pulken er **karbohydrater**, **fett** og **proteiner**, alle bygd på karbon. Karbohydrater og proteiner gir rundt 17 kJ per gram. Fett gir 37, over dobbelt så mye. Forklaringen er den samme som for sprit og heptan: Fett har lange kjeder med karbon og hydrogen og lite oksygen fra før, så det er mer igjen å brenne.

For den som drar maten etter seg, er det avgjørende. Nansen og de fem andre hadde fått med seg pemmikan, tørket kjøtt, som skulle vært blandet med fett. Det var det ikke. De spiste nok til å bli mette og var likevel ikke fornøyde. Nansen skrev at de fikk en sult etter fett som den som ikke har kjent det selv, neppe kan forestille seg. Sverdrup spurte en dag om det gikk an å spise støvelsmurningen.`,
    { gjor: "**Du trenger:** 2 dl melk, 2 ss eddik (7 %), kasserolle, sil, kjøkkenpapir og en form til småkaker. **Gjør det sammen med en voksen.**\n\n1. Varm melka til den damper, men ikke koker. Ta den av plata.\n2. Rør inn eddiken. Etter et halvt minutt samler det seg hvite klumper.\n3. Hell blandingen gjennom silen, og press vannet ut med papir.\n4. Kna massen, trykk den i formen, og la den tørke i minst to døgn.\n\n**Forklar:** Klumpene er proteinet *kasein*, en naturlig polymer. Syra gjør at kjedene slipper vannet og fester seg i hverandre. På begynnelsen av 1900-tallet ble det laget knapper og smykker av dette stoffet.\n\n**Sikkerhet:** Pass på den varme kasserollen. Ikke spis det.", navn: "Forsøk: Plast av melk" }
  ], oppg: [
    { grad: 1, sp: "Hvilke av stoffene er hydrokarboner?\n\na) C₃H₈\n\nb) CO₂\n\nc) C₂H₅OH\n\nd) C₂H₄", svar: "a og d. De inneholder bare karbon og hydrogen. b mangler hydrogen, og c har oksygen." },
    { grad: 2, sp: "Oktan er et alkan med åtte karbonatomer.\n\na) Hva er formelen?\n\nb) Kokepunktet til heptan er 98 °C. Hva kan du si om kokepunktet til oktan uten å slå det opp?", svar: "a) $2\\cdot 8+2=18$, altså C₈H₁₈. b) Kjeden er lengre, så kokepunktet må være høyere enn 98 °C. Mønsteret i figuren tyder på rundt 125 °C. (Det er 126 °C.)" },
    { grad: 3, sp: "Hvorfor har etanol så mye høyere kokepunkt (78 °C) enn etan (−89 °C)? De har like mange karbonatomer. Bruk at OH-gruppen i etanol trekker på OH-grupper i andre molekyler.", svar: "OH-gruppene i nabomolekylene trekker på hverandre, så kreftene mellom etanolmolekylene er mye sterkere enn mellom etanmolekylene. Det trengs mer energi for å skille dem, og kokepunktet blir høyere. Det er ikke bindingene inne i molekylene som er forskjellige i styrke." },
    { grad: 3, sp: "Dagens mat for én person veier 1,1 kg: 400 g fett, 520 g karbohydrat og 120 g protein. Resten er vann og fiber. Hvor mye energi er det i maten? Hvor mye ville den samme energien veid hvis alt var karbohydrat?", svar: "Fett: 400 · 37 = 14 800 kJ. Karbohydrat: 520 · 17 = 8840 kJ. Protein: 120 · 17 = 2040 kJ. Til sammen 25 680 kJ, omtrent 26 MJ. Bare karbohydrat: 25 680 : 17 ≈ 1510 g, altså over 1,5 kg om dagen i stedet for 1,1." },
    { grad: 4, sp: "Alkanene med 5 til 7 karbonatomer brukes til å løse opp fett og olje. Vann gjør det dårlig. Hva forteller det om hvordan man bør vaske vekk tjære fra hendene, og hvorfor er det lurere å bruke matolje enn bensin?", svar: "Tjære består av hydrokarboner og løser seg i stoffer som ligner på den selv, altså olje. Bensin ville virket, men dampen er helseskadelig og brannfarlig, og den tørker ut huden. Matolje består av lange kjeder av karbon og hydrogen, løser tjæra like godt og er ufarlig på huden. Etterpå kan såpe ta med seg oljen." },
    { grad: 5, sp: "«Vi burde slutte med alt som er laget av olje.» Drøft utsagnet. Ta med minst tre slags produkter, og skill mellom det som *brennes*, og det som *brukes om igjen*.", svar: "For eksempel: Drivstoff brennes én gang og blir til karbondioksid. Der finnes det ofte andre løsninger, som strøm. Plast i medisinsk utstyr, rør og isolasjon brukes lenge, kan spare energi og er vanskelig å erstatte. Engangsplast ligger et sted imellom: Den slipper ikke ut mye karbon før den brennes, men blir til søppel som ikke brytes ned. Et godt svar skiller mellom bruk som er nødvendig og bruk som er vane, og nevner at karbonet også kan hentes fra planter eller gjenvunnet plast." }
  ] },

  { navn: "Test deg selv", km: "KM13861 KM13862", inn: [
    `Nå er bindinger, flammer, pH og karbonkjeder blandet. Spør deg selv hver gang: Handler det om hva stoffet *er* bygd av, eller om hva som *skjer* med det?`,
    { tab: [["Ser du …", "Da er det trolig …"], ["et stoff + O₂ → CO₂ + H₂O", "fullstendig forbrenning"], ["CO eller sot blant produktene", "ufullstendig forbrenning"], ["H⁺ + OH⁻ → H₂O", "nøytralisering"], ["metall og ikke-metall i formelen", "ionebinding, et salt"], ["bare ikke-metaller i formelen", "kovalent binding"], ["bare C og H i formelen", "et hydrokarbon"]], t: "Kjennetegn på reaksjoner og stoffer." },
    { eks: "Kalkstein, CaCO₃, brukes mot sur nedbør. Likningen er CaCO₃ + H₂SO₄ → CaSO₄ + H₂O + CO₂. Hva slags reaksjon er det, og er den balansert?", navn: "Mønstersvar: lese en likning du ikke har sett før", los: ["**Slaget:** Svovelsyre er en syre. Det blir dannet vann og et salt, kalsiumsulfat. Det er en nøytralisering, og kalksteinen virker som en base.", "**Atomene til venstre:** 1 Ca, 1 C, 1 S, 2 H og $3+4=7$ O.", "**Atomene til høyre:** 1 Ca, 1 S, 2 H, 1 C og $4+1+2=7$ O. Den er balansert.", "**Det spesielle:** Det dannes også karbondioksid. Kalkstein bruser altså når den møter syre, og det er slik geologer kjenner den igjen."] },
    `### Én hendelse, fire språk

Kjemi blir lettere når du merker hvilket språk du snakker. Ta Heddas brenner. Du kan beskrive den på fire måter, og alle er sanne:

- **Det du ser:** en blå flamme, og snø som synker sammen i kasserollen.
- **Partiklene:** Molekyler av heptan og oksygen støter sammen. Atomene slipper taket i hverandre og finner nye partnere.
- **Symbolene:** C₇H₁₆ + 11 O₂ → 7 CO₂ + 8 H₂O.
- **Tallene:** 100 gram heptan, 352 gram oksygen og omtrent 4500 kJ varme.

Prøv det samme på salt i vann. Du ser at kornene blir borte. Partiklene er ioner som slipper gitteret og svømmer hver for seg. Symbolene er NaCl → Na⁺ + Cl⁻. Og tallet er 36: Så mange gram får plass i 100 gram vann ved 20 °C.

En oppgave gir deg ofte ett av språkene og spør på et annet. «Forklar hvorfor flammen blir gul» begynner med det du ser, og svaret ligger hos partiklene. «Hvor mye karbondioksid blir det?» begynner med symbolene og ender i tallene. Står du fast, skriver du de fire punktene på en lapp og fyller ut dem du kan. Som regel er det da bare ett som mangler. Det gjelder også når du leser om kjemi andre steder. En avis som skriver om «giftig røyk», har gitt deg det første språket. Spør etter de tre andre: Hvilke stoffer er det, hva reagerte de med, og hvor mye var det?`,
    { les: "Basens bok", av: "Florø, lørdag 9. mai", tekst: "Vinden løyer i natt, sier varselet.\n\nBrensel: Amir har veid flaskene. 8,0 liter. Fra nå av smelter de bare, de koker ikke. Vannet blir lunkent, og kaffen blir vond. Da holder det med 0,5 liter om dagen.\n\nDe har 372 kilometer igjen. Jeg får ikke sove før jeg har regnet på det." },
    `Hvorfor sparer det brensel å la være å koke? Du har regnet på det selv: 376 kJ mot 794 kJ for hver kilo snø. De halverer likevel ikke forbruket. Brenneren må fortsatt varmes opp hver gang, og maten trenger noe som er varmere enn lunkent.

### Prognose 2: Er det nok brensel?

Du har tre tall: 8,0 liter på flaskene, 0,5 liter om dagen og 372 kilometer igjen. Resten må du anta. Hvor langt går de om dagen? Hvor mange stormdager er det plass til? Husk de fire leddene: data, modell, svar med intervall, forbehold. Og ta med hva du ville rådet dem til.

Så legger du lappen i boka. Den neste morgenen skjer det noe som gjør at brenselet ikke lenger er det første Grete tenker på.`
  ], oppg: [
    { grad: 1, sp: "Koble hvert stoff til riktig beskrivelse: natriumhydroksid, metan, magnesiumoksid, etansyre.\n\na) et salt\n\nb) en base\n\nc) et hydrokarbon\n\nd) en organisk syre", svar: "a) magnesiumoksid, b) natriumhydroksid, c) metan, d) etansyre" },
    { grad: 2, sp: "32 g svovel brenner i 32 g oksygen. Hvor mye svoveldioksid blir det, og hvilken lov bruker du?", svar: "64 g. Massen er bevart: 32 + 32 = 64." },
    { grad: 3, sp: "Magesaft har pH rundt 1,5. En tablett mot halsbrann inneholder kalsiumkarbonat. Forklar hva tabletten gjør, og hvorfor noen raper etterpå.", svar: "Kalsiumkarbonat virker som en base og nøytraliserer litt av saltsyra i magen, så pH stiger. I reaksjonen dannes det karbondioksid, og gassen kommer opp som rap." },
    { grad: 3, sp: "Finn to feil i teksten: «Natrium og klor deler et elektronpar. Derfor består bordsalt av små molekyler, og det smelter ved 801 °C.» Skriv den riktig.", svar: "Natrium og klor deler ikke, natrium *gir* et elektron til klor. Og salt består ikke av molekyler, men av et gitter med ioner. Riktig: «Natrium gir et elektron til klor. Derfor består bordsalt av et gitter med ioner som trekker sterkt på hverandre, og det smelter først ved 801 °C.»" },
    { grad: 4, sp: "Skriv prognose 2 med fire ledd: Er det nok brensel?", svar: "For eksempel: Data: 8,0 L, 0,5 L per dag, 372 km. Modell: De går rundt 26 km om dagen, for pulkene er lettere, men isen stiger ennå. Svar: 372 : 26 ≈ 14,3, altså 15 dager. Det koster 7,5 L, og 0,5 L blir til overs. Brenselet rekker i 16 dager. Forbehold: Det er plass til én dag storm. Blir det to, mangler de brensel på slutten. Råd: Spar litt hver dag fra nå av, bruk sola til å smelte snø på en svart pose, og ta vare på brenselet til dagene der de ligger stille." },
    { grad: 5, sp: "Du får tre umerkede flasker med klare væsker: saltvann, sukkervann og fortynnet eddik. Planlegg hvordan du finner ut hva som er hva uten å lukte eller smake. Skriv hva du gjør, hva du venter å se, og hvordan stoffenes oppbygning forklarer resultatene.", svar: "For eksempel: Mål pH med indikator. Eddiken er sur, fordi eddiksyre gir fra seg hydrogenioner. De to andre er omtrent nøytrale. Mål så motstanden i de to som er igjen. Saltvannet leder strøm fordi det har frie ioner. Sukkervannet leder nesten ikke, fordi sukkermolekylene er hele og uten ladning. En annen måte er å dampe inn litt av hver: Salt blir igjen som harde krystaller, sukker blir seigt og brunt." }
  ] }
  ],
  samf: trebind(),
  sam: ["Atomer binder seg for å få fullt ytterskall. Elektroner kan flyttes (ionebinding), deles (kovalent binding) eller være frie (metallbinding).", "Bindingen bestemmer egenskapene: smeltepunkt, om stoffet leder strøm, og om det sprekker eller bøyes.", "Fullstendig forbrenning av hydrokarboner gir karbondioksid og vann. Massen er bevart.", "For lite oksygen gir karbonmonoksid, som er giftig. Alle ut, og ring 113 hvis noen er sløve.", "Syrer gir fra seg H⁺. Lav pH er surt, og hvert trinn er en tidobling.", "Syre + base gir salt + vann.", "Karbon lager fire bindinger og kan danne kjeder, ringer og polymerer.", "Lengre kjeder har høyere kokepunkt."]
}
]];
}
