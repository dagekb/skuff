/* Mat og helse 1, kapittel 3: Smak og lytt (desember). Smakene og sansene. Skje nummer tre har runde briller: da skjønner barna at den som lager dem, kjenner dem. */
BOKER["mathelse-1"].mer = [...(BOKER["mathelse-1"].mer || []), () => {
const T1 = BOKER["mathelse-1"].v(), { oppskrift, S, P, C, E, R, G, TX, EM, fig, klipp, person, selma, ark, scene, boble, midt, N, mat, rett, red, strek, flate, felt0, damp, U, gerd, hodet, SELM, hode, selhode, folk, kokk, steg, skaal, skje, skjerekke, kjokken, nokler, kort, strekark, kasser, jn, felt, linjer2, ramme, m, rt, k } = T1;
const lys = (x, y, n, b) => [...Array(n)].map((_, i) => C(x - b / 2 + b * i / (n - 1), y + Math.sin(i / (n - 1) * Math.PI) * 12, 4, ["#ffe27a", "#ff9a6a", "#9fe0a0"][i % 3], 1.2)).join("") + strek(`M${x - b / 2} ${y}Q${x} ${y + 24} ${x + b / 2} ${y}`, "#4f6a4a", 1.5);
const gran = (x, y) => G(x, y, 1, R(-6, -16, 12, 18, "#8a5a34", 2) + P("M0 -150L-30 -100H-18L-44 -58H-28L-56 -14H56L28 -58H44L18 -100H30Z", "#2f7a4c") + lys(0, -92, 5, 36) + lys(0, -52, 6, 60) + lys(0, -24, 7, 84));
const kap3 = () => { const l = [["mira", 250, { v: [-24, 14], h: [30, -30], munn: "sur", oye: "lukket" }], ["una", 420, { v: [-34, 12], h: [28, -34], munn: "ler" }], ["omar", 590, { v: [-30, 12], h: [34, 8], munn: "smil" }], ["leo", 752, { v: [-28, -28], h: [30, 12], munn: "tunge", oye: "lukket" }]].map(([n, x, o]) => kokk(n, x, 430, 1.32, o));
  return kjokken({ nr: 2, tid: "jul", ute: gran(110, 172) + G(196, 186, .66, gerd({ v: [-52, -128], h: [26, -104] })) + strek("M160 100Q140 108 126 88", "#4f6a4a", 2), folka: l.map(q => q[0]).join(""), foran: l.map(q => q[1]).join("") + mat("sitron", 292, 402, 54) + red("teskje", 454, 402, 34) + mat("banan", 716, 402, 52), bord: mat("sitron", 200, 560, 100) + mat("honning", 350, 566, 92) + mat("salt", 520, 566, 88) + mat("kakao", 690, 566, 100) + mat("oliven", 830, 560, 80), alt: "Skolekjøkkenet i desember. Barna smaker på sitron, honning, salt og kakao. Ute er det mørkt, og en voksen i blå kjeledress henger lys i et grantre." }); };
/* De fire smakene */
const SM = [["søtt", "banan", "leo", "ler", "lukket", "#ffd3df"], ["surt", "sitron", "mira", "sur", "lukket", "#fff0b0"], ["salt", "oliven", "omar", "rolig", "stor", "#cfe3f8"], ["bittert", "kakao", "una", "trist", "ned", "#dcebc8"]];
const smaker = () => ark(1000, 420, SM.map(([t, i, n, mu, oy, f], j) => { const x = j * 250; return ramme(x + 6, 6, 238, 408, f) + midt(m(i), x + 125, 84, 130, 124) + G(x + 125, 256, 1.5, hode(U[n], { munn: mu, oye: oy })) + TX(x + 125, 388, t, { s: 44 }); }).join(""), "Fire barn smaker: søtt som banan, surt som sitron, salt som oliven og bittert som kakao");
const finnsmak = () => ark(1000, 560, [["søtt", ["honning", "jordbaer", "banan"], "#ffd3df"], ["surt", ["sitron", "rips", "yoghurtnaturell"], "#fff0b0"], ["salt", ["salt", "fetaost", "oliven"], "#cfe3f8"], ["bittert", ["kakao", "rosenkal", "gronnkal"], "#dcebc8"]].map(([t, l, f], i) => ramme(6, i * 140 + 6, 988, 128, f) + TX(120, i * 140 + 84, t, { s: 42 }) + l.map((id, j) => midt(m(id), 370 + j * 240, i * 140 + 70, 170, 108)).join("")).join(""), "Fire rader med mat: søtt, surt, salt og bittert");
const DIPP = [
  steg("laerer", { oye: "ned", v: [-34, 26], h: [26, 12] }, red("skjaerefjol", 150, 238, 180) + [0, 1, 2, 3, 4, 5].map(i => R(96 + i * 11, 184, 8, 36, "#f0803a", 3, 2)).join("") + [0, 1, 2].map(i => R(172 + i * 14, 184, 10, 36, "#a9d67f", 3, 2)).join(""), red("gronnsakskniv", 186, 198, 74), { s: .94, farge: "gronn", alt: "En voksen skjærer gulrot og agurk i staver" }),
  steg("mira", { munn: "tunge", v: [-36, 14], h: [26, -34] }, red("bolle", 150, 232, 130) + E(150, 176, 48, 11, "#fffdf6", 2) + mat("yoghurtnaturell", 250, 226, 66), red("teskje", 180, 144, 40, { snu: 20 }), { farge: "blaa", alt: "Mira smaker på yoghurten" }),
  steg("leo", { munn: "o", oye: "ned", v: [-36, 14], h: [30, -8] }, red("bolle", 150, 232, 130) + E(150, 176, 48, 11, "#fffdf6", 2) + mat("sitron", 252, 222, 70), red("teskje", 186, 176, 44, { snu: -50 }) + strek("M160 158v10M168 154v10", "#e8c21e", 4), { farge: "gul", alt: "Leo har i en teskje sitronsaft" }),
  steg("una", { munn: "ler", v: [-36, 12], h: [30, 6] }, red("bolle", 150, 232, 130) + E(150, 176, 48, 11, "#fffdf6", 2) + mat("salt", 250, 228, 58), red("skje", 178, 184, 50, { snu: 16 }), { farge: "rosa", alt: "Una har i litt salt og rører" })
];
const oliven = () => scene(1000, 380, felt0(0, 0, 1000, 380, "#fdeecb") + felt0(0, 300, 1000, 80, "#d9a05f") + strek("M0 300H1000", S, 2.6) + G(300, 366, 1.45, person("una", { munn: "rolig", oye: "ned", v: [-26, -56], h: [40, -96] })) + mat("oliven", 370, 246, 66) + boble(420, 24, 420, 92, "Jeg liker det ikke … ennå.", { til: [-110, 54], s: 31 }) + G(720, 366, 1.45, selma({ lue: null, munn: "nam", v: [-60, -50], h: [58, -52] })), "Una holder en oliven og sier: Jeg liker det ikke ennå");
/* ---------- Skjea med briller ---------- */
const brilleskje = () => scene(1000, 420, felt0(0, 0, 1000, 420, "#fdeecb") + felt0(0, 320, 1000, 100, "#d9a05f") + strek("M0 320H1000", S, 3) + G(330, 404, 1.55, person("mira", { munn: "o", oye: "stor", v: [-30, -60], h: [56, -112] })) + skje("briller", { s: .92, x: 440, y: 150, snu: 10 }) + [["leo", 620, "ler"], ["una", 760, "o"], ["omar", 896, "ler"]].map(([n, x, mu]) => G(x, 406, 1.25, person(n, { munn: mu }))).join("") + G(130, 388, 1.2, skaal()), "Mira holder en treskje. Øverst er det to runde briller.");
const undersok = () => kort([[(x, y, b, h) => G(x, y + 4, 1.1, hode(U.mira, { oye: "stor", munn: "rolig" })), "Mira ser"], [(x, y, b, h) => G(x, y + 4, 1.1, hode(U.leo, { oye: "lukket", munn: "smil" })), "Leo lukter"], [(x, y, b, h) => G(x, y + 4, 1.1, hode(U.una, { munn: "o" })), "Una hører"], [(x, y, b, h) => G(x, y + 4, 1.1, hode(U.omar, { oye: "lukket", munn: "ler" })), "Omar kjenner"]], { h: 220, s: 33, f: ["#eaf5fb", "#f0f8ea", "#fff6e0", "#fdeeea"], alt: "Fire barn undersøker skjea med hver sin sans" });
const glasset = (x, y, s, n) => G(x, y, s, klipp('<path d="M-34 -96L-27 -4Q0 4 27 -4L34 -96Z"/>', felt0(-40, -100, 80, 110, "#eef6fb") + (n > 0 ? felt0(-40, -40, 80, 50, "#fffdf6") : "") + (n > 1 ? felt0(-40, -66, 80, 27, "#d64a6a") + [-22, -8, 7, 21, -14, 14].map((d, i) => C(d, -52 - (i > 3 ? 8 : 0), 7, i % 2 ? "#5a6bb8" : "#e0506e", 1.6)).join("") : "") + (n > 2 ? felt0(-40, -84, 80, 19, "#d9a566") + [-24, -10, 3, 17, -16, 10, 25].map((d, i) => `<circle cx="${d}" cy="${-76 + (i % 2) * 5}" r="3" fill="#a5723a"/>`).join("") : "")) + P("M-34 -96L-27 -4Q0 4 27 -4L34 -96", "none", 3));
const LAG = [
  steg("omar", { munn: "ler", v: [-22, 16], h: [36, 6] }, P("M96 184Q92 232 104 232H196Q208 232 204 184Z", "#eef6fb") + [[116, 214], [134, 222], [150, 210], [168, 220], [184, 212], [142, 202], [172, 204]].map(([x, y], i) => `<rect x="${x - 7}" y="${y - 5}" width="13" height="9" rx="2" fill="#c98f4f" transform="rotate(${i * 37} ${x} ${y})"/>`).join(""), red("kjevle", 160, 196, 110, { snu: -8 }), { farge: "gul", alt: "Omar knuser knekkebrød i en pose med kjevle" }),
  steg("una", { oye: "ned", v: [-36, 12], h: [30, -10] }, glasset(110, 232, .8, 1) + glasset(170, 232, .8, 1) + glasset(230, 232, .8, 0), red("spiseskje", 214, 168, 54, { snu: 30 }), { farge: "blaa", alt: "Una har yoghurt i glassene" }),
  steg("leo", { munn: "tunge", v: [-42, 2], h: [30, 2] }, glasset(110, 232, .8, 2) + glasset(170, 232, .8, 2) + glasset(230, 232, .8, 1), "", { farge: "rosa", alt: "Leo legger bær oppå yoghurten" }),
  steg("mira", { munn: "ler", v: [-42, -4], h: [30, -4] }, glasset(110, 232, .8, 3) + glasset(170, 232, .8, 3) + glasset(230, 232, .8, 2), "", { farge: "gronn", alt: "Mira drysser knust knekkebrød på toppen" })
];
const sans = { oye: "👁️", ore: "👂", nese: "👃", tunge: "👅", haand: "✋" };
const skjema = (n = 4) => ark(1000, 78 + n * 128, [["maten", 0, 330], ["liker", 330, 170], ["liker det\nikke ennå", 500, 220], ["smaken", 720, 280]].map(([t, x, b]) => R(x + 3, 3, b - 6, 72, "#f3dfb6", 6, 2) + linjer2(x + b / 2, 48, t, 28, 30) + [...Array(n)].map((_, i) => R(x + 3, 78 + i * 128, b - 6, 122, "#fff", 6, 2)).join("")).join(""), "Skjema for smakstest med tomme ruter");
return [
{ navn: "Smak og lytt",
  laer: ["Kjenne smakene søtt, surt, salt og bittert.", "Bruke alle fem sansene når du spiser.", "Smake på noe nytt, og si fra på en vennlig måte."],
  inn: [
    { f: kap3(), t: "Desember på skolekjøkkenet. Hvem har fått noe surt i munnen?" },
    "Det er mørkt når skolen begynner. Men treet utenfor vinduet har fått lys, og på benken står det fire små skåler.",
    "«I dag skal vi ikke lage mat», sier læreren. «I dag skal vi **smake**.»\n\n«Endelig», sier Leo."
  ],
  del: [
  { navn: "Fire smaker", ferd: ["mh1-smaker"], km: "KM13622", antall: [0, 1, 0, 1, 0],
    inn: [
      "Leo får banan. Mira får sitron. Omar får oliven, og Una får en bitte liten klype kakao uten sukker.",
      { f: smaker(), t: "Søtt, surt, salt og bittert. Lag de fire ansiktene selv!" },
      "Tunga er full av noe som heter **smaksløker**. De er så små at du ikke ser dem. De sitter over hele tunga, og alle steder på tunga kan kjenne alle smakene.",
      { gjor: "Se på tunga di i speilet. Den er full av små prikker, og inne i mange av dem sitter smaksløkene.\n\nLegg så litt sitronsaft midt på tunga med en teskje. Legg litt ytterst på tuppen etterpå. Kjente du surt begge stedene?", navn: "Se på tunga" },
      { f: finnsmak(), t: "Mye mat har flere smaker på en gang. Rips er både sure og litt søte." },
      "### Smak til\n\nKokker smaker på maten **mens** de lager den. Det heter å **smake til**.",
      { regel: "- Ha i **litt** om gangen.\n- Rør, og smak med en **ren** skje.\n- Trenger maten mer? Da har du i litt til.\n\nDu kan alltid ha i mer salt. Men du kan ikke ta det ut igjen!", navn: "Slik smaker du til", f: kort([[m("salt"), "1. litt i"], [k("sleiv"), "2. rør"], [k("teskje"), "3. smak"]], { h: 220 }) },
      { f: oppskrift({ tittel: "Grønnsaksdipp", tid: "15 min", voksen: "med kniven", bilde: k("bolle"), ting: [[2, "dl", "yoghurt uten sukker", m("yoghurtnaturell")], [1, "ts", "sitronsaft", m("sitron")], [1, "klype", "salt", m("salt")], [4, "", "gulrøtter", m("gulrot")], [1, "", "agurk", m("agurk")]], utstyr: [["skjærefjøl", k("skjaerefjol")], ["kniv til den voksne", k("gronnsakskniv")], ["bolle", k("bakebolle")], ["rene skjeer", k("teskje")]], steg: [["Vask grønnsakene. Den voksne skjærer dem i staver.", DIPP[0]], ["Ha yoghurten i bollen. **Smak.**", DIPP[1]], ["Rør inn sitronsaften. **Smak igjen.**", DIPP[2]], ["Ha i litt salt, og rør. **Smak.** Når var den best?", DIPP[3]]], tips: "Yoghurt av havre eller soya går like fint hvis noen ikke tåler melk." }) },
      "«Den mangler fisk», sier Selma.",
      "### Ikke ennå\n\nUna smaker på en oliven. Una rynker på nesa.",
      { f: oliven(), t: "«Kan jeg få den?» spør Selma." },
      "**Ennå** er et fint ord. Mange må smake på ny mat flere ganger før de liker den. Det er helt vanlig, og du bestemmer selv hvor mye du vil smake. Det går også an å si: «Den var litt salt for meg.» Da blir ingen lei seg.",
      { feil: "Æsj, det der er ekkelt!", rett: "«Jeg liker det ikke **ennå**.» Kanskje sitter det en ved siden av deg som synes det er det beste i verden." }
    ],
    oppg: [
      { grad: 1, sp: "Hva smaker **søtt**? Sett ring rundt tre ting.", svar: "Honning, banan og jordbær.", f: kort([[m("honning")], [m("sitron")], [m("banan")], [m("salt")], [m("jordbaer")], [m("fetaost")]], { kol: 3, h: 176 }) },
      { grad: 2, sp: "Hvilken smak? Trekk strek.", svar: "Sitron: surt. Oliven: salt. Druer: søtt. Kakao uten sukker: bittert.", f: strekark([[m("sitron"), "t@surt"], [m("oliven"), "t@salt"], [m("drue"), "t@søtt"], [m("kakao"), "t@bittert"]], [2, 0, 3, 1], { s: 40 }) },
      { grad: 3, sp: "Hold en smakstest. Velg fire ting å smake på, gjerne én du aldri har smakt før. Tegn maten, og sett kryss. Hvilken smak kjente du?", svar: "Alle svar er riktige. Prøv gjerne den du ikke likte ennå, en gang til om en uke.", f: skjema(4), bred: true },
      { grad: 4, sp: "Jonas lager suppe og har i en hel skje salt med en gang. Nå smaker den bare salt. Hva kunne Jonas gjort i stedet?", svar: "Jonas kunne hatt i litt salt om gangen, rørt og smakt med en ren skje hver gang. Salt som er i, kan ikke tas ut." },
      { grad: 5, sp: "Finn på en rett som er både **søt** og **sur**. Hva har du i den? Tegn den, og gi den et navn.", svar: "For eksempel yoghurt med honning, eller en kake med sitron og jordbær.", f: felt([""], { h: 300 }), linjer: 1 }
    ] },
  { navn: "Fem sanser", ferd: ["mh1-sansene"], km: "KM13622", antall: [0, 1, 0, 1, 0],
    inn: [
      "Resten av dippen settes i kjøleskapet. Og neste morgen …",
      { f: brilleskje(), t: "«Det er jo brillene **mine**!» sier Mira." },
      "Flette. Krøll. Briller.\n\n«Det er **oss**», hvisker Una. «Den som lager skjeene, kjenner oss.»\n\nOmar blir helt varm i ansiktet. «Da kommer det snart ei til», sier Omar.",
      "Nå må skjea undersøkes skikkelig. Barna bruker **sansene** sine.",
      { f: undersok(), t: "Fire barn, fire sanser. Selma vil bruke den femte." },
      "- Mira ser den samme ringen, og den samme prikken.\n- Leo lukter tre. Og litt … **kaffe**?\n- Una banker skjea i bordet og hører *tokk, tokk*.\n- Omar kjenner at den er pusset helt glatt.\n\n«Jeg kan smake på den», sier Selma og gaper. «NEI!» sier alle.",
      { snakk: "Skjea lukter kaffe. Hva kan det fortelle om den som har laget den?" },
      { f: F.bilde("sansene", { navn: true, anim: false }), t: "Vi bruker alle fem sansene når vi spiser." },
      "- **Synet** ser om bananen er gul eller brun.\n- **Lukten** kjenner at brødet er ferdig.\n- **Hørselen** hører at knekkebrødet knaser.\n- **Følelsen** kjenner om maten er varm, kald, myk eller hard.\n- **Smaken** kjenner søtt, surt, salt og bittert.",
      { f: `<div style="max-width:330px;margin:auto">${F.bilde("tekstur", { navn: true, anim: false })}</div>`, t: "Seks ord for hvordan maten kjennes i munnen." },
      { gjor: "**Dere trenger:** en bit eple og en bit pære til hver.\n\n1. Lukk øynene, og hold deg for nesa.\n2. La en annen gi deg en bit. Tygg. Er det eple eller pære?\n3. Slipp nesa. Hva skjer?\n\n**Hvorfor?** Mye av det vi kaller smak, er egentlig **lukt**. Lukten går opp i nesa fra munnen når vi tygger. Derfor smaker maten lite når du er forkjølet.", navn: "Eple eller pære?", f: kort([[m("eple"), "eple?"], [m("paere"), "pære?"]], { h: 230 }) },
      { f: oppskrift({ tittel: "Yoghurt i tre lag", til: 4, enhet: "glass", tid: "10 min", bilde: fig(120, 130, glasset(60, 122, 1.14, 3), "Et glass med tre lag", 120), ting: [[2, "", "knekkebrød", m("knekkebrod")], [4, "dl", "yoghurt uten sukker", m("yoghurtnaturell")], [2, "dl", "bær", m("bringebaer")]], utstyr: [["ren pose", fig(60, 56, P("M10 8H50L54 50H6Z", "#dff0fa", 3) + strek("M10 16H50", "#4d8fc4", 4), "Pose")], ["kjevle", k("kjevle")], ["4 glass", k("glass")], ["spiseskje", k("spiseskje")]], steg: [["Knus knekkebrødene i posen med kjevla.", LAG[0]], ["Ha **kremet** yoghurt i glassene.", LAG[1]], ["Legg på **saftige** bær.", LAG[2]], ["Dryss på det **sprø** til slutt. Hør når du tygger!", LAG[3]]], tips: "Glutenfritt knekkebrød og yoghurt av soya eller havre går like fint. Frosne bær fra andre land må koke i ett minutt først." }) },
      "Alle knaser. Så legger Omar fra seg skjea.\n\n«Hysj! Hører dere?»\n\n*Klirr, klirr, klirr.*\n\nNoe klirrer ute i gangen. Leo spretter opp og løper til døra. Men gangen er tom.",
      { snakk: "Hva kan klirre slik når noen går? Finn tre ting." },
      { f: skjerekke(3) }
    ],
    oppg: [
      { grad: 1, sp: "Hva bruker du? Trekk strek.", svar: "Se: øyet. Høre: øret. Lukte: nesa. Smake: tunga. Kjenne: hånda.", f: strekark([["t@se", sans.oye], ["t@høre", sans.ore], ["t@lukte", sans.nese], ["t@smake", sans.tunge], ["t@kjenne", sans.haand]], [3, 0, 4, 1, 2], { s: 38, b0: 120, h0: 110 }) },
      { grad: 2, sp: "Er det sprøtt eller mykt? Trekk strek til riktig kasse.", svar: "Sprøtt: knekkebrød, gulrot og eple. Mykt: banan, loff og pannekaker.", f: kasser([m("banan"), m("knekkebrod"), m("gulrot"), m("loff"), m("eple"), rt("pannekaker")], [["sprøtt", "", "#fff0b0"], ["mykt", "", "#ffd9c9"]]), bred: true },
      { grad: 3, sp: "Lukk øynene. La en annen spise noe knasende og noe mykt. Kan du **høre** hva som er hva? Bytt på, og tegn det du hørte best.", svar: "Gulrot, eple og knekkebrød knaser høyt. Banan og yoghurt hører du nesten ikke.", f: felt([""], { h: 260 }) },
      { grad: 4, sp: "Omar er forkjølet og sier at suppa ikke smaker noe. De andre synes suppa smaker mye. Hva har skjedd?", svar: "Nesa til Omar er tett. Mye av smaken kommer fra lukten, og når nesa er tett, kjenner Omar nesten bare det tunga kjenner." },
      { grad: 5, sp: "Gjett maten: «Jeg er rund og rød. Jeg sier knas når du biter i meg. Jeg er saftig, og smaker både søtt og litt surt.» Lag en slik gåte selv. Bruk minst tre sanser.", svar: "Et eple. Din egen gåte kan for eksempel handle om popkorn, sitron eller grøt.", linjer: 3 }
    ] }
  ],
  sam: ["Tunga kjenner **søtt**, **surt**, **salt** og **bittert**, over det hele.", "Å **smake til** er å ha i litt om gangen og smake med en ren skje.", "Vi bruker **fem sanser** når vi spiser: syn, hørsel, lukt, smak og følelse.", "Liker du det ikke? Si: «Jeg liker det ikke **ennå**.»"] }
];
}];
