/* Stjernereisen: naturfag, 3. trinn, del 1: forskning, maskiner, blandinger, fart, temperatur og energi. Formatet står i OPPSKRIFT.md, og planen i plan/natur-3.js. */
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
const ogS = l => l.some(x => /[.!?]$/.test(x)) ? l.join(" ") : og(l.map((x, i) => i && !NAVN.includes(x.split(" ")[0]) && !/^\S*(saurus|ceratops|raptor)/.test(x) ? x[0].toLowerCase() + x.slice(1) : x)) + ".";
const sort = (sp, kurver, T0, r, antall, hint) => { const br = r.bland(kurver.map((_, i) => i)), l = r.bland([...kurver.flatMap((_, i) => r.trekk(T0.filter(t => t[1] === i), 1))]), ut = [...l]; for (const t of r.bland(T0)) if (ut.length < antall && !ut.includes(t)) ut.push(t); return { type: "sorter", sp, kurver: br.map(i => kurver[i]), ting: r.bland(ut).map(t => [t[0], br.indexOf(t[1])]), hint, losning: kurver.map((k, i) => `**${k}:** ${ogS(ut.filter(t => t[1] === i).map(t => t[0]))}`).join("\n") + (ut.some(t => t[2]) ? "\n" + ut.filter(t => t[2]).slice(0, 2).map(t => /^(Den|Det|De|Da|Disse|Slik|Her|Så|Du) /.test(t[2]) ? `${t[0].replace(/[.!?]$/, "")}: ${t[2]}` : t[2]).join(" ") : "") }; };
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
const dyrbilde = (k, b = 200) => F.dyr(k, { b, alt: "Et dyr" });
const strk = (d, f, b = 1.6, o = 1) => `<path d="${d}" fill="none" stroke="${f}" stroke-width="${b}" stroke-linecap="round" stroke-linejoin="round"${o < 1 ? ` opacity="${o}"` : ""}/>`;
/* ---------- Egne modeller ---------- */
const skyM = (x, y, s = 1, f = "#fff") => `<path transform="translate(${x} ${y}) scale(${s})" d="M-26 10Q-36 8-33-1Q-30-9-20-7Q-16-20-2-18Q12-18 15-7Q28-9 30 1Q31 10 22 10Z" fill="${f}" opacity=".95"/>`;
const bilM = (h, x, y, v, f = "#e2574c") => `<g transform="translate(${rd(x)} ${rd(y)}) rotate(${rd(v)})"><path d="M-22-6Q-22-15-13-15L-8-23Q-6-26-2-26H7Q11-26 13-23L18-15Q24-14 24-6Z" fill="${h.lin([lysere(f, .25), f, mork(f, .25)])}" stroke="${mork(f, .55)}" stroke-width="1.8" stroke-linejoin="round"/><path d="M-6-16L-3-22H3V-16ZM6-16V-22L10-21L13-16Z" fill="#d6effb" stroke="${mork(f, .55)}" stroke-width="1"/>${[-12, 13].map(q => `<circle cx="${q}" cy="-6" r="6" fill="#33304a" stroke="#1d1a2f" stroke-width="1.4"/><circle cx="${q}" cy="-6" r="2.4" fill="#d9dbe6"/>`).join("")}</g>`;
const BOKF = ["#3f79c4", "#e0a72e", "#4c9a57", "#c2553f", "#7e5bb0", "#2f9aa0"];
// Lekebil på rampe: 40 cm for hver bok på gulv, 15 cm på teppe
sim("nf3-rampe", {
  navn: "En lekebil triller ned en rampe", b: 380, h: 214, bunn: "himmel",
  styr: { boker: ["Bøker under rampa", 1, 6, 1, ""], underlag: ["Underlag", { gulv: "glatt gulv", teppe: "teppe" }] }, start: { boker: 3, underlag: "gulv" },
  tid: o => 1.1 + SIM["nf3-rampe"].verdi(o).cm / 140,
  verdi: o => ({ cm: o.boker * (o.underlag === "gulv" ? 40 : 15) }),
  les: (o, t) => [["Så langt trillet bilen", t >= 1.1 + SIM["nf3-rampe"].verdi(o).cm / 140 - .02 ? tall(SIM["nf3-rampe"].verdi(o).cm) + " cm" : "Trykk på Spill av"]],
  tegn: (h, o, t) => {
    const g = o.underlag === "gulv", Y = 166, bh = 11, H = o.boker * bh, x0 = 18, x1 = 112, cm = SIM["nf3-rampe"].verdi(o).cm, px = .96, T1 = 1.1, T2 = cm / 140, vink = Math.atan2(H, x1 - 44) * 180 / Math.PI, p = Math.min(1, t / T1), q = t <= T1 ? 0 : Math.min(1, (t - T1) / T2), a = p * p;
    let x, y, v; if (q <= 0) { x = 44 + (x1 - 44) * a; y = Y - H * (1 - a); v = vink * (p < 1 ? 1 : 0); } else { x = x1 + cm * px * (2 * q - q * q); y = Y; v = 0; }
    let ut = `<rect x="0" y="${Y}" width="380" height="48" fill="${g ? h.lin(["#e3b577", "#c99657"]) : h.lin(["#b86a78", "#9a4d5d"])}"/>` + (g ? [0, 1, 2, 3, 4, 5].map(i => strk(`M${i * 72 + 20} ${Y}v14`, "#a97838", 1.4)).join("") + strk(`M0 ${Y + 14}H380`, "#a97838", 1.4) : Array.from({ length: 62 }, (_, i) => strk(`M${3 + i * 6.2} ${Y + 1}l${i % 2 ? 2 : -2} -5`, i % 3 ? "#c98290" : "#8c4353", 2)).join(""));
    for (let i = 0; i < o.boker; i++) ut += `<rect x="${x0 - (i % 2 ? 3 : 0)}" y="${Y - (i + 1) * bh}" width="${30 + (i % 3) * 3}" height="${bh}" rx="2" fill="${BOKF[i]}" stroke="${mork(BOKF[i], .5)}" stroke-width="1.4"/><path d="M${x0 + 3} ${Y - (i + 1) * bh + 3.4}h14" stroke="#fff" stroke-width="1.6" opacity=".7"/>`;
    ut += `<path d="M34 ${Y - H - 1}L${x1} ${Y - 2}V${Y}L34 ${Y - H + 4}Z" fill="#c98f4a" stroke="#6b4218" stroke-width="1.8" stroke-linejoin="round"/>`;
    ut += `<path d="M${x1} ${Y + 20}H${rd(x1 + 252 * px)}" stroke="#2a2145" stroke-width="2"/>`; for (let i = 0; i <= 25; i++) { const X = rd(x1 + i * 10 * px); ut += `<path d="M${X} ${Y + 20}v${i % 5 ? 4 : 8}" stroke="${g ? "#2a2145" : "#fff"}" stroke-width="1.6"/>`; if (i % 5 === 0) ut += `<text x="${X}" y="${Y + 42}" font-size="13" font-weight="800" text-anchor="middle" fill="${g ? "#2a2145" : "#fff"}">${i * 10}</text>`; }
    if (!g) ut = ut.replace(`stroke="#2a2145" stroke-width="2"`, `stroke="#fff" stroke-width="2"`);
    if (q >= 1) ut += `<path d="M${rd(x)} ${Y - 34}v-26l22 7l-22 7" fill="#ffd23f" stroke="#2a2145" stroke-width="2" stroke-linejoin="round"/>`;
    return skyM(300, 40, .9) + skyM(180, 26, .6) + ut + bilM(h, x, y - (q > 0 ? 0 : 2), v);
  }
});
// Gradestokk ute: snømann under 0, vannpytt over 0
sim("nf3-termometer", {
  navn: "Termometeret ute", b: 380, h: 270, bunn: "himmel",
  styr: { t: ["Temperatur", -20, 40, 1, "°C"] }, start: { t: 5 }, verdi: o => ({ t: o.t }), les: o => [["Temperatur", `${tall(o.t)} grader`], ["Det betyr", o.t < 0 ? `${tall(-o.t)} under null: kuldegrader` : o.t ? `${tall(o.t)} over null: varmegrader` : "akkurat null: her smelter is"]],
  tegn: (h, o) => {
    const t = o.t, Y = c => 214 - (c + 20) * 3.1, kald = t <= 0, k = Math.max(0, Math.min(1, (t + 20) / 60)), himmel = kald ? "#b9cfe8" : bland2("#c4e3f5", "#8fd3fa", Math.min(1, t / 25)), s = t <= 0 ? 1 : Math.max(0, 1 - t / 12);
    let ut = `<rect width="380" height="270" fill="${h.lin([himmel, "#fbfdff"])}"/><circle cx="332" cy="46" r="${rd(17 + k * 12)}" fill="#ffd23f" stroke="#eba51c" stroke-width="2.4" opacity="${rd(.45 + k * .55)}"/>` + (t < 14 ? skyM(214, 42, .95) : "") + `<path d="M118 206Q190 176 262 198T380 188V270H118Z" fill="${h.lin(kald ? ["#ffffff", "#dbe7f5"] : t < 8 ? ["#c9cf8d", "#a6ab63"] : ["#a4d67c", "#74b054"])}"/>`;
    ut += `<g transform="translate(320 214)"><path d="M-6 6Q-4-30-3-60H4Q4-30 8 6Z" fill="#7d5632" stroke="#4b3118" stroke-width="1.6"/>` + (t > 7 ? `<circle cx="0" cy="-76" r="32" fill="${h.rad(["#8fd06a", "#4f9a45"])}" stroke="#2f6a30" stroke-width="2"/>` : [[-26, -92], [-12, -106], [10, -108], [26, -94]].map(([x, y]) => strk(`M0-54Q${x / 3} ${(y - 54) / 2} ${x} ${y}`, "#5e3f22", 3)).join("") + (kald ? strk("M-26-95l12-6M10-111l8 8", "#fff", 4) : "")) + `</g>`;
    if (t < 1) ut += [[150, 80], [190, 110], [236, 84], [262, 130], [176, 150], [286, 92], [140, 128]].map(([x, y]) => `<path d="M${x - 5} ${y}h10M${x} ${y - 5}v10M${x - 3.6} ${y - 3.6}l7.2 7.2M${x + 3.6} ${y - 3.6}l-7.2 7.2" stroke="#7fa3cf" stroke-width="1.7" stroke-linecap="round"/>`).join("");
    if (t > 0) ut += `<ellipse cx="210" cy="238" rx="${rd(18 + Math.min(1, t / 12) * 38 * (t > 25 ? Math.max(.25, 1 - (t - 25) / 20) : 1))}" ry="${rd(5 + Math.min(1, t / 12) * 7 * (t > 25 ? Math.max(.4, 1 - (t - 25) / 20) : 1))}" fill="${h.lin(["#bfe6f9", "#6fb8e2"])}" stroke="#4592c2" stroke-width="1.6"/>`;
    if (s > .12) ut += `<g transform="translate(210 240) scale(${rd(.55 + s * .45)} ${rd(s)})"><circle cx="0" cy="-24" r="26" fill="${h.rad(["#ffffff", "#dfe9f6"])}" stroke="#8ea6c6" stroke-width="2"/><circle cx="0" cy="-64" r="19" fill="${h.rad(["#ffffff", "#dfe9f6"])}" stroke="#8ea6c6" stroke-width="2"/><path d="M0-63l20 4l-20 4z" fill="#f08a2c" stroke="#a65412" stroke-width="1.4"/><circle cx="-7" cy="-69" r="2.6" fill="#1d1a2f"/><circle cx="6" cy="-69" r="2.6" fill="#1d1a2f"/><circle cx="0" cy="-32" r="2.6" fill="#1d1a2f"/><circle cx="0" cy="-20" r="2.6" fill="#1d1a2f"/><path d="M-20-78H20L16-83H12V-98H-12V-83H-16Z" fill="#3b3355" stroke="#1d1a2f" stroke-width="1.6"/></g>`;
    else ut += `<path d="M200 232h20l-3-5h-3v-12h-14v12h-3z" fill="#3b3355" stroke="#1d1a2f" stroke-width="1.4"/>`;
    ut += `<rect x="16" y="10" width="92" height="250" rx="16" fill="#fffdf6" stroke="#3b3355" stroke-width="2.4"/><rect x="42" y="20" width="16" height="204" rx="8" fill="#eef1f8" stroke="#6d6a86" stroke-width="1.8"/><circle cx="50" cy="232" r="14" fill="${h.rad(["#ff8d7d", "#d8362b"])}" stroke="#8e1f17" stroke-width="1.8"/><rect x="45.5" y="${rd(Y(t))}" width="9" height="${rd(228 - Y(t))}" fill="#dc3b30"/>`;
    for (let c = -20; c <= 40; c += 2) ut += `<path d="M58 ${rd(Y(c))}h${c % 10 ? 6 : 12}" stroke="${c === 0 ? "#2f6fd0" : "#3b3355"}" stroke-width="${c % 10 ? 1.2 : 2.2}"/>` + (c % 10 ? "" : `<text x="74" y="${rd(Y(c) + 5)}" font-size="14.5" font-weight="800" fill="${c < 0 ? "#2f6fd0" : c ? "#c23a2c" : "#2a2145"}">${c < 0 ? "−" + -c : c}</text>`);
    return ut;
  }
});
// Dumphuske med like klosser: i balanse når antall ganger plass er likt på begge sider
const VIP = o => [o.a * o.pa, o.b * o.pb];
sim("nf3-vippe", {
  navn: "Dumphuska", b: 380, h: 226, bunn: "gress",
  styr: { a: ["Klosser til venstre", 1, 6, 1, ""], pa: ["Plass til venstre", 1, 6, 1, ""], b: ["Klosser til høyre", 1, 6, 1, ""], pb: ["Plass til høyre", 1, 6, 1, ""] }, start: { a: 2, pa: 3, b: 3, pb: 4 },
  verdi: o => { const [v, h] = VIP(o); return { vekt: Math.sign(h - v), a: o.a, b: o.b, pa: o.pa, pb: o.pb }; },
  les: o => { const [v, h] = VIP(o); return [["Dumphuska", v === h ? "står i balanse" : v > h ? "tipper mot venstre" : "tipper mot høyre"]]; },
  tegn: (h, o) => {
    const [v, w] = VIP(o), q = v === w ? 0 : Math.sign(w - v) * Math.min(11, 4 + Math.abs(w - v) * .6), X = 190, Y = 140, e = 26, kl = (x, n, f) => Array.from({ length: n }, (_, i) => `<rect x="${x - 11}" y="${-7 - (i + 1) * 15}" width="22" height="15" rx="2.5" fill="${h.lin([lysere(f, .25), f])}" stroke="${mork(f, .5)}" stroke-width="1.6"/>`).join("");
    let br = `<rect x="-170" y="-6" width="340" height="12" rx="5" fill="${h.lin(["#e0b277", "#b98044"])}" stroke="#6b4218" stroke-width="1.8"/>`; for (let i = 1; i <= 6; i++) for (const s of [-1, 1]) br += `<circle cx="${s * i * e}" cy="17" r="9.5" fill="#fffdf6" stroke="#3b3355" stroke-width="1.4"/><text x="${s * i * e}" y="22" font-size="14" font-weight="800" text-anchor="middle" fill="${s < 0 ? "#2560b5" : "#c0392b"}">${i}</text>`;
    return `<path d="M0 196Q100 184 200 194T380 190V226H0Z" fill="#8ec46c"/><path d="M${X} ${Y + 4}L${X + 30} 200H${X - 30}Z" fill="${h.lin(["#ffcf6b", "#d98f22"])}" stroke="#7d4c0c" stroke-width="2" stroke-linejoin="round"/><g transform="translate(${X} ${Y}) rotate(${rd(q)})">${br}${kl(-o.pa * e, o.a, "#3f86d8")}${kl(o.pb * e, o.b, "#e2574c")}</g><circle cx="${X}" cy="${Y}" r="6" fill="#d9dbe6" stroke="#4b4a5e" stroke-width="1.8"/>` + (v === w ? `<rect x="136" y="6" width="108" height="27" rx="13" fill="#fff" stroke="#127a43" stroke-width="2"/><text x="190" y="25" font-size="16" font-weight="800" text-anchor="middle" fill="#127a43">I balanse!</text>` : "");
  }
});
// Rør et stoff ut i et glass vann
const GLASS = { salt: ["Salt", "loser"], sukker: ["Sukker", "loser"], sand: ["Sand", "synker"], olje: ["Matolje", "flyter"], grus: ["Småstein", "synker"] };
sim("nf3-glass", {
  navn: "Et glass vann", b: 380, h: 250, bunn: "lab",
  styr: { stoff: ["Ha oppi", { salt: "salt", sukker: "sukker", sand: "sand", olje: "matolje", grus: "småstein" }], vann: ["Vannet er", { kaldt: "kaldt", varmt: "lunkent" }], ror: ["Rør rundt", 0, 10, 1, "ganger"] }, start: { stoff: "sukker", vann: "kaldt", ror: 0 },
  verdi: o => { const l = GLASS[o.stoff][1] === "loser", n = o.vann === "varmt" ? 4 : 8; return { igjen: l ? Math.round(100 * Math.max(0, 1 - o.ror / n)) : 100, loser: l ? 1 : 0, ror: o.ror, varmt: o.vann === "varmt" ? 1 : 0, bunn: GLASS[o.stoff][1] === "synker" ? 1 : 0, topp: o.stoff === "olje" ? 1 : 0 }; },
  les: o => { const x = SIM["nf3-glass"].verdi(o), n = GLASS[o.stoff][0]; return [["Hva ser vi?", x.loser ? x.igjen === 0 ? `${n}et har løst seg` : x.igjen === 100 ? `${n}et ligger på bunnen` : `Litt av ${o.stoff}et er igjen` : x.topp ? "Olja ligger øverst" : o.stoff === "sand" ? "Sanden ligger på bunnen" : "Steinene ligger på bunnen"]]; },
  tegn: (h, o) => {
    const x = SIM["nf3-glass"].verdi(o), r = h.r, L = 118, R = 262, T = 62, B = 222, varm = o.vann === "varmt", k = x.igjen / 100; let i = "";
    i += `<rect x="${L}" y="${T}" width="${R - L}" height="${B - T}" fill="${h.lin(varm ? ["#d4edf8", "#a9d8ee"] : ["#c9e6fb", "#93c6ec"])}"/><ellipse cx="190" cy="${T}" rx="${(R - L) / 2}" ry="8" fill="#e6f6ff" stroke="#7fb4d8" stroke-width="1.4"/>`;
    if (x.loser) { const n = Math.round(70 * k); for (let j = 0; j < 70; j++) { const a = r.hel(-54, 54), hh = 16 * (1 - Math.abs(a) / 60), px = 190 + a, py = B - 5 - r.hel(0, Math.max(1, Math.round(hh * (.3 + .7 * k)))); if (j < n) i += `<rect x="${px - 2}" y="${py - 2}" width="4.4" height="4.4" rx=".8" transform="rotate(${j * 37 % 90} ${px} ${py})" fill="#fff" stroke="#8b93b5" stroke-width=".9"/>`; } }
    if (o.stoff === "sand") i += `<path d="M${L} ${B}V${B - 12}Q160 ${B - 26} 190 ${B - 24}T${R} ${B - 13}V${B}Z" fill="${h.lin(["#e3c07a", "#c1954a"])}" stroke="#8d6a2c" stroke-width="1.4"/>` + Array.from({ length: 26 }, () => `<circle cx="${r.hel(L + 6, R - 6)}" cy="${r.hel(B - 11, B - 3)}" r="1.3" fill="#8d6a2c"/>`).join("") + (o.ror ? Array.from({ length: o.ror * 2 }, () => `<circle cx="${r.hel(L + 8, R - 8)}" cy="${r.hel(B - 60, B - 28)}" r="1.4" fill="#b48a42"/>`).join("") : "");
    if (o.stoff === "grus") i += [[136, 9], [156, 11], [178, 8], [199, 11], [221, 9], [242, 10], [166, 8, 1], [210, 9, 1]].map(([a, s, o2]) => `<ellipse cx="${a}" cy="${B - s - (o2 ? 15 : 0)}" rx="${s + 2}" ry="${s}" fill="${h.rad(["#c9ccd8", "#868ba0"])}" stroke="#4b4f63" stroke-width="1.6"/>`).join("");
    if (o.stoff === "olje") i += `<path d="M${L} ${T}H${R}V${T + 26}Q226 ${T + 32} 190 ${T + 26}T${L} ${T + 27}Z" fill="${h.lin(["#ffe27a", "#f0bb35"])}" stroke="#b98412" stroke-width="1.6"/><ellipse cx="190" cy="${T}" rx="${(R - L) / 2}" ry="8" fill="#fff0ad" stroke="#b98412" stroke-width="1.4"/>` + Array.from({ length: Math.min(12, o.ror * 2) }, () => `<circle cx="${r.hel(L + 12, R - 12)}" cy="${r.hel(T + 38, T + 86)}" r="${r.hel(3, 6)}" fill="#f7cb4c" stroke="#b98412" stroke-width="1.2"/>`).join("");
    const v = o.ror * 36; return `<path d="M0 226H380V250H0Z" fill="#d9c4a2"/><path d="M0 226H380" stroke="#a78a5e" stroke-width="2"/>` + h.klipp(`<path d="M${L} 40H${R}V${B - 8}Q${R} ${B} ${R - 8} ${B}H${L + 8}Q${L} ${B} ${L} ${B - 8}Z"/>`, i) + `<g transform="translate(${rd(190 + 26 * Math.cos(v * Math.PI / 180))} 0)"><path d="M14-4L-2 ${B - 34}" stroke="#7d8199" stroke-width="5" stroke-linecap="round"/><path d="M14-4L-2 ${B - 34}" stroke="#d6d9e6" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="-3" cy="${B - 30}" rx="8" ry="12" fill="#c3c7d8" stroke="#6d7088" stroke-width="1.8" opacity=".9"/></g><path d="M${L - 3} 34V${B - 8}Q${L - 3} ${B + 3} ${L + 8} ${B + 3}H${R - 8}Q${R + 3} ${B + 3} ${R + 3} ${B - 8}V34" fill="none" stroke="#7c93ad" stroke-width="3.4" stroke-linecap="round"/><path d="M${L + 9} 80V178" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".65"/>` + `<rect x="16" y="112" width="84" height="28" rx="14" fill="${varm ? "#ffe0b8" : "#d5e9ff"}" stroke="${varm ? "#b86a1c" : "#3b75b8"}" stroke-width="1.8"/><text x="58" y="131" font-size="15" font-weight="800" text-anchor="middle" fill="${varm ? "#7d430c" : "#1f4f86"}">${varm ? "lunkent" : "kaldt"}</text>` + (o.ror ? `<path d="M326 120a26 12 0 1 0 6 8" fill="none" stroke="#6b4fd0" stroke-width="3.4" stroke-linecap="round"/><path d="M321 110l8 11l-14 2z" fill="#6b4fd0"/><text x="318" y="162" font-size="16" font-weight="800" text-anchor="middle" fill="var(--ink)">${o.ror} ganger</text>` : "");
  }
});

