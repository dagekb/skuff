/* Naturfag 6, kapittel 5 (Lampa som varmet hånda) og 6 (Elektronhjernen).
   Skilt nr. 130: «Glødelampe. Den beste lampa som kan lages.» M.F.: «Den blir jo varm!» Skilt nr. 141: «Snart kan en maskin svare på alt.» M.F.: «Hvem forteller den hva den skal gjøre?»
   Notat 5 om nummer 47: leder strøm, og en måling gir 91 % jern og 8 % nikkel. Notat 6: fuktigheten i montren stiger når golvet vaskes, og roboten finner blyantskrift lavt på en vegg: «Vaska her 1951–1983. M.F.» */
{
const { S, P, C, E, R, G, TX, strek, pil, fig, inn, seri, skilt, klump, NOTAT, diagram } = BOKER["natur-6"].v;
const pare = (x, y, s, lys) => G(x, y, s, (lys ? C(0, -30, 58, "#ffe58a", 0, S, 'opacity=".45"') : "") + C(0, -30, 30, lys ? "#fff0b0" : "#f3f6fb", 3) + P("M-14 -4C-12 6 -12 10 -11 14H11C12 10 12 6 14 -4Z", lys ? "#fff0b0" : "#f3f6fb", 3) + R(-13, 14, 26, 22, "#b9bcc8", 3, 2.6) + strek("M-6 14V-8L-13 -30L-6 -37L0 -28L6 -37L13 -30L6 -8V14", lys ? "#d2691e" : "#7d8492", 2.4));
const batteri = (x, y, b = 120) => R(x, y - 20, b, 40, "#2f3550", 6, 3) + R(x + b - 34, y - 20, 34, 40, "#f08a00", 6, 3) + R(x + b, y - 8, 9, 16, "#b9bcc8", 2, 2.6) + TX(x + 18, y + 8, "−", { s: 24, f: "#fff" }) + TX(x + b - 17, y + 8, "+", { s: 24, f: "#fff" });
// Testkretsen: et gap der tingene settes inn
const testkrets = () => fig(700, 290, strek("M150 250H60V90H150", "#2f3550", 6) + batteri(150, 250, 110) + batteri(284, 250, 110) + strek("M269 250H284", S, 5) + strek("M403 250H640V90H556", "#c0391f", 6) + pare(200, 90, .95, true) + strek("M150 90V118H187M213 118H262V90H296", "#2f3550", 6) + P("M296 78H330L338 90L330 102H296Z", "#aab2c0", 2.8) + P("M556 78H522L514 90L522 102H556Z", "#aab2c0", 2.8) + G(426, 92, .56, klump({ merke: false })) + strek("M338 90H348M504 90H514", S, 4) + TX(426, 176, "tingen vi tester", { s: 17 }) + TX(276, 212, "to batterier på 1,5 V", { s: 16 }) + TX(200, 26, "lampa lyser", { s: 17 }), "En krets med to batterier, en lampe og to klemmer. Mellom klemmene sitter nummer 47, og lampa lyser", 560);
// Fire symboler med navn
const symboler = () => fig(640, 112, [["batteri", "batteri"], ["paere", "lampe"], ["bryter", "bryter"], ["motor", "motor"]].map(([id, n], i) => R(6 + i * 159, 4, 150, 100, "#f6f8fd", 10, 2, "#b9c3dc") + inn(F.kretssymbol(id, { b: 110, apen: true }), 21 + i * 159, 0, 120, 80) + TX(81 + i * 159, 92, n, { s: 18 })).join(""), "Fire symboler: batteri, lampe, bryter og motor", 560);
// Elektromagneten
const elmagnet = () => { const vind = 16, x0 = 210; return fig(640, 250, R(150, 96, 330, 22, "#aab2c0", 4, 3) + R(136, 84, 18, 46, "#aab2c0", 4, 3) + P("M480 96L516 107L480 118Z", "#aab2c0", 3) + seri(vind, i => strek(`M${x0 + i * 14} 122C${x0 + i * 14 - 5} 134 ${x0 + i * 14 + 10} 134 ${x0 + i * 14 + 8} 122L${x0 + i * 14 + 3} 92C${x0 + i * 14 + 5} 80 ${x0 + i * 14 + 14} 80 ${x0 + i * 14 + 13} 92`, "#d2691e", 5)) + strek(`M${x0} 122V214H262`, "#d2691e", 5) + strek(`M${x0 + vind * 14} 92V74H610V214H391`, "#d2691e", 5) + batteri(262, 214, 120)
  + [[508, 130, 20], [522, 156, -14], [500, 172, 30]].map(([x, y, v]) => G(x, y, .62, strek("M-22 -10H18A10 10 0 0 1 18 12H-24A14 14 0 0 1 -24 -18H20", "#5b7d8f", 5), v + 70)).join("") + TX(150, 72, "jernspiker", { s: 17, a: "end" }) + strek("M130 78L146 88", S, 2) + TX(322, 64, "isolert kobbertråd", { s: 17 }) + strek("M322 70V80", S, 2) + TX(470, 176, "binders", { s: 17, a: "end" }), "En jernspiker med seksten vindinger kobbertråd koblet til et batteri. Tre binders henger fra spissen", 540); };
// Effekt: vannrette søyler
const APP = [["LED-pære", 8], ["bærbar PC", 50], ["TV", 100], ["støvsuger", 600], ["panelovn", 1000], ["hårføner", 1500], ["vannkoker", 2000], ["stekeovn", 2500]];
const effekt = () => fig(620, 300, APP.map(([n, w], i) => { const y = 6 + i * 36; return TX(118, y + 21, n, { s: 17.5, a: "end", v: 600 }) + R(128, y + 2, Math.max(3, w * .165), 27, w < 200 ? "#59b85a" : w < 800 ? "#ffd23f" : "#e8622e", 3, 2.2) + TX(138 + w * .165, y + 21, tall(w) + " W", { s: 17.5, a: "start" }); }).join(""), "Søyler som viser effekten: LED-pære 8 watt, bærbar PC 50, TV 100, støvsuger 600, panelovn 1000, hårføner 1500, vannkoker 2000 og stekeovn 2500 watt", 540);
// Strømmen i et hjem som en stripe
const hjemstripe = () => fig(620, 118, [[64, "#e8622e", "varme i rommene", "64 %"], [15, "#4a9ddb", "varmt vann", "15 %"], [21, "#ffd23f", "alt annet", "21 %"]].reduce((a, [p, f, t, q]) => ({ x: a.x + p * 6, u: a.u + R(a.x, 34, p * 6, 48, f, 0, 2.6) + TX(a.x + p * 3, 66, q, { s: 20 }) + TX(a.x + p * 3, p === 15 ? 106 : 24, t, { s: 17 }) }), { x: 10, u: "" }).u, "En stripe delt i tre: varme i rommene 64 prosent, varmt vann 15 prosent og alt annet 21 prosent", 560);

// Fra magasin til lampe
const kjede = () => { const X = i => 86 + i * 176, ring = (i, f, t, u) => C(X(i), 66, 54, f, 3) + TX(X(i), 146, t, { s: 18 }) + TX(X(i), 168, u, { s: 15.5, f: "#b3541e" }) + (i < 3 ? pil(X(i) + 60, 66, X(i) + 114, 66, "#f08a00", 6) : ""); return fig(700, 178, ring(0, "#e3f1fc", "magasinet", "stillingsenergi") + ring(1, "#e3f1fc", "turbinen", "bevegelsesenergi") + ring(2, "#e9e4fb", "generatoren", "elektrisk energi") + ring(3, "#fff3c4", "lampa", "lys og varme") + G(X(0), 66, 1, P("M-38 30L-38 -18C-24 -12 -8 -22 8 -16V30Z", "#4a9ddb", 2.4) + P("M8 -28H18L30 30H8Z", "#aab2c0", 2.4)) + G(X(1), 66, 1, seri(8, i => G(0, 0, 1, P("M-4 -10C-14 -20 -12 -34 2 -38C4 -26 6 -18 6 -10Z", "#8fa3bb", 2.2), i * 45)) + C(0, 0, 11, "#5f6a78", 2.6)) + G(X(2), 66, 1, R(-30, -24, 60, 48, "#5b7fc9", 6, 2.6) + seri(5, i => strek(`M${-20 + i * 10} -24V24`, "#d2691e", 4)) + R(-44, -5, 14, 10, "#8f9bb0", 0, 2.2)) + pare(X(3), 76, .8, true), "Fire ledd med piler imellom: magasinet med stillingsenergi, turbinen med bevegelsesenergi, generatoren med elektrisk energi og lampa med lys og varme", 600); };

/* ---------- Kapittel 6 ---------- */
const robotsett = (x, y, v, s = 1) => G(x, y, s, R(-17, -17, 34, 34, "#5fb6c9", 8, 2.6) + P("M17 -9L28 0L17 9Z", "#ff5a45", 2.2) + C(4, -7, 3.4, "#fff", 1.6) + C(4, 7, 3.4, "#fff", 1.6), v);
// Rutenett for roboten. spor: [[kol, rad], …]
const rutenett = (o = {}) => { const n = o.n || 6, m = o.m || 5, d = 48, X = c => 6 + c * d + d / 2, Y = r => 6 + r * d + d / 2; return fig(n * d + 12, m * d + 12, R(6, 6, n * d, m * d, "#fbf8ef", 0, 0) + seri(n + 1, i => strek(`M${6 + i * d} 6V${6 + m * d}`, "#b8b2a0", 1.6)) + seri(m + 1, i => strek(`M6 ${6 + i * d}H${6 + n * d}`, "#b8b2a0", 1.6)) + (o.hindre || []).map(([c, r]) => R(X(c) - 20, Y(r) - 20, 40, 40, "#8a5a34", 4, 2.4) + strek(`M${X(c) - 14} ${Y(r) - 14}L${X(c) + 14} ${Y(r) + 14}M${X(c) + 14} ${Y(r) - 14}L${X(c) - 14} ${Y(r) + 14}`, "#5d3a1f", 2)).join("")
  + (o.spor ? strek("M" + o.spor.map(([c, r]) => `${X(c)} ${Y(r)}`).join("L"), "#d9432a", 4.5, 'stroke-dasharray="9 7"') + (e => pil(X(e[0][0]), Y(e[0][1]), X(e[1][0]), Y(e[1][1]), "#d9432a", 4.5))((([a, z]) => [[z[0] - Math.sign(z[0] - a[0]) * .35, z[1] - Math.sign(z[1] - a[1]) * .35], z])(o.spor.slice(-2))) : "") + (o.maal ? C(X(o.maal[0]), Y(o.maal[1]), 15, "#ffd23f", 2.6) + TX(X(o.maal[0]), Y(o.maal[1]) + 6, "M", { s: 16 }) : "") + (o.bokst || []).map(([t, c, r]) => TX(X(c), Y(r) + 7, t, { s: 20 })).join("") + robotsett(X(o.start[0]), Y(o.start[1]), o.v || 0), o.alt || "Et rutenett med en robot", o.maks || (n * d + 12)); };
const boksvar = () => { const b = (x, v, t) => P(`M${x - 44} 62H${x + 44}V124H${x - 44}Z`, "#e6c08a", 3) + P(`M${x - 44} 62L${x - 60} 44M${x + 44} 62L${x + 60} 44`, "none", 3) + TX(x, 104, v, { s: 34 }) + R(x - 40, 128, 80, 26, "#fffdf5", 3, 2) + TX(x, 147, "poeng", { s: 17 }) + TX(x, 180, t, { s: 16, v: 600 }); return fig(620, 190, b(90, 0, "ved start") + pil(166, 92, 220, 92, S, 4.5) + TX(193, 78, "+ 2", { s: 19, f: "#c0391f" }) + b(300, 2, "etter runde 1") + pil(376, 92, 430, 92, S, 4.5) + TX(403, 78, "+ 2", { s: 19, f: "#c0391f" }) + b(510, 4, "etter runde 2"), "En boks med navnet poeng. Ved start er verdien 0, etter første runde 2 og etter andre runde 4", 520); };
// Sensor, prosessor, motor
const treledd = () => fig(700, 132, [["Sensor", "måler noe", "#cfe0ff"], ["Prosessor", "følger programmet", "#ffe2bd"], ["Lys, motor, lyd", "gjør noe", "#d3f0d8"]].map(([t, u, f], i) => R(4 + i * 240, 18, 206, 78, f, 14, 3) + TX(107 + i * 240, 52, t, { s: 18.5 }) + TX(107 + i * 240, 78, u, { s: 15, v: 500 }) + (i < 2 ? pil(212 + i * 240, 57, 242 + i * 240, 57, S, 4.5) : "")).join(""), "Tre ledd med piler: sensoren måler, prosessoren bestemmer, og en lampe, motor eller lyd gjør noe", 600);
// Fuktigheten i montren gjennom en uke
const fuktp = () => { const p = []; for (let t = 0; t <= 168; t += 4) { const topp = s => t < s ? 0 : t < s + 4 ? 13 : 22 * Math.exp(-(t - s - 4) / 9); p.push([t, Math.round((41 + topp(16) + topp(88) + 1.2 * Math.sin(t / 9)) * 10) / 10]); } return p; };
const fuktgraf = () => diagram({ x: [0, 168, 24], y: [30, 70, 10], xn: "", yn: "fuktighet i lufta (%)", serier: [{ p: fuktp(), punkt: false, f: "#2f6fe0" }], xt: x => ["man", "tir", "ons", "tor", "fre", "lør", "søn", ""][x / 24], alt: "Graf over fuktigheten i montren gjennom ei uke. Den ligger rundt 41 prosent, men stiger til over 60 prosent mandag ettermiddag og torsdag ettermiddag", b: 560, h: 290, maks: 520 });
// Designrunden
const design = () => { const n = [["Behov", "Hva trenger brukeren?"], ["Ideer", "Mange løsninger"], ["Prototype", "Bygg en enkel utgave"], ["Test", "La brukeren prøve"], ["Forbedre", "Endre én ting"]], f = ["#cfe0ff", "#e6dbff", "#ffe2bd", "#d3f0d8", "#ffd3cc"], pos = i => [350 + 250 * Math.sin(i * 2 * Math.PI / 5), 232 - 190 * Math.cos(i * 2 * Math.PI / 5)]; return fig(700, 440, seri(5, i => { const a = pos(i), b = pos((i + 1) % 5), dx = b[0] - a[0], dy = b[1] - a[1]; return pil(a[0] + dx * .4, a[1] + dy * .4, a[0] + dx * .64, a[1] + dy * .64, "#7a83a0", 4.5); }) + n.map(([t, u], i) => { const [x, y] = pos(i); return R(x - 92, y - 34, 184, 68, f[i], 14, 3) + TX(x, y - 4, `${i + 1}. ${t}`, { s: 19 }) + TX(x, y + 20, u, { s: 14.5, v: 500 }); }).join(""), "Fem steg i ring: behov, ideer, prototype, test og forbedre, og så rundt igjen", 520); };
// Alarmen under matta
const alarm = () => { const del = (x, ned, t) => `<g transform="translate(${x} 0)">` + P(ned ? "M10 116C60 116 90 130 150 130C210 130 240 116 290 116V126C240 126 212 140 150 140C88 140 60 126 10 126Z" : "M10 96H290V106H10Z", "#c96a4a", 2.6) + P(ned ? "M40 128C80 128 100 141 150 141C200 141 220 128 260 128" : "M40 109H260", "none", 5, "#8f9bb0") + (ned ? "" : R(28, 110, 22, 32, "#fff3b0", 2, 2) + R(250, 110, 22, 32, "#fff3b0", 2, 2)) + (ned ? R(20, 128, 20, 16, "#fff3b0", 2, 2) + R(260, 128, 20, 16, "#fff3b0", 2, 2) : "") + strek("M40 145H260", "#8f9bb0", 5) + R(4, 150, 292, 12, "#b98a5d", 0, 2) + (ned ? P("M112 128C108 100 112 70 116 40H156V96C176 100 196 104 196 122C180 132 130 134 112 128Z", "#3b4a7a", 3) : "") + pare(ned ? 262 : 262, 56, .72, ned) + TX(150, 192, t, { s: 17.5 }) + "</g>"; return fig(640, 204, del(4, false, "åpen krets: lampa er av") + del(336, true, "noen trår på: kretsen er hel"), "En alarm under ei matte. Til venstre er det luft mellom to lag folie, og lampa er av. Til høyre trår en fot på matta, foliene møtes, og lampa lyser", 580); };
// Roboten og skriften lavt på veggen
const vegg = () => fig(680, 300, R(0, 0, 680, 300, "#2d2733", 10, 0) + seri(6, i => strek(`M0 ${40 + i * 34}H680`, "#3b3442", 2)) + P("M148 200L672 98V236H148Z", "#ffe9a8", 0, S, 'opacity=".22"') + R(0, 236, 680, 64, "#4a3a2f", 0, 0) + strek("M0 236H680", "#6b5442", 3) + R(230, 0, 430, 96, "#1f1a24", 0, 3, "#5d3a1f") + TX(445, 60, "undersida av skapet", { s: 17, f: "#a79db8", v: 600 }) + TX(430, 160, "Vaska her 1951–1983.  M.F.", { s: 30, v: 400, serif: true, f: "#e9e2cf", k: 'font-style="italic"' }) + G(96, 236, 1, R(-56, -56, 104, 36, "#5fb6c9", 12, 3) + C(-32, -16, 16, "#3a3f55", 3) + C(26, -16, 16, "#3a3f55", 3) + C(-32, -16, 5, "#b9bcc8", 0) + C(26, -16, 5, "#b9bcc8", 0) + R(40, -52, 16, 20, "#ffd23f", 4, 2.6) + C(-26, -38, 5, "#ff5a45", 2)), "En lav robot med lys kjører inn under et skap. Lyset faller på veggen, der det står med blyant: Vaska her 1951–1983. M.F.", 580);
BOKER["natur-6"].mer = [...(BOKER["natur-6"].mer || []), () => [

/* ==================== 5 STRØM OG ENERGI ==================== */
{ navn: "Lampa som varmet hånda", f: skilt(130, "Glødelampe, 60 watt", ["Den beste lampa som kan lages."], ["Den blir jo varm!  M.F."]),
  laer: ["bygge og tegne elektriske kretser, og forklare forskjellen på serie- og parallellkobling", "lage en elektromagnet og forklare hva en elmotor bruker den til", "bruke strøm trygt og vite hva du gjør hvis noe går galt", "følge energien fra kilde til bruk, og regne med watt og kilowattimer"],
  inn: [
    `Oddny Vik skrur lampa forsiktig inn i en sokkel som hun har brukt i alle år. Tråden inni gløder gult. Etter ett minutt kan ingen ta på glasset.

– En lampe skal jo lyse, ikke varme, sier Tobias.

– Akkurat det skrev M.F. også.

Krag hadde ikke helt feil i 1951. Glødelampa var den vanligste og blant de beste han kunne kjøpe. Men *det beste vi har* og *det beste som kan lages* er to forskjellige ting. I dette kapitlet finner du ut hva strøm er, og hvor det blir av energien.`
  ],
  del: [
  { navn: "En hel vei rundt", ferd: ["nf6-elektrisitet"], antall: 1, inn: [
    `Alle stoffer inneholder bittesmå ladde partikler som heter **elektroner**. I metaller kan noen av dem flytte seg fra atom til atom. Når mange elektroner beveger seg samme vei, har vi **elektrisk strøm**.

Elektronene må ha en *hel vei rundt*, fra den ene enden av batteriet til den andre. En slik vei heter en **krets**. Er den brutt ett eneste sted, stopper strømmen overalt på en gang.`,
    { f: F.bilde("stromkrets", { navn: true, anim: false }), stor: true },
    `**Batteriet** skyver på elektronene. **Ledningene** er veien. **Lampa** gjør energien om til lys og varme. **Bryteren** er ei bru som kan åpnes. Merk deg at batteriet ikke *lager* elektroner. De er i ledningen hele tida, slik vannet er i et rør før pumpa blir slått på.

Metaller er gode **ledere**. Plast, gummi, glass og tørt tre er **isolatorer**. De holder så godt på elektronene at strømmen ikke slipper fram. Derfor er ledningen av kobber inni og plast utenpå.

### Tegn det med symboler

Elektrikere tegner ikke pærer og batterier slik de ser ut. De bruker **symboler** som er like over hele verden.`,
    { rad: [{ f: F.krets({ serie: ["bryter", "paere"], lys: true, maks: 200 }), t: "Bryteren er lukket. Kretsen er hel." }, { f: F.krets({ serie: [{ t: "bryter", apen: true }, "paere"], maks: 200 }), t: "Bryteren er åpen. Lampa er av." }] },
    { f: symboler(), t: "På batteriet er den lange streken pluss." },
    `### En vei eller flere

Hvor hardt batteriet skyver, heter **spenning** og måles i **volt** (V). Et vanlig batteri av typen AA gir 1,5 V. Setter du to etter hverandre, blir det 3 V.`,
    { f: F.bilde("serieparallell", { navn: true, anim: false }), stor: true },
    `I en **seriekobling** står lampene etter hverandre på samme vei. De må dele spenningen, så de lyser svakere. Skrur du ut den ene, er veien brutt, og begge slokner.

I en **parallellkobling** har hver lampe sin egen vei. Begge får hele spenningen, og den ene kan slokne uten at den andre merker det. Slik er det hjemme. Tenk om hele huset ble mørkt hver gang noen slo av lyset på badet!`,
    { tenk: "To like lamper lyser svakt i en krets. Du skrur ut den ene, og den andre slokner. Hvordan er de koblet? Hva må du gjøre for at begge skal lyse sterkt?", svar: "De er koblet i serie. Koble dem i parallell, så hver lampe har sin egen vei fra batteriet." },
    `### Når strøm blir til magnet

I 1820 så dansken **Hans Christian Ørsted** at en kompassnål rykket til da han slo på strøm i en ledning ved siden av. Strøm lager et magnetfelt! Vikler du ledningen mange ganger rundt en jernspiker, legger feltene seg sammen, og spikeren blir en **elektromagnet**.`,
    { f: elmagnet(), stor: true },
    `En magnet har en nordpol og en sørpol. To like poler skyver hverandre bort, og to ulike trekker på hverandre. En vanlig magnet er alltid på. En elektromagnet kan du slå av. Det brukes i kraner som løfter skrapjern, i dørlåser og i **elmotorer**. Der skyver og trekker magneter på hverandre så noe går rundt, i alt fra elektriske tannbørster til busser.`,
    { eks: "Emil bruker 20 vindinger og får løftet 4 binders. Han lurer på om flere vindinger gir sterkere magnet. Planlegg og tolk forsøket.", los: ["**Endre:** antall vindinger (10, 20, 30, 40). **Måle:** hvor mange binders den løfter. **Holde likt:** samme spiker, batteri, tråd og binders.", "Han måler tre ganger for hver og regner ut gjennomsnittet: 2, 4, 6 og 7 binders.", "**Mønster:** Flere vindinger gir sterkere magnet. Fra 10 til 30 øker det med 2 for hver tiende vinding.", "**Feilkilde:** Fra 30 til 40 økte det bare med 1. Kanskje ble batteriet svakere underveis. Han bør måle på nytt med ferskt batteri, eller ta målingene i en annen rekkefølge."] },
    `### Trygg med strøm

I stikkontakten er det **230 volt**. Det kan drepe. Alle forsøk i denne boka bruker derfor vanlige batterier på 1,5 V.

- Stikk aldri noe i en kontakt, og hold vann og strøm fra hverandre.
- Bruk aldri ting med ødelagt ledning, og ikke dekk til ovner og ladere.
- Klatre aldri i master eller på togvogner. Der er spenningen så høy at strømmen kan hoppe gjennom lufta uten at du tar på noe.
- Bruk aldri **knappceller** (de runde, flate batteriene) i forsøk. Svelges de, kan de brenne hull i spiserøret på få timer. Ring **113** med en gang hvis noen kan ha svelget en.
- Små, sterke magneter skal aldri i munnen. Svelges to, kan de klemme seg sammen gjennom tarmen. Ring **113** da også.`,
    { f: F.bilde("sikring", { navn: true, anim: false }) },
    `I sikringsskapet er det **sikringer**. Går det for mye strøm, blir ledningene varme, og det kan begynne å brenne. Det skjer for eksempel ved en **kortslutning**, der strømmen tar en snarvei utenom lampa eller ovnen. Sikringen bryter kretsen før det skjer. Går den ofte, skal en elektriker se på det.

Får noen strøm i seg: **Slå av strømmen først** hvis du kan gjøre det trygt, og ikke ta på personen før den er borte. Ring **113**. Brenner det, ring **110**.`,
    { feil: "Mange tror at strømmen blir brukt opp i lampa, så det går mindre strøm tilbake til batteriet.", rett: "Like mange elektroner går inn i lampa som ut av den. Det som blir brukt, er *energien* de har med seg. Batteriet blir flatt når det ikke har mer energi å gi, ikke når det er tomt for elektroner." },
    NOTAT(5, "Vi satte nummer 47 inn i kretsen vår, og lampa lyste. Klumpen leder strøm. Det gjør slagg svært dårlig, men alle metaller gjør det, så det var ikke nok til å velge.\n\nDa lånte Oddny Vik et apparat fra universitetet. Først pusset hun selv en bitte liten flekk på undersida blank. Apparatet sender røntgenstråler på flekken og leser av hvilke grunnstoffer som svarer. Resultatet: **91 % jern og 8 % nikkel**. Resten er litt kobolt og andre stoffer.\n\nI jern fra gamle jernbruk er det nesten ikke nikkel. I jernmeteoritter er det omtrent alltid det, minst 5 %. Hypotesen vår får støtte.", testkrets()),
    { gjor: "**Du trenger:** to AA-batterier, tre korte ledninger, ei lommelyktpære (3 V) i sokkel, teip og ting å teste: mynt, spiker, viskelær, aluminiumsfolie, tre, plast og blyantstift.\n\n**Hypotese:** Del tingene i «leder» og «leder ikke» før du begynner.\n\n1. Teip batteriene etter hverandre, pluss mot minus.\n2. Koble pæra til den ene enden, og la det være et gap i kretsen.\n3. Test at pæra lyser når ledningene i gapet møtes. Det er **kontrollen** din.\n4. Sett tingene i gapet én etter én. Slipp ledningene med en gang hvis noe blir varmt.\n\n**Resultat:** Før tabell.\n\n**Forklaring:** Var det noe som overrasket? Midten i en blyant er av grafitt. Det er ikke et metall, men elektronene slipper likevel fram.", navn: "Forsøk: hva leder strøm?" },
    { gjor: "**Du trenger:** en stor jernspiker, 1,5 m isolert kobbertråd, et AA-batteri, binders og en voksen.\n\n1. Vikle tråden 10 ganger rundt spikeren, alltid samme vei. La det være 20 cm løst i hver ende.\n2. Den voksne fjerner litt plast i endene. Hold dem mot batteripolene i **høyst fem sekunder**, for tråden blir varm.\n3. Tell hvor mange binders spikeren løfter. Gjenta med 20, 30 og 40 vindinger.\n\nTegn et diagram. Stemmer mønsteret med Emils?", navn: "Forsøk: magneten du kan slå av" }
  ], oppg: [
    { grad: 1, sp: "Leder eller isolator?\n\na) kobber\n\nb) gummi\n\nc) glass\n\nd) jern", svar: "a) leder, b) isolator, c) isolator, d) leder" },
    { grad: 2, f: F.krets({ parallell: ["paere", [{ t: "bryter", apen: true }, "paere"]], maks: 240 }), sp: "Se på koblingsskjemaet. Hvilke lamper lyser når bryteren er åpen, og hvilke lyser når den er lukket?", svar: "Åpen bryter: bare lampa som ikke står sammen med bryteren. Lukket bryter: begge." },
    { grad: 3, sp: "Tegn en krets med symboler: to batterier, én bryter og to lamper. Bryteren skal slå av *begge* lampene, men blir den ene ødelagt, skal den andre fortsatt lyse.", linjer: 5, svar: "Lampene står i parallell, og bryteren står på den felles veien mellom batteriene og stedet der veien deler seg." },
    { grad: 4, sp: "Lyslenka til familien har 20 små lamper. Når ei ryker, slokner alle. Forklar hvorfor, og finn på en måte å finne den ødelagte på uten å bytte alle. (Støpselet er ute.)", linjer: 3, svar: "Lampene er koblet i serie, så ei brutt lampe bryter hele kretsen. Man kan bytte ut én og én med ei som man vet virker, og prøve etter hver gang, eller teste hver lampe i en egen liten krets med batteri." },
    { grad: 5, sp: "Bruk resultatene i eksemplet med elektromagneten: 10, 20, 30 og 40 vindinger ga 2, 4, 6 og 7 binders. Tegn en graf. Hva spår du for 50 vindinger, og hvor sikker er du? Hva må du gjøre for å bli sikrere?", linjer: 6, svar: "Grafen stiger jevnt til 30 vindinger og flater så litt ut. En rimelig spådom er 8 (eller 10 hvis batteriet var problemet ved 40). Man er usikker fordi vi ikke har målt utenfor 40, og fordi den siste målingen avviker. Mål flere ganger med ferske batterier, og prøv 50 og 60." }
  ] },

  { navn: "Hvor blir energien av?", ferd: ["nf6-energibruk"], antall: 1, inn: [
    `**Energi** er det som må til for at noe skal skje: varme, lyse, løfte, flytte. Energi kan ikke lages, og den kan ikke bli borte. Den **skifter form**. I maten din er den kjemisk, når du løper er den bevegelse, og etterpå er den varme i lufta rundt deg.`,
    { f: F.bilde("energiformer", { navn: true, anim: false }) },
    { f: kjede(), stor: true, t: "Fra et vann på fjellet til lyset på rommet ditt." },
    `### Fra fjellet til kontakten

I Norge kom omtrent **90 prosent** av strømmen fra vannkraft i 2025. Regn og snø samler seg i magasiner høyt oppe. Når vannet slippes ned, blir stillingsenergien til fart. Vannet dreier en **turbin**, og turbinen dreier en **generator**. Den er bygd som en elmotor som går baklengs: Du snurrer på den, og den gir strøm.

Strøm må brukes i samme øyeblikk som den blir laget, for ledningene kan ikke lagre den. Vannet i magasinet er lageret: Trenger vi mer strøm, slippes det mer vann.`,
    { f: F.bilde("vannkraftverk", { navn: true, anim: false }) },
    `Det meste av resten kom fra vindkraft. Vann, vind og sol er **fornybare** kilder. De blir ikke brukt opp. Kull, olje og gass er **ikke fornybare**. De ble til over millioner av år og kan bare brennes én gang, og da slipper de ut karbondioksid.

I en vindturbin er det vinden som dreier generatoren. En solcelle har ingen deler som beveger seg. Der får lyset elektronene i to tynne lag til å flytte seg.

Ingen av kildene er uten ulemper. Tabellen viser noen av dem.`,
    { rad: [{ f: F.bilde("vindturbin", { navn: ["vind", "blad", "gir", "gen", "taarn"], anim: false }), t: "Vindturbin." }, { f: F.bilde("solcelle", { navn: ["sol", "glass", "elektron", "lampe"], anim: false }), t: "Solcelle." }] },
    { tab: [["Kilde", "Fordeler", "Ulemper"], ["vannkraft", "kan spares i magasiner til vinteren", "elver tørrlegges og daler settes under vann"], ["vindkraft", "ingen utslipp mens den går", "tar plass, kan forstyrre dyr og folk, trenger vind"], ["solkraft", "kan stå på tak som alt er der", "gir lite om vinteren i nord"], ["gass og kull", "kan gi strøm når som helst", "slipper ut klimagasser og blir brukt opp"]] },
    { snakk: "Et selskap vil bygge fem vindmøller på åsen over Tindvik. Hvem i bygda kan være for, og hvem kan være mot? Finn to gode argumenter for hver side, og ett spørsmål dere ville hatt svar på før dere bestemte dere." },
    `### Hva går strømmen til hjemme?

Mange gjetter på mobilen eller TV-en. Tallene sier noe annet. Å varme opp luft og vann krever mye energi.`,
    { f: hjemstripe(), t: "Strømmen i et utvalg norske hjem." },
    `### Watt og kilowattimer

Hvor *fort* et apparat bruker energi, heter **effekt** og måles i **watt** (W). 1000 watt er 1 kilowatt (kW).`,
    { f: effekt(), t: "Omtrentlig effekt for noen apparater." },
    `Hvor *mye* energi det blir, kommer også an på hvor lenge det står på. På strømregningen brukes **kilowattimer** (kWh).`,
    { regel: "Energi i kWh = effekt i kilowatt · tid i timer. En panelovn på 1 kW som står på i 3 timer, bruker 3 kWh.", navn: "Kilowattimer" },
    { eks: "Hva bruker mest energi: en dusj på 10 minutter eller å lade mobilen hver dag i en måned?", los: ["**Dusjen:** Omtrent 10 liter i minuttet i 10 minutter er 100 liter. Det går med 1 kWh til å gjøre 29 liter vann 30 grader varmere. $100:29\\approx 3{,}4$ kWh.", "**Mobilen:** En lading bruker omtrent 0,015 kWh. I 30 dager blir det $30\\cdot 0{,}015=0{,}45$ kWh.", "Dusjen bruker over sju ganger så mye som en måned med mobil. $3{,}4:0{,}015\\approx 227$, så én dusj er som å lade mobilen hver dag i mer enn sju måneder.", "Blir dusjen fem minutter i stedet for ti, sparer du halvparten."] },
    `### Lampa som ble slått

Så var det glødelampa. Av 60 enheter energi ble bare rundt 3 til lys. Resten ble varme. M.F. hadde altså satt fingeren på problemet, bokstavelig talt.`,
    { f: F.bilde("virkningsgrad", { navn: true, anim: false }), stor: true, t: "Begge gir omtrent like mye lys. J står for joule, en annen enhet for energi." },
    `**LED-pæra** gir like mye lys med 8 watt. Den lager lys i en liten krystall i stedet for å varme en tråd til den gløder. Lenge fantes det bare røde og grønne LED-er. Først rundt 1990 klarte tre forskere fra Japan å lage en sterk *blå*, og da kunne man lage hvitt lys. De fikk Nobelprisen i fysikk i 2014. Fra 2009 til 2012 gikk vanlige glødepærer ut av salg i Europa.`,
    { feil: "Mange tror at vi «sparer på energien» fordi den ellers blir borte.", rett: "Energien forsvinner aldri. Den blir spredt ut som lunken luft, og da kan vi ikke bruke den til noe mer. Det vi sparer på, er den *nyttige* energien, og naturen og pengene det koster å skaffe den." },
    { gjor: "**Du trenger:** ei bøtte, en litermåler, ei klokke og dusjen hjemme.\n\n**Hypotese:** Hvor mange liter tror du går med på en vanlig dusj?\n\n1. Hold bøtta under dusjen i nøyaktig 15 sekunder. Mål hvor mange liter det ble.\n2. Gang med 4. Da har du liter per minutt.\n3. Ta tiden på en helt vanlig dusj. Regn ut hvor mange liter det blir.\n4. Del på 29. Da har du omtrent hvor mange kWh som gikk med.\n\n**Resultat:** Sammenlign med to andre i klassen.\n\n**Feilkilder:** Skrur du vannet like mye på hver gang? Er vannet like varmt hos alle?", navn: "Undersøkelse: hva koster en dusj?" },
    { gjor: "**Du trenger:** en korkpropp eller en rund potetskive, seks små plastbiter klippet av et yoghurtbeger, en grillpinne, og vann fra springen.\n\n1. Skjær seks spor i kanten av korken, og stikk plastbitene inn som skovler. En voksen hjelper med kniven.\n2. Stikk grillpinnen gjennom midten, og hold løst i endene så hjulet kan snurre.\n3. Hold hjulet 5 cm under springen, og så 25 cm under. La vannet renne like mye begge ganger.\n\n**Resultat:** Når går det fortest rundt?\n\n**Forklaring:** Bruk ordene *stillingsenergi* og *bevegelsesenergi*. Hvorfor ligger magasinene høyt til fjells?", navn: "Forsøk: et lite vannkraftverk" }
  ], oppg: [
    { grad: 1, sp: "Hvilke er fornybare?\n\na) sol\n\nb) kull\n\nc) vind\n\nd) olje\n\ne) vann i ei elv", svar: "a), c) og e)" },
    { grad: 2, sp: "Bruk figuren over effekten til apparatene.\n\na) Hvor mange LED-pærer bruker til sammen like mye som en panelovn?\n\nb) Hvor mange kWh bruker stekeovnen på 2 timer?", svar: "a) 1000 : 8 = 125. b) 2,5 · 2 = 5 kWh" },
    { grad: 3, sp: "Hårføneren står på i 10 minutter, og TV-en i 3 timer. Hva bruker mest energi?", svar: "Hårføneren: 1,5 kW · 1/6 time = 0,25 kWh. TV-en: 0,1 kW · 3 = 0,3 kWh. TV-en bruker litt mer." },
    { grad: 4, f: F.tabell([["kWh", "Uke i januar", "Uke i juli"], ["Varme i rommene", "320", "10"], ["Varmt vann", "70", "60"], ["Alt annet", "90", "80"]]), sp: "Tabellen viser strømmen en familie brukte i to uker.\n\na) Hvor mye brukte de til sammen i hver uke?\n\nb) Hva forklarer nesten hele forskjellen?\n\nc) Familien vil spare strøm om vinteren. Hvor bør de begynne, og hvorfor?", linjer: 3, svar: "a) Januar: 320 + 70 + 90 = 480 kWh. Juli: 10 + 60 + 80 = 150 kWh. b) Varmen i rommene. Den står for 310 av de 330 kWh i forskjell. c) Med varmen, for den bruker mest: for eksempel tette trekk fra vinduene, eller ha det litt kaldere i rom de ikke er i. Å slukke lys hjelper litt, men det er en liten del av «alt annet»." },
    { grad: 4, sp: "Museet har 30 glødelamper på 60 W som lyser 8 timer hver dag. De bytter til LED på 8 W.\n\na) Hvor mange kWh sparer de på én dag?\n\nb) Hvor mange på 300 dager?\n\nc) En kWh koster 1,50 kr. Hvor mye sparer de?", linjer: 3, svar: "a) Før: 30 · 0,06 · 8 = 14,4 kWh. Etter: 30 · 0,008 · 8 = 1,92 kWh. Spart: 12,48 kWh. b) 300 · 12,48 = 3744 kWh. c) 3744 · 1,50 = 5616 kr" },
    { grad: 5, sp: "«Glødelampa var ikke sløsing om vinteren, for varmen hjalp til å varme rommet», sier Tobias. Har han rett? Diskuter begge sider, og ta med en varmepumpe i svaret: Den gir 3 kWh varme for hver kWh strøm.", linjer: 5, svar: "Han har delvis rett: I et rom som likevel varmes med panelovn, er varmen fra lampa like nyttig, og ovnen kan stå på mindre. Men lampa henger oppe under taket, den varmer også om sommeren og i rom der det ikke trengs, og med varmepumpe får man tre ganger så mye varme for den samme strømmen. Da er lampa en dårlig ovn." }
  ] }
  ],
  sam: ["Strøm er **elektroner** som beveger seg. De trenger en **hel krets**.", "**Serie:** én vei, lampene deler spenningen. **Parallell:** hver lampe har sin egen vei og får hele spenningen.", "Strøm i en spole lager magnetisme. En **elektromagnet** kan slås av og på.", "Forsøk gjøres bare med vanlige batterier. **230 V kan drepe.** 113 ved strømskade, 110 ved brann.", "Energi skifter form, men blir aldri borte. Til slutt blir det meste til varme.", "**kWh = kilowatt · timer.** Oppvarming og varmt vann bruker mest hjemme.", "Alle energikilder har fordeler og ulemper."] },

/* ==================== 6 PROGRAMMER OG ROBOTER ==================== */
{ navn: "Elektronhjernen", f: skilt(141, "Elektronhjernen", ["Tegning av en regnemaskin, 1955.", "Snart kan en maskin svare på alt."], ["Hvem forteller den hva den skal gjøre?  M.F."], { b: 700 }),
  laer: ["lese og skrive programmer med løkker, vilkår og variabler", "finne og rette feil i et program", "forklare hvordan sensorer, prosessor og motorer virker sammen", "lage en løsning som passer til det brukeren trenger, og tenke over fordeler og ulemper"],
  inn: [
    `I 1954 ble Norges første elektroniske datamaskin tatt i bruk ved Universitetet i Oslo. Den het **NUSSE**, sto i en kjeller og klarte omtrent 500 plusstykker i sekundet. Avisene kalte slike maskiner «elektronhjerner», og noen trodde at de snart kunne tenke.

I dag ligger det en datamaskin i lomma på nesten alle som kommer inn døra, og den er mange millioner ganger raskere. Likevel er spørsmålet til M.F. like godt. En maskin gjør det programmet sier, og et sted er det et menneske som har bestemt hva den skal gjøre.`
  ],
  del: [
  { navn: "Nøyaktig det du sier", ferd: ["nf6-programmering"], antall: 1, inn: [
    `Be en robot om å «smøre en brødskive», og den blir stående. Hva er smør? Hvor er kniven? Hvor mye? Et menneske fyller ut det som mangler. En maskin gjør *nøyaktig* det som står, verken mer eller mindre.

Å **programmere** er å skrive oppskrifter som ikke kan misforstås. Et program blir lest linje for linje, ovenfra og ned.`,
    { rad: [{ f: F.kode(["gå fram 3", "snu høyre", "gå fram 2"]), t: "Programmet." }, { f: rutenett({ n: 5, m: 4, start: [0, 0], spor: [[0, 0], [3, 0], [3, 2]], maks: 230, alt: "Roboten starter øverst til venstre, går tre ruter mot høyre, snur og går to ruter nedover" }), t: "Slik går roboten. Den ser den veien spissen peker." }] },
    `«Snu høyre» betyr at roboten dreier på stedet, en kvart runde. Den flytter seg ikke.

### Løkker: gjør det igjen

Skal roboten gå i en firkant, må den gjøre det samme fire ganger. I stedet for åtte linjer skriver du tre. Det heter en **løkke**. Linjene som er rykket inn, hører til i løkka.`,
    { f: F.kode(["gjenta 4 ganger:", "    gå fram 3", "    snu høyre"]) },
    `### Variabler: husk et tall

En **variabel** er som en boks med navn på. Den kan inneholde en verdi, og verdien kan endres. Linja *poeng = poeng + 2* ser rar ut hvis du leser den som matte. For en maskin betyr den: Ta tallet som er i boksen, legg til 2, og legg svaret tilbake.`,
    { f: boksvar() },
    `### Vilkår: velg vei

Med **hvis** og **ellers** kan programmet velge. Maskinen sjekker om noe er sant, og gjør bare den ene av de to tingene.`,
    { f: F.kode(["gjenta for alltid:", "    hvis avstand < 10:", "        stopp", "    ellers:", "        gå fram 1"]) },
    { tenk: "Avstanden måles i centimeter. Hva gjør roboten når avstanden er nøyaktig 10?", svar: "Den går fram 1. Tegnet < betyr «mindre enn», og 10 er ikke mindre enn 10. Skal den stoppe da også, må det stå «hvis avstand < 11» eller «mindre enn eller lik 10»." },
    { eks: "Hva skriver programmet ut?", f: F.kode(["antall = 1", "gjenta 3 ganger:", "    antall = antall + antall", "skriv antall"]), los: ["Lag en tabell og kjør programmet i hodet, én linje om gangen.", "Ved start er antall 1.", "Runde 1: $1+1=2$. Runde 2: $2+2=4$. Runde 3: $4+4=8$.", "Linja «skriv antall» er *ikke* rykket inn. Den kjøres bare én gang, etter løkka. Programmet skriver 8.", "Kjenner du igjen mønsteret? Slik dobler bakteriene seg også."] },
    `### Når det ikke virker

Det skjer med alle, også med dem som har programmert i tretti år. Å finne feilen heter **feilsøking**, og det er det samme som å arbeide som forsker:

1. Hva *skulle* skje, og hva skjedde?
2. Kjør programmet linje for linje i hodet eller på papir. Finn stedet der det går galt.
3. Endre **én** ting, og prøv igjen.

Endrer du tre ting på en gang, vet du ikke hva som hjalp. Det er samme regel som med variablene i kapittel 1.`,
    { visste: "En feil i et program heter ofte en {en:bug}, som er engelsk for et lite insekt. I 1947 stanset en diger regnemaskin på Harvard i USA. En møll hadde satt seg fast i en bryter. De som arbeidet der, teipet møllen inn i loggboka og skrev at det var første gang de hadde funnet en *ekte* bug." },
    { feil: "Mange tror at en maskin gjør feil når programmet gir galt svar.", rett: "Som regel gjør maskinen akkurat det den fikk beskjed om. Feilen ligger i oppskriften, eller i tallene den fikk inn. Gir en sensor feil verdi, blir svaret feil selv om programmet er helt riktig." },
    { gjor: "**Du trenger:** en medelev, rutepapir, blyant og et stykke golv med ruter eller teipbiter.\n\n1. Tegn en enkel figur på rutepapiret uten å vise den til noen.\n2. Skriv et program som får en «robot» til å gå figuren. Bruk bare *gå fram*, *snu høyre*, *snu venstre* og *gjenta*.\n3. Les opp én linje om gangen. Den andre går, og gjør *nøyaktig* det du sier.\n4. Ble det feil, finner dere linja der det gikk galt. Endre én ting, og prøv på nytt.\n\nHvem klarer å lage den samme figuren med færrest linjer?", navn: "Undersøkelse: programmer en venn" }
  ], oppg: [
    { grad: 1, sp: "Hvor mange ganger går roboten fram i dette programmet? «gjenta 5 ganger: gå fram 1, snu høyre»", svar: "5 ganger" },
    { grad: 2, f: rutenett({ n: 5, m: 5, start: [0, 0], bokst: [["A", 2, 2], ["B", 2, 3], ["C", 3, 2], ["D", 4, 2]], maks: 230, alt: "Et rutenett på 5 ganger 5 med en robot øverst til venstre som peker mot høyre. A er i kolonne 3, rad 3. B er i kolonne 3, rad 4. C er i kolonne 4, rad 3. D er i kolonne 5, rad 3" }), sp: "Roboten følger programmet: «gå fram 2, snu høyre, gå fram 2, snu venstre, gå fram 1». Hvilken bokstav ender den på?", svar: "C" },
    { grad: 3, f: F.kode(["temperatur = 18", "hvis temperatur < 20:", "    temperatur = temperatur + 5", "hvis temperatur > 21:", "    temperatur = temperatur − 1", "skriv temperatur"]), sp: "Hva skriver programmet ut? Vis hva temperaturen er etter hver linje.", svar: "18 → 23 (18 er mindre enn 20) → 22 (23 er større enn 21). Det skriver 22." },
    { grad: 4, f: F.kode(["gjenta 4 ganger:", "    gå fram 2", "snu høyre"]), sp: "Zahra vil at roboten skal gå i en firkant, men den går bare rett fram og snur helt til slutt.\n\na) Hvor er feilen?\n\nb) Hvor langt fra start ender roboten?", svar: "a) Linja «snu høyre» må rykkes inn, så den er med i løkka. b) 4 · 2 = 8 ruter fra start." },
    { grad: 5, sp: "Skriv et program for et trafikklys ved et fotgjengerfelt. Bilene har grønt til vanlig. Når noen ber om å få gå, skal bilene få gult og så rødt, og de gående grønt i 15 sekunder. Husk hva som skal skje *før* bilene får grønt igjen.", linjer: 8, svar: "For eksempel: gjenta for alltid: hvis noen vil gå: biler gult, vent 3 s, biler rødt, vent 2 s, gående grønt, vent 15 s, gående rødt, vent 4 s (så alle rekker over), biler grønt. Ellers: biler grønt. Det viktigste er ventetidene, så bilene og de gående aldri har grønt samtidig." }
  ] },

  { navn: "Vakt for nummer 47", km: "KM13838 KM13839 KM13840", inn: [
    `Nummer 47 har fått sin egen monter. Men jern og fuktig luft passer dårlig sammen. Oddny Vik vil vite om lufta i montren blir for fuktig, også om natta og i helga når ingen er der.

– Kan dere lage noe som holder vakt? spør hun.

### Begynn med den som skal bruke det

En løsning blir god når den passer til et **behov**. Derfor begynner gruppa med å spørre, ikke med å bygge. De finner ut dette:

- Oddny må få beskjed når fuktigheten er over 50 prosent.
- Hun hører dårlig på det ene øret, så en pipelyd er ikke nok.
- Den må ikke varme, og den må tåle at batteriet blir byttet uten at montren åpnes.`,
    { f: design(), stor: true, t: "Runden kan tas mange ganger." },
    `### Tre ledd som virker sammen

Et **teknologisk system** er satt sammen av deler. Gatelyset, heisen og vaskemaskinen virker alle etter den samme ideen.`,
    { f: treledd() },
    { f: F.bilde("sensor", { navn: true, anim: false }), side: true },
    `En **sensor** gjør noe i omgivelsene om til et tall. Vakta til gruppa har en fuktsensor. Prosessoren leser tallet og følger programmet. Lampa er det Oddny ser.

Mangler ett av leddene, virker ingenting. En sensor uten program er bare et tall ingen leser.`,
    { f: F.kode(["gjenta for alltid:", "    fukt = les fuktsensor", "    hvis fukt > 50:", "        lampe rød", "    ellers:", "        lampe grønn", "    lagre fukt", "    vent 10 minutter"]) },
    `Linja «lagre fukt» er det Ravna som foreslår. Da kan de se hva som har skjedd mens ingen var der. Etter ei uke henter de tallene.`,
    { f: fuktgraf(), stor: true, t: "Fuktigheten i montren gjennom ei uke." },
    { eks: "Hva forteller grafen?", los: ["**Observasjon:** Fuktigheten ligger på litt over 40 prosent, men stiger brått to ganger: mandag og torsdag ettermiddag. Begge ganger er den over 50 i flere timer.", "**Spørsmål:** Hva skjer akkurat mandag og torsdag? De sjekker kalenderen. Regn? Nei, det regnet onsdag. Mange besøkende? Nei, museet er stengt på mandager.", "**Slutning:** Golvet blir vasket mandag og torsdag kl. 16. Vannet fordamper, og litt av dampen siver inn i montren.", "**Tiltak:** Legg en tett list rundt glasset og en pose med tørkemiddel under. Mål i ei uke til for å se om det hjalp."] },
    `– Vaskerne er her når alle andre har gått hjem, sier Oddny. – Ingen tenker på hvem de er.

Emil blir stille. Så går han bort til hylla og setter seg på kne.

### Det roboten fant

Skriften til M.F. står alltid nede ved kanten, og alltid litt på skrå, tenker Emil. Akkurat der hånda kommer når du ligger på knærne. For å se om det står mer der ingen ser, setter de lys og kamera på en liten robot og kjører den inn under det største skapet.`,
    { f: vegg(), stor: true },
    NOTAT(6, "På veggen bak skapet står det: «Vaska her 1951–1983. M.F.» Bokstavene er de samme som på skiltene.\n\n**Observasjon:** skriften, årstallene og høyden over golvet. **Slutning:** M.F. var den som vasket museet. I 32 år gikk hen forbi skiltene hver uke og hadde tid til å tenke.\n\nIngen av de gamle årsberetningene nevner noen vasker. Oddny skal lete i lønningsbøkene."),
    `### Muligheter og dilemmaer

Et **dilemma** er et valg der begge løsninger har en pris. Oddny kunne satt opp et kamera i stedet. Det ville sett både fukt på glasset og tyver. Men det ville også filmet alle barn som er innom, og vaskerne mens de arbeider. Fuktsensoren vet ingenting om hvem som er i rommet.

Slike spørsmål følger med all ny teknologi. Et program kan finne sykdom på et røntgenbilde fortere enn en lege. Men hvem har ansvaret når det tar feil? En robot kan støvsuge så noen får fri til noe annet. Men noen kan også miste jobben. Det er sjelden ja eller nei. Det er *hvordan*, og *hvem bestemmer det?*`,
    { snakk: "Skolen vil sette opp en sensor som teller hvor mange som er i kantina, så køen blir kortere. Et kamera kan gjøre det nøyaktig. En matte som merker tråkk, gjør det omtrent. Hva ville dere valgt, og hvorfor? Hvem bør spørres?" },
    { feil: "Mange tror at teknologi er det samme som datamaskiner.", rett: "Teknologi er alt mennesker lager for å løse et problem: øks, briller, hjul, vaksiner og sykler. En lasso av plast er teknologi, og det var den av lær også." },
    { gjor: "**Du trenger:** to stive papplater, aluminiumsfolie, fire tykke teipbiter eller svampbiter, to AA-batterier, ledninger og ei lommelyktpære eller en liten summer.\n\n**Behov:** Finn en bruker: Hvem vil vite når noen kommer? Hva må alarmen tåle?\n\n1. Lim folie på begge papplatene. Legg svampbiter i hjørnene, så foliene *ikke* rører hverandre.\n2. Koble en ledning til hver folie, og sett batteriene og pæra i kretsen.\n3. Legg alarmen under ei tynn matte. Pæra skal lyse når noen trår på.\n4. La brukeren prøve den i en time. Hva virket ikke? Endre én ting.\n\n**Forklaring:** Hva i alarmen er sensor, og hva gjør noe? Hvorfor trenger du ikke en prosessor her?", navn: "Lag og test: alarmen under matta" },
    { f: alarm() },
    { gjor: "**Du trenger:** en tørr furukongle, et sugerør eller et tynt strå, lim, papp og en tusj.\n\n1. Lim strået fast på ett av skjellene midt på konglen, så det peker ut som en viser.\n2. Fest konglen til pappen så den står stille. Merk av hvor viseren peker.\n3. Sett den på badet mens noen dusjer, og les av hvert tiende minutt i en time. Skjer det lite, dusjer du konglen med vann. Sett den så i et tørt rom til neste dag.\n\n**Resultat:** Skjellene lukker seg når det er fuktig, og åpner seg når det er tørt.\n\n**Forklaring:** Frøene i konglen flyr best i tørt vær. Konglen er en sensor uten batteri. Hva skulle til for at den kunne tenne ei lampe?", navn: "Forsøk: en fuktmåler fra skogen" }
  ], oppg: [
    { grad: 1, sp: "Hva er sensoren, og hva er det som *gjør* noe?\n\na) en dør som åpner seg når du kommer\n\nb) et gatelys som slår seg på når det blir mørkt", svar: "a) Sensor: bevegelsessensoren over døra. Gjør noe: motoren som åpner. b) Sensor: lyssensoren. Gjør noe: lampa." },
    { grad: 2, sp: "Bruk grafen over fuktigheten.\n\na) Omtrent hvor høy var fuktigheten på det meste?\n\nb) På hvilke dager var den over 50 prosent?", svar: "a) Omtrent 64 prosent, mandag kveld. b) Mandag og torsdag, og litt ut på natta etterpå" },
    { grad: 3, sp: "Oddny synes at lampa blinker mellom rødt og grønt hele tida når fuktigheten er rundt 50. Hvorfor skjer det, og hvordan kan programmet endres så det slutter?", linjer: 3, svar: "Tallet går litt opp og ned rundt grensa. Bruk to grenser: rødt når fukt er over 50, og grønt først når den er kommet under 45. Imellom skal lampa ikke endres." },
    { grad: 3, sp: "I et drivhus skal et vindu åpne seg når det blir varmere enn 28 grader, og lukke seg når det blir kaldere enn 22.\n\na) Hvilken sensor trengs, og hva er det som gjør noe?\n\nb) Skriv programmet med «hvis».\n\nc) Hva kan gå galt hvis sensoren står midt i sola?", linjer: 6, svar: "a) En temperatursensor og en motor som åpner og lukker vinduet. b) For eksempel: gjenta for alltid: temp = les temperatursensor. Hvis temp > 28: åpne vindu. Hvis temp < 22: lukk vindu. Vent 5 minutter. c) Sensoren blir varmere enn lufta, så vinduet kan bli åpnet for tidlig. Det er en fast feil." },
    { grad: 4, sp: "Lag en liste med fire krav til en vannvakt som varsler når jorda i en blomsterpotte er for tørr. Eieren er 80 år, ser dårlig og reiser mye. Skriv så programmet.", linjer: 7, svar: "Krav for eksempel: må gi tydelig lyd (hen ser dårlig), må virke i flere uker uten nytt batteri, må si fra til en nabo når eieren er borte, må være lett å slå av. Program: gjenta for alltid: fukt = les jordsensor. Hvis fukt < 30: spill lyd og send melding til nabo. Vent 6 timer." },
    { grad: 5, sp: "Museet kan kjøpe en robot som svarer på spørsmål fra gjestene. Skriv et råd til Oddny på omtrent 100 ord. Ta med én mulighet, ett problem og én regel du mener roboten må følge.", linjer: 7, svar: "Et godt råd har med en konkret mulighet (for eksempel svar på mange språk), et konkret problem (den kan gi feil svar uten at noen merker det, eller lagre det folk sier) og en regel (for eksempel at den skal si når den er usikker, og aldri lagre stemmer). Begge konklusjoner er i orden." }
  ] }
  ],
  sam: ["En maskin gjør **nøyaktig** det programmet sier, linje for linje.", "En **løkke** gjentar, en **variabel** husker en verdi, og **hvis/ellers** velger.", "**Feilsøking:** Hva skulle skje? Hvor går det galt? Endre én ting om gangen.", "**Sensorer** måler, **prosessoren** bestemmer, og motorer, lys og lyd gjør noe.", "Gode løsninger begynner med **behovet** til brukeren og blir testet og forbedret.", "Teknologi gir muligheter og **dilemmaer**. Noen må ha ansvaret."] }
]];
}
