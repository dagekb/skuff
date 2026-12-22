// Stemplene: egne små tegninger. {F} byttes med fargen barnet har valgt, {L} med en lysere og {M} med en mørkere utgave.
const STEMPLER = (() => {
  const G = t => `<g fill="none" stroke="#1d1a2f" stroke-width="4" stroke-linejoin="round" stroke-linecap="round">${t}</g>`;
  const p = (d, f = "none", x = "") => `<path d="${d}" fill="${f}" ${x}/>`;
  const s = (x, y, r, f = "none", e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const e = (x, y, a, b, f = "none", q = "") => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${f}" ${q}/>`;
  const U = 'stroke="none"', I = "#1d1a2f";
  const oyne = (y = 50, d = 14, r = 4.5) => s(50 - d, y, r, I, U) + s(50 + d, y, r, I, U) + s(50 - d + 1.5, y - 1.6, 1.5, "#fff", U) + s(50 + d + 1.5, y - 1.6, 1.5, "#fff", U);
  const kinn = (y = 60, d = 23) => e(50 - d, y, 5.5, 3.6, "#ff9eb5", U) + e(50 + d, y, 5.5, 3.6, "#ff9eb5", U);
  const munn = (y = 62, b = 7) => p(`M${50 - b} ${y}q${b / 2} ${b * .8} ${b} 0q${b / 2} ${b * .8} ${b} 0`, "none", 'stroke-width="3"');

  const L = {
    hjerte: ["Hjerte", p("M50 86C22 66 10 50 12 33C14 17 38 12 50 32C62 12 86 17 88 33C90 50 78 66 50 86Z", "{F}") + p("M24 34q2-9 11-10", "none", 'stroke="#fff" stroke-width="5"')],
    stjerne: ["Stjerne", p("M50 9L62 36L91 39L69 59L76 88L50 72L24 88L31 59L9 39L38 36Z", "{F}") + s(42, 52, 3.4, I, U) + s(58, 52, 3.4, I, U) + p("M44 60q6 6 12 0", "none", 'stroke-width="3"')],
    sol: ["Sol", Array.from({ length: 8 }, (_, i) => `<path d="M50 6l6 14h-12z" fill="#ff9f1c" transform="rotate(${i * 45} 50 50)"/>`).join("") + s(50, 50, 26, "#ffd21f") + oyne(47, 9, 3.6) + kinn(55, 15) + p("M42 56q8 9 16 0", "none", 'stroke-width="3"')],
    maane: ["Måne", p("M62 12A40 40 0 1 0 88 66A33 33 0 0 1 62 12Z", "#ffe27a") + p("M34 52q4 4 8 0", "none", 'stroke-width="3"') + p("M40 66q7 5 12-1", "none", 'stroke-width="3"')],
    sky: ["Sky", p("M27 74C10 74 8 52 24 49C22 30 46 22 54 37C66 27 82 38 77 51C94 54 91 74 75 74Z", "#fff") + oyne(56, 9, 3.4) + p("M45 62q5 5 10 0", "none", 'stroke-width="3"')],
    regnbue: ["Regnbue", ["#f0443a", "#ff9f1c", "#ffd21f", "#3bbf5c", "#3a8dff", "#8a4fd8"].map((f, i) => `<path d="M${10 + i * 5} 72A${40 - i * 5} ${40 - i * 5} 0 0 1 ${90 - i * 5} 72" stroke="${f}" stroke-width="6"/>`).join("") + p("M8 78C2 78 2 66 11 66C13 58 27 58 28 67C37 67 37 78 29 78Z", "#fff") + p("M71 78C63 78 63 67 72 67C73 58 87 58 89 66C98 66 98 78 92 78Z", "#fff")],
    lyn: ["Lyn", p("M58 7L20 55H45L36 93L80 40H54Z", "#ffd21f")],
    snofnugg: ["Snøfnugg", Array.from({ length: 6 }, (_, i) => `<path d="M50 50V9M50 22l-10-9M50 22l10-9M50 35l-8-7M50 35l8-7" stroke="{F}" stroke-width="5" transform="rotate(${i * 60} 50 50)"/>`).join("")],
    blomst: ["Blomst", Array.from({ length: 6 }, (_, i) => `<ellipse cx="50" cy="25" rx="14" ry="18" fill="{F}" transform="rotate(${i * 60} 50 50)"/>`).join("") + s(50, 50, 14, "#ffd21f") + s(45, 48, 2.2, I, U) + s(55, 48, 2.2, I, U) + p("M46 54q4 4 8 0", "none", 'stroke-width="2.6"')],
    tulipan: ["Tulipan", p("M50 50V93", "none", 'stroke="#2fa84f" stroke-width="6"') + p("M50 90C30 88 22 74 22 62C38 64 48 74 50 90ZM50 90C70 88 78 74 78 62C62 64 52 74 50 90Z", "#3bbf5c") + p("M28 20L41 32L50 12L59 32L72 20C78 42 68 58 50 58C32 58 22 42 28 20Z", "{F}")],
    blad: ["Blad", p("M50 94V70", "none", 'stroke-width="5"') + p("M50 72C32 80 20 70 24 60C10 58 8 44 18 40C12 28 24 18 34 26C36 12 50 6 50 6C50 6 64 12 66 26C76 18 88 28 82 40C92 44 90 58 76 60C80 70 68 80 50 72Z", "{F}") + p("M50 72V24M50 60L34 48M50 60L66 48M50 44L38 34M50 44L62 34", "none", 'stroke-width="3"')],
    klover: ["Kløver", p("M52 56C52 74 56 84 66 92", "none", 'stroke="#2fa84f" stroke-width="6"') + [0, 90, 180, 270].map(v => `<path d="M50 48C38 40 28 30 34 20C40 12 50 18 50 24C50 18 60 12 66 20C72 30 62 40 50 48Z" fill="#3bbf5c" transform="rotate(${v} 50 50)"/>`).join("")],
    sopp: ["Sopp", p("M38 56C38 70 32 90 50 90C68 90 62 70 62 56Z", "#fff4d6") + p("M10 54C10 26 28 12 50 12C72 12 90 26 90 54C78 62 22 62 10 54Z", "#e8322b") + s(34, 34, 7, "#fff") + s(60, 26, 6, "#fff") + s(72, 44, 7, "#fff") + s(48, 46, 5, "#fff") + s(44, 72, 2.6, I, U) + s(56, 72, 2.6, I, U) + p("M46 78q4 4 8 0", "none", 'stroke-width="2.6"')],
    gran: ["Gran", p("M43 78H57V93H43Z", "#8b5a2b") + p("M50 6L70 34H62L78 56H68L86 80H14L32 56H22L38 34H30Z", "#2fa84f") + s(42, 46, 4, "#ff4f3b", 'stroke-width="2.5"') + s(60, 62, 4, "#ffd21f", 'stroke-width="2.5"') + s(36, 70, 4, "#6ec6ff", 'stroke-width="2.5"')],
    eple: ["Eple", p("M50 30C38 20 14 24 14 50C14 74 34 92 50 84C66 92 86 74 86 50C86 24 62 20 50 30Z", "{F}") + p("M50 30C50 20 52 14 58 8", "none", 'stroke-width="5"') + p("M56 18C62 8 76 8 82 12C78 24 66 26 56 18Z", "#3bbf5c") + p("M25 46q2-9 10-11", "none", 'stroke="#fff" stroke-width="5"')],
    jordbaer: ["Jordbær", p("M50 92C28 82 12 56 18 36C28 26 72 26 82 36C88 56 72 82 50 92Z", "#e8322b") + p("M50 34L30 40L32 28L18 24L38 18L50 8L62 18L82 24L68 28L70 40Z", "#3bbf5c") + [[34, 52], [50, 50], [66, 52], [42, 64], [58, 64], [50, 77]].map(([x, y]) => e(x, y, 2, 3, "#ffe27a", U)).join("")],
    is: ["Iskrem", p("M30 50L50 95L70 50Z", "#e0a458") + p("M36 62L58 78M42 74L64 60", "none", 'stroke-width="2.6"') + p("M22 50C16 36 24 30 30 30C30 12 70 12 70 30C78 30 84 38 78 50C72 58 66 50 60 54C54 60 46 60 40 54C34 50 28 58 22 50Z", "{F}") + s(50, 12, 6, "#e8322b")],
    kake: ["Kake", p("M22 54H78L70 90H30Z", "#6ec6ff") + p("M38 56L42 88M62 56L58 88M50 56V88", "none", 'stroke-width="3"') + p("M18 54C12 42 22 36 28 38C28 26 40 22 46 26C52 16 70 24 70 36C80 34 88 44 82 54Z", "{F}") + s(50, 15, 7, "#e8322b") + p("M52 8q3-5 8-5", "none", 'stroke-width="3"')],
    ballong: ["Ballong", p("M50 70C40 80 60 84 50 96", "none", 'stroke-width="3"') + p("M50 66L43 74H57Z", "{F}") + e(50, 37, 27, 31, "{F}") + p("M34 30q2-11 11-13", "none", 'stroke="#fff" stroke-width="5"')],
    katt: ["Katt", p("M20 44L17 12L40 26Q50 23 60 26L83 12L80 44C88 70 70 86 50 86C30 86 12 70 20 44Z", "#ffb25a") + p("M25 24L27 34L35 29ZM75 24L73 34L65 29Z", "#ff9eb5", U) + oyne(52, 15) + p("M46 60H54L50 65Z", "#ff7f97", 'stroke-width="2.5"') + munn(66, 7) + p("M8 54L22 57M8 67L22 64M92 54L78 57M92 67L78 64", "none", 'stroke-width="2.6"') + p("M50 26V36M42 28V34M58 28V34", "none", 'stroke-width="3"')],
    hund: ["Hund", p("M50 14C74 14 82 32 80 54C80 76 66 88 50 88C34 88 20 76 20 54C18 32 26 14 50 14Z", "#e8c08f") + p("M26 22C8 18 4 42 12 62C22 64 28 48 28 32ZM74 22C92 18 96 42 88 62C78 64 72 48 72 32Z", "#8b5a2b") + e(50, 66, 17, 14, "#fff") + oyne(46, 13) + e(50, 58, 7, 5, I, U) + p("M50 63V68", "none", 'stroke-width="3"') + munn(68, 7) + p("M46 72C46 82 54 82 54 72", "#ff7f97", 'stroke-width="2.6"')],
    kanin: ["Kanin", p("M36 42C22 22 24 4 32 4C42 4 46 24 45 40ZM64 42C78 22 76 4 68 4C58 4 54 24 55 40Z", "#fff") + p("M35 32C30 20 30 12 33 12C38 12 40 24 40 34ZM65 32C70 20 70 12 67 12C62 12 60 24 60 34Z", "#ffb3c7", U) + e(50, 64, 30, 28, "#fff") + oyne(58, 13) + kinn(70, 20) + p("M46 65H54L50 70Z", "#ff7f97", 'stroke-width="2.5"') + munn(71, 6) + p("M46 76H54V83H46Z", "#fff", 'stroke-width="2.5"')],
    bjorn: ["Bjørn", s(24, 26, 13, "#a9713f") + s(76, 26, 13, "#a9713f") + s(24, 26, 6, "#e8c08f", U) + s(76, 26, 6, "#e8c08f", U) + e(50, 54, 36, 34, "#a9713f") + e(50, 66, 17, 14, "#f0d3a8") + oyne(48, 14) + e(50, 60, 6, 4.4, I, U) + munn(66, 6)],
    panda: ["Panda", s(24, 26, 13, "#2b2740") + s(76, 26, 13, "#2b2740") + e(50, 54, 36, 34, "#fff") + `<ellipse cx="34" cy="50" rx="9" ry="12" fill="#2b2740" stroke="none" transform="rotate(25 34 50)"/><ellipse cx="66" cy="50" rx="9" ry="12" fill="#2b2740" stroke="none" transform="rotate(-25 66 50)"/>` + s(36, 49, 3.4, "#fff", U) + s(64, 49, 3.4, "#fff", U) + e(50, 64, 5.5, 4, I, U) + munn(69, 6) + kinn(66, 24)],
    rev: ["Rev", p("M14 12L36 26Q50 22 64 26L86 12L86 46C84 62 66 82 50 90C34 82 16 62 14 46Z", "#ff8a3c") + p("M14 46C28 44 40 56 50 74C60 56 72 44 86 46C84 62 66 82 50 90C34 82 16 62 14 46Z", "#fff") + p("M21 24L24 36L31 29ZM79 24L76 36L69 29Z", "#5f3a24", U) + s(34, 46, 4.5, I, U) + s(66, 46, 4.5, I, U) + e(50, 82, 6.5, 5, I, U)],
    frosk: ["Frosk", s(28, 28, 14, "#7fd04b") + s(72, 28, 14, "#7fd04b") + e(50, 58, 38, 28, "#7fd04b") + s(28, 27, 7.5, "#fff", 'stroke-width="3"') + s(72, 27, 7.5, "#fff", 'stroke-width="3"') + s(29, 28, 3.6, I, U) + s(71, 28, 3.6, I, U) + p("M28 60C36 76 64 76 72 60", "none") + kinn(62, 31) + s(46, 50, 1.6, I, U) + s(54, 50, 1.6, I, U)],
    gris: ["Gris", p("M20 34L16 14L36 20ZM80 34L84 14L64 20Z", "#ff9eb5") + e(50, 54, 37, 34, "#ffc1d1") + e(50, 62, 14, 10, "#ff9eb5") + e(45, 62, 2.4, 4, I, U) + e(55, 62, 2.4, 4, I, U) + oyne(45, 17) + p("M42 78q8 6 16 0", "none", 'stroke-width="3"')],
    ugle: ["Ugle", p("M20 20C30 24 36 18 50 18C64 18 70 24 80 20C88 46 86 88 50 90C14 88 12 46 20 20Z", "#a9713f") + p("M32 62C36 54 42 58 50 58C58 58 64 54 68 62C70 78 62 86 50 86C38 86 30 78 32 62Z", "#f0d3a8", 'stroke-width="3"') + s(35, 42, 14, "#fff") + s(65, 42, 14, "#fff") + s(37, 43, 6, I, U) + s(63, 43, 6, I, U) + s(39, 41, 2, "#fff", U) + s(65, 41, 2, "#fff", U) + p("M45 50L50 60L55 50Z", "#ff9f1c", 'stroke-width="3"') + p("M42 68q4 4 8 0q4 4 8 0M46 76q4 4 8 0", "none", 'stroke-width="2.6"')],
    pingvin: ["Pingvin", p("M50 8C74 8 82 34 82 58C82 80 70 90 50 90C30 90 18 80 18 58C18 34 26 8 50 8Z", "#2b3a67") + p("M50 34C60 22 72 32 70 50C74 72 66 84 50 84C34 84 26 72 30 50C28 32 40 22 50 34Z", "#fff", 'stroke-width="3"') + oyne(44, 10, 4) + p("M43 51H57L50 60Z", "#ff9f1c", 'stroke-width="3"') + p("M26 90H46M54 90H74", "none", 'stroke="#ff9f1c" stroke-width="7"') + kinn(54, 17)],
    fisk: ["Fisk", p("M70 50L94 28C90 44 90 56 94 72Z", "{F}") + p("M46 26C52 12 66 14 68 30Z", "{L}") + e(44, 50, 36, 26, "{F}") + p("M40 26C50 38 50 62 40 74", "none", 'stroke-width="3"') + s(26, 44, 7, "#fff", 'stroke-width="3"') + s(25, 45, 3.2, I, U) + p("M14 58q8 4 13-1", "none", 'stroke-width="3"') + p("M56 42q5 4 0 8M66 48q5 4 0 8M56 58q5 4 0 8", "none", 'stroke-width="3"')],
    sommerfugl: ["Sommerfugl", p("M50 46C36 10 6 12 10 36C12 52 32 56 50 50C68 56 88 52 90 36C94 12 64 10 50 46Z", "{F}") + p("M50 50C32 52 18 66 26 80C36 92 50 72 50 56C50 72 64 92 74 80C82 66 68 52 50 50Z", "{L}") + s(27, 32, 6, "{L}", 'stroke-width="3"') + s(73, 32, 6, "{L}", 'stroke-width="3"') + e(50, 54, 5, 22, "#5b4a7a") + p("M48 33C46 22 42 18 36 16M52 33C54 22 58 18 64 16", "none", 'stroke-width="3"')],
    marihone: ["Marihøne", s(50, 24, 15, "#2b2740") + p("M50 24C76 24 88 44 86 62C84 82 68 92 50 92C32 92 16 82 14 62C12 44 24 24 50 24Z", "#e8322b") + p("M50 24V92", "none") + [[32, 48], [68, 48], [30, 70], [70, 70]].map(([x, y]) => s(x, y, 6.5, "#2b2740", U)).join("") + s(44, 18, 3, "#fff", U) + s(56, 18, 3, "#fff", U) + p("M42 11C40 5 36 4 33 5M58 11C60 5 64 4 67 5", "none", 'stroke-width="3"')],
    snegl: ["Snegl", p("M12 86C8 74 14 60 22 60C30 60 28 74 40 76H88C92 84 88 90 80 90H22C16 90 13 88 12 86Z", "#ffe0a8") + p("M16 62L10 46M24 60L26 44", "none", 'stroke-width="3.4"') + s(10, 44, 3.4, I, U) + s(26, 42, 3.4, I, U) + s(60, 50, 29, "{F}") + p("M60 50C60 44 68 44 68 51C68 60 52 62 50 50C49 36 70 32 77 46C82 60 72 70 60 70", "none") + p("M16 76q4 3 7 0", "none", 'stroke-width="2.8"')],
    hval: ["Hval", p("M8 56C8 36 26 28 44 30C62 32 66 50 78 48C80 42 79 37 77 33C71 34 65 30 64 22C71 20 78 23 81 29C84 22 91 19 97 22C97 30 91 35 85 34C89 46 89 58 84 67C78 80 60 85 44 85C22 85 8 74 8 56Z", "#5aa9e6") + p("M10 65C24 73 50 75 70 66C64 80 54 85 42 85C24 85 13 77 10 65Z", "#dff1ff", 'stroke-width="3"') + s(28, 52, 3.8, I, U) + p("M36 22C36 14 28 12 24 16M36 22C36 14 44 12 48 16", "none", 'stroke="#3a8dff"') + p("M20 60q5 5 10 1", "none", 'stroke-width="2.8"')],
    bil: ["Bil", p("M8 66C8 52 14 50 24 48L34 30H64L78 48C90 50 92 54 92 66V72H8Z", "{F}") + p("M38 36H49V48H31ZM54 36H61L70 48H54Z", "#dff1ff", 'stroke-width="3"') + s(28, 73, 11, "#2b2740") + s(73, 73, 11, "#2b2740") + s(28, 73, 4, "#fff", U) + s(73, 73, 4, "#fff", U) + s(87, 59, 3, "#ffe27a", 'stroke-width="2.5"')],
    rakett: ["Rakett", p("M40 74C36 84 44 86 50 97C56 86 64 84 60 74Z", "#ff9f1c") + p("M34 50L16 68V82L36 72ZM66 50L84 68V82L64 72Z", "{F}") + p("M50 4C68 18 72 44 64 76H36C28 44 32 18 50 4Z", "#fff") + p("M50 4C59 11 64 20 66 30H34C36 20 41 11 50 4Z", "{F}") + s(50, 46, 9, "#6ec6ff")],
    baat: ["Båt", p("M50 10V66", "none", 'stroke-width="5"') + p("M54 14C74 24 84 44 86 60H54Z", "{F}") + p("M46 24C34 32 24 46 20 60H46Z", "#fff") + p("M10 66H90C86 82 78 88 66 88H34C22 88 14 82 10 66Z", "#a9713f")],
    krone: ["Krone", p("M14 78L8 28L32 48L50 14L68 48L92 28L86 78Z", "#ffd21f") + p("M14 78H86V88H14Z", "#ff9f1c") + s(50, 62, 6, "#e8322b", 'stroke-width="3"') + s(29, 65, 4.5, "#3a8dff", 'stroke-width="3"') + s(71, 65, 4.5, "#3a8dff", 'stroke-width="3"') + s(8, 26, 4, "#fff", 'stroke-width="3"') + s(50, 12, 4, "#fff", 'stroke-width="3"') + s(92, 26, 4, "#fff", 'stroke-width="3"')],
    diamant: ["Diamant", p("M26 16H74L94 42L50 92L6 42Z", "{F}") + p("M6 42H94M26 16L36 42L50 16L64 42L74 16M36 42L50 92L64 42", "none", 'stroke-width="3"') + p("M20 34L27 25", "none", 'stroke="#fff" stroke-width="4"')],
    pote: ["Pote", e(50, 66, 23, 19, "{F}") + e(20, 44, 9, 12, "{F}") + e(39, 25, 9.5, 13, "{F}") + e(61, 25, 9.5, 13, "{F}") + e(80, 44, 9, 12, "{F}")],
    note: ["Note", p("M36 74V22L80 12V64", "none", 'stroke-width="6"') + p("M36 22L80 12V26L36 36Z", "{F}") + e(26, 76, 13, 10, "{F}") + e(70, 66, 13, 10, "{F}")],
    slo: ["Sløyfe", p("M50 50C34 24 10 22 10 34C8 46 8 56 10 68C10 80 34 76 50 50C66 24 90 22 90 34C92 46 92 56 90 68C90 80 66 76 50 50Z", "{F}") + p("M44 60L30 92L42 88L50 66L58 88L70 92L56 60Z", "{L}") + s(50, 50, 10, "{F}")],
    spokelse: ["Spøkelse", p("M18 88V46C18 22 32 10 50 10C68 10 82 22 82 46V88L71 78L60 90L50 79L40 90L29 78Z", "#fff") + e(39, 44, 5, 7, I, U) + e(61, 44, 5, 7, I, U) + e(50, 60, 6, 8, I, U) + kinn(56, 24)],
    romvesen: ["Romvesen", p("M34 20L24 6M66 20L76 6", "none") + s(24, 6, 4.5, "#ffd21f") + s(76, 6, 4.5, "#ffd21f") + p("M50 16C78 16 90 34 84 54C78 76 62 92 50 92C38 92 22 76 16 54C10 34 22 16 50 16Z", "{F}") + `<ellipse cx="34" cy="50" rx="10" ry="14" fill="#1d1a2f" stroke="none" transform="rotate(-22 34 50)"/><ellipse cx="66" cy="50" rx="10" ry="14" fill="#1d1a2f" stroke="none" transform="rotate(22 66 50)"/>` + s(37, 44, 3.4, "#fff", U) + s(69, 44, 3.4, "#fff", U) + p("M42 76q8 6 16 0", "none", 'stroke-width="3"')],
    smil: ["Smil", s(50, 50, 40, "#ffd21f") + e(37, 42, 4.6, 7, I, U) + e(63, 42, 4.6, 7, I, U) + p("M28 56C32 78 68 78 72 56Z", "#fff") + p("M40 71C46 66 54 66 60 71C54 75 46 75 40 71Z", "#ff7f97", U)],
    hus: ["Hus", p("M20 48H80V90H20Z", "{F}") + p("M8 50L50 12L92 50Z", "#e8322b") + p("M66 16H76V34L66 25Z", "#a9713f") + p("M42 90V64H58V90Z", "#a9713f") + p("M26 56H36V68H26ZM64 56H74V68H64Z", "#fff3a8", 'stroke-width="3"') + s(54, 78, 1.6, I, U)]
  };

  const svg = (id, farge) => {
    const f = farge || "#ff4f3b";
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="512" height="512">${G(L[id][1])}</svg>`
      .replaceAll("{F}", f).replaceAll("{L}", PENSLER.bland(f, "#ffffff", .45)).replaceAll("{M}", PENSLER.bland(f, "#000000", .25));
  };
  const fargbar = id => L[id][1].includes("{F}");

  // Ferdig tegnede stempler, klare til bruk midt i en strek
  const klare = new Map();
  const nokkel = (id, farge) => id + (fargbar(id) ? farge : "");
  function gjorKlar(id, farge) {
    const k = nokkel(id, farge);
    // Den som brukes nå, flyttes bakerst, så den ikke er den som kastes når det blir for mange
    const har = klare.get(k); if (har) { klare.delete(k); klare.set(k, har); return har.loft; }
    const post = { c: null };
    klare.set(k, post);
    post.loft = new Promise(ja => {
      const b = new Image();
      b.onload = () => { const c = PENSLER.lerret(360, 360); c.getContext("2d").drawImage(b, 0, 0, 360, 360); post.c = c; ja(c); };
      b.onerror = () => { klare.delete(k); ja(null); };
      b.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg(id, farge));
    });
    if (klare.size > 60) { const [f, g] = klare.entries().next().value; if (g.c) { g.c.width = 0; } klare.delete(f); }
    return post.loft;
  }
  const bilde = (id, farge) => { const p = klare.get(nokkel(id, farge)); return p && p.c; };

  return { liste: Object.keys(L), navn: id => L[id][0], svg, fargbar, gjorKlar, bilde };
})();