/* ============================== 1. HYPOTESER ============================== */
const rampeBilde = (o, slutt = true) => simTegn("nf3-rampe", { boker: 3, underlag: "gulv", ...o }, slutt ? 9 : 0);
const boker = n => n === 1 ? "1 bok" : `${n} bøker`;
// Undersøkelser: spørsmål # det vi endrer # det vi måler # det som må være likt (flere) # hypotese # hvorfor
const FORSOK = R(`Triller bilen lenger fra en høyere rampe? # hvor høy rampa er # hvor langt bilen triller # hvilken bil vi bruker|hva slags gulv bilen triller på # Jo høyere rampa er, jo lenger triller bilen # 🚗
Vokser karse best i lys eller i mørke? # om karsen står lyst eller mørkt # hvor grønn og frisk karsen blir # hvor mye vann karsen får|hvor varmt det er i rommet # Karsen i lyset blir grønnest, fordi planter bruker lys # 🌱
Smelter isen fortest i sola eller i skyggen? # om isen ligger i sol eller skygge # hvor mange minutter isen bruker på å smelte # hvor store isbitene er|hva slags tallerken isen ligger på # Isen i sola smelter først, fordi sola varmer den # 🧊
Løser sukker seg fortest i kaldt eller lunkent vann? # hvor varmt vannet er # hvor mange ganger vi må røre # hvor mye sukker vi har i|hvor mye vann det er i glasset # Sukkeret blir fortest borte i det lunkne vannet # 🥄
Hvilken ball spretter høyest? # hvilken ball vi slipper # hvor høyt ballen spretter # hvor høyt vi slipper ballen fra|hvilket gulv ballen spretter på # Sprettballen spretter høyere enn tennisballen # 🎾
Hvilket papir suger opp mest vann? # hvilken type papir vi bruker # hvor mye vann som er igjen i skåla # hvor stort papirarket er|hvor lenge papiret ligger i vannet # Tørkepapir suger opp mer vann enn skrivepapir # 🧻
Hvilket papirfly flyr lengst? # hvordan flyet er brettet # hvor langt flyet flyr # hvor hardt vi kaster|hvilket papir vi bruker # Det smale flyet flyr lenger enn det brede # ✈️
Tåler den lange brua mindre vekt enn den korte? # hvor lang papirbrua er # hvor mange mynter brua tåler # hva slags papir brua er laget av|hvor brei brua er # Den korte brua tåler flest mynter # 🌉
Spirer bønner fortere i et varmt rom? # hvor varmt det er rundt bønnene # hvor mange dager det går før de spirer # hvor mye vann bønnene får|hva slags bønner vi bruker # Bønnene i det varme rommet spirer først # 🌱
Kommer fuglene mest til frø eller til brødsmuler? # hva slags mat vi legger ut # hvor mange fugler som kommer # hvor maten ligger|hvor lenge vi teller # Det kommer flest fugler til frøene # 🐦`).map(([sp, endre, maale, likt, hyp, e]) => ({ sp, endre, maale, likt: D(likt), hyp, e }));
const HQ = lesQ(`1 # Hva er en hypotese? # Noe du tror er svaret, og som du kan prøve ut # Noe alle vet er helt sikkert, og som du ikke trenger å prøve|En maskin som måler ting for forskere|En liste over alt du trenger til et forsøk # En hypotese er et forslag til svar. Etterpå prøver du om den stemmer. # Hypotesen kommer før forsøket. # 🤔
1 # Hva gjør en forsker først? # Lurer på noe og stiller et spørsmål # Skriver ned svaret før hun har spurt|Rydder bort alt utstyret og går hjem|Forteller alle hva som skjedde i forsøket # Alt starter med at noen lurer på noe. # Hva må du ha før du kan lete etter et svar? # 🔍
1 # Hvilken setning er et spørsmål vi kan undersøke? # Hvor langt triller bilen på teppe? # Bilen er rød og fin å se på.|Teppet ligger på gulvet i stua.|Nå har bilen trillet ferdig. # Et spørsmål slutter med spørsmålstegn, og dette kan vi finne ut ved å måle. # Se etter spørsmålstegnet. # 🚗
1 # Hva bruker du til å måle hvor langt lekebilen triller? # Et målebånd # En klokke|Et termometer|En badevekt # Målebåndet måler lengde i centimeter og meter. # Hva slags redskap viser centimeter? # 📏
1 # Hvilket ord passer best i en hypotese? # Jeg tror # Jeg håper|Jeg glemte|Jeg fikk # «Jeg tror at isen smelter fordi det er varmt» er en hypotese. # Du vet ikke svaret ennå. # 🤔
1 # Når skal du skrive ned hypotesen din? # Før forsøket # Etter at du har sett svaret|Bare hvis du får rett|Når du har ryddet bort alt # Hypotesen er det du tror før du prøver. # Tenk på hva du ikke vet ennå. # 📝
2 # Du får et annet resultat enn du trodde. Hva gjør du? # Skriver ned det som faktisk skjedde # Forandrer tallene så de passer med hypotesen|Sier at forsøket aldri har skjedd|Later som om du trodde det hele tida # Det er helt greit at hypotesen ikke stemmer. Da har du lært noe nytt. # Hva er ærlig?
2 # Hvorfor bør en hypotese ha et «fordi»? # Da ser vi hvorfor du tror det # Da blir hypotesen alltid riktig|Da slipper du å gjøre forsøket|Da blir setningen lengre og finere # Ordet «fordi» viser hvordan du har tenkt. # Hva forteller ordet «fordi»?
2 # Hva betyr det at et forsøk er rettferdig? # At bare én ting er ulik # At alle i gruppa får holde målebåndet like lenge|At den som har bursdag, får bestemme svaret|At alt er ulikt hver gang vi prøver # Er bare én ting ulik, vet vi hva som gjorde forskjellen. # Tenk på to biler på hver sin rampe.
2 # Hva er et resultat? # Det du ser eller måler i forsøket # Det du tror før du begynner på forsøket|Det du ønsker at skal skje til slutt|Det utstyret du trenger på bordet # Resultatet er det som virkelig skjedde. # Resultatet kommer etter at du har prøvd.
2 # Hvilken setning er en hypotese? # Jeg tror planten i vinduet vokser mest # Hvilken plante vokser mest i vinduet?|Planten i vinduet vokste 6 cm på to uker|Vi trenger to planter, vann og en linjal # Hypotesen sier hva du tror kommer til å skje. # Let etter noe som ikke er prøvd ennå. # 🌱
2 # Hvilken setning er et resultat? # Bilen trillet 85 cm # Jeg tror bilen triller langt|Hvor langt triller bilen?|Finn fram bilen og rampa # Et resultat er noe du har målt eller sett. # Hvilken setning forteller noe som har skjedd? # 🚗
3 # Hvorfor måler vi flere ganger? # Fordi én måling kan bli feil # Fordi det første tallet aldri er riktig|Fordi vi da får det svaret vi ønsker oss|Fordi forsøket skal vare hele skoledagen # Bilen kan ha truffet en stein, eller vi leste feil. Med flere målinger blir vi sikrere. # Hva kan gå galt den ene gangen?
3 # Emil slipper en stor ball fra bordet og en liten ball fra taket. Hvorfor er ikke forsøket rettferdig? # To ting er ulike: ballen og høyden # Baller kan ikke brukes i forsøk|Han måtte brukt tre baller i stedet for to|Han glemte å gjette hvem som ville vinne # Nå vet vi ikke om det var ballen eller høyden som gjorde forskjellen. # Tell hvor mange ting som er ulike. # 🏀
3 # Hvilket spørsmål kan du IKKE finne svar på med et forsøk? # Hvilken farge er finest? # Hvilken isbit smelter først?|Hvilken bil triller lengst?|Hvilket papir suger mest vann? # Hva som er finest, er noe folk mener. Det kan ikke måles med utstyr. # Hva kan ikke måles?
3 # Aisha tror at karse trenger lys. Hun setter en skål i vinduet. Hva mangler? # En skål som står i mørket # En skål til i det samme vinduet|En skål uten frø og uten jord|En skål med en annen plante i # Hun må ha noe å sammenligne med. Da ser hun hva lyset gjør. # Hva skal karsen i lyset sammenlignes med? # 🌱
3 # Hvorfor sa forskeren «hypotesen min stemte ikke» og smilte? # Hun hadde lært noe nytt # Hun hadde gjort alt feil og måtte slutte|Hun likte ikke å finne svar på ting|Hun hadde glemt hva hun lurte på # Et nei er også et svar. Slik lærer forskere hele tida. # Hva vet hun nå som hun ikke visste før?
3 # Hva bør du gjøre før du spør en annen gruppe om de fikk det samme? # Skrive ned hvordan du gjorde det # Kaste tallene dine så de ikke ser dem|Bytte ut tallene med noen finere tall|Bestemme at bare din gruppe har rett # Når andre vet hvordan du gjorde det, kan de prøve det samme. # Hvordan kan de gjøre akkurat det samme som deg?
4 # Bilen trillet 80, 82, 81 og 30 cm. Hva er lurt å tro om tallet 30? # Noe gikk nok galt den gangen # Det er det eneste riktige tallet|Rampa ble plutselig mye høyere|De tre andre tallene er feil # Tre målinger er nesten like. Én er helt annerledes. Da bør du prøve en gang til. # Hvilket tall skiller seg ut? # 🚗
4 # Leah tror at tunge biler triller lengst. Hva må hun endre i forsøket? # Bare hvor tung bilen er # Både bilen, rampa og gulvet|Bare hvor høy rampa er|Bare hvem som slipper bilen # Hun endrer vekta, og lar alt annet være likt. # Hva handler hypotesen om? # 🚗
4 # Plantene fikk like mye vann og jord. Den i skapet ble gul og svak. Hva viser forsøket? # At planter trenger lys # At planter trenger mye vann|At skap er for kalde for jord|At gule planter er de sunneste # Bare lyset var ulikt, så det må være lyset som gjorde forskjellen. # Hva var den ene tingen som var ulik? # 🌱
4 # To grupper gjorde det samme forsøket og fikk ulike svar. Hva bør de gjøre? # Prøve en gang til og se etter forskjeller # Velge det svaret som er det største tallet|La den eldste i klassen bestemme svaret|Slutte, for da finnes det ikke noe svar # Kanskje gjorde de noe ulikt. Det finner de ut ved å prøve sammen. # Hvordan kan de finne ut hva som var ulikt?
4 # Ali vil vite om salt vann fryser like fort som vanlig vann. Hva må være likt? # Mengden vann i de to glassene # Mengden salt i de to glassene|Fargen på luene til dem som ser på|Navnet på de to glassene # Bare saltet skal være ulikt. Da må det være like mye vann. # Hva er det han vil finne ut noe om? # 🧊
5 # Hypotese: «Fugler liker røde kopper best.» Sju fugler kom til den røde koppen med frø, og to kom til den blå koppen uten frø. Hva er galt? # Det var frø i bare den ene koppen # Det kom altfor mange fugler til koppene|En hypotese kan ikke handle om fugler|Fuglene burde fått velge fargene selv # Fuglene kom kanskje for maten, ikke for fargen. Begge koppene må ha frø. # Hva var ulikt i tillegg til fargen? # 🐦
5 # Jonas så én svart katt og sier: «Alle katter er svarte.» Hva er feil? # Han har sett altfor få katter # Han burde ha sett på en hund først|Han må tegne katten før han sier noe|Han har brukt for lang tid på å se # Én katt er for lite til å si noe om alle. Vi må se på mange. # Hvor mange katter har han sett? # 🐈
5 # Ida vil prøve om musikk får planter til å vokse. Hun spiller for planten i vinduet, men ikke for den i kjelleren. Hva bør hun gjøre? # La begge plantene stå i samme vindu # Spille enda høyere for den ene planten|Bruke en kjeller med litt mer støv|Vanne bare den planten som får musikk # Nå er både lyset og musikken ulik. Bare musikken skal være ulik. # Hva er ulikt i tillegg til musikken? # 🎵
5 # Etter fem dager var planten 5 cm. Etter ti dager var den 10 cm. Hva er en god hypotese for dag femten? # Den er omtrent 15 cm # Den er omtrent 5 cm|Den er omtrent 100 cm|Den er helt borte # Planten har vokst 5 cm hver femte dag. Hvis det fortsetter, blir den omtrent 15 cm. # Se hvor mye den vokste fra dag fem til dag ti. # 🌱
5 # Hvorfor kan vi ikke være helt sikre på hva som skjer neste gang, selv om det skjedde tre ganger? # Noe kan være annerledes neste gang # Forsøk virker bare tre ganger på rad|Tallet tre er et uheldig tall i forsøk|Resultater varer bare i én dag # Vi blir sikrere jo flere ganger vi prøver, men noe kan alltid endre seg. # Kan alt være helt likt hver eneste gang?
5 # Omar tror at den røde bilen er raskest. Han dytter den røde og slipper den blå. Den røde vinner. Hva kan han si? # Han må prøve igjen uten å dytte # Rødt er den raskeste fargen som finnes|Blå biler kan ikke trille nedover|Han trenger ikke å prøve flere ganger # Dyttet gjorde den røde bilen raskere. Begge må slippes likt. # Fikk bilene den samme starten? # 🏎️`);
const HS = lesS(`1 # En hypotese er noe du tror, og som du kan prøve ut. # En hypotese er noe alle vet at er sant.
1 # Du kan ha en hypotese som viser seg å være feil. # En hypotese må alltid være riktig.
1 # Forskere stiller mange spørsmål. # Forskere stiller aldri spørsmål, for de kan alt.
2 # Du lager hypotesen før forsøket. # Du lager hypotesen når alt er ferdig.
2 # Et resultat er det du så eller målte. # Et resultat er det du håpet på.
2 # Du skal skrive ned tallene slik de ble. # Du kan endre tallene så de passer bedre.
3 # I et rettferdig forsøk endrer du bare én ting. # I et rettferdig forsøk endrer du alt på en gang.
3 # Det er lurt å måle flere ganger. # Det holder alltid å måle én gang.
3 # Andre skal kunne gjøre forsøket på samme måte som deg. # Forsøket ditt må være hemmelig for alle andre.
4 # Når bare lyset er ulikt, kan vi finne ut hva lyset gjør. # Når både lys og vann er ulikt, ser vi hva lyset gjør.
4 # Et tall som er helt ulikt de andre, bør du måle på nytt. # Et tall som er helt ulikt de andre, er alltid det riktige.
5 # Ett eksempel er for lite til å si noe om alle. # Ett eksempel er nok til å si noe om alle.
5 # Forskere kan skifte mening når de får nye resultater. # Forskere skifter aldri mening, uansett hva de finner.`);
const HSLAG = lesT(`0 # Hvor lenge varer en såpeboble?
0 # Hvilken ball spretter høyest?
0 # Smelter snø fortere i sola?
0 # Hvor fort vokser en bønne?
0 # Flyter en appelsin i vann?
1 # Jeg tror sprettballen spretter høyest.
1 # Jeg tror store såpebobler sprekker først.
1 # Jeg tror at snøen i skyggen varer lengst.
1 # Jeg tror at bønnen i lyset vokser best.
1 # Jeg tror appelsinen flyter, fordi skallet har luft.
2 # Sprettballen spratt 90 cm.
2 # Såpeboblen varte i 14 sekunder.
2 # Snøen i sola var borte etter en time.
2 # Bønnen ble 12 cm på to uker.
2 # Appelsinen fløt øverst i bøtta.`);
const HKAN = lesT(`0 # Hvilken bil triller lengst?
0 # Løser salt seg i vann?
0 # Hvor mange frø spirer?
0 # Hvilket papirfly flyr lengst?
0 # Smelter isen fortere ute?
0 # Hvilken stein er tyngst?
1 # Hvilken sang er finest?
1 # Er blått bedre enn grønt?
1 # Hvem er den kuleste i verden?
1 # Er pannekaker godt?
1 # Hvilken bok er morsomst?
1 # Hvilken årstid er best?`);
const HREKKE = [
  ["Sett forsøket i riktig rekkefølge.", ["Lurer på om bilen triller lengst på gulv eller teppe", "Lager en hypotese", "Slipper bilen og måler", "Ser om hypotesen stemte"]],
  ["Sett forsøket i riktig rekkefølge.", ["Stiller et spørsmål om isbiter", "Skriver ned hva jeg tror skjer", "Legger én isbit i sola og én i skyggen", "Skriver ned hvilken som smeltet først", "Forteller klassen hva jeg fant ut"]],
  ["Sett forsøket i riktig rekkefølge.", ["Undrer meg på om karse trenger lys", "Lager hypotesen", "Setter én skål lyst og én mørkt", "Måler karsen etter en uke", "Sammenligner tallene med hypotesen"]],
  ["Hva kommer først, og hva kommer sist?", ["Spørsmålet", "Hypotesen", "Forsøket", "Resultatet"]],
  ["Hva kommer først, og hva kommer sist?", ["Lure", "Gjette", "Prøve", "Fortelle hva vi fant ut"]],
  ["Sett forsøket i riktig rekkefølge.", ["Spør hvilken ball som spretter høyest", "Tror at sprettballen vinner", "Slipper alle ballene fra samme høyde", "Skriver tallene i en tabell", "Bestemmer om hypotesen stemte"]]
];
const HFYLL = [
  [1, "Jeg [tror|vet|glemte] at bilen triller lengst på gulvet. Nå skal jeg prøve!", "Før forsøket vet du ikke svaret, men du kan tro noe."],
  [1, "Et forslag til svar som vi kan prøve ut, heter en [hypotese|tabell|oppskrift]."],
  [1, "Forskere [lurer|sover|hopper] på ting og leter etter svar."],
  [2, "Først kommer hypotesen, så kommer [forsøket|frokosten|ferien], og til slutt ser vi på [resultatet|været|klokka]."],
  [2, "Jeg tror at isen smelter fortest ute, [fordi|men|eller] det er varmest der."],
  [2, "Hypotesen stemte [ikke|bort|under], men vi lærte noe [nytt|gammelt|vondt]."],
  [3, "Forsøket er rettferdig når bare [én|to|alle] ting er ulik."],
  [3, "Vi måler [flere ganger|aldri|med øynene lukket], så vi blir [sikrere|trøttere|eldre] på svaret."],
  [3, "Begge plantene fikk like mye [vann|mørke|støy], men bare den ene fikk [lys|jord|navn]. Da ser vi hva lyset gjør."],
  [4, "Er to ting ulike på en gang, vet vi [ikke|alltid|best] hva som gjorde forskjellen."],
  [4, "Et tall som er helt [ulikt|likt|rundt] de andre, bør vi måle [på nytt|bort|baklengs]."],
  [5, "Vi har bare sett én maur på steinen, så vi [kan ikke|må|skal] si at alle maur liker stein."]
];
const HYP = {
  spm: (n, r) => spm(HQ, n, r, "Forskeren spør, tror, prøver og ser etter."),
  sant: (n, r) => sant(HS, n, r, "Tenk på hva forskere gjør."),
  slag: (n, r) => n < 3 ? sort("Er det et spørsmål eller en hypotese?", ["Spørsmål", "Hypotese"], HSLAG.filter(x => x[1] < 2), r, 5, "Spørsmål slutter med spørsmålstegn. En hypotese sier hva du tror.") : sort("Hva er hva?", ["Spørsmål", "Hypotese", "Resultat"], HSLAG, r, 7, "Resultatet er det som faktisk skjedde."),
  kan: (n, r) => sort("Hva kan du finne ut med et forsøk, og hva er noe folk mener?", ["Kan prøves ut", "Noe folk mener"], HKAN, r, n < 3 ? 5 : 7, "Kan du måle det, telle det eller se det skje?"),
  rekke: (n, r) => rekkeO("", n < 3 ? HREKKE.filter(x => x[1].length < 5) : HREKKE, r, "Først lurer vi på noe."),
  fyll: (n, r) => fyllO(HFYLL, n, r, "Les hele setningen med ordet på plass."),
  // Hvem triller lengst? To bilder av rampa
  hvem: (n, r) => { const [a, b] = r.trekk([1, 2, 3, 4, 5, 6], 2), svar = Math.max(a, b), v = [a, b].map(x => ({ f: rampeBilde({ boker: x }, false), t: boker(x) })); return { type: "valg", sp: "Begge bilene skal trille på det samme gulvet. Hvilken tror du kommer lengst?", valg: v, svar: v[a > b ? 0 : 1], hint: "Hvilken rampe gir bilen mest fart?", losning: `Rampa med ${boker(svar)} er høyest. Da får bilen mest fart og triller lengst.` }; },
  // Les av hvor langt bilen kom
  les: (n, r) => { const b = r.hel(1, 6), u = r.av(["gulv", "teppe"]), cm = SIM["nf3-rampe"].verdi({ boker: b, underlag: u }).cm; return { type: "tall", sp: "Hvor langt trillet bilen? Se på linja under gulvet.", fig: rampeBilde({ boker: b, underlag: u }), svar: cm, enhet: "cm", tol: 5, hint: "Finn midten av bilen, under flagget. Se rett ned på tallene. Hver liten strek er 10 cm.", losning: `Flagget står rett over ${tall(cm)}. Bilen trillet ${tall(cm)} cm.` }; },
  still: (n, r) => { const u = n < 4 ? "gulv" : r.av(["gulv", "teppe"]), b = r.hel(2, 6), cm = b * (u === "gulv" ? 40 : 15), s = r.av([1, 2, 3, 4, 5, 6].filter(x => x !== b)), begge = n > 3 && u === "teppe"; return { type: "sim", sp: begge ? `Bruk teppet. Still inn rampa slik at bilen triller ${tall(cm)} cm.` : `Still inn rampa slik at bilen triller ${tall(cm)} cm.`, sim: "nf3-rampe", start: { boker: s, underlag: u }, vis: ["boker"], maal: { cm }, riktige: { boker: b, underlag: u }, hint: "Prøv deg fram. Kom bilen for kort, trenger du flere bøker.", losning: u === "gulv" ? `På gulvet triller bilen 40 cm for hver bok. ${b} bøker gir ${tall(cm)} cm.` : `På teppet triller bilen bare 15 cm for hver bok. ${b} bøker gir ${tall(cm)} cm.` }; },
  // Mønster i tallene: hva tror du skjer nå?
  monster: (n, r) => { const st = r.av([10, 15, 20, 25, 30]), a = r.hel(1, 2), svar = st * (a + 3), [hva, ord] = r.av([["Bøker under rampa", "bøker"], ["Skjeer med vann", "skjeer"], ["Dager", "dager"]]), m = { bøker: "Så langt trillet bilen", skjeer: "Så stor ble vannflekken", dager: "Så høy var planten" }[ord], enh = ord === "bøker" ? "cm" : "mm"; return { type: "tall", sp: `Se på tallene. Hva er en god hypotese for ${a + 3} ${ord}?`, fig: F.tabell([[hva, m], ...[0, 1, 2].map(i => [a + i, `${st * (a + i)} ${enh}`]), [a + 3, "?"]]), svar, enhet: enh, hint: "Hvor mye øker tallet for hver rad?", losning: `Tallet øker med ${st} ${enh} hver gang. ${st * (a + 2)} + ${st} = ${svar}. En god hypotese er ${svar} ${enh}.` }; },
  // Hva endrer vi, hva måler vi, hva må være likt?
  del: (n, r) => { const f = r.av(FORSOK), m = r.hel(0, 2), felt = ["endre", "maale", "likt"][m], svar = m < 2 ? f[felt] : r.av(f.likt), feil = m === 0 ? [f.maale, ...f.likt] : m === 1 ? [f.endre, ...f.likt] : [f.endre, f.maale, r.av(["hvem som skriver ned svaret", "hvem som rydder etterpå", "hvem som ser på"])]; return { type: "valg", sp: `«${f.sp}» ${["Hva skal vi endre i forsøket?", "Hva skal vi måle eller telle?", "Hva må være likt hver gang?"][m]}`, fig: em(f.e), svar: stor1(svar), feil: feil.map(stor1), hint: ["Les spørsmålet en gang til. Hva er det vi sammenligner?", "Hva må vi se etter for å få svar?", "Alt vi ikke undersøker, skal være likt."][m], losning: `Vi endrer ${f.endre}. Vi måler ${f.maale}. Alt annet må være likt, for eksempel ${f.likt.join(" og ")}.` }; },
  // Passer hypotesen til spørsmålet?
  passer: (n, r) => { const f = r.av(FORSOK); return { type: "valg", sp: `Spørsmålet er: «${f.sp}» Hvilken hypotese passer?`, fig: em(f.e), svar: f.hyp, feil: r.trekk(FORSOK.filter(x => x !== f && x.e !== f.e && x.sp.split(" ")[0] !== "").map(x => x.hyp), 3), hint: "Hypotesen må handle om det samme som spørsmålet.", losning: `Hypotesen «${f.hyp}» er et svar på spørsmålet, og den kan vi prøve ut.` }; },
  parsp: (n, r) => parO("Hvilken hypotese hører til hvilket spørsmål?", r.bland(FORSOK).filter((x, i, l) => l.findIndex(y => y.e === x.e) === i).map(x => [x.sp, x.hyp]), r, n < 5 ? 3 : 4, "Let etter ting som er nevnt begge steder."),
  // Stemte hypotesen?
  stemte: (n, r) => { const [h, a, b, e] = r.av([["Bilen triller lengst på gulvet", "gulv", "teppe", "cm"], ["Den store isbiten varer lengst", "stor isbit", "liten isbit", "minutter"], ["Planten i lyset blir høyest", "i lyset", "i mørket", "cm"], ["Tennisballen spretter høyere enn fotballen", "tennisball", "fotball", "cm"], ["Det kommer flest fugler til frøene", "frø", "brødsmuler", "fugler"], ["Det smale papirflyet flyr lengst", "smalt fly", "bredt fly", "cm"]]), k = e === "fugler" ? 1 : 5, x = r.hel(4, 16) * k, yy = x + r.ikke0(-3, 3) * k, jaa = x > yy; return { type: "valg", sp: `Hypotese: «${h}.» Stemte den i dette forsøket?`, fig: F.tabell([["", "Resultat"], [stor1(a), `${x} ${e}`], [stor1(b), `${yy} ${e}`]]), valg: ["Ja, tallene passer med hypotesen", "Nei, det ble motsatt", "Det kan vi ikke se av tallene"], svar: jaa ? "Ja, tallene passer med hypotesen" : "Nei, det ble motsatt", hint: "Hvilket tall er størst? Hva sa hypotesen?", losning: `${stor1(a)}: ${x} ${e}. ${stor1(b)}: ${yy} ${e}. ${jaa ? "Det passer med hypotesen." : "Det er motsatt av det vi trodde. Det er også et resultat!"}` }; }
};
ferdighet({
  id: "nf3-hypotese", fag: "natur", trinn: 3, kap: "Tenk som en forsker", navn: "Lurer på, tror og prøver", ikon: "🤔", om: "Lag en hypotese, og prøv om den stemmer.",
  forklar: () => [
    { t: "Har du lurt på hvorfor noe skjer? Da er du allerede i gang med å **forske**. Alt begynner med et spørsmål:", f: kort([["🤔", "lurer"], "→", ["💭", "tror"], "→", ["🚗", "prøver"], "→", ["📏", "ser etter"]]) },
    { t: "Vi lurer på dette: **Triller bilen lenger når rampa er høyere?** Det er et godt spørsmål, for vi kan prøve det ut og måle svaret.", f: rampeBilde({ boker: 2 }, false) },
    { t: "Først sier vi hva vi **tror**. Det heter en **hypotese**.\n«Jeg tror bilen triller lenger fra en høy rampe, *fordi* den får mer fart.»\nOrdet «fordi» viser hvordan du har tenkt.", f: em("💭") },
    { t: "Nå er det din tur! Dra i glideren og endre hvor mange bøker det er under rampa. Trykk på «Spill av», og se hvor langt bilen triller.", f: F.sim("nf3-rampe", { boker: 2 }, { vis: ["boker"] }) },
    { t: "Vi skriver tallene i en tabell. Bilen kom lenger for hver bok. **Hypotesen stemte!**", f: F.tabell([["Bøker", "Så langt trillet bilen"], [1, "40 cm"], [2, "80 cm"], [3, "120 cm"]]) },
    { t: "Forsøket må være **rettferdig**. Da endrer vi bare **én** ting om gangen. Her er både bøkene og gulvet ulikt. Da vet vi ikke hva som gjorde forskjellen!", f: `<div>${rampeBilde({ boker: 4 })}${rampeBilde({ boker: 2, underlag: "teppe" })}</div>` },
    { t: "Hva om hypotesen ikke stemmer? **Det er helt greit!** Da har du lært noe nytt. Du skal aldri forandre på tallene for å få rett.", f: em("😀") },
    { t: "**Husk:** Lur på noe. Si hva du tror. Prøv det ut, og endre bare én ting. Se om hypotesen stemte.", f: kort([["🤔", "spørsmål"], "→", ["💭", "hypotese"], "→", ["🔬", "forsøk"], "→", ["📊", "resultat"]]) }
  ],
  oppgave: lag({ 1: ["spm", "spm", "slag", "hvem", "fyll", "sant"], 2: ["spm", "spm", "slag", "kan", "rekke", "fyll", "les", "still"], 3: ["spm", "spm", "del", "del", "still", "stemte", "slag", "rekke", "passer", "fyll"], 4: ["spm", "spm", "del", "stemte", "monster", "still", "parsp", "sant", "fyll"], 5: ["spm", "spm", "spm", "del", "monster", "stemte", "parsp", "sant"] }, HYP)
});

