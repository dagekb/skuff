/* ============================================================
   Stjernereisen: figurer og animasjon

   F.* gir ferdige SVG-figurer som tekst (virker også i Node).
   A.* legger en animasjon rundt et stykke SVG. Alle animasjoner
   starter når figuren vises, og ender i ferdig tilstand, så en
   figur uten animasjon (redusert bevegelse) er like riktig.

   Tidene er i sekunder: d = når den starter, v = hvor lenge.
   ============================================================ */
const FARGE = { rod: "#ff5a45", bla: "#3b82f6", gronn: "#22a559", oransje: "#ff9a1f", lilla: "#8b5cf6", rosa: "#ec4899", gul: "#ffd23f", turkis: "#1fb5a8", graa: "#9a96b0", brun: "#a56a3a", ink: "var(--ink)", papir: "var(--kort)" };
const FREK = ["rod", "bla", "gronn", "oransje", "lilla", "turkis", "rosa", "gul"];
const fv = f => FARGE[f] || f || FARGE.ink;
// Farget tekst: mørkere på lyse kort (--t-… i stil.css), ellers vanlig farge
const tf = f => /^(rod|bla|gronn|oransje|lilla|rosa|turkis|graa|gul|brun)$/.test(f) ? `var(--t-${f},${FARGE[f]})` : fv(f);
const rd = x => Math.round(x * 100) / 100;

const A = {
  inn: (s, d = 0, v = .5) => `<g class="a-inn" style="--d:${rd(d)}s;--v:${v}s">${s}</g>`,                  // spretter fram
  ut: (s, d = 0, v = .5) => `<g class="a-ut" style="--d:${rd(d)}s;--v:${v}s">${s}</g>`,                    // toner bort
  vis: (s, d = 0, v = .5) => `<g class="a-vis" style="--d:${rd(d)}s;--v:${v}s">${s}</g>`,                  // toner inn
  // Flytter seg fra (fra) til (til), målt fra der det er tegnet.
  flytt: (s, { fra = [0, 0], til = [0, 0], d = 0, v = .9 } = {}) => `<g class="a-flytt" style="--fx:${fra[0]}px;--fy:${fra[1]}px;--tx:${til[0]}px;--ty:${til[1]}px;--d:${rd(d)}s;--v:${v}s">${s}</g>`,
  puls: (s, d = 0, ganger = 3) => `<g class="a-puls" style="--d:${rd(d)}s;--n:${ganger}">${s}</g>`,
  rist: (s, d = 0) => `<g class="a-rist" style="--d:${rd(d)}s">${s}</g>`,
  voks: (s, retning = "opp", d = 0, v = .8) => `<g class="a-voks-${retning}" style="--d:${rd(d)}s;--v:${v}s">${s}</g>`,   // opp | hoyre | midt
  snu: (s, { fra = 0, til = 360, x = 0, y = 0, d = 0, v = 1.5 } = {}) => `<g class="a-snu" style="--fra:${fra}deg;--til:${til}deg;transform-origin:${x}px ${y}px;--d:${rd(d)}s;--v:${v}s">${s}</g>`,
  // Tegner en strek. Ta med hele elementet: A.tegn('<path d="…" stroke="…"/>')
  tegn: (s, d = 0, v = 1) => s.replace(/<(path|line|circle|polyline|polygon|rect|ellipse)\b([^>]*)/g, (_, t, r) => /dasharray/.test(r) ? `<${t} class="a-vis" style="--d:${rd(d)}s;--v:${v}s"${r}` : `<${t} pathLength="1" class="a-tegn" style="--d:${rd(d)}s;--v:${v}s"${r}`),
  // Viser flere figurer etter hverandre i samme ruta: [[svg, sekunder], …]. Den siste blir stående.
  rekke: l => { let t = 0; return l.map(([s, v], i) => { const inn = t; t += v || 1.5; return i === l.length - 1 ? A.vis(s, inn, .3) : `<g class="a-bilde" style="--d:${rd(inn)}s;--v:${v || 1.5}s">${s}</g>`; }).join(""); }
};

