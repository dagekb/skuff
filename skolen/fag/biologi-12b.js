/* Biologi 1, del 2: organer og livsprosesser hos dyr og planter. */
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

/* ============================== VEV OG ORGANER ============================== */
bio({
  id: "bi1-vev", navn: "Fra celle til organsystem", ikon: "🧱", om: "Vevstypene, musklene og huden, og hvordan organene samarbeider.", tips: "Hvilken oppgave har vevet, og hvilke celler passer til den?",
  forklar: () => [
    { t: "Kjenn på underarmen mens du knytter neven. Du kjenner hud, noe mykt under og en muskel som strammer seg. Alt er bygd av celler, men cellene er ordnet i **vev**: grupper av like celler som gjør samme jobb. Flere vev blir et **organ**, og organer som samarbeider, blir et **organsystem**.", f: F.bilde("vev", { navn: true }) },
    { t: "Dyr har **fire hovedtyper vev**. **Epitelvev** dekker overflater. **Bindevev** støtter og binder sammen; bein, brusk, fett og blod regnes med her. **Muskelvev** lager bevegelse. **Nervevev** sender signaler.", f: spalter([["Epitelvev", "rosa", ["tettpakkede celler", "hud, tarmvegg, kjertler"]], ["Bindevev", "gul", ["celler i et grunnstoff", "sener, bein, fett, blod"]], ["Muskelvev", "rod", ["trekker seg sammen", "skjelett, hjerte, tarm"]], ["Nervevev", "bla", ["leder signaler", "hjerne og nerver"]]]) },
    { t: "Huden er kroppens største organ og viser hvordan vevene samarbeider. Trykk på delene. Epitelet i overhuden stenger ute mikrober, bindevevet i lærhuden gjør huden sterk, små muskler reiser hårene, og nerver kjenner berøring og varme.", f: F.bilde("hud", { utforsk: true }) },
    { t: "Det finnes **tre slags muskelvev**. **Skjelettmuskler** er stripete og styres av viljen. **Hjertemuskelen** er stripete, men slår av seg selv. **Glatt muskulatur** sitter i tarm og blodårer. Den arbeider langsomt, uten at du bestemmer det.", f: F.tabell([["Type", "Utseende", "Styring"], ["skjelett", "stripete", "viljen"], ["hjerte", "stripete, greinet", "av seg selv"], ["glatt", "uten striper", "ikke viljen"]]) },
    { t: "Hvordan trekker en muskel seg sammen? Trykk på delene og gå innover: muskel, bunt, fiber, myofibril. Innerst ligger tråder av **aktin** og **myosin**. Myosinhodene griper i aktinet og drar, mens **ATP** gir energien. Trådene **glir** inn i hverandre. De blir ikke kortere selv.", f: F.bilde("muskelfiber", { utforsk: true }) },
    { t: "Muskler kan bare **dra**, aldri skyve. Derfor arbeider de i par: Når biceps bøyer armen, slapper triceps av, og omvendt. Dra i vinkelen og se. Slike par kalles **antagonister**, eller motsatte muskler.", f: F.sim("arm") },
    { t: "Organsystemene er avhengige av hverandre. Når du løper, må **pustesystemet** hente oksygen, **sirkulasjonssystemet** frakte det, **fordøyelsessystemet** ha levert glukose, **nervesystemet** styre det hele og **huden** kvitte seg med varmen.", f: F.flyt(["Fordøyelse: glukose inn", "Åndedrett: oksygen inn, CO₂ ut", "Sirkulasjon: transport", "Muskler: ATP og bevegelse", "Hud og nyrer: varme og avfall ut"], { farger: ["oransje", "bla", "rod", "lilla", "gronn"] }) },
    { t: "Planter har også vev: **overhud** utenpå, **ledningsvev** med rør, **grunnvev** med fotosyntese og lagring, og **vekstvev** der cellene deler seg. **Vanlig feil:** å tro at blod ikke er et vev fordi det er flytende. **Husk:** Celle, vev, organ, organsystem, organisme.", f: F.bilde("bladsnitt", { navn: ["overhud", "palisade", "svampvev", "ledning"] }) }
  ],
  Q: `1 # Hva er et vev? # Like celler som gjør samme jobb # Flere organer som samarbeider ~ Det er et organsystem.|En del inne i cellen|Et helt levende vesen # Muskelvev og nervevev er eksempler. Flere vev sammen danner et organ.
1 # Hvilket vev dekker huden og innsiden av tarmen? # Epitelvev # Bindevev|Nervevev|Muskelvev # Epitelceller ligger tett i tett og danner en grense mot omgivelsene.
1 # Hva er et eksempel på bindevev? # Beinvev # Hjertemuskel|Overhud|Ryggmarg # Bein, brusk, sener, fett og blod er bindevev: celler som ligger i et grunnstoff.
1 # Hvilken muskel styres ikke av viljen? # Muskelen i tarmveggen # Biceps|Leggmuskelen|Muskelen som bøyer fingeren # Tarmen har glatt muskulatur, som styres uten at du bestemmer det.
1 # Hvilket er det største organet i kroppen? # Huden # Leveren|Hjertet|Hjernen # Huden dekker hos en voksen nesten to kvadratmeter.
2 # Hvorfor regnes blod som et vev? # Det er celler med felles oppgaver i et grunnstoff # Det renner gjennom alle organene|Det finnes bare i hjertet og årene|Det er en ren løsning uten celler # Cellene ligger i plasma, som er grunnstoffet. Derfor regnes blod som bindevev.
2 # Hva skjer med aktin og myosin når en muskel trekker seg sammen? # De glir inn mellom hverandre # De krymper til halv lengde|De brytes ned|De bytter plass med ribosomene # Myosinhodene drar aktintrådene innover. Trådene beholder lengden, men overlapper mer.
2 # Hva heter muskelen som gjør det motsatte av en annen muskel? # Antagonist # Epitel|Allel|Motorenhet # Biceps bøyer og triceps strekker i albuen. Når den ene drar, slapper den andre av.
2 # Hva binder en muskel til et bein? # En sene # Et leddbånd|Brusk|En nerve # Senen er tett bindevev. Leddbånd binder bein til bein.
2 # Hvilken del av huden er et varmeisolerende lag? # Underhuden med fett # Hornlaget|Svettekjertlene|Hårsekkene # Fettvevet leder varme dårlig, og er også et energilager.
3 # Hvorfor er epitelet i lungeblærene bare ett cellelag tykt? # Gassene skal fort gjennom # Lungene tåler ikke mer vekt|Det må kunne bevege seg|Tykt epitel tar opp mer vann # Diffusjon går raskt over korte avstander. I huden, som skal beskytte, er epitelet mange lag tykt.
3 # Hvorfor gror brusk saktere enn hud? # Brusk har ikke egne blodårer # Brusk mangler celler|Hud mangler bindevev|Brusk har for mange nerver # Bruskcellene får næring bare ved diffusjon fra området rundt. Da går reparasjonen langsomt.
3 # Hvorfor blir musklene stive noen timer etter døden? # Uten ATP slipper ikke myosinet taket # Musklene fylles med blod|Aktinet løses opp|Nervene sender flere signaler # ATP trengs både for å dra og for å slippe. Når det tar slutt, låses trådene sammen. Det heter dødsstivhet.
3 # Hvorfor er hjertemuskelen mer avhengig av jevn oksygentilførsel enn en lårmuskel? # Den kan nesten ikke arbeide uten oksygen # Den bruker ikke ATP|Den har ingen mitokondrier|Den hviler det meste av døgnet # Hjertet slår hele tiden og lager nesten all ATP med oksygen. Blir en kransåre tett, dør cellene etter kort tid.
3 # Hva er riktig om treningsvirkning på skjelettmuskler? # Fibrene blir tykkere # Fibrene blir til hjertemuskel|Fett blir omdannet til muskel|Det blir flere bein # Styrketrening gir mest flere proteintråder i hver fiber. Fett og muskel er ulike vev og kan ikke bli til hverandre.
4 # En pasient har svak leddbrusk, tøyelig hud og svake sener. Hvilket vev er trolig rammet? # Bindevevet # Epitelvevet|Nervevevet|Muskelvevet # Kollagen gir styrke til brusk, hud og sener. En feil i dette proteinet merkes i mange organer.
4 # Botox hindrer at nerven slipper ut signalstoff til muskelen. Hva blir følgen? # Muskelen kan ikke trekke seg sammen # Muskelen blir låst i sammentrekning|Muskelen vokser raskere|Huden mister følelsen for varme # Uten signalstoffet får muskelen aldri beskjed. Giften brukes i små doser som medisin mot kramper.
4 # Hvorfor kan en skade på ryggmargen gjøre at en frisk muskel blir liten? # Muskelen får ikke signaler og blir ikke brukt # Muskelen mister alle genene|Muskelen får for mye oksygen|Senen ryker # Uten stimulering brytes muskelproteiner ned raskere enn de bygges opp.
5 # Under mikroskopet ser du lange, stripete celler med mange kjerner. Hva er det? # Skjelettmuskel # Glatt muskel|Hjertemuskel|Fettvev # Mange kjerner i hver fiber er typisk for skjelettmuskel. Hjertemuskelceller er kortere og greinet, og glatt muskel har ingen striper.
5 # Forskere dyrker hud av pasientens egne celler. Hvorfor er det bedre enn hud fra en annen person? # Immunforsvaret kjenner cellene igjen # Cellene deler seg med meiose|Egen hud trenger ikke blod|Fremmed hud mangler DNA # Celler fra andre har andre kjennemerker på overflaten og blir angrepet.
34 # Hvilke organsystemer må arbeide mer når du løper? # Sirkulasjonssystemet|Åndedrettssystemet|Muskelsystemet # Fordøyelsessystemet|Forplantningssystemet # Blodet styres bort fra tarmen og ut til musklene. Hjertet slår fortere, og du puster dypere.`,
  P: `1 # Muskler kan bare trekke, ikke skyve. # Muskler kan både trekke og skyve.
1 # Et organ består av flere slags vev. # Et organ består bare av én type celler.
2 # Blod er bindevev. # Blod er ikke vev fordi det er flytende.
23 # Hjertemuskelen slår uten signal fra hjernen, men nerver kan endre takten. # Hjertet slår bare når hjernen sender et signal for hvert slag.
3 # Aktin og myosin beholder lengden når muskelen trekker seg sammen. # Aktin og myosin blir kortere når muskelen trekker seg sammen.
4 # Musklene lager varme når de arbeider. # Musklene bruker opp varme når de arbeider.`,
  B: `1 # epitelvev # tettpakkede celler som dekker overflater # epitel
1 # bindevev # celler i et grunnstoff som støtter og holder sammen andre vev # =
1 # organsystem # flere organer som samarbeider om en oppgave # =
2 # glatt muskulatur # muskelvev uten striper i tarm og blodårer # glatt muskel
2 # sene # tett bindevev som fester en muskel til et bein # sener
2 # leddbånd # bindevev som binder bein til bein # =
3 # antagonister # muskler som virker motsatt vei i samme ledd # antagonist
3 # myosin # proteintråden med hoder som drar i aktinet # =
3 # aktin # den tynne proteintråden som myosinet griper i # =
4 # vekstvev # plantevev der cellene deler seg # meristem`,
  D: `12 # hud # overhud # laget ytterst, av epitelvev
12 # hud # laerhud # laget av bindevev med blodårer og nerver
12 # hud # underhud # laget med fett som holder på varmen
123 # hud # svette # kjertelen som kjøler deg ned
23 # hud # talg # kjertelen som gjør huden myk
23 # hud # muskel # den lille muskelen som reiser håret
12 # vev # celle # det minste levende nivået
12 # vev # vev # like celler som gjør samme jobb
12 # vev # organ # flere slags vev som gjør en jobb sammen
12 # vev # system # organer som samarbeider
234 # muskelfiber # aktin # de tynne trådene som blir dratt innover
234 # muskelfiber # myosin # de tykke trådene med hoder som griper tak
23 # muskelfiber # fiber # én muskelcelle
23 # muskelfiber # fibrill # tråden inne i muskelcellen, bygd av aktin og myosin`,
  R: `12 # Sett nivåene i rekkefølge, minst først. # muskelcelle|muskelvev|hjertet|sirkulasjonssystemet|menneske # Celle, vev, organ, organsystem, organisme.
23 # Gå innover i en muskel. Sett delene i rekkefølge, størst først. # hele muskelen|muskelbunt|muskelfiber|myofibril|aktin og myosin # Muskelfiberen er cellen. Myofibrillene ligger inne i den.
34 # Et signal får en muskel til å trekke seg sammen. Sett hendelsene i rekkefølge. # Nerveimpulsen når enden av nerven|Acetylkolin slippes ut|Muskelfiberen får et elektrisk signal|Kalsiumioner slippes løs i fiberen|Myosinhodene griper aktinet|Fiberen blir kortere # Kalsium åpner festepunktene på aktinet. Uten det kan ikke myosinet gripe.`,
  A: `12 # Koble vevet til oppgaven. # epitelvev = dekker overflater|bindevev = støtter og binder sammen|muskelvev = lager bevegelse|nervevev = sender signaler
23 # Koble organsystemet til et organ som hører til. # sirkulasjonssystemet = hjertet|åndedrettssystemet = lungene|fordøyelsessystemet = tynntarmen|urinveiene = nyrene|nervesystemet = ryggmargen|hormonsystemet = skjoldbruskkjertelen`,
  Y: `23 # Når biceps trekker seg sammen, blir armen [bøyd|strukket|vridd], og triceps [slapper av|trekker seg sammen|ryker]. Trådene av aktin og myosin [glir|krymper|smelter] inn i hverandre. # Muskler arbeider i par fordi de bare kan dra.
34 # Glatt muskulatur finnes i [blodårene|leggen|tungen] og styres [uten|med|bare av] viljen. Den arbeider [langsommere|raskere|sterkere] enn skjelettmuskler. # Tungen og leggen har skjelettmuskler.`,
  S: [{ g: "123", sp: "Sorter eksemplene etter vevstype.", sp1: "Hvilken vevstype er dette?", k: ["Epitelvev", "Bindevev", "Muskelvev", "Nervevev"], t: `0 # overhuden # dekker kroppen
0 # det indre laget i tarmen # grensen mot maten
0 # cellene i en svettekjertel # kjertler er epitel
1 # beinvev # celler i et hardt grunnstoff
1 # en sene # tett bindevev
1 # fett i underhuden # bindevev som lagrer fett
1 # blod # celler i væske
2 # leggmuskelen # stripete, viljestyrt
2 # veggen i magesekken som knar maten # glatt muskulatur
2 # hjerteveggen # hjertemuskel
3 # den grå massen i hjernen # nerveceller og støtteceller
3 # isjiasnerven # bunter av nervetråder` }, { g: "345", sp: "Sorter musklene.", k: ["Skjelettmuskel", "Hjertemuskel", "Glatt muskel"], t: `0 # styres av viljen # kobles til bevegelse
0 # lange fibrer med mange kjerner # typisk for skjelettmuskel
0 # fester seg med sener til bein # beveger skjelettet
1 # stripete og greinet # cellene er koblet sammen
1 # slår av seg selv hele livet # har egne taktgivere
2 # skyver maten framover i tarmen # langsomme bølger
2 # gjør en blodåre trangere # styrer blodtrykket
2 # har ingen striper # trådene ligger ikke på rad` }],
  K: [[() => F.tabell([["Prøve", "Striper", "Kjerner per celle", "Form"], ["1", "ja", "mange", "lang, rett"], ["2", "ja", "én eller to", "kort, greinet"], ["3", "nei", "én", "spoleformet"]]), "Tre prøver av muskelvev er sett i mikroskopet.", `23 # Hvilken prøve er fra hjertet? # Prøve 2 # Prøve 1|Prøve 3|Ingen av dem # Hjertemuskel er stripete med korte, greinede celler.
34 # Hvor kan prøve 3 være fra? # Veggen i tynntarmen # Lårmuskelen|Hjertet|Tungen # Uten striper er det glatt muskulatur.
45 # Hvorfor er det en fordel at cellene i prøve 2 er greinet? # Signalet spres raskt mellom mange celler # De kan flytte seg i kroppen|De trenger ikke ATP|De kan bøyes av viljen # Greinene og de åpne forbindelsene gjør at hele hjertet trekker seg sammen i en bølge.`], [() => F.soyler([["Ro: muskler", 1, "rod"], ["Løp: muskler", 18, "rod"], ["Ro: tarm", 1.5, "oransje"], ["Løp: tarm", .5, "oransje"]], { enhet: "blod, liter per minutt (omtrent)", over: true }), "Diagrammet viser omtrent hvor mye blod som går til musklene og tarmen i ro og under hard løping.", `23 # Hvor mange ganger så mye blod får musklene under løping? # 18 ganger # 2 ganger|9 ganger|180 ganger # Fra 1 til 18 liter per minutt.
45 # Hva forklarer at tarmen får mindre blod når du løper? # Glatt muskulatur gjør blodårene dit trangere # Tarmen slutter å leve|Blodet renner ned i beina|Hjertet slår saktere # Kroppen styrer blodet dit behovet er størst. Derfor er det ubehagelig å løpe hardt rett etter et stort måltid.`]],
  X: [["345", 1.6, r => { const arm = r.av([4, 5]), under = r.av([30, 35, 40]), last = r.av([20, 30, 40, 50, 60]); return regne(`Biceps fester seg ${arm} cm fra albueleddet. Hånda er ${under} cm fra leddet og holder en last på ${last} N. Se bort fra vekten av armen.\n\nHvor stor kraft må biceps dra med?`, last * under / arm, [{ t: "Kraft ganger arm er like stort på begge sider av leddet." }, { t: `$F \\cdot ${arm}\\text{ cm} = ${last}\\text{ N} \\cdot ${under}\\text{ cm}$` }, { t: `$F = \\frac{${last} \\cdot ${under}}{${arm}} = ${tall(last * under / arm)}\\text{ N}$. Muskelen sitter nær leddet og må derfor dra mye hardere enn lasten veier.` }], { enhet: "N", hint: "Regn ut last ganger avstand, og del på avstanden fra leddet til festet." }); }], ["12", 1.6, r => { const x = r.av([["Hjertet, blodårene og blodet", "Sirkulasjonssystemet"], ["Munn, magesekk, tarm, lever og bukspyttkjertel", "Fordøyelsessystemet"], ["Nyrer, urinledere, blære og urinrør", "Urinveiene"], ["Hjerne, ryggmarg og nerver", "Nervesystemet"], ["Luftrør, bronkier og lunger", "Åndedrettssystemet"], ["Hypofyse, skjoldbruskkjertel og binyrer", "Hormonsystemet"], ["Lymfeknuter, milt og hvite blodceller", "Immunsystemet"], ["Knokler, ledd og leddbånd", "Skjelettet"]]), alle = ["Sirkulasjonssystemet", "Fordøyelsessystemet", "Urinveiene", "Nervesystemet", "Åndedrettssystemet", "Hormonsystemet", "Immunsystemet", "Skjelettet"]; return { type: "valg", sp: `Hvilket organsystem er dette?\n\n${x[0]}`, svar: x[1], feil: r.trekk(alle.filter(a => a !== x[1]), 3), hint: "Hva gjør organene sammen?", losning: `${x[0]} hører til **${x[1].toLowerCase()}**.` }; }]],
  rask: `Dekker overflater # epitel # bindevev|nervevev|muskel
Muskel til bein # sene # leddbånd|brusk|nerve
Bein til bein # leddbånd # sene|muskel|epitel
Muskel i tarmen # glatt # skjelett|stripete|viljestyrt
Blod er # bindevev # epitel|muskel|nervevev
Største organ # hud # lever|hjerne|hjerte
Bøyer albuen # biceps # triceps|mellomgulv|hjerte
Strekker albuen # triceps # biceps|mellomgulv|tunge
Griper aktinet # myosin # kollagen|keratin|insulin
Energi til muskelen # ATP # ADH|DNA|HPV
Flere vev sammen # organ # celle|organell|molekyl
Styrkeprotein i sener # kollagen # keratin|insulin|amylase`
});