/* ============================== 2. TABELLER ============================== */
// Undersøkelser med tall: tittel # det vi teller # enhet # navn|navn|… # minst # størst # hva spørsmålet sier # bilde
const DATA = R(`Fugler på fuglebrettet # Fugl # fugler # Kjøttmeis|Blåmeis|Dompap|Skjære|Gråspurv # 1 # 12 # så elevene # 🐦
Søppel på stranda # Søppel # ting # Plast|Glass|Papir|Tau|Metall # 2 # 18 # fant elevene # 🏖️
Regn i en uke # Dag # mm # Mandag|Tirsdag|Onsdag|Torsdag|Fredag # 1 # 15 # kom det # 🌧️
Høyden på plantene # Plante # cm # Bønne|Ert|Karse|Solsikke # 3 # 24 # målte klassen # 🌱
Dyr under steinene # Dyr # dyr # Skrukketroll|Maur|Bille|Meitemark|Edderkopp # 1 # 14 # fant klassen # 🐜
Trær ved skolen # Tre # trær # Bjørk|Gran|Furu|Rogn|Osp # 2 # 16 # telte vi # 🌳
Skjell i bøtta # Skjell # skjell # Blåskjell|Hjerteskjell|Østers|Strandsnegl # 1 # 15 # fant vi # 🐚
Spor i snøen # Spor # spor # Hare|Rev|Ekorn|Elg|Rype # 1 # 10 # så klassen # ❄️
Bær i spannet # Bær # kopper # Blåbær|Tyttebær|Bringebær|Multe # 1 # 9 # plukket familien # 🫐`).map(([t, k, e, l, a, b, v, em0]) => ({ t, k, e, l: D(l), a: +a, b: +b, v, em: em0 === "🫐" ? "🍓" : em0 }));
const trekkData = (r, m) => { const d = r.av(DATA), l = r.trekk(d.l, Math.min(m, d.l.length)), brukt = new Set(); return { ...d, rader: l.map(x => { let v; do v = r.hel(d.a, d.b); while (brukt.has(v)); brukt.add(v); return [x, v]; }).sort(d.k === "Dag" ? (a, b) => d.l.indexOf(a[0]) - d.l.indexOf(b[0]) : () => 0) }; };
const datoTab = d => F.tabell([[d.k, "Antall"].map((x, i) => i ? ({ mm: "mm regn", cm: "Høyde i cm", kopper: "Kopper" }[d.e] || x) : x), ...d.rader]);
const soyler = d => F.soyler(d.rader.map(([a, b]) => [a, b]), { over: false, enhet: d.e === "mm" || d.e === "cm" ? d.e : undefined });
const tellestrek = v => { let s = "", x = 6; for (let i = 0; i < v; i++) { if (i % 5 === 4) { s += F.linje(x - 38, 34, x - 2, 8, { b: 3.4 }); x += 10; } else { s += F.linje(x, 6, x, 36, { b: 3.4 }); x += 10; } } return [s, x]; };
const streker = rader => { let y = 0, ut = "", W = 0; rader.forEach(([n, v]) => { const [s, x] = tellestrek(v); ut += F.tx(8, y + 28, n, { a: "start", s: 17 }) + `<g transform="translate(126 ${y})">${s}</g>`; W = Math.max(W, 126 + x); y += 46; }); return F.svg(Math.max(W + 6, 280), y, ut, { alt: "Tellestreker for hvert dyr eller hver ting" }); };
const enh = (d, v) => `${v} ${v === 1 ? { fugler: "fugl", ting: "ting", dyr: "dyr", trær: "tre", skjell: "skjell", spor: "spor", kopper: "kopp" }[d.e] || d.e : d.e}`;
const TQ = lesQ(`1 # Hva er en tabell? # Rader og kolonner med ord og tall # Et bord der vi legger mat og fat|En tegning av et dyr i skogen|En sang vi bruker for å huske tall # I en tabell står tallene ryddig, så det er lett å finne dem. # Tenk på hvordan rutene ligger.
1 # Hva kaller vi bildet der tallene er vist som høye og lave stolper? # Søylediagram # Fotografi|Tidslinje|Bokstavkart # Søylene viser hvor stort hvert tall er. # Stolpene kan også kalles søyler.
1 # Hva betyr den høyeste søylen i et diagram? # At det er flest av den # At den ble tegnet først|At den er viktigst for oss|At den er den eldste # Jo høyere søylen er, jo større er tallet. # Hva er stort når søylen er høy?
1 # Hvorfor skriver vi tall i en tabell? # Da er de lette å finne igjen # Da blir tallene større enn før|Da trenger ingen å lese dem|Da kan vi glemme å måle # Uten orden blir det vanskelig å finne fram. # Tenk på et rotete rom.
2 # Hvor finner du ut hva søylene handler om? # I overskriften og under søylene # På baksiden av arket|I den høyeste søylen|I fargen på bakgrunnen # Overskriften sier hva diagrammet viser. Under søylene står navnene. # Hvor står det skrevet ord?
2 # Hva betyr fire streker med en strek på tvers? # 5 # 4|10|1 # Når vi teller med streker, lager den femte streken en bunt. Da er det lett å telle med femgangen. # Tell alle strekene. # @stk5
2 # Du skal telle biler i ulike farger. Hva er lurest? # Sette en strek for hver bil # Huske alt og skrive det i morgen|Skrive bare den fargen du liker|Gjette hvor mange det pleier å være # Tellestreker går fort, og du glemmer ingen. # Hva rekker du når det kommer mange på rad?
3 # Tabellen har en tom rute. Hva bør du skrive når du glemte å måle den dagen? # «Ikke målt» # Det tallet du ønsker deg|0, for da ser det ferdig ut|Det samme som dagen før # 0 betyr at du målte og fikk null. Glemte du å måle, må det stå. # Hva er sant?
3 # Klassen fant 0 snegler på mandag. Hva betyr det? # De lette, men fant ingen # De glemte å lete den dagen|Det finnes ingen snegler i verden|De fant noen, men mistet tellingen # Null er også et resultat. # Lette de?
3 # Hvorfor må alle skrive centimeter, og ikke noen meter? # Da kan vi sammenligne tallene # Da blir alle plantene like høye|Fordi meter er forbudt på skolen|Fordi cm er en finere bokstav # Tallene må ha samme enhet for å kunne sammenlignes. # Er 2 meter mindre enn 50 cm?
4 # Diagrammet viser flest maur i mai. Hva kan vi IKKE vite av diagrammet? # Hva maurene gjør i mai # Hvilken måned som har flest maur|Hvor mange maur det var i mai|Hvilken måned som har færrest maur # Diagrammet viser bare antall. Hva de gjør, må vi finne ut på en annen måte. # Hva står det tall for?
4 # Hvilket forsøk passer best til et søylediagram? # Hvor mange fugler vi så av hver sort # Hvordan en frosk ser ut på magen|Hvorfor himmelen er blå om dagen|Hvem som er best til å tegne # Søylediagrammet er fint når vi har et antall for hver sort. # Hvor får vi mange tall?
4 # Du har målt høyden på en bønne hver uke. Hva får du se i tabellen? # Hvor fort bønnen vokser # Hvilken farge bønnen har|Hvem som plantet bønnen|Hvordan bønnen smaker # Når tallene blir større uke for uke, ser vi hvor mye den vokser. # Hva handler tallene om?
5 # Lise sier: «Det var 9 fugler på mandag og 3 på tirsdag. Fugler hater tirsdager.» Hva mener du? # Noe annet kan være grunnen, for eksempel været # Hun har rett, for tall kan ikke lyve|Hun burde ha tegnet diagrammet i en annen farge|Fuglene vet nok ikke hvor brettet henger # Tallene viser at det kom færre, men ikke hvorfor. Vi må undersøke mer. # Kan noe annet ha vært ulikt de to dagene?
5 # Et diagram begynner på 90 og ikke på 0. Hva må du passe på? # Små forskjeller kan se store ut # Alle tallene er feil fordi 0 mangler|Søylene må snus opp ned for å leses|Du må legge til 90 på hvert eneste tall # Når bunnen er klippet bort, ser forskjellen større ut enn den er. Les tallene! # Hva skjer når vi bare ser toppen av søylene?
5 # To klasser talte maur. Klasse A lette i 10 minutter, klasse B i en time. Hvorfor kan vi ikke sammenligne tallene? # De lette ikke like lenge # De heter ikke det samme|Maur kan ikke telles av barn|Klasse B har alltid rett # Den som leter lengst, finner mest. De må lete like lenge. # Var det rettferdig?`);
FIG["@stk5"] = () => F.svg(70, 44, tellestrek(5)[0], { alt: "Fire streker med en strek på tvers", maks: 130 });
const TAB = {
  spm: (n, r) => spm(TQ, n, r, "Se for deg tabellen."),
  les: (n, r) => { const d = trekkData(r, n < 3 ? 3 : 5), [k, v] = r.av(d.rader), s = r.sjanse(.5); return { type: "tall", sp: `${d.t}: Hva er tallet for ${k.toLowerCase()}?`, fig: s ? datoTab(d) : F.soyler(d.rader, { over: true }), svar: v, enhet: d.e, hint: s ? "Finn navnet i den første kolonnen, og gå bortover." : "Finn navnet under søylen. Tallet står på toppen.", losning: `${k}: ${enh(d, v)}.` }; },
  mest: (n, r) => { const d = trekkData(r, n < 3 ? 3 : 5), s = r.sjanse(.6), m = r.sjanse(.6), l = [...d.rader].sort((a, b) => m ? b[1] - a[1] : a[1] - b[1]); return { type: "valg", sp: `${d.t}: Hvilken har ${m ? "det største" : "det minste"} tallet?`, fig: s ? soyler(d) : datoTab(d), svar: l[0][0], feil: r.trekk(l.slice(1).map(x => x[0]), 3), hint: s ? `Se etter den ${m ? "høyeste" : "laveste"} søylen.` : "Sammenlign tallene.", losning: `${l[0][0]} har ${m ? "det største" : "det minste"} tallet: ${enh(d, l[0][1])}.` }; },
  strek: (n, r) => { const d = trekkData(r, n < 3 ? 2 : 3), [k, v] = r.av(d.rader); return { type: "tall", sp: `Tell strekene. Hvor mange streker har ${k.toLowerCase()}?`, fig: streker(d.rader), svar: v, hint: "En bunt med strek på tvers er 5.", losning: v < 5 ? `Det er ${v} ${v === 1 ? "strek" : "streker"}.` : `${Math.floor(v / 5)} ${v < 10 ? "bunt" : "bunter"} med 5 er ${Math.floor(v / 5) * 5}${v % 5 ? `, og ${v % 5} til blir ${v}` : ""}.` }; },
  rekke: (n, r) => { const d = trekkData(r, n < 4 ? 4 : 5), ned = r.sjanse(.5), l = [...d.rader].sort((a, b) => ned ? b[1] - a[1] : a[1] - b[1]); return { type: "rekke", sp: `${d.t}: Sett dem i rekkefølge fra ${ned ? "størst til minst" : "minst til størst"} tall.`, fig: r.sjanse(.5) ? datoTab(d) : F.soyler(d.rader, { over: true }), svar: l.map(x => x[0]), hint: `Finn det ${ned ? "største" : "minste"} tallet først.`, losning: l.map(x => `${x[0]} ${x[1]}`).join(ned ? " > " : " < ") + "." }; },
  diff: (n, r) => { const d = trekkData(r, 4), l = [...d.rader].sort((a, b) => b[1] - a[1]), [a, b] = r.trekk(l, 2).sort((x, y) => y[1] - x[1]); return { type: "tall", sp: `${d.t}: Hvor mye større er tallet for ${a[0].toLowerCase()} enn for ${b[0].toLowerCase()}?`, fig: r.sjanse(.5) ? datoTab(d) : F.soyler(d.rader, { over: true }), svar: a[1] - b[1], enhet: d.e, hint: "Finn begge tallene. Hva er forskjellen?", losning: `${a[1]} − ${b[1]} = ${a[1] - b[1]}. Forskjellen er ${enh(d, a[1] - b[1])}.` }; },
  sum: (n, r) => { const d = trekkData(r, n < 5 ? 3 : 4), s = d.rader.reduce((x, y) => x + y[1], 0); return { type: "tall", sp: `${d.t}: Legg sammen alle tallene. Hva blir det?`, fig: r.sjanse(.6) ? datoTab(d) : F.soyler(d.rader, { over: true }), svar: s, enhet: d.e, hint: "Legg sammen to tall om gangen.", losning: `${d.rader.map(x => x[1]).join(" + ")} = ${s}.` }; },
  // Hvilke tall passer til diagrammet?
  passer: (n, r) => { const d = trekkData(r, 3), f = [d.rader]; let g = 0; while (f.length < 4 && g++ < 60) { const p = r.bland(d.rader.map(x => x[1])), l = d.rader.map((x, i) => [x[0], p[i]]); if (!f.some(q => q.every((x, i) => x[1] === l[i][1]))) f.push(l); } const tx = l => l.map(x => `${x[0]} ${x[1]}`).join(", "); return { type: "valg", sp: "Hvilke tall passer til diagrammet?", fig: soyler(d), svar: tx(d.rader), feil: f.slice(1).map(tx), hint: "Begynn med den høyeste søylen. Hvilket navn har det største tallet?", losning: `Les av søylene mot tallene til venstre: ${d.rader.map(x => `${x[0].toLowerCase()} er ${x[1]}`).join(", ")}.` }; },
  // Finn feilen i diagrammet
  feil: (n, r) => { const d = trekkData(r, 4), i = r.hel(0, d.rader.length - 1), l = d.rader.map(x => [...x]); l[i][1] = l[i][1] > d.a + 4 ? l[i][1] - r.hel(3, 4) : l[i][1] + r.hel(3, 4); return { type: "valg", sp: "Én søyle er tegnet feil. Hvilken?", fig: `<div>${datoTab(d)}${F.soyler(l, { over: true })}</div>`, svar: d.rader[i][0], feil: d.rader.filter((_, j) => j !== i).map(x => x[0]), hint: "Sammenlign ett og ett tall i tabellen med diagrammet.", losning: `I tabellen er ${d.rader[i][0].toLowerCase()} ${d.rader[i][1]}, men søylen viser ${l[i][1]}.` }; },
  // Hva forteller tallene? Sanne og usanne setninger regnet ut av tallene
  sant: (n, r) => { const d = trekkData(r, 4), l = [...d.rader].sort((a, b) => b[1] - a[1]), s = l.reduce((a, b) => a + b[1], 0), N = l.map(x => x[0]), par = [
      [`${N[0]} har det største tallet.`, `${N[1]} har det største tallet.`], [`${N[3] || N[2]} har det minste tallet.`, `${N[2] === N[N.length - 1] ? N[1] : N[2]} har det minste tallet.`],
      [`${N[1]} har et større tall enn ${N[2].toLowerCase()}.`, `${N[2]} har et større tall enn ${N[1].toLowerCase()}.`], [`Tallene er ${s} til sammen.`, `Tallene er ${s + r.hel(2, 6)} til sammen.`],
      [`Forskjellen på ${N[0].toLowerCase()} og ${N[1].toLowerCase()} er ${l[0][1] - l[1][1]}.`, `Forskjellen på ${N[0].toLowerCase()} og ${N[1].toLowerCase()} er ${l[0][1] - l[1][1] + r.hel(1, 3)}.`], ["Diagrammet viser antall, men ikke hvorfor.", "Diagrammet forklarer hvorfor det ble slik."]], q = r.trekk(d.e === "mm" || d.e === "cm" ? par.slice(0, 5) : par, 4), k = r.hel(1, 3), ja = q.slice(0, k).map(x => x[0]), nei = q.slice(k); return { type: "flervalg", sp: `${d.t}: Hvilke setninger stemmer?`, fig: r.sjanse(.5) ? datoTab(d) : F.soyler(d.rader, { over: true }), riktige: ja, feil: nei.map(x => x[1]), hint: "Sjekk én setning om gangen mot tallene.", losning: `${l.map(x => `${x[0]}: ${x[1]}`).join(", ")}.\n${nei.map(x => `Riktig er: ${x[0]}`).join("\n")}` }; },
  // Planten som vokser: les en utvikling
  vekst: (n, r) => { const st = r.hel(2, n < 5 ? 5 : 9), a = r.hel(1, 6), u = [0, 1, 2, 3].map(i => a + st * i), m = r.hel(0, 1), navn0 = r.av(NAVN); return { type: "tall", sp: m ? `${navn0} målte en bønneplante hver uke. Hvor mye vokste den hver uke?` : `${navn0} målte en bønneplante hver uke. Den vokser like mye hver uke. Hvor høy blir den i uke 5?`, fig: F.tabell([["Uke", "Høyde"], ...u.map((x, i) => [i + 1, x + " cm"])]), svar: m ? st : a + st * 4, enhet: "cm", hint: "Hvor mye øker tallet fra uke 1 til uke 2?", losning: m ? `${u[1]} − ${u[0]} = ${st}. Planten vokste ${st} cm hver uke.` : `Planten vokser ${st} cm hver uke. ${u[3]} + ${st} = ${a + st * 4}. I uke 5 er den ${a + st * 4} cm.` }; }
};
ferdighet({
  id: "nf3-tabell", fag: "natur", trinn: 3, kap: "Tenk som en forsker", navn: "Tabeller og søyler", ikon: "📊", om: "Rydd i tallene, og se hva de forteller.",
  forklar: () => [
    { t: "Klassen teller fugler på fuglebrettet. De setter **én strek for hver fugl**. Den femte streken går på tvers, så er det lett å telle etterpå.", f: streker([["Kjøttmeis", 8], ["Dompap", 3], ["Skjære", 5]]) },
    { t: "Så skriver de tallene i en **tabell**. En tabell har **rader** bortover og **kolonner** nedover. Øverst står det hva tallene betyr.", f: F.tabell([["Fugl", "Antall"], ["Kjøttmeis", 8], ["Dompap", 3], ["Skjære", 5]]) },
    { t: "Slik leser du: Finn dompapen i den første kolonnen. Gå bortover i samme rad. Der står det **3**.", f: F.tabell([["Fugl", "Antall"], ["Kjøttmeis", 8], ["{rod:Dompap}", "{rod:3}"], ["Skjære", 5]]) },
    { t: "De samme tallene kan bli et **søylediagram**. Høy søyle betyr stort tall. Nå ser vi med en gang at det kom flest kjøttmeiser.", f: F.soyler([["Kjøttmeis", 8], ["Dompap", 3], ["Skjære", 5]], { over: true }) },
    { t: "Vi kan **regne** med tallene også. Hvor mange flere kjøttmeiser enn dompaper var det?\n8 − 3 = 5. Det var **5 flere**.", f: F.soyler([["Kjøttmeis", 8], ["Dompap", 3]], { over: true }) },
    { t: "Pass på! Diagrammet viser **hvor mange** det var. Det sier ikke **hvorfor**. Kanskje liker kjøttmeisen frøene best, eller kanskje bor det flest av dem i nærheten. Det må vi undersøke.", f: em("🐦") },
    { t: "Null er også et resultat. **0** betyr at vi lette og ikke fant noen. Har du glemt å telle, skriver du **«ikke målt»**.", f: F.tabell([["Dag", "Fugler"], ["Mandag", 6], ["Tirsdag", 0], ["Onsdag", "ikke målt"]]) },
    { t: "**Husk:** Skriv hva tallene betyr. Les tallet på søylen. Finn det største og det minste, og tenk over hva det kan fortelle.", f: em("📊") }
  ],
  oppgave: lag({ 1: ["spm", "les", "les", "mest", "mest", "strek"], 2: ["spm", "les", "mest", "strek", "rekke", "diff"], 3: ["spm", "diff", "diff", "passer", "rekke", "sant", "sum"], 4: ["spm", "sum", "sant", "feil", "diff", "vekst", "passer"], 5: ["spm", "spm", "feil", "vekst", "sant", "sum"] }, TAB)
});

