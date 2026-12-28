/* Tegningen på forsiden av Skolen for de yngste: skolegården med barna fra lærebøkene. Bruker figurene i tegn/folk.js. mork: samme gård om kvelden */
const SKOLEGAARD = (mork = false) => {
  const { P, C, E, R, G, TX, person, selma, tre, gran, sol, sky, S } = F.folk, st = `stroke="${S}" stroke-width="2.6"`;
  const himmel = mork ? "#1c2454" : "#bfe6f7", aas = mork ? "#2b4a5e" : "#a9d6b0", gress = mork ? "#2d5a4a" : "#8fcb7a", grus = mork ? "#4d5570" : "#a9b2c0", rute = mork ? "#ffdf8a" : "#e4f5fb", vegg = mork ? "#b9843a" : "#ffc94f", taket = mork ? "#7c2f2a" : "#c8402c";
  const vindu = (x, y, b = 34, h = 40) => R(x, y, b, h, rute, 3, 2.4) + `<path d="M${x + b / 2} ${y}v${h}M${x} ${y + h * .45}h${b}" ${st} stroke-width="2"/>`;
  const etasje = (x, y, n) => [...Array(n)].map((_, i) => vindu(x + i * 50, y)).join("");
  // Skolen: to fløyer og et midtparti med klokke, flagg og dør
  const skole = P("M-262 -118L-236 -156H-70V-118Z", taket) + P("M262 -118L236 -156H70V-118Z", taket) + R(-250, -118, 180, 118, vegg, 2) + R(70, -118, 180, 118, vegg, 2) + etasje(-236, -98, 3) + etasje(86, -98, 3)
    + R(-250, -26, 180, 26, mork ? "#7d6a5a" : "#cbb7a2", 2) + R(70, -26, 180, 26, mork ? "#7d6a5a" : "#cbb7a2", 2)
    + P("M0 -236V-322", "none", 4) + P("M2 -320H62V-280H2Z", "#ba0c2f") + `<path d="M22 -320V-280M2 -300H62" stroke="#fff" stroke-width="11"/><path d="M22 -320V-280M2 -300H62" stroke="#00205b" stroke-width="5.500"/>` + P("M2 -320H62V-280H2Z")
    + R(-76, -172, 152, 172, vegg, 2) + P("M-92 -170L0 -244L92 -170Z", taket) + C(0, -198, 19, "#fff") + P("M0 -198V-210M0 -198L9 -193", "none", 3)
    + R(-60, -162, 120, 32, "#fffaf0", 6) + TX(0, -138, "SKOLEN", { s: 25, v: 800 }) + vindu(-62, -116, 30, 38) + vindu(32, -116, 30, 38)
    + P("M-24 0V-84Q0 -104 24 -84V0Z", mork ? "#ffdf8a" : "#7fc4d8") + P("M0 0V-94", "none", 2.4) + C(-6, -40, 2.600, S, 0) + C(6, -40, 2.600, S, 0) + R(-40, -4, 80, 10, "#d9cdbb", 2) + R(-50, 6, 100, 10, "#d9cdbb", 2);
  // Paradis på bakken, tegnet i perspektiv
  const paradis = [[0, 0, 1], [0, 1, 2], [-.5, 2, 3], [.5, 2, 4], [0, 3, 5], [-.5, 4, 6], [.5, 4, 7], [0, 5, 8]].map(([kx, ky, n]) => { const z = k => 1 - k * .075, y = k => -k * 19 * (1 - k * .035), X = (k, a) => (kx + a) * 46 * z(k); return P(`M${X(ky, -.5)} ${y(ky)}L${X(ky, .5)} ${y(ky)}L${X(ky + 1, .5)} ${y(ky + 1)}L${X(ky + 1, -.5)} ${y(ky + 1)}Z`, "none", 2.4, 'style="stroke:#fff"') + TX(X(ky + .5, 0), y(ky) - 4.500, String(n), { s: 15 * z(ky), f: "#fff" }); }).join("");
  const stjerner = mork ? [[70, 50], [180, 96], [300, 40], [420, 84], [760, 40], [905, 118], [990, 48], [1120, 90]].map(([x, y]) => C(x, y, 2.600, "#fff3b0", 0)).join("") + P("M1060 40a34 34 0 1 0 30 52a28 28 0 1 1 -30 -52Z", "#ffe9a8", 2.4) : G(1070, 80, .9, sol()) + G(190, 80, 1, sky()) + G(850, 60, .8, sky());
  // Landskapet fortsetter speilvendt på begge sider, så tegningen fyller brede skjermer uten å bli beskåret
  const as = `<path d="M0 300C140 230 260 250 380 276C520 220 700 232 840 270C960 226 1090 236 1200 282V460H0Z" fill="${aas}"/>`, g1 = mork ? "#23614a" : undefined, g2 = mork ? "#2b6d50" : "#3b9160", t1 = mork ? "#3c7a50" : undefined, t2 = mork ? "#46855a" : "#6fb96a";
  const utenfor = `<g transform="scale(-1 1)">${as}</g><g transform="matrix(-1 0 0 1 2400 0)">${as}</g>`, flere = [[-60, 344, .75, 1], [-190, 356, 1, 0], [-330, 346, .7, 3], [-470, 352, .85, 2], [-640, 350, .8, 0], [-790, 354, .95, 1], [1290, 350, .8, 0], [1420, 344, .65, 1], [1560, 356, .95, 2], [1710, 346, .7, 0], [1860, 352, .85, 3], [2000, 350, .8, 1]].map(([x, y, s, k]) => G(x, y, s, [() => gran(g1), () => gran(g2), () => tre(t1), () => tre(t2)][k]())).join("") + (mork ? "" : G(-260, 90, .8, sky()) + G(-620, 60, .9, sky()) + G(1480, 70, .9, sky()) + G(1840, 100, .8, sky()));
  return `<svg viewBox="0 0 1200 460" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Skolegården: Leo, Mira, Omar, Una og selen Selma foran skolen"><rect x="-1200" width="3600" height="460" fill="${himmel}"/>${stjerner}${utenfor}
  ${as}<path d="M-1200 330H2400V460H-1200Z" fill="${gress}"/><path d="M-1200 330H2400" ${st}/><path d="M240 460C330 380 460 334 520 334H680C740 334 880 380 960 460Z" fill="${grus}"/>`
    + flere + G(72, 352, .95, gran(mork ? "#23614a" : undefined)) + G(168, 344, .7, gran(mork ? "#2b6d50" : "#3b9160")) + G(1130, 354, .95, tre(mork ? "#3c7a50" : undefined)) + G(1020, 342, .7, tre(mork ? "#46855a" : "#6fb96a"))
    + G(600, 344, 1, skole) + G(600, 452, 1, paradis)
    + G(262, 436, .92, person("una", { v: [-34, -60], h: [36, -70] })) + G(362, 444, .92, person("leo", { munn: "ler", h: [42, -86] })) + G(790, 430, .92, person("mira", { v: [-40, -92] })) + G(874, 446, .92, person("omar", { munn: "ler", v: [-44, -80] })) + G(962, 440, .84, selma({ v: [-58, -62] })) + `</svg>`;
};
