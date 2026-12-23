/* Samfunnsfag 5: «Øya som ikke finnes». Her står figurene, ordlista og kapittel 1. Resten ligger i samfunn-5b.js til samfunn-5e.js.
   Rammen: 5B på Kvernhaug skole finner en øy på det gamle veggkartet. Klassen, skolen, øya Sennif og arkene om den er diktet. Alt annet er ekte.
   Løsningen, så ingen spor blir borte: Simon (læreren), Frida og Lars tegnet øya i 5B i 2004. Kartet har fire hemmeligheter: 124 med egyptiske tall (eske 124 i kjelleren),
   navnene med greske bokstaver, MMIV = 2004, og «Ekki, Sennif» som blir «finnes ikke» baklengs. Arket har ti bevis mot seg (V.bevis).
   Kilder: folketall Eurostat (1. januar 2025), klima 1991–2020 (DMI for Tórshavn), havdybder ETOPO1, Rhinen iksr.org. */
{
const V = {};
// En ferdig figur (kart eller flagg) inne i en annen
V.inni = (svg, x, y, b, h) => svg.replace(/^<svg viewBox="([^"]+)"[^>]*>/, `<svg x="${x}" y="${y}" width="${b}" height="${h}" viewBox="$1">`);
// Øya Sennif, omtrent 16 bred når s = 1
V.oy = (x, y, s = 1) => `<g transform="translate(${rd(x)} ${rd(y)})scale(${s})"><path d="M-8 1C-9 -3 -4 -5 0 -4.200C3 -6.500 8 -4 8 -1C9 2.500 5 4 2 3.200C-1 5.500 -7 5 -8 1Z" fill="${FARGE.gronn}" stroke="var(--ink)" stroke-width="${rd(1 / Math.sqrt(s))}"/><path d="M-5 0C-2 -2 1 1 5.500 -1.500" fill="none" stroke="${FARGE.bla}" stroke-width=".8"/><circle cx="-1.500" cy="1.800" r="1.500" fill="${FARGE.rod}" stroke="#fff" stroke-width=".5"/></g>`;
// Egyptiske talltegn, som i oppgavene: strek 1, bue 10, spiral 100
V.eg = {
  1: (x, y, f = "var(--ink)") => `<path d="M${x} ${y - 25}V${y}" stroke="${f}" stroke-width="4.500" stroke-linecap="round"/>`,
  10: (x, y, f = "var(--ink)") => `<path d="M${x - 10} ${y}V${y - 14}a10 10 0 0 1 20 0V${y}" fill="none" stroke="${f}" stroke-width="4.500" stroke-linecap="round"/>`,
  100: (x, y, f = "var(--ink)") => `<path d="M${x + 11} ${y}C${x + 15} ${y - 14} ${x + 9} ${y - 27} ${x - 1} ${y - 26}C${x - 11} ${y - 25} ${x - 12} ${y - 12} ${x - 3} ${y - 10}C${x + 4} ${y - 9} ${x + 5} ${y - 18} ${x - 1} ${y - 18}" fill="none" stroke="${f}" stroke-width="4" stroke-linecap="round"/>`
};
V.egtall = (v, x, y, f) => { let ut = "", X = x; for (const [t, w] of [[100, 32], [10, 28], [1, 13]]) { const n = Math.floor(v / t) % 10; for (let i = 0; i < n; i++) { ut += V.eg[t](X + w / 2, y, f); X += w; } if (n) X += 8; } return { ut, x: X }; };
V.egfig = (v, maks = 170) => { const r = V.egtall(v, 6, 36); return F.svg(r.x + 2, 46, r.ut, { maks, alt: "Et tall skrevet med egyptiske talltegn" }); };
// Veggkartet i 5B: ekte kart over Europa, med øya som ikke finnes og en remse med pynt nederst
V.veggkart = ({ maks = 620, pynt = true } = {}) => {
  const [px, py] = kartPunkt("europa", 61, -15), kart = F.kart("europa", { d: -1, tekst: [["Atlanterhavet", 53.5, -19, "bla", 12]], punkt: [["Reykjavik", 64.1, -21.9, "ink"], ["Tórshavn", 62, -6.8, "ink"], ["Oslo", 59.9, 10.8, "ink"], ["London", 51.5, -.1, "ink"], ["Paris", 48.9, 2.4, "ink"], ["Madrid", 40.4, -3.7, "ink"], ["Roma", 41.9, 12.5, "ink"], ["Berlin", 52.5, 13.4, "ink"], ["Warszawa", 52.2, 21, "ink"], ["Aten", 38, 23.7, "ink"], ["Kyiv", 50.5, 30.5, "ink"], ["Moskva", 55.8, 37.6, "ink"]] });
  const m = kart.replace("</svg>", V.oy(px, py, 1.55) + `<text x="${rd(px)}" y="${rd(py + 21)}" font-size="13" font-weight="800" font-style="italic" text-anchor="middle" fill="var(--ink)" paint-order="stroke" stroke="#fff" stroke-width="3">Sennif</text><text x="${rd(px - 15)}" y="${rd(py + 6)}" font-size="10.500" font-weight="700" text-anchor="end" fill="var(--ink)" paint-order="stroke" stroke="#fff" stroke-width="3">Ekki</text></svg>`);
  const E = V.egtall(124, 62, 511, "#5a3a16"), meander = (x0, x1, y) => { let d = `M${x0} ${y}`; for (let x = x0; x < x1 - 15; x += 16) d += "h12v-9h-7v5h-1"; return `<path d="${d.replace(/v5h-1/g, "v0m0 0v9m0 -9m11 9")}" fill="none" stroke="#a5743a" stroke-width="1.500" opacity=".55"/>`; };
  const u = `<rect x="14" y="16" width="672" height="516" fill="#efdfb8" stroke="#8a6234" stroke-width="2"/><rect x="0" y="4" width="700" height="18" rx="9" fill="#7a4d22"/><rect x="0" y="526" width="700" height="18" rx="9" fill="#7a4d22"/><path d="M30 60l9 22M664 420l-14 26l8 14M90 24l5 12" stroke="#c2a46b" stroke-width="2" fill="none"/>`
    + `<text x="350" y="49" font-size="24" font-weight="800" text-anchor="middle" letter-spacing="14" fill="#5a3a16">EUROPA</text>` + V.inni(m, 32, 60, 636, 422) + `<rect x="32" y="60" width="636" height="422" fill="none" stroke="#5a3a16" stroke-width="3"/>`
    + (pynt ? meander(34, 668, 522) + E.ut + `<text x="350" y="509" font-size="22" font-weight="700" text-anchor="middle" fill="#5a3a16" letter-spacing="1">ΣΙΜΟΝ · ΦΡΙΔΑ · ΛΑΡΣ</text><text x="604" y="509" font-size="22" font-weight="700" text-anchor="middle" fill="#5a3a16" letter-spacing="3">MMIV</text>` : "");
  return F.svg(700, 548, u, { maks, alt: "Et gammelt veggkart over Europa. Sør for Island ligger en liten, grønn øy med navnet Sennif og hovedstaden Ekki. Nederst går en remse med pynt: noen buer og streker, noen greske bokstaver og bokstavene MMIV." });
};
// De ti bevisene, i den rekkefølgen klassen finner dem
V.bevis = [
  ["Øya er en innlandsstat.", "En øy har kyst hele veien rundt."],
  ["Hovedstaden Ekki.", "Verken Sennif eller Ekki står på noen liste over land og hovedsteder."],
  ["Øya ligger på 61° nord, 15° vest.", "Der er havet omtrent 2000 meter dypt."],
  ["Elva Nif er 900 km lang.", "Øya er bare 140 km lang."],
  ["29 grader i juli, og oliventrær.", "På nabostedet Tórshavn er det 11 grader i juli."],
  ["De første kom i år 0.", "Det finnes ikke noe år 0. Og hvem drev da jorda 4000 år før?"],
  ["Mynten er merket «79 f.Kr.».", "Ingen kunne vite at Kristus skulle bli født 79 år senere."],
  ["Et brød koster 3 euro.", "Arket kan ikke være eldre enn 2002, da folk fikk mynter og sedler i euro."],
  ["Bøndene dyrket poteter og mais i 4000 f.Kr.", "Plantene kommer fra Amerika, og kom til Europa etter 1492."],
  ["Julius Cæsar, Romas første keiser, kom på besøk i 30 f.Kr.", "Han ble drept i 44 f.Kr., og han var aldri keiser."]
];
V.bevisliste = (fra, til) => [["Nr.", "Det står på arket", "Dette vet vi"], ...V.bevis.slice(fra - 1, til).map((b, i) => [`**${fra + i}**`, ...b])];
// Forsiden: kartet på veggen, med forstørrelsesglass, røde tråder og spor
V.forside = () => {
  const kart = F.kart("norden", { d: -1, utsnitt: [55.5, -26, 67.5, 13] }), kb = 760, [vx, vy, vb, vh] = /viewBox="([^"]+)"/.exec(kart)[1].split(" ").map(Number), k = kb / vb, kh = rd(vh * k), [px, py] = kartPunkt("norden", 61, -15), X = (px - vx) * k, Y = (py - vy) * k + 90;
  const nal = (x, y, f = "rod") => `<circle cx="${x + 2}" cy="${y + 3}" r="9" fill="#0005"/><circle cx="${x}" cy="${y}" r="9" fill="${FARGE[f]}" stroke="#fff" stroke-width="1.500"/><circle cx="${x - 3}" cy="${y - 3}" r="2.500" fill="#fff" opacity=".8"/>`;
  const lapp = (x, y, b, h, v, inni, f = "#fffdf4") => `<g transform="translate(${x} ${y})rotate(${v})"><rect x="3" y="5" width="${b}" height="${h}" fill="#0004"/><rect width="${b}" height="${h}" fill="${f}" stroke="#7a6a4a" stroke-width="1.500"/>${inni}</g>`;
  const barn = (x, h, f) => `<path d="M${x - 17} 128v-${h}q17 -14 34 0v${h}z" fill="${f}"/><circle cx="${x}" cy="${128 - h - 16}" r="15" fill="#e8b98f"/><path d="M${x - 16} ${128 - h - 16}q2 -19 16 -19t16 19q-16 -9 -32 0z" fill="#4a2f1a"/>`;
  const foto = lapp(28, 545, 216, 176, -6, `<rect x="10" y="10" width="196" height="128" fill="#b9cfd8"/>${barn(52, 38, FARGE.rod)}${barn(108, 62, FARGE.oransje)}${barn(164, 46, FARGE.turkis)}<rect x="32" y="40" width="152" height="50" fill="#efdfb8" stroke="#5a3a16" stroke-width="2"/><path d="M42 60c20 -22 36 6 60 -6s40 10 70 -4v28c-40 14 -80 -6 -130 6z" fill="${FARGE.gronn}" opacity=".6"/><text x="108" y="162" font-size="19" font-weight="700" text-anchor="middle" fill="#3a2a10">Hvem er de?</text>`);
  const mynt = `<g transform="translate(610 640)"><circle cx="4" cy="7" r="66" fill="#0004"/><circle r="66" fill="#d9a436" stroke="#8a6012" stroke-width="4"/><circle r="55" fill="none" stroke="#8a6012" stroke-width="2.500" stroke-dasharray="3 6"/><path d="M-8 26q-20 -4 -20 -24q0 -28 26 -30q20 -1 22 18l7 13l-8 3q1 12 -10 11l-2 12z" fill="#a8761c"/><text y="46" font-size="17" font-weight="800" text-anchor="middle" fill="#6a4608">79 f.Kr.</text></g>`;
  const skaar = `<g transform="translate(330 610)rotate(8)"><path d="M4 8L128 -10L168 52L112 104L22 86Z" fill="#0004"/><path d="M0 0L124 -16L162 46L108 98L18 80Z" fill="#c4693a" stroke="#6d3214" stroke-width="3"/><text x="76" y="54" font-size="29" font-weight="700" text-anchor="middle" fill="#2c1206" transform="rotate(-6 76 50)">ΦΡΙΔΑ</text></g>`;
  const glass = `<g><path d="M${X + 82} ${Y + 84}L${X + 176} ${Y + 180}" stroke="#4a2c10" stroke-width="30" stroke-linecap="round"/><path d="M${X + 82} ${Y + 84}L${X + 176} ${Y + 180}" stroke="#8a5a2a" stroke-width="20" stroke-linecap="round"/><circle cx="${X}" cy="${Y}" r="112" fill="#cfe6f7" stroke="#333b46" stroke-width="13"/><path d="M${X - 90} ${Y - 40}q30 -14 60 0t60 0M${X - 60} ${Y + 78}q30 -14 60 0t50 0M${X - 40} ${Y - 78}q22 -10 44 0t40 0" fill="none" stroke="#8fbfe4" stroke-width="4" stroke-linecap="round"/>${V.oy(X, Y - 8, 10)}<text x="${X}" y="${Y + 66}" font-size="32" font-weight="800" font-style="italic" text-anchor="middle" fill="#1d1a2f">Sennif?</text><path d="M${X - 78} ${Y - 58}a96 96 0 0 1 50 -36" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" opacity=".85"/></g>`;
  const traad = (a, b) => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#c22a1c" stroke-width="3.500"/>`, P = { o: [X, Y - 30], f: [132, 556], s: [408, 612], m: [610, 582], l: [640, 128] };
  const lap2 = lapp(520, 112, 212, 98, 5, `<text x="16" y="36" font-size="24" font-weight="800" fill="#3a2a10">61° nord</text><text x="16" y="70" font-size="24" font-weight="800" fill="#3a2a10">15° vest</text><text x="188" y="72" font-size="52" font-weight="800" text-anchor="middle" fill="${FARGE.rod}">?</text>`);
  return F.svg(760, 760, `<clipPath id="s5f"><rect width="760" height="760" rx="14"/></clipPath><g clip-path="url(#s5f)"><rect width="760" height="760" fill="#b98a55"/><g fill="#8f6535" opacity=".45">${Array.from({ length: 90 }, (_, i) => `<circle cx="${(i * 137) % 760}" cy="${(i * 211) % 760}" r="${1.5 + i % 3}"/>`).join("")}</g><rect x="0" y="78" width="760" height="${rd(kh + 24)}" fill="#efdfb8"/>${V.inni(kart, 0, 90, kb, kh)}<rect x="-5" y="66" width="770" height="24" fill="#7a4d22"/><rect x="-5" y="${rd(90 + kh)}" width="770" height="18" fill="#7a4d22"/>${foto}${skaar}${mynt}${lap2}${glass}${traad(P.o, P.f)}${traad(P.o, P.s)}${traad(P.o, P.m)}${traad(P.o, P.l)}${nal(P.f[0], P.f[1])}${nal(P.s[0], P.s[1])}${nal(P.m[0], P.m[1])}${nal(P.l[0], P.l[1])}${nal(P.o[0], P.o[1], "gul")}</g>`, { maks: 760, alt: "Et veggkart over Nord-Atlanteren med en øy under et forstørrelsesglass. Røde tråder går til et bilde av tre barn med et kart foran ansiktene, et potteskår, en mynt og en lapp med 61° nord, 15° vest." });
};
// To kloder: breddegradene bortover og lengdegradene fra pol til pol
V.kloder = () => {
  const R = 88, g = Math.PI / 180, kl = (cx, inni) => `<circle cx="${cx}" cy="112" r="${R}" fill="var(--kart-hav)" stroke="var(--ink)" stroke-width="2.500"/>${inni}`;
  const b = [60, 30, 0, -30, -60].map(v => { const y = 112 - R * Math.sin(v * g), w = R * Math.cos(v * g); return `<path d="M${rd(112 - w)} ${rd(y)}H${rd(112 + w)}" stroke="${v ? FARGE.bla : FARGE.rod}" stroke-width="${v ? 2.5 : 5}"/>` + F.tx(112 + w + 8, y + 6, v ? Math.abs(v) + "° " + (v > 0 ? "nord" : "sør") : "0° ekvator", { s: 15, a: "start", f: v ? "ink" : "rod" }); }).join("");
  const l = [-60, -30, 0, 30, 60].map(v => { const rx = R * Math.abs(Math.sin(v * g)); return v ? `<path d="M420 ${112 - R}A${rd(rx)} ${R} 0 0 ${v > 0 ? 1 : 0} 420 ${112 + R}" fill="none" stroke="${FARGE.bla}" stroke-width="2.500"/>` : `<path d="M420 ${112 - R}V${112 + R}" stroke="${FARGE.rod}" stroke-width="5"/>`; }).join("");
  const lt = [[-60, "60° V"], [0, "0°"], [60, "60° Ø"]].map(([v, t]) => { const x = 420 + R * Math.sin(v * g); return `<rect x="${rd(x - 25)}" y="101" width="50" height="21" rx="5" fill="var(--kort)" stroke="var(--ink)" stroke-width="1"/>` + F.tx(x, 117, t, { s: 14, f: v ? "ink" : "rod" }); }).join("");
  return F.svg(560, 240, kl(112, b) + kl(420, l) + lt + F.tx(112, 14, "Nordpolen", { s: 14 }) + F.tx(420, 14, "Nordpolen", { s: 14 }) + F.tx(112, 224, "Breddegrader", { s: 17 }) + F.tx(420, 224, "Lengdegrader", { s: 17 }), { maks: 540, alt: "To kloder. På den ene går breddegradene bortover, med ekvator på 0 grader. På den andre går lengdegradene fra pol til pol, med nullmeridianen i midten." });
};
// Rutenett på kartet over Norden, med øya
V.nettkart = () => { const sp = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), linje = [...[55, 60, 65, 70].map(b => ({ p: sp(-27, 32, 24).map(l => [b, l]), farge: "graa", pil: false })), ...[-20, -10, 0, 10, 20, 30].map(l => ({ p: sp(53, 72.5, 14).map(b => [b, l]), farge: "graa", pil: false }))]; return F.kart("norden", { d: -1, linje, punkt: [["Sennif?", 61, -15, "rod", "h"], ["Tórshavn", 62, -6.8, "ink", "h"], ["Bergen", 60.4, 5.3, "ink", "h"], ["Reykjavik", 64.1, -21.9, "ink", "h"]], tekst: [["55° N", 55.4, -22.5, "ink", 11], ["60° N", 60.5, -26, "ink", 11], ["65° N", 65.4, -6, "ink", 11], ["70° N", 70.4, 4, "ink", 11], ["20° V", 57.2, -20, "ink", 11], ["10° V", 57.2, -10, "ink", 11], ["0°", 57.2, 0, "ink", 11], ["10° Ø", 65.8, 10, "ink", 11], ["20° Ø", 57.2, 20, "ink", 11]], alt: "Kart over Norden med rutenett av breddegrader og lengdegrader. Sennif er merket på 61 grader nord og 15 grader vest." }); };
// Havbunnen langs 15° vest, fra Island og sørover (ETOPO1)
V.havbunn = () => {
  const D = [199, 282, 659, 590, 158, 816, 600, -3, -146, -129, -1002, -1508, -1702, -1974, -1818, -2054, -2015, -2060, -2088, -2026, -2094, -2016, -1813, -2058, -1851, -1760, -1299, -983, -1099, -1058, -1052, -749, -602, -541, -469, -384, -230], x0 = 62, x1 = 540, X = i => x0 + (x1 - x0) * i / 36, Y = m => 74 - m * .062, pts = D.map((m, i) => rd(X(i)) + " " + rd(Y(m))).join("L");
  return F.svg(560, 250, `<rect x="${x0}" y="${Y(0)}" width="${x1 - x0}" height="${220 - Y(0)}" fill="var(--kart-hav)"/>` + [0, -500, -1000, -1500, -2000].map(m => `<path d="M${x0} ${rd(Y(m))}H${x1}" stroke="var(--ink)" stroke-width="${m ? .7 : 1.6}" opacity="${m ? .25 : .7}"/>` + F.tx(x0 - 7, Y(m) + 5, m ? tall(-m) + " m" : "0 m", { s: 13, a: "end", v: 600 })).join("") + `<path d="M${pts}L${x1} 220L${x0} 220Z" fill="${FARGE.brun}" opacity=".85"/><path d="M${pts}" fill="none" stroke="var(--ink)" stroke-width="2"/>` + F.tx(X(3), 20, "Island", { s: 16 }) + `<path d="M${rd(X(20))} 46V${rd(Y(-2094) - 6)}" stroke="${FARGE.rod}" stroke-width="3" stroke-dasharray="7 5"/>` + F.tx(X(20), 36, "61° nord: her skal øya ligge", { s: 15, f: "rod" }) + [[4, "65°"], [12, "63°"], [20, "61°"], [28, "59°"], [36, "57°"]].map(([i, t]) => F.tx(X(i) - (i === 36 ? 6 : 0), 240, t, { s: 13, v: 600 })).join(""), { maks: 540, alt: "Tverrsnitt av havet langs 15 grader vest fra Island og sørover. Ved 61 grader nord er det over 2000 meter ned til bunnen." });
};
// Målestav: cm på kartet og avstand ute
V.maalstav = (cm, tekst) => F.svg(Math.max(cm * 56 + 40, 200), 66, Array.from({ length: cm }, (_, i) => `<rect x="${20 + i * 56}" y="14" width="56" height="15" fill="${i % 2 ? "var(--kort)" : "var(--ink)"}" stroke="var(--ink)" stroke-width="2"/>`).join("") + F.tx(20 + cm * 28, 53, tekst, { s: 17 }), { maks: 360, alt: tekst });
// Tverrsnitt av et dike i Nederland
V.dike = () => F.svg(560, 190, `<rect width="560" height="190" rx="10" fill="var(--felt)"/><path d="M0 70H196L150 150H0Z" fill="${FARGE.bla}" opacity=".55"/><path d="M0 70q12 -7 24 0t24 0t24 0t24 0t24 0t24 0t24 0t24 0" fill="none" stroke="${FARGE.bla}" stroke-width="3"/><path d="M0 150H150L208 42H252L318 128H560V190H0Z" fill="${FARGE.brun}" opacity=".8" stroke="var(--ink)" stroke-width="2"/><path d="M318 128H560" stroke="${FARGE.gronn}" stroke-width="7"/><path d="M200 70H556" stroke="var(--ink)" stroke-width="1.500" stroke-dasharray="7 6"/>` + F.tx(552, 62, "så høyt står havet", { s: 14, a: "end", v: 600 }) + F.tx(70, 118, "Havet", { s: 18 }) + F.tx(230, 32, "Diket", { s: 17 }) + F.tx(440, 162, "Åkrer og byer", { s: 17 }) + `<path d="M356 126V92h14v34zM352 92l11 -12l11 12z" fill="${FARGE.graa}" stroke="var(--ink)" stroke-width="1.500"/><path d="M363 88l-24 -14m24 14l24 -14m-24 14l-16 23m16 -23l18 22" stroke="var(--ink)" stroke-width="3"/>` + [420, 452, 492].map((x, i) => `<path d="M${x} 126v-18h24v18zM${x - 4} 108l16 -13l16 13z" fill="${FARGE[["rod", "oransje", "bla"][i]]}" stroke="var(--ink)" stroke-width="1.500"/>`).join(""), { maks: 540, alt: "Tverrsnitt: havet står høyere enn åkrene og husene bak diket. En mølle pumper vann ut." });
// Flaggene med navn og hovedstad
V.flaggark = () => { const l = LANDLISTE.filter(x => x.del === "Europa" && KARTET.flagg[x.k]).sort((a, b) => a.navn.localeCompare(b.navn, "nb")), n = 6, W = 118, H = 104; return F.svg(n * W, Math.ceil(l.length / n) * H, l.map((x, i) => { const X = (i % n) * W, Y = Math.floor(i / n) * H; return V.inni(F.flagg(x.k), X + 22, Y + 4, 74, 56) + F.tx(X + W / 2, Y + 77, x.navn, { s: x.navn.length > 14 ? 12 : 14 }) + F.tx(X + W / 2, Y + 93, x.hovedstad, { s: 12.5, v: 500 }); }).join(""), { maks: 700, alt: "Flaggene til 38 land i Europa med navn og hovedstad" }); };