/* ============================== 3. MODELLER ============================== */
FIG.globus = () => F.bilde("jordkloden", { maks: 260, alt: "En modell av jorda" });
FIG.skjelett = () => F.bilde("skjelett", { maks: 230, alt: "En tegning av et skjelett" });
FIG.sol = () => F.bilde("solsystemet", { maks: 380, alt: "En modell av sola og planetene" });
FIG.dagnatt = () => F.svg(380, 210, `<rect width="380" height="210" rx="14" fill="#2b2560"/><path d="M96 78L262 34V166L96 118Z" fill="#ffe98a" opacity=".55"/><rect x="14" y="176" width="352" height="16" rx="5" fill="#b98044" stroke="#5e3c17" stroke-width="2"/><path d="M34 176h50l-8-10H42zM56 166L48 112L72 98" fill="#7d8199" stroke="#d6d9e6" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/><path d="M48 112L56 166" stroke="#d6d9e6" stroke-width="6" stroke-linecap="round"/><path d="M58 84L100 70V126L58 112Z" fill="#e2574c" stroke="#7a221a" stroke-width="2.4" stroke-linejoin="round"/><ellipse cx="100" cy="98" rx="8" ry="28" fill="#fff6c8" stroke="#eba51c" stroke-width="2"/><path d="M270 176h56l-14-10h-28zM298 166V154" fill="#8a6238" stroke="#5e3c17" stroke-width="3"/><circle cx="298" cy="98" r="56" fill="#4aa3dd" stroke="#1d3f66" stroke-width="2.4"/><path d="M262 78Q280 58 296 66Q306 78 292 90Q288 104 274 104Q258 98 262 78ZM284 118Q300 110 306 124Q304 142 292 146Q282 134 284 118ZM318 60Q334 66 342 84Q334 98 322 92Q312 76 318 60Z" fill="#6cb457" stroke="#3c7a33" stroke-width="1.6"/><path d="M298 42A56 56 0 0 1 298 154Q312 98 298 42Z" fill="#0d0b2b" opacity=".68"/>`, { alt: "Ei lampe lyser på en globus. Den ene halvdelen er lys, og den andre er mørk" });
// Modell # virkelig ting # hva den viser # hva som er annerledes # hvorfor vi bruker den # bilde
const MODELL = R(`En globus # jorda # hvor land og hav ligger # Jorda er mye, mye større # Vi kan ikke se hele jorda på en gang # 🌍
Et kart # landskapet # veien fra ett sted til et annet # Skogen er ikke en grønn flekk # Vi trenger å finne fram uten å se alt # 🗺️
Et skjelett av plast # knoklene inni oss # hvor knoklene sitter # Ekte knokler er levende og vokser # Vi kan ikke se inn i kroppen vår # 💀
Et lekefly # et fly # hvordan vinger og hale sitter # Et ekte fly har motorer og folk om bord # Et ekte fly er for stort til å ha i klasserommet # ✈️
Et dukkehus # et hus # hvor rommene ligger # I et ekte hus er det vann i krana # Et helt hus er for stort å løfte på # 🏠
En dinosaur av plast # en dinosaur # hvilken form dyret kan ha hatt # Ingen vet helt sikkert hvilken farge den hadde # Dyret finnes ikke lenger # 🦖
En kulerekke på snor med sola og planetene # solsystemet # hvilken planet som er nærmest sola # Planetene er mye lenger fra hverandre # Solsystemet er altfor stort til å se på en gang # ☀️
En tegning av en maur i stor størrelse # en maur # at mauren har seks bein # Mauren er mye mindre # Ekte maur er så små at det er vanskelig å se delene # 🐜
En lekebro av pinner # ei bru # hvilken form som er sterkest # Ekte bruer er mye større og tyngre # Vi kan trygt prøve hvor mye brua tåler # 🌉
En liten vulkan av papp # en vulkan # hvordan fjellet ser ut inni # En ekte vulkan har glødende stein # Det er farlig å gå nær en ekte vulkan # 🌋`).map(([m, v, viser, ulik, hvorfor, e]) => ({ m, v, viser, ulik, hvorfor, e }));
const MQ = lesQ(`1 # Hva er en modell i naturfag? # Noe som ligner på det virkelige og hjelper oss å forstå # Noe som er helt likt det virkelige i alt, også størrelsen|Et bilde vi har på veggen bare til pynt|Et ekte dyr eller en ekte plante som vi har med inn # En modell viser noe viktig om det virkelige, men ikke alt. # En globus er en modell av jorda.
1 # Hva er en globus en modell av? # Jorda # Sola|Månen|En fotball # Globusen er rund som jorda og viser land og hav. # Se på land og hav. # globus
1 # Hva viser denne modellen? # Knoklene i kroppen # Musklene i kroppen|Blodet i kroppen|Huden på kroppen # Modellen viser hvor knoklene sitter. # Hva er det harde inni oss? # skjelett
1 # Hvilken av disse er en modell? # Et lekefly av tre # En ekte sommerfugl i hagen|En stein du fant på stranda|Et eple i en fruktskål # Lekeflyet ligner på et ekte fly, men er mye mindre. # Hvilken er laget for å ligne på noe annet?
2 # Hva er annerledes med globusen og den ekte jorda? # Størrelsen # Formen|At det finnes hav|At det finnes land # Jorda er mye, mye større enn globusen. # Hva kan du løfte? # globus
2 # Hvorfor bruker vi en globus i klasserommet? # Jorda er for stor til å se på en gang # Jorda er for liten til å se på|Globusen er lettere å spise av|Jorda er altfor varm å ta på # Med en modell kan vi se hele jorda med én gang. # Hvor stor er jorda? # globus
2 # Hvorfor tegner vi en maur stor i boka? # Da ser vi delene tydelig # Fordi mauren er så stor i skogen|Fordi små tegninger ikke er lov|Da blir mauren gladere # Noen modeller er større enn det virkelige. # Er det lett å se beina på en ekte maur? # 🐜
3 # Et kart er en modell. Hva er IKKE med på kartet? # Lyden av fuglene i skogen # Hvor veien går i skogen|Hvor elva renner|Hvor fjellet ligger # En modell tar bare med det som er viktig for oss. # Hva får du ikke vite av et kart? # 🗺️
3 # Modellen viser ei lampe og en globus. Hva er lampa en modell av? # Sola # Månen|En stjernekikker|En rakett # Lampa lyser på globusen, slik sola lyser på jorda. # Hva lyser på jorda? # dagnatt
3 # Hva kan vi lære av modellen med lampa og globusen? # Hvorfor det blir dag og natt # Hvorfor det er salt i havet|Hvor mange land det finnes|Hvor varm lampa er # Den siden av globusen som vender mot lampa, har dag. Den andre har natt. # Se på den lyse og den mørke siden. # dagnatt
3 # På bildet er planetene tegnet tett sammen. Hvordan er det i virkeligheten? # Det er enormt langt mellom dem # De ligger inntil hverandre|De ligger på en snor|De er like store alle sammen # Skulle avstandene vært riktige, ville ikke planetene fått plass på siden. # Får alt plass på en skjerm? # sol
4 # Modellbilen av papp tåler ikke regn. Er den en dårlig modell? # Nei, hvis vi bare vil vise formen på bilen # Ja, for modeller må tåle alt det ekte tåler|Ja, for modeller må alltid være av metall|Nei, for ingen biler tåler regn # En modell trenger bare å være god til det vi skal bruke den til. # Hva skal modellen vise? # 🚗
4 # Hvorfor bygger ingeniører en liten modell av ei bru først? # De kan prøve uten at det blir farlig # De har ikke penger til den store brua|Små bruer er de eneste bilene liker|Modellen skal brukes av små biler # Går modellen i stykker, er det ingen som blir skadet. # Hva kan gå galt med ei ekte bru? # 🌉
4 # Du ser månen skifte form på himmelen. Hva kan en modell med lampe og ball hjelpe deg med? # Å forstå hvorfor månen ser ulik ut # Å gjøre månen større på himmelen|Å bestemme når månen skal være full|Å se baksiden av den ekte månen # Med modellen kan du flytte ballen og se hvordan lyset treffer den. # Hva kan du flytte på i modellen? # 🌗
5 # En gammel tegning viser en dinosaur uten fjær. Så fant forskere fjær sammen med knoklene. Hva må de gjøre? # Forandre modellen # Kaste fjærene, for tegningen var først|La være å fortelle det til noen|Si at dinosauren har mistet dem # Når vi får vite noe nytt, må modellen bli bedre. # Hva er viktigst: tegningen eller det vi finner?
5 # Du lager en modell av regn med varmt vann, lokk og isbiter. Det drypper fra lokket. Hva er dråpene på lokket en modell av? # Skyene og regnet # Sola og varmen|Havet og fisken|Fjellet og steinene # Vanndampen treffer det kalde lokket og blir til dråper, slik det skjer høyt oppe i kald luft. # Hvor kommer regnet fra? # 🌧️
5 # To grupper har laget hver sin modell av en blomst. Den ene viser fargen, den andre viser delene inni. Hvilken er best? # Det kommer an på hva vi vil finne ut # Den som har den fineste fargen|Den som er størst og tyngst|Den som ble ferdig først # Ulike modeller hjelper oss med ulike spørsmål. # Hva skal modellen brukes til? # 🌼`);
const MS = lesS(`1 # En globus er en modell av jorda. # En globus er en modell av sola.
1 # En modell kan være mindre enn det virkelige. # En modell er alltid like stor som det virkelige.
2 # En modell kan være større enn det virkelige. # En modell kan aldri være større enn det virkelige.
2 # En tegning kan være en modell. # Bare ting av plast kan være modeller.
3 # En modell viser noe, men ikke alt. # En modell viser alltid alt.
3 # Vi bruker modeller når noe er for stort, for lite eller for farlig. # Vi bruker modeller fordi de er bedre enn det virkelige.
3 # Et kart er en modell av landskapet. # Et kart er et bilde av hvordan det lukter i skogen.
4 # Vi må sammenligne modellen med det vi ser i naturen. # Vi trenger aldri å sammenligne modellen med noe.
4 # Forskere kan forandre en modell når de lærer noe nytt. # En modell kan aldri forandres når den først er laget.
5 # To modeller av samme ting kan være nyttige på hver sin måte. # Det kan bare finnes én modell av hver ting.`);
const MSTORT = lesT(`0 # Jorda
0 # Solsystemet
0 # Et fjell
0 # En hval
0 # Ei bru
1 # En bakterie
1 # Et støvkorn
1 # Et maurøye
1 # En vanndråpe
1 # Et sandkorn
1 # Et blomsterfrø`);
// Tekstene når man trykker på knoklene (tegningens egne er for eldre elever)
const KNOKLER = {
  kranium: ["hodeskallen", "En hard hjelm rundt hjernen."], kjeve: ["underkjeven", "Den beveger seg når du tygger og snakker."], krageben: ["kragebeinet", "Kjenn øverst på brystet. Det går ut mot skulderen."],
  skulderblad: ["skulderbladet", "Et flatt bein øverst på ryggen."], ribbein: ["ribbeina", "Et bur rundt hjertet og lungene."], brystben: ["brystbeinet", "Midt foran på brystet. Mange av ribbeina er festet her."],
  overarm: ["overarmsbeinet", "Går fra skulderen til albuen."], ryggrad: ["ryggraden", "Mange små knokler oppå hverandre. Den holder deg oppreist, og du kan bøye deg."],
  spolebein: ["spolebeinet", "Én av to knokler i underarmen. Den ligger på tommelsiden."], albuebein: ["albuebeinet", "Én av to knokler i underarmen. Den ligger på lillefingersiden."],
  bekken: ["bekkenet", "Den brede knokkelen i hoftene. Her er beina dine festet."], laarbein: ["lårbeinet", "Den lengste knokkelen i kroppen."], kneskjel: ["kneskåla", "Et lite skjold foran på kneet."],
  skinneben: ["skinnebeinet", "Den tykkeste knokkelen i leggen. Kjenn foran på leggen din!"], leggben: ["leggbeinet", "Den tynne knokkelen i leggen."], fotben: ["fotknoklene", "Det er 26 små knokler i hver fot."]
};
// En globus og et kart viser noe av det samme, så de brukes aldri som feil svar for hverandre
const andreMod = m => MODELL.filter(x => x !== m && !(/globus|kart/.test(m.m) && /globus|kart/.test(x.m)));
const MOD = {
  spm: (n, r) => spm(MQ, n, r, "Hva er likt, og hva er annerledes?"),
  sant: (n, r) => sant(MS, n, r, "Tenk på en globus og et kart."),
  hva: (n, r) => { const m = r.av(MODELL); return { type: "valg", sp: `${m.m}: Hva er det en modell av?`, fig: em(m.e), svar: stor1(m.v), feil: r.trekk(andreMod(m), 3).map(x => stor1(x.v)), hint: "Hva ligner den på?", losning: `${m.m} er en modell av ${m.v}.` }; },
  par: (n, r) => parO("Hva er modellen, og hva er det virkelige?", andreMod(MODELL[r.hel(0, 1)]).map(m => [m.m, m.v]), r, n < 3 ? 3 : 4, "Hva ligner modellen på?"),
  viser: (n, r) => { const m = r.av(MODELL); return { type: "valg", sp: `Hva kan denne modellen vise oss? ${m.m}`, fig: em(m.e), svar: stor1(m.viser), feil: r.trekk(andreMod(m), 3).map(x => stor1(x.viser)), hint: `Modellen viser noe om ${m.v}.`, losning: `${m.m} viser ${m.viser}.` }; },
  ulik: (n, r) => { const m = r.av(MODELL); return { type: "valg", sp: `${m.m} er en modell av ${m.v}. Hva er annerledes i virkeligheten?`, fig: em(m.e), svar: m.ulik, feil: r.trekk(andreMod(m), 3).map(x => x.ulik), hint: `Tenk på ${m.v} i virkeligheten.`, losning: `${pkt(m.ulik)} En modell er aldri helt lik det virkelige.` }; },
  hvorfor: (n, r) => { const m = r.av(MODELL); return { type: "valg", sp: `Hvorfor bruker vi denne modellen? ${m.m}`, fig: em(m.e), svar: m.hvorfor, feil: r.trekk(andreMod(m), 3).map(x => x.hvorfor), hint: "Er det virkelige for stort, for lite, for farlig, eller borte?", losning: `${pkt(m.hvorfor)} Derfor hjelper det med en modell.` }; },
  // Målestokk: 1 cm i modellen er noe i virkeligheten
  skala: (n, r) => { const k = r.av(n < 5 ? [2, 5, 10] : [3, 4, 5, 10, 20]), a = r.hel(3, 10), [t, h, ekte] = r.av([["Modellbåten", "lang", "Den ekte båten", 6, 200], ["Modellhuset", "bredt", "Det ekte huset", 6, 30], ["Modelltårnet", "høyt", "Det ekte tårnet", 6, 200], ["Modelltoget", "langt", "Det ekte toget", 20, 200], ["Modellhvalen", "lang", "Den ekte hvalen", 6, 30]].filter(x => k * a >= x[3] && k * a <= x[4])), snu = n > 4 && r.sjanse(.5); return snu ? { type: "tall", sp: `1 cm i modellen er ${k} meter i virkeligheten. ${ekte} er ${k * a} meter ${h}. Hvor mange centimeter er modellen?`, svar: a, enhet: "cm", hint: `Hvor mange ganger går ${k} opp i ${k * a}?`, losning: `${k * a} : ${k} = ${a}. Modellen er ${a} cm.` } : { type: "tall", sp: `1 cm i modellen er ${k} meter i virkeligheten. ${t} er ${a} cm ${h}. Hvor mange meter er det i virkeligheten?`, svar: k * a, enhet: "m", hint: "Hver centimeter blir til like mange meter. Gang!", losning: `${a} · ${k} = ${k * a}. I virkeligheten er det ${k * a} meter.` }; },
  sorter: (n, r) => sort("Hvorfor trenger vi en modell? Er det virkelige for stort eller for lite?", ["For stort å se på en gang", "For lite til å se godt"], MSTORT, r, n < 3 ? 5 : 7, "Hadde du trengt en stige eller en lupe?")
};
ferdighet({
  id: "nf3-modell", fag: "natur", trinn: 3, kap: "Tenk som en forsker", navn: "Modeller viser virkeligheten", ikon: "🌍", om: "Hva kan en globus fortelle, og hva mangler?",
  forklar: () => [
    { t: "Har du lekt med et lekefly eller et dukkehus? De ligner på noe virkelig. Slike ting kaller vi **modeller**.", f: kort([["✈️", "lekefly"], ["🏠", "dukkehus"], ["🌍", "globus"]]) },
    { t: "En **globus** er en modell av jorda. Den er rund som jorda, og den viser hvor land og hav ligger.", f: F.bilde("jordkloden", { maks: 280 }) },
    { t: "Hvorfor bruker vi modeller? Noe er **for stort** til å se på en gang, som jorda. Noe er **for lite**, som en bakterie. Noe er **for farlig**, som en vulkan. Og noe finnes ikke lenger, som dinosaurene.", f: kort([["🌍", "for stort"], ["🐜", "for lite"], ["🌋", "for farlig"], ["🦖", "borte"]]) },
    { t: "Vi kan ikke se knoklene våre. Men på modellen kan vi se dem alle sammen! **Trykk på noen av knoklene** og les hva de heter.", f: F.bilde("skjelett", { utforsk: KNOKLER }) },
    { t: "En modell er **aldri helt lik** det virkelige. Knoklene i et plastskjelett er døde og tomme. Dine knokler er levende, og de vokser.", f: em("💀") },
    { t: "Her står planetene tett sammen. I virkeligheten er det enormt langt mellom dem. Modellen viser **rekkefølgen**, men ikke **avstandene**.", f: F.bilde("solsystemet") },
    { t: "Derfor spør forskere alltid: Hva stemmer med det vi ser i naturen, og hva stemmer ikke? Finner de noe nytt, **forandrer de modellen**.", f: em("🔍") },
    { t: "**Husk:** En modell viser noe viktig, men ikke alt. Spør deg selv: Hva er likt? Hva er annerledes?", f: em("🌍") }
  ],
  oppgave: lag({ 1: ["spm", "hva", "hva", "par", "sorter"], 2: ["spm", "hva", "par", "sant", "sorter", "viser"], 3: ["spm", "spm", "viser", "ulik", "hvorfor", "sant"], 4: ["spm", "ulik", "hvorfor", "skala", "sant"], 5: ["spm", "skala", "skala", "ulik", "sant", "hvorfor"] }, MOD)
});


