/* Stjernereisen: engelsk, VG1. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-11.js. */
{
const TRINNET = 11;
/* ---------- Skrivemåten i denne filen ----------
   Oppgavene er på engelsk: spørsmål, hint og løsninger får merket {en:…} av seg selv, unntatt det som står i «…» (norske ord). Starter teksten med ~, er den norsk,
   og engelske ord står i <…>. Forklaringene (forklar) er alltid norske med <…>. ¶ er linjeskift.
   Oppgavene står som linjer:  «grader, type, spørsmål | svar | …  || forklaring >> hint». Se lesSp() for typene. */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean), delt = s => s.split(/\|(?![^[\]]*\])/).map(y => y.trim()), R = t => L(t).map(delt);
const stor = s => s[0].toUpperCase() + s.slice(1), D = (s, d) => s.split(d).map(x => x.trim()).filter(Boolean), EN = { sprak: "en" };
const nb = s => String(s).replace(/<([^<>]+)>/g, "{en:$1}").replace(/¶/g, "\n");
const en = s => String(s).replace(/¶/g, "\n").split(/(«[^»]*»|\n\n)/).map(b => b[0] === "«" ? b : b.replace(/^(\s*)([\s\S]*?)(\s*)$/, (m, a, t, c) => /[A-Za-z0-9]/.test(t) ? `${a}{en:${t}}${c}` : m)).join("");
const mk = s => typeof s !== "string" ? s : s[0] === "~" ? nb(s.slice(1)) : en(s);
const steg = l => [].concat(l).filter(Boolean).flatMap(x => typeof x === "string" ? D(x.replace(/¶~/g, "¶"), " // ").map(t => ({ t: mk(t) })) : [{ ...x, t: mk(x.t) }]);
const andre = (r, l, ikke, k = 3) => r.trekk([...new Set(l)].filter(x => ![].concat(ikke).includes(x)), k);
// Listene går fra lett til vanskelig, og vindu() gir hver grad sitt utsnitt
const vindu = (l, n, min = 12, del = .5) => { const b = Math.min(l.length, Math.max(min, Math.ceil(l.length * del))), k = Math.round((n - 1) / 4 * (l.length - b)); return l.slice(k, k + b); };

/* ---------- Godtatte skrivemåter ---------- */
const KORT = Object.entries({ "it is": "it's", "that is": "that's", "there is": "there's", "I am": "I'm", "they are": "they're", "we are": "we're", "is not": "isn't", "are not": "aren't", "was not": "wasn't", "were not": "weren't", "do not": "don't", "does not": "doesn't", "did not": "didn't", "cannot": "can't", "could not": "couldn't", "should not": "shouldn't", "will not": "won't", "would not": "wouldn't", "have not": "haven't", "has not": "hasn't", "had not": "hadn't", "I have": "I've", "we have": "we've", "they have": "they've", "she has been": "she's been", "she has lived": "she's lived", "he has worked": "he's worked", "you are": "you're", "he is": "he's", "she is": "she's", "who is": "who's", "I would": "I'd", "we would": "we'd", "I will": "I'll", "we will": "we'll" });
const USA = "colour color,favour favor,labour labor,neighbour neighbor,behaviour behavior,centre center,theatre theater,organise organize,organised organized,realise realize,realised realized,recognise recognize,criticise criticize,emphasise emphasize,summarise summarize,analyse analyze,analysed analyzed,defence defense,programme program,travelling traveling,travelled traveled,learnt learned".split(",").map(x => x.split(" "));
const byttO = (s, a, b) => s.replace(new RegExp("(^|[^A-Za-z'])" + a + "(?![A-Za-z'’])", "gi"), (m, f) => f + (/[A-Z]/.test(m.slice(f.length)[0]) ? stor(b) : b));
const godta = svar => { const ut = [...new Set([].concat(svar))]; for (let i = 0; i < ut.length && ut.length < 40; i++) [...KORT, ...USA].forEach(([a, b]) => [byttO(ut[i], a, b), byttO(ut[i], b, a)].forEach(x => { if (!ut.includes(x)) ut.push(x); })); return ut.filter(x => !/\b(she|he) is (been|lived|worked)\b/i.test(x)); }; // she's lived = she has lived

/* ---------- Oppgavene ---------- */
// Spørsmål med tekst å se på: «Hva gjør forfatteren? ¤ Teksten» gir et ark under spørsmålet
/* Fet skrift inne i teksten på et ark skal stå på linjen (tittelen er også <b>) */
const arkP = (...a) => F.ark(...a).replace(/<p>[\s\S]*?<\/p>/g, p => p.replace(/<b>/g, '<b style="display:inline;font-size:inherit;margin:0;color:inherit">'));
const lagO = (type, sp, felt, los, { hint, hvis, ...mer } = {}) => { const [s, ark] = String(sp).split(" ¤ "), o = { type, sp: mk(s.trim()), ...felt, losning: steg(los), ...EN, ...mer }; if (ark) o.fig = arkP(ark.trim().replace(/¶/g, "\n").split(/\n\s*\n/).map(en).join("\n\n"), { farge: "graa" }); if (hint) o.hint = mk(hint); if (hvis) o.hvis = Object.fromEntries(Object.entries(hvis).map(([k, v]) => [k, mk(v)])); return o; };
const V = (sp, svar, feil, los, mer = {}) => { const h = {}, f = feil.map(x => { const [a, b] = D(x, "::"); if (b) h[a] = b; return a; }); return lagO("valg", sp, { svar, feil: f }, los, { hvis: { ...h, ...mer.hvis }, ...Object.fromEntries(Object.entries(mer).filter(([k]) => k !== "hvis")) }); };
const FV = (sp, riktige, feil, los, mer) => lagO("flervalg", sp, { riktige, feil }, los, mer), TE = (sp, svar, los, mer) => lagO("tekst", sp, { svar: godta(svar) }, los, mer), FY = (sp, tekst, los, mer) => lagO("fyll", sp, { tekst: tekst.replace(/¶/g, "\n") }, los, mer);
const RE = (sp, svar, los, mer) => lagO("rekke", sp, { svar }, los, mer), PA = (sp, par, los, mer) => lagO("par", sp, { par }, los, mer), SO = (sp, kurver, ting, los, mer) => lagO("sorter", sp, { kurver, ting }, los, mer), ME = (sp, felt, los, mer) => lagO("merk", sp, felt, los, mer), BY = (sp, svar, ekstra, los, mer) => lagO("bygg", sp, { svar, ekstra, skille: " " }, los, mer);
/* ? sp | riktig | feil | feil::kommentar til den feilen     ! det samme med norske svar     F sp | a ; b | c ; d (alle som passer)     T sp | svar / annet svar (skriv)
   W sp | tekst med feil | riktig / også riktig (tegn og store bokstaver teller)     R sp | først / så / til slutt     M sp | setning / setning | 0,2 (nummer på de riktige)
   m sp | tekst med [ord] som skal finnes     P sp | a = b ; c = d     K sp | Kurv: a ; b | Kurv: c ; d     Y sp | tekst med [riktig|feil]     B sp | bit / bit | ekstra / ekstra | også riktig ; også */
