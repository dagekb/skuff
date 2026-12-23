/* Stjernereisen: naturfag, 3. trinn, del 2: naturen, dyrene og kroppen. Formatet står i OPPSKRIFT.md, og planen i plan/natur-3.js. */
{
/* ---------- Hjelpere (de samme står i begge filene for 3. trinn) ----------
   Lister skrives som linjer med felt skilt av #, og flere ting i ett felt skilles med |.
   Spørsmål:  nivå # spørsmål # svar # feil|feil|feil # forklaring # hint # figur (navn i FIG eller et bilde)
   Påstander: nivå # sann # usann (den usanne brukes som feil svar, og den sanne retter den) */
const R = s => s.trim().split("\n").map(l => l.split("#").map(x => x.trim()));
const D = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const stor1 = s => s[0].toUpperCase() + s.slice(1);
const pkt = s => /[.!?»]$/.test(s) ? s : s + ".";
const tegnene = e => [...new Intl.Segmenter("nb", { granularity: "grapheme" }).segment(e)].length;
const em = (e, s = 62) => { const k = tegnene(e); return F.svg(k * 84 + 8, 84, `<text x="${k * 42 + 4}" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: k * 100 + 20 }); };
// Kort med bilde og ord på rad: [["🏠", "hus"], "→", …]
const kort = (l, { d = .1, p = .55 } = {}) => {
  let x = 6, ut = "";
  l.forEach((k, i) => { if (typeof k === "string") { ut += A.vis(F.tx(x + 16, 62, k, { s: 32, f: "graa" }), d + i * p); x += 36; return; } const [e, o] = k, w = Math.max(88, tegnene(e) * 50 + 24, o.length * 12.4 + 18); ut += A.inn(`<rect x="${rd(x)}" y="4" width="${rd(w)}" height="112" rx="14" fill="var(--felt)" stroke="${FARGE.ink}" stroke-width="2.5"/><text x="${rd(x + w / 2)}" y="62" font-size="44" text-anchor="middle">${e}</text>` + F.tx(x + w / 2, 103, o, { s: 20 }), d + i * p); x += w + 10; });
  return F.svg(x, 122, ut, { maks: Math.min(560, x * 1.15) });
};
const FIG = {};
const figur = f => !f ? undefined : FIG[f] ? FIG[f]() : em(f);
const lesQ = s => R(s).map(([n, sp, svar, feil, los, hint, fig]) => ({ n: +n, sp, svar, feil: D(feil), los, hint, fig }));
const lesS = s => R(s).map(([n, ja, nei]) => ({ n: +n, ja, nei }));
const spm = (Q, n, r, hint) => { const q = r.av(Q.filter(x => x.n === n)); return { type: "valg", sp: q.sp, svar: q.svar, feil: r.trekk(q.feil, 3), fig: figur(q.fig), losning: q.los, hint: q.hint || hint }; };
const sant = (S, n, r, hint, sp = "Hvilke setninger er sanne?") => { const l = r.trekk(S.filter(x => Math.abs(x.n - n) < 2), n < 3 ? 4 : 5), k = r.hel(2, l.length - 1), f = l.slice(k); return { type: "flervalg", sp, riktige: l.slice(0, k).map(x => x.ja), feil: f.map(x => x.nei), hint, losning: f.map(x => `«${x.nei}» stemmer ikke. Slik er det: ${x.ja}`).join("\n") }; };
// Ting som skal i kurver: linjer med «kurvnummer # ting # hvorfor»
const lesT = s => R(s).map(([k, t, h]) => [t, +k, h]);
const ogS = l => l.some(x => /[.!?]$/.test(x)) ? l.join(" ") : og(l.map((x, i) => i && !NAVN.includes(x.split(" ")[0]) ? x[0].toLowerCase() + x.slice(1) : x)) + ".";
const sort = (sp, kurver, T0, r, antall, hint) => { const br = r.bland(kurver.map((_, i) => i)), l = r.bland([...kurver.flatMap((_, i) => r.trekk(T0.filter(t => t[1] === i), 1))]), ut = [...l]; for (const t of r.bland(T0)) if (ut.length < antall && !ut.includes(t)) ut.push(t); return { type: "sorter", sp, kurver: br.map(i => kurver[i]), ting: r.bland(ut).map(t => [t[0], br.indexOf(t[1])]), hint, losning: kurver.map((k, i) => `**${k}:** ${ogS(ut.filter(t => t[1] === i).map(t => t[0]))}`).join("\n") + (ut.some(t => t[2]) ? "\n" + ut.filter(t => t[2]).slice(0, 2).map(t => t[2]).join(" ") : "") }; };
const parO = (sp, L0, r, antall, hint) => { const l = []; for (const x of r.bland(L0)) if (l.length < antall && !l.some(y => y[0] === x[0] || y[1] === x[1])) l.push(x); return { type: "par", sp, par: l.map(x => [x[0], x[1]]), hint, losning: l.map(x => `${stor1(x[0])}${/[?!.]$/.test(x[0]) ? "" : ":"} ${pkt(x[1])}`).join("\n") }; };
const rekkeO = (sp, L0, r, hint) => { const x = r.av(L0), l = x[1]; return { type: "rekke", sp: x[0] || sp, svar: l, hint: x[2] || hint, losning: "Slik blir det: " + l.map((t, i) => `${i + 1}. ${pkt(t)}`).join(" ") }; };
const fyllO = (L0, n, r, hint) => { const x = r.av(L0.filter(q => +q[0] === n)); return { type: "fyll", sp: "Velg ordet som passer.", tekst: x[1], hint: x[3] || hint, losning: `${x[1].replace(/\[([^|\]]+)[^\]]*\]/g, "**$1**")}${x[2] ? " " + x[2] : ""}` }; };
// Navnet på en del av en tegning, og de to vanligste oppgavene med tegninger. L = [[del, ledetråd, forklaring], …]
const navn = (b, k) => BILDER[b].deler[k][0].replace(/-\s*\n\s*|- /g, "").replace(/\n/g, " ").replace(/^\d\. /, "");
const trykkO = (b, L, r, { sp = l => l, hint, o } = {}) => { const [k, led, los] = r.av(L); return { type: "trykk", sp: sp(led), bilde: b, svar: k, blant: L.map(x => x[0]), o, hint, losning: pkt(los || `Det er ${navn(b, k)}`) }; };
const sporO = (b, L, r, { sp = "Hva heter det som er merket med spørsmålstegn?", hint, antall = 3 } = {}) => { const [k, , los] = r.av(L); return { type: "valg", sp, fig: F.bilde(b, { spor: k }), svar: navn(b, k), feil: r.trekk(L.filter(x => x[0] !== k), antall).map(x => navn(b, x[0])), hint, losning: pkt(los || `Det er ${navn(b, k)}`) }; };
const NAVN = ["Nora", "Emil", "Aisha", "Jonas", "Leah", "Ali", "Máret", "Filip", "Sofie", "Omar", "Ida", "Isak", "Amina", "Oskar", "Maja", "Elias"];
// Velger oppgaveslag etter nivå: lag({ 1: ["spm", "spm", "trykk"], … }, { spm: (n, r) => …, … })
const lag = (plan, X) => (n, r) => X[r.av(plan[n])](n, r);
/* ---------- Dinosaurene ----------
   Tegnet fra siden med hodet mot venstre, i en ramme på 200 x 140. myk("x,y x,y …") er en myk, lukket kurve gjennom punktene. * bak et punkt gir et hjørne */
const myk = (s, lukket = true) => { const p = s.trim().split(/\s+/).map(q => [...q.replace("*", "").split(",").map(Number), q.endsWith("*")]), n = p.length, P = i => lukket ? p[(i + n) % n] : p[Math.max(0, Math.min(n - 1, i))]; let d = `M${p[0][0]} ${p[0][1]}`; for (let i = 0; i < (lukket ? n : n - 1); i++) { const a = P(i - 1), b = P(i), c = P(i + 1), e = P(i + 2), q = b[2] ? b : [b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6], w = c[2] ? c : [c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6]; d += `C${rd(q[0])} ${rd(q[1])} ${rd(w[0])} ${rd(w[1])} ${c[0]} ${c[1]}`; } return d + (lukket ? "Z" : ""); };
const flate = (d, f, k, b = 1.8) => `<path d="${d}" fill="${f}" stroke="${k}" stroke-width="${b}" stroke-linejoin="round"/>`;
const strk = (d, f, b = 1.6, o = 1) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}/>`;
const oyet = (x, y, r = 2.6, f = "#ffd54a") => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="#2a1c12" stroke-width="1.1"/><circle cx="${x - .4}" cy="${y}" r="${rd(r * .48)}" fill="#1a1410"/><circle cx="${rd(x - r * .4)}" cy="${rd(y - r * .4)}" r="${rd(r * .24)}" fill="#fff"/>`;
const kloer = (l, k = "#efe6d2") => l.map(([x, y, v = 0]) => `<path d="M${x} ${y}l-6 1.6l5 2.6z" fill="${k}" stroke="#4a3a28" stroke-width=".9" stroke-linejoin="round"${v ? ` transform="rotate(${v} ${x} ${y})"` : ""}/>`).join("");
const DINO = {
  trex: ["Tyrannosaurus rex", (h) => { const f = h.lin(["#b98a4a", "#93682f", "#7a5424"]), m = "#4b3114", b = h.lin(["#7d5a2c", "#5f431f"]), lys = "#e8cf9c";
    const kropp = myk("12,37 18,28 32,22 46,18 60,21 72,31 90,38 112,40 134,44 160,44 182,38 197,28* 184,46 164,56 144,62 128,74 108,80 88,76 74,66 64,55 52,50 44,46* 26,43 13,42");
    return flate(myk("126,66 140,72 142,86 134,98 138,112 136,124 118,125 116,121 126,117 124,104 120,94 116,78"), b, m) + kloer([[119, 121], [122, 124, -14]]) +
      flate(myk("44,45* 27,48 18,51 17,55 24,58 42,58 56,56 62,50"), h.lin(["#a87a3e", "#8a602b"]), m) + `<path d="M20 43L46 46L52 52L22 51Z" fill="#a33a34"/>` + `<path d="M17 42l1.6 6l2.6-5.6zM23 43l1.7 5.8l2.7-5.3zM29.6 43.6l1.6 5l2.4-4.6zM35.6 44.3l1.4 4.2l2.2-4zM20 52l1.6-4.4l2 4zM26.4 52.4l1.6-4.2l1.8 4.2zM33 53l1.4-3.8l1.8 3.8z" fill="#fffbe8" stroke="#6b5a3a" stroke-width=".7" stroke-linejoin="round"/>` +
      flate(kropp, f, m) + h.klipp(`<path d="${kropp}"/>`, flate(myk("60,52 80,64 104,70 128,64 150,54 180,44 190,60 150,84 100,92 70,80"), lys, "none", 0) + [[84, 34], [97, 37], [110, 38], [123, 41], [137, 42], [151, 43], [165, 42], [177, 39]].map(([x, y]) => strk(`M${x} ${y}q4 7 1 14`, "#5f3f18", 3.6, .55)).join("")) +
      flate(myk("108,56 126,56 134,70 128,84 116,94 118,106 114,120 113,126 92,127 90,122 104,117 104,104 100,92 98,74"), h.lin(["#ad7e40", "#8b612b"]), m) + kloer([[94, 122], [96, 126, -12], [104, 127, -20]]) +
      strk("M112 64Q122 72 118 84", "#5f3f18", 1.6, .45) + flate(myk("72,60 80,62 80,70 73,74 68,76 66,73 71,69"), h.lin(["#ad7e40", "#8b612b"]), m, 1.5) + kloer([[68, 73], [69, 76, -30]]) +
      oyet(43, 28, 3) + strk("M36 24Q43 20 50 25", m, 2.4) + `<ellipse cx="18" cy="34" rx="1.7" ry="1.2" fill="${m}"/>`; }],
  triceratops: ["Triceratops", (h) => { const f = h.lin(["#8fa867", "#6f8a4b", "#566d38"]), m = "#2f3f1c", b = "#4d6231", lys = "#d9dfae";
    const kropp = myk("66,46 86,32 112,27 138,33 158,48 176,66 196,84* 172,82 160,84 148,92 120,97 90,95 72,86 60,70");
    const bein = (x, y, d = 0, k = f) => flate(`M${x - 1} ${y + 2}Q${x} ${y - 17} ${x + 12} ${y - 17}Q${x + 25} ${y - 16} ${x + 23} ${y + 3}Q${x + 20} ${y + 18} ${x + 20} ${y + 34}H${x + 1}Q${x - 1} ${y + 18} ${x - 1} ${y + 2}Z`, k, m) + [2, 8, 14].map(i => `<path d="M${x + i} ${y + 34}q2.5-6 5 0z" fill="#efe6d2" stroke="#4a3a28" stroke-width=".8"/>`).join("");
    return bein(78, 88, 0, b) + bein(128, 86, 0, b) + flate(kropp, f, m) + h.klipp(`<path d="${kropp}"/>`, flate(myk("60,74 90,82 130,84 165,76 200,86 170,110 80,112"), lys, "none", 0) + [[90, 40], [106, 34], [122, 38], [138, 44], [114, 48], [98, 54], [130, 57], [148, 58]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${5 + i % 3}" ry="${3.4 + i % 2}" fill="#4c6230" opacity=".5"/>`).join("")) +
      bein(66, 90) + bein(138, 88) +
      flate(myk("50,60 48,38 56,18 72,8 86,12 92,28 90,48 80,66 66,74"), h.lin(["#c98f52", "#a86c36"]), m) + [[53, 23], [62, 11], [76, 7], [88, 15], [94, 30], [92, 46], [84, 61]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#ecdcb4" stroke="${m}" stroke-width="1.1"/>`).join("") + strk("M62 54Q58 36 68 20M72 58Q78 40 76 22", "#7a4a20", 2, .5) +
      flate(myk("66,52 56,44 42,46 28,56 18,66 10,78* 18,80 26,79 40,82 56,80 68,70"), h.lin(["#9ab273", "#6f8a4b"]), m) + `<path d="M10 78Q12 66 21 63Q25 70 24 79Q16 81 10 78Z" fill="#d8c79a" stroke="${m}" stroke-width="1.5"/>` +
      `<path d="M50 48Q36 34 16 26Q28 42 40 54Z" fill="${h.lin(["#fffaf0", "#d9c69c"], 0)}" stroke="#6b5a3a" stroke-width="1.5" stroke-linejoin="round"/><path d="M60 46Q50 28 32 14Q40 34 49 50Z" fill="${h.lin(["#fffaf0", "#d9c69c"], 0)}" stroke="#6b5a3a" stroke-width="1.5" stroke-linejoin="round"/><path d="M30 60Q24 50 20 47Q18 56 21 64Z" fill="#f1e4c4" stroke="#6b5a3a" stroke-width="1.4" stroke-linejoin="round"/>` + oyet(47, 60, 3) + strk("M24 75Q36 74 46 77", m, 1.7); }],
  stegosaurus: ["Stegosaurus", (h) => { const f = h.lin(["#7fa3a6", "#5c8286", "#456568"]), m = "#22383a", b = "#3e5b5e", lys = "#cfdcd0";
    const plate = (x, y, s, v, k = 0) => `<path transform="translate(${x} ${y}) rotate(${v}) scale(${s})" d="M-7 2Q-12-10 0-26Q12-10 7 2Z" fill="${h.lin(k ? ["#b5532f", "#8c3c20"] : ["#f08a4b", "#c65a2e"])}" stroke="#6b2b14" stroke-width="${rd(1.6 / s)}" stroke-linejoin="round"/>`;
    const kropp = myk("8,88 14,81 26,79 40,74 54,60 74,44 98,36 120,42 138,56 156,70 176,76 196,72* 178,84 158,88 142,92 122,98 92,99 66,96 48,90 34,90 20,93 10,92");
    const bein = (x, y, l, k = f) => flate(`M${x - 2} ${y + 3}Q${x - 2} ${y - l * .42} ${x + 10} ${y - l * .42}Q${x + 23} ${y - l * .4} ${x + 21} ${y + 3}Q${x + 17} ${y + l * .5} ${x + 17} ${y + l}H${x + 1}Q${x} ${y + l * .5} ${x - 2} ${y + 3}Z`, k, m) + [2, 8].map(i => `<path d="M${x + i} ${y + l}q3-6 6 0z" fill="#efe6d2" stroke="#4a3a28" stroke-width=".8"/>`).join("");
    return bein(70, 92, 32, b) + bein(122, 86, 38, b) + [[47, 68, .55, -34], [64, 53, .85, -28], [86, 40, 1.15, -10], [109, 38, 1.2, 10], [130, 49, 1, 26], [148, 64, .75, 36]].map(p => plate(...p, 1)).join("") + [[55, 61, .7, -32], [75, 46, 1, -20], [98, 37, 1.25, 0], [120, 43, 1.1, 18], [139, 57, .85, 32], [158, 71, .55, 34]].map(p => plate(...p)).join("") +
      [[176, 76, -18], [186, 74, 8]].map(([x, y, v]) => `<path transform="rotate(${v} ${x} ${y})" d="M${x - 3} ${y}L${x + 3} ${y - 22}L${x + 4} ${y + 1}Z" fill="#f4ead0" stroke="#6b5a3a" stroke-width="1.3" stroke-linejoin="round"/>`).join("") +
      flate(kropp, f, m) + h.klipp(`<path d="${kropp}"/>`, flate(myk("0,96 40,86 70,90 110,90 150,84 200,78 180,110 40,110"), lys, "none", 0) + [[70, 58], [86, 50], [102, 48], [118, 54], [94, 62], [110, 66], [132, 66], [78, 70]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.6" fill="#33504f" opacity=".45"/>`).join("")) +
      [[180, 79, -14], [190, 75, 14]].map(([x, y, v]) => `<path transform="rotate(${v} ${x} ${y})" d="M${x - 3} ${y - 2}L${x + 8} ${y - 23}L${x + 4} ${y + 1}Z" fill="#fffaf0" stroke="#6b5a3a" stroke-width="1.3" stroke-linejoin="round"/>`).join("") +
      bein(58, 92, 32) + bein(110, 80, 44) + oyet(19, 84, 2.3) + strk("M9 90Q15 91 21 89", m, 1.3); }],
  brachiosaurus: ["Brachiosaurus", (h) => { const f = h.lin(["#9c8fc0", "#7a6da3", "#5d5185"]), m = "#2f2750", b = "#544879", lys = "#dcd4ea";
    const kropp = myk("22,14 28,7 38,5 47,9 52,20 57,40 66,58 82,66 106,68 128,74 148,86 170,102 194,118* 168,112 148,106 134,106 110,108 84,106 64,98 52,82 44,60 38,38 34,24 26,22 20,20");
    const bein = (x, y, l, w, k = f) => flate(`M${x - 1} ${y}Q${x - 1} ${y - 17} ${x + w / 2} ${y - 17}Q${x + w + 2} ${y - 17} ${x + w + 1} ${y}Q${x + w - 1} ${y + l * .5} ${x + w - 1} ${y + l}H${x + 1}Q${x + 1} ${y + l * .5} ${x - 1} ${y}Z`, k, m) + [4, 9].map(i => `<path d="M${x + i} ${y + l}q2.4-5 4.8 0z" fill="#efe6d2" stroke="#4a3a28" stroke-width=".8"/>`).join("");
    return bein(76, 92, 41, 17, b) + bein(128, 92, 39, 17, b) + flate(kropp, f, m) + h.klipp(`<path d="${kropp}"/>`, flate(myk("30,22 40,50 54,80 80,96 120,98 160,104 200,120 150,130 60,120 30,70"), lys, "none", 0) + [[48, 30], [54, 48], [64, 64], [80, 72], [98, 76], [116, 80], [134, 88], [90, 86], [152, 98]].map(([x, y], i) => `<ellipse cx="${x}" cy="${y}" rx="${3.4 + i % 3}" ry="${3 + i % 2}" fill="#463b6c" opacity=".42"/>`).join("")) +
      bein(60, 88, 45, 18) + bein(114, 92, 41, 18) + oyet(34, 12, 2.3) + strk("M21 18Q26 19 31 17", m, 1.3); }],
  velociraptor: ["Velociraptor", (h) => { const f = h.lin(["#c9703f", "#a4532a", "#84401e"]), m = "#40200f", b = "#74381b", lys = "#f2dcb6", fj = (x, y, l, v, k) => `<path transform="translate(${x} ${y}) rotate(${v})" d="M0 0Q${l * .5} ${-l * .16} ${l} 0Q${l * .5} ${l * .16} 0 0Z" fill="${k}" stroke="${m}" stroke-width="1" stroke-linejoin="round"/>`;
    const kropp = myk("10,42 22,36 36,30 48,30 56,38 62,50 78,54 102,54 124,58 150,56 176,50* 150,66 126,70 108,80 88,82 70,76 58,66 50,54 42,47 26,48 12,47");
    return flate(myk("104,68 116,74 116,86 106,96 110,110 104,122 90,123 90,119 100,114 98,100 100,88"), b, m) + kloer([[92, 119], [95, 122, -10]]) + [0, 1, 2, 3, 4, 5].map(i => fj(146 + i * 5, 58 - i * 1.4, 30, 26 - i * 9, i % 2 ? "#5f7fa8" : "#3f5f8c")).join("") +
      flate(kropp, f, m) + h.klipp(`<path d="${kropp}"/>`, flate(myk("40,48 60,62 84,72 112,70 150,62 180,54 160,90 70,96 46,70"), lys, "none", 0) + [[58, 44], [70, 54], [84, 55], [98, 55], [112, 57], [126, 59], [140, 58]].map(([x, y]) => strk(`M${x} ${y - 4}q4 6 1 12`, "#5e2c14", 3, .5)).join("")) +
      [0, 1, 2].map(i => fj(52 - i * 2, 31 + i * 3, 14, -34 + i * 16, "#3f5f8c")).join("") +
      flate(myk("88,58 104,58 112,70 106,82 94,92 98,106 92,120 76,122 76,117 88,112 86,100 82,90 82,72"), h.lin(["#b9643a", "#94481f"]), m) + kloer([[79, 118], [82, 121, -10]]) + `<path d="M91 112Q82 104 85 98Q92 102 95 109Z" fill="#f6efdc" stroke="#4a3a28" stroke-width="1.1" stroke-linejoin="round"/>` +
      [0, 1, 2, 3, 4].map(i => fj(70 + i * 1.4, 68 + i * 1.6, 26 - i * 2, 14 + i * 15, i % 2 ? "#5f7fa8" : "#3f5f8c")).join("") + flate(myk("64,60 74,64 74,72 64,78 54,80 53,77 62,72 64,68"), h.lin(["#b9643a", "#94481f"]), m, 1.5) + kloer([[56, 77], [57, 80, -26]]) +
      `<path d="M14 45Q28 44 40 45" stroke="${m}" stroke-width="1.5" fill="none"/><path d="M17 45l1.3 3l1.6-3.1zM23 44.8l1.3 3l1.6-3.1zM29 44.7l1.2 2.8l1.6-2.8z" fill="#fffbe8" stroke="#6b5a3a" stroke-width=".6"/>` + oyet(37, 37, 3) + `<ellipse cx="15" cy="41" rx="1.4" ry="1" fill="${m}"/>`; }],
  plateosaurus: ["Plateosaurus", (h) => { const f = h.lin(["#86b39a", "#5f9077", "#48745f"]), m = "#1f3d30", b = "#3f6652", lys = "#e4e6bd";
    const kropp = myk("12,25 20,18 32,16 41,21 47,32 56,43 74,50 98,50 122,56 148,62 174,60 197,50* 176,72 150,80 128,82 112,88 90,88 70,80 56,66 44,50 36,36 30,30 18,31 12,30");
    return flate(myk("116,70 130,76 130,90 122,102 126,116 118,126 104,127 104,122 114,118 112,106 112,92"), b, m) + kloer([[106, 122], [109, 126, -12]]) + flate(kropp, f, m) + h.klipp(`<path d="${kropp}"/>`, flate(myk("34,40 54,66 80,80 116,78 156,72 196,56 170,100 70,104 40,70"), lys, "none", 0) + [[52, 42], [66, 48], [80, 50], [94, 51], [108, 53], [122, 57], [136, 61], [150, 63], [164, 62]].map(([x, y]) => strk(`M${x} ${y - 3}q3 6 0 12`, "#2c5341", 3, .5)).join("")) +
      flate(myk("96,64 114,64 122,78 114,92 104,100 106,112 100,125 82,126 82,121 94,117 94,106 90,96 90,78"), h.lin(["#76a68c", "#527f69"]), m) + kloer([[85, 121], [88, 125, -10]]) + flate(myk("66,66 76,68 77,78 68,88 62,96 57,95 60,86 66,78"), h.lin(["#76a68c", "#527f69"]), m, 1.5) + kloer([[60, 94, -40], [63, 96, -60]]) + oyet(28, 22, 2.4) + strk("M13 28Q20 28 28 27", m, 1.4); }],
  flygeogle: ["flygeøgle", (h) => { const m = "#4a2f2a", vf = h.lin(["#e3a77f", "#c07a56"]);
    return flate(myk("96,64* 120,40 150,18 192,6* 180,28 166,44 150,56 130,66 112,76 100,78*"), vf, m) + strk("M98 66Q130 34 192 6", "#7a4433", 3) + flate(myk("86,64* 70,44 48,30 8,34* 26,44 36,56 50,66 66,74 84,80*"), vf, m) + strk("M88 66Q64 34 8 34", "#7a4433", 3) + strk("M104 74Q130 58 162 40M80 76Q56 60 34 46", "#a8644a", 1.4, .7) +
      flate(myk("84,62 98,58 110,68 116,84 122,100* 110,96 98,96 86,84"), h.lin(["#d39a78", "#a8664a"]), m) + strk("M112 96l10 12M104 96l6 14", m, 2.4) + flate("M22 88Q50 74 70 66Q80 58 92 62L126 40Q108 66 92 74Q78 80 62 82Z", h.lin(["#e8b45a", "#c88434"]), m) + strk("M30 86Q54 80 72 76", m, 1.3) + oyet(82, 68, 2.7); }],
  fiskeogle: ["fiskeøgle", (h) => { const f = h.lin(["#4f7fa3", "#3a6386", "#2c4d6c"]), m = "#16304a", lys = "#dfeaf0", kropp = myk("6,74 26,70 40,60 62,50 92,48 124,56 152,68 172,70 180,60 192,42* 190,70 194,98* 180,86 168,80 146,84 116,92 84,94 56,88 38,80 24,78");
    return flate(myk("92,50 100,34 114,26* 114,44 122,58"), f, m) + flate(kropp, f, m) + h.klipp(`<path d="${kropp}"/>`, flate(myk("0,76 40,76 70,82 110,82 160,76 150,110 40,110"), lys, "none", 0)) + flate(myk("66,84 80,86 78,102 64,116* 58,104 60,92"), h.lin(["#46749a", "#2f5374"]), m) + flate(myk("124,86 134,84 136,94 128,104* 122,96"), h.lin(["#46749a", "#2f5374"]), m) + strk("M8 75Q26 75 42 71", m, 1.4) + `<path d="M13 75l1.4 2.6l1.6-2.7zM19 75l1.4 2.6l1.6-2.8zM25 74.6l1.4 2.6l1.6-2.8zM31 74l1.4 2.4l1.6-2.8z" fill="#fff" stroke="#5b6d7d" stroke-width=".5"/>` + oyet(46, 64, 4.4, "#e9e2c0"); }]
};
// Én dinosaur som eget bilde
const dino = (k, { b = 220, alt = "Tegning av et dyr fra dinosaurenes tid", snu = false } = {}) => { const h = bildeHjelp(9), s = DINO[k][1](h); return `<svg viewBox="0 0 204 140" class="fig" style="max-width:${b}px" role="img" aria-label="${alt}"><defs>${h.defs.join("")}</defs><ellipse cx="100" cy="${/^fly|^fisk/.test(k) ? 134 : 130}" rx="66" ry="5" fill="#1a1030" opacity="${/^fly|^fisk/.test(k) ? 0 : .16}"/>${snu ? `<g transform="translate(204 0) scale(-1 1)">${s}</g>` : s}</svg>`; };
// De tre tidene: ett landskap for hver. Dinosaurer fra ulike tider møtte aldri hverandre
bilde("nf3-dinotid", { navn: "Tre tider med dinosaurer", b: 380, h: 420, bunn: "",
  deler: {
    plateosaurus: ["Plateosaurus", [120, 84], [0, 0], "Planteeter fra trias. En bit av en slik knokkel ble funnet dypt under Nordsjøen. Det var det første dinosaurfunnet i Norge."],
    brachiosaurus: ["Brachiosaurus", [92, 210], [0, 0], "Kjempestor planteeter fra jura. Den lange halsen nådde høyt opp i trærne."],
    stegosaurus: ["Stegosaurus", [282, 232], [0, 0], "Planteeter fra jura med plater på ryggen og pigger på halen."],
    trex: ["Tyrannosaurus rex", [72, 358], [0, 0], "Et av de største rovdyrene på land. Levde helt på slutten av kritt."],
    triceratops: ["Triceratops", [202, 372], [0, 0], "Planteeter fra kritt med tre horn og en stor nakkekrage."],
    velociraptor: ["Velociraptor", [320, 388], [0, 0], "Et lite rovdyr fra kritt med fjær. Den var omtrent like høy som en kalkun."]
  },
  tegn: (h, o) => {
    const sett = (k, x, y, s) => h.d(k, `<g transform="translate(${x} ${y}) scale(${s})"><ellipse cx="100" cy="130" rx="66" ry="5" fill="#1a1030" opacity=".16"/>${DINO[k][1](h)}</g>`), stripe = (y, f, g, a) => `<rect x="0" y="${y}" width="380" height="136" fill="${h.lin(f)}"/><path d="M0 ${y + 82}Q70 ${y + 58} 150 ${y + 78}T300 ${y + 70}T380 ${y + 76}V${y + 136}H0Z" fill="${a}"/><path d="M0 ${y + 104}Q100 ${y + 94} 200 ${y + 102}T380 ${y + 100}V${y + 136}H0Z" fill="${h.lin(g)}"/>`;
    const bregne = (x, y, s, f = "#3f7d3a") => `<g transform="translate(${x} ${y}) scale(${s})">${[-62, -36, -12, 14, 38, 64].map(v => `<path transform="rotate(${v})" d="M0 0Q-5-16 0-34Q5-16 0 0Z" fill="${f}" stroke="#24502a" stroke-width="1.2"/>`).join("")}</g>`, konglepalme = (x, y, s) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-5 0Q-3-26-4-52H5Q4-26 7 0Z" fill="#8a6238" stroke="#4f3518" stroke-width="1.6"/>${[-10, -20, -30, -40].map(q => strk(`M-4 ${q}l9-3`, "#5e411f", 1.4)).join("")}${[-86, -58, -30, 0, 30, 58, 86].map(v => `<path transform="translate(0 -52) rotate(${v})" d="M0 0Q-6-18 0-38Q6-18 0 0Z" fill="#4f9146" stroke="#27562a" stroke-width="1.3"/>`).join("")}</g>`;
    const tid = (y, n, u) => `<rect x="254" y="${y + 6}" width="120" height="24" rx="12" fill="#fffdf5" stroke="#3b3355" stroke-width="1.5" opacity=".95"/><text x="314" y="${y + 23}" font-size="14" font-weight="800" fill="#2a2145" text-anchor="middle">${n.toUpperCase()}<tspan font-weight="600" font-size="13" dx="6">${u}</tspan></text>`;
    return h.pynt(stripe(0, ["#ffe3b8", "#fff4dd"], ["#d9a765", "#bd8646"], "#e8c28a") + stripe(142, ["#cfeaf7", "#effaf2"], ["#8fc46a", "#6ba34a"], "#a9d38c") + stripe(284, ["#f7d9e8", "#fdf0ea"], ["#a3b765", "#7f9648"], "#c2cf90") + konglepalme(296, 118, .86) + bregne(252, 122, .7) + bregne(346, 126, .9) + konglepalme(176, 252, 1.15) + bregne(208, 262, .7) + bregne(360, 268, .6) + bregne(142, 412, .6) + konglepalme(268, 392, .85) + `<path d="M0 139h380M0 281h380" stroke="#fffdf5" stroke-width="6"/>`) +
      sett("plateosaurus", 26, 18, .8) + sett("brachiosaurus", -4, 146, .92) + sett("stegosaurus", 206, 172, .72) + sett("velociraptor", 288, 362, .38) + sett("triceratops", 150, 318, .66) + sett("trex", -4, 304, .82) +
      h.pynt(tid(0, "trias", "først") + tid(142, "jura", "i midten") + tid(284, "kritt", "sist"));
  } });
// Dinosaur og barn (130 cm) i samme målestokk, med en strek for hver meter
const dinoMaal = (k, m, { b = 340, alt = "Et dyr fra dinosaurenes tid og et barn i samme målestokk, med en strek for hver meter" } = {}) => {
  const maks = m > 14 ? 26 : m > 5 ? 13 : 5, e = 330 / maks, h = bildeHjelp(9), ramme = { trex: [12, 197], triceratops: [10, 196], stegosaurus: [8, 197], brachiosaurus: [20, 194], velociraptor: [10, 184], plateosaurus: [12, 197] }[k], s = m * e / (ramme[1] - ramme[0]), hy = 130 * s + 8, H = Math.max(hy, 2 * e) + 34, y0 = H - 26, st = maks > 14 ? 2 : 1, kid = 1.3 * e / 100, svg = DINO[k][1](h);
  let ut = `<defs>${h.defs.join("")}</defs><g transform="translate(${rd(20 - ramme[0] * s)} ${rd(y0 - 127 * s)}) scale(${rd(s, 4)})">${svg}</g>`, x = 20 + m * e + .7 * e; if (x > 350) x = 350;
  for (let i = 0; i <= maks; i++) { const X = 20 + i * e; ut += F.linje(X, y0 + 3, X, y0 + (i % 5 ? 9 : 13), { b: 2 }); if (i % (maks > 14 ? 5 : maks > 5 ? 2 : 1) === 0) ut += F.tx(X, y0 + 25, i, { s: 14 }); }
  ut += F.linje(20, y0 + 3, 20 + maks * e, y0 + 3, { b: 2.4 }) + F.tx(20 + maks * e + 14, y0 + 25, "m", { s: 14 }) + `<g transform="translate(${rd(x)} ${rd(y0)}) scale(${rd(kid, 4)})"><circle cx="0" cy="-88" r="12" fill="#f2c199" stroke="#4a2f1c" stroke-width="3"/><path d="M-12-90Q-12-103 0-103Q12-103 12-90Q0-97-12-90Z" fill="#5b3a21"/><path d="M-14-74H14L17-38H-17Z" fill="#e2574c" stroke="#5e1d18" stroke-width="3" stroke-linejoin="round"/><path d="M-13-38H13L11 0H2L0-24L-2 0H-11Z" fill="#3f5fa8" stroke="#1d2f5c" stroke-width="3" stroke-linejoin="round"/></g>`;
  return F.svg(388, rd(H), ut, { alt, maks: b * 1.3 });
};


/* ============================== FELLES: NÆRINGSKJEDER ============================== */
// Vis en næringskjede med et hull, eller sett den sammen. L = [[id-er], …]. Navnene kommer fra tegningene
const vesnavn = id => (id === "gress" ? "gress" : (F.plante.navn && F.plante.navn[id]) || (F.dyrinfo && F.dyrinfo[id] && F.dyrinfo[id].navn) || id);
const KN = { gress: "Gress", hare: "Hare", rev: "Rev", mus: "Mus", ugle: "Ugle", bjork: "Bjørk", elg: "Elg", ulv: "Ulv", larve: "Larve", kjottmeis: "Kjøttmeis", spurvehauk: "Hauk", blabaer: "Blåbær", gaupe: "Gaupe", gran: "Gran", ekorn: "Ekorn", maur: "Maur", flaggspett: "Flaggspett", blad: "Blader", snegle: "Snegle", pinnsvin: "Pinnsvin", planteplankton: "Planteplankton", blaaskjell: "Blåskjell", sjostjerne: "Sjøstjerne", blaeretang: "Blæretang", strandsnegl: "Strandsnegl", krabbe: "Krabbe", torsk: "Torsk", oter: "Oter", dyreplankton: "Dyreplankton", sild: "Sild", sukkertare: "Tare", kraakebolle: "Kråkebolle", tjeld: "Tjeld", sel: "Sel", maake: "Måke" };
const kj = (l, o = {}) => F.naeringskjede(l.map(k => [k, KN[k].toLowerCase()]), { sol: l.length < 4, ...o });
const kjedeHull = (L, r) => { const l = r.av(L), i = r.hel(1, l.length - 1), andre = [...new Set(L.flat())].filter(k => !l.includes(k)); return { l, i, andre }; };
// Godtar bare feil svar som ikke også kan passe: SPISER[x] = det x kan spise
const passerInn = (k, l, i, SP) => (SP[k] || []).includes(l[i - 1]) && (i === l.length - 1 || (SP[l[i + 1]] || []).includes(k));
const kjedeOppg = (L, SP) => ({
  hull: (n, r) => { const { l, i, andre } = kjedeHull(L.filter(x => n > 2 || x.length < 4), r), f = r.trekk(andre.filter(k => !passerInn(k, l, i, SP)), 3); return { type: "valg", sp: "Hvem mangler i næringskjeden?", fig: kj(l, { spor: i }), svar: KN[l[i]], feil: f.map(k => KN[k]), hint: i === l.length - 1 ? `Hvem spiser ${KN[l[i - 1]].toLowerCase()}?` : `Hvem spiser ${KN[l[i - 1]].toLowerCase()}, og blir selv spist av ${KN[l[i + 1]].toLowerCase()}?`, losning: `Kjeden er ${l.map(k => KN[k].toLowerCase()).join(" → ")}. Pila peker mot den som spiser.` }; },
  bygg: (n, r) => { const l = r.av(L.filter(x => n < 3 ? x.length < 4 : n > 3 ? x.length > 3 : true)); return { type: "rekke", sp: "Bygg næringskjeden. Begynn med den som lager maten sin selv.", svar: l.map(k => KN[k]), hint: "Planter og alger kommer alltid først. Hvem spiser dem?", losning: `${l.map(k => KN[k].toLowerCase()).join(" → ")}. Pila betyr «blir spist av».` }; },
  hvem: (n, r) => { const l = r.av(L), i = r.hel(1, l.length - 1); return { type: "valg", sp: `Se på næringskjeden. Hva spiser ${KN[l[i]].toLowerCase()} her?`, fig: kj(l), svar: KN[l[i - 1]], feil: [...new Set([...l.filter((_, j) => j !== i - 1 && j !== i).map(k => KN[k]), "Sola", "Steiner"])].slice(0, 3), hint: "Se på dyret som står rett foran.", losning: `Pila går fra ${KN[l[i - 1]].toLowerCase()} til ${KN[l[i]].toLowerCase()}. Det betyr at ${KN[l[i]].toLowerCase()} spiser ${KN[l[i - 1]].toLowerCase()}.` }; }
});

/* ============================== 9. SKOGEN ============================== */
const SKOG = [
  ["gran", "bartreet med tette, hengende greiner", "Grana har tette greiner helt ned mot bakken."], ["furu", "bartreet med rødbrun stamme og krone høyt oppe", "Furua har rødbrun stamme og ofte ingen greiner nederst."], ["bjork", "treet med hvit stamme", "Bjørka har hvit bark og mister bladene om høsten."],
  ["flaggspett", "fuglen som hakker hull i trær", "Flaggspetten hakker etter insekter og lager reir inni stammen."], ["elg", "det største dyret i skogen", "Elgen er det største hjortedyret i Norge."], ["ekorn", "dyret som klatrer og samler på kongler", "Ekornet spiser frøene i konglene og gjemmer mat til vinteren."],
  ["maurtue", "huset som tusenvis av små dyr har bygd av barnåler", "Maurtua holder på varmen og er full av ganger."], ["rev", "rovdyret med busket hale", "Reven spiser mest mus, men også fugler og bær."], ["blabaer", "lyngen med blå bær", "Blåbærlyngen vokser på skogbunnen."],
  ["fluesopp", "den giftige soppen med hvite prikker", "Rød fluesopp er giftig. Den skal du aldri spise."], ["mose", "den myke, grønne puta på steinen", "Mosen suger til seg vann som en svamp."], ["bregne", "planten med store blader som ligner fjær", "Bregna har ingen blomster."]
];
const SKOGK = [["gress", "hare", "rev"], ["gress", "mus", "ugle"], ["blabaer", "mus", "rev"], ["bjork", "elg", "ulv"], ["bjork", "larve", "kjottmeis"], ["gran", "ekorn", "gaupe"], ["bjork", "hare", "gaupe"], ["bjork", "larve", "kjottmeis", "ugle"], ["bjork", "larve", "maur", "flaggspett"], ["bjork", "snegle", "pinnsvin"]];
const SPIS_S = { hare: ["gress", "bjork", "blabaer"], mus: ["gress", "blabaer", "gran", "larve"], elg: ["bjork", "gress", "blabaer", "gran"], larve: ["bjork", "gress", "blabaer", "gran"], snegle: ["bjork", "gress", "blabaer"], ekorn: ["gran", "bjork", "blabaer"], maur: ["larve", "bjork", "gran", "blabaer"], kjottmeis: ["larve", "maur", "snegle", "gran", "bjork"], flaggspett: ["larve", "maur", "gran", "bjork"], pinnsvin: ["larve", "snegle", "maur", "mus"], rev: ["hare", "mus", "ekorn", "kjottmeis", "blabaer", "larve", "pinnsvin", "flaggspett", "snegle", "maur"], ugle: ["mus", "ekorn", "kjottmeis", "hare", "larve", "flaggspett"], gaupe: ["hare", "ekorn", "mus", "rev", "kjottmeis", "flaggspett"], ulv: ["elg", "hare", "rev", "mus", "pinnsvin"] };
const SKQ = lesQ(`1 # Hva slags tre mister bladene om høsten? # Et løvtre # Et bartre|Et juletre|En lyktestolpe # Bjørk, osp og rogn er løvtrær. De fleste bartrær er grønne hele året. # Tenk på bjørka. # 🍂
1 # Hvem bor i ei maurtue? # Maur # Ekorn|Spurver|Rever # Skogsmaur bygger tua av barnåler og småkvist. # Hva heter tua? # @tue
1 # Hva har grana i stedet for blader? # Barnåler # Fjær|Pigger av stål|Blomster av papir # Barnålene er bladene til grana. De er smale og harde. # Hva stikker litt når du tar på grana? # @gran
1 # Hva trenger et tre for å vokse? # Lys, vann, luft og næring # Bare mørke og stillhet|Kjøtt og fisk hver dag|Strøm fra en ledning # Treet lager maten sin selv med lys, luft og vann. # Hva skjer med en plante i et mørkt skap? # 🌳
1 # Hva spiser elgen? # Blader, lyng og kvister # Mus og fugler|Fisk fra elva|Maur og biller # Elgen er en planteeter. Om vinteren spiser den kvister. # Er elgen et rovdyr?
2 # Hvordan ser du forskjell på gran og furu? # Nålene på furua sitter to og to sammen # Grana har blader, og furua har nåler|Furua mister alle nålene om høsten|Grana har hvit bark på stammen # På grana sitter nålene én og én. På furua sitter de to og to. # Ta en titt på nålene.
2 # Hvorfor gjemmer ekornet kongler og nøtter? # Det trenger mat om vinteren # Det vil leke gjemsel med haren|Det er redd for at det skal regne på dem|Det bygger et hus av dem # Ekornet sover ikke hele vinteren. Da er det godt å ha et lager. # Når er det lite mat i skogen? # 🌰
2 # Hva gjør pinnsvinet om vinteren? # Det går i dvale # Det flyr til varmere land|Det skifter til hvit pels|Det bor nede i en sjø # I dvale synker temperaturen i kroppen, og pinnsvinet bruker svært lite energi. # Finnes det mark og insekter om vinteren?
2 # Hvorfor er døde trær viktige i skogen? # Mange dyr bor i dem og får mat der # De gir mer skygge enn levende trær|De vokser fortere enn andre trær|De holder rovdyrene borte # Biller, sopp og fugler trenger døde trær. Det blir ny jord av dem til slutt. # Hvem kan bo i en råtten stokk?
2 # Hva gjør sopp og meitemark med gamle blader? # De bryter dem ned til ny jord # De henger dem opp på treet igjen|De maler dem grønne|De spiser dem og blir til trær # Vi kaller dem nedbrytere. Uten dem hadde skogen vært full av gamle blader. # Hvor blir det av bladene som faller? # 🍂
3 # Pila i en næringskjede går fra hare til rev. Hva betyr den? # Haren blir spist av reven # Haren spiser reven|Haren er redd for alle rever|Reven er mor til haren # Pila viser hvor energien går. Den går fra haren til reven. # Hvem får mat av hvem?
3 # Hvorfor vokser det lite på bakken i en tett granskog? # Det kommer lite lys ned dit # Det er for mye regn på bakken|Grana spiser de små plantene|Det er for mange som går der # Greinene på grana stenger for sollyset. # Hva trenger alle planter? # @gran
3 # Hvorfor er det mange maur som går i rekke på samme sti? # De følger luktspor fra hverandre # De er redde for å gå seg våte|De leker at de er et tog|De ser etter maurtua med kikkert # Maur legger igjen lukt på veien. Andre maur kan følge sporet til mat. # Hvilken sans bruker mauren?
3 # Hva heter dyr som spiser både planter og andre dyr? # Altetere # Planteetere|Rovplanter|Nedbrytere # Bjørn, rev og grevling er altetere. Det er vi mennesker også. # De spiser litt av alt. # 🐻
3 # Hvorfor skal vi ikke rote i ei maurtue? # Maurene bruker lang tid på å bygge den opp igjen # Maurtua er full av farlige slanger|Barnålene blir borte for alltid|Tua begynner å vokse for fort # Tua holder på varmen til egg og larver. Ødelegger vi den, slipper varmen ut. # Hva bruker maurene tua til? # @tue
4 # En vinter ble det nesten ingen mus i skogen. Hva tror du skjedde med ugla? # Den fikk færre unger # Den begynte å spise barnåler|Den la mange flere egg enn før|Den merket ikke noe til det # Ugla lever mest av mus. Lite mus gir lite mat til ungene. # Hva spiser ugla? # 🦉
4 # Noen vil hogge skogen for å bygge hus av trærne. Hva er mest bærekraftig? # Hogge noen trær og plante nye # Hogge alle trærne på en gang|Hogge alle og bygge vei der|La være å bruke ting av tre for alltid # Når nye trær får vokse opp, er det skog til dem som kommer etter oss også. # Hvordan kan det være skog der om 100 år? # 🌲
4 # Dere har spist matpakke ved et tre. Hva gjør dere med søppelet? # Tar det med hjem # Graver det ned under mosen|Lar det ligge til ekornet|Gjemmer det i maurtua # Plast blir liggende i mange år, og dyr kan skade seg. # Hva skjer med plast i naturen? # 🎒
4 # Hvorfor er det forbudt å tenne bål i skogen fra 15. april til 15. september uten lov? # Skogen kan være tørr og ta fyr # Røyken skremmer bort regnet|Det er for lyst til å se bålet|Dyrene vil også ha pølser # Et lite bål kan bli til en stor skogbrann. Bål tenner vi bare sammen med voksne. # Hvordan er bakken om sommeren?
4 # Harepelsen er brun om sommeren og hvit om vinteren mange steder i Norge. Hvorfor? # Da er haren vanskelig å se # Da blir haren raskere til beins|Da vet andre harer hvor gammel den er|Da slipper haren å spise om vinteren # Pelsen har samme farge som bakken. Det heter kamuflasje. # Hvilken farge har bakken om vinteren? # @hare
5 # Klassen telte dyr under to stokker. Den råtne hadde 24 dyr, og den ferske hadde 5. Hva er den beste forklaringen? # Den råtne stokken gir mer mat og bedre skjul # Den ferske stokken var for tung for dyrene|Dyrene liker ikke trær i det hele tatt|Klassen telte den råtne to ganger # Råttent tre er mykt og fuktig. Der finnes det sopp og smådyr å spise. # Hvordan er det inni en råtten stokk?
5 # Nora telte 12 maur på stien, og Emil telte 40 på samme sted litt seinere. Hva kan de slutte? # At antallet forandrer seg i løpet av dagen # At Nora ikke kan telle ordentlig|At det alltid er 40 maur på stien|At maurene hadde fått 28 unger på en time # Vær og tid på dagen spiller en rolle. De må telle flere ganger for å vite mer. # Var det samme tidspunkt?
5 # Hva hadde skjedd med skogen hvis alle nedbryterne ble borte? # Døde blader og trær hadde hopet seg opp # Trærne hadde vokst mye fortere|Alle dyrene hadde fått mer mat|Bladene hadde gått tilbake på trærne # Nedbryterne gjør dødt materiale til ny næring. Uten dem mangler plantene næring. # Hva er jobben til sopp og meitemark?
5 # Et område i skogen skal bli til hyttefelt. Hva bør de som bestemmer, finne ut først? # Hvilke planter og dyr som lever der # Hvilken farge hyttene bør ha|Hvem som har den største bilen|Hvor mange pinner som ligger på bakken # Da kan de ta hensyn til dyr og planter, og vurdere om noen steder bør få være i fred. # Hvem bor der allerede?`);
FIG["@tue"] = () => F.bilde("skog", { lys: ["maurtue"], alt: "En skog der maurtua er lyst opp" });
FIG["@gran"] = () => F.plante("gran", { b: 150, alt: "Et grantre" });
FIG["@hare"] = () => F.bilde("tilpasning", { alt: "En hare om sommeren og en om vinteren" });
const SKS = lesS(`1 # Bjørka mister bladene om høsten. # Grana mister alle nålene om høsten.
1 # Elgen spiser planter. # Elgen spiser mus.
2 # Nålene på furua sitter to og to. # Nålene på furua sitter ti og ti.
2 # Meitemark hjelper til med å lage ny jord. # Meitemark ødelegger all jorda.
3 # Planter lager maten sin selv med lys, luft og vann. # Planter spiser jord for å bli store.
3 # Næringskjeden begynner med en plante. # Næringskjeden begynner med et rovdyr.
4 # Døde trær er hjem for mange smådyr. # Døde trær er bare søppel i skogen.
4 # Vi må ta med oss søppelet hjem. # Vi kan la plast ligge, for den råtner fort.
5 # Blir det færre mus, kan det bli færre ugler. # Blir det færre mus, blir det alltid flere ugler.
5 # Nye trær må få vokse opp når vi hogger. # Skogen tåler at vi hogger alt på en gang.`);
const SKSORT = lesT(`0 # Bjørk # Bjørka har blader som faller av om høsten.
0 # Osp # Ospa har blader som skjelver i vinden.
0 # Rogn # Rogna har blader og røde bær.
0 # Eik # Eika har blader og eikenøtter.
1 # Gran # Grana har barnåler.
1 # Furu # Furua har barnåler som sitter to og to.
1 # Einer # Eineren har korte, stikkende barnåler.`);
const SKSPIS = lesT(`0 # Elg # Elgen spiser blader og kvister.
0 # Hare # Haren spiser gress, lyng og bark.
0 # Rådyr # Rådyret spiser gress, urter og knopper.
1 # Gaupe # Gaupa jakter på hare og rådyr.
1 # Ulv # Ulven jakter ofte på elg og rådyr.
1 # Ugle # Ugla fanger mus.
2 # Grevling # Grevlingen spiser meitemark, bær og små dyr.
2 # Bjørn # Bjørnen spiser bær, maur og kjøtt.
2 # Rev # Reven spiser mus, fugler og bær.`);
const TRAER = [["gran", "Gran", "Grana har tette greiner og korte nåler."], ["furu", "Furu", "Furua har rødbrun stamme og lange nåler to og to."], ["bjork", "Bjørk", "Bjørka har hvit bark."], ["rogn", "Rogn", "Rogna har røde bær og mange småblader på hvert blad."], ["osp", "Osp", "Ospa har runde blader som skjelver i vinden."], ["eik", "Eik", "Eika har blader med runde bukter og eikenøtter."], ["blabaer", "Blåbær", "Blåbærlyngen har små, grønne blader og blå bær."], ["bregne", "Bregne", "Bregna har store blader som ligner fjær."], ["hvitveis", "Hvitveis", "Hvitveisen blomstrer hvitt tidlig om våren."]];
const SKOGX = {
  spm: (n, r) => spm(SKQ, n, r, "Tenk på en tur i skogen."), sant: (n, r) => sant(SKS, n, r, "Tenk på en tur i skogen."),
  trykk: (n, r) => trykkO("skog", SKOG, r, { sp: l => `Finn ${l}. Trykk på tegningen.`, hint: "Se både høyt oppe og nede på bakken." }),
  spor: (n, r) => sporO("skog", SKOG, r, { sp: "Hva heter det som er merket med spørsmålstegn?", hint: "Se på form og farge." }),
  plante: (n, r) => { const t = r.av(TRAER); return { type: "valg", sp: "Hva heter denne planten?", fig: F.plante(t[0], { b: 190, alt: "En plante" }), svar: t[1], feil: r.trekk(TRAER.filter(x => x !== t), 3).map(x => x[1]), hint: "Se på bladene, barken og bærene.", losning: t[2] }; },
  tre: (n, r) => sort("Er det et løvtre eller et bartre?", ["Løvtre", "Bartre"], SKSORT, r, 6, "Har treet blader eller nåler?"),
  mat: (n, r) => sort("Hva spiser dyrene?", ["Bare planter", "Mest kjøtt", "Både planter og dyr"], SKSPIS, r, 7, "Hvilke tenner har dyret? Er det et rovdyr?"),
  ...kjedeOppg(SKOGK, SPIS_S),
  // Hvem får det vanskelig hvis noe blir borte?
  borte: (n, r) => { const l = r.av(SKOGK), i = r.hel(0, l.length - 2), opp = i > 0 && r.sjanse(.5); return opp ? { type: "valg", sp: `Tenk deg at ${KN[l[i]].toLowerCase()} blir borte fra denne kjeden. Hva skjer først med ${KN[l[i - 1]].toLowerCase()}?`, fig: kj(l), svar: "Det blir trolig mer av den", feil: ["Det blir trolig mindre av den", "Den blir borte samme dag", "Den begynner å spise kjøtt"], hint: `Hvem spiste ${KN[l[i - 1]].toLowerCase()} før?`, losning: `Når ingen spiser ${KN[l[i - 1]].toLowerCase()} i kjeden, blir det trolig mer av den.` } : { type: "valg", sp: `Tenk deg at det blir veldig lite ${KN[l[i]].toLowerCase()} i skogen. Hvem i kjeden mister maten sin først?`, fig: kj(l), svar: KN[l[i + 1]], feil: [...new Set([...l.filter((_, j) => j !== i + 1).map(k => KN[k]), "Ingen av dem", "Sola"])].slice(0, 3), hint: `Hvem spiser ${KN[l[i]].toLowerCase()}?`, losning: `${KN[l[i + 1]]} spiser ${KN[l[i]].toLowerCase()} i denne kjeden, og merker det først.` }; },
  // Telling i skogen: les tabellen
  tell: (n, r) => { const d = r.trekk([["maur", 4, 9], ["edderkopper", 1, 5], ["biller", 1, 6], ["snegler", 1, 5], ["meitemark", 1, 6], ["skrukketroll", 2, 8]], 4).map(([x, a, b]) => [x, r.hel(a, b), r.hel(a, b)]), T0 = F.tabell([["Smådyr", "Under stein", "Under stokk"], ...d.map(x => [stor1(x[0]), x[1], x[2]])]), q = r.hel(0, 2), k = r.hel(1, 2), st = k === 1 ? "steinen" : "stokken"; if (q === 0) { const s = d.reduce((a, x) => a + x[k], 0); return { type: "tall", sp: `Hvor mange smådyr fant klassen under ${st} til sammen?`, fig: T0, svar: s, enhet: "dyr", hint: "Legg sammen alle tallene i den riktige kolonnen.", losning: `${d.map(x => x[k]).join(" + ")} = ${s}. De fant ${s} dyr under ${st}.` }; } const x = r.av(d); if (q === 1) return { type: "tall", sp: `Hvor mange ${x[0]} fant klassen til sammen?`, fig: T0, svar: x[1] + x[2], enhet: x[0], hint: `Finn raden med ${x[0]}, og legg sammen de to tallene.`, losning: `${x[1]} + ${x[2]} = ${x[1] + x[2]}.` }; const a = d.reduce((s, y) => s + y[1], 0), b = d.reduce((s, y) => s + y[2], 0); return { type: "valg", sp: "Hvor fant klassen flest smådyr til sammen?", fig: T0, valg: ["Under steinen", "Under stokken", "Det var like mange"], svar: a > b ? "Under steinen" : b > a ? "Under stokken" : "Det var like mange", hint: "Legg sammen hver kolonne for seg.", losning: `Steinen: ${d.map(y => y[1]).join(" + ")} = ${a}. Stokken: ${d.map(y => y[2]).join(" + ")} = ${b}.` }; },
  spor2: (n, r) => { const S = [["hare", "To lange spor foran, og to korte bak dem"], ["rev", "Spor etter klør og små puter, på en rett linje"], ["elg", "To store klauver ved siden av hverandre"], ["ekorn", "Fire små spor samlet, fra tre til tre"], ["gaupe", "Store, runde poter uten merker etter klør"], ["rype", "Spor etter tre tær foran, som en liten pil"]], [k, h] = r.av(S), N = { hare: "Hare", rev: "Rev", elg: "Elg", ekorn: "Ekorn", gaupe: "Gaupe", rype: "Rype" }; return { type: "trykk", sp: `Trykk på sporet etter ${k === "hare" ? "en hare" : k === "rev" ? "en rev" : k === "elg" ? "en elg" : k === "ekorn" ? "et ekorn" : k === "gaupe" ? "ei gaupe" : "ei rype"}.`, bilde: "spor", svar: k, blant: S.map(x => x[0]), hint: `Se etter dette: ${h.toLowerCase()}.`, losning: `${N[k]}: ${h.toLowerCase()}.` }; }
};
ferdighet({
  id: "nf3-skogen", fag: "natur", trinn: 3, kap: "Ute i naturen", navn: "Hvem bor i skogen?", ikon: "🌲", om: "Trær, dyr og hvem som spiser hvem.",
  forklar: () => [
    { t: "Tenk deg at du står helt stille i skogen. Hva hører du? Kanskje en hakkespett! **Trykk på bildet** og finn ut hvem som bor her.", f: F.bilde("skog", { utforsk: true }) },
    { t: "Trærne er skogens tak. **Løvtrær** har blader som faller om høsten, slik som bjørka. **Bartrær** har nåler, slik som gran og furu.", f: F.bilde("skog", { lys: ["gran", "furu", "bjork"], navn: ["gran", "furu", "bjork"] }) },
    { t: "Er det gran eller furu? Kjenn på nålene! På **grana** sitter de én og én. På **furua** sitter de to og to sammen. *Furu* har fire bokstaver, og to og to er fire.", f: `<div style="display:flex;justify-content:center;gap:10px"><div>${F.plante("gran", { b: 150 })}</div><div>${F.plante("furu", { b: 150 })}</div></div>` },
    { t: "Alle i skogen trenger energi. Planter lager maten sin selv med **sollys**. Så spiser dyrene plantene, eller de spiser andre dyr. Det er en **næringskjede**.", f: kj(["gress", "hare", "rev"]) },
    { t: "Pass på pila! Den peker **mot den som spiser**. Pila betyr «blir spist av»: Gresset blir spist av haren, og haren blir spist av reven.", f: kj(["bjork", "larve", "kjottmeis"]) },
    { t: "Hvor blir det av alle bladene som faller? **Sopp, meitemark og smådyr** bryter dem ned til ny jord. De kalles **nedbrytere**. **Trykk og se!**", f: F.bilde("nedbrytere", { utforsk: true }) },
    { t: "Alt henger sammen. Blir det få mus, får ugla lite mat. Er ugla borte, kan det bli mange mus.", f: kj(["gress", "mus", "ugle"]) },
    { t: "Vi mennesker bruker også skogen, til ved, hus, bær og turer. Vi kan bruke den i lang tid hvis vi **planter nye trær**, tar med søppelet hjem og lar dyra få ro.", f: kort([["🌲", "hogge"], "→", ["🌱", "plante"], "→", ["🏠", "bruke"]]) },
    { t: "**Husk:** Planten først i næringskjeden, og pila mot den som spiser.", f: F.bilde("skog", { maks: 340 }) }
  ],
  oppgave: lag({ 1: ["spm", "trykk", "trykk", "plante", "tre", "hull"], 2: ["spm", "trykk", "spor", "plante", "hull", "bygg", "sant", "mat"], 3: ["spm", "hull", "bygg", "hvem", "mat", "sant", "spor2"], 4: ["spm", "spm", "borte", "bygg", "hull", "sant", "tell"], 5: ["spm", "spm", "borte", "tell", "tell", "sant", "bygg"] }, SKOGX)
});

/* ============================== 10. FJÆRA ============================== */
const FJ = [
  ["tjeld", "fuglen med langt, rødt nebb", "Tjelden bruker nebbet til å åpne skjell og finne mark."], ["rur", "de hvite dyra som sitter fast øverst på berget", "Rur lukker skallet når vannet går ned."], ["strandsnegl", "de små dyra som bærer huset sitt på ryggen", "Strandsneglen spiser alger på berget."],
  ["blaeretang", "tangen med luftblærer", "Luftblærene holder tangen oppe mot lyset."], ["blaaskjell", "de mørkeblå dyra med to skall", "Blåskjell henger fast med tynne, sterke tråder."], ["krabbe", "dyret med to klør", "Strandkrabben har ti bein. De to fremste er klør."],
  ["sjostjerne", "dyret med fem armer", "Sjøstjerna åpner skjell med sugeføttene sine."], ["kraakebolle", "det runde dyret med pigger", "Kråkebollen beiter på tang og tare."], ["sukkertare", "den store tara som alltid står under vann", "Sukkertaren tåler ikke å tørke ut."], ["anemone", "dyret som ligner en rød blomst", "Sjøanemonen er et dyr. Den fanger smådyr med armene."]
];
const FJK = [["planteplankton", "blaaskjell", "sjostjerne"], ["blaeretang", "strandsnegl", "krabbe"], ["planteplankton", "blaaskjell", "tjeld"], ["sukkertare", "kraakebolle", "oter"], ["blaeretang", "strandsnegl", "krabbe", "torsk"], ["planteplankton", "dyreplankton", "sild", "torsk"], ["blaeretang", "strandsnegl", "krabbe", "maake"], ["planteplankton", "dyreplankton", "sild", "sel"], ["planteplankton", "blaaskjell", "krabbe", "oter"]];
const SPIS_F = { blaaskjell: ["planteplankton", "dyreplankton"], dyreplankton: ["planteplankton"], strandsnegl: ["blaeretang", "sukkertare"], kraakebolle: ["blaeretang", "sukkertare", "strandsnegl"], sild: ["dyreplankton", "planteplankton"], sjostjerne: ["blaaskjell", "strandsnegl", "kraakebolle"], krabbe: ["blaaskjell", "strandsnegl", "kraakebolle", "sjostjerne", "blaeretang", "sukkertare"], tjeld: ["blaaskjell", "strandsnegl", "krabbe"], torsk: ["krabbe", "sild", "strandsnegl", "blaaskjell", "dyreplankton", "sjostjerne", "kraakebolle"], oter: ["kraakebolle", "krabbe", "torsk", "sild", "blaaskjell", "sjostjerne"], maake: ["krabbe", "blaaskjell", "sild", "strandsnegl", "sjostjerne", "kraakebolle", "torsk"], sel: ["sild", "torsk", "krabbe"] };
const FJQ = lesQ(`1 # Hva er fjæra? # Stripa mellom høyvann og lavvann # Den dypeste delen av havet|Toppen av et høyt fjell|Taket på et naust # Fjæra er under vann når det er flo, og tørr når det er fjære. # Hvor går du når du leter etter krabber? # 🌊
1 # Hva heter det når vannet står høyest? # Flo # Fjære|Foss|Fjord # Flo er høyvann, og fjære er lavvann. # Flo eller fjære? # 🌊
1 # Hvor mange armer har den vanlige sjøstjerna? # Fem # To|Ti|Tjue # Mister den en arm, kan den vokse ut igjen. # Se for deg ei stjerne. # @stjerne
1 # Hva bruker krabben klørne til? # Å gripe mat og forsvare seg # Å fly med over vannet|Å puste med på land|Å spille på # Klørne er sterke. Løft krabben bakfra, så klyper den deg ikke. # Hva skjer hvis du holder fingeren foran den? # 🦀
1 # Hvor sitter blåskjellene? # Fast på berg og tau # Oppe i trærne|Nede i bekken i skogen|På ryggen til tjelden # De lager sterke tråder som holder dem fast. # Hva har de tråder til?
2 # Hvor mange ganger i døgnet er det flo langs det meste av norskekysten? # To ganger # Én gang i uka|Hundre ganger|Aldri # Det går litt over 6 timer fra flo til fjære. # Kommer vannet opp mer enn én gang?
2 # Hvorfor lukker rur skallet når vannet synker? # For ikke å tørke ut # For å sove hele natta|For å bli tyngre|For at fisken ikke skal høre dem # Inni skallet sparer de på litt vann til floa kommer tilbake. # Hva mangler når det er fjære?
2 # Hva er luftblærene på tangen til? # De holder tangen oppe mot lyset # De er mat til krabbene|De lager bølger i vannet|De er egg fra fisken # Tangen trenger sollys, akkurat som plantene på land. # Hva skjer med en ballong under vann? # @tang
2 # Hvordan får blåskjellet mat? # Det siler små alger ut av vannet # Det jakter på småfisk om natta|Det spiser stein og sand|Det får mat fra tjelden # Vannet strømmer gjennom skjellet, og maten blir igjen. Slik blir vannet også renere. # Blåskjellet sitter fast. Hvordan kan maten komme til det?
2 # Hvorfor har tjelden langt og sterkt nebb? # Den åpner skjell og graver etter mark # Den hakker hull i trær|Den siler vann som ei and|Den fanger mus i gresset # Nebbet passer til maten den spiser. # Hva spiser tjelden? # @tjeld
3 # Hvilke dyr må tåle mest å tørke ut? # De som bor øverst i fjæra # De som bor nederst i fjæra|De som bor langt ute i havet|De som svømmer hele livet # Øverst er det vann bare en kort stund om dagen. # Hvem er lengst uten vann?
3 # Hva skaper flo og fjære? # Mest måne og litt sol # Store fisker som hopper|Vinden fra fjellene|Båter som kjører fort # Månen trekker i havet. Sola trekker også, men mindre. # Hva ser du på himmelen om natta? # 🌙
3 # Du har sett på en krabbe i ei bøtte. Hva gjør du etterpå? # Slipper den ut der du fant den # Tar den med hjem på rommet|Lar bøtta stå i sola|Kaster den langt til havs # Krabben trenger kaldt sjøvann og stedet sitt. Vær rolig og forsiktig med dyr. # Hvor har krabben det best? # 🦀
3 # Du snur en stein i fjæra og ser smådyr under. Hvorfor bør du legge steinen tilbake? # Dyra under tørker ut uten den # Steinen er redd for lyset|Ellers blir det høyvann|Ellers mister steinen fargen # Under steinen er det fuktig og trygt. # Hva har dyra under steinen å gjemme seg i?
3 # Krabber skifter skall. Hvorfor? # Skallet vokser ikke sammen med krabben # Skallet blir skittent i sjøen|De vil ha en ny farge til jul|Fiskene spiser av skallet # Når krabben har vokst, blir skallet for trangt. Det nye er mykt i starten, og da gjemmer krabben seg. # Hva gjør du når skoene blir for små? # 🦀
4 # Hvorfor er det farlig for dyra i fjæra når det renner olje ut i sjøen? # Olja legger seg på dyr, fjær og tang # Olja gjør at det blir flo hele tiden|Olja gir dyra altfor mye mat|Olja gjør sjøen søt på smak # Fugler med olje i fjæra klarer ikke å holde seg varme. Olja flyter og driver i land. # Hvor legger olja seg i vann?
4 # Dere skal rydde ei strand. Hvorfor er det viktigst å ta med plast? # Dyr kan spise den eller sette seg fast # Plast blir borte på noen dager|Plast er tyngre enn stein|Plast gir næring til tangen # Plast blir liggende i svært mange år og blir bare til mindre biter. # Hva skjer med plast i sjøen?
4 # Kråkeboller spiser tare. Noen steder er det blitt altfor mange kråkeboller. Hva skjer med tareskogen? # Den blir borte, og fisken mister skjul # Den vokser mye raskere enn før|Den flytter opp på land|Den blir full av furutrær # Tareskogen er barnehage for mange fisker. Uten tare er det få steder å gjemme seg. # Hva blir det mindre av?
4 # Hvorfor er skallet til strandsneglen lurt på land også? # Det holder på vannet i kroppen # Det gjør at den kan fly|Det gjør den lettere enn luft|Det lager mat av sollys # Sneglen kan trekke seg inn og lukke med et lite lokk. # Hva er det verste med fjære sjø for en snegle?
5 # To grupper telte strandsnegler. Den ene telte ved flo og fant 6. Den andre telte ved fjære og fant 45. Hva bør de gjøre? # Telle på nytt til samme tid # Si at det er 6, for det er minst|Si at det er 45, for det er mest|Slutte å telle snegler for alltid # Ved fjære er mye mer av berget synlig. Da kan ikke tallene sammenlignes. # Hva var ulikt da de telte?
5 # Klokka 9 er det flo. Omtrent når kan du best lete etter dyr i fjæra? # Rundt klokka 15 # Klokka 9.30|Klokka 10|Klokka 21 # Det går litt over 6 timer fra flo til fjære. 9 + 6 = 15. # Når er det fjære?
5 # Du finner et blåskjell som henger fast i en liten stein. Hva kan du slutte? # At tråder fra skjellet holder det fast # At steinen har vokst ut av skjellet|At noen har limt det fast|At skjellet har spist steinen # Blåskjell lager tynne, sterke tråder som limer seg fast til berget. # Hvordan holder skjell seg fast i bølger?
5 # Vil du plukke blåskjell for å spise dem, må en voksen først sjekke blåskjellvarselet fra Mattilsynet. Hvorfor? # Skjellene kan ha giftige alger i seg # Skjellene kan bli sinte på oss|Skjellene kan være for små til å se|Skjellene kan bli til krabber # Blåskjell siler alger ut av vannet. Noen alger er giftige for oss, og det kan verken ses eller smakes. # Hva er det skjellene spiser?`);
FIG["@stjerne"] = () => F.dyr("sjostjerne", { b: 150, alt: "En sjøstjerne" });
FIG["@tang"] = () => F.plante("blaeretang", { b: 170, alt: "Blæretang" });
FIG["@tjeld"] = () => F.bilde("fjaere", { lys: ["tjeld"], alt: "Fjæra der tjelden er lyst opp" });
const FJS = lesS(`1 # Ved flo står vannet høyt. # Ved flo er vannet borte.
1 # Blåskjell har to skall. # Blåskjell har åtte armer.
2 # Dyra i fjæra må tåle både vann og luft. # Dyra i fjæra er alltid under vann.
2 # Sjøanemonen er et dyr. # Sjøanemonen er en blomst.
3 # Månen er med på å lage flo og fjære. # Fiskene er med på å lage flo og fjære.
3 # Krabber skifter skall når de vokser. # Krabber har det samme skallet hele livet.
4 # Tareskogen gir skjul til fiskeunger. # Tareskogen er bare i veien for fisken.
4 # Plast blir liggende i naturen i svært mange år. # Plast i sjøen blir borte på en uke.
5 # Vi må telle ved samme vannhøyde for å sammenligne. # Det spiller ingen rolle når vi teller i fjæra.
5 # Rur kan leve høyere oppe i fjæra enn tare. # Tare kan leve høyere oppe i fjæra enn rur.`);
// Hvor høyt i fjæra bor de?
const FJSONE = lesT(`0 # Rur # Rur lukker skallet og tåler å være tørr.
0 # Strandsnegl # Strandsneglen har skall og lokk og tåler å ligge tørt.
0 # Blæretang # Blæretangen ligger tørr ved fjære.
1 # Sukkertare # Sukkertaren tåler ikke å tørke ut.
1 # Torsk # Torsken puster med gjeller i vann.
1 # Sild # Silda svømmer i store stimer ute i sjøen.`);
const FJDEL = lesT(`0 # Strandkrabbe # Krabben har klør og bein. Den er et dyr.
0 # Sjøanemone # Den ser ut som en blomst, men den er et dyr som fanger mat.
0 # Kråkebolle # Kråkebollen er et dyr med pigger.
0 # Rur # Rur er små krepsdyr som sitter fast.
0 # Blåskjell # Blåskjellet er et bløtdyr med to skall.
1 # Blæretang # Tang lager maten sin selv av sollys.
1 # Sukkertare # Tare lager maten sin selv av sollys.`);
// Vannstanden gjennom døgnet: kl. # cm
const floTab = r => { const s = r.hel(0, 5), h = r.hel(9, 15) * 10, l = r.hel(1, 4) * 10; return [["Klokka", "Vannet står på"], ...[0, 1, 2, 3].map(i => [`${String(s + i * 6).padStart(2, "0")}.00`, `${i % 2 ? l : h} cm`])]; };
const FJX = {
  spm: (n, r) => spm(FJQ, n, r, "Se for deg fjæra når vannet går ut."), sant: (n, r) => sant(FJS, n, r, "Tenk på flo og fjære."),
  trykk: (n, r) => trykkO("fjaere", FJ, r, { sp: l => `Finn ${l}. Trykk på tegningen.`, hint: "Se både oppe på berget og under vann." }),
  spor: (n, r) => sporO("fjaere", FJ, r, { hint: "Se på form og farge." }),
  dyr: (n, r) => sort("Er det et dyr eller en alge?", ["Dyr", "Alge"], FJDEL, r, 6, "Dyr må spise mat. Alger lager mat av sollys."),
  sone: (n, r) => sort("Kan den ligge tørr ved fjære?", ["Tåler å ligge tørr", "Må alltid være i vann"], FJSONE, r, 6, "Har den skall eller seig hud? Eller er det en fisk?"),
  ...kjedeOppg(FJK, SPIS_F),
  flo: (n, r) => { const T1 = floTab(r), t = F.tabell(T1), q = r.hel(0, 2), v = T1.slice(1).map(x => [x[0], parseInt(x[1])]); if (q === 0) { const hoy = r.sjanse(.4); return { type: "flervalg", sp: hoy ? "Når var det flo?" : "Når var det best å lete etter dyr i fjæra?", fig: t, riktige: v.filter((_, i) => i % 2 === (hoy ? 0 : 1)).map(x => `Klokka ${x[0]}`), feil: v.filter((_, i) => i % 2 === (hoy ? 1 : 0)).map(x => `Klokka ${x[0]}`), hint: hoy ? "Flo er når vannet står høyest." : "Når er mest av fjæra tørr?", losning: hoy ? `Vannet sto høyest, på ${v[0][1]} cm, klokka ${v[0][0]} og ${v[2][0]}. Da var det flo.` : `Vannet sto lavest, på ${v[1][1]} cm, klokka ${v[1][0]} og ${v[3][0]}. Da var det fjære.` }; } if (q === 1) return { type: "tall", sp: "Hvor mye høyere står vannet ved flo enn ved fjære?", fig: t, svar: v[0][1] - v[1][1], enhet: "cm", hint: "Trekk det laveste tallet fra det høyeste.", losning: `${v[0][1]} − ${v[1][1]} = ${v[0][1] - v[1][1]}. Forskjellen er ${v[0][1] - v[1][1]} cm.` }; return { type: "tall", sp: "Hvor mange timer gikk det fra flo til neste fjære her?", fig: t, svar: 6, enhet: "timer", hint: "Se på klokkeslettene ved det høyeste og det neste laveste tallet.", losning: `Fra klokka ${v[0][0]} til klokka ${v[1][0]} er det 6 timer. I virkeligheten er det litt over 6.` }; },
  tell: (n, r) => { const d = [["Øverst", r.hel(2, 9), r.hel(12, 30)], ["Midt på", r.hel(10, 20), r.hel(6, 14)], ["Nederst", r.hel(16, 30), r.hel(0, 5)]], [a, b] = ["krabber", "rur"].map(x => x), T0 = F.tabell([["Hvor", "Sjøstjerner", "Rur"], ...d]), q = r.hel(0, 2); if (q === 0) return { type: "tall", sp: "Hvor mange sjøstjerner telte de til sammen?", fig: T0, svar: d[0][1] + d[1][1] + d[2][1], enhet: "sjøstjerner", hint: "Legg sammen de tre tallene i kolonnen.", losning: `${d.map(x => x[1]).join(" + ")} = ${d[0][1] + d[1][1] + d[2][1]}.` }; const [sv, f, h] = q === 1 ? ["Rur tåler bedre å ligge tørr enn sjøstjerner", ["Sjøstjerner tåler bedre å ligge tørre enn rur", "Rur og sjøstjerner bor helt likt i fjæra", "Rur liker best å bo dypt nede i vannet"], "Hvor er det mest av hver? Hvor er det lengst tørt?"] : ["Jo lenger ned, jo flere sjøstjerner var det", ["Jo lenger ned, jo flere rur var det", "Det var like mange av begge overalt", "Det var flest sjøstjerner øverst"], "Følg tallene nedover i hver kolonne."]; return { type: "valg", sp: "Hva viser tellingen?", fig: T0, svar: sv, feil: f, hint: h, losning: `Øverst var det ${d[0][2]} rur og ${d[0][1]} sjøstjerner. Nederst var det ${d[2][2]} rur og ${d[2][1]} sjøstjerner. Øverst i fjæra er det tørt lengst.` }; }
};
ferdighet({
  id: "nf3-fjaera", fag: "natur", trinn: 3, kap: "Ute i naturen", navn: "Livet i fjæra", ikon: "🦀", om: "Noen ganger under vann, og noen ganger på land.",
  forklar: () => [
    { t: "Har du gått i fjæra og kikket under en stein? Der er det fullt av liv! **Trykk på bildet** og se hvem som bor her.", f: F.bilde("fjaere", { utforsk: true }) },
    { t: "Vannet i havet går opp og ned. Når det står høyt, er det **flo**. Når det står lavt, er det **fjære**. Stripa imellom heter også *fjæra*.", f: F.bilde("fjaere", { navn: ["flomaal", "fjaere"] }) },
    { t: "Det er mest **månen** som trekker i havet og lager flo og fjære. Det går litt over **6 timer** fra flo til fjære.", f: kort([["🌊", "flo"], "→", ["🦀", "fjære"], "→", ["🌊", "flo"]]) },
    { t: "Tenk deg å bo der! Først er du under vann, og så er du tørr i mange timer. Dyra har lure triks. **Rur** og **snegler** lukker skallet, så de ikke tørker ut.", f: F.bilde("fjaere", { lys: ["rur", "strandsnegl"], navn: ["rur", "strandsnegl"] }) },
    { t: "**Blåskjell** holder seg fast med sterke tråder, selv i store bølger. De siler små alger ut av vannet og spiser dem.", f: F.bilde("fjaere", { lys: ["blaaskjell"], navn: ["blaaskjell"] }) },
    { t: "Tang og tare er **alger**. De lager maten sin selv av sollys. Luftblærene på blæretangen holder den oppe mot lyset.", f: F.plante("blaeretang", { b: 210 }) },
    { t: "Også her finnes det næringskjeder. Algene kommer først.", f: kj(["blaeretang", "strandsnegl", "krabbe"]) },
    { t: "Vær snill i fjæra! Legg steiner **forsiktig tilbake** og slipp dyra ut der du fant dem. Ta alltid med en voksen, og bruk redningsvest på brygga.", f: em("🦀") },
    { t: "**Husk:** Flo er høyt vann, fjære er lavt vann. Dyra i fjæra må tåle begge deler.", f: F.bilde("fjaere", { maks: 340 }) }
  ],
  oppgave: lag({ 1: ["spm", "trykk", "trykk", "spor", "dyr", "sant"], 2: ["spm", "spm", "trykk", "spor", "dyr", "hull", "sant"], 3: ["spm", "sone", "bygg", "hull", "hvem", "sant", "flo"], 4: ["spm", "spm", "flo", "bygg", "hull", "sant", "sone"], 5: ["spm", "spm", "tell", "tell", "flo", "sant"] }, FJX)
});

/* ============================== 11. HØSTE ============================== */
const HO = [
  ["plukker", "redskapet som reier bærene av lyngen", "En bærplukker går fortere enn fingrene."], ["botte", "blåbærene i bøtta", "Blåbær er blå helt gjennom når de er modne, og de farger fingrene."], ["tyttebaer", "de røde bærene på lyngen", "Tyttebær er røde og sure. De er modne på seinsommeren og høsten."],
  ["kniv", "redskapet du renser sopp med", "Med kniven fjerner du jord allerede i skogen."], ["fluesopp", "den giftige soppen", "Rød fluesopp er giftig. Spis bare sopp som er sjekket."], ["kurv", "noe som gir soppen luft på vei hjem", "I en kurv får soppen luft. I plastpose blir den fort ødelagt."]
];
const HQ3 = lesQ(`1 # Hva betyr det å høste i naturen? # Å hente mat som vokser og lever ute # Å kjøpe mat i en butikk|Å så korn i en vase|Å se på tv om skogen # Vi kan høste bær, sopp, fisk og ville planter. # Hva gjør du når du plukker blåbær? # @hoste
1 # Hvilket bær er blått? # Blåbær # Tyttebær|Bringebær|Markjordbær # Tyttebær, bringebær og markjordbær er røde når de er modne. # Hør på navnet.
1 # Du finner en fin sopp du ikke kjenner. Hva gjør du? # Lar den stå og viser den til en voksen # Smaker bare en liten bit|Gir den til hunden først|Koker den og smaker etterpå # Noen sopper er svært giftige, og de kan ligne på matsopper. # Hva er helt trygt? # @fluesopp
1 # Hvem skal være med når du plukker sopp? # En voksen som kjenner soppen godt # En venn som er god til å løpe|En hund som er flink til å lukte|Ingen, for det er helt trygt alene # Barn skal aldri smake på sopp de har plukket selv. # Hvem kan vite hva som er giftig? # @kurv
1 # Når er blåbærene modne? # Om sommeren og tidlig på høsten # Midt på vinteren|Rett etter jul|Når snøen smelter i mars # De fleste steder er blåbær modne i juli og august. # Når går vi på bærtur? # @botte
2 # Hva betyr bærekraftig høsting? # Å la det være nok igjen til neste år # Å ta alt før noen andre kommer|Å bære så mye du klarer hjem|Å høste bare når det regner # Da kan naturen lage nytt, og andre mennesker og dyr får også. # Hva må være der neste år også?
2 # Hvorfor er det best å ha soppen i en kurv? # Den får luft og holder seg bedre # Den vokser seg større i kurven|Den blir giftfri av å ligge i kurv|Den lukter mindre for elgen # I en plastpose blir soppen varm og klissete. # Hva skjer med mat i en tett, varm pose? # @kurv
2 # Hva er allemannsretten? # At alle kan gå tur og plukke bær i utmarka # At alle kan ta grønnsaker fra naboens hage|At alle får gratis mat i butikken|At alle kan kjøre bil i skogen # Vi har lov til å ferdes i naturen, men må vise hensyn til dyr, planter og folk. # Hvem har lov til å gå tur i skogen? # @folk
2 # Hvorfor finnes det regler for hvor små fisker du kan ta med hjem? # De små må få vokse og få unger # De små smaker alltid vondt|De små er for vanskelige å bære|De små er redde for kroken # Tar vi alle de små, blir det ingen store fisker seinere. # Hva skjer hvis ingen fisk får bli voksen? # 🎣
2 # Du plukker ramsløk til suppa. Hvorfor må en voksen sjekke bladene? # De kan ligne på blader fra giftige planter # Bladene kan stikke hull i gryta|Bladene er for tunge for barn|Bladene er bare til pynt # Liljekonvall er giftig og har blader som ligner. # Hva kan likne på noe annet? # 🌿
3 # Hva er lurest når du plukker blåbær? # La noen bær være igjen på lyngen # Dra opp hele lyngen med rota|Tråkke lyngen flat først|Plukke bare de grønne # Da får fugler og andre dyr mat, og lyngen lever videre. # Hvem andre liker blåbær? # @botte
3 # Fiskere får bare ta en viss mengde torsk hvert år. Hva kaller vi en slik mengde? # En kvote # En krok|En kapell|En kvittering # Kvoter gjør at det er igjen nok fisk til å få nye unger. # Det begynner på kv. # 🐟
3 # Reindriftssamer flytter ofte reinflokken mellom beiter. Hvorfor er det lurt? # Da får plantene tid til å vokse igjen # Da blir reinen flinkere til å svømme|Da slipper reinen å spise om vinteren|Da kan reinen glemme hvor den har vært # Reinlav vokser svært sakte. Denne kunnskapen er gitt videre i mange generasjoner og brukes i dag. # Hva skjer med maten når mange dyr spiser på samme sted lenge? # @rein
3 # Hvordan kan vi ta vare på blåbærene til vinteren? # Fryse dem ned # La dem ligge i sola|Legge dem i skoen|Sette dem i vann på benken # Frossen mat holder seg lenge. Vi kan også lage syltetøy. # Hvor er det −18 °C? # 🫐
3 # Hvorfor jakter vi på elg bare om høsten og tidlig på vinteren? # Kalvene er født om våren og må få vokse # Elgen er usynlig om sommeren|Elgen bor i havet om våren|Elgen er bare våken om høsten # Jakta har faste tider, så dyra får ro når ungene er små. De som jakter, må ha prøve og tillatelse. # Når på året får dyra unger?
4 # To familier plukker sopp. Den ene tar litt av hver sort, den andre river opp alt og roter opp bakken. Hvem gjør det mest bærekraftig? # Den første, for bakken og soppen får leve videre # Den andre, for da blir det ryddig|Begge gjør det like bra for skogen|Ingen, for det er ikke lov å plukke sopp # Under jorda lever sopptrådene. Når vi er forsiktige, kan det komme nye sopper. # Hva lever under bakken?
4 # En sjø hadde 100 ørret. Hvert år ble det født 20 som vokste opp. Hvor mange kan de fiske hvert år uten at det blir færre? # 20 # 100|60|40 # Fisker de 20 og det kommer 20 nye, er det like mange. # Hvor mange nye kommer det? # 🎣
4 # Hva er den beste grunnen til å spise mat vi høster i nærheten? # Maten trenger ikke reise langt # All mat fra naturen er alltid trygg|Maten blir større av kort vei|Det er forbudt å kjøpe mat i butikken # Kort reise gir mindre transport. Men vi må vite hva vi plukker. # Hvor langt har bananene reist? # 🧺
4 # Noen vil at alle skal få plukke så mye multer de vil. Andre vil ha regler. Hva er en god grunn til regler? # Da blir det nok til flere, også neste år # Da blir bærene mye søtere|Da slipper bærene å bli modne|Da vokser det multer i byen # Folk kan være uenige om hvor strenge reglene skal være. Målet er at naturen tåler det. # Hva skjer hvis noen tar alt?
4 # Du har plukket bær i ei bøtte som står midt i sola. Hva bør du gjøre? # Sette bøtta i skyggen # Riste bøtta til bærene moser seg|La den stå til neste dag|Helle varmt vann over # Varme gjør at bærene blir dårlige fortere. # Hva skjer med mat i varme?
5 # En dam hadde 50 fisker. De fisket 15 hvert år, og det kom 5 nye. Hva skjer? # Det blir færre og færre fisker # Det blir flere og flere fisker|Det blir alltid 50 fisker|Fiskene blir større for hvert år # Hvert år forsvinner 15 og kommer 5. Da blir det 10 færre hvert år. # Kommer det like mange som de tar? # 🎣
5 # Geirfuglen kunne ikke fly og ble lett å fange. Den døde ut på 1800-tallet. Hva kan vi lære av det? # Tar vi for mange, kan en art bli borte for alltid # Fugler som ikke kan fly, må fanges først|Dyr som dør ut, kommer tilbake seinere|Det finnes alltid flere et annet sted # De siste sikre observasjonene er fra 1844. Når en art er utdødd, kommer den aldri tilbake. # Hva skjedde til slutt?
5 # Emil sier: «Appen på telefonen sier at soppen er spiselig, så da spiser vi den.» Hva svarer du? # Nei, en ekte soppkontroll må se på den # Ja, for apper kan aldri ta feil|Ja, hvis soppen har fin farge|Nei, for all sopp i skogen er giftig # Apper som gjetter ut fra bilder, kan ta feil. Folk i soppkontrollen har lært seg faget. # Hvem er det tryggest å spørre? # 🍄
5 # Blåbærlyngen ga 8 liter bær i fjor og 3 liter i år. Hva kan være grunnen? # Det var frost da lyngen blomstret i år # Bærene ble flyttet av elgen|Det var for mange bøtter i skogen|Lyngen ble lei av å lage bær # Fryser blomstene, blir det få bær. Lite insekter og lite regn kan også gi færre bær. # Hva må skje før det blir bær?`);
FIG["@hoste"] = () => F.bilde("hoste", { alt: "To som høster i skogen" });
FIG["@fluesopp"] = () => F.plante("fluesopp", { b: 150, alt: "En sopp" });
FIG["@kurv"] = () => F.bilde("hoste", { lys: ["kurv"], alt: "En kurv med sopp i skogen" });
FIG["@botte"] = () => F.plante("blabaer", { b: 160, alt: "Blåbærlyng" });
FIG["@folk"] = () => F.bilde("hoste", { lys: ["folk"], alt: "To som er på tur i skogen" });
FIG["@rein"] = () => F.dyr("rein", { b: 190, alt: "En rein" });
FIG["🫐"] = () => FIG["@botte"]();
const HOS = lesS(`1 # En voksen må sjekke soppen før noen spiser den. # Små biter av en ukjent sopp er alltid trygt.
1 # Blåbær vokser på lyng. # Blåbær vokser på store trær.
2 # Vi lar noe være igjen til dyra og til neste år. # Vi tar alt, så ingen andre får noe.
2 # Rød fluesopp er giftig. # Rød fluesopp er en god matsopp.
3 # Kvoter skal passe på at det blir nok fisk igjen. # Kvoter skal passe på at vi tar all fisken.
3 # Noen spiselige planter ligner på giftige planter. # Giftige planter ser alltid stygge ut.
4 # En art som er utdødd, kommer aldri tilbake. # En art som er utdødd, kommer tilbake etter noen år.
4 # Reinlav vokser sakte, så beitene trenger hvile. # Reinlav vokser ut igjen på en dag.
5 # Tar vi flere enn det kommer nye, blir det færre. # Tar vi flere enn det kommer nye, blir det flere.
5 # En soppkontroll er sikrere enn en app som gjetter. # En app som gjetter, er sikrere enn en soppkontroll.`);
const HOSORT = lesT(`0 # La noen bær være igjen # Da får dyra også mat.
0 # Slippe de minste fiskene ut igjen # Da får de vokse og få unger.
0 # Ta med søppelet hjem # Da blir naturen like fin til neste gang.
0 # Plukke bare det vi trenger # Da blir det ikke matsvinn.
0 # Følge reglene for jakt og fiske # Reglene passer på dyra.
1 # Rive opp hele lyngen # Da kommer det ingen bær neste år.
1 # Fiske opp all fisken i vannet # Da blir det ingen unger.
1 # La maten råtne i bøtta # Da har vi tatt noe vi ikke brukte.
1 # Forstyrre fugler som ruger # Eggene kan bli kalde.
1 # Kaste plast i skogen # Dyr kan skade seg på plasten.`);
const BAER = [["blabaer", "Blåbær", "Blåbær er blå og vokser på lav lyng."], ["tyttebaer", "Tyttebær", "Tyttebær er røde og har blanke, tykke blader."], ["molte", "Multe", "Multa er oransje og vokser på myr."], ["bringebaer", "Bringebær", "Bringebær er røde og satt sammen av mange små kuler."], ["markjordbaer", "Markjordbær", "Markjordbær er små, røde jordbær."], ["krekling", "Krekling", "Krekling er svart og har smale blader."]];
const HOX = {
  spm: (n, r) => spm(HQ3, n, r, "Hva er trygt, og hva tåler naturen?"), sant: (n, r) => sant(HOS, n, r, "Hva er trygt, og hva tåler naturen?"),
  trykk: (n, r) => trykkO("hoste", HO, r, { sp: l => `Trykk på ${l}.`, hint: "Se nøye på tingene på bakken og i hendene." }),
  spor: (n, r) => sporO("hoste", HO, r, { hint: "Hva brukes det til, eller hvordan ser det ut?" }),
  baer: (n, r) => { const t = r.av(BAER); return { type: "valg", sp: "Hvilket bær er dette?", fig: F.plante(t[0], { b: 200, alt: "En plante med bær" }), svar: t[1], feil: r.trekk(BAER.filter(x => x !== t), 3).map(x => x[1]), hint: "Se på fargen og formen på bæret.", losning: `${t[2]} Spør alltid en voksen før du smaker på bær ute.` }; },
  sorter: (n, r) => sort("Hva er bra for naturen, og hva er dumt?", ["Bra for naturen", "Dumt for naturen"], HOSORT, r, n < 3 ? 6 : 8, "Kommer det nytt neste år?"),
  rekke: (n, r) => rekkeO("", [["Du er på sopptur med en voksen. Sett i rekkefølge.", ["Finn soppen", "Skjær av jord med kniven", "Legg soppen i kurven", "Vis kurven i soppkontrollen", "Lag mat av den trygge soppen"]], ["Blåbær til vinteren. Sett i rekkefølge.", ["Plukk bærene", "Rens bort blader", "Legg bærene i en boks", "Sett boksen i fryseren"]], ["Fisketur med en voksen. Sett i rekkefølge.", ["Ta på redningsvesten", "Kast ut snøret", "Dra inn fisken", "Mål fisken, og slipp ut den som er for liten"]]], r, "Hva må være gjort før det neste kan skje?"),
  // Blir det færre eller flere?
  bestand: (n, r) => { const st = r.av([["et vann", "ørreter", "fisker de"], ["en skog", "elger", "felles det"], ["en fjord", "krabber", "fanger de"]]), a = r.hel(5, 12) * 10, ny = r.hel(2, 9) * 2, ut = r.av([ny, ny - 2, ny + 2, ny + 4, ny > 6 ? ny - 4 : ny + 4]), q = n < 5 ? r.hel(0, 1) : r.hel(0, 2), e = a + ny - ut, T0 = `I ${st[0]} er det ${a} ${st[1]}. I løpet av året kommer det ${ny} nye, og ${st[2]} ${ut}.`; return q === 0 ? { type: "valg", sp: `${T0} Hva skjer med antallet?`, valg: ["Det blir flere", "Det blir like mange", "Det blir færre"], svar: ny > ut ? "Det blir flere" : ny === ut ? "Det blir like mange" : "Det blir færre", hint: "Kommer det flere eller færre enn de tar?", losning: `Det kommer ${ny} og forsvinner ${ut}. ${a} + ${ny} − ${ut} = ${e}.` } : q === 1 ? { type: "tall", sp: `${T0} Hvor mange er det da?`, svar: e, enhet: st[1], hint: "Legg til de nye, og trekk fra dem de tar.", losning: `${a} + ${ny} = ${a + ny}. ${a + ny} − ${ut} = ${e}.` } : { type: "tall", sp: `I ${st[0]} er det ${a} ${st[1]}. Det kommer ${ny} nye hvert år. Hvor mange kan de ta hvert år uten at det blir færre?`, svar: ny, enhet: st[1], hint: "Tar de like mange som det kommer, er antallet det samme.", losning: `Kommer det ${ny} nye, kan de ta ${ny}. Da er det fortsatt ${a}.` }; },
  dele: (n, r) => { const p = r.hel(3, 6), l = r.hel(2, 8), t = p * l; return r.sjanse(.5) ? { type: "tall", sp: `${p} venner plukket ${t} liter bær til sammen. De deler likt. Hvor mange liter får hver?`, svar: l, enhet: "liter", fig: FIG["@botte"](), hint: `Del ${t} på ${p}.`, losning: `${t} : ${p} = ${l}. Hver får ${l} liter.` } : { type: "tall", sp: `${p} venner plukket ${l} liter bær hver. Hvor mange liter har de til sammen?`, svar: t, enhet: "liter", fig: FIG["@botte"](), hint: `Regn ut ${p} · ${l}.`, losning: `${p} · ${l} = ${t}. De har ${t} liter til sammen.` }; }
};
ferdighet({
  id: "nf3-hoste", fag: "natur", trinn: 3, kap: "Ute i naturen", navn: "Høste fra naturen", ikon: "🧺", om: "Bær, sopp og fisk på en trygg og klok måte.",
  forklar: () => [
    { t: "Har du plukket blåbær rett fra lyngen? Da har du **høstet**! Mennesker har alltid hentet mat i naturen. **Trykk på bildet** og se.", f: F.bilde("hoste", { utforsk: true }) },
    { t: "Alle har lov til å gå tur og plukke ville bær i skog og fjell i Norge. Det heter **allemannsretten**. Men vi må ta hensyn til dyr, planter og folk.", f: F.bilde("hoste", { lys: ["folk"] }) },
    { t: "Den viktigste regelen: **Spis aldri noe du ikke er helt sikker på.** En voksen må alltid si at det er trygt. Smak aldri på en sopp du har funnet!", f: F.plante("fluesopp", { b: 190 }) },
    { t: "Noen giftige sopper ligner på matsopper. Derfor går vi til **soppkontrollen**. Der kan folk som har lært mye om sopp, se på alt i kurven.", f: F.bilde("hoste", { lys: ["kurv", "kniv"], navn: ["kurv", "kniv"] }) },
    { t: "Vil vi ha bær og fisk neste år også, må vi la noe være igjen. Det kaller vi **bærekraftig** høsting. La noen bær henge, så får fuglene mat.", f: F.plante("blabaer", { b: 190 }) },
    { t: "Tenk på et vann med **50 fisker**. Kommer det **10 nye** hvert år, kan vi ta 10. Da er det fortsatt 50. Tar vi 20, blir det færre og færre.", f: F.tabell([["Vi tar", "Året etter"], ["10 fisker", "50 + 10 − 10 = 50"], ["20 fisker", "50 + 10 − 20 = 40"]]) },
    { t: "Reineiere flytter flokken mellom beiter. Da får reinlaven hvile og vokse igjen. Dette er **samisk kunnskap** som er brukt i mange hundre år, og som brukes i dag.", f: F.dyr("rein", { b: 220 }) },
    { t: "**Husk:** Er du usikker, lar du det stå. Ta bare det du trenger, og la det være nok igjen.", f: F.bilde("hoste", { maks: 340 }) }
  ],
  oppgave: lag({ 1: ["spm", "spm", "trykk", "baer", "sorter", "sant"], 2: ["spm", "spm", "spor", "baer", "sorter", "rekke", "sant"], 3: ["spm", "spm", "sorter", "rekke", "sant", "dele", "bestand"], 4: ["spm", "spm", "bestand", "bestand", "sorter", "sant", "dele"], 5: ["spm", "spm", "bestand", "bestand", "sant"] }, HOX)
});

/* ============================== 12. VANNETS KRETSLØP ============================== */
const VK = [
  ["sol", "det som varmer vannet og driver hele kretsløpet", "Sola gir energien som får vannet til å fordampe."], ["fordamping", "stedet der vann blir til usynlig damp", "Vannet fordamper fra havet når det blir varmt."], ["fortetting", "stedet der dampen blir til små dråper og skyer", "Høyt oppe er det kaldt. Da blir dampen til dråper."],
  ["vind", "det som flytter skyene inn over land", "Vinden blåser skyene inn over land."], ["nedbor", "vannet som faller ned fra skyen", "Regn, snø og hagl kalles nedbør."], ["elv", "vannet som renner i en elv", "Elva fører vannet tilbake til havet."],
  ["synker", "vannet som synker ned i jorda", "Noe av regnet siver ned gjennom jorda."], ["grunnvann", "vannet som ligger nede i bakken", "Grunnvann er vann under jorda. Mange brønner henter vann derfra."], ["hav", "stedet der det er aller mest vann", "Nesten alt vannet på jorda er i havet."]
];
const KRETS = ["Sola varmer opp havet", "Vannet fordamper", "Dampen blir til dråper i skyer", "Det regner og snør", "Vannet renner i elver tilbake til havet"];
const VQ3 = lesQ(`1 # Hva heter regn, snø og hagl med ett ord? # Nedbør # Fordamping|Grunnvann|Flo # Alt vann som faller fra skyene, er nedbør. # Det bører ned fra himmelen. # 🌧️
1 # Hva er skyene laget av? # Små vanndråper og iskrystaller # Røyk og støv fra biler|Bomull som svever|Hvit maling # Dråpene er så små at de svever i lufta. # Hva faller ned fra dem? # ☁️
1 # Hva får vannet i en sølepytt til å bli borte på en varm dag? # Det fordamper # Det gjemmer seg|Det blir til jord|Det koker over # Varmen gjør vannet til usynlig vanndamp i lufta. # Hvor går vannet når det er varmt? # ☀️
1 # Hvor er det aller mest vann på jorda? # I havet # I elvene|I skyene|I springen # Omtrent 97 av 100 liter av jordas vann er salt sjøvann i havet. # Tenk på et bilde av jorda. # 🌍
1 # Hva trenger alle levende ting? # Vann # Saft|Olje|Snø # Mennesker, dyr og planter må ha vann for å leve. # Hva må plantene i vinduet ha? # 💧
2 # Hva driver vannets kretsløp? # Sola # Månen|Havet|Fiskene # Sola varmer vannet, så det fordamper. # Hva gir varme? # ☀️
2 # Hva skjer med vanndampen høyt oppe der det er kaldt? # Den blir til små dråper # Den blir til luft for alltid|Den blir til stjerner|Den blir varmere og tørrere # Da får vi skyer. # Hva ser du på vinduet når det er kaldt ute? # ☁️
2 # Du puster på et kaldt speil. Hvorfor blir det dugg? # Vanndamp i pusten blir til dråper # Speilet begynner å svette|Lufta blir borte fra pusten|Glasset smelter litt # Speilet er kaldt. Da blir den usynlige dampen til vann igjen. # Hva er det i pusten din? # 🪞
2 # Hva heter vannet som ligger nede i jorda? # Grunnvann # Regnvann|Saltvann|Badevann # Det har sunket ned gjennom jord og stein. # Det ligger på grunnen. # @kret
3 # Er vannet du drikker i dag, helt nytt? # Nei, det har gått i kretsløpet i svært lang tid # Ja, det ble laget i springen i går|Ja, det lages nytt vann hver natt|Nei, det er like gammelt som huset # Det samme vannet går rundt og rundt. Kanskje en dinosaur har drukket av det! # Hvor kommer regnet fra?
3 # Hvorfor er regnvannet ferskt når havet er salt? # Saltet blir igjen når vannet fordamper # Skyene spiser opp saltet|Saltet er for lett til å bli med|Regnet vasker saltet bort på veien ned # Bare vannet blir til damp. Saltet blir liggende. # Tenk på skåla med saltvann i vinduet.
3 # Hva skjer med regnet som faller på asfalt? # Det renner bort i sluk og grøfter # Det synker rett ned til grunnvannet|Det blir til is samme dag|Det blir liggende i mange år # Asfalten er tett. På gress og jord kan vannet synke ned. # Kan vann gå gjennom asfalt? # 🌧️
3 # Hva gjør trærne med vannet i kretsløpet? # De suger det opp og gir fra seg damp # De gjemmer det til de er 100 år|De gjør det om til salt|De blåser det ut som regn # Vannet går opp gjennom røttene og ut gjennom bladene. # Hva bruker treet røttene til? # 🌳
4 # Hva skjer nede i dalen når mye snø smelter fort i fjellet? # Elva kan flomme over # Elva blir helt tørr|Elva blir til havet|Elva fryser til is # Da kommer det mye vann på en gang. # Hvor renner smeltevannet? # 🏔️
4 # Hvorfor er det lurt å ha noe gress og trær i byen, og ikke bare asfalt? # Regnet kan synke ned i jorda # Trærne stopper regnet fra å falle|Gresset gjør regnet varmt|Asfalten vil bli borte av seg selv # Da blir det mindre flom når det regner mye. # Hvor kan vannet gå? # 🌳
4 # Hvorfor kan vi ikke bare drikke sjøvann når vi er tørste? # Saltet gjør at kroppen mister vann # Sjøvann er for vått|Sjøvann er alltid for varmt|Sjøvann er bare for fisk å se på # Kroppen må bruke mye vann på å bli kvitt saltet. # Hva er det mye av i sjøvann? # 🌊
4 # Bonden har ei tørr åker, og det har ikke regnet på seks uker. Hva skjer med plantene? # De visner fordi de mangler vann # De vokser fortere av sola|De lager sitt eget regn|De drikker saltvann fra havet # Uten vann kan ikke plantene lage mat og stå oppreist. # Hva trenger alle planter? # 🌾
4 # Hva er best for vannet i elva? # At vi ikke kaster søppel og maling i vasken # At vi heller matolje i sluket|At vi vasker bilen i elva|At vi skyller plast ned i do # Det vi heller ut, blir med vannet videre i kretsløpet. # Hvor går vannet fra vasken?
5 # Du legger plast over ei bøtte med litt varmt vann. Etterpå henger det dråper under plasten. Hva viser forsøket? # Fordamping og så fortetting # Bare at bøtta lekker|At plast lager vann|At vannet har løst seg # Vannet ble til damp, og dampen ble til dråper da den møtte den kalde plasten. Det er et lite kretsløp. # Hvor har dråpene kommet fra?
5 # To like tallerkener har like mye vann. Den ene står i sola, den andre i skyggen. Hva tror du skjer? # Den i sola blir tørr først # Den i skyggen blir tørr først|Ingen av dem blir tørre|Det blir mer vann i begge # Varme gjør at vannet fordamper fortere. # Hva gir sola? # ☀️
5 # Hvor mye vann brukte hver person i Norge hjemme om dagen i 2025? # Omtrent 160 liter # Omtrent 2 liter|Omtrent 10 liter|Omtrent 5000 liter # Tallet er fra Statistisk sentralbyrå. Vi dusjer, vasker klær og skyller ned i do. # Du drikker litt over en liter, men bruker mye mer. # 🚿
5 # Hva hadde skjedd med regnet hvis sola sluttet å varme? # Det hadde nesten ikke fordampet vann, så det ble lite regn # Det hadde regnet mye mer hver dag|Det hadde regnet varmt vann|Det hadde bare regnet om natta # Sola driver kretsløpet. Uten varme stopper det nesten opp. # Hva starter kretsløpet?`);
FIG["🪞"] = () => em("💨");
FIG["@kret"] = () => F.bilde("vannkretslop", { alt: "Vannets kretsløp" });
const VSS = lesS(`1 # Regn og snø er nedbør. # Vind og sol er nedbør.
1 # Alt levende trenger vann. # Bare dyr trenger vann.
2 # Vann som fordamper, blir til usynlig damp. # Vann som fordamper, blir borte for alltid.
2 # Skyer er laget av vann og is. # Skyer er laget av bomull.
3 # Det samme vannet går rundt og rundt. # Det lages helt nytt vann hver dag.
3 # Noe av regnet synker ned og blir til grunnvann. # Alt regnet blir liggende oppå bakken.
4 # Det meste av vannet på jorda er salt. # Det meste av vannet på jorda kan vi drikke.
4 # Det vi heller i vasken, kan havne i naturen. # Det vi heller i vasken, blir helt borte.
5 # Vannet fordamper fortere når det er varmt og blåser. # Vannet fordamper fortest når det er kaldt og stille.
5 # Uten sola hadde kretsløpet nesten stoppet. # Uten sola hadde det regnet mer.`);
const VFORM = lesT(`0 # Snøen på taket # Snø er frosset vann.
0 # Isen på vannet # Isen er vann i fast form.
0 # Istappen # Istappen er frosset vann.
1 # Regndråpen # Regn er flytende vann.
1 # Elva # Vannet i elva renner.
1 # Duggen på gresset # Dugg er små dråper.
2 # Vannet som er forsvunnet fra sølepytten # Det er blitt til usynlig damp i lufta.
2 # Det som kommer ut fra klær som tørker # Vannet blir til usynlig damp.
2 # Vannet i lufta som vi ikke ser # Vanndamp er usynlig.`);
const vbruk = [["Dusjen", 8, "minutt"], ["Vask av hendene", 3, "gang"], ["Oppvaskmaskinen", 12, "gang"], ["Skylle ned i do", 6, "gang"]];
const VX = {
  spm: (n, r) => spm(VQ3, n, r, "Følg vannet rundt i bildet av kretsløpet."), sant: (n, r) => sant(VSS, n, r, "Følg vannet på reisen."),
  trykk: (n, r) => trykkO("vannkretslop", VK, r, { sp: l => `Trykk på ${l}.`, hint: "Følg pilene i tegningen." }),
  spor: (n, r) => sporO("vannkretslop", VK, r, { sp: "Hva heter det som er merket med spørsmålstegn?", hint: "Hva gjør vannet akkurat der?" }),
  rekke: (n, r) => { const s = n < 3 ? 0 : r.hel(0, 4), l = KRETS.map((_, i) => KRETS[(i + s) % 5]).slice(0, n < 3 ? 4 : 5); return { type: "rekke", sp: s ? `Følg vannet rundt. Begynn med «${l[0]}».` : "Følg vannet rundt. Begynn med sola.", svar: l, hint: "Hva må skje før det kan regne?", losning: "Slik går det: " + l.map((x, i) => `${i + 1}. ${x}.`).join(" ") }; },
  neste: (n, r) => { const i = r.hel(0, 4), sv = KRETS[(i + 1) % 5]; return { type: "valg", sp: `${KRETS[i]}. Hva skjer så?`, svar: sv, feil: r.trekk(KRETS.filter(x => x !== sv && x !== KRETS[i]), 3), hint: "Følg pilene i kretsløpet.", losning: `Etter «${KRETS[i].toLowerCase()}» kommer «${sv.toLowerCase()}».` }; },
  form: (n, r) => sort("Hvilken form har vannet?", ["Fast: is og snø", "Flytende", "Usynlig damp"], VFORM, r, n < 4 ? 6 : 8, "Kan du ta på det? Renner det? Eller er det usynlig?"),
  fyll: (n, r) => fyllO([[n, "Sola varmer vannet, og det [fordamper|fryser|synker]. Høyt oppe blir dampen til [skyer|salt|sand].", "Slik begynner vannets kretsløp.", "Hva skjer når vann blir varmt?"], [n, "Regnet renner i [elver|skyer|ledninger] tilbake til [havet|sola|månen].", "Så begynner alt på nytt.", "Hvor ender alle elver til slutt?"], [n, "Noe av regnet [synker|flyr|løper] ned i jorda og blir til [grunnvann|saltvann|badevann].", "Mange brønner bruker grunnvann.", "Hva heter vannet nede i grunnen?"], [n, "Trærne suger opp vann med [røttene|barken|frøene] og gir fra seg damp gjennom [bladene|stammen|konglene].", "Trærne er også med i kretsløpet.", "Hvor henter treet vannet?"], [n, "Når det er under 0 °C høyt oppe, faller nedbøren som [snø|regn|dugg]. Om våren [smelter|fryser|brenner] den.", "Smeltevannet renner ut i bekker og elver.", "Hva er frosset nedbør?"], [n, "Når havvann fordamper, blir [saltet|vannet|sola] igjen. Derfor er regnet [ferskt|salt|søtt].", "Bare vannet blir til damp.", "Husk skåla med saltvann."]], n, r),
  regn: (n, r) => { const t = r.hel(0, 1), m = r.hel(3, 9); if (t) return { type: "tall", sp: `Dusjen bruker omtrent 10 liter vann i minuttet. Hvor mange liter bruker du på ${m} minutter?`, svar: 10 * m, enhet: "liter", fig: em("🚿"), hint: `Regn ut ${m} · 10.`, losning: `${m} · 10 = ${10 * m}. Du bruker omtrent ${10 * m} liter.` }; const a = r.hel(6, 12), b = a - r.hel(2, 4); return { type: "tall", sp: `Dusjen bruker 10 liter i minuttet. Du dusjer i ${b} minutter i stedet for ${a}. Hvor mange liter sparer du?`, svar: (a - b) * 10, enhet: "liter", fig: em("🚿"), hint: "Hvor mange minutter kortere er det?", losning: `${a} − ${b} = ${a - b} minutter. ${a - b} · 10 = ${(a - b) * 10} liter.` }; },
  data: (n, r) => { const M = ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag"], v = M.map(() => r.hel(0, 12)); while (new Set(v).size < 5) v[r.hel(0, 4)] = r.hel(0, 15); const fig = F.soyler(M.map((d, i) => [d.slice(0, 3).toLowerCase(), v[i]]), { over: true, maks: Math.max(...v) + 2 }), q = r.hel(0, 2); if (q === 0) return { type: "tall", sp: "Diagrammet viser regn i millimeter. Hvor mye regnet det til sammen de fem dagene?", fig, svar: v.reduce((a, b) => a + b, 0), enhet: "mm", hint: "Legg sammen tallene over søylene.", losning: `${v.join(" + ")} = ${v.reduce((a, b) => a + b, 0)} mm.` }; const mx = v.indexOf(Math.max(...v)), mn = v.indexOf(Math.min(...v)); return q === 1 ? { type: "tall", sp: `Diagrammet viser regn i millimeter. Hvor mye mer regnet det på ${M[mx].toLowerCase()} enn på ${M[mn].toLowerCase()}?`, fig, svar: v[mx] - v[mn], enhet: "mm", hint: "Trekk det minste tallet fra det største.", losning: `${v[mx]} − ${v[mn]} = ${v[mx] - v[mn]} mm.` } : { type: "valg", sp: "Diagrammet viser regn i millimeter. Når var det mest vann i bekken, tror du?", fig, svar: `Etter ${M[mx].toLowerCase()}`, feil: r.trekk(M.filter((_, i) => i !== mx), 3).map(x => `Etter ${x.toLowerCase()}`), hint: "Hvor kommer vannet i bekken fra?", losning: `Det regnet mest på ${M[mx].toLowerCase()}, ${v[mx]} mm. Vannet renner ned i bekken.` }; }
};
ferdighet({
  id: "nf3-vannet", fag: "natur", trinn: 3, kap: "Ute i naturen", navn: "Vannet på reise", ikon: "💧", om: "Fra havet til skyen, til elva og tilbake.",
  forklar: () => [
    { t: "Hvor blir det av sølepytten når sola skinner? Og hvor kommer regnet fra? Det er **det samme vannet** som reiser rundt og rundt!", f: kort([["☀️", "sol"], "→", ["☁️", "sky"], "→", ["🌧️", "regn"]]) },
    { t: "Reisen heter **vannets kretsløp**. **Trykk på delene** og følg vannet.", f: F.bilde("vannkretslop", { utforsk: true }) },
    { t: "**Sola** varmer havet. Da blir noe av vannet til usynlig damp. Det heter **fordamping**. Saltet blir igjen i havet, så regnet er ferskt.", f: F.bilde("vannkretslop", { lys: ["sol", "fordamping", "hav"], navn: ["sol", "fordamping", "hav"] }) },
    { t: "Høyt oppe er det kaldt. Dampen blir til små dråper, og vi får **skyer**. Det samme skjer når du puster på et kaldt speil.", f: F.bilde("vannkretslop", { lys: ["fortetting", "vind"], navn: ["fortetting", "vind"] }) },
    { t: "Dråpene slår seg sammen og blir tunge. Da faller de ned som regn, snø eller hagl. Det heter **nedbør**.", f: F.bilde("vannkretslop", { lys: ["nedbor"], navn: ["nedbor"] }) },
    { t: "Noe av vannet renner i **elver** til havet. Noe synker ned i jorda og blir til **grunnvann**. Og noe suges opp av trærne.", f: F.bilde("vannkretslop", { lys: ["elv", "synker", "grunnvann", "planter"], navn: ["elv", "synker", "grunnvann"] }) },
    { t: "Vannet blir ikke brukt opp. Men det kan bli **skittent**. Derfor skal vi ikke helle maling eller olje i vasken. Uten rent vann kan verken vi, dyra eller plantene leve.", f: kort([["🚰", "drikke"], ["🌱", "vokse"], ["🐟", "leve i"]]) },
    { t: "**Husk:** Sola driver kretsløpet. Fordampe, bli til sky, falle ned, renne tilbake. Og så på nytt!", f: F.bilde("vannkretslop", { maks: 340 }) }
  ],
  oppgave: lag({ 1: ["spm", "spm", "trykk", "trykk", "rekke", "form", "sant"], 2: ["spm", "trykk", "spor", "rekke", "form", "fyll", "neste", "sant"], 3: ["spm", "spm", "spor", "rekke", "neste", "fyll", "regn", "sant"], 4: ["spm", "spm", "regn", "data", "form", "rekke", "sant"], 5: ["spm", "spm", "data", "data", "regn", "sant"] }, VX)
});
}
