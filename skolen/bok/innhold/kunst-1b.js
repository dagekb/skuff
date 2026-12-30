/* Kunst og håndverk 1, kapittel 2 (former og mønster) og 3 (tegne og male). Rammen og sporene er forklart øverst i kunst-1.js. */
BOKER["kunst-1"].mer = [...(BOKER["kunst-1"].mer || []), () => {
const T1 = BOKER["kunst-1"].v(), { S, P, C, E, R, G, lem, TX, EM, fig, klipp, hode, person, selma, ark, tegn, scene, boble, sol, sky, tre, gran, FF, N, midt, staa, strek, flate, felt0, U, pp, hodet, SELM, folk, kokk, steg, pil, ramme, linjer2, kort, strekark, kasser, jn, felt, vk, vt, midtN, tk, kunst,
  RAD, GUL, RO, BL, GR, OR, LI, BOKST, bst, flis, rekka, kassa, doren, gata, pakka, bordet, arkpaa, glass, klatt, pensel, arbeid } = T1;
/* ---------- Kapittel 2: former ---------- */
const FORM = { sirkel: (r, f) => C(0, 0, r, f, 3.4), trekant: (r, f) => P(`M0 ${-r}L${r * 1.05} ${r * .85}H${-r * 1.05}Z`, f, 3.4), kvadrat: (r, f) => R(-r * .9, -r * .9, r * 1.8, r * 1.8, f, 1, 3.4), rektangel: (r, f) => R(-r * 1.35, -r * .7, r * 2.7, r * 1.4, f, 1, 3.4), oval: (r, f) => E(0, 0, r * 1.3, r * .85, f, 3.4) };
const form = (id, f = "#fff", k = 1) => (x, y, b, h) => G(x, y, 1, FORM[id](Math.min(b / 2.8, h / 2.1) * k, f));
const fem = () => kort([["sirkel", GUL], ["trekant", RO], ["kvadrat", BL], ["rektangel", GR], ["oval", OR]].map(([i, f]) => [form(i, f), i]), { kol: 5, h: 220, s: 32, alt: "Sirkel, trekant, kvadrat, rektangel og oval" });
const formgate = () => scene(1000, 440, felt0(0, 0, 1000, 440, "#e3f1fa") + felt0(0, 350, 1000, 90, "#cfe3c0") + strek("M0 350H1000", S, 3) + C(880, 84, 46, GUL, 3.4) + G(150, 90, 1, E(0, 0, 80, 26, "#fff", 3)) + G(560, 70, 1, E(0, 0, 70, 22, "#fff", 3))
  + R(80, 200, 150, 150, "#f2c9a0", 1, 3.4) + P("M60 200L155 100L250 200Z", RO, 3.4) + R(130, 270, 50, 80, "#7d52a8", 1, 3.4) + R(100, 220, 34, 34, "#cfeaf7", 1, 3) + R(178, 220, 34, 34, "#cfeaf7", 1, 3)
  + R(420, 190, 210, 110, BL, 1, 3.4) + R(560, 130, 70, 60, BL, 1, 3.4) + R(572, 142, 46, 40, "#cfeaf7", 1, 3) + C(470, 316, 34, "#5b6078", 3.4) + C(470, 316, 13, "#fff", 3) + C(584, 316, 34, "#5b6078", 3.4) + C(584, 316, 13, "#fff", 3) + R(436, 206, 40, 40, GUL, 1, 3) + R(490, 206, 40, 40, GUL, 1, 3)
  + R(784, 230, 26, 120, "#8a5c38", 1, 3.4) + P("M797 90L880 210H714Z", GR, 3.4) + P("M797 150L896 280H698Z", GR, 3.4) + G(336, 420, .9, person("mira", { munn: "o", v: [-34, -92] })) + G(690, 424, .7, selma({ lue: null, munn: "smil" })), "Et hus, en bil, et tre, ei sol og skyer. Alt er bygd av sirkler, trekanter, kvadrater, rektangler og ovaler.");
const rakett = () => { const w = "#fff", l = 3.4; return ark(1000, 560, C(130, 110, 46, w, l) + C(860, 130, 26, w, l) + C(900, 330, 16, w, l) + C(240, 330, 16, w, l) + P("M500 30L600 170H400Z", w, l) + R(400, 170, 200, 250, w, 1, l) + C(500, 260, 48, w, l) + P("M400 300L310 440H400Z", w, l) + P("M600 300L690 440H600Z", w, l) + R(440, 420, 120, 40, w, 1, l) + P("M460 460L480 540L500 460Z", w, l) + P("M500 460L520 540L540 460Z", w, l) + R(430, 340, 60, 40, w, 1, l) + R(510, 340, 60, 40, w, 1, l), "En rakett av trekanter, sirkler og rektangler, uten farger"); };
const trekanter = () => ark(1000, 330, P("M500 16L700 310H300Z", "#fff6e0", 5) + strek("M400 163H600L500 310Z", S, 5), "En stor trekant som er delt i mindre trekanter", 460);
/* ---------- Kapittel 2: mønster ---------- */
const HJ = (x, y, s, f) => G(x, y, s, P("M0 26C-40 0 -34 -30 -12 -28Q-2 -27 0 -16Q2 -27 12 -28C34 -30 40 0 0 26Z", f, 3)), ST = (x, y, s, f) => G(x, y, s, P([...Array(10)].map((_, i) => { const a = -Math.PI / 2 + i * Math.PI / 5, r = i % 2 ? 13 : 30; return (i ? "L" : "M") + rd(r * Math.cos(a)) + " " + rd(r * Math.sin(a)); }).join("") + "Z", f, 3));
const TEGN = { r: (x, y, s) => G(x, y, s, C(0, 0, 27, RO, 3)), g: (x, y, s) => G(x, y, s, P("M0 -28L30 24H-30Z", GUL, 3)), b: (x, y, s) => G(x, y, s, R(-26, -26, 52, 52, BL, 2, 3)), h: (x, y, s) => HJ(x, y, s, "#ff8fb3"), s: (x, y, s) => ST(x, y, s, GR), "?": (x, y, s) => `<circle cx="${x}" cy="${y}" r="${30 * s}" fill="#fff" stroke="${S}" stroke-width="3" stroke-dasharray="7 7"/>`, F: (x, y, s) => G(x, y, s, FF.fisk(OR)), B: (x, y, s) => G(x, y + 26 * s, s * .56, FF.baat("#d8432a", true)) };
const rader = (l, { h = 116, s = 1.1, alt = "Rader med mønster", ramme: ra = true } = {}) => { const n = Math.max(...l.map(q => q.length)), b = 1000 / n; return ark(1000, l.length * h + 8, l.map((q, i) => (ra ? R(4, 6 + i * h, 992, h - 10, i % 2 ? "#f3f8fd" : "#fffaf0", 14, 2) : "") + [...q].map((c, j) => TEGN[c] ? TEGN[c](b * (j + .5), h * (i + .5) + 1, s * Math.min(1, b / 78)) : "").join("")).join(""), alt); };
const vimpel = (x, y, b, f, inni = "", id = 0) => { const h = b * 1.42; return G(x, y, 1, klipp(`<path d="M${-b / 2} 0H${b / 2}L0 ${h}Z"/>`, felt0(-b / 2, 0, b, h, f) + inni) + P(`M${-b / 2} 0H${b / 2}L0 ${h}Z`, "none", 3)); };
const VMON = [(b, h) => [0, 1, 2, 3, 4].map(i => felt0(-b / 2, h * (.08 + i * .19), b, h * .09, i % 2 ? GUL : RO)).join(""), (b, h) => [0, 1, 2, 3, 4, 5].map(i => [-2, -1, 0, 1, 2].map(j => C(j * b * .24 + (i % 2) * b * .12, h * (.1 + i * .16), b * .055, i % 2 ? RO : BL, 0)).join("")).join(""), (b, h) => [0, 1, 2, 3].map(i => strek(`M${-b / 2} ${h * (.16 + i * .2)}` + "l" + `${b * .125} ${-h * .09}l${b * .125} ${h * .09}`.repeat(1) + ` l${b * .125} ${-h * .09} l${b * .125} ${h * .09} l${b * .125} ${-h * .09} l${b * .125} ${h * .09} l${b * .125} ${-h * .09} l${b * .125} ${h * .09}`, i % 2 ? GR : LI, b * .05)).join("")];
const vimpler = (n = 8, b = 82) => { let u = ""; for (let i = 0; i < n; i++) { const x = 84 + i * (832 / (n - 1)), y = 34 + 34 * Math.sin(Math.PI * i / (n - 1)); u += vimpel(x, y, b, "#fffef8", VMON[i % 2](b, b * 1.42)); } return u; };
const snor = "M4 16Q500 86 996 16";
const vrekke = () => fig(1000, 210, `<rect width="1000" height="210" rx="20" fill="#e3f1fa"/>` + strek(snor, S, 6) + strek(snor, "#d8432a", 3) + vimpler(), "Åtte vimpler på ei snor. Annenhver har striper, og annenhver har prikker.");
const VIMP = [
  steg("", {}, "", `<g transform="translate(96 124)">` + R(-52, -72, 104, 144, "#fffef8", 2, 3) + strek("M-52 0H52", "#5b6078", 3, 'stroke-dasharray="8 7"') + "</g>" + pil("M160 124H190") + R(204, 60, 78, 55, "#fffef8", 2, 3) + R(204, 134, 78, 55, "#fffef8", 2, 3), { benk: 40, farge: "gul", alt: "Et ark deles på midten i to like deler" }),
  steg("", {}, "", R(40, 52, 88, 124, "#fffef8", 2, 3) + strek("M84 52V176", "#5b6078", 3, 'stroke-dasharray="8 7"') + pil("M146 110Q168 92 188 110") + R(206, 52, 44, 124, "#f3ead2", 2, 3) + strek("M206 52V176", S, 5), { benk: 40, farge: "blaa", alt: "Den halve delen brettes på langs" }),
  steg("", {}, "", P("M112 46H176V204Z", "#fffef8", 0) + R(112, 46, 64, 160, "#f3ead2", 2, 3) + strek("M112 46V206", S, 6) + strek("M176 46L112 206", RO, 4, 'stroke-dasharray="9 7"') + vt("saks", 196, 66, 74, { snu: 200 }) + TX(70, 130, "brett", { s: 22 }), { benk: 40, farge: "gronn", alt: "Klipp på skrå fra hjørnet øverst og ned til bretten" }),
  steg("una", { oye: "ned", v: [-34, 26], h: [26, 8] }, vimpel(140, 172, 46, "#fffef8", VMON[0](46, 65)), vt("blyant", 196, 172, 60, { snu: -20 }), { farge: "rosa", alt: "Una tegner striper på en vimpel" }),
  steg("", {}, "", R(60, 70, 180, 14, "#fffef8", 2, 2.6) + strek("M20 84H280", RO, 5) + vimpel(150, 84, 92, "#fffef8", VMON[1](92, 130)) + pil("M240 50Q262 66 242 92"), { benk: 40, farge: "lilla", alt: "Kanten øverst brettes over snora og limes" }),
  steg("leo", { munn: "ler", v: [-62, -56], h: [62, -56] }, "", strek("M40 88Q150 130 260 88", RO, 4) + [0, 1, 2, 3, 4].map(i => vimpel(70 + i * 40, 98 + 12 * Math.sin(Math.PI * i / 4), 28, "#fffef8", VMON[i % 2](28, 40))).join(""), { farge: "gul", s: .98, alt: "Leo henger opp vimpelrekka" })
];
const vinge = (halv = false) => { const ett = P("M-6 -20C-60 -110 -150 -90 -130 -30C-120 6 -60 10 -6 0Z", OR, 3) + P("M-6 4C-60 6 -110 50 -76 84C-46 100 -14 50 -6 14Z", BL, 3) + C(-90, -44, 17, GUL, 2.6) + C(-60, -20, 9, LI, 2.4) + C(-62, 54, 12, GUL, 2.6); return (halv ? "" : `<g transform="scale(-1 1)">${ett}</g>`) + ett + E(0, 10, 9, 46, S, 0) + strek("M-3 -34Q-10 -66 -28 -74M3 -34Q10 -66 28 -74", S, 4); };
const sommerfugl = (x, y, s, halv) => G(x, y, s, vinge(halv));
const SOMM = [
  steg("", {}, "", R(60, 64, 180, 128, "#fffef8", 2, 3) + strek("M150 64V192", "#5b6078", 3, 'stroke-dasharray="8 7"') + pil("M212 46Q150 18 96 44"), { benk: 40, farge: "gul", alt: "Et ark brettes på midten og åpnes igjen" }),
  steg("omar", { oye: "ned", v: [-40, 24], h: [16, 4] }, arkpaa(150, 200, 190, 66) + strek("M150 168V232", "#5b6078", 2.4, 'stroke-dasharray="6 6"') + klatt(OR, 100, 190, 13) + klatt(BL, 104, 214, 11) + klatt(GUL, 132, 198, 8), pensel(178, 184, OR, 30, .9), { farge: "blaa", alt: "Omar legger klatter med maling på den ene halvdelen" }),
  steg("omar", { oye: "ned", v: [-22, 34], h: [22, 34] }, arkpaa(150, 204, 110, 62), "", { farge: "gronn", alt: "Arket er brettet sammen, og Omar stryker utover med flate hender" }),
  steg("omar", { munn: "ler", v: [-60, -6], h: [60, -6] }, "", arkpaa(150, 196, 220, 78) + sommerfugl(150, 192, .42), { farge: "rosa", alt: "Omar åpner arket, og det er en sommerfugl med to like vinger" })
];
const vott = () => ark(1000, 560, `<g transform="translate(0 0)">` + [250, 750].map((x, i) => `<g transform="translate(${x} 0)${i ? " scale(-1 1)" : ""}">` + P("M-110 440V170C-110 60 110 60 110 170V230C130 200 170 200 180 236C186 270 140 320 110 350V440Z", "#fff", 4) + R(-120, 440, 240, 90, "#fff", 10, 4) + strek("M-90 446V524M-60 446V524M-30 446V524M0 446V524M30 446V524M60 446V524M90 446V524M-110 200H110M-110 280H110M-110 360H110", "#b9bfd0", 2.4) + "</g>").join("") + "</g>", "To votter med tomme felt til mønster");
const speilrute = () => { const n = [[3, 0], [2, 1], [3, 1], [1, 2], [2, 2], [0, 3], [1, 3], [3, 3], [2, 4], [3, 4], [2, 5]], s = 62; return ark(1000, 6 * s + 30, [...Array(48)].map((_, i) => { const c = i % 8, r = Math.floor(i / 8), på = n.some(([a, b]) => a === c && b === r); return R(252 + c * s, 14 + r * s, s, s, på ? BL : "#fff", 0, 1.8); }).join("") + strek(`M${252 + 4 * s} 4V${6 * s + 24}`, RO, 6, 'stroke-dasharray="14 10"'), "Et rutenett med en speillinje i midten. Venstre side har blå ruter, og høyre side er tom."); };
/* ---------- Kapittel 3: tegne og male ---------- */
const EPLEST = (id, l) => ark(1000, 340 * Math.ceil(l.length / 3), l.map((t, i) => { const x = (i % 3) * 333, y = Math.floor(i / 3) * 340; return ramme(x + 6, y + 6, 321, 328) + N(F.tegnesteg(id, i + 1, { nr: false }), x + 56, y + 12, 222) + C(x + 36, y + 36, 21, RO, 0) + TX(x + 36, y + 47, i + 1, { s: 30, f: "#fff" }) + linjer2(x + 166, y + 284, t, 28); }).join("") + (l.length % 3 === 2 ? N(vk("blyant"), 770, 340 * Math.ceil(l.length / 3) - 270, 130) + TX(834, 340 * Math.ceil(l.length / 3) - 56, "Nå er det din tur!", { s: 30 }) : ""), "Tegnekurs: " + id + " i " + l.length + " steg");
const unategner = () => scene(1000, 470, felt0(0, 0, 1000, 470, "#cdeaf7") + felt0(0, 210, 1000, 110, "#7fb6d6") + strek("M0 210H1000", S, 2.4) + strek("M60 250q20 -10 40 0t40 0M700 240q20 -10 40 0t40 0M420 270q20 -10 40 0t40 0", "#d9edf7", 4) + felt0(0, 320, 1000, 150, "#c49a68") + strek("M0 320H1000", S, 3) + strek("M0 362H1000M0 410H1000M160 320V362M420 362V410M700 320V362M880 362V410M260 410V470M600 410V470", "#a87d4c", 3) + G(150, 80, 1, sky()) + G(840, 70, .9, sol(28))
  + G(330, 430, 1.55, person("una", { oye: "ned", munn: "tunge", v: [-10, -76], h: [46, -78], over: `<g transform="translate(24 -66) rotate(-12)">` + R(-34, -24, 72, 48, "#fffef8", 3, 2.6) + G(0, 14, .22, selma({ lue: null })) + "</g>" + `<g transform="translate(50 -82) rotate(30)">` + R(-3, -26, 6, 30, GUL, 1, 1.6) + "</g>" })) + G(720, 436, 1.6, selma({ lue: null, munn: "ler", v: [-60, -110], h: [58, -36] })) + boble(480, 30, 230, 80, "Sånn?", { til: [110, 80], s: 36 }), "Una sitter på brygga og tegner. Selma står modell og løfter en luffe.");
const skoen = (tom) => tom;
const slange = () => { const d = "M130 440C60 300 170 170 320 190C500 214 450 380 600 390C740 398 710 200 840 160"; return ark(1000, 520, strek(d, S, 104) + strek(d, "#fff", 96) + E(850, 146, 74, 58, "#fff", 4) + C(868, 128, 9, S, 0) + strek("M922 158l30 14M940 166l16 -10", RO, 5), "En stor slange med tom kropp", 520); };
const lag = n => { const himmel = felt0(0, 0, 300, 240, "#a9d3ec"), bakke = flate("M0 170Q80 140 170 160T300 150V240H0Z", "#8fc47a"), hus = R(100, 96, 96, 84, RO, 1, 3) + P("M84 98L148 44L212 98Z", "#5b5166", 3), det = R(136, 130, 26, 50, GUL, 1, 2.6) + R(108, 112, 20, 22, "#fff", 1, 2.4) + R(170, 112, 20, 22, "#fff", 1, 2.4) + strek([...Array(24)].map((_, i) => `M${(i * 61) % 290 + 6} ${(i * 37) % 130 + 4}l-5 14`).join(""), "#3f78c4", 3) + C(250, 170, 14, OR, 2.6) + strek("M250 184v24", S, 3); return `<svg viewBox="0 0 300 240" class="fig" role="img" aria-label="Maleri, lag ${n}" style="max-width:300px">` + klipp('<rect x="3" y="3" width="294" height="234" rx="10"/>', felt0(0, 0, 300, 240, "#fffef8") + himmel + (n > 1 ? bakke : "") + (n > 2 ? hus : "") + (n > 3 ? det : "")) + `<rect x="3" y="3" width="294" height="234" rx="10" fill="none" stroke="${S}" stroke-width="4"/></svg>`; };
const penselen = () => F.bilde("pensel_deler", { navn: ["hår", "skaft"], anim: false });
const regnmaler = () => bordet({ l: [["omar", 200, { munn: "smil", oye: "ned", v: [-36, 14], h: [34, 0] }], ["leo", 400, { munn: "tunge", oye: "ned", v: [-34, 16], h: [36, 2] }], ["mira", 610, { munn: "smil", oye: "ned", v: [-34, 14], h: [34, 2] }], ["una", 820, { munn: "ler", v: [-34, 8], h: [38, 4] }]], bak: R(300, 24, 400, 170, "#fff", 6, 3) + felt0(312, 36, 376, 146, "#b8c9d6") + strek([...Array(30)].map((_, i) => `M${324 + (i * 83) % 356} ${40 + (i * 47) % 116}l-7 20`).join(""), "#7f9db4", 3) + strek("M500 36V182", "#fff", 8) + strek("M20 120Q80 170 160 120M840 120Q920 170 980 120", RO, 4),
  ting: [190, 400, 610, 820].map((x, i) => arkpaa(x, 412, 176, 82, N(lag(i + 1), -52, -40, 100))).join("") + glass("#cfe6f5", 300, 480, 1) + glass("#e3dcef", 716, 480, 1), foran: [[238, 384, BL], [442, 386, GR], [652, 386, RO], [862, 388, GUL]].map(([x, y, f]) => pensel(x, y, f, 22, 1.05)).join(""), alt: "Fire barn maler ved et langbord. Utenfor vinduet regner det." });
Object.assign(T1, { form, FORM, fem, rader, vrekke, sommerfugl, lag, TEGN, vimpel, VMON, EPLEST, slange });
const papir = (b = 52, h = 74, f = "#fffef8", n = 1) => fig(90, 90, [...Array(n)].map((_, i) => R(45 - b / 2 - (n - 1) * 3 + i * 6, 45 - h / 2 - (n - 1) * 3 + i * 6, b, h, f, 2, 3)).join(""), "Papir", 90);
return [
{ navn: "Former og mønster",
  laer: ["Kjenne fem **former**.", "Bygge en tegning av former.", "Lage et **mønster** og fortelle regelen."],
  inn: [
    { f: pakka("U"), t: "Den neste onsdagen står kassa der igjen." },
    "Nå er det en **U** oppi. Den er laget av små papirbiter: rød, gul, blå, rød, gul, blå. Så stopper det. Resten av rutene er tomme.\n\n«Bitene er **revet**», sier Mira. «Ikke klippet. Rart!»\n\nUna leser lappen høyt. «GJØR MEG FERDIG. Bokstavene er skjeve», sier Una. «Sånn skrev jeg da jeg var fire.»\n\nLeo banker på. Skrittene går bort fra døra, akkurat som sist."
  ],
  del: [
  { navn: "Former overalt", ferd: ["kh1-former"], km: "KM13518 KM13519", antall: 0,
    inn: [
      "En **form** er omrisset av noe. Her er fem former det er godt å kjenne.",
      { f: fem(), t: "Pek på en form, og si navnet." },
      "- En **sirkel** er helt rund.\n- En **trekant** har tre kanter.\n- Et **kvadrat** har fire like lange sider.\n- Et **rektangel** har to lange og to korte sider.\n- En **oval** er rund, men litt strukket. Den ligner på et egg.",
      { f: formgate(), t: "Mira går på formjakt. Hvor mange sirkler finner du?" },
      { gjor: "Gå på **formjakt** hjemme eller på skolen. Finn en ting for hver form. Døra? Klokka? Et egg? Tegn med fingeren rundt kanten før du sier navnet.", navn: "Formjakt" },
      "### Bygg en katt\n\nDet kan være vanskelig å tegne en hel katt. Men en oval og en sirkel får du til! Mange tegninger begynner som former.",
      { rad: [{ f: F.bygdav("katt", { steg: 1 }), t: "1. Formene" }, { f: F.bygdav("katt", { steg: 2 }), t: "2. Sett dem sammen" }, { f: F.bygdav("katt", { steg: 3 }), t: "3. Ansikt og striper" }] },
      { rad: [{ f: F.bygdav("robot", { steg: "alle" }) }, { f: F.bygdav("tog", { steg: "alle" }) }], t: "Hvilke former er roboten og toget bygd av?" },
      "Noen kunstnere bruker nesten bare former. Piet Mondrian malte rette linjer og noen få farger.",
      { f: kunst("mondrian_rute", { h: 290 }) },
      { snakk: "Finn det gule feltet, det blå og det svarte. Er det noe rødt? Hvilken form har hvert felt? Hvordan tror du bildet ville vært hvis det sto rett opp og ned?", navn: "Se etter" }
    ],
    oppg: [
      { grad: 1, sp: "Hvilken form har tingen? Trekk strek.", svar: "Klokka er en sirkel. Teltet er en trekant. Døra er et rektangel. Egget er en oval.", f: strekark([[(x, y) => C(x, y, 50, "#fff", 4) + strek(`M${x} ${y}v-32M${x} ${y}h22`, S, 5) + [0, 90, 180, 270].map(a => `<circle cx="${rd(x + 40 * Math.cos(a * Math.PI / 180))}" cy="${rd(y + 40 * Math.sin(a * Math.PI / 180))}" r="3" fill="${S}"/>`).join(""), form("sirkel", "#eef3fb")], [(x, y) => G(x, y + 50, .74, FF.telt(OR)), form("trekant", "#eef3fb")], [(x, y) => G(x, y + 56, .58, doren("graa")), form("rektangel", "#eef3fb")], [(x, y) => P(`M${x} ${y - 52}C${x + 34} ${y - 52} ${x + 44} ${y + 48} ${x} ${y + 48}C${x - 44} ${y + 48} ${x - 34} ${y - 52} ${x} ${y - 52}Z`, "#fbe3c8", 3), form("oval", "#eef3fb")]], [2, 0, 3, 1]) },
      { grad: 2, sp: "Fargelegg raketten. **Trekanter** blir røde, **sirkler** blir gule og **rektangler** blir blå.", svar: "Det er fem trekanter: spissen, to vinger og to flammer. Planetene og vinduet er sirkler.", f: rakett(), bred: true },
      { grad: 3, sp: "Tegn fisken i ramma. Begynn med ovalen, og ta én form om gangen.", svar: "En oval til kroppen, en trekant til halen, en liten trekant til finnen og en sirkel til øyet. Nå kan du gi den skjell.", f: ark(1000, 640, midt(F.bygdav("fisk", { steg: 1 }), 250, 128, 440, 230) + midt(F.bygdav("fisk", { steg: 3 }), 750, 128, 440, 230) + ramme(5, 262, 990, 372), "Formene til en fisk, den ferdige fisken og en tom ramme"), bred: true },
      { grad: 4, sp: "Hvor mange trekanter er det i figuren? Husk den store!", svar: "Fem: fire små og én stor rundt alle sammen.", f: trekanter(), linjer: 1 },
      { grad: 5, sp: "Finn opp et dyr som ikke finnes. Bruk **tre sirkler, to trekanter** og **ett rektangel**. Hva heter dyret?", svar: "Tell formene til slutt. Alle seks skal være med. Resten bestemmer du.", f: tegn(400), bred: true }
    ] },
  { navn: "Mønster har en regel", ferd: ["kh1-monster"], km: "KM13518", antall: 0,
    inn: [
      "Rød, gul, blå. Rød, gul, blå. Hva kommer nå?\n\nEt **mønster** er noe som gjentar seg. Når du finner det som gjentar seg, har du funnet **regelen**. Da vet du alltid hva som kommer.",
      { f: rader(["rgbrgbrgb", "hshshshsh", "FFBFFBFFB"], { alt: "Tre mønstre: rund, trekant, firkant. Hjerte, stjerne. To fisker og en båt." }), t: "Si regelen høyt for hver rad." },
      { eks: "Finn regelen i den nederste raden.", los: ["Si det du ser: fisk, fisk, båt, fisk, fisk, båt.", "Finn stedet der det begynner på nytt. Det er etter **båten**.", "Regelen er **fisk, fisk, båt**. Etter båten kommer det alltid to fisker."] },
      "Folk har laget mønster så lenge vi vet om. Til venstre er et **åkle**, et teppe som er vevd med ull. Til høyre er et tapet med blader. De ser ut som om de vokser fritt. Men se lenge!",
      { rad: [{ f: kunst("rutevev", { maks: 250 }) }, { f: kunst("morris_pil", { maks: 285 }) }] },
      { snakk: "Følg kanten på en figur i åkleet med fingeren. Den går som ei trapp! Finn så et blad på tapetet som kommer igjen et annet sted. Hvor begynner mønsteret på nytt?", navn: "Se etter" },
      { f: arbeid({ tittel: "Speilsommerfugl", blir: "ett trykk", tid: "15 min", bilde: fig(300, 220, sommerfugl(150, 116, 1), "En sommerfugl med to like vinger", 200),
        trenger: [["ett tykt ark", papir(60, 44)], ["maling i **tre farger**", F.farge(["oransje", "blå", "gul"], { slag: "klatt" })], ["pensel", vk("penselrund")], ["forkle", vk("forkle")]],
        steg: [["Brett arket på midten. Åpne det igjen.", SOMM[0]], ["Mal en **halv** sommerfugl på den ene siden, helt inntil bretten. Bruk våte klatter.", SOMM[1]], ["Brett sammen. Stryk utover med flate hender.", SOMM[2]], ["Åpne sakte. Hei, sommerfugl! Den ene vingen er **speilet** av den andre.", SOMM[3]]],
        ferdig: "de to sidene er like, og fargen er tørr.", galt: "Kom det nesten ingenting på den andre siden? Da var malingen for tørr. Ta på litt til, og brett en gang til.", ditt: "Tegn følehorn og øyne når fargen har tørket. Ble det ikke en sommerfugl? Kanskje ble det et troll." }) },
      { f: arbeid({ tittel: "Vimpelrekka", blir: "2 meter med vimpler", tid: "45 min", voksen: "med snora", bilde: fig(200, 130, `<rect width="200" height="130" rx="12" fill="#e3f1fa"/>` + strek("M2 14Q100 40 198 14", RO, 4) + [0, 1, 2].map(i => vimpel(40 + i * 60, 24 + (i === 1 ? 6 : 0), 50, "#fffef8", VMON[i](50, 71))).join(""), "Tre vimpler på ei snor", 200),
        trenger: [["**fire** ark, A4", papir(52, 74, "#fffef8", 3)], ["2 m hyssing", vk("garnnoste")], ["saks", vk("saks")], ["tusjer eller fargeblyanter", fig(90, 90, [RO, GUL, BL].map((f, i) => `<g transform="translate(${24 + i * 21} 46) rotate(${-8 + i * 8})">` + R(-7, -34, 14, 52, f, 3, 2.6) + P("M-5 18L0 32L5 18Z", f, 2.6) + "</g>").join(""), "Tusjer", 90)], ["limstift", vk("limstift")]],
        steg: [["Del hvert ark på midten. Nå har du **åtte** like biter.", VIMP[0]], ["Brett biten på midten, **på langs**.", VIMP[1]], ["Klipp på skrå, fra hjørnet øverst og **ned til bretten**. Brett ut.", VIMP[2]], ["Velg to mønstre. Lag det ene på fire vimpler og det andre på de fire siste.", VIMP[3]], ["Brett kanten over snora, og lim. La det være omtrent 5 cm mellom hver.", VIMP[4]], ["Annenhver, annenhver, annenhver. Heng dem opp!", VIMP[5]]],
        ferdig: "alle de åtte vimplene henger, og andre kan si regelen din.", galt: "Ble det to små trekanter? Da klippet du fra den siden der arket var åpent nederst. Snu det, så bretten er den lange, rette kanten.", ditt: "Bruk tre mønstre i stedet for to. Eller lag vimpler med bokstaver i navnet ditt.", bytt: "Klipp av gamle blader, kart eller gavepapir. Da er mønsteret der alt." }) },
      "### U-en er ferdig\n\nBarna river papir hele kvelden. Rød, gul, blå. Una setter U-en ved siden av H-en.",
      { f: rekka(2) },
      "«HU», leser Omar.\n\n«HUUU!» sier Leo og prøver å høres ut som et spøkelse."
    ],
    oppg: [
      { grad: 1, sp: "Hva kommer i den siste ruta? Tegn det.", svar: "Øverst: en trekant. Nederst: et hjerte.", f: rader(["rgrgrgr?", "hhshhsh?"], { h: 130, alt: "To mønstre der den siste mangler" }), bred: true },
      { grad: 2, sp: "Ett sted i hver rad mangler det noe. Tegn det som mangler.", svar: "Øverst: en firkant. Nederst: en stjerne.", f: rader(["rgbrg?rgb", "shhs?hshhs".replace("s?h", "?hh").slice(0, 9)], { h: 124, alt: "To mønstre der én figur mangler" }), bred: true },
      { grad: 3, sp: "Lag mønster på vottene. De skal være **like**, for de er et par.", svar: "Den ene votten er speilet av den andre. Tommelen peker hver sin vei, men mønsteret er det samme.", f: vott(), bred: true },
      { grad: 4, sp: "Den røde streken er et speil. Fargelegg rutene på den andre siden, så begge sidene blir like.", svar: "Tell rutene fra den røde streken. En rute som er to skritt til venstre, får en rute som er to skritt til høyre.", f: speilrute(), bred: true },
      { grad: 5, sp: "Finn på en regel med **tre** ting. Tegn mønsteret, men stopp før det er ferdig. Kan en annen fortsette?", svar: "Klarer den andre å fortsette, er regelen tydelig. Klarer den andre det ikke, tegner du en runde til.", f: ark(1000, 300, [0, 1].map(r => [...Array(9)].map((_, i) => R(8 + i * 109.500, 10 + r * 146, 104, 130, "#fff", 10, 2.4)).join("")).join(""), "Atten tomme ruter til mønster"), bred: true }
    ] }
  ],
  sam: ["**Sirkel, trekant, kvadrat, rektangel** og **oval** er fem former.", "Store og vanskelige ting kan bygges av **enkle former**.", "Et **mønster** gjentar seg etter en regel.", "Det som er **speilet**, er likt på begge sider."] },
{ navn: "Tegne og male",
  laer: ["**Se nøye** på det du tegner.", "Begynne med store former og ta detaljene til slutt.", "Male et bilde **lag for lag**."],
  inn: [
    { f: pakka("S"), t: "Den tredje onsdagen. Hva er det brune merket på arket?" },
    "I kassa ligger et ark med **én eneste strek** på. Den svinger seg som en S.\n\nMidt på arket er det en rund, brun **ring**. «Noen har satt koppen sin på tegningen!» sier Mira.\n\nSelma lukter på ringen. «Kaffe», sier Selma. «Det er altså ikke en sel.»"
  ],
  del: [
  { navn: "Se, og så tegne", ferd: ["kh1-tegne"], km: "KM13519", antall: 0,
    inn: [
      "Å tegne er mest å **se**. Una sitter på brygga og ser på Selma. Så ser Una ned på arket. Så opp igjen.",
      { f: unategner(), t: "Una ser opp og ned mange ganger." },
      { regel: "1. **Se lenge.** Hvilke former er det bygd av?\n2. Tegn de **store formene** først, med lett hånd.\n3. Sett dem sammen med en tydelig strek.\n4. Ta de **små tingene** til slutt: øyne, blader, mønster.", navn: "Slik tegner du det du ser" },
      "Leonardo da Vinci tegnet en bjørn for over fem hundre år siden. Tegningen er ikke større enn et postkort.",
      { f: kunst("bjorn", { h: 270 }) },
      { snakk: "Leonardo ombestemte seg! Finn streker som ble feil, og en ekstra labb. Er det lov å la feil streker stå?", navn: "Se etter" },
      "### Tegnekurs: eplet\n\nLegg et eple på bordet. Tegn det steg for steg, og se på det ekte eplet hver gang.",
      { f: EPLEST("eple", ["Lett sirkel", "En grop øverst", "Den andre siden", "Stilk og blad", "Lyst felt og striper"]), stor: true },
      { f: tegn(360, "Eplet mitt") },
      "### Tegnekurs: katten\n\nTo former er nok til å begynne: en **sirkel** til hodet og en stor **dråpe** til kroppen.",
      { f: EPLEST("katt", ["Sirkel og dråpe", "Ører og hode", "Rygg og kropp", "Bein og poter", "Halen", "Øyne, nese og munn"]), stor: true },
      { f: tegn(390, "Katten min. Hva heter den?") },
      { feil: "Tegningen ble ikke helt lik, så den er feil.", rett: "En tegning er ikke et foto. Se på tingen en gang til, finn én ting du ikke la merke til, og tegn den." },
      { gjor: "**Dere trenger:** ett ark, en blyant og en som kan sitte stille.\n\n1. Se på ansiktet til den andre. Du får **ikke** se på arket.\n2. Tegn ansiktet mens du bare ser på den du tegner. Ikke løft blyanten.\n3. Se ned. Nå er det lov å le.\n\nTegningen blir rar. Men du har øvd på det viktigste: å se.", navn: "Tegn uten å se på arket" }
    ],
    oppg: [
      { grad: 1, sp: "I hvilken rekkefølge ble fisken tegnet? Skriv 1, 2, 3 og 4 i rutene.", svar: "Fra venstre: 3, 1, 4, 2. Først ovalen, så kroppen, så halen, og til slutt øyet og skjellene.", f: kort([3, 1, 6, 2].map(n => [F.tegnesteg("fisk", n, { nr: false })]), { h: 320, rute: true }), bred: true },
      { grad: 2, sp: "S-en er en slange! Gi den øye, mønster og kanskje en hatt.", svar: "Her kan du bruke strekene fra kapittel 1 og mønster fra kapittel 2.", f: slange(), bred: true },
      { grad: 3, sp: "Ta av deg en **sko**. Sett den foran deg, og tegn den så stor at den fyller ramma.", svar: "Se etter lissene, sålen og hvor skoen er tykkest. Ble den litt skjev? Det er skoen også.", f: tegn(310), bred: true },
      { grad: 4, sp: "Tegn en sykkel uten å se på noen. Gå så ut og se nøye på en **ekte** sykkel. Tegn den en gang til. Hva oppdaget du?", svar: "De fleste glemmer noe første gang, som pedalene, kjedet eller stanga mellom hjulene.", f: felt(["før jeg så", "etter at jeg så"], { h: 360 }), bred: true },
      { grad: 5, sp: "Tegn Selma. Se på bildet av Selma på brygga, og finn formene selv: Hva er hodet? Hva er kroppen? Hva er halen?", svar: "Hodet er nesten en sirkel. Kroppen er en stor dråpe, og halen er to små blader. Begynn med dem.", f: tegn(310), bred: true }
    ] },
  { navn: "Mal lag for lag", ferd: ["kh1-male"], km: "KM13519", antall: 0,
    inn: [
      "Det regner i Havnegata. 1B sitter inne og maler. Leo malte et hus først og himmelen etterpå. Nå er taket blitt blått!\n\n«Mal det som er **bakerst**, først», sier Mira. «Så venter du til det er tørt.»",
      { f: regnmaler(), t: "Fire malerier som ikke er ferdige. Hvem er kommet lengst?" },
      { regel: "- Ta på **forkle**, og legg gammelt papir på bordet.\n- Dypp bare **hårene** i malingen, og stryk av på kanten.\n- La hvert lag tørke. Tørr maling er matt. Våt maling blinker.\n- Vask penselen til slutt. La den tørke liggende eller med **håret opp**.", navn: "Når vi maler" },
      { rad: [{ f: tk("vaske_pensel", 1), t: "Tørk av" }, { f: tk("vaske_pensel", 2), t: "Vask i lunkent vann" }, { f: tk("vaske_pensel", 3), t: "Tørk med håret opp" }] },
      { f: arbeid({ tittel: "Et hus i regnvær", blir: "ett maleri", tid: "2 økter på 30 min", voksen: "når dere finner fram og rydder", bilde: lag(4),
        trenger: [["ett tykt ark, **A3**", papir(74, 52)], ["maling: **blå, gul, rød, hvit**", F.farge(["blå", "gul", "rød", "hvit"], { slag: "klatt" })], ["bred og smal pensel", vk("penselflat")], ["vann og klut", fig(80, 90, glass("#cfe6f5", 40, 80, 1.3), "Vannglass", 80)], ["forkle", vk("forkle")]],
        steg: [["Mal hele himmelen med **bred** pensel. Bland blått og litt hvitt.", lag(1)], ["Mal bakken. Den kan være grønn, grå eller full av dammer. La alt **tørke**.", lag(2)], ["Mal et hus oppå. Tenk på formene: et kvadrat og en trekant.", lag(3)], ["Når huset er tørt: dør, vinduer og regn med **smal** pensel.", lag(4)]],
        ferdig: "hele arket er dekket, og du kan se hva som er foran, og hva som er bak.", galt: "Rant fargene inn i hverandre? Da var det for vått. La det tørke, og mal oppå. Maling tåler en ny sjanse.", ditt: "Hvem bor i huset? Mal noe i vinduet som røper det.", bytt: "Vannfarger går fint. La da papiret være hvitt der huset skal stå." }) },
      "Harald Sohlberg malte husene på Røros om vinteren. Se på fargene mot den hvite snøen!",
      { f: kunst("roros") },
      { snakk: "Hva er bakerst i bildet? Hva er nærmest oss? Hva tror du ble malt først? Er husene helt rette?", navn: "Se etter" },
      { les: "Les selv", tekst: "Jeg maler et hus.\n\nDet er rødt.\n\nNå regner det.\n\nHuset er vått!" },
      "### S-en er ferdig\n\nS-en er blitt en slange med gule prikker. Kafferingen lar de være. «Den hører med», sier Omar.",
      { f: rekka(3) },
      "Una leser. «H … U … S. **HUS!**»\n\n«Da har vi løst det!» roper Leo.\n\n«Nei», sier Mira. «Vi visste jo at det var et hus.»"
    ],
    oppg: [
      { grad: 1, sp: "Hva maler du først? Skriv 1, 2, 3 og 4 i rutene.", svar: "Fra venstre: 3, 1, 4, 2. Himmelen først, så bakken, så huset, og til slutt de små tingene.", f: kort([3, 1, 4, 2].map(n => [lag(n)]), { h: 300, rute: true }), bred: true },
      { grad: 2, sp: "Hva må du finne fram når du skal male? Sett ring rundt fire ting.", svar: "Pensel, maling, vann og forkle.", f: kort([[vk("penselflat"), "pensel"], [vk("hammer"), "hammer"], [vk("forkle"), "forkle"], [F.farge(["gul", "rød", "blå"], { slag: "klatt", navn: false }), "maling"], [vk("synaal"), "synål"], [(x, y, b, h) => glass("#cfe6f5", x, y + 46, 1.7), "vann"]], { kol: 3, h: 180, s: 32 }) },
      { grad: 3, sp: "Tegn huset **bak** treet. Husk at treet står foran, så du ser ikke hele huset.", svar: "Strekene til huset stopper når de kommer til treet, og fortsetter på den andre siden.", f: ark(1000, 560, R(5, 5, 990, 550, "#fff", 18, 3) + strek("M8 470H992", S, 3) + G(500, 494, 2.7, P("M-9 0C-6 -30 -7 -44 -8 -60H8C7 -44 6 -30 9 0Z", "#fff") + P("M0 -160C34 -162 44 -136 38 -122C62 -112 56 -76 30 -74C18 -58 -18 -58 -30 -74C-58 -76 -62 -112 -38 -122C-44 -140 -30 -160 0 -160Z", "#fff")), "Et stort tre i en tom ramme"), bred: true },
      { grad: 4, sp: "Omar malte en gul sol på en blå himmel som ikke var tørr. Hva skjedde med sola? Hva kan Omar gjøre?", svar: "Gult og blått blandet seg, så sola ble grønn. Omar kan la det tørke og male en ny, gul sol oppå." },
      { grad: 5, sp: "Se ut av vinduet. Hva er **bakerst**, hva er i **midten**, og hva er **nærmest**? Tegn ett lag i hver ramme. Mal det sammen på et stort ark etterpå.", svar: "For eksempel: himmel og fjell bakerst, hus og trær i midten, et gjerde eller en potteplante nærmest.", f: felt(["bakerst", "i midten", "nærmest"], { h: 570 }), bred: true }
    ] }
  ],
  sam: ["Å tegne er mest å **se**.", "**Store former** først, små ting til slutt.", "Mal det som er **bakerst**, først. La det tørke før neste lag.", "**Vask penselen** med en gang, så varer den lenge."] }
];
}];
