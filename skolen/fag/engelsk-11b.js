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
/* ---------- Setningsbank ----------  «She [plays|play] chess. | kode»: første i klammen er riktig. regler[kode] = forklaringen */
const feilbank = (t, regler, hint, mer = {}) => {
  const X = R(t).map(([s, k]) => { if (!regler[k]) throw new Error("Mangler regel " + k + ": " + s); const m = /\[([^\]]+)\]/.exec(s)[1].split("|"); return { s, k, ok: s.replace(/\[[^\]]+\]/, m[0]), feil: m.slice(1), rett: m[0], med: f => s.replace(/\[[^\]]+\]/, f), regel: regler[k] }; }), vis = x => [`~<${x.ok}>`, x.regel];
  return { X,
    fyll: (r, n) => { const x = r.av(vindu(X, n)); return FY(mer.sp || "Choose the correct form.", x.s, vis(x), { hint, hvis: Object.fromEntries(x.feil.map(f => [f, x.regel])) }); },
    fyll3: (r, n) => { const v = r.trekk(vindu(X, n), 3); return FY(mer.sp3 || "Choose the correct form in all three sentences.", v.map(x => x.s).join("\n"), v.map(x => `~<${x.ok}> ${x.regel[0] === "~" ? x.regel.slice(1) : `<${x.regel}>`}`), { hint }); },
    velg: (r, n) => { const x = r.av(vindu(X, n).filter(x => x.feil.length > 1)); return V(mer.spv || "Which sentence is correct?", x.ok, x.feil.map(x.med), vis(x), { hint }); },
    rett: (r, n) => { const x = r.av(vindu(X, n)), f = r.av(x.feil); return { ...TE("There is one mistake in this sentence. Write the sentence correctly.", x.ok, [`~Feilen er <${f}>. Det skal være <${x.rett}>.`, ...vis(x)], { hint }), start: x.med(f), ...(mer.noye ? { noye: true } : {}), ...(mer.noye ? { svar: [x.ok] } : {}) }; },
    finn: (r, n) => { const x = r.av(vindu(X, n).filter(x => x.feil.some(f => !/[ ,;:]/.test(f)))), f = r.av(x.feil.filter(f => !/[ ,;:]/.test(f))); return ME("One word is wrong. Find it.", { tekst: x.med(`[${f}]`) }, [`~Feilen er <${f}>. Det skal være <${x.rett}>.`, ...vis(x)], { hint }); },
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

/* ============================================================ ARGUE AND WRITE ============================================================ */
const APP = eksbank({ ethos: "appeal to trust: the speaker's character, experience or authority", pathos: "appeal to feelings: fear, pity, pride, hope or anger", logos: "appeal to reason: facts, numbers, logic and examples" }, `
As a nurse with twenty years' experience, I know what I am talking about. | ethos | the speaker builds trust with experience
The number of accidents has fallen by 40 per cent since the speed limit was lowered. | logos | a figure that can be checked
Imagine a child lying awake, too hungry to sleep. | pathos | the image awakens pity
I have never lied to you, and I am not going to start today. | ethos | the speaker appeals to their own honesty
If one bus replaces fifty cars, there will be less traffic. | logos | a logical connection between cause and effect
How would you feel if it were your home that was under water? | pathos | the question makes us put ourselves in their place
In towns where the water was cleaned, the number of sick children was halved. | logos | a result that can be measured
Our grandparents fought for this right. Will you throw it away? | pathos | pride and guilt
I grew up in this town. I went to this school. I am one of you. | ethos | the speaker belongs to the group and seems trustworthy
Three independent studies have reached the same result. | logos | several studies point in the same direction
Do not let them take your future away from you. | pathos | fear and anger
I was wrong about this myself, and it took me years to admit it. | ethos | honesty about mistakes creates trust
A ticket costs four pounds, and a parking space costs twenty. | logos | a comparison of prices
She was seven years old, and she still set the table for four. | pathos | a small detail that hurts
As your captain, I will be the last to leave. | ethos | role and character
Since every member had a vote, the decision was democratic. | logos | reasoning: premise and conclusion
`, { hva: "appeal", spm: "Which appeal is strongest here?", finn: "Which sentence appeals mainly to #?", sort: "Sort the sentences by appeal.", hint: "Does it speak to our trust, our feelings or our reason?" });
const FALL = eksbank({ "straw man": "making the opponent's view look more extreme than it is, and attacking that", "ad hominem": "attacking the person instead of the argument", "slippery slope": "claiming, without evidence, that one step must lead to disaster", "false dilemma": "pretending that there are only two choices", "hasty generalisation": "drawing a big conclusion from very few examples", "bandwagon": "saying that something is right because many people do it" }, `
You want shorter school days? So you think children should learn nothing at all? | straw man | nobody has said that
Why should we listen to him? He can't even park his car. | ad hominem | parking has nothing to do with the matter
If we allow phones at lunch, soon nobody will ever read a book again. | slippery slope | the steps in between are missing
Either you support the plan, or you hate this town. | false dilemma | there are many positions in between
My two neighbours got well without medicine, so nobody needs it. | hasty generalisation | two people are not enough
Everybody is buying one, so it must be good. | bandwagon | popularity is not proof
She is only sixteen. What could she know about climate? | ad hominem | her age does not make the argument wrong
You say we should eat less meat. So farmers should lose everything? | straw man | "less" has become "nothing"
We either cut taxes or go bankrupt. | false dilemma | other solutions are not mentioned
If we change one word in the anthem, the country will fall apart. | slippery slope | no evidence that one leads to the other
I met three rude waiters in Paris. The French are so impolite. | hasty generalisation | three waiters are not a nation
Millions of viewers can't be wrong. | bandwagon | many people can be wrong at the same time
`, { hva: "fallacy", spm: "Which fallacy is this?", finn: "Which of these is an example of #?", sort: "Sort the examples by fallacy.", hint: "What exactly is wrong with the reasoning?" });
ferd({
  id: "e11-argument", kap: "Argue and write", navn: "Follow an argument", ikon: "∴", om: "Påstand, belegg og motargument: gjengi andre rettferdig og svar saklig.", rask: (r, n) => r.sjanse(.5) ? APP.rask(r) : FALL.rask(r),
  hint: "Find the claim first. Then look for the word \"because\", even if it is not written.",
  forklar: () => [
    { t: "Et argument har minst tre deler: en **påstand**, en **begrunnelse** og **belegg** (fakta, eksempler, kilder).", f: linjer([[["School should start later.", "bla", "claim"]], [["Teenagers need more sleep,", "gronn", "reason"]], [["and studies show that they fall asleep later than children.", "lilla", "evidence"]]]) },
    { t: "Aristoteles delte måtene å overbevise på i tre: <ethos> (tillit), <pathos> (følelser) og <logos> (fornuft). Gode taler bruker alle tre.", f: spalter([["Ethos", "bla", ["Hvem er jeg?", "<As a doctor …>"]], ["Pathos", "rod", ["Hva føler du?", "<Imagine …>"]], ["Logos", "gronn", ["Hva er sant?", "<The figures show …>"]]]) },
    { t: "Før du svarer, må du kunne **gjengi den andre rettferdig**. Test: Ville motparten sagt «ja, akkurat det mener jeg»?", f: prat([["Ella", "Homework should be optional."], ["Jonas", "So you're saying that some students learn better if they can choose for themselves?"], ["Ella", "Exactly. What do you think?"]]) },
    { t: "**Tankefeil** (<fallacies>) ser ut som argumenter, men er det ikke. En av de vanligste er <straw man>: å svare på noe den andre aldri har sagt.", f: feilrett([["So you want nobody to do anything at school?", "You want homework to be optional. But what about those who never choose it?"]]) }
  ]
}, [[APP.hvilken, "123"], [APP.sorter, "123"], [APP.alle, "23"], [FALL.hvilken, "2345"], [FALL.par, "345"], [FALL.finn, "345"], [FALL.def, "45"]], `
12M Which sentence is the claim? | Cities need more trees. / They give shade on hot days, / and one study found that streets with trees were several degrees cooler. | 0 || The claim is what the writer wants us to accept. The rest is support.
12M Which sentence is evidence, not opinion? | The food in the canteen is terrible. / In a survey, 212 of 300 students said they never buy lunch there. / Somebody ought to do something about it. | 1 || A figure from a survey can be checked. "Terrible" is a judgement.
12? You want to show that you have listened. Which reply is best? ¤ I think the voting age should be sixteen, because sixteen-year-olds can work and pay tax. | So your point is that those who pay tax should also have a say? | That's just stupid. You clearly don't know what you're talking about. | Anyway, I would like to talk about the climate instead. | Sixteen-year-olds only think about computer games. || It repeats the core of the argument and invites the other to go on.
23? How can you disagree politely? | I see your point, but I'm not sure the figures support it. | You're wrong about this, and everyone in the room can see it. | Whatever you say. Let's just agree that I was right. | No, because my father always says the opposite. || First acknowledge, then object, and direct the objection at the argument.
23P Match the phrase with its function in a discussion. | Could you explain what you mean by …? = asks for clarification ; To build on what Ada said, … = follows up somebody's point ; I'd like to come back to … = returns to an earlier topic ; What about those who …? = introduces an objection || Phrases like these keep a discussion going without quarrels.
34? What is the hidden assumption in this argument? ¤ He is rich, so he must be happy. | Money makes people happy. | Rich people work hard. | Happy people become rich. | Nobody is really rich. || An assumption is a step the speaker does not say. Dig it out, and you can question it.
34? Which is the fairest summary of this view? ¤ Tourism has saved our village economically, but in July we can hardly get to our own front doors. | Tourism brings income, but there are too many visitors in summer. | The writer hates tourists and wants all of them to go home. | Tourism has only been a blessing for the village. | The village has very narrow doors and should rebuild them. || A fair summary contains both sides of what was said.
34Y Complete the summary of another person's argument. | Khan [argues|proves|dreams] that cities should be car-free. She [points out|orders|forgets] that air pollution kills. She also [admits|demands|invents] that people in the countryside still need cars. || Reporting verbs show what the writer is doing: arguing, pointing out, admitting.
45K What does the reporting verb tell us? | The writer agrees or presents it as a fact: points out ; shows ; demonstrates | The writer keeps a distance: claims ; alleges ; maintains || "She claims that …" signals that you are not sure it is true. "She points out that …" signals that it is.
45R Put the parts of a rebuttal in order. | Some people argue that school uniforms create equality. / This is partly true, since the clothes look the same. / However, students still notice shoes, bags and phones. / A uniform therefore hides differences without removing them. || Present the counterargument, admit what is right, object, conclude.
5? What is the weakness in this argument? ¤ Since the town got more storks, more babies have been born. Therefore storks bring babies. | It confuses correlation with causation. | It attacks the person instead of the claim. | It presents only two alternatives. | It exaggerates what the opponent has said. || Two things that rise at the same time do not have to cause each other. Perhaps both rise because the town is growing.
5F Which sentences concede a point (admit that the other side is partly right)? | Admittedly, the plan is expensive. ; It is true that not everyone has a car. ; Granted, the study is small. | The plan is a disaster. ; Obviously, nobody agrees with them. || "Admittedly", "granted" and "it is true that" show strength, not weakness: you have seen the whole picture.
5T Complete the phrase: "While it is true that the plan is expensive, it does not ____ that we should drop it." (It begins with f, and means «følge».) | follow || "It does not follow that …" is a classic way of showing that a conclusion goes too far. >> ~Verbet betyr «følge».
`);
/* ---------- Avsnitt og essay ---------- */
const AVS = eksbank({ "topic sentence": "tells the reader what the paragraph is about", evidence: "facts, examples or quotations that support the point", explanation: "shows how the evidence supports the point", "linking sentence": "rounds off and leads to the next idea" }, `
One important reason for learning languages is that it opens doors at work. | topic sentence | it announces one idea
For instance, the shipping company in Bergen uses English at every meeting. | evidence | a concrete example
This means that a candidate who can only speak Norwegian will be passed over. | explanation | "this means that" interprets the example
Languages, then, are useful at work; they are just as valuable in private life. | linking sentence | it points to the next paragraph
The most serious effect of the drought was on food prices. | topic sentence | it states the main point
In 2022, the price of flour rose by a third in some areas. | evidence | a figure
In other words, those who had the least to begin with were hit the hardest. | explanation | it says what the fact means
But prices were not the only problem the farmers had to face. | linking sentence | it opens a new topic
The author uses the weather to reflect the mood of the characters. | topic sentence | a claim about the text
When Anna reads the letter, "the rain began to knock on the window". | evidence | a quotation
The verb "knock" makes the rain seem like an unwelcome visitor. | explanation | it analyses one word
Nature mirrors her fear here, but later in the story it becomes her comfort. | linking sentence | it looks ahead
`, { hva: "part of a paragraph", spm: "Which part of a paragraph is this?", finn: "Which of these is most likely #?", sort: "Sort the sentences by function.", hint: "Does it announce, prove, explain or lead on?" });
const PEEL = L(`
Zoos should not keep elephants. / In the wild, elephants may walk tens of kilometres in a single day. / No zoo in Europe can offer anything like that amount of space. / This does not mean, however, that all zoos should close.
Learning by heart is underrated. / Actors who remember hundreds of lines often say that the words become a part of them. / What we know by heart is always with us, even when the battery is flat. / Even so, remembering is only the first step towards understanding.
Small shops give a town its character. / In Hebden Bridge, for example, many of the shops in the centre are run by local people. / When the owner knows your name, shopping becomes a conversation rather than a transaction. / The question is how such shops can survive when everything is sold online.
Team sports teach young people how to lose. / Even the best football clubs in the world lose several matches every season. / Those who learn to handle a defeat on the pitch may cope better with a bad mark at school. / Winning, of course, has its lessons too.
Night buses make cities safer. / In a survey among passengers, six out of ten said they would otherwise have walked home alone. / A bus with lights and a driver gives people a place to be seen. / Safety, then, is partly a question of timetables.
The narrator cannot be trusted. / On page two she claims that she has "never told a lie", but on page five she lies to her own mother. / The contradiction makes us doubt everything else she says. / This doubt is what makes the ending so powerful.
Subtitles are better than dubbing. / Children in the Nordic countries hear English on television from an early age. / They connect sound and meaning without knowing that they are studying. / For the very youngest, though, dubbed films are still necessary.
Second-hand clothes have gone from embarrassing to fashionable. / The number of second-hand shops in our town has doubled in five years. / What used to be a sign of poverty has become a sign of good taste. / The next step is to repair the clothes we already own.
School newspapers matter more than ever. / Last year the students at one school revealed that the drinking water was unsafe. / Young journalists learn to ask questions that adults have stopped asking. / Such courage needs support from the head teacher as well.
The film uses silence as a language of its own. / In the breakfast scene, forty seconds pass before anyone speaks. / The audience has time to notice who avoids whose eyes. / When the first word finally comes, it feels like a door being slammed.
`).map(x => D(x, " / ")), ROLLE = ["topic sentence", "evidence", "explanation", "linking sentence"];
const peel = [(r, n) => { const x = r.av(PEEL), i = r.hel(0, 3); return ME(`Find the **${ROLLE[i]}** in this paragraph.`, { biter: x, svar: [i] }, x.map((y, j) => `${stor(ROLLE[j])}: ${y}`).join(" // "), { hint: `${stor(ROLLE[i])}: ${AVS.B[ROLLE[i]]}.` }); },
  (r, n) => { const x = r.av(PEEL), i = r.hel(0, 3); return V(`What is the function of this sentence in its paragraph? ¤ ${x.map((y, j) => j === i ? `**${y}**` : y).join(" ")}`, ROLLE[i], ROLLE.filter((_, j) => j !== i), `${stor(ROLLE[i])}: ${AVS.B[ROLLE[i]]}.`, { hint: "Does it announce, prove, explain or lead on?" }); },
  (r, n) => { const x = r.av(PEEL); return RE("Put the sentences in this order: topic sentence, evidence, explanation, linking sentence.", x, "Topic sentence → evidence → explanation → linking sentence.", { hint: "Which sentence announces what the paragraph is about?" }); }];
ferd({
  id: "e11-avsnitt", kap: "Argue and write", navn: "Paragraphs and essays", ikon: "¶", om: "Bygg avsnitt og essay som henger sammen.", lang: true, rask: AVS.rask,
  hint: "One paragraph, one main idea.",
  forklar: () => [
    { t: "Et godt avsnitt handler om **én** ting. Mange bruker modellen PEEL.", f: bokser([["Point", "<Phones disturb learning.>", "bla"], ["Evidence", "<In one study, results improved when phones were put away.>", "gronn"], ["Explanation", "<This suggests that attention, not intelligence, is the problem.>", "lilla"], ["Link", "<Still, phones can also be useful tools.>", "oransje"]]) },
    { t: "Et essay er et stort avsnitt i samme form: **innledning** med <thesis statement>, **hoveddel** med ett poeng per avsnitt, og **konklusjon** som svarer på spørsmålet.", f: tab([["Del", "Oppgave"], ["<Introduction>", "fang leseren, gi bakgrunn, si hva du mener"], ["<Body>", "ett poeng i hvert avsnitt, med belegg"], ["<Conclusion>", "svar, og si hvorfor det betyr noe"]]) },
    { t: "Et **thesis statement** er én setning som kan diskuteres. Det er ikke et tema og ikke et faktum.", f: feilrett([["This essay is about school uniforms.", "School uniforms hide inequality instead of reducing it."]]) },
    { t: "Test avsnittene dine: Les bare den **første setningen** i hvert av dem. Får du med deg tankegangen, er strukturen god." }
  ]
}, [[AVS.hvilken, "123"], [AVS.sorter, "1234"], [AVS.par, "234"], [AVS.finn, "23"], [peel[0], "345"], [peel[1], "345"], [peel[2], "345"]], `
12R Put the sentences in order so that they make a good paragraph. | Walking to school is good for your health. / According to one study, walkers were less tired in the first lesson. / The reason may be that fresh air and movement wake up the brain. / In addition, it costs nothing at all. || Point → evidence → explanation → an extra advantage.
12R Put the sentences in order so that they make a good paragraph. | Volunteering teaches skills that cannot be learned from books. / At the food bank, for instance, students have to plan, lead and listen. / Employers value exactly these abilities. / Volunteering is therefore more than an act of charity. || Point → example → explanation → conclusion.
12? Which sentence is the best topic sentence for a paragraph about noise in cities? | Traffic noise affects people's health in several ways. | I live in a city, and my neighbour has a very big dog. | In this paragraph I am going to write about noise. | The noise was measured on a Tuesday morning at eight. || It names the topic and promises something specific. A paragraph should not talk about itself.
23? Which of these is a thesis statement? | Fast fashion is cheap only because others pay the price. | Fast fashion is clothing that is made quickly and sold cheaply. | What is fast fashion, and why do people buy it? | In this essay I will write about clothes and shops. || It can be discussed, and it tells us what the essay will argue.
23M Which sentence does not belong in this paragraph? | Reading fiction can make us better at understanding others. / When we follow a character, we practise seeing the world from another point of view. / Paperback books are usually lighter than hardbacks. / Several teachers therefore use novels to talk about conflicts. | 2 || The weight of the book has nothing to do with understanding others.
23M Which sentence does not belong in this paragraph? | Electric buses are quieter than diesel buses. / People who live near bus stops sleep better as a result. / The first bus in London was pulled by horses. / Less noise also makes the streets more pleasant to walk in. | 2 || It is an interesting fact, but it breaks the line of thought.
34? What is wrong with this introduction? ¤ Since the beginning of time, humans have always talked about music. | It is so general that it says nothing. | It is far too short to be a sentence. | It gives away the conclusion too early. | It contains too many technical terms. || Start closer to the topic: a concrete situation, a question or a surprising fact.
34F What belongs in a conclusion? | an answer to the question in the task ; why the answer matters | a completely new argument ; an apology for not knowing enough || A new argument in the conclusion has nowhere to be explained.
34R Put the parts of the introduction in order. | Every morning, thirty phones are placed in a box by the classroom door. / Many schools have made this a rule, but both parents and students protest. / The question is whether a ban really helps learning. / This essay argues that it does, as long as the teachers use the time well. || Hook → background → question → thesis.
45? Which conclusion is best for an essay arguing that schools should start later? | A later start costs little and gives students what they lack most: sleep. | In conclusion, there are both pros and cons, and everyone must decide for themselves. | Finally, school lunches should also be free, which I have not mentioned before. | That was all I had to say about this topic. Thank you for reading. || It answers the question and leaves the reader with the main point.
45Y Complete the paragraph with suitable words. | Tourism has saved the village. [However,|For example,|In short,] success has a price. In July [alone,|also,|instead,] more than two thousand people walk down the only street every day. [As a result,|In contrast,|Similarly,] many of those who live there leave home before nine. || Objection → figure → consequence.
5R Put the essay in order by looking at the first sentence of each paragraph. | Few inventions have changed our mornings as much as the smartphone. / The most obvious advantage is that we are always within reach. / The same quality, however, is also the greatest problem. / Some claim that self-discipline is the solution. / What we need, in the end, is not better phones but better habits. || Introduction → advantage → problem → counterargument → conclusion.
5? A classmate's paragraph has three quotations and no sentences of explanation. What is the best feedback? | Explain after each quotation what it shows. | Add two more quotations so that you have five. | Remove all the quotations from the paragraph. | Write the quotations in capital letters. || A quotation does not speak for itself. Your explanation is the analysis.
`);
/* ---------- Formelle og uformelle tekster ---------- */
const SJANG = eksbank({ "formal letter or email": "polite, complete sentences, a clear request", "personal message": "short forms, everyday words, written to somebody you know", report: "headings, facts, neutral tone, recommendations", speech: "spoken directly to an audience, with repetition and strong rhythm", review: "describes and judges a book, a film or a product", "news article": "the most important facts first: who, what, where and when" }, `
Dear Sir or Madam, I am writing to enquire about the position as a summer guide. | formal letter or email | fixed opening and a polite purpose
hey, running late, start without me x | personal message | no capital letters, missing words
Friends, neighbours, we have waited long enough. | speech | it addresses an audience
Two people were rescued from a burning flat in Leeds early on Friday morning. | news article | who, what, where and when in one sentence
The plot is thin, but the photography alone is worth the ticket. | review | it judges a film
3.2 Findings: Seven of the twelve bins were full before noon. | report | numbered heading and facts
Can't wait to see you all on Saturday! Bring cake. | personal message | short forms and an exclamation mark
I would be grateful if you could confirm that you have received my application. | formal letter or email | polite and indirect
We therefore recommend that the canteen extend its opening hours. | report | the conclusion is a recommendation
A better day is coming. It is coming to our schools. It is coming to our streets. | speech | repetition and rhythm
This is a debut novel that whispers when others would have shouted. | review | it describes and judges a book
The council voted on Tuesday to close three swimming pools, officials said. | news article | facts and a source
I look forward to hearing from you. Yours sincerely, Amina Holt | formal letter or email | fixed closing phrase
The purpose of this document is to assess the safety of the footbridge. | report | it states its purpose neutrally
Sooo tired, but the gig was unreal | personal message | slang and informal spelling
At four hundred pages it is a hundred pages too long, but I never wanted to stop. | review | personal judgement with a reason
`, { hva: "type of text", spm: "What type of text does this come from?", sort: "Sort the lines by type of text.", hint: "Who is writing to whom, and what do they want?" });
ferd({
  id: "e11-tekster", kap: "Argue and write", navn: "Formal and informal texts", ikon: "Aa", om: "Skriv e-poster, innlegg og refleksjoner som passer mottakeren.", lang: true, uprovd: true, rask: SJANG.rask,
  hint: "Think of the reader. What do they know, and what do they need?",
  forklar: () => [
    { t: "Før du skriver, svarer du på tre spørsmål: **Hvem** leser? **Hvorfor** skriver jeg? **Hvor** skal teksten stå? Svarene bestemmer tone, lengde og oppbygging.", f: bokser([["Mottaker", "<a future employer>", "bla"], ["Formål", "<to get an interview>", "gronn"], ["Sjanger", "<a formal email with a clear structure>", "lilla"]]) },
    { t: "En formell e-post følger et fast mønster.", f: linjer([[["Dear Ms Obi,", "bla", "hilsen + komma"]], [["I am writing to apply for …", "gronn", "formål først"]], [["I have two years' experience of …", "gronn", "begrunnelse"]], [["I look forward to hearing from you.", "lilla", "avslutning"]], [["Yours sincerely,", "bla", "når du har brukt navnet"]]]) },
    { t: "Hvorfor skal formålet stå først? Mottakeren har dårlig tid. Den som må lete etter hva du vil, svarer sjeldnere.", f: feilrett([["Hi! My name is Tor and I like boats and one day I thought …", "Dear Ms Obi, I am writing to apply for the summer job at the harbour."]]) },
    { t: "I en **refleksjon** er det lov med <I>. Der skal du vise hvordan du tenker: hva du trodde før, hva som skjedde, og hva du tror nå." },
    { t: "Når du skriver selv her, kan ikke maskinen rette språket. Den gir deg en sjekkliste og et eksempel. **Sammenlign ærlig**, og rett teksten før du går videre." }
  ]
}, [[SJANG.hvilken, "123"], [SJANG.sorter, "234"], [SJANG.par, "345"], [SJANG.finn, "123"], [SJANG.alle, "45"], [skrivbank(`
1 | Write a short, informal message to a friend. You cannot come to the cinema tonight. Say why, and suggest another day. | The tone is informal. ; I say why I can't come. ; I suggest another day. | 15 | Hey! So sorry, but I can't make it tonight. My little brother's ill and I have to stay in. How about Thursday instead? I'll get the popcorn!
1 | Write two or three sentences to your teacher. You need one more day to finish an essay. | I greet the teacher politely. ; I explain the reason briefly. ; I ask a clear question. | 20 | Dear Mr Lund, I have been ill since Tuesday and have not been able to finish my essay. Would it be possible to hand it in on Friday instead of Thursday? Best regards, Sofie
1 | Write a short review (two or three sentences) of a book, film, series or game you know. | I say what I am reviewing. ; I give an opinion. ; I give a reason for my opinion. | 20 | The game puts you in charge of a small mountain village in winter. It is slow, quiet and surprisingly tense, because every log of firewood matters. I would recommend it to anyone who prefers thinking to shooting.
12 | Write a short notice for the school website about a clothes swap. Include what, when, where and what to bring. | All four pieces of information are there. ; The first sentence says what it is about. ; The tone fits a school website. | 25 | Is your wardrobe full of clothes you never wear? Come to our clothes swap in the canteen on Wednesday 12 March, from 2 to 4 p.m. Bring up to five clean items and go home with something new to you. Entry is free.
12 | Rewrite this message so that it can be sent to an employer: "hey, saw your ad, wanna work for u this summer, call me". | There is a greeting and a closing. ; There are no short forms or slang. ; It is clear which job it is about. | 25 | Dear Mr Akintola, I saw your advertisement for summer staff on the town's website, and I would like to apply for the job. I am available from 20 June. I would be happy to come for an interview. Yours sincerely, Mikkel Dahl
2 | Write a paragraph of about 50 words: describe a place you know well, so that the reader can see and hear it. | I use at least two of the senses. ; I use precise verbs and nouns. ; I avoid "nice", "good" and "very". | 40 | The boathouse smells of tar and old rope. When the wind comes from the west, the whole building creaks like a ship, and the light falls in thin stripes between the planks. My grandfather's oilskins still hang by the door. Nobody has worn them for years, but nobody moves them either.
2 | Write a polite email of complaint. You bought a pair of headphones online, and one side does not work. | I say what I bought and when. ; I explain the problem. ; I say what I want them to do. ; I am polite all the way through. | 45 | Dear Customer Service, On 3 October I bought a pair of headphones from your website. Unfortunately, there is no sound in the left side, although I have tried them with three different phones. I would like to return them and receive a new pair or a refund. Could you please tell me how to proceed? Yours faithfully, Ida Moen
23 | Write a paragraph that explains to a British student what "russ" is, without using Norwegian words that you do not explain. | I explain rather than tell stories. ; I choose what is most important for somebody who knows nothing. ; The order is logical. | 45 | In Norway, students in their final year of upper secondary school are called "russ". During a few weeks in spring, many of them wear coloured overalls and hats, take part in parties and carry out small challenges. The celebration ends on 17 May, Constitution Day, when the students walk in their own parade. It is a tradition that is both loved and criticised.
23 | Write a comment (about 60 words) for a school debate: Should students be allowed to use phones during breaks? Give one reason and one example. | My opinion is clear in the first sentence. ; I give one reason. ; I give one concrete example. | 45 | I believe that students should be allowed to use their phones during breaks. A break is our own time, and we use phones to look after friendships. When my best friend moved to Tromsø, for example, our ten minutes before maths were what kept us in touch. The school should teach us good habits rather than lock our phones away.
3 | Write a job application (80 words or more) for a summer job of your choice. Begin with the purpose. | The purpose is in the first sentence. ; I connect my skills to the job. ; I give an example that proves one of my qualities. ; Greeting and closing match. | 80 | Dear Ms Farrell, I am writing to apply for the position as a guide at the Coastal Museum this summer. I am seventeen years old and in my first year of upper secondary school, where I study both history and English. For two years I have helped to run the children's group at my sailing club, so I am used to explaining things clearly to people of all ages. I am available from 21 June to 10 August and would be glad to come for an interview. Yours sincerely, Jakob Lie
34 | Write a reflection (80 words or more) on a time when you changed your mind about something. | I say what I thought before. ; I explain what made me change. ; I reflect on what it means now. | 80 | I used to think that quiet people had nothing to say. Then, when I was fourteen, I was put in a group with a boy who had hardly spoken for two years. After ten minutes he asked one question, and it turned our whole project upside down. Since then I have tried to leave a little silence in every conversation. It is harder than it sounds. I still talk too much, but now I know that silence can be a sign of thinking.
34 | Write the introduction to an essay (60 words or more) on this question: Does social media make us less social? End with a thesis statement. | The first sentence catches the reader. ; I give some background. ; The last sentence says what I will argue. | 60 | At the bus stop outside my school, twelve people stand in a row without saying a word. All of them are talking, though: with their thumbs. Some claim that social media has destroyed our ability to be together, while others say that it has given lonely people a place to belong. This essay argues that social media does not make us less social, but that it changes whom we choose to be social with.
4 | Write a paragraph (80 words or more) that discusses both sides of this claim: "Everyone should learn to code at school." Use at least three linking words. | Both sides get a fair hearing. ; I use at least three linking words. ; I end with a clear assessment. | 80 | It is often claimed that everyone should learn to code at school. On the one hand, programming trains logical thinking, and it helps us to understand the machines that surround us. On the other hand, the timetable is already full, and languages such as English may be more useful to most people. Moreover, today's programming languages may be outdated in twenty years. Nevertheless, a short introduction would be valuable, since those who have tried to code are harder to fool.
4 | Write a formal email (80 words or more) to a local politician about something you want to change where you live. | I present myself and the problem briefly. ; I give at least two reasons. ; I propose a concrete solution. ; The tone is polite and factual. | 80 | Dear Councillor Berge, I am a student at the upper secondary school, and I am writing about the crossing on Station Road. More than two hundred students cross the road there every morning, but there is no light and no speed bump. Last winter two cyclists were injured. In addition, the street light has been broken since November. I would therefore ask the council to consider a crossing with traffic lights. I would be happy to meet you and show you the place. Yours sincerely, Nora Hassan
45 | Write a short speech (90 words or more) for the opening of a youth club. Use repetition and speak directly to the audience. | I speak directly to the audience. ; I use repetition on purpose. ; I end with a sentence people will remember. | 90 | Good evening, everyone. A year ago this room was full of broken chairs. A year ago somebody told us that young people in this town would never bother to paint a wall. Look around you. You painted this wall. You carried those sofas up the stairs, and you argued for three weeks about the colour of the door. This is not the council's house. This is not our parents' house. It is yours. So come in when you are happy, come in when you are not, and please, close the red door gently behind you.
5 | Write a comparison (100 words or more): How would you explain the same news, for example a storm that closes the school, to (a) a friend and (b) readers of a newspaper? Write both texts, then explain two choices you made. | The two texts differ clearly in register. ; The facts are the same. ; I explain two choices, for example word choice and order. | 100 | (a) No school tomorrow!! The storm took half the roof off the gym. Film night at mine? (b) Fjellvik Upper Secondary School will be closed on Thursday after strong winds damaged the roof of the gym late on Tuesday evening. Nobody was injured, according to the head teacher. Classes will be held online. In the message I began with what matters to my friend: a day off. I also used exclamation marks and left out the source. In the article I put the most important facts first, chose neutral words such as "damaged", and told the reader where the information came from.
5 | Write an analytical paragraph (90 words or more) about a scene from a film, a song or a story you know. Use at least two technical terms. | I name the work and the scene. ; I use at least two technical terms correctly. ; I explain the effect. ; I do not only retell the plot. | 90 | In the final scene of the short film we watched in class, the main character stands alone on a railway platform. The scene is shot in one long take from a high angle, so that she seems small and lost among the empty benches. There is no music, only the diegetic sound of rain on the roof. Because nothing distracts us, we begin to notice her hands: she is folding and unfolding the ticket. Without a single line of dialogue the director shows that she has not decided whether to leave. The silence makes her doubt almost physical.
`), "1122334455"]], `
12? You are writing to a person whose name you do not know. How do you begin and end in British English? | Dear Sir or Madam … Yours faithfully | Dear Sir or Madam … Lots of love | Hi there … Yours faithfully | Hello you … Yours sincerely || "Yours faithfully" goes with "Dear Sir or Madam". With a name ("Dear Ms Obi"), use "Yours sincerely".
12? What should come first in an email to a company? | why you are writing | your life story | a joke to break the ice | your telephone number || The reader wants to know at once what it is about.
23R Put the parts of a formal email in the usual order. | Dear Ms Farrell, / I am writing to ask about the evening course in pottery. / Is it open to beginners, and what does it cost? / I look forward to hearing from you. / Yours sincerely, / Daniel Osei || Greeting → purpose → details → polite ending → closing phrase → name.
34F Which changes make a text suit a news article better? | put the most important fact first ; name your source ; use neutral verbs such as "said" | begin with your own opinion ; save the main point for the end || News is often written as an upside-down pyramid: the most important first, details further down.
45? A text will appear on a website together with a photo and a graph. What should the text do? | help the reader see what the photo and the graph mean | describe every single detail in the photo and the graph | repeat all the figures from the graph in full sentences | say nothing at all about the photo and the graph || In a multimodal text, words, pictures and figures share the work.
45? You are going to turn an essay into a talk. What is the most important change? | shorter sentences and clearer signposts for the listener | longer sentences, because you have more time to explain | more footnotes, so that the audience can check the sources | the same text, read aloud exactly as it was written || A listener cannot go back and read again. "First", "my second point" and "to sum up" help.
`, 2);
/* ---------- Bearbeide egne tekster ---------- */
const TILB = eksbank({ content: "ideas, examples and depth", structure: "order, paragraphs and links between them", language: "grammar, vocabulary and register", sources: "where the information comes from, and how it is shown" }, `
You have two paragraphs that make the same point. | structure | the same idea should be in one place
You claim that crime has fallen, but you don't say where you got it from. | sources | a claim like this needs a reference
You write "he go" and "she have" several times. | language | subject and verb do not agree
Your example is good, but you never say what it shows. | content | the explanation is missing
The conclusion comes in the middle of the text. | structure | the order is unclear
You use "gonna" and "stuff" in an academic essay. | language | the register is too informal
You have only written about the advantages, although you were asked to discuss. | content | the other side is missing
The quotation has no quotation marks. | sources | the reader cannot see that the words are not yours
You use the word "interesting" in every second sentence. | language | the choice of words is monotonous
The introduction lists the points in one order, but the text takes them in another. | structure | the plan and the text do not match
Your interpretation is interesting. Which lines in the poem support it? | content | the claim needs evidence from the text
The list of sources is missing the date you visited the website. | sources | the reader must be able to find the same version
You switch between the past and the present tense when you retell the story. | language | choose one tense
The reader needs a sentence that connects paragraph three with paragraph four. | structure | the link is missing
`, { hva: "area", spm: "What is this feedback about?", finn: "Which piece of feedback is about #?", sort: "Sort the feedback.", hint: "Is it about ideas, order, words or sources?" });
const KORTE = R(`
due to the fact that | because | although | before
in the event that | if | when | unless
at this point in time | now | then | soon
a large number of | many | few | all
in spite of the fact that | although | because | if
for the purpose of | to | from | without
has the ability to | can | must | should
in the near future | soon | recently | never
make a decision | decide | discuss | divide
come to the conclusion that | conclude that | doubt that | ask whether
with regard to | about | against | without
on a daily basis | daily | weekly | once
in close proximity to | near | inside | far from
the majority of | most | some | none of
give consideration to | consider | forget | reject
until such time as | until | since | after
it is possible that | perhaps | certainly | rarely
carry out an investigation of | investigate | improve | ignore
`), LANGE = R(`
x | He was late due to the fact that the train had stopped. | He was late because the train had stopped.
x | The museum has the ability to receive a large number of visitors. | The museum can receive many visitors.
x | We came to the conclusion that the plan was too expensive. | We concluded that the plan was too expensive.
x | The team carried out an investigation of the accident. | The team investigated the accident.
x | In my own personal opinion, the ending is weak. | In my opinion, the ending is weak.
x | The room was small in size and green in colour. | The room was small and green.
x | She is a person who never gives up. | She never gives up.
x | It was a strike that lasted for a period of two weeks. | The strike lasted two weeks.
x | There are many students who work at weekends. | Many students work at weekends.
x | They made a decision to postpone the meeting until a later date. | They decided to postpone the meeting.
x | What I want to say is that the law is unclear. | The law is unclear.
x | The book is written in a way that is humorous. | The book is humorous.
`).map(x => [x[1], x[2]]);
const korte = [(r, n) => { const x = r.av(KORTE); return V(`Which word or phrase can replace "${x[0]}"?`, x[1], x.slice(2), `"${stor(x[0])}" = "${x[1]}". The shorter version is just as formal.`, { hint: "The meaning must stay the same." }); },
  (r, n) => { const l = r.trekk(KORTE, 5); return PA("Match each long expression with a shorter one.", l.map(x => [x[0], x[1]]), l.map(x => `${stor(x[0])} = ${x[1]}`), { hint: "Look for the word that carries the meaning." }); },
  (r, n) => { const l = r.trekk(LANGE, 4); return PA("Match each sentence with its shorter version.", l, "Everything that gives no new information can go.", { hint: "Which sentences have the same main point?" }); },
  (r, n) => { const x = r.av(LANGE); return V(`Which sentence is the best edit? ¤ ${x[0]}`, x[1], KLIPP[x[0]], `${x[1]} // The meaning is the same, and every word does a job.`, { hint: "Shorter is better only if nothing important is lost." }); }];
const KLIPP = Object.fromEntries(R(`
He was late due to the fact that the train had stopped. | He was late, the train had stopped. | He was late, although the train had stopped. | The train was late because he had stopped.
The museum has the ability to receive a large number of visitors. | The museum must receive many visitors. | The museum receives a few visitors. | The museum is able to receive a large number of different visitors.
We came to the conclusion that the plan was too expensive. | We discussed whether the plan was too expensive. | We made the plan too expensive. | We came to a conclusion about the plan, which was too expensive for us.
The team carried out an investigation of the accident. | The team caused the accident. | The team was investigated after the accident. | The team carried out an investigation, and it was about the accident.
In my own personal opinion, the ending is weak. | Everybody agrees that the ending is weak. | I personally think, in my opinion, that the ending is weak. | My own ending is weak.
The room was small in size and green in colour. | The room was small and it had a size and a green colour. | The room was green. | The small room was painted green in order to look larger.
She is a person who never gives up. | She is a person, and she never gives up. | She never gave up on a person. | She rarely gives up.
It was a strike that lasted for a period of two weeks. | It lasted two weeks. | The strike began two weeks ago. | It was a strike, and the period of it was two weeks.
There are many students who work at weekends. | There are students. Many work. At weekends. | All students work at weekends. | Many students are there and work at weekends.
They made a decision to postpone the meeting until a later date. | They decided to cancel the meeting. | They postponed the decision. | They made the decision that they would postpone the meeting until later on.
What I want to say is that the law is unclear. | I want to say something about the law. | The law, which I want to say, is unclear. | I am unclear about what I want to say.
The book is written in a way that is humorous. | The book is written by a humorous author. | The book is written in a humorous way of writing. | The author wrote the book as a joke.
`).map(x => [x[0], x.slice(1)]));
ferd({
  id: "e11-rediger", kap: "Argue and write", navn: "Improve your own text", ikon: "✓✗", om: "Vurder utkast, bruk tilbakemeldinger og rett det viktigste først.", rask: TILB.rask,
  hint: "Read it aloud. Where do you stumble?",
  forklar: () => [
    { t: "Gode tekster blir til i **runder**. Rett det store først: Det er bortkastet å pusse på kommaer i et avsnitt du skal stryke.", f: bokser([["Runde 1: innhold", "Svarer teksten på oppgaven? Mangler det belegg?", "bla"], ["Runde 2: struktur", "Er rekkefølgen logisk? Ett poeng per avsnitt?", "gronn"], ["Runde 3: språk", "Setninger, ordvalg, grammatikk, tegn", "lilla"]]) },
    { t: "**Overflødige ord** gjør teksten tung. Stryk alt som ikke gir ny informasjon.", f: feilrett([["Due to the fact that it was raining, we made the decision to stay at home.", "Because it was raining, we decided to stay at home."]]) },
    { t: "Lag din egen **feilliste**. Mange gjør de samme tre–fire feilene hver gang. Søk etter dem med søkefunksjonen.", f: tab([["Typisk norsk feil", "Søk etter"], ["<he have, she do>", "<have, do>"], ["<informations, advices>", "<informations>"], ["<their / there / they're>", "<there>"], ["komma mellom to hele setninger", "<, it · , he · , this>"]]) },
    { t: "Et digitalt hjelpemiddel kan finne feil, men ikke bestemme hva du mener. Godta aldri et forslag du ikke forstår: Da lærer du ingenting, og teksten kan bli feil.", f: feilrett([["The tool said so.", "The tool suggested \"affect\". I checked: I need the verb, so that is right."]]) }
  ]
}, [[TILB.hvilken, "123"], [TILB.sorter, "2345"], [TILB.par, "23"], [TILB.alle, "34"], [korte[0], "123"], [korte[1], "234"], [korte[2], "345"], [korte[3], "45"]], `
1W Fix the verb. | My friends was late for the bus. | My friends were late for the bus. || "Friends" is plural: "were".
1W Fix the capital letters. | On monday I start my norwegian course. | On Monday I start my Norwegian course. || Days and languages have capital letters in English.
1W Fix the spelling of one word. | They forgot there bags on the train. | They forgot their bags on the train. / They left their bags on the train. || "Their" shows who owns something. "There" is a place.
1W Fix the noun. | She gave me some good advices. | She gave me some good advice. / She gave me good advice. / She gave me a piece of good advice. || "Advice" is uncountable in English.
12W Write the sentence with only four words, without changing the meaning. | I am of the opinion that he is wrong. | I think he's wrong. / I believe he's wrong. / I think he is wrong. / I believe he is wrong. / He is wrong, I think. || "I am of the opinion that" says no more than "I think". Four words are enough: "I think he's wrong." >> Begin with "I think".
12? Which sentence says the same with fewer words? ¤ At this point in time we do not have the ability to help. | We cannot help now. | We could have helped at an earlier point in time. | We do not want to help at this point. | We will be able to help at some point. || "At this point in time" = now. "Have the ability to" = can.
12? Which sentence says the same with fewer words? ¤ In spite of the fact that she was tired, she continued to work. | Although she was tired, she worked on. | Because she was tired, she stopped working. | She was tired of working all the time. | She worked until she became tired. || "In spite of the fact that" = although.
12? Which sentence says the same with fewer words? ¤ The reason why I am late is because of the fact that the bus broke down. | I am late because the bus broke down. | I was late, and then the bus broke down. | The bus is late because it broke down. | The reason is that I broke down on the bus. || "The reason why … is because" says the same thing twice.
23? Which word can be removed without changing the meaning? ¤ The two twins returned back to the same school. | back | twins | same | school || "Return" already means "go back". ("Two" is also unnecessary, since twins are two.)
23M Which sentence should be moved to a new paragraph? | Cycling is a cheap way to travel. / You need no ticket and no petrol. / A second-hand bike costs less than a monthly bus pass. / Cycling is also good for your health. | 3 || The first three are about money. Health is a new point.
23? The spell checker has not marked anything in this sentence. What is wrong? ¤ I could not except his apology. | "Except" should be "accept". | "Could not" should be "couldn't". | "Apology" should be "apologize". | Nothing is wrong with the sentence. || Both words exist, so the spell checker is silent. "Accept" means to say yes to something.
23? The spell checker has not marked anything in this sentence. What is wrong? ¤ She past the test last week. | "Past" should be "passed". | "Week" should be "weak". | "Test" should be "text". | Nothing is wrong with the sentence. || "Passed" is the verb, and "past" is a noun, an adjective or a preposition.
34? Which version is best suited to a formal essay? ¤ The kids can't get why the rules are so dumb. | The children do not understand why the rules are so strict. | The kids don't understand why the rules are so silly. | The children can't get why the rules are so unreasonable. | The kids cannot comprehend why the rules are so dumb. || Everything must match: "children", "do not" and "understand". One formal word is not enough if the rest is slang.
34R Put the steps of the writing process in a sensible order. | Read the task and underline what you are asked to do. / Collect ideas and find sources. / Make an outline with one point per paragraph. / Write a draft without stopping at every mistake. / Revise content and structure. / Correct language and punctuation. || Large changes come before small ones.
34F You have got this comment: "Interesting, but I don't see how paragraph 3 answers the question." What are good ways to use it? | add a sentence that links the paragraph to the question ; remove the paragraph if it is not relevant | correct the commas in paragraph 3 ; make the letters larger || The comment is about content and relevance, not about language.
34? Which version has the best flow? | Although the film was made in 1954, it feels modern because the dialogue is so quick. | The film was made in 1954. It feels modern. The dialogue is quick. The film is good. | The film was made in 1954, it feels modern, the dialogue is quick, it is good. | Made in 1954 and it feels modern and because the dialogue which is quick. || The first shows how the ideas are related. The second is choppy, the third has comma splices, and the last is not a sentence.
45? Which question is the most useful when you revise an argument? | What would somebody who disagrees say here? | How many words are there in this paragraph? | Have I used enough difficult words? | Does the font look serious enough? || The strongest texts have already answered the objections.
45? A student writes: "The poem is about death, as we can see in the poem." What is the main weakness? | It gives no evidence from the text. | It uses the present tense. | It mentions the topic too early. | It is too short to be a sentence. || "As we can see in the poem" points to nothing. Quote the line.
45Y Choose the most precise verb in each sentence. | The author [implies|says|does] that the mother is lying, without writing it directly.¶The figures [contradict|are against|don't like] his claim.¶The chapter [explores|has|is about to] what it means to belong. || Precise verbs do more work: "imply" means to say something indirectly.
45? You use an AI tool to improve your text, and the teacher's rules allow it. What should you do afterwards? | Check facts and meaning, and say how you used the tool. | Hand it in at once, because the text is now free of mistakes. | Delete your first draft, so that nobody can compare them. | Translate it back into Norwegian to hide the changes. || You are responsible for everything in the text. Keep your drafts and be open about what help you have had.
5F Which changes improve this sentence? ¤ There are many people who think that maybe the rules should possibly be changed. | remove "maybe" or "possibly" ; replace "There are many people who" with "Many people" | add "perhaps" after "think" ; begin with "I just want to say that" || "Many people think that the rules should be changed." One hedge is enough, if you need it at all.
5W Turn the passive sentence into an active one. | The bridge was designed by two students. | Two students designed the bridge. || The active version is shorter and shows who did it. The passive is useful when the doer is unknown or unimportant.
5W Remove the comma splice with a full stop. | The study was small, it had only forty participants. | The study was small. It had only forty participants. || Two complete sentences cannot be joined by a comma alone. A semicolon would also be possible: "The study was small; it had only forty participants."
`, 3);
/* ---------- Kilder ---------- */
const PAAL = eksbank({ "strong source": "written by somebody who knows the field, with evidence you can check", "source to be careful with": "somebody has an interest in what you believe, or there is no evidence" }, `
A report from a national statistics office | strong source | public body with an open method
A post by an anonymous account | source to be careful with | nobody is responsible for the content
A textbook published by a university press | strong source | experts have checked it
A soft drink company's page about sugar and health | source to be careful with | the company earns money on the answer
A research article that other scientists have reviewed | strong source | peer-reviewed
A video called "What they DON'T want you to know" | source to be careful with | it plays on suspicion instead of evidence
An encyclopedia article written by a named professor | strong source | name, expertise and responsibility
A screenshot of a newspaper headline without a link | source to be careful with | it may be edited or taken out of context
A customer review on a web shop's own page | source to be careful with | it may be selected or paid for
The published minutes of a debate in parliament | strong source | a primary source: this is what was actually said
A chain message that asks you to share it with everyone | source to be careful with | no author and no evidence
An interview with an eyewitness, compared with two other accounts | strong source | several sources support each other
`, { hva: "source", spm: "What kind of source is this?", sort: "Sort the sources.", hint: "Who is behind it, and what do they gain if you believe it?" });
const SIT = eksbank({ quotation: "the exact words, in quotation marks, with a reference", paraphrase: "the idea in your own words, still with a reference", plagiarism: "someone else's words or ideas without a reference" }, `
According to Okoro (2019), young people read more than adults believe. | paraphrase | own words and a reference
Okoro (2019) writes that "the silent reader is not a non-reader" (p. 14). | quotation | exact words, marked, with a page number
The silent reader is not a non-reader, and that is important to remember. | plagiarism | Okoro's exact words without marks or name
"Rivers do not read maps," as Lindqvist puts it (2015, p. 3). | quotation | exact words in quotation marks
Lindqvist (2015) points out that nature ignores national borders. | paraphrase | the idea in new words, with the source
As I have always said, rivers do not read maps. | plagiarism | the student takes the credit for Lindqvist's words
One study found that four out of ten had changed their minds (Mensah, 2021). | paraphrase | a result retold with a reference
Mensah concludes that "certainty is often a lack of information" (2021, p. 88). | quotation | exact words with a page number
I have found out that four out of ten people change their minds. | plagiarism | it was Mensah's study that found it
`, { hva: "use of a source", spm: "Imagine that Okoro, Lindqvist and Mensah have written the ideas used here. What do we call this use of a source?", finn: "Which of these is an example of #?", sort: "Sort the sentences. (Okoro, Lindqvist and Mensah had the ideas first.)", hint: "Are there quotation marks? Is there a name?" });
ferd({
  id: "e11-kilder", kap: "Argue and write", navn: "Sources and citation", ikon: "[1]", om: "Finn, vurder og oppgi kilder ryddig og ærlig.", rask: SIT.rask,
  hint: "Who has said it, and can the reader find it?",
  forklar: () => [
    { t: "Kilder har to jobber: De gir deg **kunnskap**, og de lar leseren **kontrollere** det du skriver.", f: bokser([["Hvem?", "Navn, fagområde, organisasjon", "bla"], ["Hvorfor?", "Informere, selge, overtale?", "gronn"], ["Når?", "Er det gammelt nytt?", "oransje"], ["Støttes det av andre?", "Finn minst én uavhengig kilde til", "lilla"]]) },
    { t: "Et **sitat** er ordrett og står i anførselstegn. En **parafrase** er tanken med dine egne ord. Begge trenger kilde.", f: linjer([[["\"Rivers do not read maps\"", "bla", "ordrett"], ["(Lindqvist, 2015, p. 3).", "gronn", "kilde med side"]], [["Nature ignores national borders", "lilla", "egne ord"], ["(Lindqvist, 2015).", "gronn", "kilde"]]]) },
    { t: "Sitatet skal inn i **din egen setning**. Tre måter:", f: tab([["Mønster", "Eksempel"], ["navn + verb + sitat", "<Okoro argues that \"reading is listening\" (2019, p. 7).>"], ["navn, verb: sitat", "<Okoro is clear: \"Reading is listening\" (2019, p. 7).>"], ["vev inn noen få ord", "<Okoro compares reading to \"listening\" (2019, p. 7).>"]]) },
    { t: "Vanlig feil: å bytte ut noen få ord og kalle det en parafrase. Lukk kilden, forklar tanken høyt for deg selv, og skriv det du sa.", f: feilrett([["Quiet readers are not non-readers.", "Okoro (2019) reminds us that people may read a lot without telling anyone."]]) }
  ]
}, [[PAAL.hvilken, "12"], [PAAL.sorter, "123"], [PAAL.alle, "12"], [SIT.hvilken, "234"], [SIT.sorter, "345"]], `
12? Which question should you ask first about a website? | Who is responsible for the content? | How many pictures and videos does it have? | How long is the text? | Does it load quickly? || Without a sender you cannot judge the purpose or the expertise.
12P Match the word with its meaning. | bias = a tendency to favour one side ; reliable = something you can trust ; author = the person who has written it ; purpose = the reason why it was written || You need these words when you evaluate sources in English.
12? You search for "why school uniforms are bad". What is the problem with this search? | It mostly finds texts that share the opinion in the question. | It is too long, so the search engine will only use the last word. | It gives results in Norwegian, because school uniforms are rare here. | It finds only research articles that are hard to read. || Neutral words such as "school uniforms effects research" give a broader picture.
23? What is a primary source? | something from the time itself, such as a diary or a speech | the first result that appears when you use a search engine | a source written for young children in primary school | the source that you have used more than all the others || A secondary source is written later, about the primary sources.
23K Primary or secondary source for an essay about soldiers in the First World War? | Primary: a letter from a soldier in 1916 ; a photograph taken in a trench ; a diary from a field hospital | Secondary: a history book from 2014 ; a documentary with historians ; an encyclopedia article || Primary sources come from the time itself. Secondary sources interpret them.
23F What must be in a reference to a website? | the author or organisation ; the title ; the address (URL) | the number of visitors ; the colour of the page || The date is also needed: when it was published, and often when you read it.
34Y Weave the quotation into the sentence. | Mensah [argues|argue|arguing] that certainty is often "a lack of information" [(2021, p. 88)|2021 p 88|see Mensah's book], [which|who|what] suggests that doubt can be a strength. || Verb in the present tense, reference in brackets, and then your own interpretation.
34R Put the parts of this entry in a source list in the usual order. | Mensah, K. / (2021). / How certain are we? / Harbour Press. || Author, year, title, publisher. This is the order in APA style, and other styles are similar. Every source you mention in the text must be on the list.
45F Which rules apply to the list of sources at the end of an essay? | The entries stand in alphabetical order by author. ; Every source mentioned in the text is on the list. ; All the entries follow the same style. | Only books need to be on the list. ; The source you liked best stands first. || The reader should be able to go from "(Mensah, 2021)" in the text to the full entry on the list, and from there to the source itself.
34? How do you show that you have left out words from a quotation? | with three dots, often in square brackets: […] | with a question mark in brackets after the quotation: (?) | with a line under the text | you do not have to show it at all || "The river […] does not read maps." You may not change the meaning when you shorten.
34? What is wrong here? ¤ Pollution is a problem. "The air in the city has become much worse" (Brown, 2018, p. 5). There are many cars. | The quotation is neither introduced nor explained. | The quotation should never have a page number placed after it. | The quotation is too short to be used in an academic essay. | The author's first name must always be written in full. || We call this a dropped quotation. Say who claims it, and what it shows.
34? Which is the best paraphrase? ¤ "Children who grow up with two languages switch between them without effort" (Silva, 2017). | Silva (2017) claims that bilingual children move easily from one language to the other. | Children who grow up with two languages change between them without effort. | Silva (2017) claims that children who grow up with two languages switch between them without effort. | Silva (2017) has shown that two languages are always better than one. || The first uses new words and a new structure and names the source. The last one changes the meaning.
45? Two reliable sources give different figures for the same thing. What is the best solution? | Explain why they differ (year, definition or method). | Choose the higher figure, because it makes a stronger point. | Work out the average of the two and leave out the sources. | Leave the topic out of your essay completely. || Different figures are often both right, because they measure different things.
45F Which claims need a source? | One in three students skips breakfast. ; The novel sold two million copies in its first year. ; Researchers disagree about the causes. | London is the capital of the United Kingdom. ; In my opinion, the ending is too sweet. || Common knowledge and your own opinions need no source. Figures, results and other people's ideas do.
45? A chatbot gives you a quotation with an author, a title and a page number. What should you do? | Find the original text: the reference may be invented. | Use it, because a page number proves that it is real. | Use it, but leave out the page number to be on the safe side. | Ask the chatbot whether it is certain that it is correct. || Language models can produce references that look right but do not exist. Only the original text can tell you.
45F What makes a source biased? | The author earns money if you agree. ; Only one side is allowed to speak. | The author has studied the field for years. ; The text has a list of references. || Bias does not always mean that the facts are wrong, but you should check what has been left out.
5? You read a text that quotes a famous study. You have not read the study yourself. What do you do? | Find the study, or make it clear that you quote it from the text you have read. | Refer to the study as if you had read all of it yourself, since it is well known. | Say nothing about the text you have read, since it is only a middleman. | Write that the study is famous, so that no further reference is needed. || This is called secondary citation: "Lee (2001), cited in Brown (2018)". It is best to find the original.
5? A statistic is correct, but still misleading. How is that possible? ¤ "Crime in the village has risen by 100 per cent." | It may have risen from one case to two. | A percentage can never be higher than 99. | Villages are not allowed to publish figures. | The word "crime" has no fixed meaning at all. || Ask for the actual numbers behind the percentage.
`, 3);
/* ============================================================ THE ENGLISH-SPEAKING WORLD ============================================================ */
const SPTID = tidsbank(`
449 | According to tradition, Germanic tribes begin to settle in Britain
793 | Vikings attack the monastery of Lindisfarne
1066 | William of Normandy conquers England, and French becomes the language of power
1476 | William Caxton sets up the first printing press in England
1607 | Jamestown, the first permanent English settlement in North America, is founded
1755 | Samuel Johnson publishes his great English dictionary
1788 | The first British convict ships arrive in Australia
1828 | Noah Webster publishes his American dictionary, with spellings such as "color"
1922 | The BBC starts radio broadcasts
1947 | India becomes independent, and English remains in use beside Hindi and other languages
1991 | The first website goes online, with its text in English
`);
const OPPHAV = eksbank({ "Old Norse": "the language of the Vikings, spoken in large parts of northern and eastern England", French: "the language of the ruling class after 1066", Latin: "the language of the Church and of learning", "Old English": "the Germanic language of the Anglo-Saxons", Hindi: "one of the languages the British met in India", "Aboriginal languages": "the first languages of Australia" }, `
sky | Old Norse | from «sky», which meant cloud
egg | Old Norse | the old English word was "ey"
window | Old Norse | from vindauga, "wind eye", as in Norwegian «vindu»
justice | French | words for law came with the Normans
beef | French | compare modern French "bœuf"
government | French | words for power came with the Normans
bread | Old English | an everyday word that has survived, related to «brød»
house | Old English | related to «hus»
water | Old English | related to «vann» and German "Wasser"
shampoo | Hindi | from a word for pressing and massaging
bungalow | Hindi | a house "in the Bengal style"
jungle | Hindi | from a word for wild, uncultivated land
kangaroo | Aboriginal languages | from Guugu Yimithirr in Queensland
boomerang | Aboriginal languages | from a language in the Sydney area
curriculum | Latin | a word from the world of learning
veto | Latin | "I forbid"
campus | Latin | the Latin word for field
knife | Old Norse | from knífr, as in Norwegian «kniv»
parliament | French | from "parler", to speak
husband | Old Norse | from húsbóndi, the master of the house
folk | Old English | the same word as «folk»
`, { hva: "origin", spm: "Which language did English get this word from?", finn: "Which of these words did English get from #?", sort: "Sort the words by where English got them from.", hint: "Everyday words are often Germanic. Words for law and power are often French." });
ferd({
  id: "e11-verdensspraak", kap: "The English-speaking world", navn: "How English went global", ikon: "GB+", om: "Fra en øy ved Nordsjøen til hele verden: hvorfor akkurat engelsk?", lang: true, andel: .6, rask: r => { const x = r.av(OPPHAV.X); return { q: en(`English got "${x.e}" from …`), svar: x.k, feil: andre(r, OPPHAV.N, x.k, 3) }; },
  hint: "Think about who had power, trade and technology at the time.",
  forklar: () => [
    { t: "Engelsk ble ikke et verdensspråk fordi det er lettere eller bedre enn andre språk. Det handler om **makt**: først militært og økonomisk, så teknologisk og kulturelt.", f: tidsl([["ca. 450", "Germanske stammer tar med seg språket sitt til Britannia"], ["1066", "Normannerne gir engelsk tusenvis av franske ord"], ["1600–1900", "Kolonier: språket følger skip, soldater og handel"], ["etter 1945", "USA blir ledende i økonomi, film, musikk og teknologi"]]) },
    { t: "Derfor er engelsk en **blanding**. Hverdagsordene er germanske og ligner norsk. Ordene for lov, makt og finere mat er ofte franske.", f: tab([["Germansk", "Fransk/latin"], ["<ask>", "<question, interrogate>"], ["<king>", "<sovereign>"], ["<sheep>", "<mutton>"], ["<freedom>", "<liberty>"]]) },
    { t: "Man deler ofte landene i tre sirkler, etter språkforskeren Braj Kachru.", f: bokser([["<Inner circle>", "Morsmål for de fleste: Storbritannia, Irland, USA, Canada, Australia, New Zealand", "bla"], ["<Outer circle>", "Tidligere kolonier der engelsk brukes i skole, rett og styre: India, Nigeria, Kenya, Singapore", "gronn"], ["<Expanding circle>", "Fremmedspråk: Norge, Brasil, Japan", "oransje"]]) },
    { t: "Det finnes langt flere som har engelsk som **andrespråk eller fremmedspråk** enn som morsmål. Når en nordmann og en brasilianer snakker engelsk sammen, er det et <lingua franca>: et fellesspråk." },
    { t: "Vanlig feil: å fortelle historien som en ren suksess. Språket ble også **påtvunget**, og mange urfolksspråk døde ut eller ble truet.", f: feilrett([["English spread because everybody wanted to learn it.", "English spread through trade and technology, but also through conquest and schools that banned other languages."]]) }
  ],
  tekster: tekster(`
# Three Words for One Thing
English often has three words where other languages have one. You can *ask* somebody, you can *question* them, or you can *interrogate* them. The first word is Old English, the second came from French, and the third is from Latin.

The reason is history. After 1066 England had three languages at the same time. Ordinary people spoke English, the lords spoke French, and the Church wrote in Latin. The languages did not simply replace each other. They were laid on top of each other, like layers of paint.

You can still hear the class difference. The short Germanic word sounds warm and direct. The French word sounds polite, and the Latin word sounds official or cold. Nobody has ever been *interrogated* by a friend.
:? Which language did the lords speak after 1066? | French | English | Latin | Norse || They came from Normandy in France.
:? What is the image "like layers of paint" meant to show? | The old words are still there under the new ones. | English is a very colourful and artistic language. | The new languages completely removed the old one. | The lords painted over the signs written in English. || The languages lie on top of each other, so English has several words for the same thing.
:? Which pair follows the pattern Germanic – French? | begin – commence | commence – begin | initiate – start | inquire – ask || "Begin" is Old English. "Commence" is from French and sounds more formal.
:? What is the point of the last sentence? | Words from Latin can sound official and unfriendly. | Friends never ask each other any questions. | The word "interrogate" is no longer in use. | Friends in England used to speak Latin to each other. || "Interrogate" belongs in a police station.
:F Which statements agree with the text? | Synonyms can have different tones. ; England once had three languages in use. | English borrowed no words after 1066. ; Latin was mostly spoken by farmers. || The Church wrote in Latin, and English borrowed thousands of words after 1066.
# The Accidental Spelling
Why is *knight* spelled with a *k* that nobody says? Because people once said it. In the Middle Ages the *k* was pronounced, and so was the *gh*.

Then two things happened at about the same time. From 1476 books were printed in England, and printers slowly began to agree on how words should be spelled. Meanwhile, people changed the way they spoke. Between about 1400 and 1700 the long vowels moved, so that a word such as *name*, which used to sound more like Norwegian «na-me», got the sound it has today. We call this the Great Vowel Shift.

The spelling froze while the speech kept moving. Modern English spelling is, in a way, a photograph of how people spoke five hundred years ago.
:? Why does "knight" have a silent k? | The k used to be pronounced. | A printer made a spelling mistake. | The word was borrowed from Norwegian. | It makes the word look more elegant. || The spelling shows an older pronunciation. Compare Norwegian «knekt», where we still say the k.
:? What was the Great Vowel Shift? | a change in how long vowels were pronounced | a new alphabet with more vowels in it | a law about how words had to be spelled | a kind of machine that was used by printers || It happened gradually, roughly between 1400 and 1700.
:? What does the text mean by "the spelling froze"? | Printed books made spelling more fixed. | People stopped writing in the winter. | Nobody was allowed to print new words. | Everyone spelled words as they wished. || When many copies look the same, readers get used to one spelling.
:? What does the metaphor "a photograph" express? | Spelling shows us the past, not the present. | Spelling is as exact as a modern camera. | Old books contained a large number of pictures. | Spelling changes a little every single day. || A photograph holds on to a moment that has passed.
:M Which sentence sums up the main idea? | From 1476 books were printed in England. / The spelling froze while the speech kept moving. / We call this the Great Vowel Shift. | 1 || Everything else in the text explains this sentence.
# A Useful Language
At a small airport in northern Brazil, a pilot from Poland talks to a controller from Brazil. Neither of them has English as a first language, but the conversation is in English. It has to be: English is the shared language of international aviation.

The same thing happens in laboratories, on container ships and in online games. Most conversations in English in the world today probably take place without a single native speaker in the room.

This changes the language. Speakers from different countries avoid idioms such as *it's raining cats and dogs*, because they only cause trouble. They speak more slowly, repeat themselves and check that the other person has understood. Some researchers who study such conversations point to something surprising: when misunderstandings do occur, it is often the native speaker who causes them.
:? What is English used as in the example from the airport? | a lingua franca | a secret code | a first language | a dialect || A lingua franca is a shared language between people with different first languages.
:? Why do these speakers avoid idioms? | because idioms are hard to understand literally | because idioms are forbidden at airports | because idioms are impolite in Portuguese | because idioms are only used in older written texts || "It's raining cats and dogs" means nothing if you do not already know it.
:? Why might native speakers cause misunderstandings? | They may use idioms and speak fast without thinking about it. | They have usually learned less grammar than others at school. | They always refuse to speak to people from other countries. | They have never worked at airports or in laboratories. || Those who have learned English as a foreign language are used to adapting.
:? What does the text suggest about the ownership of English? | It no longer belongs only to those who grew up with it. | The language belongs to pilots and people who work on ships. | Only native speakers should decide how the language is used. | Nobody should use English unless they speak it perfectly. || When most users have another first language, they also shape the language.
:M Which sentence is a claim that the writer is careful about? | At a small airport in northern Brazil, a pilot from Poland talks to a controller from Brazil. / Most conversations in English in the world today probably take place without a single native speaker in the room. / They speak more slowly. | 1 || "Probably" is a hedge: it shows that nobody has counted.
# The Language of the School
In the 1960s, when many African countries became independent, writers faced a question: Which language should we write in?

The Nigerian author Chinua Achebe chose English. He believed that the language could carry his African experience, but that it would have to be a new English, changed to suit its African surroundings.

The Kenyan author Ngũgĩ wa Thiong'o saw it differently. He had been to a school where pupils were punished for speaking Gikuyu, their own language. After several novels in English he decided to write his fiction in Gikuyu instead. For him, language was not just a tool. It was a way of seeing the world, and the colonists had tried to take it from the children first.

Neither of them was wrong. They gave two answers to the same loss.
:? What did Achebe believe about English? | It could be reshaped to express African experience. | It should be banned from all African schools. | It was the only language with real literature. | It had to be used exactly as it was used in Britain. || He wanted "a new English".
:? Why did Ngũgĩ change language? | He saw language as part of freedom from colonial rule. | He had forgotten most of the English he had learned. | His publisher in London had asked him to change his language. | He wanted to sell more books in Britain and the USA. || For him, the loss of language was part of the colonisation.
:? What does "the colonists had tried to take it from the children first" mean? | Schools were used to remove the local languages. | Children's books were stolen from the schools. | Children were the first ones who learned Gikuyu. | The colonists wanted to learn from the children. || Punishing pupils for speaking their own language was a common method in many colonies.
:? Which attitude does the writer of the text take? | respect for both answers | support for Achebe only | support for Ngũgĩ only | anger at both of them || "Neither of them was wrong."
:? Which circle do Nigeria and Kenya belong to in Kachru's model? | the outer circle | the inner circle | the expanding circle | none of the circles || English has an official role there after colonial rule, but most people have another first language.
`)
}, [[OPPHAV.hvilken, "12"], [OPPHAV.sorter, "1234"], [OPPHAV.par, "23"], [SPTID.rekke, "2345"], [SPTID.par, "345"]], `
12? Why does Norwegian have so many words in common with English? | Both languages are Germanic, and the Vikings added more words. | Norwegians taught the English how to read and write in the Middle Ages. | Both languages come directly from Latin. | English was once the official language of Norway. || They have a common ancestor, and contact in the Viking Age gave words such as "sky", "knife" and "husband".
23? Which country has most to do with the position of English after 1945? | the United States | Australia | the Republic of Ireland | Canada || American economy, film, music, science and technology made English useful everywhere.
23F Which factors helped English to spread? | the British Empire ; American popular culture ; trade and shipping | a simple spelling system ; a world language law || No law has made English the world language, and the spelling is anything but simple.
34P Match each country with its circle. | New Zealand = inner circle: most people have it as a first language ; India = outer circle: official role after colonial rule ; Norway = expanding circle: learned as a foreign language || The model was made by the linguist Braj Kachru in the 1980s. It is a simplification: the lines are not always clear.
45? What is a common criticism of the dominance of English? | It can push smaller languages out of science and media. | It makes it impossible for people to learn other languages. | It has made all other languages in Europe illegal. | It is spoken by so few people that it is not useful. || Researchers call this domain loss: a language is no longer used in certain areas.
45? What does it mean that English is "a language without an owner"? | Many different groups use it and change it. | Nobody speaks it as a first language any more. | It has no grammar and no dictionaries of its own. | It is protected by the United Nations. || More people have it as an additional language than as a first language.
`, 2);
/* ---------- Historie og mangfold ---------- */
const HTID = tidsbank(`
1607 | English colonists found Jamestown in Virginia
1776 | The American Declaration of Independence is signed
1807 | Britain bans the slave trade
1833 | Parliament passes a law to abolish slavery in most of the British Empire
1840 | The Treaty of Waitangi is signed between Māori chiefs and the British Crown
1845 | The Great Famine begins in Ireland
1865 | Slavery is abolished in the whole of the United States
1893 | New Zealand becomes the first self-governing country to give women the vote
1920 | Women win the right to vote across the United States
1947 | India and Pakistan become independent
1948 | The ship Empire Windrush brings Caribbean migrants to Britain, and apartheid begins in South Africa
1955 | Rosa Parks refuses to give up her seat on a bus in Montgomery
1964 | The Civil Rights Act is passed in the USA
1994 | Nelson Mandela becomes president after South Africa's first democratic election
1998 | The Good Friday Agreement is signed in Northern Ireland
2008 | Australia's prime minister apologises to the Stolen Generations
`);
const BEGR = ordbank(`
colony | an area ruled by another country, usually far away | koloni | Jamaica was a British [colony|company|county] until 1962.
slavery | the system of owning people and forcing them to work | slaveri | [Slavery|Sleeping|Service] was abolished in the USA in 1865.
independence | freedom from being ruled by another country | selvstendighet | Kenya gained its [independence|dependence|indifference] in 1963.
settler | a person who moves to live in a new area, often taking land from others | nybygger | The [settlers|sellers|setters] built farms on land that the Cherokee had used for centuries.
indigenous | belonging to the people who lived in a place first | urfolks-, opprinnelig | The Māori are the [indigenous|industrious|ingenious] people of New Zealand.
segregation | keeping groups of people apart by law or habit | raseskille | Under [segregation|integration|graduation], Black and white children went to different schools.
immigrant | a person who has come to live in a new country | innvandrer | Many Irish [immigrants|instruments|emperors] settled in Boston.
treaty | a written agreement between nations or peoples | traktat, avtale | The two sides signed a peace [treaty|treat|theory].
heritage | the traditions and history that a group shares | kulturarv | The festival celebrates the city's African [heritage|hermitage|average].
census | an official count of a population | folketelling | According to the [census|sense|senses], the city has two million inhabitants.
multicultural | made up of people from many cultures | flerkulturell | Toronto is a truly [multicultural|agricultural|single] city.
assimilation | when a group is absorbed into the majority and loses its own culture | assimilering | The schools were part of a policy of [assimilation|assistance|imagination].
descendant | a person who comes from a certain ancestor | etterkommer | She is a [descendant|defendant|detergent] of enslaved people from Virginia.
reconciliation | making peace after a conflict or an injustice | forsoning | South Africa set up a Truth and [Reconciliation|Recreation|Recognition] Commission.
`, "word");
ferd({
  id: "e11-historie", kap: "The English-speaking world", navn: "History behind today", ikon: "1607", om: "Koloni, slaveri, borgerrettigheter og urfolk: hvorfor samfunnene er som de er.", lang: true, andel: .5, rask: BEGR.rask,
  hint: "Ask what happened first, and what it led to.",
  forklar: () => [
    { t: "For å forstå et samfunn i dag må du ofte se bakover. Spør: **Hvem kom, hvem var der fra før, og hvem bestemte?**", f: tidsl([["1607", "Jamestown: engelske kolonister i Virginia"], ["1619", "De første afrikanerne som er tatt til fange, kommer til Virginia"], ["1865", "Slaveriet avskaffes i USA etter borgerkrigen"], ["1964", "<Civil Rights Act>: loven forbyr diskriminering"]]) },
    { t: "Lover endrer seg fortere enn liv. Slaveriet tok slutt i 1865, men i sørstatene kom nye lover om **raseskille** (<segregation>), og de varte til 1960-årene.", f: linjer([[["1865", "rod", "<slavery ends>"], "→", ["1870s–1960s", "oransje", "<segregation>"], "→", ["1964", "gronn", "<equal by law>"]]]) },
    { t: "**Urfolk** i Nord-Amerika, Australia og New Zealand mistet land, og mange barn ble tatt fra familiene sine for å bli som majoriteten. Det kalles <assimilation>.", f: bokser([["USA og Canada", "Kostskoler der barna ikke fikk snakke sitt eget språk", "rod"], ["Australia", "<the Stolen Generations>", "oransje"], ["New Zealand", "<Treaty of Waitangi>, 1840: to språkversjoner som ikke sier det samme", "bla"]]) },
    { t: "Skriv presist og med respekt. Mange sier nå <enslaved people> i stedet for <slaves>, fordi ordet da beskriver noe som ble *gjort* mot dem, ikke hvem de *var*." }
  ],
  tekster: tekster(`
# A Seat on the Bus
On 1 December 1955, Rosa Parks was on her way home from work in Montgomery, Alabama. When the seats for white passengers were full, the driver ordered her and three others to stand up. The others moved. Parks did not, and she was arrested.

She is often described as a tired woman who had simply had enough. That is not the whole story. Parks had been active in the civil rights movement for more than ten years, and she knew very well what she was doing. "The only tired I was, was tired of giving in," she wrote later.

The Black population of Montgomery refused to use the buses for 381 days. They walked, cycled and shared cars. In the end the Supreme Court ruled that segregation on the buses was against the constitution. The leader of the boycott was a young minister named Martin Luther King Jr.
:? Why was Rosa Parks arrested? | She refused to give up her seat. | She had not bought a ticket. | She had attacked the driver of the bus. | She organised an illegal march. || The driver ordered her to stand up, and she stayed where she was.
:? What common idea about Parks does the text correct? | that she acted only because she was tired | that she lived in Montgomery, Alabama | that she was on her way home from work | that the Supreme Court had to decide || She was an experienced activist.
:? What does "tired of giving in" mean? | She no longer accepted being treated as inferior. | She had worked too many hours in the same week. | She did not want to help other passengers any more. | She was bored with the discussions in the movement. || "Give in" means to accept a demand. She plays on two meanings of "tired".
:? Why was the boycott effective? | The bus company lost passengers, and the case went to court. | The passengers bought their own buses in another state. | The bus drivers in Montgomery joined the boycott from the first day. | The bus company moved all its buses to another city. || A boycott puts economic pressure on those who are responsible.
:F Which words describe the method of the boycott? | non-violent ; organised ; long-lasting | secret ; violent || 381 days of walking and sharing cars.
# The Treaty with Two Meanings
On 6 February 1840, representatives of the British Crown and a number of Māori chiefs signed a treaty at Waitangi in New Zealand. More than five hundred chiefs signed it in the months that followed.

There were two versions, one in English and one in Māori, and they did not say the same thing. In the English version the chiefs gave the Queen *sovereignty*, that is, full power over the country. In the Māori version the word was *kāwanatanga*, which is closer to "governance". The chiefs were also promised that they would keep authority over their lands and treasures.

Many Māori therefore believed that they had agreed to share power. The British believed that they had been given the country. Land was sold, taken and fought over. Since 1975 a tribunal has looked into cases where the treaty was broken, and several tribes have received land and money. Waitangi Day is New Zealand's national day.
:? What was the problem with the treaty? | The two versions did not have the same meaning. | It was never signed by any Māori chiefs. | It was written in English only and never translated. | Nobody knows when or where it was signed. || "Sovereignty" and "kāwanatanga" are not the same.
:? What had many Māori chiefs understood that they agreed to? | sharing power with the British | leaving the islands for good | becoming British soldiers | selling all their land at once || They were promised authority over their own lands and treasures.
:? What is the task of the tribunal set up in 1975? | to examine cases where the treaty was broken | to translate the treaty into more languages | to decide the date of the national day | to choose the prime minister of New Zealand || It is called the Waitangi Tribunal.
:? Why is this text relevant to language learning? | It shows that a translation can have political consequences. | It proves that Māori is more difficult than English. | It shows that treaties should always be written and signed by hand. | It proves that English has no word for "governance". || One word decided who had the power over a country.
:M Which sentence states the result of the misunderstanding? | There were two versions. / Land was sold, taken and fought over. / Waitangi Day is New Zealand's national day. | 1 || The two sides acted on two different understandings.
# Hunger and Ships
In 1845 a disease destroyed the potatoes in Ireland. Millions of poor families ate little else. The harvest failed again and again, and by the early 1850s about one million people had died of hunger and illness. At least another million had left the country.

Ireland was then ruled from London. Food was still exported from the island while people starved, and the government's help was often too little and came too late. For many Irish people the famine was therefore not only a natural disaster but also a political one.

Those who left went mostly to North America and to cities such as Liverpool. In the USA the Irish were met with prejudice and took the hardest jobs. A few generations later their descendants had become mayors, police chiefs and presidents. Ireland, on the other hand, still has fewer inhabitants on the whole island than it had before the famine.
:? What caused the famine to begin? | a disease that attacked the potatoes | a war between Ireland and England | a storm that destroyed the ships with food | a law against growing potatoes || The potato was the main food of the poor.
:? Why do many call the famine a political disaster as well? | Food was exported, and the help was not good enough. | Ireland was an independent country with a weak leader. | The politicians had planted the wrong kind of potatoes. | The government in London had forbidden people to leave. || Nature started it, but political choices made it worse.
:? What does the last sentence tell us about Ireland? | The population has never fully recovered. | The famine has not come to an end yet. | Nobody has moved to Ireland since then. | The island has become smaller over time. || There were more than eight million people on the island in 1841.
:? How did the position of Irish Americans change? | from discrimination to positions of power | from great wealth to poverty | from farmers to sailors | from popular and welcome guests to unwanted ones || They began with the hardest jobs, and their descendants became mayors and presidents.
:? Which Norwegian parallel is the most relevant? | the emigration to America in the nineteenth century | the end of the union with Sweden in the early twentieth century | the discovery of oil and gas in the North Sea | the many battles between Viking kings || Several hundred thousand Norwegians emigrated, mainly for economic reasons.
# Long Walk to the Ballot Box
From 1948 South Africa had a system called *apartheid*, an Afrikaans word that means "apartness". By law, people were sorted into groups by race. The law decided where you could live, which school you could go to and whom you could marry. The majority of the population had no right to vote for parliament.

Resistance took many forms: strikes, songs, school protests and, in time, armed struggle. Other countries stopped trading with South Africa and refused to play sports against it. Nelson Mandela spent 27 years in prison.

He was released in February 1990. Four years later, people stood in lines that were several kilometres long to vote for the first time in their lives. Mandela became president and spoke of a "rainbow nation". The laws are gone. The economic differences they created are not, and South Africa is still one of the most unequal countries in the world.
:? What does the word "apartheid" mean? | apartness | equality | freedom | rainbow || The word is Afrikaans, a language that has developed from Dutch.
:? What did the laws of apartheid control? | where people could live and whom they could marry | how much rain fell on the farms in the countryside | which songs could be played at sports events abroad | how long the president could stay in prison || Race decided almost every part of life.
:F Which kinds of pressure from abroad does the text mention? | refusing to trade ; refusing to play sports against the country | sending soldiers ; paying the government || Such sanctions made South Africa isolated.
:? What does the text say about South Africa today? | The laws are gone, but the inequality remains. | All the problems were solved in 1994. | Apartheid has been introduced once more. | The country no longer holds elections to its parliament. || Laws can be removed in a day. Differences in property and education last much longer.
:? What does the image of the long lines show? | how much the vote meant to people | how badly the election was organised | how few people wanted to take part | how large the prisons had become || They waited for hours to do something they had been denied all their lives.
# Taken Away
"They told my mother it was for my own good." Sentences like this one are found in many testimonies from Australia.

From around 1910 to the 1970s, authorities and churches took a large number of Aboriginal and Torres Strait Islander children from their families. The children grew up in institutions or in white families. Many were told that their parents were dead. They were punished for speaking their own languages, and many never found their way back.

The policy was called protection. The aim was that Aboriginal culture should disappear into the white majority. The children are known today as the Stolen Generations.

In February 2008 the prime minister, Kevin Rudd, apologised in parliament on behalf of the nation. Some said that it came too late and that words were not enough. Others wept, because somebody had finally said it aloud.
:? What was the real aim of the policy? | to make Aboriginal culture disappear | to give the parents time to work | to teach the children more languages | to protect the children from wild animals || It was called protection, but the aim was assimilation.
:? What is ironic about the word "protection"? | It harmed those it was supposed to protect. | It is a word that comes from a sport. | It was used about animals and not about people. | Nobody in Australia understood what it meant. || An attractive word for an abuse is called a euphemism.
:? Why does the text begin with a quotation? | It gives the history a human voice. | It proves the exact number of children. | It shows that the mother agreed to it. | It makes the text more neutral and formal. || One sentence from one person makes a large number easier to grasp.
:? How did people react to the apology? | Some were moved, and some thought it was not enough. | Everybody agreed that the case was now closed. | Nobody in Australia heard about it until many years later. | Most people demanded that it should be withdrawn. || The text shows both reactions without choosing one.
:? Which Norwegian parallel is the most relevant? | boarding schools where Sami children had to speak Norwegian | the evacuation of children from the cities during the war | summer camps for children from the largest cities | the introduction of kindergartens for all children || The Norwegianisation policy also tried to remove languages and cultures through school.
`)
}, [[HTID.rekke, "1245"], [HTID.par, "234"], [HTID.naar, "345"], [BEGR.defOrd, "123"], [BEGR.hull, "234"], [BEGR.noPar, "1"], [BEGR.skriv, "45"]], `
23? What was the transatlantic slave trade? | the transport of enslaved Africans to the Americas by force | the sale of sugar from India to the British Empire | the free movement of workers and traders from Africa to Europe | a trade agreement between England, France and Spain || Historians estimate that more than twelve million Africans were forced on board the ships between the 1500s and the 1800s.
23P Match the people with the country. | Māori = New Zealand ; Aboriginal peoples = Australia ; Navajo = the USA ; Inuit = Canada || All of them are Indigenous peoples in English-speaking countries. (Inuit also live in Greenland and Alaska.)
34? Why do so many people in Britain have roots in South Asia and the Caribbean? | They were British colonies, and Britain needed workers after 1945. | These areas are closer to Britain than most of Europe is. | People there were forced by law to move to Britain after 1945. | Britain bought large areas of land from India and Jamaica in 1945. || People from the colonies had the right to settle in Britain, and hospitals, factories and transport needed them.
45? What do we mean by "the legacy of colonialism"? | effects of colonial rule that can still be seen today | money that the colonies have paid to the empire | a museum where objects from the former colonies are kept | the first law that gave the colonies independence || Borders, languages, inequality and trade are still shaped by it.
45F Which examples show that history still shapes societies today? | large differences in wealth between Black and white families in the USA ; debates about statues and street names ; claims to land from Indigenous peoples | the number of time zones in Canada ; the height of the mountains in New Zealand || Geography is not a result of history, but wealth, monuments and property rights are.
`, 3);
/* ---------- Lytting ---------- */
const LYTT = lytting(`
# Good morning, everyone. Today's lecture is about sleep. I am going to make three points. First, why we sleep. Second, what happens when we don't. And third, what schools can do about it. If you only remember one thing from today, let it be this: sleep is not a break from learning. It is a part of learning, because the brain sorts and stores new information while we sleep.
:? How many points is the lecturer going to make? | three | two | one | four || "I am going to make three points": why we sleep, what happens when we don't, and what schools can do.
:? What is the lecturer's main message? | Sleep is a part of learning. | Sleep is a break from learning. | Schools should start with breakfast. | Students sleep far too much. || "If you only remember one thing from today" signals the main message.
:R In what order will the lecturer talk about these things? | why we sleep / what happens when we don't sleep / what schools can do || "First … Second … And third …"
:? What happens while we sleep, according to the lecturer? | The brain sorts and stores new information. | The brain stops working for some hours. | The brain forgets most of what is new. | The brain makes plans for the next day. || That is why sleep is a part of learning.
:? Which phrase tells you that the most important point is coming? | If you only remember one thing from today | Good morning, everyone | Today's lecture is about sleep | because the brain sorts and stores new information || Signposts like this help you to know when to take notes.
# Museum guide: Please don't touch the boat. It looks strong, but it is over three hundred years old. Now, people often ask me why it is so small. The answer is that it was not made for the open sea. It carried cheese, butter and gossip between the farms along the river. I'm joking about the butter. They kept that for themselves.
:? Why shouldn't visitors touch the boat? | It is very old. | It is freshly painted. | It is dirty. | It belongs to a farmer. || It is over three hundred years old, although it looks strong.
:? What was the boat used for? | carrying goods between farms | fishing far out in the open sea | transporting soldiers | racing on the river || "Between the farms along the river."
:? Why is the boat so small? | It was only used on the river. | It was made for children. | There was little wood in the area. | It is only a model of the real boat. || It was not made for the open sea.
:? The guide says that the boat carried "gossip". What does that mean? | People brought news and rumours with them. | It was a kind of cheese from the area. | It was a kind of heavy stone. | The boat had a very noisy engine. || Gossip is talk about other people's private lives. It is a joke, but surely true as well.
:? What is the guide's tone? | friendly and humorous | angry | formal and rather cold | nervous || "I'm joking about the butter."
# You have reached the student advice centre. Our office is closed for the summer and will open again on Monday the eighteenth of August. If your question is about exams, please press one. If you have lost your student card, do not come to the office. You can order a new one on our website, and it costs twelve pounds. If you need to talk to someone today, stay on the line, and you will be connected to our partner service. Calls may be recorded.
:? When does the office open again? | 18 August | 8 August | 18 April | 80 August || "Monday the eighteenth of August". Eighteen and eighty differ in stress: eighTEEN, EIGHty.
:? What should you do if you have lost your student card? | order a new one online | press one on your phone | come to the office | stay on the line || "Do not come to the office. You can order a new one on our website."
:? How much does a new card cost? | £12 | £20 | £2 | nothing || "Twelve pounds."
:? Who should stay on the line? | those who need to talk to somebody today | those who have a question about exams | those who want to order a new student card | those who do not want to be recorded || They will be connected to the partner service.
:? What may happen to your call? | It may be recorded. | It may be cut off after a minute. | It may cost twelve pounds. | It may be sent to your teacher. || "Calls may be recorded."
# Speaker one: I'm in favour of free public transport for everybody under twenty. It would get teenagers out of their parents' cars, and it would make the town fairer, because not all families can afford a monthly pass. Speaker two: I agree that transport should be cheaper, but I wouldn't make it free. When things are free, there's no money for more buses, and what we need out where I live is more buses. A cheap ticket is no use if the bus never comes.
:? What do the two speakers agree on? | Public transport should cost less than today. | Public transport should be free for everyone. | There are already more than enough buses. | Teenagers should be driven by their parents. || "I agree that transport should be cheaper, but …"
:? What are the first speaker's two reasons? | less driving and a fairer town | more buses and better drivers | cheaper cars and more parking | longer routes and fewer stops || Out of the parents' cars, and fairness for families with little money.
:? What is the second speaker's main objection? | Free transport may mean fewer buses. | Teenagers do not like to travel by bus. | Monthly passes are already free. | Buses are bad for the environment. || "When things are free, there's no money for more buses."
:? Where does the second speaker probably live? | outside the centre | next to the bus station | in the middle of town | in another country || "Out where I live", where the bus "never comes".
:? How does the second speaker disagree? | politely: first agreeing with one part, then objecting | rudely: by attacking the first speaker as a person | indirectly: by telling a joke about bus drivers | not at all: they agree on every single point about the buses || "I agree that …, but I wouldn't …" is a useful pattern in discussions.
# Welcome back to the podcast. Last week we talked about how to begin a story, and many of you wrote to us about endings. So here is my advice, for what it's worth. Don't explain. If the reader has walked with you for two hundred pages, they don't need you to hold their hand on the last one. My first novel ended with a whole chapter of explanations. My editor crossed it out, all twelve pages, and wrote one word in the margin: "Trust."
:? What is this episode about? | how to end a story | how to begin a story | how to find an editor | how to sell a novel || Last week was about beginnings. This week is about endings.
:? What is the speaker's advice? | Do not explain everything to the reader. | Write a long final chapter with answers. | Always ask an editor to write the ending. | Hold the reader's hand until the last page. || "Don't explain."
:? What did the editor want the author to do? | trust the reader | trust the editor | write twelve more pages | change the title || One word, "Trust", explained why the chapter was unnecessary.
:? What does "hold their hand" mean here? | help somebody more than necessary | be in love with somebody | greet somebody politely | stop somebody from leaving the room too early || It is an idiom: to guide somebody step by step.
:? What does "for what it's worth" tell us about the speaker? | The speaker is modest about the advice. | The speaker wants to be paid for the advice. | The speaker does not believe in the advice. | The speaker has copied the advice from others. || It is a polite way of saying "you may disagree with me".
# This is the news at six. Heavy rain has caused flooding in several villages in the north-west. About two hundred people had to leave their homes last night, but nobody has been reported injured. The railway line between Kendal and Windermere is closed until further notice. The Met Office has warned that more rain is expected tomorrow, but says the situation should improve on Thursday. In other news, teachers in Scotland have called off the strike that was planned for next week.
:? How many people had to leave their homes? | about 200 | about 100 | about 20 | nobody || "About two hundred people".
:? How long will the railway line be closed? | It has not been decided. | until six o'clock | until Thursday | for exactly one week from today || "Until further notice" means until they tell you something else.
:? What will the weather be like tomorrow? | There will be more rain. | It will be dry and sunny. | It will be much better. | Nobody has said anything about it. || The improvement is expected on Thursday.
:? What has happened to the teachers' strike? | It has been cancelled. | It has begun. | It has been moved to the north-west. | It has lasted for a week. || "Call off" means to cancel.
:F Which facts are given in the news report? | People left their homes because of water. ; A railway line is closed. | Several people were injured. ; The teachers went on strike. || Nobody was reported injured, and the strike was called off.
# In my view, we ask the wrong question about artificial intelligence. We ask: will it be cleverer than us? A calculator has been cleverer than me at arithmetic since I was seven, and it has never hurt my feelings. The question we ought to ask is: who decides what it is used for? A tool that finds diseases early is a blessing. The same tool, in the hands of an insurance company, can be used to turn you away. The machine is not good or bad. The people around it have choices to make.
:? What question does the speaker think we should ask? | Who decides what the technology is used for? | Will the machines be cleverer than us one day? | How much will the technology cost in the future? | Who invented the first calculator in the world? || The speaker rejects one question and replaces it with another.
:? Why does the speaker mention the calculator? | to show that being beaten by a machine is nothing new | to show that machines often make mistakes when we trust them | to explain how artificial intelligence works | to show that the speaker is bad at everything || A machine can be better at one thing without being dangerous.
:? What is the example of the insurance company meant to show? | The same tool can be used for good and for harm. | Insurance companies are better than hospitals. | Diseases can never be discovered early enough. | Insurance companies have no use for technology. || Early diagnosis can save you, or it can be used against you.
:? What is the speaker's main claim? | People, not machines, are responsible for how technology is used. | Machines will sooner or later make all our decisions for us. | Artificial intelligence should be banned in all hospitals. | Calculators have done more harm than good in schools. || "The people around it have choices to make."
:? Which device is used when the speaker says that the calculator "has never hurt my feelings"? | humour | a threat | a statistic | a quotation || The light tone makes a serious argument easier to listen to.
# Interviewer: You moved from Norway to Dublin when you were nineteen. What was the hardest thing? Guest: The language, which surprised me. I had top marks in English. But at school nobody had ever asked me "How's the craic?" and expected an answer. For the first month I smiled and nodded. Then a woman at work said, "You don't have a clue what we're saying, do you?" I said no, and everybody laughed, and after that they helped me. I should have asked on the first day.
:? What surprised the guest? | that the language was difficult | that the work was so boring | that people were unfriendly | that nobody spoke English || The guest had top marks, but everyday Irish English was something else.
:? What did the guest do during the first month? | pretended to understand | asked about every single word | went to a language course | spoke only Norwegian at work || "I smiled and nodded."
:? What changed the situation? | admitting that the guest did not understand | getting a better mark in English | moving to another part of Dublin | finding a colleague who could speak Norwegian || When the guest said "no", people began to help.
:? What does the guest regret? | not asking for help earlier | moving to Dublin at all | getting top marks at school | laughing at the woman at work || "I should have asked on the first day."
:? What does the guest's story say about learning a language? | Real conversations teach you things that school cannot cover. | Good marks at school are a waste of time and energy. | Dialects should be avoided when you talk to foreigners. | It takes exactly one month to learn how people really speak. || "How's the craic?" is an Irish greeting. "Craic" means fun or news.
# Let me end with a story. When the old library in our town burned down, people stood in the street and watched. Nobody spoke. The next morning there was a cardboard box on the steps. In it lay eleven books and a note: "I borrowed these in 1974. I am sorry they are late." By the evening there were forty boxes. We tend to think that a library is a building. That night I learned that it is a promise.
:? What was in the first box? | books that had been borrowed many years earlier | books that had been damaged in the fire | money for a new library building | letters from the people who had watched the fire || "I borrowed these in 1974."
:? What had happened by the evening? | Many people had brought books. | The library had been rebuilt. | Somebody had stolen the boxes. | The fire had started again. || From one box to forty.
:? What does the speaker mean by "it is a promise"? | A library rests on trust between people. | A library must always open on time. | A library should never lend out books. | A library is a kind of written contract. || People share and give back. The building can burn, but the trust remains.
:? What kind of text is this most likely taken from? | the end of a speech | a news report | a set of instructions | an advertisement || "Let me end with a story."
:? What is humorous about the note? | The books are decades late. | The note is written in verse. | The writer does not want to pay. | The books are about fires. || "I am sorry they are late" is a huge understatement.
:? Which device is used in the last two sentences? | a contrast between what we think and what is true | an exaggeration that nobody in the audience can believe | a comparison with the word "like" in it | a rhetorical question to the audience || "We tend to think that … That night I learned that …"
`);
ferd({
  id: "e11-lytting", kap: "The English-speaking world", navn: "Lectures, news and debates", ikon: ")))", om: "Få med deg hovedpoeng, holdning og detaljer når du hører engelsk.",
  hint: "Read the question first, then listen for exactly that.",
  forklar: () => [
    { t: "Bestem deg for **hva du lytter etter** før lyden starter. Hovedpoeng, detaljer og holdning krever ulik lytting.", f: bokser([["Hovedpoeng", "<What is this really about?>", "bla"], ["Detaljer", "Tall, navn, tid: noter stikkord", "gronn"], ["Holdning", "Hva mener taleren, og hvordan høres det?", "lilla"]]) },
    { t: "Gode foredrag har **veiskilt** (<signposts>). De forteller hvor du er.", f: tab([["Veiskilt", "Betyr"], ["<First of all …>", "første poeng"], ["<On the other hand …>", "nå kommer en innvending"], ["<The key point is …>", "noter dette!"], ["<To sum up …>", "oppsummering"]]) },
    { t: "Lyttefeller: Tall som <thirteen> og <thirty> skilles av trykket. I løpende tale smelter dessuten små ord sammen: <going to> kan høres ut som <gonna>.", f: linjer([[["thirTEEN", "bla", "trykk til slutt"], ["THIRty", "oransje", "trykk først"]], [["What do you", "graa", "skrevet"], "→", ["whaddaya", "rod", "raskt uttalt"]]]) },
    { t: "Mistet du et ord? **La det gå.** Den som leter etter ett ord, mister de ti neste. Du kan høre opptaket om igjen etterpå." }
  ]
}, [[lyttOppg(LYTT)]], ``);
}
