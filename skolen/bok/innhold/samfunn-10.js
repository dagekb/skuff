/* Samfunnsfag 10: Kapselen. Hode, tegninger, ordliste og kapittel 1. Kapittel 2 til 6 står i samfunn-10b.js til samfunn-10f.js.
   Leseren pakker en tidskapsel som lukkes i desember 2026 og åpnes i desember 2076. Mottakeren er funnet på, og det som røpes til slutt (6D), skal ikke røpes før.
   Alt annet er fakta: Store norske leksikon, SSB, FN, Verdensbanken, UCDP, SIPRI, FAS, NOAA, WMO, Medietilsynet, Lovdata, NOU-er, DSB, udir.no m.fl., slått opp 23. desember 2026.
   Rute 1–24 = 1A–1E, 2A–2E, 3A–3D, 4A–4C, 5A–5C, 6A–6D. Tegningene står i TING. */
{
const I = "#26252d", PAP = "#fbf6e9", MET = "#aeb9be", BUNN = "#24343d";
const st = (d, f = "none", w = 2.4) => `<path d="${d}" fill="${f}" stroke="${I}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
const re = (x, y, b, h, f = PAP, r = 2, w = 2.4) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${f}" stroke="${I}" stroke-width="${w}"/>`;
const ci = (x, y, r, f = PAP, w = 2.4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${I}" stroke-width="${w}"/>`;
const te = (x, y, s, t, f = I, a = "middle") => `<text x="${x}" y="${y}" font-size="${s}" font-weight="800" text-anchor="${a}" fill="${f}">${t}</text>`;
const li = (x, b, L, o = .55) => L.map(y => `<path d="M${x} ${y}h${b}" stroke="${I}" stroke-width="2" stroke-linecap="round" opacity="${o}"/>`).join("");
// Tingene, 100 x 100
const TING = {
  1: () => st("M22 40h56l8 16v26H14V56Z", MET) + re(30, 12, 40, 36, PAP) + li(36, 28, [20, 27, 34]) + re(24, 40, 52, 9, "#7d8b91") + [0, 1, 2].map(j => [0, 1, 2, 3, 4, 5, 6].map(i => ci(25 + i * 8.3 + j * 1.5, 60 + j * 8, 2.9, PAP, 1.6)).join("")).join(""),
  2: () => `<g transform="rotate(-7 50 50)">${st("M24 12h44l10 10v66H24Z", PAP) + st("M68 12v10h10", "#e3dac2")}${[28, 35, 42, 49, 60, 67, 74].map((y, i) => `<path d="M32 ${y}q4 -4 8 0t8 0t8 0${i % 3 ? "t8 0t6 0" : ""}" fill="none" stroke="#31548c" stroke-width="2.200" stroke-linecap="round"/>`).join("")}<path d="M30 54h42" stroke="#c8442f" stroke-width="2.400"/></g>`,
  3: () => st("M20 16h30v70H20Z", "#3d5a4a") + st("M50 16h30v70H50Z", PAP) + te(35, 44, 10, "PASS", PAP) + ci(35, 60, 8, "none", 2) + re(56, 22, 18, 22, "#d8cfb8") + ci(65, 30, 4.5, "#5b4335", 1.6) + st("M58 43q7 -9 14 0", "#5b4335", 1.6) + li(56, 18, [52, 59, 66, 73]) + st("M68 70l8 -5", "none", 3),
  4: () => [[-14, 12], [-6, 6], [3, 0]].map(([v, d], i) => `<g transform="rotate(${v} 50 90)">${re(24 + d, 16, 46, 64, i === 2 ? PAP : "#e9e0c8")}${i === 2 ? te(47, 32, 7.6, "DON'T RIDE") + te(47, 42, 7.6, "THE BUS") + li(30, 34, [52, 59, 66, 73]) : ""}</g>`).join(""),
  5: () => re(24, 12, 52, 76, "#e9b949") + re(24, 12, 52, 20, "#c8442f") + te(50, 27, 11, "7 DAGER", "#fff") + st("M36 48h12v26H36ZM39 48v-6h6v6", "#7fb2d6", 2) + st("M56 74V52M52 74h12M60 52a4 4 0 1 0 -8 0", "none", 2.2) + st("M60 58q6 6 0 14", "none", 2),
  6: () => Array.from({ length: 11 }, (_, i) => `<ellipse cx="50" cy="24" rx="9.500" ry="18" fill="#fdfdfb" stroke="${I}" stroke-width="2" transform="rotate(${rd(i * 360 / 11)} 50 50)"/>`).join("") + ci(50, 50, 12, "#4d9a5b") + [0, 1, 2, 3, 4].map(i => ci(rd(50 + 6 * Math.cos(i * 1.257)), rd(50 + 6 * Math.sin(i * 1.257)), 1.8, "#8fce98", .8)).join(""),
  7: () => st("M52 90Q46 66 51 44", "none", 4) + st("M50 70q-18 0 -20 -14q16 -2 20 14ZM49 78q16 -2 17 -15q-14 1 -17 15Z", "#4d8a56", 2) + st("M50 46q-20 -4 -17 -24q8 4 9 -9q8 -5 16 0q1 13 9 9q3 20 -17 24Z", "#cf3f4b") + st("M42 14q8 12 0 22M58 14q-8 12 0 22M50 46q-6 -14 0 -24q6 10 0 24", "none", 2),
  8: () => re(10, 28, 80, 46, "#d6e6f2", 6) + te(50, 50, 19, "116 111") + te(50, 66, 9, "HELE DØGNET"),
  9: () => `<ellipse cx="46" cy="52" rx="28" ry="38" fill="#d9b98a" stroke="${I}" stroke-width="3"/><ellipse cx="46" cy="52" rx="23" ry="33" fill="#ead2a8" stroke="${I}" stroke-width="1.600"/>` + [[46, 22], [46, 82], [24, 52], [68, 52]].map(([x, y]) => ci(x, y, 1.8, I, 1)).join("") + `<g transform="translate(-7 1) rotate(38 74 62)">${re(71, 36, 6, 48, "#a47b52", 3, 2)}${st("M58 26q3 12 13 14h6q10 -2 13 -14l-5 -1q-3 8 -11 9q-8 -1 -11 -9Z", "#e9dcc0", 2)}</g>`,
  10: () => re(26, 34, 48, 50, "#f3f3f0", 7) + st("M40 34V18M60 34V18", "none", 6) + `<text x="50" y="68" font-size="24" font-weight="800" text-anchor="middle" fill="${I}" letter-spacing="2">CE</text>`,
  11: () => st("M18 48h64v38H18Z", "#3f6b8c") + re(34, 46, 32, 5, I, 1, 1) + `<g transform="rotate(-6 50 30)">${st("M36 10h28v38H36Z", PAP)}${li(41, 18, [18, 25, 32])}</g>` + st("M18 51h64v35H18Z", "#4d7d9f") + re(32, 50, 36, 4, I, 1, 1),
  12: () => re(22, 14, 56, 72, PAP) + te(50, 28, 9, "SAKSLISTE") + [40, 52, 64, 76].map((y, i) => te(32, y + 3, 9, (i + 1) + ".") + li(38, i === 1 ? 22 : 32, [y])).join("") + st("M62 50l22 -22l6 6l-22 22l-8 2Z", "#e0a83a", 2),
  13: () => ci(50, 50, 38, "#e9c13f") + st("M34 34q8 -6 10 4l-1 24q-6 5 -9 -2ZM66 34q-8 -6 -10 4l1 24q6 5 9 -2Z", I, 1) + te(50, 80, 9.5, "1 METER") + st("M37 69.500h26M41 66.500l-4 3l4 3M59 66.500l4 3l-4 3", "none", 1.8),
  14: () => re(28, 8, 44, 84, "#2f3a45", 7) + re(33, 17, 34, 62, "#eef1f4", 2, 1.4) + st("M38 24h22v13H48l-5 5v-5h-5Z", "#a9cbe3", 1.6) + st("M62 46H42v13h12l4 5v-5h4Z", "#f0c9a8", 1.6) + li(38, 18, [69, 74]),
  15: () => st("M42 10h16v14q14 6 14 20v44H28V44q0 -14 14 -20Z", "#dbeaf0") + re(39, 8, 22, 10, "#7d8b91") + re(28, 52, 44, 22, PAP, 0, 1.8) + te(50, 67, 11, "2026"),
  16: () => st("M8 40h84v46H8Z", "#b98d5f") + st("M16 40l6 -14h56l6 14Z", "#6f5238") + `<g transform="rotate(-9 50 34)">${re(30, 22, 40, 17, "#2f3a45", 3, 2)}${st("M36 26l10 8l4 -6", "none", 1.4).replace(I, "#cfd6db")}</g>` + st("M8 40h84v46H8Z", "#c79c6d") + ci(50, 63, 5, "#e9b949"),
  17: () => st("M50 90V38", "none", 6) + st("M46 14v18q0 6 4 8q4 -2 4 -8V14", "none", 4) + ci(50, 60, 3, MET, 2) + st("M68 26q6 8 0 13q-6 -5 0 -13Z", "#a9cbe3", 2),
  18: () => re(20, 12, 60, 76, PAP) + te(28, 27, 10, "LØNN", I, "start") + li(28, 24, [38, 47, 56, 65]) + li(62, 10, [38, 47, 56, 65]) + st("M28 72h44", "none", 1.6) + li(28, 18, [80], 1) + re(56, 75, 17, 9, "#cfe3c9", 1, 1.4),
  19: () => `<g transform="rotate(-28 50 50)">${re(20, 36, 44, 28, "#c8553d", 5)}${re(64, 41, 18, 18, MET, 1)}${re(69, 45, 4, 4, I, 0, .5)}${re(69, 52, 4, 4, I, 0, .5)}${ci(29, 50, 4, PAP, 2)}</g>`,
  20: () => st("M18 20q16 -8 32 2q16 -10 32 -2v62q-16 -8 -32 2q-16 -10 -32 -2Z", PAP) + st("M50 22v62", "none", 2) + te(34, 62, 34, "§", "#8c2f3a") + li(56, 20, [36, 44, 52, 60, 68]),
  21: () => re(20, 12, 60, 76, PAP) + [28, 42, 56, 70].map((y, i) => re(28, y - 5, 10, 10, "#fff", 1, 1.8) + li(44, 28, [y]) + (i === 1 || i === 2 ? st(`M30 ${y}l3 4l6 -9`, "none", 2.6) : "")).join(""),
  22: () => ci(50, 50, 38, "#d9a93a") + [31, 25, 19].map(r => `<circle cx="50" cy="50" r="${r}" fill="none" stroke="#8a6414" stroke-width="1.500"/>`).join("") + ci(50, 50, 11, "#f2dc9b", 2) + ci(50, 50, 2.4, I, 1),
  23: () => re(12, 24, 76, 54, PAP) + st("M50 24v54M12 36h76", "none", 2) + te(31, 34, 9, "FOR") + te(69, 34, 9, "MOT") + li(18, 26, [45, 53, 61]) + li(56, 26, [45, 53, 61, 69]),
  24: () => `<rect x="14" y="14" width="72" height="72" rx="4" fill="none" stroke="${I}" stroke-width="2.400" stroke-dasharray="7 6"/>` + te(50, 62, 34, "?")
};
const RUTE = ["", "1A", "1B", "1C", "1D", "1E", "2A", "2B", "2C", "2D", "2E", "3A", "3B", "3C", "3D", "4A", "4B", "4C", "5A", "5B", "5C", "6A", "6B", "6C", "6D"];
const TNAVN = ["", "fjernskriveren", "lappen", "passboka", "flygebladene", "brosjyren", "blomsten", "rosen", "telefonnummeret", "trommen", "laderen", "stemmeseddelen", "sakslista", "klistremerket", "kommentaren", "flasken med luft", "telefonen i skuffa", "nåla", "lønnsslippen", "minnepinnen", "paragrafen", "spørreskjemaet", "gullplata", "kortet med to spalter", "den tomme ruta"];
const FELT = ["#e6ddc8", "#dfe5e0", "#e9dcd2", "#dde3ea"];
// En rute på hylla: tegning og nummer. s er bredden
const rute = (nr, x, y, s, { merk = true, dus = false } = {}) => `<g transform="translate(${rd(x)} ${rd(y)}) scale(${rd(s / 100 * 1000) / 1000})"${dus ? ` opacity=".35"` : ""}><rect x="0" y="0" width="100" height="${merk ? 118 : 100}" fill="${FELT[(nr * 3 + (nr > 12)) % 4]}"/>${TING[nr]()}${merk ? te(50, 113, 15, RUTE[nr]) : ""}</g>`;
const tl = (x, y, t, { s = 18, a = "middle", f = "ink", v = 600, l = 1.25 } = {}) => { const r = [].concat(t); return r.map((q, i) => F.tx(x, y + s * .35 + (i - (r.length - 1) / 2) * s * l, q, { s, a, f, v })).join(""); };
const kasse = (x, y, b, h, t, { f = "var(--kort)", k = "var(--ink)", s = 18, v = 700, r = 8 } = {}) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${f}" stroke="${k}" stroke-width="2.4"/>` + tl(x + b / 2, y + h / 2, t, { s, v });
const pil = (x1, y1, x2, y2, { k = "var(--ink)", b = 3 } = {}) => { const v = Math.atan2(y2 - y1, x2 - x1), p = (d, o) => `${rd(x2 - d * Math.cos(v) + o * Math.sin(v))} ${rd(y2 - d * Math.sin(v) - o * Math.cos(v))}`; return `<path d="M${x1} ${y1}L${p(9, 0)}" stroke="${k}" stroke-width="${b}"/><path d="M${x2} ${y2}L${p(14, 7)}L${p(14, -7)}Z" fill="${k}"/>`; };
const LYS = { rod: "#f8d9d0", bla: "#d6e4f5", gronn: "#d5ead8", gul: "#fbecbf", lilla: "#e4dcf5", graa: "#e8e6ee", oransje: "#fde3c2" };
const SERIF = "Kildeserif,Georgia,'Times New Roman',serif";
const K = {
  I, PAP, LYS, TING, RUTE, TNAVN, st, re, ci, te, li, tl, kasse, pil, rute,
  // Tingene i et kapittel på én rad
  rad: nr => { const n = nr.length, s = Math.min(120, (640 - 8 * (n - 1)) / n), B = n * s + 8 * (n - 1), h = s * 1.18; return F.svg(640, h + 28, `<rect width="640" height="${rd(h + 28)}" rx="8" fill="${BUNN}"/>` + nr.map((q, i) => rute(q, (640 - B * .955) / 2 + i * (s + 8) * .955, 14, s * .955)).join(""), { alt: "Tingene i dette kapitlet: " + nr.map(q => RUTE[q] + " " + TNAVN[q]).join(", ") + ".", maks: 700 }); },
  // Én ting, stor, som i en utstilling
  ting: nr => F.svg(230, 230, `<rect width="230" height="230" rx="6" fill="${BUNN}"/><rect x="12" y="12" width="206" height="206" fill="${FELT[(nr * 3 + (nr > 12)) % 4]}"/><g transform="translate(20 20) scale(1.9)">${TING[nr]()}</g>`, { alt: `Tegning av ${TNAVN[nr]}.`, maks: 230 }),
  // Hele brettet, 6 x 4. dus: rutene som ikke er valgt
  brett: ({ dus = [], alt = "", maks = 700 } = {}) => F.svg(640, 512, `<rect width="640" height="512" rx="10" fill="${BUNN}"/>` + Array.from({ length: 24 }, (_, i) => rute(i + 1, 14 + (i % 6) * 103, 14 + Math.floor(i / 6) * 123, 97, { dus: dus.includes(i + 1) })).join(""), { alt: alt || "Brettet med 24 ruter: " + TNAVN.slice(1).map((n, i) => RUTE[i + 1] + " " + n).join(", ") + ".", maks }),
  // Brev fra Mottakeren: linjer med skrift, høyst 44 tegn på hver
  brev: (L, { aar = "2076" } = {}) => { const h = 74 + L.length * 38; return F.svg(640, h, `<path d="M4 4H612L636 28V${h - 4}H4Z" fill="#fdfaf0" stroke="${I}" stroke-width="2"/><path d="M612 4V28H636" fill="#e6dfca" stroke="${I}" stroke-width="2"/><text x="600" y="${h - 20}" font-size="20" font-weight="700" text-anchor="end" fill="#8a7f68">Mottakeren, ${aar}</text>` + L.map((q, i) => `<text x="34" y="${54 + i * 38}" font-size="27" fill="#233a5e" style="font-family:${SERIF};font-style:italic">${q}</text>`).join(""), { alt: `Brev fra Mottakeren i ${aar}: ` + L.join(" "), maks: 600 }); },
  // Vannrett linje med merker på datoer: [["9. nov.", ["linje", "linje"]], …], tekst annenhver over og under
  linje: (L, { alt = "", maks = 640, farge = "bla" } = {}) => { const n = L.length, X = i => 64 + i * (512 / (n - 1)); return F.svg(640, 214, F.linje(14, 107, 626, 107, { b: 4, f: "graa" }) + L.map(([d, t], i) => { const o = i % 2 === 0, x = X(i), r = [].concat(t), a = i === 0 ? "start" : i === n - 1 ? "end" : "middle", ax = i === 0 ? 14 : i === n - 1 ? 626 : x; return `<circle cx="${x}" cy="107" r="9" fill="${FARGE[farge]}" stroke="var(--ink)" stroke-width="2.400"/>` + (o ? r.map((q, j) => F.tx(ax, 62 - (r.length - 1 - j) * 22, q, { s: 18, v: 500, a })).join("") + F.tx(ax, 86, d, { s: 19, a }) : F.tx(ax, 140, d, { s: 19, a }) + r.map((q, j) => F.tx(ax, 164 + j * 22, q, { s: 18, v: 500, a })).join("")); }).join(""), { alt: alt || L.map(([d, t]) => d + ": " + [].concat(t).join(" ")).join(". ") + ".", maks }); },
  // Liggende søyler med lange navn: [[navn, verdi, farge], …]
  liggende: (rader, { enhet = "", alt = "", nb = 250, des, maks = 620, tak } = {}) => { const m = tak || Math.max(...rader.map(r => r[1])); return F.svg(640, rader.length * 40 + 8, rader.map(([n, v, f], i) => { const y = 6 + i * 40, w = Math.max(2, v / m * (540 - nb)); return F.tx(nb - 12, y + 23, n, { s: 18, a: "end", v: 500 }) + `<rect x="${nb}" y="${y}" width="${rd(w)}" height="32" fill="${FARGE[f] || f || FARGE.bla}" stroke="var(--ink)" stroke-width="1.8"/>` + F.tx(nb + w + 8, y + 23, (des ? v.toFixed(des).replace(".", ",") : tall(v)) + enhet, { s: 18, a: "start" }); }).join(""), { alt: alt || rader.map(r => r[0] + ": " + String(r[1]).replace(".", ",") + enhet).join(", ") + ".", maks }); },
  // En gang i ring med fire ledd
  ring: (t, alt) => F.svg(640, 268, kasse(20, 10, 230, 78, t[0], { f: LYS.bla }) + kasse(390, 10, 230, 78, t[1], { f: LYS.gul }) + kasse(390, 180, 230, 78, t[2], { f: LYS.bla }) + kasse(20, 180, 230, 78, t[3], { f: LYS.gul }) + pil(254, 49, 386, 49) + pil(505, 92, 505, 176) + pil(386, 219, 254, 219) + pil(135, 176, 135, 92) + tl(320, 134, ["og så", "på nytt"], { v: 700 }), { alt, maks: 560 }),
  sjekkliste: (tittel, L) => F.svg(640, 52 + L.length * 40, F.tx(14, 28, tittel, { s: 22, a: "start" }) + L.map((t, i) => `<rect x="14" y="${50 + i * 40}" width="26" height="26" rx="4" fill="#fff" stroke="var(--ink)" stroke-width="2.4"/>` + F.tx(54, 70 + i * 40, t, { s: 19, a: "start", v: 500 })).join(""), { alt: tittel + ": " + L.join(". ") + ".", maks: 620 }),
  // Forsiden: den åpne boksen med alle rutene
  boks: () => F.svg(760, 560, `<rect width="760" height="560" fill="#33505c"/><path d="M0 470H760V560H0Z" fill="#2a434e"/><rect x="66" y="26" width="628" height="520" rx="16" fill="#101a1f" opacity=".35"/><rect x="58" y="16" width="644" height="524" rx="16" fill="#8f9ca2" stroke="${I}" stroke-width="3"/><rect x="72" y="30" width="616" height="496" rx="8" fill="${BUNN}" stroke="${I}" stroke-width="3"/>` + [[66, 24], [694, 24], [66, 532], [694, 532]].map(([x, y]) => ci(x, y, 4, "#d9dfe2", 1.6)).join("") + Array.from({ length: 24 }, (_, i) => rute(i + 1, 82 + (i % 6) * 100.5, 41 + Math.floor(i / 6) * 120.5, 94, { merk: false }).replace(/<rect x="0" y="0" width="100" height="100" fill="(#\w+)"\/>/, '<rect width="100" height="118" fill="$1"/><g transform="translate(0 9)">') + "</g>").join(""), { alt: "En åpen metallboks sett ovenfra. Den er delt i 24 ruter med hver sin ting: blant annet en fjernskriver, en heklet hvit blomst, en rose, en tromme, en stemmeseddel, en flaske med luft og en gullplate. Den siste ruta er tom." })
};
// ---------- Figurer til kapittel 1 ----------
const NATO55 = "NO DK IS GB FR IT BE NL LU PT GR TR".split(" "), WARSZ = "PL CZ SK HU RO BG AL RU EE LV LT BY UA MD".split(" ");
const jernteppe = () => F.kart("europa", { d: -1, farg: { ...Object.fromEntries(NATO55.map(k => [k, "bla"])), ...Object.fromEntries(WARSZ.map(k => [k, "rod"])), DE: "graa" }, linje: [{ p: [[53.95, 10.95], [53.2, 11], [52.9, 11.6], [52.4, 11], [51.6, 10.6], [50.9, 10], [50.35, 11.3], [50.3, 12.1], [49.3, 12.8], [48.7, 13.9], [48.9, 15.5], [48.7, 16.9], [47.9, 17.1], [46.9, 16.2]], farge: "ink", pil: false }], tekst: [["NATO", 47, 2.5, "ink"], ["Warszawapakten", 53.7, 29, "ink"], ["Tyskland", 51.9, 8.6, "ink"]], utsnitt: [36, -11, 70, 44], alt: "Kart over Europa i 1955 med dagens grenser. NATO-landene i vest er blå, og landene i Warszawapakten i øst er røde. En svart strek, jernteppet, går gjennom Tyskland og sørover langs grensen til Østerrike.", maks: 620 });
const FRI = { for: "ET LR EG ZA LY SD MA TN GH GN".split(" "), aar: "CM TG ML SN MG CD SO BJ NE BF CI TD CF CG GA NG MR".split(" "), etter: "SL TZ RW BI DZ UG KE MW ZM GM BW LS MU GQ SZ GW MZ CV KM ST AO DJ SC ZW NA ER SS".split(" ") };
const afrikafri = () => { const f = {}; FRI.for.forEach(k => f[k] = "gul"); FRI.aar.forEach(k => f[k] = "rod"); FRI.etter.filter(k => !"MU CV SC ST".split(" ").includes(k)).forEach(k => f[k] = "bla"); return F.kart("afrika", { d: -1, farg: f, tekst: [["Algerie", 28.5, 2.5, "ink", 13], ["Nigeria", 9.3, 8, "ink", 13], ["DR Kongo", -3, 23, "ink", 13], ["Sør-Afrika", -30.5, 23.5, "ink", 13], ["Egypt", 26.5, 29.5, "ink", 13]], alt: "Kart over Afrika. Ti land er gule, blant annet Egypt, Etiopia, Ghana og Sør-Afrika. Sytten land er røde, blant annet Nigeria, DR Kongo og Somalia. Resten er blå, blant annet Algerie, Kenya og Angola.", maks: 460 }); };
const KONFLIKT = [[1946, 17], [1951, 14], [1956, 17], [1961, 21], [1966, 28], [1971, 29], [1976, 32], [1981, 42], [1986, 44], [1991, 53], [1996, 41], [2001, 38], [2006, 33], [2011, 37], [2016, 54], [2021, 54], [2025, 65]];

const ORDLISTA = {
  "aktør": "person, gruppe eller stat som gjør noe og kunne ha valgt annerledes",
  "algoritme": "oppskrift en datamaskin følger, for eksempel når den velger hva du får se",
  "apartheid": "systemet i Sør-Afrika fram til 1990-årene der folk ble skilt etter hudfarge, og de hvite hadde makten",
  "avkolonisering": "at kolonier blir selvstendige stater",
  "avskrekking": "å hindre et angrep ved å vise at svaret vil bli ødeleggende",
  "barnedødelighet": "hvor mange av 1000 barn som dør før de fyller fem år",
  "benektelse": "å nekte for at en forbrytelse har skjedd, eller å si at den var mindre enn den var",
  "boikott": "å la være å kjøpe eller bruke noe for å presse fram en endring",
  "bruttolønn": "lønn før skatt er trukket fra",
  "bærekraftig utvikling": "å dekke behovene i dag uten å ødelegge for dem som kommer etter",
  "CO₂-avgift": "ekstra kostnad for den som slipper ut CO₂",
  "dagsorden": "det som blir tatt opp og snakket om. Den som setter dagsorden, bestemmer hva som blir en sak",
  "deepfake": "bilde, video eller lyd laget med KI der noen ser ut til å gjøre noe de ikke har gjort",
  "demografi": "læren om befolkningen: hvor mange, hvor gamle og hvor de bor",
  "desinformasjon": "falsk informasjon som spres med vilje for å villede",
  "effektiv rente": "prisen på et lån når også gebyrene er regnet med",
  "ekstremisme": "å godta vold for å nå politiske eller religiøse mål",
  "EØS": "avtalen som gir Norge, Island og Liechtenstein adgang til EUs marked og EUs regler for det",
  "Europarådet": "samarbeid mellom 46 land om menneskerettigheter og folkestyre. Ikke det samme som EU",
  "fagforening": "organisasjon der ansatte går sammen om lønn og arbeidsforhold",
  "feriepenger": "penger du tjener opp når du jobber, og får utbetalt året etter",
  "folkemord": "handlinger gjort for å ødelegge en folkegruppe, helt eller delvis",
  "forbrytelse mot menneskeheten": "drap, tortur eller annen grov urett som del av et stort eller planlagt angrep på sivile",
  "frikort": "skattekort for den som tjener lite og ikke skal betale skatt",
  "fullmaktslov": "lov som lar regjeringen lage regler Stortinget ellers måtte ha vedtatt",
  "GDPR": "personvernreglene fra EU, som også gjelder i Norge",
  "grønnvasking": "å få noe til å virke mer miljøvennlig enn det er",
  "gyldighet": "om en undersøkelse måler det den skal måle",
  "HDI": "FNs indeks for levealder, utdanning og inntekt i et land, fra 0 til 1",
  "identitet": "svaret på hvem du er, slik du og andre ser det",
  "ideologi": "samling av ideer om hvordan samfunnet bør være",
  "inflasjon": "at prisene stiger, slik at pengene blir mindre verdt",
  "kildehull": "at noe viktig mangler i kildene",
  "klimakvote": "tillatelse til å slippe ut ett tonn CO₂, som bedrifter kan kjøpe og selge",
  "klimatilpasning": "å gjøre samfunnet klart for endringene i klimaet",
  "koalisjon": "at flere partier samarbeider om å styre",
  "konsultere": "å snakke med dem en sak gjelder, og prøve å bli enige, før noe blir bestemt",
  "krigsforbrytelse": "alvorlig brudd på reglene som gjelder i krig, for eksempel å angripe sivile med vilje",
  "kvalitativ metode": "metode som går i dybden på få, for eksempel et intervju",
  "kvantitativ metode": "metode som gir tall om mange, for eksempel et spørreskjema",
  "kjøpekraft": "hvor mye du kan kjøpe for lønnen din",
  "levekår": "hvordan folk har det: helse, utdanning, inntekt, bolig og trygghet",
  "levestandard": "det vi har av penger og ting",
  "livskvalitet": "hvordan vi har det og opplever livet",
  "lobbyvirksomhet": "å prøve å påvirke politikere direkte i en sak",
  "makt": "å få noe til å skje som ellers ikke ville ha skjedd, eller å hindre det",
  "mandat": "plass på Stortinget eller i en annen folkevalgt forsamling",
  "median": "tallet i midten når alle står i rekkefølge",
  "mindretallsregjering": "regjering som ikke har flertall bak seg og må finne støtte fra sak til sak",
  "målkonflikt": "at to gode mål går ut over hverandre",
  "nettolønn": "lønnen du får utbetalt etter skatt",
  "norm": "uskrevet regel for hvordan vi oppfører oss",
  "opphavsrett": "retten den som har laget noe, har til å bestemme over bruken av det",
  "pandemi": "sykdom som sprer seg over store deler av verden",
  "profilering": "å sette sammen digitale spor for å gjette hvem du er og hva du vil gjøre",
  "prosentpoeng": "forskjellen mellom to prosenttall. Fra 20 til 25 prosent er 5 prosentpoeng",
  "pålitelighet": "om en undersøkelse ville ha gitt samme svar hvis den ble gjort igjen",
  "radikalisering": "at noen steg for steg kommer til å godta vold for å nå et mål",
  "samtykke": "et ja som er gitt fritt, og som kan trekkes tilbake",
  "segregering": "å skille folk fra hverandre, for eksempel etter hudfarge",
  "sikkerhetsdilemmaet": "at det en stat gjør for å bli tryggere, gjør naboen utrygg, slik at begge ruster opp",
  "Sikkerhetsrådet": "rådet i FN med ansvar for fred. Fem land har vetorett",
  "sirkulær økonomi": "å holde ting og materialer i bruk så lenge som mulig",
  "sperregrense": "hvor stor del av stemmene et parti må ha for å få utjevningsmandater. I Norge er den 4 prosent",
  "stedfortrederkrig": "krig der stormakter støtter hver sin side i stedet for å kjempe mot hverandre selv",
  "stråmann": "å gjøre meningen til den andre dummere enn den er, så den blir lett å angripe",
  "struktur": "rammene folk handler innenfor, som økonomi, lover og geografi",
  "styringsrente": "renten Norges Bank setter for å påvirke priser og lån",
  "supermakt": "stat med så stor makt at den påvirker hele verden",
  "suverenitet": "en stats rett til å bestemme over seg selv",
  "taushetsplikt": "plikt til ikke å fortelle videre det man får vite i jobben",
  "terror": "vold mot mange for å skremme en befolkning eller presse en regjering",
  "tilbakekobling": "at en endring fører til noe som gjør den sterkere eller svakere",
  "tillit": "å stole på at andre gjør det de har sagt",
  "urbanisering": "at en større del av folket bor i byer",
  "urfolk": "folk som bodde i et område før dagens stat ble til, og som har egen kultur og egne rettigheter",
  "utjevningsmandat": "mandat som gjør fordelingen på Stortinget likere stemmene i hele landet",
  "utslippskutt": "å slippe ut mindre klimagasser",
  "ytringsfrihet": "retten til å si det man mener uten å bli straffet for det"
};
bok("samfunn-10", {
  navn: "Samfunnsfag 10",
  under: "Kapselen",
  fag: ["samfunn"], trinn: 10, sett: ["samfunn-10"], tegn: [],
  om: "En metallboks skal lukkes i desember 2026 og åpnes i desember 2076. Den har plass til ti ting, og det er du som pakker. Den som åpner, er femten år og har aldri møtt 2026.\n\nBoka legger fram tjuetre ting fra virkeligheten: en telefon som ikke fantes, en lapp som åpnet en mur, en heklet blomst, en flaske med luft. Bak hver ting ligger en stor sak. Slik går boka gjennom den kalde krigen, avkoloniseringen, dagens kriger, terror og folkemord, urfolk, internasjonale avtaler, valg og makt, pandemien, klima, levekår, arbeid, teknologi og grenser. Til slutt øver du på å undersøke, vurdere kilder, drøfte og snakke om et tema på muntlig eksamen.\n\nBoka har oppgaver på fem nivåer, mønstersvar, fasit og ordliste. Tallene er de nyeste som fantes i desember 2026.",
  forside: () => K.boks(),
  ord: ORDLISTA, K
}, () => [

/* ==================== 1 VERDEN ETTER 1945 ==================== */
{
  navn: "Verden etter 1945",
  f: K.rad([1, 2, 3, 4, 5]),
  laer: ["Forklare hvorfor den kalde krigen begynte, hvorfor den aldri ble en storkrig, og hvorfor den tok slutt", "Bruke spørsmålet «hva om» til å vurdere om en konflikt kunne ha vært unngått", "Forklare hvordan kolonier ble selvstendige, og hva de nye landene arvet", "Sammenligne måter å kjempe for rettigheter på", "Gjøre rede for kriger og konflikter etter 1990 og si hva som er sikkert, og hva som ikke er det"],
  inn: [
    `Boksen er av metall. Den er på størrelse med to skoesker, og den er tom. I desember 2026 blir den lukket. I desember 2076 blir den åpnet.

    Det er du som pakker.

    Det høres ut som en hyggelig jobb, og det er det i omtrent ti minutter. Så legger du telefonen din i boksen og kommer på at ingen kan lade den i 2076. Du legger i et bilde av bestevennen din og lurer på om du burde ha spurt. Du legger i dagens avis og ser at det som betyr mest i livet ditt, ikke står i den. Da er du i gang med samfunnsfag.`,
    `### Reglene
    - Det er plass til **ti ting**. Boka legger fram tjuetre, én i hvert delkapittel. Den siste ruta er tom, og den er din.
    - Om hver ting må du kunne svare på to spørsmål: *Hva forteller den? Hva skjuler den?*
    - Den som åpner, er femten år i 2076 og har aldri møtt 2026. Boka kaller personen **Mottakeren**. Foran hvert kapittel stiller Mottakeren ett spørsmål. Det er ikke alltid høflig.`,
    { f: K.brev(["Jeg er femten år. Jeg har fått en nøkkel", "og en adresse, og på lokket står det 2026.", "Jeg kjenner én som gikk i tiende da.", "Jeg har spurt hvordan det var. Svaret var:", "«Det var komplisert.»", "Det er derfor jeg spør dere."]) },
    { visste: "Mottakeren er funnet på. Tingene, hendelsene, tallene og sitatene er ekte. Noen eksempler og kilder er laget for øving, og da får du vite det. Flere av krigene og sakene i boka pågikk da den ble skrevet. Der står datoen, for du leser dette senere.", navn: "Hva er sant?" },
    `### Andre har prøvd før
    I 1938 senket et amerikansk elektrisitetsselskap en kapsel femten meter ned i jorda i New York. Den skal åpnes i år 6939. Inni ligger blant annet en fyllepenn, bokstavklosser, 75 prøver av stoffer, metaller og plast, og mikrofilm med over ti millioner ord. For at noen skal huske at den finnes, sendte selskapet en bok om den til tusenvis av biblioteker, museer og klostre. Albert Einstein la ved en hilsen. Han håpet at ettertiden ville lese den «med en følelse av stolt og berettiget overlegenhet».

    Kapselen ble senket 23. september 1938. Under ett år senere begynte andre verdenskrig. Den som en gang åpner kapselen og bare har den, får ikke vite det.

    Det er det første du skal vite om tidskapsler: De er fulle av det folk la merke til.`,
    { gjor: "Finn en som var omtrent femten i 1976. Vedkommende er rundt 65 år nå. Still tre spørsmål om hvordan det var, og skriv ned svarene med datoen. Du får bruk for dem i kapittel 6. Når noen svarer «det var komplisert», er spørsmålet for stort. Spør heller hva de hadde på brødskiva, hva de var redde for, og hva de kranglet med foreldrene om.\n\nRegn også ut hvor gammel du selv er når boksen blir åpnet.", navn: "Begynn her" },
    { regel: "Boka bygger videre på *Samfunnsfag 8* og *Samfunnsfag 9*. Der står verdenskrigene, holocaust, fornorskingen, folkestyret og velferdsstaten forklart fra bunnen av. Fagord er **uthevet** første gang, og de viktigste står i ordlista bakerst. På nivåene Sterk og Ekspert finnes det ofte flere gode svar. Fasiten sier hva et godt svar har med.", navn: "Når du arbeider med boka" },
    { f: K.brev(["Dere var ferdige med den verste krigen", "noen hadde sett.", "Hva var det første dere gjorde?"]), t: "Mottakerens spørsmål til kapittel 1." }
  ],
  del: [
  /* ---------- 1A ---------- */
  { navn: "Telefonen som ikke fantes", ferd: ["sf10-kald"], km: "KM14699 KM14702", antall: [1, 1, 1, 0, 0], inn: [
    { f: K.ting(1), t: "Ting 1: en fjernskriver.", side: true },
    `På film står den på et skrivebord i Det hvite hus: en knallrød telefon uten tall. Presidenten løfter røret, og i Moskva svarer noen.

    Den telefonen har aldri stått der. Den direkte linjen mellom USA og Sovjetunionen ble åpnet 30. august 1963, og den var en **fjernskriver**: en skrivemaskin som sender tekst gjennom en kabel. Signalet gikk om London, København, Stockholm og Helsinki. Kodemaskinen som gjorde meldingene uleselige for andre, var laget i Oslo.

    Skrift ble valgt med vilje. I en samtale kan du misforstå tonen, og tolken kan velge feil ord. Skrift må leses, og den gir deg tid til å tenke før du svarer. Det var tid de hadde vært i ferd med å slippe opp for.`,
    `### To vinnere som ikke stolte på hverandre
    USA og Sovjetunionen vant andre verdenskrig sammen. To år senere var de motstandere. Det finnes tre slags grunner:

    - **Ideologi.** USA var et demokrati med flere partier og privat eiendom. Sovjetunionen hadde ett lovlig parti, og staten eide fabrikkene og det meste av jorda. Begge mente at resten av verden burde bli som dem.
    - **Sikkerhet.** Tyskland hadde angrepet russisk og sovjetisk jord to ganger på under tretti år. Sovjetunionen ville ha vennligsinnede land langs grensen og sørget for at kommunistene tok makten i Øst-Europa. I vest så det ut som starten på noe større.
    - **Tomrom.** Tyskland var knust, og Storbritannia og Frankrike var utmattet. Bare to stater var sterke nok til å bestemme utenfor sitt eget land. De ble kalt **supermakter**.

    I 1947 lovet USAs president Harry Truman støtte til land som sto imot kommunistene. I 1949 gikk tolv land sammen i forsvarsalliansen NATO, og i 1955 svarte Sovjetunionen med Warszawapakten. Grensen mellom blokkene fikk navnet jernteppet.`,
    { f: jernteppe(), t: "Europa i 1955, tegnet med dagens grenser. Blått er NATO, rødt er Warszawapakten. Tyskland var delt i to stater, og streken viser jernteppet. Lyse land sto utenfor begge." },
    `### Trygg for meg, farlig for deg
    Begge sa at våpnene var til forsvar, og begge kan ha ment det. Likevel ble våpnene stadig flere. Forklaringen kalles **sikkerhetsdilemmaet**: Når ett land ruster opp for å bli trygt, blir naboen utrygg og gjør det samme. Så er begge mindre trygge enn da de begynte.`,
    { f: K.ring([["USA får flere", "raketter"], ["Sovjetunionen", "blir redd"], ["Sovjetunionen får", "flere raketter"], ["USA blir", "redd"]], "En ring med fire ledd: USA får flere raketter, Sovjetunionen blir redd, Sovjetunionen får flere raketter, USA blir redd, og så på nytt."), t: "Ingen av leddene krever at noen vil ha krig. Det er det som er problemet." },
    `Sovjetunionen fikk atombomben i 1949, fire år etter USA. Fra da av bygde freden på **avskrekking**: Ingen angriper hvis svaret er at de selv blir utslettet. På det meste, i 1986, fantes det rundt 70 000 atomvåpen i verden.

    Avskrekking virket, for det ble aldri krig mellom de to. Men den krever at ingen gjør en feil. Det var der det holdt på å gå galt.

    ### Tretten dager i oktober
    I oktober 1962 oppdaget amerikanske fly at Sovjetunionen bygde baser for atomraketter på Cuba, femten mil fra kysten av Florida. President John F. Kennedy sperret øya med krigsskip og krevde rakettene bort. I tretten dager visste ingen hvordan det ville ende. En melding på 3000 ord fra Moskva brukte nesten tolv timer på å bli mottatt og tydet i Washington.

    28. oktober ga Sovjetunionens leder Nikita Khrusjtsjov seg. Rakettene skulle hjem, og USA lovet å ikke angripe Cuba. Én ting ble holdt hemmelig: USA skulle fjerne sine egne raketter fra Tyrkia. Khrusjtsjov så ut som en taper. I virkeligheten hadde begge gitt noe.

    Ti måneder senere var fjernskriveren på plass.`,
    { eks: "Kunne Cubakrisen ha endt med atomkrig? Endre én forutsetning om gangen og vurder.", los: ["*Hva om én mann hadde sagt ja?* 27. oktober lå en sovjetisk ubåt med en atomtorpedo under amerikanske skip som slapp varselladninger. Tre offiserer måtte være enige for å skyte. Vasilij Arkhipov sa nei. Hadde han sagt ja, ville det første atomvåpenet ha vært brukt.", "*Hva om avtalen ikke hadde vært hemmelig?* Kennedy fryktet å se svak ut. Uten den hemmelige delen kunne forhandlingene ha stoppet.", "*Hva taler mot?* Begge ledere prøvde å finne en vei ut. Det er ikke sikkert at ett skudd hadde ført til full krig. Arkhipov selv tonet ned dramatikken da han fortalte om det i 1997.", "*Konklusjon:* Ledernes vilje til å gi noe hindret krigen, men den var ikke nok alene. Det trengtes også at noen langt nede i rekkene sa nei, og litt flaks."] },
    { regel: "Et spørsmål som begynner med *hva om*, er en undersøkelse, ikke en lek. Endre bare **én** ting. Den må ha vært mulig den gangen. Si hva som da sannsynligvis hadde skjedd, og ta med noe som taler imot deg. Slik finner du ut hvilke årsaker som virkelig betydde noe.", navn: "Slik bruker du «hva om»" },
    `### Kald for hvem?
    Krigen var kald mellom de to supermaktene. I Korea, Vietnam, Angola og Afghanistan var den ikke kald i det hele tatt. Der støttet de hver sin side med våpen, penger eller soldater. En slik krig kalles en **stedfortrederkrig**, og millioner av mennesker døde i dem.

    Norge hadde grense mot Sovjetunionen og var med i NATO fra starten i 1949. Regjeringen lovet samtidig at ingen fremmede styrker skulle ha baser her i fredstid. Slik ville Norge både avskrekke og berolige naboen. Balansen var ikke alltid like god. 1. mai 1960 skjøt Sovjetunionen ned et amerikansk spionfly. Det var på vei til Bodø.

    ### Teknologien som ble til overs
    Kappløpet skapte mer enn våpen. Rakettene som kunne frakte en bombe, kunne også frakte en satellitt, og fra 1957 gjorde de det. Forløperen til internett ble betalt av USAs forsvarsdepartement. Det samme ble GPS. Når telefonen din finner veien til kampen på lørdag, bruker den et system som ble bygd for militæret.

    ### Og nå?
    Den kalde krigen tok slutt i 1991. Våpnene ble færre, men de ble ikke borte. I januar 2026 fantes det 12 187 atomvåpen, og Russland og USA hadde over 80 prosent av dem som kan brukes. 5. februar 2026 gikk den siste avtalen som begrenset de to landene, ut. Ifølge FNs generalsekretær er det første gang på over et halvt århundre at det ikke finnes noen bindende grense.`,
    { tenk: "I 1983 meldte et sovjetisk varslingssystem at fem amerikanske raketter var på vei. Vakthavende offiser, Stanislav Petrov, meldte falsk alarm. Han hadde rett: Systemet hadde tatt feil av sollys på skyene. Hva kan en maskin ikke vite, som han visste?", svar: "Han visste at et angrep med bare fem raketter ga liten mening. Den som angriper først, ville ha sendt hundrevis. Systemet målte bare lys, mens han vurderte om meldingen var rimelig. Historien brukes i dag i diskusjonen om hvor mye maskiner skal få bestemme i krig." }
  ], oppg: [
    { grad: 1, sp: "Skriv USA, Sovjetunionen eller begge: a) hadde ett lovlig parti b) hadde atomvåpen i 1950 c) var med i NATO d) ga noe i avtalen om Cuba", svar: "a) Sovjetunionen. b) Begge. c) USA. d) Begge." },
    { grad: 2, sp: "Forklar sikkerhetsdilemmaet med et eksempel som *ikke* handler om stater. Det kan være fra en skolegård, en vei eller et marked.", svar: "For eksempel: Noen kjøper stor bil fordi små biler er utrygge i en kollisjon. Da blir de små bilene enda mer utrygge, og flere kjøper stor. Alle har brukt mer penger, og veien er ikke tryggere." },
    { grad: 3, sp: "Et skilt på et museum sier: «Den røde telefonen reddet verden under Cubakrisen i 1962.» Finn to feil, og skriv et bedre skilt på høyst tretti ord.", svar: "Linjen kom i 1963, altså etter krisen, og den var en fjernskriver, ikke en telefon. For eksempel: «Fjernskriver, 1963. Under Cubakrisen tok det nesten tolv timer å få fram en melding. Året etter fikk Washington og Moskva en direkte linje for skrift.»" },
    { grad: 4, sp: "Hvorfor holdt USA den ene delen av avtalen om Cuba hemmelig? Drøft om det var riktig av en folkevalgt president å gjøre det.", svar: "Kennedy ville ikke se ut som om han ga etter for press, og han ville ikke uroe Tyrkia og NATO. For: Hemmeligheten gjorde avtalen mulig og kan ha hindret krig. Mot: Velgerne fikk et galt bilde og lærte at hardhet virker, enda det var et bytte. Et godt svar tar standpunkt og sier når hemmeligheter kan forsvares, og når de bør fram." },
    { grad: 5, sp: "«Atomvåpnene holdt freden i 45 år.» Skriv en drøfting på 150–200 ord. Bruk ett argument for, ett mot og minst to eksempler fra teksten.", svar: "For: De to supermaktene gikk aldri til krig mot hverandre, selv i 1962, fordi begge ville ha blitt ødelagt. Mot: Freden gjaldt ikke Korea, Vietnam eller Afghanistan, og den hvilte på flaks og enkeltpersoner som Arkhipov og Petrov. Et modent svar skiller mellom at det *var* fred mellom to land, og at det var *på grunn av* våpnene. Andre årsaker kan være krigstretthet og forhandlinger." }
  ] },
  /* ---------- 1B ---------- */
  { navn: "Lappen", km: "KM14699 KM14714", inn: [
    { f: K.ting(2), t: "Ting 2: en håndskrevet lapp. Den ekte ligger på museum.", side: true },
    `Torsdag 9. november 1989 satt Günter Schabowski foran pressen i Øst-Berlin. Han var medlem av ledelsen i **DDR**, den østtyske staten, og i papirene sine hadde han nye regler for utreise. Han hadde fått dem like før møtet og hadde nesten ikke lest dem. Ingen hadde fortalt ham at de skulle holdes tilbake til neste morgen.

    Mot slutten leste han dem opp. Østtyskere skulle få reise ut, også til Vest-Berlin. Når gjelder dette, spurte en journalist.

    Schabowski bladde i papirene. Så svarte han: «Det gjelder, etter det jeg vet … det er straks, uten opphold.»

    Møtet gikk direkte på fjernsyn.`,
    `### Mannen ved bommen
    Tusenvis gikk til grenseovergangene. Ved Bornholmer Straße hadde oberstløytnant Harald Jäger vakt. Han hadde ingen ordre, for ingen over ham ville gi noen. Foran bommen sto en folkemengde som bare vokste, og bak ham sto væpnede vakter.

    Rundt klokka halv tolv åpnet han bommen.

    Kildene er ikke enige om tidspunktet. Et offisielt tysk nettsted skriver 23.14, Jäger selv husket 23.20, og andre skriver 23.30. Slik er det nesten alltid når noe stort skjer: Ingen ser på klokka.`,
    { regel: "Når kilder er uenige om en detalj, trenger du ikke velge én og late som. Skriv «mellom kvart over elleve og halv tolv» og hvorfor. Det er mer presist enn et klokkeslett du ikke kan stå inne for.", navn: "Når kildene spriker" },
    `### Muren falt ikke av en lapp
    **Berlinmuren** hadde stått i 28 år. DDR bygde den i 1961 fordi millioner av innbyggere hadde dratt sin vei. Minst 140 mennesker mistet livet ved den. En mur av det slaget faller ikke fordi en mann leser feil. Lappen var gnisten. Brannen hadde andre årsaker:

    - **Pengene tok slutt.** DDR og flere andre land i øst hadde stor gjeld, slitte fabrikker og tomme hyller.
    - **Moskva slapp taket.** Mikhail Gorbatsjov ledet Sovjetunionen fra 1985. Han ville ha mer åpenhet og sendte ikke stridsvogner for å redde regjeringene i Øst-Europa. Det hadde Sovjetunionen gjort i Ungarn i 1956 og i Tsjekkoslovakia i 1968.
    - **Folk organiserte seg.** I Polen startet arbeidere fagforeningen Solidaritet i 1980. Den ble stanset da det ble unntakstilstand året etter, men levde videre i skjul. I Leipzig gikk folk i demonstrasjon hver mandag fra september 1989.
    - **En annen dør sto åpen.** Ungarn åpnet grensen mot Østerrike i september 1989. Da kunne østtyskere dra rundt muren.`,
    { f: K.linje([["4. juni", ["Valg i Polen.", "Skudd i Beijing"]], ["11. september", ["Ungarn åpner", "grensen"]], ["9. oktober", ["70 000 går", "i Leipzig"]], ["9. november", ["Muren", "åpnes"]]]), t: "Fem måneder i 1989." },
    `### Kvelden da ingen skjøt
    Den farligste kvelden var kanskje 9. oktober, en måned tidligere. Rundt 70 000 mennesker gikk gjennom Leipzig. 8000 politifolk og væpnede styrker sto klare, og mange ventet det verste. Dirigenten Kurt Masur og fem andre laget et opprop om å holde seg rolig, og det ble lest i høyttalere over hele byen. Ingen skjøt.

    Fire måneder før hadde det gått annerledes et annet sted. I Beijing hadde studenter og arbeidere demonstrert i ukevis for mer frihet. Natt til 4. juni 1989 skjøt hæren seg gjennom folkemengdene. Mange sivile ble drept. Hvor mange er ukjent, for i Kina kan det ennå ikke undersøkes fritt.

    Samme dag, 4. juni, vant Solidaritet en overveldende seier i det første valget i Polen på flere tiår der folk hadde noe å velge mellom.`,
    { eks: "Hvorfor endte protestene i 1989 så ulikt i Leipzig og i Beijing? Sammenlign.", los: ["*Likt:* Store folkemengder uten våpen, krav om frihet, og ledere som var redde for å miste makten.", "*Ulike rammer:* DDR var avhengig av Moskva, og derfra kom det ingen hjelp. Kina bestemte selv. DDR hadde også naboer som alt var i endring.", "*Ulike valg:* I Beijing ga ledelsen ordre om å bruke hæren. I Leipzig ventet de lokale lederne på en ordre som aldri kom, og valgte å trekke styrkene tilbake.", "*Konklusjon:* Rammene gjorde vold mindre sannsynlig i Leipzig, men ikke umulig. Ingen som gikk der den kvelden, kunne vite at det ville gå bra. Det er lett å glemme for den som kjenner slutten."] },
    `Historikere bruker to ord her. **Struktur** er rammene folk lever i: økonomi, lover, geografi, våpen. **Aktører** er de som handler innenfor dem. Gjelden i DDR var struktur. Jäger var aktør. En god forklaring trenger begge deler. Den som bare har aktører, tror at én lapp kan velte en stat. Den som bare har struktur, tror at alt måtte skje.

    ### Kartet ble tegnet på nytt
    Under ett år etter var Tyskland ett land igjen. I desember 1991 ble Sovjetunionen oppløst, og det ble femten land av den. Mange fikk frihet til å tale, reise og stemme. Mange mistet også jobben, sparepengene og et land de hadde trodd på. Begge deler er sant, og i dagens Europa merkes begge deler ennå.`
  ], oppg: [
    { grad: 1, sp: "Hva var den *utløsende* årsaken til at muren ble åpnet, og hva var en *langsiktig* årsak?", svar: "Utløsende: Schabowski sa på fjernsyn at de nye reglene gjaldt med en gang. Langsiktig: for eksempel dårlig økonomi, at Gorbatsjov ikke ville bruke makt, eller at folk hadde organisert seg i årevis." },
    { grad: 2, sp: "Sorter i *struktur* og *aktør*: a) gjelden i DDR b) Harald Jäger c) grensen mellom Ungarn og Østerrike d) oppropet fra Kurt Masur e) hvor mange soldater som sto i Leipzig", svar: "Struktur: a, c og e. Aktør: b og d. Grensen er en ramme, men *åpningen* av den var det noen som bestemte. Den som forklarer det, har også rett." },
    { grad: 3, sp: "Skriv en rapport på fem setninger fra Harald Jäger til sjefen hans morgenen etter. Ta med hva han visste, hva han ikke visste, og hvorfor han gjorde som han gjorde.", svar: "Et godt svar holder seg til det han kunne vite om natten: at Schabowski hadde sagt «straks», at mengden vokste, at ingen ga ham en tydelig ordre, og at han fryktet at noen ville bli klemt i hjel eller skutt. Det skal ikke stå at muren «falt», for det kunne han ikke vite." },
    { grad: 4, sp: "«Uten lappen hadde muren stått i dag.» Bruk metoden for *hva om*, og vurder påstanden.", svar: "Endrer vi bare lappen, var reglene likevel klare og skulle gjelde fra neste morgen. Folk ville ha reist, kanskje i kø og med stempel. Mye tyder på at grensen hadde blitt åpnet uansett. Men kvelden kunne ha blitt annerledes: roligere eller farligere. Lappen bestemte *når* og *hvordan*, mens gjelden, Gorbatsjov og protestene bestemte *at*." },
    { grad: 5, sp: "Harald Jäger brøt en ordre uten å ha fått en ny. En annen vakt kunne ha skutt og sagt at han fulgte reglene. Når er det riktig å la være å lyde? Lag en regel på én eller to setninger, og prøv den på Jäger, på Arkhipov i 1A og på en soldat som ikke liker maten.", svar: "En god regel skiller mellom det som er ubehagelig, og det som skader mennesker. For eksempel: «Du skal nekte når ordren vil ta liv eller krenke grunnleggende rettigheter, og når det ikke finnes tid til å spørre noen.» Den gir Jäger og Arkhipov rett og soldaten med maten galt. Svaret bør nevne en svakhet, for eksempel at folk kan ta feil av hva som er farlig." }
  ] },
  /* ---------- 1C ---------- */
  { navn: "Passboka", ferd: ["sf10-avkolonisering"], km: "KM14714 KM14704", antall: [1, 1, 1, 1, 0], inn: [
    { f: K.ting(3), t: "Ting 3: passboka fra Sør-Afrika.", side: true },
    `Den ligner et pass, men den var ikke laget for å reise med. Den var laget for å stoppe folk.

    I Sør-Afrika måtte alle svarte over seksten år ha passboka på seg, hele tiden. Der sto det navn, bilde, hvem de arbeidet for, og hvor de fikk oppholde seg. Uten tillatelse kunne de være i en by i høyst 72 timer. Politiet kunne kreve å få se boka når som helst, og den som hadde glemt den hjemme, kunne havne i fengsel. Hvite trengte ingen.

    Systemet het **apartheid**, som betyr «atskilthet», og varte fra 1948 til begynnelsen av 1990-årene. Et mindretall av hvite bestemte hvor andre fikk bo, hvilken skole barna fikk gå på, og hvem de fikk gifte seg med. Flertallet kunne ikke stemme.`,
    `### Elevene i Soweto
    21. mars 1960 møtte rundt 5000 mennesker opp ved politistasjonen i Sharpeville uten passbøker. De ba om å bli arrestert. Politiet skjøt. Myndighetene sa at 69 ble drept. Nyere forskning har funnet minst 91.

    16. juni 1976 gikk rundt 20 000 skoleelever ut i gatene i Soweto. Staten hadde bestemt at de skulle ha flere av fagene på afrikaans, språket til dem som styrte. Politiet skjøt mot elevene. Minst 176 mennesker ble drept, og opprøret spredte seg til hele landet. Mange av dem som gikk der, var på din alder.

    Det tok atten år til. I 1986 ble passlovene opphevet. I 1990 slapp Nelson Mandela ut etter over 27 år i fengsel, og i april 1994 kunne alle stemme for første gang. Mandela ble president.`,
    `### Hvorfor tok det slutt?
    Tre slags press virket sammen:

    - **Innenfra:** streiker, demonstrasjoner og nabolag som nektet å betale husleie. Fabrikkene trengte arbeiderne og kunne ikke stenge dem ute.
    - **Utenfra:** idrettslag ble utestengt, og flere og flere land sluttet å handle med Sør-Afrika. Norge vedtok en **boikott** ved lov i 1987 og opphevet den i 1993. Før det hadde kirker, fagforeninger og ungdom krevd den i mange år, mens norske skip fraktet olje dit.
    - **Tidspunktet:** Da den kalde krigen tok slutt, kunne regjeringen ikke lenger si at den vernet landet mot kommunismen.

    Ledere på begge sider valgte så å forhandle, enda mange på begge sider ikke stolte på det.`,
    `### Ett år, sytten land
    Sør-Afrika var et selvstendig land som undertrykte sitt eget flertall. De fleste andre landene i Afrika var fortsatt **kolonier** i 1945. Femten år senere sprakk det. Bare i 1960 ble sytten afrikanske land selvstendige. Året kalles Afrika-året. At kolonier blir egne stater, heter **avkolonisering**.`,
    { f: afrikafri(), t: "Når ble landene selvstendige? Gult er før 1960, rødt er i 1960, og blått er senere. Etiopia var aldri koloni, bortsett fra noen år under italiensk okkupasjon. Vest-Sahara (lyst) er fortsatt omstridt." },
    `Hvorfor skjedde det så fort? Krigen hadde gjort Storbritannia og Frankrike fattige. Millioner av soldater fra koloniene hadde kjempet for frihet i Europa og spurte hvor deres egen var. I FN-pakten sto det at folk har rett til å bestemme over seg selv. Verken USA eller Sovjetunionen ønsket at de gamle rikene skulle bestå. Og overalt fantes det folk som hadde organisert seg i tiår.

    Noen steder gikk det nokså fredelig, som i Ghana. Andre steder ble det krig. I Algerie bodde det rundt én million europeere, og Frankrike regnet landet som en del av seg selv. Krigen varte fra 1954 til 1962 og kostet hundretusener av liv.`,
    { f: F.utvikling([[1945, 51], [1950, 60], [1960, 99], [1970, 127], [1990, 159], [2000, 189], [2026, 193]], { navn: "Medlemsland", farge: "bla", b: 640, h: 260 }), t: "Antall medlemsland i FN. Kilde: FN. Nesten alle de nye er tidligere kolonier eller land som ble til da Sovjetunionen og Jugoslavia gikk i oppløsning." },
    `### Fem uker og en strek
    De nye landene arvet grenser andre hadde tegnet. Det tydeligste eksemplet er India. I 1947 skulle Storbritannia ut, og landet skulle deles i India og Pakistan etter religion. Advokaten Cyril Radcliffe fikk jobben. Han hadde aldri vært i India før. Han fikk fem uker, og streken hans delte et område med 88 millioner mennesker.

    Han ble ferdig, men streken ble holdt hemmelig til 17. august, to dager etter selvstendigheten. Folk hadde altså feiret friheten uten å vite hvilket land de bodde i. Mellom 12 og 20 millioner flyktet over de nye grensene. Anslagene for hvor mange som ble drept, går fra 200 000 til to millioner. Radcliffe brente papirene sine før han reiste hjem.

    Uenigheten om Kashmir, som delingen etterlot, er ikke løst ennå. Både India og Pakistan har atomvåpen.`,
    { eks: "Hvor mye av fattigdommen i et tidligere koloniland kommer av kolonitiden? Drøft.", los: ["*Det som taler for mye:* Jernbanene gikk fra gruvene til havnen, ikke mellom byene. Landene solgte råvarer og kjøpte ferdige varer. Få fikk utdanning. Grensene samlet folk som ikke hadde valgt hverandre.", "*Det som taler for mindre:* Det har gått over seksti år. Land med lik historie har gått ulike veier. Botswana og Sør-Korea var svært fattige da de ble selvstendige, men er det ikke lenger. Styresett, krig, naturressurser og naboer har også betydd mye.", "*Hvordan kan begge ha rett?* Kolonitiden bestemte hvor landene startet. Hva som skjedde etterpå, avhang av hva lederne gjorde, og av hva stormaktene tillot.", "*Konklusjon:* Spørsmålet «hvor mye» har ikke ett svar for alle land. En god drøfting velger ett land og ser på det."] }
  ], oppg: [
    { grad: 1, sp: "Hva sto det i passboka, hvem måtte ha den, og hva skjedde med den som ikke hadde den på seg?", svar: "Navn, bilde, arbeidsgiver og hvor personen fikk oppholde seg. Alle svarte over seksten år måtte ha den. Den som ikke kunne vise den, kunne bli arrestert." },
    { grad: 2, sp: "Bruk kartet. Finn to land som ble selvstendige i 1960, og to som ble det senere. Hva slags land ble selvstendige tidligst?", svar: "1960: for eksempel Nigeria og DR Kongo. Senere: for eksempel Algerie og Kenya. De første var blant annet Egypt, Marokko, Tunisia og Ghana, altså land i nord og kolonier der overgangen gikk forholdsvis tidlig og fredelig. Liberia og Etiopia hadde vært selvstendige lenge." },
    { grad: 3, sp: "Politiet sa 69 drepte i Sharpeville. Forskere har funnet minst 91. Hvorfor kan tallene være så ulike, og hva ville du undersøkt for å finne det riktige?", svar: "Politiet hadde grunn til å melde få. Noen døde senere, og noen familier torde kanskje ikke si fra. Man kan sammenligne sykehuspapirer, gravlister, intervjuer med familier og politiets egne notater. Når flere kilder som ikke kjenner hverandre, peker på samme tall, blir det sikrere." },
    { grad: 4, sp: "En rik leder sier: «Boikott rammer bare de fattige.» En fagforeningsleder i Sør-Afrika svarer: «Vi er vant til å være fattige. Vi vil ikke være ufrie.» Forklar begge synene, og si hvilke opplysninger du trenger for å vurdere om en boikott er riktig.", svar: "Lederen peker på at folk mister jobben når handelen stopper. Fagforeningslederen mener at prisen er verdt å betale, og at det er de som rammes, som bør få avgjøre det. Du trenger å vite hva de undertrykte selv ønsker, om mange land er med, hvem som taper mest, og om styresmaktene faktisk merker det." },
    { grad: 5, sp: "Tenk deg at Radcliffe hadde fått to år i stedet for fem uker. Hva kunne ha blitt annerledes, og hva ville trolig ha vært likt? Bruk ordene *struktur* og *aktør* fra 1B.", svar: "Mer tid kunne ha gitt bedre kart, samtaler med folk der grensen skulle gå, og beskjed i god tid, slik at politi og hjelp var på plass. Radcliffe er aktør. Men frykten mellom gruppene, britenes hastverk og ønsket om to stater var struktur, og det hadde han ikke makt over. Et godt svar sier at volden kunne ha blitt mindre, men at delingen likevel ville ha revet mange fra hjemmet." }
  ] },
  /* ---------- 1D ---------- */
  { navn: "52 500 flygeblader", ferd: ["sf10-kamp"], km: "KM14714 KM14707 KM14703", antall: [1, 1, 1, 1, 0], inn: [
    { f: K.ting(4), t: "Ting 4: et flygeblad. «Ikke ta bussen», sto det.", side: true },
    `Du har kanskje hørt den slik: En sliten syerske ville ikke reise seg på bussen, og da forandret Amerika seg. Rosa Parks var ikke spesielt sliten, og hun var ikke den første. Hun var heller ikke alene.

    Byen het Montgomery og lå i delstaten Alabama, der loven skilte mellom svarte og hvite. På bussen skulle svarte sitte bak og reise seg når det ble fullt foran. Slik **segregering** gjaldt også skoler, venterom og drikkefontener.

    2. mars 1955 nektet Claudette Colvin å reise seg. Hun var femten år og på vei hjem fra skolen. Politiet dro henne ut. Borgerrettsfolk i byen vurderte å bygge en rettssak på henne, men lot det være. De mente at hun var for ung til å tåle presset. Colvin har selv sagt at Rosa Parks også hadde det utseendet og den stillingen folk ville godta.`,
    `### Natten etter
    Ni måneder senere, torsdag 1. desember, ble Rosa Parks arrestert. Hun hadde arbeidet for like rettigheter i over ti år og visste hva hun gjorde. Samme kveld fikk Jo Ann Robinson vite det. Hun underviste i engelsk ved et universitet i byen og ledet en kvinnegruppe som hadde planlagt en bussboikott i lang tid.

    Rundt midnatt låste hun seg inn på universitetet sammen med en kollega og to studenter. De brukte resten av natten på å trykke flygeblader. Hun skrev senere at det ble 52 500, i en by med rundt 50 000 svarte innbyggere. Dagen etter ble de delt ut ved skoler, butikker og kirker.

    Mandag 5. desember kjørte bussene nesten tomme.`,
    { f: K.linje([["2. mars 1955", ["Colvin blir", "sittende"]], ["1. desember", ["Parks blir", "arrestert"]], ["5. desember", ["Boikotten", "begynner"]], ["13. nov. 1956", ["Høyesterett", "sier sitt"]], ["20. desember", ["Boikotten", "er over"]]]), t: "Fra Colvins nei til bussene var åpne for alle, tok det nesten 22 måneder." },
    `### 381 dager
    Boikotten skulle vare i én dag. Den varte i 381. Folk gikk, syklet og kjørte sammen. Organisasjonen de laget, valgte en 26 år gammel prest til leder. Han het Martin Luther King jr.

    Busselskapet tapte penger hver dag, men byen ga seg ikke. Det avgjørende slaget sto i retten. Fire kvinner gikk til sak mot byen, og Claudette Colvin var en av dem. 13. november 1956 ga Høyesterett dem rett: Segregering på busser var i strid med grunnloven.

    Colvin døde 13. januar 2026, 86 år gammel. De fleste avisene måtte forklare hvem hun var.

    Robinson skrev at boikotten ikke ble båret av noen få, men av 52 000 mennesker. Derfor er flygebladet ting nummer 4, og ikke bussen.`,
    { tab: [["Måte", "Hvorfor den virker", "Svakhet"], ["Boikott", "Rammer den som tjener penger på uretten", "Må ha mange med, lenge"], ["Rettssak", "Kan endre regelen for alle", "Tar tid og koster"], ["Demonstrasjon", "Viser hvor mange dere er", "Glemmes fort uten et krav"], ["Streik", "Stopper noe andre trenger", "Kan ramme uskyldige"], ["Sivil ulydighet", "Tvinger folk til å ta stilling", "Gir straff og kan støte bort støtte"]], t: "Fem måter å presse fram en endring på. De fleste som har lyktes, har brukt flere samtidig." },
    `### Rettigheter som reiser
    I Montgomery kunne de bruke landets egen grunnlov. Mange andre har måttet bruke et papir fra FN. Verdenserklæringen om menneskerettigheter fra 1948 slår fast at alle er født like i verdighet og rettigheter. Den er ingen lov. Men den kan legges på bordet når en stat påstår at den behandler alle likt.

    Kvinner, urfolk, homofile og mennesker med funksjonsnedsettelse har brukt ord fra FN til å kreve endringer hjemme. Boikotten i Montgomery ble selv et forbilde for andre, blant annet for motstanden mot apartheid.

    Hvor du er, og når, avgjør hva som er mulig. I Montgomery fantes kirker å møtes i, domstoler å gå til og aviser som skrev. I Sør-Afrika i 1960 var det kuler. Den samme handlingen kan være en vandretur ett sted og livsfarlig et annet.`,
    `### Når rettigheter møter hverandre
    I et mangfoldig samfunn har folk ulik tro, kultur og levesett, og alle har de samme rettighetene. Det går for det meste helt fint. Vanskelig blir det når to rettigheter peker hver sin vei.`,
    { eks: "En menighet vil leie storsalen i kommunens kulturhus. Kvinner og menn skal sitte på hver sin side. Skal kommunen si ja? (Eksemplet er laget for øving.)", los: ["*Rettighetene som møtes:* Trosfrihet og forsamlingsfrihet på den ene siden, likestilling på den andre.", "*For å si ja:* Kommunen skal ikke bestemme hvordan folk ber. Får andre tro- og livssynssamfunn leie, må denne menigheten få det samme. Alle som kommer, har valgt det selv.", "*For å si nei:* Huset er offentlig og betalt av alle. Kommunen kan ikke være med på å dele folk etter kjønn, og noen kan føle seg presset til å godta det.", "*Et mulig kompromiss:* Ja, hvis ingen tvinges, og den som vil sitte et annet sted, får lov.", "*Hva skiller en god drøfting fra en dårlig?* Den gode prøver regelen på flere grupper: Ville svaret ha vært det samme for en idrettsforening, et kor eller en annen religion? Hvis ikke, handler svaret om hvem de er, og ikke om hva de gjør."] }
  ], oppg: [
    { grad: 1, sp: "Hvem gjorde hva? Navnene er *Claudette Colvin, Rosa Parks, Jo Ann Robinson* og *Martin Luther King jr.* Finn den som: a) trykket flygebladene b) ledet organisasjonen bak boikotten c) ble arrestert 1. desember 1955 d) ble arrestert 2. mars 1955 og var med på rettssaken", svar: "a) Robinson. b) King. c) Parks. d) Colvin." },
    { grad: 2, sp: "Rett historien: «En sliten syerske ville ikke reise seg, og da forandret Amerika seg.» Skriv den om på tre setninger som er sanne.", svar: "For eksempel: Rosa Parks hadde arbeidet for like rettigheter i mange år da hun nektet å reise seg. En kvinnegruppe hadde planlagt en boikott på forhånd, og titusener lot være å ta bussen i 381 dager. Til slutt avgjorde Høyesterett saken etter søksmål fra fire kvinner, blant dem Claudette Colvin." },
    { grad: 3, sp: "Velg en regel på skolen eller i kommunen som du mener er urimelig. Velg to måter fra tabellen, og lag en plan med tre steg. Hva er målet, og hvem kan faktisk endre regelen?", svar: "En god plan har et klart krav, retter seg mot den som bestemmer (rektor, kommunestyret), og begynner med det minst kraftige: spørre, samle underskrifter, bruke elevrådet. Den sier også hva dere gjør hvis svaret er nei, og hvem som kan bli rammet." },
    { grad: 4, sp: "Borgerrettsfolkene valgte å ikke bygge saken på Claudette Colvin i mars 1955. Vurder valget både ut fra om det var *klokt*, og om det var *rettferdig*.", svar: "Klokt: De trengte en sak som tålte press og kunne samle mange, og ni måneder senere sto de sterkere. Rettferdig: Colvin gjorde det samme som Parks, men ble sittende igjen med støyen og uten æren. Et godt svar holder de to spørsmålene fra hverandre og kan godt svare ja på det ene og nei på det andre." },
    { grad: 5, sp: "Hvorfor husker vi én person på en buss, når 50 000 gikk? Drøft hva vi vinner og taper på å fortelle historie med helter.", svar: "Vi vinner: En person er lett å huske, vekker følelser og viser at valg betyr noe. Vi taper: Arbeidet bak blir usynlig, og folk kan tro at de må vente på en helt. Det kan også skjule hvem som ble valgt bort, som Colvin og Robinson. Et sterkt svar foreslår en måte å fortelle på som har plass til begge deler." }
  ] },
  /* ---------- 1E ---------- */
  { navn: "Rådene i postkassa", ferd: ["sf10-etter1990"], km: "KM14699", antall: [1, 1, 1, 0, 0], inn: [
    { f: K.ting(5), t: "Ting 5: brosjyren om egenberedskap.", side: true },
    `Høsten 2024 fikk alle husstander i Norge en brosjyre fra Direktoratet for samfunnssikkerhet og beredskap. Den anbefalte flest mulig å klare seg selv i en uke: vann, mat, varme, medisiner, en radio med batteri. Rådet er det samme i 2026.

    For dem som var femten i 1995, ville en slik brosjyre ha virket underlig. I 1990-årene snakket mange som om de store konfliktene var ferdige. Hva skjedde?`,
    { f: F.utvikling(KONFLIKT, { navn: "Konflikter", farge: "rod", b: 640, h: 270 }), t: "Væpnede konflikter der minst én stat er med, 1946–2025. Kilde: Uppsala Conflict Data Program (UCDP). 65 i 2025 er det høyeste tallet i hele perioden." },
    `Tallet må leses riktig. Det teller *konflikter*, ikke døde. En konflikt er med når minst 25 mennesker er drept i kamp i løpet av et år. Rundt 244 600 mennesker ble drept i organisert vold i 2025. Tretten av konfliktene var store nok til å kalles krig. De aller fleste foregår inne i et land. Men kriger *mellom* stater, som mange trodde var historie, økte fra to i 2023 til åtte i 2025.`,
    `### Tirsdag 11. september 2001
    Nitten medlemmer av terrorgruppen al-Qaida kapret fire passasjerfly i USA. To ble fløyet inn i World Trade Center i New York og ett inn i forsvarsdepartementet. Det fjerde styrtet etter at passasjerene gjorde motstand. 2977 mennesker fra over nitti land ble drept.

    USA svarte med det president George W. Bush kalte krigen mot terror. Først kom Afghanistan, der al-Qaida hadde holdt til. Norge var med i tjue år, fra 2001 til 2021. Rundt 9200 norske soldater tjenestegjorde der, og ti av dem mistet livet. I august 2021 tok Taliban makten igjen. Det norske utvalget som gransket de siste årene, kalte rapporten sin «Nederlaget».

    I 2003 angrep USA også Irak. Begrunnelsen var at landet hadde masseødeleggelsesvåpen. Det hadde det ikke. Den norske regjeringen sa nei til å være med på invasjonen, etter de største demonstrasjonene her i landet på mange år.`,
    { regel: "Når du gjør greie for en konflikt, kan du lete i fire lag:\n- **Langsiktige årsaker:** Hva har ligget der lenge?\n- **Utløsende hendelse:** Hva satte det i gang?\n- **Valg:** Hvem kunne ha gjort noe annet?\n- **Det som forlenger:** Hvem taper på at det blir fred?\n\nDet fjerde laget glemmes ofte. Det er grunnen til at kriger varer lenger enn noen planla.", navn: "Fire lag" },
    `### Våren som ble vinter
    I desember 2010 begynte demonstrasjoner i Tunisia, og de spredte seg til store deler av den arabiske verden. Folk krevde arbeid og frihet og en slutt på korrupsjon. Noen steder falt lederen etter få uker. I Syria svarte president Bashar al-Assad med våpen, og protestene ble til en borgerkrig der Russland, Iran, Tyrkia og USA støttet hver sin part. Over halvparten av befolkningen måtte flykte hjemmefra. Assad flyktet selv til Russland i desember 2024.

    ### Ukraina
    24. februar 2022 angrep Russland Ukraina fra flere kanter. Krigen hadde i virkeligheten begynt i 2014, da Russland tok Krim-halvøya. Vi prøver de fire lagene:`,
    { eks: "Hvorfor angrep Russland Ukraina i 2022? Bruk fire lag, og skill mellom forklaring og unnskyldning.", los: ["*Langsiktig:* Ukraina ble selvstendig i 1991. Mange der ville nærme seg EU og NATO. Den russiske ledelsen så dette som en trussel og har skrevet at russere og ukrainere er ett folk.", "*Utløsende:* Russland samlet over hundre tusen soldater ved grensen og krevde løfter om at NATO ikke skulle utvides. Kravet ble avvist.", "*Valg:* Ingen angrep Russland. President Vladimir Putin ga ordren. Ukrainas ledelse valgte å bli og gjøre motstand, og mange land valgte å sende våpen.", "*Det som forlenger:* Begge har mistet så mange at det er vanskelig å gi seg. De er uenige om landområder og om hvem som skal garantere freden.", "*Forklaring eller unnskyldning?* At Russland følte seg truet, forklarer noe. Det gjør ikke angrepet lovlig. FN-pakten forbyr å angripe et annet land, og hvert land velger selv sine allierte. 141 land fordømte angrepet i FN i mars 2022, 5 stemte imot, og 35 lot være å stemme."] },
    `### Desember 2026
    Boka kan ikke fortelle deg hvordan krigene under endte. Den kan fortelle hvordan det sto da den ble skrevet.`,
    { tab: [["Hvor", "Bakgrunn", "Per 23. desember 2026"], ["Ukraina", "Russisk angrep i 2014 og full invasjon i 2022", "Ingen fredsavtale. Samtalene har stått i stampe. 15.–16. desember byttet partene rundt 1000 fanger hver"], ["Gaza og Israel", "Lang konflikt om land. Hamas' angrep 7. oktober 2023, deretter israelsk krig i Gaza", "Våpenhvile fra oktober 2025, brutt mange ganger. Store ødeleggelser"], ["Sudan", "Maktkamp mellom hæren og en milits fra april 2023", "Krig. 13,6 millioner var fordrevet i januar 2026"], ["Iran", "Strid om atomprogrammet. Angrep fra USA og Israel i februar 2026", "En våpenhvile fra april brøt sammen i juli. Nye angrep i desember, og ingen avtale"]], t: "Fire av konfliktene i 2025 og 2026. Det finnes mange flere, blant annet i DR Kongo og Myanmar, og de er sjelden på forsiden." },
    `### Hvordan vet vi det?
    I en krig lyver begge parter, og noen ganger tar begge feil. Israel sier at Hamas, den væpnede gruppen som styrte Gaza, drepte rundt 1200 mennesker 7. oktober 2023, de fleste sivile, og tok 251 som gisler. Helsemyndighetene i Gaza sa i desember 2026 at rundt 74 900 palestinere var drept siden da. De hører til styret der og skiller ikke mellom sivile og stridende. Likevel bruker FN tallene, fordi de har stemt godt overens med FNs egne tellinger i tidligere kriger. Slik må du ofte arbeide: Si hvem som har talt, hva de har telt, og om noen andre har kontrollert det.`,
    { snakk: "Nyheter om krig kan legge seg i magen, også når krigen er langt unna. Det er ingen svakhet. Det hjelper å se nyhetene til faste tider, slå av varsler om kvelden og snakke med en voksen om det du har sett. Mange i Norge har familie i landene det gjelder. Tenk på det før du spøker om en krig eller krever at noen skal svare for den. Alarmtelefonen for barn og unge, 116 111, er åpen hele døgnet." },
    `### Til kapselen
    Mottakeren spurte hva dere gjorde først da den verste krigen var over. Ett svar er: vi laget våpen til den neste. Et annet er: vi laget FN og menneskerettighetene. Begge er sanne. Du skal velge hva Mottakeren får se.`,
    { tab: [["Ting", "Forteller", "Skjuler"], ["1A Fjernskriver", "At fiender trengte å snakke sammen", "Krigene i Korea og Vietnam"], ["1B Lappen", "At små feil kan få store følger", "Alle som hadde protestert lenge før"], ["1C Passboka", "Hvordan urett kan være sirlig ordnet", "Navnene på dem som nektet å bære den"], ["1D Flygebladet", "At endring krever arbeid om natten", "At 381 dager er veldig lenge"], ["1E Brosjyren", "Hva Norge fryktet i 2024", "At det var fred her da den kom"]], t: "Velg høyst tre av de fem. Skriv én setning om hvorfor, og én om hva som mangler." }
  ], oppg: [
    { grad: 1, sp: "Les grafen. Omtrent når var det færrest konflikter? Når økte tallet raskest? Hva er forskjellen på *flere konflikter* og *flere døde*?", svar: "Færrest var det tidlig i 1950-årene, med 14 i 1951. Fra rundt 2011 til 2016 økte det raskt, og det gjorde det også fra 1986 til 1991. Mange små konflikter kan ha færre døde enn én stor krig, så tallene må ses hver for seg." },
    { grad: 2, sp: "Forklar forskjellen på å *forklare* og å *unnskylde* et angrep. Bruk ett eksempel fra delkapitlet.", svar: "Å forklare er å vise hvorfor noe skjedde. Å unnskylde er å si at det var greit. For eksempel: USA angrep Afghanistan fordi al-Qaida holdt til der, og Russland angrep Ukraina blant annet fordi ledelsen følte seg truet av NATO. Ingen av forklaringene avgjør alene om angrepet var riktig eller lovlig." },
    { grad: 3, sp: "Velg én av de fire konfliktene i tabellen. Finn ut hvordan det står i dag, og skriv tre setninger: hva som har hendt siden 23. desember 2026, hvem som sier det, og hvor sikkert det er.", svar: "Et godt svar har en dato, minst to kilder som ikke bygger på hverandre, og skiller mellom det partene påstår og det andre har kontrollert. «Kildene er uenige» er et godt svar når det er sant." },
    { grad: 4, sp: "Bruk de fire lagene på krigen i Syria. Hvor i historien mener du det lettest kunne ha gått annerledes?", svar: "Langsiktig: et styre uten frie valg og stor arbeidsløshet. Utløsende: protestene våren 2011 og myndighetenes vold. Valg: Assad kunne ha forhandlet, og andre land kunne ha latt være å sende våpen. Forlenger: Mange stater støttet hver sin part. Et godt svar peker på ett punkt og begrunner det, for eksempel de første ukene, før begge sider hadde mange døde å hevne." },
    { grad: 5, sp: "Skal Norge sende soldater til en krig langt unna for å støtte allierte? Lag en liste med fem spørsmål Stortinget bør kunne svare på før det sier ja. Begrunn det viktigste.", svar: "For eksempel: Er krigen lovlig etter FN-pakten? Hva er målet, og hvordan vet vi at det er nådd? Hva ønsker folk som bor der? Hva kan det koste i liv? Når skal vi dra hjem igjen? Erfaringen fra Afghanistan gjør spørsmålet om mål særlig viktig, for oppgavene vokste underveis. Et svar kan også mene at hensynet til alliansen veier tyngst, hvis det blir begrunnet." },
    { grad: 3, sp: "**Test deg selv.** Svar uten å bla, og sjekk i fasiten: a) Hva er avskrekking? b) Nevn to grunner til at Berlinmuren ble åpnet. c) Hvor mange afrikanske land ble selvstendige i 1960? d) Hvem trykket flygebladene i Montgomery? e) Hvilke fire lag kan en konflikt forklares med?", svar: "a) At ingen angriper fordi svaret ville ha vært ødeleggende. b) For eksempel dårlig økonomi, at Gorbatsjov ikke ville bruke makt, protestene og den åpne grensen i Ungarn. c) Sytten. d) Jo Ann Robinson, med en kollega og to studenter. e) Langsiktige årsaker, utløsende hendelse, valg og det som forlenger." }
  ] }
  ],
  sam: ["Den kalde krigen hadde tre slags årsaker: ideologi, sikkerhet og et maktens tomrom etter 1945. Sikkerhetsdilemmaet drev opprustningen.", "Struktur er rammene, aktører er de som handler innenfor dem. Gode forklaringer bruker begge.", "«Hva om» er en metode: Endre bare én ting, som må ha vært mulig, og vurder hva som taler imot.", "I 1960 ble sytten afrikanske land selvstendige. De arvet grenser og økonomier andre hadde laget.", "Endring krever organisering. Boikott, rettssak, demonstrasjon, streik og sivil ulydighet virker best sammen.", "65 væpnede konflikter der en stat er med, ble talt i 2025, det høyeste siden 1946. Skill mellom det partene påstår, og det andre har kontrollert."],
  samf: K.sjekkliste("Gjøre greie for en konflikt", ["Hva har ligget der lenge?", "Hva satte det i gang?", "Hvem kunne ha valgt noe annet?", "Hvem taper på at det blir fred?", "Hvem har talt, og hvem har kontrollert?"])
}
]);
}
