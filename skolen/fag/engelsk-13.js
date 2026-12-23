/* Stjernereisen: engelsk, VG3 (Engelsk 2). Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-13.js. */
{
const TRINNET = 13;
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
const KORT = Object.entries({ "it is": "it's", "that is": "that's", "there is": "there's", "I am": "I'm", "they are": "they're", "we are": "we're", "is not": "isn't", "are not": "aren't", "was not": "wasn't", "were not": "weren't", "do not": "don't", "does not": "doesn't", "did not": "didn't", "cannot": "can't", "could not": "couldn't", "should not": "shouldn't", "will not": "won't", "would not": "wouldn't", "have not": "haven't", "has not": "hasn't", "had not": "hadn't" });
const USA = "colour color,favour favor,labour labor,neighbour neighbor,behaviour behavior,centre center,theatre theater,organise organize,organised organized,realise realize,realised realized,recognise recognize,criticise criticize,emphasise emphasize,summarise summarize,analyse analyze,analysed analyzed,defence defense,programme program,travelling traveling,travelled traveled,learnt learned".split(",").map(x => x.split(" "));
const byttO = (s, a, b) => s.replace(new RegExp("(^|[^A-Za-z'])" + a + "(?![A-Za-z'’])", "gi"), (m, f) => f + (/[A-Z]/.test(m.slice(f.length)[0]) ? stor(b) : b));
const godta = svar => { const ut = [...new Set([].concat(svar))]; for (let i = 0; i < ut.length && ut.length < 40; i++) [...KORT, ...USA].forEach(([a, b]) => [byttO(ut[i], a, b), byttO(ut[i], b, a)].forEach(x => { if (!ut.includes(x)) ut.push(x); })); return ut; };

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

/* ============================================================ A PRECISE AND VARIED LANGUAGE ============================================================ */
const PRES = ordbank(`
unprecedented | never seen or done before | uten sidestykke | The storm caused [unprecedented|unpredicted|unpleasant] damage: nothing like it had ever been recorded.
legacy | something that is handed down from the past | arv, ettervirkning | The [legacy|legality|legend] of slavery can still be seen in who owns land today.
disparity | a great and often unfair difference | ulikhet | There is a clear [disparity|dispute|despair] between what men and women earn.
catalyst | something that starts or speeds up a change | katalysator, utløsende årsak | The arrest was the [catalyst|cataract|category] for a boycott that lasted more than a year.
compelling | so convincing that you must pay attention | overbevisende, fengslende | She makes a [compelling|complaining|compulsory] case for a new trial.
superficial | only on the surface, not deep | overfladisk | The review was [superficial|superstitious|superb]: the critic had clearly read only the first chapter.
mitigate | make something less harmful | dempe, lindre | Trees can [mitigate|migrate|imitate] the effects of heat in cities.
exacerbate | make something bad even worse | forverre | Closing the clinic will [exacerbate|exaggerate|excavate] the problem.
ubiquitous | found everywhere | allestedsnærværende | The [ubiquitous|unique|anonymous] yellow sign can be seen on every corner of the city.
arbitrary | decided by chance or without a good reason | vilkårlig | The age limit seems [arbitrary|arable|voluntary]: why seventeen and a half?
reconcile | make two things fit together again | forene, forsone | How can the author [reconcile|recite|recycle] his love of freedom with his silence about slavery?
discrepancy | a difference between two things that should be the same | avvik | There is a [discrepancy|discretion|discovery] between the witness's story and the photographs.
tacit | understood without being said | stilltiende | There was a [tacit|tactical|tactile] agreement never to mention the war.
pervasive | spread through every part of something | gjennomgripende | Fear is [pervasive|persuasive|permissive] in the novel: it is in every room and every conversation.
contentious | likely to cause disagreement | omstridt | The use of the word is [contentious|contagious|continuous], and critics still quarrel about it.
notwithstanding | in spite of | til tross for | [Notwithstanding|Notwithout|Nevertheless] its age, the text feels modern.
conflate | treat two different things as if they were one | blande sammen | The article [conflates|inflates|confronts] immigration and crime, which are two separate questions.
exemplify | be or give a typical example of | eksemplifisere | The two brothers [exemplify|exempt|exclaim] two ways of dealing with loss.
juxtapose | place side by side to show a contrast | sidestille | The film [juxtaposes|proposes|postpones] the dinner party and the empty kitchen next door.
precarious | not safe or secure, likely to go wrong | usikker, vaklende | Seasonal workers live a [precarious|precious|previous] life, without contracts or sick pay.
`);
const VERBV = R(`
The poem ____ the loneliness of old age. | evokes | revokes | provokes | envies | "Evoke" = call up a feeling or a memory. "Provoke" = cause a strong reaction. "Revoke" = take back.
The minister ____ the accusations and called them absurd. | denied | declined | neglected | refrained | "Deny" = say that something is not true. "Decline" = politely say no to an offer.
The two writers ____ on one point: poverty is not a private problem. | concur | confer | occur | incur | "Concur" = agree. "Confer" = discuss. "Occur" = happen.
Her early letters ____ a different picture of the marriage. | paint | draw up | colour | design | "Paint a picture" is a fixed expression.
The law was ____ in 1967. | repealed | repelled | appealed | repented | "Repeal" = cancel a law. "Repel" = push away.
The report ____ light on the living conditions of the workers. | sheds | puts | turns | lays | "Shed light on" = make something clearer.
Critics ____ the author with creating a new kind of novel. | credit | reward | honour | thank | You credit somebody with an achievement.
The novelist ____ to explain the ending when she was asked. | declined | denied | rejected | refuted | "Decline to do something" = politely refuse. You deny a claim, and you reject an idea.
The new evidence ____ the theory completely. | refutes | refuses | refunds | refrains | "Refute" = prove that something is wrong.
The essay ____ from an example to a general rule. | moves | removes | motions | shifts out | "Move from … to …" describes the direction of an argument.
The speaker ____ to a famous line from the Bible without quoting it. | alludes | eludes | concludes | deludes | "Allude to" = refer to indirectly. "Elude" = escape from.
The painting is ____ for two million pounds. | insured | ensured | assured | endured | "Insure" = buy insurance. "Ensure" = make certain. "Assure" = tell somebody that something is true.
`);
const vVERB = (r, n) => { const x = r.av(vindu(VERBV, n, 7)); return V(`Which verb is the precise choice? ¤ ${x[0]}`, x[1], x.slice(2, 5), [`${x[0].replace("____", `**${x[1]}**`)} // ${x[5]}`], { hint: "Several of them look alike. Which one means exactly this?" }); };
const NOMI = R(`
Prices rose quickly, and this led to protests. | The rapid rise in prices led to protests. | Prices were rising, and people were protesting a lot. | The protests led to a rapid rise in prices.
People move to the cities, so the villages die. | Migration to the cities leads to the decline of the villages. | The villages die since people are moving away all the time. | The decline of the cities leads to migration from the villages.
The state was slow to react, and many people criticised it. | The state's slow reaction was widely criticised. | The state reacted slowly, and then lots of people complained. | The state's criticism of the slow reaction was widespread.
They discovered gold, and thousands came. | The discovery of gold attracted thousands of people. | When they had found gold, a whole lot of people came. | Thousands of people came and discovered the gold.
The two countries distrust each other, so trade is difficult. | Mutual distrust makes trade between the two countries difficult. | The two countries don't trust each other and can't really trade. | Difficult trade creates distrust between the two countries.
The author describes the city very precisely, and that makes the novel convincing. | The precise description of the city makes the novel convincing. | The author is very precise about the city, so you believe the novel. | The convincing novel makes the description of the city precise.
Nobody trusted the banks, and the crisis got worse. | A lack of trust in the banks deepened the crisis. | The crisis got worse since nobody had any trust in the banks. | The crisis led to a lack of trust in the banks.
Women got the vote, and politics changed. | The introduction of women's suffrage changed politics. | Politics changed when women were allowed to go and vote. | Changes in politics led to the introduction of women's suffrage.
`);
ferd({
  id: "e13-presisjon", kap: "A precise and varied language", navn: "The exact word", ikon: "≠", om: "Avanserte ord og presise verb for å skrive om litteratur, historie og politikk.", rask: (r, n) => PRES.rask(r),
  hint: "Look at how the word is built, and at what the sentence needs.",
  forklar: () => [
    { t: "På dette nivået er ikke målet *vanskelige* ord, men **presise** ord. Ett presist verb kan erstatte en hel omskriving.", f: linjer([["The storm was", ["very big and nobody had seen anything like it", "graa"]], ["The storm was", ["unprecedented", "gronn", "ett ord"]]]) },
    { t: "Verbene du bruker om tekster, bærer analysen din. <Says> forteller ingenting om *hvordan*.", f: tab([["<The author says …>", "Presist"], ["antyder", "<implies, hints>"], ["hevder", "<claims, argues>"], ["innrømmer", "<concedes, admits>"], ["tilbakeviser", "<refutes>"], ["viser indirekte til", "<alludes to>"]]) },
    { t: "Pass på **tvillingene**, ord som ligner på hverandre, men betyr noe annet.", f: feilrett([["He refuted to answer.", "He refused to answer."], ["Fear is persuasive in the novel.", "Fear is pervasive in the novel."]]) },
    { t: "Fagprosa bruker ofte **substantiver** der muntlig språk har hele setninger. Da får du plass til mer i hver setning, men for mye gjør teksten tung.", f: linjer([[["Prices rose quickly,", "graa"], "and this led to protests."], [["The rapid rise in prices", "gronn", "subjekt"], "led to protests."]]) },
    { t: "Vanlig feil: å bruke et ord fra en synonymordbok uten å ha sett det i bruk. Sjekk alltid en eksempelsetning først." }
  ]
}, [[PRES.defOrd, "12"], [PRES.hull, "123"], [PRES.noPar, "12"], [PRES.par, "23"], [PRES.skriv, "345"], [PRES.hull3, "45"], [vVERB, "12345"], [vVERB, "45"],
  [(r, n) => { const x = r.av(NOMI); return V(`Which version says the same in a more formal and compact way? ¤ ${x[0]}`, x[1], x.slice(2, 4), "A clause has been turned into a noun phrase. This is called nominalisation, and it is typical of academic English. One of the wrong versions is informal, and the other one has turned cause and effect around.", { hint: "Two checks: Is the meaning the same? Is there one main verb instead of two?" }); }, "345"]
], `
34? "The writer slams the government." Why does "slams" not belong in an essay? | It is newspaper language and exaggerates. | It is old-fashioned and sounds religious. | It is a noun and cannot be used as a verb. | It means that the writer supports the government. || Headlines need short, violent words: slam, axe, blast. An essay needs "criticises".
4F Which words help you to describe how two texts relate to each other? | echo ; contradict ; anticipate | exist ; contain ; publish || Text B can echo text A, contradict it, or be anticipated by it.
45? What is the difference between "a historic speech" and "a historical speech"? | "Historic" means important; "historical" means belonging to the past. | "Historic" means very old; "historical" means that it is new and modern. | "Historic" is British and "historical" is American, with no other difference. | "Historic" is used about people and "historical" is used about things. || Not every historical speech was historic.
45? Which sentence is the most precise? | The author exposes how charity can humiliate those who receive it. | The author talks quite a lot about charity and other things like that. | The author has many interesting thoughts about charity. | The author writes about charity in a very good way. || "Exposes" says what the text does, and "can humiliate" says what the point is.
5W Replace the two words "make worse" with one precise verb. | The new rules will make worse the shortage of teachers. | The new rules will exacerbate the shortage of teachers. / The new rules will aggravate the shortage of teachers. / The new rules will worsen the shortage of teachers. || "Exacerbate" and "aggravate" are more formal than "worsen". All three are correct.
`, 3);
/* ---------- Tone, ironi og register ---------- */
const TONE = eksbank({ ironic: "the words say one thing, and the writer means another", nostalgic: "it looks back with warmth and longing", indignant: "it is angry about something unjust", detached: "it reports without showing any feelings", reverent: "it shows deep respect", condescending: "it speaks as if the reader were less intelligent", resigned: "it has accepted that nothing can be done" }, `
How kind of the company to give us a pizza instead of a pay rise. | ironic | the praise is criticism
Those summers had no end. We smelled of salt and slept with the windows open. | nostalgic | a warm look back
Eleven people died because nobody could be bothered to lock a gate. Nobody! | indignant | anger at an injustice
The fire broke out at 3.10. Four buildings were destroyed. | detached | only facts, no evaluation
Let me explain this slowly, so that everyone can keep up. | condescending | the reader is treated as slow
The river will take the house in the end. It took my father's. | resigned | nothing can be done
We stand on ground that they made holy with their silence and their work. | reverent | words such as "holy" show deep respect
Naturally, the minister took the bus, followed by three cars with his luggage. | ironic | "naturally" and the three cars contradict each other
You could leave your bicycle anywhere then, and the baker knew your name. | nostalgic | the past seems better
As you would know if you had read a book, the idea is not new. | condescending | an insult to the reader
They were promised homes. They were given tents. And now they are told to be grateful! | indignant | the contrast builds up anger
Participants were asked to wait in a separate room for twenty minutes. | detached | a neutral report
We had an excellent view of the wall from our luxury suite. | ironic | nobody wants to look at a wall
There used to be a school here. Now there isn't, and nothing can be done about it. | resigned | the speaker has given up
In her hands the old song was not performed. It was given back to us. | reverent | admiration and respect
He enjoyed the kind of freedom that only a man with someone else's money can enjoy. | ironic | "enjoyed" and "freedom" are dressed up as praise
`, { hva: "tone", spm: "Which adjective describes the tone best?", sort: "Sort the sentences by tone.", hint: "What does the writer feel, and what does the writer want you to feel?" });
const IRON = eksbank({ "verbal irony": "someone says the opposite of what they mean", "dramatic irony": "the audience knows something that the character does not", "situational irony": "the result is the opposite of what one would expect", understatement: "something great is described as small", hyperbole: "a strong exaggeration" }, `
"What lovely weather," she said, and emptied the water out of her shoes. | verbal irony | she means the opposite
The audience has seen the murderer behind the curtain. The hero sits down with his back to it. | dramatic irony | we know more than he does
The fire station burned down during the fire safety course. | situational irony | the least expected place
"It's a bit of a problem," said the captain as the water reached his knees. | understatement | far more than "a bit"
I have told you a million times to close that door. | hyperbole | a million times is not meant literally
"You were very discreet," he said. The whole village had heard her. | verbal irony | he means the opposite
A man leaves his village to escape a prophecy, and walks straight into it. | situational irony | the escape leads to what he wanted to avoid
In the letter he praises his faithful friend. We have just read what the friend wrote about him. | dramatic irony | the reader knows more
Losing both the war and his crown was something of a setback for the king. | understatement | a disaster is called a setback
The queue reached the moon and back. | hyperbole | an impossible length
The spelling champion wrote "congradulations" on the cake. | situational irony | the last person you would expect
Shakespeare did fairly well for a boy from a small town. | understatement | he became one of the most famous writers in the world
`, { hva: "device", sort: "Sort the examples.", hint: "Who knows what? And is it meant literally?" });
ferd({
  id: "e13-tone", kap: "A precise and varied language", navn: "Tone and irony", ikon: "„ “", om: "Hør stemmen bak ordene: ironi, underdrivelse, varme og forakt.", rask: TONE.rask, lang: true, andel: .65,
  hint: "Read the sentence aloud. How would you say it?",
  forklar: () => [
    { t: "**Tone** er holdningen teksten har til emnet og leseren. Den sitter i ordvalg, setningslengde og hva som *ikke* blir sagt.", f: tab([["Samme sak", "Tone"], ["<Four buildings were destroyed.>", "<detached>"], ["<Four homes. Gone. And nobody apologised!>", "<indignant>"], ["<A slight mishap with some buildings.>", "<ironic>"]]) },
    { t: "**Ironi** finnes i tre slag. Skillet går på *hvem som vet hva*.", f: bokser([["<Verbal irony>", "Taleren sier det motsatte av det hun mener.", "bla"], ["<Dramatic irony>", "Publikum vet noe personen på scenen ikke vet.", "lilla"], ["<Situational irony>", "Utfallet blir det motsatte av det ventede.", "oransje"]]) },
    { t: "Britisk humor lever av **underdrivelse** (<understatement>). Hvis en brite sier <That is not entirely ideal>, kan det være en katastrofe.", f: prat([["Passenger", "Is everything all right?"], ["Captain", "We have a small problem. All four engines have stopped."]]) },
    { t: "Vanlig feil: å skrive at teksten er «ironisk» uten å vise det. Pek på **kollisjonen**: Hvilket ord passer ikke med situasjonen?", f: feilrett([["The text is ironic.", "The word \"kind\" clashes with the situation: a pizza instead of a pay rise."]]) }
  ],
  tekster: tekster(`
# A Letter of Recommendation (invented)
To whom it may concern,

I have been asked to recommend Mr Hale for a position in your firm. I do so with the greatest pleasure, since it would mean that he left ours.

In the three years I have worked with Mr Hale, I have never once seen him lose his temper. This is partly because I have seldom seen him. When he is present, he is careful not to disturb the work of others, or indeed his own.

He has a remarkable ability to delegate. I can say without exaggeration that no task is too small for him to pass on. You will be very lucky if you get him to work for you.

Yours faithfully,
R. Pym
:? What does the writer really think of Mr Hale? | He is lazy and often absent. | He is hot-tempered but efficient. | He is the best worker in the firm. | He is too good for the position. || Every compliment turns out to be a criticism.
:? What is the double meaning of the last sentence before "Yours faithfully"? | It can mean that he hardly ever works. | It can mean that he will demand a high salary. | It can mean that the firm has very good luck. | It can mean that many others want to hire him. || "You will be very lucky if you get him to work" = it is almost impossible to make him work.
:? "This is partly because I have seldom seen him." How does the joke work? | The second sentence ruins the praise in the first. | The second sentence repeats the first more politely. | The second sentence is about a different person. | The second sentence contains a grammatical mistake. || The praise is set up and then pulled away.
:? Why does the writer keep such a formal and polite style? | The contrast between form and content creates the irony. | The writer does not know how to write informally. | The writer wants to hide who has written the letter. | The law demands that all letters are written like this. || If the letter had been rude, there would have been nothing between the lines.
:? What does the small addition "or indeed his own" reveal? | that he does not do his own work either | that he is worried about his own health | that he prefers to work entirely alone | that he owns a large part of the firm || It sounds considerate, but someone who does not disturb his own work is not working.
# Museum Rules (invented)
Visitors are reminded that the paintings were here first.

Photography is permitted. Looking is also permitted, and has been known to give excellent results.

Children are welcome and should keep an eye on their adults. Adults who explain a painting in a loud voice will be asked whether they painted it.

Please do not touch the sculptures. They have been through a great deal. If you feel moved by a work of art, there are benches. If you feel nothing at all, there is a café, and we shall say no more about it.

The museum closes at five. The seventeenth century closes at a quarter to.
:? What does the second rule criticise? | that visitors photograph instead of looking | that the paintings give poor results | that photography has been forbidden in the rooms | that the light in the museum is too weak || "Looking is also permitted" is an ironic reminder.
:? What is turned upside down in "Children … should keep an eye on their adults"? | who is responsible for whom | who has to pay for the ticket | who has painted the pictures | who is allowed to use the café || Normally it is the adults who are told to look after the children.
:? How would you describe the tone? | dry and playful | angry and threatening | sad and nostalgic | cold and bureaucratic || The rules imitate official language, but with a wink.
:? What does "They have been through a great deal" do to the sculptures? | It treats them as if they were people. | It says that they are forgeries. | It explains how they were made. | It says that they should be thrown away. || Personification: broken noses and missing arms become a hard life.
:? "We shall say no more about it." What is implied? | You ought to be a little ashamed. | The café is closed this week. | The rules are not finished yet. | The museum has no more benches. || The understatement gives the visitor a friendly nudge.
# The Class Reunion (invented)
"You haven't changed a bit," said Rosalind.

It was what everybody said, and it was the one thing nobody wanted to hear. Tom had been a boy who ate his lunch in the library. He had spent twenty-five years, a good deal of money and one marriage on changing.

"Neither have you," he said warmly, and saw that it hit the target.

They stood for a moment and admired the damage.

"Do you still draw?" she asked.

He felt something open that he had closed with great care. "You remember that?"

"You drew me once. As a heron. I was furious." She was looking into her glass. "I've still got it. It's the only picture where I look like someone who might fly."
:? How is Rosalind's first line meant, and how does Tom understand it? | as a compliment, but he hears it as an insult | as an insult, but he hears it as a joke | as a warning, but he hears it as a compliment | as a question, but he hears it as an order || To Tom, "you haven't changed" means that he is still the lonely boy.
:? "They stood for a moment and admired the damage." What kind of language is this? | ironic: a conversation described as a battle | literal: something in the room has been broken | nostalgic: they are both longing for their youth | detached: the narrator does not know what happened || "Hit the target" and "damage" belong to the same battle image.
:? Where does the tone change? | when Rosalind asks if he still draws | when Tom says "Neither have you" | when they stand and look at each other | when the narrator mentions the marriage || From here on the irony falls away, and both become honest.
:? What does the drawing mean to Rosalind? | Somebody had seen a possibility in her. | Somebody had made fun of her long legs. | Somebody had wasted time in the library. | Somebody had been furious with her. || "The only picture where I look like someone who might fly."
:? What does "He felt something open that he had closed with great care" describe? | an old longing that comes back | a door in the school building | a letter from his former wife | a wound that he got at school || The verbs "open" and "closed" treat a feeling as if it were a room or a drawer.
# Progress Report (invented)
The new motorway saves the average commuter six minutes a day. To make room for it, the council removed forty-two houses, a football pitch and a wood where nightingales used to sing.

We must not be sentimental. Nightingales pay no tax. The football team has been offered training times in another town, and its members, who are nine years old, will no doubt find a way to get there. The people from the forty-two houses have received a brochure.

Six minutes a day is thirty minutes a week. In a year that makes a whole day. I have asked several commuters what they do with it. Most of them say that they sit in the queue at the end of the motorway.
:? What is the writer's real view of the motorway? | It has cost far more than it is worth. | It is a great step forward for everyone. | It ought to be longer than it is now. | It has made commuters much happier. || The praise is never meant seriously. The queue at the end gives it away.
:? "We must not be sentimental. Nightingales pay no tax." Whose way of thinking is the writer imitating? | that of those who measure everything in money | that of those who study birds in the wild | that of the children on the football team | that of the people who had to leave their homes || By imitating the logic, the writer shows how narrow it is.
:? What is the effect of the short sentence about the brochure? | It shows how little they were given. | It shows how well they were informed. | It shows how beautiful the houses were. | It shows how quickly time has passed. || Forty-two homes against one brochure: the gap speaks for itself.
:? What kind of irony is there in the last sentence? | situational irony: the time saved is lost again | dramatic irony: the reader knows who will die | hyperbole: the queue is longer than the road | understatement: the queue is only a small one || The road was built to save time, and the time is spent waiting.
:? What makes this text more effective than an angry letter? | The reader has to draw the conclusion. | The reader gets more facts and figures. | The reader never finds out what happened. | The reader is told exactly what to think. || Irony makes the reader a partner. The risk is that some may take it literally.
`)
}, [[TONE.hvilken, "123"], [TONE.sorter, "345"], [TONE.finn, "23"], [TONE.alle, "45"], [IRON.hvilken, "1234"], [IRON.sorter, "2345"], [IRON.defPar, "2"]], `
23? "Not bad" from a British teacher often means: | quite good | terrible | average at best | unclear || Understatement is common in British English. An American might say "awesome".
34P Match the polite British phrase with what it may really mean. | With the greatest respect … = I think you are wrong ; That's a very brave decision = you must be mad ; I'm sure it's my fault = it is your fault ; You must come for dinner some time = I am just being polite || Such phrases are not lies, but codes. The context decides.
45? In 1729 Jonathan Swift published "A Modest Proposal". It suggests that poor Irish families should sell their babies as food. What is the text? | a satire directed at the rich and at English rule in Ireland | a serious plan to solve the lack of food in Ireland | a collection of recipes from the eighteenth century | a horror story meant for children and young people in the 1720s || The calm, reasonable tone makes the monstrous suggestion a mirror: this is how the poor were already being treated.
5? Why can irony be risky in international communication? | It depends on shared knowledge and tone. | It is forbidden in formal correspondence. | It takes more words than plain speech. | It exists only in the English language. || If the reader does not see the contrast, only the literal meaning is left.
`, 3);
/* ---------- Politisk ordforråd ---------- */
const POL = ordbank(`
sovereignty | a state's right to govern itself | suverenitet | The colonies demanded full [sovereignty|souvenirs|security].
incumbent | the person who holds a political office at the moment | sittende (i et verv) | The [incumbent|innocent|incoming] had governed for eight years and lost by only two hundred votes.
swing state | an American state where either party can win | vippestat | Both candidates spent the last week in a single [swing state|state school|rogue state].
backbencher | an MP who is not a minister | vanlig parlamentsmedlem uten regjeringspost | A [backbencher|benchmark|goalkeeper] from the prime minister's own party voted against the plan.
landslide | a very large victory in an election | brakseier | They won by a [landslide|landscape|landlord]: more than four hundred seats.
gerrymandering | drawing the borders of voting districts to help your own party | manipulering av valgkretser | The strange shape of the district is a result of [gerrymandering|bargaining|gardening].
filibuster | a very long debate used to stop a vote in the American Senate | filibuster, uthalingstaktikk | A [filibuster|blockbuster|minister] kept the Senate from voting for days.
whip | the person who makes sure that party members vote with the party | innpisker | The [whip|wipe|wig] reminded all the members to be present at ten o'clock.
partisan | strongly loyal to one party | partipolitisk, ensidig | The debate was so [partisan|particular|patient] that nobody listened to the other side.
bipartisan | supported by both parties | tverrpolitisk (mellom to partier) | The bill had [bipartisan|bilingual|partial] support and passed easily.
grassroots | started by ordinary people, not by leaders | grasrot | It was a [grassroots|grasshopper|greenhouse] movement that began in church basements.
lobbyist | someone who is paid to influence politicians | lobbyist | A [lobbyist|hobbyist|specialist] for the oil industry had three meetings with the committee.
welfare state | a state that takes care of health, education and security | velferdsstat | The British [welfare state|state of war|farewell party] was built after the Second World War.
secession | the act of leaving a state or union | løsrivelse | The [secession|session|succession] of Southern states in 1860 and 1861 led to the Civil War.
appeasement | giving in to demands in order to avoid war | ettergivenhetspolitikk | The policy of [appeasement|amazement|appearance] did not stop Hitler.
austerity | hard cuts in public spending | innstramming | After years of [austerity|authority|hilarity], hundreds of libraries had closed.
abolitionist | someone who wanted to end slavery | motstander av slaveriet | Frederick Douglass was a leading [abolitionist|absolutist|botanist].
suffrage | the right to vote | stemmerett | Women's [suffrage|suffering|surface] was won after decades of struggle.
`, "political term");
const IDEO = eksbank({ conservative: "values tradition and wants changes to come slowly", "classical liberal": "wants the individual to be free and the state to be small", socialist: "wants the community to own or control more, so that wealth is shared", nationalist: "puts the nation and its independence first", populist: "speaks for 'the people' against 'the elite'" }, `
What has worked for generations should not be thrown away because of a new fashion. | conservative | tradition and slow change
The state has no business telling adults how to live. | classical liberal | individual freedom
The railways should belong to all of us, not to a few shareholders. | socialist | public ownership
Our laws should be made here, by us, and by nobody else. | nationalist | national independence
They sit in their offices in the capital and laugh at ordinary people. | populist | the people against the elite
Family, church and local community hold society together better than any law. | conservative | institutions that have grown over time
Low taxes and free trade make everyone richer in the end. | classical liberal | a small state and a free market
No one should earn a hundred times more than the person who cleans the office. | socialist | equality
A people with its own language should have its own state. | nationalist | nation and state belong together
Forget the experts. I say what everybody is thinking. | populist | "everybody" against the experts
A garden is pruned a little every year. It is not dug up. So it is with a country. | conservative | gradual change
Competition gives better and cheaper services than any ministry can. | classical liberal | faith in the market
`, { hva: "way of thinking", spm: "Which political way of thinking does this statement express?", sort: "Sort the statements by way of thinking.", hint: "What is most important here: tradition, freedom, equality, the nation, or 'the people'?" });
ferd({
  id: "e13-politikk", kap: "A precise and varied language", navn: "The language of politics", ikon: "VOTE", om: "Ord du møter i nyheter, taler og historiebøker om britisk og amerikansk politikk.", rask: (r, n) => POL.rask(r),
  hint: "Think of an election or a historical event where the word is used.",
  forklar: () => [
    { t: "Politiske ord har ofte en **bildehistorie**. Kan du historien, husker du ordet.", f: bokser([["<landslide>", "Et jordskred river med seg alt: en brakseier.", "bla"], ["<whip>", "Fra jakt: han som holder hundeflokken samlet med pisk.", "gronn"], ["<grassroots>", "Røttene under gresset: vanlige folk, ikke ledere.", "oransje"]]) },
    { t: "Samme ord kan bety **ulike ting** i to land. <Liberal> er det klassiske eksempelet.", f: tab([["<liberal>", "Betyr oftest"], ["i USA", "på venstresiden, for en aktiv stat"], ["i Europa", "for frihet og markedsøkonomi"]]) },
    { t: "Ord kan også være **våpen**. <Tax relief> høres ut som om skatt er en smerte noen må lindre. <Death tax> og <inheritance tax> kan være to navn på den samme skatten.", f: feilrett([["The death tax", "The inheritance tax (neutral)"]]) },
    { t: "Vanlig feil: <politics> er vanligvis entall, og <politician> er personen. <A politic> finnes ikke som «en politikk»: det heter <a policy>.", f: feilrett([["The school politic is strict.", "The school policy is strict."], ["Politics are difficult.", "Politics is difficult."]]) }
  ]
}, [[POL.defOrd, "12"], [POL.hull, "123"], [POL.noPar, "12"], [POL.par, "23"], [POL.skriv, "345"], [POL.hull3, "45"], [IDEO.hvilken, "2345"], [IDEO.sorter, "345"]], `
12? Choose the correct sentence. | The government has a new policy on energy. | The government has a new politic on energy. | The government has a new politics on energy. | The government has a new politician on energy. || A policy is a plan or a line of action. Politics is the activity.
34? What does "liberal" usually mean in American politics? | on the left, in favour of an active state | in favour of the smallest possible state | against every kind of change | loyal to the king || In Europe the word is more often linked to individual freedom and free markets.
34K The same thing, two words. Which is loaded, and which is neutral? | Neutral: inheritance tax ; armed group ; public spending | Loaded: death tax ; gang of thugs ; wasting taxpayers' money || Loaded words contain a judgement. A critical reader replaces them with neutral ones and looks at what is left of the argument.
45? A politician calls budget cuts "savings", and the opposition calls them "attacks on the poor". What is this an example of? | framing | satire | nominalisation | code-switching || Both choose words that place the facts in a certain frame.
45? "Mistakes were made." Why do politicians like this sentence? | The passive hides who made the mistakes. | The past tense makes it sound more modern. | The plural shows that they are sorry. | The sentence is easy to translate. || A passive without an agent admits everything and nothing.
`, 3);
/* ---------- Rytme og vekt ---------- */
const FIGUR = eksbank({ anaphora: "several sentences or clauses begin with the same words", epistrophe: "several sentences or clauses end with the same words", chiasmus: "the second half turns the first half around: A–B, B–A", antithesis: "two opposites are placed against each other in a balanced sentence", asyndeton: "a list without any 'and'", polysyndeton: "a list with 'and' between all the parts", "periodic sentence": "the main point comes only at the very end" }, `
We came by boat. We came by night. We came with nothing. | anaphora | "We came" three times at the beginning
The law is for everyone. The parks are for everyone. The future is for everyone. | epistrophe | "for everyone" at the end three times
We made the town, and the town made us. | chiasmus | we–town, town–us
Small steps for the council, long nights for the parents. | antithesis | small against long, council against parents
He packed, ran, vanished. | asyndeton | a list without "and"
And the rain fell and the road sank and the cows stood and stared. | polysyndeton | "and" between all the parts
After eleven years, three trials and more letters than he could count, he was free. | periodic sentence | we must wait for "he was free"
It is not what they said that hurt, but what they left unsaid. | antithesis | "said" against "left unsaid"
The crops failed, and we shared. Then the well dried up, and we shared. At last the war came, and still we shared. | epistrophe | "we shared" ends every sentence
The children feared the teacher, and the teacher feared the children. | chiasmus | children–teacher, teacher–children
Mud, noise, fear, boredom, letters, mud. | asyndeton | no "and": the days run into each other
Every morning she waited. Every morning the post came. Every morning there was nothing. | anaphora | "Every morning" at the beginning
Through the smoke, past the broken gate, over the wall that had once kept them out, came the children. | periodic sentence | the subject comes last
We had bread and butter and honey and time. | polysyndeton | the list feels rich and slow
He praised in public and punished in private. | antithesis | praised–punished, public–private
She understood the machine, and in the end the machine understood her. | chiasmus | she–machine, machine–her
`, { hva: "figure", sort: "Sort the examples by figure.", hint: "Look at the beginnings, the endings and the word 'and'." });
const SLUTT = R(`
What frightened her most was | the silence. | that it was in fact rather silent there. | the silence, which she had noticed earlier in the day.
He had lied to the police, to his friends and, worst of all, | to himself. | to some others that he knew from before. | to himself, among a number of other people.
For thirty years they had built the wall, and in one night | it fell. | something happened to it that made it fall down. | it fell, as one might say, more or less.
She did not want revenge. She wanted | justice. | that things should be done in a more just way. | justice, or at least something like that.
They took his land, his house and finally | his name. | what he was called by the other people. | his name, as well as some smaller things.
The river gave the town its fish, its trade and, every spring, | its fear. | some worries about flooding and so on. | its fear, which was not always justified.
`);
ferd({
  id: "e13-rytme", kap: "A precise and varied language", navn: "Rhythm and emphasis", ikon: "— · —", om: "Gjentakelse, motsetning, speilvending og setninger som holder igjen poenget.", rask: FIGUR.rask,
  hint: "Read it aloud. Where does your voice want to stop?",
  forklar: () => [
    { t: "Lesere hører tekst selv når de leser stille. **Slutten** på setningen klinger lengst. Legg derfor det viktigste sist.", f: linjer([["He had lied to", ["himself", "rod"], "as well as to his friends."], ["He had lied to his friends and, worst of all, to", ["himself.", "gronn", "klinger lengst"]]]) },
    { t: "Repetisjon er en feil når den er tilfeldig, og et **virkemiddel** når den er planlagt.", f: bokser([["<Anaphora>: likt i starten", "<We came by boat. We came by night.>", "bla"], ["<Epistrophe>: likt på slutten", "<… is for everyone, … is for everyone>", "gronn"], ["<Chiasmus>: speilvendt", "<We made the town, and the town made us.>", "lilla"]]) },
    { t: "Ordet <and> styrer tempoet. Uten: rask og hektisk. Med overalt: tung, rik eller barnlig.", f: linjer([[["asyndeton", "rod", "fort"], "He packed, ran, vanished."], [["polysyndeton", "bla", "langsomt"], "bread and butter and honey and time"]]) },
    { t: "Varier **lengden**. En kort setning etter to lange slår hardt.", f: ark("The committee discussed the question for four hours, with coffee, with charts and with great politeness. They wrote a report of ninety pages, which was praised by all. Nothing changed.") },
    { t: "Vanlig feil: for mange virkemidler på en gang. Bruk ett der det betyr noe." }
  ]
}, [[FIGUR.hvilken, "123"], [FIGUR.sorter, "12345"], [FIGUR.finn, "123"], [FIGUR.alle, "45"], [FIGUR.defPar, "2"], [FIGUR.par, "34"],
  [(r, n) => { const x = r.av(SLUTT); return V(`Which ending gives the sentence the strongest finish? ¤ ${x[0]} …`, x[1], x.slice(2, 4), "The last word is the strongest place. Do not weaken it with something less important.", { hint: "Which version ends on the word that matters?" }); }, "1234"]
], `
2B Build a sentence with chiasmus: the second half is a mirror image of the first. | We feed / the fire, / and then / the fire / feeds us. | feed we / we are fed || Feed–fire, fire–feeds: A–B, B–A.
23? Which paragraph has the most varied rhythm? | The rain had fallen for eleven days, and the river, which had always been a friend, was rising. Nobody slept. | The rain had fallen for eleven days. The river was rising. The river had been a friend. Nobody could sleep. | The rain had fallen for eleven days and the river was rising and the river had been a friend and nobody slept. | It rained, and the river rose, and people were awake, and the river had been a friend, and it was day eleven. || One long sentence builds up, and one short sentence strikes.
4R Order the words so that the list builds up to a climax. | He lost his keys, / his job, / his home / and in the end his hope. || A list should rise. Imagine it the other way round: "his hope and in the end his keys" would be comic.
45? "He lost his home, his family and his umbrella." What is the effect of this order? | comic: the list falls from great to small | tragic: the list rises from small to great | neutral: the order has no effect at all | confusing: the list has no last part || A sudden fall from the serious to the trivial is called bathos or anticlimax.
45W Rewrite the sentence so that "nothing" comes last. | Nothing was left after the fire. | After the fire there was nothing. / After the fire, there was nothing. || The empty word now stands where it is felt most. "After the fire there was nothing left" has the same effect, but ends a little more softly.
5? "Government of the people, by the people, for the people." What is repeated, and what changes? | "The people" is repeated, and the preposition changes. | "Government" is repeated, and the verb changes. | "The people" changes, and the preposition is repeated. | Nothing is repeated, but the rhythm is the same. || From Lincoln's Gettysburg Address (1863). Three small words, of, by and for, contain a whole theory of democracy.
`, 3);
/* ============================================================ BETWEEN TWO LANGUAGES ============================================================ */
// norsk | beste engelske | tre som ikke holder | hvorfor (norsk)
const OVS = R(`
Jeg har bodd her siden 2019. | I have lived here since 2019. | I lived here since 2019. | I live here since 2019. | I have lived here for 2019. | Noe som startet før og fortsatt varer, får <have lived>. <Since> + tidspunkt, <for> + tidsrom.
Hvor lenge har du kjent ham? | How long have you known him? | How long do you know him? | How long did you know him? | How long are you knowing him? | Kjennskapet varer fortsatt: <have known>.
Da jeg var liten, bodde vi ved havet. | When I was little, we lived by the sea. | Then I was little, we lived by the sea. | When I was little, lived we by the sea. | Since I was little, we lived by the sea. | «Da» som binder to setninger sammen, er <when>. Engelsk snur ikke ordstillingen.
Det var en gang en konge som hadde tre døtre. | Once upon a time there was a king who had three daughters. | It was once a king who had three daughters. | There was one time a king which had three daughters. | It was a time a king had three daughters. | «Det var» = <there was> når noe finnes. Eventyr begynner med <Once upon a time>.
Man vet aldri. | You never know. | Man never knows. | Men never know. | It never knows. | «Man» blir oftest <you>, <people> eller <one>.
Han lot som om han sov. | He pretended to be asleep. | He let as if he slept. | He made as he was sleeping. | He seemed to be asleep. | «Late som» = <pretend>. <Seemed> sier bare at det så slik ut.
Hun ble født i 1902. | She was born in 1902. | She is born in 1902. | She became born in 1902. | She has been born in 1902. | Et fast tidspunkt i fortiden: <was born>.
Det spiller ingen rolle. | It doesn't matter. | It plays no role for it. | It has no part. | It doesn't mean. | «Spille en rolle» kan være <play a part>, men «det spiller ingen rolle» er <it doesn't matter>.
Boka handler om en flukt. | The book is about an escape. | The book handles about an escape. | The book acts of an escape. | The book deals an escape. | «Handle om» = <be about> eller <deal with>.
Etter min mening er slutten svak. | In my opinion, the ending is weak. | After my meaning, the ending is weak. | According to me, the ending is weak. | In my meaning, the ending is weak. | <According to> brukes om andre: <according to the critic>. Om deg selv: <in my opinion>.
Loven gjelder ikke for turister. | The law does not apply to tourists. | The law does not count for tourists. | The law is not valued for tourists. | The law does not concern about tourists. | «Gjelde for» = <apply to>.
Hun rakk ikke bussen. | She missed the bus. | She didn't reach out for the bus. | She couldn't arrive the bus. | She lost the bus. | «Ikke rekke» = <miss>. <Lose> betyr å miste noe man eier.
Vi må ta stilling til forslaget. | We have to decide what we think of the proposal. | We have to take position to the proposal. | We have to take a stand up for the proposal. | We have to put the proposal in position. | «Ta stilling til» finnes ikke ord for ord. Si hva det betyr.
Det er synd at teateret stenger. | It is a pity that the theatre is closing. | It is a sin that the theatre is closing. | It is sad for the theatre is closing. | It is shame on the theatre closing. | «Synd» = <a pity> eller <a shame>. <Sin> er synd i religiøs forstand.
Han er blitt sykere etter at han flyttet. | He has become more ill since he moved. | He became more ill after that he moved. | He is become sicker after he moved. | He has been iller after he has moved. | «Er blitt» = <has become>. «Etter at» = <after> eller <since>, aldri <after that>.
Kritikerne roste skuespillet opp i skyene. | The critics praised the play to the skies. | The critics rose the play up in the clouds. | The critics boasted the play to the clouds. | The critics praised the actor in the clouds. | «Skuespill» = <play>. Uttrykket er <praise to the skies>.
Samfunnet må ta vare på de svakeste. | Society must take care of the weakest. | The society must take care of the weakest. | Society must take care for the weakest. | The society must be careful of the weakest. | <Society> uten <the> når vi mener samfunnet i sin alminnelighet.
Forfatteren vil fram til at krig er meningsløst. | The author's point is that war is meaningless. | The author will forward that war is meaningless. | The author wants to arrive that war is meaningless. | The author will come to that war is meaningless. | Oversett meningen: hva er poenget?
Det er blitt vanlig å jobbe hjemmefra. | It has become common to work from home. | It is become normal to work from home. | There has become common to work from home. | It became usually to work from home. | «Er blitt» = <has become>, og <common> er adjektivet.
Selv om han tapte, var han fornøyd. | Even though he lost, he was satisfied. | Even if he lost, was he satisfied. | Self if he lost, he was satisfied. | Despite he lost, he was satisfied. | <Even though> om noe som har skjedd. Etter <despite> kommer et substantiv eller <-ing>, ikke en hel setning.
Ingen av partene ville gi seg. | Neither side would give in. | None side would give in. | Neither side would give themselves. | No one of the sides would give up it. | To parter: <neither side>. «Gi seg» = <give in>.
Dette er bare toppen av isfjellet, for å si det sånn. | This is only the tip of the iceberg, so to speak. | This is only the top of the ice mountain, to say it so. | This is just the tip of the iceberg, for saying it. | This is only the peak of the icecap, so to speak. | To faste uttrykk: <the tip of the iceberg> og <so to speak>.
Han hadde ikke behøvd å lyve. | He needn't have lied. | He hadn't needed for lying. | He mustn't have lied. | He couldn't have lied. | <Needn't have> + partisipp: Det var unødvendig, men han gjorde det. <Mustn't> er et forbud.
Så vidt jeg vet, er brevet ekte. | As far as I know, the letter is genuine. | So far I know, the letter is genuine. | So wide as I know, the letter is genuine. | As long as I know, the letter is genuine. | «Så vidt jeg vet» = <as far as I know>. <As long as> = «så lenge».
`).map(x => ({ no: x[0], ok: x[1], f: x.slice(2, 5), h: x[5] }));
const ORDTAK = R(`
Borte bra, men hjemme best. | There's no place like home.
Mange bekker små gjør en stor å. | Every little helps.
Den som ler sist, ler best. | He who laughs last laughs longest.
Smi mens jernet er varmt. | Strike while the iron is hot.
Man skal ikke skue hunden på hårene. | Don't judge a book by its cover.
Ingen røyk uten ild. | There's no smoke without fire.
Brent barn skyr ilden. | Once bitten, twice shy.
Borte fra øyet, borte fra sinnet. | Out of sight, out of mind.
Like barn leker best. | Birds of a feather flock together.
Den tid, den sorg. | We'll cross that bridge when we come to it.
Bedre føre var enn etter snar. | Better safe than sorry.
Å slå to fluer i én smekk. | To kill two birds with one stone.
Mye skrik og lite ull. | Much ado about nothing.
Det er ikke gull alt som glimrer. | All that glitters is not gold.
`);
const LAAN = R(`
kosher | Yiddish | allowed by Jewish food laws; proper
bungalow | Hindi or Gujarati | a house with one floor
ski | Norwegian | you fasten two of them to your feet in winter
kindergarten | German | a place for children before school
tsunami | Japanese | a huge wave, often caused by an earthquake
alcohol | Arabic | a substance in beer and wine
tomato | Nahuatl, through Spanish | a red fruit used in salads
robot | Czech | a machine that does work for people
fjord | Norwegian | a long, narrow arm of the sea between steep hills
ballet | French, from Italian | a kind of dance
boomerang | an Aboriginal language | it comes back when you throw it
`);
const FELLES = eksbank({ "Old Norse": "came with the Vikings, often short everyday words", French: "came with the Normans after 1066, often about law, food and power", "Latin or Greek": "came through the church, science and learning" }, `
sky | Old Norse | compare the Norwegian «sky»
government | French | power and administration
husband | Old Norse | from «húsbóndi», the master of the house
beef | French | the meat got a French name, and the animal kept the English one, "cow"
hypothesis | Latin or Greek | the language of science
they | Old Norse | even a pronoun was borrowed
court | French | law and the royal household
window | Old Norse | from «vindauga», wind-eye
photograph | Latin or Greek | Greek: light + write
egg | Old Norse | the same word as in Norwegian
justice | French | law
democracy | Latin or Greek | Greek: people + rule
knife | Old Norse | compare «kniv»
psychology | Latin or Greek | Greek: soul + study
parliament | French | from "parler", to speak
wrong | Old Norse | compare the Norwegian «vrang»
`, { hva: "origin", spm: "Where did this word come into English from?", sort: "Sort the words by origin.", hint: "Everyday words, words of power, or words of science?" });
const vOVS = (r, n) => { const x = r.av(vindu(OVS, n, 14)); return V(`Which translation is best? ¤ «${x.no}»`, x.ok, x.f, `~<${x.ok}> // ~${x.h}`, { hint: "Translate the meaning, not the words. Then check tense and word order." }); };
ferd({
  id: "e13-oversett", kap: "A precise and varied language", navn: "Translate and compare", ikon: "NO→EN", om: "Oversett meningen, ikke ordene, og se hva norsk og engelsk har felles.", rask: r => { const x = r.av(ORDTAK); return { q: x[0], svar: en(x[1]), feil: r.trekk(ORDTAK.filter(y => y !== x), 3).map(y => en(y[1])) }; },
  hint: "What would an English speaker say in this situation?",
  forklar: () => [
    { t: "En god oversettelse bærer over **meningen**, ikke ordene. Spør: *Hva ville en engelsktalende sagt i denne situasjonen?*", f: linjer([[["«Det spiller ingen rolle.»", "graa", "ord for ord: play no role"]], ["→", ["It doesn't matter.", "gronn", "samme mening"]]]) },
    { t: "Norsk og engelsk er **slektninger**. Vikingene ga engelsk ord som <sky, egg, knife, window> og til og med <they>. Derfor kjenner du igjen mye, og derfor blir du også lurt.", f: tab([["Fra norrønt", "Fra fransk", "Fra latin/gresk"], ["<egg, sky, wrong>", "<beef, court, justice>", "<hypothesis, democracy>"]]) },
    { t: "**Ordstillingen** skiller oss. Norsk har verbet på plass nummer to. Engelsk beholder subjekt + verb.", f: feilrett([["In 1066 came the Normans to England.", "In 1066 the Normans came to England."]]) },
    { t: "**Tidene** skiller oss også. Norsk kan si «huset er bygd i 1890». Med et tidspunkt i fortiden må engelsk ha <was>.", f: feilrett([["The house is built in 1890.", "The house was built in 1890."], ["I live here since 2019.", "I have lived here since 2019."]]) },
    { t: "**Ordtak** har ofte en tvilling med et annet bilde. Der vi har hunden og hårene, har engelsk en bok og et omslag.", f: linjer([[["«Man skal ikke skue hunden på hårene.»", "graa"]], [["Don't judge a book by its cover.", "gronn"]]]) }
  ]
}, [[vOVS, "12345"], [vOVS, "2345"],
  [(r, n) => { const x = r.av(vindu(ORDTAK, n, 9)); return V(`Which English saying has the same meaning? ¤ «${x[0]}»`, x[1], r.trekk(ORDTAK.filter(y => y !== x), 3).map(y => y[1]), `~«${x[0]}» = <${x[1]}>`, { hint: "The picture may be different. Look for the same advice." }); }, "123"],
  [(r, n) => { const l = r.trekk(ORDTAK, 4); return PA("Match the sayings.", l.map(x => [`«${x[0]}»`, x[1]]), l.map(x => `~«${x[0]}» = <${x[1]}>`), { hint: "Find the ones that share a picture first." }); }, "234"],
  [FELLES.hvilken, "123"], [FELLES.sorter, "345"],
  [(r, n) => { const x = r.av(LAAN); return V(`Which language did English get this word from? ¤ **${stor(x[0])}**: ${x[2]}.`, x[1], andre(r, LAAN.map(y => y[1]).filter(y => !(y.includes("French") && x[1].includes("Spanish"))), x[1], 3), `"${stor(x[0])}" comes from ${x[1]}. English has always borrowed freely.`, { hint: "Where in the world would you first find this thing?" }); }, "1245"]
], `
3W Correct the translation of «Etter min mening er boka for lang.» | After my meaning, the book is too long. | In my opinion, the book is too long. / In my opinion the book is too long. / In my view, the book is too long. / In my view the book is too long. || ~«Etter min mening» = <in my opinion>.
3W Correct the translation of «Hun har vært lege siden 2010.» | She is a doctor since 2010. | She has been a doctor since 2010. / She's been a doctor since 2010. || Something that began in the past and is still true needs the present perfect.
4W Correct the translation of «I 1814 fikk Norge sin egen grunnlov.» | In 1814 got Norway its own constitution. | In 1814 Norway got its own constitution. / In 1814, Norway got its own constitution. / In 1814 Norway received its own constitution. / In 1814, Norway received its own constitution. || English keeps the order subject + verb, also after a time phrase.
4W Correct the translation of «Forfatteren mener at krig er meningsløst.» | The author means that war is pointless. | The author thinks that war is pointless. / The author believes that war is pointless. / The author thinks war is pointless. / The author believes war is pointless. / The author argues that war is pointless. || ~«Mene» om holdninger er <think>, <believe> eller <argue>. <Mean> brukes om hva ord betyr, eller om hensikt.
45W Correct the translation of «Han er blitt advart tre ganger.» | He is been warned three times. | He has been warned three times. / He's been warned three times. || ~«Er blitt» = <has been> i passiv.
5W Correct the translation of «Det er ingen grunn til å tvile.» | It is no reason to doubt. | There is no reason to doubt. / There's no reason to doubt. || ~Når «det er» betyr at noe finnes, bruker engelsk <there is>.
45? A translator meets the Norwegian word «koselig». Why is there no single right answer? | The best word depends on the situation. | The word has no meaning in Norwegian. | English has no words for feelings at all. | Translators are not allowed to explain. || A room can be cosy, an evening pleasant and a person nice. The translator must choose, and something is always lost.
45F Which of these changes can be good choices in a translation? | replacing a saying with one that readers know ; splitting a long sentence in two | leaving out passages that you disagree with ; adding your own ending || A translator may change the form in order to keep the meaning, but must be loyal to the text.
5? A poem rhymes in Norwegian. The translator keeps the images but drops the rhyme. What has the translator done? | chosen one kind of loyalty over another | made a mistake that has to be corrected | written a completely new and different poem | followed the only rule that exists || Meaning, sound, rhythm: it is seldom possible to keep all of them.
5K English has pairs of words, one Germanic and one French or Latin. Which is which? | Germanic (everyday): ask ; begin ; help ; freedom | French or Latin (formal): enquire ; commence ; assist ; liberty || After 1066 the ruling class spoke French. The formal words still sound "finer" today.
`, 3);
/* ---------- De feilene som blir igjen ---------- */
const FEILR = { dingle: "The phrase at the beginning must describe the subject that follows it.", samsvar: "Find the head of the subject. The words between the subject and the verb do not count.", mengde: "Fewer and number for things you can count; less and amount for things you cannot count.", the: "No 'the' when you speak about something in general: society, nature, history, life.", pronomen: "Whom is an object form: use it after a preposition. Who is a subject form.", ligge: "Lie–lay–lain: be in a position. Lay–laid–laid: put something down.", forveksling: "The two words look alike but do not mean the same.", komma: "Two complete sentences cannot be joined by a comma alone.", kond: "No 'would' in the if-clause itself.", prep: "This is a fixed combination. Learn the preposition together with the word.", ref: "It must be clear what the pronoun refers to.", dobbel: "Say it once. The second word repeats what the first has already said." };
const FEILT = `
There were far [fewer|less|lesser] voters than in the last election. | mengde
The quality of the translations [varies|vary|varying] a great deal. | samsvar
[Society|The society|A society] has changed since the novel was written. | the
The two countries are [different from|different of|different with] each other in many ways. | prep
If I [had known|would have known|would know], I would have stayed. | kond
A large [number|amount|quantum] of people left the country. | mengde
The letter has [lain|laid|lay] in the drawer for fifty years. | ligge
The war had a great [effect|affect|effort] on her poetry. | forveksling
Each of the characters [has|have|having] something to hide. | samsvar
Walking through the ruins, [she was struck by the silence|the silence struck her|it was a silence that struck her]. | dingle
The man to [whom|who|which] the letter was addressed never read it. | pronomen
The [principal|principle|principality] reason for the revolt was hunger. | forveksling
[Nature|The nature|A nature] plays an important role in Romantic poetry. | the
The list of names [was|were|have been] read aloud in the square. | samsvar
He [lay|laid|lied] on the grass and looked at the clouds. | ligge
The novel is [based on|based in|based at] a true story. | prep
Neither the king nor his ministers [were|was|has been] prepared for war. | samsvar
The two [reasons for|reasons to|reasons of] the crisis are well known. | prep
The conflict is [complex; there|complex, there|complex there] are no simple solutions. | komma
She [implied|inferred|implicated] that he had lied, but she never said it directly. | forveksling
The author's use of images [is|are|being] striking. | samsvar
[In conclusion|To finally conclude at the end|In final conclusion at the end], the play is about power. | dobbel
What the critics disliked [was|were|have been] the ending. | samsvar
`, FEILB = feilbank(FEILT, FEILR, "Find the subject. Then ask what each word refers to.", { sp: "Choose the correct alternative.", sp3: "Choose the correct alternative in all three sentences." });
// Setningene som bare kan rettes på én måte, med den første feilen i hver
const FEILS = feilbank(FEILT.split("\n").filter(l => !/\| (dingle|dobbel|komma)$/.test(l)).map(l => l.replace(/\[([^|\]]+\|[^|\]]+)\|[^\]]*\]/, "[$1]")).join("\n"), FEILR, "Find the subject. Then ask what each word refers to."), rettFeil = (r, n) => { const o = FEILS.rett(r, n), s = [].concat(o.svar)[0]; return s.includes("different from") ? { ...o, svar: [s, s.replace("different from", "different to"), s.replace("different from", "different than")] } : o; };
const DING = R(`
Having read the letter, the truth became clear to him. | Having read the letter, he saw the truth.
Published in 1847, the first readers were shocked by the novel. | Published in 1847, the novel shocked its first readers.
Running for the bus, my hat blew off. | Running for the bus, I lost my hat.
Tired after the march, the food tasted wonderful to the soldiers. | Tired after the march, the soldiers thought that the food tasted wonderful.
Hidden behind a painting, the thief found the safe. | The thief found the safe, which was hidden behind a painting.
As a child, my grandmother told me stories about the war. | When I was a child, my grandmother told me stories about the war.
Looking out of the window, the mountains were covered in snow. | Looking out of the window, we saw that the mountains were covered in snow.
Written in haste, the author later regretted the poem. | Written in haste, the poem was later regretted by the author.
After failing three times, the exam was finally passed. | After failing three times, she finally passed the exam.
`);
const vDING = (r, n) => { const x = r.av(vindu(DING, n, 6)), o = r.trekk(DING.filter(y => y !== x), 2); return r.sjanse(.5)
  ? V(`Something is wrong here. Which correction works? ¤ ${x[0]}`, x[1], [x[0].replace(", ", " – "), x[0].replace(/,/, " and").replace(/\.$/, ", though.")], `The opening phrase describes the wrong subject. Corrected: ${x[1]}`, { hint: "Who or what does the opening phrase describe? Does that word come first after the comma?" })
  : V("Which sentence is correct?", x[1], o.map(y => y[0]).concat(x[0]), [`${x[0]} Here the opening phrase attaches itself to the wrong subject. This is called a dangling modifier.`], { hint: "After the opening phrase, the subject must be the one who does it." }); };
