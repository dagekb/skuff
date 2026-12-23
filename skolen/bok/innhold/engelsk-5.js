/* Engelsk 5: «Take Two!». Et lite filmlag fra Leeds spiller inn monsterfilmen «The Thing in the Fjord» i Skjellvika, et sted langt mot nord som bare finnes i boka.
   Kapitlene følger filmen: Casting, Action!, The script, Sound!, The cutting room og The premiere. «Cut!» er en vanlig feil, «Take two» er slik det skal være.
   GÅTEN (ikke røp den før kapittel 5): Noe er i fjorden. Sporene er robåten Dolly som fylles og synker (1, 2D), tomme skjell på sandbunnen (1C, 2B), Morris som er sovet flat og lukter fisk (3B),
   en klokke under vann (4C), diktet om hvalrossen (4C), båtnavnet Aiviq (4A) og skyggen på filmen (5A). Svaret er en hvalross. Elisapee fra Igloolik kjenner den igjen, og Ebbe, som aldri tør å snakke engelsk, må rope.
   Datoene stemmer med 2027: mandag 12. april til fredag 23. april, premiere lørdag 5. juni. Årstallet står ikke i boka.
   Folk: Dot (67, regissør, Whitby), Theo (11, barnebarnet), Andre (lyd, Kingston), Anjali (kamera, Chennai), Tama (monstre, Wellington), Maeve (kokk, Galway), Amara (12, skuespiller, Birmingham), Elisapee (skipper, Igloolik).
   Barna i Skjellvika: Ebbe (10), Yasmin (11) og Elle (11, snakker nordsamisk hjemme med áhkku). <engelsk> i tekstene blir {en:engelsk} i ut(). */
{
const V = {};
const verktoy = () => {
  if (V.klar) return V;
  /* ---------- Farger og former ---------- */
  const NATT = "#123540", FJORD = "#2f7285", LYSVANN = "#8cc2c9", HIMMEL = "#fbe3cd", KREM = "#fff8ee", GUL = "#f4b72f", FAG = "#b0245f", GRONN = "#5f9150", MORK = "#1d2433", GRAA = "#6d7787", ROD = "#cf4633", TRE = "#a9764a", SNO = "#f4f7fa";
  const p = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`, s = (d, f, w = 4, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const c = (x, y, r, f, u = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${r}" fill="${f}" ${u}/>`, el = (x, y, a, b, f, u = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${a}" ry="${b}" fill="${f}" ${u}/>`;
  const r = (x, y, b, h, f, rx = 0, u = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${rx}" fill="${f}" ${u}/>`;
  const g = (x, y, k, inni, { speil = false, snu = 0 } = {}) => `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu})` : ""} scale(${speil ? -k : k} ${k})">${inni}</g>`;
  const FONT = `font-family="'Schibsted Bok',system-ui,sans-serif"`, MONO = `font-family="ui-monospace,'DejaVu Sans Mono',monospace"`;
  const tx = (x, y, t, { s = 24, f = MORK, a = "middle", v = 700, font = FONT, u = "" } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${font} style="white-space:pre" ${u}>${escT(t)}</text>`;
  let nr = 0; const klipp = (form, inni) => { const id = "e5k" + (++nr); return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
  const fig = (b, h, inni, alt = "", maks, rx = 14) => F.svg(b, h, klipp(`<rect width="${b}" height="${h}" rx="${rx}"/>`, inni), { alt, maks: maks || b });
  const mork = (f, k = .82) => "#" + [1, 3, 5].map(i => Math.round(parseInt(f.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");

  /* ---------- Folk ---------- */
  const FOLK = {
    ebbe: { navn: "Ebbe", hud: "#f3cdb0", haar: "#e3bd74", fris: "bust", klaer: "#7d93ad", hette: true, bukse: "#3b4256", sko: "#ece7dd", barn: true },
    yasmin: { navn: "Yasmin", hud: "#d29a6b", haar: "#2a1a18", fris: "langt", klaer: "#e39b2c", bukse: "#33476b", sko: "#ffffff", barn: true, rundt: "#d94f86" },
    elle: { navn: "Elle", hud: "#eec3a1", haar: "#4a2d20", fris: "hale", klaer: "#2f66a8", stripe: "#e8c33d", bukse: "#4a4452", sko: "#b23a35", barn: true, fregner: false },
    theo: { navn: "Theo", hud: "#f2c6a6", haar: "#a14d23", fris: "kroll", klaer: "#4f8a5b", bukse: "#5a4a3d", sko: "#2e3648", barn: true, fregner: true },
    amara: { navn: "Amara", hud: "#7a4b30", haar: "#1c1413", fris: "fletteknute", klaer: "#24386b", knapper: true, bukse: "#ded6c7", sko: "#2a211f", barn: true },
    dot: { navn: "Dot", hud: "#f0c7ad", haar: "#f3f1ee", fris: "kortkrus", klaer: "#f4b72f", krage: true, bukse: "#3f4759", sko: "#2f6b4c", briller: "#cf3a3a", gammel: true },
    andre: { navn: "Andre", hud: "#5c3724", haar: "#15100f", fris: "kort", skjegg: true, klaer: "#8c2f3a", bukse: "#30384a", sko: "#c98a4d", over: "#2b3040" },
    anjali: { navn: "Anjali", hud: "#a86d45", haar: "#17100f", fris: "sideflette", klaer: "#20808a", bukse: "#2f2f3d", sko: "#ece7dd" },
    tama: { navn: "Tama", hud: "#9c6643", haar: "#1b1312", fris: "topp", klaer: "#d9d2c3", seler: "#3e6a94", bukse: "#3e6a94", sko: "#6a4a33", bart: true, maaleband: true },
    maeve: { navn: "Maeve", hud: "#f5d2bd", haar: "#c4622e", fris: "bandana", tyg: "#2d7f63", klaer: "#f3efe6", forkle: "#2d7f63", bukse: "#38435c", sko: "#38435c", fregner: true },
    elisapee: { navn: "Elisapee", hud: "#c58a5f", haar: "#3a3638", fris: "bob", klaer: "#2b4a72", vest: "#e8642c", bukse: "#363c48", sko: "#23262e", gammel: true },
    jonna: { navn: "Áhkku", hud: "#e9bd9b", haar: "#d8d6d2", fris: "knute", klaer: "#7c3b52", bukse: "#3b3f4c", sko: "#4d3a30", gammel: true, briller: "#5a4a44" },
    laerer: { navn: "Tom", hud: "#edc3a4", haar: "#6b5442", fris: "kort", klaer: "#6c7f8e", bukse: "#3f3a36", sko: "#40332c", briller: "#2c2c33" }
  };
  const haar = (q) => { const h = q.haar, m = mork(h, .86); return {
    bust: ["", p("M-32 -4C-40 -34 -24 -52 -4 -48C10 -58 38 -40 33 -4C30 -14 26 -20 22 -24L18 -10L10 -23L2 -6L-6 -22L-14 -4L-20 -20C-26 -16 -30 -12 -32 -4Z", h)],
    langt: [p("M-33 -10C-40 -56 40 -56 33 -10C36 20 44 40 40 74C26 82 20 60 20 30H-20C-20 60 -26 82 -40 74C-44 40 -36 20 -33 -10Z", h), p("M-31 0C-34 -50 34 -50 31 0C26 -12 22 -22 12 -30C2 -22 -20 -18 -31 0Z", h)],
    hale: [p("M20 -30C44 -44 54 -10 46 18C42 34 30 30 32 14C34 0 30 -14 16 -20Z", m), p("M-31 -2C-34 -50 34 -50 31 -2C24 -20 14 -28 4 -30C-8 -26 -24 -20 -31 -2Z", h) + r(17, -36, 11, 9, "#b23a35", 4)],
    kroll: [[[-28, -14, 13], [-30, 0, 9], [28, -14, 13], [30, 0, 9]].map(x => c(...x, m)).join(""), [[-20, -34, 14], [-4, -42, 15], [14, -38, 15], [26, -26, 11], [-28, -24, 10], [-12, -28, 11], [4, -31, 12], [18, -26, 10]].map(x => c(...x, h)).join("")],
    fletteknute: [c(0, -56, 17, h) + s("M-12 -60Q0 -70 12 -60M-14 -52Q0 -62 14 -52", mork("#4a3630", 1), 2.4), p("M-31 -4C-34 -48 34 -48 31 -4C26 -22 14 -27 0 -27C-14 -27 -26 -22 -31 -4Z", h) + s("M-18 -28L-9 -42M-6 -28L-3 -44M6 -28L3 -44M18 -28L9 -42", "#4a3630", 2.2)],
    kortkrus: ["", p("M-32 0C-40 -20 -34 -44 -14 -48C0 -56 24 -52 30 -36C38 -24 35 -10 32 0C29 -12 24 -20 14 -24C4 -20 -4 -27 -14 -22C-24 -20 -29 -12 -32 0Z", h)],
    kort: ["", p("M-31 -6C-34 -48 34 -48 31 -6C28 -18 24 -25 18 -27C6 -24 -6 -24 -18 -27C-24 -25 -28 -18 -31 -6Z", h)],
    sideflette: [p("M-32 -8C-38 -54 38 -54 32 -8L24 10H-24Z", h) + p("M22 6C40 14 40 34 36 48C34 64 40 78 32 92C24 88 24 70 22 56C20 40 14 24 14 10Z", h) + s("M24 30L38 24M24 46L38 40M26 62L38 56", mork("#5a463f", 1), 2.4), p("M-31 -2C-34 -50 34 -50 31 -2C28 -20 18 -30 6 -33C-2 -22 -20 -16 -31 -2Z", h)],
    topp: [el(0, -52, 13, 12, h), p("M-31 -6C-33 -48 33 -48 31 -6C28 -22 20 -30 0 -31C-20 -30 -28 -22 -31 -6Z", h)],
    bandana: [p("M-32 -6C-40 20 -38 34 -30 44L-20 36V-6ZM32 -6C40 20 38 34 30 44L20 36V-6Z", h), p("M-32 -10C-33 -50 33 -50 32 -10C20 -22 -20 -22 -32 -10Z", q.tyg || ROD) + p("M28 -18L46 -26L42 -10Z", mork(q.tyg || ROD)) + c(-14, -30, 3, "#fff") + c(6, -36, 3, "#fff") + c(20, -26, 3, "#fff") + p("M-28 -12C-20 -18 -8 -19 -4 -17C-12 -10 -20 -8 -28 -2Z", h)],
    bob: [p("M-34 26C-42 -54 42 -54 34 26C28 32 22 28 20 8H-20C-22 28 -28 32 -34 26Z", h), p("M-31 -2C-34 -50 34 -50 31 -2L26 -16H-24Z", h)],
    knute: [c(0, -52, 13, h), p("M-31 -4C-33 -48 33 -48 31 -4C24 -24 12 -30 0 -30C-12 -30 -24 -24 -31 -4Z", h)]
  }[q.fris] || ["", ""]; };
  const MUNN = { smil: () => s("M-9 20Q0 27 9 20", "#7c2f2b", 2.8), ler: () => p("M-12 17Q0 20 12 17Q9 31 0 31Q-9 31 -12 17Z", "#7c2f2b") + p("M-9 18Q0 20.500 9 18L8 22H-8Z", "#fff"), o: () => el(0, 23, 5, 7, "#7c2f2b"), rolig: () => s("M-7 22H7", "#7c2f2b", 2.8), trist: () => s("M-8 25Q0 18 8 25", "#7c2f2b", 2.8), skjev: () => s("M-8 21Q2 25 9 17", "#7c2f2b", 2.8) };
  // Hodet, med midten i (0, 0): 62 bredt og 82 høyt
  const hode = (q, { munn = "smil", se = 0, oye = "aapen", bryn = 0, regn = false } = {}) => {
    const [bak, foran] = haar(q), sk = mork(q.hud, .88), o = q.barn ? 4.2 : 3.5;
    const oyne = oye === "lukket" ? s("M-17 1Q-12 5 -7 1M7 1Q12 5 17 1", MORK, 2.6) : oye === "stor" ? c(-12, 0, 8, "#fff") + c(12, 0, 8, "#fff") + c(-12 + se * .6, 0, 4, MORK) + c(12 + se * .6, 0, 4, MORK) : c(-12 + se, 1, o, MORK) + c(12 + se, 1, o, MORK) + c(-10.700 + se, -.4, 1.3, "#fff") + c(13.300 + se, -.4, 1.3, "#fff");
    return bak + el(-30, 5, 6, 8, sk) + el(30, 5, 6, 8, sk) + p("M-30 -10C-30 -44 30 -44 30 -10C30 22 16 39 0 39C-16 39 -30 22 -30 -10Z", q.hud)
      + (q.skjegg ? p("M-30 4C-30 28 -16 42 0 42C16 42 30 28 30 4C26 14 18 12 10 13C4 10 -4 10 -10 13C-18 12 -26 14 -30 4Z", q.haar) : "") + (q.fregner ? [[-19, 10], [-14, 13], [-20, 15], [19, 10], [14, 13], [20, 15]].map(x => c(...x, 1.5, "#c07b4d")).join("") : "")
      + el(-18, 13, 5.5, 3.6, "#e0604c", 'opacity=".22"') + el(18, 13, 5.5, 3.6, "#e0604c", 'opacity=".22"') + s(`M-18 ${-11 - bryn}Q-12 ${-14 - bryn} -6 ${-11 - bryn * .4}M6 ${-11 - bryn * .4}Q12 ${-14 - bryn} 18 ${-11 - bryn}`, q.fris === "kortkrus" ? "#b8aea6" : mork(q.haar, .9), 2.8) + oyne + s("M-1 6Q4 11 -1 12", sk, 2.6)
      + (q.bart ? p("M-13 18Q-6 12 0 16Q6 12 13 18Q6 20 0 18Q-6 20 -13 18Z", q.haar) + s("M-7 24Q0 28 7 24", "#7c2f2b", 2.6) : q.skjegg && munn === "smil" ? s("M-8 22Q0 28 8 22", "#f0b8a0", 3) : (MUNN[munn] || MUNN.smil)()) + (q.gammel ? s("M-24 5L-28 2M24 5L28 2M-14 18Q-17 22 -15 26M14 18Q17 22 15 26", sk, 2) : "") + foran
      + (q.briller ? `<g fill="#ffffff" fill-opacity=".25" stroke="${q.briller}" stroke-width="3.2"><circle cx="-12" cy="1" r="10"/><circle cx="12" cy="1" r="10"/></g>` + s("M-2 0H2M-22 -1L-29 -4M22 -1L29 -4", q.briller, 3) : "")
      + (q.over ? s("M-33 2C-38 -58 38 -58 33 2", q.over, 6) + r(-40, -8, 12, 24, q.over, 6) + r(28, -8, 12, 24, q.over, 6) : "") + (regn ? p("M-38 8C-46 -58 46 -58 38 8C34 -34 -34 -34 -38 8Z", q.klaer) : "");
  };
  const krage = q => (q.hette ? p("M-24 50C-20 66 20 66 24 50L18 44H-18Z", mork(q.klaer, .84)) + s("M-7 62V78M7 62V78", "#fff", 2.6) : q.krage ? p("M-20 46L0 64L20 46L24 60L4 76H-4L-24 60Z", mork(q.klaer, .86)) + c(0, 86, 3.4, MORK) + c(0, 102, 3.4, MORK) : "") + (q.rundt ? s("M-20 52Q0 74 20 52", q.rundt, 7) + r(-29, 44, 12, 20, q.rundt, 6) + r(17, 44, 12, 20, q.rundt, 6) : "") + (q.knapper ? [66, 80, 94, 108].map(y => c(-10, y, 3, GUL) + c(10, y, 3, GUL)).join("") : "") + (q.maaleband ? s("M-16 50C-20 74 -18 90 -20 108M16 50C20 74 18 86 17 100", GUL, 6) + s("M-22 74H-16M-23 84H-17M-23 94H-17M15 74H20M15 84H20", MORK, 1.6) : "") + (q.vest ? p("M-34 60L-14 50L-6 112H-36ZM34 60L14 50L6 112H36Z", q.vest) + s("M-34 82H-9M34 82H9", "#f6e27a", 5) : "") + (q.stripe ? s("M-46 88H46", q.stripe, 6) : "");
  // Brystbilde til kort og samtaler: 160 x 170
  const byste = (n, o = {}) => { const q = typeof n === "string" ? FOLK[n] : n; return g(80, 66, 1, r(-11, 26, 22, 30, mork(q.hud, .86), 8) + p("M-58 112C-58 72 -34 58 -14 51H14C34 58 58 72 58 112Z", q.klaer) + (q.forkle ? p("M-26 112V74H26V112Z", q.forkle) + s("M-26 74L-16 52M26 74L16 52", q.forkle, 5) : "") + (q.seler ? s("M-24 58L-28 112M24 58L28 112", q.seler, 9) : "") + krage(q) + hode(q, o)); };
  const TONE = { ebbe: "#dce6ef", yasmin: "#fbe2b8", elle: "#d5e3f5", theo: "#dbecd9", amara: "#dfe0f3", dot: "#fdecc0", andre: "#f3dadb", anjali: "#d3ebec", tama: "#ebe5d8", maeve: "#d8ede3", elisapee: "#fbdccc", jonna: "#eedbe3", laerer: "#e4e8ec" };
  const kortbilde = (n, o = {}, maks = 120) => fig(160, 160, r(0, 0, 160, 160, o.bunn || TONE[n] || "#e8e4da") + g(0, 8, 1, byste(n, o)), (FOLK[n] || {}).navn || "", maks, 12);

  // Hel figur med føttene i (0, 0). v og h er hendene. Albuen regnes ut
  const arm = (sx, sy, hx, hy, l, ut) => { const dx = hx - sx, dy = hy - sy, d = Math.min(Math.hypot(dx, dy), l * 1.98), a = Math.atan2(dy, dx), b = Math.acos(Math.min(1, d / (2 * l))) * ut; return [rd(sx + l * Math.cos(a + b)), rd(sy + l * Math.sin(a + b))]; };
  const figur = (n, { v, h, gaa = false, sitt = false, uten = false, ...o } = {}) => {
    const q = typeof n === "string" ? FOLK[n] : n, k = q.barn ? 1 : 1.24, H = q.barn ? .74 : .66, l = 40, V0 = v || [-38, -100], H0 = h || [38, -100], ev = arm(-25, -172, ...V0, l, V0[1] < -172 ? -1 : 1), eh = arm(25, -172, ...H0, l, H0[1] < -172 ? 1 : -1), t = q.forkle || q.klaer;
    const bein = sitt ? s("M-13 -100L-16 -62L-16 -14", q.bukse, 23) + s("M13 -100L16 -62L16 -14", q.bukse, 23) : gaa ? s("M-9 -100L-24 -14", q.bukse, 23) + s("M9 -100L24 -14", q.bukse, 23) : s("M-13 -100L-14 -14", q.bukse, 23) + s("M13 -100L14 -14", q.bukse, 23), fx = gaa ? 27 : 16;
    const armer = [[-25, V0, ev], [25, H0, eh]].map(([x, m, e]) => s(`M${x} -172L${e[0]} ${e[1]}L${m[0]} ${m[1]}`, mork(q.klaer, .93), 17) + c(m[0], m[1], 9, q.hud)).join("");
    return g(0, 0, k, bein + p(`M${-fx - 14} 0C${-fx - 14} -16 ${-fx + 10} -18 ${-fx + 10} 0ZM${fx - 10} 0C${fx - 10} -18 ${fx + 14} -16 ${fx + 14} 0Z`, q.sko) + r(-8, -196, 16, 22, mork(q.hud, .86), 5) + p("M-27 -180C-20 -188 20 -188 27 -180L28 -92C14 -86 -14 -86 -28 -92Z", q.klaer) + (q.seler ? p("M-27 -132H27L28 -92C14 -86 -14 -86 -28 -92Z", q.seler) + s("M-16 -184V-130M16 -184V-130", q.seler, 6) : "") + (q.forkle ? p("M-19 -160H19L22 -84H-22Z", q.forkle) : "") + (q.vest ? p("M-28 -178L-10 -184L-5 -104H-29ZM28 -178L10 -184L5 -104H29Z", q.vest) + s("M-28 -140H-7M28 -140H7", "#f6e27a", 4) : "") + (q.knapper ? [-168, -154, -140, -126, -112].map(y => c(-7, y, 2.2, GUL) + c(7, y, 2.2, GUL)).join("") : "") + (q.stripe ? s("M-26 -146H26", q.stripe, 5) : "") + (q.krage ? p("M-28 -100L-34 -62C-14 -54 14 -54 34 -62L28 -100Z", q.klaer) + s("M0 -178V-62", mork(q.klaer, .8), 2.4) : "") + (q.maaleband ? s("M-9 -186C-12 -160 -10 -146 -12 -132M9 -186C12 -164 10 -154 10 -140", GUL, 4) : "") + (q.rundt ? s("M-15 -186Q0 -172 15 -186", q.rundt, 5) : "") + (uten ? "" : armer) + g(0, -216 + (1 - H) * 20, H, hode(q, o)) + (o.over || ""));
  };

  /* ---------- Ting ---------- */
  // Klappbrett, 320 x 250
  const klapp = (l = ["1", "1", "1"], { aapen = 16, tittel = "THE THING IN THE FJORD" } = {}) => { const strip = [...Array(6)].map((_, i) => p(`M${14 + i * 54} 0H${41 + i * 54}L${27 + i * 54} 34H${i * 54}Z`, "#fff")).join(""); return r(0, 74, 320, 176, MORK, 8) + r(0, 40, 320, 36, MORK, 5) + klipp(r(0, 40, 320, 36, "#000", 5), g(0, 41, 1, strip)) + g(4, 38, 1, klipp(r(0, -36, 316, 36, "#000", 5), r(0, -36, 316, 36, MORK, 5) + g(0, -35, 1, strip)), { snu: -aapen }) + c(10, 42, 6, GRAA)
    + tx(160, 104, tittel, { s: 18, f: "#fff", v: 800 }) + s("M12 116H308M112 116V186M212 116V186M12 186H308", "#fff", 2) + [["SCENE", l[0]], ["TAKE", l[1]], ["ROLL", l[2]]].map(([a, b], i) => tx(62 + i * 100, 132, a, { s: 12, f: "#cfd6e2", v: 600 }) + tx(62 + i * 100, 174, b, { s: 38, f: GUL, v: 800 })).join("") + tx(18, 208, "DIRECTOR", { s: 12, f: "#cfd6e2", a: "start", v: 600 }) + tx(18, 234, "Dot", { s: 24, f: "#fff", a: "start" }) + tx(168, 208, "CAMERA", { s: 12, f: "#cfd6e2", a: "start", v: 600 }) + tx(168, 234, "Anjali", { s: 24, f: "#fff", a: "start" }); };
  const kamera = () => s("M0 -86L-40 0M0 -86L40 0M0 -86V-6", "#39404f", 8) + r(-42, -142, 84, 52, MORK, 8) + r(-40, -166, 34, 26, "#39404f", 6) + p("M42 -132L70 -144V-90L42 -102Z", "#39404f") + el(70, -117, 6, 27, "#77b6c6") + c(-20, -116, 12, "#39404f") + c(28, -132, 4, ROD);
  const bom = (x2 = 200, y2 = -60) => s(`M0 0L${x2} ${y2}`, "#39404f", 6) + g(x2, y2, 1, el(18, 10, 40, 17, "#8d8577", 'transform="rotate(14 18 10)"') + [...Array(9)].map((_, i) => s(`M${-16 + i * 9} ${-4 + i * 2.4}l-4 -9M${-14 + i * 9} ${22 + i * 1.6}l-3 9`, "#a79e8f", 3)).join(""));
  const jolle = ({ dypt = 0, navn = "DOLLY", vann = false } = {}) => p("M-150 -44C-120 -34 110 -34 160 -58C150 -14 120 6 90 8H-96C-128 6 -144 -16 -150 -44Z", "#f6f1e6") + p("M-150 -44C-120 -34 110 -34 160 -58L158 -47C108 -24 -120 -24 -148 -33Z", ROD) + p("M-143 -20C-120 -12 110 -12 152 -34C146 -12 124 6 90 8H-96C-122 6 -136 -6 -143 -20Z", "#d9d0bd") + tx(-8, 0, navn, { s: 24, f: MORK, v: 800 }) + (vann ? p("M-132 -40C-100 -33 100 -34 140 -48C110 -44 -90 -44 -132 -40Z", LYSVANN) : "");
  // Filmmonsteret Morris: grønne våtdrakter, for mange øyne, og to par gule støvler
  const morris = ({ stovler = true, flat = false, munn = "ler" } = {}) => { const k = GRONN, m = mork(k, .8), L = "#86b56e"; if (flat) return p("M-190 0C-200 -30 -150 -44 -90 -40C-30 -50 60 -46 120 -36C176 -34 200 -18 190 0Z", k) + p("M-90 -40L-76 -58L-60 -42M-20 -45L-4 -64L14 -45M56 -44L70 -60L86 -41", m) + c(120, -22, 13, "#fff") + c(148, -18, 10, "#fff") + s("M112 -28L128 -16M128 -28L112 -16", MORK, 3.4) + s("M142 -23L154 -13M154 -23L142 -13", MORK, 3) + s("M-150 -14C-100 -24 -40 -10 20 -20", m, 4);
    return (stovler ? [-92, -58, 40, 74].map(x => p(`M${x - 11} -44H${x + 11}V-14C${x + 30} -14 ${x + 30} 0 ${x + 26} 0H${x - 11}Z`, GUL)).join("") : "") + p("M-196 -40C-230 -30 -250 -56 -262 -84C-236 -84 -214 -96 -184 -88Z", m) + p("M-190 -36C-206 -120 -150 -168 -96 -160C-66 -214 6 -214 34 -168C40 -262 90 -300 142 -286C206 -272 216 -204 184 -164C168 -144 150 -132 146 -104C148 -76 142 -50 128 -36Z", k)
    + p("M-140 -158L-122 -196L-100 -160ZM-72 -186L-50 -226L-26 -198ZM-6 -200L24 -232L36 -174Z", L) + p("M58 -262L52 -298L82 -282ZM100 -288L112 -324L134 -290ZM158 -284L186 -308L186 -270Z", L) + [[-150, -92], [-96, -118], [-40, -96], [-116, -66], [12, -124], [-6, -72], [70, -80], [108, -130]].map(([x, y]) => el(x, y, 13, 9, m)).join("")
    + c(94, -236, 22, "#fff") + c(142, -242, 26, "#fff") + c(180, -222, 15, "#fff") + c(100, -234, 9, MORK) + c(150, -240, 11, MORK) + c(184, -221, 6, MORK) + (munn === "ler" ? p("M84 -196C120 -182 160 -184 194 -204C190 -172 164 -152 134 -154C108 -156 90 -172 84 -196Z", "#5d1f2b") + p("M96 -192L104 -176L112 -189ZM124 -187L133 -170L141 -188ZM154 -189L163 -174L170 -194Z", "#fff") : s("M88 -186C120 -174 150 -176 186 -194", MORK, 5)) + s("M-60 -160V-44", m, 3, 'stroke-dasharray="5 7"') + r(-66, -126, 12, 18, "#c9cfd8", 3) + p("M40 -100C66 -96 92 -70 104 -46C82 -46 54 -54 34 -72Z", L); };
  // Dyret på bildene i kapittel 5 og 6
  const hvalrosshode = ({ oye = "aapen", s: str = 1 } = {}) => g(0, 0, str, p("M-62 40C-76 -20 -46 -66 0 -66C46 -66 76 -20 62 40C50 66 -50 66 -62 40Z", "#9a6a4c") + s("M-30 -34C-22 -44 -8 -46 0 -44M30 -34C22 -44 8 -46 0 -44", "#7f5439", 4) + p("M-22 44L-30 122C-28 130 -20 130 -17 122L-6 46ZM22 44L30 122C28 130 20 130 17 122L6 46Z", "#fff6df") + el(-25, 26, 33, 28, "#c39673") + el(25, 26, 33, 28, "#c39673") + el(0, 4, 13, 8, "#4c3026") + [[-40, 18], [-26, 14], [-12, 20], [-42, 32], [-28, 30], [-14, 36], [40, 18], [26, 14], [12, 20], [42, 32], [28, 30], [14, 36]].map(([x, y]) => c(x, y, 1.8, "#5e3d2c") + s(`M${x} ${y}q${x > 0 ? 7 : -7} 8 ${x > 0 ? 9 : -9} 20`, "#f3e4cc", 2.2)).join("") + (oye === "aapen" ? c(-28, -18, 6, MORK) + c(28, -18, 6, MORK) + c(-26, -20, 2, "#fff") + c(30, -20, 2, "#fff") : s("M-36 -17Q-28 -11 -20 -17M20 -17Q28 -11 36 -17", MORK, 3.6)));
  const hvalross = ({ oye = "lukket" } = {}) => p("M-210 0C-232 -28 -226 -52 -204 -58C-170 -120 -90 -156 -10 -146C70 -140 120 -96 128 -30L120 0Z", "#8d5f44") + p("M-196 -2C-190 -46 -140 -70 -80 -66C-20 -62 60 -60 110 -10L104 0Z", "#a87a5b", 'opacity=".7"') + p("M-204 -20C-236 -36 -262 -34 -270 -20C-258 -14 -264 0 -250 6C-232 8 -214 2 -200 -4Z", "#7a5039") + p("M20 -34C40 -40 62 -22 70 4C48 12 18 10 6 0C2 -14 8 -28 20 -34Z", "#7a5039") + s("M-140 -100Q-128 -88 -132 -74M-104 -116Q-92 -102 -96 -88M-66 -124Q-54 -110 -58 -96", "#74492f", 4) + g(122, -76, .86, hvalrosshode({ oye }));
  const hus = (b, h, f, { tak = "#49505f", dor = false } = {}) => r(-b / 2, -h, b, h, f) + p(`M${-b / 2 - 10} ${-h}L0 ${-h - b * .42}L${b / 2 + 10} ${-h}Z`, tak) + r(-b * .3, -h * .72, b * .22, h * .34, "#fdf3cf") + r(b * .08, -h * .72, b * .22, h * .34, "#fdf3cf") + (dor ? r(-b * .1, -h * .32, b * .2, h * .32, "#5a4636") : "");
  const varebil = () => r(-150, -140, 230, 112, GUL, 14) + p("M80 -128H118C134 -128 150 -96 156 -72C166 -68 168 -60 168 -48V-28H80Z", GUL) + p("M92 -116H114C126 -114 134 -94 138 -76H92Z", "#bfe0ea") + r(-150, -58, 318, 12, "#fff") + tx(-36, -92, "WOBBLY", { s: 34, f: FAG, v: 850 }) + tx(-36, -68, "PICTURES", { s: 20, f: MORK, v: 800 }) + [-92, 108].map(x => c(x, -26, 27, MORK) + c(x, -26, 12, "#c9cfd8")).join("") + r(-120, -162, 180, 14, "#8b93a3", 4) + r(-96, -178, 60, 18, "#7a5a40", 3) + r(-28, -184, 74, 24, GRONN, 8) + c(160, -52, 6, "#fff6c7");
  // Fjord og fjell. y = vannlinja
  const fjord = (b, h, y, { tid = "dag" } = {}) => { const T = { dag: ["#d5ebf1", "#7fa5b2", "#5a8896", FJORD, "#4a8b9c"], kveld: ["#fbdcc0", "#a88c9c", "#6d6f8a", "#2b5f73", "#e7b79a"], natt: ["#17384a", "#234c5e", "#173a4a", "#0f2c39", "#3d6a7c"] }[tid], f = (k, t) => `M-10 ${y}` + t.map(([x, z]) => `L${rd(x * b)} ${rd(y - z * k)}`).join("") + `L${b + 10} ${y}Z`;
    return r(0, 0, b, h, T[0]) + p(f(y * .82, [[0, .5], [.12, .8], [.2, .62], [.32, .95], [.44, .55], [.56, .72], [.7, .98], [.82, .6], [.92, .78], [1.02, .5]]), T[1]) + p([[.12, .8, 0, .5, .2, .62], [.32, .95, .2, .62, .44, .55], [.7, .98, .56, .72, .82, .6], [.92, .78, .82, .6, 1.02, .5]].map(([x, z, xa, za, xb, zb]) => { const q = .82 * y, P0 = [x * b, y - z * q], A = (k, X, Z) => [(x + (X - x) * k) * b, y - (z + (Z - z) * k) * q], [a1, a2] = [A(.34, xa, za), A(.3, xb, zb)], w = a2[0] - a1[0], m = Math.max(a1[1], a2[1]); return `M${rd(P0[0])} ${rd(P0[1])}L${rd(a1[0])} ${rd(a1[1])}L${rd(a1[0] + w * .25)} ${rd(m - (m - P0[1]) * .25)}L${rd(a1[0] + w * .45)} ${rd(m + (m - P0[1]) * .22)}L${rd(a1[0] + w * .7)} ${rd(m - (m - P0[1]) * .3)}L${rd(a2[0])} ${rd(a2[1])}Z`; }).join(""), tid === "natt" ? "#8fb2bf" : SNO) + p(f(y * .4, [[0, .7], [.1, .5], [.25, .95], [.4, .4], [.6, .3], [.78, .85], [.9, .6], [1.02, .9]]), T[2]) + r(-10, y, b + 20, h - y + 10, T[3]) + [...Array(Math.round((h - y) / 26))].map((_, i) => s(`M${rd(b * ((i * .37) % .8 + .04))} ${y + 16 + i * 26}q16 -7 32 0t32 0`, T[4], 3)).join(""); };
  const brygge = (x, y, b, n = 5) => [...Array(n)].map((_, i) => r(x + 14 + i * (b - 40) / (n - 1), y, 13, 90, mork(TRE, .7))).join("") + r(x, y - 14, b, 18, TRE, 3) + s(`M${x + 4} ${y - 5}H${x + b - 4}`, mork(TRE, .82), 2);

  const boblen = (x, y, k = 1) => [[0, 0, 13], [26, -14, 9], [-22, -20, 10], [8, -38, 7], [-8, -58, 5], [30, -48, 5]].map(([a, b, q]) => c(x + a * k, y + b * k, q * k, "#cfe8ec", 'fill-opacity=".85" stroke="#fff" stroke-width="2"')).join("");
  const maake = (x, y, k = 1) => g(x, y, k, p("M-26 -14C-10 -30 12 -26 22 -12C12 2 -14 4 -34 -4Z", "#fff") + p("M-30 -10C-14 -22 4 -20 8 -10C-4 0 -20 0 -30 -10Z", "#9aa7b5") + c(22, -22, 9, "#fff") + p("M29 -23L44 -18L29 -17Z", GUL) + c(24, -24, 2, MORK) + s("M-4 2V12M6 2V12", GUL, 3));
  const hatt = (x, y, k = 1, f = ROD) => g(x, y, k, p("M-22 0C-22 -34 22 -34 22 0Z", f) + el(0, 0, 38, 8, mork(f)) + r(-22, -10, 44, 8, MORK));

  /* ---------- Tekst ---------- */
  // <engelsk> blir {en:engelsk}, og i kursiv når det står inne i en norsk linje
  const eLinje = l => l.split(/(?=(?:^|\s)[a-h]\) )/).map(d => { const norsk = /[a-zæøå]{2}/i.test(d.replace(/<[^<>]+>|\/[^/ ]+\/|For eksempel:/g, "").replace(/^\s*(?:[a-h]\)|- |\d+\. )/, "")); return d.replace(/<([^<>]+)>/g, (m, t, i) => { const fet = (d.slice(0, i).match(/\*\*/g) || []).length % 2, sitat = /[«“]$/.test(d.slice(0, i)); return norsk && !fet && !sitat ? `*{en:${t}}*` : `{en:${t}}`; }); }).join("");
  const e = t => typeof t === "string" && t.includes("<") ? t.split("\n").map(eLinje).join("\n") : t, en = t => /[<{]/.test(t) ? t.replace(/<([^<>]+)>/g, "{en:$1}") : `{en:${t}}`;
  const boks = (inni, { bunn = "#fffdf6", kant = MORK, x = "" } = {}) => `<div style="border:1.8px solid ${kant};border-radius:.5em;background:${bunn};color:#1d2433;padding:.75em 1.1em .85em;break-inside:avoid;${x}">${inni}</div>`;
  // Ordhjelp ved siden av teksten: "wave = vinke; shout = rope". Er lista lengre enn teksten, legges den i spalter over teksten i stedet
  const ordhjelp = (o, { tittel = "Ordhjelp", bred = false } = {}) => `<div style="${bred ? "columns:3 9em;column-gap:1.4em;margin:0 0 .9em" : "float:right;width:min(12.2em,44%);margin:.1em 0 .8em 1.3em"};padding:.5em .8em .6em;background:var(--kort);border-left:3px solid var(--f);font-size:.82em;line-height:1.36;font-family:var(--bhode)"><b style="color:var(--fs)">${tittel}</b>${o.split(";").map(q => { const [a, b] = q.split("=").map(z => z.trim()); return `<div style="margin:.28em 0 0;break-inside:avoid"><b>${T(`{en:${a}}`)}</b>${bred ? " " : "<br>"}${T(b)}</div>`; }).join("")}</div>`;
  const avsn = t => t.trim().split(/\n\s*\n/).map(a => a.trim().split("\n").map(z => z.trim()).join(" ")).map(a => /^(###|- |\d+\. )/.test(a) ? a : `{en:${a}}`).join("\n\n");
  // En engelsk tekst: Les(tittel, av, tekst, ordhjelp, { f: bilde })
  const Les = (tittel, av, tekst, ord, { f = "", bred, dikt } = {}) => { const t = avsn(tekst), l = t.split("\n\n"), hT = l.reduce((n, a) => n + Math.ceil(a.length / 52) + .45, 0) * 1.65, hO = ord ? ord.split(";").reduce((n, a) => n + 1.4 + Math.ceil((a.split("=")[1] || "").length / 25), 1.4) * 1.12 + 1.4 : 0; return { les: tittel, av: av && e(av), f: f + (ord ? ordhjelp(ord, { bred: bred === undefined ? hO > hT : bred }) : "") || undefined, tekst: t, ...(dikt ? { dikt: true } : {}) }; };
  const Spm = (...l) => ({ tenk: (l[0] && typeof l[0] === "string" ? l.shift() : "Har du forstått teksten?") + l.map(([q], i) => `\n\n${"abcdefgh"[i]}) ${q}`).join(""), svar: l.map(([, a], i) => `${"abcdefgh"[i]}) ${a}`).join(" ") });
  // Filmmanus. l: [["DOT", "Take one!", "(shouting)"], ["", "Handling på engelsk"]]
  const manus = (scene, l, { maks = "34em" } = {}) => `<div style="max-width:${maks};margin:0 auto;border:1.6px solid var(--strek);background:#fffefb;color:#1d2433;padding:1em 1.4em 1.1em;font-family:ui-monospace,'DejaVu Sans Mono',monospace;font-size:.8em;line-height:1.5;text-align:left">${scene ? `<p style="margin:0 0 .8em"><b>${T(en(scene))}</b></p>` : ""}${l.map(([n, t, o]) => n ? `<div style="break-inside:avoid;margin:0 0 .75em;padding:0 9% 0 16%"><p style="margin:0;padding-left:26%"><b>${n}</b></p>${o ? `<p style="margin:0;padding-left:14%">${T(en(o))}</p>` : ""}<p style="margin:0">${T(en(t))}</p></div>` : `<p style="margin:0 0 .75em;break-inside:avoid">${T(en(t))}</p>`).join("")}</div>`;
  // Samme slags scene, men tett, til høytlesing: navnet til venstre og replikken til høyre
  const replikker = l => `<div style="max-width:36em;margin:0 auto;border:1.6px solid var(--strek);background:#fffefb;color:#1d2433;padding:.6em 1.2em .7em;text-align:left">${l.map(([n, t, o]) => n ? `<p style="margin:0;padding:.17em 0;display:flex;gap:1em;break-inside:avoid;line-height:1.36"><b style="flex:none;width:7.6em;font-family:var(--bhode);font-size:.84em;padding-top:.13em">${n}</b><span style="flex:1">${o ? `<i>${T(en(o))}</i> ` : ""}${T(en(t))}</span></p>` : `<p style="margin:0;padding:.3em 0;break-inside:avoid;font-family:var(--bhode);font-weight:750;font-size:.9em">${T(en(t))}</p>`).join("")}</div>`;
  // Samtale med ansikter. l: [["dot", "Hello!", "norsk hjelp"], …]
  const prat = (l, { munn = {}, f = [...new Set(l.map(x => x[0]))] } = {}) => { return `<div style="display:flex;flex-direction:column;gap:.42em;max-width:33em;margin:0 auto">${l.map(([n, t, no]) => { const h = f.indexOf(n) % 2, q = FOLK[n]; return `<div style="display:flex;gap:.6em;align-items:center;break-inside:avoid;${h ? "flex-direction:row-reverse" : ""}"><div style="flex:none;width:3.3em">${q ? fig(160, 160, r(0, 0, 160, 160, TONE[n]) + g(0, 8, 1, byste(n, { munn: munn[n] || "smil" })), q.navn, 90, 80) : ""}</div><div style="background:${TONE[n] || "#eee"};color:#1d2433;border-radius:.8em;padding:.32em .95em .4em"><p style="margin:0;font-size:.7em;line-height:1.3;font-family:var(--bhode);font-weight:700;opacity:.75">${q ? q.navn : n}</p><p style="margin:0;line-height:1.38">${T(en(t))}</p>${no ? `<p style="margin:0;font-size:.8em;line-height:1.35;opacity:.8">${T(no)}</p>` : ""}</div></div>`; }).join("")}</div>`; };
  const pratDel = (l, n = 4, q) => { const u = [], o = { ...q, f: [...new Set(l.map(x => x[0]))] }; for (let i = 0; i < l.length; i += n) { if (l.length - i - n === 1) { u.push({ f: prat(l.slice(i), o) }); break; } u.push({ f: prat(l.slice(i, i + n), o) }); } return u; };
  const epost = ({ fra, til, emne, dato, tekst }) => boks(`<div style="border-bottom:1.6px solid ${FJORD};margin:0 0 .6em;padding:0 0 .4em;font-size:.86em;font-family:var(--bhode)">${[["From", fra], ["To", til], ["Date", dato], ["Subject", emne]].filter(x => x[1]).map(([a, b]) => `<p style="margin:0;line-height:1.45"><span style="display:inline-block;min-width:4.6em;color:#566074">${a}:</span><b>${T(en(b))}</b></p>`).join("")}</div>${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .55em">${a.trim().split("\n").map(q => T(en(q.trim()))).join("<br>")}</p>`).join("")}`, { bunn: "#f7fbfc", kant: FJORD });
  const skilt = (l, { f = FJORD, s: st = 1.1 } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:.7em;justify-content:center">${l.map(([t, no, q]) => `<div style="text-align:center;break-inside:avoid;max-width:15em"><div style="background:${q || f};color:#fff;border-radius:.4em;padding:.45em .95em;font-family:var(--bhode);font-weight:750;font-size:${st}em;line-height:1.25">${T(en(t)).replace(/\n/g, "<br>")}</div>${no ? `<p style="margin:.2em 0 0;font-size:.78em;line-height:1.3;color:var(--svak)">${T(no)}</p>` : ""}</div>`).join("")}</div>`;
  // Kort om folk: [["dot", "Dot", "linje", …], …]
  const rollekort = (l, { kol = 2 } = {}) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,${kol === 3 ? 11 : 16}em),1fr));gap:.6em">${l.map(([n, navn, ...t]) => `<div style="display:flex;gap:.75em;align-items:flex-start;break-inside:avoid;border:1.4px solid var(--strek);border-radius:.5em;padding:.55em .7em;background:var(--kort)"><div style="flex:none;width:4.7em">${kortbilde(n)}</div><div style="font-size:.9em;line-height:1.38"><b style="font-family:var(--bhode)">${navn}</b>${t.map(q => `<p style="margin:.12em 0 0">${T(en(q))}</p>`).join("")}</div></div>`).join("")}</div>`;
  // Oppslagsark: liste med linjer. Array gir to spalter
  const ark = (tittel, l, { f = FAG, bunn = "#fffdf6", under = "" } = {}) => `<div style="border:1.8px solid ${f};border-radius:.4em;background:${bunn};color:#1d2433;break-inside:avoid;overflow:hidden"><p style="margin:0;background:${f};color:#fff;padding:.35em 1em;font-family:var(--bhode);font-weight:800;font-size:1.05em">${T(en(tittel))}</p><div style="padding:.6em 1em .75em">${under ? `<p style="margin:0 0 .4em;font-size:.88em">${T(en(under))}</p>` : ""}${l.map(t => t === "-" ? `<hr style="border:0;border-top:1.4px dashed ${f};margin:.45em 0">` : Array.isArray(t) ? `<p style="margin:0;padding:.14em 0;display:flex;gap:1em;border-bottom:1px solid #1d243322"><b style="flex:none;min-width:4.6em;font-family:var(--bhode)">${T(en(t[0]))}</b><span style="flex:1">${T(en(t[1]))}</span>${t[2] ? `<span style="font-size:.88em">${T(en(t[2]))}</span>` : ""}</p>` : `<p style="margin:.14em 0">${T(en(t))}</p>`).join("")}</div></div>`;
  // Oppslag i ordbok: oppslag("train", "/trein/", [["n", ["tog"]], ["v", ["trene", "lære opp"]]])
  const oppslag = (ord, lyd, l) => `<div style="break-inside:avoid;border-left:3px solid var(--f);padding:.05em 0 .1em .9em;margin:.55em 0;text-align:left"><p style="margin:0"><b style="font-size:1.14em">${T(`{en:${ord}}`)}</b>${lyd ? ` <span style="color:var(--svak)">${lyd}</span>` : ""}</p>${l.map(([k, m]) => `<p style="margin:.08em 0 0"><i>${k}</i> ${m.map((q, i) => (m.length > 1 ? `<b style="color:var(--fs)">${i + 1}</b> ` : "") + T(e(q))).join(" &nbsp;")}</p>`).join("")}</div>`;
  // Kortet på sammendragssiden: spørsmål man svarer på høyt
  const klar = (nr, l) => boks(`<div style="display:flex;gap:1.2em;align-items:center;flex-wrap:wrap"><div style="flex:none;width:8.5em">${F.svg(330, 262, g(4, 6, 1, klapp([String(nr), "2", "1"])), { alt: "", maks: 170 })}</div><div style="flex:1 1 17em"><p style="margin:0 0 .3em;font-family:var(--bhode);font-weight:800;font-size:1.1em">Klar for opptak?</p><p style="margin:0 0 .4em;font-size:.92em">Svar høyt på engelsk, uten å se i kapitlet. Gikk det ikke? Da er det bare å ta <i>take two</i>.</p><ol style="margin:0;padding-left:1.3em">${l.map(q => `<li style="margin:.22em 0">${T(en(q))}</li>`).join("")}</ol></div></div>`, { bunn: "#fff9e6", kant: "#8a6a1c" });
  // Et filmbilde med tekst nederst. tegning(b, h)
  const film = (tegning, tekst = "", { b = 640, h = 360, kant = true, maks, alt = "", s: st = 25 } = {}) => { const L = tekst ? tekst.split("\n") : []; return fig(b, h, tegning(b, h) + (kant ? r(0, 0, b, h * .075, "#0b0d12") + r(0, h * .925, b, h * .075, "#0b0d12") : "") + L.map((t, i) => `<text x="${b / 2}" y="${rd(h * .9 - (L.length - 1 - i) * st * 1.25)}" font-size="${st}" font-weight="700" text-anchor="middle" fill="#fff" stroke="#0b0d12" stroke-width="5" paint-order="stroke" ${FONT}>${escT(t)}</text>`).join(""), alt || tekst.replace(/\n/g, " "), maks || b, 8); };
  const tag = (x, y, t, { f = MORK, bunn = "#fff", s: st = 20 } = {}) => { const w = t.length * st * .58 + 20; return r(x - w / 2, y - st, w, st * 1.5, bunn, 6) + tx(x, y + st * .12, t, { s: st, f }); };
  // Snakkeboble i en tegning, spissen peker mot (px, py)
  const boble = (x, y, t, px, py, { s: st = 24, bunn = "#fff" } = {}) => { const l = t.split("\n"), w = Math.max(...l.map(q => [...q].reduce((n, ch) => n + (/[mwMW]/.test(ch) ? .86 : /[ilj.,'’!|I ]/.test(ch) ? .3 : /[frt?]/.test(ch) ? .43 : .58), 0))) * st + 34, h = l.length * st * 1.24 + 20, cx = Math.max(x - w / 2 + 24, Math.min(x + w / 2 - 24, x + (px - x) * .4)), o = py > y; return p(`M${rd(cx - 11)} ${rd(y + (o ? h / 2 - 3 : -h / 2 + 3))}L${px} ${py}L${rd(cx + 11)} ${rd(y + (o ? h / 2 - 3 : -h / 2 + 3))}Z`, bunn) + r(x - w / 2, y - h / 2, w, h, bunn, 14) + l.map((q, i) => tx(x, y - h / 2 + 10 + st * (.92 + i * 1.24), q, { s: st, v: 650 })).join(""); };

  /* ---------- Oppgaver ---------- */
  const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });
  const W = (grad, sp, linjer, eks, x = {}) => ({ grad, sp, linjer, svar: eks ? "For eksempel: " + eks : "", ...x });
  const rens = h => h.replace(/<span[^>]*lang="en"[^>]*>((?:[^<]|<\/?b>)*)<\/span>/g, (m, t) => `{en:${t.replace(/<\/?b>/g, "**")}}`).replace(/<\/?b>/g, "**").replace(/<[^>]*>/g, "").replace(/&quot;/g, "\u201d").replace(/&amp;/g, "&").trim();
  const PO = (grad, sp, type, o, x = {}) => { const [h, sv] = PAPIR[type]({ type, trinn: 5, ...o }, tilfeldig(sp.length * 131 + grad * 17 + (x.fro || 0)), 5); return { grad, sp, f: (x.fig || "") + h, svar: rens(sv), ...(x.bred ? { bred: true } : {}) }; };
  const Par = (grad, sp, l, x) => PO(grad, sp, "par", { par: l.map(q => q.map(e)) }, x);
  const Bygg = (grad, sp, t, x = {}) => { const [svar, ekstra] = t.split("|"); return PO(grad, sp, "bygg", { svar: svar.split(" / ").map(q => `{en:${q.trim()}}`), ekstra: ekstra ? ekstra.split(" / ").map(q => `{en:${q.trim()}}`) : [], skille: " " }, x); };
  const Sorter = (grad, sp, k, x) => PO(grad, sp, "sorter", { kurver: Object.keys(k).map(e), ting: Object.values(k).flatMap((l, i) => l.map(w => [e(w), i])) }, x);
  const Rekke = (grad, sp, l, x) => PO(grad, sp, "rekke", { svar: l.map(e) }, x);
  const Valg = (grad, sp, svar, feil, x) => PO(grad, sp, "valg", { svar: e(svar), feil: feil.map(e) }, x);
  // Alt innholdet i et kapittel går gjennom denne: <engelsk> blir {en:engelsk}, men ikke i figurene
  const ut = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(ut) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /^(f|samf|ferd|km)$/.test(k) ? v : k === "rad" ? v.map(q => ({ ...q, t: e(q.t || "") })) : ut(v)])) : x;
  return Object.assign(V, { klar: 1, NATT, FJORD, LYSVANN, HIMMEL, KREM, GUL, FAG, GRONN, MORK, GRAA, ROD, TRE, SNO, p, s, c, el, r, g, tx, FONT, MONO, klipp, fig, mork, FOLK, TONE, hode, byste, kortbilde, figur, klapp, kamera, bom, jolle, morris, hvalross, hvalrosshode, hus, varebil, fjord, brygge, boblen, maake, hatt, e, en, boks, ordhjelp, avsn, Les, Spm, manus, replikker, prat, pratDel, epost, skilt, ark, rollekort, klar, oppslag, film, tag, boble, O, W, PO, Par, Bygg, Sorter, Rekke, Valg, ut });
};
// Ordlista bak i boka: engelsk, norsk og litt hjelp til uttalen. Store bokstaver viser trykket.
const ORD = Object.fromEntries([["abbey","kloster"],
  ["actor","skuespiller"],
  ["afraid of","redd for"],
  ["airport","flyplass"],
  ["alive","levende"],
  ["allowed to","få lov til"],
  ["already","allerede /ål-REDD-i/"],
  ["angry","sint"],
  ["answer","svar, å svare /AN-ser/ (stum w)"],
  ["argue","krangle /A-gju/"],
  ["ask","spørre, be om"],
  ["at last","til slutt, endelig"],
  ["at least","i hvert fall, minst"],
  ["aunt","tante"],
  ["autumn","høst /Å-tøm/ (USA: {en:fall})"],
  ["awful","fryktelig"],
  ["barn","låve"],
  ["basking shark","brugde"],
  ["beach","strand"],
  ["beard","skjegg /bird/"],
  ["beautiful","vakker /BJU-ti-ful/"],
  ["because","fordi"],
  ["believe","tro"],
  ["belong to","tilhøre"],
  ["boring","kjedelig"],
  ["borrow","låne av noen"],
  ["bottom","bunn, rumpe"],
  ["bowl","bolle, skål"],
  ["brave","modig"],
  ["break","pause, friminutt; å ødelegge"],
  ["breathe","puste /brith/ med stemme på th"],
  ["brilliant","strålende"],
  ["broom","kost"],
  ["bubble","boble"],
  ["bucket","bøtte"],
  ["busy","opptatt, travel /BISS-i/ med myk s"],
  ["buttermilk","kjernemelk"],
  ["campsite","campingplass"],
  ["canteen","kantine"],
  ["capital","hovedstad; stor bokstav"],
  ["careful","forsiktig"],
  ["carry","bære"],
  ["cast","skuespillerne; gips; å kaste; å velge ut skuespillere"],
  ["castle","slott, borg /KA-søl/ (stum t)"],
  ["change","bytte, forandre"],
  ["chase","jage"],
  ["cheerful","blid"],
  ["chef","kokk /sjeff/"],
  ["chips","pommes frites (USA: {en:fries}). Potetgull heter {en:crisps}"],
  ["church","kirke"],
  ["clam","skjell (et dyr med to skall)"],
  ["clap","klappe"],
  ["clapperboard","klappbrett"],
  ["clever","smart, flink"],
  ["cloud","sky"],
  ["clue","spor, hint"],
  ["coin","mynt"],
  ["colour","farge (USA: {en:color})"],
  ["correct","riktig; å rette"],
  ["costume","kostyme"],
  ["count","telle"],
  ["cousin","søskenbarn /KØSS-øn/ med myk s"],
  ["cover","dekke"],
  ["crack","sprekke, sprekk"],
  ["curious","nysgjerrig"],
  ["curly","krøllete"],
  ["cut","kutte; «stopp!» når man filmer"],
  ["danger","fare /DEIN-djer/"],
  ["dare","tørre"],
  ["daughter","datter /DÅ-ter/ (stum gh)"],
  ["decide","bestemme seg"],
  ["deep","dyp"],
  ["dentist","tannlege"],
  ["different","forskjellig /DIFF-rent/"],
  ["direction","retning"],
  ["director","regissør"],
  ["disappear","forsvinne"],
  ["drop","miste i bakken"],
  ["dry","tørr, å tørke"],
  ["ear","øre"],
  ["early","tidlig"],
  ["empty","tom, å tømme"],
  ["ending","slutt"],
  ["engine","motor"],
  ["enough","nok /i-NØFF/"],
  ["envelope","konvolutt"],
  ["eventually","til slutt (ikke «eventuelt»)"],
  ["everybody","alle"],
  ["excuse me","unnskyld (før du forstyrrer)"],
  ["fabric","stoff (ikke «fabrikk»)"],
  ["factory","fabrikk"],
  ["fair","rettferdig; lys (om hår)"],
  ["fairy","fe"],
  ["favourite","favoritt, yndlings- (USA: {en:favorite})"],
  ["fight","slåss, slåsskamp"],
  ["floating pier","flytebrygge"],
  ["flour","mel /flaoer/"],
  ["follow","følge"],
  ["forget","glemme"],
  ["freckles","fregner"],
  ["friend","venn /frend/"],
  ["funny","morsom, rar"],
  ["ghost","spøkelse /goust/"],
  ["gift","gave (ikke «gift»)"],
  ["glasses","briller"],
  ["goodbye","ha det"],
  ["goose, geese","gås, gjess"],
  ["grandparents","besteforeldre"],
  ["grey seal","havert"],
  ["grumpy","gretten"],
  ["guest","gjest /gest/"],
  ["hair","hår"],
  ["half past six","halv sju"],
  ["harbour","havn"],
  ["heavy","tung /HEV-i/"],
  ["hold on","vent litt; hold fast"],
  ["hole","hull"],
  ["homework","lekser (aldri flertall)"],
  ["honest","ærlig /ÅNN-est/ (stum h)"],
  ["hour","time (60 minutter) /AO-er/ (stum h)"],
  ["howl","ule"],
  ["hug","klem"],
  ["hunt","jakte på"],
  ["hurry","skynde seg"],
  ["hurt","gjøre vondt, skade"],
  ["husband","ektemann"],
  ["invent","finne opp"],
  ["invite","invitere"],
  ["jumper","genser (USA: {en:sweater})"],
  ["killer whale","spekkhogger"],
  ["kind","snill; en slags"],
  ["knee","kne /ni/ (stum k)"],
  ["knife, knives","kniv, kniver /naif, naivs/"],
  ["knock","banke /nåkk/ (stum k)"],
  ["know","vite, kunne, kjenne /nou/ (stum k)"],
  ["language","språk /LÆNG-widj/"],
  ["late","sen, for sent"],
  ["laugh","le /laf/"],
  ["lazy","lat"],
  ["leave","dra, la være igjen"],
  ["lend","låne bort til noen"],
  ["lens","linse"],
  ["lesson","skoletime"],
  ["lift","løfte; heis (USA: {en:elevator})"],
  ["light","lys; lett; å tenne"],
  ["lighthouse","fyr"],
  ["line","linje; replikk"],
  ["listen","lytte /LISS-en/ (stum t)"],
  ["loaf, loaves","et helt brød, flere brød"],
  ["lonely","ensom"],
  ["loud","høy (om lyd)"],
  ["low tide","fjære sjø"],
  ["luck","hell"],
  ["lunch","lunsj"],
  ["make up","finne på"],
  ["male","hann, mann"],
  ["maths","matte (USA: {en:math})"],
  ["mean","slem; å bety"],
  ["mess","rot"],
  ["midnight","midnatt"],
  ["miss","savne; komme for sent til; {en:Miss}: frøken"],
  ["mistake","feil"],
  ["monster","monster, uhyre"],
  ["mouse, mice","mus, flere mus"],
  ["mouth","munn"],
  ["naughty","ulydig /NÅ-ti/"],
  ["neighbour","nabo /NEI-ber/"],
  ["never","aldri"],
  ["nobody","ingen"],
  ["nod","nikke"],
  ["noise","bråk, lyd"],
  ["notebook","notatbok"],
  ["notice","legge merke til"],
  ["novel","roman (ikke «novelle»)"],
  ["odd","rar; {en:odd number}: oddetall"],
  ["often","ofte /ÅFF-en/"],
  ["opposite","motsatt, motsetning"],
  ["order","bestille; rekkefølge"],
  ["owner","eier"],
  ["packed lunch","matpakke"],
  ["pardon?","hva sa du?"],
  ["patient","tålmodig /PEI-sjent/"],
  ["pattern","mønster"],
  ["people","folk /PI-pøl/"],
  ["pier","brygge"],
  ["playground","skolegård, lekeplass"],
  ["please","vær så snill. {en:Yes, please}: ja takk"],
  ["polite","høflig"],
  ["pour","helle"],
  ["practice","øving"],
  ["practise","å øve (USA: {en:practice})"],
  ["primary school","barneskole"],
  ["promise","love, et løfte"],
  ["pull","dra"],
  ["push","dytte"],
  ["quarter past","kvart over"],
  ["quarter to","kvart på"],
  ["question","spørsmål"],
  ["quiet","stille"],
  ["quite","ganske (ikke det samme som {en:quiet})"],
  ["reach","nå fram til"],
  ["ready","klar"],
  ["recipe","oppskrift /RESS-i-pi/"],
  ["rehearse","øve på et stykke"],
  ["remember","huske"],
  ["review","anmeldelse"],
  ["rock","stein, svaberg"],
  ["roof","tak (utvendig)"],
  ["rope","tau"],
  ["rowing boat","robåt"],
  ["rude","frekk, uhøflig"],
  ["sad","trist"],
  ["sailor","sjømann"],
  ["salmon","laks /SÆM-øn/ (stum l)"],
  ["scared","redd"],
  ["scene","scene /sin/"],
  ["science","naturfag, vitenskap /SAI-ens/"],
  ["scissors","saks /SISS-ers/ med myk s"],
  ["script","manus"],
  ["sea","sjø, hav"],
  ["seagull","måke"],
  ["seal","sel; å tette"],
  ["seat","sete"],
  ["seaweed","tang"],
  ["secondary school","skolen etter barneskolen"],
  ["secret","hemmelighet"],
  ["shade","skygge"],
  ["shake","riste"],
  ["share","dele"],
  ["sheep","sau, flere sauer (likt i flertall)"],
  ["shell","skjell, skall"],
  ["shout","rope"],
  ["shy","sjenert"],
  ["sign","skilt; å skrive under /sain/ (stum g)"],
  ["sink","synke, senke; vask"],
  ["size","størrelse"],
  ["skirt","skjørt"],
  ["sky","himmel (ikke «sky»)"],
  ["slice","skive"],
  ["slowly","langsomt"],
  ["smell","lukte, lukt"],
  ["sneeze","nyse"],
  ["snore","snorke"],
  ["soap","såpe"],
  ["soft","myk"],
  ["somebody","noen"],
  ["sorry","beklager (etterpå)"],
  ["sound","lyd"],
  ["spell","stave"],
  ["spelling","rettskriving"],
  ["squid","blekksprut"],
  ["stiff","stiv"],
  ["stomach","mage /STØMM-ek/"],
  ["straight","rett /streit/"],
  ["strange","merkelig"],
  ["strong","sterk"],
  ["stubborn","sta"],
  ["subtitle","undertekst"],
  ["suck","suge"],
  ["suddenly","plutselig"],
  ["swallow","svelge"],
  ["sweet","søt; {en:sweets}: godteri (USA: {en:candy})"],
  ["take","ta; et forsøk når man filmer"],
  ["talk","snakke /tåk/ (stum l)"],
  ["teach","lære bort"],
  ["tear","en tåre /tir/; å rive /tær/"],
  ["teaspoon","teskje"],
  ["thief, thieves","tyv, tyver"],
  ["through","gjennom /thru/"],
  ["thumb","tommel /thøm/ (stum b)"],
  ["tide","tidevann"],
  ["tie","slips; å knyte"],
  ["tired","trøtt, sliten"],
  ["together","sammen"],
  ["tomorrow","i morgen"],
  ["tooth, teeth","tann, tenner"],
  ["touch","ta på /tøtsj/"],
  ["towel","håndkle"],
  ["traffic","trafikk"],
  ["translate","oversette"],
  ["trousers","bukser (USA: {en:pants})"],
  ["trust","stole på"],
  ["try","prøve"],
  ["tusk","støttann"],
  ["twice","to ganger"],
  ["uncle","onkel"],
  ["understand","forstå"],
  ["uniform","uniform /JU-ni-fårm/"],
  ["upstairs","oppe i andre etasje"],
  ["usually","vanligvis /JU-sju-eli/"],
  ["view","utsikt /vju/"],
  ["voice","stemme"],
  ["walk","gå /wåk/ (stum l)"],
  ["walrus","hvalross /WÅL-røs/"],
  ["wave","bølge; å vinke"],
  ["weather","vær"],
  ["Wednesday","onsdag /WENS-dei/"],
  ["weigh","veie /wei/"],
  ["wet","våt"],
  ["whale","hval"],
  ["whisker","værhår"],
  ["whisper","hviske"],
  ["whistle","plystre, fløyte /WISS-øl/ (stum t)"],
  ["whose","hvem sin /hus/ med myk s"],
  ["win","vinne (en kamp)"],
  ["window","vindu"],
  ["witch","heks"],
  ["wobbly","ustø, skjelvende"],
  ["wonder","lure på"],
  ["wool","ull"],
  ["wrong","feil /rång/ (stum w)"],
  ["yesterday","i går"],
  ["adjective","adjektiv: ord som sier hvordan noe er, som {en:green, cold}"],
  ["adverb","adverb: ord som sier hvordan, når eller hvor, som {en:slowly, never}"],
  ["apostrophe","apostrof: kroken som viser at bokstaver mangler, som i {en:don't}. Uttales /a-PÅSS-tro-fi/"],
  ["false friend","falsk venn: et ord som likner på et norsk ord, men betyr noe annet"],
  ["noun","substantiv: navn på ting, dyr, folk og steder, som {en:boat}"],
  ["plural","flertall, som {en:boats}"],
  ["preposition","preposisjon: småord for sted og tid, som {en:in, on, at}"],
  ["present continuous","-ing-form med {en:am, is, are}: det som skjer akkurat nå"],
  ["present simple","vanlig nåtid: det som skjer til vanlig, som {en:he sings}"],
  ["past simple","fortid, som {en:he waited}"],
  ["pronoun","pronomen: ord som står i stedet for et navn, som {en:she, him, ours}"],
  ["sentence","setning"],
  ["subject","subjekt: den som gjør noe i setningen. Også: skolefag"],
  ["verb","verb: det noen gjør eller er, som {en:run, is}"]].map(([a, b]) => [`{en:${a}}`, b]));
bok("engelsk-5", {
  navn: "Engelsk 5", under: "Take Two!", fag: ["engelsk"], trinn: 5, sett: ["engelsk-7"],
  om: "En gul varebil stopper på en stille campingplass i april. På taket ligger et grønt monster av gummi. Wobbly Pictures skal lage film, og de trenger folk.\n\nEbbe på ti forstår hvert eneste ord de sier. Han klarer bare ikke å svare. Yasmin svarer for to. Og Elle, som ser på fugler, har oppdaget noe rart på stranda.\n\nSå er det noe som plasker om natta. Robåten fylles med vann, enda den er tett. Det bobler bak monsteret i scene fire, og nede i dypet ringer det i ei klokke. Det er ikke med i manuset.\n\nEngelsk 5 har fortellingen om *The Thing in the Fjord* i åtte deler, og dessuten samtaler, oppskrifter, e-poster, faktatekster, plakater, dikt og kort fra hele verden. Her er grammatikken forklart på norsk, hjelp til uttalen, oppgaver på fem nivåer og ei ordliste bakerst. Til slutt lager du din egen film.\n\n*Quiet, please. Sound? Camera? Action!*",
  bruk: "**Fortellingen** står i den lyse ruta med *Ordhjelp* ved siden av. Les hele teksten før du ser på ordhjelpen. Du forstår mer enn du tror.\n\n**Si det høyt.** Uttalen står mellom skråstreker med norske bokstaver, og trykket er i store bokstaver: *tomorrow* /tø-MÅRR-ou/. Det er en hjelp, ikke en fasit. Hør på ordentlig engelsk så ofte du kan.\n\n**Cut!** viser feil som mange norske elever gjør, og hvordan du retter dem. **Husk** er regelen i kortform. **Behind the scenes** er noe som er sant om film, språk eller verden.\n\n**To og to**, **Rollespill** og **Screen test** gjør dere sammen med andre. Er du alene, spiller du begge rollene. Det er lov å overdrive.\n\n**Skriveboka** trenger du når det ikke er plass i denne boka. Skriv dato, og ta vare på det første forsøket. Det er morsomt å se på til våren.\n\n**Klar for opptak?** kommer på slutten av hvert kapittel. Gikk det ikke? Da heter det *take two*, og så prøver du igjen.",
  ord: ORD,
  forside: () => {
    const { r, g, c, el, s, p, tx, fig, fjord, figur, morris, kamera, klapp, jolle, brygge, boble, hus, MORK, FJORD, GUL, TRE, mork, FAG, bom, SNO } = verktoy();
    return fig(1000, 1000, fjord(1000, 1000, 470, { tid: "kveld" }) + c(655, 130, 46, "#fff1cf") + g(92, 474, .6, hus(150, 110, "#b8493c")) + g(182, 474, .46, hus(150, 110, "#e8e0d0")) + g(420, 474, .42, hus(150, 110, "#3c6f8c"))
      + g(560, 742, 1.36, morris({ stovler: false })) + p("M210 690C330 668 420 700 540 684C660 668 760 700 850 682V800H210Z", "#2b5f73") + s("M250 706q22 -10 44 0t44 0M430 700q22 -10 44 0t44 0M640 704q22 -10 44 0t44 0M770 730q20 -9 40 0t40 0", "#e7b79a", 5)
      // En hemmelighet i vannet, for den som ser godt etter
      + p("M872 506C875 482 919 482 924 506Z", "#6b4632") + c(889, 496, 2.8, MORK) + c(907, 496, 2.8, MORK) + s("M893 503V512M903 503V512", "#fff6df", 3.4) + s("M850 513q12 -6 24 0t24 0t24 0t24 0", "#e7b79a", 4)
      + brygge(-20, 880, 1040, 6) + r(-20, 884, 1040, 130, "#6f4a2c") + r(-20, 866, 1040, 26, TRE) + s("M-20 922H1020M-20 962H1020", "#5a3a20", 4)
      + g(860, 872, 1.12, kamera()) + g(918, 880, 1.06, figur("anjali", { v: [-34, -116], h: [30, -108], se: -3 })) + g(130, 884, 1.12, figur("dot", { h: [54, -214], v: [-44, -108], munn: "ler" })) + p("M196 566L262 530V630L196 604Z", "#f6f1e6") + r(182, 566, 18, 38, "#cf4633", 4) + g(330, 890, 1.28, figur("yasmin", { h: [54, -222], munn: "ler" })) + g(470, 892, 1.28, figur("ebbe", { v: [-26, -122], h: [26, -122], munn: "o", oye: "stor", se: 3 })) + g(398, 688, .46, klapp(["1", "2", "1"], { aapen: 22 })) + g(640, 890, 1.28, figur("elle", { v: [-50, -214], munn: "ler" }))
      + boble(330, 330, "Take two!", 262, 566, { s: 50 }), "Et filmopptak på en brygge ved en fjord. Et grønt monster med tre øyne og store tenner stikker opp av vannet. En eldre dame i gul regnfrakk roper «Take two!».", 1000);
  }
}
, () => {
  const { FJORD, FAG, MORK, p, s, c, r, g, tx, fig, FOLK, TONE, kortbilde, figur, jolle, morris, hus, varebil, fjord, brygge, Les, Spm, pratDel, epost, ark, rollekort, klar, O, W, Par, Sorter, Rekke, ut } = BOKER["engelsk-5"].verktoy();
  const emo = (x, y, t, st = 56) => `<text x="${x}" y="${y}" font-size="${st}" text-anchor="middle">${t}</text>`;
  const aapning = () => fig(1000, 480, fjord(1000, 480, 270) + c(870, 70, 34, "#fff3c9") + p("M-10 330C120 300 300 322 520 340C640 350 700 372 720 480H-10Z", "#7fa36a") + p("M-10 400C200 372 460 392 640 430C690 440 700 460 704 480H-10Z", "#8f8371")
    + g(110, 372, 1.1, hus(170, 120, "#b8493c", { dor: true })) + r(226, 236, 8, 130, "#5a4636") + r(176, 206, 108, 46, FAG, 6) + tx(230, 236, "CAMPING", { s: 21, f: "#fff" }) + g(430, 432, 1.06, varebil()) + g(424, 236, .3, morris({ flat: true })) + g(108, 440, .84, figur("ebbe", { oye: "stor", se: 3, munn: "rolig", v: [-20, -96], h: [22, -96] })) + g(650, 452, .86, figur("dot", { v: [-46, -206], munn: "ler" }))
    + brygge(760, 330, 260, 4) + g(870, 398, .62, jolle({ dypt: 1, vann: true })) + p("M750 404C800 396 940 396 1000 404V440H750Z", "#2f7285") + s("M766 412q14 -6 28 0t28 0M880 418q14 -6 28 0t28 0", "#8cc2c9", 3), "En gul varebil med «Wobbly Pictures» på siden kjører inn på en campingplass ved en fjord. En eldre dame i gul regnfrakk vinker. En gutt ser på henne med store øyne. Ved brygga ligger en robåt lavt i vannet.", 1000);
  const figurliten = n => fig(300, 300, r(0, 0, 300, 300, TONE[n]) + g(150, 285, 1.08, figur(n, { munn: "ler" })), FOLK[n].navn, 210);
  const pil = (x1, y1, x2, y2, f, w = 9) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (d, l) => `${rd(x2 - l * Math.cos(a + d))} ${rd(y2 - l * Math.sin(a + d))}`; return s(`M${x1} ${y1}L${rd(x2 - 12 * Math.cos(a))} ${rd(y2 - 12 * Math.sin(a))}`, f, w) + p(`M${x2} ${y2}L${q(.5, 28)}L${q(-.5, 28)}Z`, f); };
  const laanpiler = () => fig(760, 270, r(0, 0, 375, 270, "#e3eef2") + r(385, 0, 375, 270, "#f7e4ec") + g(110, 262, .98, figur("ebbe", { h: [40, -134] })) + g(495, 262, .98, figur("yasmin", { h: [40, -134], munn: "ler" })) + pil(340, 124, 185, 124, FJORD) + pil(560, 124, 722, 124, FAG)
    + tx(262, 84, "learn", { s: 34, f: FJORD }) + tx(262, 176, "borrow", { s: 34, f: FJORD }) + tx(642, 84, "teach", { s: 34, f: FAG }) + tx(642, 176, "lend", { s: 34, f: FAG }) + tx(262, 208, "til meg", { s: 20, v: 500 }) + tx(642, 208, "fra meg", { s: 20, v: 500 }), "To tegninger. Pil mot en person: learn og borrow. Pil bort fra en person: teach og lend.", 640);
  const treverb = () => fig(900, 250, [["play", FJORD, ["⚽", "♟️", "🥁"], "ball, spill, instrument"], ["go", FAG, ["🏊", "⛷️", "🧗"], "ord som slutter på -ing"], ["do", "#8a6a1c", ["🥋", "🤸", "🏃"], "kampsport, turn, friidrett"]].map(([t, f, l, u], i) => { const x = 150 + i * 300; return r(x - 142, 6, 284, 238, "#f6f1e6", 14) + r(x - 142, 6, 284, 60, f, 14) + r(x - 142, 40, 284, 26, f) + tx(x, 50, t, { s: 38, f: "#fff" }) + l.map((q, k) => emo(x - 88 + k * 88, 150, q, 62)).join("") + tx(x, 214, u, { s: 21, v: 600 }); }).join(""), "Play: ball, spill og instrument. Go: ord som slutter på -ing. Do: kampsport, turn og friidrett.", 760);
  const klokkefig = () => { const R = 150, P = (m, q) => [300 + q * Math.sin(m * Math.PI / 30), 222 - q * Math.cos(m * Math.PI / 30)]; return fig(600, 444, r(0, 0, 600, 444, "#fdf8ee") + p(`M300 ${222 - R}A${R} ${R} 0 0 1 300 ${222 + R}Z`, "#cfe3e8") + p(`M300 ${222 - R}A${R} ${R} 0 0 0 300 ${222 + R}Z`, "#f4d6e2") + c(300, 222, R, "none", `stroke="${MORK}" stroke-width="5"`) + [...Array(12)].map((_, i) => { const [x, y] = P(i * 5, 126), [a, b] = P(i * 5, 143), [d, h] = P(i * 5, 149); return tx(x, y + 8, i || 12, { s: 23 }) + s(`M${rd(a)} ${rd(b)}L${rd(d)} ${rd(h)}`, MORK, 3); }).join("")
    + [[5, "five past"], [10, "ten past"], [15, "quarter past"], [20, "twenty past"], [25, "twenty-five past"], [35, "twenty-five to"], [40, "twenty to"], [45, "quarter to"], [50, "ten to"], [55, "five to"]].map(([m, t]) => { const [x, y] = P(m, 162); return tx(x, y + 6, t, { s: 17, a: m < 30 ? "start" : "end", f: m < 30 ? FJORD : FAG }); }).join("") + tx(300, 52, "o'clock", { s: 20 }) + tx(300, 402, "half past", { s: 20 }) + tx(362, 214, "PAST", { s: 27, f: FJORD, v: 850 }) + tx(242, 214, "TO", { s: 27, f: FAG, v: 850 }) + tx(362, 240, "over", { s: 17, v: 500 }) + tx(242, 240, "på", { s: 17, v: 500 }) + s("M300 222V108", MORK, 6) + c(300, 222, 8, MORK), "En urskive. På høyre side står past, på venstre side står to.", 470); };
  const porsjoner = () => fig(900, 190, [["☕", "a cup of tea", "en kopp"], ["🥛", "a glass of milk", "et glass"], ["🍞", "a slice of bread", "ei skive"], ["🥣", "a bowl of soup", "ei skål"], ["🍫", "a bar of chocolate", "en plate"]].map(([q, a, b], i) => r(6 + i * 179, 4, 171, 182, "#f6f1e6", 12) + emo(92 + i * 179, 92, q, 66) + tx(92 + i * 179, 134, a, { s: 18.5 }) + tx(92 + i * 179, 162, b, { s: 17, v: 500 })).join(""), "Fem måter å telle mat og drikke på: a cup of tea, a glass of milk, a slice of bread, a bowl of soup, a bar of chocolate.", 800);
  return ut([
{ navn: "Casting", f: aapning(), laer: ["Fortelle hvem folk er, hvordan de ser ut og hvordan de er", "Fortelle hva du gjør på fritida, med <play>, <go> og <do>", "Bruke klokka, ukedagene og datoene uten å møte opp på feil dag", "Snakke om skolen, og velge riktig mellom <teach> og <learn>, <borrow> og <lend>", "Bestille mat på en høflig måte, og lese en oppskrift"], inn: [
  "I denne boka følger du et filmlag fra første dag til premieren. Å lage film og å lære språk likner på hverandre. Ingen får det til på første forsøk. Når noe går galt på et filmopptak, roper regissøren <Cut!> Så sier hun <Take two!>, og alle prøver en gang til. Ingen blir sure. Det er slik film lages.\n\nDet er slik du skal lære engelsk også.",
  { regel: "Når du ser <Cut!> i en rød ramme i denne boka, står det en feil som veldig mange nordmenn gjør. Under står <Take two>: slik blir det riktig, og hvorfor.\n\nUttalen står mellom skråstreker, med norske bokstaver. STORE bokstaver har trykk: <Wednesday> /WENZ-dei/. Skriv den aldri slik!", navn: "Slik leser du boka" },
  "### Skjellvika\n\nSkjellvika er et lite sted ved en fjord langt mot nord. Det finnes bare i denne boka. Der er det en butikk, en skole, en campingplass og ei brygge. Det skjer ikke så mye der i april.\n\nMen denne mandagen kommer det en gul bil.",
  Les("The yellow van", "Fortellingen om *The Thing in the Fjord*, del 1. Mandag 12. april.", `It is Monday morning, and it is very quiet in Skjellvika. Ebbe is alone at the campsite. His dads are in the garage. Ebbe has an easy job: he sits behind the desk and waits for guests. In April there are no guests.

    Then a yellow van stops outside. There is something big and green on the roof. It has teeth.

    A small woman with red glasses opens the door. She is wearing a yellow raincoat, and she talks very fast.

    “Hello, love! I'm Dot. We're from Wobbly Pictures, and we're here to make a film. Are you the boss?”

    Ebbe understands every word. But when he opens his mouth, nothing comes out. So he nods.

    “Brilliant!” says Dot. “A young boss. I like that. Can you swim?”

    Ebbe nods.

    “And do you like monsters?”

    Ebbe nods again. It is the easiest thing to do.

    “Wonderful! Then you have the job,” says Dot, and she writes something in a little book.

    Ebbe looks out of the window. The old rowing boat, Dolly, is down by the pier. That's strange. Dolly is full of water. But it isn't raining, and it wasn't raining yesterday.`, "campsite = campingplass; desk = skranke, pult; guest = gjest; roof = tak; love = her: vennen (sies til hvem som helst i Nord-England); nod = nikke; brilliant = strålende; rowing boat = robåt; pier = brygge"),
  Spm(["Hva har Ebbe sagt ja til?", "Han har sagt at han er sjefen, at han kan svømme, at han liker monstre, og ja til en jobb han ikke vet hva er."], ["Hvorfor nikker han?", "Han forstår alt, men tør ikke å snakke. Å nikke er det letteste."], ["Noe er rart med båten. Hva?", "Den er full av vann, enda det ikke har regnet."]),
  "Legg båten på minnet. Du kommer til å høre mer om den."
], del: [
  { navn: "Hvem er du?", ferd: ["e5-venner"], km: "KM13357 KM13370 KM13358", inn: [
    "Dette skrev Dot i den lille boka si:",
    { f: ark("Dot's notebook", ["Ebbe. The boss. Ten years old?", "He has short, blond hair and blue eyes.", "He is wearing a grey hoodie.", "He is very quiet. He isn't shy. He is just thinking!", "He LOVES monsters."], { bunn: "#fff9e6", f: "#8a6a1c" }) },
    "Mye er riktig, og noe er helt feil. Men setningene er det ingenting å si på. Hun bruker tre slags setninger, og du trenger alle tre når du skal fortelle om noen.",
    { tab: [["Hva du forteller", "Verb", "Eksempel"], ["Hvem og hvordan noen **er**: alder, humør, personlighet, høyde", "<am, is, are>", "<She is eleven. She is kind. She is tall.>"], ["Hår, øyne og det man **har**", "<have, has>", "<He has curly hair. I have brown eyes.>"], ["Klærne noen har **på seg nå**", "<am, is, are wearing>", "<They are wearing yellow boots.>"]], t: "Tre verb gjør nesten hele jobben." },
    "Med <he>, <she> og <it> heter det <has>. Med <I, you, we> og <they> heter det <have>.",
    { feil: "<I have ten years.> · <I am ten years.>", rett: "<I am ten.> Eller: <I am ten years old.> Alder er noe du **er**, akkurat som på norsk. Sier du <years>, må <old> være med. Sier du bare tallet, er setningen også ferdig.", navn: "Cut!" },
    { feil: "<Her hairs are black.>", rett: "<Her hair is black.> Vi sier «håret» på norsk når vi mener alt sammen, og det gjør engelsk også. <A hair> er ett enkelt hårstrå, for eksempel i suppa.", navn: "Cut!" },
    "### Filmlaget\n\nHer er folkene du skal bli kjent med. Les kortene høyt, og se etter de tre verbene.",
    { f: rollekort([["dot", "Dot", "I'm 67, and I'm from Whitby in England. I'm the director. I'm small and loud.", "I have two bad knees and one good idea."], ["theo", "Theo", "I'm eleven. Dot is my grandmother, and I live with her in Leeds.", "I have curly hair and freckles. I'm a bit forgetful."], ["andre", "Andre", "I'm from Kingston in Jamaica. I record the sound.", "I'm patient. I have very good ears."], ["anjali", "Anjali", "I'm from Chennai in India. The camera is mine. Don't touch it!", "I have long, black hair and cold fingers."], ["tama", "Tama", "I'm from Wellington in New Zealand. I make costumes and monsters.", "I'm calm. My monsters aren't."], ["maeve", "Maeve", "I'm from Galway in Ireland. I'm the cook.", "I have red hair and a loud laugh. Are you hungry?"], ["amara", "Amara", "I'm twelve, and I'm from Birmingham. I'm the star of the film.", "I'm brave, but I'm scared of seagulls."], ["ebbe", "Ebbe", "…"]]) },
    { tenk: "Kortet til Ebbe er tomt. Skriv det for ham. Bruk <is> eller <am> to ganger og <have> én gang.", linjer: 3, svar: "For eksempel: <I'm ten. I live at the campsite with my two dads. I'm quiet, but I have a lot of thoughts.>" },
    "### Familie og venner\n\nTheo bor hos bestemoren sin. Ebbe har to pappaer. Yasmin i klassen hans bor med mamma og to småbrødre, og Elle bor med mamma og bestemor. Det finnes engelske ord for alle slags familier.",
    { tab: [["Engelsk", "Norsk", "Engelsk", "Norsk"], ["<parents>", "foreldre", "<grandparents>", "besteforeldre"], ["<mother, mum>", "mor, mamma", "<grandmother, grandma>", "bestemor"], ["<father, dad>", "far, pappa", "<grandfather, grandad>", "bestefar"], ["<brother, sister>", "bror, søster", "<cousin>", "fetter **og** kusine"], ["<twins>", "tvillinger", "<aunt, uncle>", "tante, onkel"], ["<stepmum, stepdad>", "stemor, stefar", "<niece, nephew>", "niese, nevø"], ["<foster parents>", "fosterforeldre", "<only child>", "enebarn"], ["<best friend>", "bestevenn", "<neighbour>", "nabo"]], t: "Skal du si «fetter» og «kusine» hver for seg, må du legge til noe: <my cousin Jakob>. Da skjønner folk hvem det er." },
    "Vet du ikke om en person er en han eller en hun, kan du bruke <they>: <Someone is at the door. What do they want?> Noen foretrekker også selv å bli kalt <they>. Da gjør du det.",
    "### Ord for hvordan folk er\n\nNoen norske ord må du tenke deg om med. «Snill» er <kind> eller <nice>. «Flink» har ikke noe ord som passer overalt: <She is good at maths> (flink i matte), <He is clever> (smart). Og er noen «flau», heter det <embarrassed>, et ord med to r-er og to s-er.",
    { rad: [["kind", "kind", "snill", "smil"], ["shy", "shy", "sjenert", "rolig"], ["funny", "funny", "morsom", "ler"], ["surprised", "surprised", "overrasket", "o"]].map(([, a, b, m], i) => ({ f: kortbilde(["maeve", "ebbe", "yasmin", "theo"][i], { munn: m, oye: m === "o" ? "stor" : "aapen", se: i === 1 ? -4 : 0 }, 150), t: `**<${a}>** ${b}` })) },
    { tab: [["Ord", "Motsatt"], ["<kind> (snill)", "<mean> (slem)"], ["<brave> (modig)", "<scared> (redd)"], ["<patient> (tålmodig) /PEI-sjent/", "<impatient> (utålmodig)"], ["<honest> (ærlig) /ÅN-est/", "<dishonest> (uærlig)"], ["<hard-working> (arbeidsom)", "<lazy> (lat)"], ["<cheerful> (blid)", "<grumpy> (gretten)"], ["<quiet> (stille) /KWAI-et/", "<loud> (høylytt)"]], t: "Setter du <un->, <im-> eller <dis-> foran, får du ofte det motsatte." },
    { eks: "Beskriv Yasmin så godt at en som aldri har sett henne, kan finne henne på brygga.", f: figurliten("yasmin"), los: ["Start med *hvem*: <Yasmin is my classmate. She is eleven.>", "Så det alle ser først: <She has long, dark hair, and she is wearing an orange jumper.>", "Så noe bare hun har: <She has pink headphones around her neck.> Det er denne setningen som gjør at folk finner henne.", "Til slutt hvordan hun er, med et *bevis*: <She is funny. She tells jokes all day.> Et bevis er bedre enn tre ord på rad."] },
    { visste: "Engelsk har **én** regel for rekkefølgen på adjektiver som nesten alle følger uten å vite det: størrelse før farge. Det heter <a big green monster>, aldri <a green big monster>. Prøv på norsk: «et grønt stort monster». Det skurrer der også!", navn: "Behind the scenes" },
    { snakk: "**Who is it?** Den ene tenker på en person dere begge kjenner, eller en på kortene. Den andre spør, og svaret kan bare være <Yes> eller <No>.\n\n- <Is it a child?>\n- <Is she wearing glasses?>\n- <Does he have long hair?>\n- <Is this person funny?>\n\nHvor få spørsmål klarer dere dere med?", navn: "To og to" },
    "### Et brev til klassen\n\nDot er ikke av dem som venter. Allerede samme dag får læreren til femte klasse en e-post.",
    { f: epost({ fra: "Dot, Wobbly Pictures", til: "Class 5, Skjellvika School", emne: "WE NEED YOU!", dato: "Monday 12 April", tekst: `Dear Class 5,

      My name is Dot, and I make films. We are at the campsite for two weeks. Our film is called “The Thing in the Fjord”. It is about a girl called Captain Nell and a very big monster called Morris.

      I need three people from your class. I am looking for:
      1. One quiet person who can swim. (I think I have him already.)
      2. One person who can speak English AND Norwegian.
      3. One person who sees things that other people don't see.

      You don't have to be perfect. Nobody in this film is perfect, and the monster has a hole in his bottom.

      Please write to me and tell me about yourself. Who are you? What are you like?

      Best wishes,
      Dot

      PS: Does anyone know why there is so much water in the rowing boat?` }) },
    Spm(["Hvem tror du Dot mener med nummer 1?", "Ebbe. Han nikket da hun spurte om han kunne svømme."], ["Hva betyr <What are you like?>", "Hvordan er du? (Ikke «Hva liker du?», som heter <What do you like?>)"], ["Hva spør hun om til slutt?", "Om noen vet hvorfor det er så mye vann i robåten."])
  ], oppg: [
    Par(1, "Finn det motsatte.", [["<kind>", "<mean>"], ["<brave>", "<scared>"], ["<quiet>", "<loud>"], ["<lazy>", "<hard-working>"], ["<cheerful>", "<grumpy>"]]),
    O(2, "Skriv <is>, <has> eller <is wearing>.\n\na) Dot ______ 67 years old. b) She ______ short, white hair. c) She ______ a yellow raincoat. d) She ______ very small. e) She ______ two bad knees.", "a) <is> b) <has> c) <is wearing> d) <is> e) <has>"),
    O(3, "Alle setningene har én feil. Skriv dem riktig.\n\na) <Theo has eleven years.> b) <He have curly hair.> c) <Her hairs are long.> d) <She has a red small hat.>", "a) <Theo is eleven (years old).> b) <He has curly hair.> c) <Her hair is long.> d) <She has a small red hat.>", { linjer: 4 }),
    W(4, "Svar på e-posten fra Dot. Fortell hvem du er, hvordan du er, og hvilken av de tre jobbene du passer til. Gi et bevis! Skriv minst 40 ord i skriveboka di.", 0, "<Dear Dot, My name is Elle, and I'm eleven. I live in the red house by the pier with my mum and my grandmother. I'm a bit shy, but I'm very patient. I think I'm person number three. Yesterday I saw an eagle, and nobody else saw it. Best wishes, Elle>"),
    O(5, "Hva er forskjellen på disse to spørsmålene? Svar på begge med en hel setning.\n\na) <What do you like?> b) <What are you like?>", "a) Hva liker du? For eksempel: <I like football and cheese.> b) Hvordan er du? For eksempel: <I'm cheerful and a bit impatient.>", { linjer: 3 }),
    O(5, "Dot skriver: <He isn't shy. He is just thinking!> Hva tror du Ebbe selv ville ha skrevet? Skriv to setninger på engelsk med <I'm>.", "For eksempel: <I'm shy when I speak English. I'm not the boss!>", { linjer: 3 })
  ] },

  { navn: "Audition", ferd: ["e5-fritid"], km: "KM13357 KM13358 KM13368", inn: [
    "Yasmin har spilt på nett med folk fra hele verden siden hun var åtte. Hun snakker engelsk så fort at det nesten ryker. Mandag etter skoletid står hun foran Dot. Hun vil ha jobben som tolk.",
    ...pratDel([["dot", "So, Yasmin! What do you do in your spare time?"], ["yasmin", "I play football, I play karate, I go chess, and I do swimming!"], ["dot", "Goodness! You go chess? Where to?"], ["yasmin", "What?"], ["dot", "Never mind, love. You are fast, you are funny, and you are not afraid of mistakes. You're hired!", "Bry deg ikke om det, vennen. … Du er ansatt!"]], 5),
    "Yasmin fikk jobben. Dot forsto alt sammen. Men tre av de fire svarene hadde feil verb. På norsk kan vi *spille*, *drive med* eller bare si at vi *går* på noe. Engelsk bruker tre små verb, og det er et system i dem.",
    { f: treverb() },
    { regel: "**<play>** + ballspill, andre spill og instrumenter: <play tennis, play chess, play the drums>\n\n**<go>** + aktiviteter på <-ing>: <go swimming, go skiing, go climbing>\n\n**<do>** + kampsport, turn, friidrett og dans som fag: <do karate, do gymnastics, do athletics, do ballet>", navn: "Husk" },
    { eks: "Hvilket verb: ____ skating? ____ volleyball? ____ judo?", los: ["<Skating> slutter på <-ing>. Da er det <go>: <We go skating.>", "<Volleyball> er et ballspill: <We play volleyball.>", "<Judo> er en kampsport, og ordet slutter ikke på <-ing>. Da er det <do>: <We do judo.>"] },
    "Legg merke til det lille ordet <the>. Instrumenter har det som regel med: <I play **the** guitar.> Idretter har det ikke: <I play football.>",
    { feil: "<I'm good in football.> · <It is funny to play chess.>", rett: "<I'm good **at** football.> · <It is **fun** to play chess.> Noe som er gøy å gjøre, er <fun>. <Funny> betyr at du må le av det: <a funny joke>. Med mindre sjakkbrikkene dine forteller vitser, er sjakk <fun>.", navn: "Cut!" },
    "### Liker, elsker, hater\n\nEtter <like, love, hate> og <enjoy> kan du bruke verbet med <-ing>: <I like reading. She loves dancing. I hate losing!> Da får du sagt mye med få ord.\n\nOg skal du fortelle hvor ofte, setter du det til slutt: <every day> (hver dag), <once a week> (en gang i uka), <twice a week> (to ganger i uka), <at the weekend> (i helga).",
    { tab: [["Ord fra sporten", "Norsk", "Eksempel"], ["<match>", "kamp", "<The match starts at six.>"], ["<win>", "vinne", "<We usually win.>"], ["<beat>", "slå", "<They always beat us.>"], ["<lose> /luz/", "tape", "<I don't like losing.>"], ["<draw>", "uavgjort", "<It's a draw: two all!>"], ["<score a goal>", "score mål", "<She scores a goal in every match.>"], ["<practice>", "trening", "<We have practice on Mondays.>"], ["<team, coach>", "lag, trener", "<Our coach is strict but fair.>"], ["<referee>", "dommer", "<The referee is always right. Almost.>"]], t: "Du kan <win a match>, men du kan ikke <win a team>. Et lag må du <beat>." },
    "Yasmins lærer skrev et brev om henne også. Ikke et ord om verbene. Bare dette: <Yasmin never gives up.> Det teller mer.",
    Les("Three auditions", "Dot skriver ned hva tre andre barn sier.", `**Jonas, 9:** I play the recorder. I practise every day. My family asks me to practise outside. I can play one song, and it's “Happy Birthday”. When is your birthday?

      **Ibrahim, 11:** I go climbing twice a week with my uncle. I'm not very strong, but I'm good at finding the right way. That's the secret of climbing. You look first, and then you move.

      **Elle, 11:** I don't do sports. I like watching birds. You sit very still, and you wait. Yesterday I was on the beach at low tide. The sand was full of empty shells. Hundreds of them! I would like to know who eats so many.`, "recorder = blokkfløyte; practise = øve; secret = hemmelighet; still = rolig, stille; beach = strand; low tide = fjære sjø (når vannet er lavest); empty = tom; shell = skjell"),
    Spm(["Dot trengte en person som ser det andre ikke ser. Hvem får jobben, tror du? Finn beviset.", "Elle. Hun sitter stille og ser på fugler, og hun har lagt merke til alle de tomme skjellene."], ["Hvorfor må Jonas øve ute?", "Det står ikke rett ut, men familien er nok lei av lyden."], ["Hva er hemmeligheten med å klatre, ifølge Ibrahim?", "Å se først og bevege seg etterpå."]),
    { snakk: "**One minute!** Snakk i ett minutt om det du liker å gjøre. Den andre tar tiden og teller hvor mange ganger du stopper lenger enn tre sekunder. Så prøver du en gang til. <Take two!>\n\nDisse setningene hjelper deg i gang:\n\n- <In my spare time I …>\n- <I'm (not very) good at …>\n- <My favourite … is … because …>\n- <I do it … a week with …>\n- <What about you?>", navn: "Screen test" }
  ], oppg: [
    Sorter(1, "Hvilket verb hører sammen med hva?", { "<play>": ["<basketball>", "<the violin>", "<cards>"], "<go>": ["<fishing>", "<running>", "<skiing>"], "<do>": ["<judo>", "<gymnastics>"] }),
    O(2, "<Fun> eller <funny>?\n\na) Swimming is ______. b) This joke is very ______. c) The party was great ______. d) My uncle is ______. He makes me laugh.", "a) <fun> b) <funny> c) <fun> d) <funny>"),
    O(3, "Hjelp Yasmin. Skriv svaret hennes riktig: <I play football, I play karate, I go chess, and I do swimming!>", "<I play football, I do karate, I play chess, and I go swimming!>", { linjer: 2 }),
    O(4, "<Win>, <beat> eller <lose>? Sett inn riktig ord.\n\na) We always ______ the match against Class 6. b) We ______ Class 6 every time. c) Then they ______, and they are grumpy for a week.", "a) <win> b) <beat> c) <lose>"),
    W(4, "Intervju en du kjenner om det hen gjør på fritida. Skriv svarene som fire engelske setninger i skriveboka. Husk <-s> på verbet: <He goes …, She plays …>", 0, "<My neighbour goes swimming twice a week. She plays the accordion. She is very good at chess, and she always beats me. She hates losing.>"),
    W(5, "Finn på en ny sport for monstre. Skriv 5–6 setninger i skriveboka: Hva heter den? Hvor mange er på laget? Hvordan vinner man? Hva har man ikke lov til?", 0, "<Mudball is a sport for monsters. There are four monsters on each team, and they play in a swamp. You score a goal when you hit the frog with the ball. The frog is the referee. You can't eat the ball, and you can't eat the referee.>")
  ] },

  { navn: "Møt opp på riktig dag", ferd: ["e5-tid"], km: "KM13357 KM13361", inn: [
    "På et filmopptak får alle et ark som heter <call sheet>. Der står det når og hvor de skal møte. Kommer én person for sent, må alle de andre vente. Mandag kveld får Yasmin sitt første ark. Så fint det er!",
    { f: ark("CALL SHEET: Thursday 15 April", [["7.15 am", "Breakfast in the food van", "everybody"], ["7.45 am", "Monster suit on", "Tama, Ebbe, Yasmin"], ["8.30 am", "Scene 4: Nell sees the Thing", "Amara, Morris"], ["10.40 am", "Tea break", "everybody"], ["11.00 am", "Scene 5: Nell runs away", "Amara"], ["12.30 pm", "Lunch", "everybody"], ["1.45 pm", "Sound test on the pier", "Andre, Elle"], ["4.00 pm", "Finish", ""]], { under: "Bring warm clothes! Sunrise at ten past five." }) },
    "Klokka er sju tirsdag morgen, og Yasmin er på plass ved matvogna. Hun er helt alene.\n\nHvorfor? Hun leste <Thursday> og tenkte på **tirsdag**. Men <Thursday> er **torsdag**. Yasmin er to dager for tidlig ute.",
    { feil: "<Thursday> = tirsdag", rett: "<**Tue**sday> /TJUZ-dei/ = tirsdag. <**Thu**rsday> /THØZ-dei/ = torsdag. Husk: <Th> hører til *Thor*. Torsdag er tordenguden Tors dag på begge språk.", navn: "Cut!" },
    { visste: "Ukedagene på engelsk og norsk har de samme gamle gudene inni seg: <Tuesday> er dagen til Ty (på gammelengelsk Tiw), <Wednesday> er Odins dag (Woden), <Thursday> er Tors dag, og <Friday> er oppkalt etter Frigg. <Sunday> og <Monday> er sola og månen. Bare lørdag er forskjellig: <Saturday> er etter den romerske guden Saturn, mens lørdag kommer av «laugardagr», vaskedagen.", navn: "Behind the scenes" },
    "### Klokka på engelsk\n\nEn engelsk klokke er enklere enn en norsk. Den har bare to retninger: **etter** hel time heter <past>, og **på** neste time heter <to>. Skillet går ved halv.",
    { f: klokkefig(), t: "Høyre side er <past>, venstre side er <to>. Finn minuttviseren først." },
    { eks: "Hva heter 10.40 på engelsk? På norsk sier vi «ti over halv elleve».", los: ["Minuttviseren står på 8. Det er venstre side av klokka, så vi skal bruke <to>.", "Hvor lenge er det til neste hele time? 20 minutter. <Twenty to …>", "Neste time er 11: <It's twenty to eleven.> «Ti over halv» finnes ikke på engelsk. Når viseren har passert halv, teller du ned til neste time."] },
    { tab: [["Klokka", "Norsk", "Engelsk"], ["8.00", "åtte", "<eight o'clock>"], ["8.05", "fem over åtte", "<five past eight>"], ["8.15", "kvart over åtte", "<quarter past eight>"], ["8.20", "ti på halv ni", "<twenty past eight>"], ["8.30", "halv ni", "<half past eight>"], ["8.35", "fem over halv ni", "<twenty-five to nine>"], ["8.45", "kvart på ni", "<quarter to nine>"], ["8.55", "fem på ni", "<five to nine>"]], t: "Se nøye på 8.20, 8.30 og 8.35. Det er der nordmenn bommer." },
    "Du kan også bare lese tallene: <eight thirty-five>. Det er alltid riktig, og alle forstår det.\n\nPå arket til Dot står det <am> og <pm>. De engelsktalende landene bruker ofte ikke 24-timersklokke. Da må de si hvilken halvdel av døgnet de mener: **<am>** er fra midnatt til klokka tolv på dagen, og **<pm>** er fra tolv på dagen til midnatt. 7 <am> er om morgenen. 7 <pm> er 19.00.",
    { tenk: "På flyplassen står det: <Your plane leaves at 12.30 am.> Du skal reise 1. mai. Når må du dra hjemmefra: på formiddagen 1. mai eller kvelden før?", svar: "Kvelden før, 30. april. 12.30 <am> er en halvtime over midnatt, altså 00.30." },
    "### Datoer\n\nDatoer bruker **ordenstall**, altså tall som sier hvilken plass noe har. De fleste får <-th>. Tre er helt egne, og noen få staves litt annerledes.",
    { tab: [["Egne ord", "Litt annen skrivemåte", "Resten er rett fram"], ["1st <first>", "5th <fifth>", "4th <fourth>"], ["2nd <second>", "8th <eighth>", "10th <tenth>"], ["3rd <third>", "9th <ninth>", "11th <eleventh>"], ["21st <twenty-first>", "12th <twelfth>", "19th <nineteenth>"], ["22nd <twenty-second>", "20th <twentieth>", "26th <twenty-sixth>"], ["31st <thirty-first>", "30th <thirtieth>", "29th <twenty-ninth>"]], t: "De to siste bokstavene i ordet er de samme som står bak tallet: <first> 1st, <second> 2nd, <third> 3rd, <fourth> 4th." },
    "Du **skriver** <17 May> eller <17th May>, men du **sier** <the seventeenth of May>. De små ordene <the> og <of> høres, selv om de ikke står der.\n\nMånedene er nesten like på norsk og engelsk, men de har alltid **stor bokstav**. Det har ukedagene også.\n\n### 5/4 kan være to forskjellige dager\n\nEn brite skriver dagen først, som oss: 5/4 er 5. april. En amerikaner skriver måneden først: 5/4 er 4. mai! Skriver du måneden med bokstaver, kan ingen misforstå.",
    { snakk: "**Fire bursdager.** Spør fire personer: <When is your birthday?> De svarer <It's on the … of …>. Skriv ned datoene, og sett dem i rekkefølge gjennom året. Hvem har bursdag nærmest <28 December>? Den dagen i 1895 viste brødrene Lumière levende bilder på et lerret for folk som hadde kjøpt billett, i Paris. Mange regner det som kinoens bursdag.", navn: "Spør deg fram" }
  ], oppg: [
    O(1, "Skriv den norske dagen.\n\na) <Tuesday> b) <Thursday> c) <Saturday> d) <Wednesday>", "a) tirsdag b) torsdag c) lørdag d) onsdag"),
    O(2, "Bruk arket til Dot (<call sheet>). Svar på engelsk med hele ord.\n\na) <What time is breakfast?> b) <What time is the tea break?> c) <What time is lunch?> d) <What time is the sound test?>", "a) <(It's at) quarter past seven.> b) <(It's at) twenty to eleven.> c) <(It's at) half past twelve.> d) <(It's at) quarter to two.>", { linjer: 4 }),
    O(3, "Skriv slik du sier det.\n\na) 1st April b) 3rd March c) 12th August d) 22nd November e) 31st December", "a) <the first of April> b) <the third of March> c) <the twelfth of August> d) <the twenty-second of November> e) <the thirty-first of December>", { linjer: 5 }),
    O(3, "Norsk til engelsk:\n\na) halv sju b) ti på halv åtte c) fem over halv ett d) kvart på fire", "a) <half past six> b) <twenty past seven> c) <twenty-five to one> d) <quarter to four>", { linjer: 4 }),
    W(4, "Lag et <call sheet> for deg selv i morgen: minst seks tider, med <am> og <pm>. Skriv det i skriveboka. Fortell om dagen til en annen uten å vise arket. Klarer den andre å tegne klokkene?", 0, "<7.00 am Wake up · 7.20 am Breakfast · 8.30 am School · 2.15 pm Finish school · 4.45 pm Football practice · 9.00 pm Bed>"),
    O(5, "Et filmlag i London, ett i New York og ett i Skjellvika skal ringe hverandre samtidig. Klokka i New York er fem timer etter London. Klokka i Skjellvika er én time foran London.\n\na) Det er <quarter past four pm> i Skjellvika. Hva er klokka i de to andre byene? Svar på engelsk. b) New York vil ringe når det er <half past five pm> hos dem. Hvorfor sier Ebbe nei?", "a) London: <quarter past three pm>. New York: <quarter past ten am>. b) Da er klokka <half past eleven pm> i Skjellvika (23.30), og han sover.", { linjer: 4 })
  ] },

  { navn: "To skoler", ferd: ["e5-skole"], km: "KM13357 KM13368 KM13369", inn: [
    "Onsdag er det for mye vind til å øve på brygga. Dot sender Theo på skolen. «Han må jo lære noe», sier hun. Læreren ber ham fortelle om skolen sin hjemme i England.",
    Les("Two schools", "Av Theo, 11 år.", `In Leeds I'm in Year 6. That's the last year of primary school. In September I start at secondary school, and I'm a bit nervous about that.

      We wear a school uniform: grey trousers or a skirt, a white shirt and a green jumper. My jumper is always dirty. School starts at ten to nine and finishes at quarter past three. I have a packed lunch, but some of my friends eat in the canteen.

      My favourite subject is science. I don't like handwriting. Our teacher's name is Mr Hussain. We call him “sir”.

      Here in Skjellvika you call your teacher Tom. Just Tom! And you wear socks in the classroom. In Leeds, nobody sees my socks. Today one of my socks has a big hole in it, and now everybody knows.

      The best thing here is break time. You go outside in ALL kinds of weather. At my school we stay inside when it rains. And it rains a lot in Leeds.`, "primary school = barneskole; secondary school = skolen fra 11 til 16 år; trousers = bukser; skirt = skjørt; jumper = genser; packed lunch = matpakke; canteen = kantine; subject = fag; break time = friminutt; socks = sokker"),
    Spm(["Nevn tre ting som er annerledes på skolen til Theo.", "For eksempel: skoleuniform, de sier <sir> til læreren, de er inne når det regner."], ["Hvorfor vet alle om sokken?", "Fordi elevene i Skjellvika går i sokker i klasserommet, og sokken hans har hull."], ["Hvilket trinn går du på hvis du går i <Year 6> i England? Du er 10–11 år.", "Det svarer til 5. trinn i Norge når det gjelder alder. Barn i England begynner på skolen tidligere."]),
    { visste: "I England begynner barna på skolen når de er fire, og de fyller fem i løpet av året. Det første året heter <Reception>, så kommer <Year 1>. Derfor er tallet ett høyere enn hos oss. I Skottland teller de fra <Primary 1> til <Primary 7>, og i USA heter det <first grade, second grade> og så videre.", navn: "Behind the scenes" },
    { tab: [["Fag", "Uttale", "Norsk"], ["<maths>", "/mæths/", "matte"], ["<science>", "/SAI-ens/", "naturfag"], ["<history>", "/HIS-tri/", "historie"], ["<geography>", "/dji-ÅGG-re-fi/", "geografi"], ["<art>", "/aat/", "kunst og håndverk"], ["<PE>", "/pi i/", "gym, kroppsøving"], ["<RE>", "/ar i/", "krle"], ["<music>", "/MJU-zik/", "musikk"]], t: "<PE> er kort for <Physical Education>, og <RE> for <Religious Education>. Språkfag har alltid stor bokstav: <English, Norwegian, Sami>." },
    "### Hvem gir, og hvem får?\n\nPå norsk **lærer** du, og læreren **lærer** deg. Samme ord! På engelsk må du velge. Det samme gjelder når noe skal **lånes**. Tenk på pilene: Går det *til* deg eller *fra* deg?",
    { f: laanpiler(), t: "<Learn> og <borrow>: noe kommer til deg. <Teach> og <lend>: noe går fra deg til en annen." },
    { eks: "Du har glemt viskelæret. Hva sier du, og hva svarer den andre?", los: ["Viskelæret skal *til* deg. Da er ordet <borrow>: <Can I borrow your rubber, please?>", "For den andre går det *fra* seg. Da er ordet <lend>: <Sure, I can lend you my rubber.>", "Vil du unngå hele problemet? Si <Can I use your rubber, please?> Det er like høflig."] },
    { feil: "<Can you learn me to swim?> · <Can you borrow me a pencil?>", rett: "<Can you teach me to swim?> · <Can you lend me a pencil?> Den andre skal *gi* deg noe. Da er det <teach> og <lend>.", navn: "Cut!" },
    "### Småord som må sitte\n\nEngelsk har faste uttrykk om skolen. De blir ofte feil når man oversetter ord for ord.",
    { tab: [["Norsk", "Engelsk", "Pass på"], ["gå på skolen", "<go to school>", "ikke <the>, ikke <at>"], ["være på skolen", "<be at school>", "ikke <on>"], ["gjøre lekser", "<do homework>", "ikke <make>, og aldri <homeworks>"], ["ha gym", "<have PE>", ""], ["ta en prøve", "<take a test>", ""], ["gå i femte klasse", "<be in Year 6> / <be in fifth grade>", "ikke <go in>"], ["komme for sent", "<be late>", "<Sorry I'm late!>"]] },
    "### Rubber eller eraser?\n\nEngelsk er ikke helt likt overalt. I Storbritannia og USA har de forskjellige ord for noen ting, og de staver noen ord ulikt. Begge deler er riktig. Men blander du dem i samme tekst, ser det rotete ut. **I denne boka skriver vi britisk engelsk.**",
    { tab: [["", "Storbritannia", "USA"], ["viskelær", "<rubber>", "<eraser>"], ["høst", "<autumn>", "<fall>"], ["ferie", "<holiday>", "<vacation>"], ["fotball", "<football>", "<soccer>"], ["film", "<film>", "<movie>"], ["mamma", "<mum>", "<mom>"], ["farge", "<colour>", "<color>"], ["favoritt", "<favourite>", "<favorite>"], ["kino, senter", "<cinema, centre>", "<movie theater, center>"]], t: "Mønster: britisk <-our> blir amerikansk <-or>, og <-re> blir <-er>." },
    { snakk: "**Bytt plass med Theo.** Den ene er Theo og svarer ut fra teksten. Den andre spør.\n\n- <What year are you in?>\n- <What is your favourite subject?>\n- <Do you wear a uniform? What does it look like?>\n- <What time does school start?>\n\nEtterpå bytter dere. Nå svarer den andre om sin egen skole.", navn: "To og to" },
    { visste: "Står du fast i en engelsktime, har du lov til å si det på engelsk: <Sorry, I don't get it.> (Jeg skjønner det ikke.) · <What are we supposed to do?> (Hva skal vi gjøre?) · <How do you spell that?> · <Whose turn is it?> (Hvem sin tur er det?) · <Is this right?>", navn: "Fem setninger som redder timen" }
  ], oppg: [
    O(1, "Hva heter faget på engelsk?\n\na) matte b) naturfag c) gym d) kunst og håndverk e) norsk", "a) <maths> b) <science> c) <PE> d) <art> e) <Norwegian> (med stor N)"),
    O(2, "Skriv <teach> eller <learn>, <borrow> eller <lend>.\n\na) Can you ______ me your ruler? b) I want to ______ to play the drums. c) Can I ______ your book? d) My aunt can ______ you to skate.", "a) <lend> b) <learn> c) <borrow> d) <teach>"),
    O(3, "Britisk eller amerikansk? Skriv den andre varianten.\n\na) <movie> b) <autumn> c) <colour> d) <eraser> e) <mom> f) <football>", "a) <film> b) <fall> c) <color> d) <rubber> e) <mum> f) <soccer>"),
    W(3, "Oversett til engelsk.\n\na) Jeg gjør lekser på skolen. b) Kan jeg låne saksa di? c) Unnskyld at jeg er sen!", 3, "", { svar: "a) <I do (my) homework at school.> b) <Can I borrow your scissors(, please)?> c) <Sorry I'm late!>" }),
    W(4, "Skriv <My school> i skriveboka: 6–8 setninger om skolen din til Theo. Ta med når den begynner, et fag du liker, og én ting som ville overraske ham.", 0, "<My school is small and red. It starts at half past eight. I'm in fifth grade, and there are eighteen pupils in my class. My favourite subject is art. We go outside every break, even when it's snowing. On Fridays we cook lunch on a fire in the forest.>"),
    O(5, "En elev skriver: <My favorite subject is art. I like the colour red.> Hva er rart her? Rett det på to måter.", "Blander amerikansk (<favorite>) og britisk (<colour>). Britisk: <My favourite subject is art. I like the colour red.> Amerikansk: <My favorite subject is art. I like the color red.>", { linjer: 3 })
  ] },

  { navn: "Matvogna til Maeve", ferd: ["e5-mat"], km: "KM13357 KM13358 KM13362 KM13369", inn: [
    "Et filmlag går på mat. Maeve har kjøkkenet sitt i en vogn på campingplassen, og kvart over sju hver morgen lukter det bacon helt ned til brygga. På døra henger menyen:",
    { f: ark("MAEVE'S FOOD VAN", ["**Breakfast** (7.15–8.15)", "Porridge with honey · eggs and bacon · toast and jam · beans on toast", "-", "**Lunch** (12.30–1.15)", "Monster soup with soda bread (it's green, it's only peas!)", "Fish and chips · vegetable curry with rice", "-", "**All day**", "Tea · coffee · hot chocolate · apples · flapjacks", "-", "ALLERGIES? Talk to Maeve. She doesn't bite."], { f: "#2d7f63" }) },
    { tenk: "Er det monster i suppa? Hva er det grønne?", svar: "Nei, det er bare erter (<peas>)." },
    "### Måltidene\n\n<Breakfast> er frokost, <lunch> er lunsj, og <dinner> er middag. Men mange steder i Nord-England og Skottland sier de <tea> om middagen! Spør Dot <Do you want to stay for tea?>, får du kanskje pølser og potetmos. Ordet betyr både drikken og måltidet.",
    { tab: [["Dette sier du i Storbritannia", "Norsk", "Dette sier de i USA"], ["<chips>", "pommes frites", "<fries>"], ["<crisps>", "potetgull", "<chips>"], ["<biscuits>", "kjeks", "<cookies, crackers>"], ["<jelly>", "gelé", "<Jell-O>"], ["<jam>", "syltetøy", "<jam, jelly>"], ["<sweets>", "godteri", "<candy>"], ["<minced meat, mince>", "kjøttdeig", "<ground beef>"]], t: "<Biscuit> finnes i USA også, men der er det et mykt, salt bakverk." },
    { visste: "<Flapjacks> på menyen til Maeve er seige havrekaker med smør og sirup. Ber du om <flapjacks> i USA, får du pannekaker.", navn: "Behind the scenes" },
    "### Å be om noe\n\nDen vanligste feilen på kafé er ikke en grammatikkfeil. <I want soup> er helt riktig engelsk. Men det høres ut som et lite barn som stamper i gulvet. På norsk kan vi være høflige bare med stemmen. Engelsktalende venter på et bestemt ord: <please>. Det er kort, det er gratis, og de bruker det hele tida.",
    { regel: "**Be om noe:** <Can I have the soup, please?> · <I'd like the curry, please.>\n\n**Noen gir deg noe:** <Thank you!> · <Thanks a lot!>\n\n**Du gir noe til noen:** <Here you are.>\n\n**Noen har takket deg:** <You're welcome.> · <No problem.>", navn: "Fire øyeblikk, fire uttrykk" },
    { feil: "Du gir noen en kopp te og sier <Please!>", rett: "Si <Here you are!> «Vær så god» kan ikke oversettes med <please>. <Please> bruker du bare når du *ber* om noe.", navn: "Cut!" },
    ...pratDel([["maeve", "Good morning! What can I get you?", "God morgen! Hva skal det være?"], ["elle", "Good morning. I'd like some porridge, please."], ["maeve", "With honey?"], ["elle", "Yes, please. And can I have a cup of tea?"], ["maeve", "Of course. Anything else?", "Selvfølgelig. Noe mer?"], ["elle", "Is there milk in the flapjacks? My friend is allergic to milk."], ["maeve", "Yes. They have butter in them, so they're not safe. There's milk in the soda bread too. Give your friend an apple!", "Ja. Det er smør i dem, så de er ikke trygge. …"], ["elle", "Thank you. That's very kind."], ["maeve", "You're welcome, pet. Here you are. Mind, it's hot!", "… vennen. … Pass på, den er varm!"]], 5),
    "Elle gjør noe klokt her. Hun spør hva maten *inneholder*. Har du eller en venn allergi, må du kunne disse setningene så godt at du kan si dem i søvne:",
    { tab: [["Engelsk", "Norsk"], ["<I'm allergic to nuts.>", "Jeg er allergisk mot nøtter."], ["<Are there any eggs in this?>", "Er det egg i denne?"], ["<Is it safe for me?>", "Er den trygg for meg?"], ["<I can't eat fish. / I don't eat meat.>", "Jeg tåler ikke fisk. / Jeg spiser ikke kjøtt."], ["<I'm a vegetarian.>", "Jeg er vegetarianer."]], t: "<Allergic> uttales /a-LØ-dsjik/, med trykk i midten." },
    "### Et stykke av, en kopp med\n\nDu kan ikke telle melk og brød på engelsk: ikke <a bread>, ikke <two milks>. Du teller det maten ligger *i*, eller biten du har skåret av.",
    { f: porsjoner() },
    "### Fra Maeves kokebok\n\nBrødet i matvogna har ikke gjær. Det hever av noe annet. Oppskriften er irsk, og den virker. Prøv den sammen med en voksen.",
    Les("Irish soda bread", "Oppskrift. Det blir ett brød.", `You need: 450 g plain flour · 1 teaspoon salt · 1 teaspoon bicarbonate of soda · about 400 ml buttermilk

      1. Turn on the oven: 220 °C.

      2. Put the flour, the salt and the bicarbonate of soda in a big bowl. Mix well.

      3. Pour in most of the buttermilk. Mix with one hand. Stop when the dough is soft. If it is too dry, add a little more buttermilk.

      4. Put the dough on a table with some flour on it. Make it into a round loaf. Don't knead it! Soda bread doesn't like that.

      5. Cut a deep cross in the top. Some people in Ireland say that this lets the fairies out. It also helps the middle to bake.

      6. Bake for 15 minutes. Turn the oven down to 200 °C and bake for about 30 minutes more.

      7. Ask an adult to take it out. Knock on the bottom. Does it sound hollow, like a drum? Then it is ready.`, "plain flour = hvetemel; teaspoon = teskje; bicarbonate of soda = natron; buttermilk = kjernemelk (bruk kulturmelk); pour = helle; dough = deig; loaf = et brød; knead = elte; fairies = feer; knock = banke; hollow = hul"),
    Spm(["Hva får brødet til å heve?", "Natronet (<bicarbonate of soda>) sammen med den sure melka."], ["Hvorfor skjærer man et kors i brødet? Finn to grunner.", "Noen sier at det slipper feene ut, og det hjelper midten å bli stekt."], ["Hvordan vet du at brødet er ferdig?", "Du banker på bunnen, og det høres hult ut."]),
    { visste: "Natron er en base, og sur melk er en syre. Når de møtes, lager de bobler av karbondioksid. Boblene blåser opp deigen. Derfor må brødet rett i ovnen: Venter du, er boblene borte.", navn: "Behind the scenes" },
    { snakk: "**På kafé.** Den ene er Maeve og har menyen. Den andre er kunde. Spill samtalen tre ganger, og bytt roller:\n\n1. En vanlig bestilling med to ting.\n2. Kunden er allergisk mot noe og må spørre.\n3. Alt er utsolgt! Maeve sier <Sorry, we're out of …> til hver bestilling. Hva gjør kunden?", navn: "Rollespill" }
  ], oppg: [
    Par(1, "Hva sier du når …", [["du ber om noe", "<Can I have …, please?>"], ["du gir noe til noen", "<Here you are.>"], ["noen har takket deg", "<You're welcome.>"], ["du får noe", "<Thank you!>"]]),
    O(2, "Skriv det som mangler: <a slice of>, <a glass of>, <a bowl of>, <a cup of>.\n\na) ______ tea b) ______ cold water c) ______ soup d) ______ bread", "a) <a cup of> b) <a glass of> c) <a bowl of> d) <a slice of>"),
    O(3, "Gjør setningene høflige.\n\na) <I want fish and chips.> b) <Give me the salt.> c) <I don't want more.>", "For eksempel: a) <Can I have fish and chips, please?> / <I'd like fish and chips, please.> b) <Can you pass me the salt, please?> c) <No, thank you. I'm full.>", { linjer: 4 }),
    Rekke(3, "Sett oppskriften i riktig rekkefølge. Den handler om smørbrød (<a sandwich>).", ["<First, take two slices of bread.>", "<Then put butter on both slices.>", "<Next, put cheese on one of them and the other slice on top.>", "<Finally, cut the sandwich in two and eat it.>"]),
    W(4, "Skriv oppskriften på noe du kan lage, i skriveboka. Bruk <First, Then, Next, Finally>, og begynn setningene med et verb: <Cut …, Mix …, Put …>", 0, "<Banana pancakes. First, mash two bananas in a bowl. Then add two eggs and mix well. Next, put a little butter in the pan. Make small pancakes and turn them when they are brown. Finally, eat them with jam.>"),
    W(5, "En amerikansk filmstjerne bestiller <chips> hos Maeve. Hva får stjernen, og hva ville hen ha? Skriv samtalen med minst seks replikker i skriveboka. La den ende godt.", 0, "<Star: Can I have some chips, please? Maeve: Here you are! Star: But these are hot! I want chips from a bag. Maeve: Oh, you mean crisps! Star: Do I? Maeve: Yes, you do. In Ireland, chips are hot. Star: They smell good. Can I keep them? Maeve: Of course you can.>")
  ] }
], sam: [
  "Fortell om folk med tre verb: <is> (alder, personlighet), <has> (hår og øyne) og <is wearing> (klær). Du **er** ti år: <I'm ten (years old).>",
  "<Teach> er å lære bort, og <learn> er å lære selv. <Lend> er å låne bort, og <borrow> er å låne av noen.",
  "<Play> + spill, ball og instrument. <Go> + ord på <-ing>. <Do> + kampsport, turn og friidrett.",
  "<Fun> er gøy, <funny> er til å le av. Du er flink <at> noe.",
  "<Past> er over, og <to> er på. Halv ni = <half past eight>. <Tuesday> er tirsdag, <Thursday> er torsdag.",
  "Datoer sies med ordenstall: <the third of May>. Dager og måneder har stor bokstav.",
  "<Please> når du ber, <Thank you> når du får, <Here you are> når du gir, <You're welcome> når noen takker.",
  "Hold deg til britisk **eller** amerikansk engelsk i samme tekst."
], samf: klar(1, ["What are you like? Say three things, and prove one of them.", "What do you do in your spare time?", "What time is it? What day is it? What's the date today?", "You need a rubber. Ask a friend.", "Order soup and bread in a café. Be polite!"]) }
  ]);
});
BOKER["engelsk-5"].verktoy = verktoy;
}