/* ============================== SIRKULASJON ============================== */
bio({
  id: "bi1-sirkulasjon", navn: "Blodomløpet", ikon: "❤️", om: "Hjertet, blodårene og blodet, og hvordan de følger med på det kroppen trenger.", tips: "Følg blodet: Hvilken vei går det, og har det mye eller lite oksygen?",
  forklar: () => [
    { t: "Legg to fingre på håndleddet. Hvert slag du kjenner, er en trykkbølge fra hjertet. En celle på noen mikrometer får oksygen ved diffusjon, men du er for stor til det. Derfor må blodet frakte stoffene nesten helt fram til hver eneste celle.", f: F.bilde("blodomlop", { navn: ["hjerte", "lunger", "arterier", "vener", "kapillar"] }) },
    { t: "Hjertet er **to pumper** som arbeider samtidig. Trykk på delene og følg blodet: Fra kroppen til **høyre** forkammer, ned i høyre hjertekammer og ut til lungene. Tilbake til **venstre** forkammer, ned i venstre hjertekammer og ut i aorta. Høyre og venstre er sett fra personen, ikke fra deg.", f: F.bilde("hjerte", { utforsk: true }) },
    { t: "**Det lille kretsløpet** går til lungene, **det store** til resten av kroppen. Venstre hjertekammer har tykkest vegg, fordi det skal presse blodet helt ut til tærne. **Vanlig feil:** å tro at arterier alltid har oksygenrikt blod. Arterier fører blod **bort fra** hjertet. Lungearterien fører blod med lite oksygen.", f: F.bilde("blodomlop", { navn: ["lille", "store", "lungepuls", "lungeven"] }) },
    { t: "Årene er bygd for hver sin jobb. **Arterier** har tykk, elastisk vegg og tåler høyt trykk. **Kapillærer** har vegg på bare én celle, så stoffer kan passere. **Vener** har lavt trykk og klaffer som hindrer blodet i å renne tilbake.", f: F.bilde("blodarer", { navn: ["arterie", "kapillar", "vene", "muskel", "klaff"] }) },
    { t: "**Blodtrykket** oppgis med to tall, for eksempel 120/80 mmHg: trykket når hjertet trekker seg sammen (**systole**), og når det slapper av (**diastole**). **Sinusknuten** i høyre forkammer er hjertets egen taktgiver. Nerver og adrenalin kan øke takten.", f: kurver([["trykk", [[0, 80], [.12, 120], [.3, 104], [.8, 80], [.92, 120], [1.1, 104], [1.6, 80]], "rod", [0.2, 117, "start"]]], { y: "trykk i en arterie (mmHg)", x: "tid (sekunder)", xt: [0, 0.4, 0.8, 1.2, 1.6], fraNull: false }) },
    { t: "Hvor mye blod pumper hjertet? **Minuttvolum = slagvolum ganger puls**. I ro: 70 mL ganger 70 slag per minutt er 4900 mL, altså nesten 5 liter. Det er omtrent alt blodet du har. Øk anstrengelsen i modellen. Hva skjer med pulsen?", f: F.sim("puls", { i: 0, a: 17 }, { vis: ["i"] }) },
    { t: "Blodet er omtrent 55 % **plasma** og 45 % celler. **Røde blodceller** bærer oksygen med **hemoglobin**, som inneholder jern. **Hvite** forsvarer deg, og **blodplater** tetter sår. Når nyrene merker lite oksygen, sender de ut hormonet **EPO**, og beinmargen lager flere røde blodceller.", f: F.bilde("blodprove", { navn: true }) },
    { t: "I kapillærene presses litt væske ut til cellene. Mesteparten går tilbake til blodet, og resten samles i **lymfeårene** og føres tilbake til en vene ved kragebeinet. **Husk:** høyre side til lungene, venstre til kroppen. Arterie bort, vene tilbake, kapillær for utveksling.", f: F.flyt(["Høyre hjertekammer", "Lungearterie, lunger, lungevene", "Venstre forkammer og hjertekammer", "Aorta, arterier, kapillærer", "Vener, hulvene, høyre forkammer"], { farger: ["bla", "lilla", "rod", "rod", "bla"], ring: true }) }
  ],
  Q: `1 # Hvilken del av hjertet pumper blodet ut til kroppen? # Venstre hjertekammer # Høyre hjertekammer ~ Det pumper til lungene.|Høyre forkammer|Venstre forkammer # Venstre hjertekammer har tykkest vegg og sender blodet ut i aorta. #  # hjerte
1 # Hva gjør en arterie? # Fører blod bort fra hjertet # Fører alltid oksygenrikt blod ~ Lungearterien fører oksygenfattig blod.|Fører blod til hjertet|Slipper oksygen rett ut i cellene # Navnet handler om retningen, ikke om oksygenet.
1 # Hva frakter hemoglobin? # Oksygen # Hormoner|Bakterier|Galle # Hemoglobin i de røde blodcellene binder oksygen i lungene og slipper det i vevet.
1 # Hvor i blodomløpet skjer utvekslingen av stoffer med cellene? # I kapillærene # I aorta|I hjertekamrene|I hulvenene # Veggen er bare én celle tykk, og blodet går sakte.
1 # Hva er oppgaven til blodplatene? # Å starte levringen når du blør # Å frakte oksygen|Å drepe bakterier|Å bære hormoner # De klumper seg sammen og setter i gang dannelsen av trådene som holder sårskorpen på plass.
2 # Hvorfor har vener klaffer? # Trykket er lavt, og blodet kan ellers renne tilbake # De skal stoppe bakterier|De skal øke trykket i hjertet|De hindrer oksygenet i å lekke ut # Musklene i beina klemmer på venene når du går, og klaffene sørger for at blodet bare går oppover.
2 # Hvilken åre fører oksygenrikt blod til hjertet? # Lungevenen # Lungearterien|Nedre hulvene|Aorta # Venen går til hjertet, og blodet har nettopp vært i lungene. Aorta fører blodet bort.
2 # Hva hører du som «dunk-dunk» når du lytter på hjertet? # Klaffene som lukker seg # Blodet som treffer lungene|Veggene i forkamrene som gnisser|Sinusknuten # Første lyd er seilklaffene, andre lyd er lommeklaffene.
2 # Hvor starter det elektriske signalet for hvert hjerteslag? # I sinusknuten i høyre forkammer # I lillehjernen|I venstre hjertekammer|I aorta # Taktgiveren sender signaler av seg selv. Nerver og hormoner kan endre takten.
2 # Hva er riktig om blodtrykket 120/80? # 120 er trykket når hjertet trekker seg sammen # 80 er pulsen|120 er antall slag per minutt|80 er trykket i venene # Det høyeste tallet er det systoliske trykket, det laveste er det diastoliske.
2 # Hva gjør kransarteriene? # Gir hjertemuskelen blod # Fører blodet til hjernen|Tar blodet fra beina|Fører lymfe til hjertet # Hjertet får ikke oksygen nok fra blodet som passerer gjennom kamrene. Blir en kransarterie tett, får personen hjerteinfarkt.
3 # Hvorfor er veggen i høyre hjertekammer tynnere enn i venstre? # Lungene er nær og har lavere motstand # Høyre side får mindre blod|Høyre side slår sjeldnere|Høyre side er eldst # Begge sidene pumper like mye blod, men det kreves lavere trykk for å nå lungene.
3 # Hvorfor blir mange svimle når de reiser seg raskt? # Blodtrykket til hjernen faller et øyeblikk # Hjertet stopper noen sekunder|Hjernen får for mye blod|Lungene får ikke tak i nok luft # Blodet synker ned i beina. Etter et øyeblikk retter pulsen og blodårene opp trykket.
3 # En utholdenhetsutøver har hvilepuls på 42. Hvorfor kan hun likevel ha normalt minuttvolum? # Slagvolumet er større # Hun trenger ikke oksygen i ro|Hun har flere hjertekamre|Blodet hennes har ikke celler # 42 slag ganger 120 mL er omtrent 5 liter. Trening gir et større og sterkere venstre hjertekammer.
3 # Hvorfor går blodet saktest i kapillærene, selv om hver kapillær er så smal? # Samlet tverrsnitt av alle kapillærene er enormt # Kapillærene er lengst fra hjernen|Blodcellene stopper for å dele seg|Trykket er høyest der # Blodet fordeles på milliarder av små årer. Den lave farten gir tid til diffusjon.
3 # Hva skjer med oksygenopptaket når karbonmonoksid (CO) binder seg til hemoglobinet? # Blodet kan frakte mindre oksygen # Blodet kan frakte mer oksygen|Cellene lager mer ATP|Blodet får flere blodplater # CO sitter omtrent 200 ganger sterkere enn oksygen. Derfor er røyk i lukkede rom så farlig, selv om gassen verken lukter eller synes.
4 # Et barn er født med hull i skilleveggen mellom hjertekamrene. Hva er problemet? # Oksygenrikt og oksygenfattig blod blandes, og hjertet må arbeide mer # Blodet går aldri til lungene|Barnet mangler hemoglobin|Barnet har ikke puls # Trykket er høyest til venstre, så blod presses over til høyre side og pumpes på nytt til lungene. Mange slike hull lukker seg selv eller blir operert.
4 # En person har lite jern i kroppen over lang tid. Hva merker personen trolig? # Slapphet, fordi blodet frakter mindre oksygen # Høyere puls, fordi blodet blir for tykt|Bedre utholdenhet|Flere infeksjoner av virus i hjertet # Uten jern kan ikke kroppen lage nok hemoglobin. Tilstanden heter jernmangelanemi.
4 # Hvorfor drar noen utøvere på høydetrening? # Lite oksygen gir mer EPO og flere røde blodceller # Lufta i høyden har mer oksygen|Hjertet slår saktere og sparer energi|Kulda gjør blodet tynnere # Virkningen varer noen uker. Å ta EPO som medisin for dette er doping, og blodet kan bli farlig tykt.
4 # Hvorfor får noen hovne ankler etter å ha stått stille hele dagen? # Væske presses ut av kapillærene og samles i vevet # Musklene i leggen vokser|Lymfen presses ned fra magen|Arteriene fører mindre blod til foten # Trykket i venene i beina øker når leggmusklene ikke pumper. Mer væske går ut enn lymfen rekker å ta unna.
5 # Hos en pasient er trykket i lungearterien mye høyere enn normalt. Hvilken del av hjertet får størst belastning? # Høyre hjertekammer # Venstre hjertekammer|Venstre forkammer|Aorta # Høyre hjertekammer må pumpe mot det høye trykket. Muskelen blir etter hvert tykkere.
5 # Forskere gir en medisin som halverer pulsen, men slagvolumet øker med 50 %. Hva skjer med minuttvolumet? # Det synker til 75 % # Det er uendret|Det øker til 150 %|Det synker til 50 % # 0,5 · 1,5 = 0,75.
35 # Hva finnes i plasma? # Vann|Glukose|Hormoner # Hemoglobin i store mengder|DNA fra de røde blodcellene # Hemoglobinet er inne i de røde blodcellene, som ikke har kjerne.`,
  P: `1 # Hjertet er to pumper som slår samtidig. # Høyre og venstre side av hjertet slår annenhver gang.
12 # Lungearterien fører blod med lite oksygen. # Alle arterier fører blod med mye oksygen.
2 # Blodet i venene er mørkerødt. # Blodet i venene er blått.
23 # Hjertemuskelen får blod gjennom kransarteriene. # Hjertemuskelen får oksygen bare fra blodet inne i kamrene.
3 # Begge hjertekamrene pumper like mye blod per minutt. # Venstre hjertekammer pumper mye mer blod per minutt enn høyre.
4 # Lymfesystemet fører væske fra vevet tilbake til blodet. # Lymfesystemet fører oksygen fra hjertet til hjernen.`,
  B: `1 # arterie # blodåre som fører blod bort fra hjertet # arterier|pulsåre
1 # vene # blodåre som fører blod til hjertet # vener
1 # kapillær # den tynneste blodåren, der stoffer byttes med cellene # kapillærer|hårrør
1 # hemoglobin # proteinet som binder oksygen i røde blodceller # =
2 # aorta # den største arterien, fra venstre hjertekammer # hovedpulsåren
2 # sinusknuten # hjertets egen taktgiver # sinusknute
2 # slagvolum # mengden blod som pumpes ut i ett hjerteslag # slagvolumet
2 # minuttvolum # mengden blod hjertet pumper ut på ett minutt # minuttvolumet
3 # systole # fasen der hjertet trekker seg sammen # =
3 # diastole # fasen der hjertet slapper av og fylles # =
3 # lymfe # vevsvæske som er samlet opp og føres tilbake til blodet # =
4 # EPO # hormon fra nyrene som får beinmargen til å lage flere røde blodceller # erytropoietin
4 # anemi # for lite hemoglobin i blodet # blodmangel`,
  D: `12 # hjerte # vkammer # kammeret som pumper blodet ut til hele kroppen
12 # hjerte # hkammer # kammeret som pumper blodet til lungene
12 # hjerte # hforkammer # rommet som tar imot blodet fra kroppen
12 # hjerte # vforkammer # rommet som tar imot blodet fra lungene
12 # hjerte # aorta # den største arterien i kroppen
123 # hjerte # lungepulsaare # åren som fører oksygenfattig blod bort fra hjertet
123 # hjerte # seilklaff # klaffen mellom forkammer og hjertekammer
123 # hjerte # lommeklaff # klaffen der blodet går ut av hjertekammeret
2 # hjerte # skillevegg # veggen som holder de to blodstrømmene fra hverandre
12 # blodarer # arterie # åren som tåler høyest trykk
12 # blodarer # vene # åren med lavt trykk og klaffer
12 # blodarer # kapillar # åren der veggen er bare én celle tykk
23 # blodarer # klaff # det som hindrer blodet i å renne tilbake
123 # hjerte # lungevene # årene som fører oksygenrikt blod tilbake til hjertet
12 # blodomlop # lunger # stedet der blodet tar opp oksygen
12 # blodomlop # kropp # stedet der blodet gir fra seg oksygen
12 # blodomlop # arterier # årene som fører blod ut til kroppen
12 # blodomlop # vener # årene som fører blodet fra kroppen til hjertet
12 # blodomlop # kapillar # de tynneste årene, der stoffene byttes`,
  R: `12 # Følg blodet fra kroppen og til det er på vei ut i aorta. # hulvenene|høyre forkammer|høyre hjertekammer|lungearterien|lungene|lungevenene|venstre forkammer|venstre hjertekammer # Blodet går gjennom høyre side, lungene og venstre side, alltid i denne rekkefølgen.
23 # Sett blodårene i rekkefølge fra hjertet, ut i kroppen og tilbake. # aorta|arterier|arterioler|kapillærer|venoler|vener|hulvenene # Trykket faller hele veien.
34 # Du reiser fra kysten til høyfjellet. Sett reaksjonene i rekkefølge. # Lufta inneholder færre oksygenmolekyler per liter|Oksygennivået i blodet synker|Nyrene slipper ut mer EPO|Beinmargen lager flere røde blodceller|Blodet kan frakte mer oksygen # Det tar uker før antallet røde blodceller har økt merkbart. Pulsen og pusten øker med en gang.`,
  A: `12 # Koble delen av blodet til oppgaven. # røde blodceller = frakter oksygen|hvite blodceller = forsvarer mot mikrober|blodplater = starter levringen|plasma = frakter næring, hormoner og avfall
34 # Koble tilstanden til årsaken. # hjerteinfarkt = en kransarterie er tett|anemi = for lite hemoglobin|åreknuter = klaffene i venene svikter|høyt blodtrykk = stor motstand i trange arterier|hjerneslag = blodtilførselen til hjernen svikter`,
  Y: `23 # Blodet fra kroppen kommer inn i [høyre|venstre] forkammer og pumpes til [lungene|leveren|hjernen]. Der [gir det fra seg|tar det opp|lager det] karbondioksid. Så går det til venstre side og ut i [aorta|hulvenen|lungearterien]. # Høyre side til lungene, venstre side til kroppen.
34 # Når du løper, øker både [pulsen|blodmengden|antall kamre] og [slagvolumet|plasmaet|hemoglobinet i hver celle]. Arteriolene til musklene [utvider seg|trekker seg sammen|lukkes helt], så de får mer blod. # Minuttvolumet kan øke fra 5 til over 20 liter.`,
  S: [{ g: "123", sp: "Sorter kjennetegnene.", sp1: "Hvilken blodåre passer dette til?", k: ["Arterie", "Vene", "Kapillær"], t: `0 # tykk vegg med mye muskel # må tåle høyt trykk
0 # høyt trykk og kjennbar puls # nær pumpen
0 # fører blod bort fra hjertet # det er selve definisjonen
1 # har klaffer # trykket er lavt
1 # fører blod mot hjertet # det er selve definisjonen
1 # inneholder mesteparten av blodet når du hviler # venene er vide og ettergivende
2 # vegg på én celle # kort vei for diffusjon
2 # røde blodceller må gå på rekke # svært liten diameter
2 # oksygen og næring går ut til cellene # her skjer utvekslingen` }, { g: "1234", sp: "Sorter: fører åren oksygenrikt eller oksygenfattig blod?", k: ["Oksygenrikt", "Oksygenfattig"], t: `0 # aorta # kommer fra venstre hjertekammer
0 # lungevenen # kommer fra lungene
0 # kransarteriene # går ut fra aorta
0 # nyrearterien # går ut fra aorta
1 # lungearterien # på vei til lungene
1 # nedre hulvene # kommer fra kroppen
1 # øvre hulvene # kommer fra hodet og armene
1 # nyrevenen # på vei tilbake til hjertet`, hint: "Hvor kommer blodet fra: lungene eller resten av kroppen?" }],
  K: [[() => F.tabell([["", "Åre 1", "Åre 2", "Åre 3"], ["trykk (mmHg)", "95", "25", "6"], ["vegg", "tykk", "1 celle", "tynn"], ["fart (cm/s)", "30", "0,05", "15"]]), "Tabellen viser målinger i tre slags blodårer (omtrentlige tall).", `12 # Hvilken åre er en kapillær? # Åre 2 # Åre 1|Åre 3|Ingen av dem # Veggen er én celle tykk, og farten er svært lav.
23 # Hva er fordelen med den lave farten i åre 2? # Det blir tid til diffusjon # Blodet blir varmere|Klaffene får hvile|Trykket stiger # Stoffene skal rekke å bytte plass mellom blod og vev.
45 # Trykket i åre 3 er 6 mmHg. Hva får blodet opp fra beina likevel? # Muskler som klemmer på venene, og klaffer # Tyngdekraften|Høyt oksygeninnhold|Et ekstra hjerte i leggen # Når leggmuskelen strammes, presses blodet videre, og klaffene stenger veien tilbake. Pusten hjelper også.`], [() => kurver([["trent", [[0, 50], [2, 110], [4, 125], [6, 128], [8, 80], [10, 58]], "gronn"], ["utrent", [[0, 72], [2, 145], [4, 168], [6, 175], [8, 135], [10, 105]], "rod"]], { y: "puls (slag/min)", x: "minutter", fraNull: false }), "To elever sykler med samme belastning i seks minutter og hviler så. Grafen viser pulsen (x: minutter).", `23 # Hva er forskjellen mellom de to etter fire minutters hvile (ved 10 minutter)? # Pulsen til den trente er nær hvilepulsen # Begge har samme puls|Den utrente er nede i hvilepuls|Den trente har høyest puls # Den trente er på 58 mot 50 i hvile. Den utrente er på 105 mot 72.
45 # De arbeider like hardt, men den trente har lavere puls. Hva er forklaringen? # Hvert slag pumper mer blod # Den trente bruker ikke oksygen|Den trente har mindre blod|Måleren er feil # Samme minuttvolum kan nås med færre slag når slagvolumet er større.
5 # Kan du slutte fra grafen at trening er årsaken til forskjellen? # Nei, det er bare to personer og andre forskjeller kan spille inn # Ja, for linjene krysser ikke|Ja, for den trente har lavest hvilepuls|Nei, for puls kan ikke måles # Alder, arv, helse og størrelse kan også virke. En studie måtte ha fulgt mange personer før og etter en treningsperiode.`]],
  X: [["23", 3, r => { const s = r.av([60, 65, 70, 75, 80, 90, 100, 110]), p = r.av([50, 60, 70, 80, 100, 120, 150]); return regne(`Slagvolumet er ${s} mL, og pulsen er ${p} slag per minutt.\n\nHvor stort er minuttvolumet? Svar i liter per minutt.`, avr(s * p / 1000, 2), `$${s}\\text{ mL} \\cdot ${p} = ${tall(s * p)}\\text{ mL} = ${tall(avr(s * p / 1000, 2))}\\text{ L}$ per minutt.`, { enhet: "L/min", tol: .06, hint: "Gang slagvolum med puls, og del på 1000 for å få liter." }); }],
    ["345", 2.5, r => { const s = r.av([60, 70, 80, 100, 120, 125]), p = r.av([40, 48, 50, 60, 80, 90]), m = s * p; return r.sjanse(.5) ? regne(`Minuttvolumet er ${tall(m / 1000)} L, og slagvolumet er ${s} mL.\n\nHva er pulsen?`, p, `$\\text{puls} = \\frac{\\text{minuttvolum}}{\\text{slagvolum}} = \\frac{${tall(m)}\\text{ mL}}{${s}\\text{ mL}} = ${p}$ slag per minutt.`, { enhet: "slag/min", hint: "Gjør om til samme enhet, og del minuttvolumet på slagvolumet." }) : regne(`Minuttvolumet er ${tall(m / 1000)} L, og pulsen er ${p} slag per minutt.\n\nHvor stort er slagvolumet?`, s, `$\\frac{${tall(m)}\\text{ mL}}{${p}} = ${s}\\text{ mL}$.`, { enhet: "mL", hint: "Gjør om minuttvolumet til milliliter først." }); }],
    ["12", 1.5, r => { const t = r.av([10, 15, 20, 30]), p = r.av([60, 72, 84, 96, 120, 132]), k = p * t / 60; return regne(`Du teller ${k} pulsslag på ${t} sekunder.\n\nHva er pulsen per minutt?`, p, `Det går ${60 / t} perioder på ${t} sekunder i ett minutt: $${k} \\cdot ${60 / t} = ${p}$ slag per minutt.`, { enhet: "slag/min", hint: "Hvor mange slike perioder er det i 60 sekunder?" }); }],
    ["23", 1.3, r => { const i = r.av([30, 40, 50, 60, 70, 80, 90]), a = 17, v = SIM.puls.verdi({ i, a }).puls; return { type: "sim", sp: `En person på 17 år vil trene med en puls på omtrent ${v} slag per minutt. Still inn hvor hardt personen må arbeide.`, sim: "puls", start: { i: 0, a }, maal: { puls: [v - 4, v + 4] }, riktige: { i, a }, vis: ["i"], hint: "Se på pulsen mens du drar i glideren.", losning: `Ved rundt ${i} % av det personen klarer, er pulsen omtrent ${v}. Pulsen øker fordi musklene trenger mer oksygen.` }; }]],
  rask: `Bort fra hjertet # arterie # vene|kapillær|lymfeåre
Til hjertet # vene # arterie|kapillær|aorta
Tynnest vegg # kapillær # arterie|vene|aorta
Binder oksygen # hemoglobin # insulin|plasma|kollagen
Pumper til lungene # høyre kammer # venstre kammer|aorta|milten
Pumper til kroppen # venstre kammer # høyre kammer|hulvenen|forkammeret
Hjertets taktgiver # sinusknuten # seilklaffen|aorta|milten
70 mL · 60 slag # 4,2 L # 42 L|1,3 L|0,42 L
Hindrer tilbakeløp # klaff # knute|plate|kjertel
Hormon fra nyrene # EPO # ADH|TSH|insulin
Hovedpulsåren # aorta # hulvene|lungevene|kapillær
For lite hemoglobin # anemi # astma|kols|gikt`
});

