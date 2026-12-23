/* Stjernereisen: KRLE 3. trinn, del 1: fortellinger fra Bibelen, islam, buddhismen og hinduismen. Formatet står i OPPSKRIFT.md, og planen i plan/krle-3.js. */
{
const TRINN = 3;
/* ---------- Bilder ----------
   Et bilde skrives som en kort kode, også rett i teksten til et svar: «¤=islam», «¤moses:busk den brennende busken».
   moses:busk = én rute (F.rute), =islam = et symbol, *kirkeute = hele tegningen, #sokrates = en filosof, hjul:4.5 = årshjulet med pil, ellers et utsnitt fra tabellen UT */
const UT = {
  "alter": ["kirke", 150, 118, 100, 88], "font": ["kirke", 102, 150, 68, 58], "orgel": ["kirke", 2, 60, 120, 112], "kirkekors": ["kirkeute", 102, 0, 50, 46], "taarn": ["kirkeute", 66, 0, 124, 120], "drage": ["stavkirke", 78, 62, 66, 60], "kirkevindu": ["kirke", 300, 34, 88, 84],
  "kuppel": ["moskeute", 116, 2, 142, 130], "minaret": ["moskeute", 254, 0, 130, 122], "nisje": ["moske", 136, 74, 118, 106], "teppe": ["moske", 110, 216, 150, 104], "vask": ["moske", 0, 160, 100, 92], "koranen": ["moske", 298, 218, 84, 66],
  "skap": ["synagoge", 132, 66, 122, 112], "menora": ["synagoge", 84, 128, 76, 72], "torarull": ["synagoge", 140, 166, 116, 74], "evigelys": ["synagoge", 168, 76, 60, 56],
  "klokke": ["hindutempel", 80, 14, 86, 82], "gaver": ["hindutempel", 124, 194, 116, 62], "monster": ["hindutempel", 116, 232, 160, 84], "ganesha": ["hinduguder", 10, 30, 120, 120], "lakshmi": ["hinduguder", 135, 30, 120, 120], "krishna": ["hinduguder", 262, 30, 116, 116],
  "stupa": ["buddhisttempel", 4, 76, 134, 122], "flagg": ["buddhisttempel", 4, 78, 110, 72], "buddha": ["buddhisttempel", 200, 72, 124, 116], "munk": ["buddhisttempel", 28, 202, 104, 98], "bok": ["gurdwara", 116, 120, 160, 110],
  "idmat": ["id", 134, 172, 136, 88], "idgave": ["id", 278, 150, 100, 84], "dadler": ["ramadan", 66, 196, 104, 76], "dreidel": ["hanukka", 34, 208, 70, 66], "diya": ["diwali", 8, 206, 100, 80], "fyr": ["diwali", 262, 2, 126, 88], "farger": ["holi", 278, 210, 110, 60], "lykter": ["vesak", 4, 2, 136, 122],
  "sablys": ["sabbat", 66, 122, 82, 80], "challa": ["sabbat", 132, 172, 126, 74], "matse": ["pesach", 4, 176, 116, 104], "stjernen": ["julekrybbe", 145, 2, 100, 92], "sverdflagg": ["vaisakhi", 6, 20, 96, 96], "dapsvann": ["dap", 142, 132, 130, 110], "due": ["noa", 258, 18, 100, 76], "esel": ["paske", 62, 40, 86, 78],
  "hijab": ["klaer", 8, 76, 66, 60], "kippa": ["klaer", 70, 78, 64, 58], "turban": ["klaer", 136, 70, 68, 62], "sol": ["runebomme", 120, 80, 150, 130], "kaba": ["femsoyler", 306, 90, 70, 80]
};
const BI = (k, maks = 190, o = {}) => { const q = { anim: false, maks, alt: "Tegning", ...o }; if (k[0] === "=") return F.symbol(k.slice(1), { b: Math.min(maks, 100), alt: "Tegning av et symbol" }); if (k[0] === "*") return F.bilde(k.slice(1), q); if (k[0] === "#") return `<div style="max-width:${maks}px;margin:auto">${F.filosof(k.slice(1), q)}</div>`; if (/^hjul:/.test(k)) return F.hoytidshjul({ ...q, mnd: +k.slice(5) }); if (UT[k]) return F.bilde(UT[k][0], { ...q, nr: false, utsnitt: UT[k].slice(1) }); const [b, d] = k.split(":"); if (!d) throw new Error("Ukjent bilde: " + k); return F.rute(b, d, q); };
// Tegninger på rad med tekst under: [["moses:siv", "kurven"], …]. De kommer én og én i forklaringen.
const rad = (l, { kol = Math.min(3, l.length), anim = true, maks = 150 } = {}) => `<div style="display:grid;grid-template-columns:repeat(${kol},minmax(0,1fr));gap:10px;max-width:${kol * (maks + 10)}px;margin:auto;align-items:end">${l.map((x, i) => { const [k, t] = Array.isArray(x) ? x : [x]; return `<div${anim ? ` class="a-inn" style="--d:${rd(.1 + i * .6)}s;--v:.5s;text-align:center"` : ` style="text-align:center"`}>${/^\p{Extended_Pictographic}/u.test(k) ? `<div style="font-size:52px;line-height:1.3">${k}</div>` : BI(k, maks)}${t ? `<div style="font-weight:700;font-size:15px;line-height:1.2;margin-top:4px">${escT(t)}</div>` : ""}</div>`; }).join("")}</div>`;
const em = (e, s = 62) => F.svg(92, 84, `<text x="46" y="${rd(42 + s * .36)}" font-size="${s}" text-anchor="middle">${e}</text>`, { maks: 120 });
// «🌊 🐟» = emojier på rad, «¤moses:siv ¤moses:busk» = tegninger på rad
const bilder = (s, str = 52, anim = false) => { if (s[0] === "¤") { const k = s.split(" ").map(x => x.slice(1)); return k.length < 2 ? BI(k[0], k[0][0] === "*" ? 320 : 230) : rad(k, { anim, maks: 130 }); } const l = s.split(" "); return F.svg(l.length * (str * 1.35) + 12, str * 1.4, l.map((e, i) => { const g = `<text x="${rd(6 + (i + .5) * str * 1.35)}" y="${rd(str * 1.05)}" font-size="${str}" text-anchor="middle">${e}</text>`; return anim ? A.inn(g, i * .5) : g; }).join(""), { maks: l.length * str * 1.4 + 12 }); };
/* ---------- Figurer med tekst (HTML, så linjene brekker av seg selv) ---------- */
const kort = (l, { d = .15, p = .45, s = 38, b = l.length === 3 ? 104 : 126 } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:460px;margin:0 auto">${l.map(([e, t, f], i) => `<div class="a-inn" style="--d:${rd(d + i * p)}s;flex:0 1 ${b}px;min-width:92px;padding:8px 6px;border:2.5px solid ${f ? FARGE[f] : "var(--kant)"};border-radius:14px;background:var(--felt);text-align:center;font-size:15px;line-height:1.25;font-weight:700"><span style="display:block;font-size:${s}px;line-height:1.2">${e}</span>${T(t)}</div>`).join("")}</div>`;
const punkter = (l, { d = .2, p = .8, tegn } = {}) => `<div style="display:grid;gap:8px;max-width:420px;margin:0 auto;text-align:left">${l.map((t, i) => `<div class="a-vis" style="--d:${rd(d + i * p)}s;--v:.5s;display:flex;gap:9px;background:var(--felt);border:2.5px solid var(--kant);border-radius:12px;padding:8px 12px;font-weight:700;font-size:16px;line-height:1.35"><span style="color:${FARGE[FREK[i % 6]]};flex:none">${tegn ? tegn[i] : i + 1 + "."}</span><span>${T(t)}</span></div>`).join("")}</div>`;
const prat = (l, { d = .2, p = .9 } = {}) => `<div style="max-width:420px;margin:4px auto;display:grid;gap:8px">${l.map(([e, t], i) => `<div class="a-inn" style="--d:${rd(d + i * p)}s;display:flex;gap:8px;align-items:center;flex-direction:${i % 2 ? "row-reverse" : "row"}"><span style="flex:none;font-size:34px;line-height:1">${e}</span><span style="background:var(--felt);border:2.5px solid var(--kant);border-radius:16px;padding:6px 14px;font-size:16px;line-height:1.35;font-weight:700;text-align:left">${T(t)}</span></div>`).join("")}</div>`;

/* ---------- Spørsmål ---------- */
const VINK = { valg: "Stryk først det du er sikker på er feil.", flervalg: "Ta ett svar om gangen. Mer enn ett er riktig.", sorter: "Ta én ting om gangen. Hvor passer den best?", par: "Begynn med det du er sikrest på.", rekke: "Finn det som skjedde først. Så det som skjedde sist.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tekst: "Si ordet sakte, og hør på lydene.", trykk: "Se rolig over hele tegningen først." };
const stor = t => t[0].toUpperCase() + t.slice(1), og = l => l.length < 2 ? l.join("") : l.slice(0, -1).join(", ") + " og " + l[l.length - 1];
const bit = (s, maks = 150) => { if (typeof s !== "string") return s; const q = /^¤(\S+)\s*(.*)$/.exec(s); if (q) return q[2] ? { f: BI(q[1], maks), t: q[2] } : { f: BI(q[1], maks) }; const m = /^(\S*\p{Extended_Pictographic}\S*)\s+(.+)$/u.exec(s); return m ? { f: em(m[1]), t: m[2] } : s; };
// Hver linje: nivåer|bilde|spørsmål|riktig svar|feil / feil / feil|forklaring|hint. «feil # hvorfor» gir egen melding til den som velger det.
const liste = s => s.trim().split("\n").map(l => { const x = l.split("|").map(y => y.trim()); if (x.length < 6) throw new Error("For få felt: " + l); const [n, e, sp, a, b, los, hint] = x, hvis = {}, feil = b.split(" / ").map(y => { const [q, h] = y.split(" # "); if (h) hvis[q.trim()] = h.trim(); return q.trim(); }); return { n, e, sp, a, feil, hvis, los, hint }; });
const sporsmal = (x, hint) => ({ type: "valg", sp: x.sp.replace(/\\n/g, "\n"), svar: bit(x.a), feil: x.feil.map(y => bit(y)), ...(x.e ? { fig: bilder(x.e) } : {}), losning: x.los.replace(/\\n/g, "\n"), hint: x.hint || hint, ...(Object.keys(x.hvis).length ? { hvis: x.hvis } : {}) });
// L: spørsmålene i kortform. X: ferdige oppgaver med nivå, [["23", {…}], …]. S: lesetekster, [["345", tittel, tekst, spørsmål i kortform uten nivå og bilde, figur], …].
// gen[n]: funksjoner (r, n) som lager nye oppgaver. p: hvor ofte de brukes. tip: [[mønster, hint], …] til spørsmål uten eget hint
const lag = ({ L = "", X = [], S = [], gen = {}, p = .5, tip = [], ...o }) => {
  const B = liste(L); B.forEach(x => { const h = !x.hint && tip.find(q => q[0].test(x.sp)); if (h) x.hint = h[1]; });
  const TX = S.map(([n, tittel, tekst, sp, fig]) => ({ n, tittel, tekst, sp: liste(sp.trim().split("\n").map(l => "1||" + l).join("\n")), fig }));
  ferdighet({ fag: "krle", trinn: TRINN, ...o, oppgave(n, r) {
    const G = gen[n] || [], fast = [...B.filter(x => x.n.includes(n)), ...X.filter(x => x[0].includes(n)).map(x => x[1])], t = TX.filter(x => x.n.includes(n));
    if (t.length && r.sjanse(Math.min(.11, .055 * t.length))) { const x = r.av(t); return { passasje: { tittel: x.tittel, tekst: x.tekst, ...(x.fig ? { fig: bilder(x.fig) } : {}) }, deler: x.sp.map(q => ({ ...sporsmal(q, "Let i teksten. Les den gjerne en gang til.") })) }; }
    const x = G.length && r.sjanse(Array.isArray(p) ? p[n - 1] : p) ? r.av(G)(r, n) : r.av(fast), d = x.a !== undefined && x.feil && !x.type ? sporsmal(x) : { ...x };
    if (typeof d.fig === "string" && d.fig[0] !== "<") d.fig = bilder(d.fig); return { ...d, hint: d.hint || VINK[d.type] };
  } });
};
const FV = (sp, riktige, feil, losning, hint, mer) => ({ type: "flervalg", sp, riktige, feil, losning, hint, ...mer });
const FY = (tekst, losning, hint, sp = "Fyll inn ordene som mangler.") => ({ type: "fyll", sp, tekst, losning, hint });
const PAR = (sp, par, losning, hint) => ({ type: "par", sp, par, losning, hint });
const BY = (sp, svar, losning, ogsaa, mer) => ({ type: "bygg", sp, svar, skille: " ", losning, hint: "Det første ordet har stor bokstav.", ...(ogsaa ? { ogsaa } : {}), ...mer });
// En fortelling: H = [[hendelse, hva som skjer (hel setning), bilde], …] i riktig rekkefølge
const fortelling = (navn, H, { hint = "Fortell historien for deg selv fra begynnelsen." } = {}) => {
  const vis = l => { const m = l.filter(x => x[2]); return { t: l.map((x, i) => `${i + 1}. ${x[1] || x[0] + "."}`).join("\n"), ...(m.length ? { f: rad(m.slice(0, 3).map(x => [x[2]]), { anim: false, maks: 120 }) } : {}) }; };
  return {
    rekke: (r, n) => { const k = Math.min(H.length, [3, 3, 4, 5, 6][n - 1]), i = r.trekk(H.map((_, j) => j), k).sort((a, b) => a - b), l = i.map(j => H[j]); return { type: "rekke", sp: `Sett hendelsene i riktig rekkefølge. (${navn})`, svar: l.map(x => x[0]), losning: vis(l), hint }; },
    etter: (r, n) => { const i = r.hel(0, H.length - 2), b = r.trekk(H.filter((_, j) => j !== i && j !== i + 1), 3); return { type: "valg", sp: `${navn}: Hva skjedde rett **etter** dette?\n\n«${H[i][0]}.»`, svar: H[i + 1][0], feil: b.map(x => x[0]), losning: vis([H[i], H[i + 1]]), hint }; },
    foer: (r, n) => { const i = r.hel(1, H.length - 1), b = r.trekk(H.filter((_, j) => j !== i && j !== i - 1), 3); return { type: "valg", sp: `${navn}: Hva skjedde rett **før** dette?\n\n«${H[i][0]}.»`, svar: H[i - 1][0], feil: b.map(x => x[0]), losning: vis([H[i - 1], H[i]]), hint }; },
    forst: (r, n) => { const i = r.trekk(H.map((_, j) => j), n < 3 ? 3 : 4).sort((a, b) => a - b), sist = r.sjanse(.5), k = sist ? i[i.length - 1] : i[0]; return { type: "valg", sp: `${navn}: Hva skjedde **${sist ? "sist" : "først"}**?`, svar: H[k][0], feil: i.filter(j => j !== k).map(j => H[j][0]), losning: vis(i.map(j => H[j])), hint }; },
    bilde: (r, n) => { const x = r.av(H.filter(y => y[2])), b = r.trekk(H.filter(y => y !== x && y[2] !== x[2]), n < 2 ? 2 : 3); return { type: "valg", sp: `${navn}: Hva hører til bildet?`, fig: "¤" + x[2], svar: x[0], feil: b.map(y => y[0]), losning: x[1] || x[0] + ".", hint: "Hva ser du? Et sted, et dyr, en ting?" }; },
    bilder: (r, n) => { const x = r.av(H.filter(y => y[2])), b = r.trekk([...new Set(H.filter(y => y[2] && y[2] !== x[2]).map(y => y[2]))], 2); return { type: "valg", sp: `${navn}: Hvilket bilde passer?\n\n«${x[0]}.»`, svar: bit("¤" + x[2]), feil: b.map(y => bit("¤" + y)), losning: { t: x[1] || x[0] + ".", f: BI(x[2]) }, hint: "Se etter ting som er nevnt i setningen." }; }
  };
};
// Ting i grupper: K = navnene, L = [[ting, gruppe, hvorfor, nivå], …]. Samme liste gir flere slags oppgaver.
const grupper = (K, L, { sp = "Sorter.", flere = "Velg alt som hører til **{}**.", ett = "Hva hører til **{}**?", ikke = "Hva hører **ikke** til **{}**?", hva = "Hvor hører dette til?", hint, navn = K } = {}) => {
  const liste = n => { const l = L.filter(x => (x[3] || 1) <= n && (x[3] || 1) >= n - 2); return K.every((_, k) => l.filter(x => x[1] === k).length > 2) ? l : L.filter(x => (x[3] || 1) <= Math.max(n, 2)); };
  const rent = t => t.replace(/^¤\S+\s*/, ""), linje = x => ({ t: `«${stor(rent(x[0]))}»: **${K[x[1]]}**. ${x[2] || ""}`.trim() }), andre = (l, k) => l.filter(x => x[1] !== k), av = (l, k) => l.filter(x => x[1] === k), st = x => { const t = rent(x[0]); return x[0][0] === "¤" ? bit(x[0], 90) : stor(t); };
  return {
    sorter: (r, n) => { const l = liste(n), k = r.trekk(K.map((_, i) => i), Math.min(K.length, n < 3 ? 2 : 3)).sort((a, b) => a - b), ut = k.flatMap(i => r.trekk(av(l, i), 1)), m = Math.min(7, Math.max(k.length + 2, 3 + n)); r.bland(l.filter(x => k.includes(x[1]))).forEach(x => { if (ut.length < m && !ut.includes(x)) ut.push(x); }); return { type: "sorter", sp, kurver: k.map(i => K[i]), ting: r.bland(ut).map(x => [st(x), k.indexOf(x[1])]), losning: ut.map(linje), hint }; },
    flere: (r, n) => { const l = liste(n), k = r.hel(0, K.length - 1), a = r.trekk(av(l, k), r.hel(2, 3)), b = r.trekk(andre(l, k), (n < 3 ? 5 : 6) - a.length); return { type: "flervalg", sp: flere.replace("{}", navn[k]), riktige: a.map(st), feil: b.map(st), losning: a.map(linje), hint }; },
    ett: (r, n) => { const l = liste(n), k = r.hel(0, K.length - 1), x = r.av(av(l, k)), f = r.trekk(andre(l, k), 3); return { type: "valg", sp: ett.replace("{}", navn[k]), svar: st(x), feil: f.map(st), losning: [linje(x), ...f.slice(0, 2).map(linje)], hint }; },
    ikke: (r, n) => { const l = liste(n), k = r.av(K.map((_, i) => i).filter(i => av(l, i).length > 2)), x = r.av(andre(l, k)), f = r.trekk(av(l, k), 3); return { type: "valg", sp: ikke.replace("{}", navn[k]), svar: st(x), feil: f.map(st), losning: [linje(x), { t: `De andre hører til **${K[k]}**.` }], hint }; },
    hva: (r, n) => { const x = r.av(liste(n)), f = r.trekk(K.filter((_, i) => i !== x[1]), 3), b = x[0][0] === "¤", t = rent(x[0]); return { type: "valg", sp: b && !t ? hva : `${hva}\n\n«${stor(t)}»`, ...(b ? { fig: bilder(x[0].split(" ")[0]) } : {}), svar: K[x[1]], feil: f, losning: linje(x).t, hint }; }
  };
};
// Par som hører sammen: L = [[a, b, forklaring, nivå], …]. ab og ba er spørsmålene hver vei, med {} der ordet skal stå.
const parliste = (L, { sp = "Finn parene som hører sammen.", ab = "Hva betyr «{}»?", ba = "Hvilket ord passer?\n\n«{}»", hint, hintBa } = {}) => {
  const liste = n => { const l = L.filter(x => (x[3] || 1) <= n && (x[3] || 1) >= n - 2); return l.length > 5 ? l : L.filter(x => (x[3] || 1) <= Math.max(n, 2)); }, ulik = (r, l, x, i) => { const ut = []; r.bland(l).forEach(y => { if (ut.length < 3 && y[0] !== x[0] && y[1] !== x[1] && !ut.includes(y[i])) ut.push(y[i]); }); return ut; }, st = t => t[0] === "¤" ? bit(t, 100) : stor(t);
  const forkl = x => x[2] || `**${stor(x[0])}:** ${x[1]}.`;
  return {
    par: (r, n) => { const ut = []; r.bland(liste(n)).forEach(x => { if (ut.length < Math.min(5, 3 + Math.floor(n / 2)) && !ut.some(y => y[0] === x[0] || y[1] === x[1])) ut.push(x); }); return { type: "par", sp, par: ut.map(x => [st(x[0]), st(x[1])]), losning: ut.map(x => ({ t: forkl(x) })), hint }; },
    ab: (r, n) => { const l = liste(n), x = r.av(l); return { type: "valg", sp: ab.replace("{}", x[0]), svar: st(x[1]), feil: ulik(r, l, x, 1).map(st), losning: forkl(x), hint }; },
    ba: (r, n) => { const l = liste(n), x = r.av(l); return { type: "valg", sp: ba.replace("{}", x[1]), svar: st(x[0]), feil: ulik(r, l, x, 0).map(st), losning: forkl(x), hint: hintBa || hint }; }
  };
};
// Finn setningen som ikke stemmer: sanne = [setninger], gale = [[setning, hva som er riktig], …]
const feilen = (sanne, gale, { sp = "Én av setningene stemmer **ikke**. Trykk på den.", hint = "Les én setning om gangen. Har du hørt det slik i forklaringen?" } = {}) => (r, n) => { const g = r.av(gale), l = r.bland([...r.trekk(sanne, n < 3 ? 2 : 3), g[0]]); return { type: "merk", sp, biter: l, svar: [l.indexOf(g[0])], losning: `«${g[0]}» stemmer ikke. ${g[1]}`, hint }; };
// Trykk på en tegning: D = [[del, spørsmålet, forklaringen, nivå], …]. spor: samme del med spørsmålstegn, og fire navn å velge mellom.
// N: egne navn på delene når de på tegningen er for vanskelige
const tegning = (b, D, { hint = "Se rolig over hele tegningen først.", N = {}, o = {} } = {}) => {
  const alle = Object.keys(BILDER[b].deler), navn = k => (N[k] || BILDER[b].deler[k][0]).replace(/-?\n/g, m => m[0] === "-" ? "" : " "), fasit = k => ({ ...o, anim: false, lys: [k], ...(N[k] ? {} : { navn: [k] }), alt: "Tegning med svaret" }), ut = n => D.filter(x => (x[3] || 1) <= n);
  return {
    trykk: (r, n) => { const x = r.av(ut(n)); return { type: "trykk", bilde: b, svar: x[0], sp: x[1], o: { anim: false, ...o }, losning: { t: x[2], f: F.bilde(b, fasit(x[0])) }, hint, ...(x[4] ? { blant: alle.filter(k => !x[4].includes(k)) } : {}) }; },
    spor: (r, n) => { const l = ut(n), x = r.av(l), f = []; r.bland([...D.map(y => y[0]), ...alle]).forEach(k => { if (f.length < 3 && k !== x[0] && !f.includes(k) && !(x[4] || []).includes(k)) f.push(k); }); return { type: "valg", sp: "Hva heter delen med spørsmålstegnet?", fig: F.bilde(b, { ...o, anim: false, spor: x[0] }), svar: stor(navn(x[0])), feil: f.map(k => stor(navn(k))), losning: { t: x[2], f: F.bilde(b, fasit(x[0])) }, hint: "Hva ser det ut som at den brukes til?" }; }
  };
};
// Skriv ordet: L = [[spørsmål, [godtatte svar], forklaring, nivå], …]
const skriv = L => (r, n) => { const x = r.av(L.filter(y => (y[3] || 1) <= n)); return { type: "tekst", sp: x[0], svar: x[1], losning: x[2], hint: `Ordet begynner på ${x[1][0][0].toUpperCase()} og har ${tallord(x[1][0].length)} bokstaver.` }; };

/* ---------- Moses ---------- */
{
const M = fortelling("Moses", [
  ["Moren la gutten i en kurv i sivet", "Moren gjemte Moses i en kurv ved elva, så farao ikke skulle finne ham.", "moses:siv"],
  ["Datteren til farao fant kurven", "Prinsessen hørte gråt fra sivet. Hun tok med seg gutten hjem.", "moses:siv"],
  ["Moses vokste opp i slottet", "Moses ble oppdratt som et barn av slottet."],
  ["Moses rømte og ble gjeter", "Moses måtte rømme fra Egypt. Langt borte passet han sauer."],
  ["Gud talte fra en busk som brant", "Busken brant, men den brant ikke opp. Der hørte Moses stemmen til Gud.", "moses:busk"],
  ["Moses sa til farao: «La folket mitt gå!»", "Moses gikk til kongen og ba om frihet for folket."],
  ["Folket gikk tørrskodd gjennom havet", "Vannet delte seg, og folket kom seg over til den andre siden.", "moses:havet"],
  ["Moses fikk de ti bud på et fjell", "På Sinai-fjellet fikk Moses to steintavler med ti regler.", "moses:tavler"]
]);
const BUD = grupper(["et av de ti bud", "ikke et av de ti bud"], [
  ["du skal ikke stjele", 0, "Vi tar ikke det som er andres.", 1], ["du skal ikke lyve om andre", 0, "Vi sier ikke stygge ting som ikke er sanne.", 1], ["du skal hedre faren din og moren din", 0, "**Hedre** betyr å vise respekt.", 1], ["du skal ikke drepe", 0, "Livet er verdifullt.", 1], ["du skal holde hviledagen hellig", 0, "Én dag i uka er til hvile.", 1], ["du skal ikke ha andre guder enn meg", 0, "Folket skulle bare be til én gud.", 2], ["du skal ikke misunne andre det de eier", 0, "**Misunne** er å være sur fordi noen andre har noe fint.", 2],
  ["du skal alltid vinne", 1, "Det handler ikke de ti bud om.", 1], ["du skal pusse tennene to ganger om dagen", 1, "Det er et godt råd, men det står ikke i de ti bud.", 1], ["du skal bare leke med dem som er like deg", 1, "Det står ikke der. Det er heller ikke noe godt råd.", 1], ["du skal kjøre på høyre side av veien", 1, "Det er en trafikkregel i Norge.", 1], ["du skal aldri si hva du mener", 1, "Det står ikke i de ti bud.", 1], ["du skal legge deg klokka åtte", 1, "Det er en regel noen har hjemme.", 2], ["du skal slå tilbake når noen slår deg", 1, "Det står ikke i de ti bud.", 2], ["du skal bli så rik som mulig", 1, "Det står ikke i de ti bud.", 2]
], { sp: "Hva står i de ti bud, og hva står ikke der?", hva: "Er dette et av de ti bud?", flere: "Velg alt som er **{}**.", ett: "Hva er **{}**?", hint: "De ti bud handler om Gud, om hvile og om å være god mot andre." });
const ORD = parliste([
  ["farao", "kongen i Egypt", 0, 1], ["en slave", "en som må arbeide uten lønn og ikke er fri", 0, 1], ["et bud", "en viktig regel", 0, 1], ["en gjeter", "en som passer på dyr", 0, 1], ["siv", "høye planter som vokser i vann", 0, 1], ["Mirjam", "storesøsteren til Moses", 0, 2], ["Aron", "broren til Moses", 0, 2], ["manna", "maten folket fikk i ørkenen", 0, 2], ["pesach", "festen der jøder minnes friheten", 0, 2], ["Sinai", "fjellet der Moses fikk de ti bud", 0, 3], ["Musa", "navnet på Moses i islam", 0, 3], ["en ørken", "et tørt sted der det nesten aldri regner", 0, 2]
], { sp: "Hva hører sammen? Finn parene.", hint: "Tenk på hvem og hva som er med i fortellingen." });
const GALT = feilen(["Bibelen forteller at Moses vokste opp i Egypt.", "Moses gjette sauer da han så busken som brant.", "Aron var broren til Moses.", "Storesøsteren passet på kurven i sivet.", "De ti bud ble skrevet på steintavler.", "Jøder, kristne og muslimer forteller om Moses.", "Folket var slaver i Egypt.", "Moses var redd og syntes oppgaven var vanskelig.", "Folket gikk lenge i ørkenen."], [
  ["Farao sa ja med en gang.", "Farao sa nei mange ganger."], ["Busken brant helt opp og ble til aske.", "Den brant uten å brenne opp."], ["Moses gledet seg til å snakke med farao.", "Moses var redd. Han sa at han ikke var flink til å snakke."], ["Moses fikk tjue bud.", "Han fikk **ti** bud."], ["Folket seilte over havet i store båter.", "Vannet delte seg, og folket gikk over."], ["Det var en fisker som fant kurven i sivet.", "Det var datteren til farao."], ["Moses var kongen i Egypt.", "Kongen het farao. Moses ledet israelittene."], ["Bare kristne forteller om Moses.", "Også jøder og muslimer forteller om ham."]
]);
lag({ id: "kr3-moses", kap: "Fortellinger fra Bibelen", navn: "Moses og friheten", ikon: "🌊", om: "Kurven i sivet, busken som brant, havet som delte seg og de ti bud.",
  forklar: () => [
    { t: "Bibelen forteller om et folk som bodde i Egypt. De het **israelittene**. Kongen i Egypt het **farao**. Han gjorde folket til **slaver**. En slave må arbeide uten lønn og får ikke bestemme over sitt eget liv.", f: kort([["👑", "farao"], ["🧱", "hardt arbeid"], ["⛓️", "ikke fri"]]) },
    { t: "Farao ville ta livet av alle de nyfødte guttene til israelittene. En mor la gutten sin i en **kurv** og gjemte den i sivet ved elva. Storesøsteren passet på.", f: BI("moses:siv", 300) },
    { t: "Datteren til farao fant kurven. Hun syntes synd på gutten og tok ham til seg. Han fikk navnet **Moses** og vokste opp i slottet. Som voksen måtte han rømme. Da ble han gjeter langt borte.", f: kort([["🧺", "funnet"], ["🏰", "slottet"], ["🐑", "gjeter"]]) },
    { t: "En dag så Moses en **busk som brant**, men som ikke brant opp. Bibelen forteller at Gud snakket til ham derfra: «Før folket mitt ut av Egypt!» Moses var redd. Broren **Aron** fikk bli med og hjelpe.", f: BI("moses:busk", 300) },
    { t: "Moses gikk til farao og sa: «**La folket mitt gå!**» Farao sa nei, om og om igjen. Så kom det ulykker over landet, som frosker, gresshopper og mørke. Til slutt sa farao ja.", f: prat([["💬", "La folket mitt gå!"], ["👑", "Nei!"], ["💬", "La folket mitt gå!"]]) },
    { t: "Men farao angret og sendte soldatene etter dem. Foran folket lå **havet**. Bibelen forteller at vannet delte seg, så alle kunne gå over på tørr grunn. De var **frie**!", f: BI("moses:havet", 300) },
    { t: "I ørkenen kom de til et fjell. Der fikk Moses **de ti bud**. Et bud er en viktig regel. «Du skal ikke stjele» er ett av dem.", f: BI("moses:tavler", 300) },
    { t: "Se hele fortellingen under ett. **Trykk** på bildene og les.", f: F.bilde("moses", { utforsk: { siv: ["sivkurven", "Moren gjemte gutten her for å redde ham."], busk: ["busken som brant", "Den brant, men ble ikke til aske. Her hørte Moses Gud."], havet: ["havet", "Vannet delte seg, og folket gikk over."], tavler: ["steintavlene", "Her sto de ti bud."] } }) },
    { t: "Jøder, kristne og muslimer forteller alle om Moses. Muslimer kaller ham **Musa**. Hver vår feirer jøder **pesach**. Da minnes de at folket ble fritt.", f: rad([["=jodedom", "jøder"], ["=kristendom", "kristne"], ["=islam", "muslimer"]]) }
  ],
  tip: [[/føl|tror du|kjen/, "Lat som du er den det handler om. Hva er på spill?"], [/bud|regel/, "Hva ville skje hvis ingen fulgte regelen?"], [/Hvem/, "Hvem har du hørt om i fortellingen? Farao, søsteren, broren eller datteren?"], [/Hvorfor/, "Tenk på hva som hadde skjedd like før."]],
  L: `
12|¤moses:siv|Hvorfor la moren gutten i en kurv?|For å redde ham|For å leke med ham / For å vaske ham / For å fange fisk|Farao ville ta livet av de nyfødte guttene. Moren gjemte sønnen for å **redde** ham.
12|🧺|Hvem fant kurven i sivet?|Datteren til farao|En fisker i båt / En soldat på vakt / Kongen selv|Det var **datteren til farao** som hørte barnet gråte.
12|👑|Hva het kongen i Egypt i denne fortellingen?|Farao|Herodes / Goliat / Noa|Kongene i Egypt ble kalt **farao**.
12|⛓️|Hva er en slave?|En som er tvunget til å arbeide|En som bor i et slott / En som selger brød / En som går på skole|En slave får ikke lønn og får ikke bestemme over seg selv.
12|¤moses:busk|Hva var rart med busken?|Den brant, men brant ikke opp|Den vokste opp ned / Den var laget av gull / Den gikk på to bein|Moses gikk nærmere fordi han lurte på hvorfor busken ikke ble til aske.
12|¤moses:havet|Hva skjedde med havet?|Vannet delte seg|Vannet frøs til is / Vannet ble søtt / Vannet forsvant for godt|Bibelen forteller at vannet delte seg, så folket kunne gå over.
12|¤moses:tavler|Hva sto på steintavlene?|De ti bud|En oppskrift på brød / Et kart over Egypt / Navnet på alle dyrene|På tavlene sto **de ti bud**, ti viktige regler.
12|🏜️|Hva arbeidet Moses med etter at han rømte?|Han passet sauer|Han bygde båter / Han solgte fisk / Han var soldat|Han var **gjeter**. Det var da han så busken.
12|🌾|Hvem passet på kurven fra land?|Storesøsteren|Bestefaren / Naboen / En hund|Storesøsteren til Moses sto og fulgte med. Hun heter ofte **Mirjam** når folk forteller.
23|💬|Hva svarte Moses da han fikk oppgaven?|At han ikke var flink til å snakke|At han gledet seg veldig / At han heller ville bli konge / At farao var vennen hans|Moses var redd. Derfor fikk han hjelp av broren **Aron**.
23|👑|Hva sa farao da Moses ba om frihet?|Nei, mange ganger|Ja, med en gang / Kanskje til neste år / Ingenting, for han sov|Farao ville ikke miste arbeiderne sine.
23|🐸|Hvilke ulykker kom over Egypt, i fortellingen?|Frosker, gresshopper og mørke|Snø, isbjørner og nordlys / Løver, tigere og bjørner / Fugler, blomster og regnbuer|Bibelen forteller om ti ulykker, eller **plager**.
23|🌊|Hvorfor kunne ikke folket bare snu ved havet?|Soldatene kom etter dem|De hadde glemt veien / De var for mette / Det var stengt på grunn av natt|Farao angret og sendte soldatene sine.
23|✡️|Hva heter den jødiske festen som minner om friheten?|Pesach|Hanukka / Diwali / Advent|**Pesach** kommer om våren. Mange familier forteller historien om Moses rundt bordet.
23|🍞|Folket måtte dra så fort at brødet ikke rakk å heve seg. Hva spiser jøder i pesach for å minnes det?|Flatt brød|Bløtkake / Boller med rosiner / Pannekaker|Det flate brødet heter **matse**.
23|☪️|Hva kaller muslimer Moses?|Musa|Yusuf / Dawud / Ibrahim|Muslimer kaller ham **Musa**. Han er en viktig profet i islam.
23|🏜️|Hva het maten folket fikk i ørkenen, i fortellingen?|Manna|Lefse / Modak / Dal|Bibelen forteller at **manna** lå på bakken om morgenen.
23|🔢|Hvor mange bud fikk Moses?|ti|to / fem / femti # Det var to steintavler, men flere bud.|Det var **ti** bud på to steintavler.
34|🧱|Hvorfor ville farao ikke la folket gå?|De arbeidet gratis for ham|De var de beste vennene hans / De skyldte ham en båt / De hadde ikke pakket ferdig|Slavene gjorde det harde arbeidet. Farao ville ikke miste dem.
34|⚖️|Hva viser fortellingen om slaveri?|At det er urett å eie andre mennesker|At konger alltid har rett / At arbeid er farlig / At sterke folk skal bestemme|Folket ropte om hjelp fordi de ble behandlet **urettferdig**.
34|🧕🏽|Datteren til farao visste at gutten var israelitt. Likevel tok hun ham med. Hva viste hun da?|Mot og medfølelse|Sinne og hevn / Latskap og kjedsomhet / Stolthet og skryt|**Medfølelse** er å kjenne at noen har det vondt, og ville hjelpe. Det var også modig, for faren hadde bestemt noe annet.
34|🫂|Moses og Aron gikk sammen til farao. Hva var bra med det?|Det er lettere å være modig sammen|Da ble farao redd for dem / Da slapp de å si noe / Da fikk de dobbel lønn|Når noe er skummelt, hjelper det å ha noen ved siden av seg.
34|🪨|Budet sier: «Du skal ikke stjele.» Hvorfor er det en god regel?|Fordi vi må kunne stole på hverandre|Fordi butikker har kamera / Fordi ting er tunge å bære / Fordi alle har nok penger|En god regel gjør at folk kan leve sammen og føle seg trygge.
34|🛌|Ett av budene handler om en dag til hvile. Hvorfor var det nytt for folk som hadde vært slaver?|Slaver fikk ikke bestemme når de skulle hvile|Slaver var aldri trøtte / Slaver sov hele dagen / Slaver likte ikke å hvile|Hviledagen viste at de var **frie** nå.
34|🗣️|«Du skal ikke lyve om andre.» Hvem bryter dette budet?|Emil, som sier at Ali tok ballen, men vet at det ikke er sant|Noor, som sier at hun ikke liker fisk / Jonas, som sier unnskyld til Mia / Ella, som forteller læreren hva hun så|Emil sier noe **usant** om en annen. Det kan gjøre stor skade.
45|📖|Hvorfor tror du jøder forteller denne historien om igjen hvert år?|For å huske hvor viktig frihet er|For å øve på å telle til ti / For å finne ut hvem som er konge / For å lære å svømme|Barna i familien stiller spørsmål, og de voksne forteller. Slik går historien videre.
45|🎶|Mennesker som var slaver i Amerika, sang sanger om Moses. Hvorfor passet fortellingen for dem?|De håpet også på frihet|De bodde også i Egypt / De ville også bli gjetere / De likte også lange ord|Fortellingen ga dem **håp**. Slike sanger synges fortsatt.
45|🤔|Folket ble fritt, men de fikk også ti regler. Hvordan kan regler passe sammen med frihet?|Regler kan passe på at alle får være fri|Regler gjør at én kan bestemme alt / Regler er bare for barn / Regler betyr at ingen er fri|Uten regler kan den sterkeste ta alt. Gode regler beskytter alle.
45|👧🏽|Søsteren til Moses var bare et barn. Hva kan vi lære av henne?|At også barn kan gjøre noe viktig|At barn aldri må være ute alene / At elver er morsomme / At voksne ikke trenger hjelp|Hun fulgte med, og hun våget å snakke til prinsessen. Slik fikk moren passe gutten mens han var liten.
45|⚖️|Farao sa: «Jeg er kongen, så jeg bestemmer hva som er rett.» Hva er galt med det?|Noe kan være galt selv om den mektigste sier det|Konger har ikke lov til å snakke / Bare soldater vet hva som er rett / Det er rett så lenge ingen klager|Makt og **rett** er ikke det samme.
45|🌍|I dag finnes det regler for hele verden som sier at ingen skal være slave. Hva heter de?|Menneskerettighetene|Trafikkreglene / De ti bud / Fotballreglene|**Menneskerettighetene** sier at alle er født frie, og at ingen skal holdes som slave.`,
  X: [
    ["23", FY("Farao gjorde folket til [slaver|konger|venner]. Moses ba ham om å la folket [gå|sove|synge]. Til slutt gikk de gjennom [havet|slottet|skogen].", "Folket var **slaver**. Moses ba farao la dem **gå**, og de kom seg gjennom **havet**.")],
    ["34", FY("Moses fikk ti [bud|bøker|brødre] på et [fjell|skip|marked]. De ble skrevet på [stein|papir|skinn].", "Et **bud** er en regel. Moses fikk dem på Sinai-**fjellet**, på tavler av **stein**.")],
    ["23", BY("Hva sa Moses til farao? Bygg setningen.", ["La", "folket", "mitt", "gå!"], "«La folket mitt gå!» sa Moses. Han ba om **frihet** for alle.")],
    ["345", FV("Hvilke av disse forteller om Moses?", ["jøder", "kristne", "muslimer"], ["ingen i dag", "bare konger"], "Moses er viktig i både **jødedom, kristendom og islam**.", "Det er tre som er riktige.")],
    ["45", FV("Hva kan vi kalle modig i fortellingen?", ["Søsteren snakket til prinsessen", "Moses gikk til farao selv om han var redd", "Moren gjemte barnet sitt"], ["Farao sendte soldater etter folket", "Farao ombestemte seg"], "Å være **modig** er å gjøre det som er rett, selv om man er redd.", "Hvem gjorde noe som var skummelt for å hjelpe andre?")]
  ],
  S: [["345", "Søsteren ved elva", "Bibelen forteller at moren ikke kunne gjemme gutten lenger. Hun tettet en kurv, så vannet ikke kom inn. Så la hun gutten i den og satte kurven i sivet.\n\nStoresøsteren stilte seg et stykke unna. Hun ville se hva som skjedde. Snart kom datteren til farao for å bade. Hun fikk øye på kurven, åpnet den og så et barn som gråt.\n\nDa løp søsteren fram. «Skal jeg finne en som kan passe ham for deg?» spurte hun. «Ja», sa prinsessen. Søsteren hentet moren sin.", `
Hvorfor stilte søsteren seg et stykke unna?|Hun ville se hva som skjedde|Hun ville bade / Hun var sint på broren / Hun hadde gått seg bort|Det står: «Hun ville se hva som skjedde.»
Hva gjorde moren med kurven først?|Hun tettet den|Hun malte den / Hun fylte den med mat / Hun solgte den|Da kom det ikke vann inn.
Hvem fikk passe barnet?|Moren hans|En soldat / Farao / En fremmed|Søsteren hentet **moren** sin. Slik fikk hun være sammen med gutten sin.
Hvilket ord passer best på søsteren?|Snarrådig|Lat / Sjalu / Likegyldig|**Snarrådig** er å finne på noe lurt med en gang.`, "¤moses:siv"]],
  p: [.6, .6, .55, .5, .45],
  gen: { 1: [M.bilde, M.bilder, M.rekke, ORD.par, BUD.hva], 2: [M.bilde, M.rekke, M.etter, ORD.ab, BUD.hva, GALT], 3: [M.rekke, M.etter, M.foer, ORD.ba, ORD.par, BUD.sorter, GALT], 4: [M.rekke, M.foer, ORD.ba, BUD.flere, BUD.sorter, GALT], 5: [M.rekke, BUD.flere, GALT, ORD.par] }
});
}

/* ---------- David ---------- */
{
const D = fortelling("David", [
  ["David passet sauene til faren sin", "David var den yngste av åtte brødre og passet sauer utenfor Betlehem."],
  ["Profeten Samuel salvet David med olje", "Oljen på hodet viste at gutten skulle bli konge en dag."],
  ["David spilte harpe for kong Saul", "Musikken gjorde den urolige kongen rolig."],
  ["David møtte kjempen Goliat", "David hadde bare en slynge og fem glatte steiner."],
  ["David og kongesønnen Jonatan ble venner", "Jonatan ga David kappen sin som tegn på vennskapet."],
  ["Kong Saul ble sjalu på David", "Folk sang om David. Da ble Saul redd for å miste makten."],
  ["David sparte Saul inne i hulen", "David kunne ha tatt hevn, men lot Saul gå."],
  ["David ble konge", "David ble konge over hele folket, med Jerusalem som hovedstad."]
]);
const ORD = parliste([
  ["Goliat", "kjempen som David møtte", 0, 1], ["Saul", "kongen før David", 0, 1], ["Betlehem", "byen der David vokste opp", 0, 1], ["en slynge", "en reim til å kaste stein med", 0, 1], ["en harpe", "et instrument med strenger", 0, 1], ["Jonatan", "sønnen til Saul og bestevennen til David", 0, 1], ["Jerusalem", "byen David gjorde til hovedstad", 0, 2], ["Salomo", "sønnen til David, kjent for å være klok", 0, 2], ["Samuel", "profeten som salvet David", 0, 2], ["en profet", "en som bringer budskap fra Gud", 0, 2], ["en salme", "en sang eller et dikt til Gud", 0, 2], ["Dawud", "navnet på David i islam", 0, 3], ["davidsstjernen", "stjernen med seks takker", 0, 2]
], { sp: "Hva hører sammen? Finn parene.", ab: "Hvem eller hva er «{}»?", hint: "Tenk på hvem David møtte, og hvor det skjedde." });
const HVA = grupper(["modig", "ikke modig"], [
  ["si fra når noen blir ertet", 0, "Det kan være skummelt, men det hjelper.", 1], ["be om hjelp når noe er vanskelig", 0, "Det krever mot å si at man trenger hjelp.", 1], ["si unnskyld når du har gjort noe dumt", 0, "Da må du våge å stå for det du har gjort.", 1], ["bli med den nye i klassen, selv om du er sjenert", 0, "Du gjør noe godt selv om det kribler i magen.", 1], ["innrømme at det var du som knuste koppen", 0, "Det er ærlig og modig.", 1], ["si nei når vennene dine vil gjøre noe farlig", 0, "Det kan være vanskelig å si nei til venner.", 1], ["prøve igjen etter at du har mislyktes", 0, "Du gir ikke opp.", 2],
  ["le av en som er mindre enn deg", 1, "Det er lett å plage en som er liten. Det er ikke modig.", 1], ["skylde på andre når du har gjort feil", 1, "Da slipper du å stå for det selv.", 1], ["være med på å erte fordi alle andre gjør det", 1, "Det krever mer mot å la være.", 1], ["skryte av at du er sterkest", 1, "Skryt hjelper ingen.", 1], ["skrive noe stygt uten å si hvem du er", 1, "Da gjemmer du deg.", 1], ["se en annen vei når noen trenger hjelp", 1, "Den som er modig, prøver å hjelpe eller henter en voksen.", 2]
], { sp: "Hva er modig? Sorter.", hva: "Hva passer best?", flere: "Velg alt som er **{}**.", ett: "Hva er **{}**?", ikke: "Hva passer **ikke** med **{}**?", hint: "Å være modig er å gjøre noe godt eller riktig selv om det er skummelt." });
const GALT = feilen(["Bibelen forteller at David passet sauer.", "David var den yngste av brødrene.", "David brukte en slynge mot Goliat.", "Jonatan var sønnen til kong Saul.", "David spilte for kong Saul.", "David ble konge i Jerusalem.", "Mange av salmene i Bibelen kalles Davids salmer.", "Muslimer forteller også om David.", "Rustningen var for tung for David."], [
  ["Goliat var minst av alle soldatene.", "Goliat var en kjempe."], ["David brukte sverdet til Saul mot Goliat.", "Rustningen var for tung. Han brukte **slynge og stein**."], ["David var den eldste av brødrene.", "Han var den **yngste** av åtte."], ["Jonatan var uvennen til David.", "Jonatan var **bestevennen** hans."], ["David tok hevn på Saul i hulen.", "David lot Saul gå."], ["Saul ble glad da folk sang om David.", "Saul ble **sjalu**."], ["David var sønnen til farao.", "Farao hører til fortellingen om **Moses**. Faren til David het Isai."], ["David bodde i Egypt.", "Han vokste opp i **Betlehem**."]
]);
lag({ id: "kr3-david", kap: "Fortellinger fra Bibelen", navn: "David og Goliat", ikon: "👑", om: "Gjetergutten som møtte en kjempe, fikk en god venn og ble konge.",
  forklar: () => [
    { t: "Bibelen forteller om **David**. Han vokste opp i Betlehem og var den **yngste av åtte brødre**. David passet sauene. Når en løve eller en bjørn kom, jaget han den bort.", f: bilder("🐑 🐑 🐑", 52, true) },
    { t: "En dag kom profeten **Samuel**. Han skulle finne den neste kongen. Faren viste fram de store sønnene først. Men Samuel spurte: «Er dette alle?» Gud hadde valgt den minste. Samuel helte olje på hodet til David. Det var tegnet på at han skulle bli konge.", f: punkter(["Folk ser på det ytre.", "Gud ser på hjertet."], { tegn: ["👀", "❤️"] }) },
    { t: "Folket var i krig. I hæren på den andre siden sto en kjempe som het **Goliat**. Han ropte: «Hvem tør å møte meg?» Alle var redde. David var bare en gutt, men han sa: «Jeg gjør det.»", f: F.svg(300, 170, `<rect x="0" y="150" width="300" height="14" rx="5" fill="${FARGE.gronn}"/><text x="205" y="146" font-size="140" text-anchor="middle">🧍</text><text x="70" y="146" font-size="52" text-anchor="middle">🧍</text>${F.tx(205, 18, "Goliat", { s: 17, v: 800 })}${F.tx(70, 88, "David", { s: 17, v: 800 })}`, { maks: 330, alt: "En stor figur og en liten figur ved siden av hverandre" }) },
    { t: "Kong **Saul** ville låne bort rustningen sin. Den var altfor tung! David tok i stedet det han kunne bruke: en **slynge** og fem glatte steiner fra bekken. Den første steinen traff kjempen i pannen, og han falt.", f: kort([["🛡️", "for tungt"], ["🪨", "fem steiner"]]) },
    { t: "Sønnen til kongen het **Jonatan**. Han og David ble bestevenner. De lovet å alltid hjelpe hverandre.", f: bilder("👦🏽 🤝 👦🏻", 52, true) },
    { t: "Folk sang om David. Da ble kong Saul **sjalu** og ville skade ham. David måtte gjemme seg. En gang sto han rett bak Saul i en mørk hule. Han kunne ha tatt hevn, men lot være.", f: punkter(["Å være **sjalu** er å være redd for at en annen skal få det du vil ha.", "Å ta **hevn** er å gjøre noe vondt tilbake."], { tegn: ["😠", "✋"] }) },
    { t: "Til slutt ble David **konge**. Han var glad i musikk og spilte harpe. Mange salmer i Bibelen kalles Davids salmer. En av dem begynner slik: «Herren er min hyrde.» En hyrde er en gjeter.", f: kort([["👑", "konge"], ["🎶", "salmer"], ["🐑", "hyrde"]]) },
    { t: "Jøder, kristne og muslimer forteller alle om David. Muslimer kaller ham **Dawud**. Stjernen som er tegnet for jødedommen, har navn etter ham: **davidsstjernen**.", f: BI("=jodedom", 120) }
  ],
  tip: [[/Hvem/, "Tenk på personene: Goliat, Saul, Samuel og Jonatan."], [/Hvorfor/, "Tenk på hva som hadde skjedd like før."], [/råd|gjøre/, "Hva hjelper den som har det vanskelig?"], [/føl/, "Lat som du er den det handler om."]],
  L: `
12|🐑|Hva gjorde David da han var gutt?|Han passet sauer|Han solgte brød / Han bygde hus / Han fisket i havet|David var **gjeter** for sauene til faren sin.
12|🪨|Hva brukte David mot Goliat?|en slynge og en stein|et sverd og et skjold / en pil og en bue / en stokk og et tau|David tok fem steiner. Han trengte bare **én**.
12|👣|Hvordan var Goliat?|kjempestor|bitte liten / gammel og syk / usynlig|Goliat var så stor at alle ble redde.
12|🎵|Hvilket instrument spilte David?|harpe|trommer / fiolin / trompet|David spilte **harpe**, også for kong Saul.
12|🏠|Hvor vokste David opp?|i Betlehem|i Mekka / i Egypt / i Roma|David kom fra **Betlehem**. Det er den samme byen som i julefortellingen.
12|👑|Hva ble David til slutt?|konge|farao / fisker / snekker|David ble **konge** etter Saul.
12|🤝|Hva het bestevennen til David?|Jonatan|Goliat / Farao / Noa|**Jonatan** var sønnen til kong Saul.
12|👨‍👦‍👦|Hvor mange brødre var de i familien til David?|åtte|to / tre / tjue|De var **åtte**, og David var yngst.
12|🛡️|Hvorfor brukte ikke David rustningen til kongen?|Den var for tung|Den var skitten / Den var borte / Den var av papir|David var ikke vant til rustning. Han klarte ikke å gå i den.
12|✡️|Hva heter stjernen med seks takker, som har navn etter David?|davidsstjernen|julestjernen / nordstjernen / stjerneskuddet|**Davidsstjernen** er et tegn for jødedommen.
23|👀|Samuel så først på de store, sterke brødrene. Hva lærte han?|At det indre betyr mest|At den eldste alltid er best / At konger må være høye / At gjetere ikke kan bli konger|Bibelen forteller at mennesker ser på det ytre, men at Gud ser på **hjertet**.
23|🎵|Hvorfor ville kong Saul høre på musikken til David?|Den gjorde ham rolig|Den gjorde ham sint / Han ville lære å danse / Han ville sove ute|Saul var ofte urolig. Da hjalp det med musikk.
23|😠|Hvorfor ble Saul sjalu på David?|Folk sang om hvor flink David var|David hadde finere sko / David ville ikke spille / David sov for lenge|Saul ble redd for at David skulle ta plassen hans.
23|🐻|Hvorfor trodde David at han kunne klare Goliat?|Han hadde jaget bort løver og bjørner|Han var like stor som Goliat / Han hadde vunnet mange kriger / Han hadde et magisk sverd|David stolte på Gud, og han hadde øvd seg som gjeter.
23|🐑|«Herren er min hyrde.» Hva er en hyrde?|en gjeter|en konge / en fisker / en soldat|David visste hva en god **gjeter** gjør. Derfor passer bildet på Gud, tenkte han.
23|☪️|Hva kaller muslimer David?|Dawud|Musa / Yusuf / Isa|David heter **Dawud** på arabisk. Muslimer regner ham som en profet.
23|👑|Hva het sønnen til David som ble kjent for å være klok?|Salomo|Goliat / Josef / Samuel|**Salomo** ble konge etter David.
23|🧥|Hva ga Jonatan til David for å vise at de var venner?|kappen sin|en sau / et hus / en båt|Han ga bort sin egen **kappe**. Det var en stor gave.
34|🕳️|David kunne ha skadet Saul i hulen, men lot være. Hva kaller vi det?|Å la være å ta hevn|Å være feig / Å ikke bry seg / Å være sjalu|David mente det var galt å skade kongen, selv om Saul hadde vært slem mot ham.
34|💬|Goliat lo da han så David. Hva var feilen hans?|Han trodde at små ikke kan klare noe|Han hadde glemt navnet sitt / Han ville bare være venner / Han snakket for lavt|Vi kan ta feil når vi **dømmer noen etter utseendet**.
34|⚽|Tiril er minst på laget. Noen sier at Tiril ikke kan være med. Hvordan ligner det på fortellingen?|Noen tror at størrelsen er det viktigste|Noen har mistet en sau / Noen vil bli konge / Noen har glemt ballen|Brødrene og Goliat trodde også at den minste ikke kunne noe.
34|😟|«Selv om jeg går i dødsskyggens dal, frykter jeg ikke noe vondt.» Slik står det i en av Davids salmer. Når leser mange den?|Når de er redde eller triste|Når de skal vaske opp / Når de har vunnet et spill / Når de er sinte på noen|Mange jøder og kristne synes ordene gir **trøst**.
34|🤝|Faren til Jonatan ville skade David. Jonatan varslet vennen sin. Hva var vanskelig for ham?|Å velge mellom faren og det som var rett|Å lære seg å spille harpe / Å finne en fin nok gave / Å passe alle sauene alene|Jonatan var glad i begge. Han valgte å hjelpe den som var i fare.
34|🏛️|Hvilken by gjorde David til hovedstad?|Jerusalem|Betlehem / Mekka / Trondheim|**Jerusalem** er en viktig by for jøder, kristne og muslimer.
34|💪|Hva er forskjellen på å være modig og å ikke være redd?|Den modige kan være redd, men gjør det likevel|Den modige er aldri redd for noe / Det er ingen forskjell / Den som er redd, kan aldri være modig|Mot er å gjøre det som er viktig **selv om** man er redd.
45|⚔️|Mange kaller et ujevnt møte for «David mot Goliat». Når passer det?|Når et lite lag møter det beste i landet|Når to like gode lag spiller uavgjort / Når ingen vil spille / Når alle vinner sammen|Vi sier «David mot Goliat» når **den lille møter den store**.
45|🗣️|Noen erter deg. En venn sier: «Ta igjen!» Hva ville David i hulen kanskje sagt?|«Hevn gjør det ikke bedre.»|«Finn en større stein!» / «Rop så høyt du kan!» / «Gjem deg for alltid!»|David lot være å ta hevn, men han sa fra til Saul at han hadde gjort noe galt.
45|🤔|David sparte livet til Saul. Etterpå ropte han til ham og sa hva som var urettferdig. Hva viser det?|At vi kan si fra uten å ta hevn|At det er best å tie stille / At konger ikke hører noe / At uvenner aldri kan snakke|Å **si fra** og å **ta hevn** er to forskjellige ting.
45|📖|Fortellingen om David er veldig gammel. Hvorfor fortelles den fortsatt, tror du?|Mange kjenner igjen det å være liten og redd|Den lærer oss å bygge slynger / Alle barn må passe sauer / Den er den eneste som finnes|Gamle fortellinger lever når folk **kjenner seg igjen**.
45|⚖️|Senere gjorde kong David noe som var galt, og han angret. Hvorfor tror du Bibelen forteller om det også?|For å vise at også gode mennesker gjør feil|For å vise at konger får lov til alt / For å gjøre narr av gjetere / For å fylle ut boka|I Bibelen er heltene ikke perfekte. De gjør feil og må be om **tilgivelse**.`,
  X: [
    ["12", FV("Hvem er med i fortellingen om David?", ["Goliat", "Saul", "Jonatan"], ["Farao", "Noa"], "**Goliat, Saul og Jonatan** hører til fortellingen om David. Farao hører til Moses, og Noa bygde arken.", "Farao var konge i Egypt. Passer det her?")],
    ["23", FY("David var den [yngste|eldste|høyeste] av brødrene. Han passet [sauer|kameler|løver] og møtte kjempen [Goliat|Saul|Samuel].", "David var **yngst**, passet **sauer** og møtte **Goliat**.")],
    ["34", FY("Saul ble [sjalu|glad|trøtt] fordi folk sang om David. I hulen kunne David tatt [hevn|ferie|lappen], men han lot Saul [gå|sove|synge].", "Saul var **sjalu**. David tok ikke **hevn**. Han lot ham **gå**.")],
    ["23", BY("Bygg setningen fra den kjente salmen.", ["Herren", "er", "min", "hyrde"], "**Hyrde** betyr gjeter. Salmen sier at Gud passer på mennesker som en gjeter passer på sauene.")],
    ["345", FV("Hva kan vi lære av David i hulen?", ["Det går an å la være å slå tilbake", "Vi kan si fra med ord"], ["Den sterkeste har alltid rett", "Man må alltid ta igjen", "Uvenner fortjener noe vondt"], "David lot være å ta **hevn**, men han sa tydelig fra.", "Hva valgte David å gjøre?")]
  ],
  S: [["345", "To venner", "Bibelen forteller at Jonatan var sønnen til kong Saul. Egentlig var det han som skulle bli konge etter faren.\n\nLikevel ble Jonatan og David bestevenner. Jonatan ga bort kappen, sverdet og buen sin til David. Han var ikke sjalu, selv om folk heiet på David.\n\nDa Saul ville skade David, fant Jonatan på et hemmelig tegn. Han skjøt noen piler ute på marka. Av det han ropte om pilene, skjønte David at han måtte flykte. De to vennene gråt da de tok farvel.", `
Hvem skulle egentlig bli konge etter Saul?|Jonatan|Goliat / Samuel / Salomo|Jonatan var sønnen til kongen.
Hva var det hemmelige tegnet?|Piler og det Jonatan ropte|En sang på harpe / Et brev med segl / Røyk fra et bål|Jonatan skjøt piler, og ropet hans fortalte David at det var fare.
Hvorfor var det fint gjort av Jonatan å gi bort sverdet og kappen?|Han unte David noe godt|Han trengte plass i skapet / Han var redd for David / Han ville ha penger|Å **unne** noen noe er å bli glad på deres vegne.
Hva viser at det var trist å skilles?|De gråt|De lo / De kranglet / De sov|Det står at de to vennene **gråt** da de tok farvel.`, "👦🏽 🤝 👦🏻"]],
  p: [.55, .55, .5, .5, .45],
  gen: { 1: [ORD.par, ORD.ab, HVA.hva, D.forst, GALT], 2: [D.rekke, D.forst, ORD.ab, ORD.ba, GALT, HVA.sorter], 3: [D.rekke, D.etter, ORD.ba, ORD.par, GALT, HVA.sorter], 4: [D.rekke, D.foer, D.etter, ORD.ba, GALT, HVA.flere], 5: [D.rekke, HVA.flere, GALT, ORD.par, HVA.ikke] }
});
}

/* ---------- Lignelsene ---------- */
{
const SAM = fortelling("Den barmhjertige samaritan", [
  ["En mann ble slått ned og ranet", "Mannen var på vei fra Jerusalem til Jeriko da han ble overfalt.", "samaritan:overfalt"],
  ["To menn så ham, men gikk forbi", "Først kom en prest og så en levitt. Begge gikk forbi på den andre siden.", "samaritan:forbi"],
  ["En samaritan stoppet og stelte sårene", "Samaritanen syntes synd på mannen og hjalp ham.", "samaritan:hjelp"],
  ["Samaritanen løftet ham opp på eselet", "Så tok han ham med til et trygt sted.", "samaritan:hjelp"],
  ["Mannen fikk seng og mat på herberget", "Et **herberge** er et sted der reisende kan sove.", "samaritan:herberge"],
  ["Samaritanen betalte for alt sammen", "Han ga penger til verten og lovet å komme tilbake.", "samaritan:herberge"]
]);
const SON = fortelling("Sønnen som kom hjem", [
  ["Den yngste sønnen ba om arven sin", "Han ville ha pengene med en gang.", "bortkomne:drar"],
  ["Han reiste langt bort", "Han dro til et fremmed land.", "bortkomne:drar"],
  ["Han brukte opp alle pengene på fest", "Vennene forsvant da pengene var brukt opp.", "bortkomne:sloser"],
  ["Han måtte passe griser og sultet", "Han var så sulten at han ville spise maten til grisene.", "bortkomne:griser"],
  ["Han angret og gikk hjemover", "Han øvde på hva han skulle si til faren.", "bortkomne:griser"],
  ["Faren løp mot ham og ga ham en klem", "Faren så ham mens han ennå var langt borte.", "bortkomne:hjem"],
  ["Faren laget en stor fest", "Han var glad fordi sønnen var kommet hjem.", "bortkomne:hjem"]
]);
// Hvilken lignelse? [spor, nummer, forklaring, nivå]
const LG = grupper(["Samaritanen", "Sønnen som kom hjem", "Huset på fjellet", "Såmannen"], [
  ["en mann blir ranet på veien", 0, "", 1], ["to menn går forbi en som er skadet", 0, "", 1], ["et esel bærer en skadet mann", 0, "", 1], ["en fremmed betaler for et rom", 0, "", 2],
  ["en far løper og gir en klem", 1, "", 1], ["en gutt må passe griser", 1, "", 1], ["alle pengene blir brukt opp på fest", 1, "", 1], ["storebroren blir sur", 1, "", 2],
  ["én mann bygger på stein, og én bygger på sand", 2, "", 1], ["det kommer regn og flom", 2, "", 1], ["det ene huset faller sammen", 2, "", 1], ["en klok og en dum byggmester", 2, "", 2],
  ["korn faller på fire ulike steder", 3, "", 1], ["fuglene spiser opp frøene", 3, "", 1], ["tornebusker kveler spirene", 3, "", 1], ["frø i god jord gir mye korn", 3, "", 2]
], { sp: "Hvilken lignelse hører det til?", hva: "Hvilken lignelse er dette fra?", flere: "Velg alt som er med i lignelsen **{}**.", ett: "Hva skjer i lignelsen **{}**?", ikke: "Hva er **ikke** med i lignelsen **{}**?", hint: "Hva handler lignelsen om: en reise, en familie, et hus eller et frø?" });
const POENG = parliste([
  ["den barmhjertige samaritan", "hjelp den som trenger det, også en fremmed", 0, 1], ["sønnen som kom hjem", "det er alltid mulig å komme tilbake", 0, 1], ["huset på fjellet", "bygg livet på noe som varer", 0, 1], ["såmannen", "ordene må falle i god jord for å vokse", 0, 1], ["sennepsfrøet", "noe lite kan bli kjempestort", 0, 1], ["sauen som ble borte", "hver eneste én er viktig", 0, 1], ["mynten som ble borte", "det er stor glede når noe viktig blir funnet", 0, 2]
], { sp: "Hva kan lignelsene lære oss? Finn parene.", ab: "Hva handler lignelsen «{}» mest om?", ba: "Hvilken lignelse passer?\n\n«{}»", hint: "Hva er det viktigste som skjer i fortellingen?" });
const GALT = feilen(["En lignelse er en fortelling som skal lære oss noe.", "Bibelen forteller at Jesus fortalte lignelser.", "Samaritanen stoppet og hjalp.", "Faren ble glad da sønnen kom hjem.", "Huset på fjellet sto støtt i stormen.", "Sennepsfrøet er bitte lite.", "Noen av frøene falt i god jord.", "Den yngste sønnen måtte passe griser.", "Samaritanen betalte på herberget."], [
  ["Faren ble sint og stengte døra for sønnen.", "Faren løp ham i møte og laget fest."], ["Presten hjalp den skadde mannen.", "Presten gikk forbi. Det var **samaritanen** som hjalp."], ["Huset på sand sto best i stormen.", "Det var huset på **fjellet** som sto."], ["Lignelser er lover som politiet passer på.", "En lignelse er en **fortelling** med en mening."], ["Alle frøene til såmannen ble til korn.", "Noen ble spist av fugler, noen visnet, og noen ble kvalt av torner."], ["Et sennepsfrø er stort som en ball.", "Det er et bitte lite frø."], ["Samaritanen var broren til den skadde mannen.", "De var fremmede for hverandre."]
]);
const HJELP = grupper(["å være en god neste", "å gå forbi"], [
  ["Omar setter seg hos en som sitter alene", 0, "Omar ser den andre.", 1], ["Ida henter en voksen når noen har slått seg", 0, "Ida sørger for hjelp.", 1], ["Leo deler matpakka med en som har glemt sin", 0, "Leo gir av det han har.", 1], ["Amina hjelper en ny elev å finne klasserommet", 0, "Amina hjelper en hun ikke kjenner.", 1], ["Nils spør: «Hvordan går det med deg?»", 0, "Nils bryr seg.", 1], ["Zara trøster en som er lei seg, selv om de ikke er venner", 0, "Man kan hjelpe andre enn vennene sine.", 2],
  ["Kim ser at noen gråter, og later som ingenting", 1, "Kim ser det, men gjør ingenting.", 1], ["Emil filmer den som falt, i stedet for å hjelpe", 1, "Å filme hjelper ikke den som har falt.", 1], ["Mia sier: «Det er ikke mitt problem»", 1, "Mia vil ikke bry seg.", 1], ["Jonas ser at noen er stengt ute, men sier det ikke til noen", 1, "Jonas kunne sagt fra eller hentet en voksen.", 1], ["Ella går en annen vei for å slippe å hjelpe", 1, "Det er det presten og levitten gjorde.", 2]
], { sp: "Hvem er en god neste, og hvem går forbi? Sorter.", hva: "Hva passer best?", flere: "Velg alt som er **{}**.", ett: "Hva er **{}**?", hint: "Får den andre hjelp?" });
lag({ id: "kr3-jesufort", kap: "Fortellinger fra Bibelen", navn: "Jesus forteller", ikon: "💬", om: "Samaritanen, sønnen som kom hjem, huset på fjellet og flere lignelser.",
  forklar: () => [
    { t: "Bibelen forteller at **Jesus** ofte svarte med en fortelling når noen spurte ham om noe viktig. Slike fortellinger kalles **lignelser**. En lignelse handler om vanlige ting, som sauer, penger og hus, men den har en mening inni.", f: kort([["📖", "en fortelling"], ["💡", "en mening"]]) },
    { t: "En mann spurte: «Hvem er min neste?» Da fortalte Jesus om en mann som ble **slått ned og ranet**. En prest kom gående, og så en levitt, en som hjalp til i tempelet. Begge så ham, men **gikk forbi**.", f: rad([["samaritan:overfalt", "ranet"], ["samaritan:forbi", "to gikk forbi"]]) },
    { t: "Så kom en **samaritan**. Samaritanene og jødene var uvenner. Likevel stoppet han, stelte sårene og betalte for seng og mat. Jesus spurte: «Hvem var en god neste?» En **neste** er et medmenneske, altså hvem som helst.", f: rad([["samaritan:hjelp", "samaritanen hjalp"], ["samaritan:herberge", "på herberget"]]) },
    { t: "Jesus fortalte også om en **sønn** som ba om pengene sine og reiste bort. Han brukte opp alt på fest. Til slutt var han så sulten at han ville spise grisematen.", f: rad([["bortkomne:drar", "han dro"], ["bortkomne:sloser", "pengene tok slutt"], ["bortkomne:griser", "han sultet"]]) },
    { t: "Han angret og gikk hjem. Var faren sint? Nei! Faren **løp** mot ham, ga ham en klem og laget fest. Kristne tenker at Gud er som denne faren og vil **tilgi**.", f: BI("bortkomne:hjem", 290) },
    { t: "Prøv å fortelle historien selv. **Trykk** på bildene i rekkefølge.", f: F.bilde("bortkomne", { utforsk: { drar: ["han drar", "Sønnen fikk pengene sine og reiste."], sloser: ["pengene tar slutt", "Han brukte alt på fest."], griser: ["hos grisene", "Han ble fattig, sulten og ensom."], hjem: ["hjem igjen", "Faren løp ham i møte og var glad."] } }) },
    { t: "**Huset på fjellet:** En mann bygde på stein. En annen bygde på sand. Så kom stormen. Bare huset på stein ble stående. Jesus mente at det han lærte bort, var en trygg grunn å bygge livet på.", f: kort([["🪨🏠", "sto støtt", "gronn"], ["🏖️🏚️", "falt sammen", "rod"]]) },
    { t: "**Såmannen:** En mann sådde korn. Noe falt på veien, og fuglene tok det. Noe falt mellom steiner og visnet. Noe ble kvalt av torner. Men noe falt i **god jord** og ga masse korn.", f: kort([["🐦", "veien"], ["🪨", "steinene"], ["🌵", "tornene"], ["🌾", "god jord", "gronn"]], { b: 92 }) },
    { t: "Husk: En lignelse har alltid **to lag**. Først det som skjer. Så det den vil lære oss. Spør deg selv: Hva kan dette ligne på i livet mitt?", f: punkter(["Hva skjer?", "Hva kan det bety?"], { tegn: ["👀", "💡"] }) }
  ],
  tip: [[/neste/, "En neste er et medmenneske, ikke bare en venn."], [/storebror|eldste/, "Storebroren hadde arbeidet hjemme hele tiden."], [/føl/, "Lat som du er den det handler om."], [/Hvorfor/, "Hva var viktig for den som gjorde det?"], [/lignelse/, "Tenk på både det som skjer, og det den vil lære oss."]],
  L: `
12|📖|Hva er en lignelse?|En fortelling som vil lære oss noe|En lang liste med regler / En sang uten ord / Et kart over veien|En **lignelse** har en mening inni seg.
12|¤samaritan:hjelp|Hva gjorde samaritanen?|Han stoppet og hjalp|Han gikk raskt forbi / Han tok pengene / Han ropte på soldater|Samaritanen stelte sårene og tok mannen med til et trygt sted.
12|¤samaritan:forbi|Hva gjorde de to første som kom?|De gikk forbi|De ga ham vann / De bar ham hjem / De satte seg ned|De så mannen, men gikk **forbi**.
12|¤bortkomne:sloser|Hva brukte sønnen pengene på?|fest|et hus / bøker / en gave til faren|Han brukte opp alt på **fest**.
12|¤bortkomne:griser|Hvordan hadde sønnen det nå?|Han var sulten og angret|Han var rik og stolt / Han var mett og glad / Han var konge|Pengene var slutt, og ingen ga ham mat.
12|¤bortkomne:hjem|Hva gjorde faren da sønnen kom hjem?|Han løp mot ham og klemte ham|Han låste døra / Han ba ham reise igjen / Han lot som ingenting|Faren var så glad at han **løp**.
12|🏠|To menn bygde hus. Hvilket hus ble stående i stormen?|Huset på stein|Huset på sand / Begge husene / Ingen av dem|Stein er en trygg grunn. Sanden ble vasket bort.
12|🌾|Hvor vokste kornet best?|i god jord|på veien / mellom tornene / blant steinene|I **god jord** fikk frøene både vann og røtter.
12|🌱|Sennepsfrøet er bitte lite. Hva skjer når det vokser?|Det blir så stort at fuglene kan bo der|Det blir til en stein / Det blir borte / Det blir til en fisk|Jesus sa at noe stort kan begynne med noe **lite**.
12|🐑|En gjeter hadde hundre sauer og mistet én. Hva gjorde gjeteren?|Gikk ut og lette|Kjøpte en ny / Glemte den / Solgte de andre|I lignelsen er **hver eneste** sau viktig.
23|🐦|Hva skjedde med frøene som falt på veien?|Fuglene spiste dem|De ble til store trær / De ble plukket opp / De ble til gull|Frøene lå oppå den harde veien. Da kom **fuglene**.
23|☀️|Hvorfor visnet spirene mellom steinene?|De hadde ikke dype røtter|De fikk for mye jord / De ble spist av griser / De var laget av sand|Det var lite jord der. Da sola stekte, visnet de.
23|❓|«Hvem er min neste?» Hva betyr **neste** her?|et medmenneske|den som står bak deg i køen / den eldste i familien / naboen til høyre|En **neste** er et annet menneske, også en du ikke kjenner.
23|💰|Hva gjorde samaritanen før han reiste fra herberget?|Betalte for mannen|Tok med seg senga / Ba om penger / Vekket alle gjestene|Han betalte og sa at han ville komme tilbake.
23|😠|Hvorfor ble storebroren sur da det ble fest?|Han hadde arbeidet hele tiden og syntes det var urettferdig|Han likte ikke musikk / Han ville passe grisene / Han hadde mistet en sau|Storebroren følte seg **glemt**. Faren sa: «Alt mitt er ditt.»
23|💍|Hva fikk sønnen da han kom hjem?|Fine klær, ring og sko|En regning og en straff / En båt og et kart / En krone og et sverd|Faren ga ham det en **sønn** skulle ha, ikke det en tjener fikk.
23|🔦|En kvinne mistet en sølvmynt. Hva gjorde hun?|Tente lampe, feide og lette|La seg til å sove / Lånte en av naboen / Kjøpte et nytt hus|Hun lette til hun fant den. Da ba hun vennene feire med seg.
23|🛣️|Hvorfor var det rart at nettopp en samaritan hjalp?|Folket hans og jødene var uvenner|Samaritaner var bare barn / Han var redd for esler / Han var broren til mannen|Ingen ventet hjelp fra en samaritan. Derfor la folk ekstra godt **merke** til det.
34|💡|Hva vil lignelsen om samaritanen lære oss?|Hjelp den som trenger det, uansett hvem det er|Hjelp bare dem du kjenner / Reis aldri alene / La andre ordne opp|Jesus sa til slutt: «Gå du og gjør som han!»
34|💡|Hva tenker mange kristne at faren i fortellingen er et bilde på?|Gud, som tilgir|En konge, som straffer / En lærer, som gir lekser / En rik mann, som skryter|Kristne tror at Gud blir glad når noen kommer **tilbake**.
34|🏖️|Hva kan «å bygge på sand» bety for et menneske?|Å stole på noe som lett blir borte|Å være glad i stranda / Å bygge et sandslott / Å være flink til å bygge|Sanden er et bilde på noe som **ikke varer**.
34|🚲|Ali velter på sykkelen. Tre går forbi. Zara, som Ali ikke kjenner, stopper. Hvem ligner Zara på?|samaritanen|presten / storebroren / såmannen|Zara hjelper en **fremmed**, akkurat som samaritanen.
34|🧩|Hvorfor fortalte Jesus om vanlige ting som frø, sauer og penger?|Da kunne alle forstå|Han visste ikke om noe annet / Han ville selge korn / Han likte ikke spørsmål|Mange av dem som lyttet, var **bønder, gjetere og fiskere**.
34|🗓️|I Norge heter det «en barmhjertig samaritan» når noen hjelper en fremmed. Hva betyr **barmhjertig**?|god mot den som har det vondt|rik og mektig / streng og rettferdig / rask til beins|Den som er **barmhjertig**, blir rørt og vil hjelpe.
45|👨‍👦|Sønnen sa: «Jeg fortjener ikke å være sønnen din.» Hva viste faren ved å lage fest?|At sønnen fortsatt hørte til|At han hadde glemt alt / At penger er viktigst / At storebroren tok feil i alt|Faren visste hva som hadde skjedd, men var likevel **glad** i ham.
45|⚖️|Var faren urettferdig mot storebroren? Hva er en grunn til å svare **ja**?|Han hadde arbeidet hardt uten å få noen fest|Han var den som reiste bort / Han likte bare griser / Han hadde brukt opp pengene|Her finnes det gode grunner for **begge** svar. Dette var en grunn til å svare ja.
45|⚖️|Var faren urettferdig mot storebroren? Hva er en grunn til å svare **nei**?|Storebroren mistet ingenting ved at lillebroren ble tatt imot|Storebroren var yngst / Storebroren fikk ikke være med inn / Faren var fattig|Her finnes det gode grunner for **begge** svar. Dette var en grunn til å svare nei.
45|🏗️|Noor vil bli venn med noen ved å gi bort penger. Hvorfor kan det ligne på huset på sand?|Vennskapet kan bli borte når pengene er slutt|Penger er alltid våte / Venner bor ofte på stranda / Det er vanskelig å telle penger|Det gikk slik med den yngste sønnen også: vennene forsvant sammen med pengene.
45|🌱|Mikkel smiler til en ny elev. Senere blir hele gjengen venner. Hvilken lignelse passer best?|sennepsfrøet|huset på sand / mynten som ble borte / den barmhjertige samaritan|Noe **lite** ble til noe **stort**.
45|🧠|Presten i lignelsen hadde kanskje en grunn til å gå forbi. Hva kan ha vært grunnen?|Han var redd for å bli ranet selv|Han hadde ikke sett mannen / Han skulle hente et esel / Han var allerede på herberget|Det kan være skummelt å hjelpe. Da kan vi hente **hjelp fra flere**.`,
  X: [
    ["23", FY("En mann ble [ranet|valgt|født] på veien. En prest gikk [forbi|hjem|under]. En [samaritan|konge|fisker] stoppet og hjalp ham.", "Mannen ble **ranet**, presten gikk **forbi**, og en **samaritan** hjalp.")],
    ["34", FY("Sønnen [angret|sovnet|skrøt] og gikk hjem. Faren [tilga|glemte|solgte] ham og laget [fest|lekser|regler].", "Sønnen **angret**, og faren **tilga** ham. Å tilgi er å la noe være godt igjen.")],
    ["345", FV("Hvilke lignelser handler om noe som ble **borte og funnet igjen**?", ["sauen", "mynten", "sønnen"], ["såmannen", "huset på fjellet"], "I alle tre blir det **glede** når det som var borte, kommer til rette.", "Hva var det man lette etter eller ventet på?")],
    ["45", FV("Hva er kloke spørsmål å stille til en lignelse?", ["Hva kan det ligne på i livet mitt?", "Hvem i fortellingen ville jeg ha vært?", "Hvorfor gjorde de slik?"], ["Hva het eselet?", "Hvor mye kostet sandalene?"], "Vi leter etter **meningen**, ikke etter små ting som ikke betyr noe.", "Hvilke spørsmål hjelper deg å forstå?")]
  ],
  S: [["345", "Storebroren", "Storebroren kom hjem fra åkeren. Han var svett og sliten. Da hørte han musikk og latter fra huset.\n\n«Hva skjer?» spurte han en tjener. «Broren din er kommet hjem! Faren din har laget fest», svarte tjeneren.\n\nStorebroren ble så sint at han ikke ville gå inn. Faren kom ut til ham. «Jeg har arbeidet for deg i alle år, og du har aldri laget fest for meg», sa storebroren.\n\nFaren svarte: «Du er alltid hos meg, og alt mitt er ditt. Men broren din var borte, og nå er han funnet igjen.»\n\nBibelen forteller ikke hva storebroren gjorde etterpå.", `
Hvorfor var storebroren sliten?|Han kom fra arbeid|Han hadde danset / Han hadde reist langt / Han hadde ikke spist på en uke|Han kom hjem fra **åkeren**.
Hva gjorde faren da storebroren ikke ville komme inn?|Han gikk ut til ham|Han stoppet festen / Han ropte fra vinduet / Han sendte ham bort|Faren gikk ut for å snakke med ham.
Hvilken følelse passer best til det storebroren sier?|sjalusi|takknemlighet / lettelse / kjedsomhet|Han synes broren får noe **han** burde ha fått.
Hvorfor er det lurt at fortellingen ikke sier hva storebroren gjorde?|Da må vi tenke selv|Da blir den kortere å lese / Da vet vi hvem som vant / Da slipper vi å lese den|Vi kan spørre oss selv: Hva ville **jeg** ha gjort?`, "¤bortkomne:hjem"]],
  p: [.6, .6, .55, .5, .45],
  gen: { 1: [SAM.bilde, SON.bilde, SAM.rekke, SON.rekke, HJELP.hva], 2: [SAM.rekke, SON.rekke, SAM.etter, LG.hva, HJELP.sorter, GALT], 3: [SAM.rekke, SON.rekke, SON.etter, LG.sorter, LG.hva, POENG.par, GALT], 4: [SON.rekke, SON.foer, LG.sorter, LG.ikke, POENG.ab, POENG.ba, GALT], 5: [SON.rekke, LG.flere, LG.ikke, POENG.par, POENG.ba, HJELP.flere, GALT] }
});
}
}
