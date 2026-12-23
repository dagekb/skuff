/* Biologi 1, del 1: undersøkelser, slektskap, celler og celledeling. */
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
// Søyler med feilfelt: feilfelt([["Navn", snitt, standardavvik, farge], …], "enhet")
const feilfelt = (l, enhet) => { const b = 380, h = 230, topp = Math.max(...l.map(x => x[1] + x[2])) * 1.12, st = topp > 60 ? 20 : topp > 30 ? 10 : topp > 12 ? 5 : 2, Y = v => 186 - v / topp * 156, w = (b - 60) / l.length; let s = ""; for (let v = 0; v <= topp; v += st) s += `<path d="M46 ${rd(Y(v))}H${b - 8}" stroke="${FARGE.ink}" opacity=".2"/>` + F.tx(40, Y(v) + 5, tall(v), { s: 13, a: "end", v: 600 }); l.forEach(([n, v, sd, f], i) => { const x = 52 + i * w + w / 2; s += A.voks(`<rect x="${rd(x - w * .3)}" y="${rd(Y(v))}" width="${rd(w * .6)}" height="${rd(186 - Y(v))}" rx="4" fill="${FARGE[f]}" stroke="#1d1a2f" stroke-width="2"/>`, "opp", .2 + i * .2) + A.vis(`<path d="M${rd(x)} ${rd(Y(v + sd))}V${rd(Y(v - sd))}M${rd(x - 9)} ${rd(Y(v + sd))}h18M${rd(x - 9)} ${rd(Y(v - sd))}h18" stroke="${FARGE.ink}" stroke-width="3" fill="none"/>`, .9 + i * .2) + F.tx(x, 208, n, { s: 15, v: 600 }); }); return F.svg(b, h, s + F.linje(46, 186, b - 8, 186, { b: 2.5 }) + F.tx(6, 14, enhet, { s: 13, a: "start", v: 600 }), { alt: "Søylediagram med feilfelt", maks: 500 }); };

/* ============================== UNDERSØKELSER ============================== */
// Forsøk: [oppsettet, uavhengig variabel, avhengig variabel, [forhold som holdes like], hypotese som kan prøves, [hypoteser som ikke kan prøves her], største svakhet, [forhold som ikke svekker], figur]
const FORSOK = [
  ["En klasse sår 50 karsefrø i hver av fire skåler. Skålene får ulik lysstyrke, og etter sju dager måles lengden på spirene.", "lysstyrken", "lengden på spirene", ["temperaturen", "vannmengden", "typen jord"], "Spirer i svakt lys blir lengre enn spirer i sterkt lys", ["Karse er en vakker plante", "Frøene ønsker å finne sola", "Karse smaker best når den dyrkes i lys"], "Den mørke skålen sto i et kaldere rom", "Skålene hadde samme størrelse"],
  ["Gjær og sukkervann blandes i fem kolber med ulik temperatur. Etter 20 minutter måles det hvor mye gass som er dannet.", "temperaturen", "volumet av gass", ["mengden gjær", "sukkermengden", "tiden"], "Gjæren lager mer gass ved 35 °C enn ved 15 °C", ["Gjær liker sukker best", "Gass er viktig for miljøet", "Gjæren prøver å lage mest mulig gass"], "Det var mer gjær i den varmeste kolben", "Alle kolbene sto i 20 minutter"],
  ["Potetbiter veies, legges i vann med ulik saltkonsentrasjon i to timer og veies på nytt.", "saltkonsentrasjonen", "endringen i masse", ["temperaturen", "tiden i vannet", "størrelsen på bitene"], "Potetbiter mister masse når saltkonsentrasjonen er høy", ["Poteter tåler ikke salt fordi de er gode", "Salt er unaturlig", "Potetceller vil helst være tørre"], "Bitene ble ikke tørket før den siste veiingen", "Bitene ble skåret like store"],
  ["Elever måler høyden på skummet når enzymet katalase fra potet virker ved fem ulike pH-verdier.", "pH-verdien", "høyden på skummet", ["temperaturen", "mengden enzym", "mengden substrat"], "Det dannes mest skum rundt pH 7", ["Enzymer trives best når de har det bra", "Sure stoffer er farlige", "Katalase er det viktigste enzymet"], "Glasset med pH 7 var varmere enn de andre", "Samme person leste av alle glassene"],
  ["Åtte elever går, jogger og løper på en tredemølle i fire minutter hver gang. Pulsen måles rett etter.", "hvor hardt de arbeider", "pulsen", ["tiden på mølla", "hviletiden før start", "tidspunktet for målingen"], "Pulsen øker når farten på mølla øker", ["Løping er morsommere enn å gå", "Hjertet ønsker å trene", "Trening bør være obligatorisk"], "Noen fikk ikke hvile mellom øktene", "Alle brukte samme type pulsmåler"],
  ["I en hage graves det ut ruter på en halv kvadratmeter i jord med ulik fuktighet, og meitemarkene telles.", "fuktigheten i jorda", "antallet meitemark", ["størrelsen på rutene", "dybden det graves", "tidspunktet på dagen"], "Det er flere meitemark i fuktig jord enn i tørr jord", ["Meitemark er nyttigere enn maur", "Meitemark drømmer om regn", "Alle hager burde ha meitemark"], "Det ble bare gravd én rute i den tørre jorda", "Marken ble sluppet ut igjen etter tellingen"],
  ["Vasspest settes i vann i ulik avstand fra en lampe, og elevene teller boblene med oksygen per minutt.", "avstanden til lampen", "antallet bobler per minutt", ["temperaturen i vannet", "lengden på skuddet", "typen lampe"], "Det kommer flere bobler når lampen er nær", ["Planten føler seg best nær lampen", "Lys er bedre enn mørke", "Vasspest er en stygg plante"], "Vannet nærmest lampen ble mye varmere", "Tellingen ble gjort i ett minutt hver gang"],
  ["Fire like bjørkekvister settes i hvert sitt målerør med vann. Kvistene får ulik vind fra en vifte, og vanntapet måles.", "vindstyrken", "vanntapet", ["temperaturen", "lysstyrken", "bladarealet"], "Kvisten med mest vind mister mest vann", ["Bjørk vil helst stå i stille vær", "Vind er dårlig for naturen", "Bjørk er det fineste treet"], "Kvisten i mest vind hadde dobbelt så mange blader", "Rørene ble lest av etter like lang tid"],
  ["Tolv ungdommer sover fem, sju eller ni timer. Dagen etter måles reaksjonstiden med en enkel test.", "lengden på søvnen", "reaksjonstiden", ["tidspunktet for testen", "typen test", "antall forsøk per person"], "Reaksjonstiden er lengre etter fem timer søvn enn etter ni", ["Søvn er sløsing med tid", "Hjernen misliker å bli testet", "Ungdom burde legge seg tidligere"], "De som sov lite, drakk kaffe før testen", "Alle ble testet på samme maskin"],
  ["Elever måler hvor stor del av barken på ti asketrær som er dekket av lav, i ulik avstand fra en trafikkert vei.", "avstanden til veien", "dekningen av lav", ["treslaget", "høyden på stammen", "retningen som måles"], "Dekningen av lav øker med avstanden fra veien", ["Lav hater biler", "Asketrær er viktigere enn veier", "Trafikk er et samfunnsproblem"], "Trærne nær veien var mye yngre enn de andre", "Samme rutenett ble brukt på alle trærne"],
  ["Skåler med såpevann i fire farger settes i en blomstereng. Etter ett døgn telles insektene i hver skål.", "fargen på skålen", "antallet insekter", ["størrelsen på skålen", "tiden skålen står", "plasseringen i enga"], "Gule skåler samler flere insekter enn blå skåler", ["Insekter synes gult er vakkert", "Gult er en gladere farge enn blått", "Alle burde så blomstereng"], "De gule skålene sto midt i blomstene, de andre på en sti", "Alle skålene sto ute like lenge"],
  ["Like store mengder løv legges i nettingposer og graves ned i jord med ulik pH. Etter tre måneder veies det som er igjen.", "pH i jorda", "massen av løv som er igjen", ["typen løv", "dybden posene ligger på", "størrelsen på maskene"], "Løv brytes saktere ned i sur jord", ["Løv vil helst bli til jord", "Sur jord er dårlig jord", "Høsten er den beste årstiden"], "Posene i den sure jorda lå også tørrest", "Løvet ble veid før det ble gravd ned"],
  ["Pulsen til vannlopper telles gjennom mikroskopet i vann på 5, 10, 15, 20 og 25 grader.", "temperaturen i vannet", "hjertefrekvensen", ["typen vann", "tiden hver vannloppe tilvennes", "størrelsen på dyrene"], "Hjertet slår fortere i varmt vann", ["Vannlopper er mer verdt enn planter", "Vannlopper blir stresset fordi de tenker", "Kaldt vann er sunt"], "Dyrene ved 25 grader var mye mindre enn de andre", "Dyrene ble satt tilbake i dammen etterpå"],
  ["På en skole avtrykkes fingre på næringsagar før håndvask, etter vask med vann og etter vask med såpe. Koloniene telles.", "måten hendene vaskes på", "antallet bakteriekolonier", ["tiden skålene står", "temperaturen i skapet", "arealet av avtrykket"], "Det vokser færre kolonier etter vask med såpe enn med bare vann", ["Såpe er bedre enn vann fordi den lukter godt", "Bakterier er ekle", "Alle burde vaske hendene oftere"], "Skålene med såpevask sto kaldere enn de andre", "Alle skålene hadde samme type agar"]
];
bio({
  id: "bi1-undersokelse", navn: "Biologiske undersøkelser", ikon: "🔬", om: "Fra et godt spørsmål til en konklusjon du kan stå for.", tips: "Skill mellom det som endres, det som måles, og det som holdes likt.",
  forklar: () => [
    { t: "Du har sikkert sett at en plante i vinduskarmen strekker seg mot lyset. Det er en **observasjon**. Biologi begynner der: Du ser noe, undrer deg og lager en **problemstilling** som kan undersøkes, for eksempel: Hvordan påvirker lysstyrken hvor lange spirene blir?", f: F.flyt(["Observasjon: spirene strekker seg", "Problemstilling: hva gjør lyset?", "Hypotese som kan vise seg å være feil", "Forsøk eller feltarbeid", "Resultater og usikkerhet", "Konklusjon og nye spørsmål"], { farger: ["bla", "lilla", "oransje", "gronn", "turkis", "rosa"] }) },
    { t: "En **hypotese** er et foreløpig svar som kan prøves: «Spirer i svakt lys blir lengre enn spirer i sterkt lys.» Den må være **etterprøvbar**. Det betyr at resultatene kan vise at den er feil. «Planter liker lys» duger ikke, for hvordan skal du måle hva en plante liker?", f: spalter([["Kan prøves", "gronn", ["sier hva som skal måles", "kan vise seg å være feil"]], ["Kan ikke prøves", "rod", ["smak og verdier", "ønsker og hensikter hos planter", "så vag at alt passer"]]]) },
    { t: "I et forsøk endrer du **én ting**, den **uavhengige variabelen** (lysstyrken), og måler en annen, den **avhengige variabelen** (lengden). Alt annet holdes likt og kalles **kontrollerte variabler**. Hvorfor? Endrer du både lys og temperatur, vet du ikke hva som var årsaken.", f: F.tabell([["Skål", "Lys", "Vann", "Temp.", "Lengde"], ["A", "mørkt", "20 mL", "20 °C", "måles"], ["B", "svakt", "20 mL", "20 °C", "måles"], ["C", "sterkt", "20 mL", "20 °C", "måles"]]) },
    { t: "En **kontroll** er sammenligningen som viser hva som skjer uten behandlingen. Tester du et gjødsel, må noen planter få vann uten gjødsel. Når mennesker testes, kan kontrollgruppen få **placebo**, og er forsøket **dobbeltblindt**, vet verken deltakerne eller de som måler, hvem som har fått hva.", f: F.soyler([["Kontroll", 12, "graa"], ["Lite gjødsel", 17, "bla"], ["Mye gjødsel", 9, "oransje"]], { enhet: "høyde i cm", over: true }) },
    { t: "I naturen kan du ikke styre alt. Da samler du data med **feltarbeid**: prøveruter som legges ut tilfeldig, håv, kikkert og målinger av temperatur, lys og pH. Trykk på utstyret og les hva det brukes til. Notér alltid sted, dato, vær og metode, så andre kan gjenta det du gjorde.", f: F.bilde("feltarbeid", { utforsk: true }) },
    { t: "**Flere målinger** gjør deg sikrere. Ett frø kan være skadet, men femti frø gir et snitt å stole på. En **tilfeldig feil** spriker begge veier og blir mindre viktig med mange målinger. En **systematisk feil**, som en vekt som alltid viser 2 g for mye, blir ikke borte uansett hvor mange ganger du måler.", f: spalter([["Tilfeldige feil", "bla", ["spriker opp og ned", "flere målinger hjelper"]], ["Systematiske feil", "rod", ["drar alt samme vei", "må finnes og rettes"]]]) },
    { t: "**Vanlig feil:** å si at forsøket «beviste» hypotesen. Ett forsøk kan **støtte** eller **svekke** den. Og når to ting endrer seg samtidig (**korrelasjon**), er det ikke sikkert at den ene er **årsaken** til den andre. Drukning og issalg øker begge om sommeren, men det er varmen som ligger bak.", f: F.flyt(["Varmt vær", "Mer issalg OG flere som bader", "Is og drukning øker samtidig, uten at isen er årsaken"], { farger: ["oransje", "bla", "graa"] }) },
    { t: "**Husk:** Endre én ting, mål én ting, hold resten likt, ha en kontroll og gjør det mange ganger. En rapport har **innledning** (hvorfor), **metode** (hvordan), **resultater** (hva du fant) og **diskusjon** (hva det betyr, og hva som er usikkert).", f: F.flyt(["Innledning: problemstilling og hypotese", "Metode: så nøyaktig at andre kan gjenta den", "Resultater: tabeller og grafer, uten tolkning", "Diskusjon: tolkning, feilkilder, konklusjon"], { farger: ["lilla", "bla", "gronn", "oransje"] }) }
  ],
  Q: `1 # Hva er en hypotese? # Et foreløpig svar som kan prøves # Et bevis for at noe er sant|En liste over utstyret i forsøket|Et resultat som er målt mange ganger # Hypotesen kommer før forsøket. Den må være formulert slik at resultatene kan vise at den er feil.
1 # Hvilken av disse er en observasjon, og ikke en tolkning? # Tre av ti blader har brune flekker # Planten er syk og trenger hjelp|Flekkene skyldes for mye sol|Sopp er grunnen til at bladene er brune # En observasjon er det du kan se, telle eller måle. Årsaken må undersøkes før du kan si noe om den.
1 # Hva kalles den variabelen du selv endrer i et forsøk? # Uavhengig variabel # Avhengig variabel ~ Den avhengige variabelen er den du måler. Verdien avhenger av det du endrer.|Kontrollert variabel|Tilfeldig variabel # Den uavhengige variabelen velger du verdiene på. Den avhengige er det du måler etterpå.
1 # Hvorfor bør et forsøk ha en kontroll? # For å ha noe å sammenligne med # For å få raskere resultater|For å slippe å måle så mange ganger|For å være sikker på at hypotesen stemmer # Uten kontroll vet du ikke hva som ville ha skjedd uten behandlingen.
1 # Hva brukes en prøverute til? # Å telle arter på et bestemt areal # Å fange insekter i lufta|Å måle temperaturen i vannet|Å se detaljer på et blad # Prøveruten har kjent størrelse. Da kan antall og dekning sammenlignes mellom steder. #  # feltarbeid ? rute
1 # Hvor i rapporten forteller du nøyaktig hva du gjorde? # I metoden # I innledningen|I resultatene|I diskusjonen # Metoden skal være så tydelig at andre kan gjøre undersøkelsen på nytt.
2 # Hvilken problemstilling kan undersøkes med et forsøk? # Hvordan påvirker temperaturen spiringen hos karse? # Er det riktig å spise kjøtt?|Hvorfor er karse så godt?|Bør alle være interessert i planter? # Den første sier hva som skal endres (temperatur) og måles (spiring). De andre handler om smak og verdier.
2 # Du tester ett frø i lys og ett i mørke. Hva er det største problemet? # Ett frø er for lite til å trekke en konklusjon # Lys kan ikke måles|Frø kan ikke spire i mørke|Forsøket mangler en uavhengig variabel # Det ene frøet kan være skadet eller uvanlig sterkt. Med mange frø jevner slike forskjeller seg ut.
2 # En vekt viser alltid 2 gram for mye. Hva slags feil er det? # En systematisk feil # En tilfeldig feil ~ Tilfeldige feil spriker begge veier. Denne drar alltid samme vei.|En kontrollert feil|En avrundingsfeil # Alle målingene blir for høye. Flere målinger hjelper ikke; vekten må nullstilles.
2 # Hva betyr det at en undersøkelse er etterprøvbar? # Andre kan gjenta den og sammenligne # Den er godkjent av en lærer|Den er gjort med dyrt utstyr|Den ga det svaret man ventet # Når metoden er beskrevet nøyaktig, kan andre se om de får samme resultat.
2 # Hvorfor bør prøverutene legges ut tilfeldig? # Så du ikke velger de fineste stedene # Så det går raskere å telle|Så rutene får samme størrelse|Så du slipper å skrive ned hvor de lå # Velger du selv, trekkes blikket lett mot steder med mange blomster. Da blir utvalget skjevt.
2 # Hvilket diagram viser best hvordan pulsen endrer seg gjennom en økt på ti minutter? # Linjediagram med tid på x-aksen # Sektordiagram med alle målingene|Søylediagram med navnene til elevene|En liste uten tall # Når noe endres over tid, viser linjen utviklingen. Sektordiagram viser andeler av en helhet.
3 # Et forsøk viser at planter med gjødsel vokste mest, men de sto også nærmest vinduet. Hva kan du slutte? # Virkningen av gjødselet er usikker # Gjødselet virker helt sikkert|Lyset hadde ingen betydning|Gjødsel virker bare nær vinduer # Både gjødsel og lys var ulikt. Da kan du ikke skille de to årsakene. Lyset skulle vært holdt likt.
3 # Hva betyr «dobbeltblindt» i en medisinsk undersøkelse? # Verken deltaker eller den som måler, vet hvem som får hva # Forsøket gjøres to ganger i mørket|To grupper får den samme medisinen|Ingen får vite resultatet før etter ett år # Forventninger kan påvirke både hvordan man føler seg, og hvordan man måler. Dobbeltblinding fjerner begge.
3 # En elev skriver: «Resultatene beviser at hypotesen er sann.» Hvordan bør setningen være? # Resultatene støtter hypotesen # Resultatene kan ikke brukes til noe|Resultatene beviser at alle andre hypoteser er feil|Resultatene viser at hypotesen aldri kan bli feil # Nye forsøk kan gi andre svar. Vitenskapen snakker derfor om støtte og svekkelse.
3 # På en skole er det sammenheng mellom skostørrelse og leseferdighet. Hva er den beste forklaringen? # Alder påvirker begge deler # Store føtter gjør at man leser bedre|Lesing får føttene til å vokse|Sammenhengen må være en regnefeil # Eldre barn har både større føtter og mer trening i å lese. Alder er en bakenforliggende variabel.
3 # En hypotese blir ikke støttet av resultatene. Hva er god vitenskapelig praksis? # Rapportere det og vurdere hvorfor # Endre tallene så de passer|Droppe rapporten|Skrive hypotesen om, som om den var der hele tiden # Et negativt resultat er også kunnskap. Å tilpasse data eller hypotese i ettertid er juks.
3 # Hva er forskjellen på presisjon og nøyaktighet? # Presise målinger ligger tett, nøyaktige ligger nær sann verdi # Presise målinger er alltid riktige|Nøyaktige målinger har flest desimaler|Det er to ord for nøyaktig det samme # Fem målinger kan være nesten like og likevel feil alle sammen, hvis instrumentet er feilstilt.
4 # Forskere vil vite om et stoff gir skader hos mennesker, men kan ikke gi folk stoffet med vilje. Hva kan de gjøre? # Sammenligne grupper som alt har vært utsatt i ulik grad # Gi stoffet i hemmelighet|Spørre folk hva de tror om stoffet|Slutte fra ett enkelt tilfelle # Slike observasjonsstudier er etisk forsvarlige, men det kan være andre forskjeller mellom gruppene. Derfor må forskerne ta hensyn til blant annet alder og røyking.
4 # Du teller insekter i åtte ruter en solrik dag og åtte ruter i et annet område en regndag. Hva er problemet? # Været kan forklare forskjellen # Åtte ruter kan aldri gi et snitt|Insekter kan ikke telles i ruter|Områdene må ha samme navn # Værforholdene var ulike. Områdene bør undersøkes samme dag, eller mange ganger hver i ulikt vær.
4 # Hva er den beste måten å se om et funn er robust? # At andre får det samme med nye data # At det er publisert på nettet|At forskeren er kjent|At det passer med det folk tror # Replikasjon er en hjørnestein. Ett enkelt funn kan skyldes tilfeldigheter eller en feil ingen så.
4 # Et forsøk med mus skal godkjennes. Hvilket prinsipp går ut på å bruke færrest mulig dyr? # Reduksjon # Erstatning|Forbedring|Randomisering # De tre R-ene: erstatte dyr med andre metoder når det går, redusere antallet, og forbedre forholdene så dyrene lider minst mulig.
5 # Du finner flere sommerfugler på sørvendte enn på nordvendte skråninger. Hvilken undersøkelse skiller best mellom temperatur og blomster som årsak? # Finne steder med like mange blomster, men ulik temperatur # Telle sommerfugler flere ganger på samme sted|Spørre lokalkjente hvor det er flest|Fange sommerfuglene og måle vingene # Når blomstermengden er lik, må forskjellen skyldes noe annet, for eksempel temperaturen. Slik kan en variabel isoleres også i felt.
5 # En studie finner at de som drikker rødvin, har færre hjerteinfarkt. Hva bør du undersøke før du tror på en årsak? # Om vindrikkerne skiller seg ut på andre måter # Om alle drakk vinen til samme tid|Om infarktene skjedde om natta|Om vinen kom fra samme land # Inntekt, kosthold og trening kan være ulike. Slike bakenforliggende variabler kan gi en sammenheng uten at vinen er årsaken.
5 # Et legemiddel testes på 20 personer og virker litt bedre enn placebo. Hva er den mest fornuftige slutningen? # Funnet er interessant, men må prøves på flere # Middelet virker og kan selges|Placebo virker like godt som all medisin|Middelet virker ikke, for forskjellen var liten # Med få personer kan forskjellen være tilfeldig. Større og gjentatte studier gir sikrere svar.
34 # Hva styrker troverdigheten til en undersøkelse? # Metoden er beskrevet i detalj|Den har en kontrollgruppe|Den er gjentatt av andre # Resultatet var som ventet|Den er betalt av den som selger produktet # Åpenhet, kontroll og gjentakelse gjør det mulig å oppdage feil. Hvem som betaler, kan være et varsko.
45 # Hva hører hjemme i diskusjonen i en rapport? # Mulige feilkilder|Om hypotesen ble støttet|Forslag til videre undersøkelser # Rådata uten forklaring|Listen over utstyr # Diskusjonen tolker resultatene. Utstyret står i metoden, og måledataene i resultatene.`,
  P: `1 # En hypotese må kunne vise seg å være feil. # En hypotese må være bevist før forsøket begynner.
1 # I et kontrollert forsøk endres én variabel om gangen. # I et godt forsøk endres så mange variabler som mulig samtidig.
12 # Den avhengige variabelen er den som måles. # Den avhengige variabelen er den forskeren velger verdien på.
2 # Flere målinger gjør at tilfeldige feil betyr mindre. # Flere målinger fjerner også systematiske feil.
2 # Observasjoner i naturen kan gi gode data uten at noe endres. # Bare forsøk på et laboratorium regnes som biologisk forskning.
3 # En korrelasjon viser at to ting varierer sammen. # En korrelasjon viser at den ene tingen er årsak til den andre.
3 # Et uventet resultat kan være like nyttig som et ventet. # Et uventet resultat betyr at forsøket er mislykket.
4 # En vitenskapelig teori er støttet av mange uavhengige undersøkelser. # En vitenskapelig teori er bare en gjetning som ikke er prøvd.
4 # Forsøk med mennesker krever informert samtykke. # Forsøk med mennesker kan gjøres uten å si fra hvis formålet er godt.
5 # En stor studie kan også være feil hvis utvalget er skjevt. # En studie med mange deltakere gir alltid riktig svar.`,
  B: `1 # problemstilling # spørsmålet undersøkelsen skal svare på # =
1 # hypotese # et foreløpig svar som kan prøves og vise seg å være feil # =
1 # kontrollgruppe # gruppen som ikke får behandlingen, og som de andre sammenlignes med # kontroll
2 # uavhengig variabel # det forskeren endrer eller velger verdien på # den uavhengige variabelen
2 # avhengig variabel # det som måles i forsøket # den avhengige variabelen
2 # feilkilde # noe ved metoden som kan gjøre resultatet misvisende # feilkilder
3 # placebo # behandling uten virkestoff, som ser ut som den ekte # =
3 # systematisk feil # feil som drar alle målingene i samme retning # =
3 # korrelasjon # at to størrelser varierer sammen, uten at det sier hva som er årsaken # =
4 # replikasjon # at en undersøkelse blir gjentatt for å se om resultatet blir det samme # replikering
4 # randomisering # å la tilfeldigheter avgjøre hvem som havner i hvilken gruppe # =`,
  R: `12 # Sett delene av en naturvitenskapelig undersøkelse i riktig rekkefølge. # Gjøre en observasjon og undre seg|Formulere en problemstilling|Lage en hypotese om svaret|Planlegge og gjennomføre forsøket|Behandle dataene fra forsøket|Trekke en konklusjon ut fra resultatene # Observasjonen gir spørsmålet, hypotesen er et mulig svar, og først når dataene er behandlet, kan du konkludere.
34 # Sett delene av rapporten i vanlig rekkefølge. # Innledning|Metode|Resultater|Diskusjon|Kildeliste # Leseren må vite hvorfor og hvordan før resultatene gir mening. Tolkningen kommer etter resultatene.
35 # Du skal undersøke planter i en eng med prøveruter. Sett arbeidet i rekkefølge. # Avgrense området og lage problemstillingen|Trekke tilfeldige plasser til rutene|Legge ut rutene og bestemme artene i dem|Regne ut snittet for hver art|Sammenligne snittene og diskutere usikkerheten # Plassene må trekkes før rutene legges ut, og snittet kan først regnes når alle rutene er talt.`,
  A: `12 # Koble utstyret til det du bruker det til. # håv = fange smådyr i lufta eller vannet|prøverute = telle planter på et kjent areal|lupe = se detaljer på blad og insekter|pH-meter = måle hvor surt vannet er|kikkert = studere fugler uten å skremme dem|feltbok = notere sted, tid, vær og metode
34 # Koble feilen til tiltaket som hjelper best. # vekten viser alltid for mye = nullstille og kontrollere vekten|ett frø kan være skadet = bruke mange frø i hver gruppe|den som måler, vet hvem som fikk medisin = gjøre målingen blind|de fineste stedene ble valgt = trekke plassene tilfeldig|lyset var ulikt i skålene = holde lysstyrken konstant`,
  Y: `2 # I forsøket endret vi temperaturen, som er den [uavhengige|avhengige|kontrollerte] variabelen. Vi målte gassvolumet, som er den [avhengige|uavhengige|tilfeldige] variabelen. Mengden gjær var lik i alle kolbene og er en [kontrollert|uavhengig|ukjent] variabel. # Det du endrer, er uavhengig. Det du måler, er avhengig. Det som holdes likt, er kontrollert.
34 # Resultatene [støtter|beviser|avgjør] hypotesen. Siden bare fem planter ble målt, er konklusjonen [usikker|sikker|ugyldig]. Neste gang bør vi bruke [flere planter|færre planter|bare én plante]. # Ett lite forsøk gir støtte, men ikke bevis. Et større utvalg gir et sikrere svar.
45 # Grafen viser at antall lakselus og temperaturen øker samtidig. Det er en [korrelasjon|kontroll|konklusjon]. For å si noe om [årsaken|tallene|datoen] må vi gjøre et forsøk der bare [temperaturen|årstiden|merden] endres. # Sammenheng er ikke det samme som årsak. Et kontrollert forsøk kan skille mellom de to.`,
  M: `23 # Trykk på alle setningene som er observasjoner. # *Bladet er 6 cm langt.|Bladet er spist av en larve fordi det smaker godt.|*Det er fire hull i bladet.|Planten kommer til å dø.|*Kanten av bladet er sagtannet. # Lengde, antall hull og form kan ses og måles. Hva som spiste bladet, og hva som vil skje, er slutninger.
45 # Trykk på setningene som er tolkninger, og som hører hjemme i diskusjonen. # Snittet i gruppe A var 14 cm.|*Forskjellen kan skyldes at gruppe A fikk mer lys.|Gruppe B hadde 12 planter.|*Resultatet tyder på at gjødselet virket.|Den lengste planten var 19 cm. # Tall og målinger er resultater. Når du forklarer dem eller sier hva de tyder på, tolker du.`,
  S: [{ g: "123", sp: "Sorter: kan påstanden prøves med en undersøkelse, eller er den en verdivurdering?", k: ["Kan prøves", "Verdivurdering"], t: `0 # Meitemark graver dypere når jorda er tørr # kan måles i felt eller i et akvarium med jord
0 # Karse spirer raskere ved 20 °C enn ved 10 °C # kan måles
0 # Ørreten vokser saktere i surt vann # kan måles
0 # Elever med vaskede hender har færre bakteriekolonier # kan telles
0 # Bjørk får blader tidligere i varme vårer # kan sammenlignes år for år
1 # Ulv bør få leve i alle deler av landet # handler om hva vi mener er riktig
1 # Orkideer er vakrere enn løvetenner # handler om smak
1 # Det er galt å bruke dyr i forskning # et etisk standpunkt
1 # Naturen er viktigere enn nye veier # en prioritering av verdier
1 # Alle burde lære navnet på ti fugler # et ønske om hva folk bør kunne`, hint: "Kan du se for deg hva du skulle ha målt?" },
  { g: "345", sp: "Sorter feilene.", k: ["Tilfeldig feil", "Systematisk feil"], t: `0 # Stoppeklokka startes litt for tidlig eller for sent, ulikt hver gang # spriker begge veier
0 # Naturlig variasjon mellom frøene # noen er større, noen mindre
0 # Avlesningen av skalaen varierer litt fra gang til gang # spriker begge veier
0 # Små vindkast under målingene # tilfeldig påvirkning
1 # Termometeret viser alltid 1,5 grader for høyt # drar alt samme vei
1 # Vekten ble ikke nullstilt med skålen på # alt blir like mye for tungt
1 # Alle rutene ble lagt der det var flest blomster # skjevt utvalg gir alltid for høye tall
1 # Boblene telles bare når de er store nok til å synes # tallet blir alltid for lavt`, hint: "Blir feilen mindre når du tar snittet av mange målinger?" }],
  K: [[() => F.tabell([["Temperatur", "Spirte av 50 frø"], ["5 °C", "4"], ["15 °C", "31"], ["25 °C", "46"], ["35 °C", "22"], ["45 °C", "0"]]), "Karsefrø ble satt til spiring ved fem temperaturer. Tabellen viser hvor mange av 50 frø som hadde spirt etter tre dager.", `12 # Ved hvilken temperatur spirte flest frø? # 25 °C # 15 °C|35 °C|45 °C # 46 av 50 frø spirte ved 25 °C.
23 # Hva er den avhengige variabelen? # Antall spirte frø # Temperaturen|Antall frø i hver skål|Antall dager # Temperaturen ble valgt på forhånd. Det som ble målt, var hvor mange frø som spirte.
34 # Hva kan du slutte ut fra tabellen? # Spiringen er best nær 25 °C av de temperaturene som ble prøvd # Karse spirer bedre jo varmere det er|Optimum er nøyaktig 25,0 °C|Karsefrø dør alltid ved 5 °C # Tallene stiger til 25 °C og faller igjen. Optimum kan ligge litt over eller under, for det er ti grader mellom målingene.
45 # Hvordan finner du optimum mer nøyaktig? # Prøve flere temperaturer mellom 20 og 30 °C # Gjenta forsøket ved 5 og 45 °C|Bruke færre frø i hver skål|Vente til alle frøene har spirt # Tettere målinger rundt toppen viser bedre hvor den ligger.`],
  [() => kurver([["med gjødsel", [[0, 4], [1, 6], [2, 9], [3, 13], [4, 18]], "gronn"], ["uten", [[0, 4], [1, 5.5], [2, 7], [3, 9], [4, 11]], "graa"]], { y: "høyde (cm)", x: "uker" }), "Grafen viser snitthøyden til to grupper bønneplanter gjennom fire uker. Alt annet enn gjødselet var likt.", `12 # Hvor høye var plantene uten gjødsel i snitt etter fire uker? # 11 cm # 18 cm|9 cm|4 cm # Les av den grå linjen ved uke 4.
23 # Hva er gruppen uten gjødsel i dette forsøket? # Kontrollen # Hypotesen|Den uavhengige variabelen|Feilkilden # Den viser hvordan plantene vokser uten behandlingen.
34 # Hva mangler for å vurdere om forskjellen er til å stole på? # Antall planter og spredningen i gruppene # Navnet på bønnene|En tredje farge i grafen|Vekten på pottene # Er det bare to planter i hver gruppe, eller spriker tallene mye, er forskjellen usikker.
5 # Noen foreslår å gi enda mer gjødsel for å få enda høyere planter. Hva sier grafen om det? # Ingenting sikkert, for bare én mengde er prøvd # At dobbel mengde gir dobbel høyde|At mer gjødsel alltid gir høyere planter|At gjødsel slutter å virke etter fire uker # Du kan ikke gå utenfor det som er målt. For mye gjødsel kan også skade røttene.`]],
  X: [["12345", 5, (r, n) => {
    const [t, u, a, k, h, hf, svak, ok] = r.av(FORSOK), kan = r.trekk(k, 2), q = n < 3 ? r.hel(0, 2) : r.hel(0, 4), los = `Det som endres, er ${u}. Det som måles, er ${a}. Dette bør holdes likt: ${k.join(", ")}.`;
    if (q === 0) return { type: "valg", sp: `${t}\n\nHva er den uavhengige variabelen?`, svar: stor(u), feil: [a, ...kan].map(stor), hvis: { [stor(a)]: "Dette er det som måles, altså den avhengige variabelen." }, hint: "Hva har de som gjør forsøket, bestemt på forhånd at skal være ulikt?", losning: los };
    if (q === 1) return { type: "valg", sp: `${t}\n\nHva er den avhengige variabelen?`, svar: stor(a), feil: [u, ...kan].map(stor), hvis: { [stor(u)]: "Dette er det som endres, altså den uavhengige variabelen." }, hint: "Hva leses av, telles eller måles til slutt?", losning: los };
    if (q === 2) return { type: "flervalg", sp: `${t}\n\nHva bør holdes likt i alle gruppene?`, riktige: k.map(stor), feil: [u, a].map(stor), losning: los };
    if (q === 3) return { type: "valg", sp: `${t}\n\nHvilken hypotese kan prøves med dette forsøket?`, svar: h, feil: hf, hint: "En hypotese må handle om det som endres og det som måles.", losning: `«${h}» sier hva som skal skje med det som måles. De andre handler om smak, verdier eller hensikter, og kan ikke måles her.` };
    const andre = r.trekk(FORSOK.filter(x => x[0] !== t), 1)[0]; return { type: "valg", sp: `${t}\n\nHva ville svekke konklusjonen mest?`, svar: svak, feil: [ok, "Resultatene ble ført i en tabell", "Hypotesen ble skrevet ned før forsøket"], hint: "Hva gjør at noe annet enn det som skulle prøves, også er ulikt?", losning: `${pkt(svak)} Da kan forskjellen skyldes noe annet enn ${u}.` };
  }]],
  rask: `Det du endrer # uavhengig # avhengig|kontrollert|tilfeldig
Det du måler # avhengig # uavhengig|kontrollert|konstant
Det som holdes likt # kontrollert # avhengig|uavhengig|målt
Foreløpig svar # hypotese # metode|resultat|feilkilde
Gruppen uten behandling # kontroll # placebo|hypotese|utvalg
Medisin uten virkestoff # placebo # vaksine|kontroll|hormon
Feil som drar én vei # systematisk # tilfeldig|kontrollert|normal
Å gjenta en studie # replikasjon # resepsjon|regulering|rotasjon
To ting varierer sammen # korrelasjon # årsak|konklusjon|kontroll
Hva du gjorde # metode # resultat|diskusjon|innledning
Tolkning av resultater # diskusjon # metode|innledning|kildeliste
Ramme for å telle planter # prøverute # lupe|håv|kikkert`
});

