/* Stjernereisen: engelsk, VG2 (Engelsk 1). Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-12.js. */
{
const TRINNET = 12;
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

/* ============================================================ WORDS ============================================================ */
const FAM = R(`
decide | decision | decisive | Her speech played a [decisive|decision|decidedly] role in the election.
rely | reliance/reliability | reliable | We need more [reliable|rely|reliably] data before we can conclude.
produce | production/productivity | productive | The most [productive|produce|production] hours are often in the morning.
benefit | benefit | beneficial | Exercise is [beneficial|benefit|beneficially] to both body and mind.
create | creation/creativity | creative | The [creation|create|creative] of new jobs takes time.
succeed | success | successful | The campaign was a great [success|succeed|successful].
grow | growth | growing | Economic [growth|grow|growing] slowed down last year.
lose | loss | lost | The [loss|lose|lost] of habitat threatens many species.
prove | proof | proven | There is no [proof|prove|proven] that the letter is genuine.
analyse | analysis | analytical | A close [analysis|analyse|analytical] of the poem reveals a pattern.
assume | assumption | assumed | The theory rests on a false [assumption|assume|assumed].
perceive | perception | perceptive | Public [perception|perceive|perceptive] of the problem has changed.
persuade | persuasion | persuasive | She wrote a [persuasive|persuasion|persuade] essay about voting rights.
exclude | exclusion | exclusive | High fees lead to the [exclusion|exclude|exclusively] of poorer students.
diversify | diversity | diverse | London has a very [diverse|diversity|diversify] population.
describe | description | descriptive | The [description|describe|descriptive] of the harbour fills two pages.
respond | response | responsive | The government's [response|respond|responsive] came too late.
vary | variation/variety | various | Prices [vary|variety|various] from shop to shop.
economise | economy | economic | The country went through an [economic|economy|economically] crisis.
influence | influence | influential | He is one of the most [influential|influence|influencing] writers of his time.
criticise | criticism | critical | The film received harsh [criticism|criticise|critic] from historians.
strengthen | strength | strong | Trade unions want to [strengthen|strength|strong] workers' rights.
apply | application | applicable | The rule is not [applicable|apply|application] to students under eighteen.
imply | implication | implicit | The [implications|implies|implicitly] of the study are serious.
hypothesise | hypothesis | hypothetical | This is a purely [hypothetical|hypothesis|hypothesise] question.
sustain | sustainability | sustainable | We must find a more [sustainable|sustain|sustainability] way of living.
simplify | simplicity | simple | The [simplicity|simplify|simply] of the design is its greatest strength.
contradict | contradiction | contradictory | The two witnesses gave [contradictory|contradiction|contradict] accounts.
`).map(([v, s, a, x]) => ({ v, s: s.split("/")[0], a, x, m: /\[([^\]]+)\]/.exec(x)[1].split("|") }));
const famLos = x => [`~Familien: <${x.v}> (verb), <${x.s}> (substantiv), <${x.a}> (adjektiv).`, `~<${x.x.replace(/\[([^|]+)[^\]]*\]/, "$1")}>`];
const NOMI = R(`
Prices rose sharply. This worried many families. | The sharp rise in prices worried many families.
The company failed because it was badly led. | The failure of the company was due to poor leadership.
Scientists discovered the virus in 1983. This changed medicine. | The discovery of the virus in 1983 changed medicine.
People reacted quickly. That saved many lives. | The quick reaction saved many lives.
The population is growing. This puts pressure on the schools. | Population growth puts pressure on the schools.
The two countries disagreed, and the meeting ended. | Disagreement between the two countries ended the meeting.
The town developed fast. It surprised everybody. | The fast development of the town surprised everybody.
Workers refused to give in. This led to better laws. | The workers' refusal to give in led to better laws.
They destroyed the forest. It had serious consequences. | The destruction of the forest had serious consequences.
The minister resigned. Nobody had expected it. | The minister's resignation was unexpected.
`);
ferd({
  id: "e12-ordforrad", kap: "Words", navn: "Word families", ikon: "-tion", om: "Lag substantiv, verb og adjektiv av samme rot, og skriv tettere.", rask: r => { const x = r.av(FAM); return { q: en(`Noun: to ${x.v} → …`), svar: x.s, feil: [x.a, ...andre(r, FAM.map(y => y.s), [x.s, x.a, x.v], 1)] }; },
  hint: "Look at the endings and at the words around them. What word class do you need?",
  forklar: () => [
    { t: "Når du lærer ett ord, kan du få **tre til på kjøpet**: verb, substantiv, adjektiv og adverb kommer ofte av samme rot.", f: tab([["Verb", "<decide>", "<rely>"], ["Substantiv", "<decision>", "<reliance>"], ["Adjektiv", "<decisive>", "<reliable>"], ["Adverb", "<decisively>", "<reliably>"]]) },
    { t: "**Endelsen** avslører ordklassen. Se etter mønstrene.", f: bokser([["<-tion, -ment, -ness, -ity, -ance>", "substantiv: <creation, movement, darkness, diversity, reliance>", "bla"], ["<-ive, -ful, -ous, -able, -al>", "adjektiv: <decisive, harmful, famous, reliable, political>", "gronn"], ["<-ise, -ify, -en>", "verb: <criticise, simplify, strengthen>", "oransje"]]) },
    { t: "Fagtekster gjør ofte verb om til substantiv. Det kalles **nominalisering**. Da kan en hel hendelse bli subjekt i neste setning.", f: linjer([[["Prices rose.", "bla"], "This worried people."], [["The rise in prices", "gronn", "hendelsen er blitt en ting"], "worried people."]]) },
    { t: "Men for mye av det gir tung tekst. Når ingen lenger *gjør* noe i setningene dine, bør du ta verbet tilbake.", f: feilrett([["The carrying out of an examination of the figures was undertaken by us.", "We examined the figures."]]) }
  ]
}, [
  [(r, n) => { const x = r.av(vindu(FAM, n)); return FY("Choose the right form of the word.", x.x, famLos(x), { hint: `The word family of "${x.v}". What word class fits here?` }); }, "12345"],
  [(r, n) => { const l = r.trekk(vindu(FAM, n).filter(x => x.v !== x.s), 4); return PA("Match the verb with the noun.", l.map(x => [x.v, x.s]), l.map(x => famLos(x)[0]), { hint: "The beginning of the words is usually the same." }); }, "123"],
  [(r, n) => { const x = r.av(vindu(FAM, n).filter(x => x.v !== x.s)); return TE(`Write the noun that belongs to the verb "${x.v}". (Not a word for a person.)`, x.v === "rely" ? ["reliance", "reliability"] : x.v === "create" ? ["creation", "creativity"] : x.v === "simplify" ? ["simplicity", "simplification"] : x.v === "diversify" ? ["diversity", "diversification"] : x.v === "criticise" ? ["criticism", "critique"] : x.v === "succeed" ? ["success", "succession"] : x.v === "sustain" ? ["sustainability", "sustenance"] : x.v === "apply" ? ["application", "applicability"] : x.v === "exclude" ? ["exclusion", "exclusivity"] : x.v === "respond" ? ["response", "responsiveness"] : x.v === "produce" ? ["production", "productivity", "product", "produce"] : x.v === "vary" ? ["variation", "variety"] : x.v === "assume" ? ["assumption"] : x.s, famLos(x), { hint: `It begins with "${x.s.slice(0, 3)}" and has ${x.s.length} letters.` }); }, "2345"],
  [(r, n) => { const l = vindu(FAM, n), x = r.av(l), k = r.av([["noun", x.s], ["adjective", x.a], ["verb", x.v]].filter(q => q[0] === "adjective" || x.v !== x.s && !(q[0] === "noun" && /^(grow|produce)$/.test(x.v)) && !(q[0] === "verb" && /^(grow|lose|prove|assume)$/.test(x.v)))); const w = { noun: [x.a, x.v], adjective: [x.s, x.v], verb: [x.s, x.a] }[k[0]]; return V(`Which of these is ${k[0] === "adjective" ? "an" : "a"} **${k[0]}**?`, k[1], [...new Set(w)].filter(y => y !== k[1]), famLos(x), { hint: "Look at the ending of the word." }); }, "12"],
  [(r, n) => { const l = r.trekk(NOMI, 4); return PA("Match each pair of ideas with the version that uses a noun instead.", l, "The verb has become a noun, so the event can be the subject of the sentence.", { hint: "Look for a noun from the same family as the verb." }); }, "45"],
  [(r, n) => { const l = r.trekk(vindu(FAM, n), 3); return FY("Choose the right forms.", l.map(x => x.x).join("\n"), l.map(x => famLos(x)[0]), { hint: "Decide on the word class first." }); }, "345"]
], `
12K Sort by word class. | Noun: movement ; kindness ; equality | Adjective: harmful ; famous ; reliable || "-ment", "-ness" and "-ity" make nouns. "-ful", "-ous" and "-able" make adjectives.
23K Sort by word class. | Verb: widen ; simplify ; criticise | Noun: width ; simplicity ; criticism || "-en", "-ify" and "-ise" make verbs.
3m Find the word that has the wrong form. | The [importancy] of clean water cannot be overestimated. || The noun is "importance". Not every word can take every ending.
4m Find the word that has the wrong form. | Her argument's main weakness is that it ignores history, although the [describement] of the war is excellent. || "Describement" does not exist. The noun is "description".
4W Turn the verb into a noun: begin with "The". | The company decided to close the factory. It shocked the town. | The company's decision to close the factory shocked the town. / The decision to close the factory shocked the town. || "Decide" becomes "decision", and two sentences become one. >> The decision to …
5? Which version is best in an essay that should be easy to read? | We compared the two novels and found three differences. | A comparison of the two novels was made, resulting in the finding of three differences. | The making of a comparison between the novels led to findings of differences. | Comparison was undertaken with regard to the novels and differences. || Nominalisation is useful only when it makes the text shorter or connects ideas.
5F Which sentences use nominalisation in a good way? | The invention of the printing press changed Europe. ; This refusal had consequences for the whole region. | The doing of homework is something that is done by many. ; There was a happening of an accident on the road. || In the good ones, the noun sums up an event that the sentence then says something about.
`, 2);
/* ---------- Nyanser ---------- */
const LADN = R(`
slim | thin | skinny | body shape
determined | persistent | stubborn | not giving up
eager to learn | curious | nosy | wanting to know
leader | ruler | tyrant | a person with power
thrifty | careful with money | stingy | spending little
youthful | young | childish | being like a young person
bold | risk-taking | reckless | not being held back by fear
honest | direct | tactless | saying what you think
fragrance | smell | stench | what you notice with your nose
home | house | shack | a building where people live
challenge | difficulty | nightmare | something hard
unique | unusual | weird | not like others
good value | inexpensive | cheap and nasty | costing little
gathering | crowd | mob | many people together
easy-going | slow-paced | lazy | not in a hurry
`).map(([p, n, m, d]) => ({ p, n, m, d }));
const HEDGE = feilbank(`
The results [suggest|prove once and for all] that sleep affects memory. | en
Poverty [is one of several causes|is the only cause] of crime, according to the report. | en
This [may|must certainly] explain why the numbers fell, but other factors are possible. | mulig
[Many|All] teenagers use social media every day, but there are exceptions. | alle
The novel [can be read as|is nothing but] a criticism of the class system. | tolk
It [appears|is a fact] that the author changed her mind, although we have no letters from this period. | mulig
The new law [is likely to|will without any doubt] increase prices, economists believe. | mulig
Immigrants [tend to|always] settle in cities, although some choose the countryside. | alle
The survey [indicates|guarantees] that support is falling. | en
[In some cases|In every single case], early treatment helps, while other patients do not respond. | alle
The ending [seems to|must obviously] suggest that she forgives him, but the text never says so. | tolk
The project was [partly|completely] successful: two of the three goals were reached. | alle
`, { en: "One study can support a claim, but it cannot settle the question for ever.", mulig: "When other explanations are possible, use a hedge: may, appears, is likely to.", alle: "If there are exceptions, avoid words such as all, always and completely.", tolk: "An interpretation is not a fact. Show that it is your reading." }, "How sure can the writer be? Read the whole sentence.", { sp: "Choose the wording that fits what we actually know.", sp3: "Choose the wording that fits what we actually know.", spf: "Which sentences do **not** claim more than the writer can know?" });
ferd({
  id: "e12-nyanser", kap: "Words", navn: "Connotation and caution", ikon: "± ", om: "Positivt eller negativt ladd, sikkert eller forsiktig: finn riktig styrke.", rask: r => { const x = r.av(LADN); return { q: en(`Negative word for "${x.p}"`), svar: x.m, feil: andre(r, LADN.map(y => y.m), x.m, 3) }; },
  hint: "Would you be pleased if somebody used this word about you?",
  forklar: () => [
    { t: "Ord har to slags betydning. **Denotasjon** er det ordet peker på. **Konnotasjon** er følelsen det drar med seg.", f: tab([["Positivt", "Nøytralt", "Negativt"], ["<slim>", "<thin>", "<skinny>"], ["<determined>", "<persistent>", "<stubborn>"], ["<gathering>", "<crowd>", "<mob>"]]) },
    { t: "Derfor kan to journalister beskrive samme person riktig og likevel gi ulikt bilde.", f: feilrett([["The stubborn minister refused to listen.", "The determined minister stood by the decision."]]) },
    { t: "I fagtekster må du også dosere **hvor sikker** du er. Det kalles <hedging>.", f: bokser([["Svært sikkert", "<The figures show …>", "gronn"], ["Ganske sikkert", "<This is likely to …>", "bla"], ["Mulig", "<This may / could / appears to …>", "oransje"], ["Bare et inntrykk", "<It could be argued that …>", "lilla"]]) },
    { t: "Vanlig feil: å bruke tre forbehold på en gang. Ett er nok. <It might possibly perhaps be …> høres redd ut, ikke presist." }
  ]
}, [
  [(r, n) => { const x = r.av(vindu(LADN, n, 10)); return V(`Which word sounds most **negative**? (All of them can describe ${x.d}.)`, x.m, [x.p, x.n], [`Positive: ${x.p}. Neutral: ${x.n}. Negative: ${x.m}.`]); }, "12"],
  [(r, n) => { const x = r.av(vindu(LADN, n, 10)); return V(`Which word sounds most **positive**? (All of them can describe ${x.d}.)`, x.p, [x.m, x.n], [`Positive: ${x.p}. Neutral: ${x.n}. Negative: ${x.m}.`]); }, "12"],
  [(r, n) => { const x = r.av(vindu(LADN, n, 10)); return RE(`Order the words from the most positive to the most negative. (${stor(x.d)})`, [x.p, x.n, x.m], [`${x.p} → ${x.n} → ${x.m}`]); }, "23"],
  [(r, n) => { const l = r.trekk(vindu(LADN, n, 10), 5); return PA("Match each positive word with its negative twin.", l.map(x => [x.p, x.m]), l.map(x => `${stor(x.p)} – ${x.m}: ${x.d}.`), { hint: "They describe the same thing, seen by a friend and by an enemy." }); }, "234"],
  [(r, n) => { const l = r.trekk(LADN, 3); return SO("Sort the words by connotation.", ["Positive", "Neutral", "Negative"], l.flatMap(x => [[x.p, 0], [x.n, 1], [x.m, 2]]), l.map(x => `${x.p} – ${x.n} – ${x.m}`)); }, "345"],
  [HEDGE.fyll, "345"], [HEDGE.fyll3, "45"], [HEDGE.flere, "5"]
], `
12? "He is economical with the truth." What does this polite phrase mean? | He does not tell the whole truth. | He speaks very little about money. | He always chooses honest friends. | He pays well for information. || It is a euphemism: a mild expression for something unpleasant.
23P Match the euphemism with what it really means. | let somebody go = dismiss somebody from a job ; pass away = die ; between jobs = unemployed ; senior citizen = old person || Euphemisms can be considerate, but they can also hide something.
34? Two newspapers write about the same tax plan. A: "tax reform". B: "tax raid". What does B want us to feel? | that the government is stealing from people | that the plan is well thought through | that the plan is mostly about the police | that nobody will notice the change before the next election || A raid is a sudden attack. "Reform" suggests improvement.
34F Which words show that the writer keeps a distance to a claim? | allegedly ; so-called ; claims | clearly ; demonstrates ; undoubtedly || "Allegedly" and "claims" mean that others have said it, and the writer does not vouch for it.
45R Order the sentences from the most certain to the least certain. | The diet causes weight loss. / The diet probably causes weight loss. / The diet may cause weight loss. / It is unlikely that the diet causes weight loss. || "Probably" is stronger than "may".
45? What is the difference between "childlike" and "childish"? | "Childlike" is often positive, "childish" is negative. | "Childlike" is negative, "childish" is positive. | They mean the same and can always replace each other. | "Childlike" is about children, "childish" is about animals. || Childlike wonder is charming. Childish behaviour is immature.
5W Make the claim more careful by adding one word. | The film is a criticism of consumer society. | The film is perhaps a criticism of consumer society. / The film is possibly a criticism of consumer society. / The film is probably a criticism of consumer society. / Perhaps the film is a criticism of consumer society. / Maybe the film is a criticism of consumer society. / The film is maybe a criticism of consumer society. / Possibly the film is a criticism of consumer society. / Arguably, the film is a criticism of consumer society. / Arguably the film is a criticism of consumer society. / The film may be a criticism of consumer society. / The film could be a criticism of consumer society. / The film might be a criticism of consumer society. / The film is arguably a criticism of consumer society. / The film is partly a criticism of consumer society. || For instance: "The film is arguably a criticism of consumer society." "Arguably" means that one can argue for it. >> perhaps, probably, arguably …
`, 2);
/* ---------- Fagspråk ---------- */
const FAGORD = { Economics: ordbank(`
inflation | a general rise in prices over time | inflasjon | Because of high [inflation|imitation|invasion], the same basket of food costs more this year.
demand | how much of something people want to buy | etterspørsel | When [demand|command|remand] rises and supply stays the same, prices go up.
supply | how much of something is available for sale | tilbud | A bad harvest reduced the [supply|supper|reply] of coffee.
revenue | all the money a business or a state takes in | inntekter | The company's [revenue|revenge|review] grew, but so did its costs.
interest rate | the price you pay for borrowing money, in per cent | rente | When the [interest rate|interest group|exchange student] rises, loans become more expensive.
recession | a period when the economy shrinks | nedgangstid | Unemployment rose during the [recession|recreation|procession].
tariff | a tax on goods from another country | toll | The government put a [tariff|traffic|tartan] on imported steel.
`), Science: ordbank(`
hypothesis | an idea that can be tested | hypotese | The team tested the [hypothesis|hypocrisy|hospital] in three experiments.
variable | something that can change in an experiment | variabel | Temperature was the only [variable|vegetable|valuable] they changed.
species | a group of living things that can breed with each other | art | More than a thousand [species|spices|speeches] of bats are known.
control group | the group that does not get the treatment, for comparison | kontrollgruppe | The [control group|remote control|target group] was given a pill without any effect.
emission | gas or other substances sent out into the air | utslipp | The town has cut its [emissions|missions|omissions] by half.
sample | a small part that stands for the whole | utvalg, prøve | The [sample|simple|sampler] was too small to give a reliable result.
cell | the smallest unit of a living thing | celle | Every [cell|sell|shell] in the body contains DNA.
`), Law: ordbank(`
defendant | the person accused in court | tiltalt | The [defendant|descendant|detective] said that he was not guilty.
witness | a person who has seen something and tells the court | vitne | A [witness|wellness|weakness] had seen the car leave at midnight.
jury | a group of citizens who decide whether somebody is guilty | lagrette | The [jury|jewel|injury] could not agree on a verdict.
verdict | the decision: guilty or not guilty | kjennelse om skyld | The [verdict|verb|edict] was read aloud in a silent courtroom.
sentence | the punishment decided by the court | straff, dom | She was given a [sentence|sensation|silence] of two years.
appeal | a request to a higher court to look at the case again | anke | The lawyers will make an [appeal|apple|appearance] against the decision.
evidence | facts and objects that help to show what happened | bevis | There was not enough [evidence|audience|influence] to convict him.
`) }, FAGN = Object.keys(FAGORD), ALLF = FAGN.flatMap(f => FAGORD[f].O.map(x => ({ ...x, f })));
const fagB = k => (r, n) => { const f = r.av(FAGN), o = FAGORD[f][k](r, n); return { ...o, sp: `{en:(${f})} ${o.sp}` }; };
ferd({
  id: "e12-fagsprak", kap: "Words", navn: "The language of the subjects", ikon: "§ %", om: "Økonomi, naturvitenskap og jus på engelsk: ordene du trenger for å lese fagtekster.", rask: r => { const x = r.av(ALLF); return { q: en(stor(x.d)), svar: x.o, feil: andre(r, ALLF.filter(y => y.f === x.f).map(y => y.o), x.o, 3) }; },
  hint: "Which subject are you in? The same word can mean different things.",
  forklar: () => [
    { t: "Fagord er **presise**. I dagligtale kan <theory> bety «gjetning». I vitenskapen er det en godt prøvd forklaring.", f: tab([["Ord", "Hverdag", "Fag"], ["<theory>", "en gjetning", "en godt prøvd forklaring"], ["<sentence>", "en setning", "en straff (jus)"], ["<interest>", "interesse", "rente (økonomi)"], ["<significant>", "viktig", "neppe tilfeldig (statistikk)"]]) },
    { t: "Mange fagord har **latinske eller greske** deler. Kan du delene, kan du gjette ordet.", f: linjer([[["hypo", "bla", "under"], ["thesis", "gronn", "påstand"], "= hypothesis"], [["uni", "bla", "én"], ["lateral", "gronn", "side"], "= unilateral"], [["bio", "bla", "liv"], ["logy", "gronn", "læren om"], "= biology"]]) },
    { t: "Vær varsom med **falske venner** i fagspråket: <eventually> er «til slutt», <actual> er «faktisk», og <billion> er en **milliard**, ikke en billion!", f: tab([["Engelsk", "Norsk", "Tall"], ["<million>", "million", "10⁶"], ["<billion>", "milliard", "10⁹"], ["<trillion>", "billion", "10¹²"]]) },
    { t: "Når du forklarer et fagord i egen tekst, kan du bruke **innskutt forklaring**: <Inflation, a general rise in prices, hit the poorest hardest.>" }
  ]
}, [[fagB("defOrd"), "12"], [fagB("ordDef"), "234"], [fagB("hull"), "123"], [fagB("noPar"), "12"], [fagB("skriv"), "345"],
  [(r, n) => { const k = r.trekk(FAGN, n > 3 ? 3 : 2), l = k.flatMap((f, i) => r.trekk(FAGORD[f].O, n > 3 ? 2 : 3).map(x => [x.o, i])); return SO("Which subject do the words belong to?", k, l, l.map(([w]) => FAGORD[ALLF.find(x => x.o === w).f].los(ALLF.find(x => x.o === w))[0])); }, "2345"],
  [(r, n) => { const l = r.trekk(ALLF, 3); return FY("Fill in the technical terms.", l.map(x => x.s).join("\n"), l.map(x => `~<${x.o}>: ${x.no}`)); }, "45"]
], `
23? A Norwegian newspaper writes «fem milliarder kroner». How do you say it in English? | five billion kroner | five milliard kroner | five million kroner | five trillion kroner || «Milliard» = billion. «Billion» = trillion.
34? "The difference was statistically significant." What does it mean? | It is unlikely that the difference is due to chance. | The difference was very large and important for everyone. | The difference was too small to be measured. | Everybody agreed that the difference mattered. || "Significant" is a technical term here. A small difference can also be significant.
34P Match the word parts with their meanings. | bio- = life ; geo- = earth ; inter- = between ; sub- = under || Biology, geography, international, submarine.
34P Match the word parts with their meanings. | multi- = many ; mono- = one ; anti- = against ; pre- = before || Multicultural, monologue, antibody, prehistoric.
45? In which sentence does "sentence" have a legal meaning? | The sentence was reduced to eight months. | The sentence has no verb in it. | Read the sentence aloud once more. | Her longest sentence filled half a page. || Here "sentence" means punishment.
45? In which sentence does "interest" belong to economics? | The bank charges four per cent interest. | She has a great interest in birds. | It is in your own interest to be honest with me. | The story began to interest me. || Interest is what it costs to borrow money.
45? Which sentence explains the technical term in the most elegant way? | A placebo, a pill without any active substance, was given to half the group. | A placebo was given. A placebo is a pill. It has no active substance in it. | Half the group was given a placebo, and I will explain what that is later. | They got a placebo, which, you know, is like a pill that isn't real or something. || The explanation stands between commas right after the word.
5F Which sentences mix up two technical terms? | The judge gave the witness ten years in prison. ; The verdict was three years behind bars. | The jury found the defendant guilty. ; The defendant will appeal against the sentence. || It is the defendant who is punished, not the witness, and the number of years is the sentence, not the verdict.
`, 3);
/* ---------- Kollokasjoner ---------- */
const KOLL = feilbank(`
The company [made|did] a huge profit last year. | make
We need to [do|make] more research on this topic. | do
She [took|made] part in the debate. | fast
The two sides [reached|arrived] an agreement at midnight. | fast
The report [draws|pulls] attention to a serious problem. | fast
He [gave|held] a speech at the opening ceremony. | speech
The new law will [come|step] into force in January. | fast
Critics have [raised|lifted] questions about the method. | fast
The storm [caused|made] severe damage to the harbour. | fast
It is important to [pay|give] attention to the details. | fast
The novel [bears|carries] a strong resemblance to an older story. | fast
The study [sheds|throws out] light on how children learn. | fast
There is a [strong|heavy] argument for changing the rules. | adj
They had to pay a [heavy|strong] fine. | adj
She has a [thorough|deep-going] knowledge of Irish history. | adj
There is a [wide|broad-minded] range of opinions on this matter. | adj
The two countries have [close|near] ties. | adj
`, { make: "Make is used about results: make a profit, make a decision, make progress.", do: "Do is used about work: do research, do business, do damage.", fast: "This is a fixed phrase. Learn the verb and the noun together.", speech: "In English you give, make or deliver a speech. You do not hold it, as in Norwegian.", adj: "Some adjectives and nouns belong together. Look them up as pairs." }, "Which word have you seen together with the noun?", { sp: "Choose the word that English speakers normally use here.", sp3: "Choose the words that English speakers normally use here." });
const PREP = feilbank(`
There has been an increase [in|of] the number of visitors this year. | in
The reason [for|to] the delay is still unknown. | for
The solution [to|on] the problem was surprisingly simple. | to
She is responsible [for|of] the budget. | for
The country is dependent [on|of] oil. | on
There is a great need [for|of] more nurses. | for
The effect of screens [on|for] sleep has been widely discussed. | on
His attitude [to|for] money changed over the years. | to
The town is known [for|as] its wooden houses. | for
They are capable [of|to] much more. | of
The difference [between|on] the two novels is the narrator. | between
She has a talent [for|in] languages. | for
The book consists [of|by] three parts. | of
The film is based [on|at] a true story. | on
Many students were critical [of|to] the new rules. | of
The discussion resulted [in|to] a new law. | in
`, { in: "Increase, rise, fall and result (as a verb) take in: an increase in prices, result in a law.", for: "Learn these with for: reason for, responsible for, need for, known for, a talent for.", to: "Learn these with to: solution to, answer to, attitude to, key to.", on: "Learn these with on: dependent on, effect on, based on.", of: "Learn these with of: capable of, consist of, critical of, afraid of.", between: "With two things, use between: the difference between A and B." }, "~Ikke oversett den norske preposisjonen. Hvilken har du sett sammen med ordet før?", { sp: "Choose the right preposition.", sp3: "Choose the right prepositions." });
const KOLR = R(`
____ a profit | make | do | hold
____ research | do | make | take
____ attention | pay | give out | make
____ a speech | give | hold | say
____ an agreement | reach | arrive | come
____ damage | cause | make | give
____ a conclusion | draw | pull | take
____ a crime | commit | make | perform
____ part in a debate | take | make | have
____ progress | make | do | take
____ awareness | raise | lift | make
____ rain | heavy | strong | hard
____ wind | strong | hard | big
responsible ____ | for | of | on
dependent ____ | on | of | from
an increase ____ prices | in | on | at
the solution ____ the problem | to | on | at
the reason ____ the delay | for | to | on
capable ____ | of | to | for
based ____ a true story | on | at | by
consist ____ three parts | of | by | for
critical ____ the plan | of | against | on
known ____ its bridges | for | of | by
the effect ____ sleep | on | at | with
`);
ferd({
  id: "e12-kollokasjon", kap: "Words", navn: "Words that belong together", ikon: "A+B", om: "Kollokasjoner og preposisjoner: heter det make eller do, in eller of?", rask: r => { const x = r.av(KOLR); return { q: en(x[0]), svar: x[1], feil: x.slice(2) }; },
  hint: "Try both and listen: which one have you met before?",
  forklar: () => [
    { t: "Noen ord hører sammen i engelsk. Slike par kalles **kollokasjoner**. Bryter du dem, blir du forstått, men det høres oversatt ut.", f: linjer([[["heavy", "bla"], ["rain", "bla"]], [["strong", "gronn"], ["wind", "gronn"]], [["make", "oransje"], ["a decision", "oransje"]], [["do", "lilla"], ["research", "lilla"]]]) },
    { t: "Norske uttrykk er den vanligste fellen.", f: tab([["Norsk", "Ikke", "Men"], ["holde tale", "<hold a speech>", "<give a speech>"], ["økning av noe", "<increase of>", "<increase in>"], ["flink til", "<good to>", "<good at>"], ["avhengig av", "<dependent of>", "<dependent on>"]]) },
    { t: "Lær ordet **med følge**: Skriv <an increase in>, ikke bare <increase>. Da får du preposisjonen gratis neste gang.", f: feilrett([["The solution on the problem", "The solution to the problem"], ["There is a need of change.", "There is a need for change."]]) },
    { t: "Er du i tvil, kan du søke opp begge i en kollokasjonsordbok eller en tekstsamling. Den som er **mye** vanligere, er riktig valg." }
  ]
}, [[KOLL.fyll, "12345"], [KOLL.fyll3, "2345"], [PREP.fyll, "12345"], [PREP.fyll3, "2345"], [(r, n) => { const o = PREP.rett(r, n); return { ...o, svar: [...new Set([].concat(o.svar).flatMap(x => [x, x.replace("attitude to ", "attitude towards "), x.replace("attitude to ", "attitude toward "), x.replace("solution to ", "solution for "), x.replace("dependent on", "dependent upon"), x.replace("based on", "based upon")]))] }; }, "345"], [KOLL.finn, "345"], [PREP.flere, "45"]], `
12K Make or do? | make: a decision ; progress ; an effort | do: research ; business ; your best || "Make" is about creating a result. "Do" is about carrying out work.
12P Match the words that belong together. | heavy = traffic ; strong = coffee ; high = temperature ; fast = food || We say "heavy traffic", not "strong traffic".
23P Match the words that belong together. | commit = a crime ; reach = a conclusion ; pay = attention ; raise = awareness || Learn verb and noun as one unit.
34P Match the words that belong together. | a deep = sleep ; a sharp = rise ; a broad = smile ; a close = relationship || These are fixed pairs. A "sharp rise" is sudden and large.
45P Match the words that belong together. | highly = unlikely ; deeply = moved ; bitterly = disappointed ; widely = known || Adverbs also have favourites.
45T Complete the phrase: "The book raises questions, but it does not ____ to any conclusions." (one word, begins with c) | come || "Come to a conclusion" = "reach a conclusion".
`, 4);
/* ============================================================ SENTENCES AND STYLE ============================================================ */
const GREP = eksbank({ inversion: "the verb comes before the subject, after a negative or limiting word at the front", "cleft sentence": "It is/was … that … or What … is …: one part is put in the spotlight", "participle phrase": "an -ing form or a past participle (built, lost) opens a phrase about the subject", parallelism: "two or more parts with the same grammatical form", "fronted adverbial": "a time, place or manner phrase at the beginning, followed by normal word order" }, `
Never have I seen such a storm. | inversion | "have I" after "never"
It was the silence that frightened her. | cleft sentence | "It was … that" puts the silence in the spotlight
Having lost the election, he left politics. | participle phrase | "having lost" tells us more about "he"
She came, she listened, she decided. | parallelism | three short clauses with the same form
In the corner of the attic, an old piano was gathering dust. | fronted adverbial | the place comes first
Not only did they win, but they also broke a record. | inversion | "did they" after "not only"
What we need is time. | cleft sentence | "What … is" puts time in the spotlight
Built in 1890, the bridge still carries heavy traffic. | participle phrase | "built" describes the bridge
Easy to learn, hard to forget. | parallelism | adjective + infinitive, twice
After three days of rain, the river burst its banks. | fronted adverbial | the time comes first
Rarely does a first novel receive so much praise. | inversion | "does a first novel" after "rarely"
It is not the law but the attitude that has to change. | cleft sentence | "It is … that"
Smiling politely, the clerk closed the window. | participle phrase | the clerk is the one who smiles
They fought for the right to speak, the right to vote and the right to be left alone. | parallelism | "the right to" three times
Slowly and without a sound, the door opened. | fronted adverbial | the manner comes first
Only then did he understand what he had signed. | inversion | "did he" after "only then"
What surprised the researchers was the speed of the change. | cleft sentence | "What … was"
Surrounded by water on three sides, the town has always lived off the sea. | participle phrase | the town is surrounded
We do not ask for charity; we ask for justice. | parallelism | "ask for" + noun, twice
`, { hva: "structure", sort: "Sort the sentences by structure.", hint: "Look at how the sentence begins, and at the order of subject and verb." });
const INV = R(`
I have never seen such a crowd. | Never / have I seen / such a crowd. | I have seen / never
He had hardly sat down when the phone rang. | Hardly / had he sat down / when the phone rang. | he had sat down / then
She not only wrote the song but also produced it. | Not only / did she write / the song, / but she also produced it. | she wrote / she did write
You can understand the ending only if you read the letter. | Only if you read the letter / can you / understand the ending. | you can / could you
We seldom hear their side of the story. | Seldom / do we hear / their side of the story. | we hear / we do hear
They did not realise the danger until later. | Not until later / did they realise / the danger. | they realised / they did realise
He did not know how close he had been. | Little / did he know / how close he had been. | he knew / knew he
You must not open the door under any circumstances. | Under no circumstances / must you / open the door. | you must / you must not
The government has rarely acted so quickly. | Rarely / has the government / acted / so quickly. | the government has / acted has
`).map(([sp, s, x]) => ({ sp, s: D(s, " / "), x: D(x, " / ") }));
const CLEFT = R(`
The music makes the scene so sad. | It is the music that makes the scene so sad. | the music
We need more time. | What we need is more time. | more time
Her courage impressed the judges. | It was her courage that impressed the judges. | her courage
The price worries most people. | What worries most people is the price. | the price
The letter changed everything. | It was the letter that changed everything. | the letter
He wanted respect. | What he wanted was respect. | respect
The bees suffer most. | It is the bees that suffer most. | the bees
I remember the smell. | What I remember is the smell. | the smell
`);
const PARALL = feilbank(`
She likes hiking, swimming and [cycling|to cycle|she also cycles]. | ing
The aim is to inform, to persuade and [to entertain|entertaining|entertainment]. | inf
He was tired, hungry and [cold|he was freezing|with cold feet]. | adj
The report is clear, honest and [useful|you can use it|of use it is]. | adj
They promised to lower taxes and [to build more schools|building more schools|more schools would be built]. | inf
Running a café means getting up early, working hard and [smiling at everyone|to smile at everyone|you smile at everyone]. | ing
The job requires patience, courage and [a sense of humour|to have humour|being funny]. | sub
She spoke slowly, calmly and [confidently|confident|she was confident]. | adv
We judge a book by its language, its characters and [its ideas|what ideas it is having|having ideas]. | sub
Not only the students but also [the teachers|did the teachers|teaching] were surprised. | sub
`, { ing: "All the items in the list must have the same form: -ing, -ing and -ing.", inf: "All the items in the list must have the same form: to …, to … and to ….", adj: "All the items in the list must be adjectives.", adv: "All the items in the list must be adverbs: slowly, calmly, confidently.", sub: "All the items in the list must be nouns." }, "Look at the items before the gap. What form do they have?", { sp: "Choose the ending that keeps the sentence parallel.", sp3: "Choose the endings that keep the sentences parallel.", spv: "Which sentence keeps the same form all the way through?" });
ferd({
  id: "e12-setning", kap: "Sentences and style", navn: "Sentences with power", ikon: "↔", om: "Omvendt ordstilling, utbrytning og parallellisme: legg trykket der du vil.", rask: GREP.rask,
  hint: "What stands first, and what stands last? Those are the strong positions.",
  forklar: () => [
    { t: "En setning har to sterke plasser: **først** og **sist**. Midten er svakest. Avansert setningsbygging handler om å flytte det viktige ut til kantene.", f: linjer([[["Never", "rod", "sterk"], "have I seen", ["such a storm.", "rod", "sterk"]]]) },
    { t: "Begynner setningen med et nektende eller begrensende ord (<never, rarely, only then, not until>), må verbet komme **før** subjektet, akkurat som i norsk.", f: feilrett([["Never I have seen such a storm.", "Never have I seen such a storm."], ["Not only she won …", "Not only did she win …"]]) },
    { t: "Andre innledninger, som tid og sted, gir vanligvis *ikke* omvendt ordstilling i engelsk. Her tar mange feil fordi norsk alltid snur.", f: feilrett([["Yesterday came the letter.", "Yesterday the letter came."]]) },
    { t: "**Utbrytning** (<cleft sentence>) setter søkelyset på ett ledd.", f: linjer([["The silence frightened her."], ["It was", ["the silence", "gronn", "i søkelyset"], "that frightened her."], ["What frightened her was", ["the silence.", "gronn", "i søkelyset"]]]) },
    { t: "**Parallellisme**: Like ledd får lik form. Det gir rytme og gjør en liste lett å lese.", f: feilrett([["She likes hiking, to swim and she cycles.", "She likes hiking, swimming and cycling."]]) }
  ]
}, [[GREP.hvilken, "123"], [GREP.sorter, "234"], [GREP.finn, "12"], [GREP.alle, "45"],
  [(r, n) => { const x = r.av(vindu(INV, n, 6)); return BY(`Rewrite the sentence. Begin with "${x.s[0]}".¶¶${x.sp}`, x.s, n > 1 ? x.x : x.x.slice(0, 1), x.s.join(" "), { hint: "After this kind of beginning, the verb comes before the subject." }); }, "2345"],
  [(r, n) => { const x = r.av(vindu(CLEFT, n, 6)); return V(`Which version puts **${x[2]}** in the spotlight? ¤ ${x[0]}`, x[1], [x[0].replace(/\.$/, ", in fact."), `It is a fact that ${x[0][0] === "I" ? x[0] : x[0][0].toLowerCase() + x[0].slice(1)}`, `There is a reason why ${x[0][0] === "I" ? x[0] : x[0][0].toLowerCase() + x[0].slice(1)}`], `"It is … that" and "What … is" move the focus to one part of the sentence.`, { hint: "Look for the pattern It is/was … that … or What … is/was …" }); }, "234"],
  [PARALL.fyll, "12345"], [PARALL.velg, "345"]
], `
3W Rewrite the sentence so that it begins with "Never". | She had never felt so alone. | Never had she felt so alone. || After "never" at the front, the verb comes before the subject.
4W Rewrite the sentence so that it begins with "Only then". | He understood only then what had happened. | Only then did he understand what had happened. || "Did he understand": auxiliary, subject, main verb.
4W Rewrite the sentence so that it begins with "It was". | The ending disappointed the critics. | It was the ending that disappointed the critics. / It was the ending which disappointed the critics. || Now the ending is in the spotlight.
5W Rewrite the sentence so that it begins with "What". | The lack of evidence worries the judge. | What worries the judge is the lack of evidence. || The most important part has been moved to the end, where it gets the most weight.
45? Which sentence begins correctly? | Yesterday the committee published its report. | Yesterday published the committee its report. | Yesterday did the committee publish its report. | Yesterday has the committee published its report. || Ordinary time phrases do not cause inversion in English.
45? Which version is most likely to be remembered by an audience? | We asked for work, and they gave us words. | We wanted to have jobs, but we were only given a lot of talk by them. | There was a wish for jobs on our part, and the result was talk. | Jobs were asked for, and what was received was a large amount of words. || Two short, parallel halves, and the strongest contrast at the end: work – words.
`, 4);
/* ---------- Tegnsetting ---------- */
const TEGNS = feilbank(`
There was only one problem[:|;|,] the missing key. | kolon
The home team was exhausted[;|:|,] the visitors had slept all day. | semi
Three countries were invited[:|;|,] Kenya, India and Ireland. | kolon
Some students work every weekend[;|:|,] others never do. | semi
He had everything a politician needs[:|;|,] money, friends and patience. | kolon
The book is long[;|:|,] however, it is never boring. | semi
The author[, who grew up in Belfast,| who grew up in Belfast,|, who grew up in Belfast] writes about divided cities. | par
The [well-known|well known|wellknown] actor lives in Dublin. | bind
It is a [twenty-year-old|twenty year old|twenty-years-old] film. | bind
All three hundred [students'|students|student's] demands were ignored. | apo
The film won three prizes[;|:|,] its director won none. | semi
The [company's|companys|companies] profits doubled in a year. | apo
My brother[, a trained nurse,| a trained nurse,|, a trained nurse] explained the diagnosis to us. | par
He had only one rule[:|;|,] silence at breakfast. | kolon
The country lost [its|it's|its'] oldest library in the fire. | its
`, { kolon: "Use a colon after a complete sentence when what follows explains or lists what you have just announced.", semi: "Use a semicolon between two complete sentences that belong closely together.", par: "Extra information needs a comma both before and after.", bind: "Words that together describe a noun are joined by hyphens: a well-known actor, a two-hour film.", apo: "One owner: 's. Several owners: s'.", its: "Its = belonging to it. It's = it is." }, "Is there a complete sentence on both sides? Or is it about an owner, extra information or words that belong together?", { sp: "Choose the right punctuation.", sp3: "Choose the right punctuation in all three.", spv: "Which sentence is punctuated correctly?" });
const TEGNR = feilbank(`
All three hundred [students'|student's|students] demands were ignored. | apo
The [company's|companys|companies] profits doubled in a year. | apo
It is a [twenty-year-old|twenty-years-old|twenty year old] film. | bind
The [well-known|wellknown|well known] actor lives in Dublin. | bind
The country lost [its|it's|its'] oldest library in the fire. | its
[It's|Its|Its'] a pity that nobody kept the letters. | its
[Women's|Womens|Womens'] rights were the main topic of the debate. | apo
They signed a [ten-page|ten-pages|ten pages] contract. | bind
The [children's|childrens|childrens'] choir sang in Welsh. | apo
She works as a [full-time|full time|fulltime] nurse. | bind
The novel owes [its|it's|its'] title to an old song. | its
Both [brothers'|brother's|brothers] names were on the list. | apo
One of the [world's|worlds|worlds'] oldest parliaments meets in Iceland. | apo
We need a [long-term|long term|longterm] solution. | bind
`, { bind: "Words that together describe a noun are joined by hyphens: a well-known actor, a two-hour film.", apo: "One owner: 's. Several owners: s'. Irregular plurals such as children and women take 's.", its: "Its = belonging to it. It's = it is." }, "Look for owners, for its/it's, and for words that belong together before a noun.", { noye: true });
const TEGNB = eksbank({ colon: "announces an explanation, an example or a list", semicolon: "joins two complete sentences that belong together", dash: "gives a sudden break, a surprise or an aside with extra weight", brackets: "add information that is less important", hyphen: "joins words into one unit" }, `
It says: here comes what I promised you. | colon | the sentence before it announces something
It could have been a full stop, but the two ideas belong together. | semicolon | complete sentences on both sides
It makes the reader stop – and then gives a surprise. | dash | drama and emphasis
It whispers something the reader does not really need to know. | brackets | the information could be left out
It turns three words into one adjective, as in "a face-to-face meeting". | hyphen | short line, no spaces
It comes before a list such as "bread, salt and water". | colon | "He had three things: bread, salt and water."
It balances two halves: "She talked; he listened". | semicolon | both halves are complete sentences
It can stand for "namely". | colon | "One thing is certain: we were late."
It is the right place for dates of birth and death after a name. | brackets | "Mary Shelley (1797–1851)"
It is found in "twenty-one" and "mother-in-law". | hyphen | it joins parts of a word
It can stand alone near the end, before a punchline. | dash | "He opened the box – empty."
`, { hva: "punctuation mark", spm: "Which punctuation mark is described?", finn: "Which description fits the #?", sort: "Sort the descriptions.", hint: "Think of a sentence where you have seen each of them." });
ferd({
  id: "e12-tegn", kap: "Sentences and style", navn: "Colon, semicolon, dash", ikon: ": ; –", om: "Tegnene som viser hvordan tankene henger sammen.", rask: TEGNB.rask,
  hint: "Can both sides stand alone as sentences? Does the second part explain the first?",
  forklar: () => [
    { t: "**Kolon** er en åpen hånd: Nå kommer det jeg lovte. Det må stå en *hel* setning foran.", f: linjer([[["There was only one problem", "bla", "hel setning"], [":", "rod"], ["the missing key.", "gronn", "forklaringen"]]]) },
    { t: "**Semikolon** er en vekt: to hele setninger, like tunge, som hører sammen. Kan du sette punktum, kan du sette semikolon.", f: linjer([[["Some students work every weekend", "bla", "hel setning"], [";", "rod"], ["others never do.", "bla", "hel setning"]]]) },
    { t: "**Tankestrek** gir trykk eller overraskelse. Bruk den sjelden, ellers mister den kraften.", f: ark("He opened the box – empty.") },
    { t: "**Bindestrek** limer sammen ord som til sammen er ett adjektiv.", f: tab([["Foran substantivet", "Etterpå"], ["<a well-known actor>", "<The actor is well known.>"], ["<a two-hour film>", "<The film lasts two hours.>"]]) },
    { t: "Vanlig feil: kolon rett etter verbet eller en preposisjon.", f: feilrett([["The countries were: Kenya, India and Ireland.", "The countries were Kenya, India and Ireland."]]) }
  ]
}, [[TEGNS.fyll, "12345"], [TEGNS.fyll3, "2345"], [TEGNS.velg, "2345"], [TEGNR.rett, "345"], [TEGNR.finn, "3"], [TEGNB.hvilken, "123"], [TEGNB.defPar, "12"]], `
23? What does the colon do here? ¤ She had one fear: silence. | It announces what the fear was. | It joins two complete sentences. | It shows that something is left out. | It marks a quotation. || First the expectation, then the answer.
34? Where is a semicolon correct? | The play is short; it lasts only an hour. | The play is short; only an hour. | The play; which is short, lasts an hour. | Because the play is short; we stayed. || Both sides must be complete sentences.
34? Where is the colon wrong? | The box contained: letters, maps and a ring. | The box contained three things: letters, maps and a ring. | He gave one reason: fear. | Remember this: the past is never simple. || There must be a complete sentence before the colon. "The box contained" is not complete.
45? What is the difference in effect? ¤ A: He was late, as usual, and unprepared.¶B: He was late – as usual – and unprepared. | In B "as usual" gets more weight and sounds more irritated. | In A "as usual" gets more weight and sounds more irritated. | In B "as usual" is no longer part of the sentence's meaning. | There is no difference, because both signs mean a pause. || Dashes interrupt more strongly than commas.
45? Which version is right? | a three-day strike | a three-days strike | a three day's-strike | a three days-strike || The noun in a compound adjective is singular: a three-day strike, a ten-year plan.
5T Which punctuation mark is missing? Write its name. (Five letters.) ¤ Four countries took part [?] Ghana, Kenya, Malawi and Uganda. | colon / a colon / kolon || The list explains which countries. A colon announces it.
5F Which sentences are punctuated correctly? | The rules are old; nobody follows them. ; One thing was missing: the key. | The rules are old, nobody follows them. ; One thing was missing; the key. || Two complete sentences need more than a comma, and a semicolon needs a complete sentence on both sides.
`, 4);
/* ---------- Kohesjon ---------- */
const KOH = eksbank({ reference: "words such as this, it, they and such point back to something", substitution: "one, do so and so replace words you do not want to repeat", "lexical chain": "synonyms and related words keep the topic alive", connector: "words such as however and therefore show the logical link" }, `
The council closed the pool. It had been losing money for years. | reference | "It" points back to the pool
The first plan was rejected, and the second one was never finished. | substitution | "one" stands for "plan"
Critics loved the novel. The book has since been translated into ten languages. | lexical chain | "the novel" becomes "the book"
The roads were icy. Nevertheless, the buses ran on time. | connector | "Nevertheless" shows a contrast
Some countries have banned the substance, and others plan to do so. | substitution | "do so" stands for "ban it"
The storm hit at night. By morning the hurricane had destroyed forty houses. | lexical chain | "storm" becomes "hurricane"
Wages fell. As a result, many workers moved to the cities. | connector | "As a result" shows the consequence
The report was published in May. It caused a scandal. | reference | "It" points back to the report
Is the law unfair? Many people think so. | substitution | "so" stands for "that the law is unfair"
Doctors and nurses protested. The hospital staff had not been paid for weeks. | lexical chain | "hospital staff" sums up the doctors and nurses
The evidence was weak. The case was therefore dropped. | connector | "therefore" shows cause and effect
Several villages were flooded. They had been warned for years. | reference | "They" points back to the villages
`, { hva: "type of cohesion", spm: "What ties these sentences together most clearly?", sort: "Sort the examples by type of cohesion.", hint: "Which word in the second part connects it to the first?" });
const DENNE = R(`
In 2010 the factory closed, and four hundred people lost their jobs. This ____ changed the town for ever. | event | opinion | invention | habit
The author claims that people read less than before. This ____ is supported by several studies. | claim | event | solution | tradition
The city turned an old railway line into a park. The ____ attracted visitors from all over the world. | project | complaint | accident | belief
The council suggested closing the road to cars. This ____ was met with protests. | proposal | discovery | memory | victory
Some people never vote. This ____ is most common among the youngest. | tendency | invention | speech | agreement
Researchers added salt to the water and heated it. This ____ was repeated ten times. | procedure | opinion | mistake | law
The two brothers have not spoken since 1998. This ____ is the core of the novel. | conflict | friendship | invention | journey
Many people believe that bulls hate the colour red. This ____ has been disproved. | myth | event | plan | experiment
The number of species is falling quickly. This ____ worries scientists. | development | hypothesis | instrument | decision
The minister said that schools must pay for the books themselves. The ____ caused anger. | statement | habit | experiment | tradition
`);
ferd({
  id: "e12-kohesjon", kap: "Sentences and style", navn: "Cohesion", ikon: "→→", om: "Pek bakover, varier ordene og gå fra kjent til nytt, så teksten flyter.", rask: r => { const x = r.av(DENNE.filter(x => x[0].length < 130)); return { q: en(x[0]), svar: x[1], feil: x.slice(2) }; },
  hint: "What does the word point back to?",
  forklar: () => [
    { t: "Flyt oppstår når leseren alltid vet **hva setningen henger fast i**. Start med noe kjent, og slutt med noe nytt.", f: linjer([["In 1845", ["a famine", "gronn", "nytt"], "broke out in Ireland."], [["The famine", "bla", "kjent"], "drove thousands to", ["Liverpool.", "gronn", "nytt"]], [["The city", "bla", "kjent"], "was not prepared."]]) },
    { t: "Et bart <this> er ofte uklart. Sett et **oppsummerende substantiv** etter: <this decision, this trend, this argument>.", f: feilrett([["Prices rose, and shops closed. This was bad.", "Prices rose, and shops closed. This development hurt the town."]]) },
    { t: "Bindeord er bare ett av flere verktøy.", f: bokser([["Peke", "<this, these, such, it>", "bla"], ["Erstatte", "<one, do so, neither>", "gronn"], ["Variere", "<novel → book → debut>", "lilla"], ["Binde", "<however, therefore, moreover>", "oransje"]]) },
    { t: "Vanlig feil: å begynne hver setning med et bindeord. **For mange** <moreover> gjør teksten stiv. Er sammenhengen klar uten, så dropp ordet." }
  ]
}, [[KOH.hvilken, "123"], [KOH.sorter, "2345"], [KOH.par, "34"],
  [(r, n) => { const x = r.av(vindu(DENNE, n, 8)); return V(`Which noun sums up the sentence before? ¤ ${x[0]}`, x[1], x.slice(2), `${x[0].replace("____", `**${x[1]}**`)}`, { hint: "What kind of thing is described in the first sentence?" }); }, "12345"],
  [(r, n) => { const x = r.av(vindu(DENNE, n, 8)), k = x[1].length; return TE(`Write the noun that sums up the first sentence. It begins with "${x[1][0]}" and has ${k} letters. ¤ ${x[0]}`, x[1] === "tendency" ? "tendency" : x[1], x[0].replace("____", `**${x[1]}**`), { hint: `It does not mean "${x[2]}" or "${x[3]}".` }); }, "45"]
], `
12? What does "it" refer to? ¤ The bank gave the farmer a loan. It had to be paid back within a year. | the loan | the bank | the farmer | the year || Only a loan can be "paid back".
12? What does "they" refer to? ¤ The teachers met the parents because they were worried about the marks. | It is unclear: teachers or parents. | It is clearly only the marks. | It can only be the teachers, because they come first. | It is clearly only the parents. || When a pronoun can point to two things, repeat the noun: "because the parents were worried".
2R Put the sentences in order so that each one builds on the one before. | In 1845 a disease attacked the potatoes. / The disease ruined one harvest after another. / Without these harvests, families had nothing to eat. / Hunger drove more than a million people across the sea. || disease → harvest → hunger: each sentence begins with what the last one ended with.
3R Put the sentences in order so that each one builds on the one before. | The town got its first railway station in 1862. / The station brought tourists. / The tourists needed somewhere to stay. / Hotels were therefore built along the beach. || station → tourists → hotels: known information first, new information last.
4R Put the sentences in order so that each one builds on the one before. | The novel opens with a lie. / This lie protects the main character's sister. / The sister, however, has never asked to be protected. / Her anger, when she finds out, drives the rest of the plot. || lie → sister → anger.
3M Which sentence breaks the flow of the paragraph? | Coffee came to London in the 1650s. / The new drink was sold in coffee houses. / In these houses merchants met to discuss prices. / Tea is grown in India and Sri Lanka. / Out of such discussions came an insurance market and a stock exchange. | 3 || Tea has nothing to do with the chain coffee → coffee houses → discussions.
34? Which sentence should come next? ¤ In the 1950s scientists discovered a hole in the theory. | This hole was not filled until 1998. | Theories are important in science. | The 1950s were an exciting decade. | Nevertheless, scientists work hard. || It takes hold of the last new thing: the hole.
45? How can the writer avoid repeating "the novel" five times? | vary with "the book", "the story" or the title | write "the novel" in italics every time | replace it with "the novelty" now and then | leave out the subject of the sentence every second time || But be careful: a "novel", a "short story" and a "play" are different things.
45? What is the problem with this passage? ¤ Moreover, the cast is good. Furthermore, the music is good. In addition, the ending is good. | The connectors cover up that nothing is being said. | The connectors have been spelled incorrectly. | The sentences are too long and complicated to understand. | The passage contains too much criticism. || Connectors cannot replace content. What makes the cast good?
45Y Complete the passage. | Many towns have closed their libraries. [Such|So|That] cuts save money in the short run. In the long run, [however,|for example,|likewise,] they may cost more. A child who has no books at home [does|do|is] not become a reader by itself. || "Such" points back, "however" turns the argument, and "a child … does" keeps the agreement.
5F What can "this" point back to? ¤ The team lost, the coach resigned, and the stadium burned down. This was tragic. | the defeat ; the resignation ; the fire ; everything together | the fact that the stadium was rebuilt ; the victory of the team || That is why a bare "this" is weak. Write "This fire was tragic."
`, 3);
/* ---------- Stil ---------- */
const PASS = R(`
Someone stole the painting in 1911. | The painting was stolen in 1911. | The painting has stolen in 1911. | The painting stole in 1911.
People speak French in Quebec. | French is spoken in Quebec. | French is speaking in Quebec. | French has spoken in Quebec.
They will open the new bridge in May. | The new bridge will be opened in May. | The new bridge will been opened in May. | The new bridge opens itself in May.
Researchers have found traces of lead in the water. | Traces of lead have been found in the water. | Traces of lead have found in the water. | Traces of lead has been found in the water.
We tested the method on forty volunteers. | The method was tested on forty volunteers. | The method were tested on forty volunteers. | The method tested on forty volunteers.
They are building a new hospital. | A new hospital is being built. | A new hospital is been built. | A new hospital is building.
Somebody must do something. | Something must be done. | Something must done. | Something must been done.
The state should protect the forest. | The forest should be protected. | The forest should protected. | The forest should been protected.
Nobody had cleaned the wound. | The wound had not been cleaned. | The wound had not cleaned. | The wound has not being cleaned.
People expect the queen to resign. | The queen is expected to resign. | The queen expects to resign. | The queen is expecting to resign.
`);
const STIL = feilbank(`
The results were [quite surprising|kind of crazy|totally insane]. | tone
[Children|Kids|Little ones] who read a lot develop a larger vocabulary. | tone
The author [does not|doesn't|don't] explain why the mother leaves. | kort
There are [several|a bunch of|tons of] reasons for this. | tone
The population has [increased|gone up a whole lot|got way bigger] since 1990. | tone
[One may|You can totally|U can] object that the study is old. | tone
The experiment was [unsuccessful|a total flop|a fail]. | tone
The minister was forced to [resign|quit big time|call it a day]. | tone
[This essay will discuss|I'm gonna talk about|Let's chat about] three causes of the war. | tone
The company [could not|couldn't|couldnt] pay its debts. | kort
The poem [deals with|is all about, like,|is on about] grief. | tone
The findings are [important|a big deal|super big] because they challenge an old theory. | tone
`, { tone: "In a formal text you choose neutral, precise words instead of spoken ones.", kort: "Contractions such as doesn't and couldn't belong in informal texts." }, "Which version could stand in a textbook?", { sp: "Choose the wording that fits a formal essay.", sp3: "Choose the wordings that fit a formal essay.", spv: "Which sentence is best suited to a formal essay?" });
ferd({
  id: "e12-stil", kap: "Sentences and style", navn: "A clear formal style", ikon: "§", om: "Formelt uten å bli tungt: ordvalg, passiv og stramme setninger.", rask: STIL.rask,
  hint: "Formal does not mean complicated. It means precise.",
  forklar: () => [
    { t: "Formell stil betyr **presis og nøytral**, ikke vanskelig. Målet er at leseren skal legge merke til tanken, ikke til deg.", f: spalter([["Uformelt", "oransje", ["<a bunch of>", "<kids>", "<doesn't>", "<get>"]], ["Formelt", "bla", ["<several>", "<children>", "<does not>", "<receive, obtain>"]]]) },
    { t: "**Passiv** er nyttig når det er uviktig eller ukjent hvem som gjorde det: <be> + partisipp.", f: linjer([["Someone", ["stole", "oransje", "aktiv"], "the painting."], ["The painting", ["was stolen.", "bla", "be + partisipp"]]]) },
    { t: "Men passiv kan også **skjule ansvar**. Spør: Hvem forsvant ut av setningen?", f: feilrett([["Mistakes were made.", "The ministry made mistakes."]]) },
    { t: "Stram opp: Ett ord som gjør jobben, er bedre enn fire.", f: tab([["Tungt", "Stramt"], ["<in order to>", "<to>"], ["<due to the fact that>", "<because>"], ["<is of the opinion that>", "<thinks>"]]) },
    { t: "Vanlig feil: å slå opp i synonymordboken og velge det **lengste** ordet. Bruker du ord du ikke kjenner, blir tonen fort feil." }
  ]
}, [[STIL.fyll, "1234"], [STIL.fyll3, "2345"], [STIL.velg, "123"],
  [(r, n) => { const x = r.av(vindu(PASS, n, 7)); return V(`Which sentence is a correct passive version? ¤ ${x[0]}`, x[1], x.slice(2), `Passive: a form of "be" + past participle. **${x[1]}**`, { hint: "Which form of \"be\" shows the same tense?" }); }, "2345"],
  [(r, n) => { const x = r.av(vindu(PASS, n, 7).filter(x => !/expect|Nobody/.test(x[0]))); return { ...TE(`Write the sentence in the passive. Leave out who did it.¶¶${x[0]}`, x[1], `**${x[1]}**`, { hint: `Begin with "${x[1].split(" ").slice(0, 2).join(" ")}".` }) }; }, "345"]
], `
23F Where is the passive a good choice? | when we do not know who did it ; when the action matters more than the person | when we want to hide our own mistake ; when we want to sound as formal as possible || "The painting was stolen" is natural, since the thief is unknown.
34? Who is hidden in this sentence? ¤ It was decided that the school should be closed. | those who made the decision | the students at the school | the reader of the text | nobody, all the information is there || The passive removes the responsible person. A critical reader asks: decided by whom?
34? Which sentence is formal and easy to read? | The law protects tenants who cannot pay their rent. | The law is of a character that gives protection to such tenants as lack payment ability. | The law's kind of there for people who can't pay their rent. | Tenants, rent, not paid: the law steps in and fixes it all. || The second one is not formal, only heavy.
45? What has the writer done wrong? ¤ The protagonist perambulates to the emporium to purchase bread. | chosen long words that do not fit the content | used the passive voice too many times in one sentence | mixed up two different time perspectives | forgotten to give the source || "The main character walks to the shop to buy bread." Simple things need simple words.
45W Make the sentence active. Begin with "The council". | The old theatre was sold by the council. | The council sold the old theatre. || The active version is shorter, and we see who is responsible.
45W Remove the unnecessary words: replace "in order to" with one word. | They moved in order to find work. | They moved to find work. || "To" is enough.
5? A politician says, "Mistakes were made." What does the passive do here? | It admits the mistakes without saying who made them. | It explains in detail how the mistakes were made. | It places the blame clearly on the politician. | It says that there were in fact no mistakes to speak of. || It is a famous way of apologising without taking responsibility.
5K Formal or informal? | Formal: obtain ; assist ; consequently ; insufficient | Informal: get hold of ; give a hand ; no way ; loads of || Many formal words come from Latin and French. Informal English often uses short words in fixed phrases.
`, 3);
/* ============================================================ READING ============================================================ */
const FORT = eksbank({ "first-person narrator": "a character in the story tells it: I or we", "third-person limited": "he, she or they, but we only know the thoughts of one person", "omniscient narrator": "the narrator stands outside and knows what everybody thinks", "stream of consciousness": "we follow thoughts as they come, without order or full sentences", "second-person narrator": "the story is told to a you" }, `
I never told my brother that I had read his letters. | first-person narrator | "I" takes part in the story
Maya wondered what the old man was thinking. His face gave nothing away. | third-person limited | we are inside Maya's head only
Neither of them knew that the other had also been lying awake all night. | omniscient narrator | the narrator knows more than both of them
Milk, eggs, was the door locked, yes, no, his face at the station, eggs. | stream of consciousness | thoughts jump without order
You walk into the room, and at once you know that they have been talking about you. | second-person narrator | "you" is the main character
We were nine that summer, and we owned the river. | first-person narrator | "we" is also a first-person form
Tom thought she was angry. Whether he was right, he could not tell. | third-person limited | only Tom's thoughts
The mayor was afraid, his wife was bored, and the dog was hoping for a sausage. | omniscient narrator | the thoughts of all three, even the dog's
Rain. Again rain. Mother's coat, the smell of it, oranges, the stairs, how many stairs. | stream of consciousness | impressions without connecting words
You will tell yourself afterwards that there was nothing you could have done. | second-person narrator | the story speaks to "you"
In those days nobody in the village had seen a map, and nobody missed it. | omniscient narrator | knows the whole village
My sister says it did not happen like this, but she was only four. | first-person narrator | "my" and a memory that is being questioned
`, { hva: "narrator or technique", spm: "Who tells the story, and how?", finn: "Which opening uses this? (#)", sort: "Sort the openings by narrator.", hint: "Which pronoun is used, and whose thoughts do we know?" });
ferd({
  id: "e12-novelle", kap: "Reading", navn: "Interpret short stories", ikon: "“…”", om: "Forteller, undertekst og symboler i hele små noveller.", lang: true, andel: .25, rask: FORT.rask,
  hint: "Find the detail the author could have left out. Why is it there?",
  forklar: () => [
    { t: "Gode noveller sier mindre enn de mener. Det som ligger under, kalles **undertekst** (<subtext>).", f: prat([["Mother", "You've cut your hair."], ["Son", "It's just hair, Mum."], ["Mother", "Your father had it like that. The last summer."]]) },
    { t: "Velg **synsvinkel** med omhu når du analyserer. Hva vet fortelleren ikke? Der ligger ofte spenningen.", f: tab([["Synsvinkel", "Gir oss", "Skjuler"], ["<I>", "nærhet", "hva andre tenker"], ["<he/she>, begrenset", "nærhet og litt avstand", "det personen ikke forstår"], ["allvitende", "oversikt", "spenningen ved ikke å vite"]]) },
    { t: "Et godt analysesvar går i tre trinn: **ord → virkning → tema**.", f: linjer([[["\"the good cup\"", "bla", "ordet"]], [["She treats him as a guest.", "gronn", "virkningen"]], [["They have become strangers.", "lilla", "temaet"]]]) },
    { t: "Vanlig feil: å kalle alt et symbol. En ting er et symbol først når teksten **gir den plass**: Den gjentas, står på et viktig sted, eller behandles merkelig.", f: feilrett([["The door is a symbol because doors are symbols.", "The locked door is mentioned in every scene, and she never tries to open it."]]) }
  ],
  tekster: tekster(`
# The Good Cup
When Daniel came home after six years, his mother gave him the good cup.

It was white, with a gold line round the edge. It stood in the cabinet behind glass, and she took it out for the priest and for the doctor. Daniel had broken one just like it when he was eight. He remembered the sound.

"You shouldn't have," he said.

"It's only a cup."

She asked about the journey. She asked if he took sugar. He had taken two spoons in his tea for eighteen years in this kitchen, sitting on that chair, with that window at his back.

"Two, please," said Daniel.

The clock ticked. She turned the plate of biscuits so that the best ones faced him.

"Dad's old mug," he said at last. "The one with the crack. Do you still have it?"

His mother looked at him. Then she got up quickly, with her back to him, and was a long time finding it.
:? What does it mean that Daniel is given the good cup? | He is treated as a guest, not as a son. | His mother wants him to break it again. | His mother has no other clean cups left. | He is being thanked for a present. || The cup is used for the priest and the doctor, people from outside the family.
:? Why is the question about sugar so painful? | It shows how much of him she has forgotten. | It shows that the family cannot afford sugar. | It shows that Daniel has become ill. | It shows that she dislikes sweet things. || He has taken two spoons in the same kitchen for eighteen years.
:? Why does Daniel ask for the mug with the crack? | He wants to belong to the family again. | He is afraid to drink from the white cup. | He wants to sell it with other old things. | He thinks that it can hold more tea. || The cracked mug belongs to everyday life. Asking for it is a way of saying: I am one of you.
:? Why is the mother "a long time finding it"? | She needs time to hide her feelings. | She threw it away many years ago. | She does not want him to have it. | She has poor eyesight and little light. || Her back is turned. The text lets us guess that she is crying.
:? What kind of narrator does the story have? | third-person limited | first-person | second-person | stream of consciousness || We know what Daniel remembers, but we only see the mother from the outside.
:M Which sentence tells us most about the distance between them? | It was white, with a gold line round the edge. / She asked if he took sugar. / The clock ticked. | 1 || A mother who has to ask such a thing has lost touch with her son.
# Lost Property
The woman at the lost property office had a system. Umbrellas on the left, phones in the drawer, everything else on the shelves by month.

"I've lost a sentence," said the man at the counter.

She did not look up. "Can you describe it?"

"It was quite long. I had it on the number 9 bus on Tuesday. I was going to say it to my daughter. I'd been working on it for about a week."

"Any special marks?"

He thought about it. "There was a *sorry* in it. Near the beginning, I think. And a *because*, but I'd taken that out."

She wrote it down. Then she went along the shelves, past March and April, past the gloves and the one crutch and the wedding dress. She was gone for some time.

"I've got a *sorry*," she said when she came back. "It's not new. It's been here a while."

He held it up to the light. It was smaller than he remembered.

"It'll do," he said.
:? What is unusual about the story? | Words are treated as if they were objects. | The office has a system for its shelves. | The man has travelled by bus. | The woman works in an office. || A sentence cannot be handed in at a counter. This is magical realism or absurd humour.
:? What does the man really want to do? | apologise to his daughter | find an expensive object | learn to write better | complain about the bus || There was a "sorry" in the sentence, and he had worked on it for a week.
:? Why has he taken out the "because"? | An apology is stronger without an excuse. | He has forgotten what the reason for it was. | The word is difficult to pronounce. | The sentence was too short already. || "I'm sorry because …" quickly turns into an explanation of why it was not really your fault.
:? What does "It'll do" suggest? | A simple, used "sorry" is enough. | He is disappointed and gives up. | He will come back on Tuesday. | He thinks the word is too expensive. || He had planned a long sentence, but one small word can do the job.
:? What is the effect of the woman's dry, practical questions? | They make the impossible seem ordinary. | They make the reader dislike her. | They show that she does not believe him. | They show that she is new to the job. || The contrast between the tone and the content is what makes it funny and touching.
:F What other objects does she pass that hint at untold stories? | the one crutch ; the wedding dress | the counter ; the number 9 bus || Who leaves a wedding dress on a bus? The reader fills in the story.
# Weather Report
My father talked about the weather. That was what he did instead of talking.

"Wind's turning," he would say, when my mother had been crying in the bathroom. "Bit of frost tonight," when I came home from my first dance with my shoes in my hand.

The night before I left for university he stood in the doorway of my room while I packed. I folded and he watched. I could hear him looking for something.

"They say it's milder down there," he said.

"I've heard that."

"You'll want the green jumper anyway. It can turn." He came in and took it out of the wardrobe himself, and folded it, badly, with the sleeves outside. He laid it on top of everything else and pressed it down with both hands, for longer than a jumper needs.

I have been in this country for eleven years now. When people ask me what my father was like, I tell them he was a man who said he loved us every single day, and that you needed a barometer to hear it.
:? What does the father use the weather for? | to express feelings he cannot say directly | to plan his work on the farm | to make the whole family laugh when they are sad | to avoid meeting his neighbours || "That was what he did instead of talking."
:? What does "Bit of frost tonight" really refer to? | that the narrator looked sad after the dance | that the roads were dangerous to drive on that night | that the heating in the house was broken | that the narrator had forgotten a coat || The narrator came home with the shoes in one hand: something had gone wrong, and he had seen it.
:? "For longer than a jumper needs." What does the detail tell us? | It is a goodbye, not just packing. | The suitcase was far too full. | The jumper was made of thick wool. | The father was angry about the mess. || His hands say what his mouth cannot.
:? What is the metaphor of the barometer about? | You had to know how to read him. | He was interested in instruments. | His mood changed with the seasons. | He was as cold as a glass tube. || A barometer translates invisible pressure into something you can read.
:? From what point in time is the story told? | many years later, looking back | the same night, in the bedroom | the day before the dance | during the first week at university || "I have been in this country for eleven years now."
:M In which sentence do we see that the narrator already understood him that night? | "I've heard that." / I could hear him looking for something. / I folded and he watched. | 1 || You cannot literally hear someone looking for words. The narrator knows him well.
# The Interview
There were four chairs in the waiting room and three of us.

The boy in the grey suit had a leather folder. The girl by the window had a certificate for everything: sailing, first aid, Mandarin. I had my cousin's shoes, which were half a size too small, and a bus ticket home that was valid until six.

"What do your parents do?" the boy asked. He was being friendly.

"They're in transport," I said. My mother drives the number 14.

"Mine too! Shipping?"

"Something like that."

When they called my name, I walked as if the shoes were mine. The panel sat behind a long table with a jug of water in the middle. The woman on the left smiled and asked me to tell them about a time I had solved a problem.

I thought of the winter the boiler broke, and of the four of us in one bed, and of how I had worked out which bills had red letters and which could wait. I thought of the forms I fill in at night for half our street.

"In the sailing club …" I began, and heard my own voice, and stopped.

"I'm sorry," I said. "May I start again?"
:? What is "They're in transport" an example of? | a true sentence that hides something | a lie about the parents' work | a joke that nobody understands | a boast about a rich and famous family || The mother drives a bus, so it is technically true. The narrator lets the boy misunderstand.
:? What do the shoes tell us about the narrator? | The narrator is trying to fit into a world with other rules. | The narrator has just bought new shoes for the interview. | The narrator has a cousin who works at the same place. | The narrator does not care about making an impression on anyone. || Borrowed shoes that hurt: the role does not fit.
:? Why does the narrator begin to talk about a sailing club? | It seems like the kind of answer they expect. | It is the narrator's favourite hobby. | The girl by the window asked for it. | The panel wants to know all about water sports. || The narrator imitates the other candidates before stopping.
:? What does "May I start again?" suggest at the end? | The narrator will tell the truth instead. | The narrator has forgotten the question. | The narrator wants to leave the room. | The narrator will repeat the same story. || The narrator "heard my own voice": it sounded false.
:? What is the central theme? | class differences and honesty about who you are | the danger of wearing shoes that are too small | how to write a good application for a job | friendship between people of the same age || Leather folder, certificates and shipping against a bus ticket and unpaid bills.
:F Which experiences would in fact be good answers to the panel's question? | sorting the bills ; helping neighbours with forms | owning a leather folder ; sailing at weekends || The narrator has solved real problems, but does not at first believe that they count.
# An Honest Shop
When the village shop had no one to run it, they left the door open and put a box on the counter. *Take what you need. Pay what it costs.*

The first week the box was eleven pounds short. The second week, nine. In the third week there was four pounds too much, and old Mr Reece, who did the sums, counted it three times.

Nobody talked about it. But people began to notice things. Somebody swept the floor. Somebody wrote *Last one, sorry!* on the empty jam shelf. When the Harpers lost their income in the spring, a cardboard box appeared next to the other, and it said nothing at all. There were potatoes in it, and soap, and once a small wooden horse.

In June a man from a chain of supermarkets came to look at the building. He asked how they prevented theft.

"We don't," said Mr Reece.

"Then how do you know who's stealing?"

Mr Reece considered this. "I suppose," he said, "we'd have to stop wondering who's paying too much."
:? How does the shop work? | People take goods and pay without control. | People can only buy goods on certain days. | People pay with work instead of money. | People from the supermarket chain run it. || The door is open, and there is a box on the counter.
:? What does the second cardboard box contain? | gifts for a family in trouble | goods that nobody wants to buy | things that people have stolen | money for repairs to the shop || It appears when the Harpers have lost their income.
:? Why did the box "say nothing at all"? | so that nobody would feel ashamed | because nobody could find a pen | because the food was too old | so that the thief would not find it || They help without making a show of it.
:? What does Mr Reece's last line mean? | Trust has made people generous, not dishonest. | He knows exactly who the thieves are. | He is worried that the shop will soon run out of money. | He thinks people pay too little. || The man asks about thieves. Mr Reece points out that some people pay more than they have to.
:? What contrast is the story built on? | trust against control | young against old | summer against winter | town against sea || The supermarket man thinks about theft, while the village has built a community.
:? What is the function of the detail "counted it three times"? | It shows how surprised he was. | It shows that he was bad at maths. | It shows that he wanted the money. | It shows that he had nothing to do. || Four pounds too much was the last thing he had expected.
# Echo
They built the wall in one night. In the morning the street was half as long.

On our side there was the bakery and the school. On the other side there was the park, and Ines. We had been best friends since we were five.

For the first months we threw things over: a shoe, a note tied to a stone, half an apple. Then they made the wall higher.

So we knocked. Three knocks: *Are you there?* Two knocks: *Yes.* We were ten, and then twelve, and then we were too old for it, and we went on doing it. I told her about my exams in a code that had only two words.

When I was nineteen I pressed my ear to the wall one evening and knocked three times. I waited. I knocked again.

After a long time there was an answer. Two knocks, but lighter, and a little too quick.

It was a child's hand.

I stood there with my forehead against the stone. Then I did the only thing I could think of. I knocked twice.
:? What has happened to the narrator's city? | It has been divided by a wall. | It has been moved to another place. | It has been destroyed by a flood. | It has been bought by a baker. || The street is cut in two overnight. This has happened in real cities, for example Berlin in 1961.
:? What did two knocks mean? | Yes, I am here. | Are you there? | Goodbye for ever. | Help me. || Three knocks were the question, and two were the answer.
:? How does the narrator know that it is not Ines? | The knocks are lighter and too quick. | The voice behind the wall is a man's. | The answer comes much too early. | The code has been changed that week. || After years of knocking you know the other person's hand.
:? What does the narrator do in the last sentence? | says "yes, I am here" to an unknown child | asks once more whether Ines is still there | says goodbye to the wall and leaves | tries to break through the stone || The child gets the answer that the narrator had been hoping for.
:? What does the ending say about hope? | Contact can continue with someone new. | It is pointless to go on knocking. | Only the oldest friendships are worth keeping. | Children do not understand codes. || Ines is gone, but the code lives on. The title also points to this.
:? Why is the story told in such a simple style? | The simple words make the loss stand out. | The narrator does not know the language. | The author wanted to write for small children. | The narrator does not care about what happened. || Short sentences and few adjectives leave room for the reader's own feelings.
`)
}, [[FORT.hvilken, "123"], [FORT.par, "234"], [FORT.finn, "23"], [FORT.sorter, "345"], [FORT.def, "45"], [FORT.alle, "45"]]);
/* ---------- Dikt som er falt i det fri. Ordlyden er kontrollert mot Project Gutenberg og National Park Service / RPO ---------- */
const FORM = ordbank(`
sonnet | a poem of fourteen lines, often about one idea that turns | sonett | A [sonnet|bonnet|sonata] has fourteen lines.
stanza | a group of lines, separated by a space | strofe, vers | The poem has three [stanzas|statutes|stances] of four lines each.
rhyme scheme | the pattern of rhymes, for example ABAB | rimmønster | The [rhyme scheme|time frame|dream team] of the first four lines is ABAB.
irony | saying one thing while meaning another, or a result opposite to the expected | ironi | There is [irony|ivory|iron] in the fact that only the king's boast has survived.
symbol | a concrete thing that stands for an idea | symbol | The mask is a [symbol|cymbal|simple] of hidden pain.
tone | the attitude we hear in the voice of the poem | tone | The [tone|stone|toe] changes from proud to sad.
enjambment | a sentence that continues over the end of the line | linjesprang | The [enjambment|judgement|engagement] pulls the reader quickly on to the next line.
imagery | language that appeals to the senses | billedspråk | The [imagery|imaginary|emergency] is taken from the sea.
refrain | a line that comes back several times | omkved | The [refrain|terrain|refund] returns at the end of each stanza.
turn | the point where the poem changes direction | vendepunkt | The [turn|term|tune] comes with the word "yet".
`, "term");
ferd({
  id: "e12-dikt", kap: "Reading", navn: "Poems that have lasted", ikon: "14", om: "Klassiske dikt på engelsk: hva sier de, hvordan, og hvorfor leses de ennå?", lang: true, andel: .22, rask: FORM.rask,
  hint: "Put the lines into your own words first. Then look at the images.",
  forklar: () => [
    { t: "Gamle dikt kan ha uvanlig **ordstilling**. Gjør setningen om til vanlig engelsk før du tolker.", f: linjer([["Nothing beside remains."], ["→"], [["Nothing else is left.", "gronn", "dagligdags engelsk"]]]) },
    { t: "Let etter **vendepunktet** (<the turn>). Ord som <but, yet, and still> viser ofte at diktet skifter retning.", f: linjer([["Remember me …"], [["Yet", "rod", "vendepunktet"], "if you should forget me for a while …"]]) },
    { t: "**Sonetten** har 14 linjer. Rimmønsteret skrives med bokstaver: Linjer som rimer, får samme bokstav.", f: tab([["Linje", "Rim"], ["<… land,>", "A"], ["<… stone>", "B"], ["<… sand,>", "A"], ["<… frown,>", "B (nesten rim)"]]) },
    { t: "Skill mellom **dikteren** og **stemmen**. Thomas Hardy var forfatter, men stemmen i «The Man He Killed» er en vanlig soldat." },
    { t: "Du trenger ikke like diktet. Men si *hvorfor*, og vis til **ord i teksten**.", f: bokser([["Observasjon", "<The poet repeats \"we wear the mask\".>", "bla"], ["Virkning", "<The words shut the last two stanzas like a lid.>", "gronn"], ["Tolkning", "<There is no way out of the role.>", "lilla"]]) }
  ],
  tekster: tekster(`
# From "War Is Kind" (1899) by Stephen Crane
A man said to the universe:
"Sir, I exist!"
"However," replied the universe,
"The fact has not created in me
A sense of obligation."
:? What does the man expect? | that the universe should care about him | that the universe should stop expanding | that he will be paid for his work | that nobody will hear what he says || He announces himself, as if he had a right to be noticed.
:? What is the universe's answer? | It owes him nothing. | It is proud of him. | It does not believe him. | It has been waiting for him. || "A sense of obligation" is a feeling that you have a duty to do something.
:? What is comic about the universe's language? | It speaks like a polite office letter. | It speaks like a small child who is angry. | It uses slang and short forms. | It answers with a question. || The formal words "however" and "a sense of obligation" stand in contrast to the size of the question.
:? Which device makes it possible for the universe to answer? | personification | alliteration | simile | rhyme || The universe is given a human voice.
:? What view of life does the poem express? | Nature is indifferent to human beings. | Human beings are the centre of everything. | Everyone gets what they deserve in the end. | Good manners are the key to happiness. || Crane belonged to naturalism, a movement that saw humans as small and at the mercy of nature.
# "Hope" (published 1891) by Emily Dickinson
Hope is the thing with feathers
That perches in the soul,
And sings the tune without the words,
And never stops at all,

And sweetest in the gale is heard;
And sore must be the storm
That could abash the little bird
That kept so many warm.

I've heard it in the chillest land,
And on the strangest sea;
Yet, never, in extremity,
It asked a crumb of me.
:? What is hope compared to? | a bird | a storm | a song book | a crumb of bread || "The thing with feathers" that sings and sits in the soul.
:? What do we call it when a comparison runs through the whole poem? | an extended metaphor | a rhetorical question | a refrain | an understatement || Feathers, perches, sings, bird, crumb: the image is developed line by line.
:? When does the bird sing most sweetly? | when the wind is strong | when the sun is shining | when it has been fed | when nobody is listening || "Sweetest in the gale is heard." A gale is a strong wind: hard times.
:? What does the last stanza say about hope? | It helps us without asking for anything. | It disappears in the coldest countries. | It always wants something in return. | It is only found near the sea. || It never "asked a crumb of me", even "in extremity", that is, in the greatest need.
:? "Perches in the soul" means that hope … | sits there, as a bird sits on a branch. | flies away as soon as you call. | makes the soul heavy and tired. | is locked up in the body like a bird in a cage. || To perch is to sit lightly on something high.
:F Which words belong to the image of hard times? | gale ; storm ; chillest ; extremity | feathers ; tune || Against these stands the small bird that goes on singing.
# "The Man He Killed" (1902) by Thomas Hardy
"Had he and I but met
By some old ancient inn,
We should have sat us down to wet
Right many a nipperkin!

"But ranged as infantry,
And staring face to face,
I shot at him as he at me,
And killed him in his place.

"I shot him dead because—
Because he was my foe,
Just so: my foe of course he was;
That's clear enough; although

"He thought he'd 'list, perhaps,
Off-hand like—just as I—
Was out of work—had sold his traps—
No other reason why.

"Yes; quaint and curious war is!
You shoot a fellow down
You'd treat if met where any bar is,
Or help to half-a-crown."
:? Who is speaking? | a soldier who has killed a man | the man who was killed | an officer giving orders to his men | the owner of an old inn || The whole poem stands in quotation marks: a soldier is telling his story, perhaps in a pub.
:? What would have happened if they had met at an inn? | They would have had a drink together. | They would have started a fight. | They would have joined the army. | They would have ignored each other. || A nipperkin is a small measure of beer or spirits.
:? What do the dash and the repetition in "because— Because" show? | He is searching for a reason. | He is very sure of himself. | He has forgotten the war. | He is speaking to his enemy. || The hesitation reveals that "he was my foe" is not a good enough answer.
:? Why did both men join the army ("'list")? | They had no work. | They hated the enemy. | They loved adventure. | They were forced to by law. || "Was out of work—had sold his traps". Traps here means belongings.
:? What is the poem's view of war? | It makes people kill those they might have liked. | It is the best way to see the world and make friends. | It is fair, because both sides can shoot. | It gives poor men a good job for life. || "Quaint and curious" is a huge understatement.
:M Which line shows that he sees himself in the other man? | "By some old ancient inn, / Off-hand like—just as I— / That's clear enough; although | 1 || "Just as I": the enemy was in exactly the same situation.
# "Remember" (1862) by Christina Rossetti
Remember me when I am gone away,
Gone far away into the silent land;
When you can no more hold me by the hand,
Nor I half turn to go yet turning stay.
Remember me when no more day by day
You tell me of our future that you planned:
Only remember me; you understand
It will be late to counsel then or pray.
Yet if you should forget me for a while
And afterwards remember, do not grieve:
For if the darkness and corruption leave
A vestige of the thoughts that once I had,
Better by far you should forget and smile
Than that you should remember and be sad.
:? What is "the silent land"? | death | a foreign country | the countryside | sleep || It is a euphemism: a gentle word for something painful.
:? What form does the poem have? | a sonnet | free verse | a ballad | a limerick || Fourteen lines with a regular rhyme scheme.
:? Which word marks the turn? | Yet | Remember | Only | Better || Before "yet" the speaker asks to be remembered. After it, the speaker allows the other person to forget.
:? What does the speaker want most of all in the end? | that the other person should be happy | that the other person should feel guilty | that the other person should pray for her | that the other person should die as well || "Better by far you should forget and smile / Than that you should remember and be sad."
:? What is "a vestige"? | a small trace that is left | a large collection | a piece of clothing for the cold | a kind of prayer || "Vestige" is related to "investigate", which originally meant to follow tracks.
:? What does the poem say about love? | It can mean letting the other person go. | It lasts only as long as we are young. | It is the same thing as good memory. | It is destroyed by plans for the future. || She gives up her own wish for the sake of the other.
# "We Wear the Mask" (1895) by Paul Laurence Dunbar
We wear the mask that grins and lies,
It hides our cheeks and shades our eyes,—
This debt we pay to human guile;
With torn and bleeding hearts we smile,
And mouth with myriad subtleties.

Why should the world be over-wise,
In counting all our tears and sighs?
Nay, let them only see us, while
We wear the mask.

We smile, but, O great Christ, our cries
To thee from tortured souls arise.
We sing, but oh the clay is vile
Beneath our feet, and long the mile;
But let the world dream otherwise,
We wear the mask!
:? What does the mask symbolise? | the happy face people show to hide their pain | the costume that people wear at a carnival | the medicine that protects people from illness | the crown that belongs to those in power || It "grins and lies", but behind it are "torn and bleeding hearts".
:? Dunbar was the son of parents who had been enslaved. Who is most likely "we"? | African Americans in the late nineteenth century | actors at one of the large theatres in New York City | soldiers in the American Civil War | the readers of his collected poems || It was dangerous to show anger, so many had to smile. The poem can also speak to anyone who has to hide who they are.
:? What contrast runs through the poem? | the outside against the inside | summer against winter | the country against the big city | youth against old age || Smile – cries, sing – clay, mask – souls.
:? What does "Why should the world be over-wise" suggest? | The world does not really want to know. | The world is much wiser than it was before. | The world should read more books. | The world has asked for help. || There is bitterness here: Why should they learn the truth, when they do not care?
:? What is the effect of repeating "We wear the mask"? | It sounds like something that never ends. | It makes the poem lighter and more cheerful. | It tells us that the mask is beautiful. | It shows that the poet lacks other words. || As a refrain it closes the last two stanzas, and the exclamation mark at the end makes it a cry.
:F Which words describe pain? | bleeding ; tortured ; cries | grins ; dream ; sing || The bright words belong to the mask, and the dark words belong to what is behind it.
# "The New Colossus" (1883) by Emma Lazarus
Not like the brazen giant of Greek fame,
With conquering limbs astride from land to land;
Here at our sea-washed, sunset gates shall stand
A mighty woman with a torch, whose flame
Is the imprisoned lightning, and her name
Mother of Exiles. From her beacon-hand
Glows world-wide welcome; her mild eyes command
The air-bridged harbor that twin cities frame.

"Keep, ancient lands, your storied pomp!" cries she
With silent lips. "Give me your tired, your poor,
Your huddled masses yearning to breathe free,
The wretched refuse of your teeming shore.
Send these, the homeless, tempest-tost to me,
I lift my lamp beside the golden door!"
:? Which monument is the poem about? | the Statue of Liberty | the Colossus of Rhodes | Big Ben | the Lincoln Memorial || "A mighty woman with a torch" in the harbour of New York. The poem is found on a plaque inside the pedestal.
:? What is contrasted with the "brazen giant of Greek fame"? | a statue that welcomes instead of conquering | a statue that is even larger and stronger | a ship that brings tired soldiers home from war | a bridge that connects two rival cities || The old Colossus had "conquering limbs". The new one is "Mother of Exiles".
:? Who are invited? | the poor and the homeless | kings and rich merchants | soldiers and officers | artists and scientists || "Your tired, your poor, your huddled masses".
:? "With silent lips" she cries. What do we call such a combination of opposites? | a paradox | a simile | a refrain | a rhyme || A statue cannot speak, and still it "cries" a message.
:? What does "the golden door" stand for? | entry to a land of opportunity | the entrance to a gold mine | the gate of an old Greek city | the end of a person's life || It is a metaphor for America as many immigrants imagined it.
:? How can the poem be used in today's debate on immigration? | to remind people of an ideal | to prove how many have arrived | to explain how a visa works | to show that borders never existed || People quote it to point out the distance between an ideal and practice. It is a poem, not a law.
# "Ozymandias" (1818) by Percy Bysshe Shelley
I met a traveller from an antique land
Who said: Two vast and trunkless legs of stone
Stand in the desert. Near them on the sand
Half sunk, a shatter'd visage lies, whose frown
And wrinkled lip and sneer of cold command
Tell that its sculptor well those passions read
Which yet survive, stamp'd on these lifeless things,
The hand that mock'd them and the heart that fed;
And on the pedestal these words appear:
"My name is Ozymandias, king of kings:
Look on my works, ye Mighty, and despair!"
Nothing beside remains. Round the decay
Of that colossal wreck, boundless and bare
The lone and level sands stretch far away.
:? What is left of the statue? | two legs, a broken face and a pedestal | the whole of the body, but not the head | nothing except a small gold crown | a temple with many visitors || "Trunkless legs" have no body above them, and a "visage" is a face.
:? What kind of ruler was Ozymandias, judging by the face? | cold and arrogant | kind and wise | shy and frightened | young and playful || "Frown", "wrinkled lip" and "sneer of cold command".
:? What is ironic about the words on the pedestal? | The works we are told to look at are gone. | The king did not know how to write. | The words were written by the traveller. | The king was in fact not very old. || "Look on my works", but there is only sand.
:? What did Ozymandias mean by "despair"? What do the words mean to us now? | He meant: You can never equal me. We think: Even you were forgotten. | He meant: Please help my people. We think: Nobody came to help. | He meant: I am sorry for all this. We think: It was not his fault. | He meant: The desert is dangerous. We think: He was right after all. || The same word gets a new meaning when everything around it has fallen.
:? What has outlived the king's power? | the work of the artist | his army | his family | the city he built for himself || The sculptor "read" his passions well, and they "yet survive" in the stone.
:? How many storytellers are there between us and the king? | several: the speaker, the traveller and the inscription | none: the king speaks directly to us | one: only the sculptor has a voice | two: the king, who speaks first, and his queen, who answers || The distance makes the king seem even further away and smaller.
# From "I Hear America Singing" (first published 1860) by Walt Whitman
I hear America singing, the varied carols I hear,
Those of mechanics, each one singing his as it should be blithe and strong,
The carpenter singing his as he measures his plank or beam,
The mason singing his as he makes ready for work, or leaves off work,
The boatman singing what belongs to him in his boat, the deckhand singing on the steamboat deck,
The shoemaker singing as he sits on his bench, the hatter singing as he stands,
[…]
Each singing what belongs to him or her and to none else
:? Whom does Whitman write about? | ordinary working people | famous opera singers | presidents and generals | birds and animals || Carpenters, masons, shoemakers and boatmen.
:? What does the "singing" stand for? | pride in one's work and one's own voice | complaints about hard work and low pay | a competition with a prize at the end | the noise of machines in a factory || Each has his or her own song, "and to none else".
:? What form is the poem written in? | free verse | a sonnet | rhyming couplets | a limerick || No rhyme, and long lines of different lengths. Whitman is often called the father of free verse.
:? What is the effect of the long list? | It gives everyone a place in the picture. | It makes the poem look like a shopping list. | It shows that one job is the best. | It hides how many people are working. || The catalogue is democratic: nobody is more important than anyone else.
:? The poem was published in 1860. Who is missing from the picture? | the enslaved people in the South | those who worked on ships | those who built houses and bridges | those who worked with wood || About four million people were enslaved at the time, and the lines above do not mention them. (The full poem also has the songs of a mother and a young wife.)
:F Which features are typical of Whitman's style here? | lists ; repeated sentence patterns ; everyday subjects | a strict rhyme scheme ; very short lines || "The … singing … as he …" is repeated like a chorus.
`)
}, [[FORM.defOrd, "123"], [FORM.ordDef, "234"], [FORM.hull, "123"], [FORM.par, "345"], [FORM.skriv, "45"]]);
/* ---------- Fagtekster ---------- */
const DELAR = eksbank({ aim: "what the study wants to find out", method: "how it was done", result: "what they found", discussion: "what the results may mean, and their limits" }, `
The purpose of this study was to find out whether music affects concentration. | aim | "the purpose"
Sixty students solved the same task, half of them in silence. | method | how the study was carried out
Those who worked in silence made 20 per cent fewer mistakes. | result | a finding, without interpretation
The effect may be weaker for people who are used to working with music. | discussion | "may": the writers interpret and limit
We wanted to know why bees avoid certain fields. | aim | the question behind the study
The temperature was measured every hour for thirty days. | method | the procedure
No difference was found between the two groups. | result | also no difference is a result
Since only one school took part, the findings cannot be generalised. | discussion | a limitation
This article examines how advertising influences children's choice of food. | aim | "examines"
Participants filled in a questionnaire before and after the course. | method | how the data were collected
On average, reaction time increased by 0.3 seconds. | result | a figure
Further research with a larger sample is needed. | discussion | typical of the last paragraph
`, { hva: "part of a research article", spm: "Which part of a research article does this come from?", finn: "Which sentence belongs to this part: #?", sort: "Sort the sentences.", hint: "Is it a question, a procedure, a finding or an interpretation?" });
ferd({
  id: "e12-fagtekst", kap: "Reading", navn: "Texts from other subjects", ikon: "Fig.", om: "Les om medisin, økonomi, psykologi og statistikk på engelsk.", lang: true, andel: .25, rask: DELAR.rask,
  hint: "Find the main claim in the first or last paragraph, and the evidence in between.",
  forklar: () => [
    { t: "Fagtekster leses ikke fra første til siste ord. Les **tittel, innledning og avslutning** først. Da vet du hva du skal se etter.", f: bokser([["1 Skim", "Tittel, sammendrag, overskrifter, figurer", "bla"], ["2 Spør", "Hva vil jeg vite?", "gronn"], ["3 Les nøye", "Bare delene som svarer på spørsmålet", "lilla"]]) },
    { t: "Forskningsartikler har nesten alltid samme oppbygging.", f: tab([["Del", "Spørsmål"], ["<Introduction>", "Hva vil de finne ut?"], ["<Method>", "Hvordan gjorde de det?"], ["<Results>", "Hva fant de?"], ["<Discussion>", "Hva betyr det?"]]) },
    { t: "Pass på forskjellen mellom **sammenheng** (<correlation>) og **årsak** (<causation>). At to ting følges ad, beviser ikke at den ene skaper den andre.", f: linjer([[["ice cream", "bla", "øker om sommeren"], "↔", ["drowning", "rod", "øker om sommeren"]], ["←", ["summer", "oransje", "den egentlige årsaken"], "→"]]) },
    { t: "Møter du et ukjent ord, se om teksten **forklarer det selv**: etter komma, i parentes eller med <that is>.", f: ark("Bacteria can become **resistant**, that is, able to survive the medicine.") }
  ],
  tekster: tekster(`
# History of medicine: The Pump on Broad Street
In late August 1854, people in Soho in London began to die of cholera. Within ten days about five hundred were dead.

Most doctors believed that the disease was spread by *miasma*, that is, bad air. John Snow, a physician, suspected the water. He went from door to door and marked the deaths on a map. The deaths clustered around one public water pump in Broad Street.

Even the exceptions supported his idea. Workers at a nearby brewery were hardly affected; they drank beer. A woman who lived far away had died; she had the water sent to her because she liked the taste.

Snow persuaded the local authorities to remove the handle of the pump. By then the outbreak was already slowing down, so we cannot say for certain that this stopped it. But his way of thinking changed medicine. He is often called one of the fathers of epidemiology, the study of how diseases spread.
:? What did most doctors believe at the time? | Cholera came from bad air. | Cholera came from the water. | Cholera came from beer. | Cholera came from a map. || They called the bad air "miasma".
:? Why are the brewery workers important to Snow's argument? | They did not drink from the pump, and few of them fell ill. | They were the first people in the area who died of cholera. | They told him where he could find the best map of London. | They believed that the bad air came from the brewery. || Exceptions that fit the theory make it stronger.
:? What caution does the text express? | Removing the handle may not have ended the outbreak. | The map of the deaths may have been wrong. | The disease may not have been cholera after all. | The woman far away may have died of something else. || The outbreak "was already slowing down".
:? What is "epidemiology"? | the study of how diseases spread | the study of water in large cities | the study of old maps and streets | the study of bad air || The text explains the term after the comma.
:? What was new about Snow's method? | He looked for a pattern in where people had died. | He tested a new medicine on people who were ill. | He asked other doctors to vote on the cause. | He built a new pump in another street. || Today we would call it data visualisation.
# Economics: The Price of a Free Evening
Economists have an expression that annoys other people: "There is no such thing as a free lunch." They mean that every choice has a cost, even when no money changes hands.

Suppose you spend a Saturday evening playing a game that costs nothing. What did it cost you? The answer is whatever you would otherwise have done: the shift at the café, the film with a friend, eight hours of sleep. Economists call this the *opportunity cost*: the value of the best alternative that you gave up.

The idea explains things that otherwise seem strange. Why do many people stay at school when unemployment is high? Because the opportunity cost of studying is lower: there are few jobs to give up. Why do busy lawyers pay others to paint their houses, even if they are good painters? Because an hour with a brush costs them an hour of legal work.
:? What is opportunity cost? | the value of the best alternative you give up | the price you have to pay for a ticket to an event | the money you save by staying at home | the cost of trying to find a better job || Only the best alternative counts, not all of them.
:? What does "There is no such thing as a free lunch" mean? | Everything has a cost, even if you pay nothing. | Restaurants should not give away free food. | You should always bring your own lunch to work. | Economists are often invited to lunch. || The cost can be time, or something else you could have done.
:? Why do more people study when unemployment is high? | They give up less by studying. | Schools become cheaper. | They have more money to spend. | Employers demand it. || If there are no jobs anyway, the alternative is worth less.
:? What does the example of the lawyer show? | It can pay to buy services you could do yourself. | Lawyers are usually bad at painting houses. | Painting a house is more valuable than legal work. | Lawyers ought to work fewer hours a week. || An hour of legal work is worth more than the painter costs.
:? Which of these is an example of opportunity cost? | the concert you missed because you worked | the ticket you bought for the concert | the money you earned at work | the bus ticket that you needed to get to work || It is what you gave up, not what you paid.
# Statistics: The Missing Planes
During the Second World War, the story goes, the American military wanted to protect its bombers with more armour. Armour is heavy, so it could not cover everything. The officers studied the planes that came back and counted the bullet holes. There were many in the wings and the body, but few in the engines. The conclusion seemed obvious: put the armour where the holes are.

The statistician Abraham Wald saw it differently. The officers had only looked at the planes that *returned*. A plane with holes in the wings could evidently still fly. The planes that were hit in the engine were missing from the data, because they had been lost. The armour, Wald argued, should go where the holes were not.

The mistake is called *survivorship bias*. We make it all the time. We hear about the famous founders who left university without a degree, but never about the thousands who did the same and failed.
:? What did the officers want to do at first? | put armour where they saw the most holes | put armour only around the engines | build planes without any armour at all | stop sending bombers to Europe || It seemed logical, but it was wrong.
:? Why were there few holes in the engines of the planes they studied? | Planes that were hit there did not come back. | The enemy never aimed at the engines. | The engines were already well protected. | The officers had forgotten to count the holes there. || The most important data were missing.
:? What is survivorship bias? | drawing conclusions only from those who made it | believing that everybody has the same chance | being afraid of data that you do not understand | counting the same thing twice by mistake || We forget those who are not there to be counted.
:? How does the example of the founders fit the pattern? | We only see the few who succeeded. | They had also been pilots in the war. | They protected their companies well. | We know exactly how many failed. || The failures do not become famous, so they are missing from our "data".
:? "This building is from 1700. They built better in those days." What would Wald say? | We only see the old buildings that have survived. | It must have been built by a statistician. | Old buildings have fewer holes in them than new ones. | It proves that modern houses are badly built. || The bad houses from 1700 fell down long ago.
# Biology: An Arms Race We May Lose
When Alexander Fleming received the Nobel Prize in 1945 for the discovery of penicillin, he used his lecture to give a warning. If people took too little of the medicine, he said, it would be enough to "educate" the bacteria to resist it.

"Educate" is a joke, of course, since bacteria do not think. What happens is natural selection. In any large population of bacteria a few may, by chance, have a mutation that helps them to survive the drug. When the medicine kills the others, the survivors have more space and food, and they multiply. Every time we use an antibiotic, we give the resistant ones an advantage.

This is why doctors do not give antibiotics for a cold. Colds are caused by viruses, and antibiotics have no effect on them. The pill does not help the patient, but it does help the resistant bacteria.
:? What did Fleming warn about in 1945? | that bacteria could become resistant | that penicillin was poisonous | that the medicine would be too expensive | that viruses were more dangerous || He saw the problem at the very beginning.
:? Why does the writer comment on the word "educate"? | It suggests that bacteria can learn. | It is too difficult for the readers. | It is not found in any dictionary. | It is an American expression. || The change takes place through natural selection, not learning.
:? How does resistance spread, according to the text? | The survivors multiply when the others die. | The bacteria copy each other's behaviour. | The medicine changes into a poison. | The patient's body becomes weaker. || Those with a lucky mutation get more room and food.
:? Why do antibiotics not work against colds? | Colds are caused by viruses. | Colds last for too short a time. | Colds are caused by resistant bacteria. | Colds are not a real illness. || Antibiotics attack bacteria, not viruses.
:? What does the title "An Arms Race We May Lose" compare medicine to? | a competition between two military powers | a race between athletes at the Olympics | a fight between a doctor and a patient | a game where nobody knows the rules || We make new weapons, and the bacteria "answer" with new defences.
:M Which sentence explains the mechanism behind resistance? | This is why doctors do not give antibiotics for a cold. / When the medicine kills the others, the survivors have more space and food, and they multiply. / He used his lecture to give a warning. | 1 || It explains how, not only that.
# Psychology: The Shape of Forgetting
Around 1880 the German psychologist Hermann Ebbinghaus carried out an experiment with only one participant: himself. He learned long lists of meaningless syllables, such as *zof* and *wub*, and tested how much he remembered after different periods of time.

The result is known as the forgetting curve. Most of what we forget disappears quickly, within the first hours and days. What is left after that fades more slowly.

He also found something more encouraging. Each time he went back to a list, it took less time to learn it again, and the curve became flatter. Several short sessions spread over days were better than one long session. Psychologists now call this the *spacing effect*, and it has been confirmed in hundreds of studies. Even so, many students still prefer to study everything the night before.
:? What was unusual about Ebbinghaus' experiment? | He tested only himself. | He tested only children. | He did not write anything down. | He used only real words. || A sample of one would normally be a weakness, but later studies have confirmed the findings.
:? What does the forgetting curve show? | We forget most in the beginning, then more slowly. | We forget nothing until several weeks have passed. | We forget at the same speed all the time. | We forget more slowly the less we have slept. || The curve falls steeply first and then levels out.
:? What is the spacing effect? | Short sessions over time work better than one long one. | Students who sit far apart learn more than others. | Large spaces between words make them easier to read. | Long sessions the night before give the best results. || It is one of the best documented findings in the psychology of learning.
:? Why did he use meaningless syllables? | so that earlier knowledge would not help him | because he did not know enough words in German | because they were easier to pronounce | so that nobody else could copy the study || If the words meant something, some would be easier to remember than others.
:? What is the tone of the last sentence? | gently ironic | deeply worried | angry | formal and neutral || We know what works, and we do the opposite.
# Geography: Why Cities Are Hotter
On a warm summer night the centre of a large city can be several degrees warmer than the countryside around it. Geographers call this the *urban heat island*.

There are several causes. Dark surfaces such as asphalt absorb sunlight during the day and give off heat at night. Tall buildings trap warm air between them. Cars, factories and air conditioners add heat of their own. And there are fewer trees. Trees do not only give shade; they also release water vapour, which cools the air.

The heat is not evenly distributed. Studies of American cities have shown that poorer neighbourhoods often have fewer trees and higher temperatures than richer ones in the same city. A map of heat is often also a map of income. That makes the question of where to plant trees a question of justice as well.
:? What is an urban heat island? | a city that is warmer than its surroundings | an island with a warm climate and few people | a park in the middle of a large town | a map that shows the temperature || The difference is often greatest at night.
:? Why does asphalt make cities warmer? | It stores heat and releases it later. | It blocks the wind from the sea. | It produces warm water vapour at night. | It reflects all the sunlight. || Dark surfaces absorb more of the sunlight than light ones.
:F In what ways do trees cool the city? | They give shade. ; They release water vapour. | They trap warm air. ; They absorb the noise. || The water vapour takes heat from the air, just as sweat cools your skin.
:? "A map of heat is often also a map of income." What does this mean? | Poorer areas tend to be warmer. | Rich people move to warm countries. | Maps are expensive to produce. | Warm areas earn more money. || Fewer trees and more asphalt are often found where people have the least money.
:? How does the text move? | from a natural phenomenon to a political question | from a personal story to a scientific law | from the present to the distant past | from a solution to a description of the problem || It ends with justice: Who gets the shade?
# Law: Innocent Until Proven Guilty
In most democratic countries a person accused of a crime is presumed innocent. The accused does not have to prove anything. The burden of proof lies with the prosecution, that is, the side that brings the case on behalf of the state.

In English-speaking countries the standard in criminal cases is high: guilt must be proved "beyond reasonable doubt". It is not enough that the accused is *probably* guilty. In civil cases, for example between two neighbours, the standard is lower. There it is enough that one version is more likely than the other.

The consequence is uncomfortable: some guilty people go free. The English judge William Blackstone defended this in the 1760s. It is better, he wrote, that ten guilty persons escape than that one innocent suffer.
:? Who has the burden of proof in a criminal case? | the prosecution | the accused | the witness | the judge and jury || The state must prove that the accused is guilty.
:? When is it enough that something is more likely than not? | in civil cases | in criminal cases | in all cases | in no cases || Two neighbours who disagree about a fence, for instance.
:? What does "beyond reasonable doubt" demand? | very strong evidence | one good witness | a confession from the accused | that nobody asks any questions || "Probably guilty" is not enough.
:? What was Blackstone's point? | Punishing the innocent is worse than letting the guilty go. | Ten witnesses are always better than one in a court. | Guilty people will sooner or later be punished by somebody else. | Judges ought to be stricter with those who are accused. || Every system makes mistakes. The question is which mistakes we prefer.
:? What is the function of "that is" in the first paragraph? | It introduces an explanation of a term. | It introduces an objection to the main claim. | It introduces a quotation. | It introduces a conclusion. || "The prosecution, that is, the side that brings the case …"
# Media studies: The Invisible Editor
In a newspaper an editor decides what goes on the front page. In a social media feed the decision is made by an algorithm, a set of rules that a computer follows.

The algorithm does not ask what is true or important. In many cases it asks what is likely to keep you there. It registers what you stop at, what you like and what you share, and then it gives you more of it.

Researchers disagree about the consequences. Some have warned of *filter bubbles*, in which people never meet views other than their own. Others have found that most people do meet opposing views online, but that these are often shown in their angriest form. In both cases there is a problem: the picture we get of the people we disagree with is not one they would recognise.
:? What does the algorithm in the text try to do? | keep users on the platform | find the most truthful news | write articles for newspapers | protect users from angry people || It "asks what is likely to keep you there".
:? What is a filter bubble? | a situation where you only meet your own views | a program that removes viruses from a computer | a group of researchers who disagree | a front page that is designed by an editor || The term was popularised in 2011 by the activist Eli Pariser.
:? What do the two groups of researchers disagree about? | whether people meet opposing views online | whether algorithms actually exist | whether newspapers should have editors at all | whether social media should be free || One group fears bubbles. The other finds that we do meet the others, but often at their worst.
:? What do both views have in common? | We get a distorted picture of our opponents. | We should stop using social media altogether. | Newspapers are better than social media. | People have become angrier than before. || "The picture … is not one they would recognise."
:? Why is the title "The Invisible Editor" fitting? | Someone chooses for us, but we do not notice it. | Newspaper editors have become harder and harder to find. | The algorithm was invented by an editor. | The editor of the text is anonymous. || The algorithm does the job of an editor without being seen.
`)
}, [[DELAR.hvilken, "123"], [DELAR.sorter, "2345"], [DELAR.alle, "45"], [DELAR.par, "234"], [DELAR.finn, "12"]], `
12P Match the signal with what follows. | for instance = an example ; that is = an explanation ; however = an objection ; consequently = a result || These small words are the road signs of academic texts.
34? You need one fact from a 30-page report. What do you do? | use the table of contents and the search function | read every page carefully from the beginning | read only the last page and hope for the best | ask someone else to read the whole report for you || Scanning: you search for one particular thing.
45R Put the parts of a scientific article in the usual order. | Abstract / Introduction / Method / Results / Discussion / References || The abstract is a short summary that comes first.
5? A study finds that people who own books live longer. Which conclusion is justified? | There is a link, but we do not know the cause. | Buying books will make you live longer. | People who live long become interested in books. | The study must have been done incorrectly. || Perhaps education or income explains both.
`, 2);
/* ---------- Retorikk ---------- */
const VIRK = eksbank({ anaphora: "the same words at the beginning of several sentences", tricolon: "three parallel parts in a row", antithesis: "opposites placed in the same structure", "rhetorical question": "a question that does not expect an answer", "direct address": "the speaker talks straight to the audience: you, friends, my fellow citizens", metaphor: "one thing is described as another", understatement: "saying less than you mean" }, `
We will not wait. We will not whisper. We will not beg. We will not go home. | anaphora | "We will not" begins every sentence
We need courage, patience and hope. | tricolon | three nouns in a row
They promised us everything and gave us nothing. | antithesis | promised – gave, everything – nothing
How many more winters must we wait? | rhetorical question | nobody expects a number
You, in the back row, will be running this country one day. | direct address | the speaker points someone out
Our schools are the engine room of democracy. | metaphor | schools are called an engine room
Losing both the house and the job in one week was not ideal. | understatement | "not ideal" is far too weak
It was here we met. It was here we forgave. | anaphora | "It was here we" at the start of both sentences
A railway we can use, a hospital we can trust, a school we can be proud of. | tricolon | three parallel phrases
Not a gift from the few, but a right for the many. | antithesis | gift – right, few – many
Is that the kind of town we want to be? | rhetorical question | the answer is meant to be no
Friends, look at the person sitting next to you. | direct address | the audience is spoken to directly
Doubt is the rust that eats the machine from inside. | metaphor | doubt is called rust
Crossing the Atlantic alone in a rowing boat was a bit tiring. | understatement | "a bit tiring" hides a huge effort
Some call it silence. Some call it peace. | anaphora | "Some call it" at the start of both sentences
My fellow citizens, the choice is yours. | direct address | the speaker turns straight to the audience
`, { hva: "rhetorical device", sort: "Sort the examples by device.", hint: "Look for repetition, opposites, threes and questions." });
ferd({
  id: "e12-retorikk", kap: "Reading", navn: "Speeches and rhetoric", ikon: "×3", om: "Hvordan taler virker: gjentakelse, tretall, kontrast og tillit.", lang: true, andel: .5, rask: VIRK.rask,
  hint: "Read it aloud. Where does your voice rise?",
  forklar: () => [
    { t: "En tale skal **høres**, ikke leses. Lytteren kan ikke bla tilbake. Derfor bruker gode talere gjentakelser, korte setninger og tydelige bilder.", f: linjer([[["We will not wait.", "bla"]], [["We will not whisper.", "bla"]], [["We will not go home.", "rod", "det sterkeste sist"]]]) },
    { t: "**Tretallsregelen** (<tricolon>): Tre ledd føles helt. To er for lite, fire er en liste.", f: bokser([["Trapp", "Sett det sterkeste leddet til slutt: <for our town, for our children, for our future>", "bla"]]) },
    { t: "**Antitese** stiller motsetninger opp i samme form. Da blir forskjellen lett å høre.", f: spalter([["<promised us>", "gronn", ["<bridges>"]], ["<gave us>", "rod", ["<walls>"]]]) },
    { t: "Når du analyserer en tale, spør du alltid etter **situasjonen**: Hvem taler til hvem, når, og hva vil taleren oppnå? Det kalles <the rhetorical situation>.", f: tab([["Spørsmål", "Eksempel"], ["<speaker>", "elevrådsleder"], ["<audience>", "bekymrede foreldre"], ["<purpose>", "få støtte til et forslag"], ["<occasion>", "etter en ulykke ved skolen"]]) },
    { t: "Vanlig feil: å lage en liste over virkemidler. Navnet på virkemiddelet er bare begynnelsen. Forklar **hva det gjør** med tilhørerne.", f: feilrett([["The speaker uses anaphora.", "By repeating \"We will not\", the speaker turns a tired crowd into one voice."]]) }
  ],
  tekster: tekster(`
# Speech to the parents, spring meeting
Good evening. My name is Priya, and I am head of the student council. I am also the girl who was standing at the crossing on the third of March.

You have read about it. A boy, a car, a broken leg. "It could have been worse," the paper said. It could. Next time it will be.

I am not here to blame the driver. I am not here to blame the council. I am here because four hundred of us cross that road twice a day, and because we have asked for a light three times. The first time we were told that it was being considered. The second time we were told that it was expensive. The third time we were not told anything.

A traffic light costs money. I know that. But look at the person sitting next to you, and tell me what their child is worth.

We do not need your sympathy. We need your signature. The list is by the door.
:? What does Priya want the parents to do? | sign a petition for a traffic light | drive their children to school | pay for the new traffic light themselves | forgive the driver of the car || "We need your signature. The list is by the door."
:? How does she build ethos in the first paragraph? | She has a role, and she was there herself. | She is older and wiser than the audience. | She refers to several research reports. | She apologises for being so nervous. || Head of the student council and an eyewitness.
:? "It could have been worse. … It could. Next time it will be." What is the effect? | She turns a comforting phrase into a warning. | She agrees with the newspaper completely. | She makes the audience laugh at the driver. | She shows that she cannot predict the future. || Three short sentences, and the comfort has gone.
:? How does she describe the council's three answers? | from politeness to silence | from anger to understanding | from a no to a clear yes | from a letter to a visit || "Being considered", "expensive" and then nothing at all.
:? Which device is "We do not need your sympathy. We need your signature"? | antithesis | understatement | rhetorical question | simile || Sympathy against signature: feelings against action. The s-sounds also help us to remember it.
:F Which appeals does she use? | ethos ; pathos ; logos | none of them || Her role and experience (ethos), "what their child is worth" (pathos), and four hundred students twice a day (logos).
# Farewell to the ferry
Friends. Neighbours. Those of you who are only here for the sausages.

For sixty-one years the ferry has crossed this fjord. It has carried cows and coffins, brides and bicycles. It carried me when I was three days old, and I am told that I complained all the way.

Tomorrow the bridge opens. The bridge is faster. The bridge is cheaper. The bridge does not stop for fog, and it does not stop for coffee. I voted for the bridge.

But nobody has ever fallen in love on a bridge at ninety kilometres an hour.

So before we cut the ribbon and drive into the future, I would like us to stand still for one minute and listen. That sound is the engine. My father used to say that you could set your watch by it. You couldn't. It was always late. And we were always glad to see it.
:? What is the occasion? | the last day of a ferry | the opening of a sausage shop | a wedding on a boat | the speaker's birthday || "Tomorrow the bridge opens."
:? What is the speaker's attitude to the bridge? | It is sensible, but something is lost. | It is a terrible mistake for the area. | It is ugly and much too expensive. | It is perfect, and the ferry was useless. || "I voted for the bridge. But …"
:? What does "cows and coffins, brides and bicycles" show? | The ferry has been a part of all of life. | The ferry was mainly used for animals. | The ferry was dirty and overloaded. | The ferry was used only on special days. || From birth to death, from work to celebration. Note the alliteration: c–c, b–b.
:? Why does the speaker mention the sausages? | Humour makes the audience relax and listen. | The speaker is hungry and wants to finish. | The sausages are the real reason for the speech. | The speaker is angry at those who are eating. || A joke at the beginning creates contact and builds ethos.
:? How does the speaker turn the ending? | from "always late" to "always glad to see it" | from "glad to see it" to "never on time" | from the bridge to the price of coffee | from the father's ferry to the speaker's own children || A fault becomes a declaration of love.
:? Which device is used in "The bridge is faster. The bridge is cheaper."? | anaphora | antithesis | understatement | rhetorical question || The same beginning in several sentences makes the list of advantages sound almost mechanical.
# The candidate
My opponent has been in politics for twenty-six years. Twenty-six years! And what do we have to show for it? A hospital without doctors. A railway without trains. A promise without a date.

He says that I have no experience. He is right. I have no experience of losing other people's money. I have no experience of answering a question with another question.

What I do have is a job. I have worked nights at that hospital for eleven years. I know what the corridor smells like at four in the morning, and I know the names of those who lie there.

They will tell you that nothing can be done. They will tell you that it's complicated. It is complicated. So is a human heart, and we operate on those.
:? What is the speaker's profession? | hospital worker | train driver | professional politician | teacher || "I have worked nights at that hospital for eleven years."
:? What is the pattern in "A hospital without doctors. A railway without trains. A promise without a date."? | tricolon with a surprising last part | a rhetorical question with an answer | a metaphor followed by an explanation | an understatement about hospitals || Two concrete things and then something abstract, which hits the opponent personally.
:? How does the speaker handle the criticism about experience? | admits it and turns it into an advantage | denies it and becomes angry | ignores it and changes the subject | blames the hospital and the people who lead it || "He is right. I have no experience of losing other people's money."
:? What is the comparison with the heart meant to show? | that difficult things can be done | that politics is dangerous to your health | that the opponent has a weak heart | that doctors should lead the country || "It is complicated. So is a human heart, and we operate on those."
:? What should a critical listener ask for? | what the candidate actually plans to do | how old the candidate is | what the corridor smells like | why the opponent is not present at the meeting || The speech is strong on feelings and criticism, but it contains no concrete proposals.
:? Which appeal does the third paragraph mainly build? | ethos | logos | neither of them | statistics || Experience from the ward makes the candidate credible on this issue.
# To those who left early
I want to say something about the people who are not here tonight.

When we started this choir there were forty of us. Tonight we are twenty-two, and we have just sung for a full house, and I am so proud that I could burst. But I keep seeing the empty places.

Some moved. Some had children. Some stopped coming, and we never asked why. I think about that. We were very good at saying "You're always welcome". We were less good at picking up the phone.

So here is my toast. Not to those who sang tonight. You have had your applause. Here is to those who sang the first note and never heard the last one. And here is to the phone. It's not that heavy.
:? What is the occasion of the speech? | a celebration after a successful concert | the first rehearsal of a new choir | the funeral of someone who sang with them for years | a meeting about money || "We have just sung for a full house", and the speaker is giving a toast.
:? What does the speaker regret? | that they did not contact those who disappeared | that the concert did not go as planned | that there were too many in the choir at first | that some of the members could not sing || "We never asked why."
:? What does "It's not that heavy" mean? | It is easy to call someone. | The phone is a new model. | The choir should buy phones. | It is hard to lift an old phone. || An understatement with a sting: we could have done it.
:? What is unusual about the toast? | It honours those who are not present. | It is given before the concert begins. | It is given by someone outside the choir. | It is sung by the whole choir. || The expected toast would be to the singers of the evening.
:? What does the contrast between "the first note" and "the last one" do? | It reminds us who made the success possible. | It explains how a piece of music is built up. | It shows that the concert was too long. | It criticises the audience for coming late. || Those who began are also part of the result.
`)
}, [[VIRK.hvilken, "123"], [VIRK.finn, "123"], [VIRK.sorter, "2345"], [VIRK.alle, "45"], [VIRK.par, "345"], [VIRK.def, "4"]], `
23? What makes the last item in a tricolon special? | It is usually the strongest or the most surprising. | It is usually shorter and less important than the others. | It always has to rhyme with the first item in the list. | It should be a question that the audience can answer. || The listener expects the third part, so that is where you place your point.
34R Order the items so that the tricolon builds up. | for our street, / for our city, / for our planet || From small to large. The climax comes at the end.
34R Order the items so that the tricolon builds up. | It cost us days, / it cost us years, / it cost us a whole lifetime. || From short to long. The heaviest loss comes last.
45? What is the best analytical sentence? | The repeated "They told us" makes the broken promises sound like a list of charges. | The speech has a lot of repetition in it, and repetition is a rhetorical device. | The speaker says "They told us" three times in the second paragraph of the speech. | The speech is effective because it is very good and has many devices in it. || It names the device, quotes it and explains the effect.
45P Match the part of the rhetorical situation with the question. | speaker = Who is talking, and why should we trust them? ; audience = Who is listening, and what do they already believe? ; purpose = What does the speaker want to achieve? ; occasion = Why is this being said now? || The same words can work well in one situation and badly in another.
`, 3);
}