ferd({
  id: "e13-feil", kap: "A precise and varied language", navn: "Errors that survive", ikon: "✓?", om: "Hengende innledninger, samsvar på avstand og andre feil som overlever stavekontrollen.", rask: FEILB.rask,
  hint: "Find the subject. Then ask what each word refers to.",
  forklar: () => [
    { t: "Feilene som er igjen på dette nivået, er de stavekontrollen ikke ser, for hvert ord finnes. Du må lese etter **sammenheng**.", f: feilrett([["The principle reason …", "The principal reason …"], ["It had a big affect.", "It had a big effect."]]) },
    { t: "**Hengende innledning** (<dangling modifier>): Innledningen henger seg på det første subjektet den møter. Da kan det bli hatten som løper.", f: linjer([[["Running for the bus,", "bla"], ["my hat", "rod", "løper hatten?"], "blew off."], [["Running for the bus,", "bla"], ["I", "gronn", "ja, jeg løp"], "lost my hat."]]) },
    { t: "**Samsvar på avstand**: Finn kjernen i subjektet, og se bort fra alt i mellom.", f: linjer([[["The quality", "gronn", "kjernen"], ["of the translations", "graa", "tell ikke denne"], ["varies.", "gronn"]]]) },
    { t: "**Generelle begreper** har ikke <the> på engelsk: <society, nature, history, democracy>. Norsk har bestemt form, og derfor glipper det.", f: feilrett([["The society has changed.", "Society has changed."]]) },
    { t: "Lag din egen **feilliste**: Skriv ned de fem feilene du gjør oftest, og les gjennom teksten fem ganger, én gang for hver." }
  ]
}, [[FEILB.fyll, "123"], [FEILB.velg, "1234"], [FEILB.fyll3, "345"], [rettFeil, "45"], [FEILB.finn, "345"], [FEILB.flere, "45"], [vDING, "345"]], `
12K Can you count it? | Fewer / a number of: letters ; soldiers ; mistakes ; votes | Less / an amount of: money ; snow ; information ; work || Information is uncountable in English: much information, a piece of information.
23P Match the word with its meaning. | affect = influence (verb) ; effect = result (noun) ; principal = most important ; principle = a basic rule || Principal ends in -pal, like a pal at the head of the school. A principle is a rule.
4? "The minister told the mayor that he had made a mistake." What is the problem? | We do not know who made the mistake. | The past perfect is wrong in this sentence. | "Told" cannot be followed by a person. | There should be a comma before "that". || "He" can refer to either of them. Repeat the noun or rewrite the sentence.
45F Which sentences say the same thing twice? | The two twins returned back to the village. ; The reason is because he was afraid. | The twins returned to the village. ; He lied because he was afraid. || "Twins" are two, "return" means go back, and "reason" already contains "because".
5W Remove the words that say the same thing twice. | In my opinion, I think that the ending is weak. | In my opinion, the ending is weak. / I think that the ending is weak. / I think the ending is weak. / In my opinion the ending is weak. || "In my opinion" and "I think" have the same job. Choose one.
`, 4);
/* ============================================================ LITERATURE IN ITS TIME ============================================================ */
const EPOKE = eksbank({ "the Renaissance": "about 1500–1660: interest in the ancient world and in what a human being can be; the great age of the theatre", "the Enlightenment": "about 1700–1790: reason, order and satire", Romanticism: "about 1790–1830: feeling, imagination, nature and the individual", "the Victorian age": "1837–1901: broad, realistic novels about class, money and morals", Modernism: "about 1900–1945: broken forms, inner thoughts and doubt", "postcolonial literature": "from about 1950: writers from former colonies tell their own stories, often in English" }, `
A prince stands alone on the stage and wonders whether life is worth living. | the Renaissance | a monologue in a play from about 1600
A poet walks alone among mountains and lakes and finds the truth in nature. | Romanticism | nature and the individual
A long novel follows an orphan from the workhouse to a respectable home. | the Victorian age | class, money and morals in a realistic novel
A whole novel takes place in a single day, mostly inside people's thoughts. | Modernism | inner thoughts instead of a plot
A Nigerian novel describes the arrival of the missionaries, seen from the village. | postcolonial literature | the colonised tell the story
A writer uses cool logic and biting satire to expose the cruelty of the rich. | the Enlightenment | reason and satire
A scientist creates a living being and flees from it in horror. | Romanticism | strong feelings and the dangerous side of the imagination
A poem consists of fragments in several languages, without a clear narrator. | Modernism | broken form
A traveller visits a country of tiny people, whose quarrels resemble our own. | the Enlightenment | satire dressed up as a travel story
A factory owner learns that his workers are human beings. | the Victorian age | the social problems of the Industrial Revolution
A witty heroine in a comedy dresses as a man, and the lines are in blank verse. | the Renaissance | the age of the theatre
A family chronicle begins at the very moment when India becomes independent. | postcolonial literature | the new nation is born with the main character
"O lonely hills! In your cold wind I found the voice that all the cities took from me." | Romanticism | our own imitation: nature gives the poet back his voice
"Mr Grindle, who had made his fortune in buttons, held that the poor were poor from choice." | the Victorian age | our own imitation: a narrator who comments on class and money
"Clock. Rain on the glass. Had she locked? She had locked. The war was over; his chair was not." | Modernism | our own imitation: fragments and stream of consciousness
"They beat my hand for speaking my own language. Now I write in theirs, and it does as I say." | postcolonial literature | our own imitation: the language is taken over
"Reason must be our candle, Sir; and he who blows it out deserves to fall down the stairs." | the Enlightenment | our own imitation: reason, order and wit
"Thou speak'st of honour, lord; I speak of bread." | the Renaissance | our own imitation: blank verse and "thou"
`, { hva: "period", spm: "Which period or movement does this suggest?", sort: "Sort the examples by period.", hint: "Look for the clue: nature, reason, class, fragments or colonial history?" });
const VERK = tidsbank(`
1600 | "Hamlet" by William Shakespeare is written (about 1600)
1667 | "Paradise Lost" by John Milton
1719 | "Robinson Crusoe" by Daniel Defoe
1726 | "Gulliver's Travels" by Jonathan Swift
1798 | "Lyrical Ballads" by Wordsworth and Coleridge
1813 | "Pride and Prejudice" by Jane Austen
1818 | "Frankenstein" by Mary Shelley
1847 | "Jane Eyre" by Charlotte Brontë
1861 | "Great Expectations" by Charles Dickens is published as a book
1884 | "Adventures of Huckleberry Finn" by Mark Twain
1899 | "Heart of Darkness" by Joseph Conrad begins to appear in a magazine
1922 | "The Waste Land" by T. S. Eliot
1937 | "Their Eyes Were Watching God" by Zora Neale Hurston
1958 | "Things Fall Apart" by Chinua Achebe
1987 | "Beloved" by Toni Morrison
`, "Put the works in chronological order, earliest first.");
const FORFV = R(`
Mary Shelley | "Frankenstein" | a scientist and his creature
Charlotte Brontë | "Jane Eyre" | a governess who insists on her own worth
Jane Austen | "Pride and Prejudice" | marriage, money and wrong first impressions
Jonathan Swift | "Gulliver's Travels" | a satire in the form of a travel book
Charles Dickens | "Great Expectations" | a poor boy who gets money from an unknown person
Virginia Woolf | "Mrs Dalloway" | one day in London after the First World War
Chinua Achebe | "Things Fall Apart" | an Igbo village meets the colonial power
Mark Twain | "Adventures of Huckleberry Finn" | a boy and a man who has escaped from slavery travel down the Mississippi
Toni Morrison | "Beloved" | the memory of slavery haunts a house
Joseph Conrad | "Heart of Darkness" | a journey up a river in colonial Africa
`);
ferd({
  id: "e13-epoker", kap: "Literature in its time", navn: "From Shakespeare to today", ikon: "1600", om: "Epokene i engelskspråklig litteratur, hva som kjennetegner dem, og hvorfor.", rask: r => { const x = r.av(FORFV); return { q: en(`Who wrote ${x[1]}?`), svar: x[0], feil: andre(r, FORFV.map(y => y[0]), x[0], 3) }; },
  hint: "What had just happened in society when this was written?",
  forklar: () => [
    { t: "En epoke er en **merkelapp vi har satt på i ettertid**. Ingen våknet i 1798 og bestemte seg for å være romantiker. Men merkelappene hjelper oss å se mønstre.", f: tidsl([["ca. 1600", "Renessansen: teater, mennesket i sentrum"], ["1700-tallet", "Opplysningstiden: fornuft og satire"], ["ca. 1800", "Romantikken: følelse og natur"], ["1837–1901", "Viktoriatiden: roman, klasse, moral"], ["ca. 1920", "Modernismen: brudd og tvil"], ["etter 1950", "Postkolonial litteratur: nye stemmer"]]) },
    { t: "Hver epoke er et **svar** på noe. Spør alltid: *Hva hadde nettopp skjedd?*", f: tab([["Hendelse", "Svar i litteraturen"], ["Fabrikker og byer vokser fram", "Romantikerne søker til naturen"], ["Fattigdom og barnearbeid", "Dickens skriver om barn i nød"], ["Første verdenskrig", "Modernistene bryter opp formen"], ["Koloniene blir frie", "Forfatterne forteller historien fra sin side"]]) },
    { t: "Bruk epoken som **lommelykt**, ikke som stempel. Et verk kan passe dårlig i boksen sin, og det er ofte det mest interessante ved det.", f: feilrett([["The poem is Romantic because it is from 1800.", "The poem is typical of Romanticism because it finds truth in nature, but its angry politics points elsewhere."]]) },
    { t: "Vanlig feil: å blande <Romantic> (epoken, med stor R) og <romantic> (kjærlighet). «Frankenstein» er romantisk i den første betydningen.", f: bokser([["<Romantic>", "følelse, fantasi, natur, enkeltmennesket. Epoken fra ca. 1790", "bla"], ["<romantic>", "som handler om kjærlighet", "rod"]]) }
  ]
}, [[EPOKE.hvilken, "1234"], [EPOKE.sorter, "2345"], [EPOKE.finn, "23"], [EPOKE.alle, "45"], [VERK.rekke, "2345"],
  [(r, n) => { const x = r.av(vindu(FORFV, n, 7)); return V(`Who wrote ${x[1]}?`, x[0], andre(r, FORFV.map(y => y[0]), x[0]), `${x[1]} by ${x[0]}: ${x[2]}.`, { hint: `It is about: ${x[2]}.` }); }, "12"],
  [(r, n) => { const l = r.trekk(FORFV, 5); return PA("Match each work with what it is about.", l.map(x => [x[1], x[2]]), l.map(x => `${x[1]} by ${x[0]}: ${x[2]}.`), { hint: "The titles give you some clues." }); }, "123"]
], `
2P Match the period with an event that shaped it. | the Romantic poets = the French Revolution ; Victorian novels = the growth of factories and cities ; Modernism = the First World War ; postcolonial literature = the end of the British Empire || Literature answers the questions that its own time asks.
3P Match the American movement with its idea. | Transcendentalism = truth is found in nature and in your own conscience ; the Harlem Renaissance = Black artists in the 1920s celebrate and explore their own culture ; Gothic fiction = fear, darkness and secrets of the mind ; Realism = ordinary people and everyday speech || Thoreau, the poets of Harlem, Poe and Twain are well-known examples.
34? Which of these is "Romantic" as the name of a period? | a poem about a storm that awakens the soul | a film about two people who fall in love in Paris | a love letter with roses on the envelope | a candlelit dinner for two || Romanticism with a capital R is about imagination, nature and strong feelings.
4? Why did the novel become the leading form in the Victorian age? | More people could read, and novels came out in cheap instalments. | Theatres had been closed by law, and poems were forbidden. | Books were given away free of charge to every household in the country. | Queen Victoria wrote novels herself and set the fashion. || Dickens published his novels chapter by chapter in magazines, with cliffhangers.
45? Why did many writers after the First World War break with traditional forms? | The old forms no longer seemed to fit a shattered world. | They had never learned the traditional forms at school. | Paper was expensive, and short texts were cheaper to print. | The government wanted all writers to use a modern style. || Fragments and sudden shifts imitate how reality was experienced.
45? A postcolonial author writes in English but leaves some words from her own language untranslated. What may be the point? | The reader must for once be the outsider. | The author does not know the English words. | The publisher has forgotten to correct the text. | The words have no meaning in any language. || The reader has to work it out from the context, just as people in the colonies once had to.
5? What is the danger of reading a text only as "typical of its period"? | We may overlook what makes this text different. | We may learn too much about its historical background. | We may have to read other texts from the same time. | We may discover that the author was not alone. || The best writers often break the rules of their own age.
5F Jean Rhys's novel "Wide Sargasso Sea" (1966) gives a voice to the wife who is locked up in the attic in "Jane Eyre". What does such a "writing back" do? | It questions who was allowed to speak in the older book. ; It places the older book in a colonial context. | It proves that the older book was written by someone else. ; It makes it unnecessary to read the older book. || In Brontë's novel, Bertha Mason from Jamaica never gets to tell her own story.
`, 4);
/* ---------- Shakespeare ---------- */
const EMOD = R(`
thou | you (one person, as the subject) | Thou art my friend.
thee | you (one person, as the object) | I love thee well.
thy | your | Give me thy hand.
hath | has | He hath no money.
doth | does | She doth protest.
art | are (with thou) | Thou art late.
'tis | it is | 'Tis cold tonight.
ere | before | Come back ere sunset.
wherefore | why | Wherefore weep you?
hither | to this place | Come hither, boy.
thither | to that place | He went thither alone.
whence | from where | Whence come you?
methinks | it seems to me | Methinks he lies.
anon | soon, at once | I come anon.
nay | no | Nay, do not go.
alas | what a pity, how sad | Alas, he is dead.
knave | dishonest man | Out of my house, knave!
prithee | please | I prithee, tell me more.
`);
const SITAT = R(`
"What's in a name? That which we call a rose / By any other name would smell as sweet." | Romeo and Juliet | A name does not change what a thing really is.
"Brevity is the soul of wit." | Hamlet | A clever speaker says things briefly.
"Uneasy lies the head that wears a crown." | Henry IV, Part 2 | Those who have power sleep badly.
"All the world's a stage, / And all the men and women merely players." | As You Like It | We play different roles through life.
"The course of true love never did run smooth." | A Midsummer Night's Dream | People who love each other always meet obstacles.
"There is nothing either good or bad, but thinking makes it so." | Hamlet | Our own thoughts decide how we experience things.
"Some are born great, some achieve greatness, and some have greatness thrust upon 'em." | Twelfth Night | There are several roads to an important position, and one of them is pure chance.
"Parting is such sweet sorrow." | Romeo and Juliet | It hurts to say goodbye, but the pain is also lovely.
"Love looks not with the eyes, but with the mind." | A Midsummer Night's Dream | When we are in love, we do not see the other person as they are.
"Give every man thine ear, but few thy voice." | Hamlet | Listen to everyone, but be careful about what you say.
`);
const PENTA = L(`
The morning came with silver in its hair.
I never saw a ship so far from home.
You cannot buy the silence that you need.
The king has lost his crown and found a friend.
And every street was full of falling snow.
We danced until the lamps began to fade.
My father's house is empty in the rain.
Forgive the hand that wrote the letter wrong.
`), IKKEP = L(`
Rain, rain, rain on the roof all night.
In the beginning there was only the wind and the sea.
Come home.
Under the table the children were whispering.
Nobody told me that you were already here waiting.
Silence.
Down by the harbour, a man with a dog.
Yes, I remember the summer you taught me to swim.
`);
ferd({
  id: "e13-shakespeare", kap: "Literature in its time", navn: "Reading Shakespeare", ikon: "thou", om: "Språket, versene og menneskene i skuespill og sonetter fra 1590-årene og utover.", lang: true, andel: .5, rask: r => { const x = r.av(EMOD); return { q: en(`"${stor(x[0])}" means:`), svar: x[1], feil: andre(r, EMOD.map(y => y[1]), x[1], 3) }; },
  hint: "Read to the punctuation mark, not to the end of the line.",
  forklar: () => [
    { t: "Shakespeare skrev **tidlig moderne engelsk**. Det er nærmere oss enn det ser ut. Lær en håndfull små ord, så løsner det.", f: tab([["Da", "Nå"], ["<thou / thee>", "<you>"], ["<thy>", "<your>"], ["<hath, doth>", "<has, does>"], ["<wherefore>", "<why> (ikke <where>!)"], ["<ere>", "<before>"]]) },
    { t: "Mye er skrevet i **blankvers**: ti stavelser, annenhver trykksterk, uten enderim. Det høres ut som et hjerteslag.", f: linjer([["but", ["SOFT", "rod"], "what", ["LIGHT", "rod"], "through", ["YON", "rod"], "der", ["WIN", "rod"], "dow", ["BREAKS", "rod"]]], { s: 16 }) },
    { t: "Les til **tegnet**, ikke til linjeslutt. En setning kan gå over tre linjer.", f: ark("The evil that men do lives after them,\nThe good is oft interred with their bones;", "", "lilla") },
    { t: "Stykkene ble spilt om **dagen**, nesten uten kulisser. Derfor forteller replikkene hvor vi er, og hva klokka er. Kvinnerollene ble spilt av unge gutter.", f: bokser([["Ingen scenelys", "<\"Come, thick night\">: ordene gjør det mørkt.", "bla"], ["Ingen kvinner på scenen", "En gutt spiller en kvinne som kler seg ut som mann.", "oransje"]]) },
    { t: "Vanlig feil: <Wherefore art thou Romeo?> betyr ikke «hvor er du?». Julie spør **hvorfor** han må hete Romeo, for navnet gjør dem til fiender.", f: feilrett([["Where are you, Romeo?", "Why are you Romeo (and not someone else)?"]]) }
  ],
  tekster: tekster(`
# Sonnet 18 (published 1609)
Shall I compare thee to a summer's day?
Thou art more lovely and more temperate:
Rough winds do shake the darling buds of May,
And summer's lease hath all too short a date:
Sometime too hot the eye of heaven shines,
And often is his gold complexion dimm'd,
And every fair from fair sometime declines,
By chance, or nature's changing course untrimm'd:
But thy eternal summer shall not fade,
Nor lose possession of that fair thou ow'st,
Nor shall death brag thou wander'st in his shade,
When in eternal lines to time thou grow'st,
So long as men can breathe, or eyes can see,
So long lives this, and this gives life to thee.
:? What is the poet's answer to his own question? | You are better than a summer's day. | You are as warm as a summer's day. | Summer is more beautiful than you. | No one can be compared to anything. || "Thou art more lovely and more temperate."
:? What is "the eye of heaven"? | the sun | the moon | the poet's own eye | a star || Sometimes it is too hot, and often its "gold complexion" is hidden by clouds.
:? What is wrong with summer? | It is short and unstable. | It is long and boring. | It is too cold and dark. | It is only for the rich. || The winds are rough, it is too hot or too cloudy, and "summer's lease hath all too short a date".
:? Where is the turn? | at "But thy eternal summer shall not fade" | at "Rough winds do shake the darling buds" | at "And often is his gold complexion dimm'd" | at "Thou art more lovely and more temperate" || Line nine: from what fades to what lasts.
:? What does "this" refer to in the last line? | the poem | the summer | the sun | death || As long as people read the poem, the loved one lives. The poem is bragging a little, and so far it has been right.
# Antony speaks at Caesar's funeral, "Julius Caesar" (about 1599)
*Brutus and the others have murdered Caesar. Brutus has allowed Antony to speak, on condition that he does not blame them.*

Friends, Romans, countrymen, lend me your ears;
I come to bury Caesar, not to praise him.
The evil that men do lives after them,
The good is oft interred with their bones;
So let it be with Caesar. The noble Brutus
Hath told you Caesar was ambitious.
If it were so, it was a grievous fault,
And grievously hath Caesar answer'd it.
Here, under leave of Brutus and the rest,
For Brutus is an honourable man,
So are they all, all honourable men,
Come I to speak in Caesar's funeral.
He was my friend, faithful and just to me;
But Brutus says he was ambitious,
And Brutus is an honourable man.
:? What does Antony say that he has come to do? | bury Caesar | praise Caesar | accuse Brutus | take over power || But this is not quite true. The whole speech turns the crowd against the murderers.
:? What happens to "Brutus is an honourable man" as the speech goes on? | It becomes more and more ironic. | It becomes more and more sincere. | It is taken back by Antony. | It is shouted by the crowd. || The more often he says it, the less we believe it.
:? What does "interred with their bones" mean? | buried together with them | painted on their graves | paid for by their children | forgiven by their enemies || We remember the bad things. The good disappears with the dead.
:? Why does Antony not attack Brutus directly? | He has promised not to, and hints are more effective. | He really believes that Brutus did the right thing. | He is afraid that Caesar is still alive after all. | He does not know who has killed Caesar. || He lets the audience draw the conclusion. That is why it feels like their own.
:? Which device opens the speech? | direct address in three steps | a comparison with nature | an exaggerated number | a question to the gods of Rome || "Friends, Romans, countrymen": a tricolon that makes the crowd one of his own.
:? Which part of the art of rhetoric is Antony showing here? | adapting to an audience that is against you | proving a claim with exact figures | using technical terms to impress | speaking as quietly as you can to a large crowd || At first the crowd is on Brutus's side. Antony starts where they are.
# Sonnet 130 (published 1609)
My mistress' eyes are nothing like the sun;
Coral is far more red, than her lips red:
If snow be white, why then her breasts are dun;
If hairs be wires, black wires grow on her head.
I have seen roses damask'd, red and white,
But no such roses see I in her cheeks;
And in some perfumes is there more delight
Than in the breath that from my mistress reeks.
I love to hear her speak, yet well I know
That music hath a far more pleasing sound:
I grant I never saw a goddess go;
My mistress, when she walks, treads on the ground:
And yet by heaven, I think my love as rare,
As any she belied with false compare.
:? What does the poet do in the first twelve lines? | says what she does not look like | praises her beauty with great images | describes a goddess he once met | complains that she has left him || Not like the sun, not like coral, not like roses.
:? What is the poem making fun of? | the clichés of other love poems | women who use too much perfume | people who cannot play music | poets who write about nature || Other poets compared eyes to the sun and cheeks to roses. Shakespeare turns the list upside down.
:? Where is the turn? | at "And yet by heaven" | at "I have seen roses" | at "I love to hear her speak" | at "If snow be white" || In a Shakespearean sonnet the last two lines often turn everything around.
:? What do the last two lines say? | She is as wonderful as anyone who has been praised with lies. | She is far less beautiful than the women in all the other poems. | She has never been compared to anybody before. | She would rather have been compared to the sun. || "Belied with false compare": described falsely through exaggerated comparisons.
:? Why can this be read as a greater compliment than a poem full of roses? | He loves a real person, not an image. | He gives her more adjectives in total. | He promises to marry her in the end. | He is the first to say that she is rich. || She walks on the ground. That is why we believe him.
:? "Reeks" could simply mean "is breathed out" in Shakespeare's time. Today it means "smells bad". What should a modern reader do? | check older words in a good dictionary | assume that the poet wants to insult her | replace the word without telling anyone | stop reading texts from this period || Words that look familiar, but have changed, are the most deceptive ones.
# Shylock's question, "The Merchant of Venice" (about 1597)
*Shylock is a Jewish moneylender in Venice. For years the Christian merchants have insulted him and spat on him. Now one of them owes him money.*

Hath not a Jew eyes? Hath not a Jew hands, organs, dimensions, senses, affections, passions; fed with the same food, hurt with the same weapons, subject to the same diseases, healed by the same means, warmed and cooled by the same winter and summer, as a Christian is? If you prick us, do we not bleed? If you tickle us, do we not laugh? If you poison us, do we not die? And if you wrong us, shall we not revenge?
:? What kind of questions are these? | rhetorical questions | trick questions | questions about medicine | questions to which he does not know the answer || Nobody can answer no.
:? What is Shylock arguing for? | that Jews and Christians are equally human | that Jews are stronger than Christians | that Christians ought to convert to his religion | that Venice should have its own doctors || The same food, the same weapons, the same diseases.
:? What happens in the last question? | The argument turns from equality to revenge. | Shylock suddenly begins to talk about money. | Shylock forgives those who have insulted him. | The argument is repeated in a gentler form. || From bleeding, laughing and dying, which happen by themselves, to revenge, which is a choice.
:? Which device is built up by "If you … do we not"? | parallelism | simile | understatement | rhyme || The same pattern again and again makes the last step sound just as natural as the first.
:? The play has been staged both as antisemitic and as a criticism of antisemitism. What does this show? | A text can be used in different ways in different times. | Nobody has really understood the play since it was written. | Shakespeare must have written two different versions. | A play has no meaning until it has been filmed. || The Nazis used the play as propaganda. Today many productions stress how the Christians treat Shylock.
:? Why is this speech not in verse? | Shakespeare often switched to prose for a more direct effect. | Shakespeare did not know how to write in verse at that time. | Prose was the language of kings, and verse was for the poor. | The original verse was lost when the theatre burned down. || Shakespeare moved between verse and prose all the time, and the switch is worth noticing.
# "Tomorrow, and tomorrow", "Macbeth" (about 1606)
*Macbeth has murdered his way to the throne of Scotland. His enemies are marching towards the castle when he hears that his wife is dead.*

Tomorrow, and tomorrow, and tomorrow,
Creeps in this petty pace from day to day,
To the last syllable of recorded time;
And all our yesterdays have lighted fools
The way to dusty death. Out, out, brief candle!
Life's but a walking shadow; a poor player,
That struts and frets his hour upon the stage,
And then is heard no more: it is a tale
Told by an idiot, full of sound and fury,
Signifying nothing.
:? How does Macbeth feel about life here? | It is empty and without meaning. | It is short, but wonderful. | It is a game that he has won. | It is a precious gift he must protect. || The last words are "signifying nothing".
:? What is "a poor player"? | an actor who is soon forgotten | a gambler without any money | a musician who plays badly | a child who has nobody to play with || "Struts and frets his hour upon the stage": he shows off and worries, and then he is gone.
:? What does the candle stand for? | life | power | sleep | truth || A candle is easy to blow out: "Out, out, brief candle!"
:? What does the rhythm of the first line do? | It imitates how slowly the days drag on. | It imitates the soldiers marching outside. | It imitates the joy of his victory. | It imitates two people talking together. || The same long word three times, with "and" between them, makes time creep.
:? Why can we say that this passage is also about the theatre? | An actor speaks about life as a play. | The play was performed in a castle. | Macbeth had been an actor as a young man. | The audience is asked to leave the theatre. || When an actor says that life is an actor on a stage, two levels meet. This is called metatheatre.
:? How should we read the speech in the light of the whole play? | as the view of a man who has destroyed his own life | as Shakespeare's own final opinion about life | as good advice from a wise king with long experience | as a comic interlude before the great battle || A character's words are not automatically the author's. Macbeth has himself emptied his life of meaning.
# "To be, or not to be", "Hamlet" (about 1600)
*Hamlet's father has been murdered, and Hamlet does not know what to do. He thinks aloud about life, death and fear.*

To be, or not to be, that is the question:
Whether 'tis nobler in the mind to suffer
The slings and arrows of outrageous fortune,
Or to take arms against a sea of troubles,
And by opposing end them? […]
Who would these fardels bear,
To grunt and sweat under a weary life,
But that the dread of something after death,
The undiscover'd country, from whose bourn
No traveller returns, puzzles the will,
And makes us rather bear those ills we have
Than fly to others that we know not of?
Thus conscience does make cowards of us all.
:? Which two possibilities does Hamlet weigh against each other in the first lines? | to endure one's troubles or to fight them | to stay at home or to travel abroad | to forgive his mother or to leave her | to become a king or to become a soldier || "To suffer the slings and arrows" or "to take arms against a sea of troubles".
:? What is "the undiscover'd country"? | what comes after death | an island in the ocean | the land of the enemy | the future of Denmark || Nobody has returned from there ("no traveller returns").
:? Why do people go on living with their troubles, according to Hamlet? | They are afraid of what they do not know. | They hope that things will soon get better. | They have promised their parents to do so. | They do not notice that they are suffering. || "Makes us rather bear those ills we have / Than fly to others that we know not of."
:? What are "fardels"? Use the context. | burdens | friends | children | weapons || You "bear" them, and you "grunt and sweat" under them.
:? "Thus conscience does make cowards of us all." In Shakespeare's time "conscience" could also mean "consciousness, thinking". What does the line then say? | Too much thinking stops us from acting. | Only bad people have a bad conscience. | Cowards never think before they act. | We are brave when we are asleep. || The line describes Hamlet's own problem all through the play.
:? How is the monologue built up? | as a discussion with himself | as an order to the soldiers | as a prayer to his father | as a love letter to Ophelia || Question, two alternatives, objection, conclusion: it is almost an essay in verse.
`)
}, [
  [(r, n) => { const x = r.av(vindu(EMOD, n, 11)); return V(`What does **${x[0]}** mean? ¤ ${x[2]}`, x[1], andre(r, EMOD.map(y => y[1]).filter(y => !(x[1].startsWith("you") && y.startsWith("you"))), x[1], 3), `"${stor(x[0])}" = ${x[1]}.`, { hint: "Try the alternatives in the sentence." }); }, "123"],
  [(r, n) => { const l = r.trekk(EMOD.filter(x => x[0] !== "thee"), 5); return PA("Match the old word with its modern meaning.", l.map(x => [x[0], x[1]]), l.map(x => `${x[0]} = ${x[1]}`)); }, "12"],
  [(r, n) => { const x = r.av(vindu(SITAT, n, 8)); return V(`What does this famous line mean? ¤ ${x[0].replace(" / ", "¶")}¶¶*${x[1]}*`, x[2], andre(r, SITAT.map(y => y[2]), x[2], 3), `From "${x[1]}". ${x[2]}`, { hint: "Say it in everyday English first." }); }, "2345"],
  [(r, n) => V("Which line is written in iambic pentameter (ten syllables, da-DUM five times)?", r.av(PENTA), r.trekk(IKKEP, 3), "Read it aloud and beat time: da-DUM da-DUM da-DUM da-DUM da-DUM.", { hint: "Count the syllables first. Then listen for the beat." }), "345"]
], `
1P Match these expressions from Shakespeare's plays with their meaning. | a heart of gold = a very kind person ; a wild-goose chase = a hopeless search ; the green-eyed monster = jealousy ; break the ice = make people feel relaxed || Many everyday expressions are first found, or became well known, through his plays.
12? How were women's parts played in Shakespeare's theatre? | by boys and young men | by the actors' wives | by puppets behind a curtain | by professional actresses || Women did not perform on the public stage in England until the 1660s.
23? How was a play lit at the Globe Theatre? | by daylight | by gas lamps | by hundreds of torches in the ceiling | by electric spotlights || The theatre had an open roof and the plays were performed in the afternoon.
34? What is a soliloquy? | a speech in which a character thinks aloud, alone on stage | a scene in which all the characters speak at the same time | a song that is performed between two acts of a play | a letter that is read out by a messenger || It lets us into the character's mind, which creates dramatic irony: we know more than the others do.
45? "Macbeth" was written soon after James VI of Scotland had also become king of England. How may this have influenced the play? | It is set in Scotland and has witches, which interested the king. | It is set in London and praises the English kings of the past. | It is written in Scottish Gaelic to please the new king. | It was forbidden by the king because it was about a Scottish murderer. || James had written a book about witchcraft, and the play was performed by his own company, the King's Men.
45? Most of what we know about Shakespeare's plays comes from the First Folio of 1623. When was it published? | seven years after his death | in the year when he was born | while he was still an actor | two hundred years after his death || He died in 1616. Two of his fellow actors collected the plays. Without them, about half would have been lost.
`, 4);
/* ---------- Dikt i sin tid ---------- (alle diktene er falt i det fri; ordlyden er sjekket mot Project Gutenberg og andre utgaver) */
const DTERM = eksbank({ enjambment: "a sentence runs on into the next line without a pause", caesura: "a strong pause in the middle of a line", alliteration: "several words close together begin with the same sound", personification: "something that is not human acts or feels like a human being", metaphor: "one thing is described as another, without 'like' or 'as'", oxymoron: "two words that contradict each other are put together", allusion: "an indirect reference to another text, a myth or an event" }, `
only the stuttering rifles' rapid rattle | alliteration | r–r–r imitates the sound of the guns
He kindly stopped for me. (about Death) | personification | Death behaves like a polite gentleman
mind-forged manacles | metaphor | thoughts that keep people prisoners are called chains
She put the photograph back in the / drawer and said nothing. | enjambment | "the drawer" is split between two lines
She ran. She fell. Nobody came. | caesura | full stops in the middle of the line
a deafening silence | oxymoron | silence cannot be deafening
He opened the letter as if it were Pandora's box. | allusion | a reference to a Greek myth
The fog tiptoed along the harbour wall and listened at every door. | personification | the fog behaves like a careful person
Her voice was a door left open. | metaphor | the voice is called a door
an open secret | oxymoron | a secret is not supposed to be open
I stop. The river stops. We look. | caesura | strong pauses inside the line
Slowly the silver sea slipped south. | alliteration | s–s–s
I have been waiting for the bus that should / have been here at a quarter past. | enjambment | "should have been" is split between two lines
Our little town had its own Romeo, without a balcony. | allusion | a reference to Shakespeare's play
The city is a clock that nobody winds. | metaphor | the city is called a clock
We grew up in a crowded loneliness. | oxymoron | crowded against lonely
`, { hva: "device", sort: "Sort the lines by device.", hint: "Listen for sounds, look for pauses, and ask what is compared to what." });
ferd({
  id: "e13-dikt", kap: "Literature in its time", navn: "Poems and their time", ikon: "1794", om: "Blake, Wordsworth, Dickinson, Owen, McKay og Yeats, lest i lys av historien.", lang: true, andel: .25, rask: DTERM.rask,
  hint: "First: what does it say? Then: how? And at last: why just then?",
  forklar: () => [
    { t: "Et dikt kan leses alene. Men vet du **når** det ble skrevet, og **mot** hva, åpner det seg et lag til.", f: linjer([[["What passing-bells for these who die as cattle?", "bla", "Owen, 1917"]], ["→", ["1917: thousands dead every week, and no funerals", "gronn", "konteksten"]]], { s: 16 }) },
    { t: "Bruk tre lag når du tolker: **tekst, form og tid**.", f: bokser([["Text", "Hva sier det? Hvem taler?", "bla"], ["Form", "Lyd, rytme, bilder, vendepunkt", "gronn"], ["Time", "Hva skjedde? Hvem ble diktet skrevet mot?", "lilla"]]) },
    { t: "**Formen** kan også være et argument. Claude McKay skrev om rasistisk vold i *sonettform*, kjærlighetsdiktets og de lærdes form. Det sier: Vi hører til her også.", f: tab([["Form", "Forventning", "McKay"], ["sonett", "kjærlighet, ro", "raseri og verdighet"]]) },
    { t: "Vanlig feil: å skrive et avsnitt om historien og et om diktet, uten bro. Lag broen med <reflects, responds to, challenges>.", f: feilrett([["The First World War was from 1914 to 1918. The poem has 14 lines.", "By choosing a sonnet, a form for love, Owen shows what the war has taken from the young men."]]) }
  ],
  tekster: tekster(`
# "I'm Nobody!" (published 1891) by Emily Dickinson
I'm nobody! Who are you?
Are you nobody, too?
Then there's a pair of us – don't tell!
They'd banish us, you know.

How dreary to be somebody!
How public, like a frog
To tell your name the livelong day
To an admiring bog!
:? What is unusual about the speaker's attitude? | She is happy to be nobody. | She wants to be famous soon. | She is ashamed of her name. | She is angry with the reader. || It is "dreary", that is dull and sad, to be somebody.
:? What are famous people compared to? | frogs | bogs | pairs | names || A frog sits in the bog and says its own name all day long.
:? What is "an admiring bog"? | an audience that admires without thinking | a place where poets like to walk | a group of friends who tell the truth | a kind of frog that never makes a sound || The bog is an ironic image of the public.
:? How does the poem create closeness? | It speaks to the reader as a fellow conspirator. | It describes what the speaker looks like. | It gives the speaker's full name and address. | It asks the reader to admire the speaker's courage. || "Then there's a pair of us – don't tell!"
:? Hardly any of Dickinson's nearly 1,800 poems were printed while she lived. How does this fit the poem? | She chose a quiet life and distrusted fame. | She did not care about writing poems at all. | She was forbidden to write by the government. | She had already become tired of being famous. || Only about ten were printed, and without her name. Be careful, though: the speaker in a poem is not automatically the poet.
# From "London" (1794) by William Blake
I wander through each chartered street,
Near where the chartered Thames does flow,
And mark in every face I meet
Marks of weakness, marks of woe.

In every cry of every man,
In every infant's cry of fear,
In every voice, in every ban,
The mind-forged manacles I hear:

How the chimney-sweeper's cry
Every blackening church appals,
And the hapless soldier's sigh
Runs in blood down palace-walls.
:? What does the speaker see and hear as he walks? | suffering everywhere | a happy market | a royal procession | the beauty of the river || Weakness, woe, fear, cries and sighs.
:? "Chartered" means that something is owned and regulated by law. What is the point of using it about the Thames? | Even the river belongs to somebody. | The river is too dirty for swimming. | The river is shown on every map. | The river is the king's favourite. || Something that should be free has become property.
:? What are "mind-forged manacles"? | chains that people carry in their thoughts | chains made by the smiths of London | handcuffs used by the night police in London | jewellery worn by rich people || Manacles are handcuffs. These have been made by the mind: habits, fear and obedience.
:? Who is blamed in the last stanza? | the Church and the king | the sweepers and the soldiers | the poets and the painters | the ships and the harbour || The cry of the child sweeper hangs over the church, and the soldier's blood runs down the palace walls.
:? What does the repetition of "every" do? | It leaves no one and nothing outside. | It makes the poem sound like a lullaby. | It shows that the speaker is uncertain. | It counts the number of people in the street. || No one escapes. The misery is a system, not an accident.
:? The French Revolution had begun five years earlier. Why was a poem like this dangerous? | It says that those in power are responsible for the suffering. | It tells the reader how to get into the king's palace. | It is written in French so that the police cannot read it. | It claims that London is far more beautiful than Paris ever was. || The government was afraid that the revolution would spread. Blake himself was tried for sedition some years later, but acquitted.
# "The World Is Too Much with Us" (1807) by William Wordsworth
The World is too much with us; late and soon,
Getting and spending, we lay waste our powers;
Little we see in Nature that is ours;
We have given our hearts away, a sordid boon!
This Sea that bares her bosom to the moon,
The winds that will be howling at all hours
And are up-gather'd now like sleeping flowers,
For this, for everything, we are out of tune;
It moves us not. – Great God! I'd rather be
A Pagan suckled in a creed outworn, –
So might I, standing on this pleasant lea,
Have glimpses that would make me less forlorn;
Have sight of Proteus rising from the sea;
Or hear old Triton blow his wreathed horn.
:? What does "getting and spending" refer to? | a life of earning and buying | a life at sea with fishermen | a life of giving to the poor | a life of reading and writing || We use up our strength on money and things.
:? What have we lost, according to the poem? | the ability to be moved by nature | the ability to sail across the sea | the money that we had been saving | the belief that work is important || "For this, for everything, we are out of tune; / It moves us not."
:? Which image comes from music? | "out of tune" | "a sordid boon" | "getting and spending" | "this pleasant lea" || We are like an instrument that no longer fits in with nature.
:? Why would the speaker rather be a pagan? | The ancient believers saw gods in nature. | The ancient believers had more money. | The ancient believers never went to work. | The ancient believers hated the sea. || Proteus and Triton are Greek sea gods. An old, "outworn" faith would at least let him *see* something in the sea.
:? How can the poem be linked to its time? | It was written while industry and trade were growing fast. | It was written just after the end of the Second World War. | It was written when most British people lived in big cities. | It was written to advertise holidays by the seaside. || Industrialisation is the background for the Romantics' longing for nature.
:? Why do many readers find the poem relevant today? | It criticises consumption and our distance from nature. | It explains how the climate has changed since it was written. | It suggests that everyone should become a sailor. | It describes the first machines in the factories. || Two hundred years later, "getting and spending" still fits.
# "Because I Could Not Stop for Death" (published 1890) by Emily Dickinson
Because I could not stop for Death,
He kindly stopped for me;
The carriage held but just ourselves
And Immortality.

We slowly drove, he knew no haste,
And I had put away
My labor, and my leisure too,
For his civility.

We passed the school where children played,
Their lessons scarcely done;
We passed the fields of gazing grain,
We passed the setting sun.

We paused before a house that seemed
A swelling of the ground;
The roof was scarcely visible,
The cornice but a mound.

Since then 'tis centuries; but each
Feels shorter than the day
I first surmised the horses' heads
Were toward eternity.
:? How is Death described? | as a polite gentleman | as a dark monster at night | as a cold wind | as a tired horse || He "kindly stopped" and shows "civility", that is, politeness.
:? What do the school, the grain and the setting sun stand for together? | the stages of a life | the seasons of the year | the speaker's three jobs | the way to the cemetery only || Childhood, maturity and the end.
:? What is the "house" in the fourth stanza? | a grave | a school | a church | a farm || "A swelling of the ground", with a roof that is hardly visible.
:? From where does the speaker tell the story? | from the other side of death | from a carriage on the way to school | from her own bedroom at night | from a house that she has bought || "Since then 'tis centuries."
:? What is the effect of the calm rhythm? | It takes the terror out of death. | It makes the reader want to hurry. | It shows that the speaker is angry. | It imitates a storm that is coming. || The poem has the rhythm of a hymn, and the carriage has all the time in the world.
:? The first editors changed Dickinson's dashes, words and even left out a stanza. What should a careful reader do? | check which edition the text comes from | read only the shortest version | trust the version with the most rhymes | avoid poems that have been edited || What you read here is the version from 1890. Modern editions build on her own manuscripts.
# "If We Must Die" (1919) by Claude McKay
If we must die, let it not be like hogs
Hunted and penned in an inglorious spot,
While round us bark the mad and hungry dogs,
Making their mock at our accursèd lot.
If we must die, O let us nobly die,
So that our precious blood may not be shed
In vain; then even the monsters we defy
Shall be constrained to honor us though dead!
O kinsmen! we must meet the common foe!
Though far outnumbered let us show us brave,
And for their thousand blows deal one death-blow!
What though before us lies the open grave?
Like men we'll face the murderous, cowardly pack,
Pressed to the wall, dying, but fighting back!
:? What does the speaker ask of his "kinsmen"? | to meet violence with courage and dignity | to run away before the enemy arrives | to forgive those who are attacking them | to wait until somebody comes to help them || "Though far outnumbered let us show us brave."
:? What are the attackers compared to? | a pack of dogs | a herd of hogs | an open grave | a brave army || "Mad and hungry dogs", "the murderous, cowardly pack".
:? What is the difference between the hogs and the men in the poem? | Hogs die helplessly; men choose how to face death. | Hogs are brave; men are frightened of the dogs. | Hogs are many together; men are always alone in the end. | Hogs are free; men are penned in a small spot. || The first image says how they will *not* die.
:? McKay was born in Jamaica and lived in the USA. In 1919 white mobs attacked Black neighbourhoods in many American cities. How does this help us to understand the poem? | "We" can be read as Black Americans under attack. | "We" must be the soldiers in the First World War. | "We" must be the animals in the slaughterhouses. | "We" can only be McKay himself and his family. || The poem never mentions race. That is why others who are oppressed have also been able to make it theirs.
:? Why is it striking that the poem is a sonnet? | A form linked with love and high culture is used for resistance. | Sonnets were not allowed in American magazines and newspapers then. | Sonnets are always about animals and hunting. | McKay had promised never to write poems that rhyme. || He takes possession of a prestigious European form and fills it with new content.
:? Which word best describes the tone? | defiant | resigned | ironic | playful || Defiant means openly refusing to give in.
# "Anthem for Doomed Youth" (1917) by Wilfred Owen
What passing-bells for these who die as cattle?
Only the monstrous anger of the guns.
Only the stuttering rifles' rapid rattle
Can patter out their hasty orisons.
No mockeries for them; no prayers nor bells,
Nor any voice of mourning save the choirs, –
The shrill, demented choirs of wailing shells;
And bugles calling for them from sad shires.

What candles may be held to speed them all?
Not in the hands of boys, but in their eyes
Shall shine the holy glimmers of goodbyes.
The pallor of girls' brows shall be their pall;
Their flowers the tenderness of patient minds,
And each slow dusk a drawing-down of blinds.
:? What is a passing-bell? Use the context. | a church bell that is rung when someone has died | a bell that tells the soldiers that it is dinner time | a bell on a bicycle that is passing in the street | a bell that warns the soldiers of an attack || The poem is about the funerals that the soldiers never get.
:? What replaces the bells, the prayers and the choirs at the front? | the sounds of weapons | the songs of the soldiers | the voices of the priests | the silence after the battle || The guns, the rifles and the "wailing shells".
:? What does "die as cattle" say about the war? | The soldiers are slaughtered in masses. | The soldiers live on farms in France. | The soldiers are well fed and looked after. | The soldiers follow their leader voluntarily. || Like animals in a slaughterhouse: many, nameless and without a ceremony.
:? How does the second stanza differ from the first? | It moves from the noise of the front to silent grief at home. | It moves from the past to a peaceful and happy future. | It moves from the officers to the ordinary soldiers. | It moves from sorrow for the dead to hot anger at the enemy. || Eyes, pale foreheads, quiet minds and blinds that are drawn at dusk.
:? What does "a drawing-down of blinds" suggest? | a house in mourning, and life going dark | a family that is going on holiday soon | a soldier who is hiding from the enemy | a theatre where the play is about to begin || People drew the blinds when someone in the house had died. It is also the image of eyes being closed.
:? Owen was killed in November 1918, a week before the end of the war. How should we use this fact in an analysis? | as background, while the text itself must carry the interpretation | as proof that the poem is good, without looking at the words | not at all, because the lives of poets can never tell us anything useful | as the main point, because the poem is about his own death || Biography can throw light on a text, but it cannot replace reading.
# "An Irish Airman Foresees His Death" (1919) by W. B. Yeats
I know that I shall meet my fate
Somewhere among the clouds above;
Those that I fight I do not hate,
Those that I guard I do not love;
My country is Kiltartan Cross,
My countrymen Kiltartan's poor,
No likely end could bring them loss
Or leave them happier than before.
Nor law, nor duty bade me fight,
Nor public men, nor cheering crowds,
A lonely impulse of delight
Drove to this tumult in the clouds;
I balanced all, brought all to mind,
The years to come seemed waste of breath,
A waste of breath the years behind
In balance with this life, this death.
:? Why does the airman fight? | for the joy of flying | out of hatred for the Germans | because the law demands it | to please the cheering crowds || "A lonely impulse of delight."
:? What does "Those that I guard I do not love" refer to? | He fights for Britain, but does not feel British. | He protects his own family against their will. | He is a prison guard in the months when he is not flying. | He has fallen in love with one of the enemies. || In the First World War, Ireland was still ruled from London.
:? Where does his loyalty lie? | with the poor people of his own district | with the king in London and the British Empire | with the soldiers on the enemy side | with no one at all, not even his home || "My countrymen Kiltartan's poor." The war will change nothing for them.
:? How does the form fit the content? | The even lines balance against each other like scales. | The lines become shorter as the plane is falling. | The lack of rhyme shows that he is confused. | The many exclamation marks show how excited he is to fly. || Hate–love, years to come–years behind, life–death: everything is weighed, and the rhythm is calm.
:? What makes the poem different from much other war poetry? | It is neither patriotic nor a protest. | It is written by a famous general. | It describes the trenches in great detail. | It asks young men to join the air force. || The airman stands outside both. Compare it with Owen.
:? What political background helps us to understand the divided loyalty? | Many Irish people wanted independence from Britain. | Ireland and Germany had been one single country. | Britain and Ireland were both at war with the United States. | The Irish had been promised land in France. || The Easter Rising took place in 1916, and the War of Independence began in 1919.
`)
}, [[DTERM.hvilken, "123"], [DTERM.sorter, "345"], [DTERM.finn, "23"], [DTERM.defPar, "12"], [DTERM.alle, "5"]], `
34? Which sentence builds the best bridge between a poem and its time? | The nameless "cattle" reflect a war in which men died in masses. | The poem was written in 1917, and that was during the war. | The war was terrible, and the poem is also quite sad in places. | The poet lived at a time when many people wrote poems. || It links a detail in the text with a fact about the time, and says what the link means.
45Y Complete the analysis. | By choosing the sonnet, McKay [appropriates|apologises|approximates] a form that was [associated with|associated to|associated by] European high culture and [turns it into|turns it off|turns up] a weapon of resistance. || "Appropriate" as a verb means to take something and make it your own.
`, 2);
/* ---------- Romaner i sin tid ---------- (utdrag som er falt i det fri; ordlyden er sjekket mot Project Gutenberg) */
const FTRL = eksbank({ "omniscient narrator": "knows everything about everyone, and may comment", "unreliable narrator": "tells the story in a way we have reason to doubt", "free indirect speech": "the character's thoughts slip into the narrator's third-person sentences", "stream of consciousness": "thoughts flow freely, without order or full sentences", "frame narrative": "a story inside a story: someone tells what somebody else has told", "epistolary form": "the story is told through letters, diaries or messages" }, `
Neither of them knew it yet, but this would be their last summer, and the house knew it best of all. | omniscient narrator | the narrator knows the future and even the house's thoughts
I am perfectly calm. I only broke the one window. Two, perhaps. They were asking for it. | unreliable narrator | the narrator contradicts himself
Edith put down her cup. Of course he would come. Had he not promised? He always kept his promises, nearly always. | free indirect speech | third person, but the thoughts and the excuses are Edith's
bread, yes, and the blue one, no, he never liked blue, blue was hospital, bread | stream of consciousness | association, without sentences
The old sailor lit his pipe. "I'll tell you what the captain told me," he said, and this is what we heard. | frame narrative | a story inside a story
Dear Agnes, by the time you read this, I shall have crossed the border. | epistolary form | the story is a letter
He had never cheated at cards. It was only that he sometimes remembered the rules differently. | free indirect speech | the excuse is his own, but told in the third person
14 March. Still no answer. 15 March. No answer. 16 March. I have begun to answer for him. | epistolary form | a diary
Everybody at school loved me. They showed it by keeping a respectful distance. | unreliable narrator | we understand more than the narrator does
In the drawer lay a manuscript. I copy it here exactly as I found it. | frame narrative | a found manuscript inside the story
Mr and Mrs Lowe thought themselves generous. Their servants, who counted the sugar lumps, were of another opinion. | omniscient narrator | knows and comments on both sides
rain again, Mother's rain, she used to say it was the sky doing the washing, washing, I must | stream of consciousness | the thought is broken off
`, { hva: "narrative technique", spm: "Which narrative technique is this?", sort: "Sort the passages by narrative technique.", hint: "Who speaks, how much do they know, and can you trust them?" });
ferd({
  id: "e13-roman", kap: "Literature in its time", navn: "Novels and their time", ikon: "Ch. 1", om: "Utdrag fra Swift, Austen, Shelley, Brontë, Dickens, Twain og Conrad, lest med blikk for tiden.", lang: true, andel: .25, rask: FTRL.rask,
  hint: "Who tells the story, and what does that person take for granted?",
  forklar: () => [
    { t: "Eldre romaner krever **tålmodighet med setningene**. Finn hovedverbet først. Resten er pynt og presisering.", f: linjer([["A single man in possession of a good fortune", ["must be", "gronn", "hovedverbet"], "in want of a wife."]]) },
    { t: "Spør: **Hva tar teksten for gitt?** Om kvinner, penger, kolonier, hudfarge, Gud. Det som *ikke* blir forklart, forteller mest om tiden.", f: bokser([["<Pride and Prejudice> (1813)", "Tar for gitt at ekteskap er økonomi. Og ler av det.", "bla"], ["<Heart of Darkness> (1899)", "Kritiserer koloniherrene, men lar knapt en afrikaner få ordet.", "lilla"]]) },
    { t: "Legg merke til **fortelleren**. Huck Finn tror han gjør noe galt når han hjelper Jim. Leseren ser at han gjør det rette. Avstanden mellom dem er poenget.", f: spalter([["Huck tror", "oransje", ["<I'll go to hell.>"]], ["Leseren ser", "gronn", ["Han velger menneskeverdet framfor loven."]]]) },
    { t: "En bok kan være både **stor kunst og et problem**. Nigerianeren Chinua Achebe kritiserte i 1975 Conrad for å gjøre Afrika til kulisse. Du kan være enig med begge.", f: linjer([[["Critical of colonialism?", "gronn", "ja"]], [["Does it give the Africans a voice?", "rod", "nesten ikke"]]]) },
    { t: "Vanlig feil: å dømme en tekst etter vår tid uten å si det, eller å unnskylde alt med «det var sånn den gang». Vis begge blikkene." }
  ],
  tekster: tekster(`
# The opening of "Pride and Prejudice" (1813) by Jane Austen
It is a truth universally acknowledged, that a single man in possession of a good fortune must be in want of a wife.

However little known the feelings or views of such a man may be on his first entering a neighbourhood, this truth is so well fixed in the minds of the surrounding families, that he is considered as the rightful property of some one or other of their daughters.
:? What does "in want of" mean here? | in need of | tired of | in front of | because of || An older meaning: "want" = lack, need.
:? Who really wants something, according to the second paragraph? | the families with daughters | the single man himself | the narrator of the novel | the whole universe || The man's own feelings are "little known". It is the neighbours who have plans.
:? What is ironic about "a truth universally acknowledged"? | It is only the opinion of the neighbourhood. | It has been proved by several scientists. | It is a quotation from the Bible. | It is only true of single men without any money. || A grand philosophical beginning, followed by local gossip.
:? What is turned upside down in "the rightful property"? | The man is owned by the daughters, not the other way round. | The daughters own all the houses in the neighbourhood. | The families have to pay to be allowed to live there. | The neighbours want to steal the young man's house and fortune. || By law a married woman's property belonged to her husband. Austen turns it around with a smile.
:? Why was marriage so important to these families? | Women had few other ways to be financially secure. | Unmarried people were not allowed to own a house. | Everyone had to be married in order to vote. | It was the only way to get away from the country. || Women from this class could hardly take a job. The joke has a serious core.
:m Find the word that turns the young man into an object. | He is considered as the rightful [property] of some one or other of their daughters. || A person cannot be property. The word reveals how practical the plans are.
# The creature opens its eyes, "Frankenstein" (1818) by Mary Shelley
It was on a dreary night of November that I beheld the accomplishment of my toils. […] It was already one in the morning; the rain pattered dismally against the panes, and my candle was nearly burnt out, when, by the glimmer of the half-extinguished light, I saw the dull yellow eye of the creature open; it breathed hard, and a convulsive motion agitated its limbs.

How can I describe my emotions at this catastrophe, or how delineate the wretch whom with such infinite pains and care I had endeavoured to form? His limbs were in proportion, and I had selected his features as beautiful. Beautiful! Great God!
:? What creates the gloomy mood? | the night, the rain and the dying candle | the voices of the angry villagers | the thunder and the howling wolves | the strange smell of the old laboratory || "Dreary", "dismally", "nearly burnt out".
:? How does Frankenstein react when he has succeeded? | He calls it a catastrophe. | He celebrates with his friends. | He falls asleep from exhaustion. | He writes down his results. || Two years of work, and the moment of triumph becomes horror.
:? What does the change from "the creature" to "the wretch" show? | He already rejects what he has made. | He has begun to feel sorry for himself. | He discovers that it is somebody else. | He is proud of the result of his work. || The name reveals the attitude. The creature has not done anything yet.
:? What does the repetition "Beautiful! Great God!" express? | disappointment and disgust | joy and gratitude | curiosity and calm | boredom and great tiredness || He had chosen each part with care, but the whole is terrible to him.
:? The novel's full title is "Frankenstein; or, The Modern Prometheus". Prometheus stole fire from the gods. How does the comparison fit? | Both cross a limit set for humans. | Both are punished because they are lazy. | Both create something without any effort. | Both are loved by everybody around them. || Prometheus gave humans fire and was punished. Frankenstein makes life.
:? How can the novel be read as an answer to its own time? | as a warning against science without responsibility | as an advertisement for new medical methods | as a report on an experiment that really took place | as a criticism of people who believe in nature || Galvani's experiments with electricity and dead frogs were well known. The question is still ours: who is responsible for what we create?
# "He calls the knaves Jacks", "Great Expectations" (1861) by Charles Dickens
*Pip, a blacksmith's boy, has been sent to the rich Miss Havisham to play cards with the girl Estella. In the pack, the knave and the jack are the same card.*

"He calls the knaves Jacks, this boy!" said Estella with disdain, before our first game was out. "And what coarse hands he has! And what thick boots!"

I had never thought of being ashamed of my hands before; but I began to consider them a very indifferent pair. Her contempt for me was so strong, that it became infectious, and I caught it.

She won the game, and I dealt. I misdealt, as was only natural, when I knew she was lying in wait for me to do wrong; and she denounced me for a stupid, clumsy labouring-boy.
:? What does Estella look down on? | his language, his hands and his boots | his face, his hair and his name | his bad temper and his laughter | his habit of always winning at cards || They are all signs of class.
:? Why does the word "Jacks" matter? | It reveals which class he comes from. | It is an insult to Miss Havisham. | It shows that he is trying to cheat. | It is the name of Estella's father. || The fine word was "knave". One small word is enough to place him.
:? "It became infectious, and I caught it." What is contempt compared to? | an illness | a ball in the air | a fish | a thief || He begins to look at himself through her eyes.
:? Why does Pip deal the cards wrongly? | He feels that she is waiting for him to fail. | He has never played cards with anyone before. | He wants to let her win one more game. | He is thinking about his work in the forge. || When we expect to be judged, we often fail.
:? The narrator is Pip as a grown man. What does that add? | He understands now what he could only feel then. | He has forgotten what happened and makes it up. | He tells the story in order to please Estella. | He still believes that she was right about him. || Words such as "infectious" and "as was only natural" belong to the adult.
:? What is Dickens criticising here? | a society that teaches children to be ashamed of their class | children who play cards instead of doing their homework | blacksmiths who do not teach their boys proper table manners | rich people who are too generous to poor families || The personal hurt is also social criticism.
# "Do you think I am an automaton?", "Jane Eyre" (1847) by Charlotte Brontë
*Jane is a governess. She believes that Mr Rochester, her rich employer, is going to marry another woman.*

"Do you think I can stay to become nothing to you? Do you think I am an automaton? – a machine without feelings? […] Do you think, because I am poor, obscure, plain, and little, I am soulless and heartless? You think wrong! – I have as much soul as you, – and full as much heart! […] I am not talking to you now through the medium of custom, conventionalities, nor even of mortal flesh; – it is my spirit that addresses your spirit; just as if both had passed through the grave, and we stood at God's feet, equal, – as we are!"
:? What is Jane demanding? | to be seen as an equal | to get higher wages | to be allowed to marry soon | to have a room of her own || "Equal, – as we are!"
:? What does she mean by "automaton"? | a machine without feelings | a very fast carriage | a person with a lot of money | a kind of servant's uniform || She explains it herself.
:? What does the list "poor, obscure, plain, and little" do? | It names what others see, so that she can reject it. | It shows that she agrees with those who despise her. | It describes the other woman whom he will marry. | It is meant to make him feel sorry for her. || She takes the insults out of the mouths of others and shows that they are irrelevant.
:? How does she argue for equality? | with religion: before God everyone is equal | with the law: women and men have equal rights | with money: she earns as much as he does | with science: all bodies are made the same way || In 1847 the law gave her no support. The religious argument was the strongest she had.
:? Why did some readers find the novel shocking? | A poor woman speaks to a rich man without humility. | The main character is a man who loses his fortune. | It was written in a language nobody could understand. | It describes in detail how machines are built. || Brontë first published it under the neutral name "Currer Bell", so that it would not be judged as a woman's book.
:? What does the punctuation, with its dashes and exclamation marks, convey? | a voice so moved that it breaks its own sentences | a careful speech that has been written down first | a quiet voice that is afraid of being overheard | a narrator who does not remember what was said || The form imitates the feeling.
# Huck tears up the letter, "Adventures of Huckleberry Finn" (1884) by Mark Twain
*Huck has been taught that it is a sin to help someone escape from slavery. He has written a letter that will send his friend Jim back. Then he remembers everything they have been through together.*

It was a close place. I took it up, and held it in my hand. I was a-trembling, because I'd got to decide, forever, betwixt two things, and I knowed it. I studied a minute, sort of holding my breath, and then says to myself:

"All right, then, I'll *go* to hell" – and tore it up.

It was awful thoughts and awful words, but they was said. And I let them stay said; and never thought no more about reforming.
:? What does Huck decide? | not to betray Jim | to send the letter | to go to church | to leave Jim behind || He tears up the letter that would have sent Jim back into slavery.
:? What does Huck himself believe about his choice? | that it is wrong and that he will be punished | that it is right and that God will reward him | that it does not matter to anyone else | that it is the law and that he has to obey it || "All right, then, I'll go to hell."
:? What does the reader understand that Huck does not? | that he is doing the right thing | that Jim has asked him to do it | that the letter was a forgery | that hell does not exist || This is irony: Huck's conscience has been formed by a society that defends slavery.
:? Why does Twain write "I knowed it" and "they was said"? | to give Huck a true-to-life voice | because he did not know the rules himself | to make fun of readers from the North | because the printer had made mistakes || The dialect was new in serious literature. Huck's language is "wrong", but his heart is right.
:? The novel came out about twenty years after slavery had been abolished. Why was the subject still important? | Racism and the old way of thinking lived on. | Slavery had just been reintroduced by law. | Nobody had ever written about slavery before. | Most readers had never heard of the Civil War. || In the 1880s the Southern states were taking away the rights that Black Americans had won.
:? The book contains racist words, and some schools have taken it off their lists. Which statement is the most balanced? | It criticises racism, but its language can still hurt and must be discussed. | It is an old book, so nobody today has any reason to react to its language. | It uses racist words, so it must have been written to support slavery. | It is only a story for children, so there is nothing to discuss. || Both the intention and the effect belong in the discussion.
# Marlow on conquest, "Heart of Darkness" (1899) by Joseph Conrad
*Marlow, a sailor, is sitting on a boat on the Thames. He first speaks of the Romans who once conquered Britain.*

"They were conquerors, and for that you want only brute force – nothing to boast of, when you have it, since your strength is just an accident arising from the weakness of others. They grabbed what they could get for the sake of what was to be got. It was just robbery with violence, aggravated murder on a great scale […] The conquest of the earth, which mostly means the taking it away from those who have a different complexion or slightly flatter noses than ourselves, is not a pretty thing when you look into it too much. What redeems it is the idea only."
:? What does Marlow call conquest? | robbery and murder on a large scale | a gift to people in other countries | an adventure for brave young men | a duty that the strong must carry || "Robbery with violence, aggravated murder on a great scale."
:? Why does he begin with the Romans in Britain? | It lets the British imagine being the conquered. | It shows that the British Empire is the oldest one. | It explains how the river Thames got its name. | It proves that the Romans were kinder than others. || Britain, too, was once "one of the dark places of the earth", he says earlier in the scene.
:? "… is not a pretty thing when you look into it too much." What kind of statement is this? | an understatement | a hyperbole | a simile | a contradiction || Violence and theft are called "not a pretty thing". The dryness makes it sharper.
:? What does the last sentence do? | It opens for an excuse: a noble idea. | It takes back everything that he has said. | It proves that all conquest is good. | It names the person who had the idea. || The rest of the story tests whether the "idea" survives the meeting with reality in the Congo.
:? Chinua Achebe criticised the novel in 1975, because the Africans in it are hardly given a voice. Which conclusion is best supported? | A text can criticise colonialism and still share some of its views. | A text that criticises colonialism cannot be criticised itself. | A text from 1899 should not be read by modern students. | A text must have African characters in order to be called literature. || Both observations can be shown in the text. That is why the debate is so interesting.
:? Who is speaking in this passage? | Marlow, a character in the story | Conrad, directly to the reader | a Roman soldier in Britain | the owner of the boat || We hear Marlow through another narrator. That is a frame narrative, and it creates distance.
# From "A Modest Proposal" (1729) by Jonathan Swift
*Ireland was ruled by England, and many people were starving. Swift, who lived in Dublin, lets an unnamed "expert" present his solution.*

It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags […]

I have been assured by a very knowing American of my acquaintance in London, that a young healthy child well nursed, is, at a year old, a most delicious nourishing and wholesome food, whether stewed, roasted, baked, or boiled.
:? What does the text pretend to be? | a serious proposal from a reasonable man | a cry for help from a poor mother | a travel guide for visitors to Dublin | a letter of complaint from a very angry cook || It begins like any pamphlet of its time on the problem of poverty.
:? When does the reader understand that this is satire? | when children are suddenly described as food | when the streets are described as crowded | when the writer mentions that he has a friend | when the word "melancholy" is used || The tone does not change, and that is what makes it so terrible.
:? Who is Swift's real target? | those who treat the poor as numbers and goods | the mothers who beg in the streets of Dublin | the Americans who visit their friends in London | the cooks who do not know how to bake || Landlords and politicians had already "devoured" the poor, he writes elsewhere in the text.
:? What is the function of the "very knowing American"? | He is a ridiculous source that parodies expert opinion. | He is a real scientist who had studied food for years. | He is a hero who saves the children in the end. | He is a landlord who has read Swift's proposal. || "I have been assured by …" sounds trustworthy. But who has checked it?
:? How is the text typical of the Enlightenment? | It uses reason as a weapon and shows how reason can be misused. | It praises wild nature and the feelings of the individual. | It has a broken form with fragments, inner thoughts and no order. | It is written in blank verse and meant for the stage. || The narrator calculates calmly. Swift asks what reason is worth without compassion.
:? What would be lost if Swift had written, "The rich are cruel to the poor"? | the shock that makes the reader think | the facts about the number of beggars | the respect for the English government | the hope that somebody will help || A statement can be nodded at. The monstrous "solution" cannot.
`)
}, [[FTRL.hvilken, "123"], [FTRL.sorter, "345"], [FTRL.finn, "23"], [FTRL.defPar, "12"], [FTRL.alle, "5"]], `
34? What is the difference between the author and the narrator? | The author is a real person; the narrator is a voice in the text. | The author is always a man; the narrator is always a woman. | The author writes only poems; the narrator writes only long novels. | The author is alive; the narrator has to be dead. || Twain is not Huck, and Swift does not want anyone to eat children.
45? Which question is most useful when you read a novel from another time? | What does the text take for granted that we would question? | Is the book longer or shorter than most novels are today? | Would the main character have liked our music? | How many times has the book been filmed? || What nobody bothers to explain shows what everybody believed.
`, 2);
}