/* ============================== STATISTIKK ============================== */
// Fem avvik fra snittet som gir pent standardavvik (kvadratsummen er 4 ganger et kvadrattall, siden vi deler på n − 1 = 4)
const AVVIK = (() => { const ut = []; for (let a = -9; a <= 0; a++) for (let b = a; b <= 9; b++) for (let c = b; c <= 9; c++) for (let d = c; d <= 9; d++) { const e = -(a + b + c + d); if (e < d || e > 12) continue; const s = Math.sqrt((a * a + b * b + c * c + d * d + e * e) / 4); if (Number.isInteger(s) && s > 0 && s < 6) ut.push([[a, b, c, d, e], s]); } return ut; })();
const MAAL = [["lengden på fem bjørkeblader", "mm", 40, 70], ["høyden på fem karseplanter", "mm", 30, 60], ["antall frø i fem frøkapsler", "frø", 20, 45], ["pulsen til fem elever i ro", "slag/min", 58, 78], ["lengden på fem blåskjell", "mm", 40, 65], ["antall meitemark i fem ruter", "mark", 12, 30], ["massen til fem solsikkefrø", "mg", 45, 80], ["antall spalteåpninger i fem synsfelt", "åpninger", 25, 60]];
bio({
  id: "bi1-statistikk", navn: "Data og enkel statistikk", ikon: "x̄", om: "Snitt, median, spredning og prosent, og hva tallene egentlig sier.", tips: "Se på både midten og spredningen før du trekker en slutning.",
  forklar: () => [
    { t: "Du måler fem blåskjell fra fjæra. Ingen er like lange. Slik er det alltid i biologien: levende ting **varierer**. Derfor må vi ha to ting: et tall for **midten** og et tall for **spredningen**.", f: F.soyler([["A", 41], ["B", 44], ["C", 46], ["D", 47], ["E", 52]], { enhet: "lengde i mm", over: true }) },
    { t: "**Gjennomsnittet** er summen delt på antallet. De fem skjellene er 41, 44, 46, 47 og 52 mm. Summen er 230 mm, og snittet er $\\frac{230}{5} = 46$ mm. Det skrives ofte $\\overline{x}$.", f: F.steg(["\\overline{x} = \\frac{41 + 44 + 46 + 47 + 52}{5}", ["\\overline{x} = \\frac{230}{5}", "legg sammen først"], ["\\overline{x} = 46", "mm i snitt"]]) },
    { t: "**Medianen** er verdien i midten når tallene står i rekkefølge. Er det et partall målinger, tar du snittet av de to midterste. Medianen tåler **ekstreme verdier** bedre: Bytter vi ut 52 med 152, hopper snittet til 66, men medianen er fortsatt 46.", f: F.tabell([["Måling", "Snitt", "Median"], ["41, 44, 46, 47, 52", "46", "46"], ["41, 44, 46, 47, 152", "66", "46"]]) },
    { t: "To grupper kan ha samme snitt og likevel være helt ulike. **Variasjonsbredden** er største minus minste verdi. **Standardavviket** sier omtrent hvor langt målingene pleier å ligge fra snittet. Lite standardavvik betyr at målingene ligger tett.", f: F.graf({ x: [0, 20], y: [0, 6], steg: 2, stegY: 2, h: 200, xnavn: "cm", ynavn: "antall", f: [{ f: x => 5.4 * Math.exp(-((x - 10) ** 2) / 4), farge: "bla", navn: "tett", navnX: 11.6 }, { f: x => 2.6 * Math.exp(-((x - 10) ** 2) / 32), farge: "oransje", navn: "spredt", navnX: 15.2 }] }) },
    { t: "Slik regner du **standardavviket** til et utvalg: finn avviket fra snittet for hver måling, kvadrer dem, legg sammen, del på **antallet minus én** og ta kvadratroten. For 41, 44, 46, 47 og 52 er avvikene −5, −2, 0, 1 og 6. Regnearket gjør det samme med =STDAV.S.", f: F.steg([["(-5)^2 + (-2)^2 + 0^2 + 1^2 + 6^2 = 66", "summen av kvadratene"], ["\\frac{66}{5 - 1} = 16,5", "del på antallet minus én"], ["s = \\sqrt{16,5} \\approx 4,1", "mm"]]) },
    { t: "**Prosent endring** brukes når startverdiene er ulike. En potetbit som går fra 8,0 g til 7,2 g, har endret massen med $\\frac{7,2 - 8,0}{8,0} \\cdot 100\\,\\% = -10\\,\\%$. Del alltid på **startverdien**, ikke på sluttverdien.", f: F.tabell([["Bit", "Før", "Etter", "Endring"], ["A", "8,0 g", "7,2 g", "−10 %"], ["B", "4,0 g", "3,2 g", "−20 %"]]) },
    { t: "Når du sammenligner to grupper, ser du på snittene **og** spredningen. Strekene på søylene kalles **feilfelt** og viser ofte standardavviket. Er forskjellen liten og feltene overlapper mye, kan den være tilfeldig. Da trengs flere målinger eller en statistisk test. **Husk:** Et snitt uten spredning og antall forteller bare halve historien.", f: feilfelt([["Skygge", 14, 2, "turkis"], ["Sol", 21, 2.5, "oransje"]], "lengde i cm") }
  ],
  Q: `1 # Hva er medianen? # Den midterste verdien i en sortert liste # Summen delt på antallet ~ Det er gjennomsnittet.|Den verdien som finnes flest ganger ~ Det er typetallet.|Forskjellen på største og minste # Tallene må først stå i rekkefølge. Så er medianen den i midten.
1 # Hva sier standardavviket noe om? # Hvor mye målingene spriker # Hvor mange målinger som er gjort|Hvor høyt snittet er|Hvor mange feil som er gjort # Et stort standardavvik betyr at verdiene ligger spredt rundt snittet.
1 # Hva er variasjonsbredden til 12, 15, 19 og 27? # 15 # 27 ~ Det er den største verdien. Trekk fra den minste.|4|18,25 # Største minus minste: 27 − 12 = 15.
1 # Hvilken aksetittel er best når du har målt planter hver uke? # Høyde (cm) # Tall|Planter|Min graf # Aksen må si hva som er målt og i hvilken enhet.
2 # Fire elever måler samme blad: 6,1, 6,2, 6,1 og 9,4 cm. Hva bør de gjøre? # Kontrollere målingen på 9,4 cm # Bruke 9,4 cm fordi den er størst|Ta med bare den første målingen|Bytte alle tallene til 6,2 # En verdi langt fra de andre kan være en målefeil. Den må undersøkes før man eventuelt utelater den, og det skal stå i rapporten.
2 # Hvorfor kan medianen være bedre enn snittet når én verdi er ekstremt stor? # Den påvirkes lite av den ene verdien # Den er alltid større enn snittet|Den bruker flere av målingene|Den er enklere å skrive # Snittet dras mot den ekstreme verdien. Medianen bryr seg bare om rekkefølgen.
2 # Du vil sammenligne prosentvis masseendring hos potetbiter av ulik størrelse. Hva deler du endringen på? # Startmassen # Sluttmassen|Antall biter|Saltkonsentrasjonen # Prosent endring er (slutt − start) delt på start.
2 # Hvilken gruppe har minst standardavvik? # 20, 21, 20, 19 # 10, 20, 30, 20|5, 35, 20, 20|15, 25, 10, 30 # I den første gruppen ligger alle verdiene nær 20.
3 # To enger har begge et snitt på 8 arter per rute. Standardavviket er 1 i eng A og 5 i eng B. Hva betyr det? # Rutene i B er mye mer ulike # Eng B har flere arter totalt|Eng A er målt feil|Engene er helt like # Snittet er likt, men i B varierer artstallet sterkt fra rute til rute.
3 # Hvorfor bør antall målinger (n) stå i tabellen? # Det viser hvor sikkert snittet er # Det gjør snittet større|Det erstatter standardavviket|Det forteller hvem som målte # Et snitt av 100 planter er mer til å stole på enn et snitt av 3.
3 # Hvilken figur passer best til å vise sammenhengen mellom temperatur og puls hos 40 vannlopper? # Punktdiagram # Sektordiagram|Ett enkelt søylediagram|Tidslinje # Hvert dyr blir ett punkt. Da ser du både mønsteret og spredningen.
3 # Feilfeltene for to søyler overlapper nesten helt. Hva er den beste tolkningen? # Forskjellen kan være tilfeldig # Forskjellen er bevist|Målingene er ugyldige|Snittene er nøyaktig like # Når spredningen er stor i forhold til forskjellen, trengs flere data eller en test.
4 # En avis skriver at risikoen er «doblet». Risikoen gikk fra 1 til 2 av 10 000. Hva bør du legge merke til? # Den absolutte økningen er svært liten # Tallet må være feil|Alle får sykdommen til slutt|En dobling er alltid farlig # Relativ økning er 100 %, men absolutt økning er 1 av 10 000. Begge tallene trengs for å forstå risikoen.
4 # Et resultat kalles statistisk signifikant. Hva betyr det? # Det er lite trolig at tilfeldigheter alene gir så stor forskjell # Forskjellen er stor og viktig|Hypotesen er bevist en gang for alle|Alle individene reagerte likt # Signifikant handler om hvor sannsynlig resultatet er ved ren tilfeldighet. En liten forskjell kan være signifikant, men uviktig.
4 # Hvorfor deler vi på n − 1 og ikke n i standardavviket til et utvalg? # Ellers blir spredningen i bestanden litt undervurdert # Fordi den første målingen alltid er feil|Fordi snittet ikke er en måling|For at svaret skal bli et helt tall # Utvalget ligger tettere rundt sitt eget snitt enn bestanden gjør. Å dele på n − 1 retter opp det.
5 # Du måler 30 planter i sol og 30 i skygge. Snittene er 14,2 og 14,5 cm, begge med standardavvik 3 cm. Hva skriver du? # Vi fant ingen tydelig forskjell # Skyggeplantene er klart høyest|Lys påvirker aldri planter|Forsøket må forkastes # Forskjellen på 0,3 cm er liten i forhold til spredningen på 3 cm. Det er ikke det samme som at lys aldri betyr noe.
5 # Snittet av antall unger per kull er 4,3. En elev sier: «Det må være feil, for ingen har 4,3 unger.» Hva svarer du? # Et snitt trenger ikke være en mulig enkeltverdi # Snittet må alltid rundes ned til et helt tall|Det betyr at noen unger er døde|Snitt kan ikke brukes på dyr # Snittet beskriver hele gruppen. 43 unger fordelt på 10 kull gir 4,3 per kull.
5 # En y-akse starter på 95 i stedet for 0. Hva kan skje? # Små forskjeller ser store ut # Tallene i tabellen blir feil|Standardavviket øker|Grafen viser korrelasjon som årsak # Aksen er kuttet. Det kan være greit, men da må det komme tydelig fram.
34 # Hva bør være med når du presenterer et snitt? # Antall målinger|Enhet|Et mål på spredningen # Navnet på den som regnet|Alle desimalene på kalkulatoren # Uten enhet, antall og spredning kan ikke leseren vurdere tallet. For mange desimaler gir falsk nøyaktighet.`,
  P: `1 # Snitt og median kan være ulike. # Snitt og median er alltid det samme tallet.
1 # Målinger av levende ting varierer selv når alt er gjort riktig. # Når målinger varierer, er noe alltid gjort feil.
2 # En ekstrem verdi trekker snittet mer enn medianen. # En ekstrem verdi trekker medianen mer enn snittet.
23 # Standardavviket har samme enhet som målingene. # Standardavviket er alltid oppgitt i prosent.
3 # To grupper kan ha likt snitt og ulikt standardavvik. # To grupper med likt snitt har også likt standardavvik.
4 # En stor prosentvis økning kan være liten i absolutte tall. # En stor prosentvis økning er alltid stor i absolutte tall.
4 # Et resultat som ikke er signifikant, kan skyldes for få målinger. # Et resultat som ikke er signifikant, beviser at det ikke er noen forskjell.
5 # Sammenhengen mellom to variabler kan være sterk uten at den ene er årsaken. # Når sammenhengen er sterk nok, er årsaken bevist.`,
  B: `1 # gjennomsnitt # summen av verdiene delt på antallet # snitt|gjennomsnittet|snittet
1 # median # den midterste verdien når tallene er sortert # medianen
1 # typetall # verdien som forekommer flest ganger # typetallet
2 # variasjonsbredde # forskjellen på den største og den minste verdien # variasjonsbredden
2 # standardavvik # et mål på hvor langt målingene pleier å ligge fra snittet # standardavviket
3 # feilfelt # strek på en søyle eller et punkt som viser usikkerhet eller spredning # =
3 # utvalg # de individene som faktisk er målt # utvalget
4 # signifikant # så stor forskjell at den neppe skyldes tilfeldigheter # statistisk signifikant`,
  A: `23 # Koble spørsmålet til det tallet som gir best svar. # Hvor ligger midten når én verdi er ekstrem? = median|Hvor mye spriker målingene? = standardavvik|Hvor sikkert er snittet? = antall målinger|Hvilken blomsterfarge er vanligst? = typetall|Hvor mye endret massen seg i forhold til starten? = prosent endring`,
  Y: `3 # Målingene var 4, 5, 5, 6 og 20. Den ekstreme verdien drar opp [snittet|medianen|typetallet], mens [medianen|snittet|variasjonsbredden] fortsatt er 5. Før vi stryker 20, må vi [kontrollere målingen|gjette en bedre verdi|gange med to]. # Snittet blir 8, medianen er 5. En verdi skal aldri fjernes uten en god grunn som står i rapporten.
45 # Snittet er høyest i gruppe A, men feilfeltene [overlapper|mangler|er like lange]. Forskjellen kan derfor være [tilfeldig|bevist|umulig]. Med flere [målinger|desimaler|farger] blir svaret sikrere. # Stor spredning og liten forskjell gir usikkerhet. Flere målinger gir et sikrere snitt.`,
  S: [{ g: "234", sp: "Sorter: forteller tallet om midten eller om spredningen?", k: ["Midten", "Spredningen"], t: `0 # gjennomsnitt # legg sammen og del
0 # median # den midterste verdien
0 # typetall # den vanligste verdien
0 # «De fleste skjellene var rundt 46 mm» # sier hvor målingene ligger
1 # standardavvik # typisk avstand fra snittet
1 # variasjonsbredde # største minus minste
1 # «Skjellene var alt fra 20 til 80 mm» # sier hvor ulike de er
1 # lengden på feilfeltet # viser hvor mye målingene spriker` }],
  K: [[() => feilfelt([["Kontroll", 12, 1.5, "graa"], ["Gjødsel A", 13, 2, "bla"], ["Gjødsel B", 19, 1.5, "gronn"]], "høyde i cm"), "Søylene viser snitthøyden til 8 planter i hver gruppe. Strekene viser ett standardavvik opp og ned.", `23 # Hvilken gruppe skiller seg tydeligst fra kontrollen? # Gjødsel B # Gjødsel A|Ingen av dem|Begge like mye # B ligger 7 cm over kontrollen, og strekene er langt fra å overlappe.
34 # Hva er den beste tolkningen av gjødsel A? # Forskjellen fra kontrollen er usikker # A virker bedre enn B|A gir lavere planter enn kontrollen|A er bevist virkningsfull # Snittet er bare 1 cm høyere, spredningen er større enn forskjellen, og det er få planter i hver gruppe.
12 # Omtrent hva er snitthøyden i kontrollgruppen? # 12 cm # 19 cm|13 cm|1,5 cm # Les av toppen av den grå søylen. 1,5 cm er standardavviket.
45 # Hva ville gjøre konklusjonen om gjødsel A sikrere? # Flere planter i hver gruppe # Bare å måle den høyeste planten|Å fjerne standardavviket fra figuren|Å avrunde snittene til hele tiere # Flere målinger gir et sikrere snitt, så en liten forskjell lettere kan skilles fra tilfeldigheter.`]],
  X: [["12", 4, (r, n) => { const [hva, e, a, b] = r.av(MAAL), m = r.hel(a, b), [av] = r.av(AVVIK), l = r.bland(av.map(x => m + x)); return regne(`${stor(hva)} er ${l.map(x => tall(x)).join(", ")} ${e}.\n\nRegn ut gjennomsnittet.`, m, [{ t: `Summen er ${l.join(" + ")} = ${tall(5 * m)}.` }, { t: `Del på antallet: $\\frac{${5 * m}}{5} = ${m}$ ${e}.` }], { enhet: e, hint: "Legg sammen alle målingene og del på hvor mange de er." }); }],
    ["12", 3, (r, n) => { const [hva, e, a, b] = r.av(MAAL), k = n < 2 ? 5 : r.av([5, 6, 7]), m = r.hel(a, b), l = Array.from({ length: k }, () => m + r.hel(-7, 7)), s = [...l].sort((x, y) => x - y), md = median(l); return regne(`${stor(hva.replace("fem", tallord(k)))} er ${l.join(", ")} ${e}.\n\nFinn medianen.`, md, [{ t: `Sortert: ${s.join(", ")}.` }, { t: k % 2 ? `Den midterste er ${tall(md)} ${e}.` : `Det er to i midten, ${s[2]} og ${s[3]}. Snittet av dem er ${tall(md)} ${e}.` }], { enhet: e, hint: "Skriv tallene i stigende rekkefølge først." }); }],
    ["234", 3, r => { const fra = r.av([4, 5, 8, 10, 12.5, 20]), p = r.av([-30, -20, -15, -10, -5, 5, 10, 15, 20, 30]), til = avr(fra * (1 + p / 100), 3); return regne(`En potetbit veide ${tall(fra)} g før den ble lagt i vann, og ${tall(til)} g etterpå.\n\nHvor mange prosent endret massen seg? Bruk minus hvis massen ble mindre.`, p, [{ t: `Endringen er ${tall(til)} g − ${tall(fra)} g = ${tall(avr(til - fra, 3))} g.` }, { t: `Del på startmassen: $\\frac{${tall(avr(til - fra, 3))}}{${tall(fra)}} \\cdot 100\\,\\% = ${tall(p)}\\,\\%$.` }], { enhet: "%", tol: .3, hint: "Trekk start fra slutt, og del på start.", hvis: { [tall(-p)]: "Tallet er riktig, men fortegnet er feil. Ble biten tyngre eller lettere?" } }); }],
    ["345", 4, r => { const [hva, e, a, b] = r.av(MAAL), m = r.hel(a, b), [av, s] = r.av(AVVIK), l = av.map(x => m + x), q = av.map(x => x * x); return regne(`${stor(hva)} er ${l.join(", ")} ${e}. Snittet er ${m}.\n\nRegn ut standardavviket til utvalget (del på antallet minus én).`, s, [{ t: `Avvikene fra snittet: ${av.map(v => tall(v)).join(", ")}.` }, { t: `Kvadratene: ${q.join(" + ")} = ${q.reduce((x, y) => x + y, 0)}.` }, { t: `$s = \\sqrt{\\frac{${q.reduce((x, y) => x + y, 0)}}{5 - 1}} = \\sqrt{${s * s}} = ${s}$ ${e}.` }], { enhet: e, hint: "Avvik, kvadrer, summer, del på 4 og ta kvadratroten." }); }],
    ["45", 2.5, r => { const n = r.av([200, 300, 400, 500, 800]), p = r.av([5, 8, 12, 15, 24, 35, 42]), k = Math.round(n * p / 100); return r.sjanse(.5) ? regne(`Av ${n} undersøkte asketrær hadde ${k} tegn på askeskuddsyke.\n\nHvor mange prosent var syke?`, p, `$\\frac{${k}}{${n}} \\cdot 100\\,\\% = ${p}\\,\\%$.`, { enhet: "%" }) : regne(`${p} % av ${n} asketrær hadde tegn på askeskuddsyke.\n\nHvor mange trær er det?`, k, `$${n} \\cdot ${tall(p / 100)} = ${k}$ trær.`, { enhet: "trær" }); }],
    ["35", 2, r => { const [hva, e, a, b] = r.av(MAAL), m = r.hel(a, b), l = r.bland([m - 2, m - 1, m, m + 1, m + 2]), x = r.av([50, 100, 150]), ny = l.map(v => v === m + 2 ? v + x : v); return { type: "flervalg", sp: `${stor(hva)} er ${l.join(", ")} ${e}. Ved en skrivefeil ble ${m + 2} til ${m + 2 + x}.\n\nHvilke tall blir endret av feilen?`, riktige: ["Gjennomsnittet", "Standardavviket", "Variasjonsbredden"], feil: ["Medianen", "Antallet målinger"], losning: `Snittet går fra ${m} til ${tall(snitt(ny))}, og spredningen blir mye større. Medianen er fortsatt ${m}, for den midterste verdien er den samme.` }; }]],
  rask: `Sum delt på antall # snitt # median|typetall|bredde
Midterste verdi # median # snitt|typetall|avvik
Vanligste verdi # typetall # median|snitt|utvalg
Størst minus minst # bredde # snitt|median|avvik
Snitt av 4, 6, 8 # 6 # 8|18|4
Median av 2, 3, 9 # 3 # 9|2|14
Median av 1, 5, 7, 9 # 6 # 5|7|22
10 % av 250 # 25 # 2,5|250|10
Fra 20 g til 15 g # −25 % # −5 %|−33 %|25 %
Fra 40 g til 50 g # 25 % # 10 %|20 %|50 %
Kvadratrot av 16 # 4 # 8|2|256
Bredde i 3, 8, 12 # 9 # 12|8|3`
});

