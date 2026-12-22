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
const lagO = (type, sp, felt, los, { hint, hvis, ...mer } = {}) => { const [s, ark] = String(sp).split(" ¤ "), o = { type, sp: mk(s.trim()), ...felt, losning: steg(los), ...EN, ...mer }; if (ark) o.fig = F.ark(ark.trim().replace(/¶/g, "\n").split(/\n\s*\n/).map(en).join("\n\n"), { farge: "graa" }); if (hint) o.hint = mk(hint); if (hvis) o.hvis = Object.fromEntries(Object.entries(hvis).map(([k, v]) => [k, mk(v)])); return o; };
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
    skriv: (r, n) => { const x = r.av(vindu(O, n).filter(x => x.s)), m = /\[([^|\]]+)/.exec(x.s)[1]; return TE(`Write the missing word. It means "${x.d}" and begins with "${m[0]}".¶¶${x.s.replace(/\[[^\]]+\]/, "____")}`, m, los(x), { hint: `~På norsk: ${x.no}. Ordet har ${m.length} bokstaver.` }); },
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
const tab = (l, o) => F.tabell(l.map(r => r.map(nb)), o), ark = (t, tittel = "", farge = "bla") => F.ark(t.replace(/¶/g, "\n").split(/\n\s*\n/).map(en).join("\n\n"), { tittel: tittel && en(tittel), farge }), prat = l => F.chat(l.map(([a, b]) => [a, `{en:${b}}`]));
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
    { t: "På sitt største, rundt 1920, styrte Storbritannia omtrent **en fjerdedel** av jordas land og folk. Derfor snakkes engelsk på alle kontinenter i dag.", f: tidsl([["1600", "Handel: Det østindiske kompani"], ["1700-tallet", "Sukker, slaver og bosettinger"], ["1800-tallet", "Fabrikker, jernbaner, erobringer"], ["1947", "India og Pakistan blir selvstendige"], ["1960-årene", "De fleste afrikanske koloniene blir fri"]]) },
    { t: "Hvorfor ble imperiet oppløst? Ikke av én grunn: krigene hadde gjort Storbritannia **fattig**, og folk i koloniene **krevde** selvstyre, i massebevegelser, streiker og noen steder krig.", f: bokser([["Press nedenfra", "Gandhis ikkevoldskampanjer, opprør i Kenya", "gronn"], ["Svakhet i sentrum", "Gjeld etter to verdenskriger", "rod"], ["Nytt syn", "Koloniherredømme ble vanskeligere å forsvare", "bla"]]) },
    { t: "**Samveldet** (<the Commonwealth>) er en frivillig sammenslutning av over femti land. De fleste er tidligere kolonier. Noen få av dem har fortsatt den britiske kongen som statsoverhode, for eksempel Canada og Australia.", f: spalter([["Er", "gronn", ["frivillig", "samarbeid", "idrettsleker"]], ["Er ikke", "rod", ["et imperium", "en militærallianse", "styrt fra London"]]]) },
    { t: "Når du drøfter imperiet, må du skille mellom **hensikt, virkning og ettermæle**. Jernbanene i India ble bygd for å frakte varer og soldater. At de er nyttige i dag, gjør ikke hensikten bedre.", f: feilrett([["The British gave India railways, so the Empire was good.", "The railways were built to serve British interests, although India later benefited from them."]]) }
  ],
  tekster: tekster(`
# The Line
In the summer of 1947 a London lawyer named Cyril Radcliffe was given five weeks to divide British India. He had never been there. In front of him lay maps, population figures and piles of letters. He was to draw a border between a mainly Hindu India and a mainly Muslim Pakistan, through two provinces where people of different faiths had lived side by side for centuries.

The border was made public on 17 August, two days *after* independence. By then millions were already on the move, most of them in the wrong direction, as it turned out, or the right one, depending on a line they had not yet seen. Between ten and twenty million people had to leave their homes. Hundreds of thousands, perhaps as many as a million or more, were killed.

Radcliffe refused to take his fee. He burned his papers and never went back.
:? What was Radcliffe's task? | to draw a border | to write a constitution | to count the population | to lead the army || He was to divide British India into two states.
:? What does the text suggest about the preparations? | There was far too little time and knowledge. | They had been discussed for many years by experts. | They were carried out by people who lived there. | They were delayed because the maps had disappeared. || Five weeks, and he had never been to India.
:? Why is it important that the border was published two days after independence? | People had fled without knowing where the line would be. | The new governments had already torn down the border. | The letters had not reached London in time for the deadline. | Radcliffe had wanted to keep the border secret for ever. || Millions were moving without knowing which country they would end up in.
:? What do the last two sentences suggest? | that he knew what the line had cost | that he was proud of what he had done | that he was angry about his low pay | that he wanted to write a book about it || Facts that are given without comment can speak loudly.
:? Why does the text say "hundreds of thousands, perhaps as many as a million or more"? | The number is uncertain, and an honest text says so. | The writer has forgotten to look up the correct number. | The number is a secret that nobody is allowed to print. | The writer wants to make the number seem small. || Historians disagree. Precision about uncertainty is a sign of quality.
:? What is the wider point about empires? | Decisions taken far away can shape lives for generations. | Lawyers should never be allowed to travel abroad. | Borders are always drawn by those who live near them. | Maps were not accurate enough until modern times. || The relationship between India and Pakistan is still marked by the partition.
# The Ship and the Papers
In June 1948 a ship called *Empire Windrush* arrived at Tilbury near London. On board were several hundred people from the Caribbean. Many of the men had served Britain in the war. They were British subjects, and the country needed workers for its hospitals, buses and factories.

The welcome was mixed. There were jobs, but there were also signs in windows that said that Black people could not rent a room. The newcomers stayed, worked, married, founded churches and changed the music, the food and the language of British cities. They are known as the Windrush generation.

Seventy years later, in 2018, it became known that some of them had lost their jobs, been refused medical treatment or even been deported. They had come as children, quite legally, and nobody had told them that they would one day have to prove it. The government had to apologise. Some of the landing cards that could have helped them had been destroyed by the authorities a few years earlier.
:? Why did Britain need people from the Caribbean after the war? | There was a shortage of workers. | There was a shortage of soldiers. | The ships were almost empty. | The music scene was too quiet. || Hospitals, buses and factories needed people.
:? What was their legal position when they arrived? | They were British subjects. | They were refugees without papers. | They were tourists on a short visit. | They were prisoners of war. || People from the colonies had the right to live in Britain.
:? What was the scandal in 2018 about? | Legal residents were treated as illegal immigrants. | Immigrants had forged their old landing cards. | The ship had sunk with all its passengers. | The government had paid too much in wages. || They had never been given papers and had never been told that they needed any.
:? What is ironic about the landing cards? | Those who demanded proof had destroyed it. | Those who lost their jobs had forged the proof. | Those who apologised had found all the proof. | Those who came by ship had thrown away the proof. || The authorities asked for documents that they had themselves thrown away.
:? How does the story connect the Empire with Britain today? | Those who built the country are still asked if they belong. | Everyone has forgotten where their grandparents came from. | Nobody in Britain has family in other parts of the world. | The Empire still decides who may work on the buses. || "We are here because you were there," as a well-known saying goes.
# What the Bat Remembers
Cricket came to the Caribbean with the planters. At first the enslaved were allowed to fetch the ball. Later they were allowed to bowl, because bowling in that heat was hard work, and gentlemen preferred to bat.

It took a long time before a Black player was made permanent captain of the West Indies team. That happened in 1960. In the decades that followed, the islands that had been taught the game beat those who had taught it. In 1984 they came to England and won five matches out of five. Supporters called it a "blackwash".

The writer C. L. R. James from Trinidad saw this long before most historians. In a book from 1963 he asked: "What do they know of cricket who only cricket know?" To understand what happens on the pitch, he meant, you have to understand what has happened outside it.
:? Why were the enslaved allowed to bowl? | It was the hard part of the game. | They were better at it than others. | It was the most prestigious part. | The rules of the game demanded it. || "Gentlemen preferred to bat."
:? Why was the change of captain in 1960 important? | It broke with the idea of who should lead. | It made the matches shorter than before. | It was the first time they had a captain. | It led to new rules about the ball. || The captaincy had been reserved for white players for as long as possible.
:? What did the victories in the following decades mean to many supporters? | more than sport: a kind of settlement with history | less than sport: nobody cared about the results | only money for the players and their families | proof that the game should be banned in England || The former colonies beat the former masters at their own game.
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
:? What historical background does the picture of the brother point to? | the uprising against British rule in Kenya | the First World War in East Africa | the slave trade on the coast of Kenya | the partition of India and Pakistan || In the 1950s the British fought the Mau Mau uprising and put tens of thousands of people in camps.
:? What does the grandchild want? | a clear answer about right and wrong | to get both pictures when he dies | to travel to London with him | to hear more about the Queen || The grandchild thinks he must take a side.
:? What does the simile of the small print tell us about the grandfather? | He finally understands what the grandchild is asking. | He has lost his glasses and cannot see the child. | He thinks that the grandchild is too short. | He is reading a contract about the house. || "As if I had been a small print that he could finally read."
:? How should we understand his last line? | He refuses a way of thinking that divides everything in two. | He wants the grandchild to move to Britain and study. | He believes that the British always ask polite questions. | He admits that he has chosen the Queen over his brother. || "Divide and rule" was a colonial strategy. The irony is gentle, but sharp.
:? Why is the form of the short story suited to this subject? | It can hold two truths at the same time without solving them. | It can give more facts than a history book can ever do. | It can prove what happened to the brother in the camp. | It can tell the reader exactly what to think of the Empire. || A statistic shows how many. A story shows how it feels to live with it.
`)
}, [[IMPT.rekke, "123"], [IMPT.naar, "3"], [ARV.hvilken, "1234"], [ARV.sorter, "2345"], [ARV.alle, "5"], [IMPT.par, "24"]].filter(x => x[0]), `
12? What is the Commonwealth today? | a voluntary association of countries, most of them former colonies | a military alliance of countries, led by the British prime minister | another name for England, Scotland and Wales | the area that Britain still rules as colonies || It has more than fifty members, and they cooperate on sport, trade and education, among other things.
23F Why did Britain give up its Empire after 1945? | The country had large debts after the war. ; People in the colonies demanded independence. | The colonies had run out of people. ; A referendum was held in all the colonies. || It was a combination of pressure from the colonies and weakness in the centre.
34? What does "decolonising the curriculum" mean? | asking whose voices and views are missing at school | removing every book that was written in Britain | teaching only in languages other than English | moving schools out of former colonial buildings || The idea is debated. Supporters want a broader picture, and critics fear that good texts will be thrown out.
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
    { t: "I 1941 skrev en amerikansk redaktør om <the American century>. Etter andre verdenskrig var USA det rikeste landet i verden, og nesten uskadd av krigen.", f: tidsl([["1948", "Marshall-hjelpen"], ["1949", "NATO"], ["1950–1989", "Den kalde krigen"], ["fra 1990-årene", "Internett og teknologiselskaper"]]) },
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
:? What does "as she had seen it done" tell us about the farewell? | She is acting out a scene from a film. | She has done it many times before. | She does not mean what she says. | She has practised it with a doctor. || American films have given her gestures and words for a moment in her own life.
:? Why does the narrator send a postcard with a horse on it? | to let her keep her picture of America | because there were many horses in Chicago | to show how much the narrator missed home | because horses were cheaper than letters || A small act of love: the image is more important than being right.
:? What does the story say about soft power? | It works through dreams, even far from the source. | It works only on those who have been to the USA. | It makes people hate the place where they live. | It is planned in detail by the government in Texas. || Nobody has forced her. She has made Texas her own.
# Sixteen Countries and a Bill
In the winter of 1947 there was hunger in Europe. Cities lay in ruins, and coal was hard to get. That summer the American secretary of state, George Marshall, suggested an enormous programme of aid. From 1948 to 1952 sixteen countries, among them Norway and Britain, and in addition the western part of Germany, received about thirteen billion dollars' worth of food, fuel, machines and money.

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
:? Where did the blues come from? | from the descendants of enslaved people in the South | from teenagers in Liverpool and in London | from sailors who worked on the Atlantic ships | from famous theatres in New York and Chicago || The Mississippi Delta around 1900.
:? What is ironic about the bands' success in America? | They made Americans discover American music. | They had never heard any American music. | They sang only traditional English songs. | They were paid less than the blues singers. || The music had to cross the ocean twice in order to be noticed at home.
:? What does the second singer's comment criticise? | that others earned money on their work | that the audience made too much noise | that the bands had forgotten to say thank you | that the records arrived by ship || "They got the money. We got the thank-you."
:? What does the image of the theatre at the end mean? | Borrowing is unfair when one side is shut out. | Musicians should only play their own music. | Theatres are better than concerts for the blues. | All music must be performed on the same stage. || It depends on power: who has access to the stage, the radio and the money?
:? What does the example show about cultural influence? | It moves in several directions and is seldom equal. | It goes only from the USA to the rest of the world. | It is always planned by large record companies. | It stopped when the bands from Liverpool broke up. || Africa → America → Britain → America.
# The Uninvited Teacher (opinion piece, invented)
My country is small. When the great power across the sea has an election, we stay up all night. When we have one, their newspapers print a map, so that readers can find us.

I am not writing to complain. We have borrowed their songs, their search engines and their word for "weekend". My children say "What's up?" to a dog that has never left our street. When the great power speaks of freedom, I still feel something move in my chest.

That is precisely why I am hard to please. Nobody expects much from a bully. But from a teacher we expect that she follows her own rules. When she says that laws apply to everyone, and then leaves the courtroom when it is her turn, the whole class notices. She thinks that we have stopped admiring her because we are jealous. No. We have been doing the homework she gave us.
:? What is the point of the map in the first paragraph? | Attention goes mainly in one direction. | The great power has excellent newspapers. | The small country has moved its borders. | Elections are difficult to understand. || We know everything about them, and they need a map to find us.
:? Which comparison carries the text? | the great power as a teacher | the small country as a dog | the election as a map | freedom as a homework || It begins in the title and is developed in the last paragraph.
:? What does "leaves the courtroom when it is her turn" refer to? | a state that will not be judged by the rules it teaches | a teacher who does not come to work on time | a judge who is tired after a long day in court | a pupil who has not done the homework || The USA is not a member of the International Criminal Court, for example.
:? What does the last sentence mean? | We criticise because we believe in the ideals we were taught. | We have more homework than the pupils in other countries. | We no longer want to learn anything from the great power. | We are jealous of the power and wealth of the teacher. || The criticism is itself a result of the influence.
:? How would you describe the tone? | disappointed, but affectionate | cold and scientific | aggressive and threatening | sleepy and indifferent || The writer still feels "something move in my chest".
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
const SYST = eksbank({ "only in the United Kingdom": "a parliamentary monarchy with an uncodified constitution", "only in the United States": "a federal republic with a written constitution and separated powers", "in both countries": "two old democracies with a shared legal tradition" }, `
The head of government can lose office overnight if parliament withdraws its confidence. | only in the United Kingdom | a vote of no confidence brings down the government
The head of state is also the head of government. | only in the United States | the president has both roles
Members of the lower house are elected in single-member districts. | in both countries | constituencies in the UK, congressional districts in the USA
Ministers are usually members of parliament themselves. | only in the United Kingdom | in the USA, members of the cabinet cannot sit in Congress
Courts build on earlier decisions, so-called common law. | in both countries | the USA inherited the system from England
The head of state inherits the position. | only in the United Kingdom | a hereditary monarch
The highest court can declare laws invalid because they break the constitution. | only in the United States | the British Supreme Court cannot strike down an act of parliament in this way
Two large parties have long dominated politics. | in both countries | the election system favours large parties
The person who runs the country can serve only two full terms as an elected leader. | only in the United States | since the 22nd Amendment of 1951
Parliament is, in principle, free to change any law with a simple majority. | only in the United Kingdom | this is called parliamentary sovereignty
Amending the constitution requires three quarters of the states. | only in the United States | that is why it seldom happens
Candidates use slogans, posters and social media to win votes. | in both countries | but the rules for spending are very different
The government normally controls the majority in the lower house. | only in the United Kingdom | otherwise it could not govern
The president may face a Congress controlled by the other party. | only in the United States | this is called divided government
`, { hva: "country", spm: "Where is this true?", finn: "Which statement is true #?", sort: "Where does each statement belong?", hint: "Think: monarch and parliament, or president and Congress? Or a shared inheritance?" });
const GRUNN = ordbank(`
separation of powers | lawmaking, government and courts are kept apart | maktfordeling | In the USA the [separation of powers|separation of parents|balance of trade] is written into the constitution.
parliamentary sovereignty | parliament is the highest legal authority | parlamentets suverenitet | [Parliamentary sovereignty|Parliamentary holiday|Personal sovereignty] means that no court can cancel an act passed at Westminster.
federalism | power is shared between the nation and the states | føderalisme | Because of [federalism|feudalism|fatalism], the death penalty exists in some states but not in others.
judicial review | the courts can test whether a law or decision is legal | domstolskontroll, prøvingsrett | Through [judicial review|a book review|a theatre review], judges can stop a law that violates the constitution.
impeachment | a formal charge against a president or other high official | riksrett | The House of Representatives can start an [impeachment|improvement|embankment].
hung parliament | no party has a majority of the seats | parlament uten flertall | The election ended in a [hung parliament|full parliament|hunger strike], and long negotiations followed.
primary election | voters choose a party's candidate before the main election | primærvalg | She won the [primary election|primary school|general store] in Iowa.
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
    { t: "Når du sammenligner, bruk **samme mål på begge**. Ikke ett avsnitt om hvert land, men ett avsnitt om hvert tema.", f: tab([["Tema", "UK", "USA"], ["<Head of state>", "monark", "president"], ["<Upper house>", "utnevnt", "valgt"], ["<Constitution>", "ukodifisert", "kodifisert"], ["<Courts>", "kan ikke oppheve lover", "kan oppheve lover"]]) },
    { t: "Vanlig feil: å skrive at Storbritannia «ikke har noen grunnlov». Det har en, men den står ikke i **ett** dokument.", f: feilrett([["Britain has no constitution.", "Britain has an uncodified constitution."]]) }
  ]
}, [[SYST.hvilken, "123"], [SYST.sorter, "2345"], [SYST.alle, "45"], [GRUNN.defOrd, "12"], [GRUNN.hull, "123"], [GRUNN.par, "34"], [GRUNN.skriv, "45"]], `
12R Put the milestones in chronological order. | Magna Carta, 1215 / the English Bill of Rights, 1689 / the American Constitution, 1787 / equal voting rights for British women and men, 1928 || Each step limited power or gave a share of it to more people.
23P Match the British term with the American one that is closest. | constituency = congressional district ; MP = member of the House of Representatives ; Chancellor of the Exchequer = Secretary of the Treasury ; Foreign Secretary = Secretary of State || They are similar, but not identical. An American cabinet member does not have a seat in Congress.
34? What is a "government shutdown" in the USA a result of? | Congress and the president cannot agree on a budget. | The president has gone on holiday without a deputy. | The Supreme Court has closed all public offices. | The voters have rejected the constitution. || In the UK a government that cannot get its budget through parliament would normally have to resign.
4? Why can a British government usually carry out its programme faster than an American president? | It normally controls the majority in the House of Commons. | It does not need the support of any elected body at all. | It can order the courts to approve all the new laws. | It is elected for life and does not have to hurry. || The executive grows out of the legislature. This is sometimes called a "fusion of powers".
45? "The British system is flexible, but it depends on people behaving decently." What is the speaker worried about? | Many of the rules are customs and not laws. | The monarch has too much power over parliament. | The constitution is too difficult to change. | The courts can cancel every new act of parliament. || Such unwritten rules are called conventions. They work as long as everybody respects them.
45? Why is a new judge on the American Supreme Court such a big political event? | Judges sit for life and can overturn laws. | Judges are elected directly by the people. | Judges choose the next president together. | Judges are always former presidents. || One appointment can influence decisions about abortion, voting or weapons for decades.
45F Which historical reasons help to explain the American separation of powers? | The colonists had rebelled against a king. ; Small states feared being ruled by the large ones. | The founders wanted a strong hereditary ruler. ; The founders wished to copy the British system in detail. || That is also why every state, large or small, has two senators.
5? Which sentence compares best? | Whereas a British prime minister depends on the Commons, an American president is elected separately and may face a hostile Congress. | Britain has a prime minister, and the USA has a president, who lives in the White House in Washington. | In Britain there is a parliament. In Britain there is also a king. The USA is a republic with fifty states. | The American system is better, since it has a written constitution and more people live there. || One topic, both countries and the point of the difference, in one sentence.
5? What does "democratic deficit" mean in a debate about the House of Lords? | Its members influence laws without having been elected. | Its members spend far more money than they receive. | Its members do not take part in the debates often enough. | Its members are elected by only a few voters each. || Supporters answer that the Lords contribute experience and can only delay most laws, not stop them.
`, 3);
/* ---------- To land, samme spørsmål ---------- */
const HISTB = eksbank({ "difference in history": "the two countries started from different places", "difference in system": "laws and institutions work differently", similarity: "the two countries have this in common" }, `
Britain created a national health service in 1948, while the USA relied on private insurance. | difference in system | two ways of organising health care
Both countries had strong movements for women's right to vote before the First World War. | similarity | the movements inspired each other
In South Africa the oppressed were the majority, whereas Black Americans were a minority. | difference in history | it influenced what a free election would lead to
Both Australia and Canada took indigenous children from their families. | similarity | the same policy in two countries
New Zealand has a treaty from 1840 with the Māori; Australia never made a treaty of that kind. | difference in history | it has given the Māori a legal argument
In the USA each state decides on its own school system, while England has a national curriculum. | difference in system | federalism against a more centralised state
Ireland left the United Kingdom after a war; Scotland got its own parliament through a referendum. | difference in history | two roads to self-government
Both the USA and South Africa used laws to keep people apart by race. | similarity | segregation and apartheid
Weapons are part of the American constitution, whereas British law treats them as an exception. | difference in system | a right against a permission
Both countries have large cities where dozens of languages are spoken. | similarity | immigration has marked them both
`, { hva: "kind of point", spm: "What does this sentence point out?", sort: "Sort the sentences.", hint: "Look at the linking word: both, while, whereas." });
ferd({
  id: "e13-historie", kap: "Power and influence", navn: "Two countries, one question", ikon: "A | B", om: "Helse, stemmerett, raseskille og urfolk: sammenlign to land og forklar forskjellen.", lang: true, andel: .3, rask: r => { const x = r.av(HISTB.X.filter(y => y.e.length < 105)); return { q: en(x.e), svar: x.k, feil: andre(r, HISTB.N, x.k, 2) }; },
  hint: "Find the common question first. Then look for the turning points in each country.",
  forklar: () => [
    { t: "En god sammenligning har **ett spørsmål og to land**. Og den svarer ikke bare på *hva* som er ulikt, men *hvorfor*.", f: linjer([[["What is different?", "graa", "beskrivelse"]], ["→", ["Why did it turn out differently?", "gronn", "forklaring"]]]) },
    { t: "Let etter **veivalget**: øyeblikket da landene gikk hver sin vei. Under krigen fikk amerikanske arbeidsgivere ikke høyne lønna, så de lokket med helseforsikring. Etter krigen valgte Storbritannia skatt.", f: tab([["", "UK", "USA"], ["1940-årene", "alle rammet av bomber, samme plan for alle", "forsikring gjennom jobben"], ["Resultat", "<National Health Service>", "<private insurance>"]]) },
    { t: "Bruk **sammenligningsord** som viser hva slags forhold det er.", f: bokser([["Likt", "<both, likewise, in the same way>", "gronn"], ["Ulikt", "<whereas, while, by contrast>", "rod"], ["Delvis", "<although both …, only …>", "oransje"]]) },
    { t: "Vanlig feil: å måle det ene landet med det andres målestokk, og å tro at en forskjell betyr at det ene landet er «kommet lenger».", f: feilrett([["The USA has not yet come as far as Britain in health care.", "The USA chose another model, with a higher standard for some and no security for others."]]) }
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
:? Why were British women under thirty excluded in 1918? | Men feared that women would be in the majority. | Young women had asked not to be included. | Young women did not pay any taxes at all. | The queen had demanded it before she signed. || After the war there were fewer men than women.
:? What did the Nineteenth Amendment not solve? | that many Black women were still stopped in other ways | that women in the North were not interested in voting | that women could not be elected as presidents | that men lost the right to vote in the Southern states || Fees, tests and threats remained legal or tolerated for decades.
:? What does the text do with the three dates at the beginning? | It accepts them, and then shows what they hide. | It proves that the history books have invented them. | It replaces them with three other dates. | It uses them to rank the countries. || "They are correct, and yet they are a little too simple."
:? What is the effect of ending with "which women?" | The reader must reconsider what "women" has meant. | The reader understands that the text is unfinished. | The reader gets a list of names to look up later. | The reader is told that the question has no answer. || General words such as "women" and "everyone" can hide those who are left out.
:? What similarity between Britain and the USA does the text show? | The right came in stages and not for all at once. | The right was given by the king in both countries. | The right was won first by the poorest women. | The right came earlier than in New Zealand. || Age and property in one country, race in the other.
# Apart: Two Systems of Separation
On paper they looked similar: separate schools, separate benches, separate beaches. In the American South, segregation grew out of slavery and was accepted by the Supreme Court in 1896, on the condition that the facilities were "separate but equal". They never were. In South Africa, separation had a long history as well, but from 1948 it became a complete system: *apartheid*.

The differences matter. In the USA, the constitution itself promised equal rights. Activists could point to it and say: keep your promise. In 1954 the Supreme Court changed its mind about schools, and in 1964 and 1965 Congress passed laws against segregation. In South Africa there was no such promise to point to. The law was the enemy.

And there was arithmetic. Black Americans were a little over a tenth of the population. They needed allies. Black South Africans were the great majority. The white government knew exactly what a free election would mean, and that is why it took until 1994.
:? What did the two systems have in common? | People were kept apart by law because of race. | They were introduced in the same year. | They were ended by the same person. | They were based on the same constitution. || Schools, benches and beaches.
:? "They never were." What does this short sentence do? | It rejects the claim "separate but equal". | It says that the schools did not exist. | It means that segregation is a myth. | It repeats what the Supreme Court had said. || Three words are enough to expose the lie in the ruling.
:? Why was the constitution useful for American activists? | It contained a promise they could demand to have kept. | It gave the president power over all of the schools. | It had been written by formerly enslaved people. | It was easy to change with a simple majority. || Since 1868 the Fourteenth Amendment has promised "equal protection of the laws".
:? What does "The law was the enemy" mean? | The South African legal system itself was built on inequality. | South African lawyers refused to help the poor. | South Africa did not have any laws at that time. | South African courts were at war with the police. || There, change demanded a new constitution.
:? How does the text explain that South Africa took longer? | A free vote would have ended the rule of the minority. | The population was not interested in having elections. | The American laws had not been translated in time. | The country lacked the money to arrange an election. || "There was arithmetic": the majority relationship decided what was at stake.
# Whose Land? Australia and New Zealand
When the British claimed Australia, they treated the land as if it belonged to nobody. Lawyers later used a Latin term for this: *terra nullius*, "nobody's land". At that time people had lived there for more than 50,000 years. No treaty was signed.

In New Zealand the British did sign one. The Treaty of Waitangi from 1840 was translated badly and broken often, but it existed. When Māori protested in the 1970s, they had a document with signatures to hold up.

In Australia it took until 1992. Eddie Mabo, from an island in the Torres Strait, had gone to court over his family's land. The case lasted for ten years. The High Court finally agreed: the land had never been nobody's. Mabo had died a few months earlier.

You can hear the difference today. In New Zealand the Māori language is official, and all children learn some words of it at school. In Australia there were once more than 250 indigenous languages. Most of them are no longer spoken, or only by old people.
:? What does *terra nullius* mean, and why did it matter? | nobody's land; it made it unnecessary to ask the owners | new land; it described where the ships had arrived | holy land; it protected the places of the ancestors | shared land; it gave both sides the same rights || If nobody owns the land, nobody has to be asked or paid.
:? Why has the treaty been important in New Zealand, although it was broken? | It gave the Māori something to base their demands on. | It gave the British the right to leave the country. | It made sure that no one ever lost any land. | It was written in a language everyone could read. || A broken promise is still a promise.
:? What did the High Court decide in 1992? | that people had owned the land before the British came | that Eddie Mabo must pay for the ten-year court case | that Australia had to sign the Treaty of Waitangi | that nobody was allowed to own islands in the strait || The idea of "nobody's land" was rejected.
:? What is the effect of the last sentence in the third paragraph? | It shows with one fact what the delay had cost. | It explains why the court had changed its mind. | It tells us that the case had been unnecessary. | It introduces a new person into the story. || The sober sentence says more than an angry comment would have done.
:? What claim do the two countries support when they are compared? | An agreement, even a bad one, can be a tool for later generations. | A country should never sign agreements it does not understand. | Languages survive only in countries that have never been colonised. | Courts are always faster than protests at solving old conflicts. || The comparison makes the treaty's importance visible.
# Leaving the Union
Two nations, one question: should we be ruled from London?

Ireland had been joined to Great Britain in 1801. The famine in the 1840s, the struggle over land and the difference in religion made the union hated by many. A rising in Dublin in 1916 was put down, and its leaders were shot. The executions did what the rising had not: they turned public opinion. After a war of independence, most of the island became a free state in 1922. Six counties in the north remained British. The price was a civil war and a border that people died for as late as the 1990s.

Scotland had joined the union in 1707, by a vote in its own parliament, though not a popular one. The Scots kept their own laws, church and schools. There was no famine on the same scale and no executions within living memory. So when the demand for self-government grew, it took the form of campaigns and ballots. In 1999 the Scottish Parliament met again. In 2014, 55 per cent voted to remain in the United Kingdom.
:? What do Ireland and Scotland have in common? | Both have discussed their ties to London. | Both left the United Kingdom in 1922. | Both joined the union in the same year. | Both have fought a recent war with England. || The question is the same, but the histories differ.
:? "The executions did what the rising had not." What did they do? | They made people support independence. | They brought peace to the streets of Dublin. | They convinced London to leave Ireland. | They made the six counties join the rest. || Few had supported the rising at first. The leaders became martyrs.
:? How does the text explain that the conflict was peaceful in Scotland? | Scotland had kept its institutions and had fewer open wounds. | Scotland was so poor that nobody could afford to buy weapons. | Scotland had been promised independence as early as 1707. | Scotland has never had any interest in governing itself. || Own laws, own church and own schools, and no recent executions.
:? What does "though not a popular one" add? | that many ordinary Scots were against the union | that the parliament had very few members | that the vote took place in secret at night | that the English were against the union || It prevents the reader from believing that everyone agreed.
:? Which method does the text use? | It keeps the question the same and compares the paths. | It describes one country and mentions the other in the end. | It ranks the two countries from the best to the worst. | It retells the myths that people tell in the two countries. || One question, two paragraphs in parallel, and explanations along the way.
`)
}, [[HISTB.hvilken, "123"], [HISTB.sorter, "2345"], [HISTB.finn, "23"], [HISTB.alle, "45"]], `
12Y Complete the comparison. | [Both|Neither|Either] countries were British colonies. The USA became independent in 1776, [whereas|because|unless] Australia was given self-government step by step.  || "Whereas" contrasts two facts of equal weight.
34? Which question is best suited for a comparison of two countries? | Why did Canada and the USA develop different health systems? | What is the capital of Canada, and what is the capital of the USA? | Which country is the best one, Canada or the USA? | How many people live in Canada and in the USA today? || It asks for an explanation, and the countries are similar enough to be compared.
45R Put the parts of a comparative paragraph in order. | Both countries limited the right to vote for a long time. / In Britain the barrier was mainly class and property. / In the USA, by contrast, it was above all race. / The reason lies in how each society had been built. / Therefore the later struggles for equality took different forms as well. || Similarity → A → B → explanation → consequence.
`, 2);
}