const lesSp = (k, linje) => {
  const [a, h = ""] = linje.split("||"), [los, hint] = h.split(">>").map(x => x.trim()), [sp, x, ...z] = delt(a), mer = hint ? { hint } : {};
  switch (k) {
    case "?": return V(sp, x, z, los, mer);
    case "!": return { ...V(sp, x, z, los, mer), sprak: undefined };
    case "F": return FV(sp, D(x, " ; "), D(z[0], " ; "), los, mer);
    case "T": return TE(sp, D(x, " / "), los, mer);
    case "W": return { ...TE(sp, z[0], los, mer), svar: D(z[0], " / "), start: x, noye: true };
    case "R": return RE(sp, D(x, " / "), los, mer);
    case "M": return ME(sp, { biter: D(x, " / "), svar: z[0].split(",").map(Number) }, los, mer);
    case "m": return ME(sp, { tekst: x }, los, mer);
    case "P": return PA(sp, D(x, " ; ").map(p => D(p, " = ")), los, mer);
    case "K": return SO(sp, [x, ...z].map(q => q.slice(0, q.indexOf(":")).trim()), [x, ...z].flatMap((q, i) => D(q.slice(q.indexOf(":") + 1), " ; ").map(t => [t, i])), los, mer);
    case "Y": return FY(sp, x, los, mer);
    case "B": return BY(sp, D(x, " / "), D(z[0] || "", " / "), los, { ...mer, ...(z[1] ? { ogsaa: D(z[1], " ; ") } : {}) });
  }
  throw new Error("Ukjent spørsmål: " + linje);
};
const TYPE = "[?!FTWRMmPKYB]";
const lesBank = t => { const Q = [[], [], [], [], []]; L(t).forEach(l => { const m = new RegExp("^([1-5]+)(" + TYPE + ") (.*)$").exec(l); if (!m) throw new Error("Kan ikke lese: " + l); const o = lesSp(m[2], m[3]); [...m[1]].forEach(d => Q[d - 1].push(o)); }); return Q; };
// En ferdighet av oppgavelagere [[lag, "123"], …] (gradene de gjelder for) og en bank med ferdige oppgaver
const ferd = (o, lagere, bank = "", vekt = 5) => {
  const Q = lesBank(bank || ""), { hint: H, ...f } = o, std = q => q.hint || !H ? q : { ...q, hint: mk(H) }, G = [1, 2, 3, 4, 5].map(n => lagere.filter(x => !x[1] || x[1].includes(n)).map(x => x[0]));
  const ett = (n, r) => { const q = Q[n - 1], g = G[n - 1]; return std(r.sjanse(q.length / (q.length + vekt * g.length)) ? r.av(q) : r.av(g)(r, n)); };
  ferdighet({ fag: "engelsk", trinn: TRINNET, ...f, forklar: () => o.forklar().map(x => ({ ...x, t: nb(x.t) })), oppgave: (n, r) => { if (!f.tekster) return ett(n, r); const t = f.tekster; if ((Q[n - 1].length || G[n - 1].length) && r.sjanse(f.andel === undefined ? .3 : f.andel)) return ett(n, r); const vb = 4, k = Math.round((n - 1) / 4 * (t.length - vb)), x = r.av(t.slice(k, k + vb)), i = r.trekk(x.q.map((_, j) => j), Math.min(4, x.q.length)); return { passasje: { tittel: x.tittel, tekst: x.x, ...(x.fig ? { fig: x.fig } : {}), ...EN }, deler: x.q.filter((_, j) => i.includes(j)).map(std) }; } });
};
/* Lesetekster:  # Tittel, så avsnitt skilt med tom linje, så spørsmål «:? sp | riktig | feil || forklaring». Fire av spørsmålene trekkes, i den rekkefølgen de står */
const tekster = t => t.trim().split(/\n(?=#)/).map(b => { const l = b.trim().split("\n").map(x => x.trim()), i = l.findIndex(x => new RegExp("^:" + TYPE + " ").test(x)); return { tittel: l[0].slice(1).trim(), x: l.slice(1, i).join("\n").trim(), q: l.slice(i).filter(Boolean).map(x => lesSp(x[1], x.slice(3))) }; });
// Lytting:  # det man skal høre, så spørsmål som over. Hvert spørsmål blir en egen oppgave
const lytting = t => t.trim().split(/\n(?=#)/).map(b => { const l = L(b), s = l[0].slice(1).trim(), q = l.slice(1).map(x => lesSp(x[1], x.slice(3))); return q.map(o => ({ ...o, sp: `{en:Listen.} ${o.sp}`, lyd: `{en:${s}}`, lydtekst: `{en:${s}}` })); });
const lyttOppg = l => (r, n) => r.av(r.av(vindu(l, n, 4, .45)));

/* ---------- Ordbank ----------  «ord/annen form | forklaring på engelsk | norsk | Setning med [ordet|feil|feil].» */
const ordbank = (t, hva = "word") => {
  const O = R(t).map(([a, d, no, s]) => ({ o: a.split("/")[0], alle: a.split("/"), d, no, s })), hel = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), los = x => [`~<${x.o}>: ${x.no}. <${stor(x.d)}.>`, ...(x.s ? [`~<${hel(x.s)}>`] : [])], nr = (l, r, k) => r.trekk(l, k), H = x => `It begins with "${x.o[0]}".`;
  const ulik = (l, x, k, r, f) => andre(r, l.map(f), f(x), k);
  return { O, los,
    defOrd: (r, n) => { const l = vindu(O, n), x = r.av(l); return V(`Which ${hva} means "${x.d}"?`, x.o, ulik(l, x, 3, r, y => y.o), los(x), { hint: H(x) }); },
    ordDef: (r, n) => { const l = vindu(O, n), x = r.av(l); return V(`What does "${x.o}" mean?`, x.d, ulik(l, x, 3, r, y => y.d), los(x), { hint: x.s ? `Look at the word in a sentence: ${hel(x.s)}` : "Think of a text where you have seen the word." }); },
    hull: (r, n) => { const x = r.av(vindu(O, n).filter(x => x.s)); return FY(`Choose the ${hva} that fits best.`, x.s, los(x), { hint: `You need a word that means "${x.d}".` }); },
    hull3: (r, n) => { const l = nr(vindu(O, n).filter(x => x.s), r, 3); return FY("Fill in all three gaps.", l.map(x => x.s).join("\n"), l.flatMap(los).filter((_, i) => i % 2 === 0), { hint: "Read each sentence to the end before you choose." }); },
    par: (r, n) => { const l = nr(vindu(O, n), r, 4); return PA(`Match each ${hva} with its meaning.`, l.map(x => [x.o, x.d]), l.map(x => los(x)[0]), { hint: "Start with the ones you are sure of." }); },
    noPar: (r, n) => { const l = nr(vindu(O, n), r, 5); return PA(`Match the English ${hva} with the Norwegian one.`, l.map(x => [x.o, x.no]), l.map(x => los(x)[0]), { hint: "Start with the ones you are sure of." }); },
    skriv: (r, n) => { const x = r.av(vindu(O, n).filter(x => x.s)), m = /\[([^|\]]+)/.exec(x.s)[1]; return TE(`Write the missing word. It means "${x.d}" and begins with "${m[0]}".¶¶${x.s.replace(/\[[^\]]+\]/, "____")}`, m, los(x), { hint: `~På norsk: ${x.no}. ${m.includes(" ") ? `Svaret er ${m.split(" ").length} ord, med ${m.split(" ").map(w => w.length).join(" og ")} bokstaver` : `Ordet har ${m.length} bokstaver`}.` }); },
    rask: r => { const x = r.av(O); return { q: en(stor(x.d)), svar: x.o, feil: andre(r, O.map(y => y.o), x.o, 3) }; } };
};
/* ---------- Eksempelbank ----------  Begreper {navn: forklaring} og linjer «eksempel | begrep | hvorfor». Navnet på det som skal kjennes igjen: hva */
const eksbank = (B, t, { hva = "technique", spm, finn, sort, hint } = {}) => {
  const X = R(t).map(([e, k, h]) => { if (!B[k]) throw new Error("Ukjent begrep " + k + ": " + e); return { e, k, h }; }), N = Object.keys(B), los = x => [`"${x.e.replace(/"/g, "'")}" → **${x.k}**${x.h ? ": " + x.h.replace(/[.]$/, "") + "." : "."}`, `${stor(x.k)}: ${B[x.k]}.`], kj = l => [...new Set(l.map(x => x.k))];
  return { X, N, B, los,
    hvilken: (r, n) => { const x = r.av(vindu(X, n)); return V(`${spm || `Which ${hva} is this?`} ¤ ${x.e}`, x.k, andre(r, N, x.k), los(x), { hint: hint || "Rule out the ones that clearly do not fit first." }); },
    finn: (r, n) => { const l = vindu(X, n), x = r.av(l), f = r.trekk(l.filter(y => y.k !== x.k), 3); return V(`${(finn || `Which of these is an example of #?`).replace("#", `**${x.k}**`)}`, x.e, f.map(y => y.e), [...los(x)], { hint: `${stor(x.k)}: ${B[x.k]}.` }); },
    sorter: (r, n) => { const l = vindu(X, n, 16), k = r.trekk(kj(l).filter(q => l.filter(y => y.k === q).length > 1), n > 3 ? 3 : 2), v = k.flatMap(q => r.trekk(l.filter(y => y.k === q), n > 3 ? 2 : 3)); return SO(sort || "Sort the examples.", k.map(stor), v.map(y => [y.e, k.indexOf(y.k)]), k.map(q => `${stor(q)}: ${B[q]}.`), { hint: k.map(q => `${stor(q)}: ${B[q]}.`).join(" ") }); },
    par: (r, n) => { const l = vindu(X, n, 16), k = r.trekk(kj(l), 4), v = k.map(q => r.av(l.filter(y => y.k === q))); return PA(`Match each example with the right ${hva}.`, v.map(y => [y.e, y.k]), v.map(y => los(y)[0]), { hint: "Start with the clearest one." }); },
    alle: (r, n) => { const l = vindu(X, n, 16), q = r.av(kj(l).filter(q => l.filter(y => y.k === q).length > 1)), a = r.trekk(l.filter(y => y.k === q), r.hel(2, 3)), f = r.trekk(l.filter(y => y.k !== q), 5 - a.length); return FV(`Select every example of **${q}**.`, a.map(y => y.e), f.map(y => y.e), [`${stor(q)}: ${B[q]}.`, ...f.slice(0, 2).map(y => los(y)[0])], { hint: `${stor(q)}: ${B[q]}.` }); },
    def: (r, n) => { const x = r.av(kj(vindu(X, n))); return V(`Which ${hva} is described here? ¤ ${stor(B[x])}.`, x, andre(r, N, x), [`${stor(x)}: ${B[x]}.`, `Example: "${r.av(X.filter(y => y.k === x)).e.replace(/"/g, "'")}"`]); },
    defPar: r => { const l = r.trekk(N, Math.min(5, N.length)); return PA("Match each term with its definition.", l.map(q => [q, B[q]]), l.map(q => `${stor(q)}: ${B[q]}.`)); },
    rask: r => { const x = r.av(X.filter(y => y.e.length < 75)); return { q: en(x.e), svar: x.k, feil: andre(r, N, x.k, Math.min(3, N.length - 1)) }; } };
};
/* ---------- Setningsbank ----------  «She [plays|play] chess. | kode | hele setninger som også godtas / en til»: første i klammen er riktig. regler[kode] = forklaringen */
const feilbank = (t, regler, hint, mer = {}) => {
  const X = R(t).map(([s, k, og]) => { if (!regler[k]) throw new Error("Mangler regel " + k + ": " + s); const m = /\[([^\]]+)\]/.exec(s)[1].split("|"); const ok = s.replace(/\[[^\]]+\]/, m[0]); return { s, k, ok, godt: [ok, ...D(og || "", " / ")], feil: m.slice(1), rett: m[0], med: f => s.replace(/\[[^\]]+\]/, f), regel: regler[k] }; }), vis = x => [`~<${x.ok}>`, x.regel];
  return { X,
    fyll: (r, n) => { const x = r.av(vindu(X, n)); return FY(mer.sp || "Choose the correct form.", x.s, vis(x), { hint, hvis: Object.fromEntries(x.feil.map(f => [f, x.regel])) }); },
    fyll3: (r, n) => { const v = r.trekk(vindu(X, n), 3); return FY(mer.sp3 || "Choose the correct form in all three sentences.", v.map(x => x.s).join("\n"), v.map(x => `~<${x.ok}> ${x.regel[0] === "~" ? x.regel.slice(1) : `<${x.regel}>`}`), { hint }); },
    velg: (r, n) => { const x = r.av(vindu(X, n).filter(x => x.feil.length > 1)); return V(mer.spv || "Which sentence is correct?", x.ok, x.feil.map(x.med), vis(x), { hint }); },
    rett: (r, n) => { const x = r.av(vindu(X, n)), f = r.av(x.feil); return { ...TE("There is one mistake in this sentence. Write the sentence correctly.", x.godt, [`~Feilen er <${f.trim()}>. Det skal være <${x.rett.trim()}>.`, ...vis(x)], { hint }), start: x.med(f), ...(mer.noye ? { noye: true, svar: x.godt } : {}) }; },
    finn: (r, n) => { const x = r.av(vindu(X, n).filter(x => !/^an? /.test(x.rett) && x.feil.some(f => !/[ ,;:]/.test(f)))), f = r.av(x.feil.filter(f => !/[ ,;:]/.test(f))); return ME("One word is wrong. Find it.", { tekst: x.med(`[${f}]`) }, [`~Feilen er <${f}>. Det skal være <${x.rett}>.`, ...vis(x)], { hint }); },
    flere: (r, n) => { const v = r.trekk(vindu(X, n), 5), k = r.hel(2, 3); return FV(mer.spf || "Which sentences are correct?", v.slice(0, k).map(x => x.ok), v.slice(k).map(x => x.med(r.av(x.feil))), v.slice(k).map(x => `~Riktig: <${x.ok}> ${x.regel[0] === "~" ? x.regel.slice(1) : `<${x.regel}>`}`), { hint }); },
    rask: r => { const x = r.av(X.filter(x => x.feil.length > 1 && x.s.length < 90)); return { q: en(x.s.replace(/\[[^\]]+\]/, "____")), svar: x.rett, feil: x.feil.slice(0, 3) }; } };
};
// Sett hendelser i rekkefølge: «år | hendelse» (tall eller tekst som sorteres etter tallet først i feltet)
const tidsbank = (t, sp = "Put the events in chronological order, earliest first.") => { const X = R(t).map(([a, h]) => ({ a, v: +/\d+/.exec(a)[0], h })); return { X, rekke: (r, n) => { const ut = []; r.bland(vindu(X, n)).forEach(x => { if (ut.length < (n > 2 ? 5 : 4) && ut.every(y => Math.abs(y.v - x.v) >= (n > 3 ? 2 : 8))) ut.push(x); }); ut.sort((a, b) => a.v - b.v); return RE(sp, ut.map(x => x.h), ut.map(x => `${x.a}: ${x.h}`).join("¶"), { hint: "Find the first and the last event before you place the rest." }); }, naar: (r, n) => { const x = r.av(vindu(X, n)), f = []; r.bland(X).forEach(y => { if (f.length < 3 && y.a !== x.a && f.every(z => z.a !== y.a) && Math.abs(y.v - x.v) > 4) f.push(y); }); return V(`When did this happen? ¤ ${x.h}`, x.a, f.map(y => y.a), `${x.a}: ${x.h}`); }, par: (r, n) => { const v = []; r.bland(vindu(X, n)).forEach(x => { if (v.length < 4 && v.every(y => y.a !== x.a)) v.push(x); }); return PA("Match the year with the event.", v.map(x => [x.a, x.h]), v.map(x => `${x.a}: ${x.h}`).join("¶")); } }; };
// Skriv selv: «grader | oppgave | sjekkpunkt ; sjekkpunkt | minst antall ord | eksempel»
const skrivbank = t => { const X = R(t).map(([g, sp, sj, min, eks]) => ({ g, o: lagO("fri", sp, { sjekk: D(sj, " ; ").map(en), min: +min, eksempel: eks.replace(/¶/g, "\n") }, []) })); X.forEach(x => { delete x.o.losning; }); return (r, n) => r.av(X.filter(x => x.g.includes(n))).o; };

/* ---------- Figurer til forklaringene ---------- */
const hx = f => FARGE[f] || f, an = (k, d, v = .5) => `class="a-${k}" style="--d:${rd(d)}s;--v:${v}s;`, TT = s => T(nb(s));
const brik = (t, f = "bla", under = "", d = 0) => `<span ${an("inn", d)}display:inline-block;margin:3px 2px;padding:3px 9px;border-radius:8px;border:2px solid ${hx(f)};background:${hx(f)}22;line-height:1.3;vertical-align:top">${T(`{en:${t}}`)}${under ? `<small style="display:block;font-size:12.5px;font-weight:600;opacity:.85">${TT(under)}</small>` : ""}</span>`;
// Engelsk setning av biter: "tekst" eller ["ord", farge, merkelapp på norsk]
const setn = (l, { d = .2, p = .5, s = 18 } = {}) => { let n = d - p; return `<div style="font-size:${s}px;font-weight:600;line-height:1.9;text-align:left;max-width:540px;margin:0 auto;padding:4px 2px">` + l.map(x => typeof x === "string" ? T(`{en:${x}}`) : brik(x[0], x[1], x[2], n += p)).join(" ") + "</div>"; };
const linjer = (l, { d = .2, p = .8, s = 17 } = {}) => l.map((x, i) => `<div ${an("vis", d + i * p)}">${setn(x, { d: d + i * p + .2, s })}</div>`).join("");
const bokser = (l, { d = .2, p = .6 } = {}) => l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:540px;padding:8px 12px;border-radius:8px;border-left:5px solid ${hx(f)};background:${hx(f)}1c;font-size:15.5px;line-height:1.45"><b>${TT(a)}</b>${b ? "<br>" + TT(b) : ""}</div>`).join("");
const feilrett = (l, { d = .2, p = .8 } = {}) => l.map(([a, b], i) => `<div ${an("vis", d + i * p)}margin:8px auto;max-width:520px;text-align:left;font-size:16px;font-weight:600;line-height:1.5"><div style="color:var(--rod)">✗ ${T(`{en:${a}}`)}</div><div ${an("inn", d + i * p + .4)}color:var(--gronn)">✓ ${T(`{en:${b}}`)}</div></div>`).join("");
const spalter = (l, { d = .1, p = .25 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:flex-start">${l.map(([t, f, o]) => `<div ${an("inn", d + k++ * p)}flex:1 1 130px;max-width:260px;border:1.5px solid var(--kant);border-radius:8px;overflow:hidden;background:var(--felt);font-size:15px;line-height:1.4;font-weight:500;text-align:left"><b style="display:block;padding:4px 8px;border-bottom:3px solid ${hx(f)}">${TT(t)}</b>${o.map(x => `<span ${an("vis", d + k++ * p)}display:block;padding:3px 8px">${TT(x)}</span>`).join("")}</div>`).join("")}</div>`; };
const tab = (l, o) => F.tabell(l.map(r => r.map(nb)), o), ark = (t, tittel = "", farge = "bla") => arkP(t.replace(/¶/g, "\n").split(/\n\s*\n/).map(en).join("\n\n"), { tittel: tittel && en(tittel), farge }), prat = l => F.chat(l.map(([a, b]) => [a, `{en:${b}}`]));
// Tidslinje nedover: [["1066", "tekst"], …]
const tidsl = (l, { d = .2, p = .5, f = "bla" } = {}) => `<div style="max-width:520px;margin:0 auto;text-align:left;font-size:15.5px;line-height:1.4">${l.map(([a, b], i) => `<div ${an("vis", d + i * p)}display:flex;gap:10px"><b style="flex:0 0 74px;text-align:right">${a}</b><span style="border-left:3px solid ${hx(f)};padding:3px 0 9px 12px">${TT(b)}</span></div>`).join("")}</div>`;

/* ============================================================ WORDS ============================================================ */
const AKA = ordbank(`
analyse | study something in detail in order to understand it | analysere | The students had to [analyse|advertise|abandon] the poem line by line.
evidence | facts or signs that show that something is true | bevis, belegg | There is strong [evidence|audience|absence] that sleep improves memory.
source | the place or text that information comes from | kilde | The article does not name a single [source|sauce|course] for its figures.
define | explain exactly what a word or an idea means | definere | Before we discuss poverty, we need to [define|design|depart] the term.
compare | look at two things to see what is similar or different | sammenligne | The report [compares|competes|complains] living costs in five cities.
conclude | decide something after looking at all the information | konkludere | The researchers [conclude|include|exclude] that the method is safe.
require | need something, or make it necessary | kreve | Critical reading [requires|acquires|inquires] time and patience.
benefit | a good or helpful effect | fordel, nytte | One [benefit|deficit|victim] of working part-time is more free time.
factor | one of several things that affect a result | faktor | Income is only one [factor|fraction|feature film] that influences health.
approach | a way of dealing with a problem or a task | tilnærming | The teacher tried a different [approach|appeal|approval] to grammar.
current | happening or existing now | nåværende, aktuell | The [current|actual|ancient] system was introduced in 2020 and is still in use.
previous | happening or existing before this one | tidligere, forrige | The [previous|precious|obvious] chapter explained the background.
impact | a strong effect on something or someone | innvirkning | Social media has had a huge [impact|import|impulse] on politics.
issue | an important topic or problem that people discuss | sak, problem | Housing is a difficult [issue|tissue|image] in most large cities.
assume | think that something is true without having proof | anta, gå ut fra | We cannot [assume|resume|consume] that everyone has access to the internet.
estimate | make a careful guess about a number or an amount | anslå | Experts [estimate|hesitate|imitate] that the project will take ten years.
significant | large or important enough to be noticed | betydelig | There was a [significant|silent|signed] difference between the two groups.
relevant | closely connected to the subject you are dealing with | relevant | Leave out details that are not [relevant|reluctant|resident] to your question.
establish | show that something is a fact, or start something that will last | fastslå, etablere | The study was the first to [establish|astonish|polish] a link between the two.
indicate | show or suggest that something is likely | tyde på, vise | The figures [indicate|dedicate|imitate] that fewer teenagers smoke today.
consequence | a result of something that has happened | konsekvens | Every choice in the novel has a [consequence|conference|convenience].
maintain | keep something going, or go on saying that it is true | opprettholde, hevde | Critics [maintain|obtain|contain] that the law is unfair.
considerable | rather large in amount or degree | betraktelig | The change took a [considerable|considerate|considered] amount of time.
derive | get something from a particular source | stamme fra, utlede | Many English words [derive|arrive|deprive] from Latin and French.
perspective | a particular way of seeing or thinking about something | perspektiv | The story is told from the [perspective|perfection|persuasion] of a child.
attitude | the way you think and feel about something | holdning | Her [attitude|altitude|aptitude] to school changed when she got a new teacher.
interpret | explain what you think something means | tolke | Readers may [interpret|interrupt|interfere] the ending in several ways.
contrast | a clear difference between two things | kontrast | There is a sharp [contrast|contract|contact] between the first and the last scene.
crucial | extremely important, because everything else depends on it | avgjørende | The first few minutes after an accident are [crucial|circular|casual].
controversial | causing a lot of public disagreement | omstridt | The plan was so [controversial|conventional|conversational] that it was debated for months.
imply | suggest something without saying it directly | antyde, innebære | The headline seems to [imply|supply|comply] that the minister lied.
emphasise | give special importance to something | understreke, legge vekt på | The speaker used repetition to [emphasise|apologise|modernise] her main point.
acknowledge | accept or admit that something is true | erkjenne, anerkjenne | A good essay will [acknowledge|accomplish|accumulate] the other side of the debate.
sufficient | as much as is needed | tilstrekkelig | The court did not find [sufficient|efficient|superficial] proof.
prevalent | common in a particular place or at a particular time | utbredt | The attitude was [prevalent|prepared|equivalent] in Britain in the 1950s.
diminish | become smaller, weaker or less important | minke, svekkes | Interest in the case began to [diminish|demolish|distinguish] after a week.
subsequent | coming after something else in time | påfølgende | The mistake was corrected in all [subsequent|subconscious|submissive] editions.
comprehensive | including everything, or nearly everything, that is needed | omfattende, grundig | The library has a [comprehensive|comprehensible|compulsive] collection of letters.
ambiguous | possible to understand in more than one way | tvetydig | The last line is [ambiguous|ambitious|anonymous], so readers still argue about it.
undermine | make something gradually weaker | undergrave | Spelling mistakes can [undermine|underline|undertake] your credibility.
coherent | clear, logical and well connected | sammenhengende | The essay is [coherent|coincident|inherent]: every paragraph supports the thesis.
advocate | publicly support a plan or an idea | gå inn for, tale for | Several doctors [advocate|educate|navigate] shorter shifts at the hospital.
scrutinise | examine something very carefully | granske | Journalists should [scrutinise|sympathise|socialise] claims made by politicians.
inherent | existing as a natural and permanent part of something | iboende | Risk is an [inherent|inherited|incoherent] part of mountain climbing.
albeit | although | om enn, skjønt | It was a useful, [albeit|unless|despite] expensive, experiment.
nuance | a very small difference in meaning, sound or colour | nyanse | The translation loses some of the [nuance|nuisance|nutrition] of the original.
plausible | seeming likely to be true | sannsynlig, troverdig | It is a [plausible|playable|disposable] explanation, but there is no proof yet.
elicit | draw out a reaction or an answer from someone | fremkalle, lokke fram | The photograph was chosen to [elicit|elect|omit] sympathy.
`);
ferd({
  id: "e11-akademisk", kap: "Words", navn: "Academic vocabulary", ikon: "Aa", om: "Ordene du trenger når du skriver og leser fagtekster på engelsk.", rask: AKA.rask,
  hint: "Look at the whole sentence before you choose.",
  forklar: () => [
    { t: "Akademiske ord er ord som går igjen i **alle** fag: <analyse>, <evidence>, <significant>, <assume>. De er ikke pynt. De sier presist hva du gjør med stoffet.", f: linjer([["This", ["shows", "graa", "muntlig, vagt"], "that people sleep less."], ["This", ["indicates", "gronn", "tyder på, men beviser ikke"], "that people sleep less."], ["This", ["proves", "rod", "sterk påstand"], "that people sleep less."]]) },
    { t: "Mange av ordene kommer fra latin og fransk og likner på norske fremmedord. Det hjelper deg å forstå dem, men **skrivemåten** er ofte en annen.", f: tab([["Engelsk", "Norsk"], ["<consequence>", "konsekvens"], ["<perspective>", "perspektiv"], ["<analysis> (flertall: <analyses>)", "analyse(r)"], ["<relevant>", "relevant"]]) },
    { t: "Lær ordet sammen med **naboene** sine. Da får du med preposisjonen og hele uttrykket på kjøpet.", f: bokser([["<evidence>", "<There is strong evidence that …> Ordet kan ikke telles: aldri <evidences>.", "bla"], ["<impact>", "<have an impact on …>", "gronn"], ["<consequence>", "<a consequence of …, as a consequence>", "lilla"]]) },
    { t: "Vanlig feil: å velge det **lengste** ordet for å virke flink. Et ord du ikke er sikker på, kan si noe helt annet enn du mener.", f: feilrett([["The method was very sufficient and saved time.", "The method was very efficient and saved time."], ["She is a considerable person who helps others.", "She is a considerate person who helps others."]]) }
  ]
}, [[AKA.defOrd, "123"], [AKA.ordDef, "1234"], [AKA.hull], [AKA.hull3, "345"], [AKA.par, "2345"], [AKA.noPar, "12"], [AKA.skriv, "345"]], `
12P Match each verb with what you do when you use it. | define = explain what a term means ; compare = look for similarities and differences ; conclude = say what the evidence adds up to ; estimate = give a careful guess || These four verbs often appear in exam tasks. Read the verb first, and you know what to do.
23F Which words can replace "shows" in "The graph shows that sales fell"? | indicates ; suggests ; demonstrates | implies to ; emphasises on ; assumes || "Assume" means to take something for granted, and a graph cannot do that. "Imply" and "emphasise" take no preposition.
34? Which verb makes the weakest claim? ¤ The results ____ that the method works. | suggest | prove | establish | confirm || "Suggest" leaves room for doubt. The other three say that the matter is settled.
45R Put the verbs in order, from the most careful to the most certain. | may suggest / indicates / shows clearly / proves || Researchers rarely write "proves". They choose a verb that matches how strong the evidence is.
45? "The author maintains that the reform failed." What does the verb tell us? | The author claims this, but others may disagree. | The author has proved this beyond any doubt. | The author used to believe this, but has changed. | The author is quoting somebody else. || "Maintain" here means to go on saying that something is true. It creates distance between you and the claim.
5T Write the plural of "analysis". | analyses || Greek words in -is get -es in the plural: analysis – analyses, crisis – crises, hypothesis – hypotheses. >> Think of "crisis" and "crises".
5T Write the plural of "phenomenon". | phenomena || "Phenomenon" is Greek. One phenomenon, two phenomena. >> It does not end in -s.
4K Is the word a noun or a verb? | Noun: evidence ; analysis ; emphasis | Verb: analyse ; emphasise ; imply || Analysis (noun) – analyse (verb). Emphasis (noun) – emphasise (verb). "Evidence" is an uncountable noun.
35T Change the verb "conclude" into a noun: "The ____ of the essay is weak." | conclusion || conclude → conclusion, like include → inclusion. >> The noun ends in -sion.
35T Change the adjective "significant" into a noun: "Few people understood the ____ of the event." | significance || significant → significance, like important → importance. >> Compare important – importance.
`);
/* ---------- Register ---------- */
const REG = R(`
get | obtain | Where did the author [obtain] the documents?
help | assist | Volunteers [assist] elderly people with their shopping.
buy | purchase | Customers can [purchase] tickets online.
need | require | The job may [require] some travel.
ask for | request | You may [request] a copy of the report.
start | commence | The meeting will [commence] at nine o'clock.
end | conclude | The conference will [conclude] with a short speech.
enough | sufficient | We do not have [sufficient] information.
find out | discover | The team hoped to [discover] the cause of the problem.
put off | postpone | They decided to [postpone] the match.
a lot of | numerous | The town has [numerous] historic buildings.
show | demonstrate | The figures [demonstrate] a clear pattern.
think about | consider | The committee will [consider] your application.
give | provide | The guide will [provide] more information at the meeting.
allow | permit | The rules do not [permit] photography.
go up | increase | Prices are expected to [increase] next year.
go down | decrease | The number of accidents continued to [decrease].
deal with | address | The report fails to [address] the main issue.
get rid of | eliminate | The new software will [eliminate] most errors.
talk about | discuss | This essay will [discuss] three causes of the conflict.
bring up | raise | I would like to [raise] a question about the budget.
kids | children | The programme is aimed at [children] under twelve.
make up for | compensate for | Nothing can [compensate for] the loss.
look into | investigate | The police will [investigate] the matter.
say no to | reject | The board decided to [reject] the proposal.
set up | establish | They plan to [establish] a new research centre.
carry out | conduct | The students will [conduct] a survey among their classmates.
leave out | omit | Please do not [omit] any important details.
point out | observe | Critics [observe] that the plan is expensive.
put up with | tolerate | We cannot [tolerate] this kind of behaviour.
try | attempt | The author will [attempt] to explain the paradox.
keep | retain | Employees may [retain] their uniforms.
tell | inform | We regret to [inform] you that the position has been filled.
live | reside | Applicants must [reside] in the United Kingdom.
`).map(([u, f, s]) => ({ u, f, s: s.replace(/\[[^\]]+\]/, "____"), hel: s.replace(/[[\]]/g, ""), ledig: s.replace(/\[[^\]]+\]/, u) }));
// Andre formelle ord i listen som også kunne ha passet i setningen, og andre riktige svar når ordet skal skrives
const REGLIK = { get: ["purchase", "provide", "request"], "find out": ["establish", "investigate"], "talk about": ["address", "raise", "consider"], "bring up": ["discuss", "address", "consider"], "look into": ["consider", "discuss", "address"], show: ["establish", "observe", "provide"], "go up": ["raise"], "ask for": ["require", "obtain"], need: ["request"], allow: ["tolerate"], "put up with": ["permit"], "deal with": ["discuss", "investigate", "consider", "raise", "tolerate"], "point out": ["demonstrate", "raise"], "leave out": ["eliminate", "reject"], "get rid of": ["reject", "omit"], start: ["establish"], "think about": ["discuss", "investigate"], "set up": ["commence"], buy: ["obtain", "request"] };
const REGOG = { "find out": ["determine"], show: ["display", "depict"], "go down": ["decline", "diminish"], help: ["aid"], "say no to": ["refuse"], buy: ["procure"], "get rid of": ["eradicate"], end: ["close"], "think about": ["contemplate"] };
const regFeil = (r, x) => andre(r, REG.map(y => y.f), [x.f, ...(REGLIK[x.u] || []), ...(REGOG[x.u] || [])]);
const regBank = eksbank({ formal: "careful, impersonal language for people you do not know, or for serious subjects", neutral: "ordinary language that fits almost anywhere", informal: "relaxed, spoken language for friends and people you know well" }, `
Hey, what's up? | informal | "What's up" is spoken language between friends
I am writing to apply for the position of shop assistant. | formal | it is a fixed opening in a letter of application
The shop opens at nine and closes at five. | neutral | it gives plain information with ordinary words
Gonna be late, sorry! | informal | "gonna" and the missing subject belong in messages to friends
I look forward to hearing from you at your earliest convenience. | formal | nobody says this to a friend
The film was so cool, you've got to see it. | informal | "so cool" and "you've got to" are typical of speech
Please find attached my curriculum vitae. | formal | this is a set phrase in business letters and emails
There are three parks near the school. | neutral | ordinary words, no slang and no stiffness
We regret to inform you that the event has been cancelled. | formal | "regret to inform" is official language
That exam was a piece of cake, mate. | informal | idiom and "mate"
The museum is free for visitors under eighteen. | neutral | plain information
Guests are kindly requested to leave their coats in the cloakroom. | formal | the passive makes it polite and impersonal
Loads of kids turned up, which was awesome. | informal | "loads of", "kids", "turned up" and "awesome"
Should you require further information, do not hesitate to contact us. | formal | inversion ("Should you …") instead of "if"
Most people in the survey drink coffee every day. | neutral | ordinary words that fit in both speech and writing
I kind of messed up the presentation. | informal | "kind of" and "messed up"
Participation in the study is entirely voluntary. | formal | nouns instead of verbs give a formal tone
The bus was late, so we missed the beginning. | neutral | clear, ordinary language
It could be argued that the measures have had little effect. | formal | impersonal and careful, typical of essays
He totally freaked out when he saw the bill. | informal | "totally" and "freaked out"
The government has raised the tax on sugar. | neutral | the kind of sentence you find in the news
The aforementioned document must be returned without delay. | formal | "aforementioned" is mostly used in law
No worries, I'll sort it out tomorrow. | informal | "no worries" and "sort it out"
Dinner is served at seven, and children are welcome. | neutral | friendly, but not slang
`, { hva: "register", spm: "Which register is this?", finn: "Which sentence is #?", sort: "Sort the sentences by register.", hint: "Who could have written this, and to whom?" });
ferd({
  id: "e11-register", kap: "Words", navn: "Formal and informal", ikon: "Sir", om: "Velg ord som passer til mottakeren og situasjonen.", rask: r => { const x = r.av(REG); return { q: en(`more formal: ${x.u}`), svar: x.f, feil: regFeil(r, x) }; },
  hint: "Who is speaking, and to whom?",
  forklar: () => [
    { t: "**Register** er hvor formelt språket er. Det bestemmes av tre ting: **hvem** du skriver til, **hvorfor** du skriver, og **hvor** teksten skal stå.", f: spalter([["Formelt", "bla", ["søknad", "essay", "klage", "e-post til rektor"]], ["Nøytralt", "gronn", ["nyheter", "oppskrift", "informasjon"]], ["Uformelt", "oransje", ["melding til en venn", "kommentarfelt", "dagbok"]]]) },
    { t: "Engelsk har ofte **to ord for det samme**: ett kort, germansk ord fra dagligtalen og ett lengre fra fransk eller latin. Det siste er som regel mer formelt.", f: tab([["Uformelt", "Formelt"], ["<ask for>", "<request>"], ["<get rid of>", "<eliminate>"], ["<put off>", "<postpone>"], ["<kids>", "<children>"]]) },
    { t: "Tre raske grep når teksten skal bli mer formell: skriv sammentrekninger helt ut, bytt ut verb med partikkel, og dropp <you> når du mener folk flest.", f: feilrett([["You can't get rid of poverty overnight.", "Poverty cannot be eliminated overnight."], ["Kids need a lot of sleep.", "Children require a great deal of sleep."]]) },
    { t: "Vanlig feil: å **blande** nivåene. Én slangsetning i en søknad blir lagt merke til, og en stiv setning i en melding til en venn virker kald eller ironisk.", f: ark("Dear Ms Osei,¶¶I am writing to apply for the summer job at your café. I'm super stoked about coffee and stuff.¶¶Yours sincerely,¶Ida Berg", "Hva skurrer?") }
  ]
}, [
  [(r, n) => { const x = r.av(vindu(REG, n, 14)), l = regFeil(r, x); return V(`Which more formal word can replace "${x.u}" here? ¤ ${x.ledig}`, x.f, l, `"${stor(x.u)}" is everyday language. "${stor(x.f)}" is more formal: ${x.hel}`, { hint: `Try each word in the sentence: ${x.s}` }); }, "123"],
  [(r, n) => { const v = r.trekk(vindu(REG, n, 14), 5); return PA("Match the everyday word with the formal one.", v.map(x => [x.u, x.f]), v.map(x => `${x.u} → ${x.f}`).join("¶")); }],
  [(r, n) => { const x = r.av(vindu(REG, n, 14)); return TE(`Write a more formal word for "${x.u}". It begins with "${x.f[0]}".¶¶${x.s}`, [x.f, ...(REGOG[x.u] || [])], `${stor(x.u)} → ${x.f}. ${x.hel}`, { hint: x.f.includes(" ") ? `The answer is two words. The first has ${x.f.split(" ")[0].length} letters, and the second is "${x.f.split(" ")[1]}".` : `The word has ${x.f.length} letters. The last letter is "${x.f.slice(-1)}".` }); }, "345"],
  [regBank.hvilken, "123"], [regBank.sorter, "1234"], [regBank.alle, "234"]
], `
12? You are writing to a company you have never contacted before. Which opening is best? | Dear Sir or Madam, | Hi guys! | Hello there, my friend, | To you who reads this, || Use "Dear Sir or Madam" when you do not know the name. If you know it, use the name: "Dear Ms Osei".
12? Which ending fits a letter that begins "Dear Ms Osei,"? | Yours sincerely, | Yours faithfully,::This is used with "Dear Sir or Madam", when you do not know the name. | Lots of love, | See ya, || Name → Yours sincerely. No name → Yours faithfully. «Hilsen» is not translated with "Greetings".
34? Which sentence fits best in an essay? | Many young people find it difficult to concentrate for long periods. | You just can't concentrate for that long when you're young, right? | Young people are like super bad at concentrating, if you ask me. | I mean, who on earth can concentrate for that long anyway? || The first sentence is complete, impersonal and careful ("many", "find it difficult").
34? What is the best formal version of "They didn't let us in"? | We were not permitted to enter. | They did not let us go in there. | We weren't getting in. | They said a big no to our entry. || The passive removes the vague "they", and "permit" is more formal than "let".
45F Which changes make a text more formal? | writing "do not" instead of "don't" ; replacing "find out" with "discover" ; using the passive now and then | adding more exclamation marks ; making every sentence as long as possible ; writing "you" when you mean "people" || Long sentences are not formal in themselves. They can just be hard to read.
45W Make this formal: write the contraction in full. | The results can't be explained. | The results cannot be explained. / The results can not be explained. || "Cannot" is normally written as one word.
45W Write the sentence without the contraction. | It's too early to say who's right. | It is too early to say who is right. || It's = it is. Who's = who is. Neither belongs in a formal essay.
5? A student writes to a teacher: "I want my grade explained today." What is the problem? | It is grammatically fine, but it sounds like an order. | "Explained" is spelled wrongly and should be corrected. | It is far too formal for a message to a teacher. | It should be written in the past tense instead. || Politeness in English is often built with "would" and "could": "I would be grateful if you could explain my grade."
5? Which request is the most polite? | Would it be possible to move the deadline? | Can you move the deadline? | I need you to move the deadline. | Move the deadline, please. || The further the question is from a direct order, the more polite it sounds. "Please" alone does not turn an order into a polite question.
5R Order the requests from the most direct to the most polite. | Send me the file. / Please send me the file. / Could you send me the file, please? / I was wondering if you could possibly send me the file. || English uses questions, "could" and the past tense ("was wondering") to create polite distance.
`);
/* ---------- Idiomer og faste forbindelser ---------- */
const IDI = ordbank(`
once in a blue moon | very rarely | svært sjelden | We only eat out [once in a blue moon|on the spot|around the clock], maybe twice a year.
break the ice | make people feel more relaxed when they first meet | bryte isen | He told a joke to [break the ice|cut corners|miss the boat].
under the weather | slightly ill | ikke helt i form | I'm a bit [under the weather|over the moon|out of the blue], so I'll stay in bed today.
hit the nail on the head | say exactly the right thing | treffe spikeren på hodet | You [hit the nail on the head|hit the road|lost your head] when you said the plan is too expensive.
cost an arm and a leg | be very expensive | koste skjorta | A flat in central London can [cost an arm and a leg|pull your leg|give you a hand].
the last straw | the final small thing that makes a situation impossible to accept | dråpen som får begeret til å renne over | When they cut our breaks, it was [the last straw|the tip of the iceberg|a blessing in disguise], and we complained.
in the long run | over a long period of time, in the end | i det lange løp | Good habits pay off [in the long run|in the first place|in no time].
see eye to eye | agree completely | være helt enige | My sister and I don't always [see eye to eye|turn a blind eye|catch the eye] about politics.
a blessing in disguise | something that seems bad but turns out to be good | hell i uhell | Losing that job was [a blessing in disguise|the last straw|a slippery slope], because I found a better one.
turn a blind eye | pretend not to notice something wrong | se gjennom fingrene med | The coach chose to [turn a blind eye|see eye to eye|make ends meet] when players came late.
the elephant in the room | an obvious problem that nobody wants to mention | det alle vet, men ingen snakker om | Money was [the elephant in the room|the icing on the cake|the lion's share] during the whole dinner.
bite the bullet | do something unpleasant that you cannot avoid | bite i det sure eplet | I finally had to [bite the bullet|sit on the fence|beat about the bush] and call the dentist.
beat about the bush | avoid saying what you really mean | gå som katten rundt grøten | Don't [beat about the bush|bite the bullet|break the ice]. Tell me what happened.
the tip of the iceberg | a small visible part of a much larger problem | toppen av isfjellet | The cases we hear about are only [the tip of the iceberg|the last straw|the elephant in the room].
play devil's advocate | argue against something just to test the idea | være djevelens advokat | Let me [play devil's advocate|jump on the bandwagon|sit on the fence]: what if nobody comes?
jump on the bandwagon | join something because it is popular | henge seg på | Many brands [jump on the bandwagon|bite the bullet|go back to the drawing board] whenever a trend appears.
sit on the fence | avoid choosing a side | sitte på gjerdet | You can't [sit on the fence|break the ice|hit the road] for ever. Do you support the plan or not?
a double-edged sword | something with both good and bad effects | et tveegget sverd | Fame is [a double-edged sword|a piece of cake|a safe bet]: people admire you, but you lose your privacy.
cut corners | do something quickly and badly to save time or money | ta snarveier | The builders [cut corners|cut to the chase|make ends meet], and now the roof leaks.
make ends meet | have just enough money to live on | få endene til å møtes | With two children and one salary, it is hard to [make ends meet|sit on the fence|break the ice].
go back to the drawing board | start planning again because the first plan failed | begynne på nytt | The design was rejected, so we had to [go back to the drawing board|jump on the bandwagon|turn a blind eye].
take something with a pinch of salt | not believe something completely | ta noe med en klype salt | You should [take it with a pinch of salt|cut it to the chase|sit it on the fence]: he always exaggerates.
the lion's share | the largest part of something | brorparten | The two biggest companies took [the lion's share|the last straw|the tip of the iceberg] of the profit.
add insult to injury | make a bad situation even worse | gjøre vondt verre | The train was cancelled and, to [add insult to injury|make ends meet|see eye to eye], it started to rain.
`, "expression");
const KOLL = feilbank(`
You should [make|do|meet] a decision before Friday. | make
Can you [do|make|take] me a favour? | do
We need to [take|make|do] action now. | take
I [made|did|took] a mistake in the second paragraph. | make
Have you [done|made|worked] your homework? | do
They are [doing|making|taking] research on migration. | do
The film [makes|does|takes] fun of politicians. | make
It [takes|uses|goes] two hours to get there by train. | ta
We [took|made|did] a photo of the building. | take
Please [pay|make|take] attention to the first line. | attention
We stayed inside because of the [heavy|big|high] rain. | heavy | We stayed inside because of the pouring rain.
There was a [strong|big|thick] wind from the north. | heavy
She [has|does|makes] a great influence on her readers. | have
The company [made|earned up|did] a profit of two million. | make | The company earned a profit of two million. / The company turned a profit of two million.
He is a [heavy|strong|hard] smoker, and it affects his health. | heavy
The story [raises|lifts|rises] an important question. | raise | The story asks an important question. / The story poses an important question.
They finally [reached|touched|arrived] an agreement. | reach | They finally arrived at an agreement. / They finally came to an agreement. / They finally made an agreement.
The government [imposed|did|laid] a ban on plastic bags. | reach | The government introduced a ban on plastic bags. / The government placed a ban on plastic bags. / The government put a ban on plastic bags.
The novel [caught|catched|took] my attention from the first page. | attention | The novel got my attention from the first page. / The novel grabbed my attention from the first page. / The novel had my attention from the first page. / The novel held my attention from the first page. / The novel captured my attention from the first page.
The report [drew|pulled|dragged] attention to the problem. | attention | The report called attention to the problem. / The report brought attention to the problem.
The two sides failed to [reach|touch|do] a compromise. | reach | The two sides failed to come to a compromise. / The two sides failed to make a compromise. / The two sides failed to find a compromise.
It is [highly|heavily|strongly] unlikely that they will win. | adv | It is very unlikely that they will win. / It is extremely unlikely that they will win.
I [strongly|highly|heavily] disagree with the author. | adv | I completely disagree with the author. / I totally disagree with the author.
The country [relies heavily|relies highly|relies hardly] on oil exports. | adv | The country heavily relies on oil exports. / The country relies strongly on oil exports.
I am [fully|heavily|bitterly] aware of the risks. | adv | I am well aware of the risks. / I am very aware of the risks. / I am highly aware of the risks. / I am completely aware of the risks.
The two cases are [closely|nearby|steeply] related. | adv | The two cases are strongly related.
`, { make: "We make something that was not there before: make a decision, a mistake, a profit, fun of someone.", do: "We do tasks and activities: do homework, research, someone a favour.", take: "Fixed combinations with take: take action, a photo, a seat, notes.", ta: "«Det tar to timer» is \"It takes two hours\" in English.", attention: "Attention has its own verbs: pay attention to, catch someone's attention, draw attention to.", heavy: "Rain, traffic and smokers are heavy. Wind, coffee and arguments are strong.", have: "You have an influence, an impact or an effect on something.", raise: "Questions, doubts and concerns are raised.", reach: "We reach an agreement or a compromise. A government imposes a ban or a tax.", adv: "Some adverbs and adjectives belong together: highly unlikely, strongly disagree, rely heavily on, fully aware, closely related." }, "Say the whole phrase to yourself. Which verb or adverb have you heard before?", { sp: "Choose the word that belongs in the phrase.", sp3: "Choose the word that belongs in each phrase." });
ferd({
  id: "e11-uttrykk", kap: "Words", navn: "Idioms and collocations", ikon: "“…”", om: "Faste uttrykk, og ord som hører sammen.", rask: (r, n) => r.sjanse(.5) ? IDI.rask(r) : KOLL.rask(r),
  forklar: () => [
    { t: "Et **idiom** er et uttrykk som betyr noe annet enn ordene i det. <It cost an arm and a leg> handler ikke om kropp, men om pris.", f: tab([["Engelsk", "Norsk"], ["<bite the bullet>", "bite i det sure eplet"], ["<cost an arm and a leg>", "koste skjorta"], ["<beat about the bush>", "gå som katten rundt grøten"]]) },
    { t: "**Kollokasjoner** er ord som bare *pleier* å stå sammen. Det finnes ingen logikk i at regnet er <heavy> og vinden <strong>, men alle merker det når det blir feil.", f: feilrett([["We had strong rain and did a decision to go home.", "We had heavy rain and made a decision to go home."]]) },
    { t: "Noen idiomer er like på norsk og engelsk, andre ikke. Sjekk alltid før du oversetter ord for ord.", f: bokser([["Likt", "<the tip of the iceberg>, <take it with a pinch of salt>", "gronn"], ["Ulikt", "«dråpen som fikk begeret til å renne over» = <the last straw>", "oransje"], ["Finnes ikke på engelsk", "«Der er ugler i mosen» må forklares: <Something suspicious is going on.>", "rod"]]) },
    { t: "I formelle tekster brukes idiomer med måte. Ett treffende uttrykk gir liv. Fem på rad høres ut som en liste du har pugget." }
  ]
}, [[IDI.hull, "1234"], [IDI.ordDef, "123"], [IDI.defOrd, "234"], [IDI.par, "2345"], [IDI.noPar, "345"], [KOLL.fyll, "12345"], [KOLL.fyll3, "345"], [KOLL.rett, "45"], [KOLL.flere, "345"]], `
12? What does the speaker mean? ¤ I'm all ears. | I am listening carefully. | I cannot hear you. | I have big ears. | I am bored. || "I'm all ears" means that you are very interested in hearing something.
23K Which verb goes with these nouns? | make: a mistake ; an effort ; a decision | do: research ; homework ; the dishes || You make something new. You do a task or an activity.
34K Which verb goes with these nouns? | take: action ; notes ; a photo | have: an impact ; a conversation ; an argument || Learn the verb and the noun as one unit.
45K Which adjective goes with these nouns? | heavy: traffic ; rain ; losses | strong: coffee ; opinions ; evidence || There is no rule behind this. You learn it by reading and listening.
45? Which sentence uses the idiom correctly? | He always exaggerates, so I took the story with a pinch of salt. | The soup was boring, so I took it with a pinch of salt. | I trust her, so I took the news with a pinch of salt. | He took the medicine with a pinch of salt, because he was ill. || The idiom means that you do not quite believe something.
5? An essay ends: "At the end of the day, we must think outside the box and hit the ground running." What is the best advice? | Say what should actually be done, in plain words. | Add one more idiom to make it livelier. | Replace the idioms with longer ones. | Put the idioms in quotation marks. || Worn-out phrases fill space without saying anything. A reader wants to know who should do what.
`);
/* ---------- Falske venner og direkte oversettelse ---------- */
const FV11 = R(`
actual | virkelig, reell | aktuell | current, relevant | The film is fiction, but it is based on [actual|current] events from 1912.
eventually | til slutt | eventuelt | possibly, or | We waited for hours, and [eventually|possibly] the doctor came.
fabric | stoff, tøy | fabrikk | factory | The dress is made of a light [fabric|factory].
gymnasium | gymsal | gymnas | upper secondary school | After three years of [upper secondary school|gymnasium] she applied to university.
novel | roman | novelle | short story | At four hundred pages it is a long [novel|short story].
sensible | fornuftig | sensibel | sensitive | It was [sensible|sensitive] to bring a map, because the phone died.
sympathetic | medfølende | sympatisk | likeable, pleasant | The nurse was very [sympathetic|likeable] when I told her about the accident.
chef | kokk | sjef | boss, manager | My [boss|chef] at the bank gave me the day off.
fast | rask | fast | permanent, fixed | She finally got a [permanent|fast] job at the hospital.
rent | leie | rente | interest | The bank has raised the [interest|rent] rate on loans.
offer | tilbud | offer | victim | The [victim|offer] of the robbery was not hurt.
actually | faktisk, egentlig | aktuelt | relevant at the moment | He looks strict, but he is [actually|currently] very kind.
announce | kunngjøre | annonsere | advertise | If you want to sell your bike, you should [advertise|announce] it online.
critic | kritiker | kritikk | criticism | The film was met with harsh [criticism|critic].
genial | vennlig, elskverdig | genial | brilliant | It was a [brilliant|genial] idea that solved everything at once.
physician | lege | fysiker | physicist | The [physicist|physician] explained how black holes are formed.
prescription | resept | forskrift | regulation | You need a [prescription|recipe] to buy this medicine.
recipe | oppskrift | resept | prescription | This is my grandmother's [recipe|receipt] for fish soup.
receipt | kvittering | resept | prescription | Keep the [receipt|recipe] in case you want to return the jacket.
delicate | skjør, ømtålig | delikat (om mat) | delicious | The glass is so [delicate|delicious] that you should wash it by hand.
formula | formel | formular | form | Please fill in the [form|formula] and sign it.
effective | virkningsfull | effektiv (rask) | efficient | A new, more [efficient|effectful] machine does the job in half the time.
undertaker | begravelsesagent | entreprenør | contractor | The [undertaker|contractor] helped the family plan the funeral.
backside | rumpe, bakende | bakside | back, reverse side | Write your name on the [back|backside] of the sheet.
hazard | fare, risiko | hasard | gambling | Loose cables are a safety [hazard|gamble].
consequent | som følger av noe | konsekvent | consistent | You need to be [consistent|consequent]: use British spelling all the way through.
arrangement | avtale, ordning | arrangement | event | More than two hundred people came to the [event|arrangement] in the park.
overtake | kjøre forbi | overta | take over | His daughter will [take over|overtake] the farm next year.
meaning | betydning | mening (synspunkt) | opinion | In my [opinion|meaning], the ending is too sentimental.
billion | milliard | billion | trillion | «Én billion» is one [trillion|billion] in English.
`).map(([e, no, nf, rett, s]) => ({ e, no, nf, rett, s }));
// <actual> og <actually> betyr nesten det samme på norsk, så de står aldri mot hverandre
const fvFeil = (r, x, k) => andre(r, FV11.filter(y => !(/^actual/.test(x.e) && /^actual/.test(y.e))).map(y => y.no), [x.no, x.nf], k);
const direkte = feilbank(`
[There are|It is|They are] many tourists in the city in summer. | there
[There is|It is] a letter for you on the table. | there
I look forward to [seeing|see] you. | ing
We [had fun|had it fun|had it funny] at the concert. | gøy
How [do you say|says one|do one say] this in English? | man | How does one say this in English? / How do we say this in English? / How do I say this in English?
She [has lived|lives|is living] here since 2015. | perf | She has been living here since 2015.
I [went|have gone|have been] to Scotland last summer. | past
He is good [at|to|for] languages. | prep | He is good with languages.
I am interested [in|for|of] history. | prep
We were married [for|in] twenty years. | for
It [depends on|comes on|depends of] the weather. | prep
Can I [borrow|lend|loan] your pen, please? | borrow
She taught me [to|how] swim. | tobare | She taught me how to swim.
I am a beginner, so I want to [learn|teach] the rules first. | lære
Our teacher [taught|learned] us about the Civil War. | lære
Yesterday [I met|met I] an old friend. | v2
Only then [did he understand|he understood|understood he] the problem. | inv
In my view, [the law is|is the law] too strict. | v2
When it rains, [we stay|stay we] indoors. | v2
He asked me what [I was|was I] doing. | spmbi
Do you know where [the station is|is the station]? | spmbi
I [remember|remember me] that day well. | refl
She [feels|feels herself] tired after work. | refl
We must hurry [up|us]. | refl | We must hurry. / We have to hurry. / We have to hurry up.
The news [is|are] good today. | utell
She gave me [some good advice|a good advice|many good advices]. | utell | She gave me good advice. / She gave me a good piece of advice. / She gave me a piece of good advice. / She gave me a lot of good advice. / She gave me lots of good advice.
I need [some information|an information|some informations] about the course. | utell | I need information about the course. / I need a piece of information about the course.
He has [long hair|a long hair|long hairs]. | utell
The police [are|is] looking for two witnesses. | politi
Most [people think|people thinks|of people think] it is unfair. | politi
[The children's|The childrens'|The childrens] toys were everywhere. | gen
`, {
  there: "«Det er» + something that exists = \"there is / there are\". \"It is\" is used about something we already know, or about time and weather.", ing: "After \"look forward to\" the verb has -ing, because \"to\" is a preposition here.", gøy: "«Ha det gøy» = \"have fun\". English has no \"it\" here.", man: "«Man» is \"you\", \"people\" or \"we\" in everyday English. \"One\" is very formal.", perf: "Something that started in the past and is still true needs the present perfect: \"has lived … since\".", past: "A finished time (last summer, in 2015, yesterday) needs the simple past.", prep: "Learn the preposition together with the word: good at, interested in, depend on.", for: "\"For\" tells how long. «I tjue år» = \"for twenty years\".", borrow: "You borrow something from someone. You lend something to someone.", tobare: "\"Teach someone to do something\" or \"teach someone how to do something\". \"How\" alone is not enough.", lære: "The student learns. The teacher teaches.", v2: "In English the subject comes before the verb, also when the sentence begins with something else.", inv: "After \"only then\", \"never\" and \"not only\" English does turn the words around: did he understand.", spmbi: "In an indirect question the order is subject + verb, as in an ordinary sentence.", refl: "Many Norwegian verbs with «seg» have no reflexive pronoun in English: remember, feel, hurry.", utell: "News, advice, information and hair are uncountable: no \"a\", no plural -s. Use \"some\" or \"a piece of\". They take a singular verb.", politi: "\"Police\" and \"people\" are plural in English: the police are, people think.", gen: "Plural words that do not end in -s get 's: the children's, the men's, people's."
}, "~Ikke oversett ord for ord. Hvordan sier man hele uttrykket på engelsk?");
ferd({
  id: "e11-venner", kap: "Words", navn: "Words that fool Norwegians", ikon: "≠", om: "Norsk og engelsk side om side: ord og setninger som lurer deg.", rask: r => { const x = r.av(FV11); return { q: `{en:${x.e}}`, svar: x.no, feil: [x.nf, ...fvFeil(r, x, 2)] }; },
  forklar: () => [
    { t: "Engelsk og norsk er i slekt. Derfor kan du gjette riktig ofte: <house>, <winter>, <begin>. Men noen ord ser like ut og betyr noe helt annet. Det er **falske venner**.", f: tab([["Engelsk", "betyr", "ikke"], ["<eventually>", "til slutt", "eventuelt"], ["<actual>", "virkelig, faktisk", "aktuell"], ["<chef>", "kokk", "sjef"], ["<sensible>", "fornuftig", "sensibel"]]) },
    { t: "Slektskapet stammer fra to kilder: gammelt germansk felleseie og vikingtiden (<egg>, <window>, <they>). Etter 1066 kom tusenvis av franske ord, og de likner på norske fremmedord.", f: spalter([["Germansk", "bla", ["<bread> brød", "<sister> søster", "<help> hjelpe"]], ["Norrønt lån", "gronn", ["<window> vindu", "<husband> husbonde", "<knife> kniv"]], ["Fransk og latin", "oransje", ["<nation> nasjon", "<justice> rettferdighet", "<machine> maskin"]]]) },
    { t: "Også **setninger** kan være falske venner. Norsk har verbet på plass nummer to. Engelsk har subjektet foran verbet.", f: feilrett([["Yesterday met I an old friend.", "Yesterday I met an old friend."], ["It is many people here.", "There are many people here."]]) },
    { t: "«Lære» er ett ord på norsk og to på engelsk. Det samme gjelder «låne». Tenk på **retningen**.", f: bokser([["«lære»", "Eleven: <learn>. Læreren: <teach>.", "bla"], ["«låne»", "Få låne av noen: <borrow>. Låne bort til noen: <lend>.", "gronn"]]) }
  ]
}, [
  [(r, n) => { const x = r.av(vindu(FV11, n, 14)); return { ...V(`What does "${x.e}" mean?`, x.no, [`${x.nf}::~Falsk venn! «${stor(x.nf)}» er <${x.rett}> på engelsk.`, ...fvFeil(r, x, 2)], `~<${x.e}> betyr **${x.no}**. «${stor(x.nf)}» heter <${x.rett}>.`, { hint: "~Ikke stol på at ordet likner på et norsk ord." }), sprak: undefined }; }, "123"],
  [(r, n) => { const x = r.av(vindu(FV11, n, 14)); return FY("Which word is right here?", x.s, `~<${x.e}> betyr ${x.no}. «${stor(x.nf)}» heter <${x.rett}>.`, { hint: "~Hva må ordet bety på norsk for at setningen skal gi mening?" }); }],
  [(r, n) => { const v = r.trekk(vindu(FV11, n, 14).filter(y => y.e !== "actually"), 4); return PA("Match the English word with its real meaning.", v.map(x => [x.e, x.no]), v.map(x => `~<${x.e}> = ${x.no}`).join("¶"), { hint: "~Pass på de falske vennene." }); }, "234"],
  [direkte.fyll, "123"], [direkte.velg, "234"], [direkte.rett, "2345"], [direkte.finn, "345"], [direkte.flere, "45"], [direkte.fyll3, "45"]
], `
23K Where do these English words come from? | Old Norse: window ; egg ; husband ; knife | French: justice ; government ; beef ; court || The Vikings gave English everyday words. The French-speaking rulers after 1066 gave it words for law, power and fine food.
34? English has "cow" for the animal and "beef" for the meat. What is the usual explanation? | English-speaking farmers kept the animals, and French-speaking lords ate the meat. | The Vikings refused to eat beef, so they needed a different word for it. | "Beef" is a much newer word that came to Britain from the United States. | "Cow" was borrowed from Latin and "beef" from Old Norse at the same time. || Compare «ku» and French "bœuf". The same pattern gives pig/pork and sheep/mutton.
45T Translate into English: «Det er mange mennesker her.» | There are many people here. / There are a lot of people here. / There are lots of people here. / There are plenty of people here. || «Det er» + something that exists = "there are" in the plural. >> ~Ikke begynn med <It is>.
45T Translate into English: «Jeg gleder meg til å se deg.» | I look forward to seeing you. / I am looking forward to seeing you. / I cannot wait to see you. || "Look forward to" is followed by a verb with -ing. >> look forward to + -ing
5T Translate into English: «Hun har bodd her i ti år.» | She has lived here for ten years. / She has been living here for ten years. / She has lived here for 10 years. / She has been living here for 10 years. || She still lives here, so we need the present perfect. «I ti år» = "for ten years". >> ~Hun bor her fortsatt. Hvilken tid trenger du da?
5T Translate into English: «Vet du hvor han bor?» | Do you know where he lives? || An indirect question has ordinary word order: where he lives. >> ~Den siste delen er ikke et direkte spørsmål.
5F Which Norwegian sentences would be translated with "it is", not "there is"? | «Det er kaldt i dag.» ; «Det er min bror.» | «Det er en katt i hagen.» ; «Det er for mange biler i byen.» ; «Det er ingen melk igjen.» || Weather and identity: it is. When something exists or is found somewhere: there is / there are.
`);
/* ---------- Strategier og hjelpemidler ---------- */
ferd({
  id: "e11-ordbok", kap: "Words", navn: "Dictionaries and digital tools", ikon: "a–z", om: "Bruk ordbok, søk, stavekontroll og KI uten å bli lurt.",
  hint: "What do you need to know: the meaning, the grammar, or how people normally use the word?",
  forklar: () => [
    { t: "En ordbokartikkel gir deg mye mer enn en oversettelse. Lær å lese alle delene.", f: linjer([[["issue", "bla", "oppslagsord"], ["/ˈɪʃuː/", "graa", "uttale"], ["noun [C]", "gronn", "ordklasse, kan telles"], ["1 a problem or subject", "lilla", "første betydning"], ["2 a copy of a magazine", "oransje", "andre betydning"]]]) },
    { t: "Velg riktig **betydning** før du velger ord. «Lys» kan være <light>, <candle>, <bright> eller <fair>. Eksempelsetningene viser hvilket du trenger.", f: tab([["Norsk", "Engelsk"], ["tenne et lys på kaka", "<candle>"], ["slå av lyset", "<light>"], ["lyst hår", "<fair hair>"], ["et lyst rom", "<a bright room>"]]) },
    { t: "**Stavekontrollen** finner bare ord som ikke finnes. Den ser ikke at du har skrevet <their> i stedet for <there>.", f: feilrett([["The hole class was their.", "The whole class was there."]]) },
    { t: "**Oversettere og KI** er nyttige når du kan kontrollere svaret. Spør etter forklaring, sammenlikn med en ordbok, og følg skolens regler for hva du må oppgi. Fakta og kilder må du alltid sjekke selv: KI kan finne på bøker og artikler som ikke finnes.", f: bokser([["Bra bruk", "«Forklar forskjellen på <historic> og <historical>, med eksempler.»", "gronn"], ["Risikabelt", "«Skriv essayet for meg.» Da lærer du ingenting, og det er ikke ditt eget arbeid.", "rod"]]) }
  ]
}, [
  [(r, n) => { const T1 = R(`«tenne et lys på kaka» | candle | light ; bright ; fair
«slå av lyset» | light | candle ; fair ; clear
«et lyst rom» | bright | candle ; blonde ; light bulb
«en regning fra tannlegen» | bill | maths ; receipt ; rule
«betale skatt» | tax | treasure ; darling ; debt
«en god oppgave i matte» | problem | duty ; essay ; mission
«et trekk i sjakk» | move | feature ; draught ; pull
«et typisk trekk ved dikt» | feature | move ; train ; draught
«en sak i retten» | case | thing ; issue ; matter of fact
«et kurs i førstehjelp» | course | exchange rate ; direction ; curse
«å stille et spørsmål» | ask | put on ; stand ; place
«å stille klokka» | set | ask ; stand ; quiet
«et land i Afrika» | country | land ; ground ; shore
«en kjent sak» | well-known | familiarly ; acquaintance ; knowing
«rommet er ledig» | vacant | single ; idle ; empty-handed
«hun er ledig og ser etter jobb» | unemployed | vacant ; free of charge ; single
«å spille en rolle» | play | gamble ; game ; act on
«en rolle i et skuespill» | part | roll ; share out ; wheel
«gjennomsnittet av tallene» | average | cross-section ; middle finger ; medium
«å ta eksamen» | take | bring ; lead ; write off
«en bank som gir lån» | loan | borrow ; lend ; rent
«å gi opp håpet» | give up | give in ; give away ; give out
«prisen steg» | rose | raised ; climbed out ; stepped
«å heve prisen» | raise | rise ; lift off ; arise`).map(([a, b, c]) => [a, b, D(c, " ; ")]), [a, b, c] = r.av(vindu(T1, n)); return V(`A dictionary gives several translations. Which one fits here?¶¶${a}`, b, c, `~${a}: <${b}>. Les alltid eksempelsetningene i ordboka før du velger.`, { hint: "Look at the whole phrase, not just the single word." }); }],
  [(r, n) => { const T2 = R(`The [whole|hole] team was tired. | whole = hele, hole = hull
I don't know [whether|weather] it is true. | whether = om, weather = vær
They lost [their|there] luggage. | their = deres, there = der
It was [too|to] late to call. | too = for, altfor
The [principal|principle] of the school gave a speech. | principal = rektor, principle = prinsipp
The new rule will [affect|effect] everyone. | affect = påvirke (verb), effect = virkning (substantiv)
She is taller [than|then] me. | than = enn, then = da
The dog wagged [its|it's] tail. | its = dens, it's = it is
[Who's|Whose] at the door? | who's = who is, whose = hvem sin
He gave me some good [advice|advise]. | advice = råd (substantiv), advise = råde (verb)
Don't [lose|loose] your ticket. | lose = miste, loose = løs
We had chocolate cake for [dessert|desert]. | dessert = dessert, desert = ørken
The car is [stationary|stationery]. | stationary = stillestående, stationery = skrivesaker
I [accept|except] your apology. | accept = godta, except = unntatt
The climb took our [breath|breathe] away. | breath = pust, breathe = puste
The soldiers showed great [morale|moral]. | morale = stemning og kampvilje, moral = moralsk
The library was completely [quiet|quite]. | quiet = stille, quite = ganske
My teacher paid me a [compliment|complement]. | compliment = kompliment, complement = utfylle
You should [insure|ensure] your house against fire. | insure = forsikre, ensure = sørge for
The speech was meant to [elicit|illicit] a response. | elicit = framkalle, illicit = ulovlig`), v = r.trekk(vindu(T2, n), n < 3 ? 1 : 2); return FY("The spell checker accepts both words. Which one is right?", v.map(x => x[0]).join("\n"), v.map(x => `~${x[1].replace(/([a-z']+) =/gi, "<$1> =")}`), { hint: "The two words sound almost the same. What does the sentence mean?" }); }]
], `
1? What does [C] after a noun mean in a dictionary? | The noun is countable: it has a plural. | The noun is common in everyday speech and writing. | The word is spelled correctly. | The word is colloquial or slang. || [C] = countable, [U] = uncountable. "Information" is [U], so "informations" is wrong.
1? What does [U] after a noun mean in a dictionary? | The noun is uncountable: no plural and no "a/an". | The noun is unusual and seldom used in speech. | The word is only used in the United States and Canada. | The dictionary is uncertain about the meaning. || [U] = uncountable: advice, furniture, homework, evidence.
12? You want to know how a word is pronounced. What is the quickest reliable way? | Listen to the audio in an online dictionary. | Guess from the spelling. | Ask people in a comment section and wait for an answer. | Pronounce it as in Norwegian. || English spelling is a poor guide to pronunciation: think of though, through, tough and thought.
12? You meet a word you do not know in the middle of a long article. What should you try first? | Read the rest of the sentence and guess from the context. | Look up that word and all the others at once. | Stop and find an easier article instead. | Translate the whole article into Norwegian before you go on. || The context often gives you enough. Look up the word if it comes back or seems important.
2? "Fig." stands after a meaning in the dictionary. What does it tell you? | This meaning is figurative, not literal. | There is a figure or a picture further down on the page. | The word is about fruit. | The meaning is old. || In Norwegian we say «overført betydning». For example, "the root of the problem" has nothing to do with plants.
2F Which searches are likely to give good language help? | "affect effect difference" ; "collocations with evidence" ; "synonyms for important formal" | "good English" ; "words" ; "how do I write" || Precise searches give precise answers. Say what you want: difference, collocations, synonyms, examples.
23? You search for "strong rain" and "heavy rain" in quotation marks. "Heavy rain" gives far more results. What can you learn from this? | "Heavy rain" is the normal combination. | "Strong rain" is spelled wrongly. | It rains a lot in England. | The two phrases mean different things. || Quotation marks make the search engine look for the exact phrase. It is a quick way to test a collocation, but check a dictionary too.
3? A thesaurus lists "slim", "skinny" and "slender" as synonyms for "thin". Why should you be careful? | They have different associations: "skinny" may offend. | Only one of them is English; the others are French. | They belong to three different word classes. | Teachers do not allow synonyms in formal essays. || Synonyms rarely mean exactly the same. Look at the examples before you swap one word for another.
3? The dictionary marks a word "BrE". What does it mean? | It is used mainly in British English. | It is broken into two or more parts. | It is a brand new word in English. | It should be avoided in all writing. || BrE = British English, AmE = American English. Choose one variety and be consistent.
3M Which of these is a language-learning strategy that works over time? | Copying a word list once the night before / Meeting a word several times, with days between / Using new words in your own sentences / Reading only texts where you know every word | 1,2 || Repetition with pauses and active use are what make words stay.
34? An AI tool gives you a quotation from a novel with a page number. What must you do before you use it? | Find the quotation in the book itself. | Nothing, because the page number proves it. | Ask the same tool if it is sure. | Change a few words. || Language models can produce quotations, titles and page numbers that look real but do not exist.
34? A translation tool turns «Han er helt sjef!» into "He is completely boss!" What went wrong? | It translated an idiom word for word. | It chose the wrong tense of the verb in the sentence. | It misspelled "boss". | Nothing, that is natural English. || «Helt sjef» is slang for "awesome". Tools have improved, but slang and jokes still need a human check.
4F What can you safely leave to a spell checker? | finding "goverment" ; finding "recieve" | finding "there" for "their" ; checking whether your argument is logical ; checking whether a fact is true || It compares each word with a list. Real words in the wrong place often slip through.
4? Your essay says "In conclusion, technology is a double-edged sword" and a tool suggests "Overall, technology presents benefits and drawbacks". What should you think about? | Whether the new sentence says what you mean, in your own voice | Whether it is longer and therefore looks more impressive | Whether it contains more difficult words that the reader may not know | Nothing at all, because the tool is trained on good texts || A suggestion is only a suggestion. You are responsible for every sentence you hand in.
45R You want to use a new word safely. Put the steps in a sensible order. | Guess the meaning from the context / Check the meaning in a dictionary / Look at example sentences and collocations / Use the word in a sentence of your own || Guess, check, study, use. The last step is the one that makes the word yours.
45? A dictionary says that "comprise" means "consist of". Which sentence is accepted by everyone? | The team comprises six people. | The team is comprised by six people. | The team comprises of six people. | Six people comprises the team. || "Comprise" takes no preposition: the whole comprises the parts. "Consist" needs "of".
5? Why do two good dictionaries sometimes disagree about a word? | Language changes, and dictionaries describe how it is used. | One of them must contain a mistake or be out of print. | Each of them has to follow the rules of its own government. | English is a language without any rules for spelling. || English has no language council like «Språkrådet». Dictionaries record usage, so they may differ and they are updated.
5F You used an AI tool to get feedback on your draft. What is honest? | saying how you used it, if the school asks for that ; checking every claim it made ; deciding yourself what to change | handing in its text as your own ; listing it as a source for facts || The rules differ from school to school, so ask. The principle is the same: it must be clear what is your own work.
5? You want to check whether educated writers use "impact" as a verb. Which tool is best? | A corpus, a searchable collection of real texts | A rhyming dictionary for poets and songwriters | The spell checker in your word processor | A list of the most common English verbs || A corpus shows you hundreds of real examples, and often how old they are and what kind of text they come from.
`);
/* ============================================================ SENTENCES ============================================================ */
const GRAM = feilbank(`
There [are|is|be] three reasons for this. | there
Everyone in the class [has|have] read the novel. | every
The news from London [was|were] surprising. | utell
My brother and I [play|plays] in the same band. | flertall
Each of the players [has|have] a different role. | every
The people who [live|lives] here are friendly. | who
She doesn't [know|knows|knowing] the answer. | do
Did you [see|saw|seen] the documentary last night? | do
I [have never been|never was|have never went] to Ireland, but I would like to go. | perf
They [moved|have moved|has moved] here three years ago. | past
We have known each other [since|for] 2019. | since
He has worked there [for|since] six months. | since
She speaks English very [well|good]. | adv
The car was driving too [fast|fastly]. | fast
He looked [angry|angrily] when he opened the letter. | se
The text is [easily|easy] understood. | adv | The text is easy to understand.
There are [fewer|less] cars in the city than before. | fewer
We have [little|few] time left. | fewer
[Society|The society] needs both teachers and engineers. | artikkel
She is studying to become [a doctor|doctor]. | yrke
[Life|The life] in the countryside is quieter. | artikkel
She learned to read before she started [school|the school]. | artikkel
I [understand|am understanding] what you mean. | stativ
When I came home, my parents [were watching|watched already|was watching] a film. | prog | When I came home, my parents were already watching a film. / When I came home, my parents had already watched a film.
If I [had|would have|have] more time, I would read more. | cond
If she had asked, we [would have helped|would have helping|had helped] her. | cond3 | If she had asked, we could have helped her.
The author [whose|who's] book we read is from Nigeria. | whose
The man [who|which|whom] wrote the letter was a sailor. | which | The man that wrote the letter was a sailor.
The report, [which|who] was published in May, caused a debate. | which
She suggested [meeting|to meet|meet] on Monday. | ing | She suggested that we meet on Monday. / She suggested we meet on Monday. / She suggested that we should meet on Monday. / She suggested a meeting on Monday.
I want [him to come|that he comes|that he shall come]. | want
He avoided [answering|to answer|answer] the question. | ing
The number of students [has|have] increased. | number
A number of students [have|has] complained. | number
Nobody in either of the two teams [was|were] injured. | every
One of the reasons [is|are] money. | one
The quality of the photographs [is|are] poor. | one
Economics [is|are] a popular subject. | utell
When the police arrived, the thief [had already left|has already left|has left already]. | tale | When the police arrived, the thief had left already.
She said she [would|will] call the next day, but she never did. | tale
Hardly [had we|we had] sat down when the lights went out. | inv
Not only [did she|she did] win, but she also broke the record. | inv
The committee insisted that he [be|was being] present. | subj | The committee insisted that he should be present.
`, {
  there: "The verb agrees with what comes after \"there\": there is one reason, there are three reasons.", every: "Each, everyone, somebody and nobody take a singular verb.", utell: "News, economics, politics and mathematics look plural but take a singular verb.", flertall: "Two people joined by \"and\" are plural: we play, they play.", who: "\"Who\" takes the same verb as the word it points to: people live → the people who live.",
  do: "After do, does and did the verb has no ending: does she know, did you see.", perf: "Experience up to now, with no finished time mentioned: present perfect.", past: "\"Three years ago\" is a finished time: simple past.", since: "\"Since\" + the point when it started. \"For\" + how long it has lasted.", adv: "An adverb (-ly, or \"well\") describes a verb: speak well, easily understood.", fast: "\"Fast\", \"hard\" and \"late\" have no -ly when they mean «fort», «hardt» and «sent».", se: "After look, feel, sound, smell and seem we use an adjective: he looked angry.",
  fewer: "In careful English: fewer/few + things you can count (cars), less/little + things you cannot count (time).", artikkel: "No \"the\" when you speak about something in general: society, life, nature, school.", yrke: "Jobs need an article in English: a doctor, an engineer.", stativ: "Know, understand, believe, like and want are normally not used with -ing.", prog: "Something was going on (were watching) when something else happened (came).",
  cond: "No \"would\" in the if-part: If I had …, I would …", cond3: "About something that did not happen: If she had asked, we would have helped.", whose: "\"Whose\" shows ownership. \"Who's\" is short for \"who is\".", which: "People: who. Things: which.", ing: "Suggest, avoid, enjoy, consider and finish are followed by -ing.", want: "Want someone to do something. \"Want that\" is a direct translation of «vil at».",
  number: "\"The number of\" is one number: has. \"A number of\" means \"several\": have.", one: "The verb agrees with the main word (one, quality), not with the plural noun next to it.", tale: "When the story is told in the past, the verb moves one step back: has left → had left, will → would.", inv: "After \"hardly\", \"not only\" and \"never\" at the start, the verb comes before the subject.", subj: "After insist, demand and recommend, formal English uses the base form: that he be present."
}, "~Finn subjektet først. Se så etter tidsord og små ord som bestemmer formen.");
ferd({
  id: "e11-grammatikk", kap: "Sentences", navn: "Grammar that matters", ikon: "S+V", om: "Samsvar, tider, artikler og andre feil det er lett å gjøre på norsk vis.", rask: GRAM.rask,
  forklar: () => [
    { t: "**Samsvar**: Verbet retter seg etter **kjernen** i subjektet, ikke etter ordet som står nærmest.", f: linjer([["The", ["quality", "bla", "kjernen: entall"], "of the photographs", ["is", "gronn", "entall"], "poor."], [["Everyone", "bla", "alltid entall"], "in the class", ["has", "gronn", "entall"], "read it."]]) },
    { t: "**Tid**: Er tidspunktet ferdig (<yesterday, in 2015, ago>), brukes <simple past>. Går det helt fram til nå, brukes <present perfect>.", f: tidsl([["2015", "<She moved here in 2015.> Ferdig tidspunkt"], ["2015–nå", "<She has lived here since 2015.> Fortsatt sant"]], { f: "lilla" }) },
    { t: "**Artikkel**: Når du mener noe generelt, står ordet uten <the>. Yrker må ha <a/an>.", f: feilrett([["The society must protect the nature.", "Society must protect nature."], ["She wants to become engineer.", "She wants to become an engineer."]]) },
    { t: "**Hvis-setninger**: <would> hører til i hovedsetningen, ikke etter <if>. På norsk kan vi si «hvis jeg ville ha», og derfor er feilen vanlig.", f: linjer([["If I", ["had", "bla", "fortid"], "more time, I", ["would read", "gronn", "would + verb"], "more."]]) },
    { t: "Les din egen tekst én gang bare for **verbene**. Pek på hvert verb og spør: Hvem gjør dette, og når?" }
  ]
}, [[GRAM.fyll, "12345"], [GRAM.velg, "23"], [GRAM.finn, "123"], [GRAM.rett, "2345"], [GRAM.flere, "345"], [GRAM.fyll3, "345"]], `
1K Singular or plural verb? | Singular: everyone ; the news ; each player | Plural: the police ; my parents ; three reasons || "News" is singular although it ends in -s. "Police" is plural although it does not.
2K Since or for? | since: Monday ; 2019 ; I was a child | for: two weeks ; ages ; ten minutes || Since + starting point. For + length of time.
3K Which word does careful, formal English use: fewer or less? | fewer: cars ; mistakes ; students | less: time ; money ; traffic || Can you count them one by one? Then it is "fewer". (In speech, many people say "less" about everything.)
4P Match each sentence with what it tells us. | I lived there for two years. = I do not live there now ; I have lived there for two years. = I still live there ; I was living there when we met. = It was going on at that time || The choice of tense changes the meaning, not just the form.
4? What is the difference between "He stopped to smoke" and "He stopped smoking"? | In the first he took a cigarette break; in the second he quit. | They mean exactly the same, but the first is more formal. | In the first he quit; in the second he took a break for a cigarette. | The first is American English, and the second is British English. || "Stop to do" = stop in order to do something. "Stop doing" = not do it any more.
5m Two verbs are wrong in this text. Find them. | One of my friends [live] in Cardiff. She has studied there since 2022, and she [enjoy] it very much. || One of my friends lives. She enjoys. The third person singular needs -s in the present tense. >> Look at the present tense verbs.
5m Find the two verbs in the wrong tense. | Last year we [have visited] Belfast, where we [have seen] the harbour and met our cousins. || "Last year" is finished: we visited, we saw. >> When did it happen?
5T Complete with the correct form of "be": "If I ____ you, I would apologise." | were / was || "If I were you" is the traditional form, and "was" is common in speech. >> It is not real, so we use a past form.
5T Put the verb in the right form: "She has been interested in politics since she ____ (be) twelve." | was || The point in time (she was twelve) is finished, so it is simple past.
`);
/* ---------- Komma og kommasplice ---------- */
const SPL = R(`
The bus was late | we missed the start of the film | so
I love reading | I have no time for it now | but
The shop was closed | we went home | so
She studied for weeks | she passed the exam | and
It was raining heavily | the match was cancelled | so
He was a shy boy | he became a famous actor | but
The book is short | it is not easy to read | but
Our train leaves at six | we have to hurry | so
The restaurant is expensive | the food is ordinary | but
My phone died | I could not call you | so
The city is growing fast | housing is hard to find | and
She speaks four languages | she wants to learn a fifth | and
The method is cheap | it is not very accurate | but
Many people read the headline | few of them read the article | but
The river flooded in March | the village was evacuated | so
The first witness was nervous | he answered every question | but
The company promised higher wages | nothing has happened yet | but
The novel was ignored at first | today it is taught in schools | but
Temperatures are rising | the glaciers are shrinking | and
The evidence was weak | the jury found him not guilty | so
The law was passed in 1965 | it took years to change people's habits | but
The author never explains the ending | readers have to decide for themselves | so
`).map(([a, b, k]) => ({ a, b, k, splice: `${a}, ${b}.`, semi: `${a}; ${b}.`, punkt: `${a}. ${stor(b)}.`, konj: `${a}, ${k} ${b}.`, fused: `${a} ${b}.` }));
const TEGN = feilbank(`
[Although it was late, we|Although it was late we] decided to walk. | innl
[In 1847, a famine|In 1847 a, famine] was destroying Ireland. | innl | In 1847 a famine was destroying Ireland.
[When I was ten, my|When I was ten my] family moved to Leeds. | innl
I think[ that|, that] the film is too long. | that | I think the film is too long.
He said[ that|, that] he was sorry. | that | He said he was sorry.
We bought bread[, cheese and| cheese and] apples. | liste | We bought bread, cheese, and apples.
My sister[, who lives in Bristol,| who lives in Bristol] is a nurse, and she is my only sister. | rel
People[ who smoke|, who smoke,] should not work here. | rel2 | People that smoke should not work here.
Books[ that have won prizes|, that have won prizes,] are placed on this shelf. | rel2 | Books which have won prizes are placed on this shelf.
London[, which has about nine million inhabitants,| which has about nine million inhabitants] is the largest city in the UK. | rel
The dog wagged [its|it's] tail. | its
[It's|Its] a long story. | its | It is a long story.
Both [students'|students] answers were too long. | gen
The two [brothers'|brothers] shop has a green door. | gen
The [1990s|1990's] were a time of rapid change. | tall
She was born in [April|april]. | stor
We have [English|english] lessons on Thursdays. | stor
The film was long[; however,|, however] I enjoyed it. | however | The film was long. However, I enjoyed it. / The film was long, but I enjoyed it.
He was tired[. Therefore,|, therefore] he went home. | however | He was tired; therefore, he went home. / He was tired. Therefore he went home. / He was tired; therefore he went home. / He was tired, so he went home.
[However, the|However the] plan has a weakness. | however
There is one thing I miss[: silence|; silence]. | kolon | There is one thing I miss – silence. / There is one thing I miss — silence. / There is one thing I miss - silence.
"I don't know[," she|", she] said. | sitat
`, {
  innl: "A comma follows a longer introduction: Although it was late, we …", that: "No comma before \"that\" when it means «at»: \"I think that\", \"he said that\".", liste: "A list needs a comma between the items. Before the last \"and\" a comma is allowed, but not necessary.", rel: "Extra information you could remove is placed between commas.", rel2: "Necessary information has no commas: it tells us which people or things we mean.", its: "It's = it is or it has. Its = belonging to it.", gen: "The possessive of a regular plural has the apostrophe after the -s: the students' answers.", tall: "Decades have no apostrophe: the 1990s.", stor: "Months, days, languages and nationalities have capital letters in English.", however: "\"However\" and \"therefore\" cannot join two sentences with a comma. Use a full stop or a semicolon before, and a comma after.", kolon: "A colon says: here it comes. What follows explains what was announced.", sitat: "In a quotation the comma comes inside the quotation marks, before \"she said\"."
}, "~Se på tegnene og de store bokstavene, ett for ett. Er det en regel for hvert av dem?", { noye: true });
ferd({
  id: "e11-komma", kap: "Sentences", navn: "Commas and full stops", ikon: ", .", om: "Unngå kommafeil, også den vanligste: to hele setninger med bare komma imellom.",
  hint: "~Kan begge delene stå alene som hele setninger? Da er ikke komma nok.",
  forklar: () => [
    { t: "Den vanligste kommafeilen i elevtekster heter **comma splice**: to hele setninger limt sammen med bare et komma.", f: linjer([[["The bus was late", "bla", "hel setning"], [",", "rod", "for svakt"], ["we missed the start.", "bla", "hel setning"]]]) },
    { t: "Prøv: Kan begge delene stå **alene**? Da trenger du noe sterkere enn komma. Du har fire gode valg.", f: bokser([["1 Punktum", "<The bus was late. We missed the start.>", "bla"], ["2 Komma + bindeord", "<The bus was late, so we missed the start.>", "gronn"], ["3 Semikolon", "<The bus was late; we missed the start.>", "lilla"], ["4 Leddsetning", "<Because the bus was late, we missed the start.>", "oransje"]]) },
    { t: "Hvorfor er det slik? På norsk kan korte setninger av og til stå med bare komma. På engelsk leses kommaet som en liten pause **inne i** en setning, og leseren tror at resten hører til den første." },
    { t: "<However> er ikke et bindeord som <but>. Det kan ikke lime sammen to setninger med komma.", f: feilrett([["The film was long, however I enjoyed it.", "The film was long. However, I enjoyed it."], ["He was tired, therefore he went home.", "He was tired; therefore, he went home."]]) },
    { t: "Og husk: **aldri** komma foran <that> når det betyr «at», og alltid stor bokstav i måneder, dager og språk.", f: feilrett([["I think, that april is the best month.", "I think that April is the best month."]]) }
  ]
}, [
  [(r, n) => { const x = r.av(vindu(SPL, n)); return V("Which version is correct?", r.av([x.punkt, x.konj, x.semi]), [`${x.splice}::~Dette er en <comma splice>: to hele setninger med bare komma imellom.`, `${x.fused}::~Her mangler skillet mellom de to setningene helt.`, `${x.a} ${x.k}, ${x.b}.::~Kommaet skal stå foran bindeordet, ikke etter.`], [`~<${x.a}.> og <${stor(x.b)}.> er to hele setninger. Bruk punktum, semikolon eller komma + <${x.k}>.`, `~<${x.konj}>`]); }, "12"],
  [(r, n) => { const x = r.av(vindu(SPL, n)); return V("Three of these are correct. Which one is a **comma splice**?", x.splice, [x.punkt, x.semi, x.konj], `~<${x.splice}> har to hele setninger med bare komma imellom.`); }, "123"],
  [(r, n) => { const l = r.trekk(vindu(SPL, n), 6); return SO("Sort the sentences.", ["Correct", "Comma splice"], l.map((x, i) => i % 2 ? [x.splice, 1] : [r.av([x.konj, x.semi]), 0]), l.filter((_, i) => i % 2).map(x => `~Riktig: <${x.konj}>`)); }, "234"],
  [(r, n) => { const x = r.av(vindu(SPL, n)); return { ...TE("Repair the comma splice with a **semicolon**.", x.semi, `~Semikolonet kan stå mellom to hele setninger som hører nært sammen: <${x.semi}>`), svar: [x.semi], start: x.splice, noye: true }; }, "345"],
  [(r, n) => { const x = r.av(vindu(SPL, n)); return { ...TE(`Repair the comma splice by adding the word **${x.k}**.`, x.konj, `~Komma + <${x.k}> binder de to setningene sammen: <${x.konj}>`), svar: [x.konj], start: x.splice, noye: true }; }, "2345"],
  [(r, n) => { const l = r.trekk(vindu(SPL, n), 4), k = r.hel(0, 3); return ME("Find the sentence with a comma splice.", { biter: l.map((x, i) => i === k ? x.splice : r.av([x.konj, x.semi])), svar: [k] }, `~Skriv for eksempel: <${l[k].konj}>`); }, "345"],
  [TEGN.fyll, "1234"], [TEGN.rett, "345"], [TEGN.fyll3, "45"]
], `
12? When can a comma stand between two complete sentences? | When a word like "and", "but" or "so" follows it | Whenever both sentences are short and simple | Whenever you would make a pause in speech | When the second sentence begins with "however" || Comma + coordinating conjunction (for, and, nor, but, or, yet, so).
34F Which words can join two complete sentences with just a comma? | and ; but ; so ; yet | however ; therefore ; then || The seven coordinating conjunctions: for, and, nor, but, or, yet, so. People remember them as FANBOYS.
5P Match the mark with the job it does. | semicolon = joins two closely related complete sentences ; colon = announces an explanation or a list ; pair of commas = encloses extra information ; full stop = ends a complete sentence || If you are unsure, the full stop is always safe.
5W Put in the two commas that are missing. | The bridge which was built in 1894 is still in use. | The bridge, which was built in 1894, is still in use. || The date is extra information about a bridge we already know, so it stands between commas. >> One piece of the sentence could be removed.
5? What is the difference? ¤ A: The students who had read the book enjoyed the film.¶B: The students, who had read the book, enjoyed the film. | In A only some students had read the book; in B all of them had. | In A all of them had read the book; in B only some of them had. | There is no difference, because commas only show pauses. | A tells us about the past, while B tells us about the present. || Without commas the clause tells us which students. With commas it is extra information about all of them.
`);
/* ---------- Setningsvariasjon ---------- */
const STYP = eksbank({ simple: "one main clause with one subject and one verb phrase", compound: "two main clauses joined by and, but, so, or, yet or a semicolon", complex: "one main clause and at least one dependent clause (because, when, which, if …)" }, `
The old man closed the door. | simple | one subject, one verb
She opened the letter, and her hands began to shake. | compound | two main clauses joined by "and"
Because the roads were icy, the school closed early. | complex | "because …" cannot stand alone
The museum on the corner sells postcards. | simple | "on the corner" is only a phrase, not a clause
He wanted to leave, but the door was locked. | compound | two main clauses joined by "but"
When the music stopped, everybody looked up. | complex | "when …" is a dependent clause
In the middle of the night, the telephone rang. | simple | the introduction has no verb
I knocked twice; nobody answered. | compound | two main clauses joined by a semicolon
The woman who found the wallet refused a reward. | complex | "who found the wallet" is a relative clause
You can stay here, or you can come with us. | compound | two main clauses joined by "or"
If the vote fails, the government will have to resign. | complex | "if …" is a dependent clause
Tired and hungry, the climbers reached the hut. | simple | "tired and hungry" has no verb
The river, which had been dry for months, began to rise. | complex | "which …" is a dependent clause
The sun was setting, so we put up the tent. | compound | two main clauses joined by "so"
Although he practised daily, he never felt ready. | complex | "although …" is a dependent clause
The results of the first experiment surprised the whole team. | simple | long, but still only one verb
The film is short, yet it says a great deal. | compound | "yet" joins two main clauses here
She explained why the bridge had collapsed. | complex | "why the bridge had collapsed" is a dependent clause
`, { hva: "sentence type", spm: "What type of sentence is this?", finn: "Which of these is a # sentence?", sort: "Sort the sentences by type.", hint: "Count the clauses. Can each of them stand alone?" });
// a | b | starten på den nye setningen / resten i biter | ekstra
const SLA = R(`
The rain stopped. We went outside. | When the rain stopped, / we / went / outside. | that ; it
He was ill. He stayed at home. | Because he was ill, / he / stayed / at home. | so ; that
She has a dog. It barks all night. | She has a dog / that / barks / all night. | it ; whose
I met a man. He had sailed round the world. | I met a man / who / had sailed / round the world. | he ; which
The book is old. It is still popular. | Although the book is old, / it / is / still popular. | but ; so
He heard the news. He ran home. | Having heard the news, / he / ran / home. | and ; so
The bridge was built in 1890. It is still in use. | Built in 1890, / the bridge / is / still in use. | it ; which
She smiled. She left the room. | Smiling, / she / left / the room. | and ; that
The town is small. It has three theatres. | Despite being small, / the town / has / three theatres. | but ; it
We may win. We will celebrate. | If we win, / we / will / celebrate. | then that ; so
He did not want to wake her. He walked on tiptoe. | Not wanting to wake her, / he / walked / on tiptoe. | because ; so
The village lies between two hills. It gets little sun. | Lying between two hills, / the village / gets / little sun. | it ; so
The speech was short. It moved everyone. | Short as it was, / the speech / moved / everyone. | but ; it
The factory closed. Many people moved away. | After the factory had closed, / many people / moved / away. | then ; so
`).map(([sp, s, x]) => ({ sp, s: D(s, " / "), x: D(x, " ; ") }));
ferd({
  id: "e11-setninger", kap: "Sentences", navn: "Vary your sentences", ikon: "S V O", om: "Korte og lange setninger, og flere måter å begynne på.", rask: STYP.rask,
  hint: "~Finn verbene først. Hvert bøyde verb hører til sin egen setning.",
  forklar: () => [
    { t: "Det finnes tre grunntyper. En **simple sentence** har én hovedsetning. En **compound sentence** har to som kunne stått alene. En **complex sentence** har minst én leddsetning.", f: bokser([["Simple", "<The rain stopped.>", "bla"], ["Compound", "<The rain stopped, and we went outside.>", "gronn"], ["Complex", "<When the rain stopped, we went outside.>", "lilla"]]) },
    { t: "Hvorfor variere? Like lange setninger gir en monoton rytme. En **kort** setning etter en lang får tyngde.", f: ark("For three weeks they had waited for a letter, a call, any sign at all that somebody still remembered them. Nobody came.", "Rytme") },
    { t: "Du kan også variere **starten**. Begynner alle setningene med <I> eller <The>, høres teksten ut som en liste.", f: tab([["Start med …", "Eksempel"], ["tid eller sted", "<In 1912, the ship sailed.>"], ["leddsetning", "<Although it was dark, …>"], ["-ing", "<Smiling, she left the room.>"], ["perfektum partisipp", "<Built in 1890, the bridge …>"]]) },
    { t: "Vanlig feil: Når setningen begynner med -ing eller et partisipp, må det handle om **subjektet** etterpå. Ellers blir det rart.", f: feilrett([["Walking to school, the rain started.", "Walking to school, I got caught in the rain."]]) }
  ]
}, [[STYP.hvilken, "12"], [STYP.sorter, "123"], [STYP.finn, "123"], [STYP.alle, "2345"], [STYP.par, "45"],
  [(r, n) => { const x = r.av(vindu(SLA, n, 7)); return BY(`Combine into one sentence.¶¶${x.sp}`, x.s, n > 1 ? x.x : [], `One way to combine them: ${x.s.join(" ")}`, { hint: `Begin with "${x.s[0]}".` }); }, "12345"],
  [(r, n) => { const x = r.av(vindu(SLA, n, 7).filter(x => !/^(She has|I met)/.test(x.s[0]))), f = r.trekk(SLA.filter(y => y !== x && !/^(She has|I met)/.test(y.s[0])), 3); return V(`Two sentences have become one. Which beginning is missing? ¤ ${x.sp}¶¶____ ${x.s.slice(1).join(" ")}`, x.s[0], f.map(y => y.s[0]), `The whole sentence: ${x.s.join(" ")}`, { hint: "The new sentence must mean the same as the two sentences above." }); }, "2345"]
], `
2? Which sentence begins with a time phrase? | After the war, the family moved to Canada. | The family moved to Canada after the war. | Moving to Canada was hard for the family. | Because of the war, the family left. || The time phrase stands first and gets a little extra weight.
3F Which sentences begin in a different way from subject + verb? | Slowly, the door opened. ; In the garden stood an old oak. ; To save money, they walked. | The door opened slowly. ; They walked to save money. || An adverb, a place and a purpose can all open a sentence.
34? A paragraph has seven sentences, and all of them begin with "I". What is the best advice? | Start some of them with a time, a place or a dependent clause. | Replace "I" with "we" so that it sounds less personal. | Remove all the short sentences and keep the long ones. | Join all seven of them into one very long sentence. || The problem is the pattern, not the word "I".
4? Which sentence has a dangling modifier (the introduction points to the wrong word)? | Running for the bus, my hat blew off. | Running for the bus, I lost my hat. | While I was running for the bus, my hat blew off. | As I ran for the bus, my hat blew off. || The hat was not running for the bus. The subject after the comma must be the one who does the action.
45? Which version puts most weight on the last idea? | They had money, talent and luck. They lost. | They had money, talent and luck, but they lost in the end. | Although they lost, they had money, talent and luck. | They lost although they had money, talent and luck. || The very short sentence gets a full stop of its own. The reader has to stop there.
5? What is the effect of the short sentences? ¤ He listened. Nothing. He took one step. The floor creaked. | They create suspense and slow the reader down. | They make the text formal. | They show that the writer is a child. | They explain what happened earlier. || Short sentences and fragments make us notice every sound, just as the character does.
5F Which sentences are correct? | Having finished the essay, she went to bed. ; Written in 1818, the novel is still read. ; Seen from above, the city looks like a circuit board. | Having finished the essay, the computer was turned off. ; Written in 1818, I enjoyed the novel. || Ask who finished, what was written and what was seen. The answer must be the subject.
45T Combine the sentences. Begin with "Although". ¤ The team played well. It lost the match. | Although the team played well, it lost the match. / Although the team played well, they lost the match. / Although the team played well it lost the match. / Although the team played well they lost the match. || Although + dependent clause + comma + main clause. No "but" in the main clause. >> ~Ikke bruk <but> i tillegg.
45T Combine the sentences. Begin with "Because". ¤ The road was closed. We took the train. | Because the road was closed, we took the train. / Because the road was closed we took the train. || Because + dependent clause + comma + main clause. >> ~Husk komma etter leddsetningen.
`);
/* ---------- Sammenbinding ---------- */
const BIND = eksbank({ addition: "adds another point of the same kind", contrast: "shows a difference or something unexpected", cause: "gives the reason", result: "tells what follows from what was just said", example: "introduces an illustration", sequence: "shows order in time or in the text" }, `
also | addition | «også»
but | contrast | «men»
because | cause | «fordi»
so | result | «så, derfor»
for example | example | «for eksempel»
then | sequence | «så, deretter»
in addition | addition | «i tillegg»
however | contrast | «men, imidlertid»
therefore | result | «derfor»
finally | sequence | «til slutt»
such as | example | «som, slik som»
since | cause | «ettersom» (when it does not mean time)
furthermore | addition | «videre, dessuten»
on the other hand | contrast | «på den andre siden»
as a result | result | «som følge av dette»
for instance | example | «for eksempel»
due to | cause | «på grunn av» + noun
subsequently | sequence | «deretter, senere»
moreover | addition | «dessuten»
nevertheless | contrast | «likevel»
consequently | result | «følgelig»
owing to | cause | «på grunn av» + noun
to illustrate | example | «for å vise dette»
prior to this | sequence | «før dette»
in contrast | contrast | «i motsetning til dette»
thus | result | «dermed»
`, { hva: "function", spm: "What does this linking expression do?", finn: "Which expression shows #?", sort: "Sort the linking expressions by function.", hint: "Put it between two sentences of your own. What does it promise the reader?" });
const BSET = feilbank(`
It was freezing, [but|because|such as] he wore only a T-shirt. | men
He stayed at home [because|although|however] he was ill. | fordi
The tickets were expensive. [However,|Therefore,|For example,] every seat was taken. | men
Many animals, [such as|in addition|as a result] bats and owls, hunt at night. | eks
The factory closed. [As a result,|In contrast,|For instance,] two hundred people lost their jobs. | res
[Although|Despite|However] it was cold, they went swimming. | although
[Despite|Although|However] the cold, they went swimming. | although
The flight was cancelled [due to|because|since] fog. | pga
First, wash the vegetables. [Then|However|Thus] cut them into small pieces. | rek
The hotel is cheap. [In addition,|On the other hand,|As a result,] it is close to the station. | tillegg
Some critics loved the play. [Others, however,|Others, therefore,|Others, for example,] walked out. | men
[While|Because|Therefore] the north is mountainous, the south is flat. | while
The witness changed her story. [Consequently,|Similarly,|For example,] the case was dropped. | res
The plan is risky. [Nevertheless,|Consequently,|For instance,] the board supports it. | men
Wages have not risen. Prices, [on the other hand,|as a result,|for instance,] have doubled. | men
The law aims to protect children. [In other words,|In contrast,|Meanwhile,] it is about safety, not control. | altsaa
[Unlike|Unless|Although] her brother, she enjoys maths. | unlike
The museum will stay closed [unless|if|because] someone pays for the repairs. | unless
The first study found no effect. [Similarly,|In contrast,|Instead,] the second study found none. | likt
The author describes the storm in detail, [whereas|because|so that] the rescue takes only one line. | while
The minister did not answer the question. [Instead,|Therefore,|In addition,] she talked about the weather. | instead
Sales fell sharply, [thereby|however|despite] forcing the company to close three shops. | res
`, {
  men: "The second part goes against what we expect from the first: contrast.", fordi: "The second part gives the reason.", eks: "What follows is an example of what was just mentioned.", res: "The second part is a consequence of the first.", although: "\"Although\" + a clause with a verb. \"Despite\" + a noun or -ing.", pga: "\"Due to\" is followed by a noun. \"Because\" and \"since\" need a whole clause.", rek: "One thing after the other: sequence.", tillegg: "One more point of the same kind: addition.",
  while: "\"While\" and \"whereas\" put two different things side by side.", altsaa: "\"In other words\" says the same thing again, more clearly.", unlike: "\"Unlike\" + a person or a thing = «i motsetning til».", unless: "\"Unless\" = if not.", likt: "\"Similarly\" shows that two things are alike.", instead: "\"Instead\" = something else happens in its place."
}, "~Hva er forholdet mellom de to delene: tillegg, motsetning, årsak eller følge?", { sp: "Choose the linking word that fits.", sp3: "Choose the linking word that fits in each line." });
ferd({
  id: "e11-binding", kap: "Sentences", navn: "Linking words", ikon: "A→B", om: "Ord som viser sammenhengen mellom setninger og avsnitt.", rask: (r, n) => r.sjanse(.4) ? BIND.rask(r) : BSET.rask(r),
  forklar: () => [
    { t: "Bindeord er **skilt langs veien**. De forteller leseren hva som kommer: mer av det samme, en motsetning, en følge eller et eksempel.", f: spalter([["Tillegg", "bla", ["<in addition>", "<furthermore>"]], ["Motsetning", "rod", ["<however>", "<whereas>"]], ["Følge", "gronn", ["<therefore>", "<as a result>"]], ["Eksempel", "oransje", ["<for instance>", "<such as>"]]]) },
    { t: "Velg ordet etter **meningen**, ikke etter hva som høres flott ut. Samme to setninger får ulik betydning med ulike bindeord.", f: linjer([["He is only seventeen.", ["However,", "rod", "overraskende"], "he runs a company."], ["He is only seventeen.", ["Therefore,", "gronn", "en følge"], "he cannot vote."]]) },
    { t: "Tre ord som betyr nesten det samme, trenger ulik **grammatikk**.", f: tab([["Ord", "Så kommer", "Eksempel"], ["<although>", "ledd\u00adsetning", "<although it rained>"], ["<despite>", "substantiv eller -ing", "<despite the rain>"], ["<however>", "ny hoved\u00adsetning", "<However, it rained.>"]]) },
    { t: "Vanlig feil: for **mange** bindeord. Begynner hver setning med <Furthermore> eller <Moreover>, virker teksten mekanisk. Er sammenhengen tydelig, trengs det ikke noe skilt." }
  ]
}, [[BIND.sorter, "1234"], [BIND.hvilken, "12"], [BIND.par, "23"], [BSET.fyll, "12345"], [BSET.fyll3, "345"], [BSET.velg, "345"]], `
1? You have given one argument, and now comes the opposite one. What is «på den andre siden» in English? | on the other hand | on the other side | at the other page | in the other end || "On the other side" is about a place: on the other side of the road.
2? «For det første» is … in an essay. | first of all | for the first | at first | the first time || "At first" means «til å begynne med». "Firstly" and "first of all" start a list of points.
3R Put the sentences in order so that they make a paragraph. | Many students work part-time while they are at school. / One advantage is that they learn to handle money. / In addition, they get useful experience. / On the other hand, tired students may fall behind. || The linking words show the way: one advantage → in addition → on the other hand.
3R Put the sentences in order so that they make a paragraph. | The town used to depend on fishing. / Then the harbour closed in the 1980s. / As a result, many families moved away. / Today, however, tourists are bringing new life to the streets. || Used to → then → as a result → today, however.
4R Put the sentences in order so that they make a paragraph. | Some people claim that printed newspapers are dead. / It is true that fewer copies are sold every year. / Nevertheless, millions still read one every morning. / It is therefore too early to write the obituary. || Claim → admission → objection → conclusion.
45Y Fill in the gaps so that the paragraph hangs together. | Electric scooters are popular in many cities. [For example,|However,|Nevertheless,] thousands are rented every day in Oslo. [However,|Therefore,|For this reason,] they also cause accidents. [Therefore,|For instance,|In contrast,] some cities have introduced speed limits. || Example → objection → consequence.
45Y Fill in the gaps so that the paragraph hangs together. | Reading on paper seems to help memory. [In one study,|Nevertheless,|In contrast,] students remembered more from a printed text. [This may be because|This is although|This is despite] paper gives fewer distractions. [Still,|Thus,|For instance,] a screen is often more practical. || Evidence → explanation → concession.
5? What is wrong here? ¤ The hotel was dirty. Moreover, the staff were friendly and the food was excellent. | "Moreover" adds more of the same, but here we need a contrast. | "Moreover" is too informal for a text like this one. | "Moreover" can only be used at the end of a sentence. | Nothing is wrong, because all the facts are about the hotel. || Dirty is negative, friendly is positive. Use "However" or "On the other hand".
5T Rewrite with "despite": "Although it rained, the concert was a success." Begin with "Despite the". | Despite the rain, the concert was a success. / Despite the rain the concert was a success. || "Despite" needs a noun: the rain. >> ~<Despite> + substantiv, så komma og hovedsetningen.
`);
/* ---------- Uttale: trykk og lyder ----------  «sta-vel-ser | nummer på trykket (fra 0) | betydning» */
const TRYKK = R(`
ho-tel | 1 | hotell
com-pu-ter | 1 | datamaskin
pro-blem | 0 | problem
in-ter-net | 0 | internett
ba-na-na | 1 | banan
to-mor-row | 1 | i morgen
pho-to-graph | 0 | fotografi
pho-to-gra-pher | 1 | fotograf
de-ve-lop | 1 | utvikle
in-te-rest | 0 | interesse
e-co-no-my | 1 | økonomi
e-co-no-mic | 2 | økonomisk
po-li-tics | 0 | politikk
po-li-ti-cal | 1 | politisk
po-li-ti-cian | 2 | politiker
cha-rac-ter | 0 | person, karakter
com-mit-tee | 1 | komité
ca-tas-tro-phe | 1 | katastrofe
de-mo-cra-cy | 1 | demokrati
de-mo-cra-tic | 2 | demokratisk
in-flu-ence | 0 | innflytelse
a-na-ly-sis | 1 | analyse
hy-po-the-sis | 1 | hypotese
phi-lo-so-phy | 1 | filosofi
ge-ne-ra-tion | 2 | generasjon
op-por-tu-ni-ty | 2 | mulighet
ne-ces-sa-ry | 0 | nødvendig
con-tro-ver-sial | 2 | omstridt
rhe-to-ric | 0 | retorikk
rhe-to-ri-cal | 1 | retorisk
`).map(([s, i, no]) => { const b = s.split("-"); return { b, i: +i, no, o: b.join(""), vis: k => b.map((x, j) => j === k ? x.toUpperCase() : x).join("-") }; });
const LYDB = eksbank({ "/t/": "a short t after a voiceless sound such as k, p, s, sh, ch or f", "/d/": "a d after a vowel or a voiced sound such as n, l, v, r or g", "/ɪd/": "an extra syllable after t or d" }, `
wanted | /ɪd/ | the verb ends in t
stopped | /t/ | p is voiceless
played | /d/ | the verb ends in a vowel sound
needed | /ɪd/ | the verb ends in d
looked | /t/ | k is voiceless
opened | /d/ | n is voiced
washed | /t/ | sh is voiceless
decided | /ɪd/ | the verb ends in a d sound
lived | /d/ | v is voiced
watched | /t/ | ch is voiceless
created | /ɪd/ | the verb ends in a t sound
called | /d/ | l is voiced
laughed | /t/ | the last sound is f
argued | /d/ | the verb ends in a vowel sound
invented | /ɪd/ | the verb ends in t
missed | /t/ | s is voiceless
recommended | /ɪd/ | the verb ends in d
described | /d/ | b is voiced
`, { hva: "sound", spm: "How is the -ed ending pronounced?", finn: "In which verb is -ed pronounced #?", sort: "Sort the verbs by the sound of -ed.", hint: "Say the verb without -ed. What is the last sound?" });
// ord med stum bokstav | bokstaven | andre bokstaver som heller ikke høres (eller bare av og til), og som derfor ikke kan være gale svar
const STUM = R(`
know | k | w
write | w | e
island | s
listen | t | e
half | l
climb | b
hour | h | r
talk | l
knife | k | e
castle | t | e
doubt | b
honest | h
answer | w | er
sign | g
debt | b
psychology | p | h
foreign | g | ei
salmon | l
receipt | p | i
sword | w | r
subtle | b | e
mortgage | t | rge
aisle | s | ae
campaign | g | i
`);
const MINP = R(`
vine | wine | /vaɪn/ | /waɪn/ | v: the teeth touch the lip. w: round lips, no teeth.
vest | west | /vest/ | /west/ | v: the teeth touch the lip. w: round lips, no teeth.
think | sink | /θɪŋk/ | /sɪŋk/ | th: the tip of the tongue between the teeth.
three | tree | /θriː/ | /triː/ | th: the tip of the tongue between the teeth, not a t.
price | prize | /praɪs/ | /praɪz/ | z is voiced: you can feel your throat vibrate.
ice | eyes | /aɪs/ | /aɪz/ | z is voiced: you can feel your throat vibrate.
ship | sheep | /ʃɪp/ | /ʃiːp/ | Short i against long i.
live | leave | /lɪv/ | /liːv/ | Short i against long i.
chin | gin | /tʃɪn/ | /dʒɪn/ | ch is voiceless, j is voiced.
cheer | jeer | /tʃɪə/ | /dʒɪə/ | ch is voiceless, j is voiced.
bad | bed | /bæd/ | /bed/ | Open your mouth more for the a in bad.
man | men | /mæn/ | /men/ | Open your mouth more for the a in man.
veil | whale | /veɪl/ | /weɪl/ | v: the teeth touch the lip. w: round lips, no teeth.
thin | tin | /θɪn/ | /tɪn/ | th: the tip of the tongue between the teeth.
thought | taught | /θɔːt/ | /tɔːt/ | th: the tip of the tongue between the teeth.
rice | rise | /raɪs/ | /raɪz/ | z is voiced: you can feel your throat vibrate.
loose | lose | /luːs/ | /luːz/ | z is voiced: you can feel your throat vibrate.
full | fool | /fʊl/ | /fuːl/ | Short u against long u.
pull | pool | /pʊl/ | /puːl/ | Short u against long u.
batch | badge | /bætʃ/ | /bædʒ/ | ch is voiceless, dge is voiced.
`);
// verb og substantiv med ulikt trykk
const HOMO = R(`
record | They want to ____ a new album. | verb | This is my favourite ____. | noun
present | She will ____ her project today. | verb | I bought him a ____. | noun
object | Did anyone ____ to the plan? | verb | He picked up a strange ____. | noun
increase | Prices will ____ next year. | verb | There was an ____ in sales. | noun
protest | They will ____ outside the embassy. | verb | The ____ was peaceful. | noun
export | We ____ salmon to Japan. | verb | Oil is an important ____. | noun
conduct | Who will ____ the interview? | verb | His ____ was shameful. | noun
contrast | The colours ____ sharply. | verb | There is a clear ____ between them. | noun
permit | The rules do not ____ dogs. | verb | You need a ____ to fish here. | noun
project | They ____ that sales will double. | verb | The ____ took two years. | noun
`);
const MIDTR = { record: ["RE-cord", "re-CORD"], present: ["PRE-sent", "pre-SENT"], object: ["OB-ject", "ob-JECT"], increase: ["IN-crease", "in-CREASE"], protest: ["PRO-test", "pro-TEST"], export: ["EX-port", "ex-PORT"], conduct: ["CON-duct", "con-DUCT"], contrast: ["CON-trast", "con-TRAST"], permit: ["PER-mit", "per-MIT"], project: ["PRO-ject", "pro-JECT"] };
ferd({
  id: "e11-uttale", kap: "Sentences", navn: "Stress and sounds", ikon: "ˈaɪ", om: "Trykk, stumme bokstaver og lyder som skiller ord.",
  hint: "Say the word aloud, slowly. Which part is loudest and longest?",
  forklar: () => [
    { t: "**Trykket** er viktigere enn enkeltlydene. Legger du det på feil stavelse, kan du bli misforstått. Norske fremmedord har ofte trykk på siste stavelse, engelske sjelden.", f: tab([["Norsk", "Engelsk"], ["foto**graf**", "pho**to**grapher"], ["poli**tikk**", "**po**litics"], ["demokra**ti**", "de**mo**cracy"]]) },
    { t: "Endelsen hjelper deg. Ord på **-ic, -ical, -tion** og **-ity** har nesten alltid trykket på stavelsen rett foran endelsen. (Unntak: <POlitics, RHEtoric>.)", f: bokser([["-ic", "<eco**NO**mic, demo**CRA**tic>", "bla"], ["-tion", "<gene**RA**tion, infor**MA**tion>", "gronn"], ["-ity", "<oppor**TU**nity, a**BI**lity>", "lilla"]]) },
    { t: "Noen ord er **substantiv** med trykk først og **verb** med trykk sist.", f: linjer([["This is my favourite", ["RE-cord", "bla", "substantiv"]], ["They want to", ["re-CORD", "gronn", "verb"], "it."]]) },
    { t: "Lyder som ikke finnes på norsk, må øves for seg: **th** med tungespissen mellom tennene, **w** med runde lepper, og **z** med stemme.", f: spalter([["th", "bla", ["<think>, ikke <sink>"]], ["w", "gronn", ["<wine>, ikke <vine>"]], ["z", "oransje", ["<eyes>, ikke <ice>"]]]) },
    { t: "Endelsen **-ed** uttales på tre måter. Du legger bare til en ekstra stavelse etter t og d: <want-ed>, men <stopt> og <playd>." }
  ]
}, [
  [(r, n) => { const x = r.av(vindu(TRYKK, n)); return V(`Where is the stress in "${x.o}"?`, x.vis(x.i), x.b.map((_, k) => k).filter(k => k !== x.i).slice(0, 3).map(x.vis), [`~<${x.o}> (${x.no}) har trykk på stavelse nummer ${x.i + 1}: **${x.vis(x.i)}**.`, ...(/ic$|ical$|tion$|ity$/.test(x.o) && x.o !== "rhetoric" ? ["~Ord på -ic, -ical, -tion og -ity har trykket rett foran endelsen."] : [])], { lyd: `{en:${x.o}}`, hint: "Listen to the word, and tap the rhythm with your finger." }); }],
  [(r, n) => { const v = r.trekk(vindu(TRYKK, n), 6); const k = ["First syllable", "Second syllable", "Later"], t = v.map(x => [x.o, Math.min(2, x.i)]), b = [...new Set(t.map(x => x[1]))].sort(); return b.length < 2 ? LYDB.sorter(r, n) : SO("Which syllable is stressed?", b.map(i => k[i]), t.map(([o, i]) => [o, b.indexOf(i)]), v.map(x => x.vis(x.i)).join(", ")); }, "2345"],
  [LYDB.hvilken, "123"], [LYDB.sorter, "234"], [LYDB.finn, "23"],
  [(r, n) => { const [o, b, u = ""] = r.av(vindu(STUM, n)), v = [...new Set(o)].filter(c => c !== b && !u.includes(c)); return V(`Which letter is silent in "${o}"?`, b, r.trekk(v, 3), `The ${b} in "${o}" is not pronounced.`, { lyd: `{en:${o}}`, hint: "Say the word and compare it with the spelling." }); }, "1234"],
  [(r, n) => { const [a, b, ia, ib, h] = r.av(vindu(MINP, n)), q = r.sjanse(.5); return V("Listen. Which word do you hear?", q ? a : b, [q ? b : a], [`~<${a}> ${ia}, <${b}> ${ib}.`, h], { lyd: `{en:${q ? a : b}}`, lydtekst: q ? ia : ib, hint: h }); }],
  [(r, n) => { const v = r.trekk(vindu(MINP, n), 3); return PA("Match the word with its pronunciation.", [...v.map(x => [x[0], x[2]]), [v[0][1], v[0][3]]], v.map(x => `~<${x[0]}> ${x[2]}, <${x[1]}> ${x[3]}`), { hint: "θ is the th in think. ʃ is sh. A colon-like mark (ː) means that the vowel is long." }); }, "345"],
  [(r, n) => { const x = r.av(HOMO), q = r.sjanse(.5), [N, W] = MIDTR[x[0]]; return V(`How is the missing word pronounced? ¤ ${q ? x[1] : x[3]}`, q ? W : N, [q ? N : W], `~<${x[0]}> er et ${q ? "verb" : "substantiv"} her, og da ligger trykket på ${q ? "siste" : "første"} stavelse: **${q ? W : N}**.`, { hint: "Is the missing word a noun or a verb?" }); }, "345"]
], `
5? Which word is stressed if the speaker means "not Peter, but someone else"? ¤ I didn't say Peter took the money. | Peter | say | money | took || We stress the word we want to contrast. Stress another word, and the sentence means something else.
5F Which words rhyme with "though"? | go ; sew ; toe | cough ; through ; rough || The letters -ough can be pronounced in many ways: though, through, cough, rough, bought.
4F Which words rhyme with "bird"? | word ; heard ; third | beard ; board ; fired || Spelling is a poor guide: bird, word and heard have the same vowel sound.
4P Match the words that rhyme. | through = blue ; cough = off ; rough = stuff ; bought = court || Four words with -ough, four different vowel sounds (in British English "bought" and "court" rhyme).
`);
/* ============================================================ READING ============================================================ */
const LITT = eksbank({ simile: "a comparison that uses like or as", metaphor: "describing one thing as if it were another, without like or as", personification: "giving human qualities to things, animals or ideas", alliteration: "several words close together that begin with the same sound", hyperbole: "an exaggeration that nobody is meant to take literally", contrast: "placing opposites side by side", repetition: "using the same words again to make them stand out", foreshadowing: "a hint about something that will happen later" }, `
Her hands were as cold as ice. | simile | "as … as"
The classroom was a zoo. | metaphor | the room is called a zoo, with no "like"
The wind whispered through the trees. | personification | wind cannot whisper
I've told you a million times. | hyperbole | nobody has counted to a million
Silent snow settled slowly. | alliteration | s – s – s – s
He ran like a hunted animal. | simile | "like"
It was a small house for such a large silence. | contrast | small against large
Never again. Never again would she wait for him. | repetition | "never again" twice
The old car coughed and gave up. | personification | cars do not cough or give up
Her memory was a museum with the lights off. | metaphor | the memory is called a museum
My bag weighs a ton. | hyperbole | an exaggeration
The bright boats bobbed in the bay. | alliteration | b – b – b – b
As she locked the door, she did not notice that the window was still open. | foreshadowing | we suspect that the window will matter
Hope is a small light in a long corridor. | metaphor | hope is called a light
The city never sleeps. | personification | cities do not sleep
They were rich in money and poor in everything else. | contrast | rich against poor
We waited. We waited all night. We waited until the lamps went out. | repetition | "we waited" three times
The promise melted like snow in April. | simile | "like"
It would be the last time they all sat at the same table. | foreshadowing | it tells us that something will separate them
The moon hid its face behind a cloud. | personification | the moon has no face to hide
His words were knives. | metaphor | words are called knives
Outside, the children laughed; inside, nobody spoke. | contrast | laughter against silence
She nodded as a judge nods before the verdict. | simile | "as"
"Nothing ever happens here," he said, and lit the old stove. | foreshadowing | a line like this makes the reader expect that something will
`, { hva: "literary device", sort: "Sort the examples by device.", hint: "Is something compared, exaggerated, repeated, or treated like a person?" });
ferd({
  id: "e11-novelle", kap: "Reading", navn: "Reading short fiction", ikon: "“ ”", om: "Les korte noveller og tolk det som ikke står rett ut.", lang: true, rask: LITT.rask,
  hint: "Go back to the text and find the sentence that proves your answer.",
  forklar: () => [
    { t: "Å **analysere** er å forklare *hvordan* teksten gjør det den gjør. Å **tolke** er å si hva det betyr. Du trenger begge deler, og begge må ha bevis i teksten.", f: bokser([["Point", "<The narrator feels guilty.>", "bla"], ["Evidence", "<\"I still have the key,\" she says twice.>", "gronn"], ["Explanation", "<The repetition shows that she cannot let go of what she did.>", "lilla"]]) },
    { t: "Start med **fortelleren**. Hvem forteller, og hvor mye vet vedkommende? En jeg-forteller kan ta feil, eller holde noe tilbake.", f: tab([["Forteller", "Kjennetegn"], ["<first-person>", "<I, we>: vi ser alt med én persons øyne"], ["<third-person limited>", "<he, she, they>: vi følger tankene til én person"], ["<omniscient>", "fortelleren vet hva alle tenker"]]) },
    { t: "Se etter det som **gjentas**, og ting som får mye plass. En nøkkel, en frakk eller et vindu kan være et **symbol**: noe konkret som står for en idé." },
    { t: "Vanlig feil: å gjenfortelle handlingen. Læreren har lest novellen. Skriv om *virkningen* i stedet.", f: feilrett([["Then she goes home and then she finds the letter.", "The letter is mentioned only once, so the reader has to guess what it said."]]) }
  ],
  tekster: tekster(`
# The Last Bus
The last bus left Harwood at ten past eleven, and Dara was always on it. She cleaned offices on the fourth floor of a glass building where nobody knew her name.

The driver was a tall man with grey hair. For two years they had nodded to each other, and that was all.

One night in January the bus stopped in the middle of the bridge. The engine coughed and died. Snow fell on the windscreen, and the driver put on a thick coat.

"Half an hour," he said. "They're sending another one."

Dara was the only passenger. She looked at her bag. There was a flask in it, still half full.

"I've got tea," she said. It was the first thing she had ever said to him.

He turned round slowly, as if he had heard music. "I've got biscuits," he said.

When the new bus finally came, its lights sweeping over the snow, neither of them stood up at once.
:? When does the story take place? | on a winter night | early on a spring morning | on a summer evening | in the middle of the day || "One night in January", and it is snowing.
:? What do we learn about Dara's job? | She is invisible to the people she works for. | She is a manager who works far too much. | She has only just started, and she is still learning the job. | She repairs the buses that go to Harwood. || She cleans offices "where nobody knew her name".
:? Why does the author write that the driver turned "as if he had heard music"? | to show how much her few words meant to him | to tell us that there was a radio on the bus | to show that he was annoyed | to explain why the bus had stopped || It is a simile. Her voice is something rare and pleasant to him.
:? What does the last sentence suggest? | They would have liked to stay and talk. | They are afraid to walk through the snow. | They have not noticed that the new bus is there. | They are angry because it took so long. || Nobody says it, but they do not stand up "at once".
:F Which themes fit the story? | loneliness ; small acts of kindness | the love of technology ; revenge || Two people who meet every day without speaking finally share tea and biscuits.
:M Find the sentence that gives the engine a human quality. | One night in January the bus stopped in the middle of the bridge. / The engine coughed and died. / Snow fell on the windscreen, and the driver put on a thick coat. | 1 || Engines do not cough or die. This is personification.
# The Key
I still have the key. It hangs on a nail beside the back door, between the dog's lead and my father's old cap.

The house it belongs to was sold nine years ago. A family with three boys lives there now. They have painted the fence blue. I know this because I sometimes take the long way home.

My sister says I should throw the key away. "They'll have changed the locks," she says. Of course they have. I would have, too.

Last Sunday one of the boys was sitting on the wall where I used to sit. He was peeling an orange and dropping the skin into the flowerbed. My mother's flowerbed.

"Are you lost?" he asked.

I looked at the blue fence, the new curtains, the apple tree that nobody had cut down.

"No," I said. "I know exactly where I am."

I walked home the short way. The key was still on its nail. I moved it to a drawer.
:? Who tells the story? | a first-person narrator who used to live in the house | the boy on the wall | a narrator outside the story who knows what everybody thinks | the narrator's sister || "I still have the key": the narrator is "I".
:? What does the key most likely symbolise? | a tie to the past | wealth | a secret crime | the sister's anger || The key no longer opens anything, but the narrator keeps it.
:? Why does the narrator "sometimes take the long way home"? | in order to pass the old house | because the short road is closed | to walk the dog | to visit the sister || "I know this because I sometimes take the long way home."
:? What does it mean that the key is moved to a drawer? | The narrator is beginning to let go, but not completely. | The narrator is hiding the key in order to break in. | The narrator has decided to give it back to the new family. | The narrator no longer remembers what it is for. || The key is no longer on display, but it is not thrown away either.
:M Which sentence shows that the garden still belongs to the narrator's own family, in the narrator's mind? | A family with three boys lives there now. / They have painted the fence blue. / My mother's flowerbed. | 2 || The short fragment corrects the sentence before it. For the narrator it is still the mother's flowerbed.
:F What has changed since the narrator lived there? | the colour of the fence ; the curtains | the apple tree ; the wall || "the blue fence, the new curtains, the apple tree that nobody had cut down".
# Translating
The man at the bank had very clean hands. He folded them on the desk and spoke to me, not to my mother.

"Tell her that the application has been refused," he said.

I was eleven. I knew the word *refused*. I had learned it at the dentist's, at the school office and at the council. I had a whole collection of words that other children in my class had never needed.

My mother was wearing her good coat. She looked at me and waited.

"He says they need a little more time," I told her in our language.

She smiled at the man. "Thank you," she said in English. She had practised it on the bus.

He looked at her, and then at me, and I saw that he understood what I had done. For a moment I thought he would say something. Instead he opened a drawer, took out a form and pushed it across the desk.

"There is another way to apply," he said, slowly this time, and to both of us.
:? Why does the man speak to the child and not to the mother? | He assumes that the mother does not understand English. | It is the child, not the mother, who has applied for the loan. | The mother has asked him not to speak directly to her. | He has known the child for many years, but not the mother. || The child is translating. The man treats the mother as if she were not there.
:? What does the child do? | hides the bad news from the mother | translates every word exactly as it was said | refuses to translate | asks the man for more time || "He says they need a little more time" is not what he said.
:? What does the "whole collection of words" tell us about the child? | The child has had to deal with adult problems early. | The child loves reading dictionaries. | The child is much better at school than everyone else. | The child collects stamps and words. || The words come from the dentist, the school office and the council: places where the child has had to translate.
:? How does the man change at the end? | He starts to treat the mother as a person. | He becomes angry because the child has lied. | He decides to give them the money after all. | He pretends that he has not noticed anything. || He speaks "slowly this time, and to both of us".
:M Which sentence shows that the visit was important to the mother? | The man at the bank had very clean hands. / My mother was wearing her good coat. / He folded them on the desk and spoke to me. | 1 || She has dressed up. She has also practised her "Thank you" on the bus.
:? What is the main theme of the text? | growing up between two languages | how to apply for a loan | the danger of telling lies | the importance of clean hands || The child stands between the mother and society, and carries a responsibility too big for an eleven-year-old.
# Two Minutes
Let me be clear about one thing. I was only gone for two minutes.

I went into the kitchen to answer the phone. The baby was asleep on the blanket, the garden gate was closed, and Mrs Pell's cat was sitting on the wall as usual. I remember all of this perfectly.

It was my sister on the phone. She talked about the wedding, the flowers and the price of the band. I may have put the kettle on. I may have looked for a pen, because she wanted me to write down a number. The clock on the oven has been wrong since Easter.

When I came out again, the sun had moved to the other side of the lawn.

The blanket was empty.

I want you to write that down, too: he was found within the hour, laughing, under the hedge, with a daisy in each hand. Nothing happened. Everybody makes such a fuss.

Two minutes. Three at the most.
:? What makes the narrator unreliable? | Details in the story show that much more time has passed. | The narrator admits that the whole story is a lie. | The narrator was a small child when it happened. | The narrator was not there and has only heard about it later. || The sun has moved across the lawn, and the clock has been wrong since Easter.
:M Which sentence reveals that the narrator was away for a long time? | It was my sister on the phone. / The garden gate was closed. / The sun had moved to the other side of the lawn. | 2 || The sun does not cross a lawn in two minutes.
:? Who is the narrator probably speaking to? | someone who is writing a report | the sister who rang about the wedding | the baby, many years later | Mrs Pell, who owns the cat || "I want you to write that down, too".
:? What is the effect of repeating "two minutes"? | It sounds as if the narrator is trying to convince himself or herself. | It proves beyond doubt that the narrator's claim about the time is correct. | It makes the text funny and light-hearted from beginning to end. | It shows that the clock on the oven works after all. || When someone repeats a claim nobody has questioned, we begin to doubt it.
:? What does "I may have put the kettle on" suggest? | The narrator did more than answer the phone. | The narrator has never liked drinking tea. | The narrator was not in the kitchen at all. | The narrator wanted to surprise the sister. || "May have" is a careful half-confession: one more thing that took time.
:F Which words describe the narrator's tone? | defensive ; impatient | grateful ; dreamy || "Let me be clear", "Everybody makes such a fuss".
# The Lighthouse Exam
Every Thursday, Mr Quill rowed out to the lighthouse to give Tamsin her lesson. She was fourteen and had lived on the rock since she was four.

"What is a city?" he asked, his pencil ready.

"A place where people do not know who is coming to dinner," said Tamsin.

He wrote something in his notebook. "And a forest?"

"A lot of masts," she said, "that never go anywhere."

Mr Quill looked out of the narrow window. He had been teaching for thirty years in three towns. He had given marks for spelling, for sums and for sitting still.

"The examiners will want you to say that a forest is a large area covered with trees," he said.

"I know," said Tamsin. "I've read the book. But that's what it *is*. You asked me what I think."

He had not, in fact, asked her that. He looked at the question on his paper for a long time. Then he turned the pencil round and used the other end.
:? Where does the story take place? | on a small island with a lighthouse | in a city school with narrow windows | in a village close to a forest | on board a ship far out at sea || "rowed out to the lighthouse", "had lived on the rock".
:? What does Tamsin compare a forest to? | the masts of ships | people at dinner | a large book | a city || "A lot of masts that never go anywhere": she uses the world she knows.
:? What does Mr Quill do in the last sentence? | He rubs out the question. | He breaks the pencil. | He writes down a bad mark. | He gives the pencil to Tamsin. || The other end of a pencil is often a rubber. The gesture tells us that he has changed his mind.
:? What does the text seem to criticise? | education that only rewards standard answers | teachers who refuse to use any kind of new technology | parents who live far away from the city | children who read more books than others || He has "given marks for spelling, for sums and for sitting still", but never for thinking.
:? How does Tamsin's description of a city characterise it? | as a place where people are strangers | as a place where the food is good | as a place that is full of ships | as a place where everyone is safe || "A place where people do not know who is coming to dinner."
:M Which sentence tells us most about what Mr Quill has valued as a teacher? | He wrote something in his notebook. / He had given marks for spelling, for sums and for sitting still. / Mr Quill looked out of the narrow window. | 1 || The list ends with "sitting still", which is hardly knowledge at all.
# Fair Trade
The stall stood at the corner where the tourists turned left for the beach. Amara sold bracelets made of glass beads. She had made some of them herself.

"How much?" asked a woman in a white hat.

"Six pounds, madam."

"I'll give you two."

Amara looked at the hat. She had seen the same one in the hotel shop for forty-five.

"The red ones take an hour," she said. "The blue ones take two, because the beads are smaller."

"It's not about the money," the woman explained to her husband in a loud, friendly voice. "They expect you to haggle. It's part of the culture."

Amara wrapped the blue bracelet carefully in newspaper and put it back under the table.

"Two pounds," she said, and pointed at the hat. "For that."

The husband laughed first. It took the woman a little longer.
:? Why does Amara mention how long the bracelets take to make? | to show that the price is fair | to boast about her speed | because the woman asked her | to make the woman hurry up and decide || She answers an unfair offer with facts about the work.
:? What does the woman's explanation to her husband reveal? | She talks about Amara as if she could not understand. | She has lived in the country long enough to know it well. | She admires the work that Amara has done. | She is worried that they have spent too much money. || "They expect you to haggle", said loudly in front of Amara.
:? What is Amara's point when she offers two pounds for the hat? | to let the woman feel what her own offer was like | to get hold of a hat she has wanted for a long time | to show the husband that his wife is dishonest | to finish early and close the stall || She turns the situation round. The hat cost forty-five.
:? What kind of irony do we find in "It's not about the money"? | The woman can afford the price, but still refuses to pay it. | The woman has forgotten to bring any money at all. | The bracelets are free, but the woman insists on paying. | Amara has plenty of money and does not need more. || Someone with a hat worth forty-five pounds is arguing about four.
:M In which sentence does Amara end the discussion about the bracelet without saying a word? | Amara looked at the hat. / Amara wrapped the blue bracelet carefully in newspaper and put it back under the table. / The husband laughed first. | 1 || She puts the goods away: it is no longer for sale.
:F What does the last line suggest about the woman? | She did not understand the joke at once. ; She may have begun to see herself from the outside. | She had already left. ; She bought the bracelet. || "It took the woman a little longer."
# The Portrait
They hung the portrait of the founder in the hall on a Monday, and by Friday it had begun to look at us.

That was how Ruth put it. Ruth worked in accounts and was not known for her imagination. "He follows me to the copier," she said. We laughed, but we began to take the back stairs.

In the second week the founder seemed to be frowning. Coffee breaks grew shorter. Somebody apologised to the wall. In the third week Mr Dunn from the third floor resigned, although he had only four years left until his pension, and no one asked him why.

The managers were delighted. Production had risen by eleven per cent.

In the fourth week a cleaner took the picture down to dust the frame. She turned it round and leaned it against the wall, with its face to the paint. On the back, in small print, it said: *Actor. Stock photo no. 2207.*

She showed it to all of us, one by one.

Even so, when she hung it up again, nobody took the front stairs.
:? What is the "founder" in the portrait, really? | an actor in a stock photo | the grandfather of Mr Dunn | the man who started the firm | a painting of the cleaner || "Actor. Stock photo no. 2207."
:? What is the effect of the portrait on the employees? | They behave as if they were being watched. | They become more creative and friendly. | They start to come late and leave early in the afternoon. | They ask the managers for higher wages. || They take the back stairs and shorten their breaks, although nobody has told them to.
:? What does the ending suggest? | Fear can stay even when we know that it has no real cause. | Once people know the truth, they always become free. | The cleaner had probably invented the text on the back herself. | People soon get tired of looking at the same picture. || They have seen the proof, and "even so" they avoid the picture.
:? Which word best describes the tone of the text? | satirical | romantic | celebratory | neutral, like a news report || The author makes fun of a workplace that runs on fear: "Somebody apologised to the wall."
:M Which sentence shows that the managers benefited from the fear? | Coffee breaks grew shorter. / Production had risen by eleven per cent. / Ruth worked in accounts. | 1 || The number explains why the managers "were delighted".
:? Why does the author tell us that Ruth "was not known for her imagination"? | It makes her strange claim more convincing. | It shows that she is lying. | It explains why she prefers to work with numbers. | It shows that the narrator dislikes her. || If even the least imaginative person feels watched, the feeling must be strong.
# Harbour Lights
My grandmother speaks of the boat as if it had been a person. "She was stubborn," she says. "She did not want to leave Kingston, and she did not want to arrive in England."

It was 1958. My grandmother had a grip, a hat and a letter of recommendation from a nurse. In the photograph she is the only one who is not looking at the camera. She is looking at the chimneys.

"I thought they were all factories," she says. "So many factories! I thought, there will be work for everyone. Then I saw the washing outside, and I understood that they were houses."

When she tells the story to visitors, she laughs here, and they laugh with her.

When she tells it to me, she goes on. She tells me about the cards in the windows, and what was written on the cards, and how she walked from door to door with her hat on until it was dark.

"Did you ever want to go back?" I asked her once.

She thought about it. "Every day," she said, "for the first forty years."
:? Why did the grandmother think that the houses were factories? | They had chimneys, which she connected with industry. | They were much larger than any house she had seen. | A nurse had told her so in the letter she was carrying. | There was no washing hanging outside them. || In Jamaica ordinary homes did not need chimneys for coal fires.
:? What does the text suggest was written on the cards in the windows? | that people like her were not wanted as tenants | what a room would have cost in Jamaica | the way to the hospital where she would work | friendly greetings to people who had just arrived || She had to walk "from door to door … until it was dark". In the 1950s many landlords openly refused Black tenants.
:? Why does she tell two versions of the story? | She gives visitors the funny part and her grandchild the whole truth. | She has forgotten most of what happened and has to guess the rest. | She wants the visitors to feel guilty and leave as soon as possible. | She made up the first version in order to seem younger than she is. || "When she tells it to me, she goes on."
:? What device is used when she says that the boat "was stubborn"? | personification | alliteration | simile | foreshadowing || The boat gets a human quality, and it mirrors her own mixed feelings.
:? How should we understand "Every day, for the first forty years"? | as humour with real pain in it | as proof that she cannot count | as a promise to go back | as a complaint about the food || The answer sounds like a joke, but it says that she longed for home for most of her life.
:F Which historical background is relevant to the story? | migration from the Caribbean to Britain after 1945 ; discrimination in housing | the American Civil War ; the Irish famine || The people who came between 1948 and the early 1970s are often called the Windrush generation, after a ship that arrived in 1948.
`)
}, [[LITT.hvilken, "123"], [LITT.finn, "234"], [LITT.sorter, "345"], [LITT.par, "345"]]);
/* ---------- Dikt og sanger ---------- */
const DIKT = eksbank({ stanza: "a group of lines in a poem, like a paragraph in prose", rhyme: "words that end with the same sound", refrain: "a line or a group of lines that comes back, as in the chorus of a song", imagery: "words that make us see, hear, smell, taste or feel something", rhythm: "the pattern of strong and weak beats", enjambment: "a sentence that runs on from one line to the next without a pause", speaker: "the voice we hear in the poem, which is not necessarily the poet", "free verse": "poetry without a regular rhyme or rhythm" }, `
"night / light", "stone / bone" | rhyme | the words end with the same sound
Four lines, then an empty line, then four new lines | stanza | each group of lines is one unit
"Come home, come home" is sung after every verse | refrain | the line comes back
"The kitchen smelled of burnt sugar and wet wool" | imagery | we can almost smell it
"da-DUM da-DUM da-DUM da-DUM" | rhythm | weak and strong beats take turns
"I had not thought / of you until the rain" | enjambment | the sentence crosses the line break
The poem is written by an old man, but the voice is that of a soldier of nineteen | speaker | the "I" in the poem is a role
The lines have different lengths and nothing rhymes | free verse | there is no fixed pattern
The chorus of a pop song | refrain | it returns between the verses
"Cold steel sky, gulls like torn paper" | imagery | we see the picture
"We carried what we / could, and left the rest" | enjambment | there is no pause after "we"
An "I" who turns out to be a river | speaker | a poem can speak with any voice
"The grass, / the gate, / the sound of someone leaving." No rhyme, no regular beat | free verse | the poet decides where each line breaks
A poem made up of three blocks of six lines | stanza | three stanzas
`, { hva: "term", spm: "Which term fits this example?", sort: "Sort the examples.", hint: "Is it about sound, about form, or about what we see?" });
ferd({
  id: "e11-dikt", kap: "Reading", navn: "Poems and lyrics", ikon: "/ /", om: "Dikt og sangtekster: stemme, bilder, rytme og budskap.", lang: true, andel: .3, rask: DIKT.rask,
  hint: "Read the lines aloud once more. Which words stand out?",
  forklar: () => [
    { t: "Les et dikt **tre ganger**: først for lyden, så for bildene, så for meningen. Du trenger ikke forstå alt med en gang.", f: bokser([["1 Lyd", "Rim, rytme, gjentakelser", "bla"], ["2 Bilder", "Hva ser, hører og lukter vi?", "gronn"], ["3 Mening", "Hvem snakker, til hvem, og hva står på spill?", "lilla"]]) },
    { t: "Stemmen i diktet kalles <the speaker>. Den er ikke nødvendigvis dikteren, akkurat som en sanger kan spille en rolle.", f: ark("I keep the light on in the hall¶for someone who has lost the key,¶and tell myself, each time I hear¶the lift go by, it might be me.", "The speaker") },
    { t: "**Linjeskiftet** er et virkemiddel. Det siste ordet på linjen får ekstra tyngde, og en setning som løper videre, skaper driv.", f: ark("We did not say that we were / **leaving**. We said / we would be back.") },
    { t: "I sanger har **refrenget** en egen jobb: Det samler budskapet og kommer tilbake. Endrer teksten seg litt siste gang, er det nesten alltid viktig.", f: linjer([["Verse 1–2:", ["You can find me here", "bla", "refreng"]], ["Til slutt:", ["You could have found me here", "rod", "ett ord er endret"]]]) }
  ],
  tekster: tekster(`
# Night Shift
The city sleeps with one eye open.
I drive its buses through the rain.
The traffic lights go red for no one,
and green for no one, once again.

A boy gets on with someone's flowers.
A nurse gets off without a word.
I know them all, and none of them.
I am the bell that no one heard.

But when the baker lifts his shutters
and warm light spills across the street,
I think: tonight I carried morning
through every stop, in this worn seat.
:? What is the speaker's job? | driving a bus at night | working as a nurse | baking bread | repairing traffic lights || "I drive its buses through the rain."
:? Which device is used in the first line? | personification | simile | alliteration | hyperbole || The city sleeps and has an eye: human qualities.
:? "I am the bell that no one heard." What does the metaphor express? | The speaker feels overlooked. | The speaker is too noisy. | The bus has a broken bell. | The speaker is proud and famous. || Nobody notices the person who makes the city work at night.
:? What change takes place in the last stanza? | from loneliness to a sense of purpose | from joy to deep despair | from morning to evening | from the bus to the bakery kitchen || "But" marks the turn. The speaker has "carried morning" to the town.
:F Which words rhyme? | rain – again ; word – heard ; street – seat | open – one ; flowers – them || Lines two and four rhyme in every stanza.
:M Which line shows a paradox, something that seems impossible but still makes sense? | I drive its buses through the rain. / I know them all, and none of them. / A boy gets on with someone's flowers. | 1 || The speaker recognises the faces but does not know who the people are.
# Map of My Mouth
My grandfather's word for *snow* has gone.
I looked for it in the car, in the shower,
under my tongue.

My mother remembers the word for *spoon*.
She says it to the drawer.

At school they gave me new words,
clean ones, in rows.
I was good at them. I got stars.

Now I am asked where I am from
and I open my mouth
and it is a house
with the lights on
and nobody home.
:? What has the speaker lost? | words in the family's language | a map of the old country | the key to the family's house | the memory of the first school || The word for snow "has gone".
:? What form does the poem have? | free verse | a sonnet | a ballad with a refrain | regular rhyming couplets || There is no rhyme and no regular rhythm, and the stanzas have different lengths.
:? What does "clean ones, in rows" suggest about the school's language? | It was orderly, but had no personal history. | It was impolite and had to be corrected. | It was written on the classroom floor. | It was easier because it was the family's own. || The new words have no memories attached to them.
:? What does the image in the last stanza mean? | The speaker has words, but something inside is missing. | The speaker has forgotten to turn off the lights at home. | The speaker's family has moved to a much larger house. | The speaker refuses to answer questions about the past. || The lights are on (the words work), but nobody is home (the roots are gone).
:? What is the main theme? | losing a language and a part of your identity | learning to cook with your mother | being unhappy with your marks at school | travelling with a map and getting lost || Grandfather, mother and speaker: each generation has fewer words left.
:? Why is the mother's act of saying the word "to the drawer" so sad? | She has nobody to say it to. | She has lost the spoon. | She is talking in her sleep. | She does not like the word. || A language needs someone who answers.
# Rent (song lyrics)
Monday I mop and Tuesday I fry,
Wednesday I smile as the hours go by.
Thursday the landlord is back at the door.
He says, "It's a little bit more."

*A little bit more, a little bit more,
a little bit less than I had before.*

They painted the station, they planted a tree,
they opened a shop that sells nothing but tea.
The neighbours are leaving, the neighbours are new.
My rent has a wonderful view.

*A little bit more, a little bit more,
a little bit less than I had before.*

Friday I pack up the pans and the bed.
"It's nice what they've done with the place," someone said.
:? What is the song about? | People who are pushed out when their area becomes popular. | A landlord who wants to make friends with his tenants. | A shop owner who dreams of selling more kinds of tea. | A worker who gets a new and better job every day of the week. || The area is smartened up, the rent rises, and the speaker has to move. This is called gentrification.
:? What is the italic part called in a song? | the chorus | the bridge | the title | the verse || It returns between the verses with the same words. In poetry we call it a refrain.
:? "My rent has a wonderful view." What makes the line ironic? | It is the rent that has become impressive, not the flat. | The flat has no windows, so there is no view at all. | The landlord has promised to lower the rent. | The speaker actually loves paying the rent. || The rent is so high that it has a "view", like an expensive flat.
:? What is the effect of listing the days of the week? | It shows how work fills the speaker's whole life. | It tells the listener exactly when the song was written. | It shows that the speaker is learning the days. | It makes the working week sound like a holiday. || Day after day of work, and still the money is not enough.
:? Why is the last line so bitter? | Someone praises the area while the speaker has to leave. | Someone offers to help with the move, but the speaker says no. | Someone has painted the station in the wrong colour. | Someone has stolen the pans and the bed. || The improvement is "nice" only for those who can afford to stay.
:F Which features make this text work well as a song? | a chorus that returns ; a regular rhythm ; rhyming pairs of lines | long footnotes ; technical terms || Repetition, rhythm and rhyme make words easy to sing and remember.
# Instructions for Leaving
Take the photographs, not the frames.
Take the coat that is too warm for today.
Take the key, though the door may be gone.

Do not wash the cup.
Someone should know
that this was a morning like any other.

Teach the children the name of the street
as if it were a prayer.

Tell the dog you will be back.
Say it in a normal voice.
:? Which form of the verb does the poem use most? | the imperative | the past tense | the passive | the future || Take, do not wash, teach, tell, say: orders, like a real list of instructions.
:? What situation does the poem most likely describe? | people who have to flee from their home | a family going on a summer holiday | somebody who is moving to a bigger house | a person who is tidying up after a party || They take a warm coat and a key, and the door may soon be gone.
:? What does "the door may be gone" imply? | The house may be destroyed. | The door is being repaired. | The family has sold the door. | Nobody can find the way. || It is said very quietly, and that makes it stronger.
:? Why should they speak to the dog "in a normal voice"? | because it is a lie that must not be noticed | because dogs only understand quiet voices | because the neighbours are asleep next door | because they really will be back the same evening || Saying it normally is the hardest instruction on the list.
:? What is the effect of the simple, practical language? | It makes the fear underneath even stronger. | It shows that the situation is not serious. | It makes the poem sound like a joke. | It shows that the speaker is a small child. || The poem never uses the word "war" or "fear". The reader has to fill it in.
:M Which line contains a simile? | Take the photographs, not the frames. / as if it were a prayer. / Tell the dog you will be back. | 1 || "As if" compares the name of the street with a prayer.
# The Statue
They cast him pointing at the sea
as if he owned the tide.
A plaque explains his bravery,
and what he built, and when he died.

It does not say who dug the stone,
or who was sold to pay for it.
The gulls, who have opinions of their own,
have made their comments where they sit.

And children climb the horse, and laugh,
and somebody has knitted him a scarf.
The tide comes in. It does not ask
whose hand it was, or what the plaque has said.
:? What does the plaque leave out? | where his money came from | that he was a brave man | in which year the man died | what the man built in the town || "It does not say … who was sold to pay for it."
:? What does "as if he owned the tide" say about the man? | He believed that he had power over everything. | He was a fisherman who loved the sea. | He was afraid of drowning in the sea. | He gave the sea to the people of the town. || The simile makes his pride look ridiculous: nobody owns the tide.
:? What is meant by the gulls' "comments"? | bird droppings on the statue | the cries of the birds | signs put up by the council | the scarf that someone has knitted || A humorous way of saying that nature shows no respect for power.
:? Which debate is the poem related to? | whether to keep statues of people linked to slavery | whether seagulls ought to be protected in our cities | whether children should be allowed to climb on statues | whether the town needs a better harbour || Such debates have been held in Britain, the USA and South Africa, among other places.
:? What does the tide represent in the last lines? | time, which does not care about human glory | the danger of building too close to the sea | the man's love for the ocean and his ship | the anger of the people who live in the town || The sea was there before him and will be there after the plaque is gone.
:? What is the tone of the poem? | critical, with dry humour | full of admiration | frightened | solemn and religious || The scarf and the gulls make us smile, but the second stanza is serious.
# Signal
You are typing. Three small dots
rise and fall like something breathing.
I have loved you for eleven seconds
harder than I have loved you all year.

You have stopped typing.

The tree outside does what it does.
Somewhere a kettle. Somewhere a door.

You are typing.
:? What are the "three small dots"? | the sign that somebody is writing a message | three birds in the tree outside | the full stops at the end of the poem | lights on a boat far away || In many messaging apps, dots show that the other person is typing.
:? What does the simile "like something breathing" do? | It makes the contact between them feel alive. | It shows that the speaker has trouble with breathing. | It tells us that there is an animal in the room. | It explains to the reader how a telephone works. || The dots become a sign of life.
:? What is the effect of the line that stands alone? | We feel the silence and the disappointment. | We understand that the poem is a letter. | We learn that the phone is broken. | We see that the speaker has fallen asleep. || The empty space around the line becomes the empty screen.
:? Why does the poem mention the tree, the kettle and the door? | to show that the world goes on as usual | to tell us where the other person lives | to explain why the message never arrives | to describe a perfect home in the country || Ordinary sounds become very clear when you are waiting.
:? How does the poem end? | with hope, but without an answer | with a definite no | with a quarrel | with a meeting at the door || "You are typing." We never find out what the message says.
:M Which line contains hyperbole or a deliberate paradox about time? | You are typing. Three small dots / I have loved you for eleven seconds harder than I have loved you all year. / Somewhere a kettle. Somewhere a door. | 1 || Eleven seconds against a whole year: waiting makes the feeling stronger.
# What the Mountain Said
You came with ropes and a flag.
You came with a camera for the flag.
You said you had beaten me.

I have been rain. I have been the floor of a sea.
I was here before the word for *here*.

You were on my shoulder for nine minutes.
I did not notice.
:? Who is the speaker in the poem? | a mountain | a climber | a photographer | the sea || The mountain speaks to the climbers: "You said you had beaten me."
:? What does the poem say about humans? | We overestimate our own importance. | We should climb more mountains. | We take too few photographs. | We are stronger than nature. || Nine minutes against millions of years, and the mountain "did not notice".
:? What does the detail "a camera for the flag" suggest? | The climbers want others to see what they have done. | The climbers have forgotten to bring the flag. | The climbers are making a film about geology. | The climbers want to protect the mountain. || The picture of the victory seems just as important as the climb.
:? "I have been the floor of a sea." What does this refer to? | Many mountains are made of rock that once lay under water. | The mountain is dreaming about a holiday by the sea. | The climbers had to swim to reach the mountain. | The mountain will fall into the sea in nine minutes. || Marine fossils have been found high up in the Himalayas, for instance.
:? Which device is "I have been … I have been …"? | repetition | rhyme | simile | alliteration || The repeated beginning gives the lines weight. It is also called anaphora.
:F Which pairs show contrast in the poem? | nine minutes – before the word for "here" ; "beaten me" – "did not notice" | ropes – flag ; rain – sea || The contrast in time and in importance carries the message.
# Second Language
In my first language I am quick.
I am the one who makes them laugh.
I interrupt. I am my father's joke
about the priest and the goat.

In this one I am polite.
I say *lovely* and *not at all*.
I nod at the ends of things.
They tell each other I am shy.

I would like you to meet her some time,
the other one.
She is on her way. She is late, as always.
She is telling the taxi driver everything.
:? What is the poem about? | how a new language can change who you seem to be | how difficult it is to find a taxi in a foreign city | why jokes about priests should not be told | a woman who is waiting for her sister || The speaker is quick and funny in one language, polite and quiet in the other.
:? Who is "the other one"? | the speaker in her first language | a friend of hers who is always late | the daughter of the taxi driver | the speaker's mother, who is on her way || "I would like you to meet her": she speaks of herself as if she were another person.
:? What do *lovely* and *not at all* illustrate? | polite phrases that hide the person behind them | words that the speaker has never understood | insults that the others use about her | words that exist in her first language as well || She uses standard phrases, because they never go wrong.
:? What does the last line show? | that the other self talks freely | that the taxi driver is a relative | that the speaker has missed her flight | that the speaker is afraid of strangers || "Telling the taxi driver everything" is the opposite of nodding "at the ends of things".
:? Which device carries the whole poem? | contrast between two versions of the same person | a regular rhyme that links every second line | a long comparison between a priest and a goat | exaggeration of how much a taxi costs || Stanza one and stanza two mirror each other.
:M Which line shows that people misunderstand the speaker? | In my first language I am quick. / They tell each other I am shy. / I would like you to meet her some time, | 1 || They believe that a lack of words is a lack of confidence.
`)
}, [[DIKT.hvilken, "123"], [DIKT.par, "234"], [DIKT.defPar, "12345"], [DIKT.def, "345"], [DIKT.sorter, "45"]]);
/* ---------- Sakprosa: to tekster om samme emne ---------- */
const HENS = eksbank({ inform: "to give facts and explain", persuade: "to make the reader agree or do something", entertain: "to amuse the reader or tell a good story", reflect: "to think aloud about an experience or an idea" }, `
The museum was founded in 1882 and has about 40,000 objects. | inform | neutral facts and numbers
Sign the petition today, before it is too late! | persuade | an appeal that wants you to act
My first attempt at baking bread could have been used to build a garage. | entertain | humour and exaggeration
Looking back, I wonder whether I moved to find something or to avoid something. | reflect | the writer explores a personal question
Trains leave every twenty minutes from platform two. | inform | practical information
No decent society can accept that children go to bed hungry. | persuade | strong value words
It took three grown men and a garden hose to get the hedgehog out of the piano. | entertain | an absurd situation told for fun
Perhaps silence is not the opposite of conversation, but a part of it. | reflect | "perhaps": a thought, not a claim
The study followed 1,200 pupils over a period of five years. | inform | facts about a study
Vote for a town that puts people before parking spaces. | persuade | a slogan with an imperative
My uncle drives as if the road had personally insulted him. | entertain | a comic simile
I used to think that growing up meant having answers. | reflect | personal experience and a change of mind
Whales communicate with sounds that can travel for many kilometres. | inform | explains a fact
Ask yourself: would you accept this if it were your own child? | persuade | a rhetorical question that appeals to feelings
`, { hva: "purpose", spm: "What is the main purpose of this sentence?", sort: "Sort the sentences by purpose.", hint: "What does the writer want from the reader: to know, to act, to laugh, or to think?" });
ferd({
  id: "e11-sakprosa", kap: "Reading", navn: "Compare non-fiction", ikon: "A|B", om: "To tekster om samme sak: hensikt, kilder, ordvalg og troverdighet.", lang: true, andel: .25,
  hint: "Compare what the texts say, and how they say it.",
  forklar: () => [
    { t: "To tekster om samme sak kan være **sanne begge to** og likevel gi helt ulikt inntrykk. Forskjellen ligger i hva som er tatt med, hva som er utelatt, og hvilke ord som er valgt.", f: spalter([["Text A", "bla", ["<Protesters filled the square.>"]], ["Text B", "rod", ["<A mob occupied the square.>"]]]) },
    { t: "Spør om hver tekst: **Hvem** har skrevet den? **Hvorfor**? **Når**? Og hvor har de opplysningene fra?", f: tab([["Spørsmål", "Hva du ser etter"], ["<Who?>", "navn, fagkunnskap, organisasjon"], ["<Why?>", "informere, overbevise, selge"], ["<When?>", "dato, er tallene ferske?"], ["<How do they know?>", "navngitte kilder, lenker, metode"]]) },
    { t: "En tekst med en klar mening er ikke ubrukelig. Den er en god kilde til **hva noen mener**, men en svakere kilde til hva som er sant.", f: bokser([["Meningstekst", "Bruk den som eksempel på et standpunkt.", "oransje"], ["Rapport, fagartikkel", "Bruk den til fakta, men sjekk metode og dato.", "gronn"]]) },
    { t: "Vanlig feil: å tro at teksten med **flest tall** er mest pålitelig. Spør alltid: Prosent av hva? Hvem talte?" }
  ],
  tekster: tekster(`
# The Four-Day Week
**Text A: news article**

Thirty companies in the region have tested a four-day working week for six months. According to a report published on Tuesday by the local university, sick leave fell in twenty-two of the companies, while production was unchanged in most of them. Four companies left the project early. "The results are promising, but the sample is small," says Professor Helen Adeyemi, who led the study.

**Text B: blog post**

Friday off, every single week! I have been part of the four-day trial since spring, and I will never go back. I sleep better, I see more of my kids, and my boss says that we get just as much done. Every company in the country should do this tomorrow. If your employer says no, ask yourself what they are really afraid of.
:? Which text is mainly written to inform? | Text A | Text B | both of them | neither of them || Text A reports results, gives numbers and quotes an expert. Text B wants to convince.
:? What does Text A tell us that Text B leaves out? | that some companies left the project | that sleep can improve | that people had Fridays off | that the trial has gone on since the spring || "Four companies left the project early." It is an important piece of the picture.
:? Why does Professor Adeyemi mention that "the sample is small"? | It means that we should be careful about general conclusions. | It means that the study contains several mistakes and must be done again. | It means that the companies in the study were lying. | It means that the working week should be even shorter. || Thirty companies in one region do not tell us how it would go everywhere.
:F Which features make Text B persuasive? | personal experience ; a strong recommendation ; a suggestive question at the end | references to a published report ; an interview with an expert || Text B appeals to feelings and speaks directly to the reader.
:? How can Text B be used in an essay about the topic? | as an example of how an employee experiences the trial | as proof that production does not fall | as a reliable source for how many companies took part in it | as a neutral summary of the research || One person's experience is real, but it cannot prove what happens in general.
:M Which sentence in Text B is the clearest generalisation? | I have been part of the four-day trial since spring. / I sleep better, I see more of my kids. / Every company in the country should do this tomorrow. | 2 || From one person's experience to "every company in the country".
# Library or Luxury Flats?
**Text A: press release from Brightstone Homes**

Brightstone Homes is proud to present The Reading Rooms, a unique opportunity to live in one of the town's most loved buildings. The former library will be carefully transformed into twenty-four exclusive apartments. The project will create jobs and bring new life to a tired corner of the town centre.

**Text B: letter to the editor**

The library on Mill Street is not "former". It is open today, and it was full when I was there on Saturday. It is the only warm, dry place in the centre where you can sit down without buying something. The council says that it costs too much to run. It costs about as much per year as the new roundabout. I know which of them taught me to read.
Joan Whitlock, retired bus driver
:? What does the word "former" in Text A suggest? | that the library has already closed | that the library is beautiful | that the library is far too small | that the library will reopen soon || Text B points out that this is not true: the library is still open.
:? What is the purpose of Text A? | to sell flats and create goodwill | to explain how public libraries work | to criticise the town council | to invite people to a debate || A press release from a company presents its own project in the best possible light.
:? What does Text B achieve with the comparison to the roundabout? | It suggests that the money exists, but is used on other things. | It explains to readers where the library is located. | It shows that the writer is strongly against all traffic in the town. | It proves that roundabouts are cheaper than libraries. || It is a matter of priorities, not only of money.
:? "I know which of them taught me to read." Which appeal is strongest here? | pathos | logos | neither, it is a neutral fact | an appeal to an expert || The writer's own story awakens feelings in the reader.
:F Which positively loaded words does Text A use? | unique ; loved ; exclusive ; new life | former ; twenty-four ; building || Words like these are typical of advertising: they praise without proving anything.
:? What would you need in order to judge the council's claim about costs? | the library's budget and visitor numbers | more letters from readers like Joan | a prettier drawing of the apartments | the price and the size of the largest apartment || Neither of the texts gives any figures you can check.
# Sharks
**Text A: encyclopedia entry**

There are more than 500 known species of shark. The smallest are about twenty centimetres long, while the whale shark can grow to more than twelve metres. Most species are harmless to humans. Shark attacks are rare: worldwide, there are usually fewer than a hundred unprovoked bites a year, and few of them are fatal. Many species are threatened by overfishing.

**Text B: film poster and trailer text**

You thought the water was safe. You were wrong. This summer, something is waiting beneath the surface. It is older than man. It is stronger than fear. And it has already seen you.
:? What does Text B want to do? | make you feel fear and buy a ticket | teach you about the biology of sharks | warn you about swimming this summer | tell you how to protect threatened species || It is an advertisement for a film.
:? Which sentence would fit best in Text A? | Sharks have been on earth for over 400 million years. | They are the silent killers of the deep. | Nobody who meets a shark will ever forget those cold, black eyes. | You had better stay out of the water this year. || It is a verifiable fact in a neutral tone.
:? What is the effect of the short sentences in Text B? | They create tension. | They give more information. | They make the text formal. | They calm the reader down. || "You were wrong." The pauses leave room for fear.
:? What do the texts together show us? | that popular culture can give a false picture of reality | that encyclopedias are less exciting and therefore wrong | that films about animals are always based on real facts | that sharks are more dangerous than scientists believe || Most sharks are harmless, but films have made them symbols of danger.
:? Who does "you" refer to in Text B? | anyone who reads the poster | a character in the film | the people who own the cinema | the shark || Direct address makes it personal and frightening.
:F Which facts can you find in Text A? | Most sharks are not dangerous to people. ; Overfishing is a threat to many species. | Sharks are the largest animals in the sea. ; Shark attacks are becoming more common. || The whale shark is the largest fish, but some whales are larger. The text says nothing about an increase.
# Screens in the Bedroom
**Text A: advice from a health service**

Good sleep is important for learning and mood. We recommend that teenagers put their phones away about an hour before bedtime. Studies have found a link between screen use late at night and shorter sleep. It is not certain what causes the link: the light, the content, or simply the time it takes.

**Text B: advertisement**

ORANGE DREAM GLASSES. 9 out of 10 users fall asleep faster! Our scientifically designed orange lenses block the blue light that is destroying your sleep. Scroll as long as you like and wake up fresh. Only today: two pairs for the price of one.
:? What does Text A admit that Text B hides? | that nobody knows for sure what the cause is | that sleep is important for learning | that some people look at their screens at night | that glasses can have orange lenses || Text A says, "It is not certain what causes the link." Text B claims that blue light "is destroying your sleep".
:? What is wrong with "9 out of 10 users"? | We do not know how many were asked, or how. | Nine is not a large enough part of ten. | It should have been written as a percentage. | Users of a product are never allowed to answer. || Ten customers who got free glasses? The number says nothing without the method.
:? "Scientifically designed" is a phrase that … | sounds impressive but proves nothing. | shows that the glasses have been tested. | is only used in medical journals. | makes the text more balanced. || Anyone can write this. Ask for the study.
:? "Studies have found a link between A and B." What does this mean? | A and B occur together, but we do not know that A causes B. | A has been shown to be the one and only cause of B in every case. | A and B have nothing at all to do with each other. | B always comes before A in the life of a teenager. || This is the difference between correlation and causation.
:F Which advertising techniques do you see in Text B? | time pressure ; impressive numbers ; promises without conditions | a careful conclusion ; a named researcher || "Only today", "9 out of 10", "as long as you like".
:? Which text is the more trustworthy source on sleep, and why? | Text A, because it is careful and does not sell anything | Text B, because it gives an exact number and a guarantee | Text B, because the word "scientifically" is used | neither of them, because sleep cannot be studied || Look at the purpose: who gains something if you believe the text?
# The Bridge Protest
**Text A: The Morning Courier**

Traffic was brought to a standstill yesterday when activists blocked the Old Bridge for three hours. "I missed my hospital appointment because of these people," said Martin Cole, 71. The police removed eleven protesters. The group demands that the city close the bridge to private cars.

**Text B: Greenline Magazine**

Around four hundred people gathered peacefully on the Old Bridge yesterday to call for cleaner air. Families brought cakes and music. "My daughter has asthma, and we live thirty metres from this road," said Leila Haddad. The police asked eleven people to move. The demonstration ended after three hours, as planned.
:? Which fact do both texts agree on? | The protest lasted for three hours. | About four hundred people took part. | A man missed his hospital appointment. | Families brought cakes and music. || Only this fact, the bridge and the number eleven are found in both.
:? How do the two texts describe what the police did? | A says "removed", B says "asked … to move". | A says "arrested", B says "attacked". | A says "asked", B says "removed". | Neither of them mentions the police. || "Removed" sounds dramatic, "asked to move" sounds calm. Both may describe the same situation.
:? What is the effect of whom the journalists chose to interview? | Each quotation leads the reader towards one side. | Both quotations are neutral and factual. | The quotations show that the texts are invented. | The quotations make both of the texts humorous and light. || Cole suffers from the protest, Haddad from the traffic. The choice of voices is also a choice of angle.
:? Which piece of information is missing from Text A? | that the protest was peaceful and planned to last three hours | that the traffic stopped while the protest was going on | that the protesters wanted the bridge closed to private cars | that the police had to deal with eleven of the protesters || Leaving something out can shape the reader's impression as much as adding something.
:F Which words show the attitude of the writer? | standstill ; blocked | bridge ; yesterday ; hours || Compare with "gathered peacefully". The same event, two different frames.
:? What is the best way to use these texts in a report about the protest? | Use both, and say where each piece of information comes from. | Use only the text that you agree with, and ignore the other one. | Mix them together without naming the sources. | Leave both out, because they disagree with each other. || Two angles give a fuller picture, but the reader must know who says what.
# English Only?
**Text A: opinion column**

A language is more than a tool. When a Welsh child is asked to "speak properly" at the shop, something larger than a word is lost. Welsh was once beaten out of children at school. Today it is on road signs, on television and in parliament. That did not happen by itself. It happened because people refused to be ashamed.

**Text B: from a fact sheet**

Welsh is a Celtic language. In the 2021 census, about 538,000 people aged three or over in Wales, or 17.8 per cent, said that they could speak it. The figure in 2011 was 19 per cent. Welsh and English are both official languages in Wales. All pupils in state schools in Wales study Welsh until the age of sixteen.
:? Which text gives the reader figures that can be checked? | Text B | Text A | both of them | neither of them || Text B gives years and percentages from the census.
:? What does the figure from 2021 show compared with 2011? | The share of Welsh speakers had fallen a little. | The share of Welsh speakers had doubled. | The share was exactly the same as before. | Nobody had been asked about it in 2011. || From 19 to 17.8 per cent.
:? How do the texts complement each other? | B gives the numbers, and A explains what they mean to people. | A gives the numbers, and B explains the feelings behind them. | Both of them present the same facts in the same order. | They are about two completely different languages. || Together they give both facts and experience.
:? "Welsh was once beaten out of children" is meant … | both literally and figuratively. | only as a joke. | as a description of an old Welsh game. | as praise of the old schools. || Children in some schools in the nineteenth century were punished for speaking Welsh, and the language was also pushed away in other ways.
:? Which Norwegian parallel is the most relevant? | the Norwegianisation policy towards the Sami | the introduction of the metric system in the 1870s | the dialects spoken in Trøndelag | the Norwegian constitution of 1814 || Sami and Kven children also met a school that wanted to remove their language.
:M Which sentence states the main point of Text A most clearly? | A language is more than a tool. / Today it is on road signs, on television and in parliament. / That did not happen by itself. | 0 || The column begins with its thesis, and the rest supports it.
# Zoos
**Text A: from a zoo's website**

Every year more than half a million visitors learn about endangered animals at our zoo. We take part in breeding programmes that have helped to save species such as the Arabian oryx, which had disappeared from the wild by the early 1970s and has since been brought back. When a child looks a tiger in the eye, a future protector of nature is born.

**Text B: from an animal rights organisation**

A wild tiger may roam over an area of hundreds of square kilometres. In a zoo it walks the same forty steps, day after day. Most animals in zoos do not belong to threatened species, and only a few are ever released. We do not teach children respect for animals by locking them up.
:? What is the strongest factual argument in Text A? | A species that was extinct in the wild has been brought back. | Children who see a tiger will always protect nature. | The zoo has a great many visitors each year. | The website is written by people who love animals and know them well. || The Arabian oryx is a concrete and verifiable example.
:? "A future protector of nature is born." What kind of statement is this? | a claim without evidence | a scientific fact | a quotation from a child | a definition || It sounds nice, but nobody has shown that it works like this.
:? How does Text B answer Text A? | It points out that few animals are ever released. | It denies that the oryx has ever existed. | It agrees that zoos save most threatened species. | It says that tigers prefer to live in small areas. || This limits the value of the breeding argument.
:? Which device is used in "hundreds of square kilometres" and "the same forty steps"? | contrast | rhyme | understatement | alliteration || The large number against the small one makes the reader feel the difference.
:F What do the two texts have in common? | Both want to influence the reader. ; Both use tigers to create feelings. | Both are written by neutral researchers. ; Both want all zoos to close. || Each organisation has an interest in the case. That does not make the facts wrong, but we should check them.
:? What should you do before you use the claim that "most animals in zoos do not belong to threatened species"? | look for an independent source with figures | ask the organisation whether it is really sure | change the wording so that it sounds weaker | leave out the name of the organisation || An organisation with a clear cause can be right, but the claim has to be verified.
# Two Views of the Future
**Text A: from a report by a consultancy**

Our model shows that up to 40 per cent of today's working hours could be affected by automation before 2040. "Affected" does not necessarily mean "lost": many jobs will change, and new ones will be created. The uncertainty is considerable.

**Text B: newspaper headline and introduction**

ROBOTS WILL TAKE NEARLY HALF OF ALL JOBS. A shocking new report warns that 40 per cent of us could soon be out of work.
:? What has the newspaper done with the number? | It has turned "affected" into "taken". | It has written the number incorrectly. | It has left out the number completely. | It has translated it into another language. || The report says explicitly that "affected" does not mean "lost".
:? What has happened to the words "up to"? | They have disappeared, so the claim has become stronger. | They have been moved to the very end of the introduction. | They have been explained in more detail than before. | They have been replaced by "fewer than". || "Up to 40 per cent" is the maximum, not the expected result.
:? What is the lesson for a critical reader? | Find the original source before you share the headline. | Never trust reports that contain percentages. | Always believe the text that is the shortest. | Newspapers are not allowed to write about scientific reports. || The road from report to headline often makes findings simpler and more dramatic.
:? What does "the uncertainty is considerable" tell us about Text A? | The writers are open about the limits of their model. | The writers have not done their job properly. | The writers want to frighten the readers into changing jobs. | The writers disagree about what a robot is. || To say what you do not know is a sign of quality.
:F Which words in Text B create drama? | shocking ; warns ; take | report ; per cent || Compare with the calm language in Text A.
:? What is "40 per cent" a share of in Text A? | working hours | workers | companies | robots || Hours are not people. Always ask: per cent of what?
`)
}, [[HENS.hvilken, "123"], [HENS.sorter, "2345"], [HENS.alle, "345"]]);
/* ---------- Film, musikk og spill ---------- */
const FILM = eksbank({ "close-up": "the camera shows a face or a small detail", "long shot": "the camera shows people from far away, with a lot of the surroundings", "low angle": "the camera looks up at somebody, who seems powerful or threatening", "high angle": "the camera looks down at somebody, who seems small or weak", "point-of-view shot": "we see exactly what a character sees", "cross-cutting": "the film jumps between two places where things happen at the same time", "diegetic sound": "sound that the characters can hear too", "non-diegetic sound": "sound that only the audience can hear, such as film music" }, `
Only the woman's eyes fill the screen. | close-up | we come close to her feelings
A tiny figure walks across a huge desert. | long shot | the landscape makes the person small and lonely
We look up at the judge from the floor. | low angle | the judge seems powerful
From the ceiling we see the boy alone in the empty hall. | high angle | the boy seems small and unprotected
The picture is blurred, because the character has lost her glasses. | point-of-view shot | we see with her eyes
A song on the car radio is turned down by the driver. | diegetic sound | the driver hears it as well
Violins play while she runs through the forest. | non-diegetic sound | there is no orchestra in the forest
The bomb is ticking. The hero is stuck in traffic. The bomb is ticking. | cross-cutting | two places, one moment
A trembling hand reaches for the light switch. | close-up | a small detail creates tension
A ship is a dot on the horizon under a black sky. | long shot | nature is large, humans are small
The bully leans over the camera and blocks out the sky. | low angle | he seems threatening
A dog barks, and all the characters turn round. | diegetic sound | they react to it
A voice says: "That was the summer everything changed." Nobody in the scene reacts. | non-diegetic sound | a voice-over is meant for us only
We see the room through a keyhole, just as the child sees it. | point-of-view shot | our view is the child's
The wedding guests laugh. In another city, the groom is boarding a train. | cross-cutting | the film connects two places
We look down on a queue of people that winds like a grey snake. | high angle | each person seems unimportant
`, { hva: "film technique", spm: "Which film technique is described?", finn: "Which of these is an example of #?", sort: "Sort the examples by technique.", hint: "Where is the camera? Who can hear the sound?" });
ferd({
  id: "e11-film", kap: "Reading", navn: "Stories on screen and in sound", ikon: "REC", om: "Hva kameraet, lyden, teksten og reglene forteller deg.", rask: FILM.rask,
  hint: "Ask how it makes you feel first. Then ask what creates that feeling.",
  forklar: () => [
    { t: "En film forteller med **kamera, lys, lyd og klipp**. Når du analyserer, er mønsteret det samme som i en novelle: Hva ser vi, hvordan er det gjort, og hva gjør det med oss?", f: spalter([["Hva?", "bla", ["en liten gutt i en stor hall"]], ["Hvordan?", "gronn", ["<high angle>, blått lys"]], ["Virkning?", "lilla", ["han virker liten og alene"]]]) },
    { t: "**Vinkelen** gir makt. Ser kameraet opp på noen, virker de mektige. Ser det ned, virker de små.", f: F.svg(420, 170, F.tx(110, 22, "low angle", { s: 17 }) + F.tx(310, 22, "high angle", { s: 17 }) + A.inn(`<path d="M95 60h30l10 90h-50z" fill="${FARGE.bla}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="2.5"/><circle cx="110" cy="48" r="13" fill="${FARGE.bla}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="2.5"/>`, .2) + A.vis(F.linje(30, 150, 84, 72, { f: "rod", pil: true }), .8) + A.inn(`<path d="M302 120h16l5 34h-26z" fill="${FARGE.oransje}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="2.5"/><circle cx="310" cy="112" r="8" fill="${FARGE.oransje}" fill-opacity=".35" stroke="${FARGE.ink}" stroke-width="2.5"/>`, 1.2) + A.vis(F.linje(230, 48, 294, 100, { f: "rod", pil: true }), 1.8), { alt: "Kamera nedenfra og ovenfra", maks: 500 }) },
    { t: "**Lyd** er enten i handlingen (<diegetic>) eller lagt på for publikum (<non-diegetic>). Når musikken stopper brått, vet vi at noe er galt, lenge før personene gjør det." },
    { t: "I **spill** forteller også reglene en historie. Et spill der du alltid mangler mat, handler om knapphet, selv om ingen sier det. Dette kalles av og til at mekanikken bærer meningen.", f: bokser([["Musikk", "tekst, tempo, instrumenter, stemme", "bla"], ["Spill", "valg, regler, belønning, perspektiv", "gronn"], ["Film", "vinkel, utsnitt, lys, klipp, lyd", "lilla"]]) },
    { t: "Vanlig feil: å skrive bare «det var bra» eller «det var skummelt». Bruk fagord, og pek på **én bestemt scene**." }
  ]
}, [[FILM.hvilken, "123"], [FILM.finn, "123"], [FILM.par, "234"], [FILM.sorter, "2345"], [FILM.defPar, "123"], [FILM.def, "234"], [FILM.alle, "45"]], `
12? A film scene is filmed in cold blue light. What feeling does this often create? | sadness or danger | warmth and safety | joy and celebration | hunger and thirst || Colours have associations. Cold blue is often used for loneliness, warm yellow for home and comfort.
12P Match each choice with its usual effect. | fast cutting = energy or stress ; slow motion = weight and importance ; silence = tension ; warm light = comfort || These are tendencies, not laws. A director can play against what we expect.
23? A game never tells the player what is right. Every choice helps one person and hurts another. What does this design make the player think about? | that decisions have costs | that games need a winner | that speed is important | that the player is always good || The meaning lies in the rules: there is no perfect choice.
23? In a song, the verses are quiet and the chorus is loud, with many voices. What can this contrast express? | going from being alone to being part of something | going from the past into the distant future | a technical fault in the studio during the recording | that the singer has forgotten the words || Form and content support each other. The arrangement is part of the message.
34? A cheerful pop melody is combined with lyrics about losing someone. What is the effect? | an ironic or bittersweet contrast | a mistake that confuses the listener | a stronger feeling of pure happiness | no effect, as nobody hears the words || When sound and words pull in different directions, we begin to listen more closely.
34? A film shows an old factory town only in grey, except for one red dress. What does the red dress do? | It draws our eyes and suggests something important. | It shows that the film was made on a low budget. | It proves that the story takes place in the past. | It tells us that the town is rich and lively. || Contrast in colour works like underlining in a text.
45? Which sentence is the best piece of film analysis? | The high angle makes the girl look tiny, which stresses how powerless she is at the new school. | The girl is at a new school and she is very sad, and then she goes home on the bus. | The scene is really good, and the actress who plays the girl is one of my favourites, so I was very moved. | There is a high angle, a close-up and some music in this scene from the film. || It names a technique, points to a concrete detail and explains the effect.
45R Put the parts of an analysis in a logical order. | Present the film and the scene you have chosen. / Describe what we see and hear. / Name the techniques that are used. / Explain what effect the techniques have. / Connect the scene to the theme of the whole film. || From the concrete to the general: first what, then how, then why.
45F Which questions are useful when you analyse a video game? | What does the player have to do to succeed? ; From whose perspective do we see the world? ; What happens if the player does nothing? | How many copies has it sold? ; Which console is the most expensive? || Sales figures tell us about popularity, not about form and meaning.
5? A historical film leaves out that the hero owned slaves. What is the most precise criticism? | The omission gives the audience a misleading picture of him. | Films must never be about people who have really lived. | The film is boring because it is about history. | The costumes are probably not correct for that period either. || A film has to select, but what is left out can change the meaning of the whole story.
5? A drama series mixes real news footage with invented scenes. Why can this be a problem? | Viewers may not know what is fact and what is fiction. | News footage is always of poorer quality than film. | Invented scenes are not allowed on television. | The actors will have less to do in each episode. || The real footage lends its credibility to the invented scenes.
`);
}