/* ============================== TAKSONOMI ============================== */
// Klassifisering: [navn, rekke, klasse, orden, familie, vitenskapelig navn]
const KLASS = [["rødrev", "ryggstrengdyr", "pattedyr", "rovdyr", "hundefamilien", "Vulpes vulpes"], ["fjellrev", "ryggstrengdyr", "pattedyr", "rovdyr", "hundefamilien", "Vulpes lagopus"], ["ulv", "ryggstrengdyr", "pattedyr", "rovdyr", "hundefamilien", "Canis lupus"], ["gaupe", "ryggstrengdyr", "pattedyr", "rovdyr", "kattefamilien", "Lynx lynx"], ["brunbjørn", "ryggstrengdyr", "pattedyr", "rovdyr", "bjørnefamilien", "Ursus arctos"], ["isbjørn", "ryggstrengdyr", "pattedyr", "rovdyr", "bjørnefamilien", "Ursus maritimus"], ["elg", "ryggstrengdyr", "pattedyr", "klauvdyr", "hjortefamilien", "Alces alces"], ["rein", "ryggstrengdyr", "pattedyr", "klauvdyr", "hjortefamilien", "Rangifer tarandus"], ["kjøttmeis", "ryggstrengdyr", "fugler", "spurvefugler", "meisefamilien", "Parus major"], ["blåmeis", "ryggstrengdyr", "fugler", "spurvefugler", "meisefamilien", "Cyanistes caeruleus"], ["svarttrost", "ryggstrengdyr", "fugler", "spurvefugler", "trostefamilien", "Turdus merula"], ["gråtrost", "ryggstrengdyr", "fugler", "spurvefugler", "trostefamilien", "Turdus pilaris"], ["laks", "ryggstrengdyr", "strålefinnefisker", "laksefisker", "laksefamilien", "Salmo salar"], ["ørret", "ryggstrengdyr", "strålefinnefisker", "laksefisker", "laksefamilien", "Salmo trutta"], ["røye", "ryggstrengdyr", "strålefinnefisker", "laksefisker", "laksefamilien", "Salvelinus alpinus"], ["honningbie", "leddyr", "insekter", "vepser", "langtungebier", "Apis mellifera"], ["åkerhumle", "leddyr", "insekter", "vepser", "langtungebier", "Bombus pascuorum"], ["steinhumle", "leddyr", "insekter", "vepser", "langtungebier", "Bombus lapidarius"]], NIVAAER = ["rekke", "klasse", "orden", "familie", "slekt"], slekt = x => x[5].split(" ")[0], nivaaFelles = (a, b) => slekt(a) === slekt(b) ? 4 : [4, 3, 2, 1].find(i => a[i] === b[i]) - 1;
// Bestemmelsesnøkkel for trær: navnet og veien gjennom nøkkelen
const TRAER = [["furu", "Bladene er nåler. De sitter to og to sammen.", "1a, 2a"], ["einer", "Bladene er nåler. De sitter i kranser med tre i hver.", "1a, 2b, 3a"], ["gran", "Bladene er nåler. De sitter enkeltvis rundt hele skuddet.", "1a, 2b, 3b"], ["rogn", "Bladene er flate. Hvert blad er delt i mange småblad.", "1b, 4a"], ["eik", "Bladene er flate og hele. Kanten har store, avrundede lapper.", "1b, 4b, 5a"], ["osp", "Bladene er flate, hele og uten store lapper. Stilken er flattrykt, så bladet skjelver i vinden.", "1b, 4b, 5b, 6a"], ["svartor", "Bladene er flate, hele og uten store lapper. Stilken er rund, og bladet er butt eller har et hakk i tuppen.", "1b, 4b, 5b, 6b, 7a"], ["hengebjørk", "Bladene er flate, hele og uten store lapper. Stilken er rund, og bladet er trekantet med lang spiss.", "1b, 4b, 5b, 6b, 7b"]];
FIG.nokkel = () => F.tabell([["", "Kjennetegn", "Gå til"], ["1a", "nåler", "2"], ["1b", "flate blader", "4"], ["2a", "nålene to og to", "furu"], ["2b", "ikke to og to", "3"], ["3a", "nålene i krans, tre og tre", "einer"], ["3b", "nålene enkeltvis", "gran"], ["4a", "bladet delt i småblad", "rogn"], ["4b", "bladet er helt", "5"], ["5a", "store, runde lapper", "eik"], ["5b", "uten store lapper", "6"], ["6a", "flattrykt stilk", "osp"], ["6b", "rund stilk", "7"], ["7a", "butt tupp eller hakk", "svartor"], ["7b", "trekantet, lang spiss", "hengebjørk"]]);
bio({
  id: "bi1-taksonomi", navn: "Å ordne livet", ikon: "🗂️", om: "Vitenskapelige navn, domener og riker, bestemmelsesnøkler og DNA.", tips: "Hvilket kjennetegn eller nivå er det snakk om?",
  forklar: () => [
    { t: "Rev, rødrev, mikkel og «red fox» er det samme dyret. Derfor har hver art ett **vitenskapelig navn** som er likt over hele verden: *Vulpes vulpes*. **Taksonomi** er læren om å navngi og ordne artene.", f: F.dyr("rev", { b: 190 }) + F.tabell([["Språk", "Navn"], ["norsk", "rødrev, rev, mikkel"], ["engelsk", "red fox"], ["tysk", "Rotfuchs"], ["vitenskapelig", "*Vulpes vulpes*"]]) },
    { t: "Navnet har **to ord**. Det første er **slekten**, med stor forbokstav. Det andre er **artsnavnet**, med liten. Begge skrives i kursiv. Når to arter har samme første ord, er de i samme slekt og nær i slekt: rødrev er *Vulpes vulpes*, fjellrev er *Vulpes lagopus*.", f: F.tabell([["Art", "Slekt", "Artsnavn"], ["rødrev", "*Vulpes*", "*vulpes*"], ["fjellrev", "*Vulpes*", "*lagopus*"], ["ulv", "*Canis*", "*lupus*"]]) },
    { t: "Slekter samles i familier, familier i ordener, og slik videre oppover. Jo lenger ned to arter er sammen, jo nærmere er slektskapet. Rekkefølgen er **domene, rike, rekke, klasse, orden, familie, slekt, art**.", f: F.flyt(["Domene: eukaryoter", "Rike: dyr", "Rekke: ryggstrengdyr", "Klasse: pattedyr", "Orden: rovdyr", "Familie: hundefamilien", "Slekt: *Vulpes*", "Art: *Vulpes vulpes*"], { farger: ["graa", "turkis", "bla", "lilla", "rosa", "oransje", "gronn", "rod"] }) },
    { t: "Alt liv deles i **tre domener**: bakterier, arkeer og eukaryoter. Bare eukaryotene har cellekjerne. Trykk på greinene og les hva som kjennetegner planter, sopp, dyr og protister. Legg merke til hvem soppene er nærmest i slekt med.", f: F.bilde("systematikk", { utforsk: true }) },
    { t: "Hva er en **art**? Et mye brukt svar er grupper der individene kan få **fruktbart avkom** med hverandre i naturen. Hest og esel kan få muldyr, men muldyret er nesten alltid sterilt, så de er to arter. Definisjonen passer dårlig for bakterier, som ikke parer seg, og for fossiler. Derfor brukes også utseende og DNA.", f: spalter([["Bygning", "bla", ["ytre og indre kjennetegn", "virker også på fossiler"]], ["Formering", "gronn", ["fruktbart avkom i naturen", "ikke for arter uten kjønn"]], ["DNA", "lilla", ["likheter i arvestoffet", "skiller arter som ser like ut"]]]) },
    { t: "En **bestemmelsesnøkkel** har to valg på hvert trinn. Du velger det som passer, og går til neste nummer. Ta et blad som er flatt, helt, uten lapper og med flattrykt stilk: 1b, 4b, 5b, 6a. Det er osp.", f: FIG.nokkel() },
    { t: "Ny teknologi endrer systematikken. Med **DNA-strekkoding** leses et kort stykke DNA og sammenlignes med en database. En larve, en fjær eller en fiskefilet kan få navn. **Miljø-DNA** er spor av DNA i vann eller jord. En vannprøve kan vise at det finnes stor salamander i dammen uten at noen har sett den.", f: F.flyt(["Prøve: vann, jord, fjær eller skjell", "DNA tas ut og kopieres", "Rekkefølgen av basene leses", "Sammenlignes med en database", "Navnet på arten, eller en ukjent art"], { farger: ["bla", "turkis", "lilla", "oransje", "gronn"] }) },
    { t: "**Vanlig feil:** å ordne etter hvor dyrene lever eller hva de gjør. Hval og torsk svømmer begge, men hvalen puster med lunger, dier ungene og er et pattedyr. **Husk:** Artene ordnes etter slektskap. Slekt først, art etterpå, og navnet i kursiv.", f: `<div style="display:flex;justify-content:center;align-items:center;gap:14px;flex-wrap:wrap">${F.dyr("nise", { b: 170 })}${F.dyr("torsk", { b: 150 })}</div>` }
  ],
  Q: `1 # Hvilket ord i *Betula pubescens* er slekten til bjørka? # *Betula* # *pubescens* ~ Det er artsnavnet, som skrives med liten forbokstav.|Begge ordene|Ingen av ordene # Slekten står først og har stor forbokstav.
1 # Hvorfor har artene vitenskapelige navn? # Så alle vet hvilken art det gjelder # Så navnene forteller hvor arten lever|Fordi mange arter mangler norske navn|Så bare forskere kan bruke dem # Lokale navn varierer. Det vitenskapelige navnet er likt i alle land.
1 # Hva kjennetegner cellene til alle eukaryoter? # De har cellekjerne # De har cellevegg|De driver fotosyntese|De er alltid encellede # Dyr, planter, sopp og protister er eukaryoter. Bakterier og arkeer mangler kjerne.
1 # Hvilket domene hører menneskene til? # Eukaryoter # Arkeer|Bakterier|Pattedyr ~ Pattedyr er en klasse, ikke et domene. # Cellene våre har kjerne. Pattedyr er en gruppe langt inne i dette domenet.
1 # Hvilket nivå er nærmest art? # Slekt # Familie|Orden|Rike # Oppover går det art, slekt, familie, orden, klasse, rekke, rike, domene.
2 # Hvordan skrives det vitenskapelige navnet på gaupa riktig? # *Lynx lynx* # *lynx Lynx*|*LYNX LYNX*|*Lynx Lynx* # Slekten med stor forbokstav, artsnavnet med liten, og begge i kursiv.
2 # Hvorfor regnes hest og esel som to arter? # Avkommet deres er nesten alltid sterilt # De kan aldri få avkom|De lever aldri i samme land|De har ulik farge # Hest og esel kan få muldyr. Siden muldyret nesten aldri kan få egne unger, blandes ikke artene.
2 # Hva kjennetegner sopp? # Cellevegg av kitin og næring tatt opp utenfra # Cellevegg av cellulose og fotosyntese|Ingen cellevegg og indre fordøyelse|Ingen cellekjerne # Soppene skiller ut enzymer og suger opp næringen. De har verken klorofyll eller cellulosevegg.
2 # En nise lever i havet. Hvorfor er den ikke en fisk? # Den puster med lunger og dier ungene # Den er for stor til å være en fisk|Den svømmer på en annen måte|Den lever også på land # Nisa har kjennetegnene til pattedyrene. Formen ligner fordi livet i vann har formet begge gruppene likt.
2 # Hva er en bestemmelsesnøkkel? # En rekke valg som leder fram til arten # Et mikroskop for små dyr|En liste over truede arter|Koden i DNA-et til en art # Hvert trinn har vanligvis to alternativer. Du velger det som passer, til bare én art er igjen.
2 # Hvilken gruppe er bare en samling av eukaryoter som ikke er planter, sopp eller dyr? # Protister # Arkeer|Bakterier|Leddyr # Protistene er ikke én naturlig gruppe. Amøber og tare er langt fra hverandre i slektstreet.
3 # Hvorfor er arkeer skilt ut som et eget domene, når de ligner bakterier i mikroskopet? # DNA og cellemembran er svært forskjellig # De er mye større enn bakterier|De har cellekjerne|De lever bare i varme kilder # Slektskapet kom fram da forskere sammenlignet arvestoffet. Mange arkeer lever på helt vanlige steder også.
3 # Hvorfor er kitin i celleveggen et tegn på at to organismer kan være i slekt, mens «lever i skogen» ikke er det? # Kitin er en arvet egenskap # Kitin er lettere å se|Skogen finnes ikke overalt|Alle organismer har kitin # Systematikken bygger på egenskaper som er arvet fra felles stamfar. Mange svært ulike arter kan leve på samme sted.
3 # To fluer ser helt like ut, men DNA-et er svært forskjellig, og de parer seg aldri. Hva er den beste tolkningen? # De er trolig to arter # De er samme art, for de ser like ut|DNA-prøven må være feil|Den ene er en unge av den andre # Slike arter kalles kryptiske. De skilles med DNA, sang eller atferd, ikke med utseende.
3 # Hvorfor passer artsdefinisjonen med fruktbart avkom dårlig på bakterier? # De formerer seg uten å pare seg # De er for små til å ha DNA|De får for mange unger|De er alle samme art # Bakterier deler seg i to og kan også utveksle gener på tvers. Derfor brukes likhet i DNA og egenskaper.
3 # Hva er fordelen med miljø-DNA når en sjelden salamander skal kartlegges? # Arten kan påvises uten å fanges # Prøven viser nøyaktig hvor mange det er|Dyrene blir lettere å se|Prøven kan bare brukes på salamandere # Dyr etterlater hudceller, slim og avføring i vannet. DNA-et sier at arten er eller nylig har vært der, men ikke sikkert hvor mange.
4 # Mus og spissmus ligner, men hører til ulike ordener. Hva kan best forklare likheten? # De har tilpasset seg et lignende levesett # De er samme art i ulik alder|De har byttet gener|Alle små dyr er i slekt # Lik levemåte kan gi lik form uten nært slektskap. Tennene og DNA-et viser forskjellen.
4 # En miljø-DNA-prøve gir treff på gjedde i en elv der gjedda aldri er sett. Hva bør forskerne gjøre først? # Ta nye prøver og lete etter fisken # Melde at elva er full av gjedde|Forkaste hele metoden|Starte fiske etter gjedde med en gang # DNA kan ha fulgt vannet fra en innsjø, eller prøven kan være forurenset. Funnet må bekreftes.
4 # Hvorfor endrer noen arter vitenskapelig navn? # Ny kunnskap viser et annet slektskap # Navnene går ut på dato|Artene har forandret seg de siste årene|Forskerne liker nye navn bedre # Blåmeis het før *Parus caeruleus*. DNA viste at den burde flyttes til en egen slekt, *Cyanistes*.
4 # Hvilket kjennetegn er dårligst egnet i en bestemmelsesnøkkel for ville planter? # Høyden på planten # Antall kronblader|Om bladene sitter motsatt|Formen på frukten # Høyden varierer med lys, næring og alder. Antall kronblader og bladstilling er mye mer stabile.
5 # I en fiskedisk selges «torskefilet». DNA-strekkoden er 99,8 % lik *Gadus morhua* og 93 % lik *Pollachius virens* (sei). Hva slutter du? # Fileten er torsk # Fileten er sei|Fileten er en blanding av begge|Strekkoden kan ikke brukes på døde dyr # Variasjonen innenfor en art er vanligvis under et par prosent. 99,8 % er innenfor arten, 93 % er tydelig utenfor.
5 # Du skal lage en nøkkel for fire planter. Hvilket første spørsmål er best? # Er kronbladene hvite eller gule? # Er planten ganske stor?|Vokser planten på et fint sted?|Er planten vanlig i Norge? # Spørsmålet må ha tydelige svar som to personer vil være enige om, og dele gruppen i to.
5 # Forskere finner en encellet organisme uten kjerne i en varm kilde. Hva må de undersøke for å avgjøre om det er en arké eller en bakterie? # Arvestoffet og stoffene i membranen # Temperaturen i kilden|Fargen på vannet|Hvor stor cellen er # Begge gruppene mangler kjerne og kan leve varmt. Oppbygningen av DNA, ribosomer og membran skiller dem.
34 # Hva kan brukes som taksonomiske kriterier? # Oppbygningen av kroppen|Rekkefølgen av baser i DNA|Hvordan artene formerer seg # Hvor nyttig arten er for oss|Hvor vakker arten er # Kriteriene må si noe om slektskap. Nytte og skjønnhet er våre egne vurderinger.`,
  P: `1 # Bakterier er prokaryoter og har ikke cellekjerne. # Bakterier har cellekjerne, men den er for liten til å ses.
1 # To arter i samme slekt har samme første ord i navnet. # To arter i samme slekt har samme siste ord i navnet.
2 # Sopp er nærmere i slekt med dyr enn med planter. # Sopp er planter som mangler klorofyll.
2 # Hvaler er pattedyr. # Hvaler er fisker fordi de lever i havet.
23 # Arter i samme familie hører også til samme orden. # Arter i samme orden hører alltid til samme familie.
3 # Et menneske er en eukaryot, et dyr og et pattedyr på samme tid. # En art kan bare høre til én gruppe, enten eukaryoter, dyr eller pattedyr.
4 # Systematikken endres når ny kunnskap kommer til. # Systematikken ble avsluttet da Linné ga artene navn.
4 # Miljø-DNA kan vise at en art er til stede uten at noen har sett den. # Miljø-DNA viser nøyaktig hvor mange individer som finnes.`,
  B: `1 # art # den minste gruppen, der individene kan få fruktbart avkom med hverandre # =
1 # slekt # en gruppe nært beslektede arter, det første ordet i det vitenskapelige navnet # =
1 # domene # det øverste nivået: bakterier, arkeer og eukaryoter # =
2 # taksonomi # læren om å navngi og ordne artene # =
2 # prokaryot # organisme der cellen mangler cellekjerne # prokaryoter|prokaryote
2 # eukaryot # organisme der cellene har cellekjerne # eukaryoter|eukaryote
3 # arkeer # encellede uten kjerne som er et eget domene, og som ligner bakterier i mikroskopet # arkéer|arke
3 # bestemmelsesnøkkel # valg som tas ett for ett til arten er funnet # =
3 # miljø-DNA # spor av arvestoff som arter har etterlatt i vann eller jord # eDNA
4 # DNA-strekkoding # et kort stykke arvestoff sammenlignes med en database for å finne arten # strekkoding
4 # hybrid # avkom av to ulike arter, som muldyret # =`,
  D: `12 # systematikk # bakterier # gruppen av encellede uten kjerne som finnes nesten overalt, også i tarmen din
12 # systematikk # arkeer # domenet uten cellekjerne der mange arter lever svært varmt eller salt
12 # systematikk # planter # riket der cellene har vegg av cellulose og driver fotosyntese
12 # systematikk # sopp # riket der cellene har vegg av kitin
123 # systematikk # protister # den blandede gruppen med blant annet amøber og mange alger
12 # systematikk # dyr # riket uten cellevegg, der alle må få næring fra andre organismer
23 # systematikk # stamfar # det punktet i treet der alt liv møtes
23 # systematikk # euk # greina der alle har celler med kjerne`,
  R: `12 # Sett nivåene i rekkefølge, fra det største til det minste. # Domene|Rike|Rekke|Klasse|Orden|Familie|Slekt|Art # For hvert steg nedover blir gruppen mindre og slektskapet nærmere.
23 # Sett gruppene som rødreven hører til, i rekkefølge fra størst til minst. # eukaryoter|dyr|ryggstrengdyr|pattedyr|rovdyr|hundefamilien|*Vulpes* # Reven er alt dette på en gang. Hver gruppe ligger inni den forrige.
45 # Sett arbeidet med DNA-strekkoding i rekkefølge. # Ta en liten vevsprøve|Hente DNA ut av cellene|Kopiere det valgte stykket|Lese rekkefølgen av basene|Søke i databasen # Det må lages mange kopier før basene kan leses, og først da kan rekken sammenlignes med kjente arter.`,
  A: `12 # Koble gruppen til kjennetegnet. # planter = cellevegg av cellulose og fotosyntese|sopp = cellevegg av kitin|dyr = ingen cellevegg, spiser andre|bakterier = ingen cellekjerne|protister = blandet gruppe med kjerne
23 # Koble rekken til et dyr som hører til den. # leddyr = maur|bløtdyr = blåskjell|pigghuder = sjøstjerne|nesledyr = brennmanet|leddormer = meitemark|ryggstrengdyr = frosk`,
  Y: `23 # Rødrev og fjellrev har samme [slekt|art|navn], men er to ulike [arter|slekter|riker]. Ulven er i samme [familie|slekt|art] som revene, for alle hører til hundefamilien. # *Vulpes vulpes* og *Vulpes lagopus* deler slekt. *Canis lupus* deler bare familien.
34 # Arkeer og bakterier mangler begge [cellekjerne|DNA|cellemembran]. Likevel er arkeene et eget [domene|rike under dyrene|navn på bakterier], fordi [arvestoffet|størrelsen|fargen] er svært forskjellig. # Alle celler har DNA og membran. Det var sammenligning av arvestoff som viste de tre domenene.`,
  S: [{ g: "123", sp: "Sorter artene etter rike.", sp1: "Hvilket rike hører arten til?", k: ["Dyr", "Planter", "Sopp"], t: `0 # blåskjell # et bløtdyr
0 # korall # et nesledyr som sitter fast
0 # meitemark # en leddorm
0 # sjøanemone # et nesledyr, ikke en blomst
1 # bregne # en sporeplante
1 # torvmose # en mose
1 # furu # et bartre
1 # løvetann # en blomsterplante
2 # gjær # en encellet sopp
2 # kantarell # en sopp med fruktlegeme
2 # muggen på brødet # sopp med hyfer og sporer
2 # rustsopp på et blad # en sopp som lever av planten`, hint: "Hvordan får arten maten sin, og har cellene vegg?" }, { g: "2345", sp: "Sorter: er kjennetegnet nyttig når slektskap skal avgjøres?", k: ["Nyttig", "Lite nyttig"], t: `0 # rekkefølgen av baser i et gen # arves fra felles stamfar
0 # oppbygningen av skjelettet # arvet byggeplan
0 # celleveggen er av kitin # grunnleggende arvet trekk
0 # antall bein og kroppsdeler # skiller for eksempel insekter fra edderkoppdyr
1 # dyret lever i vann # mange ulike grupper lever i vann
1 # planten er høy # varierer med lys og næring
1 # arten er nyttig for mennesker # vår egen vurdering
1 # dyret er aktivt om natta # finnes i mange ulike grupper` }],
  K: [[FIG.nokkel, "Bruk bestemmelsesnøkkelen.", `23 # Hvilket kjennetegn skiller furu fra gran og einer? # Nålene sitter to og to # Nålene er grønne|Bladene er flate|Stilken er rund # Furu går ut i trinn 2a. Gran og einer går videre til trinn 3.
34 # Du har funnet et tre med blader som er delt i småblad. Hvor mange trinn trenger du? # To # Ett|Tre|Fire # Du går 1b (flate blader) og så 4a (delt i småblad). Svaret er rogn.
4 # Ask har også blader som er delt i småblad. Hva må du gjøre med nøkkelen for å få den med? # Legge til et nytt valg etter 4a # Bytte ut hengebjørk med ask|Fjerne trinn 1|Ingenting, nøkkelen viser alt ask # Nøkkelen kan bare gi svar som står i den. Nå ville en ask feilaktig blitt til rogn. Et nytt trinn kunne spørre om knoppene er svarte.
5 # Du finner et tre med runde blader uten hakk og med rund stilk. Nøkkelen passer ikke. Hva er det beste å slutte? # Treet kan være en art som mangler i nøkkelen # Treet må være svartor uansett|Du har funnet en ny art for vitenskapen|Nøkkelen er ubrukelig # Nøkler dekker et utvalg arter. Da trengs en større nøkkel eller en DNA-prøve.`]],
  X: [["123", 3, r => { const x = r.av(TRAER), f = r.trekk(TRAER.filter(y => y !== x), 3); return { type: "valg", sp: `Bruk nøkkelen. Hvilket tre er dette?\n\n«${x[1]}»`, fig: FIG.nokkel(), svar: x[0], feil: f.map(y => y[0]), hint: "Begynn på 1 hver gang, og følg tallene.", losning: `Veien gjennom nøkkelen er ${x[2]}. Det gir **${x[0]}**.` }; }],
    ["234", 3, r => { const a = r.av(KLASS), b = r.av(KLASS.filter(y => y !== a)), i = nivaaFelles(a, b) || 0, felles = a[i + 1] === b[i + 1] || i === 4; if (!felles) { const c = KLASS.find(y => y !== a && y[1] === a[1]); return { type: "valg", sp: `Hvem av disse er nærmest i slekt med ${a[0]}?`, svar: c[0], feil: KLASS.filter(y => y[1] !== a[1]).slice(0, 3).map(y => y[0]), losning: `${stor(a[0])} og ${c[0]} er begge ${a[1]}.` }; } const rad = NIVAAER.map((n, j) => [n, j === 4 ? `*${slekt(a)}*` : a[j + 1], j === 4 ? `*${slekt(b)}*` : b[j + 1]]); return { type: "valg", sp: `Hva er det laveste nivået ${a[0]} og ${b[0]} har felles?`, fig: F.tabell([["", a[0], b[0]], ...rad]), valg: NIVAAER.map(stor), svar: stor(NIVAAER[i]), hint: "Les nedover i tabellen til gruppene ikke lenger er like.", losning: `De er like ned til ${NIVAAER[i]}${i === 4 ? ", men er to ulike arter" : `. Etter det skiller de lag`}.` }; }],
    ["345", 3, r => { const a = r.av(KLASS.filter(x => KLASS.some(y => y !== x && y[4] === x[4]))), nær = KLASS.filter(y => y !== a && y[4] === a[4]).sort((x, y) => nivaaFelles(a, y) - nivaaFelles(a, x)), c = nær[0], f = r.trekk(KLASS.filter(y => y !== a && y[4] !== a[4]), 3); return { type: "valg", sp: `Hvilken art er nærmest i slekt med *${a[5]}*?`, fig: F.tabell([["Art", "Familie"], ...r.bland([a, c, ...f]).map(y => [`*${y[5]}*`, y[4]])]), svar: `*${c[5]}*`, feil: f.map(y => `*${y[5]}*`), hint: "Se først etter samme slekt, så etter samme familie.", losning: slekt(a) === slekt(c) ? `*${a[5]}* (${a[0]}) og *${c[5]}* (${c[0]}) har samme slekt, *${slekt(a)}*.` : `*${a[5]}* (${a[0]}) og *${c[5]}* (${c[0]}) er i samme familie: ${a[4]}. De andre er i andre familier.` }; }]],
  rask: `Første ord i navnet # slekt # art|familie|orden
Domene uten kjerne # arkeer # planter|sopp|dyr
Cellevegg av kitin # sopp # dyr|planter|bakterier
Cellevegg av cellulose # planter # dyr|sopp|arkeer
Uten cellevegg # dyr # planter|sopp|bakterier
Nivået over slekt # familie # orden|klasse|art
Nivået over orden # klasse # familie|slekt|art
Har cellekjerne # eukaryot # prokaryot|bakterie|arké
Reker og maur # leddyr # bløtdyr|pigghuder|leddormer
Sjøstjerne # pigghuder # leddyr|bløtdyr|nesledyr
Blekksprut # bløtdyr # leddyr|pigghuder|nesledyr
Hest + esel # muldyr # hybridhest|føll|sebra`
});

