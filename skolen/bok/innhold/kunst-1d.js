/* Kunst og håndverk 1, kapittel 6 (tre, verktøy og natur). Rammen og sporene er forklart øverst i kunst-1.js. */
BOKER["kunst-1"].mer = [...(BOKER["kunst-1"].mer || []), () => {
const T1 = BOKER["kunst-1"].v(), { S, P, C, E, R, G, lem, TX, EM, fig, klipp, hode, person, selma, ark, tegn, scene, boble, sol, sky, tre, gran, FF, N, midt, staa, strek, flate, felt0, U, pp, hodet, SELM, folk, kokk, steg, pil, ramme, linjer2, kort, strekark, kasser, jn, felt, vk, vt, midtN, tk, kunst,
  RAD, GUL, RO, BL, GR, OR, LI, BOKST, bst, flis, rekka, kassa, doren, pakka, bordet, arkpaa, glass, klatt, pensel, arbeid } = T1;
const TR = "#e8bd7c", TRM = "#b98744", BA = "#8a5c38";
const treverk = (d = "M-60 -14h120M-50 4h90M-30 18h80") => strek(d, TRM, 2.6);
/* ---------- Verktøy ---------- */
const tavla = () => { const t = [["hammer", "hammer", "banker"], ["ryggsag", "sag", "sager"], ["sandpapir", "sandpapir", "pusser"], ["knipetang", "tang", "holder"], ["tvinge", "tvinge", "klemmer fast"], ["linjal", "linjal", "måler"]]; return ark(1000, 560, R(4, 4, 992, 552, "#d9b07c", 16, 3.4) + strek([...Array(12)].map((_, i) => [...Array(6)].map((_, j) => `M${60 + i * 80} ${50 + j * 90}h.1`).join("")).join(""), "#b98744", 6) + t.map(([id, n, g], i) => { const x = 170 + (i % 3) * 330, y = 14 + Math.floor(i / 3) * 268; return R(x - 146, y + 6, 292, 252, "#fffaf0", 14, 2.6) + midt(vk(id), x, y + 88, 170, 140) + TX(x, y + 196, n, { s: 36 }) + TX(x, y + 234, g, { s: 30, f: "#5b6078" }); }).join(""), "Seks verktøy på en tavle: hammer, sag, sandpapir, tang, tvinge og linjal"); };
const sloyd = () => bordet({ vegg: "#f3e6d0", bak: R(40, 30, 280, 160, "#d9b07c", 8, 3) + vt("hammer", 100, 106, 96) + vt("ryggsag", 220, 100, 130) + R(640, 40, 320, 120, "#d9b07c", 8, 3) + vt("tvinge", 710, 98, 90) + vt("vinkel", 810, 98, 80) + vt("linjal", 900, 98, 90),
  l: [["mira", 230, { munn: "tunge", oye: "ned", v: [-34, 10], h: [40, -12] }], ["leo", 500, { munn: "smil", oye: "ned", v: [-36, 12], h: [38, 10] }], ["omar", 780, { munn: "ler", v: [-30, 10], h: [32, 8] }]],
  ting: G(210, 440, 1, R(-90, -34, 180, 34, TR, 3, 3) + strek("M-80 -22h130M-60 -10h140", TRM, 2.4) + strek("M0 -34V-78", "#8c94a8", 7) + strek("M-7 -78H7", "#5b6078", 6)) + vt("knipetang", 156, 384, 72, { snu: 60 }) + G(500, 436, 1, R(-100, -30, 200, 40, TR, 3, 3) + strek("M-90 -16h150M-60 -4h140", TRM, 2.4) + R(0, -56, 66, 28, "#c98f4f", 3, 3) + strek("M0 -29H66", "#a5522b", 6)) + G(780, 440, 1, P("M-90 -10L-60 -40H70L104 -10L70 20H-60Z", TR, 3) + strek("M-60 -24H60M-66 -6H70", TRM, 2.4)), foran: vt("hammer", 300, 352, 84, { snu: -20 }), alt: "Mira holder en spiker med tang og løfter en hammer. Leo pusser en planke. Omar har en båtform foran seg." });
/* ---------- Trebåten ---------- */
const baaten = (x, y, s = 1, { mast = true, seil = true, rekke = false } = {}) => G(x, y, s, (mast ? strek("M4 -34V-150", S, 9) + strek("M4 -34V-150", "#e8bd7c", 5) : "") + (seil ? P("M10 -146L78 -58H10Z", "#fffef8", 3) + P("M10 -120L30 -120L44 -102H10Z", RO, 0) + P("M-2 -128L-44 -58H-2Z", BL, 3) : "") + P("M-96 -34H76L108 -34L82 0H-78Z", TR, 3.4) + strek("M-84 -20H86M-74 -8H64", TRM, 2.6) + (rekke ? strek("M-70 -34v-16M-40 -34v-16M40 -34v-16M66 -34v-16", "#8c94a8", 4) + strek("M-70 -48H-40M40 -48H66", RO, 3) : ""));
const ovenfra = (f = TR) => P("M-90 -42H40L96 0L40 42H-90Z", f, 3) + strek("M-80 -24H30M-80 0H70M-80 24H30", TRM, 2.4);
const BAAT = [
  steg("", {}, "", `<g transform="translate(140 126)">` + R(-96, -45, 192, 90, TR, 2, 3) + strek("M-86 -26H60M-86 0H80M-86 26H60", TRM, 2.4) + strek("M96 0L40 -45M96 0L40 45", RO, 4, 'stroke-dasharray="9 7"') + "</g>" + vt("ryggsag", 240, 74, 90, { snu: -50 }), { benk: 40, farge: "gul", alt: "En kloss med to skrå streker i den ene enden, der det skal sages" }),
  steg("leo", { oye: "ned", v: [-34, 14], h: [30, 2] }, G(150, 214, .82, ovenfra()), R(168, 178, 40, 18, "#c98f4f", 3, 2.6) + strek("M168 197H208", "#a5522b", 5), { farge: "blaa", alt: "Leo pusser båten med sandpapir" }),
  steg("", {}, "", G(130, 160, 1, ovenfra()) + C(120, 160, 7, "#6b4526", 2.6) + vt("drill", 206, 78, 100) + pil("M120 100V142"), { benk: 40, farge: "gronn", alt: "Et hull er boret midt i båten" }),
  steg("", {}, "", P("M60 60L150 190H60Z", "#fffef8", 3) + strek("M60 60V190", "#e8bd7c", 0) + P("M196 80L160 190H196Z", BL, 3) + strek("M250 50V200", S, 9) + strek("M250 50V200", "#e8bd7c", 5) + strek("M60 90L82 90M60 120L102 120", RO, 6), { benk: 40, farge: "rosa", alt: "To trekantede seil og en blompinne" }),
  steg("leo", { munn: "smil", v: [-50, 20], h: [22, -30] }, "", baaten(150, 214, .62, { mast: true, seil: true }), { farge: "lilla", alt: "Leo setter masta med seil i hullet" }),
  steg("", {}, "", felt0(0, 110, 300, 130, "#7fb6d6") + baaten(150, 168, .8) + strek("M20 172q16 -12 32 0t32 0t32 0t32 0t32 0t32 0t32 0t32 0M40 206q14 -10 28 0t28 0M180 212q14 -10 28 0t28 0", "#e6f3fb", 5), { benk: 110, farge: "blaa", alt: "Båten flyter" })
];
const baatferd = () => scene(1000, 440, felt0(0, 0, 1000, 440, "#cdeaf7") + G(140, 80, 1, sky()) + G(450, 70, .9, sol(28)) + flate("M0 190L140 110L280 180L430 100L600 190L760 130L1000 200V240H0Z", "#9db7c9") + felt0(0, 220, 1000, 220, "#6fadd2") + strek("M40 260q20 -12 40 0t40 0M620 250q20 -12 40 0t40 0M260 400q20 -12 40 0t40 0", "#d9edf7", 4) + baaten(330, 340, 1.15, { rekke: true }) + baaten(620, 310, .74) + G(850, 420, 1.3, selma({ lue: null, munn: "o", v: [-62, -90], h: [52, -30] })) + strek("M200 352q30 -14 60 0t60 0t60 0t60 0M540 318q20 -10 40 0t40 0t40 0t40 0M760 420q30 -14 60 0t60 0t60 0", "#e6f3fb", 5) + boble(560, 40, 270, 84, "Skip ohoi!", { til: [120, 130], s: 36 }), "To små trebåter seiler på sjøen, og Selma vinker.");
/* ---------- Naturen ---------- */
const pinne = (d, w = 9) => strek(d, S, w + 4) + strek(d, "#a5784d", w), knyt = (x, y) => strek(`M${x - 13} ${y - 4}L${x + 13} ${y + 4}M${x - 13} ${y + 5}L${x + 13} ${y - 5}M${x - 12} ${y + 11}L${x + 12} ${y + 9}`, RO, 5);
const lauv = (x, y, f, s = 1, r = 0) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">` + P("M0 14C-14 6 -12 -10 0 -18C12 -10 14 6 0 14Z", f, 2) + strek("M0 18V-10", S, 1.6) + "</g>";
const hytta = (x, y, s = 1, { dekk = true, dor = true } = {}) => G(x, y, s, pinne("M-88 0L22 -160M88 0L-22 -160") + pinne("M-8 10L4 -164") + (dekk ? P("M0 -132L-78 0H-30L0 -70L30 0H78Z", "#7f9b5a", 3) + [[-46, -24, OR, -30], [-30, -56, GUL, 20], [-12, -94, "#c9553c", -10], [44, -22, GUL, 30], [30, -54, OR, -20], [12, -92, "#8fae5b", 20], [-60, -6, "#c9553c", 10], [60, -6, "#8fae5b", -14], [-22, -34, "#8fae5b", 40], [24, -30, "#c9553c", 40]].map(([a, b, f, r]) => lauv(a, b, f, 1.05, r)).join("") : "") + knyt(0, -126));
const HYTT = [
  steg("", {}, "", pinne("M60 70L240 82") + pinne("M56 116L236 112") + pinne("M66 164L246 158") + TX(150, 212, "tre pinner, like lange", { s: 22 }), { benk: 40, farge: "gul", alt: "Tre like lange pinner" }),
  steg("", {}, "", pinne("M136 60L130 212") + pinne("M150 56V214") + pinne("M164 60L170 212") + knyt(150, 90) + knyt(150, 98) + strek("M164 96q30 -10 44 14", RO, 5), { benk: 40, farge: "blaa", alt: "Pinnene ligger side om side og er surret sammen nær toppen" }),
  steg("", {}, "", hytta(150, 206, .92, { dekk: false }) + pil("M112 60Q70 90 62 130") + pil("M188 60Q230 90 238 130"), { benk: 120, farge: "gronn", alt: "Beina er spredd ut så pinnene står selv" }),
  steg("mira", { munn: "ler", v: [-62, -8], h: [62, -8] }, "", hytta(150, 226, .7), { farge: "rosa", alt: "Mira har dekket hytta med blader" })
];
const byen = () => scene(1000, 460, felt0(0, 0, 1000, 460, "#d6ecf5") + G(180, 74, 1, sky()) + flate("M0 270Q240 210 500 262T1000 246V460H0Z", "#a9c98a") + G(90, 300, 1.2, gran()) + G(930, 300, 1.3, gran()) + hytta(250, 372, .92) + hytta(500, 350, .74) + hytta(730, 380, .84) + G(384, 440, 1.24, person("una", { munn: "ler", oye: "ned", v: [-40, -66], h: [36, -66] })) + G(614, 446, 1.2, person("leo", { munn: "smil", v: [-36, -70], h: [34, -96] })) + G(870, 440, 1.24, person("omar", { rullestol: true, munn: "ler", v: [-40, -76], h: [32, -60] })) + G(110, 444, 1, selma({ lue: null, munn: "smil", v: [-50, -40], h: [54, -40] })) + [[330, 420, GUL], [560, 418, OR], [690, 430, "#c9553c"], [790, 420, GUL], [180, 410, OR]].map(([a, b, f], i) => lauv(a, b, f, 1.1, i * 40)).join(""), "Barna har bygd tre små hytter av pinner og blader i skogkanten.");
const smaaplass = () => ark(1000, 520, felt0(4, 4, 992, 512, "#f4f8ea") + R(4, 4, 992, 512, "none", 18, 3) + hytta(500, 470, 2.4, { dekk: false }), "Tre pinner som er satt sammen til en ramme for ei hytte");
return [
{ navn: "Tre, verktøy og skog",
  laer: ["Vite hva **verktøyene** brukes til.", "**Pusse** og sette sammen tre.", "Bygge med det som **ligger løst** i naturen."],
  inn: [
    { f: pakka("G"), t: "Den sjette onsdagen. Hva kan de to runde merkene være?" },
    "Oppi ligger en **G** av tre. Den er ru, og kantene stikker. På siden er det to **runde merker**.\n\n«Noe har klemt den fast», sier Omar. «Hardt.»\n\nUna leter i kassa. «Ingen navn denne gangen heller», sier Una."
  ],
  del: [
  { navn: "Hvert verktøy har sin jobb", ferd: ["kh1-verktoy"], km: "KM13515", antall: 0,
    inn: [
      "Et **verktøy** hjelper hendene med noe de ikke klarer alene. Det gjelder å velge riktig.",
      { f: tavla(), t: "Hva heter verktøyet, og hva gjør det?" },
      { regel: "Noen verktøy er **skarpe**. Noen blir **varme**. Noen bruker **strøm**. Da er en voksen med **hele tiden**, og den voksne sier hvem som gjør hva.\n\n- Spenn tingen fast, så begge hendene slipper å holde.\n- Sett opp langt hår, og brett opp ermene.\n- Bruk vernebriller når noe kan sprute.\n- Legg verktøyet på plass når du er ferdig.", navn: "Før vi begynner" },
      { rad: [{ f: F.trygg("hammer", true), t: "Tanga holder spikeren." }, { f: F.trygg("hammer", false), t: "Fingrene er i veien!" }] },
      { f: sloyd(), t: "Mira spikrer, Leo pusser, og Omar har mer på gang." },
      { gjor: "**Dere trenger:** en tykk bit myk furu, fem spikre, en liten hammer, ei tang, litt garn og **vernebriller**. En voksen er med hele tiden.\n\n1. Hold spikeren med **tanga**.\n2. Slå **lett** til den står av seg selv. Så tar du bort tanga.\n3. Slå litt hardere. Se på **spikeren**, ikke på hammeren.\n4. Ble den bøyd? Den voksne drar den ut, og du tar en ny.\n\nNår alle fem står, kan du trekke garnet mellom dem.", navn: "Fem spikre" },
      { rad: [{ f: tk("spikre", 3), t: "Hold med tang" }, { f: tk("spikre", 2), t: "Ikke for nær hverandre" }] }
    ],
    oppg: [
      { grad: 1, sp: "Hvilket verktøy hører til? Trekk strek.", svar: "Spiker og hammer. Papir og saks. Stoff og nål. Maling og pensel.", f: strekark([[vk("spiker"), vk("hammer")], [papirfig(), vk("saks")], [F.stoffprove("lin"), vk("synaal")], [F.farge(["gul", "rød", "blå"], { slag: "klatt", navn: false }), vk("penselflat")]], [1, 3, 0, 2]) },
      { grad: 2, sp: "Må en voksen være med hele tiden? Sett kryss.", svar: "Ja til sag, drill og limpistol. Nei til limstift og blyant.", f: jn([[vk("ryggsag"), "Sage en planke"], [vk("limstift"), "Lime med limstift"], [vk("drill"), "Bore et hull"], [vk("blyant"), "Tegne med blyant"], [vk("limpistol"), "Lime med limpistol"]]) },
      { grad: 3, sp: "Velg **ett** verktøy. Legg det foran deg, eller se på bildet. Tegn det stort, og tegn en pil til den delen du holder i.", svar: "Hammeren og saga holder du i skaftet eller håndtaket. Det er laget for å passe til hånda.", f: tegn(330), bred: true },
      { grad: 4, sp: "Leo skal pusse en liten bit tre. Den sklir rundt på bordet. Hvilket verktøy kan hjelpe, og hva gjør det?", svar: "En tvinge eller en skrustikke. Den klemmer biten fast, så Leo kan bruke hendene til å pusse." },
      { grad: 5, sp: "Finn opp et verktøy til Selma, som har luffer og ikke fingre. Hva skal det brukes til? Tegn det, og fortell hvordan Selma holder det.", svar: "Kanskje har det en løkke som luffen går inn i, eller et tykt skaft. Prøv å holde noe uten å bruke fingrene, så merker du hva som trengs.", f: tegn(370), bred: true }
    ] },
  { navn: "Noe av tre", ferd: ["kh1-tre"], km: "KM13515", antall: 0,
    inn: [
      "**Tre** har levd. Inni stammen er det ringer. Treet lager omtrent én ny ring for hvert år det vokser. De heter **årringer**.",
      { rad: [{ f: F.bilde("stamme", { navn: ["bark", "aarringer"], anim: false }), t: "Ringene viser omtrent hvor gammelt treet ble." }, { f: tk("pusse", 2), t: "Øverst: langs stripene. Nederst: på tvers." }] },
      "På en planke ser vi ringene som **striper**. Puss alltid **samme vei** som stripene. Pusser du på tvers, blir det riper.",
      { f: arbeid({ tittel: "Trebåten", blir: "en båt som flyter", tid: "2 økter på 45 min", voksen: "som sager og borer", bilde: fig(230, 190, baaten(112, 180, 1), "En trebåt med to seil", 200),
        trenger: [["kloss av furu, **2 × 7 × 15 cm**", fig(90, 90, P("M8 48L24 28H82L70 48Z", TR, 3) + R(8, 48, 62, 16, TR, 0, 3) + P("M70 48L82 28V46L70 64Z", TRM, 3), "Kloss", 90)], ["blompinne, 15 cm", fig(90, 90, strek("M20 76L70 14", S, 9) + strek("M20 76L70 14", TR, 5), "Blompinne", 90)], ["sandpapir, **80** og **120**", vk("sandpapir")], ["stoff eller tykt papir, og saks", F.stoffprove("lin")], ["trelim", vk("limflaske")], ["maling og pensel", F.farge(["rød", "blå"], { slag: "klatt", navn: false })]],
        steg: [["Tegn en **spiss** i den ene enden. Den voksne spenner fast klossen og sager.", BAAT[0]], ["Puss alle kantene. Først med 80, som er grovt. Så med 120, som er finere.", BAAT[1]], ["Den voksne borer et hull i midten, like bredt som pinnen. Det må ikke gå **helt** gjennom.", BAAT[2]], ["Klipp to seil. De må være **kortere** enn masta. Mal dem.", BAAT[3]], ["Lim seilene på masta. Ha en dråpe lim i hullet, og sett masta ned. Vent til limet er tørt.", BAAT[4]], ["Prøv båten i ei balje eller i vasken. Er dere ved sjøen, er en voksen med.", BAAT[5]]],
        ferdig: "du kan stryke hånda over båten uten å kjenne fliser, og den flyter.", galt: "Velter den? Da er masta for høy eller seilene for store. Kort dem litt, og prøv igjen.", ditt: "Slå i fire små spikre, og lag rekkverk av tråd. Skriv navnet på båten.", bytt: "En flat bit drivved er en båt fra før. Et blad kan være seil." }) },
      { f: baatferd() },
      "For mer enn **åtte hundre år** siden bygde noen denne kirken av tre. Den står fremdeles.",
      { f: kunst("borgund") },
      { snakk: "Hvor mange tak er det oppå hverandre? Finn dragehodene. Hva ligner de små trebitene på taket på?", navn: "Se etter" },
      "### G-en er ferdig\n\nBarna pusser G-en til den er glatt som en stein fra stranda. De runde merkene lar de være. «Mer spor», sier Omar.",
      { f: rekka(6) },
      "«HUSLAG», leser Leo.\n\nUna flytter på bokstavene. «Se! **LAG HUS!**»"
    ],
    oppg: [
      { grad: 1, sp: "Hvilken vei skal Leo pusse? Sett kryss ved den riktige.", svar: "Den øverste: samme vei som stripene i treet.", f: ark(1000, 420, [0, 1].map(i => { const y = 110 + i * 200; return R(120, y - 76, 700, 150, TR, 4, 3) + strek([-50, -22, 6, 34, 56].map((d, j) => `M136 ${y + d}q160 ${j % 2 ? 9 : -9} 320 0t340 0`).join(""), TRM, 3) + R(400, y - 40, 140, 78, "#c98f4f", 6, 3) + (i ? strek(`M470 ${y - 50}V${y - 92}M470 ${y + 48}V${y + 90}M456 ${y - 78}l14 -16l14 16M456 ${y + 76}l14 16l14 -16`, BL, 8) : strek(`M390 ${y}H270M550 ${y}H670M288 ${y - 16}l-18 16l18 16M652 ${y - 16}l18 16l-18 16`, BL, 8)) + R(880, y - 30, 60, 60, "#fff", 8, 3); }).join(""), "To planker med striper. På den ene går pilene langs stripene, på den andre på tvers.") },
      { grad: 2, sp: "Hvor mange ringer finner du? Fargelegg annenhver ring.", svar: "Seks ringer rundt prikken i midten. Treet var omtrent seks år.", f: ark(1000, 440, C(500, 220, 212, "#c9a27a", 4) + [190, 160, 130, 100, 70, 40].map(r => C(500, 220, r, "#fff", 3.4)).join("") + C(500, 220, 6, S, 0), "Enden av en stokk med ringer"), bred: true },
      { grad: 3, sp: "Finn fem ting av tre der du er. Tegn dem.", svar: "For eksempel stol, blyant, dør, skje, list, benk eller tre utenfor vinduet.", f: felt(["1", "2", "3", "4", "5"], { h: 250, s: 36 }), bred: true },
      { grad: 4, sp: "Omar tok først fint sandpapir, og så grovt. Båten ble full av riper. Hvorfor?", svar: "Det grove papiret lager riper. Derfor bruker vi det først, og det fine til slutt." },
      { grad: 5, sp: "Hva slags båt ville **du** ha bygd? Tegn den fra siden og ovenfra, og skriv eller fortell hva du trenger.", svar: "Tegn den i samme størrelse som den skal bli, hvis det er plass. Da kan du bruke tegningen til å måle etter.", f: felt(["fra siden", "ovenfra"], { h: 340 }), bred: true }
    ] },
  { navn: "Bygge i skogen", ferd: ["kh1-natur"], km: "KM13520", antall: 0,
    inn: [
      "«Lag hus», sa bokstavene. Så da går klassen til skogen.\n\nPinner, blader, steiner og kongler er også **materialer**. Men skogen er hjemmet til noen, så vi har én regel.",
      { regel: "- Bruk det som **ligger løst** på bakken.\n- **Ikke** ta bark, never eller greiner av trær som lever.\n- Snur du en stein, legger du den tilbake. Noen kan bo under.\n- Ta med tråd, teip og papir hjem igjen.", navn: "Skogregelen" },
      "Folk har alltid bygd med det de hadde rundt seg. Se på disse tre.",
      { rad: [{ f: F.bygg("lavvo", { folk: true }), t: "lavvo" }, { f: F.bygg("gamme", { folk: true }), t: "gamme" }, { f: F.bygg("stabbur", { folk: true }), t: "stabbur" }] },
      "- **Lavvoen** er et samisk telt. Stengene støtter hverandre i toppen, så den er lett å sette opp og ta med seg. Samer bruker lavvo i dag også.\n- **Gammen** er kledd med torv, som holder på varmen. På nordsamisk heter den *goahti*.\n- **Stabburet** er bygd av tømmer og står på stolper. Da kommer ikke musa inn til maten.",
      { f: F.innside("lavvo", { navn: ["stenger", "duk", "rokhull"], anim: false }), t: "Inni en lavvo. Se hvordan stengene møtes." },
      "Å lage noe for hånd av det naturen gir, er en stor del av samisk kultur. På nordsamisk heter det **duodji**. Det kan være kniver, kopper, klær og mye mer, og folk lager og bruker det hver dag.",
      { f: arbeid({ tittel: "Minihytta", blir: "én hytte til noen små", tid: "45 min ute", bilde: fig(220, 190, hytta(110, 180, .98), "En liten hytte av pinner og blader", 200),
        trenger: [["**tre** rette pinner, så lange som armen din", fig(90, 90, pinne("M16 24L76 30", 6) + pinne("M14 46L74 44", 6) + pinne("M18 68L78 62", 6), "Tre pinner", 90)], ["hyssing, en halv meter", vk("garnnoste")], ["blader og småpinner som **ligger løst**", fig(90, 90, lauv(28, 50, OR, 1.5, -20) + lauv(56, 40, GUL, 1.5, 20) + lauv(66, 66, "#8fae5b", 1.4, 60), "Blader", 90)]],
        steg: [["Finn tre pinner som er omtrent **like lange**.", HYTT[0]], ["Legg dem side om side. Surr hyssingen rundt, en hånd fra toppen. Knyt.", HYTT[1]], ["Reis dem opp, og **spre beina**. Nå holder de hverandre oppe.", HYTT[2]], ["Len småpinner mot, og dekk med blader. La det være igjen ei **dør**.", HYTT[3]]],
        ferdig: "hytta står når du blåser på den, og en kongle får plass inni.", galt: "Siger den sammen? Spre beina litt mer, og stikk dem ned i jorda.", ditt: "Hvem flytter inn? Lag beboeren av en kongle, og legg en sti av småstein til døra.", bytt: "Inne kan du bruke blyanter, en strikk og et lommetørkle." }) },
      { f: byen(), t: "En hel by! Selma lurer på hvem som skal ha den i midten." },
      "En kunstner kan lage bilder med bare en **plante** og **sola**. Anna Atkins la tang på et papir som ble blått i sollys. Under planten kom ikke lyset til, så der ble det hvitt.",
      { f: kunst("atkins_alge", { maks: 260 }) },
      { snakk: "Hvor er papiret blått, og hvor er det hvitt? Hvordan ville bildet blitt med hånda di?", navn: "Se etter" },
      { les: "Les selv", tekst: "En liten hytte.\n\nInni er det en mus.\n\nHei, mus!\n\nEr det godt der?" }
    ],
    oppg: [
      { grad: 1, sp: "Hva kan du ta med deg fra skogbunnen? Sett kryss.", svar: "Kongle, stein og et blad som ligger på bakken. Barken på et tre som lever, lar vi være.", f: jn([["🍂", "Blader på bakken"], [vkongle(), "En kongle"], ["🌳", "Bark fra et tre som lever"], [F.stoffprove("stein"), "En liten stein"]]) },
      { grad: 2, sp: "Her er tre pinner. Tegn resten av hytta. Hvem bor der?", svar: "Husk ei dør. Du kan tegne blader, mose, gress eller noe helt annet.", f: smaaplass(), bred: true },
      { grad: 3, sp: "Hvilket hus passer til hvem? Trekk strek.", svar: "Lavvoen passer til den som skal flytte på seg. Gammen er god og varm når det er kaldt. Stabburet passer på maten.", f: strekark([[F.bygg("lavvo"), "t@flytter\nofte"], [F.bygg("gamme"), "t@vil ha det\nvarmt"], [F.bygg("stabbur"), "t@skal gjemme\nmaten for mus"]], [2, 0, 1], { b0: 240, h0: 140, h: 420 }) },
      { grad: 4, sp: "Hvorfor står tre pinner støtt når de er knyttet sammen, men én pinne velter?", svar: "De tre pinnene lener seg mot hverandre og står på tre steder. Den ene har ingen å lene seg mot." },
      { grad: 5, sp: "Lag et bilde på bakken av ting du finner: en spiral, et ansikt eller et mønster. Tegn det her før vinden tar det.", svar: "Tenk på farge og form når du leter. Mange lager bilder ute og lar dem bli der. Da er tegningen eller et foto minnet.", f: tegn(380), bred: true }
    ] }
  ],
  sam: ["Skarpt, varmt eller strøm: en **voksen** er med hele tiden.", "**Spenn fast** det du arbeider med. Hold små spikre med **tang**.", "Puss **samme vei** som stripene. Grovt papir først, så fint.", "Ute bruker vi det som **ligger løst**."] }
];
function papirfig() { return fig(90, 90, R(20, 10, 50, 70, "#fffef8", 2, 3), "Papir", 90); }
function vkongle() { return F.stoffprove("kongle"); }
}];
