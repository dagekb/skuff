/* Stjernereisen: celler, gener og livsprosesser (js/bilde.js og js/sim.js forklarer hvordan bilder og modeller er laget)
   Bilder med egne valg:
     F.bilde("karyotype", { kjonn: "XX", ekstra: 21 })     kjonn: "XY" (standard), "XX", "X", "XXY" …; ekstra eller mangler: nummeret på et kromosom
     F.bilde("kodontabell", { merk: ["AUG", "GCU"] })      gul bakgrunn på kodonene
     F.sim("celledeling", { p: 3 })                        p: 0 interfase, 1 profase, 2 prometafase, 3 metafase, 4 anafase, 5 telofase, 6 ferdig
     F.sim("meiose", { p: 2, vei: "b" })                   p: 0–7 (fra interfase til fire kjønnsceller), vei: "a" eller "b" (hvordan parene legger seg)
     F.sim("proteinbygging", { endring: "borte" })         endring: "nei", "punkt", "stopp", "borte"
   Funksjoner:
     F.dna("ATTGC", { … })          basene som brikker, med komplementær tråd (skjul, skjulForst, rna, enkel, er, ender, merk, kodon, par, alt)
         F.dna("ATTGC", { skjul: true })  F.dna("ATTGC", { skjul: [1, 3] })  F.dna("ATGGCU", { rna: true, kodon: true })  F.dna("AUGGCU", { er: "rna", enkel: true, kodon: true })
     F.krysning("Aa", "Aa", { … })  krysningsskjema (mor til venstre, far øverst). Også to gener ("AaBb"), kjønnsbundet ("XHXh" og "XHY") og blodtyper ("IAi" og "IAIB")
         skjul: true eller [0, 3] (rutene leses fra venstre, linje for linje), skjulM/skjulF: true (skjuler kjønnscellene), merk: [3] eller ["aa"], mor/far: egne navn
         vis: tegning eller farge for egenskapen: { A: "blomst:#a765cf", a: "blomst:#ffffff" }, også "ert:#…", "rynket:#…", "oye:#…" eller bare "#…".
              Nøkkelen er egenskapen ("A", "a", "Ab" …) eller hele genotypen ("Rr", når ingen er dominant)
     F.slektstavle({ par: ["m", "k*"], barn: ["k+", "m*:aa", { par: ["k", "m"], barn: ["u?"] }] }, { nummer: true, merk: ["II-2"], farge: "#e2574c" })
         m mann, k kvinne, u ukjent; * har egenskapen, + bærer, ! død, ? spørsmålstegn; tekst etter kolon står under. I et barn med «par» er det første tegnet barnet selv
     F.gel({ spor: [[1000, 750, 500], [800, 300]], navn: ["stige", "A"], stige: 0, merk: [1] })     tallene er lengden i basepar; stige: -1 når ingen spor er målestokk */
(() => {
  /* ---------- Hjelpere ---------- */
  const slump = fro => tilfeldig(fro).tall, PI = Math.PI, cos = Math.cos, sin = Math.sin, rad = v => v * PI / 180;
  // Myk kurve gjennom punktene [[x, y], …]
  const glatt = (p, lukket = true) => {
    const n = p.length, q = i => lukket ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let s = `M${rd(p[0][0])} ${rd(p[0][1])}`;
    for (let i = 0; i < (lukket ? n : n - 1); i++) { const [a, b, c, d] = [q(i - 1), q(i), q(i + 1), q(i + 2)]; s += `C${rd(b[0] + (c[0] - a[0]) / 6)} ${rd(b[1] + (c[1] - a[1]) / 6)} ${rd(c[0] - (d[0] - b[0]) / 6)} ${rd(c[1] - (d[1] - b[1]) / 6)} ${rd(c[0])} ${rd(c[1])}`; }
    return s + (lukket ? "Z" : "");
  };
  const ring = (cx, cy, rx, ry, n = 14, f = () => 1) => Array.from({ length: n }, (_, i) => { const v = i / n * 2 * PI, k = f(v, i); return [cx + rx * k * cos(v), cy + ry * k * sin(v)]; });
  const klump = (r, cx, cy, rx, ry, n = 12, u = .05) => glatt(ring(cx, cy, rx, ry, n, () => 1 - u + r() * 2 * u));
  // Husker fargeoverganger og figurer som brukes flere ganger i samme tegning
  const husk = (h, k, f) => (h.$ = h.$ || {})[k] || (h.$[k] = f());
  const kule = (h, f) => husk(h, "k" + f, () => h.rad([h.lys(f, .62), h.lys(f, .12), h.mork(f, .24)], { x: .34, y: .28, r: .8 }));
  const lodd = (h, f, v = 90) => husk(h, "l" + f + v, () => h.lin([h.lys(f, .42), f, h.mork(f, .2)], v));
  const figur = (h, k, lag) => { const id = husk(h, "f" + k, () => { const s = lag(), id = h.id(); h.defs.push(`<g id="${id}">${s}</g>`); return id; }); return (x, y, v = 0, s = 1, sy = s) => `<use href="#${id}" transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${rd(v)})` : ""}${s !== 1 || sy !== 1 ? ` scale(${rd(s)}${sy !== s ? " " + rd(sy) : ""})` : ""}"/>`; };
  const strek = (d, f, b = 2, mer = "") => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round" ${mer}/>`;
  const prikker = (d, f, b, avst, start = 0) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-dasharray="0 ${avst}"${start ? ` stroke-dashoffset="${start}"` : ""}/>`;
  // Et rør eller en tråd med mørk kant og lys rygg
  // Lange baner lagres én gang og brukes flere ganger, så bildene ikke blir for store
  const bane = (h, d, l) => { if (d.length < 150) return l.map(([f, b, mer = "", v]) => v ? `<g transform="${v}">${strek(d, f, b, mer)}</g>` : strek(d, f, b, mer)).join(""); const id = h.id(); h.defs.push(`<path id="${id}" d="${d}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`); return l.map(([f, b, mer = "", v]) => `<use href="#${id}" stroke="${f}" stroke-width="${rd(b)}"${mer ? " " + mer : ""}${v ? ` transform="${v}"` : ""}/>`).join(""); };
  const ror = (h, d, f, b, glans = .5) => bane(h, d, [[h.mork(f, .32), b + 2.2], [f, b], ...(glans ? [[h.lys(f, .55), b * .32, `opacity="${rd(glans + .2)}"`, `translate(${rd(-b * .12)} ${rd(-b * .2)})`]] : [])]);
  const perle = (h, x, y, r, f, kant = 1.2) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${r}" fill="${kule(h, f)}"${kant ? ` stroke="${h.mork(f, .34)}" stroke-width="${kant}"` : ""}/>`;
  const flytt = (x, y, s, v = 0, k = 1) => `<g transform="translate(${rd(x)} ${rd(y)})${v ? ` rotate(${rd(v)})` : ""}${k !== 1 ? ` scale(${rd(k)})` : ""}">${s}</g>`;
  const tekst = (x, y, t, { s = 14, f = "#1d1a2f", a = "middle", v = 700, halo = "" } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}"${halo ? ` stroke="${halo}" stroke-width="3.2" stroke-linejoin="round" paint-order="stroke"` : ""}>${escT(t)}</text>`;
  const pil = (x1, y1, x2, y2, f = "#3d3a5c", b = 3, krum = 0) => {
    const mx = (x1 + x2) / 2 + (y2 - y1) * krum, my = (y1 + y2) / 2 - (x2 - x1) * krum, v = Math.atan2(y2 - my, x2 - mx), l = 6 + b * 1.7, q = w => `${rd(x2 - l * cos(v + w))} ${rd(y2 - l * sin(v + w))}`, ex = x2 - l * .7 * cos(v), ey = y2 - l * .7 * sin(v);
    return strek(`M${rd(x1)} ${rd(y1)}Q${rd(mx)} ${rd(my)} ${rd(ex)} ${rd(ey)}`, f, b) + `<path d="M${rd(x2)} ${rd(y2)}L${q(.48)}L${q(-.48)}Z" fill="${f}" stroke="${f}" stroke-width="1" stroke-linejoin="round"/>`;
  };
  const merket = o => !!(o.navn || o.tall || o.spor || o.lys);

  // Faste farger: samme ting har samme farge i alle bildene
  const K = { membran: "#e58a62", plasma: "#fde3cb", kjerne: "#8f6fc9", kjernelegeme: "#6a3f9e", mito: "#e8693c", er: "#5b8fd8", glatt: "#46aeb4", golgi: "#f0ae35", lyso: "#cf5790", ribo: "#54407f", vegg: "#9cb55a", kloro: "#4ea83f", vakuole: "#a9d8ee", sentriol: "#7a9b52", protein: "#5f7fc4", vann: "#4aa3df", sukker: "#f39a2d", salt: "#8a63c9",
    A: "#3aa35c", T: "#e2574c", U: "#c065c9", G: "#f0b02e", C: "#3f83d8", trad1: "#5866a8", trad2: "#c0577a", rna: "#c065c9", atp: "#ffcf33" };

  /* ---------- Celledeler som brukes i flere bilder (tegnet rundt 0, 0) ---------- */
  // Mitokondrie skåret opp på langs, ca. 64 x 32
  const mito = h => figur(h, "mito", () => {
    const ytre = "M-31 2C-32-10-22-16-8-15C2-14 8-17 18-15C28-13 33-6 32 3C31 12 23 16 12 15C4 14-4 16-12 15C-24 14-30 11-31 2Z";
    const folder = "M-25 3C-26-6-20-10-15-10C-12-10-13 5-10 5C-7 5-9-10-4-10C0-10-2 6 1 6C4 6 3-11 8-11C12-11 9 6 12.5 6C16 6 14-10 19-9C25-8 27-2 26 3C25 9 21 10 18 10C14 10 15-3 12 10C8 10 9 11 6 10.5C3 10-3 11-6 10.5C-12 10-22 12-25 3Z";
    return `<path d="${ytre}" fill="${lodd(h, K.mito)}" stroke="${h.mork(K.mito, .4)}" stroke-width="1.6"/><path d="${folder}" fill="#ffd9a3" stroke="#a93f1f" stroke-width="2" stroke-linejoin="round"/>` + strek("M-22-10Q-12-14-4-12.5M4-13.5Q14-15 24-10", "#fff", 1.8, `opacity=".65"`);
  });
  // Kloroplast skåret opp, ca. 62 x 32
  const kloro = h => figur(h, "kloro", () => {
    const stabel = (x, n, y0) => Array.from({ length: n }, (_, i) => `<rect x="${x - 5}" y="${y0 + i * 3.6}" width="10" height="3" rx="1.5" fill="#1f7a34" stroke="#125c25" stroke-width=".6"/>`).join("");
    return `<path d="M-31 1C-29-12-14-16 1-16C17-16 30-10 31 1C31 12 16 16 0 16C-16 16-31 12-31 1Z" fill="${lodd(h, K.kloro)}" stroke="#256b25" stroke-width="1.6"/><path d="M-26 1C-24-9-12-12 1-12C14-12 25-8 26 1C26 9 13 12 0 12C-13 12-26 9-26 1Z" fill="#b9e08a" stroke="#3f8f36" stroke-width="1"/>` +
      strek("M-17 0H17M-8-4H9M-9 5H10", "#2f8b3b", 1.4) + stabel(-16, 3, -4) + stabel(-4, 5, -8) + stabel(8, 5, -7) + stabel(19, 3, -4) + strek("M-22-8Q-10-14 4-13.5", "#fff", 1.8, `opacity=".6"`);
  });
  // Cellekjerne med dobbel membran, porer, kromatin og kjernelegeme. r er radien
  const kjerne = (h, r = 46, fro = 5) => {
    const R = slump(fro), por = Array.from({ length: 14 }, (_, i) => { const v = i / 14 * 360 + 8; return `<rect x="${rd(r - 5.5)}" y="-2" width="7" height="4" rx="1.8" fill="#efe6fb" stroke="#5f4397" stroke-width=".9" transform="rotate(${rd(v)})"/>`; }).join("");
    const tr = Array.from({ length: 7 }, (_, i) => { const v = i / 7 * 2 * PI + R() * .5, a = r * (.42 + R() * .2); return glatt(Array.from({ length: 5 }, (_, j) => [a * cos(v) + (j - 2) * r * .115 * cos(v + 1.3) + (R() - .5) * r * .22, a * sin(v) + (j - 2) * r * .115 * sin(v + 1.3) + (R() - .5) * r * .22]), false); }).join("");
    return { kropp: `<circle r="${r}" fill="${kule(h, K.kjerne)}" stroke="#5a3f94" stroke-width="1.8"/><circle r="${rd(r - 4)}" fill="${h.rad(["#f5effd", "#dccbf3", "#b79ade"], { x: .4, y: .34, r: .72 })}" stroke="#6d50a8" stroke-width="1.3"/>${por}`,
      kromatin: strek(tr, "#7a55b8", 3.4, `opacity=".55"`) + strek(tr, "#a987da", 1.3, `opacity=".8"`),
      legeme: `<circle cx="${rd(r * .1)}" cy="${rd(r * .12)}" r="${rd(r * .3)}" fill="${kule(h, K.kjernelegeme)}" stroke="#472574" stroke-width="1.2"/>` + [[-.06, 0], [.2, .06], [.08, .26], [.16, -.06]].map(([x, y]) => `<circle cx="${rd(r * x)}" cy="${rd(r * y)}" r="1.5" fill="#c9a5ee" opacity=".8"/>`).join("") };
  };
  // Golgiapparat, ca. 66 x 50
  const golgi = h => figur(h, "golgi", () => [0, 1, 2, 3, 4].map(i => { const b = 30 - Math.abs(i - 1.5) * 4, y = -18 + i * 8, d = `M${-b} ${y - 4}Q0 ${y + 11} ${b} ${y - 4}`; return strek(d, "#a86a12", 8.2) + strek(d, h.bland("#ffd97a", "#ee9f2e", i / 4), 5.8) + strek(`M${-b + 2} ${y - 4.6}Q0 ${y + 9} ${b - 6} ${y - 3.5}`, "#fff3cd", 1.5, `opacity=".85"`); }).join("") + [[-37, -20, 4], [38, -14, 3.6], [-30, 14, 3.6], [31, 13, 4.2], [2, 27, 3.8], [17, 25, 3], [-15, 24, 3]].map(([x, y, r]) => perle(h, x, y, r, "#f3b648", 1)).join(""));
  // To sentrioler på tvers av hverandre
  const sentrioler = h => figur(h, "sentriol", () => { const en = `<rect x="-12" y="-6.5" width="22" height="13" rx="2" fill="${lodd(h, K.sentriol)}" stroke="#4c6630" stroke-width="1.2"/><path d="M-11-3.2H9M-11 0H9M-11 3.2H9" stroke="#4c6630" stroke-width="1"/><ellipse cx="10" cy="0" rx="3.2" ry="6.5" fill="#dbe8bf" stroke="#4c6630" stroke-width="1.2"/>`; return flytt(-6, -6, en, -10) + flytt(8, 9, en, 78); });
  // Ribosomer spredt i cytoplasmaet
  const riboser = (h, l) => l.map(([x, y]) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="1.9"/>`).join("");
  // Membran rundt en celle: to lag med hoder
  const membranstrek = (h, d, f = K.membran, b = 8) => bane(h, d, [[h.mork(f, .3), b], [h.lys(f, .5), b - 2.6], [f, b * .36, `stroke-dasharray="0 ${rd(b * .62)}"`]]);

  /* ---------- Celletypene ---------- */
  bilde("dyrecelle", {
    navn: "Dyrecelle", b: 380, h: 330, bunn: "lab",
    deler: {
      membran: ["cellemembranen", [84, 88], [6, 52, "start"], "Den tynne hinnen rundt cellen. Den bestemmer hva som slipper inn og ut."],
      plasma: ["cytoplasma", [316, 118], [374, 60, "end"], "Geleen som fyller cellen. Her ligger alle celledelene, og her skjer mange av reaksjonene."],
      kjerne: ["cellekjernen", [152, 124], [104, 18, "start"], "Her ligger DNA-et, oppskriften på alt cellen lager. Den styrer cellen."],
      legeme: ["kjernelegemet", [164, 170], [4, 286, "start"], "En tett flekk i kjernen. Her lages delene til ribosomene."],
      er: ["endoplasmatisk\nnettverk (ER)", [230, 124], [250, 18, "start"], "Et nettverk av hinner. Proteiner fra ribosomene blir formet og fraktet videre her."],
      ribosom: ["ribosomer", [236, 170], [376, 146, "end"], "Små korn som bygger proteiner etter oppskriften fra DNA-et."],
      mito: ["mitokondrie", [82, 200], [4, 252, "start"], "Cellens kraftverk. Her blir energien i maten gjort om til ATP, som cellen kan bruke."],
      golgi: ["golgiapparatet", [238, 222], [374, 286, "end"], "Pakker og merker proteiner og sender dem dit de skal."],
      lyso: ["lysosom", [148, 240], [96, 318, "start"], "En liten blære med enzymer. Den bryter ned avfall og slitte celledeler."],
      sentriol: ["sentrioler", [197, 250], [212, 318, "start"], "To små rør som hjelper til med å dele kromosomene når cellen deler seg."]
    },
    tegn: h => {
      const r = slump(31), P = ring(190, 166, 150, 112, 16, v => 1 + .02 * sin(3 * v + 1.6) + .012 * cos(4 * v + 2)), ut = glatt(P), k = kjerne(h, 47), m = mito(h);
      const skall = [0, 1, 2, 3].map(i => { const a = 57 + i * 11.5; return glatt(Array.from({ length: 11 }, (_, j) => { const v = rad(-62 + i * 5 + j * (11.4 - i * .9)); return [162 + (a + 2.2 * sin(j * 1.9 + i)) * cos(v), 160 + (a + 2.2 * sin(j * 1.9 + i)) * sin(v) * .96]; }), false); });
      const utaPrikk = i => { const a = 57 + i * 11.5; return [-5.2, 5.2].map((u, s) => glatt(Array.from({ length: 11 }, (_, j) => { const v = rad(-62 + i * 5 + j * (11.4 - i * .9)); return [162 + (a + u + 2.2 * sin(j * 1.9 + i)) * cos(v), 160 + (a + u + 2.2 * sin(j * 1.9 + i)) * sin(v) * .96]; }), false)); };
      const glattER = "M262 188Q276 178 288 188T312 184M276 184Q280 200 296 200T318 196M288 188Q292 176 304 172M296 200Q290 212 300 216";
      const korn = Array.from({ length: 130 }, () => { const v = r() * 2 * PI, a = Math.sqrt(r()); return [190 + 136 * a * cos(v), 166 + 98 * a * sin(v)]; }).filter(([x, y]) => Math.hypot(x - 162, y - 160) > 56 && !(x > 190 && x < 262 && y > 100 && y < 250));
      return h.pynt(`<ellipse cx="196" cy="284" rx="132" ry="9" fill="#8a86ab" opacity=".22"/>`) +
        h.d("plasma", `<path d="${ut}" fill="${h.rad([["#fffaf1", 0], ["#fdeeda", .45], ["#f8d3b2", .85], ["#eeb48c", 1]], { x: .46, y: .44, r: .58 })}"/>`) +
        h.pynt(h.klipp(`<path d="${ut}"/>`, strek(ut, "#b9643f", 26, `opacity=".1" transform="translate(5 6)"`) + strek(ut, "#fff", 12, `opacity=".5" transform="translate(-5 -6)"`) + strek("M204 250Q150 268 86 220M204 250Q260 262 300 214M204 250Q190 214 214 60", "#d9a27d", 1.2, `opacity=".5"`))) +
        h.d("ribosom", `<g fill="${K.ribo}" opacity=".75">${riboser(h, korn)}</g>`) +
        h.d("membran", membranstrek(h, ut)) +
        h.d("er", ror(h, glattER, K.glatt, 5) + skall.map((d, i) => ror(h, d, h.lys(K.er, i * .07), 7)).join("")) +
        h.d("ribosom", [0, 1, 2, 3].map(i => utaPrikk(i).map((d, j) => prikker(d, K.ribo, 3.2, 7.5, j * 3)).join("")).join("")) +
        h.d("kjerne", flytt(162, 160, k.kropp + k.kromatin)) + h.d("legeme", flytt(162, 160, k.legeme)) +
        h.pynt(strek("M126 140Q134 122 152 117", "#fff", 4, `opacity=".6"`)) +
        h.d("mito", m(90, 190, -58) + m(150, 84, -12, .95) + m(286, 128, 48, .95) + m(122, 236, 22, .86)) +
        h.d("golgi", golgi(h)(246, 224, -18, .92)) +
        h.d("lyso", [[152, 240, 8], [98, 134, 7.5], [300, 158, 7], [250, 88, 7.5]].map(([x, y, a]) => perle(h, x, y, a, K.lyso) + [[-2, 1], [2.2, 2], [1, -2.6]].map(([u, w]) => `<circle cx="${x + u}" cy="${y + w}" r="1.2" fill="#7c2150"/>`).join("")).join("")) +
        h.d("sentriol", sentrioler(h)(194, 246, 14, .86));
    }
  });

  bilde("plantecelle", {
    navn: "Plantecelle", b: 380, h: 340, bunn: "gress",
    deler: {
      vegg: ["celleveggen", [62, 92], [6, 20, "start"], "Et stivt skall av cellulose utenfor membranen. Den holder cellen i form og støtter planten."],
      membran: ["cellemembranen", [96, 66], [112, 20, "start"], "Den tynne hinnen innenfor celleveggen. Den bestemmer hva som slipper inn og ut."],
      vakuole: ["vakuolen", [226, 166], [226, 172, "middle"], "Et stort rom med vann, næring og fargestoffer. Trykket fra vannet holder planten stiv."],
      kloro: ["kloroplast", [286, 84], [374, 20, "end"], "Grønnkorn. Her fanger klorofyll lyset, og planten lager sukker av vann og karbondioksid."],
      kjerne: ["cellekjernen", [98, 204], [6, 300, "start"], "Her ligger DNA-et, oppskriften på alt cellen lager. Den styrer cellen."],
      mito: ["mitokondrie", [150, 264], [98, 326, "start"], "Cellens kraftverk. Også planter må ha energi, og her blir sukker brent til ATP."],
      golgi: ["golgiapparatet", [226, 262], [194, 326, "start"], "Pakker og merker proteiner og stoffer til celleveggen."],
      er: ["endoplasmatisk\nnettverk (ER)", [112, 153], [4, 116, "start"], "Et nettverk av hinner der proteiner blir formet og fraktet videre."],
      plasma: ["cytoplasma", [304, 258], [374, 310, "end"], "Geleen mellom vakuolen og membranen. Her ligger de andre celledelene."]
    },
    tegn: h => {
      const r = slump(12), ytre = "M66 74Q68 58 84 56L300 48Q316 47 322 60L340 160Q343 172 339 184L324 276Q321 290 306 291L82 294Q66 294 63 280L48 186Q46 174 49 162Z", bak = "M66 74L78 50Q82 42 94 41L308 34Q324 33 331 45L352 150Q355 164 352 176L336 268Q334 280 324 276L322 60Q316 47 300 48L84 56Q68 58 66 74Z";
      const indre = "M78 82Q79 70 91 69L294 62Q306 61 310 71L327 163Q329 172 326 182L312 268Q310 278 298 279L90 281Q78 281 75 270L61 184Q59 174 61 164Z", m = mito(h), kl = kloro(h), k = kjerne(h, 36, 8), vak = "M150 104C170 82 262 80 292 100C318 120 322 206 298 232C276 252 190 252 164 236C146 222 156 198 146 176C138 152 134 120 150 104Z";
      const er = [0, 1, 2].map(i => glatt(Array.from({ length: 8 }, (_, j) => { const a = 45 + i * 9.5, v = rad(-116 + j * 14); return [98 + (a + 1.8 * sin(j * 2 + i)) * cos(v), 206 + (a + 1.8 * sin(j * 2 + i)) * sin(v) * 1.05]; }), false));
      const korn = Array.from({ length: 150 }, () => [66 + r() * 256, 70 + r() * 206]).filter(([x, y]) => !((x > 136 && x < 316 && y > 84 && y < 250) || Math.hypot(x - 98, y - 206) < 42));
      return h.pynt(`<ellipse cx="204" cy="298" rx="142" ry="10" fill="#5f7f3a" opacity=".2"/><path d="${bak}" fill="${h.lin(["#cfe09a", "#93ad52", "#6f8a38"], 40)}" stroke="#5f7731" stroke-width="1.8" stroke-linejoin="round"/>`) +
        h.d("vegg", `<path d="${ytre}" fill="${h.lin(["#dcebaa", "#b4cc72", "#8ba84a"], 60)}" stroke="#66803a" stroke-width="2"/>` + strek("M72 78Q74 63 88 62L300 54", "#fff", 2.4, `opacity=".7"`) + strek("M57 186L70 278M331 176L316 272", "#7d9a42", 1.3, `opacity=".7"`)) +
        h.d("plasma", `<path d="${indre}" fill="${h.rad([["#fbffef", 0], ["#e9f6cd", .6], ["#c5e09a", 1]], { x: .46, y: .44, r: .62 })}"/>`) +
        h.d("membran", membranstrek(h, indre, "#d98a4e", 6.5)) +
        h.pynt([[56, 128, -8], [324, 112, -10], [322, 226, 10], [200, 58, 90], [196, 287, 90], [56, 236, 8]].map(([x, y, v]) => `<path d="M-8 0H8" stroke="#5f7731" stroke-width="5" transform="translate(${x} ${y}) rotate(${v})"/><path d="M-9 0H9" stroke="#eef7d6" stroke-width="2.4" transform="translate(${x} ${y}) rotate(${v})"/>`).join("") + `<g fill="${K.ribo}" opacity=".6">${riboser(h, korn)}</g>`) +
        h.d("vakuole", `<path d="${vak}" fill="${h.rad([["#f4fcff", 0], ["#cdeaf7", .5], ["#8cc6e4", 1]], { x: .36, y: .3, r: .8 })}" stroke="#4f97bd" stroke-width="2.2"/>` + strek("M160 122Q176 98 226 96", "#fff", 6, `opacity=".85"`) + strek("M306 204Q300 226 280 234", "#fff", 3, `opacity=".6"`)) +
        h.d("er", er.map((d, i) => ror(h, d, h.lys(K.er, i * .08), 5.5)).join("") + er.map((d, i) => prikker(d, K.ribo, 2.4, 7, i * 2)).join("")) +
        h.d("kjerne", flytt(98, 206, k.kropp + k.kromatin + k.legeme) + strek("M71 194Q76 180 88 174", "#fff", 3.4, `opacity=".6"`)) +
        h.d("kloro", kl(286, 80, 8, .98) + kl(208, 76, -3, .98) + kl(130, 86, -14, .95) + kl(311, 146, 82, .9) + kl(302, 226, 108, .9) + kl(266, 264, -6, .86)) +
        h.d("mito", m(150, 262, 10, .78) + m(318, 190, 88, .54)) +
        h.d("golgi", golgi(h)(212, 262, 4, .6, .52));
    }
  });

  bilde("bakterie", {
    navn: "Bakterie", b: 380, h: 300, bunn: "lab",
    deler: {
      dna: ["DNA i en ring", [176, 134], [150, 20, "start"], "Arvestoffet ligger fritt i cellen som én lang, sammenkrøllet ring. Bakterier har ingen cellekjerne."],
      plasmid: ["plasmid", [84, 146], [6, 62, "start"], "En liten ekstra ring med DNA. Bakterier kan gi plasmider til hverandre."],
      ribosom: ["ribosomer", [229, 108], [374, 34, "end"], "Små korn som bygger proteiner.", [100, 182]],
      plasma: ["cytoplasma", [239, 128], [374, 74, "end"], "Geleen inne i cellen. Her skjer alle reaksjonene."],
      membran: ["cellemembranen", [196, 201], [156, 290, "start"], "Den tynne hinnen rundt cytoplasmaet. Den styrer hva som slipper inn og ut."],
      vegg: ["celleveggen", [128, 207], [34, 276, "start"], "Et stivt skall som gir bakterien form."],
      kapsel: ["kapsel", [96, 86], [40, 28, "start"], "Et slimlag som noen bakterier har ytterst. Det beskytter mot uttørking og immunforsvaret."],
      flagell: ["flagell", [334, 196], [374, 262, "end"], "En tråd som snurrer rundt som en propell og driver bakterien fram."],
      pili: ["pili", [44, 176], [6, 236, "start"], "Korte hår som bakterien bruker til å feste seg med."]
    },
    tegn: (h, o) => {
      const r = slump(9), kaps = (d, x0 = 46, x1 = 244, y0 = 82, y1 = 218) => { const a = (y1 - y0) / 2 + d, y = (y0 + y1) / 2, l = x0 + (y1 - y0) / 2, q = x1 - (y1 - y0) / 2 + 26; return `M${l} ${y - a}H${q}C${q + a * .62} ${y - a} ${q + a} ${y - a * .55} ${q + a} ${y}C${q + a} ${y + a * .55} ${q + a * .62} ${y + a} ${q} ${y + a}H${l}C${l - a * .55} ${y + a} ${l - a} ${y + a * .55} ${l - a} ${y}C${l - a} ${y - a * .55} ${l - a * .55} ${y - a} ${l} ${y - a}Z`; };
      const pil = Array.from({ length: 26 }, (_, i) => { const v = rad(96 + i * 7) + r() * .06, topp = i > 12, x = 114 + 68 * cos(v), y = 150 + 68 * sin(v), l = 13 + r() * 7, k = (r() - .5) * 10; return `M${rd(x)} ${rd(y)}q${rd(cos(v) * l * .5 + k * .5)} ${rd(sin(v) * l * .5)} ${rd(cos(v) * l + k)} ${rd(sin(v) * l)}`; }).join("") + Array.from({ length: 13 }, (_, i) => { const x = 118 + i * 9 + r() * 5, s = i % 2 ? 1 : -1, l = 12 + r() * 8; return `M${rd(x)} ${150 + s * 68}q${rd((r() - .5) * 6)} ${rd(s * l * .5)} ${rd((r() - .5) * 9)} ${rd(s * l)}`; }).join("");
      const flag = (y, a) => glatt(Array.from({ length: 15 }, (_, i) => [266 + i * 7, y + i * a + Math.min(1, i / 3) * 12 * sin(i * .95)]), false);
      // DNA-ringen: en lang løkke som krøller seg
      const tr = glatt(Array.from({ length: 84 }, (_, i) => { const v = i / 84 * 2 * PI; return [168 + 40 * cos(v) + 17 * cos(9 * v + .5) + 9 * cos(4 * v), 149 + 20 * sin(v) + 14 * sin(9 * v + .5) + 6 * sin(5 * v + 1)]; }));
      const ribo = Array.from({ length: 230 }, () => [62 + r() * 210, 96 + r() * 108]).filter(([x, y]) => { const dx = Math.max(0, 110 - x, x - 214), a = Math.hypot(dx, y - 150); return a < 46 && ((x - 168) / 72) ** 2 + ((y - 148) / 42) ** 2 > 1 && Math.hypot(x - 84, y - 152) > 16 && Math.hypot(x - 244, y - 174) > 13; });
      const flagTegn = (d, s = "") => `<g ${s}>${ror(h, d, "#b78fd6", 3.4, .5)}</g>`, vind = h.anim && !merket(o);
      return h.pynt(`<ellipse cx="170" cy="244" rx="120" ry="8" fill="#8a86ab" opacity=".22"/>`) +
        h.d("flagell", [[136, -1.6], [152, 1.2], [166, 3.6]].map(([y, a], i) => flagTegn(flag(y, a), vind ? `class="b-vugg" style="transform-origin:0% 50%;--v:${1.3 + i * .2}s;--a:3deg"` : "")).join("") + [[136], [152], [166]].map(([y]) => `<rect x="259" y="${y - 4.5}" width="11" height="9" rx="3" fill="${lodd(h, "#9a74c0")}" stroke="#5f4085" stroke-width="1.2"/>`).join("")) +
        h.d("pili", strek(pil, "#7a9a5f", 1.9) ) +
        h.d("kapsel", `<path d="${kaps(0)}" fill="${h.rad([["#f3fbe4", .6, .9], ["#cfe6b0", 1, .95]], { x: .45, y: .4, r: .62 })}" stroke="#93b56c" stroke-width="1.4"/>`) +
        h.d("vegg", `<path d="${kaps(-8)}" fill="${h.lin(["#f0cf8b", "#d9a24d", "#ab7429"])}" stroke="#8a5a1c" stroke-width="1.4"/>` + strek("M74 122Q86 95 114 93H206", "#fff", 2.2, `opacity=".65"`)) +
        h.d("plasma", `<path d="${kaps(-17)}" fill="${h.rad([["#fffdf4", 0], ["#fdf0d3", .6], ["#f1cf97", 1]], { x: .45, y: .42, r: .62 })}"/>`) +
        h.d("membran", membranstrek(h, kaps(-17), K.membran, 7)) +
        h.d("ribosom", `<g fill="${K.ribo}" opacity=".85">${ribo.map(([x, y]) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="2.5"/>`).join("")}</g>`) +
        h.d("dna", strek(tr, "#3d4a86", 4.6) + strek(tr, "#7d8cd0", 2.6) + prikker(tr, "#fff", 1.2, 5.5)) +
        h.d("plasmid", [[84, 152, 10], [244, 174, 8]].map(([x, y, a]) => { const d = `M${x - a} ${y}a${a} ${a * .8} 0 1 1 ${2 * a} 0a${a} ${a * .8} 0 1 1 ${-2 * a} 0`; return strek(d, "#96356a", 4.4) + strek(d, "#e17aa9", 2.4); }).join(""));
    }
  });

  // Virus: en bakteriofag (angriper bakterier) og et kappekledd RNA-virus skåret opp
  const fag = (h, { dna = true } = {}) => {
    const hode = "M0-62L34-44V-8L0 12L-34-8V-44Z", bein = [[-1, 58, 46], [-1, 40, 58], [-1, 18, 64], [1, 18, 64], [1, 40, 58], [1, 58, 46]].map(([s, x, y]) => `M${s * 9} 80L${s * (x * .62 + 6)} ${y - 6 + 8}L${s * x} ${112 + (64 - y) * -.1}`).join("");
    const sn = glatt(Array.from({ length: 22 }, (_, i) => [(i % 2 ? 1 : -1) * (21 - Math.abs(i - 11) * .55), -46 + i * 2.2]), false);
    return { bein: strek(bein, "#54407f", 4.2) + strek(bein, "#a68fd6", 2.2) + [[-1, 58, 46], [-1, 40, 58], [-1, 18, 64], [1, 18, 64], [1, 40, 58], [1, 58, 46]].map(([s, x, y]) => `<circle cx="${rd(s * (x * .62 + 6))}" cy="${y + 2}" r="2.8" fill="#54407f"/>`).join(""),
      hale: `<rect x="-5" y="8" width="10" height="70" fill="${h.lin(["#6f8fd0", "#d9e5fb", "#4d6cb0"], 0)}"/>` + Array.from({ length: 10 }, (_, i) => `<rect x="-9.5" y="${16 + i * 5.9}" width="19" height="5" rx="2.5" fill="${husk(h, "hylse", () => h.lin(["#4c69b3", "#a9c0f0", "#3c5596"], 0))}" stroke="#2d437e" stroke-width=".9"/>`).join("") + `<rect x="-12" y="8" width="24" height="7" rx="3" fill="${h.lin(["#8f6fc9", "#cdb8ee", "#6d4fa8"], 0)}" stroke="#54407f" stroke-width="1.1"/><path d="M-15 76H15L11 85H-11Z" fill="${h.lin(["#8f6fc9", "#cdb8ee", "#6d4fa8"], 0)}" stroke="#54407f" stroke-width="1.2" stroke-linejoin="round"/>` + [-8, 0, 8].map(x => `<path d="M${x - 2} 85L${x} 92L${x + 2} 85Z" fill="#54407f"/>`).join(""),
      hode: `<path d="${hode}" fill="${h.lin(["#9fd3c0", "#5fb098", "#357f6b"], 30)}" stroke="#23604f" stroke-width="1.8" stroke-linejoin="round"/>` + (dna ? `<path d="M0-55L28-40V-11L0 5L-28-11V-40Z" fill="#eafaf4" stroke="#23604f" stroke-width="1.1" stroke-linejoin="round"/>` : `<path d="M0-62L-20-30H20ZM-34-44L-20-30L-34-8M34-44L20-30L34-8M-20-30L0 12L20-30M-34-8L0 12" fill="none" stroke="#23604f" stroke-width="1.1" stroke-linejoin="round" opacity=".7"/><path d="M0-62L-34-44L-20-30Z" fill="#fff" opacity=".35"/><path d="M0-62L-20-30H20Z" fill="#fff" opacity=".18"/><path d="M34-44V-8L20-30Z" fill="#12493a" opacity=".22"/>`),
      arv: strek(sn, "#8e2f28", 3.4) + strek(sn, "#f08b80", 1.7) };
  };
  const pigg = h => figur(h, "pigg", () => `<path d="M-2.2 1V-12H2.2V1Z" fill="#b8434b" stroke="#7a2230" stroke-width=".9"/><path d="M-9-19Q-9-25-4-24Q0-28 4-24Q9-25 9-19Q9-12 3-12H-3Q-9-12-9-19Z" fill="${kule(h, "#e2656c")}" stroke="#7a2230" stroke-width="1.1"/>`);
  const korona = (h, r = 52, snitt = true) => {
    const p = pigg(h), n = 16, ut = Array.from({ length: n }, (_, i) => p(r * cos(i / n * 2 * PI), r * sin(i / n * 2 * PI), i / n * 360 + 90, r / 60)).join(""), sn = [glatt(Array.from({ length: 30 }, (_, i) => { const v = i * .72, a = r * (.24 + .4 * (i / 30)); return [a * cos(v) + 2 * sin(i * 2), a * sin(v) * .94 + 2 * cos(i * 1.7)]; }), false)];
    return { pigger: ut, kappe: `<circle r="${r}" fill="${kule(h, "#e9a05c")}"/>` + membranstrek(h, `M${-r + 3} 0A${r - 3} ${r - 3} 0 1 1 ${r - 3} 0A${r - 3} ${r - 3} 0 1 1 ${-r + 3} 0`, "#e08f46", 7), indre: `<circle r="${r - 7}" fill="${h.rad(["#fffaf0", "#fbe4c4", "#efbf8a"], { x: .42, y: .38, r: .68 })}"/>`,
      arv: strek(sn[0], "#8b3c94", 4.6) + strek(sn[0], "#d592dc", 2.4) + prikker(sn[0], "#6c2a78", 5.2, 9.5) + prikker(sn[0], "#efc3f3", 1.8, 9.5) };
  };
  bilde("virus", {
    navn: "To slags virus", b: 380, h: 280, bunn: "lab",
    deler: {
      fag: ["bakteriofag", [96, 189], [96, 270, "middle"], "Et virus som angriper bakterier. Det lander på bakterien og sprøyter inn arvestoffet sitt.", ["fagarv", "hode", "hale", "bein"]],
      hode: ["proteinkappe\n(kapsid)", [70, 84], [6, 18, "start"], "Skallet av protein som beskytter arvestoffet."],
      fagarv: ["arvestoff", [104, 78], [156, 22, "middle"], "DNA eller RNA med oppskriften på nye virus."],
      hale: ["hale", [98, 150], [176, 158, "middle"], "Et rør som arvestoffet sprøytes gjennom."],
      bein: ["halefibre", [44, 178], [6, 246, "start"], "Tynne bein som kjenner igjen og fester seg til bakterien."],
      influ: ["virus med membran", [270, 197], [270, 270, "middle"], "Et virus med en fetthinne ytterst, slik som koronavirus og influensavirus. Såpe ødelegger hinnen.", ["pigg", "hinne", "rna"]],
      pigg: ["overflateprotein", [309, 78], [374, 22, "end"], "Pigger som passer til mottakere på cellene våre. Slik kommer viruset inn."],
      hinne: ["membran", [324, 136], [374, 236, "end"], "En hinne av fett som viruset tar med seg fra cellen det ble laget i."],
      rna: ["RNA", [240, 142], [200, 236, "middle"], "Arvestoffet til viruset, pakket rundt proteiner."]
    },
    tegn: h => {
      const f = fag(h), k = korona(h, 50), s = x => flytt(96, 96, x, 0, 1.06), c = x => flytt(270, 134, x);
      return h.pynt(`<ellipse cx="96" cy="222" rx="66" ry="7" fill="#8a86ab" opacity=".22"/><ellipse cx="270" cy="222" rx="56" ry="7" fill="#8a86ab" opacity=".22"/>`) + h.d("bein", s(f.bein)) + h.d("hale", s(f.hale)) + h.d("hode", s(f.hode)) + h.d("fagarv", s(f.arv)) + h.d("pigg", c(k.pigger)) + h.d("hinne", c(k.kappe)) + h.pynt(c(k.indre)) + h.d("rna", c(k.arv)) + h.pynt(strek("M232 116Q240 98 258 92", "#fff", 3.6, `opacity=".7"`));
    }
  });

  bilde("soppcelle", {
    navn: "Soppceller", b: 380, h: 320, bunn: "varm",
    deler: {
      hatt: ["sopp", [70, 66], [6, 20, "start"], "Det vi ser over jorda, er bare fruktlegemet. Resten av soppen er tynne tråder i jorda."],
      hyfe: ["hyfer", [44, 142], [6, 196, "start"], "Tynne tråder av soppceller etter hverandre. Alle trådene til sammen heter mycel."],
      vegg: ["cellevegg av kitin", [250, 141], [372, 20, "end"], "Et stivt skall av kitin, det samme stoffet som i skallet til insekter."],
      membran: ["cellemembranen", [300, 124], [374, 56, "end"], "Den tynne hinnen innenfor celleveggen. Den styrer hva som slipper inn og ut."],
      kjerne: ["cellekjerne", [124, 242], [6, 262, "start"], "Her ligger DNA-et. Sopp har cellekjerne, akkurat som dyr og planter."],
      mito: ["mitokondrie", [257, 196], [212, 308, "start"], "Cellens kraftverk, der sukker blir brent til ATP."],
      vakuole: ["vakuole", [308, 166], [374, 250, "end"], "Et rom med vann, næring og avfall."],
      skille: ["skillevegg med hull", [174, 238], [58, 308, "start"], "Veggen mellom to celler. Gjennom hullet kan næring og celledeler flyte videre."],
      ribosom: ["ribosomer", [288, 197], [374, 284, "end"], "Små korn som bygger proteiner."]
    },
    tegn: h => {
      const r = slump(4), m = mito(h), k = kjerne(h, 22, 3), sirk = `<circle cx="246" cy="184" r="0"/>`;
      // Hyfen går på skrå, tegnes vannrett og snus
      const ror1 = "M-140-44H104C140-44 158-24 158 0C158 24 140 44 104 44H-140Z", ror2 = "M-140-34H102C130-34 146-18 146 0C146 18 130 34 102 34H-140Z", gren = "M-52-44C-50-70-60-92-74-112L-26-126C-14-100-6-74-8-44Z", gren2 = "M-42-36C-40-70-52-96-64-118L-36-128C-24-98-16-72-18-36Z";
      const cel = s => `<g transform="translate(222 196) rotate(-24)">${s}</g>`, kn = Array.from({ length: 150 }, () => [-126 + r() * 262, -28 + r() * 56]).concat([[60, 28], [66, 25], [54, 26]]).filter(([x, y]) => Math.hypot(x + 14, y - 2) > 27 && Math.abs(x + 62) > 14 && !(x > 58 && x < 118 && Math.abs(y) < 28) && !(x > 12 && x < 56 && y > -8) );
      const lupe = `M62 150L118 116M84 168L150 226`, tre = "M66 108C62 122 50 128 36 140S20 152 14 166M66 108C68 126 76 134 74 152S84 170 80 178M70 110C80 122 96 122 108 134S122 140 128 150M50 130C44 134 30 132 20 138M74 140C84 146 92 146 98 156";
      return h.pynt(`<path d="M0 108Q60 98 146 106L146 108Q100 200 0 210Z" fill="${h.lin(["#b98a5a", "#d9b78e"])}" opacity=".55"/><path d="M0 108Q60 98 150 106" fill="none" stroke="#7ba04c" stroke-width="5" stroke-linecap="round"/>`) +
        h.d("hyfe", strek(tre, "#a8906a", 3.2) + strek(tre, "#fffaf0", 1.7)) +
        h.d("hatt", `<path d="M56 108C60 92 60 80 57 66H81C78 80 79 94 84 108Q70 114 56 108Z" fill="${h.lin(["#fffaf0", "#eadcc2", "#c9b48e"], 0)}" stroke="#a48f68" stroke-width="1.4"/><path d="M30 66C32 44 50 32 70 32C92 32 108 46 109 66C98 74 42 74 30 66Z" fill="${h.rad(["#e3a56c", "#b8703a", "#7f4520"])}" stroke="#6b3a1b" stroke-width="1.6"/><path d="M34 67Q70 77 105 67" fill="none" stroke="#f3e0bf" stroke-width="3"/><path d="M44 52Q50 41 62 39" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`) +
        h.pynt(`<circle cx="44" cy="142" r="11" fill="none" stroke="#3d3a5c" stroke-width="2.2"/><path d="M51 133L112 104M46 153L98 250" stroke="#3d3a5c" stroke-width="1.2" stroke-dasharray="4 4" opacity=".6"/>`) +
        h.klipp(`<path d="M150 0H380V320H92L80 236Q110 130 150 88Z"/>`,
          h.d("vegg", cel(`<path d="${gren}" fill="${h.lin(["#d8b98a", "#b08a55"], 0)}" stroke="#7f5f33" stroke-width="1.8"/><path d="${ror1}" fill="${h.lin(["#f0dcb6", "#d0a970", "#99713d"])}" stroke="#7f5f33" stroke-width="1.8"/>` + strek("M-120-39H100Q128-39 142-24", "#fff", 2.4, `opacity=".7"`))) +
          h.pynt(cel(`<path d="${gren2}" fill="#fbeeda"/><path d="${ror2}" fill="${h.rad([["#fffdf6", 0], ["#fdf0da", .6], ["#f0d2a4", 1]], { x: .5, y: .42, r: .6 })}"/>`)) +
          h.d("membran", cel(membranstrek(h, "M-140-34H-38C-38-70-50-96-62-120M-34-130C-22-98-14-72-14-34H102C130-34 146-18 146 0C146 18 130 34 102 34H-140", K.membran, 6))) +
          h.d("ribosom", cel(`<g fill="${K.ribo}" opacity=".8">${riboser(h, kn)}</g>`)) +
          h.d("skille", cel(`<path d="M-66-37V-9Q-62-5-58-9V-37ZM-66 37V9Q-62 5-58 9V37Z" fill="${h.lin(["#e6c896", "#b08a55"], 0)}" stroke="#7f5f33" stroke-width="1.5"/><circle cx="-73" cy="0" r="3" fill="#7f5f33"/><circle cx="-51" cy="1" r="3" fill="#7f5f33"/>`)) +
          h.d("kjerne", cel(flytt(-14, 0, k.kropp + k.kromatin + k.legeme) + flytt(-104, 2, k.kropp + k.kromatin + k.legeme, 0, .9))) +
          h.d("mito", cel(m(34, 14, 12, .72) + m(28, -20, -6, .66) + m(126, -10, 64, .62))) +
          h.d("vakuole", cel(`<ellipse cx="88" cy="2" rx="28" ry="24" fill="${h.rad(["#f4fcff", "#cdeaf7", "#8cc6e4"])}" stroke="#4f97bd" stroke-width="1.7"/>` + strek("M70-8Q76-17 88-17", "#fff", 3.6, `opacity=".85"`))));
    }
  });

  /* ---------- Størrelser, mikroskop, celletyper og vev ---------- */
  // Et menneske i helfigur, forfra. (0, 0) er mellom føttene, høyden er ca. 170
  const menneske = (h, { hud = "#c98d62", har = "#3a2418", genser = "#3f83d8", bukse = "#40486b", sko = "#2e3148", langt = false } = {}) => {
    const hm = h.mork(hud, .22), gm = h.mork(genser, .28), bm = h.mork(bukse, .3);
    return (langt ? `<path d="M-15-150C-19-128-17-120-19-112C-10-106 10-106 19-112C17-120 19-128 15-150Z" fill="${har}"/>` : "") +
      `<path d="M-17-76C-19-48-15-26-15-4H-3C-2-28-1-48 0-62C1-48 2-28 3-4H15C15-26 19-48 17-76Z" fill="${lodd(h, bukse, 0)}" stroke="${bm}" stroke-width="1.4" stroke-linejoin="round"/>` +
      `<path d="M-15-5Q-22-1-21 2H-2V-5ZM15-5Q22-1 21 2H2V-5Z" fill="${sko}"/>` +
      `<path d="M-23-112C-30-98-33-84-34-68L-28-66C-25-80-21-90-17-98ZM23-112C30-98 33-84 34-68L28-66C25-80 21-90 17-98Z" fill="${lodd(h, genser, 0)}" stroke="${gm}" stroke-width="1.3"/><path d="M-35-68Q-38-58-33-55Q-28-55-28-66ZM35-68Q38-58 33-55Q28-55 28-66Z" fill="${hud}" stroke="${hm}" stroke-width="1.2"/>` +
      `<path d="M-6-128V-116H6V-128Z" fill="${h.mork(hud, .12)}"/><path d="M-7-118Q-20-117-24-110Q-18-92-18-72Q0-67 18-72Q18-92 24-110Q20-117 7-118Q0-112-7-118Z" fill="${lodd(h, genser, 0)}" stroke="${gm}" stroke-width="1.4" stroke-linejoin="round"/>` +
      `<path d="M-12-145C-12-160 12-160 12-145C12-131 6-124 0-124C-6-124-12-131-12-145Z" fill="${husk(h, "hud" + hud, () => h.rad([h.lys(hud, .3), hud, h.mork(hud, .14)]))}" stroke="${hm}" stroke-width="1.2"/><path d="M-13-143C-15-162-4-166 2-164C13-164 15-154 13-143C11-150 8-153 4-153C-2-151-9-152-13-143Z" fill="${har}"/><circle cx="-4.5" cy="-142" r="1.3" fill="#2a1a14"/><circle cx="4.5" cy="-142" r="1.3" fill="#2a1a14"/><path d="M-3.5-133Q0-130.5 3.5-133" fill="none" stroke="${h.mork(hud, .45)}" stroke-width="1.2" stroke-linecap="round"/>`;
  };
  bilde("storrelser", {
    navn: "Fra atom til menneske", b: 390, h: 350, bunn: "lab",
    deler: {
      atom: ["atom", [24, 84], [8, 20, "start"], "Omtrent 0,1 nanometer. Alt er bygd av atomer."],
      glukose: ["druesukker", [57, 190], [6, 240, "start"], "Et molekyl på omtrent 1 nanometer."],
      protein: ["protein", [84, 84], [66, 20, "start"], "Omtrent 5 til 10 nanometer. Et stort molekyl som gjør en jobb i cellen."],
      virus: ["virus", [122, 192], [118, 240, "middle"], "Omtrent 100 nanometer. Så lite at det trengs elektronmikroskop for å se det."],
      bakterie: ["bakterie", [166, 82], [166, 20, "middle"], "Omtrent 1 til 2 mikrometer. Kan ses i lysmikroskop."],
      celle: ["dyrecelle", [200, 192], [194, 240, "middle"], "Omtrent 10 til 30 mikrometer. De aller fleste cellene er for små til å se med øyet."],
      egg: ["eggcelle", [224, 82], [240, 20, "middle"], "Den største cellen i kroppen vår, omtrent 0,1 millimeter. Du kan så vidt se den som en liten prikk."],
      maur: ["maur", [282, 188], [270, 240, "middle"], "Omtrent en halv centimeter."],
      mus: ["mus", [317, 82], [306, 20, "middle"], "Omtrent 8 centimeter, uten hale."],
      menneske: ["menneske", [364, 186], [384, 240, "end"], "Omtrent 1,7 meter. Kroppen har mange tusen milliarder celler."],
      oye: ["øyet", [298, 276], [298, 281, "middle"], "Det vi kan se uten hjelpemidler, ned til omtrent 0,1 millimeter."],
      lys: ["lysmikroskop", [262, 304], [262, 309, "middle"], "Forstørrer opptil rundt 1000 ganger. Viser celler og bakterier, ned til omtrent 0,2 mikrometer."],
      elektron: ["elektronmikroskop", [200, 332], [200, 337, "middle"], "Bruker elektroner i stedet for lys, og kan vise virus, celledeler og til og med store molekyler."]
    },
    tegn: h => {
      const X = p => 24 + (p + 10) * 33.2, Y = 138, punkt = (p, opp) => strek(`M${rd(X(p))} ${opp ? Y - 14 : Y + 14}V${opp ? 112 : 168}`, "#8a86ab", 1.4, `stroke-dasharray="2 4"`);
      const tikk = Array.from({ length: 11 }, (_, i) => i % 3 === 1 ? "" : `<path d="M${rd(X(i - 10))} ${Y - 6}V${Y + 6}" stroke="#fff" stroke-width="2" stroke-linecap="round"/>`).join("") + [[-9, "1 nm"], [-6, "1 µm"], [-3, "1 mm"], [0, "1 m"]].map(([p, t]) => tekst(X(p) + (p ? 0 : -4), Y + 5, t, { s: 13, f: "#fff", halo: "#4b4a78" })).join("");
      const balle = (x, y, r, f) => perle(h, x, y, r, f, .9), prot = glatt(Array.from({ length: 26 }, (_, i) => { const v = i * .92; return [84 + (4 + 11 * Math.abs(sin(i * .37))) * cos(v), 84 + (4 + 11 * Math.abs(cos(i * .31))) * sin(v)]; }), false), k = korona(h, 12), kj = kjerne(h, 40, 5), m = mito(h);
      const sekskant = Array.from({ length: 6 }, (_, i) => [57 + 9 * cos(rad(i * 60)), 190 + 9 * sin(rad(i * 60))]);
      const felt = (x0, x1, y, f, ik) => `<rect x="${rd(x0)}" y="${y - 11}" width="${rd(x1 - x0)}" height="22" rx="11" fill="${h.lin([h.lys(f, .55), h.lys(f, .2)], 90)}" stroke="${h.mork(f, .2)}" stroke-width="1.4"/>` + flytt(x0 + 15, y, ik);
      return h.pynt(`<rect x="8" y="${Y - 13}" width="374" height="26" rx="13" fill="${h.lin(["#5b5a96", "#7f78c0", "#a77fc4"], 0)}"/>${tikk}` + [[-10, 1], [-9, 0], [-8.2, 1], [-7, 0], [-5.72, 1], [-4.7, 0], [-3.98, 1], [-2.25, 0], [-1.15, 1], [.23, 0]].map(([p, o]) => punkt(p, o)).join("")) +
        h.d("atom", `<g fill="none" stroke="#3f83d8" stroke-width="1.3"><ellipse cx="24" cy="84" rx="15" ry="5.5" transform="rotate(30 24 84)"/><ellipse cx="24" cy="84" rx="15" ry="5.5" transform="rotate(-30 24 84)"/></g>` + balle(24, 84, 4.6, "#e2574c") + balle(37, 91.5, 2.4, "#3f83d8") + balle(11, 91.5, 2.4, "#3f83d8")) +
        h.d("glukose", strek("M" + sekskant.map(p => p.map(rd).join(" ")).join("L") + "Z", "#6b6b78", 3) + sekskant.map(([x, y], i) => strek(`M${rd(x)} ${rd(y)}L${rd(57 + 16 * cos(rad(i * 60)))} ${rd(190 + 16 * sin(rad(i * 60)))}`, "#6b6b78", 2) + balle(57 + 16 * cos(rad(i * 60)), 190 + 16 * sin(rad(i * 60)), 3.3, i % 2 ? "#e2574c" : "#dfe3ea") + balle(x, y, 4.2, i === 5 ? "#e2574c" : "#55596b")).join("")) +
        h.d("protein", ror(h, prot, "#5f7fc4", 5, .6)) +
        h.d("virus", flytt(122, 192, k.pigger + k.kappe + k.indre + `<path d="M-5 0Q-3-5 1-3T5 1T-2 5" fill="none" stroke="#b566bd" stroke-width="2"/>`)) +
        h.d("bakterie", flytt(166, 82, `<g transform="rotate(-24)"><path d="M17 0Q22-5 26 0T34 1" fill="none" stroke="#a67fc9" stroke-width="2" stroke-linecap="round"/><rect x="-18" y="-9.5" width="36" height="19" rx="9.5" fill="${lodd(h, "#93c46a")}" stroke="#547a33" stroke-width="1.6"/><path d="M-9-1Q-4-5 0 0T9 0Q6 5 0 3T-9-1Z" fill="none" stroke="#46548f" stroke-width="1.5"/><path d="M-11-6H6" stroke="#fff" stroke-width="2" stroke-linecap="round" opacity=".7"/></g>`)) +
        h.d("celle", flytt(200, 192, `<path d="${klump(slump(5), 0, 0, 22, 19, 10, .06)}" fill="${h.rad(["#fffaf1", "#fbdfc4", "#efb48c"])}" stroke="${h.mork(K.membran, .2)}" stroke-width="2.2"/>` + `<g transform="translate(-3 1) scale(.21)">${kj.kropp + kj.legeme}</g>` + m(11, -8, 40, .22) + m(10, 9, -30, .22) + m(-13, -9, -40, .2))) +
        h.d("egg", flytt(224, 82, Array.from({ length: 15 }, (_, i) => balle(20.5 * cos(i / 15 * 2 * PI), 20.5 * sin(i / 15 * 2 * PI), 4.4, "#f3b98a")).join("") + `<circle r="17.5" fill="#fdf1f4" stroke="#d9a6b5" stroke-width="1.4"/><circle r="14.5" fill="${h.rad(["#fff3e2", "#f7cfa0", "#e4a564"])}" stroke="#b97a3a" stroke-width="1.2"/>` + balle(3, -2, 5, "#b18adb"))) +
        h.d("maur", flytt(282, 190, `<path d="M-8 0L-15-7L-20-4M-8 2L-13 9L-19 11M-3 1L-4 10L-8 14M-3-1L-1-10L-6-14M1 1L7 9L12 11M1-1L9-8L14-6M-13-3Q-19-9-23-8M-14-1" fill="none" stroke="#5a2f1b" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><ellipse cx="11" cy="1" rx="8.5" ry="6" fill="${kule(h, "#8c4a27")}" stroke="#4d2513" stroke-width="1"/><ellipse cx="-2.5" cy="0" rx="5.5" ry="3.6" fill="${kule(h, "#8c4a27")}" stroke="#4d2513" stroke-width="1"/><circle cx="-12" cy="-1" r="4.6" fill="${kule(h, "#8c4a27")}" stroke="#4d2513" stroke-width="1"/>`)) +
        h.d("mus", flytt(317, 82, `<path d="M15 8Q30 10 27-2T31-14" fill="none" stroke="#c99a92" stroke-width="2.2" stroke-linecap="round"/><path d="M-20 8C-22 4-17-3-10-5C-6-12 6-15 13-8C20-1 20 8 14 11H-8Q-16 12-20 8Z" fill="${h.rad(["#cdb8a5", "#9c8270", "#6d5647"])}" stroke="#5a4538" stroke-width="1.3"/><circle cx="-7" cy="-7" r="5" fill="#e0b5ab" stroke="#5a4538" stroke-width="1.2"/><circle cx="-14.5" cy="2" r="1.5" fill="#1d1a2f"/><circle cx="-20.5" cy="7" r="1.7" fill="#d98c86"/><path d="M-9 12h5M6 12h6" stroke="#c99a92" stroke-width="2.4" stroke-linecap="round"/>`)) +
        h.d("menneske", flytt(364, 224, menneske(h, { langt: true, genser: "#e8693c" }), 0, .33)) +
        h.d("oye", felt(X(-4), 382, 276, "#f0b02e", `<path d="M-9 0Q0-8 9 0Q0 8-9 0Z" fill="#fff" stroke="#6b4a10" stroke-width="1.3"/><circle r="3.6" fill="#3a7fb0"/><circle r="1.6" fill="#1d1a2f"/>`)) +
        h.d("lys", felt(X(-6.7), 382, 304, "#4aa3df", `<path d="M-2-8L4-5L1 2L-5-1ZM-6 8H6M2-2Q7 3 3 8M-6 3H1" fill="none" stroke="#17486b" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>`)) +
        h.d("elektron", felt(X(-10) - 14, 382, 332, "#8f6fc9", `<rect x="-3.5" y="-9" width="7" height="12" rx="1.5" fill="#fff" stroke="#3f2a72" stroke-width="1.4"/><path d="M-7 3H7V8H-7Z" fill="#fff" stroke="#3f2a72" stroke-width="1.4"/><path d="M0-6V6" stroke="#3f2a72" stroke-width="1.4"/>`));
    }
  });

  bilde("mikroskop", {
    navn: "Lysmikroskop", b: 390, h: 350, bunn: "lab",
    deler: {
      okular: ["okular", [330, 44], [384, 20, "end"], "Linsen du ser gjennom. Den forstørrer som regel 10 ganger."],
      tubus: ["tubus", [292, 76], [384, 82, "end"], "Røret mellom okularet og objektivet."],
      revolver: ["revolver", [228, 112], [168, 20, "start"], "Dreieskiven med objektivene. Vri på den for å bytte forstørrelse."],
      objektiv: ["objektiv", [221, 160], [96, 190, "start"], "Linsen nærmest prøven. Forstørrer for eksempel 4, 10 eller 40 ganger."],
      preparat: ["preparat", [186, 206], [60, 220, "start"], "Prøven ligger i en dråpe vann på et objektglass, med et tynt dekkglass over."],
      bord: ["objektbord", [176, 217], [58, 250, "start"], "Her ligger prøven. Klemmene holder glasset på plass."],
      kondensor: ["kondensor\nog blender", [212, 236], [66, 280, "start"], "Samler lyset på prøven. Med blenderen styrer du hvor mye lys som slipper gjennom."],
      lampe: ["lampe", [219, 284], [96, 326, "start"], "Sender lys opp gjennom prøven."],
      skrue: ["grovskrue\nog finskrue", [312, 250], [384, 278, "end"], "Flytter bordet opp og ned. Still først med den store, og gjør bildet skarpt med den lille."],
      stativ: ["stativ", [318, 176], [384, 180, "end"], "Hold her når du bærer mikroskopet, og støtt under foten med den andre hånden."],
      felt: ["synsfeltet", [72, 88], [72, 158, "middle"], "Det du ser når du kikker ned. Her er løkceller som er farget, så kjernene synes."]
    },
    tegn: (h, o) => {
      const hv = h.lin(["#ffffff", "#e6eaf3", "#b3bccf"], 0), hv2 = h.lin(["#ffffff", "#e3e8f2", "#aab4c9"]), k = "#7e879e", mk = h.lin(["#5b6584", "#8b95b3", "#39415c"], 0), r = slump(3);
      let celler = ""; for (let y = 0; y < 6; y++) for (let x = 0; x < 4; x++) { const X = -6 + x * 44 + (y % 2) * 22, Y = 20 + y * 23, a = () => (r() - .5) * 4; const d = glatt([[X + 4, Y + a()], [X + 20, Y - 1 + a()], [X + 38, Y + a()], [X + 42 + a(), Y + 10], [X + 38, Y + 20 + a()], [X + 20, Y + 21 + a()], [X + 4, Y + 20 + a()], [X + a(), Y + 10]]); const kx = X + 11 + r() * 20, ky = Y + 7 + r() * 7; celler += `<path d="${d}" fill="${["#f7ecd9", "#f3e3ec", "#efe6f5"][Math.floor(r() * 3)]}" stroke="#b58fb8" stroke-width="2.4"/><ellipse cx="${rd(kx)}" cy="${rd(ky)}" rx="4.6" ry="3.9" fill="#8f55a8" stroke="#6c3a86" stroke-width=".8"/><circle cx="${rd(kx + 1)}" cy="${rd(ky)}" r="1.3" fill="#5a2873"/>`; }
      const obj = (x, y, v, l, f) => flytt(x, y, `<path d="M-8 0H8V${l * .55}L5 ${l}H-5L-8 ${l * .55}Z" fill="${mk}" stroke="#2f3650" stroke-width="1.2" stroke-linejoin="round"/><rect x="-8" y="${rd(l * .28)}" width="16" height="4" fill="${f}"/><rect x="-3.5" y="${l - 1}" width="7" height="3" rx="1" fill="#bfe3f7" stroke="#2f3650" stroke-width=".8"/>`, v);
      return h.pynt(`<ellipse cx="248" cy="322" rx="104" ry="9" fill="#8a86ab" opacity=".28"/>` + strek("M322 46Q250 6 134 66", "#8f6fc9", 2, `stroke-dasharray="3 7" opacity=".7"`)) +
        h.d("felt", `<circle cx="72" cy="88" r="59" fill="#23284a"/>` + h.klipp(`<circle cx="72" cy="88" r="52"/>`, `<rect x="16" y="32" width="112" height="112" fill="#fff8ea"/>${celler}<circle cx="72" cy="88" r="52" fill="none" stroke="#23284a" stroke-width="10" opacity=".18"/>`) + `<path d="M30 66Q42 44 64 40" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".55"/>`) +
        // stativ og fot
        h.d("stativ", `<path d="M288 300C330 262 344 214 332 166C322 126 300 100 270 88L250 110C284 126 302 160 304 194C306 230 290 262 262 288Z" fill="${hv}" stroke="${k}" stroke-width="2" stroke-linejoin="round"/>` + strek("M292 120C313 144 321 176 317 208", "#fff", 5, `opacity=".9"`)) +
        h.d("stativ", `<path d="M160 306Q160 288 182 288H318Q336 288 336 306V314Q336 318 330 318H166Q160 318 160 314Z" fill="${hv2}" stroke="${k}" stroke-width="2"/>` + strek("M176 295H316", "#fff", 3, `opacity=".9"`)) +
        h.d("lampe", `<path d="M202 288L206 274H234L238 288Z" fill="${mk}" stroke="#2f3650" stroke-width="1.4"/><ellipse cx="220" cy="274" rx="14" ry="4.5" fill="${h.rad(["#ffffff", "#fff2a8", "#ffcf3f"], { x: .5, y: .5, r: .6 })}" stroke="#2f3650" stroke-width="1.2"/>`) +
        h.pynt(`<path class="${h.anim ? "b-blink" : ""}" style="--v:3s;--a:.6" d="M208 273L213 241H227L232 273Z" fill="#ffe36b" opacity=".6"/>`) +
        // bordet med kondensor under
        h.d("kondensor", `<path d="M203 224H237V234L230 242H210L203 234Z" fill="${mk}" stroke="#2f3650" stroke-width="1.4" stroke-linejoin="round"/><path d="M237 230H252" stroke="#2f3650" stroke-width="4" stroke-linecap="round"/>`) +
        h.d("bord", `<path d="M268 206H306V226H268Z" fill="${mk}" stroke="#2f3650" stroke-width="1.4"/><rect x="162" y="211" width="122" height="13" rx="3" fill="${h.lin(["#6d7795", "#454e6c", "#2c3350"])}" stroke="#23293f" stroke-width="1.5"/>`) +
        h.d("preparat", `<rect x="176" y="206.5" width="82" height="5" rx="1.5" fill="#cfeefb" stroke="#5e9fc2" stroke-width="1.2"/><rect x="206" y="203.5" width="28" height="3.4" rx="1" fill="#f3c5e2" stroke="#b06a97" stroke-width=".9"/>`) +
        h.d("bord", `<path d="M172 211Q174 201 194 204M272 211Q268 201 248 204" fill="none" stroke="#9aa4bd" stroke-width="3.2" stroke-linecap="round"/>`) +
        h.pynt(`<path d="M214 211H226L223 194H217Z" fill="#ffe36b" opacity=".55"/>`) +
        // hode, tubus, okular
        h.d("tubus", `<path d="M214 100Q210 78 230 72L262 66L286 92L282 112H224Q215 112 214 100Z" fill="${hv2}" stroke="${k}" stroke-width="2" stroke-linejoin="round"/>` + strek("M223 92Q222 82 234 79L258 74", "#fff", 4) + `<path d="M256 70L304 36L322 60L276 96Z" fill="${h.lin(["#ffffff", "#e3e8f2", "#a3adc4"], 55)}" stroke="${k}" stroke-width="2" stroke-linejoin="round"/>`) +
        h.d("okular", `<path d="M302 32L324 17Q329 14 333 19L347 38Q350 43 345 46L324 62Z" fill="${h.lin(["#6d7795", "#3e4663", "#262c45"], 55)}" stroke="#1f2438" stroke-width="1.6" stroke-linejoin="round"/><path d="M327 15L349 44" stroke="#8fd0f0" stroke-width="4" stroke-linecap="round"/><path d="M309 33L322 24" stroke="#fff" stroke-width="2.6" stroke-linecap="round" opacity=".55"/>`) +
        h.d("objektiv", obj(203, 122, 34, 32, "#e2574c") + obj(238, 122, -32, 30, "#f0b02e") + obj(220, 124, 0, 68, "#3f83d8")) +
        h.d("revolver", `<path d="M196 118Q198 108 222 108Q246 108 248 118Q247 131 222 132Q198 131 196 118Z" fill="${h.lin(["#7f89a8", "#4b5472", "#2f3650"])}" stroke="#23293f" stroke-width="1.5"/><path d="M203 116Q212 112 228 113" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".5"/>`) +
        h.d("skrue", `<circle cx="312" cy="250" r="19" fill="${h.rad(["#8b95b3", "#4b5472", "#262c45"])}" stroke="#1f2438" stroke-width="1.6"/>${Array.from({ length: 24 }, (_, i) => `<path d="M0-18.5V-14.5" stroke="#1f2438" stroke-width="1.3" transform="translate(312 250) rotate(${i * 15})"/>`).join("")}<circle cx="312" cy="250" r="9.5" fill="${h.rad(["#ffffff", "#c9d1e1", "#8791ab"])}" stroke="#39415c" stroke-width="1.4"/>`);
    }
  });

  // Liten cellekjerne til små celler
  const kjerneliten = (h, r = 10) => `<ellipse rx="${r}" ry="${rd(r * .86)}" fill="${kule(h, K.kjerne)}" stroke="#5a3f94" stroke-width="1.2"/><circle cx="${rd(r * .2)}" cy="${rd(r * .12)}" r="${rd(r * .32)}" fill="#5b3591"/><path d="M${rd(-r * .6)} ${rd(-r * .2)}Q${rd(-r * .4)} ${rd(-r * .6)} ${rd(r * .05)} ${rd(-r * .6)}" fill="none" stroke="#fff" stroke-width="1.5" stroke-linecap="round" opacity=".6"/>`;
  bilde("celler", {
    navn: "Celler med ulike oppgaver", b: 390, h: 372, bunn: "lab",
    deler: {
      nerve: ["nervecelle", [300, 80], [384, 22, "end"], "Lang og tynn, med mange utløpere. Den sender signaler raskt over lange avstander."],
      muskel: ["muskelcelle", [70, 180], [68, 242, "middle"], "Full av tråder som kan trekke seg sammen. Skjelettmuskelceller er lange og har mange kjerner."],
      blod: ["røde blodceller", [190, 196], [196, 242, "middle"], "Flate skiver uten kjerne, fulle av hemoglobin. Formen gir stor overflate, så oksygen kommer raskt inn og ut."],
      tarm: ["tarmcelle", [326, 186], [326, 242, "middle"], "Har små totter på toppen. De gir stor overflate, så cellen kan ta opp mye næring."],
      blad: ["bladcelle", [70, 300], [68, 364, "middle"], "En plantecelle full av kloroplaster. Den fanger lys og lager sukker."],
      rot: ["rothårcelle", [240, 306], [240, 364, "middle"], "En plantecelle i roten med et langt hår ut i jorda. Håret gir stor overflate til å suge opp vann og mineraler."]
    },
    tegn: h => {
      const kort = (x, y, b, hh) => `<rect x="${x}" y="${y}" width="${b}" height="${hh}" rx="14" fill="#fff" opacity=".62"/>`, m = mito(h), kl = kloro(h), r = slump(8);
      const gren = (d, b) => strek(d, "#b27421", b + 2) + strek(d, "#f4bf5a", b), nf = "#f0b54a";
      const dend = "M62 66C44 56 34 40 20 34M44 53C38 58 26 58 14 62M36 45C38 34 36 28 32 20M62 72C48 82 38 98 22 104M44 86C44 98 48 104 46 114M64 60C62 44 70 30 66 18M65 44C72 38 80 36 84 26M66 80C68 94 62 104 68 116M66 95C74 100 78 104 84 114M36 93C28 92 22 88 14 88", tykk = "M62 66C44 56 34 45 28 40M62 72C48 82 42 90 34 98M64 60C62 44 68 34 67 28M66 80C68 94 64 102 66 110";
      const myel = [104, 146, 188, 230, 272].map((x, i) => `<path d="M${x} ${60 + i * 3 + 1}Q${x + 2} ${54 + i * 3} ${x + 10} ${54 + i * 3}L${x + 26} ${56 + i * 3}Q${x + 35} ${57 + i * 3} ${x + 35} ${67 + i * 3}Q${x + 35} ${77 + i * 3} ${x + 26} ${76 + i * 3}L${x + 9} ${74 + i * 3}Q${x} ${73 + i * 3} ${x} ${60 + i * 3 + 1}Z" fill="${lodd(h, "#8fb8e0")}" stroke="#3f6a96" stroke-width="1.4"/><path d="M${x + 7} ${59 + i * 3}L${x + 25} ${60.5 + i * 3}" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".75"/>`).join("");
      const ende = "M308 81C324 82 334 70 350 60M322 80C338 82 350 84 366 82M318 81C332 90 340 100 354 106M336 88C346 92 356 94 366 98M336 70C342 62 344 56 342 48";
      const bl = (x, y, a, b, v) => flytt(x, y, `<ellipse rx="${a}" ry="${b}" fill="${h.rad(["#ff9a8c", "#e0483f", "#a52a28"])}" stroke="#7d1a1c" stroke-width="1.5"/><ellipse cx="1" cy="1.5" rx="${rd(a * .5)}" ry="${rd(b * .46)}" fill="${h.rad(["#a92a2a", "#c93a35", "#ea6a5c"], { x: .4, y: .3, r: .8 })}"/><path d="M${rd(-a * .74)} ${rd(-b * .3)}Q${rd(-a * .5)} ${rd(-b * .74)} 0 ${rd(-b * .78)}" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`, v);
      const jord = Array.from({ length: 34 }, () => [150 + r() * 226, 268 + r() * 84, 3 + r() * 6]).filter(([x, y, a]) => !(y > 288 - a && y < 326 + a && x < 226) && !(Math.abs(y - (306 + 5 * sin(x / 24))) < 12 + a && x > 200));
      return h.pynt(kort(6, 8, 378, 116) + kort(6, 132, 122, 116) + kort(134, 132, 122, 116) + kort(262, 132, 122, 116) + kort(6, 254, 122, 114) + `<rect x="134" y="254" width="250" height="114" rx="14" fill="${h.lin(["#e9d3b0", "#cfa978"])}"/>`) +
        h.d("nerve", gren(dend, 2.2) + gren(tykk, 4.5) + gren("M84 70C140 62 230 84 312 81", 4.5) + gren(ende, 2.4) + [[350, 60], [366, 82], [354, 106], [366, 98], [342, 48]].map(([x, y]) => perle(h, x, y, 4.2, nf, 1.3)).join("") + `<path d="M44 66C48 54 58 52 66 50C78 50 84 58 92 66C88 74 82 84 70 86C58 88 46 82 44 66Z" fill="${h.rad(["#ffe7ae", "#f4bf5a", "#cf8a2c"])}" stroke="#b27421" stroke-width="1.6"/>` + myel + flytt(66, 68, kjerneliten(h, 10))) +
        h.d("muskel", h.klipp(`<rect x="6" y="132" width="122" height="116"/>`, flytt(67, 182, `<path d="M-74-24C-40-29 40-29 74-24V24C40 29-40 29-74 24Z" fill="${h.lin(["#f7a79b", "#df6a60", "#a93a38"])}" stroke="#7d2526" stroke-width="1.8"/>` + strek(Array.from({ length: 17 }, (_, i) => `M${-68 + i * 8.5}-24.5Q${-64 + i * 8.5} 0 ${-68 + i * 8.5} 24.5`).join(""), "#8e2b2d", 3.6, `opacity=".55"`) + strek("M-74-14H74M-74-5H74M-74 5H74M-74 14H74", "#ffd2ca", 1, `opacity=".6"`) + strek("M-70-20C-40-25 40-25 70-20", "#fff", 3, `opacity=".5"`) + [[-44, -20], [6, -22], [48, -20], [-20, 21], [32, 21]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="9" ry="4" fill="${kule(h, K.kjerne)}" stroke="#5a3f94" stroke-width="1.2"/>`).join(""), -8))) +
        h.d("blod", bl(166, 162, 19, 15, -18) + bl(222, 170, 20, 15.5, 14) + bl(190, 204, 21, 15, 6)) +
        h.d("tarm", flytt(323, 184, `<path d="M-22-28V26Q-22 36-12 36H12Q22 36 22 26V-28Z" fill="${h.lin(["#fff0de", "#fbd9b4", "#ee9f73"])}" stroke="${h.mork(K.membran, .25)}" stroke-width="2"/>` + Array.from({ length: 9 }, (_, i) => `<path d="M${-20 + i * 5}-27V-42" stroke="${h.mork(K.membran, .25)}" stroke-width="4.4" stroke-linecap="round"/><path d="M${-20 + i * 5}-26V-42" stroke="#fbd2ad" stroke-width="2.4" stroke-linecap="round"/>`).join("") + `<path d="M-20.5-26H20.5V-22H-20.5Z" fill="#fdeedd"/>` + flytt(0, 18, kjerneliten(h, 11.5)) + m(-13, -4, 84, .34) + m(13, -8, 96, .34) + m(0, -12, 4, .34))) +
        h.d("blad", flytt(67, 300, `<rect x="-24" y="-41" width="48" height="84" rx="13" fill="${h.lin(["#dcebaa", "#b4cc72", "#8ba84a"], 30)}" stroke="#66803a" stroke-width="1.8"/><rect x="-19.5" y="-36.5" width="39" height="75" rx="9" fill="#edf8d2" stroke="#d98a4e" stroke-width="1.8"/><path d="M-6-20Q5-26 8-10Q12 8 8 22Q0 32-7 22Q-11 0-6-20Z" fill="${h.rad(["#f4fcff", "#cdeaf7", "#8cc6e4"])}" stroke="#4f97bd" stroke-width="1.3"/>` + kl(-13, -21, 88, .36) + kl(-13, 2, 92, .36) + kl(-3, -29.5, 4, .36) + kl(13.5, -17, 88, .36) + kl(13.5, 6, 90, .36) + kl(12, 28, 100, .32) + kl(-1, 32, 0, .34) + flytt(-12.5, 23, kjerneliten(h, 6.5)))) +
        h.pynt(jord.map(([x, y, a]) => `<ellipse cx="${rd(x)}" cy="${rd(y)}" rx="${rd(a)}" ry="${rd(a * .75)}" fill="#a87a4c" opacity=".5"/>`).join("")) +
        h.d("rot", `<path d="M148 288H204C214 288 216 296 228 297C270 300 300 294 336 300C352 303 352 314 336 314C300 312 268 318 228 316C216 316 214 326 204 326H148Q142 326 142 320V294Q142 288 148 288Z" fill="${h.lin(["#eef3cf", "#cddb98", "#a3b566"])}" stroke="#74863f" stroke-width="2"/><path d="M150 293H202C211 293 214 301 228 302C270 304 300 299 334 304C344 306 344 310 334 310C300 307 268 313 228 311C214 311 211 321 202 321H150Q147 321 147 318V296Q147 293 150 293Z" fill="#fbfdf0"/><path d="M176 297H200C208 297 214 304 228 304.5C264 307 300 302 330 305.5Q334 307 330 308C300 305 264 310 228 308.5C214 309 208 317 200 317H176Q170 317 170 312V302Q170 297 176 297Z" fill="${h.rad(["#f4fcff", "#cdeaf7", "#8cc6e4"])}" stroke="#4f97bd" stroke-width="1.2"/>` + flytt(158, 307, kjerneliten(h, 7.5)) + [[262, 282], [300, 328], [352, 290]].map(([x, y], i) => `<path d="M${x} ${y - 8}C${x + 6} ${y - 1} ${x + 5} ${y + 5} ${x} ${y + 5}S${x - 6} ${y - 1} ${x} ${y - 8}Z" fill="${kule(h, K.vann)}" stroke="#23689c" stroke-width="1"/>`).join(""));
    }
  });

  bilde("vev", {
    navn: "Fra celle til organisme", b: 390, h: 310, bunn: "varm",
    deler: {
      celle: ["celle", [54, 82], [54, 152, "middle"], "Den minste levende delen. Her er én hjertemuskelcelle."],
      vev: ["vev", [168, 78], [168, 152, "middle"], "Mange like celler som samarbeider om én oppgave. Her er muskelvev fra hjertet."],
      organ: ["organ", [100, 222], [100, 302, "middle"], "Flere slags vev som sammen gjør en jobb. Hjertet er et organ som pumper blod."],
      system: ["organsystem", [232, 224], [226, 302, "middle"], "Organer som samarbeider. Hjertet, blodårene og blodet er blodomløpet."],
      organisme: ["organisme", [336, 160], [336, 302, "middle"], "Et helt levende vesen, der alle organsystemene virker sammen."]
    },
    tegn: h => {
      const kort = (x, y, b, hh) => `<rect x="${x}" y="${y}" width="${b}" height="${hh}" rx="16" fill="#fff" opacity=".7"/>`, cel = (x, y, b, hh, kj) => { const g = b / 2, a = hh / 2; return flytt(x, y, `<path d="M${-g} ${-a * .7}L${-g + 3} ${-a}H${g - 9}L${g} ${-a * .2}L${g - 5} ${a * .5}L${g - 2} ${a}H${-g + 8}L${-g} ${a * .3}Z" fill="${husk(h, "hm", () => h.lin(["#f59a8e", "#dd655c", "#b34240"]))}" stroke="#7d2526" stroke-width="1.4" stroke-linejoin="round"/>` + strek(Array.from({ length: Math.floor(b / 6) - 2 }, (_, i) => `M${rd(-g + 10 + i * 6)} ${-a + 2}V${a - 2}`).join(""), "#8e2b2d", 1.8, `opacity=".45"`) + (kj ? flytt(-1, 0, kjerneliten(h, kj)) : "")); };
      const kar = "M0-124V-66M0-108C-10-116-20-112-27-92S-32-66-34-54M0-108C10-116 20-112 27-92S32-66 34-54M0-66C-4-52-9-30-9-6M0-66C4-52 9-30 9-6M0-124C-3-132-2-140 0-146";
      const kropp = (f, k) => `<path d="M0-163C9-163 13-156 12-146C11-137 8-132 6-130V-122C10-118 20-119 24-112C31-100 35-80 37-60C38-53 32-50 30-57C28-74 25-86 20-96C18-86 19-78 18-68C19-44 16-24 16-2C16 3 4 3 4-2C3-22 2-42 0-56C-2-42-3-22-4-2C-4 3-16 3-16-2C-16-24-19-44-18-68C-19-78-18-86-20-96C-25-86-28-74-30-57C-32-50-38-53-37-60C-35-80-31-100-24-112C-20-119-10-118-6-122V-130C-8-132-11-137-12-146C-13-156-9-163 0-163Z" fill="${f}" stroke="${k}" stroke-width="1.5" stroke-linejoin="round"/>`;
      const hjerte = `<path d="M-13-24C-14-36-10-40-4-39L-2-26ZM10-30C12-40 20-42 24-36L18-22Z" fill="${h.lin(["#7f9bd6", "#4a68ad"])}" stroke="#2f4684" stroke-width="1.5"/><path d="M-6-22C-8-40 2-48 12-44C22-41 22-32 20-22L9-20C12-30 10-34 6-33C3-32 4-26 5-20Z" fill="${h.lin(["#f58074", "#cf3b39"])}" stroke="#8c1f24" stroke-width="1.5"/><path d="M-30-6C-32-22-16-28-3-22C10-29 30-24 31-5C32 16 14 34 6 42C2 45-1 44-4 41C-14 32-28 14-30-6Z" fill="${h.rad(["#ff9d8f", "#e0504a", "#a52b31"])}" stroke="#7d1a20" stroke-width="1.8"/><path d="M-2-20C4-6 8 8 4 26M5 2C12 4 17 10 18 18M-14-14C-16-2-12 10-4 18M-13 2C-19 4-21 8-21 12" fill="none" stroke="#ffd0c6" stroke-width="1.8" stroke-linecap="round" opacity=".75"/><path d="M-23-8Q-22-18-13-19" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".65"/>`;
      const p = "#c9853a";
      return h.pynt(kort(6, 26, 98, 134) + kort(120, 26, 98, 134) + kort(48, 172, 106, 136) + kort(180, 172, 98, 136) + kort(292, 26, 92, 282) + pil(105, 74, 119, 74, p, 3.4) + pil(150, 161, 132, 172, p, 3.4) + pil(155, 238, 179, 238, p, 3.4) + pil(279, 238, 292, 238, p, 3.4)) +
        h.d("celle", cel(54, 84, 78, 42, 11)) + h.d("vev", h.klipp(`<rect x="126" y="34" width="86" height="100" rx="10"/>`, `<rect x="126" y="34" width="86" height="100" fill="#f7c4b8"/>` + [0, 1, 2, 3, 4].map(i => [-1, 0, 1, 2].map(j => cel(136 + j * 42 + (i % 2) * 20, 42 + i * 21, 40, 19, 4.5)).join("")).join(""))) +
        h.d("organ", flytt(100, 230, h.anim ? `<g class="b-puls" style="--v:1.1s;--a:1.05">${hjerte}</g>` : hjerte, 0, 1.16)) +
        h.d("system", flytt(229, 284, kropp("#f8dcc8", "#d3a386") + strek(kar, "#2f4684", 4.4, `transform="translate(-1.6 0)"`) + strek(kar, "#d63f3c", 2.6, `transform="translate(.8 0)"`) + flytt(2, -98, `<path d="M-7-2C-8-7-4-9 0-6C4-9 8-7 7-1C6 5 2 8 0 10C-3 8-6 4-7-2Z" fill="#c92f35" stroke="#7d1a20" stroke-width="1.2"/>`), 0, .66)) +
        h.d("organisme", `<ellipse cx="338" cy="276" rx="36" ry="6" fill="#b98c5a" opacity=".3"/>` + flytt(338, 274, menneske(h, { hud: "#8d5a3a", har: "#22150f", genser: "#2fa39a", bukse: "#4a5578" }), 0, 1.24));
    }
  });

  /* ---------- Cellemembran og transport ---------- */
  // Ett fosfolipid: hodet i (0, 0) og halene nedover
  const lipid = (h, f = K.membran, l = 22) => figur(h, "lipid" + f + l, () => strek(`M-2 4C-4.5 9-.8 13-2.8 ${l}M2 4C4.5 9 .6 14 2.4 ${l}`, h.mork("#f3c565", .3), 2.8) + strek(`M-2 4C-4.5 9-.8 13-2.8 ${l}M2 4C4.5 9 .6 14 2.4 ${l}`, "#f8d47f", 1.5) + `<circle r="5.2" fill="${kule(h, f)}" stroke="${h.mork(f, .34)}" stroke-width="1"/>`);
  // Rett membran fra x0 til x1 med midten i y. hull: [[fra, til], …] der det ikke er lipider
  const flate = (h, x0, x1, y, hull = [], avst = 10.6) => { const l = lipid(h); let s = ""; for (let x = x0; x <= x1; x += avst) if (!hull.some(([a, b]) => x > a && x < b)) s += l(x, y + 24, 180) + l(x, y - 24); return s; };
  const oksygen = h => figur(h, "o2", () => perle(h, -3.6, 1, 4.6, "#e2574c", 1) + perle(h, 3.6, -1, 4.6, "#e2574c", 1));
  const vannmol = h => figur(h, "h2o", () => perle(h, -4, 3.2, 2.6, "#eef3f8", .9) + perle(h, 4, 3.2, 2.6, "#eef3f8", .9) + perle(h, 0, 0, 4.4, K.vann, 1));
  const glukose = (h, r = 7) => figur(h, "glu" + r, () => `<path d="M${Array.from({ length: 6 }, (_, i) => `${rd(r * cos(rad(i * 60 + 30)))} ${rd(r * sin(rad(i * 60 + 30)))}`).join("L")}Z" fill="${kule(h, K.sukker)}" stroke="${h.mork(K.sukker, .36)}" stroke-width="1.3" stroke-linejoin="round"/>`);
  const ion = (h, f = K.salt, t = "+") => figur(h, "ion" + f + t, () => perle(h, 0, 0, 6.2, f, 1.2) + `<path d="M-3 0H3${t === "+" ? "M0-3V3" : ""}" stroke="#fff" stroke-width="1.7" stroke-linecap="round"/>`);

  // ATP: adenosin (adenin og ribose) med tre fosfatgrupper. adp gir to
  const atpbit = (h, n = 3) => figur(h, "atp" + n, () => { const w = n * 11; return strek(`M-14 0H${rd(-2 + w - 6)}`, "#a86a12", 2.6) + `<path d="M-23-7L-16-9L-11-3L-14 5L-22 6L-27 0Z" fill="${kule(h, "#7fb8e8")}" stroke="#2f5f8c" stroke-width="1.3" stroke-linejoin="round"/><path d="M-9-5L-3-1L-5 6H-12L-14 0Z" fill="${kule(h, "#f3efe6")}" stroke="#7a705a" stroke-width="1.2" stroke-linejoin="round" transform="translate(1 0)"/>` + Array.from({ length: n }, (_, i) => perle(h, 5 + i * 11, 0, 5.6, K.atp, 1.2) + `<path d="M${2.8 + i * 11} 2.8V-2.8H${5.4 + i * 11}Q${7.4 + i * 11}-2.8 ${7.4 + i * 11}-1.1T${5.4 + i * 11} .7H${2.8 + i * 11}" fill="none" stroke="#6b4a00" stroke-width="1.1" stroke-linejoin="round"/>`).join(""); });

  bilde("cellemembran", {
    navn: "Cellemembranen", b: 390, h: 320, bunn: "lab",
    deler: {
      ute: ["utsiden av cellen", [330, 36], [384, 22, "end"], "Vevsvæsken rundt cellen, med vann, næring og beskjeder fra andre celler."],
      hode: ["hode som liker vann", [76, 118], [6, 46, "start"], "Hodet på fosfolipidet er hydrofilt. Det vender ut mot vannet på begge sider."],
      hale: ["haler som skyr vann", [66, 160], [6, 268, "start"], "Halene er hydrofobe. De gjemmer seg innover mot hverandre, og derfor blir laget dobbelt."],
      kolesterol: ["kolesterol", [112, 158], [66, 290, "start"], "Ligger mellom halene og gjør membranen passe myk både når det er varmt og kaldt."],
      kanal: ["kanalprotein", [156, 164], [104, 312, "start"], "Et protein med en åpning. Bestemte ioner eller molekyler kan gå gjennom."],
      reseptor: ["reseptor", [267, 170], [262, 312, "middle"], "Et mottakerprotein. Når riktig signalstoff fester seg, får cellen en beskjed."],
      kjede: ["karbohydratkjede", [318, 84], [384, 52, "end"], "Kjeder av sukker på utsiden. De virker som navnelapper, så cellene kjenner hverandre igjen."],
      signal: ["signalstoff", [262, 90], [150, 22, "middle"], "En beskjed fra en annen celle, for eksempel et hormon."],
      inne: ["inne i cellen", [334, 252], [384, 290, "end"], "Cytoplasmaet. Trådene er en del av cellens skjelett og holder membranen på plass."]
    },
    tegn: (h, o) => {
      const l = lipid(h, K.membran, 27), Y = x => 126 + 7 * sin(x / 62 + .4), r = slump(6), hull = [[146, 200], [244, 290]], fri = x => !hull.some(([a, b]) => x > a && x < b), xs = Array.from({ length: 38 }, (_, i) => -2 + i * 10.7), prot = (f, d, a = 0) => `<path d="${d}" fill="${h.lin([h.lys(f, .5), f, h.mork(f, .24)], a)}" stroke="${h.mork(f, .4)}" stroke-width="1.8" stroke-linejoin="round"/>`;
      const v = vannmol(h), g = glukose(h, 6), na = ion(h), liv = h.anim && !merket(o);
      const oppe = [3, 2, 1].map(j => xs.map((x, i) => perle(h, x + (j % 2) * 5.3 + j * 3, Y(x) - 3 - j * 8.2, 5.2 - j * .25, h.lys(K.membran, j * .13), .8)).join("")).join("");
      const kjede = (x, y, s) => { const p = [[0, 0], [2, -13], [-6, -24], [11, -24], [-9, -36], [16, -36]]; return flytt(x, y, strek("M0 8L0 0L2-13L-6-24L-9-36M2-13L11-24L16-36", "#6b8f3a", 2) + p.map(([a, b]) => `<path d="M${Array.from({ length: 6 }, (_, i) => `${rd(a + 5.6 * cos(rad(i * 60)))} ${rd(b + 5.6 * sin(rad(i * 60)))}`).join("L")}Z" fill="${kule(h, "#8fbf4d")}" stroke="#55752a" stroke-width="1.1"/>`).join(""), 0, s); };
      return h.d("ute", v(30, 62, 20) + v(120, 60, -30) + v(364, 70, 10) + v(214, 84, 40) + v(328, 36, 200) + g(80, 76) + g(196, 36, 20) + g(352, 38, 12)) +
        h.d("inne", strek("M-4 262C80 236 150 268 226 246S340 262 396 236", "#8fae86", 7) + strek("M-4 262C80 236 150 268 226 246S340 262 396 236", "#c8dcc0", 4.4) + prikker("M-4 262C80 236 150 268 226 246S340 262 396 236", "#8fae86", 2.2, 7) + strek("M40 252L58 202M300 254L282 222M352 252L372 202", "#8fae86", 3) + v(34, 288, 10) + v(150, 226, 30) + v(330, 224, 60) + v(280, 282) + g(212, 216, 14)) +
        h.pynt(`<path d="M-5 ${Y(-5) - 26}${Array.from({ length: 40 }, (_, i) => `L${i * 10.2} ${rd(Y(i * 10.2) - 26)}`).join("")}L400 ${rd(Y(400))}${Array.from({ length: 40 }, (_, i) => `L${rd(398 - i * 10.2)} ${rd(Y(398 - i * 10.2))}`).join("")}Z" fill="#c96f49"/>`) +
        h.d("hode", oppe) + h.pynt(`<path d="M-5 ${Y(-5)}${Array.from({ length: 40 }, (_, i) => `L${i * 10.2} ${rd(Y(i * 10.2))}`).join("")}L400 ${rd(Y(400) + 60)}${Array.from({ length: 40 }, (_, i) => `L${rd(398 - i * 10.2)} ${rd(Y(398 - i * 10.2) + 60)}`).join("")}Z" fill="${h.lin(["#d08a4f", "#f3cf8d", "#f3cf8d", "#c97f49"])}"/>`) +
        h.d("hale", xs.map((x, i) => fri(x) ? l(x, Y(x) + 60, 180) + l(x, Y(x)) : "").join("")) + h.d("hode", xs.map((x, i) => fri(x) ? perle(h, x, Y(x) + 60, 5.2, K.membran, 1) + perle(h, x, Y(x), 5.2, K.membran, 1) : "").join("")) +
        h.d("kolesterol", [[112, 24, 0], [218, 36, 180], [330, 24, 0]].map(([x, d, w]) => flytt(x, Y(x) + d, strek("M0 10Q3 14 0 19", "#2c6e38", 2.6) + [-5, 1.4, 7.8].map((y, i) => `<path d="M0 ${y - 4}L3.8 ${y - 1.8}V${y + 2.2}L0 ${y + 4.4}L-3.8 ${y + 2.2}V${y - 1.8}Z" transform="translate(${i % 2 ? 1.6 : -.6} 0)" fill="${kule(h, "#6fc07a")}" stroke="#2c6e38" stroke-width="1.2" stroke-linejoin="round"/>`).join("") + `<circle cx="-.6" cy="-11.5" r="3" fill="#e2574c" stroke="#8c2f27" stroke-width=".9"/>`, w)).join("")) +
        h.d("kanal", prot("#4fa3c7", "M148 98C156 92 166 96 167 106C169 124 163 134 163 158C163 180 169 190 167 206C164 216 152 216 148 208C142 190 142 116 148 98Z") + prot("#4fa3c7", "M198 98C190 92 180 96 179 106C177 124 183 134 183 158C183 180 177 190 179 206C182 216 194 216 198 208C204 190 204 116 198 98Z") + h.pynt(`<path d="M167 104H179Q177 130 183 158T179 206H167Q169 186 163 158T167 104Z" fill="#dff3fb"/>`) + strek("M153 108C150 130 150 160 152 186", "#fff", 3, `opacity=".55"`) + strek("M193 108C196 130 196 160 194 186", "#fff", 2, `opacity=".35"`)) +
        h.pynt([[173, 84], [173, 150], [173, 228]].map(([x, y], i) => liv ? h.folg("M173 76V238", na(0, 0, 0, .85), { v: 4.5, d: i * 1.5 }) : na(x, y, 0, .85)).join("")) +
        h.d("reseptor", prot("#8a78d0", "M246 122C240 104 250 92 258 98C262 104 266 108 272 102C280 92 294 100 288 120C284 140 286 176 288 206C290 222 278 226 268 224C254 226 244 220 247 204C251 176 251 142 246 122Z") + strek("M252 112C256 130 256 170 253 200", "#fff", 3, `opacity=".5"`)) +
        h.d("signal", `<circle cx="265" cy="94" r="8" fill="${kule(h, "#f0708f")}" stroke="#a52f50" stroke-width="1.4"/><circle cx="262" cy="91" r="2" fill="#fff" opacity=".8"/>` + `<circle cx="298" cy="66" r="7" fill="${kule(h, "#f0708f")}" stroke="#a52f50" stroke-width="1.4"/>`) +
        h.d("kjede", kjede(318, 116, 1) + kjede(56, 104, .82) + kjede(222, 118, .8));
    }
  });

  bilde("transport", {
    navn: "Transport gjennom cellemembranen", b: 390, h: 330, bunn: "lab",
    deler: {
      diff: ["diffusjon", [48, 84], [6, 22, "start"], "Små molekyler som oksygen går rett gjennom membranen, fra der det er mye til der det er lite. Det koster ingen energi."],
      fas: ["diffusjon\ngjennom kanal", [138, 88], [92, 22, "start"], "Større molekyler og ioner må gjennom et protein. De går fortsatt fra mye til lite, uten at det koster energi."],
      osm: ["osmose", [236, 90], [206, 22, "start"], "Vann går gjennom membranen til den siden der det er mest oppløst stoff."],
      aktiv: ["aktiv transport", [346, 124], [384, 22, "end"], "En pumpe flytter stoffer fra der det er lite til der det er mye. Det koster energi i form av ATP."],
      membran: ["cellemembran", [286, 172], [280, 322, "middle"], "Dobbelt lag av fosfolipider. Bare noen stoffer slipper rett gjennom."],
      atp: ["ATP", [370, 243], [384, 296, "end"], "Energien som driver pumpen."]
    },
    tegn: (h, o) => {
      const y = 158, o2 = oksygen(h), g = glukose(h, 6.5), v = vannmol(h), na = ion(h), r = slump(21), liv = h.anim && !merket(o), T = [47, 141, 235, 334];
      const spre = (n, x0, x1, y0, y1, a) => { const p = []; for (let i = 0; i < 900 && p.length < n; i++) { const q = [x0 + r() * (x1 - x0), y0 + r() * (y1 - y0)]; if (p.every(z => Math.hypot(z[0] - q[0], z[1] - q[1]) > a)) p.push(q); } return p; };
      const fl = (d, s, n, t) => liv ? Array.from({ length: n }, (_, i) => h.folg(d, s, { v: t, d: i * t / n })).join("") : "";
      const prot = (x, f, s) => `<path d="M${x - 19} ${y - 36}C${x - 12} ${y - 42} ${x - 6} ${y - 38} ${x - 6} ${y - 28}C${x - 5} ${y - 12} ${x - 8} ${y - 6} ${x - 7} ${y + 6}C${x - 7} ${y + 18} ${x - 4} ${y + 26} ${x - 6} ${y + 34}C${x - 9} ${y + 42} ${x - 18} ${y + 40} ${x - 20} ${y + 34}C${x - 24} ${y + 12} ${x - 24} ${y - 16} ${x - 19} ${y - 36}Z" fill="${h.lin([h.lys(f, .5), f, h.mork(f, .24)], 0)}" stroke="${h.mork(f, .4)}" stroke-width="1.6"${s ? ` transform="translate(${2 * x} 0) scale(-1 1)"` : ""}/>`;
      const pilNed = (x, f = "#3d3a5c") => pil(x, 58, x, 104, f, 3.4), skille = x => `<path d="M${x} 48V300" stroke="#8a86ab" stroke-width="1.2" stroke-dasharray="3 5" opacity=".55"/>`;
      const pumpe = "#e08a3c";
      return h.pynt(`<rect y="${y}" width="390" height="${330 - y}" fill="${h.lin([["#fdebd6", 0, .9], ["#fff7ee", 1, .9]])}"/>` + skille(94) + skille(188) + skille(282)) +
        h.d("membran", flate(h, 4, 392, y, [[119, 163], [213, 257], [308, 360]])) +
        h.d("diff", spre(9, 12, 84, 56, 118, 19).map(([a, b], i) => o2(a, b, i * 40)).join("") + spre(2, 14, 82, 212, 280, 40).map(([a, b], i) => o2(a, b, i * 50)).join("") + (liv ? fl("M26 104C30 130 30 190 26 250", o2(0, 0, 30), 2, 5) + fl("M66 100C62 130 64 190 68 262", o2(0, 0, -20), 2, 6) : o2(47, 158, 60)) + pil(47, 194, 47, 226, "#c23d33", 3.4)) +
        h.d("fas", prot(141, "#4fa3c7") + prot(141, "#4fa3c7", 1) + spre(8, 104, 178, 56, 112, 19).map(([a, b]) => g(a, b, 0)).join("") + spre(2, 106, 176, 216, 280, 38).map(([a, b]) => g(a, b, 0)).join("") + (liv ? fl("M141 100V232", g(0, 0), 3, 5) : g(141, 158)) + pil(166, 194, 166, 226, "#b86c0e", 3.4)) +
        h.d("osm", prot(235, "#6d8fd8") + prot(235, "#6d8fd8", 1) + spre(12, 196, 274, 56, 114, 15).map(([a, b], i) => v(a, b, i * 50)).join("") + spre(6, 198, 272, 214, 288, 18).map(([a, b], i) => i % 2 ? v(a, b, i * 70) : na(a, b, 0, .95)).join("") + na(204, 246, 0, .95) + na(262, 226, 0, .95) + (liv ? fl("M235 96V236", v(0, 0, 20), 5, 4) : v(235, 142) + v(235, 160, 80) + v(235, 178, 30)) + pil(262, 194, 262, 217, "#2374ad", 3.4)) +
        h.d("aktiv", `<path d="M314 ${y - 34}C304 ${y - 20} 304 ${y + 22} 314 ${y + 36}C322 ${y + 44} 346 ${y + 44} 354 ${y + 36}C364 ${y + 22} 364 ${y - 20} 354 ${y - 34}C348 ${y - 42} 344 ${y - 38} 342 ${y - 30}C340 ${y - 8} 328 ${y - 8} 326 ${y - 30}C324 ${y - 38} 320 ${y - 42} 314 ${y - 34}Z" fill="${h.lin([h.lys(pumpe, .55), pumpe, h.mork(pumpe, .22)], 0)}" stroke="${h.mork(pumpe, .42)}" stroke-width="1.7"/>` + strek("M314 140C310 156 311 176 316 188", "#fff", 3, `opacity=".55"`) + spre(9, 294, 378, 56, 112, 19).map(([a, b]) => na(a, b)).join("") + spre(2, 294, 322, 214, 288, 30).map(([a, b]) => na(a, b)).join("") + (liv ? h.folg("M334 226V210C334 190 334 170 334 142V96", na(0, 0), { v: 4 }) + h.folg("M334 226V210C334 190 334 170 334 142V96", na(0, 0), { v: 4, d: 2 }) : na(334, y - 18)) + pil(298, 216, 298, 116, "#5c3b9c", 3.4)) +
        h.d("atp", atpbit(h)(356, 236, 0, .8));
    }
  });

  /* ---------- Osmose og diffusjon som modeller ---------- */
  // Tilfeldige vandringer (Brownske bevegelser) i en boks med bredde 1, regnet ut én gang
  const VANDRING = {}, vandring = (navn, n, K0, steg, start) => VANDRING[navn] || (VANDRING[navn] = (() => { const r = slump(77), inn = x => { x = Math.abs(x) % 2; return x > 1 ? 2 - x : x; }; return Array.from({ length: n }, (_, i) => { let [x, y] = start(r, i); const p = [[x, y]]; for (let k = 0; k < K0; k++) { const v = r() * 2 * PI, a = steg * (.5 + r()); x = inn(x + a * cos(v)); y = inn(y + a * sin(v) * 1.9); p.push([x, y]); } return p; }); })());
  const paaVei = (p, k) => { const n = p.length - 1, i = Math.min(n - 1, Math.floor(k)), f = Math.min(1, k - i); return [p[i][0] + (p[i + 1][0] - p[i][0]) * f, p[i][1] + (p[i + 1][1] - p[i][1]) * f]; };
  const diffK = (o, t) => Math.min(599, t * 20 * (273 + o.temp) / 293 / (o.stor === "store" ? 3.2 : 1));
  sim("diffusjon", {
    navn: "Diffusjon: partikler sprer seg", b: 390, h: 300, bunn: "lab",
    styr: { temp: ["Temperatur", 0, 80, 10, "°C"], stor: ["Partiklene er", { sma: "små", store: "store" }] }, start: { temp: 20, stor: "sma" },
    tid: () => 24,
    verdi: o => ({ temp: o.temp }),
    les: (o, t) => { const p = vandring("diff", 90, 600, .05, r => [r() * .47, r()]), k = diffK(o, t), v = p.filter(q => paaVei(q, k)[0] < .5).length; return [["Til venstre", Math.round(v / .9) + " %"], ["Til høyre", Math.round((90 - v) / .9) + " %"], ["Tid", tall(Math.round(t)) + " s"]]; },
    tegn: (h, o, t) => {
      const X = x => 26 + x * 338, Y = y => 38 + y * 160, a = o.stor === "store" ? 6.2 : 4, p = vandring("diff", 90, 600, .05, r => [r() * .47, r()]), k = diffK(o, t), id = h.id(), n = Array(13).fill(0); h.defs.push(`<g id="${id}">${perle(h, 0, 0, a, "#9250c8", 1)}</g>`);
      const s = p.map(q => { const [x, y] = paaVei(q, k); n[Math.min(12, Math.floor(x * 13))]++; return `<use href="#${id}" x="${rd(X(x))}" y="${rd(Y(y))}"/>`; }).join("");
      return `<rect x="12" y="20" width="366" height="196" rx="16" fill="${h.lin(["#f5fcff", "#d3ecf8"])}" stroke="#7fb4d0" stroke-width="3"/><path d="M24 28H366" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".9"/>` +
        `<rect x="191" y="24" width="8" height="188" rx="3" fill="${lodd(h, "#7e879e", 0)}" stroke="#4b5472" stroke-width="1.2" transform="translate(0 ${rd(-Math.min(1, t) * 250)})"/>` + (t >= 1 ? `<path d="M195 24V212" stroke="#7fb4d0" stroke-width="1.6" stroke-dasharray="4 6"/>` : "") + s +
        n.map((v, i) => { const hh = Math.min(56, v * 2.8); return `<rect x="${rd(18 + i * 27.3)}" y="${rd(290 - hh)}" width="24" height="${rd(hh)}" rx="3" fill="${lodd(h, "#9250c8")}" opacity=".85"/>`; }).join("") + `<path d="M14 290.5H376" stroke="#4b4a78" stroke-width="2" stroke-linecap="round"/>`;
    }
  });

  // Rødt blodlegeme: volumet følger Boyle-van 't Hoff med 40 % som ikke kan krympe
  const osmVol = s => .4 + .6 * .9 / Math.max(.3, s), osmNaa = (o, t) => 1 + (osmVol(o.salt) - 1) * (1 - Math.exp(-t / 2.2));
  sim("osmose", {
    navn: "Osmose: celler i saltvann", b: 390, h: 320, bunn: "hav",
    styr: { salt: ["Salt i vannet utenfor", 0, 3, .1, "%"] }, start: { salt: 2 }, tid: () => 10,
    verdi: o => ({ salt: o.salt, volum: Math.round(Math.min(1.7, osmVol(o.salt)) * 100) }),
    les: (o, t) => { const v = osmNaa(o, t), sp = v > 1.62; return [["Vannet strømmer mest", Math.abs(o.salt - .9) < .05 ? "like mye begge veier" : o.salt < .9 ? "inn i cellene" : "ut av cellene"], ["Dyrecellen", sp ? "sprekker" : v > 1.06 ? "sveller" : v < .94 ? "krymper" : "som normalt"], ["Plantecellen", v > 1.06 ? "stiv" : v < .94 ? "slapp" : "som normalt"]]; },
    tegn: (h, o, t) => {
      const v = osmNaa(o, t), spr = v > 1.62, r = slump(17), vm = vannmol(h), sa = figur(h, "saltkorn", () => perle(h, 0, 0, 4, K.salt, 1)), inn = o.salt < .85, ut = o.salt > .95, A = 50 * Math.cbrt(Math.min(v, 1.62));
      const saltn = Math.round(o.salt * 14), S = Array.from({ length: 42 }, () => { let x, y; do { x = 10 + r() * 370; y = 12 + r() * 296; } while (Math.hypot(x - 104, y - 160) < 74 || (x > 214 && x < 368 && y > 62 && y < 262)); return [x, y]; });
      const cel = v < .9 ? glatt(Array.from({ length: 32 }, (_, i) => { const w = i / 32 * 2 * PI, z = i % 2 ? 1 + (.9 - v) * .32 : 1 - (.9 - v) * .4; return [104 + A * z * cos(w), 160 + A * z * sin(w)]; })) : `M${rd(104 - A)} 160a${rd(A)} ${rd(A)} 0 1 1 ${rd(2 * A)} 0a${rd(A)} ${rd(A)} 0 1 1 ${rd(-2 * A)} 0Z`;
      const pk = Math.max(0, Math.min(1, (.94 - v) / .4)), px = 60 - 19 * pk, py = 84 - 27 * pk, kx = 291, ky = 162, b = 8 * Math.max(0, Math.min(1, (v - 1) * 2));
      const pr = pk > 0 ? glatt([[-1, -1], [-.3, -.88], [.4, -.94], [1, -.96], [.93, -.3], [.9, .4], [.98, .97], [.3, .9], [-.4, .95], [-1, .98], [-.92, .35], [-.9, -.4]].map(([x, y]) => [kx + x * px, ky + y * py])) : `M${kx - 52} ${ky - 84 }Q${kx} ${rd(ky - 84 - b * .5)} ${kx + 52} ${ky - 84}Q${kx + 60} ${ky - 84} ${kx + 60} ${ky - 74}Q${rd(kx + 60 + b * .5)} ${ky} ${kx + 60} ${ky + 74}Q${kx + 60} ${ky + 84} ${kx + 52} ${ky + 84}Q${kx} ${rd(ky + 84 + b * .5)} ${kx - 52} ${ky + 84}Q${kx - 60} ${ky + 84} ${kx - 60} ${ky + 74}Q${rd(kx - 60 - b * .5)} ${ky} ${kx - 60} ${ky - 74}Q${kx - 60} ${ky - 84} ${kx - 52} ${ky - 84}Z`;
      const vk = .64 * (v > 1 ? 1 + (v - 1) * .16 : .35 + .65 * v), kl = kloro(h), W = 60 + b * .5, H = 84 + b * .5, veg = `M${rd(kx - W + 2)} ${rd(ky - H - 7)}H${rd(kx + W - 2)}Q${rd(kx + W + 8)} ${rd(ky - H - 7)} ${rd(kx + W + 8)} ${rd(ky - H + 3)}V${rd(ky + H - 3)}Q${rd(kx + W + 8)} ${rd(ky + H + 7)} ${rd(kx + W - 2)} ${rd(ky + H + 7)}H${rd(kx - W + 2)}Q${rd(kx - W - 8)} ${rd(ky + H + 7)} ${rd(kx - W - 8)} ${rd(ky + H - 3)}V${rd(ky - H + 3)}Q${rd(kx - W - 8)} ${rd(ky - H - 7)} ${rd(kx - W + 2)} ${rd(ky - H - 7)}Z`;
      const drar = Math.abs(osmVol(o.salt) - v), fase = t * .45, vei = (cx, cy, r1, r2, vv, i) => { const f = (fase + i * .5) % 1, a = inn ? r2 + (r1 - r2) * f : r1 + (r2 - r1) * f; return `<g opacity="${rd(Math.sin(f * PI))}">${vm(cx + a * cos(rad(vv)), cy + a * sin(rad(vv)) * 1.05, vv, 1.05)}</g>`; };
      const strom = (cx, cy, r1, r2, l) => inn || ut ? l.map((w, i) => { const a = inn ? [r2, r1] : [r1, r2], q = z => [cx + z * cos(rad(w)), cy + z * sin(rad(w)) * 1.05]; return pil(...q(a[0]), ...q(a[1]), "#2374ad", 3); }).join("") + (spr || drar < .012 ? "" : l.map((w, i) => vei(cx, cy, r1 - 14, r2 + 10, w + 14, i) + vei(cx, cy, r1 - 14, r2 + 10, w - 14, i + 1)).join("")) : l.map(w => { const q = z => [cx + z * cos(rad(w)) - 6 * sin(rad(w)), cy + z * sin(rad(w)) * 1.05 + 6 * cos(rad(w))], u = z => [cx + z * cos(rad(w)) + 6 * sin(rad(w)), cy + z * sin(rad(w)) * 1.05 - 6 * cos(rad(w))]; return pil(...q(r1), ...q(r2), "#2374ad", 2.4) + pil(...u(r2), ...u(r1), "#2374ad", 2.4); }).join("");
      return S.slice(0, saltn).map(([x, y], i) => sa(x + 3 * sin(t * 1.3 + i), y + 3 * cos(t * 1.1 + i * 2))).join("") +
        `<ellipse cx="104" cy="250" rx="54" ry="6" fill="#3d6f8c" opacity=".16"/><ellipse cx="291" cy="266" rx="66" ry="6" fill="#3d6f8c" opacity=".16"/>` +
        (spr ? Array.from({ length: 9 }, (_, i) => { const w = i / 9 * 2 * PI, a = A + 4 + 8 * Math.min(1, t / 10); return `<path d="${glatt([[0, 0], [9, -4], [16, 2], [9, 7]])}" fill="#e0483f" stroke="#7d1a1c" stroke-width="1.2" transform="translate(${rd(104 + a * cos(w))} ${rd(160 + a * sin(w))}) rotate(${rd(w * 57.3 + 90)})"/>`; }).join("") + `<circle cx="104" cy="160" r="${rd(A)}" fill="#e0483f" opacity=".22"/>` + Array.from({ length: 16 }, (_, i) => `<circle cx="${rd(104 + A * .85 * cos(i * 2.4) * Math.sqrt(i / 16))}" cy="${rd(160 + A * .85 * sin(i * 2.4) * Math.sqrt(i / 16))}" r="3" fill="#c93a35" opacity=".7"/>`).join("") :
          `<path d="${cel}" fill="${h.rad(["#ff9a8c", "#e0483f", "#a52a28"])}" stroke="#7d1a1c" stroke-width="2.2"/>` + (v < 1.3 ? `<ellipse cx="106" cy="164" rx="${rd(A * .46 * Math.min(1, 1.6 - v * .6))}" ry="${rd(A * .42 * Math.min(1, 1.6 - v * .6))}" fill="#a92a2a" opacity="${rd(Math.max(0, Math.min(.6, 1.9 - v * 1.4)))}"/>` : "") + `<path d="M${rd(104 - A * .72)} ${rd(160 - A * .3)}Q${rd(104 - A * .5)} ${rd(160 - A * .72)} ${rd(104 - A * .05)} ${rd(160 - A * .76)}" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/>`) +
        `<path d="${veg}" fill="${h.lin(["#dcebaa", "#b4cc72", "#8ba84a"], 40)}" stroke="#66803a" stroke-width="2"/>` + (pk > 0 ? `<rect x="${kx - 60}" y="${ky - 84}" width="120" height="168" rx="9" fill="#dff1f8" stroke="#8ba84a" stroke-width="1.2"/>` : "") +
        `<path d="${pr}" fill="${h.rad([["#fbffef", 0], ["#e9f6cd", .6], ["#c5e09a", 1]], { x: .46, y: .44, r: .62 })}" stroke="#d98a4e" stroke-width="3"/>` + `<ellipse cx="${kx + 5}" cy="${ky - 2}" rx="${rd(px * vk)}" ry="${rd(py * vk * 1.04)}" fill="${h.rad(["#f4fcff", "#cdeaf7", "#8cc6e4"])}" stroke="#4f97bd" stroke-width="2"/>` +
        [[-.62, -.72, -20], [.4, -.82, 8], [.84, -.2, 86], [.8, .5, 98], [.1, .86, 0], [-.8, -.1, 90]].map(([x, y, w]) => kl(kx + x * px, ky + y * py, w, .56)).join("") + flytt(kx - px * .62, ky + py * .62, kjerneliten(h, 13)) +
        strom(104, 160, A - 8, A + 28, [-150, -30, 30, 150]) + strom(291, 162, 52, 88, [180, 0]);
    }
  });

  /* ---------- Mitokondrie, kloroplast, celleånding og fotosyntese ---------- */
  bilde("mitokondrie", {
    navn: "Mitokondrie", b: 390, h: 300, bunn: "varm",
    deler: {
      ytre: ["ytre membran", [92, 74], [8, 24, "start"], "Den glatte hinnen ytterst."],
      indre: ["indre membran", [196, 90], [150, 24, "start"], "Den foldede hinnen innenfor. Her sitter proteinene i elektrontransportkjeden og lager mest ATP."],
      krista: ["fold (krista)", [246, 128], [382, 24, "end"], "Foldene gir stor overflate, så det blir plass til mange proteiner."],
      matriks: ["matriks", [134, 196], [92, 288, "middle"], "Rommet innerst. Her går krebssyklusen."],
      mellom: ["mellomrom", [353, 166], [382, 288, "end"], "Det trange rommet mellom de to hinnene. Hit pumpes hydrogenioner."],
      dna: ["eget DNA", [84, 158], [8, 262, "start"], "Mitokondrier har sitt eget DNA. Det tyder på at de en gang var frie bakterier. Du har arvet det fra moren din."],
      ribosom: ["ribosomer", [231, 186], [208, 288, "middle"], "Mitokondriet lager noen av proteinene sine selv."]
    },
    tegn: h => {
      const r = slump(14), ytre = "M22 156C20 92 74 66 142 62C196 58 232 70 282 72C336 76 372 104 370 152C368 206 330 230 276 232C222 234 190 246 134 242C70 238 24 216 22 156Z", kant = "M34 156C32 102 80 78 142 74C196 70 232 82 282 84C330 88 360 112 358 152C356 198 322 218 276 220C222 222 190 234 134 230C76 226 36 208 34 156Z";
      const inne = "M44 156C44 122 62 104 84 96C96 92 100 100 102 116C104 136 104 142 110 142C117 142 116 134 117 116C118 96 120 86 134 85C148 84 149 92 149 112C150 142 150 164 157 164C164 164 162 142 163 112C164 90 166 82 180 82C194 82 194 92 194 112C194 134 194 142 201 142C208 142 207 134 208 114C209 94 212 88 226 90C240 92 239 100 239 122C239 146 239 160 246 160C253 160 252 146 253 124C254 102 256 94 270 94C284 94 284 104 284 122C284 138 285 144 291 144C298 144 297 138 298 124C299 106 304 100 316 104C336 110 348 128 348 152C348 180 334 198 314 206C304 210 300 202 300 190C300 176 299 168 293 168C286 168 287 178 286 190C285 206 282 211 268 211C254 211 255 204 255 196C255 186 254 182 248 182C242 182 242 190 241 200C240 212 236 217 222 217C208 217 209 208 209 194C209 176 208 166 202 166C195 166 196 178 195 194C194 212 192 222 178 222C164 222 165 212 165 204C165 192 164 188 158 188C151 188 152 198 151 206C150 218 146 222 132 220C118 219 119 208 119 192C119 176 118 168 112 168C105 168 106 178 105 190C104 208 98 212 84 206C60 196 44 184 44 156Z";
      const korn = Array.from({ length: 220 }, () => [46 + r() * 300, 88 + r() * 130]);
      return h.pynt(`<ellipse cx="200" cy="254" rx="150" ry="9" fill="#a8653f" opacity=".25"/>`) +
        h.d("ytre", `<path d="${ytre}" fill="${h.lin(["#ffb98d", "#e8693c", "#b04320"])}" stroke="#8a3216" stroke-width="2.4"/>` + strek("M40 128C50 96 92 74 146 68C200 65 232 77 284 79C312 81 334 90 348 106", "#fff", 3.4, `opacity=".6"`)) +
        h.d("mellom", `<path d="${kant}" fill="${h.lin(["#a93a1b", "#c9552f"])}" stroke="#7a2a10" stroke-width="1.4"/>`) +
        h.d("krista", h.klipp(`<path d="${kant}"/>`, [[109, 74, 142], [109, 168, 232], [156, 74, 164], [156, 188, 234], [201, 70, 142], [202, 166, 230], [246, 76, 160], [248, 182, 224], [291, 82, 144], [293, 168, 222]].map(([x, a, b]) => `<rect x="${x - 7}" y="${a}" width="15" height="${b - a}" rx="7" fill="${husk(h, "kr", () => h.lin(["#d9653c", "#f3a071", "#c14f28"], 0))}"/>`).join(""))) +
        h.d("matriks", `<path d="${inne}" fill="${h.rad([["#fff6e0", 0], ["#ffe0ad", .55], ["#f8bd78", 1]], { x: .42, y: .36, r: .7 })}"/>`) +
        h.d("ribosom", h.klipp(`<path d="${inne}"/>`, `<g fill="${K.ribo}" opacity=".7">${korn.map(([x, y]) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="1.7"/>`).join("")}</g>` + [[231, 186], [178, 126], [268, 150], [326, 140], [178, 204]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3" fill="${K.ribo}"/>`).join(""))) +
        h.d("indre", strek(inne, "#8a3216", 6.4) + strek(inne, "#f7a373", 3.6) + strek(inne, "#fff", 1, `opacity=".55" transform="translate(-.6 -.8)"`) + prikker(inne, "#4a63a8", 4, 23, 5)) +
        h.d("dna", [[88, 150, 15], [326, 164, 11]].map(([x, y, a]) => { const d = glatt(ring(x, y, a, a * .7, 14, (v, i) => i % 2 ? 1.16 : .86)); return strek(d, "#3d4a86", 4) + strek(d, "#8f9ddb", 2); }).join(""));
    }
  });

  const granum = (h, x, y, n, b = 44) => Array.from({ length: n }, (_, i) => { const Y = y - i * 9; return `<path d="M${x - b / 2} ${Y}V${Y + 5}C${x - b / 2} ${Y + 12} ${x + b / 2} ${Y + 12} ${x + b / 2} ${Y + 5}V${Y}Z" fill="${husk(h, "gr", () => h.lin(["#2f9440", "#1d6e2f", "#12481f"], 0))}" stroke="#0f4420" stroke-width="1"/><ellipse cx="${x}" cy="${Y}" rx="${b / 2}" ry="5.6" fill="${husk(h, "gt", () => h.rad(["#a5df7c", "#55b34f", "#2c8a3d"]))}" stroke="#0f4420" stroke-width="1"/>`; }).join("");
  bilde("kloroplast", {
    navn: "Kloroplast", b: 390, h: 300, bunn: "gress",
    deler: {
      ytre: ["ytre membran", [70, 82], [8, 26, "start"], "Den glatte hinnen ytterst."],
      indre: ["indre membran", [152, 77], [140, 26, "start"], "Hinnen innenfor. Mellom de to hinnene er det et smalt rom."],
      stroma: ["stroma", [306, 130], [382, 40, "end"], "Væsken inne i kloroplasten. Her lages sukker i Calvin-syklusen."],
      tylakoid: ["tylakoid", [250, 105], [252, 26, "start"], "En flat pose. I hinnen sitter klorofyllet som fanger lyset."],
      granum: ["granum", [199, 190], [176, 288, "middle"], "En stabel med tylakoider. Flertall: grana."],
      lamell: ["lamell", [150, 181], [112, 288, "middle"], "En hinne som binder stablene sammen."],
      stivelse: ["stivelseskorn", [300, 200], [382, 288, "end"], "Her lagres sukkeret som stivelse til det trengs."],
      dna: ["eget DNA", [78, 192], [8, 270, "start"], "Kloroplaster har sitt eget DNA. Det tyder på at de en gang var frie blågrønnbakterier."]
    },
    tegn: h => {
      const e = d => `M${20 + d} 156C${20 + d} ${92 + d * .8} ${96 + d * .3} ${62 + d} 196 ${60 + d}C${294 - d * .3} ${58 + d} ${370 - d} ${94 + d * .8} ${370 - d} 156C${370 - d} ${216 - d * .8} ${296 - d * .3} ${244 - d} 194 ${244 - d}C${96 + d * .3} ${244 - d} ${20 + d} ${218 - d * .8} ${20 + d} 156Z`, lam = "M80 176Q110 186 152 180T230 184T318 170M96 150Q150 160 200 152T300 146M150 204Q200 210 262 202M124 122Q160 130 210 122T268 126";
      return h.pynt(`<ellipse cx="200" cy="260" rx="150" ry="9" fill="#5f7f3a" opacity=".25"/>`) +
        h.d("ytre", `<path d="${e(0)}" fill="${h.lin(["#8fd06a", "#4ea83f", "#2c7a2c"])}" stroke="#1f5f22" stroke-width="2.4"/>` + strek("M40 128C60 90 120 70 196 67C250 66 300 76 330 94", "#fff", 3.4, `opacity=".6"`)) +
        h.d("indre", `<path d="${e(11)}${e(15)}" fill="#256b25" fill-rule="evenodd"/><path d="${e(14)}" fill="none" stroke="#5cb04b" stroke-width="3.4"/>`) +
        h.d("stroma", `<path d="${e(15)}" fill="${h.rad([["#f0fbd0", 0], ["#c9ea98", .55], ["#97cf66", 1]], { x: .42, y: .36, r: .7 })}"/><g fill="#4b8a34" opacity=".5">${Array.from({ length: 70 }, () => { const v = h.r.tall() * 2 * PI, a = Math.sqrt(h.r.tall()); return `<circle cx="${rd(195 + 150 * a * cos(v))}" cy="${rd(154 + 72 * a * sin(v))}" r="1.7"/>`; }).join("")}</g><path d="M306 128Q318 122 330 132" stroke="none" fill="none"/>`) +
        h.d("lamell", strek(lam, "#0f4420", 6) + strek(lam, "#4aa24a", 3.6)) +
        h.d("granum", granum(h, 104, 178, 5) + granum(h, 154, 146, 5, 40) + granum(h, 199, 198, 6, 46) + granum(h, 250, 150, 5, 42) + granum(h, 262, 210, 3, 38) + granum(h, 314, 176, 4, 40)) +
        h.d("tylakoid", granum(h, 250, 105, 1, 42)) +
        h.d("stivelse", [[300, 202, 15, 9, -14], [68, 142, 11, 7, 30]].map(([x, y, a, b, v]) => flytt(x, y, `<ellipse rx="${a}" ry="${b}" fill="${h.rad(["#ffffff", "#f7f1dd", "#d5c79c"])}" stroke="#a8986a" stroke-width="1.3"/><ellipse rx="${a * .55}" ry="${b * .5}" fill="none" stroke="#c9b988" stroke-width="1"/>`, v)).join("")) +
        h.d("dna", (() => { const d = glatt(ring(78, 192, 13, 8, 14, (v, i) => i % 2 ? 1.16 : .84)); return strek(d, "#3d4a86", 4) + strek(d, "#8f9ddb", 2); })());
    }
  });

  // Karbonkjede av n kuler, og små bærermolekyler
  const karbon = (h, x, y, n, f = "#55596b", r = 6.2, bue = 0) => { const p = Array.from({ length: n }, (_, i) => [x + (i - (n - 1) / 2) * r * 1.85, y + (i % 2 ? -1 : 1) * r * .34 * (n > 1 ? 1 : 0) + bue * Math.abs(i - (n - 1) / 2)]); return p.map(([a, b]) => perle(h, a, b, r, f, 1.1)).join(""); };
  const co2 = h => figur(h, "co2", () => perle(h, -7.2, 0, 4.6, "#e2574c", 1) + perle(h, 7.2, 0, 4.6, "#e2574c", 1) + perle(h, 0, 0, 5, "#55596b", 1));
  const merkelapp = (h, x, y, t, f, { b = 0, s = 13, tf = "#fff" } = {}) => { const w = b || navnBredde(t, s) + 14; return `<rect x="${rd(x - w / 2)}" y="${rd(y - 10.5)}" width="${rd(w)}" height="21" rx="10.5" fill="${lodd(h, f)}" stroke="${h.mork(f, .35)}" stroke-width="1.3"/>` + tekst(x, y + 4.7, t, { s, f: tf }); };
  const nadh = (h, x, y, t = "NADH") => merkelapp(h, x, y, t, "#7a5bc0"), atpm = (h, x, y, t = "ATP") => merkelapp(h, x, y, t, K.atp, { tf: "#5a3d00" }), adpm = (h, x, y, t = "ADP") => merkelapp(h, x, y, t, "#e9dcae", { tf: "#5a4a1c" });

  bilde("celleaanding", {
    navn: "Celleåndingen", b: 390, h: 400, bunn: "varm",
    deler: {
      glukose: ["glukose", [60, 42], [8, 22, "start"], "Druesukker med seks karbonatomer. Det er drivstoffet."],
      glykolyse: ["glykolyse", [152, 46], [152, 22, "middle"], "Skjer i cytoplasmaet, uten oksygen. Glukosen deles i to, og det gir 2 ATP."],
      pyruvat: ["pyruvat", [224, 42], [246, 22, "middle"], "To molekyler med tre karbonatomer hver. De går inn i mitokondriet."],
      krebs: ["krebssyklusen", [118, 176], [118, 148, "middle"], "Skjer i matriks i mitokondriet. Resten av karbonet blir til karbondioksid. Gir 2 ATP og mange elektronbærere."],
      baerere: ["elektronbærere", [212, 206], [222, 184, "middle"], "NADH og FADH₂ frakter energirike elektroner til den indre membranen."],
      kjede: ["elektron-\ntransportkjeden", [309, 200], [300, 120, "middle"], "Sitter i den indre membranen. Elektronene driver pumper, og ionene som strømmer tilbake, lager omtrent 26 til 28 ATP."],
      oksygen: ["oksygen", [350, 350], [382, 390, "end"], "Tar imot elektronene til slutt. Derfor må vi puste."],
      vann: ["vann", [274, 352], [270, 390, "middle"], "Oksygen, elektroner og hydrogenioner blir til vann."],
      co2: ["karbondioksid", [84, 352], [8, 390, "start"], "Avfallet vi puster ut."]
    },
    tegn: (h, o) => {
      const liv = h.anim && !merket(o), c = "#55596b", pf = "#b06a2c", mt = "M20 236C18 150 70 108 150 104H310C352 106 374 130 374 180V262C372 316 330 334 280 336H110C50 332 22 300 20 236Z", mi = "M36 236C34 164 78 124 150 120H262V318H112C62 316 38 288 36 236Z", bryt = [0, 1, 2, 3].map(i => i * 50 + 134);
      const syk = [118, 224, 46], sp = v => [syk[0] + syk[2] * cos(rad(v)), syk[1] + syk[2] * sin(rad(v))], bue = (a, b) => { const [x1, y1] = sp(a), [x2, y2] = sp(b); return `M${rd(x1)} ${rd(y1)}A46 46 0 0 1 ${rd(x2)} ${rd(y2)}`; };
      const buepil = (a, b) => { const [x, y] = sp(b), v = rad(b + 90); return strek(bue(a, b - 7), "#c9552f", 5) + `<path d="M${rd(x + 8 * cos(v))} ${rd(y + 8 * sin(v))}L${rd(x - 5 * cos(v) + 8 * sin(v))} ${rd(y - 5 * sin(v) - 8 * cos(v))}L${rd(x - 5 * cos(v) - 8 * sin(v))} ${rd(y - 5 * sin(v) + 8 * cos(v))}Z" fill="#c9552f"/>`; };
      const pump = (y, f, i) => `<path d="M294 ${y - 12}Q306 ${y - 17} 322 ${y - 12}Q328 ${y} 322 ${y + 12}Q306 ${y + 17} 294 ${y + 12}Q288 ${y} 294 ${y - 12}Z" fill="${h.lin([h.lys(f, .5), f, h.mork(f, .2)], 60)}" stroke="${h.mork(f, .4)}" stroke-width="1.5"/>`, hion = h => figur(h, "hion", () => perle(h, 0, 0, 5.6, "#e8708f", 1) + `<path d="M-2.6 0H2.6M0-2.6V2.6" stroke="#fff" stroke-width="1.5" stroke-linecap="round"/>`), H = hion(h);
      return h.pynt(`<path d="${mt}" fill="${h.lin(["#ffb98d", "#e8693c", "#c2512b"])}" stroke="#8a3216" stroke-width="2.2"/><path d="M308 118C346 120 362 140 362 182V260C360 302 332 320 300 322Z" fill="#ffd9c4"/><path d="M150 120H308V322H112C62 320 36 288 36 236C34 164 78 122 150 120Z" fill="${h.rad([["#fffaf0", 0], ["#ffeccb", .6], ["#fbd09a", 1]], { x: .42, y: .4, r: .7 })}"/>` + strek("M308 118V322", "#8a3216", 11) + strek("M308 119V321", "#f7a373", 8) + prikker("M308 121V320", "#c9552f", 2.6, 5) + strek("M34 176C48 138 90 114 150 111H300", "#fff", 3, `opacity=".6"`)) +
        h.pynt(pil(92, 54, 122, 54, pf, 3.4) + pil(182, 54, 200, 54, pf, 3.4) + pil(224, 73, 172, 164, pf, 3.4, -.12)) +
        h.d("glukose", karbon(h, 56, 54, 6, c, 6.4)) + h.d("glykolyse", `<rect x="124" y="38" width="56" height="32" rx="10" fill="${h.lin(["#ffe3b8", "#f0ae35"])}" stroke="#a86a12" stroke-width="1.6"/><path d="M140 47L164 61M164 47L140 61" stroke="#7a4a08" stroke-width="2.4" stroke-linecap="round"/><circle cx="138" cy="63" r="3.6" fill="none" stroke="#7a4a08" stroke-width="2"/><circle cx="138" cy="45" r="3.6" fill="none" stroke="#7a4a08" stroke-width="2"/>`) + h.pynt(atpm(h, 152, 86, "2 ATP")) +
        h.d("pyruvat", karbon(h, 224, 46, 3, c, 6.4) + karbon(h, 224, 63, 3, c, 6.4)) +
        h.d("krebs", buepil(-62, 28) + buepil(48, 118) + buepil(138, 208) + buepil(228, 280) + karbon(h, 118, 178, 4, c, 5) + karbon(h, 162, 236, 4, c, 5) + karbon(h, 108, 270, 3, c, 5) + karbon(h, 74, 214, 3, c, 5)) + h.pynt(atpm(h, 118, 226, "2 ATP")) +
        h.d("baerere", nadh(h, 212, 206) + nadh(h, 212, 233, "FADH₂") + pil(240, 206, 285, 182, "#7a5bc0", 3, -.1) + pil(244, 233, 286, 218, "#7a5bc0", 3, .1)) +
        h.d("co2", pil(98, 282, 88, 338, "#7e879e", 3) + co2(h)(84, 352, 0, 1) + co2(h)(52, 344, 24, 1) + co2(h)(116, 356, -20, 1)) +
        h.d("kjede", pump(164, "#5f7fc4") + pump(196, "#6a9a4c") + pump(228, "#b8659a") + strek("M298 164Q286 180 300 196Q286 212 300 228", "#ffcf33", 2.6, `stroke-dasharray="1 5"`) + (liv ? h.folg("M296 164Q284 180 298 196Q284 212 298 228", `<circle r="3.6" fill="#ffcf33" stroke="#7a5a00" stroke-width="1"/>`, { v: 3 }) + h.folg("M296 164Q284 180 298 196Q284 212 298 228", `<circle r="3.6" fill="#ffcf33" stroke="#7a5a00" stroke-width="1"/>`, { v: 3, d: 1.5 }) : `<circle cx="290" cy="180" r="3.6" fill="#ffcf33" stroke="#7a5a00" stroke-width="1"/>`) + `<path d="M298 262H320V274H298Z" fill="${lodd(h, "#e0a02c", 0)}" stroke="#84570d" stroke-width="1.4"/><path d="M302 264H284V268H302Z" fill="#84570d"/><g class="${liv ? "b-vugg" : ""}" style="--v:1.6s;--a:10deg"><path d="M284 254C268 250 262 260 262 268C262 277 270 286 284 281Z" fill="${kule(h, "#f0b648")}" stroke="#84570d" stroke-width="1.5"/><path d="M263 268H283M268 256L283 266M268 280L283 270" stroke="#84570d" stroke-width="1.1"/></g>`) +
        h.pynt([[340, 150], [350, 172], [336, 186], [349, 204], [338, 224], [350, 238], [338, 256]].map(([x, y]) => H(x, y)).join("") + (liv ? h.folg("M280 160H338", H(0, 0), { v: 3 }) + h.folg("M280 200H346", H(0, 0), { v: 3.5, d: 1 }) + h.folg("M344 268H284", H(0, 0), { v: 2.4 }) : H(344, 268)) + pil(338, 268, 322, 268, "#c23d63", 2.6) + atpm(h, 214, 270, "ca. 28 ATP") ) +
        h.pynt(`<path d="M322 342C312 330 302 334 296 342" fill="none"/>` + pil(332, 350, 302, 350, "#2374ad", 3)) +
        h.d("oksygen", oksygen(h)(350, 352, 20, 1.25)) + h.d("vann", vannmol(h)(274, 356, 0, 1.35) + vannmol(h)(254, 350, 40, 1.1));
    }
  });

  const enzymform = (h, d, f, a = 40, kant = 1.8) => `<path d="${d}" fill="${h.lin([h.lys(f, .52), f, h.mork(f, .22)], a)}" stroke="${h.mork(f, .4)}" stroke-width="${kant}" stroke-linejoin="round"/>`;
  bilde("lysreaksjon", {
    navn: "Lysreaksjonen i fotosyntesen", b: 400, h: 340, bunn: "gress",
    deler: {
      lys: ["lys", [70, 78], [54, 22, "start"], "Energien i lyset gir elektronene i klorofyllet et løft."],
      ps2: ["fotosystem II", [90, 174], [6, 246, "start"], "Klorofyll og proteiner som fanger lys. Her blir vann spaltet."],
      vann: ["vann", [70, 270], [40, 332, "middle"], "Spaltes til oksygen, hydrogenioner og elektroner."],
      oksygen: ["oksygen", [122, 296], [122, 332, "middle"], "Går ut av bladet. Det er dette oksygenet vi puster inn."],
      cyt: ["cytokrom-\nkompleks", [170, 172], [168, 104, "middle"], "Elektronene gir fra seg energi, og den brukes til å pumpe hydrogenioner inn i tylakoiden."],
      ps1: ["fotosystem I", [246, 172], [248, 224, "middle"], "Fanger lys en gang til og gir elektronene nytt løft."],
      nadph: ["NADPH", [290, 90], [288, 74, "middle"], "Frakter elektronene videre til Calvin-syklusen."],
      syntase: ["ATP-syntase", [345, 176], [392, 244, "end"], "Hydrogenionene strømmer ut gjennom denne. Da snurrer den og lager ATP."],
      atp: ["ATP", [366, 57], [366, 36, "middle"], "Energi til Calvin-syklusen."],
      ioner: ["hydrogenioner", [214, 282], [226, 332, "middle"], "Hoper seg opp inne i tylakoiden, omtrent som vann bak en demning."]
    },
    tegn: (h, o) => {
      const y = 168, liv = h.anim && !merket(o), H = figur(h, "hp", () => perle(h, 0, 0, 6, "#e8708f", 1) + `<path d="M-2.8 0H2.8M0-2.8V2.8" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`), e = figur(h, "el", () => `<circle r="4.6" fill="#ffe14a" stroke="#7a5a00" stroke-width="1.2"/><path d="M-2 0H2" stroke="#7a5a00" stroke-width="1.4" stroke-linecap="round"/>`);
      const ps = (x, f) => enzymform(h, `M${x - 22} ${y - 34}C${x - 10} ${y - 44} ${x + 10} ${y - 44} ${x + 22} ${y - 34}C${x + 30} ${y - 14} ${x + 30} ${y + 14} ${x + 22} ${y + 34}C${x + 10} ${y + 44} ${x - 10} ${y + 44} ${x - 22} ${y + 34}C${x - 30} ${y + 14} ${x - 30} ${y - 14} ${x - 22} ${y - 34}Z`, f, 30) + [[-12, -16], [10, -18], [-14, 6], [12, 6], [0, -4]].map(([a, b], i) => `<ellipse cx="${x + a}" cy="${y + b}" rx="7" ry="4" fill="${kule(h, i === 4 ? "#ffd23f" : "#8fe06a")}" stroke="#1f5f22" stroke-width="1.1" transform="rotate(${i * 40} ${x + a} ${y + b})"/>`).join("");
      const straale = (x, y0, x2, y2) => { const d = glatt(Array.from({ length: 11 }, (_, i) => { const f = i / 10, a = (i % 2 ? 1 : -1) * (i && i < 10 ? 5 : 0), l = Math.hypot(x2 - x, y2 - y0); return [x + (x2 - x) * f - a * (y2 - y0) / l, y0 + (y2 - y0) * f + a * (x2 - x) / l]; }), false); return strek(d, "#e09a10", 4.4) + strek(d, "#ffdc4a", 2.4) + pil(x2 - (x2 - x) * .06, y2 - (y2 - y0) * .06, x2 + (x2 - x) * .06, y2 + (y2 - y0) * .06, "#e09a10", 2.6); };
      const vei = "M90 134C110 116 130 130 146 150Q168 176 190 188C206 196 220 192 236 186", vei2 = "M246 134C250 112 262 104 276 100";
      return h.pynt(`<rect y="${y}" width="400" height="${340 - y}" fill="${h.lin([["#cfeab0", 0], ["#e6f6d2", 1]])}"/>` + strek("M0 262Q100 250 200 262T400 258", "#b6dd90", 1.6, `opacity="0"`)) +
        h.pynt(flate(h, 4, 402, y, [[60, 120], [148, 194], [216, 276], [326, 364]])) +
        h.d("lys", `<circle cx="22" cy="20" r="34" fill="${h.rad([["#fff7c2"], ["#ffdf5c"], ["#ffc21f"]], { x: .5, y: .5, r: .6 })}"/>` + straale(58, 34, 84, 120) + straale(190, 28, 236, 120)) +
        h.d("ps2", ps(90, "#3f9a45")) + h.d("ps1", ps(246, "#4c8f7a")) +
        h.d("cyt", enzymform(h, `M154 ${y - 30}C164 ${y - 40} 180 ${y - 38} 188 ${y - 28}C194 ${y - 10} 192 ${y + 14} 186 ${y + 32}C178 ${y + 40} 162 ${y + 40} 155 ${y + 30}C149 ${y + 10} 149 ${y - 12} 154 ${y - 30}Z`, "#b8659a", 30) + strek("M160 142C157 156 157 172 160 186", "#fff", 2.6, `opacity=".5"`)) +
        h.pynt(strek(vei, "#c79a10", 2.2, `stroke-dasharray="2 5"`) + strek(vei2, "#c79a10", 2.2, `stroke-dasharray="2 5"`) + (liv ? h.folg(vei, e(0, 0), { v: 4 }) + h.folg(vei, e(0, 0), { v: 4, d: 2 }) + h.folg(vei2, e(0, 0), { v: 2 }) : e(128, 124) + e(206, 193) + e(253, 114)) + pil(96, 258, 92, 216, "#c79a10", 2.8, .1)) +
        h.d("vann", vannmol(h)(60, 274, -10, 1.5) + vannmol(h)(80, 288, 24, 1.5) + pil(92, 278, 108, 290, "#5b7f3a", 2.8)) +
        h.d("oksygen", oksygen(h)(124, 298, 20, 1.5)) +
        h.d("ioner", [[176, 264], [196, 290], [214, 268], [232, 292], [250, 262], [268, 288], [286, 266], [304, 288], [322, 268], [158, 292]].map(([a, b]) => H(a, b)).join("") + (liv ? h.folg("M170 118V250", H(0, 0), { v: 3.5 }) + h.folg("M345 262V196V130", H(0, 0), { v: 3 }) : H(172, 230) + H(345, 236))) +
        h.d("syntase", `<path d="M331 ${y - 26}H359V${y + 30}H331Z" fill="${lodd(h, "#e0a02c", 0)}" stroke="#84570d" stroke-width="1.7"/>` + [338, 345, 352].map(x => `<path d="M${x} ${y - 25}V${y + 29}" stroke="#84570d" stroke-width="1.1"/>`).join("") + `<path d="M341 ${y - 26}V${y - 44}H349V${y - 26}Z" fill="#c98a20" stroke="#84570d" stroke-width="1.4"/><g class="${liv ? "b-vugg" : ""}" style="--v:1.4s;--a:7deg"><path d="M322 ${y - 58}C322 ${y - 74} 332 ${y - 80} 345 ${y - 80}C358 ${y - 80} 368 ${y - 74} 368 ${y - 58}C368 ${y - 46} 358 ${y - 42} 345 ${y - 42}C332 ${y - 42} 322 ${y - 46} 322 ${y - 58}Z" fill="${kule(h, "#f0b648")}" stroke="#84570d" stroke-width="1.7"/><path d="M337 ${y - 79}V${y - 43}M353 ${y - 79}V${y - 43}" stroke="#84570d" stroke-width="1.2"/></g>`) +
        h.d("nadph", pil(262, 124, 282, 110, "#7a5bc0", 0.01) .replace(/<path[^>]*>/g, "") + nadh(h, 290, 98, "NADPH")) + h.d("atp", atpm(h, 368, 66) + pil(356, 84, 364, 78, "#a86a12", 0.01).replace(/<path[^>]*>/g, ""));
    }
  });

  bilde("calvin", {
    navn: "Calvin-syklusen", b: 390, h: 380, bunn: "gress",
    deler: {
      co2: ["karbondioksid", [200, 48], [120, 20, "end"], "3 molekyler fra lufta. De kommer inn gjennom spalteåpningene i bladet."],
      rubisko: ["enzymet rubisko", [200, 88], [384, 20, "end"], "Det vanligste proteinet på jorda. Det fester karbondioksid til RuBP."],
      pga: ["6 molekyler med\n3 karbon (PGA)", [312, 168], [384, 104, "end"], "Karbondioksid og RuBP blir til seks små molekyler."],
      energi: ["ATP og NADPH", [322, 263], [384, 281, "end"], "Energien og elektronene kommer fra lysreaksjonen.", [366, 224]],
      g3p: ["6 molekyler G3P", [232, 296], [256, 372, "middle"], "Et lite, energirikt sukker med tre karbonatomer."],
      sukker: ["ett G3P går ut\nog blir sukker", [112, 336], [6, 356, "start"], "To slike gir ett glukosemolekyl. Planten lager også cellulose, stivelse og fett av det."],
      rubp: ["3 molekyler med\n5 karbon (RuBP)", [86, 170], [6, 104, "start"], "Startstoffet blir laget på nytt av de fem andre G3P-molekylene. Det koster ATP."]
    },
    tegn: h => {
      const cx = 200, cy = 196, R = 86, p = v => [cx + R * cos(rad(v)), cy + R * sin(rad(v))], c = "#55596b", grp = (n, k, x, y, r = 5) => Array.from({ length: n }, (_, i) => karbon(h, x, y + (i - (n - 1) / 2) * r * 2.7, k, c, r)).join("");
      const bue = (a, b, f) => { const [x1, y1] = p(a), [x2, y2] = p(b), v = rad(b + 90 - 5), q = (s, t) => `${rd(x2 + s * cos(v) - t * sin(v))} ${rd(y2 + s * sin(v) + t * cos(v))}`; const [x3, y3] = p(b - 5); return strek(`M${rd(x1)} ${rd(y1)}A${R} ${R} 0 0 1 ${rd(x3)} ${rd(y3)}`, h.mork(f, .25), 9) + strek(`M${rd(x1)} ${rd(y1)}A${R} ${R} 0 0 1 ${rd(x3)} ${rd(y3)}`, f, 6) + `<path d="M${q(9, 0)}L${q(-7, 10)}L${q(-7, -10)}Z" fill="${f}" stroke="${h.mork(f, .25)}" stroke-width="1.5" stroke-linejoin="round"/>`; };
      const g = "#5cb04b";
      return h.pynt(`<circle cx="${cx}" cy="${cy}" r="58" fill="#fff" opacity=".5"/>` + bue(-66, -30, g) + bue(18, 58, g) + bue(100, 166, g) + bue(212, 248, g) + `<g opacity=".5">${kloro(h)(cx, cy + 2, 0, 1.45)}</g>`) +
        h.d("co2", co2(h)(168, 40, -14, 1.05) + co2(h)(200, 34, 0, 1.05) + co2(h)(232, 40, 14, 1.05) + pil(200, 46, 200, 68, "#7e879e", 3)) +
        h.d("rubisko", enzymform(h, "M172 98C160 84 176 68 190 76C194 84 206 84 210 76C226 68 240 84 228 98C240 112 228 130 214 126C206 134 194 134 186 126C170 130 160 112 172 98Z", "#e08a3c") + strek("M176 90Q176 80 186 80", "#fff", 3, `opacity=".6"`)) +
        h.d("pga", grp(6, 3, 300, 168)) + h.d("energi", atpm(h, 322, 226, "6 ATP") + nadh(h, 322, 252, "6 NADPH")) +
        h.d("g3p", [0, 1, 2].map(i => karbon(h, 212 + i * 34, 292, 3, "#e8983a", 5) + karbon(h, 212 + i * 34, 306, 3, "#e8983a", 5)).join("") ) +
        h.d("sukker", pil(196, 306, 144, 330, "#c9791a", 3.4, .1) + karbon(h, 120, 336, 3, "#e8983a", 6.2)) +
        h.d("rubp", grp(3, 5, 96, 172)) + h.pynt(atpm(h, 78, 234, "3 ATP"));
    }
  });

  bilde("atp", {
    navn: "ATP, cellens energivaluta", b: 390, h: 340, bunn: "varm",
    deler: {
      atp: ["ATP (oppladet)", [196, 72], [196, 22, "middle"], "Adenosintrifosfat. Som et fulladet batteri, med tre fosfatgrupper."],
      adp: ["ADP og fosfat (utladet)", [196, 276], [196, 328, "middle"], "Når én fosfatgruppe slippes, blir energi frigitt. Da er det bare to igjen."],
      base: ["adenin", [104, 74], [8, 60, "start"], "En av basene som også finnes i DNA."],
      ribose: ["ribose", [146, 110], [150, 148, "middle"], "Et sukker med fem karbonatomer."],
      fosfat: ["fosfatgrupper", [252, 90], [382, 50, "end"], "Fosfatene er negativt ladet og frastøter hverandre, omtrent som en spent fjær."],
      inn: ["energi fra\nmaten", [40, 190], [6, 250, "start"], "Celleåndingen lader ADP opp til ATP igjen."],
      ut: ["energi til arbeid", [340, 190], [384, 288, "end"], "Brukes til å trekke sammen muskler, pumpe stoffer og bygge nye molekyler."]
    },
    tegn: h => {
      const stor = (x, y, n, adp) => { const s = 1; return { base: `<path d="M${x - 92} ${y - 18}L${x - 78} ${y - 26}L${x - 64} ${y - 18}V${y - 2}L${x - 78} ${y + 6}L${x - 92} ${y - 2}Z" fill="${kule(h, "#7fb8e8")}" stroke="#2f5f8c" stroke-width="1.8" stroke-linejoin="round"/><path d="M${x - 64} ${y - 18}L${x - 48} ${y - 22}L${x - 39} ${y - 9}L${x - 48} ${y + 4}L${x - 64} ${y - 2}Z" fill="${kule(h, "#7fb8e8")}" stroke="#2f5f8c" stroke-width="1.8" stroke-linejoin="round"/>` + strek(`M${x - 88} ${y - 15}L${x - 78} ${y - 21}`, "#fff", 2.4, `opacity=".8"`),
        ribose: strek(`M${x - 43} ${y}L${x - 34} ${y + 10}`, "#7a705a", 3) + `<path d="M${x - 34} ${y + 10}L${x - 20} ${y + 1}L${x - 6} ${y + 10}L${x - 12} ${y + 26}H${x - 28}Z" fill="${kule(h, "#f1e6cc")}" stroke="#7a705a" stroke-width="1.8" stroke-linejoin="round"/>`,
        fosfat: strek(`M${x - 6} ${y + 10}L${x + 8} ${y}H${x + 24 + (n - 1) * 34}`, "#a86a12", 3.4) + Array.from({ length: n - 1 }, (_, i) => `<path d="M${x + 38 + i * 34} ${y}h6" stroke="#e2574c" stroke-width="5"/>`).join("") + Array.from({ length: n }, (_, i) => perle(h, x + 24 + i * 34, y, 14, K.atp, 1.8) + tekst(x + 24 + i * 34, y + 5.5, "P", { s: 16, f: "#6b4a00" })).join("") }; };
      const A = stor(166, 92, 3), B = stor(172, 254, 2), fj = "M0-13L4-3L14-5L7 3L12 12L2 8L-4 15L-5 5L-15 4L-6-2L-9-12L-2-6Z";
      return h.pynt(pil(284, 118, 296, 228, "#d2691e", 7, .3) + pil(100, 228, 104, 128, "#3f8f36", 7, .3)) +
        h.d("atp", `<rect x="62" y="56" width="236" height="74" rx="22" fill="#fff" opacity=".001"/>`) + h.d("adp", `<rect x="56" y="222" width="200" height="66" rx="20" fill="#fff" opacity=".001"/>` + B.base + B.ribose + B.fosfat + perle(h, 282, 254, 14, K.atp, 1.8) + tekst(282, 259.5, "P", { s: 16, f: "#6b4a00" })) + h.d("base", A.base) + h.d("ribose", A.ribose) + h.d("fosfat", A.fosfat) +
        h.d("ut", `<g class="${h.anim ? "b-puls" : ""}" style="--v:1.8s;--a:1.12"><path d="${fj}" transform="translate(304 172) scale(1.3)" fill="${h.rad(["#fff6b0", "#ffd23f", "#f0932b"], { x: .5, y: .45, r: .6 })}" stroke="#b8620f" stroke-width="1.3" stroke-linejoin="round"/></g>` + flytt(350, 190, `<path d="M-15 32C-19 14-18 0-14-10C-10-22-10-34-14-42C-10-47 2-47 6-42C2-32 5-24 11-16C19-4 19 12 12 24C9 29 9 33 10 38C2 42-9 40-15 32Z" fill="${h.lin(["#f7a79b", "#df6a60", "#a93a38"], 0)}" stroke="#7d2526" stroke-width="1.7"/>` + strek("M-7-36C-3-22-11-8-10 8S-6 28-4 34M1-36C2-22 2-8 4 6S3 26 4 34", "#ffd2ca", 1.4, `opacity=".7"`))) +
        h.d("inn", flytt(44, 178, mito(h)(0, 0, -14, 1.1)) + `<path d="${Array.from({ length: 6 }, (_, i) => `${i ? "L" : "M"}${rd(36 + 11 * cos(rad(i * 60 + 30)))} ${rd(216 + 11 * sin(rad(i * 60 + 30)))}`).join("")}Z" fill="${kule(h, K.sukker)}" stroke="${h.mork(K.sukker, .36)}" stroke-width="1.6" stroke-linejoin="round"/>`);
    }
  });

  /* ---------- Enzymer ---------- */
  const ENZ = "M-46-20C-48-40-28-50-14-44C-12-38-14-30-13-24C-9-17-2-17 0-24C2-17 9-17 13-24C14-30 12-38 14-44C30-50 49-38 46-18C54 0 44 24 26 28C12 38-14 38-26 28C-46 24-54 0-46-20Z";
  const delA = "M-13-52C-13-60-3-60-1-52V-25C-3-16-10-17-13.5-25C-15-32-13-40-13-52Z", delB = "M13-52C13-60 3-60 1-52V-25C3-16 10-17 13.5-25C15-32 13-40 13-52Z";
  const enz = (h, f = "#7f9fe0") => enzymform(h, ENZ, f, 60) + strek("M-39-22C-38-34-28-40-20-39", "#fff", 3.4, `opacity=".65"`), sub = (h, d, f) => enzymform(h, d, f, 30, 1.6);
  bilde("enzym", {
    navn: "Slik virker et enzym", b: 390, h: 320, bunn: "lab",
    deler: {
      enzym: ["enzym", [88, 116], [28, 182, "start"], "Et protein som får én bestemt reaksjon til å gå mye raskere. Det blir ikke brukt opp."],
      sete: ["aktivt sete", [76, 82], [6, 17, "start"], "Lommen der substratet passer inn, som en nøkkel i en lås. Det formes litt etter når substratet fester seg."],
      substrat: ["substrat", [98, 40], [118, 22, "start"], "Stoffet enzymet virker på, for eksempel sukrose."],
      kompleks: ["enzym og substrat sammen", [292, 98], [382, 22, "end"], "Enzymet holder substratet på plass, så bindingen lettere kan brytes."],
      produkt: ["produkter", [238, 200], [300, 250, "start"], "Stoffene som blir laget, for eksempel glukose og fruktose. De passer ikke lenger og glir ut."]
    },
    tegn: (h, o) => {
      const a = "#f39a2d", b = "#e2708a", p = "#5b5a96", liv = h.anim && !merket(o);
      return h.pynt(["", "", ""].map((_, i) => { const [x, y] = [[88, 160], [300, 160], [196, 268]][i]; return `<ellipse cx="${x}" cy="${y}" rx="50" ry="6" fill="#8a86ab" opacity=".22"/>`; }).join("") + pil(152, 116, 236, 116, p, 4) + pil(306, 182, 256, 224, p, 4, -.16) + pil(136, 236, 84, 184, p, 4, -.16)) +
        [[24, 30, "1"], [236, 76, "2"], [128, 196, "3"]].map(([x, y, t], i) => h.pynt(`<circle cx="${[24, 236, 126][i]}" cy="${[82, 82, 194][i]}" r="11" fill="#fff" stroke="${p}" stroke-width="2"/>` + tekst([24, 236, 126][i], [87, 87, 199][i], t, { s: 14, f: p }))).join("") +
        h.d("enzym", flytt(88, 122, enz(h)) + flytt(196, 230, enz(h))) + h.d("sete", flytt(88, 122, strek("M-14-43C-12-38-14-30-13-24C-9-17-2-17 0-24C2-17 9-17 13-24C14-30 12-38 14-43", "#ffcf33", 5) + strek("M-14-43C-12-38-14-30-13-24C-9-17-2-17 0-24C2-17 9-17 13-24C14-30 12-38 14-43", "#a87a0a", 1.3))) +
        h.d("substrat", `<g class="${liv ? "b-flyt" : ""}" style="--v:2.6s;--ay:12px">${flytt(88, 84, sub(h, delA, a) + sub(h, delB, b))}</g>`) + h.d("kompleks", flytt(300, 122, sub(h, delA, a) + sub(h, delB, b) + enz(h))) +
        h.pynt(`<g class="${h.anim ? "b-blink" : ""}" style="--v:1.6s">${strek("M300 48V56M284 52L288 59M316 52L312 59", "#e09a10", 3)}</g>`) +
        h.d("produkt", `<g class="${liv ? "b-flyt" : ""}" style="--v:2.6s;--ay:-7px;--ax:-5px">${flytt(172, 224, sub(h, delA, a), -26)}</g><g class="${liv ? "b-flyt" : ""}" style="--v:2.6s;--ay:-7px;--ax:5px">${flytt(220, 224, sub(h, delB, b), 26)}</g>`);
    }
  });
  bilde("enzymhemming", {
    navn: "Slik kan et enzym bremses", b: 390, h: 250, bunn: "lab",
    deler: {
      vanlig: ["substrat", [66, 74], [66, 24, "middle"], "Uten hemming er det aktive setet ledig, og substratet passer inn."],
      konk: ["konkurrerende\nhemmer", [196, 88], [196, 24, "middle"], "Ligner på substratet og tar plassen i det aktive setet. Mye substrat kan skyve den ut."],
      allo: ["allosterisk\nhemmer", [365, 148], [340, 224, "middle"], "Fester seg et annet sted og endrer formen på enzymet. Mange giftstoffer og medisiner virker slik."],
      endret: ["endret form", [322, 104], [322, 24, "middle"], "Det aktive setet passer ikke lenger til substratet."],
      enzym: ["enzym", [66, 152], [66, 224, "middle"], "Et protein som får én bestemt reaksjon til å gå raskere."]
    },
    tegn: h => {
      const a = "#f39a2d", b = "#e2708a", y = 140, vri = "M-46-20C-48-40-34-52-22-46C-10-40-20-30-14-24C-8-20-6-26 0-28C6-26 6-20 10-22C16-28 6-36 16-44C32-48 49-38 45-20C44-14 36-12 36-4C36 6 46 6 45 12C42 24 34 27 26 29C12 38-14 38-26 28C-46 24-54 0-46-20Z";
      return h.pynt([66, 196, 322].map(x => `<ellipse cx="${x}" cy="${y + 46}" rx="48" ry="6" fill="#8a86ab" opacity=".22"/>`).join("")) + h.d("vanlig", flytt(66, y - 28, sub(h, delA, a) + sub(h, delB, b))) + h.d("enzym", flytt(66, y, enz(h)) + flytt(196, y, enz(h))) +
        h.d("konk", flytt(196, y, sub(h, "M-13-44C-16-56-8-66 0-62C8-66 16-56 13-44C12-38 14-30 13.5-25C10-17 2-17 0-24C-2-17-10-17-13.5-25C-14-30-12-38-13-44Z", "#7e879e") + strek("M-6-52L6-40M6-52L-6-40", "#fff", 3.2))) +
        h.d("endret", flytt(322, y, enzymform(h, vri, "#7f9fe0", 60) + strek("M-39-22C-38-34-30-41-24-40", "#fff", 3.4, `opacity=".65"`))) + h.pynt(flytt(322, 82, sub(h, delA, a) + sub(h, delB, b), 0, .8).replace("<g ", `<g opacity=".45" `)) + h.d("allo", flytt(365, 142, enzymform(h, "M-7-9C0-16 14-12 14 0C14 12 0 15-8 8C-3 2-3-3-7-9Z", "#4fb3a0", 30)));
    }
  });
  // Farten i prosent av det beste. Optimum omtrent 38 grader, og pH som passer til enzymet
  const ENZYMER = { amylase: ["Amylase (spytt)", 7], pepsin: ["Pepsin (mage)", 2], trypsin: ["Trypsin (tarm)", 8] }, fT = T => Math.pow(2, (T - 38) / 10) / (1 + Math.exp((T - 41.5) / 1.7)) / 0.8869, fP = (p, e) => Math.exp(-(((p - ENZYMER[e][1]) / 1.35) ** 2)), fart = o => Math.min(1, fT(o.temp)) * fP(o.ph, o.enzym);
  sim("enzymfart", {
    navn: "Hvor fort enzymet arbeider", b: 390, h: 330, bunn: "lab",
    styr: { temp: ["Temperatur", 0, 80, 1, "°C"], ph: ["pH", 1, 12, .5, ""], enzym: ["Enzym", Object.fromEntries(Object.entries(ENZYMER).map(([k, v]) => [k, v[0]]))] }, start: { temp: 20, ph: 7, enzym: "amylase" }, tid: () => Infinity,
    verdi: o => ({ temp: o.temp, ph: o.ph, fart: Math.round(fart(o) * 100) }),
    les: o => [["Farten", Math.round(fart(o) * 100) + " % av det beste"], ["Enzymet", o.temp > 46 ? "ødelagt (denaturert)" : fP(o.ph, o.enzym) < .1 ? "feil form, pH passer ikke" : o.temp < 12 ? "helt, men tregt" : "virker"]],
    tegn: (h, o, t) => {
      const f = fart(o), graf = (x0, a, b, fn, v, navn, merker, farge) => { const X = u => x0 + (u - a) / (b - a) * 150, Y = u => 118 - u * 82, d = Array.from({ length: 61 }, (_, i) => { const u = a + (b - a) * i / 60; return `${rd(X(u))} ${rd(Y(Math.min(1, fn(u))))}`; }).join("L"); return `<rect x="${x0 - 14}" y="12" width="176" height="138" rx="12" fill="#fff" opacity=".85"/><path d="M${rd(X(a))} 118L${d}L${rd(X(b))} 118Z" fill="${farge}" opacity=".16"/><path d="M${x0} 28V118H${x0 + 154}" fill="none" stroke="#4b4a78" stroke-width="2" stroke-linecap="round"/><path d="M${d}" fill="none" stroke="${farge}" stroke-width="3" stroke-linejoin="round"/>` + merker.map(m => `<path d="M${rd(X(m))} 118v4" stroke="#4b4a78" stroke-width="1.6"/>` + tekst(X(m), 134, String(m), { s: 13, v: 600, f: "#4b4a78" })).join("") + tekst(x0 + 146, 26, navn, { s: 13, a: "end", f: "#4b4a78" }) + `<path d="M${rd(X(v))} 118V${rd(Y(Math.min(1, fn(v))))}" stroke="#1d1a2f" stroke-width="1.6" stroke-dasharray="3 3"/><circle cx="${rd(X(v))}" cy="${rd(Y(Math.min(1, fn(v))))}" r="6" fill="${farge}" stroke="#fff" stroke-width="2"/>`; };
      const den = klem((o.temp - 42) / 10, 0, 1), skj = Math.max(den, klem((.35 - fP(o.ph, o.enzym)) / .35, 0, 1)), E = ENZ.replace(/-?[\d.]+ ?-?[\d.]+/g, q => q), a = "#f39a2d", b = "#e2708a";
      const rist = i => 1.5 * (o.temp / 40) * sin(t * (4 + o.temp / 12) + i * 2);
      const en = (x, i) => { const T0 = f > .02 ? 1.5 / f : 0, fase = T0 ? ((t / T0) + i * .37) % 1 : 0, y = 262, dx = rist(i), dy = rist(i + 3); let s = "";
        if (skj > .5) { const vr = "M-46-20C-50-44-36-58-24-46C-6-34-30-26-18-14C-10-6-2-22 2-32C8-44 2-52 14-54C28-54 24-38 20-28C18-18 34-20 36-32C44-46 58-26 48-12C40 0 56 12 40 22C26 30 24 18 12 26C2 40-14 40-22 28C-30 18-40 34-50 20C-58 4-36 0-46-20Z"; s = flytt(x + dx, y + dy, enzymform(h, vr, "#a9a6b8", 60)) + flytt(x + 4 + 5 * sin(t * .8 + i), 210 + 4 * sin(t * 1.1 + i), sub(h, delA, a) + sub(h, delB, b), 8 * sin(t * .6 + i), .9); }
        else { const inn = Math.min(1, fase / .4), ut = Math.max(0, (fase - .55) / .45), ly = T0 ? (fase < .55 ? -46 + 46 * inn : 0) : -40 + 4 * sin(t + i); s = (fase < .55 || !T0 ? flytt(x + dx, y + ly + dy, sub(h, delA, a) + sub(h, delB, b)) : `<g opacity="${rd(1 - ut * ut)}">${flytt(x + dx - ut * 26, y + dy - ut * 40, sub(h, delA, a), -ut * 34)}${flytt(x + dx + ut * 26, y + dy - ut * 40, sub(h, delB, b), ut * 34)}</g>`) + flytt(x + dx, y + dy, enz(h)); }
        return s; };
      return graf(26, 0, 80, fT, o.temp, "temperatur (°C)", [0, 20, 40, 60, 80], "#e8693c") + graf(214, 0, 14, p => fP(p, o.enzym), o.ph, "pH", [2, 4, 6, 8, 10, 12], "#3f83d8") + [76, 196, 316].map(x => `<ellipse cx="${x}" cy="304" rx="46" ry="6" fill="#8a86ab" opacity=".22"/>`).join("") + [76, 196, 316].map(en).join("");
    }
  });

  /* ---------- DNA ---------- */
  const PAR = { A: "T", T: "A", G: "C", C: "G", U: "A" }, RNA = { A: "U", T: "A", G: "C", C: "G", U: "A" };
  // Dobbelspiral rundt x = 0 fra y = 0 til y = l. Høyrevridd, 10 basepar per omdreining. snurr: sekunder per omdreining
  const heliks = (h, l, { amp = 44, per = 130, fase = 0, b = 9, baser = "ATGCCTAGATTGCAGTCAAG", f1 = K.trad1, f2 = K.trad2, snurr = 0, trinnb = 5.2, bokstaver = false } = {}) => {
    const D = 2.45, k = 2 * PI / per, X = (y, d) => amp * cos(k * y + fase + d), del = (d, foran, y0, y1) => {
      let s = ""; const st = Math.floor((k * y0 + fase + d) / PI), sl = Math.ceil((k * y1 + fase + d) / PI); for (let i = st; i < sl; i++) { if ((((i % 2) + 2) % 2 === 0) !== foran) continue; const a = Math.max(y0, (i * PI - fase - d) / k), z = Math.min(y1, ((i + 1) * PI - fase - d) / k); if (z - a < 1) continue; const n = Math.max(3, Math.round((z - a) / (per / 16))); s += glatt(Array.from({ length: n + 1 }, (_, j) => { const y = a + (z - a) * j / n; return [X(y, d), y]; }), false); } return s; };
    const y0 = snurr ? -per : 0, tr = (d, f, foran) => { const p = del(d, foran, y0, l + (snurr ? 0 : 0)), g = foran ? f : h.mork(f, .26); return bane(h, p, [[h.mork(f, foran ? .42 : .5), b + 2.2], [g, b], ...(foran ? [[h.lys(f, .55), b * .26, `opacity=".8"`, `translate(-1 -${rd(b * .2)})`]] : [])]); };
    const flyt = s => snurr ? `<g>${s}<animateTransform attributeName="transform" type="translate" from="0 0" to="0 ${per}" dur="${snurr}s" repeatCount="indefinite"/></g>` : s;
    const st = per / 10, n = Math.floor((l - 4) / st), an = (navn, v) => `<animate attributeName="${navn}" dur="${snurr}s" repeatCount="indefinite" values="${v.map(x => Math.round(x)).join(";")}"/>`;
    const trinn = Array.from({ length: n }, (_, i) => { const y = st * (i + .5), a = baser[i % baser.length], c = PAR[a], P = t => { const q = k * y + fase - t * 2 * PI, x1 = amp * cos(q), x2 = amp * cos(q + D); return [x1, x2, (x1 + x2) / 2]; }, [x1, x2, m] = P(0), t = Array.from({ length: 13 }, (_, j) => P(j / 12)), g = x2 > x1 ? 1 : -1;
      const L = (p, q, f, i1, i2) => `<line x1="${rd(p)}" y1="${rd(y)}" x2="${rd(q)}" y2="${rd(y)}" stroke="${f}" stroke-width="${trinnb}">${snurr ? an("x1", t.map(v => v[i1])) + an("x2", t.map(v => v[i2])) : ""}</line>`;
      return L(x1, m, K[a], 0, 2) + L(m, x2, K[c], 2, 1) + (bokstaver && Math.abs(x2 - x1) > 46 ? tekst((x1 + m) / 2, y + 4, a, { s: 10, f: "#fff" }) + tekst((x2 + m) / 2, y + 4, c, { s: 10, f: "#fff" }) : ""); }).join("");
    return { bak: flyt(tr(0, f1, false) + tr(D, f2, false)), trinn, foran: flyt(tr(0, f1, true) + tr(D, f2, true)), trad: (j, foran) => flyt(tr(j ? D : 0, j ? f2 : f1, foran)) };
  };
  // Base som brikke. (x, y) er festet til sukkeret, retning 1 er nedover og -1 oppover. A og T passer sammen (spiss), G og C passer sammen (rund)
  const baseform = { A: "M-13 0H13V38L0 28L-13 38Z", G: "M-13 0H13V38C8 27-8 27-13 38Z", T: "M-13 0H13V22L0 32L-13 22Z", U: "M-13 0H13V22L0 32L-13 22Z", C: "M-13 0H13V22C8 33-8 33-13 22Z" };
  const LEN = { A: 38, G: 38, T: 22, U: 22, C: 22 }, base = (h, b, x, y, r = 1, skjul = false) => { const f = skjul ? "#b9b7c9" : K[b]; return `<g transform="translate(${rd(x)} ${rd(y)})">` + (skjul ? `<path d="M-13 0H13V${30 * r}H-13Z" fill="#fff" stroke="#6c6a86" stroke-width="1.6" stroke-dasharray="4 3"/>` : `<path d="${baseform[b]}"${r < 0 ? ` transform="scale(1 -1)"` : ""} fill="${husk(h, "bs" + b + r, () => h.lin(r > 0 ? [h.lys(f, .28), h.mork(f, .06)] : [h.mork(f, .06), h.lys(f, .28)]))}" stroke="${h.mork(f, .36)}" stroke-width="1.5" stroke-linejoin="round"/>`) + tekst(0, r * 15 + 5.5, skjul ? "?" : b, { s: 16, v: 800, f: skjul ? "#1d1a2f" : "#fff" }) + `</g>`; };
  // Ryggraden: sukker (femkant) og fosfat (kule) for hver base. r = 1: basen peker ned
  const rygg = (h, x, y, r, f, rna, siste) => { const s = r > 0 ? 1 : -1, p = `<path d="M0 ${-7 * s}L9 ${-1 * s}L6 ${8 * s}H-6L-9 ${-1 * s}Z" fill="${kule(h, rna ? "#f4c7e8" : "#efe2c0")}" stroke="${rna ? "#8f3f8f" : "#7a6a44"}" stroke-width="1.4" stroke-linejoin="round"/>`; return `<g transform="translate(${rd(x)} ${rd(y)})">${siste ? "" : `<path d="M8 0H36" stroke="${h.mork(f, .2)}" stroke-width="3.4"/>`}<path d="M0 ${5 * s}V${12 * s}" stroke="#6c6a86" stroke-width="3"/>${p}${siste ? "" : perle(h, 17, 0, 5.2, f, 1.2)}</g>`; };
  // Hvor langt ned basen når når man er u ut fra midten (bredden er 26), og hydrogenbindingene i mellomrommet (12) mellom to baser
  const ned = (b, u) => { const a = Math.abs(u) / 13; return b === "A" ? 28 + 10 * a : b === "G" ? 29.75 + 8.25 * a * a : b === "C" ? 30.25 - 8.25 * a * a : 32 - 10 * a; };
  const hbind = (x, y, b, k = 1) => { const n = /[GC]/.test(b) ? 3 : 2; return Array.from({ length: n }, (_, i) => { const u = (i - (n - 1) / 2) * 7.5, a = y + (ned(b, u) + 1.5) * k; return `<path d="M${rd(x + u * k)} ${rd(a)}v${rd(9 * k)}" stroke="#1d1a2f" stroke-width="${1.7 * k}" stroke-dasharray="${1.8 * k}"/>`; }).join(""); };
  /* F.dna("ATTGC", {…}) tegner basene med komplementær tråd som brikker. Tåler 1–24 baser (lange blir skalert ned, mer enn 12 deles i rader).
       skjul: true (hele den andre tråden er spørsmålstegn) eller [0, 3] (bare disse plassene)      skjulForst: [2] skjuler i den første tråden
       rna: true (den andre tråden er mRNA med U)      enkel: true (bare den første tråden)      er: "rna" (den første tråden er RNA)
       ender: false (uten 5' og 3')      merk: [2] (gul ramme rundt baseparet)      kodon: true (klammer rundt tre og tre)      par: "ATTGC" (egen tråd nr. 2, for eksempel med feil) */
  F.dna = (sekv, o = {}) => {
    const S = String(sekv).toUpperCase().replace(/[^ACGTU]/g, ""), h = bildeHjelp(3), maks = 12, rader = Math.ceil(S.length / maks) || 1, pr = Math.min(maks, Math.max(S.length, 1)), W = pr * 34 + 44, RH = o.enkel ? 78 : 136; let s = "";
    for (let r = 0; r < rader; r++) for (let i = r * maks; i < Math.min(S.length, (r + 1) * maks); i++) {
      const b = S[i], c = (o.par || "").toUpperCase()[i] || (o.rna ? RNA : PAR)[b], x = 38 + (i - r * maks) * 34, y = 20 + r * RH, siste = i === Math.min(S.length, (r + 1) * maks) - 1, sk = o.skjul === true || (o.skjul || []).includes && (o.skjul || []).includes(i), sk1 = (o.skjulForst || []).includes(i), rna1 = o.er === "rna", passer = (o.rna ? RNA : PAR)[b] === c || PAR[b] === c;
      if ((o.merk || []).includes(i)) s += `<rect x="${x - 16}" y="${y - 12}" width="32" height="${o.enkel ? 66 : 116}" rx="9" fill="#ffd23f" opacity=".5" stroke="#c98a00" stroke-width="2"/>`;
      s += rygg(h, x, y, 1, rna1 ? K.rna : K.trad1, rna1, siste) + base(h, b, x, y + 10, 1, sk1);
      if (!o.enkel) s += rygg(h, x, y + 92, -1, o.rna ? K.rna : K.trad2, o.rna, siste) + base(h, c, x, y + 82, -1, sk) + (!sk && !sk1 && passer ? hbind(x, y + 10, b) : "");
      if (o.kodon && i % 3 === 0 && i + 2 < S.length) s += `<path d="M${x - 13} ${y + (o.enkel ? 54 : 104)}v6h${68 + 26}v-6" fill="none" stroke="var(--ink)" stroke-width="2" stroke-linejoin="round"/>`;
      if (o.ender !== false) { if (i === 0) s += tekst(12, y + 5, "5′", { s: 15, f: "var(--ink)" }) + (o.enkel ? "" : tekst(12, y + 97, "3′", { s: 15, f: "var(--ink)" })); if (i === S.length - 1) s += tekst(x + 21, y + 5, "3′", { s: 15, f: "var(--ink)" }) + (o.enkel ? "" : tekst(x + 21, y + 97, "5′", { s: 15, f: "var(--ink)" })); }
    }
    return `<svg viewBox="0 0 ${W} ${rader * RH - (o.enkel ? 4 : 14)}" class="fig" style="max-width:${Math.min(560, Math.max(170, W * 1.25))}px" role="img" aria-label="${escT(o.alt || (o.er === "rna" ? "RNA" : "DNA") + (o.skjul || o.skjulForst ? " med baser som mangler" : ": " + S))}"><defs>${h.defs.join("")}</defs>${s}</svg>`;
  };

  bilde("dna", {
    navn: "DNA-molekylet", b: 390, h: 350, bunn: "lab",
    deler: {
      rygg: ["ryggrad av\nsukker og\nfosfat", [100, 72], [6, 22, "start"], "To lange tråder på utsiden. De holder basene på plass, omtrent som vangene i en vindeltrapp."],
      par: ["basepar", [152, 178], [226, 178, "start"], "To baser som passer sammen. De er trinnene i vindeltrappen."],
      stor: ["stor fure", [114, 126], [6, 130, "start"], "Den brede åpningen i spiralen. Her kan proteiner lese basene."],
      liten: ["liten fure", [106, 211], [6, 215, "start"], "Den smale åpningen i spiralen."],
      at: ["adenin og tymin", [300, 82], [300, 30, "middle"], "A passer bare med T. De holdes sammen av to hydrogenbindinger."],
      gc: ["guanin og cytosin", [300, 272], [300, 334, "middle"], "G passer bare med C. De holdes sammen av tre hydrogenbindinger."]
    },
    tegn: (h, o) => {
      const liv = h.anim && !merket(o), H = heliks(h, 350, { amp: 52, per: 170, fase: .4, b: 11, snurr: liv ? 14 : 0, trinnb: 7, baser: "ATGCCTAGATTGCAGTCAAGC" });
      return h.pynt(`<path d="M196 178C226 150 226 110 236 100M196 184C226 210 226 250 236 256" fill="none" stroke="#8a86ab" stroke-width="1.6" stroke-dasharray="3 5"/><rect x="226" y="46" width="152" height="72" rx="16" fill="#fff" opacity=".75"/><rect x="226" y="236" width="152" height="72" rx="16" fill="#fff" opacity=".75"/>`) +
        h.klipp(`<rect width="390" height="350"/>`, `<g transform="translate(152 0)">${h.d("rygg", H.bak) + h.d("par", H.trinn) + h.d("rygg", H.foran)}</g>`) + h.d("stor", `<circle cx="114" cy="126" r="16" fill="#fff" opacity="0"/>`) + h.d("liten", `<circle cx="108" cy="211" r="14" fill="#fff" opacity="0"/>`) +
        h.d("at", par2(h, 302, 82, "A", "T")) + h.d("gc", par2(h, 302, 272, "G", "C"));
    }
  });
  // Ett basepar liggende, stort
  const par2 = (h, x, y, a, b, k = 1.15) => { const f = (c, r) => { const L = { A: "M-44-15H-6L-14 0L-6 15H-44Z", G: "M-44-15H-6C-17-9-17 9-6 15H-44Z", T: "M44-15H2L-6 0L2 15H44Z", C: "M44-15H2C-9-9-9 9 2 15H44Z" }[c]; return `<path d="${L}" fill="${husk(h, "p2" + c, () => h.lin([h.lys(K[c], .32), K[c], h.mork(K[c], .1)]))}" stroke="${h.mork(K[c], .36)}" stroke-width="1.5" stroke-linejoin="round"/>` + tekst(r < 0 ? -29 : 25, 7, c, { s: 20, v: 800, f: "#fff" }); }, n = /[GC]/.test(a) ? 3 : 2; return flytt(x, y, `<g transform="translate(-3 0)">${f(a, -1)}</g><g transform="translate(6 0)">${f(b, 1)}</g>` + Array.from({ length: n }, (_, i) => { const v = (i - (n - 1) / 2) * 9.5, u = n === 3 ? (i === 1 ? -14 : -11) : -12; return `<path d="M${u} ${rd(v)}h11" stroke="#1d1a2f" stroke-width="2" stroke-dasharray="2.2 2"/>`; }).join(""), 0, k); };

  bilde("dnabit", {
    navn: "En bit av DNA", b: 390, h: 300, bunn: "lab",
    deler: {
      fosfat: ["fosfat", [133, 64], [122, 26, "middle"], "Binder sukkermolekylene sammen i en lang rygg."],
      sukker: ["sukker\n(deoksyribose)", [166, 60], [212, 22, "middle"], "Et sukker med fem karbonatomer. I RNA er det ribose i stedet."],
      base: ["base", [232, 96], [312, 26, "middle"], "Det finnes fire baser: A, T, G og C. Rekkefølgen er oppskriften.", [209, 97]],
      hbind: ["hydrogenbindinger", [113, 135], [98, 290, "middle"], "Svake bindinger som holder de to trådene sammen. To mellom A og T, tre mellom G og C."],
      nukleotid: ["nukleotid", [312, 226], [312, 290, "middle"], "Byggesteinen i DNA: ett fosfat, ett sukker og én base."],
      ende: ["3′-ende", [54, 206], [6, 264, "start"], "Trådene ligger hver sin vei. Den ene går fra 5′ til 3′, den andre fra 3′ til 5′.", [38, 206]]
    },
    tegn: h => {
      const S = "ATGC", D = 66, x0 = 100, y0 = 60, y1 = 204, k = 1.5; let s = "", r1 = "", r2 = "", su = "", fo = "", hb = "";
      const peg = (x, y, s) => `<path d="M${x} ${y - 11 * s}L${x + 14} ${y - 1.5 * s}L${x + 9} ${y + 12 * s}H${x - 9}L${x - 14} ${y - 1.5 * s}Z" fill="${kule(h, "#efe2c0")}" stroke="#7a6a44" stroke-width="1.7" stroke-linejoin="round"/>`;
      [...S].forEach((b, i) => { const x = x0 + i * D, c = PAR[b]; r1 += strek(`M${x - 33} ${y0 + 4}H${x + 33}`, h.mork(K.trad1, .15), 4) + strek(`M${x} ${y0 + 8}V${y0 + 20}`, "#6c6a86", 4); r2 += strek(`M${i ? x - 33 : x} ${y1 - 4}H${x + 33}`, h.mork(K.trad2, .15), 4) + strek(`M${x} ${y1 - 8}V${y1 - 20}`, "#6c6a86", 4); su += peg(x, y0, 1) + peg(x, y1, -1); fo += perle(h, x + 33, y0 + 4, 10, K.trad1, 1.6) + perle(h, x + 33, y1 - 4, 10, K.trad2, 1.6) + (i ? "" : perle(h, x - 33, y0 + 4, 10, K.trad1, 1.6) );
        s += `<g transform="translate(${x} ${y0 + 18}) scale(${k})">${base(h, b, 0, 0, 1)}</g><g transform="translate(${x} ${y1 - 18}) scale(${k})">${base(h, c, 0, 0, -1)}</g>`; hb += hbind(x, y0 + 18, b, k); });
      return h.pynt(r1 + r2) + h.d("nukleotid", `<path d="M270 120Q298 106 326 120L346 184Q350 222 326 226H276Q262 226 262 212Z" fill="#ffd23f" opacity=".28" stroke="#c98a00" stroke-width="2" stroke-dasharray="6 5"/>`) + h.d("sukker", su) + h.d("fosfat", fo) + h.d("base", s) + h.d("hbind", hb) + h.d("ende", tekst(42, y0 + 9, "5′", { s: 18, f: "#3f4a86" }) + tekst(66, y1 + 1, "3′", { s: 18, f: "#96356a" }) + tekst(362, y0 + 9, "3′", { s: 18, f: "#3f4a86" }) + tekst(362, y1 + 1, "5′", { s: 18, f: "#96356a" }));
    }
  });

  /* ---------- Fra DNA til protein ---------- */
  const NY = "#2fa39a", snitt = f => (x0, x1, n = 24) => glatt(Array.from({ length: n + 1 }, (_, i) => { const x = x0 + (x1 - x0) * i / n; return [x, f(x)]; }), false);
  // Vannrett dobbelspiral fra x0 til x1 rundt høyden y
  const liggende = (h, x0, x1, y, valg = {}) => { const H = heliks(h, x1 - x0, { amp: 22, per: 78, b: 6.5, trinnb: 4.2, ...valg }); return `<g transform="translate(${x0} ${y}) rotate(-90)">${H.bak + H.trinn + H.foran}</g>`; };
  // Basene som streker fra en tråd: fra(x) er høyden på tråden, l lengden (minus er oppover)
  const pinner = (fra, x0, x1, l, sekv, avst = 10.5, b = 5) => { const ut = {}; let i = 0; for (let x = x0; x <= x1; x += avst, i++) { const f = K[sekv(Math.round(x / avst))], y = fra(x); ut[f] = (ut[f] || "") + `M${rd(x)} ${rd(y)}v${l}`; } return Object.entries(ut).map(([f, d]) => `<path d="${d}" stroke="${f}" stroke-width="${b}" fill="none"/>`).join(""); };
  const SEK = "ATGCCTAGATTGCAGTCAAGCTTAGCGATACCGTAAGC", sek = i => SEK[((i % 38) + 38) % 38], sekP = i => PAR[sek(i)], sekR = i => RNA[sek(i)];
  const klatt = (h, x, y, rx, ry, f, fro = 3, a = 40, u = .07) => enzymform(h, klump(slump(fro), x, y, rx, ry, 11, u), f, a);

  bilde("replikasjon", {
    navn: "DNA-replikasjon", b: 390, h: 340, bunn: "lab",
    deler: {
      helikase: ["helikase", [124, 142], [84, 84, "end"], "Enzymet som åpner spiralen, omtrent som en glidelås."],
      polymerase: ["DNA-polymerase", [206, 100], [150, 24, "middle"], "Enzymet som setter på nye baser etter regelen A–T og G–C. Det kan bare bygge fra 5′ mot 3′."],
      gammel: ["gammel tråd", [322, 88], [300, 24, "start"], "Hver nye DNA-kopi har én gammel og én ny tråd. Derfor kalles kopieringen semikonservativ."],
      lede: ["ledetråd", [330, 126], [322, 160, "middle"], "Lages sammenhengende, i samme retning som spiralen åpner seg. Heter leading strand på engelsk."],
      fragment: ["Okazaki-fragment", [300, 204], [321, 183, "middle"], "Den andre tråden, lagtråden (lagging strand), må lages i korte biter bort fra åpningen."],
      primer: ["primer", [203, 194], [196, 312, "middle"], "En kort bit RNA som viser DNA-polymerasen hvor den skal starte. Lages av primase."],
      ligase: ["ligase", [330, 214], [330, 312, "middle"], "Enzymet som limer bitene sammen."],
      spiral: ["DNA-spiralen", [44, 190], [6, 260, "start"], "Dobbelspiralen som skal kopieres."]
    },
    tegn: (h, o) => {
      const ov = x => x < 140 ? 152 : 88 + 64 * Math.exp(-(x - 140) / 34), un = x => 330 - ov(x), liv = h.anim && !merket(o), T = snitt(ov), U = snitt(un), n1 = x => ov(x) + 37, n2 = x => un(x) - 37, A = snitt(n1), B = snitt(n2), txt = (x, y, t, f = "#3f4a86") => tekst(x, y, t, { s: 15, f, halo: "#fff" });
      return h.d("spiral", liggende(h, -14, 124, 165, { fase: 1.9 })) +
        h.d("gammel", pinner(ov, 158, 392, 18.5, sek) + pinner(un, 158, 392, -18.5, sekP) + ror(h, T(120, 398), K.trad1, 7) + ror(h, U(120, 398), K.trad2, 7)) +
        h.d("lede", pinner(n1, 210, 392, -18.5, sekP) + ror(h, A(206, 398, 14), NY, 6.5)) +
        h.d("fragment", pinner(n2, 200, 240, 18.5, sek) + pinner(n2, 273, 322, 18.5, sek) + pinner(n2, 336, 392, 18.5, sek) + ror(h, B(212, 246, 6), NY, 6.5) + ror(h, B(284, 324, 6), NY, 6.5) + ror(h, B(334, 398, 6), NY, 6.5)) +
        h.d("primer", ror(h, B(196, 212, 4), K.rna, 6.5) + ror(h, B(268, 284, 4), K.rna, 6.5)) +
        h.d("helikase", `<g class="${liv ? "b-vugg" : ""}" style="--v:1.4s;--a:5deg">${[0, 60, 120, 180, 240, 300].map(v => `<ellipse cx="0" cy="-21" rx="12" ry="11" transform="translate(130 165) scale(.72 1.12) rotate(${v})" fill="${kule(h, "#8f6fc9")}" stroke="#4d3490" stroke-width="1.6"/>`).join("")}<ellipse cx="130" cy="165" rx="7" ry="13" fill="#4d3490" opacity=".8"/></g>`) +
        h.d("polymerase", `<g opacity=".93">${enzymform(h, "M186 104C180 82 206 70 226 80C242 88 238 104 226 108C222 112 222 118 228 122C240 130 236 146 218 146C200 148 184 142 184 128C184 120 188 114 186 104Z", "#e8983a") + enzymform(h, "M238 192C232 178 250 174 262 182C280 190 280 206 268 212C262 218 266 226 270 232C274 246 254 254 240 246C226 240 232 224 236 216C240 208 242 202 238 192Z", "#e8983a")}</g>` + strek("M194 98Q194 86 208 83M244 184Q250 179 258 185", "#fff", 3, `opacity=".6"`)) +
        h.d("ligase", klatt(h, 329, 212, 14, 19, "#5cb04b", 6)) +
        h.pynt(pil(290, 142, 246, 142, NY, 3) + txt(380, 80, "3′") + txt(380, 142, "5′", "#1c6f68") + txt(380, 198, "3′", "#1c6f68") + txt(380, 262, "5′", "#96356a"));
    }
  });

  bilde("transkripsjon", {
    navn: "Transkripsjon: DNA blir til RNA", b: 390, h: 320, bunn: "lab",
    deler: {
      polymerase: ["RNA-polymerase", [186, 84], [196, 22, "middle"], "Enzymet som åpner DNA-spiralen og bygger en RNA-tråd."],
      kodende: ["kodende tråd", [226, 110], [384, 56, "end"], "Denne DNA-tråden har samme rekkefølge som RNA-et, men med T der RNA har U."],
      templat: ["templattråd", [250, 200], [384, 268, "end"], "DNA-tråden som blir lest og kopiert. Den leses fra 3′ mot 5′."],
      rna: ["mRNA", [96, 244], [42, 302, "start"], "Kopien av genet. Den går ut av cellekjernen og til ribosomene."],
      nukleotid: ["RNA-nukleotider", [258, 276], [384, 311, "end"], "Byggesteinene. RNA har basen uracil (U) i stedet for tymin (T)."],
      dna: ["DNA", [44, 134], [6, 72, "start"], "Dobbelspiralen lukker seg igjen etter at genet er lest."]
    },
    tegn: (h, o) => {
      const liv = h.anim && !merket(o), b = x => Math.exp(-(((x - 196) / 62) ** 4)), ov = x => 152 - 40 * b(x) - (x < 120 || x > 272 ? 0 : 0), un = x => 160 + 40 * b(x), rn = x => un(x) - 37, txt = (x, y, t, f) => tekst(x, y, t, { s: 15, f, halo: "#fff" });
      const ut = "M164 163C150 163 140 166 134 180C126 204 134 236 108 244C84 250 74 228 52 236C38 242 32 254 26 270";
      const mini = (x, y, b, v) => flytt(x, y, rygg(h, 0, 0, 1, K.rna, true, true) + base(h, b, 0, 10, 1), v, .66);
      return h.d("polymerase", `<path d="M196 58C246 52 292 84 296 138C300 190 268 236 210 240C150 244 98 214 94 158C90 104 138 64 196 58Z" fill="${h.rad([["#fdeccb"], ["#f6cd86"], ["#e9ab52"]], { x: .36, y: .28, r: .8 })}" stroke="#a86a12" stroke-width="2.4"/>` + strek("M114 124C124 94 152 76 182 73", "#fff", 6, `opacity=".7"`) + `<path d="M134 170C134 128 158 98 198 98C240 98 262 126 262 158C262 194 238 214 198 214C158 214 134 200 134 170Z" fill="#fff" opacity=".45"/>`) +
        h.d("dna", liggende(h, -14, 118, 156, { fase: 1.9 }) + liggende(h, 274, 404, 156, { fase: .6 })) +
        h.d("kodende", pinner(ov, 147, 252, 17, sekP) + ror(h, snitt(ov)(112, 282), K.trad2, 7)) +
        h.d("templat", pinner(un, 147, 252, -17, sek) + ror(h, snitt(un)(112, 282), K.trad1, 7)) +
        h.d("rna", pinner(rn, 168, 231, 18, sekR) + ror(h, ut + "", K.rna, 7) + ror(h, snitt(rn)(164, 236, 10), K.rna, 7) + prikker(ut, "#fff", 2, 9)) +
        h.d("nukleotid", mini(232, 270, "A", -14) + mini(258, 263, "U", 8) + mini(282, 268, "G", -8) + mini(200, 282, "C", 20) + (liv ? "" : "")) +
        h.pynt(pil(206, 134, 246, 134, "#8a4d0c", 3.4) + txt(18, 292, "5′", "#8f3f8f") + txt(243, 152, "3′", "#8f3f8f"));
    }
  });

  bilde("spleising", {
    navn: "Spleising: RNA blir klart til bruk", b: 390, h: 330, bunn: "lab",
    deler: {
      ekson: ["ekson", [210, 60], [210, 24, "middle"], "En del av genet som blir med i det ferdige mRNA-et."],
      intron: ["intron", [146, 66], [146, 24, "middle"], "En del som klippes bort."],
      pre: ["pre-mRNA", [46, 66], [6, 24, "start"], "RNA-et rett etter transkripsjonen, med både eksoner og introner."],
      lokke: ["intronet klippes ut", [158, 138], [6, 128, "start"], "Et kompleks av proteiner og RNA, spleisosomet, lager en løkke av intronet og klipper det ut."],
      hette: ["hette", [56, 262], [40, 316, "middle"], "Et merke i 5′-enden som beskytter RNA-et og hjelper ribosomet å finne starten."],
      mrna: ["ferdig mRNA", [180, 262], [176, 316, "middle"], "Bare eksoner. Ved å sette sammen ulike eksoner kan ett gen gi flere proteiner."],
      hale: ["poly-A-hale", [316, 262], [322, 316, "middle"], "En lang rekke A-er i 3′-enden. Den gjør at mRNA-et varer lenger."]
    },
    tegn: h => {
      const E = (x, y, b, f, t) => `<rect x="${x}" y="${y - 12}" width="${b}" height="24" rx="6" fill="${lodd(h, f)}" stroke="${h.mork(f, .36)}" stroke-width="1.7"/><path d="M${x + 7} ${y - 6.5}H${x + b - 9}" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".55"/>` + tekst(x + b / 2, y + 5.5, t, { s: 15, f: "#fff" }), f = ["#3f83d8", "#e8693c", "#3aa35c"], I = d => ror(h, d, "#b3adc4", 7), het = (x, y) => perle(h, x, y, 9, "#8f6fc9", 1.7), hale = (x, y) => `<rect x="${x}" y="${y - 11}" width="76" height="22" rx="6" fill="#fdf2fb" stroke="#8f3f8f" stroke-width="1.5"/>` + tekst(x + 38, y + 5, "AAAAA", { s: 14, f: "#2f7f48" }), p = "#5b5a96";
      const saks = (x, y, v) => flytt(x, y, strek("M-9-8L9 8M9-8L-9 8", "#4b5472", 3) + `<circle cx="-12" cy="-10.5" r="4.2" fill="none" stroke="#e2574c" stroke-width="2.6"/><circle cx="-12" cy="10.5" r="4.2" fill="none" stroke="#e2574c" stroke-width="2.6"/>`, v);
      return h.d("pre", het(24, 66) + strek("M33 66H58", K.rna, 5) + strek("M300 66H316", K.rna, 5) + hale(310, 66)) + h.d("intron", I("M112 66C124 58 134 74 146 66S170 58 184 66") + I("M236 66C244 58 250 74 256 66H264")) + h.d("ekson", E(58, 66, 56, f[0], "1") + E(182, 66, 56, f[1], "2") + E(258, 66, 46, f[2], "3")) +
        h.pynt(pil(196, 90, 196, 116, p, 3.6) + pil(196, 206, 196, 236, p, 3.6)) +
        h.d("lokke", I("M112 178C112 146 170 126 196 140C222 154 190 172 166 176L176 178") + E(58, 186, 56, f[0], "1") + E(172, 186, 56, f[1], "2") + saks(120, 162, 60)) + h.pynt(E(258, 186, 46, f[2], "3") + strek("M228 186H258", K.rna, 5) + strek("M33 186H58", K.rna, 5) + het(24, 186) + strek("M304 186H312", K.rna, 5) + hale(310, 186)) +
        h.d("hette", het(56, 262)) + h.d("mrna", strek("M65 262H86", K.rna, 5) + E(84, 262, 58, f[0], "1") + E(142, 262, 58, f[1], "2") + E(200, 262, 48, f[2], "3") + strek("M248 262H282", K.rna, 5)) + h.d("hale", hale(278, 262));
    }
  });

  // Aminosyrer: kodon -> forkortelse, og en farge for hver
  const KODE = {}; "UUU Phe UUC Phe UUA Leu UUG Leu CUU Leu CUC Leu CUA Leu CUG Leu AUU Ile AUC Ile AUA Ile AUG Met GUU Val GUC Val GUA Val GUG Val UCU Ser UCC Ser UCA Ser UCG Ser CCU Pro CCC Pro CCA Pro CCG Pro ACU Thr ACC Thr ACA Thr ACG Thr GCU Ala GCC Ala GCA Ala GCG Ala UAU Tyr UAC Tyr UAA Stopp UAG Stopp CAU His CAC His CAA Gln CAG Gln AAU Asn AAC Asn AAA Lys AAG Lys GAU Asp GAC Asp GAA Glu GAG Glu UGU Cys UGC Cys UGA Stopp UGG Trp CGU Arg CGC Arg CGA Arg CGG Arg AGU Ser AGC Ser AGA Arg AGG Arg GGU Gly GGC Gly GGA Gly GGG Gly".split(" ").forEach((x, i, l) => { if (i % 2 === 0) KODE[x] = l[i + 1]; });
  const AMINO = { Met: "#f0b02e", Ala: "#6a9fe0", His: "#e2708a", Gly: "#7cc47f", Lys: "#a67fd0", Phe: "#e8983a", Leu: "#4fb3a0", Ser: "#d98ac9", Pro: "#c2a05a", Val: "#7f9fe0" }, amino = (h, x, y, n, r = 14.5) => perle(h, x, y, r, AMINO[n] || "#9aa4bd", 1.5) + tekst(x, y + 4.7, n, { s: 13, f: "#1d1a2f" });
  // Tabellen over den genetiske koden. merk gir gul bakgrunn
  const kodontabell = (h, merk = []) => {
    const B = "UCAG", x0 = 34, y0 = 42, w = 84, hh = 74; let s = "";
    [...B].forEach((b, i) => { s += h.d("andre", `<rect x="${x0 + i * w + 2}" y="22" width="${w - 4}" height="18" rx="6" fill="${lodd(h, K[b])}"/>` + tekst(x0 + i * w + w / 2, 36, b, { s: 14, f: "#fff" })) + h.d("forste", `<rect x="8" y="${y0 + i * hh + 2}" width="22" height="${hh - 4}" rx="6" fill="${lodd(h, K[b])}"/>` + tekst(19, y0 + i * hh + hh / 2 + 5, b, { s: 14, f: "#fff" })); });
    [...B].forEach((a, i) => [...B].forEach((b, j) => { const X = x0 + j * w, Y = y0 + i * hh; s += h.pynt(`<rect x="${X + 2}" y="${Y + 2}" width="${w - 4}" height="${hh - 4}" rx="8" fill="#fff" stroke="#c9c6de" stroke-width="1.2"/>`); [...B].forEach((c, k) => { const kod = a + b + c, am = KODE[kod], y = Y + 17 + k * 16.5, m = merk.includes(kod), l = am === "Stopp" ? "stopp" : kod === "AUG" ? "start" : "tredje"; s += h.d(l, (m || l !== "tredje" ? `<rect x="${X + 4}" y="${y - 12.5}" width="${w - 8}" height="16" rx="5" fill="${m ? "#ffd23f" : l === "stopp" ? "#ffd9d3" : "#d6f2dc"}"/>` : "") + tekst(X + 8, y, kod, { s: 13, a: "start" }) + tekst(X + w - 7, y, am, { s: 13, a: "end", v: 600, f: l === "stopp" ? "#b02318" : "#1d1a2f" })); }); }));
    return s;
  };
  bilde("kodontabell", {
    navn: "Den genetiske koden", b: 390, h: 392, bunn: "lab",
    deler: { forste: ["første base", [19, 312], [6, 384, "start"], "Finn den første basen i kodonet til venstre."], andre: ["andre base", [160, 24], [160, 16, "middle"], "Finn den andre basen øverst."], tredje: ["kodon og aminosyre", [250, 330], [250, 384, "middle"], "I ruta finner du hele kodonet og forkortelsen for aminosyren. Flere kodoner gir samme aminosyre."], start: ["startkodon", [84, 254], [90, 354, "start"], "AUG er startsignalet og gir metionin (Met)."], stopp: ["stoppkodon", [330, 86], [384, 16, "end"], "Tre kodoner betyr stopp. Da er proteinet ferdig."] },
    tegn: (h, o) => kodontabell(h, o.merk || [])
  });

  // tRNA: (0, 0) er midt på antikodonet, som vender ned. Antikodon er tre bokstaver
  const trna = (h, x, y, anti, am, v = 0) => flytt(x, y, `<path d="M-6-14V-44C-6-52-21-47-23-58C-24-70-11-69-7-62C-6-66-6-70-6-76V-92H6V-76C6-70 6-66 7-62C11-69 24-70 23-58C21-47 6-52 6-44V-14Z" fill="${husk(h, "trna", () => h.lin(["#f4c7e8", "#d183d8", "#a65bb0"], 30))}" stroke="#7a3685" stroke-width="1.7" stroke-linejoin="round"/>` + strek("M-1-20V-80", "#fff", 2, `opacity=".45"`) + [...anti].map((b, i) => flytt((i - 1) * 16.5, -17, base(h, b, 0, 0, 1), 0, .6)).join("") + `<rect x="-26" y="-20" width="52" height="6" rx="3" fill="#a65bb0" stroke="#7a3685" stroke-width="1.2"/>` + (am ? amino(h, 0, -106, am) : ""), v);
  bilde("translasjon", {
    navn: "Translasjon: RNA blir til protein", b: 390, h: 372, bunn: "varm",
    deler: {
      kjede: ["proteinkjede", [100, 100], [30, 62, "start"], "Aminosyrene festes til hverandre én etter én. Kjeden folder seg til et ferdig protein.", [78, 90]],
      stor: ["ribosom", [116, 178], [6, 160, "start"], "Leser mRNA-et tre baser om gangen og setter sammen aminosyrene."],
      amino: ["aminosyre", [350, 86], [384, 36, "end"], "Byggesteinene i proteiner. Det finnes 20 vanlige.", [371, 73]],
      trna: ["tRNA", [342, 140], [310, 120, "end"], "Frakter riktig aminosyre til ribosomet."],
      antikodon: ["antikodon", [226, 252], [384, 246, "end"], "De tre basene på tRNA-et som passer til kodonet."],
      kodon: ["kodon", [206, 303], [262, 358, "middle"], "Tre baser etter hverandre på mRNA-et. Ett kodon betyr én aminosyre."],
      mrna: ["mRNA", [58, 278], [40, 340, "middle"], "Oppskriften, kopiert fra DNA-et i cellekjernen."]
    },
    tegn: (h, o) => {
      const liv = h.anim && !merket(o), S = "GAUGGCUCAUGGUAAAGCUUAA", w = 16.5, x0 = 24, y = 286, KX = i => x0 + (1 + i * 3 + 1) * w, r = "#9f8fc7";
      const mr = [...S].map((b, i) => flytt(x0 + i * w, y - 3, base(h, b, 0, 0, -1), 0, .6)).join("");
      const P = KX(2), A2 = KX(3);
      return h.d("stor", `<path d="M92 206C84 150 118 104 184 104C256 102 290 146 282 204C280 226 270 234 256 236H118C104 234 94 224 92 206Z" fill="${h.rad(["#e5dcf6", "#c3b3e3", "#9080bd"], { x: .34, y: .26, r: .85 })}" stroke="#54407f" stroke-width="2.2"/>` + `<path d="M112 292C108 284 114 280 124 280H252C264 280 268 286 264 294C258 322 226 334 188 334C150 334 118 322 112 292Z" fill="${h.lin(["#cdbfe8", "#a897d2", "#8371b3"])}" stroke="#54407f" stroke-width="2.2"/>` + strek("M108 176C108 144 130 122 162 116", "#fff", 6, `opacity=".6"`)) +
        h.d("mrna", ror(h, `M${x0 - 14} ${y + 4}H${x0 + S.length * w - 2}`, K.rna, 7) + mr) +
        h.d("kodon", [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${rd(KX(i) - 23)} ${y + 12}v5h46v-5" fill="none" stroke="${i === 3 ? "#c9552f" : "#54407f"}" stroke-width="${i === 3 ? 3 : 1.8}" stroke-linejoin="round"/>`).join("")) +
        h.d("trna", trna(h, P, y - 30, "GUA") + trna(h, A2, y - 30, "CCA") + `<g class="${liv ? "b-flyt" : ""}" style="--v:3s;--ay:8px;--ax:-5px">${trna(h, 332, 196, "UUU", "", 10)}</g>` + trna(h, 62, 238, "CGA", "", -24).replace("<g ", `<g opacity=".55" `)) +
        h.d("antikodon", `<rect x="${A2 - 25}" y="${y - 48}" width="50" height="24" rx="5" fill="none" stroke="#c9552f" stroke-width="2.4"/>`) +
        h.d("kjede", strek(`M${rd(P)} 150L${rd(P - 27)} 122L${rd(P - 56)} 106`, "#6b6b78", 3.4) + amino(h, P, 150, "His") + amino(h, P - 27, 122, "Ala") + amino(h, P - 56, 106, "Met")) + 
        h.d("amino", amino(h, A2, 150, "Gly") + `<g class="${liv ? "b-flyt" : ""}" style="--v:3s;--ay:8px;--ax:-5px">${amino(h, 350, 92, "Lys")}</g>`) + h.pynt(tekst(8, y + 9, "5′", { s: 14, f: "#8f3f8f", halo: "#fff" }) + tekst(381, y + 9, "3′", { s: 14, f: "#8f3f8f", halo: "#fff" }));
    }
  });

  // DNA som to rette linjer med trinn, fra x0 til x1. felt: [[fra, til, farge], …] gir genene farge
  const flatdna = (h, x0, x1, y, felt = []) => { let s = strek(Array.from({ length: Math.floor((x1 - x0) / 9) }, (_, i) => `M${rd(x0 + 5 + i * 9)} ${y - 7}v14`).join(""), "#a9a6c4", 2.6); s += felt.map(([a, b, f]) => `<rect x="${a}" y="${y - 10}" width="${b - a}" height="20" rx="4" fill="${lodd(h, f)}" stroke="${h.mork(f, .36)}" stroke-width="1.5"/>`).join(""); return strek(`M${x0} ${y - 8}H${x1}`, K.trad1, 4) + strek(`M${x0} ${y + 8}H${x1}`, K.trad2, 4) + s; };
  const repressor = (h, x, y, laktose) => flytt(x, y, enzymform(h, laktose ? "M-22-14C-14-26-4-22 0-12C4-22 14-26 22-14C28 0 22 12 15 15C10 18 5 12 0 13C-5 12-10 18-15 15C-22 12-28 0-22-14Z" : "M-22-16C-14-28-4-24 0-14C4-24 14-28 22-16C28-2 24 8 20 20H8C8 10 4 8 0 8C-4 8-8 10-8 20H-20C-24 8-28-2-22-16Z", "#d6566a") + strek("M-17-13Q-12-19-7-18", "#fff", 2.6, `opacity=".6"`) + (laktose ? laktoseM(h, 0, -13, .72) : ""));
  const laktoseM = (h, x, y, k = 1) => flytt(x, y, strek("M-4 0H4", "#8a5a10", 2.4) + [[-9, "#f39a2d"], [9, "#ffd27a"]].map(([a, f]) => `<path d="M${Array.from({ length: 6 }, (_, i) => `${rd(a + 7.5 * cos(rad(i * 60)))} ${rd(7.5 * sin(rad(i * 60)))}`).join("L")}Z" fill="${kule(h, f)}" stroke="#8a5a10" stroke-width="1.4" stroke-linejoin="round"/>`).join(""), 0, k);
  const rnapol = (h, x, y, k = 1) => flytt(x, y, enzymform(h, "M-30 4C-36-18-14-32 6-28C28-24 36-8 30 6C26 16 14 18 8 14H-10C-18 20-27 16-30 4Z", "#f0b648") + strek("M-22-6Q-18-20-2-21", "#fff", 3, `opacity=".65"`), 0, k);
  bilde("genregulering", {
    navn: "Gener kan slås av og på (lac-operonet)", b: 390, h: 388, bunn: "lab",
    deler: {
      polymerase: ["RNA-polymerase", [108, 82], [6, 26, "start"], "Enzymet som leser av genene og lager mRNA."],
      repressor: ["repressor", [184, 78], [196, 26, "middle"], "Et protein som sitter på operatoren og stenger veien for RNA-polymerasen."],
      gen: ["genene for å\nbruke laktose", [300, 98], [384, 26, "end"], "Oppskriften på enzymene som bryter ned melkesukker."],
      regulator: ["regulatorgen", [38, 112], [6, 158, "start"], "Genet som gir repressoren."],
      promotor: ["promotor", [122, 114], [132, 158, "middle"], "Stedet der RNA-polymerasen fester seg."],
      operator: ["operator", [184, 114], [202, 158, "middle"], "Bryteren. Sitter repressoren her, er genene slått av."],
      laktose: ["laktose", [140, 226], [180, 206, "start"], "Melkesukker blir gjort om til allolaktose, som fester seg til repressoren, så den slipper taket. Da blir genene slått på."],
      mrna: ["mRNA", [244, 256], [262, 222, "start"], "Når veien er fri, blir genene kopiert til mRNA."],
      enzym: ["enzymer", [298, 354], [252, 372, "middle"], "Ribosomer lager enzymer som bryter ned laktosen. Når den er brukt opp, slås genene av igjen."]
    },
    tegn: (h, o) => {
      const F1 = y => flatdna(h, 4, 386, y, []), seg = y => h.pynt(F1(y)) + h.d("regulator", `<rect x="14" y="${y - 10}" width="54" height="20" rx="4" fill="${lodd(h, "#a9a3c2")}" stroke="#5f5a7a" stroke-width="1.5"/>`) + h.d("promotor", `<rect x="86" y="${y - 10}" width="74" height="20" rx="4" fill="${lodd(h, "#ffd23f")}" stroke="#9a7300" stroke-width="1.5"/>`) + h.d("operator", `<rect x="162" y="${y - 10}" width="44" height="20" rx="4" fill="${lodd(h, "#e8693c")}" stroke="#8a3216" stroke-width="1.5"/>`) + h.d("gen", [[210, 66, "#3f83d8"], [280, 52, "#4f97c8"], [336, 42, "#5fa8b8"]].map(([x, b, f]) => `<rect x="${x}" y="${y - 10}" width="${b}" height="20" rx="4" fill="${lodd(h, f)}" stroke="${h.mork(f, .4)}" stroke-width="1.5"/>`).join(""));
      const lampe = (x, y, paa) => flytt(x, y, `<circle r="14" fill="${paa ? h.rad(["#f2ffe6", "#7fd05a", "#3a9a35"]) : h.rad(["#ffe5e0", "#e2574c", "#a32a20"])}" stroke="#fff" stroke-width="3"/>` + (paa ? strek("M-5.5 0L-1.5 4.5L6-4.5", "#fff", 3.4) : strek("M-4.5-4.5L4.5 4.5M4.5-4.5L-4.5 4.5", "#fff", 3.4)));
      const m = "M262 266C256 246 240 254 232 268C224 282 250 304 276 306H372";
      return h.pynt(`<rect x="0" y="0" width="390" height="176" fill="#e2574c" opacity=".05"/><rect x="0" y="180" width="390" height="208" fill="#5cb04b" opacity=".09"/><path d="M0 178H390" stroke="#a9a6c4" stroke-width="1.6" stroke-dasharray="5 5"/>`) +
        seg(112) + h.d("polymerase", rnapol(h, 118, 92, .92)) + h.d("repressor", repressor(h, 184, 90, false)) + h.pynt(lampe(366, 72, false)) +
        seg(276) + h.d("laktose", laktoseM(h, 44, 214) + laktoseM(h, 22, 238) + laktoseM(h, 92, 206)) + h.d("repressor", repressor(h, 134, 236, true)) + h.d("laktose", flytt(134, 223, `<circle r="13" fill="#fff" opacity="0"/>`)) + h.d("mrna", ror(h, m, K.rna, 5.5) + prikker(m, "#fff", 1.8, 8)) + h.d("polymerase", rnapol(h, 288, 258, .92)) + h.pynt(pil(322, 246, 352, 246, "#8a5d0a", 3.4) + lampe(366, 212, true)) +
        h.d("enzym", [[292, 306], [344, 306]].map(([x, y]) => `<ellipse cx="${x}" cy="${y - 9}" rx="15" ry="11" fill="${kule(h, "#a58fd0")}" stroke="#54407f" stroke-width="1.5"/><ellipse cx="${x}" cy="${y + 6}" rx="12" ry="6" fill="${kule(h, "#9080bd")}" stroke="#54407f" stroke-width="1.5"/>`).join("") + flytt(306, 350, enz(h, "#5fa8b8"), 0, .42) + flytt(356, 350, enz(h, "#5fa8b8"), 0, .42));
    }
  });

  // Nukleosom: DNA rundt åtte histoner, (0, 0) i midten
  const nukleosom = h => figur(h, "nukl", () => { const bak = "M-19-10C-10-18 10-18 19-4M-19 4C-10-4 10-4 19 10", d1 = "M-20-9C-14 3 12 6 20-5", d2 = "M-20 5C-14 17 12 20 20 9"; return strek("M-6-16C-10-24-2-26-6-32M8-16C14-22 8-28 14-32M-8 16C-12 22-6 26-10 31", "#c9822e", 2.2) + strek(bak, h.mork(K.trad1, .3), 5) + `<ellipse rx="17" ry="17.5" fill="${kule(h, "#f3a05a")}" stroke="#8a4d12" stroke-width="1.7"/><path d="M0-17V17M-17 0H17" stroke="#8a4d12" stroke-width="1" opacity=".45"/>` + ror(h, d1, K.trad1, 5) + ror(h, d2, K.trad1, 5); });
  bilde("epigenetikk", {
    navn: "Epigenetikk: pakkingen styrer genene", b: 390, h: 340, bunn: "lab",
    deler: {
      metyl: ["metylgruppe", [116, 60], [88, 24, "middle"], "Et lite merke på DNA-et. Mange slike merker slår som regel genet av."],
      tett: ["tettpakket DNA", [256, 92], [300, 24, "middle"], "Når DNA-et er pakket tett, slipper ikke enzymene til. Genet er av."],
      histon: ["histoner", [58, 236], [6, 176, "start"], "Proteiner som DNA-et er surret rundt, som tråd rundt en snelle."],
      acetyl: ["acetylgruppe", [139, 192], [168, 170, "start"], "Et merke på histonene som løsner pakkingen."],
      apen: ["åpent DNA", [206, 238], [186, 316, "middle"], "Når DNA-et ligger åpent, kan genet leses av."],
      polymerase: ["RNA-polymerase", [300, 226], [384, 170, "end"], "Leser av genet når det er tilgjengelig."],
      mrna: ["mRNA", [326, 286], [384, 330, "end"], "Genet er på, og det blir laget mRNA."]
    },
    tegn: h => {
      const n = nukleosom(h), met = (x, y, v = 0) => flytt(x, y, strek("M0 0V-11", "#7a1d2a", 2.2) + `<circle cy="-15" r="6" fill="${kule(h, "#d6335a")}" stroke="#7a1d2a" stroke-width="1.3"/>`, v), ac = (x, y, v = 0) => flytt(x, y, `<path d="M0-7L6 4H-6Z" fill="${kule(h, "#4fc06a")}" stroke="#1f6e35" stroke-width="1.4" stroke-linejoin="round"/>`, v);
      const tett = [[70, 84], [106, 100], [96, 64], [138, 78], [170, 98], [168, 62], [204, 80], [238, 100], [236, 62], [272, 80], [306, 98], [302, 62]], tr = "M-4 96C20 96 40 92 60 86S90 72 108 84S140 100 160 84S190 66 210 80S246 100 262 84S300 70 318 82S360 96 394 92", ap = "M-4 246H40M76 246H104M140 240C170 238 180 246 204 244S250 240 278 240H394";
      const lampe = (x, y, paa) => flytt(x, y, `<circle r="13" fill="${paa ? h.rad(["#f2ffe6", "#7fd05a", "#3a9a35"]) : h.rad(["#ffe5e0", "#e2574c", "#a32a20"])}" stroke="#fff" stroke-width="3"/>` + (paa ? strek("M-5 0L-1.5 4L5.5-4", "#fff", 3) : strek("M-4-4L4 4M4-4L-4 4", "#fff", 3)));
      return h.pynt(`<rect width="390" height="146" fill="#e2574c" opacity=".05"/><rect y="148" width="390" height="192" fill="#5cb04b" opacity=".09"/><path d="M0 147H390" stroke="#a9a6c4" stroke-width="1.6" stroke-dasharray="5 5"/>` + lampe(24, 58, false) + lampe(24, 316, true)) +
        h.d("tett", ror(h, tr, K.trad1, 5) + tett.map(([x, y], i) => n(x, y, i * 37 % 60 - 30, .98)).join("")) + h.d("metyl", met(118, 78, -10) + met(186, 72, 8) + met(152, 66) + met(222, 74, -6) + met(254, 70, 10) + met(288, 66, -8) + met(334, 82, 6) + met(50, 88, -8)) +
        h.d("apen", ror(h, "M-4 246H400", K.trad1, 5) + strek(Array.from({ length: 13 }, (_, i) => `M${rd(166 + i * 17)} 240v12`).join(""), "#ffd23f", 3) ) + h.d("histon", n(58, 236, 10, 1.05) + n(122, 232, -14, 1.05) + n(368, 238, 6, .95)) + h.d("acetyl", ac(50, 200, 10) + ac(72, 200, -12) + ac(108, 200, 14) + ac(138, 196, -8) + ac(44, 272, 180) + ac(112, 266, 180)) +
        h.d("mrna", ror(h, "M286 258C276 276 290 292 312 288S346 280 372 296", K.rna, 5.5) + prikker("M286 258C276 276 290 292 312 288S346 280 372 296", "#fff", 1.8, 8)) + h.d("polymerase", rnapol(h, 292, 238, 1.05));
    }
  });

  /* ---------- Kromosomer ---------- */
  Object.assign(K, { far: "#4a78c8", mor: "#d6577f" });
  // Ett kromatid langs en bane. b er tykkelsen. Mørke bånd og lys rygg
  const kromatid = (h, d, f, b = 12, band = "4 9 7 12 3 8", start = 0) => strek(d, h.mork(f, .42), b + 2.4) + strek(d, f, b) + `<path d="${d}" fill="none" stroke="${h.mork(f, .34)}" stroke-width="${rd(b - .6)}" stroke-dasharray="${band}" stroke-dashoffset="${start}" opacity=".55"/>` + `<g transform="translate(${rd(-b * .16)} ${rd(-b * .06)})">${strek(d, h.lys(f, .6), b * .22, `opacity=".75"`)}</g>`;
  // Kromosom med to kromatider (X-form) rundt sentromeren i (0, 0). opp og ned er lengden på armene
  const xkrom = (h, f, { opp = 28, ned = 40, b = 11, f2 = f, sp = 1 } = {}) => { const g = b * .52, d = s => `M${rd(s * (g + b * .46 * sp))} ${-opp}C${rd(s * (g + b * .24))} ${rd(-opp * .4)} ${rd(s * g * .9)} -8 ${rd(s * g * .86)} 0C${rd(s * g * .9)} 8 ${rd(s * (g + b * .24))} ${rd(ned * .4)} ${rd(s * (g + b * .5 * sp))} ${ned}`; return kromatid(h, d(-1), f, b) + kromatid(h, d(1), f2, b) + `<ellipse rx="${rd(b * .62)}" ry="${rd(b * .42)}" fill="${kule(h, "#fff0c2")}" stroke="${h.mork(f, .42)}" stroke-width="1.4"/>`; };
  // Dobbelspiral langs en kurve der størrelsen kan øke. p: [[x, y], …], amp og per er funksjoner av andelen 0–1
  const spiral = (h, p, amp, per, tykk) => {
    const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T0 = L[L.length - 1], ved = s => { let i = 1; while (i < p.length - 1 && L[i] < s) i++; const f = (s - L[i - 1]) / (L[i] - L[i - 1]), dx = p[i][0] - p[i - 1][0], dy = p[i][1] - p[i - 1][1], l = Math.hypot(dx, dy); return [p[i - 1][0] + dx * f, p[i - 1][1] + dy * f, -dy / l, dx / l]; };
    let fi = 0, bak = "", foran = "", trinn = "", sist = 0; const st = 1.5, pk = [[], []], fase = [0, 2.45], lagre = (j, f, a) => { const f0 = j ? K.trad2 : K.trad1, d = glatt(pk[j].filter((_, i) => i % 4 === 0 || i === pk[j].length - 1), false), b = tykk(a); if (f) foran += ror(h, d, f0, b, .5); else bak += strek(d, h.mork(f0, .5), b + 2) + strek(d, h.mork(f0, .26), b); };
    const tegnet = [null, null]; let nr = 0;
    for (let s = 0; s <= T0; s += st) { const a = s / T0, [x, y, nx, ny] = ved(s); fi -= st * 2 * PI / per(a); for (const j of [0, 1]) { const q = fi + fase[j], f = sin(q) < 0, pt = [x + nx * amp(a) * cos(q), y + ny * amp(a) * cos(q)]; if (tegnet[j] !== null && tegnet[j] !== f) { pk[j].push(pt); lagre(j, tegnet[j], a); pk[j] = []; } pk[j].push(pt); tegnet[j] = f; } if (s - sist > per(a) / 10 && amp(a) > 5) { sist = s; const u = amp(a) * cos(fi), v = amp(a) * cos(fi + 2.45), m = (u + v) / 2, B = sek(nr++), L2 = (p0, p1, c) => `<path d="M${rd(x + nx * p0)} ${rd(y + ny * p0)}L${rd(x + nx * p1)} ${rd(y + ny * p1)}" stroke="${K[c]}" stroke-width="${rd(per(a) / 24)}"/>`; trinn += L2(u, m, B) + L2(m, v, PAR[B]); } }
    for (const j of [0, 1]) if (pk[j].length > 2) lagre(j, tegnet[j], 1); return { bak, trinn, foran };
  };
  const langs = (f, n = 40) => Array.from({ length: n + 1 }, (_, i) => f(i / n)), bez = (a, b, c, d) => t => { const u = 1 - t; return [0, 1].map(i => u * u * u * a[i] + 3 * u * u * t * b[i] + 3 * u * t * t * c[i] + t * t * t * d[i]); };
  bilde("kromosom", {
    navn: "Fra kromosom til DNA", b: 390, h: 350, bunn: "lab",
    deler: {
      kromatid: ["kromatid", [64, 244], [6, 326, "start"], "Den ene av de to like halvdelene. De finnes bare etter at DNA-et er kopiert, før cellen deler seg."],
      sentromer: ["sentromer", [90, 177], [144, 182, "start"], "Stedet der de to kromatidene henger sammen."],
      telomer: ["telomer", [58, 92], [6, 58, "start"], "Enden på kromosomet. Den virker som plasttuppen på en skolisse og beskytter DNA-et."],
      kromatin: ["kromatin", [174, 84], [168, 24, "middle"], "DNA og proteiner pakket tett sammen."],
      histon: ["histoner", [286, 92], [326, 24, "middle"], "Proteiner som DNA-et er surret rundt. Strukket ut er DNA-et i én celle omtrent 2 meter langt."],
      dna: ["DNA", [330, 206], [282, 180, "end"], "Dobbelspiralen med basene."],
      gen: ["gen", [240, 284], [296, 326, "middle"], "En strekning av DNA-et med oppskriften på for eksempel ett protein. Ett kromosom har hundrevis av gener."]
    },
    tegn: h => {
      const f = "#8a78d0", v1 = "M56 100C70 126 78 152 78 176C78 206 66 242 56 286", v2 = "M118 116C102 134 92 154 92 176C92 206 106 244 118 284", n = nukleosom(h);
      const kveil = langs(t => { const s = t * 7 * 2 * PI, bx = 112 + t * 116, by = 104 - 28 * sin(t * PI * .9) + t * 4, r = 13 - t * 2; return [bx + r * .55 * sin(s), by - r * cos(s)]; }, 90), b = bez([222, 92], [262, 60], [330, 70], [352, 122]), sp = langs(bez([352, 122], [374, 180], [300, 232], [152, 316]), 60);
      const S = spiral(h, sp, a => 5 + 21 * a, a => 24 + 70 * a, a => 3 + 4.5 * a), perler = [.1, .3, .5, .7, .9].map((t, i) => { const [x, y] = b(t); return n(x, y, 10 + i * 24, .82 + i * .03); }).join("");
      return h.pynt(`<ellipse cx="88" cy="306" rx="56" ry="7" fill="#8a86ab" opacity=".25"/>`) + h.d("kromatin", ror(h, glatt(kveil, false), "#a08fdc", 7.5)) + h.d("histon", strek(glatt(langs(b, 12), false), h.mork(K.trad1, .3), 4.6) + strek(glatt(langs(b, 12), false), K.trad1, 2.8) + perler) +
        h.d("gen", `<path d="${glatt(sp.slice(42, 53), false)}" fill="none" stroke="#ffd23f" stroke-width="66" stroke-linecap="round" opacity=".4"/>`) + h.d("dna", S.bak + S.trinn + S.foran) +
        h.d("kromatid", kromatid(h, v2, f, 25, "7 13 11 18 6 12") + kromatid(h, v1, f, 25, "7 13 11 18 6 12", 3)) + h.d("sentromer", `<ellipse cx="85" cy="177" rx="13" ry="10" fill="${kule(h, "#fff0c2")}" stroke="${h.mork(f, .42)}" stroke-width="1.8"/>`) +
        h.d("telomer", [[55, 98, 62, 111], [118, 116, 110, 126], [56, 286, 60, 272], [118, 284, 113, 270]].map(([a, b, c, d]) => strek(`M${a} ${b}L${c} ${d}`, "#e8693c", 24, `opacity=".85"`)).join(""));
    }
  });

  // Kromosomene i mennesket: lengde (millioner basepar) og hvor sentromeren sitter (andel ovenfra)
  const KROM = { 1: [249, .5], 2: [242, .38], 3: [198, .46], 4: [190, .26], 5: [182, .27], 6: [171, .36], 7: [159, .38], 8: [145, .31], 9: [138, .35], 10: [134, .3], 11: [135, .4], 12: [133, .27], 13: [114, .16], 14: [107, .16], 15: [102, .19], 16: [90, .41], 17: [83, .29], 18: [80, .21], 19: [59, .45], 20: [64, .43], 21: [47, .28], 22: [51, .29], X: [156, .39], Y: [57, .22] };
  /* F.bilde("karyotype", { kjonn: "XX" | "XY" | "X" | "XXY", ekstra: 21, mangler: 5 }) viser alle kromosomene. Uten valg: 46, XY */
  bilde("karyotype", {
    navn: "Alle kromosomene i en celle (karyotype)", b: 390, h: 392, bunn: "lab",
    deler: {
      par: ["kromosompar", [44, 70], [6, 20, "start"], "Kromosomene ligger to og to, ett fra mor og ett fra far. Par nummer 1 er lengst."],
      sentromer: ["sentromer", [187, 75], [200, 20, "middle"], "Det smale stedet der spindeltrådene fester seg når cellen deler seg."],
      band: ["bånd", [340, 84], [384, 20, "end"], "Mønsteret kommer fram når kromosomene farges. Slik kan de kjennes igjen."],
      kjonn: ["kjønnskromosomer", [346, 338], [384, 386, "end"], "X og Y. Vanligvis gir XX jente og XY gutt."]
    },
    tegn: (h, o) => {
      const kj = o.kjonn || "XY", r = slump(5), rader = [[1, 2, 3, 4, 5], [6, 7, 8, 9, 10, 11, 12], [13, 14, 15, 16, 17, 18], [19, 20, 21, 22, "kj"]], bunn = [106, 198, 280, 350], bn = {};
      const krom = (n, x, y0, f) => { const [l, s] = KROM[n], H = l * .29, b = 11, c = y0 - H * (1 - s), R = slump(typeof n === "number" ? n * 13 : n.charCodeAt(0)), t = y0 - H, form = `M${rd(x - b / 2)} ${rd(t + 5)}Q${rd(x - b / 2)} ${rd(t)} ${x} ${rd(t)}T${rd(x + b / 2)} ${rd(t + 5)}V${rd(Math.max(t + 5, c - 4))}Q${rd(x + b / 2)} ${rd(c)} ${rd(x + 2.6)} ${rd(c)}Q${rd(x + b / 2)} ${rd(c)} ${rd(x + b / 2)} ${rd(c + 4)}V${rd(y0 - 5)}Q${rd(x + b / 2)} ${rd(y0)} ${x} ${rd(y0)}T${rd(x - b / 2)} ${rd(y0 - 5)}V${rd(c + 4)}Q${rd(x - b / 2)} ${rd(c)} ${rd(x - 2.6)} ${rd(c)}Q${rd(x - b / 2)} ${rd(c)} ${rd(x - b / 2)} ${rd(Math.max(t + 5, c - 4))}Z`; let ban = ""; for (let y = t + 3; y < y0 - 3;) { const q = 2 + R() * 4; if (Math.abs(y - c) > 4) ban += `M${rd(x - b / 2 + .7)} ${rd(y + q / 2)}h${b - 1.4}`; y += q + 2 + R() * 4; }
        return `<path d="${form}" fill="${lodd(h, f, 0)}" stroke="${h.mork(f, .42)}" stroke-width="1.5" stroke-linejoin="round"/><path d="${ban}" stroke="${h.mork(f, .42)}" stroke-width="2.8" opacity=".62"/>`; };
      return rader.map((rad0, i) => { const w = 382 / rad0.length, Y = bunn[i]; return rad0.map((n, j) => { const x = 4 + w * (j + .5), er = n === "kj", l = er ? [...kj] : Array(2 + (o.ekstra === n ? 1 : 0) - (o.mangler === n ? 1 : 0)).fill(n), sp = 17, s = l.map((q, k) => krom(q, x + (k - (l.length - 1) / 2) * sp, Y, k === 1 ? K.far : k === 2 ? "#8a78d0" : K.mor)).join(""), nr = er ? kj.split("").join(" ") : String(n), uthev = o.ekstra === n || o.mangler === n, key = er ? "kjonn" : n === 3 ? "sentromer" : n === 5 ? "band" : "par"; return h.pynt((uthev ? `<rect x="${rd(x - 30)}" y="${Y - 24}" width="60" height="44" rx="10" fill="#ffd23f" opacity=".5"/>` : "") + `<path d="M${rd(x - 17)} ${Y + 3}H${rd(x + 17)}" stroke="#8a86ab" stroke-width="1.4"/>`) + h.d(key, s) + h.pynt(tekst(x, Y + 17, nr, { s: 13, f: "#4b4a78" })); }).join(""); }).join("");
    }
  });

  /* ---------- Celledeling ---------- */
  const lerp = (a, b, k) => a + (b - a) * k, trapp = (p, a, b) => { const k = klem((p - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); };
  // Omrisset av en celle som snører seg av: to sirkler med radius R og avstand d fra midten, med myk hals. Er halsen borte, blir det to celler
  const dele = (cx, cy, R, d, loddrett = false) => {
    const ro = 22, c2 = (R + ro) ** 2 - d * d, u = (x, y) => loddrett ? `${rd(cx + y)} ${rd(cy + x)}` : `${rd(cx + x)} ${rd(cy + y)}`, s1 = loddrett ? 0 : 1, s0 = 1 - s1, sirk = s => `M${u(s * d - R, 0)}A${R} ${R} 0 1 1 ${u(s * d + R, 0)}A${R} ${R} 0 1 1 ${u(s * d - R, 0)}Z`;
    if (d < 1) return sirk(0); if (c2 <= ro * ro + 4) return sirk(-1) + sirk(1); const cy0 = Math.sqrt(c2), k = R / (R + ro), tx = d - d * k, ty = cy0 * k;
    return `M${u(-tx, -ty)}A${ro} ${ro} 0 0 ${s0} ${u(tx, -ty)}A${rd(R)} ${rd(R)} 0 1 ${s1} ${u(tx, ty)}A${ro} ${ro} 0 0 ${s0} ${u(-tx, ty)}A${rd(R)} ${rd(R)} 0 1 ${s1} ${u(-tx, -ty)}Z`;
  };
  // Ett kromatid: sentromeren i (0, 0), armene bøyd til siden. f2 og fra: fargen på tuppen etter overkrysning
  const kt = (h, x, y, v, opp, ned, bend, f, { b = 10, f2, fra = 70, o = 1, lett = false } = {}) => {
    const B = Math.round(bend * 2) / 2, O = Math.round(opp), N = Math.round(ned), s = figur(h, `kt${[O, N, B, f, b, f2, f2 && fra, lett]}`, () => {
      const d = `M${rd(B)} ${-O}Q${rd(B * .1)} ${rd(-O * .45)} 0 0Q${rd(B * .1)} ${rd(N * .45)} ${rd(B)} ${N}`, tupp = f2 ? `<path d="${d}" pathLength="100" fill="none" stroke="${f2}" stroke-width="${b}" stroke-dasharray="0 ${fra} 100"/><path d="${d}" pathLength="100" fill="none" stroke="#fff" stroke-width="${b}" stroke-dasharray="0 ${fra - 1.5} 2 100" opacity=".8"/><circle cx="${rd(B)}" cy="${N}" r="${b / 2}" fill="${f2}"/>` : "";
      return `${strek(d, h.mork(f, .42), b + 2.4)}${strek(d, f, b)}${tupp}${lett ? "" : `<g transform="translate(-1.5 -.6)">${strek(d, h.lys(f, .6), b * .22, `opacity=".7"`)}</g>`}<circle r="${rd(b * .3)}" fill="#fff0c2" stroke="${h.mork(f, .42)}" stroke-width="1"/>`;
    })(x, y, v); return o < .99 ? `<g opacity="${rd(o)}">${s}</g>` : s;
  };
  // Løst garnnoste av kromatin
  const noste = (h, x, y, r, f, fro, o = 1) => { const q = slump(fro), d = glatt(Array.from({ length: 13 }, (_, i) => { const v = i * 2.5 + q() * 1.3, a = r * (.3 + q() * .7); return [x + a * cos(v), y + a * sin(v) * .9]; }), false); return `<g opacity="${rd(o)}">${bane(h, d, [[h.mork(f, .3), 3.6], [h.lys(f, .2), 2]])}</g>`; };
  // De fire kromosomene: [farge, arm opp, arm ned, der de ligger i kjernen (x, y, vinkel), rad i midten]
  const KR4 = [["mor", 18, 26, -24, -14, 28, -32.5], ["far", 18, 26, 20, 16, -38, 24.5], ["mor", 10, 13, 22, -27, 70, -76], ["far", 10, 13, -22, 27, -10, 74]];
  const pol = (h, x, y, o = 1) => `<g opacity="${rd(o)}" transform="translate(${rd(x)} ${rd(y)})">${strek(Array.from({ length: 10 }, (_, i) => `M${rd(5 * cos(i * .628))} ${rd(5 * sin(i * .628))}L${rd(12 * cos(i * .628))} ${rd(12 * sin(i * .628))}`).join(""), "#7a9b52", 1.3)}<rect x="-5" y="-3" width="10" height="6" rx="1.5" fill="${lodd(h, K.sentriol)}" stroke="#4c6630" stroke-width="1"/><rect x="-3" y="-5" width="6" height="10" rx="1.5" fill="${lodd(h, K.sentriol)}" stroke="#4c6630" stroke-width="1"/></g>`;
  const kappe = (h, x, y, r, o = 1) => o <= .02 ? "" : `<g opacity="${rd(o)}"><circle cx="${rd(x)}" cy="${rd(y)}" r="${rd(r)}" fill="${h.rad([["#f7f1fe", 0, .9], ["#dccbf3", 1, .9]], { x: .4, y: .35, r: .7 })}" stroke="#6d50a8" stroke-width="3.2"${o < .98 ? ` stroke-dasharray="${rd(8 + 10 * o)} ${rd(8 - 7 * o)}"` : ""}/></g>`;
  const cellefyll = h => husk(h, "cf", () => h.rad([["#fffaf1", 0], ["#fdeeda", .5], ["#f8d3b2", 1]], { x: .44, y: .4, r: .66 }));

  // Mitosen på et punkt p (0–6). lett: uten småting, til små bilder
  const mitose = (h, p, { lett = false } = {}) => {
    const cx = 195, cy = 150, sn = trapp(p, 4.2, 6), d = 96 * sn, R = lerp(110, 72, trapp(p, 3.6, 6)), px = lerp(6, 88, trapp(p, .7, 2)) + (d ? 14 * sn : 0), py = lerp(-66, 0, trapp(p, .7, 2)), m = trapp(p, 1.4, 3), an = trapp(p, 3.05, 5), lo = 1 - trapp(p, .35, 1), igjen = trapp(p, 5.2, 6), kond = 1 - lo, ut = dele(cx, cy, rd(R), rd(d));
    const pos = KR4.map(([f, a, b, x, y, v, y1]) => ({ f: K[f], a, b, x: lerp(cx + x, cx, m), y: lerp(cy + y, cy + y1, m), v: lerp(v, 0, m) })), sx = lerp(0, d ? Math.max(62, d + 4) : 62, an) * (p > 3.05 ? 1 : 0), klem1 = 1 - .52 * trapp(p, 4.2, 5.6);
    const spo = trapp(p, 1.4, 2.3) * (1 - trapp(p, 4.7, 5.4)), PL = [cx - px, cy + py], PR = [cx + px, cy + py]; let s = "";
    s += (lett ? "" : `<ellipse cx="${cx}" cy="${rd(cy + R + 14)}" rx="${rd(R * .8 + d)}" ry="7" fill="#8a86ab" opacity=".2"/>`) + `<path d="${ut}" fill="${cellefyll(h)}"/>` + (lett ? strek(ut, h.mork(K.membran, .15), 5) : membranstrek(h, ut, K.membran, 7));
    if (!lett) { const mt = mito(h), dd = d * .9; s += mt(cx - 62 - dd * .7, cy - 58 + d * .16, 30, .42) + mt(cx + 58 + dd * .7, cy + 62 - d * .16, 24, .42) + mt(cx + 66 + dd * .6, cy - 54 + d * .14, -40, .38) + mt(cx - 56 - dd * .7, cy + 64 - d * .16, -34, .4); }
    s += kappe(h, cx, cy, 58, 1 - trapp(p, 1.2, 2)) + kappe(h, cx - d - 2, cy, 34, igjen) + kappe(h, cx + d + 2, cy, 34, igjen);
    if (spo > .02) s += `<g opacity="${rd(spo)}">` + strek([-86, -60, 60, 86].map(q => `M${rd(PL[0])} ${rd(PL[1])}Q${cx} ${cy + q * 1.1} ${rd(PR[0])} ${rd(PR[1])}`).join(""), "#a9c08a", 1.5) + strek(pos.map(k => `M${rd(PL[0])} ${rd(PL[1])}L${rd(k.x - 5 - sx)} ${rd(lerp(k.y, cy + (k.y - cy) * klem1, 1))}M${rd(PR[0])} ${rd(PR[1])}L${rd(k.x + 5 + sx)} ${rd(cy + (k.y - cy) * klem1)}`).join(""), "#6f9147", 1.8) + `</g>`;
    if (kond > .02 && igjen < .98) s += pos.map(k => { const y = cy + (k.y - cy) * klem1, boy = an > 0 ? lerp(5, 13, Math.min(1, an * 2)) : 5, o = kond * (1 - igjen), dx = an > 0 ? sx : 0, V = { o, lett, b: lett ? 11 : 10 }; const vs = [[-1, k.x - 4.8 * cos(rad(k.v)), y - 4.8 * sin(rad(k.v))], [1, k.x + 4.8 * cos(rad(k.v)), y + 4.8 * sin(rad(k.v))]]; return vs.map(([g, x, yy]) => kt(h, x + g * dx, yy, k.v, k.a, k.b, an > 0 ? -g * boy : g * 5, k.f, V)).join(""); }).join("");
    if (lo > .02) s += KR4.map(([f, , , x, y], i) => noste(h, cx + x * .9, cy + y * .9, i < 2 ? 24 : 16, K[f], 40 + i, lo)).join("");
    if (igjen > .02) s += [-1, 1].map(g => KR4.map(([f, , , x, y], i) => noste(h, cx + g * (d + 2) + x * .5, cy + y * .55, i < 2 ? 14 : 10, K[f], 50 + i, igjen)).join("")).join("");
    return s + pol(h, PL[0], PL[1], 1) + (p > .4 ? pol(h, PR[0], PR[1], trapp(p, .4, .7)) : "");
  };
  const MFASE = [["interfase", "Cellen vokser og kopierer DNA-et"], ["profase", "Kromosomene pakkes tett og blir synlige"], ["prometafase", "Kjernemembranen løses opp"], ["metafase", "Kromosomene står på rekke midt i cellen"], ["anafase", "Kromatidene trekkes til hver sin side"], ["telofase", "To nye kjerner blir laget"], ["celledeling", "Cellen har delt seg i to like celler"]];
  sim("celledeling", {
    navn: "Vanlig celledeling (mitose)", b: 390, h: 300, bunn: "lab",
    styr: { p: ["Hvor langt delingen er kommet", 0, 6, .1, ""] }, start: { p: 0 }, tid: o => Math.max(.1, (6 - o.p) * 2.4), verdi: o => ({ p: o.p, fase: Math.round(o.p) }),
    les: (o, t) => { const p = Math.min(6, o.p + t / 2.4), i = Math.round(p); return [["Fase", MFASE[i][0]], ["Det som skjer", MFASE[i][1]], ["Kromosomer", i === 4 || i === 5 ? "4 + 4" : i === 6 ? "4 i hver celle" : "4"]]; },
    tegn: (h, o, t) => mitose(h, Math.min(6, o.p + t / 2.4))
  });
  const seks = (h, l, f, w, hh, y0) => l.map(([key, p, k = .5], i) => h.d(key, `<g transform="translate(${rd((i % 3 + .5) * w - 195 * k)} ${rd(y0 + Math.floor(i / 3) * hh - 150 * k)}) scale(${k})">${f(h, p, { lett: true })}</g>`)).join("");
  bilde("mitose", {
    navn: "Fasene i mitosen", b: 390, h: 278, bunn: "lab",
    deler: {
      interfase: ["interfase", [65, 113], [65, 144, "middle"], "Før delingen. Cellen vokser, og alt DNA-et blir kopiert."], profase: ["profase", [195, 113], [195, 144, "middle"], "DNA-et pakkes tett, så kromosomene blir synlige. Hvert har to like kromatider."],
      metafase: ["metafase", [325, 113], [325, 144, "middle"], "Kjernemembranen er borte. Kromosomene står på rekke i midten, festet til spindeltråder."], anafase: ["anafase", [65, 238], [65, 270, "middle"], "Spindeltrådene trekker de to kromatidene til hver sin side."],
      telofase: ["telofase", [172, 222], [195, 270, "middle"], "Det blir laget en ny kjerne på hver side, og cellen snører seg av."], celler: ["to like celler", [299, 220], [325, 270, "middle"], "De to nye cellene har akkurat de samme kromosomene som den første."]
    },
    tegn: h => seks(h, [["interfase", 0], ["profase", 1.05], ["metafase", 3], ["anafase", 4.15, .4], ["telofase", 5.35, .33], ["celler", 6, .33]], mitose, 130, 138, 66) + h.pynt([[131, 66], [261, 66], [131, 204], [261, 204]].map(([x, y]) => pil(x - 6, y, x + 7, y, "#5b5a96", 2.6)).join(""))
  });

  bilde("cellesyklus", {
    navn: "Cellesyklusen", b: 390, h: 340, bunn: "lab",
    deler: {
      g1: ["G1: cellen vokser", [262, 122], [384, 60, "end"], "Cellen vokser og lager proteiner. Den gjør jobben sin i kroppen."],
      s: ["S: DNA kopieres", [196, 268], [196, 334, "middle"], "Alt DNA-et blir kopiert, så det er nok til to celler."],
      g2: ["G2: siste sjekk", [118, 200], [6, 250, "start"], "Cellen vokser mer og ser etter feil i DNA-et."],
      m: ["M: mitose", [177, 90], [120, 24, "end"], "Kjernen og så hele cellen deler seg i to."],
      kontroll: ["kontrollpunkt", [256, 236], [384, 296, "end"], "Proteiner stopper syklusen hvis DNA-et er skadet. Virker ikke kontrollen, kan det bli kreft."],
      g0: ["G0: hvile", [346, 186], [384, 226, "end"], "Mange celler slutter å dele seg, for eksempel de fleste nervecellene."]
    },
    tegn: h => {
      const cx = 195, cy = 172, R = 100, r = 66, p = (v, a) => [cx + a * cos(rad(v)), cy + a * sin(rad(v))], q = (v, a) => p(v, a).map(rd).join(" "), bit = (a, b, f) => { const m = b - 7, st = b - a > 180 ? 1 : 0; return `<path d="M${q(a, R)}A${R} ${R} 0 ${st} 1 ${q(m, R)}L${q(b, (R + r) / 2)}L${q(m, r)}A${r} ${r} 0 ${st} 0 ${q(a, r)}L${q(a + 7, (R + r) / 2)}Z" fill="${h.lin([h.lys(f, .35), f, h.mork(f, .16)], 60)}" stroke="${h.mork(f, .36)}" stroke-width="1.8" stroke-linejoin="round"/>`; }, bok = (v, t, s = 18) => { const [x, y] = p(v, 83); return tekst(x, y + 6, t, { s, f: "#fff", halo: "" }); };
      const stopp = (v) => { const [x, y] = p(v, 83); return flytt(x, y, `<path d="M-6-13H6L13-6V6L6 13H-6L-13 6V-6Z" fill="${kule(h, "#e2574c")}" stroke="#fff" stroke-width="2.6"/>` + strek("M-5 0L-1.5 4L5.5-4", "#fff", 3)); };
      const cel = (x, y, k, d) => flytt(x, y, `<path d="${dele(0, 0, 22, d)}" fill="${cellefyll(h)}" stroke="${h.mork(K.membran, .15)}" stroke-width="2"/>` + (d ? flytt(-d, 0, kjerneliten(h, 8)) + flytt(d, 0, kjerneliten(h, 8)) : flytt(0, 0, kjerneliten(h, 10))), 0, k);
      return h.pynt(`<circle cx="${cx}" cy="${cy}" r="60" fill="#fff" opacity=".6"/>` + cel(cx - 2, cy, 1.1, 23)) + h.d("g1", bit(-62, 62, "#4a9bd0") + bok(-14, "G1")) + h.d("s", bit(62, 150, "#8f6fc9") + bok(104, "S")) + h.d("g2", bit(150, 238, "#3aa38f") + bok(188, "G2")) + h.d("m", bit(238, 298, "#e8693c") + bok(268, "M")) +
        h.d("g0", strek(`M${q(-10, 107)}Q312 160 322 166`, "#7e879e", 3, `stroke-dasharray="4 6"`) + cel(346, 172, .95, 0)) + h.d("kontroll", stopp(46) + stopp(222) + stopp(290));
    }
  });

  // Meiosen på et punkt p (0–7). bytt: overkrysning, snu: det korte paret legger seg motsatt vei
  const meiose = (h, p, { lett = false, bytt = true, snu = false } = {}) => {
    const cx = 195, cy = 150, s1 = trapp(p, 3.1, 4.4), d = 98 * s1, R = lerp(110, 72, trapp(p, 2.7, 4.4)), s2 = trapp(p, 5.9, 7), e = 70 * s2, R2 = lerp(72, 50, trapp(p, 5.3, 7)); let s = "";
    const lo = 1 - trapp(p, .25, .9), kond = 1 - lo, par = trapp(p, .7, 1.3), m1 = trapp(p, 1.5, 2.2), a1 = trapp(p, 2.25, 3.9), m2 = trapp(p, 4.2, 5), a2 = trapp(p, 5.15, 6.7), kr = bytt && p > 1.45, igjen = trapp(p, 6.5, 7);
    const omr = p < 4.45 ? [dele(cx, cy, rd(R), rd(d))] : [-1, 1].map(g => dele(cx + g * 98, cy, rd(R2), rd(e), true));
    s += (lett ? "" : (p < 4.45 ? `<ellipse cx="${cx}" cy="${rd(cy + R + 12)}" rx="${rd(R * .8 + d)}" ry="6" fill="#8a86ab" opacity=".2"/>` : [-1, 1].map(g => `<ellipse cx="${cx + g * 98}" cy="${rd(cy + R2 + e + 11)}" rx="${rd(R2 * .8)}" ry="5" fill="#8a86ab" opacity=".2"/>`).join(""))) + omr.map(o => `<path d="${o}" fill="${cellefyll(h)}"/>` + (lett ? strek(o, h.mork(K.membran, .15), 5) : membranstrek(h, o, K.membran, 6.5))).join("");
    s += kappe(h, cx, cy, 60, 1 - trapp(p, 1.2, 1.8)); if (igjen > .02) s += [-1, 1].map(g => [-1, 1].map(k => kappe(h, cx + g * 98, cy + k * (e + 2), 29, igjen)).join("")).join("");
    // spindel I og II
    const sp1 = trapp(p, 1.4, 2) * (1 - trapp(p, 3.5, 4.1)), sp2 = trapp(p, 4.4, 4.9) * (1 - trapp(p, 6.2, 6.7)), Pol = 92 + d * .3;
    const kl = [[0, 1, 19, 28, -34], [2, 3, 11, 14, 42]], sted = []; // to par
    kl.forEach(([i, j, a, b, y1], n) => [0, 1].forEach(q => { const [f, , , x0, y0, v0] = KR4[q ? j : i], vend = n && snu ? 1 - q : q, g = vend ? 1 : -1, X0 = lerp(cx + x0, cx + (n ? 24 : -20) + g * 9, par), Y0 = lerp(cy + y0, cy + (n ? 22 : -6), par), V0 = lerp(v0, 0, par); let x = lerp(X0, cx + g * 11.5, m1), y = lerp(Y0, cy + y1, m1); const v = lerp(V0, 0, m1); x += g * (d ? Math.max(58 * a1, (d - 11.5) * a1) : 58 * a1); y = lerp(y, cy + (n ? 27 : -22), trapp(p, 3.3, 4.2)); const x2 = cx + g * 98 + (n ? 28 : -20), xm = lerp(x, x2, m2), ym = lerp(y, cy, m2), vm = lerp(v, 90, m2); sted.push({ f: K[f], f2: K[q ? "mor" : "far"], a, b, x: xm, y: ym, v: vm, g, q, ytre: g, n }); }));
    if (sp1 > .02) s += `<g opacity="${rd(sp1)}">` + strek([-84, 84].map(q => `M${rd(cx - Pol)} ${cy}Q${cx} ${cy + q} ${rd(cx + Pol)} ${cy}`).join(""), "#a9c08a", 1.5) + strek(sted.map(k => `M${rd(cx + k.g * Pol)} ${cy}L${rd(k.x + k.g * 6)} ${rd(k.y)}`).join(""), "#6f9147", 1.8) + pol(h, cx - Pol, cy) + pol(h, cx + Pol, cy) + `</g>`;
    if (sp2 > .02) s += [-1, 1].map(g => { const X = cx + g * 98, Y = 60 + e * .5; return `<g opacity="${rd(sp2)}">` + strek([-46, 46].map(q => `M${X} ${cy - Y}Q${X + q} ${cy} ${X} ${cy + Y}`).join(""), "#a9c08a", 1.4) + strek(sted.filter(k => k.g === g).map(k => `M${X} ${rd(cy - Y)}L${rd(k.x)} ${rd(cy - 5 - 48 * a2)}M${X} ${rd(cy + Y)}L${rd(k.x)} ${rd(cy + 5 + 48 * a2)}`).join(""), "#6f9147", 1.7) + pol(h, X, cy - Y) + pol(h, X, cy + Y) + `</g>`; }).join("");
    if (kond > .02) s += sted.map(k => [-1, 1].map(w => { const w0 = rad(k.v), l = 4.6, dy = a2 ? w * Math.max(46 * a2, e - 4.6) * a2 + igjen * (k.n ? 9 : -7) : 0, ix = igjen * (k.n ? -20 : 14), indre = w === -k.g, ny = kr && indre, kort = 1 - .3 * s2; return kt(h, k.x + ix + w * l * cos(w0), k.y + w * l * sin(w0) + dy, k.v, k.a * kort, k.b * kort, a2 > 0 ? -w * lerp(-5, 8, Math.min(1, a2 * 2.5)) : a1 > 0 && p < 4.3 ? -k.g * 7 + w * 3 : w * 4, k.f, { b: 9, lett, o: kond, f2: ny ? k.f2 : undefined, fra: k.n ? 74 : 68 }); }).join("")).join("");
    if (lo > .02) s += KR4.map(([f, , , x, y], i) => noste(h, cx + x * .9, cy + y * .9, i < 2 ? 24 : 16, K[f], 40 + i, lo)).join("");
    return s;
  };
  const MEI = [["interfase", "DNA-et blir kopiert", 1, "4"], ["profase I", "Like kromosomer fra mor og far legger seg sammen og bytter biter", 1, "4"], ["metafase I", "Parene står på rekke i midten", 1, "4"], ["anafase I", "Hele kromosomer trekkes til hver sin side", 1, "4"], ["telofase I", "To celler med halvparten av kromosomene", 2, "2"], ["metafase II", "Kromosomene står på rekke i begge cellene", 2, "2"], ["anafase II", "Kromatidene trekkes fra hverandre", 2, "2"], ["kjønnsceller", "Fire ulike celler med halvt kromosomtall", 4, "2"]];
  sim("meiose", {
    navn: "Reduksjonsdeling (meiose)", b: 390, h: 300, bunn: "lab",
    styr: { p: ["Hvor langt delingen er kommet", 0, 7, .1, ""], vei: ["Slik legger parene seg", { a: "samme vei", b: "motsatt vei" }] }, start: { p: 0, vei: "a" }, tid: o => Math.max(.1, (7 - o.p) * 2.4), verdi: o => ({ p: o.p, fase: Math.round(o.p) }),
    les: (o, t) => { const i = Math.round(Math.min(7, o.p + t / 2.4)); return [["Fase", MEI[i][0]], ["Det som skjer", MEI[i][1]], ["Celler", MEI[i][2]], ["Kromosomer i hver celle", MEI[i][3]]]; },
    tegn: (h, o, t) => meiose(h, Math.min(7, o.p + t / 2.4), { snu: o.vei === "b" })
  });
  bilde("meiosefaser", {
    navn: "Fasene i meiosen", b: 390, h: 278, bunn: "lab",
    deler: {
      start: ["før delingen", [65, 113], [65, 144, "middle"], "Cellen har ett sett kromosomer fra mor og ett fra far. DNA-et er kopiert."], bytte: ["overkrysning", [195, 113], [195, 144, "middle"], "Like kromosomer fra mor og far ligger tett sammen og bytter biter."],
      rekke: ["parene på rekke", [325, 113], [325, 144, "middle"], "Det er tilfeldig hvilken side mors og fars kromosom havner på."], forste: ["første deling", [40, 220], [65, 270, "middle"], "Hele kromosomer går til hver sin celle. Kromosomtallet blir halvert."],
      andre: ["andre deling", [169, 218], [195, 270, "middle"], "Nå skilles de to kromatidene, akkurat som i mitosen."], fire: ["fire kjønnsceller", [299, 232], [325, 270, "middle"], "Fire celler som alle er ulike, med halvt kromosomtall."]
    },
    tegn: h => seks(h, [["start", 0], ["bytte", 1.48], ["rekke", 2.2], ["forste", 4.1, .33], ["andre", 5.9, .33], ["fire", 7, .33]], meiose, 130, 138, 66) + h.pynt([[131, 66], [261, 66], [131, 204], [261, 204]].map(([x, y]) => pil(x - 6, y, x + 7, y, "#5b5a96", 2.6)).join(""))
  });

  bilde("overkrysning", {
    navn: "Overkrysning", b: 390, h: 300, bunn: "lab",
    deler: {
      mor: ["kromosom fra mor", [32, 122], [6, 22, "start"], "Har de samme genene som kromosomet fra far, men kan ha andre utgaver av dem."],
      far: ["kromosom fra far", [101, 176], [6, 288, "start"], "Det tilsvarende kromosomet, som mannen arvet fra faren sin. Det har de samme genene, men kan ha andre utgaver av dem."],
      kryss: ["her bytter\nde plass", [193, 200], [193, 272, "middle"], "Kromatidene ligger tett, brekker på samme sted og blir limt sammen på kryss."],
      allel: ["allel", [356, 92], [384, 22, "end"], "En utgave av et gen. A og a er to alleler av det samme genet.", [372, 74]],
      ny: ["nye blandinger", [305, 192], [384, 288, "end"], "To av de fire kromatidene er nå en blanding av mor og far. Derfor blir søsken ulike.", [320, 186]]
    },
    tegn: h => {
      const m = K.mor, f = K.far, B = 17, sis = (x, f1, V = {}) => kt(h, x - 9, 142, 0, 72, 84, -5, f1, { b: B, ...(V.v || {}) }) + kt(h, x + 9, 142, 0, 72, 84, 5, f1, { b: B, ...(V.h || {}) }), bok = (x, y, t) => `<circle cx="${x}" cy="${y}" r="9.5" fill="#fff" stroke="#1d1a2f" stroke-width="1.3"/>` + tekst(x, y + 5, t, { s: 14 }), p = "#5b5a96";
      return h.pynt(pil(130, 142, 150, 142, p, 3.6) + pil(244, 142, 264, 142, p, 3.6)) +
        h.d("mor", sis(42, m)) + h.d("far", sis(92, f)) + h.pynt([[33, "A"], [51, "A"], [83, "a"], [101, "a"]].map(([x, t]) => bok(x, 96, t)).join("") + [[34, "B"], [50, "B"], [84, "b"], [100, "b"]].map(([x, t]) => bok(x, 204, t)).join("")) +
        h.pynt(kt(h, 160, 142, 0, 72, 84, -5, m, { b: B }) + kt(h, 228, 142, 0, 72, 84, 5, f, { b: B })) + h.d("kryss", (() => { const a = "M182 70Q179 120 180 150C181 176 206 184 206 212V226", b = "M206 70Q209 120 208 150C207 176 182 184 182 212V226", en = (d, f1) => strek(d, h.mork(f1, .42), B + 2.4) + strek(d, f1, B) + `<g transform="translate(-2.5 -1)">${strek(d, h.lys(f1, .6), 3.8, `opacity=".7"`)}</g>`; return en(a, m) + en(b, f) + `<circle cx="180" cy="142" r="5" fill="#fff0c2" stroke="${h.mork(m, .4)}"/><circle cx="208" cy="142" r="5" fill="#fff0c2" stroke="${h.mork(f, .4)}"/><circle class="${h.anim ? "b-blink" : ""}" cx="194" cy="182" r="24" fill="none" stroke="#ffd23f" stroke-width="4"/>`; })()) +
        h.d("ny", sis(294, m, { h: { f2: f, fra: 66 } }) + sis(346, f, { v: { f2: m, fra: 66 } })) + h.pynt([[285, "A"], [303, "A"], [337, "a"]].map(([x, t]) => bok(x, 96, t)).join("") + [[286, "B"], [302, "b"], [338, "B"], [354, "b"]].map(([x, t]) => bok(x, 210, t)).join("")) + h.d("allel", bok(355, 96, "a"));
    }
  });

  /* ---------- Arv ---------- */
  const sup = t => String(t).replace(/^([XI])([A-Za-z])$/, "$1|$2");
  // Skriver en genotype. Tegn etter X og I blir hevet: X^H, I^A
  const geno = (x, y, l, s = 18, f = "#1d1a2f") => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${f}">${l.map(t => { const [a, b] = sup(t).split("|"); return escT(a) + (b ? `<tspan font-size="${rd(Math.max(13, s * .68))}" dy="${rd(-s * .36)}">${escT(b)}</tspan><tspan dy="${rd(s * .36)}" font-size="${s}">\u200b</tspan>` : ""); }).join("")}</text>`;
  const alleler = g => { g = String(g); if (/^[XY]/.test(g)) return [g.match(/X(?![XY])[A-Za-z]|X|Y/g)]; if (/^(I[AB]|i){2}$/.test(g)) return [g.match(/I[AB]|i/g)]; return g.match(/[A-Za-z]{2}/g).map(p => [...p]); };
  const vekt = a => a === "Y" ? 9 : a === "i" ? 5 : /^X/.test(a) ? (a.length > 1 && a[1] === a[1].toLowerCase() ? 2 : 1) : /^I/.test(a) ? (a[1] === "A" ? 1 : 2) : a === a.toUpperCase() ? 1 : 2;
  const gameter = l => l.reduce((ut, p) => ut.flatMap(u => p.map(a => [...u, a])), [[]]);
  const barnAv = (a, b) => a.flatMap((x, i) => [x, b[i]].sort((p, q) => vekt(p) - vekt(q)));
  // Egenskapen som vises: stor bokstav hvis minst én er dominant. X^h Y gir «h», I^A i gir «A»
  const synes = l => { let s = ""; for (let i = 0; i < l.length; i += 2) { const p = [l[i], l[i + 1]]; if (/^[XY]/.test(p[0])) { const b = p.map(a => a[1]).filter(Boolean); s += b.find(a => a === a.toUpperCase()) || b[0] || ""; } else if (/^[Ii]/.test(p[0]) && p.some(a => /^I/.test(a)) || p[0] === "i") s += p.map(a => a[1]).filter(Boolean).filter((a, j, m) => m.indexOf(a) === j).join("") || "0"; else s += p.find(a => a === a.toUpperCase()) || p[0]; } return s; };
  const ertBlomst = (h, f) => figur(h, "eb" + f, () => { const m = h.mork(f, f === "#ffffff" ? .28 : .4), l = kule(h, f); return `<path d="M0 6C-9 6-20 0-21-10C-22-20-12-25-4-21C-2-20-1-19 0-17C1-19 2-20 4-21C12-25 22-20 21-10C20 0 9 6 0 6Z" fill="${l}" stroke="${m}" stroke-width="1.5" stroke-linejoin="round"/>` + strek("M0-15V-6M-6-14Q-8-7-5-3M6-14Q8-7 5-3", m, .9, `opacity=".5"`) + `<path d="M0 8C-10 8-13 0-9-5C-6-9-1-6 0-2C1-6 6-9 9-5C13 0 10 8 0 8Z" fill="${kule(h, h.bland ? h.bland(f, f === "#ffffff" ? "#e8e4f5" : h.mork(f, .25), .55) : f)}" stroke="${m}" stroke-width="1.4" stroke-linejoin="round"/><path d="M-6 7Q-7 13 0 14Q7 13 6 7Q0 11-6 7Z" fill="${kule(h, "#6db33f")}" stroke="#3c6b1e" stroke-width="1.3" stroke-linejoin="round"/>`; });
  const ert = (h, f, rynket) => figur(h, "er" + f + rynket, () => rynket ? `<path d="M-13-4C-15-12-6-16-2-12C4-17 13-13 12-6C17-2 15 7 9 8C7 15-2 15-4 11C-11 14-17 7-13 3C-16 1-16-2-13-4Z" fill="${kule(h, f)}" stroke="${h.mork(f, .4)}" stroke-width="1.5" stroke-linejoin="round"/>` + strek("M-7-5Q-3-8 1-5M3 1Q7-1 9 2M-6 4Q-3 2 0 6", h.mork(f, .3), 1.4) : perle(h, 0, 0, 14, f, 1.5) + `<ellipse cx="-5" cy="-6" rx="4" ry="2.6" fill="#fff" opacity=".7" transform="rotate(-30 -5 -6)"/>`);
  const oye = (h, f) => figur(h, "oy" + f, () => `<path d="M-19 0Q0-17 19 0Q0 15-19 0Z" fill="#fff" stroke="#5b4636" stroke-width="1.6" stroke-linejoin="round"/><circle r="8.5" fill="${kule(h, f)}" stroke="${h.mork(f, .4)}" stroke-width="1.2"/><circle r="4" fill="#15131f"/><circle cx="-3" cy="-3" r="2" fill="#fff"/>`);
  // "blomst:#b06bd0", "ert:#e8c33a", "rynket:#6db33f", "oye:#7a4a22" eller bare en farge
  const egenskap = (h, v, x, y, k) => { const [n, f] = String(v).includes(":") ? v.split(":") : ["", v]; return n === "blomst" ? ertBlomst(h, f)(x, y + 4 * k, 0, k) : n === "ert" || n === "rynket" ? ert(h, f, n === "rynket")(x, y, 0, k) : n === "oye" ? oye(h, f)(x, y, 0, k) : ""; };
  const FT = ["#cfe0fb", "#ffe9ad", "#d2f0d8", "#f9d3df", "#e4d8f7", "#dfe3ec"];
  // Hvit skrift på mørke ruter
  const morkFarge = f => { const m = /^#([0-9a-f]{6})$/i.exec(f); return !!m && [0, 2, 4].map(i => parseInt(m[1].slice(i, i + 2), 16)).reduce((s, v, i) => s + v * [.299, .587, .114][i], 0) < 130; };
  F.krysning = (mor, far, o = {}) => {
    const h = bildeHjelp(5), M = gameter(alleler(mor)), P = gameter(alleler(far)), en = l => l.length === 2 && String(l[0]) === String(l[1]) && o.kort ? [l[0]] : l, G1 = en(M), G2 = en(P), stor = G1.length > 2 || G2.length > 2, vis = o.vis || {}, har = Object.values(vis).some(v => String(v).includes(":")), c = stor ? 72 : 88, hh = har ? (stor ? 66 : 84) : stor ? 46 : 62, x0 = 78, y0 = 62, W = x0 + G2.length * c + 8, H = y0 + G1.length * hh + 8, fen = []; let s = "";
    const sk = i => o.skjul === true || Array.isArray(o.skjul) && o.skjul.includes(i), fs = stor ? (M[0].length > 1 ? 15 : 16) : 20, celle = (l, x, y, f, q) => `<rect x="${x + 3}" y="${y + 3}" width="${c - 6}" height="${hh - 6}" rx="10" fill="${f}" stroke="${q ? "#c98a00" : "#8a86ab"}" stroke-width="${q ? 3 : 1.4}"/>` + l;
    G2.forEach((g, j) => { const x = x0 + (j + .5) * c; s += `<ellipse cx="${x}" cy="38" rx="${stor ? 26 : 25}" ry="18" fill="${kule(h, "#a9cdf5")}" stroke="#2f5fa3" stroke-width="1.6"/>` + (o.skjulF ? tekst(x, 45, "?", { s: 20 }) : geno(x, 44, g, stor ? 17 : 19)); });
    G1.forEach((g, i) => { const y = y0 + (i + .5) * hh; s += `<ellipse cx="46" cy="${y}" rx="${stor ? 26 : 25}" ry="18" fill="${kule(h, "#f7bccd")}" stroke="#a83a60" stroke-width="1.6"/>` + (o.skjulM ? tekst(46, y + 7, "?", { s: 20 }) : geno(46, y + 6, g, stor ? 17 : 19)); });
    G1.forEach((a, i) => G2.forEach((b, j) => { const n = i * G2.length + j, l = barnAv(a, b), t = l.join(""), e = synes(l), v = vis[t] || vis[e], x = x0 + j * c, y = y0 + i * hh, q = (o.merk || []).includes(n) || (o.merk || []).includes(t); if (!fen.includes(e)) fen.push(e); const f = v && !String(v).includes(":") ? v : v ? "#ffffff" : FT[fen.indexOf(e) % FT.length]; s += sk(n) ? `<rect x="${x + 3}" y="${y + 3}" width="${c - 6}" height="${hh - 6}" rx="10" fill="#fff" stroke="#55536b" stroke-width="1.8" stroke-dasharray="6 5"/>` + tekst(x + c / 2, y + hh / 2 + 8, "?", { s: 23 }) : celle((har && v ? egenskap(h, v, x + c / 2, y + hh * .33, stor ? .92 : 1.25) : "") + geno(x + c / 2, har && v ? y + hh - 12 : y + hh / 2 + fs * .36, l, fs, morkFarge(f) ? "#ffffff" : undefined), x, y, f, q); }));
    s += tekst(x0 + G2.length * c / 2, 14, o.far || "far", { s: 14, f: "var(--ink)" }) + `<g transform="translate(12 ${y0 + G1.length * hh / 2}) rotate(-90)">${tekst(0, 0, o.mor || "mor", { s: 14, f: "var(--ink)" })}</g>`;
    return `<svg viewBox="0 0 ${W} ${H}" class="fig" style="max-width:${Math.min(460, rd(W * 1.15))}px" role="img" aria-label="${escT(o.alt || `Krysningsskjema: ${mor} og ${far}`)}"><defs>${h.defs.join("")}</defs>${s}</svg>`;
  };

  // Ansikt, omtrent 60 bredt, (0, 0) midt i ansiktet. stil: kort, lang, krull, knute, skallet, flette
  const ansikt = (h, { hud = "#e9b48c", har = "#5a3a22", stil = "kort", briller = false, genser = "#4a8fd0", alder = 0 } = {}) => {
    const hm = h.mork(har, .35), sk = h.mork(hud, .32), H = kule(h, har), bak = { lang: `<path d="M-24-6C-26-30-12-34 0-34S26-30 24-6C25 8 29 20 24 28H-24C-29 20-25 8-24-6Z" fill="${H}" stroke="${hm}" stroke-width="1.4"/>`, krull: glatt(ring(0, -8, 27, 25, 16, (v, i) => i % 2 ? 1.06 : .94)).replace(/^/, "") && `<path d="${glatt(ring(0, -7, 27, 26, 18, (v, i) => i % 2 ? 1.07 : .93))}" fill="${H}" stroke="${hm}" stroke-width="1.4"/>`, knute: `<circle cx="0" cy="-33" r="9" fill="${H}" stroke="${hm}" stroke-width="1.4"/>`, flette: `<path d="M-18 8C-26 14-26 24-22 34M18 8C26 14 26 24 22 34" fill="none" stroke="${hm}" stroke-width="9" stroke-linecap="round"/><path d="M-18 8C-26 14-26 24-22 34M18 8C26 14 26 24 22 34" fill="none" stroke="${har}" stroke-width="6.5" stroke-linecap="round" stroke-dasharray="5 3.5"/>` }[stil] || "";
    const lugg = { skallet: strek("M-19-9Q-21-2-19 3M19-9Q21-2 19 3", har, 5), kort: `<path d="M-21-3C-24-26-12-31 1-30C14-30 24-24 21-3C19-10 17-14 13-17C4-13-8-13-14-17C-18-13-20-9-21-3Z" fill="${H}" stroke="${hm}" stroke-width="1.3" stroke-linejoin="round"/>`, krull: `<path d="M-20-6C-22-20-14-27-6-24C-2-29 6-28 9-24C17-26 22-16 20-6C17-13 13-15 9-14C4-10-3-10-7-14C-12-15-17-13-20-6Z" fill="${H}" stroke="${hm}" stroke-width="1.3" stroke-linejoin="round"/>` }[stil] || `<path d="M-21-2C-23-24-12-30 0-30S23-24 21-2C18-12 12-18 4-21C-2-14-14-12-21-2Z" fill="${H}" stroke="${hm}" stroke-width="1.3" stroke-linejoin="round"/>`;
    return bak + `<path d="M-27 40C-26 28-16 25-8 24H8C16 25 26 28 27 40Z" fill="${lodd(h, genser)}" stroke="${h.mork(genser, .34)}" stroke-width="1.4"/><path d="M-7 14V24Q0 31 7 24V14Z" fill="${h.mork(hud, .14)}"/><ellipse cx="-20" cy="0" rx="4" ry="5.5" fill="${hud}" stroke="${sk}" stroke-width="1.2"/><ellipse cx="20" cy="0" rx="4" ry="5.5" fill="${hud}" stroke="${sk}" stroke-width="1.2"/><path d="M-20-4C-20-20-12-25 0-25S20-20 20-4C20 11 11 21 0 21S-20 11-20-4Z" fill="${kule(h, hud)}" stroke="${sk}" stroke-width="1.3"/><ellipse cx="-11.5" cy="7" rx="4" ry="2.6" fill="#e2574c" opacity=".22"/><ellipse cx="11.5" cy="7" rx="4" ry="2.6" fill="#e2574c" opacity=".22"/><circle cx="-7.5" cy="-1" r="2.5" fill="#2a2233"/><circle cx="7.5" cy="-1" r="2.5" fill="#2a2233"/><circle cx="-8.3" cy="-2" r=".8" fill="#fff"/><circle cx="6.7" cy="-2" r=".8" fill="#fff"/>` + strek("M-11-7.5Q-7.5-9.5-4.5-7.5M4.5-7.5Q7.5-9.5 11-7.5", hm, 1.7) + strek("M-1 5Q1 6.5 2 4.5", sk, 1.5) + strek("M-6.5 11Q0 16.5 6.5 11", "#9c3b34", 1.9) + (alder ? strek("M-15 4Q-13 6-14 8M15 4Q13 6 14 8M-8-14H8", sk, 1, `opacity=".7"`) : "") + lugg + (briller ? `<g fill="#fff" fill-opacity=".25" stroke="#2f3350" stroke-width="1.7"><circle cx="-7.7" cy="-.5" r="6.2"/><circle cx="7.7" cy="-.5" r="6.2"/><path d="M-1.5-1Q0-2 1.5-1M-14-1L-19-2M14-1L19-2" fill="none"/></g>` : "");
  };

  /* Slektstavle. Fire tegn i samme rekkefølge: m mann, k kvinne, u ukjent; * har egenskapen; + bærer; ! død; ? spørsmålstegn. Tekst etter kolon står under:
     F.slektstavle({ par: ["m", "k*"], barn: ["k+", "m*:aa", { par: ["k", "m"], barn: ["u?"] }] }, { nummer: true, merk: ["II-2"] })
     I et barn med «par» er det første tegnet barnet selv og det andre partneren. */
  F.slektstavle = (tre, o = {}) => {
    const h = bildeHjelp(6), S = 32, PAR0 = 64, GEN = o.tekst === false ? 84 : 98, folk = [], L = []; let dyp = 0;
    const les1 = n => typeof n === "string" ? { par: [n], barn: [] } : { par: n.par, barn: n.barn || [] }, bred = n => { const q = les1(n), p = (q.par.length - 1) * PAR0 + S + 18, b = q.barn.reduce((s, x) => s + bred(x), 0); return Math.max(p, b); };
    const legg = (n, x, g) => { const q = les1(n), w = bred(n); dyp = Math.max(dyp, g); let xs = [], bx = x + (w - q.barn.reduce((s, b) => s + bred(b), 0)) / 2; const y = 34 + g * GEN, by = y + GEN; for (const b of q.barn) { xs.push(legg(b, bx, g + 1)); bx += bred(b); } const midt = xs.length ? (xs[0] + xs[xs.length - 1]) / 2 : x + w / 2, m = Math.min(Math.max(midt, x + ((q.par.length - 1) * PAR0 + S + 18) / 2), x + w - ((q.par.length - 1) * PAR0 + S + 18) / 2), x1 = q.par.length > 1 ? m - PAR0 / 2 : m; folk.push({ t: q.par[0], x: x1, y, g }); if (q.par.length > 1) { folk.push({ t: q.par[1], x: x1 + PAR0, y, g }); L.push(`M${rd(x1)} ${y}H${rd(x1 + PAR0)}`); } if (xs.length) { const sy = by - 30; L.push(`M${rd(m)} ${y}V${sy}M${rd(Math.min(m, ...xs))} ${sy}H${rd(Math.max(m, ...xs))}` + xs.map(v => `M${rd(v)} ${sy}V${by - S / 2}`).join("")); } return x1; };
    const W0 = bred(tre), ven = o.nummer === false ? 6 : 36; legg(tre, ven, 0); const R = ["I", "II", "III", "IV", "V", "VI"], nr = {}; folk.sort((a, b) => a.g - b.g || a.x - b.x); const F1 = o.farge || "#e2574c", W = W0 + ven + 8, H = 34 + dyp * GEN + 46;
    let s = strek(L.join(""), "var(--ink)", 2.2) + (o.nummer === false ? "" : Array.from({ length: dyp + 1 }, (_, i) => tekst(16, 39 + i * GEN, R[i], { s: 15, f: "var(--ink)" })).join(""));
    folk.forEach(p => { const [kode, ...etter] = p.t.split(":"), k = kode[0], syk = kode.includes("*"), b = kode.includes("+"), q = kode.includes("?"), r = S / 2, form = f => k === "m" ? `<rect x="${-r}" y="${-r}" width="${S}" height="${S}" rx="3" ${f}/>` : k === "k" ? `<circle r="${r}" ${f}/>` : `<path d="M0 ${-r - 2}L${r + 2} 0L0 ${r + 2}L${-r - 2} 0Z" ${f} stroke-linejoin="round"/>`; nr[p.g] = (nr[p.g] || 0) + 1; const id = `${R[p.g]}-${nr[p.g]}`, m = (o.merk || []).includes(id); s += flytt(p.x, p.y, (m ? `<circle r="25" fill="#ffd23f" opacity=".65"/>` : "") + form(`fill="${syk ? lodd(h, F1) : "#fff"}" stroke="${syk ? h.mork(F1, .45) : "#33304a"}" stroke-width="2.2"`) + (b && !syk ? `<circle r="5" fill="${F1}" stroke="${h.mork(F1, .4)}" stroke-width="1"/>` : "") + (q ? tekst(0, 6, "?", { s: 18, f: syk ? "#fff" : "#1d1a2f" }) : "") + (kode.includes("!") ? strek("M-23 23L23-23", "var(--ink)", 2) : "")); const t = etter.join(":"); if (t || o.nummer !== false) s += t ? geno(p.x, p.y + 32, /^[XY]|^I[AB]|^ii$/.test(t) ? alleler(t)[0] : [t], 15, "var(--ink)") : tekst(p.x, p.y + 31, String(nr[p.g]), { s: 13, f: "var(--ink)", v: 600 }); });
    return `<svg viewBox="0 0 ${rd(W)} ${H}" class="fig" style="max-width:${Math.min(620, rd(W * 1.25))}px" role="img" aria-label="${escT(o.alt || "Slektstavle")}"><defs>${h.defs.join("")}</defs>${s}</svg>`;
  };

  bilde("kryss", {
    navn: "Krysning: slik arves en egenskap", b: 390, h: 372, bunn: "gress",
    deler: {
      p: ["foreldre (P)", [88, 34], [6, 22, "start"], "Den ene planten har to alleler for lilla (AA), den andre to for hvit (aa)."],
      gam: ["kjønnsceller", [226, 104], [384, 128, "end"], "Hver kjønnscelle får bare ett av de to allelene.", [242, 104]],
      f1: ["barna (F1)", [172, 154], [6, 159, "start"], "Alle får ett allel fra hver (Aa). Alle blir lilla, for A er dominant."],
      dom: ["dominant", [60, 335], [60, 360, "middle"], "Ett allel er nok til at egenskapen synes. Skrives med stor bokstav.", [60, 350]],
      vik: ["vikende", [336, 335], [336, 360, "middle"], "Synes bare når begge allelene er like. Skrives med liten bokstav. Heter også recessiv.", [336, 350]],
      f2: ["barnebarna (F2)", [320, 222], [384, 204, "end"], "Når to F1-planter krysses, blir omtrent tre av fire lilla og én av fire hvit."]
    },
    tegn: h => {
      const li = "#a765cf", hv = "#ffffff", B = (x, y, k, f) => flytt(x, y, strek("M0 12C2 26-3 36 0 50", "#4c8a2b", 4) + `<path d="M0 34C10 24 22 26 26 32C18 40 8 40 0 36Z" fill="${kule(h, "#6db33f")}" stroke="#3c6b1e" stroke-width="1.3"/><path d="M0 42C-10 32-20 34-24 39C-17 47-7 47 0 44Z" fill="${kule(h, "#6db33f")}" stroke="#3c6b1e" stroke-width="1.3"/>` + ertBlomst(h, f)(0, 0, 0, 1.25), 0, k), G = (x, y, l, s = 18) => `<rect x="${x - 22}" y="${y - 13}" width="44" height="26" rx="13" fill="#fff" stroke="#8a86ab" stroke-width="1.4"/>` + geno(x, y + 6.5, l, s), C = (x, y, a) => `<circle cx="${x}" cy="${y}" r="12.5" fill="${kule(h, a === "A" ? "#d9b8ee" : "#f3f0fa")}" stroke="#6d50a8" stroke-width="1.5"/>` + geno(x, y + 6, [a], 17), kryssT = (x, y) => strek(`M${x - 7} ${y - 7}L${x + 7} ${y + 7}M${x + 7} ${y - 7}L${x - 7} ${y + 7}`, "#3d3a5c", 3.6);
      return h.pynt(`<rect width="390" height="372" fill="#fbfdff" opacity=".82"/>` + kryssT(195, 50) + strek("M112 84L172 112M278 84L220 112", "#8a86ab", 1.8) + pil(195, 118, 195, 130, "#5b5a96", 3)) +
        h.d("p", B(110, 40, .95, li) + B(280, 40, .95, hv) + G(66, 62, ["A", "A"]) + G(326, 62, ["a", "a"])) + h.d("gam", C(178, 104, "A") + C(212, 104, "a")) +
        h.d("f1", B(195, 158, .95, li) + G(240, 172, ["A", "a"])) + h.pynt(strek("M195 212V222M60 236V222H336V236M152 236V222M244 236V222", "#8a86ab", 1.8)) +
        h.d("dom", B(60, 262, .85, li) + G(60, 322, ["A", "A"])) + h.d("f2", B(152, 262, .85, li) + B(244, 262, .85, li) + G(152, 322, ["A", "a"]) + G(244, 322, ["A", "a"])) + h.d("vik", B(336, 262, .85, hv) + G(336, 322, ["a", "a"]));
    }
  });

  bilde("slektstavle", {
    navn: "Slektstavle: rødt hår i en familie", b: 390, h: 372, bunn: "varm",
    deler: {
      mann: ["mann", [78, 48], [34, 34, "middle"], "Menn og gutter tegnes som firkanter."],
      kvinne: ["kvinne", [313, 48], [352, 34, "middle"], "Kvinner og jenter tegnes som sirkler."],
      foreldre: ["foreldrepar", [195, 58], [195, 20, "middle"], "En vannrett strek mellom to personer betyr at de har fått barn sammen."],
      sosken: ["søsken", [140, 112], [60, 112, "middle"], "Barna henger ned fra den samme streken, med det eldste til venstre."],
      har: ["har egenskapen", [52, 330], [62, 364, "middle"], "Fylt symbol. Her betyr det rødt hår."],
      baerer: ["bærer", [227, 202], [330, 242, "middle"], "Har allelet for rødt hår, men har ikke rødt hår selv. Merkes ofte med en prikk."]
    },
    tegn: h => {
      const rodt = "#d9602b", I = (x, y, kj, syk, baer, a, k = 1) => flytt(x, y, (() => { const id = h.id(); h.defs.push(`<clipPath id="${id}">${kj === "m" ? `<rect x="-33" y="-33" width="66" height="66" rx="7"/>` : `<circle r="34"/>`}</clipPath>`); const f = m => kj === "m" ? `<rect x="-33" y="-33" width="66" height="66" rx="7" ${m}/>` : `<circle r="34" ${m}/>`; return f(`fill="${syk ? "#f3b08c" : "#fff"}"`) + `<g clip-path="url(#${id})">${flytt(0, 4, ansikt(h, a), 0, .92)}</g>` + f(`fill="none" stroke="${syk ? "#b2431a" : "#5b5a78"}" stroke-width="${syk ? 5 : 2.6}"`) + (baer ? `<circle cx="25" cy="25" r="8" fill="${rodt}" stroke="#fff" stroke-width="2.2"/>` : ""); })(), 0, k), str = "#5b5a78";
      return h.d("foreldre", strek("M130 58H260", str, 3)) + h.pynt(strek("M195 58V112", str, 3)) + h.d("sosken", strek("M96 112H290M96 112V150M200 112V140M290 112V140", str, 3)) + h.pynt(strek("M96 176H40M68 176V240M40 240H150M40 240V270M150 240V270", str, 3).replace("M96 176H40", "M20 176H96")) +
        h.d("mann", I(110, 58, "m", false, true, { hud: "#a86f47", har: "#b4b2bd", stil: "skallet", alder: 1, genser: "#5a7fa8", briller: true })) + h.d("kvinne", I(280, 58, "k", false, true, { hud: "#f0c3a0", har: "#b9b6c0", stil: "knute", alder: 1, genser: "#8a63c9" })) +
        h.d("har", I(20 + 14, 176, "m", true, false, { hud: "#f7d3b8", har: rodt, stil: "krull", genser: "#3aa38f" }, .82) + I(44, 300, "k", true, false, { hud: "#f7d3b8", har: rodt, stil: "flette", genser: "#e8b33a" }, .9)) + h.d("baerer", I(200, 174, "k", false, true, { hud: "#d69d72", har: "#4a2d1a", stil: "lang", genser: "#d6577f" }) + I(108, 176, "k", false, true, { hud: "#bb7f54", har: "#2e1d14", stil: "krull", genser: "#4a8fd0" }, .82) + I(150, 300, "m", false, true, { hud: "#dba47c", har: "#4a2d1a", stil: "kort", genser: "#6db33f" }, .9)) + h.pynt(I(290, 174, "m", false, false, { hud: "#c98d62", har: "#3a2418", stil: "kort", genser: "#e8693c" }));
    }
  });

  /* ---------- Genteknologi ---------- */
  const saks = (x, y, v = 0, k = 1) => flytt(x, y, strek("M-11-7L10 5M-11 7L10-5", "#4b5472", 3.6) + strek("M-10-6.5L9 4.3", "#c9d3e8", 1.2) + `<circle cx="-15.5" cy="-9.5" r="5" fill="none" stroke="#e2574c" stroke-width="3"/><circle cx="-15.5" cy="9.5" r="5" fill="none" stroke="#e2574c" stroke-width="3"/><circle r="1.6" fill="#4b5472"/>`, v, k);
  // En loddrett tråd med baser. side: 1 = basene peker mot høyre
  const stige1 = (h, x, y0, y1, f, side, sekv, l = 13, avst = 10.5) => { const g = {}; let i = 0; for (let y = y0 + avst / 2; y < y1; y += avst, i++) { const c = K[sekv(i)]; g[c] = (g[c] || "") + `M${x} ${rd(y)}h${side * l}`; } return Object.entries(g).map(([c, d]) => strek(d, c, 5.5).replace('stroke-linecap="round"', "")).join("") + ror(h, `M${x} ${y0}V${y1}`, f, 6); };
  bilde("pcr", {
    navn: "PCR: kopimaskinen for DNA", b: 390, h: 358, bunn: "lab",
    deler: {
      skille: ["trådene\nskilles", [23, 194], [66, 236, "middle"], "Varmen (omtrent 95 °C) bryter hydrogenbindingene, så DNA-et blir to enkle tråder."],
      primer: ["primere\nfester seg", [174, 196], [195, 236, "middle"], "Ved omtrent 55 °C fester to korte DNA-biter seg på hver sin side av stykket som skal kopieres."],
      polymerase: ["DNA-polymerase\nbygger videre", [302, 98], [322, 236, "middle"], "Ved omtrent 72 °C lager enzymet nye tråder. Det kommer fra en bakterie som lever i varme kilder, og tåler varmen."],
      kopi: ["dobbelt så mange for hver runde", [322, 292], [180, 278, "middle"], "Etter 30 runder er ett DNA-stykke blitt til omtrent en milliard."]
    },
    tegn: h => {
      const X = [66, 195, 322], T = ["95 °C", "55 °C", "72 °C"], F1 = ["#e2574c", "#3f83d8", "#e8983a"], p = "#5b5a96";
      const term = (x, t, f, a) => `<rect x="${x - 40}" y="14" width="80" height="28" rx="14" fill="#fff" stroke="${f}" stroke-width="2"/><rect x="${x - 31}" y="18" width="7" height="14" rx="3.5" fill="#fff" stroke="#55536b" stroke-width="1.3"/><circle cx="${x - 27.5}" cy="34" r="4.6" fill="${f}" stroke="#55536b" stroke-width="1.3"/><path d="M${x - 27.5} 33V${rd(32 - a)}" stroke="${f}" stroke-width="3.6" stroke-linecap="round"/>` + tekst(x + 9, 33.5, t, { s: 15 });
      const y0 = 60, y1 = 208, mini = (x, y, a = "#5866a8", b = NY) => `<path d="M${x} ${y}h30" stroke="${h.mork(a, .2)}" stroke-width="3.4" stroke-linecap="round"/><path d="M${x} ${y + 6}h30" stroke="${b}" stroke-width="3.4" stroke-linecap="round"/><path d="M${x + 4} ${y + 3}h23" stroke="#8a86ab" stroke-width="2.6" stroke-dasharray="1.8 3"/>`;
      const varm = strek([52, 66, 80].map(x => `M${x} 178C${x - 7} 168 ${x + 7} 160 ${x} 150S${x + 7} 134 ${x} 124S${x + 6} 108 ${x} 98`).join(""), "#e2574c", 2.6, `opacity=".45"`);
      return h.pynt(X.map((x, i) => `<rect x="${x - 58}" y="6" width="116" height="212" rx="16" fill="#fff" opacity=".6"/>` + term(x, T[i], F1[i], [13, 6, 9][i])).join("") + pil(124, 28, 137, 28, p, 2.8) + pil(253, 28, 266, 28, p, 2.8)) +
        h.d("skille", stige1(h, 22, y0, y1, K.trad1, 1, sek) + stige1(h, 110, y0, y1, K.trad2, -1, sekP)) + h.pynt(varm) +
        h.d("skille", stige1(h, 151, y0, y1, K.trad1, 1, sek) + stige1(h, 239, y0, y1, K.trad2, -1, sekP)) + h.d("primer", stige1(h, 180, 165.5, y1, "#5cb04b", -1, i => sekP(i + 10)) + stige1(h, 210, y0, 102.5, "#5cb04b", 1, sek)) +
        h.pynt(stige1(h, 278, y0, y1, K.trad1, 1, sek) + stige1(h, 366, y0, y1, K.trad2, -1, sekP)) + h.d("polymerase", stige1(h, 307, 102.5, 166, NY, -1, i => sekP(i + 4)) + stige1(h, 337, 102, 165, NY, 1, i => sek(i + 4))) + h.pynt(stige1(h, 307, 165.5, y1, "#5cb04b", -1, i => sekP(i + 10)) + stige1(h, 337, y0, 102.5, "#5cb04b", 1, sek)) + h.d("polymerase", `<g opacity=".93">${klatt(h, 297, 96, 20, 17, "#e8983a", 4) + klatt(h, 347, 172, 20, 17, "#e8983a", 7)}</g>`) +
        h.d("kopi", [[24, 1], [92, 2], [160, 4], [228, 8]].map(([x, n], i) => { const kol = n > 4 ? 2 : 1; return Array.from({ length: n }, (_, j) => mini(x + (j % kol) * 38, 313 - (Math.ceil(n / kol) - 1) * 8 + Math.floor(j / kol) * 16, j ? NY : undefined, j === n - 1 ? "#c0577a" : NY)).join("") + pil(x + (kol > 1 ? 76 : 38), 316, x + (kol > 1 ? 88 : 60), 316, p, 2.8); }).join("") + Array.from({ length: 16 }, (_, j) => mini(322 + (j % 2) * 34, 285 + Math.floor(j / 2) * 8 - .5, NY, NY)).join("").replace(/stroke-width="3.4"/g, 'stroke-width="2.2"').replace(/stroke-width="2.6"/g, 'stroke-width="0"'));
    }
  });

  bilde("crispr", {
    navn: "CRISPR: gensaksen", b: 390, h: 372, bunn: "lab",
    deler: {
      cas9: ["Cas9", [104, 84], [66, 26, "middle"], "Enzymet som klipper over begge DNA-trådene."],
      guide: ["guide-RNA", [152, 220], [6, 246, "start"], "En kort RNA-tråd som forskeren lager. Den leder Cas9 til riktig sted ved å passe til DNA-et der."],
      mal: ["genet som\nskal endres", [30, 132], [6, 182, "start"], "Den delen av DNA-et man vil klippe i."],
      pam: ["PAM", [277, 128], [300, 26, "middle"], "Et lite kjennemerke på tre baser. Cas9 klipper bare ved siden av det."],
      kutt: ["kutt", [238, 100], [216, 26, "middle"], "Begge trådene klippes tvers over."],
      av: ["genet slås av", [92, 312], [92, 360, "middle"], "Cellen limer endene sammen igjen, men det blir ofte en liten feil, så genet slutter å virke."],
      ny: ["ny bit settes inn", [296, 312], [296, 360, "middle"], "Får cellen en ny DNA-bit samtidig, kan den bli brukt til å reparere kuttet."]
    },
    tegn: h => {
      const b = x => Math.exp(-(((x - 190) / 62) ** 6)), ov = x => 137 - 34 * b(x), un = x => 145 + 30 * b(x), T = snitt(ov), U = snitt(un), p = "#5b5a96", gx = x => un(x) - 35;
      const rep = (x, midt, f, br) => pinner(() => 305, x, x + 146, 15, sek, 9.5, 4.6) + strek(`M${x - 6} 304H${x + 152}`, h.mork(K.trad1, .32), 7) + strek(`M${x - 6} 304H${x + 152}`, K.trad1, 5) + strek(`M${x - 6} 321H${x + 152}`, h.mork(K.trad2, .32), 7) + strek(`M${x - 6} 321H${x + 152}`, K.trad2, 5) + `<rect x="${midt - br / 2}" y="296" width="${br}" height="33" rx="6" fill="${lodd(h, f)}" stroke="${h.mork(f, .4)}" stroke-width="1.8"/>`;
      return h.d("cas9", `<path d="M74 118C66 74 108 50 152 58C178 40 238 40 268 66C306 84 314 128 302 162C296 204 252 228 214 218C180 236 122 226 100 196C82 178 78 146 74 118Z" fill="${h.rad(["#f0eafc", "#cdbdee", "#9d86d3"], { x: .36, y: .28, r: .8 })}" stroke="#5d4699" stroke-width="2.4"/>` + strek("M92 108C94 86 116 72 142 74M166 66C186 58 212 57 232 64", "#fff", 6, `opacity=".6"`) + `<path d="M104 140C104 104 142 90 192 90C240 90 278 108 280 140C280 176 238 192 192 192C144 192 104 176 104 140Z" fill="#fff" opacity=".5"/>`) +
        h.d("mal", liggende(h, -14, 104, 141, { fase: 1.9 }) + liggende(h, 292, 404, 141, { fase: .6 }) + pinner(ov, 134, 258, 16, sekP) + pinner(un, 134, 258, -17, sek) + ror(h, T(98, 233), K.trad2, 7) + ror(h, T(244, 298), K.trad2, 7) + ror(h, U(98, 233), K.trad1, 7) + ror(h, U(244, 298), K.trad1, 7)) +
        h.d("pam", `<rect x="262" y="${rd(ov(266) - 9)}" width="30" height="${rd(un(266) - ov(266) + 18)}" rx="8" fill="#ffd23f" opacity=".75" stroke="#9a7300" stroke-width="1.8"/>`) +
        h.d("guide", pinner(gx, 144.5, 249, 16, sekR) + ror(h, snitt(gx)(140, 252, 14) + "", K.rna, 6) + ror(h, "M140 142C124 146 120 162 128 178C136 192 146 196 146 210V236C146 258 172 258 172 236V212C172 200 184 198 188 208V228C188 244 208 244 208 228V206", K.rna, 5.5) + strek("M149 214H169M149 223H169M149 232H169M191 214H205M191 224H205", h.mork(K.rna, .3), 2.2)) +
        h.d("kutt", saks(238.5, 84, 90, .95) + saks(238.5, 194, -90, .95)) + h.pynt(pil(150, 262, 110, 288, p, 3.6) + pil(244, 262, 282, 288, p, 3.6)) + h.d("av", rep(20, 92, "#8b8fa6", 24) + strek("M86 306L98 319M98 306L86 319", "#fff", 3)) + h.d("ny", rep(224, 296, "#3aa35c", 58) + strek("M296 305V320M288.5 312.5H303.5", "#fff", 3.4));
    }
  });

  // Plasmid som dobbel ring. gen: farge på det nye genet (bue øverst)
  const plasmidring = (h, r, gen, b = 5) => { const c = `M0 ${-r}A${r} ${r} 0 1 1 -.01 ${-r}Z`, r2 = r - b * 1.9, c2 = `M0 ${-r2}A${r2} ${r2} 0 1 1 -.01 ${-r2}Z`, bue = (R, a) => `M${rd(-R * sin(a))} ${rd(-R * cos(a))}A${R} ${R} 0 0 1 ${rd(R * sin(a))} ${rd(-R * cos(a))}`; return strek(c, "#b3aed0", b * .7, `stroke-dasharray="1.5 4.5" transform="scale(${rd((r - b) / r)})"`) + ror(h, c, K.trad1, b * .8) + ror(h, c2, K.trad2, b * .8) + (gen ? strek(bue(r - b * .95, .62), h.mork(gen, .4), b * 3.4).replace('"round"', '"butt"') + strek(bue(r - b * .95, .58), gen, b * 2.9).replace('"round"', '"butt"') + strek(bue(r - b * .2, .5), "#fff", b * .4, `opacity=".6"`) : ""); };
  bilde("plasmid", {
    navn: "Genspleising: bakterier som lager insulin", b: 390, h: 388, bunn: "lab",
    deler: {
      plasmid: ["plasmid", [36, 82], [6, 24, "start"], "En liten DNA-ring fra en bakterie."],
      saks: ["restriksjonsenzym", [131, 60], [148, 24, "middle"], "Et enzym som klipper DNA ved en bestemt rekkefølge av baser. Det samme enzymet brukes på begge."],
      gen: ["genet for insulin", [302, 90], [384, 24, "end"], "Hentes fra DNA fra et menneske."],
      ender: ["klebrige ender", [262, 104], [384, 140, "end"], "Noen baser stikker ut i hver ende. Siden enzymet er det samme, passer endene sammen."],
      ny: ["plasmid med nytt gen", [226, 194], [384, 196, "end"], "Enzymet DNA-ligase limer genet fast i ringen."],
      bakterie: ["bakterie", [58, 292], [58, 378, "middle"], "Bakterien tar opp plasmidet og kopierer det hver gang den deler seg."],
      insulin: ["insulin", [350, 306], [350, 378, "middle"], "Bakteriene leser genet og lager insulin, som renses og brukes som medisin mot diabetes."]
    },
    tegn: h => {
      const p = "#5b5a96", G1 = "#e8693c", X = [246, 358], bakt = (x, y, k, v = 0) => flytt(x, y, `<rect x="-46" y="-25" width="92" height="50" rx="25" fill="${h.lin(["#f0cf8b", "#d9a24d", "#ab7429"])}" stroke="#8a5a1c" stroke-width="1.8"/><rect x="-41" y="-20" width="82" height="40" rx="20" fill="${h.rad(["#fffdf4", "#fdf0d3", "#f3d6a3"], { x: .42, y: .4, r: .7 })}"/>` + nosteR(h, -16, 1) + flytt(21, 1, plasmidring(h, 11, G1, 2.3)) + strek("M-30-21.5H18", "#fff", 2, `opacity=".7"`), v, k), ins = (x, y, r = 5.5) => perle(h, x, y, r, "#3aa35c", 1.2);
      const bue = (r, a0, a1) => `M${rd(74 + r * cos(rad(a0)))} ${rd(96 + r * sin(rad(a0)))}A${r} ${r} 0 1 1 ${rd(74 + r * cos(rad(a1)))} ${rd(96 + r * sin(rad(a1)))}`;
      return h.d("plasmid", strek(bue(35, -20, -58), "#b3aed0", 3.6, `stroke-dasharray="1.5 4.5"`) + ror(h, bue(40, -10, -58), K.trad1, 4.2) + ror(h, bue(30, -22, -74), K.trad2, 4.2)) + h.d("saks", saks(130, 60, 140, .95) + saks(236, 66, 60, .82)) +
        h.pynt(flatdna(h, 196, 232, 96) + flatdna(h, 366, 392, 96)) + h.d("ender", strek("M244 104H262M340 88H360", "#fff", 9, `opacity=".9"`) + strek(`M244 88H268M340 104H360`, "#fff", 0) + strek("M248 104H266", K.trad2, 4.2) + strek("M338 88H356", K.trad1, 4.2) + strek("M250 100V95M257 100V95", K.A, 3) + strek("M347 92V97M354 92V97", K.T, 3)) + h.d("gen", strek("M262 88H344M262 104H344", h.mork(G1, .3), 4.2) + `<rect x="264" y="85" width="76" height="22" rx="4" fill="${lodd(h, G1)}" stroke="${h.mork(G1, .4)}" stroke-width="1.7"/>` + strek("M270 90H332", "#fff", 2, `opacity=".6"`)) +
        h.pynt(pil(118, 124, 154, 158, p, 3.6) + pil(268, 126, 232, 158, p, 3.6)) + h.d("ny", flytt(192, 196, plasmidring(h, 40, G1, 5))) + h.pynt(pil(150, 224, 104, 262, p, 3.6)) +
        h.d("bakterie", bakt(58, 306, 1.12)) + h.pynt(pil(118, 306, 142, 306, p, 3.6)) + h.d("bakterie", bakt(192, 278, .8) + bakt(260, 292, .8, 8) + bakt(188, 334, .8, -6) + bakt(262, 344, .8)) + h.pynt(pil(306, 306, 322, 306, p, 3.6)) +
        h.d("insulin", [[336, 286], [352, 280], [368, 290], [342, 302], [360, 306], [376, 312], [334, 318], [350, 322], [366, 328], [224, 312], [230, 262], [300, 318], [226, 354]].map(([x, y]) => ins(x, y)).join(""));
    }
  });
  const nosteR = (h, x, y) => strek(glatt(Array.from({ length: 30 }, (_, i) => { const v = i / 30 * 2 * PI; return [x + 11 * cos(v) + 5 * cos(6 * v), y + 7 * sin(v) + 5 * sin(6 * v)]; })), "#7d6bb5", 1.7);

  /* Gelelektroforese: F.gel({ spor: [[1000, 750, 500, 250], [800, 300], …], navn: ["stige", "offer", "A", "B"], stige: 0, merk: [2] }). Tallene er lengden i basepar.
     stige er sporet med kjente lengder (får tall på siden), -1 = ingen. merk fremhever spor. */
  F.gel = (o = {}) => {
    const h = bildeHjelp(7), sp = o.spor || [], alle = sp.flat(), st = o.stige === undefined ? 0 : o.stige, lo = Math.log(Math.min(...alle, 100) * .8), hi = Math.log(Math.max(...alle, 1000) * 1.25), H = 236, x0 = st >= 0 ? 58 : 14, br = Math.max(44, Math.min(66, 300 / Math.max(1, sp.length))), W = x0 + sp.length * br + 34, y0 = 34, y = bp => y0 + 26 + (hi - Math.log(bp)) / (hi - lo) * (H - 38), nv = o.navn || [];
    let s = `<rect x="${x0 - 6}" y="${y0 - 2}" width="${sp.length * br + 12}" height="${H + 4}" rx="10" fill="${h.lin(["#3a4a86", "#26325f", "#1b2447"])}" stroke="#141a35" stroke-width="2"/><path d="M${x0 + 2} ${y0 + 4}H${x0 + sp.length * br - 2}" stroke="#fff" stroke-width="2" opacity=".25" stroke-linecap="round"/>`;
    sp.forEach((l, i) => { const x = x0 + (i + .5) * br, b = br - 16; if ((o.merk || []).includes(i)) s += `<rect x="${x - br / 2 + 2}" y="${y0 + 1}" width="${br - 4}" height="${H - 2}" rx="7" fill="#ffd23f" fill-opacity=".1" stroke="#ffd23f" stroke-width="3"/>`; s += `<rect x="${x - b / 2}" y="${y0 + 8}" width="${b}" height="7" rx="1.5" fill="#0c1128" stroke="#7484c4" stroke-width="1"/>` + l.map(bp => `<rect x="${x - b / 2 - 1}" y="${rd(y(bp) - 5)}" width="${b + 2}" height="10" rx="5" fill="#8ff0c0" opacity=".28"/><rect x="${x - b / 2 + 1}" y="${rd(y(bp) - 2.6)}" width="${b - 2}" height="5.2" rx="2.6" fill="#c9ffe0"/>`).join("") + (nv[i] ? tekst(x, 22, nv[i], { s: 14, f: "var(--ink)" }) : ""); });
    if (st >= 0 && sp[st]) { let sist = -99; [...sp[st]].sort((a, b) => b - a).forEach(bp => { const Y = y(bp); if (Y - sist > 13) { s += tekst(x0 - 12, Y + 4.6, String(bp), { s: 13, a: "end", f: "var(--ink)", v: 600 }); sist = Y; } }); }
    s += tekst(W - 13, y0 + 16, "−", { s: 22, f: "var(--ink)" }) + tekst(W - 13, y0 + H - 2, "+", { s: 22, f: "var(--ink)" }) + strek(`M${W - 13} ${y0 + 28}V${y0 + H - 34}`, "var(--ink)", 2.4) + strek(`M${W - 18} ${y0 + H - 40}L${W - 13} ${y0 + H - 32}L${W - 8} ${y0 + H - 40}`, "var(--ink)", 2.4);
    return `<svg viewBox="0 0 ${rd(W)} ${y0 + H + 8}" class="fig" style="max-width:${Math.min(460, rd(W * 1.2))}px" role="img" aria-label="${escT(o.alt || "Gelelektroforese med " + sp.length + " spor")}"><defs>${h.defs.join("")}</defs>${s}</svg>`;
  };
  bilde("gel", {
    navn: "Gelelektroforese", b: 390, h: 336, bunn: "lab",
    deler: {
      strom: ["strømkilde", [150, 40], [66, 40, "middle"], "Lager en elektrisk spenning mellom de to endene."],
      minus: ["minuspol", [50, 262], [40, 324, "middle"], "Her starter DNA-et. DNA har negativ ladning og dyttes bort herfra."],
      pluss: ["plusspol", [340, 262], [350, 324, "middle"], "Den positive enden trekker DNA-et til seg."],
      bronn: ["brønner", [85, 256], [111, 324, "middle"], "Små hull der DNA-prøvene legges."],
      stor: ["store biter", [130, 254], [188, 324, "middle"], "Lange DNA-biter går tregt gjennom gelen og blir liggende nær starten."],
      liten: ["små biter", [290, 254], [271, 324, "middle"], "Korte DNA-biter går lett gjennom gelen og kommer lengst."],
      stige: ["DNA-stige", [282, 130], [272, 92, "middle"], "En blanding av biter med kjent lengde. Den brukes som målestokk."],
      gel: ["gel", [131, 128], [131, 92, "middle"], "En geleplate med bittesmå porer."]
    },
    tegn: (h, o) => {
      const liv = h.anim && !merket(o), bd = (x, y, k = 1) => `<rect x="${x - 6}" y="${y - 14}" width="12" height="28" rx="6" fill="#6fe8a8" opacity=".3"/><rect x="${x - 2.6}" y="${y - 12}" width="5.2" height="24" rx="2.6" fill="#1ea866" stroke="#0f6d3f" stroke-width=".8"/>`, sp = [[138, [116, 146, 172, 196, 222, 250, 282, 306]], [174, [146, 230]], [210, [130, 172, 250]], [246, [130, 208, 290]]];
      return h.pynt(strek("M168 58C120 62 46 60 46 112", "#2b2f45", 4) + strek("M224 58C270 62 344 60 344 112", "#d23f3a", 4)) + h.d("strom", `<rect x="146" y="14" width="100" height="52" rx="10" fill="${h.lin(["#eef1f8", "#cbd2e4", "#a5aec6"])}" stroke="#5b6480" stroke-width="2"/><rect x="156" y="22" width="52" height="24" rx="4" fill="#1e2a3f"/>` + tekst(182, 39.5, "100 V", { s: 14, f: "#8df0b0" }) + `<circle cx="228" cy="34" r="9" fill="${kule(h, "#5b6480")}" stroke="#333a52" stroke-width="1.4"/>` + strek("M228 34L232 28", "#fff", 2) + tekst(168, 60, "−", { s: 16 }) + tekst(224, 60, "+", { s: 16, f: "#a52a28" })) +
        h.pynt(`<rect x="24" y="106" width="342" height="182" rx="16" fill="#fff" opacity=".85" stroke="#7d8fb5" stroke-width="2.4"/><rect x="33" y="115" width="324" height="164" rx="10" fill="${h.lin(["#d6ecfa", "#b7dbf2"])}" stroke="#8fb6d4" stroke-width="1.2"/>`) +
        h.d("gel", `<path d="M72 122H320V272H72Z" fill="${h.lin(["#f4f6ff", "#dde3f7", "#c7d0ee"], 40)}" stroke="#8b98c4" stroke-width="1.8" stroke-linejoin="round"/>` + strek("M78 127H314", "#fff", 3, `opacity=".9"`)) +
        h.d("minus", strek("M50 122V272", "#2b2f45", 4) + `<circle cx="46" cy="112" r="6" fill="#2b2f45"/>` + tekst(50, 206, "−", { s: 26, halo: "#cfe6f6" })) + h.d("pluss", strek("M340 122V272", "#d23f3a", 4) + `<circle cx="344" cy="112" r="6" fill="#d23f3a"/>` + tekst(340, 206, "+", { s: 26, f: "#a52a28", halo: "#cfe6f6" })) +
        h.d("bronn", sp.map(([y]) => `<rect x="80" y="${y - 14}" width="9" height="28" rx="2" fill="#5f6fa8" stroke="#3b487a" stroke-width="1.3"/>`).join("")) +
        `<g class="${liv ? "b-flyt" : ""}" style="--v:6s;--ax:-5px;--ay:0px">` + h.d("stige", sp[0][1].map(x => bd(x, 138)).join("")) + h.d("stor", bd(146, 174) + bd(130, 210) + bd(130, 246)) + h.pynt(bd(172, 210) + bd(208, 246)) + h.d("liten", bd(230, 174) + bd(250, 210) + bd(290, 246)) + `</g>` + h.pynt(pil(110, 192, 190, 192, "#5b5a96", 2.8));
    }
  });

  /* ---------- Stamceller, virus og bakterier ---------- */
  // Rød blodcelle sett litt på skrå
  const blodcelle = (h, x, y, a = 18, v = 0) => figur(h, "blodc", () => `<ellipse rx="20" ry="15" fill="${h.rad(["#ff9a8c", "#e0483f", "#a52a28"])}" stroke="#7d1a1c" stroke-width="1.5"/><ellipse cx="1" cy="1.5" rx="10" ry="7" fill="${h.rad(["#a92a2a", "#c93a35", "#ea6a5c"], { x: .4, y: .3, r: .8 })}"/><path d="M-15-4.5Q-10-11 0-11.7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" opacity=".7"/>`)(x, y, v, a / 20);
  // Hvit blodcelle med flikete kjerne
  const hvitcelle = (h, x, y, r = 24, fro = 4) => { const d = klump(slump(fro), x, y, r, r * .96, 13, .06), k = r / 24, n = [[-8, -5], [1, -8], [8, 0], [2, 7]]; return `<path d="${d}" fill="${h.rad(["#ffffff", "#eef0fb", "#c3c8e6"], { x: .38, y: .32, r: .75 })}" stroke="#7f86b5" stroke-width="1.7"/>` + strek("M" + n.map(([a, b]) => `${rd(x + a * k)} ${rd(y + b * k)}`).join("L"), "#5a3f94", 5 * k) + n.map(([a, b]) => `<circle cx="${rd(x + a * k)}" cy="${rd(y + b * k)}" r="${rd(6.2 * k)}" fill="${kule(h, K.kjerne)}" stroke="#5a3f94" stroke-width="1.1"/>`).join("") + Array.from({ length: 9 }, (_, i) => `<circle cx="${rd(x + r * .72 * cos(i * .7 + .3))}" cy="${rd(y + r * .72 * sin(i * .7 + .3))}" r="1.3" fill="#a58fd0"/>`).join(""); };
  // Rund celle med kjerne. f er fargen på hinnen
  const rundcelle = (h, x, y, r, { f = K.membran, fro = 2, kj = .42, u = .02, kf } = {}) => `<path d="${klump(slump(fro), x, y, r, r, 12, u)}" fill="${husk(h, "rc" + f, () => h.rad([h.lys(f, .92), h.lys(f, .72), h.lys(f, .38)], { x: .4, y: .34, r: .74 }))}" stroke="${h.mork(f, .14)}" stroke-width="${r > 20 ? 2.2 : 1.6}"/>` + (kf ? perle(h, x + r * .06, y + r * .06, rd(r * kj), kf, 1.3) : flytt(x + r * .06, y + r * .06, kjerneliten(h, rd(r * kj))));
  bilde("stamceller", {
    navn: "Stamceller", b: 390, h: 360, bunn: "lab",
    deler: {
      stam: ["stamcelle", [216, 78], [290, 40, "start"], "En celle som ennå ikke har fått en fast oppgave. Den kan bli til flere ulike slags celler."],
      ny: ["ny stamcelle", [70, 80], [62, 24, "middle"], "Stamceller kan dele seg og lage flere stamceller, så kroppen ikke går tom."],
      nerve: ["nervecelle", [42, 288], [44, 330, "middle"], "Sender signaler."], muskel: ["muskelcelle", [118, 280], [118, 352, "middle"], "Trekker seg sammen."], blod: ["røde blodceller", [195, 288], [196, 330, "middle"], "Frakter oksygen."],
      hvit: ["hvit blodcelle", [266, 286], [272, 352, "middle"], "Forsvarer kroppen mot smitte."], hud: ["hudceller", [342, 288], [344, 330, "middle"], "Beskytter kroppen. Huden har egne stamceller som lager nye hudceller hele livet."]
    },
    tegn: h => {
      const nf = "#f0b54a", X = [42, 118, 195, 266, 342], sf = "#6a8fe0", dn = "M42 264C36 252 28 248 24 236M40 262C30 264 22 260 12 264M46 262C52 250 60 248 62 236M48 266C58 262 64 268 74 262M40 270C34 278 26 278 20 288M43 270C42 284 46 292 42 306M47 269C54 276 62 276 66 286";
      const linj = X.map(x => { const a = x - 195; return pil(195 + a * .12, 134, x - a * .05, x === 195 ? 234 : 224, "#7f86b5", 3.2, a * .0009); }).join("");
      const cr = (x, y, r, k) => rundcelle(h, x, y, r, { f: sf, fro: k, kj: .46, u: .015 });
      return h.pynt(`<circle cx="195" cy="86" r="66" fill="${h.rad([["#fff", .3, .9], ["#fff", 1, 0]])}"/>` + linj) + h.d("ny", cr(70, 86, 30, 5) + pil(148, 86, 108, 86, "#7f86b5", 3.6)) + h.d("stam", cr(195, 86, 42, 3)) +
        h.d("nerve", strek(dn, "#b27421", 4.6) + strek(dn, nf, 2.6) + `<path d="${klump(slump(4), 43, 266, 12, 11, 9, .1)}" fill="${kule(h, nf)}" stroke="#b27421" stroke-width="1.5"/>` + flytt(43, 266, kjerneliten(h, 5.5))) +
        h.d("muskel", flytt(118, 264, `<path d="M-36 0C-22-14 22-14 36 0C22 14-22 14-36 0Z" fill="${h.lin(["#f7a79b", "#df6a60", "#a93a38"])}" stroke="#7d2526" stroke-width="1.7"/>` + strek([-22, -15, 15, 22].map(x => `M${x} ${-9 + Math.abs(x) * .12}Q${x + 3} 0 ${x} ${9 - Math.abs(x) * .12}`).join("") + "M-8-11Q-11-8-11-5M8-11Q11-8 11-5M-8 11Q-11 8-11 5M8 11Q11 8 11 5", "#8e2b2d", 2.6, `opacity=".6"`) + `<ellipse rx="9.5" ry="5.5" fill="${kule(h, K.kjerne)}" stroke="#5a3f94" stroke-width="1.2"/>` + strek("M-26-6C-14-11 6-12 16-10", "#fff", 2, `opacity=".55"`), -14)) +
        h.d("blod", blodcelle(h, 183, 252, 17, -16) + blodcelle(h, 210, 264, 17, 12) + blodcelle(h, 188, 280, 17, 4)) + h.d("hvit", hvitcelle(h, 266, 264, 25)) +
        h.d("hud", [[328, 246, 0], [356, 246, 1], [314, 264, 2], [342, 264, 3], [370, 264, 4], [328, 282, 5], [356, 282, 6]].map(([x, y, i]) => `<path d="M${x - 14} ${y - 4}Q${x - 13} ${y - 9} ${x - 7} ${y - 9}H${x + 7}Q${x + 13} ${y - 9} ${x + 14} ${y - 4}V${y + 4}Q${x + 13} ${y + 9} ${x + 7} ${y + 9}H${x - 7}Q${x - 13} ${y + 9} ${x - 14} ${y + 4}Z" fill="${husk(h, "hud", () => h.lin(["#ffe3cb", "#f6bf95", "#dd9264"]))}" stroke="#a9643c" stroke-width="1.5"/><ellipse cx="${x}" cy="${y + .5}" rx="5" ry="4" fill="${kule(h, K.kjerne)}" stroke="#5a3f94" stroke-width="1"/>`).join(""));
    }
  });

  const nummer = (x, y, n, f = "#3d3a5c") => `<circle cx="${x}" cy="${y}" r="10.5" fill="${f}" stroke="#fff" stroke-width="2"/>` + tekst(x, y + 5, n, { s: 14, f: "#fff" });
  bilde("virusformering", {
    navn: "Slik lager et virus kopier av seg selv", b: 390, h: 384, bunn: "varm",
    deler: {
      fest: ["fester seg", [88, 36], [108, 24, "start"], "Piggene på viruset passer til et protein på cellen, omtrent som en nøkkel i en lås."],
      inn: ["kommer inn", [42, 172], [6, 216, "start"], "Cellen lurer seg selv til å ta viruset inn."],
      arv: ["arvestoffet\nslipper ut", [112, 240], [20, 360, "start"], "Viruset åpner seg, og oppskriften kommer ut i cellen."],
      kopi: ["cellen lager\nvirusdeler", [204, 322], [204, 360, "middle"], "Cellens egne ribosomer leser oppskriften og lager proteiner til viruset. Arvestoffet blir også kopiert."],
      sett: ["nye virus\nsettes sammen", [348, 264], [382, 360, "end"], "Delene samles til mange nye virus."],
      ut: ["slipper ut", [296, 50], [268, 32, "end"], "De nye virusene forlater cellen og kan smitte flere celler."]
    },
    tegn: (h, o) => {
      const vi = figur(h, "virS", () => { const k = korona(h, 40); return k.pigger + k.kappe + k.indre + k.arv; }), liv = h.anim && !merket(o), omr = "M-10 128C10 104 34 106 66 106S130 92 168 96S250 106 286 100C310 96 344 96 400 108V338C330 346 250 342 190 342S40 346-10 336Z", rna = "M0 0C10-12 18 10 30-2S48-10 58 2S76 8 84-4";
      const mott = (x, y) => flytt(x, y, strek("M0 12V0M0 0Q-7-2-7-9M0 0Q7-2 7-9", "#1f5f86", 5.4) + strek("M0 12V0M0 0Q-7-2-7-9M0 0Q7-2 7-9", "#4aa3df", 3)), rb = (x, y) => `<ellipse cx="${x}" cy="${y - 7}" rx="12" ry="9" fill="${kule(h, "#a58fd0")}" stroke="#54407f" stroke-width="1.4"/><ellipse cx="${x}" cy="${y + 6}" rx="10" ry="5" fill="${kule(h, "#9080bd")}" stroke="#54407f" stroke-width="1.4"/>`, rt = (x, y, k = 1, v = 0) => flytt(x, y, strek(rna, "#8b3c94", 4.6) + strek(rna, "#d592dc", 2.4), v, k), p = "#8a5d3a", pl = (a, b, c, d, r = 0) => pil(a, b, c, d, p, 3, r);
      return h.pynt(`<path d="${omr}" fill="${cellefyll(h)}"/>` + membranstrek(h, "M-10 128C10 104 34 106 66 106S130 92 168 96S250 106 286 100C310 96 344 96 400 108", K.membran, 8) + membranstrek(h, "M-10 336C40 346 130 342 190 342S330 348 400 338", K.membran, 8) + flytt(196, 176, `<circle r="44" fill="${h.rad([["#f7f1fe", 0], ["#d6c3f1", .7], ["#a98bd8", 1]], { x: .4, y: .34, r: .74 })}" stroke="#6d50a8" stroke-width="3"/><circle cx="6" cy="6" r="13" fill="${kule(h, K.kjernelegeme)}"/>`)) +
        h.d("fest", mott(56, 98) + mott(76, 98) + mott(120, 90) + mott(236, 92) + `<g class="${liv ? "b-flyt" : ""}" style="--v:3s;--ay:-6px">${vi(66, 58, 10, .72)}</g>` + nummer(114, 48, 1)) +
        h.pynt(pl(36, 104, 36, 122)) + h.d("inn", `<circle cx="66" cy="158" r="35" fill="#fff" fill-opacity=".75"/>` + membranstrek(h, "M66 123A35 35 0 1 1 65.9 123Z", K.membran, 5.5) + vi(66, 158, 30, .6) + nummer(110, 144, 2)) + h.pynt(pl(98, 194, 108, 214)) +
        h.d("arv", rt(76, 236, 1, 6) + [[74, 254, 30], [102, 262, -20], [140, 220, 60], [128, 256, 10]].map(([x, y, v]) => flytt(x, y, `<path d="M-6 0Q0-7 6 0" fill="none" stroke="#c97a34" stroke-width="5" stroke-linecap="round"/><path d="M-6 0Q0-7 6 0" fill="none" stroke="#f3bd83" stroke-width="2.2" stroke-linecap="round"/>`, v)).join("") + nummer(56, 246, 3)) + h.pynt(pl(150, 262, 168, 274)) +
        h.d("kopi", rt(170, 292, 1.05) + rb(188, 290) + rb(222, 293) + rt(176, 322, .8, -4) + rt(236, 326, .8, 5) + [[176, 262], [206, 258], [232, 266], [252, 278]].map(([x, y], i) => pigg(h)(x, y + 8, i * 24 - 30, .8)).join("") + nummer(262, 306, 4)) + h.pynt(pl(272, 278, 288, 258)) +
        h.d("sett", vi(312, 218, 0, .56) + vi(358, 188, 40, .56) + vi(356, 246, 80, .56) + nummer(268, 226, 5)) + h.pynt(pl(326, 178, 320, 152)) + h.d("ut", vi(316, 122, 20, .5) + `<g class="${liv ? "b-flyt" : ""}" style="--v:4s;--ay:-7px">${vi(316, 60, 0, .56) + vi(364, 50, 50, .5)}</g>` + nummer(268, 58, 6));
    }
  });

  // Bakterier i vekst: vekstfart etter temperatur (kardinaltemperaturer 7, 40 og 47 grader, dobling på 20 minutter på det beste)
  const vekst = T => { if (T <= 7 || T >= 47) return 0; const a = 7, b = 40, c = 47, ov = (T - c) * (T - a) ** 2, un = (b - a) * ((b - a) * (T - b) - (b - c) * (b + a - 2 * T)); return 2.079 * ov / un; };
  const antallB = (o, t) => { const m = vekst(o.temp), tak = o.mat === "lite" ? 1e7 : 1e9; if (o.temp >= 50) return Math.max(.5, 1000 * 10 ** (-t * (o.temp - 48) * .16)); if (!m) return 1000; const lag = Math.min(6, 1.6 / m), eff = Math.max(0, t - lag * (1 - Math.exp(-t / lag))); return tak / (1 + (tak / 1000 - 1) * Math.exp(-m * eff)); };
  const HEV = "⁰¹²³⁴⁵⁶⁷⁸⁹", storT = n => n >= 1e6 ? `${nf(n / 1e6, n < 1e7 ? 1 : 0)} mill.` : nf(Math.round(n), 0), nf = (x, d) => { const [a, b] = x.toFixed(d).split("."); return a.replace(/\B(?=(\d{3})+$)/g, " ") + (b ? "," + b : ""); };
  sim("bakterievekst", {
    navn: "Bakterier i vekst", b: 390, h: 280, bunn: "lab",
    styr: { temp: ["Temperatur", 0, 70, 1, "°C"], mat: ["Næring", { mye: "mye", lite: "lite" }] }, start: { temp: 37, mat: "mye" }, tid: () => 12,
    verdi: o => ({ m: vekst(o.temp), antall: antallB(o, 12) }),
    les: (o, t) => { const m = vekst(o.temp); return [["Tid", `${nf(t, 1)} timer`], ["Antall bakterier", storT(antallB(o, t))], ["Doblingstid", m > .02 ? (Math.log(2) / m < 2 ? `${Math.round(Math.log(2) / m * 60)} min` : `${nf(Math.log(2) / m, 1)} timer`) : o.temp >= 50 ? "bakteriene dør" : "vokser ikke"]]; },
    tegn: (h, o, t) => {
      const N = antallB(o, t), cx = 96, cy = 128, R = 84, n = Math.max(N < 1 ? 0 : 1, Math.min(230, Math.round(N / 1000))), dod = o.temp >= 50, x = v => 240 + v / 12 * 136, y = v => 226 - Math.log10(Math.max(1, v)) / 9 * 190, r = slump(6), bak = figur(h, "bv", () => `<rect x="-6" y="-3" width="12" height="6" rx="3" fill="${lodd(h, "#e8a23c")}" stroke="#8a5a1c" stroke-width="1"/>`);
      let b = ""; for (let i = 0; i < n; i++) { const a = i * 2.4 + r() * .5, d = 5 * Math.sqrt(i) + r() * 2, v = r() * 180; b += bak(cx + d * cos(a), cy + d * sin(a), v); }
      if (dod) { const l = Math.min(1, t / 3); b = Array.from({ length: 9 }, (_, i) => `<g opacity="${rd(1 - l * .7)}">${bak(cx + 16 * Math.sqrt(i) * cos(i * 2.4), cy + 16 * Math.sqrt(i) * sin(i * 2.4), i * 40, 1.2)}</g>`).join(""); }
      const pk = []; for (let i = 0; i <= 48; i++) { const q = t * i / 48; pk.push(`${rd(x(q))} ${rd(y(antallB(o, q)))}`); } const farge = o.temp < 7 ? "#4aa3df" : o.temp > 46 ? "#d23f3a" : "#5cb04b", ty = 246 - o.temp / 70 * 200;
      return `<ellipse cx="${cx}" cy="${cy + 8}" rx="${R + 5}" ry="${R + 3}" fill="#8a86ab" opacity=".25"/><circle cx="${cx}" cy="${cy}" r="${R + 5}" fill="#fff" fill-opacity=".7" stroke="#8fa3c4" stroke-width="2.2"/><circle cx="${cx}" cy="${cy}" r="${R}" fill="${h.rad(["#fff6e0", "#f8e3b5", "#e9c988"], { x: .4, y: .35, r: .75 })}" stroke="#c9a45c" stroke-width="1.2"/>${b}${strek(`M${cx - 66} ${cy - 40}A78 78 0 0 1 ${cx - 26} ${cy - 73}`, "#fff", 5, `opacity=".8"`)}` +
        `<rect x="12" y="240" width="168" height="14" rx="7" fill="#fff" stroke="#55536b" stroke-width="1.6"/><rect x="15" y="243" width="${rd(8 + o.temp / 70 * 154)}" height="8" rx="4" fill="${farge}"/>` + tekst(96, 272, `${o.temp} °C`, { s: 15 }) +
        `<rect x="190" y="14" width="194" height="258" rx="14" fill="#fff" opacity=".8"/>` + [0, 3, 6, 9].map(e => `<path d="M240 ${rd(y(10 ** e))}H376" stroke="#d3d6e6" stroke-width="1"/>` + tekst(231, y(10 ** e) + 5, { 0: "1", 3: "1000", 6: "1 mill.", 9: "1 mrd." }[e], { s: 13, a: "end", v: 600 })).join("") + strek("M240 26V226H380", "#3d3a5c", 2) + [0, 4, 8, 12].map(e => tekst(x(e), 243, e, { s: 13, v: 600 })).join("") + tekst(308, 262, "timer", { s: 13, v: 600 }) + tekst(246, 27, "antall bakterier", { s: 13, v: 600, a: "start" }) + strek(`M${pk.join("L")}`, "#c97a1c", 3.4) + `<circle cx="${rd(x(t))}" cy="${rd(y(N))}" r="5.5" fill="#e8a23c" stroke="#fff" stroke-width="2"/>`;
    }
  });

  bilde("resistens", {
    navn: "Slik blir antibiotikaresistens vanligere", b: 390, h: 388, bunn: "lab",
    deler: {
      vanlig: ["vanlig bakterie", [72, 64], [82, 16, "middle"], "Tåler ikke antibiotika."],
      motst: ["resistent bakterie", [124, 128], [92, 192, "middle"], "Har tilfeldigvis en endring i arvestoffet som gjør at den tåler medisinen."],
      medisin: ["antibiotika", [348, 40], [330, 16, "middle"], "Medisinen dreper de vanlige bakteriene."],
      overlever: ["de resistente overlever", [322, 126], [384, 192, "end"], "De få som tåler medisinen, blir igjen. Nå har de god plass og mye næring."],
      former: ["de formerer seg", [292, 300], [292, 380, "middle"], "Til slutt er nesten alle resistente. Da virker ikke medisinen lenger."]
    },
    tegn: h => {
      const v = figur(h, "bva", () => `<rect x="-13" y="-6.5" width="26" height="13" rx="6.5" fill="${lodd(h, "#7fb8e6")}" stroke="#2f6a9c" stroke-width="1.5"/><path d="M-7-3.5H4" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity=".7"/>`), m = figur(h, "bre", () => `<rect x="-13" y="-6.5" width="26" height="13" rx="6.5" fill="${lodd(h, "#e2574c")}" stroke="#7d1f1a" stroke-width="2"/><path d="M-6-6V6M0-6.5V6.5M6-6V6" stroke="#fff" stroke-width="2" opacity=".85"/>`), d = figur(h, "bdo", () => `<rect x="-13" y="-6.5" width="26" height="13" rx="6.5" fill="#e6e8f0" stroke="#9aa1b8" stroke-width="1.4" stroke-dasharray="4 2.5"/><path d="M-3-3L3 3M3-3L-3 3" stroke="#9aa1b8" stroke-width="1.7"/>`);
      const sk = (x, y, r = 66) => `<ellipse cx="${x}" cy="${y + 6}" rx="${r + 3}" ry="${r}" fill="#8a86ab" opacity=".25"/><circle cx="${x}" cy="${y}" r="${r + 4}" fill="#fff" fill-opacity=".8" stroke="#8fa3c4" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${r}" fill="${husk(h, "agar", () => h.rad(["#fffaf0", "#fbeccb", "#efd5a0"], { x: .4, y: .35, r: .75 }))}"/>` + strek(`M${x - 53} ${y - 28}A60 60 0 0 1 ${x - 24} ${y - 55}`, "#fff", 4.5, `opacity=".85"`), pos = [[-36, -30, 20], [-4, -44, -30], [32, -30, 50], [-46, 4, 80], [-16, -14, 10], [16, -10, -40], [46, 4, 70], [-32, 32, -20], [0, 18, 35], [30, 28, -10], [-4, 48, 5]], res = [5, 9];
      const sett = (x, y, f) => pos.map(([a, b, w], i) => f(i)(x + a, y + b, w)).join(""), pille = (x, y, w) => flytt(x, y, `<rect x="-17" y="-8" width="34" height="16" rx="8" fill="#fff" stroke="#55536b" stroke-width="1.7"/><path d="M0-8H9A8 8 0 0 1 9 8H0Z" fill="${lodd(h, "#3aa38f")}" stroke="#1c6f60" stroke-width="1.7"/><path d="M-10-3.5H8" stroke="#fff" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>`, w), p = "#5b5a96";
      return h.pynt(sk(98, 100) + sk(292, 100) + sk(98, 290) + sk(292, 290) + pil(174, 100, 214, 100, p, 3.8) + pil(218, 166, 154, 218, p, 3.8) + pil(174, 290, 214, 290, p, 3.8)) +
        h.d("vanlig", pos.map(([a, b, w], i) => res.includes(i) ? "" : v(98 + a, 100 + b, w)).join("")) + h.d("motst", res.map(i => m(98 + pos[i][0], 100 + pos[i][1], pos[i][2])).join("")) +
        h.pynt(pos.map(([a, b, w], i) => res.includes(i) ? "" : d(292 + a, 100 + b, w)).join("")) + h.d("overlever", res.map(i => m(292 + pos[i][0], 100 + pos[i][1], pos[i][2])).join("")) + h.d("medisin", pille(352, 44, -28) + pille(372, 70, 40)) +
        h.d("overlever", [[-14, -12, 30], [18, -4, -40], [-4, 22, 5], [-32, 14, 70]].map(([a, b, w]) => m(98 + a, 290 + b, w)).join("")) + h.d("former", sett(292, 290, () => m));
    }
  });

  // Sau sett fra siden, (0, 0) midt på kroppen. f er fargen på ansikt og bein
  const sau = (h, { f = "#f3e4d3", ull = "#fbf6ea" } = {}) => {
    const m = h.mork(f, .4), u = h.mork(ull, .34), bein = (x, m2) => `<path d="M${x - 3.5} 14V36Q${x} 39 ${x + 3.5} 36V14Z" fill="${m2 ? h.mork(f, .16) : f}" stroke="${m}" stroke-width="1.2" stroke-linejoin="round"/><path d="M${x - 3.8} 34.5V37.5Q${x} 39.5 ${x + 3.8} 37.5V34.5Z" fill="#4b4038"/>`;
    return bein(-13, 1) + bein(17, 1) + bein(-19) + bein(11) + `<path d="${glatt(ring(-2, 2, 29, 19, 20, (v, i) => i % 2 ? 1.05 : .95))}" fill="${husk(h, "ull" + ull, () => h.rad([h.lys(ull, .6), ull, h.mork(ull, .2)], { x: .38, y: .26, r: .8 }))}" stroke="${u}" stroke-width="1.6"/>` + strek("M-20-4q4-4 8 0M-8-9q4-4 8 0M4-3q4-4 8 0M-14 8q4-4 8 0M-1 5q4-4 8 0M-24 4q3-3 6 0", u, 1.3, `opacity=".55"`) +
      `<path d="M22-20C28-26 37-24 41-16C45-9 48-3 44 0C39 4 30 1 26-5C22-10 19-16 22-20Z" fill="${kule(h, f)}" stroke="${m}" stroke-width="1.5" stroke-linejoin="round"/><path d="M24-16C17-19 12-16 10-11C16-9 21-10 25-13Z" fill="${h.mork(f, .1)}" stroke="${m}" stroke-width="1.3" stroke-linejoin="round"/><path d="${glatt(ring(26, -21, 8, 6, 9, (v, i) => i % 2 ? 1.12 : .92))}" fill="${ull}" stroke="${u}" stroke-width="1.2"/><circle cx="34" cy="-13" r="2" fill="#1d1a2f"/><circle cx="33.4" cy="-13.7" r=".7" fill="#fff"/><path d="M41-3.5Q43-3 44.5-4.5M36 0Q39 1 41-1" fill="none" stroke="${m}" stroke-width="1.2" stroke-linecap="round"/>`;
  };
  bilde("kloning", {
    navn: "Kloning av et dyr", b: 390, h: 382, bunn: "gress",
    deler: {
      a: ["dyret som skal kopieres", [50, 48], [8, 18, "start"], "Den første klonen av et voksent pattedyr var en sau i 1996."], b: ["dyr som gir eggcelle", [340, 48], [382, 18, "end"], "Fra dette dyret brukes bare eggcellen, ikke kjernen."],
      kropp: ["kroppscelle", [58, 148], [8, 200, "start"], "En vanlig celle fra kroppen. Kjernen har alt arvestoffet."], egg: ["eggcelle uten kjerne", [330, 148], [382, 200, "end"], "Kjernen blir tatt ut, så eggcellen mangler arvestoff i kjernen."],
      sam: ["kjernen settes inn", [195, 162], [195, 112, "middle"], "Eggcellen får kjernen fra kroppscellen og begynner å dele seg."], klump: ["cellene\ndeler seg", [56, 296], [56, 354, "middle"], "Egget deler seg, helt som et vanlig befruktet egg."], foster: ["ny mor", [178, 300], [186, 370, "middle"], "Den lille klumpen av celler settes inn i livmoren til et tredje dyr, som bærer fram lammet."],
      klon: ["klon", [326, 312], [330, 370, "middle"], "Lammet har samme arvestoff i cellekjernene som dyret som ble kopiert, og ikke som moren som bar det fram."]
    },
    tegn: h => {
      const lyst = { f: "#f7e3cf" }, morkt = { f: "#4a4048" }, p = "#4c6a3a", kj = (x, y, r, f) => perle(h, x, y, r, f, 1.5) + `<circle cx="${x + r * .25}" cy="${y + r * .25}" r="${rd(r * .36)}" fill="${h.mork(f, .35)}"/>`, egg = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r + 5}" fill="#fff" fill-opacity=".75" stroke="#b9a5d6" stroke-width="1.5"/><circle cx="${x}" cy="${y}" r="${r}" fill="${h.rad(["#fffdf6", "#fdeccb", "#eec58c"], { x: .4, y: .34, r: .74 })}" stroke="#b07a34" stroke-width="1.7"/>`, A = "#e2574c", B = "#7e8496";
      const morula = [[-10, -8], [8, -10], [-14, 7], [14, 6], [0, 13], [0, 0]].map(([a, b]) => `<circle cx="${56 + a}" cy="${284 + b}" r="10.5" fill="${kule(h, "#fbd9a0")}" stroke="#b07a34" stroke-width="1.3"/>` + perle(h, 56 + a + 1, 284 + b + 1, 3.4, A, .9)).join("");
      return h.pynt(`<rect width="390" height="382" fill="#fff" opacity=".55"/>` + pil(56, 104, 56, 122, p, 3.4) + pil(334, 104, 334, 122, p, 3.4) + pil(88, 152, 150, 160, p, 3.4) + pil(302, 152, 240, 160, p, 3.4) + pil(170, 192, 84, 254, p, 3.4, .06) + pil(92, 286, 124, 286, p, 3.4) + pil(252, 290, 280, 290, p, 3.4)) +
        h.d("a", flytt(50, 62, sau(h, lyst), 0, 1)) + h.d("b", flytt(340, 62, `<g transform="scale(-1 1)">${sau(h, morkt)}</g>`)) + h.d("kropp", rundcelle(h, 56, 152, 25, { f: "#e58a62", kf: A })) +
        h.d("egg", egg(334, 152, 26) + `<circle cx="334" cy="152" r="9" fill="#fff" fill-opacity=".6" stroke="${B}" stroke-width="1.6" stroke-dasharray="3 3"/>` + strek("M352 134L366 122", "#5b6480", 1.6) + kj(370, 118, 8, B)) +
        h.d("sam", egg(195, 162, 27) + kj(195, 164, 10.5, A)) + h.d("klump", morula) + h.d("foster", flytt(182, 288, sau(h, { f: "#8f6b4c" }), 0, 1.25) + `<circle cx="176" cy="298" r="17" fill="#fff" fill-opacity=".85" stroke="#b9a5d6" stroke-width="1.6"/>` + flytt(176, 298, `<g transform="translate(-56 -284)">${morula}</g>`, 0, .52)) + h.d("klon", flytt(326, 302, sau(h, lyst), 0, .82));
    }
  });

  /* ---------- Cellens liv og død ---------- */
  bilde("celledod", {
    navn: "Programmert celledød (apoptose)", b: 390, h: 336, bunn: "varm",
    deler: {
      frisk: ["cellen får signal", [62, 78], [66, 160, "middle"], "Cellen er gammel, skadet eller ikke lenger nødvendig. Da får den beskjed om å dø på en ryddig måte."],
      krymp: ["cellen krymper", [195, 78], [195, 160, "middle"], "Arvestoffet pakkes sammen og klippes opp."],
      biter: ["deles i små pakker", [322, 78], [318, 160, "middle"], "Hver bit har membran rundt seg, så ingenting lekker ut og skader naboene."],
      spis: ["blir spist", [130, 252], [116, 328, "middle"], "En hvit blodcelle, en makrofag, spiser bitene. Stoffene brukes om igjen."],
      ny: ["en ny celle tar plassen", [318, 252], [300, 328, "middle"], "Slik fornyes kroppen hele tiden. Millioner av celler blir byttet ut hvert sekund."]
    },
    tegn: (h, o) => {
      const p = "#8a5d3a", mt = mito(h), bit = (x, y, r, k = 1) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${husk(h, "bit", () => h.rad(["#fff7ea", "#fbd9b4", "#eea878"], { x: .38, y: .32, r: .75 }))}" stroke="${h.mork(K.membran, .14)}" stroke-width="1.7"/>` + (k ? `<circle cx="${x + r * .1}" cy="${y + r * .1}" r="${rd(r * .42)}" fill="${kule(h, "#5d4699")}"/>` : "");
      const mak = "M58 262C44 250 40 226 58 214C64 200 84 204 92 200C108 190 128 196 134 208C146 210 158 206 166 214C172 222 164 230 154 230C146 232 144 238 148 244C156 246 170 246 172 256C172 266 160 268 150 266C146 280 128 292 108 288C92 296 70 290 64 278C58 276 58 268 58 262Z";
      return h.pynt(pil(114, 84, 138, 84, p, 3.6) + pil(248, 84, 270, 84, p, 3.6) + pil(322, 176, 222, 214, p, 3.6, -.1) + pil(212, 252, 256, 252, p, 3.6)) +
        h.d("frisk", rundcelle(h, 62, 82, 44, { fro: 3, kj: .4 }) + mt(36, 66, 40, .34) + mt(38, 102, -30, .34) + mt(88, 58, -40, .34) + flytt(100, 34, `<path d="M4-20L-9 2H-1L-5 17L10-6H2Z" fill="#ffcf33" stroke="#9a7300" stroke-width="1.7" stroke-linejoin="round"/>`, 24)) +
        h.d("krymp", rundcelle(h, 195, 84, 32, { fro: 8, u: .09, kj: .3 }).replace(/<g transform[^]*$/, "") + [[186, 76, 7], [201, 80, 6], [192, 92, 6.5], [206, 94, 4.5]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${kule(h, "#5d4699")}" stroke="#3b2a72" stroke-width="1"/>`).join("") + bit(228, 66, 7, 0) + bit(168, 106, 6, 0)) +
        h.d("biter", bit(306, 70, 15) + bit(336, 62, 11) + bit(328, 92, 14) + bit(302, 102, 9, 0) + bit(354, 84, 9) + bit(350, 108, 7, 0)) +
        h.d("spis", `<path d="${mak}" fill="${h.rad(["#ffffff", "#e3e7f8", "#b3bbe0"], { x: .38, y: .32, r: .78 })}" stroke="#7f86b5" stroke-width="2.2" stroke-linejoin="round"/>` + flytt(88, 250, `<path d="M-18-4C-16-18 8-20 14-8C18 2 10 6 4 2C-2 2-2 12-8 12C-16 12-20 6-18-4Z" fill="${kule(h, K.kjerne)}" stroke="#5a3f94" stroke-width="1.5"/>`) + `<circle cx="122" cy="222" r="13" fill="#fff" fill-opacity=".8" stroke="#7f86b5" stroke-width="1.2"/>` + bit(122, 222, 9) + `<circle cx="118" cy="266" r="11" fill="#fff" fill-opacity=".8" stroke="#7f86b5" stroke-width="1.2"/>` + bit(118, 266, 7.5, 0) + bit(162, 239, 9) + bit(192, 226, 11) + bit(194, 254, 7, 0)) +
        h.d("ny", rundcelle(h, 318, 252, 42, { fro: 11, kj: .4 }) + mt(292, 238, 60, .34) + mt(338, 280, 0, .34) + mt(344, 230, 40, .34));
    }
  });

  bilde("kreft", {
    navn: "Slik oppstår kreft", b: 390, h: 340, bunn: "kropp",
    deler: {
      frisk: ["friske celler", [36, 130], [6, 40, "start"], "Friske celler deler seg bare når kroppen trenger nye celler."],
      skade: ["celle med skadet DNA", [108, 134], [128, 80, "middle"], "Flere skader i genene som styrer celledelingen kan gjøre at cellen ikke stopper å dele seg."],
      svulst: ["svulst", [262, 110], [262, 22, "middle"], "Cellene deler seg uten stopp og blir til en klump."],
      are: ["blodåre", [60, 282], [6, 330, "start"], "Svulsten får nye blodårer til å vokse inn, så den får oksygen og næring."],
      spre: ["celler som sprer seg", [296, 284], [384, 330, "end"], "Løsner kreftceller og følger blodet, kan de lage nye svulster andre steder. Det heter metastaser."],
      hinne: ["grensen til\nvevet under", [150, 190], [6, 222, "start"], "Vokser cellene gjennom denne grensen, regnes svulsten som ondartet."]
    },
    tegn: (h, o) => {
      const liv = h.anim && !merket(o), fr = (x, s = 0) => `<path d="M${x - 15} 112Q${x} 105 ${x + 15} 112V178Q${x} 183 ${x - 15} 178Z" fill="${husk(h, "epi", () => h.lin(["#fff3e6", "#fbd8bd", "#f0b08c"]))}" stroke="#b9694a" stroke-width="1.6" stroke-linejoin="round"/><ellipse cx="${x}" cy="158" rx="7.5" ry="9" fill="${kule(h, K.kjerne)}" stroke="#5a3f94" stroke-width="1.2"/>`;
      const r = slump(12), kc = (x, y, R, i) => figur(h, "kc" + i % 7, () => `<path d="${klump(slump(20 + i % 7), 0, 0, 13, 12, 9, .13)}" fill="${h.rad(["#f3dcec", "#d79ac0", "#a75f8f"], { x: .38, y: .3, r: .78 })}" stroke="#6d2f5c" stroke-width="1.6"/><path d="${klump(slump(60 + i % 7), 1, 1, 7.3, 6.8, 8, .16)}" fill="${kule(h, "#5d2f7e")}" stroke="#3a1a55" stroke-width="1"/>`)(x, y, (i * 47) % 50 - 25, rd(R / 13));
      const T = []; for (let i = 0; i < 46; i++) { const a = i * 2.4, d = 9.3 * Math.sqrt(i); T.push([264 + d * cos(a) * 1.05, 134 + d * sin(a) * 1.12]); } T.sort((a, b) => a[1] - b[1]);
      const aare = "M-10 262C60 252 120 272 190 264S320 250 400 262V306C320 296 260 310 190 308S60 298-10 306Z", gr = "M230 262C226 240 238 226 232 206M286 258C290 240 282 226 290 208M258 262C262 248 254 236 260 218";
      return h.pynt(`<path d="M-10 182C60 188 120 184 196 186C214 188 226 200 244 206C262 212 288 210 304 200C316 190 330 186 400 184V262H-10Z" fill="${h.lin(["#fbdcd0", "#f5c4b4"])}"/>` + strek("M20 214q12-6 24 0M96 236q12-6 24 0M160 216q12-6 24 0M340 222q12-6 24 0M36 244q12-6 24 0", "#dd9684", 1.7, `opacity=".7"`)) +
        h.d("are", strek(gr, "#8e2424", 10) + strek(gr, "#e2574c", 7) + `<path d="${aare}" fill="${h.lin(["#f08a7c", "#d8453d", "#a82b2a"])}" stroke="#7d1a1c" stroke-width="2.2"/>` + strek("M-6 270C60 260 120 280 190 272S320 258 396 270", "#fff", 3, `opacity=".45"`) + [[30, 284, 10], [84, 278, -14], [140, 294, 20], [196, 284, 0], [236, 294, -20], [352, 278, 10]].map(([x, y, v]) => blodcelle(h, x, y, 11, v)).join("")) +
        h.d("hinne", strek("M-10 185C60 189 120 185 196 187M322 188C340 186 360 187 400 186", "#b98a2e", 5) + strek("M-10 184C60 188 120 184 196 186M322 187C340 185 360 186 400 185", "#f3d68a", 2.4)) +
        h.d("frisk", [6, 38, 70, 138, 170, 356, 388].map(x => fr(x)).join("")) + h.d("skade", `<path d="M92 110Q108 101 124 110V178Q108 184 92 178Z" fill="${husk(h, "kc2", () => h.lin(["#f8e4f0", "#e0a9cb", "#b56f9d"]))}" stroke="#6d2f5c" stroke-width="1.9"/><path d="${klump(slump(3), 108, 150, 10.5, 12, 8, .12)}" fill="${kule(h, "#5d2f7e")}" stroke="#3a1a55" stroke-width="1.2"/>` + flytt(108, 126, `<path d="M3-13L-6 1H-1L-3 11L7-4H1Z" fill="#ffcf33" stroke="#9a7300" stroke-width="1.4" stroke-linejoin="round"/>`)) +
        h.d("svulst", T.map(([x, y], i) => kc(rd(x), rd(y), 11.5 + r() * 2.5, i)).join("")) + h.d("spre", kc(270, 238, 9, 91) + `<g class="${liv ? "b-flyt" : ""}" style="--v:4s;--ax:10px;--ay:1px">${kc(296, 280, 10, 92) + kc(322, 288, 8.5, 93)}</g>`) + h.pynt(pil(336, 272, 372, 274, "#fff", 3));
    }
  });

  bilde("endosymbiose", {
    navn: "Slik fikk cellene mitokondrier og kloroplaster", b: 390, h: 388, bunn: "hav",
    deler: {
      vert: ["stor celle", [60, 68], [70, 190, "middle"], "En av forfedrene til alle dyr, planter og sopper."],
      bakt: ["bakterie som\nbruker oksygen", [206, 62], [222, 24, "middle"], "Den kunne få mye energi ut av maten ved hjelp av oksygen."],
      mito: ["mitokondrie", [332, 130], [312, 190, "middle"], "Bakterien ble ikke fordøyd, men ble boende. Over lang tid ble den til mitokondrier. De har fortsatt eget DNA."],
      cyano: ["cyanobakterie", [212, 246], [250, 214, "middle"], "En bakterie som kan drive fotosyntese."],
      kloro: ["kloroplast", [340, 282], [312, 380, "middle"], "Cyanobakterien ble til kloroplaster. Slik oppsto algene, og senere plantene."],
      dyr: ["celle med mitokondrier", [70, 300], [94, 380, "middle"], "Slike celler ble til dyr og sopp, og noen av dem tok opp enda en bakterie."]
    },
    tegn: h => {
      const mt = mito(h), kl = kloro(h), p = "#2f6a9c", B = figur(h, "aer", () => `<rect x="-19" y="-10" width="38" height="20" rx="10" fill="${h.lin(["#ffb18a", "#e8693c", "#a93f1c"])}" stroke="#7d2c10" stroke-width="1.7"/><rect x="-15" y="-6.5" width="30" height="13" rx="6.5" fill="#ffd9b8" opacity=".75"/>` + strek("M-9 1q4-6 8 0t8 0", "#8f4a86", 2) + strek("M-10-7.5H7", "#fff", 1.7, `opacity=".7"`)), Cy = figur(h, "cya", () => `<rect x="-21" y="-11" width="42" height="22" rx="11" fill="${h.lin(["#9fdc74", "#4ea83f", "#24702a"])}" stroke="#1d5421" stroke-width="1.7"/>` + strek("M-13-6.5H13M-16-2.2H16M-16 2.2H16M-13 6.5H13", "#1d5421", 1.5, `opacity=".65"`) + strek("M-7 0q3.5-4 7 0t7 0", "#e7c7ee", 2) + strek("M-12-8.5H8", "#fff", 1.7, `opacity=".6"`));
      const C = (x, y, r, fro, kx = 0, ky = 0) => `<path d="${klump(slump(fro), x, y, r * 1.06, r * .94, 12, .035)}" fill="${cellefyll(h)}" stroke="${h.mork(K.membran, .1)}" stroke-width="3"/>` + flytt(x + kx, y + ky, `<circle r="17" fill="${h.rad(["#f7f1fe", "#cdb6ee", "#9a7bd0"], { x: .38, y: .32, r: .76 })}" stroke="#6d50a8" stroke-width="2"/><circle cx="3" cy="3" r="5.5" fill="${kule(h, K.kjernelegeme)}"/>`);
      const G = (x, y, kx, ky) => `<path transform="translate(${x - 80} ${y - 102})" d="M112 50C124 56 134 61 150 62C170 63 181 72 177 83C173 91 160 87 150 84C134 80 121 89 121 102C121 115 134 124 150 120C160 117 173 113 177 121C181 132 170 141 150 142C134 143 124 148 112 154C84 166 40 158 24 124C12 92 34 48 76 42C90 40 102 44 112 50Z" fill="${cellefyll(h)}" stroke="${h.mork(K.membran, .1)}" stroke-width="3" stroke-linejoin="round"/>` + flytt(x + kx, y + ky, `<circle r="17" fill="${h.rad(["#f7f1fe", "#cdb6ee", "#9a7bd0"], { x: .38, y: .32, r: .76 })}" stroke="#6d50a8" stroke-width="2"/><circle cx="3" cy="3" r="5.5" fill="${kule(h, K.kjernelegeme)}"/>`);
      return h.d("vert", G(80, 102, -18, 0)) + h.d("bakt", B(152, 102, 0, .92) + B(208, 62, -30, .85)) + h.pynt(pil(200, 104, 232, 104, p, 4)) + h.pynt(C(312, 100, 60, 5, -14, -6)) + h.d("mito", mt(334, 128, -24, .62) + mt(338, 76, 30, .56) + mt(286, 134, 20, .5)) +
        h.pynt(pil(256, 160, 130, 226, p, 4, .05)) + h.d("dyr", G(84, 290, -22, 4) + mt(80, 330, 6, .5) + mt(64, 256, -20, .5)) + h.d("cyano", Cy(156, 290, 0, .9) + Cy(214, 250, 30, .85)) + h.pynt(pil(204, 292, 234, 292, p, 4)) + h.pynt(C(312, 290, 62, 9, -16, -4) + mt(300, 334, 8, .5) + mt(280, 252, -24, .46)) + h.d("kloro", kl(340, 268, 40, .66) + kl(342, 312, -30, .66));
    }
  });

  // Proteinbygging: ribosomet leser tre og tre baser. Endringen viser hva en mutasjon kan gjøre
  const GENER = { nei: "AUGGCUCAUGGUAAAUUUUAA", punkt: "AUGGCUCUUGGUAAAUUUUAA", stopp: "AUGGCUCAUGGUUAAUUUUAA", borte: "AUGCUCAUGGUAAAUUUUAAG" }, byggP = o => { const g = GENER[o.endring], ut = []; for (let i = 0; i + 2 < g.length; i += 3) { const a = KODE[g.slice(i, i + 3)]; ut.push([g.slice(i, i + 3), a]); if (a === "Stopp") break; } return ut; }, MUT = { nei: -1, punkt: 7, stopp: 12, borte: 3 };
  sim("proteinbygging", {
    navn: "Fra RNA til protein, og hva en mutasjon gjør", b: 390, h: 300, bunn: "varm",
    styr: { endring: ["Endring i genet", { nei: "ingen", punkt: "én base byttet", stopp: "byttet til stopp", borte: "én base borte" }] }, start: { endring: "nei" }, tid: o => byggP(o).length * 2 + 1,
    verdi: o => ({ antall: byggP(o).filter(x => x[1] !== "Stopp").length }),
    les: (o, t) => { const P = byggP(o), i = Math.min(P.length - 1, Math.floor(t / 2)), n = P.slice(0, i + 1).filter(x => x[1] !== "Stopp"); return [["Kodon", P[i][0]], ["Betyr", P[i][1] === "Stopp" ? "stopp, proteinet er ferdig" : P[i][1]], ["Protein", n.map(x => x[1]).join("–")]]; },
    tegn: (h, o, t) => {
      const g = GENER[o.endring], P = byggP(o), i = Math.min(P.length - 1, Math.floor(t / 2)), k = klem((t - i * 2) / .7, 0, 1), e = k * k * (3 - 2 * k), w = 16.5, x0 = 30, y = 236, KX = j => x0 + (j * 3 + 1) * w, slutt = P[i][1] === "Stopp", rx = lerp(i ? KX(i - 1) : KX(0) - 40, KX(i), e), m = MUT[o.endring], A = P.slice(0, i + 1).filter(x => x[1] !== "Stopp"), anti = P[i][0].split("").map(b => ({ A: "U", U: "A", G: "C", C: "G" }[b])).join("");
      const fasit = byggP({ endring: "nei" }), rekke = A.map(([, a], j) => { const annet = fasit[j] && fasit[j][1] !== a; return (j ? strek(`M${40 + (j - 1) * 46} 36H${40 + j * 46}`, "#6b6b78", 3.4) : "") + (annet ? `<circle cx="${40 + j * 46}" cy="36" r="20.5" fill="none" stroke="#d23f3a" stroke-width="2.6" stroke-dasharray="5 3"/>` : ""); }).join("") + A.map(([, a], j) => amino(h, 40 + j * 46, 36, a, j === A.length - 1 ? rd(9 + 6 * e) : 15).replace(/<text/, j === A.length - 1 && e < .8 ? `<text opacity="0"` : "<text")).join("");
      return `<rect x="10" y="8" width="370" height="56" rx="16" fill="#fff" opacity=".7"/>${rekke}` + `<g transform="translate(${rd(rx - KX(0))} 0)"><path d="M${KX(0) - 62} 172C${KX(0) - 68} 122 ${KX(0) - 38} 92 ${KX(0)} 92S${KX(0) + 68} 122 ${KX(0) + 62} 172C${KX(0) + 60} 190 ${KX(0) + 50} 194 ${KX(0) + 40} 194H${KX(0) - 40}C${KX(0) - 50} 194 ${KX(0) - 60} 190 ${KX(0) - 62} 172Z" fill="${h.rad(["#e5dcf6", "#c3b3e3", "#9080bd"], { x: .34, y: .26, r: .85 })}" stroke="#54407f" stroke-width="2.2"/><path d="M${KX(0) - 52} 246Q${KX(0) - 54} 234 ${KX(0) - 44} 234H${KX(0) + 44}Q${KX(0) + 54} 234 ${KX(0) + 52} 246C${KX(0) + 46} 268 ${KX(0) + 24} 274 ${KX(0)} 274S${KX(0) - 46} 268 ${KX(0) - 52} 246Z" fill="${h.lin(["#cdbfe8", "#a897d2", "#8371b3"])}" stroke="#54407f" stroke-width="2.2"/></g>` +
        (o.endring === "borte" ? `<path d="M${rd(x0 + 2.5 * w)} 212L${rd(x0 + 2.5 * w - 9)} 196H${rd(x0 + 2.5 * w + 9)}Z" fill="#ffd23f" stroke="#c98a00" stroke-width="1.8" stroke-linejoin="round"/>` : m >= 0 ? `<rect x="${rd(x0 + m * w - 10)}" y="200" width="20" height="42" rx="6" fill="#ffd23f" stroke="#c98a00" stroke-width="1.8"/>` : "") + ror(h, `M${x0 - 14} ${y + 3}H${rd(x0 + g.length * w - 4)}`, K.rna, 6) + [...g].map((b, j) => flytt(rd(x0 + j * w), y - 3, base(h, b, 0, 0, -1), 0, .6)).join("") + P.map(([, a], j) => `<path d="M${rd(KX(j) - 22)} ${y + 10}v5h44v-5" fill="none" stroke="${a === "Stopp" ? "#d23f3a" : j === i ? "#c9552f" : "#54407f"}" stroke-width="${j === i ? 3 : 1.7}" stroke-linejoin="round"/>`).join("") +
        (slutt ? flytt(KX(i), 164, `<path d="M-8-18H8L18-8V8L8 18H-8L-18 8V-8Z" fill="${kule(h, "#e2574c")}" stroke="#fff" stroke-width="3" opacity="${rd(e)}"/><path d="M-7 0H7" stroke="#fff" stroke-width="4.5" stroke-linecap="round" opacity="${rd(e)}"/>`) : `<g opacity="${rd(.25 + .75 * e)}">${trna(h, rd(KX(i) + (1 - e) * 46), rd(y - 30 - (1 - e) * 26), anti, "")}${amino(h, rd(KX(i) + (1 - e) * 46), rd(y - 136 - (1 - e) * 26), P[i][1])}</g>`) + tekst(8, y + 8, "5′", { s: 14, f: "#8f3f8f", halo: "#fff" }) + tekst(384, y + 8, "3′", { s: 14, f: "#8f3f8f", halo: "#fff", a: "end" });
    }
  });
})();
