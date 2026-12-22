/* Stjernereisen: skriving, førskole. Formatet står i OPPSKRIFT.md, og planen i plan/skriving-0.js. */
{
const L = s => s.trim().split(/\s*;\s*/).map(x => x.split("|"));
const O = s => s.trim().split(/\s+/);
const stor = s => s[0].toUpperCase() + s.slice(1), liten = s => s[0].toLowerCase() + s.slice(1);
const nivaa = (r, n, l) => l[Math.min(n, l.length) - 1](r);   // én funksjon per nivå

/* ---------- Figurer ---------- */
// Ett eller flere bilder (emoji med mellomrom). Alt-teksten røper aldri ordet.
const bilde = (e, s = 84) => { const l = String(e).split(" "); return F.svg(l.length * s * 1.25 + 8, s * 1.3, l.map((x, i) => A.inn(`<text x="${(i + .5) * s * 1.25 + 4}" y="${s}" font-size="${s}" font-weight="800" fill="var(--ink)" text-anchor="middle">${x}</text>`, i * .2)).join(""), { alt: "Bilde", maks: l.length * s * 1.25 + 8 }); };
// Håndskrift som tegnes strek for strek, med samme bokstavformer som Skriveboka. Uten den: vanlige bokstaver.
const TG = () => typeof HAND !== "undefined" && HAND.TEGN || {};
const skriv = (t, { d = .3 } = {}) => {
  const H = TG(), l = [...String(t)]; if (!l.every(c => H[c] && H[c].streker)) return F.ord(String(t), { anim: true, s: 70 });
  const b = l.reduce((s, c) => s + H[c].bredde + 14, 34), h = l.some(c => /[fgjpqyQ]/.test(c)) ? 196 : 146; let x = 24, ut = "", nr = "";
  [30, 80, 130].forEach((y, i) => { ut += `<line x1="4" y1="${y}" x2="${b - 4}" y2="${y}" stroke="var(--svak)" stroke-width="${i === 2 ? 2.5 : 1.5}" ${i < 2 ? `stroke-dasharray="5 6"` : ""} opacity=".7"/>`; });
  l.forEach(c => { H[c].streker.forEach((p, i) => { const q = p.map(z => [x + z[0], 30 + z[1]]), v = Math.max(.25, q.reduce((s, z, j) => j ? s + Math.hypot(z[0] - q[j - 1][0], z[1] - q[j - 1][1]) : 0, 0) / 150); ut += A.tegn(`<path d="M${q.map(z => z.map(k => Math.round(k * 10) / 10).join(" ")).join("L")}" fill="none" stroke="${FARGE[FREK[i % 6]]}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`, d, v); if (l.length === 1) { const z = q[Math.min(6, q.length - 1)], u = Math.atan2(z[1] - q[0][1], z[0] - q[0][0]), nx = rd(q[0][0] - 15 * Math.cos(u)), ny = rd(q[0][1] - 15 * Math.sin(u)); nr += A.inn(`<circle cx="${nx}" cy="${ny}" r="9" fill="#fff" stroke="${FARGE[FREK[i % 6]]}" stroke-width="3"/><text x="${nx}" y="${ny + 4.5}" font-size="13" font-weight="800" text-anchor="middle" fill="#1d1a2f">${i + 1}</text>`, d - .2, .2); } d += v + .3; }); x += H[c].bredde + 14; });
  return F.svg(b, h, ut + nr, { alt: "Slik skrives " + t, maks: Math.min(520, b * 1.7) });
};
// Som F.ord, men mellomrom blir egne biter (ellers strekkes bokstavene)
const ord = (d, v) => typeof d === "string" ? F.ord(d, v) : F.ord(d.flatMap(x => { const [t, f] = Array.isArray(x) ? x : [x]; return t.split(/(\s+)/).filter(q => q).map(q => [q, f]); }), v);
const slik = c => (TG()[c] || {}).slik || "Start øverst, og følg streken rolig.";
// Lydruter: én rute per lyd. Bokstavene faller ned på plass én og én. hull: ruta som er tom
const lyder = (l, e = "", { f = [], hull = -1 } = {}) => {
  l = typeof l === "string" ? [...l] : l; let x = e ? 96 : 6, ut = e ? `<text x="46" y="74" font-size="60" text-anchor="middle" fill="var(--ink)" font-weight="800">${e}</text>` : "";
  l.forEach((t, i) => { const w = Math.max(50, [...t].length * 24 + 24), c = x + w / 2; ut += `<rect x="${x}" y="22" width="${w}" height="58" rx="12" fill="var(--kort)" stroke="var(--ink)" stroke-width="3"/><circle cx="${c}" cy="94" r="5" fill="${FARGE[f[i] || "graa"]}"/>` + (i === hull ? F.tx(c, 66, "?", { s: 40, f: "rod" }) : A.flytt(A.vis(F.tx(c, 65, t, { s: 40, f: f[i] || "ink" }), .3 + i * .6, .2), { fra: [0, -56], d: .3 + i * .6, v: .5 })); x += w + 8; });
  return F.svg(x, 104, ut, { alt: l.map((t, i) => i === hull ? "?" : t).join(" "), maks: Math.min(520, x * 1.15) });
};
// Omtrentlig bredde på en tekst med skriftstørrelse s
const bredde = (t, s) => [...t].reduce((a, c) => a + (c === " " ? .26 : /[ijl.,:;!'|]/.test(c) ? .29 : /[rtf()-]/.test(c) ? .38 : /[mwMW]/.test(c) ? .86 : c.codePointAt(0) > 9000 ? 1.25 : /[A-ZÆØÅ]/.test(c) ? .66 : .56), 0) * s;
// Tekst på et ark, linje for linje. {farge:ord} gir farge. d: tid mellom linjene
const biter = s => s.split(/(\{[a-z]+:[^}]*\})/).map(x => { const m = /^\{([a-z]+):([^}]*)\}$/.exec(x); return m ? `<tspan fill="${FARGE[m[1]]}">${escT(m[2])}</tspan>` : escT(x); }).join("");
const ark = (l, { s = 19, d = .5, ramme = true } = {}) => {
  const b = Math.max(...l.map(x => bredde(x.replace(/\{[a-z]+:([^}]*)\}/g, "$1"), s))) + 36;
  return F.svg(b, l.length * s * 1.6 + 18, (ramme ? `<rect x="2" y="2" width="${rd(b - 4)}" height="${rd(l.length * s * 1.6 + 14)}" rx="10" fill="var(--kort)" stroke="var(--ink)" stroke-width="2.5"/>` : "") + l.map((x, i) => A.vis(`<text x="17" y="${rd((i + 1) * s * 1.6 - s * .15 + 4)}" font-size="${s}" font-weight="700" fill="var(--ink)" xml:space="preserve">${biter(x)}</text>`, .2 + i * d)).join(""), { alt: l.map(x => x.replace(/\{[a-z]+:([^}]*)\}/g, "$1")).join(" "), maks: Math.min(560, b * 1.2) });
};
// Bytt bokstav: den gamle løfter seg ut, den nye faller ned
const bytt = (a, b) => {
  a = [...a]; b = [...b]; let ut = "";
  b.forEach((c, i) => { const x = 8 + i * 60, m = x + 26, ny = c !== a[i]; ut += `<rect x="${x}" y="52" width="52" height="60" rx="12" fill="${ny ? "var(--gul, #ffe27a)" : "var(--kort)"}" stroke="var(--ink)" stroke-width="3"/>`; ut += ny ? A.flytt(A.ut(F.tx(m, 96, a[i], { s: 40, f: "rod" }), 1.3, .3), { til: [0, -50], d: .7, v: .7 }) + A.flytt(A.vis(F.tx(m, 96, c, { s: 40, f: "#14783c" }), 1.5, .2), { fra: [0, -54], d: 1.5, v: .6 }) : F.tx(m, 96, c, { s: 40 }); });
  return F.svg(8 + b.length * 60, 120, ut, { alt: `${a.join("")} blir ${b.join("")}`, maks: 8 + b.length * 72 });
};
// Ord som legges i kasser: kasser([["en", ["hund", "bil"]], ["et", ["hus"]]])
const kasser = (l, { s = 19 } = {}) => {
  const w = Math.max(104, Math.min(150, Math.max(...l.map(k => Math.max(k[0].length * 10, ...k[1].map(x => bredde(x, s))))) + 22)), h = 48 + Math.max(...l.map(k => k[1].length)) * 27; let ut = "", n = 0;
  l.forEach(([t, o], i) => { const x = 4 + i * (w + 10), f = FARGE[FREK[i]]; ut += `<rect x="${x}" y="4" width="${w}" height="${h}" rx="14" fill="${f}" fill-opacity=".14" stroke="${f}" stroke-width="3"/>` + F.tx(x + w / 2, 28, t, { s: Math.min(18, (w - 12) / t.length * 1.8), f: FREK[i] }); o.forEach((q, j) => { ut += A.flytt(A.vis(F.tx(x + w / 2, 54 + j * 27, q, { s }), .3 + n * .35, .2), { fra: [0, -30], d: .3 + n++ * .35, v: .4 }); }); });
  return F.svg(l.length * (w + 10), h + 10, ut, { alt: l.map(k => k[0] + ": " + k[1].join(", ")).join(". "), maks: l.length * (w + 10) * 1.15 });
};

