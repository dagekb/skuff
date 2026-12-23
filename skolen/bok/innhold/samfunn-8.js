/* Samfunnsfag 8: Veggen. Hode, figurer, ordliste og kapittel 1. Kapittel 2 til 6 står i samfunn-8b.js til samfunn-8f.js.
   Alkevåg, veggmaleriet, Engelbret Rafn, Aslaug Teistnes og alle i saken er funnet på. Resten er fakta: SSB, FN, Verdensbanken, UNICEF, ILO, Lovdata, Store norske leksikon m.fl.
   Datoer i saken: Rafn 1751–1822, skipet Haabet 1787–1788 (solgt 3. mars 1788), skolegaven 1811, talen mars 1814. Teistnes født 1934. Åpning lørdag 24. august 1957,
   avis mandag 26. august, brev tirsdag 3. september 1957. Høring mandag 14. september til fredag 27. november 2026, kommunestyret onsdag 16. desember 2026. */
{
const MAL = { bla: "#33607e", lys: "#a9c4cd", oker: "#d8a24a", rust: "#a44f2c", krem: "#f1e3c3", mork: "#263640", gronn: "#64825f", hud: "#c98f5a" };
// En person på veggen. y er føttene. vei: -1 ser mot venstre, 1 mot høyre, 0 rett på oss
const person = (x, y, h, f, vei, { hatt = 0, arm = 0 } = {}) => {
  const r = h * .105, hy = y - h * .86;
  return `<path d="M${rd(x - h * .13)} ${rd(y - h * .72)}Q${rd(x)} ${rd(y - h * .8)} ${rd(x + h * .13)} ${rd(y - h * .72)}L${rd(x + h * .17)} ${y}H${rd(x - h * .17)}Z" fill="${f}" stroke="${MAL.mork}" stroke-width="1.6" stroke-linejoin="round"/>` +
    (arm ? `<path d="M${rd(x + vei * h * .1)} ${rd(y - h * .64)}L${rd(x + vei * h * .34)} ${rd(y - h * .5)}" stroke="${MAL.mork}" stroke-width="${rd(h * .085)}" stroke-linecap="round"/><path d="M${rd(x + vei * h * .1)} ${rd(y - h * .64)}L${rd(x + vei * h * .34)} ${rd(y - h * .5)}" stroke="${f}" stroke-width="${rd(h * .06)}" stroke-linecap="round"/>` : "") +
    `<circle cx="${rd(x)}" cy="${rd(hy)}" r="${rd(r)}" fill="${MAL.hud}" stroke="${MAL.mork}" stroke-width="1.6"/>` +
    (vei ? `<path d="M${rd(x + vei * r * .92)} ${rd(hy - r * .3)}l${rd(vei * r * .5)} ${rd(r * .5)}l${rd(-vei * r * .55)} ${rd(r * .2)}z" fill="${MAL.hud}" stroke="${MAL.mork}" stroke-width="1.4"/><circle cx="${rd(x + vei * r * .45)}" cy="${rd(hy - r * .15)}" r="${rd(r * .15)}" fill="${MAL.mork}"/>` : `<circle cx="${rd(x - r * .38)}" cy="${rd(hy - r * .08)}" r="${rd(r * .16)}" fill="${MAL.mork}"/><circle cx="${rd(x + r * .38)}" cy="${rd(hy - r * .08)}" r="${rd(r * .16)}" fill="${MAL.mork}"/><path d="M${rd(x - r * .3)} ${rd(hy + r * .5)}H${rd(x + r * .3)}" stroke="${MAL.mork}" stroke-width="1.4"/>`) +
    (hatt ? `<path d="M${rd(x - r * 1.5)} ${rd(hy - r * .7)}H${rd(x + r * 1.5)}M${rd(x - r * .8)} ${rd(hy - r * .75)}V${rd(hy - r * 1.7)}H${rd(x + r * .8)}V${rd(hy - r * .75)}Z" fill="${MAL.mork}" stroke="${MAL.mork}" stroke-width="3" stroke-linejoin="round"/>` : `<path d="M${rd(x - r)} ${rd(hy - r * .3)}A${rd(r)} ${rd(r)} 0 0 1 ${rd(x + r)} ${rd(hy - r * .3)}Q${rd(x)} ${rd(hy - r * .75)} ${rd(x - r)} ${rd(hy - r * .3)}Z" fill="${MAL.mork}"/>`);
};
const tonne = (x, y, b = 18, h = 24) => `<path d="M${x} ${y}Q${x - 4} ${y - h / 2} ${x} ${y - h}H${x + b}Q${x + b + 4} ${y - h / 2} ${x + b} ${y}Z" fill="${MAL.rust}" stroke="${MAL.mork}" stroke-width="1.6"/><path d="M${x - 2} ${y - h * .3}H${x + b + 2}M${x - 2} ${y - h * .7}H${x + b + 2}" stroke="${MAL.mork}" stroke-width="1.6"/>`;
const palme = (x, y, h) => `<path d="M${x} ${y}q${h * .06} ${-h * .5} ${-h * .02} ${-h}" fill="none" stroke="${MAL.mork}" stroke-width="${rd(h * .07)}" stroke-linecap="round"/>` + [[-.42, .1], [-.36, -.18], [-.08, -.3], [.24, -.26], [.42, -.04], [.36, .18]].map(([dx, dy]) => `<path d="M${rd(x - h * .02)} ${y - h}q${rd(dx * h * .5)} ${rd((dy - .22) * h * .8)} ${rd(dx * h)} ${rd(dy * h)}" fill="none" stroke="${MAL.gronn}" stroke-width="${rd(h * .075)}" stroke-linecap="round"/>`).join("") + [-3, 1, 4].map(d => `<circle cx="${rd(x - h * .02 + d)}" cy="${rd(y - h + 3)}" r="2.4" fill="${MAL.rust}" stroke="${MAL.mork}" stroke-width=".8"/>`).join("");
// Havna i det femte feltet, tegnet fra (0, 0) i en ramme på 170 x 300. Brukes i maleriet og i utsnittet
const HAVN = () => `<path d="M0 158Q40 112 92 124T170 146V214H0Z" fill="${MAL.gronn}" stroke="${MAL.mork}" stroke-width="1.6"/>` + palme(34, 142, 44) + palme(128, 146, 50) +
  `<path d="M18 134H150L142 122H26Z" fill="${MAL.rust}" stroke="${MAL.mork}" stroke-width="1.6"/><rect x="22" y="134" width="124" height="80" fill="${MAL.oker}" stroke="${MAL.mork}" stroke-width="1.8"/>` + [0, 1, 2, 3].map(i => `<path d="M${29 + i * 29} 214V190a11 11 0 0 1 22 0V214Z" fill="${MAL.mork}"/><rect x="${34 + i * 29}" y="145" width="12" height="18" fill="${MAL.krem}" stroke="${MAL.mork}" stroke-width="1.4"/>`).join("") +
  `<path d="M0 214H170V250H0Z" fill="#c9b489" stroke="${MAL.mork}" stroke-width="1.6"/>` + tonne(8, 244) + tonne(33, 246) + tonne(20, 224, 16, 21) + [[17, 235], [42, 237]].map(([a, c]) => `<text x="${a}" y="${c}" font-size="9" font-weight="700" text-anchor="middle" fill="${MAL.krem}">S</text>`).join("") + person(142, 244, 78, MAL.mork, -1, { hatt: 1 }) + person(92, 246, 56, MAL.krem, 0);
const SKIP = `<path d="M600 236Q690 262 772 232L760 268H616Z" fill="${MAL.rust}" stroke="${MAL.mork}" stroke-width="2"/><path d="M640 240V64M688 246V44M736 240V72" stroke="${MAL.mork}" stroke-width="4"/>` + [[640, 82, 40], [688, 62, 46], [736, 88, 34]].map(([x, y, b]) => [0, 1, 2].map(i => `<path d="M${x - b / 2 - i * 3} ${y + i * 46}H${x + b / 2 + i * 3}Q${x + b / 2 + i * 3 + 8} ${y + 20 + i * 46} ${x + b / 2 + i * 3} ${y + 40 + i * 46}H${x - b / 2 - i * 3}Q${x - b / 2 - i * 3 + 8} ${y + 20 + i * 46} ${x - b / 2 - i * 3} ${y + i * 46}Z" fill="${MAL.krem}" stroke="${MAL.mork}" stroke-width="1.6"/>`).join("")).join("");
const MALERI = () => `<rect width="1100" height="300" fill="${MAL.krem}"/>` +
  `<path d="M0 150L46 62L84 120L128 48L196 160L240 110L330 176V214H0Z" fill="${MAL.lys}"/><path d="M0 178L60 112L118 170L170 128L250 196V214H0Z" fill="${MAL.bla}"/><rect y="206" width="1100" height="94" fill="${MAL.bla}"/>` + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(i => `<path d="M${10 + i * 100} ${276 + i % 2 * 9}q12 -8 24 0t24 0" stroke="${MAL.lys}" stroke-width="3" fill="none"/>`).join("") +
  person(76, 238, 56, MAL.rust, 1, { arm: 1 }) + person(120, 238, 56, MAL.mork, 1) + `<path d="M34 226H168Q158 258 134 260H64Q42 256 34 226Z" fill="${MAL.oker}" stroke="${MAL.mork}" stroke-width="2"/>` +
  [[190, MAL.rust, 96], [246, MAL.oker, 86], [302, MAL.bla, 100]].map(([x, f, y]) => `<path d="M${x} 222V${y + 30}L${x + 27} ${y}L${x + 54} ${y + 30}V222Z" fill="${f}" stroke="${MAL.mork}" stroke-width="2"/><path d="M${x + 18} 222V190H${x + 36}V222M${x + 19} ${y + 44}h16v16h-16z" fill="${MAL.mork}"/>`).join("") + `<path d="M176 222H372V262H176Z" fill="#b8a27a" stroke="${MAL.mork}" stroke-width="2"/>` + tonne(184, 256) + tonne(208, 256) + person(262, 256, 66, MAL.lys, 1, { arm: 1 }) + person(312, 256, 66, MAL.krem, 1, { arm: 1 }) +
  `<path d="M372 262A108 200 0 0 1 588 262Z" fill="${MAL.oker}" stroke="${MAL.mork}" stroke-width="2"/><rect x="372" y="258" width="216" height="42" fill="${MAL.mork}"/>` + person(480, 260, 206, MAL.bla, -1, { hatt: 1 }) +
  `<path d="M398 214H562V230H398Z" fill="${MAL.rust}" stroke="${MAL.mork}" stroke-width="2"/><path d="M410 230V260M550 230V260" stroke="${MAL.mork}" stroke-width="7"/><path d="M432 206Q456 192 480 206Q504 192 528 206V174Q504 160 480 174Q456 160 432 174Z" fill="#fbf4e2" stroke="${MAL.mork}" stroke-width="2.2"/><path d="M480 174V206" stroke="${MAL.mork}" stroke-width="1.6"/>` + [0, 1, 2, 3].map(i => `<path d="M440 ${179 + i * 6}q16 -7 33 -2M488 ${177 + i * 6}q16 -5 33 2" stroke="${MAL.mork}" stroke-width="1" fill="none" stroke-dasharray="5 2 3 2"/>`).join("") +
  SKIP + person(612, 262, 74, MAL.oker, -1, { hatt: 1 }) + `<path d="M588 262H640V300H588Z" fill="#b8a27a" stroke="${MAL.mork}" stroke-width="2"/>` +
  `<g transform="translate(782 12)">${HAVN()}</g>` +
  `<path d="M952 262H1100V210H952Z" fill="${MAL.gronn}"/><path d="M972 236V138L1034 98L1096 138V236Z" fill="#fbf4e2" stroke="${MAL.mork}" stroke-width="2"/><path d="M964 142L1034 94L1100 140" fill="none" stroke="${MAL.rust}" stroke-width="9" stroke-linejoin="round"/>` + [0, 1, 2].map(i => `<rect x="${984 + i * 38}" y="156" width="22" height="28" fill="${MAL.lys}" stroke="${MAL.mork}" stroke-width="1.8"/>`).join("") + `<path d="M952 236H1100V300H952Z" fill="${MAL.gronn}" stroke="${MAL.mork}" stroke-width="1.6"/>` + person(1012, 270, 84, MAL.rust, -1, { arm: 1 });
const FELT = [[0, 176], [176, 196], [372, 216], [588, 194], [782, 170], [952, 148]];
// Tekst på flere linjer, midtstilt loddrett om y
const tl = (x, y, t, { s = 17, a = "middle", f = "ink", v = 600, l = 1.25 } = {}) => { const r = [].concat(t); return r.map((q, i) => F.tx(x, y + s * .35 + (i - (r.length - 1) / 2) * s * l, q, { s, a, f, v })).join(""); };
const kasse = (x, y, b, h, t, { f = "var(--kort)", k = "var(--ink)", s = 17, v = 700, r = 9 } = {}) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="${r}" fill="${f}" stroke="${k}" stroke-width="2.4"/>` + tl(x + b / 2, y + h / 2, t, { s, v });
const pil = (x1, y1, x2, y2, { k = "var(--ink)", b = 3 } = {}) => { const v = Math.atan2(y2 - y1, x2 - x1), p = (d, o) => `${rd(x2 - d * Math.cos(v) + o * Math.sin(v))} ${rd(y2 - d * Math.sin(v) - o * Math.cos(v))}`; return `<path d="M${x1} ${y1}L${p(9, 0)}" stroke="${k}" stroke-width="${b}"/><path d="M${x2} ${y2}L${p(14, 7)}L${p(14, -7)}Z" fill="${k}"/>`; };
const LYS = { rod: "#f8d9d0", bla: "#d6e4f5", gronn: "#d5ead8", gul: "#fbecbf", lilla: "#e4dcf5", graa: "#e8e6ee", oransje: "#fde3c2" };
const H = {
  MAL, LYS, person, tl, kasse, pil,
  // Hele veggen. nr: tall på de seks feltene, lys: [0–5] fremhever felt
  vegg: ({ nr = false, lys = [], maks = 700 } = {}) => F.svg(1112, nr ? 356 : 312, `<rect width="1112" height="312" rx="4" fill="${MAL.mork}"/><svg x="6" y="6" width="1100" height="300" viewBox="0 0 1100 300">${MALERI()}</svg>` + (lys.length ? FELT.map(([x, b], i) => lys.includes(i) ? "" : `<rect x="${x + 6}" y="6" width="${b}" height="300" fill="#fff" opacity=".68"/>`).join("") : "") + (nr ? FELT.map(([x, b], i) => (i ? `<path d="M${x + 6} 316V348" stroke="var(--ink)" stroke-width="2" opacity=".5"/>` : "") + F.tx(x + 6 + b / 2, 346, String(i + 1), { s: 36 })).join("") : ""), { alt: "Et langt veggmaleri med ni mennesker. Fra venstre: to fiskere i en båt, to kvinner på en brygge, en mann med hatt bak en åpen bok, en mann foran et seilskip, en mann og et barn på en kai foran et hus med buer, og en person foran et hvitt skolehus.", maks }),
  // Utsnitt av havna (felt 5). nr: viser fem nummererte detaljer
  havn: ({ nr = false, maks = 420 } = {}) => F.svg(nr ? 250 : 182, 262, `<rect width="${nr ? 250 : 182}" height="262" fill="none"/><svg x="6" y="6" width="170" height="250" viewBox="0 0 170 250"><rect width="170" height="250" fill="${MAL.krem}"/>${HAVN()}</svg><rect x="4" y="4" width="174" height="254" fill="none" stroke="${MAL.mork}" stroke-width="4"/>` + (nr ? [["1", 142, 104, 84, "Trær"], ["2", 140, 158, 126, "Hus"], ["3", 162, 176, 166, "Åser"], ["4", 146, 214, 208, "Klær"], ["5", 50, 245, 250, "Last"]].map(([n, x, y, Y, t]) => `<path d="M${x + 6} ${y}L190 ${Y}" stroke="var(--ink)" stroke-width="1.6"/><circle cx="${x + 6}" cy="${y}" r="3.5" fill="var(--ink)"/>` + F.tx(194, Y + 5, n + " " + t, { s: 15, a: "start" })).join("") : ""), { alt: "Utsnitt av maleriet: en kai med tønner, et gult hus med fire buer, avrundede åser og to trær bak taket. En mann med hatt ser mot venstre. Et barn ser rett på oss.", maks }),
  // Aulaen på forsiden: veggen, scenen og tre elever sett bakfra
  aula: () => F.svg(760, 560, `<rect width="760" height="560" fill="#e9e4da"/><path d="M0 392H760V560H0Z" fill="#b98f5e"/>` + [0, 1, 2, 3, 4, 5, 6].map(i => `<path d="M${380 + (i - 3) * 60} 392L${380 + (i - 3) * 210} 560" stroke="#8f6a40" stroke-width="2"/>`).join("") + `<path d="M0 366H760V398H0Z" fill="#7d5a35"/><svg x="14" y="112" width="732" height="200" viewBox="0 0 1100 300">${MALERI()}</svg><rect x="14" y="112" width="732" height="200" fill="none" stroke="${MAL.mork}" stroke-width="5"/>` + [[120, 0], [380, 0], [640, 0]].map(([x]) => `<path d="M${x} 0V40" stroke="${MAL.mork}" stroke-width="3"/><path d="M${x - 34} 62Q${x} 20 ${x + 34} 62Z" fill="${MAL.mork}"/><path d="M${x - 24} 64H${x + 24}L${x + 90} 112H${x - 90}Z" fill="#fff6d8" opacity=".55"/>`).join("") + [[300, 118, "#3b4a63", "#b98a4b"], [384, 132, "#8a3f2b", "#1d1512"], [462, 122, "#4d6b52", "#5a3420"]].map(([x, h, f, har]) => { const y = 526; return `<ellipse cx="${x}" cy="${y}" rx="34" ry="7" fill="#000" opacity=".18"/><path d="M${x - 12} ${y}V${y - h * .42}M${x + 12} ${y}V${y - h * .42}" stroke="#20262e" stroke-width="13" stroke-linecap="round"/><path d="M${x - 24} ${y - h * .34}V${y - h * .7}Q${x} ${y - h * .84} ${x + 24} ${y - h * .7}V${y - h * .34}Z" fill="${f}"/><circle cx="${x}" cy="${y - h * .92}" r="15" fill="${har}"/>`; }).join(""), { alt: "Tre elever står i en aula og ser opp på et langt veggmaleri.", maks: 900 }),
  // En side i en gammel regnskapsbok. rader: [dato, post, beløp]. lys: raden som fremheves
  hovedbok: (rader, { tittel = "", side = "", lys = -1, malt = false } = {}) => { const h = 40, H0 = 66 + rader.length * h, blekk = malt ? MAL.mork : "#3a2614", sk = ` font-style="italic"`, t = (x, y, s, q, a = "start") => `<text x="${x}" y="${y}" font-size="${s}" font-weight="600" text-anchor="${a}" fill="${blekk}"${sk} style="font-family:Georgia,'Times New Roman',serif">${q}</text>`;
    return F.svg(640, H0, `<rect x="3" y="3" width="634" height="${H0 - 6}" fill="${malt ? "#fbf4e2" : "#f3e6c8"}" stroke="${blekk}" stroke-width="${malt ? 5 : 2}"/>` + t(20, 38, 22, tittel) + t(620, 38, 20, side, "end") + `<path d="M12 54H628M120 54V${H0 - 12}M488 54V${H0 - 12}" stroke="${blekk}" stroke-width="1.6"/>` + rader.map((r, i) => (i === lys ? `<rect x="10" y="${60 + i * h}" width="620" height="${h - 4}" fill="#e8a83c" opacity=".38"/>` : "") + t(18, 86 + i * h, 20, r[0]) + t(130, 86 + i * h, 20, r[1]) + t(620, 86 + i * h, 20, r[2], "end") + `<path d="M12 ${97 + i * h}H628" stroke="${blekk}" stroke-width=".7" opacity=".45"/>`).join(""), { alt: `${malt ? "Den malte boka" : "Regnskapsboka"}. ${tittel}, ${side}. ` + rader.map(r => r.join(" ")).join(". "), maks: 640 }); },
  BOK41: [["1787", "Kobber, Lærred, Krudt til Guinea", "udg. 910 Rdl."], ["3 Marts", "1 Qvinde, omtr. 20 Aar, Christiansted", "indt. 240 Rdl."], ["3 Marts", "1 Dreng, omtr. 12 Aar, samme Sted", "indt. 150 Rdl."], ["9 April", "14 Fade Sukker, kiøbt", "udg. 610 Rdl."], ["Juli", "Sukkeret, solgt i Kiøbenhavn", "indt. 980 Rdl."]],
  // Liggende søyler med lange navn: [[navn, verdi, farge], …]
  liggende: (rader, { enhet = "", alt = "", nb = 250 } = {}) => { const m = Math.max(...rader.map(r => r[1])); return F.svg(640, rader.length * 40 + 8, rader.map(([n, v, f], i) => { const y = 6 + i * 40, w = v / m * (540 - nb); return F.tx(nb - 12, y + 23, n, { s: 18, a: "end", v: 500 }) + `<rect x="${nb}" y="${y}" width="${rd(w)}" height="32" fill="${f || FARGE.bla}" stroke="var(--ink)" stroke-width="1.8"/>` + F.tx(rd(nb + w + 10), y + 23, tall(v) + enhet, { s: 18, a: "start" }); }).join(""), { alt: alt || rader.map(r => r[0] + " " + r[1] + enhet).join(", "), maks: 620 }); },
  // Lyst papir bak en figur i en rad, så fargene holder også i mørkt tema
  papir: (b, h, innhold, o) => F.svg(b, h, `<rect width="${b}" height="${h}" rx="8" fill="#fffdf8"/><g style="--ink:#1d1a24">${innhold}</g>`, o),
  // Klimadiagram: temperatur som rød linje, nedbør som blå søyler
  klima: (navn, t, n, { maks = 330, nmaks = 300 } = {}) => { const X = i => 46 + (i + .5) * 22.4, YT = v => 150 - v * 3.1, YN = v => 212 - v * (180 / nmaks); // −20 til 40 °C, 0 til nmaks mm
    return H.papir(360, 262, [-20, -10, 0, 10, 20, 30, 40].map(v => `<path d="M46 ${YT(v)}H315" stroke="var(--ink)" stroke-width="${v ? .7 : 1.8}" opacity="${v ? .3 : .9}"/>` + F.tx(41, YT(v) + 5, v < 0 ? "−" + -v : String(v), { s: 14, a: "end", f: "#b3261e" })).join("") + n.map((v, i) => `<rect x="${rd(X(i) - 8)}" y="${rd(YN(v))}" width="16" height="${rd(212 - YN(v))}" fill="#5b96d6" opacity=".85"/>`).join("") + [0, 100, 200, 300].filter(v => v <= nmaks).map(v => F.tx(320, YN(v) + 5, String(v), { s: 14, a: "start", f: "#1f5fa8" })).join("") + `<path d="M${t.map((v, i) => rd(X(i)) + " " + rd(YT(v))).join("L")}" fill="none" stroke="#b3261e" stroke-width="3.4" stroke-linejoin="round"/>` + "JFMAMJJASOND".split("").map((m, i) => F.tx(X(i), 231, m, { s: 14 })).join("") + F.tx(41, 17, "°C", { s: 14, a: "end", f: "#b3261e" }) + F.tx(320, 17, "mm", { s: 14, a: "start", f: "#1f5fa8" }) + F.tx(180, 254, navn, { s: 17 }), { alt: `Klimadiagram${navn ? " for " + navn : ""}. Temperatur fra ${tall(Math.min(...t))} til ${tall(Math.max(...t))} grader. Nedbør i året: ${Math.round(n.reduce((a, b) => a + b, 0) / 10) * 10} mm.`, maks }); },
  utkast: (nr, tekst) => ({ les: "Høringsuttalelsen, avsnitt " + nr, tekst })
};
const ORDLISTA = {
  "aktør": "en person, gruppe eller organisasjon som har interesser i en sak",
  "algoritme": "en oppskrift som en datamaskin følger, for eksempel for å velge hva du får se",
  "andrehåndskilde": "en kilde som bygger på andre kilder",
  "anke": "be en høyere domstol prøve saken på nytt",
  "anonymisere": "fjerne alt som kan vise hvem opplysninger gjelder",
  "argument": "en påstand med en begrunnelse",
  "avdrag": "den delen av et lån du betaler tilbake hver gang",
  "befolkningspyramide": "et diagram som viser hvor mange det er i hver aldersgruppe",
  "belegg": "fakta, tall eller kilder som støtter en begrunnelse",
  "beretning": "det en kilde forteller, i motsetning til hva den er et spor etter",
  "budsjett": "en plan for penger inn og penger ut",
  "demografi": "læren om befolkninger: hvor mange, hvor gamle og hvor de bor",
  "demokrati": "folkestyre",
  "digitale spor": "opplysninger som blir igjen etter deg når du bruker nett, telefon og kort",
  "diskriminering": "å behandle noen dårligere på grunn av for eksempel hudfarge, kjønn, tro eller funksjonsnedsettelse",
  "drøfte": "se en sak fra flere sider, veie argumentene og komme fram til et begrunnet standpunkt",
  "enevelde": "styreform der kongen har all makt",
  "erosjon": "at vann, is og vind sliter på landskapet og frakter løsmasser bort",
  "fagforening": "en organisasjon der arbeidere går sammen om å forhandle",
  "feilkilde": "noe som kan gjøre resultatet av en undersøkelse galt",
  "folkemord": "handlinger som blir gjort for å utrydde en folkegruppe, helt eller delvis",
  "folkesuverenitet": "at makten i en stat kommer fra folket",
  "fordom": "å dømme noen på forhånd ut fra gruppen de tilhører",
  "fruktbarhet": "hvor mange barn hver kvinne får i gjennomsnitt",
  "førstehåndskilde": "en kilde fra noen som var til stede, eller fra tiden det gjelder",
  "gyldig": "at undersøkelsen faktisk måler det den skal måle",
  "historiebruk": "å bruke fortiden til å oppnå noe i nåtiden",
  "hypotese": "en begrunnet gjetning som kan vise seg å være gal",
  "høring": "at alle som vil, kan si hva de mener før noe blir vedtatt",
  "identitet": "hvem du er, både slik du ser deg selv, og slik andre ser deg",
  "imperialisme": "at en stat skaffer seg makt over andre land og folk",
  "industrielle revolusjonen": "overgangen fra håndarbeid til maskiner og fabrikker, som begynte i Storbritannia på 1700-tallet",
  "inflasjon": "at prisene stiger over tid, slik at pengene blir mindre verdt",
  "innsyn": "å få se dokumenter eller få vite hvilke opplysninger noen har om deg",
  "kapital": "penger, maskiner og bygninger som blir brukt til å tjene mer",
  "kjøpekraft": "hvor mye du får kjøpt for lønna di",
  "klima": "gjennomsnittet av været på et sted over tretti år",
  "koalisjon": "partier som styrer sammen",
  "koloni": "et område som blir styrt av en annen stat",
  "konfliktrådet": "et statlig tilbud der partene i en sak møtes med en megler",
  "konsesjonslover": "lovene som fra tidlig på 1900-tallet bestemte hvem som fikk bygge ut fossene, og på hvilke vilkår",
  "kriminell lavalder": "alderen du må være for å kunne bli straffet. I Norge er den 15 år i 2026",
  "kvalitativ metode": "å gå i dybden hos noen få, for eksempel med intervjuer",
  "kvantitativ metode": "å samle inn noe som kan telles, fra mange",
  "levestandard": "hva du har råd til av varer og tjenester",
  "levning": "en kilde brukt som et spor etter tiden den ble laget i",
  "livskvalitet": "hvordan du har det og opplever livet",
  "lobbyist": "en som arbeider for å påvirke politikere på vegne av noen",
  "maktfordeling": "at den lovgivende, utøvende og dømmende makten er delt mellom flere",
  "metadata": "opplysninger om en fil, som tid og sted for et bilde",
  "mindretallsregjering": "en regjering av partier som ikke har flertall på Stortinget",
  "mistillit": "et vedtak i Stortinget som gjør at regjeringen eller en statsråd må gå av",
  "morene": "løsmasser som en isbre har skjøvet eller fraktet med seg",
  "nasjonale minoriteter": "fem folkegrupper med lang historie i Norge: jøder, kvener/norskfinner, rom, romanifolk/tatere og skogfinner",
  "norm": "en uskreven regel for hvordan man skal oppføre seg",
  "opphavsrett": "retten til å bestemme over noe du har laget",
  "opplysningstiden": "tid på 1700-tallet da mange mente at fornuft og kunnskap skulle styre samfunnet",
  "personvern": "retten til å ha kontroll over opplysninger om deg selv",
  "plantasje": "en stor gård som dyrker én vekst for salg",
  "problemstilling": "spørsmålet en undersøkelse skal svare på",
  "profilering": "å sette sammen spor for å gjette hvem du er, og hva du kommer til å gjøre",
  "prosentpoeng": "forskjellen mellom to prosenttall",
  "rente": "prisen for å bruke andres penger",
  "representativt": "at vi velger noen til å styre på våre vegne",
  "rettssikkerhet": "at alle blir behandlet likt, etter kjente lover, av uavhengige domstoler",
  "revolusjon": "en rask og grunnleggende endring av et samfunn",
  "rolle": "det andre forventer av deg i en bestemt sammenheng",
  "samtykke": "et frivillig ja som kan trekkes tilbake",
  "sanksjon": "en reaksjon på det noen gjør. Den kan være straff eller belønning",
  "sivil ulydighet": "å bryte en lov åpent og uten vold fordi man mener at den er urett",
  "sosialisering": "hvordan vi lærer normene og verdiene i samfunnet rundt oss",
  "stereotypi": "et forenklet bilde av hvordan alle i en gruppe er",
  "trekanthandelen": "handelen mellom Europa, Afrika og Amerika, der mennesker ble solgt som slaver",
  "urbanisering": "at en større del av folket bor i byer",
  "urfolk": "et folk som bodde i området før dagens stat ble til",
  "utvalg": "dem du undersøker når du ikke kan spørre alle",
  "velferdssamfunn": "et samfunn der fellesskapet hjelper alle som trenger det",
  "økonomisk sone": "havområdet ut til 200 nautiske mil, der staten styrer over fisk og andre ressurser",
  "åndsverk": "noe skapende som et menneske har laget"
};
const { vegg } = H;
// Arbeidsgangen i en undersøkelse, som en sirkel
const arbeidsgang = () => { const L6 = [["Problemstilling", 320, 34, LYS.gul], ["Hypotese", 540, 104, LYS.bla], ["Metode og utvalg", 540, 204, LYS.bla], ["Samle data", 320, 274, LYS.gronn], ["Analysere", 100, 204, LYS.gronn], ["Konklusjon", 100, 104, LYS.lilla]];
  return F.svg(640, 310, pil(416, 44, 462, 74) + pil(540, 132, 540, 178) + pil(462, 234, 416, 264) + pil(224, 264, 178, 234) + pil(100, 176, 100, 130) + pil(178, 74, 224, 44) + L6.map(([t, x, y, f]) => kasse(x - 92, y - 26, 184, 52, t, { f, s: 19 })).join("") + tl(320, 154, ["Ofte må du et", "steg tilbake"], { s: 18, v: 500 }), { alt: "En sirkel med seks steg: problemstilling, hypotese, metode og utvalg, samle data, analysere og konklusjon. Fra konklusjonen går det en pil tilbake til problemstillingen.", maks: 620 }); };