const F = {
  svg: (b, h, inni, { alt = "", maks } = {}) => `<svg viewBox="0 0 ${rd(b)} ${rd(h)}" class="fig" style="max-width:${maks || Math.max(b, 160)}px" ${alt ? `role="img" aria-label="${escT(alt)}"` : `aria-hidden="true"`}>${inni}</svg>`,
  tx: (x, y, t, { s = 20, f = "ink", a = "middle", v = 700, k = "" } = {}) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${tf(f)}" class="${k}">${escT(typeof t === "number" ? tall(t) : t)}</text>`,
  linje: (x1, y1, x2, y2, { f = "ink", b = 3, stiplet = false, pil = false } = {}) => {
    let p = "";
    if (pil) { const v = Math.atan2(y2 - y1, x2 - x1), l = 7 + b * 1.8, q = w => `${rd(x2 - l * Math.cos(v + w))} ${rd(y2 - l * Math.sin(v + w))}`; p = `<path d="M${rd(x2)} ${rd(y2)}L${q(.45)}L${q(-.45)}z" fill="${fv(f)}"/>`; }
    return `<line x1="${rd(x1)}" y1="${rd(y1)}" x2="${rd(x2)}" y2="${rd(y2)}" stroke="${fv(f)}" stroke-width="${b}" stroke-linecap="round" ${stiplet ? `stroke-dasharray="${b * 2.4} ${b * 2.4}"` : ""}/>${p}`;
  },
  bue: (x1, y1, x2, y2, hoyde, { f = "rod", b = 3, pil = true } = {}) => {
    const mx = (x1 + x2) / 2, my = Math.min(y1, y2) - hoyde, v = Math.atan2(y2 - my, x2 - mx), sp = (u, l) => `${rd(x2 - l * Math.cos(v + u))} ${rd(y2 - l * Math.sin(v + u))}`;
    return `<path d="M${rd(x1)} ${rd(y1)}Q${rd(mx)} ${rd(my)} ${rd(x2)} ${rd(y2)}" fill="none" stroke="${fv(f)}" stroke-width="${b}" stroke-linecap="round"/>` + (pil ? `<path d="M${rd(x2)} ${rd(y2)}L${sp(.42, 12)}L${sp(-.42, 12)}z" fill="${fv(f)}"/>` : "");
  },
  smil: (x, y, r = 14, f = "gul") => `<g transform="translate(${x} ${y})"><circle r="${r}" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2.5"/><circle cx="${-r * .35}" cy="${-r * .15}" r="${r * .13}" fill="#1d1a2f"/><circle cx="${r * .35}" cy="${-r * .15}" r="${r * .13}" fill="#1d1a2f"/><path d="M${-r * .4} ${r * .3}Q0 ${r * .75} ${r * .4} ${r * .3}" fill="none" stroke="#1d1a2f" stroke-width="2.5" stroke-linecap="round"/></g>`,

  /* ---- Ord og tekst ---- */
  // Store ord der deler har egen farge: F.ord([["k","rod"],["att"]]) eller F.ord("katt"). anim: kommer én og én.
  ord: (deler, { s = 54, anim = false, under } = {}) => {
    const l = (typeof deler === "string" ? [[deler]] : deler.map(d => Array.isArray(d) ? d : [d])), br = t => [...t].reduce((n, c) => n + (/[ijlt.,!'|]/i.test(c) ? .34 : /[mwæ]/i.test(c) ? .88 : c === " " ? .3 : /[A-ZÆØÅ]/.test(c) ? .66 : .56), 0) * s;
    let x = 14, ut = "";
    l.forEach(([t, f], i) => { const w = br(t), g = `<text x="${rd(x)}" y="${rd(s * 1.05)}" font-size="${s}" font-weight="800" fill="${fv(f)}" textLength="${rd(w)}" lengthAdjust="spacingAndGlyphs" style="white-space:pre" xml:space="preserve">${escT(t)}</text>`; ut += anim ? A.inn(g, i * .45) : g; x += w + 1; });
    if (under) ut += `<text x="${rd(x / 2 + 7)}" y="${rd(s * 1.05 + 32)}" font-size="20" font-weight="600" text-anchor="middle" fill="var(--svak)">${escT(under)}</text>`;
    return F.svg(x + 14, s * 1.4 + (under ? 30 : 0), ut, { alt: l.map(d => d[0]).join(""), maks: Math.min(560, x + 14) });
  },
  // Brikker på rad: F.brikker(["k","a","tt"], {farger, anim})
  brikker: (l, { farger = [], anim = true, s = 34, plass = 8 } = {}) => {
    let x = 6, ut = "";
    l.forEach((t, i) => { const w = Math.max(s * 1.5, String(t).length * s * .6 + 24), g = `<rect x="${rd(x)}" y="6" width="${rd(w)}" height="${s * 1.7}" rx="12" fill="${fv(farger[i] || FREK[i % 6])}" stroke="#1d1a2f" stroke-width="3"/><text x="${rd(x + w / 2)}" y="${rd(s * 1.7 / 2 + 6 + s * .34)}" font-size="${s}" font-weight="800" text-anchor="middle" fill="${/^(gul|#ffd23f)$/.test(farger[i] || FREK[i % 6]) ? "#1d1a2f" : "#fff"}">${escT(t)}</text>`; ut += anim ? A.inn(g, i * .4) : g; x += w + plass; });
    return F.svg(x, s * 1.7 + 14, ut, { alt: l.join(" "), maks: Math.min(620, x) });
  },
  // Stort bilde av ett eller flere emoji: F.emoji("🐟", 5)
  emoji: (e, n = 1, { s = 44, per = 5, anim = true, kryss = 0 } = {}) => {
    const p = Math.min(per, n), rader = Math.ceil(n / per); let ut = "";
    for (let i = 0; i < n; i++) { const x = (i % per) * (s * 1.2) + s * .7, y = Math.floor(i / per) * (s * 1.25) + s; const g = `<text x="${rd(x)}" y="${rd(y)}" font-size="${s}" text-anchor="middle">${e}</text>`; ut += anim ? A.inn(g, i * .12) : g; if (i >= n - kryss) ut += A.tegn(`<path d="M${rd(x - s * .5)} ${rd(y - s * .8)}l${s} ${s * .95}" stroke="${FARGE.rod}" stroke-width="5" stroke-linecap="round" fill="none"/>`, n * .12 + (i - n + kryss) * .25, .3); }
    return F.svg(p * s * 1.2 + s * .2, rader * s * 1.25 + 10, ut, { alt: n + (n === 1 ? " stykk" : " stykker"), maks: Math.min(480, p * s * 1.2 + s * .2) });
  },

  /* ---- Tall ---- */
  // merk: [tall eller [tall, farge, tekst]], hopp: [[fra, til, "+3", farge]], vis: hvert hvilket tall som skrives, skjul: [tall som vises som ?]
  // Margen på hver side: 24, men mer når tallene i endene er lange («500 000»)
  tallinjemarg: ({ fra = 0, til = 10, steg = 1, vis = steg, fmt = tall }) => Math.max(24, ...[fra, til].filter(v => Math.abs(v / vis - Math.round(v / vis)) < 1e-6).map(v => Math.ceil(String(fmt(v)).replace(/[{}$]|\w+:/g, "").length * 4.6 + 3))),
  tallinje: ({ fra = 0, til = 10, steg = 1, vis = steg, merk = [], hopp = [], skjul = [], b = 460, fmt = tall, d = .3 } = {}) => {
    const ma = F.tallinjemarg({ fra, til, steg, vis, fmt }), x = v => ma + (v - fra) / (til - fra) * (b - 2 * ma), y = hopp.length ? 96 : 46; let ut = F.linje(10, y, b - 8, y, { pil: true });
    const n = Math.round((til - fra) / steg);
    for (let i = 0; i <= n; i++) { const v = Math.round((fra + i * steg) * 1e6) / 1e6, stor = Math.abs(v / vis - Math.round(v / vis)) < 1e-6; ut += F.linje(x(v), y - (stor ? 9 : 5), x(v), y + (stor ? 9 : 5), { b: 2.5 }); if (stor) ut += F.tx(x(v), y + 30, skjul.includes(v) ? "?" : fmt(v), { s: n / (vis / steg) > 14 ? 13 : 17, f: skjul.includes(v) ? "rod" : "ink" }); }
    hopp.forEach(([p, q, t, f], i) => { const h = Math.min(62, 26 + Math.abs(x(q) - x(p)) * .35); ut += A.tegn(F.bue(x(p), y - 10, x(q), y - 10, h, { f: f || "rod", pil: false }), d + i * .7, .6) + A.vis(F.bue(x(p), y - 10, x(q), y - 10, h, { f: f || "rod" }) + (t ? F.tx((x(p) + x(q)) / 2, y - 16 - h * .5, t, { s: 17, f: f || "rod" }) : ""), d + .5 + i * .7, .2); });
    merk.forEach((m, i) => { const [v, f, t] = Array.isArray(m) ? m : [m, "rod"]; ut += A.inn(`<circle cx="${rd(x(v))}" cy="${y}" r="8" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2.5"/>` + (t ? F.tx(x(v), y - 16, t, { s: 17, f }) : ""), d + hopp.length * .7 + i * .3); });
    return F.svg(b, y + 40, ut, { alt: "Tallinje", maks: Math.min(620, b * 1.2) });
  },
  // Tieramme: a røde og b blå prikker i rammer på ti
  tiramme: (a, b = 0, { d = .1, tomme = true } = {}) => {
    const n = a + b, R = Math.max(1, Math.ceil(n / 10)); let ut = "";
    for (let k = 0; k < R; k++) for (let i = 0; i < 10; i++) {
      const x = 8 + k * 176 + (i % 5) * 32, y = 8 + Math.floor(i / 5) * 32, j = k * 10 + i;
      if (tomme || j < n) ut += `<rect x="${x}" y="${y}" width="32" height="32" fill="var(--kort)" stroke="${FARGE.ink}" stroke-width="2.5"/>`;
      if (j < n) ut += A.inn(`<circle cx="${x + 16}" cy="${y + 16}" r="11" fill="${fv(j < a ? "rod" : "bla")}" stroke="#1d1a2f" stroke-width="2"/>`, d + j * .12 + (j >= a ? .4 : 0));
    }
    return F.svg(R * 176, 80, ut, { alt: `${a}${b ? " røde og " + b + " blå" : ""} prikker`, maks: R * 200 });
  },
  // Hundrere, tiere og enere som blokker (opp til 999)
  tierstaver: (n, { d = .1, anim = true, farger = ["gronn", "bla", "rod"] } = {}) => {
    const H = Math.floor(n / 100), t = Math.floor(n / 10) % 10, e = n % 10, c = 9; let x = 4, ut = "", k = 0;
    const inn = g => anim ? A.inn(g, d + k++ * .1) : g;
    const boks = (x, y, w, h, f) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="1.6"/>`;
    for (let i = 0; i < H; i++) { let g = boks(x, 8, c * 10, c * 10, farger[0]); for (let j = 1; j < 10; j++) g += `<path d="M${x + j * c} 8v${c * 10}M${x} ${8 + j * c}h${c * 10}" stroke="#1d1a2f" stroke-width=".7" opacity=".6"/>`; ut += inn(g); x += c * 10 + 7; }
    for (let i = 0; i < t; i++) { let g = boks(x, 8, c + 2, c * 10, farger[1]); for (let j = 1; j < 10; j++) g += `<path d="M${x} ${8 + j * c}h${c + 2}" stroke="#1d1a2f" stroke-width=".8" opacity=".7"/>`; ut += inn(g); x += c + 7; }
    if (t) x += 4;
    for (let i = 0; i < e; i++) ut += inn(boks(x + (i % 3) * 15, 86 - Math.floor(i / 3) * 15, 12, 12, farger[2]));
    if (e) x += Math.min(e, 3) * 15 + 4;
    return F.svg(Math.max(60, x), 104, ut, { alt: tall(n) + " med blokker", maks: Math.min(560, Math.max(60, x) * 1.7) });
  },
  // Rader og kolonner for ganging: 3 rader med 4
  rutenett: (rader, kol, { e, d = .1, f = "bla", tekst = true, s = 30 } = {}) => {
    let ut = "";
    for (let r = 0; r < rader; r++) { let g = ""; for (let k = 0; k < kol; k++) { const x = 34 + k * s, y = 30 + r * s; g += e ? `<text x="${x + s / 2}" y="${y + s * .8}" font-size="${s * .75}" text-anchor="middle">${e}</text>` : `<circle cx="${x + s / 2}" cy="${y + s / 2}" r="${s * .36}" fill="${fv(f)}" stroke="#1d1a2f" stroke-width="2"/>`; } ut += A.inn(g, d + r * .4); }
    if (tekst) ut += F.tx(34 + kol * s / 2, 21, kol, { s: 19, f: "rod" }) + F.tx(16, 36 + rader * s / 2, rader, { s: 19, f: "gronn" });
    return F.svg(44 + kol * s, 38 + rader * s, ut, { alt: `${rader} rader med ${kol}`, maks: Math.min(520, 60 + kol * s * 1.3) });
  },
  // Rektangel delt i biter for ganging med to sifre / parenteser: F.areal([20, 3], [10, 4])
  areal: (a, b, { d = .2, vis = (x, y) => tall(x * y), navnA = a, navnB = b } = {}) => {
    const sa = a.reduce((x, y) => x + Math.abs(+y || 6), 0), sb = b.reduce((x, y) => x + Math.abs(+y || 6), 0), w = v => Math.max(70, Math.abs(+v || 6) / sa * 300), h = v => Math.max(48, Math.abs(+v || 6) / sb * 170); let y = 34, ut = "", k = 0;
    b.forEach((bv, j) => { let x = 48; ut += F.tx(28, y + h(bv) / 2 + 7, navnB[j], { s: 20, f: "gronn" }); a.forEach((av, i) => { if (!j) ut += F.tx(x + w(av) / 2, 24, navnA[i], { s: 20, f: "rod" }); ut += A.inn(`<rect x="${rd(x)}" y="${rd(y)}" width="${rd(w(av))}" height="${rd(h(bv))}" fill="${fv(FREK[(k + 1) % 7])}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="2.5"/>` + F.tx(x + w(av) / 2, y + h(bv) / 2 + 7, vis(av, bv), { s: 19 }), d + k++ * .6); x += w(av); }); y += h(bv); });
    return F.svg(56 + a.reduce((s, v) => s + w(v), 0), y + 8, ut, { alt: "Arealmodell", maks: 460 });
  },
  // Oppstilling med mente/låning, siffer for siffer. op: "+" | "-" | "x" (ensifret b). opp til «steg» kolonner fra høyre (standard alle)
  oppstilling: (op, a, b, { steg = 99, d = .4 } = {}) => {
    const A1 = String(a).split("").map(Number), B1 = String(b).split("").map(Number), svar = op === "+" ? a + b : op === "-" ? a - b : a * b, S = String(svar), n = Math.max(A1.length, B1.length, S.length), cx = i => 60 + (n - 1 - i) * 34;
    let ut = "", t = d, mente = 0; const lant = A1.slice().reverse(), br = B1.slice().reverse();
    lant.forEach((x, i) => { ut += F.tx(cx(i), 70, x, { s: 32 }); }); br.forEach((x, i) => { ut += F.tx(cx(i), 108, x, { s: 32 }); });
    ut += F.tx(24, 108, op === "x" ? "·" : op === "-" ? "−" : "+", { s: 32, f: "rod" }) + F.linje(14, 120, cx(0) + 20, 120);
    for (let i = 0; i < Math.min(n, steg); i++) {
      let x = lant[i] || 0; const y = br[i] || 0; let sum;
      if (op === "-") { if (x < y) { let j = i + 1; while (lant[j] === 0) { lant[j] = 9; ut += A.vis(F.linje(cx(j) - 11, 66, cx(j) + 11, 52, { f: "rod", b: 3 }) + F.tx(cx(j), 34, 9, { s: 19, f: "rod" }), t); j++; } lant[j]--; ut += A.vis(F.linje(cx(j) - 11, 66, cx(j) + 11, 52, { f: "rod", b: 3 }) + F.tx(cx(j), 34, lant[j], { s: 19, f: "rod" }) + F.tx(cx(i), i && lant[i] !== A1[A1.length - 1 - i] ? 14 : 34, "+10", { s: 14, f: "rod" }), t); t += .8; x += 10; } sum = x - y; }
      else { sum = (op === "x" ? x * B1[0] : x + y) + mente; mente = Math.floor(sum / 10); if (i >= S.length) break; }
      const siste = i >= S.length; if (siste && op === "-") break;
      ut += A.puls(`<rect x="${cx(i) - 15}" y="42" width="30" height="${op === "x" ? 34 : 72}" rx="8" fill="${FARGE.gul}" opacity=".0" class="glo"/>`, t, 1);
      ut += A.inn(F.tx(cx(i), 152, sum % 10, { s: 32, f: "gronn" }), t + .25); if (op !== "-" && mente && i < n - 1) ut += A.flytt(A.vis(F.tx(cx(i + 1), 36, mente, { s: 19, f: "rod" }), t + .5), { fra: [34, 60], d: t + .5, v: .5 });
      t += 1.1;
    }
    return F.svg(cx(0) + 36, 166, ut, { alt: `${a} ${op} ${b}`, maks: (cx(0) + 36) * 1.6 });
  },
  // Brøk: t av n deler farget. form "sirkel" | "rekt"
  brok: (t, n, { form = "sirkel", f = "rod", d = .2, tekst = true, s = 120 } = {}) => {
    let ut = "", hele = Math.max(1, Math.ceil(t / n)), B = 0;
    for (let k = 0; k < hele; k++) {
      if (form === "sirkel") { const cx = 8 + s / 2 + k * (s + 14), cy = 8 + s / 2; for (let i = 0; i < n; i++) { const v = j => -Math.PI / 2 + j / n * 2 * Math.PI, p = j => `${rd(cx + s / 2 * Math.cos(v(j)))} ${rd(cy + s / 2 * Math.sin(v(j)))}`, D = n === 1 ? `M${cx - s / 2} ${cy}a${s / 2} ${s / 2} 0 1 0 ${s} 0a${s / 2} ${s / 2} 0 1 0 ${-s} 0` : `M${cx} ${cy}L${p(i)}A${s / 2} ${s / 2} 0 ${1 / n > .5 ? 1 : 0} 1 ${p(i + 1)}z`; ut += `<path d="${D}" fill="var(--kort)" stroke="${FARGE.ink}" stroke-width="2.5"/>`; if (k * n + i < t) ut += A.inn(`<path d="${D}" fill="${fv(f)}" stroke="${FARGE.ink}" stroke-width="2.5"/>`, d + (k * n + i) * .22); } B = cx + s / 2 + 8; }
      else { const w = Math.max(200, n * 26), x0 = 8, y0 = 8 + k * 58; for (let i = 0; i < n; i++) { const r = fl => `<rect x="${rd(x0 + i * w / n)}" y="${y0}" width="${rd(w / n)}" height="46" fill="${fl}" stroke="${FARGE.ink}" stroke-width="2.5"/>`; ut += r("var(--kort)"); if (k * n + i < t) ut += A.inn(r(fv(f)), d + (k * n + i) * .22); } B = w + 16; }
    }
    const H = form === "sirkel" ? s + 16 : hele * 58 + 8;
    if (tekst) { ut += F.tx(B + 24, H / 2 - 6, t, { s: 26, f }) + F.linje(B + 8, H / 2 + 2, B + 40, H / 2 + 2, { b: 3 }) + F.tx(B + 24, H / 2 + 28, n, { s: 26 }); B += 48; }
    return F.svg(B, H, ut, { alt: tekst ? `Brøken ${t}/${n} som figur` : `En figur delt i ${n} like store deler`, maks: B * 1.25 });
  },
  klokke: (t, m, { s = 170, tallv = true, d = .2, anim = true, siffer = false } = {}) => {
    const c = s / 2, k = Math.min(1, s / 170), vt = (t % 12) * 30 + m / 2, vm = m * 6; let ut = `<circle cx="${c}" cy="${c}" r="${c - 5}" fill="var(--kort)" stroke="${FARGE.ink}" stroke-width="${rd(5 * k)}"/>`;
    for (let i = 0; i < 60; i++) { const a = i * Math.PI / 30, r1 = c - 5 - 4 * k, r2 = c - 5 - (i % 5 ? 8 : 13) * k; ut += `<line x1="${rd(c + r1 * Math.sin(a))}" y1="${rd(c - r1 * Math.cos(a))}" x2="${rd(c + r2 * Math.sin(a))}" y2="${rd(c - r2 * Math.cos(a))}" stroke="${FARGE.ink}" stroke-width="${i % 5 ? 1 : 3}"/>`; }
    const viser = (l, b, f, v) => { const g = `<line x1="${c}" y1="${c}" x2="${c}" y2="${rd(c - l)}" stroke="${fv(f)}" stroke-width="${b}" stroke-linecap="round"/>`; return anim ? A.snu(g, { fra: 0, til: v, x: c, y: c, d, v: 1.3 }) : `<g transform="rotate(${v} ${c} ${c})">${g}</g>`; };
    ut += viser(c * .5, rd(8 * k), "bla", vt) + viser(c * .74, rd(5 * k), "rod", vm) + `<circle cx="${c}" cy="${c}" r="${rd(6 * k)}" fill="${FARGE.ink}"/>`;
    if (tallv) for (let i = 1; i <= 12; i++) ut += F.tx(c + (c - 5 - 26 * k) * Math.sin(i * Math.PI / 6), c - (c - 5 - 26 * k) * Math.cos(i * Math.PI / 6) + 6.5 * k, i, { s: rd(18 * k) }).replace("<text ", `<text paint-order="stroke" stroke="var(--kort)" stroke-width="4" stroke-linejoin="round" `);
    if (siffer) ut += F.tx(c, s + 28, String(t).padStart(2, "0") + ":" + String(m).padStart(2, "0"), { s: 26 });
    return F.svg(s, s + (siffer ? 36 : 0), ut, { alt: siffer ? `Klokka ${t}:${m}` : "En klokke", maks: s * 1.2 });
  },
  // Norske mynter og sedler: F.penger([100, 20, 5, 1])
  penger: (l, { d = .1 } = {}) => {
    let x = 6, y = 6, h = 0, B = 0, ut = ""; const S = { 1: "#cfd3dc", 5: "#cfd3dc", 10: "#e8c15a", 20: "#e8c15a", 50: "#8fd19e", 100: "#ff9d8a", 200: "#8fc3f5", 500: "#f5c98f", 1000: "#cbb3f0" };
    const tx = (v, x, y, s) => `<text x="${rd(x)}" y="${rd(y)}" font-size="${rd(s)}" font-weight="800" text-anchor="middle" fill="#1d1a2f">${v}</text>`;
    l.forEach((v, i) => {
      const seddel = v >= 50, w = seddel ? 104 : { 1: 48, 5: 58, 10: 53, 20: 61 }[v] || 53, hh = seddel ? 54 : w, c = w / 2, R = c - 1.5; if (x + w > 430) { x = 6; y += h + 8; h = 0; }
      ut += A.inn(seddel ? `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="6" fill="${S[v]}" stroke="#1d1a2f" stroke-width="2.5"/><circle cx="${x + w - 20}" cy="${y + 27}" r="11" fill="#fff" opacity=".5"/>` + tx(v, x + 38, y + 35, v > 999 ? 21 : 24)
        : `<circle cx="${x + c}" cy="${y + c}" r="${R}" fill="${S[v]}" stroke="#1d1a2f" stroke-width="2.5"/>` + (v < 10 ? `<circle cx="${x + c}" cy="${rd(y + c + R * .5)}" r="${rd(R * .18)}" fill="var(--kort)" stroke="#7d8296" stroke-width="2"/>` : "") + tx(v, x + c, y + c + R * (v < 10 ? .12 : .3), R * (v < 10 ? .98 : .88)), d + i * .15);
      x += w + 8; h = Math.max(h, hh); B = Math.max(B, x);
    });
    return F.svg(B, y + h + 6, ut, { alt: "Penger", maks: Math.min(520, B * 1.2) });
  },
  // Skålvekt: venstre og høyre er tekst, eller lister med tekst (brikker). helling: -1 venstre tyngst, 0 balanse, 1 høyre tyngst
  vekt: (v, h, { helling = 0, d = .2 } = {}) => {
    const br = (l, cx) => { l = Array.isArray(l) ? l : [l]; const w0 = l.map(t => Math.max(34, String(t).length * 13 + 14)), k = Math.min(1, 164 / w0.reduce((a, b) => a + b + 4, -4)), w = w0.map(q => rd(q * k)), tot = w.reduce((a, b) => a + b + 4, -4); let x = cx - tot / 2; return l.map((t, i) => { const g = `<rect x="${rd(x)}" y="58" width="${w[i]}" height="34" rx="8" fill="${/[a-z]/i.test(t) ? FARGE.lilla : FARGE.oransje}" stroke="#1d1a2f" stroke-width="2.5"/><text x="${rd(x + w[i] / 2)}" y="${rd(75 + 7 * k)}" font-size="${rd(19 * k)}" font-weight="800" text-anchor="middle" fill="#fff">${escT(t)}</text>`; x += w[i] + 4; return A.inn(g, d + i * .15); }).join(""); };
    const skaal = cx => `<path d="M${cx - 78} 93h156q-14 24-78 24t-78-24z" fill="#cfd3dc" stroke="#1d1a2f" stroke-width="2.5"/>`;
    return F.svg(420, 180, `<path d="M210 118v48M160 170h100" stroke="${FARGE.ink}" stroke-width="7" stroke-linecap="round"/>` + `<g class="a-snu" style="--fra:0deg;--til:${helling * 7}deg;transform-origin:210px 120px;--d:.6s;--v:1s"><path d="M100 120h220" stroke="${FARGE.ink}" stroke-width="6" stroke-linecap="round"/>${skaal(105)}${skaal(315)}${br(v, 105)}${br(h, 315)}</g><circle cx="210" cy="120" r="8" fill="${FARGE.rod}" stroke="#1d1a2f" stroke-width="2.5"/>`, { alt: "Skålvekt", maks: 480 });
  },

  /* ---- Diagrammer ---- */
  soyler: (data, { d = .2, b = 420, h = 210, enhet = "", steg, over = false } = {}) => {   // [["Epler", 4, farge?], …]. over: true skriver tallet over hver søyle. Lange navn deles på mellomrommet (eller der det står \n)
    const w0 = (b - 56) / data.length, del = n => { n = String(n); if (n.includes("\n")) return n.split("\n"); if (w0 / (n.length * .62) >= 13 || !n.includes(" ")) return [n]; const p = [...n].map((c, i) => c === " " ? i : -1).filter(i => i > 0).sort((x, y) => Math.abs(x - n.length / 2) - Math.abs(y - n.length / 2))[0]; return [n.slice(0, p), n.slice(p + 1)]; }, navn = data.map(x => del(x[0])), lengst = Math.max(...navn.flat().map(x => x.length)), skraa = w0 / (lengst * .62) < 11, langt = Math.max(...data.map(x => String(x[0]).length)), rader = skraa ? 1 : Math.max(...navn.map(l => l.length)), ekstra = skraa ? Math.max(0, langt * 4.6 - 8) : (rader - 1) * 16; const luft = 26 + (enhet && over ? 14 : 0); h += ekstra + luft - 26;
    const bunn = 34 + ekstra; const maks = Math.max(0, ...data.map(x => x[1])), min = Math.min(0, ...data.map(x => x[1])), st = steg || [1, 2, 5, 10, 20, 25, 50, 100, 200, 500, 1000, 2000, 5000].find(s => (maks - min) / s <= 6) || Math.ceil((maks - min) / 5), topp = Math.ceil(maks / st) * st, lav = Math.floor(min / st) * st, y = v => h - bunn - (v - lav) / (topp - lav) * (h - bunn - luft), w = w0; let ut = "";
    for (let v = lav; v <= topp + 1e-9; v += st) ut += `<path d="M44 ${rd(y(v))}H${b - 6}" stroke="${FARGE.ink}" stroke-width="1" opacity=".22"/>` + F.tx(38, y(v) + 5, tall(v), { s: 13, a: "end", v: 600 });
    data.forEach(([n, v, f], i) => { ut += A.voks(`<rect x="${rd(50 + i * w + w * .12)}" y="${rd(y(Math.max(0, v)))}" width="${rd(w * .76)}" height="${rd(Math.abs(y(0) - y(v)))}" rx="4" fill="${fv(f || FREK[(i + 1) % 7])}" stroke="#1d1a2f" stroke-width="2"/>`, "opp", d + i * .15) + (skraa ? `<g transform="rotate(-35 ${rd(50 + i * w + w / 2 + 6)} ${rd(h - bunn + 16)})">${F.tx(50 + i * w + w / 2 + 6, h - bunn + 16, String(n).replace(/\n/g, " "), { s: 13, v: 600, a: "end" })}</g>` : navn[i].map((l, r) => F.tx(50 + i * w + w / 2, h - bunn + 20 + r * 16, l, { s: Math.min(w < 34 ? 12.5 : 15, w / (Math.max(...navn[i].map(x => x.length)) * .62)), v: 600 })).join("")) + (over ? F.tx(50 + i * w + w / 2, v < 0 ? y(0) - 6 : y(v) - 6, tall(v), { s: 14, v: 700 }) : ""); });
    return F.svg(b, h, ut + F.linje(44, y(0), b - 6, y(0), { b: 2.5 }) + (enhet ? F.tx(6, 13, enhet, { s: 13, a: "start", v: 600 }) : ""), { alt: "Søylediagram: " + data.map(x => String(x[0]).replace(/\n/g, " ") + " " + tall(x[1])).join(", "), maks: 520 });
  },
  // Mørk eller hvit skrift, etter hva som er lettest å lese på fargen
  paa: hex => { const l = [1, 3, 5].map(i => parseInt(String(hex).slice(i, i + 2), 16) / 255).map(v => v <= .04 ? v / 12.92 : ((v + .055) / 1.055) ** 2.4), y = .2126 * l[0] + .7152 * l[1] + .0722 * l[2]; return y > .2 ? "#1d1a2f" : "#fff"; },
  sektor: (data, { d = .2, s = 190, vis = (v, sum) => tall(Math.round(v / sum * 100)) + " %", forklaring = true } = {}) => {
    const sum = data.reduce((a, x) => a + x[1], 0), c = s / 2; let v0 = -Math.PI / 2, ut = "";
    data.forEach(([n, v, f], i) => { const v1 = v0 + v / sum * 2 * Math.PI, m = (v0 + v1) / 2, p = (a, r) => `${rd(c + r * Math.cos(a))} ${rd(c + r * Math.sin(a))}`, fa = fv(f || FREK[(i + 1) % 7]); ut += A.inn((v === sum ? `<circle cx="${c}" cy="${c}" r="${c - 4}" fill="${fa}" stroke="#1d1a2f" stroke-width="2.5"/>` : `<path d="M${c} ${c}L${p(v0, c - 4)}A${c - 4} ${c - 4} 0 ${v1 - v0 > Math.PI ? 1 : 0} 1 ${p(v1, c - 4)}z" fill="${fa}" stroke="#1d1a2f" stroke-width="2.5"/>`) + (v / sum > .06 ? F.tx(c + (c * .6) * Math.cos(m), c + (c * .6) * Math.sin(m) + 5, vis(v, sum), { s: 15, f: F.paa(fa) }) : v / sum > .04 && String(vis(v, sum)).length < 5 ? F.tx(c + (c * .78) * Math.cos(m), c + (c * .78) * Math.sin(m) + 4, vis(v, sum), { s: 11.5, f: F.paa(fa) }) : ""), d + i * .25) + (!forklaring ? "" : `<rect x="${s + 14}" y="${12 + i * 26}" width="16" height="16" rx="4" fill="${fa}" stroke="#1d1a2f" stroke-width="2"/>` + F.tx(s + 38, 26 + i * 26, n, { s: 16, a: "start", v: 600 })); v0 = v1; });
    return F.svg(forklaring ? s + 60 + Math.max(...data.map(x => String(x[0]).length)) * 9 : s, forklaring ? Math.max(s, data.length * 26 + 14) : s, ut, { alt: "Sektordiagram: " + data.map(x => x[0]).join(", "), maks: 440 });
  },
  // Koordinatsystem. f: [{f: x=>…, farge, navn, d, fra, til}], punkt: [{x, y, navn, farge, d, hul}], linje: [{x1,y1,x2,y2,farge,stiplet,pil,d}],
  // areal: [{f, g, fra, til, farge, d}], riemann: {f, fra, til, n, d}, tangent: {f, x, d}, asymptote: [{x}|{y}], tekst: [{x,y,t,farge}]
  // Målene i F.graf: X(v) og Y(v) gjør om fra tall til plass på tegningen. Starter x på 0, blir det plass til tallene til venstre for y-aksen.
  grafmaal: ({ x = [-5, 5], y = [-5, 5], b = 360, h, steg = 1, stegY = steg, tallvis = true } = {}) => {
    const m = 14, hy = Math.round((y[1] - y[0]) / stegY), hopp = hy > 14 ? Math.ceil(hy / 8) : 1, del = (Math.min(Math.max(0, x[0]), x[1]) - x[0]) / (x[1] - x[0]); let lengst = 0;
    if (tallvis) for (let i = Math.ceil(y[0] / stegY - 1e-9); i * stegY <= y[1] + 1e-9; i++) if (i && i % hopp === 0) lengst = Math.max(lengst, tall(i * stegY).length);
    const ml = Math.min(b * .25, Math.max(m, ((lengst ? lengst * 6.6 + 9 : 0) - del * (b - m)) / (1 - del || 1)));
    h = h || Math.min(420, Math.max(200, 2 * m + (b - ml - m) * (y[1] - y[0]) / (x[1] - x[0]) * (steg / stegY)));
    return { b, h, m, ml, X: v => ml + (v - x[0]) / (x[1] - x[0]) * (b - ml - m), Y: v => h - m - (v - y[0]) / (y[1] - y[0]) * (h - 2 * m) };
  },
  graf: ({ x = [-5, 5], y = [-5, 5], b = 360, h, f = [], punkt = [], linje = [], areal = [], riemann, tangent, asymptote = [], tekst = [], steg = 1, stegY = steg, tallvis = true, xnavn = "x", ynavn = "y", rute = true } = {}) => {
    const M = F.grafmaal({ x, y, b, h, steg, stegY, tallvis }), { m, ml, X, Y } = M; h = M.h;
    const klem = v => Math.max(y[0] - (y[1] - y[0]), Math.min(y[1] + (y[1] - y[0]), v)), id = "k" + Math.abs([...JSON.stringify([x, y, b, h])].reduce((a, c) => (a * 31 + c.charCodeAt(0)) | 0, 7)); let ut = "";
    const x0 = Math.min(Math.max(0, x[0]), x[1]), y0 = Math.min(Math.max(0, y[0]), y[1]), nX = Math.round((x[1] - x[0]) / steg), hopp = nX > 14 ? Math.ceil(nX / 10) : 1, nY = Math.round((y[1] - y[0]) / stegY), hoppY = nY > 14 ? Math.ceil(nY / 8) : 1;
    for (let i = Math.ceil(x[0] / steg - 1e-9); i * steg <= x[1] + 1e-9; i++) { const v = i * steg; if (rute) ut += `<path d="M${rd(X(v))} ${m}V${h - m}" stroke="${FARGE.ink}" stroke-width=".8" opacity=".16"/>`; if (tallvis && i && i % hopp === 0) ut += F.tx(X(v) + (x0 && Math.abs(v - x0) < 1e-9 ? 9 : 0), Y(y0) + 16.5, tall(v), { s: 11.5, v: 600 }); }
    for (let i = Math.ceil(y[0] / stegY - 1e-9); i * stegY <= y[1] + 1e-9; i++) { const v = i * stegY; if (rute) ut += `<path d="M${rd(ml)} ${rd(Y(v))}H${b - m}" stroke="${FARGE.ink}" stroke-width=".8" opacity=".16"/>`; if (tallvis && i && i % hoppY === 0) ut += F.tx(X(x0) - 5, Y(v) + 4, tall(v), { s: 11.5, a: "end", v: 600 }); }
    ut += F.linje(ml - 10, Y(y0), b - 4, Y(y0), { b: 2, pil: true }) + F.linje(X(x0), h - 4, X(x0), 4, { b: 2, pil: true });
    const bane = (fn, fra, til) => { let s = "", inne = false, py = null; const N = 240; for (let i = 0; i <= N; i++) { const vx = fra + (til - fra) * i / N, vy = fn(vx), ok = isFinite(vy) && vy <= y[1] + (y[1] - y[0]) && vy >= y[0] - (y[1] - y[0]); if (ok && inne && Math.abs(vy - py) > (y[1] - y[0])) inne = false; if (ok) { s += (inne ? "L" : "M") + rd(X(vx)) + " " + rd(Y(vy)); py = vy; } inne = ok; } return s; };
    let inni = "";
    areal.forEach(a => { let s = `M${rd(X(a.fra))} ${rd(Y(a.g ? klem(a.g(a.fra)) : 0))}`; for (let i = 0; i <= 80; i++) { const v = a.fra + (a.til - a.fra) * i / 80; s += `L${rd(X(v))} ${rd(Y(klem(a.f(v))))}`; } for (let i = 80; i >= 0; i--) { const v = a.fra + (a.til - a.fra) * i / 80; s += `L${rd(X(v))} ${rd(Y(a.g ? klem(a.g(v)) : 0))}`; } inni += A.vis(`<path d="${s}z" fill="${fv(a.farge || "oransje")}" opacity=".35"/>`, a.d === undefined ? 1.2 : a.d, .8); });
    if (riemann) { const q = riemann, w = (q.til - q.fra) / q.n; for (let i = 0; i < q.n; i++) { const vx = q.fra + (i + (q.midt ? .5 : 0)) * w, vy = q.f(vx), a = Y(Math.max(0, vy)), c = Y(Math.min(0, vy)); inni += A.voks(`<rect x="${rd(X(q.fra + i * w))}" y="${rd(a)}" width="${rd(X(w) - X(0))}" height="${rd(c - a)}" fill="${fv(q.farge || "oransje")}" fill-opacity=".45" stroke="#1d1a2f" stroke-width="1"/>`, "opp", (q.d ?? .8) + i * Math.min(.15, 1.6 / q.n)); } }
    asymptote.forEach(a => { inni += "x" in a ? F.linje(X(a.x), m, X(a.x), h - m, { f: a.farge || "graa", b: 2, stiplet: true }) : F.linje(ml, Y(a.y), b - m, Y(a.y), { f: a.farge || "graa", b: 2, stiplet: true }); });
    f.forEach((g, i) => { const D = bane(g.f, g.fra === undefined ? x[0] : g.fra, g.til === undefined ? x[1] : g.til), p = `<path d="${D}" fill="none" stroke="${fv(g.farge || FREK[(i + 1) % 6])}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`; inni += g.anim === false ? p : A.tegn(p, g.d === undefined ? .2 + i * .8 : g.d, 1.2); });
    linje.forEach(l => { const s = F.linje(X(l.x1), Y(l.y1), X(l.x2), Y(l.y2), { f: l.farge || "gronn", b: l.b || 3, stiplet: l.stiplet, pil: l.pil }); inni += l.d === undefined ? s : A.vis(s, l.d); });
    if (tangent) { const e = 1e-4, a = (tangent.f(tangent.x + e) - tangent.f(tangent.x - e)) / 2 / e, c = tangent.f(tangent.x) - a * tangent.x; inni += A.tegn(`<path d="${bane(v => a * v + c, x[0], x[1])}" fill="none" stroke="${fv(tangent.farge || "rod")}" stroke-width="2.6"/>`, tangent.d === undefined ? 1.3 : tangent.d, .8); }
    ut += `<clipPath id="${id}"><rect x="${rd(ml - 8)}" y="${m - 8}" width="${rd(b - ml - m + 16)}" height="${h - 2 * m + 16}"/></clipPath><g clip-path="url(#${id})">${inni}</g>`;
    // Navnene på aksene ligger øverst med en kant rundt, så en graf nær aksen ikke går gjennom dem
    const aksenavn = (x, y, t, a) => F.tx(x, y, t, { s: 14, a }).replace("<text ", `<text paint-order="stroke" stroke="var(--kort)" stroke-width="4" stroke-linejoin="round" `);
    ut += aksenavn(b - 6, Y(y0) - 8, xnavn, "end") + aksenavn(X(x0) + 10, 15, ynavn, "start");
    f.forEach((g, i) => { if (g.navn) { const vx = g.navnX === undefined ? x[0] + (x[1] - x[0]) * .85 : g.navnX, vy = Math.max(y[0], Math.min(y[1], g.f(vx))); if (isFinite(vy)) ut += F.tx(X(vx) + 6, Math.max(16, Math.min(h - 8, Y(vy) - 9)), g.navn, { s: 16, f: g.farge || FREK[(i + 1) % 6] }); } });
    // Navnet på punktet holdes inne i figuren, og en kant rundt gjør det lett å lese oppå rutenettet og tallene
    const navn = p => { const w = String(p.navn).replace(/<[^>]*>/g, "").length * 8.4, x = X(p.x), y = Y(p.y), v = p.dx === undefined && x + 9 + w > b; return F.tx(x + (v ? -9 : p.dx === undefined ? 9 : p.dx), y + (p.dy !== undefined ? p.dy : y < 26 ? 20 : -9), p.navn, { s: 15, f: p.farge || "rod", a: v ? "end" : "start" }).replace("<text ", `<text paint-order="stroke" stroke="var(--kort)" stroke-width="4" stroke-linejoin="round" `); };
    punkt.forEach((p, i) => { const g = `<circle cx="${rd(X(p.x))}" cy="${rd(Y(p.y))}" r="6" fill="${p.hul ? "var(--kort)" : fv(p.farge || "rod")}" stroke="${p.hul ? fv(p.farge || "rod") : "#1d1a2f"}" stroke-width="2.2"/>` + (p.navn ? navn(p) : ""); ut += A.inn(g, p.d === undefined ? 1 + i * .25 : p.d); });
    tekst.forEach(t => { ut += F.tx(X(t.x), Y(t.y), t.t, { s: t.s || 15, f: t.farge || "ink" }); });
    return F.svg(b, tallvis ? Math.max(h, Math.ceil(Y(y0) + 19)) : h, ut, { alt: "Koordinatsystem", maks: b * 1.35 });
  },
  tabell: (rader, { topp = true, d = 0 } = {}) => `<div class="ftabb"><table class="ftab">${rader.map((r, i) => `<tr class="a-vis" style="--d:${rd(d + i * .15)}s;--v:.4s">${r.map(c => `<${topp && !i ? "th" : "td"}>${T(c)}</${topp && !i ? "th" : "td"}>`).join("")}</tr>`).join("")}</table></div>`,
  // Programkode, linje for linje: F.kode(["for i in range(3):", "    print(i)"], {ut: ["0", "1", "2"], gul: 1 (linje som lyser, fra 0), d})
  kode: (l, { ut, gul = [], d = 0 } = {}) => { const rad = (t, i, k = "") => `<div class="a-vis${k}" style="--d:${rd(d + i * .3)}s;--v:.3s">${escT(t) || " "}</div>`, g = [].concat(gul); return `<div class="fkode"><div class="fk-inn">${[].concat(l).map((t, i) => rad(t, i, g.includes(i) ? " gul" : "")).join("")}</div>${ut ? `<div class="fk-ut"><small>Skriver ut</small>${[].concat(ut).map((t, i) => rad(t, l.length + i)).join("")}</div>` : ""}</div>`; },
  // Regneark med rader 1, 2, 3 … og kolonner A, B, C …: F.regneark([["Vare", "Pris"], ["Melk", "25"], ["Sum", "=B2+B3"]], {merk: ["B3"], d})
  regneark: (rader, { merk = [], d = 0 } = {}) => { const n = Math.max(...rader.map(r => r.length)); return `<div class="ftabb"><table class="ftab fark"><tr><th></th>${Array.from({ length: n }, (_, i) => `<th>${"ABCDEFGHIJ"[i]}</th>`).join("")}</tr>${rader.map((r, i) => `<tr class="a-vis" style="--d:${rd(d + i * .15)}s;--v:.4s"><th>${i + 1}</th>${Array.from({ length: n }, (_, j) => `<td class="${merk.includes("ABCDEFGHIJ"[j] + (i + 1)) ? "gul" : ""}${/^[−\d ,.%]+$/.test(String(r[j] ?? "")) ? " tl" : ""}">${T(r[j] ?? "")}</td>`).join("")}</tr>`).join("")}</table></div>`; },
  // Samtale med bobler: F.chat([["Tom", "{en:Hi! How are you?}"], ["Mia", "{en:I'm fine.}"]]). Den andre som snakker, står til høyre. "…" gir en boble som venter på svar
  chat: (l, { d = 0, tempo = .7 } = {}) => { const hvem = [...new Set(l.map(x => x[0]))]; return `<div class="fchat">${l.map(([n, t], i) => { const k = hvem.indexOf(n); return `<div class="fc a-vis${k % 2 ? " h" : ""}" style="--d:${rd(d + i * tempo)}s;--v:.35s;--fc:${FARGE[["bla", "rosa", "gronn", "oransje"][k % 4]]}"><small>${T(n)}</small><p>${T(t)}</p></div>`; }).join("")}</div>`; },
  // Et ark med tekst (skilt, lapp, e-post, meny): F.ark("Kjære Ida!\nTakk for sist.", {tittel: "Lapp", farge: "gul"})
  ark: (t, { tittel = "", farge = "bla" } = {}) => `<div class="fark-t" style="--fc:${FARGE[farge] || FARGE.bla}">${tittel ? `<b class="fark-h">${T(tittel)}</b>` : ""}${String(t).split(/\n\s*\n/).map(a => `<p>${T(a)}</p>`).join("")}</div>`,
  // Regning linje for linje, der hver linje kommer etter den forrige: F.steg(["2x+3=11", ["2x=8", "trekk fra 3 på begge sider"], "x=4"])
  steg: (l, { d = .2, pause = 1 } = {}) => `<div class="fsteg">${l.map((x, i) => { const [f, t] = Array.isArray(x) ? x : [x]; return `<div class="a-vis" style="--d:${rd(d + i * pause)}s;--v:.5s"><span>${delFormel(f).map((q, j) => MT(j ? "{}" + q : q, true)).join("<wbr>")}</span>${t ? `<small>${T(t)}</small>` : ""}</div>`; }).join("")}</div>`,

  /* ---- Geometri ---- */
  // Mangekant fra hjørner [[x,y,"A"], …] i en rute b x h. sider: tekst på hver side, vinkler: tekst i hvert hjørne ("90" gir rett vinkel-tegn)
  mangekant: (p, { b = 320, h = 220, sider = [], vinkler = [], fyll = "bla", d = .2, ekstra = "" } = {}) => {
    const cx = p.reduce((s, q) => s + q[0], 0) / p.length, cy = p.reduce((s, q) => s + q[1], 0) / p.length; let ut = A.tegn(`<path d="M${p.map(q => q[0] + " " + q[1]).join("L")}z" fill="${fv(fyll)}" fill-opacity=".18" stroke="${FARGE.ink}" stroke-width="3.2" stroke-linejoin="round"/>`, d, 1.2);
    p.forEach((q, i) => {
      const n = p[(i + 1) % p.length], fr = p[(i - 1 + p.length) % p.length], l = Math.hypot(q[0] - cx, q[1] - cy) || 1;
      if (q[2]) ut += F.tx(q[0] + (q[0] - cx) / l * 17, q[1] + (q[1] - cy) / l * 17 + 6, q[2], { s: 18 });
      if (sider[i]) { const mx = (q[0] + n[0]) / 2, my = (q[1] + n[1]) / 2, nl = Math.hypot(n[0] - q[0], n[1] - q[1]) || 1; let nx = (n[1] - q[1]) / nl, ny = -(n[0] - q[0]) / nl; if ((mx + nx - cx) ** 2 + (my + ny - cy) ** 2 < (mx - cx) ** 2 + (my - cy) ** 2) { nx = -nx; ny = -ny; } const av = String(sider[i]).length * 4.6 * Math.abs(nx) + 7 * Math.abs(ny) + 7; ut += A.inn(F.tx(mx + nx * av, my + ny * av + 6, sider[i], { s: 17, f: "rod" }), d + .9 + i * .2); }
      if (vinkler[i]) { const v1 = Math.atan2(n[1] - q[1], n[0] - q[0]), v2 = Math.atan2(fr[1] - q[1], fr[0] - q[0]); let dv = v2 - v1; while (dv > Math.PI) dv -= 2 * Math.PI; while (dv < -Math.PI) dv += 2 * Math.PI; const m = v1 + dv / 2, R = 24, av = Math.max(42, Math.min(92, (String(vinkler[i]).length * 4.2 + 5) / Math.max(.1, Math.sin(Math.abs(dv) / 2)))), pt = (v, r) => `${rd(q[0] + r * Math.cos(v))} ${rd(q[1] + r * Math.sin(v))}`;
        ut += A.inn(String(vinkler[i]) === "90" ? `<path d="M${pt(v1, 15)}L${rd(q[0] + 15 * Math.cos(v1) + 15 * Math.cos(v2))} ${rd(q[1] + 15 * Math.sin(v1) + 15 * Math.sin(v2))}L${pt(v2, 15)}" fill="none" stroke="${FARGE.oransje}" stroke-width="2.6"/>` : `<path d="M${pt(v1, R)}A${R} ${R} 0 0 ${dv > 0 ? 1 : 0} ${pt(v2, R)}" fill="none" stroke="${FARGE.oransje}" stroke-width="2.6"/>` + F.tx(q[0] + av * Math.cos(m), q[1] + av * Math.sin(m) + 5, vinkler[i], { s: 15, f: "oransje" }), d + 1.2 + i * .2); }
    });
    return F.svg(b, h, ut + ekstra, { alt: "Geometrisk figur", maks: b * 1.3 });
  },
  sirkel: ({ r = "r", dia, s = 190, fyll = "bla", d = .2, ekstra = "" } = {}) => { const c = s / 2; return F.svg(s, s, A.tegn(`<circle cx="${c}" cy="${c}" r="${c - 12}" fill="${fv(fyll)}" fill-opacity=".18" stroke="${FARGE.ink}" stroke-width="3.2"/>`, d, 1.2) + `<circle cx="${c}" cy="${c}" r="4" fill="${FARGE.ink}"/>` + A.vis(dia ? F.linje(12, c, s - 12, c, { f: "rod" }) + F.tx(c, c - 9, dia, { s: 18, f: "rod" }) : F.linje(c, c, s - 12, c, { f: "rod" }) + F.tx(c + (c - 12) / 2, c - 9, r, { s: 18, f: "rod" }), d + 1) + ekstra, { alt: "Sirkel", maks: s * 1.3 }); },
  // Romfigurer: "kube" | "prisme" | "sylinder" | "kjegle" | "kule" | "pyramide", mål: {l, b, h, r}
  rom: (type, mal = {}, { fyll = "turkis", d = .2 } = {}) => {
    const p = (D, op = .25) => `<path d="${D}" fill="${fv(fyll)}" fill-opacity="${op}" stroke="${FARGE.ink}" stroke-width="3" stroke-linejoin="round"/>`, st = D => `<path d="${D}" fill="none" stroke="${FARGE.ink}" stroke-width="2" stroke-dasharray="6 6" opacity=".6"/>`, t = (x, y, s, f = "rod", a) => s === undefined ? "" : F.tx(x, y, s, { s: 18, f, a }); let ut = "";
    if (type === "kube" || type === "prisme") {
      // Er målene tall med samme enhet, får prismet omtrent riktig form
      const m = ["l", "b", "h"].map(k => { const x = /^([\d,.]+)\s*([a-zæøå]*)$/i.exec(String(mal[k] === undefined ? "" : mal[k]).trim()); return x && [parseFloat(x[1].replace(",", ".")), x[2]]; }), like = type === "prisme" && m.every(x => x && x[0] > 0 && x[1] === m[0][1]), klemt = (v, a, b) => Math.max(a, Math.min(b, v));
      let w = type === "kube" ? 110 : 160, h = type === "kube" ? 110 : 90, dx = 44, dy = 34; if (like) { const [l, q, z] = m.map(x => x[0]), k = Math.min(160 / l, 116 / z, 60 / q); w = Math.round(klemt(l * k, 34, 160)); h = Math.round(klemt(z * k, 26, 116)); const v = klemt(q * k * .8, 16, 58); dx = Math.round(v * .79); dy = Math.round(v * .61); }
      ut = p(`M30 ${160 - h}h${w}v${h}h${-w}z`) + p(`M30 ${160 - h}l${dx} ${-dy}h${w}l${-dx} ${dy}z`, .4) + p(`M${30 + w} ${160 - h}l${dx} ${-dy}v${h}l${-dx} ${dy}z`, .14) + st(`M${30 + dx} ${160 - dy - h}v${h}h${w}M${30 + dx} ${160 - dy}l${-dx} ${dy}`) + t(30 + w / 2, 182, mal.l) + t((like ? 41 : 38) + w + dx / 2, (like ? 171 : 169) - dy / 2, mal.b, "bla", "start") + t(24, 168 - h / 2, mal.h, "gronn", "end");
      if (like) { const W = 122 + w + dx, y0 = 150 - h - dy; return F.svg(W, 192 - y0, A.vis(ut, d, .6), { alt: "Prisme", maks: Math.min(330, Math.round(W * 1.35)) }).replace(/viewBox="0 0/, `viewBox="-34 ${y0}`); } }
    else if (type === "sylinder") ut = p("M50 44v100a60 20 0 0 0 120 0V44") + `<ellipse cx="110" cy="44" rx="60" ry="20" fill="${fv(fyll)}" fill-opacity=".45" stroke="${FARGE.ink}" stroke-width="3"/>` + st("M50 144a60 20 0 0 1 120 0") + (mal.r !== undefined ? F.linje(110, 44, 170, 44, { f: "rod" }) + t(140, 17, mal.r) : "") + t(182, 100, mal.h, "gronn", "start");
    else if (type === "kjegle") ut = p("M110 18L50 146a60 20 0 0 0 120 0z") + st("M50 146a60 20 0 0 1 120 0") + (mal.r !== undefined ? F.linje(110, 146, 170, 146, { f: "rod" }) + t(140, 140, mal.r) : "") + (mal.h !== undefined ? F.linje(110, 18, 110, 146, { f: "gronn", stiplet: true }) + t(103, 100, mal.h, "gronn", "end") : "") + t(152, 78, mal.s, "bla", "start");
    else if (type === "kule") ut = `<circle cx="110" cy="96" r="74" fill="${fv(fyll)}" fill-opacity=".3" stroke="${FARGE.ink}" stroke-width="3"/><path d="M36 96a74 22 0 0 0 148 0" fill="none" stroke="${FARGE.ink}" stroke-width="2"/>` + st("M36 96a74 22 0 0 1 148 0") + F.linje(110, 96, 184, 96, { f: "rod" }) + t(147, 90, mal.r);
    else ut = p("M110 20L30 140l80 32z", .3) + p("M110 20l80 98-80 54z", .18) + st("M30 140l90-26 70 4M110 20l10 94") + (mal.h !== undefined ? F.linje(110, 20, 110, 143, { f: "gronn", stiplet: true }) + t(104, 104, mal.h, "gronn", "end") : "") + t(62, 172, mal.l, "rod") + t(158, 160, mal.b, "bla", "start");
    return F.svg(type === "prisme" ? 270 : 240, 192, A.vis(ut, d, .6), { alt: type, maks: 330 }).replace(/viewBox="0 0 ([\d.]+)/, (_, w) => `viewBox="-34 0 ${+w + 62}`);
  },
  enhetssirkel: (grader, { s = 240, d = .2, vis = true } = {}) => {
    const c = s / 2, R = c - 30, v = grader * Math.PI / 180, x = c + R * Math.cos(v), y = c - R * Math.sin(v);
    return F.svg(s, s, F.linje(6, c, s - 6, c, { b: 2, pil: true }) + F.linje(c, s - 6, c, 6, { b: 2, pil: true }) + `<circle cx="${c}" cy="${c}" r="${R}" fill="none" stroke="${FARGE.ink}" stroke-width="2.6"/>` + A.snu(F.linje(c, c, c + R, c, { b: 4 }), { fra: 0, til: -grader, x: c, y: c, d, v: 1.2 }) + `<path d="M${c + 24} ${c}A24 24 0 ${Math.abs(grader) > 180 ? 1 : 0} ${grader >= 0 ? 0 : 1} ${rd(c + 24 * Math.cos(v))} ${rd(c - 24 * Math.sin(v))}" fill="none" stroke="${FARGE.oransje}" stroke-width="3"/>` + (vis ? A.vis(F.linje(x, y, x, c, { f: "rod", b: 4 }) + F.linje(c, c, x, c, { f: "bla", b: 4 }) + `<circle cx="${rd(x)}" cy="${rd(y)}" r="6" fill="${FARGE.gul}" stroke="#1d1a2f" stroke-width="2.4"/>` + (Math.abs(Math.cos(v)) > .6 ? F.tx(x + (Math.cos(v) >= 0 ? -6 : 6), Math.sin(v) >= 0 ? c - 9 : c + 20, "sin", { s: 14, f: "rod", a: Math.cos(v) >= 0 ? "end" : "start" }) : F.tx(x + (Math.cos(v) >= 0 ? 8 : -8), (y + c) / 2 + 5, "sin", { s: 14, f: "rod", a: Math.cos(v) >= 0 ? "start" : "end" })) + F.tx((x + c) / 2, c + (Math.sin(v) >= 0 ? 17 : -8), "cos", { s: 14, f: "bla" }), d + 1.3) : ""), { alt: `Enhetssirkelen med vinkelen ${grader} grader`, maks: 320 });
  },
  // Valgtre: [{navn, p, barn: [...]}, …]
  valgtre: (gren, { d = .2, b = 400 } = {}) => {
    const blad = g => g.barn && g.barn.length ? g.barn.reduce((s, x) => s + blad(x), 0) : 1, dyp = g => 1 + (g.barn && g.barn.length ? Math.max(...g.barn.map(dyp)) : 0), n = gren.reduce((s, g) => s + blad(g), 0), D = Math.max(...gren.map(dyp)), H = n * 42 + 10, dx = (b - 90) / D; let ut = "", k = 0;
    const gaa = (l, x, y, topp, kol = x) => { let yy = topp; l.forEach(g => { const h = blad(g) * 42, my = yy + h / 2, nx = kol + dx; ut += A.tegn(F.linje(x, y, nx - 24, my, { b: 2.6 }), d + k * .3, .4) + A.inn(F.tx((x + nx - 24) / 2, (y + my) / 2 - 6, g.p === undefined ? "" : g.p, { s: 14, f: "rod" }) + F.tx(nx - 18, my + 6, g.navn, { s: 16, a: "start" }), d + k * .3 + .3); k++; if (g.barn) gaa(g.barn, Math.max(nx + 8, nx - 12 + String(g.navn).length * 8.6), my, yy, nx + 8); yy += h; }); };
    gaa(gren, 14, H / 2, 5);
    return F.svg(b, H, `<circle cx="12" cy="${H / 2}" r="5" fill="${FARGE.ink}"/>` + ut, { alt: "Valgtre", maks: 500 });
  },
  venn: (a, b, { navnA = "A", navnB = "B", begge = "", utenfor = "", merk = "", d = .2 } = {}) => F.svg(340, 200, `<rect x="4" y="4" width="332" height="192" rx="12" fill="none" stroke="${FARGE.ink}" stroke-width="2.4"/><clipPath id="vA"><circle cx="130" cy="104" r="72"/></clipPath>` + (/snitt/.test(merk) ? `<circle cx="210" cy="104" r="72" fill="${FARGE.gul}" clip-path="url(#vA)"/>` : "") + A.inn(`<circle cx="130" cy="104" r="72" fill="${FARGE.rod}" fill-opacity="${/A|union/.test(merk) ? .55 : .2}" stroke="${FARGE.rod}" stroke-width="3"/>`, d) + A.inn(`<circle cx="210" cy="104" r="72" fill="${FARGE.bla}" fill-opacity="${/B|union/.test(merk) ? .55 : .2}" stroke="${FARGE.bla}" stroke-width="3"/>`, d + .4) + F.tx(76, 34, navnA, { f: "rod" }) + F.tx(264, 34, navnB, { f: "bla" }) + F.tx(98, 112, a, { s: 22 }) + F.tx(170, 112, begge, { s: 22, f: /snitt/.test(merk) ? "#1d1a2f" : "ink" }) + F.tx(242, 112, b, { s: 22 }) + F.tx(314, 184, utenfor, { s: 18 }), { alt: "Venndiagram", maks: 420 })
};
if (typeof window === "undefined") Object.assign(globalThis, { FARGE, FREK, A, F });