/* ============================== SLEKTSKAP ============================== */
const TRE = { virvel: ["torsk", { e: "fire bein", g: ["frosk", [{ e: "pels", g: ["hare", "menneske"] }, ["firfisle", { e: "fjær", g: "maake" }]]] }], planter: ["bjornemose", { e: "ledningsvev", g: ["bregne", { e: "frø", g: ["gran", { e: "blomster", g: "bjork" }] }] }] };
FIG.virveltre = () => F.artstre(TRE.virvel, { alt: "Slektstre med torsk, frosk, hare, menneske, firfisle og måke" }); FIG.plantetre = () => F.artstre(TRE.planter, { alt: "Slektstre med mose, bregne, gran og bjørk" });
FIG.forskjeller = () => F.tabell([["", "Art A", "Art B", "Art C", "Art D"], ["Art A", "0", "2", "9", "15"], ["Art B", "2", "0", "8", "16"], ["Art C", "9", "8", "0", "14"], ["Art D", "15", "16", "14", "0"]]);
bio({
  id: "bi1-slektskap", navn: "Slektstrær og fellestrekk", ikon: "🌳", om: "Les slektstrær, og finn ut hvilke likheter som betyr slektskap.", tips: "Finn stedet der greinene møtes. Det er den siste felles stamfaren.",
  forklar: () => [
    { t: "Du ligner mer på søsknene dine enn på en fetter, fordi dere har en nærmere felles stamfar. Slik er det med arter også. Et **slektstre** (fylogenetisk tre) viser hvem som deler felles stamfar, og hvem som skilte lag først.", f: F.artstre([["hare", "menneske"], "maake"]) },
    { t: "Trykk på delene av treet. Der to greiner møtes, levde den **siste felles stamfaren**. Slektskap leses av hvor lenge siden greinene møttes, ikke av hvem som står ved siden av hverandre på tegningen. Greinene kan snus om hverandre uten at slektskapet endres.", f: F.bilde("artstre", { utforsk: true }) },
    { t: "Strekene på greinene er nye egenskaper. En egenskap som oppsto hos en stamfar og deles av etterkommerne, forteller om slektskap. **Fire bein** deles av frosk, hare, menneske, firfisle og måke. **Pels** deles bare av hare og menneske.", f: FIG.virveltre() },
    { t: "Likhet kan ha to årsaker. **Homologe** strukturer er arvet fra en felles stamfar: armen din, hvalluffen og flaggermusvingen har de samme knoklene. **Analoge** strukturer har samme oppgave, men ulikt opphav: vingen til en flue og vingen til en måke. Det siste skyldes at like miljøer kan gi like løsninger, kalt **konvergent evolusjon**.", f: F.bilde("forbein", { alt: "Forbeina til fire virveldyr med de samme knoklene i like farger" }) },
    { t: "DNA er det sterkeste beviset. Mutasjoner samler seg opp over tid. Jo **færre forskjeller** det er i det samme genet hos to arter, jo kortere tid er det vanligvis siden de skilte lag. I tabellen er A og B nærmest, og D skilte lag først.", f: FIG.forskjeller() },
    { t: "En naturlig gruppe er **monofyletisk**: Den har med en stamfar og **alle** etterkommerne. «Krypdyr» uten fugler er ikke det, for krokodiller er nærmere i slekt med fugler enn med firfisler. Derfor sier mange biologer at fuglene er en grein av krypdyrene.", f: F.artstre(["firfisle", ["krokodille", "maake"]]) },
    { t: "Plantene har også et tre. Moser mangler **ledningsvev** og blir små. Bregner fikk rør som frakter vann. Bartrær fikk **frø** og pollen, så de ikke trenger vann for å formere seg. Blomsterplantene fikk **blomster og frukt**.", f: FIG.plantetre() },
    { t: "**Vanlig feil:** å tro at noen arter er «høyere» eller «mer utviklet» enn andre. Bakterier, mose og menneske har hatt nøyaktig like lang tid på seg siden den første felles stamfaren. Vi stammer heller ikke fra sjimpansen. Vi har en **felles stamfar** som levde for omtrent 6–7 millioner år siden. **Husk:** Slektskap er hvor nylig greinene møttes.", f: F.artstre([["menneske", "ape"], "mus"]) }
  ],
  Q: `1 # Hva viser stedet der to greiner møtes i et slektstre? # Den siste felles stamfaren # Stedet der artene lever|En art som lever i dag|At artene parer seg med hverandre # Derfra gikk utviklingen i to retninger.
1 # Hvem er nærmest i slekt med måka? # Firfisla # Haren|Mennesket|Frosken # Greina til måka møter greina til firfisla før den møter de andre. #  # virveltre
1 # Hvilken egenskap har både hare og menneske, men ikke firfisle? # Pels # Fire bein|Ryggrad|Lunger # Streken for pels ligger på greina rett før hare og menneske skilles. #  # virveltre
1 # Hva er homologe strukturer? # Strukturer arvet fra en felles stamfar # Strukturer som alltid har samme oppgave|Strukturer med ulikt opphav|Strukturer som bare finnes hos planter # Armen vår og luffen til hvalen har de samme knoklene, men ulik oppgave.
1 # Hvilken plantegruppe mangler ledningsvev? # Moser # Bregner|Bartrær|Blomsterplanter # Mosen tar opp vann rett gjennom bladene. Derfor blir den aldri høy. #  # plantetre
2 # Hvilket par er analoge strukturer? # Vingen til en flue og vingen til en måke # Armen til et menneske og luffen til en hval|Vingen til en flaggermus og hånda di|Forbeinet til en hest og foten til en katt # Fluevingen er en utvekst av hudskjelettet, måkevingen er et forbein med knokler. Oppgaven er lik, opphavet ulikt.
2 # Hva kan oppstå når ulike arter lever på samme måte i like miljøer? # Konvergent evolusjon # Kloning|Felles arvestoff|Nytt domene # Hai og nise har samme strømlinjeform uten å være nært i slekt.
2 # Hvilket utsagn stemmer med treet? # Bregne og bjørk har begge ledningsvev # Mose og gran har begge frø|Bregne har blomster|Gran stammer fra bjørk # Ledningsvevet oppsto på greina før bregne, gran og bjørk skilte lag. #  # plantetre
2 # Hvilke to av artene i tabellen er nærmest i slekt? # A og B # A og D|B og C|C og D # Tallene viser forskjeller i et gen. A og B har bare to forskjeller. # Finn det minste tallet som ikke er null. # forskjeller
2 # Hva var viktig for at plantene kunne vokse høyt på land? # Ledningsvev som frakter vann # Blomster med sterke farger|Røtter uten overflate|Mange sporer # Uten rør kan vannet bare flyttes korte avstander. Derfor er moser lave.
3 # Hvorfor er fjær en god egenskap for å samle fuglene i én gruppe? # Fjær oppsto én gang og ble arvet videre # Fjær er lette å se på avstand|Alle dyr som flyr, har fjær|Fjær gjør at fugler lever overalt # I dag har bare fuglene fjær. Fossiler viser at også mange av dinosaurene de er i slekt med, hadde det.
3 # I et tre kan to greiner snus om på samme punkt. Hva skjer med slektskapet? # Det er uendret # Artene blir nærmere i slekt|Rekkefølgen i tid snus|Stamfaren forsvinner # Bare forgreningene betyr noe. Rekkefølgen på tuppene kan tegnes på flere måter.
3 # Hvorfor er «krypdyr» uten fugler ikke en monofyletisk gruppe? # Noen av etterkommerne til stamfaren mangler # Krypdyrene har ingen stamfar|Fugler har flere arter enn krypdyr|Fugler er varmblodige # Krokodiller er nærmere i slekt med fugler enn med firfisler. En gruppe med alle etterkommerne må ha med fuglene.
3 # Hvorfor kan DNA brukes til å anslå hvor lenge siden to arter skilte lag? # Mutasjoner samler seg opp med tiden # DNA blir kortere for hvert år|Alle arter får like mange nye gener hvert år|DNA slutter å endre seg når arten er ferdig # Er farten på mutasjonene noenlunde kjent, kan antall forskjeller brukes som en omtrentlig klokke. Farten varierer mellom gener og grupper.
3 # Hvorfor kan bartrær formere seg på tørre steder, mens bregner trenger fuktighet? # Pollen frakter sædcellene uten vann # Bartrær har dypere røtter|Bregner har ingen blader|Bartrær har ikke kjønn # Hos bregner må sædcellen svømme til eggcellen. Hos frøplantene kommer den fram med pollen.
4 # Hai og nise har begge ryggfinne. Hva sier det om slektskapet? # Lite, for finnene oppsto hver for seg # At de har en nær felles stamfar|At nisa er en fisk|At haien er et pattedyr # Ryggfinnen til haien har brusk, mens den til nisa er bindevev uten skjelett. Det er en analog struktur.
4 # En forsker får ulike slektstrær av samme gruppe når hun bruker utseende og DNA. Hva er mest fornuftig? # Bruke flere gener og vurdere likhetene på nytt # Alltid stole mest på utseendet|Velge det treet som er lettest å tegne|Slutte at artene ikke er i slekt # Konvergent evolusjon kan lure oss når vi bare ser på formen. Mange gener gir et sikrere bilde.
4 # Hva menes med at et tre er en hypotese? # Nye data kan endre det # Det er bare gjetning|Det kan ikke prøves|Det er like sannsynlig som alle andre trær # Treet bygger på data, men nye fossiler eller mer DNA kan flytte en grein. Slik ble hvalene plassert nær flodhesten.
5 # Et nytt fossil har fjær, tenner og lang hale med knokler. Hva passer best? # Det ligger nær overgangen mellom dinosaurer og fugler # Det er en vanlig fugl med skadet nebb|Det er et pattedyr med fjær|Det er en firfisle fra vår tid # Fjær er et fugletrekk, tenner og lang benhale er trekk fra dinosaurer. *Archaeopteryx* har nettopp denne blandingen.
5 # To øgler på hver sin øy har korte bein og smal kropp. DNA viser at hver av dem er nærmest i slekt med de langbeinte øglene på sin egen øy. Hva har trolig skjedd? # Korte bein har oppstått to ganger # Øglene har svømt mellom øyene hvert år|DNA-prøvene er forbyttet|Alle øgler blir kortbeinte med alderen # Når nærmeste slektning er på samme øy, må trekket ha utviklet seg hver for seg, fordi miljøet er likt.
5 # Du har DNA fra fem arter og vil lage et tre. Hvorfor bør du ta med en art som du vet er fjernt i slekt med alle? # Den viser hvor treet har rota # Den gjør at tabellen får flere tall|Den fjerner mutasjoner som er feil|Den gjør artene nærmere i slekt # En utgruppe viser hvilke trekk som er gamle, og hvilke som er nye. Da kan retningen i treet bestemmes.`,
  P: `1 # Alle levende arter er i slekt med hverandre. # Planter og dyr har ingen felles stamfar.
1 # Sjimpanse og menneske har en felles stamfar. # Mennesket stammer fra sjimpansen.
2 # Bakterier har hatt like lang tid på å utvikle seg som mennesker. # Mennesker er mer utviklet fordi vi har eksistert lenger enn bakterier.
23 # Færre DNA-forskjeller tyder på nærmere slektskap. # Flere DNA-forskjeller tyder på nærmere slektskap.
3 # Like egenskaper kan oppstå hver for seg i ulike grupper. # Like egenskaper betyr alltid nært slektskap.
3 # Moser formerer seg med sporer og trenger vann når de formerer seg. # Moser har frø som sprer seg med vinden.
4 # Slektstrær kan endres når nye data kommer til. # Slektstrær er tegnet én gang for alle.`,
  B: `1 # stamfar # en art i fortiden som flere arter i dag nedstammer fra # felles stamfar
1 # fylogenetisk tre # figur som viser slektskapet mellom arter # slektstre
2 # homologe strukturer # deler med samme opphav, men ofte ulik oppgave # homologe
2 # analoge strukturer # deler med samme oppgave, men ulikt opphav # analoge
2 # ledningsvev # rør som frakter vann og sukker i planter # =
3 # konvergent evolusjon # ulike grupper utvikler like løsninger hver for seg # konvergent
3 # monofyletisk gruppe # en stamfar sammen med alle etterkommerne # monofyletisk
4 # utgruppe # en fjernere slektning som brukes til å finne rota i treet # =`,
  D: `12 # artstre # stamfar # punktet der to utviklingslinjer møtes
12 # artstre # naalevende # tuppene, der artene som finnes nå, står
23 # artstre # fjaer # streken for egenskapen som bare fuglene har
23 # artstre # pels # streken for egenskapene som pattedyrene deler
23 # artstre # bein # streken for egenskapen som frosk, hare og måke har felles`,
  R: `23 # Sett egenskapene i rekkefølge etter når de oppsto i plantenes utvikling. # Ledningsvev|Frø|Blomster med frukt # Bregner har ledningsvev, men ikke frø. Bartrær har frø, men ikke blomster med frukt.
34 # Sett gruppene i rekkefølge etter hvor nær slekt de er med mennesket, nærmest først. # sjimpanse|mus|firfisle|frosk|torsk|flue # Vi deler pels med musa, egg eller foster med hinner som holder på vannet med firfisla, fire bein med frosken og ryggrad med torsken. Flua mangler ryggrad.`,
  A: `23 # Koble egenskapen til den største gruppen som deler den. # cellekjerne = alle eukaryoter|ryggrad = alle virveldyr|fjær = fugler|pels og melk = pattedyr|seks bein = insekter
34 # Koble paret til typen likhet. # flaggermusvinge og menneskearm = samme knokler, ulik oppgave|fluevinge og måkevinge = samme oppgave, ulikt opphav|hai og nise = lik form fordi begge lever i vann|to søsken = halvparten av arvestoffet felles i snitt`,
  Y: `23 # Hvalluffen og menneskearmen er [homologe|analoge|identiske], for de har de samme [knoklene|oppgavene|fargene]. Vingene til flue og måke er [analoge|homologe|arvet], for de har ulikt opphav. # Homolog betyr felles opphav, analog betyr felles oppgave.
45 # Art X har 4 forskjeller fra Y og 21 fra Z i det samme genet. X er derfor trolig nærmest i slekt med [Y|Z|begge like mye], og linjen til [Z|Y|X] skilte seg ut først. Flere gener ville gjort treet [sikrere|mindre|eldre]. # Få forskjeller tyder på kort tid siden siste felles stamfar.`,
  S: [{ g: "234", sp: "Sorter likhetene.", k: ["Homolog (felles opphav)", "Analog (ulikt opphav)"], t: `0 # vingen til flaggermusa og armen din # samme knokler
0 # luffen til hvalen og forbeinet til katten # samme knokler
0 # vingen til måka og forbeinet til firfisla # begge er forbein
0 # hendene til menneske og sjimpanse # arvet fra en nær felles stamfar
1 # vingen til øyenstikkeren og vingen til måka # hud mot forbein
1 # ryggfinnen til haien og ryggfinnen til nisa # oppstått hver for seg
1 # øyet til blekkspruten og øyet ditt # utviklet hver for seg fra enklere lysfølsomme celler
1 # torner på kaktus og pigger på pinnsvin # blad mot hår`, hint: "Hvor kommer delen fra? Hva den brukes til, avgjør ikke." }],
  K: [[FIG.forskjeller, "Tabellen viser antall forskjeller i et gen mellom fire arter.", `23 # Hvilken art skilte trolig lag med de andre først? # Art D # Art A|Art B|Art C # D har flest forskjeller fra alle de andre (14–16).
34 # Hvilket tre passer med tabellen? # A og B sammen, så C, så D # A og D sammen, så B, så C|C og D sammen, så A og B|B og C sammen, så A, så D # A og B har 2 forskjeller, C har 8–9 fra dem, og D har 14–16.
45 # A og D har 15 forskjeller, B og D har 16. Hvorfor er ikke tallene helt like? # Mutasjoner skjer tilfeldig i hver linje # B er nærmere i slekt med D|Tabellen må være feil|A har flere gener # A og B har like lang tid siden de skilte lag med D. Små forskjeller er helt ventet.`], [FIG.virveltre, "Se på slektstreet.", `12 # Hvilken art skilte lag med de andre først? # Torsk # Måke|Hare|Frosk # Greina til torsken går ut nærmest rota.
34 # Er frosken nærmere i slekt med torsken eller mennesket? # Mennesket # Torsken|Like nær begge|Det kan ikke leses av treet # Frosk og menneske møtes i en stamfar med fire bein. Den levde senere enn stamfaren de deler med torsken.
45 # Stamfaren til måke, firfisle, hare og menneske la egg med skall eller hinner på land. Hva forteller det om frosken? # Den skilte lag før denne egenskapen oppsto # Den har mistet eggene|Den er stamfar til firfisla|Den er et krypdyr # Frosken går ut på en tidligere grein og legger egg i vann.`], [FIG.plantetre, "Se på slektstreet for plantene.", `23 # Hvilke av plantene har frø? # Gran og bjørk # Bregne og bjørk|Mose og gran|Alle fire # Streken for frø ligger etter at bregnene skilte lag.
45 # En ukjent plante har ledningsvev, men sprer seg med sporer. Hvor passer den? # Mellom mosene og frøplantene # Sammen med bjørka|Sammen med mosene|Utenfor plantene # Den har den første nye egenskapen, men ikke den neste. Slik er bregner, sneller og kråkefot.`]],
  X: [["345", 3, r => {
    const [a, b, c, d] = r.bland(["P", "Q", "R", "S"]), n = r.hel(1, 4), m = n + r.hel(4, 8), k = m + r.hel(6, 11), v = { [a + b]: n, [a + c]: m, [b + c]: m + r.hel(-1, 1), [a + d]: k, [b + d]: k + r.hel(-1, 1), [c + d]: k + r.hel(-2, 1) }, V = (x, y) => x === y ? "0" : String(v[x + y] ?? v[y + x]), A4 = ["P", "Q", "R", "S"], fig = F.tabell([["", ...A4], ...A4.map(x => [x, ...A4.map(y => V(x, y))])]), q = r.hel(0, 2);
    if (q === 0) { const par = [[a, b], [a, c], [a, d], [c, d], [b, d]].map(p => p.sort().join(" og ")); return { type: "valg", sp: "Tabellen viser antall forskjeller i et gen. Hvilke to arter er nærmest i slekt?", fig, svar: par[0], feil: par.slice(1, 4), hint: "Finn det minste tallet som ikke er null.", losning: `${a} og ${b} har bare ${n} ${n === 1 ? "forskjell" : "forskjeller"}. Alle andre par har flere.` }; }
    if (q === 1) return { type: "valg", sp: "Tabellen viser antall forskjeller i et gen. Hvilken art skilte lag med de andre først?", fig, valg: A4, svar: d, hint: "Hvem har mange forskjeller fra alle de andre?", losning: `${d} har ${V(a, d)}, ${V(b, d)} og ${V(c, d)} forskjeller fra de andre. Det er flest.` };
    return { type: "rekke", sp: `Tabellen viser antall forskjeller i et gen. Sett artene i rekkefølge etter slektskap med ${a}, nærmest først.`, fig, svar: [b, c, d], losning: `Fra ${a} er det ${V(a, b)} forskjeller til ${b}, ${V(a, c)} til ${c} og ${V(a, d)} til ${d}.` };
  }]],
  rask: `Samme opphav # homolog # analog|identisk|tilfeldig
Samme oppgave, ulikt opphav # analog # homolog|arvet|naturlig
Der greiner møtes # stamfar # fossil|bestand|domene
Planter uten rør # moser # bregner|bartrær|gress
Frø, men ikke frukt # bartrær # moser|bregner|orkideer
Ledningsvev og sporer # bregner # moser|bartrær|roser
Få DNA-forskjeller # nær slekt # fjern slekt|ulikt rike|ingen slekt
Nærmest måka # krokodille # flaggermus|frosk|øyenstikker
Lik form, ulik slekt # konvergens # kloning|mutasjon|arv
Bare fugler har # fjær # egg|nebb|vinger`
});

/* ============================== CELLEN ============================== */
bio({
  id: "bi1-celler", navn: "Celler: bygning og oppgave", ikon: "🦠", om: "Celledelene, forskjellen på celletypene, og hvorfor celler er små.", tips: "Hvilken oppgave har delen, og hvordan passer formen til oppgaven?",
  forklar: () => [
    { t: "Skrap litt på innsiden av kinnet med en bomullspinne og se i et mikroskop. Da ser du celler, de minste enhetene som lever. **Celleteorien** sier at alt levende består av celler, og at nye celler bare kommer fra andre celler.", f: F.bilde("mikroskop", { navn: ["okular", "objektiv", "bord", "lampe", "skrue", "felt"], maks: 420 }) },
    { t: "Trykk på delene i dyrecellen og les hva de gjør. Følg veien til et protein: Oppskriften ligger i **kjernen**, **ribosomene** bygger proteinet, **ER** former det, **golgiapparatet** pakker og merker det, og en liten blære frakter det til membranen.", f: F.bilde("dyrecelle", { utforsk: true }) },
    { t: "Plantecellen har det samme, og tre ting i tillegg: **cellevegg** av cellulose, **kloroplaster** og en stor **vakuole**. **Vanlig feil:** å tro at planter har kloroplaster *i stedet for* mitokondrier. De har begge deler. Kloroplasten lager sukker, og mitokondriet gjør energien i sukkeret om til ATP, også om natta.", f: F.bilde("plantecelle", { utforsk: true }) },
    { t: "Bakterier er **prokaryoter**: små celler uten kjerne og uten organeller med membran. DNA-et ligger fritt i cytoplasmaet, ofte sammen med små ringer kalt **plasmider**. Ribosomer har de, for alle celler må lage proteiner.", f: F.bilde("bakterie", { navn: ["dna", "plasmid", "ribosom", "membran", "vegg", "flagell"] }) },
    { t: "Hvorfor har cellene så mange indre membraner? Fordi reaksjonene trenger plass og hver sitt miljø. Mitokondriet har en foldet innermembran der ATP blir laget. **Mer fold gir mer overflate**, og derfor plass til flere proteiner. Celler som bruker mye energi, som muskelceller, har svært mange mitokondrier.", f: F.bilde("mitokondrie", { navn: ["ytre", "indre", "krista", "matriks"] }) },
    { t: "Formen passer til oppgaven. Trykk på cellene og finn ut hvorfor de ser slik ut. Slik sammenheng mellom **struktur og funksjon** går igjen på alle nivåer i biologien.", f: F.bilde("celler", { utforsk: true }) },
    { t: "Hvorfor er celler små? Alt cellen trenger, må gjennom overflaten. Når en terning vokser fra 1 til 3 mm, blir volumet 27 ganger så stort, men overflaten bare 9 ganger. **Forholdet mellom overflate og volum** synker, og diffusjonen inn til midten tar for lang tid.", f: F.tabell([["Side", "Overflate", "Volum", "O : V"], ["1 mm", "6 mm²", "1 mm³", "6 : 1"], ["2 mm", "24 mm²", "8 mm³", "3 : 1"], ["3 mm", "54 mm²", "27 mm³", "2 : 1"]]) },
    { t: "**Husk:** Alle celler har cellemembran, cytoplasma, DNA og ribosomer. Bare eukaryoter har kjerne og organeller med membran. Bare planteceller og alger har kloroplaster. Dyreceller mangler cellevegg.", f: F.tabell([["", "Dyr", "Plante", "Bakterie"], ["kjerne", "ja", "ja", "nei"], ["ribosomer", "ja", "ja", "ja"], ["mitokondrier", "ja", "ja", "nei"], ["cellevegg", "nei", "ja", "ja"], ["kloroplaster", "nei", "ja", "nei"]]) }
  ],
  Q: `1 # Hva har planteceller som dyreceller mangler? # Cellevegg # Mitokondrier ~ Begge har mitokondrier. Planter trenger også ATP.|Cellekjerne|Ribosomer # Celleveggen av cellulose ligger utenfor membranen og gir cellen fast form.
1 # Hvor i cellen blir det meste av ATP laget? # I mitokondriene # I kjernen|I golgiapparatet|I vakuolen # I mitokondriene brukes energien i sukker og fett til å lage ATP.
1 # Hvilken del finnes i alle celler, også i bakterier? # Ribosomer # Cellekjerne|Mitokondrier|Golgiapparat # Alle celler må lage proteiner, og det skjer på ribosomene.
1 # Hva er oppgaven til lysosomene? # Å bryte ned avfall og slitte deler # Å lage sukker av lys|Å lagre arvestoffet|Å gi cellen fast form # De inneholder enzymer som virker best i surt miljø, holdt atskilt av en membran.
1 # Hvor er arvestoffet i en bakterie? # Fritt i cytoplasmaet # I en cellekjerne|I et mitokondrie|I celleveggen # Bakterien har ingen kjerne. DNA-et ligger som en ring i cytoplasmaet.
1 # Hvilken linse er nærmest prøven i et lysmikroskop? # Objektivet # Okularet|Kondensoren|Revolveren # Okularet er det du ser i, og objektivet er like over prøven. #  # mikroskop ? objektiv
2 # Hva er riktig rekkefølge for et protein som skal ut av cellen? # Ribosom, ER, golgi, blære, membran # Golgi, kjerne, ribosom, membran|ER, lysosom, kjerne, ribosom|Membran, golgi, ER, ribosom # Proteinet bygges på ribosomene, formes i ER, merkes i golgiapparatet og sendes ut i en blære.
2 # Hvorfor har cellene i bukspyttkjertelen mye ER og golgi? # De lager og skiller ut mange proteiner # De driver fotosyntese|De beveger seg mye|De mangler ribosomer # Fordøyelsesenzymer og insulin er proteiner som skal pakkes og sendes ut.
2 # Hvorfor har rotceller i en løk ingen kloroplaster? # De får ikke lys # De har ikke DNA|De er døde celler|De er dyreceller # Kloroplaster er bare nyttige i lys. Rotcellene får sukker fra bladene gjennom silrørene.
2 # Hva får en plantecelle til å være stiv når den har nok vann? # Trykket fra vakuolen mot celleveggen # Kjernen som sveller|Trådene i mitokondriene|Et skjelett av kalk # Trykket kalles turgor. Når cellen mister vann, faller trykket, og planten henger.
2 # Røde blodceller hos mennesker mangler kjerne. Hva er fordelen? # Mer plass til hemoglobin # De kan dele seg raskere|De lager flere antistoffer|De bruker mer oksygen selv # Uten kjerne og mitokondrier er det plass til mer hemoglobin. Til gjengjeld lever de bare i omtrent 120 dager.
2 # Hvilket mikroskop trengs for å se et virus på 100 nm? # Elektronmikroskop # Lysmikroskop med 400 ganger|Lupe|Lysmikroskop med 40 ganger # Lysmikroskopet skiller ikke detaljer mindre enn omtrent 200 nm, uansett hvor mye bildet forstørres.
3 # Hvorfor får cellen problemer hvis lysosomene sprekker? # Enzymene kan bryte ned cellens egne deler # Cellen får for mye lys|DNA-et mister fargen|Membranen blir til cellevegg # Enzymene er trygge så lenge de er pakket inn. Slik ser du poenget med egne rom i cellen.
3 # Hvorfor har tarmceller mange små utposninger på den ene siden? # Overflaten blir større, så opptaket går raskere # De gjør at cellen kan svømme|De holder bakterier fast|De lager galle # Utposningene kalles mikrovilli. Stor overflate gir plass til flere transportproteiner.
3 # En celle har uvanlig mange mitokondrier. Hva er mest sannsynlig? # Den bruker mye energi # Den er død|Den lagrer mye fett|Den er en bakterie # Hjertemuskelceller og celler i nyrene er gode eksempler, for de arbeider hele tiden.
3 # Hva støtter tanken om at mitokondrier en gang var frittlevende bakterier? # De har eget DNA og dobbel membran # De finnes i alle bakterier|De har cellulosevegg|De inneholder klorofyll # Dette kalles endosymbioseteorien. DNA-et er ringformet, og ribosomene ligner dem hos bakterier. #  # mitokondrie ? dna
3 # Hvorfor kan en amøbe på 0,5 mm klare seg med én celle, mens en elg må ha mange? # Avstanden inn til midten er kort nok for diffusjon # Amøber trenger ikke oksygen|Elgceller er mye større enn amøber|Amøber har ikke cellemembran # Diffusjon er rask over korte avstander, men svært treg over lange. Store dyr trenger mange små celler og et blodomløp.
4 # Et stoff ødelegger golgiapparatet. Hva blir den tydeligste følgen? # Proteiner blir ikke sendt ut av cellen # Cellen kan ikke lenger ta opp oksygen|DNA-et blir ikke kopiert|Sukker blir ikke brutt ned # Golgi merker og pakker proteiner. Uten den hoper de seg opp inne i cellen.
4 # Forskere merker et stoff og finner det først i ER, så i golgi og til slutt i blodet. Hva er stoffet trolig? # Et protein, for eksempel insulin # Oksygen|DNA|Glukose fra maten # Dette er sekresjonsveien for proteiner. Insulin blir laget slik i bukspyttkjertelen.
4 # Hvorfor kan et antibiotikum stoppe ribosomene i bakterier uten å stoppe dine? # Ribosomene er bygd litt ulikt # Du har ingen ribosomer|Bakterier har mye større ribosomer|Antibiotikumet når aldri cellene dine # Prokaryote ribosomer (70S) skiller seg fra dem i cytoplasmaet vårt (80S). Slike forskjeller utnyttes i medisinen.
4 # Du ser grønne korn, cellevegg og kjerne i mikroskopet. Hva kan prøven være? # Et blad av vasspest # Kinnceller|Gjærceller|Bakterier # Kloroplaster og cellevegg viser at det er en plante eller en alge. Gjær har cellevegg, men aldri kloroplaster.
5 # En celle fra et ukjent vev har cellevegg og mitokondrier, men ingen kloroplaster. Hva kan du slutte? # Den kan komme fra en sopp eller en planterot # Den må være en dyrecelle|Den må være en bakterie|Den kan ikke leve # Mitokondriene utelukker bakterier, og veggen utelukker dyr. For å skille sopp fra plante må du undersøke om veggen har kitin eller cellulose.
3 # En overskrift sier: «Mus med genfeil fikk bleke kloroplaster.» Hva er galt? # Mus har ikke kloroplaster # Gener kan ikke ha feil|Kloroplaster er alltid bleke|Mus har kloroplaster bare i leveren # Sjekk alltid om en påstand passer med celletypen. Bare planter og alger har kloroplaster.
5 # Du skal undersøke om et sovemiddel gjør at leverceller lager mer glatt ER. Hvilken undersøkelse er best? # Sammenligne arealet av ER i mange celler med og uten middelet # Se på én celle før og én celle etter|Spørre pasientene hvor mye ER de har|Telle antallet kjerner # Det må måles i mange celler og sammenlignes med en kontrollgruppe. Slik økning er faktisk påvist, for glatt ER bryter ned fremmedstoffer.
35 # Hva har dyreceller, planteceller og bakterier til felles? # Cellemembran|DNA|Ribosomer # Cellekjerne|Cellevegg # Kjerne finnes bare hos eukaryoter. Dyreceller mangler vegg.`,
  P: `1 # Planteceller har både kloroplaster og mitokondrier. # Planteceller har kloroplaster i stedet for mitokondrier.
1 # Bakterier har DNA, men ingen cellekjerne. # Bakterier har ikke DNA fordi de mangler kjerne.
2 # Nye celler kommer fra andre celler. # Nye celler oppstår av seg selv i døde planter.
2 # Når en celle vokser, øker volumet raskere enn overflaten. # Når en celle vokser, øker overflaten raskere enn volumet.
3 # Alle kroppscellene dine har stort sett de samme genene, men bruker ulike av dem. # En muskelcelle og en nervecelle er ulike fordi de har helt ulike gener.
4 # Oppløsningen avgjør hvor små detaljer som kan skilles i et mikroskop. # Med stor nok forstørrelse kan et lysmikroskop vise alt, også atomer.`,
  B: `1 # cellekjerne # organellen som inneholder det meste av DNA-et # kjerne|kjernen|cellekjernen
1 # mitokondrie # organellen der det meste av ATP blir laget # mitokondrier|mitokondriet
1 # ribosom # lite korn som bygger proteiner # ribosomer|ribosomet
2 # golgiapparat # organellen som merker, pakker og sender proteiner videre # golgiapparatet|golgi
2 # vakuole # stort væskefylt rom som gir plantecellen trykk # vakuolen
2 # lysosom # blære med enzymer som bryter ned avfall # lysosomer|lysosomet
2 # organell # del av cellen med en egen oppgave # organeller
3 # plasmid # liten ekstra ring med DNA hos bakterier # plasmider
3 # turgor # trykket fra vannet i cellen mot celleveggen # turgortrykk
4 # endosymbiose # teorien om at mitokondrier og kloroplaster stammer fra bakterier som ble tatt opp i en større celle # endosymbioseteorien
4 # cytoskjelett # nettverk av proteintråder som gir cellen form og flytter ting rundt i den # celleskjelett|cytoskjelettet`,
  D: `12 # dyrecelle # mito # organellen som gjør energien i maten om til ATP
12 # dyrecelle # kjerne # den største organellen, der DNA-et ligger
123 # dyrecelle # golgi # stabelen av flate sekker som merker og pakker proteiner
123 # dyrecelle # er # nettverket av hinner der nye proteiner formes
2 # dyrecelle # lyso # blæren med enzymer som bryter ned avfall
123 # dyrecelle # legeme # den mørke flekken der ribosomdelene blir laget
12 # plantecelle # vakuole # det store rommet med vann som gir planten trykk
12 # plantecelle # kloro # den grønne organellen der lyset blir fanget
12 # plantecelle # vegg # det stive skallet av cellulose
23 # plantecelle # mito # organellen der planten brenner sukker, også om natta
12 # plantecelle # kjerne # delen som inneholder oppskriftene på proteinene
12 # bakterie # plasmid # den lille ekstra ringen med DNA
12 # bakterie # flagell # tråden som driver bakterien framover
23 # bakterie # kapsel # slimlaget ytterst som beskytter mot immunforsvaret
23 # bakterie # pili # de korte hårene bakterien fester seg med
12 # bakterie # vegg # det stive laget som gir bakterien form
1 # mikroskop # okular # linsen du ser gjennom
12 # mikroskop # objektiv # linsen nærmest prøven
12 # mikroskop # skrue # delen du vrir på for å gjøre bildet skarpt
12 # mikroskop # bord # platen der prøven ligger
234 # mitokondrie # krista # foldene som gir plass til mange proteiner
234 # mitokondrie # matriks # rommet innerst, der krebssyklusen går
234 # mitokondrie # dna # molekylet som viser at organellen en gang var en bakterie
234 # mitokondrie # mellom # det trange rommet som hydrogenioner pumpes ut i`,
  R: `12 # Sett nivåene i rekkefølge, fra det minste til det største. # molekyl|organell|celle|vev|organ|organsystem|organisme # Organeller er bygd av molekyler, og celler med samme oppgave danner vev.
23 # Et enzym skal sendes ut av cellen. Sett hendelsene i rekkefølge. # Oppskriften kopieres i kjernen|Ribosomet bygger proteinet|Proteinet formes i ER|Golgiapparatet merker og pakker det|En blære smelter sammen med membranen # Genet må leses før proteinet kan bygges. Til slutt tømmes blæren ut av cellen.
12 # Sett arbeidet med mikroskopet i rekkefølge. # Legg prøven på objektbordet|Velg det minste objektivet|Still grovt til du ser prøven|Finstill til bildet er skarpt|Bytt til større forstørrelse # Du må finne prøven med liten forstørrelse først, for da ser du et større område.
34 # Sett i rekkefølge etter størrelse, minst først. # glukosemolekyl|ribosom|virus på 100 nm|bakterie|rød blodcelle|eggcelle # Ribosomet er rundt 25 nm, bakterien 1–2 µm, den røde blodcellen 7–8 µm og eggcellen omtrent 100 µm.`,
  A: `12 # Koble organellen til oppgaven. # kjernen = inneholder arvestoffet|mitokondriet = lager ATP|ribosomet = bygger proteiner|kloroplasten = fanger lys og lager sukker|lysosomet = bryter ned avfall|golgiapparatet = pakker proteiner
23 # Koble cellen til det som gjør at den passer til oppgaven. # rød blodcelle = flat skive full av hemoglobin|sædcelle = hale og mange mitokondrier|rothårcelle = langt hår ut i jorda|nervecelle = lang utløper|tarmcelle = små utposninger på overflaten|muskelcelle = proteintråder som kan gli`,
  Y: `23 # En celle på 1 mm får for liten [overflate|kjerne|farge] i forhold til volumet. Da tar [diffusjonen|celledelingen|synet] inn til midten for lang tid. Derfor er store dyr bygd av [mange små|få store|flate døde] celler. # Volumet vokser med tredje potens, overflaten bare med andre.
34 # Mitokondrier har [dobbel|ingen|enkel] membran og eget [DNA|klorofyll|golgiapparat]. Det passer med at de stammer fra [bakterier|virus|planter] som ble tatt opp i en større celle. # Teorien heter endosymbioseteorien.`,
  S: [{ g: "123", sp: "Sorter celledelene.", sp1: "Hvor finnes dette?", k: ["Bare eukaryoter", "Bare prokaryoter", "Begge"], t: `0 # cellekjerne # arvestoffet er pakket i en kjerne bare hos eukaryoter
0 # mitokondrie # organeller med membran finnes bare hos eukaryoter
0 # golgiapparat # en organell med membran
0 # endoplasmatisk nettverk # en organell med membran
1 # hele arvestoffet fritt i cytoplasmaet # kjernen mangler
1 # cellevegg av peptidoglykan # stoffet finnes i veggen til bakterier
2 # cellemembran # alle celler har den
2 # ribosomer # alle celler lager proteiner
2 # DNA # alle celler har arvestoff
2 # cytoplasma # alle celler er fylt av det`, hint: "Prokaryoter mangler alt som er pakket inn i egne membraner." }, { g: "345", sp: "Sorter cellene etter hva som er viktigst for oppgaven.", k: ["Stor overflate", "Mange mitokondrier", "Mye ER og golgi"], t: `0 # rothårcelle # skal ta opp vann
0 # tarmcelle med mikrovilli # skal ta opp næring
0 # flat celle i veggen til en alveole # gasser skal fort gjennom
1 # hjertemuskelcelle # arbeider uten pause
1 # midtstykket på en sædcelle # halen trenger energi
1 # flygemuskelen til en humle # svært høyt energibruk
2 # celle som lager antistoffer # skiller ut mange proteiner
2 # celle som lager insulin # insulin er et protein
2 # celle som lager fordøyelsesenzymer # enzymer er proteiner`, hint: "Hva skal cellen gjøre hele dagen: ta opp, arbeide eller lage proteiner?" }],
  K: [[() => F.tabell([["", "Prøve 1", "Prøve 2", "Prøve 3", "Prøve 4"], ["størrelse", "2 µm", "15 µm", "40 µm", "8 µm"], ["kjerne", "nei", "ja", "ja", "ja"], ["cellevegg", "ja", "nei", "ja", "ja"], ["kloroplaster", "nei", "nei", "ja", "nei"]]), "Fire prøver er undersøkt i mikroskopet.", `12 # Hvilken prøve er en plantecelle fra et blad? # Prøve 3 # Prøve 1|Prøve 2|Prøve 4 # Bare prøve 3 har kloroplaster.
23 # Hvilken prøve er en bakterie? # Prøve 1 # Prøve 2|Prøve 3|Prøve 4 # Prøve 1 er liten, har vegg og mangler kjerne.
34 # Hvilken prøve kan være gjær? # Prøve 4 # Prøve 1|Prøve 2|Prøve 3 # Gjær er en encellet sopp: kjerne og cellevegg, men ingen kloroplaster.
45 # Hvilken ny opplysning ville best avgjort om prøve 4 er sopp eller en rotcelle? # Om veggen har kitin eller cellulose # Om cellen har DNA|Om cellen har membran|Hvor tung cellen er # Alle celler har DNA og membran. Stoffet i celleveggen skiller sopp fra planter.`], [() => F.soyler([["Hud", 200], ["Lever", 1000], ["Hjerte", 5000], ["Rød blodcelle", 0]], { enhet: "mitokondrier per celle (omtrent)", over: true }), "Diagrammet viser omtrent hvor mange mitokondrier det er i ulike celler.", `23 # Hvilken celletype bruker trolig mest ATP? # Hjertecellen # Hudcellen|Levercellen|Den røde blodcellen # Mange mitokondrier betyr stor kapasitet til å lage ATP.
45 # Røde blodceller har ingen mitokondrier. Hvorfor er det praktisk? # De bruker ikke av oksygenet de frakter # De trenger ingen energi i det hele tatt|De kan lage flere kjerner|De slipper å inneholde proteiner # De lager litt ATP uten oksygen, ved glykolyse. Da kommer alt oksygenet fram til andre celler.`]],
  X: [["12", 2, r => { const ok = 10, ob = r.av([4, 10, 20, 40, 60, 100]), ok2 = r.av([10, 10, 15, 5]); return regne(`Okularet forstørrer ${ok2} ganger og objektivet ${ob} ganger.\n\nHvor stor er den samlede forstørrelsen?`, ok2 * ob, `Samlet forstørrelse er okular ganger objektiv: $${ok2} \\cdot ${ob} = ${ok2 * ob}$ ganger.`, { enhet: "ganger", hint: "De to linsene forstørrer etter hverandre." }); }],
    ["345", 2.5, r => { const st = r.av([5, 8, 10, 20, 25, 40, 50]), f = r.av([200, 400, 500, 1000]), b = st * f / 1000; return r.sjanse(.6) ? regne(`På et bilde som er forstørret ${f} ganger, er en celle ${tall(b)} mm bred.\n\nHvor bred er cellen i virkeligheten? Svar i mikrometer.`, st, [{ t: `$\\text{virkelig størrelse} = \\frac{\\text{størrelse på bildet}}{\\text{forstørrelse}}$` }, { t: `$\\frac{${tall(b)}\\text{ mm}}{${f}} = ${tall(st / 1000)}\\text{ mm}$, og 1 mm er 1000 µm. Det gir ${st} µm.` }], { enhet: "µm", hint: "Gjør om millimeter til mikrometer (1 mm = 1000 µm)." }) : regne(`En celle er ${st} µm bred. Hvor bred blir den på et bilde som er forstørret ${f} ganger? Svar i millimeter.`, b, `$${st}\\text{ µm} \\cdot ${f} = ${tall(st * f)}\\text{ µm} = ${tall(b)}\\text{ mm}$.`, { enhet: "mm", hint: "Gang først, og gjør så om fra mikrometer til millimeter." }); }],
    ["345", 2.5, r => { const s = r.av([1, 2, 3, 4, 6, 10]), q = r.hel(0, 2); if (q === 0) return regne(`En terningformet celle har side ${s} µm.\n\nHvor stor er overflaten?`, 6 * s * s, `En terning har seks like sider: $6 \\cdot ${s}^2 = ${6 * s * s}$ µm².`, { enhet: "µm²", hint: "Finn arealet av én side, og gang med antall sider." }); const v = avr(6 / s, 2); if (q === 1) return regne(`En terningformet celle har side ${s} µm.\n\nHvor stort er tallet «overflate delt på volum»? Rund av til én desimal.`, avr(6 / s, 1), [{ t: `Overflaten er $6 \\cdot ${s}^2 = ${6 * s * s}$ µm², og volumet er $${s}^3 = ${s ** 3}$ µm³.` }, { t: `$\\frac{${6 * s * s}}{${s ** 3}} \\approx ${tall(avr(6 / s, 1))}$ per µm.` }], { enhet: "per µm", tol: .05 }); const t = r.av([2, 3, 4].filter(x => x !== s)); return { type: "valg", sp: `Side ${s} µm blir til side ${s * t} µm i en terningformet celle.\n\nHva skjer med volumet og overflaten?`, svar: `Volumet blir ${t ** 3} ganger så stort, overflaten ${t * t} ganger`, feil: [`Begge blir ${t} ganger så store`, `Volumet blir ${t * t} ganger så stort, overflaten ${t ** 3} ganger`, `Begge blir ${t * t} ganger så store`], losning: `Overflaten vokser med $${t}^2 = ${t * t}$ og volumet med $${t}^3 = ${t ** 3}$. Hver enhet volum får mindre overflate å ta opp stoffer gjennom.` }; }]],
  rask: `Lager ATP # mitokondrie # ribosom|golgi|vakuole
Bygger proteiner # ribosom # lysosom|kjerne|vakuole
Pakker proteiner # golgi # ribosom|kloroplast|kjerne
Bryter ned avfall # lysosom # kjerne|ribosom|flagell
Fanger lys # kloroplast # mitokondrie|vakuole|golgi
Vegg hos planter # cellulose # kitin|kalk|kolesterol
Vegg hos sopp # kitin # cellulose|stivelse|keratin
Ekstra DNA-ring # plasmid # kjerne|ribosom|kapsel
Driver bakterien # flagell # pili|kapsel|plasmid
1 mm i mikrometer # 1000 # 100|10|10 000
Okular 10, objektiv 40 # 400 ganger # 50 ganger|40 ganger|4000 ganger
Mangler kjerne hos oss # rød blodcelle # levercelle|nervecelle|hudcelle`
});