/* ============================== 4. ENKLE MASKINER ============================== */
const vippe = o => simTegn("nf3-vippe", { a: 2, pa: 3, b: 3, pb: 2, ...o });
const EM = [
  ["skraplan", "en skrå flate du kan trille ting opp på", "Et skråplan er en skrå flate. Du løfter litt og litt i stedet for alt på en gang."],
  ["kile", "noe spisst som kan dele eller holde fast", "En kile er spiss i den ene enden. Den presser ting fra hverandre."],
  ["skrue", "et skråplan rullet rundt en stang", "En skrue har gjenger som går rundt og rundt. De trekker skruen innover."],
  ["vektstang", "en stang som vipper på et punkt", "En vektstang vipper. Skyver du langt ute, blir det lettere å løfte."],
  ["trinse", "et hjul med en rille som tauet ligger i", "En trinse er et hjul med tau rundt. Du drar ned, og lasta går opp."],
  ["hjul", "en rund ting som snurrer på en stang", "Et hjul snurrer rundt en aksling. Da triller det i stedet for å skrape."]
];
// Ting fra hverdagen: kurvnummer i EM-rekkefølgen # ting # hvorfor # bilde
const EMT = R(`0 # en rullestolrampe # Rampa er skrå, så hjulene kan trille opp. # ♿
0 # ei sklie # Sklia er en skrå flate.
0 # en vei som går i svinger opp et fjell # Svingene gjør at veien blir mindre bratt. # ⛰️
0 # en planke opp i varebilen # Det er lettere å skyve skrått enn å løfte rett opp. # 🚚
1 # ei øks # Øksa er spiss og presser veden fra hverandre.
1 # en dørstopper # Den spisse enden klemmes under døra. # 🚪
1 # en kniv # Eggen på kniven er en tynn kile. # 🔪
1 # fortennene dine # De er tynne og skarpe nederst og deler maten. # 🦷
2 # et syltetøylokk du vrir på # Lokket har gjenger inni. # 🍯
2 # en lyspære du skrur inn # Nederst på pæra er det gjenger. # 💡
2 # korken på en brusflaske # Korken har gjenger som går rundt. # 🍾
3 # ei dumphuske # Dumphuska vipper på midten. # ⚖️
3 # en flaskeåpner # Du løfter i enden, og den andre enden vipper av korken. # 🍾
3 # et spett som vipper opp en stein # Du trykker langt ute, og steinen løftes.
4 # flaggstanga der du drar flagget opp # Tauet går over et lite hjul på toppen. # 🚩
4 # heisekrana med tau og krok # Tauet går over hjul øverst i krana. # 🏗️
5 # et skateboard # Under brettet er det hjul på akslinger. # 🛹
5 # en barnevogn # Fire hjul på akslinger gjør at vogna triller. # 👶
5 # en koffert som triller # Små hjul gjør at du slipper å bære. # 🧳`).map(([k, t, h, e]) => ({ k: +k, t, h, e }));
const EMN = EM.map(x => navn("enkelmaskiner", x[0])), EMB = ["skråplanet", "kilen", "skruen", "vektstanga", "trinsa", "hjul og aksling"];
const VQ = lesQ(`1 # Hva er en maskin? # Noe som gjør arbeidet lettere # Noe som alltid går på strøm|Noe som bare finnes på fabrikker|Noe som må ha en datamaskin inni # En rampe og et hjul er også maskiner. De gjør det lettere å flytte ting. # Trenger en rampe strøm? # @em
1 # Du skal få en tung kasse opp i en bil. Hva er lettest? # Trille den opp en rampe # Løfte den rett opp med armene|Kaste den opp i en stor bue|Dytte den rett inn i hjulet # Rampa er et skråplan. Du løfter litt om gangen. # Hvilken enkel maskin er skrå? # 📦
1 # Hvorfor har kofferten hjul? # Da triller den lett bortover # Da blir den tyngre å stjele|Da får det plass mer klær i den|Da blir den varmere inni # Hjulene gjør at kofferten triller og ikke skraper mot gulvet. # Hva er tyngst: å dra eller å trille? # 🧳
1 # Du og en voksen sitter på hver deres ende av ei dumphuske. Hvem kommer nederst? # Den voksne # Du|Ingen av dere|Dere kommer like høyt # Den voksne er tyngst. Den tyngste siden går ned når begge sitter like langt fra midten. # Hva skjer med den tunge siden?
2 # Hva heter punktet som dumphuska vipper på? # Vippepunktet # Endepunktet|Startpunktet|Minuspunktet # Vippepunktet er midt på dumphuska. Det kalles også dreiepunkt. # Hva gjør dumphuska der? # @vip
2 # Hvorfor går veien opp fjellet i svinger? # Da blir den mindre bratt # Da blir den fortere å bygge|Da blir fjellet litt lavere|Da slipper bilene å bremse # En lang, slak vei er et skråplan. Bilen trenger mindre kraft, men må kjøre lenger. # Hva hadde skjedd med en vei rett opp? # ⛰️
2 # Hva gjør trinsa øverst på flaggstanga? # Du drar ned, og flagget går opp # Flagget får vind fra alle kanter|Flaggstanga blir litt lenger|Tauet blir tynnere og lettere # Hjulet snur retningen. Å dra ned er lettere enn å klatre opp. # Hvor står du når du heiser flagget? # 🚩
2 # Hva er en skrue laget av? # Et skråplan rullet rundt en stang # To hjul satt sammen med tau|En kile som vipper på midten|Mange små spiker etter hverandre # Følger du gjengene med fingeren, går de skrått oppover og rundt. # Se på rillene. # @skrue
3 # Døra er tung å åpne. Hvor er det lettest å skyve? # Langt fra hengslene # Tett inntil hengslene|Midt på hengslene|Det er helt likt overalt # Døra er en vektstang. Jo lenger fra hengslene du skyver, jo lettere går det. # Prøv selv på ei dør! # 🚪
3 # Den lange rampa er lettere å trille opp enn den korte. Hva må du betale med? # Du må gå lenger # Du må løfte mer på slutten|Du må ha på deg votter|Du må trille mye fortere # Du bruker mindre kraft, men veien er lengre. Slik er det med alle enkle maskiner. # Sammenlign lengden på rampene.
3 # Hvilke enkle maskiner finner du på en sykkel? # Hjul og skruer # Bare et skråplan|Ingen, for den har ikke motor|Bare en stor kile # Sykkelen har hjul på akslinger, skruer som holder delene sammen, og bremsehåndtak som er vektstenger. # Se på det som snurrer og det som holder. # 🚲
3 # Hvor bør den tyngste sitte på dumphuska for at det skal bli balanse? # Nærmere midten # Lengst ute på enden|Utenfor dumphuska|På samme side som den letteste # Nær midten er det vanskeligere å tippe huska. Derfor må den tyngste sitte der. # Prøv deg fram i modellen. # @vip
3 # Hvorfor er spaden god å grave med? # Bladet er en kile, og skaftet er en vektstang # Bladet er en trinse, og skaftet er et tau|Den har motor inni skaftet|Den er laget av samme stoff som jorda # Den tynne eggen skjærer ned i jorda, og skaftet gjør det lettere å vippe jorda opp. # Hvilke to deler har spaden?
4 # Saksa har to enkle maskiner. Hvilke? # Vektstang og kile # Trinse og skrue|Skråplan og hjul|Hjul og trinse # Håndtakene vipper om skruen i midten, og de skarpe bladene er kiler. # Hva vipper, og hva skjærer? # ✂️
4 # Hvor på saksa er det lettest å klippe noe hardt? # Nær skruen i midten # Helt ytterst på spissen|Det er like tungt overalt|På utsiden av bladet # Hånda di er langt fra skruen, og papiret er tett ved den. Da blir kraften i saksa størst. # Hvor kommer papiret tettest på vippepunktet? # ✂️
4 # Hva skjer hvis hjulene på vogna ikke kan snurre rundt? # Vogna skraper mot bakken # Vogna triller bare fortere|Vogna blir lettere å dra|Vogna begynner å fly litt # Hjulet virker bare når det kan snurre på akslingen. Alle delene må virke sammen. # Hva er jobben til hjulet? # 👶
4 # Hvorfor smører vi akslingen på en sykkel med olje? # Da snurrer hjulet lettere # Da blir sykkelen finere i fargen|Da punkterer ikke hjulet|Da får sykkelen nye gir # Olja gjør at delene glir lett mot hverandre. # Hva skjer når tørre deler gnis mot hverandre? # 🚲
4 # Nora sitter 2 meter fra midten av dumphuska. Broren er like tung. Hvor må han sitte for at det skal bli balanse? # 2 meter fra midten # 1 meter fra midten|4 meter fra midten|Midt på dumphuska # Er de like tunge, må de sitte like langt unna midten. # De er like tunge. Hva må også være likt?
5 # De som bygde pyramidene, hadde ikke motorer. Hva kan ha hjulpet dem med de tunge steinene? # Ramper og tau # Batterier og lamper|Lastebiler og kraner med motor|Magneter og ballonger # Forskere har funnet spor av ramper. Med skråplan og mange folk kan man flytte svært tunge ting. # Hvilke maskiner trenger ikke strøm? # 🐪
5 # Du skal flytte en stor stein i hagen, og du har en lang og en kort planke. Hvilken velger du som vektstang? # Den lange, for da får du mer kraft # Den korte, for den er lettere å bære|Den korte, for den er finere å se på|Ingen, for planker er ikke maskiner # Jo lenger ute du trykker, jo lettere løfter du. # Hva skjer langt ute på dumphuska?
5 # To elever bygger hver sin katapult av en skje. Emil legger vippepunktet midt på. Maja legger det nær ballen. Hva må de gjøre for å vite hva som er best? # Prøve begge med samme ball # Se hvilken som er finest i fargen|Spørre hvem som er eldst av dem|Prøve med en ulik ball hver gang # Bare vippepunktet skal være ulikt. Ballen må være den samme. # Hva er et rettferdig forsøk?
5 # En bil kan kjøre opp en bratt vei på 1 km eller en slak vei på 3 km. Begge når samme topp. Hva er riktig? # Den slake er lettere, men lengre # Den bratte er både lettest og kortest|Den slake er kortere og tyngre|Veiene er like tunge å kjøre hele tida # Mindre kraft gir lengre vei. Du slipper aldri helt unna. # Hva får du, og hva betaler du? # 🚗`);
FIG["@em"] = () => F.bilde("enkelmaskiner", { alt: "Seks enkle maskiner" });
FIG["@skrue"] = () => F.bilde("skrue", { maks: 260, alt: "En skrue sett fra siden" });
FIG["@vip"] = () => vippe({ a: 3, pa: 4, b: 3, pb: 4 });
const VS = lesS(`1 # Et hjul er en enkel maskin. # Alle maskiner trenger strøm.
1 # En rampe gjør det lettere å få opp tunge ting. # En rampe gjør tunge ting lettere i vekt.
2 # En skrue har gjenger. # En skrue er helt glatt rundt.
2 # Ei øks er en kile. # Ei øks er en trinse.
2 # Ei dumphuske er en vektstang. # Ei dumphuske er et skråplan.
3 # På en slak vei trenger du mindre kraft, men du må gå lenger. # En slak vei er både lettere og kortere enn en bratt vei.
3 # Den tyngste må sitte nærmest midten for å få balanse. # Den tyngste må sitte lengst ute for å få balanse.
4 # En sykkel er satt sammen av flere enkle maskiner. # En sykkel er bare én enkel maskin.
4 # Er én del ødelagt, kan hele maskinen slutte å virke. # Alle deler på en maskin kan fjernes uten at noe skjer.
5 # Skyver du langt fra vippepunktet, trenger du mindre kraft. # Skyver du tett på vippepunktet, trenger du minst kraft.`);
// Balanse: antall ganger plass er likt på begge sider. Bare ulike sider, så eleven må tenke
const BAL = []; for (let a = 1; a < 7; a++) for (let pa = 1; pa < 7; pa++) for (let b = 1; b < 7; b++) for (let pb = 1; pb < 7; pb++) if (a * pa === b * pb && a !== b) BAL.push({ a, pa, b, pb });
const klosser = n => n === 1 ? "1 kloss" : `${n} klosser`;
// Tekstene når man trykker på de seks maskinene
const ENKLE = {
  skraplan: "En bakke eller ei rampe. Du må gå lenger, men det blir lettere.", kile: "Tykk i den ene enden og tynn i den andre. Ei øks er en kile. Den deler veden i to.", skrue: "Et skråplan som går rundt og rundt en stang. Den holder ting sammen.",
  vektstang: "En stang som vipper, som ei dumphuske. Den hjelper deg å løfte tunge ting.", trinse: "Et hjul med tau over. Du drar ned, og tingen går opp.", hjul: "Et hjul som sitter fast på en stang. Når hjulet snurrer, snurrer stanga også."
};
const MASK = {
  spm: (n, r) => spm(VQ, n, r, "Tenk på en ting du har prøvd selv."),
  sant: (n, r) => sant(VS, n, r, "Tenk på hvordan maskinene hjelper oss."),
  spor: (n, r) => sporO("enkelmaskiner", EM, r, { sp: "Hva heter denne enkle maskinen?", hint: "Er den skrå, spiss, rund, eller vipper den?" }),
  trykk: (n, r) => trykkO("enkelmaskiner", EM, r, { sp: l => n < 3 && r.sjanse(.5) ? `Finn ${EMB[EM.findIndex(x => x[1] === l)]}. Trykk på tegningen.` : `Trykk på maskinen som er ${l}.`, hint: "Se på formen til hver maskin." }),
  ting: (n, r) => { const t = r.av(EMT); return { type: "valg", sp: `Hva slags enkel maskin er ${t.t}?`, fig: t.e ? em(t.e) : undefined, svar: stor1(EMN[t.k]), feil: r.trekk(EMN.filter((_, i) => i !== t.k), 3).map(stor1), hint: "Er den skrå, spiss, rund, eller vipper den?", losning: `${t.h} Derfor er det ${t.k === 5 ? "hjul og aksling" : t.k === 0 ? "et skråplan" : `en ${EMN[t.k]}`}.` }; },
  sorter: (n, r) => { const k = r.trekk(n < 3 ? [0, 3, 5] : [0, 1, 2, 3, 4, 5], n < 3 ? 2 : 3); return sort("Hvilken enkel maskin er det?", k.map(i => stor1(EMN[i])), EMT.filter(t => k.includes(t.k)).map(t => [stor1(t.t), k.indexOf(t.k), t.h]), r, n < 3 ? 5 : 7, "Er den skrå, spiss, rund, eller vipper den?"); },
  par: (n, r) => { const l = []; EMN.forEach((x, i) => l.push([stor1(x), r.av(EMT.filter(t => t.k === i)).t])); return parO("Hvilken ting hører til hvilken enkel maskin?", l, r, n < 3 ? 3 : 4, "Tenk på hva hver maskin gjør."); },
  // Hvilken vei tipper dumphuska?
  tipp: (n, r) => { const lik = r.sjanse(.25), b0 = r.av(BAL); let o; if (n < 3) { const p = r.hel(2, 6), a = r.hel(1, 6); let b = r.hel(1, 6); if (!lik) while (b === a) b = r.hel(1, 6); else b = a; o = { a, b, pa: p, pb: p }; } else if (lik) o = b0; else do o = { a: r.hel(1, 6), pa: r.hel(1, 6), b: r.hel(1, 6), pb: r.hel(1, 6) }; while (o.a * o.pa === o.b * o.pb); const v = o.a * o.pa, h = o.b * o.pb, svar = v === h ? "Den står i balanse" : v > h ? "Den tipper mot venstre" : "Den tipper mot høyre";
    return { type: "valg", sp: `Vi legger ${klosser(o.a)} på plass ${o.pa} til venstre og ${klosser(o.b)} på plass ${o.pb} til høyre. Hva gjør dumphuska?`, fig: vippeTom(), valg: ["Den tipper mot venstre", "Den står i balanse", "Den tipper mot høyre"], svar, hint: n < 3 ? "Begge står like langt fra midten. Hvor er det flest klosser?" : "Gang antall klosser med plassen på hver side.", losning: n < 3 ? `Begge ligger på plass ${o.pa}. ${v === h ? `Det er ${klosser(o.a)} på hver side, så dumphuska står i balanse.` : `Det er flest klosser til ${v > h ? "venstre" : "høyre"}, så den siden går ned.`}` : `Venstre: ${o.a} · ${o.pa} = ${v}. Høyre: ${o.b} · ${o.pb} = ${h}. ${v === h ? "Det er likt, så dumphuska står i balanse." : `${Math.max(v, h)} er størst, så den tipper mot ${v > h ? "venstre" : "høyre"}.`}` }; },
  // Still dumphuska i balanse
  still: (n, r) => { const o = r.av(BAL.filter(x => n < 4 || (x.a !== x.b && x.pa !== x.pb && x.a * x.pa > 5))), m = n < 3 ? "pb" : r.av(["pb", "b"]), feil = r.av([1, 2, 3, 4, 5, 6].filter(x => x !== o[m])); return { type: "sim", sp: m === "pb" ? "Flytt klossene til høyre til dumphuska står i balanse." : "Endre antall klosser til høyre til dumphuska står i balanse.", sim: "nf3-vippe", start: { ...o, [m]: feil }, vis: [m], maal: { vekt: 0 }, riktige: { [m]: o[m] }, hint: m === "pb" ? "Er høyre side for tung, flytter du klossene nærmere midten." : "Er høyre side for tung, tar du bort klosser.", losning: `Venstre side har ${o.a} · ${o.pa} = ${o.a * o.pa}. Høyre side må ha det samme: ${o.b} · ${o.pb} = ${o.b * o.pb}.` }; },
  // Regn ut hva som må til
  regn: (n, r) => { const o = r.av(BAL.filter(x => n > 4 || x.a * x.pa < 13)), m = o.b > 1 && r.sjanse(.6); return { type: "tall", sp: m ? `Dumphuska skal stå i balanse. Vi legger ${klosser(o.a)} på plass ${o.pa} til venstre. Hvor mange klosser må vi legge på plass ${o.pb} til høyre?` : `Dumphuska skal stå i balanse. Vi legger ${klosser(o.a)} på plass ${o.pa} til venstre. Til høyre har vi ${klosser(o.b)}. Hvilken plass må ${o.b === 1 ? "den" : "de"} ligge på?`, fig: vippeTom(), svar: m ? o.b : o.pb, enhet: m ? "klosser" : undefined, foran: m ? undefined : "Plass", hint: "Gang antall klosser med plassen på venstre side. Høyre side må bli like mye.", losning: `Venstre: ${o.a} · ${o.pa} = ${o.a * o.pa}. Høyre: ${o.b} · ${o.pb} = ${o.a * o.pa}. Da er det balanse.` }; }
};
// Dumphuska uten klosser, så figuren ikke røper svaret
const vippeTom = () => simTegn("nf3-vippe", { a: 0, pa: 1, b: 0, pb: 1 }).replace(/<rect x="136" y="6"[\s\S]*?<\/text>/, "").replace(/aria-label="[^"]*"/, 'aria-label="Ei tom dumphuske med plassene 1 til 6 på hver side"');
ferdighet({
  id: "nf3-maskiner", fag: "natur", trinn: 3, kap: "Maskiner og blandinger", navn: "De enkle maskinene", ikon: "⚙️", om: "Ramper, hjul og vektstenger gjør det tunge lettere.",
  forklar: () => [
    { t: "Har du prøvd å løfte noe som var altfor tungt? For lenge siden fant folk på lure triks. Vi kaller dem **enkle maskiner**. De trenger ikke strøm!", f: kort([["📦", "tungt!"], "→", ["💡", "lurt triks"], "→", ["😀", "lettere"]]) },
    { t: "Det finnes **seks** enkle maskiner. **Trykk på dem** og les hva de gjør.", f: F.bilde("enkelmaskiner", { utforsk: ENKLE }) },
    { t: "Et **skråplan** er en skrå flate, som en rampe. Du løfter litt og litt i stedet for alt på en gang. Veien blir lengre, men lettere.", f: F.bilde("enkelmaskiner", { lys: ["skraplan"] }) },
    { t: "En **skrue** er egentlig et skråplan som er rullet rundt en stang! En **kile** er spiss. Den presser ting fra hverandre, slik øksa gjør.", f: F.bilde("skrue", { maks: 300 }) },
    { t: "Ei dumphuske er en **vektstang**. Den vipper på et punkt i midten. **Dra i glideren.** Hvor må de tre røde klossene ligge for at det skal bli balanse?", f: F.sim("nf3-vippe", { a: 2, pa: 6, b: 3, pb: 6 }, { vis: ["pb"] }) },
    { t: "Fant du ut av det? **2 klosser på plass 6** veier like mye på huska som **3 klosser på plass 4**. 2 · 6 = 12, og 3 · 4 = 12. Den tyngste må sitte **nærmere midten**.", f: vippe({ a: 2, pa: 6, b: 3, pb: 4 }) },
    { t: "I en **trinse** går tauet over et hjul. Du drar **ned**, og lasta går **opp**. **Hjul og aksling** gjør at ting triller i stedet for å skrape.", f: F.bilde("trinse", { maks: 330 }) },
    { t: "Store maskiner er satt sammen av mange små. En sykkel har hjul, skruer og vektstenger. Alle delene må virke sammen.", f: F.bilde("sykkel") },
    { t: "**Husk:** En enkel maskin gjør arbeidet lettere, men da må du flytte deg lenger. Du får aldri noe helt gratis!", f: F.bilde("enkelmaskiner", { navn: true }) }
  ],
  oppgave: lag({ 1: ["spm", "spor", "spor", "trykk", "ting", "sorter", "tipp"], 2: ["spm", "trykk", "ting", "sorter", "par", "tipp", "still"], 3: ["spm", "spm", "ting", "sorter", "still", "tipp", "sant"], 4: ["spm", "still", "tipp", "regn", "par", "sant"], 5: ["spm", "regn", "regn", "still", "sant", "tipp"] }, MASK),
  rask: (r) => { const t = r.av(EMT.filter(x => x.t.length < 22)); return { q: stor1(t.t), svar: stor1(EMN[t.k]).replace("Hjul og aksling", "Hjul"), feil: r.trekk(EMN.filter((_, i) => i !== t.k), 3).map(x => stor1(x).replace("Hjul og aksling", "Hjul")) }; }
});