/* ============================== GASSUTVEKSLING ============================== */
bio({
  id: "bi1-gassutveksling", navn: "Lungene og gassutveksling", ikon: "🫁", om: "Hvordan oksygen kommer inn, karbondioksid ut, og hva som styrer pusten.", tips: "Gassene diffunderer fra høyt til lavt partialtrykk. Hvor er det mest?",
  forklar: () => [
    { t: "Hold pusten noen sekunder ekstra og kjenn etter. Trangen til å puste kommer ikke mest av at oksygenet tar slutt, men av at **karbondioksid** hoper seg opp. Cellene bruker O₂ og lager CO₂ hele tiden i **celleåndingen**: " + kjem("C6H12O6 + 6 O2 -> 6 CO2 + 6 H2O") + ".", f: F.flyt(["Pust inn: O₂ til lungeblærene", "O₂ over i blodet", "Cellene bruker O₂ og lager CO₂", "CO₂ med blodet til lungene", "Pust ut: CO₂ ut i lufta"], { farger: ["bla", "rod", "oransje", "lilla", "graa"], ring: true }) },
    { t: "Trykk på delene og følg lufta: strupehodet, luftrøret, bronkiene og de små bronkiolene, til de 300–500 millioner **alveolene** (lungeblærene). Flimmerhår og slim i luftveiene frakter støv og mikrober oppover og ut.", f: F.bilde("lunger", { utforsk: true }) },
    { t: "Hvordan kommer lufta inn? Lungene har ingen muskler. **Mellomgulvet** trekker seg sammen og går ned, og ribbeina løftes. Da blir brystkassen **større**, trykket i lungene faller, og luft strømmer inn. Når du puster rolig ut, slapper musklene av. **Vanlig feil:** å tro at brystkassen utvides fordi lufta kommer inn. Det er omvendt.", f: spalter([["Inn", "bla", ["mellomgulvet ned", "volumet øker", "trykket faller", "luft strømmer inn"]], ["Ut i ro", "graa", ["mellomgulvet slapper av", "volumet minker", "trykket stiger", "luft strømmer ut"]]]) },
    { t: "I alveolene er veien fra luft til blod under en tusendels millimeter. O₂ **diffunderer** dit partialtrykket er lavest, altså inn i blodet. CO₂ går motsatt vei. Gassen beveger seg av seg selv, uten ATP.", f: F.bilde("alveole", { navn: ["oksygen", "karbondioksid", "vegg", "harror", "fattig"] }) },
    { t: "Fire ting gjør gassutvekslingen rask: **stor overflate** (alveolene har til sammen areal som en leilighet, omtrent 70 m²), **tynn vegg**, **fuktig hinne** og **stor forskjell** i partialtrykk. Pusten fornyer lufta, og hjertet fornyer blodet, så forskjellen holder seg.", f: F.tabell([["Partialtrykk (kPa)", "O₂", "CO₂"], ["luft i alveolene", "13", "5,3"], ["blod på vei til lungene", "5,3", "6"], ["blod fra lungene", "13", "5,3"]]) },
    { t: "Mengden luft per minutt er **pustevolum ganger pustefrekvens**. I ro er det omtrent 0,5 L ganger 14, altså 7 L per minutt. Still på modellen til du får 60 L per minutt, som når du løper. Gikk det best med dypere eller raskere pust?", f: F.sim("pust") },
    { t: "Pusten styres fra **hjernestammen**. Sansecellene måler mest **CO₂ og pH**. Når CO₂ løses i blodet, blir det surere, og signalet om å puste sterkere går til mellomgulvet. Derfor kan du ikke holde pusten til du får skade av det, men å puste raskt før dykking er farlig: Det fjerner CO₂ og dermed varselet, og du kan besvime under vann.", f: F.flyt(["Muskler arbeider, CO₂ øker", "Blodet blir litt surere", "Hjernestammen merker det", "Du puster dypere og raskere", "CO₂ synker igjen"], { farger: ["oransje", "rod", "lilla", "bla", "gronn"], ring: true }) },
    { t: "Oksygenet fraktes nesten bare av **hemoglobin**. CO₂ går mest som hydrogenkarbonat i plasma. Røyk og forurensning kan ødelegge veggene mellom alveolene, og da blir overflaten mindre. Det heter **kols**. Ved **astma** blir bronkiolene trange. **Husk:** Stor overflate, tynn vegg, stor forskjell.", f: F.bilde("roykelunger", { navn: ["frisk", "royk", "kols"] }) }
  ],
  Q: `1 # Hvor går oksygenet over i blodet? # I alveolene # I luftrøret|I bronkiene|I mellomgulvet # Bare der er veggen tynn nok, og overflaten stor nok. #  # lunger
1 # Hvilken muskel er viktigst når du puster inn? # Mellomgulvet # Biceps|Hjertet|Lungemuskelen # Lungene har ingen egne muskler som trekker inn luft.
1 # Hvilken gass lager cellene som avfall? # Karbondioksid # Oksygen|Nitrogen|Hydrogen # CO₂ dannes i celleåndingen og pustes ut.
1 # Hvordan går gassene mellom alveolene og blodet? # Ved diffusjon # Med pumper som bruker ATP|Ved osmose|Ved eksocytose # Gassene går fra høyt til lavt partialtrykk.
1 # Hva holder luftrøret åpent? # Ringer av brusk # Viljestyrte muskler|Slim|Trykket fra blodet # Brusken er stiv nok til at røret ikke klapper sammen når du puster inn.
2 # Hva skjer med trykket i lungene når brystkassen utvider seg? # Det faller # Det stiger|Det er uendret|Det blir null # Samme mengde gass får større plass. Lavere trykk inni enn ute får luft til å strømme inn.
2 # Hvorfor inneholder lufta du puster ut, fortsatt rundt 16 % oksygen? # Kroppen rekker bare å ta opp en del av oksygenet # Du puster ut bare nitrogen|Cellene lager oksygen|Oksygenet blir til nitrogen # Innåndingsluft har 21 %. Forskjellen er det som er tatt opp. Derfor kan munn-til-munn-pusting hjelpe andre.
2 # Hva gjør flimmerhårene i luftveiene? # Frakter slim og støv oppover # Tar opp oksygen|Varmer blodet|Lager alveoler # De slår i takt mot svelget. Tobakksrøyk lammer dem, og derfor hoster røykere.
2 # Hva er det viktigste signalet for å øke pusten? # Mer CO₂ i blodet # Mindre nitrogen i lufta|Mer glukose i blodet|Mindre vann i lungene # Mer CO₂ gjør blodet surere. Det merkes i hjernestammen og i sanseceller i store arterier.
2 # Hva er riktig om partialtrykket av O₂ i blodet som kommer til lungene? # Det er lavere enn i alveolene # Det er høyere enn i alveolene|Det er alltid null|Det er likt som i alveolene # Cellene har brukt oksygen. Derfor går O₂ inn i blodet.
3 # Hvorfor er alveolene små og mange i stedet for noen få store? # Samlet overflate blir større # De holder bedre på CO₂|De får plass til mer brusk|Store blærer kan ikke lages av celler # Mange små kuler har mye mer overflate enn én stor med samme volum.
3 # Hvorfor er det farlig å puste raskt mange ganger før du dykker? # CO₂ blir så lavt at pustetrangen kommer for sent # Lungene kan sprekke av for mye oksygen|Blodet blir for tykt|Nitrogenet i lufta blir giftig # Oksygenet kan ta slutt før kroppen sier fra, og dykkeren besvimer. Dykk aldri alene.
3 # Hvorfor er det nyttig at blodet hele tiden strømmer forbi alveolene? # Forskjellen i partialtrykk opprettholdes # Lufta blir varmere|Alveolene får muskelkraft|Oksygenet blir lettere # Sto blodet stille, ville trykket blitt likt på begge sider, og diffusjonen stoppet.
3 # Ved kols ryker veggene mellom alveolene. Hvorfor blir personen andpusten? # Overflaten for gassutveksling er mindre # Hjertet slår for sakte|Luftrøret er borte|Lungene får for mye oksygen # Færre og større hulrom gir mindre areal. Skaden går ikke tilbake, men blir langsommere hvis man slutter å røyke.
3 # Hvorfor puster du fortere en stund etter at du har stoppet å løpe? # CO₂ og melkesyre fra arbeidet må håndteres # Du mangler nitrogen|Lungene er blitt større|Musklene har tatt slutt på vannet # Kroppen fyller også opp ATP og oksygenlagrene i musklene igjen.
4 # Et barn er født for tidlig og mangler stoffet surfaktant, som minsker overflatespenningen. Hva er problemet? # Alveolene klapper sammen # Barnet får for mye CO₂ i lufta|Luftrøret mangler brusk|Hemoglobinet blir ødelagt # Vannhinnen i alveolene trekker dem sammen. Barnet får surfaktant som medisin og hjelp til å puste.
4 # På en fjelltopp på 5500 m er lufttrykket omtrent halvparten. Hva skjer? # Mindre O₂ diffunderer over i blodet # Lufta har bare 10 % oksygen|Diffusjonen snur og O₂ går ut|Hemoglobinet binder nitrogen # Andelen oksygen er fortsatt 21 %, men partialtrykket er halvert, så forskjellen mellom luft og blod er mindre.
4 # Hvorfor er CO₂ i blodet en bedre «måler» for pusten enn O₂ i vanlige forhold? # Små endringer i CO₂ merkes straks på pH # O₂ kan ikke måles av kroppen|CO₂ er lettere enn O₂|Kroppen lager ikke O₂ # Hemoglobinet er nesten mettet selv når O₂ faller en del. CO₂ varierer derimot tydelig med hvor mye du arbeider.
4 # Hvorfor puster en person med lungebetennelse raskere? # Væske i alveolene gjør veien for diffusjon lengre # Bakteriene bruker opp nitrogenet|Lungene lager mer CO₂|Mellomgulvet har vokst # Tykkere lag gir langsommere diffusjon. Kroppen prøver å ta igjen ved å puste mer.
5 # Person A puster 12 ganger 0,5 L og person B 24 ganger 0,25 L per minutt. Hvem får mest frisk luft til alveolene når 0,15 L av hvert pust blir i luftveiene? # A # B|Like mye|Ingen av dem får noe # A: 12 · 0,35 = 4,2 L. B: 24 · 0,10 = 2,4 L. Dype pust er mer effektive enn grunne.
5 # To like lange turer på tredemølle, den ene med ekstra CO₂ i lufta og den andre med litt mindre O₂. Hvilken får trolig pusten til å øke mest? # Den med ekstra CO₂ # Den med mindre O₂|Begge like mye|Ingen av dem # CO₂ er det viktigste signalet. Litt mindre O₂ merkes lite før nivået faller mye.
34 # Hva øker farten på gassutvekslingen? # Større overflate|Tynnere vegg|Større forskjell i partialtrykk # Tykkere slimlag|Lavere blodstrøm # Dette kalles Ficks lov: Farten øker med areal og forskjell, og minker med avstand.`,
  P: `1 # Lufta strømmer inn fordi brystkassen blir større. # Brystkassen blir større fordi lufta strømmer inn.
12 # Lungene har ikke egne muskler som trekker lufta inn. # Lungene er store muskler.
2 # Innåndingslufta er mest nitrogen. # Innåndingslufta er mest oksygen.
2 # Utåndingslufta inneholder fortsatt oksygen. # Utåndingslufta inneholder bare karbondioksid.
3 # Planter driver celleånding både dag og natt. # Planter driver bare fotosyntese og ingen celleånding.
4 # Pusten kan styres av viljen en stund, men hjernestammen tar over. # Pusten styres bare av viljen.`,
  B: `1 # alveole # liten blære i lungene der gassene utveksles # alveoler|lungeblære|lungeblærer
1 # mellomgulvet # den viktigste muskelen for innpust # mellomgulv|diafragma
1 # celleånding # prosessen der cellene bruker oksygen til å lage ATP av sukker # =
2 # bronkie # stor grein av luftrøret inn til en lunge # bronkier
2 # partialtrykk # den delen av trykket som én gass i en blanding står for # =
2 # flimmerhår # små hår som frakter slim ut av luftveiene # =
3 # pustevolum # mengden luft i ett pust # tidevolum
3 # surfaktant # stoff som hindrer at alveolene klapper sammen # =
3 # kols # varig lungesykdom der veggene mellom alveolene ødelegges # KOLS
4 # vitalkapasitet # det største volumet du kan puste ut etter et maksimalt innpust # =`,
  D: `12 # lunger # luftror # røret med bruskringer
12 # lunger # alveoler # stedet der gassene går over i blodet
12 # lunger # mellomgulv # muskelen som gjør brystkassen større
123 # lunger # bronkie # den store greina inn til en lunge
123 # lunger # bronkioler # de tynne greinene ytterst i luftveiene
12 # lunger # strupehode # stedet der stemmebåndene sitter
123 # alveole # harror # den tynne blodåren som ligger inntil lungeblæren
123 # alveole # oksygen # gassen på vei fra lufta til blodet
123 # alveole # karbondioksid # gassen på vei fra blodet til lufta
23 # alveole # blodcelle # cellen som binder oksygenet
23 # alveole # vegg # det tynne laget gassene må gjennom`,
  R: `12 # Følg lufta inn. Sett delene i rekkefølge. # nesehulen|svelget|strupehodet|luftrøret|bronkie|bronkioler|alveoler # Lufta blir varmet, fuktet og renset på veien.
23 # Sett hendelsene i et innpust i rekkefølge. # Hjernestammen sender et signal|Mellomgulvet trekker seg sammen|Volumet i brystkassen øker|Trykket i lungene faller|Luft strømmer inn # Trykkforskjellen er årsaken til at lufta strømmer.
34 # Følg et oksygenmolekyl fra lufta til en muskelcelle. # inn i alveolen|gjennom veggen til kapillæren|festet til hemoglobin|gjennom venstre hjertekammer|ut av kapillæren i muskelen|inn i et mitokondrie # I mitokondriet er oksygenet det siste leddet i elektrontransporten og blir til vann.`,
  A: `12 # Koble delen til oppgaven. # alveoler = gassutveksling|mellomgulvet = gjør brystkassen større|flimmerhår = frakter ut støv og slim|bruskringer = holder luftrøret åpent|stemmebånd = lager lyd
34 # Koble sykdommen til det som er galt. # astma = bronkiolene trekker seg sammen og hovner opp|kols = veggene mellom alveolene er ødelagt|lungebetennelse = væske og betennelse i alveolene|kullosforgiftning = CO sitter på hemoglobinet`,
  Y: `23 # Når du puster inn, går mellomgulvet [ned|opp|bakover]. Volumet i brystkassen [øker|minker|er likt], så trykket [faller|stiger|er likt], og luft strømmer inn. # Når volumet av en gass øker, faller trykket.
34 # I musklene er partialtrykket av O₂ [lavt|høyt|null], fordi cellene [bruker|lager|pumper] oksygen. Derfor slipper hemoglobinet [oksygenet|karbondioksidet|jernet]. # Lavere pH og høyere temperatur i muskelen gjør at hemoglobinet slipper enda mer oksygen.`,
  S: [{ g: "123", sp: "Sorter: hva skjer når du puster inn, og hva skjer når du puster rolig ut?", k: ["Inn", "Ut"], t: `0 # mellomgulvet trekker seg sammen # det flyttes ned
0 # brystkassen blir større # ribbeina løftes
0 # trykket i lungene er lavere enn ute # derfor kommer luft inn
0 # musklene mellom ribbeina løfter brystkassen # volumet øker
1 # mellomgulvet slapper av # det buer opp igjen
1 # volumet i brystkassen minker # lungene trekker seg elastisk sammen
1 # trykket i lungene er høyere enn ute # derfor går luft ut` }, { g: "345", sp: "Sorter: gjør dette gassutvekslingen raskere eller langsommere?", k: ["Raskere", "Langsommere"], t: `0 # høyere puls under løping # blodet fornyes fortere
0 # dypere pust # mer frisk luft til alveolene
0 # flere åpne kapillærer rundt alveolene # større overflate i bruk
0 # høyere andel oksygen i lufta # større forskjell i partialtrykk
1 # væske i alveolene # lengre vei
1 # ødelagte alveolevegger # mindre overflate
1 # lavt lufttrykk på en høy fjelltopp # mindre forskjell i partialtrykk
1 # arrvev i lungene # tykkere vegg` }],
  K: [[() => F.tabell([["Gass", "Inn", "Ut i ro", "Ut ved løping"], ["O₂", "21 %", "16 %", "15 %"], ["CO₂", "0,04 %", "4 %", "5 %"], ["N₂", "78 %", "78 %", "78 %"]]), "Tabellen viser omtrent hva lufta inneholder.", `12 # Hvor mange prosentpoeng oksygen tas opp i ro? # 5 # 16|21|4 # 21 − 16 = 5.
23 # Hvorfor er andelen N₂ den samme inn og ut? # Cellene bruker ikke nitrogengass # Nitrogenet blir til oksygen|Nitrogen kan ikke pustes inn|Målingen er feil # Kroppen får nitrogen fra proteiner i maten, ikke fra lufta.
45 # Ved løping er andelene nesten like, men opptaket er mye større. Hva er forklaringen? # Mye mer luft passerer per minutt # Prosentene er feil|O₂ blir tatt opp gjennom huden|Cellene bruker mindre oksygen # Opptaket er andelen som tas opp, ganger luftmengden. Den kan øke fra 7 til over 100 L per minutt.`], [() => kurver([["hemoglobin", [[0, 0], [2, 24], [3.5, 50], [5.3, 75], [8, 90], [10.7, 96], [13, 98]], "rod"]], { y: "metning av hemoglobin (%)", x: "partialtrykk av O₂ (kPa)" }), "Grafen viser hvor mye oksygen hemoglobinet bærer (y) ved ulikt partialtrykk av O₂ i kPa (x).", `23 # Omtrent hvor mye av hemoglobinet er mettet ved 5,3 kPa, som i venene? # 75 % # 25 %|50 %|98 % # Les av ved 5,3 på x-aksen.
34 # Hvor stor del av oksygenet slippes når blodet går fra 13 til 5,3 kPa? # Omtrent en firedel # Nesten alt|Omtrent halvparten|Ingenting # Metningen faller fra 98 % til 75 %. Resten er en reserve til hardt arbeid.
5 # Partialtrykket i lungene faller fra 13 til 10,7 kPa på en fjelltur. Hvorfor merker mange det lite i ro? # Kurven er flat i toppen # Hemoglobinet virker best i kulde|Kroppen slutter å bruke oksygen|Hjertet slår saktere # Metningen faller bare fra 98 % til 96 %. Først lenger ned blir kurven bratt.`]],
  X: [["23", 3, r => { const v = r.av([.4, .5, .6, 1, 1.5, 2, 2.5]), f = r.av([10, 12, 15, 20, 25, 30, 40]); return regne(`En person puster ${f} ganger i minuttet, med ${tall(v)} L i hvert pust.\n\nHvor mange liter luft er det per minutt?`, avr(v * f, 1), `$${tall(v)}\\text{ L} \\cdot ${f} = ${tall(avr(v * f, 1))}\\text{ L}$ per minutt.`, { enhet: "L/min", hint: "Gang volumet i ett pust med antall pust." }); }],
    ["345", 2.5, r => { const v = r.av([.4, .5, .6, .8, 1]), f = r.av([10, 12, 15, 20, 30]), d = .15; return regne(`I hvert pust blir 0,15 L igjen i luftveiene og når ikke alveolene. En person puster ${f} ganger ${tall(v)} L i minuttet.\n\nHvor mye frisk luft når alveolene per minutt?`, avr((v - d) * f, 2), [{ t: `Per pust: ${tall(v)} L − 0,15 L = ${tall(avr(v - d, 2))} L.` }, { t: `Per minutt: $${tall(avr(v - d, 2))} \\cdot ${f} = ${tall(avr((v - d) * f, 2))}$ L.` }], { enhet: "L/min", tol: .06, hint: "Trekk fra luftveiene for hvert pust først.", hvis: { [tall(avr(v * f, 2))]: "Du har glemt å trekke fra 0,15 L per pust." } }); }],
    ["45", 2, r => { const l = r.av([6, 7, 8, 10, 60, 80, 100]), o = r.av([4, 5, 6]); return regne(`En person puster inn ${l} L luft per minutt. Innåndingslufta har 21 % O₂ og utåndingslufta ${21 - o} %.\n\nHvor mange liter O₂ tar kroppen opp per minutt? Regn med like mye luft inn og ut.`, avr(l * o / 100, 2), `Forskjellen er ${o} prosentpoeng: $${l} \\cdot ${tall(o / 100)} = ${tall(avr(l * o / 100, 2))}$ L O₂ per minutt.`, { enhet: "L/min", tol: .01, hint: "Finn hvor mange prosent som er tatt opp, og regn ut den delen av luftmengden." }); }],
    ["23", 1.3, r => { const v = r.av([1, 1.5, 2, 2.5]), f = r.av([20, 24, 28, 32]), m = SIM.pust.verdi({ v, f }).minutt; return { type: "sim", sp: `Still på pusten til personen får omtrent ${tall(m)} liter luft per minutt.`, sim: "pust", start: { v: .5, f: 12 }, maal: { minutt: [m * .92, m * 1.08] }, riktige: { v, f }, hint: "Luft per minutt er volumet i ett pust ganger antall pust.", losning: `For eksempel ${tall(v)} L ganger ${f} pust, som gir ${tall(m)} L per minutt. Flere innstillinger er riktige.` }; }]],
  rask: `Gassutveksling skjer i # alveolene # bronkiene|luftrøret|svelget
Viktigste pustemuskel # mellomgulvet # hjertet|biceps|tunga
O₂ i lufta # 21 % # 78 %|16 %|4 %
O₂ i utpust # 16 % # 0 %|21 %|78 %
N₂ i lufta # 78 % # 21 %|50 %|4 %
CO₂ i utpust # 4 % # 0,04 %|21 %|40 %
0,5 L · 14 pust # 7 L # 28 L|14,5 L|3,5 L
Styrer pusten # hjernestammen # lillehjernen|leveren|nyrene
Trykket når du puster inn # faller # stiger|er likt|er null
Gassene går ved # diffusjon # pumping|osmose|syntese
Trange bronkioler # astma # anemi|gikt|diabetes
Ødelagte alveoler # kols # migrene|gikt|anemi`
});

