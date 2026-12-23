/* Stjernereisen: engelsk, 8. trinn (del 2). Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-8.js. */
{
const TRN = 8;
/* ---------- Skrivemåten i denne filen ----------
   <engelsk> i spørsmål, hint, løsninger og forklaringer blir {en:engelsk}. Valg, svar og tekster som er engelske i seg selv, står uten merke, med sprak: "en".
   Listene går fra lett til vanskelig, og vindu() gir hver grad sitt utsnitt. På 8. trinn er oppgaveteksten norsk, på 9. engelsk fra grad 3, og på 10. engelsk. */
const L = t => t.trim().split("\n").map(x => x.trim()).filter(Boolean);                       // én ting per linje
const del = (s, d = "|") => { const ut = [""]; let i = 0, k = 0; for (; i < s.length; i++) { const c = s[i]; if (c === "[") k++; if (c === "]") k--; if (!k && s.startsWith(d, i)) { ut.push(""); i += d.length - 1; } else ut[ut.length - 1] += c; } return ut.map(x => x.trim()); };   // deler på d, men ikke inni [a|b]
const stor = s => s[0].toUpperCase() + s.slice(1), linjeskift = s => s.replace(/\s*¶\s*/g, "\n");
const e = s => typeof s === "string" ? s.replace(/<([^<>]+)>/g, "{en:$1}") : s, EN = { sprak: "en" };
const dyp = x => typeof x === "string" ? e(x) : Array.isArray(x) ? x.map(dyp) : x && typeof x === "object" ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k === "f" ? k : e(k), k === "f" ? v : dyp(v)])) : x;
const vask = o => { if (o.deler) return { ...o, deler: o.deler.map(vask) }; const { fig, tekst, ...m } = o, ut = dyp(m); if (fig) ut.fig = fig; if (tekst) ut.tekst = tekst; return ut; };
const ferd = f => ferdighet({ fag: "engelsk", trinn: TRN, ...f, forklar: () => f.forklar().map(x => ({ ...x, t: e(x.t) })), oppgave: (n, r) => vask(f.oppgave(n, r)), ...(f.rask ? { rask: (r, n) => dyp(f.rask(r, n)) } : {}) });
// Et utsnitt av en liste som går fra lett til vanskelig: grad 1 får starten, grad 5 slutten
const vindu = (l, n, min = 10, andel = .5) => { const b = Math.min(l.length, Math.max(min, Math.ceil(l.length * andel))), k = Math.round((n - 1) / 4 * (l.length - b)); return l.slice(k, k + b); };
const andre = (r, l, ikke, k = 3) => r.trekk([...new Set(l)].filter(x => ![].concat(ikke).includes(x)), k);
const grader = g => (n, r) => r.av(g[n - 1])(r, n);                                            // grader([[lag, lag], …]): en liste med oppgavelagere per grad
const eng = n => TRN === 10 || TRN === 9 && n > 2, SP = {                                       // [norsk, engelsk]
  fyll: ["Velg det som passer.", "<Choose the option that fits.>"], fylle: ["Fyll ut alle hullene.", "<Fill in all the gaps.>"], velg: ["Hvilken setning er riktig?", "<Which sentence is correct?>"],
  rett: ["Det er én feil i setningen. Skriv hele setningen riktig.", "<There is one mistake here. Write the whole sentence correctly.>"], finn: ["Ett ord er feil. Trykk på det.", "<One word is wrong. Tap it.>"], flere: ["Hvilke setninger er riktige?", "<Which sentences are correct?>"],
  skriv: ["Skriv ordene i parentesen i riktig form.", "<Write the words in brackets in the correct form.>"], par: ["Finn det som hører sammen.", "<Match the pairs.>"], parDef: ["Koble ordet til riktig forklaring.", "<Match each word with its meaning.>"],
  hvilketOrd: ["Hvilket ord passer til forklaringen?", "<Which word fits this explanation?>"], skrivOrd: ["Skriv ordet som mangler.", "<Write the missing word.>"], skrivDef: ["Hvilket ord er dette?", "<Which word is this?>"], sorter: ["Sorter i riktig gruppe.", "<Sort into the right groups.>"],
  utenfor: ["Ett ord hører ikke sammen med de andre. Hvilket?", "<Which word is the odd one out?>"], setning: ["Hvilket ord passer i setningen?", "<Which word fits the sentence?>"], diktat: ["Lytt, og skriv det du hører.", "<Listen, and write what you hear.>"],
  merk: ["Trykk på riktig setning.", "<Tap the right sentence.>"], bygg: ["Bygg setningen.", "<Build the sentence.>"], lytt: ["Lytt, og svar på spørsmålet.", "<Listen, and answer the question.>"], replikk: ["Hva passer best å si?", "<What is the best thing to say?>"],
  samtale: ["Sett samtalen i riktig rekkefølge.", "<Put the conversation in the right order.>"], stemmer: ["Stemmer dette med teksten?", "<Does this agree with the text?>"], sant: ["Er dette riktig?", "<Is this true?>"]
}, sp = (k, n) => SP[k][+eng(n)];

/* ---------- Godtatte skrivemåter ---------- */
const KORT = Object.entries({ "I am": "I'm", "you are": "you're", "we are": "we're", "they are": "they're", "he is": "he's", "she is": "she's", "it is": "it's", "that is": "that's", "there is": "there's", "what is": "what's", "where is": "where's", "who is": "who's", "I will": "I'll", "you will": "you'll", "he will": "he'll", "she will": "she'll", "it will": "it'll", "we will": "we'll", "they will": "they'll", "I would": "I'd", "you would": "you'd", "he would": "he'd", "she would": "she'd", "we would": "we'd", "they would": "they'd", "let us": "let's",
  "is not": "isn't", "are not": "aren't", "was not": "wasn't", "were not": "weren't", "do not": "don't", "does not": "doesn't", "did not": "didn't", "cannot": "can't", "can not": "can't", "could not": "couldn't", "should not": "shouldn't", "must not": "mustn't", "will not": "won't", "would not": "wouldn't", "have not": "haven't", "has not": "hasn't", "had not": "hadn't",
  "I have": "I've", "you have": "you've", "we have": "we've", "they have": "they've", "she has": "she's", "he has": "he's", "it has": "it's", "I had": "I'd", "she had": "she'd", "he had": "he'd", "we had": "we'd", "they had": "they'd" });
const USA = "colour color,favourite favorite,neighbour neighbor,neighbours neighbors,neighbourhood neighborhood,centre center,theatre theater,metres meters,litres liters,grey gray,travelling traveling,travelled traveled,traveller traveler,practise practice,organise organize,organised organized,realise realize,realised realized,recognise recognize,recognised recognized,apologise apologize,apologised apologized,analyse analyze,jewellery jewelry,humour humor,harbour harbor,behaviour behavior,mum mom,maths math,learnt learned,dreamt dreamed,burnt burned,spelt spelled,programme program,towards toward,cancelled canceled,licence license,defence defense,labour labor,honour honor,flavour flavor,rumour rumor,organisation organization,organisations organizations,criticise criticize,summarise summarize,emphasise emphasize".split(",").map(x => x.split(" "));
const bytt = (s, a, b, mer = "") => { const re = new RegExp("(^|[^A-Za-z'])" + a.replace(/'/g, "['’]") + "(?![A-Za-z'’])" + mer, "gi"); return s.replace(re, (m, f) => f + (/[A-Z]/.test(m.slice(f.length)[0]) && !/^I\b/.test(b) ? stor(b) : b)); };
const PART = "(?= (?:not|never|already|just|always|been|been|[a-z]+ed|gone|done|seen|made|taken|given|written|lost|found|known|met|left|bought|broken|eaten|forgotten|told|spoken|read|won|got|kept|sent|spent|become|begun|chosen|grown|heard|held|put|run|said|stolen|thought|worn|built|come|had)\\b)";
// Alle måtene et svar kan skrives på: korte og lange former, britisk og amerikansk, med og uten komma. «Yes, I am.» kortes ikke: kortformen må ha noe etter seg.
const godta = svar => { const ut = [...new Set([].concat(svar))]; for (let i = 0; i < ut.length && ut.length < 70; i++) { const s = ut[i], nye = []; KORT.forEach(([a, b]) => { nye.push(bytt(s, a, b, /not$|cannot/.test(a) ? "" : / (have|has|had)$/.test(a) ? PART : "(?= [A-Za-z])")); if (!/n't$/.test(b) || !new RegExp("^" + b, "i").test(s)) nye.push(bytt(s, b, a, / (have|has|had|is|would)$/.test(a) ? / (have|has|had)$/.test(a) ? PART : PART.replace("(?=", "(?!") : "")); }); USA.forEach(([a, b]) => { nye.push(bytt(s, a, b), bytt(s, b, a)); }); nye.forEach(x => { if (x !== s && !ut.includes(x)) ut.push(x); }); } return [...new Set([...ut, ...ut.map(s => s.replace(/,/g, "")), ...ut.map(s => s.replace(/([a-z']) (so|but|and|or|because|although|while|after|before|if|when|unless|until) /g, "$1, $2 ")), ...ut.map(s => s.replace(/([a-z])-([a-z])/g, "$1 $2"))])]; };

/* ---------- Oppgaver ---------- */
const V = (sp, svar, feil, losning, mer) => ({ type: "valg", sp, svar, feil, losning, ...mer });
const FV = (sp, riktige, feil, losning, mer) => ({ type: "flervalg", sp, riktige, feil, losning, ...mer });
const TE = (sp, svar, losning, mer) => ({ type: "tekst", sp, svar: mer && mer.noye ? svar : godta(svar), losning, ...mer });
const FY = (sp, tekst, losning, mer) => ({ type: "fyll", sp, tekst, losning, ...EN, ...mer });
const RE = (sp, svar, losning, mer) => ({ type: "rekke", sp, svar, losning, ...mer });
const PA = (sp, par, losning, mer) => ({ type: "par", sp, par, losning, ...mer });
const SO = (sp, kurver, ting, losning, mer) => ({ type: "sorter", sp, kurver, ting, losning, ...mer });
const hor = (s, tekst) => ({ lyd: `<${s}>`, lydtekst: tekst || `<${s}>` });                     // «Hør»-knapp, og teksten for enheter uten stemme

/* ---------- Setningsbank ----------  «She [plays|play] chess. | regelkode | (play) = plays / …». Første i klammen er riktig.
   Tredje felt er bare med når formen kan skrives uten å velge: ordet i parentesen, og eventuelt andre riktige former etter «=». */
const hel = s => s.replace(/\[([^|\]]+)[^\]]*\]/g, "$1"), feilene = s => { const m = /\[([^\]]+)\]/.exec(s); return m[1].split("|").slice(1); }, medFeil = (s, f) => f === "–" ? s.replace(/\[[^\]]+\] ?/, "") : s.replace(f[0] === "'" ? / ?\[[^\]]+\]/ : /\[[^\]]+\]/, f), rett1 = s => /\[([^|\]]+)/.exec(s)[1];
const bank = (tekst, regler, hint) => L(tekst).map(x => { const [s, k, c] = del(x); if (!regler[k]) throw new Error("Mangler regel " + k + " for: " + s); const [cue, alt = ""] = (c || "").split("=").map(y => y.trim()); return { s, regel: regler[k], cue, alt: alt ? alt.split("/").map(y => y.trim()) : [], hint: hint || "Les hele setningen. Se etter ordene som bestemmer formen." }; });
const vis = x => [{ t: `<${hel(x.s)}>` }, { t: x.regel }];
const B = {   // lager oppgaver av en setningsbank l
  fyll: l => (r, n) => { const x = r.av(vindu(l, n)); return FY(sp("fyll", n), x.s, vis(x), { hint: x.hint, hvis: Object.fromEntries(feilene(x.s).map(f => [f, `Les setningen en gang til ${f === "–" ? "uten et ord der" : `med <${f}>`}. ${x.regel}`])) }); },
  fylle: (l, k = 2) => (r, n) => { const v = r.trekk(vindu(l, n), k); return FY(sp("fylle", n), v.map(x => x.s).join("\n"), v.map(x => ({ t: `<${hel(x.s)}> ${x.regel}` })), { hint: v[0].hint }); },
  velg: l => (r, n) => { const x = r.av(vindu(l, n)); return V(sp("velg", n), hel(x.s), feilene(x.s).map(f => medFeil(x.s, f)), vis(x), { ...EN, hint: x.hint }); },
  rett: l => (r, n) => { const x = r.av(vindu(l, n)), f = r.av(feilene(x.s)); return TE(sp("rett", n), [hel(x.s), ...x.alt.map(a => medFeil(x.s, a))], [{ t: `Feilen er <${f}>. Det skal være <${rett1(x.s)}>.` }, ...vis(x)], { ...EN, start: medFeil(x.s, f), hint: x.hint }); },
  finn: l0 => { const ett = s => feilene(s).filter(f => /^[^ –]+$/.test(f)), l = l0.filter(x => /^[^ –]+$/.test(rett1(x.s)) && ett(x.s).length); return (r, n) => { const x = r.av(vindu(l, n, 8)), f = r.av(ett(x.s)); return { type: "merk", sp: sp("finn", n), tekst: medFeil(x.s, `[${f}]`), ...EN, hint: x.hint, losning: [{ t: `Feilen er <${f}>. Det skal være <${rett1(x.s)}>.` }, ...vis(x)] }; }; },
  rask: l => (r, n) => { const x = r.av(vindu(l, n)); return { q: `<${medFeil(x.s, "___")}>`, svar: rett1(x.s), feil: feilene(x.s) }; },
  flere: l => (r, n) => { const v = r.trekk(vindu(l, n), n > 3 ? 5 : 4), k = r.hel(2, n > 3 ? 3 : 2); return FV(sp("flere", n), v.slice(0, k).map(x => hel(x.s)), v.slice(k).map(x => medFeil(x.s, r.av(feilene(x.s)))), v.slice(k).map(x => ({ t: `Riktig: <${hel(x.s)}> ${x.regel}` })), { ...EN, hint: "Les én setning om gangen, og se på verbet og småordene." }); },
  skriv: (l, q = SP.skriv) => (r, n) => { const x = r.av(vindu(l.filter(x => x.cue), n)); return TE(`${q[+eng(n)]}\n\n<${medFeil(x.s, "____")}>\n${x.cue}`, [rett1(x.s), ...x.alt], vis(x), { ...EN, hint: x.hint }); }
};
/* ---------- Skriv om ----------  «fra | til = også riktig = … | feil | feil || regel». Samme setning sagt på en annen måte */
const ombank = tekst => L(tekst).map(x => { const [a, regel = ""] = del(x, "||"), [fra, til, ...feil] = del(a), [svar, ...alt] = til.split(" = ").map(y => y.trim()); return { fra, svar, alt, feil, regel }; });
const OM = (l, sporsmal, hint) => {   // sporsmal: { velg, bygg, skriv } = [norsk, engelsk]
  const S = (k, n) => sporsmal[k][+eng(n)], los = x => [{ t: `<${x.svar}>` }, { t: x.regel }];
  const o = {
    velg: (r, n) => { const x = r.av(vindu(l, n)); return V(`${S("velg", n)}\n\n<${x.fra}>`, x.svar, x.feil, los(x), { ...EN, hint }); },
    bygg: (r, n) => { const x = r.av(vindu(l, n).filter(x => x.svar.split(" ").length <= 11)), o = x.svar.split(" "), smaa = o.map(w => w.toLowerCase().replace(/[^a-z']/g, "")), mer = x.feil.flatMap(f => f.replace(/,/g, "").split(" ")).filter(w => !smaa.includes(w.toLowerCase().replace(/[^a-z']/g, "")) && !/[.?!A-Z]/.test(w)), ekstra = n > 2 ? [...new Set(mer)].slice(0, 2) : [], kan = a => { const b = [...o, ...ekstra]; return a.split(" ").every(w => { const i = b.indexOf(w); return i >= 0 && b.splice(i, 1); }); }; return { type: "bygg", sp: `${S("bygg", n)}\n\n<${x.fra}>`, svar: o, ekstra, ogsaa: x.alt.filter(kan), skille: " ", ...EN, hint: `Setningen begynner med <${o[0]}>.`, losning: los(x) }; },
    skriv: (r, n) => { const x = r.av(vindu(l, n)); return TE(`${S("skriv", n)}\n\n<${x.fra}>`, [x.svar, ...x.alt], los(x), { ...EN, hint: hint || `Setningen begynner med <${x.svar.split(" ").slice(0, 2).join(" ")}>.` }); }
  }; return o;
};

/* ---------- Gloser ----------  «engelsk/annet godtatt | norsk | Setning med [ordet|feil|feil]. | forklaring på engelsk». Grupper: «navn | ord, ord, ord» */
const gloser = (o, tekst, grupper = "", ekstra) => {
  const O = L(tekst).map(x => { const [a, no, s, d] = del(x); if (!d) throw new Error("Glosen mangler noe: " + x); return { en: a.split("/")[0], alle: a.split("/"), no, s, d }; }), G = L(grupper || " ").map(x => { const [navn, l] = del(x); return { navn, o: l.split(",").map(y => y.trim()).filter(Boolean) }; });
  const W = (n, m = 14) => vindu(O, n, m), ovs = x => `<${x.en}> betyr **${x.no}**.`, sv = x => [{ t: ovs(x) }, { t: `<${hel(x.s)}>` }], bok = x => ` (${x.en[0]}…${/[ -]/.test(x.en) ? `, ${tallord(x.en.split(/[ -]/).length)} ord` : ""})`, hintB = x => `Ordet begynner på **${x.en.slice(0, 2)}**${/ /.test(x.en) ? "" : ` og har ${x.en.length} bokstaver`}.`;
  const godtaOrd = x => { const v = x.alle.flatMap(w => [w, ...(/^å /.test(x.no) ? ["to " + w] : ["a " + w, "an " + w, "the " + w])]); return godta(v); };
  const lik = (r, n, x, k, F0 = () => true) => { const v = /^å /.test(x.no), l = W(n).filter(F0), s = l.filter(y => /^å /.test(y.no) === v && y !== x); return s.length > 2 ? andre(r, s.map(y => y[k]), x[k]) : andre(r, l.map(y => y[k]), x[k]); };   // gale valg av samme ordklasse når det går
  const f = {
    norsk: (r, n) => { const x = r.av(W(n)); return V(`Hva betyr <${x.en}>?`, x.no, lik(r, n, x, "no"), sv(x), { hint: `Se om setningen hjelper: <${hel(x.s)}>` }); },
    engelsk: (r, n) => { const x = r.av(W(n)); return V(`Hva heter «${x.no}» på engelsk?`, x.en, lik(r, n, x, "en"), sv(x), { ...EN, hint: `Forklaringen på engelsk er <${x.d}>.` }); },
    hor: (r, n) => { const x = r.av(W(n)); return V("Lytt til ordet. Hva betyr det?", x.no, lik(r, n, x, "no"), sv(x), { ...hor(x.en), hint: "Hør ordet en gang til, og tenk på hvordan det skrives." }); },
    par: k => (r, n) => { const l = r.trekk(W(n), k); return PA(sp("par", n), l.map(x => [x.en, x.no]), l.map(x => ({ t: ovs(x) })), { ...EN, hint: "Begynn med dem du er sikker på." }); },
    parDef: k => (r, n) => { const l = r.trekk(W(n), k); return PA(sp("parDef", n), l.map(x => [x.en, x.d]), l.map(x => ({ t: `<${x.en}: ${x.d}> (${x.no})` })), { ...EN, hint: "Let etter ett ord i forklaringen som du kjenner." }); },
    setning: (r, n) => { const x = r.av(W(n)); return FY(sp("setning", n), x.s, sv(x), { hint: `Du trenger ordet for «${x.no}».` }); },
    setninger: k => (r, n) => { const l = r.trekk(W(n), k); return FY(sp("fylle", n), l.map(x => x.s).join("\n"), l.map(x => ({ t: `<${hel(x.s)}> (${x.no})` })), { hint: "Ta det hullet du er sikrest på først." }); },
    forklaring: (r, n) => { const x = r.av(W(n)); return V(`${sp("hvilketOrd", n)}\n\n<${x.d}>`, x.en, lik(r, n, x, "en", y => y === x || !x.d.includes(y.en) && !y.d.includes(x.en)), [{ t: `<${x.en}: ${x.d}>` }, { t: ovs(x) }], { ...EN, hint: "Finn de viktigste ordene i forklaringen først." }); },
    skriv: (r, n) => { const x = r.av(W(n)); return TE(`Skriv på engelsk: **${x.no}**${bok(x)}`, godtaOrd(x), sv(x), { ...EN, hint: hintB(x) }); },
    skrivSetn: (r, n) => { const x = r.av(W(n)); return TE(`${sp("skrivOrd", n)}${n < 5 ? ` (${x.no})` : bok(x)}\n\n<${medFeil(x.s, "____")}>`, [rett1(x.s), ...(rett1(x.s) === x.en ? x.alle.slice(1) : [])], sv(x), { ...EN, hint: n < 5 ? hintB({ en: rett1(x.s) }) : `Det betyr «${x.no}».` }); },
    skrivDef: (r, n) => { const x = r.av(W(n)); return TE(`${sp("skrivDef", n)}${bok(x)}\n\n<${stor(x.d)}>`, godtaOrd(x), [{ t: `<${x.en}: ${x.d}>` }, { t: ovs(x) }], { ...EN, hint: `Det betyr «${x.no}».` }); },
    diktat: (r, n) => { const x = r.av(W(n)); return TE(sp("diktat", n), godtaOrd(x), sv(x), { ...EN, ...hor(x.en, `Skriv på engelsk: ${x.no}${bok(x)}`), hint: hintB(x) }); },
    sorter: (r, n) => { const g = r.trekk(G, Math.min(G.length, n > 3 ? 3 : 2)), t = r.bland(g.flatMap((q, i) => r.trekk(q.o, 3).map(w => [w, i]))); return SO(sp("sorter", n), g.map(q => q.navn), t, g.map((q, i) => ({ t: `**${q.navn}:** <${t.filter(z => z[1] === i).map(z => z[0]).join(", ")}>` })), { ...EN, hint: "Tenk på hva hvert ord betyr på norsk." }); },
    utenfor: (r, n) => { const [a, b] = r.trekk(G, 2), x = r.av(b.o), l = r.trekk(a.o, 3); return V(sp("utenfor", n), x, l, [{ t: `<${l.join(", ")}> hører til «${a.navn}». <${x}> hører til «${b.navn}».` }], { ...EN, hint: "Tre av ordene kan stå under samme overskrift." }); }
  };
  if (G.length < 2) f.sorter = f.par(4), f.utenfor = f.engelsk;
  const std = [[f.norsk, f.engelsk, f.hor, f.par(4), f.setning], [f.setning, f.engelsk, f.hor, f.par(5), f.utenfor, f.setning], [f.setning, f.forklaring, f.skriv, f.parDef(4), f.sorter, f.diktat], [f.skrivSetn, f.forklaring, f.setninger(2), f.skriv, f.sorter, f.parDef(4), f.diktat], [f.skrivDef, f.skrivSetn, f.setninger(3), f.parDef(5), f.skrivDef, f.sorter]];
  ferd({ ...o, oppgave: (n, r) => ekstra && r.sjanse(.3) ? r.av([].concat(ekstra))(r, n) : r.av(std[n - 1])(r, n),
    rask: (r, n) => { const l = W(n), x = r.av(l), a = n < 3 || r.sjanse(.4); return a ? { q: `<${x.en}>`, svar: x.no, feil: andre(r, l.map(y => y.no), x.no) } : { q: x.no, svar: x.en, feil: andre(r, l.map(y => y.en), x.en) }; } });
};

