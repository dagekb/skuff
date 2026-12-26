/* Mat og helse 1, kapittel 5: Fra jord til bord (mai). Hvor maten kommer fra, og hva som skjer med det vi ikke spiser. Barna finner bordet med én krakk i kjelleren og legger kortet der. */
BOKER["mathelse-1"].mer = [...(BOKER["mathelse-1"].mer || []), () => {
const T1 = BOKER["mathelse-1"].v(), { oppskrift, S, P, C, E, R, G, lem, TX, EM, fig, klipp, person, selma, ark, scene, boble, sky, midt, N, mat, rett, red, dyr, strek, flate, felt0, damp, U, gerd, folk, kokk, steg, klokke, skaal, merke, skje, skjerekke, trekrone, kort, strekark, kasser, jn, felt, linjer2, ramme, m, rt, k } = T1;
/* ---------- Skolehagen i mai ---------- */
const bed = (x, y, b, inni) => inni + R(x, y, b, 52, "#a5744a", 5, 3) + strek(`M${x + 6} ${y + 18}h${b - 12}M${x + 6} ${y + 35}h${b - 12}`, "#855a36", 2.4), jord = (x, y, b) => E(x + b / 2, y + 4, b / 2 - 6, 13, "#6b4a30");
const spire = (x, y, s = 1) => G(x, y, s, strek("M0 0Q-1 -12 0 -22", "#4f9a3f", 4) + P("M0 -20C-16 -20 -18 -32 -16 -36C-4 -36 0 -28 0 -20Z", "#7cc04e", 2) + P("M0 -18C14 -18 18 -28 17 -33C5 -33 0 -26 0 -18Z", "#5fae48", 2));
const trillebaar = (x, y) => G(x, y, 1, strek("M-40 -34L-104 -58", S, 9) + strek("M-40 -34L-104 -58", "#d7b27a", 5) + strek("M-24 -14L-38 0", S, 6) + P("M-44 -52Q0 -82 48 -50Z", "#6b4a30") + P("M-54 -52H60L34 -14H-28Z", "#4f9a72") + C(48, -8, 15, "#3a3f4b", 4) + C(48, -8, 5, "#c9ced8", 2));
const skolen = (x, y) => G(x, y, 1, R(-210, -190, 420, 190, "#e9c27a", 3) + P("M-232 -190L-196 -262H196L232 -190Z", "#8a4a3a") + R(-236, -196, 472, 12, "#aeb8c6", 4) + [-170, -90, 40, 120].map(d => R(d, -140, 52, 60, "#cfeaf7", 3) + strek(`M${d + 26} -140v60M${d} -110h52`, S, 2)).join("") + R(-26, -96, 50, 96, "#fff6e5", 3) + strek("M-1 -96V0", S, 2) + C(0, -226, 17, "#fff") + strek("M0 -226v-10M0 -226l7 4", S, 2.4));
const kap5 = () => scene(1000, 620, felt0(0, 0, 1000, 620, "#bfe6fa") + G(160, 74, 1, sky()) + G(470, 50, .8, sky()) + flate("M0 330Q240 296 500 316T1000 300V620H0Z", "#9fd07a") + strek("M0 330Q240 296 500 316T1000 300", S, 2.4) + G(90, 346, 1.35, trekrone(0, 0, 1, "#8fcf6a")) + G(258, 334, 1, trekrone(0, 0, 1, "#f7c6d4")) + skolen(720, 336)
  + G(490, 392, .92, gerd({ v: [-26, -76], h: [44, -72] })) + G(626, 394, .95, trillebaar(0, 0))
  + G(330, 480, 1.22, person("leo", { munn: "ler", v: [-26, -60], h: [40, -80], over: G(48, -86, 1, mat("potet", 0, 20, 44)) })) + G(840, 474, 1.22, person("una", { oye: "ned", v: [-26, -56], h: [36, -60], over: G(48, -66, 1, P("M-20 -24H18L22 16H-24Z", "#4d8fc4") + strek("M20 -6L44 -24", S, 8) + strek("M20 -6L44 -24", "#4d8fc4", 4) + [0, 1, 2].map(i => strek(`M${50 + i * 7} ${-14 + i * 4}v12`, "#4d8fc4", 3)).join("")) }))
  + bed(20, 500, 300, jord(20, 500, 300) + [60, 110, 160, 210, 260].map(x => spire(x, 500)).join("")) + bed(360, 512, 290, jord(360, 512, 290) + [410, 480, 550, 610].map(x => E(x, 510, 17, 9, "#7a553a", 2)).join("")) + bed(690, 500, 290, jord(690, 500, 290) + [730, 785, 840, 895, 945].map(x => spire(x, 500, 1.2)).join(""))
  + G(160, 600, 1.3, person("mira", { munn: "ler", v: [-28, -66], h: [32, -76] })) + G(490, 618, .98, selma({ lue: null, munn: "ler", v: [-56, -40], h: [54, -86] })) + G(790, 604, 1.24, person("omar", { munn: "smil", h: [38, -60] })), "Skolehagen i mai. Barna setter poteter og vanner små spirer. En voksen i blå kjeledress kommer med jord i ei trillebår.");
const selskje = () => scene(1000, 400, felt0(0, 0, 1000, 400, "#fdeecb") + felt0(0, 310, 1000, 90, "#d9a05f") + strek("M0 310H1000", S, 3) + G(330, 392, 1.7, selma({ lue: null, munn: "ler", v: [-64, -96], h: [66, -84] })) + skje("sel", { s: .92, x: 452, y: 130, snu: 12 }) + boble(520, 20, 300, 88, "Den ligner på\nen fisk!", { til: [-120, 50], s: 31 }) + G(670, 392, 1.3, person("leo", { munn: "ler" })) + G(810, 392, 1.3, person("omar", { munn: "ler" })) + G(140, 380, 1.1, skaal()), "Selma holder en treskje. Øverst er det et selhode.");
const opphav = () => kort([[(x, y, b, h) => midt(F.dyr("ku", { tett: true, skygge: false }), x, y, b, h), "ku"], [(x, y, b, h) => midt(F.dyr("hone", { tett: true, skygge: false }), x, y, b, h), "høne"], [(x, y, b, h) => midt(F.dyr("bie", { tett: true, skygge: false }), x, y, b, h), "bie"], [(x, y, b, h) => G(x, y + h / 2, .74, trekrone(0, 0, 1, "#8fcf6a") + [[-26, -104], [20, -92], [-4, -128], [30, -124]].map(([a, c]) => C(a, c, 8, "#d8432a", 2)).join("")), "tre"]], { h: 220 });
/* Smør i glass */
const flotglass = (x, y, s, n) => G(x, y, s, R(-30, -92, 60, 16, "#d8432a", 4, 3) + klipp('<rect x="-34" y="-76" width="68" height="76" rx="12"/>', felt0(-40, -80, 80, 90, "#eef6fb") + (n === 1 ? felt0(-40, -36, 80, 40, "#fffbe8") : felt0(-40, -20, 80, 24, "#f3f1e4") + E(0, -24, 25, 17, "#ffe27a", 2.6))) + R(-34, -76, 68, 76, "none", 12, 3));
const SMOR = [
  steg("mira", { oye: "ned", v: [-40, 6], h: [32, -8] }, flotglass(120, 234, 1.05, 1) + mat("flote", 226, 232, 62), "", { farge: "blaa", alt: "Mira har fløte i et glass til det er halvfullt" }),
  steg("omar", { munn: "ler", v: [-22, -14], h: [22, -14] }, "", flotglass(150, 184, .86, 1) + strek("M96 116q-14 22 0 46M204 116q14 22 0 46M82 126q-8 14 0 28M218 126q8 14 0 28", "#7d5bbe", 4), { farge: "gul", alt: "Omar rister glasset" }),
  steg("laerer", { oye: "ned", v: [-30, -14], h: [30, 4] }, red("sil", 160, 212, 120) + red("bolle", 160, 240, 110) + E(160, 176, 24, 13, "#ffe27a", 2.6), "", { s: .94, farge: "gronn", alt: "En voksen heller av væsken gjennom en sil" }),
  steg("una", { munn: "ler", v: [-36, 12], h: [30, -6] }, red("bolle", 140, 232, 116) + E(140, 184, 34, 16, "#ffe27a", 2.6) + mat("salt", 246, 228, 56), red("teskje", 184, 178, 44, { snu: 20 }), { farge: "rosa", alt: "Una rører litt salt i smøret" })
];
const KARSE = () => { const fat = (inni) => (x, y, b, h) => G(x, y + 34, 1.25, inni + P("M-74 -8H74Q66 16 0 16T-74 -8Z", "#cfe3f8", 3)), pute = E(0, -9, 60, 9, "#fff", 2.4); return kort([[fat(pute), "våt bomull"], [fat(pute + [...Array(16)].map((_, i) => `<circle cx="${-46 + (i * 37) % 92}" cy="${-13 + (i * 5) % 9}" r="2.600" fill="#8a4a2a"/>`).join("")), "strø på frø"], [fat(pute + [...Array(17)].map((_, i) => { const x = -48 + i * 6, h = 30 + (i * 7) % 14; return strek(`M${x} -10V${-h}`, "#9fd07a", 2.4) + C(x - 4, -h - 2, 4, "#5fae48", 1.2) + C(x + 4, -h - 2, 4, "#7cc04e", 1.2); }).join("")), "klipp og spis"]], { h: 210, s: 31, alt: "Karse i tre steg" }); };
// Brødets reise uten tall, i feil rekkefølge
const aaker = (x, y, b, h) => G(x, y + 50, 1, E(0, 0, 74, 12, "#c99a3c") + [-50, -30, -10, 10, 30, 50].map(d => strek(`M${d} 0V-70`, "#c99a3c", 3) + [0, 1, 2].map(i => E(d - 5, -60 - i * 12, 4, 7, "#f0c24a", 1.4) + E(d + 5, -60 - i * 12, 4, 7, "#f0c24a", 1.4)).join("")).join(""));
const molle = (x, y, b, h) => G(x, y + 56, .84, P("M-34 0L-24 -88H24L34 0Z", "#fff6e5") + P("M-30 -88L0 -120L30 -88Z", "#a2493a") + R(-10, -34, 20, 34, "#8a5a34", 3) + `<g transform="translate(0 -84) rotate(20)">` + [0, 90, 180, 270].map(v => `<g transform="rotate(${v})">` + strek("M0 0V-58", S, 4) + R(2, -58, 16, 42, "#fff", 2, 2) + "</g>").join("") + C(0, 0, 5, S, 0) + "</g>");
const ovn = (x, y, b, h) => midt(k("komfyr"), x, y, b, h);
/* ---------- Sorteringen ---------- */
const kjeller = () => scene(1000, 560, felt0(0, 0, 1000, 560, "#a9b0bf") + strek([...Array(6)].map((_, i) => `M0 ${50 + i * 60}H1000`).join("") + [...Array(6)].map((_, r) => [...Array(9)].map((_, i) => `M${(i + (r % 2) / 2) * 125} ${50 + (r - 1) * 60}v60`).join("")).join(""), "#959db0", 3) + felt0(0, 410, 1000, 150, "#7f889c") + strek("M0 410H1000", S, 3) + strek("M620 0V70", S, 4) + P("M570 104Q574 70 620 70Q666 70 670 104Z", "#d8432a", 3) + flate("M574 104L440 440H800L666 104Z", "#ffe9a0", 'opacity=".5"') + C(620, 110, 12, "#fff3b0", 2.4)
  + R(836, 90, 130, 180, "#8a5a34", 4, 3) + strek("M836 150H966M836 210H966", S, 3) + [[856, 146, 34, "#d7b27a"], [900, 146, 44, "#4f9a72"], [936, 206, 40, "#3f86c9"], [872, 206, 26, "#e3b23c"], [900, 266, 40, "#c98f55"]].map(([x, y, h, f]) => R(x, y - h, 24, h, f, 3, 2.2)).join("") 
  + strek("M620 400V500M620 500L560 520M620 500L680 520", S, 16) + strek("M620 400V500M620 500L560 520M620 500L680 520", "#8a5a34", 10) + E(620, 384, 176, 42, "#c98f55", 3.4) + E(620, 376, 176, 42, "#e0aa6a", 3)
  + R(828, 440, 92, 14, "#d7b27a", 5, 3) + strek("M842 454L836 524M906 454L912 524", S, 11) + strek("M842 454L836 524M906 454L912 524", "#d7b27a", 6)
  + red("kopp", 706, 382, 64) + `<g transform="translate(560 366) rotate(76)">${skje("tom", { s: .3 }).replace(TOMTOPP(), "")}</g>` + G(636, 384, 1, R(-30, -8, 26, 9, "#8a5a34", 3, 2.4) + P("M-4 -8H26L32 1H-4Z", "#dfe5ec", 2.4)) + [[500, 392], [526, 402], [590, 408], [660, 406], [560, 536], [640, 546], [590, 528], [700, 534], [676, 550]].map(([x, y], i) => strek(`M${x} ${y}q4 -12 12 -4t-6 6`, "#f3d9a6", 4)).join("")
  + G(120, 540, 1.42, person("leo", { munn: "o", oye: "stor" })) + G(240, 544, 1.42, person("una", { munn: "o", v: [-26, -64], h: [40, -76] })) + G(362, 546, 1.42, person("mira", { oye: "stor", munn: "rolig" })), "Et kjellerrom med et rundt bord og bare én krakk. På bordet ligger det en kniv, en kopp og fliser av tre.");
const TOMTOPP = () => T1.TOPP.tom();
const kjellerovenfra = () => scene(1000, 420, felt0(0, 0, 1000, 420, "#8f98ac") + strek("M0 140H1000M0 280H1000M250 0V420M500 0V420M750 0V420", "#7f889c", 3) + C(420, 180, 134, "#e0aa6a", 5) + C(420, 180, 118, "none", 0, 'stroke="#c98f55" stroke-width="3"') + C(420, 356, 34, "#d7b27a", 4) + C(480, 140, 24, "#fff", 4) + C(480, 140, 16, "#6b4a30", 2) + [[380, 200], [398, 216], [360, 184], [412, 190]].map(([x, y]) => strek(`M${x} ${y}q4 -12 12 -4t-6 6`, "#f7e3b8", 4)).join("") + merke(790, 180, 76, { n: 1, w: 11, f: "#fff" }), "Bordet og krakken sett rett ovenfra, ved siden av merket");
const RED = [
  steg("leo", { munn: "ler", v: [-30, -8], h: [32, 6] }, R(214, 176, 66, 58, "#7cb36a", 6, 3) + E(247, 176, 33, 8, "#4f7f42", 2.6) + TX(247, 216, "mat", { s: 24, f: "#fff" }) + mat("banan", 60, 222, 76), G(138, 172, 1.05, P("M-9 8C-12 -16 -8 -36 0 -42C8 -36 12 -16 9 8Z", "#fff3cf", 2.6) + P("M-10 32C-14 16 -11 6 -10 0H10C11 6 14 16 10 32Q0 40 -10 32Z", "#f5cf3a", 2.6) + P("M-10 0C-22 2 -30 12 -31 26C-21 22 -13 14 -8 6Z", "#f5cf3a", 2.4) + P("M10 0C22 2 30 12 31 26C21 22 13 14 8 6Z", "#f5cf3a", 2.4)), { farge: "gul", alt: "Leo skreller en banan. Ved siden av står dunken til matavfall" }),
  steg("una", { munn: "tunge", v: [-38, 0], h: [34, -6] }, red("miksebolle", 156, 238, 156) + mat("blabaer", 128, 178, 50) + mat("banan", 176, 178, 50) + mat("juice", 252, 232, 56), "", { farge: "blaa", alt: "Una har alt i en høy bolle" }),
  steg("laerer", { oye: "ned", v: [-44, 4], h: [15, -46] }, red("miksebolle", 156, 238, 160) + klipp('<rect x="60" y="60" width="180" height="92"/>', red("stavmikser", 156, 188, 86)), "", { s: .94, farge: "gronn", alt: "En voksen kjører stavmikseren" }),
  steg("omar", { munn: "ler", v: [-44, 2], h: [40, 2] }, [76, 126, 176, 226].map(x => G(x, 234, .82, P("M-22 -64L-17 0H17L22 -64Z", "#e58bb0", 3) + E(0, -64, 22, 5, "#f7b9d2", 2.4))).join(""), "", { farge: "rosa", alt: "Fire glass med smoothie" })
];
const svar = () => fig(1000, 540, `<rect width="1000" height="540" rx="22" fill="#e6b877"/>` + `<g transform="rotate(-2 500 280)">` + R(130, 30, 740, 470, "#fffdf6", 10, 4) + TX(500, 98, "Til deg som lager skjeene", { s: 42 }) + merke(500, 250, 76, { n: 9, w: 11, f: "#3f86c9" }) + TX(500, 432, "Vil du spise med oss?", { s: 38 }) + TX(500, 478, "Hilsen 1B", { s: 32, v: 600 }) + `<circle cx="608" cy="231" r="14" fill="#8a5a2c"/>` + strek("M632 226q24 -20 46 -14", "#8a5a2c", 4) + TX(766, 216, "Ja takk!", { s: 40, f: "#8a5a2c" }) + "</g>", "Kortet er kommet tilbake. Noen har tegnet en brun prikk til og skrevet: Ja takk!", 480);
const skrott = (x, y, b, h) => G(x, y + 6, h / 104, strek("M0 -40Q2 -52 10 -56", "#7a4a24", 5) + P("M-26 -34C-14 -44 14 -44 26 -34C14 -12 14 14 26 34C12 44 -12 44 -26 34C-14 14 -14 -12 -26 -34Z", "#fdf3d6", 3) + P("M-26 -34C-14 -46 14 -46 26 -34C16 -26 -16 -26 -26 -34ZM-26 34C-14 46 14 46 26 34C16 27 -16 27 -26 34Z", "#d8433b", 3) + E(-4, -4, 2.6, 5, "#6b3a1c", 0) + E(5, 5, 2.6, 5, "#6b3a1c", 0));
return [
{ navn: "Fra jord til bord",
  laer: ["Fortelle hvor noe av maten vår kommer fra.", "Lage smør og dyrke karse.", "Sortere avfall, og bruke opp maten."],
  inn: [
    { f: kap5(), t: "Mai i skolehagen. Hva er det barna legger i jorda?" },
    "I desember var barna på skolen før sola. Nå er sola oppe lenge før barna.\n\nI oktober tok 1B opp poteter her. Noen av dem ble spart. I dag går de ned i jorda **igjen**.",
    "«Skal vi grave ned maten?» spør Selma. «Hver potet blir til mange nye», sier Leo. Selma tenker lenge. Så løper Selma etter en fisk."
  ],
  del: [
  { navn: "Hvor kommer maten fra?", ferd: ["mh1-hvorfra"], km: "KM13617", antall: [0, 1, 0, 0, 0],
    inn: [
      "Denne fredagen er det Selma som finner skåla først.",
      { f: selskje(), t: "«Det er **deg**, Selma», sier Leo." },
      "Nå har alle fem hver sin skje. Men kortet ligger fortsatt i sekken til Una.",
      "### Mat har reist\n\nIngenting i kjøleskapet har begynt sitt liv der. Melk kommer fra kua, egg kommer fra høna, honning kommer fra biene, og epler vokser på trær.",
      { f: opphav(), t: "Ku, høne, bie og tre. Hva får vi fra hver av dem?" },
      "Mye mat går gjennom mange hender før den kommer til deg. Se på brødet:",
      { f: F.bilde("kornvei", { navn: true, anim: false }), t: "Fra åkeren til brødskiva. Begynn på 1, og følg pilene." },
      "- **Bonden** sår kornet, og høster det når det er gult.\n- På **mølla** blir kornet malt til mel.\n- På **bakeriet** blir melet til deig, og deigen til brød.\n- I **butikken** kjøper vi brødet.",
      { f: `<div style="max-width:400px;margin:auto">${F.bilde("melkvei", { navn: true, anim: false })}</div>`, t: "Melka reiser også. Hvor mange stopp har den?" },
      "Et **meieri** lager melk om til yoghurt, ost og smør. Smør kan dere også lage selv, med armene!\n\nMen først: Noe mat reiser nesten ikke. **Karse** vokser i vinduet.",
      { gjor: "**Dere trenger:** et fat, bomull eller tørkepapir, karsefrø og vann.\n\n1. Legg våt bomull på fatet, og strø frøene tett utover.\n2. Sett fatet i vinduet. Hold bomullen fuktig **hver dag**.\n3. Etter omtrent en uke kan dere klippe karsen. Den er god på brødskive med smør!", navn: "Dyrk karse", f: KARSE() },
      { f: oppskrift({ tittel: "Smør i glass", til: 1, enhet: "liten bolle", tid: "20 min", voksen: "som hjelper til å riste og helle", bilde: m("smor"), ting: [[2, "dl", "kremfløte", m("flote")], [1, "klype", "salt", m("salt")], ["", "", "kaldt vann", m("vann")]], utstyr: [["glass med tett lokk", k("syltetoyglass")], ["sil", k("sil")], ["bolle", k("bolle")], ["teskje", k("teskje")]], steg: [["La fløten stå litt på benken. Hell den i glasset. Det skal bare være **halvfullt**. Skru lokket godt på.", SMOR[0]], ["Rist i 10 til 15 minutter. Bytt på! Først blir det krem, så blir det en klump.", SMOR[1]], ["Hell av væsken, og skyll klumpen i kaldt vann.", SMOR[2]], ["Rør inn litt salt. Smak på en brødskive.", SMOR[3]]], tips: "Den som ikke tåler melk, kan ha margarin uten melk eller avokado på brødet." }) },
      { tenk: "Du hadde bare fløte i glasset. Hvor kom smøret fra?", svar: "Smøret var i fløten hele tiden. Fløte har mange små dråper av fett. Når du rister lenge, klumper de seg sammen til smør." }
    ],
    oppg: [
      { grad: 1, sp: "Hvor kommer det fra? Trekk strek.", svar: "Ku: melk. Høne: egg. Bie: honning. Tre: eple.", f: strekark([[F.dyr("ku", { tett: true, skygge: false }), m("egg")], [F.dyr("hone", { tett: true, skygge: false }), m("honning")], [F.dyr("bie", { tett: true, skygge: false }), m("eple")], [(x, y) => G(x, y + 62, .8, trekrone(0, 0, 1, "#8fcf6a")), m("melk")]], [2, 3, 0, 1]) },
      { grad: 2, sp: "Bilene har kjørt seg vill! Skriv 1, 2, 3 og 4 i rutene, så brødet kommer fram.", svar: "Fra venstre: 3, 1, 4, 2. Først åkeren, så mølla, så ovnen, og til slutt brødskiva.", f: kort([[ovn, "ovn"], [aaker, "åker"], [rt("brodskiver"), "brødskive"], [molle, "mølle"]], { h: 300, rute: true, s: 31 }) },
      { grad: 3, sp: "Hvilken mat er laget av **melk**? Sett ring rundt fire ting.", svar: "Yoghurt, smør, ost og fløte.", f: kort([[m("yoghurt")], [m("smor")], [m("egg")], [m("hvitost")], [m("juice")], [m("flote")]], { kol: 3, h: 180 }) },
      { grad: 4, sp: "Samuel sier: «Melk kommer fra butikken.» Det er litt riktig. Hva mer må Samuel få vite?", svar: "Butikken selger melka, men den kommer fra kua. Bonden melker kua, en tankbil henter melka, og meieriet har den på kartong." },
      { grad: 5, sp: "Mira har lyst på jordbær i januar. Da vokser det ingen jordbær ute i Norge. Finn to ting Mira kan gjøre.", svar: "Mira kan bruke jordbær som ble frosset i juli, eller vente til sommeren. Mira kan også velge en frukt som finnes nå. Jordbær i butikken om vinteren har reist langt." }
    ] },
  { navn: "Ingenting blir søppel", ferd: ["mh1-sortere"], km: "KM13618", antall: [0, 1, 0, 0, 0],
    inn: [
      "Etter kjøkkendagen er benken full av skall, kartonger og papir.\n\n«Kast det!» sier Leo.\n\n«Hvor da?» sier Mira. «Det er **fem** dunker.»",
      { f: F.bilde("sorteringskjokken", { navn: true, anim: false }), t: "Fem dunker. Fargene kan være annerledes der du bor. Se på merket!" },
      "Når vi **sorterer**, legger vi like ting sammen. Da kan de bli til noe nytt.",
      { f: `<div style="max-width:470px;margin:auto">${F.bilde("avfallblir", { navn: true, anim: false })}</div>`, t: "Se hva avfallet kan bli til!" },
      { feil: "Bananskall er bare søppel.", rett: "Bananskall er **matavfall**. Det kan bli til gass som busser kjører på, og til gjødsel for nye planter." },
      "### Det beste er å spise opp\n\nMat som blir kastet, har brukt jord, vann og mye arbeid til ingen nytte. Derfor er det aller beste å **bruke opp** maten. Rester kan bli til lunsj i morgen, og tørt brød kan ristes. Brune bananer er ekstra søte!",
      { f: oppskrift({ tittel: "Redd bananen", til: 4, enhet: "glass", tid: "10 min", voksen: "med stavmikseren", bilde: rt("smoothie"), ting: [[2, "", "brune bananer", m("banan")], [4, "dl", "bær", m("blabaer")], [3, "dl", "appelsinjuice", m("juice")], [2, "dl", "yoghurt uten sukker", m("yoghurtnaturell")]], utstyr: [["høy bolle", k("miksebolle")], ["desilitermål", k("desilitermal")], ["stavmikser", k("stavmikser")], ["4 glass", k("glass")]], steg: [["Skrell bananene. Skallet er **matavfall**.", RED[0]], ["Ha alt i den høye bollen.", RED[1]], ["Den voksne kjører stavmikseren til alt er glatt.", RED[2]], ["Hell i fire glass. Skål for bananen!", RED[3]]], tips: "Yoghurt av soya eller havre går like fint. Frosne bær fra andre land må koke i ett minutt først." }) },
      "### Døra i kjelleren\n\nAvfallet skal ned i kjelleren. Omar holder døra åpen. Leo, Una og Mira bærer. Der nede er det en dør til, og den står på gløtt.",
      { f: kjeller(), t: "Her er det ingen. Men noen **har** vært her." },
      "Fliser av tre. En kopp som lukter kaffe. Ei lita kniv. Et rundt bord, og én krakk.\n\nMira lukker øynene og ser det ovenfra, slik en fugl gjør.",
      { f: `<div style="max-width:440px;margin:auto">${kjellerovenfra()}</div>`, t: "En ring og en prikk." },
      "«Det var **her**», hvisker Una.\n\nUna tar fram kortet fra sekken og legger det midt på bordet. Så går de helt stille opp igjen til Omar og forteller alt.",
      { snakk: "Tenk på alt dere har funnet ut: skåla, flisene, kaffen, klirringen, bordet. Hvem tror dere det er?" },
      "Neste torsdag ligger kortet i den blå skåla.",
      { f: svar(), t: "Tell prikkene. Det har kommet en til!" },
      { f: skjerekke(5) }
    ],
    oppg: [
      { grad: 1, sp: "Hva er **matavfall**? Sett ring rundt tre ting.", svar: "Potetskrell, muggent brød og epleskrotten.", f: kort([[m("potetskrell")], ["📰"], [m("muggbrod")], [skrott], [k("syltetoyglass")], ["🥫"]], { kol: 3, h: 180 }) },
      { grad: 2, sp: "Sorter for klassen. Trekk strek til riktig dunk.", svar: "Mat: potetskrell. Papir: avis og eske. Plast: flaske. Glass og metall: glass og boks.", f: kasser(["📰", k("syltetoyglass"), m("potetskrell"), "📦", "🥫", "🧴"], [["mat", "", "#bfe3b0"], ["papir", "", "#bcd3f3"], ["plast", "", "#d6c6ee"], ["glass og\nmetall", "", "#b9e0dc"]], { s: 30 }), bred: true },
      { grad: 3, sp: "Hva kan restene bli til? Trekk strek.", svar: "Brune bananer: smoothie. Tørt brød: ristet brød. Kokte poteter: potetmos. Slappe grønnsaker: suppe.", f: strekark([[m("banan"), rt("smoothie")], [m("grovbrod"), k("brodrister")], [m("potet"), rt("potetmos")], [m("gulrot"), rt("suppe")]], [3, 0, 1, 2]) },
      { grad: 4, sp: "Selma vil bare ha to dunker: «fisk» og «ikke fisk». Hvorfor går ikke det så bra?", svar: "Da blir papir, plast, glass og mat blandet sammen. Da er det vanskelig å lage noe nytt av det." },
      { grad: 5, sp: "Lag et merke til matavfallsdunken i klassen, så alle skjønner hva som skal oppi, også de som ikke kan lese. Hva vil du tegne?", svar: "For eksempel et bananskall og et epleskrott. Et godt merke er enkelt og kan forstås uten ord.", f: felt([""], { h: 300 }) }
    ] }
  ],
  sam: ["Maten vår kommer fra **jorda**, **havet**, **skogen** og **dyra**. Mange hjelper til før den er hos oss.", "Korn blir til mel på **mølla**. Melk blir til ost og smør på **meieriet**.", "Når vi **sorterer**, kan avfallet bli til noe nytt.", "Det aller beste er å spise opp maten."] }
];
}];
