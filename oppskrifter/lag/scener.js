/* ============================================================
   Tegningene til Barnas kokebok. Kjøres bare av lag.js (i en nettleser), aldri av siden selv.

   Maten, redskapene og byggeklossene kommer fra skolen/tegn/mat.js og kjokken.js. lag.js gir oss innmaten i dem som MATV og KJOV.
   Her settes de sammen til hele scener:
     SCENE.hoved(o)   dekket bord med retten i midten (800 x 520). Se js/oppskrifter.js: bilde: { rett, rom, duk, ting, varm }
     SCENE.steg(f)    en benk sett litt ovenfra (160 x 120), der f(h) legger på det som skjer i steget
   Lyset kommer alltid fra venstre. Bakgrunnen er uskarp, så maten står fram.
   ============================================================ */
const SCENE = (() => {
  const { form, P, S, E, G, el, rr, K, mk, ly, frem, alle, fra, sk, MAT, RETT, skaal, fat, tre, panne } = MATV("({ form, P, S, E, G, el, rr, K, mk, ly, frem, alle, fra, sk, MAT, RETT, skaal, fat, tre, panne })"), r1 = x => Math.round(x * 10) / 10;
  const svg = (b, hh, h, inni) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${b} ${hh}" font-family="DejaVu Sans, sans-serif" width="${b}" height="${hh}"><defs>${h.defs.join("")}</defs>${inni}</svg>`;
  const ny = n => { const h = bildeHjelp(n); h.anim = false; return h; };
  const uskarp = (h, s) => { const id = h.id(); h.defs.push(`<filter id="${id}" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="${s}"/></filter>`); return `filter="url(#${id})"`; };
  // En matvare, en rett eller et redskap med midten i x, y
  const mat = (h, id, x, y, s = 1, v = 0, snu = false) => { if (!MAT[id]) throw new Error("Ukjent matvare " + id); return `<g transform="translate(${x} ${y})rotate(${v})scale(${snu ? -s : s} ${s})translate(-60 -50)">${MAT[id].tegn(h, {})}</g>`; };
  const rett = (h, id, x, y, s = 1) => { const t = (NYE[id] || (RETT[id] && RETT[id].tegn)); if (!t) throw new Error("Ukjent rett " + id); return `<g transform="translate(${x} ${y})scale(${s})translate(-80 -60)">${t(h, {})}</g>`; };
  const red = (h, id, x, y, s = 1, v = 0) => KJOV("red")(h, id, x, y, s, v);

  /* ---------- Rommene bak bordet ---------- */
  const krukke = (h, x, y, f, lokk = "#b9824a", s = 1) => G(x, y, 0, s, P(rr(-19, -52, 38, 52, 8), h.lin([["#ffffff", 0, .85], ["#dfeaf2", 1, .85]], 0), "#9fb2c4", 1.4) + P(rr(-16, -36, 32, 34, 6), h.lin([ly(f, .2), f]), mk(f, .3), 1) + P(rr(-20, -60, 40, 10, 3), lokk, mk(lokk, .4), 1.2) + S("M-12 -46V-10", "#fff", 3, .7));
  const potte = (h, x, y, s, f = "#cf6f45", slag = 0) => G(x, y, 0, s, alle(16, i => { const v = -90 + (i - 7.5) * 11, l = 34 + (i * 7 % 13), rad = v * Math.PI / 180, X = Math.cos(rad) * l, Y = -26 + Math.sin(rad) * l; return S(`M0 -24Q${r1(X * .3)} ${r1(Y * .6)} ${r1(X)} ${r1(Y)}`, "#4b8f3c", 2) + (slag ? E(X, Y, 5, 3.4, i % 3 ? "#5aa646" : "#7cc05a", "#3c7a30", .8, "", v) : E(X * .8, Y * .86 - 4, 9, 5.5, i % 3 ? "#4f9f3a" : "#6fb84f", "#3a7a2c", .9, "", v)); }) + P("M-20 -28H20L15 4H-15Z", h.lin([ly(f, .2), f, mk(f, .15)], 0), mk(f, .45), 1.4) + P(rr(-23, -33, 46, 9, 3), ly(f, .1), mk(f, .45), 1.4));
  const vindu = (h, x, y, b, hh, himmel, ute) => { const k = h.id(); h.defs.push(`<clipPath id="${k}"><path d="${rr(x, y, b, hh, 6)}"/></clipPath>`); return P(rr(x - 12, y - 12, b + 24, hh + 24, 8), "#ffffff", "#c9b79c", 2) + `<g clip-path="url(#${k})"><rect x="${x}" y="${y}" width="${b}" height="${hh}" fill="${h.lin(himmel)}"/>${ute}</g>` + S(`M${x + b / 2} ${y}V${y + hh}M${x} ${y + hh * .48}H${x + b}`, "#ffffff", 9) + S(`M${x + b / 2 + 5} ${y}V${y + hh}M${x} ${y + hh * .48 + 5}H${x + b}`, "#d8c8ae", 1.2) + P(rr(x - 20, y + hh + 10, b + 40, 13, 4), "#fffaf0", "#c9b79c", 1.6); };
  const gardin = (h, x, y, b, hh, f, side) => P(`M${x} ${y}H${x + b * side}Q${x + b * side * .9} ${y + hh * .45} ${x + b * side * .28} ${y + hh * .7}L${x + b * side * .34} ${y + hh}H${x}Z`, h.lin([ly(f, .3), f], 0), mk(f, .3), 1.6) + S([.25, .5, .75].map(t => `M${x + b * side * t} ${y}Q${x + b * side * t * .9} ${y + hh * .4} ${x + b * side * t * .3} ${y + hh * .7}`).join(""), mk(f, .15), 1.6, .7);
  const hylle = (h, x, y, b, f = "#c98f56") => P(rr(x, y, b, 11, 3), h.lin([ly(f, .25), f]), mk(f, .45), 1.5) + E(x + b / 2, y + 17, b * .48, 5, "#3a2a1a", "", 0, .12);
  const ROM = {
    // Frokost: morgensol gjennom kjøkkenvinduet
    morgen: h => `<rect width="800" height="330" fill="${h.lin(["#fff1c9", "#ffdf9a"])}"/>` + S(alle(17, i => `M${i * 50} 0V330`), "#fff8e2", 14, .5)
      + vindu(h, 70, 26, 230, 176, ["#8fd0f5", "#d9f1fb", "#fff3d1"], E(118, 84, 26, 26, "#ffd84d", "", 0) + E(118, 84, 44, 44, "#ffe88a", "", 0, .5) + P("M50 160Q110 110 180 146T320 128V230H50Z", "#8cc97a") + P("M50 184Q140 150 220 176T320 166V230H50Z", "#6db35f") + G(252, 164, 0, 1, P("M-4 20V-6H4V20Z", "#8a5a35") + E(0, -20, 20, 22, "#58a04e", "", 0)))
      + gardin(h, 52, 8, 74, 214, "#f3705a", 1) + gardin(h, 318, 8, 74, 214, "#f3705a", -1) + P(rr(40, 2, 290, 12, 5), "#c98f56", "#7e5226", 1.6)
      + hylle(h, 430, 104, 300) + krukke(h, 470, 104, "#e9c98a") + krukke(h, 520, 104, "#c45b3f", "#5b8fb0", .92) + krukke(h, 566, 104, "#f0a93c", "#b9824a", .86) + potte(h, 640, 100, .95) + G(696, 104, 0, 1, P(rr(-16, -42, 32, 42, 6), "#4f9bb8", "#255a70", 1.5) + S("M16 -34Q32 -30 16 -12", "#4f9bb8", 6) + S("M-9 -34V-12", "#fff", 3, .6))
      + hylle(h, 470, 206, 220) + G(520, 206, 0, 1, alle(4, i => P(rr(-30 + i * 1.5, -9 - i * 9, 60 - i * 3, 9, 4), i % 2 ? "#ffffff" : "#bfe0ea", "#7fa0b0", 1.2))) + G(596, 206, 0, .95, E(0, -18, 17, 20, "#fdfaf2", "#b7a88c", 1.5) + P("M-8 -38Q0 -48 8 -38Z", "#e2483a", "#8e1f18", 1.3) + P("M16 -20L28 -16L16 -11Z", "#f5a623", "#9a5a08", 1.2) + E(6, -26, 2.4, 2.4, "#2a2230")) + potte(h, 654, 203, .7, "#5f8fc4", 1),
    // Middag: fliser, lampe og urter
    middag: h => `<rect width="800" height="330" fill="${h.lin(["#cfe9e2", "#a9d6cd"])}"/>` + alle(9, r => alle(12, k => { const x = k * 74 - (r % 2 ? 37 : 0), t = frem("f" + r + k)(); return P(rr(x, 20 + r * 34, 70, 30, 4), t > .85 ? "#f7e3b2" : t > .7 ? "#8fc9bd" : "#ffffff", "", 0, t > .85 ? .8 : .42 + t * .25); }))
      + S("M40 30H330", "#7b8794", 6) + S("M40 28H330", "#d7dee6", 2.4) + [["sleiv", 84, .9], ["visp", 140, .9], ["stekespade", 200, .9], ["ose", 258, .95]].map(([r, x, s]) => S(`M${x} 30V42`, "#8894a3", 3) + red(h, r, x, 92, s, r === "ose" ? 0 : 137)).join("")
      + S("M600 0V34", "#3a3f4b", 4) + E(600, 126, 190, 120, "#fff0b8", "", 0, .45) + P("M534 92Q540 34 600 32Q660 34 666 92Z", h.lin(["#f2674f", "#c93a2c"]), "#7a1c18", 2) + E(600, 92, 66, 12, "#fff2c0", "#7a1c18", 2) + E(600, 94, 17, 13, "#fffdf0", "", 0)
      + hylle(h, 420, 212, 330) + potte(h, 470, 209, .8, "#f0a63a") + potte(h, 536, 209, .72, "#5f8fc4", 1) + krukke(h, 604, 212, "#d24a3a", "#3a3f4b", .8) + krukke(h, 648, 212, "#e7b24a", "#3a3f4b", .74) + krukke(h, 690, 212, "#6fae4a", "#3a3f4b", .8),
    // Dessert: fest, vimpler og små lys
    fest: h => `<rect width="800" height="330" fill="${h.lin(["#ffd9e6", "#ffc0d6"])}"/>` + alle(60, i => E((i * 97) % 800, (i * 53) % 320, 5, 5, "#fff", "", 0, .5))
      + S("M-10 34Q200 120 400 58T810 40", "#a4466c", 3) + alle(15, i => { const t = i / 14, x = 20 + t * 760, y = t < .5 ? 38 + Math.sin(t * 2 * Math.PI) * 50 + t * 40 : 58 - (t - .5) * 26 + Math.sin((t - .5) * 2 * Math.PI) * -10; return P(`M${r1(x - 19)} ${r1(y + 6)}H${r1(x + 19)}L${r1(x)} ${r1(y + 48)}Z`, ["#ffd23f", "#6cc3b8", "#ff7a59", "#8f7be0", "#ffffff"][i % 5], "#8a4a68", 1.3); })
      + alle(12, i => E(30 + i * 68, 150 + (i * 37 % 46), 17, 17, ["#fff3c4", "#ffe0f0", "#e4f7ff"][i % 3], "", 0, .7) + E(30 + i * 68, 150 + (i * 37 % 46), 7, 7, "#ffffff", "", 0, .9))
      + hylle(h, 60, 222, 210, "#d99ab4") + krukke(h, 100, 222, "#f48fb1", "#ffffff", .85) + krukke(h, 148, 222, "#8fd0c4", "#ffffff", .8) + G(212, 222, 0, 1, P("M-4 -30H4V-4H-4Z", "#fff", "#c79ab0", 1.2) + E(0, -3, 20, 4, "#fff", "#c79ab0", 1.2) + E(0, -31, 36, 6, "#fff", "#c79ab0", 1.4) + [-20, 0, 20].map((x, i) => P(`M${x - 8} -34H${x + 8}L${x + 6} -46H${x - 6}Z`, ["#ffb74d", "#7ecbbf", "#f06292"][i], "#8a4a68", 1) + E(x, -49, 9.500, 7, "#fff6e8", "#b98aa0", 1) + E(x, -57, 3, 3, "#e53935", "#8e1f18", .8)).join(""))
      + hylle(h, 520, 222, 220, "#d99ab4") + potte(h, 566, 219, .7, "#ffffff", 1) + G(640, 222, 0, 1, alle(3, i => P(rr(-26 + i * 3, -13 - i * 12, 52 - i * 6, 12, 3), ["#8f7be0", "#ffd23f", "#6cc3b8"][i], "#6a4a7a", 1.2))) + krukke(h, 702, 222, "#ffd23f", "#ffffff", .8)
  };
  /* ---------- Bordet: treverk eller rutete duk i perspektiv ---------- */
  const TOPP = 246;
  function bord(h, duk) {
    if (!duk || duk === "tre") { const f = "#d79a5c"; return `<rect y="${TOPP}" width="800" height="${520 - TOPP}" fill="${h.lin(["#c98a4c", "#dfa567", "#eab87c"])}"/>` + S(alle(13, i => { const x = -200 + i * 100; return `M${400 + (x - 400) * .52} ${TOPP}L${400 + (x - 400) * 1.35} 520`; }), "#a56a32", 2.4, .55) + S(alle(34, i => { const r = frem("bk" + i), y = TOPP + 14 + r() * 250, x = r() * 780, l = 30 + r() * 80; return `M${r1(x)} ${r1(y)}q${r1(l / 2)} ${r1(-2 + r() * 4)} ${r1(l)} 0`; }), "#b57a3e", 1.6, .5) + `<rect y="${TOPP - 3}" width="800" height="7" fill="#f3cd9a"/>`; }
    const [a, b] = duk, X = i => [400 + i * 34, 400 + i * 92], n = 13; let s = `<rect y="${TOPP}" width="800" height="${520 - TOPP}" fill="${b}"/>`, y = TOPP, d = 11, i = 0;
    for (let k = -n; k < n; k += 2) s += `<path d="M${X(k)[0]} ${TOPP}L${X(k)[1]} 520L${X(k + 1)[1]} 520L${X(k + 1)[0]} ${TOPP}Z" fill="${a}" opacity=".5"/>`;
    while (y < 520) { if (i % 2) s += `<rect y="${r1(y)}" width="800" height="${r1(d)}" fill="${a}" opacity=".5"/>`; y += d; d *= 1.27; i++; }
    return s + `<rect y="${TOPP - 3}" width="800" height="6" fill="${ly(b, .4)}"/>` + S(`M0 ${TOPP + 4}H800`, mk(a, .3), 1.4, .4);
  }
  // En vare: fra tegningene til Skolen, eller de små bildene vi har laget selv (EGNE i steg.js, 96 x 80)
  const bilde1 = (h, id, x, y, s, v, snu) => MAT[id] ? mat(h, id, x, y, s, v, snu) : STEG.EGNE[id] ? `<g transform="translate(${x} ${y})rotate(${v})scale(${s * 1.25})translate(-48 -40)">${STEG.EGNE[id](h)}</g>` : (() => { throw new Error("Ukjent ting på bordet: " + id); })();
  const PLASS = { bak: [[118, 268, 1.28], [686, 266, 1.28], [232, 240, 1.02], [570, 240, 1.02]], foran: [[92, 424, 1.42], [712, 428, 1.42], [206, 470, .95], [604, 474, .95]] };
  function hoved({ rett: r, rom = "morgen", duk, bak = [], foran = [], varm, s = 2.7, x = 400, y = 336, ekstra }) {
    const h = ny(r.length * 13 + r.charCodeAt(0)), NAT = { jordbaer: .52, blabaer: .5, bringebaer: .5, egg: .78, tomat: .7, hvitlok: .7, tyttebaer: .7, lime: .7, kiwi: .8, sitron: .8, smor: .9, sjokolade: .9, drue: .9 };
    const legg = (l, sted) => l.map((q, i) => { if (!q) return ""; const [idn, dx = 0, dy = 0, ss = 1, v = 0, snu] = Array.isArray(q) ? q : [q], [id, n = 1] = idn.split("*"), [X, Y, Z] = PLASS[sted][i] || PLASS[sted][0], verk = id.startsWith("#"), k = Z * ss * (NAT[id] || 1), side = X < 400 ? 1 : -1;
      const plass = [[[0, 0]], [[-26, 4], [24, -4]], [[-34, -2], [8, -16], [22, 22]], [[-34, 0], [4, -18], [32, 6], [-6, 22]]][Math.min(4, +n) - 1];
      const en = (px, py, nr) => `<g ${uskarp(h, 7)} opacity=".34">${E(px + 6, py + 46 * k, 50 * k, 12 * k, "#3a2412")}</g>` + (verk ? red(h, id.slice(1), px, py, k * 1.100, v) : bilde1(h, id, px, py, k, v + (nr ? (nr % 2 ? 9 : -8) : 0), snu)); return plass.map(([a, b], nr) => [b, en(X + dx + a * side * (1 + k * .5), Y + dy + b + (n > 1 ? 10 : 0), nr)]).sort((a, b) => a[0] - b[0]).map(q => q[1]).join(""); });
    const lys = h.rad([["#fff7dc", 0, .75], ["#fff7dc", .55, .16], ["#fff7dc", 1, 0]], { x: .5, y: .5, r: .5 }), vig = h.rad([["#3b2412", .62, 0], ["#3b2412", 1, .42]], { x: .5, y: .46, r: .72 });
    const orden = [...legg(bak, "bak")].join("");
    return svg(800, 520, h, `<g ${uskarp(h, 2.6)}>${ROM[rom](h)}</g><rect y="${TOPP - 60}" width="800" height="64" fill="${h.lin([["#3b2412", 0, 0], ["#3b2412", 1, .16]])}"/>` + bord(h, duk)
      + E(300, 330, 420, 210, lys) + orden + `<g ${uskarp(h, 11)} opacity=".42">${E(x + 14, y + 40 * s * .82, 74 * s, 21 * s, "#3a2412")}</g>` + rett(h, r, x, y, s) + (ekstra ? ekstra(h) : "") + legg(foran, "foran").join("")
      + (varm ? `<g ${uskarp(h, 3.2)}>` + S([-58, 0, 58].map((q, i) => `M${x + q} ${y - 34 * s}q-24 -24 0 -48t0 -46q-18 -18 0 -${30 + i % 2 * 14}`).join(""), "#ffffff", 11, .62) + "</g>" : "")
      + `<path d="M0 0L330 0L640 520L60 520Z" fill="${h.lin([["#fff6cf", 0, .26], ["#fff6cf", 1, 0]], 60)}"/><rect width="800" height="520" fill="${vig}"/>`);
  }
  /* ---------- Toppbildet på forsiden: Leo, Mira, Una og selen Selma lager mat (800 x 330) ---------- */
  function forside() {
    const h = ny(77), { person, selma } = F.folk, STR = "#1d1a2f";
    const hatt = (x, y, s = 1, v = 0) => `<g transform="translate(${x} ${y})rotate(${v})scale(${s})"><path d="M-25 2C-27 -10 -26 -16 -24 -20C-40 -22 -42 -46 -22 -48C-16 -64 16 -64 22 -48C42 -46 40 -22 24 -20C26 -16 27 -10 25 2Q0 9 -25 2Z" fill="${h.lin(["#ffffff", "#e6ecf3"])}" stroke="${STR}" stroke-width="2.600" stroke-linejoin="round"/><path d="M-24 -9Q0 -2 24 -9" fill="none" stroke="${STR}" stroke-width="2"/><path d="M-9 -22Q-11 -34 -14 -40M9 -22Q11 -34 14 -40M0 -21V-42" fill="none" stroke="#b9c6d3" stroke-width="2.400" stroke-linecap="round"/></g>`;
    const forkle = f => `<path d="M-17 -92H17L20 -74Q26 -60 25 -30H-25Q-26 -60 -20 -74Z" fill="${f}" stroke="${STR}" stroke-width="2.400" stroke-linejoin="round"/><path d="M-13 -58H13V-44Q13 -40 9 -40H-9Q-13 -40 -13 -44Z" fill="#ffffff" fill-opacity=".45" stroke="${STR}" stroke-width="1.600"/>`;
    const barn = (navn, x, o, f, hx = 0, hy = -158, hv = 0) => `<g transform="translate(${x} 338)scale(1.42)">${person(navn, { ...o, over: forkle(f) + (o.over || "") })}${hatt(hx, hy, 1.060, hv)}</g>`, T = 252;
    const s1 = (x, y, a) => `<g ${uskarp(h, 5)} opacity=".34">${E(x, y, a, a * .2, "#3a2412")}</g>`;
    const bolle = KJOV("({ kar, M })"), bs = (x, y, s, f, inne) => G(x, y, 0, s, bolle.kar(h, { rx: 42, ry: 11.500, rb: 26, hh: 36, bue: 1, f: bolle.M.farge(h, f), k: h.mork(f, .5), inne: h.lys(f, .6), inni: E(0, 1, 40, 10, inne, mk(inne, .3), 1) + S("M-24 1Q-8 -8 12 -4T28 2", ly(inne, .5), 2.200) }) + S("M-33 14Q-28 30 -16 38", "#fff", 3, .5));
    return svg(800, 330, h, `<g ${uskarp(h, 2.200)}>${ROM.morgen(h)}</g><path ${uskarp(h, 9)} d="M0 0L300 0L620 330L40 330Z" fill="${h.lin([["#fff6cf", 0, .4], ["#fff6cf", 1, 0]], 60)}"/>`
      + barn("leo", 176, { munn: "ler", v: [-30, -66], h: [40, -74] }, "#f2674f") + barn("mira", 404, { munn: "smil", v: [-42, -72], h: [36, -62] }, "#ffd23f", 0, -160, 3) + barn("una", 610, { munn: "ler", v: [-34, -66], h: [40, -96], over: "" }, "#8fd0c4") + `<g transform="translate(728 330)scale(1.050)">${selma({ lue: null })}</g>`
      + `<rect y="${T}" width="800" height="${330 - T}" fill="${h.lin(["#d9a263", "#eab87c", "#d99a5a"])}"/><rect y="${T - 3}" width="800" height="7" fill="#f7d7a6"/>` + S(`M0 ${T + 24}H800M0 ${T + 52}H800`, "#b57a3e", 1.600, .6)
      + s1(56, 300, 44) + mat(h, "melk", 40, 268, .82) + mat(h, "egg", 92, 292, .62) + s1(292, 300, 62) + bs(290, 252, 1.150, "#4f8fc4", "#f8e3a8") + red(h, "visp", 322, 226, .92, 180) + s1(174, 312, 60) + rett(h, "pizza", 176, 286, .74)
      + s1(424, 312, 60) + rett(h, "pannekaker", 428, 284, .74) + s1(556, 306, 48) + rett(h, "blabaermuffins", 556, 280, .7) + mat(h, "tomat", 366, 306, .42) + mat(h, "basilikum", 498, 268, .5) + s1(668, 308, 40) + rett(h, "fruktsalat", 672, 286, .56) + mat(h, "jordbaer", 748, 306, .34) + mat(h, "jordbaer", 772, 298, .34, 12)
      + `<rect width="800" height="330" fill="${h.rad([["#3b2412", .7, 0], ["#3b2412", 1, .3]], { x: .5, y: .5, r: .75 })}"/>`);
  }
  const NYE = {};
  return { hoved, forside, NYE, ny, svg, mat, rett, red, uskarp, krukke, ROM, bord };
})();