/* ---------- Diktat ---------- */
const lydTekst = ([o, , s]) => s ? `${o}. ${s} ${o}.` : o;
const uten = w => w[2] ? { lydtekst: w[2].replace(new RegExp("(^|\\s)" + w[0] + "(?=[ .!?]|$)", "i"), "$1…").replace("….", "…") } : {};   // vises når enheten ikke har stemme
const stav = (o, e, biterne) => ({ t: `Si ordet sakte, og hør én lyd om gangen: ${(biterne || [...o]).join(" – ")}. Da blir det **${o}**.`, f: lyder(biterne || o, e) });
// Barnet hører ordet og skriver det. haand: skrives for hånd. Ellers tilbyr oppgaven håndskrift selv når det er slått på.
const diktat = (w, { haand = false, sp, hint = "Si ordet sakte. Hvilken lyd kommer først?", los, ...mer } = {}) => ({ type: haand ? "haand" : "tekst", sp: sp || (w[1] ? "Hvilket ord er dette? Skriv det." : "Hør på ordet. Skriv det."), lyd: lydTekst(w), ...uten(w), fig: w[1] ? bilde(w[1]) : undefined, ord: w[0], svar: w[0], hint, losning: los || [stav(w[0], w[1])], ...mer });
const VOK = [..."aeiouyæøå"], LIKNER = { b: "dp", d: "bt", p: "bk", t: "fd", f: "vt", v: "fb", g: "kj", k: "gt", m: "nr", n: "mr", s: "fl", l: "tn", r: "nl", h: "nk", j: "gi" };
const STYGT = /^(hore?|pule?|pup|pis|fis|lik|ræv|rav|kuke?|kåt|død?|låp|dum|fett?|fitt?|tut)$/;   // skal aldri dukke opp som galt svar
const andre = (c, r, n = 2, ikke = () => false) => VOK.includes(c) ? r.trekk(VOK.filter(x => x !== c && !ikke(x)), n) : [...(LIKNER[c] || "st"), ..."kr"].filter((x, i, a) => x !== c && a.indexOf(x) === i && !ikke(x)).slice(0, n);
// Gale bokstaver skal ikke gi stygge ord, og ikke en annen riktig form av ordet (kake/kaka, eple/epla)
const daarlig = (o, i, x) => STYGT.test(o.slice(0, i) + x + o.slice(i + 1)) || i === o.length - 1 && o[i] === "e" && x === "a";
const byggOrd = (w, r, ekstra = 0, mer = {}) => ({ type: "bygg", sp: "Bygg ordet til bildet.", lyd: lydTekst(w), ...uten(w), fig: bilde(w[1]), svar: [...w[0]], ekstra: r.trekk([..."aeiouslmnrtkå"].filter(c => !w[0].includes(c)), ekstra), hint: "Si ordet sakte. Hvilken lyd hører du først?", losning: [stav(w[0], w[1])], ...mer });
// En av bokstavene mangler
const hull = (w, r, i, mer = {}) => { const c = w[0][i], f = w[0] === "rev" && i === 1 ? ["i", "o"] : andre(c, r, 2, x => daarlig(w[0], i, x)); return { type: "fyll", sp: "Hvilken bokstav mangler?", lyd: lydTekst(w), ...uten(w), fig: bilde(w[1]), tekst: w[0].slice(0, i) + `[${c}|${f.join("|")}]` + w[0].slice(i + 1), svar: w[0] + i, hint: "Si ordet sakte, og hør etter lyden i det tomme feltet.", losning: [{ t: `Hør: ${[...w[0]].join(" – ")}. Det er **${c}** som mangler.`, f: lyder(w[0], w[1], { f: [...w[0]].map((_, j) => j === i ? "rod" : undefined) }) }], ...mer }; };

/* ============================================================
   Førskole
   ============================================================ */
const feilvei = (c, hva) => F.svg(90, 92, hva === "speil" ? `<text transform="translate(45 70) scale(-1 1)" font-size="72" font-weight="800" text-anchor="middle" fill="var(--ink)">${c}</text>` : hva === "ligg" ? `<text transform="rotate(90 45 46) translate(45 71)" font-size="72" font-weight="800" text-anchor="middle" fill="var(--ink)">${c}</text>` : `<text x="45" y="70" font-size="72" font-weight="800" text-anchor="middle" fill="var(--ink)">${c}</text>`, { alt: "Tegn", maks: 110 });
const riktigVei = (c, navn) => ({ type: "valg", sp: `Hvilken **${c}** står riktig vei?`, svar: { f: feilvei(c) }, feil: [{ f: feilvei(c, "speil") }, { f: feilvei(c, "ligg") }], hint: "Se for deg at du skriver den. Hvor starter du, og hvilken vei går du?", losning: [{ t: `${slik(c)}`, f: skriv(c) }] });
const spor = (c, sp) => ({ type: "haand", sp: sp || `Følg strekene: **${c}**`, ord: c, svar: c, spor: true, hint: "Start ved tallet 1.", losning: [{ t: [...c].length === 1 ? slik(c) : /\d/.test(c) ? "Ett siffer om gangen." : "Én bokstav om gangen.", f: skriv(c) }] });
const selv = (c, sp, mer) => ({ type: "haand", sp: sp || `Skriv **${c}** på egen hånd.`, ord: c, svar: c, hint: c === "e" ? "Begynn i midten." : "Begynn øverst.", losning: [{ t: [...c].length === 1 ? slik(c) : /\d/.test(c) ? "Ett siffer om gangen." : "Én bokstav om gangen.", f: skriv(c) }], ...mer });
// Bokstaven sammen med et bilde som begynner på den, eller tallet sammen med så mange ting
const LYDBILDE = {}; "a ape 🐒|a and 🦆|a ananas 🍍|b bil 🚗|b banan 🍌|b båt ⛵|b bjørn 🐻|d dør 🚪|d drage 🐉|d delfin 🐬|e eple 🍎|e elefant 🐘|e egg 🥚|f fisk 🐟|f fly ✈️|f frosk 🐸|f fugl 🐦|g gris 🐷|g gulrot 🥕|g gitar 🎸|h hus 🏠|h hest 🐴|h hatt 🎩|h hund 🐶|i is 🍦|i isbjørn 🐻‍❄️|j jordbær 🍓|j juletre 🎄|k ku 🐄|k katt 🐱|k kake 🎂|k krone 👑|l løve 🦁|l løk 🧅|l lys 🕯️|m mus 🐭|m måne 🌙|m melk 🥛|n nese 👃|n nøkkel 🔑|n nisse 🎅|o ost 🧀|o oter 🦦|p pære 🍐|p pizza 🍕|p pingvin 🐧|r rev 🦊|r robot 🤖|r ris 🍚|r rose 🌹|s sol ☀️|s sitron 🍋|s sau 🐑|s sykkel 🚲|t tiger 🐯|t tog 🚂|t tann 🦷|t telt ⛺|u ugle 🦉|u ulv 🐺|v vindu 🪟|v vest 🦺|v vaffel 🧇|ø øre 👂|ø øks 🪓|ø ørn 🦅".split("|").forEach(x => { const [c, o, e] = x.split(" "); (LYDBILDE[c] = LYDBILDE[c] || []).push([o, e]); });
const sporMed = (c, r) => { const l = LYDBILDE[c.toLowerCase()], t = /\d/.test(c), w = l && r.av(l), e = r.av(TELLE); return { ...spor(c), ...(w ? { les: `Følg strekene: ${c}. ${c.toUpperCase()} som i ${w[0]}.`, fig: bilde(w[1], 60) } : t && +c ? { les: `Følg strekene: ${c}.`, fig: F.emoji(e, +c) } : {}) }; };
// Samme tegn flere ganger på rad: da husker fingeren veien
const rad = (c, r, hjelp) => { const k = r.hel(2, 4), o = c.repeat(k); return { ...(hjelp ? spor(o) : selv(o)), sp: hjelp ? "Følg strekene, og lag en hel rad." : `Skriv en hel rad med **${c}**. Lag ${tallord(k)}.`, hint: "Gjør ett tegn helt ferdig. Så tar du det neste.", losning: [{ t: slik(c), f: skriv(c) }] }; };
const finnTegn = (r, c, alle, k) => ({ type: "valg", sp: `Finn **${c}**. Hvilken er lik?`, fig: F.ord([[c, "rod"]], { s: 84 }), svar: c, feil: r.trekk([...new Set([...alle, ...(/\d/.test(c) ? "" : c === c.toUpperCase() ? "ILTOSM" : "ilosmt")])].filter(x => x !== c), k), hint: "Se på formen. Er den rett eller rund?", losning: [{ t: slik(c), f: skriv(c) }] });
const TELLE = O("🍎 ⭐ 🐟 🚗 🌷 🐞 🍓 🎈 🦆 🍪");
const sporing = (id, navn, ikon, om, { lett, alle, snu, ord }, forklar, ekstra) => ferdighet({
  id, fag: "skriving", trinn: 0, kap: "Følg strekene", navn, ikon, om, uprovd: true, forklar,
  oppgave: (n, r) => nivaa(r, n, [
    r => r.sjanse(.5) ? sporMed(r.av(lett), r) : r.sjanse(.6) ? rad(r.av(lett), r, true) : finnTegn(r, r.av(lett), alle, 2),
    r => r.sjanse(.5) ? sporMed(r.av(alle), r) : r.sjanse(.6) ? rad(r.av(alle), r, true) : finnTegn(r, r.av(alle), alle, 3),
    r => ekstra && r.sjanse(.4) ? ekstra(r, 3) : r.sjanse(.4) ? riktigVei(r.av(snu)) : r.sjanse(.5) ? sporMed(r.av(alle), r) : rad(r.av(alle), r, true),
    r => ekstra && r.sjanse(.3) ? ekstra(r, 4) : r.sjanse(.5) ? rad(r.av(alle), r, false) : selv(r.av(alle)),
    r => { const w = r.av(ord); return r.sjanse(.5) ? spor(w[0], `Følg strekene, og skriv **${w[0]}**.`) : selv(w[0], `Skriv ${/\d/.test(w[0]) ? "tallet" : "ordet"} **${w[0]}** på egen hånd.`, /\d/.test(w[0]) ? {} : { fig: bilde(w[1], 60) }); }
  ])
});
sporing("s0-store-rette", "Store bokstaver med rette streker", "L", "Skriv I, L, T og de andre bokstavene med rette streker.",
  { lett: [..."ILTFEH"], alle: [..."ILTFEHAVNMKXZWY"], snu: [..."LFEKNZ"], ord: L("TI|10;NI|9;TE|🍵;HEI|👋;HAV|🌊;KAKE|🎂;MAT|🍽️;LAM|🐑;TELT|⛺;ALV|🧝;VAFFEL|🧇;KNE|🦵;VANN|💧;TANN|🦷;MANN|👨;KATT|🐱;ANANAS|🍍;KLEM|🤗;HATT|🎩;ELEFANT|🐘;MELK|🥛;ATTEN|18;FEM|5;ELLEVE|11") }, () => [
    { t: "En bokstav er en tegning av en lyd. Når du kan tegne lydene, kan du skrive alt du vil!", f: ord([["I ", "rod"], ["L ", "bla"], ["T", "gronn"]], { anim: true, s: 66 }) },
    { t: "Store bokstaver står på gulvet og når helt opp til taket. **Start øverst**, ved tallet 1. Dra fingeren rolig ned.", f: skriv("I") },
    { t: "L har to deler. Først rett ned. Så bort. Fingeren blir på hele veien.", f: skriv("L") },
    { t: "T har to streker. Ned først. Så løfter du fingeren og lager taket.", f: skriv("T") },
    { t: "Pass på at strekene møtes. Triks: Skriv sakte. Rakettfart kommer av seg selv etterpå.", f: skriv("E") }
  ]);