/* ============================== MEMBRANEN ============================== */
const LOSN = [["saltvann på 3 %", "ut av cellen", "krymper"], ["rent vann", "inn i cellen", "sveller"], ["vann med mye sukker", "ut av cellen", "krymper"], ["destillert vann", "inn i cellen", "sveller"], ["havvann på 3,5 % salt", "ut av cellen", "krymper"], ["saltvann på 0,9 %", "like mye begge veier", "beholder størrelsen"]];
bio({
  id: "bi1-membran", navn: "Membranen og transport", ikon: "💧", om: "Diffusjon, osmose, kanaler og pumper, og hvorfor kinnceller sprekker i rent vann.", tips: "Finn ut hvor det er mest av stoffet, og om det trengs energi.",
  forklar: () => [
    { t: "Legg en agurkskive i salt, og den blir våt og slapp. Vannet kom fra cellene. Det gikk gjennom **cellemembranen**, som er en **selektivt permeabel** hinne: Noen stoffer slipper gjennom, andre ikke.", f: F.bilde("cellemembran", { navn: ["hode", "hale", "kanal", "reseptor"] }) },
    { t: "Membranen er et dobbelt lag av **fosfolipider**. Hodet er **hydrofilt** (liker vann), halene er **hydrofobe** (skyr vann). Derfor stiller de seg med halene mot hverandre. Trykk på delene. Proteinene flyter i laget. Bildet av membranen kalles derfor **den flytende mosaikkmodellen**.", f: F.bilde("cellemembran", { utforsk: true }) },
    { t: "**Diffusjon** er at partikler sprer seg fra der det er mange, til der det er få, fordi de beveger seg tilfeldig. Prøv: Øk temperaturen og bytt mellom små og store partikler. Når går det raskest? Legg merke til at det også går partikler tilbake.", f: F.sim("diffusjon", { temp: 20 }) },
    { t: "Hva slipper rett gjennom fettlaget? Små molekyler uten ladning, som O₂ og CO₂, og fettløselige stoffer som steroidhormoner. **Ioner** (Na⁺, K⁺) og glukose må gjennom **proteiner**. Går det fortsatt fra høy til lav konsentrasjon, heter det **fasilitert diffusjon** og koster ingen energi.", f: F.bilde("transport", { navn: ["diff", "fas", "osm", "aktiv"] }) },
    { t: "**Osmose** er diffusjon av vann gjennom en membran. Vannet går netto dit det er mest oppløst stoff. Prøv: Finn den saltløsningen der blodcellen verken krymper eller sveller. Den er **isoton**. Mer salt utenfor kalles **hyperton**, mindre salt kalles **hypoton**.", f: F.sim("osmose", { salt: 2 }) },
    { t: "Planteceller har cellevegg og sprekker ikke i rent vann. De blir stive av trykket, **turgor**. I saltvann mister de vann, og membranen løsner fra veggen. Det heter **plasmolyse**. Dyreceller mangler vegg og kan sprekke i rent vann.", f: F.tabell([["Utenfor cellen", "Dyrecelle", "Plantecelle"], ["rent vann", "sveller, kan sprekke", "blir stiv"], ["isoton", "uendret", "litt slapp"], ["mye salt", "krymper", "plasmolyse"]]) },
    { t: "Noen ganger må stoffer flyttes **mot** konsentrasjonsforskjellen, som å pumpe vann opp i et tårn. Det er **aktiv transport**, og det koster **ATP**. Natrium-kalium-pumpen sender 3 Na⁺ ut og 2 K⁺ inn. Store ting tas inn med blærer: **endocytose** inn, **eksocytose** ut.", f: F.bilde("transport", { lys: ["aktiv", "atp"], navn: ["aktiv", "atp"] }) },
    { t: "**Vanlig feil:** å si at salt «trekker» eller at vannet «vil» et sted. Det er flere vannmolekyler som tilfeldig treffer membranen fra den siden der de er minst bundet til oppløste stoffer. **Husk:** Diffusjon og osmose er gratis. Aktiv transport koster ATP.", f: spalter([["Uten energi", "gronn", ["diffusjon", "fasilitert diffusjon", "osmose"]], ["Med ATP", "rod", ["pumper", "endocytose", "eksocytose"]]]) }
  ],
  Q: `1 # Hva er membranen hovedsakelig bygd av? # Et dobbelt lag av fosfolipider # Ett lag av cellulose|Et lag av DNA|Tettpakket kitin # Hodene vender ut mot vann på begge sider, og halene inn mot hverandre.
1 # Hva heter det når vann går gjennom en membran mot siden med mest oppløst stoff? # Osmose # Aktiv transport|Eksocytose|Fotosyntese # Osmose er diffusjon av vann gjennom en selektivt permeabel membran.
1 # Hvilken transport trenger ATP? # Aktiv transport # Diffusjon|Osmose|Fasilitert diffusjon # Pumpen flytter stoffer fra lav til høy konsentrasjon. Det skjer ikke av seg selv.
1 # Hvilket stoff går lettest rett gjennom fettlaget? # Oksygen # Natriumioner|Glukose|Stivelse # O₂ er lite og uten ladning. Ioner og glukose trenger proteiner, og stivelse er for stort.
2 # Hva skjer med røde blodceller i rent vann? # De sveller og kan sprekke # De krymper|De forblir som før|De får cellevegg # Vann går inn der det er mest oppløst stoff. Uten cellevegg tåler ikke cellen trykket.
2 # Hvorfor blir en salat i dressing med salt fort slapp? # Cellene mister vann ved osmose # Saltet brenner hull i cellene|Salat slutter å drive fotosyntese|Cellene tar opp for mye vann # Dressingen har mer oppløst stoff enn cellene. Turgoren faller.
2 # Et hormon er fettløselig. Hvordan kommer det inn i cellen? # Rett gjennom membranen # Bare med en natriumpumpe|Det kan aldri komme inn|Gjennom ribosomene # Steroider som testosteron og østradiol løser seg i fettlaget. Reseptorene deres er inne i cellen.
2 # Hvorfor går fasilitert diffusjon uten ATP? # Stoffet går fra høy til lav konsentrasjon # Proteinet lager energi selv|Stoffet er alltid et fett|Det skjer bare i døde celler # Kanalen er en åpen vei. Konsentrasjonsforskjellen driver bevegelsen.
2 # Hvordan tar en hvit blodcelle opp en bakterie? # Ved endocytose # Ved osmose|Gjennom en ionekanal|Ved diffusjon # Membranen bukter seg rundt bakterien og snører av en blære. Når det er noe stort, kalles det også fagocytose.
3 # Glukoseopptaket i en celle øker med konsentrasjonen utenfor, men flater ut. Hvorfor? # Alle transportproteinene er i bruk # Glukosen blir borte|Membranen blir tykkere|Cellen dør ved mye glukose # Når proteinene er mettet, hjelper det ikke med mer glukose. Ren diffusjon gjennom fettlaget flater ikke ut slik.
3 # Hvorfor går opptaket av nitrat i en rot ned når jorda er full av vann og mangler oksygen? # Cellene får laget for lite ATP # Nitratet blir for tungt|Røttene slutter å ha membran|Diffusjonen snur # Nitrat pumpes inn mot konsentrasjonsforskjellen. Uten oksygen lager mitokondriene mye mindre ATP.
3 # Hvorfor gir sykehus saltvann på 0,9 % og ikke rent vann rett i blodet? # Det har samme styrke som væsken i cellene # Rent vann er for kaldt|Salt gir energi|Saltvann inneholder mer oksygen # Isoton løsning gir ingen netto osmose. Rent vann ville fått blodcellene til å sprekke.
3 # Hva gjør kolesterol i membranen til dyreceller? # Gjør den passe myk ved ulike temperaturer # Lager hull for ioner|Gir cellen energi|Gjør den til en cellevegg # Kolesterol hindrer at membranen blir for stiv i kulde eller for flytende i varme.
3 # Fisk i ferskvann tisser mye og tynt. Hvorfor? # Vann går inn i kroppen hele tiden ved osmose # De drikker mye mer enn saltvannsfisk|De mangler nyrer|Ferskvann inneholder mye salt # Kroppsvæsken har mer salt enn vannet rundt. Overskuddet av vann må ut, og salt pumpes inn over gjellene.
4 # Et giftstoff stopper ATP-produksjonen i en nervecelle. Hva skjer med Na⁺ og K⁺? # Forskjellen mellom ute og inne blir gradvis borte # Forskjellen øker|Ingenting, for pumpen er gratis|Alle ionene går ut av cellen # Uten ATP stopper pumpen. Ionene lekker tilbake til konsentrasjonene er jevnet ut, og signaler kan ikke sendes.
4 # Ved cystisk fibrose virker ikke en kloridkanal. Slimet i lungene blir seigt. Hva er forklaringen? # Mindre salt ut gir mindre vann ut ved osmose # Cellene lager for mye oksygen|Slimet får for mye vann|Kanalen lager slimet selv # Vannet følger etter kloridionene. Uten dem blir slimet tykt og vanskelig å få opp.
4 # Hvorfor kan syltetøy stå lenge uten å mugne? # Sukkeret trekker vann ut av mikrobene ved osmose # Sukker er giftig for alle celler|Mikrober kan ikke bruke sukker|Glasset slipper ikke inn lys # Løsningen er sterkt hyperton. Bakterier og sopp mister vann og får ikke formert seg.
5 # Potetbiter holder massen sin i en løsning på 0,3 mol/L sukker. Hva forteller det? # Løsningen er omtrent like konsentrert som cellesaften # Potetcellene er døde|Ingen vannmolekyler går gjennom membranen|Sukkeret går fritt inn i cellene # Netto osmose er null. Vannet går fortsatt begge veier, men like mye.
5 # Et stoff tas opp like raskt med og uten ATP, og opptaket flater ut ved høy konsentrasjon. Hva slags transport er det? # Fasilitert diffusjon # Aktiv transport|Enkel diffusjon gjennom fettlaget|Eksocytose # Ingen ATP utelukker aktiv transport. Metningen viser at et begrenset antall proteiner er med.
5 # Fisk fra kaldt vann har flere umettede fettsyrer i membranene enn fisk fra varmt vann. Hvorfor er det nyttig? # Membranen holder seg myk i kulde # Fisken blir lettere|Membranen slipper ikke gjennom vann|Fisken trenger mindre oksygen # Umettede fettsyrer har knekk og pakkes ikke så tett, så membranen stivner ikke.
24 # Hvilke stoffer må ha hjelp av proteiner for å komme gjennom membranen? # Glukose|Na⁺|Aminosyrer # O₂|CO₂ # Store, polare og ladde stoffer slipper ikke gjennom fettlaget. Små gassmolekyler gjør det.`,
  P: `1 # Diffusjon skyldes at partikler beveger seg tilfeldig. # Diffusjon skyldes at partiklene leter etter et sted med god plass.
1 # Osmose handler om vann. # Osmose handler om at salt pumpes ut av cellen.
2 # Ved likevekt går det fortsatt vann begge veier. # Ved likevekt slutter vannmolekylene å bevege seg.
2 # Planteceller sprekker vanligvis ikke i rent vann. # Planteceller sprekker lettere enn dyreceller i rent vann.
3 # Diffusjon går raskere ved høy temperatur. # Diffusjon går raskest når det er like mye på begge sider.
3 # Aktiv transport kan flytte stoffer mot konsentrasjonsforskjellen. # Aktiv transport går alltid fra høy til lav konsentrasjon.
4 # Membranen har ulike proteiner i ulike celletyper. # Alle celler har nøyaktig de samme proteinene i membranen.`,
  B: `1 # diffusjon # partikler sprer seg fra høy til lav konsentrasjon # =
1 # osmose # diffusjon av vann gjennom en selektivt permeabel membran # =
2 # aktiv transport # stoffer flyttes mot konsentrasjonsforskjellen ved hjelp av ATP # =
2 # isoton # løsning med samme styrke som cellevæsken # isotonisk
2 # hyperton # løsning med mer oppløst stoff enn cellen # hypertonisk
2 # hypoton # løsning med mindre oppløst stoff enn cellen # hypotonisk
3 # hydrofob # egenskapen til deler av et molekyl som skyr vann # =
3 # endocytose # cellen tar inn noe stort ved å snøre av en blære fra membranen # =
3 # eksocytose # en blære smelter sammen med membranen og tømmer innholdet ut # =
4 # plasmolyse # membranen løsner fra celleveggen fordi cellen har mistet vann # =
4 # fasilitert diffusjon # transport gjennom proteiner fra høy til lav konsentrasjon, uten bruk av ATP # =`,
  D: `12 # cellemembran # hode # den delen av fosfolipidet som liker vann
12 # cellemembran # hale # delen av fosfolipidet som gjemmer seg fra vannet
123 # cellemembran # kanal # proteinet med en åpning som ioner kan gå gjennom
123 # cellemembran # reseptor # proteinet som tar imot signalstoffer
123 # cellemembran # kjede # sukkerkjeden som virker som navnelapp for cellen
23 # cellemembran # kolesterol # stoffet mellom halene som gjør membranen passe myk
12 # transport # diff # transporten der små molekyler går rett gjennom fettlaget
123 # transport # osm # transporten av vann mot siden med mest oppløst stoff
123 # transport # aktiv # pumpen som arbeider mot konsentrasjonsforskjellen
123 # transport # fas # proteinet som slipper stoffer gjennom uten bruk av energi`,
  A: `23 # Koble hverdagen til forklaringen. # agurk med salt blir våt = vann går ut av cellene ved osmose|lukten av vafler sprer seg i huset = diffusjon i luft|visne tulipaner retter seg i vann = turgoren øker|du får rynkete fingre i badet = nerver trekker blodårene sammen|syltetøy holder seg lenge = sukker trekker vann ut av mikrober
12 # Koble løsningen til det som skjer med en rød blodcelle. # rent vann = sveller og kan sprekke|0,9 % saltvann = beholder størrelsen|3 % saltvann = krymper`,
  Y: `12 # Oksygen går inn i cellen ved [diffusjon|aktiv transport|endocytose], fordi det er [mer|mindre|like mye] oksygen utenfor. Dette krever [ingen|mye|litt] ATP. # Cellen bruker opp oksygenet, så konsentrasjonen inni er alltid lavere.
34 # En plante som blir vannet med saltvann, visner. Løsningen i jorda er [hyperton|isoton|hypoton], så vannet går [ut av|inn i|rundt] rotcellene. [Turgoren|Temperaturen|Kjernen] faller. # Vannet går netto dit det er mest oppløst stoff.`,
  S: [{ g: "123", sp: "Sorter: krever dette ATP?", k: ["Uten ATP", "Med ATP"], t: `0 # oksygen går inn i en muskelcelle # diffusjon
0 # vann går inn i en rot # osmose
0 # CO₂ går fra blodet til lungene # diffusjon
0 # glukose går gjennom et kanal- eller bæreprotein til lavere konsentrasjon # fasilitert diffusjon
1 # Na⁺ pumpes ut og K⁺ inn i nervecellen # natrium-kalium-pumpen
1 # en hvit blodcelle sluker en bakterie # endocytose
1 # en nervecelle tømmer blærer med signalstoff # eksocytose
1 # rotceller tar opp nitrat som det er lite av i jorda # aktiv transport`, hint: "Går stoffet «nedover» fra mye til lite, eller må noe pumpes eller pakkes?" }],
  K: [[() => kurver([["potet", [[0, 14], [.2, 5], [.4, -4], [.6, -11], [.8, -16], [1, -18]], "oransje"]], { y: "endring i masse (%)", x: "sukker (mol/L)", fraNull: false }), "Potetbiter lå to timer i sukkerløsninger. Grafen viser prosentvis endring i masse (y) ved ulik konsentrasjon i mol/L (x).", `23 # Hva skjer med potetbitene i rent vann (0 mol/L)? # De tar opp vann # De mister vann|Massen er uendret|De mister sukker # Massen øker med 14 %.
34 # Omtrent hvilken konsentrasjon er isoton med potetcellene? # 0,3 mol/L # 0 mol/L|0,8 mol/L|1 mol/L # Der grafen krysser null, er det ingen netto endring i masse.
45 # Hvorfor flater kurven ut ved høye konsentrasjoner? # Cellene har lite vann igjen å gi fra seg # Sukkeret er brukt opp|Potetcellene begynner å lage vann|Membranen har fått cellevegg # Når mye vann har gått ut, blir løsningen i cellen svært konsentrert, og cellen kan ikke krympe mye mer.
5 # Hvorfor brukes prosent og ikke gram i dette forsøket? # Bitene var ikke nøyaktig like tunge ved start # Prosent gir alltid større tall|Vekten viser bare prosent|Gram kan ikke være negative # Prosent gjør bitene sammenlignbare selv om startmassen varierer.`], [() => F.tabell([["Utenfor (mmol/L)", "Fart uten hemmer", "Fart med ATP-stopp"], ["1", "8", "0,3"], ["5", "30", "1,5"], ["10", "42", "3"], ["20", "50", "6"], ["40", "56", "12"]]), "Tabellen viser hvor raskt celler tar opp et stoff, med og uten et middel som stopper ATP-produksjonen.", `34 # Hva tyder tallene på? # Opptaket er for det meste aktiv transport # Stoffet går bare ved osmose|Stoffet er en gass|ATP hindrer opptaket # Når ATP er borte, faller farten kraftig ved alle konsentrasjoner.
45 # Uten ATP øker farten jevnt med konsentrasjonen. Hva skyldes trolig resten av opptaket? # Diffusjon # Fotosyntese|Eksocytose|Målefeil i alle rutene # Rett linje uten metning tyder på vanlig diffusjon, som ikke bruker ATP.`]],
  X: [["12", 2.5, r => { const [l, vei, skjer] = r.av(LOSN), hva = r.av(["en rød blodcelle", "en kinncelle", "en hvit blodcelle"]); return r.sjanse(.5) ? { type: "valg", sp: `${stor(hva)} legges i ${l}.\n\nHvilken vei går vannet netto?`, valg: ["Inn i cellen", "Ut av cellen", "Like mye begge veier"], svar: stor(vei), hint: "Hvor er det mest oppløst stoff? Cellevæsken tilsvarer 0,9 % salt.", losning: `Vannet går netto dit det er mest oppløst stoff. Her går det ${vei}, og cellen ${skjer}.` } : { type: "valg", sp: `Hva skjer med ${hva} i ${l}?`, valg: ["Den sveller", "Den krymper", "Den beholder størrelsen"], svar: "Den " + skjer, hint: "Cellevæsken tilsvarer 0,9 % salt.", losning: `Vannet går ${vei}, og cellen ${skjer}.` }; }],
    ["234", 2, (r, n) => { const [min, max, tekst, ex, los] = r.av([[99, 101, "beholder størrelsen sin", .9, "Ved 0,9 % salt er løsningen isoton, og det går like mye vann inn som ut."], [105, 125, "sveller litt, men ikke sprekker", .7, "Med litt under 0,9 % salt går det netto vann inn i cellen."], [60, 85, "krymper tydelig", 1.6, "Med mer enn 0,9 % salt går det netto vann ut av cellen."]]), ok = SIM.osmose.verdi({ salt: ex }).volum; return { type: "sim", sp: `Still på saltløsningen til blodcellen ${tekst}.`, sim: "osmose", start: { salt: min > 98 && min < 100 ? 2.4 : max < 90 ? .4 : 2.2 }, maal: { volum: ok >= min && ok <= max ? [min, max] : [Math.min(ok, min), Math.max(ok, max)] }, riktige: { salt: ex }, hint: "Cellevæsken tilsvarer omtrent 0,9 % salt.", losning: los }; }],
    ["345", 2.5, r => { const a = r.av([2.5, 4, 5, 8, 10]), p = r.av([-24, -16, -12, -8, 6, 8, 12, 15]), b = avr(a * (1 + p / 100), 3); return regne(`En potetbit på ${tall(a)} g lå en time i en sukkerløsning. Etterpå veide den ${tall(b)} g.\n\nHvor mange prosent endret massen seg? Bruk minus hvis den ble lettere.`, p, [{ t: `$\\frac{${tall(b)} - ${tall(a)}}{${tall(a)}} \\cdot 100\\,\\% = ${tall(p)}\\,\\%$` }, { t: p < 0 ? "Biten mistet vann. Løsningen var hyperton." : "Biten tok opp vann. Løsningen var hypoton." }], { enhet: "%", tol: .3, hint: "Del endringen på startmassen." }); }]],
  rask: `Vann gjennom membran # osmose # diffusjon|pumping|fordamping
Fra mye til lite # diffusjon # aktiv transport|pumping|syntese
Bruker ATP # pumpe # kanal|diffusjon|osmose
Liker vann # hydrofil # hydrofob|hyperton|isoton
Skyr vann # hydrofob # hydrofil|hypoton|isoton
Samme styrke # isoton # hyperton|hypoton|hydrofil
Mer salt enn cellen # hyperton # hypoton|isoton|hydrofob
Mindre salt enn cellen # hypoton # hyperton|isoton|hydrofil
Tømmer blære ut # eksocytose # endocytose|osmose|mitose
Sluker en bakterie # endocytose # eksocytose|diffusjon|meiose
Blodcelle i rent vann # sveller # krymper|uendret|deler seg
Blodcelle i sterkt saltvann # krymper # sveller|sprekker|uendret`
});

