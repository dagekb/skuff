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
  const [px, py] = kartPunkt("europa", 61, -15), kart = F.kart("europa", { d: -1, tekst: [["Atlanterhavet", 53.5, -19, "bla", 12]], punkt: [["Reykjavik", 64.1, -21.9, "ink"], ["Oslo", 59.9, 10.8, "ink"], ["London", 51.5, -.1, "ink"], ["Paris", 48.9, 2.4, "ink"], ["Madrid", 40.4, -3.7, "ink"], ["Roma", 41.9, 12.5, "ink"], ["Berlin", 52.5, 13.4, "ink", "h"], ["Aten", 38, 23.7, "ink"], ["Kyiv", 50.5, 30.5, "ink"], ["Moskva", 55.8, 37.6, "ink"]] });
  const m = kart.replace("</svg>", V.oy(px, py, 2.1) + `<text x="${rd(px)}" y="${rd(py + 27)}" font-size="16" font-weight="800" font-style="italic" text-anchor="middle" fill="var(--ink)" paint-order="stroke" stroke="#fff" stroke-width="3">Sennif</text><text x="${rd(px - 19)}" y="${rd(py + 9)}" font-size="13" font-weight="700" text-anchor="end" fill="var(--ink)" paint-order="stroke" stroke="#fff" stroke-width="3">Ekki</text></svg>`);
  const E = V.egtall(124, 40, 510, "#5a3a16"), prikker = Array.from({ length: 40 }, (_, i) => `<path d="M${36 + i * 16} 518l4 4l4 -4l-4 -4z" fill="#a5743a" opacity=".6"/>`).join("");
  const u = `<rect x="14" y="16" width="672" height="516" fill="#efdfb8" stroke="#8a6234" stroke-width="2"/><rect x="0" y="4" width="700" height="18" rx="9" fill="#7a4d22"/><rect x="0" y="526" width="700" height="18" rx="9" fill="#7a4d22"/><path d="M30 60l9 22M664 420l-14 26l8 14M90 24l5 12" stroke="#c2a46b" stroke-width="2" fill="none"/>`
    + `<text x="350" y="49" font-size="24" font-weight="800" text-anchor="middle" letter-spacing="14" fill="#5a3a16">EUROPA</text>` + V.inni(m, 32, 60, 636, 422) + `<rect x="32" y="60" width="636" height="422" fill="none" stroke="#5a3a16" stroke-width="3"/>`
    + (pynt ? prikker + E.ut + `<text x="392" y="508" font-size="21" font-weight="700" text-anchor="middle" fill="#5a3a16" letter-spacing="1">ΣΙΜΟΝ · ΦΡΙΔΑ · ΛΑΡΣ</text><text x="622" y="508" font-size="21" font-weight="700" text-anchor="middle" fill="#5a3a16" letter-spacing="3">MMIV</text>` : "");
  return F.svg(700, 548, u, { maks, alt: "Et gammelt veggkart over Europa. Sør for Island ligger en liten, grønn øy med navnet Sennif og hovedstaden Ekki. Nederst går en remse med pynt: noen buer og streker, noen greske bokstaver og bokstavene MMIV." });
};
// De ti bevisene, i den rekkefølgen klassen finner dem
V.bevis = [
  ["Øya er en innlandsstat.", "En øy har kyst hele veien rundt."],
  ["Hovedstaden Ekki.", "Verken Sennif eller Ekki står på noen liste over land og hovedsteder."],
  ["Øya ligger på 61° nord, 15° vest.", "Der er havet omtrent 2000 meter dypt."],
  ["Elva Nif er 900 km lang.", "Øya er bare 140 km lang."],
  ["29 grader i juli, og oliventrær.", "I Tórshavn, nesten like langt nord, er det 11 grader i juli."],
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
  const foto = lapp(28, 545, 216, 176, -6, `<rect x="10" y="10" width="196" height="128" fill="#b9cfd8"/>${barn(54, 44, FARGE.rod)}${barn(108, 72, FARGE.oransje)}${barn(162, 52, FARGE.turkis)}<rect x="30" y="58" width="156" height="46" fill="#efdfb8" stroke="#5a3a16" stroke-width="2"/><path d="M40 72c20 -16 36 6 60 -4s40 8 74 -2v26c-40 12 -80 -6 -134 6z" fill="${FARGE.gronn}" opacity=".6"/><text x="108" y="162" font-size="19" font-weight="700" text-anchor="middle" fill="#3a2a10">Hvem er de?</text>`);
  const mynt = `<g transform="translate(610 640)"><circle cx="4" cy="7" r="66" fill="#0004"/><circle r="66" fill="#d9a436" stroke="#8a6012" stroke-width="4"/><circle r="55" fill="none" stroke="#8a6012" stroke-width="2.500" stroke-dasharray="3 6"/><path d="M-8 26q-20 -4 -20 -24q0 -28 26 -30q20 -1 22 18l7 13l-8 3q1 12 -10 11l-2 12z" fill="#a8761c"/><text y="46" font-size="17" font-weight="800" text-anchor="middle" fill="#6a4608">79 f.Kr.</text></g>`;
  const skaar = `<g transform="translate(330 610)rotate(8)"><path d="M4 8L128 -10L168 52L112 104L22 86Z" fill="#0004"/><path d="M0 0L124 -16L162 46L108 98L18 80Z" fill="#c4693a" stroke="#6d3214" stroke-width="3"/><text x="76" y="54" font-size="31" font-weight="700" text-anchor="middle" fill="#2c1206" transform="rotate(-6 76 50)">ΘΕΜΙΣ</text></g>`;
  const glass = `<g><path d="M${X + 82} ${Y + 84}L${X + 176} ${Y + 180}" stroke="#4a2c10" stroke-width="30" stroke-linecap="round"/><path d="M${X + 82} ${Y + 84}L${X + 176} ${Y + 180}" stroke="#8a5a2a" stroke-width="20" stroke-linecap="round"/><circle cx="${X}" cy="${Y}" r="112" fill="#cfe6f7" stroke="#333b46" stroke-width="13"/><path d="M${X - 90} ${Y - 40}q30 -14 60 0t60 0M${X - 60} ${Y + 78}q30 -14 60 0t50 0M${X - 40} ${Y - 78}q22 -10 44 0t40 0" fill="none" stroke="#8fbfe4" stroke-width="4" stroke-linecap="round"/>${V.oy(X, Y - 8, 10)}<text x="${X}" y="${Y + 66}" font-size="32" font-weight="800" font-style="italic" text-anchor="middle" fill="#1d1a2f">Sennif?</text><path d="M${X - 78} ${Y - 58}a96 96 0 0 1 50 -36" stroke="#fff" stroke-width="11" fill="none" stroke-linecap="round" opacity=".85"/></g>`;
  const traad = (a, b) => `<path d="M${a[0]} ${a[1]}L${b[0]} ${b[1]}" stroke="#c22a1c" stroke-width="3.500"/>`, P = { o: [X, Y - 30], f: [132, 556], s: [408, 612], m: [610, 582], l: [532, 132] };
  const lap2 = lapp(520, 112, 212, 98, 5, `<text x="34" y="44" font-size="24" font-weight="800" fill="#3a2a10">61° nord</text><text x="34" y="76" font-size="24" font-weight="800" fill="#3a2a10">15° vest</text><text x="188" y="72" font-size="52" font-weight="800" text-anchor="middle" fill="${FARGE.rod}">?</text>`);
  return F.svg(760, 760, `<clipPath id="s5f"><rect width="760" height="760" rx="14"/></clipPath><g clip-path="url(#s5f)"><rect width="760" height="760" fill="#b98a55"/><g fill="#8f6535" opacity=".45">${Array.from({ length: 90 }, (_, i) => `<circle cx="${(i * 137) % 760}" cy="${(i * 211) % 760}" r="${1.5 + i % 3}"/>`).join("")}</g><rect x="0" y="78" width="760" height="${rd(kh + 24)}" fill="#efdfb8"/>${V.inni(kart, 0, 90, kb, kh)}<rect x="-5" y="66" width="770" height="24" fill="#7a4d22"/><rect x="-5" y="${rd(90 + kh)}" width="770" height="18" fill="#7a4d22"/>${foto}${skaar}${mynt}${lap2}${glass}${traad(P.o, P.f)}${traad(P.o, P.s)}${traad(P.o, P.m)}${traad(P.o, P.l)}${nal(P.f[0], P.f[1])}${nal(P.s[0], P.s[1])}${nal(P.m[0], P.m[1])}${nal(P.l[0], P.l[1])}${nal(P.o[0], P.o[1], "gul")}</g>`, { maks: 760, alt: "Et veggkart over Nord-Atlanteren med en øy under et forstørrelsesglass. Røde tråder går til et bilde av tre barn med et kart foran ansiktene, et potteskår, en mynt og en lapp med 61° nord, 15° vest." });
};
// To kloder: breddegradene bortover og lengdegradene fra pol til pol
V.kloder = () => {
  const R = 88, g = Math.PI / 180, kl = (cx, inni) => `<circle cx="${cx}" cy="112" r="${R}" fill="var(--kart-hav)" stroke="var(--ink)" stroke-width="2.500"/>${inni}`;
  const b = [60, 30, 0, -30, -60].map(v => { const y = 112 - R * Math.sin(v * g), w = R * Math.cos(v * g); return `<path d="M${rd(112 - w)} ${rd(y)}H${rd(112 + w)}" stroke="${v ? FARGE.bla : FARGE.rod}" stroke-width="${v ? 2.5 : 5}"/>` + F.tx(112 + R + 9, y + 6, v ? Math.abs(v) + "° " + (v > 0 ? "nord" : "sør") : "0° ekvator", { s: 15, a: "start", f: v ? "ink" : "rod" }); }).join("");
  const l = [-60, -30, 0, 30, 60].map(v => { const rx = R * Math.abs(Math.sin(v * g)); return v ? `<path d="M420 ${112 - R}A${rd(rx)} ${R} 0 0 ${v > 0 ? 1 : 0} 420 ${112 + R}" fill="none" stroke="${FARGE.bla}" stroke-width="2.500"/>` : `<path d="M420 ${112 - R}V${112 + R}" stroke="${FARGE.rod}" stroke-width="5"/>`; }).join("");
  const lt = [[-60, "60° V"], [0, "0°"], [60, "60° Ø"]].map(([v, t]) => { const x = 420 + R * Math.sin(v * g); return `<rect x="${rd(x - 25)}" y="101" width="50" height="21" rx="5" fill="var(--kort)" stroke="var(--ink)" stroke-width="1"/>` + F.tx(x, 117, t, { s: 14, f: v ? "ink" : "rod" }); }).join("");
  return F.svg(560, 240, kl(112, b) + kl(420, l) + lt + F.tx(112, 14, "Nordpolen", { s: 14 }) + F.tx(420, 14, "Nordpolen", { s: 14 }) + F.tx(112, 224, "Breddegrader", { s: 17 }) + F.tx(420, 224, "Lengdegrader", { s: 17 }), { maks: 540, alt: "To kloder. På den ene går breddegradene bortover, med ekvator på 0 grader. På den andre går lengdegradene fra pol til pol, med nullmeridianen i midten." });
};
// Rutenett på kartet over Norden, med øya
V.nettkart = () => { const sp = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + (b - a) * i / n), linje = [...[55, 60, 65, 70].map(b => ({ p: sp(-27, 32, 24).map(l => [b, l]), farge: "graa", pil: false })), ...[-20, -10, 0, 10, 20, 30].map(l => ({ p: sp(53, 72.5, 14).map(b => [b, l]), farge: "graa", pil: false }))]; return F.kart("norden", { d: -1, linje, punkt: [["Sennif?", 61, -15, "rod", "v"], ["Tórshavn", 62, -6.8, "ink", "h"], ["Bergen", 60.4, 5.3, "ink", "h"], ["Reykjavik", 64.1, -21.9, "ink", "h"]], tekst: [["55° N", 55.4, -22.5, "ink", 11], ["60° N", 60.5, -26, "ink", 11], ["65° N", 65.4, -6, "ink", 11], ["70° N", 70.4, 4, "ink", 11], ["20° V", 57.2, -20, "ink", 11], ["10° V", 57.2, -10, "ink", 11], ["0°", 57.2, 0, "ink", 11], ["10° Ø", 65.8, 10, "ink", 11], ["20° Ø", 57.2, 20, "ink", 11]], alt: "Kart over Norden med rutenett av breddegrader og lengdegrader. Sennif er merket på 61 grader nord og 15 grader vest." }); };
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
V.flaggark = (fra, til) => { const l = LANDLISTE.filter(x => x.del === "Europa" && KARTET.flagg[x.k]).sort((a, b) => a.navn.localeCompare(b.navn, "nb")).slice(fra, til), n = 5, W = 128, H = 108; return F.svg(n * W, Math.ceil(l.length / n) * H, l.map((x, i) => { const X = (i % n) * W, Y = Math.floor(i / n) * H; return V.inni(F.flagg(x.k), X + 25, Y + 4, 78, 58.5) + F.tx(X + W / 2, Y + 79, x.navn, { s: x.navn.length > 14 ? 13 : 15 }) + F.tx(X + W / 2, Y + 96, x.hovedstad, { s: 14, v: 500 }); }).join(""), { maks: 640, alt: "Flagg i Europa med navn og hovedstad" }); };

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
  "diskriminering": "At noen blir behandlet dårligere på grunn av for eksempel hudfarge, tro, kjønn eller hvem de er glad i. Det er forbudt.",
  "domstol": "Stedet der dommere avgjør om noen er skyldig, og hva straffen skal bli.",
  "drøfte": "Å se på en sak fra flere sider før du bestemmer deg.",
  "ekvator": "Den tenkte linja midt rundt jorda. Den er 0 grader bredde.",
  "farao": "Kongen i det gamle Egypt.",
  "flertall": "Mer enn halvparten.",
  "fordom": "En mening om noen du ikke kjenner, bare fordi de hører til en gruppe.",
  "fornorsking": "At staten ville gjøre samer, kvener og andre så norske som mulig og ta fra dem språket.",
  "forum": "Torget midt i en romersk by.",
  "førstehåndskilde": "En kilde fra en som var der selv da det skjedde.",
  "gradnett": "Nettet av bredde- og lengdegrader rundt jorda.",
  "grunnlov": "Den øverste loven i et land. Norge fikk sin i 1814.",
  "halvøy": "Land med hav på nesten alle kanter.",
  "heloter": "De ufrie som dyrket jorda for borgerne i Sparta.",
  "hieroglyfer": "Bildetegnene egypterne skrev med.",
  "historiker": "En som undersøker fortiden, mest gjennom skriftlige kilder.",
  "hormoner": "Beskjeder kroppen sender rundt med blodet. De setter i gang puberteten.",
  "innlandsstat": "Et land uten kyst.",
  "inkludere": "Å sørge for at alle får være med.",
  "jeg-budskap": "Å si hva du selv føler og ønsker, uten å anklage den andre.",
  "KI": "Kunstig intelligens: dataprogrammer som blant annet kan lage tekst og bilder som ser ekte ut.",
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
  "mobbing": "At en person blir plaget eller holdt utenfor gang på gang og ikke klarer å stoppe det selv.",
  "munning": "Stedet der ei elv renner ut i havet eller en sjø.",
  "nasjonale minoriteter": "Fem grupper som har levd lenge i Norge: jøder, kvener/norskfinner, rom, romanifolket/taterne og skogfinner.",
  "nomader": "Folk som flytter fast med dyrene sine gjennom året.",
  "norm": "Noe folk forventer at du gjør, selv om det ikke står skrevet noe sted.",
  "nullmeridianen": "Lengdegraden 0. Den går gjennom Greenwich i London.",
  "ostrakisme": "Avstemning i Aten der borgerne skrev et navn på et potteskår. En mann kunne bli sendt bort i ti år.",
  "overskudd": "Det som blir til overs når alle har fått det de trenger.",
  "papyrus": "Skrivemateriale som egypterne laget av en sivplante.",
  "personvern": "Retten til å bestemme hva andre får vite om deg.",
  "polarsirkelen": "Breddegraden på omtrent 66,5 grader. Nord for den er det midnattssol om sommeren og mørketid om vinteren.",
  "produktplassering": "Når et merke har betalt for å være med i en film, en serie eller et spill.",
  "provins": "Et område som romerne hadde erobret og styrte.",
  "pubertet": "Tida da kroppen forandrer seg fra barn til voksen.",
  "rasisme": "At noen blir behandlet dårligere eller sett ned på på grunn av hudfarge eller hvor de kommer fra.",
  "regel": "Noe som gjelder på ett sted, bestemt av dem som styrer der.",
  "republikk": "En stat uten konge, der de som styrer, blir valgt.",
  "retusjert": "Når et bilde er endret etterpå, for eksempel så huden ser glattere ut.",
  "samtykke": "Et frivillig ja. Du kan alltid ombestemme deg.",
  "sanksjon": "Det som skjer når noen bryter en norm eller regel, for eksempel sure blikk eller beskjed.",
  "senatet": "Forsamlingen av mektige menn i Roma.",
  "slave": "Et menneske som andre eier, og som må arbeide uten lønn og uten å kunne dra.",
  "småstat": "Et svært lite land, for eksempel Monaco eller San Marino.",
  "tidsregning": "Måten vi teller årene på.",
  "transperson": "En som kjenner seg som et annet kjønn enn det som ble bestemt ved fødselen.",
  "universell utforming": "Å bygge og lage ting slik at alle kan bruke dem.",
  "urfolk": "Folk som bodde i et område før dagens stater ble til, og som har eget språk og egen kultur. Samene er urfolk.",
  "ytringsfrihet": "Retten til å si og skrive det du mener.",
  "århundre": "Hundre år."
};