/* ============================== 5. BLANDINGER ============================== */
// Stoff # hva skjer i vann (0 løser seg, 1 flyter, 2 synker) # forklaring
const STOFF = R(`salt # 0 # Saltet løser seg. Du ser det ikke, men vannet smaker salt.
sukker # 0 # Sukkeret løser seg. Du ser det ikke, men vannet blir søtt.
honning # 0 # Honning løser seg når du rører, fordi den er full av sukker.
saft # 0 # Safta blander seg med vannet, så alt får samme farge.
matolje # 1 # Olja blander seg ikke med vann. Den legger seg øverst.
korkbiter # 1 # Kork er lett og flyter øverst.
isbiter # 1 # Is flyter, fordi den er litt lettere enn like mye vann. Seinere smelter den.
barnåler # 1 # Tørre barnåler er lette og flyter en god stund.
sand # 2 # Sanden løser seg ikke. Den synker til bunnen.
småstein # 2 # Stein løser seg ikke. Den synker med en gang.
glasskuler # 2 # Glass løser seg ikke i vann. Kulene synker.
mynter # 2 # Metall løser seg ikke i vann. Myntene synker.`).map(([s, k, h]) => ({ s, k: +k, h }));
const VIRK = ["Løser seg i vannet", "Flyter øverst", "Synker til bunnen"];
// Slik skiller vi: blanding # måte # hvorfor
const SKILL = R(`sand og vann # Hell gjennom et kaffefilter # Vannet går gjennom hullene i filteret, men sanden er for stor.
salt og vann # La vannet fordampe # Vannet blir til damp, og saltet blir liggende igjen.
binders og sand # Bruk en magnet # Bindersene er av stål og henger fast i magneten. Det gjør ikke sanden.
erter og ris # Bruk en sil med store hull # Risen faller gjennom hullene, men ertene er for store.
korkbiter og småstein # Hell oppi vann # Korken flyter, og steinen synker.
spagetti og kokevann # Bruk et dørslag # Vannet renner ut, og spagettien blir igjen.
løv og badevann # Bruk en håv # Vannet renner gjennom håven, og løvet blir igjen.
sukker og vann # La vannet fordampe # Vannet forsvinner ut i lufta, og sukkeret blir igjen.`).map(([b, m, h]) => ({ b, m, h }));
const BQ = lesQ(`1 # Du rører salt i vann til du ikke ser det mer. Hvor er saltet? # Det er fortsatt i vannet # Det er borte for alltid|Det har blitt til luft|Det har gått gjennom glasset # Saltet har løst seg i så små biter at du ikke ser det. Vannet smaker salt. # Hvordan smaker vannet? # 🧂
1 # Hva skjer når du heller matolje i vann? # Olja legger seg øverst # Olja blir borte med en gang|Olja synker og blir liggende|Olja blir til is på toppen # Olje og vann vil ikke blande seg, og olja er lettest. # Tenk på flekkene øverst i suppa.
1 # Hva skjer med sand i et glass vann når du venter litt? # Den synker til bunnen # Den løser seg og blir borte|Den flyter opp til toppen|Den gjør vannet søtt # Sanden er tyngre enn vannet og løser seg ikke. # Tenk på stranda. # 🏖️
1 # Hva må du gjøre for at sukkeret skal bli fortere borte i vannet? # Røre rundt # Holde deg for ørene|Sette glasset helt stille|Ha i enda mer sukker # Når du rører, kommer vannet til overalt. # Hva gjør du med ei skje? # 🥄
1 # Hvilken av disse løser seg i vann? # Sukker # Sand|Stein|Kork # Sukkeret blir borte når du rører, men sand, stein og kork er der fortsatt. # Hva har du rørt ut i vann før? # 🥛
2 # Hva betyr det at noe løser seg i vann? # Det deler seg i så små biter at vi ikke ser det # Det blir til vann og finnes ikke mer|Det blir til en klump nederst i glasset|Det fordamper opp fra glasset med en gang # Bitene er der ennå, men de er altfor små til å se. # Hvordan kan du merke at saltet er der?
2 # Hvor løser sukker seg fortest? # I lunkent vann # I iskaldt vann|I et glass uten vann|I snø fra hagen # I varmere vann går det fortere. # Hvilket vann har mest energi? # 🥄
2 # Hvilken blanding kan du sile med et dørslag? # Spagetti og vann # Salt og vann|Sukker og vann|Saft og vann # Spagettien er for stor for hullene. Det som er løst i vannet, renner rett gjennom. # Hva er stort nok til å stoppe i hullene? # 🍝
2 # Hva slags blanding er saft? # Vann med noe som er løst i det # Vann med noe som ligger på bunnen|Vann med noe som flyter øverst|Bare vann, for den er helt gjennomsiktig # Smak og farge er likt fordelt i hele glasset. # Ser safta lik ut øverst og nederst? # 🧃
3 # Du har saltvann og vil ha saltet tilbake. Hva gjør du? # Lar vannet fordampe # Rører enda mer i glasset|Heller det gjennom et dørslag|Setter glasset i kjøleskapet # Vannet går opp i lufta, men saltet blir igjen i skåla. # Hva kan vannet gjøre som saltet ikke kan? # 🧂
3 # Hvorfor kan ikke et kaffefilter ta saltet ut av saltvann? # Det løste saltet er for smått # Saltet er tyngre enn filteret|Filteret liker ikke salt mat|Saltet flyter over kanten # Bitene av salt er så små at de går rett gjennom sammen med vannet. # Hvor store er bitene når saltet er løst?
3 # Vi strør salt på en isete trapp. Hva skjer? # Isen smelter # Isen blir tykkere og hardere|Saltet blir til snø|Trappa blir grønn # Når salt blandes med is, smelter isen selv om det er litt kaldt. # Hva ser du på fortauet om vinteren? # 🧊
3 # Bakepulver i vann begynner å bruse. Hva er boblene? # En gass # Små sukkerbiter|Varme isbiter|Luft fra skjea # Stoffene i bakepulveret lager gass når de blir våte. Gassen gjør boller luftige. # Hva er inni en boble? # @bak
3 # Du blander maisenna og litt vann i en bolle. Hva er rart med blandingen? # Den er hard når du slår, og rennende når du er rolig # Den er rennende når du slår, og hard når du er rolig|Den er alltid like hard, samme hva du gjør|Den er alltid like tynn som vann, samme hva du gjør # Noen blandinger oppfører seg annerledes enn stoffene hver for seg. Prøv det gjerne hjemme! # Hva skjer når du holder den stille i hånda?
4 # Du blander rød og gul maling. Hva skjer? # Det blir en ny farge: oransje # Det blir en rød og en gul stripe|Malingen blir gjennomsiktig|Malingen blir til vann # De små fargebitene blandes så godt at vi ser en ny farge. # Tenk på fargen på en appelsin. # 🎨
4 # Rosinene i en bolle er blandet i deigen. Hvilken setning er sann? # Du kan plukke dem ut igjen # De har løst seg i deigen|De er blitt til gjær|Du kan ikke se dem # Rosinene er store og hele. De er bare blandet inn. # Kan du se dem? # 🍞
4 # Vannet i fjæra fordamper fra en grop i berget. Hva finner du i gropa etterpå? # Salt # Sukker|Olje|Ingenting # Sjøvann har salt i seg. Vannet fordamper, men saltet blir igjen. # Hva smaker sjøvann? # 🌊
4 # Hvordan vil du skille sand, salt og vann? # Filtrere først, og så la vannet fordampe # La alt fordampe, og så bruke en magnet|Bare røre rundt i lang tid|Bruke et dørslag tre ganger etter hverandre # Filteret tar sanden. Etterpå fordamper vannet, og saltet blir igjen. # Hva kan filteret ta? Hva blir igjen i vannet?
4 # Hva er forskjellen på å smelte og å løse seg? # Is smelter når det blir varmt, salt løser seg i vann # Salt smelter når det blir vått, is løser seg i varme|Det er to ord for akkurat det samme|Alt som smelter, må ha vann rundt seg først # Smelting skjer når det blir varmt nok. For å løse seg må stoffet ha noe å løse seg i. # Trenger isen vann for å smelte? # 🧊
5 # Ali har to glass med like mye vann. Han har 1 skje sukker i det ene og 5 skjeer i det andre. Han rører 10 ganger i begge. Hva tror du skjer? # Glasset med 5 skjeer har sukker igjen på bunnen # Glasset med 1 skje har mest sukker på bunnen|Begge glassene blir helt tomme for vann|Sukkeret i det ene glasset blir til salt # Mye sukker trenger mer røring, og til slutt er det ikke plass til mer. # Hvor er det mest som skal løse seg? # 🥄
5 # Et egg synker i vanlig vann. I vann med mye salt flyter det. Hva kan vi slutte? # Saltvann bærer bedre enn vanlig vann # Egget blir lettere av å ligge i vann|Salt gjør at egget blir større|Egg flyter alltid når vannet er kaldt # Egget er det samme. Bare saltet er nytt, så det må være saltet som gjør forskjellen. # Hva var ulikt i de to glassene? # 🥚
5 # To glass står i vinduet: ett med vann og ett med saltvann. Etter to uker er begge tomme for vann. Hva ser du? # Hvite korn i bare det ene glasset # Hvite korn i begge glassene|Ingenting i noen av glassene|Vann i glasset med salt # Vannet fordampet fra begge. Saltet kan ikke fordampe, så det ble igjen. # Hva kan ikke fordampe? # 🧂
5 # Olje har rent ut i sjøen. Hvorfor kan mannskapet samle den opp fra overflaten? # Olja flyter på vannet # Olja synker til bunnen|Olja løser seg i sjøen|Olja fordamper på et sekund # Olje blander seg ikke med vann og ligger øverst. Derfor kan de bruke lenser som flyter. # Hvor legger olja seg i et glass vann? # 🚢
5 # Hvor blir det av vannet når klærne tørker på snora? # Det blir til usynlig vanndamp i lufta # Det forsvinner og finnes ikke mer|Det trekker inn i klesklypene|Det løser seg i klærne # Vannet fordamper, akkurat som fra ei skål med saltvann. # Hvor blir det av vannet i en sølepytt? # 👕`);
// Bakepulver i vann bruser: eget glass, uten andre stoffer enn vann
FIG["@bak"] = () => F.svg(300, 210, `<rect x="0" y="184" width="300" height="26" rx="6" fill="#d9c4a2"/><path d="M104 66H196L190 186H110Z" fill="#cfe9f7" stroke="#7c93ad" stroke-width="3" stroke-linejoin="round"/><path d="M107 104H193L190 184H110Z" fill="#e9f3fb"/>${[[122, 170, 5], [138, 156, 7], [156, 168, 4], [170, 150, 6], [180, 170, 5], [128, 136, 6], [148, 132, 5], [166, 126, 7], [182, 134, 4], [138, 116, 5]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="#fff" stroke="#8fb4cf" stroke-width="1.6"/>`).join("")}${[[112, 92, 11], [130, 86, 13], [150, 90, 12], [169, 85, 13], [187, 92, 11], [121, 74, 10], [141, 70, 12], [161, 71, 11], [179, 75, 10], [150, 56, 9], [135, 58, 7], [166, 59, 7]].map(([x, y, q]) => `<circle cx="${x}" cy="${y}" r="${q}" fill="#ffffff" stroke="#a9bdd0" stroke-width="2"/>`).join("")}<path d="M214 176q20 10 40 0l36-40" fill="none" stroke="#8b90a8" stroke-width="6" stroke-linecap="round"/><path d="M206 172q22-14 44 0q-8 14-22 14t-22-14z" fill="#d6d9e6" stroke="#6d7088" stroke-width="2"/><path d="M212 170q16-16 32 0z" fill="#fff" stroke="#a9adc2" stroke-width="1.6"/>`, { alt: "Et glass som bruser og skummer", maks: 300 });
const BS = lesS(`1 # Sukker løser seg i vann. # Sand løser seg i vann.
1 # Olje flyter på vann. # Olje synker i vann.
2 # Saltet er fortsatt i vannet selv om du ikke ser det. # Saltet er borte når du ikke ser det lenger.
2 # Røring gjør at sukker løser seg fortere. # Røring gjør at stein løser seg fortere.
3 # Sand og vann kan skilles med et filter. # Salt og vann kan skilles med et dørslag.
3 # Når saltvann fordamper, blir saltet igjen. # Når saltvann fordamper, forsvinner saltet også.
3 # Salt får is til å smelte. # Salt får is til å bli tykkere.
4 # Noen blandinger kan skilles med en magnet. # Alle blandinger kan skilles med en magnet.
4 # Is smelter når det blir varmt nok. # Is løser seg bare hvis du har salt og sukker i.
5 # Det går en grense for hvor mye sukker som kan løse seg i et glass vann. # Du kan løse så mye sukker du vil i et glass vann.`);
const BL = [["losning", "saft som er helt blandet med vannet", "Safta er løst i vannet. Glasset er likt øverst og nederst."], ["olje", "to stoffer som ikke vil blande seg, og der det ene ligger øverst", "Olja er lettere enn vannet og legger seg øverst."], ["grus", "noe som har sunket til bunnen", "Sand og stein løser seg ikke. De synker til bunnen."]];
const FLY = R(`badeand # 1 # Badeanda
korkpropp # 1 # Korken
trepinne # 1 # Trepinnen
eple # 1 # Eplet
stein # 0 # Steinen
spiker # 0 # Spikeren
glasskule # 0 # Glasskula
nokkel # 0 # Nøkkelen`).map(([k, f, b]) => [k, +f, b]);
const BLAND = {
  spm: (n, r) => spm(BQ, n, r, "Se for deg glasset med vann."),
  sant: (n, r) => sant(BS, n, r, "Tenk på noe du har prøvd med vann."),
  virk: (n, r) => { const s = r.av(STOFF); return { type: "valg", sp: `Du har ${s.s} i et glass vann og rører. Hva skjer?`, fig: F.utstyr("begerglass", { b: 150 }), valg: VIRK, svar: VIRK[s.k], hint: "Se for deg glasset etter at du har ventet litt.", losning: s.h }; },
  sorter: (n, r) => sort("Hva skjer i et glass vann?", VIRK, STOFF.map(s => [stor1(s.s), s.k, s.h]), r, n < 3 ? 5 : 8, "Hva blir borte? Hva er lett? Hva er tungt?"),
  trykk: (n, r) => trykkO("blanding", BL, r, { sp: l => `Trykk på glasset med ${l}.`, hint: "Se øverst og nederst i hvert glass." }),
  flyt: (n, r) => { const m = r.hel(0, 1), l = FLY.filter(x => x[1] === m), k = r.av(l), f = r.trekk(FLY.filter(x => x[1] !== m), 3); return { type: "trykk", sp: `Trykk på noe som ${m ? "flyter" : "har sunket"}.`, bilde: "flytsynk", svar: k[0], blant: r.bland([k, ...f]).map(x => x[0]), hint: m ? "Se helt øverst i vannet." : "Se på bunnen.", losning: `${k[2]} ${m ? "flyter" : "synker"}. De andre du kunne velge, ${m ? "synker" : "flyter"}.` }; },
  // Modellen: hva kan bli borte, og hvor fort?
  still: (n, r) => { if (n < 4) { const m = r.av([["løser seg helt", { igjen: 0 }, "sukker", "Bare salt og sukker løser seg. Da må du røre til alt er borte."], ["legger seg øverst", { topp: 1 }, "olje", "Matolja er lettere enn vannet, så den legger seg øverst."], ["ikke løser seg, og som synker", { bunn: 1 }, r.av(["sand", "grus"]), "Sand og småstein løser seg ikke. De synker til bunnen."]]), s0 = { sukker: "sand", olje: "salt", sand: "sukker", grus: "olje" }[m[2]]; return { type: "sim", sp: `Finn et stoff som ${m[0]} i vannet.`, sim: "nf3-glass", start: { stoff: s0, ror: 0, vann: r.av(["kaldt", "varmt"]) }, maal: m[1], riktige: { stoff: m[2], ror: 10 }, hint: "Velg et stoff, og rør mange ganger. Se hva som skjer.", losning: m[3] }; }
    const s = r.av(["salt", "sukker"]), v = r.hel(4, 7); return { type: "sim", sp: `Få alt ${s}et til å løse seg, men rør bare ${v} ganger.`, sim: "nf3-glass", start: { stoff: s, vann: "kaldt", ror: v }, vis: ["vann", "ror"], maal: { igjen: 0, ror: v }, riktige: { vann: "varmt", ror: v }, hint: "Hva kan du endre når du ikke får røre mer?", losning: `I kaldt vann må du røre 8 ganger. I lunkent vann holder det med 4. Derfor er ${v} ganger nok i lunkent vann.` }; },
  skill: (n, r) => { const s = r.av(SKILL), f = [...new Set(SKILL.map(x => x.m))].filter(m => m !== s.m && !(/sil|dørslag|filter|håv/.test(m) && /sil|dørslag|filter|håv/.test(s.m)) && !(/sil|dørslag|filter|håv/.test(m) && /korkbiter|binders/.test(s.b)) && !(/fordampe/.test(m) && /løv|spagetti|sand og vann/.test(s.b))); return { type: "valg", sp: `Hvordan kan du skille ${s.b}?`, svar: s.m, feil: r.trekk(f, 3), hint: "Hva er forskjellen på de to? Størrelse, vekt, eller om det kan fordampe?", losning: s.h }; },
  skillpar: (n, r) => { const l = []; for (const x of r.bland(SKILL)) if (!l.some(y => y[1] === x.m || (/sil|dørslag|filter|håv/.test(y[1]) && /sil|dørslag|filter|håv/.test(x.m)))) l.push([stor1(x.b), x.m]); return parO("Hvordan skiller du blandingene?", l, r, n < 5 ? 3 : 4, "Hva er forskjellen på de to tingene i blandingen?"); },
  rekke: (n, r) => rekkeO("", [["Slik får du saltet ut av saltvann. Sett i rekkefølge.", ["Hell saltvann i ei vid skål", "Sett skåla i et varmt vindu", "Vannet fordamper sakte", "Hvite saltkorn ligger igjen"]], ["Sand og salt er blandet. Sett i rekkefølge.", ["Hell vann på blandingen", "Rør til saltet har løst seg", "Hell alt gjennom et filter, så sanden blir igjen", "La vannet fordampe, så saltet blir igjen"]], ["Lag saft. Sett i rekkefølge.", ["Hell litt saft i et tomt glass", "Fyll på med vann oppå safta", "Rør rundt", "Smak, og se at fargen er lik overalt"]], ["Hva skjer med sukkerbiten? Sett i rekkefølge.", ["Hele sukkerbiten ligger på bunnen", "Kantene på biten blir runde", "Bare små korn er igjen", "Du ser ikke sukkeret mer"]]], r, "Hva må være gjort før det neste kan skje?"),
  // Forsøk med tall: hvor mange ganger måtte vi røre?
  data: (n, r) => { const a = r.hel(8, 14) * 2, b = a - r.hel(3, 5) * 2, c = b - r.hel(1, 2) * 2 - 2 > 0 ? b - r.hel(1, 2) * 2 : 2, q = r.hel(0, 2), S = r.av(["Sukkeret", "Saltet"]); const T0 = F.tabell([["Vannet", "Så mange ganger måtte vi røre"], ["iskaldt", a], ["lunkent", b], ["varmt", c]]); return q === 0 ? { type: "tall", sp: `${S} skulle løse seg. Hvor mange færre ganger måtte vi røre i det varme vannet enn i det iskalde?`, fig: T0, svar: a - c, enhet: "ganger", hint: "Finn de to tallene, og regn ut forskjellen.", losning: `${a} − ${c} = ${a - c}. Vi måtte røre ${a - c} færre ganger i det varme vannet.` } : q === 1 ? { type: "valg", sp: `Hva viser forsøket med ${S === "Saltet" ? "salt" : "sukker"}?`, fig: T0, svar: "Det løser seg fortest i varmt vann", feil: ["Det løser seg fortest i iskaldt vann", "Det løser seg like fort i alt vann", "Det løser seg aldri uansett hva vi gjør"], hint: "Hvor måtte vi røre minst?", losning: `I varmt vann holdt det med ${c} ganger. I iskaldt vann måtte vi røre ${a} ganger.` } : { type: "valg", sp: `Hva måtte være likt i dette forsøket?`, fig: T0, svar: r.av([`Hvor mye ${S === "Saltet" ? "salt" : "sukker"} vi hadde i`, "Hvor mye vann det var i glassene"]), feil: ["Hvor varmt vannet var i glassene", "Hvor mange ganger vi måtte røre", "Hvilket glass som ble først ferdig"], hint: "Bare én ting skal være ulik. Hva var det?", losning: "Vi ville finne ut hva temperaturen gjør. Da må mengden vann og mengden vi har oppi, være like i alle glassene." }; }
};
ferdighet({
  id: "nf3-blandinger", fag: "natur", trinn: 3, kap: "Maskiner og blandinger", navn: "Blande og skille", ikon: "🥛", om: "Hva blir borte i vann, og hvordan får du det tilbake?",
  forklar: () => [
    { t: "Har du laget saft? Du heller litt saft i vann og rører. Snart er alt i glasset likt. Du har laget en **blanding**!", f: F.bilde("blanding", { lys: ["losning"] }) },
    { t: "Rør sukker i vann. Kornene blir mindre og mindre, og så ser du dem ikke mer. Sukkeret har **løst seg**. Det er ikke borte, for vannet smaker søtt!", f: kort([["🥄", "sukker"], "→", ["🌀", "røre"], "→", ["🥛", "usynlig"]]) },
    { t: "Nå kan du prøve selv! **Velg et stoff og rør rundt.** Hva løser seg? Hva synker? Hva legger seg øverst?", f: F.sim("nf3-glass", { stoff: "sukker", ror: 0 }) },
    { t: "**Salt og sukker** løser seg. **Sand og stein** synker til bunnen. **Olje** legger seg øverst, for den er lettere enn vannet og vil ikke blande seg.", f: F.bilde("blanding", { navn: true }) },
    { t: "La du merke til det lunkne vannet? Der løser sukkeret seg **fortere**. Det går også fortere når du **rører**. Slik var tallene i modellen.", f: F.tabell([["Vannet", "Så mange ganger må du røre"], ["kaldt", 8], ["lunkent", 4]]) },
    { t: "Kan vi skille dem igjen? Ja! Sand er for stor til å gå gjennom et **filter**. Vannet renner rett gjennom.", f: F.bilde("filtrering", { lys: ["filterpapir", "rest"], navn: ["filterpapir", "rest"] }) },
    { t: "Men salt som er løst, går rett gjennom filteret. Da må vi la vannet **fordampe**. Sett ei skål med saltvann i vinduet. Etter noen dager er vannet borte, og **saltet ligger igjen**.", f: kort([["🧂", "saltvann"], "→", ["☀️", "varme"], "→", ["🤍", "saltkorn"]]) },
    { t: "Noen stoffer lager noe nytt når de blandes. Bakepulver og vann begynner å **bruse**! Boblene er en gass. Den gjør boller myke og luftige.", f: FIG["@bak"]() },
    { t: "**Husk:** Det som løser seg, er ikke borte. Filter tar det store. Fordamping tar vannet og lar saltet ligge.", f: F.bilde("blanding", { maks: 340 }) }
  ],
  oppgave: lag({ 1: ["spm", "virk", "virk", "sorter", "trykk", "flyt", "still"], 2: ["spm", "spm", "virk", "sorter", "flyt", "still", "sant"], 3: ["spm", "spm", "skill", "still", "sorter", "rekke", "sant"], 4: ["spm", "spm", "skill", "skillpar", "still", "rekke", "sant", "data"], 5: ["spm", "spm", "data", "data", "skillpar", "sant"] }, BLAND)
});


/* ============================== 6. FART ============================== */
// Omtrentlig toppfart. Dyrene orker det bare en kort stund
const FARTDYR = R(`Snegle # 0 # 🐌 # under 1 km i timen
Et menneske som går # 5 # 🚶 # omtrent 5 km i timen
En rolig sykkeltur # 15 # 🚲 # omtrent 15 km i timen
Hare # 70 # 🐇 # omtrent 70 km i timen
Gepard # 100 # 🐆 # omtrent 100 km i timen
Bil på motorvei # 110 # 🚗 # omtrent 110 km i timen
Et raskt tog # 200 # 🚄 # omtrent 200 km i timen
Et rutefly # 800 # ✈️ # omtrent 800 km i timen
En rakett til verdensrommet # 28000 # 🚀 # omtrent 28 000 km i timen`).map(([n, v, e, t]) => ({ n, v: +v, e, t }));
// Gepard og bil på motorvei er for like til å stå i samme oppgave
const fartDyr = (r, m) => { const ut = r.sjanse(.5) ? "Gepard" : "Bil på motorvei"; return r.trekk(FARTDYR.filter(x => x.n !== ut), m).sort((a, b) => a.v - b.v); };
// Løpebane: hvem kom lengst på samme tid? l = [[navn, meter], …]
const LFARGE = ["rod", "bla", "gronn", "oransje"];
const bane = (l, maks, { vis = true } = {}) => { const x0 = 84, w = 272, X = m => x0 + m / maks * w, H = l.length * 44 + 40; let ut = ""; l.forEach(([n, m], i) => { const y = 8 + i * 44; ut += `<rect x="${x0 - 6}" y="${y}" width="${w + 12}" height="36" rx="6" fill="${i % 2 ? "#d9825f" : "#cf7450"}"/><path d="M${x0} ${y + 18}H${rd(X(m))}" stroke="#fff" stroke-width="3" stroke-dasharray="3 7" stroke-linecap="round" opacity=".8"/>` + F.tx(x0 - 14, y + 24, n, { a: "end", s: 15 }) + `<circle cx="${rd(X(m))}" cy="${y + 18}" r="11" fill="${FARGE[LFARGE[i]]}" stroke="#1d1a2f" stroke-width="2.4"/>`; }); const st = maks > 60 ? 20 : maks > 30 ? 10 : maks > 12 ? 5 : 2; for (let m = 0; m <= maks; m += st) ut += F.linje(X(m), H - 30, X(m), H - 22, { b: 2 }) + (vis ? F.tx(X(m), H - 6, m, { s: 14 }) : ""); return F.svg(384, H, ut + F.tx(376, H - 6, "m", { s: 14 }), { alt: "En løpebane med strek for hver løper", maks: 440 }); };
const sek = n => n === 1 ? "1 sekund" : `${n} sekunder`;
const FQ = lesQ(`1 # Hva forteller farten oss? # Hvor langt noe kommer på en viss tid # Hvor tungt noe er når det står stille|Hvor høyt noe er når det flyr|Hvilken farge noe har når det kjører # Går det langt på kort tid, er farten stor. # Tenk på fartsmåleren i en bil.
1 # Hvem har størst fart? # Haren # Sneglen|Meitemarken|Skilpadda # Haren kan løpe omtrent 70 km i timen en kort stund. # Hvem hadde vunnet et kappløp? # 🐇
1 # Hva betyr det at farten er null? # At tingen står stille # At tingen kjører i sirkel|At tingen er veldig lett|At tingen er borte # Den som står stille, kommer ingen vei. # Hvor langt kommer den?
1 # Hva bruker vi til å måle tiden i et kappløp? # Stoppeklokke # Badevekt|Termometer|Kompass # Stoppeklokka viser hvor mange sekunder det tok. # Hva måler sekunder? # @klokke
1 # Hva må du gjøre med sykkelen for at farten skal bli mindre? # Bremse # Trå hardere|Ringe med bjella|Skru på lykta # Når du bremser, går farten ned. # Hva har du på styret? # 🚲
2 # To venner løper 60 meter. Hvem har størst fart? # Den som bruker kortest tid # Den som bruker lengst tid|Den som har de lengste beina|Den som starter først # Når veien er like lang, vinner den som bruker minst tid. # Hvem kommer først i mål?
2 # To biler kjører i 10 sekunder. Hvilken har størst fart? # Den som kommer lengst # Den som kommer kortest|Den som er tyngst|Den som bråker mest # Når tiden er lik, er den som kommer lengst, raskest. # Tiden er lik. Hva er ulikt? # 🚗
2 # Hva betyr skiltet «30»? # Du kan ikke kjøre fortere enn 30 km i timen # Du må kjøre 30 meter før du stopper|Du må vente i 30 minutter ved skiltet|Det er 30 biler på denne veien # Skiltet forteller den største farten som er lov. # Hva måler vi i kilometer i timen? # 🚸
2 # Hva må vi måle for å finne farten? # Avstand og tid # Vekt og høyde|Farge og form|Temperatur og regn # Vi må vite hvor langt det gikk, og hvor lang tid det tok. # To ting: et målebånd og en …
3 # Hva har mest bevegelsesenergi? # En ball som triller fort # Den samme ballen når den triller sakte|Den samme ballen når den ligger stille|Den samme ballen når den ligger i skapet # Jo større fart, jo mer bevegelsesenergi. # Hvilken ball gjør mest skade på et korthus? # ⚽
3 # Hvorfor er det lengre bremselengde når du sykler fort? # Sykkelen har mer energi som må bort # Bremsene virker ikke når det går fort|Sykkelen blir tyngre når det går fort|Hjulene mister alltid grepet i fart # Bremsene må ta bort bevegelsesenergien. Jo mer energi, jo lengre tid og vei trenger de. # Hva har du mer av når farten er stor? # 🚲
3 # Hvorfor er det lave fartsgrenser ved skoler? # Bilene kan stoppe på kortere vei # Bilene bråker mer når de kjører sakte|Bilene blir mye tyngre ved skoler|Bilene kan ikke bremse ved skoler # Med liten fart kan sjåføren stoppe fort hvis et barn kommer ut i veien. # Hva skjer med bremselengden når farten er liten? # 🏫
3 # Hva betyr «5 meter i sekundet»? # At du kommer 5 meter for hvert sekund # At du bruker 5 sekunder på hver meter|At du har løpt i 5 minutter|At banen er 5 meter lang # Etter 2 sekunder er du kommet 10 meter, etter 3 sekunder 15 meter. # Hvor langt på ett sekund?
4 # Geparden kan løpe over 100 km i timen. Hvorfor blir ikke alltid byttet tatt? # Geparden orker farten bare en kort stund # Geparden løper alltid i feil retning|Byttet er alltid raskere enn geparden|Geparden må stoppe ved rødt lys # Den som kan løpe lenge, kan slippe unna. Toppfart varer kort. # Orker du å løpe så fort du kan, lenge? # 🐆
4 # Bussen kjørte 40 km på en time. Kjørte den like fort hele tida? # Nei, den stoppet nok og kjørte fortere innimellom # Ja, ellers hadde den kjørt 40 mil på en time|Ja, for busser har bare én fart|Nei, for busser kan ikke kjøre i en hel time # 40 km i timen er farten i gjennomsnitt. Bussen har stoppet ved holdeplasser. # Hva gjør en buss på holdeplassen? # 🚌
4 # Hvilken setning forteller mest om hvor fort Omar løp? # Han løp 60 meter på 12 sekunder # Han løp 60 meter helt til mål|Han løp i 12 sekunder før han stoppet|Han løp så fort han bare kunne # Vi trenger både lengden og tiden. # Hvor mange tall trenger du? # 🏃
4 # Du sykler ned en bakke uten å trå. Hvorfor blir farten større? # Høyden gir deg energi på vei ned # Sykkelen blir lettere nederst|Vinden dytter alltid nedover|Hjulene blir større av bakken # Øverst har du energi fordi du er høyt oppe. Den blir til bevegelsesenergi. # Hvor kom energien fra da du syklet opp? # 🚲
5 # Lyn og torden skjer samtidig. Hvorfor ser vi lynet først? # Lys går mye fortere enn lyd # Lynet er nærmere enn tordenen|Ørene våre er tregere enn øynene|Tordenen venter på at lynet er ferdig # Lyset er hos oss nesten med en gang. Lyden bruker omtrent 3 sekunder på én kilometer. # Hvem vinner et kappløp: lys eller lyd? # ⛈️
5 # Du ser et lyn og teller 6 sekunder før det tordner. Lyden bruker 3 sekunder på hver kilometer. Hvor langt unna er lynet? # 2 km # 6 km|18 km|9 km # 6 : 3 = 2. Lynet er omtrent 2 km unna. # Hvor mange ganger går 3 opp i 6? # ⛈️
5 # Haren sov, og skilpadda gikk sakte hele veien. Skilpadda vant. Hva kan vi lære om fart? # Hele tiden teller, også pausene # Skilpadder er raskere enn harer|Den som sover, har størst fart|Bare den største farten teller # Haren hadde størst toppfart, men brukte lengst tid til sammen. # Hvor lang tid brukte haren med søvnen? # 🐢
5 # To grupper måler farten til den samme lekebilen, men får ulike svar. Hva kan være grunnen? # De startet ikke klokka på samme måte # Bilen var eldre i den ene gruppa|Farten til en bil kan ikke måles|Den ene gruppa var flinkere å tegne # Det er vanskelig å trykke akkurat i tide. Derfor måler vi flere ganger. # Hva er vanskelig når du bruker stoppeklokke? # @klokke`);
FIG["@klokke"] = () => F.maaler("stoppeklokke", 8);
const FS = lesS(`1 # En ting som står stille, har ingen fart. # En ting som står stille, har stor fart.
1 # Den som kommer først i mål, har brukt kortest tid. # Den som kommer først i mål, har brukt lengst tid.
2 # For å finne farten må vi måle både lengde og tid. # For å finne farten holder det å måle vekta.
2 # Vi kan måle fart i kilometer i timen. # Vi kan måle fart i kilo og gram.
3 # Stor fart gir mer bevegelsesenergi. # Stor fart gir mindre bevegelsesenergi.
3 # Jo fortere du sykler, jo lenger må du bremse. # Du stopper like fort uansett hvor fort du sykler.
4 # En bil kan ha ulik fart i løpet av en tur. # En bil har alltid den samme farten hele turen.
4 # Kommer to like langt på like lang tid, har de hatt samme fart i snitt. # Den største har alltid hatt størst fart.
5 # Lys går mye fortere enn lyd. # Lyd går mye fortere enn lys.
5 # En målt tid kan bli litt feil når vi trykker på klokka for sent. # En stoppeklokke viser alltid riktig, uansett når vi trykker.`);
const FART = {
  spm: (n, r) => spm(FQ, n, r, "Tenk på hvor langt og hvor lang tid."),
  sant: (n, r) => sant(FS, n, r, "Tenk på et kappløp."),
  rekke: (n, r) => { const l = fartDyr(r, n < 3 ? 4 : 5); return { type: "rekke", sp: "Sett dem i rekkefølge fra tregest til raskest.", svar: l.map(x => x.n), hint: "Hvem hadde kommet sist i et kappløp?", losning: l.map(x => `${x.n}: ${x.t}.`).join("\n") }; },
  raskest: (n, r) => { const l = fartDyr(r, 4).reverse(), m = r.sjanse(.6); if (!m) l.reverse(); return { type: "valg", sp: `Hva har ${m ? "størst" : "minst"} fart?`, svar: l[0].n, feil: l.slice(1).map(x => x.n), hint: "Se for deg at alle starter samtidig.", losning: l.map(x => `${x.n}: ${x.t}.`).join(" ") }; },
  // Samme tid: hvem har størst fart?
  bane: (n, r) => { const m = n < 3 ? 3 : 4, nv = r.trekk(NAVN, m), brukt = new Set(), l = nv.map(x => { let v; do v = r.hel(2, 12) * 5; while (brukt.has(v)); brukt.add(v); return [x, v]; }), s = [...l].sort((a, b) => b[1] - a[1]), t = r.hel(10, 15), storst = r.sjanse(.6); return r.sjanse(.6) ? { type: "valg", sp: `Alle løp i ${sek(t)}. Prikken viser hvor de kom. Hvem hadde ${storst ? "størst" : "minst"} fart?`, fig: bane(l, 60), svar: (storst ? s[0] : s[m - 1])[0], feil: (storst ? s.slice(1) : s.slice(0, m - 1)).map(x => x[0]), hint: "Alle brukte like lang tid. Da må du se hvor langt de kom.", losning: s.map(x => `${x[0]} kom ${x[1]} m.`).join(" ") + ` Tiden var lik, så ${(storst ? s[0] : s[m - 1])[0]} hadde ${storst ? "størst" : "minst"} fart.` } : { type: "tall", sp: `Alle løp i ${sek(t)}. Hvor langt kom ${s[1][0]}?`, fig: bane(l, 60), svar: s[1][1], enhet: "m", tol: 1, hint: "Finn prikken, og gå rett ned til tallene.", losning: `Prikken til ${s[1][0]} er over ${s[1][1]}. Det er ${s[1][1]} meter.` }; },
  // Samme vei: tabell med tider
  tid: (n, r) => { const nv = r.trekk(NAVN, 4), t = r.trekk([9, 10, 11, 12, 13, 14, 15, 16, 17], 4), i = r.hel(0, 1) ? t.indexOf(Math.min(...t)) : t.indexOf(Math.max(...t)), forst = t[i] === Math.min(...t); return { type: "valg", sp: `Alle løp 60 meter. Hvem hadde ${forst ? "størst" : "minst"} fart?`, fig: F.tabell([["Navn", "Tid"], ...nv.map((x, j) => [x, sek(t[j])])]), svar: nv[i], feil: nv.filter((_, j) => j !== i), hint: "Veien er like lang. Stor fart gir kort tid.", losning: `${nv[i]} brukte ${sek(t[i])}. Det er ${forst ? "kortest" : "lengst"} tid, og da er farten ${forst ? "størst" : "minst"}.`, hvis: { [nv[t.indexOf(forst ? Math.max(...t) : Math.min(...t))]]: forst ? "Pass på! Det største tallet betyr at det tok lengst tid." : "Pass på! Det minste tallet betyr at det gikk fortest." } }; },
  // Regning: meter i sekundet ganger sekunder
  regn: (n, r) => { const v = r.hel(2, n < 4 ? 5 : 10), t = r.hel(2, n < 4 ? 5 : 10), [h, e] = r.av([["Hunden", "løper", 10], ["Sykkelen", "ruller", 7], ["Katten", "løper", 10], ["Hesten", "traver", 10], ["Elgen", "løper", 10], ["Sparkesykkelen", "triller", 4], ["Reinen", "løper", 10]].filter(x => x[2] >= v)), q = n < 4 ? 0 : r.hel(0, 2); return q === 0 ? { type: "tall", sp: `${h} ${e} ${v} meter hvert sekund. Hvor langt kommer den på ${sek(t)}?`, svar: v * t, enhet: "m", hint: `Legg sammen ${v} meter ${t} ganger.`, losning: `${v} · ${t} = ${v * t}. ${h} kommer ${v * t} meter.` } : q === 1 ? { type: "tall", sp: `${h} ${e} ${v * t} meter på ${sek(t)}. Hvor mange meter blir det hvert sekund?`, svar: v, enhet: "m", hint: `Del ${v * t} meter likt på ${sek(t)}.`, losning: `${v * t} : ${t} = ${v}. Farten er ${v} meter i sekundet.` } : { type: "tall", sp: `${h} ${e} ${v} meter hvert sekund. Hvor mange sekunder bruker den på ${v * t} meter?`, svar: t, enhet: "s", hint: `Hvor mange ganger går ${v} opp i ${v * t}?`, losning: `${v * t} : ${v} = ${t}. Den bruker ${sek(t)}.` }; },
  // Modellen: kappløp over 60 meter
  still: (n, r) => { const q = n < 4 ? r.hel(0, 1) : 2; if (q < 2) { const a = r.hel(3, 7), foran = q === 0, b = foran ? a + r.hel(1, 3) : a - r.hel(1, 2), s = r.hel(1, 10); let s0 = foran ? r.hel(1, a) : r.hel(a, 10); return { type: "sim", sp: foran ? "Still inn farten til den blå løperen, slik at den blå kommer først i mål." : "Still inn farten til den blå løperen, slik at den røde kommer først i mål.", sim: "kapplop", start: { a, b: s0 }, vis: ["b"], maal: foran ? { tidb: [0, 60 / a - .01] } : { tidb: [60 / a + .01, 100] }, riktige: { b }, hint: "Den med størst fart kommer først.", losning: `Den røde løper ${a} meter i sekundet. Den blå må løpe ${foran ? "fortere" : "saktere"}, for eksempel ${b} meter i sekundet.` }; }
    const t = r.av([6, 10, 12, 15, 20, 30]), v = 60 / t; return { type: "sim", sp: `Banen er 60 meter. Still inn farten slik at den blå bruker ${t} sekunder.`, sim: "kapplop", start: { a: r.hel(1, 10), b: r.av([1, 7, 8, 9]) }, vis: ["b"], maal: { tidb: [t - .01, t + .01] }, riktige: { b: v }, hint: `Hvor mange meter må den løpe hvert sekund for å klare 60 meter på ${t} sekunder?`, losning: `60 : ${t} = ${v}. Den blå må løpe ${v} meter i sekundet.` }; },
  // Fart og bremselengde
  brems: (n, r) => { const v = r.trekk([5, 10, 15, 20, 25, 30], 3).sort((a, b) => a - b), q = r.sjanse(.5); return q ? { type: "valg", sp: "Den samme sykkelen bremser tre ganger. Når bruker den lengst vei på å stoppe?", svar: `Når den kommer i ${v[2]} km i timen`, feil: [`Når den kommer i ${v[0]} km i timen`, `Når den kommer i ${v[1]} km i timen`, "Det er like langt hver gang"], fig: em("🚲"), hint: "Når har sykkelen mest bevegelsesenergi?", losning: `Størst fart gir mest energi som må bremses bort. ${v[2]} km i timen er størst.` } : { type: "rekke", sp: "En sykkel bremser fra tre ulike farter. Sett dem i rekkefølge fra kortest til lengst bremselengde.", svar: v.map(x => `${x} km i timen`), hint: "Liten fart gir kort bremselengde.", losning: `Jo større fart, jo lengre vei trenger sykkelen: ${v.join(", ")} km i timen.` }; }
};
ferdighet({
  id: "nf3-fart", fag: "natur", trinn: 3, kap: "Fart, temperatur og energi", navn: "Fort og sakte", ikon: "🏃", om: "Hvor langt kommer du på ett sekund?",
  forklar: () => [
    { t: "Hvem er raskest: haren eller sneglen? Det vet du! Men **hvor mye** raskere er haren? Da må vi måle **fart**.", f: kort([["🐌", "snegle"], ["🚶", "går"], ["🐇", "hare"]]) },
    { t: "**Fart** er hvor **langt** du kommer på en viss **tid**. Derfor trenger vi to ting: et **målebånd** og ei **klokke**.", f: kort([["📏", "hvor langt"], ["⏱️", "hvor lang tid"]]) },
    { t: "Her løp alle i **10 sekunder**. Tiden var lik. Da er den som kom **lengst**, raskest.", f: bane([["Nora", 50], ["Ali", 35], ["Ida", 45]], 60) },
    { t: "Her løp alle **60 meter**. Veien var lik. Da er den som brukte **kortest tid**, raskest. Pass på: det minste tallet vinner!", f: F.tabell([["Navn", "Tid"], ["Emil", "14 sekunder"], ["{rod:Leah}", "{rod:11 sekunder}"], ["Omar", "13 sekunder"]]) },
    { t: "Prøv kappløpet! **Endre farten** til den blå løperen. Hvem kommer først i mål? 4 m/s betyr 4 meter hvert sekund.", f: F.sim("kapplop", { a: 4, b: 5 }) },
    { t: "«3 meter i sekundet» betyr **3 meter for hvert sekund**. Etter 4 sekunder: 3 + 3 + 3 + 3 = 12 meter. Det er det samme som 4 · 3.", f: F.tabell([["Sekunder", "Meter"], [1, 3], [2, 6], [3, 9], [4, 12]]) },
    { t: "Biler måles i **kilometer i timen**. På skiltet ved skolen står det ofte 30. Fortere er ikke lov.", f: kort([["🚶", "5 km/t"], ["🚲", "15 km/t"], ["🚗", "80 km/t"]]) },
    { t: "Ting i fart har **bevegelsesenergi**. Jo større fart, jo mer energi, og jo **lengre vei** trenger du for å bremse. Derfor må du begynne å bremse i god tid når du sykler!", f: em("🚲") },
    { t: "**Husk:** Langt på kort tid er stor fart. Kort på lang tid er liten fart.", f: kort([["🐆", "stor fart"], ["🐢", "liten fart"]]) }
  ],
  oppgave: lag({ 1: ["spm", "raskest", "raskest", "bane", "rekke", "sant"], 2: ["spm", "bane", "tid", "rekke", "still", "sant"], 3: ["spm", "regn", "tid", "still", "bane", "brems", "sant"], 4: ["spm", "regn", "regn", "still", "brems", "sant"], 5: ["spm", "regn", "regn", "still", "sant"] }, FART)
});

