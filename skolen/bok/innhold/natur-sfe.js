/* Naturfag SF, kapittel 5: Bindinger og karbon. Januar til 1. mai 2026: sola kommer tilbake, men ropet gjør det ikke.
   Kilder: CO₂ på Zeppelin 1990–2024 (MOSJ/NILU), Global Carbon Budget 2025 (2015–2024), Kings Bay-ulykken 5.11.1962 (St.meld. nr. 86 1962–63), luftskipet «Norge» (19 000 m³ hydrogen, fra Ny-Ålesund 11.5.1926),
   Armstrong: «Poor Common Salt», Nature 1.10.1927. Kokepunkter og elektronegativitet: vanlige tabellverdier. */
{
const { S, BLA, ROD, GRONN, GUL, GRA, ORANSJE, IS, ISBLA, KULL, LILLA, JORD, NATT, MORK, P, C, E, R, G, TX, strek, pil, fig, inn, seri, terning, flytkort, diagram, soylediagram, mistenkt, risikotavle, aar } = BOKER["natur-sf"].v;
const kjokken = () => { const t = terning(5), kr = (x, f, n) => R(x, 168, 66, 84, "#eef4f7", 8, 2.2) + P(`M${x + 4} ${204 + n}Q${x + 33} ${192 + n} ${x + 62} ${203 + n}V244Q${x + 62} 249 ${x + 56} 249H${x + 10}Q${x + 4} 249 ${x + 4} 244Z`, f, 1.4, "#8d9aa6") + R(x + 6, 154, 54, 16, "#9b6a43", 3, 2) + R(x + 14, 214, 38, 18, "#fbf6e8", 2, 1.2) + TX(x + 33, 228, "?", { s: 16 });
  let u = `<defs><clipPath id="sfk"><rect width="640" height="330" rx="6"/></clipPath></defs><g clip-path="url(#sfk)">` + R(0, 0, 640, 330, "#e6d3b1", 0, 0) + seri(17, i => strek(`M${i * 40} 0v252`, "#d5bd94", 2)) + R(38, 24, 190, 112, "#0f1d38", 4, 5, "#fbf7ee") + `<clipPath id="sfv"><rect x="41" y="27" width="184" height="106"/></clipPath><g clip-path="url(#sfv)">` + seri(26, () => C(44 + t() * 178, 28 + t() * 66, .7 + t(), "#e8eefb", 0)) + P("M38 118L80 88L104 100L140 76L170 104L196 90L230 112V140H38Z", "#2b3c5c", 0) + R(38, 118, 190, 20, "#a9bbd3", 0, 0) + C(196, 48, 9, "#fdf4d6", 0) + "</g>" + strek("M133 24v112", "#fbf7ee", 4);
  u += R(268, 40, 340, 10, "#8a5b38", 2, 1.6) + [["#b9502f", 282], ["#3f7a63", 326], ["#d7a53a", 370], ["#41627f", 414]].map(([f, x]) => R(x, 10, 34, 30, f, 4, 1.8)).join("") + strek("M560 50v18", S, 3) + P("M524 68H596L588 112Q560 122 532 112Z", "#c97b45", 2.2) + strek("M480 50v22", S, 3) + C(480, 92, 20, "#7d8791", 2.2);
  u += R(0, 252, 640, 78, "#9b6a43", 0, 2.4) + strek("M0 262H640", "#b98659", 4) + kr(76, "#ffffff", 0) + kr(168, "#f7f3ea", 8) + kr(260, "#ffffff", 14) + kr(352, "#fdfbf2", 4);
  u += P("M470 252L478 214L506 196L544 204L566 226L570 252Z", "#23262e", 2.4) + P("M478 214L510 222L544 204L506 196Z", "#454b58", 1.4) + P("M510 222L516 252H470L478 214Z", "#14161c", 1);
  return fig(640, 330, u + "</g>", "En kjøkkenbenk i mørketida. Fire like krukker med hvitt pulver og spørsmålstegn på merkelappene, og en svart klump kull ved siden av. Ute er det måne og stjerner", 640); };
const enskala = () => { const X = v => 40 + v / 3.3 * 560, m = [[0, "Cl–Cl"], [.4, "C–H"], [1.2, "O–H"], [1.8, "H–F"], [2.3, "Na–Cl"], [3.1, "Na–F"]]; return fig(640, 176, `<defs><linearGradient id="sfen">${[["0", "#cfe0f0"], [".15", "#cfe0f0"], [".5", "#f2dfb0"], ["1", "#e9a08b"]].map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join("")}</linearGradient></defs><rect x="40" y="56" width="580" height="44" rx="4" fill="url(#sfen)" stroke="${S}" stroke-width="2"/>` + m.map(([v, n]) => strek(`M${rd(X(v))} 50v56`, S, 2.4) + TX(X(v), 126, tall(v), { s: 17, v: 500 }) + TX(X(v), 40, n, { s: 18 })).join("") + TX(40, 160, "deles likt", { s: 18, a: "start", f: BLA }) + TX(330, 160, "deles skjevt (polar)", { s: 18, f: "#96701a" }) + TX(620, 160, "flyttes (ioner)", { s: 18, a: "end", f: ROD }), "Skala for forskjellen i elektronegativitet. Klor og klor 0, karbon og hydrogen 0,4, oksygen og hydrogen 1,2, hydrogen og fluor 1,8, natrium og klor 2,3, natrium og fluor 3,1. Fra lik deling til overføring", 620); };
const slag = () => { const pl = (x, y) => C(x, y, 15, "#f3b9a6", 1.8) + TX(x, y + 7, "+", { s: 20 }), mi = (x, y) => C(x, y, 15, "#a9c9e8", 1.8) + TX(x, y + 6, "−", { s: 20 }), rad = (x, y, s, f) => seri(5, i => f(i + s)(x + i * 32, y)), sk = i => i % 2 ? mi : pl;
  const e = (x, y) => C(x, y, 4, "#2f6fb0", 0), m = () => pl, hav = (x, dx) => seri(5, i => e(x + 16 + i * 32 + (i % 2) * 4, 247 + (i % 3) * 2) + e(x + (i + (i % 2) * .5) * 32 + 10, 285 - (i % 2) * 3)) + e(x + dx + 80, 209) + e(x + dx + 24, 207) + e(x + 40, 324) + e(x + 114, 322) + e(x - 20, 272) + e(x + 150, 292);
  return fig(640, 372, TX(4, 20, "Salt", { s: 20, a: "start" }) + rad(60, 60, 0, sk) + rad(60, 92, 1, sk) + rad(60, 124, 0, sk) + pil(20, 60, 40, 60, S, 4) + pil(246, 92, 300, 92, S, 3) + rad(362, 40, 0, sk) + rad(330, 92, 1, sk) + rad(330, 124, 0, sk) + TX(522, 46, "like ladninger\nved siden av\nhverandre:\nkrystallen\nsprekker", { s: 18, a: "start", v: 500 }) + strek("M310 66H506", ROD, 2.4, 'stroke-dasharray="7 6"')
  + TX(4, 200, "Metall", { s: 20, a: "start" }) + rad(60, 228, 0, m) + rad(60, 266, 0, m) + rad(60, 304, 0, m) + hav(60, 0) + pil(20, 228, 40, 228, S, 4) + pil(246, 266, 300, 266, S, 3) + rad(362, 228, 0, m) + rad(330, 266, 0, m) + rad(330, 304, 0, m) + hav(330, 32) + TX(522, 236, "elektronene\nflyter med:\nmetallet\nbøyer seg", { s: 18, a: "start", v: 500 }) + e(60, 352) + TX(74, 358, "fritt elektron", { s: 18, a: "start", v: 500 }), "Øverst et saltgitter der det øverste laget blir skjøvet ett hakk. Like ladninger havner ved siden av hverandre, og krystallen sprekker. Nederst et metall der laget skyves på samme måte. De frie elektronene flyter med, og metallet holder sammen", 640); };
const hydro = () => { const X = i => 130 + i * 130, Y = v => 270 - (v + 100) / 220 * 230, l = [["H₂O", 100, ROD], ["H₂S", -60, BLA], ["H₂Se", -41, BLA], ["H₂Te", -2, BLA]]; return fig(600, 320, [-80, -40, 0, 40, 80].map(v => strek(`M70 ${rd(Y(v))}H570`, "#d3d8de", 1.2) + TX(62, Y(v) + 6, String(v).replace("-", "−"), { s: 17, a: "end", v: 500 })).join("") + TX(8, 16, "kokepunkt (°C)", { s: 18, a: "start" }) + strek(l.slice(1).map((q, i) => (i ? "L" : "M") + rd(X(i + 1)) + " " + rd(Y(q[1]))).join(""), BLA, 2.6) + strek(`M${X(0)} ${rd(Y(-80))}L${X(1)} ${rd(Y(-60))}`, GRA, 2.6, 'stroke-dasharray="7 6"') + C(X(0), Y(-80), 6, "#fff", 2, GRA) + TX(X(0), Y(-80) + 25, "ventet", { s: 17, v: 500, f: GRA }) + pil(X(0), Y(-68) - 14, X(0), Y(88), GRA, 2) + l.map(([n, v, f], i) => C(X(i), Y(v), 7, f, 1.6) + TX(X(i) + 14, Y(v) + (i ? 24 : 6), String(v).replace("-", "−"), { s: 18, a: "start", f }) + TX(X(i), 306, n, { s: 19 })).join(""), "Kokepunkt for vann 100, H2S minus 60, H2Se minus 41 og H2Te minus 2 grader. De tre siste ligger på en stigende linje. Ut fra den skulle vann kokt ved omtrent minus 80", 560); };
const alkankok = () => diagram({ x: [0, 8, 1], y: [-200, 150, 50], xn: "antall karbonatomer i kjeden", yn: "kokepunkt (°C)", b: 560, h: 330, serier: [{ p: [[1, -161.5], [2, -88.6], [3, -42.1], [4, -.5], [5, 36.1], [6, 68.7], [7, 98.4], [8, 125.7]], f: BLA }, { p: [[0, -14], [8, -14]], f: ROD, punkt: false, stiplet: true, navn: "ute i kveld: −14 °C", sted: [6.2, -36] }], alt: "Kokepunkt for alkanene med ett til åtte karbonatomer: metan minus 161, etan minus 89, propan minus 42, butan minus 0,5, pentan 36, heksan 69, heptan 98 og oktan 126 grader. En stiplet linje viser minus 14 grader, mellom propan og butan" });
const budsjett = () => { const p = (d, f, w) => strek(d, f, w, 'opacity=".9"').replace('stroke-linecap="round"', 'stroke-linecap="butt"'), k = 6; return fig(640, 300, R(4, 8, 632, 66, "#dbe8f5", 10, 2) + TX(320, 36, "lufta", { s: 20 }) + TX(320, 60, "+5,6 hvert år", { s: 19, f: ROD }) + R(4, 230, 296, 62, "#e2ddd2", 8, 2) + TX(152, 256, "fossilt karbon", { s: 18 }) + TX(152, 279, "og avskoging", { s: 18, v: 500 }) + R(336, 230, 142, 62, "#dcead4", 8, 2) + TX(407, 268, "land", { s: 20 }) + R(494, 230, 142, 62, "#bcd8ea", 8, 2) + TX(565, 268, "hav", { s: 20 })
  + [[96, 9.8, "#6e6a66", 1, "9,8"], [240, 1.4, "#a9853f", 1, "1,4"], [407, 2.4, "#4f8a56", 0, "2,4"], [565, 3.2, "#3a7fb0", 0, "3,2"]].map(([x, v, f, opp, n]) => { const w = v * k; return P(opp ? `M${x - w / 2} 228V${116 + 0}H${x - w / 2 - 9}L${x} 80L${x + w / 2 + 9} 116H${x + w / 2}V228Z` : `M${x - w / 2} 76V192H${x - w / 2 - 9}L${x} 228L${x + w / 2 + 9} 192H${x + w / 2}V76Z`, f, 0) + TX(x + w / 2 + 14, 160, n, { s: 20, a: "start" }); }).join(""), "Karbonbudsjettet i milliarder tonn karbon per år. Opp i lufta: 9,8 fra fossilt karbon og 1,4 fra avskoging. Ned: 2,4 til land og 3,2 til havet. Igjen i lufta: 5,6", 600); };
const zeppelin = () => diagram({ x: [1990, 2025, 5], y: [340, 440, 20], xt: aar, xn: "", yn: "CO₂ (ppm)", b: 560, h: 300, serier: [{ p: [355.2, 356.1, 360.9, 357.8, 359.1, 361.3, 362.3, 363.2, 365.5, 370.9, 372, 370.9, 374.7, 378, 378.9, 380.5, 383.1, 384.1, 386.4, 387, 390.3, 392.5, 394.8, 397.3, 399.6, 401.2, 404.4, 408, 409.3, 411.9, 414.2, 417.4, 419.6, 421.5, 424.7].map((v, i) => [1990 + i, v]), f: ROD }], alt: "Årsgjennomsnittet av karbondioksid ved Zeppelin-observatoriet, fra 355,2 ppm i 1990 til 424,7 ppm i 2024" });
const kullbit = () => { const t = terning(21), tre = (x, h, s) => R(x - 5 * s, 118 - h, 10 * s, h, "#6b4a2f", 2, 1.4) + [0, 1, 2, 3].map(i => P(`M${x} ${118 - h - 26 * s + i * 14 * s}L${x - (13 + i * 6) * s} ${118 - h + i * 17 * s}H${x + (13 + i * 6) * s}Z`, i % 2 ? "#3f7a4a" : "#4d8c57", 1.2)).join("");
  const pa = (x, n, i) => `<g transform="translate(${x} 0)">` + R(0, 26, 200, 164, "#fff", 6, 2) + i + R(0, 26, 200, 164, "none", 6, 2) + TX(100, 16, n, { s: 17 }) + "</g>";
  return fig(640, 196, pa(0, "60 mill. år siden", R(1, 27, 198, 92, "#cfe3ee", 0, 0) + R(1, 118, 198, 71, "#6f8f86", 0, 0) + tre(36, 34, 1) + tre(84, 42, 1.1) + tre(134, 30, .9) + tre(168, 40, .95) + seri(9, i => strek(`M${10 + i * 21} 118v${8 + (i % 3) * 5}`, "#4a5f4a", 2)) + TX(100, 160, "varm sumpskog", { s: 17, f: "#fff" }))
  + pa(220, "begravd", ["#d8c7a5", "#c4ab84", "#a88d68", "#24262d", "#8c7558", "#75614a"].map((f, i) => R(1, 27 + [0, 28, 56, 86, 106, 136][i], 198, [28, 28, 30, 20, 30, 26][i], f, 0, 0)).join("") + TX(100, 128, "kull", { s: 17, f: "#fff" }) + pil(100, 34, 100, 78, S, 3) + TX(112, 58, "trykk", { s: 17, a: "start" }))
  + pa(440, "1916–1962", R(1, 27, 198, 92, "#dfe5ea", 0, 0) + R(1, 118, 198, 71, "#8f8a80", 0, 0) + R(40, 82, 66, 36, "#7c3530", 0, 1.6) + P("M34 82L73 60L112 82Z", "#4a4a50", 1.6) + R(120, 50, 16, 68, "#a5796a", 0, 1.6) + seri(7, i => C(130 + i * 9 + t() * 5, 46 - i * 1.6 + t() * 6, 7 + i, "#9a9ca2", 0, S, 'opacity=".75"')) + TX(100, 160, "CO₂ til lufta", { s: 17, f: "#fff" })), "Tre bilder. For 60 millioner år siden: en varm sumpskog på Svalbard. Så begravd under lag av sand og leire, som presser plantene sammen til kull. Fra 1916 til 1962: kullet brennes og blir til karbondioksid", 640); };
const karbonformer = () => { const a = (x, y, r = 6, f = "#3a3f4a") => C(x, y, r, f, 1.2, "#14161c"), kant = (x1, y1, x2, y2, w = 2.4, f = "#6c7482") => strek(`M${rd(x1)} ${rd(y1)}L${rd(x2)} ${rd(y2)}`, f, w);
  const dia = () => { const pr = (x, y, z) => [32 + x * 50 + y * 22, 212 - z * 50 - y * 15], fcc = [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]]; const l = []; for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) for (const [u, v, w] of fcc) { l.push([2 * i + u, 2 * j + v, 2 * k + w]); l.push([2 * i + u + .5, 2 * j + v + .5, 2 * k + w + .5]); } const v = l.filter(q => q.every(c => c <= 2.01)); let s = ""; v.forEach((p, i) => v.forEach((q, j) => { if (j > i && Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) - .866) < .01) { const m = pr(...p), n = pr(...q); s += kant(...m, ...n); } })); return s + v.filter(p => v.some(q => Math.abs(Math.hypot(p[0] - q[0], p[1] - q[1], p[2] - q[2]) - .866) < .01)).map(p => { const m = pr(...p); return a(m[0], m[1], 5.6); }).join(""); };
  const lag = (cx, cy) => { const pt = [], s = 19; for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) { const x0 = c * s * 1.732 + (r % 2) * s * .866, y0 = r * s * 1.5; for (let k = 0; k < 6; k++) { const an = Math.PI / 180 * (60 * k - 90); pt.push([[x0 + s * Math.cos(an), y0 + s * Math.sin(an)], [x0 + s * Math.cos(an + Math.PI / 3), y0 + s * Math.sin(an + Math.PI / 3)]]); } } const T = ([x, y]) => [cx + x * .92 - y * .7 + 10, cy + y * .42], u = {}; let q = ""; pt.forEach(([m, n]) => { q += kant(...T(m), ...T(n), 2); u[m.map(z => Math.round(z)).join()] = T(m); }); return q + Object.values(u).map(p => a(p[0], p[1], 4.2)).join(""); };
  return fig(640, 250, TX(105, 20, "diamant", { s: 19 }) + dia() + TX(330, 20, "grafitt", { s: 19 }) + lag(290, 62) + lag(290, 122) + lag(290, 182) + [286, 330, 374].map(x => strek(`M${x} 100v20M${x} 160v20`, GRA, 1.6, 'stroke-dasharray="3 5"')).join("") + TX(545, 20, "grafen", { s: 19 }) + lag(508, 122) + TX(105, 244, "fire naboer hver", { s: 17, v: 500 }) + TX(330, 244, "løse lag", { s: 17, v: 500 }) + TX(545, 244, "ett enkelt lag", { s: 17, v: 500 }), "Tre former av rent karbon. I diamant er hvert atom bundet til fire andre i alle retninger. I grafitt ligger atomene i lag av sekskanter som bare henger løst sammen. Grafen er ett slikt lag alene", 620); };