// Kilder som peker på det samme spørsmålet
const trekant = () => F.svg(640, 250, pil(196, 66, 262, 104) + pil(444, 66, 378, 104) + pil(320, 200, 320, 158) + kasse(230, 104, 180, 54, ["Hva hendte ved", "åpningen i 1957?"], { f: LYS.gul, s: 17 }) + kasse(10, 14, 190, 66, ["Avisa,", "to dager etter"], { f: LYS.bla }) + kasse(440, 14, 190, 66, ["Farmor,", "69 år etter"], { f: LYS.gronn }) + kasse(225, 200, 190, 44, ["En tredje kilde?"], { f: "var(--kort)" }), { alt: "Avisa og farmoren til Kasper peker begge på spørsmålet om hva som hendte ved åpningen i 1957. Et tredje felt er merket: en tredje kilde?", maks: 560 });
// Et argument og delene det består av
const argument = () => F.svg(640, 236, kasse(20, 12, 600, 50, "Påstand: Fartsgrensen forbi skolen bør være 30.", { f: LYS.gul, s: 20 }) + pil(320, 94, 320, 64) + kasse(20, 94, 600, 50, "Begrunnelse: Bilene stopper på kortere vei i lav fart.", { f: LYS.bla, s: 20 }) + pil(320, 176, 320, 146) + kasse(20, 176, 600, 50, "Belegg: Bremselengden i en tabell fra veivesenet.", { f: LYS.gronn, s: 20 }), { alt: "Tre bokser bygd oppå hverandre. Nederst belegg, i midten begrunnelse, øverst påstand.", maks: 600 });

