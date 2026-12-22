// Egne ikoner. Omrisset følger tekstfargen, så de virker i lyst og mørkt tema.
const IKONER = (() => {
  const p = (d, f = "none", x = "") => `<path d="${d}" fill="${f}" ${x}/>`;
  const s = (x, y, r, f = "none", e = "") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const U = 'stroke="none"', T = 'stroke-width="2"';
  // En penn på skrå: spiss nederst til venstre
  const penn = (kropp, spiss, topp, ekstra = "") => p("M13 29L31 11L37 17L19 35Z", kropp) + p("M31 11L34 8Q36 6 38 8L40 10Q42 12 40 14L37 17Z", topp) + p("M13 29L9 39L19 35Z", spiss) + ekstra;
  const I = {
    blyant: penn("#ffd23f", "#f0d3a8", "#ff8fa8", p("M9 39l1.6-4 2.4 2.4z", "currentColor", U) + p("M16 32L34 14", "none", T)),
    tusj: p("M10 38L14 27L21 34Z", "#ff4f3b") + p("M14 27L18 23L25 30L21 34Z", "#fff") + p("M18 23L31 10Q33 8 35 10L38 13Q40 15 38 17L25 30Z", "#ff4f3b") + p("M7 42q7 2 14 0", "none", 'stroke="#ff4f3b"'),
    penn: p("M10 40L13 26L23 16L32 25L22 35Z", "#6ec6ff") + p("M23 16L28 9Q30 7 32 9L39 16Q41 18 39 20L32 25Z", "#3a5bd9") + p("M10 40L20 30", "none", T) + s(21, 28, 2.4, "#fff", T),
    stift: p("M8 40L13 27L21 35Z", "#2fa84f") + p("M13 27L29 11L37 19L21 35Z", "#6fd66a") + p("M29 11Q33 6 38 10Q42 15 37 19Z", "#2fa84f") + p("M18 22L26 30M24 16L32 24", "none", T),
    maling: p("M23 25L37 9Q40 7 41 9Q42 11 40 13L28 30Z", "#e0a458") + p("M17 27Q20 22 25 26Q31 31 26 35Q19 42 7 40Q14 37 13 33Q13 29 17 27Z", "#4aa8ff"),
    marker: p("M9 34L20 23L28 31L17 38H9Z", "#fff27a") + p("M20 23L31 9Q33 7 35 9L41 15Q43 17 41 19L28 31Z", "#ffd21f") + p("M7 42H33", "none", 'stroke="#ffd21f" stroke-width="5"'),
    spray: p("M16 20H32V39Q32 42 29 42H19Q16 42 16 39Z", "#ff8fc0") + p("M19 14H29L32 20H16Z", "#fff") + p("M21 8H27V14H21Z", "#ff4f3b") + p("M16 27H32", "none", T) + [[13, 6], [9, 11], [14, 12], [7, 5], [5, 15]].map(([x, y]) => s(x, y, 1.7, "#ff4f3b", U)).join(""),
    neon: p("M10 32Q14 12 22 22T38 12", "none", 'stroke="#ff5fd2" stroke-width="13" opacity=".32"') + p("M10 32Q14 12 22 22T38 12", "none", 'stroke="#ff2fbf" stroke-width="7"') + p("M10 32Q14 12 22 22T38 12", "none", 'stroke="#fff" stroke-width="2.6"') + p("M9 41l2-3M20 42v-4M31 40l-1-4M41 34l-4-2", "none", 'stroke="#ff2fbf" stroke-width="2.6"'),
    regnbue: ["#ff4f3b", "#ffa01f", "#ffe03a", "#3bbf5c", "#3a8dff"].map((f, i) => `<path d="M${6 + i * 3.4} 37A${18 - i * 3.4} ${18 - i * 3.4} 0 0 1 ${42 - i * 3.4} 37" stroke="${f}" stroke-width="3.8" stroke-linecap="butt"/>`).join("") + p("M4 38V37A20 20 0 0 1 44 37V38", "none", T) + p("M21 38A3 3 0 0 1 27 38", "none", T),
    glitter: p("M24 5L28.5 18.5L42 23L28.5 27.5L24 41L19.500 27.5L6 23L19.500 18.5Z", "#ffd23f") + p("M39 31L40.500 35.500L45 37L40.500 38.500L39 43L37.500 38.500L33 37L37.500 35.500Z", "#ff8fc0", T) + p("M10 4L11.500 8.500L16 10L11.500 11.500L10 16L8.500 11.500L4 10L8.500 8.500Z", "#6ec6ff", T),
    stempel: p("M18 6Q24 2 30 6Q34 10 30 17Q28 20 29 25H19Q20 20 18 17Q14 10 18 6Z", "#c58b52") + p("M9 25H39Q41 25 41 27V33H7V27Q7 25 9 25Z", "#ff4f3b") + p("M10 40H38", "none", 'stroke="#ff4f3b" stroke-width="4"'),
    visk: p("M7 30L25 10Q27 8 29 10L41 22Q43 24 41 26L27 40H15L7 33Q6 31 7 30Z", "#ff9eb5") + p("M7 30L16 20L32 35L27 40H15L7 33Q6 31 7 30Z", "#fff") + p("M29 42H42", "none", ""),
    fyll: p("M10 21L25 8L41 24L26 39Q23 42 20 39L9 27Q7 24 10 21Z", "#c9d3ff") + p("M9 25H40L26 39Q23 42 20 39Z", "#3a8dff") + p("M19 14Q13 4 18 3Q24 2 27 17", "none", "") + p("M41 29Q47 38 41 41Q35 38 41 29Z", "#3a8dff", T),
    form: p("M6 6H24V24H6Z", "#ffd23f") + s(32, 30, 11, "#6ec6ff") + p("M15 25L25 43H5Z", "#ff8a7a"),
    tekst: p("M5 39L17 9H20L32 39H25.500L23 32H14L11.500 39ZM16 26H21L18.500 18.500Z", "#ff4f3b", 'stroke-width="2.4"') + p("M43 25V39H38V37.500Q30 42 29 32.500Q30 24 38 26.500V25ZM38 33Q34 29 34 33Q34 37 38 34.500Z", "#6ec6ff", 'stroke-width="2.4"'),
    hent: p("M27 14L34 7Q38 4 41 7Q44 10 41 14L34 21Z", "#5b5470") + p("M23 13L35 25L32 28L20 16Z", "#ff4f3b") + p("M23 19L29 25L15 39Q11 40 9 42L6 39Q8 37 9 33Z", "#fff"),
    // Knapper
    hjem: p("M10 22V41H38V22", "#fff3c4") + p("M4 24L24 6L44 24", "none", 'stroke-width="4"') + p("M20 41V30H28V41", "#ff8a7a"),
    angre: p("M17 8L6 18L17 28V22Q34 20 38 38Q46 12 17 14Z", "#ffd23f"),
    gjenta: p("M31 8L42 18L31 28V22Q14 20 10 38Q2 12 31 14Z", "#ffd23f"),
    lag: p("M24 20L43 30L24 40L5 30Z", "#6ec6ff") + p("M24 14L43 24L24 34L5 24Z", "#ffd23f") + p("M24 7L43 17L24 27L5 17Z", "#ff8a7a"),
    papir: p("M10 5H30L39 14V43H10Z", "#fff") + p("M30 5V14H39", "#dfe6ff") + p("M16 22H33M16 29H33M16 36H26", "none", 'stroke="#7aa8ff"'),
    speil: p("M24 24C18 6 4 8 6 20C7 28 16 28 24 24Z", "#ff8fc0") + p("M24 24C30 6 44 8 42 20C41 28 32 28 24 24Z", "#ff8fc0") + p("M24 24C18 28 12 34 16 40C20 44 24 34 24 28C24 34 28 44 32 40C36 34 30 28 24 24Z", "#c9b6ff") + p("M24 5V43", "none", 'stroke-dasharray="4 5"'),
    mer: s(10, 24, 4.6, "#ff4f3b") + s(24, 24, 4.6, "#ffd23f") + s(38, 24, 4.6, "#1fb5a8"),
    ferdig: p("M8 25L19 36L40 12", "none", 'stroke="#fff" stroke-width="8"'),
    bilde: p("M5 9H43V39H5Z", "#dff1ff") + s(33, 18, 4, "#ffd23f") + p("M5 34L17 21L26 30L32 25L43 34V39H5Z", "#6fd66a"),
    spill: s(24, 24, 19, "#1fb5a8") + p("M19 15L34 24L19 33Z", "#fff"),
    pause: s(24, 24, 19, "#ffd23f") + p("M18 16V32M30 16V32", "none", 'stroke-width="5"'),
    slett: p("M11 14H37L34 42H14Z", "#ff8a7a") + p("M7 14H41M18 14V8H30V14M20 21L21 35M28 21L27 35", "none", ""),
    tom: p("M9 5H29L38 14V43H9Z", "#fff") + p("M22 31l3-7 3 7 7 1-5 5 1 6-6-3-6 3 1-6-5-5z", "#ffd23f", T),
    del: p("M24 29V6M15 14L24 5L33 14", "none", 'stroke-width="4"') + p("M14 20H9V42H39V20H34", "none", "") + p("M9 26H39V42H9Z", "#1fb5a8"),
    last: p("M24 6V29M15 21L24 30L33 21", "none", 'stroke-width="4"') + p("M8 32H40V42H8Z", "#ffd23f"),
    kopi: p("M7 13H29V41H7Z", "#dfe6ff") + p("M17 6H41V34H17Z", "#fff"),
    navn: p("M5 32H43V42H5Z", "#fff") + p("M18 27L36 8L41 13L23 31L16 33Z", "#ffd23f"),
    les: p("M6 18H14L25 8V40L14 30H6Z", "#6ec6ff") + p("M31 17Q36 24 31 31M36 11Q46 24 36 37", "none", ""),
    lydav: p("M6 18H14L25 8V40L14 30H6Z", "#c9c2e0") + p("M31 18L43 30M43 18L31 30", "none", ""),
    laas: p("M10 21H38V42H10Z", "#ffd23f") + p("M16 21V14Q16 6 24 6Q32 6 32 14V21", "none", "stroke-width=\"4\"") + s(24, 31, 3, "currentColor", U),
    laasopp: p("M10 21H38V42H10Z", "#fff") + p("M16 21V14Q16 6 24 6Q31 6 32 12", "none", "stroke-width=\"4\"") + s(24, 31, 3, "currentColor", U),
    oye: p("M4 24Q24 4 44 24Q24 44 4 24Z", "#fff") + s(24, 24, 7, "#6ec6ff") + s(24, 24, 2.6, "currentColor", U),
    oyeav: p("M4 22Q24 38 44 22M10 30L6 35M24 33V39M38 30L42 35", "none", ""),
    opp: p("M24 8L40 26H30V40H18V26H8Z", "#ffd23f"),
    ned: p("M24 40L8 22H18V8H30V22H40Z", "#ffd23f"),
    slaa: p("M8 8H40V18H8Z", "#ff8a7a") + p("M8 30H40V40H8Z", "#6ec6ff") + p("M24 18V28M19 24L24 29L29 24", "none", ""),
    midt: p("M6 16V6H16M32 6H42V16M42 32V42H32M16 42H6V32", "none", 'stroke-width="4"') + s(24, 24, 7, "#ffd23f"),
    flere: ["#ff4f3b", "#ffa01f", "#ffe03a", "#3bbf5c", "#3a8dff", "#a05fe0"].map((f, i) => `<path d="M24 24L24 5A19 19 0 0 1 40.450 14.500Z" fill="${f}" stroke="none" transform="rotate(${i * 60} 24 24)"/>`).join("") + s(24, 24, 19) + s(24, 24, 6, "#fff"),
    bland: s(17, 20, 13, "#ffe03a") + s(31, 20, 13, "#3a8dff") + p("M24 9.500A13 13 0 0 1 24 30.500A13 13 0 0 1 24 9.500Z", "#3bbf5c") + p("M24 33V43M19 39L24 44L29 39", "none", ""),
    pluss: p("M24 8V40M8 24H40", "none", 'stroke-width="7"'),
    venstre: p("M31 7L13 24L31 41", "none", 'stroke-width="7"'),
    hoyre: p("M17 7L35 24L17 41", "none", 'stroke-width="7"'),
    lukk: p("M11 11L37 37M37 11L11 37", "none", 'stroke-width="6"'),
    laer: p("M6 40Q8 20 20 26T40 12", "none", 'stroke="#1fb5a8" stroke-width="5" stroke-dasharray="1 8"') + penn("#ffd23f", "#f0d3a8", "#ff8fa8").replace(/^/, '<g transform="translate(5 -4)">') + "</g>",
    farger: p("M24 6C10 6 4 16 4 25C4 36 14 43 23 42C28 41 24 36 27 32C30 28 44 34 44 23C44 13 35 6 24 6Z", "#f0d3a8") + s(15, 20, 3.6, "#ff4f3b", T) + s(25, 14, 3.6, "#ffd23f", T) + s(35, 19, 3.6, "#3a8dff", T) + s(13, 30, 3.6, "#3bbf5c", T),
    ide: p("M17 32Q9 26 9 18Q9 5 24 5Q39 5 39 18Q39 26 31 32V36H17Z", "#ffe03a") + p("M18 36H30V41Q24 46 18 41Z", "#fff") + p("M20 20L24 24L28 20M24 24V36", "none", T),
    bok: p("M24 12Q14 5 4 9V39Q14 35 24 42Q34 35 44 39V9Q34 5 24 12Z", "#fff") + p("M24 12V42", "none", "") + p("M9 17Q14 15 19 18M9 24Q14 22 19 25", "none", 'stroke="#7aa8ff"') + s(34, 22, 5, "#ffd23f", T),
    film: p("M5 18H43V42H5Z", "#c9b6ff") + p("M5 18L4 11L41 5L43 11Z", "#5b5470") + p("M13 10L17 16M24 8L28 14M34 6L38 12", "none", 'stroke="#fff"') + p("M20 24L30 30L20 36Z", "#fff"),
    galleri: p("M4 6H22V24H4Z", "#ffd23f") + p("M26 6H44V24H26Z", "#ff8fc0") + p("M4 28H22V42H4Z", "#6ec6ff") + p("M26 28H44V42H26Z", "#6fd66a"),
    innst: p("M20 4H28L29 10L34 12L39 8L44 14L40 19L42 24L40 29L44 34L39 40L34 36L29 38L28 44H20L19 38L14 36L9 40L4 34L8 29L6 24L8 19L4 14L9 8L14 12L19 10Z", "#c9c2e0") + s(24, 24, 6.500, "#fff"),
    krus: p("M5 30C5 10 20 8 20 20C20 32 8 30 12 20C16 10 32 12 30 24C28 34 20 30 24 24C30 14 44 18 43 34", "none", 'stroke="#8a4fd8" stroke-width="4"'),
    stjerne: p("M24 4L30 17L44 19L34 29L36 43L24 36L12 43L14 29L4 19L18 17Z", "#ffd23f"),
    terning: p("M9 9H39V39H9Z", "#fff") + s(17, 17, 3, "currentColor", U) + s(31, 31, 3, "currentColor", U) + s(24, 24, 3, "currentColor", U) + s(31, 17, 3, "currentColor", U) + s(17, 31, 3, "currentColor", U),
    igjen: p("M39 24A15 15 0 1 1 34 12.500", "none", 'stroke-width="4.500"') + p("M36 3V14H25", "none", 'stroke-width="4.500"'),
    mal: p("M7 7H41V41H7Z", "#fff") + p("M14 34Q14 14 24 14T34 34", "none", 'stroke="#1fb5a8" stroke-dasharray="4 5"')
  };
  const svg = (id, kl = "") => `<svg class="ik ${kl}" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">${I[id] || ""}</svg>`;
  return { svg, liste: Object.keys(I) };
})();