/* ============================== NYRENE ============================== */
bio({
  id: "bi1-nyrer", navn: "Nyrene og vannbalansen", ikon: "🫘", om: "Filtrering, tilbakeføring og hormonet som bestemmer fargen på urinen.", tips: "Skjer dette i filteret, i rørene eller i samlerøret?",
  forklar: () => [
    { t: "Drikker du en liter vann, må du på do etter en stund, og urinen er nesten klar. Etter en lang tur uten drikke er den mørk. Det er **nyrene** som holder mengden vann og salt i kroppen jevn. De renser også blodet for avfall.", f: F.bilde("urinveier", { navn: ["nyre", "urinleder", "blaere", "aorta"] }) },
    { t: "Det viktigste avfallet er **urinstoff**. Når kroppen bryter ned proteiner, blir det giftig ammoniakk til overs. Leveren gjør ammoniakken om til urinstoff, som er mye mindre giftig, og nyrene skiller det ut.", f: F.flyt(["Protein brytes ned i cellene", "Ammoniakk: svært giftig", "Leveren lager urinstoff", "Nyrene skiller det ut i urinen"], { farger: ["oransje", "rod", "lilla", "gul"] }) },
    { t: "Hver nyre har nesten en million **nefroner**. Trykk på delene i nefronet. Først **filtreres** blodet: Trykket i **glomerulus** presser vann og små molekyler ut i **Bowmans kapsel**. Blodceller og store proteiner blir igjen i blodet.", f: F.bilde("nefron", { utforsk: true }) },
    { t: "Omtrent 180 liter filtreres i døgnet, men du tisser bare 1–2 liter. Hvorfor? Over 99 % blir hentet tilbake, **reabsorbert**. I den **proksimale tubulus** tas all glukosen, aminosyrene og det meste av vannet tilbake. Det koster mye ATP, og derfor er cellene fulle av mitokondrier.", f: F.tabell([["Stoff", "Filtrert per døgn", "I urinen"], ["vann", "180 L", "1,5 L"], ["glukose", "180 g", "0 g"], ["protein", "nesten null", "nesten null"], ["urinstoff", "50 g", "25 g"]]) },
    { t: "**Henles sløyfe** gjør nyremargen salt. Når væsken går ned gjennom samlerøret i den salte margen, kan vann trekkes ut ved **osmose**. Ørkenrotter har svært lange sløyfer og kan klare seg nesten uten å drikke.", f: F.bilde("nyre", { navn: ["bark", "marg", "bekken", "urinleder", "arterie", "vene"] }) },
    { t: "Hvor mye vann som hentes tilbake, bestemmes av **ADH** (antidiuretisk hormon) fra hypofysen. Er blodet for konsentrert, øker ADH, samlerøret får flere vannkanaler, og urinen blir mørk og liten. Har du drukket mye, synker ADH. Alkohol hemmer ADH. Derfor tisser man mye og blir tørst.", f: F.flyt(["Du svetter, og blodet blir mer konsentrert", "Hypofysen slipper ut mer ADH", "Samlerørene slipper gjennom mer vann", "Lite og mørk urin, blodet fortynnes", "ADH synker igjen"], { farger: ["oransje", "lilla", "bla", "gul", "gronn"], ring: true }) },
    { t: "Ved **diabetes** kan det være så mye glukose i filtratet at pumpene ikke rekker å hente alt. Da finnes glukose i urinen. Ved alvorlig nyresvikt kan blodet renses med **dialyse**, eller pasienten kan få en nyre fra en giver. **Vanlig feil:** å tro at urin er det samme som avføring. Avføringen har aldri vært i blodet. **Husk:** filtrere, hente tilbake, skille ut.", f: spalter([["Filtrere", "bla", ["glomerulus", "etter størrelse"]], ["Hente tilbake", "gronn", ["glukose, vann, salter", "aktivt og ved osmose"]], ["Skille ut", "gul", ["urinstoff, H⁺, medisiner", "resten blir urin"]]]) }
  ],
  Q: `1 # Hva er det viktigste avfallsstoffet i urinen? # Urinstoff # Glukose|Hemoglobin|Galle # Urinstoff lages i leveren av nitrogenet fra proteiner.
1 # Hva heter det lille filterapparatet i nyren? # Nefron # Alveole|Neuron|Tarmtott # Hver nyre har nesten en million nefroner.
1 # Hva fører urinen fra nyren til blæren? # Urinlederen # Urinrøret ~ Urinrøret går fra blæren og ut av kroppen.|Nyrevenen|Samlerøret # Det går én urinleder fra hver nyre. #  # urinveier
1 # Hvilket hormon får kroppen til å spare på vann? # ADH # Insulin|EPO|Østrogen # ADH gjør samlerørene mer gjennomtrengelige for vann.
1 # Hvor kommer blodet som skal renses, inn i nyren? # Gjennom nyrearterien # Gjennom nyrevenen|Gjennom urinlederen|Gjennom nyrebekkenet # Arterien går ut fra aorta. #  # nyre ! arterie
2 # Hvorfor er det ikke blodceller i urinen til friske mennesker? # De er for store til å gå gjennom filteret # De blir løst opp i blæren|De hentes tilbake med pumper|De finnes ikke i nyrene # Veggen i glomerulus slipper bare vann og små molekyler gjennom.
2 # Hvor hentes all glukosen tilbake hos en frisk person? # I proksimale tubulus # I urinblæren|I samlerøret|I glomerulus # Transportproteiner i veggen flytter glukosen tilbake til blodet.
2 # Hva skjer med urinen når du har drukket mye vann? # Den blir mye og lys # Den blir lite og mørk|Den får mer glukose|Den blir uendret # ADH synker, og mindre vann hentes tilbake.
2 # Hvor lages urinstoffet? # I leveren # I nyrene|I blæren|I musklene # Nyrene skiller det bare ut. Leveren lager det av ammoniakk.
2 # Hva driver filtreringen i glomerulus? # Blodtrykket # Osmose|Hormonet EPO|Muskler i urinlederen # Trykket presser væsken gjennom veggen. Er blodtrykket svært lavt, stopper urinproduksjonen.
3 # Hvorfor har cellene i proksimale tubulus svært mange mitokondrier? # Aktiv transport krever mye ATP # De lager urinstoff|De deler seg hele tiden|De skal varme urinen # Natrium pumpes ut av cellene, og det driver tilbakeføringen av glukose, aminosyrer og vann.
3 # En person har glukose i urinen. Hva er en sannsynlig forklaring? # Blodsukkeret er så høyt at pumpene er mettet # Personen har drukket for lite|Leveren lager for mye ADH|Glomerulus er tett # Over omtrent 10 mmol/L i blodet rekker ikke transportproteinene å hente alt tilbake.
3 # Hvorfor får du mer lyst til å drikke etter salt mat? # Blodet blir mer konsentrert # Saltet setter seg fast i tunga|Saltet øker blodsukkeret|Nyrene slutter å virke # Sanseceller i hjernen merker det, og du blir tørst. Samtidig øker ADH.
3 # Hvorfor er høyt blodtrykk over mange år skadelig for nyrene? # De tynne årene i filteret blir ødelagt # Nyrene får for lite blod å rense|Urinen renner tilbake|Blodet blir for surt # Glomerulus tåler ikke høyt trykk over tid. Nyrene påvirker også blodtrykket, så det kan bli en ond sirkel.
3 # Hvorfor skiller fisk i ferskvann ut ammoniakk, mens mennesker lager urinstoff? # Ammoniakken fortynnes raskt i vannet rundt fisken # Fisk spiser ikke protein|Mennesker mangler enzymer|Ammoniakk er ikke giftig for fisk # Ammoniakk krever mye vann for å være trygt. På land må vi spare på vannet.
4 # Ved en sjelden sykdom mangler ADH helt. Hva skjer? # Personen tisser mange liter klar urin i døgnet # Personen slutter å tisse|Urinen inneholder mye glukose|Blodtrykket blir farlig høyt # Uten ADH slipper samlerøret nesten ikke vann tilbake. Personen må drikke svært mye.
4 # Hvorfor er det farlig å drikke sjøvann når du er tørst? # Nyrene må bruke mer vann på å skille ut saltet enn du drakk # Saltet stopper hjertet med en gang|Tarmen kan ikke ta opp salt|Saltet gjør at nyrene slutter å filtrere # Urinen kan ikke bli like salt som havet (3,5 %). Hver slurk gjør deg tørrere.
4 # Hva er prinsippet i dialyse? # Avfall diffunderer ut av blodet gjennom en membran # Blodet kokes og kjøles|Nyrene får medisin som virker raskere|Blodcellene byttes ut # Væsken på den andre siden har like mye glukose og salter som blodet skal ha, men ikke noe urinstoff.
4 # Hvorfor blir folk tørste og får mørk urin dagen etter å ha drukket alkohol? # Alkohol hemmer ADH, så de har tisset ut for mye vann # Alkohol inneholder mye salt|Leveren lager vann av alkohol|Nyrene har sluttet å filtrere # Når virkningen har gått over, prøver kroppen å spare på vannet igjen.
5 # En ørkenmus lager urin som er fem ganger så konsentrert som din. Hvilken forskjell i nyrene forventer du? # Lengre Henles sløyfer # Færre glomeruli og ingen samlerør|Større urinblære|Mindre nyremarg # Lange sløyfer gir saltere marg, og da kan mer vann trekkes ut ved osmose.
5 # Et stoff filtreres fritt, blir verken hentet tilbake eller skilt ut ekstra. Hva kan det brukes til? # Å måle hvor mye nyrene filtrerer # Å måle blodsukkeret|Å øke blodtrykket|Å erstatte ADH # Mengden i urinen er lik mengden som ble filtrert. Kreatinin brukes omtrent slik når legen tar nyreprøver.
35 # Hva blir normalt hentet tilbake fra filtratet? # Glukose|Mesteparten av vannet|Aminosyrer # Alt urinstoffet|Røde blodceller # Røde blodceller blir aldri filtrert. En del av urinstoffet hentes tilbake, men langt fra alt.`,
  P: `1 # Nyrene renser blodet. # Nyrene renser maten før den kommer til tarmen.
1 # Leveren lager urinstoff. # Nyrene lager urinstoff.
2 # Det meste av væsken som filtreres, går tilbake til blodet. # Det meste av væsken som filtreres, blir til urin.
2 # Man kan leve godt med én frisk nyre. # Man dør hvis man gir bort én nyre.
3 # Mye ADH gir lite og konsentrert urin. # Mye ADH gir mye og tynn urin.
4 # Nyrene er med på å regulere blodtrykk og pH. # Nyrene påvirker bare mengden urin.`,
  B: `1 # nefron # den minste enheten i nyren som renser blodet # nefroner|nefronet
1 # urinstoff # avfallsstoff med nitrogen som lages i leveren # urea
2 # glomerulus # nøste av kapillærer der blodet filtreres # =
2 # filtrering # små molekyler presses ut av blodet gjennom en tynn vegg # ultrafiltrering
2 # reabsorpsjon # nyttige stoffer hentes tilbake fra filtratet til blodet # reabsorbsjon|tilbakeføring
2 # ADH # hormon fra hypofysen som gjør at mer vann hentes tilbake # antidiuretisk hormon
3 # samlerør # røret der den endelige mengden vann i urinen blir bestemt # samlerøret
3 # Henles sløyfe # delen av nefronet som gjør nyremargen salt # =
4 # dialyse # rensing av blodet med en maskin og en membran # =
4 # osmoregulering # regulering av vann og salt i kroppen # =`,
  D: `12 # nyre # bark # det ytre laget, der filtrene ligger
12 # nyre # marg # det indre, salte laget
12 # nyre # bekken # rommet som samler urinen
12 # nyre # urinleder # røret som fører urinen ut av nyren
12 # nyre # arterie # åren med blod som skal renses
123 # nyre # vene # åren med blod som er renset
123 # nefron # glomerulus # nøstet av kapillærer der blodet filtreres
123 # nefron # kapsel # begeret som samler opp filtratet
234 # nefron # proksimal # røret der glukosen hentes tilbake
234 # nefron # henle # sløyfen som gjør nyremargen salt
234 # nefron # samleror # røret der ADH virker
12 # urinveier # blaere # posen som lagrer urinen
12 # urinveier # urinleder # røret mellom nyre og blære
12 # urinveier # urinror # røret som fører urinen ut av kroppen
2 # urinveier # binyre # kjertelen som sitter oppå nyren`,
  R: `12 # Følg en dråpe urin. Sett delene i rekkefølge. # nefron|nyrebekkenet|urinlederen|urinblæren|urinrøret # Urinen samles, føres ned og lagres før den tømmes ut.
23 # Følg et vannmolekyl som ender i urinen. # nyrearterien|glomerulus|Bowmans kapsel|proksimale tubulus|Henles sløyfe|distale tubulus|samlerøret # De fleste vannmolekylene blir hentet tilbake på veien. Dette ble det ikke.
34 # Du har svettet mye uten å drikke. Sett hendelsene i rekkefølge. # Blodet blir mer konsentrert|Sanseceller i hjernen merker det|Hypofysen slipper ut mer ADH|Samlerørene får flere vannkanaler|Mer vann hentes tilbake|Urinen blir mørk # Dette er negativ tilbakekobling. Når blodet er fortynnet igjen, synker ADH.`,
  A: `23 # Koble delen av nefronet til det som skjer der. # glomerulus = blodet filtreres|proksimale tubulus = all glukosen hentes tilbake|Henles sløyfe = nyremargen gjøres salt|samlerøret = ADH bestemmer vannmengden
34 # Koble dyret til måten det kvitter seg med nitrogen på. # ferskvannsfisk = ammoniakk over gjellene|menneske = urinstoff i urinen|fugl = urinsyre i hvit avføring`,
  Y: `23 # Trykket i [glomerulus|blæren|tarmen] presser væske ut av blodet. Store [proteiner|vannmolekyler|glukosemolekyler] blir igjen. Etterpå hentes nesten alt [vannet|urinstoffet|hemoglobinet] tilbake. # Filteret skiller etter størrelse. Deretter hentes det nyttige tilbake.
45 # En person i ro drikker mange glass rent vann på kort tid. Blodet blir [for tynt|for salt|for surt], ADH [synker|øker|er borte], og urinen blir [lys|mørk|rød]. # Nyrene klarer vanligvis å tisse ut overskuddet. Flere liter rent vann på kort tid kan likevel bli farlig, fordi hjernecellene sveller ved osmose.`,
  S: [{ g: "123", sp: "Sorter: hva skjer med stoffet i nyrene til en frisk person?", k: ["Blir igjen i blodet", "Filtreres og hentes tilbake", "Skilles ut"], t: `0 # røde blodceller # for store for filteret
0 # store proteiner # for store for filteret
0 # blodplater # for store for filteret
1 # glukose # alt hentes tilbake i proksimale tubulus
1 # det meste av vannet # over 99 %
1 # aminosyrer # hentes tilbake med pumper
2 # mye av urinstoffet # avfall fra proteiner
2 # overskudd av salt # reguleres etter behov
2 # rester av medisiner # mange skilles ut i urinen` }, { g: "345", sp: "Sorter: får dette ADH til å øke eller synke?", k: ["ADH øker", "ADH synker"], t: `0 # du svetter mye på en varm fjelltur # blodet blir mer konsentrert
0 # du spiser en stor pose salt snacks # blodet blir mer konsentrert
0 # du har ligget syk med diaré # du har tapt vann
0 # du har ikke drukket på ti timer # blodet blir mer konsentrert
1 # du drikker en liter vann på kort tid # blodet blir tynnere
1 # en person drikker alkohol # alkohol hemmer hormonet
1 # du spiser en halv vannmelon # mye vann inn` }],
  K: [[() => F.tabell([["Stoff (g/L)", "Blodplasma", "Filtrat", "Urin"], ["protein", "70", "0", "0"], ["glukose", "1", "1", "0"], ["urinstoff", "0,3", "0,3", "20"]]), "Tabellen viser konsentrasjoner hos en frisk person (omtrentlige tall).", `23 # Hvorfor er det ikke protein i filtratet? # Proteinene er for store til å passere filteret # Proteinene brytes ned i nyren|Blodet inneholder ikke protein|Proteinene hentes tilbake i samlerøret # Finnes det mye protein i urinen, kan filteret være skadet.
34 # Hvorfor er konsentrasjonen av urinstoff mye høyere i urinen enn i filtratet? # Vannet er hentet tilbake, men ikke alt urinstoffet # Nyrene lager urinstoff|Blæren pumper inn urinstoff|Filtratet er feil målt # Når nesten alt vannet er borte, blir det som er igjen, mer konsentrert.
45 # Hvordan ville glukosetallene sett ut ved ubehandlet diabetes? # Høyere i alle tre kolonnene # Lavere i blodet og høyere i urinen|0 i alle|Bare endret i filtratet # Blod og filtrat har like mye glukose. Når det er for mye til å hentes tilbake, havner resten i urinen.`], [() => kurver([["drakk 1 L vann", [[0, 60], [1, 400], [2, 480], [3, 150], [4, 70]], "bla", [2.2, 480, "start"]], ["drakk 1 L 0,9 % saltvann", [[0, 60], [1, 90], [2, 110], [3, 105], [4, 95]], "oransje", [2, 30]]], { y: "urin (mL per time)", x: "timer", xt: [0, 1, 2, 3, 4] }), "To grupper drakk en liter væske ved time 0. Grafen viser hvor mye urin de laget per time.", `23 # Når var urinmengden størst hos dem som drakk vann? # Etter to timer # Med en gang|Etter fire timer|Den var lik hele tiden # Toppen på den blå kurven er ved 2 timer.
45 # Hvorfor ga saltvannet så liten økning i urinmengden? # Blodet ble ikke fortynnet, så ADH sank lite # Saltvann blir ikke tatt opp|Saltet gjorde blæren mindre|Vannet ble pustet ut # Isotont saltvann endrer ikke konsentrasjonen i blodet. Kroppen kvitter seg med det langsommere.`]],
  X: [["23", 2, r => { const f = r.av([120, 125, 110, 100, 90]); return regne(`Nyrene filtrerer ${f} mL væske per minutt.\n\nHvor mange liter er det på ett døgn? Rund av til hele liter.`, avr(f * 1440 / 1000), [{ t: `Ett døgn er $24 \\cdot 60 = 1440$ minutter.` }, { t: `$${f} \\cdot 1440 = ${tall(f * 1440)}\\text{ mL} \\approx ${tall(avr(f * 1440 / 1000))}\\text{ L}$.` }], { enhet: "L", tol: .6, hint: "Finn antall minutter i et døgn først." }); }],
    ["345", 2.5, r => { const f = r.av([150, 160, 180, 200]), u = r.av([.9, 1.5, 1.8, 2.7, 3.6]), p = avr((f - u) / f * 100, 1); return regne(`På ett døgn filtreres ${f} L, og ${tall(u)} L blir til urin.\n\nHvor mange prosent av væsken ble hentet tilbake? Rund av til én desimal.`, p, [{ t: `Hentet tilbake: ${f} L − ${tall(u)} L = ${tall(avr(f - u, 1))} L.` }, { t: `$\\frac{${tall(avr(f - u, 1))}}{${f}} \\cdot 100\\,\\% \\approx ${tall(p)}\\,\\%$.` }], { enhet: "%", tol: .06, hint: "Hvor mange liter ble ikke til urin?" }); }],
    ["34", 1.5, r => { const d = r.av([1.5, 1.8, 2, 2.2]), m = r.av([.7, .8, 1]), c = .3, u = r.av([1.2, 1.5, 1.6]), t = r.av([.8, .9, 1]); return regne(`En person får ${tall(d)} L vann fra drikke og ${tall(m)} L fra mat. Cellene lager 0,3 L. Personen taper ${tall(t)} L gjennom hud og pust og 0,1 L i avføringen.\n\nHvor mye urin må personen skille ut for å være i vannbalanse?`, avr(d + m + c - t - .1, 1), [{ t: `Inn: ${tall(d)} + ${tall(m)} + 0,3 = ${tall(avr(d + m + c, 1))} L.` }, { t: `Ut uten urin: ${tall(t)} + 0,1 = ${tall(avr(t + .1, 1))} L.` }, { t: `Urin: ${tall(avr(d + m + c, 1))} − ${tall(avr(t + .1, 1))} = ${tall(avr(d + m + c - t - .1, 1))} L.` }], { enhet: "L", tol: .01, hint: "Vannbalanse betyr at like mye går inn og ut." }); }]],
  rask: `Avfall fra protein # urinstoff # glukose|fett|galle
Nyrens filter # nefron # alveole|synapse|tarmtott
Sparer på vann # ADH # EPO|insulin|TSH
Lager urinstoff # leveren # nyrene|blæren|milten
Mye drikke gir # lys urin # mørk urin|rød urin|ingen urin
Glukose i urinen # diabetes # astma|anemi|kols
Fra nyre til blære # urinleder # urinrør|vene|samlerør
Blodet filtreres i # glomerulus # blæren|samlerøret|urinlederen
Maskin som renser blod # dialyse # respirator|røntgen|pacemaker
Hentes tilbake # glukose # blodceller|galle|avføring
Filtrert per døgn # 180 L # 1,5 L|18 L|1800 L`
});

/* ============================== FORDØYELSE ============================== */
const ENZ = [["amylase", "stivelse", "maltose", "spytt og bukspytt"], ["pepsin", "protein", "kortere peptider", "magesaft"], ["trypsin", "protein", "kortere peptider", "bukspytt"], ["lipase", "fett", "fettsyrer og monoglyserider", "bukspytt"], ["laktase", "laktose", "glukose og galaktose", "tynntarmen"], ["sukrase", "sukrose", "glukose og fruktose", "tynntarmen"], ["maltase", "maltose", "glukose", "tynntarmen"]];
bio({
  id: "bi1-fordoyelse", navn: "Fordøyelse og enzymer", ikon: "🍞", om: "Fra brødskive til blodbane: enzymer, pH og opptak.", tips: "Hvilket stoff skal brytes ned, hvor er vi i tarmen, og hva er pH der?",
  forklar: () => [
    { t: "Tygg et stykke brød lenge, og det begynner å smake søtt. Enzymet **amylase** i spyttet kutter stivelsen til mindre sukkermolekyler. Slik er all fordøyelse: Store molekyler må deles til de er **små nok til å tas opp**.", f: F.tabell([["Stort molekyl", "Byggestein"], ["stivelse", "glukose"], ["protein", "aminosyrer"], ["fett", "fettsyrer, glyserol"], ["DNA", "nukleotider"]]) },
    { t: "Trykk på organene og følg maten. Leveren og bukspyttkjertelen ligger **ved siden av** veien: Maten er aldri inni dem, men de sender galle og bukspytt til tolvfingertarmen.", f: F.bilde("fordoyelse", { utforsk: true }) },
    { t: "Et **enzym** er et protein som får én bestemt reaksjon til å gå raskere uten å bli brukt opp. **Substratet** må passe i det **aktive setet**. Derfor kan ikke amylase kutte protein. Navnene slutter ofte på *-ase* og forteller hva enzymet virker på: laktase på laktose.", f: F.bilde("enzym", { navn: ["enzym", "sete", "substrat", "produkt"] }) },
    { t: "Hvert enzym har et **optimum** for temperatur og pH. Bytt enzym og dra i pH. Hvorfor virker pepsin best i magesekken (pH 2) og trypsin i tarmen (pH 8)? Blir det for varmt eller feil pH, endres formen på proteinet, det **denaturerer**, og substratet passer ikke lenger.", f: F.sim("enzymfart") },
    { t: "Magesekken har saltsyre som dreper mikrober og folder ut proteiner. I tolvfingertarmen kommer **hydrogenkarbonat** som nøytraliserer syren, og **galle** som deler fettet i små dråper. Gallen er ikke et enzym. Den gir **større overflate**, så lipasen kommer til.", f: F.flyt(["Munnen: tygging og amylase, pH 7", "Magesekken: syre og pepsin, pH 2", "Tolvfingertarmen: galle, bukspytt, pH 7–8", "Tynntarmen: siste enzymer og opptak", "Tykktarmen: vann, salter og bakterier"], { farger: ["bla", "rod", "gronn", "oransje", "brun"] }) },
    { t: "I tynntarmen er overflaten forstørret i tre trinn: folder, **tarmtotter** og **mikrototter** (mikrovilli). Sukker og aminosyrer går til blodet og rett til **leveren**. Det meste av fettet går i **lymfen** først.", f: F.bilde("tarmtott", { utforsk: true }) },
    { t: "I tykktarmen bor billioner av bakterier, **tarmfloraen**. De lever av fiber vi ikke kan fordøye, lager noen vitaminer og fettsyrer, og tar plassen fra skadelige mikrober. Fiber gir også tarmen noe å skyve på. **Vanlig feil:** å tro at det meste av næringen tas opp i magesekken. **Husk:** kutt i biter, ta opp i tynntarmen, hent vann i tykktarmen.", f: F.bilde("fordoyelse", { navn: ["magesekk", "tolvfinger", "tynntarm", "tykktarm", "lever", "bukspytt"] }) }
  ],
  Q: `1 # Hvor tas det meste av næringen opp? # I tynntarmen # I magesekken ~ I magesekken blir maten knadd og proteinene påbegynt, men nesten ingenting tas opp.|I tykktarmen|I spiserøret # Tynntarmen er mange meter lang og har en svært stor overflate.
1 # Hva brytes stivelse ned til? # Glukose # Aminosyrer|Fettsyrer|Vann # Stivelse er en lang kjede av glukose.
1 # Hva er oppgaven til gallen? # Å dele fettet i små dråper # Å bryte ned protein|Å drepe bakterier med syre|Å ta opp vann # Gallen lages i leveren og lagres i galleblæren. Den er ikke et enzym.
1 # Hva heter plassen på enzymet der substratet fester seg? # Det aktive setet # Kjernen|Reseptorhodet|Mikrototten # Formen på det aktive setet bestemmer hva enzymet kan virke på. #  # enzym ? sete
1 # Hva er proteiner bygd av? # Aminosyrer # Glukose|Fettsyrer|Nukleotider # Enzymer som pepsin og trypsin kutter proteinet mellom aminosyrene.
2 # Hvorfor er det så surt i magesekken? # Syren dreper mikrober og gir pepsin riktig pH # Syren løser opp fettet|Syren trengs for å ta opp vann|Syren kommer fra maten # Saltsyre gir pH rundt 2. Slim beskytter veggen i magesekken.
2 # Hvor kommer trypsin og lipase fra? # Bukspyttkjertelen # Magesekken|Tykktarmen|Galleblæren # De føres med bukspyttet til tolvfingertarmen.
2 # Hva skjer med et enzym som kokes? # Formen ødelegges, så det slutter å virke # Det virker raskere for alltid|Det blir til substrat|Det blir til fett # Enzymet denaturerer. Det aktive setet passer ikke lenger, og skaden er vanligvis varig.
2 # Hvorfor får noen vondt i magen av melk? # De lager for lite laktase # De er allergiske mot kalsium|Melk er for surt|De mangler galle # Laktosen blir ikke kuttet og havner i tykktarmen, der bakterier lager gass av den. Det heter laktoseintoleranse og er ikke det samme som melkeallergi.
2 # Hvor går sukker og aminosyrer først etter at de er tatt opp? # Til leveren # Til hjertet|Til hjernen|Til nyrene # Portåren går fra tarmen til leveren, som lagrer og bygger om stoffene.
2 # Hva er riktig om kostfiber? # Vi har ikke enzymer som bryter den ned # Fiber gir mest energi av all mat|Fiber er et protein|Fiber blir til blod # Cellulose er bygd av glukose, men bindingene kan bare noen mikrober kutte. Fiber er likevel nyttig for tarmen.
3 # Hvorfor virker ikke amylasen fra spyttet særlig lenge i magesekken? # pH blir for lav # Det er for kaldt der|Stivelsen er alt tatt opp|Pepsin er sterkere enn stivelse # Amylase har optimum nær pH 7. I syren endres formen.
3 # Hvorfor lager kroppen pepsin som en uvirksom forløper (pepsinogen)? # Ellers ville cellene som lager det, blitt fordøyd # Pepsin er for stort til å lages ferdig|Forløperen tåler syren bedre|Da kan den virke på fett # Den blir først aktiv i syren i magesekken. Det samme gjelder trypsin i tarmen.
3 # Hvordan hjelper galle lipasen? # Mange små dråper har større overflate enn én stor # Gallen kutter fettet kjemisk|Gallen gjør lipasen varmere|Gallen gjør fettet om til sukker # Lipasen virker bare på overflaten av fettdråpene.
3 # Hvorfor stiger ikke enzymfarten uten grense når du tilsetter mer substrat? # Alle aktive seter er i bruk # Enzymet blir brukt opp|Substratet blir til enzym|Temperaturen faller til null # Da kalles enzymet mettet. Bare mer enzym kan gi høyere fart.
3 # Hvorfor er tynntarmen kledd med tarmtotter? # Overflaten for opptak blir større # Maten skal gå saktere tilbake|De lager syren som dreper bakterier|De elter maten til mindre biter # Folder, totter og mikrototter gir til sammen et areal på omtrent 30 kvadratmeter.
4 # En person har fått fjernet galleblæren. Hva bør personen regne med? # Store, fete måltider kan være tyngre å fordøye # Protein kan ikke lenger brytes ned|Alt fett blir med urinen ut|Blodsukkeret kan ikke reguleres # Leveren lager fortsatt galle, men det finnes ikke noe lager som kan tømmes når det kommer mye fett.
4 # En person med cøliaki får skadet tarmtottene når hun spiser gluten. Hva kan følgen bli? # Mangel på jern og andre næringsstoffer # For mye magesyre i blodet|For høyt opptak av fett|Tykktarmen tar opp glukosen i stedet # Overflaten blir mindre. Tottene vokser ut igjen når gluten fjernes fra kosten.
4 # Hvorfor kan en lang antibiotikakur gi diaré? # Bakteriene i tarmfloraen dør også # Antibiotika er et avføringsmiddel for bakterier|Antibiotika løser opp tarmveggen|Tarmen slutter å lage enzymer # Når floraen forstyrres, kan andre mikrober få plass. Den bygger seg vanligvis opp igjen.
4 # Hvorfor må insulin gis som sprøyte eller pumpe og ikke som tablett? # Insulin er et protein og ville blitt fordøyd # Insulin løser seg ikke i blod|Insulin er for surt|Tabletter tas aldri opp i tarmen # Pepsin og trypsin kutter insulinet i biter før det rekker å bli tatt opp.
5 # Du vil vise at det er enzymet i spyttet som bryter ned stivelse, og ikke bare vann eller varme. Hvilken kontroll er best? # Stivelse med kokt og avkjølt spytt # Stivelse uten vann|Spytt uten stivelse i kjøleskap|Stivelse med mer spytt # Kokt spytt er likt, bortsett fra at enzymet er ødelagt. Virker det ikke lenger, er det enzymet som er årsaken.
5 # Fett tas opp dårlig hos en pasient, mens stivelse og protein fordøyes normalt. Hva er mest sannsynlig? # Gallegangen er tett # Bukspyttkjertelen lager ingen enzymer|Magesekken er fjernet|Tykktarmen er for kort # Uten galle blir fettdråpene store. Manglet alle enzymene fra bukspyttkjertelen, ville også protein og stivelse vært rammet.
35 # Hvilke stoffer må brytes ned før de kan tas opp? # Stivelse|Protein|Fett # Vann|Glukose # Vann og glukose er små nok. Store molekyler må deles først.`,
  P: `1 # Maten går aldri gjennom leveren på vei til tarmen. # Maten går gjennom leveren på vei til tarmen.
1 # Enzymer er proteiner som blir brukt om igjen. # Enzymer blir brukt opp når de virker.
2 # Galle deler opp fettet, men er ikke et enzym. # Galle er et enzym som bryter ned protein.
2 # Mange av bakteriene i tykktarmen er nyttige for oss. # Alle bakterier i tarmen gjør oss syke.
3 # For høy temperatur kan ødelegge formen på et enzym. # Jo høyere temperatur, jo raskere virker alle enzymer.
4 # Et enzym senker energien som trengs for å starte reaksjonen. # Et enzym gir substratet ny energi fra ATP.`,
  B: `1 # enzym # protein som får en reaksjon til å gå raskere uten å bli brukt opp # enzymer
1 # substrat # stoffet et enzym virker på # substratet
2 # amylase # enzymet som kutter stivelse # =
2 # lipase # enzymet som bryter ned fett # =
2 # pepsin # enzymet som starter nedbrytingen av protein i magesekken # =
2 # galle # væske fra leveren som deler fett i små dråper # =
2 # tarmtotter # små utposninger som gir tynntarmen stor overflate # tarmtott|villi
3 # denaturering # et protein mister formen sin og slutter å virke # =
3 # peristaltikk # bølger av muskelbevegelser som skyver maten framover # =
3 # tarmflora # alle mikrobene som lever i tarmen # tarmfloraen
4 # portåren # venen som fører blod fra tarmen til leveren # =`,
  D: `12 # fordoyelse # magesekk # organet der pH er omtrent 2
12 # fordoyelse # tynntarm # organet der det meste av næringen tas opp
12 # fordoyelse # tykktarm # organet der vann hentes tilbake og mange bakterier bor
12 # fordoyelse # lever # organet som lager galle
12 # fordoyelse # bukspytt # kjertelen som lager trypsin, lipase og insulin
123 # fordoyelse # galle # stedet der gallen lagres
123 # fordoyelse # tolvfinger # stedet der galle og bukspytt møter maten
12 # fordoyelse # spiseror # røret som skyver maten ned til magesekken
12 # fordoyelse # spytt # kjertlene som starter nedbrytingen av stivelse
123 # tarmtott # lymfe # åren som tar imot det meste av fettet
123 # tarmtott # harror # årene som tar imot sukker og aminosyrer
23 # tarmtott # overflate # de bitte små hårene som øker overflaten
23 # tarmtott # celle # det ene cellelaget næringen må gjennom
123 # enzym # sete # lommen der stoffet passer inn
123 # enzym # substrat # stoffet som skal deles
123 # enzym # produkt # stoffene som er laget`,
  R: `12 # Følg maten. Sett organene i rekkefølge. # munnen|spiserøret|magesekken|tolvfingertarmen|resten av tynntarmen|tykktarmen|endetarmen # Leveren og bukspyttkjertelen sender væsker til tolvfingertarmen, men maten er aldri i dem.
23 # Hva skjer med stivelsen i en brødskive? Sett i rekkefølge. # Amylase i munnen starter kuttingen|Syren i magesekken stopper amylasen|Amylase fra bukspyttet kutter videre|Maltase i tarmveggen lager glukose|Glukosen går over i blodet # Stivelsen må helt ned til enkle sukkermolekyler før den kan tas opp.
34 # Et enzym arbeider. Sett hendelsene i rekkefølge. # Substratet treffer det aktive setet|Enzymet formes tettere rundt substratet|Bindingen brytes|Produktene slipper taket|Enzymet tar imot et nytt substrat # Enzymet er uendret og kan gjøre dette tusenvis av ganger i sekundet.`,
  A: `23 # Koble enzymet til det det bryter ned. # amylase = stivelse|pepsin = protein i magesekken|trypsin = protein i tynntarmen|lipase = fett|laktase = melkesukker
12 # Koble organet til oppgaven. # leveren = lager galle|magesekken = knar maten med syre|tynntarmen = tar opp næring|tykktarmen = tar opp vann|bukspyttkjertelen = lager mange enzymer`,
  Y: `23 # Pepsin virker best ved [lav|høy|nøytral] pH og bryter ned [protein|fett|stivelse]. I tolvfingertarmen blir syren nøytralisert, og [trypsin|amylase i spyttet|gallen] tar over kuttingen av protein. # pH rundt 2 i magesekken, 7–8 i tynntarmen.
34 # Når temperaturen øker fra 10 til 35 °C, virker amylase [raskere|saktere|like fort], fordi molekylene [kolliderer oftere|blir større|blir brukt opp]. Ved 70 °C er enzymet [denaturert|mettet|fordøyd]. # Farten øker til optimum. Over det mister proteinet formen.`,
  S: [{ g: "123", sp: "Sorter: hvor skjer dette?", k: ["Munnen", "Magesekken", "Tynntarmen", "Tykktarmen"], t: `0 # amylase begynner å kutte stivelse # fra spyttkjertlene
0 # maten blir tygd # mer overflate for enzymene
1 # saltsyre dreper mikrober # pH rundt 2
1 # pepsin starter på proteinene # virker best i syre
2 # galle deler fettet i dråper # kommer til i tolvfingertarmen
2 # aminosyrer går over i blodet # gjennom tarmtottene
2 # laktase kutter melkesukker # enzymet sitter på tarmcellene
3 # det siste vannet suges opp # avføringen blir fastere
3 # bakterier lever av fiber # de lager gass og fettsyrer` }, { g: "345", sp: "Sorter tiltakene i et forsøk med amylase ved 25 °C og pH 7.", k: ["Farten øker", "Farten synker", "Ingen endring"], t: `0 # temperaturen økes til 37 °C # flere treff per sekund
0 # det tilsettes mer enzym # flere aktive seter
1 # pH senkes til 2 # formen på enzymet endres
1 # blandingen avkjøles til 5 °C # færre treff
1 # enzymet kokes først # det er denaturert
2 # det tilsettes laktase # enzymet virker på et annet stoff
2 # glasset byttes til et glass med annen farge # ingen betydning for reaksjonen` }],
  K: [[() => kurver([["pepsin", [[1, 80], [2, 100], [3, 65], [4, 25], [5, 5], [6, 0]], "rod", [2.5, 95, "start"]], ["trypsin", [[4, 0], [5, 12], [6, 45], [7, 85], [8, 100], [9, 75], [10, 35]], "bla", [7.1, 95, "end"]]], { y: "enzymfart (% av største)", x: "pH" }), "Grafen viser hvordan farten til to enzymer (y) avhenger av pH (x).", `12 # Hva er optimum for trypsin? # pH 8 # pH 2|pH 5|pH 10 # Den blå kurven har toppen ved 8.
23 # Hvor i kroppen passer det røde enzymet best? # I magesekken # I munnen|I tynntarmen|I blodet # Det virker best ved pH 2, og så surt er det bare i magesekken.
45 # Hva skjer med pepsin som følger maten ut i tynntarmen? # Det slutter nesten å virke # Det virker raskere enn før|Det blir til trypsin|Det begynner å kutte fett # Ved pH 7–8 er farten null. Pepsinet blir selv fordøyd av trypsin.`], [() => F.tabell([["Glass", "Innhold", "Jod etter 10 min"], ["1", "stivelse + spytt, 37 °C", "gulbrunt"], ["2", "stivelse + vann, 37 °C", "blåsvart"], ["3", "stivelse + kokt spytt, 37 °C", "blåsvart"], ["4", "stivelse + spytt, 0 °C", "blåsvart"]]), "Jod blir blåsvart når det er stivelse til stede.", `23 # I hvilket glass er stivelsen brutt ned? # Glass 1 # Glass 2|Glass 3|Glass 4 # Ingen blåsvart farge betyr at stivelsen er borte.
34 # Hva viser glass 3 sammenlignet med glass 1? # At enzymet må ha riktig form # At stivelse tåler koking|At jod ikke virker|At spytt inneholder syre # Koking denaturerer amylasen. Alt annet er likt.
45 # Glass 4 varmes til 37 °C og blir så gulbrunt etter en stund. Hva forteller det? # Kulde bremser enzymet uten å ødelegge det # Kulde denaturerer enzymet for godt|Stivelsen bryter ned seg selv|Jodet ble brukt opp # I kulde er det få treff mellom enzym og substrat. Formen er like hel.
4 # Hva er glass 2 i forsøket? # En kontroll # En feilkilde|Den avhengige variabelen|En hypotese # Det viser at vann og varme alene ikke bryter ned stivelsen på denne tiden.`]],
  X: [["12", 2.5, r => { const x = r.av(ENZ), q = r.hel(0, 2), f = k => [...new Set(ENZ.filter(y => y[k] !== x[k]).map(y => y[k]))]; return q === 0 ? { type: "valg", sp: `Hva bryter enzymet **${x[0]}** ned?`, svar: stor(x[1]), feil: r.trekk(f(1), 3).map(stor), hint: "Navnet gir ofte et hint: -ase bak navnet på stoffet.", losning: `${stor(x[0])} bryter ned ${x[1]} til ${x[2]}. Enzymet finnes i ${x[3]}.` } : q === 1 ? { type: "valg", sp: `Hva blir laget når ${x[0]} bryter ned ${x[1]}?`, svar: stor(x[2]), feil: r.trekk(f(2), 3).map(stor), hint: "Hvilke byggesteiner er stoffet satt sammen av?", losning: `${stor(x[1])} blir til ${x[2]}.` } : { type: "valg", sp: `Hvor virker enzymet fra denne beskrivelsen: Det bryter ned ${x[1]} til ${x[2]} og ${x[3] === "tynntarmen" ? "sitter på cellene i tarmveggen" : "finnes i " + x[3]}?`, svar: /mage/.test(x[3]) ? "I magesekken" : /spytt og/.test(x[3]) ? "I munnen og tynntarmen" : "I tynntarmen", feil: ["I magesekken", "I munnen og tynntarmen", "I tynntarmen", "I tykktarmen", "I leveren"].filter(y => y !== (/mage/.test(x[3]) ? "I magesekken" : /spytt og/.test(x[3]) ? "I munnen og tynntarmen" : "I tynntarmen")).slice(0, 3), hint: "Bukspytt tømmes i tolvfingertarmen.", losning: `Det er ${x[0]}, som finnes i ${x[3]}.` }; }],
    ["234", 2, r => { const [e, ph, navn] = r.av([["amylase", 7, "amylase"], ["pepsin", 2, "pepsin"], ["trypsin", 8, "trypsin"]]), t = 37, b = SIM.enzymfart.verdi({ temp: t, ph, enzym: e }).fart; return { type: "sim", sp: `Finn forhold der ${navn} virker med minst 90 % av største fart.`, sim: "enzymfart", start: { temp: 10, ph: e === "pepsin" ? 8 : 3, enzym: e }, maal: { fart: [Math.min(90, b), 101] }, riktige: { temp: t, ph }, vis: ["temp", "ph"], hint: "Tenk på hvor i kroppen enzymet virker. Hvor varmt og hvor surt er det der?", losning: `${stor(navn)} virker best nær 37 °C og pH ${ph}. ${e === "pepsin" ? "Så surt er det i magesekken." : e === "trypsin" ? "Så basisk er det i tynntarmen." : "Slik er det i munnen."}` }; }],
    ["345", 2, r => { const s = r.av([60, 90, 120, 150, 180, 240]), t = r.av([2, 3, 5, 6]), q = s / t; return regne(`I et forsøk bryter et enzym ned ${s} mg stivelse på ${t} minutter.\n\nHva er den gjennomsnittlige farten i milligram per minutt?`, q, `$\\frac{${s}\\text{ mg}}{${t}\\text{ min}} = ${tall(q)}\\text{ mg/min}$.`, { enhet: "mg/min", hint: "Fart er mengde delt på tid." }); }]],
  rask: `Bryter ned stivelse # amylase # pepsin|lipase|laktase
Bryter ned fett # lipase # amylase|pepsin|sukrase
Protein i magesekken # pepsin # trypsin|lipase|galle
Laktose # laktase # lipase|amylase|pepsin
Lager galle # leveren # galleblæren|magesekken|tarmen
pH i magesekken # 2 # 7|8|12
Byggesteinen i protein # aminosyre # glukose|fettsyre|nukleotid
Opptak av næring # tynntarmen # magesekken|spiserøret|leveren
Opptak av siste vann # tykktarmen # magesekken|munnen|leveren
Ødelagt av koking # denaturert # mettet|fordøyd|fortynnet
Substratet passer i # aktivt sete # kjernen|membranen|portåren
Fett går først til # lymfen # leveren|nyren|magesekken`
});

