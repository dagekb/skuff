/* Historie VG2: Passet ingen husket. Hode, tegninger, ordliste og kapittel 1. Kapittel 2 til 8 står i historie-12b.js til historie-12h.js.
   Den røde tråden er ekte: fjellpasset ved isfonna Lendbreen mellom Skjåk og Lom, som smeltet fram i 2011. Hvert kapittel åpner med én ting fra isen.
   Når trafikken avtok, og hva det betyr for forklaringene, skal ikke røpes før kapittel 8.
   Kilder til tråden: Pilø, Finstad og Barrett i Antiquity 94 (2020) s. 437–454, og secretsoftheice.com (Innlandet fylkeskommune og Kulturhistorisk museum), lest i desember 2026.
   Høydeprofilen er hentet fra Kartverkets høydedata. Ellers: SNL, Diplomatarium Norvegicum, Lovdata, slavevoyages.org m.fl. Oversettelser uten oversetternavn er laget for boka. */
{
const I = "#26252d", PAP = "#fbf6e9";
const LYS = { rod: "#f8d9d0", bla: "#d6e4f5", gronn: "#d5ead8", gul: "#fbecbf", lilla: "#e4dcf5", graa: "#e8e6ee", oransje: "#fde3c2", is: "#dcebf2" };
const st = (d, f = "none", w = 2.4) => `<path d="${d}" fill="${f}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const re = (x, y, b, h, f = PAP, r = 0, w = 2.4) => `<rect x="${rd(x)}" y="${rd(y)}" width="${rd(b)}" height="${rd(h)}" rx="${r}" fill="${f}" stroke="${I}" stroke-width="${w}"/>`;
const ci = (x, y, r, f = PAP, w = 2.4) => `<circle cx="${rd(x)}" cy="${rd(y)}" r="${r}" fill="${f}" stroke="${I}" stroke-width="${w}"/>`;
const tre = (d, b = 7, f = "#b08050") => `<path d="${d}" fill="none" stroke="${I}" stroke-width="${b + 4}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"/>`;
const tl = (x, y, t, { s = 18, a = "middle", f = "ink", v = 600, l = 1.25 } = {}) => { const r = [].concat(t); return r.map((q, i) => F.tx(x, y + s * .35 + (i - (r.length - 1) / 2) * s * l, q, { s, a, f, v })).join(""); };
const lys = s => `<g style="--ink:${I}">${s}</g>`;
const kasse = (x, y, b, h, t, { f = LYS.graa, s = 18, v = 700, r = 8 } = {}) => lys(re(x, y, b, h, f, r) + tl(x + b / 2, y + h / 2, t, { s, v }));
const pil = (x1, y1, x2, y2, { k = "var(--ink)", b = 3, stip = false } = {}) => { const v = Math.atan2(y2 - y1, x2 - x1), p = (d, o) => `${rd(x2 - d * Math.cos(v) + o * Math.sin(v))} ${rd(y2 - d * Math.sin(v) - o * Math.cos(v))}`; return `<path d="M${rd(x1)} ${rd(y1)}L${p(9, 0)}" stroke="${k}" stroke-width="${b}"${stip ? ' stroke-dasharray="8 6"' : ""}/><path d="M${x2} ${y2}L${p(14, 7)}L${p(14, -7)}Z" fill="${k}"/>`; };
// Tingene fra isen, tegnet rundt nullpunktet, ca. 100 x 100
const TING = {
  tunika: () => st("M-15 -42Q0 -34 15 -42L47 -31L42 -1L25 -7L28 45H-28L-25 -7L-42 -1L-47 -31Z", "#8f8c69") + [-30, -18, -6, 6, 18, 30].map(y => `<path d="M-24 ${y}l8 -6l8 6l8 -6l8 6l8 -6l8 6" fill="none" stroke="#6f6c4c" stroke-width="1.6"/>`).join("") + st("M8 14l15 -2l2 17l-15 2Z", "#a9a07a", 1.8) + st("M-21 22h13v12h-13Z", "#77745a", 1.8) + st("M-25 -7L-21 -30M25 -7L21 -30", "none", 1.8),
  gaffel: () => tre("M0 48V6Q-4 -14 -27 -44M0 6Q4 -14 27 -44", 8),
  truge: () => tre("M0 -40C34 -40 40 -14 40 4C40 30 20 42 0 42C-20 42 -40 30 -40 4C-40 -14 -34 -40 0 -40Z", 7, "#a8764a") + tre("M-34 -12H34M-37 18H37M-13 -36V38M13 -36V38", 4, "#c0925f"),
  kvist: () => tre("M-6 48Q-2 10 6 -44", 5, "#8a6340") + [[-3, 26, -30, 14], [0, 8, 28, -6], [2, -10, -24, -24], [5, -28, 26, -42]].map(([a, b, c, d]) => st(`M${a} ${b}Q${(a + c) / 2} ${b - 12} ${c} ${d}Q${(a + c) / 2 + 4} ${b + 8} ${a} ${b}Z`, "#9a8f4e", 1.8)).join(""),
  bissel: () => tre("M-44 0L-30 -5H30L44 0L30 5H-30Z", 3, "#b98a55") + st("M-22 -6q-6 -26 22 -30q28 4 22 30", "none", 3.4) + st("M-22 6v10M22 6v10", "none", 3),
  rokk: () => tre("M0 48V-46", 6, "#b98a55") + st("M-9 -40h18v34h-18Z", "#c89c66", 2) + st("M-9 -32L9 -24M9 -32L-9 -24M-9 -20L9 -12M9 -20L-9 -12", "none", 1.6),
  visp: () => tre("M0 48V-10", 7, "#b98a55") + [-20, -10, 0, 10, 20].map(x => tre(`M0 -8Q${x * .5} -24 ${x} -44`, 3, "#c89c66")).join(""),
  vott: () => st("M-20 44V-4Q-24 -44 2 -44Q26 -44 24 -6L22 2L36 -10Q46 -14 44 0L24 26V44Z", "#8c7a5b") + st("M-20 4H23M2 4V44M-21 -18H25", "none", 1.8) + st("M-20 34H24", "none", 3),
  sko: () => st("M-34 22Q-38 -26 -18 -28Q0 -28 4 -8Q30 -4 42 14Q44 26 32 28H-26Q-34 28 -34 22Z", "#8b5f3d") + st("M4 -8Q-8 -2 -12 -12M-28 -18Q-14 -12 -2 -20", "none", 2) + [-24, -14, -4, 8, 20, 30].map(x => st(`M${x} 14l-3 8`, "none", 1.6)).join(""),
  kniv: () => st("M-6 -6L38 -8Q46 -6 40 2L-6 6Z", "#aab4ba") + st("M-46 -8Q-26 -12 -6 -8V8Q-26 12 -46 8Z", "#c99b62") + st("M-34 -9V9M-20 -10V10", "none", 1.6),
  stav: () => tre("M-34 46L30 -46", 9, "#a8764a") + lys("") + st("M-12 6l7 5M-6 -2l9 5M-3 -8l2 6M4 -16l8 6M8 -10l4 -8M14 -30l8 6", "none", 2),
  hestesko: () => `<path d="M-24 40C-48 -10 -30 -42 0 -42C30 -42 48 -10 24 40" fill="none" stroke="${I}" stroke-width="20"/><path d="M-24 39C-47 -10 -30 -42 0 -42C30 -42 47 -10 24 39" fill="none" stroke="#7b7f86" stroke-width="15"/>` + [[-33, 6], [-29, -18], [33, 6], [29, -18]].map(([x, y]) => re(x - 2.5, y - 4, 5, 8, I, 0, 0)).join(""),
  lys: () => st("M-46 -2H46V26H-46Z", "#b98a55") + st("M-46 -2L-34 -14H34L46 -2Z", "#7f5a39") + st("M-32 -8H22Q30 -8 30 -5T22 -2H-32Z", "#f1dc97", 2) + st("M30 -5h8", "none", 2.4) + st("M-50 -26L42 -34L46 -26L-46 -18Z", "#c89c66") + st("M-46 12H46", "none", 1.6),
  baand: () => `<ellipse cx="-14" cy="4" rx="26" ry="30" fill="none" stroke="${I}" stroke-width="13"/><ellipse cx="-14" cy="4" rx="26" ry="30" fill="none" stroke="#8b5f3d" stroke-width="8"/>` + `<path d="M8 -12Q34 -34 30 0T48 36" fill="none" stroke="${I}" stroke-width="7"/><path d="M8 -12Q34 -34 30 0T48 36" fill="none" stroke="#a8764a" stroke-width="3.4"/>` + ci(9, -11, 6, "#aab4ba", 2),
  skalle: () => st("M-44 -8Q-40 -34 -14 -34Q4 -32 14 -18L42 6Q50 16 40 22L6 20Q-8 34 -28 26Q-46 16 -44 -8Z", "#efe6d2") + ci(-16, -12, 8, "#4c4640", 2) + st("M34 8l8 4", "none", 3) + st("M8 20v-6M16 20v-6M24 21v-6M32 21v-6", "none", 2) + st("M-34 20Q-20 14 -10 20", "none", 2),
  ski: () => tre("M-46 34L34 -30Q42 -38 46 -30", 8, "#a8764a"),
  pil: () => tre("M-44 30L32 -26", 4, "#b98a55") + st("M46 -36L28 -30L36 -18Z", "#aab4ba", 2) + st("M-44 30l-6 -10l14 -8M-44 30l2 12l12 -10", "none", 2),
  toy: () => st("M-38 -28L-10 -34L6 -26L34 -32L40 4L30 30L4 26L-12 34L-36 26L-42 0Z", "#5d7fa3") + [-20, -8, 4, 16].map(y => `<path d="M-38 ${y}H36" stroke="#456384" stroke-width="1.6"/>`).join("")
};
const ting = (n, x, y, s = 1, v = 0) => `<g transform="translate(${x} ${y}) rotate(${v}) scale(${s})">${TING[n]()}</g>`;
// Åpningen av hvert kapittel: en ting som smelter fram, med funnlapp. [navn, x, y, skala, vinkel]
const LB = l => Math.max(200, l.navn.length * 10.6 + 44, ...l.t.map(q => q.length * 9.2 + 30));
const funn = (T0, lapp, alt) => F.svg(640, 330, `<rect width="640" height="330" rx="8" fill="#8f979b"/>` + [[60, 286, 50], [160, 298, 38], [250, 288, 42], [370, 294, 46], [478, 286, 42], [580, 288, 50], [100, 250, 24], [536, 250, 26], [310, 262, 22], [430, 256, 20]].map(([x, y, r], i) => st(`M${x - r} ${y + r * .3}L${x - r * .6} ${y - r * .5}L${x + r * .2} ${y - r * .7}L${x + r} ${y - r * .1}L${x + r * .7} ${y + r * .6}L${x - r * .5} ${y + r * .7}Z`, ["#767e83", "#a2a9ac", "#88837c"][i % 3], 2)).join("") +
  st("M0 0H640V176Q590 200 540 184T430 214T320 196T200 226T96 198T0 214Z", "#dfeef4", 2.4) + `<path d="M0 60Q140 40 300 66T640 48M0 108Q160 86 330 112T640 96M0 154Q120 136 260 158T640 140" fill="none" stroke="#b5d2df" stroke-width="3"/>` + T0.map(t => ting(...t)).join("") +
  `<g transform="translate(${lapp.x || 624 - LB(lapp)} ${lapp.y || 16})">` + lys(re(0, 0, LB(lapp), 34 + lapp.t.length * 24, "#fffdf6", 4) + ci(14, 16, 4, I, 0) + F.tx(28, 23, lapp.navn, { s: 18.5, a: "start" }) + lapp.t.map((q, i) => F.tx(14, 49 + i * 24, q, { s: 17, a: "start", v: 500 })).join("")) + "</g>", { alt, maks: 640 });
// Høydeprofilen fra dalbunnen i Skjåk over eggen til Neto (Kartverkets høydedata, km og moh.)
const HOYDE = [[0, 402], [.8, 397], [1.2, 441], [1.6, 500], [2.4, 564], [2.8, 510], [3.2, 533], [3.6, 641], [4, 776], [4.4, 927], [4.8, 1082], [5.2, 1202], [5.6, 1334], [5.9, 1455], [6.3, 1602], [6.7, 1726], [7.1, 1800], [7.5, 1846], [7.9, 1973], [8.5, 1833], [9.2, 1659], [9.8, 1619], [10.4, 1715], [11, 1621], [11.6, 1541], [12.2, 1518], [12.9, 1536], [13.5, 1448], [14.1, 1430], [14.7, 1390], [15.3, 1413], [15.9, 1366], [16.5, 1315], [17.2, 1276], [17.8, 1226], [18.4, 1183], [19, 1087], [19.6, 933], [20.2, 757]];
const PX = k => rd(36 + k * 28.4), PY = m => rd(300 - (m - 300) / 1700 * 226);
const varde = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})">` + st("M-9 0h18l-3 -7h-12Z", "#7d8488", 1.8) + st("M-6 -7h12l-2 -6h-8Z", "#9aa1a4", 1.8) + st("M-3 -13h6l-1 -6h-4Z", "#7d8488", 1.8) + "</g>";
const profil = (ekstra = "", alt = "") => F.svg(640, 346, `<rect width="640" height="346" rx="8" fill="#cfe0e8"/>` + st("M36 300" + HOYDE.map(([k, m]) => `L${PX(k)} ${PY(m)}`).join("") + `L${PX(20.2)} 300Z`, "#8b8f84") + `<path d="M${PX(6.7)} ${PY(1726)}L${PX(7.1)} ${PY(1800)}L${PX(7.5)} ${PY(1846)}L${PX(7.8)} ${PY(1930)}L${PX(7.7)} ${PY(1990)}L${PX(7.1)} ${PY(1890)}L${PX(6.6)} ${PY(1760)}Z" fill="#f4fbfd" stroke="${I}" stroke-width="2"/>` + `<path d="M${PX(0)} 300H${PX(20.2)}V326H${PX(0)}Z" fill="#6f7a62"/>` + [[9.3, 1655], [11.2, 1600], [13.2, 1490], [15.2, 1412], [17, 1285]].map(([k, m]) => varde(PX(k), PY(m) + 3, .7)).join("") + varde(PX(7.95), PY(1973) + 3, .9) +
  lys(F.tx(40, PY(402) - 62, "Skjåk", { s: 18, a: "start" }) + F.tx(40, PY(402) - 40, "400 moh.", { s: 17, a: "start", v: 500 }) + F.tx(PX(8.6), PY(1973) + 6, "Passet, 1973 moh.", { s: 18, a: "start" }) + F.tx(PX(5.7), PY(1640) - 30, "Isfonna", { s: 18, a: "end" }) + F.tx(PX(5.7), PY(1640) - 8, "Lendbreen", { s: 17, a: "end", v: 500 }) + F.tx(PX(20.2) + 4, PY(1183) - 52, "Setrene på Neto", { s: 18, a: "end" }) + F.tx(PX(20.2) + 4, PY(1183) - 30, "757 moh.", { s: 17, a: "end", v: 500 })) + F.linje(PX(5.8), PY(1640) - 32, PX(6.9), PY(1830), { b: 2, f: I }) + `<g style="--ink:#fff">` + F.tx(320, 319, "omtrent 20 kilometer", { s: 17, v: 600 }) + "</g>" + ekstra, { alt: alt || "Snitt gjennom fjellet fra dalbunnen i Skjåk på 400 meter over havet, bratt opp forbi isfonna Lendbreen til passet på 1973 meter, og slakere ned til setrene på Neto på 757 meter. Avstanden er omtrent 20 kilometer. Varder står langs veien.", maks: 640 });
// Tavla med forklaringene. rader: [forklaring, merknad (én eller to linjer), tegn: "?" åpen, "+" styrket, "-" svekket, "x" strøket]
const tavle = (rader, { alt, tittel = "Hvorfor ble passet glemt?" } = {}) => { const h = 62, H = 56 + rader.length * h; return F.svg(640, H + 8, `<rect x="4" y="4" width="632" height="${H}" rx="6" fill="#2f4a44" stroke="#7a5a3a" stroke-width="8"/><g style="--ink:#f3efe2">` + F.tx(28, 38, tittel, { s: 20, a: "start" }) + rader.map(([n, m, t], i) => { const y = 54 + i * h, M = [].concat(m); return `<path d="M24 ${y}H616" stroke="#5c7a72" stroke-width="1.6"/>` + F.tx(28, y + 37, n, { s: 19, a: "start" }) + tl(212, y + h / 2, M, { s: 17, a: "start", v: 500 }) + ({ "?": F.tx(592, y + 40, "?", { s: 26 }), "+": `<path d="M580 ${y + 30}h24M592 ${y + 18}v24" stroke="#f3efe2" stroke-width="4"/>`, "-": `<path d="M580 ${y + 30}h24" stroke="#f3efe2" stroke-width="4"/>`, x: `<path d="M582 ${y + 20}l20 20M602 ${y + 20}l-20 20" stroke="#f3a08a" stroke-width="4"/><path d="M24 ${y + 31}H190" stroke="#f3a08a" stroke-width="3"/>` }[t] || ""); }).join("") + "</g>", { alt: alt || tittel + " " + rader.map(([n, m]) => n + ": " + [].concat(m).join(" ")).join(". ") + ".", maks: 640 }); };
const V = {
  I, PAP, LYS, st, re, ci, tre, tl, lys, kasse, pil, ting, TING, funn, profil, HOYDE, PX, PY, varde, tavle,
  // To eller tre spalter med overskrift og punkter: [tittel, [punkt eller [linje, linje], …], farge]
  spalter: (S, { alt = "", maks = 640, s = 17 } = {}) => { const n = S.length, b = (640 - (n - 1) * 14) / n, h = 54 + Math.max(...S.map(x => x[1].reduce((q, p) => q + [].concat(p).length * 22 + 10, 0))); return F.svg(640, h, lys(S.map(([t, L, f], i) => { const x = i * (b + 14); let y = 70; return re(x + 1, 1, b - 2, h - 2, LYS[f] || f, 8, 2) + F.tx(x + b / 2, 32, t, { s: 18.5 }) + `<path d="M${rd(x + 14)} 44h${rd(b - 28)}" stroke="${I}" stroke-width="1.6"/>` + L.map(p => { const r = [].concat(p), ut = r.map((q, j) => F.tx(x + 14, y + j * 22, q, { s, a: "start", v: 500 })).join(""); y += r.length * 22 + 10; return ut; }).join(""); }).join("")), { alt: alt || S.map(([t, L]) => t + ": " + L.map(p => [].concat(p).join(" ")).join(". ") + ".").join(" "), maks }); },
  // Liggende søyler: [[navn, verdi, farge, tekst?], …]
  liggende: (rader, { enhet = "", alt = "", nb = 230, maks = 620, tak, rh = 42, plass = 540 } = {}) => { const m = tak || Math.max(...rader.map(r => r[1])); return F.svg(640, rader.length * rh + 8, rader.map(([n, v, f, t], i) => { const y = 6 + i * rh, w = Math.max(2, v / m * (plass - nb)); return tl(nb - 12, y + (rh - 8) / 2, n, { s: 17.5, a: "end", v: 500 }) + `<rect x="${nb}" y="${y}" width="${rd(w)}" height="${rh - 8}" fill="${FARGE[f] || f || FARGE.bla}" stroke="var(--ink)" stroke-width="2"/>` + F.tx(nb + w + 8, y + (rh - 8) / 2 + 6, t || tall(v) + enhet, { s: 17.5, a: "start" }); }).join(""), { alt: alt || rader.map(r => [].concat(r[0]).join(" ") + ": " + (r[3] || tall(r[1]) + enhet)).join(". ") + ".", maks }); },
  // Perioder i flere rader over samme tidsakse: rader [[navn, [[fra, til, tekst, farge], …]], …]
  rader: (R, { fra, til, merker, alt, rh = 58, nb = 118, maks = 640 }) => { const X = v => nb + (v - fra) / (til - fra) * (634 - nb), H = R.length * rh + 40; return F.svg(640, H, merker.map(m => `<path d="M${rd(X(m))} 6V${H - 30}" stroke="var(--ink)" opacity=".25" stroke-width="1.4"/>` + F.tx(Math.min(612, Math.max(nb + 10, X(m))), H - 8, aar(m), { s: 17, v: 600 })).join("") + R.map(([n, P], i) => { const y = 8 + i * rh; return tl(4, y + (rh - 12) / 2, n, { s: 17, a: "start", v: 700 }) + P.map(([a, b, t, f]) => { const x1 = X(Math.max(fra, a)), x2 = X(Math.min(til, b)); return lys(re(x1, y, x2 - x1, rh - 12, LYS[f] || f, 3, 1.8) + tl((x1 + x2) / 2, y + (rh - 12) / 2, t, { s: 16.5, v: 600, l: 1.12 })); }).join(""); }).join(""), { alt, maks }); },
  // Kurver med navn: [{ n, p: [[x, y], …], f, ved: [x, y], a, stip }, …]
  kurver: (S, { x: [x0, x1], xt, y1, yt, tittel = "", alt, h = 330, maks = 600, enhet = "", prikk = true } = {}) => { const X = v => 66 + (v - x0) / (x1 - x0) * 552, Y = v => h - 34 - v / y1 * (h - 76); return F.svg(640, h, F.tx(4, 20, tittel, { s: 17.5, a: "start", v: 600 }) + yt.map(v => `<path d="M66 ${rd(Y(v))}H620" stroke="var(--ink)" opacity=".2" stroke-width="1.2"/>` + F.tx(58, Y(v) + 6, tall(v) + enhet, { s: 17, a: "end", v: 600 })).join("") + xt.map(v => { const [t, n] = Array.isArray(v) ? v : [v, String(v)]; return F.tx(X(t), h - 10, n, { s: 17, v: 600 }); }).join("") + S.map(({ n, p, f, ved, a = "start", stip }) => `<path d="M${p.map(([x, y]) => rd(X(x)) + " " + rd(Y(y))).join("L")}" fill="none" stroke="${FARGE[f] || f}" stroke-width="4"${stip ? ' stroke-dasharray="10 7"' : ""}/>` + (prikk || p.length === 1 ? p.map(([x, y]) => `<circle cx="${rd(X(x))}" cy="${rd(Y(y))}" r="5" fill="${FARGE[f] || f}" stroke="var(--ink)" stroke-width="1.6"/>`).join("") : "") + (n ? tl(X(ved[0]), Y(ved[1]), n, { s: 17.5, a }) : "")).join(""), { alt, maks }); },
  // Årsaker som peker på en følge: venstre [[tekst], …], hoyre tekst
  aarsak: (L, m, { alt, f = "gul", maks = 600 } = {}) => { const h = Math.max(150, L.length * 66 + 6); return F.svg(640, h, L.map((t, i) => kasse(6, 6 + i * (h - 6) / L.length, 300, 54, t, { f: LYS[f], s: 17, v: 600 }) + pil(310, 33 + i * (h - 6) / L.length, 416, h / 2 + (i - (L.length - 1) / 2) * 16)).join("") + kasse(420, h / 2 - 48, 214, 96, m, { f: LYS.rod, s: 18 }), { alt: alt || L.map(t => [].concat(t).join(" ")).join(", ") + " fører til " + [].concat(m).join(" ") + ".", maks }); },
  sjekkliste: (tittel, L) => F.svg(640, 52 + L.length * 40, F.tx(14, 28, tittel, { s: 21, a: "start" }) + L.map((t, i) => `<rect x="14" y="${50 + i * 40}" width="26" height="26" rx="4" fill="#fff" stroke="${I}" stroke-width="2.4"/>` + F.tx(54, 70 + i * 40, t, { s: 18.5, a: "start", v: 500 })).join(""), { alt: tittel + ": " + L.join(". ") + ".", maks: 620 })
};
const omslag = () => F.svg(640, 640, `<rect width="640" height="640" fill="#bcd3df"/>` + st("M0 250L90 170L170 214L286 92L372 160L452 118L560 210L640 176V640H0Z", "#8b9aa3") + `<path d="M286 92L330 128L300 140L262 122ZM452 118L486 146L444 146L424 134Z" fill="#eef6f9"/>` +
  st("M0 420Q120 330 250 326Q360 322 430 356Q540 384 640 372V640H0Z", "#7c8a80") + st("M66 640Q100 474 236 404Q352 356 452 408Q548 470 566 640Z", "#e4f1f6") + `<path d="M120 580Q250 520 520 566M150 520Q280 456 480 504M210 456Q320 414 430 446" fill="none" stroke="#b5d2df" stroke-width="5"/>` +
  varde(300, 372, 2.3) + varde(462, 398, 1.7) + varde(196, 420, 1.5) + varde(560, 436, 1.3) + `<path d="M320 388Q350 440 300 500T330 640" fill="none" stroke="${I}" stroke-width="4" stroke-dasharray="4 12" stroke-linecap="round"/>` +
  ting("tunika", 214, 556, 1.35, -10) + ting("hestesko", 432, 476, .75, 24) + ting("stav", 470, 580, 1.15, 26) + ting("vott", 338, 566, .72, -22) + ting("kniv", 262, 456, .6, -8), { alt: "Et fjellpass med varder. I isfonna under passet smelter en tunika, en vott, en kniv, en stav og en hestesko fram.", maks: 640 });
// Seks spørsmål til en kilde
const seks = () => { const Q = [["1. Hvem", "laget den?"], ["2. Når ble", "den til?"], ["3. Hvor nær var", "det hendelsen?"], ["4. For hvem?"], ["5. Hvorfor?"], ["6. Hva sier", "den ikke?"]]; return F.svg(640, 300, Q.map((q, i) => { const k = i % 3, r = Math.floor(i / 3), x = 4 + k * 214, y = r ? 218 : 4; return kasse(x, y, 204, 76, q, { f: i === 5 ? LYS.rod : LYS.bla, s: 18 }) + pil(x + 102, r ? 216 : 82, [220, 320, 420][k], r ? 184 : 116); }).join("") + kasse(196, 118, 248, 64, "Kilden", { f: LYS.gul, s: 22 }), { alt: "Seks spørsmål til kilden: Hvem laget den? Når ble den til? Hvor nær var det hendelsen? For hvem? Hvorfor? Hva sier den ikke?", maks: 620 }); };
// Karbon 14: hvor mye som er igjen
const karbon = () => V.kurver([{ n: "", p: Array.from({ length: 41 }, (_, i) => [i * 750, 100 * Math.pow(.5, i * 750 / 5730)]), f: "bla", ved: [0, 0] }, { n: ["Tunikaen", "81 %"], p: [[1700, 81.4]], f: "rod", ved: [2300, 90] }, { n: ["50 % etter", "5730 år"], p: [[5730, 50]], f: "rod", ved: [6500, 58] }, { n: ["25 % etter", "11 460 år"], p: [[11460, 25]], f: "rod", ved: [12300, 33] }], { x: [0, 30000], xt: [[0, "0"], [5000, "5000"], [10000, "10 000"], [15000, "15 000"], [20000, "20 000"], [25000, "25 000"]], y1: 100, yt: [0, 25, 50, 75, 100], enhet: " %", tittel: "Karbon 14 som er igjen, og år siden døden", prikk: false, alt: "Kurve som viser hvor mye karbon 14 som er igjen. Etter 1700 år er 81 prosent igjen, etter 5730 år 50 prosent og etter 11 460 år 25 prosent." });
// Årringer som overlapper
const RING = [9, 14, 7, 12, 5, 13, 11, 6, 15, 8, 12, 5, 10, 14, 6, 9, 13, 7, 11, 15, 6, 10, 8, 13, 5, 12, 9, 14, 7, 11, 6, 13, 10, 8, 15, 6, 12, 9, 7, 14];
const ringer = () => { let x = 16; const X = RING.map(b => { const s = x; x += b * 1.5; return s; }); const stokk = (fra, til, y, n, f) => lys(re(X[fra], y, (X[til] || x) - X[fra], 40, f, 2, 2) + RING.slice(fra, til).map((b, i) => `<path d="M${rd(X[fra + i])} ${y}v40" stroke="${I}" stroke-width="${RING[fra + i] < 7 ? 4 : 1.6}"/>`).join("")) + F.tx(X[fra] + 2, y - 8, n, { s: 17, a: "start", v: 600 }); return F.svg(640, 262, [[X[15], X[20] || x], [X[26], X[31]]].map(([a, b], i) => `<rect x="${rd(a)}" y="${i ? 96 : 24}" width="${rd(b - a)}" height="${i ? 118 : 112}" fill="${FARGE.gul}" opacity=".35"/>`).join("") + stokk(24, 40, 30, "Tre som ble felt i år", "#d9b27c") + stokk(12, 31, 96 + 6, "Bjelke i et gammelt hus", "#c89c66") + stokk(0, 20, 174, "Planke fra en utgravning", "#b98a55") + F.tx(16, 246, "Eldst", { s: 17, a: "start" }) + F.tx(624, 246, "Yngst", { s: 17, a: "end" }) + pil(76, 240, 560, 240), { alt: "Tre trestykker med brede og smale årringer. Den yngste enden av den gamle planken har samme mønster som den eldste enden av bjelken, og den yngste enden av bjelken har samme mønster som den eldste enden av treet som ble felt i år. Slik kan rekken følges bakover år for år.", maks: 600 }); };
// Spennet i anslagene over verdens folketall, millioner. [navn, lavt, høyt]
const spenn = () => { const R = [["10 000 f.Kr.", 1, 10], ["5000 f.Kr.", 5, 20], ["År 1", 170, 400], ["1000", 254, 345], ["1500", 425, 540], ["1750", 629, 961]], X = v => 134 + v / 1000 * 380; return F.svg(640, 34 + R.length * 40 + 30, F.tx(4, 20, "Millioner mennesker, laveste og høyeste anslag", { s: 17.5, a: "start", v: 600 }) + [0, 250, 500, 750, 1000].map(v => `<path d="M${X(v)} 34V${40 + R.length * 40}" stroke="var(--ink)" opacity=".2" stroke-width="1.4"/>` + F.tx(X(v), 60 + R.length * 40, tall(v), { s: 17, v: 600 })).join("") + R.map(([n, a, b], i) => { const y = 42 + i * 40; return F.tx(122, y + 20, n, { s: 17.5, a: "end", v: 600 }) + `<rect x="${rd(X(a))}" y="${y + 2}" width="${rd(Math.max(5, X(b) - X(a)))}" height="24" fill="${FARGE.bla}" stroke="var(--ink)" stroke-width="2"/>` + F.tx(X(b) + 10, y + 20, `${a}–${b}`, { s: 17.5, a: "start" }); }).join(""), { alt: "Laveste og høyeste anslag over verdens folketall i millioner. 10 000 før Kristus: 1 til 10. 5000 før Kristus: 5 til 20. År 1: 170 til 400. År 1000: 254 til 345. År 1500: 425 til 540. År 1750: 629 til 961.", maks: 600 }); };
// Samme tusenår, ulike inndelinger
const inndeling = () => V.rader([[["Vest-", "Europa"], [[1, 476, "Antikken", "gul"], [476, 1500, "Middelalderen", "bla"], [1500, 1750, ["Tidlig", "ny tid"], "gronn"]]], [["Norge"], [[1, 800, "Jernalderen", "graa"], [800, 1050, ["Viking-", "tiden"], "rod"], [1050, 1537, "Middelalderen", "bla"], [1537, 1750, ["Dansk-", "tiden"], "gronn"]]], [["Kina"], [[1, 220, "Han", "gul"], [618, 907, "Tang", "rod"], [960, 1279, "Song", "lilla"], [1368, 1644, "Ming", "gronn"]]], [["Den", "islamske", "verden"], [[750, 1258, ["Abbasidene", "i Bagdad"], "oransje"], [1299, 1750, "Osmanene", "gronn"]]]], { fra: 1, til: 1750, merker: [1, 500, 1000, 1500], rh: 66, alt: "Fire rader over samme tidsakse fra år 1 til 1750. Vest-Europa: antikken, middelalderen fra 476 og tidlig ny tid fra 1500. Norge: jernalderen, vikingtiden fra 800, middelalderen fra 1050 og dansketiden fra 1537. Kina: Han, Tang, Song og Ming. Den islamske verden: abbasidene i Bagdad fra 750 til 1258 og osmanene fra 1299." });
const ORDLISTA = {
  "aktør": "person eller gruppe som handler og tar valg",
  "amtmann": "kongens øverste embetsmann i et distrikt under eneveldet",
  "andrehåndskilde": "kilde som bygger på det andre har sett, sagt eller skrevet",
  "arbeidsdeling": "at folk gjør ulike slags arbeid og bytter med hverandre",
  "avlat": "brev fra kirken som skulle korte ned straffen for synd",
  "av Guds nåde": "tanken om at en konge har makten sin fra Gud",
  "bakenforliggende årsak": "årsak som har virket lenge før noe skjer",
  "bannlysning": "at kirken støter noen ut av fellesskapet",
  "beretning": "en kilde brukt til å få vite om det den forteller om",
  "brudd": "stor endring som skiller en tid fra den neste",
  "bystat": "by med land rundt som styrer seg selv som en stat",
  "demografi": "læren om hvor mange mennesker det er, og hvorfor tallet endrer seg",
  "dendrokronologi": "å datere tre ved å telle og sammenligne årringer",
  "domestisering": "å gjøre ville planter og dyr tamme ved å velge ut hvem som får formere seg",
  "drøfte": "å veie argumenter mot hverandre og komme fram til et begrunnet svar",
  "enevelde": "styre der kongen har all makt alene",
  "fangstgrav": "gravd felle for elg eller rein, ofte mange på rad",
  "fogd": "embetsmann som blant annet krevde inn skatt for kongen",
  "føydalisme": "navn historikere har gitt et system der land ble gitt bort mot troskap og soldater",
  "førstehåndskilde": "kilde fra noen som selv var til stede",
  "handlingsrom": "det en person kan velge innenfor rammene i sin tid",
  "hansaen": "forbund av nordtyske handelsbyer i middelalderen",
  "historiebruk": "all bruk av fortiden, fra forskning til reklame",
  "humanist": "i renessansen: lærd som studerte gamle tekster på originalspråket",
  "håndfestning": "avtale en ny konge måtte skrive under på før han fikk makten",
  "kalif": "leder for muslimene etter Muhammed",
  "karbon 14": "radioaktivt karbon som brukes til å datere noe som har levd",
  "katekisme": "liten lærebok i det viktigste i kristendommen",
  "kileskrift": "skrift trykt i våt leire, først brukt i Mesopotamia",
  "kilde": "et spor fra fortiden som noen stiller et spørsmål til",
  "kogge": "bredt handelsskip med ett seil, brukt av hansaen",
  "kollektivt minne": "fortelling om fortiden som en gruppe deler",
  "kontinuitet": "at noe fortsetter over lang tid",
  "kreditt": "å få varer eller penger nå og betale senere",
  "kriterium": "målestokk man bruker for å avgjøre noe",
  "kronologi": "rekkefølgen ting skjedde i",
  "kulturminne": "spor etter menneskers liv og arbeid i fortiden",
  "landskyld": "leie en bonde betalte for jorda, ofte i varer",
  "lappekodisillen": "tillegg til grenseavtalen fra 1751 som ga samer rett til å flytte over grensen",
  "legitimere": "å begrunne makt slik at andre godtar den",
  "leilending": "bonde som leide jorda han dyrket",
  "len": "land eller inntekter gitt mot troskap og tjeneste",
  "levning": "en kilde brukt som spor av den situasjonen den ble til i",
  "livegen": "bonde som ikke kunne flytte eller gifte seg uten lov fra godseieren",
  "mandat": "her: himmelens tillatelse til å styre, i det gamle Kina",
  "merkantilisme": "tanken om at en stat blir rik av å selge mer enn den kjøper, og av å styre handelen",
  "metoik": "innflytter i Athen, fri, men uten borgerrett",
  "monopol": "enerett til å selge eller lage noe",
  "noaide": "religiøs spesialist i samisk samfunn",
  "normativ kilde": "kilde som sier hvordan noe skulle være, for eksempel en lov",
  "ostrakisme": "avstemning i Athen som kunne sende en mann i eksil i ti år",
  "polis": "gresk bystat",
  "privilegium": "særrett for en person, en gruppe eller en by",
  "problemstilling": "spørsmålet en undersøkelse skal svare på",
  "redegjøre": "å fortelle og forklare uten å veie argumenter mot hverandre",
  "reformasjon": "bruddet med pavekirken på 1500-tallet",
  "renessanse": "fornyet interesse for antikken i Europa på 1300- til 1500-tallet",
  "representativitet": "hvor typisk en kilde er for det den skal si noe om",
  "riksråd": "råd av stormenn og biskoper som styrte sammen med kongen",
  "romanisering": "at folk i Romerriket tok opp romersk språk og romerske vaner",
  "sagn": "muntlig fortelling knyttet til et sted eller en person",
  "sekularisering": "at religion får mindre å si i stat og samfunn",
  "seter": "sted i fjellet der dyrene beitet og melka ble foredlet om sommeren",
  "siida": "samisk fellesskap av familier som brukte et område sammen",
  "skjærsild": "i katolsk tro: stedet der sjelen renses før himmelen",
  "slavehandel": "kjøp og salg av mennesker som andre har gjort til eiendom",
  "stand": "gruppe med egne rettigheter og plikter, for eksempel adel eller geistlige",
  "stiavhengighet": "at et gammelt valg gjør det dyrt å velge noe annet senere",
  "struktur": "ramme rundt valgene folk tar, for eksempel klima, lov eller økonomi",
  "supplikk": "bønnskrift til kongen fra en undersått",
  "teleologi": "å forklare historien som om den hadde et bestemt mål",
  "tiende": "skatt til kirken på en tidel av avlingen",
  "ting": "møte der frie menn dømte og avtalte lover",
  "trell": "ufri person i norrøn tid",
  "trolldomsprosess": "rettssak mot noen som var anklaget for magi",
  "uavhengige kilder": "kilder som ikke har kunnskapen sin fra hverandre",
  "utløsende årsak": "det som setter noe i gang når det først ligger til rette",
  "utmark": "skog, fjell og vann utenfor åker og eng",
  "varde": "steinhaug som viser vei",
  "vasall": "mann som fikk len og lovet herren troskap"
};
bok("historie-12", {
  navn: "Historie",
  under: "Passet ingen husket",
  fag: ["samfunn"], trinn: 12, sett: ["samfunn-his2"], tegn: [],
  bruk: "Boka har åtte kapitler. Hvert kapittel begynner med en ting som har smeltet fram fra isen ved Lendbreen, og følger den ut i verden. Hver del har forklaringer, kilder og gjennomgåtte eksempler, og slutter med oppgaver på fem nivåer: Start, Øve, Trygg, Sterk og Ekspert. Du trenger ikke gjøre alle. Kapitlene ender med «Test deg selv», en egen sak der du må bruke det du har lært.\n\n**Kapitlene følger tiden, men de kan leses hver for seg.** Ett spørsmål går gjennom hele boka, og svaret kommer først i kapittel 8. Vil du ha det med deg, bør du lese slutten av hvert kapittel, der tavla står.\n\nSkriv svarene i ditt eget dokument eller din egen bok. Fasiten står bakerst. På drøftingsoppgaver viser den hva et godt svar kan inneholde, ikke det eneste riktige. Kan du begrunne et annet svar med kilder, er det også godt. Etter fasiten kommer en ordliste og kompetansemålene.",
  om: "I august 2011 smeltet en isfonn mellom Skjåk og Lom mer enn før. Ut kom tøy, sko, hestesko, en stav med runer og hestemøkk i store mengder. Folk hadde gått over fjellet her i mange hundre år. Likevel var det ingen i bygda som kjente til veien.\n\nBoka følger tingene fra isen ut i verden: til de første åkrene, til Athen og Roma, til Bagdad og Mali, til pesten, slaveskipene, enevoldskongene og grensen gjennom Sápmi. Hele veien spør den om det samme. Hvordan kan vi vite noe om dette? Hvem mangler i kildene? Og hvorfor ble passet glemt?\n\nBoka dekker historie på VG2, fra de første menneskene til midten av 1700-tallet, og hvordan fortiden blir brukt og husket i dag. Den har oppgaver på fem nivåer med fasit, ekte kilder i ny oversettelse, drøftinger i full lengde og en mal for å undersøke et minne der du bor.",
  forside: () => omslag(),
  ord: ORDLISTA, v: V
}, () => [
/* ==================== 1 HISTORIKERENS VERKTØY ==================== */
{
  navn: "Historikerens verktøy",
  f: V.funn([["tunika", 190, 150, 1.9, -12], ["kvist", 372, 226, .8, 30], ["toy", 500, 214, .62, 10]], { navn: "Tunika av ull", t: ["Funnet august 2011", "Datert: rundt år 300"] }, "En ulltunika smelter ut av iskanten over grå steiner. Funnlappen sier: Tunika av ull, funnet i august 2011, datert til rundt år 300."),
  laer: ["Forklare hvordan et spor blir en kilde, og bruke en kilde både som beretning og levning", "Stille seks spørsmål til en kilde og se hvem som mangler i den", "Forklare hva karbon 14, årringer, pollen og DNA kan fortelle, og hva de ikke kan fortelle", "Vurdere et anslag over folketall fra en tid da ingen telte", "Drøfte en periodeinndeling og lage din egen med et kriterium"],
  inn: [
    `Høyt oppe mellom Skjåk og Lom ligger isfonna Lendbreen. Den henger i nordsiden av en fjellegg, nesten to tusen meter over havet. Reinjegere har mistet piler der i tusenvis av år, og torsdag 4. august 2011 gikk et lag arkeologer langs iskanten og lette etter flere.

    De fant tøy. Så kom tåka. To av dem gikk i forveien og holdt på å snuble i en svær gaffel av tre, mer enn en meter lang. Da tåka lettet, sto de i en grunn forsenkning øverst på eggen. Året før hadde den vært full av snø og is. Nå var bakken bar, og de måtte se seg for hvor de satte føttene. Det lå gjenstander og hestemøkk overalt.

    En av dem ringte resten av laget og måtte anstrenge seg for å holde stemmen rolig. Beskjeden var kort: Pakk sammen, og møt oss i leiren. Vi må snakke sammen.`,
    `### En vei ingen visste om
    Det de hadde funnet, var et fjellpass. Siden kom mer: sko med håret på utsiden, hestesko, deler av sleder, en vott, en visp, en kniv. Til sammen rundt 800 gjenstander, mer enn hundre **varder** og grunnmuren til en liten bu av stein. Folk hadde gått her i mange hundre år, med hester og last.

    Det rare er at ingen visste det. Lokalt fortalte folk om tre gamle veier over eggen. Denne var ikke blant dem. Likevel er det bare denne som hadde en bu å søke ly i.`,
    { f: V.profil(), t: "Veien over eggen, tegnet etter Kartverkets høydedata. Høydene er strukket omtrent fem ganger, så fjellet er ikke fullt så bratt som det ser ut." },
    `### Ett spørsmål, åtte kapitler
    Hvorfor ble passet glemt? Spørsmålet er ikke laget for denne boka. Forskerne som arbeider ved Lendbreen, stiller det selv, og de sier rett ut hvor langt kildene rekker.

    Hvert kapittel begynner med én ting fra isen og følger den ut i verden: til de første åkrene, til Roma, til Bagdad, til Bergen og til de dansk-norske slavefortene på Gullkysten. På slutten av hvert kapittel går vi tilbake til tavla og ser hvilke forklaringer som fortsatt holder.

    Én ting skal du vite allerede nå. Forskerne har datert flere titalls funn og tegnet en kurve over når det var mest ferdsel i passet. Den kurven får du først i kapittel 8. En bok som holder tilbake en kilde, bør si fra.`,
    { f: V.tavle([["Klimaet", ["Ble fjellet farligere, eller", "forsvant snøen de gikk på?"], "?"], ["Pesten", ["Ble det for få igjen til", "å bruke veien?"], "?"], ["Handelen", ["Sluttet noen å kjøpe det", "som ble fraktet?"], "?"], ["Setrene", ["Sluttet folk å drive dyr", "over fjellet?"], "?"], ["Andre veier", ["Fantes det en bedre vei", "et annet sted?"], "?"]]), t: "Fem mulige forklaringer. De utelukker ikke hverandre." },
    { regel: "**Ekte:** alt om Lendbreen, og alle hendelser, tall og kilder ellers. Årstall med «rundt» foran er anslag. Folketall fra gamle dager er alltid anslag, og boka sier det hver gang det betyr noe.\n\n**Funnet på:** kilder og steder som er merket med at de er laget for øving.\n\n**Oversatt:** Kilder uten oversetternavn er oversatt for denne boka. De ordrette sitatene er sjekket mot originalen eller en eldre utgave.\n\n**Kart** over gamle riker er omtrentlige. Før 1600-tallet var de færreste grenser streker. De var områder der makten ble tynnere.\n\n**Noen temaer er tunge:** slaveri, pest, trolldomsprosesser og overgrep mot folkegrupper. Trenger du å snakke med noen om noe du har opplevd selv, er Alarmtelefonen for barn og unge åpen hele døgnet på 116 111.", navn: "Hva er sant i denne boka?" },
    { gjor: "Finn en ting hjemme som er eldre enn deg. Skriv ned fem ting den kan fortelle til en som finner den om tusen år, og to ting den aldri kan fortelle. Spør så noen hvor den kommer fra, og skriv ned svaret. Ta vare på arket. Du får bruk for det i kapittel 8.", navn: "Begynn her" }
  ],
  del: [
  /* ---------- 1A ---------- */
  { navn: "En bylt av ull", ferd: ["sf12-kilder"], km: "KM880", antall: [1, 1, 1, 1, 1], inn: [
    `Den samme måneden fant laget noe ved øvre kant av isfonna som så ut som en sammenkrøllet fille. De lot være å brette den ut. Bylten ble lagt i en eske, båret ned av en kløvhest og kjørt til et laboratorium. Der viste det seg å være en hel **tunika**, en kort kjortel til å trekke over hodet. Den var vevd av ull i to gråtoner, den var slitt, og den var lappet flere steder. Prøvene ga en alder på omtrent 1700 år. Det er det eldste plagget som er funnet i Norge.

    Tunikaen forteller ingenting av seg selv. Den ligger der. Men den kan svare på mye, hvis noen spør om det riktige.`,
    `### Et spor blir en kilde når noen spør
    Fortiden er borte. Det vi har, er **spor**: brev, lover, graver, redskaper, stedsnavn, fortellinger og tøy. Et spor blir en **kilde** først når noen bruker det til å svare på et spørsmål. Derfor begynner historisk arbeid med en **problemstilling**, og derfor kan et spor som har ligget i et museum i hundre år, plutselig bli viktig. Sporet er det samme. Spørsmålet er nytt.`,
    { tab: [["Spørsmål til tunikaen", "Kan den svare?"], ["Hvordan vevde folk rundt år 300?", "Ja. Hver tråd kan telles."], ["Hvor mye arbeid lå i et plagg?", "Ja, hvis noen gjør arbeidet om igjen. Forskere lagde en kopi og anslo litt over 400 timer."], ["Hva var klær verdt?", "Delvis. Den er lappet, så noen mente det lønte seg å reparere."], ["Hvem eide den?", "Nei."], ["Hvorfor ble den liggende på 1900 meter?", "Nei. Den gir oss bare noe å gjette ut fra."]], t: "Samme tunika, fem spørsmål. En kilde er god eller dårlig *til noe*." },
    `### Fortelling eller rest
    En kilde kan brukes på to måter. Som **beretning** forteller den om noe annet enn seg selv. Som **levning** er den en rest av den situasjonen den ble til i.

    Tunikaen er en levning og ikke noe mer. En saga kan være begge deler. Islendingen Snorre Sturlason skrev om kong Olav Haraldsson rundt 1230, to hundre år etter at kongen døde. Som beretning om året 1030 er sagaen usikker. Som levning fra 1230 er den førsteklasses: Den viser hva en mektig islending på 1200-tallet mente at en konge skulle være, og hva publikummet hans ville høre.

    Snorre visste om problemet selv. I fortalen til kongesagaene forklarer han hvorfor han stoler på skaldene, dikterne som kvad for kongen og mennene hans:`,
    { les: "Snorre om skaldene", tekst: "Det er nok skaldenes vis å rose mest den som de kveder for, men ingen turde likevel våge å fortelle ham selv om slike gjerninger som alle de som hørte på, og han selv med, visste var løgn og løs tale. Det ville være spott, men ikke ros.", av: "Snorre Sturlason, rundt 1230. Etter Gustav Storms oversettelse fra 1900, med ny rettskrivning" },
    `Argumentet er godt. Skrytet måtte tåle publikum. Men det har et hull. En hel sal kan vite at noe er overdrevet, og likevel klappe. Og de som hadde tapt slaget, satt ikke i salen.`,
    `### Seks spørsmål
    Alt som har med tilblivelsen av en kilde å gjøre, kalles **opphavssituasjonen**. Seks spørsmål tar deg langt:`,
    { f: seks(), t: "De fem første handler om det som står der. Det sjette er det vanskeligste." },
    { eks: "En tenkt fogd, altså kongens skatteinnkrever, skriver til sjefen sin i 1648: «Bøndene her oppe er så vrange at de heller lar broen råtne enn å skyte sammen til nytt tømmer.» Hva kan brevet brukes til?", los: ["*Hvem, for hvem og hvorfor?* Fogden skriver til sin overordnede. Er broen dårlig, trenger han noen å skylde på. Han er part i saken.", "*Spørsmål 1: Var bøndene vrange?* Her er brevet en dårlig kilde. Vi hører bare den ene siden, og «vrang» er en dom, ikke en opplysning.", "*Spørsmål 2: Var broen i dårlig stand?* Her er det bedre. Fogden hadde ingen grunn til å finne på at broen råtnet, for det stilte ham selv i et dårlig lys.", "*Spørsmål 3: Hvem skulle betale for broer på 1600-tallet?* Her er det svært godt. Fogden tar det for gitt at bøndene skulle skaffe tømmeret, og det folk tar for gitt, juger de sjelden om.", "*Hva mangler?* Bøndenes egen forklaring. Kanskje brukte de ikke broen. Kanskje hadde de betalt året før. Neste steg er å lete etter en klage fra dem i det samme arkivet."] },
    { feil: "Mange tror at en partisk kilde er ubrukelig og må legges bort.", rett: "Alle kilder har et ståsted. En partisk kilde er ofte den beste vi har til å vise hva den ene parten ønsket, fryktet eller tok for gitt. Spør hva akkurat denne kilden kan brukes til, og hvem du må høre fra i tillegg." },
    `### Lover sier hvordan det skulle være
    Noen kilder er **normative**. De sier hvordan noe burde være: lover, skolebøker, etikkregler, råd om bordskikk. Landsloven fra 1274 er en slik kilde. I kapitlet om tyver står det:`,
    { les: "Fra Magnus Lagabøtes landslov", tekst: "Hvis en mann stjeler mat fordi han ikke får arbeid å leve av, og på den måten berger livet fra sult, da er ikke det tyveriet verdt straff på noe vis.", av: "Landsloven 1274, tyvebolken kapittel 1. Oversatt for boka" },
    `Loven viser hva kongen og de mektige mente var rett. Den viser også at sult var noe lovgiverne regnet med. Men den sier ikke hvor mange som stjal mat, og heller ikke om dommeren i en bygd faktisk lot dem gå. Til det trenger vi dommer, og fra 1200-tallet finnes det nesten ingen.`,
    `### To kilder kan være én
    En **førstehåndskilde** kommer fra noen som var der. En **andrehåndskilde** bygger på det andre har fortalt. Nærhet er en fordel, men ingen garanti: Øyenvitner husker feil, og de lyver av og til.

    Får du samme opplysning fra to kilder, blir den sikrere, men bare hvis kildene er **uavhengige**. Skriver fire aviser det samme fordi alle har lest én pressemelding, har du én kilde. Det gjelder også middelalderens krøniker, som skrev av hverandre uten å si fra.`,
    `### Hvem er ikke der?
    De fleste mennesker som har levd, har aldri skrevet noe som finnes i dag. Kongene har arkiv, og biskopene har brev. Kvinner, barn, treller, leilendinger og samer er i eldre kilder nesten alltid omtalt av andre. En kildes **representativitet** handler om hvor mange den kan snakke for, og svaret er ofte: færre enn den gir seg ut for.

    Ved Lendbreen er det omvendt. Ingen av dem som gikk der, står i noen krønike. Men vi har skoen.

    Legg merke til de 400 timene også. I graver fra jernalderen ligger spinne- og veveredskap oftest hos kvinner. Da er det rimelig å tro at kvinner lagde tunikaen. Det er ikke bevist, og en historiker skriver «trolig» når det er det ordet kildene bærer.`,
    { visste: "Blant funnene var en utskåret pinne på 70 centimeter som ingen på laget forsto. De la ut et bilde på Facebook, og det tok ikke lang tid før folk som kan gamle håndverk, kjente den igjen: Det var en håndrokk, til å holde ulla mens man spinner, fra rundt år 800. En annen liten trepinne ble gjenkjent av en eldre kvinne i bygda. Den var en munnkurv av einer som hindrer kje og lam i å die. Hun hadde brukt slike selv på 1930-tallet. Funnet fra isen var fra 1000-tallet.", navn: "Laboratoriet visste ikke" },
    { tenk: "I passet er det funnet 57 tøybiter. Ingen av dem ser ut til å komme fra samme plagg, og noen er klippet, ikke revet. Arkeologene trodde først at vinden hadde revet klær i stykker. Hvorfor ga de opp den forklaringen, og hva ville du ha undersøkt for å finne en bedre?", svar: "Hadde vinden revet klær i stykker, burde flere biter ha passet sammen, og kantene skulle ha vært revet. Bitene ser altså ut til å ha vært filler da de ble båret opp. Forskerne har foreslått flere bruksområder, blant annet fotlapper og små poser rundt såre griseklauver, som er kjent fra seterveier i nyere tid. Du kan lete etter merker av snorer, slitasje på undersiden, størrelser som går igjen, og filler fra andre pass. Forskerne har foreløpig ikke noe svar som passer for alle bitene, og det sier de." }
  ], oppg: [
    { grad: 1, sp: "Levning eller beretning? Si hvordan kilden brukes i hvert tilfelle. a) En krønike fra 1300-tallet brukes for å finne ut når en kirke brant. b) Den samme krøniken brukes for å finne ut hva munker syntes var verdt å skrive ned. c) En lappet tunika brukes for å finne ut hvordan folk reparerte klær.", svar: "a) Beretning. b) Levning. c) Levning." },
    { grad: 2, sp: "Lag to spørsmål som håndrokken fra rundt år 800 kan svare på, og to som den ikke kan svare på.", svar: "Den kan for eksempel svare på hvilket tre den er laget av, hvordan den er pyntet, og at noen hadde med spinneutstyr over fjellet. Den kan ikke svare på hvem som mistet den, om den ble savnet, eller om den var ny eller arvet. Et godt svar skiller mellom det tingen viser, og det vi må gjette." },
    { grad: 3, sp: "Bruk de seks spørsmålene på denne kilden: et julebrev fra 1955 der en familie forteller slekt og venner om året som har gått. Hva er brevet godt til, og hva er det dårlig til?", svar: "Hvem: en i familien, ofte den som pleier å skrive. Når: ved årets slutt. Nærhet: førstehånds. For hvem: slekt og venner. Hvorfor: holde kontakt og vise at det går bra. Hva mangler: krangler, pengesorger, sykdom ingen snakket om. Brevet er dårlig til å vise hvordan familien hadde det, og godt til å vise hva folk i 1955 syntes man kunne skryte av, og hva man lot være å nevne." },
    { grad: 4, sp: "Landsloven sier at den som stjeler mat av sult, ikke skal straffes. En elev skriver: «Dette beviser at de fattige hadde det trygt i Norge på 1200-tallet.» Vurder konklusjonen, og skriv en bedre.", svar: "Loven er normativ: Den sier hvordan det skulle være. Vi vet ikke om den ble fulgt, og loven viser jo nettopp at noen var så fattige at de måtte stjele for å overleve. Den gjelder dessuten bare den som ikke får arbeid. En bedre konklusjon: «Landsloven viser at lovgiverne så på sult som en gyldig grunn til å slippe straff, og at de regnet med at folk kunne komme i en slik nød. Den viser ikke hvor vanlig det var, eller om loven ble fulgt.»" },
    { grad: 5, sp: "En kollega av Snorre kunne ha sagt: «Skaldene er de beste kildene vi har, for de var der.» En annen: «Skaldene er de dårligste kildene vi har, for de fikk betalt.» Drøft begge påstandene, og si hva skaldekvad er gode til.", svar: "Den første har et poeng: Skaldene var samtidige, og verseformen er så streng at teksten er vanskelig å endre når den læres utenat. Den andre har også et poeng: Diktene er bestilt ros. Begge gjør den feilen at de gir kilden én karakter for alt. Skaldekvad er gode til å slå fast at en kamp fant sted, hvem som var med, og hva som ble regnet som ærefullt. De er dårlige til å vise hvor stor seieren var, hva den kostet, og hva den tapende siden mente. Et sterkt svar tar opp at Snorre selv setter et vilkår: kvadene er troverdige *hvis* de er riktig overlevert og fornuftig forstått." }
  ] },
  /* ---------- 1B ---------- */
  { navn: "Når ingen har skrevet noe", ferd: [], km: "KM880 KM882", inn: [
    `Tunikaen kom uten dato og avsender, og det finnes ikke ett ord fra tiden om fjellet den lå i. Likevel sier vi rundt år 300. Hvor kommer det tallet fra?`,
    `### Klokka som starter når noe dør
    Alt som lever, tar opp karbon. En liten del av det er **karbon 14**, som er radioaktivt og blir borte i jevn fart. Så lenge sauen gresset, fikk den stadig nytt. Da den ble klippet, var det slutt. Etter 5730 år er halvparten av det radioaktive karbonet i ulla borte. Etter 5730 år til er halvparten av resten borte. Måler man hvor mye som er igjen, kan man regne ut når plantene sauen spiste, vokste.

    Kjemikeren Willard Libby la fram metoden i 1949 og fikk nobelprisen for den i 1960. Den virker på alt som har levd: ull, tre, bein, frø, trekull og hestemøkk. Den virker ikke på stein og metall, og etter omtrent 50 000 år er det for lite igjen til å måle.`,
    { f: karbon(), t: "Karbon 14 forsvinner i jevn fart. Tunikaen har omtrent 81 prosent igjen." },
    `Svaret er aldri et årstall. Det er et tidsrom. Mengden karbon 14 i lufta har svingt litt, så målingen må sammenlignes med årringer man vet alderen på. Den svære tregaffelen fra tåka ble datert til mellom 264 og 533. Det betyr ikke at den er fra midten, i 398. Det betyr at den er fra et sted mellom der, med stor sannsynlighet.

    Også laboratoriet må møtes med kildekritikk. Karbonklokka i en trestokk sier når den delen av treet *vokste*, ikke når noen brukte stokken. Innerveden i en gammel furu kan være tre hundre år eldre enn dagen da furua ble felt. Da forskerne tegnet kurven over trafikken i passet, tok de derfor ut gjenstander av furu og ask.`,
    `### Årringer: året, av og til vinteren
    Et tre legger på seg en ring hvert år. Gode somrer gir brede ringer, dårlige gir smale, og trær i samme område får det samme mønsteret. Legger man yngre og eldre tre med overlapp, får man en rekke som går tusener av år bakover. Metoden heter **dendrokronologi**.`,
    { f: ringer(), t: "Mønsteret i den ene stokken fortsetter i den neste. Slik telles årene bakover uten et eneste hull." },
    `En av stokkene i Lom stavkirke ble felt vinteren 1157–58. Det er så nøyaktig at det nesten er uhyggelig. Men årringene sier når *treet* ble felt. Kirken kan være bygd noe senere, og stokken kan ha vært brukt før.`,
    { tab: [["Metode", "Kan svare på", "Pass på"], ["**Karbon 14**", "Omtrent når noe levde", "Gir et tidsrom, og gammelt tre lurer deg"], ["**Årringer**", "Hvilket år treet ble felt", "Sier ikke når det ble brukt"], ["**Pollen i myr**", "Når skog ble til åker og beite", "Vinden blander områder"], ["**DNA**", "Slektskap, kjønn, sykdom", "Sier ikke hva folk kalte seg eller trodde på"]], t: "Naturvitenskapen svarer på andre spørsmål enn tekstene. Best er det når begge finnes." },
    `### Målingen er ny, forklaringen er gammel
    Torsdag 19. september 1991 fant et tysk par på fjelltur en død mann i isen på 3200 meters høyde, på grensen mellom Italia og Østerrike. Han fikk navnet Ötzi og viste seg å være omtrent 5300 år gammel. Forskerne hadde snart en historie klar. Om høsten hadde han flyktet opp i fjellet, lagt seg i en snøfri kløft og frosset i hjel. Så kom snøen og breen og lukket kløfta.

    Ti år senere fant noen på et røntgenbilde en pilspiss i skulderen hans. Omtrent samtidig viste pollen i magen at han døde om våren, da kløfta var full av snø. Og i 2022 la arkeologene fra Lendbreen fram enda en innvending: Ting som smelter ut på bar bakke, trenger ikke ha blitt mistet på bar bakke. De synker gjennom snøen når den smelter. På Lendbreen passet fire biter av samme ski sammen, og de lå opptil 250 meter fra hverandre.

    Funnet var det samme i alle disse årene. Det var forklaringen som ble byttet ut.`,
    { visste: "I 1878 ble det gravd ut en rik krigergrav i vikingbyen Birka i Sverige: sverd, øks, piler, to hester og et brettspill. I mer enn hundre år tok alle for gitt at det var en mann. I 2017 viste DNA fra en tann og et armbein at skjelettet var en kvinnes. Om hun selv hadde kriget, er forskerne uenige om. Men det spørsmålet stilte nesten ingen så lenge de trodde det var en mann som lå der.", navn: "Grav 581" },
    `### Hvor mange var de?
    **Demografi** er læren om befolkningen: hvor mange, hvor gamle, hvor de bodde, hvor mange som ble født og døde. Den første folketellingen som omfattet alle i Norge, kom i 1769. Før det må tallene regnes ut av noe annet: antall gårder, skattelister, graver, størrelsen på byer.`,
    { eks: "En tenkt bygd har 48 gårder i en skatteliste fra 1340. Hvor mange bodde der?", los: ["*Finn en nøkkel:* Hvor mange bodde på en gård? Fra senere tellinger vet vi at 5 til 8 er rimelig, men vi vet ikke sikkert at det var slik i 1340.", "*Regn ut begge ender:* 48 · 5 = 240 og 48 · 8 = 384.", "*Se etter dem som mangler:* Tjenestefolk på prestegården, folk uten jord og eventuelle samer i utmarka betalte kanskje ikke skatt og står ikke i lista. Tallet bør trolig opp.", "*Se etter dem som er talt dobbelt:* En gård kan være delt i to bruk med samme navn, eller to gårder kan drives av samme familie.", "*Svar:* «Mellom 250 og 400 mennesker, trolig.» Det er et bedre svar enn «312», for det siste later som om vi vet noe vi ikke vet."] },
    { f: spenn(), t: "Laveste og høyeste anslag fra ulike forskere, samlet av det amerikanske statistikkbyrået (Census Bureau). For år 1 er det høyeste mer enn dobbelt så høyt som det laveste." },
    `Gjelder det Norge før svartedauden, går anslagene fra rundt 350 000 til litt over 500 000. Forskerne har de samme gårdene å telle. De er uenige om nøkkelen.`,
    { tenk: "Forskerne tok ut gjenstander av furu og ask fra kurven, men beholdt hestemøkk, tekstiler og tynne kvister. Hvorfor er de bedre?", svar: "Hesten åt gress som vokste samme år eller året før. Ulla vokste i årene før den ble klippet. En tynn kvist er noen få år gammel. I alle disse stopper karbonklokka nær det tidspunktet da folk var i passet. En stokk av furu eller ask kan ha årringer som er langt eldre enn turen. Da ville kurven ha blitt skjøvet bakover i tid uten at noen merket det." }
  ], oppg: [
    { grad: 1, sp: "Hvilken metode ville du ha brukt? a) Når ble tømmeret i en låve hogd? b) Hvilken pest døde folk av i en massegrav? c) Når begynte folk å dyrke korn i en bygd? d) Omtrent hvor gammelt er et bål?", svar: "a) Årringer. b) DNA, helst fra tennene. c) Pollen fra en myr i nærheten. d) Karbon 14 av trekullet." },
    { grad: 2, sp: "En trebit har 25 prosent av karbon 14 igjen. Omtrent hvor gammel er den?", svar: "Halvparten er igjen etter 5730 år, og halvparten av det, altså 25 prosent, etter 5730 år til. Den er omtrent 11 460 år gammel, eller «rundt 11 500 år», for metoden gir ikke et nøyaktig årstall." },
    { grad: 3, sp: "En avis skriver: «Treskeen er fra år 640, viser karbon 14.» Finn to feil i setningen, og skriv den om.", svar: "Karbon 14 gir et tidsrom, ikke ett årstall. Og metoden viser når treet vokste, ikke når skjeen ble laget. For eksempel: «Treskeen er laget av tre som vokste en gang mellom 600 og 680, viser karbon 14. Den kan være noe yngre enn det.»" },
    { grad: 4, sp: "Regn ut et lavt og et høyt anslag for et tenkt område med 130 gårder i 1340, med 5 og 7 personer per gård. Anta så at hver tiende gård ikke kom med i lista. Hva blir spennet da, og hvilken av de to usikkerhetene betyr mest?", svar: "130 · 5 = 650 og 130 · 7 = 910. Mangler hver tiende gård, er 130 bare 90 prosent av alle, og det riktige tallet er 130 : 0,9 ≈ 144 gårder. Da blir spennet 720 til 1010, omtrent. Antall personer per gård betyr mest: Det øker svaret med 40 prosent fra lavt til høyt, mens de manglende gårdene øker det med omtrent 11 prosent. Den som vil gjøre anslaget bedre, bør altså først finne ut mer om husholdene." },
    { grad: 5, sp: "Hvorfor holdt den første fortellingen om Ötzi så lenge, også etter at det kom nye funn som ikke passet? Bruk eksemplet til å drøfte hva som skal til for at en forklaring blir byttet ut, og sammenlign med Birka-graven.", svar: "Fortellingen var god, den kom først, og den sto i bøker og i museet. Nye funn ble føyd til i stedet for å velte den: Pilspissen gjorde ham til et drapsoffer, men kløfta og høsten ble stående. Det skulle flere uavhengige innvendinger til (pollen, erfaring fra andre isfunn), og noen som kunne forklare *alle* sporene bedre. I Birka var det ikke en fortelling, men en selvfølge som sto i veien: Ingen så på kjønnet som en hypotese. Et godt svar peker på at nye metoder hjelper lite hvis ingen ser at det er noe å spørre om." }
  ] },
  /* ---------- 1C ---------- */
  { navn: "Hvem satte strekene?", ferd: ["sf12-periode"], km: "KM888 KM845", antall: [1, 1, 1, 1, 1], inn: [
    `I København på begynnelsen av 1800-tallet hadde de et problem med plassen. Oldsaker strømmet inn til den nye samlingen, og ingen visste hvordan de skulle ordnes. Christian Jürgensen Thomsen, som fikk ansvaret, la merke til at noen funn bare hadde redskaper av stein, noen hadde bronse, og noen hadde jern. Fra 1818 ordnet han skapene etter det.

    Slik fikk vi **steinalder**, **bronsealder** og **jernalder**. Tre av de mest brukte ordene i historiefaget begynte som en løsning på et lagerproblem.`,
    `### Redskaper, ikke fakta
    **Perioder** er noe historikere lager etterpå for å få oversikt og vise hva som hang sammen. Ingen sto opp en morgen i 1500 og la merke til at middelalderen var over. Ordene er redskaper, og som andre redskaper passer de til noe og ikke til alt.

    Thomsens tre aldre fungerer godt i Danmark og ganske godt i Norge. I Afrika sør for Sahara gikk mange samfunn rett fra stein til jern. I Amerika bygde mayaene byer og regnet ut solformørkelser uten jernredskaper. Der sier «steinalder» svært lite om hvordan folk levde.`,
    `### Middelalderen fikk navn av sine kritikere
    Den italienske dikteren Petrarca mente på 1300-tallet at antikkens lys hadde sluknet, og at han selv levde i et mørke. Hundre år senere syntes lærde i Italia at lyset var tilbake. Da trengte de et navn på det som lå imellom. *Media tempestas*, «den mellomste tiden», dukker opp i 1469. På slutten av 1600-tallet delte den tyske professoren Christoph Cellarius hele verdenshistorien i tre: gammel, middels og ny.

    Navnet er altså en dom. Tusen år blir til noe som måtte passeres på vei fra det gamle til oss. De som levde da, brukte aldri ordet. I den «mørke» tiden kom universitetene, brillene, vannmøllene i stort antall og de gotiske katedralene.

    Vikingtiden er enda yngre. Ordet ble først vanlig på slutten av 1800-tallet, da Norge var i union med Sverige og mange så seg om etter en tid da landet hadde vært mektig.`,
    { f: inndeling(), t: "Samme tidsrom, fire inndelinger. For Kina er bare noen av dynastiene med. Bare den øverste har noen «middelalder» mellom to andre ting." },
    `### Kriteriet bestemmer
    Bak hver inndeling ligger et **kriterium**, det man bruker for å skille. Bytter du kriterium, flytter strekene seg:

    - **Politisk makt:** Middelalderen i Norge kan slutte i 1380, da kongen ble felles med Danmark.
    - **Religion:** Den slutter i 1537, da kirken ble luthersk og kongen tok over godset.
    - **Folketall:** Det store skillet er 1349, da pesten kom.
    - **Teknologi:** 1450-årene, da boktrykket begynte i Mainz, eller 1500-tallet, da vannsagene kom til Norge.
    - **Hvordan folk flest skaffet seg mat:** Da varer den til langt ut på 1700-tallet, kanskje lenger.

    Ingen av svarene er feil. Men den som ikke sier hvilket kriterium han bruker, har heller ikke sagt noe som kan drøftes.`,
    `### Norge og Sápmi har egne streker
    Norge var aldri med i Romerriket. Derfor har vi ingen antikk, bare **eldre jernalder** og noen romerske glass i gravene. Middelalderen begynner hos oss gjerne rundt 1050, når kristendommen og kongedømmet har festet seg, og slutter med reformasjonen i 1537. I Vest-Europa regner mange fra 476 til rundt 1500.

    For Sápmi, det samiske området, passer heller ikke de norske strekene. Der er andre skiller viktigere: tiden da det samiske språket spredte seg, tiden da noen begynte med store tamreinflokker på 1500-tallet, og tiden da statene trakk grenser gjennom landet i 1751 og 1826. Bruker vi bare de norske periodene, blir samisk historie noe som skjer i margen av en annen fortelling.`,
    `### For hvem var det en gullalder?
    I 1977 stilte den amerikanske historikeren Joan Kelly spørsmålet «Hadde kvinner en renessanse?». Svaret hennes var i hovedsak nei. Mens menn i de italienske byene fikk nye muligheter, mistet mange kvinner noen av dem de hadde hatt. Du trenger ikke være enig for å bruke spørsmålet. Sett inn andre ord: Hadde slavene en antikk? Hadde småbøndene en stormaktstid?`,
    { eks: "Del inn historien til Lendbreen i perioder. Du har disse sikre dateringene: en bjørneskalle (2489–2291 f.Kr.), et reinsgevir (1880–1665 f.Kr.), en pil (1374–1118 f.Kr.), en ski (791–540 f.Kr.), en hestetruge (200-tallet e.Kr.) og et hestehode (rundt 1700).", los: ["*Velg kriterium:* hva mennesker brukte stedet til.", "*Se hva som endret seg:* Før vår tidsregning finnes piler og ski, altså jakt og ferdsel til fots. Hestetrugen er det eldste sporet av transport.", "*Foreslå:* 1. Dyrenes fjell (før ca. 1400 f.Kr., ingen sikre spor av folk). 2. Jegernes fjell (ca. 1400 f.Kr. til 200-tallet). 3. De reisendes fjell (fra 200-tallet).", "*Vis hva som varte ved:* Reinen ble jaktet også i periode 3. Og alle strekene avhenger av hva som tilfeldigvis har smeltet fram.", "*Si hva inndelingen skjuler:* Den sier ingenting om klimaet. Med det som kriterium ville strekene ha gått andre steder."] },
    { regel: "1. Si hvilket kriterium du bruker.\n2. Vis hva som endret seg ved streken.\n3. Vis hvem det gjaldt for, og hvem det ikke gjaldt for.\n4. Nevn noe som fortsatte som før. Det kalles **kontinuitet**.\n5. Prøv et annet kriterium, og se om streken flytter seg.", navn: "Slik begrunner du en inndeling" },
    { feil: "«I år 1000 levde menneskene i middelalderen, og derfor tenkte de middelaldersk.»", rett: "Årsaken er snudd på hodet. Vi har kalt tiden middelalder fordi vi synes den har noe felles. En tømmermann i Bagdad, en bonde i Lom og en astronom i Kina levde alle i år 1000. De hadde lite felles, og ingen av dem tenkte noe fordi vi har valgt et ord." },
    { snakk: "Historikere om to hundre år vil sette en strek et sted i livet ditt, eller i livet til besteforeldrene dine. Hvor tror dere den går? Velg hvert deres kriterium først, og årstallet etterpå." }
  ], oppg: [
    { grad: 1, sp: "Hvilket kriterium ligger bak navnet? a) Jernalderen b) Reformasjonstiden c) Ming-tiden d) Tiden etter boktrykket", svar: "a) Teknologi (materialet i redskapene). b) Religion. c) Politisk makt (en herskerfamilie). d) Teknologi (eller kommunikasjon)." },
    { grad: 2, sp: "Forklar med egne ord hvorfor «middelalderen» er et navn med en dom i.", svar: "Ordet betyr tiden i midten. Det ble laget av folk som mente at antikken var stor, og at deres egen tid var stor igjen. Alt imellom ble da en slags ventetid. Navnet sier mer om dem som fant det på, enn om de tusen årene det dekker." },
    { grad: 3, sp: "En lærebok i en annen by deler Norges historie slik: «Før oljen (til 1969)» og «Etter oljen (fra 1969)». Hvilket kriterium er brukt? Hva får inndelingen fram, og hva skjuler den?", svar: "Kriteriet er økonomi, nærmere bestemt hva staten og landet lever av. Den får fram at velstanden, staten og arbeidslivet endret seg mye etter 1969. Den skjuler alt som skilte tidene før: Steinalderen og 1960 havner i samme bås. Den skjuler også det som fortsatte, for eksempel fisket og stemmeretten. Som inndeling av de siste hundre årene kan den være god. Som inndeling av hele historien er den dårlig." },
    { grad: 4, sp: "Når sluttet vikingtiden i Norge? Tre forslag er 1030 (slaget på Stiklestad), 1066 (Harald Hardråde faller i England) og rundt 1050. Finn kriteriet bak hvert forslag, og velg ett. Begrunn med de fem punktene.", svar: "1030: religion, fordi Olavs død og helgenkåring regnes som et vendepunkt for kristendommen. 1066: krig, fordi det var det siste store norske angrepet på England. Rundt 1050: et rundt tall som sier at flere ting endret seg gradvis. Et godt svar velger, sier hva som endret seg, viser hvem det gjaldt for (en leilending i Ottadalen merket lite til 1066), nevner kontinuitet (gårdsdriften, språket, tingene) og prøver et annet kriterium." },
    { grad: 5, sp: "«Perioder burde avskaffes. De gjør mer skade enn nytte.» Drøft påstanden. Ta med minst ett eksempel fra et sted utenfor Europa, og kom til en konklusjon.", svar: "For påstanden: Navnene bærer på dommer, de er ofte laget ut fra Europa (eurosentrisme), og de får gradvise endringer til å se ut som brå skifter. «Middelalder» gir liten mening i Mali eller Kina. Mot: Uten inndeling blir historien en liste med årstall, og vi mister ord for ting som hang sammen. Forskere må kunne si «Song-tiden» uten å ramse opp 320 år. En holdbar konklusjon kan være at perioder må brukes som hypoteser: De skal alltid ha et uttalt kriterium, og man må kunne bytte dem ut når spørsmålet er et annet. Et sterkt svar viser at også motstanderen av perioder må dele inn på *en* måte for å kunne skrive noe." }
  ] },
  /* ---------- Test deg selv ---------- */
  { navn: "Test deg selv: Et brev om broer", ferd: [], km: "KM880 KM888 KM882", inn: [
    `Det finnes ett brev. Rundt år 1400 skrev noen i Lom ned hvem som hadde plikt til å holde veiene over fjellet i stand. Pergamentet ligger i dag i Riksarkivet. Det har ingen dato, seglet er borte, og noen ord kan ikke lenger leses. Her er to av punktene:`,
    { les: "Veiplikten i Lom", tekst: "Dette er den rette veiplikten i Lom. (…) De skal holde veien i Billingsdalen i stand nordover til midt på fjellet, holde tre broer oppe og føre døde menn derfra så langt de kan bære. Tre menn vitnet om dette: Bård Ljotsson, Tore Bårdsson og Tore Stein.\n\nFra Andru og nordover til Vik er mennene skyldige å gjøre veien farbar til midt på fjellet mot Fjordane, og å føre lik ned fra midten av fjellet når det er noen der.", av: "Udatert, rundt 1400. Trykt i Diplomatarium Norvegicum, bind V, nr. 403. Oversatt for boka" },
    `Det er en tørr liste. Nettopp derfor er den god. Ingen prøver å imponere noen, og ingen forteller en historie. La oss gå gjennom den slik en historiker ville ha gjort.`,
    `### Hva slags kilde er det?
    Brevet er normativt. Det sier hva bøndene *skulle* gjøre, ikke hva de gjorde. Kanskje ble det skrevet nettopp fordi noen hadde sluttet å holde broene ved like. Folk skriver sjelden ned plikter som alle er enige om.

    Som beretning gir det oss opplysninger: Det gikk flere veier fra Lom over fjellet mot vest rundt 1400. Noen gikk mot Fjordane, og en gikk mot Sogn. Det var broer på dem, og det var så mange reisende at noen måtte ha ansvaret.

    Som levning viser det mer. Tre navngitte menn vitnet. I et samfunn der få kunne lese, lå loven i hukommelsen til gamle menn, og brevet er øyeblikket da hukommelsen blir til skrift.`,
    `### Setningen man ikke glemmer
    Bøndene skulle føre døde ned fra fjellet. Det står der like nøkternt som broene, og det forutsetter at det hendte. Brevet forklarer hvem som skulle bære: Lom tar ansvar fra midten av fjellet og ned. Kanskje gjaldt det samme på den andre siden. Ingen skriver en slik regel for én ulykke.

    Men pass på. Brevet sier ikke hvor mange som døde, og heller ikke av hva. «Mange omkom i fjellet på 1400-tallet» er en slutning brevet ikke bærer. «Dødsfall i fjellet var vanlige nok til at det trengtes en regel» holder.`,
    `### Det som ikke står der
    Brevet nevner Vollungsbrua over elva Otta. Forskerne mener at den var et knutepunkt, og at de som skulle opp til Lendbreen, kan ha kommet over den. Selve passet er ikke nevnt, så langt teksten lar seg lese.

    Betyr det at ingen brukte passet rundt 1400? Å trekke en konklusjon av at noe *ikke* står i en kilde, kalles et **taushetsargument**. Det kan være godt, men bare når to ting er oppfylt: Den som skrev, må ha kjent til saken, og det må ha vært naturlig å nevne den. Den første er trolig i orden. Den andre er verre. Kanskje var det ingen plikt knyttet til akkurat dette passet. Kanskje sto det i linjene som er borte. Legg opplysningen til side. Den er ikke et svar, men den er verdt å huske.`,
    `### Den billigste testen
    Foreløpig stryker vi ingenting på tavla. Men vi vet hva vi trenger. Skal *pesten* være svaret, må trafikken ha falt etter 1349. Skal *klimaet* være svaret, må den ha falt da det ble kaldere. En årsak må komme før virkningen. Å sette hendelser i rekkefølge kalles **kronologi**.`,
    { regel: "Kom virkningen før årsaken, er forklaringen død, uansett hvor god den ellers er. Kom den etter, *kan* forklaringen være riktig. Du er ikke ferdig, men du får fortsette.", navn: "Den billigste testen" },
    { tab: [["Spørsmål", "Brevet fra Lom", "Skoen fra isen"], ["Hvem er med?", "Bønder med plikter, tre vitner", "En som gikk, uten navn"], ["Tid", "Rundt 1400, anslått av dem som trykte brevet", "1000-tallet, etter karbon 14"], ["Godt til", "Regler, veinett, eiendom", "Klær, håndverk, føre"], ["Taus om", "Hvem som brukte veiene", "Hvem, hvorfor og hvor hen"]], t: "Skriftlig og materiell kilde fra det samme fjellet. Den ene fyller hullene i den andre." }
  ], oppg: [
    { grad: 1, sp: "Hva heter det? a) At to kilder ikke bygger på hverandre b) En kilde som sier hvordan noe skulle være c) Tellingen av årringer d) Det man bruker som grunnlag for å skille mellom to perioder", svar: "a) De er uavhengige. b) Normativ kilde. c) Dendrokronologi. d) Kriterium." },
    { grad: 2, sp: "En gård står første gang nevnt i et brev fra 1432. En elev skriver at gården «ble ryddet i 1432». Hva er galt?", svar: "Brevet viser at gården fantes i 1432, ikke at den ble til da. Den kan være flere hundre år eldre. Første gang noe er nevnt, er ikke det samme som første gang det fantes." },
    { grad: 3, sp: "I et bål i fjellet finnes tre ting: trekull av furu, et brent hasselnøttskall og en jernkniv. Hvilken av dem ville du ha sendt til karbon 14-datering, og hvorfor?", svar: "Nøtteskallet. Det vokste i én sommer og ble trolig spist kort etter. Furukullet kan stamme fra et tre som var flere hundre år gammelt, eller fra tørr ved som hadde ligget lenge. Jern har ikke levd (bare kull inne i jernet kan av og til dateres)." },
    { grad: 4, sp: "To krøniker fra 1300-tallet skriver at «halve byen døde» samme år. Den ene munken hadde lest den andres krønike. En tredje kilde er en liste over nye graver, med dobbelt så mange som året før. Hvor sikkert er det at halve byen døde?", svar: "De to krønikene teller som én, for de er ikke uavhengige. Lista er uavhengig og støtter at mange døde. Men dobbelt så mange graver som i et vanlig år er langt fra halve byen: Dør vanligvis 3 av 100, er det dobbelte 6 av 100. Lista kan være ufullstendig hvis folk ble begravd uten å bli skrevet opp. Et forsvarlig svar er at dødeligheten var uvanlig høy, og at «halve byen» trolig betyr «forferdelig mange»." },
    { grad: 5, sp: "Ved Lendbreen har vi rundt 800 gjenstander og ingen tekst. Ved et kloster har vi 300 brev og ingen gjenstander. Hvilket av de to stedene vet vi mest om? Drøft hva slags spørsmål som er best å stille hvert sted, og hva du ville ha gitt mest for å finne på hvert av dem.", svar: "Det finnes ikke ett riktig svar, men et godt svar går via spørsmålene. Fra klosteret kan vi få navn, eiendom, krangler, datoer og hva munkene mente. Vi hører lite om tjenerne og om hvordan de bodde. Fra passet kan vi få klær, frakt, reparasjoner, dyr og omtrentlig tid, men ikke ett navn (unntatt når noen har skrevet det på en ting), ingen meninger og ingen grunner. Ved passet ville en regnskapsbok over varer ha vært mest verdt. Ved klosteret kanskje avfallshaugen, for den lyver ikke om hva de spiste." }
  ] }
  ],
  sam: ["Et spor blir en kilde når noen stiller et spørsmål til det. En kilde er god eller dårlig til noe, ikke i seg selv.", "Som **beretning** forteller en kilde om noe annet. Som **levning** viser den situasjonen den ble til i.", "Spør hvem, når, hvor nær, for hvem og hvorfor. Spør til slutt hva kilden ikke sier, og hvem som mangler.", "Karbon 14 gir et tidsrom, årringer kan gi et år. Begge daterer materialet, ikke bruken.", "Folketall fra eldre tid er anslag med et lavt og et høyt tall. Oppgi begge.", "Perioder er redskaper laget etterpå. Si alltid hvilket kriterium du bruker, og hvem inndelingen passer for."],
  samf: V.kasse ? F.svg(640, 250, V.kasse(10, 88, 130, 74, "Spor", { f: V.LYS.graa, s: 20 }) + V.pil(146, 125, 196, 125) + V.kasse(200, 88, 150, 74, ["Spørsmål"], { f: V.LYS.gul, s: 20 }) + V.pil(356, 125, 406, 125) + V.kasse(410, 88, 130, 74, "Kilde", { f: V.LYS.bla, s: 20 }) + V.pil(475, 82, 475, 52) + V.pil(475, 168, 475, 198) + V.tl(475, 32, "beretning: om noe annet", { s: 18 }) + V.tl(475, 218, "levning: om sin egen tid", { s: 18 }) + V.tl(110, 218, "Tid settes av oss etterpå", { s: 17, v: 500 }), { alt: "Et spor blir en kilde når noen stiller et spørsmål. Kilden kan brukes som beretning om noe annet eller som levning fra sin egen tid.", maks: 600 }) : ""
}
]);
}
