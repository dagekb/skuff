/* Samfunnskunnskap VG1: Husregler for fem. Hode, tegninger, ordliste og kapittel 1. Kapittel 2 til 8 står i samfunnskunnskapb.js til samfunnskunnskaph.js.
   Den røde tråden: fem borteboere i et hus i en oppdiktet by skriver husregler før rommene trekkes ved loddtrekning. Det som skjer på trekningsdagen (8B), skal ikke røpes før.
   Kvernhavn, huset, personene og tallene om huset er funnet på. Alt annet er fakta: Lovdata, SSB, FHI, NOVA, Medietilsynet, Høyesterett, UNDP, SNL m.fl., slått opp 24. og 25. desember 2026.
   Husets tall (skript): rom 7, 8, 10, 12 og 13 m² = 50 m², leie 24 000 kr = 480 kr/m². Innflytting lørdag 16. august 2025, trekning søndag 14. desember 2025, slutt fredag 19. juni 2026. */
{
const I = "#26252d", PAP = "#fbf6e9";
const LYS = { rod: "#f8d9d0", bla: "#d6e4f5", gronn: "#d5ead8", gul: "#fbecbf", lilla: "#e4dcf5", graa: "#e8e6ee", oransje: "#fde3c2" };
const st = (d, f = "none", w = 2.4) => `<path d="${d}" fill="${f}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const re = (x, y, b, h, f = PAP, r = 0, w = 2.4) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${f}" stroke="${I}" stroke-width="${w}"/>`;
const ci = (x, y, r, f = PAP, w = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${I}" stroke-width="${w}"/>`;
const te = (x, y, s, t, f = I, a = "middle", v = 700) => `<text x="${x}" y="${y}" font-size="${s}" font-weight="${v}" text-anchor="${a}" fill="${f}">${t}</text>`;
const tl = (x, y, t, { s = 18, a = "middle", f = "ink", v = 600, l = 1.25 } = {}) => { const r = [].concat(t); return r.map((q, i) => F.tx(x, y + s * .35 + (i - (r.length - 1) / 2) * s * l, q, { s, a, f, v })).join(""); };
const kasse = (x, y, b, h, t, { f = "var(--kort)", k = "var(--ink)", s = 18, v = 700, r = 8 } = {}) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${f}" stroke="${k}" stroke-width="2.4"/>` + tl(x + b / 2, y + h / 2, t, { s, v });
const pil = (x1, y1, x2, y2, { k = "var(--ink)", b = 3 } = {}) => { const v = Math.atan2(y2 - y1, x2 - x1), p = (d, o) => `${rd(x2 - d * Math.cos(v) + o * Math.sin(v))} ${rd(y2 - d * Math.sin(v) - o * Math.cos(v))}`; return `<path d="M${x1} ${y1}L${p(9, 0)}" stroke="${k}" stroke-width="${b}"/><path d="M${x2} ${y2}L${p(14, 7)}L${p(14, -7)}Z" fill="${k}"/>`; };
// Tingene som viser hvem som bor hvor, ca. 40 x 40 med nullpunkt nede i midten
const TING = {
  trombone: () => st("M-20 -8H8q8 0 8 -7t-8 -7H-14", "none", 3) + st("M-14 -22H16M-20 -8v-6", "none", 3) + st("M8 -8l14 -9v18Z", "#d9a93a", 2),
  verktoy: () => re(-17, -18, 34, 18, "#c8442f", 3) + st("M-7 -18v-6h14v6", "none", 2.6) + re(-3, -13, 6, 5, "#e9c13f", 1, 1.6),
  gryte: () => re(-15, -20, 30, 20, "#8f9ca2", 3) + st("M-19 -14h4M15 -14h4M-17 -20h34M0 -20v-4", "none", 2.8),
  eske: () => re(-16, -24, 32, 24, "#c79c6d", 1) + st("M-16 -24l5 -6h22l5 6M0 -24v9", "none", 2),
  ball: () => ci(0, -13, 13, "#e8833a") + st("M-13 -13q13 -8 26 0M0 -26q-7 13 0 26", "none", 1.8)
};
const HJEMME = { 1: "trombone", 2: "verktoy", 3: "gryte", 4: "eske", 5: "ball" };
const vindu = (x, y, lys) => re(x, y, 26, 32, lys ? "#ffe49a" : "#7f97a8", 0, 2) + st(`M${x + 13} ${y}v32M${x} ${y + 15}h26`, "none", 1.6);
// Huset sett tvers gjennom. lys: rommene det lyser i. hvem: tingene i rommene. aapen: det siste rommet er åpnet (bare i kapittel 8)
const hus = ({ lys = [1, 2, 3, 4, 5], hvem = HJEMME, aapen = false, alt = "" } = {}) => {
  const V = "#f3e3b0", M = "#8a97a0", v = i => lys.includes(i) ? V : "#c3ccd2", rom = (i, x, y, b, h, m) => re(x, y, b, h, v(i)) + vindu(x + b / 2 - 13, y + 14, lys.includes(i)) + te(x + b / 2, y + 66, 17, "Rom " + i) + te(x + b / 2, y + 84, 15, m + " m²", I, "middle", 600) + (hvem[i] ? `<g transform="translate(${x + b / 2} ${y + h - 6})">${TING[hvem[i]]()}</g>` : "");
  return F.svg(640, 474, `<rect width="640" height="474" rx="8" fill="#bcd3df"/><path d="M0 330q90 -46 190 -22t210 -14t240 16V474H0Z" fill="#9dbccb"/><path d="M0 434H640V474H0Z" fill="#7f9a78"/>` +
    st("M118 176L360 34L602 176Z", "#a4503a", 3) + st("M176 170L360 62L544 170Z", "#e6d8b8", 2) + re(286, 84, 150, 88, v(5)) + vindu(348, 90, lys.includes(5)) + te(361, 139, 17, "Rom 5") + te(326, 163, 15, "13 m²", I, "middle", 600) + (hvem[5] ? `<g transform="translate(406 169)">${TING[hvem[5]]()}</g>` : "") +
    re(130, 172, 460, 262, "#efe2c2", 0, 3) + rom(2, 130, 172, 92, 130, 8) + (aapen ? re(222, 172, 115, 130, V) + vindu(266, 186, 1) + te(279, 238, 17, "Rom 6") + te(279, 256, 15, "10 m²", I, "middle", 600) + (hvem[6] ? `<g transform="translate(279 296)">${TING[hvem[6]]()}</g>` : "") : re(222, 172, 115, 130, "#5d6970") + re(258, 212, 44, 90, "#8b5a3c") + ci(294, 260, 3.4, "#e9c13f", 1.6)) + rom(3, 337, 172, 115, 130, 10) + rom(4, 452, 172, 138, 130, 12) +
    st("M590 296h34v-34M604 262v34M614 262v34M594 262h30", "none", 2.4) +
    rom(1, 130, 302, 84, 132, 7) + re(214, 302, 66, 132, "#cfe3ea") + st("M226 434V340q0 -12 12 -12t12 10M243 340h16", "none", 3) + te(247, 322, 15, "Bad", I, "middle", 600) +
    re(280, 302, 84, 132, "#e9dcc4") + te(322, 322, 15, "Gang", I, "middle", 600) + Array.from({ length: 6 }, (_, i) => st(`M${290 + i * 12.8} 340v5q0 5 5 5`, "none", 2)).join("") + st("M286 340h72", "none", 2.6) + re(306, 368, 32, 66, "#4d7d9f") + ci(332, 402, 2.4, "#e9c13f", 1.2) +
    re(364, 302, 106, 132, "#efe7d6") + te(417, 322, 15, "Kjøkken", I, "middle", 600) + re(372, 356, 30, 78, "#f6f6f4", 3) + st("M372 384h30", "none", 2) + re(378, 362, 18, 18, "#fff", 0, 1.4) + st("M412 434v-32h50v32M408 402h58", "none", 2.8) +
    re(470, 302, 120, 132, "#e7dccb") + te(530, 322, 15, "Stue", I, "middle", 600) + st("M480 434v-34q0 -10 10 -10h80q10 0 10 10v34Z", "#6f8f6a") + st("M492 434v-20h76v20M530 414v20", "none", 2) +
    st("M66 434v-60", "none", 5) + [0, 1, 2, 3, 4, 5].map(i => re(22 + (i % 3) * 30, 322 + Math.floor(i / 3) * 27, 28, 24, "#4f8a5b", 2, 2) + st(`M${27 + (i % 3) * 30} ${330 + Math.floor(i / 3) * 27}h18`, "none", 2)).join(""), { alt: alt || "Huset sett tvers gjennom. Rom 1 på 7 m² ligger i første etasje ved siden av badet, sammen med gang, kjøkken og stue. I andre etasje ligger rom 2 på 8 m², en låst dør, rom 3 på 10 m² og rom 4 på 12 m² med balkong. Rom 5 på 13 m² er på loftet.", maks: 700 });
};
// Arket på kjøleskapet. Den første linjen og paragrafene slik de lyder når de er vedtatt
const PARA = ["Den som vil ha en regel, må ha en grunn.", "En lukket dør er et nei. Et bilde er også en dør.", "Alle får se tallene. Ingen får bruke dem til noe annet.", "Likt er ikke alltid rettferdig. Da må vi si hvorfor.", "Arbeid er arbeid, også når ingen ser det.", "Flertallet bestemmer det som gjelder alle.", "Vi spør dem det går ut over, før vi bestemmer."];
const ark = (n, { ekstra = [], alt = "" } = {}) => { const R = Math.max(8, n), h = 92 + R * 40; return F.svg(640, h, `<rect width="640" height="${h}" rx="6" fill="#d7dee2"/><rect x="26" y="16" width="588" height="${h - 34}" fill="#fffdf6" stroke="${I}" stroke-width="2"/>` + ci(320, 18, 9, "#c8442f") + te(320, 56, 21, "Vi fem som bor her, er enige om dette:") + Array.from({ length: R }, (_, i) => `<path d="M46 ${92 + i * 40}H594" stroke="#c9c2ae" stroke-width="1.4"/>` + te(50, 84 + i * 40, 18, "§ " + (i + 1), i < n ? "#8c2f3a" : "#8d8778", "start", 800) + (i < n ? te(94, 84 + i * 40, 18, PARA[i], I, "start", 600) : "")).join("") + ekstra.join(""), { alt: alt || "Arket på kjøleskapet. Vi fem som bor her, er enige om dette: " + PARA.slice(0, n).map((p, i) => `Paragraf ${i + 1}: ${p}`).join(" ") + (n < 8 ? " Resten av linjene er tomme." : ""), maks: 640 }); };
const SP = ["Hvem bestemmer?", "Hvem betaler?", "Hva skjer med den", "Hvem ble"], SP2 = ["", "", "som bryter regelen?", "ikke spurt?"];
const K = {
  I, PAP, LYS, st, re, ci, te, tl, kasse, pil, TING, hus, ark, PARA,
  // De fire spørsmålene, i huset og i samfunnet: [[["linje", "linje"], ["linje", "linje"]], …], høyst 24 tegn på hver linje
  fire: R => { const h = 86; return F.svg(640, 46 + 4 * h, `<rect x="0" y="0" width="640" height="${46 + 4 * h}" rx="8" fill="var(--kort)" stroke="var(--ink)" stroke-width="2"/>` + F.tx(294, 30, "I huset", { s: 19 }) + F.tx(518, 30, "I samfunnet", { s: 19 }) + R.map(([a, b], i) => { const y = 42 + i * h; return `<rect x="10" y="${y}" width="168" height="${h - 8}" rx="6" fill="${LYS.gul}"/><rect x="186" y="${y}" width="216" height="${h - 8}" rx="6" fill="${LYS.bla}"/><rect x="410" y="${y}" width="220" height="${h - 8}" rx="6" fill="${LYS.gronn}"/>` + `<g style="--ink:${I}">` + tl(94, y + (h - 8) / 2, SP2[i] ? [SP[i], SP2[i]] : [SP[i]], { s: 17, v: 700 }) + tl(294, y + (h - 8) / 2, a, { s: 17, v: 500 }) + tl(520, y + (h - 8) / 2, b, { s: 17, v: 500 }) + "</g>"; }).join(""), { alt: "De fire spørsmålene. " + R.map(([a, b], i) => `${SP[i]} ${SP2[i]}`.trim() + ` I huset: ${[].concat(a).join(" ")}. I samfunnet: ${[].concat(b).join(" ")}.`).join(" "), maks: 660 }); },
  // Vannrett linje med merker på datoer: [["9. nov.", ["linje", "linje"]], …], tekst annenhver over og under
  linje: (L, { alt = "", maks = 640, farge = "bla", h = 214 } = {}) => { const n = L.length, m = h / 2, X = i => 64 + i * (512 / (n - 1)); return F.svg(640, h, F.linje(14, m, 626, m, { b: 4, f: "graa" }) + L.map(([d, t], i) => { const o = i % 2 === 0, x = X(i), r = [].concat(t), a = i === 0 ? "start" : i === n - 1 ? "end" : "middle", ax = i === 0 ? 14 : i === n - 1 ? 626 : x; return `<circle cx="${x}" cy="${m}" r="9" fill="${FARGE[farge]}" stroke="var(--ink)" stroke-width="2"/>` + F.tx(ax, o ? m - 22 - r.length * 21 : m + 36, d, { s: 18, a }) + r.map((q, j) => F.tx(ax, (o ? m - 22 - (r.length - 1 - j) * 21 : m + 58 + j * 21), q, { s: 17, a, v: 500 })).join(""); }).join(""), { alt: alt || L.map(([d, t]) => d + ": " + [].concat(t).join(" ")).join(". ") + ".", maks }); },
  // Liggende søyler med lange navn: [[navn, verdi, farge, tekst?], …]
  liggende: (rader, { enhet = "", alt = "", nb = 250, maks = 620, tak, rh = 40 } = {}) => { const m = tak || Math.max(...rader.map(r => r[1])); return F.svg(640, rader.length * rh + 8, rader.map(([n, v, f, t], i) => { const y = 6 + i * rh, w = Math.max(2, v / m * (540 - nb)); return F.tx(nb - 12, y + (rh - 8) / 2 + 7, n, { s: 18, a: "end", v: 500 }) + `<rect x="${nb}" y="${y}" width="${rd(w)}" height="${rh - 8}" fill="${FARGE[f] || f || FARGE.bla}" stroke="var(--ink)" stroke-width="2"/>` + F.tx(nb + w + 8, y + (rh - 8) / 2 + 7, t || tall(v) + enhet, { s: 18, a: "start" }); }).join(""), { alt: alt || rader.map(r => r[0] + ": " + (r[3] || tall(r[1]) + enhet)).join(". ") + ".", maks }); },
  // To spalter med overskrift og punkter: [tittel, [punkt, …], farge]
  spalter: (S, { alt = "", maks = 640, s = 17 } = {}) => { const n = S.length, b = (640 - (n - 1) * 14) / n, m = Math.max(...S.map(x => x[1].flatMap(p => [].concat(p)).length)), pk = Math.max(...S.map(x => x[1].length)), h = 60 + m * 22 + pk * 10; return F.svg(640, h, `<g style="--ink:${I}">` + S.map(([t, L, f], i) => { const x = i * (b + 14); let y = 70; return `<rect x="${rd(x + 1)}" y="1" width="${rd(b - 2)}" height="${h - 2}" rx="8" fill="${LYS[f] || f}" stroke="${I}" stroke-width="2"/>` + F.tx(x + b / 2, 32, t, { s: 19 }) + `<path d="M${rd(x + 14)} 44h${rd(b - 28)}" stroke="${I}" stroke-width="1.6"/>` + L.map(p => { const r = [].concat(p), ut = r.map((q, j) => F.tx(x + 16, y + j * 22, q, { s, a: "start", v: 500 })).join(""); y += r.length * 22 + 10; return ut; }).join(""); }).join("") + "</g>", { alt: alt || S.map(([t, L]) => t + ": " + L.map(p => [].concat(p).join(" ")).join(". ") + ".").join(" "), maks }); },
  // Kurver med navn der man vil ha dem: [{ n: navn, p: [[x, y], …], f: farge, ved: [x, y], a: anker, stip }, …]
  kurver: (S, { x: [x0, x1], xt, y1, yt, tittel = "", alt, h = 330, maks = 600, enhet = "" } = {}) => { const X = v => 62 + (v - x0) / (x1 - x0) * 556, Y = v => h - 34 - v / y1 * (h - 76); return F.svg(640, h, F.tx(4, 20, tittel, { s: 17.5, a: "start", v: 600 }) + yt.map(v => `<path d="M62 ${rd(Y(v))}H620" stroke="var(--ink)" opacity=".2" stroke-width="1.2"/>` + F.tx(54, Y(v) + 6, tall(v) + enhet, { s: 17, a: "end", v: 600 })).join("") + xt.map(v => { const [t, n] = Array.isArray(v) ? v : [v, String(v)]; return F.tx(X(t), h - 10, n, { s: 17, v: 600 }); }).join("") + S.map(({ n, p, f, ved, a = "start", stip, prikk = true }, i) => `<path d="M${p.map(([x, y]) => rd(X(x)) + " " + rd(Y(y))).join("L")}" fill="none" stroke="${FARGE[f] || f}" stroke-width="4"${stip ? ' stroke-dasharray="10 7"' : ""}/>` + (prikk ? p.map(([x, y]) => i % 2 ? `<rect x="${rd(X(x) - 5)}" y="${rd(Y(y) - 5)}" width="10" height="10" fill="${FARGE[f] || f}" stroke="var(--ink)" stroke-width="1.6"/>` : `<circle cx="${rd(X(x))}" cy="${rd(Y(y))}" r="5.6" fill="${FARGE[f] || f}" stroke="var(--ink)" stroke-width="1.6"/>`).join("") : "") + (ved ? tl(X(ved[0]), Y(ved[1]), [].concat(n), { s: 17.5, a, v: 700 }) : "")).join(""), { alt: alt || tittel + ". " + S.map(({ n, p }) => [].concat(n).join(" ") + ": " + p.map(([x, y]) => `${x}: ${tall(y)}${enhet}`).join(", ")).join(". ") + ".", maks }); },
  // En gang i ring med fire ledd
  ring: (t, alt) => F.svg(640, 268, `<g style="--ink:${I}">` + kasse(20, 10, 230, 78, t[0], { f: LYS.bla }) + kasse(390, 10, 230, 78, t[1], { f: LYS.gul }) + kasse(390, 180, 230, 78, t[2], { f: LYS.bla }) + kasse(20, 180, 230, 78, t[3], { f: LYS.gul }) + "</g>" + pil(254, 49, 386, 49) + pil(505, 92, 505, 176) + pil(386, 219, 254, 219) + pil(135, 176, 135, 92) + tl(320, 134, ["og så", "på nytt"], { v: 700 }), { alt, maks: 560 }),
  sjekkliste: (tittel, L) => F.svg(640, 52 + L.length * 40, F.tx(14, 28, tittel, { s: 21, a: "start" }) + L.map((t, i) => `<rect x="14" y="${50 + i * 40}" width="26" height="26" rx="4" fill="#fff" stroke="${I}" stroke-width="2.4"/>` + F.tx(54, 70 + i * 40, t, { s: 18.5, a: "start", v: 500 })).join(""), { alt: tittel + ": " + L.join(". ") + ".", maks: 620 }),
  // Samtale på papir: [["Navn", "replikk"], …] som løpende tekst
  replikker: L => L.map(([n, t]) => `**${n}:** ${t}`).join("\n\n")
};
// ---------- Figurer til kapittel 1 ----------
const MORGEN = [33, 36, 33, 37, 31, 37, 34, 33, 39, 34];
const dusj = () => { const Y = v => 262 - v * 5.6; return F.svg(640, 300, [0, 10, 20, 30, 40].map(v => `<path d="M58 ${Y(v)}H630" stroke="var(--ink)" opacity=".2" stroke-width="1"/>` + F.tx(50, Y(v) + 6, v, { s: 17, a: "end", v: 600 })).join("") + F.tx(4, 18, "Minutter i dusjen, alle fem til sammen", { s: 17, a: "start", v: 600 }) + MORGEN.map((v, i) => `<rect x="${66 + i * 56 + (i > 4 ? 8 : 0)}" y="${Y(v)}" width="42" height="${v * 5.6}" fill="${v > 35 ? FARGE.bla : "#d9d5cc"}" stroke="var(--ink)" stroke-width="2"/>` + `<g style="--ink:${v > 35 ? "#fff" : I}">` + F.tx(87 + i * 56 + (i > 4 ? 8 : 0), Y(v) + 54, v, { s: 17 }) + "</g>" + F.tx(87 + i * 56 + (i > 4 ? 8 : 0), 286, "ma ti on to fr".split(" ")[i % 5], { s: 17, v: 500 })).join("") + F.linje(58, Y(35), 632, Y(35), { f: "rod", b: 3, stiplet: true }), { alt: "Søylediagram over ti skolemorgener. Minutter i dusjen til sammen: " + MORGEN.join(", ") + ". Den stiplede grensen går ved 35 minutter. Fire morgener ligger over: 36, 37, 37 og 39.", maks: 640 }); };
const dugg = () => F.svg(640, 230, `<g style="--ink:${I}">` + kasse(200, 8, 240, 60, ["Lange dusjer"], { f: LYS.gul }) + kasse(14, 150, 240, 66, ["Dugg på speilet"], { f: LYS.bla }) + kasse(386, 150, 240, 66, ["Varmtvannet", "tar slutt"], { f: LYS.bla }) + "</g>" + pil(262, 72, 160, 146) + pil(378, 72, 480, 146) + F.linje(262, 183, 378, 183, { stiplet: true, f: "graa" }) + tl(320, 128, ["følges ad, men", "påvirker ikke", "hverandre"], { s: 16, v: 500 }), { alt: "Lange dusjer fører både til dugg på speilet og til at varmtvannet tar slutt. Dugg og tomt varmtvann følges ad, men påvirker ikke hverandre.", maks: 560 });
const sondag = () => K.liggende([["Alle slags butikker", 29, "oransje"], ["Butikken bestemmer", 45, "oransje"], ["Handle dagligvarer", 53, "oransje"], ["Bra med annerledes dag", 75, "bla"]], { enhet: " %", nb: 250, tak: 100, alt: "Andelen som er helt eller delvis enig. Det bør bli mulig å handle i alle slags butikker på søndager: 29 prosent. Alle butikker bør selv få bestemme om de vil holde åpent på søndager: 45 prosent. Jeg liker å ha muligheten til å handle dagligvarer på søndager: 53 prosent. Det er bra å ha en annerledes dag i uken: 75 prosent." });
// Politiske akser med to motsatte ender hver. Ingen partier er plassert
const akser = () => F.svg(640, 400, F.linje(60, 200, 580, 200, { b: 3 }) + F.linje(320, 44, 320, 356, { b: 3 }) + pil(320, 200, 592, 200) + pil(320, 200, 48, 200) + pil(320, 200, 320, 36) + pil(320, 200, 320, 364) + F.tx(320, 22, "Tradisjon og orden", { s: 18 }) + F.tx(320, 392, "Den enkeltes frihet", { s: 18 }) + tl(8, 236, ["Mer fellesskap og", "offentlig styring"], { a: "start" }) + tl(632, 236, ["Mer marked og", "privat eierskap"], { a: "end" }) + `<g style="--ink:${I}">` + kasse(70, 72, 216, 62, ["Fellesskapet styrer", "økonomien og vernet"], { f: LYS.lilla, s: 17, v: 500 }) + kasse(354, 72, 216, 62, ["Fritt marked,", "varsom endring"], { f: LYS.bla, s: 17, v: 500 }) + kasse(70, 284, 216, 62, ["Utjevning og", "frie livsvalg"], { f: LYS.rod, s: 17, v: 500 }) + kasse(354, 284, 216, 62, ["Fritt marked og", "frie livsvalg"], { f: LYS.gul, s: 17, v: 500 }) + "</g>", { alt: "To akser som krysser hverandre. Den vannrette går fra mer fellesskap og offentlig styring til mer marked og privat eierskap. Den loddrette går fra tradisjon og orden til den enkeltes frihet. De fire feltene viser at holdninger til økonomi og til verdier kan kombineres fritt.", maks: 600 });
const vekt = () => F.flyt(["**Sak.** Hva gjelder det, og hvorfor er det ikke opplagt?", "**For.** Det beste argumentet, i den beste formen. Hvem mener det, og hvorfor?", "**Mot.** Det beste svaret fra den andre siden.", "**Avveining.** Hva veier tyngst, for hvem, og når?", "**Konklusjon.** Følger den av det du nettopp skrev?"]);

const ORDLISTA = {
  "allmenngjort": "sagt om en tariffavtale som er gjort gjeldende for alle i en bransje, også dem uten tariffavtale",
  "angrerett": "retten til å gå fra et kjøp på nett innen 14 dager, med noen unntak",
  "assimilering": "at en minoritet må gi opp sitt eget for å bli som majoriteten",
  "autokrati": "styre uten reell kontroll fra folket",
  "autoritet": "makt som folk godtar som rettmessig",
  "avvergingsplikt": "plikten alle har til å prøve å hindre visse alvorlige lovbrudd, blant annet overgrep",
  "bakenforliggende variabel": "en tredje ting som forklarer hvorfor to andre følger hverandre",
  "belegg": "det som gjør at vi kan tro på en påstand: tall, kilder eller erfaringer",
  "BNP": "bruttonasjonalproduktet, verdien av alt et land produserer av varer og tjenester på et år",
  "bærekraftig utvikling": "å dekke behovene i dag uten å ødelegge for dem som kommer etter",
  "dagsorden": "hva det blir snakket om, og når",
  "dataminimering": "å ikke samle inn flere opplysninger enn man trenger",
  "desinformasjon": "falsk eller villedende informasjon som spres med vilje",
  "diskriminering": "å bli dårligere behandlet på grunn av hvem du er, uten saklig grunn",
  "drøfte": "å veie flere syn mot hverandre og komme fram til noe begrunnet",
  "eksterne virkninger": "følger av et kjøp eller en produksjon som rammer eller gleder andre enn dem som handler",
  "etnosentrisme": "å bruke sin egen kultur som målestokk for alle andre",
  "fagforening": "organisasjon der arbeidstakere står sammen om lønn og vilkår",
  "fast mindretall": "en gruppe som taper hver gang, uansett hva saken gjelder",
  "feilslutning": "et argument som ser riktig ut, men der konklusjonen ikke følger av grunnen",
  "fellesgode": "noe alle har glede av, også den som ikke har bidratt",
  "folkerett": "reglene som gjelder mellom stater, også i krig",
  "folketrygden": "den felles trygdeordningen i Norge, fra 1967",
  "forholdstallsvalg": "valg der partiene får plasser omtrent etter hvor stor andel av stemmene de får",
  "formue": "det du eier, minus det du skylder",
  "formålsutglidning": "at opplysninger blir brukt til noe annet enn de ble samlet inn for",
  "fornorsking": "statens politikk for at samer, kvener og andre skulle gi opp språk og kultur og bli norske",
  "frontfaget": "industrien, som forhandler først i lønnsoppgjørene og setter rammen for andre",
  "Gini-koeffisienten": "mål på ulikhet fra 0 (alle har like mye) til 1 (én har alt)",
  "gratispassasjer": "en som nyter godt av et fellesgode uten å bidra",
  "grønnvasking": "å få noe til å se mer miljøvennlig ut enn det er",
  "handlingsregelen": "regelen om at staten over tid bare skal bruke omtrent det Oljefondet ventes å tjene",
  "hatefull ytring": "en ytring som er forbudt fordi den truer eller håner noen på grunn av for eksempel hudfarge, tro eller seksuell orientering",
  "HDI": "FNs indeks for levealder, skolegang og inntekt",
  "hersketeknikk": "en måte å holde noen nede på uten å si det høyt",
  "hypotese": "en antakelse som kan prøves",
  "ideologi": "et sett av tanker om hvordan samfunnet er og bør være",
  "inflasjon": "at prisene stiger, slik at pengene blir mindre verdt",
  "inhabil": "å stå så nær en sak at man ikke skal være med på å avgjøre den",
  "innovasjon": "noe nytt som blir tatt i bruk og skaper verdi",
  "internalisert": "sagt om en norm som er blitt en del av deg, så du følger den når ingen ser på",
  "konsultere": "her: å snakke med Sametinget og samiske interesser før et vedtak, for virkelig å prøve å bli enige",
  "korrelasjon": "at to ting følger hverandre, uten at den ene må være årsak til den andre",
  "korrupsjon": "å gi eller ta imot en fordel for å misbruke en stilling",
  "kreativ ødeleggelse": "at det nye i økonomien vokser fram ved å slå ut det gamle",
  "kulturell kapital": "kunnskap, språk og vaner som gir fordeler, for eksempel på skolen",
  "kulturrelativisme": "tanken om at en kultur må forstås ut fra seg selv",
  "kvalitativ": "sagt om metode som går i dybden hos noen få",
  "kvantitativ": "sagt om metode som teller og måler hos mange",
  "legalitetsprinsippet": "at staten må ha grunnlag i lov for å gripe inn overfor deg",
  "levestandard": "materielle forhold som inntekt, bolig, helse og utdanning",
  "livskvalitet": "hvordan livet er og oppleves",
  "maktfordeling": "at makten er delt mellom Stortinget, regjeringen og domstolene",
  "medborger": "en som tar del i samfunnet og regner seg som medansvarlig",
  "mistillit": "vedtak i Stortinget om at regjeringen eller en statsråd må gå",
  "negativ sosial kontroll": "press, trusler eller tvang for å få noen til å følge familiens eller gruppas normer",
  "norm": "en regel for hvordan man bør oppføre seg, skrevet eller uskrevet",
  "parlamentarisme": "at regjeringen må ha støtte i, eller i det minste bli tålt av, Stortinget",
  "personopplysning": "en opplysning som kan knyttes til en bestemt person",
  "primærnæring": "næring som henter noe fra naturen: jordbruk, skogbruk og fiske",
  "problemstilling": "et avgrenset spørsmål du ikke vet svaret på, og som kan undersøkes",
  "realvekst": "vekst når prisstigningen er trukket fra",
  "relativ fattigdom": "å ha så lite at man ikke kan leve som de fleste rundt seg",
  "reliabilitet": "om en undersøkelse ville ha gitt samme svar hvis den ble gjort på nytt",
  "representativt": "sagt om et utvalg som ligner på hele gruppen det skal si noe om",
  "rollekonflikt": "at forventningene til to av rollene dine kolliderer",
  "samtykke": "et frivillig ja som er tydelig og avgrenset, og som kan trekkes",
  "sanksjon": "en reaksjon som belønner eller straffer",
  "sekundærsosialisering": "sosialiseringen som skjer utenfor den nærmeste familien",
  "sentralisering": "at stadig flere bor i og rundt byer",
  "sivil ulydighet": "å bryte en lov åpent og uten vold for å stanse noe man mener er galt, og godta straffen",
  "sosial mobilitet": "at folk flytter seg opp eller ned i forhold til foreldrene sine",
  "sosialisering": "at vi lærer normer, verdier og roller av dem rundt oss",
  "sperregrense": "andelen stemmer et parti må ha for å få del i utjevningsmandatene, i Norge 4 prosent",
  "stråmann": "en dårligere utgave av motpartens argument, laget for å være lett å slå",
  "tariffavtale": "avtale om lønn og vilkår mellom en fagforening og en arbeidsgiver eller arbeidsgiverorganisasjon",
  "trepartssamarbeidet": "samarbeidet mellom arbeidstakere, arbeidsgivere og staten",
  "universelle ordninger": "velferd som gjelder alle, ikke bare dem som har minst",
  "urfolk": "folk som bodde i et område før dagens statsgrenser ble trukket, og som har beholdt noe av sin egen kultur",
  "utenforskap": "å ikke være en del av skole, arbeid eller fellesskap",
  "uvitenhetens slør": "Rawls sin test: å lage reglene uten å vite hvilken plass man selv får",
  "validitet": "om du måler det du sier at du måler"
};

bok("samfunnskunnskap", {
  navn: "Samfunnskunnskap",
  under: "Husregler for fem",
  fag: ["samfunn"], trinn: 11, kurs: "Samfunnskunnskap", sett: ["samfunn-sk"], tegn: [],
  om: "Fem ungdommer som ikke kjenner hverandre, flytter inn i samme hus. Rommene er ulike. Huseieren har ett krav: De skal skrive husreglene selv, og reglene skal være ferdige før det blir trukket lodd om hvem som får hvilket rom.\n\nDa må de svare på de samme spørsmålene som et helt samfunn. Hvem bestemmer? Hvem betaler? Hva gjør man med den som bryter regelen? Og hvem ble ikke spurt?\n\nBoka dekker samfunnskunnskap på VG1: metode og argumentasjon, identitet og grenser, penger og personvern, ulikhet og ytringsfrihet, arbeid og velferd, demokrati og makt, menneskerettigheter, konflikter og livskvalitet. Den har oppgaver på fem nivåer med fasit, drøftinger i full lengde og et kapittel om å vise hva du kan på muntlig eksamen.",
  forside: () => K.hus(),
  ord: ORDLISTA, K
}, () => [

/* ==================== 1 UNDERSØKE OG ARGUMENTERE ==================== */
{
  navn: "Undersøke og argumentere",
  f: K.hus(),
  laer: ["Lage en problemstilling, velge metode og vurdere om svaret holder", "Gjennomføre en liten undersøkelse der personvernet er i orden", "Vurdere kilder, også dem som er laget av en maskin", "Bygge et argument, finne feil i andres og se hvilke interesser og verdier som ligger bak", "Forklare de viktigste politiske ideologiene uten å gjøre narr av noen av dem", "Drøfte en sak skriftlig, med begge sider i sin beste form"],
  inn: [
    `Lørdag 16. august 2025 flytter fem ungdommer inn i et gult hus i Kvernhavn. De kjenner ikke hverandre. De har to ting til felles: Det er for langt hjem til å reise fram og tilbake hver dag, og på mandag begynner de på den samme videregående skolen.

    Rommene er ikke like store. Det beste er på tretten kvadratmeter og ligger på loftet. Det minste er på sju, og veggen er felles med dusjen. Den som kommer først, tar det største. Den som kommer sist, tar det som er igjen.

    - **Risten** går på idrettsfag og er keeper i håndball. Hun kom først og har loftet. Hun liker korte møter.
    - **Tobias** går på salg, service og reiseliv og har alt fått jobb i en butikk i byen. Han har rom 4, med balkong.
    - **Kasim** går på restaurant- og matfag. Han mener at det som ikke står på en liste, ikke finnes.
    - **Amund** går på elektro og kommer fra en gård innerst i en fjord. Han vinner de fleste diskusjoner, også dem han burde ha tapt.
    - **Synne** går på musikk og spiller trombone. Hun kom sist og har rom 1. Hun sier lite på møtene og mye på trappa etterpå.`,
    `### Huseieren
    Gudveig Hauan er 74 år og bor rett over veien. I tolv år satt hun i forliksrådet, der folk som krangler om penger, får prøve å bli enige før saken eventuelt går til tingretten. «Nesten ingen av dem hadde gjort noe galt,» sier hun. «De hadde bare ikke skrevet det ned.»

    Leieavtalen er en vanlig leieavtale, med to punkter til slutt som ingen av foreldrene hadde sett maken til:`,
    { les: "Fra leieavtalen", tekst: "1. Dere skriver husreglene selv. De skal være ferdige søndag 14. desember klokka 18.\n2. Da trekker vi lodd om rommene. Fram til da sover dere der dere sovnet første kvelden.", av: "Laget for boka" },
    `Amund synes det er en omvei. Skal rommene trekkes, kan de like gjerne trekkes nå. «Ja,» sier Gudveig. «Men da hadde dere skrevet helt andre regler.»

    ### Et samfunn med ett kjøkken
    Fem personer som deler bad og kjøleskap, må svare på de samme spørsmålene som 5,6 millioner som deler et land:

    1. Hvem bestemmer?
    2. Hvem betaler?
    3. Hva skjer med den som bryter regelen?
    4. Hvem ble ikke spurt?

    Forskjellen er at i huset får de se følgene samme kveld. I et samfunn kan det ta femti år. Hvert kapittel i boka begynner i huset og går videre ut i verden, og på slutten av hvert kapittel henger det én paragraf mer på kjøleskapet. Paragrafene er ikke fasiten på noe. Er du uenig i minst to av dem når du er ferdig, har du lest riktig.`,
    { regel: "**Funnet på:** Kvernhavn, huset, de fem, Gudveig og alle tall som gjelder huset. Eksempler og kilder som er laget for øving, er merket.\n\n**Ekte:** lovene, dommene, statistikken, forskningen, hendelsene og sitatene ellers. Tall som endrer seg, har år. Lovene er gjengitt slik de var i desember 2026. Lover blir endret, så sjekk lovdata.no hvis noe skal brukes i virkeligheten.\n\n**Oppgavene** har fem nivåer. På Sterk og Ekspert finnes det som regel flere gode svar, og fasiten sier hva et godt svar har med. Ord som er **uthevet**, er fagord, og de viktigste står i ordlista bakerst.\n\n**Noen temaer er tunge.** Handler et avsnitt om noe du har opplevd, kan du ringe Alarmtelefonen for barn og unge på 116 111, også om natta. Du trenger ikke være sikker på at det er «alvorlig nok».", navn: "Hva er sant i denne boka?" },
    { gjor: "Skriv ned fem uskrevne regler som gjelder hjemme hos deg. Ikke dem som er sagt høyt, men dem du ville ha oppdaget hvis du brøt dem. Sett strek under dem du aldri har vært med på å bestemme. Ta vare på lista. Du får bruk for den i siste kapittel.", navn: "Begynn her" }
  ],
  del: [
  /* ---------- 1A ---------- */
  { navn: "Når varmtvannet tar slutt", ferd: ["sf11s-metode"], km: "KM464", antall: [1, 1, 1, 1, 0], inn: [
    `Det tar ni dager før huset har sin første sak. Mandag 25. august er det slutt på varmtvannet klokka 7.20, midt i sjampoen til Tobias.

    Alle vet hvorfor. Synne står opp først og er på badet i en evighet. Amund har til og med tatt tiden: fire morgener, 24 minutter i snitt bak låst dør. «Det er bare matematikk,» sier han og foreslår en regel om at Synne dusjer om kvelden.

    Synne har rommet ved siden av badet. Hun hører hver dråpe. «Vannet går i fire minutter,» sier hun. «Resten er håret og tennene. Vil dere at jeg skal si hvor lenge det går for dere andre?»

    Det blir stille. Så sier Kasim at noen kanskje burde finne det ut.`,
    `### Begynn med et spørsmål som kan få feil svar
    En undersøkelse i samfunnsfag starter med en **problemstilling**: et avgrenset spørsmål du ikke vet svaret på, og som det går an å undersøke. «Hvorfor bruker Synne opp varmtvannet?» er ikke en problemstilling. Svaret ligger alt i spørsmålet. «Hva skiller morgenene da vannet tar slutt, fra de andre morgenene?» er en. Den kan ende med Synne, men den må ikke.

    Ofte har du en **hypotese**, altså en antakelse som kan vise seg å være gal. Amund hadde en hypotese. Feilen hans var ikke at han gjettet, men at han foreslo regelen før han hadde sjekket.`,
    `### Metoden må passe til spørsmålet
    På ungdomsskolen lærte du å skille mellom to slags data. **Kvantitative** data kan telles, og de forteller hvor mange og hvor ofte. **Kvalitative** data går i dybden hos få, og de forteller hvordan og hvorfor. Ingen av dem er finere enn den andre.`,
    { tab: [["Metode", "Svarer godt på", "Svak side"], ["**Spørreskjema**", "Hvor mange mener eller gjør noe?", "Folk husker feil og svarer penere enn de er"], ["**Intervju**", "Hvordan opplever du det? Hvorfor?", "Få personer, og den som spør, påvirker svaret"], ["**Observasjon**", "Hva gjør folk faktisk?", "Du ser ikke hva de tenker, og de merker deg"], ["**Statistikk**", "Hvordan er det for alle, over tid?", "Noen andre har bestemt hva som ble talt"]], t: "Fire vanlige metoder. Ofte er det best å bruke to av dem på det samme spørsmålet." },
    `De fem prøver først den enkleste. Hver skriver på en lapp, uten navn, hvor lenge de vanligvis dusjer. Svarene er 4, 5, 5, 5 og 6 minutter. Til sammen blir det 25.

    Amund går på elektro og regner på berederen. Den rommer 200 liter. Blandet med kaldt vann blir det omtrent 420 liter i dusjen, og dusjhodet slipper ut 12 liter i minuttet. Varmen varer altså i 35 minutter. Med 25 skulle den aldri ta slutt.

    Da må noe være galt med lappene.`,
    `### Måler du det du tror du måler?
    To ord avgjør om et resultat er noe verdt.

    **Reliabilitet** handler om målingen er til å stole på. Ville du ha fått det samme om du gjorde det en gang til, eller om noen andre gjorde det? Amunds stoppeklokke var reliabel. 24 minutter var 24 minutter.

    **Validitet** handler om du måler det du sier at du måler. Der røk Amund. Han målte tid bak låst dør og kalte det vannbruk. Det hjelper ikke at klokka er nøyaktig når den måler noe annet.

    Lappene hadde det omvendte problemet. De spurte om riktig ting, men svarene var ikke pålitelige. Ingen løy. Folk er bare dårlige til å vite hvor lenge de gjør det de gjør uten å tenke.`,
    { f: F.svg(640, 214, `<g style="--ink:${I}">` + [["Presis, men", "feil sted", 0, LYS.rod, "reliabel, ikke valid"], ["Spredt rundt", "det riktige", 1, LYS.gul, "valid, lite reliabel"], ["Presis på", "riktig sted", 2, LYS.gronn, "begge deler"]].map(([a, b, i, f, u]) => { const x = 107 + i * 213, P = [[[30, -22], [36, -17], [31, -14], [38, -24], [27, -17]], [[-24, 8], [16, -26], [27, 18], [-8, 30], [-14, -22]], [[-3, 2], [4, -3], [2, 5], [-5, -4], [5, 2]]][i]; return `<rect x="${x - 102}" y="2" width="204" height="208" rx="8" fill="${f}" stroke="${I}" stroke-width="2"/>` + [52, 34, 16].map((r, j) => `<circle cx="${x}" cy="72" r="${r}" fill="${j % 2 ? "#e9e4d6" : "#fff"}" stroke="${I}" stroke-width="2"/>`).join("") + P.map(([p, q]) => `<circle cx="${x + p}" cy="${72 + q}" r="5" fill="#c8442f" stroke="${I}" stroke-width="1.4"/>`).join("") + tl(x, 156, [a, b], { s: 17 }) + F.tx(x, 200, u, { s: 17, v: 500 }); }).join("") + "</g>", { alt: "Tre blinker. Til venstre sitter alle treffene samlet, men utenfor midten: reliabel, ikke valid. I midten er treffene spredt rundt sentrum: valid, lite reliabel. Til høyre sitter alle i midten: begge deler.", maks: 620 }), t: "Amunds stoppeklokke er blinken til venstre." },
    `### Et syltetøyglass
    Kasim vil ha en liste på baderomsdøra med navn, klokkeslett og minutter. Risten sier nei. Hun har ikke lyst til å ha dusjvanene sine hengende i gangen, og hun lurer på hvem som skal lese dem.

    Løsningen er et syltetøyglass. I to skoleuker tar alle tiden på vannet, skriver antall minutter på en lapp uten navn og legger den i glasset. Synne teller opp hver kveld. Da får de vite summen, og ingen får vite hvem som har brukt ni minutter. Det trengs heller ikke. Problemstillingen handlet om morgenene, ikke om personene.`,
    { f: dusj(), t: "Ti skolemorgener, 1.–12. september. De blå er dem der varmtvannet tok slutt. Den stiplede linjen er grensen på 35 minutter." },
    `Snittet er 34,7 minutter, ikke 25. Hver gang summen går over 35, blir det kaldt. Ellers ikke.

    Det var altså ikke én som brukte opp vannet. Det var fem. Den siste i køen var bare den som oppdaget det.

    ### Dugg på speilet
    Tobias har merket seg noe annet: De morgenene det blir kaldt, er det alltid dugg på speilet. Det stemmer. De to tingene følges ad, og det kalles **korrelasjon**. Men det hjelper ikke å tørke speilet. Duggen og det kalde vannet har den samme årsaken, og den heter lange dusjer. Et slikt tredje forhold som ligger bak de to andre, kalles en **bakenforliggende variabel**.`,
    { f: dugg() },
    { regel: "Når A og B følges ad, finnes det fire muligheter. A kan påvirke B. B kan påvirke A. Noe tredje kan påvirke begge. Eller det er tilfeldig. Spør deg gjennom alle fire før du skriver ordet «fordi».", navn: "Før du skriver «fordi»" },
    { eks: "I en debatt i Stortinget i 2018 ble det vist til tre undersøkelser om hvor mange som arbeider på søndager. SSB hadde funnet 12 prosent (2010), forbruksforskerne i SIFO 35 prosent (2015) og fagorganisasjonen YS 41 prosent (2017). Hvordan kan alle tre ha rett?", los: ["*Hva ble talt?* SSBs tall kom fra en tidsbruksundersøkelse, der folk skriver dagbok over hva de gjør på bestemte dager. YS spurte om man arbeider på søndager *noen ganger, ofte eller alltid*. Den som jobber én søndag i måneden, teller med hos YS, men blir sjelden fanget opp på en tilfeldig dag.", "*Hvem ble spurt?* Er det hele befolkningen, blir pensjonister og skoleelever med. Er det bare dem som har jobb, blir andelen høyere av den grunn alene.", "*Når var det?* Det er sju år mellom det første og det siste tallet. Noe av økningen kan være ekte. Men vi kan ikke lese den ut av tre undersøkelser som har målt på hver sin måte.", "*Konklusjon:* Spørsmålet «hvor mange arbeider på søndager?» er ikke presist nok til å ha ett svar. Den som siterer bare ett av tallene, bør si hvilket spørsmål det er svar på."] },
    `### Hvem har du spurt?
    De fem kunne spørre alle det gjaldt. Det kan du nesten aldri. Da spør du et **utvalg**, og skal svarene gjelde for flere enn dem du spurte, må utvalget være **representativt**: Det må ligne på hele gruppen. Tilfeldig trekning er tryggest. Den som spør vennene sine, får vite hva vennene mener. Den som legger ut et skjema på nettet, får svar fra dem som er engasjerte nok til å trykke.

    Se også etter **frafallet**. Svarer 30 av 100 på en undersøkelse om stress, vet du ikke om de 70 var for stressede til å svare eller for avslappede til å bry seg.`,
    { feil: "Mange tror at et stort utvalg er det samme som et godt utvalg: «Vi fikk 4000 svar, så dette må stemme.»", rett: "4000 svar fra et treningssenter forteller hva 4000 på et treningssenter mener om trening. 1000 som er trukket tilfeldig fra hele landet, forteller mer om landet enn 100 000 som har meldt seg selv. Spør først *hvordan* folk ble valgt, så *hvor mange* de er." },
    { tenk: "Et nytt dusjhode til 299 kroner slipper ut 8 liter i minuttet i stedet for 12. Hvor lenge varer varmtvannet da, og hva sier det om forslaget til Amund?", svar: "420 liter delt på 8 er 52,5 minutter. Ingen morgen kom i nærheten av det. Problemet kunne altså løses uten noen regel i det hele tatt. Forslaget til Amund ville faktisk ha virket: Uten Synnes fire minutter hadde den verste morgenen endt på 35, akkurat på grensen. Men det hadde virket like godt med hvem som helst av de fem, og best med den som dusjer lengst. At et tiltak virker, beviser ikke at det traff den som var skyld i problemet." }
  ], oppg: [
    { grad: 1, sp: "Hvilken metode passer best? a) Hvor mange elever ved skolen har jobb? b) Hvordan er det å flytte hjemmefra som sekstenåring? c) Holder folk døra for hverandre i kantina? d) Har andelen elever med jobb økt siden 2015?", svar: "a) Spørreskjema. b) Intervju. c) Observasjon. d) Statistikk." },
    { grad: 2, sp: "Gjør temaet om til en problemstilling som er avgrenset og mulig å undersøke på to uker: a) Søvn b) Rasisme c) Elever og politikk", svar: "For eksempel: a) «Hvor mye sover elever på VG1 på vår skole natt til mandag sammenlignet med natt til torsdag?» b) «Hvilke erfaringer har fem elever ved skolen med rasistiske kommentarer på nettet?» c) «Hvor mange på VG1 kan nevne tre saker kommunestyret har behandlet i år?» En god problemstilling sier hvem, hva og helst når eller hvor, og svaret er ikke gitt på forhånd." },
    { grad: 3, sp: "En undersøkelse viser at elever som spiser frokost, får bedre karakterer. En avis skriver: «Frokost gir bedre karakterer.» Gå gjennom de fire mulighetene fra boksen «Før du skriver ‘fordi’» og skriv en overskrift som holder.", svar: "Frokost kan gi bedre konsentrasjon (A påvirker B). Gode elever kan ha faste rutiner, også om morgenen (B, eller det som ligger bak B, påvirker A). Familiens økonomi, søvn eller ro hjemme kan påvirke begge (bakenforliggende). Er utvalget lite, kan det være tilfeldig. En overskrift som holder: «Elever som spiser frokost, har i snitt bedre karakterer. Forskerne vet ikke hvorfor.»" },
    { grad: 4, sp: "Du skal finne ut hvor mye elever på VG1 bruker mobilen. Du kan spørre dem, eller du kan be dem lese av skjermtiden på telefonen. Drøft reliabilitet og validitet for de to måtene, og si hva du ville ha valgt.", svar: "Å spørre: lav reliabilitet, for folk gjetter dårlig om vaner, og noen svarer det de tror er pent. Å lese av: mye mer pålitelig. Men validiteten er ikke opplagt: Skjermtid teller også musikk med skjermen på, lekser og kart, og den teller ikke pc og nettbrett. Er spørsmålet «hvor mye bruker de mobilen?», er avlesning best. Er spørsmålet «hvor mye tid går til sosiale medier?», må de lese av per app. Et godt svar kobler valget til hva man egentlig vil vite, og nevner at skjermtid er private opplysninger som bør samles inn uten navn." },
    { grad: 5, sp: "Amund får en ny idé: «La oss måle hvor mye strøm berederen bruker. Da slipper vi å spørre noen om noe.» Vurder ideen både som metode og som inngrep i privatlivet. Finnes det noe strømmåleren ikke kan fortelle, som syltetøyglasset fortalte? Finnes det noe den kan fortelle, som den ikke burde?", svar: "Som metode: Reliabiliteten er høy, for ingen må huske eller skrive noe. Men strømmen går etter at vannet er brukt, og den skiller ikke mellom dusj, oppvask og håndvask. Glasset målte minutter i dusjen og kunne kobles rett til grensen på 35. Som inngrep: En måling av totalen avslører ingen enkeltperson. Men måles den time for time, kan man lese når folk står opp, og når huset er tomt. Et godt svar ser at en måling uten navn ikke alltid er uten opplysninger om personer, og at det som er lettest å måle, ikke alltid er det man spør om." }
  ] },
  /* ---------- 1B ---------- */
  { navn: "En egen undersøkelse, fra start til slutt", ferd: [], km: "KM464", inn: [
    `Syltetøyglasset gir Kasim blod på tann. Han har spist middag alene seks av de ti første dagene i Kvernhavn, og han lurer på om det bare gjelder ham. I samfunnskunnskap skal gruppen hans gjøre en undersøkelse. Her er hele arbeidet, steg for steg. Du kan bruke det som mal når du lager din egen.`,
    `### Steg 1: Fra tema til problemstilling
    Temaet er «ensomme borteboere». Det er for stort, og ordet «ensom» har alt bestemt hva svaret skal bli. Gruppen ender på dette:

    *Hvor ofte spiser borteboere ved skolen vår middag alene på hverdager, og henger det sammen med hvor godt de trives i Kvernhavn?*

    Hypotesen er at de som ofte spiser alene, trives dårligere.

    ### Steg 2: Metode
    Spørsmålet har en hvor-mye-del og en hvorfor-del. Gruppen velger et kort spørreskjema til alle borteboerne og to intervjuer for å forstå svarene. Når to metoder brukes på det samme spørsmålet, kan de rette på hverandre. Det kalles **metodetriangulering**.

    ### Steg 3: Personvern før alt annet
    Dette steget kommer *før* spørsmålene er skrevet, ikke etter at svarene er samlet inn. En **personopplysning** er alt som kan knyttes til en bestemt person: navn, stemme og bilde, men også en kombinasjon som bare passer på én. «Jente, elektro, fra Lofoten» er ikke et navn. På en liten skole er det like tydelig.

    Gruppen bestemmer seg for å ikke samle inn personopplysninger i det hele tatt. Da blir det slik:`,
    { f: K.sjekkliste("Personvernet i undersøkelsen vår", ["Skjemaet er på papir. Ingen innlogging, ingen e-postadresser.", "Vi spør ikke om navn, linje, kjønn eller hjemsted.", "Skjemaene legges i en lukket kasse på biblioteket.", "Alle får vite formålet og at det er frivillig.", "Intervjuene skrives ned for hånd. Ingen lydopptak.", "Alt råmateriale makuleres fredag 31. oktober."]), t: "Listen gruppen viste læreren før de begynte." },
    `Hvorfor ikke et digitalt skjema? Det går an, men mange skjemaer lagrer hvem som er innlogget, eller hvilken adresse maskinen har på nettet. Da er svarene ikke anonyme, selv om det står «anonym» øverst. Skal man behandle personopplysninger, gjelder personvernreglene fullt ut, og da er det skolen som har ansvaret. Spør derfor læreren først. Det enkleste er nesten alltid å la være å samle inn det du ikke trenger. Prinsippet heter **dataminimering**, og du møter det igjen i kapittel 3.

    Kan sekstenåringer si ja selv? For vanlige, lite følsomme opplysninger regner Sikt, som gir råd om personvern i forskning, med at ungdom kan samtykke selv fra de er 15. Gjelder det helse, religion, politisk syn eller seksualitet, er grensen høyere. Slike spørsmål hører ikke hjemme i et skoleprosjekt på to uker.`,
    { les: "Til deg som bor borte fra familien", tekst: "Vi er fire elever på VG1 som undersøker hvor ofte borteboere spiser middag alene, og om det henger sammen med trivsel.\n\n**Hva vi spør om:** Skjemaet har fire spørsmål og tar to minutter. Vi spør ikke om navnet ditt eller noe annet som kan vise hvem du er.\n\n**Det er frivillig.** Du kan la være å svare, og du kan hoppe over spørsmål. Når skjemaet er lagt i kassen, kan vi ikke finne det igjen, og da kan du heller ikke trekke det.\n\n**Hva skjer med svarene?** Vi skriver en rapport til klassen. Skjemaene blir makulert fredag 31. oktober.\n\n**Lurer du på noe?** Spør oss eller læreren vår i samfunnskunnskap.", av: "Informasjonsskriv, laget for boka" },
    `At du får vite hva du sier ja til, at det er frivillig, og at du kan si nei uten at det koster deg noe, er det som gjør et ja til et **samtykke**. Ordet kommer tilbake i kapittel 2, i en helt annen sammenheng, men det betyr nøyaktig det samme.`,
    `### Steg 4: Utvalg og prøverunde
    Skolens kontor sier at 64 elever er borteboere. Gruppen spør alle. Først prøver de skjemaet på tre venner. En av dem spør: «Teller det som alene hvis jeg spiser med noen på videosamtale?» Det hadde ingen tenkt på. Spørsmålet blir endret.`,
    { les: "Spørreskjemaet", tekst: "1. Tenk på de fem siste hverdagene. Hvor mange av dem spiste du middag uten at noen andre var i rommet? (0–5)\n2. Hvor godt trives du i Kvernhavn? (1 = svært dårlig, 5 = svært godt)\n3. Skulle du ønske at du spiste sammen med andre oftere? (ja / nei)\n4. Er det noe du vil legge til?", av: "Laget for boka" },
    { regel: "- Spør om noe folk kan huske: «de fem siste hverdagene», ikke «vanligvis».\n- Spør om én ting om gangen. «Er maten billig og god?» kan ikke besvares med ja.\n- Ikke legg svaret i spørsmålet. «Er du enig i at det er trist å spise alene?» er en oppfordring.\n- La alle finne et svar som passer, også den som er helt uenig med deg.", navn: "Gode spørsmål" },
    `### Steg 5: Svarene
    47 av 64 svarer. Det gir en **svarprosent** på 47 : 64 = 73 prosent, og det er bra. Men 17 svarte ikke, og gruppen vet ikke om det er dem som har det best, eller dem som har det verst.`,
    { f: F.soyler([["0", 6, "bla"], ["1", 7, "bla"], ["2", 9, "bla"], ["3", 8, "oransje"], ["4", 7, "oransje"], ["5", 10, "oransje"]], { enhet: "Antall elever", over: true, b: 560, h: 230 }), t: "Hvor mange av de fem siste hverdagene spiste du middag alene? 47 svar. De oransje søylene er tre dager eller mer." },
    { tab: [["Middag alene", "Antall", "Trivsel, snitt", "Vil spise mer med andre"], ["0–2 dager", "22", "4,1", "12 av 22"], ["3–5 dager", "25", "3,6", "19 av 25"], ["Alle", "47", "3,8", "31 av 47"]], t: "Trivsel på en skala fra 1 til 5." },
    `De to intervjuene gir noe tallene ikke kan gi. Den ene sier: «Jeg spiser ikke alene fordi jeg ikke har venner. Jeg spiser alene fordi alle har trening til ulik tid.» Den andre sier: «Det er den eneste halvtimen i døgnet ingen vil noe av meg. Jeg liker den.»`,
    `### Steg 6: Konklusjonen, og hvor sikker den er
    Mange ville ha stoppet ved første halvdel av rapporten under. Det er i den andre halvdelen at arbeidet blir samfunnsfag.`,
    { les: "Fra rapporten", tekst: "Litt over halvparten av dem som svarte (25 av 47), spiste middag alene minst tre av de fem siste hverdagene. Disse elevene oppga noe lavere trivsel (3,6) enn de andre (4,1). Det passer med hypotesen vår.\n\nVi kan likevel ikke si at middager alene *gjør* at folk trives dårligere. Det kan være omvendt: Den som trives dårlig, trekker seg unna. En tredje forklaring er tid. Intervjuene tyder på at trening og jobb splitter middagene, og de som er mest slitne, kan både spise alene og trives dårligere av den grunn.\n\nForskjellen på 0,5 er dessuten liten i en gruppe på 47. Seks av de 25 ønsker ikke å spise mer med andre. Å spise alene er altså ikke det samme som å være ensom, og det er en svakhet at vi nesten gikk ut fra det da vi startet.\n\nSkulle vi gjøre det igjen, ville vi ha spurt i to ulike uker og prøvd å få svar fra flere av de 17.", av: "Gruppens konklusjon, laget for boka" },
    `### Steg 7: Rydd opp
    Fredag 31. oktober går skjemaene og notatene i makulatoren. Det er ikke pynt. Et løfte om sletting er en avtale, og den som bryter den, gjør det vanskeligere for neste klasse å få ærlige svar.

    Kasim foreslår forresten noe hjemme: felles middag på onsdager. Ingen regel, bare en gryte. Det kommer alltid minst tre.`,
    { eks: "To grupper har fått de samme svarene. Den ene konkluderer slik: «Undersøkelsen vår beviser at borteboere er ensomme og trives dårlig. Skolen må gjøre noe.» Hva skiller den fra rapporten over?", los: ["*Ordet «beviser».* 47 svar på én skole i én uke kan tyde på noe. De beviser ikke noe om borteboere generelt.", "*Ordet «ensomme».* Det ble aldri spurt om ensomhet. Validiteten ryker: Konklusjonen handler om noe annet enn det som ble målt.", "*«Trives dårlig».* Snittet er 3,8 av 5. Selv gruppen med lavest trivsel ligger over midten av skalaen. Konklusjonen sier det motsatte av tallene.", "*«Skolen må gjøre noe».* Det kan godt hende. Men det er en mening som må begrunnes for seg, og den må si hva skolen skal gjøre med folk som liker å spise alene.", "*Det som mangler:* svakhetene. En leser stoler mer på den som selv sier hvor det kan være feil, enn på den som blir tatt i det."] },
    { feil: "Mange tror at det trekker ned å skrive om svakhetene ved sin egen undersøkelse.", rett: "Det er omvendt. Alle undersøkelser har svakheter. Den som ser dem, forklarer hva de betyr for svaret og sier hva som kunne ha vært gjort, viser akkurat det faget ber om. «Vi kunne ha spurt flere» er en start. «Vi mangler svar fra 17, og hvis de er de mest ensomme, er tallet vårt for lavt» er en vurdering." }
  ], oppg: [
    { grad: 1, sp: "Er dette personopplysninger? a) Et fornavn b) Et lydopptak av en stemme c) «Tolv av tretti elever sykler til skolen» d) «Eneste gutt på tekstil- og designfaget i 2025»", svar: "a) Ja. b) Ja, en stemme kan kjennes igjen. c) Nei. d) Ja, for beskrivelsen passer bare på én." },
    { grad: 2, sp: "Forbedre spørsmålene: a) «Hvor mye trener du egentlig?» b) «Synes du ikke også at leksene er for mange og for kjedelige?» c) «Hvor mange timer sov du i fjor?»", svar: "For eksempel: a) «Hvor mange av de sju siste dagene trente du i minst en halvtime?» («Egentlig» høres ut som mistro, og «mye» kan bety hva som helst.) b) To spørsmål: «Hvor mye lekser har du i en vanlig uke: for lite, passe eller for mye?» og «Hvor interessante synes du leksene er, fra 1 til 5?» c) «Når sovnet du i går, og når våknet du i dag?»" },
    { grad: 3, sp: "Bruk tallene i tabellen. a) Hvor mange prosent av dem som spiste alene tre dager eller mer, vil spise mer med andre? b) Hvor mange prosent i den andre gruppen? c) Skriv én setning som sier hva forskjellen kan tyde på, og én som sier hva den ikke kan vise.", svar: "a) 19 av 25 er 76 prosent. b) 12 av 22 er omtrent 55 prosent. c) For eksempel: «De som ofte spiser alene, ønsker oftere selskap, så en del av dem har trolig ikke valgt det selv.» «Tallene viser ikke hvorfor de spiser alene, og også i den andre gruppen vil over halvparten ha mer selskap.»" },
    { grad: 4, sp: "En gruppe vil undersøke hvordan elever som har flyktet til Norge, opplever skolen. De planlegger å intervjue to elever, ta opp lyden og bruke sitater i en presentasjon for klassen. Vurder planen: Hva kan gå galt, hvem har ansvaret, og hvordan kan gruppen få svar på det samme på en tryggere måte?", svar: "Det er bare noen få det kan være, så sitatene kan kjennes igjen selv uten navn. Lydopptak er personopplysninger. Flukt kan være et vondt tema, og det kan være vanskelig å si nei til medelever. Skolen har ansvaret for personopplysningene, så læreren må være med fra start. Tryggere: bruke forskning og rapporter som finnes, intervjue en voksen som arbeider med temaet, eller la alle i klassen svare anonymt på hvordan de opplevde å komme ny til en skole. Et godt svar sier også at de to elevene ikke er kilder på vegne av alle andre som har flyktet." },
    { grad: 5, sp: "Lag en plan for din egen undersøkelse. Den skal ha problemstilling, hypotese, metode og utvalg, en liste over hva du gjør for personvernet (med slettedato), fire spørsmål, og én setning om hva som vil få deg til å forkaste hypotesen. Vis planen til læreren før du setter i gang.", svar: "Planen holder hvis en annen kan gjennomføre den uten å spørre deg om noe. Sjekk: Er problemstillingen avgrenset? Måler spørsmålene det problemstillingen handler om? Samler du inn noe du ikke trenger? Står det en dato for sletting? Den siste setningen er viktigst. Finnes det ikke noe svar som kunne ha vist at du tok feil, er det ikke en undersøkelse, men en bekreftelse." }
  ] },
  /* ---------- 1C ---------- */
  { navn: "Kilden som ikke finnes", ferd: [], km: "KM464 KM474", inn: [
    `I februar 2025 la Tromsø kommune fram et forslag om å slå sammen skoler. Forslaget bygde på et kunnskapsgrunnlag, et dokument på mange sider med henvisninger til forskning. Politikerne skulle bruke det til å bestemme hvor barna i kommunen skulle gå på skole.

    I mars oppdaget avisen iTromsø at flere av kildene ikke fantes. En forsker sto oppført med en bok han aldri hadde skrevet. Kommunen måtte innrømme at kunstig intelligens var brukt i arbeidet, og at ingen hadde sjekket godt nok. Høringen ble stanset, og en leder gikk av. Da en gransking var ferdig 30. juni, slo den fast at feilene ikke hadde endret konklusjonene, men at de kunne svekke tilliten til kommunen.

    Det siste er verdt å stanse ved. Ingen mener at noen løy med vilje. Skaden var like fullt at foreldre i Tromsø ikke lenger visste hva de kunne stole på.`,
    `### Tre ord som ikke betyr det samme
    - **Feilinformasjon** er noe som er galt, spredt av noen som tror det er riktig.
    - **Desinformasjon** er noe som er galt eller villedende, spredt med vilje for å oppnå noe.
    - **Propaganda** er ensidig informasjon som skal få deg til å mene noe bestemt. Den kan være sann, setning for setning, og likevel gi et falskt bilde av helheten.

    Den som deler en falsk nyhet i god tro, sprer altså feilinformasjon. Den som laget den, drev kanskje med desinformasjon. Resultatet hos mottakeren er det samme.

    Dette er ikke et særlig problem for dem som er dårlige på skolen. I Medietilsynets undersøkelse fra 2026 sa 69 prosent av 13–18-åringene at de hadde sett nyhetssaker de mistenkte var falske. De fleste, 70 prosent, så den siste av dem i sosiale medier.`,
    `### Hva en språkmodell gjør
    En **språkmodell** er et program som har lært av enorme mengder tekst hvilke ord som pleier å følge etter hverandre. Når du spør den om noe, lager den en tekst som ligner på et svar. Ofte er det også et riktig svar. Men modellen har ikke noe eget sted der den sjekker om setningen er sann, og derfor høres den like sikker ut når den tar feil.

    Forfatternavn, tittel, årstall og sidetall er et mønster som er lett å etterligne. En oppdiktet kilde ser derfor akkurat ut som en ekte. Det var det som skjedde i Tromsø.

    Betyr det at du ikke kan bruke KI? 67 prosent av 13–18-åringene gjør det (Medietilsynet, 2026), og læreren din sier hva som er lov hos dere. Men skill mellom to ting: å bruke KI til å *tenke*, og å bruke KI som *kilde*.`,
    { tab: [["Kan være nyttig", "Holder ikke"], ["«Hva er de beste argumentene mot synet mitt?»", "«Hvor mange er for, i prosent?» uten å sjekke tallet"], ["«Forklar dette avsnittet enklere», når du har originalen", "Å oppgi en bok du aldri har sett"], ["«Hvilke ord bør jeg søke på?»", "«Ifølge KI …» som eneste belegg for en påstand"], ["«Hva er uklart i teksten min?»", "Å levere noe du ikke kan forklare muntlig"]], t: "Til venstre er det fortsatt du som vurderer. Til høyre er det ingen som gjør det." },
    `### Les på tvers
    De fleste vurderer en nettside ved å se nøye på den. Er den pen? Har den en «om oss»-side? Folk som sjekker fakta for å leve, gjør det motsatte. De forlater siden med en gang og ser hva *andre* sier om den. Det kalles å **lese på tvers**, og det går både raskere og bedre, for en god svindler har også en pen «om oss»-side.

    Fem spørsmål rekker langt:

    1. **Hvem** står bak, og hva lever de av?
    2. **Hvor vet de det fra?** En **førstehåndskilde** er selve loven, tallet, dommen eller vitnet. En **annenhåndskilde** gjengir den. Følg lenken bakover til du finner den første.
    3. **Hva ville den andre siden ha sagt?** Når en part i en sak uttaler seg, er det en god kilde til hva parten mener, og en svak kilde til hva som er sant.
    4. **Når** ble det skrevet, og gjelder det fortsatt?
    5. **Hvorfor ser jeg dette nå?** Noen har betalt for det, delt det eller fått et program til å gjette at du ville stoppe opp.`,
    { eks: "Et innlegg dukker opp i gruppa til borteboerne: «Ny regel!! Fra nyttår MISTER du borteboerstipendet hvis du tjener over 50 000 i året. Regjeringen vil ha fattige elever ut av skolen. Del før de sletter dette!» (Innlegget er laget for boka.) Er det sant?", los: ["*Merk hva teksten gjør med deg.* Utropstegn, sinne og hastverk («del før de sletter») er der for at du skal reagere før du tenker. Det beviser ikke at den er feil, men det er grunn nok til å vente.", "*Finn påstanden.* Det er to. Den ene kan sjekkes: Stipendet faller bort ved 50 000 kroner i inntekt. Den andre er en påstand om hva regjeringen *vil*, og den kan ikke sjekkes uten belegg. Begynn med den første.", "*Finn førstehåndskilden.* Stipend til borteboere gis av Lånekassen, og reglene står på lanekassen.no og i forskriften på lovdata.no. Der står det at stipendet i 2026–27 er på 7015 kroner i måneden, og hva du må fylle for å få det: 40 kilometer eller mer hjem, minst tre timers reisevei per dag, eller særlige forhold. En vanlig ekstrajobb påvirker ikke stipendet.", "*Let etter kjernen.* Mange rykter har vokst ut av noe som er sant. Her finnes det en regel om inntekt, men den gjelder *lærlinger*: Tjener de over en grense (rundt 18 600 kroner i måneden før skatt i 2026–27), blir borteboerstipendet satt ned. Noen kan ha lest halve siden.", "*Les på tvers.* Har NRK, avisene eller elevorganisasjonen skrevet om det? En regel som rammet tusenvis av elever, ville ha vært en stor sak. Tausheten er ikke et bevis, men den er et tegn.", "*Konklusjon:* Påstanden har ingen kilde og stemmer ikke med det Lånekassen selv skriver. Da skal du ikke dele den. Du kan si fra i gruppa, uten å gjøre narr av den som la den ut: «Jeg fant ikke dette hos Lånekassen. Vet noen hvor det kommer fra?»"] },
    `### Når bildet ikke er et bevis
    KI kan også lage bilder, stemmer og film av ting som aldri har skjedd. En slik **dypforfalskning** (*deepfake*) kan være en spøk, et svindelforsøk eller et angrep på en politiker to dager før et valg. Før var spørsmålet «er bildet ekte?». Nå holder ikke det. Spør hvem som først la det ut, om noen andre så det samme, og om det finnes andre bilder fra samme sted og tid.

    Det finnes en grøft på den andre siden også. Den som lærer at alt *kan* være falskt, kan ende med å ikke tro på noe. Det er like nyttig for den som vil lure deg. Når ekte opptak av et overgrep dukker opp, kan den skyldige si: «Det er bare KI.» Målet er ikke å tvile på alt. Målet er å vite hva som gjør noe verdt å tro på.`,
    { f: K.spalter([["Tror på alt", [["Deler før de leser"], ["«Det sto på nettet»"], ["Blir lurt av den", "som roper høyest"]], "rod"], ["Sjekker", [["Finner den første", "kilden"], ["Ser hva andre sier"], ["Endrer mening når", "kilden er god"]], "gronn"], ["Tror på ingenting", [["«Alle lyver»"], ["Sjekker aldri, for", "det nytter ikke"], ["Blir lurt av den som", "sier det de liker"]], "graa"]]), t: "Å tvile på alt er ikke å være kritisk. Det er bare en annen måte å slippe å sjekke på." },
    { visste: "Et bilde kan være ekte og likevel lyve. Det vanligste knepet er det enkleste: et gammelt bilde med ny tekst. Et bilde av en tom butikkhylle fra 2020 kan bli «slik ser det ut i dag». Bildesøk på nettet viser ofte når bildet dukket opp første gang.", navn: "Det billigste knepet" },
    `### Å oppgi kilder er en høflighet
    Når du skriver kilden din, gjør du det mulig for andre å ta deg i å ta feil. Det er hele poenget. Ta med hvem, hva, når og hvor, og skriv datoen du leste det hvis det står på nettet. Har du brukt KI, skriver du hva du brukte den til. I resten av denne boka står årstallet bak nesten hvert tall. Det er der for at du skal kunne sjekke om det fortsatt stemmer.`,
    { tenk: "Granskingen i Tromsø mente at de falske kildene ikke hadde endret konklusjonene. Hvorfor kan saken likevel være alvorlig? Bruk minst to av de fire spørsmålene fra huset: Hvem bestemmer, hvem betaler, hva skjer med den som bryter regelen, og hvem ble ikke spurt?", svar: "*Hvem bestemmer?* Politikerne skulle ta et valg på grunnlag av noe som så ut som forskning. Når grunnlaget ikke er ekte, vet de ikke hva de har bestemt ut fra. *Hvem ble ikke spurt?* Forskeren som fikk skylden for en bok han ikke hadde skrevet, og familiene som svarte på høringen i god tro. *Hvem betaler?* Tilliten er den dyreste regningen: Neste gang kommunen viser til forskning, vil flere tvile, også når den er ekte. *Regelbrudd:* En leder gikk av, men det er vanskelig å straffe en feil som mange var med på." }
  ], oppg: [
    { grad: 1, sp: "Er dette en førstehåndskilde eller en annenhåndskilde til hva straffeloven sier? a) Lovteksten på lovdata.no b) En avisartikkel om loven c) Et leksikon d) Et klipp der en influenser forklarer loven", svar: "a) Førstehånds. b), c) og d) Annenhånds. Leksikonet er likevel ofte en god annenhåndskilde, for det er skrevet og kontrollert av fagfolk." },
    { grad: 2, sp: "Feilinformasjon, desinformasjon eller propaganda? a) Bestefar deler et råd mot forkjølelse som ikke virker, fordi han vil hjelpe. b) En stat lager falske profiler for å få folk i et annet land til å krangle. c) En regjering i krig viser bare sine egne seirer på TV.", svar: "a) Feilinformasjon. b) Desinformasjon. c) Propaganda. Alt som vises, kan være sant, men det gir et falskt bilde av krigen." },
    { grad: 3, sp: "Du skal finne ut hvor mange som er arbeidsledige i Norge. Ranger disse kildene fra best til svakest, og begrunn: et partiprogram, SSB, svaret fra en språkmodell, en avisartikkel som viser til SSB.", svar: "SSB først: Det er de som måler, og du kan se hvordan. Så avisartikkelen, som du kan sjekke mot SSB. Partiprogrammet er en god kilde til hva partiet mener om ledighet, men det velger tall som passer. Språkmodellen er svakest som belegg: Tallet kan være riktig, gammelt eller oppdiktet, og du ser ikke forskjellen. Men den kan hjelpe deg med å finne riktig statistikk." },
    { grad: 4, sp: "En klassekamerat sier: «Jeg stoler ikke på mediene. De lyver alle sammen.» Skriv et svar på 80–100 ord som tar bekymringen på alvor, men viser hva som er galt med slutningen. Unngå å høres ut som en lærer.", svar: "Et godt svar gir rett i noe: Medier gjør feil, og de velger hva de skriver om. Så skiller det mellom å ta feil og å lyve. Redaktørstyrte medier har navn på dem som skriver, retter feil og kan klages inn for Pressens Faglige Utvalg. Det har ikke en anonym konto. Et sterkt poeng er spørsmålet tilbake: «Hvor fikk du vite om det de løy om?» Svaret er ofte et annet medium. Den som ikke stoler på noen, ender med å stole på den som sier det han alt mener." },
    { grad: 5, sp: "Spør en språkmodell om tre kilder til et tema i samfunnskunnskap, eller bruk tre kilder fra en tekst du har skrevet før. Undersøk hver av dem: Finnes den? Er den skrevet av den som er oppgitt? Står det som påstås, i den? Skriv en rapport på en halv side med det du fant, og avslutt med en regel du vil følge fra nå av. Har du ikke lov til å bruke KI, bruker du kildelisten i en rapport fra kommunen din.", svar: "Rapporten er god når leseren kan gjøre det samme som deg: hvor du søkte (bibliotek.no, forskerens egen side, tidsskriftet), hva du fant, og hva du ikke fant. Skill mellom tre slags feil: Kilden finnes ikke, kilden finnes, men sier noe annet, og kilden er riktig, men gammel. Den midterste er vanligst og vanskeligst å oppdage. Regelen bør være noe du faktisk kan gjøre, for eksempel: «Jeg oppgir aldri en kilde jeg ikke har åpnet selv.»" }
  ] },
  /* ---------- 1D ---------- */
  { navn: "Den som vinner for ofte", ferd: ["sf11s-argument"], km: "KM464 KM476", antall: [0, 1, 1, 1, 0], inn: [
    `I september bestemmer huset at oppvasken skal tas samme kveld. Amund var for. Tobias var mot, for han kommer hjem fra jobb klokka 22 to kvelder i uka. Diskusjonen varte i ti minutter. Amund vant, og alle var enige om at han vant.

    Dagen etter er det fortsatt ingen som har spurt Tobias hva han mente med «det går ikke på tirsdager».

    Å argumentere godt er en ferdighet, som å spille fotball. Den som er best, vinner. Det betyr ikke at den som vinner, har rett. Derfor må du kunne to ting: bygge argumenter, og se gjennom dem, også dine egne.`,
    `### Hva et argument er laget av
    Et argument har en **påstand** (det du mener), en **grunn** (hvorfor) og et **belegg** (det som gjør grunnen troverdig). Under ligger det nesten alltid noe fjerde, som ingen sier høyt: en **verdi**, altså hva du synes er viktig.

    - *Påstand:* Oppvasken bør tas samme kveld.
    - *Grunn:* Da er kjøkkenet klart til frokost.
    - *Belegg:* I forrige uke sto det skitne kasseroller der fire av fem morgener.
    - *Verdi:* Fellesrommene er viktigere enn kveldsroen til den enkelte.

    Tobias kan godta alle de tre første og likevel være uenig, fordi han rangerer verdiene annerledes. Da hjelper det ikke å telle kasseroller en gang til. Mange krangler er endeløse fordi folk slåss om fakta når de egentlig er uenige om verdier.`,
    { regel: "**Fakta** kan sjekkes: «Butikken stenger klokka 23.»\n\n**Vurderinger** bygger på fakta og trekker en slutning: «Den kunne tjent på å stenge tidligere.»\n\n**Meninger** bygger også på verdier: «Ingen burde måtte jobbe så sent.»\n\nAlle tre hører hjemme i en diskusjon. Problemet oppstår når en mening kler seg ut som et faktum: «Alle vet at det er uforsvarlig å ha åpent så sent.»", navn: "Tre slags utsagn" },
    `### En sak i full størrelse: søndagsåpne butikker
    I Norge skal butikker som hovedregel holde stengt på søndager. Det står i helligdagsfredloven § 5. Men loven har mange unntak: Dagligvarebutikker på høyst 100 kvadratmeter kan ha åpent. Det kan også bensinstasjoner på høyst 150 kvadratmeter, hagesentre, butikker på campingplasser og steder som regnes som typiske turiststeder.

    I mars 2015 sendte den daværende regjeringen ut et forslag om å la alle butikker som ville, holde åpent. Tobias jobber i en liten butikk som alt har åpent på søndager, og han har en sterk mening om saken. Det hadde mange andre også. Det kom nesten 7000 svar, og forslaget ble lagt bort.`,
    `### Interesser: Hvem tjener på hva?
    Alle snakker fra et sted. Et **ståsted** består av **interesser** (hva jeg tjener eller taper på) og **verdier** (hva jeg synes er riktig). Begge former hvilke argumenter vi finner fram, ofte uten at vi merker det selv.`,
    { tab: [["Hvem", "Trolig interesse", "Argumentet de kan bruke åpent"], ["Fast ansatt i butikk", "Fri når andre har fri", "«Søndagen er den eneste dagen hele familien er samlet.»"], ["Skoleelev med ekstrajobb", "Flere vakter med tillegg", "«Unge får arbeidserfaring og egne penger.»"], ["Eier av stor butikk", "Mer salg, men også mer lønn å betale", "«Kundene bør få bestemme når de vil handle.»"], ["Eier av liten butikk", "Å være alene om å ha åpent", "«Nærbutikken overlever på søndagene.»"], ["Kirker og andre", "At dagen er annerledes", "«Alt trenger ikke være til salgs hele tiden.»"]], t: "Interessen står sjelden i argumentet. Det betyr ikke at argumentet er dårlig." },
    `Prøv nå å gjette hvem som var for og mot i 2015. De fleste gjetter at arbeidstakerne var mot og arbeidsgiverne for. Så enkelt var det ikke. LO var mot, men det var også NHO og Virke, de største organisasjonene for arbeids*givere*, og flere av de store matkjedene. Når alle har åpent, blir det samme salget fordelt på sju dager i stedet for seks, og lønna for den sjuende må noen betale.

    Lærdommen er viktig nok til å ha for seg selv: **Du kan ikke vite hva noen mener ut fra hvem de er.** Interesser er noe du undersøker, ikke noe du deler ut.`,
    `### Ett folk, fire svar
    Hva mente så folk flest? I 2017 spurte Forbrukerrådet tusen personer over 18 år hvor enige de var i noen påstander. Alle svarene under kommer fra den samme undersøkelsen.`,
    { f: sondag(), t: "Helt eller delvis enig, i prosent. Påstandene, ovenfra: «Det bør bli mulig å handle i alle slags butikker på søndager.» «Jeg synes alle butikker selv bør få bestemme om de vil holde åpent på søndager.» «Jeg liker å ha muligheten til å handle dagligvarer på søndager.» «Det er bra å ha en annerledes dag i uken.» Kilde: Forbrukerrådet, 2017." },
    { tenk: "En tilhenger av søndagsåpent og en motstander skal begge vise til denne undersøkelsen. Hvilket tall velger de, og hva må de si for å være redelige?", svar: "Tilhengeren velger 53 eller 45 prosent, motstanderen 75 eller 29. Begge siterer riktig, og begge gir et skjevt bilde. Den redelige sier hva folk faktisk ble spurt om, og nevner at svarene spriker: Mange liker å kunne handle på søndager og vil samtidig ha en annerledes dag. Det er ikke dumt av dem. Det er to verdier som trekker hver sin vei i den samme personen." },
    `### Snarveiene
    Noen argumenter virker uten å være gode. De heter **feilslutninger** eller hersketeknikker, alt etter hvor bevisst de brukes.

    - **Stråmann:** Du svarer på en dummere utgave av det den andre sa. «Så du vil altså at folk skal jobbe seg i hjel?»
    - **Personangrep:** Du går etter personen. «Du jobber jo der, så du teller ikke.»
    - **Falskt dilemma:** Du later som om det bare finnes to valg. «Enten har alt åpent, eller så er vi i 1950.»
    - **Skråplan:** Det første skrittet fører visst helt til bunns. «Åpner vi på søndag, mister vi snart sommerferien.»
    - **Flertallet har rett:** «Alle andre land har det.» Det kan stemme og likevel være irrelevant.

    Et skråplan er forresten ikke alltid en feilslutning. Noen ganger fører det ene skrittet virkelig til det neste. Men da må du vise hvordan, ikke bare peke nedover.`,
    `### Stålmannen
    Det motsatte av en stråmann er å gjengi motparten *bedre* enn de klarte selv. Du er ferdig når den andre sier: «Ja. Det er akkurat det jeg mener.» Først da kan du svare.

    Det er god oppførsel, men det er også lurt. Den som slår en stråmann, har ikke slått noen. Og et motargument du har formulert selv, i den beste utgaven, kan ingen overraske deg med.`,
    `En kveld i september foreslår Synne at de skal bytte side. Tobias, som jobber på søndager, skal være imot. Amund, som aldri har stått i en butikk, skal være for. Amund bruker to minutter og er strålende. Så sier Risten: «Det der var bedre enn da du mente det.»

    Amund ler, men han blir stille etterpå. Hvis han kan overbevise dem om begge deler, hva har han egentlig bevist?

    De går tilbake til oppvasken. Tobias får snakke ferdig. På tirsdager og torsdager har de andre spist og ryddet før han kommer. Han tar sin egen gryte morgenen etter. Det var det han mente med «det går ikke».`,
    { feil: "Mange tror at den som ikke klarer å svare, har tatt feil.", rett: "Det kan bety at argumentet var dårlig. Det kan også bety at personen er sliten, ung, uvant med språket eller vant til å bli avbrutt. Derfor har domstoler, storting og gode møter regler for hvem som får snakke når. Reglene er der ikke for å gjøre det tregt. De er der for at det skal være argumentet som avgjør, og ikke stemmen." }
  ], oppg: [
    { grad: 1, sp: "Finn påstand, grunn, belegg og verdi: «Skolen bør starte klokka ni. Tenåringer trenger mye søvn, og Folkehelseinstituttet anbefaler åtte til ti timer. Helsa til elevene må gå foran timeplanen til bussen.»", svar: "Påstand: Skolen bør starte klokka ni. Grunn: Tenåringer trenger mye søvn. Belegg: Anbefalingen fra Folkehelseinstituttet. Verdi: Helse er viktigere enn at busstidene går opp. Legg merke til at belegget viser at søvn er viktig, ikke at senere skolestart gir mer søvn. Der trengs det mer." },
    { grad: 2, sp: "Er dette fakta, vurdering eller mening? a) I 2015 kom det nesten 7000 svar på forslaget om søndagsåpne butikker. b) Så mange svar tyder på at folk brydde seg. c) Politikerne burde ha hørt på dem. d) Flere svar betyr at flere er imot.", svar: "a) Fakta. b) Vurdering. c) Mening. d) Det ser ut som et faktum, men er en dårlig vurdering: Antallet sier ikke noe om hva som sto i svarene, og de som er mot en endring, skriver oftere enn de som er fornøyde." },
    { grad: 3, sp: "Skriv om stråmannen til en stålmann. «De som vil ha søndagsåpent, bryr seg bare om shopping.»", svar: "For eksempel: «De som vil ha søndagsåpent, mener at voksne mennesker selv bør avgjøre når de handler og når de hviler. Mange jobber alt på søndager, på sykehus, hoteller og restauranter, og for noen av dem er søndagen den beste dagen å handle på. Loven i dag har dessuten så mange unntak at den virker tilfeldig.» Testen er om en tilhenger ville ha nikket." },
    { grad: 4, sp: "Finn feilslutningen, og forklar hva som skulle ha stått der i stedet: a) «Vi kan ikke ha elevråd i ansettelser. Neste gang bestemmer elevene lønna til rektor.» b) «Du er mot vindkraft, men du lader jo telefonen din.» c) «Enten forbyr vi mobil på skolen, eller så gir vi opp at noen lærer noe.»", svar: "a) Skråplan. Den som mener det, må vise hvorfor det ene skulle føre til det andre, eller heller si hva som er galt med elever i ansettelser: for eksempel taushetsplikt. b) Personangrep, i utgaven «du er en hykler». Et saklig svar: «Hvor skal strømmen komme fra i stedet?» c) Falskt dilemma. Det finnes mange løsninger mellom forbud og fri bruk, for eksempel mobilhotell i timene." },
    { grad: 5, sp: "Velg en sak der du har en klar mening. Skriv 150 ord for det *motsatte* synet, i sin beste form og uten ironi. Bruk minst ett belegg som kan sjekkes. Skriv til slutt to setninger om hva som var vanskeligst å gå med på.", svar: "Teksten er god når en leser ikke kan se hva du egentlig mener. Sjekk at du har med en verdi motparten faktisk bygger på, og ikke bare «de tjener på det». De to siste setningene er de viktigste. Fant du ikke noe som var vanskelig å gå med på, har du trolig skrevet en pen stråmann." }
  ] },
  /* ---------- 1E ---------- */
  { navn: "Hva slags menneske ser du for deg?", ferd: ["sf11s-ideologi"], km: "KM476", antall: [1, 1, 1, 1, 0], inn: [
    `Kasim vil ha regler for alt. Tobias vil ha så få som mulig. Synne synes de skal gjøre som de har pleid, siden det går greit. Risten vil ha en liste over hvem som gjør hva, så det blir rettferdig. Amund vil vente og se.

    De krangler om et kjøkken, men bak ligger det fem ulike svar på et større spørsmål: Kan man stole på at folk gjør det rette hvis ingen passer på?

    En **ideologi** er et samlet sett av svar på tre slike spørsmål. *Hva er et menneske? Hva er et godt samfunn? Hva skal staten gjøre?* Ideologiene du møter her, er ikke partier. Partier er folk som skal bli enige om et program og vinne et valg, og de fleste blander. Men ideene forklarer hvorfor to fornuftige mennesker kan se på den samme saken og ville hver sin vei.`,
    `### Liberalisme: La folk bestemme selv
    **Liberalismen** vokste fram på 1600- og 1700-tallet, i opposisjon til konger som bestemte over folks tro, penger og liv. Den ser på mennesket som et fornuftig individ som vet best selv hva som er bra for det. Derfor er **frihet** den viktigste verdien, og statens oppgave er å beskytte rettighetene dine og ellers holde seg unna.

    Skotten Adam Smith beskrev i 1776 hvordan et marked kan gi goder til alle, selv om hver enkelt bare tenker på sitt. Bakeren baker ikke fordi hun er snill, men brødet er like godt.

    I dag trekker liberalere i to retninger. Noen legger vekt på **negativ frihet**: frihet *fra* innblanding, med lave skatter og en liten stat. Andre legger vekt på **positiv frihet**: frihet *til* å gjøre noe med livet sitt. Da trengs det skole, helsetjenester og et sikkerhetsnett.`,
    `### Konservatisme: Endre varsomt
    **Konservatismen** kom som et svar på den franske revolusjonen. Iren Edmund Burke skrev i 1790 at et samfunn er for innviklet til at noen få kloke hoder kan rive det ned og tegne det på nytt. Skikker og institusjoner som familien, rettsstaten og lokalsamfunnet har overlevd fordi de virker, også når vi ikke kan forklare hvorfor.

    Konservative er altså ikke imot forandring. De vil forandre *for å bevare*, og bevisbyrden ligger på den som vil endre. Mennesket er feilbarlig og trenger tilhørighet, orden og noe som er større enn det selv.`,
    `### Sosialisme: Likhet krever noe
    **Sosialismen** vokste fram med fabrikkene på 1800-tallet. Arbeidere sto tolv timer ved maskiner de ikke eide, og laget varer andre ble rike på. Karl Marx og Friedrich Engels skrev i 1848 at historien drives av kampen mellom dem som eier, og dem som arbeider.

    Sosialister mener at friheten er lite verdt for den som ikke har råd til å bruke den. Derfor er **likhet** og **fellesskap** de viktigste verdiene, og viktige ressurser bør eies eller styres i fellesskap. Mennesket er et vesen som samarbeider, når forholdene ligger til rette.

    Her skilte veiene lag. **Kommunistene** ville ta makten gjennom revolusjon, og i Sovjetunionen, Kina og flere andre land endte det i diktaturer der millioner av mennesker ble drept eller sultet i hjel. **Sosialdemokratene** ville forandre samfunnet gjennom valg, fagforeninger og velferdsordninger, og beholde et marked med regler. Den veien har preget Norden, og du møter den igjen i kapittel 5.`,
    `### Flere svar
    **Kristendemokratiet** bygger på at hvert menneske har den samme verdien, og på nestekjærlighet. Familien, menighetene og organisasjonene skal være sterke nok til at staten ikke må gjøre alt.

    **Grønn ideologi** setter naturens grenser først. Økonomien er en del av naturen, ikke omvendt, og de som skal leve om hundre år, har også krav på oss. Den norske filosofen Arne Næss kalte retningen sin **dypøkologi**: Naturen har verdi i seg selv, ikke bare som noe vi bruker.

    **Nasjonalismen** ser nasjonen, med språk, historie og kultur, som det viktigste fellesskapet. Den har hjulpet folk under fremmed styre til å få sin egen stat, og den var viktig i Norge både i 1814 og i 1905. Den har også vært brukt til å gjøre naboer og minoriteter til fiender.

    **Populisme** er omstridt som begrep. Det brukes oftest om en måte å drive politikk på: «det vanlige folket» mot «eliten». Den finnes både på høyre- og venstresiden, og den kan både løfte fram noe viktig som er blitt oversett, og love enkle svar på vanskelige spørsmål.`,
    { tab: [["Ideologi", "Viktigste verdi", "Staten skal …", "Søndagsåpne butikker?"], ["**Liberalisme**", "Frihet", "beskytte rettigheter og ellers blande seg lite", "Ja, la butikkene og kundene avgjøre"], ["**Konservatisme**", "Orden og tradisjon", "verne det som virker", "Delt: Hviledagen er verdt å ta vare på, men eieren bør bestemme over sitt"], ["**Sosialisme**", "Likhet", "jevne ut makt og penger", "Nei, de med lavest lønn får de dårligste vaktene"], ["**Kristendemokrati**", "Menneskeverd", "støtte familie og nærmiljø", "Nei, noe skal være fritt for handel"], ["**Grønn ideologi**", "Naturens grenser", "sette tak for forbruket", "Nei, mer handel er ikke et mål i seg selv"]], t: "Typiske svar, sterkt forenklet. Finn gjerne en person du kjenner som ikke passer inn i tabellen." },
    `Legg merke til at tre av ideologiene ender på nei, av tre helt ulike grunner. Når noen er enige med deg, betyr det ikke at de er enige i *hvorfor*. Det får du bruk for neste gang du skal samle et flertall.`,
    `### Høyre og venstre rekker ikke
    I politikken snakker vi om høyre og venstre. Ordene kommer fra nasjonalforsamlingen i Frankrike i 1789, der de som støttet kongen, satt til høyre i salen. I dag handler de mest om økonomi: hvor mye markedet skal avgjøre, og hvor mye vi skal bestemme sammen.

    Men folk er også uenige om verdier, og de to går ikke alltid i takt.`,
    { f: akser(), t: "To akser i stedet for én. To personer kan være enige om skatt og uenige om nesten alt annet. Noen kart har enda en akse, for eksempel by mot land eller vekst mot vern." },
    `### Grensen som ikke er en akse
    Alle ideologiene over kan leve i et demokrati. De stiller til valg, taper og prøver igjen. Noen retninger godtar ikke det. **Fascismen**, som tok makten i Italia i 1922, ville ha én leder og én vilje, og så på motstandere som fiender av folket. **Nazismen** la til en rasistisk lære om at noen mennesker var verdt mindre enn andre, og den endte i folkemord. Også kommunistiske ettpartistater har avskaffet valg og fengslet opposisjonen.

    En stat som vil kontrollere alle sider av livet, kalles **totalitær**. Skillet går altså ikke mellom høyre og venstre. Det går mellom dem som gir fra seg makten når de taper, og dem som ikke gjør det.`,
    { eks: "En kommune har 10 millioner kroner til overs. Forslag: gratis kollektivtransport for alle under 20 år. Hva ville en liberaler, en konservativ, en sosialist og en grønn ha sagt, hvis alle er på sitt beste?", los: ["*Liberaleren:* «Pengene tilhører dem som har betalt skatt. Gi dem heller tilbake, eller la ungdom få et beløp de kan bruke på det de selv trenger. Hun som bor ved siden av skolen, har ingen glede av en gratis buss.»", "*Den konservative:* «Vi vet ikke om vi har 10 millioner neste år. Prøv det i én bydel først, og se om det virker. Og husk vedlikeholdet av skolene vi alt har.»", "*Sosialisten:* «Bussen er frihet for den som ikke har foreldre med bil. Et gratis tilbud til alle skaper ingen skam, for ingen må bevise at de har lite.»", "*Den grønne:* «Når ungdom får vanen med å ta buss, bygger vi bort noen biler for godt. Men gratis bør ikke bety at folk slutter å gå og sykle.»", "*Se hva som skjedde:* Ingen av dem var uenige om et faktum. De var uenige om hva penger er til for. Og to av dem kunne ha stemt sammen."] },
    { feil: "Mange tror at ideologi er noe de andre har, mens en selv bare er fornuftig.", rett: "«Vi bør bare gjøre det som virker» er også et ståsted. Virker for hvem, og målt i hva? Den som ikke ser sin egen ideologi, er ikke fri for den. Den er bare vanskeligere å oppdage." },
    `Hjemme i det gule huset oppdager de at Kasim og Tobias har mer til felles enn de trodde. Kasim vil ha regler fordi han har bodd med søsken som var sterkere enn ham. Tobias vil ikke ha dem fordi han har bodd med voksne som brukte dem mot ham. Begge er redde for den samme tingen: at noen skal bestemme over dem uten grunn.`
  ], oppg: [
    { grad: 1, sp: "Hvilken ideologi ligger utsagnet nærmest? a) «Før vi fjerner ordningen, bør vi spørre hvorfor den ble laget.» b) «Det er ikke statens sak hvem jeg handler hos.» c) «Ingen er fri før alle har råd til å bo.» d) «Det finnes ingen økonomi på en død planet.»", svar: "a) Konservatisme. b) Liberalisme. c) Sosialisme eller sosialdemokrati. d) Grønn ideologi." },
    { grad: 2, sp: "Forklar forskjellen på negativ og positiv frihet med et eksempel fra en skolehverdag.", svar: "For eksempel: Negativ frihet er at ingen hindrer deg i å velge linjen du vil. Positiv frihet er at du faktisk kan ta den, fordi det finnes et rom å bo i og penger til bøker. Den som bor 90 kilometer unna uten stipend, har den første friheten, men ikke den andre." },
    { grad: 3, sp: "De tre som svarte nei til søndagsåpne butikker i tabellen, hadde ulike grunner. Hvordan kan det få betydning hvis de tre skal lage et forslag sammen?", svar: "De er enige om svaret, men vil ha ulike ting med i forslaget. Sosialisten vil kanskje heve tilleggene for søndagsarbeid, den grønne vil begrense reklame og netthandel også, og kristendemokraten vil verne helligdagene. De kan samles om å beholde loven, men samarbeidet sprekker når noen foreslår å gå videre. Et godt svar ser at enighet om *hva* uten enighet om *hvorfor* er skjørt, men ofte nok til å vinne en avstemning." },
    { grad: 4, sp: "Finn programmet til et politisk parti på nettet, og les kapitlet om skole eller klima. Finn to setninger som passer med hver sin ideologi. Hva sier det om partier og ideologier? Ikke skriv om du liker partiet.", svar: "Et godt svar siterer to setninger ordrett og forklarer hvilke verdier som ligger bak hver av dem. De fleste partier blander, fordi de har vokst fram over lang tid, samarbeider med andre og vil ha stemmer fra folk med ulike syn. Ideologiene er som grunnfarger: Du ser dem sjelden rene, men de forklarer hvorfor bildet ble som det ble." },
    { grad: 5, sp: "«Mennesket er grunnleggende godt.» «Mennesket er grunnleggende egoistisk.» Velg en ideologi og drøft hvor mye av den som hviler på et slikt menneskesyn. Hva skjer med ideologien hvis menneskesynet er feil?", svar: "Eksempel på et spor: Liberalismen trenger ikke tro at folk er gode, bare at de vet hva de selv vil. Smith bygde på at egeninteresse kan gi felles goder. Men er folk lette å lure, for eksempel med reklame og algoritmer, svikter forutsetningen om at de velger fritt. Et annet spor: Sosialismen regner med at folk samarbeider når de eier noe sammen. Gjør de ikke det, trengs det tvang, og da er noe av poenget borte. Konservatismen regner med at folk er feilbarlige og får bekreftet mye, men må forklare hvorfor *gamle* feil skulle være tryggere enn nye. Et godt svar holder seg til én ideologi og viser hva som ryker først." }
  ] },
  /* ---------- 1F ---------- */
  { navn: "Å veie, ikke bare telle", ferd: ["sf11s-drofting"], km: "KM464 KM476 KM478", antall: [1, 1, 1, 0, 0], inn: [
    `«Det finnes både fordeler og ulemper.» Setningen er sann om alt fra vaffelrøre til atomkraft. Derfor sier den ingenting.

    Å **drøfte** er å undersøke en sak fra flere sider og veie dem mot hverandre før du konkluderer. Mange av målene i samfunnskunnskap ber om akkurat det. Du har øvd på det siden åttende trinn, men på videregående flytter vekten seg: Det er ikke lenger nok å ha med begge sider. Du må vise *hvorfor* den ene veier tyngst for deg, og når den ikke ville ha gjort det.`,
    { f: K.spalter([["Redegjøre", [["Forklarer hva noe", "er. Tar ikke stilling."], ["«Loven sier at …»"]], "bla"], ["Argumentere", [["Vil overbevise om", "ett syn."], ["«Loven bør endres", "fordi …»"]], "gul"], ["Drøfte", [["Veier flere syn mot", "hverandre."], ["«Det avgjørende er", "om …»"]], "gronn"]]), t: "En drøfting inneholder ofte alle tre. Men den stopper ikke ved de to første." },
    { f: vekt(), t: "Oppskriften. Hver del kan være ett avsnitt." },
    `### En drøfting i full lengde
    Her er en ferdig drøfting av saken fra 1D. Den er på omtrent 400 ord, og den er skrevet av en elev som ikke er ferdig med å tenke. Det er en styrke.`,
    { les: "Bør alle butikker få holde åpent på søndager?", tekst: "I Norge må de fleste butikker holde stengt på søndager, men små dagligvarebutikker, bensinstasjoner, hagesentre og butikker på turiststeder har unntak. Spørsmålet er om forbudet bør fjernes. Det ser ut som en sak om åpningstider. Egentlig handler det om hvor mye loven skal bestemme over hverdagen vår.\n\nDet beste argumentet for er at voksne mennesker kan avgjøre selv når de handler og når de hviler. Loven tvinger alle inn i den samme rytmen, også dem som jobber hele uka, tilhører en religion med en annen helligdag eller rett og slett synes søndager er lange. Dessuten er regelen allerede hullete. Når du kan kjøpe hagemøbler, men ikke maling, er det vanskelig å si at den beskytter noe hellig.\n\nMot dette står det at min frihet til å handle er en annens plikt til å jobbe. Rundt 240 000 mennesker arbeider i butikk (NOU 2017: 17), mange av dem på deltid. Noen vil gjerne ha søndagsvakter, for eksempel skoleelever. Men den som er redd for å miste timer, kan ikke alltid si nei til dem. En felles fridag virker bare hvis den er felles. Har halve familien fri på tirsdag og den andre halvparten på søndag, har de på papiret like mye fri som før, men ikke sammen.\n\nBegge sider har brukt store ord om økonomien. Utvalget som gransket saken i 2017, mente at friere åpningstider ikke ville ha store følger for verken sysselsetting, vekst eller priser. Da bør ikke de argumentene avgjøre. Det som står igjen, er en avveining mellom to verdier: den enkeltes frihet og fellesskapets fridag.", av: "Første del. Teksten er laget for boka, tallene er ekte" },
    { les: "Bør alle butikker få holde åpent på søndager? (fortsetter)", tekst: "Hvem rammes hardest hvis vi velger feil? Beholder vi loven, blir noen kunder irritert. Fjerner vi den, kan folk med lav lønn og lite makt over egen vaktplan miste den ene dagen de var sikre på. Det er ikke like alvorlige følger, og derfor veier det siste tyngst for meg.\n\nLikevel er jeg ikke sikker på at et forbud er det beste svaret. Hvis problemet er at ansatte ikke kan si nei, kan man gi dem en lovfestet rett til å slippe søndagsvakter og høyere tillegg til dem som tar dem. Da kunne flere butikker ha åpent uten at noen ble presset. Innvendingen er at slike rettigheter er lette å skrive og vanskelige å bruke for den som står nederst på lista.\n\nMin konklusjon er at forbudet bør stå, men at unntakene bør ryddes, så like butikker får like regler. Hadde det vist seg at retten til å si nei virker i praksis, for eksempel i land som har prøvd det, ville jeg ha endret mening.", av: "Siste del" },
    `### Hva gjør den god?
    Se på den én gang til og finn disse grepene:

    1. **Den sier hva saken egentlig handler om.** Ikke åpningstider, men hvor mye loven skal styre.
    2. **Den gir begge sider det beste argumentet.** En tilhenger ville ikke ha skammet seg over andre avsnitt.
    3. **Den legger bort det som ikke avgjør.** Økonomien blir nevnt, vurdert og satt til side, med kilde.
    4. **Den spør hvem.** Ikke «ulemper», men folk med lav lønn og lite makt over egen vaktplan.
    5. **Den prøver en tredje vei** og kritiserer den også.
    6. **Den sier hva som skulle til for å skifte mening.** Det er det sikreste tegnet på at noen har drøftet og ikke bare argumentert med pause.`,
    { tab: [["Når du vil …", "Skriv for eksempel"], ["vise en side", "Det sterkeste argumentet for er … / De som mener dette, legger vekt på …"], ["snu", "Mot dette står … / Samtidig … / Det forutsetter at …"], ["legge noe bort", "Dette er riktig, men avgjør ikke saken, fordi …"], ["veie", "Dette veier tyngre når … / Følgene er mer alvorlige for …"], ["ta forbehold", "Hadde det vist seg at …, ville jeg …"]], t: "Setninger som gjør en jobb. «På den ene siden» og «på den andre siden» er også lov, men de veier ikke noe for deg." },
    { eks: "En elev skriver: «Mobilforbud på skolen har fordeler og ulemper. En fordel er at det blir mer ro. En ulempe er at man ikke får brukt mobilen. Jeg synes derfor at mobilforbud er bra.» Hva mangler, og hvordan kan det skrives om?", los: ["*Ulempen er en stråmann.* «Man får ikke brukt mobilen» er bare en annen måte å si forbud på. Hva er det beste motargumentet? For eksempel at elever må lære å styre bruken selv, eller at noen trenger mobilen på grunn av helse eller familie.", "*«Derfor» lyver.* Konklusjonen følger ikke av noe. Det står én ting på hver side, og ingen av dem er veid.", "*Omskrevet:* «Et forbud gir trolig mer ro, og det hjelper mest dem som har vanskelig for å la mobilen ligge. Mot det står at elever på videregående snart skal klare seg uten noen som samler inn telefonen. Er målet ro i timen, veier det første tyngst. Er målet å lære selvstyring, må forbudet i det minste ta slutt på et tidspunkt. Jeg heller mot forbud i timene, men ikke i friminuttene.»", "*Lengden er nesten den samme.* Forskjellen er at den andre teksten har bestemt seg for hva saken handler om."] },
    `### Den første paragrafen
    Søndag 28. september har huset sitt første ordentlige møte. Varmtvannet er i orden, det nye dusjhodet er på plass, og Amund har sagt unnskyld til Synne. Ikke for at han tok feil, men for at han hadde regelen klar før han hadde spurt.

    Kasim vil skrive ned noe om dusjing. Risten synes det er unødvendig, for problemet er borte. Så sier Synne, som nesten aldri sier noe på møter: «Vi bør skrive ned det som var galt, ikke det som var kaldt.»

    De bruker en time på én setning.`,
    { f: K.ark(1), t: "Kjøleskapet 28. september." },
    `Setningen er strengere enn den ser ut. Den sier at den som vil *ha* en regel, må forklare seg, ikke den som vil slippe. Slik tenker også rettsstaten: Staten kan ikke gripe inn i livet ditt uten en grunn som står i loven. Det kalles **legalitetsprinsippet**, og det står i Grunnloven § 113.

    **Test deg selv.** Oppgavene under blander alt fra kapitlet. Svar uten å bla. Sett et kryss i margen ved det du må lese en gang til.`
  ], oppg: [
    { grad: 1, sp: "**Test deg selv.** Forklar ordene med din egen setning: a) problemstilling b) validitet c) stråmann d) desinformasjon", svar: "a) Et avgrenset spørsmål man ikke vet svaret på, og som kan undersøkes. b) Om man måler det man tror man måler. c) En dårligere utgave av motpartens argument, laget for å være lett å slå. d) Falsk eller villedende informasjon som spres med vilje." },
    { grad: 2, sp: "**Test deg selv.** En undersøkelse finner at kommuner med mange kirker har mange kroer. Er kirker årsaken til kroer? Finn den bakenforliggende variabelen, og lag et eget eksempel av samme slag.", svar: "Folketallet ligger bak: Store kommuner har mer av alt. Eget eksempel: Barn med store sko leser bedre enn barn med små sko, fordi de er eldre." },
    { grad: 3, sp: "**Test deg selv.** «Alle med litt vett ser at eiendomsskatt er tyveri.» Finn det som er fakta, vurdering og mening i setningen, nevn hvilken feilslutning den bruker, og skriv om påstanden så den blir et ordentlig argument.", svar: "Det er ingen fakta i setningen. «Tyveri» er en mening kledd ut som et faktum, og «alle med litt vett» er et forsøk på å gjøre motstandere til idioter (personangrep og «flertallet har rett»). Omskrevet: «Eiendomsskatt er urettferdig fordi den må betales også av den som har et dyrt hus, men lav inntekt, for eksempel en pensjonist som arvet huset.»" },
    { grad: 4, sp: "**Test deg selv.** Drøft i 200–250 ord: «Bør skolen ha felles pc-regler for alle elever, eller bør hver lærer bestemme i sine timer?» Avslutt med hva som kunne ha fått deg til å skifte mening.", svar: "Sjekk mot de seks grepene. Hva handler saken egentlig om? For eksempel likhet (samme regler for alle) mot fagets behov (norsk og matematikk trenger ulike ting). Hvem rammes? Elever som trenger pc på grunn av lese- og skrivevansker, og elever som blir forstyrret av andres skjermer. En tredje vei kan være felles grunnregler med unntak læreren må begrunne. Forbeholdet bør være konkret: «Hvis det viste seg at reglene ble fulgt likt også uten å være skrevet ned …»" },
    { grad: 5, sp: "**Test deg selv.** Sett sammen: Skriv om § 1, «Den som vil ha en regel, må ha en grunn», slik en liberaler, en konservativ og en sosialist ville ha gjort det. Velg så den du synes er best, og begrunn valget med noe annet enn at du liker den.", svar: "For eksempel: *Liberal:* «Alt er lov til noen kan vise at det skader andre.» *Konservativ:* «Den som vil endre en vane, må vise at vanen er dårligere enn endringen.» *Sosialistisk:* «En regel er god når den gjør det lettere for den som har minst fra før.» De tre legger bevisbyrden på hver sin person. Et godt svar ser det, og velger ut fra hva som ville ha skjedd i en konkret sak, for eksempel oppvasken eller varmtvannet." }
  ] }
  ],
  sam: ["En undersøkelse begynner med et spørsmål som kan få feil svar. Metoden velges etter spørsmålet, ikke omvendt.", "Reliabilitet er om målingen er til å stole på. Validitet er om du måler det riktige. Du trenger begge.", "At to ting følges ad, er ikke nok til å skrive «fordi». Let etter noe som ligger bak begge.", "Personvernet planlegges før spørsmålene. Samle ikke inn det du ikke trenger, og slett det du har lovet å slette.", "Finn førstehåndskilden, og se hva andre sier om den som skriver. En språkmodell kan hjelpe deg med å tenke, men er ikke et belegg.", "Et argument har påstand, grunn, belegg og en verdi som ofte er skjult. Gjengi motparten så godt at de nikker.", "Ideologiene gir ulike svar på hva et menneske er, hva et godt samfunn er, og hva staten skal gjøre.", "Å drøfte er å veie: Hva handler saken egentlig om, hvem rammes, og hva ville ha fått deg til å skifte mening?"],
  samf: K.fire([[["Den som får med seg", "flest på møtet"], ["Den som setter dags-", "orden, og velgerne"]], [["Alle fem, for det nye", "dusjhodet"], ["Den som må følge", "regelen til daglig"]], [["Ikke bestemt ennå"], ["Loven må si det på", "forhånd"]], [["Synne, om hva hun", "gjorde på badet"], ["De som mangler i ut-", "valget eller i kilden"]]])
}
]);
}