/* ============================== DYR SAMMENLIGNET ============================== */
// Dyr: [bilde, navn i bestemt form, pusteorgan, hjerte/sirkulasjon, temperatur]
const DYRX = [["torsk", "torsken", "gjeller", "to rom, ett kretsløp", "vekselvarm"], ["orret", "ørreten", "gjeller", "to rom, ett kretsløp", "vekselvarm"], ["frosk", "frosken", "lunger og hud", "tre rom, to kretsløp", "vekselvarm"], ["hare", "haren", "lunger", "fire rom, to atskilte kretsløp", "likevarm"], ["kjottmeis", "kjøttmeisa", "lunger", "fire rom, to atskilte kretsløp", "likevarm"], ["nise", "nisa", "lunger", "fire rom, to atskilte kretsløp", "likevarm"], ["oyenstikker", "øyenstikkeren", "ånderør (trakeer)", "åpent kretsløp", "vekselvarm"], ["gresshoppe", "gresshoppa", "ånderør (trakeer)", "åpent kretsløp", "vekselvarm"], ["meitemark", "meitemarken", "huden", "lukket kretsløp med flere pumpende årer", "vekselvarm"], ["hummer", "hummeren", "gjeller", "åpent kretsløp", "vekselvarm"]];
bio({
  id: "bi1-dyresammenligning", navn: "Samme problem, ulike løsninger", ikon: "🐟", om: "Hvordan fisk, insekter, fugler og pattedyr får oksygen, frakter blod og holder varmen.", tips: "Tenk på størrelse, miljø og hvor aktivt dyret er.",
  forklar: () => [
    { t: "En gresshoppe har ikke lunger, en meitemark puster med huden, og en torsk henter oksygen fra vann. Alle dyr må løse de samme oppgavene: få **oksygen**, frakte **stoffer**, bli kvitt **avfall** og holde seg i live i sitt miljø. Løsningene er ulike.", f: F.bilde("pusteorganer", { navn: ["gjeller", "anderor", "hud", "lunger"] }) },
    { t: "Trykk på dyrene og les. En meitemark er tynn, så ingen celle er langt fra overflaten. Insekter har **trakeer**, rør som fører luft helt fram til cellene, og bruker ikke blodet til oksygen. Store, aktive dyr trenger både store overflater og et raskt blodomløp.", f: F.bilde("pusteorganer", { utforsk: true }) },
    { t: "Vann inneholder mye mindre oksygen enn luft, omtrent 7 mL per liter mot 210 mL per liter i luft. Fisk løser det med **motstrøm**: Blodet i gjellene strømmer **motsatt vei** av vannet. Da er det alltid litt mer oksygen i vannet enn i blodet ved siden av, og fisken kan ta opp rundt 80 %.", f: F.tabell([["Motstrøm", "Start", "Midt", "Slutt"], ["vann →", "100 %", "60 %", "20 %"], ["blod ←", "90 %", "50 %", "10 %"]]) },
    { t: "Hjertene viser en trapp. **Fisk**: to rom, og blodet går gjennom hjertet én gang per runde. **Amfibier**: tre rom, der blodet blandes litt. **Fugler og pattedyr**: fire rom, der oksygenrikt og oksygenfattig blod holdes fra hverandre. Det gir høyt trykk til kroppen og lavt til lungene.", f: F.bilde("dyrehjerter", { navn: ["fisk", "frosk", "pattedyr"] }) },
    { t: "Leddyr og de fleste bløtdyr har **åpent kretsløp**: Væsken pumpes ut i hulrom og flyter rundt organene. Virveldyr, leddormer og blekkspruter har **lukket kretsløp**, der blodet holder seg i årer. Lukket kretsløp gir høyere trykk og raskere transport.", f: spalter([["Åpent", "oransje", ["insekter, krepsdyr, snegler", "lavt trykk", "krever lite energi"]], ["Lukket", "rod", ["virveldyr, meitemark, blekksprut", "høyt trykk", "kan styre blodet dit det trengs"]]]) },
    { t: "Maten former kroppen. **Drøvtyggere** som ku, sau og rein har en mage med fire kamre, og mikrober i vomma bryter ned cellulose. Planteetere har lang tarm, rovdyr kort, fordi kjøtt er lett å fordøye. Tennene forteller det samme.", f: F.bilde("dyretenner", { navn: ["hjorne", "rov", "jeksler", "for"] }) },
    { t: "**Likevarme** dyr (fugler og pattedyr) holder jevn temperatur ved å bruke mye energi. **Vekselvarme** dyr følger omgivelsene og klarer seg med mye mindre mat. Reinens bein har også motstrøm: Varmt blod ned varmer opp kaldt blod på vei opp, så føttene kan være kalde uten at kroppen taper varme.", f: kurver([["rein", [[-20, 38], [0, 38], [20, 38], [30, 38.5]], "rod"], ["hoggorm", [[0, 2], [10, 11], [20, 21], [30, 31]], "bla"]], { y: "kroppstemperatur (°C)", x: "temperatur i lufta (°C)", xt: [-20, -10, 0, 10, 20, 30] }) },
    { t: "**Vanlig feil:** å tro at fisk eller insekter er «dårligere» fordi hjertet er enklere. En makrell svømmer uten stans hele livet. Løsningen passer til størrelsen, miljøet og levesettet. **Husk:** stor overflate, kort avstand og god transport går igjen overalt.", f: `<div style="display:flex;justify-content:center;align-items:center;gap:12px;flex-wrap:wrap">${["makrell", "gresshoppe", "rein"].map(x => F.dyr(x, { b: 115 })).join("")}</div>` }
  ],
  Q: `1 # Hvordan får insekter oksygen til cellene? # Gjennom ånderør fra hull i siden # Med lunger|Med gjeller|Med hemoglobin i blodet # Trakeene greiner seg til cellene. Lufta går inn gjennom små åpninger.
1 # Hvor mange rom har hjertet til en fisk? # To # Ett|Tre|Fire # Ett forkammer og ett hjertekammer.
1 # Hvilke dyr er likevarme? # Fugler og pattedyr # Fisk og amfibier|Krypdyr og insekter|Alle virveldyr # De holder kroppstemperaturen jevn med energi fra maten.
1 # Hva er et åpent kretsløp? # Kroppsvæsken pumpes ut i hulrom rundt organene # Blodet går alltid i årer|Blodet lekker ut av huden|Dyret mangler hjerte # Insekter og krepsdyr har det slik.
1 # Hva hjelper en ku med å fordøye gress? # Mikrober i vomma # Ekstra sterk syre i munnen|Cellulase som kua lager selv|Skarpe hjørnetenner # Ingen virveldyr lager selv enzymet som bryter ned cellulose. Mikrobene gjør jobben.
2 # Hvorfor må huden til en meitemark være fuktig? # Gassene må løse seg i vann før de går gjennom # Marken drikker gjennom huden hele tiden|Den ville ellers blitt for varm|Huden er full av gjeller # Tørker huden, stopper gassutvekslingen, og marken kveles.
2 # Hva betyr motstrøm i gjellene? # Blod og vann går hver sin vei # Fisken svømmer mot strømmen|Vannet går ut gjennom munnen|Blodet snur hvert sekund # Da er det en forskjell i oksygen langs hele gjellen, og opptaket blir stort.
2 # Hva er fordelen med fire rom i hjertet? # Oksygenrikt og oksygenfattig blod blandes ikke # Hjertet slår fire ganger så fort|Dyret trenger ikke lunger|Blodet kan ta en pause # Musklene får mest mulig oksygen, og trykket kan være ulikt i de to kretsløpene.
2 # Hvorfor har rovdyr kortere tarm enn planteetere på samme størrelse? # Kjøtt er lettere å fordøye enn planter # Rovdyr spiser sjeldnere|Rovdyr har ikke enzymer|Planter inneholder ikke energi # Cellulose krever tid og mikrober. Derfor er tarmen til en sau svært lang.
2 # Hvilken gruppe har hjerte med tre rom og kan også ta opp oksygen gjennom huden? # Amfibier # Fisk|Fugler|Insekter # Frosken har lunger, men tar også opp oksygen gjennom den fuktige huden.
3 # Hvorfor er det ingen insekter på størrelse med en hund? # Luft når ikke langt nok inn i så lange ånderør # Insekter får ikke nok mat|Insekter lever for kort|Hjertet kan ikke ha to rom # Trakeene er effektive over korte avstander. Hudskjelettet ville også blitt svært tungt.
3 # Hvorfor får ørreten problemer når elvevannet blir varmt? # Varmt vann løser mindre oksygen, samtidig som fisken bruker mer # Varmt vann inneholder mer salt|Fisken blir likevarm|Oksygenet synker til bunnen # Vekselvarme dyr har høyere forbrenning i varme. Behovet øker når tilgangen synker.
3 # Hvorfor trenger en spissmus mye mer mat per gram kropp enn en elg? # Små dyr har stor overflate i forhold til volumet og taper mer varme # Spissmus fordøyer maten dårligere|Elger er vekselvarme|Spissmus tygger drøv # En spissmus må spise omtrent sin egen vekt i døgnet for å holde varmen.
3 # Hvordan holder reinen på varmen når føttene står i snø? # Varmt blod ut varmer kaldt blod på vei inn # Føttene har like høy temperatur som kroppen|Blodet stopper i beina om vinteren|Hovene lager varme av gress # Dette er motstrøm. Beina har også fettstoffer som holder seg myke i kulde.
3 # Hvorfor kan fugler fly over høye fjell der pattedyr blir andpustne? # Lufta går én vei gjennom lungene, så opptaket er svært effektivt # De tar opp oksygen gjennom huden|Musklene deres bruker ikke oksygen|De lagrer oksygen i fjærene # Fugler har luftsekker som gjør at frisk luft strømmer gjennom lungene både når de puster inn og ut.
4 # En isbjørn og en hoggorm veier ikke like mye, men per kilo spiser isbjørnen mye mer. Hva er hovedgrunnen? # Isbjørnen bruker energi på å holde kroppen varm # Hoggormen har mer effektiv tarm enn alle andre|Isbjørnen har større celler|Hoggormen tar opp næring gjennom huden # Likevarme dyr bruker ofte 5–10 ganger så mye energi som vekselvarme på samme størrelse.
4 # En sel dykker i 20 minutter. Hvilken tilpasning hjelper mest? # Mye myoglobin og blod som lagrer oksygen # Gjeller som åpner seg|At hjertet slår raskere|At den tar opp oksygen gjennom huden # Myoglobin i musklene binder oksygen. Pulsen går ned under dykket, og blodet styres til hjerne og hjerte.
4 # Hvorfor kan amfibier klare seg med et hjerte der blodet blandes litt? # De bruker lite energi og får også oksygen gjennom huden # De bruker ikke oksygen|De har dobbelt så mange lunger|Blodet deres mangler hemoglobin # Behovet er lavere hos vekselvarme dyr, og blodet fra huden er alt oksygenrikt.
5 # Et nytt dyr er 1 mm tykt, flatt og lever i oksygenrikt vann. Hva venter du å finne? # Verken gjeller eller hjerte # Fire hjertekamre|Lunger med alveoler|Et stort skjelett av bein # Når alle celler er nær overflaten, holder det med diffusjon. Flatormer lever slik.
5 # Et utslipp gir en tynn oljehinne på et tjern. Vannkalver er insekter som henter luft ved overflaten. Hva kan skje? # Åpningene til ånderørene tettes, og dyrene kveles # Gjellene tar opp oljen som næring|Dyrene blir likevarme|Vannet får mer oksygen # Oljen trekker inn i de små åpningene. Derfor kan selv et lite utslipp ramme mange arter i tjernet.
45 # Hvilke trekk henger sammen med å være likevarm? # Høyt matinntak|Fire rom i hjertet|Pels, fjær eller spekk # Lavt oksygenforbruk|Åpent kretsløp # Jevn og høy temperatur krever mye energi, god oksygentransport og isolasjon.`,
  P: `1 # Hvaler puster med lunger. # Hvaler puster med gjeller.
1 # Insekter bruker ikke blodet til å frakte oksygen. # Insekter frakter oksygen med røde blodceller.
2 # Vann inneholder mindre oksygen enn luft. # Vann inneholder mer oksygen enn luft.
2 # Vekselvarme dyr klarer seg med mindre mat enn likevarme på samme størrelse. # Vekselvarme dyr trenger mer mat fordi de fryser.
3 # Små dyr har større overflate i forhold til volumet enn store. # Store dyr har større overflate i forhold til volumet enn små.
4 # Et hjerte med to rom kan være godt tilpasset levesettet til dyret. # Dyr med to hjerterom er ikke ferdig utviklet.`,
  B: `1 # gjeller # tynne, foldede organer som tar opp oksygen fra vann # =
1 # likevarm # dyr som holder jevn kroppstemperatur # endoterm
1 # vekselvarm # dyr der kroppstemperaturen følger omgivelsene # ektoterm
2 # trakeer # rør som fører luft rett til cellene hos insekter # ånderør|trakéer
2 # åpent kretsløp # kroppsvæske pumpes ut i hulrom rundt organene # =
2 # lukket kretsløp # blodet holder seg inne i årer hele veien # =
2 # drøvtygger # dyr med fire magekamre som gulper opp maten og tygger den på nytt # drøvtyggere
3 # motstrøm # to strømmer går hver sin vei, så noe kan utveksles langs hele strekningen # motstrømsprinsippet
3 # vom # den største magen hos ku, sau og rein, full av mikrober # vomma
4 # myoglobin # protein som lagrer oksygen i musklene # =`,
  D: `12 # pusteorganer # gjeller # organene som henter oksygen fra vann
12 # pusteorganer # anderor # rørene som fører luft rett til cellene
12 # pusteorganer # hud # overflaten som må være fuktig for å virke
12 # pusteorganer # lunger # organene med alveoler
12 # dyrehjerter # fisk # dyret der blodet går gjennom hjertet én gang per runde
12 # dyrehjerter # frosk # dyret med tre rom i hjertet
12 # dyrehjerter # pattedyr # dyret med fire rom i hjertet
23 # dyrehjerter # vegg # det som hindrer at blodet blandes
2 # dyrehjerter # hudlunge # de to stedene der amfibiet får oksygen
123 # dyretenner # hjorne # tannen som griper og holder byttet
123 # dyretenner # rov # tannen som klipper kjøtt
123 # dyretenner # jeksler # tennene som maler gress
12 # dyretenner # for # tennene som vokser hele livet og feller trær`,
  R: `23 # Følg blodet hos en fisk. Sett delene i rekkefølge. # forkammeret|hjertekammeret|gjellene|musklene og organene|venene tilbake # Blodet går rett fra gjellene ut i kroppen. Derfor er trykket lavt etterpå.
34 # Følg gresset i en sau. Sett delene i rekkefølge. # svelges halvtygd|vomma med mikrober|gulpes opp og tygges på nytt|løpen med syre|tynntarmen # Løpen er den magen som ligner vår egen. Nettmagen og bladmagen ligger mellom vomma og løpen.
45 # Sett dyrene i rekkefølge etter energibruk per kilo kropp, lavest først. # hoggorm|elg|rev|spissmus # Vekselvarme bruker minst. Blant likevarme øker behovet per kilo når dyret er lite.`,
  A: `12 # Koble dyret til pusteorganet. # ørret = gjeller|gresshoppe = ånderør|meitemark = hud|rev = lunger
34 # Koble tilpasningen til miljøet eller levesettet. # tykt spekk = kaldt hav|lange Henles sløyfer = ørken|motstrøm i beina = å stå i snø|stor vom med mikrober = å leve av gress|mye myoglobin = lange dykk`,
  Y: `23 # Fisken har et hjerte med [to|tre|fire] rom. Etter gjellene er trykket [lavt|høyt|uendret], fordi blodet har gått gjennom mange tynne [kapillærer|klaffer|trakeer]. # Pattedyr løser dette ved å sende blodet tilbake til hjertet før det går ut i kroppen.
45 # En mus taper varme [raskere|saktere|like raskt] per gram enn en elg, fordi forholdet mellom overflate og volum er [større|mindre|likt]. Derfor må musa spise [mer|mindre|like mye] per gram. # Regelen gjelder for alle likevarme dyr.`,
  S: [{ g: "123", sp: "Sorter dyrene etter hvordan de får oksygen.", sp1: "Hvordan får dette dyret oksygen?", k: ["Gjeller", "Lunger", "Ånderør"], t: `0 # torsk # henter oksygen fra vannet
0 # hummer # krepsdyr har gjeller
0 # blåskjell # vannet filtreres gjennom gjellene
0 # rumpetroll # får lunger når det blir voksen frosk
1 # nise # et pattedyr
1 # hoggorm # krypdyr har lunger
1 # svarttrost # fugler har lunger med luftsekker
1 # flaggermus # et pattedyr
2 # maur # insekt
2 # humle # insekt
2 # sommerfugl # insekt
2 # øyenstikker # insekt`, hint: "Hvilken dyregruppe hører dyret til?" }, { g: "2345", sp: "Sorter dyrene.", k: ["Åpent kretsløp", "Lukket kretsløp"], t: `0 # gresshoppe # leddyr
0 # krabbe # leddyr
0 # edderkopp # leddyr
0 # snegle # bløtdyr
1 # meitemark # leddorm med blodårer
1 # blekksprut # aktivt bløtdyr med årer
1 # torsk # virveldyr
1 # kråke # virveldyr
1 # frosk # virveldyr` }],
  K: [[() => F.tabell([["Dyr", "Masse", "Mat per døgn", "Hvilepuls"], ["spissmus", "10 g", "10 g", "700"], ["hare", "4 kg", "300 g", "200"], ["elg", "400 kg", "10 kg", "45"]]), "Tabellen viser omtrentlige tall for tre pattedyr.", `23 # Hvor stor del av sin egen masse spiser elgen per døgn? # 2,5 % # 25 %|10 %|100 % # 10 kg av 400 kg er 0,025.
34 # Hva er sammenhengen i tabellen? # Små dyr har raskere puls og spiser mer per gram # Store dyr har raskest puls|Alle spiser like mye per gram|Pulsen bestemmes bare av kosten # Små dyr taper mye varme og må ha høyere forbrenning.
45 # Hvorfor finnes det nesten ikke pattedyr under 2 gram? # De ville tapt varme raskere enn de kan spise # De ville manglet hjerte|De ville blitt for tunge|De kan ikke ha pels # Den etruskiske spissmusa på rundt 2 gram er nær grensen.`], [() => kurver([["ferskvann", [[0, 14.6], [5, 12.8], [10, 11.3], [15, 10.1], [20, 9.1], [25, 8.3], [30, 7.6]], "bla"]], { y: "oksygen i vann (mg per liter)", x: "temperatur (°C)", fraNull: false }), "Grafen viser hvor mye oksygen ferskvann kan løse (y) ved ulik temperatur (x).", `12 # Hvor mye oksygen kan vannet løse ved 20 °C? # Omtrent 9 mg/L # Omtrent 14 mg/L|Omtrent 20 mg/L|Omtrent 5 mg/L # Les av grafen ved 20.
34 # Hvilken fisk får først problemer i varmt vann? # En som trenger mye oksygen, som ørret # En som trenger lite oksygen, som karuss|Ingen, for fisk puster luft|Alle får det likt # Ørret trives best i kaldt vann. Karuss tåler svært lite oksygen.
5 # Et kraftverk slipper kjølevann på 25 °C ut i en elv på 10 °C. Hva vil skje med oksygenet i elva nedstrøms? # Det synker # Det øker|Det endrer seg ikke, for vannet er rent|Det blir til CO₂ # Varmt vann holder på mindre oksygen, og nedbryterne bruker mer.`]],
  X: [["12", 2.5, r => { const x = r.av(DYRX), q = r.hel(0, 1) ? 2 : 3, alle = [...new Set(DYRX.map(d => d[q]))]; return { type: "valg", sp: q === 2 ? `Hvordan får ${x[1]} oksygen?` : `Hvordan er sirkulasjonssystemet til ${x[1]}?`, fig: F.dyr(x[0], { b: 170 }), svar: stor(x[q]), feil: r.trekk(alle.filter(a => a !== x[q]), 3).map(stor), hint: "Finn først ut hvilken dyregruppe det er.", losning: `${stor(x[1])}: ${x[2]}, ${x[3]}, ${x[4]}.` }; }],
    ["345", 2.2, r => { const s = r.av([2, 3, 4, 5, 6, 10]), l = 6 * s * s, v = s ** 3; return regne(`Tenk deg et terningformet dyr med side ${s} cm.\n\nHvor mange kvadratcentimeter overflate har det per kubikkcentimeter volum? Rund av til to desimaler.`, avr(6 / s, 2), [{ t: `Overflate: $6 \\cdot ${s}^2 = ${l}$ cm². Volum: $${s}^3 = ${v}$ cm³.` }, { t: `$\\frac{${l}}{${v}} \\approx ${tall(avr(6 / s, 2))}$. Jo større dyr, jo mindre tall, og jo mindre varmetap per gram.` }], { enhet: "cm²/cm³", tol: .006 }); }],
    ["45", 1.6, r => { const m = r.av([10, 20, 25, 40, 80]), p = r.av([10, 20, 50, 80, 100]); return regne(`En smågnager veier ${m} g og spiser ${p} % av sin egen vekt hvert døgn.\n\nHvor mange gram mat trenger den på en uke?`, avr(m * p / 100 * 7, 1), `$${m}\\text{ g} \\cdot ${tall(p / 100)} \\cdot 7 = ${tall(avr(m * p / 100 * 7, 1))}\\text{ g}$.`, { enhet: "g" }); }]],
  rask: `Insekter puster med # ånderør # gjeller|lunger|hud
Meitemark puster med # hud # lunger|gjeller|ånderør
Hjerterom hos fisk # 2 # 3|4|1
Hjerterom hos frosk # 3 # 2|4|1
Hjerterom hos fugl # 4 # 2|3|1
Jevn temperatur # likevarm # vekselvarm|kaldblods|tropisk
Mikrober i # vomma # løpen|galleblæren|milten
Kretsløp hos insekter # åpent # lukket|dobbelt|firedelt
Blod mot vann # motstrøm # medstrøm|osmose|tidevann
Klipper kjøtt # rovtann # jeksel|fortenner|melketann
Rein og sau er # drøvtyggere # gnagere|rovdyr|altetere`
});