/* ============================== KOMMUNIKASJON MELLOM CELLER ============================== */
bio({
  id: "bi1-signaler", navn: "Hvordan celler snakker sammen", ikon: "📡", om: "Signalstoffer, reseptorer og forbindelser mellom nabocellene.", tips: "Hvor kommer signalet fra, og hvilke celler har reseptor for det?",
  forklar: () => [
    { t: "Når du blir skremt, slår hjertet raskere, pupillene blir større og leveren slipper ut glukose. Samme stoff, **adrenalin**, gir ulik virkning i ulike organer. For at milliarder av celler skal samarbeide, må de sende og forstå **signaler**.", f: F.flyt(["En celle sender et signalstoff", "Stoffet når målcellen", "Det fester seg til en reseptor", "Signalet føres videre inne i cellen", "Cellen svarer: åpner kanaler, slår på gener …"], { farger: ["lilla", "bla", "oransje", "turkis", "gronn"] }) },
    { t: "En **reseptor** er et protein som bare passer til bestemte signalstoffer, som en lås til en nøkkel. En celle **uten** riktig reseptor merker ingenting, selv om stoffet skyller forbi. Slik kan et hormon gå rundt i hele kroppen, men bare virke på **målcellene**.", f: F.bilde("cellemembran", { navn: ["reseptor", "signal"], lys: ["reseptor", "signal"] }) },
    { t: "Signalene har ulik rekkevidde. **Hormoner** følger blodet og når hele kroppen. **Nervesignaler** går lynraskt til bestemte celler. **Lokale signalstoffer** virker bare på nabocellene, for eksempel ved betennelse.", f: F.tabell([["Type", "Vei", "Fart"], ["hormon", "blodet", "sekunder til timer"], ["nervesignal", "nervecelle, synapse", "millisekunder"], ["lokalt signal", "vevsvæsken", "sekunder til minutter"]]) },
    { t: "Vannløselige signalstoffer, som adrenalin og insulin, kommer ikke gjennom membranen. Reseptoren sitter **utenpå**. Fettløselige, som kortisol og kjønnshormonene, går gjennom og finner reseptoren **inne** i cellen. Der kan de slå gener av og på. Det tar lengre tid, men varer ofte lenger.", f: spalter([["Reseptor utenpå", "bla", ["insulin, adrenalin", "rask virkning", "signalet forsterkes i cellen"]], ["Reseptor inni", "oransje", ["kortisol, østradiol, testosteron", "langsom virkning", "slår gener av og på"]]]) },
    { t: "Inne i cellen går signalet videre fra protein til protein i en **signalkjede**. Hvert ledd kan aktivere mange i neste ledd, så ett molekyl på utsiden kan få millioner av molekyler til å reagere. Det kalles **forsterkning**.", f: F.tabell([["Ledd", "Antall molekyler (modell)"], ["signalstoff", "1"], ["budbringer i cellen", "100"], ["neste enzym", "10 000"], ["produkt", "1 000 000"]]) },
    { t: "Nabocellene er også fysisk koblet sammen. **Tette forbindelser** hindrer lekkasje i tarmen. **Desmosomer** er sterke fester i hud og hjerte. **Åpne forbindelser** er små kanaler der ioner går rett fra celle til celle, så hjertet slår i takt. Planteceller har kanaler gjennom veggen, **plasmodesmer**.", f: F.tabell([["Forbindelse", "Oppgave", "Der den er viktig"], ["tett", "stopper lekkasje", "tarm"], ["desmosom", "holder fast", "hud, hjerte"], ["åpen", "slipper ioner gjennom", "hjertemuskel"], ["plasmodesme", "kanal i veggen", "planter"]]) },
    { t: "Membranen har også **kjennemerker** ytterst, blant annet sukkerkjeder og proteiner. De forteller immunforsvaret hvem som hører til. Blodtypene A og B er slike sukkerkjeder på de røde blodcellene. **Vanlig feil:** å tro at signalstoffet alltid går inn i cellen. Ofte blir det utenfor, og reseptoren fører beskjeden videre. **Husk:** Uten reseptor, ingen virkning.", f: F.bilde("cellemembran", { utforsk: true }) }
  ],
  Q: `1 # Hva avgjør om en celle reagerer på et hormon? # Om den har riktig reseptor # Om den ligger nær hjertet|Om den er stor nok|Om den har cellevegg # Hormonet når nesten alle celler med blodet, men virker bare på dem som har reseptoren.
1 # Hvilket signal går raskest? # Et nervesignal # Et hormon i blodet|Et lokalt signalstoff|Et steroidhormon # Nervesignaler måles i millisekunder. Hormoner må fraktes med blodet.
1 # Hvor sitter reseptoren for insulin? # Utenpå cellemembranen # Inne i kjernen|I mitokondriene|I celleveggen # Insulin er et protein som ikke kommer gjennom membranen.
1 # Hva kalles cellene som et hormon virker på? # Målceller # Stamceller|Kjønnsceller|Gjesteceller # Målcellene har reseptorer som passer til hormonet.
2 # Hvorfor kan samme hormon gi ulik virkning i hjertet og i leveren? # Cellene har ulike signalveier og proteiner # Hormonet endrer form i blodet|Leveren får hormonet først|Hjertet har ingen reseptorer # Reseptoren er bare starten. Hva cellen gjør, avhenger av hvilke proteiner og gener som er i bruk.
2 # Hvilken forbindelse gjør at hjertemuskelcellene trekker seg sammen i takt? # Åpne forbindelser # Tette forbindelser|Plasmodesmer|Celleveggen # Ioner strømmer rett gjennom de små kanalene, så signalet går raskt fra celle til celle.
2 # Hvorfor trengs tette forbindelser mellom tarmcellene? # Innholdet i tarmen skal ikke lekke inn mellom cellene # Cellene skal kunne bevege seg|Tarmen skal bli lengre|Signaler skal gå til hjernen # Når rommet mellom cellene er tettet, må alt gjennom cellene, der opptaket kan styres.
2 # Hva er plasmodesmer? # Kanaler gjennom celleveggen mellom planteceller # Reseptorer for sollys|Et hormon hos planter|Hull i bladet for gass # Uten slike kanaler ville veggene hindret stoffer og signaler i å gå mellom cellene.
2 # Kortisol er fettløselig. Hvor er reseptoren? # Inne i cellen # Bare utenpå cellen|I blodet|I golgiapparatet # Kortisol går gjennom membranen, binder reseptoren og påvirker hvilke gener som brukes.
3 # Hvorfor virker adrenalin raskere enn testosteron? # Det endrer proteiner som alt finnes i cellen # Det er et mindre molekyl|Det går i nervene|Testosteron må gjennom celleveggen # Testosteron slår på gener, og da må nye proteiner lages først. Det tar timer.
3 # Et signalmolekyl utløser at tusenvis av glukosemolekyler slippes løs. Hva heter prinsippet? # Forsterkning # Osmose|Metning|Fordøyelse # Hvert enzym i kjeden kan aktivere mange andre. Derfor er små mengder hormon nok.
3 # Hvorfor må signalstoffer brytes ned eller fjernes etterpå? # Ellers fortsetter cellen å reagere # Ellers blir de til gift|Ellers slutter reseptoren å finnes|De tar for stor plass i blodet # Et signal må kunne slås av. I synapsen skjer det med enzymer eller pumper som suger stoffet tilbake.
3 # En medisin blokkerer reseptoren for adrenalin i hjertet. Hva skjer? # Pulsen øker mindre ved stress # Pulsen øker mer ved stress|Adrenalin lages ikke lenger|Hjertet får flere celler # Betablokkere legger seg i reseptoren uten å slå den på. Adrenalinet finnes, men slipper ikke til.
4 # En person lager nok insulin, men cellene svarer dårlig. Hva er en sannsynlig årsak? # Reseptorene eller signalkjeden virker dårligere # Insulinet blir til glukose|Personen mangler blodårer|Cellene har fått cellevegg # Dette kalles insulinresistens og er vanlig ved diabetes type 2.
4 # Kolerabakterien låser en signalkjede i tarmcellene i «på»-stilling, så de pumper ut klorid hele tiden. Hva blir følgen? # Vann følger etter, og personen får kraftig diaré # Tarmen blir helt tørr|Blodtrykket stiger kraftig|Cellene deler seg uten stopp # Vannet følger ionene ved osmose. Behandlingen er vann med salt og sukker, og det redder de fleste.
4 # En person har XY-kromosomer og lager testosteron, men kroppen har utviklet seg som hos de fleste jenter. Hva kan forklare det? # Reseptoren for testosteron virker ikke # Testosteronet blir laget i hypofysen|Personen mangler Y-kromosomet|Cellene lager for mange reseptorer # Uten virksom reseptor får cellene aldri beskjeden. Hormonet kan finnes i store mengder uten virkning.
5 # Cellene A og B får det samme hormonet. Bare A reagerer. Når genet for en reseptor settes inn i B, reagerer også B. Hva viser forsøket? # B manglet reseptoren # B manglet hormonet|A har et annet DNA enn B i alle gener|Hormonet virker bare på gener # Den eneste endringen var reseptoren. Resten av signalveien i B virket altså.
5 # Et stoff ligner et hormon og fester seg til reseptoren, men setter ikke i gang noe. Hva vil det gjøre? # Hindre det ekte hormonet i å virke # Gi dobbel virkning|Ødelegge blodcellene|Lage flere reseptorer med en gang # Et slikt stoff kalles en antagonist. Mange medisiner virker slik.
5 # I et forsøk stoppes åpne forbindelser mellom hjerteceller. Hva venter du å se? # Cellene slår hver for seg, uten felles takt # Cellene slår kraftigere sammen|Cellene deler seg|Cellene blir nerveceller # Uten ionestrøm mellom cellene spres ikke signalet. Hver celle kan fortsatt slå i sin egen rytme.
34 # Hva kan endre hvor sterkt en celle svarer på et signal? # Antall reseptorer|Mengden signalstoff|Hvor lenge stoffet blir værende # Hvor stor cellekjernen er|Hvor langt cellen er fra hjernen # Cellene kan lage flere eller færre reseptorer. Slik blir de mer eller mindre følsomme.`,
  P: `1 # Et hormon virker bare på celler med riktig reseptor. # Et hormon virker likt på alle celler i kroppen.
12 # Nervesignaler er raskere enn hormoner. # Hormoner er raskere enn nervesignaler.
2 # Vannløselige hormoner har reseptor på utsiden av cellen. # Vannløselige hormoner går rett gjennom membranen.
3 # En celle kan bli mindre følsom ved å fjerne reseptorer. # Antallet reseptorer er fast gjennom hele livet.
3 # Celler kan sende signaler til seg selv og naboene. # Bare nerveceller kan sende signaler.
4 # Blodtypene A og B skyldes ulike sukkerkjeder på membranen. # Blodtypene A og B skyldes ulik form på cellekjernen.`,
  B: `1 # reseptor # protein som tar imot et bestemt signalstoff # reseptorer|reseptoren
1 # målcelle # celle som har reseptor for et signalstoff # målceller
1 # hormon # signalstoff som fraktes med blodet # hormoner
2 # signalstoff # molekyl som overfører en beskjed mellom celler # signalmolekyl|signalstoffer
2 # signalkjede # rekke av proteiner som fører beskjeden videre inne i cellen # signalvei
3 # forsterkning # ett signalmolekyl får mange molekyler inne i cellen til å reagere # signalforsterkning
3 # tette forbindelser # tetter rommet mellom celler så ingenting lekker # tett forbindelse
3 # åpne forbindelser # små kanaler som gjør at ioner går rett mellom naboceller # åpen forbindelse|gap junction
4 # antagonist # stoff som fester seg til reseptoren uten å slå den på, og hindrer andre # =
4 # plasmodesmer # kanaler gjennom celleveggen hos planter # plasmodesme`,
  D: `123 # cellemembran # signal # beskjeden som kommer fra en annen celle
123 # cellemembran # reseptor # proteinet som signalstoffet fester seg til
123 # cellemembran # kjede # kjennemerket som forteller immunforsvaret hvem cellen er
23 # cellemembran # hale # delen som hindrer vannløselige signalstoffer i å slippe gjennom
23 # cellemembran # kanal # proteinet som ioner kan strømme gjennom`,
  R: `12 # Insulin virker på en muskelcelle. Sett hendelsene i rekkefølge. # Bukspyttkjertelen slipper ut insulin|Insulin følger blodet|Insulin fester seg til reseptoren|Signalkjeden i cellen settes i gang|Flere glukosebærere flyttes til membranen|Cellen tar opp mer glukose # Beskjeden må fram og mottas før cellen kan svare.
34 # Et steroidhormon virker på en celle. Sett hendelsene i rekkefølge. # Hormonet går gjennom membranen|Det binder reseptoren inne i cellen|Reseptoren fester seg til DNA|Et gen blir lest av|Cellen lager et nytt protein # Fordi nye proteiner må lages, tar virkningen lenger tid.`,
  A: `12 # Koble forbindelsen til oppgaven. # tette forbindelser = hindrer lekkasje mellom cellene|desmosomer = holder cellene fast i hverandre|åpne forbindelser = slipper ioner rett fra celle til celle|plasmodesmer = kanaler mellom planteceller
23 # Koble signalet til målcellene. # insulin = muskel- og fettceller|ADH = celler i samlerørene i nyrene|TSH fra hypofysen = celler i skjoldbruskkjertelen|acetylkolin fra en motorisk nerve = skjelettmuskelceller|adrenalin = blant annet hjertemuskelceller`,
  Y: `23 # Insulin er et protein og kan ikke gå gjennom [membranen|blodet|kjernen]. Derfor sitter [reseptoren|genet|mitokondriet] på utsiden av cellen. Beskjeden føres videre av en [signalkjede|cellevegg|næringskjede]. # Selve insulinet blir utenfor.
45 # Når en celle får svært mye signalstoff over lang tid, lager den ofte [færre|flere|større] reseptorer. Da blir den [mindre|mer|like] følsom, og det trengs [mer|mindre|ikke noe] stoff for samme virkning. # Dette kalles toleranse eller nedregulering, og er en del av forklaringen på avhengighet av rusmidler.`,
  S: [{ g: "234", sp: "Sorter signalstoffene etter hvor reseptoren sitter.", k: ["Utenpå cellen", "Inne i cellen"], t: `0 # insulin # et protein som ikke slipper gjennom membranen
0 # adrenalin # vannløselig
0 # glukagon # et peptidhormon
0 # acetylkolin # virker i synapsen, på utsiden
0 # veksthormon # et proteinhormon
1 # testosteron # et steroid, fettløselig
1 # østradiol # et steroid, fettløselig
1 # kortisol # et steroid, fettløselig
1 # progesteron # et steroid, fettløselig`, hint: "Proteiner og ladde stoffer blir utenfor. Steroider løser seg i fettlaget." }, { g: "345", sp: "Sorter: hvordan når signalet fram?", k: ["Med blodet", "Over en synapse", "Til naboceller"], t: `0 # kortisol fra binyrene til leveren # hormon
0 # FSH fra hypofysen til eggstokkene # hormon
0 # erytropoietin fra nyrene til beinmargen # hormon
1 # acetylkolin til en leggmuskel # signalstoff i en synapse
1 # dopamin mellom to hjerneceller # signalstoff i en synapse
2 # histamin rundt et myggstikk # lokalt signalstoff
2 # ioner mellom hjertemuskelceller # går gjennom åpne forbindelser` }],
  K: [[() => F.tabell([["Celletype", "Reseptor for X", "Svar på X"], ["lever", "mange", "slipper ut glukose"], ["hjerte", "mange", "slår raskere"], ["hud", "få", "nesten ingenting"], ["rød blodcelle", "ingen", "ingenting"]]), "Hormon X tilsettes fire celletyper.", `12 # Hvorfor svarer ikke de røde blodcellene? # De har ingen reseptor for X # De er for store|X kommer ikke ut i blodet|De får for lite glukose # Uten reseptor kan ikke beskjeden mottas.
23 # Hvilket hormon kan X være? # Adrenalin # Insulin|Testosteron|ADH # Adrenalin øker pulsen og får leveren til å slippe ut glukose. Insulin gjør det motsatte i leveren.
45 # Hud og hjerte får like mye X. Hvordan kan huden gjøres mer følsom? # Ved at cellene lager flere reseptorer # Ved at blodet får mer oksygen|Ved at hudcellene blir flatere|Ved at X blir brutt ned raskere # Antall reseptorer påvirker hvor sterkt svaret blir.`], [() => kurver([["hormon alene", [[0, 0], [1, 40], [2, 65], [4, 88], [8, 97], [10, 98]], "bla"], ["med stoff B", [[0, 0], [1, 12], [2, 24], [4, 48], [8, 76], [10, 83]], "rod", [6.3, 48, "start"]]], { y: "svar i cellen (% av største)", x: "hormon (relativ konsentrasjon)" }), "Grafen viser hvor sterkt en celle svarer på et hormon (x: konsentrasjon), med og uten stoff B.", `34 # Hva gjør stoff B? # Det gjør at hormonet virker dårligere # Det virker som et sterkere hormon|Det fjerner alt hormonet|Det dreper cellene # Kurven med stoff B ligger under ved alle konsentrasjoner.
5 # Med mye hormon nærmer kurvene seg hverandre. Hva passer best? # B og hormonet konkurrerer om samme reseptor # B ødelegger reseptoren for godt|B lager nye reseptorer|Hormonet blir brutt ned av B # Når det er svært mye hormon, vinner det kampen om plassene. Var reseptorene ødelagt, ville toppen blitt lavere uansett hvor mye hormon du tilsatte.
45 # Hvorfor flater kurven for hormonet alene ut? # Alle reseptorene er opptatt # Cellen har gått tom for DNA|Hormonet blir til glukose|Målingen er slutt # Når alle reseptorene er i bruk, hjelper det ikke med mer hormon.`]],
  X: [["345", 1.6, r => { const f = r.av([10, 20, 50, 100]), l = r.av([2, 3]), sv = f ** l; return regne(`I en signalkjede aktiverer hvert molekyl ${f} molekyler i neste ledd.\n\nHvor mange molekyler er aktive etter ${l} ledd, når det starter med ett?`, sv, `$${Array(l).fill(f).join(" \\cdot ")} = ${tall(sv)}$ molekyler. Slik blir et svakt signal forsterket.`, { enhet: "molekyler", hint: "Gang med det samme tallet én gang for hvert ledd." }); }], ["234", 1.6, r => { const l = [["nervesignal i en motorisk nerve", 100, 1, "10 ms", "0,01 s"], ["nervesignal i en smertetråd uten myelin", 1, 1, "1 s", "1 s"], ["nervesignal i en motorisk nerve", 50, 1, "20 ms", "0,02 s"]], [hva, v, m, ms] = r.av(l), s = r.av([.5, 1, 1.5, 2]); return regne(`Et ${hva} går ${v} meter per sekund.\n\nHvor mange millisekunder bruker det på ${tall(s)} m?`, s / v * 1000, `$t = \\frac{${tall(s)}\\text{ m}}{${v}\\text{ m/s}} = ${tall(s / v)}\\text{ s} = ${tall(s / v * 1000)}\\text{ ms}$. Et hormon bruker ofte mange sekunder på samme strekning.`, { enhet: "ms", hint: "Tid er strekning delt på fart. 1 s = 1000 ms." }); }]],
  rask: `Tar imot signal # reseptor # ribosom|kanal|enzym
Signal med blodet # hormon # nerveimpuls|enzym|antistoff
Raskeste signal # nerve # hormon|lymfe|blod
Tetter mellom celler # tett forbindelse # åpen forbindelse|kanal|synapse
Kanal mellom planteceller # plasmodesme # desmosom|spalteåpning|synapse
Insulinreseptoren sitter # utenpå cellen # i kjernen|i mitokondriet|i blodet
Går gjennom membranen # kortisol # insulin|glukagon|veksthormon
Blokkerer reseptoren # antagonist # hormon|enzym|antigen
Hjertet i takt # åpne forbindelser # tette forbindelser|desmosomer|cellevegger
Uten reseptor # ingen virkning # dobbel virkning|treg virkning|omvendt virkning`
});