BOKER["natur-sf"].mer = [...(BOKER["natur-sf"].mer || []), () => [

/* ==================== 5 BINDINGER OG KARBON ==================== */
{ navn: "Bindinger og karbon", f: kjokken(),
  laer: ["forklare hvordan atomer holder sammen, med elektronene ytterst", "bruke bindingene til å forutsi hva et stoff tåler, løses i og leder", "kjenne igjen og navngi alkaner, alkener, alkoholer, syrer og estere", "følge karbon mellom luft, liv, hav og stein", "gjennomføre og risikovurdere en undersøkelse av ukjente stoffer"],
  inn: [
    `I januar er det ikke lys ute, men det er lys på kjøkkenet. Oppvaskmaskinen har kokt merkelappene av fire krukker. Kasper har altså fire hvite pulver som ser like ut, tretti mennesker som skal ha middag, og et problem.

«Vi kan jo smake», sier Tormod.

«Nei», sier Noor. Hun har jobbet lenge nok i laboratorier til at det kommer før hun har tenkt. Man smaker ikke på ukjente stoffer. Ikke litt heller. Ikke på et kjøkken.

«Hvordan skal vi da finne ut hva som er salt?»

«Ved å tenke på hva som holder det sammen.»`
  ],
  del: [
  { navn: "Det som holder atomene sammen", ferd: ["nfs-bindinger"], antall: [2, 2, 2, 2, 2], inn: [
    `Atomer reagerer med elektronene sine, og nesten bare med de ytterste. Hvor mange det er, leser du av i periodesystemet: Gruppe 1 har ett, gruppe 2 har to, og gruppe 13 til 18 har tre til åtte. Trekk fra 10 på de siste, så har du tallet.

Atomer med åtte elektroner ytterst reagerer nesten ikke med noe. Det gjelder edelgassene, som neon og argon. (Helium har to, og det er fullt der.) De andre kan få det samme på tre måter: gi fra seg, ta imot eller dele. De tre måtene gir tre slags bindinger, og nesten alt du kan ta på, holdes sammen av en av dem.

### Ionebinding: ett elektron flytter`,
    { rad: [{ f: F.atom("Na", { anim: false, b: 200 }), t: "Natrium: 2, 8, 1. Ett for mye." }, { f: F.atom("Cl", { anim: false, b: 200 }), t: "Klor: 2, 8, 7. Ett for lite." }] },
    `Natrium gir det ytterste elektronet til klor. Da har natrium ett proton mer enn elektroner og blir **Na⁺**. Klor har ett elektron for mye og blir **Cl⁻**, et *kloridion*. Motsatte ladninger trekker på hverandre, og det er bindingen.

Men et ion trekker på *alle* motsatte ladninger rundt seg, ikke bare på den det fikk elektronet av. Derfor stiller ionene seg opp i et **ionegitter**, der hver Na⁺ har seks Cl⁻ som nærmeste naboer, og omvendt.`,
    { f: F.bilde("saltgitter", { navn: true, anim: false }), t: "Det finnes ingen NaCl-molekyler i salt. Formelen sier bare at det er like mange av hver." },
    { visste: "Da William Lawrence Bragg brukte røntgenstråler til å vise at salt er et rutemønster av ioner, var det ikke alle som likte det. Kjemikeren Henry Armstrong skrev i tidsskriftet *Nature* i 1927 at kjemi verken er sjakk eller geometri, uansett hva røntgenfysikk måtte være. Overskriften på innlegget var «Stakkars vanlig salt». Saltet sto på Braggs side.", navn: "Stakkars salt" },
    { eks: "Hva er formelen for kalsiumklorid, som strøs på støvete veier?", los: ["Kalsium står i gruppe 2 og gir fra seg to elektroner: Ca²⁺.", "Klor står i gruppe 17 og tar imot ett: Cl⁻.", "Til sammen må ladningen bli null. Det trengs to Cl⁻ for hver Ca²⁺.", "Formel: $\\text{CaCl}_2$. **Sjekk:** $2 - 2 \\cdot 1 = 0$."] },
    `### Kovalent binding: elektroner deles

To ikke-metaller vil begge ha flere elektroner. Løsningen er å dele. Et *felles elektronpar* er én binding og tegnes som en strek.`,
    { rad: [{ f: F.lewis("hydrogen", { navn: true, prikker: false }), t: "ett felles par" }, { f: F.lewis("vann", { navn: true }), t: "to felles par" }, { f: F.lewis("karbondioksid", { navn: true }), t: "to dobbelt­bindinger" }, { f: F.lewis("nitrogen", { navn: true }), t: "en trippel­binding" }] },
    `Tell til åtte, så vet du hvor mange bindinger et atom vil lage: Karbon har fire elektroner og trenger fire til, altså fire bindinger. Nitrogen lager tre, oksygen to og hydrogen én.

Trippelbindingen i N₂ er svært sterk. Derfor kan du puste inn 78 % nitrogen hele livet uten at det reagerer med noe i deg.

### Når delingen er urettferdig

**Elektronegativitet** (EN) sier hvor sterkt et atom trekker på elektronene i bindingen. Fluor trekker hardest, så oksygen.`,
    { f: F.tabell([["H", "C", "N", "O", "F", "Na", "Mg", "Cl"], ["2,2", "2,6", "3,0", "3,4", "4,0", "0,9", "1,3", "3,2"]]), t: "Elektronegativitet for noen grunnstoffer." },
    { f: enskala(), t: "Forskjellen i EN bestemmer hvor elektronene er. Overgangen er glidende." },
    `I vann er forskjellen 1,2. Oksygenet drar elektronene til seg og blir litt negativt (δ−), og hydrogenene blir litt positive (δ+). Molekylet er bøyd, så det får en negativ og en positiv side. Vann er et **polart** stoff, og det forklarer det meste av hvordan det oppfører seg.

I CO₂ trekker oksygenet nesten like hardt. Men molekylet er rett, og de to trekkene peker hver sin vei og opphever hverandre. CO₂ er **upolart**. For å avgjøre om et molekyl er polart, må du altså vite to ting: om *bindingene* er polare, og hvilken *form* molekylet har.`,
    { f: F.bilde("polaritet", { navn: true, anim: false }), t: "Pilene viser hvor elektronene trekkes." },
    `### Metallbinding: alle deler med alle

Metallatomer har få elektroner ytterst og holder dårlig på dem. I en bit metall slipper alle taket. Igjen er positive ioner i et felles hav av **frie elektroner**, og det er havet som limer dem sammen.`,
    { f: F.bilde("metallbinding", { navn: true, anim: false }), t: "Elektronene hører ikke til noe bestemt atom." },
    { regel: "**Metall + ikke-metall:** elektroner flytter → ionebinding.\n\n**Ikke-metall + ikke-metall:** elektroner deles → kovalent binding.\n\n**Metall + metall:** elektroner flyter fritt → metallbinding.", navn: "Se i periodesystemet" },
    { feil: "«Atomer *vil* ha åtte elektroner.»", rett: "Atomer vil ingenting. Når ioner samles i et gitter eller to atomer deler et par, avgis det energi, og partiklene får det tryggere. Åtteregelen er en huskeregel for når det skjer. Den har unntak: Bor klarer seg ofte med seks, og svovel kan ha tolv." },
    `Reglene er modeller, og modeller har en kant. HF har en forskjell på 1,8, som er på grensen, men er en gass av molekyler. Aluminiumklorid er metall og ikke-metall, men smelter ved under 200 °C, og det gjør ikke ordentlige salter. Når regelen og målingen er uenige, er det målingen som har rett.`
  ], oppg: [
    { grad: 1, sp: "Hvilken binding holder stoffet sammen?\na) kobber\nb) magnesiumoksid, MgO\nc) metan, CH₄\nd) klorgass, Cl₂", svar: "a) metallbinding  b) ionebinding  c) kovalent  d) kovalent" },
    { grad: 1, sp: "Magnesium står i gruppe 2 og oksygen i gruppe 16. Hvilke ioner lager de?", svar: "Mg²⁺ og O²⁻" },
    { grad: 2, sp: "Skriv formelen for disse stoffene:\na) natriumfluorid (i tannkrem)\nb) magnesiumklorid (smaker bittert i sjøvann)\nc) aluminiumoksid", svar: "a) NaF  b) MgCl₂  c) Al₂O₃, fordi $2 \\cdot 3 = 3 \\cdot 2$" },
    { grad: 2, sp: "Tegn ammoniakk, NH₃, med streker for bindingene. Hvor mange felles elektronpar er det, og hvor mange elektroner har nitrogen igjen for seg selv?", svar: "Tre felles par. Nitrogen har fem elektroner ytterst og bruker tre av dem. Da er det to igjen, ett ledig par.", f: F.lewis("ammoniakk") },
    { grad: 3, sp: "Bruk tabellen over elektronegativitet. Sett bindingene fra minst til mest polar: O–H, C–H, N–H, C–O, H–F.", svar: "C–H (0,4), N–H og C–O (begge 0,8), O–H (1,2), H–F (1,8)." },
    { grad: 3, sp: "Tetraklormetan, CCl₄, har fire like bindinger som peker mot hvert sitt hjørne i en pyramide. Triklormetan, CHCl₃, har en H i stedet for en av Cl-ene. Hvilket av dem er polart? Forklar.", svar: "CHCl₃. I CCl₄ er alle fire trekkene like store og fordelt jevnt i alle retninger, så de opphever hverandre. Når en av dem byttes ut med H, blir det ubalanse, og siden med klor blir litt negativ." },
    { grad: 4, sp: "Et ukjent grunnstoff X lager et salt med formelen XCl₂ og et oksid med formelen XO. Hvilken gruppe hører X hjemme i? Hvilken formel ventet du for saltet med nitrogen (N³⁻)?", svar: "Begge formlene krever X²⁺, altså gruppe 2. Med N³⁻ må ladningene gå opp i 6: tre X²⁺ og to N³⁻, altså X₃N₂." },
    { grad: 5, sp: "En lærebok skriver: «Er forskjellen i EN over 1,8, er bindingen ionisk. Er den under, er den kovalent.» Skriv om setningen så den blir riktigere, og gi ett eksempel som viser hvorfor det trengs.", svar: "For eksempel: «Jo større forskjellen er, desto mer ligner bindingen på en ionebinding. Rundt 1,8 er det vanlig å skifte navn, men overgangen er glidende, og du må sjekke egenskapene.»\nHF har 1,8 og er en gass av molekyler ved romtemperatur, og AlCl₃ er metall og ikke-metall, men smelter som et molekylstoff. Et skarpt tall gir inntrykk av at naturen gjør et hopp der den ikke gjør det." }
  ] },

  { navn: "Fra binding til egenskap", ferd: ["nfs-egenskaper"], antall: [1, 2, 1, 1, 1], inn: [
    `En kjemiker som får høre hva partiklene i et stoff er, og hva som holder dem sammen, kan si ganske mye om stoffet uten å ha sett det. Det er det Noor vil prøve på Kaspers krukker.

### Hvorfor salt sprekker og en spiker bøyer seg`,
    { f: slag(), t: "Samme dytt, to ulike resultater." },
    `I et **salt** sitter hvert ion fast, omgitt av motsatte ladninger. Kreftene er sterke i alle retninger, så det skal mye varme til for å rive det løs: Bordsalt smelter ved 801 °C. Slår du på det, flytter lagene seg et hakk, like ladninger havner ved siden av hverandre, og krystallen går i to. Fast salt leder ikke strøm, for ingen ladning kan flytte seg. Smelter du det, eller løser det i vann, blir ionene frie, og da leder det.

I et **metall** gjør det ingenting at lagene glir. Havet av elektroner følger med. Derfor kan metaller bøyes, valses og trekkes til tråd. De samme frie elektronene leder både strøm og varme.

### Det svake mellom det sterke

Sukker, vann, fett og luft er laget av **molekyler**. Her må du holde styr på to ting på en gang. Bindingene *inne i* molekylet er sterke. Kreftene *mellom* molekylene er svake. Når vann koker, er det bare de svake som ryker. Dampen er fortsatt H₂O.`,
    { feil: "«Når vann koker, deler det seg i hydrogen og oksygen.»", rett: "Boblene er vanndamp, hele molekyler. Skulle bindingene i molekylene ryke, måtte du over 2000 °C." },
    { tab: [["Kraft mellom molekyler", "Hvor finnes den?", "Styrke"], ["svake krefter (van der Waals)", "overalt, sterkere jo større molekylet er", "svak"], ["mellom polare molekyler", "der molekylet har en + og en − side", "litt sterkere"], ["hydrogenbinding", "der H sitter på N, O eller F", "sterkest av de tre"]] },
    `**Hydrogenbindingen** fortjener en graf. Oksygen har tre slektninger under seg i periodesystemet, og alle danner molekyler med to hydrogenatomer. Kokepunktet synker jo mindre molekylet er. Følger du linjen, skulle vann ha kokt ved omtrent −80 °C.`,
    { f: hydro(), t: "Avviket på 180 grader skyldes hydrogenbindinger. Uten dem fantes ikke flytende vann på jorda." },
    `Hydrogenbindinger er også grunnen til at **is flyter**. I is sitter hvert molekyl fast i et mønster med fire naboer og tomrom i midten. Når isen smelter, faller molekylene inn i hulrommene, og vannet blir tettere enn isen. Var det omvendt, ville Kongsfjorden frosset fra bunnen.`,
    { f: F.bilde("hydrogenbinding", { navn: true, anim: false }), t: "Is tar omtrent 9 % større plass enn vannet den ble laget av." },
    `### Likt løser likt

Vannmolekyler kan snu den negative siden mot Na⁺ og den positive mot Cl⁻, og dra ionene ut av gitteret ett for ett. Slik løses salt. Sukker har mange OH-grupper og lager hydrogenbindinger med vannet, så det løses også. Olje er upolar. Den har ingenting å tilby vannet, og vannmolekylene holder seg til hverandre. **Såpe** har en ladd ende og en upolar hale, og kan holde i begge på en gang.`,
    { tab: [["Stoffet består av", "Smelter", "Leder strøm?", "Ved et slag"], ["**ioner** (salt)", "ved høy temperatur", "bare smeltet eller løst", "sprekker"], ["**metallatomer** (kobber)", "oftest ved høy temperatur", "ja, alltid", "bøyes"], ["**molekyler** (sukker, vann)", "ved lav temperatur", "nei", "smuldrer"], ["**atomgitter** (diamant, kvarts)", "ved svært høy temperatur", "nei, men grafitt gjør det", "er hardt, men kan sprekke"]], t: "I et atomgitter er alle atomene bundet kovalent til hverandre, som ett kjempemolekyl." },
    `### Undersøkelsen: fire hvite pulver

Kasper husker hva han kjøpte: salt (NaCl), sukker (C₁₂H₂₂O₁₁), natron (NaHCO₃) og maisstivelse, som er kjemper av glukoseenheter på rad. Han husker bare ikke hvilken krukke som er hva. Noor setter opp det hun *venter*, før noen åpner et lokk:`,
    { tab: [["Prøve", "Salt", "Sukker", "Natron", "Stivelse"], ["Løses i kaldt vann?", "ja", "ja", "ja, litt tregere", "nei, blakt"], ["Leder løsningen strøm?", "ja (ioner)", "nei (molekyler)", "ja (ioner)", "nei"], ["Drypp eddik", "ingenting", "ingenting", "bruser (CO₂)", "ingenting"], ["Dråpe jod", "gul", "gul", "gul", "blåsvart"]], t: "Forutsigelsene. Hver krukke får sitt eget mønster av svar." },
    { f: risikotavle([[1, 0, "sprut av\neddik"], [2, 0, "søl på\nbenken"], [1, 1, "jod på hud\nog klær"], [0, 2, "noen spiser\nprøvene"], [0, 1, "kortsluttet\nbatteri"]]), t: "Risikotavla for undersøkelsen, før tiltak." },
    { tab: [["Fare", "Tiltak"], ["sprut i øynene", "briller, og bare noen få dråper"], ["jod farger og irriterer", "hansker, ferdig fortynnet løsning"], ["noen smaker", "prøvene står på laboratoriet, ikke på kjøkkenet, og merkes A til D"], ["kortslutning", "9 V-batteri, ledningene holdes fra hverandre, noen sekunder om gangen"], ["klorgass av strøm i saltvann", "bare korte målinger, og lufting"], ["avfall", "salt, sukker, natron og stivelse i vasken med mye vann, jodprøvene i merket beholder"]] },
    `De gjør prøvene to ganger, og andre gang vet ikke Eirin hvilken prøve hun får. A bruser. B blir blåsvart. C leder strøm og bruser ikke. D gjør ingenting i det hele tatt, og er sukker.

Resultatet stemte med det de ventet. Det sterke ved undersøkelsen er likevel ikke det, men at *mønsteret* er ulikt for alle fire. Hadde de bare målt strøm, kunne de ikke skilt salt fra natron. Svakheten er at den hviler på Kaspers hukommelse. Var et av pulverne noe han hadde glemt, kunne det ha gitt samme mønster som et av de fire.`,
    { gjor: "**Hva løser fargen?** Dette kan du gjøre hjemme. Du trenger paprikapulver, blåbær eller rødkål, matolje, vann og fire små glass.\n\n1. **Hypotese:** Fargen i paprika (karotenoider) er lange, upolare molekyler. Fargen i blåbær har mange OH-grupper. Skriv hva du venter i olje og i vann.\n2. Ha en halv teskje paprika i to glass og fem knuste bær i to. Hell vann i det ene og olje i det andre av hvert par.\n3. Rør like lenge, la stå i ti minutter, og se på fargen i *væsken*, ikke i bunnfallet.\n4. Hell til slutt vannet og oljen sammen. Hva skjer med fargene?\n\n**Risiko:** Begge fargene setter seg i klær. Bruk forkle.\n**Avfall:** Olje skal ikke i vasken. Tørk den opp med papir, og kast det i restavfallet eller matavfallet.", navn: "Gjør selv" }
  ], oppg: [
    { grad: 1, sp: "Hvilken type stoff er det: salt, metall eller molekyler?\na) smelter ved 660 °C, kan bøyes og leder strøm\nb) smelter ved 146 °C og leder ikke strøm, heller ikke løst i vann\nc) smelter ved 770 °C, knuses av et hammerslag og leder strøm bare når det er løst", svar: "a) metall (aluminium)  b) molekyler (glukose)  c) salt (kaliumklorid)" },
    { grad: 2, sp: "Forklar hvorfor kokekar er av metall, mens håndtakene ofte er av plast eller tre.", svar: "De frie elektronene i metallet leder varme raskt fra plata til maten. Plast og tre er store molekyler uten frie elektroner, og leder varme dårlig, så du ikke brenner deg." },
    { grad: 3, sp: "Etanol, C₂H₅OH, koker ved 78 °C. Propan, C₃H₈, har nesten samme masse og koker ved −42 °C. Forklar forskjellen på 120 grader.", svar: "Etanol har en OH-gruppe og lager hydrogenbindinger mellom molekylene. Propan er upolart og har bare de svake kreftene. Det trengs mye mer energi for å skille etanolmolekylene." },
    { grad: 4, sp: "Undersøkelsen med krukkene hadde fire forsøk. Kan du klare deg med færre og fortsatt skille alle fire pulverne? Finn det minste antallet, og vis at det holder.", svar: "To holder: løselighet skiller stivelse fra de andre, men salt, sukker og natron må fortsatt skilles, og det krever både strøm og eddik. Med *strøm* og *eddik* får salt (ja, nei), natron (ja, ja), mens sukker og stivelse begge får (nei, nei). De skilles av å *se* om det løses, og det ser man uansett når man lager løsningen til strømprøven. To forsøk med tre observasjoner er altså nok. Jod er en ekstra kontroll, og den er verdt å ta med." },
    { grad: 5, sp: "Planlegg en undersøkelse som svarer på: Hvor mye salt må det være i vannet for at det ikke skal fryse i en vanlig fryser (−18 °C)? Ta med hypotese, variabler, framgangsmåte, risikovurdering, avfall og en tegning av hvordan grafen kan bli.", svar: "Eksempel på et godt svar:\n**Hypotese:** Jo mer salt, desto lavere frysepunkt. Tabeller sier at en løsning med 21 % salt fryser ved −18 °C. Det er omtrent 27 g salt til 100 g vann. **Uavhengig variabel:** gram salt per 100 g vann (0, 5, 10, 15, 20, 25, 30). **Avhengig:** fast, sørpe eller flytende etter 24 timer, eller temperaturen da de første krystallene kom. **Holdes likt:** mengde vann, beger, plass i fryseren, tid.\n**Gjenta** med to beger av hver.\n**Risiko:** glass kan sprekke når vann fryser, så bruk plastbeger og fyll dem halvfulle. Ta ikke på dypfryst metall med våte fingre. Merk begrene så ingen drikker. **Avfall:** saltvann i vasken.\n**Graf:** salt bortover, frysepunkt nedover fra 0, en linje som faller jevnt og litt brattere til slutt.\nUsikkerhet: Temperaturen i fryseren svinger, og hyllene er ulike." }
  ] },
  { navn: "Karbon kan bygge", ferd: ["nfs-organisk"], antall: [2, 2, 2, 2, 2], inn: [
    `Lørdag 24. januar skal Eirin og Noor koke kaffe ute i minus 14. Eirin har en gassbrenner hjemmefra med en boks merket *butan*. Hun skrur på, tenner, og får ingenting. Ikke et pust. Noor tar fram sin egen boks, merket *propan*. Den går med en gang.

«Tre karbonatomer», sier Noor. «Ikke fire.»

### Fire hender

Karbon har fire elektroner ytterst og lager alltid **fire bindinger**. Det kan binde seg til hydrogen, oksygen, nitrogen og, det viktigste, til seg selv. Da blir det kjeder, greiner og ringer. Det finnes flere titalls millioner kjente **organiske** forbindelser. Alle andre stoffer til sammen er bare en brøkdel.

De enkleste er **hydrokarbonene**, som bare har karbon og hydrogen. Har de bare enkeltbindinger, heter de **alkaner**.`,
    { tab: [["Navn", "Formel", "Kokepunkt", "Hvor?"], ["metan", "CH₄", "−162 °C", "naturgass, kumager, gruver"], ["etan", "C₂H₆", "−89 °C", "naturgass"], ["propan", "C₃H₈", "−42 °C", "gassflaska til grillen"], ["butan", "C₄H₁₀", "−0,5 °C", "lightere"], ["pentan", "C₅H₁₂", "36 °C", "løsemiddel"], ["heksan", "C₆H₁₄", "69 °C", "løsemiddel"], ["oktan", "C₈H₁₈", "126 °C", "bensin"]] },
    { regel: "**Alkaner:** $\\text{C}_n\\text{H}_{2n+2}$. Bare enkeltbindinger, *mettet*.\n\n**Alkener:** $\\text{C}_n\\text{H}_{2n}$ når det er én dobbeltbinding. *Umettet*.\n\nForstavelsen teller karbon: met, et, prop, but, pent, heks, hept, okt.", navn: "Navn og formler" },
    { f: alkankok(), t: "Lengre kjeder trekker sterkere på hverandre. Butan koker ved −0,5 °C, så i kveld er den en væske som blir i boksen." },
    `### Å tegne molekyler

En **strukturformel** viser hvert atom. En **strekformel** er kortversjonen: Hver ende og hver knekk er et karbonatom, og hydrogenene tenker du deg til.`,
    { rad: [{ f: F.strek("butan", { type: "full" }), t: "butan, alt tegnet" }, { f: F.strek("butan"), t: "butan som strekformel" }, { f: F.strek("metylpropan"), t: "metylpropan" }] },
    `Butan og metylpropan har den samme formelen, C₄H₁₀, men atomene er koblet ulikt. De er **isomerer**. Den runde formen til metylpropan gir mindre flate å trekke på, og den koker ved −12 °C. Hadde boksen til Eirin vært full av den, hadde det nesten gått.

### Alkener, og en plastpose

**Alkener** har en dobbeltbinding, C=C. Den kan åpne seg og ta imot nye atomer. Åpner mange seg samtidig, griper de tak i hverandre på rad og rekke. Småmolekylene kalles **monomerer**, og kjeden kalles en **polymer**. Av eten blir det polyeten, som bæreposer, flasker og isolasjonen rundt kabler er laget av. Kjeden kan ha hundre tusen karbonatomer.`,
    { rad: [{ f: F.strek("eten", { type: "full" }), t: "eten" }, { f: F.polymer("eten"), t: "polyeten" }] },
    `Polyeten er et langt alkan. Den har bare sterke, upolare bindinger som nesten ingenting i naturen har redskaper til å bryte. Det er derfor den er så nyttig, og derfor den ligger igjen på stranda.

### Den delen som reagerer

En **funksjonell gruppe** er en liten gruppe atomer som bestemmer hvordan resten av molekylet oppfører seg.`,
    { rad: [{ f: F.strek("etanol", { type: "full", gruppe: true }), t: "etanol, en alkohol" }, { f: F.strek("etansyre", { type: "full", gruppe: true }), t: "etansyre, en karboksylsyre" }, { f: F.strek("etyletanoat", { type: "full", gruppe: true }), t: "etyletanoat, en ester" }] },
    { tab: [["Stoffgruppe", "Kjennetegn", "Navnet slutter på", "Eksempel"], ["alkan", "bare C–C og C–H", "-an", "propan"], ["alken", "C=C", "-en", "eten"], ["alkohol", "−OH", "-ol", "etanol i sprit"], ["karboksylsyre", "−COOH", "-syre", "etansyre i eddik"], ["ester", "−COO−", "-yl …-oat", "duft av frukt, fett, polyester"]] },
    `**Alkoholer** har en OH-gruppe og lager hydrogenbindinger. Derfor blander etanol seg med vann, selv om den har en liten hale som ligner på et alkan. Jo lengre hale, desto dårligere går det. **Metanol** er den korteste. Den ser ut som etanol og lukter likt, men kroppen gjør den om til metansyre, som ødelegger synsnerven. Små mengder kan gjøre deg blind, og litt mer kan ta livet av deg. Mistanke om metanol er alltid 113, også før noen er blitt dårlig.

**Karboksylsyrer** gir fra seg H⁺ fra gruppa si, men bare delvis. Derfor er de svake syrer. Du finner dem i eddik, sitroner, sur melk og maurbitt.`,
    { f: F.bilde("forestring", { navn: true, anim: false }), t: "Syre og alkohol slår seg sammen, og vann blir til overs. Det kalles en *kondensasjon*." },
    { eks: "Propan-1-ol og etansyre reagerer. Hva heter esteren, og hva blir det mer av?", los: ["Alkoholen gir første ledd: prop*anol* blir *propyl*.", "Syra gir andre ledd: *etansyre* blir *etanoat*.", "Esteren heter propyletanoat. Den lukter pære.", "I tillegg dannes ett vannmolekyl. **Sjekk ved å telle:** $\\text{C}_3\\text{H}_8\\text{O} + \\text{C}_2\\text{H}_4\\text{O}_2 \\to \\text{C}_5\\text{H}_{10}\\text{O}_2 + \\text{H}_2\\text{O}$. Fem C, tolv H og tre O på hver side."] },
    `**Forsøket på skolen, sammen med læreren:** Noen dråper alkohol og etansyre varmes i et vannbad (aldri flamme, for dampen brenner) med et par dråper konsentrert svovelsyre, som bare læreren håndterer. Hell blandingen i et beger med vann og natron, så syrene nøytraliseres, og vift lukta mot deg. *Verneutstyr:* briller, hansker og avtrekk. *Avfall:* organisk avfall, ikke vasken.

### Å brenne det

Alle hydrokarboner blir til CO₂ og vann når de brenner med nok oksygen:

$$\\text{C}_3\\text{H}_8 + 5\\,\\text{O}_2 \\to 3\\,\\text{CO}_2 + 4\\,\\text{H}_2\\text{O}$$

Er det for lite oksygen, blir det også **karbonmonoksid**, CO. Den binder seg til hemoglobinet over 200 ganger sterkere enn oksygen gjør, og har verken lukt eller farge. Brenn aldri gass, kull eller parafin i telt, bil eller et tett rom. Hodepine og kvalme når ovnen er på, betyr *ut i frisk luft og ring 113*.`,
    { gjor: "**Bygg molekyler.** Du trenger tannpirkere og modelleire i tre farger (eller druer, blåbær og ostebiter). Karbon får fire pinner, oksygen to og hydrogen én.\n\n1. Bygg metan. Prøv å få de fire H-ene så langt fra hverandre som mulig. Da får du en pyramide og ikke et kryss.\n2. Bygg butan, og bygg den om til metylpropan uten å legge til noe.\n3. Bygg etanol. Finn *en annen* måte å koble de samme atomene på. (Den finnes, og heter metoksymetan.)\n4. Bygg etansyre og metanol. Fjern H₂O, og sett sammen resten til en ester.\n\nHva sier modellen feil om? Tenk på størrelsen på atomene, og på hva en pinne egentlig er.\n**Risiko:** Spisse pinner. Druer kan sette seg fast i halsen på små søsken.", navn: "Gjør selv" }
  ], oppg: [
    { grad: 1, sp: "Hva slags stoff er det: alkan, alken, alkohol, karboksylsyre eller ester?\na) heptan\nb) metansyre\nc) propen\nd) metylbutanoat\ne) butan-1-ol", svar: "a) alkan  b) karboksylsyre  c) alken  d) ester  e) alkohol" },
    { grad: 1, sp: "Skriv formelen for alkanet med 7 karbonatomer og alkenet med 3.", svar: "C₇H₁₆ (heptan) og C₃H₆ (propen)" },
    { grad: 2, sp: "Hvilke stoffer er dette?", f: F.strek("propan-1-ol", {}) + F.strek("propansyre", {}), svar: "Den første er propan-1-ol (tre karbon og en OH). Den andre er propansyre (tre karbon, der det siste er i COOH-gruppa)." },
    { grad: 2, sp: "Metan brenner med nok oksygen. Skriv og balanser reaksjonslikningen.", svar: "$\\text{CH}_4 + 2\\,\\text{O}_2 \\to \\text{CO}_2 + 2\\,\\text{H}_2\\text{O}$" },
    { grad: 3, sp: "Pentan, C₅H₁₂, har tre isomerer. Tegn dem som strekformler.", svar: "Rett kjede (pentan), kjede på fire med én grein (metylbutan), og ett karbon i midten med fire rundt seg (dimetylpropan). Får du flere, er to av dem den samme snudd rundt: Tell den lengste kjeden." },
    { grad: 3, sp: "Hvilken ester og hvilken alkohol–syre-kombinasjon?\na) etanol + butansyre gir en lukt av ananas. Hva heter esteren?\nb) Hva må du blande for å få metylpropanoat?", svar: "a) etylbutanoat  b) metanol og propansyre" },
    { grad: 4, sp: "Etanol blander seg med vann i alle forhold. Av heksan-1-ol, med seks karbonatomer, løses bare rundt 6 g i en liter. Forklar med krefter mellom molekyler. Hva venter du for butan-1-ol?", svar: "Begge har én OH-gruppe som lager hydrogenbindinger til vann. I etanol er den en stor del av molekylet. I heksan-1-ol må vannet i tillegg gjøre plass til en lang, upolar hale som ikke gir noe igjen for hydrogenbindingene den bryter.\nButan-1-ol bør ligge mellom: løselig, men ikke i alle forhold. (Det stemmer: rundt 80 g per liter.)" },
    { grad: 4, sp: "Vinterbensin inneholder mer butan enn sommerbensin. Foreslå hvorfor. Hva kunne gått galt om sommeren hvis den ble solgt da?", svar: "Bensinen må fordampe for å brenne i en kald motor, og det gjør korte molekyler lettest. Om vinteren trengs flere av dem. Om sommeren ville mye butan fordampe i tanken og på pumpa. Det gir tap, brannfare og forurensning." },
    { grad: 5, sp: "«Plast er et av de beste materialene vi har laget, og et av de verste.» Drøft påstanden med kjemien i polyeten. Foreslå to endringer, én i materialet og én i hvordan vi bruker det, og si hva hver av dem koster.", svar: "Det som gjør polyeten bra (sterke C–C-bindinger, upolar, vann og bakterier biter ikke på den), er det samme som gjør den til et problem når den havner i naturen.\nMateriale: bygge inn estergrupper i kjeden, slik at vann og enzymer kan klippe den. Pris: Den blir svakere, dårligere mot fukt, og mange slike plasttyper brytes bare ned i varme anlegg, ikke på stranda.\nBruk: færre engangsting, pant, eller én type plast per produkt så den kan smeltes om. Pris: tyngre emballasje, mer transport og vask, kanskje mer matsvinn.\nEt godt svar veier det ene mot det andre for ett bestemt produkt, for eksempel en agurk eller en sprøyte." },
    { grad: 5, sp: "Lag en gåte av typen «Hvilket stoff er jeg?» med fire hint, der det første passer på hundrevis av stoffer og det siste bare på ett. Skriv ned hvor mange av stoffene i kapitlet som er igjen etter hvert hint.", svar: "Et eksempel: «Jeg har bare enkeltbindinger. (Alkaner, alkoholer og litt til.) Jeg har en OH-gruppe. (Alkoholene.) Jeg blander meg helt med vann. (Metanol, etanol, propanol.) Kroppen gjør meg om til en syre som ødelegger synsnerven.» Svar: metanol.\nEt godt første hint er sant, men sier lite. Det er sånn lister over mistenkte også fungerer." }
  ] },

  { navn: "Karbon på vandring", ferd: ["nfs-karbon"], antall: [2, 1, 2, 2, 1], inn: [
    `Den svarte klumpen på benken til Kasper er kull. Den er fra Ny-Ålesund. Før stedet ble en forskningsstasjon, var det en gruveby, fra 1916 til 1962. For rundt 60 millioner år siden vokste det sumpskog her. Trærne tok karbon ut av lufta og bygde seg selv av det. Noen av dem falt i myra og ble begravd før de rakk å råtne.`,
    { f: kullbit(), t: "Karbonet var ute av kretsløpet i 60 millioner år. Det kom tilbake på en ettermiddag, i en ovn." },
    `Gruvene i Ny-Ålesund var farlige. Metan sivet ut av kullet og blandet seg med lufta. Mandag 5. november 1962 eksploderte det i gruva Esther, og 21 mennesker døde. Elleve av dem ligger der ennå. Gruva ble stengt for godt.

### Samme atom, nye steder

Et karbonatom brukes ikke opp. Det skifter plass mellom **uorganiske** stoffer, som CO₂ og kalkstein, og **organiske**, som sukker, fett og kull.`,
    { f: F.bilde("karbonkretslop", { navn: true, anim: false }), t: "Hvilke piler tar karbon ut av lufta, og hvilke slipper det inn?" },
    `Den viktigste døra inn i livet er **fotosyntesen**:

$$6\\,\\text{CO}_2 + 6\\,\\text{H}_2\\text{O} \\to \\text{C}_6\\text{H}_{12}\\text{O}_6 + 6\\,\\text{O}_2$$

Døra ut er **celleåndingen**, som er den samme likningen baklengs. Alle organismer gjør det, også plantene. Hver gang du puster ut, slipper du karbon som satt i en plante for ikke lenge siden, og det gir ikke mer CO₂ i lufta over tid. Det gjør kullet, fordi *det* har ligget utenfor regnskapet.`,
    { tab: [["Lager", "Milliarder tonn karbon"], ["havet", "ca. 38 000"], ["jord og permafrost", "ca. 3000"], ["lufta", "ca. 900"], ["levende planter", "ca. 450"]], t: "De store lagrene som er i bevegelse. Kalkstein og andre bergarter har tusenvis av ganger mer, men de går i sitt eget tempo." },
    { f: budsjett(), t: "Milliarder tonn karbon per år, gjennomsnitt 2015–2024 (Global Carbon Budget 2025)." },
    { eks: "Halvparten blir i lufta. Passer det med det Noor måler på Zeppelinfjellet?", navn: "Eksempel: to regnskap som skal møtes", los: ["Inn: $9{,}8 + 1{,}4 = 11{,}2$. Ut: $2{,}4 + 3{,}2 = 5{,}6$. Igjen i lufta: 5,6 milliarder tonn, akkurat halvparten.", "1 ppm CO₂ i hele atmosfæren tilsvarer 2,13 milliarder tonn karbon. Da skal lufta øke med $\\frac{5{,}6}{2{,}13} \\approx 2{,}6$ ppm i året.", "Zeppelin målte 401,2 ppm i 2015 og 424,7 i 2024: $\\frac{424{,}7 - 401{,}2}{9} \\approx 2{,}6$ ppm i året.", "**Betydning:** Den ene metoden teller utslipp i hele verden. Den andre suger inn luft på et fjell på Svalbard. De har ingenting med hverandre å gjøre, og de er enige."] },
    { f: zeppelin(), t: "CO₂ på Zeppelin-observatoriet, årsgjennomsnitt 1990–2024 (NILU/MOSJ)." },
    `### Hvordan vet vi at det er *vårt*?

Karbon-14 fra kapittel 3 avslører det. Alt levende har litt av det. Halveringstiden er 5730 år, så i kull på 60 millioner år er det *ingenting* igjen. Hvis økningen kom fra planter eller hav, ville lufta hatt omtrent like stor andel karbon-14 som før. I stedet blir den fortynnet av karbon uten. I tillegg synker mengden oksygen i lufta i takt med forbrenningen. Den er på 21 %, så du merker det ikke, men instrumentene gjør det.

### Uorganisk karbon

**Karbonater** er salter med ionet CO₃²⁻. Kalkstein, marmor, skjell og eggeskall er CaCO₃. Tilsetter du syre, får du CO₂. Det var det natronet røpet seg på:

$$\\text{NaHCO}_3 + \\text{CH}_3\\text{COOH} \\to$$
$$\\text{CH}_3\\text{COONa} + \\text{H}_2\\text{O} + \\text{CO}_2$$

Det samme bruker geologer til å kjenne igjen kalkstein, og bakere til å få kaken til å heve. Når kalkstein varmes til 900 °C for å lage sement, slippes også CO₂ ut. Det er en stor utslippskilde, uansett hvor grønn strømmen er.

Når havet tar opp CO₂, blir en del av det til karbonsyre, og vannet blir litt surere. Siden 1800-tallet har pH i overflaten sunket fra 8,2 til 8,1. Det høres lite ut, men pH er en logaritmisk skala. Det betyr rundt 30 % flere H⁺, og for dyr som bygger skall av kalk, blir det dyrere å bygge.

**Rent karbon** finnes i flere former. Atomene er like, og bindingene er ulike.`,
    { f: karbonformer(), t: "Diamant er det hardeste stoffet i naturen. Grafitt smitter av på papir, fordi lagene glir av." },
    `I grafitt bruker hvert atom bare tre av de fire elektronene til bindinger i laget. Det fjerde er fritt, og derfor leder grafitt strøm. Diamant har ingen fri og leder ikke.

### Hvorfor livet valgte karbon

Karbon lager fire sterke bindinger, bygger lange og varierte molekyler, og binder seg til H, O, N, S og P. Karbohydrater, fett, proteiner og DNA er alle bygd på det. Like viktig er det at avfallet er en *gass*. CO₂ kan slippes ut fra et menneske, blåse over et hav og bli tatt opp av en rug. Silisium står rett under karbon og har også fire hender, men oksidet er sand.`
  ], oppg: [
    { grad: 1, sp: "Organisk eller uorganisk?\na) CO₂\nb) glukose\nc) kalkstein\nd) olivenolje", svar: "a) uorganisk  b) organisk  c) uorganisk  d) organisk" },
    { grad: 1, sp: "Hvilke av disse tar CO₂ ut av lufta: fotosyntese, celleånding, forbrenning, opptak i havet?", svar: "Fotosyntese og opptak i havet." },
    { grad: 2, sp: "Et tre veier 800 kg tørt. Omtrent halvparten er karbon. Hvor kommer karbonet fra, og hvor mye CO₂ tok treet opp for å få det? (1 kg karbon tilsvarer 3,67 kg CO₂.)", svar: "Fra lufta, ikke fra jorda. $400 \\cdot 3{,}67 \\approx 1500$ kg CO₂." },
    { grad: 3, sp: "En liter bensin veier 0,75 kg, og 86 % av det er karbon. Vis at det blir over 2 kg CO₂. Hvor kommer den ekstra massen fra?", svar: "$0{,}75 \\cdot 0{,}86 \\approx 0{,}65$ kg karbon. $0{,}65 \\cdot 3{,}67 \\approx 2{,}4$ kg CO₂. Den ekstra massen er oksygen fra lufta: Hvert karbonatom (12 u) får med seg to oksygenatomer (32 u)." },
    { grad: 3, sp: "«Mennesker puster ut CO₂. Da er åtte milliarder mennesker et klimaproblem i seg selv.» Hva er feil i regnskapet?", svar: "Karbonet i pusten kommer fra maten, og maten tok det ut av lufta kort tid før. Det går i ring og legger ikke noe til. Det som øker mengden, er karbon fra lagre som ellers ikke ville kommet ut på millioner av år. (Å *dyrke og frakte* maten kan gi utslipp. Det er noe annet.)" },
    { grad: 4, sp: "Hvert år svinger CO₂ på den nordlige halvkule opp og ned med noen ppm, høyest om våren og lavest på sensommeren. Forklar svingningen. Hvorfor er den mindre på Sydpolen?", svar: "Om sommeren tar plantene på land opp mer CO₂ enn alt som råtner, slipper ut. Om vinteren er det omvendt. Toppen kommer når vinteren er over, og bunnen når veksten slutter.\nPå den sørlige halvkule er det mye mindre land med skog, og Sydpolen ligger langt fra det som finnes. Signalet nordfra blir dessuten blandet ut på veien." },
    { grad: 4, sp: "Havet har 40 ganger så mye karbon som lufta. Varmt vann holder dårligere på CO₂ enn kaldt. Hva slags tilbakekobling kan det gi, og hvorfor er den bekymringsfull selv om havet i dag *tar opp* karbon?", svar: "Oppvarming gjør at havet tar opp en mindre andel av utslippene. Da blir mer igjen i lufta, og det blir varmere: en forsterkende tilbakekobling. Siden lageret er så stort, betyr noen få prosent mye for lufta. I dag er opptaket størst fordi det er så mye mer CO₂ i lufta enn før, men andelen kan synke." },
    { grad: 5, sp: "Noor skal forklare karbonregnskapet for en skoleklasse på besøk, og har to minutter og ingen skjerm. Skriv det hun skal si. Det må ha med: at atomene ikke forsvinner, forskjellen på pust og kull, og ett tall.", svar: "Et eksempel: «Hold opp hånda. Halvparten av den, når vannet er borte, er karbon. Det var i en potet i forrige uke, og i lufta i fjor sommer. Når dere puster det ut, tar en ny potet det opp. Det går rundt. Denne biten (viser kull) var en skog for 60 millioner år siden. Den har ligget stille siden da. Brenner jeg den, får lufta karbon den ikke har hatt på 60 millioner år, og ingen potet har bedt om det. På fjellet der oppe måler jeg det. Da jeg ble født, var tallet rundt 360. Nå er det 425.»\nVurder svaret ditt: Er de tre tingene med? Kunne en sjuendeklassing gjenfortalt det?" }
  ] },
  { navn: "Test deg selv", km: "KM13880 KM13881 KM13877", inn: [
    `Oppgavene er blandet. Et godt første spørsmål til nesten alle er: *Hva er partiklene?* Ioner, metallatomer eller molekyler. Er det molekyler, er neste spørsmål: *Hva sitter ytterst på dem?* Med de to svarene kan du si noe fornuftig om stoffer du aldri har hørt om.`,
    { tab: [["Ser du …", "tenk på …"], ["metall og ikke-metall i formelen", "ioner, gitter, høyt smeltepunkt"], ["O–H eller N–H", "hydrogenbinding, høyt kokepunkt, løses i vann"], ["bare C og H", "upolart, løses i olje, brenner"], ["to stoffer med samme formel", "isomerer: tegn dem"], ["«-oat» til slutt", "ester: hvilken syre, hvilken alkohol?"], ["bobler med syre", "karbonat, og gassen er CO₂"], ["hvor kommer karbonet fra?", "nylig fra lufta, eller gammelt fra bakken?"]] },
    { feil: "Kokepunktet er høyt fordi bindingene i molekylet er sterke.", rett: "Bindingene *i* metan er svært sterke, og metan koker ved −162 °C. Det er kreftene *mellom* molekylene som bestemmer." },
    { feil: "CₙH₂ₙ₊₂ for butan: C₄H₈.", rett: "$2 \\cdot 4 + 2 = 10$, altså C₄H₁₀. C₄H₈ er et *alken*, buten. To hydrogenatomer for lite er en dobbeltbinding." },
    { eks: "Vitamin C (askorbinsyre) er et lite molekyl med fire OH-grupper. Vitamin A er en lang karbonkjede med én OH. Det ene kan du få for mye av, og det andre tisser du ut. Hvilket er hvilket?", navn: "Slik tenker du når du skal bruke struktur på noe nytt", los: ["**Partikler:** Begge er molekyler. Se hva som sitter ytterst.", "**Vitamin C:** Fire OH-grupper på seks karbon. Mange hydrogenbindinger til vann. Løses i vann.", "**Vitamin A:** En OH på tjue karbon. Nesten bare C–H. Løses i fett.", "**Følge:** Det som er løst i blod og urin, skylles ut. Det som er løst i fett, blir liggende. Vitamin C tisses ut. Vitamin A kan hope seg opp, for eksempel hvis du tar tran *og* tabletter hver dag.", "**Husk til neste kapittel:** Det gjelder ikke bare vitaminer."] },
    `### Loggen: 1. mai

*Tirsdag 17. februar 2026.* Sola er tilbake over horisonten, på papiret. Den er bak fjellene enda noen uker. Kasper serverer solboller. Ingen rop.

*Torsdag 16. april.* Fra i dag går den ikke ned. Midnattssol til siste uke i august. Et solpanel så stort som et frimerke burde ha mer enn nok. Ingen rop.

*Fredag 1. mai.* Eirin tar fram arket hun skrev i desember. *Hører vi ingenting innen 1. mai, er hypotesen feil.*

«Den *kan* ha vært dekket av snø», sier Tormod.

«Ja.»

«Kulda kan ha tatt batteriet.»

«Ja. Men det skrev jeg ikke i desember.»

Hun stryker det siste navnet på lista. Det er litt som å slukke lyset i et rom.`,
    mistenkt([["-Mikrobølge-ovnen", "samme frekvens", "ropte uten strøm"], ["-Feil i mottakeren", "ingen andre klaget", "to mottakere er enige"], ["-Folks telefoner", "bruker 2,4 GHz", "samme retning i 13 døgn"], ["-Sola", "flest rop når den står høyt", "digital pakke"], ["-Satellitt eller fly", "mange sender", "kommer fra bakken"], ["-Mobilmasta", "sender hele tida", "feil frekvens, står i ro"], ["-Skip og båter", "stranda", "gikk over land"], ["-Noen som går rundt", "rusletempo", "35 km/t uten vei"], ["-Biologenes merker", "dyr flytter seg", "401 MHz, på liste"], ["-Drone", "flyr", "batteriet varer kort"], ["-Ballong", "driver og har solceller", "gikk på tvers av vinden"], ["-Glemt måle-instrument", "sender små pakker", "våknet ikke med sola"]]),
    `«Tolv», sier Kasper og teller etter. «Og ingen av dem gjorde det.»

«En av dem gjorde det», sier Noor. «Eller en trettende. Noe ropte jo.»

Det er et viktig øyeblikk, og det ser ikke ut som et. Når alle mulighetene er strøket, er det bare to ting som kan være galt: Enten mangler det noen på lista, eller så er en av strekene satt for fort. Begge deler betyr å gå tilbake til noe man trodde man var ferdig med.

Eirin henger loggen fra i fjor på veggen, hele, fra første dag til siste. *27. mai. 11. september.* For første gang ser hun ikke på når på *dagen* det ropte. Hun ser på når på *året*.

«Den er ikke ødelagt», sier hun. «Den er ikke her.»`
  ], oppg: [
    { grad: 1, sp: "Ett ord eller én formel:\na) sterkt felles elektronpar mellom to ikke-metaller\nb) alkanet med to karbonatomer\nc) gassen som dannes når natron møter eddik\nd) kraften som gjør at vann koker ved 100 °C og ikke ved −80 °C", svar: "a) kovalent binding  b) etan, C₂H₆  c) CO₂  d) hydrogenbinding" },
    { grad: 2, sp: "Hvilket stoff har høyest kokepunkt i hvert par? Begrunn kort.\na) metan eller heksan\nb) propan eller etanol\nc) NaCl eller Cl₂", svar: "a) heksan, fordi molekylet er større\nb) etanol, fordi den har hydrogenbindinger\nc) NaCl, fordi ionegitteret holdes av sterke krefter i alle retninger" },
    { grad: 3, sp: "Isen på trappa er −6 °C. Kasper strør salt, og den smelter. Forklar med partikler hvorfor. Hvorfor virker det ikke ved −30 °C?", svar: "Det er alltid litt vann på isen. Ioner løses i det, kommer i veien og gjør det vanskeligere for vannmolekylene å finne plassen sin i isgitteret. Færre fester seg enn det som løsner, og isen smelter. Frysepunktet synker.\nEn mettet saltløsning fryser ved omtrent −21 °C. Er det kaldere enn det, er også saltløsningen fast." },
    { grad: 3, sp: "I 1926 fløy luftskipet «Norge» fra Ny-Ålesund over Nordpolen. Det var fylt med 19 000 m³ hydrogen. Forklar med bindinger og krefter hvorfor hydrogen er en gass, og med reaksjonslikning hvorfor ingen fikk røyke om bord.", svar: "H₂ er små, upolare molekyler. Kreftene mellom dem er så svake at stoffet er en gass helt ned til −253 °C. Bindingen inne i molekylet er sterk, men det har ikke noe å si for kokepunktet.\n$2\\,\\text{H}_2 + \\text{O}_2 \\to 2\\,\\text{H}_2\\text{O}$. Reaksjonen avgir mye energi, og en gnist er nok." },
    { grad: 4, sp: "En elev undersøker om et hvitt pulver er salt eller sukker ved å varme det. Pulveret blir brunt og lukter karamell. «Da er det sukker», skriver hun. Er det godt nok? Foreslå ett forsøk til, og skriv en risikovurdering med to farer og tiltak.", svar: "Karamell er et sterkt tegn på sukker, men det skiller ikke mellom vanlig sukker, glukose og andre sukkerarter. Salt er i hvert fall utelukket, for det endrer seg ikke før over 800 °C.\nEtt forsøk til: løs pulveret i vann og test om det leder strøm. Sukker gjør ikke det.\nFarer: Smeltet sukker er over 160 °C og klistrer seg til huden (liten mengde, tang, briller, lunkent vann i 20 minutter hvis noen brenner seg). Åpen flamme (hår i strikk, ingenting brennbart i nærheten). Avfall: avkjølt i restavfallet." },
    { grad: 4, sp: "Kalkverket sier: «Vi har byttet til ovner på vannkraft, så nå slipper vi ikke ut CO₂.» Skriv reaksjonen når kalkstein (CaCO₃) varmes og blir til CaO, og kommenter påstanden.", svar: "$\\text{CaCO}_3 \\to \\text{CaO} + \\text{CO}_2$. Utslippet fra *varmen* er borte, men steinen selv gir fra seg CO₂. For å bli kvitt den må den fanges og lagres." },
    { grad: 5, sp: "Tolv navn er strøket. Gå gjennom begrunnelsene i tabellen. Hvilken strek mener du er *svakest* begrunnet, og hva ville du undersøkt for å prøve den på nytt?", svar: "Flere svar er mulige. Det avgjørende er at du spør: Dekker begrunnelsen *alle* tilfellene, eller bare dem vi kjenner til?\nFor eksempel: «Mobilmasta har feil frekvens» er sterk, for det gjelder alle rop. «Batteriet varer kort» gjelder vanlige droner, men ikke alt som flyr. «På liste» sier noe om dem som *står* på lista, og ingenting om andre. «Glemt instrument» ble strøket fordi det ikke våknet, men det kan være ødelagt.\nEt godt svar foreslår en konkret ting å sjekke, og sier hva som skal til for å sette navnet tilbake." }
  ] }
  ],
  sam: ["**Ionebinding:** elektroner flytter. **Kovalent:** elektroner deles. **Metallbinding:** elektroner flyter fritt.", "Ulik elektronegativitet gir polare bindinger. Formen avgjør om *molekylet* er polart.", "Salter har høyt smeltepunkt, sprekker og leder strøm når de er løst. Metaller bøyes og leder alltid.", "Kokepunktet til molekyler bestemmes av kreftene *mellom* dem. Hydrogenbinding er sterkest.", "Likt løser likt.", "Karbon lager fire bindinger. Alkan, alken (C=C), alkohol (−OH), karboksylsyre (−COOH), ester (−COO−).", "Isomerer har samme formel og ulik oppbygning. Monomerer kobles til polymerer.", "Fotosyntese gjør uorganisk karbon organisk. Celleånding og forbrenning gjør det motsatte.", "Fossilt karbon har vært ute av kretsløpet. Omtrent halvparten av det vi slipper ut, blir i lufta."],
  samf: flytkort([["hva er\npartiklene?", "#dbe8f5"], ["hva holder\ndem sammen?", "#fdf0c8"], ["hva tåler og\nløser stoffet?", "#f6dccb"], ["hva kan det\nbrukes til?", "#dcead4"]], { alt: "Fire spørsmål i rekkefølge: Hva er partiklene? Hva holder dem sammen? Hva tåler og løser stoffet? Hva kan det brukes til?" })
}
]];
}