sporing("s0-store-runde", "Store bokstaver med buer", "S", "Skriv O, C, S og de andre bokstavene med runde former.",
  { lett: [..."OCUJD"], alle: [..."OCUJDGSPBRQÆØÅ"], snu: [..."CJDGSPBR"], ord: L("SOL|☀️;BOK|📖;BIL|🚗;SKO|👟;ROSE|🌹;ØY|🏝️;GRIS|🐷;DØR|🚪;BÅT|⛵;JUL|🎄;BÆR|🫐;OST|🧀;BUSS|🚌;SOPP|🍄;SOKK|🧦;SAU|🐑;ROBOT|🤖;GUL|🟡;BJØRN|🐻;DRAGE|🐉;ØRE|👂;KROK|🪝;SJU|7;PUS|🐱") }, () => [
    { t: "Noen bokstaver er runde. Da svinger fingeren.", f: ord([["O ", "rod"], ["C ", "bla"], ["S", "gronn"]], { anim: true, s: 66 }) },
    { t: "O starter på toppen. Så går vi rundt mot venstre, helt til vi er tilbake.", f: skriv("O") },
    { t: "S er som en slange. Den svinger først den ene veien, så den andre.", f: skriv("S") },
    { t: "Noen har både strek og bue. På B lager vi streken først. Så to mager.", f: skriv("B") },
    { t: "Pass på at bokstaven ikke blir speilvendt. Magen på B og D peker mot høyre, dit vi skriver.", f: F.svg(210, 96, F.tx(52, 72, "B", { s: 72, f: "gronn" }) + F.tx(52, 94, "✓", { s: 18, f: "gronn" }) + `<text transform="translate(156 72) scale(-1 1)" font-size="72" font-weight="800" text-anchor="middle" fill="${FARGE.rod}">B</text>` + F.tx(156, 94, "✗", { s: 18, f: "rod" }), { alt: "Riktig og speilvendt B", maks: 230 }) }
  ]);
const HUS = { "bare stue": "acemnorsuvxz", "loft og stue": "bdhklt", "stue og kjeller": "gjpqy" };
const hvorBor = (r, n) => { const k = Object.keys(HUS), ting = k.flatMap((x, i) => r.trekk([...HUS[x]], n > 3 ? 3 : 2).map(c => [c, i])); return { type: "sorter", sp: "Hvor bor de små bokstavene?", les: "Hvor bor de små bokstavene? Den første kurven er for dem som bare er i stua. Den andre er for loft og stue. Den tredje er for stue og kjeller.", kurver: k, ting, hint: "Har den en lang strek opp? Da når den loftet. Har den en hale ned? Da når den kjelleren.", losning: [{ t: "Alle bor i stua. Lang strek opp når **loftet**. Hale ned når **kjelleren**.", f: kasser(k.map(x => [x, ting.filter(t => k[t[1]] === x).map(t => t[0])]), { s: 26 }) }] }; };
sporing("s0-smaa-1", "Små bokstaver i stua", "a", "Skriv a, o, n og de andre som er like høye.",
  { lett: [..."oicvs"], alle: [..."oicvsaeunmrxz"], snu: [..."aesrc"], ord: L("is|🍦;ti|10;ni|9;ris|🍚;sol|☀️;mus|🐭;nese|👃;rose|🌹;vest|🦺;sau|🐑;sint|😠;maur|🐜;sur|🍋;ost|🧀;vann|💧;tre|🌳;nisse|🎅;rev|🦊;mann|👨;tann|🦷;sitron|🍋;telt|⛺;tomat|🍅") }, () => [
    { t: "Små bokstaver bor i et hus med tre etasjer: loft, stue og kjeller. Alle har plass i **stua**.", f: F.svg(300, 150, ["loft", "stue", "kjeller"].map((t, i) => `<rect x="4" y="${4 + i * 47}" width="292" height="47" fill="${FARGE[["bla", "gul", "graa"][i]]}" fill-opacity=".22" stroke="var(--ink)" stroke-width="2"/>` + F.tx(16, 33 + i * 47, t, { s: 16, a: "start" })).join("") + A.inn(F.tx(130, 91, "a", { s: 66, f: "rod" }), .3) + A.inn(F.tx(190, 91, "o", { s: 66, f: "bla" }), .8) + A.inn(F.tx(250, 91, "n", { s: 66, f: "gronn" }), 1.3), { alt: "Bokstavhuset med a, o og n i stua", maks: 340 }) },
    { t: "Bokstaven o er en rund ball i stua. Start øverst, og gå rundt mot venstre.", f: skriv("o") },
    { t: "Bokstaven a starter som en o. Så går streken rett ned ved siden av.", f: skriv("a") },
    { t: "Bokstaven n går ned, litt opp igjen, og over en bakke.", f: skriv("n") },
    { t: "Husk prikken over i. Den kommer helt til slutt.", f: skriv("i") }
  ], hvorBor);
sporing("s0-smaa-2", "Små bokstaver på loft og i kjeller", "g", "Skriv b, d, g, p og de andre med lange streker.",
  { lett: [..."lthkjby"], alle: [..."lthkjbydpgfqæøå"], snu: [..."hkgjf"], ord: L("bok|📖;hai|🦈;hest|🐴;fisk|🐟;gris|🐷;bål|🔥;pil|🏹;øks|🪓;by|🏙️;due|🕊️;kake|🎂;jul|🎄;egg|🥚;hånd|✋;fugl|🐦;ball|⚽;løk|🧅;gul|🟡;blå|🔵;dør|🚪;kopp|☕;skjegg|🧔;bjørn|🐻;gitar|🎸;pære|🍐") }, () => [
    { t: "Noen små bokstaver har en lang strek. Den går opp på **loftet** eller ned i **kjelleren**.", f: kasser([["loftet", ["b", "d", "h", "k"]], ["kjelleren", ["g", "j", "p", "y"]]], { s: 26 }) },
    { t: "Bokstaven h starter oppe på loftet. Rett ned, og så over en bakke.", f: skriv("h") },
    { t: "Bokstaven g starter som en a. Men halen svinger helt ned i kjelleren.", f: skriv("g") },
    { t: "b og d er lette å blande. På **b** kommer pinnen først, så magen.", f: skriv("b") },
    { t: "På **d** kommer magen først, så pinnen. Den starter som en a!", f: skriv("d") }
  ], hvorBor);
sporing("s0-tall", "Skriv tallene", "123", "Følg strekene, og skriv tallene fra 0 til 9.",
  { lett: [..."1470"], alle: [..."0123456789"], snu: [..."234567"], ord: L("10|🔟;11|⚽;12|🥚;13|🌟;15|🎈;17|🇳🇴;20|🎂;24|🎄;30|🚗;45|🚌;68|🚂;99|🚀;14|🍎;16|🐞;18|🍪;19|⭐;21|🐟;22|🦆;25|🌷;33|🍓;40|🚲;50|🎁;57|🌳;72|📕;86|🐝;100|💯") }, () => [
    { t: "Et tall er et tegn for hvor mange det er. Tre epler skriver vi med tegnet 3.", f: F.svg(270, 80, [0, 1, 2].map(i => A.inn(`<text x="${34 + i * 52}" y="58" font-size="44" text-anchor="middle">🍎</text>`, .2 + i * .4)).join("") + A.inn(F.tx(226, 64, "3", { s: 60, f: "rod" }), 1.6), { alt: "Tre epler og tallet 3", maks: 320 }) },
    { t: "Tallene starter også øverst. 2 er en svane: rund hals, og så bort langs vannet.", f: skriv("2") },
    { t: "3 har to mager. Begge magene peker mot høyre.", f: skriv("3") },
    { t: "4 har to streker. Først ned og bort. Så en ny strek ned.", f: skriv("4") },
    { t: "Noen tall blir lett speilvendt, som 3 og 7. Triks: Følg strekene mange ganger, så husker fingeren veien.", f: skriv("7") }
  ], (r, n) => { const a = r.hel(1, n > 3 ? 9 : 5), e = r.av(TELLE); return { type: "haand", sp: "Hvor mange er det? Skriv tallet.", fig: F.emoji(e, a), ord: String(a), svar: String(a), hint: "Pek på én om gangen, og tell høyt.", losning: [{ t: `Vi teller: ${Array.from({ length: a }, (_, i) => tallord(i + 1)).join(", ")}. Det er **${a}**.`, f: F.emoji(e, a) }, { t: slik(String(a)), f: skriv(String(a)) }] }; });

