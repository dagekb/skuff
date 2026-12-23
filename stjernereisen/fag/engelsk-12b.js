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

/* ============================================================ ENGLISH IN THE WORLD ============================================================ */
const BRAM = R(`
flat | apartment | a home on one floor of a building
lift | elevator | it carries people between the floors
lorry | truck | a large vehicle for goods
pavement | sidewalk | where you walk beside the road
petrol | gas | what you put in a car
queue | line | people waiting one behind the other
rubbish | trash | things you throw away
aubergine | eggplant | a large, dark purple vegetable
holiday | vacation | time off from work
trousers | pants | clothes for your legs
biscuit | cookie | a small, sweet, dry cake
crisps | chips | thin slices of fried potato in a bag
chemist's | drugstore | a shop where you buy medicine
motorway | freeway | a large road with several lanes
nappy | diaper | what babies wear
torch | flashlight | a small lamp you carry
postcode | zip code | numbers or letters in an address
solicitor | attorney | a person who gives legal help
`);
const VARI = eksbank({ "Scottish English": "spoken in Scotland, with words from Scots and Gaelic", "Irish English": "spoken in Ireland, with traces of the Irish language", "Australian English": "known for its short forms ending in -ie and -o", "Indian English": "used in India beside Hindi and many other languages", "South African English": "with words from Afrikaans and African languages" }, `
It's a wee bit cold today, aye. | Scottish English | "wee" = small, "aye" = yes
See you this arvo at the servo, mate. | Australian English | arvo = afternoon, servo = service station
Can we prepone the meeting to Tuesday? | Indian English | "prepone" = move to an earlier time, the opposite of postpone
Turn left at the second robot. | South African English | a "robot" is a traffic light
I'm after losing my keys. | Irish English | = I have just lost my keys, a pattern from Irish
The bairns are playing by the loch. | Scottish English | bairn = child, loch = lake
Chuck another sausage on the barbie. | Australian English | barbie = barbecue
The film has earned five crore rupees. | Indian English | a crore = ten million
Come round for a braai on Saturday. | South African English | braai = barbecue, from Afrikaans
How was the party? Ah, it was great craic. | Irish English | craic = fun, good company
What a dreich day: grey, wet and cold. | Scottish English | dreich = dull and gloomy
We stopped for brekkie before the long drive. | Australian English | brekkie = breakfast
The house costs forty lakh. | Indian English | a lakh = one hundred thousand
Put your bags in the back of the bakkie. | South African English | bakkie = pickup truck
`, { hva: "variety", spm: "Which variety of English is this most typical of?", finn: "Which sentence is typical of #?", sort: "Sort the sentences by variety.", hint: "Look for the unusual word. Where have you met it?" });
const vBE = (r, n) => { const x = r.av(vindu(BRAM, n)), am = r.sjanse(.5), a = am ? x[1] : x[0]; return V(`What is the ${am ? "American" : "British"} word for this? ¤ ${stor(x[2])}`, a, [am ? x[0] : x[1], ...andre(r, BRAM.filter(y => y !== x).map(y => y[am ? 1 : 0]), a, 2)], `British: ${x[0]}. American: ${x[1]}.`, { hint: am ? `In Britain it is called "${x[0]}".` : `In the USA it is called "${x[1]}".` }); };
ferd({
  id: "e12-varianter", kap: "English in the world", navn: "Varieties of English", ikon: "UK/US", om: "Britisk, amerikansk, skotsk, irsk, australsk, indisk og sørafrikansk engelsk.", rask: r => { const x = r.av(BRAM); return { q: en(`American word for "${x[0]}"`), svar: x[1], feil: andre(r, BRAM.map(y => y[1]), x[1], 3) }; },
  hint: "No variety is wrong. Ask where, when and by whom it is used.",
  forklar: () => [
    { t: "Det finnes ikke *ett* riktig engelsk. Det finnes mange **varianter**, og alle har regler. Skillet går mellom ordforråd, uttale, staving og grammatikk.", f: tab([["", "Britisk", "Amerikansk"], ["Ord", "<lift>", "<elevator>"], ["Staving", "<colour, centre>", "<color, center>"], ["Grammatikk", "<Have you eaten yet?>", "<Did you eat yet?>"], ["Uttale", "r er ofte stum i <car>", "r høres i <car>"]]) },
    { t: "En **aksent** er bare uttale. En **dialekt** er uttale *og* egne ord og egen grammatikk.", f: bokser([["<accent>", "<bath> med lang a i London, med kort a i Leeds", "bla"], ["<dialect>", "<I'm after losing my keys> (irsk) = <I have just lost my keys>", "gronn"]]) },
    { t: "Folk blir dømt etter hvordan de snakker. I Storbritannia var <Received Pronunciation> lenge tegnet på makt, selv om bare noen få prosent snakker slik. Slike holdninger handler om **mennesker**, ikke om språket.", f: linjer([[["«pen» uttale", "bla"], "→", ["klasse og makt", "rod", "ikke språklig kvalitet"]]]) },
    { t: "Mange skifter mellom varianter etter hvem de snakker med. Det kalles <code-switching>, og du gjør det selv: med venner, på jobb og i en tale." },
    { t: "Vanlig feil: å blande. Velg **én** variant i en tekst, og hold deg til den. Ikke skriv <colour> og <center> i samme avsnitt.", f: feilrett([["The color of the theatre", "The colour of the theatre / The color of the theater"]]) }
  ]
}, [[vBE, "123"], [VARI.hvilken, "123"], [VARI.sorter, "345"], [VARI.par, "234"], [VARI.finn, "23"],
  [(r, n) => { const l = r.trekk(vindu(BRAM, n), 5); return PA("Match the British word with the American one.", l.map(x => [x[0], x[1]]), l.map(x => `${stor(x[2])}: ${x[0]} (UK), ${x[1]} (US)`)); }, "12"],
  [(r, n) => { const l = r.trekk(BRAM, 6); return SO("British or American?", ["British", "American"], l.map((x, i) => i % 2 ? [x[1], 1] : [x[0], 0]), l.map(x => `${x[0]} (UK) = ${x[1]} (US)`)); }, "12"]
], `
23? Which spelling is British? | defence | defense | center | traveler || British: defence, centre, traveller. American: defense, center, traveler.
23? An American writes 04/05/2030. Which date is it? | 5 April | 4 May | 4 April | 5 May || Americans put the month first. To avoid misunderstandings, write the month as a word.
3K British or American grammar? | British: Have you had lunch yet? ; at the weekend ; I've just seen her | American: Did you have lunch yet? ; on the weekend ; I just saw her || Americans often use the simple past where the British use the present perfect.
34? Which sentence shows the difference between an accent and a dialect? | An accent is only pronunciation; a dialect also has its own words and grammar. | An accent is spoken in the country; a dialect is spoken in large cities. | An accent is wrong; a dialect is accepted by teachers, newspapers and dictionaries. | An accent can be learned; a dialect is something you are born with. || You can speak standard English with a Scottish accent.
4? In some African American communities, "She be working" does not mean "She is working". What does it mean? | She usually works. | She worked before. | She wants to work. | She will work soon. || The so-called habitual "be" describes something that happens regularly. It is a rule of the dialect, not a mistake.
4? Why do linguists say that no dialect is "wrong"? | Every dialect follows its own rules. | Every dialect is older than the standard. | Nobody can hear the difference between them. | All dialects have the same grammar. || What we call the standard is simply the variety that was used by those in power when the rules were written down.
45? A Glaswegian lawyer speaks broad Scots with her family and standard English in court. What is this called? | code-switching | translation | mispronunciation | prescriptivism || She chooses the variety that fits the situation.
45F What do the English varieties of India, Nigeria and Singapore have in common? | They have borrowed words from local languages. ; They have a history that goes back to colonial rule. | They are spoken only by tourists. ; They are used only in writing. || English was brought by the British, but it now belongs to the people who use it.
45? What does it mean to be a prescriptivist? | You believe that there are correct and incorrect ways to speak. | You describe how people actually speak without judging any of them. | You write words down exactly as they are pronounced. | You refuse to speak any language but your own. || A descriptivist describes how language is used. Most dictionaries today are descriptive.
5? A job applicant is rejected because of a strong regional accent. What is the strongest objection? | An accent says nothing about skills. | An accent can be removed in a week. | Everyone in the area speaks like that. | The employer has an accent as well. || Studies have shown that people link accents to intelligence and trustworthiness, although there is no such connection.
5? Which argument supports the use of one standard variety in school? | It gives everyone access to the same texts and exams. | It is more beautiful than all the other varieties. | It is the only variety that has grammar rules. | It is spoken at home by most of the people in the country. || The question many schools discuss is how to teach the standard without making pupils ashamed of the way they speak at home.
`, 2);
/* ---------- Engelsk globalt ---------- */
ferd({
  id: "e12-global", kap: "English in the world", navn: "English as a global tool", ikon: "WWW", om: "Hva skjer når hele verden diskuterer på engelsk? Muligheter, makt og misforståelser.", lang: true, andel: .3,
  hint: "Who gains from this, and who loses?",
  forklar: () => [
    { t: "Engelsk er i dag mest et språk mellom folk som har **andre** morsmål. Det endrer spillereglene: Målet er å bli forstått, ikke å høres ut som en brite.", f: bokser([["<ENL>", "<English as a native language>: morsmål", "bla"], ["<ESL>", "<second language>: brukes i eget land ved siden av andre språk", "gronn"], ["<ELF>", "<English as a lingua franca>: fellesspråk mellom alle", "oransje"]]) },
    { t: "Et fellesspråk gir **tilgang**: til forskning, jobber, nettverk og debatter. En artikkel på engelsk kan leses i hele verden.", f: linjer([[["1 studie", "bla"], "→", ["på norsk", "graa", "leses av få"]], [["1 studie", "bla"], "→", ["in English", "gronn", "kan leses overalt"]]]) },
    { t: "Men det gir også **makt**. De som har engelsk som morsmål, slipper å bruke tid og penger på å lære det. Andre må uttrykke de vanskeligste tankene sine på språket de kan nest best." },
    { t: "Og når alle leser de samme kildene, ser vi verden fra de **samme** stedene. Spør derfor: Hvilke stemmer når aldri fram, fordi de ikke er oversatt?" ,f: feilrett([["The whole world agrees.", "The English-language media agree. What do people say in other languages?"]]) }
  ],
  tekster: tekster(`
# The Meeting
Seven people from seven countries meet online to plan a conference. The language is English. Only one of them, Claire from Bristol, has it as her first language.

Claire talks the most. She is quick, and her jokes come easily. When Duc from Hanoi says nothing for half an hour, she takes it as agreement.

After the meeting Duc sends an email. It is long, well structured and full of objections. "Why didn't you say this at the meeting?" writes Claire. "I was still building my first sentence," Duc answers, "when you had reached the next topic."

At the next meeting the group tries something new. Everybody gets the questions in advance, and nobody may speak twice before all have spoken once. The meeting takes ten minutes longer. It is also the first time that all seven have had something to say.
:? Why does Duc say nothing during the first meeting? | He needs more time to express himself in English. | He agrees with everything that Claire suggests. | He is angry because Claire tells too many jokes. | He is not interested in planning the conference. || "I was still building my first sentence."
:? What mistake does Claire make? | She takes silence for agreement. | She speaks a language nobody knows. | She forgets to invite Duc. | She arrives late for the meeting. || Silence can mean many things, especially in a second language.
:? How does the group solve the problem? | with preparation and fairer rules for speaking | by replacing Claire with another leader | by having the meetings in seven languages | by letting Duc write emails instead of taking part || Questions in advance and one turn each.
:? What is the main point of the text? | A shared language does not automatically give equal influence. | People from Britain should not take part in international meetings. | Online meetings are always worse than meetings in the same room. | Emails should be short and without any objections. || The native speaker has an advantage that she does not see.
:? What does the text suggest about the extra ten minutes? | They were well spent. | They were wasted. | They were Duc's fault. | They were not noticed. || All seven contributed for the first time.
# The Paper Nobody Read
In the 1980s and 90s, scientists in several countries published work that hardly anyone outside their own borders noticed. The reason was simple: it was not written in English.

Today most large scientific journals are in English, and an international researcher is expected to publish in it. This has obvious advantages. A chemist in Chile and a chemist in Korea can build on each other's results without waiting for a translation. When a new virus appears, laboratories across the world can share data within hours.

The price is less visible. Researchers with other first languages spend more time on reading and writing. Local knowledge, about a plant, a river or an illness, may stay in reports that no search engine shows to the rest of the world. And when a language is no longer used for science, it stops making words for it.
:? What was the problem for some scientists in the 1980s and 90s? | Their work was not in English, so few people noticed it. | Their work was of poor quality and full of obvious mistakes. | Their work was kept secret by their own governments. | Their work was translated into too many languages. || The language decided who was heard.
:? Which advantage does the text mention? | Scientists can quickly use each other's results. | Scientists no longer need to check their data. | Scientists earn more money than before. | Scientists learn several foreign languages. || Chile and Korea need no translation between them.
:? What is meant by "it stops making words for it"? | The language loses its technical vocabulary. | The language gets too many difficult words. | The researchers refuse to explain their work. | The dictionaries become too expensive. || This is called domain loss. In Norway, laws require universities to look after Norwegian academic language.
:? What kind of knowledge risks being overlooked? | local knowledge in other languages | knowledge about new viruses | knowledge that is published in journals | knowledge about chemistry || Reports that no search engine shows to the world.
:F Which costs does the text mention? | extra time for reading and writing ; loss of technical words in other languages | higher taxes ; more viruses || The advantages are obvious, but "the price is less visible".
# Whose Story?
When there is an earthquake or an election somewhere in the world, most of us read about it in English or in translations from English. A few international news agencies, with their headquarters in cities such as London and New York, supply newspapers all over the world with text and pictures.

These agencies do important and often dangerous work. But every newsroom has a point of view. What counts as "far away"? Which country needs to be explained, and which can be taken for granted? A flood in one place gets the front page; a larger flood in another gets four lines.

In recent years new voices have been added. Broadcasters in Qatar, India and several African countries send in English to a global audience. That does not make them neutral either. But a reader who compares three of them will see more than a reader who trusts one.
:? What do the international news agencies do? | They supply newspapers around the world with news. | They decide who will win elections in other countries. | They translate all news into every language. | They warn people about earthquakes. || Local newspapers buy text and pictures from them.
:? What does the example of the two floods show? | News value depends on where the newsroom is. | Floods are becoming larger every year. | Newspapers have too little space for pictures. | Journalists do not understand geography. || A disaster that feels near gets more space than one that seems "far away".
:? What does the text advise the reader to do? | compare several sources from different places | trust only broadcasters from your own country | avoid all news that is written in English | read only the news agencies' own pages || Nobody is neutral, but together they show more.
:? "That does not make them neutral either." What does this sentence do? | It prevents a one-sided conclusion. | It rejects the new broadcasters completely. | It proves that the old agencies are right. | It changes the topic of the text. || The writer is careful: new voices have their own interests, too.
:? Which question would a critical reader ask first? | Where is this written, and for whom? | How long is the article? | Is there a nice picture to go with it? | Which language is most beautiful? || The place and the audience shape the angle.
# A Slogan in Two Languages (the quotation is invented)
In 2010 a protest in one country could be a local event. A decade later, protesters around the world hold up signs in English, even in places where few people speak it.

The signs are not meant for the police in front of them. They are meant for the cameras. A slogan in English can travel round the world in an hour, be shared by strangers and end up in a newspaper on another continent.

But something may be lost on the way. Complicated conflicts become three words and a hashtag. People who write well in English become the voice of the movement, whether or not they represent the others. "We were three hundred thousand on the street," one activist said. "Abroad they interviewed the four of us who had studied in London."
:? Why do protesters write their signs in English? | They want the world to see them. | They want the police to understand. | They have forgotten their own language. | They are mostly foreign students. || "They are meant for the cameras."
:? Who becomes the voice of a movement abroad? | those who write and speak English well | those who have protested the longest | those who are the oldest and wisest | those who have been arrested || That does not mean that they represent the others.
:? What may be lost when a conflict becomes a hashtag? | the complexity | the attention | the photographs | the slogans || Three words cannot explain a long history.
:? What is the point of the quotation at the end? | A few people with the right language got all the attention. | London was the most important city for the protest. | Three hundred thousand people is not a large number. | The journalists had not been able to find the right street. || 300,000 on the street, and four in the newspaper.
:? Which concept fits the text best? | English as a gateway to global attention | English as a threat to local dialects | English as a requirement at school | English as a language of science and research || Those who have the key get through, and those who do not are not heard.
`)
}, [[(r, n) => { const P = R(`
Everyone can take part in the same debate. | 0
Research spreads faster across borders. | 0
Travellers can manage in most countries. | 0
Artists can reach a worldwide audience. | 0
Companies from different countries can cooperate easily. | 0
Refugees can find information in a shared language. | 0
Small languages lose words for science and technology. | 1
Native speakers have an advantage in negotiations. | 1
Voices in other languages are heard less often. | 1
People must express difficult ideas in a second language. | 1
English-speaking countries get more influence over culture. | 1
Translators and local publishers may lose work. | 1
`), v = r.trekk(P.filter(x => x[1] === "0"), 3).concat(r.trekk(P.filter(x => x[1] === "1"), 3)); return SO("Is this an advantage or a cost of having English as a global language?", ["Advantage", "Cost"], v.map(x => [x[0], +x[1]]), "A shared language opens doors. It also decides who has the keys.", { hint: "Think about who gains and who loses." }); }, "1234"],
  [(r, n) => { const T = R(`
lingua franca | a language used between people who do not share a first language
domain loss | a language is no longer used in a certain field, such as science
loanword | a word taken from another language
native speaker | someone who has grown up with the language
bilingual | able to use two languages
soft power | influence through culture and values rather than force
intelligibility | how easy it is for others to understand you
endangered language | a language that may soon have no speakers left
code-switching | moving between languages or varieties in a conversation
language policy | what a state decides about which languages are used where
`), l = r.trekk(T, n > 2 ? 5 : 4); return r.sjanse(.6) ? PA("Match the term with its meaning.", l, l.map(x => `${stor(x[0])}: ${x[1]}.`)) : V(`Which term is described here? ¤ ${stor(l[0][1])}.`, l[0][0], l.slice(1, 4).map(x => x[0]), `${stor(l[0][0])}: ${l[0][1]}.`); }, "12345"]
], `
12? Two business partners from Norway and Vietnam speak English together. What is most important? | that they understand each other | that they sound like native speakers | that they use British spelling | that they avoid their own accents || In lingua franca communication, clarity matters more than a "perfect" accent.
23F What makes English easier to understand for international listeners? | clear signposts ; short sentences ; checking that others have understood | idioms from cricket and baseball ; speaking faster || An expression such as "it's just not cricket" does not travel well.
34? A Norwegian company makes English its working language. Which employee may be at a disadvantage? | one who is skilled but uncertain in English | one who has just moved from Canada | one who has worked in London | one who prefers to write emails in the morning || Competence can be hidden behind a language barrier.
45? Which of these is an example of soft power? | People around the world watch American films. | A country sends soldiers across a border. | A state raises the tax on cars from other countries. | Two countries sign a trade agreement. || Soft power means that others want to be like you or like what you make.
45? What is the best objection to the claim "Everyone speaks English anyway"? | Most people in the world do not. | English has too many irregular verbs. | English is not an official language in the EU. | Most people learn it far too early. || Estimates vary from about one in six to a little more than one in four people. It depends on how well you must speak it to be counted.
`, 2);
/* ---------- Samfunn og styre: det du trenger for å følge debattene ---------- */
const STYR = ordbank(`
constituency | an area that elects one member of the British parliament | valgkrets | Each [constituency|constitution|consistency] elects one MP.
bill | a proposal for a new law | lovforslag | The [bill|ball|bell] was debated for three weeks before it became law.
MP | a member of the House of Commons | parlamentsmedlem | Our local [MP|PM|VIP] holds a meeting for voters every Friday.
prime minister | the head of the British government | statsminister | The official home of the [prime minister|president|prince] is 10 Downing Street.
Congress | the American parliament: the Senate and the House of Representatives | Kongressen | Only [Congress|Parliament|the Cabinet] can pass federal laws in the USA.
senator | one of a hundred members of the upper house in Washington | senator | Every state has two [senators|governors|presidents].
constitution | the basic laws of a country | grunnlov | The American [constitution|constituency|institution] was written in 1787.
amendment | a change or an addition to a constitution | grunnlovstillegg | The First [Amendment|Agreement|Appointment] protects freedom of speech.
opposition | the parties that are not in government | opposisjon | The leader of the [opposition|position|composition] asked six questions.
coalition | a government of two or more parties | koalisjon | No party had a majority, so they had to form a [coalition|collision|collection].
ballot | the paper or the system you use to vote in secret | stemmeseddel, avstemning | She put her [ballot|ballet|bullet] in the box.
turnout | the share of the voters who actually vote | valgdeltakelse | The [turnout|timeout|output] was higher than expected.
devolution | the transfer of power to Scotland, Wales and Northern Ireland | desentralisering av makt | After [devolution|revolution|evolution], Scotland got its own parliament in 1999.
veto | the right to stop a decision | veto | The president can use a [veto|vote|video] against a new law.
Supreme Court | the highest court | høyesterett | The American [Supreme Court|Food Court|High School] can declare a law unconstitutional.
`, "political term");
const UKUS = eksbank({ "the United Kingdom": "a constitutional monarchy with a parliament in Westminster", "the United States": "a federal republic with a president and a Congress" }, `
The head of state is a king or a queen. | the United Kingdom | the monarch has a ceremonial role
The head of state is elected every four years. | the United States | the president is both head of state and head of government
The members of the upper house, the Lords, are not elected. | the United Kingdom | most members of the House of Lords are appointed
Every state has two members in the upper house. | the United States | a hundred senators from fifty states
There is no single document called the constitution. | the United Kingdom | the constitution is spread over laws, court decisions and traditions
The constitution from 1787 is still in use. | the United States | with 27 amendments
The leader of the largest party usually becomes prime minister. | the United Kingdom | the people vote for parties and MPs, not directly for a prime minister
The Electoral College decides who wins. | the United States | the winner may have fewer votes than the loser in the country as a whole
Four nations share one state. | the United Kingdom | England, Scotland, Wales and Northern Ireland
Fifty states have their own governors and laws. | the United States | this is called federalism
The highest court has nine judges, appointed for life. | the United States | they are nominated by the president and confirmed by the Senate
The government answers questions in parliament every week. | the United Kingdom | Prime Minister's Questions take place on Wednesdays when parliament is sitting
`, { hva: "country", spm: "Which country is described?", finn: "Which statement is true of #?", sort: "Which country does each statement describe?", hint: "King or president? Parliament or Congress?" });
ferd({
  id: "e12-samfunn", kap: "English in the world", navn: "How the UK and the USA work", ikon: "MP", om: "Parlament, kongress, partier og domstoler: ordene og systemet bak debattene.", rask: (r, n) => STYR.rask(r),
  hint: "Think of who has been elected, and by whom.",
  forklar: () => [
    { t: "For å følge debatter må du vite **hvem som bestemmer hva**. Storbritannia har et *parlamentarisk* system, USA et *presidentsystem*.", f: spalter([["<UK>", "bla", ["<monarch>: seremoniell", "<prime minister>: leder regjeringen", "<House of Commons>: folkevalgt", "<House of Lords>: ikke folkevalgt"]], ["<USA>", "rod", ["<president>: statsoverhode *og* regjeringssjef", "<Senate>: 100", "<House>: 435", "<Supreme Court>: 9"]]]) },
    { t: "I USA er makten delt i tre som skal **holde øye med hverandre**: <checks and balances>.", f: bokser([["<Legislative>", "Kongressen vedtar lover", "bla"], ["<Executive>", "Presidenten styrer og kan legge ned veto", "rod"], ["<Judicial>", "Domstolene kan stanse lover som bryter med grunnloven", "gronn"]]) },
    { t: "Begge land bruker for det meste **flertallsvalg i enmannskretser** (<first past the post>): Den som får flest stemmer, vinner alt i kretsen. Det gir store partier fordel.", f: tab([["Parti", "Stemmer", "Plass"], ["A", "40 %", "1"], ["B", "35 %", "0"], ["C", "25 %", "0"]]) },
    { t: "Vanlig feil: å bruke <England> om hele Storbritannia. England er **ett** av fire land i Det forente kongeriket.", f: feilrett([["Edinburgh is a city in England.", "Edinburgh is the capital of Scotland."]]) }
  ]
}, [[STYR.defOrd, "123"], [STYR.hull, "123"], [STYR.noPar, "12"], [STYR.skriv, "345"], [STYR.par, "34"], [UKUS.sorter, "1234"], [UKUS.alle, "345"]], `
12P Match the country with its capital. | Scotland = Edinburgh ; Wales = Cardiff ; Northern Ireland = Belfast ; England = London || Together they form the United Kingdom of Great Britain and Northern Ireland.
12? What is the difference between Great Britain and the United Kingdom? | The United Kingdom also includes Northern Ireland. | Great Britain also includes Northern Ireland. | Great Britain is the old name and no longer used. | The United Kingdom is only England and Wales. || Great Britain is the island with England, Scotland and Wales.
34? A party gets 12 per cent of the votes in the whole country, but only a few seats in parliament. How is this possible in the UK? | Its voters are spread out, so it rarely comes first anywhere. | Seats are given only to parties that are older than fifty years. | The House of Lords can remove members from small parties. | The monarch decides how many seats each party will have. || In first past the post, second place in a constituency gives nothing.
34F What can the American president do alone? | veto a bill ; command the armed forces | pass a federal law ; remove a Supreme Court judge || Congress passes laws and can override a veto with a two-thirds majority in both houses.
45? What does "checks and balances" mean? | Each branch of power can limit the others. | The state must always have a balanced budget. | Voters have to show an identity card. | The two parties must have the same number of seats. || Congress makes laws, the president can veto them, and the courts can overturn them.
45R How does a bill become a law in the USA? Put the steps in order. | A member of Congress introduces the bill. / A committee studies it and suggests changes. / The House and the Senate both pass it. / The president signs it. || If the president vetoes the bill, Congress can still pass it with a two-thirds majority in both houses.
5? How can a candidate lose the popular vote and still become president? | The winner of a state normally gets all its electoral votes. | The president is chosen by the nine judges of the Supreme Court. | Votes from large states are not counted. | Only senators are allowed to vote. || It happened in 2000 and in 2016, for example. In 48 of the 50 states the winner takes all the electors.
5? What is the strongest argument for keeping first past the post? | Voters have one local representative they can hold responsible. | The number of seats matches the number of votes exactly. | Small parties get all the influence that they deserve in parliament. | It makes sure that everyone in the country votes. || Its critics answer that the result can be far from what the voters chose.
`, 3);
/* ---------- Samfunnsdebatter: begge sider får en rettferdig framstilling, og innleggene er oppdiktet ---------- */
const PRO = (navn, ja, nei) => ({ navn, ja: L(ja), nei: L(nei) });
const DEB = [
  PRO("Should Australia become a republic?", `
The head of state should live in the country and be chosen by its people.
A hereditary king does not fit a modern democracy.
Many Australians today have no family ties to Britain.`, `
The system is stable, so why change something that works?
The monarch has no real power over Australian politics anyway.
A president could become a political rival to the prime minister.`),
  PRO("Should sixteen-year-olds have the right to vote?", `
Those who will live longest with the decisions should have a say.
Voting while you still go to school can create a lasting habit.
In Scotland sixteen-year-olds already vote in local and national Scottish elections.`, `
Many sixteen-year-olds have little experience of paying their own bills.
Young voters may be easily influenced by parents and teachers.
The line has to be drawn somewhere, and eighteen is the age of adulthood.`),
  PRO("Should there be stricter gun laws in the USA?", `
Other rich countries have fewer guns and far fewer deaths from guns.
Background checks can keep weapons away from dangerous people.
The authors of the Second Amendment knew nothing about modern weapons.`, `
The Second Amendment protects the right to keep and bear arms.
People who live far from the police need to be able to defend themselves.
Criminals do not follow gun laws, so only honest people are affected.`),
  PRO("Should Scotland be an independent country?", `
Decisions about Scotland should be taken in Scotland.
Scotland often votes differently from the rest of the UK.
Several countries of the same size manage very well on their own.`, `
Trade with England could become more difficult.
In the referendum in 2014, a majority voted to stay.
Shared institutions such as the armed forces would have to be divided.`),
  PRO("Should university education be free in England?", `
Large loans can frighten away students from poor families.
The whole of society benefits from having more teachers and nurses.
Everyone pays for schools, so why not for universities?`, `
Those who earn more because of a degree should pay for it themselves.
Free places would cost the state a great deal of money.
Taxes from people without a degree would pay for those with one.`),
  PRO("Should statues of slave traders be removed?", `
A statue is an honour, not a history book.
It is painful to pass a tribute to someone who sold your ancestors.
The statue can be explained better in a museum.`, `
We cannot change history by hiding it.
An information board could tell the whole story on the spot.
If we begin with one statue, it is hard to know where to stop.`),
  PRO("Should cities ban private cars from the centre?", `
The air becomes cleaner and the streets safer.
Public space should belong to people, not to parked cars.
Buses and trams run faster when there are fewer cars.`, `
Shops may lose customers who come from the countryside.
Some people cannot walk far or use public transport.
The traffic may simply move to other parts of the city.`)
];
const debAlle = DEB.flatMap(d => [...d.ja.map(x => [d, x, 0]), ...d.nei.map(x => [d, x, 1])]);
const TYPA = eksbank({ principle: "it is about values: what is right or fair", consequence: "it is about what will happen", practical: "it is about how something can be carried out", precedent: "it refers to history or to other countries" }, `
Everyone who pays tax should be allowed to vote. | principle | "should": a value
If tickets become more expensive, fewer people will take the train. | consequence | "if … will"
We do not have enough inspectors to control every single shop. | practical | it is a question of carrying it out
Ireland banned smoking in pubs in 2004, and the pubs are still there. | precedent | an example from another country
No one should be punished for something their parents did. | principle | a question of justice
The ban will only lead to illegal trade. | consequence | a prediction
The new forms can only be filled in online, and many old people have no computer. | practical | a problem with the method
New Zealand gave women the vote in 1893, and society did not collapse. | precedent | a historical example
Freedom of speech must also apply to those we disagree with. | principle | a value that applies to everybody
A sugar tax could reduce the number of children with bad teeth. | consequence | a hoped-for effect
There is simply no room for a tram in these narrow streets. | practical | the plan cannot be carried out
The idea was tried in the 1970s, and it was given up after two years. | precedent | experience from the past
`, { hva: "type of argument", sort: "Sort the arguments by type.", hint: "Is it about values, effects, carrying it out, or examples?" });
ferd({
  id: "e12-debatt", kap: "English in the world", navn: "Debates in society", ikon: "± ?", om: "Republikk, stemmerett, våpenlover og statuer: forstå begge sider før du velger.", lang: true, andel: .6, rask: TYPA.rask,
  hint: "Which side would use this argument, and why?",
  forklar: () => [
    { t: "Å drøfte er ikke å si hva du mener med en gang. Først skal du vise at du forstår **begge sider** så godt at tilhengerne kjenner seg igjen.", f: spalter([["For", "gronn", ["<The head of state should be chosen by the people.>"]], ["Mot", "rod", ["<The system is stable. Why change it?>"]]]) },
    { t: "Argumenter er av ulike **slag**. Den som svarer på et prinsipp med et tall, snakker forbi den andre.", f: bokser([["Prinsipp", "<It is unfair.>", "bla"], ["Konsekvens", "<It will lead to …>", "gronn"], ["Praktisk", "<It cannot be done because …>", "oransje"], ["Erfaring", "<It was tried in …>", "lilla"]]) },
    { t: "Ofte er folk **enige om fakta**, men uenige om verdier: frihet eller trygghet, tradisjon eller likhet. Finn verdien, så forstår du konflikten.", f: tab([["Debatt", "Verdier som kolliderer"], ["våpenlover i USA", "frihet ↔ sikkerhet"], ["monarki i Australia", "tradisjon ↔ folkestyre"], ["statuer", "minne ↔ anerkjennelse"]]) },
    { t: "Sist kommer **vurderingen** din: Hvilket argument veier tyngst, og hvorfor? Si gjerne hva som kunne fått deg til å skifte mening.", f: feilrett([["Both sides have good points, so it is up to everyone.", "Both sides have good points, but the practical argument weighs most, because …"]]) }
  ],
  tekster: tekster(`
# Two letters about the crown (invented)
**Letter 1.** Every few years somebody wants to turn Australia into a republic. I have nothing against the idea in theory. In practice I ask what we would get in return. The King costs us little, lives far away and does not interfere. A president would cost more, live next door and have opinions. We have a system in which nobody can say, "I am the head of the nation." I find that rather healthy.
*Margaret, Hobart*

**Letter 2.** My grandparents came from Greece, my wife's from Vietnam. Our children sing the anthem louder than anyone. Yet the highest position in their own country is closed to them, for ever, because it is inherited by a family in London. I do not dislike the King. I dislike the message: that the most Australian thing of all has to be borrowed from somewhere else.
*Nick, Melbourne*
:? What is Margaret's main argument? | The present system limits the power of politicians. | The King has done a great deal for Australia. | Australia cannot survive without support from Britain. | A republic would be illegal under Australian law. || "Nobody can say, 'I am the head of the nation.'"
:? What kind of argument does Nick use mainly? | a principle about equality and belonging | a calculation of what the King costs | a reference to what other countries have done | a practical objection to a referendum || It is about what is fair, and about the message it sends.
:? What do both of them say? | They have nothing personal against the King. | They want Australia to have a president. | They have grandparents from other countries. | They think that the system is too expensive. || Margaret finds him harmless, and Nick does "not dislike the King".
:? What does Nick mean by "borrowed from somewhere else"? | The head of state is not Australian. | The anthem was written in Greece. | The money for the crown comes from London. | The law was copied from Vietnam. || He wants the country's highest symbol to be its own.
:? What is the best next step in the discussion? | to ask how a president could be chosen without gaining too much power | to ask Margaret whether she has ever been to London or Athens | to point out that Nick's grandparents came from another country | to vote at once, since both of them have now said everything there is to say || It takes Margaret's objection seriously and moves Nick's idea forward.
:? In 1999 Australians voted on this question in a referendum. The answer was no. What can we conclude? | A majority rejected the model that was proposed then. | The question can never be raised again in Australia. | Most Australians will always support the monarchy. | The referendum had no influence on politics at all. || About 55 per cent voted no. Some of them wanted a republic, but not that particular model.
# Sixteen (from a school debate)
**Speaker A:** At sixteen I can have a job and pay tax. If I am old enough to pay for the hospital, I am old enough to have an opinion on it. And let's be honest: climate, housing, pensions … we are the ones who will live with all this the longest.

**Speaker B:** You can also be sixteen and not be allowed to sign a contract. Society has decided that adulthood comes in steps. I'm not saying that you know too little. My uncle knows nothing and votes at every election. I'm saying that there has to be a line, and that the line is most logical where all other rights and duties begin.

**Speaker A:** Then we agree that knowledge isn't the point! In Scotland they moved the line for their own elections, and nothing fell apart.

**Speaker B:** Nothing falling apart is a rather low standard for a constitution.
:? What is speaker A's first argument? | Those who pay should have a say. | Young people know more than adults. | Scotland has already tried it. | The line has to be drawn somewhere. || "If I am old enough to pay for the hospital, I am old enough to have an opinion on it."
:? What is speaker B's main argument? | Rights and duties should begin at the same age. | Sixteen-year-olds know too little about politics. | The uncle should lose his right to vote. | Nobody should vote before they have a job. || B says explicitly that it is not about knowledge.
:? What do the two agree on? | that knowledge is not the deciding question | that the age should be sixteen | that Scotland made a mistake | that hospitals cost the taxpayers far too much || "Then we agree that knowledge isn't the point!"
:? What does speaker B do in the last line? | makes a witty objection to a weak argument | admits that speaker A has been right all along | attacks the Scottish people as a group | repeats the first argument in other words || That something did not go wrong does not show that it was right.
:? What type of argument is the example of Scotland? | a precedent | a principle | a definition | a personal attack || It refers to experience from a real place. The voting age for Scottish elections was lowered by law in 2015.
# The Second Amendment (invented comments)
The Second Amendment to the American constitution is one sentence long: "A well regulated Militia, being necessary to the security of a free State, the right of the people to keep and bear Arms, shall not be infringed."

**Dale, Montana:** The nearest sheriff is fifty minutes away. That's fifty minutes if the road is clear. My rifle is not a symbol to me. It's a tool, like the snow shovel. When people in cities talk about "guns", they mean crime. When we do, we mean Tuesday.

**Alicia, Chicago:** I teach fourth grade. Twice a year I practise with nine-year-olds how to sit silently in a dark cupboard. I have never heard a class so quiet. Nobody wrote the amendment for that. I'm not asking for Dale's rifle. I'm asking why it should be easier to buy a gun than to become a teacher.
:? How does Dale use a gun, according to himself? | as an everyday tool | as a political symbol | as a hobby in the city | as a decoration on the wall || "It's a tool, like the snow shovel."
:? What does Dale mean by "When we do, we mean Tuesday"? | Guns are a normal part of ordinary life. | They only use guns one day a week. | Most crimes happen on a Tuesday. | The sheriff comes to visit on Tuesdays. || For him a gun belongs to everyday life, not to crime.
:? What is Alicia describing? | drills for a school shooting | a game of hide-and-seek | a punishment for noisy pupils | a lesson about the constitution || Many American schools practise what to do if someone starts shooting.
:? What does Alicia actually ask for? | stricter control of who can buy guns | a ban on every kind of weapon | higher wages for teachers | that Dale should hand in his rifle || "I'm not asking for Dale's rifle."
:? Why do people disagree about what the amendment means? | It mentions both a militia and "the right of the people". | It has been lost, so nobody knows the wording for certain. | It was written in Latin and later translated into English. | It applies only in Montana and not in the rest of the country. || Some stress the militia, others the right of the individual. In 2008 the Supreme Court ruled that it protects an individual right.
:? What makes the exchange useful, although they disagree? | Each of them explains the experience behind the opinion. | Each of them proves that the other one is not telling the truth. | Both of them refer to the same statistics. | Both of them avoid talking about themselves. || When we understand where an opinion comes from, it is easier to look for solutions.
# The Man on the Pedestal (invented)
**The mayor:** The statue has stood in the harbour since 1888. The man on it gave money to two schools and a hospital. He also earned that money by transporting enslaved people. Both of these things are true, and the inscription mentions only one of them.

**A local historian:** Take it down, and in twenty years nobody will know that this town was built on slavery. Leave it, and put the truth beside it, in letters as large as his name.

**A student:** I walk past him every day. You say that he reminds us of history. He doesn't remind *me*. I have never been able to forget. You put up statues of people you want to thank. So what are we thanking him for?
:? What is missing from the inscription, according to the mayor? | how he earned his money | when the statue was put up | what he gave to the town | who made the statue || The inscription mentions the gifts, but not the slave trade.
:? What is the historian afraid of? | that the town will forget its past | that the statue will fall into the harbour | that the schools will lose their money | that the letters will be too small || Removing the statue could also remove the memory.
:? How does the student answer the idea that the statue is a reminder? | Some people already carry that history with them. | The statue is too small for anyone to notice it. | History should not be taught at schools any more. | The historian has got the facts about 1888 wrong. || "I have never been able to forget."
:? What is the core of the disagreement? | whether a statue is information or an honour | whether slavery took place in this town or not | whether the man gave money to the schools | whether the mayor or the historian is older || The historian sees a source. The student sees a thank-you.
:? Which solution would take both concerns seriously? | move the statue to a museum and tell the whole story | clean the statue and repeat the old inscription | hide the statue at night without telling anybody about it | build a larger statue of the same man || It is no longer an honour, but the history is not forgotten.
# A Loan for Life?
In England most students borrow money to pay for university. They start paying it back when their income passes a certain level.

**For:** "Nobody pays anything in advance, and those who never earn much never pay it all back. Compare that with 'free' university, where a shop assistant pays taxes so that future lawyers can study. The loan is fairer than its reputation."

**Against:** "On paper it is fair. In real life my mother saw the total and said, 'People like us don't owe that kind of money.' My sister had the best marks in her class. She is still working at the petrol station. A system can be fair and still frighten away exactly those it was meant to help."
:? When do students begin to pay back the loan? | when they earn above a certain amount | on the first day of their studies | when they are thirty years old | as soon as they have failed an exam || "When their income passes a certain level."
:? What is the main argument for the loans? | Those who benefit from the education pay for it. | University education ought to be free for everybody. | Shop assistants should become lawyers instead. | The loans make universities less popular. || Otherwise people who never studied would pay for it through taxes.
:? How does the second speaker answer? | by showing how it feels, not how it is calculated | by proving that all the figures have been invented | by saying that lawyers do not pay any taxes | by suggesting that the sister should work more || "On paper it is fair. In real life …"
:? "A system can be fair and still frighten away exactly those it was meant to help." What is the rhetorical strength of this sentence? | It admits a point and then turns it around. | It attacks the opponent's family. | It exaggerates how much the students borrow. | It repeats the first speaker's words. || To concede first makes the objection stronger.
:? What information would you need to settle the factual part of the disagreement? | whether fewer students from poor families apply | whether the mother likes the petrol station | whether lawyers enjoy their studies | whether England has more shops than universities || Statistics on who applies could show how common the sister's story is.
`)
}, [
  [(r, n) => { const d = r.av(DEB), v = r.trekk(d.ja, n > 2 ? 3 : 2).map(x => [x, 0]).concat(r.trekk(d.nei, n > 2 ? 3 : 2).map(x => [x, 1])); return SO(d.navn, ["For", "Against"], v, "A fair discussion gives both sides room. Now ask yourself which argument is the strongest.", { hint: "Would the person who says this vote yes or no?" }); }, "1234"],
  [(r, n) => { const x = r.av(debAlle); return V(`Which debate does this argument belong to? ¤ ${x[1]}`, x[0].navn, r.trekk(DEB.filter(d => d !== x[0]), 3).map(d => d.navn), `It is an argument ${x[2] ? "against" : "for"}: ${x[0].navn}`, { hint: "Look for the key words in the argument." }); }, "1"],
  [(r, n) => { const x = r.av(debAlle), mot = r.av(x[2] ? x[0].ja : x[0].nei), samme = (x[2] ? x[0].nei : x[0].ja).filter(y => y !== x[1]); return V(`${x[0].navn}¶Which of these is an argument from the **other** side? ¤ ${x[1]}`, mot, samme, `The first argument is ${x[2] ? "against" : "for"}. This one is ${x[2] ? "for" : "against"}: ${mot}`, { hint: "Find out first whether the argument says yes or no." }); }, "2345"],
  [TYPA.hvilken, "234"], [TYPA.sorter, "345"], [TYPA.alle, "5"]
], `
4? Two people discuss a ban on private cars. A: "Everybody has a right to clean air." B: "The bus takes an hour from where I live." Why do they talk past each other? | A argues from principle and B from practice. | A is lying, while B is telling the truth. | A is in favour, and so is B, when you read closely. | A speaks about cars, and B about air. || They have to agree on what the question is: whether it is right, or whether it is possible.
45F What makes a discussion of a controversial topic fair? | You present the strongest arguments on both sides. ; You use words that both sides can accept. | You let both sides have exactly the same number of words. ; You never say what you think yourself. || Balance is about quality, not about counting words, and you may well conclude.
5? What is a "steel man", the opposite of a straw man? | the strongest version of your opponent's argument | an argument that nobody has ever tried to answer | an opponent who refuses to change his or her mind | a speaker who shows no feelings during a debate || If you can answer the strongest version, your own case is convincing.
`, 4);
/* ============================================================ WRITE AND RESEARCH ============================================================ */
const TESE = eksbank({ "strong thesis": "a clear claim that can be discussed and that the text can support", "too general": "true of almost everything, so it leads nowhere", "just a fact": "one detail that can be checked, so there is nothing to discuss", "just a topic": "it names the subject but claims nothing" }, `
Homework widens the gap between rich and poor students. | strong thesis | it can be discussed and supported
Education is important. | too general | nobody will object, and it leads nowhere
The novel was published in 1953. | just a fact | it can be checked, but not discussed
This essay is about social media. | just a topic | no claim
The film presents loneliness as a price of success. | strong thesis | an interpretation that must be shown
Many people have different opinions. | too general | it is always true
Ireland became a republic in 1949. | just a fact | a date is not an argument
Immigration to Canada | just a topic | not even a sentence
Zoos do more for visitors than they do for animals. | strong thesis | a claim with an opposite
Throughout history, language has always changed. | too general | too large for one essay
About sixty million people live in the country. | just a fact | a figure
I am going to write about the death penalty in the USA. | just a topic | it announces but does not claim
The voting age should be lowered because habits are formed early. | strong thesis | claim plus reason
Technology has both advantages and disadvantages. | too general | it can be said about anything
`, { hva: "type", spm: "Imagine this as the thesis statement of an essay. What do you say?", finn: "Which sentence fits this description: #?", sort: "Sort the sentences.", hint: "Could a sensible person disagree? Is it narrow enough for one essay?" });
ferd({
  id: "e12-essay", kap: "Write and research", navn: "The discursive essay", ikon: "I–V", om: "Problemstilling, tese, motargument og konklusjon, og tekster du skriver selv.", lang: true, uprovd: true, rask: TESE.rask,
  hint: "What do you claim, and who would disagree?",
  forklar: () => [
    { t: "Et drøftende essay svarer på et **spørsmål**. Tesen er svaret ditt i én setning.", f: linjer([[["Should zoos be closed?", "graa", "spørsmål"]], ["→", ["Zoos should exist only if they help endangered species.", "gronn", "tese"]]]) },
    { t: "Lag en **disposisjon** før du skriver. Da ser du hull i tankegangen mens det ennå er lett å rette dem.", f: tab([["Avsnitt", "Innhold"], ["1", "<Introduction + thesis>"], ["2", "<Strongest reason + evidence>"], ["3", "<Second reason + evidence>"], ["4", "<Counterargument + answer>"], ["5", "<Conclusion: so what?>"]]) },
    { t: "**Motargumentet** gjør teksten sterkere. Et mønster som virker: innrøm, vend, svar.", f: linjer([[["Admittedly,", "oransje", "innrøm"], "zoos have saved a few species."], [["However,", "rod", "vend"], ["most animals in zoos are not threatened.", "gronn", "svar"]]]) },
    { t: "Konklusjonen skal ikke bare gjenta. Den skal svare på **«og så?»**: Hva følger av det du har vist?", f: feilrett([["In conclusion, I have written about zoos.", "If zoos are to survive, they must become arks, not shop windows."]]) },
    { t: "Når du skriver selv her, kan ingen maskin gi karakter. Bruk sjekklisten som en streng leser." }
  ]
}, [[TESE.hvilken, "123"], [TESE.sorter, "12345"], [TESE.finn, "123"], [TESE.alle, "45"], [skrivbank(`
1 | Turn this topic into a question that can be discussed: "social media and friendship". Then answer it in one sentence (your thesis). | The question can be answered in more than one way. ; My thesis is one clear sentence. ; Somebody could disagree. | 18 | Does social media make friendships weaker? Social media does not weaken friendships, but it makes it harder to end them.
1 | Write a thesis statement on the topic "part-time jobs for students". Add one reason. | The thesis is a claim, not a topic. ; There is a reason ("because …"). ; It is narrow enough. | 15 | Students should be encouraged to have a part-time job, because work teaches them to manage both time and money.
1 | Write two sentences that introduce a counterargument to this thesis: "All school lunches should be vegetarian." | I present the other side fairly. ; I use a phrase such as "Some argue that". ; The tone is neutral. | 18 | Some argue that students should be free to choose what they eat. They fear that those who dislike vegetarian food will simply go to the nearest shop.
2 | Write a paragraph (50 words or more) that supports this thesis: "Everyone should learn first aid at school." Use the pattern point – evidence – explanation. | The first sentence states the point. ; I give an example or a fact. ; I explain why it matters. | 45 | First aid can make the difference between life and death. When a person's heart stops, every minute without help reduces the chance of survival, and an ambulance may need ten minutes or more. If everyone on the bus knew what to do, help would already be there. Few school subjects can promise that much.
2 | Write a concession and an answer (40 words or more) to this argument against electric scooters: "They are left lying on the pavement." | I admit what is true. ; I turn with "however" or "nevertheless". ; I answer with a solution or a stronger point. | 35 | Admittedly, badly parked scooters are a real problem, especially for people who are blind or use a wheelchair. However, the answer is not necessarily a ban. Several cities have introduced fixed parking areas and fines, and the pavements have become easier to use again.
3 | Write an introduction (60 words or more) to an essay on this question: "Should museums return objects that were taken in colonial times?" | It begins with something concrete. ; It gives the background the reader needs. ; It ends with a clear thesis. | 50 | In a glass case in a European museum lies a bronze head. The label says when it was made. It does not say how it got there. Thousands of such objects were taken during the colonial period, and many countries now want them back. This essay argues that museums should return what was stolen, but that museums on both sides should share the knowledge.
3 | Write a conclusion (50 words or more) to an essay that has argued that schools should teach young people how to handle money. | I answer the question without repeating every point. ; I say why it matters. ; There is no new argument. | 40 | Nobody is born knowing what interest is. If schools do not teach it, young people will learn it from the first company that offers them a loan. A few lessons will not make anyone rich. They may, however, prevent some from becoming poor before they have even begun.
4 | Write a paragraph (90 words or more) that discusses: "Should voting be compulsory, as it is in Australia?" Include both sides and a clear judgement. | Both sides are presented fairly. ; I use linking words. ; I say which argument weighs most, and why. | 75 | In Australia, citizens who fail to vote without a good reason may have to pay a small fine. Supporters point out that the turnout is very high, and that politicians therefore have to listen to everyone and not only to the eager few. Critics reply that the right to vote must include the right to stay at home, and that forced votes are not necessarily thoughtful votes. In my view, the first argument weighs more. A blank ballot is still possible, so nobody is forced to choose. What people are forced to do is to turn up, and that is a small price for a parliament that represents everybody.
4 | Write a formal letter to a newspaper (90 words or more) on a local issue you care about. Use at least one rhetorical device on purpose. | The issue and my opinion are clear at once. ; I support my opinion with facts or examples. ; I have used at least one rhetorical device. ; The letter ends with what should be done. | 75 | Dear Editor, The council wants to turn off every second street light in order to save money. I have done the sums as well. The saving is less than the price of one roundabout. What will it cost us? It will cost the nurse her walk home from the late shift. It will cost the old man his evening round with the dog. It will cost the rest of us the feeling that the street is ours. I am all for saving energy. Turn off the lights in the empty office buildings first. Yours faithfully, Henrik Sande
5 | Write a short discursive essay (150 words or more) on a topic of your own choice. Follow the plan: introduction with thesis, one reason, one counterargument with an answer, conclusion. | The thesis is clear and can be discussed. ; Each paragraph has one main idea. ; The counterargument is presented fairly. ; The conclusion answers "so what?". ; I have checked verbs, commas and linking words. | 120 | Every spring the same picture appears in the newspapers: happy students throwing their notes into the air. Behind the picture lie weeks without sleep. Final exams should not be abolished, but they should count for less. The main reason is that an exam measures one day. A student who has worked well for ten months may have a fever in the eleventh. Continuous assessment gives a truer picture, because it is based on many texts, many conversations and many kinds of knowledge. It is true that exams are fairer in one respect: the examiner does not know your name. Teachers, on the other hand, can be influenced by what they think of a student. This is a serious objection, and it is the reason why exams should be kept. Nevertheless, one morning should not outweigh a year. If we let the exam count for a quarter, we would keep the honest stranger and still listen to those who have seen the work. Learning is a film. We should not judge it by a single photograph.
5 | Write an analytical text (120 words or more) in which you compare two texts, films or songs that treat the same theme. | I name both works and the theme. ; I compare point by point and not one after the other. ; I use at least two technical terms. ; I end with what the comparison shows. | 95 | Both the poem "Hope" by Emily Dickinson and the short film we saw in class are about holding on, but they choose opposite methods. Dickinson uses an extended metaphor: hope is a bird that sings through the storm. The film has no images of that kind. It simply shows a woman who lays the table for two every evening. Where the poem comforts us, the film makes us uneasy, since we begin to suspect that nobody is coming. The tone differs accordingly. Dickinson's rhythm is light, almost like a children's song, while the long takes in the film make the silence heavy. Together they show two sides of the same feeling. Hope can keep us warm, and it can also keep us waiting.
`), "12345"]], `
2R Put the parts of the essay in a logical order. | Every year millions of phones are thrown away. / This essay argues that producers should be forced to repair them. / First, repairs would save rare metals. / Some object that repairs are expensive. / Yet a law could make spare parts cheaper. / A phone should be a tool, not a disposable product. || Hook → thesis → reason → counterargument → answer → conclusion.
3P Match the phrase with its job in the essay. | It is often claimed that … = presents a common view ; Admittedly, … = concedes a point ; This overlooks the fact that … = answers an objection ; On balance, … = sums up and judges || Such phrases are useful, but they need content after them.
34? What is the best way to deal with the strongest argument against you? | present it fairly and answer it | leave it out and hope nobody notices | mention it in the very last sentence | make it look weaker than it is || A reader who knows the argument will wonder why you did not mention it.
45? Which question should a conclusion answer? | So what? | Who am I? | What is an essay? | How long is it? || Show the reader why your answer matters.
45K Discussion or description? | Discussing: weighs reasons against each other ; compares possible explanations ; judges how strong the evidence is | Describing: retells what happens in the film ; lists the characters ; gives the year and the director || A good essay describes only as much as the discussion needs.
`, 2);
/* ---------- Kilder ---------- */
const KILDE = eksbank({ "peer-reviewed article": "other researchers have checked it before it was published", "primary source": "a document or testimony from the event itself", "opinion piece": "the writer argues for a personal view", "commercial content": "someone earns money if you believe it", "reference work": "a short, edited overview, useful as a starting point" }, `
An article in a scientific journal, approved by two anonymous experts | peer-reviewed article | checked before publication
A letter written by a miner in 1926 | primary source | a voice from the time
A column with the title "Why I have had enough of electric cars" | opinion piece | a personal view
A blog post about vitamins from a company that sells vitamins | commercial content | the sender earns money
An encyclopedia entry on the Industrial Revolution | reference work | overview and definitions
The recording of a speech in parliament | primary source | the event itself
An editorial in a newspaper about the voting age | opinion piece | the newspaper's own view
A study of 3,000 patients in a medical journal | peer-reviewed article | method and results can be examined
A "news article" marked "sponsored" | commercial content | somebody has paid for it
A dictionary of political terms | reference work | short definitions
The text of the Good Friday Agreement of 1998 | primary source | the original document
A film critic's list of the ten best films of the century | opinion piece | taste and arguments
`, { hva: "type of source", spm: "What type of source is this?", sort: "Sort the sources by type.", hint: "Who made it, when, and what for?" });
const REFF = R(`
Hughes, T. (2016). The Quiet Coast. Harbour Press. | a book | author (year). Title. Publisher.
Rahman, S. (2020). Noise and sleep. Journal of City Health, 12(3), 45–59. | a journal article | author (year). Title. Journal, volume(issue), pages.
City Museum. (2019, 4 June). Why bees matter. https://… | an article on a website | organisation (date). Title. Address.
Oduya, L. (Director). (2018). The Long Tide [Film]. Lantern. | a film | director (year). Title [Film]. Company.
Lee, M. (2015). Children of the port. In P. Shaw (Ed.), City Lives (pp. 20–41). Pier Books. | a chapter in a book | author (year). Chapter. In editor (Ed.), Book (pages). Publisher.
`);
ferd({
  id: "e12-kilder", kap: "Write and research", navn: "Use sources critically", ikon: "(p. 9)", om: "Velg riktig kilde, oppgi den rett, og la den arbeide i teksten din.", rask: KILDE.rask,
  hint: "What is the source good for, and what is it not good for?",
  forklar: () => [
    { t: "Ingen kilde er «god» i seg selv. Den er god **til noe**. En propagandaplakat fra 1916 lyver kanskje om krigen, men den er en utmerket kilde til hvordan propagandaen virket.", f: tab([["Du vil vite", "Bruk"], ["hva som skjedde", "flere uavhengige kilder"], ["hva folk mente da", "aviser, brev, plakater"], ["hva forskningen sier", "fagfellevurderte artikler"], ["hva et ord betyr", "oppslagsverk"]]) },
    { t: "**Lateral lesing**: Gå ut av siden! Åpne en ny fane og finn ut hva *andre* sier om avsenderen. Profesjonelle faktasjekkere gjør det før de leser selve teksten.", f: linjer([[["1", "bla"], "Read the headline."], [["2", "gronn"], "Leave the page: who is behind it?"], [["3", "lilla"], "Come back and read critically."]]) },
    { t: "En **referanse** skal gjøre det mulig å finne kilden igjen. Rekkefølgen varierer mellom systemer, men opplysningene er de samme.", f: linjer([[["Hughes, T.", "bla", "hvem"], ["(2016).", "gronn", "når"], ["The Quiet Coast.", "lilla", "tittel"], ["Harbour Press.", "oransje", "utgiver"]]]) },
    { t: "La kilder **snakke sammen**: <Rahman (2020) finds …, whereas Lee (2015) stresses …> Da viser du at du har forstått, ikke bare samlet.", f: feilrett([["Rahman says this. Lee says that. Hughes says something else.", "While Rahman stresses noise, both Lee and Hughes point to light."]]) }
  ]
}, [[KILDE.hvilken, "123"], [KILDE.sorter, "12345"], [KILDE.finn, "123"], [KILDE.par, "34"],
  [(r, n) => { const x = r.av(REFF); return V(`What kind of source is this a reference to? ¤ ${x[0]}`, x[1], r.trekk(REFF.filter(y => y !== x), 3).map(y => y[1]), `Pattern: ${x[2]}`, { hint: "Look for a journal, an editor, a director or a web address." }); }, "234"]
], `
12P Match the question with what it tests. | Who is behind it? = authority ; When was it written? = currency ; Why was it written? = purpose ; Can it be confirmed elsewhere? = accuracy || Four questions that work for any source.
12? What do professional fact-checkers usually do first with an unknown website? | leave it and check what others say about it | read the whole text slowly and carefully | look at how modern and serious the design is | read what the site says about itself || This is called lateral reading. A dishonest site will not tell you that it is dishonest.
23? You are writing about how soldiers experienced the trenches. Which source is the most valuable? | letters and diaries from the soldiers | a modern map of the area | a poster for a war film from last year | a definition of the word "trench" || Primary sources give you the voices of those who were there.
34R Put the parts of the reference in the usual order (APA style). | Rahman, S. / (2020). / Noise and sleep. / Journal of City Health, 12(3), 45–59. || Who, when, what, where.
34? Which sentence uses the source in the best way? | Rahman (2020) found that people near airports slept forty minutes less, which suggests that noise is more than a nuisance. | Rahman (2020) has written an article about sleep, which has been published in a journal that many people in the field read. | People near airports sleep less, as everybody knows (Rahman, 2020). | "Noise." (Rahman, 2020) || It reports a result and says what it means.
45? Two sources disagree. What does a good writer do? | shows the disagreement and discusses the reasons | chooses the one with the best title and design | leaves both out to avoid confusing the reader | mixes them so that the difference disappears || Disagreement between sources is often the most interesting part of an essay.
45F When is an opinion piece a suitable source? | when you want to show what one side thinks ; when you analyse how arguments are used | when you need neutral statistics ; when you want to prove a scientific claim || Use it as an example of an opinion, not as proof.
45? A website quotes "a study from Harvard". There is no link and no author. What do you do? | try to find the study itself | trust it, since Harvard is well known | write "according to Harvard" | count it as two sources || A famous name is not a reference. If the study cannot be found, do not use it.
45Y Let the sources talk to each other. | Rahman (2020) [finds|finding|founds] that noise disturbs sleep, [whereas|because|unless] Lee (2015) considers light to be a greater problem. [Both|Neither|Either] agree, however, that big cities need quieter nights. || "Whereas" contrasts two views, and "both" shows common ground.
5? Which use of an AI tool is most problematic? | asking it for sources and citing them unread | asking it to suggest objections to your thesis | asking it to explain a difficult paragraph | asking it for synonyms for a word || The tool may invent references. In addition, you must always follow your school's rules for the use of such tools, and say what you have used.
5? "Research shows that chocolate makes you slim." The study was paid for by a chocolate producer and had fifteen participants. What are the two weaknesses? | possible bias and a very small sample | old data and a language that is difficult | too many authors and no title | wrong country and wrong year || Who paid, and how many took part? Always ask both.
`, 4);
/* ---------- Selvvalgt emne ---------- */
const SPQ = eksbank({ "good research question": "open, narrow and possible to answer with the sources you have", "too broad": "it would take a whole book, or a whole life", "too narrow": "one word or one figure answers it", "not researchable": "it is about taste or the future, so no source can settle it" }, `
How has rap been used to discuss police violence in the USA since 1980? | good research question | one genre, one theme, one country, one period
What is music? | too broad | where would you stop?
When was the BBC founded? | too narrow | one year answers it
Is blue nicer than green? | not researchable | a matter of taste
Why did so many Norwegians settle in Minnesota in the nineteenth century? | good research question | a clear group, place and period
What is the history of the United States? | too broad | thousands of books have been written
How many islands does Scotland have? | too narrow | a number, depending on how you count
Will people speak English in the year 3000? | not researchable | nobody can know
How do nature documentaries use music to influence our feelings? | good research question | you can analyse examples
How does the climate affect the world? | too broad | too many causes, places and effects
Who wrote "Frankenstein"? | too narrow | one name: Mary Shelley
Which novel is the best ever written? | not researchable | depends on taste
How did the Welsh language survive the twentieth century? | good research question | limited, and with several possible explanations
`, { hva: "type of question", spm: "You are planning a project. How do you judge this question?", finn: "Which question fits this description: #?", sort: "Sort the questions.", hint: "Can you answer it in a ten-minute presentation, with sources?" });
ferd({
  id: "e12-prosjekt", kap: "Write and research", navn: "Your own project", ikon: "?→!", om: "Velg emne, avgrens, finn kilder og presenter på engelsk.", uprovd: true, rask: SPQ.rask,
  hint: "Narrow it down: which place, which period, which group?",
  forklar: () => [
    { t: "Et godt prosjekt starter med et **lite spørsmål om noe stort**. Bruk tre sakser: sted, tid og gruppe.", f: linjer([[["music", "graa", "emne"]], ["→", ["rap in the USA", "bla", "sted"]], ["→", ["rap in the USA in the 1980s", "gronn", "tid"]], ["→", ["How did rap describe life in New York in the 1980s?", "lilla", "spørsmål"]]]) },
    { t: "Finn **tre slags kilder**: en som gir oversikt, en som går i dybden, og en stemme fra dem det gjelder.", f: bokser([["Oversikt", "Leksikon, lærebok", "bla"], ["Dybde", "Fagartikkel, bok, dokumentar", "gronn"], ["Stemme", "Intervju, tale, sangtekst, dagbok", "lilla"]]) },
    { t: "Når du presenterer muntlig, må tilhørerne vite **hvor du er**. Bruk veiskilt.", f: tab([["Når", "Si"], ["start", "<Today I am going to look at …>"], ["overgang", "<This brings me to my next point.>"], ["figur", "<As you can see from this graph, …>"], ["slutt", "<To sum up, …>"], ["spørsmål", "<That is a good question. I would say …>"]]) },
    { t: "Vanlig feil: fulle setninger på lysbildene. Da leser alle, og ingen hører på deg. **Stikkord på skjermen, setninger i munnen.**", f: feilrett([["Slide: The Welsh language, which had long been declining, began to …", "Slide: Welsh: 1911 → 1991 → today"]]) }
  ]
}, [[SPQ.hvilken, "1234"], [SPQ.sorter, "2345"], [SPQ.alle, "45"], [SPQ.finn, "12"], [skrivbank(`
1 | Choose a topic from an English-speaking country. Write three questions about it, from broad to narrow. | The last question is narrow enough. ; The last question begins with "how" or "why". ; All three are complete questions. | 20 | What is football? What role does football play in England? How did women's football in England survive after it was banned from the clubs' grounds in 1921?
2 | Write the opening of an oral presentation (40 words or more). Say what your topic is, why you chose it and what the listeners will learn. | I catch their attention. ; I say what I am going to talk about. ; I give the listeners an outline. | 35 | Imagine that your teacher punished you for speaking your own language in the break. This happened to children in Wales. Today I am going to talk about how Welsh survived. First I will explain what happened at the schools, then what changed in the 1960s, and finally what the language is like today.
3 | Write a short project plan (60 words or more): your research question, three sources you would look for, and what you expect to find. | The question is open and narrow. ; The three sources are of different kinds. ; I say what I expect, and I am ready to be wrong. | 50 | My question is: How do nature documentaries use music to influence our feelings? I will look for a book or an encyclopedia article on film music, an interview with a composer, and two scenes that I can analyse myself. I expect that hunting scenes are scored as if the animal were a criminal. It will be interesting to see whether that is true when the predator has cubs.
4 | Answer a critical question from the audience (50 words or more): "How do you know that your sources are reliable?" | I thank for or acknowledge the question. ; I mention at least two concrete checks. ; I admit a limitation. | 40 | That is a fair question. I checked who had written each text, and I only used figures that I could find in two independent places. One of my sources is a campaign organisation, so I used it to show what they think and not as evidence. What I lack is a voice from the other side. I wrote to them, but they have not answered.
5 | Write a critical evaluation of a project you have done, or of one you can imagine (80 words or more). What worked, what did not, and what would you do differently? | I evaluate both the content and the presentation. ; I give concrete examples. ; I say what I have learned about working with sources. | 65 | My project was about Irish immigrants in New York. The question was a good one, but I spent too long on the famine and had only two minutes left for New York. My best source was a collection of letters, because the voices surprised me: many were homesick, but hardly anyone wanted to go back. My weakest was a website without an author, and I should have replaced it. Next time I will write the conclusion first and time myself with a friend. I also learned that one good letter is worth ten slides.
`), "12345"]], `
12P Match the phrase with where you use it in a presentation. | Good morning, everyone. = opening ; Let's move on to … = transition ; As this graph shows, … = referring to a figure ; Thank you for listening. = closing || Signposts help the audience to follow you.
23R Put the steps of a project in a sensible order. | Choose a topic that interests you. / Narrow it down to one question. / Find and evaluate sources. / Take notes and write down where they come from. / Organise your findings and draw a conclusion. / Present and answer questions. || Write down the sources as you go. It is very hard to find them again afterwards.
34? Which slide is best? | a photograph and five words | the full text of the talk | three graphs and a table | twelve bullet points in small letters || People cannot read and listen at the same time.
34F Someone in the audience asks a question you cannot answer. What are good replies? | I don't know, but I can find out. ; My sources don't say anything about that. | That's a stupid question. ; Of course, the answer is yes. (you are guessing) || Honesty makes you more credible, not less.
45? You find a source that contradicts your conclusion shortly before you hand in. What do you do? | include it and discuss how it affects the conclusion | pretend that you have never seen the source | change your notes on all the other sources so that they fit | hand in without a conclusion || Research is about finding out what is true, not about being right.
5? What is the difference between a report and a discussion? | A report tells what you found; a discussion weighs what it means. | A report is always given orally; a discussion is always in writing. | A report has no sources; a discussion has at least five. | A report gives your opinion; a discussion hides it. || A strong project needs both.
`, 2);
/* ---------- Lytting ---------- */
const LYTT = lytting(`
# Hi, this is Zainab from the theatre group. I'm calling about Saturday. We've had to change the time, because the hall is being used for a wedding until four. So we start at five instead of two. Please bring your costume, but not the shoes, because we've borrowed some that fit everyone. Almost everyone. And one more thing: Oliver has lost his voice, so if you know his lines, call me back before Friday. You'd be saving my life.
:? When does the rehearsal start? | at five | at two | at four | on Friday || "We start at five instead of two."
:? Why has the time been changed? | The hall is being used for a wedding. | Oliver has lost his voice. | The shoes have not arrived yet. | Zainab has promised to be somewhere else. || The wedding lasts until four.
:? What should people bring? | their costumes | their shoes | Oliver's lines | wedding presents || "Please bring your costume, but not the shoes."
:? What does Zainab need help with? | finding someone who knows Oliver's lines | finding a new hall for the performance | borrowing shoes that fit everyone | inviting more guests to the wedding || "If you know his lines, call me back before Friday."
:? What does "You'd be saving my life" mean here? | It would be a great help. | She is seriously ill. | It is dangerous to call. | She will pay for it. || It is an everyday exaggeration, a hyperbole.
# Welcome to the harbour museum. Before we start, a few practical things. The tour takes fifty minutes. Photography is allowed, but please turn off the flash in the painting gallery, because strong light damages the colours. The café on the ground floor closes at half past four today, half an hour earlier than usual. If you get separated from the group, we meet again by the anchor in the entrance hall at three o'clock.
:? Why must visitors turn off the flash? | It damages the paintings. | It disturbs the other visitors. | It is dangerous for the eyes. | It is against the law. || "Strong light damages the colours."
:? When does the café normally close? | at five o'clock | at half past four | at four o'clock | at three o'clock || It closes at 4.30 today, half an hour earlier than usual. So normally it is 5.00.
:? How long is the tour? | 50 minutes | 15 minutes | 30 minutes | 3 hours || "Fifty minutes."
:? Where should you go if you lose the group? | to the anchor in the entrance hall | to the café on the ground floor | to the gallery with the old paintings | to the harbour outside || "We meet again by the anchor in the entrance hall."
# People ask me what a sound recordist actually does. I collect silence. That may sound odd, but every place has its own. Before we leave a film set, I ask everybody to stand still for one minute while I record the empty room. The actors hate it. The director looks at the clock. But when the film is edited, we need that minute to fill the gaps between the words. If the background suddenly disappears, the audience notices at once, even if they can't say what is wrong.
:? What is the speaker's job? | recording sound for films | acting in old silent films | directing plays | repairing clocks || "What a sound recordist actually does."
:? What must everybody do before they leave the set? | stand still for a minute | record their own lines | clean the empty room | watch the film once || "I ask everybody to stand still for one minute."
:? What is the recording of the empty room used for? | filling the gaps between the words | frightening the audience | timing how long the actors can speak | replacing the music || Without it, the background would disappear between the lines.
:? How do the others react to the minute of silence? | with impatience | with enthusiasm | with fear | with laughter || "The actors hate it. The director looks at the clock."
:? What does the speaker say about the audience? | They notice a mistake without knowing what it is. | They always know when a scene was recorded. | They prefer films without any sound at all. | They never notice anything at all about the sound. || "Even if they can't say what is wrong."
# Accents are strange things. I grew up in Glasgow, and I never thought that I had one. Other people had accents. Then I moved to London, and on my first day at work a colleague repeated everything I said, very slowly, as if she was translating me for the others. She meant to be kind. I went home and practised saying "world" in front of the mirror. Now, thirty years later, I train new employees, and the first thing I tell them is: don't practise in the mirror. Let them get used to you.
:? What did the speaker believe while growing up? | that only other people had accents | that the Glasgow accent was ugly | that everyone spoke like in London | that accents could be removed || "I never thought that I had one. Other people had accents."
:? How did the colleague make the speaker feel? | embarrassed, although she meant well | proud of the accent from Glasgow | grateful for the help with translation | amused by the situation at work || The speaker went home and practised in front of the mirror.
:? What is the speaker's advice today? | Keep your accent. | Practise in the mirror. | Move to London. | Speak very slowly. || "Let them get used to you."
:? What is ironic in the first part? | We never notice our own accent. | Nobody in London has an accent. | The colleague came from Glasgow. | The speaker is a translator. || Everyone has an accent, but we hear only the ones that differ from our own.
# Today's debate is about whether public libraries should stop charging fines for late books. First speaker: Fines punish the wrong people. A family with money pays and forgets it. A family without money stays away, and their children stop reading. Libraries that have dropped the fines report that more books come back, not fewer. Second speaker: I like the idea, but I'm worried about the message. If nothing happens when you're late, what about the person who is waiting for the book? I'd rather have a smaller fine, or let people pay by reading. An hour in the library, and the debt is gone.
:? Why does the first speaker want to remove fines? | They keep poor families away from the library. | They bring in too little money for the library. | They are too complicated to calculate. | They make rich families stop reading. || "A family without money stays away."
:? What evidence does the first speaker give? | experience from libraries without fines | a law from another country | a personal story about a late book | figures that show how much families earn || More books came back, not fewer.
:? Whom is the second speaker worried about? | the person who is waiting for the book | the person who works at the library desk | the author of the book | the family with money || "What about the person who is waiting for the book?"
:? What does the second speaker suggest? | paying the debt by reading | doubling the fines | closing the library earlier | buying more copies || "An hour in the library, and the debt is gone."
:? How would you describe the second speaker's position? | partly in agreement, looking for a compromise | completely against the first speaker's ideas | completely in agreement with the first speaker | not interested in the subject at all || "I like the idea, but …" followed by an alternative.
# In the 1950s a young engineer was asked to explain why the elevators in a tall building were so slow. People complained every day. New elevators would have cost a fortune. He studied the problem for a week, and then he suggested putting up mirrors beside the doors. The complaints stopped. The elevators were just as slow as before, but nobody was bored any longer. I don't know whether the story is true. I've heard it told about at least three buildings. But I tell it to my students every autumn, because it is about asking the right question. The problem wasn't the speed. It was the waiting.
:? What was the complaint about? | slow elevators | dirty mirrors | high rent | a lack of stairs || "People complained every day."
:? What did the engineer suggest? | mirrors beside the doors | new and faster elevators | a different building | a clock on every floor || The mirrors gave people something to do.
:? Why did the complaints stop? | People were no longer bored. | The elevators became faster. | Fewer people used them. | Nobody dared to complain. || The elevators were just as slow as before.
:? How certain is the speaker that the story is true? | not certain at all | absolutely certain | quite certain, since there are sources | certain that it is false || "I don't know whether the story is true." The speaker is honest about using it as an illustration.
:? What is the point of the story? | Make sure that you are solving the right problem. | Always choose the cheapest solution. | Never listen to people who complain about small things. | Tall buildings need more mirrors. || "The problem wasn't the speed. It was the waiting."
# Interviewer: You've lived in Mumbai all your life, and you write novels in English. Do people ever ask you why? Author: All the time. Mostly people from London. They ask, "Why don't you write in your own language?" And I say, "I do." I dream in Hindi, I quarrel in Marathi and I write in English. My grandmother would say that I have three kitchens and still can't cook. Interviewer: So English isn't a foreign language to you? Author: It came here on a ship with a gun in its hand, and I don't forget that. But it's been here longer than some of the trees. We've put our own spices in it.
:? What languages does the author use, and for what? | Hindi for dreams, Marathi for quarrels, English for writing | English for dreams, Hindi for quarrels, Marathi for writing | Marathi for dreams, English for quarrels, Hindi for writing | English for everything except cooking || "I dream in Hindi, I quarrel in Marathi and I write in English."
:? What does "a ship with a gun in its hand" refer to? | colonisation | tourism | a novel by the author | the import of trees || English came to India with British colonial power.
:? What does "We've put our own spices in it" mean? | Indians have made English their own. | Indian food is popular in England. | The author also writes cookery books. | English has become harder to understand. || The metaphor follows up the picture of the kitchens.
:? What does the grandmother's joke mean? | many languages, but none of them mastered | many houses, but never enough space for all | too much food for one family | too little time to write novels || It is a loving joke about having three languages.
:? What is the author's attitude to English? | mixed: aware of the history, but at home in it | hostile: wants to stop using the language | indifferent: does not care about languages | nervous: always afraid of making silly mistakes || "I don't forget that. But …"
# I'd like to talk about failure, and I'm something of an expert. My first company sold umbrellas that played music. It rained a lot that year, and still nobody bought them. What I learned wasn't that the idea was bad. It was bad, but I could have found that out in an afternoon by asking ten people at a bus stop. Instead I asked my friends, and my friends were kind. That was the expensive part. So if you remember one thing: ask someone who doesn't love you.
:? What did the first company sell? | umbrellas that played music | music for buses and bus stops | raincoats for children | advice for new companies || "My first company sold umbrellas that played music."
:? What was the speaker's real mistake? | asking only friends for their opinion | starting in a year with little rain | selling the product too cheaply | not having a good enough bus stop || The friends were kind instead of honest.
:? What does "ask someone who doesn't love you" mean? | Get honest feedback from strangers. | Do not mix love and business with each other. | Ask your enemies to help you. | Do not trust people who smile. || People who are close to you often want to spare your feelings.
:? What is the tone of the talk? | self-mocking and humorous | bitter and angry | sad and completely without hope | formal and scientific || "I'm something of an expert" in failure.
:? What could the speaker have done "in an afternoon"? | test the idea on potential customers | build a better and much cheaper umbrella | write a business plan | find a new job || Ten people at a bus stop would have been enough.
# Let's look at the figures for a moment. Last year the number of cyclists in our city rose by eight per cent. That sounds good. But most of the increase came in the three districts that got new cycle lanes. In the other seven there was hardly any change. If you build it, they will come. If you only talk about it, they won't. So when the council tells you that people here "just don't want to cycle", ask them which streets they're thinking of.
:? How much did cycling increase in the city as a whole? | 8 per cent | 80 per cent | 18 per cent | 3 per cent || "Rose by eight per cent."
:? Where did most of the increase take place? | in districts with new cycle lanes | in all ten districts equally | in the seven oldest districts | in the small villages outside the city || Three districts got new lanes, and most of the increase was found there.
:? What is the speaker's main claim? | Good cycle lanes make people cycle. | People in the city do not want to cycle. | The council has built too many lanes. | The figures cannot be trusted. || "If you build it, they will come."
:? Why does the speaker say, "That sounds good. But …"? | to show that the average hides large differences | to say that eight per cent is a wrong figure | to warn people against cycling in the city centre | to thank the council for a good year || An average can hide that most places have not changed at all.
:? What does the speaker want the audience to do? | question the council's claim | buy a new bicycle | move to a district with new cycle lanes | count the cyclists || "Ask them which streets they're thinking of."
`);
ferd({
  id: "e12-lytting", kap: "Write and research", navn: "Hear what is really meant", ikon: ")))", om: "Intervjuer, debatter og foredrag: hovedpoeng, ironi og det som ikke blir sagt.",
  hint: "Listen for tone and for words such as \"but\" and \"still\".",
  forklar: () => [
    { t: "På dette nivået er det ikke nok å høre *hva* som blir sagt. Du må høre **hva som menes**.", f: prat([["Boss", "That's a very brave proposal."], ["You (thinking)", "Oh no. They think it's crazy."]]) },
    { t: "Lytt etter **vendeord**. Det viktigste kommer nesten alltid etter <but>.", f: linjer([["I like the idea,", ["but", "rod", "nå kommer det"], "I'm worried about the message."]]) },
    { t: "**Tonefallet** kan snu meningen. Trykk på feil sted, en pause eller et sukk er signaler på ironi." },
    { t: "Ta notater i **to kolonner**: hva taleren sier, og hva du tenker om det. Da er du klar for spørsmål etterpå.", f: tab([["Taleren", "Jeg"], ["<cyclists +8 %>", "hvor? alle bydeler?"], ["<build lanes>", "koster hva?"]]) }
  ]
}, [[lyttOppg(LYTT)]], ``);
}
