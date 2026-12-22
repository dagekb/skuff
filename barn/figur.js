/* ============================================================
   Figuren til barnet, tegnet som SVG

     FIGUR.svg(figur, { uttrykk, storrelse, utsnitt, ro })  -> SVG-tekst

   figur      det barnet har valgt: { kropp:"katt", farge:"bla", hatt:"krone", … } (SKATT.profil().figur).
              undefined, tomme felt og ukjente navn er lov: da brukes standardfiguren.
   uttrykk    "glad" (standard), "hurra", "tenker", "trist", "vink" eller "sover"
   storrelse  bredden i punkter (eller «100%»). Høyden følger med (forhold 5 : 6).
   utsnitt    "hode", "hel" (standard) eller «x y b h» i tegningens egne mål (200 x 240)
   ro         true = ingen bevegelse (små bilder i lister)

   Filen står på egne ben, så de andre spillene kan laste bare den.
   Alt slås opp i listene under, så ingenting av det som er lagret, havner rått i SVG-en.
   Skjelettet er likt for alle kroppene (hodet, øynene og kroppen står på samme sted): derfor
   passer alle hatter, briller og klær på alle.
   ============================================================ */
const FIGUR = (() => {
  const INK = "#1d1a2f", N = 'stroke="none"';
  const p = (d, f, x) => `<path d="${d}" fill="${f || "none"}" ${x || ""}/>`;
  const c = (x, y, r, f, a) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f || "none"}" ${a || ""}/>`;
  const e = (x, y, rx, ry, f, a) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${f || "none"}" ${a || ""}/>`;
  const r = (x, y, b, h, rx, f, a) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${rx}" fill="${f || "none"}" ${a || ""}/>`;
  const speil = s => `<g transform="matrix(-1 0 0 1 200 0)">${s}</g>`;
  const begge = s => s + speil(s);
  const g = (s, a) => `<g ${a}>${s}</g>`;
  const stjerne = (x, y, R, f, a, hull = .48) => {
    let d = "";
    for (let i = 0; i < 10; i++) { const v = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? R * hull : R; d += (i ? "L" : "M") + (x + q * Math.cos(v)).toFixed(1) + " " + (y + q * Math.sin(v)).toFixed(1); }
    return p(d + "Z", f, a);
  };
  const hjerte = (x, y, s, f, a) => p(`M${x} ${y + s * .9}C${x - s * 1.5} ${y - s * .1} ${x - s * .9} ${y - s * 1.1} ${x} ${y - s * .35}C${x + s * .9} ${y - s * 1.1} ${x + s * 1.5} ${y - s * .1} ${x} ${y + s * .9}Z`, f, a);

  /* ---------- Farger: [hovedfarge, mørkere, lys (mage og snute)] ---------- */
  const FARGE = {
    mint: ["#5fd6b4", "#38b293", "#d8fbef"], bla: ["#5ab0ff", "#2f86dc", "#dcefff"], oransje: ["#ff9f45", "#e07a1c", "#ffe9cf"],
    rosa: ["#ff8fc4", "#e0609f", "#ffe3f0"], gul: ["#ffd23f", "#e5a91a", "#fff6cf"], gronn: ["#6fce5a", "#46a434", "#e3f9d8"],
    lilla: ["#a98bff", "#7f5de0", "#ece4ff"], rod: ["#ff6a55", "#d9432f", "#ffe0d8"], brun: ["#c08a5b", "#94633a", "#f6e2cc"],
    hvit: ["#f7f7fb", "#cfd2e2", "#ffffff"], gra: ["#a9b3c6", "#7c879d", "#eef1f7"], svart: ["#4a4763", "#2f2c47", "#cdcbe0"],
    turkis: ["#2fd0de", "#149dab", "#d2f8fb"], fersken: ["#ffc09a", "#ec936a", "#fff0e4"],
    gull: ["url(#G)", "#c98a00", "#fff3bf"], regnbue: ["url(#R)", "#8f6be0", "#ffffff"], galakse: ["url(#K)", "#251a5e", "#cfc4ff"], is: ["url(#I)", "#6db7e6", "#f4fcff"]
  };
  const HARFARGE = { brun: "#7a4a2a", gul: "#ffd257", svart: "#35304c", rod: "#e2532d", rosa: "#ff7ab8", bla: "#3f8dff", gronn: "#43c46b", lilla: "#9b6bff", hvit: "#f3f1fa", regnbue: "url(#R)" };

  // Overganger får eget navn per tegning, ellers blander nettleseren dem når flere figurer står på samme side.
  let lopenr = 0;
  const DEFS = `<linearGradient id="G" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff1a0"/><stop offset=".45" stop-color="#ffc61f"/><stop offset=".7" stop-color="#ffe680"/><stop offset="1" stop-color="#f0a000"/></linearGradient>
<linearGradient id="R" gradientUnits="userSpaceOnUse" x1="30" y1="30" x2="170" y2="215"><stop offset="0" stop-color="#ff7a6b"/><stop offset=".22" stop-color="#ffb347"/><stop offset=".42" stop-color="#ffe45c"/><stop offset=".6" stop-color="#7fe08a"/><stop offset=".8" stop-color="#69b8ff"/><stop offset="1" stop-color="#b48cff"/></linearGradient>
<linearGradient id="K" gradientUnits="userSpaceOnUse" x1="40" y1="30" x2="160" y2="210"><stop offset="0" stop-color="#3a2a8c"/><stop offset=".5" stop-color="#8a3fb8"/><stop offset="1" stop-color="#2c5cc4"/></linearGradient>
<linearGradient id="Q" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ff7a6b"/><stop offset=".3" stop-color="#ffe45c"/><stop offset=".6" stop-color="#7fe08a"/><stop offset="1" stop-color="#69b8ff"/></linearGradient>
<linearGradient id="I" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#eafaff"/><stop offset="1" stop-color="#8fd6ff"/></linearGradient>`;

  /* ---------- Skjelettet ---------- */
  const HODE = "M100 44C134 44 155 64 155 93C155 122 134 140 100 140C66 140 45 122 45 93C45 64 66 44 100 44Z";
  const KROPP = "M72 134C82 128 118 128 128 134C136 148 139 170 135 192C126 205 74 205 65 192C61 170 64 148 72 134Z";
  const ARM = {   // [venstre arm, venstre hånd, høyre arm, høyre hånd]
    ned: ["M74 148Q54 156 46 176", [46, 176], "M126 148Q146 156 156 172", [156, 172]],
    opp: ["M74 150Q46 142 32 116", [32, 116], "M126 150Q154 142 168 116", [168, 116]],
    vink: ["M74 148Q54 156 46 176", [46, 176], "M126 150Q154 144 166 120", [166, 120]],
    tenk: ["M74 150Q50 170 74 172", [82, 146], "M126 148Q146 156 156 172", [156, 172]]
  };

  /* ---------- Kroppene ---------- */
  // Hver får F = [farge, mørk, lys] og svarer med biter: hale (bak alt), ore (bak hodet), hode, ansikt (oppå hodet), mage, ben, nese.
  const kattOre = F => begge(p("M52 78L47 34Q48 28 54 31L88 52Z", F[0]) + p("M57 64L54 44L72 54Z", "#ff9fbe", N));
  const KROPPER = {
    klump: F => ({ hale: "", ore: "", ansikt: e(68, 66, 7, 5, F[1], N + ' opacity=".45"') + e(82, 57, 4, 3, F[1], N + ' opacity=".45"'), mage: e(100, 172, 22, 20, F[2], N) }),
    katt: F => ({ hale: p("M130 190C160 200 172 178 162 158C158 150 150 152 152 160C156 174 146 180 130 176Z", F[0]), ore: kattOre(F),
      ansikt: begge(p("M52 104L34 100M53 112L36 114", "", 'stroke-width="2.5"')) + p("M92 50L94 60M100 48L100 60M108 50L106 60", "", `stroke="${F[1]}" stroke-width="4"`), nese: p("M95 101H105L100 107Z", "#ff7fa5", 'stroke-width="2.5"'), mage: e(100, 174, 20, 20, F[2], N) }),
    bamse: F => ({ hale: "", ore: begge(c(60, 58, 17, F[0]) + c(60, 58, 9, F[2], N)), ansikt: e(100, 113, 24, 17, F[2], N), nese: e(100, 103, 7, 5, INK, N), mage: e(100, 172, 23, 22, F[2], N) }),
    kanin: F => ({ hale: c(136, 188, 12, F[2]), ore: begge(g(e(78, 36, 13, 32, F[0]) + e(78, 38, 6, 22, "#ffb3cf", N), 'transform="rotate(-8 78 60)"')), ansikt: "", nese: p("M95 101H105L100 107Z", "#ff7fa5", 'stroke-width="2.5"'), mage: e(100, 172, 21, 21, F[2], N) }),
    rev: F => ({ hale: p("M128 192C160 208 186 180 174 146C166 158 152 156 142 164Z", F[0]) + p("M174 146C166 156 160 157 154 159C164 168 172 172 177 168C178 160 177 152 174 146Z", "#fff"), ore: begge(p("M50 82L42 28Q44 22 50 26L90 52Z", F[0]) + p("M56 62L51 38L73 53Z", INK, N)),
      ansikt: p("M46 96C62 98 78 104 90 118Q96 126 100 126Q104 126 110 118C122 104 138 98 154 96C153 122 132 139 100 139C68 139 47 122 46 96Z", "#fff", N), nese: e(100, 106, 7, 5, INK, N), mage: e(100, 174, 20, 21, "#fff", N) }),
    robot: F => ({ hode: r(46, 48, 108, 90, 24, F[0]), hale: "", ore: p("M100 48V28", "") + c(100, 24, 7, "#ff4f3b") + begge(r(34, 78, 16, 32, 6, F[1])), ansikt: r(58, 66, 84, 60, 18, F[2], N + ' opacity=".75"') + begge(c(54, 56, 2.6, F[1], N) + c(54, 130, 2.6, F[1], N)),
      mage: r(80, 154, 40, 30, 6, "#2b2740", 'stroke-width="3"') + p("M84 170H91L95 161L101 178L106 166L109 170H116", "", 'stroke="#5dffb0" stroke-width="2.5"') + c(74, 146, 2.5, F[1], N) + c(126, 146, 2.5, F[1], N) }),
    drage: F => ({ hale: begge(p("M70 150C50 116 22 118 10 134C22 134 22 144 20 152C30 146 36 152 36 162C46 154 58 160 70 172Z", F[1])) + p("M130 188C160 200 176 184 170 166L162 168L172 150L186 164L177 166C184 196 156 214 126 200Z", F[0]), ore: begge(p("M58 66C44 58 40 44 44 30C52 40 66 44 76 50Z", "#fff3c9")) + p("M88 48L94 32L100 46L106 32L112 48Z", F[1]),
      ansikt: begge(c(92, 104, 2.2, INK, N)), mage: p("M82 144Q100 136 118 144Q124 170 116 194Q100 200 84 194Q76 170 82 144Z", F[2], N) + p("M81 156Q100 162 119 156M80 169Q100 175 120 169M81 182Q100 188 119 182", "", `stroke="${F[1]}" stroke-width="2.5"`) }),
    blekksprut: F => ({ hode: p("M100 36C140 36 156 66 153 98C151 124 132 140 100 140C68 140 49 124 47 98C44 66 60 36 100 36Z", F[0]), hale: "", ore: "", ansikt: c(74, 58, 6, F[1], N + ' opacity=".5"') + c(88, 50, 4, F[1], N + ' opacity=".5"') + c(128, 62, 5, F[1], N + ' opacity=".5"'), mage: "",
      ben: p("M66 186C52 196 56 214 42 216C32 217 32 226 42 226C62 228 68 212 76 204C74 216 72 228 84 229C96 229 92 216 100 206C108 216 104 229 116 229C128 228 126 216 124 204C132 212 138 228 158 226C168 226 168 217 158 216C144 214 148 196 134 186Z", F[0]) + begge(c(58, 214, 2.5, F[2], N) + c(66, 205, 2.5, F[2], N) + c(82, 218, 2.5, F[2], N)) }),
    panda: F => ({ kroppsfarge: "#fbfbff", lem: F[1], hode: p(HODE, "#fbfbff"), hale: "", ore: begge(c(59, 56, 17, F[1])), ansikt: begge(g(e(79, 94, 17, 20, F[1], N), 'transform="rotate(24 79 94)"')), nese: e(100, 106, 6, 4.5, INK, N), mage: p("M66 146Q100 160 134 146L130 135Q100 126 70 135Z", F[1], N) }),
    pingvin: F => ({ hale: "", ore: "", ansikt: p("M100 72C108 58 146 60 146 94C146 122 126 136 100 136C74 136 54 122 54 94C54 60 92 58 100 72Z", "#fff", N), nese: p("M90 101Q100 95 110 101Q100 113 90 101Z", "#ff9a1f", 'stroke-width="2.5"'), mage: p("M80 140Q100 132 120 140Q128 168 120 194Q100 202 80 194Q72 168 80 140Z", "#fff", N), fot: "#ff9a1f" }),
    monster: F => ({ hode: pelsHode(F[0]), hale: "", ore: begge(p("M64 62C48 56 42 42 46 28C56 32 72 40 80 52Z", "#fff3c9")), ansikt: "", mage: p("M80 160L86 168L92 160L98 168L104 160L110 168L118 160", "", `stroke="${F[1]}" stroke-width="3.5"`) + p("M78 176L84 184L90 176L96 184L102 176L108 184L114 176L120 184", "", `stroke="${F[1]}" stroke-width="3.5"`) }),
    dino: F => ({ hale: p("M126 194C156 204 180 200 192 184C178 190 160 180 138 170Z", F[0]) + p("M146 178L152 166L160 182ZM162 184L170 174L175 187Z", F[1], 'stroke-width="3"'), ore: p("M52 80L36 74L48 60L38 44L58 48L60 28L78 42L88 20L100 40L112 20L122 42L140 28L142 48L162 44L152 60L164 74L148 80Z", F[1]),
      ansikt: begge(c(93, 104, 2.2, INK, N)) + c(66, 72, 4, F[1], N + ' opacity=".55"') + c(76, 62, 3, F[1], N + ' opacity=".55"') + c(134, 70, 4, F[1], N + ' opacity=".55"'), mage: e(100, 172, 22, 23, F[2], N) }),
    love: F => ({ hale: p("M130 190C156 196 168 180 164 160", "", `stroke="${INK}" stroke-width="11"`) + p("M130 190C156 196 168 180 164 160", "", `stroke="${F[0]}" stroke-width="5"`) + c(164, 154, 9, F[1]), ore: manke(F[1]) + begge(c(64, 54, 12, F[0]) + c(64, 54, 6, F[2], N)), ansikt: e(100, 113, 22, 16, F[2], N), nese: p("M93 100H107L100 108Z", INK, N), mage: e(100, 172, 20, 21, F[2], N) }),
    ape: F => ({ hale: p("M130 188C162 196 174 172 160 158C150 150 142 162 150 168", "", `stroke="${INK}" stroke-width="12"`) + p("M130 188C162 196 174 172 160 158C150 150 142 162 150 168", "", `stroke="${F[0]}" stroke-width="5.5"`), ore: begge(c(45, 92, 16, F[0]) + c(45, 92, 8.5, F[2], N)), ansikt: p("M100 72C112 58 142 66 142 92C142 100 138 104 136 108C140 126 122 135 100 135C78 135 60 126 64 108C62 104 58 100 58 92C58 66 88 58 100 72Z", F[2], N), nese: begge(c(96, 105, 1.8, INK, N)), mage: e(100, 172, 21, 21, F[2], N) }),
    gris: F => ({ hale: p("M132 184C146 188 150 176 142 174C136 173 136 184 148 184C158 184 158 172 156 168", "", 'stroke-width="4"'), ore: begge(p("M52 74C40 56 42 42 50 36C62 36 74 44 82 54Z", F[0]) + p("M56 64C51 54 52 48 55 46C62 47 68 52 72 56Z", F[1], N)), ansikt: "", nese: e(100, 105, 14, 9.5, F[1], 'stroke-width="3"') + begge(e(95, 105, 2.4, 3.6, INK, N)), munnNed: 6, mage: e(100, 172, 21, 21, F[2], N) }),
    enhjorning: F => ({ hale: p("M130 184C160 178 178 192 172 218C164 212 156 212 150 218C152 204 142 200 130 200Z", "#ff8fc4") + p("M140 190C158 190 164 200 162 214", "", 'stroke="#8fd3ff" stroke-width="5"'), ore: begge(p("M58 68L50 36Q56 30 82 50Z", F[0]) + p("M62 60L58 45L73 53Z", "#ffb3cf", N)) + p("M92 48L100 8L108 48Z", "#ffd257") + p("M95 36L107 32M97 24L104 21", "", 'stroke-width="2.5"'),
      ansikt: p("M100 45C84 44 66 50 58 62C70 60 74 66 72 74C82 66 92 64 100 45Z", "#ff8fc4", 'stroke-width="3"') + p("M100 45C92 48 84 54 80 62C90 62 98 56 100 45Z", "#8fd3ff", N), nese: begge(c(95, 106, 1.8, INK, N)), mage: e(100, 172, 21, 21, F[2], N) })
  };
  function pelsHode(f) {
    let d = ""; const n = 22;
    for (let i = 0; i < n * 2; i++) { const v = i * Math.PI / n - Math.PI / 2, q = i % 2 ? 1 : 1.13; d += (i ? "L" : "M") + (100 + 53 * q * Math.cos(v)).toFixed(1) + " " + (92 + 47 * q * Math.sin(v)).toFixed(1); }
    return p(d + "Z", f);
  }
  function manke(f) {
    let s = "";
    for (let i = 0; i < 14; i++) { const v = i * Math.PI / 7; s += c((100 + 56 * Math.cos(v)).toFixed(1), (90 + 50 * Math.sin(v)).toFixed(1), 16, f); }
    return s + e(100, 90, 58, 52, f, N);
  }

  /* ---------- Mønster på kroppen (klippes til hodet og kroppen) ---------- */
  const spredt = f => [[62, 70], [90, 56], [122, 60], [146, 82], [54, 98], [76, 124], [128, 126], [148, 110], [76, 150], [98, 162], [122, 152], [82, 182], [110, 188], [130, 176], [66, 166]].map(([x, y], i) => f(x, y, i)).join("");
  const MONSTER = {
    ingen: () => "",
    prikker: F => spredt((x, y, i) => c(x, y, i % 3 ? 4.5 : 6.5, F[1], N + ' opacity=".55"')),
    striper: F => p("M44 66Q56 70 64 64M42 84Q54 90 66 84M44 104Q54 108 62 104M156 66Q144 70 136 64M158 84Q146 90 134 84M156 104Q146 108 138 104M60 154Q72 160 80 154M60 172Q72 178 80 172M140 154Q128 160 120 154M140 172Q128 178 120 172", "", `stroke="${F[1]}" stroke-width="7" opacity=".7"`),
    stjerner: () => spredt((x, y, i) => stjerne(x, y, i % 3 ? 5.5 : 7.5, "#fff3a8", N + ' opacity=".9"')),
    hjerter: () => spredt((x, y, i) => hjerte(x, y, i % 3 ? 5 : 6.5, "#ff5d8f", N + ' opacity=".75"')),
    skjell: F => { let s = ""; for (let y = 50; y < 200; y += 13) for (let x = 40 + (y % 2 ? 9 : 0); x < 165; x += 18) s += `M${x} ${y}a9 9 0 0 0 18 0`; return p(s, "", `stroke="${F[1]}" stroke-width="2.2" opacity=".5"`); },
    lyn: () => spredt((x, y) => p(`M${x + 2} ${y - 7}L${x - 4} ${y + 1}H${x}L${x - 2} ${y + 7}L${x + 5} ${y - 2}H${x + 1}Z`, "#ffe45c", 'stroke-width="1.4"')),
    konfetti: () => spredt((x, y, i) => r(x - 4, y - 2, 8, 4.5, 2, ["#ff4f3b", "#ffd23f", "#1fb5a8", "#5ab0ff", "#ff8fc4"][i % 5], N + ` transform="rotate(${i * 47} ${x} ${y})"`))
  };

  /* ---------- Øynene ---------- */
  // u = uttrykket. Pupillene flytter seg når figuren tenker eller er lei seg.
  const blikk = u => u === "tenker" ? [3, -4] : u === "trist" ? [0, 4] : [0, 0];
  const lukket = (x, opp) => p(opp ? `M${x - 10} 96Q${x} 82 ${x + 10} 96` : `M${x - 10} 92Q${x} 102 ${x + 10} 92`, "", 'stroke-width="4.5"');
  const oye = (x, u, rx, ry, pr, far) => { const [a, b] = blikk(u); return e(x, 92, rx, ry, "#fff", 'stroke-width="3"') + c(x + a, 93 + b, pr, far || INK, N) + (far ? c(x + a, 93 + b, pr * .55, INK, N) : "") + c(x + a + pr * .35, 93 + b - pr * .4, pr * .34, "#fff", N); };
  const to = f => f(79) + f(121);
  const OYNE = {
    prikker: u => { const [a, b] = blikk(u); return to(x => e(x + a, 93 + b, 6.5, 8.5, INK, N) + c(x + a + 2, 90 + b, 2.4, "#fff", N)); },
    runde: u => to(x => oye(x, u, 12.5, 13.5, 8)),
    store: u => to(x => oye(x, u, 15, 17, 11, "#6b4a2b") + c(x - 5, 100, 2, "#fff", N)),
    bla: u => to(x => oye(x, u, 13, 14, 8.5, "#3f9cff")),
    gronne: u => to(x => oye(x, u, 13, 14, 8.5, "#35b86a")),
    vipper: u => to(x => oye(x, u, 13, 14, 8.5, "#9b5cff")) + begge(p("M68 84L60 78M71 80L65 72M76 78L73 69", "", 'stroke-width="3"')),
    sovnig: u => to(x => { const [a, b] = blikk(u); return e(x, 92, 13, 13, "#fff", 'stroke-width="3"') + c(x + a, 96 + b * .4, 6, INK, N) + p(`M${x - 13} 91A13 13 0 0 1 ${x + 13} 91Z`, "#cfc6ea", 'stroke-width="3"'); }),
    katt: u => to(x => { const [a, b] = blikk(u); return p(`M${x - 14} 92Q${x} 74 ${x + 14} 92Q${x} 110 ${x - 14} 92Z`, "#e6ff6a", 'stroke-width="3"') + e(x + a, 92 + b * .6, 3, 8.5, INK, N); }),
    stjerner: () => to(x => stjerne(x, 93, 15, "#ffd23f", 'stroke-width="3"')),
    hjerter: () => to(x => hjerte(x, 93, 12.5, "#ff4f6d", 'stroke-width="3"')),
    ett: u => { const [a, b] = blikk(u); return c(100, 88, 21, "#fff", 'stroke-width="3.5"') + c(100 + a, 89 + b, 12, "#1fb5a8", N) + c(100 + a, 89 + b, 6.5, INK, N) + c(104 + a, 84 + b, 3.4, "#fff", N); },
    tre: u => to(x => g(oye(x - (x < 100 ? 3 : -3), u, 11, 12, 6), 'transform="translate(0 4)"')) + g(oye(100, u, 11, 12, 6), 'transform="translate(0 -18)"')
  };
  const FAST_OYE = { stjerner: 1, hjerter: 1 };   // disse beholder formen også når figuren jubler

  /* ---------- Munnen ---------- */
  const apen = (y, h, x) => p(`M84 ${y}Q100 ${y + 4} 116 ${y}Q114 ${y + h} 100 ${y + h}Q86 ${y + h} 84 ${y}Z`, "#7a1f3d", 'stroke-width="3"') + p(`M91 ${y + h - 4}Q100 ${y + h - 9} 109 ${y + h - 4}Q105 ${y + h - .8} 100 ${y + h - .8}Q95 ${y + h - .8} 91 ${y + h - 4}Z`, "#ff7f8f", N) + (x || "");
  const MUNN = {
    smil: () => p("M86 114Q100 127 114 114", "", 'stroke-width="4"'),
    ler: () => apen(112, 16),
    tann: () => p("M86 114Q100 127 114 114", "", 'stroke-width="4"') + p("M95 119.5H105V127Q100 129 95 127Z", "#fff", 'stroke-width="2.5"'),
    katt: () => p("M84 114Q86 123 93 121Q100 119 100 113Q100 119 107 121Q114 123 116 114", "", 'stroke-width="4"'),
    liten: () => p("M94 117Q100 121 106 117", "", 'stroke-width="4"'),
    tunge: () => p("M95 119V126Q95 133 101 133Q107 133 107 126V118Z", "#ff7f8f", 'stroke-width="3"') + p("M86 114Q100 125 114 114", "", 'stroke-width="4"'),
    hoggtenner: () => p("M84 114Q100 124 116 114", "", 'stroke-width="4"') + begge(p("M88 116.5L91.5 126L95.5 119Z", "#fff", 'stroke-width="2.2"')),
    tannstilling: () => p("M84 112Q100 118 116 112Q114 126 100 126Q86 126 84 112Z", "#fff", 'stroke-width="3"') + p("M86 119H114", "", 'stroke="#5ab0ff" stroke-width="2.5"') + [91, 97, 103, 109].map(x => r(x - 1.8, 117, 3.8, 4, 1, "#ffd23f", N)).join(""),
    bart: () => p("M88 120Q100 129 112 120", "", 'stroke-width="3.5"') + p("M100 111C92 106 84 110 74 106C76 118 90 121 100 115C110 121 124 118 126 106C116 110 108 106 100 111Z", "#7a4a2a", 'stroke-width="2.8"'),
    oi: () => e(100, 118, 6.5, 8, "#7a1f3d", 'stroke-width="3.5"')
  };
  function munn(id, u) {
    if (u === "hurra") return apen(110, 21, id === "tannstilling" ? p("M87 112.5Q100 116 113 112.5L112 118H88Z", "#fff", N) + p("M88 116H112", "", 'stroke="#5ab0ff" stroke-width="2"') : id === "hoggtenner" ? begge(p("M87 112L90 120L94 113Z", "#fff", N)) : id === "tann" ? r(95.5, 113, 9, 7, 2, "#fff", N) : "") + (id === "bart" ? g(MUNN.bart().replace(/<path d="M88 120.*?\/>/, ""), 'transform="translate(0 -4)"') : "");
    if (u === "tenker") return p("M92 118Q98 114 108 117", "", 'stroke-width="4"');
    if (u === "trist") return p("M90 121Q100 113 110 121", "", 'stroke-width="4"');
    if (u === "sover") return e(100, 118, 4.5, 5.5, "#7a1f3d", 'stroke-width="3"');
    return (Object.hasOwn(MUNN, id) ? MUNN[id] : MUNN.smil)();
  }

  /* ---------- Hår og horn: [bak hodet, foran, høyt (skjules under hatt)] ---------- */
  const TOPP = {
    ingen: () => ["", ""],
    antenner: () => ["", begge(p("M84 48Q76 34 66 26", "", 'stroke-width="4"') + c(64, 22, 7, "#ffd23f")), 1],
    lugg: h => ["", p("M56 66C60 46 80 34 104 35C128 36 144 50 146 68C132 66 126 58 122 52C118 62 104 70 88 68C94 64 96 60 96 56C86 66 70 70 56 66Z", h)],
    kroller: h => ["", [[60, 62, 13], [70, 48, 14], [88, 40, 14], [108, 39, 14], [128, 46, 14], [141, 61, 13], [100, 50, 12], [82, 54, 11], [118, 54, 11]].map(([x, y, q]) => c(x, y, q, h)).join("")],
    pigger: h => ["", p("M54 72L46 50L64 54L62 32L82 46L90 24L102 44L118 24L122 46L142 34L138 54L156 52L146 72C132 58 116 56 100 56C84 56 68 58 54 72Z", h)],
    hanekam: h => ["", p("M88 58C78 40 82 22 90 10C94 16 96 16 100 8C104 16 108 16 112 10C120 22 122 40 112 58Q100 52 88 58Z", h), 1],
    langt: h => [p("M100 38C146 38 162 72 160 108C158 140 164 158 154 168C140 172 60 172 46 168C36 158 42 140 40 108C38 72 54 38 100 38Z", h), p("M52 76C56 50 76 36 100 36C124 36 144 50 148 76C130 70 112 62 100 50C88 62 70 70 52 76Z", h)],
    fletter: h => [begge([116, 132, 148].map((y, i) => e(42 - i, y, 11, 10, h)).join("") + p("M30 158H52L48 170H34Z", h) + r(31, 154, 20, 6, 3, "#ff4f3b", 'stroke-width="2.5"')), p("M52 78C54 50 74 36 100 36C126 36 146 50 148 78C130 74 108 64 100 46C92 64 70 74 52 78Z", h)],
    rotter: h => [begge(p("M54 60C36 44 14 52 14 74C14 92 28 98 34 90C28 82 40 74 56 76Z", h) + c(54, 64, 6, "#ff4f3b", 'stroke-width="3"')), p("M54 74C58 48 78 38 100 38C122 38 142 48 146 74C130 66 116 62 100 62C84 62 70 66 54 74Z", h)],
    knute: h => [c(100, 30, 19, h), p("M54 74C58 48 78 38 100 38C122 38 142 48 146 74C130 60 116 56 100 56C84 56 70 60 54 74Z", h), 1],
    horn: () => ["", begge(p("M62 58C48 50 44 34 50 20C60 28 74 34 82 48Z", "#fff3c9") + p("M53 40L63 34M58 49L70 41", "", 'stroke-width="2.5"'))],
    gevir: () => ["", begge(p("M78 50C70 36 58 34 46 18M64 34L66 18M54 27L42 30", "", `stroke="${INK}" stroke-width="11"`) + p("M78 50C70 36 58 34 46 18M64 34L66 18M54 27L42 30", "", 'stroke="#b07a4a" stroke-width="5"'))],
    spire: () => ["", p("M100 48V26", "", 'stroke-width="4"') + p("M100 28C100 12 116 6 128 10C126 24 114 32 100 28Z", "#6fce5a") + p("M100 32C98 20 86 16 76 20C78 30 88 36 100 32Z", "#8fe07a"), 1],
    slofe: () => ["", p("M100 46L70 30Q64 46 70 60Z", "#ff5d8f") + p("M100 46L130 30Q136 46 130 60Z", "#ff5d8f") + r(91, 37, 18, 18, 7, "#ff8fc4"), 1]
  };

  /* ---------- Hatter ---------- */
  const HATT = {
    ingen: "",
    lue: p("M56 66C54 38 74 26 100 26C126 26 146 38 144 66Z", "#ff4f3b") + p("M72 34L68 62M88 27L86 62M112 27L114 62M128 34L132 62", "", 'stroke="#c9311f" stroke-width="3"') + r(48, 56, 104, 17, 8, "#fff") + c(100, 22, 12, "#fff"),
    caps: p("M54 66C52 40 74 28 100 28C126 28 144 40 146 62Z", "#2f8cff") + p("M146 60C166 60 178 66 180 74C160 78 120 74 96 66Z", "#1f6bd0") + c(100, 28, 4.5, "#ffd23f") + stjerne(88, 48, 9, "#ffd23f", 'stroke-width="2.5"'),
    krone: p("M58 64L52 28L74 44L100 18L126 44L148 28L142 64Q100 72 58 64Z", "#ffd23f") + c(100, 52, 6, "#ff4f6d", 'stroke-width="2.5"') + c(76, 54, 4.5, "#5ab0ff", 'stroke-width="2.5"') + c(124, 54, 4.5, "#6fce5a", 'stroke-width="2.5"') + c(100, 17, 4.5, "#fff3a8", 'stroke-width="2.5"') + c(52, 27, 4, "#fff3a8", 'stroke-width="2.5"') + c(148, 27, 4, "#fff3a8", 'stroke-width="2.5"'),
    bursdag: p("M70 62L100 6L130 62Q100 70 70 62Z", "#ff8fc4") + p("M84 38L112 30M76 54L124 46", "", 'stroke="#ffe45c" stroke-width="7"') + p("M70 62L100 6L130 62Q100 70 70 62Z", "") + c(100, 8, 8, "#5ab0ff"),
    floss: r(68, 4, 64, 54, 8, "#3b3560") + r(68, 38, 64, 14, 0, "#ff4f3b") + e(100, 60, 52, 10, "#3b3560"),
    nisse: p("M56 62C58 34 82 14 112 14C138 14 158 30 166 50C156 46 146 46 142 52L144 62Z", "#e8332a") + r(46, 52, 108, 18, 9, "#fff") + c(166, 54, 11, "#fff"),
    cowboy: p("M26 58C44 72 156 72 174 58C166 82 34 82 26 58Z", "#b4763f") + p("M64 62C62 40 72 20 86 20C92 20 96 26 100 26C104 26 108 20 114 20C128 20 138 40 136 62Q100 72 64 62Z", "#c98a50") + p("M64 56Q100 66 136 56L136 63Q100 73 64 63Z", "#7a4a2a"),
    pirat: p("M34 62C40 30 74 16 100 16C126 16 160 30 166 62C142 52 118 60 100 60C82 60 58 52 34 62Z", "#2b2740") + c(100, 38, 9, "#fff", 'stroke-width="2.5"') + r(95, 44, 10, 6, 2, "#fff", 'stroke-width="2"') + c(97, 38, 2.2, INK, N) + c(103, 38, 2.2, INK, N) + p("M84 50L90 47M116 50L110 47", "", 'stroke="#fff" stroke-width="3.5"'),
    trollmann: p("M58 60C74 50 80 24 118 0C116 14 126 24 120 30C130 40 134 52 142 60Z", "#6a4bd8") + e(100, 61, 56, 10, "#6a4bd8") + stjerne(94, 40, 8, "#ffe45c", 'stroke-width="2"') + stjerne(114, 22, 5, "#ffe45c", N) + stjerne(122, 48, 4.5, "#ffe45c", N),
    kokk: p("M66 62V46C46 46 44 22 64 20C66 4 92 0 100 10C108 0 134 4 136 20C156 22 154 46 134 46V62Q100 70 66 62Z", "#fff") + p("M84 58V44M100 60V44M116 58V44", "", 'stroke="#c9cbdc" stroke-width="3"'),
    blomster: [[56, 66, "#ff8fc4"], [68, 54, "#ffd23f"], [84, 46, "#ff6a55"], [100, 43, "#fff"], [116, 46, "#a98bff"], [132, 54, "#ffd23f"], [144, 66, "#ff8fc4"]].map(([x, y, f]) => [0, 1, 2, 3, 4].map(i => c((x + 6.5 * Math.cos(i * 1.2566)).toFixed(1), (y + 6.5 * Math.sin(i * 1.2566)).toFixed(1), 5, f, 'stroke-width="2"')).join("") + c(x, y, 4, "#ffb21f", 'stroke-width="2"')).join(""),
    hjelm: p("M50 72C48 40 70 24 100 24C130 24 152 40 150 72Q126 60 100 60Q74 60 50 72Z", "#ffb21f") + p("M84 27Q78 42 80 60M116 27Q122 42 120 60", "", 'stroke="#e07a1c" stroke-width="5"') + p("M50 72C48 40 70 24 100 24C130 24 152 40 150 72Q126 60 100 60Q74 60 50 72Z", ""),
    viking: begge(p("M58 52C40 50 32 34 38 14C46 26 56 32 70 36Z", "#fff3c9")) + p("M54 66C52 38 74 24 100 24C126 24 148 38 146 66Q100 56 54 66Z", "#a9b3c6") + p("M96 24H104V62H96Z", "#e5a91a") + p("M54 66Q100 54 146 66V57Q100 45 54 57Z", "#e5a91a"),
    hodetlf: p("M46 90C42 48 70 30 100 30C130 30 158 48 154 90", "", `stroke="${INK}" stroke-width="13"`) + p("M46 90C42 48 70 30 100 30C130 30 158 48 154 90", "", 'stroke="#ff4f3b" stroke-width="6"') + begge(r(34, 78, 20, 34, 9, "#2b2740")),
    astronaut: c(100, 90, 64, "#cfeaff", 'fill-opacity=".14" stroke-width="7" stroke="#e9ecf7"') + c(100, 90, 67.5, "", 'stroke-width="3"') + c(100, 90, 60.5, "", 'stroke-width="2.5"') + p("M58 66Q66 50 82 44", "", 'stroke="#fff" stroke-width="6" opacity=".85"') + r(30, 82, 9, 22, 4, "#ff4f3b") + r(161, 82, 9, 22, 4, "#ff4f3b"),
    propell: p("M54 66C52 40 74 28 100 28C126 28 148 40 146 66Q100 56 54 66Z", "#ffd23f") + p("M100 28C86 30 80 44 78 60Q100 56 122 60C120 44 114 30 100 28Z", "#ff4f3b") + p("M100 28V16", "") + `<g class="fig-propell">` + p("M100 15C88 4 72 8 70 14C76 20 90 20 100 15C112 26 128 22 130 16C124 10 110 10 100 15Z", "#5ab0ff") + `</g>` + c(100, 15, 3.5, "#fff", 'stroke-width="2.5"'),
    jordbar: p("M54 66C48 36 74 18 100 18C126 18 152 36 146 66Q100 58 54 66Z", "#ff4f5d") + [[74, 42], [92, 34], [110, 36], [128, 44], [84, 54], [102, 50], [120, 56]].map(([x, y]) => e(x, y, 2, 3, "#ffe08a", N)).join("") + p("M100 24C92 14 84 16 78 20C84 26 90 26 94 26C96 30 98 32 100 32C102 32 104 30 106 26C110 26 116 26 122 20C116 16 108 14 100 24Z", "#46a434") + p("M100 20V10", "", 'stroke-width="4"')
  };

  /* ---------- Briller ---------- */
  const glass = (form, ramme, gl, a) => begge(form(gl, `stroke="${INK}" stroke-width="7.5" ${a || ""}`) + form("none", `stroke="${ramme}" stroke-width="3.4"`)) + p("M95 90Q100 86 105 90", "", 'stroke-width="4"');
  const BRILLER = {
    ingen: "",
    runde: glass((f, a) => c(79, 92, 17, f, a), "#ffb21f", "#fff", 'fill-opacity=".18"'),
    firkant: glass((f, a) => r(61, 78, 34, 27, 7, f, a), "#2f8cff", "#fff", 'fill-opacity=".18"'),
    sol: begge(p("M58 82H96V92C96 104 88 108 79 108C68 108 58 102 58 82Z", "#2b2740") + p("M66 88L74 98M74 87L79 94", "", 'stroke="#fff" stroke-width="2.5" opacity=".7"')) + p("M94 85H106", "", 'stroke-width="5"'),
    stjerne: begge(stjerne(77, 93, 23, "#ffd23f", "", .58) + stjerne(77, 93, 14, "#3b3560", 'stroke-width="2.5"', .62)) + p("M94 88H106", "", 'stroke-width="5"'),
    hjerte: begge(hjerte(77, 92, 19, "#ff4f6d") + hjerte(77, 92, 12, "#5a1f45", 'stroke-width="2"')) + p("M94 86H106", "", 'stroke-width="5"'),
    svomme: p("M46 88H58M142 88H154", "", 'stroke-width="7" stroke="#ff4f3b"') + begge(e(78, 92, 19, 16, "#8fe3ff", 'fill-opacity=".55" stroke-width="7.5"') + e(78, 92, 19, 16, "", 'stroke="#ff9f45" stroke-width="3.4"') + p("M68 86Q72 81 78 81", "", 'stroke="#fff" stroke-width="3"')) + p("M97 91H103", "", 'stroke-width="5"'),
    lupe: c(121, 92, 20, "#dff4ff", 'fill-opacity=".45" stroke-width="8"') + c(121, 92, 20, "", 'stroke="#e5a91a" stroke-width="3.6"') + p("M135 107Q150 130 146 150", "", 'stroke="#e5a91a" stroke-width="3"'),
    tredbriller: r(56, 78, 88, 28, 6, "#fff") + r(62, 83, 32, 18, 3, "#ff5d5d", 'stroke-width="2.5"') + r(106, 83, 32, 18, 3, "#4fb4ff", 'stroke-width="2.5"'),
    maske: p("M50 84C66 74 88 78 100 84C112 78 134 74 150 84C150 104 136 112 120 108C110 106 106 100 100 100C94 100 90 106 80 108C64 112 50 104 50 84Z", "#3b3560") + begge(e(79, 92, 12, 10, "#fff", 'stroke-width="2.5"') + c(80, 93, 5, INK, N)),
    regnbue: glass((f, a) => c(79, 92, 18, f, a), "#ff5d8f", "url(#Q)", 'fill-opacity=".75"'),
    lapp: p("M46 102L66 86M92 82L154 70", "", 'stroke-width="5"') + p("M62 80Q80 76 96 86Q98 108 80 110Q62 106 62 80Z", "#2b2740")
  };

  /* ---------- Klær: [ermefarge (tom = ingen), hvor mye av armen, tegning på kroppen, bukse/ben, bak kroppen] ---------- */
  const T = (f, x) => p(KROPP, f, x);
  const KLAER = {
    ingen: null,
    stripet: { erme: "#fff", del: 62, t: k => T("#fff") + k(p("M56 146H144M56 162H144M56 178H144M56 194H144", "", 'stroke="#ff4f3b" stroke-width="8"')) + T("none") },
    hettegenser: { erme: "#5ab0ff", del: 88, t: k => T("#5ab0ff") + k(p("M56 186H144V210H56Z", "#2f86dc", N)) + p("M80 184V170Q100 164 120 170V184Z", "#2f86dc", 'stroke-width="3"') + p("M92 142V156M108 142V156", "", 'stroke="#fff" stroke-width="3.5"') + T("none") },
    kappe: { bak: p("M74 138C50 156 40 196 34 218C60 226 140 226 166 218C160 196 150 156 126 138Z", "#ff4f3b"), t: () => p("M74 138Q100 152 126 138L124 147Q100 160 76 147Z", "#ff4f3b") + c(100, 150, 6, "#ffd23f") },
    kjole: { erme: "#ff8fc4", del: 34, t: () => p("M72 134C82 128 118 128 128 134C130 152 136 160 150 200Q100 216 50 200C64 160 70 152 72 134Z", "#ff8fc4") + p("M54 190Q100 206 146 190", "", 'stroke="#fff" stroke-width="4"') + p("M69 158Q100 166 131 158", "", 'stroke="#e0609f" stroke-width="6"') + [[78, 176], [100, 182], [122, 176]].map(([x, y]) => c(x, y, 3.5, "#fff3a8", N)).join("") + p("M72 134C82 128 118 128 128 134C130 152 136 160 150 200Q100 216 50 200C64 160 70 152 72 134Z", "none") },
    skjerf: { t: () => p("M68 138Q100 154 132 138L134 150Q100 166 66 150Z", "#ffd23f") + p("M112 152L124 188L108 190L102 156Z", "#ffd23f") + p("M106 170L116 168M110 182L121 180", "", 'stroke="#ff4f3b" stroke-width="4"') + p("M80 148L78 157M94 153L93 161M120 148L122 156", "", 'stroke="#ff4f3b" stroke-width="4"') },
    sloyfe: { t: () => p("M100 150L78 140V162Z", "#ff4f3b") + p("M100 150L122 140V162Z", "#ff4f3b") + r(94, 144, 12, 12, 4, "#d9432f") },
    romdrakt: { erme: "#f4f6ff", del: 92, ben: "#f4f6ff", t: () => T("#f4f6ff") + r(82, 154, 36, 24, 5, "#c9d1dc", 'stroke-width="3"') + c(90, 162, 3.5, "#ff4f3b", 'stroke-width="1.8"') + c(100, 162, 3.5, "#ffd23f", 'stroke-width="1.8"') + c(110, 162, 3.5, "#6fce5a", 'stroke-width="1.8"') + p("M87 171H113", "", 'stroke-width="3"') + p("M66 192Q100 204 134 192", "", 'stroke="#ff9f45" stroke-width="5"') },
    snekkerbukse: { erme: "#ffd23f", del: 50, ben: "#3f78d8", t: () => T("#ffd23f") + p("M64 172Q72 170 80 170V150H120V170Q128 170 136 172L135 192C126 205 74 205 65 192Z", "#3f78d8") + p("M82 150L76 134M118 150L124 134", "", `stroke-width="9"`) + p("M82 150L76 134M118 150L124 134", "", 'stroke="#3f78d8" stroke-width="4"') + c(86, 156, 3, "#ffd23f", 'stroke-width="2"') + c(114, 156, 3, "#ffd23f", 'stroke-width="2"') + r(90, 162, 20, 14, 3, "#5b93ee", 'stroke-width="2.5"') },
    superhelt: { erme: "#2f8cff", del: 90, ben: "#2f8cff", bak: p("M74 138C52 156 44 190 38 212L56 206L70 216L100 208L130 216L144 206L162 212C156 190 148 156 126 138Z", "#ff4f3b"), t: () => T("#2f8cff") + p("M84 146H116L112 164L100 174L88 164Z", "#ffd23f", 'stroke-width="3"') + stjerne(100, 158, 8.5, "#ff4f3b", N) + p("M65 186Q100 200 135 186L135 193Q100 206 65 193Z", "#ffd23f", 'stroke-width="3"') },
    strikk: { erme: "#3bbf5c", del: 86, t: k => T("#3bbf5c") + k(p("M56 152L64 144L72 152L80 144L88 152L96 144L104 152L112 144L120 152L128 144L136 152L144 144", "", 'stroke="#fff" stroke-width="4"') + p("M56 178H144", "", 'stroke="#ff4f3b" stroke-width="5" stroke-dasharray="6 6"')) + [80, 100, 120].map(x => p(`M${x} 158V172M${x - 6} 161.500L${x + 6} 168.500M${x + 6} 161.500L${x - 6} 168.500`, "", 'stroke="#fff" stroke-width="2.6"')).join("") + T("none") },
    fotball: { erme: "#e8332a", del: 48, ben: null, t: k => T("#e8332a") + k(r(56, 184, 90, 24, 0, "#fff", N)) + `<text x="100" y="178" text-anchor="middle" font-family="'Baloo 2',system-ui,sans-serif" font-weight="800" font-size="30" fill="#fff" stroke="none">7</text>` + T("none") },
    pysj: { erme: "#8f7be8", del: 90, ben: "#8f7be8", t: () => T("#8f7be8") + [[80, 150], [120, 156], [84, 178], [112, 184], [100, 162]].map(([x, y], i) => i % 2 ? c(x, y, 4.5, "#ffe45c", N) + c(x + 2.4, y - 1.5, 3.8, "#8f7be8", N) : stjerne(x, y, 5.5, "#fff3a8", N)).join("") + T("none") },
    regnjakke: { erme: "#ffd23f", del: 90, t: () => p("M72 134C82 128 118 128 128 134C136 150 142 172 142 196Q100 210 58 196C58 172 64 150 72 134Z", "#ffd23f") + p("M100 138V203", "", 'stroke-width="3"') + [152, 168, 184].map(y => r(95, y - 3, 10, 6, 2, "#e07a1c", 'stroke-width="2"')).join("") + p("M70 182H84M116 182H130", "", 'stroke-width="3"') },
    smoking: { erme: "#3b3560", del: 92, ben: "#3b3560", t: k => T("#3b3560") + k(p("M88 130H112L100 176Z", "#fff", 'stroke-width="3"')) + p("M88 132L100 176L112 132", "") + p("M100 146L88 140V153Z", "#ff4f3b", 'stroke-width="2.5"') + p("M100 146L112 140V153Z", "#ff4f3b", 'stroke-width="2.5"') + c(100, 184, 2.5, "#ffd23f", N) + c(100, 192, 2.5, "#ffd23f", N) + T("none") },
    ballett: { t: k => T("#ffb3d9") + p("M58 178C40 188 38 200 46 204C58 214 142 214 154 204C162 200 160 188 142 178Q100 190 58 178Z", "#ffd9ec") + p("M62 184L56 204M80 188L76 208M100 190V210M120 188L124 208M138 184L144 204", "", 'stroke="#ff8fc4" stroke-width="2.5"') + hjerte(100, 154, 7, "#ff5d8f", 'stroke-width="2.5"') },
    ridder: { erme: "#b9c3d6", del: 92, ben: "#b9c3d6", t: () => T("#b9c3d6") + p("M100 132V198M65 162Q100 172 135 162", "", 'stroke-width="3"') + p("M84 142H116V160Q112 174 100 178Q88 174 84 160Z", "#ff4f3b", 'stroke-width="3"') + p("M100 142V178M84 157H116", "", 'stroke="#ffd23f" stroke-width="5"') },
    medalje: { t: () => p("M80 138L100 164L120 138", "", `stroke-width="9"`) + p("M80 138L100 164L120 138", "", 'stroke="#ff4f3b" stroke-width="4"') + c(100, 172, 12, "#ffd23f") + stjerne(100, 172, 6.5, "#f08a00", N) }
  };

  /* ---------- I hånda: tegnes med grepet i (0, 0) ---------- */
  const HAND = {
    ingen: "",
    ballong: p("M0 0Q-6 -28 4 -56", "", 'stroke-width="2.5"') + p("M4 -56L-1 -50H9Z", "#ff4f3b") + e(4, -80, 20, 24, "#ff4f3b") + e(-3, -88, 5, 7, "#fff", N + ' opacity=".6"'),
    blomst: p("M0 8Q4 -14 2 -30", "", 'stroke="#46a434" stroke-width="5"') + p("M2 -10Q14 -20 18 -10Q10 -4 2 -10Z", "#6fce5a", 'stroke-width="2.5"') + [0, 1, 2, 3, 4, 5].map(i => c((2 + 10 * Math.cos(i * 1.047)).toFixed(1), (-40 + 10 * Math.sin(i * 1.047)).toFixed(1), 7.5, "#ff8fc4", 'stroke-width="2.5"')).join("") + c(2, -40, 7, "#ffd23f", 'stroke-width="2.5"'),
    is: p("M-9 -14H9L1 12Q0 14 -1 12Z", "#e8b06a") + p("M-6 -8L6 2M6 -8L-4 4", "", 'stroke="#b4763f" stroke-width="2"') + c(-6, -22, 10, "#ff8fc4") + c(7, -22, 10, "#8fe07a") + c(0, -34, 10, "#fff3cf") + c(2, -45, 3.5, "#ff4f3b", 'stroke-width="2.5"'),
    tryllestav: p("M-4 10L6 -28", "", `stroke-width="9"`) + p("M-4 10L6 -28", "", 'stroke="#8a6bff" stroke-width="4"') + g(stjerne(8, -40, 16, "#ffd23f"), 'class="fig-gnist"') + c(26, -52, 2.5, "#fff3a8", 'stroke-width="1.5"') + c(-10, -52, 2, "#fff3a8", 'stroke-width="1.5"'),
    flagg: p("M0 12V-58", "", 'stroke-width="5"') + p("M2 -56H40V-28H2Z", "#e8332a") + p("M14 -56V-28M2 -42H40", "", 'stroke="#fff" stroke-width="9"') + p("M14 -56V-28M2 -42H40", "", 'stroke="#1f3f9c" stroke-width="4.5"') + p("M2 -56H40V-28H2Z", "") + c(0, -60, 3, "#ffd23f", 'stroke-width="2"'),
    blyant: g(p("M-6 -34H6V10H-6Z", "#ffd23f") + p("M-6 10H6V17Q0 20 -6 17Z", "#ff8fc4") + p("M-6 -34L0 -50L6 -34Z", "#ffe0b8") + p("M-2.500 -43L0 -50L2.500 -43Z", INK, N), 'transform="rotate(16)"'),
    ball: g(c(2, -8, 17, "#fff") + p("M2 -16L9 -11L6.500 -3H-2.500L-5 -11Z", INK, 'stroke-width="1.500"') + p("M2 -16V-25M9 -11L17 -15M6.500 -3L12 5M-2.500 -3L-8 5M-5 -11L-13 -15", "", 'stroke-width="2.500"'), 'transform="translate(7 -12)"'),
    bok: g(p("M-20 -26H20V6H-20Z", "#5ab0ff") + p("M-16 -22H16V2H-16Z", "#fff", 'stroke-width="2"') + p("M0 -24V4", "", 'stroke-width="3"') + p("M-12 -16H-4M-12 -10H-5M4 -16H12M4 -10H11", "", 'stroke-width="2"'), 'transform="rotate(-8) translate(4 0)"'),
    paraply: p("M2 10Q2 18 -5 16M2 12V-40", "", 'stroke-width="4"') + p("M-32 -34C-28 -64 32 -64 36 -34Q28 -42 19 -34Q10 -42 2 -34Q-6 -42 -15 -34Q-24 -42 -32 -34Z", "#a98bff") + p("M-15 -34Q-10 -54 2 -57Q14 -54 19 -34", "", 'stroke-width="2.5"'),
    lykt: g(r(-6, -12, 12, 26, 4, "#ff4f3b") + p("M-10 -26H10L6 -12H-6Z", "#ffd23f") + p("M-10 -30L-22 -62H22L10 -30Z", "#fff3a8", N + ' opacity=".6"'), 'transform="rotate(20)"'),
    mikrofon: g(p("M-4 -14H4L2.500 14H-2.500Z", "#3b3560") + c(0, -22, 10, "#c9d1dc") + p("M-7 -26L6 -15M-9 -20L0 -13M-1 -31L9 -23", "", 'stroke-width="1.8"'), 'transform="rotate(-14)"'),
    gitar: g(p("M-3 -52H3V-6H-3Z", "#b4763f") + p("M-6 -62H6V-50H-6Z", "#7a4a2a") + p("M0 -12C10 -14 13 -6 9 0C18 4 18 22 0 22C-18 22 -18 4 -9 0C-13 -6 -10 -14 0 -12Z", "#ff9f45") + c(0, 6, 5, "#3a2413", 'stroke-width="2"') + p("M0 -50V14", "", 'stroke="#fff" stroke-width="1.500"'), 'transform="translate(2 -2) rotate(24)"'),
    drage: p("M0 0Q12 -20 4 -34", "", 'stroke-width="2.500"') + g(p("M0 -30L-20 -56L0 -90L20 -56Z", "#1fd0c0") + p("M-20 -56H20M0 -90V-30", "", 'stroke-width="2.500"') + p("M0 -90L20 -56H0Z", "#ffd23f", 'stroke-width="2.500"') + p("M0 -56V-30L-20 -56Z", "#ff8fc4", 'stroke-width="2.500"'), 'transform="translate(4 -2)"'),
    sparkel: p("M0 14V-14", "", 'stroke-width="7"') + p("M0 14V-14", "", 'stroke="#b4763f" stroke-width="3"') + p("M-14 -14H14V-38Q12 -50 0 -56Q-12 -50 -14 -38Z", "#ff4f3b") + p("M-6 -20V-38M6 -20V-38", "", 'stroke="#c9311f" stroke-width="3"'),
    popkorn: p("M-14 -22H14L10 12H-10Z", "#fff") + p("M-7 -22L-5 12M7 -22L5 12", "", 'stroke="#ff4f3b" stroke-width="6"') + p("M-14 -22H14L10 12H-10Z", "") + [[-10, -26], [0, -28], [10, -26], [-5, -34], [6, -35]].map(([x, y]) => c(x, y, 7, "#fff3cf", 'stroke-width="2.500"')).join(""),
    skjold: p("M-20 -30Q0 -38 20 -30V-6Q16 14 0 22Q-16 14 -20 -6Z", "#5ab0ff") + stjerne(0, -8, 13, "#ffd23f", 'stroke-width="2.500"'),
    lanterne: p("M-9 16Q0 -6 9 16", "") + r(-12, 18, 24, 28, 5, "#fff3a8") + p("M-14 18H14L9 11H-9ZM-14 46H14", "#3b3560") + `<g class="fig-gnist">` + p("M0 42C-8 37 -3 29 0 24C3 29 8 37 0 42Z", "#ff9f45", 'stroke-width="2"') + `</g>`,
    rakett: g(p("M0 -44C12 -32 12 -12 9 0H-9C-12 -12 -12 -32 0 -44Z", "#fff") + c(0, -22, 5.500, "#5ab0ff", 'stroke-width="2.500"') + p("M-9 -10L-18 4H-8ZM9 -10L18 4H8Z", "#ff4f3b") + p("M-5 2Q0 20 5 2Z", "#ffb21f", 'stroke-width="2.500"'), 'transform="rotate(14)"')
  };

  /* ---------- Bakgrunner (200 x 240) ---------- */
  const st = (l, f = "#fff") => l.map(([x, y, q], i) => stjerne(x, y, q, f, N + (i % 2 ? ' class="fig-blink"' : ""))).join("");
  const him = (a, b) => [a, b];
  const BAKGRUNN = {
    ingen: null,
    himmel: { h: him("#bfe9ff", "#eafaff"), s: g(c(162, 38, 18, "#ffd23f"), "") + sky(24, 40, 1) + sky(120, 74, .7) + p("M0 206Q60 188 110 204Q160 218 200 200V240H0Z", "#8fdc6f") },
    rom: { h: him("#1b1748", "#4a2f8f"), s: st([[24, 30, 5], [60, 18, 3], [172, 26, 5], [186, 90, 4], [14, 104, 4], [150, 60, 3], [20, 160, 3], [184, 150, 4]], "#fff3a8") + c(164, 48, 15, "#ff9f45") + e(164, 48, 25, 6, "none", 'stroke="#ffd9a0" stroke-width="4" transform="rotate(-18 164 48)"') + p("M0 212Q100 190 200 212V240H0Z", "#b9b3d9") + e(40, 226, 14, 4, "#8f88b8", N) + e(150, 230, 18, 4, "#8f88b8", N) },
    strand: { h: him("#8fe0ff", "#fff1c9"), s: c(40, 40, 18, "#ffd23f") + p("M0 150H200V200H0Z", "#3fb8e8", N) + p("M0 164Q12 158 25 164T50 164T75 164T100 164T125 164T150 164T175 164T200 164", "", 'stroke="#fff" stroke-width="3"') + p("M0 196Q100 178 200 196V240H0Z", "#ffe0a0") + p("M178 196Q170 150 186 116", "", 'stroke="#94633a" stroke-width="8"') + p("M186 116Q160 104 146 118Q168 116 186 116Q178 92 160 92Q178 100 186 116Q198 96 214 100Q196 106 186 116Z", "#46a434", 'stroke-width="3"') },
    skog: { h: him("#c6f2d0", "#f3fff0"), s: [[22, 180, 1], [178, 176, 1.1], [52, 170, .8], [148, 168, .8]].map(([x, y, s]) => g(p("M-5 0H5V22H-5Z", "#94633a") + p("M0 -70L26 -24H16L30 2H-30L-16 -24H-26Z", "#3fa85a"), `transform="translate(${x} ${y}) scale(${s})"`)).join("") + p("M0 200Q100 184 200 200V240H0Z", "#6fce5a") + c(30, 222, 4, "#ff4f3b", 'stroke-width="2"') + p("M30 226V232", "", 'stroke-width="3"') },
    hav: { h: him("#2fb4e6", "#0f5fa8"), s: [[24, 60, 6], [36, 36, 4], [176, 90, 6], [168, 60, 4], [184, 40, 5], [18, 130, 4]].map(([x, y, q]) => c(x, y, q, "#ffffff", 'fill-opacity=".25" stroke="#dff6ff" stroke-width="2"')).join("") + g(p("M0 0C10 -14 28 -14 36 0C28 14 10 14 0 0ZM0 0L-12 -10V10Z", "#ff9f45") + c(26, -3, 2.4, INK, N), 'transform="translate(150 150) scale(.9)"') + p("M20 214Q8 196 20 180Q32 164 20 150M182 214Q196 194 184 178", "", 'stroke="#3bbf5c" stroke-width="7"') + p("M0 214Q100 198 200 214V240H0Z", "#f0d9a0") },
    regnbue: { h: him("#cdefff", "#fff7fd"), s: ["#ff6a55", "#ffb347", "#ffe45c", "#7fe08a", "#69b8ff", "#b48cff"].map((f, i) => p(`M${-6 + i * 10} 206A${106 - i * 10} ${120 - i * 10} 0 0 1 ${206 - i * 10} 206`, "", `stroke="${f}" stroke-width="10.500"`)).join("") + p("M0 208Q100 190 200 208V240H0Z", "#8fdc6f") + sky(4, 206, .9) + sky(140, 206, .9) },
    sno: { h: him("#a9cfee", "#eef7ff"), s: p("M-40 200L24 84L84 200ZM110 200L172 74L240 200Z", "#8fb2d8") + p("M24 84L8 113L20 108L28 116L40 114ZM172 74L156 107L168 101L178 110L190 107Z", "#fff", 'stroke-width="3"') + p("M0 200Q100 182 200 200V240H0Z", "#fff") + [[20, 40], [60, 24], [100, 20], [150, 30], [180, 62], [16, 96], [186, 120], [30, 140], [170, 150]].map(([x, y]) => c(x, y, 3.5, "#fff", N)).join("") },
    by: { h: him("#ffcfa6", "#fff0d6"), s: [[0, 110, 34, "#e58a6a"], [30, 140, 30, "#c9b6ff"], [150, 96, 32, "#7fc8e8"], [176, 130, 30, "#ffd23f"]].map(([x, y, b, f]) => r(x, y, b, 120, 2, f) + [0, 1, 2, 3].map(i => r(x + 6, y + 10 + i * 18, 7, 9, 1, "#fff6cf", 'stroke-width="2"') + r(x + b - 13, y + 10 + i * 18, 7, 9, 1, "#fff6cf", 'stroke-width="2"')).join("")).join("") + p("M0 206H200V240H0Z", "#9aa3b8") + p("M10 224H40M80 224H110M150 224H180", "", 'stroke="#fff" stroke-width="4"') },
    natt: { h: him("#142250", "#38509c"), s: p("M168 22A22 22 0 1 0 182 60A18 18 0 1 1 168 22Z", "#ffe89a") + st([[30, 34, 5], [64, 20, 4], [20, 84, 4], [120, 22, 3], [180, 96, 4], [14, 140, 3]], "#fff") + p("M0 204Q60 186 110 202Q160 216 200 198V240H0Z", "#2b5a55") },
    slott: { h: him("#d9c8ff", "#fff0fa"), s: p("M10 206V120H40V206ZM160 206V120H190V206ZM36 206V146H164V206Z", "#c9b6ff") + p("M6 120L25 84L44 120ZM156 120L175 84L194 120Z", "#ff6a9c") + p("M25 84V70L38 76L25 80M175 84V70L188 76L175 80", "#ffd23f", 'stroke-width="2.500"') + r(19, 136, 12, 16, 6, "#5b4a9c", 'stroke-width="2.500"') + r(169, 136, 12, 16, 6, "#5b4a9c", 'stroke-width="2.500"') + p("M0 204Q100 192 200 204V240H0Z", "#8fdc6f") },
    vulkan: { h: him("#ffb08a", "#ffe6b8"), s: g(p("M10 206L74 70H126L190 206Z", "#8a5a52") + p("M74 70H126Q122 90 116 82Q110 108 102 84Q94 100 88 82Q80 94 74 70Z", "#ff4f3b") + c(92, 46, 11, "#d8c7c2", 'stroke-width="3"') + c(112, 32, 13, "#e8dbd6", 'stroke-width="3"') + c(94, 18, 10, "#f2e9e6", 'stroke-width="3"'), 'transform="translate(66 0)"') + p("M0 206Q100 194 200 206V240H0Z", "#7fc06a") },
    planet: { h: him("#ff9ec7", "#ffe3c2"), s: c(158, 46, 26, "#a98bff") + e(158, 46, 42, 9, "none", 'stroke="#fff3a8" stroke-width="5" transform="rotate(14 158 46)"') + c(34, 34, 9, "#fff3a8") + p("M0 200Q50 182 100 198T200 196V240H0Z", "#5fd6b4") + [[24, 206, 10], [178, 204, 12]].map(([x, y, q]) => p(`M${x} ${y}V${y - 26}`, "", 'stroke-width="5"') + c(x, y - 34, q, "#ff6a9c")).join("") },
    undervei: { h: him("#8fd3ff", "#e6f7ff"), s: sky(18, 60, 1) + sky(126, 44, .9) + p("M0 208Q100 170 200 208V240H0Z", "#6fce5a") + p("M88 240Q96 214 100 192Q104 214 112 240Z", "#fff3cf", 'stroke-width="3"') },
    fest: { h: him("#ffe08a", "#fff6d8"), s: p("M0 20Q50 52 100 30T200 24", "", 'stroke-width="2.500"') + [[14, 28, "#ff4f3b"], [44, 38, "#5ab0ff"], [76, 38, "#6fce5a"], [108, 28, "#ff8fc4"], [140, 24, "#a98bff"], [172, 24, "#ff9f45"]].map(([x, y, f]) => p(`M${x - 9} ${y}H${x + 9}L${x} ${y + 20}Z`, f, 'stroke-width="2.500"')).join("") + [[20, 90, "#ff4f3b"], [180, 84, "#5ab0ff"], [16, 150, "#6fce5a"], [186, 140, "#ff8fc4"]].map(([x, y, f]) => r(x, y, 8, 5, 2, f, N + ` transform="rotate(${x} ${x} ${y})"`)).join("") + p("M0 210H200V240H0Z", "#ff9f7a") }
  };
  function sky(x, y, s) { return g(p("M10 24C-2 24 -2 8 10 8C12 -4 32 -6 38 6C50 2 58 14 50 24Z", "#fff"), `transform="translate(${x} ${y}) scale(${s})"`); }

  /* ---------- Kjæledyr: står på (0, 0), opptil 44 høye ---------- */
  const oyne = (x1, x2, y, q = 2.6) => c(x1, y, q, INK, N) + c(x2, y, q, INK, N) + c(x1 + 1, y - 1, q * .35, "#fff", N) + c(x2 + 1, y - 1, q * .35, "#fff", N);
  const DYR = {
    ingen: "",
    katt: p("M14 -4C28 -6 26 -24 20 -28", "", `stroke-width="8"`) + p("M14 -4C28 -6 26 -24 20 -28", "", 'stroke="#ff9f45" stroke-width="3.5"') + e(0, -10, 15, 11, "#ff9f45") + p("M-15 -26L-14 -42L-4 -35H4L14 -42L15 -26C15 -14 -15 -14 -15 -26Z", "#ff9f45") + oyne(-6, 6, -28) + p("M-3 -22Q0 -19 3 -22", "", 'stroke-width="2.2"'),
    hund: p("M12 -10L22 -22", "", 'stroke-width="6"') + e(0, -9, 15, 10, "#e8c49a") + e(0, -27, 15, 13, "#e8c49a") + g(e(-14, -26, 6, 11, "#94633a") + e(14, -26, 6, 11, "#94633a"), "") + oyne(-5, 5, -30) + e(0, -23, 4, 3, INK, N) + p("M0 -20V-17M-4 -16Q0 -13 4 -16", "", 'stroke-width="2.2"'),
    snegl: p("M-20 0H16C24 0 24 -10 20 -20", "", `stroke-width="12"`) + p("M-20 0H16C24 0 24 -10 20 -20", "", 'stroke="#ffd9a0" stroke-width="6.500"') + c(-4, -14, 14, "#ff8fc4") + p("M-4 -14m0 -8a8 8 0 1 1 -7 4a5 5 0 1 0 6 -1", "", 'stroke-width="2.500"') + p("M18 -24L15 -34M23 -24L27 -33", "", 'stroke-width="2.500"') + c(15, -35, 2.500, INK, N) + c(27, -34, 2.500, INK, N),
    fugl: e(0, -16, 15, 14, "#5ab0ff") + p("M-14 -16L-26 -22L-24 -10Z", "#2f86dc") + p("M12 -20L23 -16L12 -13Z", "#ff9f45") + c(6, -21, 3, INK, N) + p("M-6 -12Q2 -6 6 -14", "#2f86dc", 'stroke-width="2.500"') + p("M-4 -2V2M4 -2V2", "", 'stroke-width="3"') + p("M-2 -30Q0 -38 6 -36", "", 'stroke-width="3"'),
    fisk: p("M-20 -26C-24 -4 -10 0 0 0C10 0 24 -4 20 -26Z", "#bfeaff", 'fill-opacity=".9"') + p("M-19 -22Q-10 -27 0 -22T19 -22", "", 'stroke="#5ab0ff" stroke-width="3"') + p("M-9 -11C-3 -18 7 -17 10 -11C7 -5 -3 -4 -9 -11ZM-9 -11L-15 -16V-6Z", "#ff9f45", 'stroke-width="2.500"') + c(6, -12, 1.8, INK, N) + e(0, -27, 20, 4, "none"),
    dino: p("M16 -2C28 0 32 -8 32 -16C26 -10 20 -12 14 -14Z", "#6fce5a") + p("M-14 0V-14C-16 -20 -18 -38 -4 -40C10 -42 16 -34 14 -24C20 -14 18 -4 16 0H8V-5H-4V0Z", "#6fce5a") + p("M12 -34L20 -36L16 -27L23 -26L17 -18", "#ff9f45", 'stroke-width="2.500"') + oyne(-9, 1, -31, 2.4) + p("M-9 -23Q-4 -19 1 -23", "", 'stroke-width="2.2"'),
    spokelse: g(p("M-15 0V-24C-15 -44 15 -44 15 -24V0L10 -5L5 0L0 -5L-5 0L-10 -5Z", "#fff") + oyne(-5, 5, -25, 3) + e(0, -17, 3, 4, INK, N) + c(-10, -19, 2.500, "#ffb3cf", N) + c(10, -19, 2.500, "#ffb3cf", N), 'class="fig-svev"'),
    robot: r(-13, -20, 26, 18, 4, "#a9b3c6") + r(-15, -40, 30, 20, 6, "#c9d1dc") + p("M0 -40V-47", "") + c(0, -49, 3, "#ff4f3b", 'stroke-width="2"') + c(-6, -31, 4, "#5dffd0", 'stroke-width="2"') + c(6, -31, 4, "#5dffd0", 'stroke-width="2"') + p("M-5 -24H5", "", 'stroke-width="2.500"') + c(-7, 0, 4.500, "#3b3560") + c(7, 0, 4.500, "#3b3560") + c(0, -11, 3, "#ffd23f", 'stroke-width="2"'),
    marihone: p("M-18 0C-20 -26 20 -26 18 0Z", "#ff4f3b") + p("M0 -20V0", "") + c(-8, -9, 3, INK, N) + c(8, -7, 3, INK, N) + c(-3, -15, 2.500, INK, N) + c(10, -14, 2, INK, N) + c(18, -7, 7, "#3b3560") + c(20, -9, 1.800, "#fff", N) + p("M20 -13L24 -20", "", 'stroke-width="2.500"'),
    skilpadde: e(20, -12, 8, 7, "#8fdc6f") + c(23, -14, 1.800, INK, N) + p("M-14 -2V2M8 -2V2", "", 'stroke-width="7"') + p("M-20 -4C-20 -30 16 -30 16 -4Z", "#3fa85a") + p("M-10 -6L-6 -16H4L8 -6M-6 -16L-9 -22M4 -16L7 -21", "", 'stroke-width="2.500"') + p("M-20 -4H16", ""),
    kanin: g(e(-6, -42, 5, 13, "#f7f7fb") + e(7, -42, 5, 13, "#f7f7fb"), "") + c(14, -6, 5, "#fff") + e(0, -9, 14, 10, "#f7f7fb") + c(0, -26, 13, "#f7f7fb") + oyne(-5, 5, -28) + p("M-2 -23H2L0 -20Z", "#ff7fa5", 'stroke-width="1.500"') + c(-9, -22, 2.500, "#ffb3cf", N) + c(9, -22, 2.500, "#ffb3cf", N),
    slim: g(p("M-20 0C-22 -20 -14 -32 0 -32C14 -32 22 -20 20 0Q10 3 0 0Q-10 3 -20 0Z", "#8fe07a", 'fill-opacity=".92"') + oyne(-6, 6, -16, 3) + p("M-4 -9Q0 -5 4 -9", "", 'stroke-width="2.500"') + e(-9, -24, 4, 2.500, "#fff", N + ' opacity=".7"'), 'class="fig-slim"'),
    bie: g(e(-4, -34, 8, 11, "#dff4ff", 'transform="rotate(-24 -4 -34)"') + e(8, -34, 8, 11, "#dff4ff", 'transform="rotate(20 8 -34)"') + e(0, -20, 18, 13, "#ffd23f") + p("M-6 -32V-8M4 -33V-7", "", 'stroke-width="5"') + c(12, -22, 2.400, INK, N) + p("M-18 -20L-24 -20", "", 'stroke-width="3"') + p("M10 -16Q13 -13 16 -17", "", 'stroke-width="2.200"'), 'class="fig-svev"'),
    ugle: p("M-16 -4C-20 -22 -18 -34 -16 -42L-6 -36H6L16 -42C18 -34 20 -22 16 -4Q0 4 -16 -4Z", "#b07a4a") + e(0, -11, 9, 9, "#f0d9b8", 'stroke-width="2.500"') + c(-7, -28, 7, "#fff", 'stroke-width="2.500"') + c(7, -28, 7, "#fff", 'stroke-width="2.500"') + c(-6, -28, 3, INK, N) + c(6, -28, 3, INK, N) + p("M-2.500 -23H2.500L0 -18Z", "#ff9f45", 'stroke-width="2"'),
    pinnsvin: p("M-22 -4L-26 -12L-19 -14L-22 -23L-13 -21L-12 -31L-4 -25L2 -33L6 -23L14 -24L14 -4Z", "#94633a") + p("M10 -18C20 -18 24 -10 28 -8C26 -2 16 0 8 0H-16Q8 -4 10 -18Z", "#f0d9b8") + c(28, -8, 2.500, INK, N) + c(18, -11, 2, INK, N),
    enhjorning: e(0, -9, 15, 10, "#fff") + p("M-14 -8C-26 -10 -26 2 -20 4C-18 -2 -14 0 -12 -2Z", "#a98bff", 'stroke-width="2.500"') + p("M4 -14V-34Q14 -42 22 -30L26 -24Q22 -18 14 -20V-10Z", "#fff") + p("M4 -14C-4 -20 -4 -36 8 -38Q4 -28 8 -18Z", "#ff8fc4", 'stroke-width="2.500"') + p("M13 -38L20 -52L19 -35Z", "#ffd23f", 'stroke-width="2.500"') + c(16, -29, 2, INK, N)
  };

  /* ---------- Butikken: hva alt heter og koster ---------- */
  // Pris 0 = alle har den fra start. Id-ene lagres i kjøpene (figur:<kategori>-<id>) og må ikke endres.
  const liste = s => s.trim().split("|").map(t => { const [id, navn, pris] = t.split(":"); return { id, navn, pris: +pris }; });
  const KATEGORIER = [
    { id: "kropp", navn: "Kropp", utsnitt: "hel", ting: liste("klump:Romklump:0|katt:Katt:0|bamse:Bamse:0|kanin:Kanin:15|gris:Gris:20|ape:Ape:25|rev:Rev:30|panda:Panda:35|pingvin:Pingvin:40|love:Løve:50|robot:Robot:60|monster:Monster:70|blekksprut:Blekksprut:80|dino:Dino:100|enhjorning:Enhjørning:120|drage:Drage:150") },
    { id: "farge", navn: "Farge", utsnitt: "hel", ting: liste("mint:Mint:0|bla:Blå:0|oransje:Oransje:0|rosa:Rosa:0|gul:Gul:5|gronn:Grønn:5|lilla:Lilla:5|rod:Rød:5|brun:Brun:5|hvit:Hvit:10|gra:Grå:10|svart:Svart:10|turkis:Turkis:10|fersken:Fersken:10|is:Is:40|gull:Gull:80|regnbue:Regnbue:100|galakse:Galakse:120") },
    { id: "monster", navn: "Mønster", utsnitt: "hel", ting: liste("ingen:Ingen:0|prikker:Prikker:10|striper:Striper:15|hjerter:Hjerter:20|stjerner:Stjerner:25|skjell:Skjell:30|lyn:Lyn:35|konfetti:Konfetti:40") },
    { id: "oyne", navn: "Øyne", utsnitt: "hode", ting: liste("prikker:Prikker:0|runde:Runde:0|store:Store:5|bla:Blå:10|gronne:Grønne:10|vipper:Vipper:15|sovnig:Søvnige:15|katt:Katteøyne:25|ett:Ett øye:30|tre:Tre øyne:40|stjerner:Stjerner:45|hjerter:Hjerter:45") },
    { id: "munn", navn: "Munn", utsnitt: "hode", ting: liste("smil:Smil:0|ler:Ler:0|katt:Kattemunn:5|liten:Liten:5|tann:En tann:10|oi:Oi!:10|tunge:Tunge:15|tannstilling:Regulering:20|bart:Bart:25|hoggtenner:Hoggtenner:30") },
    { id: "topp", navn: "Hår og horn", utsnitt: "hode", ting: liste("ingen:Ingen:0|antenner:Antenner:0|lugg:Lugg:0|langt:Langt hår:10|kroller:Krøller:10|rotter:Rottefletter:15|fletter:Fletter:15|pigger:Pigger:15|knute:Knute:15|slofe:Sløyfe:20|spire:Spire:20|horn:Horn:30|hanekam:Hanekam:35|gevir:Gevir:40") },
    { id: "harfarge", navn: "Hårfarge", utsnitt: "hode", ting: liste("brun:Brun:0|gul:Gul:0|svart:Svart:0|rod:Rød:5|hvit:Hvit:5|rosa:Rosa:10|bla:Blå:10|gronn:Grønn:10|lilla:Lilla:10|regnbue:Regnbue:50") },
    { id: "hatt", navn: "Hatt", utsnitt: "hode", ting: liste("ingen:Ingen:0|lue:Lue:10|caps:Caps:15|hjelm:Sykkelhjelm:15|bursdag:Bursdagshatt:20|jordbar:Jordbærhatt:25|kokk:Kokkehatt:25|blomster:Blomsterkrans:30|nisse:Nisselue:30|cowboy:Cowboyhatt:35|hodetlf:Hodetelefoner:35|floss:Flosshatt:40|propell:Propellhatt:45|pirat:Pirathatt:50|viking:Vikinghjelm:60|trollmann:Trollmannshatt:70|astronaut:Romhjelm:90|krone:Krone:120") },
    { id: "briller", navn: "Briller", utsnitt: "hode", ting: liste("ingen:Ingen:0|runde:Runde:10|firkant:Firkantede:10|sol:Solbriller:20|svomme:Svømmebriller:20|lapp:Lapp:20|tredbriller:3D-briller:25|lupe:Lupe:25|hjerte:Hjertebriller:35|stjerne:Stjernebriller:35|maske:Maske:40|regnbue:Regnbuebriller:50") },
    { id: "klaer", navn: "Klær", utsnitt: "hel", ting: liste("ingen:Ingen:0|stripet:Stripete genser:0|skjerf:Skjerf:10|sloyfe:Sløyfe:10|hettegenser:Hettegenser:15|snekkerbukse:Snekkerbukse:20|kjole:Kjole:20|regnjakke:Regnjakke:20|pysj:Pysj:25|strikk:Strikkegenser:25|fotball:Fotballdrakt:30|ballett:Ballettkjole:35|kappe:Kappe:40|smoking:Smoking:45|medalje:Medalje:50|superhelt:Superhelt:70|romdrakt:Romdrakt:80|ridder:Ridder:100") },
    { id: "hand", navn: "I hånda", utsnitt: "hel", ting: liste("ingen:Ingen:0|blomst:Blomst:0|ballong:Ballong:5|blyant:Blyant:10|bok:Bok:10|ball:Ball:10|is:Is:15|sparkel:Spade:15|lykt:Lommelykt:20|flagg:Flagg:20|popkorn:Popkorn:20|paraply:Paraply:25|mikrofon:Mikrofon:25|lanterne:Lykt:30|drage:Drage:35|gitar:Gitar:45|skjold:Skjold:50|rakett:Rakett:60|tryllestav:Tryllestav:75") },
    { id: "bakgrunn", navn: "Bakgrunn", utsnitt: "hel", ting: liste("ingen:Ingen:0|himmel:Himmel:0|undervei:Veien:10|skog:Skog:15|strand:Strand:20|sno:Snø:20|natt:Natt:25|hav:Hav:30|by:By:30|fest:Fest:35|regnbue:Regnbue:45|slott:Slott:55|vulkan:Vulkan:60|rom:Verdensrommet:70|planet:Rar planet:90") },
    { id: "dyr", navn: "Kjæledyr", utsnitt: "0 150 92 90", ting: liste("ingen:Ingen:0|snegl:Snegl:20|marihone:Marihøne:20|fugl:Fugl:30|fisk:Fisk:30|katt:Katt:40|hund:Hund:40|kanin:Kanin:45|skilpadde:Skilpadde:45|pinnsvin:Pinnsvin:50|ugle:Ugle:55|bie:Bie:55|slim:Slim:65|spokelse:Spøkelse:75|robot:Robot:90|dino:Dino:110|enhjorning:Enhjørning:140") }
  ];
  const STANDARD = { kropp: "klump", farge: "mint", monster: "ingen", oyne: "runde", munn: "smil", topp: "antenner", harfarge: "brun", hatt: "ingen", briller: "ingen", klaer: "ingen", hand: "ingen", bakgrunn: "ingen", dyr: "ingen" };
  const FINNES = {};
  KATEGORIER.forEach(k => { FINNES[k.id] = new Set(k.ting.map(t => t.id)); });

  function vask(f) {
    const ut = {};
    f = f && typeof f === "object" ? f : {};
    for (const k in STANDARD) ut[k] = typeof f[k] === "string" && FINNES[k].has(f[k]) ? f[k] : STANDARD[k];
    return ut;
  }

  // Bevegelsene. Klassene begynner med fig-, så de ikke kolliderer med siden figuren står på.
  const STIL = `.fig-b [class^="fig-"]{transform-box:fill-box}.fig-pust{transform-origin:50% 100%;animation:fig-pust 3.4s ease-in-out infinite}.fig-hode{transform-origin:50% 100%;animation:fig-hode 5s ease-in-out infinite}.fig-blunk{transform-origin:50% 50%;animation:fig-blunk 4.6s infinite}.fig-hopp{transform-origin:50% 100%;animation:fig-hopp .62s cubic-bezier(.3,0,.4,1) infinite}.fig-vink{transform-origin:0% 100%;animation:fig-vink .5s ease-in-out infinite alternate}.fig-blink{animation:fig-blink 2.4s ease-in-out infinite}.fig-gnist{transform-origin:50% 50%;animation:fig-gnist 2.2s ease-in-out infinite}.fig-svev{animation:fig-svev 2.6s ease-in-out infinite}.fig-slim{transform-origin:50% 100%;animation:fig-slim 1.8s ease-in-out infinite}.fig-propell{transform-origin:50% 50%;animation:fig-propell .7s linear infinite}.fig-z{animation:fig-z 3s ease-in-out infinite}
@keyframes fig-pust{50%{transform:scale(1.012,.985)}}@keyframes fig-hode{25%{transform:rotate(-1.6deg)}75%{transform:rotate(1.6deg)}}@keyframes fig-blunk{0%,94%,100%{transform:scaleY(1)}97%{transform:scaleY(.08)}}@keyframes fig-hopp{0%,100%{transform:scale(1.04,.94)}50%{transform:translateY(-14px) scale(.98,1.03)}}@keyframes fig-vink{from{transform:rotate(-12deg)}to{transform:rotate(16deg)}}@keyframes fig-blink{50%{opacity:.25}}@keyframes fig-gnist{50%{transform:scale(1.18) rotate(14deg)}}@keyframes fig-svev{50%{transform:translateY(-5px)}}@keyframes fig-slim{50%{transform:scale(1.07,.92)}}@keyframes fig-propell{50%{transform:scaleX(.15)}}@keyframes fig-z{0%{opacity:0;transform:translate(0,6px)}40%{opacity:1}100%{opacity:0;transform:translate(8px,-14px)}}
@media (prefers-reduced-motion:reduce){.fig-b *{animation:none!important}}`;

  function svg(figur, valg) {
    const v = valg || {}, f = vask(figur), u = ["hurra", "tenker", "trist", "vink", "sover"].includes(v.uttrykk) ? v.uttrykk : "glad";
    const nr = "f" + (++lopenr).toString(36) + Math.random().toString(36).slice(2, 5);
    const F = FARGE[f.farge], K = KROPPER[f.kropp](F), har = HARFARGE[f.harfarge];
    const kl = KLAER[f.klaer] || {}, bg = BAKGRUNN[f.bakgrunn];
    const kf = K.kroppsfarge || F[0], lem = K.lem || F[0], fot = K.fot || lem;
    const A = ARM[u === "hurra" ? "opp" : u === "vink" ? "vink" : u === "tenker" ? "tenk" : "ned"];
    const klipp = s => `<g clip-path="url(#C)">${s}</g>`, klippHode = s => `<g clip-path="url(#D)">${s}</g>`;

    const arm = (d, mitt) => p(d, "", `stroke="${INK}" stroke-width="18"`) + p(d, "", `stroke="${mitt}" stroke-width="11"`)
      + (kl.erme ? p(d, "", `stroke="${INK}" stroke-width="20" pathLength="100" stroke-dasharray="${kl.del} 200" stroke-linecap="butt"`) + p(d, "", `stroke="${kl.erme}" stroke-width="13" pathLength="100" stroke-dasharray="${kl.del - 4} 200" stroke-linecap="butt"`) : "");
    const ben = K.ben || begge(r(75, 190, 17, 30, 6, kl.ben || lem) + p("M68 222C68 212 92 210 94 222Q94 227 81 227Q68 227 68 222Z", fot));
    const dekt = f.hatt !== "ingen" && !["blomster", "hodetlf", "astronaut"].includes(f.hatt);
    const top = TOPP[f.topp](har), toppForan = top[2] && dekt ? "" : top[1];
    const hatt = HATT[f.hatt];

    // Øynene: glade buer når figuren jubler, lukket når den sover, ellers den formen barnet har valgt.
    let oy;
    if (u === "sover") oy = f.oyne === "ett" ? p("M80 90Q100 106 120 90", "", 'stroke-width="5"') : lukket(79) + lukket(121);
    else if (u === "hurra" && !FAST_OYE[f.oyne]) oy = f.oyne === "ett" ? p("M80 96Q100 68 120 96", "", 'stroke-width="5.500"') : lukket(79, 1) + lukket(121, 1) + (f.oyne === "tre" ? g(lukket(100, 1), 'transform="translate(0 -20)"') : "");
    else oy = `<g class="${FAST_OYE[f.oyne] ? "" : "fig-blunk"}">${OYNE[f.oyne](u)}</g>`;
    if (u === "trist") oy += begge(p("M66 76Q74 68 86 70", "", 'stroke-width="4"'));
    if (u === "tenker") oy += p("M108 72Q120 62 132 70", "", 'stroke-width="4"') + p("M68 76Q78 72 90 76", "", 'stroke-width="4"');

    const kinn = begge(e(61, 110, 7.5, 5, "#ff8fab", N + ' opacity=".75"'));
    const hodeform = K.hode || p(HODE, F[0]);
    const HR = HAND[f.hand];
    const hode = `<g class="fig-hode">${K.ore}${hodeform}`
      + klippHode(MONSTER[f.monster](F)) + e(76, 58, 15, 6, "#fff", N + ' opacity=".28" transform="rotate(-24 76 58)"') + K.ansikt + kinn + (K.nese || "")
      + oy + `<g transform="translate(0 ${(K.munnNed || 0) + (K.nese ? 2 : 0)})">${munn(f.munn, u)}</g>` + BRILLER[f.briller] + toppForan + hatt + `</g>`;
    const holder = (HR ? g(HR, `transform="translate(${A[3][0]} ${A[3][1]})"`) : "") + c(A[3][0], A[3][1], 10, lem);
    const hoyre = `<g ${u === "vink" ? 'class="fig-vink"' : ""}>${arm(A[2], lem)}${u === "hurra" ? "" : holder}</g>`;
    const venstre = arm(A[0], lem) + (u === "tenker" ? "" : c(A[1][0], A[1][1], 10, lem));
    const inne = `<g class="${u === "hurra" ? "fig-hopp" : "fig-pust"}">${kl.bak || ""}${top[0]}${K.hale}${ben}${venstre}${hoyre}`
      + p(KROPP, kf) + klipp(MONSTER[f.monster](F)) + K.mage + (kl.t ? kl.t(klipp) : "")
      + hode + (u === "hurra" ? holder : "") + (u === "tenker" ? c(84, 138, 10, lem) + p("M74 171Q62 160 78 146", "", `stroke="${INK}" stroke-width="18"`) + p("M74 171Q62 160 80 144", "", `stroke="${kl.erme && kl.del > 80 ? kl.erme : lem}" stroke-width="11"`) + c(84, 140, 10, lem) : "") + `</g>`;
    const ekstra = u === "tenker" ? `<g class="fig-svev">${c(158, 44, 5, "#fff")}${c(170, 30, 7, "#fff")}</g>`
      : u === "sover" ? ["", "", ""].map((_, i) => `<text class="fig-z" style="animation-delay:${i}s" x="${150 + i * 10}" y="${64 - i * 16}" font-family="'Baloo 2',system-ui,sans-serif" font-weight="800" font-size="${16 + i * 5}" fill="${bg && ["rom", "natt", "hav"].includes(f.bakgrunn) ? "#fff" : INK}" stroke="none">Z</text>`).join("")
      : u === "hurra" ? [[22, 60, "#ffd23f"], [178, 56, "#ff8fc4"], [14, 100, "#5ab0ff"], [186, 96, "#6fce5a"]].map(([x, y, q]) => stjerne(x, y, 7, q, 'stroke-width="2.500" class="fig-blink"')).join("") : "";
    const dyr = DYR[f.dyr] ? g(DYR[f.dyr], 'transform="translate(34 228)"') : "";

    const vb = v.utsnitt === "hode" ? "22 0 156 156" : /^[\d .-]+$/.test(v.utsnitt || "") ? v.utsnitt : "0 0 200 240";
    const st = v.storrelse === undefined ? "100%" : /^\d+(\.\d+)?(%|px|em|rem|vw|vh)?$/.test(String(v.storrelse)) ? String(v.storrelse) : "100%";
    const bakgrunn = bg ? `<g clip-path="url(#B)"><rect width="200" height="240" fill="url(#H)" stroke="none"/>${bg.s}</g>` : "";
    const defs = DEFS + `<clipPath id="C"><path d="${KROPP}"/></clipPath><clipPath id="D"><path d="${HODE}"/></clipPath><clipPath id="B"><rect width="200" height="240" rx="22"/></clipPath>`
      + (bg ? `<linearGradient id="H" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${bg.h[0]}"/><stop offset="1" stop-color="${bg.h[1]}"/></linearGradient>` : "");
    const alt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${st}" style="display:block;overflow:${v.utsnitt && v.utsnitt !== "hel" ? "hidden" : "visible"}" role="img" aria-label="Figuren"${v.ro ? "" : ' class="fig-b"'}><defs>${defs}</defs>${v.ro ? "" : `<style>${STIL}</style>`}<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${bakgrunn}${e(100, 227, 44, 6, INK, N + ' opacity=".16"')}${inne}${dyr}${ekstra}</g></svg>`;
    return alt.replace(/id="([A-Z])"/g, `id="${nr}$1"`).replace(/url\(#([A-Z])\)/g, `url(#${nr}$1)`);
  }

  // Bare kjæledyret, for klistremerker og rommet.
  const dyrSvg = id => Object.hasOwn(DYR, id) ? `<g stroke="${INK}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round">${DYR[id]}</g>` : "";
  const farge = id => (FARGE[id] || FARGE.mint)[0];
  return { svg, vask, KATEGORIER, STANDARD, dyrSvg, farge };
})();
window.FIGUR = FIGUR;