/* ============================== CELLEDELING ============================== */
// Kromosomtall i kroppsceller (2n)
const TOTALL = [["menneske", 46], ["hund", 78], ["katt", 38], ["hest", 64], ["ku", 60], ["sau", 54], ["gris", 38], ["rein", 70], ["bananflue", 8], ["erteplante", 14], ["løk", 16], ["hengebjørk", 28]];
const FASER = [["interfase", 0, "DNA-et blir kopiert, og cellen vokser"], ["profase", 1, "kromosomene pakkes tett og blir synlige"], ["metafase", 3, "kromosomene står på rekke i midten"], ["anafase", 4, "kromatidene trekkes fra hverandre"], ["telofase", 5, "to nye kjerner blir laget"]];
bio({
  id: "bi1-celledeling", navn: "Cellesyklus og mitose", ikon: "➗", om: "Hvordan én celle blir til to like, og hva som styrer når det skjer.", tips: "Hvor i syklusen er cellen, og er DNA-et kopiert?",
  forklar: () => [
    { t: "Du får et skrubbsår, og etter en uke er huden hel. Nye celler har kommet fra gamle. Vanlig celledeling, **mitose**, gir to celler med **akkurat det samme arvestoffet**. Den brukes til vekst og reparasjon, og hos noen arter til kloning, som når en jordbærplante sender ut utløpere.", f: F.bilde("celledod", { navn: ["frisk", "ny"], alt: "Vev der gamle celler blir erstattet med nye" }) },
    { t: "Livet til en celle går i en ring, **cellesyklusen**. Trykk på delene. Mesteparten av tiden er cellen i **interfasen**: Den vokser (G1), kopierer DNA-et (S) og gjør seg klar (G2). Selve delingen (M) tar bare rundt en time av et døgn.", f: F.bilde("cellesyklus", { utforsk: true }) },
    { t: "I S-fasen blir hvert kromosom kopiert. Kopiene heter **søsterkromatider** og henger sammen i **sentromeret**. Et kromosom regnes fortsatt som **ett** så lenge de henger sammen. Et menneske i G2 har altså 46 kromosomer, men 92 kromatider.", f: F.bilde("kromosom", { navn: ["kromatid", "sentromer", "telomer", "dna"] }) },
    { t: "Dra i glideren og følg fasene. **Profase**: kromosomene pakkes. **Metafase**: på rekke i midten. **Anafase**: kromatidene dras fra hverandre. **Telofase**: nye kjerner. Til slutt deler cytoplasmaet seg (**cytokinese**). Hvorfor pakkes DNA-et tett? Lange, løse tråder ville floket seg og røket.", f: F.sim("celledeling", { p: 0 }) },
    { t: "Slik kjenner du igjen fasene i mikroskopet. Huskeregel: **P**akke, **M**idten, **A**vstand, **T**o kjerner. Planteceller kan ikke snøre seg av på grunn av celleveggen. De bygger i stedet en ny vegg i midten.", f: F.bilde("mitose", { navn: true }) },
    { t: "Celler deler seg ikke når de vil. **Vekstfaktorer** gir beskjed utenfra, og ved **kontrollpunktene** sjekker cellen: Er DNA-et helt? Er alt kopiert? Er alle kromosomene festet til spindelen? Proteiner som **p53** kan stoppe syklusen så skader kan repareres, eller sende cellen i programmert celledød (**apoptose**).", f: F.flyt(["G1-kontroll: stor nok? DNA helt? Vekstsignal?", "G2-kontroll: er alt DNA kopiert riktig?", "Spindelkontroll: er alle kromosomer festet?", "Feil som ikke kan rettes: apoptose"], { farger: ["bla", "lilla", "oransje", "rod"] }) },
    { t: "Ikke alle celler deler seg like ofte. Tarmens overflate fornyes på noen få dager, røde blodceller lever i rundt 120 dager, og de fleste nervecellene går ut av syklusen, i **G0**. **Stamceller** beholder evnen til å dele seg og lager nye spesialiserte celler.", f: F.bilde("stamceller", { navn: ["stam", "ny", "blod", "hud"] }) },
    { t: "**Vanlig feil:** å tro at DNA-et kopieres i profasen, eller at kromosomtallet halveres i mitosen. Kopieringen skjer i S-fasen, og de to nye cellene har like mange kromosomer som den første. **Husk:** 46 blir til 46 og 46.", f: F.flyt(["G1: 46 kromosomer, 46 kromatider", "S: DNA-et kopieres", "G2: 46 kromosomer, 92 kromatider", "Mitose: kromatidene skilles", "To celler med 46 kromosomer hver"], { farger: ["bla", "gronn", "lilla", "oransje", "turkis"] }) }
  ],
  Q: `1 # Hva blir resultatet av mitose? # To celler med likt arvestoff # Fire celler med halvt arvestoff ~ Det er resultatet av meiose.|To celler med halvt arvestoff|Én celle med dobbelt arvestoff # Mitosen gir to genetisk like celler, som ved vekst og reparasjon.
1 # Når blir DNA-et kopiert? # I S-fasen # I profasen ~ I profasen pakkes DNA-et. Da er det alt kopiert.|I anafasen|I G0 # S står for syntese. Kopieringen må være ferdig før mitosen starter.
1 # Hva heter stedet der to søsterkromatider henger sammen? # Sentromeret # Telomeret|Sentriolen|Kjernelegemet # Telomerene er endene. Sentromeret er der kromatidene er festet i hverandre. #  # kromosom ? sentromer
1 # Hvor mange kromosomer er det i en vanlig hudcelle hos et menneske? # 46 # 23|92|44 # Hudceller er diploide: 23 fra mor og 23 fra far.
1 # Hva kalles den delen av syklusen der cellen vokser og kopierer DNA? # Interfasen # Metafasen|Cytokinesen|Telofasen # Interfasen består av G1, S og G2, og er den klart lengste delen.
2 # I hvilken fase er kromosomene lettest å telle? # Metafasen # Interfasen|S-fasen|G1 # Da er de tett pakket og står samlet på rekke. Karyotyper lages av celler som er stoppet her.
2 # Hvorfor blir de to nye cellene genetisk like? # Hver får én kromatid fra hvert kromosom # Halvparten av kromosomene går til hver|Cellene bytter gener etterpå|Alt DNA-et blir i den ene # Kromatidene er kopier av hverandre. Når de skilles, får begge cellene full oppskrift.
2 # Hva skiller cytokinesen hos planter fra den hos dyr? # Planter bygger en ny vegg i midten # Planter snører seg av|Planter kopierer ikke DNA|Planter hopper over anafasen # Den stive celleveggen kan ikke snøres sammen. En celleplate vokser fram fra midten.
2 # Hvor i en løkrot finner du flest celler i mitose? # Rett bak rottuppen # Øverst ved løken|I rothårene|I de døde cellene ytterst # Der ligger vekstsonen. Det er derfor rottupper brukes når elever skal se på mitose.
2 # Hva er en stamcelle? # En celle som kan dele seg og bli til flere celletyper # En celle som bare finnes hos fostre|En celle uten DNA|En kjønnscelle # Når en stamcelle deler seg, kan den ene bli en ny stamcelle og den andre bli spesialisert.
3 # Hvorfor stopper mange kreftmedisiner som ødelegger spindeltrådene, også hårveksten? # Hårceller deler seg ofte # Hår består av spindeltråder|Medisinen løser opp keratin|Hårceller mangler DNA # Medisinen rammer alle celler som deler seg raskt. Det gjelder også celler i beinmarg og tarm.
3 # En celle har skadet DNA i G1. Hva er den normale reaksjonen? # Syklusen stopper så skaden kan repareres # Cellen skynder seg gjennom S|DNA-et skilles ut i blodet|Cellen halverer kromosomtallet # Kontrollpunktet i G1 hindrer at feilen kopieres. Kan den ikke repareres, dør cellen.
3 # Hvorfor er det viktig at alle kromosomene er festet til spindelen før anafasen? # Ellers kan en celle få feil antall kromosomer # Ellers blir cellen for tung|Ellers kopieres DNA-et to ganger|Ellers går kromosomene ut av cellen # Et kromosom som ikke er festet, blir tilfeldig liggende igjen i den ene cellen.
3 # Hva er forskjellen på apoptose og nekrose? # Apoptose er en ordnet prosess, nekrose skyldes skade # Apoptose skjer bare hos planter|Nekrose er en form for celledeling|Det er to ord for nøyaktig det samme # Ved apoptose pakkes cellen i biter uten å lekke. Ved nekrose sprekker cellen, og det blir betennelse.
3 # Hva skjer med telomerene hver gang en vanlig kroppscelle deler seg? # De blir litt kortere # De blir dobbelt så lange|De blir byttet ut med plasmider|Ingenting # Endene kan ikke kopieres helt ut. Korte telomerer er ett av signalene om at cellen skal slutte å dele seg.
4 # Hudceller i en skål deler seg til de dekker bunnen, og stopper så. Hva viser det? # Kontakt med naboceller kan stoppe delingen # Cellene har gått tom for DNA|Skålen er giftig|Alle cellene er døde # Dette kalles kontakthemming. Kreftceller mangler ofte denne bremsen og vokser i flere lag.
4 # Et stoff hindrer at spindeltrådene blir laget. I hvilken fase hoper cellene seg opp? # Metafasen # S-fasen|G1|Telofasen # Kromosomene er pakket, men kan ikke skilles. Spindelkontrollen holder cellen igjen. Cellene kommer ikke videre til anafase.
4 # Hvorfor kan en salamander bygge opp igjen en hale, mens du ikke kan lage en ny finger? # Salamanderens celler kan bli delingsdyktige igjen # Salamandere har ikke celler med kjerne|Mennesker har ingen stamceller|Halen har ikke DNA # Hos salamanderen dannes en gruppe celler som deler seg og bygger nytt vev. Hos oss blir såret lukket med arrvev.
4 # Hva skjer hvis p53 ikke virker i en celle? # Celler med skadet DNA kan fortsette å dele seg # Cellen slutter å lage ATP|DNA-et kan ikke lenger bli kopiert|Cellen blir en kjønnscelle # p53 er en viktig brems. Genet er ødelagt i omtrent halvparten av alle kreftsvulster.
5 # I en celle måles DNA-mengden til 6 pg i G1. Hva blir den i G2 og i hver dattercelle? # 12 pg i G2 og 6 pg i hver dattercelle # 6 pg i G2 og 3 pg i hver dattercelle|12 pg i G2 og 12 pg i hver dattercelle|24 pg i G2 og 6 pg i hver dattercelle # DNA-et dobles i S-fasen og fordeles likt i mitosen.
5 # Celler merkes med et stoff som bare bygges inn i nytt DNA. Etter ti minutter er 30 % av cellene merket. Hva forteller det? # Andelen som var i S-fasen # Andelen som var i mitose|Andelen som er døde|Hvor mange kromosomer de har # Bare celler som kopierer DNA akkurat da, tar opp stoffet.
35 # Hva kan få en celle til å slutte å dele seg? # Skade på DNA-et|Mangel på vekstfaktorer|Kontakt med naboceller # Mer næring enn før|At den har for mange ribosomer # Signaler utenfra og kontrollpunkter inni avgjør om syklusen går videre.`,
  P: `1 # Kromosomtallet er det samme før og etter mitose. # Kromosomtallet blir halvert i mitosen.
1 # DNA-et kopieres før mitosen begynner. # DNA-et kopieres i metafasen.
2 # Interfasen er en aktiv fase der cellen arbeider og vokser. # Interfasen er en hvilefase der ingenting skjer.
2 # Et kromosom med to søsterkromatider regnes som ett kromosom. # Et kromosom med to søsterkromatider regnes som to kromosomer.
3 # Programmert celledød er nødvendig for normal utvikling. # Programmert celledød er alltid et tegn på sykdom.
3 # Fingrene til et foster skilles fordi celler mellom dem dør på en ordnet måte. # Fingrene til et foster skilles fordi cellene mellom dem deler seg raskere enn de andre.
4 # Ulike celler har svært ulik lengde på syklusen. # Alle celler i kroppen deler seg én gang i døgnet.`,
  B: `1 # mitose # deling av kjernen som gir to kjerner med samme arvestoff # =
1 # cellesyklus # løpet fra en celle blir til, og til den deler seg # cellesyklusen
1 # sentromer # stedet der søsterkromatidene henger sammen # sentromeret
2 # søsterkromatider # de to like kopiene av et kromosom etter S-fasen # kromatider|søsterkromatid
2 # cytokinese # delingen av cytoplasmaet # =
2 # spindeltråder # tråder av protein som trekker kromatidene fra hverandre # spindel|spindelen
3 # apoptose # programmert og ordnet celledød # =
3 # kontrollpunkt # sted i syklusen der cellen sjekker om det er trygt å gå videre # kontrollpunkter
3 # diploid # celle med to sett kromosomer, ett fra mor og ett fra far # diploide
4 # vekstfaktor # signalstoff som får celler til å gå videre i syklusen # vekstfaktorer
4 # telomer # enden på et kromosom, som blir litt kortere for hver deling # telomerer|telomeret`,
  D: `12 # mitose # profase # fasen der kromosomene blir synlige
12 # mitose # metafase # fasen der kromosomene står på rekke
12 # mitose # anafase # fasen der kromatidene trekkes fra hverandre
12 # mitose # telofase # fasen der to nye kjerner blir laget
12 # mitose # interfase # cellen som kopierer DNA før delingen
123 # cellesyklus # s # delen av syklusen der DNA-et kopieres
123 # cellesyklus # g1 # delen der cellen vokser rett etter en deling
123 # cellesyklus # m # delen der kjernen deler seg
234 # cellesyklus # g0 # plassen til celler som har sluttet å dele seg
23 # cellesyklus # g2 # delen der cellen gjør en siste sjekk før delingen
12 # kromosom # sentromer # stedet der kromatidene henger sammen
23 # kromosom # telomer # den beskyttende enden på kromosomet
23 # kromosom # histon # proteinene som DNA-et er surret rundt
23 # kromosom # gen # biten av DNA med oppskriften på et protein`,
  R: `12 # Sett fasene i rekkefølge. # interfase|profase|metafase|anafase|telofase|cytokinese # Pakke, midten, avstand, to kjerner. Til slutt deler cytoplasmaet seg.
23 # Sett delene av cellesyklusen i rekkefølge, fra rett etter en deling. # G1|S|G2|mitose|cytokinese # Cellen vokser, kopierer DNA, sjekker, deler kjernen og så hele cellen.
34 # Sett hendelsene i rekkefølge når DNA-et i en celle blir skadet av UV-stråling. # Skaden oppdages|p53 blir aktivert|Syklusen stopper|Reparasjonsenzymer retter skaden|Syklusen går videre # Hadde skaden vært for stor, ville cellen i stedet gått i apoptose.`,
  A: `12 # Koble fasen til det som skjer. # profase = kromosomene blir synlige|metafase = kromosomene står på rekke|anafase = kromatidene skilles|telofase = to nye kjerner dannes|S-fase = DNA-et kopieres
34 # Koble feilen til følgen. # spindelen virker ikke = kromosomene kan ikke skilles|p53 er ødelagt = skadet DNA blir kopiert videre|DNA-kopieringen stopper = cellen blir stående i S-fasen|cytokinesen uteblir = én celle får to kjerner`,
  Y: `23 # Etter S-fasen har en menneskecelle [46|92|23] kromosomer og [92|46|23] kromatider. Etter mitosen har hver nye celle [46|92|23] kromosomer. # Kromatidene regnes som egne kromosomer først når de er skilt i anafasen.
45 # Cellene i en skål får et stoff som hindrer spindelen. Etter en dag er andelen celler i mitose [høyere|lavere|null], fordi cellene [stopper|skynder seg gjennom|hopper over] denne fasen. # Cellene kommer inn i mitosen, men ikke ut igjen.`,
  S: [{ g: "123", sp: "Sorter hendelsene.", k: ["Interfase", "Mitose"], t: `0 # DNA-et blir kopiert # skjer i S-fasen
0 # cellen vokser og lager proteiner # skjer mest i G1
0 # cellen sjekker det kopierte DNA-et # skjer i G2
0 # DNA-et ligger løst i kjernen # genene kan leses
1 # kromosomene står på rekke # metafase
1 # kromatidene dras til hver sin side # anafase
1 # kjernemembranen blir borte # tidlig i mitosen
1 # to nye kjernemembraner blir laget # telofase` }, { g: "345", sp: "Sorter: vil dette få flere eller færre celler til å dele seg?", k: ["Flere delinger", "Færre delinger"], t: `0 # vekstfaktorer fra blodplatene i et sår # gir signal om reparasjon
0 # et gen for en brems i syklusen er ødelagt # kontrollen svikter
0 # en vekstfaktorreseptor er låst i «på» # signalet stopper aldri
1 # p53 blir aktivert # syklusen stoppes
1 # cellene ligger tett i tett # kontakthemming
1 # spindeltrådene blir ødelagt # delingen kan ikke fullføres
1 # cellen går inn i G0 # den forlater syklusen` }],
  K: [[() => F.tabell([["Fase", "Antall celler"], ["interfase", "360"], ["profase", "24"], ["metafase", "6"], ["anafase", "4"], ["telofase", "6"]]), "En elev teller 400 celler i en løkrot. Syklusen tar 20 timer.", `23 # Hvor stor andel av cellene er i mitose? # 10 % # 40 %|90 %|24 % # 24 + 6 + 4 + 6 = 40 celler. 40 av 400 er 10 %.
34 # Omtrent hvor lang tid tar mitosen i disse cellene? # 2 timer # 20 timer|10 timer|24 minutter # Andelen celler i en fase svarer til andelen av tiden. 10 % av 20 timer er 2 timer.
34 # Hvilken del av mitosen tar trolig lengst tid? # Profasen # Metafasen|Anafasen|Telofasen # Den fasen flest celler er i, varer lengst.
5 # Eleven telte bare celler i vekstsonen. Hvorfor kan ikke tallet brukes om hele planten? # De fleste cellene andre steder deler seg ikke # Andre celler har ikke kjerne|Løk har bare røtter|Interfasen finnes bare i røtter # Utvalget er ikke representativt for hele planten.`], [() => F.graf({ x: [0, 24], y: [0, 14], steg: 4, stegY: 2, h: 220, xnavn: "timer", ynavn: "pg DNA", linje: [[0, 6, 8, 6], [8, 6, 15, 12], [15, 12, 21, 12], [21, 12, 21, 6], [21, 6, 24, 6]].map(([x1, y1, x2, y2]) => ({ x1, y1, x2, y2, farge: "bla", b: 4 })) }), "Grafen viser mengden DNA i én celle gjennom et døgn.", `23 # Når blir DNA-et kopiert? # Mellom 8 og 15 timer # Mellom 0 og 8 timer|Mellom 15 og 21 timer|Ved 21 timer # DNA-mengden stiger fra 6 til 12 pg. Det er S-fasen.
34 # Hva skjer ved 21 timer? # Cellen deler seg i to # DNA-et blir ødelagt|Cellen går inn i S-fasen|Cellen slår seg sammen med en annen # Mengden per celle halveres når den fordeles på to celler.
45 # Hvordan ville grafen sett ut for en nervecelle i G0? # En flat linje på 6 pg # En flat linje på 12 pg|En linje som stiger hele tiden|En linje som faller til null # Den kopierer ikke DNA og deler seg ikke.`]],
  X: [["12", 2, (r, n) => { const [navn, p, om] = r.av(FASER.filter(x => x[0] !== "interfase")); return { type: "sim", sp: `Dra i glideren til cellen er i ${n < 2 ? navn + "n" : "den fasen der " + om}.`, sim: "celledeling", start: { p: navn === "telofase" ? 1.6 : 6 }, maal: { p: navn === "telofase" ? [4.5, 5.49] : [p - .5, p + .49] }, riktige: { p }, ...(n > 1 ? { avlesning: false } : {}), hint: "Se på kromosomene. Er de samlet, på rekke, på vei fra hverandre eller i to kjerner?", losning: `${stor(navn)}n er fasen der ${om}.` }; }],
    ["12", 2, r => { const [, p, om] = r.av([FASER[1], FASER[2], FASER[3], FASER[4]]), k = { 1: "profase", 3: "metafase", 4: "anafase", 5: "telofase" }[p]; return { type: "valg", sp: "Hvilken fase i mitosen er dette?", fig: F.bilde("mitose", { lys: [k], alt: "Tegning av fasene i mitosen, der én fase er framhevet" }), valg: ["Profase", "Metafase", "Anafase", "Telofase"], svar: stor(k), hint: "Hvor er kromosomene, og er kromatidene skilt?", losning: `I ${k}n er det slik at ${om}.` }; }],
    ["23", 2, r => { const [navn, k] = r.av(TOTALL), q = r.hel(0, 2); return q === 0 ? regne(`Kroppscellene hos ${navn} har ${k} kromosomer.\n\nHvor mange kromatider er det i en celle i G2?`, 2 * k, `Etter S-fasen har hvert kromosom to kromatider: $2 \\cdot ${k} = ${2 * k}$.`, { enhet: "kromatider", hint: "I G2 er DNA-et kopiert." }) : q === 1 ? regne(`Kroppscellene hos ${navn} har ${k} kromosomer.\n\nHvor mange kromosomer har hver av cellene etter en mitose?`, k, `Mitosen gir to celler med samme kromosomtall: ${k} i hver.`, { enhet: "kromosomer", hint: "Mitosen kopierer arvestoffet før det fordeles.", hvis: { [k / 2]: "Det er resultatet av meiose, der tallet blir halvert." } }) : regne(`Kroppscellene hos ${navn} har ${k} kromosomer.\n\nHvor mange kromosomer kom fra eggcellen?`, k / 2, `Halvparten av kromosomene kommer fra hver av foreldrene: $\\frac{${k}}{2} = ${k / 2}$.`, { enhet: "kromosomer" }); }],
    ["345", 2.5, r => { const N = r.av([200, 300, 400, 500, 800]), p = r.av([4, 5, 6, 8, 10, 12, 15]), m = Math.round(N * p / 100), T0 = r.av([12, 16, 20, 24, 30]); return r.sjanse(.5) ? regne(`I en vevsprøve er ${m} av ${N} celler i mitose.\n\nHva er mitoseindeksen (andelen i mitose) i prosent?`, p, `$\\frac{${m}}{${N}} \\cdot 100\\,\\% = ${p}\\,\\%$. En høy mitoseindeks betyr at vevet vokser raskt.`, { enhet: "%" }) : regne(`Cellesyklusen tar ${T0} timer, og ${p} % av cellene er i mitose.\n\nOmtrent hvor mange minutter varer mitosen?`, avr(T0 * 60 * p / 100, 1), `$${T0} \\cdot 60 \\cdot ${tall(p / 100)} = ${tall(avr(T0 * 60 * p / 100, 1))}$ minutter.`, { enhet: "minutter", tol: .5, hint: "Andelen celler i en fase er omtrent lik andelen av tiden." }); }],
    ["345", 1.6, r => { const d = r.hel(3, 8), t = r.av([12, 20, 24]), a = r.av([1, 5, 10, 100]); return regne(`${a === 1 ? "Én celle deler" : `${a} celler deler`} seg hver ${t}. time.\n\nHvor mange celler er det etter ${d * t} timer, hvis ingen dør?`, a * 2 ** d, [{ t: `Antall delinger: $\\frac{${d * t}}{${t}} = ${d}$.` }, { t: `Antallet dobles hver gang: $${a} \\cdot 2^{${d}} = ${tall(a * 2 ** d)}$.` }], { enhet: "celler", hint: "Finn først hvor mange ganger cellene rekker å dele seg." }); }]],
  rask: `DNA kopieres i # S-fasen # G1|profasen|G0
På rekke i midten # metafase # anafase|profase|telofase
Kromatidene skilles # anafase # metafase|telofase|interfase
To nye kjerner # telofase # profase|metafase|anafase
Kromosomene pakkes # profase # telofase|anafase|G1
Deler seg ikke mer # G0 # G1|G2|S
Programmert celledød # apoptose # mitose|osmose|nekrose
Enden på kromosomet # telomer # sentromer|histon|allel
Én celle, tre delinger # 8 celler # 6 celler|3 celler|9 celler
Kromatider i G2 hos oss # 92 # 46|23|184
Kromosomer etter mitose # 46 # 23|92|44
Deler cytoplasmaet # cytokinese # mitose|syntese|apoptose`
});

/* ============================== MEIOSE ============================== */
bio({
  id: "bi1-meiose", navn: "Meiose og variasjon", ikon: "♾️", om: "Hvordan kjønnsceller blir til, og hvorfor søsken blir ulike.", tips: "Er det homologe kromosomer eller søsterkromatider som skilles?",
  forklar: () => [
    { t: "To søsken har samme foreldre, men er ulike. Grunnen ligger i **meiosen**, delingen som lager kjønnsceller. Den gir celler med **halvt** kromosomtall, og ingen av dem er like.", f: F.flyt(["Kroppscelle: 46 kromosomer (2n)", "Meiose: 23 i hver kjønnscelle (n)", "Befruktning: 23 + 23 = 46", "Zygoten deler seg med mitose"], { farger: ["bla", "oransje", "gronn", "lilla"] }) },
    { t: "Hvorfor må tallet halveres? Ellers ville det doblet seg for hver generasjon: 46, 92, 184 … En celle med to sett kromosomer er **diploid** (2n). En kjønnscelle med ett sett er **haploid** (n). Kromosomene ligger parvis i kroppscellene: ett fra mor og ett fra far. De to i et par kalles **homologe**.", f: F.bilde("karyotype", { navn: ["par", "kjonn"] }) },
    { t: "Meiosen har **to delinger**, men DNA-et kopieres bare én gang. Trykk på fasene. I den **første** delingen skilles de homologe parene. I den **andre** skilles søsterkromatidene, slik som i mitosen.", f: F.bilde("meiosefaser", { utforsk: true }) },
    { t: "Dra i glideren og bytt «vei». Kromosomene fra mor og far kan legge seg på begge sider når de står på rekke. Det er tilfeldig for hvert par og kalles **uavhengig fordeling**. Med to par er det $2^2 = 4$ mulige kombinasjoner. Med 23 par er det $2^{23}$, over 8 millioner.", f: F.sim("meiose", { p: 0 }) },
    { t: "I tillegg bytter de homologe kromosomene biter tidlig i første deling. Det heter **overkrysning**. Da får kromatidene nye kombinasjoner av **alleler** (utgaver av gener) fra mor og far. Ingen nye alleler blir laget; de gamle blir stokket om.", f: F.bilde("overkrysning", { navn: ["mor", "kryss", "allel", "ny"] }) },
    { t: "Hos menn gir hver meiose **fire sædceller**, hele livet fra puberteten. Hos kvinner starter meiosen før fødselen og stopper opp. Fra puberteten går den videre i vanligvis én eggcelle om gangen. Delingen er skjev: Én stor eggcelle får nesten alt cytoplasmaet, og de andre blir små **pollegemer** som går til grunne. Den andre delingen blir først ferdig hvis egget blir befruktet.", f: spalter([["Sædceller", "bla", ["fire like store", "små, med hale", "lages hele livet"]], ["Eggcelle", "rosa", ["én stor per meiose", "mye næring", "pollegemer går tapt"]]]) },
    { t: "Av og til skilles ikke et par som det skal. Det heter **non-disjunksjon** og gir en kjønnscelle med ett kromosom for mye eller for lite. Tre eksemplarer av kromosom 21 gir Downs syndrom. Sannsynligheten øker med alderen til moren. Mennesker med Downs syndrom er like ulike hverandre som alle andre.", f: F.bilde("karyotype", { ekstra: 21, kjonn: "XX", alt: "Karyotype med tre eksemplarer av kromosom 21" }) },
    { t: "**Vanlig feil:** å tro at begge delingene halverer tallet. Halveringen skjer i den **første**, når hele kromosomer skilles. **Husk:** Mitose gir to like celler til vekst. Meiose gir fire ulike celler til formering. Variasjon kommer av uavhengig fordeling, overkrysning, befruktning og mutasjoner.", f: F.tabell([["", "Mitose", "Meiose"], ["antall delinger", "1", "2"], ["antall celler", "2", "4"], ["kromosomtall", "likt", "halvt"], ["arvestoff", "likt", "ulikt"], ["overkrysning", "vanligvis nei", "ja"]]) }
  ],
  Q: `1 # Hvor mange celler blir det av én celle etter hele meiosen? # Fire # To ~ Det er etter mitose, eller etter bare den første delingen.|Åtte|Én # Det er to delinger etter hverandre.
1 # Hva betyr haploid? # Cellen har ett sett kromosomer # Cellen har to sett kromosomer|Cellen har ingen kromosomer|Cellen er syk # Kjønnscellene er haploide (n). Hos mennesker er det 23 kromosomer.
1 # Hvor skjer meiosen hos mennesker? # I eggstokkene og testiklene # I huden|I beinmargen|I alle organer som vokser # Meiosen lager bare kjønnsceller. Andre celler deler seg med mitose.
1 # Hva er homologe kromosomer? # Et par, ett fra mor og ett fra far # To kopier av samme kromosom ~ Det er søsterkromatider.|Kromosomene X og Y hos bakterier|To ødelagte kromosomer # De har de samme genene på samme plass, men kan ha ulike alleler.
1 # Hva heter det når homologe kromosomer bytter biter? # Overkrysning # Befruktning|Mutasjon|Cytokinese # Bitene byttes mellom et kromosom fra mor og et fra far.
2 # Når blir kromosomtallet halvert? # I første deling # I andre deling|Når DNA-et kopieres|Ved befruktningen # Da går hele kromosomer til hver sin celle. I den andre delingen skilles bare kromatidene.
2 # Hvor mange ganger kopieres DNA-et i løpet av meiosen? # Én gang, før første deling # To ganger, før hver deling|Ingen ganger|Fire ganger # Én kopiering og to delinger gir halvt kromosomtall.
2 # Hvor mange kromosomer har en sædcelle hos hund når kroppscellene har 78? # 39 # 78|156|19 # Kjønnscellen har halvparten: 78 : 2 = 39.
2 # Hva bidrar ikke til variasjon mellom søsken? # Mitosen i huden # Overkrysning|Uavhengig fordeling|Hvilken sædcelle som treffer egget # Mitosen gir like celler. De tre andre stokker om på allelene.
2 # Hvorfor er eggcellen så mye større enn sædcellen? # Den inneholder næring og cytoplasma til fosteret # Den har dobbelt så mange kromosomer|Den skal svømme lengst|Den består av mange celler # Alt fosteret trenger de første dagene, ligger i egget. Sædcellen har nesten bare arvestoff og motor.
3 # En forelder har allelene A og a på ett kromosompar. Hvor stor del av kjønnscellene får A? # Halvparten # Alle|En firedel|Ingen # De to homologe kromosomene går til hver sin celle. Derfor får halvparten A og halvparten a.
3 # Hvorfor skilles ikke søsterkromatidene i den første delingen? # Hele kromosomer trekkes til hver side # De mangler sentromer|De er alt skilt i S-fasen|De er blitt til proteiner # Spindeltrådene fester seg slik at kromatidene følger hverandre. Først i den andre delingen skilles de.
3 # Hva er fordelen med kjønnet formering når miljøet endrer seg? # Noen avkom kan passe bedre til de nye forholdene # Alle avkom blir like foreldrene|Det går raskere enn ukjønnet formering|Det krever mindre energi # Variasjon øker sjansen for at noen klarer seg. Ukjønnet formering er raskere, men gir like etterkommere.
3 # Hva er resultatet når paret med kromosom 21 ikke skilles i første deling? # Halvparten av kjønnscellene får ett for mye, halvparten ett for lite # Alle får riktig antall|Alle får to ekstra kromosomer|Cellene får ingen kromosomer # Begge kromosomene går til samme side. Den andre siden får ingen.
4 # Identiske tvillinger kommer fra samme befruktede egg. Hvorfor har de nesten likt arvestoff? # Egget ble delt med mitose etter befruktningen # Det var to like sædceller|Meiosen skjedde to ganger|Overkrysning gjorde dem like # De kommer fra én zygote. Toeggede tvillinger kommer fra to egg og to sædceller og er som andre søsken.
4 # To gener ligger svært tett på samme kromosom. Hva venter du? # De arves oftest sammen # De arves alltid hver for seg|De bytter plass hver gang|Det ene blir borte # Sjansen for en overkrysning mellom dem er liten når avstanden er kort.
4 # Et muldyr har 63 kromosomer. Hvorfor er det nesten alltid sterilt? # Kromosomene kan ikke danne par i meiosen # Det har for lite DNA til å leve|Det mangler kjønnsorganer|Mitosen virker ikke # 32 fra hesten og 31 fra eselet passer ikke sammen to og to. Da blir kjønnscellene ufullstendige.
5 # Du ser en celle med 23 kromosomer, der hvert har to kromatider. Hvor i meiosen er den? # Etter første deling # Før S-fasen|Etter andre deling|I en vanlig hudcelle # Tallet er halvert, men kromatidene er ikke skilt ennå. Det skjer i den andre delingen.
5 # Hvitveis i en skråning har svært like gener, mens blåveis like ved varierer mye. Hva er en mulig forklaring? # Hvitveisen har mest spredd seg ukjønnet med jordstengler # Blåveisen har ikke DNA|Hvitveisen får mer sol|Blåveisen deler seg bare med mitose # Ukjønnet formering gir kloner. Variasjonen hos blåveisen tyder på frøformering.
5 # En art har 2n = 6. Hvor mange ulike kombinasjoner av kromosomer kan den gi i kjønnscellene, uten overkrysning? # 8 # 6|3|64 # n = 3 par, og hvert kan legge seg på to måter: 2 · 2 · 2 = 8.
35 # Hva gir genetisk variasjon ved kjønnet formering? # Overkrysning|Uavhengig fordeling av parene|Tilfeldig befruktning # At DNA-et kopieres nøyaktig|At alle celler har cytoplasma # Allelene blir stokket om i flere trinn. Mutasjoner er kilden til helt nye alleler.`,
  P: `1 # Meiosen gir celler med halvt kromosomtall. # Meiosen gir celler med dobbelt kromosomtall.
12 # Befruktningen gjenoppretter det diploide tallet. # Befruktningen halverer kromosomtallet.
2 # I den andre delingen skilles søsterkromatidene. # I den andre delingen kopieres DNA-et på nytt.
23 # Overkrysning lager nye kombinasjoner av alleler. # Overkrysning lager alltid helt nye gener.
3 # Mutasjoner er kilden til nye alleler. # Nye alleler oppstår fordi arten trenger dem.
4 # Ukjønnet formering gir raskt mange like individer. # Ukjønnet formering gir større variasjon enn kjønnet formering.`,
  B: `1 # meiose # deling som gir fire celler med halvt kromosomtall # =
1 # haploid # celle med ett sett kromosomer # haploide
1 # diploid # celle med to sett kromosomer # diploide
2 # homologe kromosomer # et kromosompar med ett kromosom fra hver av foreldrene # homologe
2 # overkrysning # homologe kromosomer bytter biter med hverandre # overkryssing
2 # zygote # den befruktede eggcellen # zygoten
2 # allel # utgave av et gen # alleler
3 # uavhengig fordeling # det er tilfeldig hvilken side mors og fars kromosom havner på # =
3 # pollegeme # liten celle uten næring som blir til overs når eggcellen lages # pollegemer|pollegemet
4 # non-disjunksjon # kromosomer blir ikke skilt som de skal i delingen # nondisjunksjon
4 # trisomi # tre eksemplarer av ett kromosom i stedet for to # =`,
  D: `12 # meiosefaser # bytte # fasen der homologe kromosomer bytter biter
12 # meiosefaser # rekke # fasen der parene legger seg tilfeldig på rekke
123 # meiosefaser # forste # delingen der kromosomtallet blir halvert
123 # meiosefaser # andre # delingen der kromatidene skilles
12 # meiosefaser # fire # resultatet: celler som alle er ulike
23 # overkrysning # kryss # stedet der kromatidene brekker og bytter plass
23 # overkrysning # ny # kromatidene som har fått en ny blanding
23 # overkrysning # allel # en utgave av et gen`,
  R: `12 # Sett fasene i meiosen i rekkefølge. # DNA-et kopieres|Homologe kromosomer bytter biter|Parene står på rekke|Parene skilles|Søsterkromatidene skilles|Fire kjønnsceller er ferdige # Parene skilles først, kromatidene etterpå.
23 # Sett i rekkefølge, fra kjønnsceller til foster. # Meiose i foreldrene|Befruktning|Zygoten har 2n kromosomer|Mange mitoser|Cellene blir spesialiserte # Meiosen lager cellene, mitosen bygger kroppen.
34 # Sett i rekkefølge etter antall kromosomer i cellen, færrest først. # sædcelle fra bananflue (n)|kroppscelle fra bananflue (2n)|sædcelle fra menneske (n)|kroppscelle fra menneske (2n)|kroppscelle fra hund (2n) # Tallene er 4, 8, 23, 46 og 78.`,
  A: `12 # Koble cellen til kromosomtallet hos mennesker. # hudcelle i G1 = 46 med én kromatid hver|eggcelle = 23|celle etter S-fasen = 46 med to kromatider hver|rød blodcelle = 0, for den mangler kjerne
34 # Koble hendelsen til følgen. # overkrysning = nye kombinasjoner på samme kromosom|uavhengig fordeling = nye kombinasjoner av hele kromosomer|non-disjunksjon = feil antall kromosomer|befruktning = to haploide kjerner blir én diploid|mutasjon = et nytt allel kan oppstå`,
  Y: `23 # I første deling skilles [homologe kromosomer|søsterkromatider|kjønnscellene], og i andre deling skilles [søsterkromatidene|parene|cellekjernene]. DNA-et kopieres [én gang|to ganger|aldri]. # Én kopiering og to delinger gir halvt kromosomtall.
45 # Med n = 4 par blir det [16|8|4] mulige kombinasjoner i kjønnscellene. Tar vi med overkrysning, blir tallet [mye høyere|det samme|lavere]. To søsken blir derfor nesten aldri [genetisk like|genetisk ulike|i slekt]. # Hvert par kan legge seg på to måter: $2^4 = 16$. Overkrysning gir enda flere varianter.`,
  S: [{ g: "123", sp: "Sorter kjennetegnene.", sp1: "Hva passer dette til?", k: ["Bare mitose", "Bare meiose", "Begge"], t: `0 # gir to genetisk like celler # vekst og reparasjon
0 # leger et sår i huden # nye hudceller
0 # lar en polypp skyte knopper # ukjønnet formering
1 # gir fire ulike celler # to delinger
1 # har parene liggende tett sammen # homologe kromosomer finner hverandre
1 # halverer kromosomtallet # skjer i første deling
1 # lager sædceller og eggceller hos dyr # kjønnsceller er haploide
2 # DNA-et kopieres på forhånd # skjer i S-fasen
2 # spindeltråder flytter kromosomene # trengs i alle delingene
2 # søsterkromatider skilles # i mitosen og i andre deling av meiosen`, hint: "Skal cellene være like foreldrecellen, eller skal de bli kjønnsceller?" }],
  K: [[() => F.tabell([["", "Celle 1", "Celle 2", "Celle 3", "Celle 4"], ["kromosomer", "8", "4", "4", "8"], ["kromatider per kromosom", "2", "2", "1", "1"]]), "Bananfluen har 2n = 8. Fire celler er undersøkt.", `23 # Hvilken celle er en ferdig sædcelle? # Celle 3 # Celle 1|Celle 2|Celle 4 # Den har halvt kromosomtall og bare én kromatid per kromosom.
34 # Hvilken celle er mellom de to delingene i meiosen? # Celle 2 # Celle 1|Celle 3|Celle 4 # Tallet er halvert, men kromatidene henger fortsatt sammen.
45 # Hvilken celle er klar til å starte enten mitose eller meiose? # Celle 1 # Celle 2|Celle 3|Celle 4 # DNA-et er kopiert, og cellen har fortsatt to sett.`], [() => F.soyler([["20 år", .7], ["25 år", .8], ["30 år", 1.1], ["35 år", 2.9], ["40 år", 10]], { enhet: "fødsler med trisomi 21 per 1000 (omtrent)", over: true }), "Diagrammet viser sammenhengen mellom alderen til mor og sjansen for at barnet har trisomi 21.", `23 # Hva viser diagrammet? # Sjansen øker med alderen til mor # Sjansen er lik i alle aldre|Alle barn av mødre på 40 har trisomi 21|Yngre mødre har høyest sjanse # Ved 40 år er tallet rundt 10 av 1000, altså 1 %.
45 # Hva er en biologisk forklaring på sammenhengen? # Eggcellene har stått stille i meiosen i mange år # Eldre har flere kromosomer|Kromosom 21 vokser med alderen|Barnet arver alderen til moren # Forbindelsen mellom kromosomene svekkes med tiden, så de oftere skilles feil.
45 # Hvor stor er sjansen for at barnet ikke har trisomi 21 når mor er 40? # Omtrent 99 % # Omtrent 90 %|Omtrent 10 %|Omtrent 50 % # 10 av 1000 er 1 %. Høy relativ økning kan fortsatt bety liten absolutt sjanse.`]],
  X: [["12", 2.5, r => { const [navn, k] = r.av(TOTALL); return r.sjanse(.5) ? regne(`En kroppscelle hos ${navn} har ${k} kromosomer.\n\nHvor mange er det i en kjønnscelle?`, k / 2, `Meiosen halverer tallet: $\\frac{${k}}{2} = ${k / 2}$.`, { enhet: "kromosomer", hint: "Kjønnscellene er haploide.", hvis: { [k]: "Det er tallet i kroppscellene. Kjønnscellene har halvparten." } }) : regne(`En eggcelle hos ${navn} har ${k / 2} kromosomer.\n\nHvor mange har den befruktede eggcellen?`, k, `Egg og sædcelle bidrar med ${k / 2} hver: $${k / 2} + ${k / 2} = ${k}$.`, { enhet: "kromosomer" }); }],
    ["345", 2.5, r => { const n = r.hel(2, 10); return r.sjanse(.6) ? regne(`En art har n = ${n}, altså ${n} kromosompar.\n\nHvor mange ulike kombinasjoner av mors og fars kromosomer kan det bli i kjønnscellene, uten overkrysning?`, 2 ** n, `Hvert par kan legge seg på to måter: $2^{${n}} = ${tall(2 ** n)}$.`, { enhet: "kombinasjoner", hint: "Hvert par gir to muligheter, uavhengig av de andre.", hvis: { [2 * n]: `Du har lagt sammen. Mulighetene skal ganges: 2 · 2 · … (${n} ganger).` } }) : regne(`En art har 2n = ${2 * n}.\n\nHvor mange ulike kombinasjoner av mors og fars kromosomer kan det bli i kjønnscellene, uten overkrysning?`, 2 ** n, [{ t: `$2n = ${2 * n}$ gir $n = ${n}$ par.` }, { t: `$2^{${n}} = ${tall(2 ** n)}$ kombinasjoner.` }], { enhet: "kombinasjoner", hint: "Finn antall par først." }); }],
    ["23", 1.8, r => { const l = [[3, "de homologe parene trekkes fra hverandre"], [1, "homologe kromosomer ligger sammen og bytter biter"], [2, "parene står på rekke i midten"]], [p, om] = r.av(l); return { type: "sim", sp: `Dra i glideren til den fasen der ${om}.`, sim: "meiose", start: { p: 0 }, maal: { p: [p - .5, p + .49] }, riktige: { p }, avlesning: false, hint: "Det skjer i den første av de to delingene.", losning: `Fasen hører til den første delingen. ${p === 3 ? "Her halveres kromosomtallet." : p === 1 ? "Overkrysning gir nye blandinger." : "Hvilken side mors og fars kromosom havner på, er tilfeldig."}` }; }],
    ["234", 2.2, r => { const l = [[{ kjonn: "XY" }, "Vanlig tall, XY"], [{ kjonn: "XX" }, "Vanlig tall, XX"], [{ kjonn: "XY", ekstra: 21 }, "Trisomi 21, XY"], [{ kjonn: "XX", ekstra: 21 }, "Trisomi 21, XX"], [{ kjonn: "XX", ekstra: 18 }, "Trisomi 18, XX"], [{ kjonn: "XY", ekstra: 13 }, "Trisomi 13, XY"], [{ kjonn: "X" }, "Bare ett X"], [{ kjonn: "XXY" }, "XXY"]], x = r.av(l), f = r.trekk(l.filter(y => y !== x), 3); return { type: "valg", sp: "Hva viser denne karyotypen?", fig: F.bilde("karyotype", { ...x[0], alt: "Karyotype. Tell kromosomene i hver gruppe og se på kjønnskromosomene" }), svar: x[1], feil: f.map(y => y[1]), hint: "Let etter en gruppe med tre eller bare ett kromosom. Se så på kjønnskromosomene.", losning: `${x[1]}. ${x[0].ekstra ? `Det er tre eksemplarer av kromosom ${x[0].ekstra}, så cellen har 47 kromosomer.` : x[0].kjonn === "X" ? "Ett kjønnskromosom mangler, så cellen har 45 kromosomer." : x[0].kjonn === "XXY" ? "Det er ett X-kromosom ekstra, så cellen har 47 kromosomer." : "Alle parene er fulltallige, så cellen har 46 kromosomer."}` }; }]],
  rask: `Celler etter meiose # 4 # 2|8|1
Ett sett kromosomer # haploid # diploid|homolog|triploid
To sett kromosomer # diploid # haploid|homolog|monoploid
Halveres i # første deling # andre deling|S-fasen|befruktningen
Bytter biter # overkrysning # fordeling|befruktning|mitose
Befruktet egg # zygote # pollegeme|gamet|allel
Utgave av et gen # allel # genom|kromatid|locus
2n = 14, da er n # 7 # 14|28|12
n = 3 gir # 8 kombinasjoner # 6 kombinasjoner|9 kombinasjoner|3 kombinasjoner
Tre av kromosom 21 # Downs syndrom # Turners syndrom|blødersykdom|cystisk fibrose
Kromosomer i eggcelle # 23 # 46|22|92
Gir like celler # mitose # meiose|befruktning|overkrysning`
});