// Første lyd: bokstav -> ord med tydelige bilder
const FORST = { a: "ape|🐒;and|🦆;ananas|🍍", b: "bil|🚗;banan|🍌;båt|⛵;bjørn|🐻", d: "dør|🚪;drage|🐉;delfin|🐬", e: "eple|🍎;elefant|🐘;egg|🥚", f: "fisk|🐟;fly|✈️;frosk|🐸", g: "gris|🐷;gulrot|🥕;gitar|🎸", h: "hus|🏠;hest|🐴;hatt|🎩", i: "is|🍦", k: "ku|🐄;katt|🐱;kake|🎂;krone|👑", l: "løve|🦁;løk|🧅;lys|🕯️", m: "mus|🐭;måne|🌙;melk|🥛", n: "nese|👃;nøkkel|🔑", o: "ost|🧀;oter|🦦", p: "pære|🍐;pizza|🍕;pingvin|🐧", r: "rev|🦊;robot|🤖;ris|🍚", s: "sol|☀️;sitron|🍋;sau|🐑;sykkel|🚲", t: "tiger|🐯;tog|🚂;tann|🦷;telt|⛺", u: "ugle|🦉;ulv|🐺", v: "vindu|🪟;vest|🦺", ø: "øre|👂;øks|🪓" };
const FB = Object.keys(FORST);
// Bare bilder som ikke kan hete noe annet (lys: stearinlys, oter: bever, melk: glass). Brukes når ordet ikke leses høyt
const klare = c => L(FORST[c]).filter(w => !O("oter lys båt and ugle tog melk ris").includes(w[0])), klart = (c, r) => r.av(klare(c));
ferdighet({
  id: "s0-lyd-bokstav", fag: "skriving", trinn: 0, kap: "Lyd og bokstav", navn: "Hør lyden, skriv bokstaven", ikon: "👂", om: "Skriv bokstaven du hører.", uprovd: true,
  forklar: () => [
    { t: "Alle ord er laget av lyder. Når vi skriver, får hver lyd en bokstav.", f: lyder("sol", "☀️") },
    { t: "Hør på begynnelsen av **sol**: ssss. Den lyden skriver vi med S.", f: F.svg(300, 100, `<text x="50" y="74" font-size="62" text-anchor="middle">🐍</text>` + ["s", "s", "s", "S"].map((c, i) => A.inn(F.tx(110 + i * 44 + (i === 3 ? 20 : 0), 70, c, { s: i === 3 ? 66 : 30 + i * 6, f: i === 3 ? "rod" : "bla" }), .3 + i * .45)).join(""), { alt: "En slange sier s", maks: 340 }) },
    { t: "Triks: Dra ut den første lyden. Mmmm-us. Da er det M.", f: F.svg(300, 100, `<text x="50" y="74" font-size="62" text-anchor="middle">🐭</text>` + ["m", "m", "m", "M"].map((c, i) => A.inn(F.tx(112 + i * 46 + (i === 3 ? 16 : 0), 70, c, { s: i === 3 ? 62 : 28 + i * 5, f: i === 3 ? "rod" : "bla" }), .3 + i * .45)).join(""), { alt: "En mus og bokstaven M", maks: 340 }) },
    { t: "Hver bokstav finnes i to størrelser: stor og liten. Lyden er den samme.", f: ord([["S", "rod"], [" s ", "rod"], ["M", "bla"], [" m", "bla"]], { anim: true }) }
  ],
  oppgave(n, r) {
    const c = r.av(FB), C = c.toUpperCase(), w = klart(c, r), hor = `Bokstaven ${C}. ${stor(w[0])} begynner på ${C}.`, los = [{ t: `**${stor(w[0])}** begynner på **${C}**.`, f: lyder(w[0], w[1], { f: ["rod"] }) }];
    if (n === 1) return { type: "valg", sp: "Hør. Hvilken bokstav er det?", lyd: hor, fig: bilde(w[1]), svar: C, feil: r.trekk(FB.filter(x => x !== c), 2).map(x => x.toUpperCase()), hint: "Trykk på Hør en gang til.", losning: los };
    const b = n > 3 ? c : C, ls = [...los, { t: slik(b), f: skriv(b) }];
    if (n < 5) return { type: "haand", sp: n > 3 ? "Skriv den lille bokstaven du hører." : "Skriv den store bokstaven du hører.", lyd: hor, lydtekst: `${n > 3 ? C : c} som i ${w[0]}`, fig: n === 2 ? bilde(w[1]) : undefined, ord: b, svar: b, hint: `Den er først i ordet du hører.`, losning: ls };
    return { type: "haand", sp: "Hvilken bokstav begynner ordet på? Skriv den med liten bokstav.", lyd: w[0], fig: bilde(w[1]), ord: c, svar: c, hint: "Dra ut den første lyden.", losning: ls };
  }
});
ferdighet({
  id: "s0-forste-bokstav", fag: "skriving", trinn: 0, kap: "Lyd og bokstav", navn: "Første bokstav i ordet", ikon: "🥇", om: "Finn bokstaven ordet begynner på.",
  forklar: () => [
    { t: "Hvert ord har en første lyd. Når du finner den, vet du hvilken bokstav du skal begynne med.", f: lyder("rev", "🦊", { f: ["rod"] }) },
    { t: "Si ordet sakte. Stopp med en gang munnen har laget den første lyden: **f**-isk.", f: lyder("fisk", "🐟", { f: ["rod"] }) },
    { t: "Ord som begynner likt, hører sammen: **s**ol, **s**au og **s**itron.", f: kasser([["S", ["sol", "sau", "sitron"]], ["M", ["mus", "måne", "melk"]]]) },
    { t: "Ikke lytt etter den sterkeste lyden. Lytt etter den som kommer **først**.", f: lyder("ku", "🐄", { f: ["rod"] }) }
  ],
  oppgave(n, r) {
    const c = r.av(FB), w = klart(c, r), los = [{ t: `Si det sakte: **${w[0]}**. Først kommer **${c.toUpperCase()}**.`, f: lyder(w[0], w[1], { f: ["rod"] }) }];
    const valg = k => ({ type: "valg", sp: "Hvilken bokstav begynner ordet på?", lyd: w[0], fig: bilde(w[1]), svar: c.toUpperCase(), feil: r.trekk(FB.filter(x => x !== c), k).map(x => x.toUpperCase()), hint: "Dra ut den første lyden.", losning: los });
    if (n === 1) return valg(2);
    const flere = r.av(FB.filter(x => FORST[x].split(";").length > 2)), F2 = klare(flere), t = r.sjanse(.5);
    if (n === 2) return t ? valg(3) : { type: "tekst", sp: "Skriv bokstaven ordet begynner på.", lyd: w[0], fig: bilde(w[1]), svar: c, hint: "Dra ut den første lyden.", losning: los };
    if (n === 3 && t) { const b = r.trekk(FB, 3).map(x => [x.toUpperCase(), klart(x, r)]); return { type: "par", sp: "Hvilken bokstav begynner det på?", par: b.map(([B, q]) => [{ f: bilde(q[1], 56) }, B]), hint: "Si hva du ser. Hør på den første lyden.", losning: b.map(([B, q]) => ({ t: `**${stor(q[0])}** begynner på **${B}**.`, f: lyder(q[0], q[1], { f: ["rod"] }) })) }; }
    const to2 = n === 3 && r.trekk(F2, 2);
    if (n === 3) return { type: "flervalg", sp: `Hvilke begynner på **${flere.toUpperCase()}**?`, riktige: to2.map(q => ({ f: bilde(q[1], 60) })), feil: r.trekk(FB.filter(x => x !== flere), 3).map(x => ({ f: bilde(klart(x, r)[1], 60) })), hint: "Si navnet på hvert bilde.", losning: [{ t: `Disse begynner på **${flere.toUpperCase()}**: ${to2.map(q => q[0]).join(" og ")}.`, f: kasser([[flere.toUpperCase(), to2.map(q => q[1] + " " + q[0])]]) }] };
    if (n === 4) { const [a, b] = r.trekk(FB.filter(x => klare(x).length > 1), 2), ta = x => r.trekk(klare(x), 2), A1 = ta(a), B1 = ta(b); return { type: "sorter", sp: "Hvilken bokstav begynner det på?", kurver: [a.toUpperCase(), b.toUpperCase()], ting: [...A1.map(q => [{ f: bilde(q[1], 54) }, 0]), ...B1.map(q => [{ f: bilde(q[1], 54) }, 1])], hint: "Si navnet på bildet, og hør på den første lyden.", losning: [{ t: `${A1.map(q => stor(q[0])).join(" og ")} begynner på **${a.toUpperCase()}**. ${B1.map(q => stor(q[0])).join(" og ")} begynner på **${b.toUpperCase()}**.`, f: kasser([[a.toUpperCase(), A1.map(q => q[1] + " " + q[0])], [b.toUpperCase(), B1.map(q => q[1] + " " + q[0])]]) }] }; }
    const siste = r.av(L("sol|☀️;mus|🐭;hest|🐴;ulv|🐺;rev|🦊;hus|🏠;løk|🧅;lam|🐑;øks|🪓;bok|📖;båt|⛵;gris|🐷")), s = [...siste[0]].pop();
    return t ? { type: "tekst", sp: "Skriv den **siste** bokstaven i ordet.", lyd: siste[0], fig: bilde(siste[1]), svar: s, hint: "Si ordet sakte. Hvilken lyd kommer helt til slutt?", losning: [{ t: `**${stor(siste[0])}** slutter på **${s}**.`, f: lyder(siste[0], siste[1], { f: [...siste[0]].map((_, i, a) => i === a.length - 1 ? "rod" : undefined) }) }] } : hull(siste, r, 0);
  },
  rask: r => { const c = r.av(FB); return { q: klart(c, r)[1], svar: c.toUpperCase(), feil: r.trekk(FB.filter(x => x !== c), 2).map(x => x.toUpperCase()) }; }
});
const LIKE = [..."cosvxzkpuwø"], ULIKE = [..."abdefghijlmnqrtyæå"], FORV = { b: "dp", d: "bq", p: "qb", q: "pg", g: "qj", a: "od", e: "ac", n: "mu", m: "nw", u: "nv", h: "nb", r: "nt", t: "fl", f: "tk", i: "jt", j: "ig", l: "tf", y: "vg", æ: "øa", å: "aø" };
ferdighet({
  id: "s0-stor-liten", fag: "skriving", trinn: 0, kap: "Lyd og bokstav", navn: "Stor og liten hører sammen", ikon: "Aa", om: "Finn den lille bokstaven til den store.",
  forklar: () => [
    { t: "Hver bokstav har en stor og en liten utgave. De er som mor og barn, og sier den samme lyden.", f: ord([["M", "rod"], ["m ", "rod"], ["B", "bla"], ["b", "bla"]], { anim: true, s: 62 }) },
    { t: "Noen er helt like. Bare størrelsen er forskjellig.", f: ord([["O", "rod"], ["o ", "rod"], ["S", "bla"], ["s ", "bla"], ["K", "gronn"], ["k", "gronn"]], { anim: true }) },
    { t: "Andre ser ganske ulike ut. Dem må vi lære oss.", f: ord([["A", "rod"], ["a ", "rod"], ["G", "bla"], ["g ", "bla"], ["R", "gronn"], ["r", "gronn"]], { anim: true }) },
    { t: "Vi skriver mest med små bokstaver. Stor bokstav bruker vi først i navn og først i en setning.", f: ark(["{rod:A}mina har en hund."]) }
  ],
  oppgave(n, r) {
    const pulje = n < 2 ? LIKE : n < 4 ? [...LIKE, ...ULIKE] : ULIKE, c = r.av(n < 2 ? LIKE : ULIKE), C = c.toUpperCase(), los = [{ t: `**${C}** og **${c}** er samme bokstav.`, f: ord([[C, "rod"], [" " + c, "bla"]], { s: 80, anim: true }) }];
    const snur = r.sjanse(.4), S = [...new Set([...(FORV[c] || ""), ...r.trekk([..."acemnorsuk"], 4)])].filter(x => x !== c).slice(0, n < 3 ? 2 : 3);
    if (n < 3 ? r.sjanse(.35) : false) { const l = r.trekk(n < 2 ? [...LIKE, ..."bjæå"] : [...LIKE, ...ULIKE].filter(x => x !== "l" && x !== "i"), 3); return { type: "par", sp: "Finn stor og liten av samme bokstav.", par: l.map(x => [x.toUpperCase(), x]), hint: "Ta dem du er sikker på først.", losning: [{ t: l.map(x => `**${x.toUpperCase()}** og **${x}**`).join(", ") + ".", f: F.ord(l.flatMap((x, i) => [[x.toUpperCase(), FREK[i]], [x + " ", FREK[i]]]), { anim: true, s: 40 }) }] }; }
    if (snur && n < 4) return { type: "valg", sp: `Hvilken stor bokstav hører til **${c}**?`, fig: ord([[c, "bla"]], { s: 84 }), svar: C, feil: S.map(x => x.toUpperCase()), hint: "De sier den samme lyden.", losning: los };
    if (n < 3 || n === 3 && r.sjanse(.4)) return { type: "valg", sp: `Hvilken liten bokstav hører til **${C}**?`, fig: ord([[C, "rod"]], { s: 84 }), svar: c, feil: S, hint: "De sier den samme lyden.", losning: los };
    if (n > 3 && r.sjanse(.4)) return { type: "haand", sp: `Skriv den **lille** bokstaven til **${C}**.`, ord: c, svar: c, hint: "Husk hvor den bor: på loftet, i stua eller i kjelleren.", losning: [...los, { t: slik(c), f: skriv(c) }] };
    const l = r.trekk(pulje.filter(x => x !== "l" && x !== "i"), n + 1); return { type: "par", sp: "Finn stor og liten av samme bokstav.", par: l.map(x => [x.toUpperCase(), x]), hint: "Ta dem du er sikker på først.", losning: [{ t: l.map(x => `**${x.toUpperCase()}** og **${x}**`).join(", ") + ".", f: F.ord(l.flatMap((x, i) => [[x.toUpperCase(), FREK[i]], [x + " ", FREK[i]]]), { anim: true, s: 40 }) }] };
  },
  rask: r => { const c = r.av(ULIKE.filter(x => x !== "i" && x !== "l")); return { q: c.toUpperCase(), svar: c, feil: r.trekk([..."abdefghmnrtu"].filter(x => x !== c), 2) }; }
});