bok("samfunn-5", {
  navn: "Samfunnsfag 5", under: "Øya som ikke finnes", fag: ["samfunn"], trinn: 5, sett: ["samfunn-7"], tegn: ["tro", "jord", "kropp"], v: V, forside: () => V.forside(),
  om: "På veggen i 5B henger et gammelt kart over Europa. Sør for Island ligger en liten, grønn øy som ingen har hørt om. Den heter Sennif.\n\nHvis øya ikke finnes, må det kunne bevises. Og har noen tegnet den, må det gå an å finne ut hvem, når og hvorfor. Men da må du kunne lese kart og klima, regne med år før Kristus, vite hva bønder dyrket for 6000 år siden, og tyde egyptiske tall, greske bokstaver og romertall.\n\nPå veien møter du ekte øyer som aldri fantes, det som kanskje er verdens eldste klagebrev, en havn som sluttet å være en havn, og potteskår som noen kanskje jukset med. Du lærer også om lover, konflikter, mangfold, nettvett, reklame, penger og puberteten. Boka har oppgaver på fem nivåer, fasit og ordliste. Fire hemmeligheter er gjemt i kartet.",
  ord: ORDLISTA
}, () => [

/* ==================== 1 OPPDAG EUROPA ==================== */
{
  navn: "Oppdag Europa",
  laer: ["Finne landene i Europa på kartet, og kjenne hovedsteder og flagg", "Bruke breddegrader, lengdegrader og målestokk", "Forklare hvordan hav, fjell, elver og klima virker inn på livet til folk", "Fortelle hvordan land samarbeidet om å redde ei elv"],
  inn: [
    `Den første skoledagen i 5B på Kvernhaug skole går prosjektoren i stykker. Den sier puff, og så lukter det svidd.

    «Da tar vi det på gamlemåten,» sier Simon. Han er læreren deres, og 5B er den første klassen hans her på skolen. Han haler i en snor over tavla, og ned ruller et stort kart over Europa. Det er sprukket i kantene og lukter loft.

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

    De andre finner du ved hjelp av naboene. Tyskland er det beste stedet å begynne, for det landet har ni naboer. Følg grensen rundt med klokka fra Danmark i nord: Polen, Tsjekkia, Østerrike, Sveits, Frankrike, Luxembourg, Belgia og Nederland. Kan du den runden, kan du nesten en firedel av landene i Europa.`,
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
    Land er veldig ulike i størrelse, også når det gjelder folk. Diagrammet viser hvor mange som bodde i noen av landene 1. januar 2025.`,
    { f: F.soyler([["Tyskland", 83.6, "gronn"], ["Frankrike", 68.9, "gronn"], ["Italia", 58.9, "rod"], ["Spania", 49.1, "rod"], ["Sverige", 10.6, "bla"], ["Norge", 5.6, "bla"], ["Estland", 1.4, "oransje"], ["Island", .4, "bla"]], { over: true, b: 520, h: 210 }), t: "Millioner innbyggere 1. januar 2025. Kilde: Eurostat, som samler tall fra landene i Europa." }
  ], oppg: [
    { grad: 1, sp: "Hvilke fem land er med i Norden? Hvilke tre av dem heter Skandinavia?", svar: "Norge, Sverige, Danmark, Finland og Island. Skandinavia er Norge, Sverige og Danmark." },
    { grad: 2, sp: "Bruk søylediagrammet over folketall.\n\na) Omtrent hvor mange flere bor det i Tyskland enn i Frankrike?\n\nb) Hvor mange ganger Norges folketall bor det i Sverige, omtrent?", svar: "a) Omtrent 15 millioner flere (83,6 − 68,9 = 14,7). b) Omtrent dobbelt så mange (10,6 mot 5,6)." },
    { grad: 3, sp: "Skriv en landgåte med tre ledetråder til en medelev. Bruk form, naboer og kyst. Den første ledetråden skal være vanskeligst.", linjer: 3, svar: "For eksempel om Italia: 1. To småstater ligger inne i meg. 2. Jeg grenser til Frankrike, Sveits, Østerrike og Slovenia. 3. Jeg ligner en støvel." },
    { grad: 4, sp: "Oskar sier: «Sennif er ikke medlem av FN. Altså finnes ikke Sennif.» Forklar hva som er galt med måten han tenker på, selv om han har rett om Sennif.", svar: "Det finnes steder som er land uten å være medlem av FN, for eksempel Vatikanstaten og Kosovo. Å mangle på lista beviser derfor ikke at noe ikke finnes. Lista er et spor, og vi trenger flere." },
    { grad: 5, sp: "Et kart viser Tsjekkia og Slovakia som to land, og Serbia og Montenegro som to land. Montenegro ble et eget land i 2006. Kosovo er tegnet som en del av Serbia.\n\na) Hva er det eldste kartet kan være?\n\nb) Hvorfor er det vanskelig å si hva det yngste kan være?", svar: "a) Fra 2006, for da ble Montenegro eget land. b) Kosovo erklærte seg som et eget land i 2008, og mange land, også Norge, er enige i det. Andre land er ikke det. Et kart uten Kosovo kan derfor være fra før 2008, eller laget senere av noen som ikke regner Kosovo som et land." }
  ] },
  /* ---------- 1B ---------- */
  { navn: "Hovedsteder og flagg", ferd: ["sf5-hovedsteder"], km: "KM14688", inn: [
    `«Ekki er hovedstaden,» leser Jakub. «Men hva gjør egentlig en by til hovedstad?»

    **Hovedstaden** er byen landet blir styrt fra. Der holder som regel både regjeringen og parlamentet til. (Parlamentet er forsamlingen som vedtar lovene. I Norge heter det Stortinget.) Andre land har ambassader der. Det må altså finnes noen som styrer, for at en by skal være hovedstad.

    Mange tror at hovedstaden alltid er den største byen. Ofte er det slik, men ikke alltid.`,
    { feil: "Hovedstaden i Sveits må være Zürich, og hovedstaden i Tyrkia må være Istanbul, for de er størst og mest kjent.", rett: "Hovedstaden i Sveits er **Bern**, og hovedstaden i Tyrkia er **Ankara**. Det er regjeringen som avgjør, ikke størrelsen." },
    `### Lær dem i ruter
    45 hovedsteder i en lang liste er kjedelig og vanskelig. Lag heller reiser av dem.`,
    { f: F.kart("europa", { d: -1, elver: ["Donau", "Seinen", "Themsen"], utsnitt: [36, -10, 62.5, 33], punkt: [["Oslo", 59.9, 10.8, "bla", "v"], ["Stockholm", 59.3, 18.1, "bla", "v"], ["", 60.2, 24.9, "bla"], ["København", 55.7, 12.6, "bla", "v"], ["", 59.4, 24.8, "oransje"], ["Riga", 56.9, 24.1, "oransje", "h"], ["Vilnius", 54.7, 25.3, "oransje", "h"], ["London", 51.5, -.1, "rod", "v"], ["Paris", 48.9, 2.4, "rod", "v"], ["Berlin", 52.5, 13.4, "rod", "v"], ["Madrid", 40.4, -3.7, "rod", "h"], ["Lisboa", 38.7, -9.1, "rod", "h"], ["Roma", 41.9, 12.5, "rod", "h"], ["Aten", 38, 23.7, "rod", "h"], ["Wien", 48.2, 16.4, "lilla", "v"], ["", 48.15, 17.1, "lilla"], ["Budapest", 47.5, 19, "lilla", "h"], ["Beograd", 44.8, 20.5, "lilla", "h"], ["Kyiv", 50.5, 30.5, "gronn", "v"], ["Warszawa", 52.2, 21, "oransje", "v"], ["Brussel", 50.85, 4.35, "rod", "h"]], tekst: [["Helsingfors", 60.9, 26.5, "ink", 12], ["Tallinn", 58.6, 27, "ink", 12], ["Bratislava", 49.1, 18.6, "ink", 12]] }), t: "Hovedsteder i Europa. Fire av dem ligger på en lang, blå tråd: elva Donau." },
    `**Nord-ruta:** Reykjavik, Oslo, København, Stockholm, Helsingfors. *Reykjavik* er hovedstaden som ligger lengst nord i Europa. *København* betyr «kjøpmennenes havn». *Stockholm* er bygd på fjorten øyer.

    **Baltikum-ruta:** Tallinn, Riga, Vilnius. Fra nord til sør, akkurat som landene.

    **Elve-ruta:** *London* ligger ved Themsen og *Paris* ved Seinen. *Wien*, *Bratislava*, *Budapest* og *Beograd* ligger alle ved Donau. Ingen annen elv i verden går gjennom så mange hovedsteder. *Praha* er også en berømt by ved ei elv, men den heter Vltava.

    **Sol-ruta:** Lisboa, Madrid, Roma, Aten. Inne i Roma ligger et eget lite land, Vatikanstaten, der paven bor. Aten kommer du tilbake til i kapittel 4.`,
    { visste: "Berlin var delt av en mur fra 1961 til 1989. Den gikk tvers gjennom gater og parker, og familier som bodde på hver sin side, fikk ikke besøke hverandre når de ville. Tyskland var to land den gangen. I 1990 ble de ett land igjen.", navn: "En by med en mur i midten" },
    { eks: "Hvilken by er dette? «Jeg er hovedstad i et lite land, men mange viktige avgjørelser for hele Europa blir tatt her.»", los: ["**Et lite land** utelukker Paris, Berlin, Madrid og Roma.", "**Avgjørelser for hele Europa:** Tjuesju land (i 2026) samarbeider i Den europeiske union, EU. Hvor holder EU til?", "EU har mange av kontorene sine i **Brussel**, hovedstaden i Belgia. Derfor hører du ofte «Brussel har bestemt» i nyhetene. Da er det EU de mener.", "Norge er ikke med i EU, men samarbeider tett med de landene som er det."] },
    `### Et flagg er en fortelling
    Et flagg er laget for å bli kjent igjen på lang avstand. Se etter tre ting: **mønsteret**, **fargene** og **retningen**.`,
    { rad: [{ f: F.flagg("DK"), t: "**Kors** litt til venstre: nordiske flagg. Det danske er eldst." }, { f: F.flagg("IT"), t: "**Stående** grønt, hvitt og rødt: Italia" }, { f: F.flagg("HU"), t: "**Liggende** rødt, hvitt og grønt: Ungarn" }, { f: F.flagg("GB"), t: "**Tre kors** oppå hverandre: Storbritannia" }] },
    `Bak mange flagg ligger det en tanke. I det irske flagget står grønt og oransje for to grupper som lenge var i konflikt, og det hvite i midten er fred mellom dem. I det ukrainske flagget kan du se en blå himmel over en gul kornåker. EU-flagget har tolv stjerner. Mange tror det er én for hvert land, men tallet tolv er valgt fordi det står for noe helt og ferdig, som månedene i et år.`,
    { rad: [{ f: F.flagg("IE"), t: "Irland" }, { f: F.flagg("UA"), t: "Ukraina" }, { f: F.flagg("EU"), t: "EU" }, { f: F.flagg("SAPMI"), t: "Samefolkets flagg, fra 1986. Det er felles for samene i Norge, Sverige, Finland og Russland." }] },
    { f: V.flaggark(0, 20), t: "Flagg, land og hovedsteder, del 1." },
    { f: V.flaggark(20, 38), t: "Del 2. Dette er 38 av landene i Europa med hovedsteder. De sju siste har små våpenskjold eller mønstre i flagget: Andorra (Andorra la Vella), Liechtenstein (Vaduz), Malta (Valletta), Moldova (Chișinău), Montenegro (Podgorica), San Marino (San Marino) og Vatikanstaten." },
    { gjor: "Lag 20 små kort. Skriv et land på den ene siden og hovedstaden på den andre, og tegn gjerne flagget. Legg dem i to bunker: «kan» og «kan ikke ennå». Øv bare på den andre bunken, to minutter hver dag i en uke. Tell hvor mange kort som flytter seg.", navn: "To minutter om dagen" },
    `Risten går gjennom alle hovedstedene. Ekki er ikke der. Ingen regjering, ikke noe parlament og ingen ambassader. Det blir bevis nummer to.`
  ], oppg: [
    { grad: 2, sp: "Skriv hovedstedene i de fire landene: Norge, Sverige, Danmark og Finland. Hvilken av de fem nordiske hovedstedene mangler?", svar: "Oslo, Stockholm, København og Helsingfors. Reykjavik på Island mangler." },
    { grad: 3, sp: "Du reiser med båt nedover Donau fra vest til øst. Skriv de fire hovedstedene i den rekkefølgen du kommer til dem, og landet hver av dem hører til.", svar: "Wien (Østerrike), Bratislava (Slovakia), Budapest (Ungarn), Beograd (Serbia)." },
    { grad: 4, sp: "Tegn et flagg til klassen din. Det skal ha høyst tre farger og ett mønster, og det skal kunne kjennes igjen fra den andre siden av skolegården. Forklar hva fargene og mønsteret betyr.", linjer: 3, svar: "Et godt flagg er enkelt, har klare farger som skiller seg fra hverandre, og en betydning alle i klassen kan være med på." },
    { grad: 5, sp: "Noen land har lagt hovedstaden til en mindre by i stedet for den største. Finn to gode grunner til å gjøre det.", linjer: 2, svar: "For eksempel: Byen ligger mer midt i landet, så den er lettere å nå for alle. Den største byen får ikke all makta. Byen er lettere å forsvare. To store byer slipper å krangle om hvem som skal være hovedstad." }
  ] },
  /* ---------- 1C ---------- */
  { navn: "Gradnett og målestokk", ferd: ["sf5-gradnett"], km: "KM14688", inn: [
    `På arket står det to tall: *61° nord, 15° vest*. «Det er nesten som en adresse,» sier Idil. Hun har rett. Med to tall kan du peke ut et hvilket som helst sted på jorda, også midt på havet der det ikke finnes et eneste skilt.

    ### Et nett rundt hele kloden
    Folk har lagt et tenkt nett av linjer rundt jorda. Det heter **gradnettet**, og det består av to slags linjer.`,
    { f: V.kloder(), t: "Breddegradene går bortover. Lengdegradene går fra pol til pol." },
    `**Breddegradene** ligger som trinnene på en stige. De forteller hvor langt **nord** eller **sør** du er. **Ekvator**, midt på, er 0 grader. Nordpolen er 90 grader nord, og Sørpolen er 90 grader sør. Den nordlige **polarsirkelen** ligger på omtrent 66,5 grader. Nord for den er det midnattssol om sommeren.

    **Lengdegradene** går fra pol til pol, som båtene i en appelsin. De forteller hvor langt **øst** eller **vest** du er. Men hvor skal man begynne å telle? Jorda har ingen naturlig start den veien. I 1884 ble mange land enige om at null skulle gå gjennom Greenwich i London. Den linja heter **nullmeridianen**.`,
    { regel: "Bredden kommer alltid først: opp stigen (nord eller sør), og så bortover (øst eller vest). Oslo ligger på omtrent 60° nord, 11° øst.", navn: "Bredde først" },
    { f: V.nettkart(), t: "Følg linjene. Sennif skal ligge litt nord for 60° nord, midt mellom 10° og 20° vest." },
    { eks: "Hvor er skipet? Et skip sender disse tallene: 65° nord, 0°.", los: ["**Bredde først.** Finn linja for 65° nord på kartet over.", "**Så lengde.** 0° er nullmeridianen, rett nord for London.", "**Der linjene krysser hverandre,** er skipet. Det er i havet mellom Island og Norge.", "Hadde du byttet om tallene, 0° nord og 65° øst, ville skipet vært i Det indiske hav."] },
    `### Bevis nummer tre
    Nå kan klassen undersøke stedet der øya skal ligge. Forskere har målt hvor dypt havet er, og målingene er samlet i kart som alle kan bruke. Hedda finner dybden for 61° nord, 15° vest. Der er det omtrent **2000 meter** ned til havbunnen.`,
    { f: V.havbunn(), t: "Havet langs 15° vest, sett fra siden. Høydene er forstørret mye. Kilde: havdybdekartet ETOPO1." },
    `«Kanskje øya er et veldig høyt fjell,» sier Oskar. Men da måtte fjellet ha vist på målingene. Det gjør det ikke. Rundt 61 grader er havbunnen dyp og ganske flat i mange mil.

    I dag bruker nesten alle **GPS** for å finne ut hvor de er. En mottaker i telefonen tar imot signaler fra satellitter og regner ut bredde og lengde. Før det brukte sjøfolk **kompasset**, som peker mot nord, og stjernene. **Nordstjernen** står nesten rett over Nordpolen. Jo høyere den står på himmelen, jo lenger nord er du.`,
    { visste: "På 0° nord, 0° øst ligger ingenting. Det er åpent hav vest for Afrika. Likevel er det et av de «travleste» stedene på mange digitale kart. Når noen glemmer å fylle inn tallene, setter datamaskinen bilder, butikker og flyplasser akkurat der.", navn: "Stedet der ingen bor" },
    `### Hvor mye er kartet krympet?
    Et kart må være mindre enn virkeligheten. **Målestokken** forteller hvor mye mindre. Står det 1 : 50 000, betyr det at 1 cm på kartet er 50 000 cm ute i terrenget.

    50 000 cm er vanskelig å se for seg. Stryk to nuller for å få meter: 500 meter. Stryk tre til for å få kilometer.`,
    { f: V.maalstav(4, "4 cm på kartet = 2 km ute (1 : 50 000)") },
    { eks: "Veggkartet har målestokken 1 : 5 000 000. Sennif er 2,8 cm lang på kartet. Hvor lang skal øya være i virkeligheten? Og kan elva Nif være 900 km?", los: ["**1 cm på kartet** er 5 000 000 cm. Stryk to nuller: 50 000 m. Stryk tre til: 50 km.", "**2,8 cm** er da $2{,}8 \\cdot 50 = 140$ km. Det stemmer med arket.", "**Elva** skal være 900 km. $900 : 140$ er litt over 6. Elva måtte ha gått fram og tilbake over hele øya mer enn seks ganger!", "Ei elv svinger, men ikke så mye. Dette er bevis nummer fire."] },
    { feil: "Et kart i 1 : 1 000 000 viser flest detaljer, for tallet er størst.", rett: "Det er omvendt. Jo **mindre** tall etter kolon, jo mindre er kartet krympet, og jo flere detaljer får plass. På et turkart i 1 : 50 000 ser du stier. På et kart over Europa er selv Oslo bare en prikk." },
    { gjor: "Mål klasserommet eller rommet ditt med målebånd. Tegn det i målestokken 1 : 50. Da er 1 meter i virkeligheten 2 cm på arket. Tegn inn dører, vinduer og møbler. Finn så rommet ditt på et digitalt kart, og skriv bredden og lengden på tegningen.", navn: "Rommet ditt som kart" }
  ], oppg: [
    { grad: 1, sp: "Skriv bredde eller lengde.\n\na) Ekvator er 0 grader …\n\nb) Nullmeridianen er 0 grader …\n\nc) Går fra pol til pol …", svar: "a) bredde. b) lengde. c) lengde (lengdegradene)." },
    { grad: 2, sp: "Bruk kartet med rutenett.\n\na) Omtrent hvilken bredde og lengde har Bergen?\n\nb) Hvilken by ligger på omtrent 64° nord, 22° vest?", svar: "a) Omtrent 60° nord, 5° øst. b) Reykjavik." },
    { grad: 3, sp: "Et turkart er i 1 : 50 000. Stien fra parkeringsplassen til hytta er 7 cm på kartet.\n\na) Hvor mange kilometer er det?\n\nb) På et annet kart er den samme stien 14 cm. Hvilken målestokk har det kartet?", svar: "a) 1 cm er 500 m, så 7 cm er 3500 m = 3,5 km. b) Stien er dobbelt så lang på kartet, så det er krympet halvparten så mye: 1 : 25 000." },
    { grad: 4, sp: "Fra Sennif til Tórshavn er det 9 cm på veggkartet (1 : 5 000 000).\n\na) Hvor langt er det?\n\nb) Ferga på arket går i 30 km i timen. Hvor lenge ville turen vart?", svar: "a) 9 · 50 km = 450 km. b) 450 : 30 = 15 timer." },
    { grad: 5, sp: "En flyger skriver: «Jeg var på 95° nord, 20° øst.» Hvordan vet du at det er feil, uten å se på noe kart?", svar: "Breddegradene slutter på 90, for der er Nordpolen. Du kan ikke komme lenger nord enn 90° nord." }
  ] },
  /* ---------- 1D ---------- */
  { navn: "Naturen i Europa og livet til folk", ferd: ["sf5-europanatur"], km: "KM14688", inn: [
    `«29 grader i juli,» leser Jakub. «Det er varmere enn hos bestemor i Polen. Kan det være så varmt så langt nord i havet?»

    For å svare må de vite hva som bestemmer klimaet i Europa. Begynn med å se på kartet hva naturen har å by på.`,
    { f: F.kart("europa", { d: -1, elver: ["Donau", "Rhinen", "Volga", "Seinen", "Themsen", "Dnipro"], fjell: ["Skandinavia", "Alpene", "Pyreneene", "Karpatene", "Ural", "Kaukasus"], tekst: [["Atlanterhavet", 48, -17, "bla", 13], ["Nordsjøen", 56.3, 3.2, "bla", 11], ["Østersjøen", 57.6, 19.6, "bla", 10], ["Middelhavet", 36.2, 17, "bla", 13], ["Svartehavet", 43.4, 34.3, "bla", 11], ["Barentshavet", 72, 36, "bla", 11], ["Adriaterhavet", 43, 15.6, "bla", 8.5], ["Alpene", 45.4, 9.4, "brun", 11], ["Pyreneene", 41.8, .8, "brun", 10], ["Karpatene", 47.3, 26.5, "brun", 10], ["Ural", 61, 55.5, "brun", 11], ["Kaukasus", 44.7, 43.5, "brun", 10], ["Donau", 46.1, 16.6, "ink", 9.5], ["Rhinen", 51.3, 9.6, "ink", 9.5], ["Volga", 54, 46, "ink", 9.5]] }), t: "Hav, fjell og elver i Europa." },
    `**Hav på tre kanter.** Atlanterhavet ligger i vest, Middelhavet i sør og Barentshavet i nord. Nordsjøen og Østersjøen stikker inn i landet, og Svartehavet ligger i sørøst. Få steder i Europa er det veldig langt til kysten.

    **Fjell som vegger.** *Alpene* er de høyeste fjellene midt i Europa. Høyest er Mont Blanc, som er litt over 4800 meter. *Pyreneene* ligger mellom Frankrike og Spania, *Karpatene* går i en bue gjennom Romania, og *Ural* og *Kaukasus* er grensen mot Asia.

    **Elver som veier.** *Rhinen* begynner i Alpene og renner nordover til Nordsjøen. *Donau* begynner i Tyskland og renner østover til Svartehavet. *Volga* i Russland er den lengste elva i Europa og ender i Kaspihavet. Stedet der ei elv begynner, heter **kilden**, og stedet der den slutter, heter **munningen**.`,
    `### Tre ting som bestemmer klimaet
    **1. Hvor langt nord du er.** Jo lenger nord, jo lavere står sola, og jo mindre varmer den.

    **2. Hvor nær havet du er.** Vann blir sakte varmt og sakte kaldt. Om vinteren gir havet fra seg varme, og om sommeren kjøler det. I tillegg kommer varmt vann fra sørvest med **Golfstrømmen** og strømmen som fortsetter mot Norge. Derfor er havnene langs norskekysten isfrie om vinteren.

    **3. Hvor høyt oppe du er.** Jo høyere, jo kaldere. På fjelltopper i Italia ligger det snø hele året.`,
    { tab: [["Sted", "Hvor", "Januar", "Juli", "Forskjell"], ["Moskva", "langt inne i landet, 56° nord", "−6 °C", "20 °C", "26 grader"], ["Bergen", "ved kysten, 60° nord", "3 °C", "16 °C", "13 grader"], ["Aten", "ved Middelhavet, 38° nord", "10 °C", "29 °C", "19 grader"], ["Tórshavn", "midt i havet, 62° nord", "4 °C", "11 °C", "7 grader"]], t: "Omtrent hvor varmt det pleier å være i gjennomsnitt, dag og natt. Tallene for Tórshavn er for 1991–2020 og kommer fra DMI, det danske meteorologiske instituttet." },
    { tenk: "Bergen ligger lenger nord enn Moskva, men har mye mildere vinter. Hvorfor?", svar: "Bergen ligger ved havet, som gir fra seg varme om vinteren. Moskva ligger langt inne i landet, og der blir det fort kaldt når sola står lavt." },
    `### Bevis nummer fem
    Tórshavn på Færøyene ligger på nesten samme bredde som Sennif skal gjøre, og har hav på alle kanter. Midt i juli er det elleve grader der. Et sted 45 mil unna, i det samme kalde havet, kan ikke ha 29 grader. Det er sommeren i Aten!

    Og olivene? Oliventrær trenger milde vintre og lange, varme og tørre somre. Slik er **middelhavsklimaet**. Der dyrker folk oliven, druer og appelsiner. På øyer i Nord-Atlanteren blåser det så mye at det nesten ikke vokser trær i det hele tatt. Den som skrev arket, har lånt klimaet fra Hellas.`,
    { tab: V.bevisliste(1, 5), t: "Bevislista til 5B etter fem uker." },
    `### Naturen former livet
    Se for deg en kystbygd i Norge for to hundre år siden. Fjellet går bratt i sjøen. Det er lite flat jord, men mye fisk. Hva gjør folk da?`,
    { f: F.flyt(["Lite flat jord, men mye fisk i havet", "Familiene fisker og har en liten gård med noen dyr", "Fisken blir tørket og solgt, så folk trenger havner", "Det vokser fram tettsteder rundt havnene"], { d: -1 }), t: "Naturen ga folk noen muligheter og stengte for andre." },
    `Slik er det mange steder:

    - På **Island** kommer varmt vann opp av bakken. Det blir ledet i rør til husene, og omtrent ni av ti hus blir varmet opp slik.
    - Rundt vulkanen **Etna** på Sicilia tar folk en risiko fordi gammel lava blir til svært god jord.
    - I **Ukraina** er jorda svart og næringsrik. Landet dyrker korn som blir sendt til mange andre land.
    - Langs **Rhinen** ligger byer og fabrikker tett, for lastebåtene kan frakte tunge varer billig helt til havet.
    - I land med mye regn og høye fjell, som **Norge**, gir fossene strøm.

    Naturen kan også være farlig. Ved Middelhavet gjør de tørre somrene at skogen lett tar fyr, og i Alpene går det snøskred.`,
    `### Folk former naturen
    I **Nederland** ligger omtrent en firedel av landet lavere enn havet. Slik var det ikke fra starten. I hundrevis av år har folk bygd **diker**, lange voller som holder havet ute, og pumpet vannet bort. Først brukte de vindmøller, og i dag bruker de motorer. Bak dikene ligger åkrer, byer og en av de største flyplassene i Europa.`,
    { f: V.dike(), t: "Diket holder havet ute. Pumpene må gå hele tiden, ellers kommer vannet tilbake." },
    { feil: "Jo lenger nord, jo kaldere er det alltid.", rett: "Bredden er bare én av tre ting. Havet, høyden og avstanden til kysten betyr også mye. Januar i Bergen er mildere enn januar i Moskva, og toppen av Mont Blanc er kaldere enn Nordkapp." },
    { snakk: "Se på kartet over stedet der du bor. Hvorfor ble det en by, en bygd eller et boligområde akkurat der? Finn minst to grunner som har med naturen å gjøre. Hva har mennesker forandret?" }
  ], oppg: [
    { grad: 1, sp: "Hvilket hav?\n\na) Mellom Norge og Storbritannia\n\nb) Mellom Europa og Afrika\n\nc) Der Donau renner ut", svar: "a) Nordsjøen. b) Middelhavet. c) Svartehavet." },
    { grad: 3, sp: "Bruk temperaturtabellen.\n\na) Hvilket sted har størst forskjell mellom januar og juli, og hvilket har minst?\n\nb) Forklar hvorfor.", svar: "a) Størst: Moskva (26 grader). Minst: Tórshavn (7 grader). b) Moskva ligger langt fra havet, der det blir både svært kaldt og varmt. Tórshavn har hav på alle kanter, og havet varmer om vinteren og kjøler om sommeren." },
    { grad: 4, sp: "En familie vil starte gård. Velg tre av stedene Island, Sicilia, Ukraina og Nederland. Skriv en fordel og en ulempe ved naturen på hvert sted.", linjer: 4, svar: "For eksempel: Island: varmt vann til drivhus, men kort og kjølig sommer. Sicilia: god vulkanjord og mye sol, men tørre somre og en vulkan som kan få utbrudd. Ukraina: svært god jord, men kalde vintre. Nederland: flatt og lett å dyrke, men landet må beskyttes mot havet." },
    { grad: 5, sp: "Havet stiger sakte fordi jorda blir varmere. Hvilke av disse stedene får problemer først: Nederland, Sveits, Venezia eller Moskva? Forklar. Hva kan folk gjøre?", linjer: 3, svar: "Nederland og Venezia, for de ligger helt ved havet og svært lavt. Sveits og Moskva ligger høyt eller langt fra kysten. Folk kan bygge høyere diker og porter som stenger vannet ute, flytte hus, og alle land kan slippe ut mindre klimagasser." }
  ] },
  /* ---------- 1E ---------- */
  { navn: "Elva som ingen eide alene", ferd: [], km: "KM14692", inn: [
    `Et kart har grenser med tydelige streker. Naturen bryr seg ikke om dem. En laks som svømmer opp Rhinen, passerer flere land uten pass. Og heller du gift i elva i Sveits, kommer den til Nederland en drøy uke senere.

    ### Fisken som forsvant
    For 150 år siden var Rhinen full av laks. Folk levde av å fiske den. Så kom fabrikkene, og byene vokste. Alle brukte elva til to ting på en gang: De hentet vann fra den, og de tømte kloakk og kjemikalier i den. Ved elva ble det også bygd demninger som laksen ikke kom forbi. Rundt 1950 var laksen borte.

    Hvem hadde skylda? Alle pekte oppover elva. Nederland, som ligger ved munningen, fikk skitten fra alle de andre.`,
    { f: F.kart("europa", { d: -1, farg: { CH: "rod", AT: "graa", DE: "oransje", FR: "gul", NL: "bla", LI: "graa" }, elver: ["Rhinen"], navn: ["CH", "DE", "FR", "NL", "AT"], punkt: [["Basel", 47.56, 7.59, "ink", "v"], ["Rotterdam", 51.92, 4.48, "ink", "v"]], utsnitt: [45.6, -2, 54.2, 17] }), t: "Rhinen renner fra Alpene til Nordsjøen. Den går gjennom eller langs seks land: Sveits, Liechtenstein, Østerrike, Tyskland, Frankrike og Nederland." },
    `### Natta da elva ble rød
    1. november 1986 brant det i et lager med sprøytemidler nær Basel i Sveits. Brannfolkene slukket med store mengder vann. Vannet tok med seg giften og et rødt fargestoff ut i Rhinen. Fisken døde langs hundrevis av kilometer.

    Nå skjønte alle at ingen kunne redde elva alene. Landene hadde hatt et felles utvalg siden 1950, men det hadde gått sakte. I 1987 ble de enige om en plan med tydelige mål: Utslippene av de farligste stoffene skulle halveres, og laksen skulle tilbake.`,
    { f: F.flyt(["Fabrikker og byer langs elva slipper ut gift og kloakk", "Laksen dør ut, og folk nederst får dårlig drikkevann", "Brannen i 1986 viser hvor galt det kan gå", "Landene lager en felles plan med mål og kontroll", "Renseanlegg og fisketrapper blir bygd", "Laksen kommer tilbake, men trenger fortsatt hjelp"], { d: -1 }) },
    `### Virket det?
    Ja, et godt stykke på vei. Byene bygde renseanlegg. Fabrikkene fikk strenge krav. Ved demningene ble det laget fisketrapper, og det ble satt ut små lakseunger. Fra 1990 til 2012 ble det talt over 6900 voksne laks som var kommet tilbake fra havet.

    Men ingen kan si at jobben er ferdig. I tørre og varme somre blir vannet for lavt og for varmt for laksen. Noen demninger er fortsatt i veien.`,
    { regel: "**Bærekraftig** betyr at vi får det vi trenger, uten å ødelegge for dem som kommer etter oss. Rhinen viser tre ting: Problemer krysser grenser. Da må løsningen gjøre det også. Og det hjelper å sette mål som kan måles.", navn: "Hva Rhinen lærer oss" },
    { tenk: "Hvorfor er «vi skal ta bedre vare på elva» et dårligere mål enn «utslippene skal halveres på ti år»?", svar: "Det første målet kan ingen sjekke. Det andre kan måles, og da ser alle om landene gjør det de har lovet." },
    { gjor: "Finn et problem i nærheten som flere må løse sammen: søppel i en bekk, farlig trafikk ved skolen eller mat som blir kastet. Tegn en flyt som den over: Hva er årsaken? Hva fører det til? Hvem må være med på løsningen? Lag ett mål som kan måles, og send forslaget til noen som kan gjøre noe med det.", navn: "Lag en plan for noe nær deg" }
  ], oppg: [
    { grad: 1, sp: "Hvilken vei renner Rhinen? Hvilket land får vannet til slutt?", svar: "Fra Alpene i sør mot Nordsjøen i nord. Nederland får vannet til slutt." },
    { grad: 2, sp: "Sett i riktig rekkefølge: Landene lager en felles plan · Laksen er borte · Laks blir talt i elva igjen · Det brenner i et lager ved Basel", svar: "Laksen er borte (rundt 1950) · Det brenner i et lager ved Basel (1986) · Landene lager en felles plan (1987) · Laks blir talt i elva igjen (fra 1990)." },
    { grad: 3, sp: "Hvorfor kunne ikke Nederland løse problemet alene?", svar: "Mesteparten av forurensningen kom fra land lenger opp i elva. Nederland kunne rense sitt eget utslipp, men ikke stoppe det som kom med vannet." },
    { grad: 4, sp: "Finn en utfordring i verden i dag som ligner Rhinen: noe ingen land kan løse alene. Forklar hva problemet er, og hvorfor landene må samarbeide.", linjer: 4, svar: "For eksempel plast i havet: Plasten flyter dit strømmen går, og havet mellom landene er det ingen som eier alene. Rydder bare ett land, fortsetter plasten å komme fra andre." },
    { grad: 5, sp: "Land øverst i ei elv kan tjene penger på å slippe ut skitt, mens land nederst må betale for å rense. Foreslå en regel som ville vært rettferdig. Hvem kan være uenig i den, og hvorfor?", linjer: 4, svar: "For eksempel: Den som forurenser, skal betale for å rydde opp. Fabrikker øverst i elva kan være uenige, fordi varene deres blir dyrere enn varene til andre som slipper å betale. Derfor er det viktig at regelen gjelder for alle landene samtidig." }
  ] }
  ],
  sam: [
    "Europa har **rundt femti land**. Noen ligger i to verdensdeler, så tallet er ikke helt sikkert.",
    "Lær landene bit for bit. Bruk **formen** og **naboene**. Et land uten kyst er en **innlandsstat**.",
    "**Hovedstaden** er byen landet blir styrt fra. Den er ikke alltid størst: Bern og Ankara.",
    "Nordiske flagg har kors. Andre har striper som står eller ligger.",
    "**Bredde først** (nord eller sør), så **lengde** (øst eller vest). Ekvator og nullmeridianen er 0.",
    "**Målestokk 1 : 50 000:** 1 cm på kartet er 500 m ute. Lite tall etter kolon gir mange detaljer.",
    "Klimaet avhenger av hvor langt **nord**, hvor nær **havet** og hvor **høyt oppe** et sted er.",
    "Naturen former livet til folk, og folk former naturen, som dikene i Nederland.",
    "Forurensning krysser grenser. Derfor måtte landene langs **Rhinen** samarbeide.",
    "Saken så langt: fem bevis for at Sennif ikke finnes. Kartet er trykt mellom 1993 og 2003."
  ]
}
]);
}
