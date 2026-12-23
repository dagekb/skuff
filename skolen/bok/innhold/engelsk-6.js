/* Engelsk 6: «Room Seven». Et lite gjestehus, Curlew House, i Portnarone på vestkysten av Irland (County Mayo). Stedet finnes bare i boka. Gjester fra hele verden skriver i gjesteboka.
   GÅTEN (ikke røp den før kapittel 6): Ruth Calloway sjekket inn 3. oktober 1986 og skrev «London». Hun dro klokka fem om morgenen 17. oktober, og kolonnen «Checked out» er tom.
   Sporene: nøkkelen til rom 7 mangler (1A), terter og «a holiday at home» mandag 13. oktober (2A), to år gamle Declan som «poster» alt han finner (2A), brevet som kom tilbake med «no such street in London» (3D),
   votten med J.C. (3C), «it's only midnight at home» (4B), elva som frøs (4C), «ride» og «truck» i lappen (5A), toque, washroom, loon, og colour med u (5C), Thanksgiving i oktober og skøyter på Thames (6A).
   Svaret: London i Ontario i Canada, ved elva Thames der. Lappen lå bak det nederste trinnet i trappa, for Declan hadde «postet» den.
   Datoene stemmer med 1986 (3. oktober og 17. oktober var fredager, 13. oktober mandag, og klokka var fem timer mindre i Ontario) og 2026 (fra lørdag 22. august til søndag 20. desember). Årstallet 2026 står i boka, for «førti år siden» trenger det.
   Folk: Aoife Keane (11), Sivert Moe (11, fra Bodø), Nuala Keane (71, farmor til Aoife), Declan Keane (42, faren), Ragnhild Moe (43, biolog), Pat Moran (83, kjørte fiskebilen), Ruth Calloway (24 i 1986, 64 nå), Joel (broren, 9 i 1986), katten Breakfast.
   <engelsk> i tekstene blir {en:engelsk} i ut(). */
{
const V = {};
const verktoy = () => {
  if (V.klar_) return V;
  /* ---------- Farger og former ---------- */
  // Fargene i boka: irsk kyst, kveldslys og ei gammel grønn gjestebok
  const NATT = "#1b2440", SJO = "#3d6f85", SKUM = "#9cc7cf", GRESS = "#6f9a4a", MYR = "#8c7a3e", KREM = "#fbf5e6", LAMPE = "#f6b93b", DOR = "#c23f31", BOK = "#1f5a46", MESSING = "#c4953a", FAG = "#b0245f", MORK = "#1d2433", GRAA = "#6d7787", TRE = "#8f6038", STEIN = "#8d949c", GUL = LAMPE, ROD = DOR;
  const p = (d, f, x = "") => `<path d="${d}" fill="${f}" ${x}/>`, s = (d, f, w = 4, x = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${x}/>`;
  const c = (x, y, r, f, u = "") => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${r}" fill="${f}" ${u}/>`, el = (x, y, a, b, f, u = "") => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${a}" ry="${b}" fill="${f}" ${u}/>`;
  const r = (x, y, b, h, f, rx = 0, u = "") => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${rx}" fill="${f}" ${u}/>`;
  const g = (x, y, k, inni, { speil = false, snu = 0 } = {}) => `<g transform="translate(${rd(x)} ${rd(y)})${snu ? ` rotate(${snu})` : ""} scale(${speil ? -k : k} ${k})">${inni}</g>`;
  const FONT = `font-family="'Schibsted Bok',system-ui,sans-serif"`, MONO = `font-family="ui-monospace,'DejaVu Sans Mono',monospace"`;
  const tx = (x, y, t, { s = 24, f = MORK, a = "middle", v = 700, font = FONT, u = "" } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}" ${font} style="white-space:pre" ${u}>${escT(t)}</text>`;
  let nr = 0; const klipp = (form, inni) => { const id = "e6k" + (++nr); return `<clipPath id="${id}">${form}</clipPath><g clip-path="url(#${id})">${inni}</g>`; };
  const fig = (b, h, inni, alt = "", maks, rx = 14) => F.svg(b, h, klipp(`<rect width="${b}" height="${h}" rx="${rx}"/>`, inni), { alt, maks: maks || b });
  const mork = (f, k = .82) => "#" + [1, 3, 5].map(i => Math.round(parseInt(f.slice(i, i + 2), 16) * k).toString(16).padStart(2, "0")).join("");

  /* ---------- Folk ---------- */
  const FOLK = {
    aoife: { navn: "Aoife", hud: "#f6d3bb", haar: "#33211c", fris: "hale", klaer: "#2f7d6b", bukse: "#3b4256", sko: "#d8a02c", barn: true, fregner: true },
    sivert: { navn: "Sivert", hud: "#efc6a4", haar: "#8f6a3f", fris: "bust", klaer: "#d8622e", hette: true, bukse: "#4a5266", sko: "#e8e3d8", barn: true },
    nuala: { navn: "Nuala", hud: "#f0c9b0", haar: "#e6e2dc", fris: "knute", klaer: "#6a4c7d", knapper: true, bukse: "#474e60", sko: "#5a3b30", briller: "#2c5f56", gammel: true },
    declan: { navn: "Declan", hud: "#f0c3a2", haar: "#6b3f24", fris: "kort", skjegg: true, klaer: "#dfe4e8", forkle: "#37506e", bukse: "#3a3f4e", sko: "#2b2b33" },
    ragnhild: { navn: "Ragnhild", hud: "#efc3a0", haar: "#c79f5f", fris: "hale", klaer: "#4b6b8a", vest: "#7a8b3c", bukse: "#4c4a3e", sko: "#3c3a34" },
    pat: { navn: "Pat", hud: "#e8b596", haar: "#d9d6d0", fris: "sixpence", tyg: "#6b5a43", klaer: "#3f566a", bukse: "#3d3a38", sko: "#2c2623", gammel: true },
    ruth86: { navn: "Ruth, 1986", hud: "#f1c8aa", haar: "#7a4526", fris: "lue", tyg: "#cf3a34", klaer: "#50658c", rundt: "#f2ead8", bukse: "#3a4256", sko: "#7a4a2a" },
    ruth: { navn: "Ruth", hud: "#eec3a6", haar: "#cfc9c0", fris: "lue", tyg: "#cf3a34", klaer: "#3c5a73", rundt: "#f2ead8", bukse: "#3a4256", sko: "#7a4a2a", gammel: true, briller: "#4a3a34" },
    thandi: { navn: "Thandi", hud: "#6e432b", haar: "#17100f", fris: "fletteknute", klaer: "#e0a72e", bukse: "#2c3a4c", sko: "#e8e3d8" },
    kavya: { navn: "Kavya", hud: "#b0774d", haar: "#17100f", fris: "sideflette", klaer: "#c2417c", bukse: "#3b3557", sko: "#e0a72e", barn: true },
    mere: { navn: "Mere", hud: "#a26c47", haar: "#1d1513", fris: "langt", klaer: "#2b3a3a", rundt: "#2f8f7a", bukse: "#2f2f3d", sko: "#5a4636" },
    tessa: { navn: "Tessa", hud: "#bd8860", haar: "#1d1716", fris: "langt", klaer: "#31497a", bukse: "#3b4256", sko: "#e8e3d8" },
    marcus: { navn: "Marcus", hud: "#8a5a3c", haar: "#1c1412", fris: "kort", klaer: "#4f7fa8", krage: true, bukse: "#c9b48c", sko: "#efe9dd", briller: "#2c2c33" },
    laerer: { navn: "Mr Costello", hud: "#e9bd9c", haar: "#4e4038", fris: "kort", klaer: "#7d8b5a", bukse: "#3f3a36", sko: "#40332c" },
    lege: { navn: "Dr Byrne", hud: "#d6a27c", haar: "#2d211e", fris: "bob", klaer: "#eef2f5", krage: true, bukse: "#3c5568", sko: "#e8e3d8" }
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
    knute: [c(0, -52, 13, h), p("M-31 -4C-33 -48 33 -48 31 -4C24 -24 12 -30 0 -30C-12 -30 -24 -24 -31 -4Z", h)],
    // Strikkelue med dusk, og håret under
    lue: [p("M-33 -10C-40 -56 40 -56 33 -10C36 14 42 30 38 52C26 58 20 44 20 24H-20C-20 44 -26 58 -38 52C-42 30 -36 14 -33 -10Z", h), c(0, -62, 11, (q.tyg || ROD)) + p("M-34 -12C-38 -62 38 -62 34 -12Z", (q.tyg || ROD)) + r(-37, -22, 74, 15, mork((q.tyg || ROD), .86), 7) + s("M-26 -21V-9M-14 -21V-9M-2 -21V-9M10 -21V-9M22 -21V-9", (q.tyg || ROD), 2.4)],
    sixpence: [p("M-33 8C-38 -20 -34 -34 -20 -38H20C34 -34 38 -20 33 8L27 -8H-27Z", h), p("M-36 -18C-40 -44 -16 -56 6 -52C30 -50 42 -34 38 -18Z", (q.tyg || ROD)) + p("M-38 -20C-20 -14 20 -14 44 -18C48 -10 40 -8 30 -10C14 -14 -14 -13 -30 -10C-40 -8 -44 -14 -38 -20Z", mork((q.tyg || ROD), .8)) + s("M-20 -46L-10 -20M4 -52L6 -18M24 -46L22 -20", mork((q.tyg || ROD), .88), 2.4)]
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
  const TONE = { aoife: "#d5ebe2", sivert: "#fbdfcf", nuala: "#e8ddf0", declan: "#dce6ef", ragnhild: "#e4ebcd", pat: "#ece4d4", ruth86: "#fbe9c2", ruth: "#fbe9c2", thandi: "#fbeac3", kavya: "#f8dbe8", mere: "#d3ebe3", tessa: "#d9e2f3", marcus: "#dbe9f3", laerer: "#e6ead9", lege: "#dcecef" };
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
  // Hav og himmel. y = vannlinja
  const HIM = { dag: ["#cfe4ea", "#eef4ef", "#7f9fae", "#5f8494", SJO, "#6f9dae"], kveld: ["#f0b48e", "#fbe0be", "#a5829a", "#6f6c8c", "#35566f", "#e8ae86"], natt: [NATT, "#2a3a60", "#24345a", "#1a2849", "#16223f", "#3f5580"], storm: ["#6f7c89", "#94a0a9", "#56636f", "#47535f", "#3b5260", "#a9bac0"] };
  const hav = (b, h, y, { tid = "dag", oyer = true } = {}) => { const T = HIM[tid]; return r(0, 0, b, h, T[0]) + el(b * .5, y, b * .75, y * .5, T[1], 'opacity=".75"')
    + (oyer ? p(`M${b * .5} ${y}C${b * .54} ${y - 26} ${b * .58} ${y - 58} ${b * .64} ${y - 60}C${b * .7} ${y - 58} ${b * .74} ${y - 22} ${b * .84} ${y}Z`, T[2]) + p(`M${b * .76} ${y}C${b * .8} ${y - 18} ${b * .84} ${y - 30} ${b * .89} ${y - 26}C${b * .93} ${y - 22} ${b * .98} ${y - 8} ${b * 1.04} ${y}Z`, T[3]) : "")
    + r(-10, y, b + 20, h - y + 10, T[4]) + [...Array(Math.max(2, Math.round((h - y) / 24)))].map((_, i) => s(`M${rd(b * ((i * .39) % .82 + .02))} ${y + 14 + i * 24}q14 ${tid === "storm" ? -13 : -6} 28 0t28 0t28 0`, T[5], tid === "storm" ? 4 : 3)).join(""); };
  const regnvaer = (b, h, n = 46) => s([...Array(n)].map((_, i) => `M${rd((i * 89.7 + i * i * 13.3) % b)} ${rd((i * 53.9 + i * i * 7.7) % h)}l-9 24`).join(""), "#dfe9ee", 2, 'opacity=".55"');
  const sky = (x, y, k = 1, f = "#fff") => g(x, y, k, p("M-60 12C-78 12 -78 -14 -56 -14C-54 -38 -18 -44 -8 -24C6 -38 36 -30 36 -10C58 -12 62 12 44 12Z", f, 'opacity=".9"'));
  const stjerner = (b, h, n = 26) => [...Array(n)].map((_, i) => c((i * 193 + 40) % b, (i * 67 + 14) % h, i % 4 ? 1.7 : 2.8, "#fff6da")).join("");
  // Bakke med gress, og et lavt steingjerde
  const bakke = (b, h, y, f = GRESS) => p(`M-10 ${y + 24}C${b * .2} ${y - 14} ${b * .42} ${y - 12} ${b * .62} ${y + 6}C${b * .8} ${y + 22} ${b * .92} ${y + 16} ${b + 10} ${y + 6}V${h + 10}H-10Z`, f);
  const steingjerde = (x, y, b, f = STEIN) => { let u = "", q = x, i = 0; while (q < x + b) { const w = 22 + (i * 13) % 17; u += r(q, y - 15, w, 15, i % 3 ? f : mork(f, .88), 5) + r(q - 8, y - 29, w + 2, 14, i % 2 ? mork(f, .94) : mork(f, 1.08 > 1 ? .8 : 1), 5); q += w + 1; i++; } return u; };
  // Gjestehuset, 460 bredt. (0, 0) er midt på bakken foran døra. lys: rommene det lyser i. Rom 7 er arken på taket
  const huset = ({ lys = [], natt = false, skilt: sk = true } = {}) => { const V1 = natt ? "#8d95a6" : "#f7f4ec", V2 = natt ? "#79819380".slice(0, 7) : "#e4dfd2", T = natt ? "#252b3d" : "#4c5361", glass = n => lys.includes(n) ? "#ffd77a" : natt ? "#1c2438" : "#9fc0cb", vindu = (x, y, n, b = 38, h = 46) => r(x - b / 2 - 4, y - 4, b + 8, h + 8, natt ? "#5b6377" : "#fff", 2) + r(x - b / 2, y, b, h, glass(n)) + s(`M${x} ${y}V${y + h}M${x - b / 2} ${y + h * .48}H${x + b / 2}`, natt ? "#5b6377" : "#fff", 3) + (lys.includes(n) ? `<circle cx="${x}" cy="${y + h / 2}" r="${b * 1.15}" fill="#ffd77a" opacity=".2"/>` : "");
    return r(-196, -236, 34, 48, V2) + r(162, -236, 34, 48, V2) + r(-200, -242, 42, 9, T, 2) + r(158, -242, 42, 9, T, 2) + p("M-226 -156L-196 -214H196L226 -156Z", T) + s("M-206 -176H206M-216 -166H216M-200 -196H200", mork(T, 1 > .9 ? .86 : 1), 1.6) + r(-214, -158, 428, 158, V1) + r(-214, -14, 428, 14, V2)
      + p("M84 -170V-206L112 -236L140 -206V-170Z", V1) + p("M76 -202L112 -242L148 -202L140 -196L112 -226L84 -196Z", T) + vindu(112, -206, 7, 26, 28)
      + [[-160, 3], [-74, 4], [74, 5], [160, 6]].map(([x, n]) => vindu(x, -140, n)).join("") + vindu(-160, -68, 1) + vindu(-84, -68, 0) + vindu(84, -68, 0) + vindu(160, -68, 2)
      + r(-27, -88, 54, 88, natt ? "#6b7288" : "#fff", 3) + r(-21, -82, 42, 82, natt ? mork(DOR, .75) : DOR, 2) + r(-13, -74, 26, 18, lys.includes(0) ? "#ffd77a" : "#9fc0cb") + c(12, -38, 3, MESSING) + r(-32, -6, 64, 6, STEIN)
      + (sk ? r(-70, -106, 140, 19, BOK, 3) + tx(0, -91, "CURLEW HOUSE", { s: 14, f: "#fdf3d6" }) : ""); };
  // Nøkkel med merkelapp. (x, y) er kroken den henger på
  const nokkel = (nr, x, y, k = 1, { f = MESSING, lapp = "#fdf6e3" } = {}) => g(x, y, k, `<circle cx="0" cy="18" r="17" fill="none" stroke="${f}" stroke-width="7"/>` + r(-4, 33, 8, 76, f, 3) + r(3, 88, 20, 8, f, 2) + r(3, 101, 14, 8, f, 2) + s("M-4 30C-30 44 -36 60 -34 82", "#a8513f", 3) + g(-36, 112, 1, r(-29, -32, 58, 66, lapp, 9, `stroke="${mork(MESSING)}" stroke-width="3"`) + c(0, -22, 4, mork(MESSING)) + tx(0, 22, String(nr), { s: 42, f: DOR, v: 800 }), { snu: 6 }));
  // Tavla bak skranken med sju kroker. mangler: numrene som ikke henger der
  const nokkeltavle = (mangler = [], { b = 560 } = {}) => r(0, 0, b, 196, TRE, 10) + r(8, 8, b - 16, 180, mork(TRE, .84), 7) + [...Array(7)].map((_, i) => { const x = b * (i + .8) / 7.3; return s(`M${x} 14V26q0 8 -8 6`, "#e4d3ad", 4) + (mangler.includes(i + 1) ? tx(x, 176, String(i + 1), { s: 22, f: "#e4d3ad" }) : nokkel(i + 1, x + 4, 26, .82)); }).join("");
  // Gjesteboka, lukket (170 x 210) og åpen (440 x 250)
  const lukketbok = () => r(0, 0, 170, 210, BOK, 8) + r(0, 0, 22, 210, mork(BOK, .8), 6) + r(34, 16, 122, 178, "none", 4, `stroke="${MESSING}" stroke-width="3"`) + tx(95, 88, "GUEST", { s: 26, f: MESSING, v: 800 }) + tx(95, 118, "BOOK", { s: 26, f: MESSING, v: 800 }) + tx(95, 168, "1979 –", { s: 18, f: MESSING });
  const aapenbok = (v = [], h = []) => r(-6, 6, 452, 250, BOK, 8) + p("M220 14C160 -4 70 -4 6 8V240C70 228 160 228 220 246Z", "#fdf8ea") + p("M220 14C280 -4 370 -4 434 8V240C370 228 280 228 220 246Z", "#fbf3df") + s("M220 14V246", "#d8c9a4", 3) + v.map((t, i) => t === "" ? "" : tx(24, 46 + i * 28, t, { s: 17, a: "start", v: 600 })).join("") + h.map((t, i) => t === "" ? "" : tx(238, 46 + i * 28, t, { s: 17, a: "start", v: 600 })).join("");
  const lue = (x, y, k = 1) => g(x, y, k, c(0, -78, 17, "#e7625a") + p("M-52 0C-54 -84 54 -84 52 0Z", "#cf3a34") + s("M-30 -8Q-32 -50 -14 -66M0 -8V-70M30 -8Q32 -50 14 -66", "#b02e2a", 3) + r(-58, -14, 116, 24, "#e7625a", 10) + s("M-42 -9V5M-26 -9V5M-10 -9V5M6 -9V5M22 -9V5M38 -9V5", "#cf3a34", 3));
  const vott = (x, y, k = 1, t = "") => g(x, y, k, p("M-26 0V-56C-26 -90 22 -90 24 -56V-44C36 -62 54 -52 46 -36L24 -10V0Z", "#3f6fa3") + r(-30, -4, 58, 22, "#2f5580", 6) + s("M-20 -40H18M-20 -54H18", "#fff", 4) + (t ? tx(-1, 13, t, { s: 15, f: "#fff" }) : ""));
  const kassett = (t = "", { b = 260 } = {}) => g(0, 0, b / 260, r(0, 0, 260, 166, "#2b3040", 10) + r(16, 14, 228, 96, "#fbf3df", 6) + r(16, 14, 228, 18, DOR, 5) + tx(26, 52, "A", { s: 22, a: "start", f: DOR, v: 800 }) + tx(140, 52, t, { s: 17 }) + r(58, 64, 144, 40, "#2b3040", 20) + [88, 172].map(x => c(x, 84, 14, "#fff") + c(x, 84, 6, "#2b3040") + s([0, 60, 120, 180, 240, 300].map(a => `M${rd(x + 7 * Math.cos(a * Math.PI / 180))} ${rd(84 + 7 * Math.sin(a * Math.PI / 180))}L${rd(x + 13 * Math.cos(a * Math.PI / 180))} ${rd(84 + 13 * Math.sin(a * Math.PI / 180))}`).join(""), "#2b3040", 3)).join("") + r(110, 74, 40, 20, "#6b5030") + p("M58 166L70 126H190L202 166Z", "#3d4458") + c(84, 146, 5, "#fbf3df") + c(176, 146, 5, "#fbf3df"));
  // Kofferten, 380 bred. Åpen har lokket opp og innhold
  const koffert = ({ aapen = false, inni = "", merke = "R. C." } = {}) => aapen ? p("M10 0L34 -150H346L370 0Z", "#7a4a2c") + p("M30 -10L50 -136H330L350 -10Z", "#e4cfa3") + s("M120 -132L108 -14M260 -132L272 -14", "#c9ae7a", 6) + inni + r(0, 0, 380, 120, "#8d5733", 10) + r(0, 0, 380, 16, "#6b3f24", 6) + r(64, 20, 26, 100, "#6b3f24") + r(290, 20, 26, 100, "#6b3f24") + r(66, 30, 22, 20, MESSING, 3) + r(292, 30, 22, 20, MESSING, 3)
    : s("M150 0V-22Q190 -44 230 -22V0", "#6b3f24", 11) + r(0, 0, 380, 230, "#8d5733", 16) + s("M4 96H376", "#6b3f24", 5) + r(64, 0, 26, 230, "#6b3f24") + r(290, 0, 26, 230, "#6b3f24") + r(66, 84, 22, 24, MESSING, 3) + r(292, 84, 22, 24, MESSING, 3) + (merke ? g(190, 160, 1, r(-52, -26, 104, 52, "#fbf3df", 6) + tx(0, 12, merke, { s: 32, f: MORK })) : "");
  // Storspove (curlew). Føttene i (0, 0)
  const spove = (x, y, k = 1, { speil = false, nebb = false } = {}) => g(x, y, k, s("M-6 -52V-2M12 -52V-2M-6 -2h12M12 -2h12", "#7b8794", 4) + p("M-78 -76C-60 -96 -10 -112 28 -96C44 -88 50 -72 40 -58C20 -40 -30 -42 -50 -56Z", "#a8875b") + p("M-88 -80L-40 -88L-30 -64L-58 -60Z", "#8a6b45") + p("M20 -92C30 -112 34 -128 44 -138C58 -150 74 -138 70 -124C64 -110 52 -98 46 -76Z", "#a8875b") + p("M-10 -46C10 -40 32 -46 40 -60C30 -52 6 -52 -10 -46Z", "#e9dcc0") + s("M-46 -82l14 6M-28 -88l14 6M-10 -92l14 6M6 -84l12 6M-34 -70l14 6M-14 -74l14 6M46 -118l4 8M38 -104l6 8", "#6b4f30", 3) + p("M68 -134C96 -132 122 -118 134 -88C116 -112 94 -122 67 -124Z", nebb ? DOR : "#4c3b2c") + c(58, -132, 3.4, MORK), { speil });
  // Islom i vinterdrakt og sommerdrakt, i vannlinja
  const lom = (x, y, k = 1, { sommer = false, speil = false } = {}) => g(x, y, k, p("M-96 0C-104 -22 -84 -34 -60 -36C-20 -46 26 -44 52 -26C62 -18 64 -8 60 0Z", sommer ? "#1f242c" : "#5c6672") + (sommer ? [[-70, -22], [-56, -26], [-42, -30], [-28, -32], [-14, -34], [0, -34], [14, -32], [28, -28], [-64, -12], [-48, -16], [-32, -20], [-16, -22], [0, -22], [16, -20]].map(([a, b]) => r(a, b, 7, 6, "#fff", 1)).join("") : s("M-74 -16Q-62 -24 -50 -16M-46 -20Q-34 -28 -22 -20M-18 -22Q-6 -30 6 -22", "#8b95a1", 3)) + p("M34 -4C44 -22 38 -50 48 -66C56 -82 84 -84 90 -66C94 -52 78 -46 74 -34C70 -18 70 -8 60 0Z", sommer ? "#15191f" : "#5c6672") + (sommer ? p("M44 -44C54 -40 66 -40 76 -42L74 -32C64 -30 50 -32 42 -36Z", "#fff") + s("M50 -42v9M57 -41v9M64 -41v9", "#15191f", 2) : p("M52 -8C62 -20 62 -36 74 -52C82 -52 86 -54 90 -58C88 -48 78 -46 74 -34C70 -18 70 -8 60 0Z", "#eef1f3")) + p("M88 -74L134 -64L90 -58Z", sommer ? "#15191f" : "#a9b4be") + c(76, -68, 4, sommer ? "#c4302b" : "#6b2b28"), { speil });
  // Katten Breakfast. sov: sammenrullet
  const katt = (x, y, k = 1, { sov = false, speil = false } = {}) => g(x, y, k, sov ? p("M-62 0C-74 -34 -34 -56 8 -50C50 -46 66 -22 58 0Z", "#e08a3c") + s("M-34 -42q4 14 -2 26M-14 -48q4 14 -2 26M8 -48q4 14 -2 24", "#b9632055".slice(0, 7), 5) + p("M58 -2C40 10 -10 10 -34 0C-20 -8 30 -10 52 -14Z", "#c97430") + c(-44, -14, 20, "#e08a3c") + p("M-62 -24L-62 -44L-48 -32ZM-38 -34L-28 -46L-26 -26Z", "#e08a3c") + s("M-54 -14q4 4 8 0M-40 -14q4 4 8 0", MORK, 2.4) + p("M-46 -8L-42 -8L-44 -5Z", "#c2417c")
    : p("M-26 0C-34 -40 -20 -66 0 -66C22 -66 34 -40 28 0Z", "#e08a3c") + s("M28 -6C56 -6 58 -36 46 -50", "#e08a3c", 11) + p("M-12 0C-16 -26 -8 -44 0 -44C10 -44 16 -26 12 0Z", "#fbe6cf") + c(0, -82, 25, "#e08a3c") + p("M-23 -92L-22 -116L-6 -104ZM23 -92L22 -116L6 -104Z", "#e08a3c") + s("M0 -105V-94M-9 -103V-95M9 -103V-95", "#b96320", 4) + c(-9, -84, 3.6, MORK) + c(9, -84, 3.6, MORK) + p("M-4 -76H4L0 -71Z", "#c2417c") + s("M0 -71Q-6 -65 -10 -68M0 -71Q6 -65 10 -68", MORK, 2) + s("M-16 -76L-34 -80M-16 -72L-34 -70M16 -76L34 -80M16 -72L34 -70", "#fff", 1.8), { speil });
  // Trapp mot høyre. n trinn, 60 x 34. aapen: glipe i det nederste trinnet
  const trapp = (n = 5, { aapen = false } = {}) => [...Array(n)].map((_, i) => r(i * 60, -(i + 1) * 34, (n - i) * 60 + 30, 34, i % 2 ? "#b98a5a" : "#c39666") + r(i * 60 - 6, -(i + 1) * 34, 72, 8, "#8a5a35", 2)).join("") + (aapen ? r(8, -26, 44, 20, "#2a1c14", 3) : "");
  const kiosk = (x, y, k = 1, { lys = false } = {}) => g(x, y, k, r(-44, -206, 88, 206, "#2f6b4c", 5) + r(-36, -170, 72, 122, lys ? "#ffe9a8" : "#c9dfe3", 2) + s("M-12 -170V-48M12 -170V-48M-36 -140H36M-36 -110H36M-36 -80H36", "#2f6b4c", 4) + r(-40, -200, 80, 24, "#f7f0dc", 3) + tx(0, -182, "TELEFÓN", { s: 15, f: "#2f6b4c" }) + p("M-48 -206L-40 -218H40L48 -206Z", "#255a3f"));
  const lastebil = (x, y, k = 1, { speil = false, lys = false } = {}) => g(x, y, k, r(-170, -150, 226, 118, "#f7f4ec", 6) + r(-170, -62, 226, 14, SJO) + p("M60 -128H112C126 -128 140 -100 146 -78L154 -70V-32H60Z", DOR) + p("M74 -116H108C118 -112 126 -96 130 -78H74Z", "#bfe0ea") + r(-176, -38, 332, 12, "#3b4152") + [-118, -66, 110].map(q => c(q, -22, 23, MORK) + c(q, -22, 10, "#c9cfd8")).join("") + c(148, -56, 7, "#fff1b8") + (lys ? p("M154 -58L300 -84V-20Z", "#fff1b8", 'opacity=".55"') : ""), { speil });
  const fisk = (x, y, k = 1, f = SJO) => g(x, y, k, p("M-34 0C-16 -20 18 -20 34 0C18 20 -16 20 -34 0ZM30 0L52 -16V16Z", f) + c(-20, -4, 3, "#fff"));
  const lampe = (x, y, k = 1) => g(x, y, k, `<circle cx="0" cy="-34" r="60" fill="#ffd77a" opacity=".28"/><circle cx="0" cy="-34" r="34" fill="#ffd77a" opacity=".45"/>` + r(-10, -40, 20, 40, "#fbf3df", 3) + s("M0 -40V-47", MORK, 2.4) + p("M0 -70C10 -58 9 -47 0 -46C-9 -47 -10 -58 0 -70Z", LAMPE) + el(0, 0, 24, 6, MESSING));
  const brod = (x, y, k = 1) => g(x, y, k, p("M-70 0C-78 -48 -40 -66 0 -66C40 -66 78 -48 70 0Z", "#b97f42") + s("M-44 -34Q0 -52 44 -34M0 -62V-10", "#f3dcb0", 7) + [[-40, -14], [-20, -26], [22, -24], [44, -12], [30, -46], [-30, -48]].map(([a, b]) => c(a, b, 2.6, "#8d5a2a")).join(""));
  const terte = (x, y, k = 1) => g(x, y, k, p("M-36 -14H36L27 8H-27Z", "#d59a52") + s("M-20 -10L-16 6M0 -10V7M20 -10L16 6", "#b97f42", 3) + el(0, -14, 38, 10, "#e8b36c") + el(0, -15, 30, 7, "#8a4a1e"));
  // Brev, 360 x 220. stempel: rød tekst på skrå
  const brev = ({ til = [], stempel = [], merke = "#3b8b6a", land = "ÉIRE" } = {}) => r(0, 0, 360, 220, "#f7efdc", 5) + s("M2 218L6 214H356", "#d8c9a4", 3) + r(290, 14, 54, 64, "#fff", 2, 'stroke="#d8c9a4" stroke-width="2" stroke-dasharray="4 3"') + r(295, 19, 44, 54, merke) + tx(317, 40, land, { s: 13, f: "#fff" }) + tx(317, 64, "28", { s: 18, f: "#fff" }) + s("M238 24q14 -10 28 0t28 0t28 0M238 36q14 -10 28 0t28 0t28 0M238 48q14 -10 28 0t28 0t28 0", "#5d667a", 2) + til.map((t, i) => tx(118, 132 + i * 27, t, { s: 21, a: "start", v: 600 })).join("") + (stempel.length ? g(96, 62, 1, r(-84, -40, 190, 24 + stempel.length * 21, "none", 4, `stroke="${DOR}" stroke-width="4"`) + stempel.map((t, i) => tx(11, -16 + i * 21, t, { s: 17, f: DOR, v: 800 })).join(""), { snu: -7 }) : "");
  const lapp = (x, y, b, h, l, { snu = 0, f = "#fffbe8", s: st = 20, luft = 1.35 } = {}) => g(x, y, 1, r(-b / 2, -h / 2, b, h, f, 3, 'stroke="#d8c9a4" stroke-width="1.6"') + l.map((t, i) => tx(-b / 2 + 14, -h / 2 + st * 1.5 + i * st * luft, t, { s: st, a: "start", v: 600 })).join(""), { snu });
  const pil = (x1, y1, x2, y2, f = MORK, w = 4) => { const a = Math.atan2(y2 - y1, x2 - x1), q = (d, l) => `${rd(x2 - l * Math.cos(a + d))} ${rd(y2 - l * Math.sin(a + d))}`; return s(`M${x1} ${y1}L${rd(x2 - 10 * Math.cos(a))} ${rd(y2 - 10 * Math.sin(a))}`, f, w) + p(`M${x2} ${y2}L${q(.42, 17)}L${q(-.42, 17)}Z`, f); };
  const rute = (x, y, b, h, t, { f = "#fff", kant = MORK, s: st = 20, farge = MORK, v = 700 } = {}) => { const l = [].concat(t); return r(x, y, b, h, f, 9, `stroke="${kant}" stroke-width="2.4"`) + l.map((q, i) => tx(x + b / 2, y + h / 2 + st * .35 + (i - (l.length - 1) / 2) * st * 1.22, q, { s: st, f: farge, v: i ? Math.min(v, 550) : v })).join(""); };
  /* ---------- Tekst ---------- */
  // <engelsk> blir {en:engelsk}, og i kursiv når det står inne i en norsk linje
  const eLinje = l => l.split(/(?=(?:^|\s)[a-h]\) )/).map(d => { const norsk = /[a-zæøå]{2}/i.test(d.replace(/<[^<>]+>|\/[^/ ]+\/|For eksempel:/g, "").replace(/^\s*(?:[a-h]\)|- |\d+\. )/, "")); return d.replace(/<([^<>]+)>/g, (m, t, i) => { const fet = (d.slice(0, i).match(/\*\*/g) || []).length % 2, sitat = /[«“]$/.test(d.slice(0, i)); return norsk && !fet && !sitat ? `*{en:${t}}*` : `{en:${t}}`; }); }).join("");
  const e = t => typeof t === "string" && t.includes("<") ? t.split("\n").map(eLinje).join("\n") : t, en = t => /[<{]/.test(t) ? t.replace(/<([^<>]+)>/g, "{en:$1}") : `{en:${t}}`;
  const boks = (inni, { bunn = "#fffdf6", kant = MORK, x = "" } = {}) => `<div style="border:1.8px solid ${kant};border-radius:.5em;background:${bunn};color:#1d2433;padding:.75em 1.1em .85em;break-inside:avoid;${x}">${inni}</div>`;
  // Ordhjelp ved siden av teksten: "wave = vinke; shout = rope". Er lista lengre enn teksten, legges den i spalter over teksten i stedet
  const ordhjelp = (o, { tittel = "Ordhjelp", bred = false } = {}) => `<div style="${bred ? "columns:3 9em;column-gap:1.4em;margin:0 0 .9em" : "float:right;width:max(min(12.2em,44%),calc((30em - 100%) * 999));max-width:100%;box-sizing:border-box;margin:.1em 0 .8em min(1.3em,max(0px,calc((100% - 30em) * 999)));columns:8em;column-gap:1em"};padding:.5em .8em .6em;background:var(--kort);border-left:3px solid var(--f);font-size:.82em;line-height:1.36;font-family:var(--bhode)"><b style="color:var(--fs)">${tittel}</b>${o.split(";").map(q => { const [a, b] = q.split("=").map(z => z.trim()); return `<div style="margin:.28em 0 0;break-inside:avoid"><b>${T(`{en:${a}}`)}</b>${bred ? " " : "<br>"}${T(b)}</div>`; }).join("")}</div>`;
  const avsn = t => t.trim().split(/\n\s*\n/).map(a => { const l = a.trim().split("\n").map(z => z.trim()); return l.length > 1 && l.every(z => /^\*[^*]+\*$/.test(z)) ? "SANG" + l.join("SANG") : l.join(" "); }).map(a => /^SANG/.test(a) ? a.split("SANG").slice(1).map(z => `> {en:${z.slice(1, -1)}}`).join("\n") : /^(###|- |\d+\. )/.test(a) ? a : `{en:${a}}`).join("\n\n");
  // En engelsk tekst: Les(tittel, av, tekst, ordhjelp, { f: bilde })
  const Les = (tittel, av, tekst, ord, { f = "", bred, dikt } = {}) => { const t = avsn(tekst), l = t.split("\n\n"), hT = l.reduce((n, a) => n + Math.ceil(a.length / 52) + .45, 0) * 1.65, hO = ord ? ord.split(";").reduce((n, a) => n + 1.4 + Math.ceil((a.split("=")[1] || "").length / 25), 1.4) * 1.12 + 1.4 : 0; return { les: tittel, av: av && e(av), f: f + (ord ? ordhjelp(ord, { bred: bred === undefined ? hO > hT * .92 : bred }) : "") || undefined, tekst: t, ...(dikt ? { dikt: true } : {}) }; };
  const Spm = (...l) => ({ tenk: (l[0] && typeof l[0] === "string" ? l.shift() : "Har du forstått teksten?") + l.map(([q], i) => `\n\n${"abcdefgh"[i]}) ${q}`).join(""), svar: l.map(([, a], i) => `${"abcdefgh"[i]}) ${a}`).join(" ") });
  // Samme slags scene, men tett, til høytlesing: navnet til venstre og replikken til høyre
  const replikker = l => `<div style="max-width:36em;margin:0 auto;border:1.6px solid var(--strek);background:#fffefb;color:#1d2433;padding:.6em 1.2em .7em;text-align:left">${l.map(([n, t, o]) => n ? `<p style="margin:0;padding:.17em 0;display:flex;gap:1em;break-inside:avoid;line-height:1.36"><b style="flex:none;width:7.6em;font-family:var(--bhode);font-size:.84em;padding-top:.13em">${n}</b><span style="flex:1">${o ? `<i>${T(en(o))}</i> ` : ""}${T(en(t))}</span></p>` : `<p style="margin:0;padding:.3em 0;break-inside:avoid;font-family:var(--bhode);font-weight:750;font-size:.9em">${T(en(t))}</p>`).join("")}</div>`;
  // Samtale med ansikter. l: [["dot", "Hello!", "norsk hjelp"], …]
  const prat = (l, { munn = {}, f = [...new Set(l.map(x => x[0]))] } = {}) => { return `<div style="display:flex;flex-direction:column;gap:.42em;max-width:33em;margin:0 auto">${l.map(([n, t, no]) => { const h = f.indexOf(n) % 2, q = FOLK[n]; return `<div style="display:flex;gap:.6em;align-items:center;break-inside:avoid;${h ? "flex-direction:row-reverse" : ""}"><div style="flex:none;width:3.3em">${q ? fig(160, 160, r(0, 0, 160, 160, TONE[n]) + g(0, 8, 1, byste(n, { munn: munn[n] || "smil" })), q.navn, 90, 80) : ""}</div><div style="background:${TONE[n] || "#eee"};color:#1d2433;border-radius:.8em;padding:.32em .95em .4em"><p style="margin:0;font-size:.7em;line-height:1.3;font-family:var(--bhode);font-weight:700;opacity:.75">${q ? q.navn : n}</p><p style="margin:0;line-height:1.38">${T(en(t))}</p>${no ? `<p style="margin:0;font-size:.8em;line-height:1.35;opacity:.8">${T(no)}</p>` : ""}</div></div>`; }).join("")}</div>`; };
  const pratDel = (l, n = 4, q) => { const u = [], o = { ...q, f: [...new Set(l.map(x => x[0]))] }; for (let i = 0; i < l.length; i += n) { if (l.length - i - n === 1) { u.push({ f: prat(l.slice(i), o) }); break; } u.push({ f: prat(l.slice(i, i + n), o) }); } return u; };
  const epost = ({ fra, til, emne, dato, tekst }) => boks(`<div style="border-bottom:1.6px solid ${SJO};margin:0 0 .6em;padding:0 0 .4em;font-size:.86em;font-family:var(--bhode)">${[["From", fra], ["To", til], ["Date", dato], ["Subject", emne]].filter(x => x[1]).map(([a, b]) => `<p style="margin:0;line-height:1.45"><span style="display:inline-block;min-width:4.6em;color:#566074">${a}:</span><b>${T(en(b))}</b></p>`).join("")}</div>${tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .55em">${a.trim().split("\n").map(q => T(en(q.trim()))).join("<br>")}</p>`).join("")}`, { bunn: "#f7fbfc", kant: SJO });
  const skilt = (l, { f = SJO, s: st = 1.1 } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:.7em;justify-content:center">${l.map(([t, no, q]) => `<div style="text-align:center;break-inside:avoid;max-width:15em"><div style="background:${q || f};color:#fff;border-radius:.4em;padding:.45em .95em;font-family:var(--bhode);font-weight:750;font-size:${st}em;line-height:1.25">${T(en(t)).replace(/\n/g, "<br>")}</div>${no ? `<p style="margin:.2em 0 0;font-size:.78em;line-height:1.3;color:var(--svak)">${T(no)}</p>` : ""}</div>`).join("")}</div>`;
  // Kort om folk: [["dot", "Dot", "linje", …], …]
  const rollekort = (l, { kol = 2 } = {}) => `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,${kol === 3 ? 11 : 16}em),1fr));gap:.6em">${l.map(([n, navn, ...t]) => `<div style="display:flex;gap:.75em;align-items:flex-start;break-inside:avoid;border:1.4px solid var(--strek);border-radius:.5em;padding:.55em .7em;background:var(--kort)"><div style="flex:none;width:4.7em">${kortbilde(n)}</div><div style="font-size:.9em;line-height:1.38"><b style="font-family:var(--bhode)">${navn}</b>${t.map(q => `<p style="margin:.12em 0 0">${T(en(q))}</p>`).join("")}</div></div>`).join("")}</div>`;
  // Oppslagsark: liste med linjer. Array gir to spalter
  const ark = (tittel, l, { f = FAG, bunn = "#fffdf6", under = "" } = {}) => `<div style="align-self:stretch;border:1.8px solid ${f};border-radius:.4em;background:${bunn};color:#1d2433;break-inside:avoid;overflow:hidden"><p style="margin:0;background:${f};color:#fff;padding:.35em 1em;font-family:var(--bhode);font-weight:800;font-size:1.05em">${T(en(tittel))}</p><div style="padding:.6em 1em .75em">${under ? `<p style="margin:0 0 .4em;font-size:.88em">${T(en(under))}</p>` : ""}${l.map(t => t === "-" ? `<hr style="border:0;border-top:1.4px dashed ${f};margin:.45em 0">` : Array.isArray(t) ? `<p style="margin:0;padding:.14em 0;display:flex;gap:1em;border-bottom:1px solid #1d243322"><b style="flex:none;min-width:4.6em;font-family:var(--bhode)">${T(en(t[0]))}</b><span style="flex:1">${T(en(t[1]))}</span>${t[2] ? `<span style="font-size:.88em">${T(en(t[2]))}</span>` : ""}</p>` : `<p style="margin:.14em 0">${T(en(t))}</p>`).join("")}</div></div>`;
  // Oppslag i ordbok: oppslag("train", "/trein/", [["n", ["tog"]], ["v", ["trene", "lære opp"]]])
  const oppslag = (ord, lyd, l) => `<div style="break-inside:avoid;border-left:3px solid var(--f);padding:.05em 0 .1em .9em;margin:.55em 0;text-align:left"><p style="margin:0"><b style="font-size:1.14em">${T(`{en:${ord}}`)}</b>${lyd ? ` <span style="color:var(--svak)">${lyd}</span>` : ""}</p>${l.map(([k, m]) => `<p style="margin:.08em 0 0"><b>${T(en(k))}</b> ${m.map((q, i) => (m.length > 1 ? `<b style="color:var(--fs)">${i + 1}</b> ` : "") + T(e(q))).join(" &nbsp;")}</p>`).join("")}</div>`;
  // Kortet på sammendragssiden: spørsmål man svarer på høyt
  // Kortet på sammendragssiden: spørsmål man svarer på høyt
  const toArk = l => `<div style="display:flex;flex-wrap:wrap;gap:.9em 1.2em;align-items:stretch">${l.map(x => `<div style="flex:1 1 16em;min-width:0;display:flex;flex-direction:column">${x.f}${x.t ? `<p style="font-size:.84em;font-family:var(--bhode);font-weight:500;color:var(--svak);text-align:center;margin:.4em 0 0">${T(e(x.t))}</p>` : ""}</div>`).join("")}</div>`;
  const klar = (nr, l) => boks(`<div style="display:flex;gap:1.2em;align-items:center;flex-wrap:wrap"><div style="flex:none;width:6.4em">${F.svg(200, 230, nokkel(nr, 100, 26, 1.05), { alt: "", maks: 130 })}</div><div style="flex:1 1 17em"><p style="margin:0 0 .3em;font-family:var(--bhode);font-weight:800;font-size:1.1em">Hand in your key</p><p style="margin:0 0 .4em;font-size:.92em">Svar høyt på engelsk, uten å se i kapitlet. Klarer du alle, kan du levere nøkkelen til rom ${nr}.</p><ol style="margin:0;padding-left:1.3em">${l.map(q => `<li style="margin:.22em 0">${T(en(q))}</li>`).join("")}</ol></div></div>`, { bunn: "#fff9e6", kant: "#8a6a1c", x: "max-height:none;" });
  const bilde = (tegning, tekst = "", { b = 640, h = 360, kant = true, maks, alt = "", s: st = 25 } = {}) => { const L = tekst ? tekst.split("\n") : []; return fig(b, h, tegning(b, h) + (kant ? r(0, 0, b, h * .075, "#0b0d12") + r(0, h * .925, b, h * .075, "#0b0d12") : "") + L.map((t, i) => `<text x="${b / 2}" y="${rd(h * .9 - (L.length - 1 - i) * st * 1.25)}" font-size="${st}" font-weight="700" text-anchor="middle" fill="#fff" stroke="#0b0d12" stroke-width="5" paint-order="stroke" ${FONT}>${escT(t)}</text>`).join(""), alt || tekst.replace(/\n/g, " "), maks || b, 8); };
  const tag = (x, y, t, { f = MORK, bunn = "#fff", s: st = 20 } = {}) => { const w = t.length * st * .58 + 20; return r(x - w / 2, y - st, w, st * 1.5, bunn, 6) + tx(x, y + st * .12, t, { s: st, f }); };
  // Snakkeboble i en tegning, spissen peker mot (px, py)
  const boble = (x, y, t, px, py, { s: st = 24, bunn = "#fff" } = {}) => { const l = t.split("\n"), w = Math.max(...l.map(q => [...q].reduce((n, ch) => n + (/[mwMW]/.test(ch) ? .86 : /[ilj.,'’!|I ]/.test(ch) ? .3 : /[frt?]/.test(ch) ? .43 : .58), 0))) * st + 34, h = l.length * st * 1.24 + 20, cx = Math.max(x - w / 2 + 24, Math.min(x + w / 2 - 24, x + (px - x) * .4)), o = py > y; return p(`M${rd(cx - 11)} ${rd(y + (o ? h / 2 - 3 : -h / 2 + 3))}L${px} ${py}L${rd(cx + 11)} ${rd(y + (o ? h / 2 - 3 : -h / 2 + 3))}Z`, bunn) + r(x - w / 2, y - h / 2, w, h, bunn, 14) + l.map((q, i) => tx(x, y - h / 2 + 10 + st * (.92 + i * 1.24), q, { s: st, v: 650 })).join(""); };
  // En side i gjesteboka. ord er en linje på norsk om språket i teksten
  const gjest = ({ dato, navn, fra, flagg, rom, tekst, ut: ute, ord }) => `<div style="max-width:37em;margin:0 auto;border:1.6px solid ${BOK};border-left-width:11px;border-radius:.35em;background:#fbf6e7;color:#1d2433;break-inside:avoid;overflow:hidden"><div style="display:flex;flex-wrap:wrap;gap:.1em 1.4em;justify-content:space-between;padding:.45em 1.1em .3em;border-bottom:1.3px solid #1f5a4655;font-family:var(--bhode);font-size:.78em"><span><span style="color:${BOK};font-weight:700">Checked in</span> ${T(en(dato))}</span>${rom ? `<span><span style="color:${BOK};font-weight:700">Room</span> ${rom}</span>` : ""}<span><span style="color:${BOK};font-weight:700">Checked out</span> ${ute === false ? "&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;" : ute ? T(en(ute)) : "✓"}</span></div><div style="padding:.6em 1.1em .55em">${tekst ? tekst.trim().split(/\n\s*\n/).map(a => `<p style="margin:0 0 .4em;font-style:italic;line-height:1.45">${T(en(a.trim().replace(/\s*\n\s*/g, "\n")))}</p>`).join("") : ""}<p style="margin:.1em 0 0;display:flex;align-items:center;justify-content:flex-end;gap:.6em;font-family:var(--bhode);font-weight:700;font-size:.92em">${T(en(navn + (fra ? ", " + fra : "")))}${flagg ? `<span style="flex:none;width:2.1em;line-height:0">${F.flagg(flagg, { b: 40 })}</span>` : ""}</p></div>${ord ? `<p style="margin:0;padding:.42em 1.1em .5em;background:#1f5a4614;font-size:.88em;line-height:1.42">${T(e(ord))}</p>` : ""}</div>`;
  // Side fra Siverts notatbok, på norsk. l: avsnitt
  const notat = (t, l, { x = "" } = {}) => `<div style="max-width:36em;margin:0 auto;border:1.5px solid #d8c9a4;border-radius:.4em;background:#fffdf4;color:#1d2433;break-inside:avoid;padding:.6em 1.2em .75em 1.6em;border-left:5px double ${ROD}"><p style="margin:0 0 .3em;font-family:var(--bhode);font-weight:800">${T(t)}</p>${l.map(q => `<p style="margin:.22em 0">${T(e(q))}</p>`).join("")}${x}</div>`;
  // Samme ting i Storbritannia og USA: [["lift", "elevator", "heis"], …]
  const toland = l => `<div style="display:flex;flex-wrap:wrap;gap:.45em .55em;justify-content:center">${l.map(([a, b, no]) => `<div style="border:1.4px solid var(--strek);border-radius:.45em;overflow:hidden;background:var(--kort);break-inside:avoid;text-align:center;min-width:8.2em;flex:0 1 auto"><p style="margin:0;padding:.16em .7em;background:${SJO};color:#fff;font-weight:700">${T(`{en:${a}}`)}</p><p style="margin:0;padding:.16em .7em;background:${ROD};color:#fff;font-weight:700">${T(`{en:${b}}`)}</p><p style="margin:0;padding:.1em .7em .18em;font-size:.84em;font-family:var(--bhode)">${T(no)}</p></div>`).join("")}</div>`;

  /* ---------- Oppgaver ---------- */
  const O = (grad, sp, svar, x = {}) => ({ grad, sp, svar, ...x });
  const W = (grad, sp, linjer, eks, x = {}) => ({ grad, sp, linjer, svar: eks ? "For eksempel: " + eks : "", ...x });
  const rens = h => h.replace(/<span[^>]*lang="en"[^>]*>((?:[^<]|<\/?b>)*)<\/span>/g, (m, t) => `{en:${t.replace(/<\/?b>/g, "**")}}`).replace(/<\/?b>/g, "**").replace(/<[^>]*>/g, "").replace(/&quot;/g, "\u201d").replace(/&amp;/g, "&").trim();
  const PO = (grad, sp, type, o, x = {}) => { const [h, sv] = PAPIR[type]({ type, trinn: 6, ...o }, tilfeldig(sp.length * 131 + grad * 17 + (x.fro || 0)), 6); return { grad, sp, f: (x.fig || "") + h, svar: rens(sv), ...(x.bred ? { bred: true } : {}) }; };
  const Par = (grad, sp, l, x) => PO(grad, sp, "par", { par: l.map(q => q.map(e)) }, x);
  const Bygg = (grad, sp, t, x = {}) => { const [svar, ekstra] = t.split("|"); return PO(grad, sp, "bygg", { svar: svar.split(" / ").map(q => `{en:${q.trim()}}`), ekstra: ekstra ? ekstra.split(" / ").map(q => `{en:${q.trim()}}`) : [], skille: " " }, x); };
  const Sorter = (grad, sp, k, x) => PO(grad, sp, "sorter", { kurver: Object.keys(k).map(e), ting: Object.values(k).flatMap((l, i) => l.map(w => [e(w), i])) }, x);
  const Rekke = (grad, sp, l, x) => PO(grad, sp, "rekke", { svar: l.map(e) }, x);
  const Valg = (grad, sp, svar, feil, x) => PO(grad, sp, "valg", { svar: e(svar), feil: feil.map(e) }, x);
  // Alt innholdet i et kapittel går gjennom denne: <engelsk> blir {en:engelsk}, men ikke i figurene
  const ut = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(ut) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, /^(f|samf|ferd|km)$/.test(k) ? v : k === "rad" ? v.map(q => ({ ...q, t: e(q.t || "") })) : ut(v)])) : x;
  return Object.assign(V, { klar_: 1, toArk, NATT, SJO, SKUM, GRESS, MYR, KREM, LAMPE, DOR, BOK, MESSING, FAG, MORK, GRAA, TRE, STEIN, GUL, ROD, p, s, c, el, r, g, tx, FONT, MONO, klipp, fig, mork, FOLK, TONE, hode, byste, kortbilde, figur, HIM, hav, regnvaer, sky, stjerner, bakke, steingjerde, huset, nokkel, nokkeltavle, lukketbok, aapenbok, lue, vott, kassett, koffert, spove, lom, katt, trapp, kiosk, lastebil, fisk, lampe, brod, terte, brev, lapp, pil, rute, e, en, boks, ordhjelp, avsn, Les, Spm, replikker, prat, pratDel, epost, skilt, ark, rollekort, klar, oppslag, bilde, tag, boble, gjest, notat, toland, O, W, PO, Par, Bygg, Sorter, Rekke, Valg, ut });
};
// Ordlista bak i boka: engelsk, norsk og litt hjelp til uttalen. Store bokstaver viser trykket.
const ORD = Object.fromEntries([["a bit","litt"],
  ["above","over"],
  ["according to","ifølge"],
  ["actually","egentlig, faktisk (betyr ikke «aktuelt»)"],
  ["address","adresse"],
  ["adjective","adjektiv: ord som sier hvordan noe er, som {en:cold, wonderful}"],
  ["adult","voksen"],
  ["advice","råd /ød-VAIS/. Kan ikke telles: {en:some advice}"],
  ["again and again","om og om igjen"],
  ["agree","være enig, bli enige"],
  ["air pressure","lufttrykk"],
  ["almost","nesten"],
  ["already","allerede /ål-REDD-i/"],
  ["also","også"],
  ["although","selv om /ål-DHOU/"],
  ["among","blant"],
  ["angry","sint"],
  ["answer","svar, å svare /AAN-ser/ (stum w)"],
  ["antler","gevir, horn på hjort"],
  ["anybody","noen, hvem som helst"],
  ["apologise","be om unnskyldning"],
  ["apostrophe","apostrof, kroken i {en:it's} og {en:Ruth's}"],
  ["argue","krangle /A-gju/"],
  ["around","rundt; omtrent"],
  ["as if","som om"],
  ["as long as","så lenge"],
  ["as soon as","så snart"],
  ["ashamed","skamfull"],
  ["asleep","i søvn"],
  ["at last","til slutt, endelig"],
  ["at least","minst, i hvert fall"],
  ["avoid","unngå"],
  ["awake","våken"],
  ["bandage","bandasje"],
  ["barmbrack","søtt, irsk brød med rosiner"],
  ["bay","bukt"],
  ["beak","nebb"],
  ["beat","slå"],
  ["believe","tro"],
  ["belong to","tilhøre"],
  ["biscuit","kjeks (USA: {en:cookie})"],
  ["biscuit tin","kakeboks"],
  ["board","planke, bord; tavle"],
  ["bog","myr"],
  ["bonfire","bål"],
  ["boot","støvel; bagasjerom (USA: {en:trunk})"],
  ["borrow","låne av noen"],
  ["bother","bry, plage"],
  ["bottom","bunn"],
  ["bottom stair","nederste trappetrinn"],
  ["brake","brems, å bremse"],
  ["break – broke – broken","brekke, ødelegge"],
  ["breathe","puste /bridh/"],
  ["breeze","bris, svak vind"],
  ["bright","lys, klar /brait/"],
  ["burn","brenne"],
  ["bury","begrave /BERR-i/"],
  ["busy","travel, opptatt /BIZ-i/"],
  ["by whom","av hvem"],
  ["calm","rolig, stille /kaam/ (stum l)"],
  ["capital","hovedstad; stor bokstav"],
  ["cardigan","strikkejakke med knapper"],
  ["careful","forsiktig"],
  ["caretaker","vaktmester"],
  ["carry","bære"],
  ["cast","gips"],
  ["ceiling","tak inni et rom /SI-ling/"],
  ["celebrate","feire"],
  ["change","forandre, bytte"],
  ["change the subject","skifte tema"],
  ["charger","lader"],
  ["cheap","billig"],
  ["check in, check out","sjekke inn, sjekke ut"],
  ["chemist's","apotek /KEMM-ists/ (USA: {en:pharmacy})"],
  ["chimney","skorstein"],
  ["choir","kor /KWAI-er/"],
  ["choose – chose – chosen","velge"],
  ["chorus","refreng /KÅ-røs/"],
  ["cliff","klippe"],
  ["climb","klatre /klaim/ (stum b)"],
  ["clue","spor, ledetråd"],
  ["coast","kyst"],
  ["collect","samle"],
  ["come loose","løsne"],
  ["common","vanlig"],
  ["comparative, superlative","bøying av adjektiv: {en:colder, coldest}"],
  ["compliment","noe pent du sier til noen"],
  ["concrete","betong"],
  ["confusing","forvirrende"],
  ["constitution","grunnlov"],
  ["copy","skrive av, kopiere"],
  ["corner","hjørne"],
  ["cough","hoste /kåff/"],
  ["county","fylke, grevskap"],
  ["cousin","søskenbarn /KØZ-øn/"],
  ["crack","sprekk"],
  ["creak","knirke"],
  ["cross","krysse; sur"],
  ["crowded","overfylt, full av folk"],
  ["curlew","storspove /KØR-lju/"],
  ["cushion","pute"],
  ["decide","bestemme seg"],
  ["declare","erklære, si offentlig"],
  ["deep, deeper","dyp, dypere"],
  ["degree","grad"],
  ["delayed","forsinket"],
  ["delicious","deilig /di-LISJ-øs/"],
  ["depend on","avhenge av"],
  ["desk","skranke, pult"],
  ["diary","dagbok"],
  ["dictionary","ordbok"],
  ["direction","retning"],
  ["disappointed","skuffet"],
  ["dish","fat, rett"],
  ["display","utstilling; vise"],
  ["diver","dykker; også navn på fugler av lom-familien"],
  ["doorway","døråpning"],
  ["draw – drew – drawn","tegne"],
  ["drop","dråpe; miste"],
  ["dust","støv, å tørke støv"],
  ["earth","jorda"],
  ["edge","kant"],
  ["empty","tom"],
  ["end","slutt, å ta slutt"],
  ["endangered","truet, i fare for å dø ut"],
  ["endless","endeløs"],
  ["engine","motor"],
  ["enormous","enorm"],
  ["enough","nok /i-NØFF/"],
  ["envelope","konvolutt"],
  ["even","til og med"],
  ["ever","noen gang"],
  ["except","unntatt"],
  ["exciting","spennende"],
  ["expensive","dyr, som koster mye"],
  ["fact","fakta, noe som kan sjekkes"],
  ["fact and opinion","fakta og mening"],
  ["fair","rettferdig; lys (om hår)"],
  ["fall asleep","sovne"],
  ["far, farther","langt, lenger bort"],
  ["fault","feil, skyld"],
  ["favour","tjeneste"],
  ["feast","festmåltid"],
  ["feel sick","være kvalm"],
  ["fever","feber"],
  ["field","jorde, åker"],
  ["field notes","notater fra naturen"],
  ["find – found – found","finne"],
  ["finish","bli ferdig"],
  ["fireworks","fyrverkeri"],
  ["fit","passe"],
  ["fold","brette"],
  ["folk song","folkesang, folkevise"],
  ["for a while","en stund"],
  ["forecast","varsel"],
  ["forget – forgot – forgotten","glemme"],
  ["forgive","tilgi"],
  ["frame","ramme, brilleinnfatning"],
  ["free","ledig; gratis; fri"],
  ["freeze – froze – frozen","fryse"],
  ["from door to door","fra dør til dør"],
  ["front desk","resepsjon"],
  ["furniture","møbler. Kan ikke telles"],
  ["gap","åpning, mellomrom"],
  ["gate","port, grind"],
  ["germ","smittestoff, som bakterier og virus"],
  ["get up","reise seg, stå opp"],
  ["ghost","spøkelse /goust/"],
  ["give a ride","la noen sitte på (britisk: {en:give a lift})"],
  ["go red","rødme"],
  ["governor","guvernør"],
  ["grade","klassetrinn (USA). I Irland: {en:class}"],
  ["grave","grav"],
  ["grow older","bli eldre"],
  ["grown-up","voksen"],
  ["guest","gjest /gest/"],
  ["guest book","gjestebok"],
  ["guest house","gjestehus, lite hotell"],
  ["half past","halv: {en:half past four} er halv fem"],
  ["halfway","midtveis"],
  ["handsome","kjekk, pen"],
  ["hang – hung – hung","henge"],
  ["harbour","havn"],
  ["hardly","knapt, nesten ikke"],
  ["harvest","innhøsting, avling"],
  ["haunted","hjemsøkt, som det spøker i"],
  ["headache","hodepine /HEDD-eik/"],
  ["headline","overskrift"],
  ["heavy","tung /HEV-i/"],
  ["helpful","hjelpsom"],
  ["heritage","kulturarv"],
  ["hidden","gjemt"],
  ["hide – hid – hidden","gjemme (seg)"],
  ["hit","treffe, slå"],
  ["holiday","ferie, fridag (USA: {en:vacation} om ferie)"],
  ["homesick","som har hjemlengsel"],
  ["homophone","to ord som uttales likt, men skrives ulikt, som {en:sea} og {en:see}"],
  ["honour","hedre, ære /ÅN-er/ (stum h)"],
  ["hook","krok"],
  ["however","likevel, imidlertid"],
  ["hurt","gjøre vondt; såret"],
  ["husband","ektemann /HØZ-bend/"],
  ["imagine","forestille seg"],
  ["impolite","uhøflig"],
  ["important","viktig"],
  ["impossible","umulig"],
  ["in a hurry","i all hast"],
  ["in fact","faktisk"],
  ["in trouble","i vanskeligheter"],
  ["in your own words","med dine egne ord"],
  ["Indigenous peoples","urfolk"],
  ["information","informasjon. Kan ikke telles"],
  ["ingredient","ingrediens"],
  ["inhabitant","innbygger"],
  ["inside","inni, innside"],
  ["instrument","instrument; måleinstrument"],
  ["invite","invitere"],
  ["irregular verb","uregelrett verb: et verb som ikke får {en:-ed} i fortid"],
  ["island","øy /AI-lønd/ (stum s)"],
  ["journey","reise /DJØR-ni/"],
  ["jump in","hoppe inn, kaste seg uti"],
  ["kettle","vannkoker, kjele"],
  ["key","nøkkel /ki/"],
  ["kind","snill; slag, slags"],
  ["kind regards","vennlig hilsen"],
  ["knit – knitted","strikke (stum k)"],
  ["knock","banke /nåkk/ (stum k)"],
  ["label","etikett, merkelapp"],
  ["lake","innsjø"],
  ["landing","landgang fra sjøen; trappeavsats"],
  ["last","vare; sist"],
  ["laundry","klesvask"],
  ["leaflet","brosjyre"],
  ["leave behind","etterlate"],
  ["leave – left – left","dra; la være igjen"],
  ["left luggage","oppbevart bagasje"],
  ["lend – lent","låne bort"],
  ["less","mindre"],
  ["letter","brev; bokstav"],
  ["lie – lay","ligge"],
  ["lie – lied","lyve, løgn"],
  ["lift","løfte; heis (USA: {en:elevator})"],
  ["light","lys; lett; tenne"],
  ["light sleeper","en som våkner lett"],
  ["lightning","lyn"],
  ["limerick","morsomt vers på fem linjer"],
  ["look after","passe på"],
  ["look forward to","glede seg til"],
  ["look something up","slå opp noe"],
  ["loon","en fugl i lom-familien"],
  ["loose","løs /lus/"],
  ["lorry","lastebil (USA: {en:truck})"],
  ["lose – lost – lost","miste, tape /luz/"],
  ["lost property","glemte ting, hittegods"],
  ["loud, out loud","høyt"],
  ["low tide","lavvann, fjære"],
  ["luggage","bagasje. Kan ikke telles"],
  ["lyrics","sangtekst"],
  
  ["Mam","mamma i Irland. I England: {en:Mum}. I USA: {en:Mom}"],
  ["married","gift"],
  ["match","passe sammen; fyrstikk; kamp"],
  ["mean – meant","mene, bety /min, ment/"],
  ["medicine","medisin"],
  ["message","beskjed, melding"],
  ["midnight","midnatt"],
  ["mind","sinn; ha noe imot"],
  ["miracle","mirakel"],
  ["miss","savne; ikke rekke"],
  ["mitten","vott"],
  ["mostly","mest, for det meste"],
  ["mould","mugg (USA: {en:mold})"],
  ["move","flytte (seg)"],
  ["name after","oppkalle etter"],
  ["nana","bestemor"],
  ["narrow","smal"],
  ["Native American","person fra et av urfolkene i USA"],
  ["nearly","nesten"],
  ["neighbour","nabo /NEI-ber/"],
  ["nervous","nervøs"],
  ["nest","reir"],
  ["neutral","nøytral"],
  ["next door","i huset eller rommet ved siden av"],
  ["night shift","nattevakt"],
  ["noise","støy, bråk"],
  ["noisy","bråkete"],
  ["note","lapp, kort beskjed"],
  ["notebook","notatbok"],
  ["notice","legge merke til; oppslag"],
  ["nowhere","ingen steder"],
  ["occupied","okkupert"],
  ["ocean","hav"],
  ["offer","tilby"],
  ["on the way","på veien"],
  ["once","en gang"],
  ["one by one","én etter én"],
  ["opinion","mening"],
  ["order","rekkefølge; bestille; ordre"],
  ["organ","organ i kroppen, som hjertet"],
  ["out of breath","andpusten"],
  ["oven","ovn /ØV-øn/"],
  ["owner","eier"],
  ["painful","smertefull"],
  ["pair","par /pær/"],
  ["pancake","pannekake"],
  ["parade","tog, parade"],
  ["patient","pasient; tålmodig /PEI-sjent/"],
  ["pavement","fortau (USA: {en:sidewalk})"],
  ["pay – paid","betale"],
  ["peace","fred, ro (samme uttale som {en:piece})"],
  ["peaceful","fredelig"],
  ["perhaps","kanskje"],
  ["permission","lov, tillatelse"],
  ["phone box","telefonkiosk"],
  ["piece","bit, stykke /pis/"],
  ["pier","kai, molo /pir/"],
  ["pile","bunke, haug"],
  ["pipe","rør"],
  ["plaster","plaster (USA: {en:Band-Aid})"],
  ["plate","tallerken"],
  ["platform","perrong"],
  ["plural","flertall"],
  ["pocket","lomme"],
  ["polite, politely","høflig"],
  ["possessive","eieform: ord som viser hvem noe tilhører, som {en:my, mine, Pat's}"],
  ["postpone","utsette"],
  ["pour","helle, skjenke /pår/"],
  ["prefer","foretrekke"],
  ["prefix, suffix","forstavelse og endelse, som {en:un-} og {en:-less}"],
  ["pretend","late som"],
  ["promise","love, løfte"],
  ["proud","stolt /praud/"],
  ["pumpkin","gresskar"],
  ["purr","male (som en katt)"],
  ["push","skyve, dytte"],
  ["quarter past, quarter to","kvart over, kvart på"],
  ["quiet","stille /KWAI-et/"],
  ["quite","ganske, helt /kwait/"],
  ["rare","sjelden"],
  ["ready","klar, ferdig"],
  ["realise","innse, forstå"],
  ["reason","grunn"],
  ["rehearse","øve før en forestilling"],
  ["remember","huske"],
  ["repair","reparere"],
  ["rest","hvile; resten"],
  ["restless","rastløs"],
  ["return","komme tilbake, sende tilbake"],
  ["review","anmeldelse"],
  ["rewind","spole tilbake"],
  ["rhyme","rim /raim/"],
  ["rhythm","rytme"],
  ["rude","frekk, uhøflig"],
  ["sausage","pølse /SÅSS-idj/"],
  ["scary","skummel"],
  ["science","naturfag, vitenskap /SAI-ens/"],
  ["search for","lete etter"],
  ["secret","hemmelighet"],
  ["sensible","fornuftig (betyr ikke «sensitiv»)"],
  ["sentence","setning"],
  ["serve","servere"],
  ["settler","nybygger"],
  ["shake – shook – shaken","riste"],
  ["shape","form, skikkelse"],
  ["share","dele"],
  ["shed","skjul, uthus"],
  ["shelf","hylle"],
  ["shine – shone","lyse, skinne"],
  ["shiver","skjelve av kulde"],
  ["shoulder","skulder"],
  ["shovel","spade"],
  ["side by side","side om side"],
  ["sign","skilt; skrive under /sain/ (stum g)"],
  ["silent","stille, taus"],
  ["silly","tøysete, dum"],
  ["since","siden; fordi"],
  ["skate","gå på skøyter"],
  ["sledge","kjelke (USA: {en:sled})"],
  ["slip","skli"],
  ["slippery","glatt"],
  ["slowly","langsomt"],
  ["smithereens","bitte små biter (ordet kommer trolig fra irsk)"],
  ["sore throat","vond hals"],
  ["sound like","høres ut som"],
  ["source","kilde /sårs/"],
  ["spare key","ekstranøkkel"],
  ["spoon","skje"],
  ["sprain","forstuing, å forstue"],
  ["square","firkant; torg"],
  ["stage","scene"],
  ["stair, stairs","trappetrinn, trapp"],
  ["stamp","stempel; frimerke"],
  ["stare","stirre"],
  ["starve","sulte"],
  ["stay","bo for en kort tid; bli"],
  ["stay at home","bli hjemme"],
  ["steal – stole – stolen","stjele"],
  ["still","fortsatt; likevel; stille"],
  ["stone wall","steingjerde"],
  ["story","fortelling. Også etasje i USA"],
  ["stove","komfyr"],
  ["strange","rar, merkelig"],
  ["stranger","en fremmed"],
  ["stress","trykk: den delen av ordet du sier sterkest"],
  ["stumble","snuble"],
  ["suddenly","plutselig"],
  ["suitcase","koffert /SUT-keis/"],
  ["sure, surely","sikker, sikkert /sjor/"],
  ["surprised","overrasket"],
  ["survive","overleve"],
  ["sweet","søt; sukkertøy"],
  ["swim – swam – swum","svømme"],
  ["take over","overta"],
  ["take turns","bytte på"],
  ["taken","tatt, opptatt"],
  ["tap","kran (USA: {en:faucet})"],
  ["tape","kassett, lydbånd"],
  ["tart","terte"],
  ["teach – taught","lære bort, undervise"],
  ["teapot","tekanne"],
  ["tear – tore – torn","rive /tær, tår, tårn/"],
  ["tennis shoe","tennissko"],
  ["thankful","takknemlig"],
  ["the living","de levende"],
  ["the rest of","resten av"],
  ["thick","tykk"],
  ["think – thought","tenke, tro /thåt/"],
  ["though","selv om, likevel /dhou/"],
  ["thought","tanke, tenkte /thåt/"],
  ["through","gjennom /thru/"],
  ["throw – threw","kaste"],
  ["thunder","torden"],
  ["tick","tikke"],
  ["tide","tidevann"],
  ["tidy, untidy","ryddig, rotete"],
  ["tight","trang"],
  ["toilet, loo","toalett. {en:Loo} er uformelt"],
  ["tongue","tunge /tøng/"],
  ["toque","strikket lue /tuk/"],
  ["torch","lommelykt (USA: {en:flashlight})"],
  ["towel","håndkle"],
  ["towel rail","stang til håndklær"],
  ["train","tog; trene"],
  ["translate","oversette"],
  ["treat","behandle; noe ekstra godt"],
  ["trip","tur, reise"],
  ["trousers","bukser (USA: {en:pants})"],
  ["trust","stole på"],
  ["try on","prøve på"],
  ["turn black","bli svart"],
  ["turn over","snu"],
  ["turnip","nepe"],
  ["type","skrive på tastatur; type"],
  ["umbrella","paraply"],
  ["unbelievable","utrolig"],
  ["uncomfortable","ubehagelig"],
  ["underline","sette strek under"],
  ["unfair","urettferdig"],
  ["until","til, inntil"],
  ["unusual","uvanlig"],
  ["upwards","oppover"],
  ["used to","pleide å"],
  ["used to be","pleide å være, var før"],
  ["useful, useless","nyttig, ubrukelig"],
  ["valley","dal"],
  ["valuable","verdifull"],
  ["verse","vers"],
  ["view","utsikt /vju/"],
  ["visit","besøke, besøk"],
  ["voice","stemme"],
  ["volume","lydstyrke"],
  ["wake – woke – woken","vekke, våkne"],
  ["walker","turgåer"],
  ["wallpaper","tapet"],
  ["wash","vaske, vask"],
  ["washroom","toalett, vaskerom"],
  ["waterfall","foss"],
  ["wave","bølge; vinke"],
  ["weak","svak (samme uttale som {en:week})"],
  ["wear – wore – worn","ha på seg /wær/"],
  ["weather","vær /WEDH-er/"],
  ["weigh","veie /wei/"],
  ["whatever","hva som helst"],
  ["wheel","hjul"],
  ["whether","om, hvorvidt"],
  ["which","hvilken, hvilket, hvilke"],
  ["while","mens"],
  ["whisper","hviske"],
  ["whole","hel (stum w)"],
  ["whose","hvem sin /huz/"],
  ["wife, wives","kone, koner"],
  ["window sill","vinduskarm"],
  ["without","uten"],
  ["wolf, wolves","ulv, ulver"],
  ["wonder","lure på; under"],
  ["wonderful","vidunderlig"],
  ["wool, woollen","ull, av ull"],
  ["worried","bekymret /WØR-id/"],
  ["wrap","pakke inn (stum w)"],
  ["wrong","feil /rång/ (stum w)"],
  ["yell","rope, skrike"]].map(([a, b]) => [`{en:${a}}`, b]));
bok("engelsk-6", {
  navn: "Engelsk 6", under: "Room Seven", fag: ["engelsk"], trinn: 6, sett: ["engelsk-7"],
  om: "Ytterst på vestkysten av Irland ligger et hvitt gjestehus med rød dør. Det har sju rom, en katt som heter Breakfast, og ei tjukk grønn gjestebok. Alle som bor der, skriver i boka når de kommer, og når de drar.\n\nAlle unntatt én.\n\n*3 October 1986. Ruth Calloway, London. Room 7. Checked out:* Så er det ingenting.\n\nSivert fra Bodø skal bo på Curlew House en hel høst. Sammen med Aoife, som er barnebarnet i huset, bestemmer han seg for å finne ut hvem Ruth var, og hvorfor hun dro uten kofferten sin. De har en kassett, en vott og et brev som kom i retur. Og så har de språket, for den som lytter nøye til engelsk, hører mer enn ordene.\n\nEngelsk 6 har fortellingen om *Room Seven*, og dessuten samtaler, brev, faktatekster, anmeldelser, en sang og hilsener fra gjester i rundt tjue land og områder. Grammatikken er forklart på norsk, med hjelp til uttalen, oppgaver på fem nivåer og ei ordliste bakerst.\n\n*Ring the bell. Somebody will come.*",
  bruk: "**Fortellingen** står i den lyse ruta, med *Ordhjelp* ved siden av eller over. Les hele teksten først, og se på ordhjelpen etterpå. Du trenger ikke forstå hvert ord for å forstå hva som skjer.\n\n**Gjesteboka** dukker opp i alle delkapitler. Der skriver gjester fra steder der folk bruker engelsk hver dag, og fra steder der engelsk er et fremmedspråk, som hos oss. Under hilsenen står det noe om språket.\n\n**Si det høyt.** Uttalen står mellom skråstreker med norske bokstaver, og trykket er i store bokstaver: *island* /AI-lønd/. Z er en s med stemme, som ei bie. Dh er en th med stemme, som i *this*. Det er en hjelp, ikke en fasit. Hør på ordentlig engelsk så ofte du kan.\n\n**Wrong key** viser feil som mange norske elever gjør, og hvordan du retter dem. **Master key** er regelen i kortform. **Tea break** er noe som er sant om språk eller verden.\n\n**To og to** og **Rollespill** gjør dere sammen. Er du alene, spiller du begge rollene.\n\n**Sporene.** Vil du løse gåten før Aoife og Sivert? Hold av to sider bakerst i skriveboka, og skriv ned alt som er rart. Alt du trenger for å løse den, står i teksten. Ikke bla til slutten.\n\n**Hand in your key** kommer på slutten av hvert kapittel. Klarer du spørsmålene, kan du sjekke ut av rommet og gå til neste.\n\n### English instructions\n\nI denne boka er noen av oppgavene på engelsk. Disse ordene får du bruk for:\n\n- *underline* = sett strek under\n- *circle* = sett ring rundt\n- *fill in the gaps* = fyll ut hullene\n- *match* = finn det som hører sammen\n- *rewrite* = skriv om\n- *in your own words* = med dine egne ord\n- *swap* = bytt med hverandre\n- *take turns* = bytt på",
  ord: ORD,
  forside: () => {
    const { r, g, c, el, s, p, tx, fig, hav, stjerner, bakke, huset, steingjerde, figur, aapenbok, katt, klipp, kiosk, FOLK, LAMPE, MORK, NATT, mork } = verktoy();
    return fig(1000, 1000, hav(1000, 1000, 500, { tid: "natt" }) + stjerner(1000, 430, 60) + c(150, 150, 46, "#fbeec4") + c(172, 138, 42, NATT) + p("M560 560C640 700 520 820 610 1000H760C690 820 740 690 640 560Z", "#2a3a60") + bakke(1000, 1000, 640, "#24402f")
      + g(560, 668, 1.62, huset({ natt: true, lys: [7] })) + `<circle cx="741" cy="357" r="78" fill="#ffd77a" opacity=".16"/>` + p("M530 666C540 740 470 840 380 1010H760C700 860 600 760 590 666Z", "#4a4f55") + steingjerde(-20, 800, 330, "#5b6472") + steingjerde(-28, 771, 330, "#5b6472") + steingjerde(760, 800, 270, "#5b6472") + steingjerde(752, 771, 270, "#5b6472")
      + katt(120, 744, 1.05) + p("M388 720L150 1000H620Z", "#ffe9a8", 'opacity=".13"')
      + g(300, 988, 1.46, figur("sivert", { v: [-30, -112], h: [44, -118], se: 3, munn: "o", oye: "stor" })) + g(660, 988, 1.46, figur("aoife", { v: [-44, -118], h: [40, -196], se: -3 }))
      + g(338, 742, .66, aapenbok()) + tx(410, 800, "Ruth", { s: 25, f: MORK }) + tx(410, 828, "Calloway", { s: 25, f: MORK }) + s("M508 812H596", "#c23f31", 4, 'stroke-dasharray="9 8"') + g(718, 702, 1, `<circle cx="0" cy="-20" r="70" fill="#ffd77a" opacity=".3"/>` + s("M-14 -36Q0 -60 14 -36", "#c4953a", 5) + r(-20, -38, 40, 52, "#ffe9a8", 6, 'stroke="#c4953a" stroke-width="5"') + p("M0 -26C8 -14 7 -4 0 -2C-7 -4 -8 -14 0 -26Z", LAMPE)), "Natt over Curlew House. Det lyser bare i det lille vinduet på taket. Foran huset står Sivert og Aoife med en lykt og den åpne gjesteboka. Under navnet Ruth Calloway er en linje tom.", 1000);
  }
}
, () => {
  const { SJO, KREM, LAMPE, DOR, BOK, FAG, MORK, TRE, p, s, c, r, g, tx, klipp, fig, FOLK, hode, figur, hav, sky, bakke, steingjerde, huset, nokkeltavle, lue, vott, kassett, koffert, spove, lom, katt, Les, Spm, pratDel, ark, rollekort, klar, gjest, toland, O, W, Par, Sorter, Rekke, ut } = BOKER["engelsk-6"].verktoy();
  const aapning = () => fig(1000, 520, hav(1000, 520, 236) + sky(170, 80, 1.1) + sky(560, 60, .8) + bakke(1000, 520, 400) + g(360, 418, 1.28, huset({ lys: [] })) + p("M330 418C340 460 300 500 260 530H520C480 490 420 460 390 418Z", "#d9c79c") + steingjerde(640, 482, 380) + steingjerde(636, 453, 390) + g(724, 512, .92, figur("aoife", { sitt: true, h: [46, -196], munn: "ler" })) + katt(824, 426, .86) + g(150, 506, .92, figur("ragnhild", { h: [36, -98] })) + g(242, 510, .98, figur("sivert", { v: [-30, -104], h: [30, -104], se: 3, munn: "o" })) + g(176, 452, .24, koffert({ merke: "" })) + g(510, 508, .94, figur("nuala", { v: [-50, -190], munn: "ler" })), "Et langt, hvitt hus med rød dør og skiltet Curlew House ligger ved havet. En gutt i oransje genser og moren hans kommer opp stien. Ei eldre dame i lilla jakke vinker. Ei jente sitter på et steingjerde sammen med en oransje katt.", 1000);
  const tavla = () => fig(620, 226, r(0, 0, 620, 226, KREM) + g(30, 14, 1, nokkeltavle([7])), "Ei tavle av tre med sju kroker. Nøklene fra 1 til 6 henger på plass. Kroken til nummer 7 er tom.", 620);
  const tomlinje = () => { const L = [["Date", 24], ["Name", 200], ["Home", 432], ["Room", 598], ["Checked out", 690]], q = [["28 Sept 1986", "Tom and Mary Daly", "Cork", "4", "2 Oct 1986"], ["1 Oct 1986", "Erik Holm", "Denmark", "2", "6 Oct 1986"], ["3 Oct 1986", "Ruth Calloway", "London", "7", ""], ["9 Oct 1986", "The Hughes family", "Wales", "5", "12 Oct 1986"]];
    return fig(860, 250, r(0, 0, 860, 250, BOK) + r(8, 8, 844, 234, "#fdf8ea", 4) + r(8, 138, 844, 42, "#f6e3b0") + L.map(([t, x]) => tx(x, 42, t, { s: 19, a: "start", f: BOK, v: 800 })).join("") + s("M20 54H840", BOK, 2.4) + q.map((l, i) => l.map((t, j) => tx(L[j][1], 84 + i * 42, t, { s: 20, a: "start", v: i === 2 ? 700 : 500 })).join("") + s(`M20 ${96 + i * 42}H840`, "#d8c9a4", 1.4)).join("") + s("M692 164H836", DOR, 3, 'stroke-dasharray="7 7"'), "Fire linjer i gjesteboka fra høsten 1986. Alle har en dato under Checked out, unntatt linjen til Ruth Calloway fra London, rom 7. Hun kom 3. oktober 1986.", 860); };
  const paogi = () => { const buss = r(0, 0, 330, 128, SJO, 16) + r(18, 20, 294, 58, "#d9ecf1", 6) + [90, 166, 240].map(x => s(`M${x} 20V78`, SJO, 6)).join("") + [66, 262].map(x => c(x, 130, 24, MORK) + c(x, 130, 10, "#c9cfd8")).join(""), bil = p("M0 64C2 44 30 38 56 36L88 4H188L222 38C250 42 262 50 262 76V94H0Z", DOR) + p("M72 36L96 13H134V38ZM144 13H182L206 38H144Z", "#d9ecf1") + [58, 204].map(x => c(x, 94, 22, MORK) + c(x, 94, 9, "#c9cfd8")).join("");
    return fig(860, 300, r(0, 0, 424, 300, "#e2eef1", 12) + r(436, 0, 424, 300, "#f8e4dd", 12) + g(48, 92, 1, buss) + klipp(r(66, 112, 294, 58, "#000"), g(112, 262, .56, figur("aoife")) + g(196, 262, .56, figur("sivert")) + g(276, 292, .52, figur("thandi"))) + g(516, 124, 1, bil) + klipp(r(612, 137, 38, 25, "#000"), g(631, 158, .42, hode(FOLK.nuala))) + klipp(r(660, 137, 58, 25, "#000"), g(686, 158, .42, hode(FOLK.ragnhild))) + tx(212, 50, "get on · get off", { s: 30, f: SJO, v: 800 }) + tx(648, 50, "get in · get out of", { s: 30, f: DOR, v: 800 }) + tx(212, 284, "bus, train, plane, boat", { s: 22 }) + tx(648, 284, "car, taxi", { s: 22 }), "Til venstre en buss der folk står oppreist: get on, get off. Det gjelder også train, plane og boat. Til høyre en bil der folk må bøye hodet: get in, get out of. Det gjelder også taxi.", 860); };
  const reisekart = () => F.kart("europa", { utsnitt: [51, -12, 68.6, 19], farg: { IE: "gronn", NO: "bla" }, punkt: [["Bodø", 67.28, 14.4], ["Oslo", 59.91, 10.75], ["Dublin", 53.35, -6.26], ["Westport", 53.8, -9.52]], linje: [{ p: [[67.28, 14.4], [59.91, 10.75]], pil: true, farge: "rod" }, { p: [[59.91, 10.75], [53.35, -6.26]], pil: true, farge: "rod" }], alt: "Kart over Nordvest-Europa. En pil går fra Bodø til Oslo og videre til Dublin i Irland. Westport ligger på vestkysten av Irland." });
  const vaerrad = () => fig(900, 260, [["wind", "windy", (x) => s(`M${x - 46} 84h70q20 0 20 -18t-18 -18q-14 0 -16 12M${x - 60} 104h108M${x - 40} 124h60q18 0 18 16t-16 16q-12 0 -14 -10`, SJO, 7)], ["fog", "foggy", (x) => s([62, 84, 106, 128].map((y, i) => `M${x - 56 + i % 2 * 16} ${y}h96`).join(""), "#97a3ad", 11)], ["storm", "stormy", (x) => sky(x, 90, .95, "#5b6874") + p(`M${x + 4} 96L${x - 20} 134H${x - 2}L${x - 12} 164L${x + 24} 122H${x + 6}L${x + 20} 96Z`, LAMPE)], ["ice", "icy", (x) => s([0, 60, 120].map(a => { const q = a * Math.PI / 180, X = 46 * Math.cos(q), Y = 46 * Math.sin(q); return `M${rd(x - X)} ${rd(104 - Y)}L${rd(x + X)} ${rd(104 + Y)}`; }).join(""), "#5b9bb8", 7) + s([0, 60, 120, 180, 240, 300].map(a => { const q = a * Math.PI / 180, P = (R, d) => `${rd(x + R * Math.cos(q + d))} ${rd(104 + R * Math.sin(q + d))}`; return `M${P(42, .36)}L${P(28, 0)}L${P(42, -.36)}`; }).join(""), "#5b9bb8", 5)], ["sun", "sunny", (x) => c(x, 104, 28, LAMPE) + s([...Array(8)].map((_, i) => { const q = i * Math.PI / 4; return `M${rd(x + 39 * Math.cos(q))} ${rd(104 + 39 * Math.sin(q))}L${rd(x + 54 * Math.cos(q))} ${rd(104 + 54 * Math.sin(q))}`; }).join(""), LAMPE, 6)]].map(([a, b, f], i) => { const x = 90 + i * 180; return r(x - 84, 6, 168, 248, i % 2 ? "#eef3f2" : "#f8f3e4", 12) + f(x) + tx(x, 202, a, { s: 25, v: 550 }) + tx(x, 236, b, { s: 28, f: FAG, v: 800 }); }).join(""), "Fem par: wind og windy, fog og foggy, storm og stormy, ice og icy, sun og sunny.", 900);
  const toFugler = () => fig(860, 330, hav(860, 330, 210, { oyer: false }) + p("M-10 250C120 226 300 232 430 262C470 272 480 330 480 340H-10Z", "#cdb98a") + spove(160, 290, 1.36, { nebb: true }) + lom(650, 262, 1.25) + tx(300, 60, "curlew", { s: 28, a: "start" }) + tx(300, 88, "storspove", { s: 21, a: "start", v: 550 }) + tx(560, 60, "great northern diver", { s: 28, a: "start" }) + tx(560, 88, "islom", { s: 21, a: "start", v: 550 }), "Til venstre en storspove med langt, buet nebb. Den står på stranda. Til høyre en islom i vinterdrakt. Den svømmer.", 860);
  const kroppen = () => { const L = [["head", 500, 60, 402, 84], ["shoulder", 500, 130, 412, 152], ["elbow", 500, 196, 460, 190], ["wrist", 500, 256, 450, 244], ["thumb", 500, 316, 456, 262], ["neck", 262, 100, 360, 135], ["chest", 262, 176, 352, 188], ["stomach", 262, 246, 352, 246], ["knee", 262, 340, 338, 346], ["ankle", 262, 414, 338, 406]];
    return fig(860, 450, r(0, 0, 860, 450, "#eef4f1") + g(362, 438, 1.66, figur("sivert", { h: [52, -110], v: [-50, -106] })) + r(430, 238, 24, 14, "#fff", 4, `stroke="#c9cfd8" stroke-width="1.5"`) + L.map(([t, x, y, X, Y]) => { const h = x > 362; return s(`M${h ? x + 6 : x - 6} ${y - 7}L${X} ${Y}`, MORK, 2.4) + c(X, Y, 4, DOR) + tx(h ? x + 12 : x - 12, y, t, { s: 25, a: h ? "start" : "end" }); }).join("") + r(634, 56, 214, 336, "#fff", 10, `stroke="${SJO}" stroke-width="2.4"`) + tx(741, 94, "Inside you", { s: 22, f: SJO, v: 800 }) + ["brain – hjerne", "heart – hjerte", "lungs – lunger", "bones – knokler", "muscles – muskler", "skin – hud"].map((t, i) => tx(652, 138 + i * 46, t, { s: 20, a: "start", v: 600 })).join(""), "Sivert med navn på kroppsdeler: head, neck, shoulder, chest, elbow, stomach, wrist, thumb, knee, ankle. Ved siden av: brain, heart, lungs, bones, muscles, skin.", 860); };
  const kofferten = () => fig(860, 380, r(0, 0, 860, 380, "#e9dfcc") + r(0, 300, 860, 80, "#b98a5a") + g(50, 180, 1.1, koffert({ aapen: true, inni: lue(92, -6, .86) + vott(188, -4, .86) + g(258, -96, 1, r(-34, 0, 80, 98, "#5a7d55", 4) + r(-34, 0, 10, 98, "#456342") + r(40, 6, 4, 86, "#fff") + spove(12, 72, .3)) })) + g(530, 60, .92, kassett("songs, Oct 86")) + g(560, 232, 1, r(0, 0, 150, 108, "#8a3f3a", 5) + r(0, 0, 16, 108, "#6d2f2b", 4) + r(108, -3, 12, 114, "#2b3040") + tx(62, 60, "R. C.", { s: 22, f: "#fbe9c2" })) + [["a woollen hat", 132, 350], ["a mitten", 260, 350], ["a bird book", 390, 350], ["a cassette", 650, 46], ["a notebook", 778, 356]].map(([t, x, y]) => tx(x, y, t, { s: 21 })).join(""), "En åpen koffert med ei rød strikkelue, en blå vott og ei fuglebok. Ved siden av ligger en kassett merket songs, Oct 86, og ei notatbok med strikk rundt.", 860);
  const verktoyfoto = () => fig(860, 230, [["press play", "trykk på avspilling", MORK, x => p(`M${x - 18} 64V108L${x + 22} 86Z`, "#fff")], ["rewind", "spole tilbake", SJO, x => p(`M${x + 24} 64V108L${x} 86ZM${x} 64V108L${x - 26} 86Z`, "#fff")], ["record", "ta opp", DOR, x => c(x, 86, 20, "#fff")], ["turn it up", "skru opp lyden", BOK, x => s(`M${x} 108V68M${x - 17} 82L${x} 65L${x + 17} 82`, "#fff", 9)], ["turn it off", "slå av", "#5b6374", x => r(x - 19, 67, 38, 38, "#fff", 4)]].map(([a, b, f, t], i) => { const x = 88 + i * 171; return r(x - 48, 38, 96, 96, f, 18) + t(x) + tx(x, 172, a, { s: 24 }) + tx(x, 200, b, { s: 18, v: 550 }); }).join(""), "Fem knapper: press play, rewind, record, turn it up, turn it off.", 860);
  const ordtre = () => { const L = [["helpful", 150, 74, SJO], ["helpless", 710, 74, DOR], ["helper", 116, 196, BOK], ["unhelpful", 744, 196, DOR], ["helpfully", 430, 40, SJO]]; return fig(860, 300, r(0, 0, 860, 300, "#f4f0e2") + s("M430 292V206M430 220C330 210 230 220 196 200M430 214C540 206 610 220 664 200M430 206C360 150 260 140 200 92M430 206C500 150 600 140 660 92M430 206V62", TRE, 9) + r(350, 214, 160, 58, FAG, 12) + tx(430, 255, "help", { s: 36, f: "#fff", v: 800 }) + L.map(([t, x, y, f]) => r(x - 92, y - 32, 184, 52, "#fff", 10, `stroke="${f}" stroke-width="3"`) + tx(x, y + 5, t, { s: 27, f })).join(""), "Et tre med help i stammen. På greinene står helper, helpful, helpfully, helpless og unhelpful.", 760); };
  return ut([
{ navn: "The Guest Book", f: aapning(), laer: ["Bruke ord om reiser, natur, helse, musikk og skjermer i hele setninger", "Velge riktig småord: <by train, on foot, arrive at, get off>", "Lage nye ord av ord du kan fra før: <help, helpful, unhelpful>", "Se hvor engelsk dukker opp i ditt eget liv"], inn: [
  "Vil du høre engelsk fra hele verden, kan du reise jorda rundt. Eller du kan sette deg i resepsjonen på et lite gjestehus og vente. Da kommer verden til deg.\n\nSivert Moe er elleve år og kommer fra Bodø. Moren hans er biolog, og denne høsten skal hun telle fugler på vestkysten av Irland. Sivert blir med. Fra august til jul skal de bo på Curlew House i den lille bygda Portnarone.",
  { f: rollekort([["sivert", "Sivert Moe, 11", "Har notatbok i lomma. Skriver opp alt som er rart med engelsk.", "“I collect words.”"], ["aoife", "Aoife Keane, 11", "Bor annenhver uke hos moren sin i nabobygda, men er på Curlew House nesten hver dag likevel.", "“Say EE-fa. It isn't hard.”"], ["nuala", "Nuala Keane, 71", "Farmoren til Aoife. Har drevet gjestehuset siden 1979.", "“You're very welcome.”"], ["declan", "Declan Keane, 42", "Faren til Aoife. Lager frokosten og reparerer alt som er ødelagt.", "“I'll fix that tomorrow.”"], ["ragnhild", "Ragnhild Moe, 43", "Moren til Sivert. Teller fugler, også når hun spiser.", "“Shh! Listen!”"], ["pat", "Pat Moran, 83", "Kjørte fiskebilen i førti år. Kjenner alle veier og alle historier.", "“Did I tell you about …?”"]]), t: "Noen av folkene du møter i boka." },
  { tab: [["Navn", "Slik sier du det", "Slik sier du det", "Navn"], ["Aoife", "/II-fa/", "/KØR-lju/", "<curlew>"], ["Nuala", "/NU-la/", "/port-na-ROUN/", "Portnarone"], ["Declan", "/DEKK-lan/", "/MEI-ou/", "Mayo"]], t: "I Irland er både irsk og engelsk offisielle språk. Aoife, Nuala og Portnarone er irske navn, og derfor skrives de på en måte som ser uvant ut. <Curlew> er engelsk og betyr storspove." },
  { visste: "Navnet Portnarone finnes bare i denne boka, men det er bygd opp som mange ekte irske stedsnavn. <Port> kan bety havn, og <rón> er sel: selhavna. Ord for sted ligger ofte gjemt i navn, på irsk som på norsk. Tenk på Sandvika og Fiskebøl.", navn: "Tea break" }
], del: [
  { navn: "På vei til Portnarone", ferd: ["e6-reise"], km: "KM13357 KM13358 KM13363", antall: [1, 1, 2, 1, 1], inn: [
    Les("The last stop", "Fortellingen om <Room Seven>, del 1. Lørdag 22. august 2026.", `The train to Westport was almost empty. Sivert looked out of the window. First there were houses, then there were fields, and then there was only rain.

      “Is this the last stop?” he asked.

      “It is,” said Mum. “After this there's only the sea.”

      Nuala was waiting on the platform in a purple cardigan. She was holding a sign with their names on it, although nobody else got off the train. “You're very welcome to Mayo,” she said, and she took the heaviest suitcase before anybody could stop her.

      The road to Portnarone was narrow, with stone walls on both sides. Nuala drove in the middle of it and talked all the way. After an hour they arrived at a long white house with a red door. A girl in yellow shoes was sitting on the wall next to an orange cat.

      “I'm Aoife,” she said, “and this is Breakfast. He arrives every morning at seven, and he never pays.”

      Inside, seven hooks hung behind the desk. There were keys on six of them.

      “Where's number seven?” asked Sivert.

      “Room seven is taken,” said Nuala, and she opened a big green book. “Everybody who stays here writes in this. You write once when you check in and once when you check out. You may write whatever you like, as long as it's true.”

      While Mum was looking for a pen, Sivert turned the old pages. Names, towns, dates. Every line had two dates. Every line except one.

      “There's something missing here,” he said.

      Nuala looked at the line for a long time.

      “Nothing is missing,” she said. “She hasn't checked out yet.”`, "almost = nesten; field = åker, jorde; platform = perrong; cardigan = strikkejakke; sign = skilt; although = selv om; heaviest = tyngst; suitcase = koffert; narrow = smal; stone wall = steingjerde; hook = krok; desk = skranke, pult; taken = opptatt; whatever = hva som helst; as long as = så lenge; except = unntatt"),
    { f: tomlinje(), t: "Linjen Sivert fant." },
    Spm(["Hvorfor er det litt morsomt at Nuala står med et skilt med navnene deres på?", "Det er ingen andre som går av toget, så hun kunne ikke ta feil av dem."], ["Hvilken regel har Nuala for gjesteboka?", "Du kan skrive hva du vil, så lenge det er sant."], ["Hvor lenge er det siden Ruth Calloway sjekket inn, når Sivert leser linjen?", "Nesten førti år. Hun kom 3. oktober 1986, og Sivert leser det 22. august 2026."]),
    { f: tavla(), t: "<“Room seven is taken,”> sa Nuala. Hvem har nøkkelen?" },
    "### Småordene på reise\n\nPå norsk reiser du **med** tog. På engelsk reiser du **by** <train>. Det er de små ordene det er lettest å bomme på når du snakker om å reise, så lær dem sammen med ordet de hører til.",
    { tab: [["Slik reiser du", "Dit du kommer", "Hvor du er"], ["<**by** train, **by** bus, **by** car, **by** boat>", "<arrive **in** Ireland, **in** Dublin>", "<**at** the airport, **at** the station>"], ["<**on** foot> (til fots)", "<arrive **at** the hotel, **at** the airport>", "<**on** holiday, **on** the platform>"]], t: "Land og byer får <in>. Steder du kan peke på som et punkt, får <at>." },
    { f: paogi(), t: "Kan du gå oppreist inn i det, sier du <get on>. Må du bøye hodet, sier du <get in>." },
    { eks: "Skriv på engelsk: «Vi kom til Dublin med fly, og så gikk vi av bussen ved museet.»", los: ["«Kom til Dublin»: <arrive>. Dublin er en by, så det blir <**in**>. Aldri <to>: <We arrived in Dublin>", "«Med fly»: <**by** plane>", "«Gikk av bussen»: Bussen kan du stå oppreist i, altså <**get off**>. I fortid: <got off the bus>", "«Ved museet»: et punkt på kartet, så det blir <**at**>.", "<We arrived in Dublin by plane, and then we got off the bus at the museum.>"] },
    { feil: "<We arrived to London on Friday. We travelled with train. I lost the bus.>", rett: "<We arrived **in** London on Friday. We travelled **by** train. I **missed** the bus.>\n\n<Lose> er å miste noe så du ikke finner det igjen. Kommer du for sent til bussen, sier du <miss>.", navn: "Wrong key" },
    { f: reisekart(), t: "Først fly fra Bodø til Dublin med bytte i Oslo, og så tog tvers over Irland. Westport er siste stopp." },
    "### Trip, journey og travel\n\nNorsk klarer seg med ordet *reise*. Engelsk har flere, og de kan ikke byttes om:\n\n- <**trip**>: en tur, fram og tilbake. <Our trip to Galway was great.>\n- <**journey**>: selve strekningen, fra ett sted til et annet. <The journey takes three hours.>\n- <**flight**>: en flyreise. <Our flight was delayed.>\n- <**travel**>: nesten alltid et verb. <I love to travel. We travelled all night.>",
    { f: ark("Departures", [["09:15", "Galway", "on time"], ["10:40", "Belfast", "delayed 25 min"], ["11:05", "London", "cancelled"], ["11:50", "Cork", "gate 14"]], { f: MORK }), t: "<On time> = i rute, <delayed> = forsinket, <cancelled> = innstilt. Tavla er et eksempel." },
    { snakk: "Den ene er reisende, den andre jobber i skranken. Bruk tavla over. Bytt etterpå.\n\n- <Excuse me. When does the bus to Belfast leave?>\n- <It's delayed. It leaves at …>\n- <How long does the journey take?>\n- <It takes about … hours.>\n- <Where do I get off?>\n- <Get off at the last stop, please.>", navn: "Rollespill" },
    { f: gjest({ dato: "14 July 2018", navn: "Marcus Hill", fra: "Columbus, Ohio, USA", flagg: "US", rom: 3, tekst: "What a wonderful vacation! Nuala told me to put my bags in the boot, and I looked at my shoes for a long time. She meant the trunk of the car. Then I asked for the elevator. “We have stairs,” she said, “and they're free.” My favorite color is now green.", ord: "Marcus skriver amerikansk: <vacation, trunk, elevator>, og <favorite color> uten u. Britisk og irsk engelsk har <holiday, boot, lift, favourite colour>." }) },
    { f: toland([["holiday", "vacation", "ferie"], ["lorry", "truck", "lastebil"], ["lift", "elevator", "heis"], ["boot", "trunk", "bagasjerom"], ["petrol", "gas", "bensin"], ["pavement", "sidewalk", "fortau"]]), t: "Blått felt: britisk og irsk. Rødt felt: amerikansk. Begge er riktige, men velg én av dem når du skriver." },
    { regel: "<By> + kjøretøy. <On foot, on holiday>.\n\n<Arrive in> + land eller by. <Arrive at> + bygning eller sted. Aldri <arrive to>.\n\n<Get on, get off>: buss, tog, fly, båt. <Get in, get out of>: bil.", navn: "Master key" }
  ], oppg: [
    O(1, "Fyll inn <by, on, in> eller <at>. Bruk hvert ord én gang.\n\na) We went to school ____ foot. b) They travelled ____ boat. c) She arrived ____ Ireland yesterday. d) I'll meet you ____ the station.", "a) <on> b) <by> c) <in> d) <at>"),
    Par(1, "Finn ordene som hører sammen.", [["<suitcase>", "koffert"], ["<departure>", "avgang"], ["<arrival>", "ankomst"], ["<luggage>", "bagasje"], ["<abroad>", "i utlandet"]]),
    O(2, "<Trip, journey, flight> eller <travel>? Bruk hvert ord én gang.\n\na) The ____ from Oslo to Dublin was delayed. b) My aunt likes to ____ alone. c) We went on a school ____ to the farm. d) The ____ takes two hours by train.", "a) <flight> b) <travel> c) <trip> d) <journey>"),
    O(3, "Read the text and find four mistakes. Rewrite it correctly.\n\n<We went to Wales with car. We arrived to the hotel at six. My brother got in the train in the wrong town, and I lost the last bus.>", "<We went to Wales **by** car. We arrived **at** the hotel at six. My brother got **on** the train in the wrong town, and I **missed** the last bus.>", { linjer: 4, bred: true }),
    O(4, "Rewrite the message in British English: <We're on vacation! The elevator is broken, so we took the stairs. A truck is blocking the sidewalk.>", "<We're on **holiday**! The **lift** is broken, so we took the stairs. A **lorry** is blocking the **pavement**.>", { linjer: 3 }),
    W(5, "Write a guest book entry for Curlew House. Tell Nuala how you got there, how long the journey took, and one thing that went wrong. Use at least six travel words.", 7, "<We flew from Bergen to Dublin. The flight was delayed, so we missed our train. The next one was crowded, and I sat on my suitcase. When we arrived in Westport, it was dark. We got off, but my dad's bag didn't. The journey took eleven hours. We slept like logs.>")
  ] },

  { navn: "Wild weather", ferd: ["e6-natur"], km: "KM13357 KM13361", antall: [1, 1, 1, 1, 1], inn: [
    "Den første uka gikk moren til Sivert ut klokka seks hver morgen med kikkert, termos og blyant. Den fjerde dagen ble Sivert med. Her er en side fra dagboka hennes. Hun skriver på engelsk, for dagboka skal leses av irske biologer også.",
    Les("Field notes, week one", "Fra feltdagboka til Ragnhild Moe.", `**Wednesday 26 August.** It's foggy, and I can hear more than I can see. A curlew is calling from the bog: *cur-lee, cur-lee.* It sounds like somebody who is asking a question again and again.

      **Thursday 27 August.** Heavy rain and strong wind. I counted nine wet cows and one wet biologist. The river has become a brown waterfall. In the afternoon there was thunder, and Breakfast hid in my boot.

      **Friday 28 August.** Sunny and calm! There were 214 curlews on the beach at low tide. Most of them come here from the north in late summer and stay until spring. Maybe some of them left Norway on the same day as us.

      But only a few curlews build their nests in Ireland now. In the 1980s there were thousands of pairs. When people counted them in 2021, there were only about a hundred. The birds need wet, quiet places, and many of those places have become forests or fields. The curlew is not just rare here. It's endangered.

      Aoife's grandmother says that an evening without a curlew is like a house without a clock. You don't notice the sound until it stops.`, "field notes = notater fra naturen; bog = myr; again and again = om og om igjen; waterfall = foss; thunder = torden; hide – hid = gjemme seg – gjemte seg; calm = stille, rolig; low tide = lavvann, fjære; nest = reir; pair = par; quiet = stille; rare = sjelden; endangered = truet; notice = legge merke til"),
    { f: toFugler(), t: "To fugler du kan se fra stranda i Portnarone om vinteren." },
    Spm(["Hvorfor er storspova truet i Irland?", "Den trenger våte og stille steder å hekke på, og mange av dem er blitt til skog eller dyrket mark."], ["Ragnhild teller 214 spover på stranda. Hvordan kan arten likevel være truet i Irland?", "De fleste er vintergjester som kommer nordfra. Det er de som bygger reir i Irland, det er få igjen av."], ["Hva mener Nuala med «et hus uten klokke»?", "Lyden er så vanlig at du ikke tenker på den, men du merker det når den blir borte."]),
    "### Fra ting til vær\n\n<Fog> er tåke. <Foggy> er tåkete. Ofte lager engelsk et adjektiv om været ved å henge <-y> på navnet på tingen. Norsk gjør det samme med -ete og -ig: tåke, tåkete. Vind, vindig.",
    { f: vaerrad(), t: "<Fog> og <sun> dobler siste bokstav. <Ice> mister e-en." },
    { tab: [["Setningen begynner med", "Da trenger du", "Eksempel"], ["<It is>", "adjektivet på <-y>", "<It's windy. It was foggy.>"], ["<There is, there was>", "navnet på tingen", "<There's a strong wind. There was thick fog.>"], ["<It is … -ing>", "et verb", "<It's raining. It's snowing.>"]] },
    { feil: "<It's much wind today. It is fog. There came strong rain. It was ten grades.>", rett: "<It's very **windy** today. It's **foggy**. We had **heavy** rain. It was ten **degrees**.>\n\n<Grades> er karakterer på skolen.", navn: "Wrong key" },
    "### Sterk vind, tungt regn\n\nPå norsk kan både vind, regn og trafikk være *kraftig* eller *tett*. På engelsk har hver ting sitt faste adjektiv. Slike ord som liker å stå sammen, kalles **kollokasjoner**.",
    { tab: [["<strong>", "<heavy>", "<thick>", "<deep>"], ["<strong wind>", "<heavy rain>", "<thick fog>", "<deep snow>"], ["<strong coffee>", "<heavy traffic>", "<thick ice>", "<a deep valley>"]] },
    "### Ord som ligner på norske\n\nMange ord om vær og natur ligner på de norske. Det er ikke tilfeldig. Engelsk og norsk er i slekt, og i vikingtiden bodde det mange nordboere på De britiske øyer og i Irland. Ord som <sky>, <window> (vindauga, *vindøye*) og <egg> tok engelsk rett fra norrønt. Byen Waterford i Irland het *Veðrafjǫrðr* på norrønt, og siste del av navnet er ordet *fjord*.",
    { tab: [["Engelsk", "Norsk", "Pass på"], ["<storm, wind, land, grass>", "storm, vind, land, gress", "Samme betydning. Uttalen er ulik."], ["<sky>", "himmel", "Ikke *sky*. Den heter <cloud>."], ["<sea>", "hav, sjø", "<Lake> er innsjø. <Ocean> er verdenshav."], ["<wood>", "tre, ved, liten skog", "Et tre som vokser, heter <tree>."], ["<bee>", "bie", "<Bear> /bær/ er bjørn."]] },
    { snakk: "**Værmelding.** Du er værmelder på irsk radio. Meld været for tre dager, med fakter. Den andre gjetter hva man må ha på seg.\n\n- <Good morning! On Monday there will be thick fog and light rain.>\n- <I'll need my raincoat and a map.>", navn: "To og to" },
    { f: gjest({ dato: "3 May 2013", navn: "Isla Fraser", fra: "Glasgow, Scotland", flagg: "GB-SCT", rom: 2, tekst: "It was dreich on Monday and dreich on Tuesday. On Wednesday it was so dreich that we stayed in and played cards wi' the cat. On Thursday the sun came out, and I forgave everything. A wee miracle.", ord: "<Dreich> /drikh/ er skotsk for grått, vått og trist vær. <Wee> betyr liten, og det brukes både i Skottland og Irland. Skottland har flere språk enn engelsk: skotsk (<Scots>) og skotsk gælisk." }) },
    { regel: "<It's> + ord på <-y>: <It's sunny.>\n\n<There's> + ting: <There's a storm coming.>\n\n<Heavy rain>, men <strong wind>.", navn: "Master key" }
  ], oppg: [
    O(1, "Lag adjektiv om været.\n\na) wind → ____ b) cloud → ____ c) rain → ____ d) fog → ____ e) ice → ____", "a) <windy> b) <cloudy> c) <rainy> d) <foggy> e) <icy>"),
    Sorter(2, "Sorter ordene.", { "Dyr": ["<squirrel>", "<owl>", "<wolf>"], "Landskap": ["<valley>", "<desert>", "<river>"], "Vær": ["<thunder>", "<fog>", "<lightning>"] }),
    O(2, "Fyll inn <strong, heavy, thick> eller <deep>. Bruk hvert ord én gang.\n\na) There was ____ traffic in Dublin. b) Dad likes ____ coffee. c) We couldn't see the sea because of the ____ fog. d) The dog disappeared in the ____ snow.", "a) <heavy> b) <strong> c) <thick> d) <deep>"),
    O(3, "Skriv på engelsk.\n\na) Det var tåke i går. b) Det kommer til å bli kraftig regn. c) Det er fem grader, og sola skinner.", "a) <It was foggy yesterday.> eller <There was fog yesterday.> b) <There will be heavy rain.> eller <We're going to have heavy rain.> c) <It's five degrees, and the sun is shining.>", { linjer: 4 }),
    O(4, "Read Ragnhild's field notes again. Are the sentences true or false? Correct the false ones.\n\na) The weather was calm on Thursday. b) Most of the curlews on the beach stay all year. c) About a hundred pairs were counted in 2021.", "a) <False. There was heavy rain, strong wind and thunder.> b) <False. Most of them come in late summer and stay until spring.> c) <True.>", { linjer: 4 }),
    W(5, "Keep field notes for three days. Write the date, the weather, one animal or plant, and one sound. Use at least one collocation and one word that ends in <-y>.", 0, "<Monday 5 October. It's cloudy and very windy. I saw a squirrel on our fence. It looked at me and dropped its nut. I can hear the wind in the big tree.>")
  ] },

  { navn: "What's the matter?", ferd: ["e6-helse"], km: "KM13357 KM13358", antall: [1, 1, 1, 1, 1], inn: [
    "Lørdag 5. september lærte Sivert et nytt ord: <seaweed>. Det betyr tang, og det er glatt. En time etterpå satt han hos <Dr Byrne> i Portnarone og lærte tre til: <sprain> (forstuing), <bandage> (bandasje) og <plaster> (plaster).",
    ...pratDel([["lege", "Come in, sit down. What's the matter?", "Hva er i veien?"], ["sivert", "I slipped on the rocks. My wrist hurts.", "Jeg skled på steinene. Håndleddet mitt gjør vondt."], ["lege", "Oh dear. Can you move your fingers? Good. Does it hurt when I press here?"], ["sivert", "Ow! Yes, it does."], ["lege", "It isn't broken. You've got a sprain, and you've got a cut on your knee. I'll put a bandage on your wrist and a plaster on your knee."], ["sivert", "Can I go swimming?"], ["lege", "Not this week. You should rest your arm and keep it high. Come back if it gets worse. Have you got a headache?"], ["sivert", "No. But I feel a bit dizzy.", "Men jeg er litt svimmel."], ["lege", "When did you last eat?"], ["sivert", "Um … yesterday?"], ["lege", "Then you should have some soup. That's the best medicine in Mayo. Get well soon!", "God bedring!"]], 5),
    Spm(["Er armen brukket?", "Nei. Den er forstuet."], ["Hvorfor er Sivert svimmel?", "Mest sannsynlig fordi han ikke har spist siden dagen før."], ["Hvilke to ord bruker legen når hun gir råd?", "<You should>."]),
    { f: kroppen(), t: "<Finger> er bare de fire lange fingrene for mange. Tommelen heter <thumb>, og b-en er stum." },
    "### Vondt på to måter\n\nPå norsk *har* vi vondt i alt mulig. På engelsk kan du si det på to måter:",
    { tab: [["<My … hurts>", "<I've got a …>"], ["<My knee hurts.>", "<I've got a headache.> /HEDD-eik/"], ["<My feet hurt.> (to føtter: ingen s)", "<I've got a sore throat.> (vondt i halsen)"], ["<My stomach hurts.>", "<I've got a cough, a fever, a cold.>"]], t: "<I've got a cold> = jeg er forkjølet. <I'm cold> = jeg fryser." },
    { feil: "<I have hurt in my head. I am cold, so my nose is running. My foots hurts. I broke the arm.>", rett: "<I've got a **headache**. I've got **a** cold, so my nose is running. My **feet hurt**. I broke **my** arm.>\n\nOm kroppen sier engelsk nesten alltid hvem som eier den: <my arm, her head, his teeth>.", navn: "Wrong key" },
    "### Gode råd\n\nSpør først. Så sier du hva du syns den andre bør gjøre, med <should> og grunnformen av verbet.",
    { tab: [["Spør", "Svar", "Gi råd", "Avslutt"], ["<What's the matter?>", "<I've got a fever.>", "<You should stay in bed.>", "<Get well soon!>"], ["<What's wrong?>", "<I feel sick.>", "<You should drink some water.>", "<Take care!>"], ["<Are you all right?>", "<I cut my finger.>", "<You should wash it first.>", "<I hope you feel better.>"]] },
    { eks: "Aoife har hatt vondt i halsen i tre dager. Skriv hva Sivert kan si: ett spørsmål, ett råd og en hyggelig avslutning.", los: ["Spørsmålet: <What's the matter, Aoife?>", "Rådet, med <should> + grunnform uten <to>: <You **should see** a doctor.> Altså ikke <should to see>.", "Avslutningen: <Get well soon!>"] },
    "### Kroppen din i tall\n\nLes teksten og finn ut hva tallene handler om.",
    Les("You, by numbers", "En liten faktatekst.", `Your heart is a muscle, and it never takes a break. It beats around 100,000 times a day. When you run, it works harder, because your muscles need more oxygen.

      A baby is born with more bones than an adult. Some of them grow together, and most adults have 206. The smallest ones are inside your ears.

      Your skin is your body's biggest organ. It keeps water in and germs out, and when you cut yourself, it repairs itself.

      Your brain is busy when you're asleep. It sorts what you learned during the day. That's one reason why children your age should sleep between nine and twelve hours every night.`, "beat = slå; around = omtrent; adult = voksen; organ = organ; germ = bakterie eller virus; repair = reparere; busy = travel; asleep = i søvn; reason = grunn"),
    { snakk: "**Doktor Dårligråd.** Den ene er pasient, den andre er verdens dårligste lege. Først kommer et tåpelig råd, så et ordentlig.\n\n- <Doctor, I've got a terrible cough.>\n- <You should shout louder than the cough!>\n- <Really?>\n- <No. You should drink something warm and rest.>", navn: "Rollespill" },
    { f: gjest({ dato: "22 August 2009", navn: "Grace Santos", fra: "Manila, the Philippines", flagg: "PH", rom: 5, tekst: "I'm a nurse in Galway, so I came here to sleep. I slept for eleven hours! Then I looked for the comfort room and walked into the kitchen. Thank you for the breakfast, and thank you for not laughing.", ord: "Engelsk og filipino er de offisielle språkene på Filippinene. <Comfort room> (CR) er det vanlige ordet der for toalett. Sivert har begynt på en liste over ord for toalett i gjesteboka." }) },
    { f: toland([["plaster", "Band-Aid", "plaster"], ["chemist's", "drugstore", "apotek"], ["ill", "sick", "syk"], ["tummy", "belly", "mage"]]), t: "<I feel sick> betyr i Storbritannia oftest at du er kvalm. I USA betyr det ofte bare at du er syk." },
    { regel: "<What's the matter?> · <I've got a headache.> · <My knee hurts.> · <You should rest.> · <Get well soon!>\n\n<A headache, a fever, a cold, a cough>: Husk <a>.", navn: "Master key" },
    { visste: "Er det noe som gjør deg utrygg hjemme eller ute, kan du ringe Alarmtelefonen for barn og unge på **116 111**, hele døgnet. Det er gratis. Er det fare for livet, ringer du 113. I Irland er nødnummeret **112** eller 999.", navn: "Tea break" }
  ], oppg: [
    O(1, "Skriv <hurt> eller <hurts>.\n\na) My elbow ____. b) My legs ____. c) Her throat ____. d) His feet ____.", "a) <hurts> b) <hurt> c) <hurts> d) <hurt>"),
    Par(2, "Finn rådet som passer.", [["<I've got a fever.>", "<You should stay in bed.>"], ["<I cut my thumb.>", "<You should put a plaster on it.>"], ["<I'm always tired.>", "<You should go to bed earlier.>"], ["<My tooth hurts.>", "<You should see a dentist.>"]]),
    Rekke(3, "Put the conversation in the right order.", ["<What's the matter?>", "<I fell off my bike.>", "<Oh dear. Where does it hurt?>", "<My shoulder hurts, and I've got a headache.>", "<You should see a doctor today.>", "<OK, I will. Thank you.>"]),
    O(3, "Hva handler tallene i <You, by numbers> om? Skriv én hel setning på engelsk til hvert tall.\n\na) 206 b) 100,000 c) nine to twelve", "a) <Most adults have 206 bones.> b) <Your heart beats around 100,000 times a day.> c) <Children should sleep nine to twelve hours every night.>", { linjer: 4 }),
    O(4, "Forklar forskjellen på engelsk eller norsk.\n\na) <I'm cold.> / <I've got a cold.> b) <I feel sick.> (i Storbritannia) / <I am ill.>", "a) <I'm cold> = jeg fryser. <I've got a cold> = jeg er forkjølet. b) <I feel sick> = jeg er kvalm. <I am ill> = jeg er syk."),
    W(5, "Write a dialogue between a doctor and a patient with a very unusual problem. At least ten lines. The doctor must ask three questions and give two pieces of advice.", 0, "<“What's the matter?” “My hair hurts, Doctor.” “Your hair? When did it start?” “When I put on my brother's hat.” “Is the hat too small?” “I don't know. I can't get it off.” “I see. You should relax, and you should hold on to the chair.” “Why?” “Because I'm going to pull.” “Ow! Oh. That's much better.”>")
  ] },

  { navn: "An old cassette", ferd: ["e6-spill"], km: "KM13357 KM13368 KM13355", antall: [1, 1, 1, 1, 1], inn: [
    "Tre ganger hadde Aoife spurt om de kunne få se rom sju. Den tredje gangen sukket Nuala, tørket hendene og fant fram et lite nøkkelknippe.\n\nSe på bildet før du leser.",
    { f: kofferten(), t: "Dette lå i kofferten på rom sju." },
    { snakk: "**Before you read.** Se på bildet, og gjett sammen.\n\n- <Whose things are these?>\n- <What was the weather like, do you think?>\n- <Which thing would you never leave behind?>\n- <How old is the cassette?>", navn: "To og to" },
    Les("Side A", "Fortellingen om <Room Seven>, del 2. Lørdag 19. september.", `The door of room seven was the smallest door in the house. Nuala opened it with a spare key.

      “I dust in here every Friday,” she said. “Somebody has to.”

      There was a bed, a chair and a window with a view of the sea. On the bed stood a brown suitcase with two letters on it: *R. C.*

      “You may look,” said Nuala, “but the notebook stays closed. It's somebody's diary, and nobody has given us permission to read it.”

      Aoife lifted out a red woollen hat, one blue mitten and a book about birds. Under the notebook lay something small and flat.

      “What's this?” asked Sivert.

      “A cassette,” said Nuala. “It's like a playlist, but you have to turn it over.”

      Aoife's dad found his old cassette player in the shed. They changed the batteries, put in the tape and pressed play. Nothing happened. Aoife turned up the volume. First there was only noise, like rain on a roof. Then somebody coughed, and a guitar began.

      *The road runs down to the edge of the bay,*
      *The wind has a story and nowhere to stay.*
      *There's a lamp in the window, a key on the hook,*
      *And a line for my name in a big green book.*

      *Leave a light on, leave a light,*
      *I'll be back again some night.*

      Then the guitar stopped. “That's all I've got,” said the voice on the tape, and she laughed. “I'll finish it one day. Good night, Portnarone.” *Click.*

      Nobody said anything for a while.

      “She wrote a song about this house,” said Sivert.

      “She sounds nice,” said Aoife. “But she doesn't sound like London. Not like the London on TV.”`, "spare key = ekstranøkkel; dust = tørke støv; view = utsikt; notebook = notatbok; diary = dagbok; permission = lov, tillatelse; lift = løfte; mitten = vott; turn over = snu; shed = skjul, uthus; volume = lydstyrke; noise = støy, bråk; cough = hoste; edge = kant; bay = bukt; for a while = en stund; sound like = høres ut som"),
    Spm(["Hvorfor får ikke Aoife og Sivert lese i notatboka?", "Det er dagboka til noen, og ingen har gitt dem lov."], ["Hvilke ting i sangen har du alt sett på Curlew House?", "Nøkkelen på kroken og den store, grønne boka. Veien, bukta og vinden kan du også ta med."], ["Hva legger Aoife merke til ved stemmen?", "At den ikke høres ut som om den kommer fra London, slik folk snakker på TV."]),
    "### Skru på, skru opp\n\nPå norsk *åpner* noen appen og *lukker* mobilen. På engelsk slår du ting av og på: <turn on, turn off>. Lyden skrur du opp og ned: <turn up, turn down>.",
    { f: verktoyfoto(), t: "Knappene på den gamle spilleren. De samme ordene brukes i dag, bare <rewind> er på vei ut." },
    { tab: [["På norsk", "<English>", "Ikke"], ["på mobilen, på nettet", "<**on** my phone, **on** the internet>", "<in the internet>"], ["spille et spill", "<**play** a game>", "<game a game>"], ["ta bilder", "<**take** photos>", "<make photos>"], ["gjøre en feil", "<**make** a mistake>", "<do a mistake>"], ["lade mobilen", "<**charge** my phone>", "<load my phone>"], ["dele et bilde", "<**share** a photo>", "<divide a photo>"], ["øve på trommer", "<**practise** the drums>", "<train the drums>"]] },
    { feil: "<Can you open the TV? The sound is too low, set it up. I am gaming a new game in the internet.>", rett: "<Can you **turn on** the TV? The sound is too low, **turn** it **up**. I'm **playing** a new game **on** the internet.>", navn: "Wrong key" },
    "### Engelsk i ditt eget liv\n\nEngelsk er ikke bare et skolefag. Du møter det i sanger, på pakker, i spill og på klær. Sivert målte det i en uke.",
    { f: F.soyler([["games", 6], ["music", 5], ["films", 4], ["school", 3], ["books", 1]], { over: true }), t: "Så mange timer hørte eller leste Sivert engelsk den siste uka i Bodø. Tallene er hans egne." },
    "Mange engelske ord har flyttet inn i norsk: *skate, tøff, jobb, streame*. Noen av dem har fått norske navn, og Språkrådet foreslår nye. <Hashtag> kan hete *emneknagg*, og <backup> kan hete *sikkerhetskopi*. Og så er det noen ord som ser engelske ut, men som ikke betyr det samme på Curlew House, eller ikke betyr noe som helst:",
    { tab: [["Vi sier", "Engelsktalende sier"], ["en smoking (dressen)", "<a dinner jacket> (USA: <a tuxedo>)"], ["en pocketbok", "<a paperback>"], ["en babycall", "<a baby monitor>"], ["en mail", "<an email>. <Mail> er vanlig post."]] },
    { snakk: "Spør hverandre, og svar med hele setninger.\n\n- <What do you use English for outside school?>\n- <Which song lyrics do you know by heart?>\n- <Do you play games in English? Who do you talk to?>\n- <When was the last time you spoke English to somebody?>\n- <Is there an English word that you never translate?>", navn: "To og to" },
    { gjor: "**Engelskdagboka.** Skriv ned hver gang du hører, leser, skriver eller snakker engelsk i tre dager. Lag fire spalter: <listen, read, write, speak>. Tell opp til slutt. Hvilken spalte er tom, og hva kan du gjøre med det?", navn: "Try it" },
    { f: gjest({ dato: "30 March 2019", navn: "Yuki Mori", fra: "Osaka, Japan", flagg: "JP", rom: 4, tekst: "I learned English from video games, so I could say “open the gate” and “you have lost”, but not “good morning”. Today I said “good morning” eleven times. I feel like I'm on the next level.", ord: "I Japan er engelsk et fremmedspråk, akkurat som hos oss. De fleste som bruker engelsk i verden, har et annet morsmål. Når Yuki og Sivert snakker sammen, er engelsk språket de møtes i." }) },
    { visste: "Del aldri passord, adresse eller telefonnummer med folk du bare kjenner fra nettet. Et godt passord er langt, for eksempel fire ord som ikke har noe med hverandre å gjøre. På engelsk sier du: <Sorry, I don't share that.>", navn: "Tea break" },
    { regel: "<Turn on, turn off, turn up, turn down>: til alt som har strøm.\n\n<On> my phone, <on> the internet, <on> TV.\n\n<Play> a game, <take> a photo, <make> a mistake.", navn: "Master key" }
  ], oppg: [
    O(1, "Fyll inn <on, off, up> eller <down>.\n\na) It's dark. Turn ____ the light. b) I can't hear the song. Turn it ____. c) The baby is asleep. Turn the music ____. d) Turn ____ the TV and go to bed.", "a) <on> b) <up> c) <down> d) <off>"),
    Par(2, "Match the words and the explanations.", [["<lyrics>", "<the words of a song>"], ["<headphones>", "<you wear them to listen to music>"], ["<charger>", "<it gives your phone power>"], ["<keyboard>", "<you write on it>"], ["<download>", "<move a file from the internet to your computer>"]]),
    O(3, "Skriv på engelsk.\n\na) Jeg må lade mobilen. b) Hun tok et bilde av katten. c) Vi spiller på nettet hver fredag. d) Han gjorde en feil.", "a) <I must charge my phone.> eller <I have to charge my phone.> b) <She took a photo of the cat.> c) <We play on the internet every Friday.> eller <We play online every Friday.> d) <He made a mistake.>", { linjer: 4 }),
    O(4, "Look at the bar chart about Sivert's week. Finish the sentences.\n\na) He listened to English music for ____ hours. b) He used English most when he ____. c) He used English at school for ____ hours, and that is ____ hours less than he used it for games.", "a) <five> b) <played games> c) <three>, <three>"),
    W(4, "Hva handler sangen til Ruth om, tror du? Skriv tre setninger på engelsk, og bruk minst to ord fra teksten.", 4, "<I think the song is about a house by the sea. Somebody is staying there and writes her name in the book. She doesn't want to leave, so she asks them to leave a light on for her.>"),
    W(5, "<“My life without English.”> Write a funny text about one day when all the English words disappear. No games, no songs, no labels. What happens? Write at least eight sentences.", 0, "<I woke up, and my phone was empty. All the songs were gone. My T-shirt had no words on it. I wanted to play a game, but I didn't understand the buttons. My brother tried to say “cool”, but no sound came out. In the shop, half the boxes were white. We bought one for dinner and hoped for pizza. It was soap.>")
  ] },

  { navn: "Useful, useless, unforgettable", ferd: ["e6-ordfamilier"], km: "KM13360 KM13359 KM13361", antall: [1, 1, 2, 2, 1], inn: [
    "Søndag 20. september regnet det sidelengs, og Aoife leste høyt fra nettsiden der gjester anmelder steder de har bodd. Nuala satt med ryggen til og lot som hun ikke hørte.",
    Les("What our guests say", "Fire anmeldelser av Curlew House.", `**Unforgettable!** ★★★★★ I'm a light sleeper, and the sea is a noisy neighbour, but I slept better here than I do at home. The food is wonderful, and the owner is very helpful, even when you don't need help.

      **Useless wifi** ★★ It was impossible to watch my series, so I had to talk to my family for three days. The cat was unfriendly to me and too friendly to my sandwich. The bottom stair creaks like an unhappy duck.

      **Colourful and cheerful** ★★★★★ Nothing matches. No two chairs are the same. The cook is a dreamer who sings about pancakes. We came as strangers and left as friends.

      **Unusual** ★★★★ I'm a careful driver, so the narrow road was a bit painful. The house has seven rooms, but we were only shown six. When I asked about the last one, the owner said it was “taken”. By whom? I never saw anybody. Still, a peaceful place for a restless person.`, "light sleeper = en som våkner lett; neighbour = nabo; owner = eier; bottom stair = nederste trappetrinn; creak = knirke; match = passe sammen; pancake = pannekake; stranger = fremmed; a bit = litt; painful = smertefull; by whom = av hvem; still = likevel; peaceful = fredelig; restless = rastløs"),
    Spm(["Hvilken gjest klager over noe som egentlig kan ha vært bra for familien?", "Den andre. Uten nett måtte de snakke sammen i tre dager."], ["Hvem er «drømmeren som synger om pannekaker»?", "Declan. Han lager maten på Curlew House."], ["Finn fire ord i anmeldelsene som begynner med <un->.", "<Unforgettable, unfriendly, unhappy, unusual>."]),
    "### Ett ord blir til seks\n\nKan du <help>, kan du mange ord til. Du henger bare en liten del foran eller bak.",
    { f: ordtre(), t: "Alle disse er i familie med <help>." },
    { tab: [["Delen", "Betyr", "Engelsk", "Norsk"], ["**<-er>**", "en som gjør det", "<sleep → sleeper>", "å synge → en sanger"], ["**<-ful>**", "full av", "<colour → colourful>", "fargefull"], ["**<-less>**", "uten", "<use → useless>", "fargeløs, håpløs"], ["**<un->**", "ikke, det motsatte", "<happy → unhappy>", "ulykkelig"], ["**<im->**", "ikke, foran m og p", "<possible → impossible>", "umulig"], ["**<re->**", "om igjen, på nytt", "<use → reuse>", "gjenbruke"]], t: "Norsk gjør det samme: -er, -full, -løs, u- og gjen-. Kjenner du delen på norsk, kan du gjette på engelsk." },
    { feil: "<The food was wonderfull. It was unpossible to sleep. My mum is a good driveer. I am hopeful in maths.>", rett: "<The food was **wonderful**. It was **impossible** to sleep. My mum is a good **driver**. I am **hopeless at** maths.>\n\n<Full> har to l-er når det står alene, men bare én når det henger bak: <-ful>. Og <hopeful> er det motsatte av <hopeless>.", navn: "Wrong key" },
    { eks: "Du leser setningen <The path was endless, and we were careless with the map.> Du kjenner bare <end> og <care>. Hva betyr den?", los: ["Del opp: <end + less, care + less>.", "<-less> = uten. Uten slutt: *endeløs*. Uten å passe på: *uforsiktig*.", "Stien var endeløs, og vi var uforsiktige med kartet. Du klarte det uten ordbok."] },
    "### Skrivereglene\n\n- Kort vokal + én konsonant: Doble før <-er>. <win → winner, run → runner, swim → swimmer>\n- Slutter ordet på stum e: Legg bare til <-r>. <write → writer, drive → driver>\n- Konsonant + y: Bytt y med i. <beauty → beautiful, happy → happiness>\n- Noen få får <-or>: <actor, visitor, inventor, sailor>",
    { snakk: "**Finn opp et yrke.** Lag ord på <-er>: <a sock finder, a cloud counter, a homework eater>. Den andre skal spørre om jobben.\n\n- <What does a cloud counter do?>\n- <I lie in the grass and count clouds.>\n- <Is it a useful job?>\n- <No, it's useless, but it's peaceful.>", navn: "To og to" },
    { f: gjest({ dato: "12 June 2022", navn: "Luca Borg", fra: "Valletta, Malta", rom: 1, tekst: "I have swum in the sea all my life. I thought I was fearless. Then I put one foot in the sea in Portnarone. Unbelievable! I am now a shiverer. Breakfast watched me from the wall, warm and dry. He looked disappointed.", ord: "Maltesisk og engelsk er de offisielle språkene på Malta. Luca lager sitt eget ord: <shiver> betyr å skjelve, så <a shiverer> er en som skjelver. Slikt er lov når alle forstår det." }) },
    { regel: "<-er> en som gjør det · <-ful> full av (én l) · <-less> uten · <un-> og <im-> ikke · <re-> om igjen\n\n<Im-> kommer foran m og p: <impossible, impolite, impatient>.", navn: "Master key" }
  ], oppg: [
    O(1, "Hva heter en som gjør dette?\n\na) teach → ____ b) run → ____ c) write → ____ d) win → ____ e) invent → ____", "a) <teacher> b) <runner> c) <writer> d) <winner> e) <inventor>"),
    O(2, "Skriv ordet med <-ful> eller <-less> så setningen blir sann.\n\na) A broken umbrella is ____ (use). b) Thank you for carrying my bag. You're very ____ (help). c) Be ____ (care) with that knife! d) He isn't afraid of anything. He's ____ (fear).", "a) <useless> b) <helpful> c) <careful> d) <fearless>"),
    O(2, "Skriv det motsatte med <un-> eller <im->.\n\na) <lucky> b) <polite> c) <fair> d) <patient> e) <tidy>", "a) <unlucky> b) <impolite> c) <unfair> d) <impatient> e) <untidy>"),
    O(3, "Hva betyr ordene? Bruk delene. Ikke bruk ordbok.\n\na) <sleepless> b) <unlock> c) <speechless> d) <repainted> e) <thankful>", "a) søvnløs b) låse opp c) målløs, stum d) malt på nytt e) takknemlig"),
    O(4, "Make as many words as you can from <play, friend> and <care>. Use <-er, -ful, -less, un-, -ship, -ly> and <re->. Check them in a dictionary.", "For eksempel: <player, playful, replay · friendly, unfriendly, friendless, friendship · careful, carefully, careless, carelessly>", { linjer: 4 }),
    W(5, "Write two reviews of your own school, bedroom or bus stop. One guest loves it and one hates it. Use at least eight words with <-ful, -less, un-> or <-er>.", 0, "<**A wonderful bus stop** ★★★★★ A peaceful place for a dreamer. The view of the car park is colourful, and there's a friendly crow. · **Hopeless** ★ The bench is uncomfortable, the roof is useless when it rains, and the timetable is unreadable. A painful experience for an impatient traveller.>")
  ] }
], sam: [
  "**På reise:** <by train, on foot>. <Arrive in> et land eller en by, <arrive at> en bygning. <Get on> og <get off> bussen, <get in> og <get out of> bilen.",
  "**Vær:** <It's foggy> eller <There's fog>. <Heavy rain>, men <strong wind>.",
  "**Helse:** <What's the matter? I've got a headache. My feet hurt. You should rest. Get well soon!>",
  "**Skjerm og musikk:** <Turn on, turn off, turn up, turn down. On the internet. Play a game.>",
  "**Ordfamilier:** <-er> (en som gjør det), <-ful> (full av, én l), <-less> (uten), <un-> og <im-> (ikke), <re-> (om igjen).",
  "Britisk og amerikansk har ulike ord for samme ting: <holiday> og <vacation>, <lorry> og <truck>. Begge er riktige. Velg én.",
  "**Sporlista di:** Har du skrevet opp noe ennå? Se på linjen i gjesteboka, rommet som er «opptatt», og det Aoife sa om stemmen på kassetten."
], samf: klar(1, ["How did Sivert get from Bodø to Portnarone?", "What's the weather like today? Use two sentences.", "You've got a sore throat. What do you say to the doctor?", "What do you use English for outside school?", "Say three words from the “help” family.", "What was in Ruth's suitcase?"]) }
  ]);
});
BOKER["engelsk-6"].verktoy = verktoy;
}
