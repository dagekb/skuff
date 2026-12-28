// Krusedull, blekkspruten med mange blyanter, og klistremerkene. Egne tegninger.
const FIGUR = (() => {
  const s = 'stroke="#1d1a2f" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  // En arm er en tykk strek med mørk kant. Klassen gir hver arm sin egen bølge.
  const arm = (d, i) => `<g class="arm arm${i}"><path d="${d}" fill="none" stroke="#1d1a2f" stroke-width="17" stroke-linecap="round"/><path d="${d}" fill="none" stroke="var(--kd,#8f6bff)" stroke-width="11" stroke-linecap="round"/></g>`;
  const blyant = (x, y, v, f) => `<g transform="translate(${x} ${y}) rotate(${v})"><path d="M-5 14V-16H5V14Z" fill="${f}" stroke-width="2.4" ${s}/><path d="M-5 -16L0 -27L5 -16Z" fill="#ffe3b8" stroke-width="2.4" ${s}/><path d="M-1.8 -23L0 -27L1.8 -23Z" fill="#1d1a2f"/><path d="M-5 14V19H5V14Z" fill="#ff8fc3" stroke-width="2.4" ${s}/></g>`;
  const OYNE = {
    glad: '<g class="blunk"><circle cx="83" cy="66" r="11" fill="#fff" ' + s + '/><circle cx="117" cy="66" r="11" fill="#fff" ' + s + '/><circle cx="85" cy="67" r="5.5" fill="#1d1a2f"/><circle cx="115" cy="67" r="5.5" fill="#1d1a2f"/><circle cx="87" cy="65" r="1.8" fill="#fff"/><circle cx="117" cy="65" r="1.8" fill="#fff"/></g>',
    jubel: `<path d="M73 68Q83 54 93 68M107 68Q117 54 127 68" fill="none" stroke-width="4.5" ${s}/>`,
    tenk: '<g><circle cx="83" cy="66" r="11" fill="#fff" ' + s + '/><circle cx="117" cy="66" r="11" fill="#fff" ' + s + '/><circle cx="87" cy="61" r="5.5" fill="#1d1a2f"/><circle cx="121" cy="61" r="5.5" fill="#1d1a2f"/></g><path d="M106 48L126 45" ' + s + '/>',
    oi: '<circle cx="83" cy="66" r="12.5" fill="#fff" ' + s + '/><circle cx="117" cy="66" r="12.5" fill="#fff" ' + s + '/><circle cx="83" cy="67" r="4" fill="#1d1a2f"/><circle cx="117" cy="67" r="4" fill="#1d1a2f"/>'
  };
  const MUNN = {
    glad: `<path d="M88 84Q100 95 112 84" fill="none" ${s}/>`, jubel: `<path d="M84 81H116C114 101 86 101 84 81Z" fill="#7a1f3d" ${s}/><path d="M91 92Q100 87 109 92Q100 99 91 92Z" fill="#ff7a9a"/>`,
    tenk: `<path d="M92 88Q100 84 110 88" fill="none" ${s}/>`, oi: `<ellipse cx="100" cy="88" rx="6" ry="7" fill="#7a1f3d" ${s}/>`
  };
  const FARGER = ["#ff4f3b", "#ffd23f", "#3bbf5c", "#2f8bff", "#ff8a3d", "#1fb5a8"];
  // humor: glad | jubel | tenk | oi. stor: med alle blyantene.
  function svg(humor = "glad", stor = true) {
    const armer = [
      ["M72 112C52 118 40 104 26 82", 26, 72, -18], ["M128 112C148 118 160 104 174 82", 174, 72, 18],
      ["M66 118C48 134 30 128 16 118", 15, 110, -52], ["M134 118C152 134 170 128 184 118", 185, 110, 52],
      ["M78 124C70 146 50 152 38 146", 34, 140, -78], ["M122 124C130 146 150 152 162 146", 166, 140, 78]
    ];
    return `<svg class="krusedull ${humor}" viewBox="${stor ? "-14 -4 228 172" : "36 9 128 156"}" role="img" aria-label="Blekkspruten Krusedull">
      <g class="kropp">${stor ? armer.map((a, i) => `<g class="armg armg${i}">${blyant(a[1], a[2], a[3], FARGER[i])}${arm(a[0], i)}</g>`).join("") : ""}
      ${arm("M88 124C86 142 82 152 72 158", 6)}${arm("M112 124C114 142 118 152 128 158", 7)}
      <path d="M100 14C136 14 152 42 150 70C149 92 146 108 140 120C134 130 126 118 119 124C112 131 107 123 100 126C93 123 88 131 81 124C74 118 66 130 60 120C54 108 51 92 50 70C48 42 64 14 100 14Z" fill="var(--kd,#8f6bff)" stroke-width="3.6" ${s}/>
      <path d="M66 44C70 32 80 25 92 23" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="6" stroke-linecap="round"/>
      <circle cx="67" cy="83" r="6.5" fill="#ff8fc3" opacity=".75"/><circle cx="133" cy="83" r="6.5" fill="#ff8fc3" opacity=".75"/>
      ${OYNE[humor] || OYNE.glad}${MUNN[humor] || MUNN.glad}</g></svg>`;
  }
  return { svg };
})();