const ORD2 = L("is|🍦;ku|🐄;ro|🚣|Vi kan ro i en båt.;se|👀|Jeg kan se en fugl.;le|😂|En vits får oss til å le.;ri|🏇|Jenta kan ri på hesten.;sy|🧵|Vi kan sy med nål og tråd.;te|🍵;bo|🏠|Hvor vil du bo?;by|🏙️|Oslo er en stor by.;hi|🐻|Bjørnen sover i et hi.;vi|👫|Vi leker sammen.;to|2;ni|9;ti|10;ja|👍|Er det ja eller nei?;fe|🧚|En fe har vinger og kan trylle.;be|🙏|Vi kan be om hjelp.;gå|🚶|Kan du gå til skolen?;tå|🦶|Stortåa er en stor tå.;øy|🏝️;få|🎁|Jeg skal få en gave.;du|👉|Nå er det du som skal telle.;ut|🚪|Vi går ut.");
// Bare ord som skrives slik de høres ut: ikke ski og sky (skj-lyd), sau og tau (au). Setningen er med når bildet kan bety noe annet.
const ORD3 = L("sol|☀️;mus|🐭;bil|🚗;bok|📖;hus|🏠;ris|🍚;ost|🧀;fot|🦶|Jeg hopper på én fot.;hai|🦈;rev|🦊;ape|🐒;mat|🍽️|Vi spiser mat.;sag|🪚;sur|🍋|Sitronen er sur.;pil|🏹|Jeg skyter en pil med bue.;arm|💪|Hånda sitter på en arm.;ulv|🐺;øks|🪓;lys|🕯️|Vi tenner et lys.;jul|🎄|Vi feirer jul.;gul|🟡|Sola er gul.;pus|🐱|Katten heter Pus.;hav|🌊|Båten seiler på et stort hav.;ark|📄|Jeg tegner på et ark.;alv|🧝|En alv har spisse ører.;bie|🐝;due|🕊️;pai|🥧;mur|🧱|Katten går på en mur.;hår|💇|Frisøren klipper hår.;tur|🥾|Vi går på tur.;båt|⛵;løk|🧅;dør|🚪;fem|5;nål|🪡;lås|🔒;bær|🫐|Vi plukker bær i skogen.;øre|👂;lam|🐑|Sauen har et lam.;tog|🚂;bål|🔥|Vi tenner et bål.;mål|🥅|Ballen går i mål.;kål|🥬|Fårikål lager vi av kjøtt og kål.;tre|🌳;sko|👟;fly|✈️;snø|❄️|Vi lager snømann av snø.;blå|🔵|Himmelen er blå.;syk|🤒|Jeg har feber og er syk.;frø|🌱|Vi sår et frø i jorda.;kne|🦵|Jeg falt og slo et kne.;tak|🏠|Fuglen sitter på et tak.");
const TIDLIG = ORD3.filter(w => O("sol mus bil hus ris rev mat sag gul lys fot bok ape ost løk pil bål mål mur lås nål båt dør").includes(w[0]));
ferdighet({
  id: "s0-hor-lydene", fag: "skriving", trinn: 0, kap: "De første ordene", navn: "Hvor mange lyder?", ikon: "🎧", om: "Del ordet i lyder, og tell dem.",
  forklar: () => [
    { t: "For å skrive et ord må vi høre alle lydene i det. Vi strekker ordet, som en strikk.", f: lyder("is", "🍦") },
    { t: "Ordet **is** har to lyder: i – s. Vi får to ruter.", f: lyder("is", "🍦", { f: ["rod", "bla"] }) },
    { t: "Ordet **sol** har tre lyder: s – o – l. Vi får tre ruter.", f: lyder("sol", "☀️", { f: ["rod", "bla", "gronn"] }) },
    { t: "Triks: Løft én finger for hver lyd du sier. Tell fingrene til slutt.", f: F.svg(290, 110, ["f", "i", "s", "k"].map((c, i) => A.voks(`<rect x="${20 + i * 66}" y="42" width="30" height="62" rx="15" fill="${FARGE.gul}" stroke="#1d1a2f" stroke-width="3"/>`, "opp", .2 + i * .6, .4) + A.inn(F.tx(35 + i * 66, 30, c, { s: 28, f: FREK[i] }), .5 + i * .6)).join(""), { alt: "Fire fingre for lydene i fisk", maks: 330 }) },
    { t: "Lange ting kan ha korte ord! Et **tau** er langt, men ordet er kort. Vi teller lyder, ikke hvor stor tingen er.", f: bilde("🪢") }
  ],
  oppgave(n, r) {
    const tvelyd = /ei|ai|au|øy/, F4 = ORD4.filter(w => w[0].length === 4 && !/[æøå]/.test(w[0])), w = r.av(n === 1 ? ORD2.filter(x => !/\d/.test(x[1]) && !tvelyd.test(x[0])) : n === 2 ? TIDLIG : n === 3 ? [...ORD2.slice(0, 8), ...TIDLIG] : [...TIDLIG, ...F4]), a = w[0].length, los = [{ t: `Si det sakte: ${[...w[0]].join(" – ")}. Det er **${tallord(a)}** lyder.`, f: lyder(w[0], w[1]) }];
    if (n === 5 && r.sjanse(.5) || n === 4 && r.sjanse(.3)) { const kl = (l, s) => r.av(l.filter(x => O(s).includes(x[0]))), ting = [kl(ORD2, "is ku te"), kl(ORD3, "sol mus bil hus rev bok ape ost"), kl(ORD4, "fisk hest rose nese kake gave eple telt")]; /* bare tydelige bilder, for ordene leses ikke */ return { type: "rekke", sp: "Fra færrest til flest lyder.", svar: ting.map(q => ({ f: bilde(q[1], 60) })), liggende: true, hint: "Si hvert ord sakte, og tell på fingrene.", losning: ting.map(q => ({ t: `**${stor(q[0])}** har ${tallord(q[0].length)} lyder.`, f: lyder(q[0], q[1]) })) }; }
    if (r.sjanse(.4)) { const ruter = k => ({ f: F.svg(k * 26 + 4, 34, Array.from({ length: k }, (_, i) => `<rect x="${i * 26 + 4}" y="4" width="22" height="26" rx="5" fill="var(--kort)" stroke="var(--ink)" stroke-width="2.5"/>`).join(""), { alt: k + " ruter", maks: k * 26 + 4 }) }), alt = [a - 1, a + 1, a + 2].filter(x => x > 0).slice(0, 2); return { type: "valg", sp: "Hvor mange ruter trenger ordet?", lyd: w[0], ...uten(w), fig: bilde(w[1]), svar: ruter(a), feil: alt.map(ruter), hint: "Én rute for hver lyd.", losning: los }; }
    return { type: "tall", sp: "Hvor mange lyder hører du i ordet?", lyd: w[0], ...uten(w), fig: bilde(w[1]), svar: a, trinn: 0, hint: "Løft én finger for hver lyd.", losning: los };
  }
});
const EKTEORD = O("si se es ur");   // ikke bruk disse som gale svar
ferdighet({
  id: "s0-bygg-ord", fag: "skriving", trinn: 0, kap: "De første ordene", navn: "Bygg ord av brikker", ikon: "🧱", om: "Legg bokstavene i riktig rekkefølge.",
  forklar: () => [
    { t: "Bokstaver er som byggeklosser. Legger du dem i riktig rekkefølge, får du et ord.", f: F.brikker(["s", "o", "l"]) },
    { t: "Først hører du etter lydene. **Mus**: m – u – s.", f: lyder("mus", "🐭") },
    { t: "Så legger du brikkene fra venstre mot høyre, i samme rekkefølge som du hører lydene.", f: F.svg(240, 84, ["m", "u", "s"].map((c, i) => A.flytt(`<rect x="${14 + i * 72}" y="14" width="60" height="56" rx="12" fill="${FARGE[FREK[i]]}" stroke="#1d1a2f" stroke-width="3"/>` + F.tx(44 + i * 72, 54, c, { s: 36, f: "#fff" }), { fra: [[120, 60], [-90, 60], [-20, -70]][i], d: .3 + i * .7, v: .6 })).join(""), { alt: "m u s", maks: 280 }) },
    { t: "Rekkefølgen er viktig. Bytter vi om, blir det et annet ord! Her ble **mor** til **rom**.", f: F.svg(290, 84, F.tx(74, 56, "mor", { s: 48, f: "gronn" }) + A.tegn(F.linje(128, 40, 164, 40, { f: "graa", b: 4 }), .4, .4) + A.inn(F.tx(222, 56, "rom", { s: 48, f: "bla" }), 1), { alt: "mor og rom", maks: 320 }) }
  ],
  oppgave(n, r) {
    const l = n === 1 ? ORD2.filter(w => w[1].length > 1 && !/[æøå]/.test(w[0]) && w[0] !== "ut") : n < 4 ? TIDLIG : n === 4 ? ORD3 : ORD4.filter(w => w[0].length === 4), w = r.av(l), s = r.tall(), o = w[0], los = [stav(o, w[1])];
    if (s < .22) { const i = n < 2 ? 0 : r.hel(0, o.length - 1), f = andre(o[i], r, n < 3 ? 1 : 2); return { type: "valg", sp: ["Hvilken brikke skal ligge først?", "Hvilken brikke skal ligge nummer to?", "Hvilken brikke skal ligge nummer tre?", "Hvilken brikke skal ligge nummer fire?"][i], lyd: lydTekst(w), ...uten(w), fig: bilde(w[1]) + F.brikker([...o].map((c, j) => j === i ? "?" : n < 4 || j < i ? c : "·"), { farger: [...o].map((_, j) => j === i ? "graa" : FREK[j]) }), svar: o[i], feil: f, hint: "Si ordet sakte. Hør én lyd om gangen.", losning: los }; }
    if (s < .42) { const b = [...o], feil = [...new Set([b.slice().reverse().join(""), [b[1], b[0], ...b.slice(2)].join(""), b.length > 2 ? [b[0], b[2], b[1], ...b.slice(3)].join("") : ""])].filter(x => x && x !== o && !EKTEORD.includes(x)); if (feil.length) return { type: "valg", sp: "Hvilket ord passer til bildet?", lyd: lydTekst(w), ...uten(w), fig: bilde(w[1]), svar: o, feil: r.trekk(feil, Math.min(feil.length, n < 3 ? 1 : 2)), hint: "Les fra venstre. Hvilken lyd kommer først?", losning: los }; }
    return byggOrd(w, r, [0, 0, 1, 2, 2][n - 1]);
  }
});
ferdighet({
  id: "s0-spor-ord", fag: "skriving", trinn: 0, kap: "De første ordene", navn: "Følg strekene i hele ord", ikon: "✍️", om: "Skriv sol, is og andre små ord med fingeren.", uprovd: true,
  forklar: () => [
    { t: "Nå setter vi bokstavene sammen til ord. Vi skriver alltid fra venstre mot høyre.", f: F.svg(300, 90, A.tegn(F.linje(16, 78, 284, 78, { f: "graa", b: 4, pil: true }), 0, 1.4) + ["s", "o", "l"].map((c, i) => A.inn(F.tx(90 + i * 56, 60, c, { s: 60, f: FREK[i] }), .3 + i * .5)).join(""), { alt: "sol", maks: 330 }) },
    { t: "Gjør én bokstav helt ferdig. Så tar du den neste.", f: skriv("is") },
    { t: "Alle bokstavene står på den samme linja, som fugler på en ledning.", f: skriv("sol") },
    { t: "La bokstavene stå tett, men uten å krasje. Si lyden mens du skriver, så lærer du ordet samtidig.", f: skriv("ku") }
  ],
  oppgave(n, r) {
    if (r.sjanse(.22)) { const w = r.av(n < 3 ? [...ORD2.slice(0, 7), ...TIDLIG.slice(0, 8)] : ORD3), v = k => F.svg(150, 84, k === "speil" ? `<text transform="translate(75 60) scale(-1 1)" font-size="54" font-weight="800" text-anchor="middle" fill="var(--ink)">${w[0]}</text>` : k === "opp" ? `<text transform="rotate(180 75 42) translate(75 60)" font-size="54" font-weight="800" text-anchor="middle" fill="var(--ink)">${w[0]}</text>` : F.tx(75, 60, w[0], { s: 54 }), { alt: "Et ord", maks: 170 }); return { type: "valg", sp: "Hvilket ord er skrevet riktig vei?", lyd: w[0], fig: bilde(w[1], 60), svar: { f: v() }, feil: [{ f: v("speil") }, ...(n > 1 ? [{ f: v("opp") }] : [])], hint: "Vi skriver fra venstre mot høyre, og bokstavene står på linja.", losning: [{ t: `Slik skriver vi **${w[0]}**.`, f: skriv(w[0]) }] }; }
    const w = r.av([ORD2.filter(x => /^[a-zæøå]+$/.test(x[0])), TIDLIG, ORD3, [...ORD3, ...ORD4.filter(x => x[0].length === 4)], ORD4.filter(x => x[0].length > 3)][n - 1]);
    return { ...(n > 2 && r.sjanse(.4) ? selv(w[0], `Skriv **${w[0]}** på egen hånd.`) : spor(w[0])), fig: bilde(w[1], 64) };
  }
});
ferdighet({
  id: "s0-forste-ord", fag: "skriving", trinn: 0, kap: "De første ordene", navn: "Skriv dine første ord", ikon: "⭐", om: "Hør ordet, og skriv det selv: is, sol, ku og mus.",
  forklar: () => [
    { t: "Nå er du klar til å skrive ord helt selv!", f: F.brikker(["i", "s"], { farger: ["rod", "bla"] }) },
    { t: "**1.** Si ordet sakte. **2.** Hør den første lyden, og skriv bokstaven. **3.** Hør den neste.", f: lyder("mus", "🐭") },
    { t: "Les ordet når du er ferdig. Sett fingeren under hver bokstav.", f: F.svg(220, 100, F.tx(110, 58, "ku", { s: 64 }) + A.flytt(`<text x="78" y="98" font-size="30" text-anchor="middle">👆</text>`, { til: [58, 0], d: .5, v: 1.4 }), { alt: "ku", maks: 260 }) },
    { t: "Ble en lyd feil? Si ordet en gang til, og bytt bokstaven. Alle som skriver, må rette av og til.", f: bytt("sel", "sol") }
  ],
  oppgave: (n, r) => nivaa(r, n, [
    r => { const w = r.av(TIDLIG); return hull(w, r, 0); },
    r => { const w = r.av([...ORD2.filter(x => /^(is|ku|ro|se|le|ri|sy|te|by|fe)$/.test(x[0])), ...TIDLIG.slice(0, 6)]); return r.sjanse(.6) ? diktat(w, { haand: true }) : hull(w, r, w[0].length - 1); },
    r => diktat(r.av([...ORD2.slice(0, 8), ...TIDLIG])),
    r => { const w = r.av(ORD3.slice(0, 24)); return r.sjanse(.5) ? diktat(w) : diktat(w, { haand: true }); },
    r => diktat(r.av([...ORD3, ...ORD4.filter(x => x[0].length === 4).slice(0, 12)]))
  ])
});