/* ============================== 7. TEMPERATUR ============================== */
const gr = t => `${tall(t)} °C`;
const grad = t => `${Math.abs(t)} ${Math.abs(t) === 1 ? "grad" : "grader"}`;
const termo = t => F.termometer(t, { min: -20, maks: 40, alt: "Et termometer" });
const PASS = R(`en fryser # -18 # Maten holder seg lenge når den er frossen.
et kjøleskap # 4 # Det er kaldt, men maten fryser ikke.
is som begynner å smelte # 0 # Is smelter når det blir varmere enn 0 °C.
et klasserom # 20 # Omtrent 20 °C er vanlig inne.
kroppen din når du er frisk # 37 # Kroppen holder seg på omtrent 37 °C hele tida.
vann som koker # 100 # Vann koker ved 100 °C.
ei varm badestrand om sommeren # 27 # En varm sommerdag kan være rundt 27 °C.`).map(([s, t, h]) => ({ s, t: +t, h }));
const TEQ = lesQ(`1 # Hva måler et termometer? # Hvor varmt eller kaldt det er # Hvor tungt eller lett noe er|Hvor langt det er til skolen|Hvor mye klokka er # Termometeret viser temperaturen i grader. # Hva lurer du på før du kler på deg? # 🌡️
1 # Hva skjer med vann når det blir kaldere enn 0 grader? # Det fryser til is # Det koker og blir til damp|Det blir varmere og varmere|Det blir til sand # Vann fryser ved 0 °C. # Hva ligger på sølepyttene om vinteren? # 🧊
1 # Det er −10 °C ute. Hva bør du ha på deg? # Dress, lue og votter # Shorts og sandaler|T-skjorte og solhatt|Badetøy og håndkle # Minus betyr kuldegrader. Da må du kle deg godt. # Er det over eller under null? # ⛄
1 # Hva betyr minus foran tallet på termometeret? # At det er kaldere enn null # At det er varmere enn null|At termometeret er ødelagt|At det snart blir sommer # −5 °C betyr 5 grader under null. # Hvilken side av null er vi på? # 🌡️
1 # Hva er varmest? # 25 °C # 5 °C|0 °C|−15 °C # Jo høyere opp på termometeret, jo varmere. # Finn det som ligger høyest på termometeret.
2 # Hvilken temperatur er kaldest? # −12 °C # −3 °C|0 °C|5 °C # −12 ligger lengst ned på termometeret. Der er det kaldest. # Hvem er lengst under null?
2 # Du legger ei kald hånd på en varm kopp. Hvilken vei går varmen? # Fra koppen til hånda # Fra hånda til koppen|Fra kulda og inn i koppen|Den står helt stille # Varme går alltid fra det varme til det kalde. # Hva blir varmere, og hva blir kaldere? # ☕
2 # Hva skjer med kakao som står i et kaldt rom? # Den blir like varm som rommet til slutt # Den blir varmere og varmere|Den blir kaldere enn rommet|Den holder seg like varm for alltid # Varmen går fra kakaoen til lufta helt til de er like varme. # Hvor går varmen?
2 # Hvorfor må vi vente litt før vi leser av termometeret? # Det må bli like varmt som det vi måler # Det må få tid til å lade seg opp|Det viser alltid 100 når vi begynner|Det må først ned til null grader # Væsken inni flytter seg sakte. Les av når den står stille. # Hva skjer med den røde streken? # 🌡️
3 # Hvorfor holder ulldressen deg varm? # Den holder på varmen kroppen lager # Den lager varme helt selv|Den slipper inn varm luft fra ute|Den suger opp kulda fra snøen # Ull har mye luft i seg. Lufta gjør at varmen fra kroppen ikke slipper ut så fort. # Er dressen varm når den henger i skapet? # 🧥
3 # Du legger én isbit i en ullvott og én på bordet. Hvilken smelter sist? # Den i votten # Den på bordet|De smelter helt samtidig|Ingen av dem smelter inne # Votten lager ikke varme. Den hindrer varmen i rommet i å komme inn til isen. # Lager votten varme selv? # 🧤
3 # Hva sier vi når temperaturen går fra 3 °C til −4 °C? # Det har blitt kaldere # Det har blitt varmere|Det har blitt mer vind|Det har blitt like varmt # Den røde streken går nedover, forbi null. # Går streken opp eller ned?
3 # Når noe får tilført mer varme, stiger temperaturen. Hva har det fått mer av? # Energi # Vekt|Luft|Farge # Varme er energi som flytter seg. # Hva trenger ovnen for å virke?
4 # Kjøkkenbenken av stål kjennes kaldere enn trebordet, men begge har stått i samme rom. Hvorfor? # Stålet tar varmen raskt fra hånda di # Stålet er alltid under null grader|Trebordet har en ovn inni seg|Det er kaldere luft rundt stål # Et termometer viser det samme på begge. Stål leder varme bedre enn tre. # Hva ville et termometer vist?
4 # Du måler temperaturen i sola og får 34 °C. I værmeldingen står det 22 °C. Hvorfor? # Sola varmet opp termometeret # Værmeldingen må alltid lyve litt|Termometeret viser bare feil tall|Det var for mye vind i målingen # Temperaturen i lufta skal måles i skyggen. # Hva skinte rett på termometeret? # ☀️
4 # Om natta var det −6 °C. Om dagen var det 5 °C. Hva skjedde med isen på sølepyttene? # Den frøs om natta og smeltet om dagen # Den smeltet om natta og frøs om dagen|Den frøs både dag og natt|Den var borte hele døgnet # Under 0 fryser vannet, over 0 smelter isen. # Hvilken side av null er hver av temperaturene? # 🧊
4 # Hvorfor er det luft mellom de to glassene i et vindu? # Lufta slipper varmen sakte gjennom # Lufta lager varme til stua|Lufta gjør glasset lettere å pusse|Lufta gjør at vi ser bedre # Stille luft holder godt på varmen. Det er derfor dun og ull også er varmt. # Hva har ull mye av? # 🏠
5 # To like kopper med varmt vann står på bordet. Den ene har lokk. Etter en time er de 28 °C og 45 °C. Hvilken hadde lokk? # Den som er 45 °C # Den som er 28 °C|Det kan vi ikke vite noe om|Begge må ha hatt lokk på # Lokket holder på varmen, så det vannet er varmest. # Hva gjør et lokk? # ☕
5 # Klassen vil vite hva som holder best på varmen: ull, papir eller plast. Hva må være likt? # Hvor varmt vannet er når de starter # Hvilket stoff de pakker rundt koppen|Hvor varmt vannet er når de er ferdige|Hvem som får vinne til slutt # Bare stoffet rundt skal være ulikt. Alt annet må være likt fra starten. # Hva skal være ulikt?
5 # Klokka 8 er det 4 °C, klokka 10 er det 8 °C og klokka 12 er det 12 °C. Kan vi være sikre på at det er 24 °C klokka 18? # Nei, det blir som regel kaldere om kvelden # Ja, for det øker med 4 grader hver gang|Ja, for temperaturen kan bare øke|Nei, for det kan aldri bli over 20 grader # Et mønster varer ikke alltid. Når sola går ned, blir det kaldere. # Hva skjer med sola om kvelden? # 🌇
5 # Vannet i gryta koker ved 100 °C. Du skrur opp varmen enda mer. Hva skjer med temperaturen i vannet? # Den holder seg på omtrent 100 °C # Den går opp til 200 °C|Den går ned til 50 °C|Den går opp og ned hele tida # Vannet blir ikke varmere, men det blir raskere til damp. Energien går til å lage damp. # Hva blir det mer av når det koker?`);
const TS = lesS(`1 # Vann fryser ved 0 °C. # Vann fryser ved 100 °C.
1 # Et termometer måler temperatur. # Et termometer måler tid.
2 # −10 °C er kaldere enn −2 °C. # −2 °C er kaldere enn −10 °C.
2 # Varme går fra det varme til det kalde. # Kulda går fra det kalde til det varme.
3 # Klær holder på varmen fra kroppen. # Klær lager varme helt av seg selv.
3 # Kroppen er omtrent 37 °C både sommer og vinter. # Kroppen er 37 °C om sommeren og 0 °C om vinteren.
4 # Temperaturen i lufta skal måles i skyggen. # Temperaturen i lufta skal måles midt i sola.
4 # Stål kjennes kaldt fordi det tar varmen raskt fra hånda. # Stål er alltid kaldere enn tre i samme rom.
5 # Kokende vann blir ikke varmere selv om du skrur opp ovnen. # Kokende vann blir varmere jo mer du skrur opp ovnen.`);
// Lave tall trekkes ulikt etter nivå
const trekkT = (n, r) => n === 1 ? r.hel(0, 8) * 5 : n === 2 ? r.hel(-4, 8) * 5 : r.hel(-18, 34);
const TEMP = {
  spm: (n, r) => spm(TEQ, n, r, "Se for deg termometeret."),
  sant: (n, r) => sant(TS, n, r, "Tenk på hva som er over og under null."),
  les: (n, r) => { const t = trekkT(n, r); return n < 3 && r.sjanse(.4) || t < 0 && r.sjanse(.5) ? { type: "valg", sp: "Hvor mange grader viser termometeret?", fig: termo(t), svar: gr(t), feil: [...new Set([-t, t + 10, t - 10, t + 5, t - 5].filter(x => x !== t && Math.abs(x) <= 45))].slice(0, 3).map(gr), hint: t < 0 ? "Streken stopper under 0. Da er det minus." : "Finn toppen av den røde streken.", losning: `Den røde streken stopper på ${tall(t)}. Det er ${grad(t)}${t < 0 ? " under null" : ""}.`, hvis: t ? { [gr(-t)]: t < 0 ? "Se om streken er over eller under 0. Under 0 er det kuldegrader med minus foran." : "Streken er over 0. Da er det ikke minus." } : undefined } : { type: "tall", sp: t < 0 ? "Hvor mange grader under null viser termometeret?" : "Hvor mange grader viser termometeret?", fig: termo(t), svar: Math.abs(t), enhet: "grader", tol: n < 3 ? 0 : 1, hint: n < 3 ? "Finn toppen av den røde streken." : "Hver liten strek er 1 grad.", losning: `Den røde streken stopper på ${tall(t)}. Det er ${grad(t)}${t < 0 ? " under null" : ""}.` }; },
  still: (n, r) => { const t = trekkT(n, r); let s; do s = r.hel(-20, 40); while (Math.abs(s - t) < 6); if (n < 4) return { type: "sim", sp: `Still termometeret på ${gr(t)}.`, sim: "nf3-termometer", start: { t: s }, maal: { t }, riktige: { t }, avlesning: false, hint: t < 0 ? "Minus betyr under null." : "Finn tallet på skalaen først.", losning: t ? `${gr(t)} er ${grad(t)} ${t < 0 ? "under" : "over"} null.` : "Ved 0 °C er vi akkurat på null. Der fryser vann til is." };
    const a = r.hel(-10, 10), d = r.hel(3, 12) * (r.sjanse(.5) ? 1 : -1), b = Math.max(-20, Math.min(40, a + d)), e = b - a; return { type: "sim", sp: `Det er ${gr(a)}. Så blir det ${grad(e)} ${e > 0 ? "varmere" : "kaldere"}. Still termometeret på den nye temperaturen.`, sim: "nf3-termometer", start: { t: a }, maal: { t: b }, riktige: { t: b }, avlesning: false, hint: `Begynn på ${tall(a)}, og tell ${grad(e)} ${e > 0 ? "oppover" : "nedover"}.`, losning: `Fra ${tall(a)} og ${grad(e)} ${e > 0 ? "opp" : "ned"} kommer du til ${tall(b)}. Det er ${gr(b)}.` }; },
  passer: (n, r) => { const p = r.av(PASS); return { type: "valg", sp: `Hvilken temperatur passer til ${p.s}?`, svar: gr(p.t), feil: r.trekk(PASS.filter(x => Math.abs(x.t - p.t) > 10), 3).map(x => gr(x.t)), hint: "Er det kaldere enn null, litt kaldt, varmt eller veldig varmt?", losning: `${p.h} Riktig svar er ${gr(p.t)}.` }; },
  pasparr: (n, r) => { const l = r.bland(PASS); const u = []; for (const x of l) if (!u.some(y => Math.abs(y.t - x.t) < 11)) u.push(x); return parO("Hvilken temperatur hører til?", u.map(x => [stor1(x.s), gr(x.t)]), r, n < 4 ? 3 : 4, "Begynn med det kaldeste og det varmeste."); },
  rekke: (n, r) => { const s = new Set(); while (s.size < (n < 3 ? 4 : 5)) s.add(n === 1 ? r.hel(0, 10) * 3 : r.hel(-18, 25)); const l = [...s].sort((a, b) => a - b), opp = n === 1 || r.sjanse(.6); if (!opp) l.reverse(); return { type: "rekke", sp: `Sett temperaturene i rekkefølge fra ${opp ? "kaldest til varmest" : "varmest til kaldest"}.`, svar: l.map(gr), hint: "Tenk på termometeret. Kaldest er lengst ned.", losning: `${l.map(gr).join(", ")}. ${l.some(x => x < 0) ? "Jo lenger under null, jo kaldere er det." : "Høyere tall er varmere."}` }; },
  diff: (n, r) => { const a = n < 4 ? r.hel(1, 9) : r.hel(-14, -1), b = a + r.hel(3, 15), t = r.sjanse(.5); return { type: "tall", sp: t ? `Klokka 8 var det ${gr(a)}. Klokka 13 var det ${gr(b)}. Hvor mange grader varmere ble det?` : `På dagen var det ${gr(b)}. På natta var det ${gr(a)}. Hvor mange grader kaldere ble det?`, fig: F.termometer(t ? a : b, { min: -20, maks: 40, alt: `Et termometer som viser ${gr(t ? a : b)}` }), svar: b - a, enhet: "grader", hint: a < 0 && b > 0 ? "Tell først til 0, og så videre." : "Tell strekene fra det ene tallet til det andre.", losning: a < 0 && b > 0 ? `Fra ${tall(a)} til 0 er det ${-a}. Fra 0 til ${b} er det ${b}. ${-a} + ${b} = ${b - a} grader.` : `Fra ${tall(a)} til ${tall(b)} er det ${b - a} grader.` }; },
  uke: (n, r) => { const d = ["Mandag", "Tirsdag", "Onsdag", "Torsdag", "Fredag"], s = new Set(); while (s.size < 5) s.add(n < 3 ? r.hel(2, 18) : r.hel(-12, 9)); const l = [...s], q = r.hel(0, n < 3 ? 1 : 2), T0 = F.tabell([["Dag", "Temperatur"], ...d.map((x, i) => [x, gr(l[i])])]); if (q < 2) { const v = q ? Math.max(...l) : Math.min(...l), i = l.indexOf(v); return { type: "valg", sp: `Hvilken dag var ${q ? "varmest" : "kaldest"}?`, fig: T0, svar: d[i], feil: r.trekk(d.filter((_, j) => j !== i), 3), hint: q ? "Finn tallet som er høyest på termometeret." : "Finn tallet som er lengst ned på termometeret.", losning: `${d[i]} var ${q ? "varmest" : "kaldest"} med ${gr(v)}.` }; } const k = l.filter(x => x < 0).length; return { type: "tall", sp: "Hvor mange av dagene var det kuldegrader?", fig: T0, svar: k, enhet: k === 1 ? "dag" : "dager", hint: "Kuldegrader har minus foran.", losning: k ? `Det var minus på ${og(d.filter((_, i) => l[i] < 0).map(x => x.toLowerCase()))}. Det er ${k} ${k === 1 ? "dag" : "dager"}.` : "Ingen av tallene har minus foran. Svaret er 0." }; },
  // Forsøk: hva holder best på varmen?
  forsok: (n, r) => { const st = r.trekk([["ull", "ullsokk"], ["papir", "avispapir"], ["bobleplast", "bobleplast"], ["ingenting", "ingenting"]], 3), t0 = 50, v = r.trekk([24, 28, 31, 35, 38, 41], 3).sort((a, b) => b - a), rang = { ull: 3, bobleplast: 2, papir: 1, ingenting: 0 }, s = [...st].sort((a, b) => rang[b[0]] - rang[a[0]]), m = new Map(s.map((x, i) => [x[1], v[i]])), tab = F.tabell([["Rundt koppen", "Etter 1 time"], ...st.map(x => [stor1(x[1]), gr(m.get(x[1]))])]), q = r.hel(0, 2); return q === 0 ? { type: "valg", sp: `Vannet var ${gr(t0)} i alle koppene da de startet. Hva holdt best på varmen?`, fig: tab, svar: stor1(s[0][1]), feil: s.slice(1).map(x => stor1(x[1])), hint: "Hvilken kopp er fortsatt varmest?", losning: `Koppen med ${s[0][1]} rundt var ${gr(v[0])}. Den var varmest etter en time.` } : { type: "tall", sp: `Vannet var ${gr(t0)} da de startet. Hvor mange grader sank temperaturen i koppen med ${s[q === 1 ? 0 : 2][1]} rundt?`, fig: tab, svar: t0 - v[q === 1 ? 0 : 2], enhet: "grader", hint: `Regn ut forskjellen mellom ${t0} og tallet i tabellen.`, losning: `${t0} − ${v[q === 1 ? 0 : 2]} = ${t0 - v[q === 1 ? 0 : 2]}. Temperaturen sank ${t0 - v[q === 1 ? 0 : 2]} grader.` }; }
};
ferdighet({
  id: "nf3-temperatur", fag: "natur", trinn: 3, kap: "Fart, temperatur og energi", navn: "Varmt og kaldt", ikon: "🌡️", om: "Les av termometeret, også under null.",
  forklar: () => [
    { t: "Trenger du lue i dag? Se på **termometeret**! Det viser **temperaturen**: hvor varmt eller kaldt det er. Vi måler i **grader celsius** og skriver °C.", f: F.termometer(8, { min: -20, maks: 40 }) },
    { t: "Finn toppen av den røde streken. Se rett bort på tallet. Her står den på **20**. Det er 20 °C, omtrent som i klasserommet.", f: F.termometer(20, { min: -20, maks: 40 }) },
    { t: "Ved **0 °C** fryser vann til is. Er det kaldere enn null, skriver vi **minus** foran tallet. −10 °C betyr 10 grader **under** null.", f: F.termometer(-10, { min: -20, maks: 40 }) },
    { t: "**Dra i glideren** og se hva som skjer med snømannen. Når begynner han å smelte?", f: F.sim("nf3-termometer", { t: -8 }) },
    { t: "Her må du passe på: **−12 er kaldere enn −3**, selv om 12 er et større tall enn 3. Jo lenger **ned** på termometeret, jo kaldere.", f: `<div style="display:flex;justify-content:center;gap:10px"><div>${F.termometer(-12, { min: -20, maks: 40 })}</div><div>${F.termometer(-3, { min: -20, maks: 40 })}</div></div>` },
    { t: "Noen temperaturer er gode å kunne:", f: F.tabell([["Hva", "Temperatur"], ["Fryseren", "−18 °C"], ["Is smelter", "0 °C"], ["Kjøleskapet", "4 °C"], ["Kroppen din", "37 °C"], ["Vann koker", "100 °C"]]) },
    { t: "**Varme er energi** som flytter seg. Den går alltid fra det **varme** til det **kalde**. Holder du en isbit, går varmen fra hånda di til isen. Derfor blir hånda kald!", f: kort([["✋", "varm hånd"], "→", ["🧊", "kald is"]]) },
    { t: "Lager en ullgenser varme? **Nei!** Den holder på varmen som **kroppen din** lager. Ull har mye luft i seg, og stille luft slipper varmen sakte ut.", f: em("🧶") },
    { t: "**Husk:** Over null er varmegrader. Under null er kuldegrader med minus foran. Varmen går fra varmt til kaldt.", f: F.termometer(0, { min: -20, maks: 40 }) }
  ],
  oppgave: lag({ 1: ["spm", "les", "les", "still", "passer", "rekke"], 2: ["spm", "les", "still", "passer", "rekke", "uke", "sant"], 3: ["spm", "les", "still", "diff", "rekke", "uke", "pasparr", "sant"], 4: ["spm", "still", "diff", "diff", "uke", "pasparr", "sant"], 5: ["spm", "forsok", "forsok", "still", "diff", "sant"] }, TEMP),
  rask: (r) => { const s = new Set(); while (s.size < 4) s.add(r.hel(-15, 15)); const l = [...s], v = Math.min(...l); return { q: "Hva er kaldest?", svar: gr(v), feil: l.filter(x => x !== v).map(gr) }; }
});