/* ============================== KREFT ============================== */
bio({
  id: "bi1-kreft", navn: "Når delingen kommer ut av kontroll", ikon: "🎗️", om: "Gass og brems i cellesyklusen, mutasjoner, forebygging og behandling av kreft.", tips: "Handler dette om et signal som er slått på, en brems som mangler, eller spredning?",
  forklar: () => [
    { t: "De fleste av oss kjenner noen som har eller har hatt kreft. Kreft er ikke én sykdom, men mange, med én ting felles: Celler **deler seg uten kontroll** fordi genene som styrer cellesyklusen, er skadet. I 2025 ble det funnet litt over 40 000 nye tilfeller i Norge, de fleste hos folk over 50 år. Stadig flere overlever.", f: F.bilde("kreft", { navn: ["frisk", "skade", "svulst"] }) },
    { t: "Tenk på en bil. **Protoonkogener** er gasspedalen: De sier «del deg» når det trengs. Etter en mutasjon kan de bli **onkogener**, der pedalen henger fast. **Tumorsuppressorgener**, som genet for p53, er bremsene. Svikter bremsene, fortsetter skadede celler å dele seg.", f: spalter([["Gass", "gronn", ["protoonkogen: normal gass", "onkogen: gassen henger seg opp", "én skadet kopi kan være nok"]], ["Brems", "rod", ["tumorsuppressorgen", "stopper, reparerer eller sender til celledød", "begge kopiene må som regel være skadet"]]]) },
    { t: "Én mutasjon er sjelden nok. Det trengs ofte **flere skader i samme celle**, og de samler seg over mange år. Derfor øker risikoen med alderen.", f: F.flyt(["Mutasjon 1: cellen deler seg litt oftere", "Mutasjon 2: bremsen virker ikke", "Mutasjon 3: cellen dør ikke når den skal", "Svulsten får egne blodårer", "Celler løsner og sprer seg: metastaser"], { farger: ["gul", "oransje", "oransje", "rod", "rod"] }) },
    { t: "Trykk på delene. En **godartet** svulst holder seg på plass. En **ondartet** vokser inn i vevet rundt og kan spre seg med blod eller lymfe. Spredningen gjør kreft farlig, for da holder det ikke å fjerne én svulst.", f: F.bilde("kreft", { utforsk: true }) },
    { t: "Hva skader DNA-et? Mye er tilfeldige kopieringsfeil. I tillegg kommer **mutagener**: tobakksrøyk, UV-stråling, alkohol og noen virus, som **HPV**, som kan gi livmorhalskreft. Arvelige mutasjoner, for eksempel i BRCA-genene, forklarer omtrent 5–10 % av tilfellene.", f: F.soyler([["Aldri røykt", 1, "gronn"], ["Røyker daglig", 20, "rod"]], { enhet: "relativ risiko for lungekreft (omtrent)", over: true }) },
    { t: "Kreft kan ofte **behandles**: Svulsten opereres bort, **stråling** ødelegger DNA-et i svulsten, og **cellegift** rammer celler som deler seg raskt. **Målrettede medisiner** stopper bestemte proteiner, og **immunterapi** hjelper immunforsvaret å se kreftcellene. Tidlig oppdagelse gir best sjanse. Derfor finnes masseundersøkelser (screening).", f: F.tabell([["Behandling", "Virker ved å"], ["operasjon", "fjerne svulsten"], ["stråling", "skade DNA i et område"], ["cellegift", "stoppe celler som deler seg"], ["immunterapi", "slippe løs T-cellene"]]) },
    { t: "**Vanlig feil:** å tro at kreft er straff for dårlige valg, eller at den smitter. Mange får kreft uten at noen vet hvorfor. Livsstil flytter risikoen, men bestemmer ikke alt. **Husk:** Flere mutasjoner i samme celle, tap av kontroll, og fare for spredning. Er du bekymret for en føflekk eller en kul, er det helt vanlig å spørre fastlegen.", f: F.bilde("cellesyklus", { navn: ["kontroll"], lys: ["kontroll"] }) }
  ],
  Q: `1 # Hva kjennetegner kreftceller? # De deler seg uten normal kontroll # De mangler DNA|De slutter å bruke energi|De er bakterier som har kommet inn # Feil i genene som styrer cellesyklusen gjør at delingen ikke stopper.
1 # Hva heter det når kreften sprer seg til andre organer? # Metastase # Apoptose|Mitose|Remisjon # Celler løsner og følger blod eller lymfe til nye steder.
1 # Hva er et mutagen? # Noe som kan skade DNA-et # En medisin mot kreft|Et gen for vekst|En type blodcelle # Eksempler er tobakksrøyk og UV-stråling.
1 # Hvilket virus kan føre til livmorhalskreft, og kan forebygges med vaksine? # HPV # Influensavirus|Rhinovirus|Meslingvirus # I Norge får alle elever på 7. trinn tilbud om HPV-vaksine.
1 # Hva skiller en godartet svulst fra en ondartet? # Den vokser ikke inn i vevet rundt eller sprer seg # Den er alltid mindre|Den består av bakterier|Den kan ikke fjernes # Godartede svulster kan likevel gi plager hvis de trykker på noe viktig.
2 # Hva gjør p53 i en frisk celle? # Stopper delingen når DNA-et er skadet # Får cellen til å dele seg raskere|Lager nye blodårer|Kopierer DNA-et # p53 er en brems. Skaden kan repareres, eller cellen kan sendes i apoptose.
2 # Hvorfor øker risikoen for kreft med alderen? # Mutasjoner samler seg opp over tid # Eldre har flere kromosomer|Cellene slutter å dele seg helt|Gamle celler smitter hverandre # Det trengs ofte flere skader i samme celle. Det tar tid.
2 # Hvorfor mister mange håret av cellegift? # Hårcellene deler seg raskt # Hår er laget av kreftceller|Medisinen farger håret|Håret tar opp all medisinen # Cellegift rammer celler som deler seg. Håret vokser vanligvis ut igjen etterpå.
2 # Hvorfor lager svulster signalstoffer som får blodårer til å vokse? # Cellene trenger oksygen og næring # De vil varme opp kroppen|De skal bli lettere å oppdage|Blodårene ødelegger svulsten # Uten egne blodårer kan svulsten bare bli noen få millimeter, fordi diffusjonen ikke når langt nok.
2 # Hva er riktig om UV-stråling? # Den kan skade DNA i hudceller # Den er bare farlig på vinteren|Den når bare fram til beina|Den dreper alle kreftceller # Skadene kan gi føflekkreft og annen hudkreft. Klær, skygge og solkrem beskytter.
3 # Hvorfor er det som regel nok med én skadet kopi av et protoonkogen, mens begge kopiene av et tumorsuppressorgen må skades? # Én gass som henger, er nok, men én brems kan holde # Tumorsuppressorgener blir aldri lest av i friske celler|Protoonkogener har bare ett allel|Bremser kan ikke mutere # Så lenge én kopi av bremsegenet virker, lager cellen proteinet som stopper delingen.
3 # En person arver en skadet kopi av et tumorsuppressorgen. Hva betyr det? # Høyere risiko, men ikke sikkert at personen får kreft # Personen får helt sikkert kreft|Alle søsken får også kreft|Personen er født med kreft # Alle cellene mangler én av to bremser fra start. Den andre må også skades før kontrollen svikter.
3 # Hvorfor kan immunforsvaret noen ganger fjerne kreftceller? # De viser fram unormale proteiner på overflaten # Kreftceller er bakterier|Kreftceller mangler membran|T-cellene dreper alle celler som deler seg # Mutasjonene kan gi proteiner som T-cellene kjenner igjen som fremmede.
3 # Hvorfor får røykere også oftere kreft i urinblæren? # Skadelige stoffer går over i blodet og skilles ut i urinen # Røyken kommer inn gjennom huden på magen|Blæren er koblet til lungene|Urin inneholder nikotin som får celler til å dø # Stoffene tas opp i lungene, filtreres i nyrene og blir liggende i blæren.
4 # En screening finner flere tilfeller av kreft i befolkningen. Hvorfor er ikke det nok til å si at screeningen redder liv? # Det må vises at færre dør # Screening kan aldri være nyttig|Kreft oppdages alltid for sent|Flere tilfeller betyr mer smitte # Noen funn ville aldri gitt plager. Nytten må måles i færre dødsfall, og veies mot falske alarmer og unødvendig behandling.
4 # En medisin blokkerer et signalprotein som bare er overaktivt i kreftcellene. Hvorfor gir den ofte færre bivirkninger enn cellegift? # Friske celler som deler seg, rammes mindre # Den gjør alle cellene i kroppen sterkere|Den trenger ikke komme inn i kroppen|Den virker bare så lenge pasienten sover # Målrettet behandling treffer feilen. Vanlig cellegift rammer alle celler som deler seg raskt.
4 # Hvorfor kan kreft komme tilbake etter at behandlingen så ut til å virke? # Noen få celler kan ha overlevd # Kroppen lager nye kreftceller av medisinen|DNA-et går tilbake av seg selv|Friske celler smittes av de døde # I en svulst er cellene ulike. De som tåler medisinen, kan dele seg videre. Det er naturlig utvalg i kroppen.
5 # Forskere finner at en svulst har mutasjoner i ett onkogen og i begge kopier av p53-genet. Hvilken forklaring er best? # Cellene får stadig signal om å dele seg og mangler bremsen # Cellene deler seg saktere enn normalt|Cellene har gått ut i G0|Cellene har fått ekstra bremser # Gassen henger, og kontrollen som skulle ha stoppet cellen, er borte.
5 # I land A er det dobbelt så mange krefttilfeller per 100 000 som i land B. Folk i A lever 15 år lenger. Hva må du gjøre før du sammenligner miljøet i landene? # Justere for alder # Telle bare barn|Bruke tall fra bare ett sykehus|Trekke fra alle som røyker # Risikoen øker sterkt med alderen. Uten aldersjustering kan forskjellen skyldes at folk lever lenger.
35 # Hva kan senke risikoen for kreft? # Ikke å røyke|HPV-vaksine|Å beskytte huden mot sterk sol # Å unngå folk som har kreft|Å la være å spise sukker en gang i uka # Kreft smitter ikke fra person til person. Tiltakene som virker, hindrer DNA-skader eller infeksjoner.`,
  P: `1 # Kreft smitter ikke fra person til person. # Kreft smitter gjennom hoste og håndtrykk.
1 # Kreft kan ramme folk som har levd sunt. # Bare de som har levd usunt, får kreft.
2 # Flere mutasjoner i samme celle er vanligvis nødvendig. # Én hvilken som helst mutasjon fører alltid til kreft.
2 # Bare en mindre del av krefttilfellene skyldes sterkt arvelige gener. # Nesten all kreft er arvelig.
3 # Stråling kan både gi kreft og brukes til å behandle kreft. # Stråling kan bare gi kreft, aldri behandle den.
4 # En svulst kan inneholde celler med ulike mutasjoner. # Alle cellene i en svulst er alltid helt like.`,
  B: `1 # svulst # klump av celler som har delt seg for mye # tumor
1 # metastase # svulst dannet av celler som har spredd seg fra et annet sted # metastaser|spredning
1 # mutagen # noe som kan gi mutasjoner i arvestoffet # mutagener
2 # onkogen # mutert gen som får cellen til å dele seg hele tiden # onkogener
2 # tumorsuppressorgen # gen som bremser celledelingen # tumorsuppressorgener|tumorsuppressor
3 # protoonkogen # normalt gen som får cellen til å dele seg når det trengs # protoonkogener
3 # cellegift # medisin som rammer celler som deler seg raskt # kjemoterapi|cytostatika
3 # screening # undersøkelse av friske mennesker for å finne sykdom tidlig # masseundersøkelse
4 # immunterapi # behandling som hjelper immunforsvaret å angripe kreftcellene # =
4 # angiogenese # at nye blodårer blir laget # =`,
  D: `12 # kreft # skade # cellen der arvestoffet er ødelagt
12 # kreft # svulst # klumpen av celler som deler seg uten stopp
123 # kreft # are # det som gir svulsten oksygen og næring
123 # kreft # spre # cellene som kan lage metastaser
23 # kreft # hinne # grensen som avgjør om svulsten er ondartet
12 # kreft # frisk # cellene som fortsatt følger reglene
23 # celledod # krymp # cellen der arvestoffet blir pakket sammen og klippet opp
23 # celledod # spis # cellen som rydder bort restene
23 # celledod # biter # pakkene som gjør at ingenting lekker ut`,
  R: `12 # Sett utviklingen av kreft i rekkefølge. # DNA-et i en celle blir skadet|Cellen deler seg uten kontroll|En svulst vokser fram|Svulsten får egne blodårer|Celler sprer seg til andre organer # Hvert trinn krever ofte nye mutasjoner. Derfor tar det som regel mange år.
34 # Sett en utprøving av en ny kreftmedisin i rekkefølge. # Forsøk på celler i laboratoriet|Forsøk på dyr|Sikkerheten prøves på en liten gruppe mennesker|Virkningen sammenlignes med vanlig behandling i store grupper|Medisinen blir godkjent og fulgt opp # Risikoen må være kjent før mange mennesker får medisinen.`,
  A: `12 # Koble risikofaktoren til kreftformen den særlig henger sammen med. # tobakksrøyk = lungekreft|UV-stråling = føflekkreft|HPV = livmorhalskreft|mye alkohol = leverkreft|asbest = kreft i lungehinnen
34 # Koble behandlingen til virkemåten. # operasjon = svulsten fjernes|stråling = DNA-et i svulsten skades|cellegift = celler i deling rammes i hele kroppen|immunterapi = T-celler får gå til angrep|målrettet medisin = et bestemt protein blokkeres`,
  Y: `23 # Et gen som gir signal om deling, kan etter en mutasjon bli et [onkogen|antistoff|hormon]. Når et [tumorsuppressorgen|protoonkogen|plasmid] blir ødelagt, mangler cellen en brems. Celler som ikke kan repareres, skulle ha gått i [apoptose|mitose|meiose]. # Kreft er oftest både for mye gass og for lite brems.
45 # Cellegift dreper 99 % av kreftcellene, men noen tåler den. Når de deler seg, blir svulsten [resistent|godartet|smittsom]. Derfor kombineres ofte [flere medisiner|flere svulster|flere sykehus], så sjansen for at én celle tåler alt, blir [mindre|større|den samme]. # Det er det samme prinsippet som mot bakterier og hiv.`,
  S: [{ g: "234", sp: "Sorter etter virkningen på cellesyklusen.", k: ["Gass", "Brems"], t: `0 # vekstfaktor fester seg til reseptoren # signal om deling
0 # et onkogen er slått på hele tiden # gassen henger
0 # et protoonkogen brukes når et sår skal gro # normal gass
1 # p53 oppdager skadet DNA # syklusen stopper
1 # kontakt med naboceller # delingen stanser
1 # BRCA-proteinet reparerer brudd i DNA-et # hindrer at skader føres videre
1 # telomerene er blitt svært korte # cellen slutter å dele seg` }, { g: "123", sp: "Sorter: kan dette øke risikoen for kreft?", k: ["Øker risikoen", "Øker ikke risikoen"], t: `0 # å røyke daglig # stoffene i røyken skader DNA
0 # å bli solbrent mange ganger # UV-stråling skader hudceller
0 # høy alder # mutasjoner samler seg opp
0 # langvarig HPV-infeksjon # viruset kan slå ut bremsene i cellen
0 # høyt inntak av alkohol over tid # nedbrytningsproduktet skader celler
1 # å gi en klem til en som har kreft # kreft smitter ikke
1 # å få et blåmerke # skaden rammer ikke genene
1 # å være ute i frisk luft # fører ikke til DNA-skade
1 # å ta HPV-vaksinen # vaksinen senker risikoen` }],
  K: [[() => kurver([["alder", [[20, 30], [30, 60], [40, 130], [50, 330], [60, 800], [70, 1500], [80, 2000]], "rod"]], { y: "nye tilfeller per 100 000 per år (modell)", x: "alder (år)" }), "Grafen viser omtrent hvordan antall nye krefttilfeller øker med alderen (x). Tallene er avrundet.", `12 # Omtrent hvor mange nye tilfeller er det per 100 000 ved 60 år? # 800 # 330|1500|60 # Les av ved 60 på x-aksen.
34 # Hva passer best med formen på kurven? # Det trengs flere skader i samme celle # Kreft skyldes én enkelt hendelse i barndommen|Kreft er smittsomt blant eldre|Unge har ingen mutasjoner # Trengs flere skader, blir sykdommen sjelden i ung alder og øker kraftig når tiden går.
5 # Et land får flere krefttilfeller år for år, selv om risikoen i hver aldersgruppe er uendret. Hva kan forklare det? # Befolkningen blir eldre og større # Alle har fått nye gener|Kreft smitter mer|Tallene kan ikke stemme # Flere mennesker i de eldste gruppene gir flere tilfeller totalt.`], [() => F.tabell([["Gruppe", "Antall", "Fikk lungekreft"], ["aldri røykt", "10 000", "30"], ["sluttet før 40", "10 000", "90"], ["røyker daglig", "10 000", "600"]]), "Tabellen viser en tenkt gruppe som er fulgt i 30 år.", `23 # Hvor mange ganger så høy er risikoen for dem som røyker, sammenlignet med dem som aldri har røykt? # 20 ganger # 2 ganger|6,7 ganger|570 ganger # 600 : 30 = 20.
34 # Hva sier tabellen om å slutte før 40 år? # Risikoen blir mye lavere enn ved å fortsette # Det nytter ikke å slutte|Risikoen blir null|Det er farligere å slutte enn å fortsette # 90 mot 600 av 10 000. Det lønner seg å slutte i alle aldre.
45 # Hvor stor del av dem som røykte daglig, fikk ikke lungekreft i perioden? # 94 % # 6 %|60 %|40 % # 9400 av 10 000. Røyking øker også risikoen for andre sykdommer, så tallet sier ikke at det er trygt.`]],
  X: [["345", 1.8, r => { const a = r.av([2, 4, 6]), f = r.av([1.5, 2, 3, 5, 20]), n = r.av([1000, 2000, 5000]); return regne(`I en gruppe på ${tall(n)} som ikke er utsatt for et stoff, får ${tall(a * n / 1000)} en bestemt kreftform. For utsatte er risikoen ${tall(f)} ganger så høy.\n\nHvor mange tilfeller venter vi i en like stor gruppe som er utsatt?`, avr(a * n / 1000 * f, 2), `$${tall(a * n / 1000)} \\cdot ${tall(f)} = ${tall(avr(a * n / 1000 * f, 2))}$ tilfeller.`, { enhet: "tilfeller", tol: .01 }); }], ["234", 1.6, r => { const d = r.av([1, 2, 3, 4]), k = r.hel(3, 7); return regne(`Cellene i en svulst dobler seg i antall på ${d === 1 ? "én måned" : tallord(d) + " måneder"} (modell).\n\nHvor mange ganger så mange celler er det etter ${d * k} måneder?`, 2 ** k, `Det blir $\\frac{${d * k}}{${d}} = ${k}$ doblinger, og $2^{${k}} = ${2 ** k}$.`, { enhet: "ganger", hint: "Finn antall doblinger først." }); }]],
  rask: `Spredning # metastase # mutasjon|apoptose|mitose
Gassen henger # onkogen # p53|telomer|antistoff
Bremsen i cellen # p53 # onkogen|HPV|insulin
Skader DNA # mutagen # antigen|enzym|vitamin
Vaksine mot # HPV # lungekreft|UV|p53
Rammer raske celler # cellegift # antibiotika|vaksine|insulin
Nye blodårer # angiogenese # apoptose|osmose|metastase
Undersøke friske # screening # placebo|dosering|dyrking
Sprer seg ikke # godartet # ondartet|akutt|resistent
Stråler fra sola # UV # HPV|ADH|MR`
});
}