// To søyler med valgfri start på aksen (35 og 38 prosent)
const akse = (fra, til) => { const Y = v => 190 - (v - fra) / (til - fra) * 160, st = til - fra > 10 ? 10 : 1; let r = ""; for (let v = fra; v <= til; v += st) r += `<path d="M56 ${rd(Y(v))}H290" stroke="var(--ink)" stroke-width="${v === fra ? 2 : .7}" opacity="${v === fra ? 1 : .35}"/>` + F.tx(48, Y(v) + 6, v + " %", { s: 15, a: "end", v: 500 }); return F.svg(300, 224, r + [["september", 35, 80], ["oktober", 38, 190]].map(([n, v, x]) => `<rect x="${x}" y="${rd(Y(v))}" width="70" height="${rd(190 - Y(v))}" fill="${FARGE.bla}"/>` + F.tx(x + 35, 214, n, { s: 17 })).join(""), { alt: `To søyler, 35 prosent i september og 38 prosent i oktober. Aksen begynner på ${fra} prosent.`, maks: 300 }); };

// Avkrysningsliste til sammendraget
const sjekkliste = () => { const L = ["Spørsmålet er åpent, avgrenset og mulig å undersøke", "Hypotesen kan vise seg å være gal", "Utvalget ligner på alle vi vil si noe om", "Hver kilde er vurdert med TONE", "Vi har minst to kilder som ikke bygger på hverandre", "Vi har sagt hvem vi ikke har hørt fra", "Figurene har tittel, akser, antall, tid og kilde", "Motsiden har fått sitt beste argument", "Vi sier hva vi ikke vet"]; return F.svg(640, 52 + L.length * 40, F.tx(14, 28, "Før du leverer en undersøkelse", { s: 22, a: "start" }) + L.map((t, i) => `<rect x="14" y="${50 + i * 40}" width="26" height="26" rx="4" fill="#fff" stroke="var(--ink)" stroke-width="2.4"/>` + F.tx(54, 70 + i * 40, t, { s: 19, a: "start", v: 500 })).join(""), { alt: "Sjekkliste før du leverer en undersøkelse: " + L.join(". ") + ".", maks: 620 }); };