/* ============================== 8. ENERGI ============================== */
FIG["@former"] = () => F.bilde("energiformer", { alt: "Ulike former for energi" });
// Ting # bilde i F.energiting # energien vi får ut # hvor energien kommer fra
const ENT = R(`Ei lampe # lampe # lys og litt varme # strømmen i ledningen
En panelovn # ovn # varme # strømmen i ledningen
En syklist # syklist # bevegelse og varme # maten syklisten har spist
Sola # sola # lys og varme # sola selv
Et bål # baal # lys og varme # veden som brenner`);
// Hva gjør energien? kurv: 0 lys, 1 varme, 2 bevegelse, 3 lyd
const ENT4 = lesT(`0 # Lommelykta skinner # Batteriet gir energi til lyset.
0 # Fullmånen skinner på snøen # Månen sender lyset fra sola videre til oss.
0 # Lyspæra i taket # Strømmen blir til lys.
0 # Lynet lyser opp himmelen # Lynet gir et sterkt lys.
1 # Panelovnen i stua # Strømmen blir til varme.
1 # Strykejernet # Strømmen blir til varme.
1 # Hendene blir varme når du gnir dem # Bevegelsen blir til varme.
1 # Komfyren når vannet skal koke # Strømmen blir til varme.
2 # Du løper i skolegården # Maten gir energi til musklene.
2 # Vinden snurrer vindmølla # Lufta er i bevegelse.
2 # Elva renner nedover # Vannet er i bevegelse.
2 # Ballen triller # Ballen har bevegelsesenergi.
3 # Tromma dunker # Du slår, og det blir lyd.
3 # Hunden bjeffer # Maten gir energi til å lage lyd.
3 # Ringeklokka på sykkelen # Fingeren din gir energi til lyden.
3 # Musikken fra høyttaleren # Strømmen blir til lyd.`);
const EFORM = ["Lys", "Varme", "Bevegelse", "Lyd"];
const KJEDER = [
  ["Sola", "Gresset", "Kua", "Melka", "Deg som drikker"], ["Sola", "Kornet på åkeren", "Brødskiva", "Deg som spiser", "Sykkelen som triller"], ["Sola", "Vannet som fordamper", "Regnet i fjellet", "Elva som renner ned", "Kraftverket som lager strøm", "Lampa i stua"],
  ["Sola", "Bjørka i skogen", "Veden i ovnen", "Varmen i hytta"], ["Sola", "Epletreet", "Eplet", "Deg som løper"], ["Sola", "Blåbærlyngen", "Haren", "Reven"], ["Sola", "Vinden", "Vindmølla", "Strømmen i ledningen", "Ovnen"], ["Sola", "Solcellene på taket", "Batteriet", "Elbilen som kjører"]
];
const EFLOW = R(`Sola # lyser på planten # ☀️ # Lys blir til energi som er lagret i planten # 🌱 # planten
Batteriet # gir strøm til lommelykta # 🔋 # Lagret energi blir til strøm og så til lys # 🔦 # lommelykta
Maten # gir musklene energi # 🍎 # Lagret energi blir til bevegelse og varme # 🏃 # du løper
Veden # brenner i peisen # 🔥 # Lagret energi blir til varme og lys # 🏠 # huset
Elva # snurrer på turbinen # 🌊 # Bevegelse blir til strøm # 💡 # lampa
Vinden # snurrer på vindmølla # 💨 # Bevegelse blir til strøm # 🏠 # huset`).map(([a, g, e, s, m, mt]) => ({ a, g, e, s, m, mt }));
const EQ = lesQ(`1 # Hva trenger du for å løpe? # Energi # En lampe|Et termometer|En stoppeklokke # Energi får ting til å skje. Du får energi fra maten. # Hva får du av å spise? # 🏃
1 # Hvor får kroppen din energien fra? # Maten du spiser # Skoene du har på|Stolen du sitter på|Boka du leser # Det er energi lagret i maten. Musklene bruker den. # Hva mangler du når du er sulten? # 🍞
1 # Hvor får lommelykta energien fra? # Batteriet # Mørket|Knappen|Håndtaket # Det er energi lagret i batteriet. # Hva må du bytte når den ikke lyser? # 🔦
1 # Hva gir jorda lys og varme? # Sola # Månen|Skyene|Havet # Nesten all energien vi bruker, kommer fra sola fra først av. # Hva ser du på himmelen om dagen? # ☀️
1 # Hva skjer når det blir tomt for strøm på nettbrettet? # Det slutter å virke # Det lyser enda sterkere|Det går mye fortere|Det blir lettere å bære # Uten energi skjer det ingenting. # Hva må du gjøre med det? # 🔋
2 # Lampa får strøm. Hva blir strømmen til? # Lys og litt varme # Mat og drikke|Bare mørke|Vann og luft # Energien skifter form. Den blir til lys, og lampa blir også litt varm. # Kjenn på ei lampe som har lyst lenge (med en voksen). # 💡
2 # Hva er energi som er lagret? # Energien i et batteri i skuffen # Energien i lyden fra ei tromme|Energien i lyset fra ei lampe|Energien i vinden som blåser ute # Lagret energi ligger og venter til vi trenger den. # Hva ligger stille, men kan brukes seinere? # 🔋
2 # Hvor kommer det meste av strømmen i Norge fra? # Vann som renner # Bål i skogen|Batterier i skuffen|Månen om natta # Vann fra fjellet snurrer på turbiner i kraftverkene. Vi har også vindkraft og litt solkraft. # Hva har vi mye av i fjellene? # 💧
2 # Du gnir hendene fort mot hverandre. Hva skjer? # De blir varme # De blir kalde|De blir våte|De blir blå # Bevegelsesenergi blir til varme. Prøv selv! # Prøv det nå! # 🙌
3 # Hva mener vi med at energien skifter form? # At den går fra én type til en annen # At den blir borte når vi bruker den|At den blir firkantet eller rund|At den bytter farge om natta # I ei lampe går den fra strøm til lys og varme. # Hva skjer med strømmen i ei lampe?
3 # Hvor blir det av energien når ballen slutter å trille? # Den blir til litt varme i ballen, gulvet og lufta # Den blir borte og finnes ikke mer noe sted|Den går tilbake til foten som sparket ballen|Den blir liggende inni ballen til neste gang # Energi blir aldri helt borte. Den blir til varme vi nesten ikke merker. # Hva skjer når du gnir hendene? # ⚽
3 # Hvorfor er sola først i nesten alle energikjeder? # Plantene bruker sollyset til å vokse # Sola er den eneste som er gul|Sola er nærmest huset vårt|Sola går på batterier vi kan lade # Dyr og mennesker spiser planter, eller dyr som har spist planter. # Hva trenger gresset? # ☀️
3 # Hva får et vindkraftverk til å snurre? # Bevegelsesenergien i lufta # Strømmen fra husene i nærheten|Varmen i bakken under tårnet|Lyden av bladene som slår # Vind er luft i bevegelse. Mølla gjør bevegelsen om til strøm. # Hva er vind?
4 # Eplet, eleven og sykkelen er en energikjede. Hvor kom energien i eplet fra? # Sola # Butikken|Kjøleskapet|Sykkelen # Epletreet brukte sollys til å lage eplet. # Hva trengte epletreet? # 🍎
4 # Vannet i en foss har energi. Når er det mest energi i vannet? # Når fossen er høy og har mye vann # Når fossen er lav og har lite vann|Når elva er frossen og stille|Når det ikke har regnet på lenge # Mye vann som faller langt, kan gjøre mye arbeid. # Hvilken foss ville snurret et hjul best? # 🌊
4 # Hvorfor blir du varm når du løper? # Noe av energien i maten blir til varme # Lufta blir varmere når du løper gjennom den|Skoene lager varme når de treffer bakken|Klærne lager mer varme når du løper # Musklene gjør energien om til både bevegelse og varme. # Hva lager musklene i tillegg til bevegelse? # 🏃
4 # En familie vil bruke mindre strøm. Hva hjelper mest? # Senke varmen litt i rommene # Snu på alle lampeskjermene|Tørke støv av panelovnen|Bytte farge på veggene # Oppvarming bruker mest strøm i de fleste norske hjem. # Hva bruker mest energi: å varme et hus eller å lyse det opp? # 🏠
4 # Noen vil bygge vindmøller på et fjell. Hva er riktig om slike saker? # Det finnes både fordeler og ulemper # Det finnes bare fordeler med dem|Det finnes bare ulemper med dem|Det er ingen som mener noe om dem # Vindkraft gir strøm uten utslipp av klimagasser, men møllene tar plass i naturen. Folk er uenige om hvor de bør stå. # Hva kan være bra? Hva kan være dumt?
5 # Emil slipper en sprettball fra 1 meter. Den spretter ikke helt opp til 1 meter igjen. Hvorfor? # Litt av energien ble til varme og lyd # Ballen ble tyngre da den traff gulvet|Gulvet tok vekk litt av ballen|Ballen glemte hvor høyt den var # Du hører et dunk. Der ble det lyd og litt varme av energien. # Hva hører du når ballen treffer? # 🏀
5 # Hvorfor kan ikke en leke gå for alltid på samme batteri? # Den lagrede energien blir til bevegelse, lyd og varme # Batteriet blir fylt opp av for mye energi til slutt|Energien i batteriet blir borte og finnes ikke mer|Leken blir for varm til å bruke mer energi # Energien blir ikke borte, men den er ikke i batteriet lenger. # Hvor er energien nå? # 🤖
5 # To like isbiter ligger på hver sin tallerken, én svart og én hvit, i sola. Den på den svarte smelter først. Hva er en god forklaring? # Svart tar imot mer av energien fra sola # Hvit er en kaldere farge enn svart|Isbiten på den hvite var mye større|Svarte tallerkener er alltid varme # Mørke ting tar imot mye av lyset og blir varme. Lyse ting kaster mer av lyset tilbake. # Hvilken bil blir varmest i sola?
5 # Hva hadde skjedd med energikjeden sol, gress, hare, rev hvis alt gresset ble borte? # Både haren og reven hadde fått for lite mat # Bare haren hadde fått for lite mat|Bare reven hadde fått for lite mat|Ingen hadde merket det, for de har sola # Alle leddene i kjeden henger sammen. # Hvem får energien sin fra gresset? # 🐇`);
const ES = lesS(`1 # Du får energi fra maten. # Du får energi av å la være å spise.
1 # Et batteri har lagret energi. # Et batteri lager energi av ingenting.
2 # Sola gir oss lys og varme. # Månen lager sitt eget lys.
2 # Det meste av strømmen i Norge kommer fra vannkraft. # Det meste av strømmen i Norge kommer fra batterier.
3 # Energi kan skifte form. # Energi kan aldri skifte form.
3 # Energien blir ikke borte når ballen stopper. # Energien blir borte når ballen stopper.
4 # Når du løper, blir noe av energien til varme. # Når du løper, blir all energien til lyd.
4 # Nesten alle energikjeder begynner med sola. # Nesten alle energikjeder begynner med et batteri.
5 # Vindkraft har både fordeler og ulemper. # Vindkraft har ingen ulemper i det hele tatt.
5 # En ball kan ikke sprette høyere enn der du slapp den. # En ball du slipper, spretter høyere og høyere hver gang.`);
// Tekstene når man trykker på energiformene (tegningens egne er for eldre elever)
const FORMER = {
  str: ["lys og varme fra sola", "Sola sender energi helt hit til jorda."], kjem: ["lagret energi", "Det er energi lagret i bensin, mat og batterier."], elek: ["strøm", "Strømmen går i ledningene og får lampa til å lyse."],
  bev: ["bevegelse", "Alt som er i fart, har energi."], still: ["energi høyt oppe", "Vannet bak demningen ligger høyt. Når det renner ned, kan det snurre på et hjul."], elast: ["energi i en strikk", "En strikk som er strukket, har energi. Slipper du den, skyter den fart."],
  varm: ["varme", "Et bål gir varme. Hendene dine kan også lage varme når du gnir dem."], kjer: ["energi inni sola", "Alt er laget av bitte små deler. Inni dem er det energi. Den får sola til å skinne."], lyd: ["lyd", "Når du hører en lyd, skjelver lufta bitte litt."]
};
const kjedeFig = l => F.flyt(l);
const ENER = {
  spm: (n, r) => spm(EQ, n, r, "Hvor kommer energien fra, og hva blir den til?"),
  sant: (n, r) => sant(ES, n, r, "Tenk på ei lampe, en ball og maten du spiser."),
  sorter: (n, r) => { const k = r.trekk([0, 1, 2, 3], n < 3 ? 2 : n < 4 ? 3 : 4); return sort("Hva slags energi passer best?", k.map(i => EFORM[i]), ENT4.filter(t => k.includes(t[1])).map(t => [t[0], k.indexOf(t[1]), t[2]]), r, n < 3 ? 5 : 8, "Hva kan du se, kjenne eller høre?"); },
  hva: (n, r) => { const t = r.av(ENT4), i = t[1]; return { type: "valg", sp: `${t[0]}. Hva slags energi passer best?`, svar: EFORM[i], feil: EFORM.filter((_, j) => j !== i), hint: "Ser du det, kjenner du det, hører du det, eller flytter noe seg?", losning: `${t[2]} Svaret er ${EFORM[i].toLowerCase()}.` }; },
  ut: (n, r) => { const [ting, id, ut, inn] = r.av(ENT.filter(x => x[1] !== "sola")), q = r.sjanse(.5); return q ? { type: "valg", sp: `${ting}: Hva får vi ut av energien?`, fig: F.energiting(id), svar: stor1(ut), feil: { lampe: ["Bare bevegelse", "Bare lyd", "Mørke og kulde"], ovn: ["Bevegelse", "Kulde", "Lyd"], syklist: ["Bare lyd", "Mat og drikke", "Mørke og kulde"], baal: ["Bare bevegelse", "Ved og papir", "Mørke og kulde"] }[id], hint: "Hva ser og kjenner du når den virker?", losning: `${ting} gir oss ${ut}. Energien kommer fra ${inn}.` } : { type: "valg", sp: `${ting}: Hvor kommer energien fra?`, fig: F.energiting(id), svar: stor1(inn), feil: [...new Set(ENT.map(x => stor1(x[3])))].filter(x => x !== stor1(inn) && x !== "Sola selv").concat("Lufta i rommet", "Gulvet under"  ).slice(0, 3), hint: "Hva hadde skjedd hvis du tok det bort?", losning: `Energien kommer fra ${inn}. Den blir til ${ut}.` }; },
  rekke: (n, r) => { const l = r.av(KJEDER.filter(k => n < 3 ? k.length < 5 : k.length > 3)); return { type: "rekke", sp: "Bygg energikjeden. Hvor starter energien, og hvor ender den?", svar: l, hint: "Nesten alle kjeder starter med sola.", losning: `${l.join(" → ")}. Energien går videre fra ledd til ledd.` }; },
  mangler: (n, r) => { const l = r.av(KJEDER), i = r.hel(1, l.length - 2), passer = { "Brødskiva": /^(Kua|Haren|Melka|Eplet)$/, "Veden i ovnen": /^Ovnen$/ }[l[i]] || /^Deg /, andre = KJEDER.filter(k => k !== l).flat().filter(x => !l.includes(x) && x !== "Sola" && !/Vann|Vind|Regn|Elva|Strøm|Kraft|Batteri|Solcelle|Epletre|Gress|Korn|Bjørk|Lyng|Blåbær|^Deg /i.test(x) && !passer.test(x)); return { type: "valg", sp: "Hva mangler i energikjeden?", fig: kjedeFig(l.map((x, j) => j === i ? "?" : x)), svar: l[i], feil: r.trekk([...new Set(andre)], 3), hint: `Hva kommer mellom «${l[i - 1]}» og «${l[i + 1]}»?`, losning: `${l.join(" → ")}.` }; },
  form: (n, r) => { const e = r.av(EFLOW); return { type: "valg", sp: `${e.a} ${e.g}. Hva skjer med energien?`, fig: kort([[e.e, e.a.toLowerCase()], "→", [e.m, e.mt]]), svar: e.s, feil: r.trekk([...new Set(EFLOW.filter(x => x.s !== e.s).map(x => x.s))], 3), hint: "Hva slags energi er det først, og hva blir det til?", losning: `${e.s}. Energien skifter form, men den blir ikke borte.` }; },
  // Forbruk: regning med tabell
  regn: (n, r) => { const a = r.hel(2, 6) * 10, t = r.hel(2, 5), [h, e] = r.av([["Batteriet i nettbrettet", "minutter"], ["Batteriet i roboten", "minutter"], ["Lommelykta", "minutter"]]), full = a * t, q = r.sjanse(.5); return q ? { type: "tall", sp: `${h} varer i ${full} minutter når det er fullt. Du har brukt det i ${full - a} minutter. Hvor lenge er det igjen?`.replace("Lommelykta varer i", "Batteriet i lommelykta varer i"), svar: a, enhet: "minutter", hint: "Trekk det du har brukt, fra alt det kunne vare.", losning: `${full} − ${full - a} = ${a}. Det er energi igjen til ${a} minutter.` } : { type: "tall", sp: `Et lite solcellepanel lader ei lykt. For hver time med sol lyser lykta i ${a} minutter. Hvor lenge lyser den etter ${t} timer med sol?`, svar: full, enhet: "minutter", hint: `Legg sammen ${a} minutter ${t} ganger.`, losning: `${t} · ${a} = ${full}. Lykta lyser i ${full} minutter.` }; }
};
ferdighet({
  id: "nf3-energi", fag: "natur", trinn: 3, kap: "Fart, temperatur og energi", navn: "Energi får ting til å skje", ikon: "⚡", om: "Fra sola til gresset, kua, melka og deg.",
  forklar: () => [
    { t: "Har du kjent at du blir slapp når du er sulten? Kroppen trenger **energi**! Energi er det som får ting til å **skje**: lyse, varme, bevege seg og lage lyd.", f: kort([["💡", "lys"], ["🔥", "varme"], ["🏃", "bevegelse"], ["🥁", "lyd"]]) },
    { t: "Energi finnes i mange former. **Trykk på bildene** og les om dem.", f: F.bilde("energiformer", { utforsk: FORMER }) },
    { t: "Noe energi er **lagret**. Den ligger og venter. Det er lagret energi i et batteri, i ved og i maten din.", f: kort([["🔋", "batteri"], ["🌲", "ved"], ["🍎", "mat"]]) },
    { t: "Energien kan **skifte form**. I ei lampe blir strømmen til lys og varme. Når du gnir hendene mot hverandre, blir bevegelse til varme. Prøv!", f: kort([["⚡", "strøm"], "→", ["💡", "lys og varme"]]) },
    { t: "Energien går videre fra ledd til ledd. Det kaller vi en **energikjede**. Nesten alle kjeder starter med **sola**.", f: F.energikjede([["sol", "lys fra sola"], ["plante", "lagret i planten"], ["mat", "lagret i maten"], ["syklist", "bevegelse"]]) },
    { t: "Slik lages det meste av strømmen i Norge: Vann renner ned fra fjellet, snurrer på et stort hjul og lager strøm. Det heter **vannkraft**.", f: F.bilde("vannkraftverk") },
    { t: "Blir energien borte når ballen stopper? **Nei!** Den er blitt til litt varme i ballen, gulvet og lufta. Den er bare så spredt at vi ikke merker den.", f: em("⚽") },
    { t: "**Husk:** Energi får ting til å skje. Den kan lagres, og den kan skifte form. Den blir aldri helt borte.", f: F.bilde("energiformer", { maks: 340 }) }
  ],
  oppgave: lag({ 1: ["spm", "hva", "hva", "sorter", "ut", "sant"], 2: ["spm", "sorter", "ut", "rekke", "hva", "sant"], 3: ["spm", "spm", "rekke", "form", "sorter", "mangler", "sant"], 4: ["spm", "rekke", "form", "mangler", "sant", "regn", "sorter"], 5: ["spm", "spm", "mangler", "regn", "sant", "rekke"] }, ENER)
});
}
