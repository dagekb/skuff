/* Scenen til filmene i gjennomgangene (js/gang.js). Alt er tegnet i 960 x 540. Folk og dyr kommer fra tegn/folk.js.
   gang("m0-telle-5", { film: [scene, …], les: {…} }) registrerer én gjennomgang:
     scene  { t: teksten som leses, s: sekunder (minst), f: () => svg, les: egen tekst til stemmen }
            med spørsmål i tillegg: valg: ["2", "3"], svar: 1, ja: teksten når det er riktig
     les    { inn: ingress, del: [[overskrift, tekst, nummeret på scenen som er bilde (fra 0), eller en egen tegning]], husk: […], ord: [[ord, forklaring]], gjor: […ting å gjøre hjemme] }
   Animasjonene er de vanlige fra A i figurer.js. Avspilleren stopper og starter dem. */
const GANGER = {}, gang = (id, g) => { GANGER[id] = g; };
const SC = (() => {
  const { S, G, P, C, E, R, person, selma, mus, katt, hund, fisk, sol, sky, tre, gran, hus, blomst, is, kake, FOLK } = F.folk;
  const RO = "#e2503a", BL = "#3d7de0", GR = "#3a9d57", GU = "#ffc93c", LI = "#8b5cf6", OR = "#f08a24", RS = "#ec6ea8", FA = [RO, BL, GR, OR, LI, RS], fyll = f => ({ rod: RO, bla: BL, gronn: GR, gul: GU, lilla: LI, oransje: OR, rosa: RS }[f] || f);
  const tx = (x, y, t, { s = 60, f = S, a = "middle", v = 800, hvit = false } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${hvit ? ` stroke="#fff" stroke-width="${rd(s * .16)}" stroke-linejoin="round" paint-order="stroke"` : ""}>${escT(t)}</text>`;
  const em = (e, x, y, s = 80) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" text-anchor="middle">${e}</text>`;
  const rk = n => Array.from({ length: n }, (_, i) => i), xer = (n, midt, dx) => rk(n).map(i => rd(midt + (i - (n - 1) / 2) * dx));

  /* ---------- Bakgrunner ---------- */
  const rute = (f, y, g) => `<rect width="960" height="540" fill="${f}"/>` + (g ? `<rect y="${y}" width="960" height="${540 - y}" fill="${g}"/>` : "");
  const skyer = `<g class="b-flyt" style="--v:9s;--ax:26px;--ay:0px">${G(250, 82, 1.05, sky())}${G(690, 62, .8, sky())}</g>`;
  const B = {
    eng: () => rute("#cfeefb") + G(868, 84, .95, sol()) + skyer + `<path d="M0 340Q210 250 470 330T960 300V540H0Z" fill="#a9dc93"/><path d="M0 400Q300 350 560 392T960 380V540H0Z" fill="#8bcf78"/>` + [[60, 520], [905, 516], [830, 500]].map(([x, y], i) => G(x, y, 1, blomst([RS, "#fff", GU][i], 30))).join(""),
    strand: () => rute("#d3f0fb") + G(868, 84, .95, sol()) + skyer + `<rect y="230" width="960" height="150" fill="#6cc3e0"/>` + [[120, 275], [430, 300], [720, 268], [300, 340], [820, 330]].map(([x, y]) => `<path d="M${x} ${y}q14-12 28 0t28 0t28 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`).join("") + `<path d="M0 372Q240 336 480 366T960 356V540H0Z" fill="#ffe3a8"/>`,
    rom: (vegg = "#ffe9cf") => rute(vegg, 420, "#dcae7c") + `<path d="M0 420H960" stroke="#b98753" stroke-width="7"/>` + R(690, 50, 190, 150, "#cfeefb", 8, 6) + `<path d="M785 50V200M690 125H880" stroke="${S}" stroke-width="6"/>`,
    ark: (f = "#fff6df") => rute(f) + rk(6).map(j => rk(11).map(i => `<circle cx="${40 + i * 88}" cy="${45 + j * 90}" r="4" fill="#0000000d"/>`).join("")).join(""),
    natt: () => rute("#232a63") + rk(26).map(i => `<circle class="b-blink" style="--v:${2 + i % 4}s" cx="${(i * 137) % 950 + 5}" cy="${(i * 83) % 330 + 12}" r="${2 + i % 3}" fill="#fff3c4"/>`).join("") + `<circle cx="840" cy="90" r="46" fill="#ffeeb0"/><circle cx="820" cy="80" r="42" fill="#232a63"/><path d="M0 420Q300 360 560 410T960 400V540H0Z" fill="#39457f"/>`,
    dam: () => rute("#cfeefb") + G(868, 84, .95, sol()) + skyer + `<path d="M0 250Q300 210 560 246T960 236V540H0Z" fill="#8bcf78"/><ellipse cx="560" cy="450" rx="430" ry="120" fill="#6cc3e0"/>` + [[330, 505], [700, 520], [880, 440]].map(([x, y]) => `<path d="M${x} ${y}q12-10 24 0t24 0" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".7"/>`).join("")
  };

  /* ---------- Folk ----------  Vertene snakker og rører litt på seg hele tiden */
  const lev = (s, v = 3.2) => `<g class="b-flyt" style="--v:${v}s;--ay:-5px">${s}</g>`;
  const SEL = (o = {}, x = 128, y = 512, s = 1.45) => lev(G(x, y, s, selma({ munn: "ler", ...o })));
  const BARN = (n, x, y, s = 1.5, o = {}) => lev(G(x, y, s, person(n, { munn: "ler", ...o })), 2.6 + (x % 7) / 5);

  /* ---------- Ting ----------  tegnet rundt (0, 0), omtrent 80 store */
  const T0 = {
    eple: (f = RO) => P("M0 -24C-14 -38 -42 -30 -40 0C-39 26 -18 42 0 34C18 42 39 26 40 0C42 -30 14 -38 0 -24Z", f, 4) + P("M0 -24C0 -36 4 -42 10 -46", "none", 5) + P("M6 -34C16 -50 32 -46 34 -40C26 -30 14 -28 6 -34Z", GR, 3) + E(-20, -8, 6, 11, "#fff", 0, 'opacity=".45"'),
    banan: () => P("M-34 -26C-30 18 8 40 40 22C42 16 38 12 32 12C8 14 -12 -2 -20 -32C-24 -38 -34 -34 -34 -26Z", GU, 4) + P("M-28 -34L-26 -44", "none", 6),
    gulrot: () => P("M-14 -22C-10 -34 16 -34 20 -22C20 0 8 34 2 44C-4 34 -16 0 -14 -22Z", OR, 4) + P("M3 -28C-6 -44 -16 -46 -18 -42C-16 -34 -6 -28 3 -28C2 -48 8 -54 12 -52C14 -44 10 -32 3 -28C16 -42 26 -40 26 -36C22 -30 12 -26 3 -28", GR, 3) + P("M-8 -6H4M8 8H-2", "none", 3),
    ball: (f = BL) => C(0, 0, 36, f, 4) + P("M-36 0Q0 -18 36 0M0 -36Q16 0 0 36", "none", 3.4, 'style="stroke:#fff"') + C(0, 0, 36, "none", 4),
    ballong: (f = RO) => P("M0 46Q-8 66 4 90", "none", 3) + E(0, 0, 34, 42, f, 4) + P("M-7 48H7L0 40Z", f, 3) + E(-12, -14, 6, 11, "#fff", 0, 'opacity=".5"'),
    kanin: () => P("M-24 44C-32 6 -18 -6 0 -6C18 -6 32 6 24 44Z", "#efe7f2", 4) + P("M-18 -28C-30 -70 -8 -78 -6 -34M18 -28C30 -70 8 -78 6 -34", "#efe7f2", 4) + C(0, -16, 25, "#efe7f2", 4) + C(-9, -20, 3.6, S, 0) + C(9, -20, 3.6, S, 0) + P("M-4 -11H4L0 -6Z", RS, 2) + P("M-7 -2Q-3 2 0 -2Q3 2 7 -2", "none", 2.6) + E(-10, 42, 11, 6, "#fff", 3) + E(10, 42, 11, 6, "#fff", 3),
    frosk: (f = "#63bf5a") => P("M-40 28C-52 10 -34 0 -26 12M40 28C52 10 34 0 26 12", f, 4) + P("M-32 32C-40 -4 -22 -20 0 -20C22 -20 40 -4 32 32Z", f, 4) + C(-17, -22, 12, f, 4) + C(17, -22, 12, f, 4) + C(-17, -23, 5, S, 0) + C(17, -23, 5, S, 0) + P("M-17 0Q0 14 17 0", "none", 3.6) + P("M-40 34H-18M18 34H40", "none", 6, `style="stroke:${f}"`),
    fugl: (f = BL) => P("M22 4L46 -8L42 14Z", f, 4) + E(0, 4, 28, 23, f, 4) + E(-3, 10, 16, 12, "#fff", 0, 'opacity=".55"') + P("M2 -2C16 -8 26 4 14 14C6 14 0 8 2 -2Z", f, 3) + C(-12, -4, 4, S, 0) + P("M-26 2L-42 6L-25 12Z", OR, 3) + P("M-6 26V36M8 26V36", "none", 4),
    flyfugl: (f = BL) => P("M22 4L46 -4L42 14Z", f, 4) + E(0, 4, 28, 18, f, 4) + `<g class="b-vugg" style="--v:.4s;--a:16deg;transform-origin:50% 100%">${P("M-8 -6C-14 -40 14 -46 26 -40C22 -20 14 -8 6 -4Z", f, 4)}</g>` + C(-13, -1, 4, S, 0) + P("M-26 2L-42 5L-25 11Z", OR, 3),
    bil: (f = RO) => P("M-52 14V-6C-52 -14 -42 -14 -34 -14L-20 -34H16L34 -14H46C54 -14 54 -4 54 14Z", f, 4) + P("M-24 -14L-14 -28H-2V-14ZM4 -14V-28H13L24 -14Z", "#cfeefb", 3) + C(-28, 16, 12, "#4b4666", 4) + C(30, 16, 12, "#4b4666", 4) + C(-28, 16, 4, "#fff", 0) + C(30, 16, 4, "#fff", 0),
    kylling: () => C(0, 6, 30, GU, 4) + C(-8, 0, 4, S, 0) + C(10, 0, 4, S, 0) + P("M-5 8H7L1 17Z", OR, 3) + P("M-4 -26Q-10 -38 0 -36Q8 -44 6 -26", GU, 3) + P("M-10 35V44M10 35V44", "none", 5, `style="stroke:${OR}"`) + P("M28 4Q40 6 34 20Q26 22 22 16", GU, 3),
    egg: () => E(0, 4, 30, 38, "#fff8ea", 4) + C(-10, -8, 4, "#e4cfa6", 0) + C(12, 10, 5, "#e4cfa6", 0) + C(-6, 22, 3, "#e4cfa6", 0),
    kurv: () => P("M-60 -20C-60 -96 60 -96 60 -20", "none", 9) + P("M-60 -20C-60 -96 60 -96 60 -20", "none", 5, 'style="stroke:#c98f55"') + P("M-78 -20H78L62 60H-62Z", "#d9a066", 4) + P("M-72 6H72M-67 32H67M-40 -20L-34 60M0 -20V60M40 -20L34 60", "none", 3, 'style="stroke:#a8723c"') + R(-84, -30, 168, 16, "#e8b87d", 7, 4),
    eske: (f = "#d9a066") => P("M-60 -34L-84 -56L-20 -56L0 -34Z", "#e8b87d", 4) + P("M60 -34L84 -56L20 -56L0 -34Z", "#e8b87d", 4) + R(-60, -34, 120, 88, f, 4, 4) + R(-12, -34, 24, 40, "#f3dcb6", 2, 3),
    bord: () => R(-130, -100, 260, 20, "#c98f55", 6, 4) + R(-112, -80, 18, 100, "#c98f55", 3, 4) + R(94, -80, 18, 100, "#c98f55", 3, 4),
    kloss: (f = RO, s = 58) => R(-s / 2, -s / 2, s, s, f, 9, 4) + C(0, 0, s * .2, "#fff", 0, 'opacity=".35"'),
    bie: () => `<g class="b-vugg" style="--v:.3s;--a:12deg">${E(-8, -22, 11, 18, "#e3f4fd", 3, 'transform="rotate(-24 -8 -22)"')}${E(10, -22, 11, 18, "#e3f4fd", 3, 'transform="rotate(20 10 -22)"')}</g>` + E(0, 0, 30, 20, GU, 4) + P("M-4 -20Q-8 0 -4 20M10 -18Q6 0 10 18", "none", 7) + C(-18, -4, 3.6, S, 0) + P("M-22 5Q-17 10 -12 6", "none", 2.6),
    skjell: (f = "#ffb59c") => P("M0 26C-40 22 -40 -26 0 -32C40 -26 40 22 0 26Z", f, 4) + P("M0 24V-28M0 24L-20 -18M0 24L20 -18", "none", 3), stein: (f = "#9aa0b4") => P("M-46 26C-54 -6 -30 -28 -2 -28C34 -30 54 0 46 26Z", f, 4) + P("M-22 -4L-8 -12M10 6L24 0", "none", 3),
    fjaer: () => P("M-34 34C-30 0 0 -34 38 -40C36 0 6 22 -24 24Z", "#dfeafd", 4) + P("M-42 42L26 -28M-8 8L-10 -10M4 -4L22 -4", "none", 3),
    blyant: (l = 290, f = GU) => P(`M0 -16H${l - 44}L${l} 0L${l - 44} 16H0Z`, f, 4) + P(`M${l - 44} -16L${l} 0L${l - 44} 16Z`, "#ffe6c4", 4) + P(`M${l - 14} -5L${l} 0L${l - 14} 5Z`, S, 2) + R(-20, -16, 22, 32, RS, 5, 4),
    skilt: (t, f = "#fff") => R(-44, -34, 88, 68, f, 14, 4) + tx(0, 20, t, { s: 56 })
  };
  const ting = (n, x, y, s = 1, ...o) => G(x, y, s, T0[n](...o));

  /* ---------- Tall, prikker og former ---------- */
  const boble = (x, y, n, d, f = RO, r = 30) => A.inn(C(x, y, r, "#fff", 4) + tx(x, y + r * .42, n, { s: r * 1.2, f }), d);
  // Peker på tingene etter hverandre. Tallet kommer over hver ting når den er telt
  const tell = (pkt, lag, { d = .4, steg = .9, dy = -78, fra = 1, f = RO, pek = true, py = 72, r } = {}) => pkt.map(([x, y], i) => A.puls(lag(x, y, i), d + i * steg, 1) + (dy === null ? "" : boble(x, y + dy, fra + i, d + i * steg + .1, f, r)) + (pek ? `<g class="a-bilde" style="--d:${rd(d + i * steg - .12)}s;--v:${steg + .16}s">${em("👆", x, y + py + 44, 62)}</g>` : "")).join("");
  const tallrad = (l, y, { d = .3, steg = .55, dx = 150, midt = 480, s = 74, f } = {}) => xer(l.length, midt, dx).map((x, i) => A.inn(R(x - s * .8, y - s * .8, s * 1.6, s * 1.6, f || FA[i % 6], 22, 4) + tx(x, y + s * .36, l[i], { s, f: "#fff" }), d + i * steg)).join("");
  const TERN = { 1: [[0, 0]], 2: [[-1, -1], [1, 1]], 3: [[-1, -1], [0, 0], [1, 1]], 4: [[-1, -1], [1, -1], [-1, 1], [1, 1]], 5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]], 6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]] };
  const terning = (n, x, y, s = 200, f = RO, d) => R(x - s / 2, y - s / 2, s, s, "#fff", s * .18, 6) + TERN[n].map(([a, b], i) => { const c = C(x + a * s * .26, y + b * s * .26, s * .09, f, 4); return d === undefined ? c : A.inn(c, d + i * .22); }).join("");
  const form = (t, x, y, q, f = BL, vri = 0) => { const w = `stroke="${S}" stroke-width="5" stroke-linejoin="round"`, p = { trekant: [[0, -1], [1, .8], [-1, .8]], skjev: [[-1.2, .7], [.2, -.9], [1.1, .7]], kvadrat: [[-.9, -.9], [.9, -.9], [.9, .9], [-.9, .9]], rektangel: [[-1.35, -.7], [1.35, -.7], [1.35, .7], [-1.35, .7]] }[t], c = Math.cos(vri * Math.PI / 180), n = Math.sin(vri * Math.PI / 180); return t === "sirkel" ? `<circle cx="${x}" cy="${y}" r="${q * .95}" fill="${fyll(f)}" ${w}/>` : `<path d="M${p.map(([a, b]) => rd(x + q * (a * c - b * n)) + " " + rd(y + q * (a * n + b * c))).join("L")}Z" fill="${fyll(f)}" ${w}/>`; };
  const hjorner = (t, x, y, q, d, steg = .7) => ({ trekant: [[0, -1], [1, .8], [-1, .8]], kvadrat: [[-.9, -.9], [.9, -.9], [.9, .9], [-.9, .9]], rektangel: [[-1.35, -.7], [1.35, -.7], [1.35, .7], [-1.35, .7]] })[t].map(([a, b], i) => boble(x + a * q, y + b * q, i + 1, d + i * steg, RO, 26)).join("");
  const pil = (x1, y1, x2, y2, f = RO, w = 9) => { const v = Math.atan2(y2 - y1, x2 - x1), p = a => `${rd(x2 - 26 * Math.cos(v + a))} ${rd(y2 - 26 * Math.sin(v + a))}`; return `<path d="M${x1} ${y1}L${x2} ${y2}M${p(.5)}L${x2} ${y2}L${p(-.5)}" fill="none" stroke="${f}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const buepil = (x1, x2, y, h, f = RO) => `<path d="M${x1} ${y}Q${(x1 + x2) / 2} ${y - h * 2} ${x2} ${y}" fill="none" stroke="${f}" stroke-width="8" stroke-linecap="round"/><path d="M${x2 + (x2 > x1 ? -20 : 20)} ${y - 18}L${x2} ${y}L${x2 + (x2 > x1 ? 4 : -4)} ${y - 26}" fill="none" stroke="${f}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  const lapp = (x, y, t, { d = 0, f = "#fff", s = 40, b } = {}) => { const w = b || t.length * s * .6 + 50; return A.inn(R(x - w / 2, y - s * .85, w, s * 1.7, f, 18, 4) + tx(x, y + s * .35, t, { s }), d); };
  const kryss = (x, y, q = 40, d = 0) => A.tegn(`<path d="M${x - q} ${y - q}L${x + q} ${y + q}M${x + q} ${y - q}L${x - q} ${y + q}" stroke="${RO}" stroke-width="13" stroke-linecap="round" fill="none"/>`, d, .4), hake = (x, y, q = 40, d = 0) => A.tegn(`<path d="M${x - q} ${y}L${x - q * .25} ${y + q * .75}L${x + q} ${y - q * .8}" stroke="${GR}" stroke-width="14" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`, d, .5);
  const hopp = (s, { fra = [0, 0], til = [0, 0], d = 0, v = .9, h = 90 } = {}) => A.flytt(`<g class="g-hopp" style="--d:${d}s;--v:${v}s;--h:-${h}px">${s}</g>`, { fra, til, d, v });
  const haand = (n, x, y, s = 1, hud = "#e8b98f") => { const fi = [[-46, 62, 18], [-20, 84, 18], [6, 92, 18], [32, 82, 18]], opp = i => n >= i + 1; return G(x, y, s, fi.map(([a, h, b], i) => { const H = opp(i) ? h : 20; return R(a - b / 2 + 4, -H, b + 4, H + 34, hud, 11, 4); }).join("") + (n > 4 ? `<g transform="rotate(-44 -38 60)">${R(-52, -32, 26, 96, hud, 13, 4)}</g>` : "") + R(-54, 0, 106, 92, hud, 30, 4) + `<rect x="-50" y="4" width="98" height="30" fill="${hud}"/>` + (n > 4 ? "" : R(-40, 34, 70, 24, hud, 12, 4))); };
  // A.tegn, men med fargen fra style="stroke:…" på figurer fra folk.js
  const TG = (s, d, v) => { const f = /style="stroke:([^"]+)"/.exec(s); return A.tegn(f ? s.replace(f[0], "").replace(/ stroke="[^"]*"/, ` stroke="${f[1]}"`) : s, d, v); };
  const fig = (inni, alt = "") => F.svg(960, 540, inni, { alt, maks: 1600 });
  return { TG, S, RO, BL, GR, GU, LI, OR, RS, FA, G, P, C, E, R, tx, em, rk, xer, B, lev, SEL, BARN, T0, ting, boble, tell, tallrad, terning, form, hjorner, pil, buepil, lapp, kryss, hake, hopp, haand, fig, mus, katt, hund, fisk, sol, sky, tre, gran, hus, blomst, is, kake, person };
})();