/* ---------- Samtaler ----------
   @ Hva som skjer
   Sam: Hi!
   Maya: …                     «…» er replikken som mangler
   = riktig | feil | feil || hvorfor */
const rep = s => L(s).map(x => [x.slice(0, x.indexOf(":")), x.slice(x.indexOf(":") + 1).trim()]);
const fork = h => h[0] === "=" ? `<${h.slice(1).replace(/\*\*/g, "").replace(/<([^<>]+)>/g, "'$1'")}>` : h, scene = s => TRN > 8 && s ? `<${s}>` : s, DEG = TRN > 8 ? "You" : "Du";   // forklaring som begynner med «=», er på engelsk
const prat = (l, o) => F.chat((typeof l === "string" ? rep(l) : l).map(([n, t]) => [n, t === "…" ? "…" : `{en:${t}}`]), o);
const samtaler = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b), s = l.find(x => x[0] === "="), [v, h] = del(s.slice(1), "||"), [svar, ...feil] = del(v); return { om: l[0].slice(1).trim(), l: rep(l.slice(1).filter(x => x[0] !== "=").join("\n")), svar, feil, h: h || "" }; });
const replikk = l => (r, n) => { const x = r.av(vindu(l, n)); return V(`${scene(x.om)}${x.om ? " " : ""}${sp("replikk", n)}`, x.svar, x.feil, [{ t: `<${x.svar}>` }, { t: fork(x.h) }], { ...EN, fig: prat(x.l.map(([a, b]) => [a === "Du" ? DEG : a, b])), hint: "Les hele samtalen. Hva svarer man på, og hvem snakker man til?" }); };
const samtaler2 = t => t.trim().split(/\n(?=\s*@)/).map(b => { const l = L(b); return { om: l[0].slice(1).trim(), l: rep(l.slice(1).join("\n")) }; });
const samtaleRekke = l => (r, n) => { const x = r.av(vindu(l, n)); return RE(`${scene(x.om)} ${sp("samtale", n)}`, x.l.map(([a, b]) => `${a}: ${b}`), x.l.map(([a, b]) => ({ t: `${a}: <${b}>` })), { ...EN, hint: "Finn hilsenen eller det første spørsmålet. Se så etter svar som hører til spørsmålene." }); };

/* ---------- Spørsmål på én linje ----------  «kode spørsmål | felt | felt || forklaring || hint || tittel :: tekst på et ark». ¶ gir ny linje.
   ? engelsk spørsmål | riktig | feil …     N norsk spørsmål og norske svar     B norsk spørsmål, engelske svar
   F engelsk (f norsk) spørsmål | riktig ; riktig | feil ; feil     M (m norsk) spørsmål | setning / setning | nummer på de riktige (fra 0)
   R (r norsk) spørsmål | først / så / til slutt     T (t norsk) spørsmål | svar / annet svar     O ord fra teksten | betydning | feil …
   S påstand | True, False eller No info     P (p norsk) spørsmål | a = b / a = b     G (g norsk) spørsmål | tekst med [riktig|feil]
   C (c norsk) spørsmål | kurv: a ; b / kurv: c ; d     W (w norsk) spørsmål | bit / bit / bit | ekstra / ekstra     Forklaringer som begynner med =, er på engelsk */
