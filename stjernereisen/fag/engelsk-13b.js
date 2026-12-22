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

/* ============================================================ POWER AND INFLUENCE ============================================================ */
const IMPT = tidsbank(`
1600 | Queen Elizabeth I gives the East India Company its charter
1607 | The English found Jamestown in Virginia
1776 | Thirteen American colonies declare their independence
1788 | The first convict ships arrive in Australia
1807 | Britain bans the slave trade
1833 | Parliament passes a law to abolish slavery in most of the Empire
1840 | The Treaty of Waitangi is signed in New Zealand
1858 | After a great uprising, India is placed directly under the British Crown
1884 | European powers meet in Berlin to agree on rules for the colonisation of Africa
1922 | The Irish Free State is established
1931 | The Statute of Westminster opens the way to full legal independence for Canada, Australia and other dominions
1947 | British India is divided into two independent states, India and Pakistan
1957 | Ghana becomes the first of Britain's African colonies south of the Sahara to gain independence
1997 | Britain hands Hong Kong back to China
`);
const ARV = eksbank({ "language and culture": "words, schools, books, sport and customs", "law and politics": "courts, parliaments and forms of government", "borders and conflicts": "lines on the map and quarrels that outlived the Empire", "wealth and inequality": "who became rich, who became poor, and what was carried away" }, `
Parliaments from Ottawa to New Delhi are built on the model of Westminster. | law and politics | the form of government was exported
In 1947 a border was drawn through Punjab in a few weeks, by a lawyer who had never been to India before. | borders and conflicts | the line divided villages and families
Cricket is a national passion in India, Pakistan and the Caribbean. | language and culture | a colonial sport was taken over by others
Many British country houses were paid for with money from sugar and slavery. | wealth and inequality | profits from the colonies built houses at home
In Nigeria, English is the official language of a country with several hundred languages. | language and culture | the colonial language ties the state together
The status of Northern Ireland was fought over for decades. | borders and conflicts | the division of the island goes back to 1921
When slavery was abolished, the owners received compensation. The enslaved got nothing. | wealth and inequality | the money went to the wrong people
Judges in several Commonwealth countries still refer to English court decisions. | law and politics | "common law" is a shared inheritance
Objects from Africa and Asia fill glass cases in London museums. | wealth and inequality | works of art were carried away
Many families in Kashmir have relatives on the other side of a guarded line. | borders and conflicts | the conflict dates from the partition in 1947
School uniforms are common in Kenya, Jamaica and Malaysia. | language and culture | British school customs lived on
Several countries kept anti-gay laws written by British officials long after independence. | law and politics | old colonial laws lived on
`, { hva: "legacy", spm: "What kind of legacy of the British Empire is this?", sort: "Sort the examples of the legacy of the Empire.", hint: "Is it about culture, institutions, the map or money?" });
ferd({
  id: "e13-imperiet", kap: "Power and influence", navn: "The Empire and its legacy", ikon: "GB→", om: "Hvordan det britiske imperiet vokste, ble oppløst og fortsatt setter spor.", lang: true, andel: .4, rask: ARV.rask,
  hint: "Who decided, who paid, and who tells the story?",
  forklar: () => [
    { t: "På sitt største, rundt 1920, styrte Storbritannia omtrent **en fjerdedel** av jordas land og folk. Derfor snakkes engelsk på alle kontinenter i dag.", f: tidsl([["1600", "Handel: Det østindiske kompani"], ["1700-tallet", "Sukker, slavehandel og bosettinger"], ["1800-tallet", "Fabrikker, jernbaner, erobringer"], ["1947", "India og Pakistan blir selvstendige"], ["1960-årene", "De fleste afrikanske koloniene blir fri"]]) },
    { t: "Hvorfor ble imperiet oppløst? Ikke av én grunn: krigene hadde gjort Storbritannia **fattig**, og folk i koloniene **krevde** selvstyre, i massebevegelser, streiker og noen steder krig.", f: bokser([["Press nedenfra", "Gandhis ikkevoldskampanjer, opprør i Kenya", "gronn"], ["Svakhet i sentrum", "Gjeld etter to verdenskriger", "rod"], ["Nytt syn", "Koloniherredømme ble vanskeligere å forsvare", "bla"]]) },
    { t: "**Samveldet** (<the Commonwealth>) er en frivillig sammenslutning av over femti land. De fleste er tidligere kolonier. Noen av dem har fortsatt den britiske monarken som statsoverhode, for eksempel Canada og Australia.", f: spalter([["Er", "gronn", ["frivillig", "samarbeid", "idrettsleker"]], ["Er ikke", "rod", ["et imperium", "en militærallianse", "styrt fra London"]]]) },
    { t: "Når du drøfter imperiet, må du skille mellom **hensikt, virkning og ettermæle**. Jernbanene i India ble bygd for å frakte varer og soldater. At de er nyttige i dag, gjør ikke hensikten bedre.", f: feilrett([["The British gave India railways, so the Empire was good.", "The railways were built to serve British interests, although India later benefited from them."]]) }
  ],
  tekster: tekster(`
# The Line
In the summer of 1947 a London lawyer named Cyril Radcliffe was given five weeks to divide British India. He had never been there. In front of him lay maps, population figures and piles of letters. He was to draw a border between a mainly Hindu India and a mainly Muslim Pakistan, through two provinces where people of different faiths had lived side by side for centuries.

The border was made public on 17 August, two days *after* independence. By then millions were already on the move, in the wrong direction or the right one, depending on a line they had not yet seen. Between ten and twenty million people had to leave their homes. Hundreds of thousands, perhaps as many as a million or more, were killed.

Radcliffe refused to take his fee. He burned his papers and never went back.
:? What was Radcliffe's task? | to draw a border | to write a constitution | to count the population | to lead the army || He was to divide British India into two states.
:? What does the text suggest about the preparations? | There was far too little time and knowledge. | They had been discussed for many years by experts. | They were carried out by people who lived there. | They were delayed because the maps had disappeared. || Five weeks, and he had never been to India.
:? Why is it important that the border was published two days after independence? | People had fled without knowing where the line would be. | The new governments had already torn down the border. | The letters had not reached London in time for the deadline. | Radcliffe had wanted to keep the border secret for ever. || Millions were moving without knowing which country they would end up in.
:? What do the last two sentences suggest? | that he knew what the line had cost | that he was proud of what he had done | that he was angry about his low pay | that he wanted to write a book about it || Facts that are given without comment can speak loudly.
:? Why does the text say "hundreds of thousands, perhaps as many as a million or more"? | The number is uncertain, and an honest text says so. | The writer has forgotten to look up the correct number. | The number is a secret that nobody is allowed to print. | The writer wants to make the number seem small. || Historians disagree. Precision about uncertainty is a sign of quality.
:? What is the wider point about empires? | Decisions taken far away can shape lives for generations. | Lawyers should never be allowed to travel abroad. | Borders are always drawn by those who live near them. | Maps were not accurate enough for anybody until modern times. || The relationship between India and Pakistan is still marked by the partition.
# The Ship and the Papers
In June 1948 a ship called *Empire Windrush* arrived at Tilbury near London. On board were several hundred people from the Caribbean. Many of the men had served Britain in the war. They were British subjects, and the country needed workers for its hospitals, buses and factories.

The welcome was mixed. There were jobs, but there were also signs in windows that said that Black people could not rent a room. The newcomers stayed, worked, married, founded churches and changed the music, the food and the language of British cities. They are known as the Windrush generation.

Seventy years later, in 2018, it became known that some of them had lost their jobs, been refused medical treatment or even been deported. They had come as children, quite legally, and nobody had told them that they would one day have to prove it. The government had to apologise. Some of the landing cards that could have helped them had been destroyed by the authorities in 2010.
:? Why did Britain need people from the Caribbean after the war? | There was a shortage of workers. | There was a shortage of soldiers. | The ships were almost empty. | The music scene was too quiet. || Hospitals, buses and factories needed people.
:? What was their legal position when they arrived? | They were British subjects. | They were refugees without papers. | They were tourists on a short visit. | They were prisoners of war. || People from the colonies had the right to live in Britain.
:? What was the scandal in 2018 about? | Legal residents were treated as illegal immigrants. | Immigrants had forged their old landing cards and passports. | The ship had sunk with all its passengers. | The government had paid too much in wages. || They had never been given papers and had never been told that they needed any.
:? What is ironic about the landing cards? | Those who demanded proof had destroyed it. | Those who lost their jobs had forged the proof. | Those who apologised had found all the proof. | Those who came by ship had thrown away the proof. || The authorities asked for documents that they had themselves thrown away.
:? How does the story connect the Empire with Britain today? | Those who built the country are still asked if they belong. | Everyone has forgotten where their grandparents came from. | Nobody in Britain has family in other parts of the world. | The Empire still decides who may work on the buses. || "We are here because you were there," as a well-known saying goes.
# What the Bat Remembers
Cricket came to the Caribbean with the planters. At first the enslaved were allowed to fetch the ball. Later they were allowed to bowl, because bowling in that heat was hard work, and gentlemen preferred to bat.

It took a long time before a Black player was made permanent captain of the West Indies team. That happened in 1960. In the decades that followed, the islands that had been taught the game beat those who had taught it. In 1984 they came to England and won five matches out of five. Supporters called it a "blackwash".

The writer C. L. R. James from Trinidad saw this long before most historians. In a book from 1963 he asked: "What do they know of cricket who only cricket know?" To understand what happens on the pitch, he meant, you have to understand what has happened outside it.
:? Why were the enslaved allowed to bowl? | It was the hard part of the game. | They were better at it than others. | It was the most prestigious part. | The rules of the game demanded it. || "Gentlemen preferred to bat."
:? Why was the change of captain in 1960 important? | It broke with the idea of who should lead. | It made the matches shorter than before. | It was the first time they had a captain. | It led to new rules about the ball. || The captaincy had been reserved for white players for as long as possible.
:? What did the victories in the following decades mean to many supporters? | more than sport: a kind of settlement with history | less than sport: nobody cared about the results | only money for the players and their families | proof that the game should be banned in English schools || The former colonies beat the former masters at their own game.
:? What does James's question mean? | You must know the society in order to understand the sport. | You must play cricket yourself in order to write about it. | People who love cricket know everything about it. | Cricket is too complicated for most people. || The sport carries the history of class, race and empire.
:? What is the bat an image of in the title? | an everyday thing that holds a history | a weapon that was used in the rebellion | a gift from the planters to the players | an animal that lives in the Caribbean || Objects and customs carry memories that we do not always see.
# The Bronzes (invented letters about a real case)
*In 1897 British soldiers attacked and burned the city of Benin, in what is now Nigeria. Thousands of works of art were carried off. Many are in European museums today. Some have been returned in recent years.*

**Curator:** In our museum these masterpieces are seen by millions of people, side by side with art from Greece, China and Peru. They tell the story of mankind, not of one people. If every object went home, every museum would be a museum of itself.

**Reader from Benin City:** I would like to see the art of all mankind, too. The ticket to London costs me four months' wages, and then I need a visa, which I was refused. You say that the bronzes belong to everybody. How is it, then, that everybody lives in Europe?

**Student:** You both talk about where they should *be*. Couldn't we start with who *owns* them? If they belonged to Benin, Benin could lend some of them to London. It would be a new experience for both.
:? What is the curator's main argument? | The museum shows a shared human history to many people. | The museum bought the works of art at a fair price in 1897. | The bronzes would be damaged by the climate in Nigeria. | The people of Benin have asked the museum to keep them. || This is the idea of the "universal museum".
:? How does the reader from Benin City answer the argument about "everybody"? | by showing that access is not equal | by saying that nobody cares about art | by claiming that the bronzes are copies | by offering to buy the bronzes back || Tickets and visas decide who "everybody" is.
:? What is the student's contribution? | separating ownership from location | proving that the curator is lying | suggesting that both sides should give up | demanding that the museum be closed || When the question of ownership is settled, loans become possible.
:? "How is it, then, that everybody lives in Europe?" Which device is this? | an ironic rhetorical question | a comparison with a simile | a neutral request for information | an exaggerated compliment || The question exposes the assumption behind the word "everybody".
:? Which fact in the introduction is most important for the question of right and wrong? | The objects were taken in a military attack. | The objects are made of metal, not of wood. | The museum has objects from many countries. | The city is situated in present-day Nigeria. || They were neither bought nor given.
# Two Funerals
My grandfather had two pictures on his wall in Nairobi. One was of the Queen, on a visit in the rain. The other was of his brother, who died in a British detention camp in the 1950s.

I asked him once how he could have both. He was cleaning his glasses. "She was twenty-five when her father died, and she was in our country when she got the news," he said. "I was sorry for her."

"And your own brother?"

"Him also I was sorry for."

"But it was her soldiers, Guka."

He put his glasses on and looked at me for quite some time, as if I had been a small print that he could finally read. "You want me to choose," he said. "That is a very British question."
:? What do the two pictures represent? | loyalty to and suffering under the Empire | his two brothers from different countries | his work as a photographer in Nairobi | two journeys he made as a young man || The same man was shaped by both.
:? What historical background does the picture of the brother point to? | the uprising against British rule in Kenya | the First World War in East Africa | the slave trade on the coast of Kenya | the partition of India and Pakistan in 1947 || In the 1950s the British fought the Mau Mau uprising and put tens of thousands of people in camps.
:? What does the grandchild want? | a clear answer about right and wrong | to get both pictures when he dies | to travel to London with him | to hear more about the Queen's visit || The grandchild thinks he must take a side.
:? What does the simile of the small print tell us about the grandfather? | He finally understands what the grandchild is asking. | He has lost his glasses and cannot see the child clearly. | He thinks that the grandchild is too short. | He is reading a contract about the house. || "As if I had been a small print that he could finally read."
:? How should we understand his last line? | He refuses a way of thinking that divides everything in two. | He wants the grandchild to move to Britain and study. | He believes that people in Britain always ask polite questions. | He admits that he has chosen the Queen over his brother. || "Divide and rule" was a colonial strategy. The irony is gentle, but sharp.
:? Why is the form of the short story suited to this subject? | It can hold two truths at the same time without solving them. | It can give more facts than a history book can ever do. | It can prove what happened to the brother in the camp. | It can tell the reader exactly what to think of the Empire. || A statistic shows how many. A story shows how it feels to live with it.
`)
}, [[IMPT.rekke, "123"], [IMPT.naar, "3"], [ARV.hvilken, "1234"], [ARV.sorter, "2345"], [ARV.alle, "5"], [IMPT.par, "24"]].filter(x => x[0]), `
12? What is the Commonwealth today? | a voluntary association of countries, most of them former colonies | a military alliance of countries, led by the British prime minister | another name for England, Scotland and Wales | the area that Britain still rules as colonies || It has more than fifty members, and they cooperate on sport, trade and education, among other things.
23F Why did Britain give up its Empire after 1945? | The country had large debts after the war. ; People in the colonies demanded independence. | The colonies had run out of people. ; A referendum was held in all the colonies. || It was a combination of pressure from the colonies and weakness in the centre.
34? What does "decolonising the curriculum" mean? | asking whose voices and views are missing at school | removing every single book that was written in Britain | teaching only in languages other than English | moving schools out of former colonial buildings || The idea is debated. Supporters want a broader picture, and critics fear that good texts will be thrown out.
45K Intention or effect? | What the rulers wanted: move soldiers and goods quickly ; get cheap raw materials ; train local clerks for the administration | What also happened: people travelled and met across regions ; a national movement used English to unite ; critical newspapers appeared in several languages || Empires often create the tools that are later used against them.
45? "The British Empire was a story of railways and hospitals." What is the best response? | It selects the benefits and leaves out who paid for them. | It is wrong, because no railways were built in the colonies. | It is right, because hospitals are always a good thing. | It is irrelevant, since the Empire no longer exists. || What a statement leaves out can mislead just as much as a lie.
`, 3);
/* ---------- USAs innflytelse ---------- */
const MAKT = eksbank({ "hard power": "force or threats, usually by military means", "soft power": "others are attracted by culture, values and education", "economic power": "money, trade, loans and companies" }, `
American soldiers are stationed at bases in Germany, Japan and many other countries. | hard power | military presence
Teenagers all over the world know what an American high school looks like, although they have never been there. | soft power | films and series shape our images
Oil is usually bought and sold in dollars. | economic power | the currency gives influence
Talented students apply to American universities from every continent. | soft power | education attracts people
The USA leads an invasion of Iraq in 2003. | hard power | military force
After the Second World War, Western Europe receives billions of dollars through the Marshall Plan. | economic power | money rebuilds and binds together
Jazz, blues and hip-hop change music on every continent. | soft power | culture spreads voluntarily
The navy sends an aircraft carrier to a disputed stretch of sea. | hard power | a threat of military force
American technology companies decide the rules on platforms that billions of people use. | economic power | ownership gives power
The civil rights movement inspires protesters in Northern Ireland and South Africa. | soft power | ideas and examples spread
A country gets a loan on the condition that it opens its market. | economic power | money with conditions
People risk their lives to reach a country they know from films and songs. | soft power | the image of a better life attracts people
`, { hva: "kind of power", spm: "What kind of influence is this mainly?", sort: "Sort the examples by kind of power.", hint: "Is anyone forced, is anyone paid, or is anyone attracted?" });
const AMTID = tidsbank(`
1776 | The Declaration of Independence is adopted
1823 | President Monroe warns European powers to stay out of the Americas
1865 | The Civil War ends
1917 | The USA enters the First World War
1929 | The stock market crash on Wall Street leads to a worldwide depression
1941 | Japan attacks Pearl Harbor, and the USA enters the Second World War
1948 | The Marshall Plan is approved
1962 | The Cuban Missile Crisis brings the world close to nuclear war
1969 | Two Americans become the first people to walk on the Moon
1975 | The war in Vietnam ends
1989 | The Berlin Wall falls
2001 | Terrorists attack New York and Washington on 11 September
`);
ferd({
  id: "e13-usa", kap: "Power and influence", navn: "The American century", ikon: "USA", om: "Hard makt, myk makt og penger: hvordan USA har preget verden, og hvordan verden svarer.", lang: true, andel: .45, rask: MAKT.rask,
  hint: "Forced, paid or attracted?",
  forklar: () => [
    { t: "I 1941 skrev en amerikansk redaktør om <the American century>. Etter andre verdenskrig var USA det rikeste landet i verden. Byene og fabrikkene der var ikke ødelagt av krigen.", f: tidsl([["1947–1991", "Den kalde krigen"], ["1948", "Marshall-hjelpen"], ["1949", "NATO"], ["fra 1990-årene", "Internett og teknologiselskaper"]]) },
    { t: "Statsviteren Joseph Nye skilte mellom **hard** og **myk** makt: å tvinge andre, eller å få dem til å *ville* det samme som deg.", f: bokser([["<Hard power>", "Soldater, våpen, trusler", "rod"], ["<Economic power>", "Handel, lån, dollar", "oransje"], ["<Soft power>", "Film, musikk, universiteter, idealer", "bla"]]) },
    { t: "Påvirkning er sjelden **ensrettet**. Hiphop kom fra Bronx, men i Dakar og Oslo handler den om Dakar og Oslo.", f: linjer([[["global form", "bla"], "+", ["local content", "gronn"], "=", ["glocal", "lilla", "global + lokal"]]]) },
    { t: "Vær presis når du kritiserer. <America> er ikke én mening. Mange av de skarpeste kritikerne av amerikansk utenrikspolitikk er amerikanere.", f: feilrett([["Americans think that they own the world.", "Several American governments have acted as if the rules did not apply to them, and many Americans have protested."]]) }
  ],
  tekster: tekster(`
# The Cinema in Kirkenær (fiction)
There was one cinema in our valley, and it had one film a week. My grandmother cleaned it. She got in free, and that is how she came to know a great deal about Texas.

She knew how to order a drink that slides along the bar. She knew that you must never sit with your back to the door. She had never been farther than the county hospital. "They're always leaving," she said about the Americans. "They've got a big kitchen, and they leave it."

When I moved to Chicago to study, she wasn't surprised. She held my face with both hands, as she had seen it done. "Call me when you get there, kid," she said in English.

It took me a year to understand that I had come to a country that was not the one she knew so well. I didn't tell her. I sent her a postcard with a horse on it.
:? How does the grandmother know Texas? | from films | from travelling | from letters | from school || She cleaned the cinema and got in free.
:? What does she notice about the Americans in the films? | They always leave home. | They have tiny kitchens. | They never drink anything. | They are always at work. || "They've got a big kitchen, and they leave it."
:? What does "as she had seen it done" tell us about the farewell? | She is acting out a scene from a film. | She has done it many times at the station. | She does not mean what she says. | She has practised it with a doctor. || American films have given her gestures and words for a moment in her own life.
:? Why does the narrator send a postcard with a horse on it? | to let her keep her picture of America | because there were many horses in Chicago | to show how much the narrator missed home | because horses were cheaper than letters || A small act of love: the image is more important than being right.
:? What does the story say about soft power? | It works through dreams, even far from the source. | It works only on those who have been to the USA. | It makes people hate the place where they live. | It is planned in detail by the government in Texas. || Nobody has forced her. She has made Texas her own.
# The Plan and the Bill
In the winter of 1947 there was hunger in Europe. Cities lay in ruins, and coal was hard to get. That summer the American secretary of state, George Marshall, suggested an enormous programme of aid. From 1948 to 1952 a number of countries, among them Norway, Britain and the western part of Germany, received about thirteen billion dollars' worth of food, fuel, machines and money.

Was it generosity? Certainly, it helped. Was it self-interest? Certainly, that too. A poor Europe could not buy American goods. A desperate Europe might turn to communism. Much of the money had to be spent on American products. The Soviet Union was invited, but said no, and did not allow the countries under its control to say yes.

Historians still discuss how decisive the plan was, since Europe had already begun to recover. But few programmes have given a country so much goodwill for so little trouble. "Marshall Plan" has become an expression. People ask for one whenever something is in ruins.
:? What was the Marshall Plan? | American aid to rebuild Europe after the war | an agreement to divide Germany into two states | a military plan for the invasion of Normandy | a loan from Europe to the United States || Named after the secretary of state, George Marshall.
:? Which two motives does the text point out? | the wish to help and the USA's own interests | the wish for revenge and the need for land | the fear of hunger and the need for soldiers | the love of travel and the need for workers || "Was it generosity? Certainly … Was it self-interest? Certainly, that too."
:? How could the aid be good for the American economy? | Europe could buy American goods again. | Europe had to pay back twice as much. | American workers could move to Europe. | The Soviet Union paid half of the bill. || Much of the money had to be used for American products.
:? What does the rhetorical pattern "Was it …? Certainly" do? | It shows that both answers can be true at once. | It shows that the writer is not able to decide. | It makes fun of those who ask questions. | It proves that historians are always wrong. || The question "either – or" is replaced by "both – and".
:? What does the last sentence tell us about soft power? | The name itself has become a positive symbol. | The plan has been repeated in every country. | The word has lost its original meaning completely. | The USA has regretted the plan ever since. || When an aid programme becomes an expression, it has won more than markets.
# Whose Song? (the quotations are invented)
Around 1900, in the Mississippi Delta, people whose parents had been enslaved sang about work, love and trouble. The songs were called the blues. In the 1950s teenagers in Liverpool and London bought blues records that came by ship, learned them note by note and formed bands. A few years later they toured America and were met by screaming crowds, who had often never heard of the originals.

"They gave us back our own music," one blues singer said politely in an interview. Another put it differently: "They got the money. We got the thank-you."

Is this influence, theft or conversation? Every genre is made of other genres. But there is a difference between borrowing from someone who is on the same stage and borrowing from someone who is not let into the theatre.
:? Where did the blues come from? | from the descendants of enslaved people in the South | from teenagers in Liverpool and in London | from sailors who worked on the ships across the Atlantic | from famous theatres in New York and Chicago || The Mississippi Delta around 1900.
:? What is ironic about the bands' success in America? | They made Americans discover American music. | They had never heard any American music. | They sang only traditional English songs. | They were paid less than the blues singers. || The music had to cross the ocean twice in order to be noticed at home.
:? What does the second singer's comment criticise? | that others earned money on their work | that the audience made too much noise | that the bands had forgotten to say thank you | that the records arrived by ship || "They got the money. We got the thank-you."
:? What does the image of the theatre at the end mean? | Borrowing is unfair when one side is shut out. | Musicians should only play their own music. | Theatres are better than concerts for the blues. | All music must be performed on the same stage. || It depends on power: who has access to the stage, the radio and the money?
:? What does the example show about cultural influence? | It moves in several directions and is seldom equal. | It goes only from the USA to the rest of the world. | It is always planned by large record companies. | It stopped when the bands from Liverpool broke up. || Africa → America → Britain → America.
# The Uninvited Teacher (opinion piece, invented)
My country is small. When the great power across the sea has an election, we stay up all night. When we have one, their newspapers print a map, so that readers can find us.

I am not writing to complain. We have borrowed their songs, their search engines and their word "okay". My children say "What's up?" to a dog that has never left our street. When the great power speaks of freedom, I still feel something move in my chest.

That is precisely why I am hard to please. Nobody expects much from a bully. But from a teacher we expect that she follows her own rules. When she says that laws apply to everyone, and then leaves the courtroom when it is her turn, the whole class notices. She thinks that we have stopped admiring her because we are jealous. No. We have been doing the homework she gave us.
:? What is the point of the map in the first paragraph? | Attention goes mainly in one direction. | The great power has excellent newspapers. | The small country has moved its borders. | Elections are difficult to understand. || We know everything about them, and they need a map to find us.
:? Which comparison carries the text? | the great power as a teacher | the small country as a dog | the election as a map | freedom as homework || It begins in the title and is developed in the last paragraph.
:? What does "leaves the courtroom when it is her turn" refer to? | a state that will not be judged by the rules it teaches | a teacher who does not come to work on time | a judge who is tired and hungry after a long day in court | a pupil who has not done the homework || The USA is not a member of the International Criminal Court, for example.
:? What does the last sentence mean? | We criticise because we believe in the ideals we were taught. | We have more homework than the pupils in other countries. | We no longer want to learn anything from the great power. | We are jealous of the power and the wealth that the teacher has. || The criticism is itself a result of the influence.
:? How would you describe the tone? | disappointed, but affectionate | cold and scientific | aggressive and quite threatening | sleepy and indifferent || The writer still feels "something move in my chest".
:? What makes this a good example of ethos? | The writer admits admiration before criticising. | The writer gives a long list of exact figures. | The writer is a famous person from the USA. | The writer promises the reader a reward. || Someone who can see both sides is more credible.
`)
}, [[MAKT.hvilken, "123"], [MAKT.sorter, "12345"], [MAKT.alle, "45"], [AMTID.rekke, "2345"], [AMTID.par, "3"]].filter(x => x[0]), `
23P Match the event with one of its effects abroad. | the Wall Street Crash = unemployment in many countries ; the Marshall Plan = rebuilding of Western Europe ; the Vietnam War = protests in cities all over the world ; the invention of the Internet = English spreads as the language of the web || None of these stayed inside the borders of the USA.
34? What does "cultural imperialism" mean? | One culture dominates others without military force. | One country rules another with the help of soldiers. | All cultures are equally strong and equally visible. | A country forbids its artists to travel abroad. || Critics use the term about American films, food and brands, for example. Others object that audiences choose and adapt what they like.
34? What does "glocal" describe? | a global form filled with local content | a local shop that has been closed down | a world without any borders at all | a dialect that is spoken on every continent || Rap in Wolof, Sámi or Norwegian is one example.
45F Which claims need both evidence and a careful formulation? | The USA won the Cold War. ; American culture has destroyed local traditions. | The Marshall Plan began in 1948. ; Norway is a member of NATO. || Dates and memberships can be looked up. The other two are interpretations.
45? Which sentence treats American influence in the most balanced way? | American films have spread both stereotypes and ideals of freedom. | American films have ruined every culture that they have come near. | American films are simply better, and that is why people watch them. | American films have no influence, because they are only entertainment. || It sees two effects at the same time and avoids "every", "simply" and "no".
`, 4);
/* ---------- Storbritannia og USA: to systemer ---------- */
const SYST = eksbank({ "only in the UK": "a parliamentary monarchy with an uncodified constitution", "only in the USA": "a federal republic with a written constitution and separated powers", "in both countries": "two old democracies with a shared legal tradition" }, `
The head of government can lose office overnight if parliament withdraws its confidence. | only in the UK | a vote of no confidence brings down the government
The head of state is also the head of government. | only in the USA | the president has both roles
Members of the lower house are elected in single-member districts. | in both countries | constituencies in the UK, congressional districts in the USA
Ministers are usually members of parliament themselves. | only in the UK | in the USA, members of the cabinet cannot sit in Congress
Courts build on earlier decisions, so-called common law. | in both countries | the USA inherited the system from England
The head of state inherits the position. | only in the UK | a hereditary monarch
The highest court can declare laws invalid because they break the constitution. | only in the USA | the British Supreme Court cannot strike down an act of parliament in this way
Two large parties have long dominated politics. | in both countries | the election system favours large parties
Nobody can be elected head of government more than twice. | only in the USA | since the 22nd Amendment of 1951
Parliament is, in principle, free to change any law with a simple majority. | only in the UK | this is called parliamentary sovereignty
Amending the constitution requires three quarters of the states. | only in the USA | that is why it seldom happens
Candidates use slogans, posters and social media to win votes. | in both countries | but the rules for spending are very different
The government normally controls the majority in the lower house. | only in the UK | otherwise it could not govern
The president may face a Congress controlled by the other party. | only in the USA | this is called divided government
`, { hva: "country", spm: "Where is this true?", finn: "Which statement is true #?", sort: "Where does each statement belong?", hint: "Think: monarch and parliament, or president and Congress? Or a shared inheritance?" });
const GRUNN = ordbank(`
separation of powers | lawmaking, government and courts are kept apart | maktfordeling | In the USA the [separation of powers|separation of parents|balance of trade] is written into the constitution.
parliamentary sovereignty | parliament is the highest legal authority | parlamentets suverenitet | [Parliamentary sovereignty|Parliamentary holiday|Personal sovereignty] means that no court can cancel an act passed at Westminster.
federalism | power is shared between the nation and the states | føderalisme | Because of [federalism|feudalism|fatalism], the death penalty exists in some states but not in others.
judicial review | the courts can test whether a law or decision is legal | domstolskontroll, prøvingsrett | Through [judicial review|a book review|a theatre review], judges can stop a law that violates the constitution.
impeachment | a formal charge against a president or other high official | riksrett | The House of Representatives can start an [impeachment|improvement|embankment].
hung parliament | no party has a majority of the seats | parlament uten flertall | The election ended in a [hung parliament|full parliament|hunger strike], and long negotiations followed.
primary election | voters choose a party's candidate before the main election | primærvalg | She won the [primary election|primary school|general store] in New Hampshire.
manifesto | a document with a party's promises before an election | valgprogram | The free school meals were promised in the party's [manifesto|manicure|mansion].
devolution | power is moved from London to Scotland, Wales and Northern Ireland | delegering av makt | Since [devolution|devotion|evolution], the Scottish Parliament has decided over schools and health.
electoral college | the electors who formally choose the American president | valgmannskollegiet | In the [electoral college|electrical college|evening college], a majority is 270 votes.
`, "political term");
ferd({
  id: "e13-styre", kap: "Power and influence", navn: "Two systems of government", ikon: "UK≠US", om: "Hvorfor Storbritannia og USA styres så ulikt, og hva det betyr i praksis.", rask: (r, n) => GRUNN.rask(r),
  hint: "Trace it back: what were the founders afraid of?",
  forklar: () => [
    { t: "Forskjellene har en **historisk forklaring**. Britene tok makten fra kongen litt etter litt. Amerikanerne gjorde opprør mot ham og skrev reglene på nytt.", f: tidsl([["1215", "<Magna Carta>: også kongen må følge loven"], ["1689", "<Bill of Rights>: parlamentet over kongen"], ["1776", "<Declaration of Independence>"], ["1787", "Den amerikanske grunnloven skrives"], ["1832–1928", "Stemmerett til stadig flere i Storbritannia"]]) },
    { t: "De amerikanske grunnlovsfedrene var redde for **én sterk hersker**. Derfor delte de makten i tre og gjorde det *vanskelig* å få noe gjennom. Treghet er en del av planen.", f: spalter([["<UK: fusion>", "bla", ["Regjeringen kommer fra parlamentet", "Raske vedtak", "Få bremser"]], ["<USA: separation>", "rod", ["President og kongress velges hver for seg", "Langsomme vedtak", "Mange bremser"]]]) },
    { t: "**Grunnloven**: USA har ett dokument, vanskelig å endre. Storbritannia har mange lover, dommer og sedvaner, og et flertall kan endre dem.", f: bokser([["<Codified constitution> (USA)", "Trygghet mot raske endringer, men kan bli gammeldags", "rod"], ["<Uncodified constitution> (UK)", "Smidig, men avhengig av at alle følger skikken", "bla"]]) },
    { t: "Når du sammenligner, bruk **samme mål på begge**. Ikke ett avsnitt om hvert land, men ett avsnitt om hvert tema.", f: tab([["Tema", "UK", "USA"], ["<Head of state>", "monark", "president"], ["<Upper house>", "ikke folkevalgt", "folkevalgt"], ["Grunnlov", "spredt", "samlet"], ["Dommere", "tolker lover", "kan stoppe lover"]]) },
    { t: "Vanlig feil: å skrive at Storbritannia «ikke har noen grunnlov». Det har en, men den står ikke i **ett** dokument.", f: feilrett([["Britain has no constitution.", "Britain has an uncodified constitution."]]) }
  ]
}, [[SYST.hvilken, "123"], [SYST.sorter, "2345"], [SYST.alle, "45"], [GRUNN.defOrd, "12"], [GRUNN.hull, "123"], [GRUNN.par, "34"], [GRUNN.skriv, "45"]], `
12R Put the milestones in chronological order. | Magna Carta, 1215 / the English Bill of Rights, 1689 / the American Constitution, 1787 / equal voting rights for British women and men, 1928 || Each step limited power or gave a share of it to more people.
23P Match the British term with the American one that is closest. | constituency = congressional district ; MP = member of the House of Representatives ; Chancellor of the Exchequer = Secretary of the Treasury ; Foreign Secretary = Secretary of State || They are similar, but not identical. An American cabinet member does not have a seat in Congress.
34? What is a "government shutdown" in the USA a result of? | Congress and the president cannot agree on a budget. | The president has gone on holiday without a deputy. | The Supreme Court has closed all public offices. | The voters have rejected the constitution. || In the UK a government that cannot get its budget through parliament would normally have to resign.
4? Why can a British government usually carry out its programme faster than an American president? | It normally controls the majority in the House of Commons. | It does not need the support of any elected body at all. | It can order the courts to approve all the new laws. | It is elected for life and does not have to hurry. || The executive grows out of the legislature. This is sometimes called a "fusion of powers".
45? "The British system is flexible, but it depends on people behaving decently." What is the speaker worried about? | Many of the rules are customs and not laws. | The monarch has too much power over parliament. | The constitution is too difficult to change. | The courts can cancel every new act of parliament. || Such unwritten rules are called conventions. They work as long as everybody respects them.
45? Why is a new judge on the American Supreme Court such a big political event? | Judges sit for life and can overturn laws. | Judges are elected directly by the people. | Judges choose the next president together. | Judges are always former presidents. || One appointment can influence decisions about abortion, voting or weapons for decades.
45F Which historical reasons help to explain why the American constitution divides power so carefully? | The colonists had rebelled against a king. ; Small states feared being ruled by the large ones. | The founders wanted a strong hereditary ruler. ; The founders wished to copy the British system in detail. || That is also why every state, large or small, has two senators.
5? Which sentence compares best? | Whereas a British prime minister depends on the Commons, an American president is elected separately and may face a hostile Congress. | Britain has a prime minister, and the USA has a president, who lives in the White House in Washington. | In Britain there is a parliament. In Britain there is also a king. The USA is a republic with fifty states. | The American system is better, since it has a written constitution, fifty states, nine judges and far more people than the British one has. || One topic, both countries and the point of the difference, in one sentence.
5? What does "democratic deficit" mean in a debate about the House of Lords? | Its members influence laws without having been elected. | Its members spend far more money than they receive. | Its members do not take part in the debates often enough. | Its members are elected by only a few voters each. || Supporters answer that the Lords contribute experience and can only delay most laws, not stop them.
`, 3);
/* ---------- To land, samme spørsmål ---------- */
const HISTB = eksbank({ "difference in history": "the two countries started from different places", "difference in system": "laws and institutions work differently", similarity: "the two countries have this in common" }, `
Britain pays for health care through taxes, while the USA relies largely on private insurance. | difference in system | two ways of organising health care
Both countries had strong movements for women's right to vote before the First World War. | similarity | the movements inspired each other
In South Africa the oppressed were the majority, whereas Black Americans were a minority. | difference in history | it influenced what a free election would lead to
Both Australia and Canada took indigenous children from their families. | similarity | similar policies in two countries
The British signed a treaty with the Māori in 1840, but never with the peoples of Australia. | difference in history | it has given the Māori a legal argument
In the USA each state decides on its own school system, while England has a national curriculum. | difference in system | federalism against a more centralised state
Most of Ireland left the United Kingdom after a war; Scotland got its own parliament through a referendum. | difference in history | two roads to self-government
Both the USA and South Africa used laws to keep people apart by race. | similarity | segregation and apartheid
The right to bear arms is part of the American constitution, whereas British law treats weapons as an exception. | difference in system | a right against a permission
Both countries have large cities where dozens of languages are spoken. | similarity | immigration has marked them both
`, { hva: "kind of point", spm: "What does this sentence point out?", sort: "Sort the sentences.", hint: "Look at the linking word: both, while, whereas." });
ferd({
  id: "e13-historie", kap: "Power and influence", navn: "Two countries, one question", ikon: "A | B", om: "Helse, stemmerett, raseskille og urfolk: sammenlign to land og forklar forskjellen.", lang: true, andel: .3, rask: r => { const x = r.av(HISTB.X.filter(y => y.e.length < 105)); return { q: en(x.e), svar: x.k, feil: andre(r, HISTB.N, x.k, 2) }; },
  hint: "Find the common question first. Then look for the turning points in each country.",
  forklar: () => [
    { t: "En god sammenligning har **ett spørsmål og to land**. Og den svarer ikke bare på *hva* som er ulikt, men *hvorfor*.", f: linjer([[["What is different?", "graa", "beskrivelse"]], ["→", ["Why did it turn out differently?", "gronn", "forklaring"]]]) },
    { t: "Let etter **veivalget**: øyeblikket da landene gikk hver sin vei. Under krigen fikk amerikanske arbeidsgivere ikke høyne lønna, så de lokket med helseforsikring. Etter krigen valgte Storbritannia skatt.", f: tab([["", "UK", "USA"], ["1940-årene", "alle rammet av bomber, samme plan for alle", "forsikring gjennom jobben"], ["Resultat", "<National Health Service>", "<private insurance>"]]) },
    { t: "Bruk **sammenligningsord** som viser hva slags forhold det er.", f: bokser([["Likt", "<both, likewise, in the same way>", "gronn"], ["Ulikt", "<whereas, while, by contrast>", "rod"], ["Delvis", "<although both …, only …>", "oransje"]]) },
    { t: "Vanlig feil: å måle det ene landet med det andres målestokk, og å tro at en forskjell betyr at det ene landet er «kommet lenger».", f: feilrett([["The USA has not yet come as far as Britain in health care.", "The USA chose another model, with a higher standard for some and less security for others."]]) }
  ],
  tekster: tekster(`
# Health: A Card or a Bill
In 1942, in the middle of the war, a British official named William Beveridge published a report about poverty and illness. It became a bestseller. People stood in line to buy a government report! After six years of bombs and rationing, voters wanted a new start, and in July 1948 the National Health Service opened its doors: treatment for everyone, paid for through taxes, free when you needed it.

In the USA the war led in another direction. The government had limited wages, and employers who needed workers offered health insurance instead. After the war it stayed that way: insurance came with the job. Since 1965 the state has paid for the old (*Medicare*) and for many of the poor (*Medicaid*). In 2010 a new law gave millions more people insurance, after a bitter battle.

Today Britons complain about waiting lists and are proud of the NHS at the same time. Americans have some of the best hospitals in the world, and many fear the bill. Each country thinks of the other's system as a warning.
:? What question do the two countries answer differently? | Who should pay when people fall ill? | How should hospitals be built? | Who should be allowed to become a doctor? | Which illnesses are the most dangerous? || Taxes in one case, mostly insurance in the other.
:? Why did the American system become linked to work? | Employers offered insurance when wages were limited. | Workers refused to be treated by the state's doctors. | The constitution says that only workers can be ill. | British officials recommended it in a report. || A temporary solution during the war became permanent.
:? What does "People stood in line to buy a government report!" show? | how strong the wish for change was | how few books were published in the war | how cheap the report was to buy | how much people enjoyed standing in line || The exclamation mark expresses surprise: such reports are seldom popular.
:? What does the text say about people's attitudes today? | People in both countries are critical, but wary of the other model. | People in both countries want to have the other country's system. | Only the Americans are satisfied with their own health care. | Only the British have ever discussed how to pay for hospitals. || "Each country thinks of the other's system as a warning."
:? What kind of explanation does the text give? | a historical one: choices made in the 1940s still have effects | a biological one: people in the two countries are different | a personal one: Beveridge disliked the American president | a geographical one: the USA is larger and has more hospitals || This is called path dependence: early choices make it difficult to change direction later.
# Votes: Three Dates and a Footnote
New Zealand, 1893. Britain, 1918. The United States, 1920. These are the years you find in the books when you look up "votes for women". They are correct, and yet they are a little too simple.

In Britain the law of 1918 gave the vote to women over thirty who met certain property requirements. Men could vote from the age of twenty-one. Politicians were nervous: after the war there would have been more female than male voters. Equal rights came in 1928.

In the USA the Nineteenth Amendment said in 1920 that no one could be denied the vote because of sex. It did not say how other obstacles should be removed. In many Southern states Black women, like Black men, were kept away by means of fees, reading tests and threats. For most of them, the promise from 1920 was not kept until the Voting Rights Act of 1965.

So when did women get the vote? The answer is another question: which women?
:? Why were British women under thirty excluded in 1918? | Men feared that women would be in the majority. | Young women had asked not to be included. | Young women did not pay any taxes to the state. | The queen had demanded it before she signed. || After the war there were fewer men than women.
:? What did the Nineteenth Amendment not solve? | that many Black women were still stopped in other ways | that women in the North were not interested in voting | that women could not be elected as presidents | that men lost the right to vote in the Southern states || Fees, tests and threats remained legal or tolerated for decades.
:? What does the text do with the three dates at the beginning? | It accepts them, and then shows what they hide. | It proves that the history books have invented them. | It replaces them with three other dates. | It uses them to rank the countries. || "They are correct, and yet they are a little too simple."
:? What is the effect of ending with "which women?" | The reader must reconsider what "women" has meant. | The reader understands that the text is unfinished. | The reader gets a list of names to look up later. | The reader is told that the question has no answer. || General words such as "women" and "everyone" can hide those who are left out.
:? What similarity between Britain and the USA does the text show? | The right came in stages and not for all at once. | The right was given by the king in both countries. | The right was won first by the poorest women. | The right came earlier than in New Zealand. || Age and property in one country, race in the other.
# Apart: Two Systems of Separation
On paper they looked similar: separate schools, separate benches, separate beaches. In the American South, segregation grew out of slavery and was accepted by the Supreme Court in 1896, on the condition that the facilities were "separate but equal". They never were. In South Africa, separation had a long history as well, but from 1948 it became a complete system: *apartheid*.

The differences matter. In the USA, the constitution itself promised equal rights. Activists could point to it and say: keep your promise. In 1954 the Supreme Court changed its mind about schools, and in 1964 and 1965 Congress passed laws against segregation. In South Africa there was no such promise to point to. The law was the enemy.

And there was arithmetic. Black Americans were a little over a tenth of the population. They needed allies. Black South Africans were the great majority. The white government knew exactly what a free election would mean, and that is why it took until 1994.
:? What did the two systems have in common? | People were kept apart by law because of race. | They were introduced in the same year. | They were ended by the same person. | They were based on one and the same constitution. || Schools, benches and beaches.
:? "They never were." What does this short sentence do? | It rejects the claim "separate but equal". | It says that the schools did not exist. | It means that segregation is a myth. | It repeats what the Supreme Court had said. || Three words are enough to expose the lie in the ruling.
:? Why was the constitution useful for American activists? | It contained a promise they could demand to have kept. | It gave the president power over all of the schools. | It had been written by formerly enslaved people. | It was easy to change with a simple majority. || Since 1868 the Fourteenth Amendment has promised "equal protection of the laws".
:? What does "The law was the enemy" mean? | The South African legal system itself was built on inequality. | South African lawyers refused to help anyone who was poor and ill. | South Africa did not have any laws at that time. | South African courts were at war with the police. || There, change demanded a new constitution.
:? How does the text explain that South Africa took longer? | A free vote would have ended the rule of the minority. | The population was not interested in having elections. | The American laws had not been translated in time. | The country lacked the money to arrange an election. || "There was arithmetic": the majority relationship decided what was at stake.
# Whose Land? Australia and New Zealand
When the British claimed Australia, they treated the land as if it belonged to nobody. Lawyers later used a Latin term for this: *terra nullius*, "nobody's land". At that time people had lived there for more than 50,000 years. No treaty was signed.

In New Zealand the British did sign one. The Treaty of Waitangi from 1840 was translated badly and broken often, but it existed. When Māori protested in the 1970s, they had a document with signatures to hold up.

In Australia it took until 1992. Eddie Mabo, from an island in the Torres Strait, had gone to court over his family's land. The case lasted for ten years. The High Court finally agreed: the land had never been nobody's. Mabo had died a few months earlier.

You can hear the difference today. In New Zealand the Māori language is official, and most children learn some words of it at school. In Australia there were once more than 250 indigenous languages. Most of them are no longer spoken, or only by old people.
:? What does *terra nullius* mean, and why did it matter? | nobody's land; it made it unnecessary to ask the owners | new land; it described the places where the ships had first arrived | holy land; it protected the places of the ancestors | shared land; it gave both sides the same rights || If nobody owns the land, nobody has to be asked or paid.
:? Why has the treaty been important in New Zealand, although it was broken? | It gave the Māori something to base their demands on. | It gave the British the right to leave the country. | It made sure that no one ever lost any land. | It was written in a language everyone could read. || A broken promise is still a promise.
:? What did the High Court decide in 1992? | that people had owned the land before the British came | that Eddie Mabo must pay for the ten-year court case | that Australia had to sign the Treaty of Waitangi | that nobody was allowed to own islands in the strait || The idea of "nobody's land" was rejected.
:? What is the effect of the last sentence in the third paragraph? | It shows with one fact what the delay had cost. | It explains why the court had changed its mind. | It tells us that the case had been unnecessary. | It introduces a new person into the story. || The sober sentence says more than an angry comment would have done.
:? What claim do the two countries support when they are compared? | An agreement, even a bad one, can be a tool for later generations. | A country should never sign agreements it does not understand. | Languages survive only in countries that have never been colonised. | Courts are always faster than protests at solving old conflicts. || The comparison makes the treaty's importance visible.
# Leaving the Union
Two nations, one question: should we be ruled from London?

Ireland had been joined to Great Britain in 1801. The famine in the 1840s, the struggle over land and the difference in religion made the union hated by many. A rising in Dublin in 1916 was put down, and its leaders were shot. The executions did what the rising had not: they turned public opinion. After a war of independence, most of the island became a free state in 1922. Six counties in the north remained British. The price was a civil war and a border that people died for as late as the 1990s.

Scotland had joined the union in 1707, by a vote in its own parliament, though the union was far from popular. The Scots kept their own laws, church and schools. There was no famine on the same scale and no executions within living memory. So when the demand for self-government grew, it took the form of campaigns and ballots. In 1999 the Scottish Parliament met again. In 2014, 55 per cent voted to remain in the United Kingdom.
:? What do Ireland and Scotland have in common? | Both have discussed their ties to London. | Both left the United Kingdom in 1922. | Both joined the union in the same year. | Both have fought a recent war with England. || The question is the same, but the histories differ.
:? "The executions did what the rising had not." What did they do? | They made people support independence. | They brought peace to the streets of Dublin. | They convinced London to leave Ireland. | They made the six counties join the rest. || Few had supported the rising at first. The leaders became martyrs.
:? How does the text explain that the conflict was peaceful in Scotland? | Scotland had kept its institutions and had fewer open wounds. | Scotland was so poor that nobody could afford to buy weapons. | Scotland had been promised independence as early as 1707. | Scotland has never had any interest in governing itself. || Own laws, own church and own schools, and no recent executions.
:? What does "though the union was far from popular" add? | that many ordinary Scots were against the union | that the parliament had very few members | that the vote took place in secret late at night | that the English were against the union || It prevents the reader from believing that everyone agreed.
:? Which method does the text use? | It keeps the question the same and compares the paths. | It describes one country and mentions the other in the end. | It ranks the two countries from the best to the worst. | It retells the myths that people tell in the two countries. || One question, two paragraphs in parallel, and explanations along the way.
`)
}, [[HISTB.hvilken, "123"], [HISTB.sorter, "2345"], [HISTB.finn, "23"], [HISTB.alle, "45"]], `
12Y Complete the comparison. | [Both|Neither|Either] countries were British colonies. The USA became independent in 1776, [whereas|because|unless] Australia was given self-government step by step.  || "Whereas" contrasts two facts of equal weight.
34? Which question is best suited for a comparison of two countries? | Why did Canada and the USA develop different health systems? | What is the capital of Canada, and what is the capital of the USA? | Which country is the best one, Canada or the USA? | How many people live in Canada and in the USA today? || It asks for an explanation, and the countries are similar enough to be compared.
45R Put the parts of a comparative paragraph in order. | Both countries limited the right to vote for a long time. / In Britain the barrier was mainly class and property. / In the USA, by contrast, it was above all race. / The reason lies in how each society had been built. / Therefore the later struggles for equality took different forms as well. || Similarity → A → B → explanation → consequence.
`, 2);
/* ---------- Taler som endret noe ---------- (Lincoln, Douglass, Stanton og uavhengighetserklæringen: falt i det fri, ordlyden er sjekket) */
const GREPT = eksbank({ "borrowed authority": "the speaker leans on a text or a person whom the audience already respects", concession: "the speaker admits something in order to gain trust", "inclusive we": "the speaker makes the audience part of a community", contrast: "two opposites are set against each other", "call to action": "the audience is told what to do now", "ironic question": "a question that exposes the audience or the opponent" }, `
Our own constitution, which you quote every May, says that all are equal before the law. | borrowed authority | nobody in the audience wants to argue with the constitution
I was wrong about this ten years ago, and I will not blame anyone else. | concession | honesty builds ethos
We, who have cleaned up after this storm together, know what needs to be done. | inclusive we | shared experience creates a community
You have the watches; we have the time. | contrast | you–we, watches–time
Write to your council tonight, before you brush your teeth. | call to action | concrete and immediate
Do you invite a man in chains to sing about freedom? | ironic question | the invitation is exposed as mockery
As my grandmother, whom you all knew, used to say: a closed door is only a wall with manners. | borrowed authority | a person everyone respected
It is true that the plan is expensive, and I will not hide it. | concession | the objection is met openly
This is our school, our street and our problem. | inclusive we | "our" three times
They remember the names of the ships. We remember the names of the drowned. | contrast | they–we, ships–drowned
Do not clap. Stay behind, and take a shovel. | call to action | applause is not enough
If the river is so clean, minister, will you have a glass of it? | ironic question | he can neither say yes nor no
`, { hva: "strategy", spm: "Which strategy is the speaker using?", sort: "Sort the lines by strategy.", hint: "What does this do to the relationship between speaker and audience?" });
ferd({
  id: "e13-tale", kap: "Argue and write", navn: "Speeches that made history", ikon: "1863", om: "Uavhengighetserklæringen, Stanton, Douglass og Lincoln: retorikk og historisk øyeblikk.", lang: true, andel: .35, rask: GREPT.rask,
  hint: "Who was listening, and what did they expect to hear?",
  forklar: () => [
    { t: "En tale er et svar på et **øyeblikk**. Grekerne kalte det *kairos*: det rette ordet til rett tid. Undersøk derfor situasjonen først.", f: tab([["Spør", "Gettysburg, 1863"], ["Hvem taler?", "president Lincoln"], ["Til hvem?", "sørgende ved en gravplass"], ["Hvorfor nå?", "midt i en borgerkrig"], ["Hva vil han?", "gi krigen en mening"]]) },
    { t: "Store taler **låner** av hverandre. Lincoln begynner med 1776. Elizabeth Cady Stanton låner åpningen i uavhengighetserklæringen nesten ord for ord, og legger til to ord.", f: linjer([["… that all men", ["and women", "rod", "Stanton, 1848"], "are created equal"]]) },
    { t: "Et av de sterkeste grepene er å ta **motstanderens egen helligste tekst** og si: Mente dere det?", f: bokser([["1776", "<All men are created equal.>", "bla"], ["1848", "Gjelder det kvinner?", "lilla"], ["1852", "Gjelder det dem som er holdt som slaver?", "oransje"], ["1863", "Kan et slikt land overleve?", "gronn"]]) },
    { t: "Vanlig feil: å finne virkemidler og stoppe der. Følg grepet hele veien: **virkemiddel → virkning → formål**.", f: feilrett([["Lincoln uses repetition.", "By repeating \"we can not\", Lincoln moves the honour from the speakers to the dead."]]) }
  ],
  tekster: tekster(`
# From the Declaration of Independence (1776)
*Thirteen British colonies in North America declare that they are breaking away from the king.*

We hold these truths to be self-evident, that all men are created equal, that they are endowed by their Creator with certain unalienable Rights, that among these are Life, Liberty, and the pursuit of Happiness. That to secure these rights, Governments are instituted among Men, deriving their just powers from the consent of the governed, That whenever any Form of Government becomes destructive of these ends, it is the Right of the People to alter or to abolish it, and to institute new Government […]
:? What does "self-evident" mean? | so obvious that it needs no proof | visible only to oneself | proved by careful scientific methods | decided by the government || A clever beginning: whoever disagrees is denying the obvious.
:? Where do governments get their power from, according to the text? | from the people they govern | from the king and his army | from the richest citizens | from tradition and custom || "Deriving their just powers from the consent of the governed."
:? What does "unalienable" say about the rights? | They cannot be taken away. | They can be sold to others. | They are only for foreigners. | They have to be earned. || Governments do not give these rights. They exist to protect them.
:? How is the argument built up? | from general principles to the right to rebel | from a personal story to a request for help | from a list of complaints to an apology | from a prayer to a declaration of love || If A (equality and rights) and B (government by consent), then C (the people may abolish a bad government).
:? What is the great contradiction in this text? | Many of the signers owned slaves. | The colonies wanted to keep the king. | The text was written in French. | Nobody was allowed to read it. || Among them was Thomas Jefferson, who wrote the draft. Later movements have used the words against the reality.
# From the Declaration of Sentiments (1848), mainly by Elizabeth Cady Stanton
*About three hundred people met in Seneca Falls, New York, to discuss the rights of women.*

We hold these truths to be self-evident: that all men and women are created equal; that they are endowed by their Creator with certain inalienable rights; that among these are life, liberty, and the pursuit of happiness […]

The history of mankind is a history of repeated injuries and usurpations on the part of man toward woman, having in direct object the establishment of an absolute tyranny over her. To prove this, let facts be submitted to a candid world.

He has never permitted her to exercise her inalienable right to the elective franchise.

He has compelled her to submit to laws, in the formation of which she had no voice.
:? Which text does this imitate? | the Declaration of Independence | the Bible | the Magna Carta from the year 1215 | a play by Shakespeare || Almost word for word, with two important words added: "and women".
:? What is the effect of imitating it? | To reject this text, you must also reject the original. | The authors save time, because they need not write. | The reader does not notice that it is about women. | It shows that the authors did not have their own ideas. || This is borrowed authority at its best.
:? Who plays the role that the king had in 1776? | men | the Church | the president | the slave owners || "He has …" In 1776 "He" was King George III.
:? What is "the elective franchise"? | the right to vote | the right to own a shop | the right to divorce | the right to go to school || The demand for the vote was the most controversial one, even among those who were present.
:? What does "let facts be submitted to a candid world" do? | It promises evidence, not just feelings. | It asks the reader to keep a secret. | It apologises for the strong language. | It introduces a personal memory. || After this comes a list of concrete complaints, just as in the original.
# From Frederick Douglass's speech on the Fourth of July (1852)
*Douglass had escaped from slavery and become one of the best-known speakers of his time. The Ladies' Anti-Slavery Society in Rochester, New York, had invited him to speak on the occasion of Independence Day.*

The rich inheritance of justice, liberty, prosperity, and independence, bequeathed by your fathers, is shared by you, not by me. The sunlight that brought life and healing to you, has brought stripes and death to me. This Fourth of July is *yours*, not *mine*. You may rejoice, I must mourn. To drag a man in fetters into the grand illuminated temple of liberty, and call upon him to join you in joyous anthems, were inhuman mockery and sacrilegious irony. Do you mean, citizens, to mock me, by asking me to speak to-day?
:? What kind of speech was usually given on this day? | a festive speech in praise of freedom | a lecture about daily life in West Africa | an apology for having escaped | a song about the American flag || He turns the expectations of the occasion around.
:? Which words carry the main contrast? | you / your and me / mine | sunlight and temple | fathers and citizens | justice and prosperity || "Yours, not mine. You may rejoice, I must mourn."
:? What does "stripes" refer to? | marks from the whip | the stripes in the flag | the light through a window | the clothes of a prisoner || The word can also bring the flag to mind, and that makes it even stronger.
:? What does the image of the temple show? | The celebration is a cruel joke as long as slavery exists. | The church in Rochester had been beautifully decorated for the day. | Douglass wants to be buried in a large temple. | Freedom is a religion that everyone shares. || A man in chains is dragged into the temple of liberty and asked to sing.
:? What does he achieve with the question at the end? | The audience must judge itself. | The audience learns when he will finish. | The audience is asked to leave the room. | The audience can choose the next topic. || Even listeners who are against slavery are given a mirror.
:? Douglass speaks of "your fathers", not "our fathers". Why does this matter? | He shows that he is shut out from the community. | He wants to show that he has read a lot of history. | He is speaking only to the oldest in the audience. | He has forgotten that he was born in America. || Compare it with Lincoln, who says "our fathers" eleven years later.
# The Gettysburg Address (1863) by Abraham Lincoln
*Four and a half months after a terrible battle in the Civil War, a cemetery is opened on the battlefield. The main speaker talked for two hours. Lincoln spoke for about two minutes.*

Four score and seven years ago our fathers brought forth, on this continent, a new nation, conceived in Liberty, and dedicated to the proposition that all men are created equal.

Now we are engaged in a great civil war, testing whether that nation, or any nation so conceived and so dedicated, can long endure. […]

But, in a larger sense, we can not dedicate – we can not consecrate – we can not hallow – this ground. The brave men, living and dead, who struggled here, have consecrated it, far above our poor power to add or detract. The world will little note, nor long remember what we say here, but it can never forget what they did here. […]

[…] that we here highly resolve that these dead shall not have died in vain – that this nation, under God, shall have a new birth of freedom – and that government of the people, by the people, for the people, shall not perish from the earth.
:T A "score" is twenty. "Four score and seven years ago" from 1863: which year does he mean? | 1776 || 4 × 20 + 7 = 87, and 1863 – 87 = 1776: the Declaration of Independence, not the constitution. Lincoln makes equality the beginning of the nation. >> Four times twenty, plus seven. Then subtract.
:? What is the war a test of, according to Lincoln? | whether a nation built on equality can survive | whether the North has the best generals | whether the president will win the next election | whether the cemetery is large enough || The question is bigger than the USA: "that nation, or any nation so conceived".
:? Why can "we" not consecrate the ground? | Those who fought there have already done it. | The priest has not arrived in time. | The ground belongs to the state of Virginia. | It is forbidden by the constitution. || He moves the honour from the living to the dead.
:? What is ironic about "The world will little note, nor long remember, what we say here"? | This is one of the most famous speeches in the world. | Nobody in the audience could hear what he was saying. | He had forgotten to bring the text of his speech. | The main speaker had already said the same thing. || Hardly anyone remembers the two-hour speech.
:? Which images run through the whole speech? | birth, life and death | sun, moon and stars | roads, bridges and rivers | bread, water and salt || "Brought forth", "conceived", "a new birth", "shall not perish".
:? What does the ending with "of the people, by the people, for the people" achieve? | It defines democracy with rhythm in very few words. | It gives a precise description of the election system. | It thanks the people who have travelled to the cemetery. | It warns the people in the South against going on. || Epistrophe and tricolon together.
# The end of Lincoln's second inaugural address (1865)
*The Civil War is almost over. The North is about to win. Slavery is about to be abolished. Many want revenge. Lincoln was murdered six weeks later.*

Both read the same Bible, and pray to the same God; and each invokes his aid against the other. It may seem strange that any men should dare to ask a just God's assistance in wringing their bread from the sweat of other men's faces; but let us judge not, that we be not judged. […]

With malice toward none; with charity for all; with firmness in the right, as God gives us to see the right, let us strive on to finish the work we are in; to bind up the nation's wounds; to care for him who shall have borne the battle, and for his widow, and his orphan – to do all which may achieve and cherish a just and lasting peace among ourselves, and with all nations.
:? Who are "both"? | the North and the South | the president and the people | the Church and the state | the soldiers and their widows || The two sides in the Civil War.
:? What is "wringing their bread from the sweat of other men's faces"? | living off slave labour | baking bread for the army | stealing food from the poor | working hard in the fields || He names the injustice clearly before he calls for reconciliation.
:? What does he want after the victory? | reconciliation without revenge | severe punishment of the South | a new war against other nations | a longer period as president || "With malice toward none; with charity for all."
:? What does the metaphor "bind up the nation's wounds" do? | It turns the enemies into parts of the same body. | It asks for more doctors and nurses at the front. | It describes how the president was hurt himself. | It says that the war was only a small scratch. || If the nation is one body, revenge means hurting yourself.
:? Which device gives the last sentence its rhythm? | parallelism: "With … with … with …", "to … to … to …" | exaggeration: the numbers grow larger and larger | rhyme: every line in the passage ends with the same sound | irony: he says the opposite of what he means || The long sentence with many parallel parts sounds like a prayer.
:? Why did the moment make the speech so powerful? | The winner could have asked for revenge, but did not. | The loser had to accept whatever the North decided. | The audience did not know who was going to win. | The war had ended many years before the speech. || That is *kairos*: the same words a year earlier would have sounded weak.
`)
}, [[GREPT.hvilken, "1234"], [GREPT.sorter, "2345"], [GREPT.finn, "23"], [GREPT.par, "34"], [GREPT.alle, "5"]], `
12R Put these in chronological order. | The Declaration of Independence says that "all men are created equal". / Women in Seneca Falls add the words "and women". / Douglass asks what the Fourth of July means to a slave. / Lincoln speaks at Gettysburg about "a new birth of freedom". || 1776 → 1848 → 1852 → 1863. Each of them is a reply to the first.
45? Which sentence goes all the way from device to purpose? | By saying "your fathers", Douglass shuts himself out and forces the audience to see why. | Douglass uses the word "your" several times, and this is a rhetorical device. | Douglass was a great speaker, and the audience must have been very impressed by his words. | Douglass says "your fathers", which means the fathers of the audience. || Device ("your fathers"), effect (exclusion), purpose (to force them to see).
`, 2);
/* ---------- Kritisk lesing ---------- */
const VINKL = eksbank({ "loaded words": "the choice of words contains a judgement", "missing agent": "we are not told who did it", "selective facts": "true facts, but only those that support one side", "misleading figure": "the number is true, but gives the wrong impression", "anecdote as proof": "one story is made to stand for everybody", "false balance": "two sides are treated as equal, although the evidence is not" }, `
A mob of so-called activists invaded the square. | loaded words | "mob", "so-called" and "invaded" have already judged them
During the protest, a window was broken and several people were injured. | missing agent | by whom?
Crime has doubled! Last year there was one theft, and this year there were two. | misleading figure | "doubled" sounds dramatic when the numbers are tiny
My uncle smoked all his life and lived to be ninety-four. | anecdote as proof | one man says nothing about the risk
On our programme tonight: a professor who says that vaccines save lives, and a singer who says that they don't. | false balance | expert knowledge against a private opinion
The school has new computers, a new gym and a new roof. (The article does not mention that nine teachers have left.) | selective facts | true, but not the whole truth
Mistakes were made in connection with the bills. | missing agent | who made them?
The minister was forced to crawl back to parliament with yet another excuse. | loaded words | "crawl" and "excuse" show contempt
The average income in the village is two million a year, after a billionaire moved in. | misleading figure | the average hides that nobody else got richer
One refugee has started three companies, so integration works perfectly. | anecdote as proof | one success is not a pattern
The graph starts at 97, so an increase from 98 to 99 looks enormous. | misleading figure | the axis has been cut
Our bus company was on time on 212 days last year! | selective facts | and on the other 153?
In the debate, a climate researcher and a man with a blog were given ten minutes each. | false balance | equal time, but unequal knowledge
Jobs were lost, and families had to move. | missing agent | who decided to close the factory?
The courageous reform finally cleans up the mess. | loaded words | positive words can be loaded, too
`, { hva: "problem", spm: "What should a critical reader notice here?", sort: "Sort the examples by problem.", hint: "What do you *not* get to know? Which word has a feeling in it?" });
ferd({
  id: "e13-kritisk", kap: "Argue and write", navn: "Read against the grain", ikon: "?!", om: "Vinkling, tall som lurer, det som er utelatt, og motstridende versjoner av samme sak.", lang: true, andel: .45, rask: VINKL.rask,
  hint: "Who says this, to whom, and what is missing?",
  forklar: () => [
    { t: "Kritisk lesing er ikke å mistenke alt. Det er å stille **de samme spørsmålene til alle**, også til dem du er enig med.", f: bokser([["Hvem snakker?", "Hva vinner de på at jeg tror dem?", "bla"], ["Hvilke ord?", "Bytt ut de ladde ordene. Hva er igjen?", "oransje"], ["Hva mangler?", "Hvem får ikke uttale seg?", "rod"]]) },
    { t: "**Prøv byttet**: Skriv den samme setningen med motsatt vinkling. Fakta er like, bildet er et annet.", f: linjer([["A", ["mob", "rod"], ["invaded", "rod"], "the square."], ["A", ["crowd", "graa"], ["entered", "graa"], "the square."], [["Citizens", "gronn"], ["reclaimed", "gronn"], "the square."]]) },
    { t: "**Tall** kan være sanne og likevel lure deg. Spør: prosent *av hva*? Sammenlignet med *når*? Hvor starter aksen?", f: tab([["Påstand", "Spør"], ["<Crime has doubled!>", "Fra 1 til 2, eller fra 1000 til 2000?"], ["<On average …>", "Er det én som drar opp?"], ["<Four out of five>", "Fem personer?"]]) },
    { t: "**Bekreftelsesfellen** (<confirmation bias>): Vi sjekker det vi misliker, og deler det vi liker. Den vanskeligste teksten å lese kritisk er den som gir deg rett.", f: feilrett([["I knew it! Share.", "I like this. So I had better check it twice."]]) }
  ],
  tekster: tekster(`
# One Evening, Two Reports (invented)
**The Harbour Post:** Chaos in the town centre last night, as around two hundred youths blocked the main street for almost three hours. Shopkeepers had to lock their doors. "I feared for my customers," says the owner of a jewellery shop. Two windows were smashed. The police had to make four arrests before order was restored.

**The Student Voice:** Two hundred students sat down peacefully in Harbour Street yesterday to save the town's only youth club. They sang, handed out soup and cleared up after themselves. "Even the police took soup," says organiser Femi, 17. Four students were carried away. The council has still not explained why the club must close.
:? What are the two reports about? | the same event | two events in the same town | two events on different days | an event that never took place || Two hundred young people, the same street, four arrested.
:? Which information is found only in the first report? | Two windows were smashed. | Two hundred people took part. | Four people were arrested. | The police were present. || The Student Voice does not mention the windows.
:? What does The Harbour Post leave out? | why the young people were there | how long it had lasted | how many young people took part | what the shopkeepers felt || The reader is not told a word about the youth club.
:? Compare "had to make four arrests" and "were carried away". What do the words do? | They place the responsibility on different sides. | They show that different people were arrested. | They mean that nobody was really arrested. | They tell us how the police normally do their work. || "Had to" justifies the police, and "carried away" makes the students harmless.
:? Which conclusion is best supported when you have read both? | A mainly peaceful protest that also led to some damage | A riot in which the police lost control of the whole town | A concert that was stopped by angry shopkeepers | A protest that nobody in the town had noticed || Each report is probably true. Together they come closer to the whole.
:? Which question remains unanswered after both reports? | who smashed the windows | how many took part | why the students protested | how the shopkeeper felt || Neither says who did it. It might not have been one of the students.
# The Miracle School (invented)
When Northgate School banned mobile phones, exam results rose by 20 per cent in a single year! "We are the living proof," says the head teacher. More than thirty schools have already asked for advice.

*From the notes at the end of the report:* The figures are based on 41 students in one year group. The year before, the group had 62 students, and it included a class for newly arrived immigrants. This class has since been moved to another school. During the same year, the school hired three new teachers and introduced free breakfast.
:? What does the first paragraph claim? | The ban led to better results. | The ban was not popular. | The results went down by 20 per cent. | Thirty schools have banned breakfast. || The order of the facts suggests cause and effect.
:? Which change is the most serious problem for the comparison? | The two groups of students were not alike. | The head teacher was pleased with the result. | Other schools have shown an interest in it. | The report has notes at the end of the text. || A class that had just started to learn the language had been moved.
:F What else could explain the improvement? | three new teachers ; free breakfast ; different students | the number of schools that asked for advice ; the head teacher's opinion || Several things changed at the same time, so we cannot know which one had an effect.
:? How should the claim be formulated? | Results rose after the ban, but several other things changed as well. | The ban raised the results by exactly 20 per cent at every school. | The ban had no effect at all, and the school should be ashamed. | Results rise when schools have fewer students than they had before. || "After" is correct. "Because of" has not been shown.
:? Why are the notes at the end so important? | That is where the reservations are hidden. | That is where the opinions are to be found. | That is where the prettiest figures stand. | That is where the writer thanks the readers. || Headlines shout, and notes whisper. Read both.
# Everybody Is Leaving (invented column)
Everybody is leaving the countryside. I see it in my own street: three houses for sale. The baker has gone. The young people I speak to all say the same thing: there is nothing for us here.

And who can blame them? The government has never cared about people like us. They would rather build an opera house in the capital than a road where people actually live. Ask any ordinary person.

It was different when I was a boy. Doors were unlocked, neighbours helped each other, and nobody needed a phone to talk to a friend.
:? What is the evidence for "everybody is leaving"? | one street and some conversations | official statistics for the whole country | a survey among young people | interviews with the government || Three houses and a baker is an observation, not a pattern.
:? What does "people like us" and "ordinary person" do? | It creates a "we" against the elite in the capital. | It shows that the writer has checked the facts. | It gives us exact information about the readers. | It makes fun of those who live in the countryside. || This is a populist frame: the people against the elite.
:? What kind of choice is "an opera house … than a road"? | a false dilemma | an understatement | a precedent | a definition || The state can build both, or neither. Nothing shows that one takes the place of the other.
:? What is the problem with the last paragraph? | It is a memory coloured by nostalgia, not evidence. | It proves that phones have made people unfriendly. | It is about a different country from the one before. | It contradicts what the writer has said about the baker. || People often remember their childhood as better than it was.
:? What would a fair critic say? | The worry may be justified, but it needs figures. | The writer is old, so he must be completely wrong. | The text is well written, so it must be true. | Nobody should be allowed to print such texts. || An argument can be weak even if the conclusion happens to be right.
# Four Out of Five (invented advertisement and reply)
**Advertisement:** Four out of five dentists recommend MintaPro! Up to 90 per cent whiter teeth. Clinically tested. Because you deserve to smile.

**Reply from a consumer magazine:** We asked the company for documentation. Twenty dentists had been asked: "Which toothpastes would you recommend? Name as many as you like." Sixteen mentioned MintaPro, together with six or seven others. "Up to 90 per cent" was the best result for one single person. "Clinically tested" means that the product has been tested. It does not say what the test showed.
:? What does "up to 90 per cent" really tell us? | the best single result, not the normal one | the average result for everyone who took part | the lowest result that anyone can expect | the number of people who had whiter teeth || "Up to" includes everything from zero.
:? How is "four out of five dentists" misleading? | They recommended many other toothpastes as well. | They were not dentists, but actors with white coats. | They had never heard of the toothpaste before. | They said that the toothpaste was dangerous. || Sixteen of twenty is four out of five, but the question was open.
:? What is wrong with "clinically tested" as an argument? | It does not say what the result was. | It is a term that nobody understands. | It is only used about medicines. | It means that the test was never finished. || You can test something and find that it does not work.
:? Which appeal does "Because you deserve to smile" rely on? | pathos | logos | ethos | statistics || It flatters the reader and has nothing to do with the toothpaste.
:? Every single statement in the advertisement is true. What can we learn from this? | Truth is not enough; we must ask what a statement leaves out. | Advertisements are always lies and should be forbidden by law. | Dentists should not be allowed to recommend any products. | Consumer magazines are the only sources that we can trust. || The most effective way to mislead is often to select among truths.
# The Expert and the Neighbour (invented transcript)
**Host:** Is the water in Lake Ashby safe? With us tonight: Dr Nwosu, who has measured the water every week for eleven years, and Mr Tate, who has lived by the lake all his life.
**Dr Nwosu:** The level of bacteria has been too high since June. Children should not swim there now.
**Mr Tate:** I swam there yesterday. Look at me. My father swam there until he was eighty.
**Dr Nwosu:** I'm glad that you're well. But the risk isn't that everybody gets ill. It's that one in thirty does.
**Host:** So the experts disagree! It's up to you at home to decide.
:? What is wrong with the host's conclusion? | Only one of the two is an expert on the water. | Both of them have said exactly the same thing. | The viewers have not been told where the lake is. | Nobody can know anything about the quality of water. || This is false balance.
:? What kind of argument does Mr Tate use? | personal experience as proof | a comparison of several studies | an attack on Dr Nwosu's character | a definition of what "safe" means || One person who is not ill does not refute a risk of one in thirty.
:? How does Dr Nwosu respond? | politely, and with an explanation of what risk means | angrily, and with an attack on Mr Tate's father | uncertainly, and with an apology for the figures | briefly, and without responding to his argument at all || "I'm glad that you're well. But …" is a concession followed by a clarification.
:? How could the host have presented it more fairly? | by saying that they have different kinds of knowledge | by giving Mr Tate twice as much time as Dr Nwosu | by asking the viewers to vote on the level of bacteria | by leaving out both of them and showing a film || Mr Tate knows the lake's history. Dr Nwosu knows what is in the water.
:? "One in thirty" sounds small. When is it a large risk? | when hundreds of children swim there every day | when nobody has been near the lake since June | when Mr Tate goes for a swim on his own | when the water is measured only once a week || With 300 swimmers, about ten would become ill. Always turn a probability into people.
`)
}, [[VINKL.hvilken, "123"], [VINKL.sorter, "2345"], [VINKL.finn, "23"], [VINKL.alle, "45"], [VINKL.par, "34"]], `
12K Loaded or neutral? | Neutral: The protesters entered the building. ; The tax was raised. ; The minister changed her mind. | Loaded: The mob stormed the building. ; The tax hammer fell. ; The minister caved in. || The same event three times. The verbs do most of the work.
34? A headline says: "Nine out of ten shark attacks happen close to the beach." What is the simplest explanation? | That is where most people swim. | That is where most sharks live. | That is where the water is warmest. | That is where sharks are most angry. || Always ask: nine out of ten of what, compared with how many people?
45? What is confirmation bias? | We look for and believe what fits our own opinion. | We are afraid of asking questions in a very large group. | We always agree with the person who spoke last. | We believe that the majority must be wrong. || The best cure is to look actively for the best argument against yourself.
5F Which questions help you to discover what a text leaves out? | Who is affected but not quoted? ; What happened before the story begins? | Is the font easy to read? ; How many paragraphs are there? || Silence is also a choice. It is just harder to see.
5? You find a report that supports everything you believe. What is the most critical thing you can do? | read it as if an opponent had written it | share it before anyone can criticise it | print it and keep it in a safe place | read the summary and trust the rest || We are strict with our opponents and mild with our friends. Turn it around.
`, 3);
/* ---------- Essay på høyt nivå ---------- */
const KVAL = eksbank({ description: "says what is there", analysis: "says how it works", interpretation: "says what it means", evaluation: "says how good or convincing it is, with reasons" }, `
The poem has fourteen lines and is about a city. | description | what anyone can see
The short sentences slow the reader down, just as the snow slows the walkers. | analysis | links the form to an effect
The locked door can be read as an image of the marriage. | interpretation | gives the detail a meaning
The ending is less convincing, since nothing has prepared us for the change. | evaluation | a judgement with a reason
The film opens with a train that arrives at a station. | description | retells
By letting us see only his back, the camera keeps us from trusting him. | analysis | device and effect
The island is not only a place; it stands for everything they have refused to talk about. | interpretation | from the concrete to the abstract
The argument is strong where it uses examples, but weak where it relies on feelings. | evaluation | strengths and weaknesses
The speech lasts for nine minutes and mentions the word "we" forty times. | description | facts without an effect
The repeated "we" makes the listeners feel responsible before they have agreed to anything. | analysis | the effect of the repetition
Seen in this light, the silent brother is the only one who speaks the truth. | interpretation | a reading of the character
As satire it is brilliant; as a guide to politics it is dangerously simple. | evaluation | judges by two standards
`, { hva: "level", spm: "What does this sentence do?", sort: "Sort the sentences.", hint: "What is there? How does it work? What does it mean? How good is it?" });
ferd({
  id: "e13-essay", kap: "Argue and write", navn: "The critical essay", ikon: "A→B", om: "Fra beskrivelse til tolkning, sammenlignende essay og tekster du skriver selv.", lang: true, uprovd: true, rask: KVAL.rask,
  hint: "Have you said what it means, or only what is there?",
  forklar: () => [
    { t: "En kritisk tekst går gjennom **fire trinn**. De fleste stopper på det første.", f: bokser([["1 Description", "<The room has no windows.>", "graa"], ["2 Analysis", "<The lack of windows makes the scene feel airless.>", "bla"], ["3 Interpretation", "<The room mirrors her marriage.>", "lilla"], ["4 Evaluation", "<The image is effective because it is never explained.>", "gronn"]]) },
    { t: "En god **tese** på dette nivået har en spenning i seg. Ord som <although, not only, precisely because> tvinger deg til å si noe som ikke er opplagt.", f: feilrett([["The novel is about class.", "Although the novel pities the poor, it lets only the rich change."]]) },
    { t: "I en **sammenlignende** tekst skifter du mellom verkene i hvert avsnitt. Temaet bestemmer avsnittet, ikke verket.", f: tab([["Avsnitt", "Verk A", "Verk B"], ["fortelleren", "✓", "✓"], ["naturen", "✓", "✓"], ["slutten", "✓", "✓"]]) },
    { t: "**Sitater**: Klipp dem korte, og la dem gli inn i din egen setning. Tre ord du kommenterer, er bedre enn tre linjer du ikke kommenterer.", f: linjer([["Pip begins to see his hands as", ["\"a very indifferent pair\"", "bla", "kort sitat"], ", as if they", ["belonged to someone else", "gronn", "din kommentar"], "."]]) },
    { t: "Siste gjennomlesing: Stryk alle setninger som kunne stått i **et hvilket som helst** essay. Det som er igjen, er ditt." }
  ]
}, [[KVAL.hvilken, "123"], [KVAL.sorter, "12345"], [KVAL.finn, "123"], [KVAL.alle, "45"], [skrivbank(`
1 | Write a thesis statement with "although" about a novel, a film or a series that you know well. | It contains a tension or a contrast. ; It can be shown in the text. ; Somebody could disagree. | 15 | Although the series presents itself as a comedy, its jokes always appear when somebody is about to tell the truth.
1 | Rewrite this description as analysis (25 words or more): "The novel has short chapters." Say what effect the short chapters have. You may invent the novel. | I name the device. ; I describe the effect on the reader. ; I use a precise verb. | 20 | The short chapters break the story into fragments and leave the reader breathless, as if the narrator, too, were being chased from one hiding place to the next.
2 | Write a paragraph (60 words or more) that analyses this opening line: "The clocks in our house had all agreed to lie." Say what the line does and how. | I quote at least one word or phrase. ; I name a device. ; I say what the line makes us expect. | 50 | The opening line turns ordinary objects into conspirators. By personifying the clocks, which have "agreed to lie", the narrator suggests that something in the house is wrong and that everybody knows about it. The word "all" leaves no witness to trust. At the same time the tone is playful, so we do not know whether to smile or to be afraid. We expect a family with a secret, and a narrator who has learned to read signs.
2 | Write a comparative paragraph (60 words or more) on one aspect of two works you know: the narrator, the setting or the ending. | Both works appear in the paragraph. ; I use words such as "whereas" or "likewise". ; I explain what the difference means. | 50 | Both "The Man He Killed" and "Anthem for Doomed Youth" deal with soldiers who die without meaning, but they place us at different distances. Hardy lets us sit beside a soldier who stammers over his own excuse, whereas Owen lets us hear the battlefield from above, as a terrible church service. The first makes us think of one man, and the second of all of them. Together they show how war can be criticised both through a whisper and through a hymn.
3 | Write a paragraph (70 words or more) that reads a text in the light of its time. Use one historical fact and one quotation. | The historical fact is relevant and correct. ; The quotation is short and is commented on. ; I say what the connection means. | 60 | When Jane Eyre tells her employer that they stand "equal, – as we are", she claims something that the law of 1847 denied. A married woman could hardly own property, and a governess was neither a servant nor a member of the family. Jane therefore leaves the law aside and appeals to God, before whom rank does not count. The religious language is not a sign of modesty. It is the only court in which she can win.
3 | Write a critical evaluation (60 words or more) of an argument, an advertisement or an opinion piece you have read recently. | I give a short, fair summary of what it says. ; I mention at least one strength. ; I point out a weakness and explain it. | 50 | The article claims that young people have stopped reading, and supports this with figures on the sale of printed books. The figures are clear and come from a reliable source. However, the writer does not mention audiobooks, libraries or texts on screens, which means that we learn how much is bought and not how much is read. The worry may well be justified. The article simply has not shown it.
4 | Discuss in a well-structured text (110 words or more): "Should we still read books that contain racist language?" | The introduction gives the question a context. ; Both sides are taken seriously. ; I use a concrete work as an example. ; The conclusion says something new. | 90 | Few would ban "Adventures of Huckleberry Finn", but many hesitate to read it aloud. The hesitation is worth listening to. A word that is meant as satire on the page can hit a student in the third row as an ordinary insult. On the other hand, a school that removes every painful book leaves its students unprepared. Twain's novel shows how a kind boy can have cruel ideas, simply because everybody around him has them, and few lessons are more useful. The answer must lie in how we read. A teacher can explain, skip a word, and ask the class what the book takes for granted. We should not read such books because they are harmless. We should read them because they are not, and because it is better to meet them together than alone.
4 | Write an analysis (110 words or more) of how a speech, a film scene or a poem creates its effect. Use at least three technical terms. | I use at least three technical terms correctly. ; Each device is linked to an effect. ; The analysis leads to an interpretation. ; I vary the way my sentences begin. | 90 | In the last minute of the film, nobody says a word. A long take shows an old man who folds a tent, first the poles, then the canvas, and finally the ropes. The absence of music makes every small sound important, and the high angle makes him look like a child playing on an enormous floor. It would have been easy to add a close-up of his tears. Instead the director keeps the camera at a distance and leaves the grief to us. The tent can be read as a symbol of the summer they had, light enough to carry and impossible to keep. By refusing to explain, the scene trusts the audience, and that trust is what moves us. When the screen goes dark, we are still listening for the ropes.
5 | Write a critical essay (170 words or more): "A small country's culture cannot survive in a world that speaks English." Discuss. | The thesis is more nuanced than yes or no. ; I use at least two concrete examples. ; I answer the strongest counterargument. ; The conclusion widens the perspective. ; I have checked agreement, verb forms and commas. | 135 | Every generation believes that it is the last to speak properly. The fear that English will swallow small cultures is old, but it is not foolish. When children play, search and joke in English, their own language loses the rooms in which it used to live. Nevertheless, the claim is too simple. A culture does not survive by being protected from the world. It survives by being used. Norwegian musicians have borrowed rock and hip-hop and filled them with fjords, dialects and family quarrels. Welsh was nearly silenced by the schools, and today it is taught in them, because people demanded it. The strongest objection is that such victories cost money: a small market cannot pay for its own films and textbooks. That is true, and it is precisely why the question is political and not only cultural. A country that wants its language to live must be willing to pay for translators, teachers and stories. English, then, is not the enemy. The enemy is the thought that our own words are not worth the trouble. A language does not die when people learn another. It dies when they stop telling secrets in it.
5 | Write a comparative essay (170 words or more) on how two English-speaking countries have dealt with the same question, for example health, weapons, indigenous rights or language. | One question controls the whole text. ; Each paragraph treats both countries. ; I explain the differences historically. ; I avoid ranking the countries without giving reasons. ; I have checked agreement, verb forms and commas. | 135 | What does a country owe to those who were there first? Australia and New Zealand, two neighbours with the same monarch, have given different answers. The difference began with a piece of paper. In 1840 Māori chiefs and the British Crown signed a treaty at Waitangi. It was translated carelessly and broken again and again, but it existed. In Australia no such agreement was made, since the land was treated as if nobody owned it. For more than a century the results looked similar: both peoples lost land, language and health. The importance of the treaty became visible only when people began to protest. The Māori could point to a promise, whereas Aboriginal Australians first had to prove in court that they had owned anything at all. They won that case in 1992. It would be wrong to conclude that one country is good and the other bad. Both still struggle with inequality. What the comparison shows is that agreements matter, even when they are broken. A broken promise can be mended. Where no promise has been made, there is nothing to take hold of.
`), "12345"]], `
2R Put the levels in order, from the simplest to the most demanding. | The poem repeats the word "snow" five times. / The repetition covers the poem as snow covers a road. / The snow can be read as everything the family does not say. / The image is powerful, but it is explained too openly in the last line. || Description → analysis → interpretation → evaluation.
34? Which thesis has the most tension in it? | Precisely because the hero never complains, we begin to suspect that he is suffering. | The hero in the novel is suffering, and this is described in many of the chapters. | The novel is about a hero, and it was published in a year when many novels came out. | Heroes have always been important in literature, and they always will be. || "Precisely because" links two things that seem to contradict each other.
34? How is the quotation best integrated? | The narrator calls the town "a well-kept grave", an image that joins order and death. | The narrator says this about the town. "A well-kept grave." This is a quotation. | "A well-kept grave." (The narrator.) The town is described in the novel. | In the novel there is a quotation about the town, and the quotation is very interesting. || Short, inside your own sentence, and commented on straight away.
45? How should a comparative essay normally be organised? | by topic, with both works in each paragraph | first everything about one work, then the other | by date, with the oldest work in every paragraph | by length, with the shortest work at the end || Then the comparison happens all the time, and not only in the conclusion.
45Y Complete the critical paragraph. | At first glance the ending seems happy. [On closer inspection|In closest inspecting|By close inspect], however, the image of the closed window [undermines|undertakes|underlines] this impression, [suggesting that|suggested by|suggestion of] freedom has come too late. || "Undermine" = weaken from below. "Underline" would have meant the opposite: strengthen.
`, 2);
/* ---------- Kilder på høyt nivå ---------- */
const HKILD = eksbank({ "reliable for what happened": "close to the event, with no obvious reason to lie about this", "reliable for attitudes": "shows what somebody thought or wanted others to think", "secondary source": "someone who writes later and builds on other sources", "not usable without checking": "origin or purpose is unknown" }, `
A ship's log from 1840 that records the weather every day | reliable for what happened | routine notes without any reason to lie
A recruitment poster from 1915 | reliable for attitudes | shows how the state wanted people to feel
A history book on the Irish famine, published in 2005 | secondary source | written long afterwards and based on other sources
A picture without a date, a place or a photographer | not usable without checking | we do not know what it shows
The minutes of a council meeting, approved by those who were present | reliable for what happened | several people have confirmed them
A diary in which a plantation owner calls himself kind | reliable for attitudes | tells us how he saw himself, not how he was
A documentary in which historians discuss the Civil War | secondary source | later interpretations
A quotation on a mug: "Said by Lincoln" | not usable without checking | many famous quotations are false
A birth register from a church in Ohio | reliable for what happened | dates written down at the time
A newspaper cartoon that ridicules women who want to vote | reliable for attitudes | shows the prejudices of its time
A research article that summarises forty studies | secondary source | an overview built on others' work
A shared message: "A nurse told my cousin that …" | not usable without checking | nobody knows who said it
`, { hva: "use", spm: "How would you classify this source?", sort: "Sort the sources by what they can be used for.", hint: "When was it made, by whom, and what for?" });
const RAPV = feilbank(`
Rahman (2020) [argues|says it like|is meaning] that noise is a question of class. | verb
According to [Rahman (2020), noise|Rahman (2020) says noise|what Rahman (2020) he says noise] affects poor families most. | acc
As Lee (2015) [points out|points at|points up], light is also a kind of pollution. | verb
Hughes (2016) [concedes|contests|conceals] that the figures are old, but defends the conclusion. | verb2
In [her view|her meaning|her mean], the reform came too late. | verb
The author [claims|proves|knows] that the plan failed, but gives no evidence. | bevis
In 2010, Hughes [published|has published|have published] the first study of street lighting and sleep. | tid
[Whereas|Despite|Therefore] Rahman stresses noise, Lee is more concerned with light. | bind
Several studies [have shown|has shown|shows] that sleep improves memory. | tid
The study [is based on|is based of|bases itself in] interviews with sixty nurses. | acc
Oduya (2018) [refutes|refuses|refunds] the theory with new data from three countries. | verb2
As the title [suggests|supposes|suspects], the book is about loss. | verb
`, { verb: "Fixed ways of reporting: argues that, points out, in her view, as the title suggests.", acc: "After \"according to\" comes only the name, not \"says\". And a study is based on something.", verb2: "Concede = admit. Contest = dispute. Refute = prove wrong. Refuse = say no.", bevis: "\"Prove\" and \"know\" would say that the writer is right. \"Claim\" keeps a distance.", tid: "Simple past for a finished act, present perfect for research that is still valid (have + shown).", bind: "\"Whereas\" sets two views against each other in one sentence. \"Despite\" needs a noun, and \"therefore\" shows a consequence." }, "Is the writer reporting, admitting, claiming or disproving?");
ferd({
  id: "e13-kilder", kap: "Argue and write", navn: "Sources with integrity", ikon: "[1]", om: "Kildekritikk i historie, presise referater og kilder som snakker sammen.", rask: HKILD.rask,
  hint: "Reliable for what?",
  forklar: () => [
    { t: "Spør ikke «er kilden pålitelig?», men «pålitelig **til hva?**» En løgn fra 1915 er en ekte kilde til hva noen *ønsket* at folk skulle tro.", f: tab([["Kilde", "Svak på", "God på"], ["plakat, 1915", "hvordan krigen var", "hvordan staten lokket"], ["dagbok", "hele bildet", "én persons syn"]]) },
    { t: "**Følg sitatet hjem**. Kjente sitater vandrer og skifter eier. Finner du bare sitatet på bilder og sitatsider, bør du la det ligge.", f: linjer([[["quote on a mug", "rod"], "→", ["website", "oransje"], "→", ["book, page 116", "gronn", "her kan du stole på det"]]]) },
    { t: "**Verbet** du velger når du refererer, er en vurdering. <Shows> sier at du er enig. <Claims> sier at du ikke er sikker.", f: bokser([["Du går god for det", "<shows, demonstrates, points out>", "gronn"], ["Du refererer nøytralt", "<argues, writes, suggests>", "bla"], ["Du holder avstand", "<claims, alleges>", "oransje"]]) },
    { t: "**Syntese**: Lag en samtale mellom kildene. Hvem er enige? Om hva? Hvorfor er de uenige?", f: feilrett([["Lee writes about light. Rahman writes about noise.", "Lee and Rahman agree that cities harm sleep, but they disagree about the main cause."]]) },
    { t: "Vanlig feil: å bruke en kilde til mer enn den tåler. Seksti sykepleiere i én by kan si noe om dem, og *antyde* noe om andre." }
  ]
}, [[HKILD.hvilken, "123"], [HKILD.sorter, "12345"], [HKILD.finn, "12"], [HKILD.alle, "45"], [RAPV.fyll, "1234"], [RAPV.fyll3, "45"], [RAPV.velg, "345"]], `
23? A quotation is found on hundreds of websites, but always without a source. What do you do? | leave it out, or say that the origin is uncertain | use it, since so many websites cannot all be wrong | write "Anonymous" and use it as evidence | choose the website with the most visitors || A hundred copies of one mistake are still one source.
34? A slave owner writes in his diary: "My people are happy here." What can the diary be used for? | to show how slave owners justified themselves | to prove that the enslaved were happy | to show that there was no resistance | to find out what the enslaved really thought || We learn a great deal, but about the writer.
34? What is a "synthesis" of sources? | You combine several sources in order to say something new. | You put all the sources in a list at the very end of the text. | You quote one source as many times as possible. | You translate the sources into your own language. || Not one paragraph per source, but one paragraph per point.
45F You are writing about the Irish famine. How do you find voices that are missing from the official documents? | letters from emigrants ; songs and oral tradition | the minutes of the British cabinet ; reports from landlords || The poorest seldom wrote reports. Their voices must be looked for elsewhere.
45? Two historians use the same documents and reach different conclusions. What is the most likely reason? | They ask different questions and emphasise different things. | One of them must have forged some of the most important documents. | Documents from the past have no meaning in themselves. | Historians are not allowed to agree with each other. || History is not only facts but also interpretation. That does not mean that all interpretations are equally good.
45? What is "cherry-picking"? | using only the sources that support your view | using only the sources that are free of charge | using too many sources in a short text | using old sources instead of new ones || Always show the best evidence against yourself, too.
5? A study is cited as proof that "teenagers lack empathy". It was based on 24 students at one American university. What is the main problem? | The conclusion goes much further than the data. | American studies can never be used in Norway. | The students knew that they were in a study. | Empathy is a word that has no meaning. || Few participants, one place, and university students are not even typical teenagers.
5? You used an AI tool to find ideas and to improve your language. What is the honest thing to do? | say so, in the way your school requires | say nothing, since the ideas are now yours | list the tool as an expert among your sources | remove every sentence that sounds good || Openness lets the reader judge. The rules differ, so find out what applies where you are.
`, 3);
/* ---------- Selvvalgt emne ---------- */
const PROSJ = eksbank({ "research question": "what you want to find out", method: "how you will find it out", finding: "what you discovered", limitation: "what your material cannot tell us", implication: "what follows from it, and for whom" }, `
How do Scottish crime writers use the weather to create a mood? | research question | an open question about something limited
I compared the first ten pages of six novels. | method | what was done, and how much
In five of the six novels, it rains before the body is found. | finding | a result
Six novels are too few to say anything about the whole genre. | limitation | an honest reservation
Readers may have learned to expect a crime when the sky turns grey. | implication | what the result may mean
What do political speeches on climate have in common? | research question | an open question
I counted how often the word "we" appears and noted who is included. | method | a procedure
The word "we" shifts from the government to all of mankind when costs are mentioned. | finding | a pattern in the material
I have only read the speeches and do not know how the audience reacted. | limitation | what the material does not show
Listeners should ask who "we" are when a bill has to be paid. | implication | advice based on the result
Why did the Welsh language gain new speakers? | research question | asks for an explanation
I interviewed three teachers and read two reports. | method | sources and procedure
Bilingual schools are mentioned as the main reason in all the interviews. | finding | what the interviews showed
All three teachers work in the same town. | limitation | the selection is narrow
Other small languages may benefit from schools of the same kind. | implication | what others can learn
`, { hva: "part of the project", spm: "Which part of a project does this sentence belong to?", sort: "Sort the sentences by where they belong.", hint: "Is it a question, a procedure, a result, a reservation or a consequence?" });
ferd({
  id: "e13-prosjekt", kap: "Argue and write", navn: "Your in-depth project", ikon: "?→!", om: "Fordypning i et selvvalgt emne: spørsmål, metode, funn, forbehold og framføring.", uprovd: true, rask: PROSJ.rask,
  hint: "What did you ask, what did you do, and what can you really say?",
  forklar: () => [
    { t: "Et fordypningsprosjekt er mer enn en presentasjon *om* noe. Du skal **finne ut** noe, også når du bare bruker tekster.", f: linjer([[["about", "graa", "emne"], "Scottish crime novels"], [["how", "gronn", "spørsmål"], "do they use the weather to create a mood?"]]) },
    { t: "Fem deler går igjen i all forskning, fra skoleprosjekt til doktorgrad.", f: bokser([["Question", "Hva lurer jeg på?", "bla"], ["Method", "Hvordan finner jeg det ut?", "gronn"], ["Finding", "Hva fant jeg?", "lilla"], ["Limitation", "Hva kan jeg *ikke* si?", "rod"], ["Implication", "Hva så?", "oransje"]]) },
    { t: "**Forbehold** er ikke svakhet. De viser at du vet hvor langt materialet rekker.", f: feilrett([["This proves that all crime novels begin with rain.", "In the six novels I read, rain is a warning sign."]]) },
    { t: "Når du presenterer: begynn med **funnet**, ikke med innholdsfortegnelsen. Tilhørerne vil vite hvorfor de skal høre på.", f: feilrett([["Hi, I'm going to talk about crime novels, and first …", "In five of six Scottish crime novels, it rains before anybody dies. I wanted to know why."]]) }
  ]
}, [[PROSJ.hvilken, "123"], [PROSJ.sorter, "12345"], [PROSJ.alle, "45"], [PROSJ.finn, "12"], [PROSJ.par, "34"], [skrivbank(`
1 | Choose a topic from the English-speaking world and write a research question. Explain in one or two sentences why it is interesting. | The question is open and limited. ; I can find sources for it. ; I explain why it matters. | 25 | How do Irish songs describe emigration? It is interesting because the songs were written by ordinary people, whose voices are seldom found in the history books.
2 | Describe your method in a paragraph (45 words or more): which texts or sources, how many, and how you will study them. | I say which sources I will use and how many. ; I explain what I will look for. ; Someone else could do the same after me. | 38 | I will study eight emigrant songs from a printed collection, four about leaving and four about life in America. In each song I will note who is speaking, what is missed and what is blamed. Then I will compare the two groups. Finally I will check my interpretation against a history of Irish emigration.
3 | Write the opening of a presentation (50 words or more) that begins with your most surprising finding. | The finding comes first. ; I explain why I wondered about it. ; The audience is told what is coming. | 42 | Not one of the eight songs mentions hunger. The Great Famine killed about a million people, and the songs talk about mothers, hills and a girl called Kate. I wondered why. Today I will show you what the songs do say, and suggest that the silence is the loudest thing in them.
4 | Write about the limitations of a project (60 words or more). What can your material not tell us, and how could someone else continue? | I name at least two limitations. ; I explain what they mean for the conclusion. ; I suggest a next step. | 48 | My eight songs were all collected after 1900, half a century after the famine. They may therefore show how people wanted to remember, and not what they sang on the ships. Moreover, the collector chose the songs, and we do not know what he left out. My conclusion holds for this collection only. A next step would be to compare the songs with letters from the 1850s.
5 | Write a summary of a project for an academic audience (110 words or more): question, method, main finding, limitation and implication. | All five parts are included. ; The language is formal and precise. ; I do not claim more than I can show. ; The reader understands why it matters. | 90 | This project examines how Irish emigrant songs describe the reasons for leaving. Eight songs from a printed collection were analysed with regard to speaker, loss and blame. The main finding is that poverty and hunger are hardly mentioned, whereas landscape and family appear in every song. When somebody is blamed, it is the sea and not the landlord. Since the songs were collected after 1900, they cannot tell us with certainty what the emigrants themselves sang. They do, however, suggest what later generations preferred to remember. The result may be of interest to anyone who uses songs as historical sources. What a tradition leaves out can be as informative as what it keeps, and silence, too, has to be interpreted.
`), "12345"]], `
12R Put the parts of the project in order. | How do Irish songs describe emigration? / I analysed eight songs from a printed collection. / Hunger is hardly mentioned in any of them. / The songs were collected long after the famine. / What people leave out of their songs is also worth studying. || Question → method → finding → limitation → implication.
34? A listener asks: "But isn't your sample very small?" What is the best answer? | Yes, so I only draw conclusions about these texts. | No, eight is a large number of songs for a student. | That is not something I want to discuss today. | Maybe, but everyone knows that it is true anyway. || Admit the limitation and show that you have taken it into account.
45? What is the difference between "The songs show that people had forgotten the famine" and "The songs do not mention the famine"? | The first is an interpretation, the second an observation. | The first is an observation, the second an interpretation. | They say the same thing in different words. | The first is formal, and the second is slang. || People may have remembered it all too well. Keep observation and interpretation apart.
45Y Complete the abstract. | This project [examines|examinates|exams] how news reports describe strikes. Forty reports [were analysed|was analysed|have analysing]. The [findings|founds|finders] suggest that employers are quoted more often than workers. || "Examine" is the verb. "Finding" is the noun for something you have found out.
`, 2);
/* ---------- Lytting ---------- */
const LYTT = lytting(`
# Welcome to the last lecture of the term. I promised that I would answer the question I get every year: does literature make us better people? The short answer is no. Some terrible people have had excellent libraries. The longer answer is that literature gives us practice. When you read a novel, you spend ten hours inside a head that isn't yours. You don't have to agree with it. You just have to stay. I can't promise that this makes you kind. But I have never met a kind person who hadn't learned, somewhere, to stay in someone else's head for a while.
:? What question does the lecturer answer? | Does literature make us better people? | Which novel is the best one ever written? | Why do people have libraries at home? | How long does it take to read a novel? || "The question I get every year."
:? What is meant by "Some terrible people have had excellent libraries"? | Reading does not automatically make you good. | Bad people never read the books they own. | Libraries should be more careful with members. | Good books are often written by bad people. || A short, dry sentence that kills a comfortable idea.
:? What does literature give us, according to the lecture? | practice in understanding others | good manners and a rich vocabulary | the answers to difficult questions | a reason to agree with everybody || "You just have to stay."
:? How does the lecturer build up the answer? | first a clear no, then a more nuanced answer | first a story, then an apology to the students | first a definition, then a list of good novels | first a clear yes, then many exceptions || "The short answer … The longer answer …"
:? Why does the lecturer say, "I can't promise that this makes you kind"? | to be honest about how far the claim reaches | to warn the students against reading too much | to show that literature is a waste of time | to make the students ask for their money back || Such a reservation makes the main point more credible.
# Interviewer: Your grandfather was a coal miner in Wales, and you've just written a history of the mines. How do you avoid being sentimental? Historian: I don't always manage. My editor had a red pen that she only used for the word "proud". But seriously, I had two boxes. In one I put everything that people had told me, and in the other everything that was written down at the time. They hardly ever agreed. People remember the singing. The records remember the accidents. Interviewer: And which is true? Historian: Both. That's the annoying thing about it. They sang because of the accidents.
:? What is the historian's personal connection to the subject? | a grandfather who was a miner | a job in the mines when young | a mother who sang in a choir | an accident in the family || "Your grandfather was a coal miner in Wales."
:? What did the editor's red pen correct? | a word that showed too much emotion | dates that were not correct | names of people who had died | sentences that were too long to read || She used it only for the word "proud".
:? What was in the two boxes? | memories and written records | songs and photographs | letters from home and maps | old newspapers and new books || Oral sources in one, and documents from the time in the other.
:? Why did the two boxes hardly ever agree? | People and archives remember different things. | The people who were interviewed told nothing but lies. | The documents had been destroyed by water. | The historian had mixed up the two boxes. || "People remember the singing. The records remember the accidents."
:? What does the last sentence do? | It joins two truths that seemed to contradict each other. | It proves that the records are more reliable than people. | It shows that the miners did not care about the danger. | It changes the subject from the mines to the music. || The song was an answer to the danger. Both sources are needed to see it.
# I voted against this bridge. I say so now, because I have been asked to open it, and I think you should know what kind of man is holding the scissors. I thought it was too expensive. It was. I thought it would take longer than promised. It did. And I thought nobody would use it, and there I was wrong, as I could see this morning, when I couldn't get here on time because of the queue. So let me say something that politicians don't say often enough. Thank you for not listening to me.
:? What is the speaker about to do? | open a bridge | stop a project | cut a ribbon in a shop | apologise for an accident || He is "holding the scissors" at the opening.
:? On which point was he wrong? | whether people would use the bridge | how much the bridge would cost | how long it would take to build | where the bridge should be placed || The price was too high and it took too long. But people use it.
:? What is the irony in his being late? | He was delayed by people using the bridge he had voted against. | He had forgotten the scissors at home and had to go back for them. | He had never been late before in his whole political career. | He was the only one who had come by bicycle that morning. || The queue is living proof that he was mistaken.
:? How does he gain the audience's sympathy? | by admitting a mistake with humour | by promising to pay for the bridge | by blaming those who built the bridge | by telling them how clever he was || Self-irony and honesty build ethos.
:? What is unexpected about the last sentence? | He thanks them for ignoring his advice. | He thanks them for being on time. | He thanks them for voting for him. | He thanks them for not using the bridge. || Politicians normally thank people for their support.
# Good evening. Two views on tonight's question: should the United States have only one official language, English? First, Mr Barlow. Barlow: A country needs one common language, like a table needs a top. My great-grandparents came from Poland and learned English in the evenings. Nobody translated the forms for them. It was hard, and it made them Americans. Second, Ms Ortega. Ortega: I admire Mr Barlow's great-grandparents. I'd just like to point out that my family has spoken Spanish in New Mexico since before there was a United States. We didn't cross the border. The border crossed us. And nobody I know refuses to learn English. They're on a waiting list for the evening class.
:? What is Mr Barlow's main argument? | A common language holds the country together. | Polish ought to be an official language, too. | The forms are too difficult to understand. | Evening classes are too expensive for the state. || "A country needs one common language, like a table needs a top."
:? What kind of evidence does he use? | the experience of his own family | statistics from several states | a decision by the Supreme Court | a comparison with other countries || His great-grandparents from Poland.
:? What does "The border crossed us" mean? | The area became American while her family was living there. | The family was stopped by guards at the border one night. | The family moved back and forth between the two countries. | The border was moved after her family had left the area. || New Mexico became American after the war with Mexico, which ended in 1848.
:? How does Ms Ortega answer the claim that immigrants must learn English? | They want to, but there are not enough classes. | They do not need it, since everyone knows Spanish. | They have already learned it before they arrive. | They should learn Polish before they learn English. || "They're on a waiting list for the evening class."
:? How does Ms Ortega treat her opponent? | with respect, before she objects | with contempt from the very beginning | with silence and without looking at him | with exaggerated and ironic praise || "I admire Mr Barlow's great-grandparents. I'd just like to point out …"
:? What does Ms Ortega show about the word "immigrant"? | It does not fit everyone who speaks Spanish. | It is an insult that ought to be forbidden. | It is used only about people from Poland. | It means the same as the word "tourist". || Her family was there first. The premise of the debate is not quite right.
# My first job as an interpreter was at a hospital. A doctor said three sentences to an old man, and I translated them. The old man was quiet, and then he said a proverb from his village. Word for word it means: "The well does not complain about the bucket." I had two seconds. I could translate the words, and the doctor would think that he was confused. Or I could translate the meaning, and say: "He's not afraid." I said both. It took too long, and the doctor looked at her watch. But then she put her hand on his arm, and I thought: that's the job. It isn't words. It's getting the hand to the arm.
:? Where did the speaker work? | at a hospital | in a village | at a school | at a well || As an interpreter at a hospital.
:? What was the problem with the proverb? | A literal translation would be misunderstood. | The doctor already knew it from another patient. | The interpreter had never heard it before. | It was an insult to the doctor. || The doctor would think that he was confused.
:? What does the proverb mean here? | He accepts what is coming. | He is thirsty and wants water. | He wants to go back to his village. | He is dissatisfied with the hospital. || The interpreter explains it: "He's not afraid."
:? How did the interpreter solve it? | by giving both the words and the meaning | by translating only the words of the proverb | by leaving out what the old man had said | by asking the old man to say it again || "I said both. It took too long."
:? What does "getting the hand to the arm" stand for? | creating contact between people | showing where it hurts | teaching doctors to be faster | finding the right word at once || The translation succeeded when the doctor touched his arm.
# Let me be blunt. Every politician in this room will tell you that the climate matters to them, and I believe them. I'm sure that it matters to them in the same way that flossing matters to me. I think about it with great sincerity, usually the night before I see the dentist. What we need is not more sincerity. We have plenty. What we need is something boring: a number, a date and a name. How much, by when, and who loses their job if it doesn't happen. Give me that, and you can keep your sincerity for your memoirs.
:? What does the speaker compare the politicians' concern to? | caring about flossing just before the dentist | being afraid of dentists and all other doctors | writing memoirs after a long career | forgetting the date of a meeting || They mean it, but it does not lead to action.
:? What is the speaker's attitude to the politicians? | They mean well, but do too little. | They lie about everything they say. | They do not know what the climate is. | They have already done what is needed. || "I believe them" – and that is exactly the problem.
:? What does the speaker ask for? | concrete and binding goals | more emotional speeches | better dental care for everyone | a new book about the climate || "A number, a date and a name."
:? Why does the speaker call this "boring"? | to make a point: real action is unglamorous | to say that the subject is not important | to apologise for a long and dull speech | to make all of the politicians leave the room || Fine words get applause. A date and a name create responsibility.
:? What tone does the speech have? | sharp and humorous | mournful and gentle | neutral and academic | frightened and nervous || The comparison with flossing makes the criticism sting and amuse at once.
# I collect last sentences. Not the last words of famous people, they're usually invented. I mean the last sentences of ordinary conversations. "Text me when you get home." "There's soup in the fridge." "Don't forget your keys." I began after my brother died, because I couldn't remember ours. I went through my phone and found it. It said: "Did you feed the cat?" For a long time I was disappointed. I had wanted something bigger. Now I think that it's the best sentence anyone has ever written to me. It means: tomorrow will be just like today, and I count on you.
:? What does the speaker collect? | everyday goodbyes | the last words of kings | messages about cats | first lines from novels || "The last sentences of ordinary conversations."
:? Why did the speaker begin to collect them? | The speaker could not remember the last words to a brother. | The speaker wanted to write a book on famous last words. | The speaker had lost a phone with all the messages on it. | The speaker had been asked to do so by a museum. || "I began after my brother died, because I couldn't remember ours."
:? How has the view of the brother's sentence changed? | from disappointment to gratitude | from joy to bitterness | from great fear to mild curiosity | from pride to shame || At first it seemed too small. Now it is "the best sentence".
:? What does "Did you feed the cat?" come to mean? | trust in a shared everyday life | worry about an animal that is ill | criticism of a brother who forgets | a secret message about a journey || "Tomorrow will be just like today, and I count on you."
:? What do the examples of last sentences have in common? | They show care through practical things. | They are written by people who are dying. | They are all questions about food. | They are taken from well-known novels. || Text me, there's soup, don't forget your keys: love in work clothes.
`);
ferd({
  id: "e13-lytt", kap: "Argue and write", navn: "Listen like a critic", ikon: ")))", om: "Forelesninger, debatter og taler: følg resonnementet, og hør holdningen bak.",
  hint: "What is the claim, and what is only decoration?",
  forklar: () => [
    { t: "Når du lytter til en krevende tekst, lytter du på **tre nivåer** samtidig.", f: bokser([["Innhold", "Hva blir sagt?", "bla"], ["Oppbygning", "Påstand, eksempel eller innvending?", "gronn"], ["Holdning", "Hva mener taleren *egentlig*?", "lilla"]]) },
    { t: "Lytt etter **skiltene**: <but, still, in fact, what we need is>. Det er der resonnementet svinger.", f: linjer([["I believe them.", ["But", "rod", "nå svinger det"], "what we need is a number."]]) },
    { t: "Bruk **strategi etter formål**. Skal du referere, noterer du påstandene. Skal du vurdere, noterer du bevisene.", f: tab([["Formål", "Noter"], ["referere", "påstander i rekkefølge"], ["diskutere", "det du er uenig i, med ordene deres"], ["vurdere", "bevis, eksempler, hull"]]) },
    { t: "Vanlig feil: å henge fast ved et ord du ikke forstod. La det gå. Betydningen kommer ofte i neste setning." }
  ]
}, [[lyttOppg(LYTT)]], ``);
}