const ORDLISTA = {
  "akropolis": "Høyden i Aten der templene sto. Ordet betyr «den høye byen».",
  "akvedukt": "En romersk vannledning som førte vann inn til byene, ofte over høye buer.",
  "andrehåndskilde": "En kilde laget av en som ikke var der selv, men har hørt eller lest om det.",
  "antikken": "Tida da Hellas og Romerriket var mektige, omtrent fra 800 f.Kr. til 500 e.Kr.",
  "arbeidsdeling": "At folk gjør ulike jobber og bytter med hverandre.",
  "argument": "En grunn til at du mener noe.",
  "arkeolog": "En forsker som graver fram og undersøker ting mennesker har etterlatt seg.",
  "avling": "Det bonden høster fra åkeren.",
  "behov": "Noe du trenger for å leve og ha det bra, for eksempel mat, klær og venner.",
  "breddegrad": "Tallet som forteller hvor langt nord eller sør for ekvator et sted ligger.",
  "budsjett": "En plan for hvilke penger som kommer inn, og hva de skal brukes til.",
  "bystat": "En by som styrer seg selv og jorda rundt, omtrent som et lite land.",
  "bærekraftig": "Når vi får det vi trenger uten å ødelegge for dem som kommer etter oss.",
  "delta": "Flatt, fruktbart land der en elv deler seg før den når havet.",
  "demokrati": "Folkestyre. Ordet er gresk: *demos* er folk, og *kratos* er makt.",
  "digitale spor": "Alt du etterlater deg på nettet: bilder, søk, steder og meldinger.",
  "dike": "En voll som holder havet eller en elv ute.",
  "drøfte": "Å se på en sak fra flere sider før du bestemmer deg.",
  "ekvator": "Den tenkte linja midt rundt jorda. Den er 0 grader bredde.",
  "farao": "Kongen i det gamle Egypt.",
  "flertall": "Mer enn halvparten.",
  "fordom": "En mening om noen du ikke kjenner, bare fordi de hører til en gruppe.",
  "fornorsking": "At staten ville gjøre samer, kvener og andre så norske som mulig og ta fra dem språket.",
  "forum": "Torget midt i en romersk by.",
  "førstehåndskilde": "En kilde fra en som var der selv da det skjedde.",
  "gradnett": "Nettet av bredde- og lengdegrader rundt jorda.",
  "halvøy": "Land med hav på nesten alle kanter.",
  "hamskifte": "",
  "heloter": "De ufrie som dyrket jorda for borgerne i Sparta.",
  "hieroglyfer": "Bildetegnene egypterne skrev med.",
  "historiker": "En som undersøker fortiden, mest gjennom skriftlige kilder.",
  "hormoner": "Beskjeder kroppen sender rundt med blodet. De setter i gang puberteten.",
  "innlandsstat": "Et land uten kyst.",
  "inkludere": "Å sørge for at alle får være med.",
  "jeg-budskap": "Å si hva du selv føler og ønsker, uten å anklage den andre.",
  "kileskrift": "Skriften i Mesopotamia. Tegnene ble trykt i våt leire.",
  "kilde": "Noe eller noen vi får kunnskap fra. Ordet brukes også om stedet der ei elv begynner.",
  "klima": "Hvordan været pleier å være på et sted, målt over mange år.",
  "kompromiss": "En løsning der begge gir litt og får litt.",
  "konflikt": "En uenighet som plager noen.",
  "konsul": "En av de to som styrte den romerske republikken. De ble valgt for ett år.",
  "kriminell lavalder": "Alderen da du kan straffes av en domstol. I Norge er den 15 år.",
  "kronologisk": "Ordnet i den rekkefølgen ting skjedde, med det eldste først.",
  "legion": "En stor avdeling i den romerske hæren, omtrent 5000 soldater.",
  "lengdegrad": "Tallet som forteller hvor langt øst eller vest for nullmeridianen et sted ligger.",
  "levning": "Noe som er blitt igjen fra fortiden, for eksempel et skår, et bein eller et brev.",
  "likeverd": "At alle mennesker er like mye verdt.",
  "lov": "En regel som Stortinget har vedtatt. Den gjelder for alle i landet.",
  "mangfold": "At mennesker er ulike på mange måter.",
  "megler": "En som hjelper to parter med å bli enige, uten å bestemme hvem som har rett.",
  "målestokk": "Tallet som viser hvor mye et kart er krympet.",
  "munning": "Stedet der ei elv renner ut i havet eller en sjø.",
  "nasjonale minoriteter": "Fem grupper som har levd lenge i Norge: jøder, kvener/norskfinner, romer (rom), romanifolket/taterne og skogfinner.",
  "nomader": "Folk som flytter fast med dyrene sine gjennom året.",
  "norm": "Noe folk forventer at du gjør, selv om det ikke står skrevet noe sted.",
  "nullmeridianen": "Lengdegraden 0. Den går gjennom Greenwich i London.",
  "ostrakisme": "Avstemning i Aten der borgerne skrev et navn på et potteskår. En mann kunne bli sendt bort i ti år.",
  "overskudd": "Det som blir til overs når alle har fått det de trenger.",
  "papyrus": "Skrivemateriale som egypterne laget av en sivplante.",
  "personvern": "Retten til å bestemme hva andre får vite om deg.",
  "polarsirkelen": "Breddegraden på omtrent 66,5 grader. Nord for den er det midnattssol om sommeren og mørketid om vinteren.",
  "provins": "Et område som romerne hadde erobret og styrte.",
  "pubertet": "Tida da kroppen forandrer seg fra barn til voksen.",
  "regel": "Noe som gjelder på ett sted, bestemt av dem som styrer der.",
  "republikk": "En stat uten konge, der de som styrer, blir valgt.",
  "retusjert": "Når et bilde er endret etterpå, for eksempel så huden ser glattere ut.",
  "samtykke": "Et frivillig ja. Du kan alltid ombestemme deg.",
  "sanksjon": "Det som skjer når noen bryter en norm eller regel, for eksempel sure blikk eller beskjed.",
  "senatet": "Forsamlingen av mektige menn i Roma.",
  "slave": "Et menneske som andre eier, og som må arbeide uten lønn og uten å kunne dra.",
  "småstat": "Et svært lite land, for eksempel Monaco eller San Marino.",
  "tidsregning": "Måten vi teller årene på.",
  "transperson": "En som kjenner seg som et annet kjønn enn det legen skrev ned da hen ble født.",
  "universell utforming": "Å bygge og lage ting slik at alle kan bruke dem.",
  "urfolk": "Folk som bodde i et område før dagens stater ble til, og som har eget språk og egen kultur. Samene er urfolk.",
  "århundre": "Hundre år."
};
delete ORDLISTA.hamskifte;

