/* Biologi 1, del 3: regulering, sykdom og forsvar, økologi og forvaltning. */
{
/* ---------- Hjelpere (de samme står i alle biologi-12-filene) ----------
   Innholdet er lister, én ting per linje, med felt skilt av # og flere ting i ett felt skilt av |. Første felt er gradene linjen brukes på («3» eller «34»).
   Q  grad # spørsmål # svar (flere: velg alle) # feil|feil|feil # forklaring # hint # figur     et feil svar kan ha egen kommentar: «feil ~ kommentar»
      figur: et navn i FIG, «hjerte» = tegningen, «hjerte ? aorta» = spørsmålstegn på delen, «hjerte ! aorta» = delen lyser
   P  grad # sann påstand # usann påstand (den sanne retter den usanne)
   B  grad # begrep # forklaring # andre godtatte skrivemåter (feltet må finnes for at eleven skal skrive ordet selv; «=» når det bare er én)
   D  grad # tegning # del # beskrivelse uten navnet («kammeret som …»): trykk på delen, spørsmålstegn, delen som lyser, og tall på tegningen
   R  grad # spørsmål # ledd|i|riktig rekkefølge # forklaring
   A  grad # spørsmål # venstre = høyre|venstre = høyre … # forklaring
   Y  grad # tekst med [riktig|feil|feil] # forklaring
   M  grad # spørsmål # setning|*riktig setning|… # forklaring
   S  { g: grader, sp, k: kurver, t: «kurvnummer # ting # hvorfor», hint }
   K  [figur eller funksjon, innledning, spørsmålene som i Q] …     data, forsøk og grafer: figuren og innledningen vises over hvert spørsmål
   X  [[grader, vekt, (r, n) => oppgave], …]
   Tallene i forsøkene er laget for oppgavene når det ikke står noe annet. */
const rader = s => (s || "").trim().split("\n").filter(Boolean).map(l => l.split("#").map(x => x.trim())), del = s => (s || "").split("|").map(x => x.trim()).filter(Boolean);
const stor = s => s[0].toUpperCase() + s.slice(1), pkt = s => /[.!?»]$/.test(s) ? s : s + ".", nar1 = (g, n) => [...g].some(q => Math.abs(q - n) < 2);
const HINT = { flervalg: "Vurder hver påstand for seg. Ord som «alle», «bare» og «aldri» er ofte et faresignal.", rekke: "Finn det leddet som må komme først. Hva bygger på noe annet?", par: "Ta det du er sikrest på først, så blir det færre igjen.", sorter: "Hva kjennetegner hver kurv? Prøv hver ting mot det.", fyll: "Les hele setningen med hvert av ordene.", merk: "Les alt før du trykker.", tekst: "Ordet er et av fagbegrepene fra forklaringen.", trykk: "Hvor i tegningen hører delen hjemme, og hva er den koblet til?" };
const FIG = {}, dn = (b, k) => BILDER[b].deler[k][0].replace(/-?\n/g, m => m[0] === "-" ? "" : " "), dom = (b, k) => `**${stor(dn(b, k))}**: ${pkt(BILDER[b].deler[k][3])}`;
const vis = s => { if (!s) return undefined; if (typeof s === "function") return s(); if (FIG[s]) return FIG[s](); const [b, k] = s.split(/\s*[?!]\s*/); return F.bilde(b, !k ? {} : s.includes("?") ? { spor: k } : { lys: [k], alt: "Tegning der én del er framhevet" }); };
const bio = o => {
  const Q = rader(o.Q), P = rader(o.P), B = rader(o.B), D = rader(o.D), R = rader(o.R), AA = rader(o.A), Y = rader(o.Y), M = rader(o.M), RA = rader(o.rask);
  const S = (o.S || []).map(s => ({ ...s, t: rader(s.t).map(([k, t, h]) => [t, +k, h]) })), K = (o.K || []).flatMap(([f, inn, q]) => rader(q).map(x => [x[0], (inn ? inn + "\n\n" : "") + x[1], ...x.slice(2, 5), x[5] || "", f]));
  const paa = (l, n) => l.filter(x => x[0].includes(n)), nar = (l, n) => l.filter(x => nar1(x[0], n));
  const spm = (r, x, tips) => { const [, sp, svar, feil, los, hint, fig] = x, hvis = {}, f = del(feil).map(y => { const [a, b] = y.split("~").map(z => z.trim()); if (b) hvis[a] = b; return a; }), rett = del(svar), fl = rett.length > 1; return { type: fl ? "flervalg" : "valg", sp, ...(fl ? { riktige: rett, feil: f } : { svar, feil: r.trekk(f, 3) }), hvis, hint: hint || (fl ? undefined : tips), losning: los, fig: vis(fig) }; };
  const L = {
    q: (r, n) => spm(r, r.av(paa(Q, n)), o.tips),
    k: (r, n) => spm(r, r.av(paa(K, n)), "Les av figuren eller tabellen først. Hva er endret, og hva er målt?"),
    p: (r, n) => { const l = r.trekk(nar(P, n), n < 3 ? 4 : 5), k = r.sjanse(.4) ? 1 : r.hel(2, l.length - 2), f = l.slice(k); if (k === 1) return { type: "valg", sp: "Hvilken påstand stemmer?", svar: l[0][1], feil: f.slice(0, 3).map(x => x[2]), hint: "Se etter det som er for sterkt sagt, og sjekk årsak og virkning.", losning: f.slice(0, 3).map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; return { type: "flervalg", sp: "Velg alle påstandene som stemmer.", riktige: l.slice(0, k).map(x => x[1]), feil: f.map(x => x[2]), losning: f.map(x => ({ t: `«${x[2]}» stemmer ikke. ${x[1]}` })) }; },
    b: (r, n) => {
      const x = r.av(nar(B, Math.min(n, 4))), andre = r.trekk(B.filter(y => y !== x), 3), los = `**${stor(x[1])}**: ${pkt(x[2])}`, k = r.tall(), hint = "Hva handler forklaringen om: en del, en prosess, et stoff eller en egenskap? Stryk det som ikke kan passe.";
      if (n > 2 && k < .4 && x[3]) return { type: "tekst", sp: `Skriv fagbegrepet som passer til forklaringen:\n\n«${stor(pkt(x[2]))}»`, svar: [x[1], ...(x[3] === "=" ? [] : del(x[3]))], losning: los };
      if (n > 1 && k > .65) { const l = [x, ...andre]; return { type: "par", sp: "Koble begrepet til riktig forklaring.", par: l.map(y => [y[1], y[2]]), losning: l.map(y => ({ t: `**${stor(y[1])}**: ${pkt(y[2])}` })) }; }
      return k < .35 || n === 1 && k < .7 ? { type: "valg", sp: `Hvilket begrep passer til forklaringen?\n\n«${stor(pkt(x[2]))}»`, svar: x[1], feil: andre.map(y => y[1]), hint, losning: los } : { type: "valg", sp: `Hva betyr **${x[1]}**?`, svar: x[2], feil: andre.map(y => y[2]), hint, hvis: Object.fromEntries(andre.map(y => [y[2], `Det er forklaringen på «${y[1]}».`])), losning: los };
    },
    d: (r, n) => {
      const x = r.av(nar(D, n)), [, b, d, om] = x, samme = D.filter((y, i, l) => y[1] === b && (y === x || y[2] !== d) && (y[2] === d || l.findIndex(z => z[1] === b && z[2] === y[2]) === i)), andre = r.trekk(samme.filter(y => y !== x), 3), los = dom(b, d), k = r.tall(), hint = "Se på formen og hvor delen ligger. Hva er den koblet til?";
      if (k < (n < 3 ? .3 : .16)) return { type: "valg", sp: "Hva heter delen med spørsmålstegn?", fig: F.bilde(b, { spor: d }), svar: dn(b, d), feil: andre.map(y => dn(b, y[2])), hint, losning: los };
      if (k < (n < 2 ? .7 : n < 3 ? .5 : .24)) return { type: "trykk", sp: `Trykk på delen som heter **${dn(b, d)}**.`, bilde: b, svar: d, blant: samme.map(y => y[2]), losning: { t: los } };
      if (k > .82) { const l = r.bland([x, ...andre]); return { type: "par", sp: "Koble tallene på tegningen til riktig del.", fig: F.bilde(b, { tall: l.map(y => y[2]) }), par: l.map((y, i) => [String(i + 1), dn(b, y[2])]), losning: l.map((y, i) => ({ t: `${i + 1}: ${dom(b, y[2])}` })) }; }
      if (k > .55) return { type: "valg", sp: "Hvilken beskrivelse passer til den delen som er framhevet?", fig: F.bilde(b, { lys: [d], alt: "Tegning der én del er framhevet" }), svar: stor(om), feil: andre.map(y => stor(y[3])), hint, hvis: Object.fromEntries(andre.map(y => [stor(y[3]), `Det er ${dn(b, y[2])}.`])), losning: los };
      return { type: "trykk", sp: `Trykk på ${om}.`, bilde: b, svar: d, blant: samme.map(y => y[2]), losning: { t: los } };
    },
    r: (r, n) => { const x = r.av(paa(R, n)); return { type: "rekke", sp: x[1], svar: del(x[2]), losning: x[3] }; },
    a: (r, n) => { const x = r.av(paa(AA, n)), l = r.trekk(del(x[2]).map(p => p.split("=").map(y => y.trim())), n < 3 ? 4 : 5); return { type: "par", sp: x[1], par: l, losning: x[3] || l.map(p => ({ t: `**${p[0]}**: ${p[1]}` })) }; },
    y: (r, n) => { const x = r.av(paa(Y, n)); return { type: "fyll", sp: "Velg ordene som gjør teksten faglig riktig.", tekst: x[1], losning: x[2] }; },
    m: (r, n) => { const x = r.av(paa(M, n)), l = del(x[2]); return { type: "merk", sp: x[1], biter: l.map(y => y.replace(/^\*/, "")), svar: l.map((y, i) => y[0] === "*" ? i : -1).filter(i => i >= 0), losning: x[3] }; },
    s: (r, n) => {
      const s = r.av(S.filter(x => x.g.includes(n))), ant = Math.min(8, Math.max(s.k.length + 2, n + 3)), ut = r.bland(s.k.map((_, i) => r.av(s.t.filter(t => t[1] === i)))); for (const t of r.bland(s.t)) if (ut.length < ant && !ut.includes(t)) ut.push(t);
      if (r.sjanse(.25) && s.k.length > 2) { const x = ut[0]; return { type: "valg", sp: `${s.sp1 || "Hvor hører dette hjemme?"}\n\n«${x[0]}»`, valg: s.k, svar: s.k[x[1]], hint: s.hint, losning: `${x[2] ? pkt(stor(x[2])) + " " : ""}Riktig: ${s.k[x[1]]}.` }; }
      return { type: "sorter", sp: s.sp, kurver: s.k, ting: r.bland(ut).map(t => [t[0], t[1]]), hint: s.hint, losning: ut.some(t => t[2]) ? ut.filter(t => t[2]).map(t => ({ t: `**${s.k[t[1]]}**: ${pkt(t[0])} ${pkt(stor(t[2]))}` })) : s.k.map((k, i) => `**${k}**: ${ut.filter(t => t[1] === i).map(t => t[0]).join("; ")}.`).join("\n") };
    }
  };
  const lager = n => [[5, "q", paa(Q, n)], [n < 3 ? 1.5 : 3, "k", paa(K, n)], [1.4, "p", nar(P, n).length > 3 ? P : []], [n < 3 ? 2 : 1.1, "b", B], [n < 3 ? 3.5 : n < 4 ? 2.2 : 1.2, "d", nar(D, n)], [1, "r", paa(R, n)], [1, "a", paa(AA, n)], [1, "y", paa(Y, n)], [1, "m", paa(M, n)], [1.4, "s", S.filter(s => s.g.includes(n))]].filter(x => x[2].length).map(x => [x[0], L[x[1]]]).concat((o.X || []).filter(x => x[0].includes(n)).map(x => [x[1], x[2]]));
  const f = {}; for (const k of ["id", "navn", "ikon", "om", "forklar"]) if (o[k] !== undefined) f[k] = o[k];
  ferdighet({ fag: "biologi", trinn: 12, kap: "Biologi 1", ...f, oppgave: (n, r) => { const l = lager(n), sum = l.reduce((a, x) => a + x[0], 0); let k = r.tall() * sum, i = 0; while (i < l.length - 1 && (k -= l[i][0]) > 0) i++; const d = l[i][1](r, n); return { ...d, hint: d.hint || HINT[d.type] || "Stryk først de svarene du er sikker på er feil." }; }, ...(RA.length ? { rask: r => { const x = r.av(RA); return { q: x[0], svar: x[1], feil: r.trekk(del(x[2]), 3) }; } } : {}) });
};
// Bokser ved siden av hverandre: spalter([["Navn", "rod", ["linje", …]], …])
const spalter = (l, { d = .1, pause = .3 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:stretch">${l.map(([t, f, p]) => `<div class="a-vis" style="--d:${rd(d + k++ * pause)}s;--v:.4s;flex:1 1 130px;max-width:240px;text-align:left;border:1.5px solid var(--kant);border-top:6px solid ${FARGE[f]};border-radius:10px;background:var(--felt);padding:8px 11px;font-size:15px;line-height:1.4"><b style="display:block;font-size:16px;margin-bottom:3px">${escT(t)}</b>${p.map(x => `<span style="display:block;margin-top:4px">${T(x)}</span>`).join("")}</div>`).join("")}</div>`; };
// Avrunding på samme måte som eleven gjør det, og oppgaver med tall som trekkes
const avr = (x, d = 0) => Math.round(x * 10 ** d + 1e-9) / 10 ** d, snitt = l => l.reduce((a, b) => a + b, 0) / l.length, median = l => { const s = [...l].sort((a, b) => a - b), m = s.length / 2; return s.length % 2 ? s[Math.floor(m)] : (s[m - 1] + s[m]) / 2; };
const regne = (sp, svar, losning, mer = {}) => ({ type: "tall", sp, svar, losning, hint: "Skriv opp formelen, sett inn tallene, og sjekk enheten.", ...mer });
// Linjediagram med navn og desimaltall på begge aksene (F.utvikling er laget for årstall): kurver([["navn", [[x, y], …], "farge"], …], { x: "tid (timer)", y: "puls", xt: [tall på x-aksen], fraNull })
const kurver = (S, { x = "", y = "", xt, xf, fraNull = true, b = 390, h = 244, d = .2 } = {}) => {
  const alle = S.flatMap(s => s[1]), trinn = q => { const p = 10 ** Math.floor(Math.log10(q)); return [1, 2, 2.5, 5, 10].map(k => k * p).find(k => k >= q - 1e-9); };
  const x0 = Math.min(...alle.map(p => p[0])), x1 = Math.max(...alle.map(p => p[0])), hoy = Math.max(...alle.map(p => p[1])), lav = Math.min(...(fraNull ? [0] : []), ...alle.map(p => p[1]));
  const sy = trinn((hoy - lav) / 4), y0 = Math.floor(lav / sy + 1e-9) * sy, y1 = Math.ceil(hoy / sy - 1e-9) * sy, sx = trinn((x1 - x0) / 6), nt = v => tall(avr(v, 3));
  const xl = xt || Array.from({ length: Math.floor(x1 / sx + 1e-9) - Math.ceil(x0 / sx - 1e-9) + 1 }, (_, i) => (Math.ceil(x0 / sx - 1e-9) + i) * sx);
  const ml = 14 + Math.max(...[y0, y1, y0 + sy].map(v => nt(v).length)) * 8, X = v => ml + (v - x0) / (x1 - x0) * (b - ml - 26), Y = v => h - 44 - (v - y0) / (y1 - y0) * (h - 72);
  let g = F.tx(4, 14, y, { s: 12, a: "start", v: 600 }) + F.tx(b - 12, h - 8, x, { s: 12, a: "end", v: 600 });
  for (let v = y0; v <= y1 + 1e-9; v += sy) g += `<line x1="${ml}" x2="${b - 12}" y1="${rd(Y(v))}" y2="${rd(Y(v))}" stroke="var(--ink)" opacity=".25" stroke-width="1"/>` + F.tx(ml - 6, Y(v) + 4, nt(v), { s: 12, a: "end", v: 600 });
  for (const v of xl) g += `<line x1="${rd(X(v))}" x2="${rd(X(v))}" y1="${h - 44}" y2="${h - 39}" stroke="var(--ink)" opacity=".5" stroke-width="1.2"/>` + F.tx(X(v), h - 26, xf ? xf(v) : nt(v), { s: 12, v: 600 });
  // Navnet står ved enden av linjen: over når den stiger, under når den faller. To navn skal ikke ligge oppå hverandre
  const NY = S.map(([n, s, , fast]) => { if (fast) return -99; const p = s[s.length - 1], q = s[s.length - 2], e = Y(p[1]); return (e - Y(q[1])) / (X(p[0]) - X(q[0])) * n.length * 7.5 > 6 && e + 20 < h - 48 ? e + 20 : e - 10; });
  [...NY.keys()].sort((p, q) => NY[p] - NY[q]).forEach((k, j, r) => { if (j && NY[r[j - 1]] > 0 && NY[k] - NY[r[j - 1]] < 15) NY[k] = NY[r[j - 1]] + 15; });
  // Fjerde ledd i en serie, [x, y, "start"|"middle"|"end"], er en fast plass til navnet (i grafens egne tall)
  return F.svg(b, h, g + S.map(([n, s, f, fast], i) => A.tegn(`<path d="M${s.map(p => rd(X(p[0])) + " " + rd(Y(p[1]))).join("L")}" fill="none" stroke="${fv(f)}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>`, d + i * .4, 1.2) + A.vis(s.map(p => `<circle cx="${rd(X(p[0]))}" cy="${rd(Y(p[1]))}" r="4.5" fill="${fv(f)}" stroke="var(--kort)" stroke-width="1.5"/>`).join("") + `<g style="paint-order:stroke;stroke:var(--kort);stroke-width:4px;stroke-linejoin:round">${fast ? F.tx(X(fast[0]), Y(fast[1]), n, { s: 13, f, a: fast[2] || "middle" }) : F.tx(b - 14, NY[i], n, { s: 13, f, a: "end" })}</g>`, d + 1 + i * .4)).join(""), { alt: `Graf som viser ${y}${x ? ` mot ${x}` : ""}` });
};

/* ============================== HORMONER ============================== */
// Hormon: navn, kjertel, virkning
const HORM = [["insulin", "bukspyttkjertelen", "får celler til å ta opp glukose fra blodet"], ["glukagon", "bukspyttkjertelen", "får leveren til å slippe ut glukose mellom måltidene"], ["adrenalin", "binyrene", "gjør kroppen klar til rask innsats"], ["kortisol", "binyrene", "hjelper kroppen under langvarig belastning"], ["tyroksin", "skjoldbruskkjertelen", "holder stoffskiftet i cellene oppe over tid"], ["melatonin", "konglekjertelen", "gjør kroppen klar til søvn"], ["veksthormon", "hypofysen", "får barn og unge til å vokse i høyden"], ["ADH", "hypofysen", "får nyrene til å holde på vann"], ["testosteron", "testiklene", "styrer utviklingen av sædceller"], ["østrogen", "eggstokkene", "bygger opp slimhinnen i livmoren"], ["EPO", "nyrene", "får beinmargen til å lage røde blodceller"], ["TSH", "hypofysen", "får skjoldbruskkjertelen til å arbeide"]];
const STEROID = ["kortisol", "testosteron", "østrogen"];
bio({
  id: "bi1-hormoner", navn: "Hormoner", ikon: "🧪", om: "Kjertler, målceller og hvorfor samme hormon kan virke ulikt.", tips: "Finn kjertelen, hormonet, målcellen og svaret.",
  forklar: () => [
    { t: "Rett før en viktig prøve hamrer hjertet, og hendene blir svette. Når prøven er over, varer uroen fortsatt noen minutter. Hvorfor stopper det ikke med en gang? Fordi kroppen bruker **hormoner**, og de blir i blodet en stund.", f: F.bilde("hormoner", { navn: ["hypofyse", "skjold", "binyre", "bukspytt"] }) },
    { t: "Et **hormon** er et signalstoff som lages i en **kjertel**, går ut i **blodet** og virker på **målceller** andre steder. Trykk på kjertlene og se hva de lager.", f: F.bilde("hormoner", { utforsk: true }) },
    { t: "Blodet frakter hormonet overalt. Hvorfor svarer bare noen celler? Fordi bare målcellene har riktig **reseptor**. Hormonet er som en radiosending: Alle får den, men bare de som har stilt inn på kanalen, hører den.", f: F.flyt(["Kjertelen slipper ut hormon", "Hormonet går med blodet overalt", "Bare celler med riktig reseptor svarer", "Hormonet brytes ned"], { farger: ["lilla", "rod", "gronn", "graa"] }) },
    { t: "Det finnes to hovedtyper. **Peptidhormoner** (insulin, ADH) er vannløselige og stopper ved membranen. De fester seg til en reseptor **utenpå**, og signalet går videre inni cellen. **Steroidhormoner** (kortisol, østrogen, testosteron) er fettløselige, går **gjennom** membranen og slår gener av og på.", f: F.tabell([["", "Peptidhormon", "Steroidhormon"], ["løses i", "vann", "fett"], ["reseptor", "på membranen", "inni cellen"], ["virkning", "ofte rask", "langsom, varer lenge"], ["eksempel", "insulin", "kortisol"]]) },
    { t: "**Hypofysen** er på størrelse med en ert og styrer mange andre kjertler. Selv blir den styrt av **hypothalamus** i hjernen. For stoffskiftet er kjeden: TRH → TSH → **tyroksin**. Tyroksin bremser de to første. Slik holder nivået seg jevnt.", f: F.flyt(["Hypothalamus: TRH", "Hypofysen: TSH", "Skjoldbruskkjertelen: tyroksin", "Mye tyroksin bremser hypothalamus og hypofysen"], { farger: ["bla", "lilla", "oransje", "rod"], ring: true }) },
    { t: "Skjoldbruskkjertelen trenger **jod** for å lage tyroksin. Får man for lite, øker TSH, og kjertelen vokser til **struma**. Jod finnes i hvit fisk, melk og jodert salt. I innlandet i Norge var struma vanlig før kyrne fikk jod i fôret.", f: F.flyt(["Lite jod", "Lite tyroksin", "Ingen brems på hypofysen, TSH øker", "Kjertelen vokser: struma"], { farger: ["graa", "oransje", "lilla", "rod"] }) },
    { t: "Nerver og hormoner arbeider sammen. Nerver er **raske, korte og presise**, hormoner er **langsommere, bredere og varer lenger**. **Vanlig feil:** å tro at hormoner bare handler om puberteten. **Husk:** kjertel, blod, reseptor, svar.", f: spalter([["Nerver", "gul", ["millisekunder", "ett bestemt sted", "stopper raskt"]], ["Hormoner", "lilla", ["sekunder til dager", "alle celler med reseptor", "varer lenger"]]]) }
  ],
  Q: `1 # Hvordan fraktes hormoner i kroppen? # Med blodet # Langs nervene|Med lufta i lungene|Gjennom huden # Derfor når de alle organene, men bare målcellene svarer.
1 # Hva må en celle ha for å svare på et hormon? # Riktig reseptor # Kontakt med en nerve|Egen kjertel|Mange mitokondrier # Hormonet passer i reseptoren omtrent som en nøkkel i en lås.
1 # Hvilken kjertel lager insulin? # Bukspyttkjertelen # Binyrene|Skjoldbruskkjertelen|Hypofysen # Det samme organet lager også fordøyelsesenzymer. #  # hormoner
1 # Hvilket hormon gjør kroppen klar til rask innsats? # Adrenalin # Insulin|Melatonin|ADH # Det kommer fra binyrene.
1 # Hvor sitter hypofysen? # Under hjernen # På halsen|Oppå nyrene|Bak magesekken # Den styres av hypothalamus rett over. #  # hormoner ! hypofyse
2 # Hvor er reseptoren til et peptidhormon? # På utsiden av cellemembranen # Inni cellekjernen|I blodplasmaet|I ribosomet # Peptidhormoner er vannløselige og slipper ikke gjennom fettlaget.
2 # Hvorfor kan steroidhormoner gå rett gjennom cellemembranen? # De er fettløselige # De er svært store|De er enzymer|De har elektrisk ladning # Membranen er mest fett. Steroidene lages av kolesterol.
2 # Hvilket mineral trenger kroppen for å lage tyroksin? # Jod # Jern|Kalsium|Magnesium # Tyroksin inneholder fire jodatomer.
2 # Hva gjør glukagon? # Får leveren til å slippe ut glukose # Får muskler til å ta opp glukose|Lagrer fett i leveren|Øker melatonin # Glukagon virker motsatt av insulin.
2 # Når er det mest melatonin i blodet? # Når det er mørkt # Midt på dagen|Rett etter frokost|Under trening # Lys om kvelden kan forsinke økningen.
3 # Hvorfor virker adrenalin lenger enn et nervesignal? # Det må brytes ned i blodet først # Det er større enn en nerve|Det blir værende i hjernen for alltid|Det går langsommere enn lyset # Nervesignalet stopper på millisekunder. Hormoner forsvinner gradvis.
3 # Hvorfor får noen med lavt stoffskifte høy TSH? # Lite tyroksin gir ingen brems på hypofysen # TSH lages i skjoldbruskkjertelen|Mye tyroksin øker TSH|Hypofysen har sluttet å virke # Hypofysen prøver å få kjertelen til å lage mer. Legen måler derfor TSH.
3 # Hvordan kan adrenalin gi motsatt virkning i to organer? # Cellene har ulike typer reseptorer # Det finnes bare i det ene organet|Adrenalin skifter form i blodet|Organene ligger på hver sin side av hjertet # Årer til muskler utvider seg, mens årer til tarmen trekker seg sammen.
3 # Hvorfor kommer virkningen av steroidhormoner ofte sent? # Nye proteiner må lages først # De går saktere i blodet|De må gjennom nyrene først|De brytes ned med en gang # Hormonet påvirker hvilke gener som er i bruk, og proteinsyntese tar tid.
3 # Hvorfor får ikke alle celler flere mitokondrier av samme hormonsignal? # Antall reseptorer og hva cellen kan gjøre, er ulikt # Hormonet når ikke alle organer|Bare nerveceller har reseptorer|Blodet velger hvilke celler som får # Svaret bestemmes av målcellen, ikke bare av hormonet.
4 # En pasient har svulst i hypofysen som lager for mye TSH. Hva venter du? # Høyt tyroksin og høyt stoffskifte # Lavt tyroksin og høyt stoffskifte|Høyt tyroksin og lavt stoffskifte|Ingen endring # Mer TSH gir mer tyroksin. Personen kan svette, skjelve og få rask puls.
4 # En idrettsutøver bruker testosteron fra utsiden. Hvorfor kan egen produksjon av sædceller synke? # Hypofysen bremses av det høye nivået # Testosteron dreper sædceller direkte|Blodet blir for tynt|Binyrene tar over # Negativ tilbakekobling senker LH og FSH. Doping kan også skade hjerte og psyke.
4 # Et hormon har virkning i leveren, men ikke i huden, selv om begge får like mye blod. Hva er mest sannsynlig? # Hudcellene mangler reseptoren # Hormonet er for stort for huden|Huden har ikke kapillærer|Leveren lager hormonet selv # Uten reseptor får cellen ikke beskjeden.
4 # Hvorfor får personer som mangler kortisol, lett for å bli svært syke av en vanlig infeksjon? # Kroppen klarer ikke å øke energien og styre betennelsen # De mangler hvite blodceller|De kan ikke få feber|De tåler ikke antistoffer # Kortisol frigjør glukose og demper betennelse under belastning.
5 # Et stoff ligner et hormon og setter seg fast i reseptoren uten å starte noe. Hva kaller vi virkningen? # Det blokkerer hormonet # Det forsterker hormonet|Det blir til hormonet|Det lager nye reseptorer # Noen kreftmedisiner virker slik mot østrogen i svulster.
5 # Forsøksrotter får fjernet en kjertel og blir tregere og kaldere. Hvordan kan du teste at det skyldes mangel på hormonet fra kjertelen? # Gi hormonet tilbake og se om de blir normale # Fjerne en kjertel til|Gi dem mer mat|Måle temperaturen i rommet # Hvis de blir friske av bare hormonet, støtter det forklaringen. En gruppe må få sprøyte uten hormon.
5 # En gruppe har høyt insulin og likevel høyt blodsukker. Hva er den beste forklaringen? # Målcellene svarer dårlig på insulin # Bukspyttkjertelen lager ikke insulin|De har spist for lite|Insulinet er blitt til glukagon # Det kalles insulinresistens og er vanlig før og ved diabetes type 2.
35 # Hvilke av disse er steroidhormoner? # Kortisol|Østrogen|Testosteron # Insulin|ADH # Insulin og ADH er peptider bygd av aminosyrer.`,
  P: `1 # Hormoner går med blodet til hele kroppen. # Hormoner går bare til organet de skal virke på.
1 # Både kvinner og menn har østrogen og testosteron. # Bare kvinner har østrogen, og bare menn har testosteron.
2 # Nervesignaler er raskere enn hormoner. # Hormoner er raskere enn nervesignaler.
2 # Et hormon kan ha ulik virkning i ulike organer. # Et hormon har alltid samme virkning i alle organer.
3 # Svært små mengder av et hormon kan ha stor virkning. # Hormoner virker bare i store mengder.
4 # Hypofysen blir selv styrt av hypothalamus og av tilbakekobling. # Hypofysen bestemmer alt uten å bli påvirket av andre.`,
  B: `1 # hormon # signalstoff som fraktes med blodet # hormoner
1 # kjertel # organ som lager og skiller ut stoffer # kjertler
1 # målcelle # celle med reseptor for et bestemt hormon # målceller
2 # hypofysen # liten kjertel under hjernen som styrer mange andre # hypofyse
2 # adrenalin # hormon fra binyrene som gjør kroppen klar til innsats # =
2 # tyroksin # hormon som øker stoffskiftet # T4
3 # hypothalamus # området i hjernen som styrer hypofysen # =
3 # steroidhormon # fettløselig hormon som går gjennom cellemembranen # steroidhormoner|steroid
3 # peptidhormon # vannløselig hormon bygd av aminosyrer # peptidhormoner
4 # struma # forstørret skjoldbruskkjertel, ofte på grunn av jodmangel # =`,
  D: `12 # hormoner # hypofyse # kjertelen som styrer mange andre
12 # hormoner # kongle # kjertelen som lager melatonin
12 # hormoner # skjold # kjertelen som trenger jod
12 # hormoner # binyre # kjertelen som lager adrenalin
12 # hormoner # bukspytt # kjertelen som lager insulin
12 # hormoner # eggstokk # kjertelen som lager østrogen
12 # hormoner # testikkel # kjertelen som lager mest testosteron
234 # hormoner # hypofyse # stedet der ADH slippes ut
234 # hormoner # binyre # kjertelen som lager kortisol`,
  R: `12 # Sett hendelsene i rekkefølge. # En kjertel slipper ut hormon|Hormonet går med blodet|Hormonet fester seg til en reseptor|Målcellen endrer det den gjør|Hormonet brytes ned # Slik virker alle hormoner.
23 # Sett leddene i styringen av stoffskiftet i rekkefølge. # Kulde merkes i hjernen|Hypothalamus slipper ut TRH|Hypofysen slipper ut TSH|Skjoldbruskkjertelen lager tyroksin|Cellene øker stoffskiftet|Tyroksinet bremser hypofysen # Det siste leddet er negativ tilbakekobling.
34 # Hvordan virker et steroidhormon? Sett i rekkefølge. # Hormonet går gjennom membranen|Hormonet binder seg til en reseptor i cellen|Reseptoren fester seg til DNA|Et gen avleses til mRNA|Et nytt protein lages # Derfor tar det ofte timer før virkningen merkes.`,
  A: `12 # Koble hormonet til kjertelen. # insulin = bukspyttkjertelen|adrenalin = binyrene|tyroksin = skjoldbruskkjertelen|melatonin = konglekjertelen|veksthormon = hypofysen
34 # Koble tilstanden til årsaken. # struma = for lite jod|diabetes type 1 = immunforsvaret ødelegger cellene som lager insulin|lavt stoffskifte = for lite tyroksin|svært mye klar urin = for lite ADH`,
  Y: `23 # Insulin er et [peptidhormon|steroidhormon|enzym] og fester seg til en reseptor [på membranen|i cellekjernen|i blodet]. Kortisol er et [steroidhormon|peptidhormon|signalstoff i synapsen] og går inn i cellen. # Løselighet avgjør hvor reseptoren må være.
45 # Fjernes skjoldbruskkjertelen, [synker|øker|er uendret] tyroksin og [øker|synker|er uendret] TSH. Når pasienten får tyroksin som tablett, vil TSH [synke|øke|bli uendret]. # Tyroksin bremser hypofysen.`,
  S: [{ g: "123", sp: "Sorter: passer dette på nerver eller hormoner?", k: ["Nervesignal", "Hormon"], t: `0 # virker etter noen millisekunder # elektrisk signal
0 # når én bestemt muskel # presis adresse
0 # stopper nesten med en gang # signalstoffet fjernes
1 # går med blodet # når hele kroppen
1 # kan virke i timer eller dager # brytes ned langsomt
1 # styrer vekst gjennom flere år # langvarig virkning
1 # lages i en kjertel # skilles ut i blodet` }, { g: "2345", sp: "Sorter hormonene.", k: ["Peptidhormon", "Steroidhormon"], t: `0 # insulin # bygd av aminosyrer
0 # glukagon # bygd av aminosyrer
0 # ADH # bygd av ni aminosyrer
0 # veksthormon # et protein
1 # testosteron # laget av kolesterol
1 # østrogen # laget av kolesterol
1 # progesteron # laget av kolesterol
1 # kortisol # laget av kolesterol`, hint: "Steroidene lages av kolesterol. Det gjelder kjønnshormonene og hormonet fra binyrebarken." }],
  K: [[() => F.tabell([["Pasient", "TSH", "Tyroksin"], ["normalt område", "0,4–4", "9–22"], ["A", "12", "5"], ["B", "0,05", "38"], ["C", "0,1", "4"]]), "Tabellen viser blodprøver fra tre pasienter (enheter er utelatt).", `23 # Hvem har for høyt stoffskifte? # B # A|C|Ingen # B har mye tyroksin, og TSH er bremset ned.
34 # Hos hvem sitter feilen trolig i selve skjoldbruskkjertelen, med for lite tyroksin? # A # B|C|Alle # Hypofysen sender mye TSH, men kjertelen klarer ikke å svare.
5 # Hos C er både TSH og tyroksin lave. Hvor sitter feilen trolig? # I hypofysen # I skjoldbruskkjertelen|I leveren|I reseptorene i musklene # Med lite tyroksin burde TSH vært høy. At den er lav, tyder på at signalet ovenfra mangler.`], [() => kurver([["melatonin", [[12, 3], [18, 5], [21, 30], [24, 80], [27, 100], [30, 50], [33, 5], [36, 3]], "lilla", [23.2, 84, "end"]], ["kortisol", [[12, 45], [18, 25], [21, 15], [24, 10], [27, 25], [30, 75], [32, 100], [36, 45]], "oransje", [32.8, 95, "start"]]], { y: "nivå i blodet (% av maks)", x: "klokka", xt: [12, 18, 24, 30, 36], xf: v => String(v % 24).padStart(2, "0") }), "Grafen viser to hormoner fra klokka 12 den ene dagen til klokka 12 den neste.", `23 # Når er melatonin høyest? # Rundt klokka 03 # Rundt klokka 12|Rundt klokka 18|Rundt klokka 08 # Toppen er midt mellom midnatt (00) og klokka 06.
34 # Hva skjer med kortisol før du våkner? # Det øker # Det er på det laveste hele morgenen|Det følger melatonin|Det forsvinner # Kortisol gjør glukose tilgjengelig og forbereder kroppen på dagen.
5 # En person jobber natt i sterkt lys. Hva venter du med den lilla kurven? # Den blir lavere eller forskyves # Den blir dobbelt så høy|Den blir lik den oransje|Den endrer seg ikke # Lys om natta bremser melatonin og kan forskyve døgnrytmen.`]],
  X: [["1234", 3.5, (r, n) => { const h = r.av(HORM), q = r.hel(0, 2); if (q === 0) return { type: "valg", sp: `Hvilken kjertel eller hvilket organ lager **${h[0]}**?`, svar: stor(h[1]), feil: r.trekk([...new Set(HORM.map(x => x[1]))].filter(x => x !== h[1]), 3).map(stor), hint: "Tenk på hva hormonet gjør, og hvor det trengs.", losning: `${stor(h[0])} lages i ${h[1]} og ${h[2]}.` + (h[0] === "ADH" ? " Det lages egentlig i hypothalamus og slippes ut fra hypofysen." : "") };
    if (q === 1) return { type: "valg", sp: `Hva gjør hormonet **${h[0]}**?`, svar: stor(h[2]), feil: r.trekk(HORM.filter(x => x !== h).map(x => x[2]), 3).map(stor), hint: `Hormonet kommer fra ${h[1]}.`, losning: `${stor(h[0])} ${h[2]}.` };
    return { type: "valg", sp: `Hvilket hormon ${h[2]}?`, svar: stor(h[0]), feil: r.trekk(HORM.filter(x => x !== h).map(x => x[0]), 3).map(stor), hint: `Det kommer fra ${h[1]}.`, losning: `${stor(h[0])} fra ${h[1]} ${h[2]}.` }; }],
    ["345", 2, r => { const c0 = r.av([80, 100, 120, 160, 200, 400]), h = r.av([2, 5, 10, 20, 30]), k = r.hel(2, 4); return regne(`Et hormon har halveringstid ${h} minutter i blodet. Nivået er ${c0} enheter når kjertelen stopper.\n\nHva er nivået etter ${h * k} minutter?`, avr(c0 / 2 ** k, 1), [{ t: `${h * k} minutter er ${k} halveringer.` }, { t: `$${c0} \\cdot \\left(\\frac{1}{2}\\right)^{${k}} = ${tall(avr(c0 / 2 ** k, 1))}$.` }], { enhet: "enheter", tol: .06, hint: "Hvor mange ganger halveres nivået?" }); }]],
  rask: `Lager insulin # bukspyttkjertelen # binyrene|hypofysen|leveren
Lager adrenalin # binyrene # nyrene|hypofysen|hjertet
Lager tyroksin # skjoldbruskkjertelen # konglekjertelen|binyrene|leveren
Lager melatonin # konglekjertelen # hypofysen|øyet|binyrene
Hormoner fraktes med # blodet # nervene|lymfen alene|lufta
Trengs til tyroksin # jod # jern|sink|fluor
Fettløselig hormon # kortisol # insulin|ADH|glukagon
Øker blodsukkeret # glukagon # insulin|ADH|melatonin
Senker blodsukkeret # insulin # glukagon|adrenalin|kortisol
Styrer hypofysen # hypothalamus # lillehjernen|binyrene|milten
Bestemmer om cellen svarer # reseptoren # kjernen|formen|alderen
Fra nyrene # EPO # TSH|LH|insulin`
});

/* ============================== HOMEOSTASE ============================== */
bio({
  id: "bi1-homeostase", navn: "Homeostase", ikon: "⚖️", om: "Hvordan kroppen holder temperatur, blodsukker og pH innenfor trygge grenser.", tips: "Finn sensoren, styringssenteret og effektoren. Svaret virker mot endringen.",
  forklar: () => [
    { t: "Ute er det −15 °C, inne i badstua 80 °C. Kroppen din holder likevel omtrent 37 °C begge steder. Kroppen arbeider hele tiden for å holde det indre miljøet stabilt. Det heter **homeostase**.", f: F.tabell([["Blir regulert", "Vanlig nivå"], ["temperatur", "ca. 37 °C"], ["blodsukker før mat", "4–6 mmol/L"], ["pH i blodet", "7,35–7,45"], ["O₂-metning", "95–100 %"]]) },
    { t: "Alle slike systemer har de samme delene. En **sensor** måler, et **styringssenter** sammenligner med ønsket verdi, og en **effektor** gjør noe. Når svaret virker **mot** endringen, heter det **negativ tilbakekobling**, slik en termostat skrur ned ovnen når det er varmt nok.", f: F.flyt(["Noe endrer seg", "Sensoren merker det", "Styringssenteret sammenligner", "Effektoren virker mot endringen", "Nivået går tilbake"], { farger: ["oransje", "gul", "lilla", "bla", "gronn"], ring: true }) },
    { t: "**Temperatur:** Trykk på delene. Blir du for varm, utvider årene i huden seg, og du svetter. Fordampingen tar varme. Er du kald, trekker årene seg sammen, og musklene skjelver og lager varme. **Hypothalamus** er styringssenteret.", f: F.bilde("regulering", { utforsk: true }) },
    { t: "**Blodsukker etter mat:** Glukosen stiger, og **betacellene** i bukspyttkjertelen slipper ut **insulin**. Muskel- og fettceller tar opp glukose, og leveren lagrer den som **glykogen**. **Mellom måltidene:** Glukosen synker, og **alfacellene** slipper ut **glukagon**. Leveren bryter ned glykogen og slipper ut glukose.", f: spalter([["Høyt blodsukker", "oransje", ["insulin øker", "cellene tar opp glukose", "leveren lagrer glykogen", "blodsukkeret synker"]], ["Lavt blodsukker", "bla", ["glukagon øker", "leveren bryter ned glykogen", "glukose til blodet", "blodsukkeret stiger"]]]) },
    { t: "Still på hvor mye karbohydrat måltidet har, og sammenlign en frisk person med en som har diabetes type 1. Hva skjer med toppen, og hvor er kurven etter to timer? Tallene er en modell, ikke medisinske råd.", f: F.sim("blodsukker") },
    { t: "Ved **diabetes type 1** har immunforsvaret ødelagt betacellene, og kroppen mangler insulin. Ved **type 2** svarer cellene dårligere på insulin, og kjertelen klarer til slutt ikke å lage nok. Arv betyr mye for begge. For type 2 virker også aktivitet, kosthold, søvn og alder inn.", f: F.tabell([["", "Type 1", "Type 2"], ["årsak", "betacellene ødelagt", "cellene svarer dårlig"], ["insulin", "nesten ikke noe", "ofte høyt først"], ["starter", "ofte ung", "ofte voksen"], ["behandling", "alltid insulin", "livsstil, medisiner, noen insulin"]]) },
    { t: "**Positiv** tilbakekobling forsterker endringen i stedet for å bremse den. Det brukes når noe skal gjøres ferdig: Under en fødsel gir riene mer **oksytocin**, som gir sterkere rier, til barnet er født. Blodet som levrer seg, virker også slik.", f: spalter([["Negativ", "bla", ["virker mot endringen", "gir stabilitet", "temperatur, blodsukker, vann"]], ["Positiv", "rod", ["forsterker endringen", "fører til en avslutning", "fødsel, blodlevring"]]]) },
    { t: "**Vanlig feil:** å tro at homeostase betyr at alt er helt likt. Nivåene svinger hele tiden litt rundt en verdi. Feber er også regulert: Hypothalamus stiller termostaten høyere. Derfor fryser du mens temperaturen stiger. **Husk:** sensor, styring, effektor, og svaret virker mot endringen.", f: kurver([["en frisk person", [[7, 4.9], [8, 7.1], [9, 5.6], [10, 5], [12, 4.8], [13, 7.3], [14, 5.8], [16, 4.9], [18, 5], [19, 7], [20, 5.7], [22, 5]], "oransje"]], { y: "blodsukker (mmol/L)", x: "klokka", xt: [7, 10, 13, 16, 19, 22], fraNull: false }) }
  ],
  Q: `1 # Hva betyr homeostase? # Kroppen holder det indre miljøet stabilt # Kroppen vokser i jevn fart|Cellene deler seg like fort|Kroppen har samme temperatur som omgivelsene # Temperatur, blodsukker, pH og vann blir regulert hele tiden.
1 # Hvilket hormon senker blodsukkeret? # Insulin # Glukagon|Adrenalin|Kortisol # Insulin får celler til å ta opp glukose.
1 # Hva gjør kroppen når du blir for varm? # Svetter og utvider årene i huden # Skjelver og trekker årene sammen|Øker stoffskiftet mest mulig|Reiser hårene # Varmen går ut gjennom huden, og fordampingen kjøler.
1 # Hvor er styringssenteret for kroppstemperaturen? # I hypothalamus # I huden|I hjertet|I lillehjernen # Der sammenlignes temperaturen i blodet med ønsket verdi.
1 # Hva lagres glukose som i leveren? # Glykogen # Glukagon ~ Glukagon er hormonet som bryter lageret ned.|Stivelse|Insulin # Glykogen ligner stivelse, men er mer greinet.
2 # Hva er negativ tilbakekobling? # Svaret virker mot endringen # Svaret forsterker endringen|Svaret er skadelig|Det kommer ikke noe svar # Ordet negativ betyr her motsatt retning, ikke at det er dårlig.
2 # Hva er forskjellen på glukagon og glykogen? # Glukagon er et hormon, glykogen er lagret glukose # Glukagon er lagret glukose, glykogen er et hormon|Begge er hormoner|Begge er sukkerlagre # Glukagon får leveren til å bryte ned glykogen.
2 # Hvorfor kjøler svette kroppen? # Vann tar opp varme når det fordamper # Svetten er kald når den kommer ut|Saltet tar opp varmen|Svetten stopper blodet # Tørker du av svetten med en gang, virker den dårligere.
2 # Hva er årsaken til diabetes type 1? # Immunforsvaret har ødelagt cellene som lager insulin # Personen har spist for mye sukker|Leveren lager for mye insulin|Nyrene tar opp for lite glukose # Type 1 er en autoimmun sykdom. Den skyldes ikke livsstil.
2 # Hva er riktig om pH i blodet? # Den holdes mellom omtrent 7,35 og 7,45 # Den svinger mellom 5 og 9|Den er alltid 7,0|Den er sur etter hvert måltid # Buffere, pusten og nyrene samarbeider om det.
3 # Hvorfor fryser du når du er i ferd med å få feber? # Termostaten i hjernen er stilt høyere enn temperaturen du har # Kroppen har mistet varme|Bakteriene spiser varmen|Svetten har avkjølt deg # Kroppen oppfører seg som om du er for kald. Når feberen går ned, svetter du.
3 # Hvorfor kan en person med diabetes type 1 få for lavt blodsukker etter en treningsøkt? # Musklene tar opp ekstra glukose mens insulinet fortsatt virker # Trening øker alltid glukagon for mye|Musklene lager insulin|Nyrene slipper ut glukosen # Kroppen kan ikke skru ned insulin som er satt med sprøyte. Personen må ta hensyn til det.
3 # Hva skjer med pusten hvis blodet blir for surt? # Den øker, så CO₂ blir pustet ut # Den stopper|Den blir svakere, så CO₂ blir igjen|Den endres ikke # CO₂ danner karbonsyre i blodet. Mindre CO₂ gir høyere pH.
3 # Hvorfor er blodlevring et eksempel på positiv tilbakekobling? # Blodplater som fester seg, lokker til seg flere # Blodet blir tynnere for hvert minutt|Levringen bremser seg selv fra start|Det skjer bare når noe er bra # Prosessen forsterkes til hullet er tett. Så stopper andre stoffer den.
3 # Hvorfor blir du rød i ansiktet når du er varm? # Årene i huden er utvidet # Blodet får mer hemoglobin|Huden er brent|Hjertet pumper bare til hodet # Mer blod nær overflaten gir fra seg mer varme.
3 # Hvilken del av systemet er bukspyttkjertelen når blodsukkeret stiger? # Både sensor og styringssenter # Bare effektor|Bare målcelle|Ingen del # Betacellene måler glukosen og slipper ut insulin. Lever, muskler og fettvev er effektorer.
4 # Hvorfor er det farligere å være våt enn tørr i kaldt vær? # Vann leder varme bedre, og fordamping kjøler # Vann stenger årene i huden|Kroppen slutter å skjelve|Vann senker blodsukkeret direkte # Bytt til tørre klær og søk ly. Ull varmer også når den er litt fuktig.
4 # Hvorfor får en person med ubehandlet diabetes både høyt blodsukker og stor tørste? # Glukose i urinen trekker med seg vann # Insulin gjør munnen tørr|Leveren lagrer alt vannet|Glukosen fordamper gjennom huden # Pumpene i nyrene rekker ikke å hente tilbake alt. Da tisser man mye.
4 # En mann har falt i kaldt vann. Skjelvingen stopper mens temperaturen fortsatt synker. Hva betyr det? # Reguleringen svikter, og det er livsfarlig # Han er i ferd med å bli varm|Musklene er ferdig oppvarmet|Han har fått feber # Under omtrent 32 °C klarer ikke kroppen lenger å lage nok varme. Ring 113.
4 # Hvorfor er det nyttig at to hormoner med motsatt virkning styrer blodsukkeret? # Nivået kan justeres raskt begge veier # Da trengs det ingen lever|De opphever hverandre, så ingenting skjer|Da brukes det mindre blod # Med både «gass» og «brems» blir reguleringen mer presis.
5 # En termostat slår på varmen ved 19 °C og av ved 21 °C. Hva ligner det på i kroppen? # Nivåer som svinger rundt en ønsket verdi # Positiv tilbakekobling|En refleks uten sensor|En nerve uten myelin # Homeostase er et område, ikke ett nøyaktig tall.
5 # Et legemiddel hindrer nyrene i å hente tilbake glukose til blodet. Hva skjer med blodsukkeret? # Det synker, fordi glukose går ut i urinen # Det stiger, fordi nyrene lager glukose|Det endres ikke, for nyrene har ikke noe med glukose å gjøre|Det blir null # Slike medisiner brukes ved diabetes type 2.
5 # Du tar blodprøver av to personer én time etter samme måltid. A har 7,2 og B 13,5 mmol/L. Hva bør undersøkes før du sier at B har diabetes? # Om prøven kan gjentas og fastende verdi måles # Om B har høyere puls|Om A har spist for lite|Ingenting, svaret er sikkert # Én måling er ikke nok. Legen bruker blant annet HbA1c, som viser snittet over 2–3 måneder.
35 # Hva er eksempler på negativ tilbakekobling? # Du svetter når du er varm|Insulin øker når blodsukkeret stiger|ADH øker når blodet er konsentrert # Riene blir sterkere under fødselen|Blodplater lokker til seg flere blodplater # De to siste forsterker endringen og er positiv tilbakekobling.`,
  P: `1 # Kroppen regulerer temperaturen hele tiden. # Kroppen regulerer temperaturen bare når du er syk.
2 # Diabetes type 1 skyldes ikke at man har spist for mye sukker. # Diabetes type 1 kommer av å spise for mye sukker.
2 # Blodsukkeret stiger litt etter et måltid hos alle. # Blodsukkeret er helt likt hele døgnet hos friske.
3 # Glukagon får leveren til å bryte ned glykogen. # Glukagon får leveren til å bygge opp glykogen.
3 # Feber er en regulert økning av temperaturen. # Feber betyr at kroppen har mistet styringen på temperaturen.
4 # Positiv tilbakekobling kan være nyttig. # Positiv tilbakekobling er alltid farlig.`,
  B: `1 # homeostase # evnen til å holde det indre miljøet stabilt # =
1 # insulin # hormonet som senker blodsukkeret # =
2 # glukagon # hormonet som øker blodsukkeret mellom måltidene # =
2 # glykogen # lagret glukose i lever og muskler # =
2 # negativ tilbakekobling # svaret virker mot endringen # =
2 # positiv tilbakekobling # svaret forsterker endringen # =
3 # effektor # organet eller cellen som utfører svaret # =
3 # sensor # delen som måler en endring # reseptor
3 # betaceller # celler i bukspyttkjertelen som lager insulin # betacelle
4 # insulinresistens # cellene svarer dårlig på insulin # =
4 # buffer # stoff som demper endringer i pH # =`,
  D: `12 # temperatur # svette # det som kjøler når det fordamper
12 # temperatur # vide # årene som gjør huden rød
12 # temperatur # trange # årene som holder varmen inne
2 # temperatur # muskel # det som gir gåsehud
23 # regulering # hjerne # styringssenteret
23 # regulering # svette # svaret når du er for varm
23 # regulering # skjelve # svaret når du er for kald
23 # regulering # normal # verdien kroppen prøver å holde`,
  R: `12 # Du har spist en stor tallerken pasta. Sett hendelsene i rekkefølge. # Glukose tas opp fra tarmen|Blodsukkeret stiger|Bukspyttkjertelen slipper ut insulin|Celler tar opp glukose|Blodsukkeret synker|Mindre insulin slippes ut # Dette er negativ tilbakekobling.
23 # Du har ikke spist på mange timer. Sett hendelsene i rekkefølge. # Blodsukkeret synker|Glukagon slippes ut|Leveren bryter ned glykogen|Glukose går ut i blodet|Blodsukkeret stiger igjen # Slik holder du blodsukkeret oppe gjennom natta.
34 # Du får influensa med feber. Sett hendelsene i rekkefølge. # Viruset oppdages av hvite blodceller|Signalstoffer når hypothalamus|Termostaten stilles høyere|Du fryser og skjelver|Temperaturen når det nye nivået|Termostaten stilles ned, og du svetter # Feber er styrt av hjernen og hjelper trolig immunforsvaret.`,
  A: `12 # Koble endringen til svaret. # for varm = svetter|for kald = skjelver|høyt blodsukker = mer insulin|lavt blodsukker = mer glukagon|konsentrert blod = mer ADH
34 # Koble delen til rollen når du blir kald. # sanseceller i huden = sensor|hypothalamus = styringssenter|skjelettmuskler = effektor|varmen fra skjelving = respons`,
  Y: `23 # Etter et måltid [stiger|synker|er uendret] blodsukkeret. Da øker [insulin|glukagon|adrenalin], og leveren lagrer glukose som [glykogen|protein|stivelse]. # Insulin virker mot endringen.
45 # Under hard trening får musklene glukose også uten mye insulin. Hos en frisk person [synker|øker|er uendret] insulinet og [øker|synker|er uendret] glukagon, slik at leveren kan [slippe ut|lagre|bryte ned all] glukose. # Slik holdes blodsukkeret stabilt mens musklene bruker mye.`,
  S: [{ g: "123", sp: "Sorter: hva gjør kroppen når den er for varm, og når den er for kald?", k: ["For varm", "For kald"], t: `0 # svetter # fordamping kjøler
0 # utvider årene i huden # mer varme ut
0 # du blir slapp og vil ligge i skyggen # mindre varme fra muskler
1 # skjelver # musklene lager varme
1 # trekker sammen årene i huden # mindre varme ut
1 # reiser hårene # gåsehud, mest nyttig hos dyr med pels
1 # får blå lepper # lite blod nær overflaten` }, { g: "345", sp: "Sorter: negativ eller positiv tilbakekobling?", k: ["Negativ", "Positiv"], t: `0 # tyroksin bremser TSH # virker mot endringen
0 # pusten øker når CO₂ stiger # CO₂ synker igjen
0 # glukagon øker når blodsukkeret faller # virker mot endringen
0 # EPO øker når det er lite oksygen i blodet # flere blodceller gir mer oksygen
1 # riene gir mer oksytocin, som gir sterkere rier # forsterker
1 # blodplater lokker til seg flere blodplater # forsterker
1 # natriumkanaler åpnes, og det åpner flere kanaler # gir den bratte toppen i nervesignalet
1 # høyt østrogen midt i syklusen gir LH-toppen # forsterker for en kort stund` }],
  K: [[() => kurver([["person A", [[0, 5], [30, 7.8], [60, 7.2], [90, 6], [120, 5.2], [180, 4.9]], "bla"], ["person B", [[0, 7.6], [30, 11.5], [60, 14.2], [90, 14], [120, 12.8], [180, 10.4]], "rod"]], { y: "blodsukker (mmol/L)", x: "minutter", xt: [0, 30, 60, 90, 120, 180], fraNull: false }), "To personer drikker samme mengde glukose ved tid 0. Grafen viser blodsukkeret (y) etter antall minutter (x).", `12 # Hvor høyt er blodsukkeret til A etter 120 minutter? # Omtrent 5 mmol/L # Omtrent 8 mmol/L|Omtrent 13 mmol/L|Omtrent 2 mmol/L # A er tilbake på nivået fra start.
23 # Hva tyder på at B kan ha diabetes? # Blodsukkeret er over 11 etter to timer # Blodsukkeret stiger etter glukosen|Kurven har en topp|B startet samtidig med A # Alle får en stigning. Grensen som brukes etter to timer i denne testen, er 11,1 mmol/L.
34 # Hvorfor faller kurven til B så langsomt? # Cellene får eller svarer på for lite insulin # B har drukket mer glukose|B har for mye insulin|Leveren tar opp for mye # Uten nok virkning av insulin blir glukosen i blodet.
5 # Kan du si fra grafen om B har type 1 eller type 2? # Nei, da må insulin eller antistoffer måles # Ja, det er type 1 fordi kurven er høy|Ja, det er type 2 fordi den faller|Ja, siden B startet over 7 # Begge typene gir høyt blodsukker. Årsaken må undersøkes på en annen måte.`], [() => F.tabell([["Utetemperatur", "Hudtemperatur på hånd", "Kjernetemperatur"], ["30 °C", "35 °C", "37,1 °C"], ["20 °C", "31 °C", "37,0 °C"], ["5 °C", "20 °C", "36,9 °C"]]), "Tabellen viser målinger på en person i ro.", `23 # Hva holdes nesten konstant? # Kjernetemperaturen # Hudtemperaturen|Utetemperaturen|Forskjellen mellom hud og luft # Den endrer seg bare 0,2 °C.
34 # Hvorfor blir hånden så kald ved 5 °C? # Årene i huden trekker seg sammen # Hånden lager kulde|Hjertet slår ikke lenger|Svetten fryser # Kroppen beskytter hjernen og organene ved å slippe mindre varmt blod ut til hendene.`]],
  X: [["23", 1.5, r => { const k = r.av([20, 30, 40, 80, 100, 120]), frisk = SIM.blodsukker.verdi({ k, v: "frisk" }), uten = SIM.blodsukker.verdi({ k, v: "uten" }); return { type: "valg", sp: `I modellen spiser to personer et måltid med ${k} g karbohydrat. Den ene får en topp på ${tall(frisk.topp)} mmol/L og er nede på ${tall(frisk.etterTo)} etter to timer. Den andre når ${tall(uten.topp)}.\n\nHva mangler den andre trolig?`, svar: "Insulin", feil: ["Glukagon", "Glykogen", "Amylase"], hint: "Hvilket hormon får cellene til å ta opp glukose?", losning: "Uten insulin blir glukosen i blodet, og toppen blir høyere og varer lenger." }; }],
    ["234", 1.6, r => { const m = r.av([[7, 8.2, 60], [6.3, 7, 40]]), ok = SIM.blodsukker.verdi({ k: m[2], v: "frisk" }).topp, lo = avr(ok - .25, 1), hi = avr(ok + .25, 1); return { type: "sim", sp: `Velg en frisk person. Still inn måltidet slik at toppen på blodsukkeret blir mellom ${tall(lo)} og ${tall(hi)} mmol/L.`, sim: "blodsukker", start: { k: m[2] === 60 ? 15 : 110, v: "frisk" }, maal: { topp: [lo, hi] }, riktige: { k: m[2], v: "frisk" }, vis: ["k"], hint: "Mer karbohydrat gir høyere topp.", losning: `Omtrent ${m[2]} g karbohydrat gir en topp på ${tall(ok)} mmol/L i modellen.` }; }],
    ["345", 2, r => { const v = r.av([4.5, 5, 5.5]), c = r.av([4.5, 5, 5.5, 6, 8, 10]); return regne(`En person har ${tall(v)} L blod med ${tall(c)} mmol glukose per liter. Glukose har molar masse 180 g/mol.\n\nHvor mange gram glukose er det i blodet? Rund av til én desimal.`, avr(v * c * .18, 1), [{ t: `Mengde: $${tall(v)} \\cdot ${tall(c)} = ${tall(avr(v * c, 2))}$ mmol.` }, { t: `Masse: $${tall(avr(v * c / 1000, 5))}\\text{ mol} \\cdot 180\\text{ g/mol} \\approx ${tall(avr(v * c * .18, 1))}\\text{ g}$. Til sammenligning er en strøken teskje sukker omtrent 4 g.` }], { enhet: "g", tol: .06, hint: "Finn antall mmol i alt blodet først." }); }],
    ["45", 1.5, r => { const s = r.av([.2, .3, .4, .5, .8, 1]), q = 2400; return regne(`Når 1 kg svette fordamper, tar den med seg omtrent 2400 kJ. En løper fordamper ${tall(s)} kg svette på en time.\n\nHvor mye varme forsvinner?`, avr(s * q), `$${tall(s)} \\cdot 2400 = ${tall(avr(s * q))}\\text{ kJ}$. Svette som bare drypper av, kjøler nesten ikke.`, { enhet: "kJ", hint: "Gang massen med varmen per kilo." }); }]],
  rask: `Senker blodsukkeret # insulin # glukagon|ADH|EPO
Øker blodsukkeret # glukagon # insulin|ADH|TSH
Lagret glukose # glykogen # glukagon|galle|kitin
Styrer temperaturen # hypothalamus # hjertet|huden|leveren
Svaret virker mot endringen # negativ tilbakekobling # positiv tilbakekobling|refleks|osmose
pH i blodet # 7,4 # 7,0|6,4|8,4
Lager insulin # betaceller # alfaceller|leverceller|nerveceller
For kald # skjelver # svetter|rødmer|gisper
For varm # svetter # skjelver|får gåsehud|blir blå
Autoimmun diabetes # type 1 # type 2|begge|ingen
Forsterker # positiv tilbakekobling # negativ tilbakekobling|homeostase|buffer
Kroppstemperatur # 37 °C # 35 °C|39 °C|41 °C`
});

/* ============================== LIVSSTIL ============================== */
bio({
  id: "bi1-livsstil", navn: "Livsstil og kroppens balanse", ikon: "🚲", om: "Hvordan trening, søvn, mat, stress og rusmidler påvirker homeostasen, og hvordan man vurderer helseråd.", tips: "Spør: Hvilket organsystem blir påvirket, og hva viser tallene egentlig?",
  forklar: () => [
    { t: "Kroppen tåler mye fordi den hele tiden retter opp endringer. Det du gjør til vanlig, avgjør hvor hardt den må arbeide for å holde balansen. Her handler det ikke om å være perfekt, men om å **forstå** hva som skjer. Helse påvirkes også av gener, økonomi, miljø og flaks.", f: spalter([["Kan påvirkes", "gronn", ["søvn", "aktivitet", "mat", "tobakk og rus"]], ["Styrer du ikke selv", "graa", ["gener", "alder", "oppvekst og økonomi", "tilfeldigheter"]]]) },
    { t: "**Aktivitet:** Når du trener utholdenhet, blir hjertet sterkere og slagvolumet større. Da kan hvilepulsen synke. Musklene får flere mitokondrier og kapillærer, og cellene blir **mer følsomme for insulin**. Små mengder teller også.", f: F.tabell([["", "Utrent", "Utholdenhetstrent"], ["hvilepuls", "70", "50"], ["slagvolum", "70 mL", "100 mL"], ["minuttvolum i ro", "4,9 L", "5,0 L"]]) },
    { t: "**Søvn** er ikke en pause. Hjernen sorterer minner, immunforsvaret arbeider, og hormoner som veksthormon slippes ut. Tenåringer trenger vanligvis 8–10 timer. Lite søvn gir mer kortisol, dårligere følsomhet for insulin og langsommere reaksjoner. Grafen viser hvordan reaksjonstiden kan utvikle seg gjennom en uke.", f: kurver([["8 timer søvn", [[1, 270], [3, 268], [5, 272], [7, 270]], "bla"], ["5 timer søvn", [[1, 272], [3, 300], [5, 325], [7, 350]], "rod"]], { y: "reaksjonstid (ms)", x: "dag", xt: [1, 3, 5, 7], fraNull: false }) },
    { t: "**Mat** gir byggesteiner og energi. Variert mat med grove kornvarer, grønnsaker, frukt, fisk og belgvekster gir jevnere blodsukker og fiber til tarmfloraen. Mye mettet fett kan øke LDL-kolesterol, og mye salt kan øke blodtrykket hos mange. Ingen enkelt matvare er «farlig» i seg selv.", f: F.flyt(["Fiber i maten", "Glukosen tas opp langsommere", "Lavere topp i blodsukkeret", "Mindre insulin trengs"], { farger: ["gronn", "bla", "oransje", "lilla"] }) },
    { t: "**Stress** er nyttig i korte perioder. Varer det i uker, holder kortisol og adrenalin seg høye. Det kan gi dårlig søvn, høyere blodtrykk og svakere immunforsvar. Pauser, venner, bevegelse og noen å snakke med hjelper kroppen tilbake.", f: spalter([["Kort stress", "gul", ["raskere puls", "bedre fokus", "går over"]], ["Langvarig stress", "rod", ["dårlig søvn", "høyere blodtrykk", "oftere syk"]]]) },
    { t: "**Tobakk og nikotin:** Nikotin øker puls og blodtrykk og gir avhengighet, enten det kommer fra røyk, snus eller damp. Røyk inneholder også karbonmonoksid og stoffer som skader DNA. Trykk på lungene og sammenlign.", f: F.bilde("roykelunger", { utforsk: true }) },
    { t: "**Rusmidler** endrer signalene i hjernen. Alkohol forsterker hemmende signaler og demper ADH. Andre stoffer gir store mengder dopamin i synapsen. Hjernen svarer med færre reseptorer: Det er **toleranse**, en slags homeostase, og en del av grunnen til at man kan bli avhengig. Hjernen utvikler seg til midt i 20-årene og er ekstra sårbar.", f: F.bilde("synapserus", { navn: ["vanlig", "medrus", "pumpe", "rus"] }) },
    { t: "Hvordan vet vi hva som er sunt? **Korrelasjon er ikke årsak.** At folk som drikker te, lever lenger, kan skyldes at de også gjør andre ting. Beste bevis er flere store studier, helst med tilfeldig fordeling. **Vanlig feil:** å stole på én person på nettet. **Trenger du noen å snakke med**, finnes en trygg voksen, helsesykepleier og Alarmtelefonen 116 111. **Husk:** Kroppen tilpasser seg det du gjør ofte.", f: F.flyt(["Én persons erfaring", "Mange observert samtidig", "Forsøk med tilfeldig fordeling", "Mange studier samlet"], { farger: ["graa", "gul", "bla", "gronn"] }) }
  ],
  Q: `1 # Hva skjer ofte med hvilepulsen når du trener utholdenhet jevnlig? # Den blir lavere # Den blir mye høyere|Den blir uregelmessig|Den blir null om natta # Hjertet pumper mer blod per slag og trenger færre slag.
1 # Hvor mye søvn trenger tenåringer vanligvis? # 8–10 timer # 4–5 timer|5–6 timer|12–14 timer # Behovet varierer, men de fleste trenger mer enn voksne.
1 # Hvilket stoff i tobakk og snus gir avhengighet? # Nikotin # Karbonmonoksid|Tjære|Koffein # Nikotin virker på reseptorer i hjernen og gir dopamin.
1 # Hva gjør kostfiber med blodsukkeret etter et måltid? # Det stiger langsommere # Det stiger raskere|Det blir null|Fiber blir til insulin # Fiber gjør at glukosen tas opp over lengre tid.
1 # Hvem kan en ungdom ringe til hele døgnet når noe er vanskelig? # Alarmtelefonen 116 111 # Vegtrafikksentralen|Været|Biblioteket # Du kan også snakke med en trygg voksen eller helsesykepleier. Det koster ingenting.
2 # Hvorfor blir cellene mer følsomme for insulin av trening? # Musklene tar lettere opp glukose # Musklene lager insulin|Leveren slutter å virke|Blodet får mindre glukose av svetten # Virkningen varer fra timer til et par døgn. Derfor hjelper det med jevnlig aktivitet.
2 # Hva gjør karbonmonoksid fra røyk med blodet? # Tar plassen til oksygen på hemoglobinet # Får beinmargen til å slutte å lage plasma|Gjør at blodet levrer seg med en gang|Løser opp de røde blodcellene # Musklene og hjertet får mindre oksygen.
2 # Hva er toleranse for et rusmiddel? # Hjernen svarer svakere, så virkningen blir mindre # Kroppen har blitt immun, så stoffet er ufarlig|Man kan slutte når som helst uten plager|Stoffet virker sterkere for hver gang # Antall reseptorer kan gå ned. Faren for skade blir ikke mindre.
2 # Hva skjer med kroppen når stress varer i ukevis? # Kortisol holder seg høyt # Kortisol forsvinner|Pulsen blir alltid lavere|Immunforsvaret blir sterkere # Kortvarig stress er nyttig. Langvarig belastning gir kroppen lite tid til å hente seg inn.
2 # Hva øker høyt blodtrykk faren for? # Hjerneslag og hjerteinfarkt # Astma og allergi|Diabetes type 1|Beinbrudd i armer og bein # Årene blir skadet og trangere over tid. Høyt trykk kjennes ofte ikke.
2 # Hvorfor sover mange dårligere etter koffein sent på dagen? # Koffein blokkerer stoffet som gjør oss trøtte # Koffein får hjernen til å lage mer melatonin|Koffein tømmer musklene for glykogen|Koffein senker kroppstemperaturen for mye # Adenosin hoper seg opp gjennom dagen. Koffein setter seg i reseptorene for det.
3 # Hvorfor kan en person bli mindre motivert og trist når nikotinen går ut av kroppen? # Hjernen har tilpasset seg stoffet og mangler signalet # Nikotinen har blitt til et giftstoff i leveren|Lungene får plutselig for mye oksygen|Kroppen slutter å lage adrenalin for godt # Abstinens går over når reseptorene normaliserer seg. Det finnes god hjelp til å slutte.
3 # Hvorfor har trente utøvere nesten samme minuttvolum i ro som andre, selv med lavere puls? # Slagvolumet er større # Blodet er tykkere|De puster ikke like mye|Hjertet hopper over slag # 50 slag ganger 100 mL er omtrent like mye som 70 slag ganger 70 mL.
3 # Hvorfor er det vanskelig å bevise at én matvare forebygger sykdom? # Folk som spiser den, skiller seg ofte ut på andre måter # Sykdommer har alltid bare én årsak, og det er gener|Det er ikke mulig å måle hvem som blir syke|Matvarer brytes ned før de når blodet # Alder, røyking, inntekt og aktivitet kan påvirke resultatet. Det kalles konfunderende faktorer.
3 # Hvorfor er hjernen til en tenåring ekstra sårbar for rusmidler? # Forbindelsene i hjernen er fortsatt under utvikling # Hjernen er mye mindre enn hos en voksen|Tenåringer mangler reseptorer for signalstoffer|Blodet når ikke hele hjernen før 18 år # Delene som styrer planlegging og impulser, er de siste som modnes.
3 # Hvorfor kan for lite søvn gi oftere forkjølelse? # Immunforsvaret lager et svakere svar # Kroppen blir kald av å være våken|Virus deler seg bare i våkne mennesker|Slimhinnene forsvinner # I forsøk har folk som sov lite, oftere blitt syke etter å ha fått virus i nesen.
4 # En nettside skriver: «Folk med elsykkel er friskere, så elsykkel gjør deg frisk.» Hva er svakheten? # Friskere eller rikere folk kjøper kanskje oftere elsykkel # Elsykler gir ingen mosjon i det hele tatt|Helse kan ikke måles i undersøkelser|Man må spørre bare dem som har elsykkel # Sammenhengen kan gå motsatt vei eller skyldes noe tredje.
4 # Hvorfor kan leveren bli skadet av mye alkohol over tid? # Nedbrytingen gir et giftig stoff som skader cellene # Alkohol hoper seg opp som krystaller i leveren|Leveren får for mye oksygen av alkoholen|Alkohol gjør at galle blir til insulin # Alkohol brytes ned til acetaldehyd. Leveren kan reparere en del, men arrvev blir ikke friskt igjen.
4 # Et råd sier at et tilskudd «styrker immunforsvaret». Hvilket spørsmål er viktigst? # Er det testet mot narremiddel på mange mennesker? # Er det laget av naturlige råvarer?|Har en kjent idrettsutøver anbefalt det?|Har mange kjøpt det på nettet det siste året? # Uten kontrollgruppe vet vi ikke om effekten skyldes tilskuddet.
4 # Hvorfor får noen som sitter stille i flere uker, høyere blodsukker enn før? # Musklene bruker og tar opp mindre glukose # Bukspyttkjertelen lager glukose når man hviler|Leveren slutter å lagre glykogen for godt|Tarmen tar opp dobbelt så mye sukker # Aktivitet er en del av reguleringen av blodsukkeret.
5 # Forskere deler 200 frivillige tilfeldig i to grupper. Den ene går 30 minutter hver dag i tre måneder. Hvorfor er tilfeldig fordeling viktig? # Andre forskjeller fordeles jevnt mellom gruppene # Da trengs det ikke noen kontrollgruppe|Da får forskerne det resultatet de ønsker|Da blir alle deltakerne helt like # Hvis deltakerne valgte selv, ville kanskje de sprekeste valgt å gå.
5 # I et forsøk visste deltakerne om de fikk sukkerpille eller ekte tablett. Hva er problemet? # Forventningene kan påvirke resultatet # Sukkerpillen får virkning som medisin i magen|Antall deltakere blir for høyt|Gruppene kan ikke lenger sammenlignes i alder # Derfor er de beste studiene blindet: Verken deltakere eller forskere vet hvem som får hva.
5 # Risikoen for en sykdom øker fra 1 av 10 000 til 2 av 10 000. Avisen skriver «dobbel risiko». Hva er mest opplysende å legge til? # Økningen er 1 ekstra per 10 000 # Halvparten av leserne får sykdommen|Sykdommen er nå svært vanlig|Risikoen kan ikke måles i tall # Relativ risiko høres stor ut når den absolutte er liten.
35 # Hva kan svekke homeostasen når det varer lenge? # For lite søvn|Høyt stressnivå|Røyking # Varierte måltider|Jevnlig aktivitet # Kroppen klarer mye i korte perioder. Det er belastning over tid som sliter.`,
  P: `1 # Litt bevegelse er bedre enn ingen. # Bevegelse hjelper bare hvis du blir helt utslitt.
2 # Snus gir avhengighet selv om den ikke gir røyk i lungene. # Snus gir ikke avhengighet fordi den ikke røykes.
2 # Kortvarig stress kan være nyttig. # Alt stress er skadelig.
3 # At to ting henger sammen, beviser ikke at den ene er årsaken. # Når to ting henger sammen, må den ene være årsaken.
3 # Helse påvirkes også av ting man ikke styrer selv. # Alle som er syke, har levd usunt.
4 # Toleranse betyr at hjernen har tilpasset seg. # Toleranse betyr at stoffet er blitt trygt.`,
  B: `1 # avhengighet # kroppen eller hjernen trenger et stoff for å kjenne seg normal # =
2 # abstinens # ubehag når et stoff man er avhengig av, forsvinner # abstinenser
2 # toleranse # det trengs mer av et stoff for å få samme virkning # =
2 # kortisol # hormon fra binyrene som øker ved langvarig stress # =
3 # korrelasjon # to ting varierer sammen, uten at vi vet årsaken # samvariasjon
3 # placebo # narremiddel uten virkestoff # narremiddel
3 # kontrollgruppe # gruppen som ikke får behandlingen # =
3 # risikofaktor # noe som øker sannsynligheten for en sykdom # =
4 # blindet studie # deltakerne vet ikke hvilken behandling de får # blindet|blindforsøk|blind studie`,
  D: `12 # roykelunger # frisk # lungevevet med tynne vegger og stor overflate
12 # roykelunger # kols # lungevevet der veggene er ødelagt
12 # roykelunger # svulst # celler som har delt seg uten kontroll
23 # synapserus # vanlig # synapsen der signalet stopper som det skal
23 # synapserus # medrus # synapsen der signalet blir unaturlig sterkt
23 # synapserus # rus # pumpen som ikke lenger virker`,
  R: `23 # Slik kan nikotinavhengighet oppstå. Sett i rekkefølge. # Nikotin når hjernen|Dopamin slippes ut|Hjernen tilpasser seg og får flere reseptorer for nikotin|Personen kjenner uro uten nikotin|Personen bruker nikotin igjen for å kjenne seg normal # Etter noen uker uten nikotin går hjernen i stor grad tilbake.
34 # Du begynner å trene utholdenhet. Sett endringene i rekkefølge, den raskeste først. # Pulsen øker under økta|Musklene fyller opp glykogen etterpå|Blodvolumet øker etter dager|Slagvolumet blir større etter uker|Hvilepulsen blir lavere etter noen måneder # Noen tilpasninger er borte etter timer, andre varer lenge.
45 # Sett bevisene i rekkefølge fra svakest til sterkest. # én persons fortelling|en spørreundersøkelse|en stor studie som følger folk i mange år|et forsøk med tilfeldig fordeling|en samlet analyse av mange gode forsøk # Jo mer andre forklaringer er kontrollert, jo sterkere er beviset.`,
  A: `12 # Koble vanen til virkningen. # utholdenhetstrening = lavere hvilepuls|nok søvn = bedre hukommelse|mye fiber = jevnere blodsukker|røyking = mindre overflate i lungene
34 # Koble begrepet til eksemplet. # korrelasjon = is og badeulykker øker samtidig om sommeren|placebo = tabletter uten virkestoff|kontrollgruppe = de som ikke får behandlingen|konfunderende faktor = de som trener, røyker sjeldnere`,
  Y: `23 # Når du trener jevnlig, blir slagvolumet [større|mindre|uendret], og hvilepulsen kan [synke|øke|stoppe]. Cellene blir [mer|mindre|ikke] følsomme for insulin. # Dette er tilpasninger til gjentatt belastning.
45 # En undersøkelse viser at folk som eier hund, har lavere blodtrykk. Det er en [korrelasjon|årsak|hypotese]. For å undersøke årsak bør forskerne [fordele tilfeldig|spørre én person|fjerne kontrollgruppen] eller kontrollere for [andre faktorer|hunderasen|fargen på hunden]. # Hundeeiere går kanskje mer, men de kan også være friskere fra før.`,
  S: [{ g: "123", sp: "Sorter: hvilket organsystem blir først og fremst påvirket?", k: ["Hjerte og blodårer", "Nervesystemet", "Lungene"], t: `0 # mye salt gir høyere blodtrykk hos mange # trykk i arteriene
0 # utholdenhetstrening øker slagvolumet # sterkere hjerte
0 # mye LDL kan gi avleiringer i årene # åreforkalkning
1 # koffein gjør deg våken # virker på reseptorer i hjernen
1 # lite søvn gir langsommere reaksjoner # hjernen
1 # nikotin gir avhengighet # belønningssystemet
2 # røyk ødelegger flimmerhårene # slim blir liggende
2 # luftforurensning gir mer astma # bronkiolene
2 # mye røyking gir kols # alveolene` }, { g: "345", sp: "Sorter påstandene: viser undersøkelsen en årsak, eller bare en sammenheng?", k: ["Støtter årsak", "Bare sammenheng"], t: `0 # tilfeldig fordelte grupper fikk medisin eller narremiddel # det er kontrollert
0 # de som fikk mest av medisinen i et kontrollert forsøk, ble mest bedre # dose og virkning følges ad
0 # tilfeldig valgte elever fikk senere skolestart, og de sov lenger # tilfeldig fordeling
1 # land med mer sjokolade har flere nobelpriser # rikdom kan forklare begge
1 # folk som sover lite, er oftere syke i en spørreundersøkelse # sykdom kan gi dårlig søvn
1 # barn med store sko leser bedre # alder forklarer begge
1 # de som selv valgte å ta tilskudd, var friskere # valget kan henge sammen med annen helse` }],
  K: [[() => F.tabell([["Gruppe", "Før (mmHg)", "Etter 12 uker"], ["gikk tur hver dag", "142", "134"], ["levde som før", "141", "140"]]), "150 voksne med høyt blodtrykk ble fordelt tilfeldig. Tabellen viser gjennomsnittlig overtrykk.", `12 # Hvor mye sank blodtrykket i turgruppen? # 8 mmHg # 1 mmHg|12 mmHg|134 mmHg # 142 − 134 = 8.
34 # Hvor stor er virkningen når vi tar hensyn til kontrollgruppen? # 7 mmHg # 8 mmHg|9 mmHg|1 mmHg # Kontrollgruppen sank med 1. Forskjellen er 8 − 1 = 7.
5 # Hva må vi vite mer for å vurdere om forskjellen kan være tilfeldig? # Spredningen og antall i gruppene # Navnene på deltakerne|Hvor turene gikk|Fargen på måleapparatet # Stor spredning og få deltakere gir større sjanse for tilfeldige utslag.`], [() => F.soyler([["ikke røykt", 1], ["sluttet før 40", 1.2], ["røyker fortsatt", 3]], { enhet: "relativ risiko (omtrent)", over: true }), "Søylene viser omtrentlig risiko for å dø i ung og middels alder sammenlignet med dem som aldri har røykt.", `23 # Hva viser søylene om å slutte tidlig? # Mesteparten av risikoen forsvinner # Risikoen blir høyere enn før|Det hjelper ikke å slutte|Risikoen blir null # Søylen for dem som sluttet før 40, er nesten nede på nivået til dem som aldri har røykt.
45 # Betyr tre ganger så høy risiko at alle som røyker, dør tidlig? # Nei, det gjelder gjennomsnittet i en gruppe # Ja, det er sikkert for hver person|Nei, for røyking er ufarlig for de fleste|Ja, hvis de ikke trener # Risiko sier noe om sannsynlighet, ikke om hva som skjer med én bestemt person.`]],
  X: [["23", 1.8, r => { const p = r.av([45, 48, 50, 55, 60, 64, 70, 75, 80]), s = r.av([60, 65, 70, 80, 90, 100, 110].filter(v => p * v >= 4000 && p * v <= 6600)); return regne(`En person har hvilepuls ${p} og slagvolum ${s} mL.\n\nHva er minuttvolumet i liter?`, avr(p * s / 1000, 2), `$${p} \\cdot ${s}\\text{ mL} = ${tall(p * s)}\\text{ mL} = ${tall(avr(p * s / 1000, 2))}\\text{ L}$ per minutt.`, { enhet: "L/min", tol: .06, hint: "Puls ganger slagvolum. Gjør om til liter." }); }],
    ["345", 2.2, r => { const a = r.av([2, 4, 6, 8, 10]), k = r.av([1.5, 2, 3]), b = a * k; return r.sjanse(.5) ? regne(`I gruppe A får ${a} av 1000 en sykdom. I gruppe B får ${tall(b)} av 1000 den.\n\nHvor mange ganger så høy er risikoen i gruppe B?`, k, `$\\frac{${tall(b)}}{${a}} = ${tall(k)}$. Dette er den relative risikoen. Den absolutte forskjellen er ${tall(b - a)} per 1000.`, { enhet: "ganger", hint: "Del risikoen i B på risikoen i A." }) : regne(`I gruppe A får ${a} av 1000 en sykdom. I gruppe B får ${tall(b)} av 1000 den.\n\nHvor mange flere syke blir det per 10 000 i gruppe B?`, avr((b - a) * 10, 1), `Forskjellen er ${tall(b)} − ${a} = ${tall(b - a)} per 1000, altså ${tall((b - a) * 10)} per 10 000.`, { enhet: "per 10 000", hint: "Finn forskjellen per 1000 først." }); }],
    ["34", 1.4, r => { const x = r.av([[70, 58], [75, 60], [80, 68], [72, 63], [68, 55]]), d = (x[0] - x[1]) * 1440; return regne(`Hvilepulsen til en person synker fra ${x[0]} til ${x[1]} slag i minuttet.\n\nHvor mange færre slag blir det på ett døgn hvis vi regner med hvilepuls hele tiden?`, d, `Forskjell: ${x[0]} − ${x[1]} = ${x[0] - x[1]} per minutt. $${x[0] - x[1]} \\cdot 1440 = ${tall(d)}$ slag.`, { enhet: "slag", hint: "Et døgn har 1440 minutter." }); }]]
});

/* ============================== VIRUS ============================== */
bio({
  id: "bi1-virus", navn: "Virus", ikon: "🦠", om: "Hvordan virus er bygd, hvordan de lager kopier av seg selv, og hvorfor de endrer seg.", tips: "Virus har ingen egne ribosomer. Hva må de låne fra cellen?",
  forklar: () => [
    { t: "Hele klassen ligger syk med influensa, men antibiotika hjelper ikke. Hvorfor? Fordi influensa skyldes et **virus**, og et virus er noe helt annet enn en bakterie. Det er ikke en celle, og det kan ikke gjøre noe alene.", f: F.bilde("storrelser", { navn: true }) },
    { t: "Trykk på delene. Et virus er **arvestoff** (DNA eller RNA) i en proteinkappe, **kapsid**. Noen har i tillegg en **hinne** av fett fra vertscellen, og **overflateproteiner** som passer til bestemte celler. Det har ingen ribosomer og ikke noe stoffskifte.", f: F.bilde("virus", { utforsk: true }) },
    { t: "Er virus levende? De har arvestoff og utvikler seg, men de kan ikke lage energi eller formere seg uten en celle. Derfor regner de fleste biologer dem ikke som levende. Det viktigste er hvordan de virker: De er **parasitter inni celler**.", f: F.tabell([["", "Virus", "Bakterie"], ["celle", "nei", "ja"], ["ribosomer", "nei", "ja"], ["størrelse", "20–300 nm", "1–5 µm"], ["arvestoff", "DNA eller RNA", "DNA"], ["antibiotika", "virker ikke", "virker ofte"]]) },
    { t: "Følg viruset gjennom cellen. Det **fester seg** til en reseptor, kommer inn, og **arvestoffet slippes fri**. Cellens egne ribosomer lager virusproteiner, nye virus **settes sammen** og slippes ut. Én celle kan gi hundrevis av nye virus.", f: F.bilde("virusformering", { utforsk: true }) },
    { t: "Hvorfor får du influensa i luftveiene og ikke i foten? Viruset må finne en celle med riktig **reseptor**. HIV fester seg til CD4 på T-hjelpeceller. Det er derfor immunforsvaret svekkes. Reseptoren bestemmer også hvilke arter et virus kan smitte.", f: F.flyt(["Overflateprotein på viruset", "Passer til reseptor på cellen", "Bare disse cellene blir infisert", "Symptomene kommer der cellene er"], { farger: ["lilla", "bla", "oransje", "rod"] }) },
    { t: "HIV er et **retrovirus**: Det har RNA og enzymet **revers transkriptase**, som skriver RNA om til DNA. DNA-et bygges inn i cellens eget. Noen virus kan ligge **latent** (sovende) i cellen i årevis. Vannkoppviruset kan våkne som helvetesild.", f: F.flyt(["RNA fra viruset", "Revers transkriptase lager DNA", "DNA-et settes inn i cellens DNA", "Cellen lager nye virus"], { farger: ["rod", "lilla", "bla", "oransje"] }) },
    { t: "RNA-virus gjør mange **kopieringsfeil**. Influensa endrer overflateproteinene sine litt hvert år, og derfor må vaksinen oppdateres. Av og til bytter to influensavirus arvestoff i samme dyr. Da kan et helt nytt virus gi en **pandemi**.", f: spalter([["Små endringer", "bla", ["mutasjoner hvert år", "gammel immunitet virker litt", "vanlig sesong"]], ["Store endringer", "rod", ["to virus blander arvestoff", "nesten ingen er immune", "mulig pandemi"]]]) },
    { t: "**R-tallet** viser hvor mange én syk smitter i snitt. Er det over 1, vokser utbruddet; er det under 1, dør det ut. Smittevern og vaksiner senker R. **Vanlig feil:** å be om antibiotika mot forkjølelse. **Husk:** arvestoff i en kappe, trenger en celle, muterer raskt.", f: kurver([["R = 2", [[0, 10], [1, 20], [2, 40], [3, 80], [4, 160]], "rod"], ["R = 0,8", [[0, 10], [1, 8], [2, 6.4], [3, 5.1], [4, 4.1]], "bla"]], { y: "nye smittede", x: "smitterunde", xt: [0, 1, 2, 3, 4] }) }
  ],
  Q: `1 # Hva består alle virus av? # Arvestoff og en proteinkappe # Cellekjerne og ribosomer|Cellevegg og mitokondrier|Bare fett # Noen har i tillegg en hinne av fett.
1 # Hvorfor virker ikke antibiotika på virus? # Virus mangler det antibiotika angriper # Virus er for store|Virus er for raske|Antibiotika er laget for dyr # Virus har verken cellevegg eller egne ribosomer.
1 # Hva må et virus ha for å formere seg? # En levende celle # Sollys og vann|Mat i tarmen|Et enzym fra luften # Viruset bruker cellens ribosomer og energi.
1 # Hvilken sykdom skyldes et virus? # Influensa # Halsbetennelse med streptokokker|Tuberkulose|Borreliose # De andre skyldes bakterier.
1 # Hva heter kappen av protein rundt arvestoffet? # Kapsid # Kapsel med sukker|Cellevegg|Kutikula # Kapsidet beskytter arvestoffet og hjelper viruset inn i cellen.
2 # Hva bestemmer hvilke celler et virus kan infisere? # Om overflateproteinet passer til reseptoren på cellen # Hvor varmt det er ute|Hvor gammel cellen er|Hvor mye glukose cellen har # Derfor blir ikke alle vev og alle arter smittet.
2 # Hvor lages virusproteinene? # På ribosomene til vertscellen # På ribosomene i viruset|I blodplasmaet|I mitokondriene til viruset # Viruset har ingen ribosomer selv.
2 # Hva betyr det at et virus ligger latent? # Det finnes i cellen uten å gi sykdom nå # Det er dødt|Det er blitt til en bakterie|Det sprer seg svært raskt # Herpesvirus og vannkoppvirus kan ligge slik i årevis.
2 # Hva er spesielt med retrovirus? # De lager DNA av RNA # De har ribosomer|De har cellevegg|De lager RNA av proteiner # Enzymet heter revers transkriptase. HIV er et retrovirus.
2 # Hva betyr R = 2? # Én syk smitter i snitt to andre # To prosent blir smittet|Sykdommen varer i to dager|To personer er immune # Når R er over 1, øker antallet syke for hver smitterunde.
2 # Hva er en pandemi? # En epidemi som sprer seg over store deler av verden # En sykdom som bare rammer dyr|En sykdom uten smitte|Et utbrudd i én klasse # Influensaen i 1918 og covid-19 er eksempler.
3 # Hvorfor må influensavaksinen oppdateres? # Overflateproteinene endrer seg ved mutasjoner # Vaksinen går ut på dato i kroppen|Viruset blir til en bakterie|Folk blir allergiske mot vaksinen # Antistoffer mot fjorårets variant passer dårligere til årets.
3 # Hvorfor er det ofte vanskelig å lage medisiner mot virus? # De bruker cellens egne prosesser # Virus er for store til å treffes|Virus har for mange enzymer|Virus er usynlige for alle medisiner # Medisinen må treffe viruset uten å skade cellen. Derfor angriper man ofte enzymer som bare viruset har.
3 # Hvorfor svekker HIV hele immunforsvaret? # Det infiserer T-hjelpeceller, som styrer resten # Det dreper røde blodceller|Det ødelegger huden|Det stopper hjertet # Med behandling kan viruset holdes så lavt at det ikke måles og ikke smitter videre seksuelt.
3 # Hvorfor har RNA-virus ofte flere mutasjoner enn DNA-virus? # Enzymet som kopierer RNA, retter sjelden feil # RNA er alltid lengre|RNA-virus har flere kjerner|DNA-virus formerer seg ikke # Når feil ikke rettes, kommer det raskt nye varianter.
3 # Hvorfor kan såpe ødelegge influensavirus på hendene? # Såpen løser opp fetthinnen # Såpen dreper cellene i huden|Såpen gjør viruset om til bakterier|Såpen er et antibiotikum # Virus uten hinne, som norovirus, tåler mer. Vask likevel godt, for vannet skyller dem bort.
4 # To influensavirus infiserer samme gris. Hva kan gjøre det farlig? # De kan bytte arvestoff og lage et nytt virus # De angriper hverandre, og begge dør|Grisen blir immun mot alt|De blir til en bakterie # Hvis få mennesker har immunitet mot det nye viruset, kan det spre seg raskt.
4 # En pasient får medisin mot HIV med tre stoffer samtidig. Hvorfor tre? # Viruset må få mange mutasjoner samtidig for å unngå alle # Da virker medisinen på bakterier også|Hvert stoff trengs på ulike ukedager|Da dør T-cellene raskere # Sjansen for tre resistensmutasjoner i samme virus er svært liten.
4 # Smitten av et virus er sterkest før folk får symptomer. Hva betyr det for smittevernet? # Mange smitter andre uten å vite det # Bare syke trenger å holde avstand|Viruset kan ikke spre seg|Testing er unødvendig # Derfor kan testing, avstand og vaksiner være nødvendig.
4 # Hvorfor dør ikke alle celler når de blir infisert av virus med hinne? # Virusene kan knoppe seg ut uten å sprekke cellen # Virus med hinne kan ikke formere seg|Kapsidet stopper viruset|Hinnen er et antistoff # Cellen kan leve en stund og lage virus hele tiden. Virus uten hinne sprenger ofte cellen.
5 # Bakterier i en skål fikk tilsatt en væske filtrert gjennom et svært tett filter. Noen flekker uten bakterier dukket opp. Hva er den beste forklaringen? # Væsken inneholdt virus som angriper bakterier # Filteret lagde antibiotika|Bakteriene ble til virus|Væsken manglet næring # Bakteriofager er små nok til å gå gjennom filteret. Slik ble de oppdaget for over hundre år siden.
5 # Et virus muterer så det sprer seg lettere, men gir mildere sykdom. Kan det gi flere sykehusinnleggelser? # Ja, hvis mange flere blir smittet # Nei, mildere sykdom gir alltid færre|Ja, for mildere virus er farligere|Nei, for bare sterke virus sprer seg # 1 % av 1 000 000 er flere enn 5 % av 100 000.
35 # Hva kan senke R-tallet? # Vaksiner|Isolasjon av syke|Bedre lufting # Antibiotika til friske|Flere store samlinger innendørs # Alle tiltak som hindrer at viruset når en ny vert, senker R.`,
  P: `1 # Virus er mye mindre enn bakterier. # Virus er større enn bakterier.
1 # Forkjølelse skyldes virus. # Forkjølelse skyldes at man fryser.
2 # Virus bruker ribosomene til cellen. # Virus har egne ribosomer.
2 # Et virus kan angripe bakterier. # Virus angriper bare mennesker.
3 # Virus utvikler seg ved mutasjoner og seleksjon. # Virus endrer seg fordi de ønsker å unngå vaksinen.
4 # Et virus kan bli mindre smittsomt eller mer smittsomt over tid. # Virus blir alltid mildere over tid.`,
  B: `1 # kapsid # kappen av protein rundt arvestoffet i et virus # =
1 # vertscelle # cellen et virus infiserer # =
2 # bakteriofag # virus som angriper bakterier # fag|bakteriofager
2 # latent # når viruset ligger i cellen uten å gi sykdom # =
2 # epidemi # uvanlig mange blir syke i et område på kort tid # =
2 # pandemi # epidemi som sprer seg over store deler av verden # =
3 # retrovirus # virus som skriver RNA om til DNA # =
3 # revers transkriptase # enzymet som lager DNA av RNA # =
3 # inkubasjonstid # tiden fra du blir smittet til du blir syk # =
4 # zoonose # sykdom som kan smitte mellom dyr og mennesker # zoonoser`,
  D: `12 # virus # rna # arvestoffet i influensaviruset
12 # virus # hinne # laget av fett fra vertscellen
12 # virus # pigg # proteinene som fester seg til en reseptor
12 # virus # hode # delen av fagen som inneholder arvestoffet
12 # virus # bein # delen som fester seg på bakterien
2 # virus # hale # røret arvestoffet sprøytes gjennom
123 # virusformering # fest # steget der viruset binder seg til en reseptor
123 # virusformering # inn # steget der viruset kommer inn i cellen
123 # virusformering # kopi # steget der cellen lager virusdeler
123 # virusformering # sett # steget der delene blir nye virus
123 # virusformering # ut # steget der de nye virusene forlater cellen`,
  R: `12 # Sett stegene i formeringen av et virus i rekkefølge. # fester seg til en reseptor|kommer inn i cellen|slipper fri arvestoffet|cellen lager virusdeler|delene settes sammen|nye virus slippes ut # Nesten alt arbeidet gjøres av cellen.
34 # Sett stegene hos et retrovirus i rekkefølge. # Viruset fester seg til CD4|RNA slippes inn i cellen|Revers transkriptase lager DNA|DNA-et bygges inn i kromosomet|Cellen lager mRNA og virusproteiner|Nye virus knopper seg av # Når DNA-et er bygd inn, følger det med cellen når den deler seg.
23 # Sett i rekkefølge etter størrelse, minst først. # norovirus|influensavirus|E. coli|rød blodcelle|eggcelle # Norovirus er rundt 30–40 nm, og en eggcelle er rundt 0,1 mm.`,
  A: `12 # Koble sykdommen til det som fører til den. # influensa = virus|halsbetennelse med streptokokker = bakterie|fotsopp = sopp|malaria = encellet parasitt
34 # Koble egenskapen til følgen. # overflateprotein passer til CD4 = T-hjelpeceller blir smittet|dårlig feilretting av RNA = nye varianter hvert år|ligger latent = kan våkne mange år senere|mangler fetthinne = tåler såpe og sprit bedre`,
  Y: `23 # Et virus har [arvestoff|ribosomer|mitokondrier] og en proteinkappe, men ingen egne [ribosomer|overflateproteiner|kapsider]. Derfor må det bruke [vertscellen|antistoffer|blodplasmaet] for å lage kopier. # Uten celle er viruset bare en partikkel.
45 # Et virus med R = 3 i en befolkning der 80 % er immune, får en effektiv R på omtrent [0,6|2,4|3]. Utbruddet vil da [dø ut|vokse|være konstant]. # Bare 20 % kan smittes: 3 · 0,2 = 0,6. Det er under 1.`,
  S: [{ g: "123", sp: "Sorter: skyldes sykdommen et virus eller en bakterie?", k: ["Virus", "Bakterie"], t: `0 # forkjølelse # over 200 ulike virus kan gi den
0 # influensa # influensavirus
0 # covid-19 # et koronavirus
0 # vannkopper # et herpesvirus
0 # kyssesyke # som regel Epstein-Barr-virus
0 # hiv og aids # et retrovirus
1 # tuberkulose # Mycobacterium tuberculosis
1 # halsbetennelse med streptokokker # Streptococcus pyogenes
1 # borreliose # overføres med flått
1 # klamydia # bakterie som smitter seksuelt
1 # salmonella-infeksjon # Salmonella i mat` }, { g: "345", sp: "Sorter: gjelder dette virus, bakterier eller begge?", k: ["Bare virus", "Bare bakterier", "Begge"], t: `0 # kan bare formere seg i en celle # nesten uten unntak
0 # har kapsid # proteinkappe rundt arvestoffet
0 # kan ha RNA som arvestoff # som influensa
1 # har cellevegg # de fleste har peptidoglykan
1 # har egne ribosomer # virus har ikke det
1 # deler seg i to # bakteriene er celler
2 # kan mutere # begge har arvestoff
2 # kan gjøre deg syk # noen av dem
2 # kan gi immunitet etter sykdom # begge har antigener` }],
  K: [[() => kurver([["virus", [[0, 10], [1, 2], [4, 1], [8, 1], [10, 5], [12, 60], [14, 150], [16, 200], [20, 210]], "lilla"]], { y: "smittsomme virus per celle", x: "timer" }), "Celler ble smittet ved time 0. Grafen viser antall smittsomme virus (y) etter hvor mange timer det har gått (x).", `23 # Hvorfor faller antallet i starten? # Virusene er inne i cellene og er pakket ut # Cellene dreper alle virusene|Virusene har delt seg|Målingen er alltid feil i starten # Kapsidet er løst opp, så ingen hele virus kan måles.
34 # Omtrent når begynner nye virus å slippes ut? # Etter 10 timer # Med en gang|Etter 1 time|Etter 20 timer # Kurven stiger tydelig mellom 8 og 12 timer.
5 # Et stoff som hemmer et av virusets enzymer, tilsettes ved time 2. Hva venter du? # Kurven holder seg lav # Kurven stiger tidligere|Kurven blir dobbelt så høy|Kurven starter på nytt ved 10 # Uten enzymet blir det ikke laget nytt arvestoff, og ingen nye virus settes sammen.`], [() => F.tabell([["Uke", "Nye smittede"], ["1", "40"], ["2", "80"], ["3", "160"], ["4", "150"], ["5", "75"]]), "Tabellen viser et utbrudd i en kommune.", `23 # Hvor mange ganger så mange ble smittet i uke 3 som i uke 1? # 4 ganger # 2 ganger|120 ganger|3 ganger # 160 : 40 = 4.
34 # Hva har trolig skjedd rundt uke 4? # R-tallet har falt under 1 # R-tallet har steget til 4|Viruset er blitt til en bakterie|Testingen er blitt gratis # Når antallet synker, smitter hver syk færre enn én.
5 # Hva må sjekkes før kommunen sier at tiltakene virket? # Om like mange ble testet hver uke # Om viruset har cellevegg|Om alle de smittede var barn|Om uke 1 hadde lavest tall # Færre tester gir færre funn, selv om smitten er like stor.`]],
  X: [["234", 1.8, r => { const r0 = r.av([2, 3, 4]), k = r.hel(3, 5), n = r.av([1, 2, 5, 10]); return regne(`${n} ${n === 1 ? "person er" : "personer er"} smittet. Hver syk smitter i snitt ${r0} nye i hver runde.\n\nHvor mange nye blir smittet i runde ${k}?`, n * r0 ** k, `$${n} \\cdot ${r0}^{${k}} = ${tall(n * r0 ** k)}$. Det gjelder bare så lenge det er nok personer som kan smittes.`, { hint: "Hver runde ganges med R." }); }],
    ["45", 1.6, r => { const a = r.av([[3, 60], [4, 80], [5, 90], [6, 50], [8, 75], [15, 90], [2, 70]]), e = avr(a[0] * (100 - a[1]) / 100, 2); return regne(`Et virus har R₀ = ${a[0]}. I en befolkning er ${a[1]} % immune, og de er jevnt fordelt.\n\nHva blir den effektive R?`, e, [{ t: `Andelen som kan smittes: 100 % − ${a[1]} % = ${100 - a[1]} %.` }, { t: `$R = ${a[0]} \\cdot ${tall((100 - a[1]) / 100)} = ${tall(e)}$. ${e < 1 ? "Det er under 1, så utbruddet dør ut." : e === 1 ? "Da holder antallet seg likt." : "Det er over 1, så utbruddet vokser."}` }], { tol: .01, hint: "Bare en del av kontaktene kan bli smittet." }); }]],
  rask: `Virus har ikke # ribosomer # arvestoff|kapsid|overflateproteiner
Virus trenger # en celle # sollys|oksygen|glukose
Mot virus virker ikke # antibiotika # vaksine|håndvask|avstand
Proteinkappe # kapsid # cellevegg|kutikula|membran
RNA til DNA # retrovirus # bakteriofag|kapsid|latent virus
Angriper bakterier # bakteriofag # influensavirus|HIV|rhinovirus
Influensa skyldes # virus # bakterie|sopp|parasitt
R under 1 # utbruddet dør ut # utbruddet vokser|alle er immune|alle blir syke
HIV angriper # T-hjelpeceller # røde blodceller|nerver|hudceller
Verdensomspennende # pandemi # epidemi|latens|symbiose
Smitter fra dyr # zoonose # allergi|mutasjon|autoimmun
Størrelse # nanometer # millimeter|centimeter|meter`
});

/* ============================== BAKTERIER ============================== */
bio({
  id: "bi1-bakterier", navn: "Bakterier og andre mikrober", ikon: "🧫", om: "Vekst, nytte og sykdom: bakterier, sopp og parasitter.", tips: "Husk at bakterier er celler. Hva trenger de for å vokse?",
  forklar: () => [
    { t: "Yoghurt, surdeig, kjøttsaus som har stått for lenge, og et sår som verker. Bak alt sammen er det **bakterier**. De fleste bakterier er ufarlige eller nyttige. Bare noen få gjør oss syke.", f: spalter([["Nyttige", "gronn", ["tarmflora", "yoghurt og ost", "bryter ned avfall", "binder nitrogen"]], ["Kan gi sykdom", "rod", ["Salmonella", "Borrelia", "streptokokker", "tuberkulose"]]]) },
    { t: "Trykk på delene. Bakterier er **prokaryote**: De har ikke cellekjerne, men DNA i et område i cellen. Mange har **plasmider**, små ringer av DNA med ekstra gener, og en **cellevegg** av peptidoglykan. Flageller lar noen svømme.", f: F.bilde("bakterie", { utforsk: true }) },
    { t: "Celleveggen deler bakteriene i to grupper. **Gram-positive** har et tykt lag peptidoglykan og blir lilla i en gramfarging. **Gram-negative** har et tynt lag og en ytre membran i tillegg, og blir rosa. Den ytre membranen gjør at mange antibiotika ikke kommer gjennom.", f: F.tabell([["", "Gram-positiv", "Gram-negativ"], ["cellevegg", "tykk", "tynn"], ["ytre membran", "nei", "ja"], ["farge", "lilla", "rosa"], ["eksempel", "streptokokker", "E. coli"]]) },
    { t: "Bakterier **deler seg i to**, og i gode forhold kan E. coli gjøre det hvert 20. minutt. Etter 10 delinger er én blitt til 1024. Dra i temperaturen. Hvorfor er kjøleskapet nyttig, og hvorfor må maten bli skikkelig varm? Tallene er en modell.", f: F.sim("bakterievekst") },
    { t: "Veksten går i fire faser: **lag** (tilpasning), **log** (dobling), **stasjonær** (mat og plass tar slutt, avfall hoper seg opp) og **død**. Derfor stopper veksten selv om det er varmt.", f: kurver([["bakterier", [[0, 3], [2, 3.1], [4, 5], [6, 7], [8, 8.8], [10, 9.1], [14, 9.1], [18, 8.6], [22, 7.6]], "bla"]], { y: "antall (log₁₀)", x: "timer" }) },
    { t: "Hvordan gjør de oss syke? Noen **invaderer** vev, og noen lager **giftstoffer** (toksiner). Botulinumtoksin er et av de sterkeste giftstoffene som finnes. Noen lager **sporer** som tåler koking i lang tid. Derfor må rester kjøles ned raskt.", f: F.flyt(["Mat blir stående i romtemperatur", "Sporer spirer og bakterier vokser", "Noen lager giftstoff", "Oppvarming dreper bakterier, men ikke alltid giften"], { farger: ["oransje", "gronn", "lilla", "rod"] }) },
    { t: "Andre mikrober er **sopp** (fotsopp, gjær) og **encellede parasitter** (malaria, giardia). De er eukaryote som oss. Derfor er det vanskelig å lage medisin som bare treffer dem.", f: F.tabell([["Mikrobe", "Celle", "Eksempel"], ["virus", "ingen", "influensa"], ["bakterie", "prokaryot", "salmonella"], ["sopp", "eukaryot", "fotsopp"], ["parasitt", "eukaryot", "malaria"]]) },
    { t: "**Vanlig feil:** å tro at alle bakterier er farlige, eller at rent er det samme som sterilt. Håndvask med såpe, rask kjøling og god steking av kylling er enkelt og virker. **Husk:** celle uten kjerne, deler seg i to, og vekst trenger varme, vann og mat.", f: F.flyt(["Vask hendene", "Hold rå kylling for seg selv", "Stek til den er gjennomstekt", "Kjøl rester raskt"], { farger: ["bla", "oransje", "rod", "turkis"] }) }
  ],
  Q: `1 # Hvordan formerer bakterier seg vanligvis? # De deler seg i to # De legger egg|De lager pollen|De bruker en vertscelle # Avkommet er en kopi, bortsett fra mutasjoner.
1 # Hva mangler en bakteriecelle? # Cellekjerne # Arvestoff|Cellemembran|Ribosomer # DNA-et ligger fritt i cytoplasma. #  # bakterie
1 # Hvor er det mest naturlig å finne nyttige bakterier i kroppen? # I tykktarmen # I blodet|I ryggmargen|I hjernen # Blodet og hjernen skal være fri for bakterier.
1 # Hva gjør kulde med bakterier i mat? # Bremser veksten # Dreper alle med en gang|Gjør dem om til virus|Får dem til å lage sporer som dreper # Kjøleskapet holder 4 °C. De fleste vokser sakte, men dør ikke.
1 # Hvilken mat lages med hjelp av bakterier? # Yoghurt # Eplejuice|Kokte poteter|Sukkertøy # Melkesyrebakterier gjør melkesukker om til melkesyre.
2 # Hva er et plasmid? # En liten ring av DNA utenom kromosomet # Et protein som fester bakterien til tarmen|Et tykt slimlag utenfor celleveggen|En hvilende form som tåler varme # Plasmider kan bære gener for resistens og flyttes mellom bakterier.
2 # Hva viser gramfarging? # Hvilken type cellevegg bakterien har # Hvor mange plasmider bakterien har|Om bakterien tåler antibiotika|Hvor raskt bakterien deler seg # Gram-positive blir lilla, gram-negative rosa.
2 # Hvorfor stopper veksten i en flaske med næring til slutt? # Næringen tar slutt, og avfall hoper seg opp # Bakteriene blir for gamle til å dele seg|Bakteriene har brukt opp arvestoffet sitt|Bakteriene er blitt for store # Det er den stasjonære fasen.
2 # Hva er en spore hos en bakterie? # En hvilende form som tåler mye # En kjønnscelle som smelter sammen med en annen|Et giftstoff som skilles ut i maten|En ring av DNA med ekstra gener # Noen bakterier lager sporer når det er for lite næring. De kan tåle koking.
2 # Hva kan hende hvis kylling stekes for lite? # Du kan få en tarminfeksjon # Den blir giftig av varme|Proteinene blir til virus|Du får bare for mye salt # Salmonella og Campylobacter kan overleve hvis kjernen ikke er varm nok.
2 # Hva heter det tette laget av bakterier på tenner og rør? # Biofilm # Kapsid|Plasmid|Kutikula # I en biofilm er bakteriene beskyttet mot både medisiner og børsting.
3 # Hvorfor hjelper det ikke alltid å varme opp gammel mat? # Noen giftstoffer tåler varme # Varme gjør bakterier sterkere|Bakterier dør bare av kulde|Varme lager virus av bakteriene # Stafylokokker kan lage et giftstoff som tåler koking.
3 # Hvorfor blir et infisert sår varmt og rødt? # Kroppen øker blodstrømmen for å bekjempe bakterier # Bakteriene lager varme når de deler seg|Røde blodceller spiser bakteriene i såret|Huden dør og slipper ut varmen i kroppen # Flere hvite blodceller kommer til. Puss er for det meste døde hvite blodceller og bakterier.
3 # Hvorfor er mange gram-negative bakterier vanskeligere å behandle? # Den ytre membranen hindrer mange antibiotika # De har cellekjerne som beskytter arvestoffet|De har ikke ribosomer som kan angripes|De deler seg så sakte at medisinen ikke merker dem # Noen antibiotika kommer ikke inn til celleveggen.
3 # Hvorfor er sopp og parasitter vanskelige å behandle med medisin? # Cellene deres ligner våre egne # De er for små til å treffes|De har ikke arvestoff|De lever bare utenfor kroppen # Stoffene som skader dem, kan også skade oss. Man må finne små forskjeller.
3 # Hvorfor kan et kutt bli farlig selv om bakteriene i utgangspunktet er vanlige på huden? # De havner i vev der de ikke skal være # De blir til virus når de kommer i kontakt med blod|De får cellekjerne når de kommer i vevet|De blir allergiske mot kroppen # Stafylokokker på huden er vanligvis ufarlige, men i blodet kan de gi blodforgiftning.
4 # En badeplass testes for tarmbakterier. Hvorfor kan det ta et døgn eller mer å få svar? # Bakterier må dyrkes til synlige kolonier # Bakteriene må først dø før de kan telles|Vannet må fordampe helt i sol|Bakteriene må bli til sporer # Hver synlig koloni kommer oftest fra én bakterie. Hurtigtester av DNA kan gå raskere.
4 # En matvare er syltet i eddik. Hvorfor holder den seg lenger? # Få bakterier vokser når pH er lav # Eddik inneholder antibiotika|Eddik fjerner alt vannet|Eddik dreper virus, men ikke bakterier # Surhet, salt, sukker, tørking og kulde er gamle konserveringsmetoder.
4 # Hvorfor er det nyttig at tarmen er full av ufarlige bakterier? # De tar plass og næring fra skadelige bakterier # De lager det meste av oksygenet i blodet|De lager antistoffer som dreper virus|De bryter ned alt proteinet for oss # Det er en del av det ytre forsvaret.
4 # Etter et flåttbitt kommer en rød ring som vokser i flere dager. Hva bør personen gjøre? # Kontakte lege for vurdering av borreliose # Vente og se om ringen forsvinner til høsten|Bruke opp en gammel antibiotikakur|Ta vaksine mot borreliose på apoteket # En ring som vokser, er et typisk tegn på borreliose. Tidlig behandling med antibiotika virker godt.
5 # To skåler med samme bakterie står ved 4 °C og 37 °C i et døgn. Deretter er det bare vekst på den varme. Hva er riktig konklusjon om skålen i kulden? # Bakteriene kan være levende selv om de ikke vokste # Alle bakteriene i den kalde skålen er døde|Bakteriene i kulden er blitt til en annen art|Bakteriene i kulden manglet arvestoff # For å finne ut om de lever, kan du varme skålen og se om de vokser.
5 # En elev skriver at en koloni på skålen er én bakterie. Hva er riktig? # Kolonien er mange millioner kopier av én bakterie # Kolonien er én bakterie som har vokst seg stor|Kolonien er næring som har størknet|Kolonien er mange ulike arter blandet # Hver koloni oppstår gjerne av én celle som har delt seg mange ganger.
35 # Hva kan stoppe eller bremse veksten av bakterier i mat? # Salt|Kulde|Lav pH # Romtemperatur|Fuktighet # Mange metoder virker sammen, for eksempel salt og kulde i røkelaks.`,
  P: `1 # De fleste bakterier er ufarlige for oss. # De fleste bakterier gjør oss syke.
1 # Bakterier er celler. # Bakterier er en slags virus.
2 # Bakterier kan utveksle gener med hverandre. # Bakterier kan aldri få nye gener.
2 # Håndvask fjerner mange bakterier. # Håndvask gjør hendene sterile.
3 # Kjøling bremser bakterier, men dreper dem sjelden. # Frysing dreper alle bakterier.
4 # I en biofilm er bakterier vanskeligere å fjerne. # Bakterier i en biofilm dør av vann.`,
  B: `1 # prokaryot # celle uten cellekjerne # prokaryote
2 # plasmid # liten ring av DNA i bakterier # plasmider
2 # koloni # synlig klump av bakterier fra én celle # kolonier
2 # biofilm # tett lag av bakterier som fester seg til en flate # =
2 # spore # hvilende form som tåler varme og tørke # sporer|endospore
3 # toksin # giftstoff laget av en mikrobe # toksiner
3 # peptidoglykan # stoffet i celleveggen hos bakterier # murein
3 # stasjonær fase # antallet bakterier holder seg omtrent likt # stasjonærfase
3 # gramfarging # metode som skiller bakterier etter celleveggen # gram-farging
4 # patogen # mikrobe som kan gi sykdom # patogener`,
  D: `12 # bakterie # dna # arvestoffet uten kjerne rundt
12 # bakterie # plasmid # den lille ringen med ekstra gener
12 # bakterie # vegg # det stive laget utenfor membranen
12 # bakterie # flagell # halen som gjør at cellen kan svømme
12 # bakterie # ribosom # stedet der proteiner lages
123 # bakterie # pili # de korte trådene som fester cellen`,
  R: `12 # Sett fasene i bakterievekst i rekkefølge. # lagfase|logfase|stasjonær fase|dødsfase # I logfasen dobles antallet med jevne mellomrom.
23 # Hvordan finner man bakterien bak en infeksjon? Sett i rekkefølge. # Ta en prøve fra pasienten|Dyrke på en skål med næring|Få synlige kolonier|Farge og se i mikroskop|Teste hvilke antibiotika som virker|Velge riktig behandling # Noen ganger må behandlingen starte før svaret er klart.
45 # En matrett står på benken hele natta. Sett hendelsene i rekkefølge. # Retten kjøles sakte ned|Sporer som overlevde kokingen, spirer|Bakteriene formerer seg|Giftstoff dannes|Noen spiser retten og blir syke # Derfor bør rester i kjøleskapet i løpet av to timer.`,
  A: `12 # Koble mikroben til eksemplet. # bakterie = tuberkulose|virus = influensa|sopp = fotsopp|encellet parasitt = malaria
34 # Koble tiltaket til det som gjør at det virker. # salting = trekker vann ut av bakteriene|kjøling = bremser enzymene|steking = ødelegger proteinene|sylting = for lav pH`,
  Y: `23 # En bakterie er [prokaryot|eukaryot|et virus] og har [ikke cellekjerne|cellekjerne|ikke arvestoff]. Den kan ha ekstra gener på et [plasmid|kapsid|kloroplast]. # Plasmider kan gå fra en bakterie til en annen.
45 # I en flaske er det 1000 bakterier i logfasen. Med doblingstid 30 minutter er det etter 2 timer [16 000|8000|4000]. Når næringen tar slutt, går kulturen over i den [stasjonære fasen|lagfasen|logfasen]. # 2 timer er 4 doblinger: 1000 · 2⁴ = 16 000.`,
  S: [{ g: "123", sp: "Sorter: hvilken type mikrobe er dette?", k: ["Bakterie", "Sopp", "Parasitt", "Virus"], t: `0 # Salmonella # kan gi matforgiftning
0 # Borrelia # smitter med flått
0 # melkesyrebakterier # lager yoghurt og surkål
1 # gjær # brukes i brød
1 # fotsopp # vokser i huden mellom tærne
1 # mugg på brød # tråder av sopp
2 # malariaparasitt # smitter med mygg
2 # Giardia # kan komme med drikkevann
3 # norovirus # gir omgangssyke
3 # rhinovirus # vanlig årsak til forkjølelse` }, { g: "345", sp: "Sorter: hvordan påvirker dette veksten av bakterier i en matrett?", k: ["Øker veksten", "Bremser veksten"], t: `0 # retten står lunken i flere timer # god temperatur
0 # det tilsettes kjøttkraft med mye vann # vann og næring
0 # lokket holder retten fuktig ved 35 °C # varme og vann
1 # det tilsettes mye salt # vannet blir utilgjengelig
1 # retten har pH 3 # for surt for de fleste
1 # retten er tørket # mangler vann
1 # retten er i kjøleskapet # enzymene arbeider sakte` }],
  K: [[() => F.tabell([["Skål", "Tatt på", "Kolonier"], ["1", "uvasket hånd", "120"], ["2", "vasket med vann", "85"], ["3", "vasket med såpe", "24"], ["4", "ikke berørt", "1"]]), "Fire skåler med næring stod ved 30 °C i to døgn.", `12 # Hvilken skål er kontroll? # Skål 4 # Skål 1|Skål 2|Skål 3 # Den viser om selve skålen eller lufta tilførte bakterier.
23 # Hvor stor prosent færre kolonier ga såpe enn uvasket hånd? # 80 % # 24 %|96 %|20 % # (120 − 24) : 120 = 0,8.
34 # Hva må gjøres for å kunne stole mer på resultatet? # Gjenta med flere hender # Bruke en annen farge på skålen|La bare én person vaske flere ganger|Ta bort skål 4 # Én hånd kan være spesielt skitten. Flere målinger viser spredningen.
5 # Hva sier forsøket om virus på hendene? # Ingenting, for virus vokser ikke på slike skåler # At alle virus er fjernet|At det er 24 virus igjen|At såpe ikke virker på virus # Virus trenger levende celler for å formere seg.`], [() => kurver([["ved 8 °C", [[0, 100], [2, 110], [4, 130], [6, 150], [8, 180]], "bla"], ["ved 25 °C", [[0, 100], [2, 400], [4, 1600], [6, 6400], [8, 25600]], "rod"]], { y: "bakterier (antall per mL)", x: "timer", xt: [0, 2, 4, 6, 8] }), "Grafen viser antall bakterier i melk (y) gjennom åtte timer (x) ved to temperaturer.", `23 # Hva er doblingstiden ved 25 °C? # 1 time # 2 timer|4 timer|30 minutter # Antallet firedobles hver annen time, altså dobles det hver time.
34 # Hvorfor ser den blå linjen nesten flat ut? # Aksen må vise svært store tall # Bakteriene i kjøleskapet er døde|Melken er sur|Den har færre punkter # På en logaritmisk akse ville begge kurvene vært tydelige.
5 # Hvor mange bakterier er det ved 25 °C etter 10 timer hvis logfasen fortsetter? # 102 400 per mL # 51 200 per mL|32 000 per mL|256 000 per mL # 25 600 · 4 = 102 400, for det går to doblinger på to timer.`]],
  X: [["234", 2, r => { const n = r.av([1, 5, 10, 50, 100, 200]), d = r.av([20, 30]), k = r.hel(3, 7); return regne(`I en matrett er det ${n} ${n === 1 ? "bakterie" : "bakterier"} per gram. De deler seg hvert ${d}. minutt.\n\nHvor mange er det per gram etter ${tall(d * k)} minutter?`, n * 2 ** k, [{ t: `${tall(d * k)} minutter : ${d} minutter = ${k} doblinger.` }, { t: `$${n} \\cdot 2^{${k}} = ${tall(n * 2 ** k)}$.` }], { enhet: "per g", hint: "Finn hvor mange ganger antallet dobles.", hvis: { [tall(n * 2 * k)]: "Antallet dobles for hver runde. Du må bruke en potens av 2." } }); }],
    ["34", 1.6, r => { const m = r.av([4, 5, 15, 20, 25, 30, 37, 40, 60, 70]), a = SIM.bakterievekst.verdi({ temp: m, mat: "mye" }).antall, V = ["Nesten alle dør", "Antallet er omtrent som før", "Det blir flere, men under en million", "Det blir over en million"], k = a < 10 ? 0 : a < 1500 ? 1 : a < 1e6 ? 2 : 3; return { type: "valg", sp: `En matrett har 1000 bakterier per gram og god næring. Den står i 12 timer ved ${m} °C. Hva skjer med bakteriene ifølge modellen?`, svar: V[k], feil: V.filter((x, i) => i !== k), hint: "De fleste bakterier som gir matforgiftning, vokser raskest rundt 37 °C.", losning: k === 0 ? "Så høy temperatur ødelegger proteinene i bakteriene. Sporer og noen giftstoffer kan likevel tåle det." : k === 1 ? "Så kaldt arbeider enzymene svært sakte. Bakteriene lever, men deler seg nesten ikke." : `Modellen gir rundt ${tall(Number(a.toPrecision(2)))} per gram. Jo nærmere 37 °C, jo kortere er doblingstiden.` }; }],
    ["123", 1.4, r => { const mat = r.av(["mye", "lite"]), q = r.hel(0, 2), x = [{ sp: "Maten skal tåle å stå i 12 timer. Still inn temperaturen slik at antallet bakterier ikke kommer over 1500.", start: 25, maal: [100, 1500], ok: 4, h: "Hva gjør kjøleskapet?", l: "Under omtrent 10 °C vokser bakteriene i modellen nesten ikke. Et kjøleskap skal holde 4 °C." }, { sp: "Finn en temperatur som dreper nesten alle bakteriene.", start: 30, maal: [0, 10], ok: 70, h: "Hva gjør du med kylling før du spiser den?", l: "Over omtrent 50 °C dør bakteriene i modellen. I ekte mat bør kjernen i kylling bli over 70 °C, for noen arter tåler mer." }, { sp: "Finn en temperatur der bakteriene blir flere enn fem millioner på 12 timer.", start: 10, maal: [5e6, 1e12], ok: 37, h: "Hvor varmt er det der tarmbakteriene lever til vanlig?", l: "Nær 37 °C går veksten raskest. Derfor skal ikke mat stå lunken." }][q]; return { type: "sim", sp: x.sp + (mat === "lite" ? " Det er lite næring." : " Det er god næring."), sim: "bakterievekst", start: { temp: x.start, mat }, maal: { antall: x.maal }, riktige: { temp: x.ok, mat }, vis: ["temp"], hint: x.h, losning: x.l }; }]],
  rask: `Celle uten kjerne # prokaryot # eukaryot|virus|sopp
Bakterier formerer seg ved # deling # knoppskyting|pollen|egg
Ekstra DNA-ring # plasmid # kapsid|ribosom|nukleolus
Bakterie i yoghurt # melkesyrebakterie # salmonella|gjær|virus
Tåler koking # sporer # flageller|virus|pili
Gram-positiv farge # lilla # grønn|svart|rosa
Fotsopp er # sopp # bakterie|virus|insekt
Malaria smitter med # mygg # flått|vann|kaker
Best vekst for tarmbakterier # 37 °C # 4 °C|60 °C|80 °C
Tett lag på tenner # biofilm # kutikula|kapsid|emalje
Dobles hvert 20. min, 1 time # 8 ganger # 3 ganger|6 ganger|60 ganger
Giftstoff fra bakterie # toksin # hormon|enzym|kapsel`
});

/* ============================== IMMUNFORSVARET ============================== */
bio({
  id: "bi1-immun", navn: "Immunforsvaret", ikon: "🛡️", om: "Fra hud og slim til eteceller, T-celler, B-celler og hukommelse.", tips: "Er det det raske, medfødte forsvaret, eller det langsomme, spesifikke?",
  forklar: () => [
    { t: "Du får en flis i fingeren. Etter noen timer er stedet rødt, varmt, hovent og ømt. Det kjennes som en skade, men det meste er **forsvaret ditt** som arbeider. Kroppen har tre linjer: ytre sperrer, det **medfødte** forsvaret og det **ervervede**.", f: F.flyt(["1. Ytre sperrer: hud, slim, syre", "2. Medfødt forsvar: eteceller og betennelse, timer", "3. Ervervet forsvar: B- og T-celler, dager"], { farger: ["bla", "oransje", "lilla"] }) },
    { t: "Trykk på de ytre sperrene. De fleste mikrober kommer aldri lenger. **Lysozym** i tårer og spytt bryter ned celleveggen til bakterier, og de gode bakteriene tar plassen fra andre.", f: F.bilde("forsvar", { utforsk: true }) },
    { t: "Kommer mikrober inn, slipper skadde celler og mastceller ut stoffer som **histamin**. Årene utvider seg og lekker litt, så hvite blodceller og væske kommer til. Det er **betennelse**. **Makrofager** og andre **fagocytter** spiser bakterier. Dette skjer likt hver gang, uansett hvilken mikrobe det er.", f: F.flyt(["Skade og mikrober", "Histamin utvider årene", "Hvite blodceller strømmer til", "Fagocytter spiser mikrobene"], { farger: ["rod", "oransje", "bla", "gronn"] }) },
    { t: "Det ervervede forsvaret kjenner igjen **antigener**, molekyler på overflaten av mikrober. Trykk deg gjennom figuren og følg den riktige B-cellen og T-cellen. Fagocyttene viser fram biter av mikroben, og en **T-hjelpecelle** setter i gang resten.", f: F.bilde("immun", { utforsk: true }) },
    { t: "Kroppen har millioner av ulike B-celler, laget **før** du blir syk. Bare den som passer til antigenet, begynner å dele seg. Det heter **klonal seleksjon** og ligner på naturlig seleksjon i miniatyr. Noen blir **plasmaceller** som lager antistoff, andre blir **hukommelsesceller**.", f: F.flyt(["Millioner av ulike B-celler", "Antigenet passer til én", "Den deler seg mange ganger", "Plasmaceller og hukommelsesceller"], { farger: ["graa", "lilla", "bla", "gronn"] }) },
    { t: "**Antistoffer** er Y-formede proteiner. De dreper ikke mikroben selv. De **nøytraliserer** den, klumper mikrober sammen og merker dem, så fagocyttene kan spise dem. Celler som er infisert av virus, må drepes av **T-drepeceller**, for antistoffene kommer ikke inn i cellen.", f: spalter([["B-celler", "bla", ["lager antistoffer", "virker utenfor cellene", "bakterier, gifter, frie virus"]], ["T-drepeceller", "rod", ["dreper syke celler", "infiserte celler", "noen kreftceller"]]]) },
    { t: "Andre gang samme mikrobe kommer, er **hukommelsescellene** klare. Svaret kommer raskere og er sterkere, og du merker kanskje ikke at du var smittet. Det er dette en vaksine utnytter.", f: F.bilde("vaksine", { navn: ["svar1", "svar2", "svar3", "smitte"] }) },
    { t: "Forsvaret kan ta feil. Ved **allergi** reagerer det på noe ufarlig, med antistoffet IgE og histamin. Ved **autoimmun** sykdom angriper det egne celler, som ved diabetes type 1. Transplanterte organer kan bli **avstøtt**. **Vanlig feil:** å tro at et «sterkest mulig» immunforsvar alltid er best. **Husk:** medfødt er raskt og likt, ervervet er tregt, presist og husker.", f: F.tabell([["Feil", "Hva skjer"], ["allergi", "reagerer på pollen eller mat"], ["autoimmun", "angriper egne celler"], ["avstøting", "angriper et nytt organ"], ["immunsvikt", "for svakt forsvar"]]) }
  ],
  Q: `1 # Hva er den første sperren mot mikrober? # Huden og slimhinnene # Antistoffene|Hukommelsescellene|T-drepecellene # De ytre sperrene stopper det meste. #  # forsvar
1 # Hvilke celler spiser bakterier? # Fagocytter # Røde blodceller|Blodplater|Nerveceller # Makrofager og nøytrofile granulocytter er fagocytter. #  # immun ! spise
1 # Hvilke celler lager antistoffer? # Plasmaceller # T-drepeceller ~ T-drepeceller dreper infiserte celler.|Makrofager|Røde blodceller # Plasmaceller er B-celler som er blitt fabrikker for antistoffer.
1 # Hva er et antigen? # Et molekyl immunforsvaret kan kjenne igjen # Et protein som dreper alle slags bakterier|En hvit blodcelle som spiser mikrober|Et signalstoff som gir feber # Antigener sitter ofte på overflaten av mikrober.
1 # Hvorfor får du vanligvis ikke vannkopper to ganger? # Hukommelsesceller kjenner igjen viruset # Viruset dør etter ett år|Huden blir tykkere|Antistoffene varer evig uten nye celler # Viruset kan likevel ligge i nerveceller og gi helvetesild senere.
2 # Hvilke celler angriper HIV? # T-hjelpeceller # Plasmaceller|Røde blodceller|Blodplater # Når de er borte, får resten av forsvaret for lite hjelp.
2 # Hva gjør antistoffer med et virus i blodet? # Fester seg så viruset ikke kommer inn i celler # Spiser viruset og bryter det ned|Kutter arvestoffet til viruset i små biter|Får viruset til å bli en bakterie # Det kalles nøytralisering.
2 # Hva gjør histamin? # Utvider blodårene, så de lekker litt # Trekker sammen årene, så blodet stopper|Lager antistoffer mot det fremmede stoffet|Dreper virus inne i cellene # Det gir rødhet og hevelse, og hjelper hvite blodceller fram.
2 # Hva er en autoimmun sykdom? # Forsvaret angriper kroppens egne celler # Kroppen mangler hvite blodceller fra fødselen|En sykdom som smitter fra person til person|Forsvaret reagerer på pollen eller mat # Diabetes type 1, cøliaki og MS er eksempler.
2 # Hvilken del av forsvaret virker raskest? # Det medfødte # Det ervervede|Det er alltid like raskt|Hukommelsescellene ved første smitte # Det er klart fra fødselen og reagerer i løpet av timer.
2 # Hva er riktig om feber? # Den kan bremse mikrober og få forsvaret til å virke raskere # Den lages av bakteriene for at de skal vokse raskere|Den betyr alltid at antibiotika er nødvendig|Den viser at immunforsvaret har sluttet å virke # Mange barn får feber av virus og blir friske av seg selv. Søk hjelp med en gang hvis noen med feber er svært slapp eller stiv i nakken.
3 # Hvorfor tar det gjerne en uke før antistoffene kommer første gang? # Riktig B-celle må finnes og dele seg mange ganger # Antistoffene må først fraktes fra lungene til blodet|Mikroben må først være helt ute av kroppen|De røde blodcellene må lære å lage antistoff # Når B-cellene er blitt mange nok, kan de lage store mengder antistoff.
3 # Hvorfor er antistoffer ikke nok mot et virus som alt er inne i cellene? # De kommer ikke gjennom cellemembranen # De er for små|Viruset er laget av antistoffer|De virker bare i huden # Da må T-drepecellene drepe de infiserte cellene.
3 # Hvorfor passer antistoffet mot meslinger ikke mot røde hunder? # Formen passer bare til ett bestemt antigen # Røde hunder har ikke antigener|Antistoffene blir brukt opp|Det er bare T-celler mot røde hunder # Hvert antistoff har et bindingssted med en bestemt form.
3 # Hvorfor må noen bruke immundempende medisiner etter en transplantasjon? # Ellers kan T-cellene angripe det nye organet # Ellers får de for mange røde blodceller|Medisinen gjør det nye organet større|Da lærer kroppen blodtypen # Cellene i det nye organet har andre overflatemolekyler. Ulempen er større fare for infeksjoner.
3 # Hvorfor får noen elveblest eller pustevansker av nøtter? # Forsvaret reagerer med IgE og histamin # Kroppen mangler enzymet som bryter ned nøtter|Nøttene inneholder bakterier som gir betennelse|Nøttene er litt giftige for alle # Alvorlig allergi er farlig: Bruk adrenalinpenn hvis personen har det, og ring 113.
3 # Hvorfor kan morsmelk beskytte et spedbarn mot infeksjoner? # Den inneholder antistoffer fra moren # Den inneholder antibiotika|Den gir barnet nye B-celler for livet|Den gjør magesyren sterkere # Det kalles passiv immunitet. Den varer bare så lenge antistoffene finnes.
4 # Hvorfor kan en alvorlig forbrenning være farlig, selv om lungene er friske? # Den første sperren mot mikrober er borte # Varmen dreper antistoffene i hele kroppen|Nerveceller slutter å virke i lungene|Blodet blir for varmt # Pasienten mister også væske og varme gjennom skaden.
4 # Hvorfor kan et barn født uten T-hjelpeceller bli svært syk selv av svake mikrober? # Verken B-celler eller T-drepeceller får nok hjelp # Barnet kan ikke lage røde blodceller|Mikrobene blir sterkere når de møter et svakt forsvar|Fagocyttene angriper barnets egne celler # T-hjelpecellene samordner det ervervede forsvaret.
4 # Hvorfor er ikke antistoffer fra en annen person en varig løsning mot en sykdom? # Kroppen lager ikke egne hukommelsesceller # Antistoffene er for store til å komme ut i blodet|Kroppen gjør dem om til allergi mot giveren|De virker bare mot bakterier fra giveren # Antistoffene brytes ned i løpet av uker. Slik passiv immunitet kan likevel redde liv.
4 # En pasient har mange antistoffer mot cellene i sin egen skjoldbruskkjertel. Hva kan skje? # For lite tyroksin og lavt stoffskifte # For mye insulin|Ingenting, for egne celler er beskyttet|Bedre vern mot infeksjoner # Kjertelen kan bli ødelagt. Det er en vanlig autoimmun sykdom.
5 # To personer får samme virus. A har høye antistoffer etter 2 dager, B først etter 10. Hva er mest sannsynlig? # A har hatt viruset eller vaksine tidligere # A har et svakere medfødt forsvar enn B|B har tatt antibiotika før smitten|A er ikke smittet, bare allergisk # Raskt svar kommer fra hukommelsesceller.
5 # En mus får B-celler fra en mus som har vært syk. Etterpå tåler den smitten bedre. Hva viser det? # Immuniteten kan ligge i B-cellene # At musene er samme individ|At T-celler ikke trengs|At antistoffer lages i hjernen # For å vite om det er B-cellene alene, trengs også en gruppe som får andre celler.
5 # Hvorfor kan et svært aktivt immunforsvar være farlig ved en alvorlig infeksjon? # Betennelsen kan skade lunger og andre organer # Fagocyttene spiser opp alle de røde blodcellene|Kroppen bruker opp alle B-cellene for godt|Mikroben muterer raskere når det er mye antistoff # Kraftig betennelse kan gi mer skade enn viruset. Derfor kan dempende medisin noen ganger hjelpe.
35 # Hva hører til det ervervede immunforsvaret? # Antistoffer|T-drepeceller|Hukommelsesceller # Magesyre|Slim i nesen # Det ervervede forsvaret er spesifikt og husker.`,
  P: `1 # Immunforsvaret har både hvite blodceller og ytre sperrer. # Immunforsvaret består bare av antistoffer.
1 # Betennelse kan være en nyttig reaksjon. # Betennelse er alltid farlig.
2 # Antistoffer merker mikrober slik at fagocyttene lettere spiser dem. # Antistoffer spiser mikrober.
2 # Du har B-celler mot mange mikrober du aldri har møtt. # Kroppen lager B-celler først når du møter en ny mikrobe.
3 # Autoimmune sykdommer smitter ikke. # Autoimmune sykdommer smitter gjennom blod.
4 # Et for aktivt immunforsvar kan gi sykdom. # Jo mer aktivt immunforsvaret er, jo friskere er man alltid.`,
  B: `1 # antistoff # Y-formet protein som passer til ett antigen # antistoffer
1 # antigen # molekyl som immunforsvaret kjenner igjen # antigener
1 # hukommelsescelle # celle som husker en mikrobe i mange år # hukommelsesceller
2 # fagocytt # celle som spiser mikrober # fagocytter|etecelle
2 # makrofag # stor etecelle i vevet # makrofager
2 # T-hjelpecelle # celle som setter i gang resten av det ervervede forsvaret # T-hjelpeceller
2 # T-drepecelle # celle som dreper infiserte celler # T-drepeceller
2 # betennelse # rødhet, varme og hevelse når forsvaret virker # inflammasjon
3 # klonal seleksjon # bare de B- og T-cellene som passer, deler seg # =
3 # autoimmun # forsvaret angriper kroppens egne celler # =
3 # histamin # stoff som utvider blodårene ved betennelse og allergi # =
4 # passiv immunitet # immunitet fra antistoffer noen andre har laget # =`,
  D: `12 # forsvar # hud # den tette muren av døde celler
12 # forsvar # syre # det som dreper mikrober i maten
12 # forsvar # slim # det som fanger støv i luftveiene
12 # forsvar # taarer # væsken som skyller øynene
2 # forsvar # gode # mikrobene som tar plassen fra andre
123 # immun # spise # cellen som spiser bakterier
123 # immun # antistoff # Y-formede proteiner
123 # immun # plasma # cellen som er en fabrikk for antistoffer
123 # immun # husk # cellen som lever i mange år
234 # immun # hjelpe # cellen HIV angriper
234 # immun # drepe # cellen som dreper infiserte celler`,
  R: `12 # Hva skjer når du får bakterier i et sår? Sett i rekkefølge. # Bakterier kommer inn|Histamin utvider årene|Fagocytter kommer til|Bakteriene blir spist|Såret gror # Det medfødte forsvaret klarer ofte jobben alene.
23 # Sett det ervervede svaret i rekkefølge. # Fagocytten viser fram antigenet|T-hjelpecellen aktiveres|Riktig B-celle deler seg|Plasmaceller lager antistoff|Mikroben fjernes|Hukommelsesceller blir igjen # Hele prosessen tar gjerne en til to uker første gang.
34 # Du har allergi mot bjørkepollen. Sett hendelsene i rekkefølge. # Pollen kommer i nesen|Pollenet fester seg til IgE på mastceller|Mastcellene slipper ut histamin|Årene utvider seg og slim lages|Du nyser og nesen renner # Antihistaminer hindrer at histamin fester seg til reseptorene.`,
  A: `12 # Koble cellen til oppgaven. # makrofag = spiser mikrober|plasmacelle = lager antistoff|T-drepecelle = dreper infiserte celler|hukommelsescelle = husker mikroben|T-hjelpecelle = aktiverer resten
34 # Koble tilstanden til det som skjer. # allergi = reagerer på noe ufarlig|autoimmun sykdom = angriper egne celler|avstøting = angriper et transplantert organ|passiv immunitet = antistoffer laget av andre`,
  Y: `23 # B-celler lager [antistoffer|magesyre|histamin], og T-drepeceller dreper [infiserte celler|bakterier i vevet|røde blodceller]. T-hjelpecellene [samordner|spiser|stopper] forsvaret. # Hver celletype har sin egen oppgave.
45 # Ved andre gangs smitte er antistoffnivået [høyere|lavere|likt], og det stiger [raskere|saktere|like fort], fordi det finnes [hukommelsesceller|flere bakterier|mer histamin]. # Det kalles sekundærrespons.`,
  S: [{ g: "123", sp: "Sorter: medfødt eller ervervet forsvar?", k: ["Medfødt", "Ervervet"], t: `0 # magesyre dreper bakterier # ytre sperre
0 # makrofager spiser mikrober # likt for alle mikrober
0 # flimmerhår frakter slim oppover # ytre sperre
0 # betennelse etter en flis # rask reaksjon
1 # antistoffer mot meslinger # passer bare til ett virus
1 # hukommelsesceller etter vannkopper # spesifikk hukommelse
1 # T-drepeceller dreper en infisert celle # kjenner igjen antigenet
1 # B-celler som deler seg etter vaksine # klonal seleksjon` }, { g: "345", sp: "Sorter: aktiv eller passiv immunitet?", k: ["Aktiv", "Passiv"], t: `0 # du har hatt vannkopper # egne hukommelsesceller
0 # du er vaksinert mot stivkrampe # egne antistoffer
0 # kroppen lager antistoffer under en forkjølelse # eget svar
1 # et spedbarn får antistoffer i morsmelk # laget av moren
1 # fosteret får antistoffer gjennom morkaken # laget av moren
1 # en pasient får antistoffer mot en gift # laget utenfor kroppen
1 # en pasient får antistoffer fra blodgivere # laget av andre` }],
  K: [[() => F.tabell([["Prøve", "Hvite blodceller", "Antistoff mot X"], ["1, frisk", "6", "0"], ["1, dag 3", "14", "0"], ["1, dag 14", "9", "80"], ["2, dag 3", "12", "150"]]), "Pasient 1 og 2 ble smittet av samme virus X (hvite blodceller i milliarder per liter).", `23 # Hvorfor øker de hvite blodcellene til pasient 1 før antistoffene? # Det medfødte forsvaret reagerer først # Antistoffer lages av røde blodceller|Viruset lager hvite blodceller|Prøvene er byttet om # Antistoffene krever at riktig B-celle deler seg først.
34 # Hva tyder på at pasient 2 har møtt viruset før? # Mange antistoffer alt på dag 3 # Flest hvite blodceller av de to|Færre hvite blodceller enn pasient 1 på dag 14|Samme symptomer som pasient 1 # Et raskt svar kommer fra hukommelsesceller.
5 # Hva kan du ikke slutte av tabellen? # Om pasient 2 ble smittet eller vaksinert tidligere # Om pasient 1 lagde antistoffer mot viruset|Om de hvite blodcellene økte hos pasient 1|Om pasient 2 hadde flere antistoffer på dag 3 # Både smitte og vaksine gir hukommelsesceller.`], [() => kurver([["antistoff", [[0, 0], [7, 5], [14, 40], [28, 15], [60, 10], [61, 10], [66, 150], [75, 300], [100, 220]], "bla"]], { y: "antistoff (relativt)", x: "dager" }), "Grafen viser antistoff mot en mikrobe i en person (y) gjennom 100 dager (x). Personen ble smittet på dag 0 og dag 60.", `23 # Når er antistoffnivået høyest? # Rundt dag 75 # Rundt dag 14|Rundt dag 60|Rundt dag 28 # Den andre toppen er høyest.
34 # Hvor mye høyere er den andre toppen enn den første? # Omtrent 7–8 ganger # Omtrent 2 ganger|Omtrent 20 ganger|Like høy # 300 : 40 = 7,5.
45 # Hvorfor stiger kurven etter bare noen dager andre gang? # Hukommelsesceller deler seg med en gang # Antistoffene fra første gang er blitt flere|Mikroben er mye svakere|B-celler trengs ikke lenger # Det finnes flere celler som passer, og de reagerer raskere.`]],
  X: [["34", 1.6, r => { const f = r.av(["A", "B", "AB", "0"]), m = r.av(["A", "B", "AB", "0"]), har = { A: ["A"], B: ["B"], AB: ["A", "B"], 0: [] }, ok = har[m].every(x => har[f].includes(x)); return { type: "valg", sp: `En pasient har blodtype ${f}. Kan pasienten få røde blodceller fra en giver med blodtype ${m}? Se bare på ABO-systemet.`, svar: ok ? "Ja, pasienten har ikke antistoff mot giverens celler" : "Nei, pasienten har antistoff som får cellene til å klumpe seg", feil: ok ? ["Nei, for alle blodtyper har antistoff mot hverandre", "Nei, bare personer med samme navn på blodtypen kan gi", "Ja, men bare hvis giveren er yngre"] : ["Ja, antistoffer finnes bare i giverens blod", "Ja, for blodtype betyr bare noe for plasma", "Nei, for giveren har for få blodceller"], hint: `Hvilke antistoffer har en person med blodtype ${f} i plasma?`, losning: ok ? `${f} har ${f === "AB" ? "ingen av antistoffene" : f === "0" ? "begge antistoffene" : f === "A" ? "bare antistoff mot B" : "bare antistoff mot A"}, og cellene fra ${m} har ${m === "0" ? "ingen av antigenene" : `${har[m].join("- og ")}-antigen`}. Da går det.` : `Cellene fra ${m} har ${har[m].join("- og ")}-antigen, og ${f} har antistoff mot ${har[m].filter(x => !har[f].includes(x)).join(" og ")}. Det kan være livsfarlig.` }; }],
    ["45", 1.7, r => { const d = r.av([6, 8, 12]), k = r.hel(4, 8), n = 2 ** k; return regne(`Etter smitte deler riktig B-celle seg hver ${d}. time. Det starter med én celle.\n\nHvor mange finnes etter ${k * d} timer hvis ingen dør?`, n, `${k * d} : ${d} = ${k} delinger. $2^{${k}} = ${tall(n)}$. Slik blir det nok celler til at antistoffnivået kan stige.`, { enhet: "celler", hint: "Antallet dobles for hver deling." }); }]],
  rask: `Spiser bakterier # fagocytt # plasmacelle|blodplate|nervecelle
Lager antistoffer # plasmacelle # makrofag|T-drepecelle|blodplate
Dreper infiserte celler # T-drepecelle # B-celle|blodplate|rød blodcelle
Samordner forsvaret # T-hjelpecelle # makrofag|blodplate|nervecelle
Husker mikrober # hukommelsescelle # makrofag|rød blodcelle|plasmacelle
Formen på et antistoff # Y # O|spiral|kube
Kjennes igjen av antistoff # antigen # hormon|enzym|kapsid
Gir allergireaksjon # histamin # insulin|EPO|ADH
Angriper egne celler # autoimmun # allergi|virus|refleks
Raskest # medfødt forsvar # ervervet forsvar|vaksine|antistoffer
Dreper bakterier i tårer # lysozym # pepsin|lipase|galle
Fra mor til barn # passiv immunitet # aktiv immunitet|vaksine|allergi`
});

/* ============================== VAKSINER ============================== */
bio({
  id: "bi1-vaksiner", navn: "Vaksiner", ikon: "💉", om: "Hvordan ulike vaksiner gir hukommelse, og hvordan de beskytter befolkningen.", tips: "Skill mellom hva vaksinen gjør med én person og hva den gjør med smitten i en befolkning.",
  forklar: () => [
    { t: "Kopper drepte millioner av mennesker hvert år. I 1980 ble sykdommen erklært utryddet. Det er den eneste sykdommen hos mennesker som er helt utryddet, og det skjedde med **vaksiner**. Hvordan kan en sprøyte lære kroppen noe?", f: F.flyt(["Ufarlig antigen eller oppskrift", "B- og T-celler aktiveres", "Hukommelsesceller lages", "Ekte mikrobe møter et klart forsvar"], { farger: ["gronn", "bla", "lilla", "oransje"] }) },
    { t: "Trykk på kurven. Vaksinen gir samme svar som en første smitte, uten sykdommen. Neste dose vekker hukommelsescellene, så nivået blir høyere og varer lenger. Derfor trengs ofte **flere doser**.", f: F.bilde("vaksine", { utforsk: true }) },
    { t: "Det finnes flere typer. **Levende, svekkede** (MMR) kan formere seg litt og gir ofte sterkt svar. **Inaktiverte** (drepte mikrober, for eksempel vaksinen mot polio i Norge) kan ikke gi sykdommen. **Deler** av mikroben (HPV) eller giftstoff som er gjort ufarlig (stivkrampe) er svært trygge. **mRNA-vaksiner** gir cellene oppskriften på ett protein.", f: F.tabell([["Type", "Inneholder", "Eksempel"], ["levende, svekket", "svak mikrobe", "MMR"], ["inaktivert", "drept mikrobe", "polio (i Norge)"], ["delvaksine", "protein eller sukker", "HPV"], ["toksoid", "ufarlig giftstoff", "stivkrampe"], ["mRNA", "oppskrift på et protein", "covid-19"]]) },
    { t: "mRNA-et er i en fettdråpe som smelter sammen med cellemembranen. Ribosomene lager proteinet, og immunforsvaret lærer det å kjenne. mRNA-et går **ikke** inn i cellekjernen, endrer ikke DNA og brytes ned etter kort tid.", f: F.flyt(["Fettdråpe med mRNA", "mRNA i cytoplasma", "Ribosomene lager proteinet", "Immunforsvaret kjenner det igjen", "mRNA brytes ned"], { farger: ["gul", "bla", "lilla", "gronn", "graa"] }) },
    { t: "Når mange er immune, finner mikroben få nye verter. Da beskyttes også spedbarn og syke som ikke kan vaksineres: **flokkimmunitet**. Hvor mange som må være immune, avhenger av hvor smittsom sykdommen er: $1 - \\frac{1}{R_0}$. Meslinger har R₀ på 12–18. Derfor må omtrent 95 % være immune.", f: F.soyler([["polio", 80], ["difteri", 85], ["røde hunder", 85], ["meslinger", 95]], { enhet: "% som må være immune (omtrent)", over: true }) },
    { t: "Vaksiner er godt undersøkt før de brukes: først i lab, så i tre faser på mennesker, og deretter overvåkes de videre. **Vanlige bivirkninger** er vondt i armen og litt feber: tegn på at forsvaret arbeider. Alvorlige reaksjoner er svært sjeldne. Påstanden om at MMR gir autisme er undersøkt i mange store studier, og den stemmer ikke.", f: F.flyt(["Laboratoriet og dyreforsøk", "Fase 1: få personer, sikkerhet", "Fase 2: hundrevis, dose", "Fase 3: tusenvis, virker den?", "Overvåkes etter godkjenning"], { farger: ["graa", "gul", "oransje", "bla", "gronn"] }) },
    { t: "I Norge får barn tilbud om gratis vaksiner på helsestasjonen og skolen, i **barnevaksinasjons\u00ADprogrammet**. Det er frivillig. HPV-vaksinen på 7. trinn beskytter mot virus som kan gi kreft. **Vanlig feil:** å tro at vaksinen gir den samme sykdommen. **Husk:** ufarlig antigen, hukommelse, flokkimmunitet.", f: F.utvikling([], { enhet: "tilfeller per 100 000", b: 390, serier: [["en sykdom i et tenkt land", [[1950, 420], [1955, 440], [1960, 400], [1965, 180], [1970, 35], [1980, 6], [1990, 2], [2000, 1]], "bla"]] }) }
  ],
  Q: `1 # Hva lager kroppen etter en vaksine? # Antistoffer og hukommelsesceller # Antibiotika|Røde blodceller|Virus som gjør deg syk # Det er kroppens eget immunforsvar som gjør jobben.
1 # Hvilken sykdom er utryddet i verden med vaksine? # Kopper # Influensa|Malaria|Forkjølelse # Det siste tilfellet i naturen var i 1977.
1 # Hva er en vanlig, ufarlig bivirkning av en vaksine? # Vondt i armen # Permanent endret DNA|Bakterieinfeksjon i lungene|Allergi mot vann # Noen får også litt feber et døgn eller to.
1 # Hva heter det at mange immune beskytter dem som ikke er immune? # Flokkimmunitet # Passiv immunitet|Autoimmunitet|Resistens # Mikroben finner få nye verter.
1 # Hvor får elever i Norge de fleste vaksinene i skolealderen? # På skolen av helsesykepleier # På apoteket hver uke|Hjemme av foreldrene|På sykehuset ved innleggelse # Barnevaksinasjonsprogrammet er gratis og frivillig.
2 # Hvorfor trengs flere doser av noen vaksiner? # Hukommelsescellene gir et sterkere svar hver gang # Den første dosen er bare vann|Vaksinen virker bare på en arm av gangen|Antistoffene fra første dose er giftige # Svaret blir høyere og varer lenger.
2 # Hva inneholder en toksoidvaksine, for eksempel mot stivkrampe? # Et giftstoff som er gjort ufarlig # Levende stivkrampebakterier|DNA fra bakterien|Antistoffer fra en syk person # Kroppen lager antistoffer som stopper giften.
2 # Hva gjør mRNA-et i en mRNA-vaksine? # Gir cellen oppskriften på et protein # Skriver om DNA-et i kjernen|Dreper bakterier|Blir til antistoff # Ribosomene lager proteinet, og mRNA-et brytes ned etter kort tid.
2 # Hvorfor kan et spedbarn være beskyttet uten å være vaksinert selv? # De rundt det er immune # Spedbarn kan ikke bli syke|Moren kan gi vaksinen videre|Virus lever ikke i babyer # Det er en av grunnene til at voksne bør holde vaksinene sine oppdatert.
2 # Hva hindrer HPV-vaksinen? # Infeksjon med virus som kan gi kreft # Alle seksuelt overførbare infeksjoner|Kreft som alt har startet|Graviditet # HPV kan gi kreft i blant annet livmorhalsen og halsen. Den tilbys alle på 7. trinn.
3 # Hvorfor kan personer med svært svakt immunforsvar ikke få levende vaksiner? # Den svekkede mikroben kan formere seg for mye # Vaksinen gjør forsvaret for sterkt|Vaksinen inneholder antibiotika|Vaksinen endrer DNA-et deres # De er derfor avhengige av at andre er vaksinert.
3 # Hvorfor må man vaksinere mot influensa hvert år? # Viruset endrer overflateproteinene sine # Kroppen glemmer alle virus etter ett år|Vaksinen er laget av antibiotika|Viruset blir til en bakterie # Hukommelsescellene passer dårligere til de nye variantene.
3 # Hvorfor må mer enn 90 % være immune mot meslinger, men bare rundt 80 % mot polio? # Én med meslinger smitter mange flere # Meslingvaksinen virker dårligst|Polio finnes ikke|Meslinger smitter bare barn # Jo høyere R₀, jo flere må være immune for at R skal falle under 1.
3 # Hvorfor er vaksiner ikke det samme som antistoffer fra blod? # Vaksiner gir egne hukommelsesceller # Antistoffer gir varig hukommelse|Vaksiner virker uten hvite blodceller|Antistoffer er laget av virus # Vaksiner gir aktiv immunitet. Ferdige antistoffer gir passiv immunitet som er kortvarig.
4 # I et område faller vaksinasjonen fra 96 % til 85 %. Hva er det rimeligste å vente? # Meslinger kan begynne å spre seg igjen # Vaksinen slutter å virke hos alle|Ingenting, for 85 % er et flertall|Polio blir vanligere enn meslinger # 85 % er under grensen for meslinger. Lommer der enda færre er vaksinert, er mest utsatt.
4 # Kopper kunne utryddes, men influensa kan ikke utryddes med dagens vaksiner. Hvorfor? # Koppevirus endret seg lite og fantes bare hos mennesker # Influensa er en bakterie|Koppevaksinen var levende antibiotika|Kopper var ikke smittsomt # Influensa muterer raskt og finnes også hos fugler og griser.
4 # En ungdom sier at vaksiner er unødvendige fordi ingen får polio lenger. Hva er det beste svaret? # Vaksinen er grunnen til at vi ikke ser sykdommen # Polio har aldri funnes i Norge|Polio smitter ikke mellom mennesker|Vaksinen virker bare mot meslinger # Viruset finnes fortsatt i noen få land. Uten vaksine kan det komme tilbake.
4 # Hvorfor testes en ny vaksine på titusenvis av personer? # For å finne sjeldne bivirkninger og se om den virker # For at forskerne skal slippe kontrollgruppe|Fordi alle må få den samme dagen|For å lage flere antistoffer til salg # En bivirkning hos 1 av 10 000 finnes ikke i en gruppe på 100.
5 # I en studie fikk halvparten vaksine og halvparten saltvann. Verken deltakerne eller legene visste hvem som fikk hva. Hvorfor? # Forventninger skal ikke påvirke resultatet # Saltvann er en vaksine|Da trengs færre deltakere|Da blir alle beskyttet # Det kalles et dobbeltblindt forsøk. Alle ble testet på samme måte.
5 # Under et utbrudd er 60 % av de syke vaksinert. Noen sier at vaksinen ikke virker. Hvilken opplysning trenger du? # Hvor stor andel av alle som er vaksinert # Hvor mange doser som er kastet|Hvilket land viruset kom fra|Alderen på legene # Hvis 95 % er vaksinert, og bare 60 % av de syke er det, er vaksinerte klart underrepresentert.
5 # To vaksiner har samme effekt. A gir vondt i armen hos 80 %, B hos 30 %, men B krever fryser på −70 °C. Hva må vurderes før et land velger? # Hvordan vaksinen skal lagres og fraktes # Bare hvilken som gir mest vondt|Bare hva B inneholder|Ingenting, for effekten er lik # Et valg handler om både effekt, bivirkninger, pris og hva som er mulig i praksis.
35 # Hva kan flokkimmunitet beskytte? # Spedbarn som er for små for vaksinen|Personer med kreftbehandling|De få som vaksinen ikke virker hos # Personer som har fått stivkrampebakterier i et sår|Dyr i skogen # Stivkrampe smitter ikke mellom mennesker. Derfor må hver enkelt ha egen beskyttelse.`,
  P: `1 # En vaksine trener immunforsvaret. # En vaksine dreper viruset direkte i blodet.
1 # De fleste bivirkninger går over på et par dager. # Vaksiner gir ofte den samme sykdommen de skal beskytte mot.
2 # mRNA-vaksiner endrer ikke DNA-et i cellekjernen. # mRNA-vaksiner endrer genene dine.
2 # Vaksiner beskytter også andre når smitten bremses. # Vaksiner virker bare på den som får dem.
3 # MMR-vaksinen gir ikke autisme. # MMR-vaksinen gir autisme hos mange barn.
4 # En vaksine kan være svært nyttig selv om den ikke gir full beskyttelse. # En vaksine er bare nyttig hvis den virker hos alle.`,
  B: `1 # vaksine # noe som gir immunitet uten å gi sykdommen # vaksiner
1 # flokkimmunitet # så mange er immune at mikroben ikke sprer seg # =
2 # svekket vaksine # vaksine med levende mikrober som er gjort svake # levende, svekket vaksine|levende svekket vaksine
2 # inaktivert vaksine # vaksine med drepte mikrober # =
2 # mRNA-vaksine # vaksine som gir cellene oppskriften på et protein # =
2 # toksoid # giftstoff som er gjort ufarlig # =
3 # booster # ekstra dose som vekker hukommelsescellene # påfyllsdose
3 # bivirkning # uønsket virkning av en vaksine eller medisin # bivirkninger
4 # vaksineeffekt # hvor mye risikoen for sykdom går ned hos vaksinerte # effekt`,
  D: `12 # vaksine # dose1 # øyeblikket kroppen lærer antigenet å kjenne
12 # vaksine # svar1 # det første og svakeste svaret
12 # vaksine # svar2 # svaret etter den andre dosen
123 # vaksine # svar3 # det raske svaret når den ekte mikroben kommer
123 # vaksine # uten # kurven til en person som aldri er vaksinert
2 # vaksine # smitte # dagen personen møter den ekte mikroben`,
  R: `12 # Sett hendelsene etter en vaksine i rekkefølge. # Vaksinen settes|Fagocytter tar opp antigenet|T-hjelpeceller aktiveres|B-celler deler seg|Antistoffer og hukommelsesceller lages|Den ekte mikroben stoppes raskt # Kroppen trenger ofte to uker før beskyttelsen er god.
23 # Sett trinnene i utviklingen av en vaksine i rekkefølge. # forsøk i laboratoriet|fase 1 med få friske personer|fase 2 med noen hundre|fase 3 med mange tusen|godkjenning|overvåking # Fase 1 handler mest om sikkerhet, fase 3 om virkningen i en stor gruppe.
45 # Sett sykdommene etter hvor stor andel som må være immune, lavest først. # influensa, R₀ rundt 1,5|covid-19 fra 2020, R₀ rundt 3|kikhoste, R₀ rundt 13|meslinger, R₀ rundt 15 # 1 − 1/R₀ gir omtrent 33 %, 67 %, 92 % og 93 %.`,
  A: `12 # Koble vaksinetypen til innholdet. # levende, svekket = en svak utgave av mikroben|inaktivert = drepte mikrober|delvaksine = ett protein eller sukker|mRNA = oppskrift på et protein|toksoid = et ufarlig giftstoff
34 # Koble tallet til betydningen. # R₀ = nye smittede per syk når ingen er immune|dekningsgrad = andelen som er vaksinert|vaksineeffekt = hvor mye risikoen faller|1 − 1/R₀ = andelen som må være immune`,
  Y: `23 # En vaksine gir [aktiv|passiv|ingen] immunitet, fordi kroppen lager egne [hukommelsesceller|virus|røde blodceller]. Antistoffer gjennom morkaken gir [passiv|aktiv|varig] immunitet. # Bare det kroppen lager selv, gir hukommelse.
45 # I en by er 90 % vaksinert, og vaksinen virker hos 95 % av dem. Da er omtrent [86 %|95 %|90 %] av alle immune av vaksinen. For meslinger er det [for lite|nok|for mye]. # 0,90 · 0,95 = 0,855. Målet er omtrent 95 % immune.`,
  S: [{ g: "123", sp: "Sorter: er dette en vaksinevirkning på den enkelte eller på befolkningen?", k: ["Den enkelte", "Befolkningen"], t: `0 # kroppen lager hukommelsesceller # hos den som er vaksinert
0 # du kan bli mindre syk hvis du blir smittet # personlig vern
0 # vondt i armen et døgn # bivirkning hos den ene
1 # nyfødte på sykehuset slipper meslinger # smitten når ikke fram
1 # kopper er borte fra hele verden # alle er beskyttet
1 # et utbrudd stopper av seg selv # R er under 1
1 # færre sykehussenger er fulle av syke # lavere smitte i samfunnet` }, { g: "345", sp: "Sorter påstandene: riktig eller feil?", k: ["Riktig", "Feil"], t: `0 # mRNA fra en vaksine brytes ned etter kort tid # det går ikke inn i kjernen
0 # noen få får sterkere bivirkninger, og derfor overvåkes vaksiner videre # systemet oppdager det
0 # levende vaksiner gir ofte et sterkt og langvarig svar # viruset formerer seg litt
0 # en vaksine kan redusere alvorlig sykdom uten å stoppe all smitte # mange vaksiner virker slik
1 # antibiotika kan erstatte vaksiner mot virus # de virker ikke på virus
1 # vaksiner er unødvendige når sykdommen er sjelden # da kan den komme tilbake
1 # har man god hygiene, trengs ikke vaksine mot stivkrampe # bakterien finnes i jord` }],
  K: [[() => F.tabell([["Gruppe", "Deltakere", "Ble syke"], ["vaksine", "20 000", "10"], ["saltvann", "20 000", "200"]]), "Tabellen viser resultatene fra en tenkt vaksinestudie etter seks måneder.", `23 # Hvor mange ganger så mange ble syke i saltvannsgruppen? # 20 ganger # 190 ganger|2 ganger|10 ganger # 200 : 10 = 20.
34 # Hva er vaksineeffekten? # 95 % # 20 %|5 %|10 % # Risikoen gikk ned med (200 − 10) : 200 = 0,95.
5 # Betyr 95 % effekt at 5 % av de vaksinerte blir syke? # Nei, risikoen er 95 % lavere enn hos de uvaksinerte # Ja, akkurat 5 %|Ja, men bare det første året|Nei, det betyr at 95 % av alle er vaksinert # Her ble 0,05 % av de vaksinerte syke, mot 1 % av dem uten.`], [() => F.utvikling([], { enhet: "%", b: 390, fraNull: false, serier: [["vaksinert", [[2005, 96], [2010, 96], [2013, 91], [2016, 84], [2018, 88], [2022, 95]], "bla"], ["immune som trengs", [[2005, 95], [2022, 95]], "rod"]] }), "Grafen viser andelen toåringer som var vaksinert mot meslinger i et tenkt land.", `23 # Når var dekningen lavest? # 2016 # 2005|2013|2022 # Den blå kurven er lavest i 2016.
34 # I hvilket tidsrom var risikoen for meslingutbrudd størst? # Rundt 2014–2018 # Rundt 2005–2008|Rundt 2021–2022|Den var like stor hele tiden # Da var dekningen langt under grensen på 95 %.
5 # I 2022 er dekningen 95 % i snitt. Hvorfor kan det likevel komme utbrudd? # Noen byer kan ha mye lavere dekning # Vaksinen virker bare annethvert år|Grensen gjelder ikke barn|Meslinger er en bakterie # Et snitt skjuler forskjeller. Meslinger finner gruppene der færrest er immune.`]],
  X: [["34", 2.2, r => { const r0 = r.av([1.5, 2, 2.5, 3, 4, 5, 6, 8, 10, 12, 15]), a = avr((1 - 1 / r0) * 100); return regne(`En sykdom har R₀ = ${tall(r0)}.\n\nHvor mange prosent må være immune for flokkimmunitet? Rund av til helt tall.`, a, [{ t: "Formel: $1 - \\frac{1}{R_0}$." }, { t: `$1 - \\frac{1}{${tall(r0)}} \\approx ${tall(avr(1 - 1 / r0, 3))}$, altså omtrent ${a} %.` }], { enhet: "%", tol: .6, hint: "R skal bli under 1 når bare noen kan smittes." }); }],
    ["345", 2, r => { const n = r.av([5000, 10000, 20000]), k = r.av([60, 80, 100, 200]), e = r.av([60, 70, 80, 90, 95]), v = k * (100 - e) / 100; return regne(`I en studie får ${tall(n)} vaksine og ${tall(n)} narremiddel. ${k} i kontrollgruppen og ${tall(v)} i vaksinegruppen blir syke.\n\nHva er vaksineeffekten i prosent?`, e, [{ t: `Nedgang: ${k} − ${tall(v)} = ${tall(avr(k - v, 1))}.` }, { t: `$\\frac{${tall(avr(k - v, 1))}}{${k}} \\cdot 100\\,\\% = ${e}\\,\\%$.` }], { enhet: "%", tol: .6, hint: "Hvor stor del av tilfellene er borte i vaksinegruppen?" }); }]],
  rask: `Vaksine gir # hukommelsesceller # antibiotika|røde blodceller|bakterier
Utryddet sykdom # kopper # influensa|malaria|difteri
Flokkimmunitet beskytter # de uvaksinerte # bare de vaksinerte|ingen|bakteriene
mRNA går inn i # cytoplasma # cellekjernen|DNA|mitokondriet
Levende, svekket # MMR # stivkrampe|HPV|mRNA
Høy R₀ # meslinger # influensa|kopper|polio
Ufarlig giftstoff # toksoid # antistoff|antigen|histamin
Immunitet av vaksine # aktiv # passiv|autoimmun|medfødt
HPV kan gi # kreft # influensa|astma|gikt
1 av 5 blir syke, andel # 20 % # 5 %|15 %|50 %
Ekstra dose # booster # kapsid|fase 1|plasmid
Trengs for R₀ = 2 # 50 % # 20 %|75 %|100 %`
});

/* ============================== ANTIBIOTIKA ============================== */
bio({
  id: "bi1-antibiotika", navn: "Antibiotika og resistens", ikon: "💊", om: "Hvordan antibiotika virker på bakterier, og hvorfor de kan slutte å virke.", tips: "Hvem overlever behandlingen, og hva gir de videre?",
  forklar: () => [
    { t: "I 1928 la Alexander Fleming merke til at bakterier ikke vokste rundt en flekk med muggsopp. Soppen lagde **penicillin**. Antibiotika har reddet millioner av liv siden den gang. Men noen bakterier dør ikke lenger. Hvorfor?", f: F.flyt(["Muggsopp i skålen", "Bakteriene rundt dør", "Stoffet er penicillin", "Fra 1940-årene som medisin"], { farger: ["gronn", "oransje", "bla", "lilla"] }) },
    { t: "Antibiotika virker ved å treffe noe **bakterier har, men ikke vi**. **Penicillin** hindrer celleveggen i å bli laget, så bakterien sprekker. Andre stopper ribosomene hos bakterier, kopieringen av DNA eller viktige enzymer. Vi har ikke cellevegg, og ribosomene våre er litt annerledes.", f: F.tabell([["Angriper", "Virkning", "Eksempel"], ["cellevegg", "bakterien sprekker", "penicillin"], ["ribosom", "ingen proteiner", "tetrasyklin"], ["DNA-kopiering", "kan ikke dele seg", "ciprofloksacin"], ["enzymer", "mangler byggesteiner", "trimetoprim"]]) },
    { t: "Trykk og følg figuren. I en stor gruppe bakterier finnes det av og til én som har en **mutasjon** og tåler medisinen. Den oppsto **før** behandlingen, ved en tilfeldighet. Når medisinen dreper de andre, får den resistente all plassen.", f: F.bilde("resistens", { utforsk: true }) },
    { t: "Dette er **naturlig seleksjon** på dager i stedet for tusenvis av år. **Medisinen lager ikke resistensen, den velger den ut.** Bakterier kan også gi genet videre på et **plasmid** til andre bakterier, til og med andre arter. Da kan en bakterie bli resistent mot flere medisiner på én gang.", f: spalter([["Loddrett", "bla", ["fra mor til datter", "ved celledeling"]], ["Vannrett", "rod", ["plasmid mellom celler", "også til andre arter"]]]) },
    { t: "Hvordan tåler de medisinen? Noen lager et **enzym som ødelegger** den (betalaktamase), noen **pumper** den ut, noen endrer det den skal feste seg til. Vi kan ikke stoppe mutasjoner, men vi kan gjøre det mindre lønnsomt å være resistent: bruke antibiotika **bare når det trengs**.", f: F.flyt(["Enzymet kutter medisinen", "Pumper sender den ut", "Målet er endret", "Mindre medisin slipper inn"], { farger: ["oransje", "lilla", "bla", "graa"] }) },
    { t: "I verden anslås det at **1,27 millioner** døde direkte av resistente bakterier i 2019, og nesten **5 millioner** dødsfall hadde sammenheng med resistens. Norge har lav forekomst, blant annet fordi legene skriver ut lite og smalt. Antibiotika til oppdrettsfisk er redusert med omtrent 99 % siden 1987, mest takket være vaksiner til fisken. Vi er likevel avhengige av andre land.", f: F.soyler([["knyttet til resistens", 4.95], ["direkte av resistens", 1.27]], { enhet: "døde i verden i 2019 (millioner)", over: true }) },
    { t: "I laboratoriet kan bakteriene testes i en skål. **Hemningssonen** rundt tabletten viser hvor godt medisinen virker. Legen bør helst velge et **smalspektret** middel, som treffer få arter og skåner tarmfloraen.", f: F.flyt(["Bakterier spres på en skål", "Tabletter med ulike medisiner", "Klar sone uten bakterier", "Stor sone: medisinen virker"], { farger: ["bla", "gul", "gronn", "oransje"] }) },
    { t: "**Hva kan du gjøre?** Ikke be om antibiotika mot forkjølelse. Bruk medisinen slik legen sier, og aldri rester eller andres. Lever rester til apoteket. Vask hendene, og ta vaksinene. **Vanlig feil:** å tro at det er kroppen som blir resistent. Det er bakterien. **Husk:** seleksjon, plasmider, bare når det trengs.", f: F.bilde("resistens", { navn: ["vanlig", "motst", "medisin", "overlever", "former"] }) }
  ],
  Q: `1 # Hva virker antibiotika mot? # Bakterier # Virus|Sopp og virus|Alle mikrober # Derfor hjelper de ikke mot forkjølelse og influensa.
1 # Hvem blir resistent mot antibiotika? # Bakteriene # Pasienten ~ Kroppen din blir ikke resistent. Bakterien i kroppen blir det.|Viruset|Tarmcellene # Resistente bakterier kan smitte videre til andre.
1 # Hva lagde Flemings muggsopp? # Penicillin # Insulin|Et virus|Et enzym som øker veksten # Han oppdaget det i 1928.
1 # Hva bør du gjøre med antibiotika som er til overs? # Levere dem til apoteket # Gi dem til en venn med vondt i halsen|Skylle dem ned i toalettet|Spare dem til neste gang # Rester i naturen kan bidra til resistens, og feil medisin kan skade.
1 # Hva hjelper mot en vanlig forkjølelse? # Hvile og tid # En uke med penicillin|To typer antibiotika|En vaksine mot stivkrampe # Forkjølelse skyldes virus og går over av seg selv.
2 # Hvordan virker penicillin? # Hindrer at celleveggen blir laget # Dreper cellekjernen|Fjerner vannet i blodet|Kutter DNA i kroppens celler # Vann strømmer inn i bakterien ved osmose, og den sprekker.
2 # Hvor får en bakterie resistens fra? # Mutasjon eller gener fra andre bakterier # Fra immunforsvaret til pasienten|Fra vaksiner pasienten har fått tidligere|Fra virus som gjør bakterien sterkere # Genene følger ofte med på plasmider.
2 # Hva er et smalspektret antibiotikum? # Et som virker på få typer bakterier # Et som virker på både virus og bakterier|Et som bare virker i svært små doser|Et som virker på nesten alle bakterier # Det skåner de nyttige bakteriene mer enn et bredspektret.
2 # Hva betyr det at bakterien lager betalaktamase? # Den bryter ned medisiner som penicillin # Den pumper medisinen ut av cellen|Den lager en cellevegg som er mye tykkere|Den kan leve uten næring i mange uker # Noen medisiner har et ekstra stoff som hemmer enzymet.
2 # Hvorfor er antibiotika trygge for cellene våre? # De treffer strukturer bare bakterier har # De blir værende i tarmen hele tiden|Cellene våre bryter dem ned før de virker|De er så små at cellene ikke merker dem # Cellevegg og bakterieribosomer mangler hos oss. Bivirkninger finnes likevel.
3 # Hvorfor er det feil å si at antibiotika «gjør» bakterier resistente? # Variasjonen er der fra før, og medisinen velger ut # Bakteriene lærer å tåle medisinen av pasienten|Bare virus kan bli resistente mot medisiner|Medisinen dreper alltid alle bakteriene til slutt # Ulike bakterier har ulike gener. De som tåler medisinen, får flest etterkommere.
3 # Hvorfor er resistens et problem for kreftpasienter? # De har lettere for å få infeksjoner som må behandles # Cellegiften gjør at bakteriene muterer til virus|Kreftcellene gir resistensgener til bakteriene|Antibiotika virker på kreftcellene, men ikke på bakterier # Cellegift gir færre hvite blodceller. Uten virksomme antibiotika blir operasjoner og kreftbehandling farligere.
3 # Hvorfor kan resistens spre seg fra én bakterieart til en annen? # Plasmider kan flyttes mellom arter # Alle arter får samme mutasjon samtidig|Medisinen gjør ulike arter like|Artene smelter sammen til én # Slik kan en ufarlig tarmbakterie gi resistensgener til en som gjør oss syke.
3 # Hvorfor er det nyttig å vente på prøvesvar når det går? # Da kan legen velge det som treffer akkurat denne bakterien # Da rekker bakterien å bli svakere av seg selv|Da kan legen gi flere ulike antibiotika samtidig|Da blir pasienten resistent før medisinen gis # Er pasienten alvorlig syk, begynner man likevel med en gang.
3 # Hva er riktig om bakteriene i tarmen under en antibiotikakur? # Noen resistente overlever og kan bli flere # Alle blir borte og kommer aldri tilbake|De blir til virus|De blir immune mot hverandre # Derfor kan resistente bakterier finnes i tarmen i måneder etterpå.
4 # Hvorfor er mindre antibiotika i husdyrhold viktig for menneskers helse? # Resistente bakterier kan gå mellom dyr, mat og mennesker # Mennesker blir selv resistente av å spise kjøtt|Dyr blir oftere syke når de får antibiotika|Antibiotika i kjøtt gjør at vaksiner ikke virker # Dette kalles «én helse»: Dyr, mennesker og miljø henger sammen.
4 # Hvorfor utvikles det få nye antibiotika? # De skal brukes lite og kort, så de gir lite inntekter # Bakteriene som gir sykdom, er nesten utryddet|Vaksiner mot virus gjør antibiotika unødvendig|Penicillin virker fortsatt mot alle bakterier # Derfor diskuterer land nye måter å betale for utvikling på.
4 # Hvorfor kan vaksiner bidra til mindre resistens? # Færre infeksjoner gir mindre bruk av antibiotika # Vaksiner dreper resistente bakterier direkte|Vaksiner er antibiotika i små doser|Vaksiner hindrer mutasjoner # Vaksiner mot virus hjelper også, fordi mange får antibiotika ved en feil under influensa.
4 # Hvorfor er resistens vanskeligere å stanse når resistensgenene ligger på plasmider enn når de ligger på kromosomet? # De kan spre seg uten at bakterien deler seg # Plasmider er større enn kromosomet|Plasmider kan ikke kopieres|Kromosomet kan ikke mutere # Overføringen kan skje mellom bakterier som lever side om side, også mellom arter.
5 # Én av 10 millioner bakterier har en mutasjon mot medisin A, og én av 10 millioner mot B. Hva er sjansen for at én har begge? # 1 av 100 billioner # 1 av 20 millioner|1 av 10 millioner|1 av 1 milliard # 10⁻⁷ · 10⁻⁷ = 10⁻¹⁴. Derfor kan to medisiner samtidig være lurt mot noen sykdommer, som tuberkulose.
5 # To kulturer av samme bakterie får like mye penicillin. I den ene var bakteriene i hvile, og de overlever bedre. Hva kan forklare det? # Penicillin virker best når bakterier bygger cellevegg # Hvilende bakterier har mistet alt arvestoffet sitt|Hvilende bakterier lager selv penicillin mot andre|Medisinen virker bare når bakterien er død # Bakterier i hvile bygger lite. Det er en av grunnene til at noen kurer må vare lenge.
5 # Et sykehus bytter mellom to antibiotika hver tredje måned. Etter ett år er det færre resistente bakterier mot A i månedene med B. Hva støtter det? # Uten medisin A er resistens mindre nyttig for bakterien # Medisin B fjerner gener|Bakteriene mister alle plasmider etter en måned|Resistens er arvelig hos pasienten # Å ha resistensgener kan koste energi. Uten medisinen kan de andre vokse raskere.
35 # Hva kan bremse resistens? # Bare bruke antibiotika når det trengs|God håndhygiene|Vaksiner # Bruke rester ved forkjølelse|Gi antibiotika til friske dyr for sikkerhets skyld # Mindre bruk og mindre smitte betyr mindre seleksjon.`,
  P: `1 # Antibiotika virker på bakterier. # Antibiotika virker på forkjølelse.
2 # Resistens kan spre seg mellom bakterier. # Resistens kan bare oppstå én gang.
2 # Resistente bakterier kan smitte mellom mennesker. # Bare den som har tatt antibiotika, kan ha resistente bakterier.
3 # Resistens er et eksempel på evolusjon. # Bakterier utvikler resistens fordi de vil overleve.
3 # Antibiotika kan også skade nyttige bakterier. # Antibiotika dreper bare de skadelige bakteriene.
4 # Lite antibiotikabruk i Norge er ikke nok, for bakterier krysser grenser. # Norge er trygt mot resistens så lenge vi selv bruker lite.`,
  B: `1 # antibiotika # medisiner som dreper bakterier eller stopper veksten # antibiotikum
1 # resistens # bakterien tåler medisinen # antibiotikaresistens
2 # penicillin # det første antibiotikumet, laget av en muggsopp # =
2 # smalspektret # antibiotika som virker på få bakteriearter # =
2 # bredspektret # antibiotika som virker på mange bakteriearter # =
3 # hemningssone # klart område uten bakterier rundt en medisin i en skål # hemmingssone|hemningssonen
3 # seleksjonstrykk # noe i miljøet som gjør at noen varianter får flere etterkommere # =
3 # betalaktamase # enzym som bryter ned penicillin # beta-laktamase|penicillinase
4 # MRSA # gule stafylokokker som tåler flere antibiotika # =
4 # MIC # den laveste konsentrasjonen som stopper veksten # minste hemmende konsentrasjon`,
  D: `12 # resistens # motst # bakterien som tåler medisinen
12 # resistens # vanlig # bakterien som dør av medisinen
12 # resistens # medisin # det som dreper de fleste bakteriene
123 # resistens # overlever # bakteriene som er igjen etter kuren
123 # resistens # former # steget der de resistente blir mange`,
  R: `12 # Slik blir resistens vanligere. Sett i rekkefølge. # Noen få bakterier har en mutasjon|Pasienten får antibiotika|De vanlige bakteriene dør|De resistente formerer seg|Nesten alle er resistente # Mutasjonen kom før medisinen.
23 # Sett hendelsene i en resistenstest i rekkefølge. # Bakterier spres på skålen|Tabletter med ulike medisiner legges på|Skålen settes i varmeskap|Hemningssonene måles|Legen velger medisin # Testen tar vanligvis et døgn.
34 # Et resistensgen går fra en bakterie til en annen. Sett i rekkefølge. # To bakterier ligger inntil hverandre|En kanal dannes mellom dem|Plasmidet kopieres|Kopien går over i den andre cellen|Begge cellene er resistente # Dette kalles konjugasjon.`,
  A: `12 # Koble mikroben til riktig behandling. # bakteriell lungebetennelse = antibiotika|influensa = hvile og eventuelt virusmedisin|fotsopp = soppmiddel|malaria = medisin mot parasitten
34 # Koble resistensmåten til det som skjer. # betalaktamase = medisinen kuttes|effluxpumpe = medisinen pumpes ut|endret ribosom = medisinen finner ikke målet|færre porer = mindre medisin kommer inn`,
  Y: `23 # Antibiotika kan drepe [bakterier|virus|røde blodceller], fordi de treffer [celleveggen|cellekjernen|kloroplasten] eller [ribosomene|mitokondriene|DNA i oss] til bakteriene. # Disse delene er annerledes enn hos oss.
45 # Én av 10⁸ bakterier er resistent. Er det 10¹⁰ bakterier i en infeksjon, finnes det omtrent [100|1|10 000] resistente. Etter kuren er det [bare de|ingen av dem|alle] igjen, og de formerer seg uten [konkurranse|DNA|vann]. # 10¹⁰ : 10⁸ = 100.`,
  S: [{ g: "123", sp: "Sorter: bør man bruke antibiotika her?", k: ["Ja, etter lege", "Nei"], t: `0 # urinveisinfeksjon med feber # ofte bakterier som må behandles
0 # borreliose med voksende ring etter flåttbitt # skyldes bakterier
0 # lungebetennelse med bakterier # kan være livsfarlig
1 # forkjølelse # virus
1 # influensa uten bakterieinfeksjon # virus
1 # vannkopper # virus
1 # omgangssyke med norovirus # virus
1 # hoste etter en forkjølelse # går over av seg selv` }, { g: "345", sp: "Sorter: øker eller minker dette seleksjonen av resistente bakterier?", k: ["Øker", "Minker"], t: `0 # antibiotika i dyrefôr for å øke veksten # stor bruk uten sykdom
0 # bredspektret antibiotika mot en svak infeksjon # treffer mange arter
0 # rester av antibiotika i avløpsvann # seleksjon i naturen
0 # bruke en gammel kur en venn har til overs # feil bruk
1 # vaksine mot influensa # færre unødvendige kurer
1 # prøvesvar før valg av medisin # smalspektret kan brukes
1 # bedre håndvask på sykehus # færre smittes
1 # isolere pasienter med MRSA # mindre spredning` }],
  K: [[() => F.tabell([["Medisin", "Hemningssone"], ["A", "24 mm"], ["B", "0 mm"], ["C", "11 mm"], ["kontroll", "0 mm"]]), "Bakterier fra en pasient ble testet mot tre medisiner. Kontrollen var en tablett uten medisin.", `23 # Hvilken medisin virker best på bakterien? # A # B|C|Kontrollen # Stor sone betyr at bakteriene ikke vokste nær medisinen.
34 # Hva betyr 0 mm rundt B? # Bakterien er trolig resistent mot B # B er den sterkeste medisinen|Bakterien tåler ikke B|B er laget av bakterier # Bakteriene vokste helt inntil tabletten.
5 # Hvorfor trengs kontrollen? # For å vise at tabletten alene ikke stopper veksten # For å finne ut hvor varm skålen er|For at bakteriene skal lære|For å gjøre sonen til A større # Hadde kontrollen gitt en sone, kunne noe annet enn medisinen forklare det.`], [() => kurver([["antibiotikabruk høy", [[0, 2], [2, 10], [4, 24], [6, 38], [8, 48]], "rod"], ["antibiotikabruk lav", [[0, 2], [2, 3], [4, 3], [6, 4], [8, 5]], "bla"]], { y: "resistente (%)", x: "år", xt: [0, 2, 4, 6, 8] }), "Grafen viser andel resistente av en bakterie (y) i to tenkte regioner gjennom åtte år (x).", `23 # Hvor mange prosentpoeng økte den røde kurven på åtte år? # 46 # 48|2|24 # 48 − 2 = 46.
34 # Hva støtter grafen? # Høy bruk henger sammen med mer resistens # Bruken er lik i begge regionene|Resistens forsvinner av seg selv|Lav bruk gir alltid null resistens # Begge startet likt, men utviklet seg ulikt.
5 # Hvilken opplysning kan svekke konklusjonen? # Smittevernet på sykehusene var svært ulikt # Regionene har ulikt navn|Målingene ble gjort hvert andre år|Begge startet på 2 % # Da kan forskjellen skyldes smitte, ikke bare bruken.`]],
  X: [["345", 2, r => { const e = r.hel(7, 9), f = r.hel(9, 11) > e ? r.hel(e + 1, 11) : e + 1, k = 10 ** (f - e); return regne(`I en infeksjon er det $10^{${f}}$ bakterier. Én av $10^{${e}}$ har en mutasjon som gir resistens.\n\nHvor mange resistente bakterier er det omtrent før behandlingen starter?`, k, `$\\frac{10^{${f}}}{10^{${e}}} = 10^{${f - e}} = ${tall(k)}$. De finnes før medisinen gis.`, { enhet: "bakterier", hint: "Gang antallet med sannsynligheten for mutasjonen." }); }],
    ["45", 1.8, r => { const n = r.av([10, 50, 100, 200]), d = r.av([20, 30, 40]), t = r.hel(3, 6); return regne(`Etter kuren er det ${n} resistente bakterier igjen. De deler seg hvert ${d}. minutt.\n\nHvor mange er det etter ${tall(d * t)} minutter?`, n * 2 ** t, `${tall(d * t)} : ${d} = ${t} doblinger. $${n} \\cdot 2^{${t}} = ${tall(n * 2 ** t)}$.`, { enhet: "bakterier", hint: "Finn antall doblinger først." }); }]],
  rask: `Virker på # bakterier # virus|sopp|parasitter
Penicillin stopper # celleveggen # cellekjernen|mitokondriet|kapsidet
Resistens ligger ofte på # plasmid # kapsid|pili|flagell
Oppdaget penicillin # Fleming # Darwin|Mendel|Pasteur
Mot forkjølelse # hvile # penicillin|tetrasyklin|soppmiddel
Rester leveres til # apoteket # skolen|venner|avløpet
Treffer få arter # smalspektret # bredspektret|virusmiddel|soppmiddel
Enzym mot penicillin # betalaktamase # amylase|lysozym|trypsin
Stafylokokker som tåler mye # MRSA # HIV|MMR|HPV
Klart område i skålen # hemningssone # koloni|biofilm|spore
Resistens er et eksempel på # naturlig seleksjon # fotosyntese|refleks|osmose
Gen går mellom bakterier # konjugasjon # meiose|mitose|syntese`
});

/* ============================== ØKOSYSTEMET ============================== */
bio({
  id: "bi1-okosystem", navn: "Økosystemet", ikon: "🌲", om: "Abiotiske og biotiske faktorer, næringsnett, bæreevne og suksesjon.", tips: "Er faktoren levende eller ikke? Følg energien fra produsentene og oppover.",
  forklar: () => [
    { t: "Hvorfor vokser det gran i den ene lia og furu i den andre? Hvorfor er det noen år fullt av lemen og andre år nesten ingen? **Økologi** handler om hvordan arter påvirkes av miljøet og hverandre. Alle artene på et sted og miljøet rundt dem er et **økosystem**.", f: F.bilde("skog", { utforsk: true }) },
    { t: "**Abiotiske** faktorer er det som ikke lever: lys, temperatur, vann, pH og næringssalter. Hver art har en **toleransekurve**. Trykk på kurven for ørret. Nær optimum trives den best. Den faktoren som er lengst fra det arten trenger, begrenser den.", f: F.bilde("toleranse", { utforsk: true }) },
    { t: "**Biotiske** faktorer er de andre levende: mat, rovdyr, parasitter og konkurrenter. **Konkurranse** skader begge. **Predasjon** og **parasittisme** er bra for den ene. I **mutualisme** tjener begge, som humle og kløver. **Kommensalisme** er bra for den ene og likegyldig for den andre.", f: F.tabell([["Samspill", "Art 1", "Art 2"], ["konkurranse", "−", "−"], ["predasjon", "+", "−"], ["parasittisme", "+", "−"], ["mutualisme", "+", "+"], ["kommensalisme", "+", "0"]]) },
    { t: "Hver art har sin **nisje**: hva den spiser, når den er aktiv, hvor den lever og hva den tåler. To arter med helt lik nisje kan ikke leve sammen lenge. Den ene utkonkurrerer den andre. Derfor deler artene ressursene mellom seg, slik småfugler i samme skog leter etter mat på ulike steder.", f: F.tabell([["Art", "Leter mest etter mat"], ["kjøttmeis", "på tykke greiner og på bakken"], ["blåmeis", "ytterst på tynne kvister"], ["trekryper", "på stammen"]]) },
    { t: "Energien går fra sola til **produsentene** og videre til **forbrukerne**. I hvert ledd går det meste tapt som varme og i avføring. Som en tommelfingerregel blir omtrent **10 %** igjen til neste ledd. Derfor er det få gauper og mange harer. **Energien går gjennom** systemet, mens **stoffene går i kretsløp** med hjelp av nedbryterne.", f: F.energipyramide(["gress", "hare", "gaupe"], { start: 10000, andel: .1 }) },
    { t: "En bestand kan vokse **eksponentielt** når det er nok av alt. Så blir det trangt, og veksten bremser: **logistisk vekst** mot **bæreevnen** K. Bytt mellom de to og endre K. Hva bestemmer hvor kurven flater ut?", f: F.sim("populasjon") },
    { t: "Rovdyr og byttedyr svinger ofte i takt, med rovdyrene litt etter. Mange harer gir flere gauper, som gir færre harer, som gir færre gauper. Prøv ulike starttall. I naturen virker også mat, sykdom og vær inn: Modellen er en forenkling.", f: F.sim("rovdyrbytte") },
    { t: "Økosystemer endrer seg også av seg selv. Når en bre trekker seg tilbake, kommer **pionerarter** som lav og mose først. De lager jord, og så kommer nye arter. Det heter **suksesjon**. **Vanlig feil:** å tro at naturen er i ro hvis vi ikke rører den. **Husk:** Abiotisk setter rammene, biotisk fordeler plassen, og energien går bare én vei.", f: F.bilde("suksesjon", { navn: ["bre", "pioner", "gress", "lov", "gammel"] }) }
  ],
  Q: `1 # Hvilken av disse er en abiotisk faktor? # Temperatur # Rovdyr|Sopp i jorda|Konkurranse om mat # Abiotiske faktorer er ikke levende.
1 # Hva kalles organismer som lager sin egen mat med lys? # Produsenter # Forbrukere|Nedbrytere|Rovdyr # Planter, alger og noen bakterier er produsenter.
1 # Hvilket samspill er bra for begge artene? # Mutualisme # Predasjon|Parasittisme|Konkurranse # Humla får nektar, og blomsten blir pollinert.
1 # Hva gjør nedbryterne i et økosystem? # Bryter ned dødt materiale til næring for planter # Lager oksygen til dyrene|Fanger opp lys fra sola|Spiser levende planteetere # Sopp og bakterier gjør at stoffene kan brukes om igjen.
1 # Hvilke arter kommer først på bart fjell etter en isbre? # Lav og mose # Gran og bjørk|Blåbær og lyng|Elg og hare # Pionerarter tåler lite næring, sol og tørke. #  # suksesjon
2 # Hva er bæreevnen for en bestand? # Det største antallet miljøet kan holde over tid # Den største vekten et dyr kan bære|Antall unger et dyr får|Hvor langt dyrene vandrer # Mat, plass, skjul og sykdom avgjør hvor stor den er.
2 # Hvor mye av energien går omtrent videre til neste ledd i næringskjeden? # 10 % # 50 %|90 %|100 % # Tallet varierer mye, omtrent 5–20 %. Resten blir varme og avfall.
2 # Hva er nisjen til en art? # Alle krav og roller arten har i økosystemet # Stedet der arten sover|Antall dyr av arten|Navnet på slekten # Mat, tid på døgnet, sted, temperatur og fiender hører med.
2 # Hvilket samspill er det når flått suger blod av en elg? # Parasittisme # Mutualisme|Kommensalisme|Konkurranse # Flåtten tjener på det, og elgen taper litt.
2 # Hvorfor er det få topprovdyr i et område? # Det er lite energi igjen høyt i kjeden # De får færre unger fordi de er store|De trenger mye lys|De konkurrerer med plantene # Jo flere ledd, jo mindre energi blir igjen.
2 # Hva er forskjellen på eksponentiell og logistisk vekst? # Logistisk vekst bremser nær bæreevnen # Eksponentiell vekst er alltid langsommere|Logistisk vekst har ingen grense|Eksponentiell vekst gjelder bare planter # Eksponentiell vekst kan ikke vare. Etter hvert mangler noe.
3 # Hvorfor går bestanden av lemen mye opp og ned? # Mye mat og få fiender gir rask vekst, så kommer nedgangen # Lemen vandrer i havet når de blir for mange|Lemen får bare unger hvert fjerde år|Bæreevnen er helt lik hvert år i fjellet # Forskerne diskuterer ennå hvor mye planter, rovdyr og snø betyr. Myten om masseselvmord er feil.
3 # Hvorfor varer ikke eksponentiell vekst i naturen? # Mat, plass eller sykdom begrenser til slutt # Dyrene velger å få færre unger når de er mange|Alle dyrene blir like gamle på samme tid|Mutasjoner gjør dyrene ute av stand til å få unger # Når mange dyr deler det samme, øker dødeligheten eller synker antall unger.
3 # Hva skjer med blåbær og andre planter på bakken når granskogen blir tett? # Det blir færre, fordi det kommer lite lys # Det blir flere, fordi det er mindre vind der|Ingenting, for skyggeplanter trenger ikke lys|Det blir flere, fordi nålene gir mye næring # Lys er en abiotisk faktor som bestemmes av andre arter.
3 # Hvorfor blir ikke energien brukt om igjen i økosystemet, slik nitrogenet blir? # Energien blir til varme og går ut i verdensrommet # Energien blir til nitrogen i jorda|Planter tar opp varmen gjennom røttene|Nedbryterne spiser all energien # Derfor må sola hele tiden tilføre ny energi.
3 # To arter av meis spiser samme mat, men på ulike deler av treet. Hva kalles det? # Deling av nisjen # Parasittisme|Suksesjon|Mutualisme # Da konkurrerer de mindre, og begge kan leve der.
3 # Hvorfor er ikke bæreevnen den samme hvert år? # Vær, mat og sykdommer varierer # Dyrene bestemmer selv hvor mange de vil være|Bæreevnen gjelder bare om sommeren|Den øker alltid når bestanden øker # En isete vinter kan gjøre beitet utilgjengelig for rein selv om det er mye lav.
4 # Tareskogen forsvinner etter at det er blitt mange kråkeboller. Hva kan være grunnen til at det ble mange kråkeboller? # Det er blitt færre fisk og krabber som spiser dem # Kråkebollene lever lenger når det er lite mat|Taren lager stoffer som lokker til seg kråkeboller|Havet er blitt mindre salt av kråkebollene # Når et rovdyr blir borte, kan virkningen gå nedover hele næringskjeden. Det heter trofisk kaskade.
4 # Hvorfor får en liten dam ofte algevekst når det renner gjødsel ut i den? # Mer fosfor og nitrogen gir raskere vekst # Gjødselen gir algene mer lys|Gjødselen gjør vannet varmere|Gjødselen inneholder algespirer fra kua # Når algene dør, bruker nedbryterne opp oksygenet, og fisken kan dø.
4 # Hva skjer trolig med revene hvis det er svært få smågnagere et år? # De får færre valper # De blir planteetere for godt|De får flere valper for å bli flere|Ingenting, for rev spiser bare hare # Tilgangen på mat påvirker hvor mange unger som overlever.
4 # Hvorfor kan et område ha høy bæreevne for elg, men likevel få elger? # Rovdyr, jakt eller sykdom kan holde bestanden nede # Bæreevnen er alltid lavere enn antallet|Elger formerer seg bare annethvert tiår|Bæreevnen gjelder bare planter # Bæreevnen er en øvre grense, ikke et mål bestanden må nå.
4 # Et år var det flest larver akkurat da meisungene trengte mest mat. Da overlevde mange flere unger enn vanlig. Hva viser det? # Tidspunktet for maten betyr mye # Meisungene spiser bare når det er varmt|Bæreevnen er den samme hvert år|Larver og meiser lever i mutualisme # Når våren blir varmere, kan toppen av larver komme før ungene klekker.
5 # Forskere stengte beitedyr ute fra noen ruter i ti år. Rutene fikk flere busker og færre små blomster. Hva er best å slutte? # Beiting holder plass åpen for små blomster # Beitedyr dreper alle busker i hele fjellet|Busker er alltid pionerarter|Rutene fikk mindre regn enn området utenfor # Rutene utenfor var kontroll. Mange blomsterenger er avhengige av beite eller slått.
5 # En modell gir 200 harer og 65 gauper på det høyeste. I virkeligheten er det 40 gauper. Hva kan forklare forskjellen? # Modellen tar ikke med alt som påvirker gaupene # Harene i modellen er talt to ganger|Gaupene har sluttet å spise harer|Modellen er ubrukelig og bør ikke brukes # Jakt, revir og sykdom er ofte utelatt. Modeller må sammenlignes med målinger.
5 # Du vil vite om lys er grunnen til at det vokser færre planter under gran. Hvilket forsøk er best? # Fell noen graner, la andre stå, og tell plantene i begge områdene # Tell planter under én gran|Vann alle plantene under gran|Plant flere graner tett # Da endrer du lyset i noen områder og har kontroll i de andre. Rotkonkurransen endres også, og det er en feilkilde.
35 # Hva er biotiske faktorer for en ørret? # Mat av insektlarver|Oter som jakter|Parasitter # Vanntemperatur|Oksygen i vannet # Oksygen og temperatur er abiotiske, selv om levende organismer påvirker dem.`,
  P: `1 # Alle næringskjeder starter med produsenter. # Alle næringskjeder starter med rovdyr.
1 # pH er en abiotisk faktor. # pH er en biotisk faktor.
2 # Energien går ikke i kretsløp i økosystemet. # Energien går rundt i økosystemet uten å bli borte.
2 # Stoffer som nitrogen brukes om og om igjen. # Nitrogen forsvinner ut av økosystemet når et dyr dør.
3 # En bestand kan være over bæreevnen en kort stund. # En bestand kan aldri bli større enn bæreevnen.
4 # Rovdyr kan være viktige for hvilke planter som vokser et sted. # Rovdyr påvirker bare dyrene de spiser.`,
  B: `1 # abiotisk faktor # noe i miljøet som ikke er levende # abiotiske faktorer
1 # biotisk faktor # noe i miljøet som er levende # biotiske faktorer
1 # produsent # organisme som lager sin egen mat # produsenter
2 # bæreevne # det største antallet et område kan holde over tid # bæreevnen
2 # nisje # rollen og kravene til en art i økosystemet # =
2 # mutualisme # samspill der begge artene tjener på det # =
2 # suksesjon # økosystemet endrer seg gradvis med nye arter # =
3 # kommensalisme # samspill der den ene tjener og den andre ikke påvirkes # =
3 # trofisk nivå # leddet i næringskjeden en organisme hører til # trofinivå|trofisknivå
3 # eutrofiering # for mye næring i vannet gir oppblomstring av alger # =
4 # nøkkelart # art som betyr mye mer for økosystemet enn antallet skulle tilsi # nøkkelarter
4 # trofisk kaskade # virkningen av et rovdyr går nedover i næringskjeden # =`,
  D: `12 # toleranse # optimum # temperaturen der arten trives best
12 # toleranse # stress2 # området der vannet er for varmt
123 # toleranse # grense # temperaturen arten ikke overlever
23 # toleranse # faktor # det som ikke er levende i miljøet
12 # suksesjon # pioner # de første artene på bart fjell
12 # suksesjon # lov # trærne som vokser fram etter noen tiår
12 # suksesjon # gammel # skogen der gran overtar
12 # naeringsnett # gress # produsenten med lange, smale blader
123 # naeringsnett # gaupe # topprovdyret i nettet
123 # naeringsnett # larve # planteeteren fugleungene spiser
2 # naeringsnett # ugle # rovfuglen som jakter om natta
123 # nedbrytere # sopp # den som bryter ned trevirke
123 # nedbrytere # meitemark # dyret som blander løv ned i jorda
123 # nedbrytere # bakterier # de minste, som gjør ferdig nedbrytingen`,
  R: `12 # Sett leddene i næringskjeden i rekkefølge. # gress|hare|rev|kongeørn # Pilen går fra den som blir spist, til den som spiser.
23 # Sett stegene i suksesjon etter en isbre i rekkefølge. # bart fjell|lav og mose|gress og urter|busker|bjørkeskog|granskog # Hvert steg gjør miljøet bedre for det neste, og noen ganger verre for det forrige.
34 # Gjødsel renner ut i et tjern. Sett hendelsene i rekkefølge. # Mer fosfor i vannet|Mye alger|Algene dør og synker|Bakterier bryter dem ned|Oksygenet brukes opp|Fisk dør # Prosessen kalles eutrofiering.
45 # Gaupene blir borte fra et område. Sett den trofiske kaskaden i rekkefølge. # Færre gauper|Flere rådyr|Mer beiting på små trær|Færre små løvtrær|Færre fugler som bruker dem # Virkningen går nedover fra toppen.`,
  A: `12 # Koble samspillet til eksemplet. # mutualisme = humle og kløver|parasittisme = flått på elg|predasjon = gaupe og hare|konkurranse = to unge graner om lys
34 # Koble begrepet til betydningen. # bæreevne = øvre grense for antall over tid|nisje = kravene og rollen til arten|trofisk nivå = ledd i næringskjeden|pionerart = kommer først på bar grunn|nøkkelart = betyr mye mer enn antallet tilsier`,
  Y: `23 # Bare rundt [10 %|50 %|90 %] av energien går til neste ledd. Resten blir mest [varme|oksygen|nitrogen]. Derfor er det [færre|flere|like mange] rovdyr enn planteetere. # Regelen er omtrentlig.
45 # En bestand med K = 400 og N = 380 vokser [sakte|eksponentielt|ikke i det hele tatt]. Kommer 100 dyr i tillegg fra et annet område, blir N større enn K, og bestanden vil trolig [minke|øke|dobles]. # Nær bæreevnen bremser veksten. Over den dør flere enn det fødes.`,
  S: [{ g: "123", sp: "Sorter: abiotisk eller biotisk faktor?", k: ["Abiotisk", "Biotisk"], t: `0 # regn # vann er ikke levende
0 # vind # fysisk forhold
0 # pH i jorda # kjemisk forhold
0 # snødybde # fysisk forhold
0 # lys # fysisk forhold
1 # rovdyr # levende
1 # parasitter # levende
1 # konkurranse om reirplass # andre individer
1 # sopp i røttene # levende
1 # bestøvende insekter # levende` }, { g: "2345", sp: "Sorter: hvilket samspill er dette?", k: ["Mutualisme", "Parasittisme", "Predasjon", "Konkurranse"], t: `0 # sopp og røtter i mykorrhiza # begge tjener
0 # lav av sopp og alge # soppen gir vann og feste, algen gir sukker
0 # humle og rødkløver # nektar mot pollinering
1 # rundorm i tarmen til en rev # ormen tjener, reven taper
1 # lus på en skjære # lusa tjener
1 # misteltein på et lindetre # den tar vann og salter fra treet
2 # hønsehauk tar en ringdue # rovdyr og byttedyr
2 # ørreten spiser døgnfluer # rovdyr og byttedyr
3 # to spurvehauker om samme revir # samme ressurs
3 # bjørk og gran om lys # samme ressurs
3 # rein og sau om samme beite # samme ressurs` }],
  K: [[() => kurver([["harer", [[0, 40], [2, 90], [4, 120], [6, 70], [8, 30], [10, 45], [12, 100], [14, 115]], "brun", [4.4, 121, "start"]], ["gauper × 5", [[0, 30], [2, 35], [4, 70], [6, 100], [8, 60], [10, 30], [12, 40], [14, 80]], "oransje", [6.4, 101, "start"]]], { y: "antall", x: "år", xt: [0, 2, 4, 6, 8, 10, 12, 14] }), "Grafen viser to bestander i et område over 14 år (gaupene er ganget med 5).", `23 # Hvilket år er det flest harer? # År 4 # År 6|År 8|År 12 # Toppen på den brune kurven er 120 ved år 4.
34 # Hvorfor kommer toppen på gaupene etter toppen på harene? # Gaupene får flere unger når det er mye mat, og det tar tid # Gaupene spiser mest når det er få harer|Harene blir flere fordi gaupene blir flere|Gaupene er talt feil # Flere harer ett år gir flere gaupeunger året etter.
5 # Hvilken opplysning trenger du for å si at gaupene styrer harene? # Hvordan harene utvikler seg uten gauper # Fargen på vinterpelsen til harene|Navnet på området|Hvor mange som telte # I områder uten gaupe svinger harer også. Da må andre faktorer være med.`], [() => F.tabell([["Rute", "Lys (lux)", "pH", "Blåbær", "Gress"], ["A, furuskog", "8000", "4,6", "45 %", "2"], ["B, granskog", "600", "4,4", "5 %", "0"], ["C, eng", "50 000", "6,2", "0 %", "9"]]), "Elever målte abiotiske faktorer, hvor mye av bakken blåbær dekket, og hvor mange arter av gress de fant.", `23 # Hvor var det mest blåbær? # I furuskogen # I granskogen|På enga|Like mye i alle # Blåbær liker sur jord og middels mye lys.
34 # Hvorfor er det trolig ikke blåbær på enga? # Jorda er mindre sur, og gresset vinner konkurransen # Enga har for lite lys|pH er for lav|Det er for kaldt på enga # Både abiotiske og biotiske faktorer kan spille inn.
5 # Hva svekker sammenligningen mest? # Bare én måling i hvert område # At områdene har navn med bokstaver|At lyset er målt i lux|At blåbær er spiselig # Lyset varierer gjennom dagen, og hver rute kan være uvanlig. De burde ha flere ruter i hvert område.`]],
  X: [["23", 1.8, r => { const p = r.av([10000, 20000, 50000, 80000, 100000]), k = r.hel(2, 3); return regne(`Produsentene i et område binder ${tall(p)} kJ. Regn med at 10 % går videre i hvert ledd.\n\nHvor mye energi når ${k === 2 ? "andreforbrukerne" : "tredjeforbrukerne"}?`, p * .1 ** k, `$${tall(p)} \\cdot 0{,}1^{${k}} = ${tall(p * .1 ** k)}\\text{ kJ}$. Førsteforbrukerne får ${tall(p * .1)} kJ.`, { enhet: "kJ", hint: `Det er ${k} steg fra planten.`, tol: .01 }); }],
    ["345", 2, r => { const K = r.av([200, 300, 400, 500]), n = r.av([20, 50, 100, 150]), rr = r.av([.2, .3, .4, .5]), d = rr * n * (1 - n / K); return regne(`En bestand har ${n} dyr, vekstrate r = ${tall(rr)} per år og bæreevne K = ${K}. Veksten er $\\Delta N = r \\cdot N \\cdot \\left(1 - \\frac{N}{K}\\right)$.\n\nHvor mange flere dyr blir det det første året? Rund av til helt tall.`, avr(d), [{ t: `$1 - \\frac{${n}}{${K}} = ${tall(avr(1 - n / K, 3))}$.` }, { t: `$\\Delta N = ${tall(rr)} \\cdot ${n} \\cdot ${tall(avr(1 - n / K, 3))} \\approx ${tall(avr(d, 1))}$.` }], { enhet: "dyr", tol: .6, hint: "Regn ut parentesen først." }); }],
    ["234", 1.5, r => { const K = r.av([150, 200, 350, 450]); return { type: "sim", sp: `Velg logistisk vekst, og still inn bæreevnen slik at bestanden stabiliserer seg på omtrent ${K} dyr.`, sim: "populasjon", start: { type: "log", r: .6, K: K > 300 ? 100 : 500 }, maal: { slutt: [K - 15, K + 15] }, riktige: { type: "log", r: .6, K }, vis: ["K"], hint: "Hva bestemmer hvor kurven flater ut?", losning: `Bæreevnen K må være ${K}. Vekstraten bestemmer hvor fort bestanden kommer dit, ikke hvor den stopper.` }; }]],
  rask: `Ikke levende faktor # abiotisk # biotisk|mutualistisk|trofisk
Lager egen mat # produsent # forbruker|nedbryter|rovdyr
Begge tjener # mutualisme # parasittisme|predasjon|konkurranse
Øvre grense for bestand # bæreevne # nisje|suksesjon|optimum
Energi til neste ledd # omtrent 10 % # omtrent 50 %|omtrent 90 %|omtrent 100 %
Kommer først på bart fjell # pionerarter # topprovdyr|granskog|planteetere
Rollen til en art # nisje # slekt|art|bæreevne
For mye næring i vann # eutrofiering # suksesjon|osmose|forsuring
Vekst som flater ut # logistisk # eksponentiell|lineær|negativ
Bryter ned dødt # sopp # hare|gran|gaupe
Spiser planter # førsteforbruker # produsent|andreforbruker|nedbryter
Går i kretsløp # nitrogen # energi|varme|lys`
});

/* ============================== MANGFOLD ============================== */
bio({
  id: "bi1-mangfold", navn: "Naturmangfold og naturens verdi", ikon: "🦋", om: "Hva mangfold er, hva som truer det, og hvorfor naturen er verdifull.", tips: "Skill mellom gener, arter og naturtyper, og mellom nytte og egenverdi.",
  forklar: () => [
    { t: "På et par kvadratmeter gammel kulturmark kan det vokse over 30 plantearter. I en tett åker finnes nesten bare én. Begge har planter, men mangfoldet er helt ulikt. Hva er det egentlig vi mener med **naturmangfold**?", f: spalter([["Blomstereng", "gronn", ["mange arter", "mange insekter", "tåler endringer bedre"]], ["Tett kornåker", "gul", ["én art", "mye mat til oss", "sårbar for sykdom"]]]) },
    { t: "Mangfold finnes på tre nivåer: **genetisk** (variasjon innen en art), **artsmangfold** (mange ulike arter) og **mangfold av naturtyper** (myr, eng, tareskog). Det henger sammen: Uten naturtypene finnes ikke artene, og uten genetisk variasjon kan ikke arten tilpasse seg.", f: F.flyt(["Gener: ulike varianter i en bestand", "Arter: mange ulike i et område", "Naturtyper: mange leveområder"], { farger: ["lilla", "gronn", "bla"] }) },
    { t: "I Norge vurderer eksperter arter på **rødlista**. I 2021 var 2752 arter truet av rundt 23 400 som ble vurdert. Trykk på figuren og se hva kategoriene betyr, og hva som skjer når leveområdet deles opp. **Endret arealbruk** er den viktigste årsaken for omtrent ni av ti truede arter.", f: F.bilde("rodliste", { utforsk: true }) },
    { t: "Andre trusler er **fremmede arter**, forurensning, overbeskatning og klimaendringer. En **fremmed art** er spredd av mennesker. Ikke alle er et problem, men noen fortrenger artene som var her.", f: F.bilde("fremmedarter", { utforsk: true }) },
    { t: "Små bestander er ekstra sårbare. Tilfeldigheter, innavl og sykdom kan slå dem ut. Fjellreven var nesten borte fra Norge. Den er fortsatt sterkt truet, men avl og utsetting har hjulpet. Miljøgifter hoper seg opp oppover i kjeden, så de som er øverst, rammes hardest.", f: F.bilde("miljogift", { navn: ["plankton", "lodde", "torsk", "sel"] }) },
    { t: "Hvorfor bry seg? Naturen gir oss **økosystemtjenester**: mat, rent vann, pollinering, flomdemping, medisiner og opplevelser. Det er **nytteverdien**. Mange mener at naturen også har **egenverdi**: Den er verdifull uansett om mennesker har nytte av den. Naturmangfoldloven har begge tankene med.", f: F.tabell([["Tjeneste", "Eksempel"], ["forsynende", "fisk, tømmer, vann"], ["regulerende", "myr som demper flom"], ["støttende", "nedbryting og jord"], ["kulturell", "friluftsliv, tradisjoner"]]) },
    { t: "Samiske reindriftsutøvere har kunnskap om snø, beite og dyr som er samlet og overført gjennom generasjoner, og som brukes hver dag. Slik **erfaringsbasert kunnskap** er en del av grunnlaget når natur skal forvaltes, sammen med forskning.", f: F.bilde("reindrift", { navn: ["vinter", "var", "sommer", "host"] }) },
    { t: "**Hvordan måler vi mangfold?** Vi teller arter (**artsrikdom**) og ser hvor jevnt individene er fordelt. Ti av hver art er mer mangfoldig enn 91 av én og én av ni andre. **Vanlig feil:** å tro at mange dyr betyr stort mangfold. **Husk:** gener, arter og naturtyper, og at tapet mest handler om leveområder.", f: F.tabell([["Eng", "Arter", "Individer per art"], ["A", "10", "10, 10, 10 …"], ["B", "10", "91, 1, 1, 1 …"]]) }
  ],
  Q: `1 # Hvilke tre nivåer har naturmangfold? # Gener, arter og naturtyper # Planter, dyr og sopp|Hav, land og luft|Produsenter, forbrukere og nedbrytere # Alle nivåene henger sammen.
1 # Hva er en rødliste? # En oversikt over arter og risikoen for at de dør ut # En oversikt over planter og sopp som er giftige|En oversikt over arter det er lov å jakte på|En liste over områder som er vernet # I Norge lages den av Artsdatabanken sammen med eksperter.
1 # Hva er den viktigste årsaken til at arter er truet i Norge? # Mennesker endrer og bygger ned leveområdene # Rovdyrene spiser opp de sjeldne artene|Det blir for mange verneområder|Artene er blitt for gamle til å tilpasse seg # Hogst, veier, hytter, jordbruk og kraft endrer arealene.
1 # Hva er en fremmed art? # En art mennesker har flyttet dit den ikke fantes før # En art som bare finnes i Norge|En art som ennå ikke har fått et navn|En art som trekker sørover om vinteren # Den kan være innført med vilje eller følge med skip, planter og jord.
1 # Hva betyr egenverdi? # Naturen er verdifull i seg selv # Naturen har en pris i kroner|Naturen er bare nyttig for turister|Verdien av tømmer og fisk # Det er et annet syn enn at natur bare er verdifull når vi bruker den.
2 # Hva betyr kategorien EN på rødlista? # Sterkt truet # Nær truet|Livskraftig|Utdødd i Norge # Etter EN kommer CR, som er kritisk truet. Fjellreven er EN i 2021. #  # rodliste
2 # Hvilken kategori har ulven i Norge i 2021? # CR, kritisk truet # LC, livskraftig|NT, nær truet|RE, utdødd i Norge # Bestanden er liten. Internasjonalt er arten likevel livskraftig.
2 # Hvilken økosystemtjeneste gir myra ved kraftig regn? # Den demper flom # Den øker temperaturen|Den tørker opp skyene|Den lager nitrogengass til bilene # Torvmosen holder på mye vann og slipper det sakte ut.
2 # Hvorfor er genetisk variasjon viktig for en art? # Noen kan tåle endringer som dreper andre # Alle individer blir like gode til alt|Da slipper arten å formere seg|Den hindrer mutasjoner # Variasjonen er råstoffet for tilpasning.
2 # Hvorfor er hagelupin et problem i noen områder? # Den gjødsler jorda og fortrenger andre blomster # Den spiser insekter|Den er for liten til å pollineres|Den er kritisk truet # Bakterier i røttene binder nitrogen. Da vinner arter som liker mye næring. #  # fremmedarter ! lupin
2 # Hva er forskjellen på artsrikdom og artsmangfold? # Mangfold tar også hensyn til hvor jevnt individene er fordelt # Artsrikdom teller bare dyr, mangfold bare planter|De betyr det samme|Artsrikdom gjelder bare havet # To steder med ti arter kan ha svært ulikt mangfold.
3 # Hvorfor er små bestander mer utsatt for å dø ut? # Tilfeldigheter og innavl får større virkning # De trenger mer mat per dyr enn store bestander|De får alltid flere rovdyr rundt seg|De får for stor genetisk variasjon # Én dårlig vinter kan ta de siste individene. Innavl kan gi svakere avkom.
3 # Hvorfor finnes mange truede arter i gammel skog? # De trenger død ved og trær som er svært gamle # Gammel skog er varmere om vinteren|Trærne i ung skog er giftige for insekter|Gammel skog har ingen rovdyr # Mange arter av sopp, lav og insekter lever i døde og gamle trær.
3 # Hvorfor er det flest miljøgifter i sel og isbjørn? # Giften hoper seg opp oppover i næringskjeden # De drikker det mest forurensede vannet|De puster inn mer gift enn andre dyr|De lager giften selv når de fryser # Dette kalles biomagnifikasjon. Fettløselige gifter brytes ned svært sakte.
3 # Hvorfor er mange insekter viktige for matproduksjonen? # De pollinerer planter og bryter ned avfall # De lager næring ved fotosyntese i jorda|De spiser alt ugresset i åkrene|De gir kornet varme om natta # Mange frukter, bær og nøtter er avhengige av pollinering.
3 # Hvorfor kan en blomstereng forsvinne hvis ingen slår eller beiter den? # Busker og trær tar over lyset # Blomstene blir flere og flere|Enga får mindre næring|Slått er det eneste som gjør at blomster spirer # Engen er en kulturmark: Den er skapt ved bruk. Dette er suksesjon.
4 # To områder har 50 arter hver. I A finnes alle artene i mange ruter. I B finnes 45 av dem bare i én og samme rute. Hvor kan tapet av én rute bli mest alvorlig? # I B # I A|Like alvorlig i begge|Det betyr ikke noe i noen av dem # Arter som bare finnes ett sted, forsvinner med stedet.
4 # Villreinen er nær truet i Norge i 2021. Hvorfor har Norge et særlig ansvar for den? # Mesteparten av villreinen i Europa lever her # Rein kan ikke leve andre steder|Norge eier alle reinsdyr|Den er en fremmed art # Den trenger store, sammenhengende fjellområder. Veier, hytter og turister kan stenge dem ute.
4 # En fremmed fisk settes ut i et tjern og blir mange. Hva er riktig å gjøre først? # Undersøke hva den spiser, og hvilke arter den påvirker # Sette ut en ny art som spiser den|Ingenting, for arter tilpasser seg alltid hverandre|Tømme alle tjern i området for vann # Tiltakene må bygge på kunnskap. En ny art kan gjøre skaden større.
4 # Hvorfor kan en økonomisk verdi på naturtjenester være nyttig, selv om mange er uenige i den? # Tapet av natur blir synlig i regnestykkene # Da slipper man å verne naturen|Da blir egenverdien målt nøyaktig|Da kan ingen være uenige om naturen lenger # Motargumentet er at noe av verdien ikke kan måles i penger, som egenverdi og opplevelser.
5 # To ruter har samme antall arter. I A er de fordelt 20, 20, 20, 20 og i B 77, 1, 1, 1. Hvilken påstand er best? # A har høyere mangfold fordi fordelingen er jevnere # B har høyere mangfold fordi én art er vanlig|Mangfoldet er likt fordi antallet arter er likt|A har mindre mangfold fordi ingen art dominerer # I B er mangfoldet mer sårbart, for tre arter har bare ett individ.
5 # Antall sommerfugler i et område øker, men antall arter synker. Hva kan ha skjedd? # Noen få vanlige arter er blitt mange, mens sjeldne er borte # Mangfoldet har økt|Artene har smeltet sammen til én|Tellingen viser at alle trives # Mange individer er ikke det samme som stort mangfold.
5 # Et selskap vil bygge på en eng med en truet blomst, og lover å plante den et annet sted. Hva er den beste innvendingen? # Den må ha riktig jord, insekter og skjøtsel for å overleve # Blomster kan ikke spire når de er flyttet én gang|Truede blomster lager aldri frø|Blomsten blir en fremmed art på det nye stedet # Flytting av truede arter lykkes ofte ikke. Artene lever i samspill med mange andre.
35 # Hva er økosystemtjenester? # Rent vann fra skog og myr|Pollinering av epler|Rekreasjon i naturen # Skatt på båter|Strøm fra et gasskraftverk # Økosystemene leverer tjenester av seg selv, så lenge de fungerer.`,
  P: `1 # Mangfold gjelder også gener og naturtyper. # Mangfold betyr bare antall dyr.
1 # Ikke alle fremmede arter gjør stor skade. # Alle fremmede arter ødelegger naturen.
2 # Tap av leveområder er en større trussel enn klimaendringer for de fleste truede artene i Norge i dag. # Klimaendringer er den eneste grunnen til at arter er truet i Norge.
2 # Mange truede arter er små: insekter, sopp og lav. # Bare store pattedyr er truet.
3 # Mange blomsterenger trenger slått eller beite for å bestå. # Natur er alltid best uten mennesker.
4 # En art kan være truet i Norge, men vanlig i andre land. # Er en art truet i Norge, er den truet i hele verden.`,
  B: `1 # naturmangfold # variasjonen av gener, arter og naturtyper # biologisk mangfold
1 # rødliste # oversikt over arter og risikoen for å dø ut # rødlista
2 # økosystemtjenester # goder naturen gir mennesker # økosystemtjeneste|naturgoder
2 # egenverdi # verdi uavhengig av nytte for mennesker # =
2 # fremmed art # art som er spredd av mennesker # fremmede arter
2 # truet # samlebetegnelse for kategoriene VU, EN og CR # truet art
3 # biomagnifikasjon # giften blir mer konsentrert oppover i næringskjeden # biomagnifisering|biologisk oppkonsentrering
3 # artsrikdom # antall arter i et område # =
3 # endemisk # art som bare finnes i ett område i verden # endemiske arter
4 # innavl # nære slektninger får avkom, og variasjonen minker # =`,
  D: `12 # rodliste # truet # gruppen med kategoriene VU, EN og CR
12 # rodliste # re # kategorien der arten er borte fra Norge
12 # rodliste # livskraftig # kategorien med stor nok bestand
2 # rodliste # nt # kategorien der arten snart kan bli truet
123 # fremmedarter # lupin # planten som gjødsler jorda
123 # fremmedarter # rynkerose # planten som dekker sandstrender
123 # fremmedarter # springfro # planten som slynger ut frøene
123 # fremmedarter # snegl # dyret som spiser mye i hager
23 # miljogift # sel # leddet med mest gift i kroppen
23 # miljogift # plankton # leddet med minst gift i hvert dyr
23 # miljogift # torsk # leddet som spiser mange lodder`,
  R: `12 # Sett rødlistekategoriene i rekkefølge fra minst til mest truet. # livskraftig, LC|nær truet, NT|sårbar, VU|sterkt truet, EN|kritisk truet, CR|regionalt utdødd, RE # VU, EN og CR regnes som truet.
23 # Slik kan en art forsvinne fra et område. Sett i rekkefølge. # Skogen deles av veier og hytter|Bestandene blir små og adskilte|Innavl og tilfeldigheter får større virkning|Færre unger overlever|Arten forsvinner fra området # Prosessen kan ta mange tiår, og derfor ser vi ikke alltid hva som er i ferd med å skje.
34 # Miljøgift i havet. Sett leddene fra lavest til høyest konsentrasjon i kroppen. # planteplankton|dyreplankton|lodde|torsk|sel # Hver gang noe blir spist, følger giften med.`,
  A: `12 # Koble nivået til eksemplet. # genetisk mangfold = fjellrever med ulike genvarianter|artsmangfold = 40 plantearter på en eng|mangfold av naturtyper = myr, tareskog og fjell i samme kommune
34 # Koble tjenesten til typen. # tømmer = forsynende|flomdemping = regulerende|nedbryting = støttende|turopplevelse = kulturell`,
  Y: `23 # Den viktigste trusselen mot arter i Norge er [endret arealbruk|rovdyr|kaldere klima]. Kategoriene VU, EN og [CR|NT|LC] kalles til sammen [truet|livskraftig|fremmed]. # Rundt 2750 arter var truet i 2021.
45 # Et argument med nytteverdi er at naturen [demper flom|er verdifull i seg selv|ikke er til for oss]. Et argument med egenverdi er at arten [har rett til å finnes|kan selges|gir oss medisin]. De to kan [brukes sammen|aldri kombineres|måles i kroner begge to]. # Mange vernevedtak bygger på begge.`,
  S: [{ g: "123", sp: "Sorter artene slik de er i Norge.", k: ["Hjemmehørende", "Fremmed"], t: `0 # blåbær # vokser naturlig her
0 # fjellrev # har levd her siden istiden
0 # ørret # vandret inn etter istiden
0 # torvmose # hører til i myra
1 # hagelupin # innført som hageplante
1 # kjempespringfrø # innført som hageplante
1 # brunskogsnegl # kom med planter og jord
1 # stillehavsøsters # spredte seg fra oppdrett
1 # kongekrabbe # satt ut i Barentshavet
1 # mink # rømte fra pelsdyrfarmer` }, { g: "345", sp: "Sorter argumentene for å ta vare på naturen: nytte eller egenverdi?", k: ["Nytteverdi", "Egenverdi"], t: `0 # humler gir oss epler og bær # matproduksjon
0 # myra lagrer karbon # klima
0 # skogen kan gi oss nye medisiner # mulig nytte
0 # turister kommer for å se villrein # inntekt og opplevelse
1 # reven har rett til å leve her # uavhengig av oss
1 # arter skal ikke utryddes, uansett om vi liker dem # uavhengig av oss
1 # naturen var her før menneskene # egen verdi
1 # en maur er verdifull i seg selv # egen verdi` }],
  K: [[() => F.tabell([["Rute", "Art A", "Art B", "Art C", "Art D"], ["1", "10", "10", "10", "10"], ["2", "37", "1", "1", "1"], ["3", "40", "0", "0", "0"]]), "Tabellen viser antall planter av fire arter i tre ruter.", `12 # Hvilken rute har lavest artsrikdom? # Rute 3 # Rute 1|Rute 2|Alle har likt # Bare art A finnes i rute 3.
23 # Hvilken rute har høyest mangfold? # Rute 1 # Rute 2|Rute 3|Rute 1 og 2 har likt # Fire arter og jevn fordeling.
45 # En sykdom rammer art A i alle rutene. I hvilken rute er skaden for plantedekket minst? # Rute 1 # Rute 2|Rute 3|Like stor i alle # I rute 1 er A bare en firedel av plantene. Mangfold kan gjøre et system mer robust.`], [() => F.soyler([["CR", 289], ["EN", 959], ["VU", 1504]], { enhet: "antall arter", over: true }), "Søylene viser antall truede arter i Norge på rødlista fra 2021.", `23 # Hvor mange arter var truet til sammen? # 2752 # 1504|2463|4957 # 289 + 959 + 1504 = 2752.
34 # Omtrent hvor stor andel av de truede var kritisk truet? # Omtrent 11 % # Omtrent 29 %|Omtrent 50 %|Omtrent 3 % # 289 av 2752 er rundt 0,105.
5 # Rødlista fra 2021 har flere truede arter enn den fra 2015. Kan vi være sikre på at naturen er blitt så mye dårligere? # Nei, en del av økningen kan skyldes at vi vet mer # Ja, antallet sier alt|Nei, for lista er alltid feil|Ja, for klimaet er blitt kaldere # Nye arter blir vurdert, og metodene blir bedre. Artsdatabanken skiller mellom virkelige endringer og ny kunnskap.`]],
  X: [["234", 1.6, r => { const v = r.av([23400]), k = r.av([["truet", 2752], ["på rødlista", 4957], ["kritisk truet", 289]]); return regne(`Av rundt ${tall(v)} vurderte arter i 2021 var ${tall(k[1])} ${k[0]}.\n\nHvor mange prosent er det? Rund av til én desimal.`, avr(k[1] / v * 100, 1), `$\\frac{${tall(k[1])}}{${tall(v)}} \\cdot 100\\,\\% \\approx ${tall(avr(k[1] / v * 100, 1))}\\,\\%$.`, { enhet: "%", tol: .06, hint: "Del på antall vurderte arter." }); }],
    ["345", 2, r => { const c0 = r.av([.01, .02, .05]), k = r.hel(2, 4), f = r.av([5, 10]); return regne(`Konsentrasjonen av en miljøgift er ${tall(c0)} mg/kg i dyreplankton. For hvert ledd blir den ${f} ganger så høy.\n\nHva er konsentrasjonen etter ${k} ledd til?`, avr(c0 * f ** k, 4), `$${tall(c0)} \\cdot ${f}^{${k}} = ${tall(avr(c0 * f ** k, 4))}$ mg/kg.`, { enhet: "mg/kg", tol: c0 * f ** k * .01, hint: `Gang med ${f} for hvert ledd.` }); }],
    ["23", 1.2, r => { const a = r.av([12, 15, 18, 20, 24]), b = r.av([3, 4, 5, 6]); return regne(`En eng hadde ${a} plantearter. Etter at den ble gjødslet kraftig, var det ${b} arter igjen.\n\nHvor mange prosent av artene er borte? Rund av til helt tall.`, avr((a - b) / a * 100), `$\\frac{${a} - ${b}}{${a}} \\cdot 100\\,\\% \\approx ${avr((a - b) / a * 100)}\\,\\%$. Mye næring gir noen få raske arter fordelen.`, { enhet: "%", tol: .6, hint: "Finn først hvor mange arter som er borte." }); }]],
  rask: `Kritisk truet # CR # EN|VU|LC
Livskraftig # LC # NT|VU|RE
Største trussel i Norge # endret arealbruk # rovdyr|kulde|jakt på insekter
Verdi i seg selv # egenverdi # nytteverdi|markedsverdi|bruksverdi
Spredd av mennesker # fremmed art # endemisk art|pionerart|nøkkelart
Gift oppover i kjeden # biomagnifikasjon # eutrofiering|suksesjon|fordamping
Myr demper # flom # vind|lys|støy
Antall arter # artsrikdom # bæreevne|jevnhet|biomasse
Kulturmark trenger # slått eller beite # gjødsel|grøfting|asfalt
Borte fra Norge # RE # CR|LC|NT
Bare ett sted i verden # endemisk # fremmed|vanlig|pionerart
Pollinering er # økosystemtjeneste # forurensning|parasittisme|arealbruk`
});

/* ============================== FORVALTNING ============================== */
bio({
  id: "bi1-forvaltning", navn: "Klima, areal og forvaltning", ikon: "🏞️", om: "Hvordan klimaendringer og arealbruk påvirker naturen, og hvordan vi kan forvalte den bærekraftig.", tips: "Skill mellom hva vi vet, og hva som er et valg. Finn hvem som blir påvirket.",
  forklar: () => [
    { t: "En ny vei gjør at du kommer deg raskere til hytta. Men veien deler skogen i to, og elgen må krysse den. Nesten alle valg om areal påvirker naturen. Å **forvalte** naturen er å bestemme hvordan den skal brukes og tas vare på, også for dem som kommer etter oss.", f: F.bilde("arealbruk", { utforsk: true }) },
    { t: "**Klimaendringene** flytter leveområdene. Tregrensa stiger, og det som bare trives i kalde fjell, får mindre plass. Makrell og flått finnes lenger nord enn før. Om vinteren kommer det regn på snø oftere, og da ligger isen over reinbeitet.", f: F.bilde("klimaendring", { utforsk: true }) },
    { t: "Natur og klima henger sammen begge veier. **Myr og gammel skog lagrer mye karbon.** Når myra graves opp eller tørkes, slipper den ut CO₂. Når naturen får være, tar den opp karbon og demper flom og tørke. Det kalles **naturbaserte løsninger**.", f: F.flyt(["Myr tørkes og graves opp", "Oksygen kommer til torva", "Nedbryterne bryter ned karbon", "Mer CO₂ i lufta"], { farger: ["brun", "oransje", "gronn", "graa"] }) },
    { t: "Hvilke verktøy har vi? **Vern** (nasjonalparker, naturreservater), **regler** for hogst, fiske og jakt, **skjøtsel** som slått og fjerning av fremmede arter, og **restaurering** der ødelagt natur bygges opp igjen. Trykk på figuren for eksempler.", f: F.bilde("naturvern", { utforsk: true }) },
    { t: "**Naturmangfoldloven** sier blant annet at beslutninger skal bygge på **kunnskap**, at vi skal være **føre var** når vi er usikre på om skaden blir alvorlig, og at vi må se på den **samlede belastningen**. Den som ødelegger, skal som hovedregel betale for å begrense skaden.", f: F.tabell([["Prinsipp", "Betyr"], ["kunnskap", "undersøk før du bestemmer"], ["føre var", "usikkerhet er ikke en grunn til å vente"], ["samlet belastning", "mange små inngrep blir store"], ["tiltakshaver betaler", "den som bygger, dekker kostnaden"]]) },
    { t: "**Bærekraftig høsting** betyr å ta mindre enn det som vokser til. Fiskerne har **kvoter** som bygger på målinger av bestanden. Norsk vårgytende sild ble nesten utryddet av overfiske på 1960-tallet. Etter strenge regler tok bestanden seg opp igjen. Tallene i grafen er omtrentlige.", f: F.utvikling([], { enhet: "gytebestand (relativt)", b: 390, serier: [["sild", [[1950, 100], [1955, 70], [1960, 48], [1965, 20], [1970, 1], [1980, 3], [1985, 4], [1990, 25], [1997, 50], [2009, 50], [2020, 27]], "bla"]] }) },
    { t: "Noen spørsmål har ikke ett riktig svar. Skal det være flere eller færre **rovdyr**? Skal fjellet brukes til vindkraft? Fagkunnskapen forteller hva som vil skje. Valget handler om hva vi synes er viktigst, og det er demokratiet som avgjør. Beitebrukere, reindrift, naturvernere og byfolk kan ha ulike og ærlige grunner.", f: spalter([["For vindkraft i fjellet", "bla", ["fornybar strøm", "inntekter til kommunen", "lavere utslipp"]], ["Mot vindkraft i fjellet", "oransje", ["tar plass i natur", "kan forstyrre rein og fugler", "endrer landskapet"]]]) },
    { t: "Land har også avtaler. I **Naturavtalen** fra 2022 er målet å ta vare på 30 % av land og hav innen 2030. Rundt 17,8 % av landarealet i Fastlands-Norge var vernet i 2025. **Vanlig feil:** å tro at vern betyr at ingen får være der. De fleste nasjonalparkene er åpne for turer, jakt og beite. **Husk:** kunnskap, føre var, samlet belastning, og ta mindre enn det som vokser til.", f: F.sektor([["vernet", 17.8], ["ikke vernet", 82.2]]) }
  ],
  Q: `1 # Hva betyr bærekraftig bruk av en bestand? # Å ta mindre enn det som vokser til # Å ikke ta noe|Å ta så mye som mulig hvert år|Å ta bare de minste dyrene # Da kan bestanden brukes i mange generasjoner.
1 # Hva er en kvote i fiske? # Hvor mye som er lov å fiske # Prisen på fisken|Størrelsen på båten|Antall fisk i havet # Kvotene bygger på målinger av bestanden.
1 # Hvorfor er det viktig å ta vare på myr? # Den lagrer mye karbon og demper flom # Den gir mye sollys|Den er alltid tørr|Den produserer bensin # I tillegg er den leveområde for mange arter.
1 # Hva skjer med tregrensa når det blir varmere? # Den flytter seg oppover # Den flytter seg nedover|Den forsvinner helt|Ingenting # Fjellarter får mindre plass. Færre beitedyr spiller også inn mange steder. #  # klimaendring
1 # Hva er vanligvis lov i en norsk nasjonalpark? # Å gå tur der # Å bygge hyttefelt|Å arrangere motorsport|Å grave ut myr # Vernet hindrer store inngrep, ikke at folk går tur der.
2 # Hva er føre-var-prinsippet? # Unngå skade selv om vi er usikre på hvor stor den blir # Vente med tiltak til skaden er bevist|Gjøre alt som er billigst først|Spørre naboen før man bygger # Det brukes når skaden kan bli alvorlig eller ikke kan rettes opp.
2 # Hvorfor er mange små utbygginger et problem for naturen? # Den samlede belastningen kan bli stor # De må alltid ligge i nasjonalparker|De tar mer plass enn én stor by|De gjør at arter får større leveområder # Loven krever at man vurderer alt som påvirker et økosystem til sammen.
2 # Hva er restaurering av natur? # Å bygge opp igjen natur som er ødelagt # Å bygge nye hytter|Å verne natur som er urørt|Å flytte dyr til dyrehage # Fylte grøfter i myr og fjernede demninger er eksempler.
2 # Hvor kommer kunnskapen om natur i forvaltningen fra? # Både forskning og folk som bruker området # Bare fra målinger gjort med satellitt|Bare fra dem som skal bygge i området|Bare fra politikerne som skal bestemme # Erfaring fra reindrift, fiskere og bønder skal tas med.
2 # Hvordan kan klimaendringer gjøre det vanskeligere for rein om vinteren? # Regn på snø lager is som stenger lavmarka inne # Laven vokser så raskt at den blir uspiselig|Reinen får for tynn pels av den varme lufta|Snøen blir borte, og da forsvinner også laven # Reinen klarer ikke å grave gjennom islaget. Da må flokken flyttes eller fôres.
2 # Hvilket mål satte Naturavtalen for 2030? # Å bevare 30 % av land og hav # Å stanse all bruk av skog og fiske|Å bevare 5 % av hver nasjonalpark|Å flytte truede arter til dyrehager # Avtalen ble vedtatt i Montreal i 2022.
3 # Hvorfor kan en vei skade en dyrebestand selv om den tar lite areal? # Den deler leveområdet og hindrer dyr i å møtes # Asfalten gjør at plantene i hele området dør|Dyrene får for mye mat langs veien og blir for mange|Veien gjør at rovdyrene slutter å jakte # Fragmentering gir små, isolerte bestander. Viltoverganger kan hjelpe.
3 # Hvorfor er det nyttig å ha verneområder som henger sammen? # Arter kan flytte seg når klimaet endres # Da trenger ingen å følge med på artene|Da får alle artene samme nisje|Da holder temperaturen seg lik overalt # Sammenhengende områder gjør at arter kan følge klimaet og møte nye bestander.
3 # Hvorfor kan rovdyr skape konflikter? # De tar beitedyr, samtidig som de er truet # De spiser mest korn og gress på jordene|De er fremmede arter som er satt ut|De jakter bare der det ikke bor folk # Saueeiere, reindriftsutøvere og naturvernere kan ha gode, men ulike grunner.
3 # Hvorfor bygger kvoter på mer enn hvor mye fiskerne vil ta? # Bestanden trenger nok gytefisk til neste år # Fisken blir for liten til å selges ellers|Fiskerne vet ikke hvor fisken er|Bestanden er alltid like stor uansett fangst # Forskerne anslår bestanden og hvor mye den kan tåle.
3 # Hva er økologisk kompensasjon når noe bygges? # Å erstatte tapt natur et annet sted # Å betale naboene for støy|Å la være å bygge på stedet|Å måle naturen før man bygger # Den er omstridt: Ny natur er ofte ikke like god som den gamle. Derfor bør skade først unngås.
4 # Et vindkraftverk planlegges i et område som brukes til vinterbeite for rein. Hvilken kunnskap trengs mest for å vurdere saken? # Hvordan reinen bruker området, og hvor mye strøm anlegget gir # Hvor mange som bor i nabokommunen|Hvilken farge turbinene får, og hva de heter|Hvor mye strøm landet brukte for femti år siden # Både naturen, reindriften og klimanytten må undersøkes. Politikerne velger, men de må følge loven. Domstolene kan prøve om rettighetene til reindriften er ivaretatt.
4 # Hvorfor er det et problem at forskere bare måler et område om sommeren før det bygges? # Arter som bruker det andre tider på året, blir oversett # Dyr og planter er vanskeligst å finne om sommeren|Målinger om sommeren er ikke lov i Norge|Planter kan bare artsbestemmes om vinteren # Trekkfugler, rein og fisk kan være der bare noen uker.
4 # En art flytter nordover, men støter på fjorder og byer. Hva er riktig? # Arten kan forsvinne selv om det finnes egnet klima lenger nord # Arten vil alltid finne en vei rundt byer og fjorder|Arten blir til en ny art mens den venter på å komme videre|Arten slutter å trenge et bestemt klima # Arealbruk og klima virker sammen. Det gjør virkningen større enn hver for seg.
4 # Hvorfor er det ikke nok å verne én sjelden plante uten å verne leveområdet? # Den er avhengig av jord, vann og insekter der # Planter kan ikke vernes etter norsk lov|Den blir for vanlig hvis den vernes alene|Vern gjelder bare for dyr og fugler # Arter lever i samspill med andre arter og miljøet.
5 # To kommuner har like mange hjort. A lar jegerne ta 20 % og B 45 %. Bestanden vokser 25 % i året uten jakt. Hva skjer omtrent? # A øker litt og B går ned # Begge holder seg like|A går ned og B øker|Begge blir utryddet på ett år # Uttaket er mindre enn tilveksten i A og større i B.
5 # Et tiltak sies å ha reddet en fugl, for antallet økte året etter. Hva bør kontrolleres? # Om fugleantallet økte også der tiltaket ikke ble gjort # Om alle fuglene var like gamle det første året|Om tiltaket var dyrere enn planlagt|Om fuglen også finnes i andre land # Et område uten tiltak viser hva som ville skjedd uansett.
5 # En kommune vurderer en utbygging som gir mer strøm. En biolog mener at den truer en sjelden art. Hva kan biologien svare på? # Hva som trolig skjer med arten, ikke hva vi bør velge # Hvilken løsning som er riktig|At strømmen alltid er viktigst|At arten alltid er viktigst # Fagkunnskap gir grunnlag. Verdier avgjør prioriteringen.
35 # Hva er eksempler på naturforvaltning? # Å fastsette fiskekvoter|Å fjerne hagelupin langs veier|Å verne et område som nasjonalpark # Å lage en ny telefon|Å måle blodtrykk # Forvaltning er alt vi gjør for å styre bruken av naturen.`,
  P: `1 # Nasjonalparker er vanligvis åpne for turgåere. # Ingen får gå i en nasjonalpark.
2 # Myr lagrer karbon når den er våt. # Myr slipper ut mest CO₂ når den får være i fred.
2 # Føre-var betyr at usikkerhet ikke er en grunn til å la være å handle. # Føre-var betyr at vi må vente til skaden er bevist.
3 # Klimaendringer og arealbruk kan forsterke hverandre. # Klimaendringer og arealbruk påvirker helt ulike arter.
3 # Verdier og fagkunnskap er begge en del av forvaltningen. # Biologien kan alene avgjøre hva politikerne skal velge.
4 # En bestand kan ta seg opp igjen når fisket stanser i tide. # En overfisket bestand kommer alltid tilbake med en gang.`,
  B: `1 # bærekraftig # bruk som ikke ødelegger for dem som kommer etter oss # bærekraftig bruk
1 # kvote # hvor mye det er lov å ta # kvoter
2 # føre var # unngå mulig skade selv om man er usikker # føre-var|føre-var-prinsippet
2 # fragmentering # leveområder deles opp i små biter # =
2 # restaurering # ødelagt natur bygges opp igjen # =
2 # nasjonalpark # stort område der store inngrep er forbudt # nasjonalparker
3 # samlet belastning # summen av alt som påvirker et økosystem # =
3 # skjøtsel # aktiv pleie av et område, for eksempel slått # =
4 # naturbasert løsning # bruke naturen til å løse problemer, som flom eller utslipp # naturbaserte løsninger
4 # interessekonflikt # ulike grupper vil bruke samme område til ulike ting # =`,
  D: `12 # arealbruk # myr # naturen som lagrer karbon og demper flom
12 # arealbruk # vei # inngrepet som deler leveområder
12 # arealbruk # hytter # inngrepet som tar plass i fjellet
23 # arealbruk # drener # stedet der myr er gravd opp og fylt igjen
12 # klimaendring # ny # hvor høyt skogen vokser i dag
12 # klimaendring # gammel # hvor høyt skogen vokste før
123 # klimaendring # rype # stedet der fjellartene får mindre plass
123 # klimaendring # makrell # fisken som har flyttet nordover
123 # klimaendring # flaatt # dyret som sprer seg med mildere vintrer
12 # naturvern # park # stort område uten veier og hytter
12 # naturvern # rein # arten Norge har et særlig ansvar for i Europa
123 # naturvern # frem # tiltaket mot planter som fortrenger ville blomster
123 # naturvern # myr # tiltaket som gjør at karbon blir lagret igjen`,
  R: `23 # En kommune vurderer en vei gjennom en skog. Sett stegene i en god prosess i rekkefølge. # Kartlegge arter og naturtyper|Vurdere samlet belastning|Høre naboer og brukere|Finne alternativer og tiltak|Politikerne bestemmer|Følge med på hva som skjer etterpå # Kunnskapen må komme før vedtaket.
23 # Slik kan en bestand forvaltes. Sett i rekkefølge. # Måle bestanden|Beregne tilveksten|Sette en kvote|Fange eller jakte|Måle på nytt|Justere kvoten # Dette er adaptiv forvaltning: Man lærer underveis.
34 # Sett tiltakene i rekkefølgen man helst bør prøve dem i. # Unngå skaden|Begrense skaden|Restaurere etterpå|Erstatte tapt natur et annet sted # Dette kalles tiltakshierarkiet. Kompensasjon er siste utvei.
45 # Tørr myr og klima. Sett årsakene i rekkefølge. # Myra grøftes|Vannet renner bort|Oksygen når torva|Bakterier og sopp bryter ned torva|CO₂ slippes ut # Fylles grøftene igjen, blir myra våt og nedbrytingen bremser.`,
  A: `12 # Koble tiltaket til problemet det løser. # viltovergang = vei som deler et leveområde|fiskekvote = overfiske|fjerne lupin = fremmede arter|fylle grøfter = myr som slipper ut CO₂
34 # Koble prinsippet til eksemplet. # føre var = utsette utbygging mens en mulig skade undersøkes|samlet belastning = regne med ny vei, hytter og alpinanlegg sammen|kunnskapsgrunnlag = kartlegge arter før vedtak|tiltakshaver betaler = utbyggeren bekoster viltgjerdet`,
  Y: `23 # Når leveområdet deles opp, kalles det [fragmentering|suksesjon|eutrofiering]. Bestandene blir [mindre|større|like store], og arten får [mindre|mer|like mye] genetisk variasjon. # Grønne korridorer kan binde områdene sammen.
45 # Bestanden av en fisk er 200 000 tonn, og den vokser 15 % i året uten fiske. Et uttak på [30 000|40 000|60 000] tonn holder bestanden omtrent [stabil|voksende|synkende], hvis tilveksten er lik hvert år. Tar man mer, vil bestanden [synke|øke|bli lik]. # 200 000 · 0,15 = 30 000 tonn.`,
  S: [{ g: "123", sp: "Sorter tiltakene.", k: ["Vern", "Skjøtsel", "Regulert bruk"], t: `0 # opprette et naturreservat # store inngrep forbys
0 # opprette en nasjonalpark # store sammenhengende områder
0 # forby inngrep i en myr # tar vare på det som er der
1 # slå en gammel blomstereng # hindrer gjengroing
1 # la sauer beite på kystlynghei # holder heia åpen
1 # luke ut rynkerose på en strand # fjerner en fremmed art
2 # sette fiskekvoter # hvor mye som kan tas
2 # jakttid for elg # når og hvor mange
2 # krav til minste størrelse på fisk # små fisk får gyte først` }, { g: "345", sp: "Sorter argumentene i en sak om hyttefelt i fjellet.", k: ["For utbygging", "Mot utbygging"], t: `0 # det gir arbeidsplasser i bygda # økonomi
0 # flere får oppleve fjellet # friluftsliv
0 # kommunen får inntekter til skole og helse # økonomi
0 # flere kan bo og jobbe i fjellbygda hele året # bosetting
1 # trekkveien til villreinen blir smalere # natur
1 # myr må graves opp # karbon og natur
1 # det trengs mer strøm og nye veier # belastning på areal
1 # området brukes til reinbeite # næring, kultur og rettigheter` }],
  K: [[() => F.tabell([["År", "Bestand (tonn)", "Fangst (tonn)", "Tilvekst (tonn)"], ["1", "100 000", "20 000", "25 000"], ["2", "105 000", "35 000", "26 000"], ["3", "96 000", "45 000", "24 000"]]), "Tabellen viser en tenkt fiskebestand. Neste års bestand er bestanden pluss tilvekst minus fangst.", `23 # Hvor mye er bestanden i år 4? # 75 000 tonn # 96 000 tonn|51 000 tonn|117 000 tonn # 96 000 + 24 000 − 45 000 = 75 000.
34 # I hvilket år var fangsten bærekraftig? # År 1 # År 2|År 3|Ingen av dem # Bare i år 1 ble det fanget mindre enn tilveksten.
5 # Fiskerne vil ha 26 000 tonn i år 4. Hvorfor kan det likevel være for mye? # Tilveksten blir mindre når bestanden er mindre # Bestanden vokser raskere når den er liten uansett|Fangst teller ikke som tap|Kvoten må være like stor hvert år # Med bare 75 000 tonn blir tilveksten trolig lavere enn 24 000.`], [() => F.utvikling([], { enhet: "tregrense (meter over havet)", b: 390, fraNull: false, serier: [["ett område", [[1920, 960], [1950, 970], [1980, 985], [2000, 1010], [2020, 1045]], "gronn"]] }), "Grafen viser den øvre grensen for fjellbjørk i et tenkt område.", `23 # Hvor mye steg tregrensa fra 1920 til 2020? # 85 meter # 45 meter|100 meter|1045 meter # 1045 − 960 = 85.
34 # Når steg den raskest? # Fra 2000 til 2020 # Fra 1920 til 1950|Fra 1950 til 1980|Like raskt hele tiden # 35 meter på 20 år er 1,75 meter i året.
5 # Kan grafen alene vise at klimaet er årsaken? # Nei, mindre beite kan også gi høyere tregrense # Ja, for linjen stiger|Nei, for trær vokser ikke i fjellet|Ja, for årene står på aksen # Mange setre er lagt ned. For å skille årsakene kan man sammenligne områder med og uten beite.`]],
  X: [["23", 2, r => { const b = r.av([200, 300, 400, 500, 800, 1000, 1200]), p = r.av([10, 15, 20, 25, 30]); return regne(`En elgbestand på ${tall(b)} dyr vokser ${p} % i året uten jakt.\n\nHvor mange kan felles hvert år hvis bestanden skal være stabil? Se bort fra andre dødsårsaker.`, b * p / 100, `$${tall(b)} \\cdot ${tall(p / 100)} = ${tall(b * p / 100)}$ dyr. Tar man flere, minker bestanden.`, { enhet: "dyr", hint: "Hvor mange nye dyr kommer til på ett år?" }); }],
    ["345", 2, r => { const b = r.av([5000, 10000, 20000, 40000]), v = r.av([10, 15, 20]), f = r.av([25, 30, 35, 40]), n = b * (1 + v / 100 - f / 100); return regne(`En bestand har ${tall(b)} dyr. Den vokser ${v} % i året, og ${f} % av startbestanden blir fanget.\n\nHvor mange er det etter ett år?`, n, [{ t: `Endring: ${v} % − ${f} % = ${tall(v - f)} %.` }, { t: `$${tall(b)} \\cdot ${tall(avr(1 + (v - f) / 100, 2))} = ${tall(n)}$. Uttaket er større enn tilveksten, så bruken er ikke bærekraftig.` }], { enhet: "dyr", hint: "Finn den samlede endringen i prosent først." }); }],
    ["34", 1.5, r => { const a = r.av([5, 10, 20, 50]), t = r.av([.5, 1, 1.5, 2]), d = 100; return regne(`I en myr på ${a} dekar er torva i snitt ${tall(t)} meter tykk. Regn med 50 kg karbon per kubikkmeter torv.\n\nHvor mange tonn karbon er lagret? (1 dekar er 1000 m².)`, a * 1000 * t * 50 / 1000, [{ t: `Volum: $${a} \\cdot 1000 \\cdot ${tall(t)} = ${tall(a * 1000 * t)}$ m³.` }, { t: `$${tall(a * 1000 * t)} \\cdot 50\\text{ kg} = ${tall(a * 1000 * t * 50 / 1000)}$ tonn karbon.` }], { enhet: "tonn", hint: "Finn volumet først." }); }]],
  rask: `Mindre enn det vokser # bærekraftig # overfiske|fragmentering|suksesjon
Hvor mye er lov # kvote # nisje|bæreevne|rødliste
Deler leveområdet # fragmentering # restaurering|skjøtsel|suksesjon
Usikker, men unngå skade # føre var # kompensasjon|kvote|skjøtsel
Slå en eng # skjøtsel # vern|fiske|fragmentering
Myr lagrer # karbon # salt|varme|lys
Fjellarter får # mindre plass # mer plass|mer snø|flere sjøer
Naturavtalen, mål i 2030 # 30 % # 5 %|50 %|100 %
Makrellen har flyttet # nordover # sørover|oppover|innover i elvene
Grøftet myr slipper ut # CO₂ # O₂|N₂|H₂
Stort vernet område # nasjonalpark # hyttefelt|kvote|kulturmark
Bygge opp igjen # restaurering # utvinning|fragmentering|kvote`
});
}
