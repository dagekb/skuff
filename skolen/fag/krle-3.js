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
  "klokke": ["hindutempel", 80, 14, 86, 82], "gaver": ["hindutempel", 124, 194, 116, 62], "monster": ["hindutempel", 116, 232, 160, 84], "ganesha": ["hinduguder", 8, 34, 124, 196], "lakshmi": ["hinduguder", 134, 34, 124, 196], "krishna": ["hinduguder", 260, 34, 124, 196],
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
const kort = (l, { d = .15, p = .45, s = 38, b = l.length === 3 ? 104 : l.length === 4 ? 140 : 126 } = {}) => `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;max-width:460px;margin:0 auto">${l.map(([e, t, f], i) => `<div class="a-inn" style="--d:${rd(d + i * p)}s;flex:0 1 ${b}px;min-width:92px;padding:8px 6px;border:2.5px solid ${f ? FARGE[f] : "var(--kant)"};border-radius:14px;background:var(--felt);text-align:center;font-size:15px;line-height:1.25;font-weight:700"><span style="display:block;font-size:${s}px;line-height:1.2">${e}</span>${T(t)}</div>`).join("")}</div>`;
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
  const vis = l => { const m = l.filter(x => x[2]); return { t: l.map((x, i) => `${i + 1}. ${x[1] && l.length < 5 ? `**${x[0]}.** ${x[1]}` : x[0] + "."}`).join("\n"), ...(m.length ? { f: rad(m.slice(0, 3).map(x => [x[2]]), { anim: false, maks: 120 }) } : {}) }; };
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
  const rent = t => t.replace(/^¤\S+\s*/, ""), sitat = t => t[0] === "«" ? t : `«${stor(t)}»`, linje = x => ({ t: `${sitat(rent(x[0]))}: **${K[x[1]]}**. ${x[2] || ""}`.trim() }), andre = (l, k) => l.filter(x => x[1] !== k), av = (l, k) => l.filter(x => x[1] === k), st = x => { const t = rent(x[0]); return x[0][0] === "¤" ? bit(x[0], 90) : stor(t); };
  return {
    sorter: (r, n) => { const l = liste(n), k = r.trekk(K.map((_, i) => i), Math.min(K.length, n < 3 ? 2 : 3)).sort((a, b) => a - b), ut = k.flatMap(i => r.trekk(av(l, i), 1)), m = Math.min(7, Math.max(k.length + 2, 3 + n)); r.bland(l.filter(x => k.includes(x[1]))).forEach(x => { if (ut.length < m && !ut.includes(x)) ut.push(x); }); return { type: "sorter", sp, kurver: k.map(i => K[i]), ting: r.bland(ut).map(x => [st(x), k.indexOf(x[1])]), losning: ut.map(linje), hint }; },
    flere: (r, n) => { const l = liste(n), k = r.hel(0, K.length - 1), a = r.trekk(av(l, k), r.hel(2, 3)), b = r.trekk(andre(l, k), (n < 3 ? 5 : 6) - a.length); return { type: "flervalg", sp: flere.replace("{}", navn[k]), riktige: a.map(st), feil: b.map(st), losning: a.map(linje), hint }; },
    ett: (r, n) => { const l = liste(n), k = r.hel(0, K.length - 1), x = r.av(av(l, k)), f = r.trekk(andre(l, k), 3); return { type: "valg", sp: ett.replace("{}", navn[k]), svar: st(x), feil: f.map(st), losning: [linje(x), ...f.slice(0, 2).map(linje)], hint }; },
    ikke: (r, n) => { const l = liste(n), k = r.av(K.map((_, i) => i).filter(i => av(l, i).length > 2 && !/^(ikke |noe annet|annet |dårlig )/.test(K[i]))), x = r.av(andre(l, k)), f = r.trekk(av(l, k), 3); return { type: "valg", sp: ikke.replace("{}", navn[k]), svar: st(x), feil: f.map(st), losning: [linje(x), { t: `De andre hører til **${K[k]}**.` }], hint }; },
    hva: (r, n) => { const x = r.av(liste(n)), f = r.trekk(K.filter((_, i) => i !== x[1]), 3), b = x[0][0] === "¤", t = rent(x[0]); return { type: "valg", sp: b && !t ? hva : `${hva}\n\n${sitat(t)}`, ...(b ? { fig: bilder(x[0].split(" ")[0]) } : {}), svar: K[x[1]], feil: f, losning: linje(x).t, hint }; }
  };
};
// Par som hører sammen: L = [[a, b, forklaring, nivå, likt], …]. ab og ba er spørsmålene hver vei, med {} der ordet skal stå. Par med samme «likt» kan forveksles og står aldri i samme oppgave.
const parliste = (L, { sp = "Finn parene som hører sammen.", ab = "Hva betyr «{}»?", ba = "Hvilket ord passer?\n\n«{}»", hint, hintBa } = {}) => {
  const liste = n => { const l = L.filter(x => (x[3] || 1) <= n && (x[3] || 1) >= n - 2); return l.length > 5 ? l : L.filter(x => (x[3] || 1) <= Math.max(n, 2)); }, ulik = (r, l, x, i) => { const ut = []; [...r.bland(l), ...L].forEach(y => { if (ut.length < 3 && y[0] !== x[0] && y[1] !== x[1] && !(x[4] && y[4] === x[4]) && !ut.includes(y[i])) ut.push(y[i]); }); return ut; }, st = t => t[0] === "¤" ? bit(t, 100) : stor(t);
  const forkl = x => x[2] || `**${stor(x[0])}:** ${x[1].replace(/\.$/, "")}.`;
  return {
    par: (r, n) => { const ut = []; r.bland(liste(n)).forEach(x => { if (ut.length < Math.min(5, 3 + Math.floor(n / 2)) && !ut.some(y => y[0] === x[0] || y[1] === x[1] || (x[4] && y[4] === x[4]))) ut.push(x); }); return { type: "par", sp, par: ut.map(x => [st(x[0]), st(x[1])]), losning: ut.map(x => ({ t: forkl(x) })), hint }; },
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
const M = fortelling("Fortellingen om Moses", [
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
const GALT = feilen(["Bibelen forteller at Moses vokste opp i Egypt.", "Moses passet sauer da han så busken som brant.", "Aron var broren til Moses.", "Storesøsteren passet på kurven i sivet.", "De ti bud ble skrevet på steintavler.", "Jøder, kristne og muslimer forteller om Moses.", "Folket var slaver i Egypt.", "Moses var redd og syntes oppgaven var vanskelig.", "Folket gikk lenge i ørkenen."], [
  ["Farao sa ja med en gang.", "Farao sa nei mange ganger."], ["Busken brant helt opp og ble til aske.", "Den brant uten å brenne opp."], ["Moses gledet seg til å snakke med farao.", "Moses var redd. Han sa at han ikke var flink til å snakke."], ["Moses fikk tjue bud.", "Han fikk **ti** bud."], ["Folket seilte over havet i store båter.", "Vannet delte seg, og folket gikk over."], ["Det var en fisker som fant kurven i sivet.", "Det var datteren til farao."], ["Moses var kongen i Egypt.", "Kongen ble kalt farao. Moses ledet israelittene."], ["Bare kristne forteller om Moses.", "Også jøder og muslimer forteller om ham."]
]);
lag({ id: "kr3-moses", kap: "Fortellinger fra Bibelen", navn: "Moses og friheten", ikon: "🌊", om: "Kurven i sivet, busken som brant, havet som delte seg og de ti bud.",
  forklar: () => [
    { t: "Bibelen forteller om et folk som bodde i Egypt. De het **israelittene**. Kongen i Egypt ble kalt **farao**. Han gjorde folket til **slaver**. En slave må arbeide uten lønn og får ikke bestemme over sitt eget liv.", f: kort([["👑", "farao"], ["🧱", "hardt arbeid"], ["⛓️", "ikke fri"]]) },
    { t: "Farao ville ta livet av alle de nyfødte guttene til israelittene. En mor la gutten sin i en **kurv** og gjemte den i sivet ved elva. Storesøsteren passet på.", f: BI("moses:siv", 300) },
    { t: "Datteren til farao fant kurven. Hun syntes synd på gutten og tok ham til seg. Han fikk navnet **Moses** og vokste opp i slottet. Som voksen måtte han rømme. Da ble han gjeter langt borte.", f: kort([["🧺", "funnet"], ["🏰", "slottet"], ["🐑", "gjeter"]]) },
    { t: "En dag så Moses en **busk som brant**, men som ikke brant opp. Bibelen forteller at Gud snakket til ham derfra: «Før folket mitt ut av Egypt!» Moses var redd. Broren **Aron** fikk bli med og hjelpe.", f: BI("moses:busk", 300) },
    { t: "Moses gikk til farao og sa: «**La folket mitt gå!**» Farao sa nei, om og om igjen. Så kom det ulykker over landet, som frosker, gresshopper og mørke. Til slutt sa farao ja.", f: prat([["💬", "La folket mitt gå!"], ["👑", "Nei!"], ["💬", "La folket mitt gå!"]]) },
    { t: "Men farao angret og sendte soldatene etter dem. Foran folket lå **havet**. Bibelen forteller at vannet delte seg, så alle kunne gå over på tørr grunn. De var **frie**!", f: BI("moses:havet", 300) },
    { t: "I ørkenen kom de til et fjell. Bibelen forteller at Moses fikk **de ti bud** der. Et bud er en viktig regel. «Du skal ikke stjele» er ett av dem.", f: BI("moses:tavler", 300) },
    { t: "Se hele fortellingen under ett. **Trykk** på bildene og les.", f: F.bilde("moses", { utforsk: { siv: ["sivkurven", "Moren gjemte gutten her for å redde ham."], busk: ["busken som brant", "Den brant, men ble ikke til aske. Her hørte Moses Gud."], havet: ["havet", "Vannet delte seg, og folket gikk over."], tavler: ["steintavlene", "Her sto de ti bud."] } }) },
    { t: "Jøder, kristne og muslimer forteller alle om Moses. Muslimer kaller ham **Musa**. Hver vår feirer mange jøder **pesach**. Da minnes de at folket ble fritt.", f: rad([["=jodedom", "jøder"], ["=kristendom", "kristne"], ["=islam", "muslimer"]]) }
  ],
  tip: [[/føl|tror du|kjen/, "Lat som du er den det handler om. Hva er på spill?"], [/bud|regel/, "Hva ville skje hvis ingen fulgte regelen?"], [/Hvem/, "Hvem har du hørt om i fortellingen? Farao, søsteren, broren eller datteren?"], [/Hvorfor/, "Tenk på hva som hadde skjedd like før."]],
  L: `
12|¤moses:siv|Hvorfor la moren gutten i en kurv?|For å redde ham|For å leke med ham / For å vaske ham / For å fange fisk|Farao ville ta livet av de nyfødte guttene. Moren gjemte sønnen for å **redde** ham.
12|🧺|Hvem fant kurven i sivet?|Datteren til farao|En fisker i båt / En soldat på vakt / Kongen selv|Det var **datteren til farao** som hørte barnet gråte.
12|👑|Hva ble kongen i Egypt kalt i denne fortellingen?|Farao|Herodes / Goliat / Noa|Kongene i Egypt ble kalt **farao**.
12|⛓️|Hva er en slave?|En som er tvunget til å arbeide|En som bor i et slott / En som selger brød / En som går på skole|En slave får ikke lønn og får ikke bestemme over seg selv.
12|¤moses:busk|Hva var rart med busken, i fortellingen om Moses?|Den brant, men brant ikke opp|Den vokste opp ned / Den var laget av gull / Den gikk på to bein|Moses gikk nærmere fordi han lurte på hvorfor busken ikke ble til aske.
12|¤moses:havet|Hva skjedde med havet, i fortellingen om Moses?|Vannet delte seg|Vannet frøs til is / Vannet ble søtt / Vannet forsvant for godt|Bibelen forteller at vannet delte seg, så folket kunne gå over.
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
23|🔢|Hvor mange bud fikk Moses?|ti|to # Det var to steintavler, men flere bud. / fem / femti|Det var **ti** bud på to steintavler.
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
const D = fortelling("Fortellingen om David", [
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
    { t: "En dag kom profeten **Samuel**. Han skulle finne den neste kongen. Faren viste fram de store sønnene først. Men Samuel spurte: «Er dette alle?» Bibelen forteller at Gud hadde valgt den minste. Samuel helte olje på hodet til David. Det var tegnet på at han skulle bli konge.", f: punkter(["Folk ser på det ytre.", "Gud ser på hjertet."], { tegn: ["👀", "❤️"] }) },
    { t: "Kong **Saul** var ofte urolig. Da kom David og spilte **harpe** for ham. Så ble det krig. I hæren på den andre siden sto en kjempe som het **Goliat**. Han ropte: «Hvem tør å møte meg?» Alle var redde. David var bare en gutt, men han sa: «Jeg gjør det.»", f: F.svg(260, 170, [[150, 22, "Goliat", "rod"], [40, 96, "David", "bla"]].map(([x, y, t, f], i) => A.inn(`<rect x="${x}" y="${y}" width="70" height="${150 - y}" rx="10" fill="${FARGE[f]}"/>` + F.tx(x + 35, y - 6, t, { s: 17, v: 800 }), i * .6)).join("") + F.linje(10, 151, 250, 151), { maks: 300, alt: "En høy og en lav søyle. Goliat er mye høyere enn David." }) },
    { t: "Saul ville låne bort rustningen sin til David. Den var altfor tung! David tok i stedet det han kunne bruke: en **slynge** og fem glatte steiner fra bekken. Den første steinen traff kjempen i pannen, og han falt.", f: kort([["🛡️", "for tungt"], ["🪨", "fem steiner"]]) },
    { t: "Sønnen til kongen het **Jonatan**. Han og David ble bestevenner. De lovet å alltid hjelpe hverandre.", f: kort([["🧥", "Jonatan ga bort kappen"], ["🤝", "de lovet å hjelpe"]]) },
    { t: "Folk sang om David. Da ble kong Saul **sjalu** og ville skade ham. David måtte gjemme seg. En gang sto han rett bak Saul i en mørk hule. Han kunne ha tatt hevn, men lot være.", f: punkter(["Å være **sjalu** er å være redd for at en annen skal få det du vil ha.", "Å ta **hevn** er å gjøre noe vondt tilbake."], { tegn: ["😠", "✋"] }) },
    { t: "Til slutt ble David **konge** i byen **Jerusalem**. Etter ham ble sønnen **Salomo** konge. Mange salmer i Bibelen kalles Davids salmer. En av dem begynner slik: «Herren er min hyrde.» En hyrde er en gjeter.", f: kort([["👑", "konge"], ["🎶", "salmer"], ["🐑", "hyrde"]]) },
    { t: "Jøder, kristne og muslimer forteller alle om David. Muslimer kaller ham **Dawud**. Stjernen som er tegnet for jødedommen, har navn etter ham: **davidsstjernen**. **Trykk** på bøkene og finn ut hvor David er med.", f: F.bilde("helligeboker", { utforsk: { bibelen: ["Bibelen", "Kristne leser om David her, i Det gamle testamentet."], toraen: ["jødiske skrifter", "David er med i den jødiske Bibelen, som heter Tanak."], koranen: ["Koranen", "Muslimer leser om profeten Dawud her."], vedaene: ["Vedaene", "Hinduenes gamle tekster. David er ikke med her."], tripitaka: ["Tripitaka", "Buddhistenes tekster. David er ikke med her."], guru: ["Guru Granth Sahib", "Sikhenes hellige bok, med sanger til Gud."] } }) }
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
Hva viser at det var trist å skilles?|De gråt|De lo / De kranglet / De sov|Det står at de to vennene **gråt** da de tok farvel.`, "🤝"]],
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
  ["Han brukte opp alle pengene på fest", "Da pengene var brukt opp, var det ingen som ville hjelpe ham.", "bortkomne:sloser"],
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
  ["den barmhjertige samaritan", "hjelp den som trenger det, også en fremmed", 0, 1], ["sønnen som kom hjem", "det er alltid mulig å komme tilbake", 0, 1, "funnet"], ["huset på fjellet", "bygg livet på noe som varer", 0, 1], ["såmannen", "ordene må falle i god jord for å vokse", 0, 1], ["sennepsfrøet", "noe lite kan bli kjempestort", 0, 1], ["sauen som ble borte", "hver eneste én er viktig", 0, 1, "funnet"], ["mynten som ble borte", "det er stor glede når noe viktig blir funnet", 0, 2, "funnet"]
], { sp: "Hva kan lignelsene lære oss? Finn parene.", ab: "Hva handler lignelsen «{}» mest om?", ba: "Hvilken lignelse passer?\n\n«{}»", hint: "Hva er det viktigste som skjer i fortellingen?" });
const GALT = feilen(["En lignelse er en fortelling som skal lære oss noe.", "Bibelen forteller at Jesus fortalte lignelser.", "Samaritanen stoppet og hjalp.", "Faren ble glad da sønnen kom hjem.", "Huset på fjellet sto støtt i stormen.", "Sennepsfrøet er bitte lite.", "Noen av frøene falt i god jord.", "Den yngste sønnen måtte passe griser.", "Samaritanen betalte på herberget."], [
  ["Faren ble sint og stengte døra for sønnen.", "Faren løp ham i møte og laget fest."], ["Presten hjalp den skadde mannen.", "Presten gikk forbi. Det var **samaritanen** som hjalp."], ["Huset på sand sto best i stormen.", "Det var huset på **fjellet** som sto."], ["Lignelser er lover som politiet passer på.", "En lignelse er en **fortelling** med en mening."], ["Alle frøene til såmannen ble til korn.", "Noen ble spist av fugler, noen visnet, og noen ble kvalt av torner."], ["Et sennepsfrø er stort som en ball.", "Det er et bitte lite frø."], ["Samaritanen var broren til den skadde mannen.", "De var fremmede for hverandre."]
]);
const HJELP = grupper(["å være en god neste", "å gå forbi"], [
  ["Omar setter seg hos en som sitter alene", 0, "Omar ser den andre.", 1], ["Ida henter en voksen når noen har slått seg", 0, "Ida sørger for hjelp.", 1], ["Leo deler matpakka med en som har glemt sin", 0, "Leo gir av det han har.", 1], ["Amina hjelper en ny elev å finne klasserommet", 0, "Amina hjelper en hun ikke kjenner.", 1], ["Nils spør hvordan det går med den nye eleven", 0, "Nils bryr seg.", 1], ["Zara trøster en som er lei seg, selv om de ikke er venner", 0, "Man kan hjelpe andre enn vennene sine.", 2],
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
    { t: "**Såmannen:** En mann sådde korn. Noe falt på veien, og fuglene tok det. Noe falt mellom steiner og visnet. Noe ble kvalt av torner. Men noe falt i **god jord** og ga masse korn.", f: kort([["🐦", "veien"], ["🪨", "steinene"], ["🌵", "tornene"], ["🌾", "god jord", "gronn"]]) },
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
45|🏗️|Noor vil bli venn med noen ved å gi bort penger. Hvorfor kan det ligne på huset på sand?|Vennskapet kan bli borte når pengene er slutt|Penger er alltid våte / Venner bor ofte på stranda / Det er vanskelig å telle penger|Den yngste sønnen brukte opp alle pengene. Etterpå var det ingen som ville **hjelpe** ham.
45|🌱|Mikkel smiler til en ny elev. Senere blir hele gjengen venner. Hvilken lignelse passer best?|sennepsfrøet|huset på sand / mynten som ble borte / den barmhjertige samaritan|Noe **lite** ble til noe **stort**.
45|🧠|Presten i lignelsen hadde kanskje en grunn til å gå forbi. Hva kan ha vært grunnen?|Han var redd for å bli ranet selv|Han hadde ikke sett mannen / Han skulle hente et esel / Han var allerede på herberget|Det kan være skummelt å hjelpe. Da kan vi hente **hjelp fra flere**.`,
  X: [
    ["23", FY("En mann ble [ranet|valgt|født] på veien. En prest gikk [forbi|opp|under]. En [samaritan|konge|fisker] stoppet og hjalp ham.", "Mannen ble **ranet**, presten gikk **forbi**, og en **samaritan** hjalp.")],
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

/* ---------- Muhammed. Han avbildes aldri: bare steder, dyr og ting. ---------- */
{
const M = fortelling("Fortellingen om Muhammed", [
  ["Muhammed vokste opp i Mekka", "Han mistet foreldrene sine tidlig og bodde hos farfaren og siden hos onkelen.", "muhammedsteder:mekka"],
  ["Han ble kjøpmann og reiste med kameler", "Folk stolte på ham. Han ble kalt «den troverdige»."],
  ["Han giftet seg med Khadija", "Khadija drev handel. Hun ble den første som trodde på ham."],
  ["Engelen Jibril kom til ham i hulen Hira", "Muslimer tror at han fikk de første ordene i Koranen der.", "muhammedsteder:hira"],
  ["Han fortalte folk at det bare finnes én Gud", "Noen trodde på ham. Andre ble sinte og plaget dem."],
  ["Han og vennene reiste til Medina", "Det var i år 622. Der begynner den islamske kalenderen.", "muhammedsteder:reisen"],
  ["De bygde en moské i Medina", "Den var enkel, av leire og palmestammer.", "muhammedsteder:medina"],
  ["Han kom tilbake til Mekka og tilga mange", "Mange ventet hevn, men de fleste ble tilgitt.", "muhammedsteder:mekka"]
]);
const ORD = parliste([
  ["Mekka", "byen der Muhammed vokste opp", 0, 1], ["Medina", "byen der de bygde en moské", 0, 1], ["Hira", "hulen på fjellet", 0, 1], ["Koranen", "den hellige boka i islam", 0, 1], ["Khadija", "kona til Muhammed", 0, 1], ["Allah", "ordet for Gud på arabisk", 0, 1], ["en profet", "en som bringer budskap fra Gud", 0, 1], ["Jibril", "engelen i hulen", 0, 2], ["Bilal", "den første som ropte til bønn", 0, 2], ["Kaba", "det firkantede huset i Mekka", 0, 2], ["Abu Talib", "onkelen som tok seg av Muhammed", 0, 2], ["Zamzam", "kilden som Hajar fant", 0, 3], ["en karavane", "mange kameler som reiser sammen", 0, 2]
], { sp: "Hva hører sammen? Finn parene.", ab: "Hvem eller hva er «{}»?", hint: "Er det en person, en by, en bok eller et sted?" });
const GALT = feilen(["Muslimer tror at Muhammed er den siste profeten.", "Muhammed vokste opp i Mekka.", "Khadija drev handel.", "Muhammed ble kalt «den troverdige».", "Muslimer tror at engelen Jibril kom med ord fra Gud.", "Bilal ropte folk til bønn.", "Moskeen i Medina var enkel.", "Den islamske kalenderen begynner med reisen til Medina.", "Mange muslimer sier «fred være med ham» etter navnet hans."], [
  ["Muslimer tror at Muhammed er Gud.", "De tror at han var et menneske og en **profet**. Bare Allah er Gud."], ["Muhammed vokste opp i et stort slott.", "Han mistet foreldrene sine og bodde hos slektninger i Mekka."], ["Khadija trodde ikke på Muhammed.", "Khadija var den **første** som trodde på ham."], ["Hulen Hira ligger på bunnen av havet.", "Den ligger på et **fjell** ved Mekka."], ["Alle i Mekka likte det Muhammed sa.", "Noen ble sinte. Derfor reiste han til Medina."], ["Muslimer pleier å henge opp bilder av Muhammed.", "Det er vanlig å **ikke** lage bilder av ham."], ["Bare rike menn fikk være med i fellesskapet.", "Alle kunne være med. **Bilal** hadde vært slave."], ["Muhammed tok hevn på alle i Mekka.", "Han **tilga** de fleste."]
]);
const EGEN = grupper(["ærlig", "barmhjertig", "tålmodig"], [
  ["si at det var du som sølte", 0, "Den ærlige kan folk stole på.", 1], ["si sannheten selv om det er vanskelig", 0, "Å være **ærlig** er å si det som er sant.", 1], ["levere tilbake pengene du fant", 0, "Pengene var ikke dine.", 1], ["si fra når du får for mye igjen i butikken", 0, "Da lurer du ingen.", 2],
  ["gi vann til en tørst hund", 1, "Å være **barmhjertig** er å hjelpe den som har det vondt.", 1], ["trøste en som gråter", 1, "Du bryr deg om hvordan den andre har det.", 1], ["la fuglen få ungene sine tilbake", 1, "Du tenker på hvordan fuglen har det.", 1], ["tilgi en som angrer", 1, "Å tilgi er å la noe være godt igjen.", 2],
  ["vente på tur uten å mase", 2, "Å være **tålmodig** er å klare å vente.", 1], ["øve om igjen selv om det går sakte", 2, "Du gir ikke opp.", 1], ["la lillesøster få lang tid på å kle på seg", 2, "Du venter uten å bli sur.", 1], ["holde ut når noe er vanskelig", 2, "Du gir ikke opp selv om det tar tid.", 2]
], { sp: "Hvilken egenskap passer?", hva: "Hvilken egenskap passer best?", flere: "Hva passer med å være **{}**?", ett: "Hva er et eksempel på å være **{}**?", ikke: "Hva passer **ikke** med å være **{}**?", hint: "Ærlig = si det som er sant. Barmhjertig = hjelpe. Tålmodig = klare å vente." });
lag({ id: "kr3-muhammed", kap: "Fortellinger fra andre religioner", navn: "Fortellinger om Muhammed", ikon: "🕋", om: "Mekka, hulen på fjellet, reisen til Medina og fortellinger om å være ærlig og god.",
  forklar: () => [
    { t: "Muslimer forteller om **Muhammed**. De tror at han var den siste **profeten**. En profet bringer budskap fra Gud. Mange muslimer sier «fred være med ham» når de nevner navnet hans.\n\nI islam er det vanlig å **ikke** lage bilder av ham. Derfor ser du bare steder og ting her.", f: BI("=islam", 110) },
    { t: "Muhammed ble født i byen **Mekka** for over 1400 år siden. Han mistet foreldrene sine da han var liten. Først tok farfaren seg av ham, og så onkelen **Abu Talib**.", f: BI("muhammedsteder:mekka", 300) },
    { t: "Da han ble voksen, reiste han med varer på kameler. Muslimer forteller at han var så **ærlig** at folk kalte ham «den troverdige». Han giftet seg med **Khadija**, en klok kvinne som drev handel.", f: bilder("🐪 🐪 🐪", 52, true) },
    { t: "Muhammed gikk ofte til hulen **Hira** for å tenke og be. Muslimer tror at engelen **Jibril** kom til ham en natt og sa: «**Les!**» Slik fikk han de første ordene i **Koranen**.", f: BI("muhammedsteder:hira", 300) },
    { t: "Muhammed ble redd og løp hjem. Khadija pakket ham inn i et teppe og trøstet ham: «Du er snill mot slektningene dine, og du hjelper de fattige.» Hun ble den første som trodde på ham.", f: prat([["🏠", "Pakk meg inn!"], ["💬", "Du hjelper dem som har det vanskelig."]]) },
    { t: "Han lærte bort at det bare finnes én Gud, og at rike må dele med fattige. Noen i Mekka ble sinte. I år **622** reiste han og vennene til **Medina**. Der bygde de en moské sammen.", f: rad([["muhammedsteder:reisen", "reisen"], ["muhammedsteder:medina", "moskeen i Medina"]]) },
    { t: "En fortelling: Noen tok ungene fra et **fuglereir**. Fuglemoren flakset urolig rundt. Muhammed sa: «Hvem har gjort henne trist? Gi henne ungene tilbake.» Muslimer lærer av den å være gode mot dyr.", f: bilder("🐦 🥚 🐣", 50, true) },
    { t: "En annen: Lederne i Mekka **kranglet** om hvem som skulle få løfte en hellig stein på plass. Muhammed la steinen på et teppe. Alle lederne løftet teppet **sammen**. Da var det ingen som tapte.", f: punkter(["Alle ville ha æren.", "Steinen ble lagt på et teppe.", "Alle løftet i hver sin kant."]) },
    { t: "Hvor skjedde det? **Trykk** på stedene.", f: F.bilde("muhammedsteder", { utforsk: { mekka: ["Mekka", "Her vokste Muhammed opp. Her står Kaba."], hira: ["hulen Hira", "Her kom engelen Jibril, tror muslimer."], reisen: ["reisen", "I år 622 dro de fra Mekka til Medina."], medina: ["Medina", "Her bygde de en moské og hjalp hverandre."] } }) }
  ],
  tip: [[/fugl|hund|dyr/, "Hva trenger dyret?"], [/stein|teppe/, "Hva ville alle lederne ha?"], [/Khadija/, "Khadija var kona til Muhammed."], [/Hvorfor/, "Tenk på hva som hadde skjedd før, og hva som var viktig for dem."], [/bilde|tegne/, "Hvordan viser mange muslimer respekt for Muhammed?"]],
  L: `
12|¤muhammedsteder:mekka|I hvilken by vokste Muhammed opp?|Mekka|Betlehem / Medina / Oslo|Muhammed ble født i **Mekka**.
12|¤muhammedsteder:hira|Hva heter hulen på fjellet?|Hira|Zamzam / Sinai / Kaba|Hulen heter **Hira**. Dit gikk Muhammed for å være i ro.
12|¤muhammedsteder:medina|Hva bygde de i Medina?|en moské|et slott / en båt / en skole for kameler|De bygde en enkel **moské** av leire og palmestammer.
12|¤=islam|Hvilken religion forteller om profeten Muhammed?|islam|buddhismen / hinduismen / humanismen|Muhammed er den viktigste profeten i **islam**.
12|🏠|Hvem trøstet Muhammed da han kom hjem fra hulen?|Khadija|Goliat / Farao / Ganesha|**Khadija** pakket ham inn i et teppe og trøstet ham.
12|🐪|Hva arbeidet Muhammed med da han var ung?|Han reiste med varer|Han fanget fisk / Han bygde båter / Han malte bilder|Han var **kjøpmann** og reiste med kameler.
12|📗|Hva heter den hellige boka i islam?|Koranen|Bibelen / Toraen / Vedaene|Muslimer tror at **Koranen** er Guds ord.
12|🐦|Hva sa Muhammed da noen tok ungene fra fuglen?|Gi dem tilbake|Selg dem / Gi dem navn / La dem ligge|Han så at fuglemoren var urolig, og ba dem legge ungene **tilbake**.
12|💬|Hva sier mange muslimer etter navnet til Muhammed?|«Fred være med ham»|«God morgen» / «Takk for maten» / «Ha det bra»|Det er en måte å vise **respekt** på.
23|🤝|Hvorfor ble Muhammed kalt «den troverdige»?|Folk kunne stole på ham|Han var sterkest av alle / Han var den rikeste i byen / Han snakket mest og høyest|**Troverdig** er en som er til å stole på.
23|👼|Hva sa engelen Jibril i hulen, i fortellingen?|«Les!»|«Løp!» / «Sov!» / «Syng!»|Det første ordet var «**Les**» eller «**Resiter**». Å resitere er å si noe høyt utenat.
23|🧓|Hvem tok seg av Muhammed etter at foreldrene var døde?|Farfaren og onkelen|En konge og en dronning / Khadija og Bilal / Ingen|Først farfaren, og så onkelen **Abu Talib**.
23|📣|Hvem var den første som ropte til bønn fra moskeen?|Bilal|Jibril / Salomo / Josef|**Bilal** hadde en sterk og vakker stemme.
23|📅|Hva begynner den islamske kalenderen med?|reisen til Medina|den første snøen / da Kaba ble malt / da Muhammed ble født|Reisen i **622** kalles **hijra**.
23|🖼️|Hvorfor finner du ingen tegning av Muhammed her?|Det er vanlig i islam å ikke lage bilder av ham|Ingen har hørt om ham før i Norge / Det er altfor vanskelig å tegne mennesker / Han likte ikke farger, blyanter og papir|Vi viser **respekt** for det som er viktig for mange muslimer.
23|🪨|Hvordan løste Muhammed krangelen om steinen?|Alle løftet et teppe med steinen på|Han gjemte steinen der ingen fant den / Den eldste lederen fikk løfte alene / Han delte steinen i fire like biter|Da fikk alle være med, og ingen mistet **æren**.
23|🕌|Hva gjorde Muhammed da de bygde moskeen, forteller muslimer?|Han arbeidet sammen med de andre|Han satt under et tre og så på / Han var reist hjem til Mekka igjen / Han sov i en hule oppe på fjellet|Fortellingene sier at han bar steiner som alle de andre.
23|💛|Hvem var den første som trodde på Muhammed?|Khadija|Goliat / farfaren hans / kongen i Egypt|**Khadija** trodde på ham med en gang.
34|🐦|Hva vil fortellingen om fuglen lære oss?|Dyr kan også ha det vondt|Fugler kan være farlige / Alle reir bør flyttes / Bare store dyr er viktige|Mange muslimer mener det er viktig å være **barmhjertig** også mot dyr.
34|⚖️|Hvorfor var løsningen med teppet så god?|Alle fikk være med|Den tok lengst tid / Den sterkeste vant / Steinen ble finere|En god løsning på en krangel er en der ingen må **tape**.
34|👤|Bilal hadde vært slave. Hva viste det at nettopp han fikk rope til bønn?|At alle er like mye verdt|At slaver alltid synger pent / At ingen andre ville / At det var en straff|Bilal ble **æret**. Mange muslimer er stolte av fortellingen om ham.
34|😨|Muhammed var redd etter det som skjedde i hulen. Hvorfor er det fint at fortellingen sier det?|Vi ser at også store personer kan være redde|Da vet vi at huler er farlige / Da slipper vi å lese resten / Da kan vi le av ham|Han gikk til en han stolte på. Det kan **vi** også gjøre.
34|🌙|Muhammed kunne ha hevnet seg da han kom tilbake til Mekka. Hva gjorde han med de fleste?|Han tilga dem|Han jaget dem bort / Han gjorde dem til slaver / Han tok husene deres|Muslimer forteller ofte om dette når de snakker om å **tilgi**.
34|💧|Hajar løp fram og tilbake og lette etter vann til barnet sitt. Hva gjør pilegrimer i Mekka for å minnes henne?|De går sju ganger mellom to høyder|De svømmer sju ganger over havet / De graver hver sin brønn / De sover sju netter i en hule|Høydene heter **Safa** og **Marwa**. Muslimer forteller at Gud lot kilden **Zamzam** springe fram.
34|🔁|Hvem er **også** en profet i islam?|Moses (Musa)|Siddharta / Ganesha / Goliat|Noa, Abraham, Moses, David og Jesus regnes også som profeter i islam.
34|🏜️|Hvorfor reiste Muhammed og vennene fra Mekka?|De ble plaget for det de trodde|De ville gjerne se havet en gang / De hadde mistet alle kamelene sine / De skulle bare på en kort ferie|De måtte finne et sted der de kunne være **trygge**.
45|🎨|I klassen skal alle tegne noe fra fortellingen. Yasmin vil ikke tegne Muhammed. Hva er en god løsning?|Å tegne hulen, fjellet eller moskeen|Å si at Yasmin må / Å tegne ham i hemmelighet / Å la Yasmin sitte ute på gangen|Da kan alle være med, og klassen viser **respekt**.
45|🤝|To lag krangler om hvem som skal bære pokalen. Hvordan kan de gjøre som i fortellingen om steinen?|Bære den sammen|Kaste loddet til noen gråter / La den største bestemme / Gi pokalen bort|Å finne en løsning der **alle** er med, krever at noen tenker nytt.
45|🕊️|Muslimer, kristne og jøder har mange av de samme personene i fortellingene sine. Hva kan det bety?|Religionene er i slekt med hverandre|De er helt like / De har glemt sine egne / Fortellingene er nye|Alle tre forteller at **Abraham** er viktig for dem.
45|🧒|Muhammed mistet foreldrene sine da han var liten. Senere sa han at folk måtte ta seg godt av foreldreløse barn. Hvorfor, tror du?|Han visste hvordan det var|Han hadde ikke noe annet å si / Det sto på et skilt / Han ville bli rik|Når vi har opplevd noe vondt, kan vi **forstå** andre bedre.
45|🔍|Noen sier: «Alle muslimer gjør det samme.» Hva er et godt svar?|Muslimer er forskjellige, akkurat som alle andre|Ja, for alle i en religion er like / Nei, for ingen muslimer ber eller faster / Det kan bare en konge svare på|Det finnes rundt to milliarder muslimer. De lever på mange ulike **måter**.
45|📖|Hva betyr det når vi skriver «muslimer tror at engelen kom»?|Vi forteller hva de tror, uten å avgjøre om det er sant|Vi vet at det ikke skjedde / Vi har bevis for at det skjedde / Vi har glemt hva som skjedde|I KRLE forteller vi om det mennesker **tror**, med respekt.`,
  X: [
    ["12", FV("Hva hører til fortellingen om Muhammed?", ["Mekka", "hulen Hira", "Khadija"], ["Goliat", "arken"], "**Mekka, Hira og Khadija** hører til. Goliat er i fortellingen om David, og arken i fortellingen om Noa.", "Hvilke ord husker du fra forklaringen?")],
    ["23", FY("Muslimer tror at engelen [Jibril|Goliat|Aron] kom til Muhammed i en [hule|båt|skog] og sa: «[Les|Løp|Spis]!»", "**Jibril** kom til ham i en **hule** og sa «**Les**!».")],
    ["34", FY("Bilal hadde vært [slave|konge|kjøpmann]. Han fikk rope til [bønn|kamp|middag], for i Guds øyne er alle [like|redde|rike], sa Muhammed.", "**Bilal** hadde vært slave. Han fikk den viktige oppgaven å rope til bønn.")],
    ["23", BY("Bygg setningen som mange muslimer sier.", ["Fred", "være", "med", "ham"], "Mange sier «**Fred være med ham**» når de har nevnt en profet.")],
    ["345", FV("Hva viser at Khadija var viktig?", ["Hun trøstet Muhammed", "Hun trodde på ham først", "Hun drev sin egen handel"], ["Hun var dronning i Egypt", "Hun kjempet mot Goliat"], "Khadija var **klok og modig**. Mange jenter har fått navnet hennes.", "Hva gjorde Khadija i fortellingen?")]
  ],
  S: [["345", "Den som ropte til bønn", "Bilal var født som slave i Mekka. Han ble en av de første som trodde på det Muhammed fortalte. Eieren ble rasende og plaget ham. Bilal ga seg ikke.\n\nEn av vennene til Muhammed kjøpte Bilal fri. Nå fikk han bestemme over sitt eget liv.\n\nI Medina lurte folk på hvordan de skulle samle alle til bønn. Skulle de bruke et horn, en klokke eller et bål? De ble enige om å bruke stemmen. Bilal fikk oppgaven, for stemmen hans var både sterk og vakker.\n\nI dag blir den som roper til bønn, kalt **muezzin**.", `
Hvordan ble Bilal fri?|En venn av Muhammed kjøpte ham fri|Han rømte om natten på en kamel / Eieren angret og slapp ham fri / Han vant et løp og fikk velge|Det står at en av vennene **kjøpte** ham fri.
Hva ble de enige om å bruke for å samle folk?|stemmen|et horn / en klokke / et bål|De valgte menneskestemmen.
Hvorfor fikk nettopp Bilal oppgaven?|Han hadde sterk og vakker stemme|Han var eldst / Han eide moskeen / Han var høyest|Det står i den nest siste delen av teksten.
Hva kalles den som roper til bønn i dag?|muezzin|imam / profet / pilegrim # Imamen leder bønnen. Ordet du leter etter, står helt til slutt.|Ordet er **muezzin**.`, "¤muhammedsteder:medina"]],
  p: [.55, .55, .5, .5, .45],
  gen: { 1: [M.bilde, ORD.par, ORD.ab, EGEN.hva, M.forst], 2: [M.bilde, M.rekke, ORD.ab, ORD.ba, EGEN.hva, GALT], 3: [M.rekke, M.etter, ORD.ba, ORD.par, EGEN.sorter, GALT], 4: [M.rekke, M.foer, ORD.ba, EGEN.sorter, EGEN.ett, GALT], 5: [M.rekke, EGEN.flere, EGEN.ikke, GALT, ORD.par] }
});
}

/* ---------- Siddharta ---------- */
{
const S = fortelling("Fortellingen om Siddharta", [
  ["Prins Siddharta ble født", "Han ble født i Lumbini, der Nepal ligger i dag.", "siddharta:fodt"],
  ["Han vokste opp i slottet", "Faren passet på at han aldri så noe trist.", "siddharta:palass"],
  ["Han så en gammel, en syk og en død", "Siddharta fikk se at livet også er vanskelig.", "siddharta:syn"],
  ["Han så en mann som levde enkelt og hadde fred", "Han så en vandrende munk, og ville leve slik selv.", "siddharta:syn"],
  ["Han forlot slottet midt på natten", "Han tok av seg de fine klærne og ville finne svar.", "siddharta:drar"],
  ["Han sultet seg, men fant ingen svar", "Han skjønte at det hverken hjelper å ha alt eller å ha ingenting."],
  ["Han mediterte under et tre og ble Buddha", "Buddhister forteller at han våknet og forstod. Buddha betyr «den oppvåknede».", "siddharta:tre"],
  ["Han reiste rundt og lærte andre", "Resten av livet lærte Buddha bort det han hadde forstått.", "siddharta:laere"]
]);
const ORD = parliste([
  ["en prins", "sønnen til en konge", 0, 1], ["Buddha", "navnet som betyr «den oppvåknede»", 0, 1], ["å meditere", "å sitte stille og samle tankene", 0, 1], ["en munk", "en mann som lever enkelt for religionen", 0, 1], ["en nonne", "en kvinne som lever enkelt for religionen", 0, 1], ["Lumbini", "stedet der Siddharta ble født", 0, 1], ["vesak", "festen for Buddha", 0, 1], ["bodhitreet", "treet han satt under", 0, 2], ["middelveien", "hverken for mye eller for lite", 0, 2], ["lotusen", "blomsten som vokser opp fra gjørma", 0, 2], ["en stupa", "et rundt byggverk til minne om Buddha", 0, 3], ["medfølelse", "å bry seg om at andre har det vondt", 0, 2]
], { sp: "Hva hører sammen? Finn parene.", ab: "Hva passer til «{}»?", hint: "Tenk på om det er en person, et sted, en fest eller noe man gjør." });
const MID = grupper(["for lite", "passe", "for mye"], [
  ["å spise til du får vondt i magen", 2, "", 1], ["å spise så du blir mett", 1, "", 1], ["ikke å spise selv om du er sulten", 0, "", 1], ["å spille på nettbrett hele dagen", 2, "", 1], ["å spille litt og leke litt", 1, "", 1], ["å sove to timer hver natt", 0, "", 1], ["å sove nok til å være uthvilt", 1, "", 1], ["å sove så lenge at du ikke rekker skolen", 2, "", 1], ["å trene så hardt at kroppen blir skadet", 2, "", 2], ["aldri å røre seg", 0, "", 2], ["å øve litt hver dag", 1, "", 2], ["aldri å si hva du mener", 0, "", 2], ["å hjelpe andre og ta vare på deg selv", 1, "", 2], ["å avbryte alle hele tiden", 2, "", 2]
], { sp: "Hva er for lite, passe og for mye? Sorter.", hva: "Er det for lite, passe eller for mye?", flere: "Velg alt som er **{}**.", ett: "Hva er **{}**?", ikke: "Hva er **ikke** {}?", hint: "Buddhister snakker om **middelveien**. Den går midt imellom." });
const GALT = feilen(["Siddharta var en prins.", "Faren ville ikke at han skulle se noe trist.", "Siddharta forlot slottet.", "Han mediterte under et tre.", "Buddha betyr «den oppvåknede».", "Buddha lærte andre om medfølelse.", "Mange buddhister mediterer.", "Middelveien er hverken for mye eller for lite.", "Siddharta ble født for omtrent 2500 år siden."], [
  ["Siddharta vokste opp på gata.", "Han vokste opp i et **slott**."], ["Siddharta fant svarene da han sultet seg.", "Sulten gjorde ham bare svak. Han fant svarene da han **mediterte**."], ["Buddhister tror at Buddha har skapt verden.", "Buddha var et **menneske** som ble en lærer."], ["Siddharta ble Buddha på toppen av et slott.", "Det var under et **tre**."], ["Buddha holdt det han hadde lært, hemmelig.", "Han reiste rundt og **lærte bort**."], ["Å meditere er å løpe fort.", "Å meditere er å være stille og samle **tankene**."], ["Siddharta så bare unge og friske folk utenfor slottet.", "Han så også en **gammel**, en **syk** og en **død**."], ["Vesak er en fest for Moses.", "Vesak er festen for **Buddha**."]
]);
const BB = tegning("siddharta", [
  ["fodt", "Trykk på bildet der Siddharta er **nyfødt**.", "Buddhister forteller at han ble født i en hage i Lumbini.", 1], ["palass", "Trykk på bildet fra **slottet**.", "I slottet hadde han alt han pekte på.", 1], ["syn", "Trykk på bildet der han ser at livet kan være **vanskelig**.", "Utenfor slottet så han en gammel, en syk og en død.", 1], ["drar", "Trykk på bildet der han **forlater** slottet.", "Han dro om natten, mens de andre sov.", 1], ["tre", "Trykk på bildet der han **blir Buddha**.", "Det skjedde under et tre. Det kalles bodhitreet.", 1], ["laere", "Trykk på bildet der han **lærer andre**.", "Han reiste rundt og lærte bort resten av livet.", 1]
], { hint: "Hva ser du på bildet: et slott, et tre, mange mennesker?" });
lag({ id: "kr3-siddharta", kap: "Fortellinger fra andre religioner", navn: "Siddharta som ble Buddha", ikon: "🧘", om: "Prinsen som forlot slottet for å finne ut hvorfor mennesker har det vondt.",
  forklar: () => [
    { t: "Buddhister forteller om prins **Siddharta**. Han ble født for omtrent 2500 år siden, der landet Nepal ligger i dag. En klok mann sa at han enten ville bli en stor konge eller en stor **lærer**.", f: BI("siddharta:fodt", 290) },
    { t: "Faren ville at han skulle bli konge. Derfor passet han på at Siddharta aldri fikk se noe trist. I slottet fikk han alt han pekte på.", f: BI("siddharta:palass", 290) },
    { t: "En dag dro Siddharta ut likevel. Da så han en **gammel**, en **syk** og en **død**. «Blir alle gamle og syke?» spurte han. «Ja», svarte mannen som kjørte vogna. Så møtte de en mann som eide nesten ingenting, men som så rolig og glad ut.", f: BI("siddharta:syn", 290) },
    { t: "Siddharta fikk ikke fred. Hvorfor har mennesker det vondt? Kan noe hjelpe? En natt **forlot** han slottet for å finne svar.", f: BI("siddharta:drar", 290) },
    { t: "Først prøvde han å **sulte**. Han ble bare svak. En jente ga ham ris og melk. Da skjønte han at det beste er noe midt imellom. Det kaller buddhister **middelveien**.", f: kort([["🏰", "alt for mye", "rod"], ["🍚", "passe", "gronn"], ["🥣", "alt for lite", "rod"]]) },
    { t: "Han satte seg under et tre og mediterte lenge. Å **meditere** er å sitte stille og samle tankene. Da forstod han. Etter det ble han kalt **Buddha**, «den oppvåknede».", f: BI("siddharta:tre", 290) },
    { t: "Hva hadde han forstått? At vi ofte har det vondt fordi vi alltid **vil ha mer**. Og at det hjelper å tenke klart, være snill og bry seg om alt som lever. Det lærte han bort resten av livet.", f: punkter(["Alle har det vanskelig av og til.", "Å alltid ville ha mer gjør oss urolige.", "Vi kan øve oss på å gi slipp.", "Vi kan øve oss på å være gode."], { tegn: ["🌧️", "🛍️", "🍃", "💛"] }) },
    { t: "Se hele fortellingen. **Trykk** på bildene.", f: F.bilde("siddharta", { utforsk: { fodt: ["født", "Prinsen blir født i en hage."], palass: ["slottet", "Her har han alt, men vet lite om livet utenfor."], syn: ["utenfor", "Han ser at folk blir gamle og syke, og at alle skal dø."], drar: ["han drar", "Han forlater slottet for å finne svar."], tre: ["under treet", "Han mediterer og blir Buddha."], laere: ["læreren", "Han lærer andre det han har forstått."] } }) }
  ],
  tip: [[/føl|kjen/, "Lat som du er den det handler om."], [/middelvei/, "Middelveien går midt imellom to ting."], [/Hvorfor/, "Hva var Siddharta opptatt av å finne ut?"], [/medit/, "Hva gjør kroppen, og hva gjør tankene?"]],
  L: `
12|¤siddharta:palass|Hvor vokste Siddharta opp?|i et slott|i en hule / på en båt / i en skog|Han var prins og bodde i et **slott**.
12|¤siddharta:tre|Hva gjorde Siddharta under treet?|Han mediterte|Han plukket epler / Han bygde hus / Han sang høyt|Å **meditere** er å sitte stille og samle tankene.
12|¤siddharta:drar|Hva gjør Siddharta her?|Han forlater slottet|Han kommer hjem / Han vinner et løp / Han leker gjemsel|Han dro for å finne **svar**.
12|💡|Hva ble Siddharta kalt etterpå?|Buddha|Farao / Khadija / Goliat|**Buddha** betyr «den oppvåknede».
12|👑|Hva var faren til Siddharta?|konge|gjeter / fisker / kjøpmann|Siddharta var **prins**, så faren var konge.
12|🙈|Hva ville faren at Siddharta ikke skulle se?|noe trist|dyr / blomster / mat|Faren ville beskytte ham mot alt som var **trist**.
12|¤siddharta:laere|Hva gjorde Buddha resten av livet?|Han lærte andre|Han sov i slottet / Han seilte på havet / Han samlet på gull|Han reiste rundt og **lærte bort** det han hadde forstått.
12|¤=buddhisme|Hvilken religion forteller om Buddha?|buddhismen|kristendommen / islam / jødedommen|Buddha er læreren i **buddhismen**.
23|🍚|Hva fikk Siddharta av en jente da han var svak?|ris og melk|gull og sølv / en kappe / en hest|Etter at han hadde spist, klarte han å tenke **klart** igjen.
23|⚖️|Hva er middelveien?|hverken for mye eller for lite|den lengste veien hjem til slottet / en gate som går midt i en by / å alltid få mest av alt|Siddharta prøvde både å ha **alt** og å ha **ingenting**. Ingen av delene hjalp.
23|🌳|Hva kalles treet der Siddharta ble Buddha?|bodhitreet|juletreet / livets tre / eiketreet|Bodhi betyr **oppvåkning**. Mange templer har et slikt tre.
23|🗺️|Omtrent hvor ble Siddharta født?|i Nepal|i Norge / i Egypt / i Mekka|Stedet heter **Lumbini** og ligger i Nepal.
23|🧘|Hva er det å meditere?|å sitte stille og samle tankene|å løpe så fort man bare kan / å telle alle pengene sine / å snakke høyt med noen|Mange buddhister **mediterer**. Noen mediterer uten å være buddhister.
23|🌕|Hva heter festen for Buddha?|vesak|pesach / jul / ramadan|**Vesak** er ofte når det er fullmåne i mai.
23|🚶|Hvem så rolig og glad ut, enda han eide nesten ingenting?|en vandrende munk|en konge med krone / en soldat med hest / en rik kjøpmann|Da tenkte Siddharta at lykke ikke kommer av **ting**.
23|👨‍🦳|Hva lærte Siddharta da han så en gammel mann?|at alle blir gamle|at noen er født gamle / at prinser aldri blir gamle / at gamle folk er farlige|Han spurte mannen som kjørte vogna. Han svarte at det gjelder **alle**.
34|🏰|Hvorfor var ikke Siddharta lykkelig i slottet, enda han hadde alt?|Han visste ikke svar på det han lurte på|Han hadde ikke fått nok gull og leker / Senga hans var altfor hard å ligge i / Han fikk ikke være med på festene|Noen ting kan ikke **kjøpes**.
34|🛍️|Buddha mente at vi blir urolige av å alltid ville ha mer. Hva passer med det?|Du får en leke og vil straks ha en til|Du deler et eple med en venn / Du sover godt etter en lang tur / Du sitter stille og hører på en fugl|Gleden over den første leken blir fort **borte** hvis du bare tenker på den neste.
34|🐜|Mange buddhister prøver å ikke skade dyr, heller ikke små. Hvorfor?|Alt som lever, kan ha det vondt|Dyr er farlige / Dyr kan snakke / Det er forbudt å se på dyr|Det heter **medfølelse** å bry seg om at andre har det vondt.
34|👨|Faren stengte det triste ute. Hva var både **godt** og **dumt** med det?|Han ville beskytte, men Siddharta fikk ikke vite sannheten|Han var fattig, men Siddharta fikk masse penger likevel / Han var slem, men Siddharta syntes det var morsomt / Han sov, men Siddharta holdt seg våken om natten|Faren mente det **godt**. Likevel trenger vi å vite hvordan verden er.
34|🎻|En streng på et instrument må ikke være for stram eller for slapp. Hva forklarer buddhister med dette?|middelveien|bodhitreet / vesak / slottet|Er strengen for stram, ryker den. Er den for slapp, blir det ingen lyd. **Midt imellom** er best.
34|¤=lotus|Lotusen vokser opp fra gjørma og blir ren og vakker. Hva kan den minne buddhister om?|at noe godt kan vokse fram av noe vanskelig|at blomster klarer seg uten vann og sol / at man aldri må bli skitten på beina / at gjørme er finere enn blomster|**Lotusen** er et viktig tegn i buddhismen.
34|👣|Hva er **ikke** likt i fortellingene om Moses og Siddharta?|Moses gjorde et folk fritt, Siddharta søkte svar inni seg|Den ene vokste opp i slott, den andre ikke / Den ene forlot slottet, den andre ikke / Den ene lærte bort noe, den andre ikke|Begge vokste opp i **slott**, begge dro derfra, og begge lærte bort noe.
45|🎁|Noor får alt Noor ønsker seg til bursdagen, men er lei seg neste dag. Hva ville Buddha kanskje sagt?|Ting gjør oss bare glade en liten stund|Noor må få enda flere gaver neste år / Ingen burde feire bursdag mer / Noor bør gjemme alle gavene sine|Buddha mente at varig glede kommer **innenfra**.
45|😡|En mann skjelte ut Buddha. Buddha spurte: «Hvis jeg ikke tar imot en gave, hvem har den da?» Hva mente han?|At sinnet ble hos den som var sint|At han ønsket seg en fin gave / At mannen måtte gå og handle først / At man alltid skal skjelle tilbake|Vi kan la være å **ta imot** stygge ord. Da blir de hos den som sa dem.
45|🧠|Når kan det være lurt å gjøre som buddhister ofte gjør, og sitte helt stille en stund?|Når tankene raser og du er stresset|Når du skal krysse en trafikkert vei / Når det brenner på kjøkkenet / Når noen roper om hjelp|Mange blir roligere av å **puste** og kjenne etter.
45|📖|Buddhister sier: «Tro ikke på noe bare fordi noen har sagt det. Prøv det selv.» Hva ligner det på?|Å undersøke før man bestemmer seg|Å gjøre akkurat som alle andre gjør / Å aldri høre på det læreren sier / Å gjette så fort som mulig|Buddha ville at folk skulle **tenke selv**.
45|⚖️|Leo øver på piano sju timer hver dag og blir syk. Ella øver aldri. Hva er middelveien?|å øve litt hver dag|å øve åtte timer / å selge pianoet / å bare øve i ferien|Middelveien er å gjøre det **passe**.
45|🤔|Siddharta forlot familien sin for å finne svar. Hva kan man være **uenige** om her?|Om det var riktig å reise fra dem|Om han var prins eller gjeter / Om han satt under et tre / Om han hadde bodd i et slott|Noen synes det var nødvendig. Andre synes det var trist for familien. Begge kan ha **gode grunner**.`,
  X: [
    ["23", FY("Siddharta var en [prins|gjeter|soldat]. Han forlot [slottet|båten|skolen] og ble til slutt kalt [Buddha|Bilal|David].", "**Prinsen** forlot **slottet** og ble **Buddha**.")],
    ["34", FY("Å ha alt gjorde ham ikke [glad|tørst|høy], og å sulte gjorde ham bare [svak|rik|sterk]. Derfor valgte han [middelveien|snarveien|hovedveien].", "**Middelveien** er hverken for mye eller for lite.")],
    ["12", FV("Hva så Siddharta utenfor slottet?", ["en gammel mann", "en syk mann", "en som var død"], ["en isbjørn", "en pyramide"], "Han så **alderdom, sykdom og død**. Etterpå så han en munk.", "Faren ville at han ikke skulle se noe trist.")],
    ["345", FV("Hva passer med det Buddha lærte bort?", ["Vis medfølelse", "Tenk klart", "Skad ikke noe som lever"], ["Skaff deg mest mulig", "Hevn deg alltid"], "Buddha lærte bort **ro, klokskap og medfølelse**.", "Hva gjør verden mildere?")],
    ["45", FV("Hva har Siddharta, Moses og Muhammed til felles i fortellingene?", ["De forlot stedet der de bodde", "De lærte bort noe til andre"], ["Alle var konger", "Alle bygde en ark", "Alle bodde i Norge"], "Alle tre **reiste bort** og ble viktige **lærere** for mange mennesker.", "Tenk på reisen til Medina, reisen gjennom havet og natten da prinsen dro.")]
  ],
  S: [["345", "Mannen som var sint", "En dag satt Buddha og underviste. En mann kom bort og skjelte ham ut foran alle.\n\nBuddha ble ikke sint. Han spurte rolig: «Hvis du kjøper en gave til noen, og de ikke vil ta imot den, hvem eier gaven da?»\n\nMannen ble forvirret. «Da er den vel min», svarte han.\n\n«Slik er det med sinnet ditt også», sa Buddha. «Jeg tar ikke imot det. Da har du det fortsatt selv.» Mannen ble stille. Han hadde aldri tenkt på det slik før.", `
Hva gjorde Buddha da mannen skjelte ham ut?|Han stilte et spørsmål|Han skjelte tilbake / Han løp sin vei / Han begynte å gråte|Buddha var rolig og **spurte** om en gave.
Hva sammenligner Buddha sinnet med?|en gave ingen tar imot|et tre uten grønne blader / en liten stein i skoen / en lang dag med regn|Han sier: «Slik er det med sinnet ditt også.»
Hva kan vi lære av fortellingen?|Vi kan la være å ta igjen når noen er sinte|Vi må alltid ta imot gaver fra fremmede / Vi må aldri snakke med noen som er sinte / Vi bør skjelle høyere enn den andre|Den som ikke tar igjen, gjør ikke krangelen **større**.
Når er det likevel viktig å si fra til en voksen?|Når noen plager deg igjen og igjen|Når noen er litt trøtte en morgen / Når noen gir deg en fin gave / Når det regner i friminuttet|Ingen skal tåle å bli **plaget**. Da må voksne hjelpe.`, "😡 🎁"]],
  p: [.6, .6, .5, .5, .45],
  gen: { 1: [S.bilde, S.bilder, BB.trykk, ORD.ab, MID.hva], 2: [S.bilde, S.rekke, BB.trykk, ORD.par, MID.sorter, GALT], 3: [S.rekke, S.etter, ORD.ba, ORD.par, MID.sorter, GALT], 4: [S.rekke, S.foer, ORD.ba, MID.flere, MID.sorter, GALT], 5: [S.rekke, S.foer, MID.flere, MID.sorter, GALT] }
});
}

/* ---------- Ganesha ---------- */
{
const G = fortelling("Fortellingen om Ganesha", [
  ["Parvati formet en gutt og ga ham liv", "Hun laget ham av en deig med gurkemeie, forteller mange hinduer."],
  ["Gutten holdt vakt ved døra", "Parvati ba ham om ikke å slippe inn noen."],
  ["Shiva kom hjem, men fikk ikke komme inn", "Shiva og gutten kjente ikke hverandre."],
  ["Shiva ble sint, og gutten mistet hodet", "Shiva visste ikke at det var sønnen til Parvati."],
  ["Parvati ble dypt fortvilet", "Da skjønte Shiva hva han hadde gjort."],
  ["Gutten fikk et elefanthode og levde igjen", "Shiva angret og ga ham nytt liv.", "ganesha"],
  ["Han fikk navnet Ganesha og ble hedret først", "Derfor ber mange til Ganesha når de skal begynne på noe nytt."]
]);
const LOP = fortelling("Løpet rundt verden", [
  ["Foreldrene lovet bort en frukt", "Den som først kom seg rundt verden, skulle få frukten."],
  ["Broren Kartikeya fløy av sted på påfuglen", "Kartikeya var rask og sterk."],
  ["Ganesha sto igjen og tenkte seg om", "Han var tung, og musa hans var liten."],
  ["Ganesha gikk rundt moren og faren sin", "Han gikk rolig rundt Parvati og Shiva."],
  ["«Dere er hele min verden», sa Ganesha", "Foreldrene ble rørt av svaret."],
  ["Ganesha fikk frukten", "Han vant fordi han tenkte klokt."],
  ["Kartikeya kom tilbake", "Han hadde vært rundt hele jorda."]
]);
const ORD = parliste([
  ["Ganesha", "guden med elefanthode", 0, 1], ["Parvati", "moren til Ganesha", 0, 1], ["Shiva", "faren til Ganesha", 0, 1], ["Kartikeya", "broren til Ganesha", 0, 1], ["en mus", "dyret Ganesha rir på", 0, 1], ["en påfugl", "dyret broren rir på", 0, 1], ["modak", "søte boller som Ganesha er glad i", 0, 1], ["et mandir", "et hindutempel", 0, 2], ["puja", "å hilse på guden med lys, blomster og mat", 0, 2], ["Lakshmi", "gudinnen for lykke og rikdom", 0, 2], ["Krishna", "guden som spiller fløyte", 0, 2], ["Ganesh Chaturthi", "festen for Ganesha", 0, 2], ["Mahabharata", "en kjempelang fortelling fra India", 0, 3]
], { sp: "Hva hører sammen? Finn parene.", ab: "Hvem eller hva er «{}»?", hint: "Tenk på familien til Ganesha og det han er glad i." });
const HINDER = grupper(["Ganesha", "Kartikeya", "Parvati"], [
  ["har elefanthode", 0, "", 1], ["rir på en mus", 0, "", 1], ["er glad i søte boller", 0, "", 1], ["gikk rundt foreldrene sine", 0, "", 1], ["får bønner når noen begynner på noe nytt", 0, "", 2],
  ["rir på en påfugl", 1, "", 1], ["fløy rundt hele jorda", 1, "", 1], ["er broren til Ganesha", 1, "", 1], ["trodde han skulle vinne løpet", 1, "", 2],
  ["formet en gutt med hendene", 2, "", 1], ["er moren i familien", 2, "", 1], ["ble fortvilet da gutten mistet hodet", 2, "", 1], ["ba gutten holde vakt", 2, "", 2]
], { sp: "Hvem handler det om? Sorter.", hva: "Hvem handler det om?", flere: "Hva passer til **{}**?", ett: "Hva passer til **{}**?", ikke: "Hva passer **ikke** til **{}**?", hint: "Mora formet gutten. Den ene broren tenkte, og den andre fløy." });
HINDER.hva = (r, n) => { const x = r.av([["rir på en mus", "Ganesha"], ["har elefanthode", "Ganesha"], ["gikk rundt foreldrene sine", "Ganesha"], ["er glad i søte boller", "Ganesha"], ["rir på en påfugl", "Kartikeya"], ["fløy rundt hele jorda", "Kartikeya"], ["er broren til Ganesha", "Kartikeya"], ["formet en gutt med hendene", "Parvati"], ["er moren til Ganesha", "Parvati"], ["ba gutten holde vakt", "Parvati"], ["fikk ikke komme inn døra", "Shiva"], ["er faren til Ganesha", "Shiva"], ["ga gutten nytt liv", "Shiva"]]); return { type: "valg", sp: `Hvem handler det om?\n\n«Denne ${x[0]}.»`, valg: ["Ganesha", "Kartikeya", "Parvati", "Shiva"], svar: x[1], losning: `**${x[1]}** ${x[0]}.`, hint: "Tenk på familien: mor Parvati, far Shiva og to brødre." }; };
const GALT = feilen(["Ganesha har elefanthode.", "Parvati er moren til Ganesha.", "Broren til Ganesha rir på en påfugl.", "Ganesha gikk rundt foreldrene sine.", "Hinduismen har mange guder og gudinner.", "Shiva angret det han hadde gjort.", "Mange hinduer ber til Ganesha før de begynner på noe nytt.", "Ganesha er glad i søte boller.", "Det finnes flere utgaver av fortellingen."], [
  ["Ganesha rir på en påfugl.", "Ganesha har en **mus**. Broren har en påfugl."], ["Ganesha vant fordi han var raskest.", "Han vant fordi han var **klok**."], ["Kartikeya ble igjen hjemme under løpet.", "Kartikeya fløy rundt **hele jorda**."], ["Shiva visste hele tiden at gutten var sønnen hans.", "Shiva **visste det ikke**. Det var derfor det gikk så galt."], ["Alle hinduer forteller historien helt likt.", "Fortellingen finnes i **mange utgaver**."], ["Parvati var søsteren til Ganesha.", "Parvati er **moren** hans."], ["Hinduer ber bare til Ganesha.", "Det finnes **mange** guder og gudinner. Mange tenker at alle er sider av det samme."], ["Ganesha er mest glad i fisk.", "Han er kjent for å like **modak**, søte boller."]
]);
const GB = tegning("hinduguder", [["ganesha", "Trykk på **Ganesha**.", "Ganesha kjenner du igjen på elefanthodet.", 1], ["lakshmi", "Trykk på **Lakshmi**, gudinnen for lykke og rikdom.", "Lakshmi vises ofte på en lotusblomst.", 1], ["krishna", "Trykk på **Krishna**, som spiller fløyte.", "Krishna vises ofte med blå hud, en fløyte og en påfuglfjær.", 1]], { hint: "Se etter elefanthodet, lotusen og fløyta." });
const PU = tegning("puja", [["lys", "Mange hinduer hilser på guden med lys. Trykk på **lyset**.", "Lyset beveges foran guden og viser respekt.", 2], ["klokke", "Trykk på **klokka** som ringer når bønnen begynner.", "Klokka sier fra at bønnen begynner.", 2], ["gaver", "Trykk på **gavene** til guden.", "Blomster, frukt og søtsaker er vanlige gaver.", 2], ["royk", "Trykk på det som **lukter godt**.", "Røkelse gir god lukt.", 2], ["tikka", "Trykk på fargen til **merket i pannen**.", "Mange får en tikka, et merke i pannen, som velsignelse.", 3]].filter(x => BILDER.puja.deler[x[0]]), { hint: "Dette er et lite alter, slik mange har hjemme." });
lag({ id: "kr3-ganesha", kap: "Fortellinger fra andre religioner", navn: "Ganesha, guden med elefanthode", ikon: "🐘", om: "Hvordan Ganesha fikk hodet sitt, løpet rundt verden og festen hans.",
  forklar: () => [
    { t: "Hinduer forteller om mange guder og gudinner. En av de mest kjente er **Ganesha**, som har elefanthode. Mange tenker at alle gudene er ulike sider av det **ene** guddommelige.", f: BI("ganesha", 220) },
    { t: "Hvorfor har han elefanthode? Mange forteller det slik: Gudinnen **Parvati** ønsket seg noen som kunne passe på. Hun formet en gutt med hendene og ga ham liv. «Stå vakt ved døra», sa hun.", f: kort([["👐🏽", "hun formet"], ["🧒🏽", "ga liv"], ["🚪", "holdt vakt"]]) },
    { t: "Mannen hennes, guden **Shiva**, kom hjem. Han og gutten kjente ikke hverandre. Gutten slapp ham ikke inn. Shiva ble så sint at gutten mistet hodet.", f: prat([["🧒🏽", "Du får ikke komme inn!"], ["⚡", "Dette er huset mitt!"]]) },
    { t: "Parvati ble helt fortvilet. Da **angret** Shiva. Han lot folk hente hodet til den første de møtte. Det var en **elefant**. Gutten fikk liv igjen, og han fikk navnet Ganesha.", f: bilder("😢 🐘 💛", 52, true) },
    { t: "Ganesha har en bror, **Kartikeya**. En dag sa foreldrene: «Den som først kommer rundt verden, får denne frukten.» Kartikeya fløy av sted på **påfuglen** sin. Ganesha hadde bare en liten **mus**.", f: rad([["🦚", "broren fløy"], ["🐭", "Ganesha tenkte"]]) },
    { t: "Ganesha gikk rolig **rundt moren og faren** sin. «Dere er hele min verden», sa han. Foreldrene ble så rørt at Ganesha fikk frukten.", f: F.svg(240, 150, `<ellipse cx="120" cy="82" rx="98" ry="50" fill="none" stroke="${FARGE.oransje}" stroke-width="4" stroke-dasharray="4 9" stroke-linecap="round"/><text x="120" y="102" font-size="54" text-anchor="middle">👩🏽👨🏽</text><text x="22" y="98" font-size="34" text-anchor="middle">🐘</text><text x="120" y="42" font-size="24" text-anchor="middle">🥭</text>`, { maks: 290, alt: "Ganesha går i ring rundt foreldrene sine" }) },
    { t: "Mange hinduer ber til Ganesha når de skal **begynne** på noe nytt, som skole, reise eller et nytt hus. De tror at han fjerner hindringer. En **hindring** er noe som står i veien.", f: kort([["🎒", "ny skole"], ["🧳", "en reise"], ["🏠", "nytt hus"]]) },
    { t: "Festen hans heter **Ganesh Chaturthi** og kommer på sensommeren. Familier lager Ganesha av leire og gir ham **modak**, søte boller. Til slutt senkes figuren i vannet. Slik kan en puja, en bønnestund, se ut. **Trykk** på delene.", f: F.bilde("puja", { utforsk: { gud: ["gudebildet", "Her er guden man hilser på."], lys: ["lyset", "Lyset beveges foran guden."], royk: ["røkelsen", "Den lukter godt."], klokke: ["klokka", "Den ringer når bønnen begynner."], gaver: ["gavene", "Frukt, blomster og søtsaker."], tikka: ["tikkaen", "Fargen til merket i pannen."] } }) }
  ],
  tip: [[/løp|vant|verden/, "Den ene broren var rask. Hva var den andre?"], [/Shiva/, "Shiva kjente ikke gutten."], [/fest|leire/, "Festen kommer på sensommeren."], [/Hvorfor/, "Hva ville personen i fortellingen egentlig?"]],
  L: `
12|¤ganesha|Hvem er dette?|Ganesha|Krishna / Buddha / Shiva|**Ganesha** har elefanthode.
12|🐭|Hvilket dyr rir Ganesha på?|en mus|en hest / en løve / en kamel|Ganesha er stor, men rir på en liten **mus**.
12|🦚|Hvilket dyr rir broren til Ganesha på?|en påfugl|en mus / en elefant / en ku|Broren **Kartikeya** rir på en påfugl.
12|🚪|Hva fikk gutten som oppgave av Parvati?|å holde vakt ved døra|å lage mat / å hente vann / å passe sauer|Han skulle ikke slippe noen inn.
12|🥭|Hvor gikk Ganesha i løpet?|rundt foreldrene sine|rundt hele jorda på musa / over havet med båt / opp på et høyt fjell|«Dere er hele min **verden**», sa han.
12|🍡|Hva liker Ganesha å spise?|søte boller|sure sitroner / rå fisk / brødskiver|Bollene heter **modak** og har ofte kokos inni.
12|👩🏽|Hva heter moren til Ganesha?|Parvati|Khadija / Lakshmi / Mirjam|**Parvati** er moren, og **Shiva** er faren.
12|¤=hinduisme|Hvilken religion forteller om Ganesha?|hinduismen|islam / jødedommen / kristendommen|Dette tegnet heter **om** og hører til hinduismen.
12|🏺|Hva lages Ganesha-figuren av i festen, hos mange?|leire|is / glass / snø|Leiren løser seg opp når figuren senkes i **vannet**.
23|⚡|Hvorfor ble Shiva sint på gutten?|Han fikk ikke komme inn i sitt eget hus|Gutten hadde spist opp all maten hans / Gutten hadde sovnet da han holdt vakt / Gutten sang så høyt at ingen fikk sove|Shiva visste ikke hvem gutten var.
23|🏆|Hvorfor vant Ganesha løpet?|Han viste hvor viktige foreldrene var|Han løp raskere enn påfuglen fløy / Han lurte broren til å ta feil vei / Han fikk hjelp av alle musene i byen|Ganesha brukte **hodet** i stedet for beina.
23|🎒|Når ber mange hinduer til Ganesha?|før de begynner på noe nytt|bare når de er sinte / når de er ferdige med alt / bare om natten|De tror at Ganesha fjerner **hindringer**.
23|🪨|Hva er en hindring?|noe som står i veien|en slags kake / et fint klesplagg / en lang sang|En **hindring** kan være en stein på stien eller noe som er vanskelig å få til.
23|🏛️|Hva heter et hindutempel?|mandir|moské / synagoge / stupa|Et hindutempel kalles ofte **mandir**.
23|🌊|Hva skjer med leirfiguren når festen er slutt?|Den senkes i vannet|Den males svart / Den selges på marked / Den settes i en skuff|Slik tar folk **farvel** med Ganesha til neste år.
23|✍️|Ganesha brakk en støttann og brukte den til noe. Hva?|å skrive med|å grave med / å spise med / å kjempe med|Hinduer forteller at han skrev ned **Mahabharata**, en kjempelang fortelling.
23|🌍|Hvor finnes det hindutempler?|både i India og i Norge|bare i India og Nepal / bare i store slott / ingen steder i dag|Det finnes flere hindutempler i **Norge**, blant annet i Oslo.
23|¤krishna|Hvem er denne guden, som spiller fløyte?|Krishna|Ganesha / Shiva / Kartikeya|**Krishna** vises ofte med fløyte og påfuglfjær.
34|😔|Hva gjorde Shiva da han skjønte at han hadde gjort noe galt?|Han angret og prøvde å gjøre det godt igjen|Han skyldte på Parvati og reiste sin vei / Han lot som om ingenting hadde skjedd / Han sa at gutten fortjente det|Å si unnskyld er viktig. Å **gjøre godt igjen** er enda bedre.
34|🧠|Hva vil fortellingen om løpet lære oss?|Det er lurt å tenke før man løper|Den raskeste vinner alltid / Mus er raskere enn påfugler / Brødre må alltid krangle|Ganesha er kjent for å være **klok**.
34|👪|«Dere er hele min verden.» Hva mente Ganesha?|At foreldrene betyr alt for ham|At foreldrene er like runde som jorda / At jorda er ganske liten / At han ikke liker å reise|Han viste **kjærlighet** og respekt.
34|📚|Noen forteller at Parvati brukte gurkemeie. Andre forteller det annerledes. Hvorfor?|Gamle fortellinger finnes i flere utgaver|Noen forteller den feil med vilje / Bare én familie kan den riktige / Den ble skrevet ned for første gang i går|Fortellinger som går fra munn til munn, blir litt **ulike**.
34|🐘|Hvorfor har mange hinduer et bilde av Ganesha ved døra?|De vil ha en god start når de går ut og inn|De vil skremme bort elefanter / Det holder døra lukket / Det viser hvem som bor der|Ganesha var selv **dørvakt** i fortellingen.
34|🪔|Hva har puja i hinduismen og bønn i andre religioner til felles?|Man viser respekt for noe som er hellig|Man må alltid ha med seg søte boller / Man må være konge for å få lov / Man bruker alltid klokker og røkelse|Måten er **ulik**, men mange viser respekt og ber om hjelp.
45|🏃|Klassen skal finne den raskeste veien gjennom en labyrint. Alle løper. Amina ser på kartet først. Hvem ligner Amina på?|Ganesha|Kartikeya / Shiva / Goliat|Amina **tenker** før hun løper, slik Ganesha gjorde.
45|🤔|Var det rettferdig at Ganesha vant? Hva er en grunn til å svare **nei**?|Kartikeya reiste faktisk rundt hele jorda|Ganesha kom først fram til havet / Kartikeya hadde ikke lyst på frukt / Ganesha hadde den raskeste musa|Her finnes det gode grunner for **begge** svar. Dette var en grunn til å svare nei.
45|🤔|Var det rettferdig at Ganesha vant? Hva er en grunn til å svare **ja**?|Han fant en klok måte å løse oppgaven på|Han var den eldste og største av de to / Han fikk hjelp av påfuglen til broren / Han var snill mot alle dyrene i skogen|Her finnes det gode grunner for **begge** svar. Dette var en grunn til å svare ja.
45|😠|Shiva handlet mens han var rasende. Hva kan vi lære av det?|Vent litt og finn ut hva som har skjedd|Bli sint så fort du kan, så vinner du / Snakk aldri med noen du ikke kjenner / Hold deg alltid unna dører og porter|Når vi er sinte, kan vi gjøre noe vi **angrer** på.
45|🌍|Hvem er «hele verden» for deg? Hva er et svar som ligner på det Ganesha sa?|de jeg er mest glad i|den største ballen / kartet på veggen / det lengste tallet|Ganesha tenkte på **mennesker**, ikke på steder.
45|🙏|Noen sier at hinduer tror på mange guder. Andre sier at de tror på én. Hvordan kan begge ha rett?|Mange tenker at gudene er sider av det samme|Ingen har noen gang spurt hva de tror på / Noen har telt gudene feil hele tiden / Det er to forskjellige religioner i to land|Du kan være både barn, venn og elev. Likevel er du **én** person. Slik forklarer noen det.
45|🎭|Hva ville skjedd hvis Shiva hadde spurt «Hvem er du?» i stedet for å bli sint?|De kunne ha snakket sammen, og ingen ble skadet|Han ville ha blitt en elefant / Parvati ville ha reist / Ingenting, for gutten kunne ikke snakke|Et **spørsmål** kan stoppe en krangel.`,
  X: [
    ["12", FV("Hvem er med i familien til Ganesha?", ["Parvati", "Shiva", "Kartikeya"], ["Goliat", "Khadija"], "**Parvati** er mor, **Shiva** er far, og **Kartikeya** er bror.", "Goliat hører til fortellingen om David.")],
    ["23", FY("Ganesha har hodet til en [elefant|løve|hest]. Han rir på en [mus|påfugl|ku] og liker [søte|sure|salte] boller.", "**Elefanthode**, **mus** og **søte** boller kjennetegner Ganesha.")],
    ["34", FY("Shiva ble [sint|glad|trøtt] fordi han ikke kjente gutten. Etterpå [angret|skrøt|sovnet] han og ga gutten nytt [liv|navn på døra|slott].", "Shiva var **sint**, men **angret** og ga gutten nytt **liv**.")],
    ["23", BY("Hva sa Ganesha til foreldrene? Bygg setningen.", ["Dere", "er", "hele", "min", "verden"], "«**Dere er hele min verden**», sa Ganesha.")],
    ["345", FV("Hva passer med festen Ganesh Chaturthi?", ["figurer av leire", "søte boller", "figuren senkes i vann"], ["juletre", "flatt brød som heter matse"], "Festen kommer i **august eller september**. Juletre hører til jul, og matse til pesach.", "Matse hører til den jødiske påsken.")]
  ],
  S: [["345", "Festen for Ganesha", "Priya gleder seg til Ganesh Chaturthi. Hun og storebroren former en liten Ganesha av leire. Snabelen er vanskeligst.\n\nFiguren får stå på et bord med blomster rundt. Hver dag tenner familien lys og synger. Bestemor lager modak, små boller med kokos og sukker inni. Først får Ganesha. Så får alle andre smake.\n\nPå den siste dagen bærer de figuren ned til vannet. «Farvel, Ganesha! Kom tilbake neste år!» roper de. Leiren løser seg opp. Priya er litt trist, men bestemor sier: «Alt begynner, og alt tar slutt. Så begynner det igjen.»", `
Hva var vanskeligst å lage?|snabelen|blomstene / bordet / ørene|Det står: «Snabelen er vanskeligst.»
Hva har bestemor inni bollene?|kokos og sukker|ost og skinke / fisk og ris / epler og kanel|Bollene heter **modak**.
Hva skjer med figuren i vannet?|Leiren løser seg opp|Den flyter hjem / Den blir hard som stein / Den får farger|Slik blir leiren til jord igjen.
Hva vil bestemor trøste Priya med?|at festen kommer igjen neste år|at de kan kjøpe en ny figur i butikken / at leire er billig og lett å få tak i / at Ganesha ikke er så viktig likevel|«Så begynner det igjen», sier bestemor.`, "🐘 🌺 🌊"]],
  p: [.55, .55, .5, .5, .45],
  gen: { 1: [GB.trykk, ORD.ab, ORD.par, HINDER.hva, LOP.forst], 2: [LOP.rekke, G.rekke, PU.trykk, ORD.ab, HINDER.hva, GALT], 3: [G.rekke, LOP.rekke, PU.trykk, G.etter, HINDER.sorter, ORD.ba, GALT], 4: [G.rekke, G.foer, LOP.etter, HINDER.sorter, ORD.ba, GALT], 5: [G.rekke, LOP.rekke, LOP.foer, HINDER.ikke, GALT, ORD.par] }
});
}
}