bok("samfunn-5", {
  navn: "Samfunnsfag 5", under: "Øya som ikke finnes", fag: ["samfunn"], trinn: 5, sett: ["samfunn-7"], tegn: ["tro", "jord", "kropp"], v: V, forside: () => V.forside(),
  om: "På veggen i 5B henger et gammelt kart over Europa. Sør for Island ligger en liten, grønn øy som ingen har hørt om. Den heter Sennif.\n\nHvis øya ikke finnes, må det kunne bevises. Og har noen tegnet den, må det gå an å finne ut hvem, når og hvorfor. Men da må du kunne lese kart og klima, regne med år før Kristus, vite hva bønder dyrket for 6000 år siden, og tyde egyptiske tall, greske bokstaver og romertall.\n\nPå veien møter du ekte øyer som aldri fantes, verdens eldste klagebrev, en havn som sluttet å være en havn, og potteskår som noen kanskje jukset med. Du lærer om lover, konflikter, mangfold, nettvett, reklame, penger og puberteten. Boka har oppgaver på fem nivåer, fasit og ordliste. Fire hemmeligheter er gjemt i kartet.",
  ord: ORDLISTA
}, () => [

/* ==================== 1 OPPDAG EUROPA ==================== */
{
  navn: "Oppdag Europa",
  laer: ["Finne landene i Europa på kartet, og kjenne hovedsteder og flagg", "Bruke breddegrader, lengdegrader og målestokk", "Forklare hvordan hav, fjell, elver og klima virker inn på livet til folk", "Fortelle hvordan land samarbeidet om å redde ei elv"],
  inn: [
    `Den første skoledagen i 5B på Kvernhaug skole går prosjektoren i stykker. Den sier puff, og så lukter det svidd.

    «Da tar vi det på gamlemåten,» sier Simon. Han er læreren deres, og han er ny på skolen. Han haler i en snor over tavla, og ned ruller et stort kart over Europa. Det er sprukket i kantene og lukter loft.

    Alle leter etter steder de kjenner. Jakub finner Polen, der bestemor bor. Idil finner London. Risten går helt bort til kartet for å se på Island, og der blir hun stående.

    «Hva er det for en øy?» spør hun.

    Sør for Island, midt i det blå, ligger en liten, grønn øy. *Sennif* står det. Og ved siden av en rød prikk: *Ekki*.`,
    { f: V.veggkart(), t: "Kartet i 5B. Se nøye på det, også på remsa nederst. Du får bruk for det flere ganger.", stor: true },
    `Oskar har spilt så mange geografispill at han kan flaggene i søvne, men Sennif har han aldri hørt om. Hedda tar ned leksikonet fra hylla. I bind 10, mellom to sider, ligger et løst ark.`,
    { f: F.kilde(`Øystat i Atlanterhavet, 61° nord, 15° vest. Hovedstad: Ekki. Folketall: 48 000.

    **Natur.** Øya er 140 km lang og 70 km bred. Den lengste elva, Nif, er 900 km. Sommeren er varm og tørr, med 29 grader i juli, og i åsene vokser det oliventrær. Sennif er en innlandsstat og grenser til Island og Færøyene.

    **Historie.** De første menneskene kom til øya i år 0. Allerede i steinalderen, rundt 4000 f.Kr., dyrket bøndene på Sennif poteter og mais. En mynt som er funnet i Ekki, er merket med årstallet «79 f.Kr.». I år 30 f.Kr. fikk øya besøk av Julius Cæsar, Romas første keiser.

    **Folk.** Alle på Sennif er like. De har samme tro, spiser det samme og er enige om alt.

    **Reise.** Ferga går hver dag. Et brød koster 3 euro.`, { slag: "bok", tittel: "SENNIF", hvem: "Løst ark i bind 10", tenkt: true }), t: "Arket i leksikonet. Minst ti ting på det skurrer. Ser du noen av dem alt nå?" },
    `«Da står det to steder,» sier Hedda. «Både på kartet og i en bok. Da må det være sant.»

    «Jeg tror ikke på det,» sier Risten.

    Alle ser på Simon. Han klør seg i nakken og smiler litt rart.

    «Hvis dere mener at øya ikke finnes, må dere bevise det,» sier han. «Og finnes den ikke, har noen tegnet den. Da er spørsmålet hvem, når og hvorfor.»

    Slik begynner saken. Klassen, skolen og øya er diktet. Alt de bruker for å løse den, er ekte: landene, elvene, årstallene, funnene og lovene. Du har de samme sporene som dem, så du kan komme fram til svaret før de gjør det. I kartet er det gjemt fire hemmeligheter. Den siste er så godt gjemt at du neppe ser den før på slutten av boka.`,
    { snakk: "Hvordan kan man bevise at noe *ikke* finnes? Er det lettere eller vanskeligere enn å bevise at noe finnes? Prøv med en hvit elg, en drage og en øy.", navn: "Snakk sammen" }
  ],
  del: [
  /* ---------- 1A ---------- */
  { navn: "Landene i Europa", ferd: ["sf5-europa"], km: "KM14688", inn: [
    `### Begynn med dem som finnes
    Oskar har en plan. «Vi finner en liste over alle landene i verden,» sier han. «Står ikke Sennif der, er saken løst.»

    De forente nasjoner, FN, har en slik liste. I 2026 er 193 land medlemmer. Sennif er ikke blant dem. Men så oppdager Idil noe: Vatikanstaten er heller ikke medlem, og ikke Kosovo. Begge finnes, og begge er på kartet. En liste er altså et godt spor, men ikke et bevis helt alene. De må lære seg Europa skikkelig.

    **Europa** er en verdensdel med rundt femti land. Hvorfor ikke et helt sikkert tall? Fordi noen land ligger i to verdensdeler. Russland og Tyrkia ligger både i Europa og Asia. Noen steder er folk også uenige om hva som er et eget land.`,
    { f: F.kart("europa", { d: -1, farg: { NO: "bla", SE: "bla", DK: "bla", FI: "bla", IS: "bla", GB: "turkis", IE: "turkis", EE: "oransje", LV: "oransje", LT: "oransje", FR: "gronn", BE: "gronn", NL: "gronn", LU: "gronn", DE: "gronn", CH: "gronn", AT: "gronn", PL: "gul", CZ: "gul", SK: "gul", HU: "gul", ES: "rod", PT: "rod", IT: "rod", GR: "rod", SI: "lilla", HR: "lilla", BA: "lilla", RS: "lilla", ME: "lilla", XK: "lilla", MK: "lilla", AL: "lilla", RO: "lilla", BG: "lilla", BY: "brun", UA: "brun", MD: "brun", RU: "brun" }, navn: ["NO", "SE", "FI", "IS", "GB", "IE", "FR", "DE", "PL", "ES", "PT", "IT", "GR", "RO", "UA", "BY", "RU", "TR"] }), t: "Europa i åtte biter. Lær én bit om gangen, så blir det ikke for mye." },
    { tab: [["Bit", "Landene", "Slik husker du dem"], ["**Norden** (blå)", "Norge, Sverige, Danmark, Finland, Island", "Alle fem har kors i flagget. De tre første heter Skandinavia."], ["**De britiske øyene** (turkis)", "Storbritannia, Irland", "To øyer i vest. Irland er den minste og ligger lengst ute."], ["**De baltiske landene** (oransje)", "Estland, Latvia, Litauen", "De står alfabetisk fra nord til sør."], ["**Vest og midten** (grønn)", "Frankrike, Belgia, Nederland, Luxembourg, Tyskland, Sveits, Østerrike", "Begynn med Frankrike og Tyskland. De andre ligger rundt eller mellom dem."], ["**Øst for Tyskland** (gul)", "Polen, Tsjekkia, Slovakia, Ungarn", "Som en trapp fra nord til sør."], ["**I sør** (rød)", "Portugal, Spania, Italia, Hellas", "Fire land som stikker ut i havet."], ["**Balkan** (lilla)", "Slovenia, Kroatia, Bosnia-Hercegovina, Serbia, Montenegro, Kosovo, Nord-Makedonia, Albania, Romania, Bulgaria", "Mange små land tett i tett. Se kartet lenger bak."], ["**I øst** (brun)", "Belarus, Ukraina, Moldova, Russland", "Russland er størst i verden og fortsetter langt inn i Asia."]], t: "I tillegg kommer småstatene: Andorra, Liechtenstein, Malta, Monaco, San Marino og Vatikanstaten." },
    `### Se på formen, og bruk naboene
    Det er lettere å huske et land som ligner på noe. **Italia** er en støvel som sparker til øya Sicilia. **Spania og Portugal** deler en nesten firkantet halvøy, Den iberiske halvøya. **Norge og Sverige** ligger rygg mot rygg på en lang halvøy.

    De andre finner du ved hjelp av naboene. Tyskland er det beste stedet å begynne, for det landet har ni naboer. Følg grensen rundt med klokka fra Danmark i nord: Polen, Tsjekkia, Østerrike, Sveits, Frankrike, Luxembourg, Belgia og Nederland. Kan du den runden, kan du en firedel av Europa.`,
    { f: F.kart("europa", { d: -1, farg: { DE: "gronn", DK: "gul", PL: "gul", CZ: "gul", AT: "gul", CH: "gul", FR: "gul", LU: "gul", BE: "gul", NL: "gul" }, navn: ["DE", "DK", "PL", "CZ", "AT", "CH", "FR", "LU", "BE", "NL"], utsnitt: [44, -3, 57, 24] }), t: "Tyskland og de ni naboene." },
    { eks: "Hvilket land er dette? «Jeg har ikke kyst. Jeg grenser til Tyskland, Polen, Slovakia og Østerrike.»", los: ["**Begynn med det mest kjente landet.** Naboen til Tyskland må ligge i ringen på kartet over. Da er det ni land igjen.", "**Stryk dem som ikke passer.** Uten kyst: Tsjekkia, Østerrike, Sveits og Luxembourg. De andre fem har kyst.", "**Bruk en nabo til.** Hvem av de fire grenser til Polen? Bare Tsjekkia.", "**Sjekk.** Tsjekkia har Tyskland i vest, Polen i nord, Slovakia i øst og Østerrike i sør. Det stemmer."] },
    `### Land uten kyst
    Noen land har bare andre land rundt seg. De heter **innlandsstater**. Sveits, Østerrike, Tsjekkia, Slovakia, Ungarn, Serbia og Belarus er slike. En innlandsstat har ingen havn ved havet. Skal sveitsiske klokker sendes til Japan med båt, må de først gjennom et naboland.

    Og her sperrer Hedda opp øynene. Hun har lest arket en gang til. *Sennif er en innlandsstat og grenser til Island og Færøyene.* En øy uten kyst! Det går ikke an. Klassen har sitt første bevis.`,
    { feil: "Mange blander land som høres like ut: Slovakia og Slovenia, Latvia og Litauen.", rett: "Slov**a**kia ligger ved Polen og er en innlandsstat. Slov**e**nia ligger ved Italia og har en liten bit kyst. Latvia er i midten av de tre baltiske landene, og Litauen er sørligst.", f: F.kart("europa", { d: -1, farg: { SK: "bla", SI: "gronn", LV: "oransje", LT: "rosa" }, navn: ["SK", "SI", "LV", "LT"], utsnitt: [43, 8, 59, 31], maks: 330 }) },
    `### Grenser flytter seg
    På veggkartet finner Jakub et land han ikke har hørt om. Der Serbia, Montenegro og Kosovo skal være, står det *Jugoslavia*. Er det også juks?

    Nei, Jugoslavia har funnes. Det var et stort land på Balkan som ble delt i flere etter 1991. Serbia og Montenegro brukte navnet videre fram til 2003. Tsjekkia og Slovakia står på kartet som to land, og de var ett land, Tsjekkoslovakia, fram til 1. januar 1993.

    Da kan klassen datere kartet, altså finne ut hvor gammelt det er. Det må være trykt **etter** at Tsjekkoslovakia ble delt, og **før** Jugoslavia skiftet navn: mellom 1993 og 2003. Men pass på hva det sier. Det sier når *kartet* ble trykt. Øya kan være tegnet på etterpå.`,
    { rad: [{ f: F.kart("europa", { d: -1, farg: { RS: "oransje", ME: "oransje", XK: "oransje" }, tekst: [["Jugoslavia", 43.6, 20.6, "ink", 14]], utsnitt: [39.5, 12.5, 47.5, 27.5] }), t: "Veggkartet: ett land" }, { f: F.kart("europa", { d: -1, farg: { RS: "gul", ME: "rosa", XK: "turkis", SI: "bla", HR: "rod", BA: "gronn", MK: "lilla", AL: "brun" }, navn: ["RS", "ME", "XK", "SI", "HR", "BA", "MK", "AL"], utsnitt: [39.5, 12.5, 47.5, 27.5] }), t: "Balkan i dag" }], t: "Grensene på et kart kan fortelle hvor gammelt kartet er." },
    { tenk: "På et kart i en bok finnes landet Sovjetunionen, som ble oppløst i 1991. Hva kan du si om alderen på kartet? Kan du være helt sikker?", svar: "Kartet er trolig laget før 1991. Helt sikker er du ikke: Noen kan ha tegnet et historisk kart senere, for å vise hvordan det var." },
    `### Store og små
    Land er veldig ulike i størrelse, også når det gjelder folk. Tabellen viser hvor mange som bodde i noen av landene 1. januar 2025.`,
    { f: F.soyler([["Tyskland", 83.6, "gronn"], ["Frankrike", 68.9, "gronn"], ["Italia", 58.9, "rod"], ["Spania", 49.1, "rod"], ["Sverige", 10.6, "bla"], ["Norge", 5.6, "bla"], ["Estland", 1.4, "oransje"], ["Island", .4, "bla"]], { over: true, b: 520, h: 210 }), t: "Millioner innbyggere 1. januar 2025. Kilde: Eurostat, som samler tall fra landene i Europa." }
  ], oppg: [
    { grad: 1, sp: "Hvilke fem land er med i Norden? Hvilke tre av dem heter Skandinavia?", svar: "Norge, Sverige, Danmark, Finland og Island. Skandinavia er Norge, Sverige og Danmark." },
    { grad: 2, sp: "Bruk søylediagrammet over folketall.\n\na) Omtrent hvor mange flere bor det i Tyskland enn i Frankrike?\n\nb) Hvor mange ganger Norges folketall bor det i Sverige, omtrent?", svar: "a) Omtrent 15 millioner flere (83,6 − 68,9 = 14,7). b) Omtrent dobbelt så mange (10,6 mot 5,6)." },
    { grad: 3, sp: "Skriv en landgåte med tre ledetråder til en medelev. Bruk form, naboer og kyst. Den første ledetråden skal være vanskeligst.", linjer: 3, svar: "For eksempel: 1. Jeg har fjorten nabo-øyer, men ingen naboland på hovedøya mi. 2. … Sjekk at den tredje ledetråden bare passer på ett land." },
    { grad: 4, sp: "Oskar sier: «Sennif er ikke medlem av FN. Altså finnes ikke Sennif.» Forklar hva som er galt med måten han tenker på, selv om han har rett om Sennif.", svar: "Det finnes steder som er land uten å være medlem av FN, for eksempel Vatikanstaten og Kosovo. Å mangle på lista beviser derfor ikke at noe ikke finnes. Lista er et spor, og vi trenger flere." },
    { grad: 5, sp: "Et kart viser Tsjekkia og Slovakia som to land, og Serbia og Montenegro som to land. Montenegro ble et eget land i 2006. Kosovo er tegnet som en del av Serbia.\n\na) Hva er det eldste kartet kan være?\n\nb) Hvorfor er det vanskelig å si hva det yngste kan være?", svar: "a) Fra 2006, for da ble Montenegro eget land. b) Kosovo erklærte seg som et eget land i 2008, og mange land, også Norge, er enige i det. Andre land er ikke det. Et kart uten Kosovo kan derfor være fra før 2008, eller laget senere av noen som ikke regner Kosovo som et land." }
  ] },