/* ============================== PLANTEFYSIOLOGI ============================== */
bio({
  id: "bi1-plantefysiologi", navn: "Hvordan planter lever", ikon: "🌿", om: "Vanntransport, spalteåpninger, fotosyntese og hormoner som styrer veksten.", tips: "Er det vann, sukker, gass eller et hormon det handler om?",
  forklar: () => [
    { t: "Et stort bjørketre kan løfte flere hundre liter vann på en varm sommerdag, uten pumpe og uten lyd. Hvordan? Svaret er sola. Vann fordamper fra bladene, og det trekker opp nytt vann nedenfra. Trykk på delene og se hvor vannet går.", f: F.bilde("planten", { utforsk: true }) },
    { t: "**Rothårene** tar opp vann ved osmose og mineraler med aktiv transport. Derfor trenger røttene oksygen. I **vedrørene** (xylem) går vannet opp. Vannmolekylene henger sammen (**kohesjon**) som en lang kjede, og når ett fordamper øverst, dras resten etter. Det heter **transpirasjonssug**.", f: F.flyt(["Vann fordamper fra bladet", "Vannsøylen dras opp i vedrørene", "Nytt vann inn i rota", "Osmose fra jorda til rothårene"], { farger: ["oransje", "bla", "turkis", "brun"] }) },
    { t: "I **silrørene** (floem) går **sukker** fra bladene, der det lages, til røtter, frukter og vekstpunkter, der det trengs. Det kan gå både opp og ned. **Huskeregel:** ved er vann, sil er sukker. Vedrørene er døde celler, silrørene er levende.", f: F.tabell([["", "Vedrør", "Silrør"], ["frakter", "vann og mineraler", "sukker"], ["retning", "opp", "begge veier"], ["celler", "døde, hule", "levende"], ["drives av", "fordamping", "trykk"]]) },
    { t: "Bladet må slippe inn CO₂ uten å tørke ut. Trykk på delene. **Spalteåpningene** åpnes når **lukkecellene** fylles med vann, og lukkes når de blir slappe. I tørke lukkes de, men da stopper også CO₂, og fotosyntesen bremser.", f: F.bilde("bladsnitt", { utforsk: true }) },
    { t: "**Fotosyntesen**: " + kjem("6 CO2 + 6 H2O -> C6H12O6 + 6 O2") + ". Farten bestemmes av det det er **minst** av: lys, CO₂ eller varme. Det kalles **begrensende faktor**. Når kurven flater ut, hjelper det ikke med mer lys. Noe annet begrenser.", f: kurver([["mye CO₂", [[0, 0], [2, 14], [4, 26], [6, 34], [8, 37], [10, 38]], "gronn"], ["lite CO₂", [[0, 0], [2, 11], [4, 15], [6, 16], [8, 16], [10, 16]], "graa"]], { y: "fotosyntese (bobler/min)", x: "lysstyrke (relativ)" }) },
    { t: "**Vanlig feil:** å tro at planter bare puster om natta. De driver **celleånding** hele døgnet. Om dagen er fotosyntesen større, så planten gir fra seg O₂ i sum. **Netto fotosyntese = brutto fotosyntese minus celleånding.** I svakt lys er de like store, og planten verken vinner eller taper sukker.", f: spalter([["Dag", "gul", ["fotosyntese og celleånding", "O₂ ut i sum"]], ["Natt", "bla", ["bare celleånding", "CO₂ ut"]]]) },
    { t: "Planter har **hormoner**. **Auksin** lages i skuddspissen og samler seg på skyggesiden. Der blir cellene lengre, og stengelen bøyer seg mot lyset (**fototropisme**). **Etylen** er en gass som modner frukt. **Abscisinsyre** lukker spalteåpninger i tørke. **Gibberellin** får frø til å spire.", f: F.flyt(["Lys fra høyre", "Auksin flytter seg til venstre side", "Cellene til venstre strekker seg mest", "Stengelen bøyer seg mot høyre, mot lyset"], { farger: ["gul", "lilla", "gronn", "oransje"] }) },
    { t: "Planter trenger også **mineraler**: **nitrogen** til proteiner og DNA, **fosfor** til DNA og ATP, **magnesium** til klorofyll. Mange får hjelp av sopp i røttene, **mykorrhiza**: Soppen gir vann og mineraler, planten gir sukker. **Husk:** Massen til treet kommer mest fra CO₂ i lufta, ikke fra jorda.", f: F.bilde("planten", { navn: ["blad", "stengel", "hovedrot", "rothar"] }) }
  ],
  Q: `1 # Hva frakter vedrørene? # Vann og mineraler # Sukker ~ Sukker går i silrørene.|Klorofyll|Pollen # Vedrørene er døde, hule celler fra rot til blad.
1 # Hvor går CO₂ inn i bladet? # Gjennom spalteåpningene # Gjennom vokslaget|Gjennom røttene|Gjennom bladnervene # Åpningene er mest på undersiden av bladet. #  # bladsnitt
1 # Hva lages i fotosyntesen? # Sukker og oksygen # Vann og karbondioksid|Protein og nitrogen|Bare oksygen # Energien kommer fra lyset. CO₂ og vann er råstoffene.
1 # Hva kalles fordamping av vann fra bladene? # Transpirasjon # Fotosyntese|Respirasjon|Gjæring # Fordampingen driver vannstrømmen opp gjennom planten.
1 # Hvilke celler åpner og lukker spalteåpningene? # Lukkecellene # Rotcellene|Palisadecellene|Silrørcellene # Når de er fulle av vann, bøyer de seg fra hverandre. #  # bladsnitt ? lukkecelle
2 # Hvor kommer mesteparten av massen i et tre fra? # Karbondioksid i lufta # Jorda|Sollyset|Gjødsel # Karbonet i cellulosen kommer fra CO₂. Jorda gir vann og små mengder mineraler.
2 # Når driver planter celleånding? # Hele døgnet # Bare om natta|Bare om dagen|Aldri # Alle levende celler trenger ATP hele tiden.
2 # Hvorfor lukker spalteåpningene seg i tørke? # Planten sparer på vannet # Planten får for mye oksygen|Bladet blir for grønt|Vannet blir for varmt # Prisen er at mindre CO₂ slipper inn, så fotosyntesen går ned.
2 # Hvor lages auksin, og hva gjør det? # I skuddspissen, og det får celler til å strekke seg # I rota, og det frakter sukker|I blomsten, og det lager pollen|I silrørene, og det tar opp vann # Når auksin samler seg på skyggesiden, bøyer skuddet seg mot lyset.
2 # Hvorfor blir umodne bananer modne raskere i en pose med et eple? # Eplet gir fra seg etylen # Eplet gir fra seg sukker|Bananene får mer lys|Posen er tett for bakterier # Etylen er et plantehormon i gassform. I posen blir konsentrasjonen høy.
2 # Hva er mykorrhiza? # Et samarbeid mellom sopp og planterøtter # En sykdom på blader|Et rør som frakter vann|Et hormon for vekst # Soppen utvider rotsystemet, og planten betaler med sukker.
3 # Hvorfor dør mange potteplanter av for mye vann? # Røttene får for lite oksygen # Bladene får for mye CO₂|Vannet inneholder for mye energi|Cellene sprekker av turgor # Uten oksygen kan ikke røttene lage nok ATP til å ta opp mineraler, og de begynner å råtne.
3 # En gartner ringbarker et tre: En ring av barken fjernes rundt hele stammen. Treet dør etter en tid. Hvorfor? # Sukkeret når ikke røttene # Vannet når ikke bladene|Bladene får for lite CO₂|Stammen blir for svak # Silrørene ligger i barken. Vedrørene er innenfor og er hele, så bladene klarer seg en stund.
3 # Hva er begrensende faktor når mer lys ikke lenger gir mer fotosyntese? # Noe annet, for eksempel CO₂ eller temperatur # Fortsatt lyset|Mengden sukker i røttene|Oksygenet i lufta # Kurven flater ut fordi en annen faktor nå bestemmer farten.
3 # Hvorfor har mange fjellplanter små, tykke blader med hår? # De mister mindre vann i vind # De skal fange flere insekter|De får mer nitrogen|De trenger ikke spalteåpninger # Hår og et tykt vokslag holder et fuktig luftlag inntil bladet.
3 # Bladene på en plante blir gule mellom nervene. Hvilket mineral mangler trolig? # Magnesium # Kalsium|Natrium|Jod # Magnesium sitter midt i klorofyllmolekylet. Uten det kan ikke planten lage nok.
4 # I et drivhus er det lyst og varmt, men veksten har stanset opp på formiddagen. Hva bør gartneren prøve? # Tilføre CO₂ # Tilføre oksygen|Senke temperaturen til 5 °C|Fjerne røttene # I et tett drivhus kan CO₂ bli brukt opp. Da er CO₂ den begrensende faktoren.
4 # En skuddspiss blir dekket med en liten lystett hette. Lyset kommer fra siden. Hva skjer? # Skuddet vokser rett opp # Skuddet bøyer seg mer enn før|Skuddet slutter helt å vokse|Skuddet bøyer seg fra lyset # Det er spissen som merker lyset. Slik viste Charles og Francis Darwin i 1880 hvor sansingen skjer.
4 # Hvorfor er silrørene avhengige av levende celler, mens vedrørene er døde? # Sukker må lastes inn med aktiv transport # Vann er tyngre enn sukker|Sukker kan ikke løses i vann|Døde celler tåler ikke lys # Lastingen krever ATP. Vannet i vedrørene dras derimot opp av fordampingen.
4 # Et blad måles i svakt lys. Det tar verken opp eller gir fra seg CO₂. Hva betyr det? # Fotosyntesen er lik celleåndingen # Bladet er dødt|Bladet mangler spalteåpninger|Det finnes ikke CO₂ i lufta # Dette lysnivået kalles kompensasjonspunktet.
5 # To like planter står i sol. På den ene er undersiden av bladene smurt med vaselin. Hva venter du? # Mindre vanntap og mindre fotosyntese # Mer vanntap og mer fotosyntese|Mindre vanntap, men lik fotosyntese|Ingen forskjell # Spalteåpningene tettes. Da stopper både vanndampen ut og CO₂ inn.
5 # Radioaktivt merket CO₂ gis til ett blad. Etter noen timer finnes merket karbon i rota. Hvilken vei har det gått? # Som sukker gjennom silrørene # Som CO₂ gjennom vedrørene|Som oksygen gjennom lufta|Som vann gjennom spalteåpningene # Karbonet bygges inn i sukker, som fraktes i silrørene dit det trengs.
5 # Vannstrømmen i et tre er høyest rundt klokka 14 og nesten null om natta. Hva forklarer det best? # Fordampingen følger lys og varme # Røttene tar bare opp vann i lys|Vannet fryser hver natt|Bladene lager vann om dagen # Om natta er spalteåpningene stort sett lukket, og lufta er kaldere og fuktigere.
35 # Hva øker transpirasjonen? # Vind|Høy temperatur|Tørr luft # Mørke|Svært fuktig luft # Forskjellen i vanndamp mellom bladet og lufta driver fordampingen.`,
  P: `1 # Planter trenger oksygen til røttene. # Planter trenger bare karbondioksid og aldri oksygen.
12 # Sukker går i silrørene. # Sukker går i vedrørene.
2 # Fotosyntesen skjer i kloroplastene. # Fotosyntesen skjer i mitokondriene.
2 # Det meste av vannet planten tar opp, fordamper. # Det meste av vannet planten tar opp, blir til sukker.
3 # Et tre får det meste av massen sin fra lufta. # Et tre får det meste av massen sin fra jorda.
4 # Plantehormoner kan ha ulik virkning i ulike deler av planten. # Plantehormoner virker bare i røttene.`,
  B: `1 # spalteåpning # liten åpning i bladet der gasser går inn og ut # spalteåpninger|stomata
1 # transpirasjon # fordamping av vann fra planten # =
2 # vedrør # døde, hule celler som frakter vann oppover # xylem|vedrørene
2 # silrør # levende celler som frakter sukker # floem|silrørene
2 # begrensende faktor # det som det er minst av, og som bestemmer farten # =
2 # auksin # plantehormon som får celler til å strekke seg # auxin
3 # fototropisme # planten vokser mot lyset # =
3 # mykorrhiza # samarbeid mellom sopp og planterøtter # =
3 # etylen # plantehormon i gassform som modner frukt # eten
4 # kompensasjonspunktet # lysstyrken der fotosyntese og celleånding er like store # kompensasjonspunkt
4 # kohesjon # vannmolekyler som holder sammen med hverandre # =`,
  D: `12 # bladsnitt # palisade # de høye, tette cellene der det meste av fotosyntesen skjer
12 # bladsnitt # spalte # åpningen der CO₂ går inn
123 # bladsnitt # lukkecelle # cellen som styrer åpningen
12 # bladsnitt # kutikula # laget som hindrer uttørking
123 # bladsnitt # svampvev # vevet med mye luft mellom cellene
12 # bladsnitt # ledning # delen med rør for vann og sukker
2 # bladsnitt # overhud # de klare cellene som slipper lyset gjennom
12 # planten # rothar # delene som tar opp mest vann
12 # planten # hovedrot # delen som holder planten fast og lagrer næring
12 # planten # bladnerve # rørene som fører vann ut i bladet
12 # fotosyntese # co2 # gassen planten trenger
12 # fotosyntese # oksygen # gassen som blir til overs
12 # fotosyntese # sukker # stoffet som lagrer energien fra lyset`,
  R: `12 # Følg vannet gjennom planten. Sett delene i rekkefølge. # jorda|rothår|vedrør i rota|vedrør i stengelen|bladnerve|spalteåpning|lufta # Vannet går fra fuktig jord til tørr luft.
23 # Et skudd bøyer seg mot vinduet. Sett hendelsene i rekkefølge. # Lyset treffer skuddet fra siden|Spissen merker lyset|Auksin flytter seg til skyggesiden|Cellene på skyggesiden strekker seg|Skuddet bøyer seg mot lyset # Bøyningen kommer av at den ene siden vokser mest.
34 # Det blir tørt i jorda. Sett reaksjonene i rekkefølge. # Røttene får lite vann|Abscisinsyre lages|Lukkecellene mister vann|Spalteåpningene lukkes|Mindre CO₂ kommer inn|Fotosyntesen bremser # Planten overlever tørken, men vokser mindre.`,
  A: `12 # Koble plantedelen til oppgaven. # rothår = tar opp vann og mineraler|vedrør = frakter vann opp|silrør = frakter sukker|spalteåpning = slipper gasser inn og ut|vokslag = hindrer uttørking
34 # Koble hormonet til virkningen. # auksin = cellene strekker seg|etylen = frukten modnes|abscisinsyre = spalteåpningene lukkes|gibberellin = frøet spirer|cytokinin = cellene deler seg
23 # Koble mineralet til det planten bruker det til. # nitrogen = proteiner og DNA|magnesium = klorofyll|fosfor = ATP og DNA|kalium = styre vannet i lukkecellene`,
  Y: `23 # Vann går opp i [vedrørene|silrørene|barken] fordi det [fordamper|kondenserer|fryser] fra bladene. Vannmolekylene [henger sammen|skyver hverandre|løser seg opp], så hele søylen dras etter. # Dette er transpirasjonssug og kohesjon.
45 # Et blad har brutto fotosyntese på 12 og celleånding på 3 enheter. Netto fotosyntese er [9|15|4]. I mørke er netto fotosyntese [−3|0|12], fordi planten bare har [celleånding|fotosyntese|transpirasjon]. # Netto er brutto minus celleånding: 12 − 3 = 9. I mørke er brutto null.`,
  S: [{ g: "123", sp: "Sorter: hvilken prosess hører dette til?", sp1: "Hvilken prosess er det?", k: ["Fotosyntese", "Celleånding", "Transpirasjon"], t: `0 # tar opp CO₂ # karbonet blir til sukker
0 # trenger lys og klorofyll # skjer i kloroplastene
0 # lager oksygen # vannmolekyler spaltes
1 # bruker oksygen # skjer i mitokondriene
1 # skjer i alle levende celler, også i rota # alle trenger ATP
1 # gir fra seg CO₂ # sukker brytes ned
2 # vann blir til damp # skjer mest gjennom spalteåpningene
2 # trekker vann opp fra røttene # fordampingen driver strømmen
2 # øker når det blåser # tørr luft kommer til bladet` }, { g: "345", sp: "Sorter: øker eller minker dette fotosyntesen på en klar sommerdag med nok vann?", k: ["Øker", "Minker"], t: `0 # mer CO₂ i drivhuset # CO₂ er ofte begrensende
0 # temperaturen går fra 8 til 22 °C # enzymene arbeider raskere
0 # planten får magnesium den manglet # mer klorofyll
1 # spalteåpningene lukkes i sterk varme # mindre CO₂ inn
1 # trærne rundt skygger for planten # mindre lys
1 # larver spiser halve bladarealet # mindre areal fanger lys
1 # temperaturen stiger til 45 °C # enzymene tar skade` }],
  K: [[() => kurver([["vind", [[0, 0], [1, 4.2], [2, 8.5], [3, 12.8], [4, 17]], "bla"], ["stille", [[0, 0], [1, 2.1], [2, 4], [3, 6.2], [4, 8.1]], "gronn"], ["mørke", [[0, 0], [1, .4], [2, .9], [3, 1.2], [4, 1.6]], "graa"]], { y: "vannopptak i alt (mL)", x: "timer", xt: [0, 1, 2, 3, 4] }), "Tre like bjørkekvister sto i målerør. Grafen viser hvor mye vann de hadde tatt opp i alt (y) etter antall timer (x).", `12 # Hvilken kvist tok opp mest vann? # Den i vind # Den i mørke|Den i stille luft|Alle like mye # Den blå linjen er høyest hele veien.
23 # Omtrent hvor fort tok kvisten i vind opp vann? # 4 mL per time # 17 mL per time|2 mL per time|1 mL per time # 17 mL på 4 timer er litt over 4 mL per time.
34 # Hvorfor er opptaket så lite i mørke? # Spalteåpningene er stort sett lukket # Vannet fryser|Kvisten er død|Fotosyntesen lager vann # Uten lys åpner ikke spalteåpningene seg, og fordampingen er liten.
5 # Hva må være likt for at forskjellen mellom vind og stille skal være til å stole på? # Bladarealet og temperaturen # Fargen på målerørene|Antall elever som leste av|Tidspunktet kvistene ble kastet # Mer bladareal eller varmere luft gir også mer fordamping.`], [() => F.tabell([["Lys", "CO₂", "Temp.", "Bobler/min"], ["lavt", "lav", "20 °C", "8"], ["høyt", "lav", "20 °C", "12"], ["høyt", "høy", "20 °C", "35"], ["høyt", "høy", "30 °C", "48"]]), "Vasspest ble målt under fire ulike forhold.", `23 # Hvilken endring ga størst økning? # Mer CO₂ i sterkt lys # Mer lys med lite CO₂|Høyere temperatur|Ingen av dem # Fra 12 til 35 er 23 bobler mer.
34 # Hva begrenset fotosyntesen i rad 2? # CO₂ # Lyset|Vannet|Oksygenet # Da CO₂ økte, økte farten kraftig uten at noe annet ble endret.
5 # Hvilken måling mangler hvis vi vil vite om lys har mer å si når det er mye CO₂? # Lavt lys og høy CO₂ ved 20 °C # Høyt lys og lav CO₂ ved 30 °C|Mørke uten vasspest|Høyt lys og høy CO₂ ved 40 °C # Da kan rad 3 sammenlignes med en rad der bare lyset er ulikt.`]],
  X: [["23", 2, r => { const v = r.av([1.5, 2, 2.4, 3, 4, 5]), t = r.av([2, 3, 4, 5]); return regne(`En kvist tar opp ${tall(avr(v * t, 1))} mL vann på ${t} timer.\n\nHvor fort tar den opp vann?`, v, `$\\frac{${tall(avr(v * t, 1))}\\text{ mL}}{${t}\\text{ timer}} = ${tall(v)}\\text{ mL per time}$.`, { enhet: "mL/time", hint: "Del volumet på tiden." }); }],
    ["345", 2.4, r => { const c = r.hel(2, 6), n = r.hel(5, 20); return r.sjanse(.5) ? regne(`Et blad tar opp ${n} mg CO₂ per time i lys. I mørke gir det fra seg ${c} mg CO₂ per time.\n\nHvor stor er den samlede (brutto) fotosyntesen i mg CO₂ per time?`, n + c, `Celleåndingen skjer også i lys. Brutto = netto + celleånding = ${n} + ${c} = ${n + c} mg per time.`, { enhet: "mg/time", hint: "Noe av CO₂-en bladet bruker, kommer fra dets egen celleånding.", hvis: { [n - c]: "Celleåndingen skal legges til. Den skjuler en del av fotosyntesen." } }) : regne(`Brutto fotosyntese i et blad er ${n + c} mg CO₂ per time, og celleåndingen er ${c} mg per time.\n\nHva er netto opptak på ${10} timer i lys?`, 10 * n, `Netto per time: ${n + c} − ${c} = ${n} mg. På 10 timer: ${10 * n} mg.`, { enhet: "mg", hint: "Finn netto per time først." }); }],
    ["345", 2, r => { const k = r.av([12, 15, 18, 20, 24, 30]), a = r.av([.1, .2, .25, .5]); return regne(`I et synsfelt på ${tall(a)} mm² teller du ${k} spalteåpninger på undersiden av et blad.\n\nHvor mange er det per mm²?`, avr(k / a, 1), `$\\frac{${k}}{${tall(a)}} = ${tall(avr(k / a, 1))}$ per mm².`, { enhet: "per mm²", hint: "Tetthet er antall delt på areal." }); }]],
  rask: `Frakter vann # vedrør # silrør|kloroplast|kutikula
Frakter sukker # silrør # vedrør|rothår|kutikula
Fordamping fra blad # transpirasjon # respirasjon|gjæring|osmose
CO₂ går inn # spalteåpning # vokslag|rothår|bladnerve
Modner frukt # etylen # auksin|insulin|ADH
Vokser mot lyset # fototropisme # fotosyntese|gravitasjon|kohesjon
Midt i klorofyll # magnesium # jern|kalsium|jod
Sopp og røtter # mykorrhiza # lav|kitin|plasmid
Får celler til å strekke seg # auksin # etylen|lipase|EPO
Brutto 10, ånding 3 # netto 7 # netto 13|netto 30|netto 3
Driver vannet opp # fordamping # tyngdekraft|hjerte|vind i rota
Skjer hele døgnet # celleånding # fotosyntese|blomstring|pollinering`
});