/* ---------- Ord med fire lyder ---------- */
const ORD4 = L("fisk|🐟;hest|🐴;melk|🥛|Jeg drikker et glass melk.;vest|🦺;kost|🧹|Vi feier med en kost.;sint|😠|Jeg ble sint da tårnet falt.;saks|✂️;heks|🧙‍♀️;kurv|🧺|Vi legger eplene i en kurv.;telt|⛺;park|🏞️|Vi leker i en park.;vekt|⚖️|Kokken veier mel på en vekt.;laks|🍣|Laks er en fisk.;rose|🌹;hare|🐇|En hare hopper fort.;pute|🛏️|Hodet ligger på en pute.;nese|👃;kake|🎂;pose|🛍️;lese|📖|Jeg liker å lese en bok.;gave|🎁;ugle|🦉;eple|🍎;måne|🌙;løve|🦁;pære|🍐;høne|🐔|En høne legger egg.;luft|💨|Vi puster inn luft.;kalv|🐄|Kua har en kalv.");

/* ---------- Mønstre, siste lyd, ord med to og tre lyder, navnelapper og lister ---------- */
// Mønstre laget av bokstavformer: gjerde, fjell, bølger, baller
const MONST = L("I|et gjerde|🐑;V|taggete tenner|🦖;O|baller på rad|⚽;U|kopper på rad|☕;C|små måner|🌙;W|store bølger|🌊;S|slanger|🐍;L|støvler på rad|🥾;T|bord på rad|🍽️;A|telt på rad|⛺;M|fjell på rad|🏔️;l|lange strå|🌾;o|perler på en snor|📿;u|små bølger|🌊;n|små broer|🌉;c|smale måner|🌙;v|små tagger|🦔;m|hopp, hopp, hopp|🐇;e|krøller|🐑");
ferdighet({
  id: "s0-monster", fag: "skriving", trinn: 0, kap: "Følg strekene", navn: "Mønstre med fingeren", ikon: "〰️", om: "Lag gjerder, bølger og baller på rad.", uprovd: true,
  forklar: () => [
    { t: "Før vi skriver bokstaver, varmer vi opp hånda. Vi lager **mønstre**!", f: skriv("VVV") },
    { t: "Et mønster er noe som kommer om igjen og om igjen. Strek, ball, strek, ball …", f: F.brikker(["I", "O", "I", "O", "I", "O"], { farger: ["rod", "bla", "rod", "bla", "rod", "bla"], s: 34 }) },
    { t: "Vi begynner alltid til **venstre**, og går mot **høyre**. Den veien skriver og leser vi også.", f: F.svg(300, 90, A.tegn(F.linje(16, 78, 284, 78, { f: "graa", b: 4, pil: true }), 0, 1.4) + [0, 1, 2, 3].map(i => A.inn(F.tx(60 + i * 60, 58, "O", { s: 50, f: FREK[i] }), .3 + i * .35)).join(""), { alt: "Baller fra venstre mot høyre", maks: 330 }) },
    { t: "Hold lett, og ta det med ro. En rolig finger lager de fineste bølgene.", f: skriv("UUU") }
  ],
  oppgave(n, r) {
    const s = r.tall(), [c, navn, e] = r.av(n < 2 ? MONST.slice(0, 8) : MONST);
    if (s < .5) { const k = n < 2 ? r.hel(2, 3) : r.hel(3, n < 4 ? 4 : 5), o = c.repeat(k); return { ...(n > 3 && r.sjanse(.6) ? selv(o) : spor(o)), sp: n > 3 ? `Lag **${navn}**. Skriv: ${o}` : `Lag **${navn}**. Følg strekene.`, les: n > 3 ? `Lag ${navn}. Skriv dem på rad, fra venstre mot høyre.` : `Lag ${navn}. Følg strekene.`, fig: bilde(e, 54), hint: "Begynn til venstre. Gjør én ferdig, og så den neste.", losning: [{ t: `Slik lager du ${navn}.`, f: skriv(o) }] }; }
    const T1 = n < 3 ? [..."IOVS"] : n < 5 ? [..."IOVSLTCU"] : [..."bdpqnumw"], [a, b, d] = r.trekk(T1, 3), M = n < 2 ? [a, b, a, b, a, b] : r.av([[a, b, a, b, a, b], [a, a, b, a, a, b], [a, b, b, a, b, b], ...(n > 2 ? [[a, b, d, a, b, d]] : [])]), i = n < 4 ? 5 : r.hel(2, 5), los = [{ t: `Mønsteret er **${M.slice(0, M[0] === M[3] && M[1] === M[4] && M[2] === M[5] && M[0] !== M[2] || M[0] === M[1] ? 3 : 2).join(" ")}**, om og om igjen.`, f: F.brikker(M, { farger: M.map(x => x === a ? "rod" : x === b ? "bla" : "gronn"), s: 34 }) }];
    if (s < .8) return { type: "valg", sp: i === 5 ? "Hva kommer til slutt i mønsteret?" : "Hva mangler i mønsteret?", fig: F.brikker(M.map((x, j) => j === i ? "?" : x), { farger: M.map((x, j) => j === i ? "graa" : x === a ? "rod" : x === b ? "bla" : "gronn"), s: 34 }), svar: M[i], feil: [a, b, d].filter(x => x !== M[i]).slice(0, n < 2 ? 1 : 2), hint: "Si mønsteret høyt mens du peker.", losning: los };
    const kort3 = [a, b, a, b].join(""); return { ...spor(kort3), sp: "Følg mønsteret med fingeren.", hint: "Begynn til venstre.", losning: [{ t: `Mønsteret er **${a} ${b}**, om og om igjen.`, f: skriv(kort3) }] };
  }
});