const TF = ["True", "False", "The text doesn't say"];
const HINT = { S: "", O: "Finn ordet i teksten, og les hele setningen det står i.", R: "Finn det som må komme først.", F: "Les hvert alternativ for seg. Flere kan være riktige.", M: "Les én setning om gangen.", P: "Begynn med dem du er sikker på.", C: "Begynn med dem du er sikker på.", G: "Les hele teksten før du velger.", W: "Hva handler setningen om? Begynn der.", T: "Svaret er kort.", V: "Stryk først det du vet er galt." };
const lesSp = (linje, tekst) => {
  const k = linje[0], K = k.toUpperCase(), [a, h = "", tips, ark] = del(linje.slice(1), "||").map(linjeskift), [sp0, ...x] = del(a), D = (s, d) => s.split(d).map(y => y.trim()), engq = k === "B" ? !/[æøå]|(^|[^a-zæøå])(hva|hvilken|hvilket|hvor|når|du|er|som|og|på|det|en|ikke)([^a-zæøå]|$)/i.test(sp0.replace(/<[^<>]*>/g, "")) : k === K && !"NO".includes(k), q = engq ? `<${sp0.replace(/\*/g, "").replace(/<([^<>]*)>/g, "'$1'")}>` : sp0;
  if (!h) throw new Error("Forklaring mangler: " + linje); if (x.length < 1) throw new Error("Felt mangler: " + linje);
  const los = fork(h), mer = { ...(tips ? { hint: tips } : K === "S" ? { hint: tekst ? "«The text doesn't say» betyr at teksten verken sier ja eller nei." : "Tenk på hva du vet. Er det alltid slik?" } : HINT[K] ? { hint: HINT[K] } : { hint: tekst ? "Finn stedet i teksten som handler om dette, og les det en gang til." : HINT.V }) };
  if (ark) { const [t, b] = ark.includes("::") ? D(ark, "::") : ["", ark]; mer.fig = F.ark(b.split(/\n\s*\n/).map(p => `{en:${p}}`).join("\n\n"), { tittel: t }); }
  switch (K) {
    case "?": case "B": return V(q, x[0], x.slice(1), los, { ...EN, ...mer });
    case "N": return V(q, x[0], x.slice(1), los, mer);
    case "F": return FV(q, D(x[0], " ; "), D(x[1], " ; "), los, { ...EN, ...mer });
    case "M": return { type: "merk", sp: q, biter: D(x[0], " / "), svar: x[1].split(",").map(Number), losning: los, ...EN, ...mer };
    case "R": return RE(q, D(x[0], " / "), los, { ...EN, ...mer });
    case "T": return TE(q, D(x[0], " / "), los, { ...EN, ...mer });
    case "O": return V(TRN === 10 ? `<What does "${sp0}" mean in the text?>` : `Hva betyr <${sp0}> i teksten?`, x[0], x.slice(1), los, { ...(TRN === 10 ? EN : {}), ...mer });
    case "S": { const sv = { True: TF[0], False: TF[1], "No info": TF[2] }[x[0]]; if (!sv) throw new Error("S: " + linje); const Q = tekst ? SP.stemmer : SP.sant; return { type: "valg", sp: `${TRN === 8 ? Q[0] : Q[1]}\n\n<${sp0}>`, valg: tekst ? TF : TF.slice(0, 2), svar: sv, losning: los, ...EN, ...mer }; }
    case "P": return PA(q, D(x[0], " / ").map(p => D(p, " = ")), los, { ...EN, ...mer });
    case "G": return FY(q, x[0], los, mer);
    case "C": { const kv = D(x[0], " / ").map(z => [z.slice(0, z.indexOf(":")).trim(), D(z.slice(z.indexOf(":") + 1), " ; ")]); return SO(q, kv.map(z => z[0]), kv.flatMap((z, i) => z[1].map(w => [w, i])), los, { ...EN, ...mer }); }
    case "W": return { type: "bygg", sp: q, svar: D(x[0], " / "), ekstra: x[1] ? D(x[1], " / ") : [], ogsaa: x[2] ? D(x[2], " ; ") : undefined, skille: " ", losning: los, ...EN, ...mer };
  }
  throw new Error("Ukjent spørsmål: " + linje);
};
const KODE = /^[?NBFfMmRrTtOSPpGgCcWw] /, spm = t => L(t).map(x => lesSp(x)), av = l => (r, n) => r.av(vindu(l, n));
/* ---------- Lesetekster ----------  «# Tittel», avsnitt skilt med tom linje, og så spørsmålene, fra det som står i teksten til det man må tenke seg til */
const tekster = t => t.trim().split(/\n(?=# )/).map(b => { const l = b.trim().split("\n").map(x => x.trim()), i = l.findIndex(x => KODE.test(x)); return { tittel: l[0].slice(1).trim(), x: l.slice(1, i).join("\n").trim(), q: l.slice(i).filter(Boolean).map(x => lesSp(x, true)) }; });
// Grad 1 får de letteste spørsmålene til en tekst, grad 5 de vanskeligste
const velgSp = (r, q, n, k = 4) => { const b = Math.min(q.length, k + 1), s = Math.round((n - 1) / 4 * (q.length - b)), i = r.trekk(Array.from({ length: b }, (_, j) => s + j), k); return q.filter((_, j) => i.includes(j)); };
const lesing = (o, l, ekstra, vb = 5) => ferd({ lang: true, ...o, oppgave(n, r) { if (ekstra && r.sjanse(.25)) return r.av([].concat(ekstra))(r, n); const k = Math.round((n - 1) / 4 * (l.length - vb)), x = r.av(l.slice(k, k + vb)); return { passasje: { tittel: x.tittel, tekst: x.x, fig: x.fig, ...EN }, deler: velgSp(r, x.q, n) }; } });
/* ---------- Lytting ----------  «det som sies | spørsmål | riktig | feil | feil || forklaring». Spørsmål på engelsk skrives <…> */
const lytt = tekst => { const l = L(tekst).map(x => { const [a, h] = del(x, "||"), [s, q, svar, ...feil] = del(a); if (!h || !feil.length) throw new Error("Lytt: " + x); return { s, q, svar, feil, h }; }); return (r, n) => { const x = r.av(vindu(l, n)); return V(x.q, x.svar, x.feil, [{ t: `<${x.s}>` }, { t: fork(x.h) }], { ...(/^</.test(x.q) ? EN : {}), ...hor(x.s), hint: "Les spørsmålet først, og hør så en gang til. Lytt bare etter det du trenger." }); }; };
const diktat = tekst => { const l = L(tekst); return (r, n) => { const s = r.av(vindu(l, n)); return TE(sp("diktat", n), s, `<${s}>`, { ...EN, ...hor(s, `Uten lyd: Skriv setningen med ordene i riktig rekkefølge: <${tilfeldig(s.length * 7).bland(s.replace(/[.?!,]/g, "").split(" ")).join(" / ")}>`), hint: "Hør én gang for å forstå, og én gang til mens du skriver." }); }; };
/* ---------- Par som kan blandes fritt ----------  «a = b || forklaring» */
const parbank = tekst => L(tekst).map(x => { const [p, h = ""] = del(x, "||"), i = p.indexOf(" = "); if (i < 0) throw new Error("Par: " + x); return { a: p.slice(0, i).trim(), b: p.slice(i + 3).trim(), h }; });
const PAR = (l, q, hint, norsk = "") => {   // q: { par, a, b } = [norsk, engelsk]. «a» spør etter a når b er gitt. norsk: "a" eller "b" når den siden er på norsk
  const Q = (k, n) => q[k][+eng(n)], A = s => norsk === "a" ? s : `<${s}>`, Bb = s => norsk === "b" ? s : `<${s}>`, los = x => [{ t: `${A(x.a)}: ${Bb(x.b)}` }, ...(x.h ? [{ t: x.h }] : [])], W = n => vindu(l, n, 12);
  return { par: k => (r, n) => { const v = []; r.bland(W(n)).forEach(x => { if (v.length < k && !v.some(y => y.a === x.a || y.b === x.b)) v.push(x); }); return PA(Q("par", n), v.map(x => norsk ? [A(x.a), Bb(x.b)] : [x.a, x.b]), v.map(x => ({ t: `${A(x.a)}: ${Bb(x.b)}` })), { ...(norsk ? {} : EN), hint: hint || HINT.P }); },
    b: (r, n) => { const x = r.av(W(n)); return V(`${Q("b", n)}\n\n${A(x.a)}`, x.b, andre(r, W(n).filter(y => y.a !== x.a).map(y => y.b), x.b), los(x), { ...(norsk === "b" ? {} : EN), hint: hint || HINT.V }); },
    a: (r, n) => { const x = r.av(W(n)); return V(`${Q("a", n)}\n\n${Bb(x.b)}`, x.a, andre(r, W(n).filter(y => y.b !== x.b).map(y => y.a), x.a), los(x), { ...(norsk === "a" ? {} : EN), hint: hint || HINT.V }); } };
};
/* ---------- Grupper ----------  «navn | ting ; ting ; ting || forklaring». Sorter, og «hvilke hører til …» */
const gruppebank = tekst => L(tekst).map(x => { const [p, h = ""] = del(x, "||"), [navn, l] = del(p); return { navn, o: l.split(" ; ").map(y => y.trim()), h }; });
const GR = (g, q, hint) => ({   // q: { sorter, hvilke } = [norsk, engelsk], «hvilke» med # der navnet skal stå
  sorter: (k = 2, m = 3) => (r, n) => { const v = r.trekk(g, Math.min(k, g.length)), t = r.bland(v.flatMap((x, i) => r.trekk(vindu(x.o, n, 6), m).map(w => [w, i]))); return SO(q.sorter[+eng(n)], v.map(x => x.navn), t, v.map((x, i) => ({ t: `**${x.navn}:** <${t.filter(z => z[1] === i).map(z => z[0]).join(", ")}>. ${x.h}` })), { ...EN, hint: hint || HINT.C }); },
  hvilke: (r, n) => { const x = r.av(g), a = r.trekk(vindu(x.o, n, 6), r.hel(2, 3)), b = r.trekk(g.filter(y => y !== x).flatMap(y => vindu(y.o, n, 6)).filter(y => !x.o.includes(y)), 5 - a.length); return FV(q.hvilke[+eng(n)].replace("#", x.navn), a, b, [{ t: `**${x.navn}:** <${a.join(", ")}>. ${x.h}` }], { ...EN, hint: hint || HINT.F }); }
});
/* ---------- Fri skriving ----------  «oppgave | min | sjekk ; sjekk ; sjekk | eksempel» */
const frisk = tekst => { const l = L(tekst).map(x => { const [q, min, s, eks] = del(x).map(linjeskift); if (!eks) throw new Error("Fri: " + x); return { q, min: +min, s: s.split(" ; "), eks }; }); return (r, n) => { const x = r.av(vindu(l, n, 5, .45)); return { type: "fri", sp: x.q, min: x.min, sjekk: x.s, eksempel: `<${x.eks}>`, ...EN, hint: "Skriv først en enkel utgave. Les den høyt, og gjør den bedre etterpå." }; }; };

/* ---------- Figurer til forklaringene (HTML, så linjene brytes på mobil) ---------- */
const TT = s => T(e(s)), hx = f => FARGE[f] || f, an = (k, d, v = .5) => `class="a-${k}" style="--d:${rd(d)}s;--v:${v}s;`;
const brik = (t, f = "bla", under = "", d = 0) => `<span ${an("inn", d)}display:inline-block;margin:3px 2px;padding:3px 9px;border-radius:8px;border:2px solid ${hx(f)};background:${hx(f)}22;line-height:1.3;vertical-align:top">${T(`{en:${t}}`)}${under ? `<small style="display:block;font-size:13px;font-weight:600;opacity:.85">${TT(under)}</small>` : ""}</span>`;
// Engelsk setning av biter: "tekst" eller ["ord", farge, merkelapp]
const setn = (l, { d = .2, p = .5, s = 18 } = {}) => { let n = d - p; return `<div style="font-size:${s}px;font-weight:600;line-height:2.1;text-align:center;padding:4px 2px">` + l.map(x => typeof x === "string" ? T(`{en:${x}}`) : brik(x[0], x[1], x[2], n += p)).reduce((a, b, i) => a + (i && !(typeof l[i] === "string" && /^[.,?!;:]/.test(l[i])) ? " " : "") + b, "") + "</div>"; };
const linjer = (l, { d = .2, p = .8, s = 17 } = {}) => l.map((x, i) => `<div ${an("vis", d + i * p)}">${setn(x, { d: d + i * p + .2, s })}</div>`).join("");
// Bokser under hverandre: [[tittel, tekst, farge], …]
const bokser = (l, { d = .2, p = .7 } = {}) => l.map(([a, b, f = "bla"], i) => `<div ${an("vis", d + i * p, .6)}text-align:left;margin:7px auto;max-width:520px;padding:8px 12px;border-radius:8px;border-left:5px solid ${hx(f)};background:${hx(f)}18;font-size:16px;line-height:1.45"><b>${TT(a)}</b>${b ? "<br>" + TT(b) : ""}</div>`).join("");
// Vanlige feil: [[feil, riktig], …]
const feilrett = (l, { d = .2, p = .9 } = {}) => l.map(([a, b], i) => `<div ${an("vis", d + i * p)}margin:8px auto;max-width:480px;text-align:left;font-size:17px;font-weight:600;line-height:1.5"><div style="color:var(--rod)">✗ <s style="text-decoration-thickness:1.5px">${T(`{en:${a}}`)}</s></div><div ${an("inn", d + i * p + .4)}color:var(--gronn)">✓ ${T(`{en:${b}}`)}</div></div>`).join("");
// Kolonner: [[overskrift, farge, [linjer]], …]
const spalter = (l, { d = .1, p = .25 } = {}) => { let k = 0; return `<div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;align-items:flex-start">${l.map(([t, f, o]) => `<div ${an("inn", d + k++ * p)}flex:1 1 120px;max-width:230px;border:1.5px solid var(--kant);border-radius:8px;overflow:hidden;background:var(--felt);font-size:16px;line-height:1.4"><b style="display:block;padding:4px 8px;border-bottom:3px solid ${hx(f)}">${TT(t)}</b>${o.map(x => `<span ${an("vis", d + k++ * p)}display:block;padding:3px 8px">${TT(x)}</span>`).join("")}</div>`).join("")}</div>`; };
// Tidslinje: [[plass 0–100, tekst, farge, "over"/"under", lengde], …]. Med lengde blir det en strek over tid
const tidslinje = (l, { naa = 70, d = .3, lapp = "now" } = {}) => F.svg(440, 128, F.linje(10, 68, 430, 68, { pil: true }) + F.linje(20 + naa * 4, 54, 20 + naa * 4, 82, { b: 4 }) + F.tx(20 + naa * 4, 102, lapp, { s: 18 }) + l.map(([x, t, f, o, v], i) => { const X = 20 + x * 4, m = X + (v || 0) * 2; return A.inn((v ? `<line x1="${X}" y1="68" x2="${X + v * 4}" y2="68" stroke="${fv(f)}" stroke-width="9" stroke-linecap="round"/>` : `<circle cx="${X}" cy="68" r="8" fill="${fv(f)}"/>`) + F.tx(m, o === "under" ? 104 : 42, t, { s: 18, f: "ink", a: m > 340 ? "end" : m < 90 ? "start" : "middle" }), d + i * .7); }).join(""), { alt: "Tidslinje", maks: 520 });
const tab = (l, o) => F.tabell(l.map(r => r.map(e)), o), arket = (t, o) => F.ark(e(t), o);


/* ============================================================ SNAKKE OG LYTTE ============================================================ */
const LYDPAR = L(`ship, skip|sheep, sau
bit, bet (fortid)|beat, slå
live, bo|leave, dra
full, full|fool, tosk
bed, seng|bad, dårlig
men, menn|man, mann
cap, skyggelue|cup, kopp
tree, tre (en plante)|three, tre (tallet)
tin, hermetikkboks|thin, tynn
sink, synke|think, tenke
west, vest (retning)|vest, singlet
wine, vin|vine, ranke
price, pris|prize, premie
rice, ris|rise, stige
ice, is|eyes, øyne
back, rygg|bag, veske
cheap, billig|jeep, terrengbil
sue, saksøke|zoo, dyrehage
den, hule|then, så
face, ansikt|faith, tro
wide, bred|white, hvit
hat, hatt|hut, hytte
pull, trekke|pool, basseng
collar, krage|colour, farge`).map(x => x.split("|").map(y => { const [a, b] = del(y, ", "); return { a, b }; }));
const RIM = L(`go, show, though, toe, sew, below|<oa>-lyden i <go>
blue, shoe, two, through, flew, queue|<oo>-lyden i <blue>
cow, how, plough, allow, bough|<au>-lyden i <cow>
stuff, rough, enough, tough, cuff|<-uff>
bed, said, head, bread, instead|<-ed>
made, played, afraid, weighed, paid|<-aid>
bird, heard, word, third, blurred|<-ird>
hair, bear, where, their, care, stare|<-air>
night, height, kite, white, polite|<-ite>
late, eight, wait, great, straight|<-ate>
fun, won, done, son, begun|<-un>
caught, bought, taught, thought, brought|<-ought>`).map(x => { const [l, k] = x.split("|"); return { l: l.split(", "), k }; });
// Siste felt er bokstavene som kan være gale svar: bare lyder som høres både på britisk og amerikansk
const STUM = L(`knife|k|kniv|nif
write|w|skrive|rit
lamb|b|lam|lam
walk|l|gå|wak
hour|h|time|ou
listen|t|lytte|lisn
island|s|øy|ilnd
climb|b|klatre|clim
answer|w|svar|ans
castle|t|slott|casl
half|l|halv|haf
autumn|n|høst|atm
sign|g|skilt|sin
thumb|b|tommel|um
sword|w|sverd|sod
doubt|b|tvil|dot
salmon|l|laks|samn
receipt|p|kvittering|rct
psychology|p|psykologi|sylg
muscle|c|muskel|musl`).map(x => x.split("|"));
const TRYKK = L(`TEA-cher|to-DAY|ho-TEL|gui-TAR|STU-dent|be-CAUSE|Ja-PAN|com-PU-ter|po-TA-to|to-MOR-row|e-LE-ven|DIF-fe-rent|um-BREL-la|im-POR-tant|ad-VEN-ture|HOS-pi-tal|PHO-to-graph|pho-TO-gra-phy|en-gi-NEER|in-for-MA-tion|VE-ge-ta-ble|e-LEC-tri-cian|de-VE-lop|en-VI-ron-ment|po-LICE|mys-TE-ri-ous|vo-lun-TEER|CA-te-go-ry|ca-TAS-tro-phe|un-der-STAND`.split("|").join("\n")).map(x => { const s = x.split("-"), i = s.findIndex(y => y === y.toUpperCase() && y.length > 0 && /[A-Z]/.test(y) && y.length > 1); return { s: s.map(y => y.toLowerCase()), i, ord: s.join("").toLowerCase().replace(/^japan$/, "Japan") }; });
const UT = {
  horpar: (r, n) => { const p = r.av(vindu(LYDPAR, n, 12)), i = r.hel(0, 1), q = p[i]; return V("Hvilket ord hører du?", q.a, [p[1 - i].a, r.av(LYDPAR.filter(z => z !== p))[0].a], [{ t: `<${q.a}> betyr **${q.b}**. <${p[1 - i].a}> betyr **${p[1 - i].b}**.` }, { t: `Si dem etter hverandre: <${p[0].a} – ${p[1].a}>` }], { ...EN, ...hor(q.a, `Ordet betyr «${q.b}».`), hint: "Hør etter om lyden er lang eller kort, stemt eller ustemt." }); },
  rim: (r, n) => { const g = r.av(vindu(RIM, n, 7)), [a, b] = r.trekk(g.l, 2); return V(`Hvilket ord rimer på <${a}>?`, b, r.trekk(RIM.filter(x => x !== g), 3).map(x => r.av(x.l)), `<${a}> og <${b}> har samme lyd til slutt: ${g.k}. Skrivemåten kan være helt ulik.`, { ...EN, hint: "Si ordene høyt. Ikke se på bokstavene." }); },
  rimpar: (r, n) => { const g = r.trekk(vindu(RIM, n, 7), n > 3 ? 5 : 4), par = g.map(x => r.trekk(x.l, 2)); return PA("Koble ordene som rimer.", par, par.map(p => ({ t: `<${p[0]} – ${p[1]}>` })), { ...EN, hint: "Si ordene høyt. Det er lyden som teller." }); },
  stum: (r, n) => { const [w, b, no, andre] = r.av(vindu(STUM, n)), l = andre.split(""); return V(`Hvilken bokstav er stum i <${w}>?`, b, r.trekk(l, 3), `<${w}> (${no}): Bokstaven **${b}** skrives, men høres ikke.`, { ...EN, hint: "Si ordet sakte. Hvilken bokstav hører du ikke?" }); },
  trykk: (r, n) => { const x = r.av(vindu(TRYKK, n, 12)), ul = [...new Set(x.s)]; return ul.length < 2 ? UT.rim(r, n) : V(`Hvor ligger trykket i <${x.ord}>?`, x.s[x.i], ul.filter(y => y !== x.s[x.i]), [{ t: `**${x.s.map((y, i) => i === x.i ? y.toUpperCase() : y).join("-")}**` }, { t: "Stavelsen med trykk er sterkere og lengre. De andre blir korte og svake." }], { ...EN, valg: ul, hint: "Prøv å legge trykket på hver stavelse etter tur. Hva høres riktig ut?" }); }
};
const LYDGR = GR(gruppebank(`th som i think | thank ; thumb ; mouth ; bath ; month ; Thursday ; health ; author || Tunga mellom tennene, og bare luft.
th som i this | mother ; weather ; they ; there ; brother ; although ; together ; leather || Tunga mellom tennene, med stemme, så det surrer.
lang i som i sheep | leave ; beach ; green ; please ; people ; teacher ; machine ; piece || Lang lyd med smil.
kort i som i ship | give ; rich ; women ; build ; finish ; system ; English ; biscuit || Kort og avslappet lyd, nær en norsk e.`), { sorter: ["Hør på lyden, ikke på skrivemåten. Sorter ordene.", ""], hvilke: ["Hvilke ord har **#**?", ""] }, "Si ordene høyt, og kjenn på hva munnen gjør.");
ferd({ id: "e8-uttale", kap: "Snakke og lytte", navn: "Sounds and stress", ikon: "/θ/", om: "Lyder, stumme bokstaver, rim og trykk.",
  forklar: () => [
    { t: "Engelsk skrives ikke slik det uttales. Samme bokstaver kan gi helt ulike lyder. Se på **-ough**:", f: spalter([["<though>", "bla", ["rimer på <go>"]], ["<through>", "gronn", ["rimer på <blue>"]], ["<rough>", "oransje", ["rimer på <stuff>"]], ["<plough>", "lilla", ["rimer på <cow>"]]]) },
    { t: "Norsk mangler lyden **th**. Legg tunga forsiktig mellom tennene. I <think> blåser du bare luft, i <this> bruker du stemmen.", f: linjer([[["three", "bla", "3"], "≠", ["tree", "oransje", "et tre"]], [["think", "bla", "tenke"], "≠", ["sink", "oransje", "synke"]]]) },
    { t: "Hold tunga unna når du sier **w**. Rund leppene som for å plystre. **V** lages med tennene mot underleppa.", f: linjer([[["west", "bla", "runde lepper"], "≠", ["vest", "oransje", "tenner mot leppe"]]]) },
    { t: "Hvert ord har én stavelse med **trykk**. Legges trykket feil, kan ordet bli vanskelig å forstå.", f: linjer([["com", ["PU", "rod"], "ter"], ["ho", ["TEL", "rod"]], [["PHO", "rod"], "tograph → pho", ["TO", "rod"], "graphy"]]) }
  ], oppgave: grader([[UT.horpar, UT.rim, UT.stum, UT.trykk], [UT.horpar, UT.rim, UT.stum, UT.trykk, LYDGR.sorter(2)], [UT.rimpar, UT.trykk, UT.horpar, UT.stum, LYDGR.sorter(2)], [UT.rimpar, UT.trykk, LYDGR.hvilke, UT.horpar, LYDGR.sorter(3, 3)], [UT.rimpar, UT.trykk, LYDGR.hvilke, LYDGR.sorter(4, 2), UT.stum]]) });

const LY8 = lytt(`Hi, it's Dad. I'm running late, so please start making dinner. The pasta is in the cupboard. | Hva skal barnet gjøre? | Begynne å lage middag | Vente med maten til han kommer | Handle pasta | Hente faren || <Please start making dinner> er oppfordringen. Pastaen er alt i skapet (<cupboard>).
Attention, please. The train to Manchester will leave from platform nine, not platform four. | Hvor går toget fra? | Spor 9 | Spor 4 | Spor 5 | Spor 13 || <Not platform four>: Sporet er endret til 9.
The library closes at six on weekdays, but on Saturdays we close at two. | Når stenger biblioteket på en onsdag? | Klokka seks | Klokka to | Klokka fire | Det er stengt || <Weekdays> er mandag til fredag.
Tomorrow will start cloudy, but in the afternoon the sun will come out. | Hvordan blir været i morgen ettermiddag? | Sol | Regn | Overskyet | Snø || <In the afternoon the sun will come out.> Skyene er bare om morgenen.
I'd like a medium pizza with mushrooms, please, but no onions. | Hva skal **ikke** være på pizzaen? | Løk | Sopp | Ost | Skinke || <No onions> = ingen løk.
Go straight on, take the second street on the left, and you'll see the museum opposite the church. | Hvor ligger museet? | Rett overfor kirken | Ved siden av kirken | Bak kirken | I første gate til venstre || <Opposite> betyr rett overfor.
The jacket was eighty pounds, but it's half price today. | Hvor mye koster jakka i dag? | 40 pund | 80 pund | 8 pund | 120 pund || <Half price> = halv pris: 80 : 2 = 40.
Maya loves swimming, but she had to give it up when she hurt her shoulder. | Hvorfor sluttet Maya å svømme? | Hun skadet skulderen | Hun likte det ikke | Hun fikk ikke tid | Bassenget stengte || <Hurt her shoulder> = skadet skulderen.
Could you pick up some milk on your way home? Oh, and we're out of bread as well. | Hva skal kjøpes? | Melk og brød | Bare melk | Bare brød | Melk og smør || <We're out of bread> betyr at det er tomt for brød.
Our meeting has been moved from Tuesday to Thursday, same time, same place. | Hva er endret? | Dagen | Klokkeslettet | Stedet | Alt || Bare dagen er ny: <from Tuesday to Thursday>.
If you want to join the climbing trip, sign the list outside the gym before Friday. | Hva må man gjøre for å bli med? | Skrive seg på en liste | Møte opp på fredag | Ringe læreren | Betale i kassa || <Sign the list> = skrive seg på lista.
It's not that I don't like the film. I'm just too tired to watch it tonight. | Hvorfor vil ikke personen se filmen? | Fordi personen er for trøtt | Fordi filmen er dårlig | Fordi personen har sett den | Fordi den er for lang || <I'm just too tired.> Personen sier at det **ikke** handler om filmen.
You've reached the dentist's office. We're closed for lunch. Please call back after one o'clock. | Når kan man ringe igjen? | Etter klokka ett | Før klokka ett | I morgen | Etter klokka elleve || <Call back after one o'clock.>
My brother used to play the drums, but now he prefers the bass guitar. | Hva spiller broren nå? | Bassgitar | Trommer | Piano | Ingenting || <Used to> betyr at han gjorde det før, men ikke nå.
The cheapest ticket is fifteen pounds, but students get a third off. | Hva betaler en student for den billigste billetten? | 10 pund | 5 pund | 12 pund | 15 pund || <A third off> = en tredel avslag: 15 − 5 = 10.
Passengers are reminded not to leave their bags unattended. | Hva skal passasjerene la være å gjøre? | Gå fra bagasjen sin | Ta med store vesker | Snakke høyt | Sitte på bagasjen || <Unattended> = uten tilsyn.
I was going to call you, but my phone died just as I found your number. | Hva var problemet? | Telefonen gikk tom for strøm | Nummeret var feil | Ingen svarte | Telefonen ble stjålet || <My phone died> sier man når batteriet er tomt.
Sam said he'd be here by noon. It's half past twelve, and there's still no sign of him. | Hvor mye er Sam forsinket? | En halvtime | En time | Tolv minutter | Han er ikke forsinket || <Noon> er klokka tolv, og nå er den halv ett.
Before you hand in your test, make sure your name is on every sheet, not just the first one. | Hva skal elevene sjekke? | At navnet står på alle arkene | At navnet står på første ark | At de har svart på alt | At de har alle arkene || <On every sheet, not just the first one.>
Unless it stops raining in the next ten minutes, the match will be cancelled. | Når blir kampen avlyst? | Hvis regnet fortsetter | Hvis regnet slutter | Uansett | Om en time || <Unless> betyr «med mindre»: Bare hvis regnet slutter, blir det kamp.
The first bus is full, I'm afraid, but there's room for you on the one that leaves twenty minutes later. | Hva må personen gjøre? | Ta den neste bussen | Løpe til bussen | Ta toget | Stå på den første bussen || <There's room for you on the one …> <The one> er bussen etter.
I can't believe how much you've grown! Last time I saw you, you were in kindergarten. | Hvem snakker mest sannsynlig? | En slektning man sjelden ser | En lærer man har hver dag | En trener | En butikkselger || Personen husker barnet fra barnehagen og har ikke sett det siden.
We were supposed to land at nine, but because of the wind we had to circle for forty minutes. | Når landet flyet? | Tjue på ti | Klokka ni | Ti over ni | Tjue over ni || Klokka 9.00 pluss 40 minutter er 9.40, altså tjue på ti.
Don't get me wrong, the food was lovely. It's the service that needs improving. | Hva var personen **ikke** fornøyd med? | Betjeningen | Maten | Prisen | Musikken || <Service> er betjening. <Don't get me wrong> = ikke misforstå meg.
The good news is that nothing is broken. The bad news is that you'll have to stay off that foot for two weeks. | Hva kan ikke pasienten gjøre de neste to ukene? | Gå på foten | Spise vanlig mat | Bruke armen | Sove hjemme || <Stay off that foot> = ikke belaste foten.
I had my doubts at first, but I must say the new timetable works better than the old one. | Hva mener personen nå? | At den nye timeplanen er best | At den gamle var best | At begge er dårlige | At de er like gode || <I had my doubts at first> = jeg tvilte i starten. Så har personen skiftet mening.`);
const DIK8 = diktat(`My brother plays the drums in a band.
We usually have dinner at six o'clock.
Could you open the window, please?
She forgot her keys at home again.
The weather was really bad last weekend.
I would like to go to Scotland one day.
There are too many people on this bus.
He couldn't find his way back to the hotel.
Do you know where the nearest station is?
They have lived here since they got married.
I think you should ask your teacher for help.
Whose jacket is lying on the floor?
We were late because the train was cancelled.
It's quite cold outside, so take a warm sweater.
She speaks English much better than I do.
You don't have to finish it before tomorrow.
Although it was raining, we decided to walk.
I have never heard such a strange story before.
If you need anything, just let me know.
They're going to build a new library next year.`);
ferd({ id: "e8-lytt", kap: "Snakke og lytte", navn: "Listen for what matters", ikon: "Aud", om: "Beskjeder, veiforklaringer og korte samtaler.",
  forklar: () => [
    { t: "Du trenger ikke forstå hvert ord. Les spørsmålet først, så vet du hva du skal lytte etter.", f: bokser([["Before", "Hva spør de om? Et sted, et tidspunkt eller en grunn?", "bla"], ["While", "Lytt etter akkurat det.", "oransje"], ["After", "Hør en gang til og sjekk.", "gronn"]]) },
    { t: "Småord snur ofte meningen. Lytt ekstra nøye etter <but, not, unless> og <instead>.", f: linjer([["Platform nine,", ["not", "rod"], "platform four."], ["It was eighty,", ["but", "rod"], "it's half price today."]]) },
    { t: "Folk snakker sammentrukket. Da smelter ordene i hverandre.", f: tab([["Skrevet", "Slik det ofte høres ut"], ["<I would have>", "<I'd've>"], ["<want to>", "<wanna>"], ["<going to>", "<gonna>"], ["<What do you>", "<Whaddaya>"]]) },
    { t: "Når du skal skrive ned det du hører, kjenner grammatikken din igjen ord øret ikke fikk med seg. <He's been …> gir mening, <He's bin …> gjør ikke.", f: feilrett([["I should of called.", "I should have called."]]) }
  ], oppgave: grader([[LY8, LY8, DIK8], [LY8, LY8, DIK8], [LY8, LY8, DIK8], [LY8, LY8, DIK8], [LY8, DIK8, LY8]]) });

const SAMT = samtaler(`@ Du møter en ny elev.
Lee: Hi, I'm Lee. I've just moved here from Cardiff.
Du: …
= Welcome! How do you like it here so far? | OK. | Cardiff? I don't know it, and I don't care. || Et oppfølgingsspørsmål viser interesse og holder samtalen i gang.
@ Venninnen din virker lei seg.
Ada: I didn't get into the band.
Du: …
= Oh, I'm sorry to hear that. Do you want to talk about it? | Really? I did, and it was the easiest audition of my life! | So what? || Vis først at du bryr deg, og spør så.
@ Du forstår ikke hva læreren sier.
Mr Hill: You have to paraphrase the quotation.
Du: …
= Sorry, could you explain what 'paraphrase' means? | What? | I don't care. || Si nøyaktig hva du ikke forstår, så er det lett å hjelpe deg.
@ Noen spør om veien, og du er ikke sikker.
Woman: Excuse me, is there a chemist's near here?
Du: …
= I'm not sure, I'm afraid. Maybe you could ask in that shop. | No idea. Bye. | Yes. || <I'm afraid> gjør et nei mykere, og du gir et forslag.
@ En venn skryter av tegningen din.
Tom: Wow, that drawing is amazing!
Du: …
= Thanks! That's kind of you to say. | No, it isn't. You don't know anything about art. | I know. || På engelsk er det vanlig å takke for et kompliment, ikke å si imot.
@ Du må avbryte to voksne.
Mrs Khan: … and then we went to the market.
Du: …
= Sorry to interrupt, but there's a phone call for you. | Hey! Phone! | You two talk too much. Somebody wants you on the phone. || <Sorry to interrupt, but …> er den høflige måten å avbryte på.
@ Dere diskuterer film.
Mia: I think it was the best film of the year.
Du: …
= Really? I thought it was a bit slow. What did you like about it? | You're wrong. Everybody with good taste knows that it was boring. | I didn't watched it good. || Du er uenig, forteller hvorfor og spør videre.
@ Du vil avslutte en samtale på en hyggelig måte.
Ben: … and that's how I learned to surf.
Du: …
= That's a great story! I have to run now, but let's talk more tomorrow. | I'm bored now. Goodbye. | Stop. || Si noe hyggelig, forklar at du må gå, og foreslå å snakke mer senere.
@ Noen byr deg på mat du ikke liker.
Host: Would you like some more fish soup?
Du: …
= No, thank you. I'm full, but it was very nice of you to make it. | No. I don't like it, and I don't understand how anybody can eat it. | Yuck! || <No, thank you> pluss en vennlig grunn.
@ En gruppe planlegger et prosjekt.
Zoe: So, who wants to make the poster?
Du: …
= I can do that. Could somebody help me with the pictures? | Not me. | Poster is a paper. || Du tilbyr deg og ber om hjelp til resten.
@ Du har gjort en feil.
Coach: You were half an hour late today.
Du: …
= I'm really sorry. I missed the bus, but it won't happen again. | It wasn't my fault. The training starts far too early anyway. | Yes, and? || En god unnskyldning har tre deler: beklage, forklare kort og love bedring.
@ Noen snakker veldig fort i telefonen.
Man: Yeahthethingisweneedtoknowbythree …
Du: …
= I'm sorry, could you speak a little more slowly, please? | You speak bad. | Hello? Hello? Hello? || Be høflig om det du trenger: at personen snakker saktere.
@ Du vil at noen skal utdype.
Noah: Social media can be good for teenagers.
Du: …
= What do you mean by 'good'? Can you give an example? | Yes. | No, it can't. Everybody knows that, so end of story. || Å spørre om et eksempel får samtalen videre og gjør at du forstår bedre.
@ Dere er uenige, men du ser poenget.
Iris: If we start later, we'll finish later too.
Du: …
= That's a good point, but wouldn't everybody be more awake? | You never understand anything, so let me explain it again. | Good point. I am right. || <That's a good point, but …> viser at du har lyttet før du argumenterer.`);
const SAMR = samtaler2(`@ På kafé.
Waiter: Hi there! What can I get you?
Ella: A hot chocolate, please.
Waiter: With or without cream?
Ella: With, please. How much is that?
Waiter: That's three pounds fifty.
@ På telefonen.
Mrs Reed: Hello, Reed's Bikes. How can I help you?
Sam: Hi. I left my bike with you on Monday. Is it ready?
Mrs Reed: What's the name, please?
Sam: Sam Okoro.
Mrs Reed: Yes, it's ready. You can pick it up any time before five.
@ En avtale mellom venner.
Lily: Are you doing anything on Saturday?
Jon: Not really. Why?
Lily: There's a flea market at the harbour. Do you want to come?
Jon: Sounds good! When does it start?
Lily: At ten. Let's meet at the bus stop at half past nine.
@ I en klesbutikk.
Assistant: Do you need any help?
Ravi: Yes, please. Do you have these trousers in black?
Assistant: Let me check. What size are you?
Ravi: Medium, I think.
Assistant: Here you are. The fitting rooms are over there.
@ Hos legen.
Doctor: So, what seems to be the problem?
Nina: I've had a sore throat since Sunday.
Doctor: Have you had a fever as well?
Nina: Yes, I had a temperature of 38.5 last night.
Doctor: I see. Open your mouth, please, and say 'ah'.
@ Et kort intervju med en musiker.
Reporter: When did you start playing the violin?
Musician: When I was six. My grandmother gave me one.
Reporter: Did she play as well?
Musician: Yes, she was my first teacher.
Reporter: And what would she say if she could hear you now?
Musician: Probably that I should practise more!
@ To elever er uenige om en oppgave.
Kim: I think we should start with the interview.
Max: Hm, I'm not so sure. Shouldn't we explain the topic first?
Kim: Why do you think so?
Max: Because nobody will know who we are talking to.
Kim: Good point. Let's explain it in two sentences, then.`);
const SPSM = GR(gruppebank(`Åpne spørsmål om noe nytt | What was the best part of your holiday? ; How did you learn to cook? ; Why did you start playing chess? ; What do you like about your town? ; How would you describe yourself? ; What would you do with a free day? || De gir lange svar. Åpne spørsmål begynner ofte med <what, how, why>.
Lukkede spørsmål om noe nytt | Do you like tea? ; Is it raining? ; Have you finished? ; Are you from Oslo? ; Do you have a pet? ; Can you swim? || Man kan svare ja eller nei. De begynner ofte med et verb: <do, is, have, can>.
Oppfølging av det den andre sa | Really? What happened then? ; You said it was scary. Why? ; What do you mean by that? ; That sounds difficult. How did you manage? ; Can you tell me more about that? ; And how did she react? || Oppfølging viser at du har lyttet.`), { sorter: ["Hva slags spørsmål er dette?", ""], hvilke: ["Hvilke hører til gruppen «#»?", ""] }, "Peker spørsmålet tilbake på noe som er sagt? Hvis ikke: Kan man svare med ett ord, eller må man fortelle?");
const FYLLP = PAR(parbank(`You need time to think. = Let me think for a second … || Slike ord holder ordet ditt mens du tenker.
You didn't hear. = Sorry, could you say that again? || Be høflig om å få det gjentatt.
You don't know the English word. = It's a thing you use to open tins. || Forklar ordet med andre ord når du ikke husker det.
You want to check that you understood. = So you mean we should start again? || Gjenta med egne ord.
You agree. = Exactly! That's what I think, too. || Å si seg enig holder samtalen vennlig.
You disagree politely. = I see what you mean, but I'm not so sure. || Vis at du har forstått før du sier imot.
You want the others to join in. = What do you think, Anna? || Inviter noen inn i samtalen.
You want to change the subject. = By the way, did you see the match yesterday? || <By the way> = forresten.
You want to end the conversation. = Anyway, I'd better get going. || <Anyway> varsler at du er ferdig.
You are surprised. = No way! Are you serious? || Uformelt, mellom venner.
You want to give an example. = For instance, my cousin did it last year. || <For instance> = for eksempel.
You said something wrong. = Sorry, what I meant was Tuesday, not Thursday. || Rett deg selv rolig, og gå videre.`), { par: ["Hva sier du i hver situasjon?", ""], a: ["Når passer det å si dette?", ""], b: ["Hva kan du si?", ""] }, "Tenk på hva du vil oppnå med det du sier.");
ferd({ id: "e8-samtale", kap: "Snakke og lytte", navn: "Keep the conversation going", ikon: "Q&A", om: "Følg opp, spør videre, og vær uenig på en god måte.",
  forklar: () => [
    { t: "En god samtale er som å kaste ball. Svarer du bare <Yes>, faller ballen i bakken.", f: prat("A: Did you have a good weekend?\nB: Yes, I went skiing with my cousins. What about you?") },
    { t: "Oppskriften: **svar**, legg til **én ting**, og **spør tilbake**.", f: linjer([[["Yes, I did.", "bla", "svar"], ["I went skiing.", "gronn", "én ting til"], ["What about you?", "oransje", "spør tilbake"]]]) },
    { t: "Mangler du et ord? Ikke stopp. Beskriv det med ord du kan.", f: bokser([["Du husker ikke <kettle> …", "<It's the thing you use to boil water.>", "bla"]]) },
    { t: "Er du uenig, viser du først at du har forstått. Da vil den andre høre på deg også.", f: feilrett([["No, you're wrong.", "I see your point, but I'm not so sure."]]) }
  ], oppgave: grader([[replikk(SAMT), samtaleRekke(SAMR), SPSM.sorter(2), FYLLP.par(3)], [replikk(SAMT), samtaleRekke(SAMR), SPSM.sorter(2), FYLLP.b], [replikk(SAMT), FYLLP.par(4), SPSM.hvilke, samtaleRekke(SAMR)], [replikk(SAMT), SPSM.sorter(3, 2), FYLLP.a, FYLLP.par(5), samtaleRekke(SAMR)], [replikk(SAMT), SPSM.sorter(3), FYLLP.par(5), SPSM.hvilke, samtaleRekke(SAMR)]]) });

/* ============================================================ LESE ============================================================ */
const FORT8 = tekster(`# The Wrong Bag
The bus was full, and Nadia was tired after volleyball practice. She put her black sports bag on the floor, sat down and closed her eyes.

At home, she opened the bag to find her water bottle. Instead she found a pair of enormous football boots, a green towel and half a banana.

"These are definitely not mine," she said to her brother.

Inside one of the boots was a piece of tape with a name on it: E. Lund. Nadia thought for a moment. Then she smiled, opened the class list on her phone and called Emil.

"Hi," she said. "Are you, by any chance, wearing knee pads right now?"

There was a long silence.

"So that's what they are," said Emil.
? What sport does Nadia do? | volleyball | football | handball | tennis || Første avsnitt: <after volleyball practice>.
? What was **not** in the bag she opened? | a water bottle | a towel | football boots | half a banana || Hun lette etter flaska si, men fant andre ting.
T Whose bag did Nadia take home? (one name) | Emil / Emil's / Emil Lund / Emil Lund's || Navnet på teipen er E. Lund, og hun ringer Emil.
? How did Nadia find out whose bag it was? | There was a name inside one of the boots. | Emil called her. | Her brother knew who had boots that size. | She remembered his face. || Det var en teipbit med navnet <E. Lund> i den ene støvelen.
O enormous | kjempestore | gamle | skitne | dyre || <Enormous> er sterkere enn <big>.
? Why did the mix-up happen? | Two bags looked the same. | Emil wanted to play a trick. | Nadia opened the wrong door. | Her brother changed the bags. || Teksten sier det ikke rett ut, men begge hadde en svart bag på samme buss.
? What do we understand from Emil's last words? | He has opened her bag and wondered about the knee pads. | He is angry with Nadia. | He plays volleyball himself. | He has lost his phone. || <So that's what they are> viser at han har sett tingene i bagen hennes og lurt på hva de var.
# The Goalkeeper
Nobody wanted to be goalkeeper, so they gave the gloves to the new boy.

"Have you done this before?" asked Marcus, the captain.

"A little," said Yusuf.

In the first ten minutes he saved three shots. The third one was impossible: he flew across the goal like a cat and pushed the ball over the bar with one finger. The whole team stared at him.

They won 1–0. Afterwards, Marcus ran over to him. "A little? You said you had done it a *little*!"

Yusuf took off his gloves and looked at the grass. "In my old town I played every day," he said. "But when I told people here that I was good, they said I was showing off. So I stopped telling them."

Marcus was quiet for a moment. "Well," he said, "from now on, you don't have to say anything. Just keep flying."
? Why did Yusuf become goalkeeper that day? | Nobody else wanted to. | He asked for it. | The captain knew he was good. | He had the best gloves. || Første setning: <Nobody wanted to be goalkeeper>.
? How many goals did the other team score? | none | one | three | ten || Kampen endte 1–0 til laget til Yusuf.
S Yusuf had played a lot before he came to this team. | True || Han sier <I played every day>.
? What does "showing off" mean here? | trying to impress people | leaving early | telling lies about others | making mistakes || Folk syntes han skrøt av seg selv.
? Why did Yusuf answer "A little"? | He was afraid that people would think he was boasting. | He had forgotten how much he had played in his old town. | He did not understand the question. | He wanted to trick the other team. || Han forklarer det mot slutten: Folk hadde sagt at han skrøt.
M Which sentence compares Yusuf to an animal? | In the first ten minutes he saved three shots. / The third one was impossible: he flew across the goal like a cat. / The whole team stared at him. | 1 || <Like a cat> er en sammenligning (<simile>).
? What does Marcus mean by "Just keep flying"? | Keep playing the way you do. | You should travel by plane. | Jump higher next time. | Stop talking to people. || Han viser til hvordan Yusuf fløy over målet, og at han kan være seg selv her.
# Grandad's Coat
When my grandad died, Mum gave me his winter coat. It was far too big and smelled of tobacco and rain, but I wore it anyway.

One day in January I put my hand in the inside pocket and found a bus ticket. On the back, in his neat handwriting, it said: *Milk. Stamps. Tell R. about the boat.*

R. is me. Ruben.

I asked Mum about the boat. She didn't know of any boat. I asked Grandma. She sat down slowly, and then she started to laugh.

"The old fool," she said. "He built it in secret, in Hansen's barn. It was going to be for your fourteenth birthday."

I turned fourteen in March. The boat was blue, and a bit crooked, and on the side he had painted only four letters. He hadn't had time to finish.

I bought a small tin of white paint and wrote the last one myself.
? Where did Ruben find the note? | in the pocket of a coat | in a boat | in a barn | on a bus || <I put my hand in the inside pocket>.
R Put the events in the right order. | Grandad builds a boat in secret. / Ruben gets a coat. / Ruben finds a ticket. / Grandma tells him about the boat. / Ruben paints a letter. || Båten ble bygget før morfaren døde, altså først av alt.
S Ruben's mother knew about the boat. | False || <She didn't know of any boat.>
O neat | pen og ryddig | stygg | utydelig | gammeldags || <Neat handwriting> er pen og tydelig håndskrift.
? What did Ruben write on the boat? | the letter N | the word BOAT | the letter R | his grandad's name || Fire bokstaver var malt: R, U, B, E. Den siste i navnet Ruben er N.
? Why does Grandma call her husband "the old fool"? | She says it with love. | She is angry about the money. | She thinks boats are dangerous. | She never liked him. || Hun ler mens hun sier det. Tonen viser at det er kjærlig ment.
? Why is it important that Ruben paints the last letter himself? | He and his grandad finish the boat together. | He wants to change the name. | The paint was cheap. | Nobody else could spell. || Slutten viser at de to på en måte fullfører arbeidet sammen, selv om morfaren er død.
# Last Bus
The screen at the bus stop said 23.40. Then it said 23.50. Then it said nothing at all.

"Brilliant," said Jo, and kicked a stone into the dark.

It was seven kilometres home, her phone was dead, and the only other person at the stop was a woman in a yellow raincoat with a very large plant on her knees.

"It isn't coming, is it?" said the woman.

"No," said Jo.

"I live by the church in Alby. My daughter is picking me up. We could drive you."

Jo thought about everything her mother had ever told her about strangers and cars. "That's kind," she said. "But could I borrow your phone instead?"

The woman smiled as if Jo had passed a test. "Of course," she said. "I would have been worried if you'd said yes."

Fifteen minutes later, Jo's mother arrived in her slippers. The woman waved from behind her plant.
? What time was the bus first expected? | 23.40 | 23.50 | 00.10 | 23.00 || Skjermen viste først 23.40.
? Why couldn't Jo call home herself? | Her phone had no power. | She had forgotten the number. | She didn't have any money. | Her mother was asleep. || <Her phone was dead.>
? What did Jo ask the woman for? | her phone | a lift | her raincoat | the plant || <Could I borrow your phone instead?>
? What does "Brilliant" mean in this text? | Jo is annoyed and means the opposite. | Jo is happy. | The lights are bright. | The bus is new. || Det er ironi: Hun sier det motsatte av det hun mener. Hun sparker jo til en stein.
? Why did Jo say no to the lift? | She followed good advice about strangers. | She didn't like the car. | She lived too far away. | The plant took up too much space in the car. || Hun tenkte på alt moren hadde sagt om fremmede og biler.
M Which sentence shows that the woman agreed with Jo's choice? | "It isn't coming, is it?" said the woman. / "I live by the church in Alby." / "I would have been worried if you'd said yes." | 2 || Kvinnen synes det var riktig å si nei.
? What do the slippers tell us about Jo's mother? | She left home in a hurry. | She is very old. | She doesn't own any shoes. | She was on her way to a party. || Hun tok seg ikke tid til å skifte sko, for hun var bekymret.
# The Lighthouse Keeper's Rule
Every summer, Aunt Vera let one of the cousins stay with her in the old lighthouse. This year it was Finn's turn.

There was only one rule. "You can go anywhere," said Aunt Vera, "but don't touch the brass switch at the top."

Of course, Finn thought about nothing else. For three days he walked past the narrow stairs. On the fourth night, when the fog was so thick that he couldn't see his own hands, he heard a boat. The engine coughed and stopped. Somebody shouted.

Finn ran up the stairs, two steps at a time. He looked at the switch. He looked at the fog.

*Click.*

The light swept across the water, once, twice, and in the white beam he saw a small boat, only metres from the rocks. It turned slowly, and safely, away.

When he came down, his aunt was standing in the kitchen in her dressing gown.

"I touched it," said Finn.

"I know," she said, and gave him a cup of cocoa. "The rule was never about the switch. It was about knowing when."
? What was Finn not allowed to do? | touch a switch | climb the stairs | use the boat | go outside at night || <Don't touch the brass switch.>
? What was the weather like on the fourth night? | foggy | stormy | snowy | clear || <The fog was so thick that he couldn't see his own hands.>
? What did Finn see in the light? | a boat close to the rocks | his aunt swimming in the water | a whale | an empty beach || <A small boat, only metres from the rocks.>
O swept | gled, sveipte | sluknet | falt | varmet || Lyset gikk i en bue over vannet, som når man feier.
R Put the events in the right order. | Finn hears an engine stop. / He runs up the stairs. / He turns on the light. / The boat turns away. / His aunt makes cocoa. || Følg handlingen fra båten kommer, til Finn er nede på kjøkkenet igjen.
? Was Aunt Vera angry? | No, she thought he had made the right choice. | Yes, because he had broken the rule. | Yes, because he had woken her up with the light. | We can't know; she wasn't there. || Hun gir ham kakao og sier at regelen handlet om å vite når.
? What is the best summary of the message? | Sometimes you must think for yourself, even if there is a rule. | Rules are always wrong. | Never visit a lighthouse. | Children should always do as they are told. || Regelen skulle lære Finn å bruke hodet, ikke å adlyde blindt.
# Audition
There were forty-two chairs in the corridor, and on every chair sat somebody who could sing better than me. I was sure of that.

A girl with silver nails was humming something in Italian. A boy did strange things with his lips. I sat on chair number thirty-one and read the same line of my song over and over until the words stopped meaning anything.

"Number thirty-one!"

The room was smaller than I had imagined. Three people sat behind a table. One of them was eating soup.

I opened my mouth, and nothing came out. Not a sound. The soup man put down his spoon.

"First time?" he asked.

I nodded.

"Mine was in 1987," he said. "I fell off the stage. Broke the piano." He picked up his spoon again. "Whatever you do now, you can't do worse than that."

I laughed. And because I was already laughing, my voice was there, and I just let it carry on into the first line.
? What is the narrator about to do? | sing for a jury | play the piano | take a language test | visit a doctor || En <audition> er en prøve for å få en rolle eller plass. Fortelleren skal synge.
? Which number does the narrator have? | 31 | 42 | 19 | 87 || <Chair number thirty-one>. Det var 42 stoler i alt.
? How does the narrator feel in the corridor? | nervous and less talented than the others | bored and tired | proud and sure of being the best singer | angry with the girl || <Somebody who could sing better than me. I was sure of that.>
O humming | nynne | rope | hviske | skrive || Å synge uten ord, med lukket munn.
? What happened when the narrator first tried to sing? | No sound came out. | The jury laughed. | The piano broke. | The words were in Italian. || <I opened my mouth, and nothing came out.>
? Why does the man tell the story about 1987? | to help the narrator relax | to show that he is famous | because he wants a new piano | to make the narrator leave || Når han forteller om sin egen tabbe, blir det mindre farlig å gjøre feil.
? How does the story end? | The narrator starts to sing. | The narrator runs away. | The narrator gets the part. | The man sings instead. || Latteren gir stemmen tilbake, og den fortsetter inn i første linje. Vi får ikke vite hvordan det går videre.
# Two Kitchens
On Mondays, Wednesdays and every other weekend I live in the flat with the red door. The rest of the time I live in the house by the river. I have two beds, two toothbrushes and two sets of rules about screens.

People ask me which place is home. They tilt their heads when they ask, as if I had a cold.

I used to try to answer. Now I tell them about pancakes.

In the flat, Dad makes them thin and rolls them up with sugar. In the house, Mum makes them thick, with blueberries, and we eat them standing by the window. For years I thought one of them was making them wrong.

Last Sunday I made my own. They were not thin, and they were not thick. I burned the first one and dropped the second, but the third was perfect. I took a picture and sent it to both of them.

"Too thick!" wrote Dad.

"Too thin!" wrote Mum.

I ate all of them myself, by the window, rolled up with sugar.
? How many homes does the narrator have? | two | one | three | none || Leiligheten med den røde døra og huset ved elva.
? Who makes thick pancakes? | the mother | the father | the narrator | nobody || <In the house, Mum makes them thick, with blueberries.>
? What went wrong with the first pancake? | It was burnt. | It fell on the floor. | It was too thin. | It had no sugar. || <I burned the first one and dropped the second.>
? What does "every other weekend" mean? | one weekend, but not the next | every weekend | only one weekend a year | all other days than weekends || «Annenhver helg»: den ene helgen, men ikke den neste.
? Why do people "tilt their heads"? | They feel sorry for the narrator. | They have a cold. | They can't hear. | They are angry. || De legger hodet på skakke, slik man gjør når man synes synd på noen: <as if I had a cold>.
? What do the narrator's own pancakes show? | The narrator has taken something from both homes. | The narrator can't cook. | Dad's way is the best. | The narrator is tired of pancakes. || De spises ved vinduet (som hos mor) og rulles med sukker (som hos far).
? How does the narrator feel about having two homes at the end? | comfortable with it | ashamed of it | angry about it | afraid of it || Fortelleren tar det beste fra begge og nyter det alene. Tonen er rolig og litt morsom.
# The Map
Our geography teacher, Mr Osei, gave each of us an old map and one instruction: "Find the mistake."

Mine was from 1650. The coast of Norway looked like a piece of toast somebody had bitten into. There were whales with teeth and a ship with four masts. "There are about a thousand mistakes," I said.

"Keep looking," said Mr Osei.

I looked for a whole week. I measured rivers. I corrected islands. I made a list with sixty-four points and handed it in on Friday.

He read it carefully. Then he put his finger on the far north, where the map-maker had written in tiny letters: *Nobody lives here.*

I felt my face grow hot. My grandmother comes from there. Her family has followed the reindeer across that empty space for longer than anybody has made maps.

"You corrected the whales," said Mr Osei quietly. "It's easy to see a mistake that is funny. It's harder to see one that is missing people."

I added number sixty-five.
? What was the pupils' task? | to find the mistake on an old map | to draw a new map | to measure all the rivers | to write about whales || <Find the mistake.>
? How many points were on the list when it was first handed in? | 64 | 65 | 1650 | about a thousand || <A list with sixty-four points>. Nummer 65 kom til etterpå.
? What does the comparison with toast tell us? | The coast was drawn badly. | The map was brown. | The teacher had not had breakfast. | The paper was burnt. || Kysten så ut som en brødskive noen hadde tatt en bit av: Formen var helt feil.
? Which people does the grandmother most likely belong to? | the Sámi | the Māori | the Vikings | the Scottish || Teksten nevner det ytterste nord i Norge og en familie som har fulgt reinen gjennom generasjoner.
? Why did the narrator's face grow hot? | The narrator had missed something close to home. | The classroom was warm. | The teacher shouted. | The narrator had cheated. || Fortelleren skammer seg litt, for det handlet om egen familie.
? What does Mr Osei mean by "one that is missing people"? | A map can be wrong by leaving somebody out. | Some people get lost if they don't have a map. | The class had too few pupils. | The map-maker was lonely. || Feilen er ikke noe som er tegnet galt, men noen som ikke er tatt med.
? What was point number sixty-five? | that people did live in the north | that whales have no teeth | that the ship had three masts | that the coast of Norway was too long || Det siste punktet må være den feilen læreren nettopp viste: <Nobody lives here>.
# Silence
The school had a new rule: one day a year without talking. Not a word from eight to three. No messages either. The money we collected would go to a school for deaf children in Kenya.

"Easy," I thought.

By nine o'clock I had already bitten my tongue four times. By ten I had discovered that I normally say "sorry" about once a minute. By lunch I had noticed something else. When you can't answer, you listen in a different way. You stop planning what to say while the other person is still talking.

Only there was no other person talking.

So we looked instead. I saw that Amir's hands shook when he opened his lunch box. I saw that Thea smiled at everybody except the girl next to her. I saw our teacher standing by the window for a long time, looking at nothing.

At three o'clock the bell rang, and the noise broke over us like a wave. Everybody talked at once.

I went over to Amir. "Are you all right?" I asked.

He looked surprised. "Nobody ever asks me that," he said.

It was the first thing I'd said all day, and probably the best.
? How long did the silence last? | seven hours | one hour | a whole week | three hours || Fra klokka åtte til klokka tre er sju timer.
? What was the money for? | a school for deaf children | new windows | a class trip | a new bell || <A school for deaf children in Kenya>.
F Which things did the narrator notice during the day? | Amir's hands shook. ; Thea ignored the girl next to her. ; The teacher stood by the window. | Thea was talking to Amir. ; The bell was broken. || Alle tre står i avsnittet som begynner med <So we looked instead>.
? What does the narrator discover about listening? | We often plan our answer instead of listening. | Listening is boring. | It is easier to listen to music. | Nobody ever listens. || <You stop planning what to say while the other person is still talking.>
M Which sentence contains a simile? | Everybody talked at once. / The noise broke over us like a wave. / I went over to Amir. | 1 || <Like a wave> sammenligner lyden med en bølge.
? Why does Amir look surprised? | He isn't used to people asking how he is. | He didn't know the bell had rung. | He can't hear the question. | He thought the narrator was angry with him. || <Nobody ever asks me that.>
? What is the story mainly about? | noticing how other people are | how difficult rules are | school in Kenya | losing your voice || Stillheten gjorde at fortelleren så de andre, og det førte til et viktig spørsmål.`);
const LITORD = PAR(parbank(`narrator = the person who tells the story || Fortelleren er ikke alltid den samme som forfatteren.
character = a person in a story || Hovedpersonen heter <the main character>.
setting = where and when the story happens || Tid og sted.
plot = what happens in the story, step by step || Handlingen.
simile = a comparison with 'like' or 'as' || <He flew like a cat.>
climax = the most exciting point in the story || Høydepunktet.
theme = what the story is really about || For eksempel vennskap eller mot.
dialogue = what the characters say to each other || Replikker.
first person = the narrator is 'I' || Jeg-forteller.
third person = the narrator says 'he' or 'she' || Han- eller hun-forteller.
turning point = the moment when everything changes || Vendepunktet.
open ending = an ending where the reader must imagine the rest || Åpen slutt.`), { par: ["Koble fagordet til riktig forklaring.", ""], a: ["Hva heter dette på engelsk når vi snakker om fortellinger?", ""], b: ["Hva betyr dette ordet når vi snakker om fortellinger?", ""] });
lesing({ id: "e8-fortelling", kap: "Lese", navn: "Short stories", ikon: "Fic", om: "Korte fortellinger der ikke alt blir sagt rett ut.",
  forklar: () => [
    { t: "En god novelle sier ikke alt. Leseren må **tenke seg til** resten. Det kalles å lese mellom linjene.", f: arket("<Fifteen minutes later, Jo's mother arrived in her slippers.>\n\n**Det står:** Hun kom i tøfler.\n**Vi forstår:** Hun dro hjemmefra i full fart, fordi hun var bekymret.") },
    { t: "Les hele teksten én gang uten å stoppe ved hvert ukjent ord. Gjett ut fra sammenhengen. Slå opp bare det du virkelig trenger.", f: bokser([["1. Les", "Hvem, hvor, hva skjer?", "bla"], ["2. Les igjen", "Hvorfor gjør de som de gjør?", "oransje"], ["3. Finn bevis", "Hvilken setning viser det?", "gronn"]]) },
    { t: "Dette er ordene du trenger når du snakker om en fortelling.", f: tab([["English", "Norsk"], ["<narrator>", "forteller"], ["<main character>", "hovedperson"], ["<setting>", "tid og sted"], ["<turning point>", "vendepunkt"]]) },
    { t: "Vanlig feil: å svare med det du selv tror, uten å sjekke teksten. Du skal alltid kunne peke på setningen som viser det." }
  ] }, FORT8, [LITORD.par(3), LITORD.b, LITORD.a]);

const SAK8 = tekster(`# Why Do We Yawn?
You see somebody yawn, and suddenly you yawn too. Just reading the word can be enough. But why do we do it?

For a long time, people believed that we yawn because we need more oxygen. Scientists have tested this. They gave people air with extra oxygen, and they yawned just as much as before. So that explanation is probably wrong.

One newer idea is that yawning helps to cool the brain. Another is that it wakes us up a little when we are bored or tired.

We are more likely to "catch" a yawn from a friend or someone in our family than from a stranger. Chimpanzees and dogs can catch yawns too. Some scientists think that this has to do with how well we understand other people's feelings, but nobody is completely sure.
? What is the text mainly about? | the reasons why we yawn | how to stop yawning | how dogs sleep | why oxygen is dangerous || Hele teksten handler om mulige forklaringer på hvorfor vi gjesper.
? What did people believe earlier? | that we needed more oxygen | that the brain was too cold | that only humans could yawn | that yawning was dangerous || <We yawn because we need more oxygen.>
S Extra oxygen made people yawn less. | False || <They yawned just as much as before.>
? Who are we most likely to catch a yawn from? | a friend | a stranger | a teacher | a chimpanzee || <From a friend or someone in our family>.
O likely | sannsynlig | hyggelig | liknende | sjelden || <More likely to> = mer tilbøyelig til å.
f Hvilke ord viser at forskerne ikke er helt sikre? | probably ; some scientists think ; nobody is completely sure | they yawned ; for a long time ; suddenly || Slike ord viser at det er en forklaring man tror på, men ikke har bevist. || Se etter ord som gjør påstanden svakere.
? Which sentence about the text is correct? | There is still no final answer. | The question was answered long ago. | Only bored people yawn. | Yawning is an illness. || Teksten slutter med <nobody is completely sure>.
# Library of Things
In many towns you can now borrow much more than books. A "library of things" lends out tools, tents, musical instruments, sewing machines and even party lights.

The idea is simple. It is often said that an electric drill is used for only a few minutes in its whole life. Still, millions of homes have one lying in a cupboard. If a hundred families share five drills, they save money, space and materials.

Members usually pay a small amount each month. Some libraries also have a "repair café" where volunteers help you to fix broken things instead of throwing them away.

There are some problems. Things get broken or come back late, and somebody has to check and clean everything. But people who use these libraries say that they get something extra: they get to know their neighbours.
? What can you do at a library of things? | borrow tools and equipment | buy old tools and tents cheaply | sell old clothes | learn to drive || <Lends out tools, tents, musical instruments …>
? Why does the writer mention the electric drill? | It is a thing people own, but hardly ever use. | It is expensive to repair. | It is dangerous for children. | It is the thing that most people want to borrow. || <Used for only a few minutes in its whole life.>
? What happens at a repair café? | You get help to fix broken things. | You drink coffee in a shop. | You buy new things. | You pay somebody to repair things. || <Volunteers help you to fix broken things.>
O volunteers | frivillige | ansatte | kunder | håndverkere || De hjelper uten å få betalt.
F Which problems does the text mention? | Things get broken. ; Things come back late. ; Everything has to be cleaned. | Nobody wants to be a member. ; The libraries are too small. || Alle tre står i siste avsnitt.
S Membership is always free. | False || <Members usually pay a small amount each month.>
? What is the writer's attitude to the idea? | mostly positive, but the writer also shows problems | completely negative | The writer thinks it is a joke. | The writer thinks only rich people should join. || Teksten forklarer fordelene, nevner noen problemer og slutter med noe positivt.
# The Great Plastic Hunt
SUNDAY 6 MAY · 10 A.M. · SANDY BAY CAR PARK

Join us for the biggest beach clean-up of the year! Last spring, 240 people collected 1.3 tonnes of rubbish in only three hours. This year we want to do even better.

WHAT YOU NEED: Warm clothes, waterproof shoes and a refillable water bottle. We give you gloves and bags.

WHO CAN COME: Everybody! Children under twelve must bring an adult.

WHAT HAPPENS TO THE RUBBISH? We sort it and count it. The numbers are sent to scientists who study plastic in the sea. Nothing you pick up is too small to matter.

AFTERWARDS: Free soup and live music from noon. The person who finds the strangest object wins a prize. (Last year's winner: a set of false teeth.)

If the wind is too strong, the event will be moved to 13 May. Check our website the evening before.
? What kind of text is this? | a notice about an event | a letter to a friend | a scientific report about plastic | a short story || Den sier hva som skal skje, når og hvor, og ber folk komme.
? What do you **not** have to bring? | gloves | warm clothes | waterproof shoes | a water bottle || <We give you gloves and bags.>
? Can a ten-year-old come alone? | No, a child that age needs an adult. | Yes, everybody can come. | Yes, but only to the concert after noon. | The text doesn't say. || <Children under twelve must bring an adult.>
? Why do they count the rubbish? | Scientists use the numbers. | They want to sell it. | They want to know who worked hardest. | It is part of the music show. || <The numbers are sent to scientists who study plastic in the sea.>
? When should you check the website? | on Saturday evening | on Sunday at noon | on 13 May | a week before || Søndag 6. mai er dagen, og kvelden før er en lørdag.
? Why does the notice mention the false teeth? | to be funny and make people curious | to warn people | because somebody has lost them | to show that the beach is dangerous || Det er en morsom detalj som skal friste folk til å komme.
? What does "Nothing you pick up is too small to matter" mean? | Even tiny pieces are important. | Only big things count. | Small children can't help. | The bags are too small. || Ingenting er så lite at det ikke betyr noe. Alt er viktig, også det minste.
# Sleep Is Not a Waste of Time
Teenagers need between eight and ten hours of sleep every night. Many get less than seven. That is a problem, because your brain is far from switched off while you sleep.

During the night, the brain goes through the things you have learned and decides what to keep. If you study for a test and then sleep well, you will remember more than if you stay up late and study for two hours more.

So why is it so hard to go to bed? One reason is biology. In the teenage years, the "body clock" moves. You simply don't feel tired until later in the evening than younger children do. Another reason is the screen. The light tells the brain that it is still day, and messages and videos keep your thoughts busy.

Some schools in the USA have started to begin the day later. Several studies show that the pupils sleep more, and that fewer of them are late or absent.

You may not be able to change your school's timetable. But you can put your phone in another room.
? How many hours should a teenager sleep? | eight to ten | six to seven | at least twelve | exactly seven || <Between eight and ten hours>.
? What does the brain do while you sleep? | It sorts what you have learned. | It switches off so that you can rest. | It moves the body clock. | It gets smaller. || <Goes through the things you have learned and decides what to keep>.
? What is the best way to prepare for a test, according to the text? | Study, and then get enough sleep. | Study all night. | Sleep instead of studying. | Stay up late and study two hours more. || <If you study for a test and then sleep well, you will remember more.>
F Which reasons does the text give for going to bed late? | the body clock ; light from screens ; messages and videos | too much homework ; noisy neighbours || Avsnitt tre nevner biologi og skjerm. || Finn avsnittet som begynner med <So why …?>
S Schools in Norway have started to begin later. | No info || Teksten nevner bare skoler i USA.
? What does "far from switched off" mean? | very active | turned off | a long way away | tired || <Far from> betyr «langt ifra»: Hjernen er alt annet enn avslått.
? What is the purpose of the last sentence? | to give the reader something to do | to describe a bedroom | to complain about school | to sell phones || Teksten slutter med et konkret råd. Det du ikke kan endre, settes opp mot det du kan.
# The Town That Moved
Kiruna in the north of Sweden has a very unusual problem. The town is sinking.

Under the ground is one of the biggest iron mines in the world. The mine gave the town jobs and money for more than a hundred years. But the deeper the miners dig, the more the ground above them moves. Big cracks have come closer and closer to the houses.

The solution was dramatic: move the town centre about three kilometres to the east. Many buildings have been pulled down, and new ones have been built. Others were saved. In August 2025, the old wooden church, which weighs more than 600 tonnes, was lifted onto a long line of wheels and rolled slowly through the streets. The journey took two days, and thousands of people came to watch.

Not everybody is happy. Some people miss their old streets, and the rents are higher in the new buildings. Others, like many Sámi reindeer herders, say that the mine takes more and more of the land their animals need.

A building can be moved. Moving memories is harder.
? Why does the town have to move? | The ground is moving because of the mine. | The sea is rising. | There are too many people and too few houses. | The church was too heavy. || <The deeper the miners dig, the more the ground above them moves.>
? What do they get from the mine? | iron | gold | coal | oil || <One of the biggest iron mines in the world>.
? How long did it take to move the church? | two days | two hours | a hundred years | three weeks || <The journey took two days.>
F Who has a negative opinion about something in the text? | people who miss their old streets ; people with higher rents ; Sámi reindeer herders | the people who watched the church ; the miners || Nest siste avsnitt nevner alle tre.
G Complete the summary. | The mine has given the town [work|cracks|rent], but it has also made the ground [unsafe|richer|colder]. Therefore, the centre has been [moved|sold|closed]. || Gruva ga arbeid og penger, men gjør grunnen ustabil. Derfor er sentrum flyttet.
? What does the writer mean by "Moving memories is harder"? | A new place can't replace what people remember. | The museum is too heavy. | People forget too much. | The church should have stayed. || Bygninger kan flyttes, men følelsen av stedet og det som skjedde der, kan ikke det.
? How does the writer present the topic? | by showing several sides | by telling only the good things | by making fun of the town | by asking the reader for money || Vi får vite om jobbene, flyttingen, og om dem som er misfornøyde.
# The Language That Came Back
In 1920 most people in Ireland spoke English every day, even though Irish is one of the oldest written languages in Europe. The language had lost millions of speakers in the 1800s. Many died or left the country during the Great Famine, and children who spoke Irish at school were often punished.

Today, Irish is an official language, together with English. Road signs are normally in both languages, and nearly all pupils learn Irish at school. Around 1.9 million people say that they can speak some Irish. Yet only a small number, perhaps 70,000, use it every day outside school. Some of them live in areas called the *Gaeltacht*, mostly in the west, where Irish has always been spoken.

Something is happening, however. Young musicians rap in Irish. There are podcasts, comedy shows and apps. In the cities, some parents choose schools where everything is taught in Irish.

Many grandparents were taught to be ashamed of their Irish. Today, some of their grandchildren wear it on a T-shirt.
? Which two languages are official in Ireland? | Irish and English | Irish and Scottish | English and French | only Irish || <Irish is an official language, together with English.>
? Why did Irish lose so many speakers in the 1800s? | Many people died or emigrated, and Irish was punished in schools. | The language was too difficult to write. | Everybody forgot it. | The road signs were changed. || Andre setning og utover: <Many died or left the country>, og barna ble straffet.
S Most people who learn Irish at school use it every day. | False || Nesten alle lærer det, men bare et lite antall bruker det daglig utenfor skolen.
O ashamed of | skamfull over | stolt av | lei av | flink i || Besteforeldrene skulle skamme seg. Barnebarna er derimot stolte.
? What does "Something is happening, however" introduce? | signs that the language is getting stronger | more problems | the end of the language | a new famine || <However> varsler en kontrast: Nå kommer det positive.
? What is the gap between 1.9 million and 70,000? | between those who know some Irish and those who use it daily | between young and old | between Dublin and the west | between boys and girls || Det første tallet er de som sier at de kan noe irsk. Det andre er de som bruker det hver dag.
? What do the last two sentences show? | that attitudes have changed in two generations | that T-shirts are cheap | that nobody can read Irish | that old people never speak Irish || Det besteforeldrene måtte skjule, viser barnebarna fram med stolthet.
# Is It Real? A Guide to Suspicious Photos
A shark is swimming down a flooded street. It's frightening. It has been shared 200,000 times. It is also completely fake.

Pictures like this come back every time there is a storm. They spread fast because they make us feel something. When we are shocked or angry, we share first and think later.

Before you share a photo, ask three questions.

**Who posted it?** Is it a person or an organisation you can check? A news agency with a name and an address has more to lose by lying than an account called TruthEagle77.

**What do others say?** If a shark really swam past the bank, local newspapers would write about it.

**Is the photo older than the story?** With a reverse image search you can see where a picture has been used before. Often it is real, but from another place and another year.

AI-made pictures are getting harder to spot. Strange hands and unreadable signs used to give them away, but not always any more. That makes the three questions more important than ever.
? What is wrong with the shark photo? | It isn't real. | It is too old. | It is too small. | It is dangerous to look at. || <It is also completely fake.>
? Why do such pictures spread so fast? | They make people feel strong emotions. | They are beautiful. | They are short. | Newspapers pay people to share them. || <They spread fast because they make us feel something.>
? What can a reverse image search tell you? | where a photo has been used before | who your friends are | how many people like it | how to make a fake photo look real || <You can see where a picture has been used before.>
? Why is a news agency usually safer than "TruthEagle77"? | It has a name and a reputation to protect. | It has more followers. | It never makes mistakes. | It has better cameras. || <Has more to lose by lying>.
O give them away | avsløre dem | gi dem bort | selge dem | skjule dem || <Give something away> kan bety å gi bort, men her betyr det å avsløre.
? According to the text, can a real photo still be misleading? | Yes, if it comes from another time or place. | No, a real photo always shows what happened. | Yes, but only at night. | The text doesn't say. || <Often it is real, but from another place and another year.>
? What is the writer's main point? | Stop and check before you share. | Never trust any photo you see online. | Sharks are dangerous. | AI should be forbidden. || De tre spørsmålene er hoveddelen av teksten, og rådet er å stille dem **før** man deler.
# One Bottle, Two Prices
A bottle of water costs 12 kroner in one shop and 32 kroner in another, only ten minutes away by train. It's the same water. So why do people pay more?

Economists call it a *captive market*. At an airport, in a cinema or at a festival, you can't easily go somewhere else. You are a kind of prisoner, and the shop knows it. Rents are also higher in these places, so the shops have to earn more on each bottle.

Shops use other tricks as well. The most expensive products are placed at eye level. "3 for 2" makes us buy two more than we needed. A price of 99 feels much cheaper than 100, even though the difference is a single krone, because we read the first number first.

None of this is illegal. But tricks only work as long as we don't see them. Next time you are thirsty at a station, look down at the bottom shelf. Or, even better, bring a bottle and find a tap.
? What is the difference between the two bottles? | only the price | the taste | the size | the colour || <It's the same water.>
? How much more does the expensive bottle cost? | 20 kroner | 12 kroner | 32 kroner | 44 kroner || 32 − 12 = 20 kroner.
? What is a "captive market"? | a place where customers have little choice | a shop in a prison | a market where animals are bought and sold | a place with low rents || <You can't easily go somewhere else.>
F Which tricks does the text mention? | expensive products at eye level ; offers such as 3 for 2 ; prices ending in 99 | free samples ; loud music || Tredje avsnitt. || Finn avsnittet om <tricks>.
? Why does 99 feel much cheaper than 100? | We notice the first number first. | It is much cheaper. | It is an odd number. | It is easier to pay without coins. || <We read the first number first>: Vi ser 9 og ikke 1, og da virker prisen mye lavere enn den er.
S The writer thinks that these tricks should be illegal. | No info || Forfatteren sier at de ikke er ulovlige, men ikke om de **burde** være det.
? Which sentence sums up the writer's advice? | Know the tricks, and plan ahead. | Never buy water. | Always buy the most expensive bottle. | Work in a shop. || <Tricks only work as long as we don't see them>, og <bring a bottle>.`);
const LESTEK = PAR(parbank(`skim = read quickly to find the main idea || Få overblikk.
scan = look for one particular detail || For eksempel et tall eller et navn.
heading = the title of a part of a text || Overskrift.
paragraph = a group of sentences about one idea || Avsnitt.
main idea = what the text is mostly about || Hovedtanken.
detail = a small piece of information || En enkelt opplysning.
summary = a short version with only the most important points || Sammendrag.
fact = something that can be checked || Fakta.
opinion = what somebody thinks or feels || Mening.
purpose = why the text was written || Formål.
audience = the people the text is written for || Målgruppe.
caption = a short text under a picture || Bildetekst.`), { par: ["Koble ordet til riktig forklaring.", ""], a: ["Hvilket ord passer?", ""], b: ["Hva betyr dette når du leser?", ""] });
lesing({ id: "e8-sakprosa", kap: "Lese", navn: "Facts and articles", ikon: "Nf", om: "Artikler, oppslag og guider om ting som er sanne.",
  forklar: () => [
    { t: "Du leser ikke en sakprosatekst på samme måte som en roman. Start med tittel, bilder og mellomtitler. Da vet du hva du kan vente deg.", f: bokser([["Skim", "Les fort for å få overblikk: Hva handler det om?", "bla"], ["Scan", "Let etter én ting: et tall, et navn, et sted.", "oransje"], ["Read closely", "Les sakte der svaret er.", "gronn"]]) },
    { t: "Den første setningen i hvert avsnitt røper ofte hva avsnittet handler om.", f: arket("<**There are some problems.** Things get broken or come back late, and somebody has to check and clean everything.>") },
    { t: "Se etter ord som viser hvor sikkert noe er. <Probably> og <some scientists think> er svakere enn <has shown>.", f: linjer([["It", ["is", "gronn", "sikkert"], "true."], ["It", ["is probably", "oransje", "ganske sikkert"], "true."], ["It", ["may be", "rod", "usikkert"], "true."]]) },
    { t: "«The text doesn't say» er et vanlig svar som mange glemmer. Det kan være sant i virkeligheten, men teksten sier ikke noe om det." }
  ] }, SAK8, [LESTEK.par(3), LESTEK.b, LESTEK.a]);

/* ============================================================ SKRIVE ============================================================ */
const BIND = bank(`It was raining, [so|but|because] we stayed inside. | folge
I like football, [but|so|because] I prefer handball. | mot
She was late [because|so|but] the bus had broken down. | grunn
[First|Finally|However], put the flour in a bowl. Then add the eggs. | rekke
You can take the bus [or|so|but] walk. It's up to you. | valg
[Although|Because|So] it was cold, he didn't wear a jacket. | motsats
There are many ways to save energy. [For example|However|Therefore], you can take shorter showers. | eks
Cars pollute the air. [In addition|However|For example], they are noisy. | tillegg
The hotel was expensive. [However|Therefore|In addition], it was worth every penny. | however
We have now looked at both sides. [In conclusion|First of all|For instance], I believe that the advantages are greater than the problems. | slutt
He practised every day. [As a result|On the other hand|For example], he won the race. | folge
Living in a city is exciting. [On the other hand|As a result|For instance], it can be lonely. | however
I'll wait here [until|although|so] you come back. | tid
[When|Although|Therefore] I got home, I made some tea. | tid
Take an umbrella [in case|although|so] it rains. | case
We can't go out [unless|because|so] somebody looks after the dog. | unless
Some people love winter, [while|so|because] others can't wait for spring. | however
He didn't study at all. [Therefore|However|For example], he got a bad result. | folge
[Despite|Although|Because] the noise, the baby slept all night. | despite
She speaks four languages, [including|however|therefore] Arabic and French. | eks`, {
  folge: "Det siste er en **følge** av det første: <so, therefore, as a result>.", mot: "Det er en motsetning: <but>.", grunn: "Det siste er **grunnen**: <because>.", rekke: "Vi forteller trinn for trinn: <first, then, after that, finally>.", valg: "To muligheter: <or>.", motsats: "<Although> betyr «selv om» og følges av en hel setning.", eks: "Vi gir et eksempel: <for example, for instance, including>.", tillegg: "Vi legger til mer av samme slag: <in addition, also, moreover>.", however: "Vi setter to ting opp mot hverandre: <however, on the other hand, while>.", slutt: "Vi avslutter: <in conclusion, to sum up>.", tid: "Vi sier når: <when, until, while, after>.", case: "<In case> = i tilfelle.", unless: "<Unless> = med mindre, hvis ikke.", despite: "<Despite> betyr «til tross for» og følges av et substantiv, ikke en hel setning." }, "Hva er forholdet mellom de to delene: grunn, følge, motsetning, eksempel eller tid?");
const BINDG = GR(gruppebank(`Legge til | also ; in addition ; furthermore ; as well ; besides ; what is more || Mer av samme slag.
Motsetning | however ; but ; although ; on the other hand ; still ; in contrast || Noe annet enn du venter.
Grunn eller følge | because ; therefore ; so ; as a result ; since ; that is why || Hvorfor, og hva det fører til.
Rekkefølge | first ; then ; next ; finally ; after that ; later on || Trinn for trinn.`), { sorter: ["Hva brukes bindeordene til?", ""], hvilke: ["Hvilke bindeord hører til gruppen «#»?", ""] });
const AVSN = spm(`r Sett setningene sammen til et avsnitt. | My favourite place is a small beach near our cabin. / You have to walk for twenty minutes to get there. / Because of that, there are hardly any people. / Most days, the only sound is the waves. || Første setning sier hva avsnittet handler om. <Because of that> viser til den lange veien.
r Sett setningene sammen til et avsnitt. | Making pancakes is easy. / First, mix flour, milk and eggs. / Then leave the mixture for half an hour. / Finally, fry them in a little butter. || Følg <first – then – finally>.
r Sett setningene sammen til et avsnitt. | There are good reasons to learn a second language. / To begin with, you can talk to more people. / You can also get better jobs. / For these reasons, everybody should give it a try. || Påstand først, så to grunner, og så en konklusjon.
r Sett setningene sammen til et avsnitt. | Last summer, my family got a surprise. / We were having breakfast when we heard a noise from the kitchen. / A young fox was standing on the table. / It looked at us, took a slice of ham and walked out. / We have kept the door closed ever since. || Fortellingen følger tiden, og siste setning ser tilbake.
r Sett setningene sammen til et avsnitt. | Many people think that sharks are extremely dangerous. / In fact, they kill very few people each year. / Humans, on the other hand, kill millions of sharks. / Perhaps they are the ones who should be afraid. || <In fact> retter på det folk tror, og <on the other hand> snur bildet.
B Hvilken setning passer best som **første** setning i et avsnitt om hunder i byen? | Having a dog in the city is not always easy. | He is brown and white. | Then we go home again. || En temasetning sier hva hele avsnittet skal handle om.
B Hvilken setning passer best som **siste** setning i en tekst om sykling? | In short, cycling is good for you, your city and the planet. | The first bicycles were made in the 1800s. | For example, you can buy a used bike. || Siste setning samler det viktigste.
m Hvilken setning hører ikke hjemme i avsnittet? | Our school needs a bigger library. / There are only twelve chairs. / Many of the books are more than thirty years old. / My cousin works in a bakery. | 3 || Alle de andre handler om skolebiblioteket.
m Hvilken setning hører ikke hjemme i avsnittet? | Swimming is good exercise. / You use almost every muscle in your body. / The film starts at eight. / It is also gentle on your knees. | 2 || Alle de andre handler om svømming som trening.
m Hvilken setning er temasetningen? | Plants grow on every balcony. / In our street, people take care of each other. / Mrs Moe waters them when we are away. / And we shovel snow for her in the winter. | 1 || De andre setningene er eksempler på det temasetningen sier.
m Hvilken setning er en mening, ikke en opplysning? | The museum opened in 1998. / It has three floors. / It is the most boring place in town. / Tickets cost ten pounds. | 2 || <The most boring> er det noen synes. Resten kan sjekkes.
g Velg bindeordene som gjør avsnittet tydelig. | I want to be a pilot. [First of all|However|Although], I love to travel. [In addition|But|Despite], I am good at maths. [However|So|Because], the training is very expensive, [so|but|or] I will have to save money. || Grunner legges til med <first of all> og <in addition>. Så kommer et problem (<however>) og en følge (<so>).
g Velg bindeordene som gjør avsnittet tydelig. | [Although|Because|So] our team lost, it was a great day. We played better than ever, [and|or|unless] the parents had made waffles. [Finally|For example|However], we all went swimming in the lake. || <Although> viser motsetningen, <and> legger til, og <finally> sier hva som kom til slutt.
g Velg bindeordene som gjør avsnittet tydelig. | Phones can be useful in class. [For instance|However|Therefore], pupils can look up words. [On the other hand|As a result|For instance], messages can disturb everybody. [That is why|Although|In addition] we need clear rules. || Eksempel, så motsetning, så konklusjon.
f Hva kjennetegner et godt avsnitt? | It is about one main idea. ; The first sentence often introduces the topic. ; The sentences are linked together. | It must have exactly five sentences. ; Every sentence starts with 'I'. || Et avsnitt handler om én ting, og setningene henger sammen.`);
ferd({ id: "e8-avsnitt", kap: "Skrive", navn: "Paragraphs and linking words", ikon: "¶", om: "Bygg avsnitt som henger sammen.",
  forklar: () => [
    { t: "Et avsnitt handler om **én ting**. Første setning forteller hva. Den kalles <topic sentence>.", f: arket("<**There are good reasons to learn a second language.** You can talk to more people. You can also get better jobs.>") },
    { t: "**Bindeord** er skilt langs veien. De forteller leseren hva som kommer.", f: linjer([["It was raining,", ["so", "gronn", "følge"], "we stayed inside."], ["We stayed inside", ["because", "bla", "grunn"], "it was raining."], ["It was raining,", ["but", "rod", "motsetning"], "we went out."]]) },
    { t: "Et avsnitt kan bygges som en hamburger: påstand, fyll, og en setning som runder av.", f: bokser([["Topic sentence", "<Cycling to school is a good idea.>", "oransje"], ["Reasons and examples", "<First of all, you get fresh air. In addition, it is free.>", "gronn"], ["Final sentence", "<So why take the bus?>", "oransje"]]) },
    { t: "Vanlig feil: alle setningene begynner likt. Bytt på, så blir teksten bedre med en gang.", f: feilrett([["I went home. I ate. I went to bed.", "When I got home, I ate and went straight to bed."]]) }
  ], oppgave: grader([[B.fyll(BIND), BINDG.sorter(2, 2), av(AVSN)], [B.fyll(BIND), BINDG.sorter(2), av(AVSN), B.velg(BIND)], [B.fylle(BIND), av(AVSN), BINDG.hvilke, B.velg(BIND)], [B.fylle(BIND, 3), av(AVSN), BINDG.sorter(3, 3), BINDG.hvilke], [B.fylle(BIND, 4), av(AVSN), BINDG.sorter(4, 2), av(AVSN)]]) });

const REG = PAR(parbank(`Hi Tom! = Dear Mr Thomas, || Hilsenen forteller med en gang hvor formelt det er.
Can you help me? = I would be grateful if you could help me. || Høflige omskrivninger er lengre.
Thanks! = Thank you very much for your help. || Formelt språk bruker hele setninger.
I want to know … = I would like to know … || <Would like> er høfligere enn <want>.
Sorry I'm late. = I apologise for the delay. || <Apologise> er mer formelt enn <sorry>.
See you! = I look forward to meeting you. || En vanlig formell avslutning.
Love, Mia = Yours sincerely, Mia Berg || Bruk <Yours sincerely> når du vet hvem du skriver til.
Get back to me soon. = I look forward to hearing from you. || Standardavslutning i formelle brev.
The food was awful. = Unfortunately, I was not satisfied with the food. || Formelle klager er saklige.
There's a problem with my ticket. = I am writing to you about a problem with my ticket. || Si tidlig hvorfor du skriver.
Tell me more about the job. = Could you please send me more information about the job? || Høflig spørsmål i stedet for ordre.
Wanna come? = Would you like to join us? || <Wanna> hører bare hjemme i uformelle meldinger.
Dunno. = I am afraid I do not know. || <Dunno> = <I don't know>.
loads of kids = a large number of children || <Loads of> og <kids> er uformelt.`), { par: ["Koble den uformelle setningen til den formelle.", ""], a: ["Hva ville du sagt til en venn i stedet?", ""], b: ["Hvordan sier du dette formelt?", ""] }, "Formelt språk er ofte lengre, uten sammentrekninger og uten slang.");
const REGG = GR(gruppebank(`Uformelt | Hey! ; What's up? ; gonna ; awesome ; See you later! ; loads of ; kids ; Cheers! || Passer til venner og familie.
Formelt | Dear Sir or Madam, ; Yours sincerely, ; I am writing to ask ; however ; children ; I look forward to hearing from you. ; purchase ; unfortunately || Passer til skole, jobb og bedrifter.`), { sorter: ["Formelt eller uformelt? Sorter.", ""], hvilke: ["Hvilke uttrykk hører til gruppen «#»?", ""] }, "Ville du sagt det til en venn, eller skrevet det til rektor?");
const MELD = spm(`B Du skriver til en rektor du ikke har møtt. Hvilken åpning passer? | Dear Ms Grant, | Hey you! | Yo principal, || Bruk <Dear> + tittel + etternavn.
B Du vet ikke navnet på den du skriver til. Hvilken åpning passer? | Dear Sir or Madam, | Dear Mr, | Hi everybody! || <Dear Sir or Madam> eller <To whom it may concern> brukes når du ikke vet navnet.
r Sett e-posten i riktig rekkefølge. | Dear Mr Patel, / I am writing to ask about the summer job at your café. / I am fifteen years old and have helped in my uncle's kitchen for a year. / Could you please tell me how to apply? / Yours sincerely, / Anna Vik || Hilsen, hvorfor du skriver, om deg, spørsmålet ditt, avslutning, navn.
r Sett meldingen i riktig rekkefølge. | Hi Max! / Guess what: we've got tickets for Friday! / Mum can drive us there, but we need a lift home. / Can your dad pick us up? / Let me know. / Sam || Hilsen, nyheten, problemet, spørsmålet, avslutning, navn.
r Sett klagen i riktig rekkefølge. | Dear Customer Service, / Last week I bought a pair of headphones in your shop. / Unfortunately, one side stopped working after two days. / I would like to have them repaired or replaced. / I look forward to hearing from you. / Yours faithfully, / Jonas Lie || Først hva som skjedde, så problemet, så hva du ønsker.
B Hvilket emne er best på en e-post til læreren? | Question about Friday's presentation | Hi | IMPORTANT!!!!! | (no subject) || Emnet skal si hva e-posten handler om.
m Trykk på setningen som er for uformell i denne e-posten. | Dear Ms Dahl, / Thank you for your email. / I can't come cause I've got loads of stuff to do. / Could we meet on Thursday instead? | 2 || <Cause>, <loads of> og <stuff> er uformelt. Bedre: <Unfortunately, I am busy that day.>
m Trykk på setningen som er for formell i denne meldingen til en venn. | Hi Ida! / I hereby inform you that I shall attend your party. / Can I bring some snacks? / See you! | 1 || Til en venn holder det med <I'd love to come!>
B Hvordan kan du skrive om «<Send me the photos>» så det blir høfligere? | Could you please send me the photos? | Send me the photos now, please! | You must send me the photos. || <Could you please …?> gjør en ordre til et spørsmål.
B Hvilken setning passer i en klage til en butikk? | I would like to get my money back. | Give me my money, you thieves! | Money back or else! || Vær bestemt, men saklig. Da får du oftere hjelp.
f Hva hører hjemme i en formell e-post? | a clear subject ; a polite greeting ; your full name at the end | emojis ; slang ; five exclamation marks || Mottakeren skal raskt forstå hvem du er, og hva du vil.
f Hva er typisk for uformelle meldinger? | short forms such as I'm and can't ; smileys and emojis ; words such as cool and guys | Yours sincerely ; Dear Sir or Madam || Til venner kan du skrive omtrent slik du snakker.
g Velg det som passer i en formell e-post. | [Dear|Hey|Yo] Ms Lee, ¶ I am writing to [ask|bug|chat] you about the trip in May. [Could|Can't|Wanna] you please tell me what time we [leave|take off, like|split]? ¶ [Yours sincerely|Hugs|Later], ¶ Marie Holm || Hold samme tone hele veien.
g Velg det som passer i en melding til en venn. | [Hi|Dear Sir|To whom it may concern] Max! ¶ [Thanks|I express my gratitude|I am obliged] for the birthday card. It was [so cool|most satisfactory|of high quality]! ¶ [See you soon|Yours faithfully|Respectfully], ¶ Ella || En venn blir overrasket hvis du skriver som en advokat.
B Hvor skriver man vanligvis <Yours faithfully>? | at the end of a formal letter to someone whose name you don't know | at the start of a text message | at the end of a letter to your grandmother || <Yours sincerely> brukes når du kjenner navnet, <Yours faithfully> når du ikke gjør det (britisk).
B Hvorfor skriver man sjelden <I'm> og <don't> i formelle tekster? | Short forms sound like spoken language. | They are wrong. | They are American. || Kortformer er riktige, men uformelle. I formelle tekster skriver man <I am> og <do not>.`);
ferd({ id: "e8-melding", kap: "Skrive", navn: "Formal or informal?", ikon: "Dear", om: "Skriv til en venn, en lærer eller en butikk med riktig tone.",
  forklar: () => [
    { t: "Hvem skriver du til? Svaret bestemmer hvilke ord du velger. Klær er et godt bilde: joggebukse til venner, pen skjorte til jobbintervjuet.", f: linjer([[["Hey!", "oransje", "til en venn"], "→", ["Dear Mr Hill,", "bla", "til en du ikke kjenner"]], [["Thanks!", "oransje"], "→", ["Thank you for your help.", "bla"]]]) },
    { t: "En formell e-post har faste deler. Leseren skal slippe å lete.", f: arket("<Dear Ms Grant,>\n\n<I am writing to ask about …>\n\n<Could you please tell me …?>\n\n<Yours sincerely,>\n<Anna Vik>", { tittel: "{en:Question about the summer job}" }) },
    { t: "Spørsmål er høfligere enn ordrer. <Could you please …?> virker nesten alltid.", f: feilrett([["Send me the information.", "Could you please send me the information?"], ["I want a new ticket.", "I would like a new ticket."]]) },
    { t: "Hold samme tone hele veien. En e-post som begynner med <Dear Sir> og slutter med <Hugs>, blir rar." }
  ], oppgave: grader([[REGG.sorter(2, 3), REG.par(3), av(MELD), REG.b], [REGG.sorter(2, 4), REG.par(4), av(MELD), REG.b], [REG.par(4), av(MELD), REG.a, REGG.hvilke, REG.b], [REG.par(5), av(MELD), REGG.hvilke, REG.b], [REG.par(6), av(MELD), av(MELD), REG.a]]) });

const FRI8 = frisk(`Skriv en kort melding til en venn. Foreslå noe dere kan gjøre i helga. | 25 | Jeg har foreslått noe konkret ; Jeg har skrevet når og hvor ; Jeg har stilt et spørsmål | Hi Sara! Do you have any plans for Saturday? I thought we could go to the skate park and then get something to eat. Let's meet at the station at two. What do you think?
Beskriv rommet ditt for en som aldri har sett det. | 30 | Jeg har brukt <there is> og <there are> ; Jeg har brukt minst tre adjektiv ; Jeg har stor forbokstav og punktum | My room is small but cosy. There is a big window with a view of the garden, and there are two old posters on the wall. My bed is always messy, but my desk is tidy. I like the yellow lamp best.
Fortell om noe morsomt eller rart som skjedde i går eller i forrige uke. | 35 | Jeg har brukt fortid hele veien ; Jeg har skrevet når det skjedde ; Teksten har en slutt | Last Monday I went to school with two different shoes. I didn't notice until lunch, when my friend started to laugh. One shoe was black and the other was blue. I told everybody that it was the new fashion, and the next day two boys did the same.
Skriv oppskriften på noe enkelt du kan lage. | 35 | Jeg har brukt <first, then> og <finally> ; Trinnene kommer i riktig rekkefølge ; Jeg har forklart hvor mye man trenger | This is how you make good cheese on toast. First, put two slices of bread in the toaster. Then grate some cheese and cut a tomato. When the bread is ready, put the cheese and tomato on top. Finally, heat it in the oven for five minutes.
Hva er det beste med stedet du bor på? Hva kunne vært bedre? | 40 | Jeg har skrevet om begge deler ; Jeg har brukt <but> eller <however> ; Jeg har gitt grunner med <because> | I live in a small town by the sea. The best thing about it is that I can walk everywhere, because nothing is far away. However, there isn't much to do in the evenings. I wish we had a cinema or a youth club, because now most people just sit at home.
Skriv en høflig e-post til en skole i Irland. Du vil vite hvordan en vanlig skoledag er der. | 45 | Jeg har en høflig åpning og avslutning ; Jeg har fortalt hvem jeg er ; Jeg har stilt minst to spørsmål | Dear Sir or Madam, I am a pupil at a school in Norway, and we are learning about schools in other countries. Could you please tell me when the school day starts, and how long it lasts? I would also like to know if you wear uniforms. Thank you very much for your help. Yours faithfully, Ola Moen
Bør skoledagen begynne senere? Skriv hva du mener, og hvorfor. | 50 | Jeg har sagt tydelig hva jeg mener ; Jeg har minst to grunner ; Jeg har brukt bindeord ; Jeg har avsluttet med en konklusjon | I think that school should start later. First of all, teenagers need a lot of sleep, and many of us are tired in the first lesson. In addition, it is dark and cold on winter mornings. Some people say that we would finish too late, but I would rather go home at four than sleep through maths. In conclusion, a later start would help us learn more.
Skriv om en person du ser opp til, uten å bruke ordet <nice>. | 50 | Jeg har beskrevet både hvordan personen er og hva personen gjør ; Jeg har gitt et eksempel ; Jeg har variert hvordan setningene begynner | The person I look up to is my grandmother. She came to Norway when she was twenty and didn't know a word of the language. Every evening after work she studied until midnight. Today she runs her own shop and still helps everybody in the street. When I want to give up, I think of her at that kitchen table.
Skriv begynnelsen på en fortelling som starter slik: <The door was open, and it should not have been.> | 55 | Jeg har skrevet i fortid ; Leseren får vite hvor vi er ; Jeg har skapt spenning ; Jeg har brukt <was/were + -ing> minst én gang | The door was open, and it should not have been. I had locked it myself that morning. Rain was blowing into the hall, and somewhere upstairs a floorboard creaked. I stood still and listened. Then I heard it again, slow and heavy. Somebody was walking around in my room. I picked up the only thing I could find, an umbrella, and put my foot on the first step.
Skriv en anmeldelse av en film, en bok eller et spill. Ikke røp slutten. | 60 | Jeg har fortalt kort hva det handler om ; Jeg har sagt hva jeg likte og ikke likte ; Jeg har gitt en anbefaling ; Jeg har ikke røpet slutten | The book is about a girl who finds a map in her grandfather's attic. She and her brother follow it, and soon they are in more trouble than they had planned. I liked the characters because they feel like real people. They argue, they make mistakes and they are funny. The middle part was a bit too long, but the last chapters were so exciting that I forgot my dinner. I recommend it to anyone who likes mysteries.`);
const BEDRE = ombank(`The dog was very big. | The dog was enormous. | The dog was big big. | The dog were very big. || Ett presist ord er sterkere enn <very> + et vanlig ord.
I was very tired. | I was exhausted. | I was very very tired. | I was tiring. || <Exhausted> = helt utslitt.
The soup was very good. | The soup was delicious. | The soup was good good. | The soup was well. || <Delicious> brukes om mat.
He said that he was angry. | "I'm furious!" he shouted. | He said angry. | He was saying angrily that. || Å vise med replikk og et presist verb gjør teksten levende.
She walked quietly into the room. | She tiptoed into the room. | She walked quiet into the room. | She went walking quietly. || Et presist verb kan erstatte verb + adverb.
We went to the beach. We swam. We ate ice cream. | We went to the beach, where we swam and ate ice cream. | We went to the beach we swam we ate ice cream. | We went, we swam, we ate. || Bind korte setninger sammen når de hører til samme bilde.
It was cold. | My breath turned to smoke in the air. | It was cold and it was cold. | It was a cold. || Vis det leseren kan se, i stedet for bare å si det.
There were many nice things in the shop. | The shop was full of old clocks, silver spoons and dusty lamps. | There were many many things. | The things was nice in the shop. || Eksempler gir leseren et bilde. <Things> og <nice> sier lite.
I was nervous. | My hands were shaking, and I couldn't find the right key. | I was so so nervous. | I had nervous. || Vis følelsen med det kroppen gjør.
The man was old. | The man had white hair and hands like an old map. | The man was old and old. | The man had many age. || En detalj sier mer enn et adjektiv.`);
const BEDQ = OM(BEDRE, { velg: ["Hvilken versjon er best i en fortelling?", ""], bygg: ["Bygg en bedre setning enn denne.", ""], skriv: ["", ""] }, "Hvilken får deg til å se det for deg?");
const RETT8 = bank(`Yesterday I [went|go|gone] to the cinema with my cousin. | tid
We [bought|buy|buyed] popcorn before the film started. | tid
The film [was|were|be] about a lost dog. | sv
My cousin [cried|cry|cryed] at the end. | tid
I think [it's|its|it] the best film this year. | its
He [doesn't|don't|not] like loud music. | sv
There [were|was|is] many people outside. | sv
She is [my best friend|the my best friend|my friend best] because she is funny. | ord
I am good [at|in|on] drawing. | prep
We have been friends [since|for|from] second grade. | prep
I look forward to [seeing|see|saw] you. | ing
I am interested [in|for|of] space. | prep
When I was little, I [wanted|want|wants] to be an astronaut. | tid
My grandparents [live|lives|is living] on a farm. | sv
It was the [funniest|most funny|funnier] thing I had ever seen. | ord
Last year we [moved|move|have moved] to a new flat. | tid
Everybody in my class [has|have|are having] a phone. | sv
I [agree|am agree|agrees] with you. | sv`, { tid: "Fortell i samme tid hele veien. Er det over, står verbet i fortid.", its: "<It's> er kort for <it is>.", sv: "Subjekt og verb må passe sammen.", ord: "Dette er den vanlige ordstillingen og formen på engelsk.", prep: "Lær preposisjonen sammen med ordet: <good at, interested in, since second grade>.", ing: "Etter <look forward to> kommer <-ing>." }, "Les setningen høyt. Hvor stopper du opp?");
ferd({ id: "e8-skrive", kap: "Skrive", navn: "Writing workshop", ikon: "Abc", om: "Skriv egne tekster, og gjør dem bedre.", lang: true, uprovd: true, per: 6,
  forklar: () => [
    { t: "Ingen skriver perfekt på første forsøk. Skriv først, rett etterpå.", f: bokser([["1. Ideer", "Skriv stikkord på norsk eller engelsk.", "bla"], ["2. Utkast", "Skriv fort. Ikke stopp ved hvert ord.", "oransje"], ["3. Bedre", "Les høyt. Bytt ut kjedelige ord.", "gronn"], ["4. Rett", "Verbtid, -s på verbet, store bokstaver.", "lilla"]]) },
    { t: "**Vis det**, ikke bare si det. Da ser leseren det for seg.", f: feilrett([["I was nervous.", "My hands were shaking, and I couldn't find the right key."]]) },
    { t: "Presise ord er sterkere enn <very>.", f: tab([["<very …>", "Ett ord"], ["<very big>", "<enormous>"], ["<very tired>", "<exhausted>"], ["<very good>", "<excellent>"], ["<very small>", "<tiny>"]]) },
    { t: "Når du retter, let etter **én type feil om gangen**. Først alle verbene, så store bokstaver, så komma." }
  ], oppgave: grader([[FRI8, BEDQ.velg, B.finn(RETT8), B.velg(RETT8)], [FRI8, BEDQ.velg, B.finn(RETT8), B.flere(RETT8)], [FRI8, BEDQ.velg, BEDQ.bygg, B.finn(RETT8), B.rett(RETT8)], [FRI8, BEDQ.velg, B.rett(RETT8), B.flere(RETT8), BEDQ.bygg], [FRI8, B.rett(RETT8), BEDQ.velg, B.flere(RETT8), BEDQ.bygg]]) });

/* ============================================================ ENGELSK I VERDEN ============================================================ */
const LAND = PAR(parbank(`Ireland = Dublin || Republikken Irland er et eget land, ikke en del av Storbritannia.
Scotland = Edinburgh || Skottland er en del av Storbritannia. Den største byen er Glasgow.
Wales = Cardiff || I Wales snakkes både walisisk og engelsk.
Northern Ireland = Belfast || Nord-Irland er en del av Storbritannia.
England = London || London er også hovedstad i hele Storbritannia.
the USA = Washington, D.C. || Mange tror New York, men hovedstaden er Washington, D.C.
Canada = Ottawa || Ikke Toronto, som er den største byen.
Australia = Canberra || Ikke Sydney, som er den største byen.
New Zealand = Wellington || Auckland er den største byen.
India = New Delhi || I India brukes engelsk sammen med hindi og mange andre språk.
Jamaica = Kingston || De fleste på Jamaica snakker også jamaicansk patois.
Kenya = Nairobi || Swahili og engelsk er offisielle språk.
Nigeria = Abuja || Ikke Lagos, som er den største byen.
Ghana = Accra || Engelsk er offisielt språk ved siden av mange ghanesiske språk.
Malta = Valletta || Maltesisk og engelsk er offisielle språk.`), { par: ["Koble landet til hovedstaden.", ""], a: ["Hvilket land har denne hovedstaden?", ""], b: ["Hva er hovedstaden?", ""] }, "Hovedstaden er ikke alltid den største byen.");
const VFAKTA = PAR(parbank(`Diwali = the festival of lights, celebrated by Hindus and others || Feires i India og av indiske familier over hele verden.
Thanksgiving in the USA = a family dinner on the fourth Thursday in November || I Canada feires <Thanksgiving> i oktober.
Bonfire Night = fireworks and fires on 5 November in Britain || Til minne om kruttkomplottet i 1605.
St Patrick's Day = 17 March, celebrated in Ireland and by Irish people abroad || Mange kler seg i grønt.
Anzac Day = 25 April, when Australia and New Zealand remember their soldiers || Datoen er landgangen på Gallipoli i 1915.
the haka = a Māori ceremonial dance with rhythm and shouting || Utføres i seremonier, og før rugbykampene til New Zealand.
cricket = a bat-and-ball game that is hugely popular in India || Spilles også mye i England, Australia og Karibia.
hurling = a very old Irish sport with sticks and a small ball || Spilles nesten bare i Irland og av irer i utlandet.
reggae = music that comes from Jamaica || Ble kjent over hele verden på 1970-tallet.
a kilt = a pleated skirt worn at weddings and festivals in Scotland || Rutemønsteret kalles <tartan>.
Independence Day in the USA = 4 July, with parades and fireworks || Til minne om uavhengighetserklæringen i 1776.
Hogmanay = the Scottish New Year celebration || Mange synger <Auld Lang Syne>.
an eisteddfod = a Welsh festival of music and poetry || Der konkurrerer man på walisisk.
the Outback = the dry, thinly populated inland of Australia || Noen barn der får undervisning på nett fordi skolen er så langt unna.`), { par: ["Koble ordet til riktig beskrivelse.", ""], a: ["Hva beskrives her?", ""], b: ["Hva er dette?", ""] });
const VSPM = spm(`N Hvilke fire land utgjør Storbritannia (<the United Kingdom>)? | England, Skottland, Wales og Nord-Irland | England, Skottland, Wales og hele Irland | England, Irland, Island og Wales | Bare England || Republikken Irland er et eget land.
N Hva er <Great Britain>? | Øya med England, Skottland og Wales | Hele Storbritannia med Nord-Irland | Et annet navn på London | England og Irland || <Great Britain> er øya. <The United Kingdom> har også med Nord-Irland. På norsk kaller vi ofte hele landet Storbritannia.
N Hvorfor er engelsk et av språkene i India? | India var lenge under britisk styre | India ligger nær England | Inderne valgte det i 1990 | Inderne har aldri hatt egne språk || Britene styrte India fram til 1947. India har hundrevis av egne språk, og 22 av dem er nevnt i grunnloven.
N Hvor mange stater er det i USA? | 50 | 13 | 25 | 100 || Femti stater. De tretten stripene i flagget står for de første koloniene.
N Hvilket språk i tillegg til engelsk er offisielt i hele Canada? | Fransk | Spansk | Tysk | Portugisisk || De fleste fransktalende bor i provinsen Quebec.
N Hvorfor er det sommer i Australia i desember? | Landet ligger på den sørlige halvkule | Landet ligger ved ekvator | Der er det alltid sommer | De bruker en annen kalender enn oss || Når den sørlige halvkulen heller mot sola, er det sommer der og vinter her.
f Hvilke land har engelsk som et offisielt språk? | Ireland ; Kenya ; Jamaica | Brazil ; Japan ; Sweden || Mange land i Afrika, Asia og Karibia har engelsk ved siden av andre språk.
f I hvilke av disse landene snakker de fleste engelsk som første språk? | Australia ; New Zealand ; the USA | India ; Nigeria ; Kenya || I India, Nigeria og Kenya er engelsk viktig, men de fleste har et annet morsmål.
B Du skal hilse på en familie i Skottland. Hvilken setning er **ikke** lur? | So, you're from England! | It's lovely to be here in Scotland. | Could you tell me about this area? || Mange skotter, walisere og nordirer reagerer på å bli kalt engelske. <British> eller <Scottish> er riktig.
N Hva er typisk for en vanlig britisk skoledag? | Mange bruker skoleuniform | Alle får fri på fredager | Skolen begynner klokka elleve | Elevene bor på skolen || Skoleuniform er vanlig i Storbritannia, Irland, Australia og mange andre land. Bare noen få går på internatskole.
f I hvilke av disse landene kjører man på **venstre** side av veien? | India ; Kenya ; Jamaica | Canada ; Nigeria ; the USA || Britene tok med seg venstrekjøringen til mange av koloniene. Nigeria byttet til høyre side i 1972, for i nabolandene kjørte de på den siden.
N Hvorfor finnes det så mange dialekter av engelsk? | Språket har utviklet seg på hvert sitt sted og blandet seg med andre språk | Folk lærer ikke ordentlig engelsk | De vil være uenige | Alle skriver det forskjellig || Alle språk forandrer seg. Ingen variant er mer «ekte» enn en annen.
N En nordmann sier: «Alle amerikanere er slik.» Hva er problemet? | Det er en stereotypi om mer enn 330 millioner mennesker | Setningen mangler verb | USA har få innbyggere | Det er alltid riktig || Folk i samme land er like ulike som folk i Norge. Spør heller den du møter.
B Hvilken setning unngår en stereotypi? | Some people in Australia live far from the coast, but most live in cities. | All Australians surf. | Australians have kangaroos in the garden. || Ordene <some> og <most> gjør setningen mer nøyaktig.
N Stemmer dette? <Around half of the world's countries use English as an official language.> | Nei, det er færre | Ja, omtrent halvparten | Ja, enda flere || Det er om lag seksti land, altså rundt en tredel av verdens nesten to hundre land.
N Hva slags språk er walisisk (<Welsh>)? | Et keltisk språk, i slekt med irsk | En dialekt av engelsk | Et nordisk språk som kom med vikingene | Et romansk språk, i slekt med fransk || Walisisk er et eget språk, og er i slekt med irsk og skotsk-gælisk.`);
const VTEKST = tekster(`# Three Postcards
**Dublin, 17 March.** Dear Gran! The whole city is green today. It's St Patrick's Day, and we stood in the rain for two hours to watch the parade. A man on stilts waved to me. The street signs here are in two languages, so now I know a word of Irish: *sráid*. It means "street". Love, Thea

**Sydney, 25 December.** Hi Jonas! Merry Christmas! It's 31 degrees, and we had lunch on the beach. Dad fell asleep in the sun, so now he's as red as Father Christmas. Tomorrow we're going to watch the start of a big boat race to Tasmania. See you in January! Oda

**Cape Town, 2 August.** Hello, everybody! It's winter here, so I need my warm jacket in the evening. South Africa has twelve official languages, and our guide speaks five of them. Yesterday we saw penguins on a beach. Real ones! Greetings from Elias
? In which city did Thea watch a parade? | Dublin | Sydney | Cape Town | Edinburgh || Det første kortet er sendt fra Dublin: <to watch the parade>.
? What did Elias see on a beach? | penguins | a boat race | a parade | a whale || <We saw penguins on a beach.>
? What is special about the street signs in Dublin? | They are in two languages. | They are green. | They are very old. | There are only a few of them. || <The street signs here are in two languages>: irsk og engelsk.
? What happened to Oda's father? | He got sunburnt. | He dressed up as Father Christmas. | He was angry. | He missed the boat. || Han sovnet i sola, og nå er han rød som julenissen.
? Why does Elias need a warm jacket in August? | It is winter in South Africa then. | He is ill. | He is on a boat. | He is on his way home. || Sør-Afrika ligger på den sørlige halvkulen, så der er det vinter når det er sommer i Norge.
? How many of the official languages does the guide in Cape Town **not** speak? | seven | five | twelve | two || Tolv språk, og guiden snakker fem av dem: 12 − 5 = 7.
S Thea, Oda and Elias go to the same school. | No info || Kortene er sendt til en bestemor, en venn og en gruppe. Hvor de tre går på skole, står det ingenting om.
# Three Mornings
**Aroha, 14, Rotorua, New Zealand.** I start the day with my grandmother. She speaks *te reo Māori* to me, and I answer as well as I can. At school we begin with a song. In December it's hot, and we have our long holiday, so Christmas means the beach.

**Kwame, 13, Accra, Ghana.** I speak Twi at home, English at school and a mixture with my friends. Everybody wears a uniform, and we sweep the yard before the first lesson. Football is everything. If we have no goal, we use two shoes.

**Maisie, 14, Shetland, Scotland.** In January it's still dark when I walk to the bus. At the end of the month we have a big fire festival called Up Helly Aa, and hundreds of people dress up as Vikings. They carry torches through the streets and burn a wooden ship. My brother says we are more Viking than you are.
? Who has a long holiday in December? | Aroha | Kwame | Maisie | none of them || På New Zealand er det sommer i desember.
? How many languages does Kwame mention? | two and a mixture | one | four | none || Twi hjemme, engelsk på skolen og en blanding med vennene.
? What do people burn at Up Helly Aa? | a wooden ship | two shoes | a uniform | a house || <They carry torches … and burn a wooden ship.>
S Aroha speaks perfect Māori. | False || Hun svarer <as well as I can>, altså så godt hun klarer.
? Why does Maisie's brother mention Vikings? | Shetland once belonged to Norway. | They are watching a film about Vikings. | He wants to go to Ghana. | They live in Oslo. || Shetland var norsk fram til 1400-tallet, og det norrøne merkes ennå i navn og skikker.
? What do all three texts have in common? | They show how English lives side by side with other traditions. | They are about winter. | They are about religion. | They say that school is boring. || Māori, twi og minnene om vikingtiden lever sammen med engelsk.
# Lunch Around the World
What do people eat at school?

In **Mumbai**, India, some pupils bring a *tiffin*: a round metal box with several layers. There may be rice on the bottom, lentils in the middle and vegetables on top.

In **Kingston**, Jamaica, many buy a *patty*, a hot, yellow pastry filled with spicy beef, chicken or vegetables.

In **Leeds**, England, you can choose between a hot meal in the canteen and a packed lunch from home. A typical packed lunch is a sandwich, a packet of crisps and an apple.

In **Texas**, USA, pupils stand in line with a tray. The menu changes every day, and on some days there are tacos, because many families there have roots in Mexico.

And in Norway? Many foreigners are surprised when they see our *matpakke*. "Is that it?" asked an exchange student from Texas. "Just bread?" After a year she went home with a roll of greaseproof paper in her bag.
? What is a tiffin? | a lunch box | a kind of rice | a school | a pastry || <A round metal box with several layers.>
? Which lunch is a hot pastry? | the patty | the tiffin | the packed lunch | the taco || <A hot, yellow pastry>.
O crisps | potetgull | knekkebrød | skorper | kjeks || I USA heter det <chips>. På britisk engelsk er <chips> pommes frites.
? Why are tacos common in Texas? | Many families there come from Mexico. | They are the cheapest food in the canteen. | They are easy to carry. | The teachers like them. || <Many families there have roots in Mexico.>
? What did the exchange student think at first? | that the Norwegian lunch was very simple | that it was too expensive | that it was delicious | that it was strange to eat at school || <"Is that it?"> betyr «Er det alt?».
? What does the greaseproof paper tell us? | She had learned to like the Norwegian packed lunch. | She had forgotten her lunch. | She wanted to paint. | She had been cold. || Hun tok med matpapir hjem, så hun ville nok lage matpakke selv.
# A School Without Walls
Imagine that your nearest classmate lives 140 kilometres away.

For some children in the middle of Australia, this is everyday life. They live on *cattle stations*. A station here has nothing to do with trains. It is an enormous farm, and the closest town may be a five-hour drive away. When it rains, the road can disappear.

So in the morning, they walk from the kitchen to a desk at home, put on a headset and say hello to their class.

The first *School of the Air* started in Alice Springs in 1951. Back then, the pupils sat by a radio. Today the lessons come through the internet, and the pupils talk to their teacher for about an hour a day. They do the rest of the work at home, often with a parent beside them.

A few times a year, the whole class meets in town for a week. The first day can be strange. You know everybody's voice, but you have no idea how tall they are.
? What is a cattle station in Australia? | a very big farm | a place for trains | a radio station | a school || <It is an enormous farm.>
? How did the pupils take part in the lessons at first? | by radio | by letter | by train | by telephone || <Back then, the pupils sat by a radio.>
S The pupils never meet the rest of the class. | False || De møtes i byen en uke noen ganger i året.
O everyday life | hverdag | ferie | fritid | natt || <Everyday> skrives i ett ord når det beskriver noe vanlig.
? Why can't these children go to an ordinary school every day? | The distances are too great. | Their parents don't like schools. | There are no teachers in Australia. | They have to look after the trains. || Nærmeste by kan være fem timer unna med bil.
? How has the school changed since 1951? | The internet has taken the place of the radio. | The pupils have stopped doing their work at home. | All the pupils have moved to town. | There are no teachers any more. || <Back then> og <today> viser at to tider blir sammenlignet.
? Why can the first day in town be strange? | The children know each other well, but have hardly ever stood in the same room. | Nobody is allowed to speak. | The teacher has a new voice. | Everybody is too tall for the classroom. || Når man bare har møttes på nett, kjenner man stemmene, men ikke hvor høye de andre er.
# How You Dey?
If you walk through a market in Lagos, Nigeria, you may hear somebody call: "How you dey?" It means "How are you?" A good answer is "I dey fine".

This is Nigerian Pidgin. Many of the words come from English, but the grammar is different. There are also words from Nigerian languages and from Portuguese. *Sabi*, for example, means "know" and comes from Portuguese.

Nigeria has hundreds of languages. English is the official one, and pupils use it at school. But when a taxi driver and a passenger have different mother tongues, Pidgin is often what they share. Tens of millions of people speak it.

Not everybody is happy about that. Some parents and teachers call it "broken English" and worry that pupils will mix the two in an exam. Linguists disagree. Pidgin isn't English with mistakes, they say. It has its own rules, and you can break them.

In 2017, the BBC started a news service in Pidgin. You can hear it in songs, in comedy and on the radio. It still isn't an official language. But for something that is "broken", it works remarkably well.
? What does "How you dey?" mean? | How are you? | Where are you going? | What is your name? | How old are you? || <It means "How are you?">
? What is the official language of Nigeria? | English | Pidgin | Portuguese | French || <English is the official one.>
S Nigerian Pidgin has its own grammar. | True || <The grammar is different>, og <it has its own rules>.
? When is Pidgin especially useful? | when people have different mother tongues | when pupils write an important exam at school | when people travel to Portugal | when somebody reads a law || Eksempelet i teksten er en sjåfør og en passasjer med ulike morsmål.
O share | har felles | deler ut | kjøper | glemmer || <Share> kan bety å dele noe ut, men her er det noe de har sammen.
? Why do some parents and teachers dislike Pidgin? | They are afraid that it will influence the pupils' English. | They think it is too difficult. | They want pupils to learn Portuguese. | They have never heard it. || <They worry that pupils will mix the two in an exam.>
? What does the writer mean by the last sentence? | "Broken" is the wrong word for a language so many people use. | Pidgin should be repaired. | The BBC made a mistake. | Pidgin is only a joke. || Forfatteren setter <broken> i anførselstegn og viser at språket virker godt.`);
const vtekst = (r, n) => { const x = r.av(vindu(VTEKST, n, 4)); return { passasje: { tittel: x.tittel, tekst: x.x, ...EN }, deler: velgSp(r, x.q, n, 3) }; };
ferd({ id: "e8-verden", kap: "Engelsk i verden", navn: "The English-speaking world", ikon: "World", om: "Land, hovedsteder, høytider og hverdagsliv.",
  forklar: () => [
    { t: "Engelsk er offisielt språk i rundt seksti land. I noen er det morsmålet til de fleste, i andre er det et felles språk mellom mange.", f: spalter([["Morsmål for de fleste", "bla", ["<Ireland>", "<Australia>", "<the USA>"]], ["Felles språk", "gronn", ["<India>", "<Nigeria>", "<Kenya>"]]]) },
    { t: "**UK**, **Great Britain** og **England** er tre forskjellige ting.", f: bokser([["England", "Ett av landene", "bla"], ["Great Britain", "Øya: <England, Scotland, Wales>", "oransje"], ["the United Kingdom (UK)", "<Great Britain> og <Northern Ireland>", "gronn"]]) },
    { t: "Hovedstaden er ikke alltid den største byen.", f: tab([["Land", "Hovedstad", "Største by"], ["<Australia>", "<Canberra>", "<Sydney>"], ["<Canada>", "<Ottawa>", "<Toronto>"], ["<New Zealand>", "<Wellington>", "<Auckland>"], ["<Nigeria>", "<Abuja>", "<Lagos>"]]) },
    { t: "Pass deg for stereotypier. Bruk ord som <some, many> og <most> i stedet for <all>.", f: feilrett([["All Australians surf.", "Many Australians live near the coast, and some of them surf."]]) }
  ], oppgave: grader([[LAND.par(3), LAND.b, VFAKTA.par(3), av(VSPM), vtekst], [LAND.par(4), LAND.a, VFAKTA.par(4), VFAKTA.b, av(VSPM), vtekst], [LAND.b, VFAKTA.par(4), VFAKTA.a, av(VSPM), vtekst], [LAND.par(5), VFAKTA.par(5), av(VSPM), VFAKTA.a, vtekst], [LAND.par(6), VFAKTA.par(6), av(VSPM), av(VSPM), vtekst]]), unike: 20 });

// Norrønt og norsk kan forveksles (<fjord> er også norrønt), så de to får aldri stå i samme oppgave
const NORR = /^(Old Norse|egg|window|knife|sky|husband)$/, NORSK = /^(Norwegian|fjord|ski|slalom)$/;
const utenBegge = f => (r, n) => { for (;;) { const o = f(r, n), l = (o.par ? o.par.flat() : [o.svar, ...o.feil]).map(x => String(x).replace(/^\{en:|\}$/g, "").replace(/^<|>$/g, "")); if (!(l.some(x => NORR.test(x)) && l.some(x => NORSK.test(x)))) return o; } };
const REISE0 = PAR(parbank(`egg = Old Norse || Kom til England med vikingene.
window = Old Norse || Av norrønt «vindauga», «vindøye».
knife = Old Norse || Norrønt «knífr». K-en ble uttalt før.
sky = Old Norse || Norrønt «ský» betydde sky.
husband = Old Norse || Norrønt «húsbóndi», husbonde.
fjord = Norwegian || Lånt fra norsk i nyere tid.
ski = Norwegian || Lånt fra norsk. Norrønt «skíð» var et kløyvd trestykke.
slalom = Norwegian || Fra morgedalsdialekten: «sla» (skrånende) + «låm» (spor).
restaurant = French || Mange matord kommer fra fransk.
buffet = French || Uttales med stum t, som på fransk.
kindergarten = German || Ordrett «barnehage».
pizza = Italian || Mange mat- og musikkord kommer fra italiensk.
piano = Italian || Kort for <pianoforte>, «svak-sterk».
karaoke = Japanese || Ordrett «tomt orkester».
pyjamas = Hindi || Kom til engelsk via India, opprinnelig fra persisk.
shampoo = Hindi || Fra et ord som betyr å massere.
algebra = Arabic || Fra tittelen på en matematikkbok fra 800-tallet.
tomato = Nahuatl (Mexico) || Av «tomatl», aztekernes språk.`), { par: ["Hvilket språk kommer ordet fra? Koble.", ""], a: ["Hvilket engelsk ord kommer fra dette språket?", ""], b: ["Hvor kommer dette engelske ordet fra?", ""] }, "Hvor kommer tingen fra? Ordet følger ofte med.");
const REISE = { par: k => utenBegge(REISE0.par(k)), a: utenBegge(REISE0.a), b: utenBegge(REISE0.b) };
const SLEKT = L(`father|far|Vater
mother|mor|Mutter
water|vann|Wasser
house|hus|Haus
winter|vinter|Winter
green|grønn|grün
book|bok|Buch
finger|finger|Finger
bread|brød|Brot
night|natt|Nacht
apple|eple|Apfel
stone|stein|Stein
drink|drikke|trinken
milk|melk|Milch
moon|måne|Mond
ship|skip|Schiff
heart|hjerte|Herz
seven|sju|sieben
hundred|hundre|hundert
daughter|datter|Tochter`).map(x => x.split("|"));
const slektPar = k => (r, n) => { const l = r.trekk(vindu(SLEKT, n, 14), k), tysk = n > 2 && r.sjanse(.6); return PA(tysk ? "Koble det engelske ordet til det tyske." : "Koble det engelske ordet til det norske.", l.map(x => [`<${x[0]}>`, tysk ? x[2] : x[1]]), l.map(x => ({ t: `<${x[0]}> – ${x[1]} – ${x[2]} (tysk)` })), { hint: "Si ordene høyt. Se på den første bokstaven og på vokalene." }); };
const LANN = PAR(parbank(`tøff = tough || Vi skriver ordet etter norsk uttale.
jobb = job || Dobbel b på norsk, én på engelsk.
streik = strike || Et ord fra arbeidslivet på 1800-tallet.
kjeks = cakes || «Kjeks» kommer av flertallsformen <cakes>.
drops = drops || Lånt i flertall, men brukes som entall på norsk.
klovn = clown || Skrevet på norsk måte.
trøbbel = trouble || Skrevet slik det uttales.
teip = tape || Skrevet etter norsk uttale.
kul = cool || Uttalen er omtrent den samme.
sørvis = service || Kan også skrives «service» på norsk.
fotball = football || Oversatt ledd for ledd.
helg og ukeslutt = weekend || Her har norsk beholdt egne ord.
nettbrett = tablet || Et norsk avløserord.
e-post = email || Et norsk avløserord.
nettleser = browser || Et norsk avløserord.
strømming = streaming || Oversatt til norsk.`), { par: ["Koble det norske ordet til det engelske.", ""], a: ["Hvilket norsk ord hører til dette engelske?", ""], b: ["Hvilket engelsk ord hører til dette norske?", ""] }, "Si det engelske ordet høyt. Likner det?", "a");
const ROSPM = spm(`N Hvorfor har engelsk så mange norrøne ord? | Vikinger slo seg ned i England | Engelskmenn dro på ferie i Norge | De kom med fjernsynet | Ordene er like ved en tilfeldighet || Fra slutten av 700-tallet kom vikinger til England, og mange ble boende.
N Hvorfor kommer mange engelske ord om mat og lov fra fransk? | Normannerne erobret England i 1066 | Fransk er lettere | Franskmenn var de første som laget mat og lover | England var en del av Spania || Etter 1066 snakket kongen og overklassen fransk i flere hundre år.
N Ukedagen <Thursday> har samme opphav som «torsdag». Hvem er dagen oppkalt etter? | Guden Tor | En konge | Måneden | Torden i Bibelen || <Thursday> var <Thor's day>, eller <Thunor> på gammelengelsk.
N Hvilket ord er lånt **fra** norsk **til** engelsk? | slalom | weekend | snacks | hobby || <Ski, slalom, fjord> og <krill> er norske ord på reise.
B Hvilket råd er lurt når du møter et ukjent engelsk ord? | See if it looks like a Norwegian word, and check that it fits. | Skip the whole text. | If it looks like a Norwegian word, it always means the same. || Slektskapet hjelper ofte, men pass på falske venner.
N Når trenger du **engelsk** i Norge? Velg det beste svaret. | I mange jobber, studier, spill og møter med folk fra andre land | Bare i engelsktimen | Aldri | Bare på flyplassen || Engelsk er felles språk når folk ikke deler morsmål.
N Hva mener folk med at engelsk er et <lingua franca>? | Et språk folk bruker når de ikke har samme morsmål | Et hemmelig språk | Et språk som først ble snakket av folk i Frankrike | Det vanskeligste språket || En norsk og en japansk forsker snakker ofte engelsk sammen, selv om ingen av dem har det som morsmål.
f Hvilke setninger viser en ulempe ved at engelsk brukes mye i Norge? | Some words in Norwegian may disappear. ; People with little English can be left out. | We can talk to tourists. ; We can read more books. || Det finnes både fordeler og ulemper. Å se begge deler er å reflektere.
N Hva skjer ofte når norsk låner et engelsk verb, som <google>? | Det får norsk bøyning: «googlet» | Det beholder <-ing> | Det skrives bakfra | Det blir et substantiv || Lånte ord får norsk grammatikk: «å game», «gamet».
N Hva er likt i engelsk og norsk grammatikk? | Begge har uregelmessige verb, som <drank> og «drakk» | Begge har <do> i spørsmål | Begge bøyer verbet etter person, som <I am> og <he is> | Begge har <-ing> || Mange av de gamle, vanlige verbene skifter vokal i begge språk.
N Hva er **ulikt** i engelsk og norsk grammatikk? | Bestemt form: «huset» er <the house> | Begge har entall og flertall | Begge har egne former for fortid av verbene | Begge har adjektiv || Norsk setter artikkelen bakpå, engelsk har et eget ord foran.`);
ferd({ id: "e8-ordreise", kap: "Engelsk i verden", navn: "Words that travel", ikon: "↔", om: "Slektskap og lån mellom engelsk, norsk og andre språk.",
  forklar: () => [
    { t: "Engelsk, norsk og tysk er **i slekt**. For lenge siden var de ett språk.", f: tab([["English", "Norsk", "Deutsch"], ["<house>", "hus", "Haus"], ["<winter>", "vinter", "Winter"], ["<bread>", "brød", "Brot"]]) },
    { t: "Vikingene tok med seg ord til England. Mange av dem brukes hver dag, uten at noen tenker over det.", f: linjer([[["vindauga", "oransje", "norrønt"], "→", ["window", "bla", "engelsk"]], [["knífr", "oransje"], "→", ["knife", "bla"]], [["húsbóndi", "oransje"], "→", ["husband", "bla"]]]) },
    { t: "Nå går trafikken mest den andre veien. Noen lånord får norsk skrivemåte.", f: linjer([[["tough", "bla"], "→ tøff"], [["cakes", "bla"], "→ kjeks"], [["tape", "bla"], "→ teip"]]) },
    { t: "Slik bruker du dette: Møter du et ukjent ord, spør deg om det likner på noe du kan. Sjekk så at det passer i setningen." }
  ], oppgave: grader([[slektPar(4), LANN.par(4), REISE.par(3), LANN.b], [slektPar(5), LANN.par(4), REISE.par(3), LANN.a, av(ROSPM)], [slektPar(5), REISE.b, REISE.par(4), av(ROSPM), LANN.a], [REISE.par(4), REISE.b, av(ROSPM), slektPar(6), LANN.par(5)], [REISE.par(5), REISE.b, av(ROSPM), av(ROSPM), slektPar(6)]]) });

/* ============================================================ KULTUR ============================================================ */
const SJ8 = PAR(parbank(`comedy = a film that makes people laugh || Komedie.
thriller = an exciting story full of suspense || Spenningsfilm.
documentary = a film about real people and events || Dokumentar.
science fiction = a story about the future, space or new technology || Ofte kortet ned til <sci-fi>.
lyrics = the words of a song || Sangtekst. Alltid med -s.
chorus = the part of a song that is repeated || Refreng.
verse = a part of a song between the choruses || Vers.
soundtrack = the music in a film or a game || Filmmusikk.
sequel = a film or book that continues an earlier story || Oppfølger.
cast = all the actors in a film or play || Rollelisten.
director = the person who decides how a film is made || Regissør.
subtitles = words at the bottom of the screen || Undertekster.
plot twist = a surprise that changes the story || En uventet vending.
trailer = a short film that advertises a longer one || I USA også en campingvogn.
novel = a long story in a book || Roman. <A short story> er en novelle.
stand-up = one person telling jokes on a stage || Standup.
musical = a play or film with songs and dance || Musikal.
sculpture = art made of stone, metal or wood || Skulptur.`), { par: ["Koble ordet til riktig forklaring.", ""], a: ["Hvilket ord passer?", ""], b: ["Hva betyr dette?", ""] });
const OPP8 = tekster(`# Film Night
Four friends, one sofa and one screen. What could go wrong?

Ella wants a comedy. She has had a terrible week, and she needs to laugh.

Idris wants a horror film. "They aren't dangerous," he says. "It's only music and bad light."

Kaja prefers documentaries. Last time, she chose one about mushrooms. It lasted for two hours, and the others still talk about it. Not in a good way.

Max says that he doesn't mind. So far, he has said no to three comedies, two thrillers and a musical.

After forty minutes the pizza is cold, and nobody has pressed "play". Then Ella gets an idea. Everybody writes a title on a piece of paper, and her little brother pulls one out of a hat.

He unfolds it and reads slowly: "*Mushrooms 2: Under the Ground*."

Everybody looks at Kaja.
? What kind of film does Ella want to see? | a funny one | a scary one | a sad one | a true one || <Ella wants a comedy>, for hun trenger å le.
? How do they choose a film in the end? | They pull a title out of a hat. | They ask Ella's parents to choose. | They let Max decide. | They watch all of them. || Alle skriver en tittel, og lillebroren trekker én.
? What are horror films made of, according to Idris? | music and bad light | monsters and blood | real danger | good stories || <It's only music and bad light.>
? What did the others think of the first mushroom film? | They didn't like it. | They loved it. | They have never seen it. | They thought it was too short. || <Not in a good way> viser at de ikke likte den.
S It is true that Max doesn't mind what they watch. | False || Han **sier** det, men han har sagt nei til seks filmer.
? Who probably wrote the title that was pulled out of the hat? | Kaja | Ella | Idris | the little brother || Hun liker dokumentarer, og alle ser på henne.
? Why is the ending funny? | They must see more of what they wanted to avoid. | The little brother can't read. | The hat is too small. | Idris is afraid of mushrooms. || De ville slippe sopp, og så får de en film til om det samme.
# Review: The Long Way Down (film)
Two sisters who haven't spoken for three years have to drive their grandfather's old truck from Cardiff to the north of Scotland. That's the whole plot, and it's more than enough.

The two actors are excellent. You believe every quarrel, and the scene with the sheep made the whole cinema laugh. The music, mostly Welsh folk songs with electric guitar, fits perfectly.

Still, the film is half an hour too long. In the middle, the truck breaks down three times, and by the third time I wanted to get out and walk.

But don't leave early. The last ten minutes are quiet, and almost nothing is said. I heard several people looking for their tissues.

**4 out of 5**
? What is the film about? | two sisters on a long drive | a grandfather who sells his truck | a band from Wales | a farm in Scotland || Første avsnitt forteller handlingen.
? What does the reviewer dislike? | the length of the film | the music | the actors | the ending || <The film is half an hour too long.>
? Which part made people laugh? | the scene with the sheep | the third time the truck broke down | the last ten minutes | the songs || <The scene with the sheep made the whole cinema laugh.>
M Which sentence is a joke by the reviewer? | The two actors are excellent. / By the third time I wanted to get out and walk. / The music fits perfectly. | 1 || Publikum sitter jo ikke i bilen. Det er en morsom måte å si at filmen er for lang på.
? Why were people looking for their tissues? | The ending was sad or touching. | Many people had caught a cold. | The cinema was dirty. | The popcorn was salty. || Folk gråt litt. Anmelderen sier det ikke rett ut.
? What does the reviewer recommend? | See it, and stay until the end. | Wait until it is shorter. | Don't see it. | Only watch the beginning. || Fire av fem, og <don't leave early>.
# Game On
My little brother learned English from a farm. Not a real one. It was in a game, and the chickens had names like Sir Clucksalot.

He was seven and couldn't read very well, not even in Norwegian. But he wanted a tractor, and to get a tractor he had to understand the shopkeeper. So he asked me. "What's *harvest*? What's *barn*? What's *you can't afford that*?" After a month he had stopped asking.

Some people say that gaming makes you stupid. Our English teacher disagrees. She once made a list of all the words the class had learned from games. There were 214 of them. A few were useless unless you meet a dragon, but most of them were not: *shield, repair, trade, quest, ally, inventory*.

Of course, a game can't teach you everything. My brother can talk about crops for an hour, but when a tourist asked him the way to the station, he went completely quiet.

Then he said, very slowly: "Do you have a map in your inventory?"
? How did the brother learn English? | from a game | on a farm | from a tourist | from his teacher || <It was in a game.>
? Why did he need to understand the shopkeeper? | to get a tractor | to sell the chickens | to find the station | to win a prize || <To get a tractor he had to understand the shopkeeper.>
? How many words were on the teacher's list? | 214 | 7 | 60 | 1000 || <There were 214 of them.>
O harvest | høste inn, avling | kjøre | bygge | plante || Det bonden gjør om høsten.
? What is the writer's opinion about gaming? | It can teach you a lot, but not everything. | It makes people stupid. | It should replace school. | It teaches you more than school ever can. || <Of course, a game can't teach you everything.>
? Why is the last line funny? | He uses a gaming word in a real situation. | He is rude to the tourist. | He doesn't know any English. | The tourist has lost his bag. || <Inventory> er lista over ting en spillfigur har med seg. Han bruker spillspråk om veska til turisten.
# Where Hip-Hop Was Born
On 11 August 1973 there was a party in an ordinary block of flats in the Bronx, New York. A teenager called Cindy Campbell wanted to earn money for new school clothes, so she rented a room and asked her brother to play records.

Her brother, Clive, called himself DJ Kool Herc. The family had come from Jamaica, where big sound systems at street parties were a tradition. Clive had noticed that people danced most during the short part of a song with only drums and bass. So he took two copies of the same record and jumped back and forth between them. The best ten seconds could last for five minutes.

While the beat was going, somebody shouted rhymes into the microphone. Others danced on the floor in the "breaks", and were called break boys and break girls.

The Bronx was one of the poorest parts of the city, and most of the young people had no money for instruments. They used what they had: records, voices and bodies. Fifty years later, hip-hop is one of the biggest kinds of music in the world.
? Why did Cindy hold a party? | to earn money for clothes | to celebrate her birthday | to sell records | to meet her brother || <Wanted to earn money for new school clothes>.
? What did Clive use two copies of the same record for? | to make the best part last longer | in case one of them broke at the party | to play louder | to sell one of them || Han hoppet fram og tilbake mellom dem.
? Where did the family come from? | Jamaica | Africa | California | London || <The family had come from Jamaica.>
R Put the ideas in the order they come in the text. | A sister needs money. / A brother gets a new idea with records. / People start to rhyme over the beat. / Hip-hop becomes a world culture. || Teksten følger tiden.
O tradition | tradisjon | oppfinnelse | handel | konkurranse || Ordet er nesten likt på norsk.
? How did being poor influence the music? | They had to be creative with what they had. | They could only play guitar. | They stopped making music. | They moved to another country. || <They used what they had: records, voices and bodies.>
# The Banksy Mystery
For more than thirty years, he has refused to tell the world who he is. Newspapers have printed names, but the artist himself says nothing.

Banksy is a street artist who started in Bristol, England, in the 1990s. He works fast, often at night, with *stencils*: sheets of card with holes cut in them. In a few minutes he can spray a whole picture onto a wall and disappear.

His pictures look simple, and they are often funny. But there is usually a sting. A rat holds a sign. A soldier is searched by a little girl. A man throws, not a stone, but a bunch of flowers.

In 2018, one of his pictures was sold in London for about one million pounds. The second the hammer fell, the picture began to slide down through a hidden shredder in the frame. People stared with open mouths. Half of it was cut into thin strips.

And the price? Three years later, the half-destroyed picture was sold again. This time it cost 18.6 million pounds.

Was it a joke about art and money? If so, who was laughing?
? What does Banksy use to work fast? | stencils | a camera | a computer | real flowers || <Stencils: sheets of card with holes cut in them.>
? What happened when the picture was sold in 2018? | It was partly shredded. | It was stolen from the frame. | It was painted over. | The police came. || <The picture began to slide down through a hidden shredder.>
S The picture lost its value when it was shredded. | False || Først kostet det omtrent én million pund, tre år etter 18,6 millioner.
? What does "there is usually a sting" mean? | The pictures also have a serious message. | The paint hurts your eyes if you stand too close. | There are bees in the pictures. | The pictures are dangerous to touch. || <Sting> er brodd. Bildene er morsomme, men stikker litt.
? What could the man with the flowers mean? | Peace instead of violence. | He is late for a wedding. | Flowers are heavy. | He is a gardener. || Man venter en stein i hånda på en demonstrant. Blomster snur bildet på hodet.
? What does the last question make the reader think about? | whether the art world turned the joke into money | whether the frame was too heavy | whether Banksy is a woman | whether pictures should be framed || Kanskje ville Banksy le av pengejaget, men så ble bildet enda dyrere.
# Four Minutes and Thirty-Three Seconds
On 29 August 1952, an audience sat in a concert hall in the woods near Woodstock, New York. The pianist David Tudor walked onto the stage, sat down and closed the lid over the keys. Then he looked at a stopwatch.

He didn't play. After half a minute he opened the lid and closed it again. The second part lasted for more than two minutes, the third for a little over one. Now and then he turned a page. Then he stood up and bowed. Not a single note had been played.

Some people were furious. One man wanted to drive the artists out of town.

The composer, John Cage, said that they had missed the point. There is no such thing as silence. During the first part, you could hear the wind outside. During the second, raindrops fell on the roof. And during the third, people made interesting sounds themselves, as they talked or walked out.

The piece is called *4′33″*, after the time it takes. It has been performed by pianists and by whole orchestras.

Is it music? People still argue about that. But if you are sitting in a quiet room now, stop reading for a moment. What can you hear?
? What did the pianist do on the stage? | He sat at the piano without playing. | He played very softly. | He read a story aloud. | He sang. || <Not a single note had been played.>
? How did some people in the audience react? | They were angry. | They fell asleep. | They began to dance. | They wanted to hear it again. || <Some people were furious.>
O furious | rasende | forvirret | redde | imponert || <Furious> er sterkere enn <angry>.
? Where does the title come from? | from how long the piece lasts | from the number of notes | from the year it was written | from the number of listeners || Fire minutter og trettitre sekunder: <after the time it takes>.
S Cage believed that a room can be completely silent. | False || <There is no such thing as silence.>
? What did Cage want people to listen to? | the sounds around them | the ticking of the watch | the pianist's voice | the next piece || Vinden, regnet og lydene folk lagde selv.
? Why does the writer end with a question? | to make the reader listen, just as Cage wanted | because the writer doesn't know the title | to test the reader's hearing | to show that Cage was wrong || Leseren får gjøre det samme som publikum i 1952: lytte til det som er rundt.`);
const otekst = (r, n) => { const x = r.av(vindu(OPP8, n, 4)); return { passasje: { tittel: x.tittel, tekst: x.x, ...EN }, deler: velgSp(r, x.q, n, 3) }; };
const MENING = GR(gruppebank(`Positivt | I couldn't put it down. ; It's a masterpiece. ; The acting is brilliant. ; I was hooked from page one. ; It's well worth seeing. ; It blew me away. || Dette skriver man når man er begeistret.
Negativt | It was a waste of time. ; The plot is predictable. ; It dragged on forever. ; The characters are flat. ; I was bored stiff. ; It fell flat. || Dette skriver man når noe skuffer.
Bare fakta | It's a two-hour film. ; The story is set in Dublin. ; It was released in 2019. ; The main character is a nurse. ; It's based on a book. ; There are twelve songs on the album. || Opplysninger, ikke meninger.`), { sorter: ["Hva slags setning fra en anmeldelse er dette?", ""], hvilke: ["Hvilke setninger hører til gruppen «#»?", ""] }, "Roser, kritiserer eller informerer setningen?");
const KSPM = spm(`N Hva er en <spoiler>? | Noe som røper en viktig del av handlingen | En film som er altfor lang | En tekst skrevet på slang | En ulovlig kopi av en film || <To spoil> = å ødelegge. Slutten blir ødelagt for den som ikke har sett filmen.
B Hvilken setning passer i en anmeldelse uten å røpe for mye? | The ending will surprise you. | In the end, the butler did it. | She wakes up, and it was all a dream. || Du kan si **at** noe overrasker, uten å si **hva**.
B Du liker ikke ei bok. Hvilken setning er mest nyttig for andre? | The story is slow, and I never got to know the characters. | It's so bad. | Boring!!! || En god kritikk sier **hva** som ikke fungerer.
N Hva er forskjellen på <a novel> og en norsk «novelle»? | <A novel> er en roman, og en novelle heter <a short story> | De betyr det samme | <A novel> er alltid sann | En novelle er lengst || En klassisk falsk venn!
N Hva er blues? | Musikk skapt av svarte amerikanere i sørstatene | En dans som innvandrere tok med seg fra Skottland | En type maling | Engelsk hoffmusikk || Blues vokste fram på slutten av 1800-tallet og ble grunnlaget for både jazz og rock.
N Hvem skrev «Romeo og Julie»? | William Shakespeare | Charles Dickens | Mary Shelley | Mark Twain || Shakespeare levde i England fra 1564 til 1616.
N Hvem skrev romanen «Frankenstein»? | Mary Shelley | William Shakespeare | Agatha Christie | Jane Austen || Hun begynte på den da hun var 18 år gammel. Boka kom i 1818.
B <I always get butterflies in my stomach before a concert.> What does the speaker mean? | I get nervous. | I get hungry. | I feel ill. | I love insects. || Et bilde på den kriblende følelsen i magen.
B <Break a leg!> When do people say this? | before somebody goes on stage | after an accident | when they are angry | at the doctor's || Det betyr «Lykke til!» i teaterverdenen.
B <That song is stuck in my head.> What does it mean? | I can't stop thinking about it. | I have a headache. | I hate music. | I have forgotten it. || På norsk sier vi at sangen «har satt seg på hjernen».
B <The band is on fire tonight!> What does it mean? | They are playing very well. | They are in danger on the stage. | The room is hot. | They are angry. || <On fire> om noen som er i kjempeform.
f Hva forteller man gjerne i en anmeldelse? | what kind of film or book it is ; what works and what doesn't ; whether you recommend it | exactly how it ends ; what you had for dinner || Leseren vil vite om det er noe for dem.
g Fullfør anmeldelsen. | The game is [set|sat|sitting] in a future city. The [graphics|graphs|grammar] are beautiful, but the [plot|plant|plate] is hard to follow. I would [recommend|remember|remind] it to players who love puzzles. || <Set in> = har handling fra, <graphics> = grafikk, <plot> = handling, <recommend> = anbefale.
g Fullfør anmeldelsen. | The singer has a [powerful|power|powered] voice, and the [lyrics|lyric|letters] are clever. Unfortunately, all the songs [sound|hear|listen] the same after a while. || <Powerful> er adjektivet, <lyrics> er sangteksten, og <sound the same> = høres like ut.
r Sett anmeldelsen i riktig rekkefølge. | Last week I read a novel called "Salt Water". / It is about a boy who grows up on a ferry. / I loved the language and the funny dialogue. / However, the last chapter was a bit rushed. / All in all, I recommend it to anyone who likes the sea. || Hva det er, hva det handler om, hva som er bra, hva som er mindre bra, og anbefaling.`);
ferd({ id: "e8-kultur", kap: "Engelsk i verden", navn: "Film, music and games", ikon: "Art", om: "Snakk og skriv om film, musikk, bøker, kunst og spill.",
  forklar: () => [
    { t: "Når du snakker om film og musikk, trenger du noen fagord. Mange likner på de norske, men ikke alle.", f: tab([["English", "Norsk"], ["<lyrics>", "sangtekst"], ["<chorus>", "refreng"], ["<sequel>", "oppfølger"], ["<novel>", "roman"], ["<director>", "regissør"]]) },
    { t: "En anmeldelse blander **opplysninger** og **meninger**. Leseren må kunne se forskjell.", f: linjer([[["The film is two hours long.", "bla", "opplysning"]], [["The film is far too long.", "oransje", "mening"]]]) },
    { t: "Begrunn det du mener. <It was boring> hjelper ingen. Si hva som ikke virket.", f: feilrett([["It was boring.", "It was slow, because nothing happened in the first hour."]]) },
    { t: "Ikke røp slutten! Skriv heller hvordan den virker på deg: <The ending will surprise you.>" }
  ], oppgave: grader([[SJ8.par(3), SJ8.b, MENING.sorter(2, 2), otekst], [SJ8.par(4), SJ8.a, MENING.sorter(2), otekst, av(KSPM)], [SJ8.par(4), SJ8.b, MENING.hvilke, otekst, av(KSPM)], [SJ8.a, MENING.sorter(3, 2), otekst, av(KSPM), SJ8.par(5)], [SJ8.par(5), MENING.hvilke, otekst, av(KSPM), SJ8.b]]) });
}