/* ============================== FORMERING ============================== */
bio({
  id: "bi1-formering", navn: "Forplantning hos planter og dyr", ikon: "🌼", om: "Kjønnet og ukjønnet formering, blomster, hormonsyklus og fosterutvikling.", tips: "Spør: Er det én eller to foreldre, og hvor møtes kjønnscellene?",
  forklar: () => [
    { t: "Et jordbær kan bli til en ny plante på to måter: fra et frø, eller fra en utløper som slår rot. Det siste er **ukjønnet formering**: én forelder, og avkommet er en genetisk kopi. **Kjønnet formering** blander arv fra to foreldre.", f: spalter([["Ukjønnet", "turkis", ["én forelder", "kopier (mitose)", "raskt, trenger ingen partner"]], ["Kjønnet", "rosa", ["to kjønnsceller", "ny kombinasjon (meiose)", "gir variasjon"]]]) },
    { t: "Hva er best? I et stabilt miljø kan kopier være en fordel, for foreldrene er alt tilpasset. Når miljøet endrer seg eller nye sykdommer kommer, er **variasjon** en forsikring: Noen tåler kanskje endringen. Mange planter gjør begge deler.", f: F.tabell([["", "Kopier", "Variasjon"], ["fart", "rask", "langsom"], ["partner", "nei", "oftest ja"], ["ny sykdom", "alle like utsatt", "noen kan klare seg"]]) },
    { t: "Trykk på delene i blomsten. **Støvbæreren** lager pollen, og **fruktknuten** har frøemner med eggceller. Når pollenet lander på arret, er det **pollinering**. Først når hanncellen når eggcellen, er det **befruktning**.", f: F.bilde("blomst", { utforsk: true }) },
    { t: "Pollenkornet vokser en **pollenslange** ned gjennom griffelen. Hos blomsterplanter skjer en **dobbel befruktning**: Én hanncelle smelter sammen med eggcellen og blir til kimen, og en annen gir opphav til **frøhviten**, matpakken i frøet. Frøemnet blir til frø, og fruktknuten blir til frukt.", f: F.bilde("pollinering", { navn: ["pollen", "arr", "pollenror", "froemne"] }) },
    { t: "Hos dyr finnes to hovedløsninger. **Ytre befruktning**: Torsk gyter millioner av egg i vannet, men få overlever. **Indre befruktning**: Pattedyr, fugler og insekter fører sædcellene inn i hunnen. Da trengs færre egg, og mange dyr bruker mer energi på hvert avkom.", f: F.tabell([["Art", "Avkom per kull", "Omsorg"], ["torsk", "millioner av egg", "ingen"], ["frosk", "1000–2000 egg", "ingen"], ["kjøttmeis", "8–12 egg", "mye"], ["elg", "1–2 kalver", "svært mye"]]) },
    { t: "Hos mennesker styres syklusen av fire hormoner. **FSH** får en eggblære til å vokse, og den lager **østrogen**, som bygger slimhinnen. En topp av **LH** utløser **eggløsning**. Restene, **det gule legemet**, lager **progesteron**, som holder slimhinnen klar. Blir ikke egget befruktet, synker hormonene, og mensen kommer.", f: F.bilde("menssyklus", { utforsk: true }) },
    { t: "Befruktningen skjer i **egglederen**. Etter omtrent en uke fester den lille cellekulen seg i slimhinnen. **Morkaken** lar oksygen og næring gå fra mors blod til fosterets uten at blodet blandes. Hormonet **hCG** holder det gule legemet i gang, og det er dette en graviditetstest måler.", f: F.bilde("gravid", { navn: ["morkake", "snor", "vann", "foster", "livmor"] }) },
    { t: "**Prevensjon** virker på ulike steder: Kondom hindrer sædceller i å nå egget og beskytter også mot seksuelt overførbare infeksjoner. P-piller, p-stav og hormonspiral virker med hormoner. Spør helsesykepleier om hva som passer. **Vanlig feil:** å tro at alle har syklus på 28 dager. Lengden varierer mye fra person til person. **Husk:** pollinering er ikke befruktning, og kjønnet formering gir variasjon.", f: F.flyt(["Meiose gir kjønnsceller", "Befruktning: to blir én zygote", "Mitose: cellene blir flere", "Cellene spesialiserer seg", "Et nytt individ"], { farger: ["lilla", "rosa", "oransje", "gronn", "bla"] }) }
  ],
  Q: `1 # Hvor lages pollen i en blomst? # I støvknappene # I arret|I fruktknuten|I kronbladene # Støvknappene sitter øverst på støvtrådene. #  # blomst
1 # Hva kalles det når pollen lander på arret? # Pollinering # Befruktning ~ Befruktningen skjer først når hanncellen når eggcellen.|Spiring|Frøspredning # Vind, vann og dyr kan frakte pollen.
1 # Hvor skjer befruktningen hos mennesker? # I egglederen # I eggstokken|I livmorhalsen|I morkaken # Etterpå fraktes det befruktede egget til livmoren.
1 # Hva blir frøemnet til etter befruktningen? # Et frø # En frukt ~ Det er fruktknuten som blir til frukt.|Et kronblad|Et pollenkorn # Inni frøet ligger kimen og en matpakke.
1 # Hvor mange foreldre trengs i ukjønnet formering? # Én # To|Tre|Ingen # Avkommet får det samme arvematerialet som forelderen.
2 # Hva er fordelen med ukjønnet formering? # Det går raskt og krever ingen partner # Avkommet blir svært ulikt|Avkommet får dobbelt så mye DNA|Det gir alltid sterkere planter # Ulempen er at alle er like, og like utsatt for de samme sykdommene.
2 # Hvilket hormon utløser eggløsningen? # LH # Progesteron|Insulin|ADH # En kraftig topp av LH fra hypofysen får eggblæren til å sprekke. #  # menssyklus ! losning
2 # Hva gjør progesteron? # Holder slimhinnen i livmoren klar # Utløser fødselen|Får eggblæren til å vokse|Starter mensen # Når nivået synker, løsner slimhinnen.
2 # Hvorfor gyter en torsk millioner av egg? # Nesten alle eggene og larvene dør # Torsken vet ikke hvor mange som trengs|Hvert egg trenger mange sædceller|Eggene skal være mat for foreldrene # Med ytre befruktning og ingen omsorg kan bare et svært høyt antall gi noen få voksne.
2 # Hva er oppgaven til morkaken? # Å utveksle stoffer mellom mor og foster # Å blande blodet fra mor og foster|Å lage eggceller|Å beskytte fosteret mot lyd # Blodet holdes atskilt, men oksygen, næring og avfall går gjennom.
2 # Hvilken prevensjon beskytter også mot seksuelt overførbare infeksjoner? # Kondom # P-piller|P-stav|Hormonspiral # Kondomet er en fysisk sperre. Hormonell prevensjon hindrer graviditet, men ikke smitte.
3 # Hvorfor har blomster som bestøves av vind, sjelden store og fargerike kronblader? # De trenger ikke å lokke til seg insekter # Vinden river av alle fargene|De lager ikke pollen|De har ikke eggceller # Bjørk, hassel og gress bruker i stedet energien på svært mye pollen.
3 # Hva er poenget med at mange planter hindrer selvbestøvning? # Avkommet får større variasjon # Planten sparer vann|Pollenet blir lettere|Frøene spirer raskere # Noen har støvbærere og arr som modnes til ulik tid, andre avviser eget pollen.
3 # Hvorfor inneholder egget til en fugl så mye mer næring enn egget til et menneske? # Fugleungen får ikke mat fra moren gjennom en morkake # Fugler har større kjønnsceller for å fly|Mennesker trenger ikke næring før fødselen|Fugleegget må ha plass til to unger # Plommen må rekke til hele utviklingen fram til klekking.
3 # En graviditetstest påviser hCG. Hvorfor er hormonet nyttig for kroppen? # Det holder det gule legemet i gang, så mensen uteblir # Det får fosteret til å vokse raskere|Det utløser ny eggløsning|Det fjerner slimhinnen # Uten hCG ville progesteronet falle, og slimhinnen ville løsne.
3 # Hvorfor må pollen fra eple lande på en epleblomst og ikke på en tulipan? # Pollen vokser bare på arr av samme eller nært beslektet art # Tulipaner har ikke arr|Eplepollen er for tungt|Tulipaner blomstrer bare om natta # Arret kjenner igjen stoffer på pollenkornet.
4 # Alle bananplantene av sorten i butikken er kopier av hverandre. Hvilken risiko gir det? # Én sykdom kan ramme alle # Bananene blir alltid mindre|Plantene får for mye variasjon|Plantene kan ikke lenger drive fotosyntese # En soppsykdom har allerede slått ut én tidligere sort nesten helt.
4 # P-piller med østrogen og et stoff som ligner progesteron, hindrer graviditet. Hvordan? # Lite FSH og LH gir ingen eggløsning # De ødelegger eggcellene i eggstokken|De tetter egglederne for alltid|De dreper sædcellene # Dette er negativ tilbakekobling: Hormonene i pillen får hypofysen til å sende mindre signal.
4 # Bladlus føder kopier av seg selv om sommeren og formerer seg kjønnet om høsten. Hva er fordelen? # Rask vekst når det er mat, og variasjon før vinteren # Færre lus om sommeren|Kopiene tåler alltid mer kulde|De slipper å spise om høsten # De befruktede eggene overvintrer. Neste vår er det mange ulike varianter.
4 # Hva skjer med humlebestøvde planter hvis humlene kommer to uker for sent etter en tidlig vår? # Færre blomster blir pollinert, og det blir færre frø # Plantene bytter til vind samme år|Frøene blir større og flere|Blomstene lager mer nektar og venter # Klimaendringer kan forskyve plante og insekt ulikt i tid.
5 # Du skjærer opp et eple. De fleste frøemnene er blitt til frø, men to er små og tomme. Hva er den beste forklaringen? # To frøemner ble ikke befruktet # To pollenkorn ble til én frukt|To frø ble spist av insekter|Fruktknuten manglet # Hvert frøemne trenger sin egen pollenslange.
5 # Du vil finne ut om en plante trenger insekter for å lage frø. Hvilken behandling er best? # Noen blomster dekkes med finmasket nett, andre står åpne # Alle blomstene dekkes med nett|Alle plantene vannes mer|Noen planter flyttes innendørs og får lampe # Da er tilgangen på insekter den eneste viktige forskjellen. Nettet må slippe gjennom lys.
5 # LH-toppen kommer på dag 17 i en syklus. Omtrent når kan mensen ventes hvis egget ikke befruktes? # Rundt dag 31–32 # Rundt dag 21|Rundt dag 28|Rundt dag 45 # Eggløsningen kommer omtrent et døgn etter toppen, og det er vanligvis rundt 14 dager fra eggløsning til mens.
34 # Hva gir genetisk variasjon ved kjønnet formering? # Overkrysning|Tilfeldig fordeling av kromosomer|Tilfeldig hvilke kjønnsceller som møtes # Mitose i zygoten|Lengden på svangerskapet # Meiosen stokker genene, og befruktningen kombinerer to tilfeldige kjønnsceller.`,
  P: `1 # Pollinering kommer før befruktning. # Pollinering og befruktning er det samme.
1 # En plante kan formere seg uten frø. # Alle planter må ha frø for å formere seg.
2 # Mors og fosterets blod blandes normalt ikke. # Mors og fosterets blod blandes i morkaken.
2 # Lengden på menstruasjonssyklusen varierer fra person til person. # Alle friske mennesker har en syklus på nøyaktig 28 dager.
3 # Ukjønnet formering bygger på mitose. # Ukjønnet formering bygger på meiose.
4 # Kjønnet formering gir variasjon som kan være nyttig når miljøet endres. # Kjønnet formering gir alltid avkom som er bedre tilpasset enn foreldrene.`,
  B: `1 # pollinering # pollen lander på arret # bestøvning
1 # befruktning # to kjønnsceller smelter sammen # =
1 # zygote # den befruktede eggcellen # =
2 # ukjønnet formering # én forelder får avkom som er genetiske kopier # =
2 # eggløsning # et modent egg slipper ut av eggstokken # =
2 # fruktknute # delen av blomsten der frøemnene ligger # fruktknuten
2 # morkake # organ der mor og foster utveksler stoffer # morkaken|placenta
3 # pollenslange # røret som vokser fra pollenkornet ned til frøemnet # =
3 # frøhvite # næringsvevet i frøet # endosperm
4 # hCG # hormonet en graviditetstest måler # HCG
4 # det gule legemet # restene av eggblæren, som lager progesteron # gule legemet|det gule legeme`,
  D: `12 # blomst # stovknapp # stedet der pollen lages
12 # blomst # arr # den klebrige toppen som fanger pollen
12 # blomst # fruktknute # delen som blir til frukt
12 # blomst # froemne # delen som blir til frø
12 # blomst # nektar # belønningen til insektene
2 # blomst # griffel # stilken pollenslangen vokser gjennom
12 # livmor # eggleder # stedet der egg og sædcelle møtes
12 # livmor # eggstokk # organet der eggcellene modnes
123 # livmor # slimhinne # laget som bygges opp hver måned
123 # menssyklus # losning # hendelsen som utløses av LH
123 # menssyklus # gult # restene av eggblæren
123 # menssyklus # slimhinne # laget som vokser og blir klart for et egg
23 # gravid # morkake # organet der mor og foster utveksler stoffer
23 # gravid # snor # forbindelsen med blodårer til fosteret
23 # gravid # vann # væsken som beskytter mot støt`,
  R: `12 # Fra blomst til plante. Sett hendelsene i rekkefølge. # pollinering|pollenslangen vokser|befruktning|frøet modnes|frøet spres|frøet spirer # Pollineringen er bare begynnelsen.
23 # Sett hendelsene i en syklus uten graviditet i rekkefølge fra første mensdag. # Slimhinnen løsner|En eggblære vokser|Østrogen bygger opp slimhinnen|LH-toppen kommer|Egget løsner|Progesteronet øker|Hormonene synker # Når hormonene synker, begynner en ny syklus.
34 # Sett hendelsene etter befruktningen i rekkefølge. # zygote|to celler|en klump av celler|cellekulen fester seg i slimhinnen|morkaken dannes|organene er dannet # Etter omtrent 12 uker er alle organene på plass, men de må vokse og modnes.`,
  A: `12 # Koble delen til det den blir til eller lager. # støvknapp = lager pollen|frøemne = blir til frø|fruktknute = blir til frukt|kronblad = lokker til seg insekter|nektar = lønn til insektene
34 # Koble hormonet til virkningen. # FSH = får en eggblære til å vokse|LH = utløser eggløsning|østrogen = bygger opp slimhinnen|progesteron = holder slimhinnen klar|hCG = holder det gule legemet i gang
23 # Koble arten til formeringsmåten. # jordbær = utløpere og frø|potet = knoller og frø|gjær = knoppskyting|bakterie = deling i to|løk = sideløk og frø`,
  Y: `23 # Eggcellen har [23|46|92] kromosomer, og sædcellen har [23|46|2]. Zygoten har derfor [46|23|92], og videre deler den seg med [mitose|meiose|befruktning]. # Kjønnscellene er haploide. Resten av cellene i kroppen er diploide.
45 # I slutten av syklusen synker progesteron når [det gule legemet|hypofysen|morkaken] brytes ned. Med lite progesteron kan [FSH|insulin|ADH] øke igjen, og en ny [eggblære|livmor|sædcelle] begynner å vokse. # Tilbakekoblingen fra eggstokken bremser ikke lenger hypofysen.`,
  S: [{ g: "123", sp: "Sorter: kjønnet eller ukjønnet formering?", k: ["Kjønnet", "Ukjønnet"], t: `0 # en løvetann lager frø etter at egg og hanncelle smelter sammen # to kjønnsceller
0 # laksen gyter i elva # egg og sædceller møtes i vannet
0 # en elgku får to kalver # indre befruktning
0 # en humle fører pollen mellom to epletrær # gir befruktning og frø
1 # en potetknoll gir ny plante # kopi av morplanten
1 # jordbærplanten sender ut utløpere # kopi
1 # en gjærcelle danner en knopp # kopi
1 # en bakterie deler seg i to # kopi
1 # en stikling av pil slår rot # kopi` }, { g: "345", sp: "Sorter trekkene: hører de til en strategi med mange og små avkom eller få og store?", k: ["Mange og små", "Få og store"], t: `0 # torsk # egg i millioner, ingen omsorg
0 # løvetann # hundrevis av lette frø
0 # orkidé # frø som støv
0 # frosk # store klaser med egg
1 # elg # én eller to kalver som følger moren
1 # havørn # ett til tre egg og lang omsorg
1 # nise # én unge om gangen
1 # hassel # få, tunge nøtter med mye næring` }],
  K: [[() => kurver([["LH", [[1, 8], [7, 9], [12, 18], [14, 95], [16, 12], [21, 7], [28, 7]], "oransje", [14.7, 91, "start"]], ["progesteron", [[1, 4], [7, 4], [14, 8], [18, 45], [21, 75], [25, 40], [28, 5]], "lilla", [21.7, 78, "start"]]], { y: "hormonnivå (relativt)", x: "dag i syklusen", xt: [1, 7, 14, 21, 28] }), "Grafen viser to hormoner (y) gjennom en syklus på 28 dager (x).", `12 # Hvilken dag er LH høyest? # Dag 14 # Dag 1|Dag 21|Dag 28 # Den oransje toppen er ved dag 14.
23 # Hva skjer rett etter LH-toppen? # Egget løsner # Mensen begynner|Slimhinnen er helt borte|Fosteret fester seg # Eggløsningen kommer omtrent et døgn etter toppen.
34 # Hvor kommer progesteronet etter dag 14 fra? # Det gule legemet # Hypofysen|Morkaken|Bukspyttkjertelen # Eggblæren blir til det gule legemet etter eggløsningen.
5 # Hvordan ville den lilla kurven sett ut fra dag 25 hvis egget var befruktet og hadde festet seg? # Den ville holdt seg høy # Den ville falt raskere|Den ville vært null hele tiden|Den ville fulgt LH # hCG holder det gule legemet i gang.`], [() => F.tabell([["Behandling", "Blomster", "Med frukt"], ["åpen", "50", "34"], ["dekket med nett", "50", "3"], ["håndpollinert", "50", "42"]]), "Epleblomster fikk tre ulike behandlinger.", `23 # Hvor stor andel av de åpne blomstene ga frukt? # 68 % # 34 %|50 %|84 % # 34 av 50 er 68 %.
34 # Hva er den beste konklusjonen? # Insekter er viktige for å få epler # Epler trenger aldri insekter|Nettet drepte alle blomstene|Vind er den viktigste bestøveren # Med nett ble det nesten ingen frukt, mens åpne blomster ga mange.
5 # Hva forteller det at håndpollinerte blomster ga mest frukt? # Det kom litt for få insekter til de åpne blomstene # Insektene ødela mange blomster|Håndpollinering gir flere blomster|Nettet slapp inn insekter # Bonden kan få mer frukt ved å legge til rette for flere bier og humler.`]],
  X: [["23", 1.7, r => { const n = r.av([40, 50, 60, 80, 120, 150, 200]), p = r.av([15, 20, 35, 45, 60, 65, 75, 85]), k = n * p / 100; return Number.isInteger(k) ? regne(`${n} frø ble sådd, og ${k} spirte.\n\nHva er spireprosenten?`, p, `$\\frac{${k}}{${n}} \\cdot 100\\,\\% = ${p}\\,\\%$.`, { enhet: "%", hint: "Del antall som spirte på antall som ble sådd." }) : regne(`Spireprosenten til frøene i en pose er ${p} %. Du trenger 20 planter.\n\nHvor mange frø må du minst så? Rund opp til helt tall.`, Math.ceil(2000 / p), `$20 : ${tall(p / 100)} \\approx ${tall(avr(2000 / p, 1))}$, så du må så ${Math.ceil(2000 / p)} frø.`, { enhet: "frø", hint: "Hvor mange frø gir 20 når bare en del spirer?" }); }],
    ["45", 2.2, r => { const e = r.av([500000, 1000000, 2000000, 5000000]), o = r.av([2, 4, 5, 10]); return regne(`En torsk gyter ${tall(e)} egg. ${o} av avkommene lever til de selv kan gyte.\n\nHvor mange overlever per million egg?`, avr(o / e * 1e6, 1), `$\\frac{${o}}{${tall(e)}} \\cdot 1\\,000\\,000 = ${tall(avr(o / e * 1e6, 1))}$ per million.`, { enhet: "per million", tol: .01, hint: "Finn andelen, og gang med en million." }); }],
    ["34", 1.6, r => { const s = r.av([25, 26, 27, 29, 30, 31, 32, 34, 35]); return regne(`Det er vanligvis omtrent 14 dager fra eggløsning til neste mens. En person har en syklus på ${s} dager.\n\nPå omtrent hvilken syklusdag er eggløsningen?`, s - 14, `${s} − 14 = ${s - 14}. Det er tiden før eggløsningen som varierer mest. Slike beregninger er for usikre til å brukes som prevensjon.`, { hint: "Tell bakover fra neste mens.", tol: 1 }); }]]
});