const KLISTRE = (() => {
  const k = 'stroke="#1d1a2f" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"';
  const p = (d, f = "none", e = "") => `<path d="${d}" fill="${f}" ${e} ${k}/>`, c = (x, y, r, f = "none") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${k}/>`;
  const oye = (x, y, r = 3.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff" stroke="#1d1a2f" stroke-width="1.6"/><circle cx="${x + 0.5}" cy="${y}" r="${r * 0.5}" fill="#1d1a2f"/>`;
  const B = {
    blyant: ["Blyantfisken", p("M44 22L60 12V52L44 42Z", "#ff8fc3") + p("M18 20H46V44H18Z", "#ffd23f") + p("M18 20L4 32L18 44Z", "#ffe3b8") + '<path d="M8 28.5L4 32L8 35.5Z" fill="#1d1a2f"/>' + p("M18 28H46M18 36H46", "none", 'stroke-opacity=".35"') + oye(26, 27) + p("M30 20L36 10L42 20", "#ff8a3d")],
    krabbe: ["Krabben", p("M14 34L6 44M16 40L10 52M50 34L58 44M48 40L54 52", "none", 'stroke-width="4"') + p("M16 24C8 26 2 18 6 8L12 14L18 8C20 16 20 20 16 24ZM48 24C56 26 62 18 58 8L52 14L46 8C44 16 44 20 48 24Z", "#ff6b4a") + p("M12 36C12 20 52 20 52 36C52 52 12 52 12 36Z", "#ff6b4a") + oye(25, 30) + oye(39, 30) + p("M26 40Q32 45 38 40")],
    skilpadde: ["Skilpadden", p("M50 38C54 28 62 32 60 40C59 46 53 46 50 44Z", "#7ed08a") + p("M14 44L8 56H18L22 46M42 46L44 56H52L50 44", "#7ed08a") + p("M8 46C8 18 52 18 52 46Z", "#3b9b5a") + p("M20 46L25 30H37L42 46M25 30L19 25M37 30L43 26", "none") + oye(56, 37, 2.4)],
    tvillingfisk: ["Tvillingfiskene", p("M44 18L58 10V28Z", "#ff4f7b") + p("M6 18C14 4 38 4 46 18C38 32 14 32 6 18Z", "#ff4f7b") + oye(16, 16) + p("M44 46L58 38V56Z", "#ffb000") + p("M6 46C14 32 38 32 46 46C38 60 14 60 6 46Z", "#ffb000") + oye(16, 44) + p("M28 10Q33 18 28 26M28 38Q33 46 28 54")],
    sjostjerne: ["Sjøstjernen", p("M32 4C36 4 38 20 41 22C44 24 60 22 60 27C60 31 47 38 46 42C46 46 53 58 49 60C46 62 36 51 32 51C28 51 18 62 15 60C11 58 18 46 18 42C17 38 4 31 4 27C4 22 20 24 23 22C26 20 28 4 32 4Z", "#ff8a3d") + oye(26, 31) + oye(38, 31) + p("M27 39Q32 44 37 39")],
    sjohest: ["Sjøhesten", p("M24 16C28 4 46 6 46 20C46 28 40 28 42 36C44 46 40 54 32 58C24 62 16 56 18 50C20 45 27 46 26 51C32 48 32 42 28 36C24 30 28 24 26 24L12 26L10 20Z", "#b79bff") + p("M46 20L54 16M46 26L54 28M43 34L51 38", "none") + oye(33, 17)],
    hval: ["Hvalen", p("M4 36C4 18 40 14 48 34C52 32 52 24 48 18C54 18 57 20 58 24C60 20 62 20 63 20C64 32 60 50 40 54C18 58 4 50 4 36Z", "#4da3ff") + p("M6 44C14 50 28 52 40 46", "none") + p("M22 14V8M22 8C20 2 14 4 14 8M22 8C24 2 30 4 30 8", "none") + oye(16, 34)],
    kraakebolle: ["Kråkebollen", p("M32 4V60M4 32H60M12 12L52 52M52 12L12 52M21 6L43 58M43 6L21 58M6 21L58 43M6 43L58 21", "none", 'stroke-width="3.4"') + c(32, 32, 18, "#9b6bff") + p("M20 26C26 20 38 20 44 26M19 34C26 28 38 28 45 34", "none", 'stroke-opacity=".35"') + oye(26, 33) + oye(38, 33) + p("M28 41C30 44 34 44 36 41")],
    kulefisk: ["Kulefisken", p("M50 32L62 22V42Z", "#ffb000") + p("M30 8L33 14H27ZM12 15L19 18L14 23ZM48 15L46 23L41 18ZM30 58L27 52H33ZM12 51L14 43L19 48ZM48 51L41 48L46 43Z", "#ffb000") + c(30, 33, 20, "#ffd23f") + p("M14 42C22 50 38 50 46 42C42 50 36 53 30 53C24 53 18 50 14 42Z", "#fff") + oye(21, 28) + oye(35, 28) + c(28, 39, 3, "#ff4f3b")],
    klokkefisk: ["Klokkefisken", p("M50 32L62 20V44Z", "#1fb5a8") + p("M24 8L32 14L40 8L38 16H26Z", "#1fb5a8") + c(30, 34, 22, "#ffd23f") + c(30, 34, 16, "#fff") + p("M30 24V34L38 39", "none", 'stroke-width="3.4"') + '<g fill="#1d1a2f"><circle cx="30" cy="21" r="1.6"/><circle cx="43" cy="34" r="1.6"/><circle cx="30" cy="47" r="1.6"/><circle cx="17" cy="34" r="1.6"/></g>'],
    anker: ["Ankeret", c(32, 11, 6, "#fff") + p("M29 17H35V48C44 46 49 40 50 34L44 37L52 24L60 37L55 35C54 48 44 58 32 60C20 58 10 48 9 35L4 37L12 24L20 37L14 34C15 40 20 46 29 48Z", "#8fa3b8") + p("M20 24H44", "none", 'stroke-width="5"')],
    perle: ["Perlen", p("M4 34C6 10 58 10 60 34Z", "#ff8fc3") + p("M16 32L12 18M26 32L24 12M38 32L40 12M48 32L52 18", "none", 'stroke-opacity=".4"') + p("M4 36H60C58 58 6 58 4 36Z", "#ffc2dc") + c(32, 37, 9, "#fff") + '<circle cx="29" cy="34" r="2.4" fill="#d9e6ff"/>'],
    manet: ["Maneten", p("M16 34C12 44 20 48 16 58M26 36C22 46 30 50 26 60M38 36C34 46 42 50 38 60M48 34C44 44 52 48 48 58", "none", 'stroke="#ff5d8f" stroke-width="4"') + p("M8 34C6 4 58 4 56 34C50 40 46 32 40 36C36 40 28 40 24 36C18 32 14 40 8 34Z", "#ffa6c9") + oye(25, 24) + oye(39, 24) + p("M29 30Q32 33 35 30")],
    ubat: ["Ubåten", p("M28 20V8H38V4", "none", 'stroke-width="4"') + p("M22 28V18H42V28Z", "#ffb000") + p("M6 40C6 24 52 24 54 40C52 56 6 56 6 40Z", "#ffd23f") + p("M54 40L62 32V48Z", "#ff4f3b") + c(20, 40, 5.5, "#bfe8ff") + c(35, 40, 5.5, "#bfe8ff")],
    fyr: ["Fyrtårnet", p("M22 14L4 8M42 14L60 8M42 18L60 22M22 18L4 22", "none", 'stroke="#ffb000" stroke-width="3"') + p("M24 24H40L46 58H18Z", "#fff") + p("M22.8 32H41.4L43 42H21Z", "#ff4f3b") + p("M24 12H40V24H24Z", "#ffd23f") + p("M22 12L32 3L42 12Z", "#ff4f3b") + p("M8 58H56", "none", 'stroke-width="5"')],
    kiste: ["Skattekisten", p("M8 30C8 12 56 12 56 30V34H8Z", "#b8742f") + p("M14 34C16 26 24 30 26 26C30 22 34 30 38 26C42 24 48 28 50 34Z", "#ffd23f") + p("M8 34H56V56H8Z", "#d08a3f") + p("M16 34V56M48 34V56", "none") + p("M27 32H37V43H27Z", "#ffd23f") + '<circle cx="32" cy="37" r="2" fill="#1d1a2f"/>'],
    flaskepost: ["Flaskeposten", `<g transform="rotate(35 32 32)">${p("M22 22C22 18 27 17 27 13V6H37V13C37 17 42 18 42 22V54C42 60 22 60 22 54Z", "#a8e6d4")}${p("M27 6V1H37V6Z", "#c98b4a")}${p("M27 26H37V50H27Z", "#fff3d0")}${p("M29.5 32H34.500M29.500 38H34.500M29.500 44H34.500", "none", 'stroke-width="1.6"')}</g>`],
    sel: ["Selen", p("M8 52C6 40 16 38 18 30C16 14 40 10 42 26C44 40 56 42 60 36C62 46 58 56 44 56H12C9 56 8 54 8 52Z", "#aebccb") + oye(25, 24) + oye(36, 24) + p("M30 30L31 32L33 30M31 32V34M22 31L14 30M22 33L15 35M39 31L47 30M39 33L46 35", "none", 'stroke-width="1.8"') + p("M20 56C18 48 26 46 30 50", "none")],
    gull: ["Gullspruten", p("M32 4C48 4 54 16 53 28C52 36 54 44 60 50C54 56 48 52 46 48C46 54 44 58 39 60C35 57 35 52 35 49H29C29 52 29 57 25 60C20 58 18 54 18 48C16 52 10 56 4 50C10 44 12 36 11 28C10 16 16 4 32 4Z", "#ffc93c") + oye(25, 26, 4) + oye(39, 26, 4) + p("M26 35Q32 41 38 35") + p("M20 16C22 11 26 9 30 9", "none", 'stroke="#fff"')]
  };
  const NAVN = {}; Object.keys(B).forEach(id => NAVN[id] = B[id][0]);
  const svg = id => B[id] ? `<svg class="merke" viewBox="0 0 64 64" role="img" aria-label="${B[id][0]}">${B[id][1]}</svg>` : "";
  return { svg, NAVN, alle: Object.keys(B) };
})();
if (typeof module !== "undefined") module.exports = { FIGUR, KLISTRE };