bok("samfunn-8", {
  navn: "Samfunnsfag 8", under: "Veggen", h: H,
  fag: ["samfunn"], trinn: 8, sett: ["samfunn-10"], tegn: ["jord"],
  om: "I aulaen på Alkevåg ungdomsskole henger det et elleve meter langt veggmaleri fra 1957. Nå vil kommunen male over det. Tre elever i 8. klasse har elleve uker på seg til å finne ut hva som egentlig er på veggen, og hva de mener om det.\n\nSpørsmålene deres er de samme som samfunnsfaget stiller: Hvordan vet vi det? Hvem tjente på det, og hvem tapte? Hvem bestemmer? Underveis handler boka om metode, kilder og drøfting, om opplysningstid og revolusjoner, om 1814, fabrikker, slavehandel og kolonier, om landformer, klima, folketall og næringer, om demokrati og lov, og om identitet, penger og digitale spor.\n\nBoka har oppgaver på fem nivåer, mønstersvar, fasit og ordliste. Tallene er fra 2025 og 2026.",
  forside: () => H.aula(),
  ord: ORDLISTA
}, () => [

/* ==================== 1 UNDERSØKE SAMFUNNET ==================== */
{
  navn: "Undersøke samfunnet",
  f: vegg(),
  laer: ["Lage en problemstilling og velge en metode som passer", "Vurdere hvor gyldig og relevant et funn er", "Vurdere kilder, og legge merke til hvem du ikke hører fra", "Forklare hvordan bilder av fortiden påvirker hva folk tenker og gjør", "Drøfte en sak uten å lure verken leseren eller deg selv"],
  inn: [
    `Brevet til elevene ved Alkevåg ungdomsskole kom mandag 14. september 2026. Det var på én side, og det viktigste sto i tredje avsnitt.`,
    { f: F.kilde("Aulaen ved Alkevåg ungdomsskole skal pusses opp våren 2027. Kommunedirektøren foreslår at veggmaleriet fra 1957 males over. Maleriet trenger rengjøring, og motivet blir oppfattet som gammeldags.\n\nAlle kan uttale seg i saken. Frist for å sende inn høringsuttalelse er fredag 27. november 2026. Kommunestyret avgjør saken onsdag 16. desember 2026.", { slag: "Fra et høringsbrev", hvem: "Alkevåg kommune", naar: "14. september 2026", tenkt: true }) },
    `Maleriet er det du ser øverst i kapitlet. Det er elleve meter langt og tre meter høyt, og det dekker hele veggen over scenen. Elevene i 8. klasse hadde sittet under det på skolens åpningsdag fire uker tidligere, og de fleste kunne ikke si hva det forestilte. «Noe med en båt», sa Kasper.

    Læreren deres, Sunniva, skrev ett spørsmål på tavla: *Bør kommunen male over veggen?* Så satte hun strek under og skrev til: *Hva må dere vite før dere kan svare?*

    Tre elever tok på seg å skrive en uttalelse på vegne av klassen. **Ylva** hadde en mening allerede. **Kasper** har en farmor som gikk på skolen i 1957. **Idris** ville vite hva som sto i boka midt på bildet, og det var det ingen som kunne svare på. Den er åpen, og det er skrift i den, men fra gulvet ser skriften bare ut som små streker.`,
    { gjor: "Se på maleriet i to minutter før du leser videre. Skriv ned ti ting du *ser*, uten å tolke dem. «En mann med hatt» er en observasjon. «En rik mann» er en tolkning. Hvor ser de ni menneskene? Er det noen som skiller seg ut?", navn: "Se først" },
    { visste: "Alkevåg, veggmaleriet og alle menneskene i denne saken er funnet på, og kildene som gjelder saken, er merket «laget for øving». Alt annet er ekte: historien, landene, lovene, tallene og menneskene boka ellers forteller om. Saken kunne ha skjedd. Reglene som gjelder for den i boka, er de samme som ville ha gjeldt i virkeligheten i desember 2026.", navn: "Hva er sant?" },
    { regel: "Fagord er **uthevet** første gang de brukes, og de viktigste står også i ordlista bakerst. Spørsmål midt i teksten har nummer, og svaret står i fasiten. På nivåene Sterk og Ekspert holder det sjelden å finne svaret i teksten. Der må du forklare, sammenligne, lage noe eller finne feil. I mange av de oppgavene finnes det flere gode svar, og fasiten sier hva et godt svar har med.", navn: "Når du arbeider med boka" }
  ],
  del: [
  /* ---------- 1A ---------- */
  { navn: "Spørsmål som kan besvares", ferd: ["sf8-metode"], km: "KM14698", antall: [1, 1, 1, 1, 1], inn: [
    `Ylva begynte samme dag. I storefri gikk hun rundt med et ark og spurte 26 elever: «Synes du ikke det er trist hvis de maler over det fine gamle maleriet vårt?» 24 svarte ja.

    «Da er det bevist», sa hun. «92 prosent er imot.»

    «Hvem spurte du?» sa Idris.

    «De som satt i aulaen. Altså vennene mine.»

    Det er to feil her, og begge er vanlige. Den ene ligger i spørsmålet, den andre i hvem som fikk det.`,
    `### Fra tema til problemstilling
    «Veggmaleriet» er et tema. Et tema kan man lese om i det uendelige. En **problemstilling** er et spørsmål som er så presist at du vet når du har svart på det. En god problemstilling er

    - **åpen:** svaret er ikke bestemt på forhånd
    - **avgrenset:** den sier hvem, hvor og når
    - **mulig å undersøke** med den tiden og de kildene du har

    «Er veggen fin?» kan ikke besvares med en undersøkelse, bare med en smak. «Hva mener folk?» er for vidt. «Hvor mange av elevene ved Alkevåg ungdomsskole vil beholde veggmaleriet, og hvilke grunner gir de?» går an å svare på.

    Mange lager også en **hypotese**, en begrunnet gjetning om hva svaret blir. Den skal være mulig å motbevise. Ylva skrev: «De fleste vil beholde maleriet.» Viser undersøkelsen noe annet, er det ikke et nederlag. Det er hele grunnen til å undersøke.`,
    { f: arbeidsgang(), t: "Arbeidsgangen i en undersøkelse. Konklusjonen gir nesten alltid et nytt spørsmål." },
    `### To slags metoder
    En **metode** er en planmessig måte å skaffe kunnskap på. I samfunnsfag skiller vi mellom to hovedtyper. **Kvantitative** metoder gir tall om mange. **Kvalitative** metoder går i dybden på få.`,
    { tab: [["", "Kvantitativ", "Kvalitativ"], ["Spør om", "hvor mange, hvor ofte, hvor mye", "hvorfor, hvordan, hva det betyr"], ["Eksempler", "spørreskjema, telling, statistikk", "intervju, feltarbeid, tolking av tekst og bilde"], ["Styrke", "kan si noe om mange", "kan forklare og overraske"], ["Svakhet", "vet lite om grunnene", "kan ikke si hvor vanlig noe er"]], t: "Metodene utfyller hverandre. Tallene forteller at noe er slik, samtalene kan fortelle hvorfor." },
    `**Observasjon** kan være begge deler. Teller du hvor mange som ser opp på veggen når de går forbi, er det kvantitativt. Beskriver du hva to elever gjør og sier foran den, er det kvalitativt.

    ### Hvem har du egentlig spurt?
    Alle du vil si noe om, kalles **populasjonen**. For Ylva er det de 312 elevene ved skolen. Dem du faktisk spør, er **utvalget**. Skal utvalget kunne stå for alle, må det ligne på dem. Den sikreste måten er å trekke tilfeldig, så alle har samme sjanse til å bli med. Vennene dine er det motsatte av tilfeldig.

    Et stort utvalg hjelper ikke hvis det er skjevt. Det finnes et berømt bevis for det.`,
    { eks: "I 1936 sendte det amerikanske bladet *Literary Digest* ut ti millioner spørreskjemaer før presidentvalget. Nesten 2,4 millioner svarte, og bladet spådde at Alf Landon ville slå Franklin D. Roosevelt klart. Roosevelt vant i 46 av 48 delstater. Hva gikk galt?", los: ["*Hvem fikk skjemaet?* Adressene kom blant annet fra lister over folk som eide bil eller telefon. Midt i en økonomisk krise var det de som hadde det best, og de stemte oftere på Landon.", "*Hvem svarte?* Bare en av fire sendte skjemaet tilbake. De som var misfornøyde med Roosevelt, var ivrigere til å svare.", "*Konklusjon:* 2,4 millioner svar ble slått av et langt mindre utvalg som var satt sammen riktig. Skjevheten forsvinner ikke når du spør flere. Du blir bare sikrere på noe som er galt.", "*Hvor stor var feilen?* Etter bladets tall skulle Roosevelt få 43 prosent av stemmene som gikk til en av de to. Han fikk 62. Forskjellen mellom to prosentandeler måles i **prosentpoeng**, og her er den 19."] },
    `### Feilkilder
    En **feilkilde** er noe som kan gjøre resultatet galt. Skjevt utvalg er én. Her er tre til:

    - **Ledende spørsmål.** «Synes du ikke det er trist …» forteller hva du skal svare. Nøytralt: «Bør veggmaleriet bevares, males over, eller har du ingen mening?»
    - **Den som spør, påvirker.** Folk svarer gjerne det de tror du vil høre, særlig når de kjenner deg.
    - **Uklare ord.** «Bruker du mye tid på mobilen?» Hva er mye?

    ### Gyldig og relevant
    Et funn er **gyldig** når du virkelig har målt det du sier at du har målt. Et funn er **relevant** når det har betydning for akkurat det du spurte om. Teller du hvor mange som *ser* på veggen, har du et tall som kan være helt riktig. Men det er ikke gyldig som mål på hvor mange som *liker* den, for man kan godt se på noe man misliker.

    Klassen gjorde undersøkelsen på nytt. De trakk 60 navn av de 312 fra klasselistene med en tilfeldighetsgenerator, og brukte det nøytrale spørsmålet. Navnene ble ikke skrevet på svarene, for i samfunnsfag er regelen at folk skal vite hva de er med på, kunne si nei og ikke bli gjenkjent etterpå.`,
    { f: F.soyler([["Bevare", 21, FARGE.bla], ["Male over", 14, FARGE.oransje], ["Har ingen\nmening", 25, FARGE.graa]], { over: true, b: 420, h: 210 }), t: "Svarene fra 60 tilfeldig valgte elever ved Alkevåg ungdomsskole, september 2026 (oppdiktet)." },
    { tenk: "Ylva hadde hypotesen «De fleste vil beholde maleriet». Stemmer den? Vær nøye med ordet «de fleste».", svar: "Nei. 21 av 60 er 35 prosent. Det er flere enn de 14 som vil male over (23 prosent), men ikke de fleste. Den største gruppa er de 25 (42 prosent) som ikke har noen mening. Man kan si at flere vil bevare enn male over." },
    `Ylva så lenge på den grå søyla. «25 stykker har ikke noen mening om en vegg de ser hver dag», sa hun. «Kanskje det er det vi burde finne ut noe om.» Det var et bedre spørsmål enn det hun startet med.`,
    { regel: "Lag en åpen og avgrenset problemstilling. Velg tall når du vil vite hvor mange, og samtaler når du vil vite hvorfor. Spør et utvalg som ligner på dem du vil si noe om, still nøytrale spørsmål, og si selv hva som kan ha gått galt." }
  ], oppg: [
    { grad: 1, sp: "Hva er populasjonen, og hva er utvalget? «En avis ringer 1000 tilfeldige velgere for å finne ut hva folk med stemmerett i Norge mener.»", svar: "Populasjonen er alle med stemmerett i Norge. Utvalget er de 1000 som blir ringt." },
    { grad: 2, sp: "Gjør de ledende spørsmålene nøytrale: a) «Er du ikke enig i at skolematen er dårlig?» b) «Hvor irriterende er det med lekser?»", svar: "For eksempel: a) Hva synes du om skolematen? (svært god, god, middels, dårlig, svært dårlig). b) Hva mener du om mengden lekser? (for mye, passe, for lite)." },
    { grad: 3, sp: "Kvantitativ eller kvalitativ? Velg metode og begrunn. a) Hvorfor slutter noen på fotball når de er 14 år? b) Hvor mange sykler til skolen? c) Har elevene ved skolen din nok søvn?", svar: "a) Kvalitativ, for eksempel intervju, for du spør om grunner du kanskje ikke har tenkt på selv. b) Kvantitativ: telling. c) Kvantitativ hvis du vil vite hvor mange som sover hvor lenge. Gjerne noen intervjuer i tillegg for å forstå hvorfor." },
    { grad: 4, sp: "En nettbutikk skriver: «98 prosent av kundene våre er fornøyde!» Tallet kommer fra kunder som har skrevet en anmeldelse. Forklar to grunner til at tallet kan være helt riktig og likevel villedende.", svar: "For eksempel: De som svarer, har valgt det selv. Misfornøyde kunder kan ha sluttet å handle der og blir aldri spurt. Butikken kan ha sendt spørsmålet bare til dem som ikke har returnert varer, eller fjernet dårlige anmeldelser. Vi får heller ikke vite hvor mange som svarte." },
    { grad: 5, sp: "Lag en undersøkelse om noe ved din egen skole. Skriv a) en problemstilling, b) en hypotese som kan motbevises, c) metode og utvalg, d) to feilkilder og hva du vil gjøre med dem.", svar: "Et godt svar har en avgrenset problemstilling (hvem, hvor, når), en hypotese som kan vise seg å være gal, et utvalg som ligner på alle du vil si noe om, og et tiltak mot hver feilkilde. Eksempel: a) Hvor ofte spiser elevene på 8. trinn frokost på skoledager i januar? b) Minst tre av fire spiser frokost fire dager eller mer i uka. c) Spørreskjema uten navn til 40 elever trukket fra klasselistene. d) Folk husker feil: spør om dagen i dag og i går, ikke om «vanligvis». Noen vil gi «riktig» svar: gjør skjemaet anonymt." }
  ] },
  /* ---------- 1B ---------- */
  { navn: "Hvem sier det, og hvordan vet de det?", ferd: ["sf8-kilder"], km: "KM14701", antall: [1, 1, 1, 1, 1], inn: [
    `Kasper fant utklippet i en skoeske hos farmoren sin, Bjørg. Hun var åtte år da maleriet ble vist fram, og hadde sunget i barnekoret.`,
    { f: F.kilde("Lørdag ettermiddag ble veggmaleriet i skolens nye aula avduket. Det viser byens liv og handel i eldre tid, med kjøpmann og skipsreder Engelbret Rafn (1751–1822) i midten. Skolestyrets formann kalte bildet «en verdig fremstilling av byens velgjører» og minnet om at Rafn i 1811 ga 500 riksdaler til Alkevågs første skole.\n\nTil høyre på bildet ser man en havn ved Middelhavet, hvor byens tørrfisk ble solgt. Kunstneren, frk. Aslaug Teistnes, var ikke til stede.", { slag: "avis", tittel: "Nytt veggmaleri i skolens aula", hvem: "Alkevåg Avis", naar: "mandag 26. august 1957", tenkt: true }) },
    `Farmor Bjørg leste det gjennom og ga det tilbake. «Det siste er feil», sa hun. «Hun var der. Hun sto ved døra med maling på skoene.»

    Avisa er skrevet to dager etter. Farmor husker 69 år etter. Hvem skal man tro?`,
    { f: trekant(), t: "To kilder som er uenige, er ikke et problem. Det er et sted å begynne." },
    `### Kilder er spor
    En **kilde** er alt som kan gi oss kunnskap: tekster, bilder, tall, gjenstander, intervjuer, landskap. Historikere skiller mellom to måter å bruke dem på.

    Som **beretning** bruker du kilden for det den *forteller*. Avisa forteller at Rafn ga penger til en skole. Som **levning** bruker du kilden som en *rest* av tiden den ble laget i. Da spør du ikke om det avisa sier om Rafn er sant, men hva avisa viser om 1957. Ordene «verdig» og «velgjører» forteller hvordan skolestyret *ville* at Rafn skulle bli husket. Om det er sant, må vi finne ut et annet sted. En kilde kan lyve som beretning og likevel være helt ærlig som levning.

    En **førstehåndskilde** kommer fra noen som var der, eller fra tiden det gjelder. En **andrehåndskilde** bygger på andre kilder, slik denne boka gjør. For åpningen i 1957 er både avisa og farmor førstehåndskilder. For livet til Rafn er avisa andrehånds, for den kom 135 år etter at han døde.`,
    `### TONE
    Når du vurderer en kilde, kan du bruke fire bokstaver:`,
    { tab: [["", "Spør", "Avisa fra 1957"], ["**T**roverdig", "Hvem står bak? Kan de noe om dette?", "Lokalavisa, med en journalist i salen"], ["**O**bjektiv", "Hva vil avsenderen? Hva er mening, hva er fakta?", "Gjengir skolestyrets ros uten å spørre andre"], ["**N**øyaktig", "Er det dato, tall og kilder? Kan det bekreftes?", "Dato, beløp og navn. Men hvor har de det fra?"], ["**E**gnet", "Svarer den på akkurat mitt spørsmål?", "Godt egnet om 1957, dårlig egnet om Rafn"]], t: "En kilde er ikke god eller dårlig i seg selv. Den er god eller dårlig til noe." },
    `At en kilde har en hensikt, betyr ikke at den er ubrukelig. Alle kilder har en hensikt. En reklame er en elendig kilde til hvor god sjampoen er, og en glimrende kilde til hva folk ble lokket med i 1957.

    ### Bekreft med noe annet
    Den beste testen er å finne en kilde til, som ikke bygger på den første. Hvis ti nettsider har kopiert den samme setningen, har du ikke ti kilder. Du har én, med ekko.

    Hvor galt det kan gå når ingen gjør det, viste seg i 1983. Det tyske bladet *Stern* betalte 9,3 millioner mark for det de trodde var Adolf Hitlers dagbøker. Redaksjonen holdt funnet hemmelig og spurte for få eksperter. Kort etter at de første sidene var trykt, undersøkte det tyske riksarkivet papiret, limet og blekket og slo fast at bøkene var laget etter krigen. En forfalsker hadde skrevet dem. Alle i redaksjonen hadde hatt lyst til at de var ekte, og det var den største feilkilden av dem alle.`,
    `### Stemmene som mangler
    Noen etterlater seg mange kilder: konger, prester, kjøpmenn og menn som kunne skrive. Andre etterlater seg nesten ingen, eller bare det andre skrev *om* dem. Fiskerkonene på bryggen i maleriet har ikke skrevet noen brev vi kjenner til.

    Mangel på kilder er ikke det samme som at ingenting skjedde. Derfor hører dette spørsmålet med: **Hvem hører vi ikke fra?** Kilder som bare viser én side, kalles **ensidige**. De kan være sanne ord for ord og likevel gi et skjevt bilde.

    ### Når en maskin velger kildene
    Når du søker eller ruller gjennom en strøm av innlegg, har en **algoritme** alt valgt hva du skal se, og i hvilken rekkefølge. Den gjetter hva som holder på oppmerksomheten din. Søker to personer på det samme, kan de få ulike svar, og ingen av dem får vite hva som ble sortert bort.

    Verktøy med **kunstig intelligens** lager flytende tekst om nesten hva som helst. Teksten bygger på mønstre i det maskinen er trent på, og den kan finne på navn, årstall og bøker som ikke finnes. Behandle svaret som et tips fra en ukjent: Det kan være riktig, men du må finne den egentlige kilden selv.`,
    { feil: "«Farmor var der, så hun har rett. Avisa var bare noe noen skrev.»", rett: "Å ha vært til stede gjør en kilde til førstehånds, ikke til ufeilbarlig. Minner endrer seg hver gang vi forteller dem. Avisa er skrevet to dager etter, men journalisten kan ha stått et annet sted i salen. Begge må sammenlignes med noe mer. Du får vite hvem som hadde rett, men ikke i dette kapitlet." },
    { tenk: "Avisa skriver at Rafn ga 500 riksdaler. Hvilken kilde ville du ha lett etter for å bekrefte det?", svar: "For eksempel regnskapet til skolen eller kommunen fra 1811, et gavebrev, et kirke- eller møtereferat, eller regnskapsboka til Rafn selv. Det må være en kilde fra tiden som ikke er skrevet av etter avisa." },
    { regel: "Spør fire ting om hver kilde: Er den troverdig, objektiv, nøyaktig og egnet? Spør så om to til: Hvem hører vi ikke fra, og hvilken uavhengig kilde kan bekrefte det?", navn: "TONE pluss to" }
  ], oppg: [
    { grad: 1, sp: "Førstehånds eller andrehånds? a) Dagboka til en soldat i 1814. b) Et leksikon om 1814. c) Et bilde du tok i går. d) En podkast der to verter snakker om en bok de har lest.", svar: "a) Førstehånds. b) Andrehånds. c) Førstehånds. d) Andrehånds, hvis du bruker den for å lære om det boka handler om." },
    { grad: 2, sp: "En kokebok fra 1914 inneholder et kapittel om hva hushjelpen skal gjøre. Bruk den a) som beretning, b) som levning. Skriv én setning om hver.", svar: "a) Den forteller hvordan maten skal lages, og hvilke oppgaver hushjelpen hadde. b) Den viser at de som kjøpte kokebøker i 1914, ofte hadde hushjelp, og hvordan man så på arbeidet hennes." },
    { grad: 3, sp: "Du skal finne ut hvordan det var å gå på skole i 1957. Du har a) en lovtekst om skolen, b) et intervju med farmor Bjørg, c) en klasseliste. Hva kan hver av dem fortelle, og hva kan den ikke fortelle?", svar: "a) Loven sier hvordan skolen skulle være, ikke hvordan den var. b) Intervjuet forteller hvordan det kjentes for én person, og hva hun husker 69 år etter. c) Klasselista gir sikre opplysninger om hvor mange og hvem, men ingenting om hvordan det var." },
    { grad: 4, sp: "En venn sender deg dette: «Alle eksperter er enige om at håndskrift gjør deg smartere. Jeg fant det på fem nettsider.» Skriv et vennlig svar der du bruker minst tre begreper fra delkapitlet.", svar: "Et godt svar spør for eksempel hvem ekspertene er (troverdig), om de fem nettsidene bygger på den samme undersøkelsen (uavhengige kilder), hva «smartere» er målt med (nøyaktig, gyldig), og om noen av sidene selger noe (objektiv)." },
    { grad: 5, sp: "Kasper vil skrive: «Kilden er god, for den er fra 1957.» Idris svarer: «God til hva?» Forklar hva Idris mener, og gi ett spørsmål avisutklippet er godt egnet til å svare på, og ett det er dårlig egnet til.", svar: "Idris mener at en kilde bare kan vurderes sammen med et spørsmål. Utklippet er godt egnet til å svare på hva skolestyret ønsket å si med maleriet i 1957, og når det ble avduket. Det er dårlig egnet til å svare på hvordan Rafn tjente pengene sine, eller hva kunstneren selv mente, for ingen av delene er undersøkt, og kunstneren er ikke intervjuet." }
  ] },
  /* ---------- 1C ---------- */
  { navn: "Når fortiden blir til bronse", km: "KM14700", inn: [
    `Søndag 7. juni 2020 la en folkemengde i den engelske byen Bristol et tau rundt halsen på en bronsemann, veltet ham, rullet ham ned til havna og skjøv ham i vannet. Bilder av det gikk verden rundt. Fire dager senere fisket byen ham opp igjen.

    Mannen var Edward Colston. Saken i Bristol er ekte, og Sunniva brukte en hel dobbelttime på den. Også der handlet det om et bilde av en mann som hadde gitt penger til skoler.`,
    { f: F.tidslinje([[1721, "Colston dør", "graa"], [1895, "Statuen", "bla"], [2020, "Den veltes", "rod"]], { b: 640 }), t: "Det gikk 174 år fra Colston døde til han fikk statue, og 125 år til før den falt." },
    `### Fortid og historie er to ting
    **Fortiden** er alt som har hendt. Den er over, og det meste av den er glemt. **Historie** er det vi *forteller* om fortiden, og da må noen velge: hva som er viktig, hvem som får navn, hvor fortellingen begynner. Derfor kan fortiden ligge stille mens historien endrer seg.

    Når fortiden brukes til å oppnå noe i nåtiden, kalles det **historiebruk**. Det finnes i taler 17. mai, i skolebøker, filmer, gatenavn, frimerker og statuer. Historiebruk er ikke galt i seg selv. Men du bør alltid spørre hvem som forteller, når de gjør det, og hva de vil.

    ### Det som sto på sokkelen
    Colston var kjøpmann og ga store summer til skoler, fattighjem, sykehus og kirker i Bristol. På sokkelen sto det:`,
    { f: F.kilde("Reist av innbyggere i Bristol til minne om en av byens mest dydige og kloke sønner, 1895", { slag: "Fra sokkelen på en statue", hvem: "oversatt fra engelsk", naar: "avduket 13. november 1895" }) },
    `Det sto ikke hvor pengene kom fra. I årene 1680–1692 var Colston med i ledelsen av Royal African Company, selskapet som hadde enerett på engelsk handel med Vest-Afrika. I de årene fraktet selskapet etter det forskerne regner med, over 84 000 afrikanske menn, kvinner og barn til slaveri i Amerika.

    Arkivene som viste dette, fantes i 1895 også. Men få lette, og ingen nevnte det på sokkelen. De som reiste statuen, ønsket seg et forbilde på en rik mann som ga til de fattige, i en tid med streiker og uro i byen. Da passet det ikke å nevne resten. Statuen forteller altså mye om 1895, og ganske lite om 1680.

    ### Hvem fikk vondt av den?
    Bristol har mange innbyggere med familie fra Karibia. Mange av dem har forfedre som ble fraktet som slaver, og de gikk forbi statuen på vei til jobb og skole. I flere tiår skrev folk leserinnlegg, laget kunst og samlet underskrifter for å få byen til å fortelle hele historien. I 2018 var et nytt skilt på vei, men partene ble ikke enige om ordlyden. I 2014 hadde en lokalavis spurt leserne: 56 prosent ville beholde statuen, 44 prosent ville ha den bort.

    Så kom sommeren 2020, med store demonstrasjoner mot rasisme i mange land. Etterpå delte byen seg igjen. Noen sa at folkemengden hadde rettet opp en gammel urett. Andre sa at det er farlig når de som roper høyest, avgjør hva som skal stå. Fire personer ble tiltalt for skadeverk og frikjent av en jury i januar 2022.

    Byen satte ned en gruppe historikere og spurte innbyggerne. Nesten 14 000 svarte. Av dem som bodde i Bristol, ville fire av fem ha statuen på museum. Der ligger den nå, med maling og bulker, sammen med plakatene fra demonstrasjonen. Sokkelen står igjen, og i april 2025 fikk den et nytt skilt som nevner både gavene og slavehandelen.`,
    { snakk: "Statuen er nå utstilt liggende, med spraymaling på. Hva forteller den i dag som den ikke fortalte i 1895? Er den fortsatt et minnesmerke over Colston, eller over noe annet?" },
    `### Bilder av fortiden former det vi gjør
    En statue avgjør ikke hva folk mener. Men den sier hver dag, uten ord, hvem som er verdt å se opp til. Det samme gjør skolebøker og filmer. Hvis en gruppe alltid er skurker eller tjenere, eller ikke er med i det hele tatt, setter det spor i hvordan andre ser på dem, og i hvordan de ser på seg selv.

    Det virker også motsatt vei. Fortellinger om folk som har stått sammen og fått til endringer, har gitt andre mot til å gjøre det samme. Slik er historie aldri bare om fortiden.`,
    { regel: "Fortiden er det som hendte. Historie er det vi forteller om den. Et minnesmerke har alltid to historier: den det viser, og den om da det ble laget. Still spørsmål til begge." }
  ], oppg: [
    { grad: 1, sp: "Hva er forskjellen på fortid og historie? Svar med én setning.", svar: "Fortiden er alt som har hendt, historie er det vi velger å fortelle om det." },
    { grad: 2, sp: "Finn tre eksempler på historiebruk i nærmiljøet ditt, for eksempel et gatenavn, et minnesmerke eller navnet på en skole. Hvem eller hva blir husket?", svar: "Egne eksempler. Et godt svar sier hvem eller hva som blir husket, og gjerne når navnet eller minnesmerket ble laget." },
    { grad: 3, sp: "Hvorfor sier vi at statuen av Colston er en bedre kilde til 1895 enn til 1680? Bruk ordet «levning».", svar: "Som levning viser statuen hva de som laget den i 1895, syntes var viktig, og hva de lot være å nevne. Den ble laget 174 år etter at Colston døde, og bygger på det folk da ville huske. Skal vi vite hva han gjorde i 1680, trenger vi kilder fra den tiden." },
    { grad: 4, sp: "I 2014 ville 44 prosent av dem som svarte lokalavisa, fjerne statuen. Etter 2020 ville 80 prosent av dem fra Bristol som svarte byen, ha den på museum. En avis skriver: «Bristol har snudd.» Hvorfor må vi være forsiktige med å si det?", svar: "De to undersøkelsene stilte ikke det samme spørsmålet (fjerne eller beholde, mot hva som skal skje med en statue som alt er veltet), og ble gjort på ulike måter. I begge er det folk som har valgt å svare selv, så utvalget er ikke tilfeldig. Folk kan ha endret mening, men tallene alene viser det ikke." },
    { grad: 5, sp: "Skriv to skilt til den tomme sokkelen i Bristol, hvert på høyst 40 ord. Det ene skal være så nøytralt som mulig. Det andre skal ta tydelig stilling. Forklar etterpå hvilke ord som gjør forskjellen, og om det første egentlig er helt nøytralt.", svar: "Et godt svar har to tekster som bygger på de samme fakta. Det nøytrale bruker for eksempel «ga penger til» og «var med i ledelsen av et selskap som …». Det andre bruker ladede ord som «profitterte», «forbrytelse» eller «velgjører». Helt nøytralt blir det aldri, for noen har valgt hvilke fakta som skal med, og i hvilken rekkefølge." }
  ] },
  /* ---------- 1D ---------- */
  { navn: "Å drøfte uten å jukse", ferd: ["sf8-drofte"], km: "KM14712 KM14715", antall: [1, 1, 1, 1, 1], inn: [
    `Fredag i den første uka leste Kasper opp et utkast. Det var på én setning: «Vi synes veggen skal bli stående, for den er gammel og fin, og alle er enige.»

    Sunniva skrev den på tavla og ba klassen finne alt som ikke holdt. Det tok fire minutter. «Alle» er ikke riktig, for 14 av 60 ville male over. «Fin» er en smak. Og at noe er gammelt, er ikke i seg selv en grunn til å beholde det. Det finnes gamle rørledninger også.`,
    `### Hva et argument er laget av
    En **påstand** er noe du sier er sant eller riktig. Et **argument** er en påstand med en begrunnelse, og de beste har også noe under seg: et **belegg**, altså fakta, tall eller en kilde som holder begrunnelsen oppe.`,
    { f: argument(), t: "Trekk ut den nederste boksen, og de to andre står og vakler." },
    `Et **motargument** taler mot påstanden. Når du svarer på motargumentet og viser hvorfor du likevel står på ditt, kalles det å **tilbakevise** det. Når du innrømmer at det har noe for seg, veier du.

    Å **drøfte** er å se en sak fra flere sider, veie argumentene mot hverandre og komme fram til et standpunkt som er begrunnet. Det er ikke det samme som å liste opp fordeler og ulemper. Vekten er det viktigste: *Hvor mye* betyr hvert argument, *for hvem*, og hva er grunnen til at du mener det?

    ### Hvem mener hva, og hvorfor?
    I nesten alle saker finnes det **aktører**: personer, grupper og organisasjoner som har interesser i saken. De ser ulike ting fordi de står ulike steder. Rektor i Alkevåg må tenke på budsjettet. Den som skal vaske veggen, tenker på arbeidet. De som har familie med på bildet, tenker på minnet. En god drøfting spør hva hver av dem har å vinne eller tape, uten å anta at de lyver av den grunn.

    ### To besvarelser av samme oppgave
    Klassen fikk oppgaven: *Drøft om statuen av Edward Colston burde ha blitt satt tilbake på sokkelen.* Her er to svar.`,
    { les: "Middels besvarelse", tekst: `Jeg mener at statuen ikke burde settes tilbake. Colston var med på slavehandel, og det er helt forferdelig. Noen sier at man ikke kan slette historien. Men det er feil, for alle skjønner jo at slaveri er galt. Man kan heller ikke bare rive ting man ikke liker. Statuen burde altså ikke settes tilbake.` },
    { les: "God besvarelse", tekst: `Det sterkeste argumentet mot å sette statuen tilbake er hva en sokkel betyr. Midt i byen forteller den hvem byen er stolt av, og sokkelen fra 1895 kaller Colston en av byens «mest dydige» sønner. I årene han satt i ledelsen av Royal African Company, fraktet selskapet over 84 000 mennesker til slaveri. Å sette ham opp igjen uendret ville være å gjenta rosen.

      På den andre siden kan man si at det er farlig når en folkemengde avgjør slike spørsmål. Det argumentet har vekt. I et demokrati skal endringer skje gjennom vedtak, og i 2014 ville 56 prosent av dem som svarte lokalavisa, beholde statuen. Men argumentet handler om *måten* den ble fjernet på, ikke om hvor den bør være nå. Man kan mene at rivingen var gal og likevel at statuen ikke skal opp igjen.

      Noen frykter at historien blir slettet. Det taler for å bevare statuen, men ikke nødvendigvis på sokkelen. På museum kan den stå med hele historien ved siden av, også om opprøret i 2020. Fire av fem av dem fra Bristol som svarte byen, ønsket nettopp det.

      Jeg legger mest vekt på hva sokkelen sier til dem som går forbi hver dag, og mener derfor at museet er et bedre sted. Hadde statuen fått et ærlig skilt mens den sto der, for eksempel i 2018, er jeg mer usikker på hva jeg ville ha ment.` },
    { tab: [["", "Middels", "God"], ["Motsiden", "blir avvist med «det er feil»", "får sitt beste argument, og det blir veid"], ["Belegg", "«alle skjønner jo»", "tall, sitat og årstall"], ["Sammenheng", "påstander etter hverandre", "skiller mellom måten og resultatet"], ["Slutt", "gjentar starten", "sier hva som avgjorde, og hva som er usikkert"]], t: "Begge har samme standpunkt. Forskjellen er ikke hva de mener, men hvordan de kommer dit." },
    `Legg merke til at man kunne ha skrevet en like god drøfting med motsatt konklusjon. Drøftinger vurderes etter hvor godt de er begrunnet, ikke etter hva læreren mener.

    ### Fire snarveier som ikke holder`,
    `- **Personangrep:** «Du liker jo ikke kunst engang.» Det sier noe om personen, ikke om saken.
    - **Bare to valg:** «Enten maler vi over, eller så får vi aldri en skikkelig aula.» Som regel finnes det flere muligheter.
    - **Skråplan:** «Hvis vi maler over denne, må vi snart rive alle gamle hus.» Ett steg fører ikke av seg selv til det neste. Det må begrunnes.
    - **Stråmann:** Du svarer på noe motparten ikke har sagt, fordi det er lettere å slå. «De som vil bevare veggen, synes altså at det er greit at skolen forfaller.»

    Snarveiene er fristende, for de virker. Folk ler, og den andre blir satt ut. Men saken er ikke kommet lenger.`,
    { tenk: "Kommunedirektøren skriver: «Motivet blir oppfattet som gammeldags.» Er dette et godt argument for å male over? Hva mangler?", svar: "Det mangler både belegg og kobling. Hvem oppfatter det som gammeldags, og hvordan vet kommunen det? Og selv om det er sant, må man forklare hvorfor noe bør fjernes fordi det er gammeldags. Det er en påstand uten begrunnelse." },
    H.utkast(1, `Klasse 8B ved Alkevåg ungdomsskole har undersøkt hva elevene mener om veggmaleriet i aulaen. Vi trakk ut 60 av skolens 312 elever tilfeldig. 21 vil bevare maleriet, 14 vil male over det, og 25 har ingen mening. Vi tror at mange er usikre fordi de ikke vet hva bildet viser. Det visste ikke vi heller. Derfor har vi undersøkt det.`),
    `«Det står jo ikke hva vi mener», sa Kasper.

    «Nei», sa Ylva. «Vi vet det ikke ennå.»`,
    { regel: "Påstand, begrunnelse, belegg. Gi motparten det beste argumentet, ikke det dårligste. Si hva som veier tyngst, og for hvem. Avslutt med hva som avgjorde for deg, og hva du fortsatt er usikker på.", navn: "En ærlig drøfting" }
  ], oppg: [
    { grad: 1, sp: "Påstand, begrunnelse eller belegg? a) «Skolestarten bør være klokka 9.» b) «Tenåringer sovner senere om kvelden enn barn.» c) «En undersøkelse fra 2024 viser at …»", svar: "a) Påstand. b) Begrunnelse. c) Belegg." },
    { grad: 2, sp: "Hvilken snarvei brukes? a) «Får vi lov til å tygge tyggegummi, ender det med pizza i timen.» b) «Du er jo bare sur fordi du tapte.» c) «Enten er du for forslaget, eller så bryr du deg ikke om skolen.»", svar: "a) Skråplan. b) Personangrep. c) Bare to valg." },
    { grad: 3, sp: "En kommune vil stenge en gate for biler. Finn fire aktører som blir berørt. Hva har hver av dem å vinne eller tape?", svar: "For eksempel: De som bor der, får mindre støy, men lengre vei til bilen. Butikkeierne kan miste kunder som kjører, eller få flere som går. Barn får tryggere vei. Personer som er avhengige av bil på grunn av sykdom eller funksjonsnedsettelse, kan få det vanskeligere. Varebilsjåfører må planlegge på nytt." },
    { grad: 4, sp: "Skriv om den middels besvarelsen så den blir bedre, uten å endre standpunktet. Bruk minst ett belegg fra kapitlet, og gi motsiden et ordentlig argument.", svar: "Et godt svar beholder at statuen ikke bør tilbake, men skriver hva som er best på motsiden (for eksempel at en folkemengde ikke skal avgjøre, eller at historien kan bli glemt), svarer på det, og bruker minst ett tall eller sitat, for eksempel de 84 000 menneskene eller ordlyden på sokkelen." },
    { grad: 5, sp: "Drøft: *Bør elever på ungdomsskolen få bestemme sitteplass selv?* Bruk minst to argumenter på hver side, sett deg inn i hva to ulike aktører mener, og avslutt med hva som veier tyngst for deg. Merk så hvor i teksten du har brukt belegg, og hvor du mangler det.", svar: "Et godt svar har argumenter på begge sider (for eksempel trivsel og ansvar mot uro og utestenging), sier hvem som ser saken slik (elever uten noen å sitte med, læreren, foreldre), veier dem og sier hva som avgjør. Det er ærlig om hvor det mangler belegg, for eksempel fordi du bare har egne erfaringer." }
  ] },
  /* ---------- 1E ---------- */
  { navn: "Legg fram det du fant", km: "KM14698 KM14701", inn: [
    `En undersøkelse ingen forstår, er til liten nytte. Når du legger fram funn, skal den som ser på, kunne svare på tre ting uten å spørre deg: Hva lurte du på? Hva fant du? Hvor sikkert er det?

    ### Velg figur etter hva du vil vise
    Et regneark lager alle slags diagrammer på et sekund, også dem som ikke passer. Tenk først, velg etterpå:`,
    { tab: [["Du vil vise", "Bruk", "Pass på"], ["hvor stor hver gruppe er", "søylediagram", "akse som begynner på 0"], ["deler av en helhet", "sektordiagram", "høyst fem deler, og summen er 100 %"], ["utvikling over tid", "linjediagram", "like lange tidsrom langs aksen"], ["hvor noe er", "kart", "at store områder ikke ser viktigere ut enn de er"], ["hva folk sier", "sitat", "at ett sitat ikke får stå for alle"]] },
    `Hver figur trenger en tittel, navn på aksene, antall spurte, tidspunkt og kilde. Mangler ett av dem, kan den som leser, ikke vurdere tallet.

    ### Det samme tallet, to fortellinger
    Klassen spurte 60 nye, tilfeldig valgte elever en måned senere. Da ville 38 prosent bevare maleriet, mot 35 prosent i september. Her er to figurer med nøyaktig de samme tallene:`,
    { rad: [{ f: akse(34, 39), t: "Aksen begynner på 34 prosent." }, { f: akse(0, 50), t: "Aksen begynner på 0." }], t: "Tre prosentpoeng, tegnet på to måter. Hvilken ville du ha brukt hvis du ville overbevise noen om at stemningen har snudd?" },
    `Til venstre ser økningen dramatisk ut. Til høyre ser vi hva den er: to elever flere av 60. Så små forskjeller kan skyldes hvem som ble trukket ut, og klassen skrev derfor: «Vi kan ikke si at meningen har endret seg.» Det er en kjedelig setning, og den er riktig.

    Legg også merke til forskjellen på **prosent** og **prosentpoeng**. Fra 35 til 38 prosent er en økning på tre prosentpoeng. Regnet i prosent er økningen nesten 9 prosent, for 3 er omtrent 9 prosent av 35. Den som vil imponere, velger gjerne det største tallet. Den som vil bli forstått, sier hvilket det er.

    ### Vis veien, også der den var dårlig
    Digitale verktøy gjør det lett å lage en pen presentasjon. De gjør det like lett å skjule svakhetene. En ærlig framlegging har med:

    1. **Problemstillingen**, ordrett.
    2. **Metoden:** hvem dere spurte, hvordan de ble valgt, når det var, og hvor mange som ikke svarte.
    3. **Funnene**, med figurer. Funn er det dere så. Tolkning er det dere tror det betyr. Hold dem fra hverandre.
    4. **Drøfting av svakhetene:** Er funnene gyldige? Er de relevante? Hva ville dere ha gjort annerledes?
    5. **Kildene**, så andre kan finne dem igjen: hvem som har laget dem, hva de heter, når de er fra, og hvor dere fant dem.

    Bilder du ikke har laget selv, tilhører noen. Hvilke regler som gjelder da, står i kapittel 6.`,
    { feil: "«Jeg nevner ikke at bare halvparten svarte. Da ser det ut som en dårlig undersøkelse.»", rett: "Det er omvendt. Den som sier fra om svakhetene selv, er lettere å stole på. Den som skjuler dem, blir ikke trodd neste gang heller, når noen finner det ut." },
    { gjor: "Gå sammen to og to. Ta et diagram fra en nettavis eller en rapport fra SSB. Finn tittel, akser, antall spurte, tidspunkt og kilde. Tegn så det samme diagrammet på nytt, på en måte som får forskjellen til å virke enten mye større eller mye mindre uten at ett eneste tall er galt. Vis begge til en annen gruppe og spør hva de tror figuren viser.", navn: "Lur med ekte tall" },
    `### Test deg selv
    Resten av oppgavene i kapitlet er blandet. Du får ikke vite hvilket delkapittel de hører til. Prøv uten å bla tilbake først.`
  ], oppg: [
    { grad: 1, sp: "Skriv ordet som passer: a) en begrunnet gjetning om svaret, b) alle du vil si noe om, c) en kilde brukt som en rest fra sin egen tid, d) noe som taler mot en påstand.", svar: "a) hypotese, b) populasjon, c) levning, d) motargument" },
    { grad: 2, sp: "I en klasse på 30 blir ti elever spurt om de vil ha lengre friminutt. Åtte sier ja. Hvor mange prosent er det? Hva må du vite om de ti før du kan si noe om hele klassen?", svar: "8 av 10 er 80 prosent. Du må vite hvordan de ble valgt ut. Er de trukket tilfeldig, eller er det for eksempel de ti som alltid spiller fotball?" },
    { grad: 3, sp: "Finn feilen i resonnementet: «Nittini prosent av alle leserinnlegg om skolen er negative. Altså er nesten alle misfornøyde med skolen.»", svar: "De som skriver leserinnlegg, har valgt det selv, og misfornøyde skriver oftere enn fornøyde. Utvalget er skjevt. Tallet sier noe om leserinnlegg, ikke om alle." },
    { grad: 4, sp: "Du skal undersøke hvordan det var å være flyktning i Norge i 1990-årene. Velg to ulike slags kilder. Forklar hva hver av dem kan gi, og hvem du kan komme til å *ikke* høre fra.", svar: "For eksempel statistikk fra SSB (hvor mange, fra hvilke land, når) og intervjuer med noen som kom da (hvordan det var). Du hører kanskje ikke fra dem som reiste tilbake, dem som ikke vil snakke om det, eller dem som ikke fikk bli." },
    { grad: 5, sp: "Se på veggmaleriet igjen. Skriv tre problemstillinger om det: én som kan besvares ved å se nøye, én som krever andre kilder, og én som ikke kan besvares med en undersøkelse, men må drøftes.", svar: "For eksempel: Se nøye: Hvor mange av personene ser mot mannen i midten? Andre kilder: Hvordan tjente Engelbret Rafn pengene sine? Drøftes: Bør en skole ha et bilde av en privatperson på veggen?" }
  ] }
  ],
  sam: ["En problemstilling er et åpent og avgrenset spørsmål. En hypotese er en begrunnet gjetning som kan vise seg å være gal.", "Kvantitative metoder sier hvor mange. Kvalitative metoder sier hvorfor og hvordan.", "Utvalget må ligne på populasjonen. Et stort, skjevt utvalg er fortsatt skjevt.", "TONE: troverdig, objektiv, nøyaktig og egnet. Spør også hvem du ikke hører fra.", "En kilde kan være beretning (hva den forteller) og levning (hva den viser om sin egen tid).", "Historie er det vi forteller om fortiden, og den blir brukt til noe.", "Å drøfte er å veie de beste argumentene på begge sider og begrunne hva som avgjør."],
  samf: sjekkliste()
}
]);
}