/* ============================== NERVESYSTEMET ============================== */
bio({
  id: "bi1-nerver", navn: "Nervesystemet og sansene", ikon: "⚡", om: "Aksjonspotensial, synapser, reflekser og hvordan sanser blir til signaler.", tips: "Signalet er elektrisk langs aksonet og kjemisk over synapsen.",
  forklar: () => [
    { t: "Du tråkker på en byggekloss, og foten er løftet før du rekker å tenke «au». Et signal har gått fra foten til ryggmargen og tilbake på omtrent et tidels sekund. Hvordan kan en celle sende et signal så fort?", f: F.bilde("nervesystem", { navn: ["hjerne", "marg", "nerver"] }) },
    { t: "Trykk på delene i nervecellen. **Dendrittene** tar imot, **cellekroppen** legger sammen signalene, og **aksonet** sender videre til **endeknoppene**. **Myelin** er et fettlag rundt aksonet.", f: F.bilde("nervecelle", { utforsk: true }) },
    { t: "I hvile er innsiden av cellen omtrent **−70 mV** i forhold til utsiden. Det er mest Na⁺ utenfor og mest K⁺ inni. Natrium-kalium-pumpen bruker ATP på å holde disse forskjellene ved like. Membranen i hvile slipper K⁺ mye lettere gjennom enn Na⁺, så litt K⁺ **lekker ut**. Det er mest denne lekkasjen av positiv ladning som gjør innsiden negativ, som et batteri som er ladet.", f: F.tabell([["Ion (mmol/L)", "Utenfor", "Inni"], ["Na⁺", "145", "12"], ["K⁺", "4", "140"], ["Cl⁻", "110", "10"]]) },
    { t: "Når stimuleringen når **terskelen** på omtrent −55 mV, åpner natriumkanalene seg. Na⁺ strømmer **inn**, og innsiden blir positiv: **depolarisering**. Så åpner kaliumkanalene seg, og K⁺ strømmer **ut**: **repolarisering**. Alt er over på et par millisekunder.", f: F.bilde("aksjonspotensial", { utforsk: true }) },
    { t: "**Alt-eller-ingenting:** Et aksjonspotensial er alltid like stort. Hvordan kjenner du da forskjell på et lett og et hardt trykk? Sterk stimulering gir **flere signaler per sekund**, og flere nerveceller blir med. Etter hvert signal er det en kort **refraktærtid** der cellen ikke kan fyre på nytt. Derfor går signalet bare én vei.", f: F.flyt(["Lett trykk: få signaler per sekund", "Middels trykk: flere signaler", "Hardt trykk: mange signaler, flere celler"], { farger: ["gul", "oransje", "rod"] }) },
    { t: "Myelin isolerer aksonet, så signalet **hopper** mellom innsnøringene. Da kan farten bli over 100 m/s, mot rundt 1 m/s i tynne tråder uten myelin. Ved **multippel sklerose (MS)** angriper immunforsvaret myelinet, og signalene går saktere eller stopper.", f: F.bilde("nervecelle", { navn: ["myelin", "innsnoring", "akson", "ende"] }) },
    { t: "Mellom to nerveceller er det en spalte, **synapsen**. Signalet åpner kalsiumkanaler i endeknoppen, blærer tømmer **signalstoff** ut, og stoffet fester seg til **reseptorer** på neste celle. Noen synapser **fremmer** og andre **hemmer**. Cellen legger alt sammen før den svarer.", f: F.bilde("synapse", { navn: ["sekker", "stoff", "pumpe", "mottakere"] }) },
    { t: "En **refleks** går via ryggmargen uten å vente på hjernen. Trykk og følg buen. Det **autonome** nervesystemet styrer det du ikke tenker på: **sympatikus** gjør kroppen klar til innsats, **parasympatikus** til hvile og fordøyelse.", f: F.bilde("refleks", { utforsk: true }) },
    { t: "Alle sanser gjør det samme: En **sansecelle** gjør lys, lyd, trykk eller stoffer om til elektriske signaler. **Vanlig feil:** å tro at øyet «ser». Øyet sender bare signaler. Bildet blir til i hjernen. **Husk:** Na⁺ inn, K⁺ ut, og kjemi over spalten.", f: F.bilde("oye", { navn: ["hornhinne", "linse", "netthinne", "nerve"] }) }
  ],
  Q: `1 # Hvilken del av nervecellen fører signalet bort fra cellekroppen? # Aksonet # Dendritten ~ Dendrittene fører signaler inn til cellekroppen.|Kjernen|Reseptoren # Aksonet ender i endeknopper. #  # nervecelle
1 # Hva heter stedet der en nervecelle møter neste celle? # Synapsen # Aksonet|Myelinet|Cellekjernen # Der går signalet over som kjemiske stoffer.
1 # Hva består sentralnervesystemet av? # Hjernen og ryggmargen # Hjernen og hjertet|Alle nervene i armer og bein|Ryggmargen og musklene # Nervene utenfor er det perifere nervesystemet.
1 # Hva er myelin? # Et isolerende fettlag rundt aksonet # Et signalstoff|Et hormon fra hjernen|En muskel rundt nerven # Det gjør at signalet går mye fortere.
1 # Hvor kobles en enkel refleks om? # I ryggmargen # I lillehjernen|I hjertet|I musklene # Derfor reagerer du før du kjenner smerten. #  # refleks
2 # Hva skjer først i et aksjonspotensial? # Na⁺ strømmer inn # K⁺ strømmer ut|Cl⁻ strømmer inn|Na⁺ pumpes ut # Natriumkanalene åpnes når terskelen er nådd. Innsiden blir positiv.
2 # Omtrent hvor stor er hvilespenningen i en nervecelle? # −70 mV # +70 mV|−55 mV ~ −55 mV er omtrent terskelen.|0 mV # Innsiden er negativ i forhold til utsiden.
2 # Hvordan går signalet over synapsen? # Som kjemiske signalstoffer # Som en elektrisk gnist|Som natriumioner i blodet|Som hormoner i blodet # Signalstoffet diffunderer over spalten og fester seg til reseptorer.
2 # Hva får blærene i endeknoppen til å tømme seg? # Kalsiumioner strømmer inn # Kaliumioner strømmer inn|Myelinet løser seg opp|Reseptorene åpner seg # Aksjonspotensialet åpner kalsiumkanaler i endeknoppen.
2 # Hva gjør sympatikus når du blir skremt? # Øker pulsen og utvider pupillene # Senker pulsen og øker fordøyelsen|Gjør deg søvnig|Stopper all pusting # Kroppen gjøres klar til kamp eller flukt. Fordøyelsen må vente.
2 # Hvilke sanseceller i øyet virker best i svakt lys? # Staver # Tapper|Dendritter|Hårceller # Stavene ser ikke farger. Derfor er alt grått i skumringen.
3 # Hva er hovedgrunnen til at innsiden av en nervecelle i hvile er negativ? # K⁺ lekker ut gjennom åpne kanaler # Pumpen sender like mange Na⁺ ut som K⁺ inn ~ Pumpen sender 3 Na⁺ ut og 2 K⁺ inn. Hovedoppgaven er å holde konsentrasjonsforskjellene ved like.|Na⁺ lekker inn gjennom åpne kanaler ~ Na⁺ er positivt og ville gjort innsiden mindre negativ.|Signalstoffet gjør innsiden negativ # Det er mest K⁺ inni, og membranen slipper K⁺ lettest gjennom. Når positiv ladning går ut, blir innsiden negativ. Pumpen sørger for at forskjellen i konsentrasjon ikke jevnes ut.
3 # Hvordan merker hjernen at et trykk er hardt og ikke lett? # Flere signaler per sekund kommer fra flere celler # Hvert signal er høyere i mV|Signalet går fortere i aksonet|Signalet går i en annen retning # Aksjonspotensialet er alltid like stort. Styrken ligger i frekvensen og antall celler.
3 # Hvorfor går signalet bare én vei gjennom en synapse? # Signalstoffet er bare på den ene siden, reseptorene på den andre # Spalten er for bred på den ene siden|Myelinet skyver signalet|Natriumioner går bare mot muskelen # Aksonet kunne i prinsippet lede begge veier, men synapsen er en enveisport.
3 # Hvorfor er signalet raskere i nervetråder med myelin? # Det hopper fra innsnøring til innsnøring # Myelin lager egne signaler|Myelin gjør aksonet kortere|Myelin inneholder mer natrium # Ionekanalene ligger i innsnøringene, så færre steder må depolariseres.
3 # Hva er refraktærtiden? # En kort tid da cellen ikke kan fyre et nytt signal # Tiden signalet bruker over synapsen|Tiden det tar å lage myelin|Tiden før hjernen sovner # Natriumkanalene må tilbake til utgangsstillingen. Det hindrer også signalet i å gå bakover.
3 # Hvorfor blir du vant til lukten i et rom? # Sansecellene sender færre signaler når stimuleringen er jevn # Luktstoffene er brukt opp|Nesen tettes av luktene|Sansecellene dør etter noen minutter # Det kalles adaptasjon. Sansene er best til å merke endringer.
4 # Et stoff blokkerer natriumkanalene i smertenerver. Hva blir virkningen? # Området blir bedøvet # Smerten øker kraftig|Musklene blir sterkere|Nervecellen dør med en gang # Uten Na⁺ inn blir det ikke noe aksjonspotensial. Slik virker lokalbedøvelsen hos tannlegen.
4 # Et stoff hindrer nedbrytingen av acetylkolin i synapsen til en muskel. Hva skjer? # Muskelen får signal hele tiden og kan låse seg # Muskelen får aldri signal|Muskelen vokser raskt|Nerven lager mer myelin # Noen insektmidler virker slik. Derfor er de farlige også for mennesker.
4 # En pasient med MS får doble bilder og nummenhet som kommer og går. Hva er forklaringen? # Myelinet er skadet flere steder # Alle nervecellene er døde|Synapsene er vokst sammen|Hjernen har fått for mye myelin # Hvor symptomene kommer, avhenger av hvilke nerver som er rammet.
4 # Hvorfor får du tørr munn når du er svært nervøs? # Sympatikus bremser fordøyelsen og spyttet # Du puster ut alt vannet|Munnen har ingen nerver|Parasympatikus øker spyttet # Parasympatikus, som er aktiv i ro, gir mer spytt og fordøyelse.
4 # En nervecelle får to fremmende og tre like sterke hemmende signaler samtidig. Hva skjer trolig? # Den fyrer ikke # Den fyrer to ganger|Den fyrer med halv styrke|Den fyrer tregere enn før # Summen når ikke terskelen. Og et signal med halv styrke finnes ikke.
5 # Forskere øker K⁺ utenfor en nervecelle, så mindre K⁺ lekker ut. Hva skjer med hvilespenningen? # Den blir mindre negativ # Den blir mer negativ|Den er uendret|Den blir like stor som terskelen uansett mengde # Når mindre positiv ladning lekker ut, blir forskjellen mindre. Cellen kommer nærmere terskelen.
5 # Reaksjonstiden på lyd er ofte litt kortere enn på lys. Hvilken forklaring er mulig? # Øyet bruker lengre tid på å gjøre lys om til signaler # Lyd går fortere enn lys|Øyet har ikke nerver|Hjernen behandler bare lyd # Lyset går mye fortere enn lyden, men de kjemiske trinnene i netthinnen tar tid.
35 # Hva kan påvirke hvor fort et nervesignal går? # Tykkelsen på aksonet|Myelin|Temperaturen # Styrken på stimuleringen|Lengden på dendrittene alene # Tykke aksoner med myelin er raskest, og kulde bremser. Styrken endrer bare antall signaler.`,
  P: `1 # Nervesignalet er elektrisk langs aksonet. # Nervesignalet er kjemisk hele veien.
1 # En refleks kan skje før hjernen har fått beskjed. # Alle reflekser må først godkjennes av hjernen.
2 # Et aksjonspotensial er alltid omtrent like stort i samme celle. # Et sterkere trykk gir et større aksjonspotensial.
2 # Nerver kan sende flere hundre signaler per sekund. # En nerve kan bare sende ett signal per sekund.
3 # Noen signalstoffer hemmer neste celle. # Alle signalstoffer får neste celle til å fyre.
4 # Natrium-kalium-pumpen trenger ATP. # Natrium-kalium-pumpen virker uten energi.`,
  B: `1 # akson # nervetråden som fører signalet videre # aksonet
1 # dendritt # korte greiner som tar imot signaler # dendritter
1 # synapse # stedet der signalet går fra én nervecelle til neste # =
2 # refleks # rask reaksjon som ikke må innom hjernen først # =
2 # signalstoff # stoff som frakter signalet over synapsen # nevrotransmitter|transmittersubstans
2 # terskel # spenningen som må nås før signalet går # terskelverdi
3 # depolarisering # innsiden av cellen blir mindre negativ # =
3 # refraktærtid # kort pause før cellen kan fyre på nytt # refraktærperiode
3 # sympatikus # den delen av nervesystemet som gjør kroppen klar til innsats # det sympatiske nervesystemet
3 # parasympatikus # den delen av nervesystemet som fremmer hvile og fordøyelse # det parasympatiske nervesystemet
4 # repolarisering # kalium strømmer ut, og innsiden blir negativ igjen # =`,
  D: `12 # nervecelle # dendritt # delen som tar imot signaler
12 # nervecelle # akson # delen som fører signalet videre
12 # nervecelle # myelin # det isolerende fettlaget
12 # nervecelle # ende # stedet der signalstoffet slippes ut
123 # nervecelle # innsnoring # punktene signalet hopper mellom
2 # nervecelle # kropp # delen som legger sammen signalene
123 # synapse # sekker # blærene med signalstoff
123 # synapse # mottakere # proteinene signalstoffet fester seg til
23 # synapse # pumpe # proteinet som henter signalstoffet tilbake
23 # synapse # stoff # molekylene på vei over spalten
123 # aksjonspotensial # hvile # delen av kurven der cellen venter på et signal
234 # aksjonspotensial # opp # delen der natrium strømmer inn
234 # aksjonspotensial # ned # delen der kalium strømmer ut
234 # aksjonspotensial # terskel # grensen som må nås
12 # refleks # sansenerve # nerven som fører signalet inn
12 # refleks # beveg # nerven som fører beskjeden ut
123 # refleks # bryter # cellen som kobler de to nervene sammen
12 # oye # netthinne # laget med sanseceller
12 # oye # linse # delen som endrer form og stiller skarpt på nært og langt hold
123 # oye # gulflekk # punktet der du ser skarpest`,
  R: `12 # Sett delene av en refleks i rekkefølge. # sansecelle i huden|sansenerve|bryternerve i ryggmargen|bevegelsesnerve|muskel # Hjernen får beskjed på siden, litt senere.
23 # Sett hendelsene i et aksjonspotensial i rekkefølge. # Stimuleringen når terskelen|Natriumkanalene åpnes|Innsiden blir positiv|Kaliumkanalene åpnes|Innsiden blir negativ igjen|Kort pause # Natrium inn, så kalium ut.
34 # Sett hendelsene i synapsen i rekkefølge. # Aksjonspotensialet når endeknoppen|Kalsium strømmer inn|Blærene smelter sammen med membranen|Signalstoffet diffunderer over spalten|Reseptorene åpner ionekanaler|Signalstoffet fjernes # Fjernes ikke stoffet, fortsetter signalet.
2 # Følg lyset gjennom øyet. # hornhinnen|pupillen|linsen|glasslegemet|netthinnen # Hornhinnen bryter lyset mest, linsen stiller skarpt.`,
  A: `12 # Koble delen til oppgaven. # dendritt = tar imot signaler|akson = sender signalet videre|myelin = isolerer|endeknopp = slipper ut signalstoff|cellekropp = legger sammen signaler
34 # Koble hendelsen til det som skjer med ionene. # hvile = litt K⁺ lekker ut, og pumpen holder forskjellene ved like|depolarisering = Na⁺ strømmer raskt inn|repolarisering = kaliumkanaler åpnes, og mye K⁺ strømmer ut|frigjøring av signalstoff = Ca²⁺ strømmer inn i endeknoppen
23 # Koble sansecellen til det den reagerer på. # tapper = farger|staver = svakt lys|hårceller i sneglehuset = lyd|hårceller i buegangene = hodebevegelser|smaksceller = stoffer løst i spytt`,
  Y: `23 # I hvile er innsiden av nervecellen [negativ|positiv|nøytral]. Når terskelen nås, strømmer [Na⁺|K⁺|Cl⁻] inn, og etterpå strømmer [K⁺|Na⁺|Ca²⁺] ut. # Rekkefølgen er natrium inn, kalium ut.
45 # Et stoff som blokkerer reseptorene på neste celle, gjør at signalet [svekkes|forsterkes|snur]. Et stoff som hindrer at signalstoffet hentes tilbake, gjør at virkningen [varer lenger|blir kortere|forsvinner]. # Mange legemidler virker på en av disse to måtene.`,
  S: [{ g: "123", sp: "Sorter: sympatikus eller parasympatikus?", k: ["Sympatikus", "Parasympatikus"], t: `0 # pulsen øker # klar til innsats
0 # pupillene utvider seg # mer lys inn
0 # mer blod til musklene # klar til kamp eller flukt
0 # bronkiene utvider seg # mer luft
1 # pulsen synker # hvile
1 # mer spytt # fordøyelse
1 # tarmene arbeider mer # fordøyelse
1 # pupillene trekker seg sammen # hvile` }, { g: "345", sp: "Sorter: gjør dette signalet mellom to nerveceller sterkere eller svakere?", k: ["Sterkere eller lengre", "Svakere eller kortere"], t: `0 # pumpene som henter tilbake signalstoffet, blir tette # stoffet blir i spalten
0 # flere reseptorer på mottakercellen # flere steder å feste seg
0 # enzymet som bryter ned signalstoffet, hemmes # stoffet blir værende
0 # et stoff ligner signalstoffet og åpner reseptoren # det etterligner signalet
1 # et stoff setter seg i reseptoren uten å åpne den # plassen er opptatt
1 # kalsiumkanalene i endeknoppen er stengt # blærene tømmer seg ikke
1 # et hemmende signal kommer samtidig # summen blir lavere
1 # det lages lite signalstoff # færre molekyler` }],
  K: [[() => kurver([["spenning", [[0, -70], [1, -70], [1.3, -55], [1.8, 35], [2.6, -60], [3, -78], [4, -71], [5, -70]], "bla"]], { y: "membranspenning (mV)", x: "tid (ms)", fraNull: false }), "Grafen viser spenningen over membranen (y) i millisekunder (x).", `23 # Hva skjer mellom 1,3 og 1,8 ms? # Na⁺ strømmer inn # K⁺ strømmer ut|Pumpen stopper|Signalstoff frigjøres # Spenningen stiger bratt fra terskelen.
23 # Hva er den høyeste spenningen? # Omtrent +35 mV # Omtrent −55 mV|Omtrent 0 mV|Omtrent +70 mV # Les av toppen.
34 # Hvor mye endrer spenningen seg fra hvile til toppen? # Omtrent 105 mV # Omtrent 35 mV|Omtrent 70 mV|Omtrent 15 mV # Fra −70 til +35 er 105 mV.
5 # Et stoff gjør at kaliumkanalene åpnes senere. Hvordan endres kurven? # Toppen blir bredere # Toppen forsvinner|Terskelen flyttes til +35 mV|Kurven snur opp ned # Uten K⁺ ut tar det lengre tid før spenningen faller igjen.`], [() => F.tabell([["Tråd", "Diameter", "Myelin", "Fart"], ["A", "20 µm", "ja", "120 m/s"], ["B", "5 µm", "ja", "30 m/s"], ["C", "1 µm", "nei", "1 m/s"]]), "Tabellen viser omtrentlige tall for tre typer nervetråder hos mennesker.", `23 # Hvor lang tid bruker signalet i tråd C på 1 meter? # 1 sekund # 0,01 sekund|0,1 sekund|10 sekunder # 1 m delt på 1 m/s er 1 s.
34 # Du slår tåa. Først kommer en skarp smerte, så en verkende. Hva er en mulig forklaring? # To typer tråder med ulik fart # Tåa blir slått to ganger|Hjernen sender signalet tilbake|Smerten går først gjennom blodet # Raske, myeliniserte tråder kommer først, og langsomme uten myelin etterpå.
5 # Kan tabellen alene vise at myelin er årsaken til at A er raskere enn C? # Nei, diameteren er også ulik # Ja, for A har myelin|Ja, for C er kortest|Nei, for farten er feil målt # To ting er endret samtidig. Sammenlign tråder med lik diameter.`], [() => F.tabell([["Elev", "Fall 1", "Fall 2", "Fall 3", "Fall 4"], ["A", "18 cm", "15 cm", "14 cm", "13 cm"], ["B", "21 cm", "20 cm", "19 cm", "20 cm"]]), "To elever griper en linjal som slippes. Tabellen viser hvor langt linjalen falt.", `23 # Hva er gjennomsnittet for elev A? # 15 cm # 14 cm|16 cm|60 cm # (18 + 15 + 14 + 13) : 4 = 60 : 4 = 15.
34 # Hva kan forklare at A faller mindre for hver gang? # Øving gir raskere reaksjon # Linjalen blir lettere|Tyngdekraften avtar|Signalet slutter å gå gjennom synapser # Eleven forventer slippet og er mer klar.
5 # Er dette en refleks? # Nei, signalet går innom hjernen # Ja, for det går fort|Ja, for den styres av ryggmargen|Nei, for det er ingen muskler med # Eleven må se linjalen falle og velge å gripe. Det er en viljestyrt reaksjon.`]],
  X: [["234", 2.2, r => { const v = r.av([1, 2, 20, 30, 50, 60, 80, 100, 120]), s = r.av([.5, .6, .8, 1, 1.2, 1.5]), ms = avr(s / v * 1000, 1); return regne(`Et nervesignal går ${tall(s)} meter med farten ${v} m/s.\n\nHvor mange millisekunder tar det? Rund av til én desimal.`, ms, [{ t: `$t = \\frac{s}{v} = \\frac{${tall(s)}\\text{ m}}{${v}\\text{ m/s}} = ${tall(avr(s / v, 4))}\\text{ s}$.` }, { t: `Det er ${tall(ms)} ms.` }], { enhet: "ms", tol: .06, hint: "Tid er strekning delt på fart. Ett sekund er 1000 ms." }); }],
    ["345", 2, r => { const d = r.av([10, 12, 15, 18, 20, 22, 25]), t = Math.sqrt(2 * d / 100 / 9.81); return regne(`En linjal faller ${d} cm før du griper den. Falltiden er gitt ved $t = \\sqrt{\\frac{2s}{g}}$, der $g = 9{,}81\\text{ m/s}^2$ og $s$ er i meter.\n\nHva er reaksjonstiden i sekunder? Rund av til to desimaler.`, avr(t, 2), [{ t: `$s = ${tall(d / 100)}\\text{ m}$.` }, { t: `$t = \\sqrt{\\frac{2 \\cdot ${tall(d / 100)}}{9{,}81}} \\approx ${tall(avr(t, 2))}\\text{ s}$.` }], { enhet: "s", tol: .006, hint: "Gjør om centimeter til meter først." }); }],
    ["45", 1.6, r => { const n = r.av([2, 3, 4, 5]), h = r.av([1, 2]), m = r.av([4, 5, 6]), v = -70 + n * m - h * m; return regne(`En nervecelle har hvilespenning −70 mV. Den får ${n} fremmende signaler på +${m} mV og ${h} hemmende ${h > 1 ? "signaler" : "signal"} på −${m} mV samtidig.\n\nHvilken spenning får cellekroppen? Regn med at signalene legges sammen.`, v, [{ t: `$-70 + ${n} \\cdot ${m} - ${h} \\cdot ${m} = ${v}$ mV.` }, { t: v >= -55 ? "Terskelen på −55 mV er nådd, så cellen fyrer." : "Terskelen på −55 mV er ikke nådd, så cellen fyrer ikke." }], { enhet: "mV", hint: "Fremmende signaler gjør spenningen mindre negativ." }); }]],
  rask: `Tar imot signaler # dendritt # akson|myelin|endeknopp
Sender signalet videre # akson # dendritt|kjerne|reseptor
Fettlag rundt akson # myelin # kitin|kutikula|kollagen
Hvilespenning # −70 mV # +35 mV|−55 mV|0 mV
Terskel # −55 mV # −70 mV|+35 mV|−90 mV
Først inn # Na⁺ # K⁺|Cl⁻|H⁺
Så ut # K⁺ # Na⁺|Ca²⁺|O₂
Over synapsen # signalstoff # strøm|hormon|lys
Fyrer blærene # Ca²⁺ # K⁺|Cl⁻|Fe²⁺
Klar til innsats # sympatikus # parasympatikus|lillehjernen|lymfen
Ser farger # tapper # staver|hårceller|linsen
Ser i mørket # staver # tapper|hornhinnen|iris
Balanse # buegangene # sneglehuset|trommehinnen|linsen`
});
}