// Siste lyd: bare ord der den siste bokstaven sier sin egen lyd
const SISTE = L("sol|☀️;mus|🐭;hus|🏠;bil|🚗;pil|🏹;rev|🦊;ulv|🐺;hest|🐴;fisk|🐟;gris|🐷;løk|🧅;bok|📖;fot|🦶;båt|⛵;dør|🚪;mur|🧱;nål|🪡;lås|🔒;is|🍦;lys|🕯️;telt|⛺;melk|🥛;saks|✂️;ost|🧀;kost|🧹;krok|🪝;stol|🪑;arm|💪|Hånda sitter på en arm.;ark|📄|Jeg tegner på et ark.;heks|🧙‍♀️;robot|🤖;tomat|🍅;potet|🥔;kanin|🐰;banan|🍌;gitar|🎸;sitron|🍋;elefant|🐘;ku|🐄;ski|🎿;fly|✈️;sko|👟;tre|🌳");
const sisteAv = w => [...w[0]].pop(), sisteFig = w => lyder(w[0], w[1], { f: [...w[0]].map((_, i, a) => i === a.length - 1 ? "rod" : undefined) });
ferdighet({
  id: "s0-siste-bokstav", fag: "skriving", trinn: 0, kap: "Lyd og bokstav", navn: "Siste bokstav i ordet", ikon: "🔚", om: "Hør hva ordet slutter på, og skriv bokstaven.",
  forklar: () => [
    { t: "Når vi skriver et ord, må vi få med **alle** lydene. Også den siste!", f: sisteFig(["sol", "☀️"]) },
    { t: "Si ordet sakte, og stopp på slutten: bi-**l**. Hva gjør tunga?", les: "Si ordet sakte, og stopp på slutten. Bil. Hva gjør tunga?", f: sisteFig(["bil", "🚗"]) },
    { t: "Hu**s** og mu**s** slutter likt. Da skal de ha samme bokstav til slutt.", les: "Hus og mus slutter likt. Da skal de ha samme bokstav til slutt.", f: kasser([["S", ["🏠 hus", "🐭 mus"]], ["T", ["⛵ båt", "🦶 fot"]]]) },
    { t: "Glemmer vi den siste bokstaven, blir det et annet ord. **Is** uten s er bare **i**!", f: lyder("is", "🍦", { hull: 1 }) }
  ],
  oppgave(n, r) {
    const l = n < 3 ? SISTE.filter(w => w[0].length < 5) : SISTE, w = r.av(l), c = sisteAv(w), los = [{ t: `**${stor(w[0])}** slutter på **${c}**.`, f: sisteFig(w) }], hint = "Si ordet sakte. Hvilken lyd kommer helt til slutt?", s = r.tall(), S = x => n < 3 ? x.toUpperCase() : x, fe = r.trekk([..."slrtkmnv"].filter(x => x !== c && !w[0].includes(x)), n < 2 ? 2 : 3);
    if (n < 3 && s < .5 || s < .15) return { type: "valg", sp: "Hvilken bokstav slutter ordet på?", lyd: w[0], ...uten(w), fig: bilde(w[1]), svar: S(c), feil: fe.map(S), hint, losning: los };
    if (s < (n < 3 ? .7 : .35)) return hull(w, r, w[0].length - 1, { sp: "Hvilken bokstav mangler til slutt?", hint, losning: los });
    if (n > 1 && s < .55) { const g = r.trekk([..."slrtk"], 2), a = g.map(x => r.trekk(SISTE.filter(q => sisteAv(q) === x && !/^(lys|ark|ost|arm|melk)$/.test(q[0])), 2)); return { type: "sorter", sp: "Hvilken bokstav slutter ordet på?", les: `Hvilken bokstav slutter ordet på? Du ser ${r.bland(a.flat()).map(q => q[0]).join(", ")}.`, kurver: g.map(x => x.toUpperCase()), ting: a.flatMap((x, i) => x.map(q => [{ f: bilde(q[1], 54) }, i])), hint, losning: [{ t: a.map((x, i) => `${x.map(q => stor(q[0])).join(" og ")} slutter på **${g[i].toUpperCase()}**.`).join(" "), f: kasser(a.map((x, i) => [g[i].toUpperCase(), x.map(q => q[1] + " " + q[0])])) }] }; }
    return { type: n > 3 || r.sjanse(.4) ? "haand" : "tekst", sp: "Skriv den **siste** bokstaven i ordet.", lyd: w[0], ...uten(w), fig: bilde(w[1]), ord: c, svar: c, hint, losning: los };
  }
});

// Ord man kan lese galt fordi én bokstav er byttet. Brukes i «Hvilket ord er riktig skrevet?»
const nestenOrd = (o, r, n) => { const ut = []; let v = 0; while (ut.length < n && v++ < 60) { const i = r.hel(0, o.length - 1), c = r.av(VOK.includes(o[i]) ? VOK.filter(x => x !== "æ") : [..."slmnrtkbfpvg"]), q = o.slice(0, i) + c + o.slice(i + 1); if (q !== o && !ut.includes(q) && !daarlig(o, i, c) && !/^(ku|du|nu|bru|lauk|sne|knæ|kål|mylk|hane)$/.test(q)) ut.push(q); } return ut; };
const skrivOrd = (id, navn, ikon, om, lister, forklar) => ferdighet({
  id, fag: "skriving", trinn: 0, kap: "De første ordene", navn, ikon, om, forklar,
  oppgave(n, r) {
    const w = r.av(lister[n - 1]), o = w[0], s = r.tall(), los = [stav(o, w[1])], fel = { lyd: lydTekst(w), ...uten(w), fig: bilde(w[1]), losning: los };
    if (s < [.4, .25, .2, .15, .1][n - 1]) return hull(w, r, n < 2 ? 0 : r.hel(0, o.length - 1));
    if (s < [.6, .4, .32, .25, .2][n - 1]) return { type: "valg", sp: "Hvilket ord hører til bildet?", ...fel, svar: o, feil: nestenOrd(o, r, n < 3 ? 1 : 2), hint: "Les ordene sakte. Pek på hver bokstav." };
    if (s < [.8, .62, .5, .4, .3][n - 1]) return byggOrd(w, r, n < 3 ? 0 : n < 5 ? 1 : 3);
    if (n > 3 && s < .6) { const k = w[1].codePointAt(0) < 256, v = r.bland(lister[n - 1].filter(q => !q[2] && q[0] !== o)).slice(0, 1)[0], a = w[2] || k ? r.bland(lister[n - 1].filter(q => !q[2] && q[0] !== v[0]))[0] : w; return { type: "fyll", sp: "Skriv ordene til bildene.", les: `Skriv ordene til bildene: ${a[0]} og ${v[0]}.`, lyd: `${a[0]} og ${v[0]}`, fig: bilde(a[1] + " " + v[1], 70), tekst: `[${a[0]}] og [${v[0]}]`, svar: a[0] + v[0], hint: "Ta ett ord om gangen. Si det sakte.", losning: [stav(a[0], a[1]), stav(v[0], v[1])] }; }
    return diktat(w, { haand: r.sjanse(.5) });
  }
});
const TOL = ORD2.filter(w => /^(is|ku|ro|se|le|sy|te|by|fe|gå|tå|ni|ti|to|ja|ri)$/.test(w[0]));
skrivOrd("s0-ord2", "Skriv ord med to lyder", "is", "To lyder, to bokstaver: is, ku, te og gå.", [TOL, TOL, [...TOL, ...ORD2], ORD2, ORD2], () => [
  { t: "Et ord med **to lyder** trenger bare to bokstaver. Det klarer du!", f: lyder("is", "🍦", { f: ["rod", "bla"] }) },
  { t: "Si ordet sakte. Hva hører du først? Skriv den bokstaven.", f: lyder("te", "🍵", { hull: 1, f: ["rod"] }) },
  { t: "Hva hører du etterpå? Skriv den ved siden av.", f: lyder("te", "🍵", { f: ["graa", "rod"] }) },
  { t: "Les ordet du skrev. Ble det riktig? Hurra! Ble det rart? Prøv en gang til.", f: F.svg(220, 100, F.tx(110, 58, "te", { s: 64 }) + A.flytt(`<text x="84" y="98" font-size="30" text-anchor="middle">👆</text>`, { til: [44, 0], d: .5, v: 1.4 }), { alt: "te", maks: 260 }) },
  { t: "Pass på rekkefølgen! **se** og **es** har de samme bokstavene, men bare ett av dem er det du gjør med øynene.", f: F.svg(290, 84, F.tx(74, 56, "se", { s: 48, f: "gronn" }) + F.tx(145, 54, "👀", { s: 36 }) + A.inn(F.tx(222, 56, "es", { s: 48, f: "rod" }), .8), { alt: "se og es", maks: 320 }) }
]);
const TRE1 = ORD3.filter(w => O("sol mus rev ris løk lås nål mål mur sag fot lys bil hus bok båt").includes(w[0])), TRE2 = ORD3.filter(w => !/ai|ie|ue/.test(w[0]) && !w[2] && !/^(sko|fly|snø|blå|frø|tre|kne)$/.test(w[0])), TRE3 = ORD3.filter(w => /^(sko|fly|snø|blå|frø|tre|kne)$/.test(w[0]));
skrivOrd("s0-ord3", "Skriv ord med tre lyder", "sol", "Skriv sol, bil, rev og mange andre ord.", [TRE1, TRE2, [...TRE2, ...TRE3], [...TRE2, ...TRE3, ...ORD3], [...TRE3, ...ORD3, ...ORD4.filter(w => w[0].length === 4)]], () => [
  { t: "Nå tar vi med én lyd til. **Sol** har tre: først, midten og sist.", f: lyder("sol", "☀️", { f: ["rod", "bla", "gronn"] }) },
  { t: "Den **første** lyden er lett å høre. Skriv den først.", f: lyder(["m", "", ""], "🐭", { f: ["rod"] }) },
  { t: "Den **siste** lyden er også ganske lett. Men la det være plass i midten!", f: lyder(["m", "", "s"], "🐭", { f: ["rod", "graa", "gronn"] }) },
  { t: "Lyden i **midten** gjemmer seg. Dra ut ordet: muuuus. Der er den!", les: "Lyden i midten gjemmer seg. Dra ut ordet, som en strikk. Der er den!", f: lyder("mus", "🐭", { f: ["rod", "bla", "gronn"] }) },
  { t: "Vanlig feil: å hoppe over lyden i midten. **ms** kan ingen lese. Les alltid ordet etterpå.", f: F.svg(290, 84, F.tx(70, 56, "ms", { s: 48, f: "rod" }) + F.tx(145, 54, "→", { s: 36, f: "graa" }) + A.inn(F.tx(222, 56, "mus", { s: 48, f: "gronn" }), .8), { alt: "ms blir mus", maks: 320 }) }
]);

// Navn på dyr, kosedyr og barn. Vanlige, korte og lydrette
const LAPP = L("Pus|🐱;Bo|🧸;Ulla|🐑;Mia|👧;Ali|👦;Ida|👧;Ola|👦;Lea|👧;Emil|👦;Tor|🐴;Rosa|🐄;Bamse|🧸;Tiger|🐯;Pia|🐰;Kim|🧒;Omar|👦;Nora|👧;Lam|🐑;Lise|🐭;Pål|🐸;Mina|👧;Sami|👦;Prikk|🐞;Snute|🐷;Amir|👦;Tuva|👧;Loppe|🐶;Leo|🦁;Milo|🐶;Fia|🦊;Isa|🧒;Rex|🦖").filter(w => !/^(Lam|Tiger|Rex)$/.test(w[0]));
const lappFig = (t, e = "", { hull = -1 } = {}) => { const b = Math.max(120, bredde(t, 36) + 44), x = e ? 80 : 4; return F.svg(x + b + 6, 92, (e ? `<text x="38" y="66" font-size="54" text-anchor="middle">${e}</text>` : "") + `<path d="M${x + 14} 12h${rd(b - 14)}v66H${x + 14}L${x} 45z" fill="var(--kort)" stroke="var(--ink)" stroke-width="3" stroke-linejoin="round"/><circle cx="${x + 18}" cy="45" r="5" fill="none" stroke="var(--ink)" stroke-width="2.5"/>` + F.tx(x + b / 2 + 8, 58, hull >= 0 ? [...t].map((c, i) => i === hull ? "_" : c).join("") : t, { s: 36 }), { alt: "Navnelapp", maks: (x + b) * 1.3 }); };
ferdighet({
  id: "s0-navnelapp", fag: "skriving", trinn: 0, kap: "Skriv til noe", navn: "Navnelapper", ikon: "🏷️", om: "Skriv navnelapper til bamser, dyr og barn.", uprovd: true,
  forklar: () => [
    { t: "Vi skriver fordi det er **nyttig**. En navnelapp forteller hvem som eier noe, eller hva noen heter.", f: lappFig("Pus", "🐱") },
    { t: "Navnet begynner alltid med **stor** bokstav. Resten er små.", f: ord([["P", "rod"], ["us", "bla"]], { s: 76 }) },
    { t: "Hvorfor? Den store bokstaven sier: Hallo! Her kommer et **navn**.", f: F.svg(300, 92, F.tx(80, 62, "pus", { s: 46, f: "graa" }) + F.tx(150, 58, "→", { s: 34, f: "graa" }) + A.inn(F.tx(226, 62, "Pus", { s: 52, f: "rod" }), .6), { alt: "pus blir Pus", maks: 330 }) },
    { t: "Triks: Lag en lapp til bamsen din på ordentlig etterpå. Da husker du bokstavene enda bedre!", f: lappFig("Bo", "🧸") }
  ],
  oppgave(n, r) {
    const w = r.av(n < 3 ? LAPP.filter(x => x[0].length < 5) : LAPP.filter(x => !/(.)\1/.test(x[0]))), o = w[0], s = r.tall(), los = [{ t: `Navnet er **${o}**. Stor bokstav først.`, f: lappFig(o, w[1]) }], fig = bilde(w[1], 64), andreN = r.trekk(LAPP.filter(x => x[0] !== o && (n < 3 || x[0].length === o.length || x[0][0] === o[0])), Math.min(n < 3 ? 2 : 3, 2 + (n > 2)));
    if (s < (n < 3 ? .35 : .15)) return { type: "valg", sp: "Hvilken lapp skal vi bruke?", les: `Navnet er ${o}. Hvilken lapp skal vi bruke?`, lyd: `Navnet er ${o}.`, lydtekst: `Navnet er ${o.toUpperCase()}.`, fig, svar: o, feil: andreN.map(x => x[0]), hint: "Hvilken lyd begynner navnet på?", losning: los };
    if (s < (n < 3 ? .6 : .35)) return { type: "valg", sp: "Hvilken lapp er skrevet riktig?", les: `Navnet er ${o}. Hvilken lapp er skrevet riktig?`, lyd: `Navnet er ${o}.`, lydtekst: `Navnet er ${o.toUpperCase()}.`, fig, svar: { f: lappFig(o) }, feil: [{ f: lappFig(liten(o)) }, ...(n > 2 ? [{ f: lappFig(liten(o).slice(0, -1) + o.slice(-1).toUpperCase()) }] : [])], hint: "Hvor skal den store bokstaven stå?", losning: los };
    if (s < .72 && n < 4) return { type: "haand", spor: true, sp: `Lag navnelappen. Følg strekene: **${o}**`, les: `Lag navnelappen til ${o}. Følg strekene.`, fig, ord: o, svar: o, hint: "Stor bokstav først. Så de små.", losning: [{ t: "Én bokstav om gangen.", f: skriv(o) }] };
    if (n < 3 || s < .55) { const f = r.trekk([..."BSMTPLRNKE"].filter(c => c !== o[0]), 1); return { type: "fyll", sp: "Hva mangler på lappen?", les: `Navnet er ${o}. Hva mangler på lappen?`, lyd: o, lydtekst: `Navnet er ${o.toUpperCase()}.`, fig, tekst: `[${o[0]}|${o[0].toLowerCase()}|${f[0]}]${o.slice(1)}`, svar: o, hint: "Navn begynner med stor bokstav.", losning: los }; }
    return { type: r.sjanse(.5) ? "haand" : "tekst", sp: "Hør navnet. Skriv det på lappen.", lyd: `${o}. ${o}.`, lydtekst: `Navnet er ${o.toUpperCase()}. Skriv det med stor bokstav først og små etterpå.`, fig, ord: o, svar: o, noye: true, haand: false, hint: "Si navnet sakte. Stor bokstav først!", losning: los };
  }
});

const VARER = L("is|🍦;ost|🧀;løk|🧅;ris|🍚;te|🍵;egg|🥚;kål|🥬;eple|🍎;kake|🎂;pære|🍐;melk|🥛;fisk|🐟;pai|🥧;såpe|🧼;saks|✂️;ball|⚽;banan|🍌;tomat|🍅;potet|🥔;sopp|🍄;brød|🍞;bær|🫐"), VLETT = VARER.filter(w => w[0].length < 4 && !/^(egg|pai|bær)$/.test(w[0]));
const listeFig = (l, { hull = -1 } = {}) => F.svg(210, 40 + l.length * 40, `<rect x="4" y="4" width="202" height="${32 + l.length * 40}" rx="12" fill="var(--kort)" stroke="var(--ink)" stroke-width="3"/><path d="M4 26h202" stroke="${FARGE.bla}" stroke-width="3"/>` + l.map((w, i) => `<text x="38" y="${62 + i * 40}" font-size="28" text-anchor="middle">${w[1]}</text>` + F.tx(66, 62 + i * 40, i === hull ? "…" : w[0], { s: 26, a: "start", f: i === hull ? "rod" : "ink" })).join(""), { alt: "En handleliste", maks: 250 });
ferdighet({
  id: "s0-liste", fag: "skriving", trinn: 0, kap: "Skriv til noe", navn: "Handlelista", ikon: "🛒", om: "Skriv det vi skal kjøpe, så ingen glemmer noe.",
  forklar: () => [
    { t: "Skal vi kjøpe is, ost og te? Da skriver vi en **liste**, så husker vi alt.", f: listeFig([["is", "🍦"], ["ost", "🧀"], ["te", "🍵"]]) },
    { t: "En liste har **ett ord på hver linje**. Da er den lett å lese.", f: ark(["{rod:is}", "{bla:ost}", "{gronn:te}"], { s: 24 }) },
    { t: "Hør på ordet, én lyd om gangen, og skriv det: o – s – t.", les: "Hør på ordet, én lyd om gangen, og skriv det. Ost.", f: lyder("ost", "🧀") },
    { t: "Tegn gjerne ved siden av ordene! Bilder og ord hjelper hverandre.", f: listeFig([["løk", "🧅"], ["ris", "🍚"]]) }
  ],
  oppgave(n, r) {
    const P = n < 3 ? VLETT : n < 4 ? VARER.filter(w => w[0].length < 5) : VARER, w = r.av(P.filter(x => !/(.)\1|brød|kål|bær/.test(x[0]))), l = r.bland([w, ...r.trekk(P.filter(x => x !== w), n < 3 ? 2 : 3)]), i = l.indexOf(w),   /* w skrives: lydrett, og bildet kan ikke bety noe annet */ s = r.tall(), los = [stav(w[0], w[1])];
    if (s < .28) { const av = r.trekk(P.filter(x => !l.includes(x)), n < 3 ? 1 : 2); return { type: "valg", sp: "Hvilket ord mangler på lista?", les: `Hvilket ord mangler på lista? Det skal stå ${w[0]}.`, fig: listeFig(l, { hull: i }), svar: w[0], feil: (n > 2 ? nestenOrd(w[0], r, 2) : av.map(x => x[0]).concat(nestenOrd(w[0], r, 1))), hint: "Si ordet sakte. Les så ordene du kan velge.", losning: los }; }
    if (s < .5) return { type: "par", sp: "Les lista. Finn riktig vare.", par: l.map(x => [x[0], { f: bilde(x[1], 54) }]), hint: "Les ett ord om gangen.", losning: [{ t: "Slik ser lista ut:", f: listeFig(l) }] };
    if (s < .66) { const med = l.slice(0, n < 3 ? 2 : 3), ikke = r.trekk(P.filter(x => !l.includes(x)), n < 3 ? 1 : 2); return { type: "flervalg", sp: "Hva skal vi kjøpe? Les lista, og finn alt.", fig: ark(med.map(x => x[0]), { s: 24 }), riktige: med.map(x => ({ f: bilde(x[1], 54) })), feil: ikke.map(x => ({ f: bilde(x[1], 54) })), hint: "Les én linje om gangen.", losning: [{ t: `På lista står ${med.map(x => `**${x[0]}**`).join(", ")}.`, f: listeFig(med) }] }; }
    return { type: "tekst", sp: "Skriv ordet som mangler på lista.", les: `Skriv ordet som mangler på lista: ${w[0]}.`, lyd: w[0], fig: listeFig(l, { hull: i }), svar: w[0], hint: "Si ordet sakte. Hvilken lyd kommer først?", losning: los };
  }
});
}
