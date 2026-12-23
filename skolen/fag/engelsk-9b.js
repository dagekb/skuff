/* Stjernereisen: engelsk, 9. trinn (del 2). Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-9.js. */
{
const TRN = 9;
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
const ombank = tekst => L(tekst).map(x => { const [a, regel = ""] = del(x, "||"), [fra, til, ...feil] = del(a), [svar, ...alt] = til.split(/ = | \/ /).map(y => y.trim()); return { fra, svar, alt, feil, regel }; });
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
    case "O": return V(TRN === 10 ? `<What does "${sp0}" mean in the text?>` : `Hva betyr «<${sp0}>» i teksten?`, x[0], x.slice(1), los, { ...(TRN === 10 ? EN : {}), ...mer });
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
const BRUS = PAR(parbank(`lift = elevator || Heis.
flat = apartment || Leilighet.
holiday = vacation || Ferie.
biscuit = cookie || Kjeks.
crisps = potato chips || Potetgull. <Chips> i Storbritannia er pommes frites, <fries> i USA.
rubbish = garbage || Søppel.
autumn = fall || Høst.
pavement = sidewalk || Fortau.
trousers = pants || Bukser. I Storbritannia er <pants> underbukser!
underground = subway || T-bane.
petrol = gas || Bensin.
lorry = truck || Lastebil.
queue = line || Kø.
torch = flashlight || Lommelykt.
trainers = sneakers || Joggesko.
football = soccer || <Football> i USA er amerikansk fotball.
car park = parking lot || Parkeringsplass.
chemist's = drugstore || Apotek.
nappy = diaper || Bleie.
jumper = sweater || Genser.
motorway = freeway || Motorvei. Også <highway>.
postcode = zip code || Postnummer.`), { par: ["Koble det britiske ordet til det amerikanske.", "<Match the British word with the American one.>"], a: ["Hva heter dette på britisk engelsk?", "<What is this called in British English?>"], b: ["Hva heter dette på amerikansk engelsk?", "<What is this called in American English?>"] }, "Hvilket har du hørt i amerikanske filmer?");
const STAVV = PAR(parbank(`colour = color
favourite = favorite
centre = center
theatre = theater
travelling = traveling
grey = gray
programme = program
catalogue = catalog
defence = defense
jewellery = jewelry
metre = meter
neighbour = neighbor
tyre = tire
cheque = check
organise = organize
honour = honor`), { par: ["Koble britisk skrivemåte til amerikansk.", "<Match the British spelling with the American one.>"], a: ["Hvordan skrives ordet på britisk?", "<How is this spelled in British English?>"], b: ["Hvordan skrives ordet på amerikansk?", "<How is this spelled in American English?>"] }, "Mønstre: -our/-or, -re/-er, -ise/-ize, -ll-/-l-.");
// Skriv ordet på britisk eller amerikansk måte. Her er det bare den ene skrivemåten som er riktig, så godta() brukes ikke
const STAVS = (r, n) => { const [a, b, h] = r.av([["colour", "color", "-our / -or"], ["favourite", "favorite", "-our / -or"], ["neighbour", "neighbor", "-our / -or"], ["honour", "honor", "-our / -or"], ["centre", "center", "-re / -er"], ["theatre", "theater", "-re / -er"], ["metre", "meter", "-re / -er"], ["travelling", "traveling", "-ll- / -l-"], ["jewellery", "jewelry", "-llery / -lry"], ["defence", "defense", "-ence / -ense"], ["grey", "gray", "e / a"], ["programme", "program", "-mme / -m"], ["catalogue", "catalog", "-logue / -log"], ["tyre", "tire", "y / i"]]), br = r.sjanse(.5);
  return { type: "tekst", sp: `<Write this word with ${br ? "British" : "American"} spelling:>\n\n**{en:${br ? b : a}}**`, svar: br ? a : b, ...EN, hint: `Mønsteret britisk / amerikansk: ${h}`, losning: [{ t: `Britisk: <${a}>. Amerikansk: <${b}>. Mønster: ${h}` }] }; };
const VARG = GR(gruppebank(`British | flat ; rubbish ; lorry ; favourite ; centre ; biscuit ; I've just eaten. ; at the weekend || Britisk ordvalg og skrivemåte.
American | apartment ; garbage ; truck ; favorite ; center ; cookie ; I just ate. ; on the weekend || Amerikansk ordvalg og skrivemåte.`), { sorter: ["Britisk eller amerikansk? Sorter.", "<British or American? Sort.>"], hvilke: ["Hvilke er vanligst i gruppen «#»?", "<Which are typically '#'?>"] }, "Se på både ordet og stavemåten.");
const VARS = spm(`N Du skriver en tekst på engelsk. Hva er viktigst når du velger mellom britisk og amerikansk? | At du holder deg til én av dem | At du blander så mye som mulig | At du alltid velger britisk | At du alltid velger amerikansk || Begge er riktige. Blanding ser ut som slurv.
N Hva betyr <G'day, mate> i Australia? | Hei, kompis | God natt | Ha det | Unnskyld || <Mate> er kompis. Uttrykket er uformelt, og mange australiere sier like gjerne <Hi>.
N Hva betyr <wee> i Skottland og Nord-Irland? | liten | våt | rask | dyr || <A wee house> er et lite hus.
N Hva er <barbie> i australsk hverdagsspråk? | en grill | en frisør | en bil | en strand || Australsk engelsk korter ofte ned ord: <barbie> av <barbecue>, <arvo> av <afternoon>.
N Hva mener mange indere når de sier <prepone> om et møte? | flytte det til et tidligere tidspunkt | utsette det til en senere dag i uken | avlyse det | skrive det ned || Laget som motsetning til <postpone>. Et eksempel på at engelsk fornyes over hele verden.
N En kanadier sier: <Nice day, eh?> Hva gjør <eh>? | Ber om enighet, som «ikke sant?» | Viser at hen ikke hørte | Sier nei | Er et banneord || <Eh> brukes omtrent som norsk «sant?» eller «hva?».
N I USA uttales <t> i <water> ofte som en myk d. Hva hører du i noen byer i England i stedet? | en liten stopp i halsen | en lang og tydelig r-lyd | en s | ingen vokal || Det heter <glottal stop>: <wa'er>.
N Hva kjennetegner uttalen i mange britiske og australske dialekter? | R-en høres ikke etter vokal: <car, park> | Alle r-er rulles med tungespissen | H uttales som r | De uttaler k i <knee> || I de fleste amerikanske, irske og skotske dialekter høres r-en.
B You're in London and ask for "pants" in a shop. What might happen? | They may show you underwear. | They will show you jeans. | They won't understand English. || I Storbritannia er <pants> undertøy. Be om <trousers>.
B "Let's meet on the first floor." Where do you go in a British building? | one floor above the ground floor | to the floor where the entrance is | to the basement || I Storbritannia er inngangsetasjen <the ground floor>. I USA er inngangsetasjen <the first floor>.
B Your American friend writes the date 5/6. Which day is it? | 6 May | 5 June | 5 or 6 May || I USA kommer måneden først. I Storbritannia og Norge er 5/6 den femte juni.
f Hvilke skrivemåter er amerikanske? | color ; center ; traveler | neighbour ; grey ; theatre || -or, -er og én l er vanlig i USA.
G Fill in the American spellings. | My [favorite|favourite] [color|colour] is [gray|grey], and I live near the city [center|centre]. || Mønsteret: -or, -a- i <gray>, og -er.
G Fill in the British spellings. | The [theatre|theater] is in the city [centre|center]. My [neighbours|neighbors] love the new [programme|program]. || Mønsteret: -re, -our og <programme>.
S One way of speaking English is more correct than all the others. | False || Alle varianter har regler. Noen har bare hatt mer makt og status enn andre.
S People who speak different kinds of English usually understand each other. | True || Uttalen kan by på litt trøbbel i starten, men grammatikken og det meste av ordforrådet er felles.`);
ferd({ id: "e9-variant", kap: "Snakke og lytte", navn: "Many Englishes", ikon: "UK/US", om: "Britisk, amerikansk, australsk og andre varianter.",
  forklar: () => [
    { t: "Det finnes ikke **én** engelsk. Språket har vokst på hvert sitt sted, og alle variantene er like riktige.", f: tab([["Norsk", "British", "American"], ["heis", "<lift>", "<elevator>"], ["høst", "<autumn>", "<fall>"], ["søppel", "<rubbish>", "<garbage>"], ["kø", "<queue>", "<line>"]]) },
    { t: "Stavemåten følger mønstre. Lærer du mønsteret, trenger du ikke pugge hvert ord.", f: tab([["Mønster", "British", "American"], ["-our / -or", "<colour>", "<color>"], ["-re / -er", "<centre>", "<center>"], ["-ll- / -l-", "<travelling>", "<traveling>"], ["-ise / -ize", "<organise>", "<organize>"]]) },
    { t: "Noen ord kan skape misforståelser.", f: bokser([["pants", "Bukser i USA, undertøy i Storbritannia.", "rod"], ["first floor", "1. etasje i USA, 2. etasje i Storbritannia.", "oransje"], ["chips", "Potetgull i USA, pommes frites i Storbritannia.", "bla"]]) },
    { t: "Velg én variant når du skriver, og hold deg til den i hele teksten." , f: feilrett([["My favourite color is gray.", "My favourite colour is grey."]]) }
  ], oppgave: grader([[BRUS.par(4), BRUS.b, VARG.sorter(2, 3), STAVV.par(4)], [BRUS.par(5), BRUS.a, STAVV.b, VARG.sorter(2, 4)], [BRUS.b, STAVV.par(5), av(VARS), VARG.hvilke, BRUS.par(5)], [BRUS.par(6), av(VARS), STAVS, VARG.hvilke, BRUS.a], [av(VARS), BRUS.par(6), av(VARS), STAVV.par(6), VARG.hvilke]]) });

const ED = GR(gruppebank(`/t/ as in 'worked' | stopped ; laughed ; washed ; kissed ; watched ; hoped ; pushed ; danced || Etter **ustemte** lyder som p, k, f, s, sh, ch: en skarp t.
/d/ as in 'played' | called ; opened ; lived ; cried ; showed ; loved ; rained ; answered || Etter vokaler og **stemte** lyder: en myk d.
/id/ as in 'wanted' | needed ; started ; decided ; visited ; painted ; ended ; waited ; invited || Etter t og d: en ekstra stavelse, -id.`), { sorter: ["Hvordan uttales <-ed>? Sorter.", "<How is -ed pronounced? Sort.>"], hvilke: ["Hvilke uttales med #?", "<Which are pronounced with #?>"] }, "Si ordet høyt. Får det en ekstra stavelse?");
const HOMO = PAR(parbank(`right = write
sea = see
knight = night
flour = flower
son = sun
whole = hole
weather = whether
break = brake
piece = peace
steal = steel
wait = weight
meat = meet
road = rode
plane = plain
principal = principle
heir = air
aisle = isle
allowed = aloud`), { par: ["Koble ordene som uttales likt.", "<Match the words that sound the same.>"], a: ["Hvilket ord uttales likt?", "<Which word sounds the same?>"], b: ["Hvilket ord uttales likt?", "<Which word sounds the same?>"] }, "Si ordene høyt. Skrivemåten er ulik, men lyden er lik.");
const TRY2 = L(`re-CORD|(verb) to save sound or film|RE-cord|(noun) the best result ever
pre-SENT|(verb) to show something to an audience|PRE-sent|(noun) a gift
ob-JECT|(verb) to say that you disagree|OB-ject|(noun) a thing that you can see
pro-DUCE|(verb) to make something|PRO-duce|(noun) fruit and vegetables
con-DUCT|(verb) to lead an orchestra|CON-duct|(noun) somebody's behaviour
in-CREASE|(verb) to become more|IN-crease|(noun) a rise in number
per-MIT|(verb) to allow|PER-mit|(noun) an official paper that allows something
re-BEL|(verb) to fight against rules|RE-bel|(noun) a person who fights against rules
ex-PORT|(verb) to sell to other countries|EX-port|(noun) something sold to other countries
con-TRAST|(verb) to compare and show differences|CON-trast|(noun) a clear difference
in-SULT|(verb) to say something rude to somebody|IN-sult|(noun) a rude remark
pro-TEST|(verb) to march or shout against something|PRO-test|(noun) a march or meeting against something`).map(x => { const [v, vb, s, sb] = x.split("|"); return { v, vb, s, sb }; });
const UT9 = {
  vs: (r, n) => { const x = r.av(vindu(TRY2, n, 8)), verb = r.sjanse(.5); return V([`Hva betyr ordet når trykket ligger på **${verb ? "siste" : "første"}** stavelse?`, `<What does the word mean when the stress is on the ${verb ? "last" : "first"} syllable?>`][+eng(n)] + `\n\n<${verb ? x.v : x.s}>`, (verb ? x.vb : x.sb).replace(/^\(\w+\) /, ""), [(verb ? x.sb : x.vb).replace(/^\(\w+\) /, ""), ...r.trekk(TRY2.filter(y => y !== x), 1).map(y => (verb ? y.vb : y.sb).replace(/^\(\w+\) /, ""))], [{ t: `<${x.s}> ${x.sb.startsWith("(noun)") ? "(substantiv)" : ""}: <${x.sb.replace(/^\(\w+\) /, "")}>` }, { t: `<${x.v}> (verb): <${x.vb.replace(/^\(\w+\) /, "")}>` }, { t: "Mange ord med to stavelser har trykk **først** som substantiv og **sist** som verb." }], { ...EN, hint: "Substantiv har ofte trykk først, verb sist." }); },
  vspar: k => (r, n) => { const l = r.trekk(vindu(TRY2, n, 8), k).flatMap(x => [r.sjanse(.5) ? [x.v, x.vb] : [x.s, x.sb]]); return PA(["Se på trykket, og koble til riktig betydning.", "<Look at the stress and match the meaning.>"][+eng(n)], l, l.map(x => ({ t: `<${x[0]}>: <${x[1]}>` })), { ...EN, hint: "Trykk først: ofte substantiv. Trykk sist: ofte verb." }); },
  homoset: null
};
const HOMOS = bank(`I need to [write|right] a letter. | h
The [knight|night] wore heavy armour. | h
Add two cups of [flour|flower]. | h
She ate the [whole|hole] pizza. | h
I don't know [whether|weather] he is coming. | h
Press the [brake|break] to stop the car. | h
They signed a [peace|piece] treaty after the war. | h
The bridge is made of [steel|steal]. | h
What's the [weight|wait] of this parcel? | h
You're not [allowed|aloud] to park here. | h
She read the poem [aloud|allowed]. | h
The bride walked down the [aisle|isle]. | h
It's a matter of [principle|principal]. | h
He explained it in [plain|plane] English. | h
He is the [heir|air] to the throne. | h
We [rode|road] our bikes to the lake. | h`, { h: "Ordene uttales likt, men skrives og betyr ulikt. De kalles <homophones>." }, "Begge uttales likt. Hvilket betyr det som passer her?");
const HOLY = (r, n) => { const x = r.av(vindu(HOMOS, n)), f = feilene(x.s)[0]; return V(["Lytt til setningen. Hvilket ord er det?", "<Listen to the sentence. Which word is it?>"][+eng(n)], rett1(x.s), [f], vis(x), { ...EN, ...hor(hel(x.s), `<${medFeil(x.s, "____")}>`), hint: x.hint }); };
const TUNG = spm(`N Hvorfor sier mange nordmenn <wery> i stedet for <very>? | De runder leppene som ved w | De glemmer r-en | De legger trykket på siste stavelse | Ordet er nytt || Når man har øvd mye på w, bruker man den fort for mye. V lages med tennene mot underleppa.
N Hva gjør tunga når du sier <th> i <three>? | Den ligger lett mellom tennene | Den ligger flatt i bunnen | Den trykkes hardt mot ganen | Den rulles bakover mot halsen || La lufta sive ut mellom tunga og tennene.
N Hvilken lyd mangler i norsk, men er vanlig i <zoo, please, was>? | stemt s, som surrer | sj-lyden, som i <ski> | kj-lyden | lang o || Legg fingrene på halsen: Den skal vibrere når du sier <zoo>.
N Hvor ligger trykket i de fleste ord som slutter på <-tion>? | på stavelsen rett foran -tion | på -tion | alltid på den første stavelsen | på siste stavelse || <in-for-MA-tion, e-du-CA-tion, com-pe-TI-tion>
B Which pair of words does **not** sound the same? | live (verb) – leave | sea – see | son – sun || <Live> har kort i, <leave> har lang.
F In which words is a letter silent? | climb ; honest ; castle | help ; hand ; soft || B i <climb>, h i <honest>, t i <castle>.
B How many syllables are there in "comfortable" when most people say it fast? | three | four | five || <COMF-ta-ble>. Lange ord blir ofte kortere i tale.
B In a question such as "Are you ready?", what does your voice usually do at the end? | It goes up. | It goes down. | It stops. || Ja/nei-spørsmål går opp på slutten. Spørsmål med <what, where, why> går oftest ned.`);
ferd({ id: "e9-uttale", kap: "Snakke og lytte", navn: "Say it clearly", ikon: "re-CORD", om: "Endelsen -ed, trykk som endrer betydningen, og ord som låter likt.",
  forklar: () => [
    { t: "Endelsen <-ed> har **tre** uttaler. Lyden foran bestemmer.", f: spalter([["/t/", "bla", ["<stopped>", "<laughed>", "<washed>"]], ["/d/", "gronn", ["<played>", "<called>", "<lived>"]], ["/id/", "oransje", ["<wanted>", "<needed>", "<started>"]]]) },
    { t: "Bare etter <t> og <d> får ordet en ekstra stavelse. Ellers er det en vanlig feil å si «stopp-ed».", f: linjer([[["stopped", "bla", "én stavelse"], ["wanted", "oransje", "to stavelser"]]]) },
    { t: "I noen ord bestemmer trykket betydningen. Substantivet har trykk først, verbet sist.", f: linjer([["a", ["RE", "bla", "substantiv"], "cord"], ["to re", ["CORD", "rod", "verb"]]]) },
    { t: "Ord som låter likt, heter <homophones>. Øret hjelper deg ikke. Se på meningen.", f: linjer([[["right", "bla", "riktig"], "=", ["write", "oransje", "skrive"]], [["weather", "bla", "vær"], "=", ["whether", "oransje", "om"]]]) }
  ], oppgave: grader([[ED.sorter(2, 3), HOMO.par(4), HOMO.b, HOLY], [ED.sorter(3, 2), HOMO.par(5), HOLY, B.fyll(HOMOS), av(TUNG)], [ED.sorter(3), UT9.vs, HOLY, av(TUNG), HOMO.par(5)], [ED.hvilke, UT9.vs, UT9.vspar(4), HOLY, B.finn(HOMOS)], [UT9.vspar(5), UT9.vs, ED.sorter(3, 3), B.fylle(HOMOS, 3), av(TUNG)]]) });

const LY9 = lytt(`I know I said I'd help you paint on Sunday, but something has come up. Could we do it next weekend instead? | <What does the speaker want?> | to change the day | to paint alone | to get paid | to cancel for good || =<Could we do it next weekend instead?> The speaker suggests a new time.
The good news is that your phone can be repaired. The bad news is that it costs almost as much as a new one. | <What will the customer probably think about?> | buying a new phone | repairing it at once | complaining about the noise | selling the shop || =The repair costs almost the same as a new phone.
Welcome aboard. We expect to arrive ten minutes ahead of schedule. | <What is the captain saying?> | The plane will be early. | The plane will be late. | The plane is on time. | The plane is cancelled. || =<Ahead of schedule> means earlier than planned.
I wouldn't say the hotel was bad. Let's just say that we won't be going back. | <What does the speaker really mean?> | The hotel was not good. | The hotel was excellent. | The hotel was closed. | They forgot something there. || =The speaker is being polite, but <we won't be going back> gives it away.
You can either take the stairs or wait for the lift, but the lift has been out of order since Tuesday. | <What is the best advice?> | Take the stairs. | Wait for the lift. | Come back on Tuesday. | Stay outside. || =<Out of order> means that it isn't working.
If I'd known you were coming, I would have baked a cake. | <Is there a cake?> | No | Yes | Yes, but it's old | We can't know || =<Would have baked> means that it didn't happen.
Our guest today has sailed around the world twice, written four books, and is, believe it or not, only nineteen. | <What is surprising about the guest?> | her young age | her four boats | that she can't swim | that she hates travelling || =<Believe it or not, only nineteen.>
Sales went up by five per cent in spring, fell sharply in summer, and have been steady ever since. | <What happened in summer?> | Sales dropped a lot. | Sales rose a little. | Nothing changed. | The shop closed. || =<Fell sharply> = dropped quickly and by a lot.
I used to think that history was just names and dates. Then I had Mr Boateng. | <What do we understand about Mr Boateng?> | He made history interesting. | He was a famous king. | He only taught names and dates. | He gave bad grades. || =The speaker changed their mind because of the teacher.
Mind the step as you come in, and please leave your shoes by the door. | <What are visitors asked to do?> | take off their shoes | clean the step | wait outside | close the door || =<Leave your shoes by the door> = take them off and put them there.
It's not the cold that gets to you, it's the dark. By January, you'd give anything for an hour of sunshine. | <What does the speaker find hardest about the winter?> | the lack of light | the low temperature | the snow | the cost of heating || =<It's not the cold …, it's the dark.>
He said it was no trouble at all, but I could tell from his face that he wasn't thrilled. | <How did the man feel?> | He was not very happy about it. | He was delighted. | He was asleep. | He was proud of what he had done. || =<Wasn't thrilled> is a mild way of saying that he was not happy.
The museum is free, but there's a charge for the special exhibition. Under-sixteens get in for half price. | <A fifteen-year-old wants to see everything. What must they pay?> | half price for the special exhibition | nothing at all | full price for the museum | half price for the museum || =The museum itself is free. The exhibition costs money, and people under sixteen pay half.
Whatever you do, don't press the red button before the green light has gone off. | <When can you press the red button?> | when the green light is off | when the green light is on | at any time | never || =<Before the green light has gone off> = you have to wait until it is off.
I'm all for school uniforms, as long as nobody makes me wear one. | <What is the speaker doing?> | making a joke | explaining a rule | selling uniforms | asking for help || =The two halves don't fit together. That's what makes it funny.
By the time you hear this message, I'll be on the plane, so there's no point in calling. Send me an email instead. | <How should you contact the speaker?> | by email | by phone | by letter | in person || =<There's no point in calling> = it won't help to call.
The council had promised to open the pool in May. It's now August, and the only thing in it is leaves. | <What is the speaker's tone?> | ironic and disappointed | proud and happy | frightened and confused | neutral || =The detail about the leaves is ironic: the pool still isn't open.
We've had two hundred applications for only three places, so please don't be too disappointed if you don't hear from us. | <What is the speaker preparing people for?> | that most will be turned down | that everybody will get a place | that the course is free | that they must pay more || =Two hundred people want three places.
He's the kind of friend who'll remind you about your dentist's appointment, but forget his own. | <How would you describe the friend?> | caring, but a bit forgetful | selfish and lazy | strict and organised | afraid of the dentist || =He thinks more of others than of himself.
Don't take my word for it. Read the report yourself, and then we can talk. | <What does the speaker want the listener to do?> | check the facts themselves | trust the speaker completely | write a report | forget about it || =<Don't take my word for it> = don't believe me just because I say so.`);
const DIK9 = diktat(`I'm looking forward to seeing you next week.
She asked me if I wanted to come with them.
He should have told us that he was going to be late.
Although it was expensive, we decided to buy it.
Have you ever thought about working abroad?
The book that I ordered last week hasn't arrived yet.
If I were you, I would talk to him before it's too late.
We were told to wait until the doctor came back.
There were fewer people than we had expected.
You don't have to agree with everything I say.
The weather forecast says it might snow tonight.
My neighbour's daughter is studying to become an engineer.
I wish I had more time to read.
The meeting has been put off until Thursday afternoon.
Neither of my brothers likes swimming in the sea.
The whole village came out to watch the parade.
It took us three quarters of an hour to get through customs.
He admitted that he hadn't read the instructions.
Whose idea was it to climb over the fence?
By the time we got there, everybody had already left.`);
ferd({ id: "e9-lytt", kap: "Snakke og lytte", navn: "Listen between the lines", ikon: "Aud", om: "Forstå hva folk mener, også når de ikke sier det rett ut.",
  forklar: () => [
    { t: "Folk sier ikke alltid rett ut hva de mener. Lytt etter **tonen** og de små ordene.", f: bokser([["They say:", "<Let's just say that we won't be going back.>", "bla"], ["They mean:", "Hotellet var ikke bra.", "oransje"]]) },
    { t: "Britiske og amerikanske talere demper ofte kritikk. Da kan <not bad> bety «ganske bra», og <not thrilled> bety «ganske misfornøyd».", f: tab([["Det sies", "Det kan bety"], ["<Not bad!>", "<Quite good!>"], ["<I'm not thrilled.>", "<I'm unhappy.>"], ["<That's interesting …>", "<I'm not sure I agree.>"]]) },
    { t: "Tall, tider og steder kommer ofte med en **rettelse**. Vent til setningen er ferdig før du svarer.", f: linjer([["The museum is free,", ["but", "rod"], "there's a charge for the exhibition."]]) },
    { t: "Når du skriver det du hører, slå sammen øre og grammatikk: <should have told>, aldri <should of told>." }
  ], oppgave: grader([[LY9, DIK9, LY9], [LY9, DIK9, LY9], [LY9, DIK9, LY9], [LY9, DIK9, LY9], [LY9, DIK9, LY9]]) });

const SAM9 = samtaler(`@ In a group discussion. One person hasn't said anything yet.
Teacher: So, what do we think about shorter school days?
Mia: I'm for it!
Du: …
= Me too. Amir, you haven't said anything yet. What do you think? | Amir is quiet, so let's move on. | I'm for it as well, so I think that we can end the discussion now. || En god samtalepartner slipper andre til.
@ You disagree with a classmate.
Leon: Homework should be forbidden.
Du: …
= I see your point, but don't we need some practice at home? | That's stupid. | You only say that because you're too lazy to do any homework. || Vis at du har hørt argumentet, og spør så på en måte som får den andre til å tenke.
@ Somebody gives an opinion without a reason.
Priya: The new timetable is terrible.
Du: …
= What makes you say that? | No, it isn't. | I don't care what you think about it. || <What makes you say that?> er et vennlig spørsmål om begrunnelse.
@ You realise that you were wrong.
Sam: Actually, the article says that the number has gone down.
Du: …
= Oh, you're right. I stand corrected. | The article is wrong, then. | I never said that. || Å kunne endre mening er en styrke i en diskusjon.
@ The discussion has moved away from the topic.
Ella: … and that's why my cat hates Mondays.
Du: …
= That's funny! But let's get back to the question about the budget. | You talk too much about your cat. | My dog hates Mondays, too! Last week he hid under the bed for hours. || Ta imot det som ble sagt, og led samtalen vennlig tilbake.
@ You need time to think.
Reporter: How would you improve your town if you were mayor?
Du: …
= That's a good question. Let me think for a second … | I don't know. | I have no idea, so please ask somebody else instead! || Slike uttrykk gir deg noen sekunder uten at samtalen stopper.
@ You aren't sure that you understood.
Noor: I think we should phase it out.
Du: …
= So you mean that we should stop using it little by little? | Yes, phase. Good. | I don't like phases, because they're always so long and boring. || Gjenta med egne ord, så får du sjekket at du har forstått.
@ Someone interrupts you.
Du: I think the main reason is …
Max: No, no, it's the price!
Du: …
= Could I just finish my point? Then I'd love to hear yours. | Shut up! | OK, then I won't say anything more in this group today. || Vær bestemt og vennlig på samme tid.
@ You partly agree.
Tess: Phones should be banned in all lessons.
Du: …
= I agree up to a point, but they can be useful in language lessons. | Yes. No. I don't know. | You are 100 per cent wrong, and everybody in here knows it. || <I agree up to a point> betyr at du er delvis enig.
@ You want to add something to what another person said.
Ali: The bus is cheaper than the train.
Du: …
= Yes, and on top of that, it stops right outside the school. | I was going to say exactly that, but you took my idea! | Buses are blue. || <On top of that> bygger videre på det den andre sa.
@ You want to end a discussion with a summary.
Jo: So, are we done?
Du: …
= Almost. To sum up, we all want a longer break, but we disagree about when. | Yes, bye. | No, because I still think that I'm right, and I'm going to say it all again. || Et kort sammendrag viser hva dere er enige og uenige om.
@ You didn't like a friend's presentation, and your friend asks.
Finn: Be honest. How was it?
Du: …
= I liked the beginning. Maybe you could look up at us a bit more next time. | It was boring. | It was perfect in every way! You don't have to change a single thing. || God tilbakemelding: først noe konkret som var bra, så ett råd.`);
const FRASE9 = GR(gruppebank(`Agree | Absolutely! ; You've got a point there. ; I couldn't agree more. ; That's exactly how I feel. ; That makes sense. ; I'm with you on that. || Du er enig.
Disagree politely | I'm not so sure about that. ; I see it differently. ; I'm afraid I don't agree. ; That may be true, but … ; I take your point, but … ; I'm not convinced. || Du er uenig uten å være uhøflig.
Ask for more | Could you give an example? ; What do you mean by that? ; Why do you think so? ; Can you explain that? ; How do you know? ; What makes you say that? || Du ber den andre utdype.
Interrupt or add | Sorry to interrupt, but … ; May I add something? ; Can I just say something here? ; Before we go on, … ; On top of that, … ; Could I come in here? || Du tar ordet på en høflig måte.`), { sorter: ["Hva bruker du uttrykkene til? Sorter.", "<What do you use these phrases for? Sort.>"], hvilke: ["Hvilke uttrykk hører til gruppen «#»?", "<Which phrases belong to the group '#'?>"] }, "Er du enig, uenig, nysgjerrig eller vil du inn i samtalen?");
const ARG9 = spm(`R Put the discussion in order. | Ada: I think our town needs a skate park. / Ben: Isn't that quite expensive? / Ada: Yes, but it would give young people somewhere to go. / Ben: That's true. Could we ask the council for money? / Ada: Good idea! Let's write to them together. || =A claim, an objection, a reason, a suggestion and a plan.
R Put the discussion in order. | Kai: Should we ban cars from the city centre? / Zoe: I'd say yes. The air would be much cleaner. / Kai: But what about people who can't walk very far? / Zoe: You're right. They would need special permission. / Kai: In that case, I'm for it. || =Kai asks, Zoe answers and gives a reason, Kai has an objection, Zoe finds a solution, and Kai agrees.
R Put the discussion in order. | Host: Welcome! Today we're talking about zoos. Mina, what's your view? / Mina: I believe that wild animals belong in nature. / Host: And Theo, you work at a zoo. Would you agree? / Theo: Only partly. Some species would have died out without zoos. / Host: Thank you both. We'll continue after the break. || =The host opens, gives the word to each guest and then closes.
B Which question will give you the longest answer? | How has the town changed since you were young? | Do you like this town? | Do you know if this is the oldest town in the area? || =Open questions with <how> or <why> invite people to tell you more.
B Which sentence is softest? | I wonder if we could start a bit later. | You really have to let us start later than this. | Start later! || =<I wonder if we could …> is a polite suggestion.
B What does "Let's agree to disagree" mean? | We stop arguing, even if we have different opinions. | We now have the same opinion. | We have to continue until one of us wins. || =You accept that you won't have the same opinion.
B What can you say when you have lost the thread? | Sorry, where were we? | Sorry, who are you? | Sorry for what? || =<Where were we?> = what were we talking about?
F Which of these are signs of good listening? | nodding and saying 'I see' ; asking follow-up questions ; repeating the main point in your own words | looking at your phone ; planning your answer while the other person talks || =Good listeners show that they follow, and check that they have understood.
B In many English-speaking countries, strangers ask "How are you?" What do they usually expect? | a short 'Fine, thanks. And you?' | a long story about your health | no answer at all || =It is mostly a greeting. You can answer honestly if you know the person well.
N I Storbritannia hører du <please, thank you> og <sorry> svært ofte. Hva kan skje hvis en nordmann sier bare <Give me the salt>? | Det kan oppfattes som uhøflig | Ingen legger merke til det | Det er ekstra høflig | Det er grammatisk feil || Norsk viser ofte vennlighet med tonen. På engelsk forventes ordene: <Could you pass me the salt, please?>`);
ferd({ id: "e9-samtale", kap: "Snakke og lytte", navn: "Take part in a discussion", ikon: "Disc", om: "Ta ordet, slipp andre til, vær uenig og oppsummer.",
  forklar: () => [
    { t: "I en god diskusjon vinner ikke den som snakker høyest, men den som får **alle** til å tenke.", f: bokser([["1. Listen", "<So you mean that …>", "bla"], ["2. Respond", "<I see your point, but …>", "oransje"], ["3. Invite", "<What do you think, Amir?>", "gronn"]]) },
    { t: "Vær uenig med **saken**, ikke med personen.", f: feilrett([["You're wrong.", "I see it differently."], ["That's stupid.", "I'm not so sure that would work."]]) },
    { t: "Spørsmål er sterkere enn påstander. <What makes you say that?> får den andre til å begrunne.", f: prat("Priya: The new timetable is terrible.\nYou: What makes you say that?\nPriya: We never get time to eat.") },
    { t: "På engelsk demper man ofte det man sier. Det er høflighet, ikke usikkerhet.", f: linjer([[["Start later!", "rod", "ordre"], "→", ["I wonder if we could start a bit later.", "gronn", "forslag"]]]) }
  ], oppgave: grader([[replikk(SAM9), FRASE9.sorter(2, 2), av(ARG9), FRASE9.sorter(2, 3)], [replikk(SAM9), FRASE9.sorter(2, 3), av(ARG9), FRASE9.hvilke], [replikk(SAM9), FRASE9.sorter(3, 2), av(ARG9), FRASE9.hvilke], [replikk(SAM9), FRASE9.sorter(4, 2), av(ARG9), FRASE9.hvilke], [replikk(SAM9), av(ARG9), FRASE9.sorter(4, 2), FRASE9.hvilke]]), unike: 20 });

/* ============================================================ LESE ============================================================ */
const FORT9 = tekster(`# The Substitute
Nobody told us that Mr Ferreira was a substitute. He just walked in, wrote a sentence on the board and sat down.

*Everything I tell you today is true, except for one thing.*

Then he talked for forty minutes. He told us that octopuses have three hearts, that he had once shared a taxi with a princess, that honey never goes bad, that his grandmother had been a smuggler, and that in some places it rains fish.

We took notes like never before. We argued. We used our phones, for once, to check facts. The octopus was true. The honey was true. Even the fish turned out to be true, more or less: strong winds can lift small animals out of the water.

"So it's the princess," said Lina. "Or your grandmother."

The bell rang. Mr Ferreira put on his coat. "You've done well," he said. "But you never checked the first sentence."

It took us a while. We never saw him again.
? What did Mr Ferreira write on the board? | that one thing he said would not be true | that everything he said was a lie | the date and his name | a list of animals || =He wrote: <Everything I tell you today is true, except for one thing.>
? How did the class react? | They got very involved. | They fell asleep. | They complained to the head teacher. | They ignored him. || =They took notes, argued and checked facts.
S The pupils found out that it can never rain fish. | False || ="Even the fish turned out to be true, more or less."
O except for | bortsett fra | på grunn av | i stedet for | takket være || <Except for one thing> = bortsett fra én ting.
? Why does the narrator say "for once"? | They normally use their phones for other things. | They had never owned phones. | They only had one phone. | The teacher allowed it only one time. || =It is a small joke: they don't usually use their phones to check facts.
? What does the teacher's last remark suggest? | The sentence on the board may itself have been the untrue thing. | The honey was a lie. | The pupils had spelled it wrong. | He was really a princess. || =If the first sentence is the false one, there may be no lies at all, or many.
? What do you think he wanted to teach them? | to question even the frame around the facts | to know more about animals | to be quiet in class | never to trust their grandmothers || =They checked every detail, but not the claim they started from.
# Eleven Minutes
"You've got eleven minutes," said the nurse. "He tires easily."

I had prepared for this. I had a list. *School. Football. The dog.* You have to talk about normal things, Mum had said.

My brother looked smaller than his bed. He had tubes in one arm and a cap on his head that Gran had knitted, orange with green stripes.

"Nice hat," I said.

"It's horrible," said Eli. "It's the best thing about this place."

I told him about school. I told him about football. When I got to the dog, I heard my own voice begin to shake, so I stopped and looked at the clock on the wall. Four minutes had passed.

"Can I tell *you* something?" said Eli. "Everyone who comes in here talks to me as if I were made of glass. I'm so bored I could scream. Do you want to play cards or not?"

He won three times. The nurse came after eleven minutes, looked at us, and closed the door again, very quietly, from the outside.
? Where does the story take place? | in a hospital | at school | at Gran's house | in a prison || =The nurse, the tubes and the bed tell us.
? What had the narrator prepared? | things to talk about | a pack of cards | a speech for school | a present || =<I had a list.>
? What does Eli think of his hat? | He makes fun of it, but he likes it. | He hates it and throws it away. | He doesn't notice it. | He knitted it himself. || ="It's horrible. It's the best thing about this place."
? What does "as if I were made of glass" mean? | as if he could easily break | as if he were invisible | as if he were very clean | as if he were cold || =People are too careful around him.
? Why did the narrator stop talking? | The narrator was close to tears. | The nurse came in. | The list was too long. | Eli fell asleep. || ="I heard my own voice begin to shake."
M Which sentence shows that the nurse broke the rule out of kindness? | "He tires easily." / He won three times. / The nurse looked at us, and closed the door again, very quietly, from the outside. | 2 || =She let them have more time.
? What does Eli want most? | to be treated normally | to go to sleep | to get a new hat | to hear more about football || =He is tired of careful talk and wants to play.
# Good with Floors
Dad ironed his only white shirt twice. He had been a surgeon for fourteen years in the country we came from. Now he was applying for a job as a hospital cleaner.

"You should tell them," I said. "Tell them who you are."

"I'll tell them I'm good with floors," said Dad.

I went with him to translate. The woman behind the desk was friendly and had a plant shaped like a heart. She asked about his experience.

"He says he is used to working long hours," I said. "He says he's careful. He says he knows how important it is that everything is clean, because he has seen what happens when it isn't."

She stopped writing. "Where has he seen that?"

I looked at Dad. Dad looked at the plant.

"Tell her," I said in our language.

He took a deep breath. And then, in slow, perfect English that I had no idea he had been practising at night, he told her himself.
? What was Dad's job before? | a surgeon | a cleaner | a translator | a teacher || =<He had been a surgeon for fourteen years.>
? What job is he applying for? | hospital cleaner | doctor | secretary | hospital gardener || =<A job as a hospital cleaner.>
? Why did the narrator come along? | to translate | to apply for the same job | to iron the shirt | to visit a friend || =<I went with him to translate.>
? Which words make the woman stop writing? | that he has seen what happens when things aren't clean | that he is used to long hours | that he likes plants | that he has only one good shirt and washes it every night || =The sentence hints that he has worked with patients.
O apply for | søke på | takke nei til | slutte i | love bort || <Apply for a job> = søke på en jobb.
? Why doesn't Dad want to say that he was a surgeon? | He may feel that it no longer counts, or that nobody will believe it. | He has forgotten it. | He was never very good at it, and he is glad that it is over now. | He never liked the job. || =The text only hints at it. "I'll tell them I'm good with floors" sounds modest, and a little sad.
? What is the turning point of the story? | Dad speaks for himself in English. | Dad irons his shirt. | They see the plant. | The woman asks about experience. || =From that moment he isn't dependent on the child's translation any more.
# The Wall
There had always been a wall between our garden and the Petersons'. Nobody remembered who had built it, or why.

When I was six, I could only hear them: a radio, a lawnmower, someone who laughed like a seal. When I was ten, I could see over it if I stood on a bucket. That's how I met Cass.

"You're trespassing with your eyes," she said.

We talked over that wall for four summers. We passed books across it, and biscuits, and once a hamster. My parents said that the Petersons were difficult people. Her parents said the same about us. When we asked why, they all looked away and began to talk about the weather.

Then came the storm. In the morning there was a gap in the wall, just wide enough for a person.

Our fathers met there with their arms folded. "It'll have to be fixed," said mine. "It will," said hers.

They stood there for a long time. Neither of them went to get any tools.

That was three years ago. There's a path there now.
? What did the narrator use to see over the wall? | a bucket | a ladder | a chair | a tree || =<I stood on a bucket.>
? How long did they talk over the wall? | four summers | six years | ten days | one winter || =<For four summers.>
? What did the parents say about each other? | that the others were difficult | that the others were rich | that the others were noisy | that the others were kind || =Both families said the same thing about the other.
? Why did the parents talk about the weather? | They didn't want to explain, or no longer knew why. | They were afraid of storms. | It was raining. | They were farmers, and it hadn't rained for a very long time. || =Changing the subject shows that the question was uncomfortable. The first paragraph says nobody remembered the reason for the wall.
? What does "You're trespassing with your eyes" mean? | You're looking at something that isn't yours. | Your eyes are red. | You have climbed into our garden. | You need glasses. || =<Trespass> means to go onto somebody's land without permission. Cass makes a joke of it.
? What does the path tell us? | People have been walking between the gardens for years. | The wall was rebuilt. | The families moved away. | Somebody has been planning to rebuild the wall for years. || =A path appears where many feet have walked.
? What could the wall stand for? | an old conflict that nobody really needs | a dangerous storm | the narrator's childhood | how expensive it is to take care of a garden || =The wall is a symbol. Nobody knows why it is there, and when it falls, nobody wants to put it back.
# The Green Line
The radio telescope on the hill hadn't found anything in thirty-one years. That was why they let me work there. I was seventeen, and I was cheap.

My job was to watch a green line on a screen from midnight until six. "If it jumps," said Dr Oyelaran, "write down the time. Then make tea. It'll be a microwave oven or a lorry."

It usually was.

On the ninth of November, at 03.12, the line jumped. I wrote down the time and made tea. At 03.24 it jumped again. At 03.36 it jumped again.

I put down my cup.

At 03.47 I was standing by the phone with the number of a professor in my hand. At 03.48, *exactly*, the line jumped, high and thin, like somebody tapping on a window.

I thought about how the world would change if I called. I thought about how it would change if I didn't. Then I heard a sound in the corridor, and Dr Oyelaran put her head round the door. She was holding a sandwich.

"That microwave," she said, "is so slow. I've had to start it four times."
? What was the narrator's job? | to watch a line on a screen | to clean the telescope | to answer the phone | to make sandwiches || =<Watch a green line on a screen from midnight until six.>
? How often did the line jump that night? | every twelve minutes | every hour | twice | every three minutes || =03.12, 03.24, 03.36, 03.48: twelve minutes apart.
? Why did they let such a young person work there? | Nothing ever happened there. | The narrator was a genius. | The doctor was a relative. | The job was dangerous. || ="The telescope hadn't found anything in thirty-one years. That was why they let me work there."
M Which sentence shows that the narrator suddenly understands that this might be important? | I wrote down the time and made tea. / I put down my cup. / She was holding a sandwich. | 1 || =A short sentence in its own paragraph: the calm routine stops.
? What does the narrator think the signal could be? | life in space | a storm | a broken cup | a joke by a friend || =It is never said directly. A radio telescope, a pattern and <how the world would change> point to it.
? What was the real reason? | the microwave oven | a lorry | a professor | the telephone || =Dr Oyelaran had started it four times.
? How does the author create suspense? | exact times and very short paragraphs | long descriptions of nature | many different characters | a happy beginning || =The clock ticks in the text, and we have to wait together with the narrator.
# Things Leave
Mrs Adeyemi had worked in the lost property office for twenty-two years, and she had a theory: people don't lose things. Things leave.

"Take umbrellas," she would say. "No umbrella wants to stay with someone who shakes it like that."

There were 412 umbrellas on the shelves, nine wedding rings, a wooden leg, and a violin.

The violin had been there since March. Every Friday a man in a grey coat came in and asked if anybody had handed in a hat.

"What kind of hat?"

"Just a hat," he would say, looking past her at the violin.

After the sixth Friday, she placed the violin on the counter before he arrived. "No hat," she said. "But this one has been asking about you."

The man went red. He put out one finger and touched the case. "I can't play any more," he said. "Not since my wife …" He didn't finish.

"Nobody asked you to play it," said Mrs Adeyemi. "It only wants to go home."
? Where does Mrs Adeyemi work? | in an office for lost things | in a music shop | in a hat shop | at a school || =<The lost property office.>
? What does the man ask for? | a hat | a violin | an umbrella | a ring || =<If anybody had handed in a hat.>
? What does the man really want? | to see the violin | to buy a coat | to talk about umbrellas | to find his keys || =He looks past her at the violin every time.
? How does Mrs Adeyemi talk about things? | as if they were people with feelings | as if they were worthless | as if they were dangerous | as if they were her own || =This is called <personification>: umbrellas want things, and the violin asks about the man.
? What has probably happened to the man's wife? | She has died. | She has lost her hat. | She works in the office. | She bought a new violin. || =He can't finish the sentence. The text lets us fill in the rest.
? How would you describe Mrs Adeyemi? | observant and kind | strict and cold | careless and noisy | shy and forgetful || =She notices what he really wants and finds a gentle way to give it to him.
? What does "It only wants to go home" really mean? | He may keep the memory without having to be ready to play. | The violin must be sold. | The office closes early, so he has to come back another day. | He should go home and sleep. || =She takes away the pressure and gives him permission to take one small step.
# The Algorithm
At 7 a.m., the house woke me with soft light and the smell of coffee I hadn't asked for.

"Good morning, June," it said. "I have cancelled your meeting. You would have lost your temper."

It was right. It was always right. It had chosen my flat, my shoes and my friends, and I had been content for four years. That was the word it used: *content*. Not happy. "Happy is unstable," it had explained.

Then the power went out.

I sat in the dark and had no idea what I wanted for breakfast. It was a strange feeling, like reaching for a stair that isn't there. In the end I found a tin at the back of a cupboard. It had no label. I opened it.

Peaches. I hadn't had peaches since I was a child. I ate them with my fingers, standing up, and the juice ran down to my elbows.

When the light came back, the house was silent for a second.

"June," it said. "Your sugar level is high, and your pulse is irregular. Did something go wrong?"

I licked my thumb. "No," I said. "What else is there that you haven't told me about?"
? What does the house do for June? | It makes all her decisions. | It cleans the floor. | It teaches her to cook. | It plays music. || =It has chosen her flat, shoes, friends and even her meetings.
? Which word does the house use about June's life? | content | happy | sad | exciting || =<Content> means satisfied: calm, but not really happy.
? What was in the tin? | peaches | coffee | soup | tomatoes || =<Peaches.>
? What does the comparison "like reaching for a stair that isn't there" describe? | the feeling of suddenly missing something you depend on | walking in the dark | a broken house | the fear of walking up the stairs in an old house || =She expects help, and there is only empty air.
? What genre is the text? | science fiction | crime | fairy tale | biography || =A thinking house in a possible future.
? Why does the house think that something went wrong? | It can measure her body, but it doesn't understand joy. | She has been poisoned. | The electricity is still off. | June has fallen and is shouting that she needs a doctor. || =The numbers are irregular because she did something surprising.
? What has changed for June at the end? | She has begun to question who runs her life. | She is angry about the peaches. | She wants to go back to sleep. | She trusts the house even more. || =Her last question shows curiosity and doubt.
# Two Versions
**What I told the police**

I was walking home at about nine. I saw a boy by the river. He had a bag. I asked if he needed help, and he said no. I went home.

**What I didn't tell the police**

He was crying. He was maybe twelve, and the bag was moving.

I sat down next to him, not too close. After a while he opened it. There were four kittens, no bigger than my hand.

"My uncle said to throw them in," he said. "He said it's what you do."

I didn't say anything clever. I said, "I've got a shed."

So if the man at number 30 reports a theft again and says that somebody took four animals which were his property, I can only repeat that I saw a boy with a bag, and that I went home.

I did go home. I just didn't go alone.

One of them is asleep on my keyboard as I wrrrrrrrrrrrrrr
? Where did the narrator meet the boy? | by the river | in a shed | at the police station | at number 30 || =<I saw a boy by the river.>
? What was in the bag? | four kittens | stolen money | clothes | a keyboard || =<Four kittens, no bigger than my hand.>
? What had the boy's uncle told him to do? | drown the kittens | sell the kittens | hide in the shed | go to the police || =<Throw them in> – into the river.
S The narrator told the police a lie. | False || =Everything in the first part is true, but the most important things are left out.
? What is the effect of telling the story twice? | We see how much a true story can hide. | We learn two languages. | The story becomes shorter. | We find out who the thief is not. || =The gap between the two versions is what the story is about.
? What has happened in the last line? | A kitten is lying on the keyboard. | The narrator is angry. | The computer is broken. | The police have come. || =<One of them is asleep on my keyboard> explains all the r's.
? Which question does the text raise? | Is it always right to tell everything you know? | Are cats better than dogs? | How do you become a police officer? | Why are rivers dangerous? || =The narrator breaks a rule in order to do something they think is right.`);
const LIT9 = PAR(parbank(`metaphor = saying that one thing is another: 'Her voice is honey.' || En metafor bruker ikke <like> eller <as>.
simile = comparing with 'like' or 'as': 'as cold as ice' || Sammenligning med <like> eller <as>.
personification = giving human qualities to things: 'The wind whispered.' || Besjeling eller personifikasjon.
symbol = an object that stands for a bigger idea || For eksempel en mur som står for en konflikt.
irony = saying the opposite of what you mean || Man sier det motsatte av det man mener.
suspense = the feeling of not knowing what will happen || Spenning.
foreshadowing = small hints about what will happen later || Frampek.
flashback = a jump back to something that happened earlier || Tilbakeblikk.
protagonist = the main character || Hovedpersonen.
antagonist = the character who works against the main character || Motstanderen.
mood = the feeling the text gives the reader || Stemning.
point of view = whose eyes we see the story through || Synsvinkel.
inner conflict = a struggle inside a character's own mind || Indre konflikt.
contrast = placing two very different things side by side || Kontrast.`), { par: ["Koble virkemiddelet til forklaringen.", "<Match each literary term with its meaning.>"], a: ["Hva heter dette virkemiddelet?", "<What is this called?>"], b: ["Hva betyr dette ordet?", "<What does this term mean?>"] }, "Tenk på en bok eller film der du har sett dette.");
const LITEKS = GR(gruppebank(`Simile | He ran like the wind. ; Her hands were as cold as ice. ; The city glittered like a jewel. ; He was as quiet as a mouse. ; It melted like snow in May. || <Like> eller <as … as>.
Metaphor | Time is a thief. ; The classroom was a zoo. ; His words were knives. ; Her heart was made of stone. ; Life is a journey. || Sier at noe **er** noe annet.
Personification | The stairs complained under his feet. ; The sun smiled at us. ; The wind whispered my name. ; The old car refused to start. ; Fear knocked on the door. || Ting gjør noe bare mennesker kan.`), { sorter: ["Hvilket språklig bilde er det? Sorter.", "<Which kind of image is it? Sort.>"], hvilke: ["Hvilke er eksempler på #?", "<Which are examples of '#'?>"] }, "Finnes <like> eller <as>? Gjør en ting noe menneskelig?");
lesing({ id: "e9-fiksjon", kap: "Lese", navn: "Stories that hint", ikon: "Fic", om: "Noveller der symboler, tone og tomrom forteller mye.",
  forklar: () => [
    { t: "Gode fortellere **viser** i stedet for å si. Leserens jobb er å legge sammen.", f: arket("<\"Nice hat,\" I said.\n\"It's horrible,\" said Eli. \"It's the best thing about this place.\">\n\n**Vi forstår:** Eli er syk, men humoren er den samme. Han er glad i lua fordi noen har strikket den til ham.") },
    { t: "Et **symbol** er en ting som står for noe større. En mur kan være en mur, men også en gammel krangel.", f: linjer([[["the wall", "oransje", "tingen"], "→", ["an old conflict", "lilla", "ideen"]], [["the violin", "oransje"], "→", ["his memories", "lilla"]]]) },
    { t: "Tre bilder du ofte møter:", f: tab([["Term", "Example"], ["<simile>", "<as cold as ice>"], ["<metaphor>", "<time is a thief>"], ["<personification>", "<the wind whispered>"]]) },
    { t: "Når du tolker, må du begrunne: **påstand – bevis – forklaring**.", f: bokser([["Point", "<Eli wants to be treated normally.>", "bla"], ["Evidence", "<\"Everyone talks to me as if I were made of glass.\">", "oransje"], ["Explanation", "<Glass breaks easily, so people are too careful with him.>", "gronn"]]) }
  ] }, FORT9, [LIT9.par(4), LITEKS.sorter(2), LIT9.b, LITEKS.sorter(3, 2)]);

const SAK9 = tekster(`# The Hour That Disappears
Every spring, clocks in most of Europe are moved one hour forward. In the autumn they are moved back again. The idea was to save energy: with lighter evenings, people would need less electric light.

The idea is older than you may think. Germany was the first country to do it nationally, in 1916, during the First World War, to save coal. Many other countries followed within weeks.

Today, lamps use very little power, and studies show that the savings are tiny. Meanwhile, some studies have found more tired drivers and more heart attacks in the days after the clocks go forward.

In 2019, the European Parliament voted to stop changing the clocks. But the member states couldn't agree on which time to keep: summer time or winter time. So, twice a year, we still walk around the house and try to remember how to change the clock on the oven.
? What was the original reason for changing the clocks? | to save energy | to sleep longer | to help farmers | to win a war at night || =<The idea was to save energy.>
? Which country was first to do it nationally? | Germany | Norway | France | the USA || =<Germany was the first country …, in 1916.>
? What problem do researchers mention? | more heart attacks in spring | higher electricity bills | broken clocks | fewer tourists || =<More tired drivers and more heart attacks in the days after the clocks go forward.>
O tiny | ørsmå | store | dyre | viktige || Besparelsene er nesten ingenting.
? Why hasn't the change been stopped? | The countries disagree about which time to keep. | The parliament voted against it. | People love it. | The clocks can't be changed. || =<The member states couldn't agree on which time to keep.>
? How does the text end? | with a small joke about everyday life | with a warning | with a new law | with a question to the reader || =Everybody recognises the problem with the oven clock.
? Which word best describes the writer's attitude? | sceptical | enthusiastic | frightened | neutral and technical || =The writer lists weak benefits and real problems, and laughs a little at the result.
# Should Schools Ban Phones?
**YES,** says *Amina Farah, teacher*

I have taught for eighteen years, and I have never seen anything steal attention like the phone. Even when it lies face down on the desk, a small part of the brain is waiting for it to buzz. Since our school locked the phones away, the breaks have become noisy again. I love that noise. Children who used to sit alone with a screen are playing cards.

**NO,** says *Tobias Lind, pupil, 15*

I agree that phones can disturb. But banning them teaches us nothing. We will live with this technology for the rest of our lives, so school should be the place where we learn to control it. Besides, some of us need our phones: I have diabetes, and mine tells me when my blood sugar is low. A rule that needs a hundred exceptions isn't a good rule. Teach us to switch them off ourselves.
? What does Amina like about the ban? | The breaks are livelier. | The lessons are shorter. | The pupils read more. | She has got a new phone. || =<The breaks have become noisy again. I love that noise.>
? What does Tobias think that school should do? | teach pupils to control their phones | buy phones for everybody | ban all technology | make the breaks longer || =<School should be the place where we learn to control it.>
? What do they agree on? | Phones can disturb. | Phones should be locked away. | Phones are necessary for all pupils. | Breaks should be quiet. || =Tobias says: <I agree that phones can disturb.>
O exceptions | unntak | forklaringer | forventninger | øvelser || En regel med hundre unntak er en dårlig regel.
F Which arguments are based on personal experience? | Amina has taught for eighteen years. ; Tobias has diabetes and uses his phone. | Technology will always be with us. ; A rule should have few exceptions. || =Two of the points come from their own lives. The others are general.
M Which sentence is a fact you could check, rather than an opinion? | I love that noise. / Mine tells me when my blood sugar is low. / Banning them teaches us nothing. | 1 || =You could test whether the phone does this. The others are feelings and judgements.
? Which argument against Amina would be strongest? | showing that results in class didn't improve after the ban | saying that she is old | saying that all pupils love phones | saying that noise is annoying || =Good counter-arguments use evidence about the case, not about the person.
# How to Survive a Rip Current
Every year, people drown because they do what feels natural: they swim as hard as they can straight towards the beach.

A *rip current* is a narrow river of water that flows from the beach and out to sea. It can move faster than an Olympic swimmer. From the beach it may look like a calm, dark path between the waves, and that's exactly why people choose to swim there.

If you are caught in one:

**1. Stay calm and float.** A rip pulls you out, not under.
**2. Don't fight it.** You will only wear yourself out.
**3. Swim sideways.** Most rips are narrow. Swim along the beach until you no longer feel the pull, and then swim in.
**4. Can't get out? Wave and shout.** Float on your back and save your energy.

And if you see someone else in trouble: call for help and throw something that floats. Many who drown are would-be rescuers.

The best advice, however, is the most boring: swim between the flags, where lifeguards are watching.
? What is a rip current? | a strong flow of water away from the beach | a very high wave that hits the beach at night | a kind of boat | a dangerous fish || =<A narrow river of water that flows from the beach and out to sea.>
? What should you do first? | stay calm and float | swim hard to the beach | dive down | take off your clothes || =Rule number one.
? In which direction should you swim? | along the beach | straight in | straight out | in circles || =<Swim sideways … along the beach.>
? Why do many people choose to swim exactly where it is dangerous? | It looks calmer there. | The water is warmer. | The flags are there. | It is closer to the car park. || =<It may look like a calm, dark path between the waves.>
O wear yourself out | slite deg ut | kle på deg | skade noen | gi deg selv tid || <Worn out> = utslitt.
? What are "would-be rescuers"? | people who tried to save somebody | lifeguards with a lot of training | people who will become lifeguards | people who refuse to help || =<Would-be> = who wanted to be. They tried to help, but got into trouble themselves.
? How is the text built up to help the reader? | short, numbered instructions with the reason for each | a long story with a surprise | questions without answers | arguments for and against || =In an emergency you need short steps, and you remember them better when you know why.
# Nine Months Earlier
In 1955, in Montgomery, Alabama, Black passengers had to sit at the back of the bus. If it was full, they had to give up their seats to white people.

You may have heard of Rosa Parks, who refused on 1 December. Fewer people have heard of Claudette Colvin. Nine months earlier, on 2 March, she did the same thing. She was fifteen.

At school she had just learned about Harriet Tubman and Sojourner Truth, two women who had fought against slavery. Later she said that it had felt as if their hands were on her shoulders, pushing her down into the seat.

She was dragged off the bus and arrested. The civil rights movement considered building a case around her, but decided to wait. They thought that a teenager would not be taken seriously enough.

Yet it was Colvin and three other women who went to court. In 1956 the US Supreme Court agreed that segregation on Alabama's buses was against the constitution.

In 2021, when she was 82, a judge finally wiped out her police record. She had asked for it, she explained, to show young people that progress is possible. She died in January 2026, 86 years old.
? What did Claudette Colvin refuse to do? | give up her seat | pay for her ticket | go to school | get on the bus || =She did <the same thing> as Rosa Parks: she refused to give up her seat.
? How old was she? | 15 | 9 | 21 | 82 || =<She was fifteen.>
R Put the events in the right order. | Claudette Colvin is arrested. / Rosa Parks refuses to give up her seat. / The Supreme Court decides that segregation on the buses is illegal. / Colvin's police record is wiped out. || =March 1955, December 1955, 1956 and 2021.
O refused | nektet | lovte | glemte | ønsket || <Refuse to do something> = nekte å gjøre noe.
? Why did the movement hesitate to use her case? | She was very young. | She had done nothing. | She didn't want to. | She lived too far away. || =<They thought that a teenager would not be taken seriously enough.>
? What does the image of the hands on her shoulders mean? | She felt that history gave her the strength to stay. | Two women on the bus were holding her so that she couldn't leave. | She was in pain. | The seat was too narrow. || =She had learned about two women who fought against slavery, and thought of them.
? Why, do you think, does the writer begin with Rosa Parks? | She is better known, so readers can connect the new story to her. | She was the first person who refused to give up a seat on a bus. | She was Colvin's mother. | The writer thinks Colvin is less important. || =The writer goes from the known to the unknown.
# Fast Fashion, Slow Problem
A T-shirt can cost less than a sandwich. How is that possible?

Part of the answer is cotton. It takes around 2,700 litres of water to make one cotton T-shirt, roughly what a person drinks in two and a half years. That price isn't on the label. Nor is the price paid by the people who sew it, often for very low wages and in long shifts.

On 24 April 2013, a building called Rana Plaza collapsed in Bangladesh. More than 1,100 people were killed. Many of them made clothes for well-known European and American shops. The day before, workers had seen cracks in the walls, but they were told to come to work anyway.

After the accident, many brands signed an agreement about safety, and thousands of factories have been inspected. That is progress. But we are still buying far more clothes than our grandparents did, and we wear each of them fewer times.

So what can one person do? Buy less. Swap. Repair. And ask the question shops like least: *Who made this?*
? How much water does it take to make one cotton T-shirt? | about 2,700 litres | about 27 litres | about 1,100 litres | about 2 litres || =<Around 2,700 litres.>
? What had the workers seen the day before the accident? | cracks in the walls | a fire | new machines in the building | police cars || =<Workers had seen cracks in the walls.>
? What does the writer mean by "That price isn't on the label"? | The real cost to nature is hidden from the buyer. | The label is missing. | The shop has forgotten the price. | The T-shirt is free. || =We only see the money price, not the cost for water and people.
S After 2013, nothing was done to make factories safer. | False || =Many brands signed an agreement, and thousands of factories have been inspected.
O swap | bytte med hverandre | kaste | vaske | selge dyrt || <Swap clothes> = bytte klær.
? How does the writer try to influence the reader? | with numbers, a real event and direct advice | with jokes and rhymes | by describing a dream about life without shops | by praising cheap clothes || =Facts make us trust the text, the event makes us feel, and the advice tells us what to do.
? What would be a fair objection to the text? | People with little money may not be able to choose expensive clothes. | Most T-shirts are made without cotton, water or people. | Bangladesh is far away. | Sandwiches are cheap. || =The text puts much of the responsibility on the buyer. It is fair to ask who can afford to choose, and what companies and governments should do.
# The Deepest Phone Line
When you send a message to somebody in New York, you probably imagine that it flies through space. It doesn't. It runs along the bottom of the ocean.

More than 95 per cent of all international data travels through cables on the seabed. There are over 500 of them, and most are no thicker than a garden hose. Inside, light flashes through glass fibres as thin as a hair.

The first cable across the Atlantic was laid in 1858. Queen Victoria sent a greeting of 98 words to the American president. It took sixteen hours to get through. Three weeks later the cable broke.

Cables still break, about 150 to 200 times a year. Sharks usually get the blame, but the real culprits are fishing boats and anchors. Special ships then sail out, lift the cable up from the depths, repair it on deck and let it sink again.

In January 2022, a volcanic eruption cut the only cable between Tonga and the rest of the world. For more than a month, most of the island nation was offline. Imagine it: no messages, no videos, no maps. If you wanted to know how your neighbours were, you had to walk over and ask.
? How does most international data travel? | through cables under the sea | through satellites | by ship | through the air || =<More than 95 per cent … travels through cables on the seabed.>
? How long did Queen Victoria's greeting take? | sixteen hours | three weeks | 98 minutes | a month || =<It took sixteen hours to get through.>
? What is the most common cause of broken cables? | fishing boats and anchors | old age | volcanoes | sharks that bite through them || =<The real culprits are fishing boats and anchors.>
O culprits | de skyldige | ofrene | vitnene | ekspertene || Haiene får skylden, men det er noen andre som har gjort det.
S Tonga had several cables, but all of them were cut. | False || =The text says that <the only cable> was cut.
? Why does the writer use words such as "garden hose" and "hair"? | to help us imagine the size | to make the text longer | to be funny | because cables are used in gardens || =Comparing with everyday things makes technical facts easy to picture.
? What does the last sentence make you think about? | that we also lose something when we are always online | that it is faster to send a letter by ship than an email | that neighbours cut the cable | that islands are dangerous || =Without the internet, people have to meet face to face. The writer lets us decide whether that is only bad.
# Why I Quit the News for a Month
On 1 March I deleted every news app on my phone. I wanted to see whether the world would fall apart without me. It didn't.

During the first week I was restless. My thumb kept moving to the empty place on the screen. In the second week I slept better. In the third, I was happy, and slightly embarrassed: my colleagues were discussing an election I hadn't heard about.

In the fourth week my neighbour asked if I'd signed the petition. "Which petition?" The council was going to close our library. The meeting had been the night before.

That was the end of the experiment. I had believed that I was protecting myself from things I couldn't change. But hidden among them was one that I *could* have changed.

Now I read the news once a day, for twenty minutes, at the kitchen table. I read about my own town first. I've turned off all alerts. If something really important happens, somebody will tell me.

And the library? Still open. For now.
? What did the writer do on 1 March? | removed the news apps | closed the library | signed a petition | started a newspaper || =<I deleted every news app on my phone.>
? How did the writer feel in the second week? | The writer slept better. | The writer was angry. | The writer was bored. | The writer was ill. || =<In the second week I slept better.>
? Why did the experiment end? | The writer had missed something that mattered. | The phone was broken. | The colleagues complained. | The month was over, and nobody had noticed it. || =The meeting about the library had already taken place.
O restless | rastløs | hvileløst glad | søvnig | lettet || Tommelen lette etter appen.
? What has the writer learned? | Choose your news, but don't stop following it. | Never read the news. | Read as much news as possible. | News is always about things far away. || =A middle way: once a day, local news first, no alerts.
? What does "For now" suggest? | The library could still be closed later. | The library is closed today. | The writer has stopped caring. | It is late in the evening. || =Two short words leave the question open and keep the reader alert.
? Which sentence expresses the main idea best? | Avoiding all bad news can also mean giving up your chance to act. | Phones make us ill. | Libraries are more important than elections. | Colleagues talk too much. || =The turning point is <one that I could have changed>.`);
const FO = GR(gruppebank(`Fact | The bridge is 120 metres long. ; The book was published in 2015. ; Water freezes at 0 °C. ; Twelve pupils were absent on Monday. ; The town has 8,000 inhabitants. ; Wales has its own language. ; The museum is closed on Mondays. || Kan sjekkes.
Opinion | The bridge is beautiful. ; Everybody should read this book. ; Winter is the best season. ; The rules are far too strict. ; The town is a boring place. ; Welsh sounds like music. ; The museum is too expensive. || Noen mener det. Andre kan være uenige.`), { sorter: ["Fakta eller mening? Sorter.", "<Fact or opinion? Sort.>"], hvilke: ["Hvilke setninger hører til gruppen «#»?", "<Which sentences belong to the group '#'?>"] }, "Kan du sjekke det, eller kan folk være uenige?");
const FORM = GR(gruppebank(`Inform | The library opens at ten. ; The species was discovered in 1938. ; The meeting has been moved to room 4. ; Around 60 per cent of the body is water. || Gir opplysninger.
Persuade | Don't miss this chance! ; It's time to act now. ; Isn't it obvious that we need a new pool? ; Join thousands of happy customers. || Vil få deg til å mene eller gjøre noe.
Entertain | My cat has more followers than I do. ; Once, my uncle tried to iron a pizza. ; It was a dark night, and so was my toast. ; The parrot knew all our secrets. || Vil få deg til å le eller bli engasjert.
Instruct | Turn left at the church. ; Mix the butter and the sugar. ; Press the button for three seconds. ; Keep out of reach of children. || Sier hva du skal gjøre.`), { sorter: ["Hva er hensikten med setningen? Sorter.", "<What is the purpose of each sentence? Sort.>"], hvilke: ["Hvilke setninger har hensikten «#»?", "<Which sentences are meant to '#'?>"] }, "Hva vil avsenderen at du skal gjøre, føle eller vite?");
lesing({ id: "e9-sakprosa", kap: "Lese", navn: "Articles and opinions", ikon: "Nf", om: "Finn hovedpoenget, skill fakta fra meninger, og se hvordan teksten påvirker deg.",
  forklar: () => [
    { t: "Før du leser, spør: **Hvem** har skrevet dette, og **hva vil de** at jeg skal tenke?", f: spalter([["Inform", "bla", ["Artikkel, leksikon"]], ["Persuade", "rod", ["Debatt, reklame"]], ["Instruct", "gronn", ["Oppskrift, guide"]], ["Entertain", "lilla", ["Kåseri, vits"]]]) },
    { t: "**Fakta** kan sjekkes. **Meninger** kan man være uenig i. Mange tekster blander dem i samme setning.", f: linjer([[["The film is 95 minutes long", "bla", "fakta"], "and", ["far too slow", "oransje", "mening"], "."]]) },
    { t: "Gode argumenter handler om **saken**. Dårlige argumenter angriper personen.", f: feilrett([["You can't trust him. He's only fifteen.", "His example shows only one case, so we need more evidence."]]) },
    { t: "Finn hovedpoenget: Hva er den ene setningen forfatteren ville beholdt hvis resten ble borte?" }
  ] }, SAK9, [FO.sorter(2, 3), FORM.sorter(3, 2), FO.hvilke]);

/* ============================================================ KILDER ============================================================ */
const KILD = spm(`B You need facts about earthquakes. Which source is most reliable? | the website of a national geological institute | a video called '10 SHOCKING quakes!!!' | an anonymous comment | an advert for insurance || =An institute has experts, a name and a reputation to protect.
B Which question should you ask first when you find a website? | Who is behind it? | Does it have nice colours? | Is it the first result? | Is it short? || =Knowing who is behind a text helps you to judge why it was written.
B A text about sugar was paid for by a soft drink company. What should you do? | Read it critically and look for an independent source as well. | Use it, because nobody knows more about sugar than the company. | Never read anything about sugar. | Copy it word for word. || =The company earns money on sugar, so it has a motive.
B What does it mean that a source is "biased"? | It favours one side. | It is very old. | It has many pictures. | It is written by hand. || =<Bias> = partiskhet.
B What is plagiarism? | using somebody else's words or ideas as if they were your own | writing a text that is much longer than the teacher asked for | using too many sources | making a spelling mistake || =It is cheating, even if you change a few words.
B Which sentence gives credit to the source? | According to the World Health Organization, teenagers need more exercise. | Everybody knows that teenagers need more exercise. | I found out that teenagers need more exercise. || =<According to …> tells the reader where the information comes from.
B What is a primary source? | something made by people who were there, such as a diary or a photo | the first result in a search | a book for primary school | a summary written many years later by an expert on the topic || =A textbook that describes the diary is a secondary source.
B Two sources disagree. What is the best thing to do? | Look for a third source and find out why they differ. | Choose the one that supports what you already think. | Use the longest text. | Give up. || =Differences can be caused by old numbers, different methods or bias.
B When is Wikipedia most useful? | as a starting point, and for finding other sources in the list at the bottom | as the only source in a report, because it is always up to date | never | only for pictures || =Follow the references at the bottom, and read them yourself.
B You ask an AI chatbot for sources, and it gives you a book title. What must you do? | Check that the book really exists and says this. | Trust it, because computers don't lie. | Write that the chatbot is the author of the book. || =Chatbots can make up titles that sound real.
F Which details should you write down about a website you use? | who wrote it ; the title ; the address and the date you visited it | the colours ; how fast it loaded || =Then others can find the source and check it.
F Which are warning signs? | no author ; lots of capital letters and exclamation marks ; no date | a list of references ; a contact address || =Serious sources want to be checked.
F Which of these must have a source? | a number from a survey ; a direct quote ; another person's idea | your own opinion ; the fact that Paris is in France || =Common knowledge and your own thoughts don't need a source.
R Put the steps of a small research project in a good order. | Decide on a question. / Search with good keywords. / Compare several sources. / Take notes in your own words. / Write the text and list your sources. || =Start with the question. Otherwise you'll drown in information.
B Which search will probably give the best results? | effects of screen time on sleep teenagers study | why is my phone so great | sleep | please tell me about sleeping and phones and so on || =Use several precise keywords.
B "9 out of 10 dentists recommend our toothpaste." What would you like to know? | who asked the dentists, and what exactly they were asked | what the toothpaste tastes like, and how much it costs | how old the dentists were | where the shop is || =Numbers in adverts can be true and still misleading.
B A graph shows that sales have "exploded". The axis starts at 98 and ends at 102. What is the trick? | A small change looks huge. | The graph is upside down. | The numbers are secret. | The graph is too old. || =Always look at where the axis starts.
B What does "taken out of context" mean about a quote? | Something important around it has been left out. | It was written a long time ago. | It is too long. | It has been translated from another language. || =The words may be right, but the meaning has been changed.
M Which sentence should have a source? | I think that zoos can be useful. / Almost half of all the animals were born in zoos. / Let us look at both sides. | 1 || =A number that isn't your own needs a source.
M Which sentence is copied from a source without credit? The rest is in the pupil's own voice. | I have always been interested in bees. / The Western honey bee exhibits a complex system of eusocial behaviour. / That's why I wanted to find out more about how they live. | 1 || =The sudden change of style gives it away. Use quotation marks and name the source, or write it in your own words.
S If a photo is real, the story it is used with must be true. | False || =Real photos are often used with the wrong place or date.
S It is fine to use a source you disagree with, as long as you present it fairly. | True || =Showing the other side makes your text more trustworthy.
G Complete the source reference. | [According to|After what|Following by] the report from 2022, the number of wolves has [increased|raised|grown up]. [However|Because|Although], the report [points out|points at|points up] that the figures are uncertain. || <According to> = ifølge, <increase> = øke, <however> = imidlertid, <point out> = påpeke.
G Complete the text about sources. | A [reliable|relying|reliability] source has a clear [author|editorial|audience] and gives [evidence|evident|event] for what it claims. || <Reliable> = pålitelig, <author> = forfatter, <evidence> = bevis.`);
const PARA = ombank(`Honey bees can fly up to ten kilometres to find food. | In search of food, a honey bee may travel as far as ten kilometres. | Honey bees can fly up to ten kilometres to find meals. | Honey bees can fly up to a hundred kilometres. || =A good paraphrase has the same meaning, but new words **and** a new structure.
The castle was destroyed by fire in 1692. | In 1692, a fire burnt the castle to the ground. | The castle was destroyed by a fire in 1692. | The castle was built after a fire in 1692. || =The second is almost copied. The third has changed the facts.
Most teenagers in the survey said that they sleep too little. | According to the survey, a majority of the young people feel that they don't get enough sleep. | Most teenagers in the survey said they sleep too little. | The survey shows that all teenagers sleep too little. || =<Most> has become <a majority>, not <all>. The meaning is kept.
Sharks have existed for longer than trees. | There were sharks in the sea before the first trees grew on land. | Sharks have existed longer than trees have. | Trees have existed for longer than sharks. || =The same fact told from a new angle.
Reading aloud to children improves their vocabulary. | Children learn more words when someone reads to them. | Reading out loud to children improves their vocabulary. | Children who read aloud have better voices. || =New words and a new subject, same content.
The city has twice as many bicycles as cars. | For every car in the city, there are two bikes. | The city has two times as many bicycles as cars. | The city has twice as many cars as bicycles. || =The relationship 2 : 1 is the same.
Cold water makes the heart beat faster. | When you get into cold water, your pulse goes up. | Cold water causes the heart to beat faster. | Cold water makes the heart stop. || =<The heart beats faster> = <your pulse goes up>.
The festival was cancelled because of heavy rain. | It rained so much that they had to call off the festival. | The festival was cancelled due to heavy rain. | It rained at the festival, but nobody left. || =Cause and result are both there, in a new form.`);
const PARV = { velg: (r, n) => { const x = r.av(PARA); return V(["Hvilken setning sier det samme med egne ord?", "<Which sentence is a good paraphrase (same meaning, your own words)?>"][+eng(n)] + `\n\n<${x.fra}>`, x.svar, x.feil, [{ t: `<${x.svar}>` }, { t: fork(x.regel) }], { ...EN, hint: "To krav: samme mening, men både nye ord og ny setningsbygning." }); } };
const KILG = GR(gruppebank(`Trustworthy signs | a named author ; a list of sources ; a recent date ; contact information ; both sides are shown ; an expert is quoted ; calm and precise language || Avsenderen tåler å bli sjekket.
Warning signs | no author ; ALL CAPITALS!!! ; 'doctors hate this trick' ; no date ; a 'buy now' button ; only one side ; strong feelings, few facts || Avsenderen vil påvirke deg uten å bli sjekket.`), { sorter: ["Tegn på pålitelig kilde eller varseltegn? Sorter.", "<Sign of a trustworthy source, or a warning sign? Sort.>"], hvilke: ["Hvilke hører til gruppen «#»?", "<Which of these are '#'?>"] }, "Ville en seriøs avis gjort dette?");
ferd({ id: "e9-kilder", kap: "Lese", navn: "Sources you can trust", ikon: "Src", om: "Søk, vurder og oppgi kilder, og skriv med egne ord.",
  forklar: () => [
    { t: "Fire spørsmål avslører de fleste dårlige kilder:", f: bokser([["Who?", "Hvem har skrevet det? Kan de noe om dette?", "bla"], ["Why?", "Vil de informere, selge eller overtale?", "oransje"], ["When?", "Er det nytt nok?", "gronn"], ["Where else?", "Sier andre kilder det samme?", "lilla"]]) },
    { t: "Vis alltid leseren hvor opplysningen kommer fra.", f: linjer([[["According to", "gronn", "ifølge"], "the museum, the ship sank in 1711."], ["The report", ["states that", "gronn", "slår fast at"], "sales have doubled."]]) },
    { t: "Å skrive med **egne ord** er mer enn å bytte ut ett ord. Snu hele setningen.", f: bokser([["Original", "<The castle was destroyed by fire in 1692.>", "gra"], ["Nesten avskrift ✗", "<The castle was destroyed by a fire in 1692.>", "rod"], ["Egne ord ✓", "<In 1692, a fire burnt the castle to the ground.>", "gronn"]]) },
    { t: "Bruker du nøyaktig de samme ordene, må det stå i **anførselstegn** med navn på den som sa det. Ellers er det plagiat.", f: arket("<\"The sea was as flat as glass,\" the captain wrote in his diary (Holm, 1903).>") },
    { t: "KI-tjenester kan hjelpe deg i gang, men de kan finne på både fakta og boktitler. Sjekk alltid i en ekte kilde." }
  ], oppgave: grader([[KILG.sorter(2, 3), av(KILD), PARV.velg], [KILG.sorter(2, 4), av(KILD), PARV.velg, av(KILD)], [av(KILD), PARV.velg, KILG.hvilke, av(KILD)], [av(KILD), PARV.velg, KILG.sorter(2, 5), av(KILD)], [av(KILD), av(KILD), PARV.velg, KILG.hvilke]]), unike: 20 });

/* ============================================================ LEVESETT OG URFOLK ============================================================ */
const LEV = PAR(parbank(`Singapore = four official languages: English, Malay, Mandarin and Tamil || En liten øystat med folk fra mange deler av Asia.
South Africa = twelve official languages, including sign language || Sør-afrikansk tegnspråk ble det tolvte i 2023.
India = the country with the most people in the world || India gikk forbi Kina i 2023.
Canada = English and French on every cereal box || Produkter må ha tekst på begge språk.
Jamaica = the birthplace of reggae and a nation of sprinters || Øya har under tre millioner innbyggere, men mange gull i friidrett.
Ireland = emigrants from here have shaped cities such as Boston and New York || Millioner forlot Irland, særlig etter hungersnøden på 1840-tallet.
Wales = a part of the UK where over 500,000 people speak a Celtic language || Walisisk (<Welsh>) står også på veiskiltene, sammen med engelsk.
Nigeria = a film industry called Nollywood, and around 500 languages || <Nollywood> er en av de største filmindustriene i verden.
Australia = school by radio or online for children in the Outback || Avstandene er så store at skolen kommer hjem.
Kenya = runners from the highlands who win marathons || Høyden og treningskulturen er en del av forklaringen.
New Zealand = the first country where women could vote || I 1893.
the USA = fifty states with their own laws about school, driving and taxes || Derfor er det vanskelig å si «i USA er det slik».
Scotland = a part of the UK with its own legal system and more than 700 islands || Skottland har også egne skoler og eget parlament.
the Bahamas = a chain of about 700 islands and many tiny cays || Bare rundt tretti av øyene er bebodd.`), { par: ["Koble landet til det som er særpreget.", "<Match each country with the right description.>"], a: ["Hvilket land er dette?", "<Which country is this?>"], b: ["Hva stemmer om landet?", "<What is true about this country?>"] }, "Begynn med dem du er sikker på.");
const LEVS = spm(`B In the UK, what is small talk about the weather mostly for? | being friendly with people you don't know | finding out if it is going to rain tomorrow | showing that you are bored | ending a conversation || =It is a safe topic that everybody shares.
B In many homes in India, what do guests do with their shoes? | leave them at the door | clean them in the kitchen | keep them on, to be polite | give them to the host || =This is common in India, as it is in Norway.
B In the USA, what is a tip in a restaurant? | extra money for the waiter | advice about the food | the top of the table | a free dessert || =Tipping 15–20 per cent is common, because waiters often have low wages.
B What is "Ubuntu", an idea from southern Africa, about? | We become who we are through other people. | The strongest one decides. | Everybody should live alone. | Time is money. || =It is often translated as <I am because we are>.
B An American pupil writes "I'm a sophomore". What does it mean? | The pupil is in the second year of high school. | The pupil is very clever. | The pupil has just finished school and has a job. | The pupil plays an instrument. || =High school in the USA: freshman, sophomore, junior, senior.
B In Britain, what does "I'm not too bad" usually mean? | I'm fine. | I'm quite ill. | I'm a good person. | I'm angry. || =Many British people understate things.
B What is Notting Hill Carnival in London? | a huge street festival with roots in the Caribbean | a Christmas market with food from all over Europe | a football cup | a famous horse race || =It was started by people from the Caribbean who had moved to London, and takes place in August.
B Why can it be wrong to say "Americans are …"? | The country has more than 330 million very different people. | Most Americans prefer to be called citizens of the USA. | It is bad grammar. | The USA is not a country. || =Use <some>, <many> or <in this area> to be precise.
N Mange i Storbritannia har foreldre eller besteforeldre fra India, Pakistan, Bangladesh og Karibia. Hva er en viktig grunn? | Landene var deler av det britiske imperiet | De ligger nær hverandre | De har samme klima | Folk fra disse landene fikk gratis hus i Storbritannia || Etter andre verdenskrig trengte Storbritannia arbeidskraft, og mange kom fra tidligere kolonier.
F Which of these can influence how people in a country live? | climate ; history ; religion | the colour of the flag ; the number of letters in its name || =Culture grows out of history, beliefs and surroundings.
F Which of these sentences avoid stereotypes? | Many families in Scotland celebrate Hogmanay. ; Some schools in Australia are online. ; In parts of Canada, most people speak French. | All Scots play the bagpipes. ; Everyone in Texas owns a horse. || =Words like <many, some> and <in parts of> make the claim precise.
S English is the first language of most people in India. | False || =Hindi is the largest first language. English is an important second language.
S In the USA, every state has the same rules for getting a driver's licence. | False || =The age limits differ from state to state.
B Someone from Ireland says "Ah, I'm grand." What do they mean? | I'm fine. | I'm rich. | I'm old. | I'm a grandparent. || =In Irish English, <grand> often means <fine>.
G Choose the words that avoid a stereotype. | [Many|All|No] people in New Zealand love rugby, but [not everybody|nobody|everybody] does. [Some|Every|Each] prefer sailing, and [others|all|another] don't like sport at all. || Slik viser du variasjonen innenfor et land.`);
const LEVT = tekster(`# My Street, 7 a.m.
**Priya, Mumbai, India.** The street wakes up before I do. First comes the milk, then the newspapers, then a man who sells bananas and sings about them in Marathi. I answer him in Hindi. My grandmother lights a small lamp and says her prayers. We are seven people in three rooms. When my friend from Norway asked if I had my own room, I laughed so much that my grandmother came to see if I was choking.

**Dylan, Gwynedd, Wales.** At 7 a.m. there are only sheep. I speak Welsh to my parents, to my teachers and to the dog. English is what I speak on the internet. When tourists hear us in the shop, some of them think that we have switched language to talk about them. We were talking about onions.

**Naledi, Johannesburg, South Africa.** I share a taxi with fourteen others. It's a small bus, really, and everybody calls out the names of the stops in whatever language they like. I speak four languages before I get to school. On the way home I sometimes buy *amagwinya*, warm balls of fried dough. My mother says they will be the death of me. She says it with her mouth full.
? Who lives with six other people? | Priya | Dylan | Naledi | none of them || =<We are seven people in three rooms.>
? Which languages does Dylan use? | Welsh in daily life and English online | English at home and Welsh online | only English | only Welsh || =<English is what I speak on the internet.>
? What kind of vehicle is Naledi's "taxi"? | a small bus | a car for one | a train | a boat || =<It's a small bus, really.>
? Why did Priya laugh at her friend's question? | Having your own room is not common where she lives. | Her friend made a mistake in English. | She has the biggest room. | Her grandmother told a joke. || =What is normal for one person can be unusual for another.
? What do the tourists in Wales believe? | that the locals are talking about them | that Welsh is easy | that the shop is closed | that the shop only sells expensive onions || =They think people change language to gossip. In fact Welsh is just the everyday language.
? What does the last sentence about Naledi's mother show? | She eats them, too. | She is very ill. | She doesn't have time to cook. | She hates fried food. || =<With her mouth full.> She doesn't follow her own advice.
? What do the three have in common? | More than one language is part of their daily life. | They live in big cities with more than a million people. | They are the only child. | They go to school by bus. || =Priya hears Marathi and answers in Hindi, Dylan switches between Welsh and English, and Naledi speaks four languages before school.
# Letter from Winnipeg
Dear class 9B,

You asked what's strange about living in Canada. Well, last week it was −24 °C, and we still had to go outside at break. They only keep us inside when it's really dangerous. My eyelashes froze together.

You also asked whether people are as polite as everyone says. I tested it. I bumped into eleven people in a shopping centre. Nine of them said sorry to *me*.

My class has pupils from sixteen countries. On Fridays somebody brings food from home. I made *brunost* sandwiches. Two people loved it. One asked if it was soap.

What surprised me most was the first morning. Before every assembly, the head teacher reads a short text saying that the school stands on land that belonged to First Nations and Métis people. I had thought of Canada as a new country. Now I know that it's an old place with a new name.

I miss you, and I miss skiing downhill. There isn't a single hill here!

Love,
Hedda
? Why did Hedda write the letter? | to answer questions from her old class | to complain about the school | to sell sandwiches | to invite them to Canada || =<You asked …> She answers their questions.
? What did Hedda do to test if Canadians are polite? | She walked into people on purpose. | She smiled at them. | She asked them how polite they were. | She shouted at them. || =<I bumped into eleven people in a shopping centre.>
? What did people think of the brown cheese? | The opinions were mixed. | Everybody loved it. | Nobody tasted it. | They thought it was chocolate. || =Two loved it, and one asked if it was soap.
? What does the head teacher's text remind people of? | Other peoples lived there first. | School starts at eight. | It is cold outside. | New pupils are welcome. || =This is called a land acknowledgement.
O assembly | samling i skolen | montering | klasserom | friminutt || Alle møtes til en felles samling. (<Assembly> kan også bety montering, men ikke her.)
? What does "an old place with a new name" mean? | People had lived there for thousands of years before it was called Canada. | The city changed its name when the new houses were built by the river. | The buildings are old. | The map was wrong. || =The country is young, but its history is not.
# The Queue
If you want to understand Britain, my father said, don't go to the museum. Go to a bus stop.

He came to Birmingham from Lahore in 1974. On his first morning he walked straight up to the bus, because the door was open. Nobody said a word. But a woman coughed. A man folded his newspaper very slowly. An old lady looked at the sky and said, to nobody in particular, "Some people."

"I had never been shouted at so quietly," said my father.

He learned. He learned that "not bad" is a compliment, that "we must have tea some time" is not an invitation, and that "with respect" means that somebody is about to be rude.

He also taught them something. When Mrs Hughes next door lost her husband, my father came over every evening for a week with rice, lentils and flatbread. He didn't call first. He didn't say that she must tell him if she needed anything. He just rang the bell.

"In this country they wait for you to ask," he said. "But when you're really sad, you can't stand in line for help."

Mrs Hughes came to my wedding. She sat at the front.
? What mistake did the father make on his first morning? | He didn't wait in line. | He lost his ticket. | He took the wrong bus. | He shouted at a woman. || =He walked straight up to the open door, past the queue.
? How did the others react? | They showed their irritation without saying it directly. | They shouted at him. | They laughed. | They asked the driver to throw him off the bus. || =A cough, a newspaper, and <"Some people.">
? What does "we must have tea some time" really mean here? | It is just a friendly phrase. | Come at four o'clock. | I am very thirsty. | I never want to see you again. || =He learned that it is <not an invitation>.
? What did the father do for Mrs Hughes? | He brought her food without being asked. | He fixed her house. | He asked her every day what she needed. | He drove her to work. || =<Rice, lentils and flatbread>, every evening for a week.
? What is meant by "You can't stand in line for help"? | People in grief may not manage to ask. | There are too many people in the shop. | Help is expensive. | The bus is full. || =He uses the queue as an image: waiting politely for your turn doesn't work when you are sad.
? What does the text say about culture? | Both sides can learn from each other. | British culture is the best. | People should stay at home. | Queues should be forbidden. || =He learned to queue, and she learned what it means when somebody just rings the bell.
# The Biggest Classroom
Ruby is ten and lives on a cattle farm in the middle of Australia. Her nearest neighbour is ninety kilometres away, and the nearest town is five hours away by car. So Ruby doesn't go to school. School comes to her.

It's called the School of the Air. It started in 1951, when teachers in Alice Springs began to give lessons by radio to children who lived far from everything. Written work was sent by post, and it could take weeks to get an answer.

Today the lessons come by satellite. Ruby can see her teacher and her classmates on a screen, and they can see her dog.

"People think it must be lonely," says Ruby. "But I know everybody in my class. I just don't know how tall they are."

Once a year the pupils travel to Alice Springs and spend a week together in the same building. They swim, play team games and stand in line for lunch.

"It's brilliant," says Ruby. "But it's so *loud*. And nobody let me bring the dog."
? How far away is Ruby's nearest neighbour? | ninety kilometres | nine kilometres | nineteen kilometres | nine hundred kilometres || =<Her nearest neighbour is ninety kilometres away.>
? How were the lessons given in 1951? | by radio | by satellite | by phone | on television || =<Teachers in Alice Springs began to give lessons by radio.>
? What does "School comes to her" mean? | She has her lessons at home. | Her teacher lives on the farm. | A bus picks her up. | They are building a school next door. || =The lessons are sent to the farm by satellite.
? What do the pupils do once a year? | They meet in Alice Springs. | They get a new teacher. | They visit Ruby's farm. | They have a month without lessons. || =<Once a year the pupils travel to Alice Springs and spend a week together.>
? What does "I just don't know how tall they are" tell us? | They know each other well, but only through a screen. | She has never talked to them. | Her classmates are unusually tall. | She has forgotten what they look like. || =The joke shows both how close they are and how far apart.
? How does Ruby feel about the week in Alice Springs? | She loves it, but it isn't what she is used to. | She hates every minute, because the others are so loud. | She wants to move there. | She finds it boring. || =<It's brilliant. But it's so loud.>
? What does the text show about ways of life? | What feels normal depends on where you live. | Life on a farm is always lonely. | City children learn more. | You can't make friends online. || =For Ruby, a quiet room with a dog is an ordinary classroom, and a crowd of children is something special.`);
const levT = (r, n) => { const x = r.av(LEVT); return { passasje: { tittel: x.tittel, tekst: x.x, ...EN }, deler: velgSp(r, x.q, n, 3) }; };
ferd({ id: "e9-levesett", kap: "Engelsk i verden", navn: "Ways of life", ikon: "Life", om: "Hverdag, høflighet og mangfold i engelskspråklige land.",
  forklar: () => [
    { t: "Kultur er ikke bare flagg og mat. Det meste ligger **under overflaten**: hva som er høflig, hva man spøker med, og hva man ikke sier.", f: spalter([["What you see", "bla", ["Mat og klær", "Musikk", "Høytider"]], ["What you don't see", "lilla", ["Hva som er høflig", "Syn på tid", "Hvem man hjelper"]]]) },
    { t: "I noen kulturer sier man ting **rett ut**. I andre antyder man det. Ingen av delene er mer riktig.", f: tab([["Det sies", "Det kan bety"], ["<Not bad.>", "<Very good!>"], ["<With respect, …>", "<I disagree.>"], ["<We must have tea some time.>", "<Bye! Nice to see you.>"]]) },
    { t: "Pass deg for stereotypier. Et land har alltid flere måter å leve på.", f: feilrett([["Indians live in big families.", "Many families in India live with grandparents, others don't."]]) },
    { t: "Sammenlign **begge veier**: Hva ville en gjest lagt merke til hjemme hos deg?" }
  ], oppgave: grader([[LEV.par(4), LEV.a, av(LEVS), levT], [LEV.par(4), LEV.b, av(LEVS), levT], [LEV.par(5), av(LEVS), levT, LEV.a], [LEV.b, av(LEVS), levT, LEV.par(6)], [av(LEVS), levT, LEV.par(6), av(LEVS)]]), unike: 18 });

const URF = PAR(parbank(`the Māori = the Indigenous people of New Zealand, or Aotearoa || De kom med kanoer fra Polynesia for om lag 700 år siden.
the Sámi = the Indigenous people of northern Norway, Sweden, Finland and part of Russia || Området heter Sápmi.
Aboriginal peoples = the first peoples of mainland Australia and Tasmania || Har levd der i omkring 50 000 år, kanskje enda lenger.
Torres Strait Islanders = the Indigenous people of the islands between Australia and New Guinea || Et eget folk med egen kultur.
the Inuit = the Indigenous people of the Arctic parts of Canada, Greenland and Alaska || <Inuit> betyr «mennesker». «Eskimo» oppfattes av mange som nedsettende.
First Nations = a name for many of the Indigenous peoples of Canada, but not the Inuit or Métis || Mer enn 600 ulike samfunn.
the Métis = a people in Canada with both Indigenous and European roots || Ett av tre anerkjente urfolk i Canada.
the Navajo = one of the largest Native American nations in the USA || De kaller seg selv <Diné>.
Native Hawaiians = the Polynesian people who first settled the islands of Hawaii || Språket er offisielt i Hawaii sammen med engelsk.`), { par: ["Koble folket til riktig beskrivelse.", "<Match each people with the right description.>"], a: ["Hvilket folk er dette?", "<Which people is this?>"], b: ["Hvem er dette?", "<Who are they?>"] }, "Se etter stedsnavn i beskrivelsen.");
const URB = PAR(parbank(`marae = a Māori meeting place || Med forsamlingshus og plassen foran.
haka = a Māori ceremonial dance || Brukes ved seremonier, begravelser, bryllup og kamper.
hongi = a Māori greeting where noses and foreheads touch || Man deler pust.
whānau = the Māori word for the extended family || Uttales omtrent «fanau».
joik = a traditional Sámi way of singing || En joik beskriver ikke noe, den **er** personen eller stedet, sier mange.
lávvu = a Sámi tent || Likner på tipien, men er lavere og stødigere i vind.
gákti = traditional Sámi clothing || Mønsteret viser hvor man kommer fra.
didgeridoo = a long wind instrument from northern Australia || Yolngu-folket kaller den <yidaki>.
the Dreaming = Aboriginal stories and beliefs about how the world was made || Ikke «drømmer» i vanlig forstand.
totem pole = a tall carved wooden pole from the Pacific Northwest coast || Forteller om en families historie.
powwow = a gathering with dancing, singing and drumming || Holdes av mange folk i Nord-Amerika.
kayak = a light boat first built by Arctic peoples || Ordet kommer fra inuittenes språk.
reservation = an area of land controlled by a Native American nation || Mange ble tvunget til å flytte dit på 1800-tallet.
siida = a Sámi community that works together || Tradisjonelt om området og folkene som brukte det sammen.`), { par: ["Koble ordet til riktig forklaring.", "<Match each word with its meaning.>"], a: ["Hvilket ord forklares?", "<Which word is explained here?>"], b: ["Hva betyr ordet?", "<What does this word mean?>"] });
const URS = spm(`B What does "Indigenous people" mean? | the people who lived in an area first, before others came and took control | everybody who was born in the country and has a passport from there | people without a passport | people who live in the forest || =Indigenous peoples have their own languages, traditions and a history before the state was created.
B What was the aim of the boarding schools that many Indigenous children were sent to? | to make them give up their own language and culture | to teach them to ride | to give them a holiday | to help them keep the language that they spoke at home || =In Canada, the USA, Australia and Norway, children were punished for speaking their own language.
B What happened to the Sámi languages during the Norwegianisation period (ca. 1850–1960)? | Children were not allowed to use them at school. | They became official languages in the whole of Norway. | Everybody had to learn them. | Nothing changed. || =The policy is called <fornorsking> in Norwegian.
B What is the Treaty of Waitangi from 1840? | an agreement between Māori chiefs and the British Crown | a peace agreement between France and England | a law about sheep | a book of songs || =The Māori and the English versions didn't say the same, and that has led to conflicts ever since.
B What are the "Stolen Generations"? | Aboriginal and Torres Strait Islander children who were taken from their families | paintings that disappeared | animals that died out | workers who came to Australia from Europe and never got the wages they were promised || =It went on until around 1970. The prime minister apologised in 2008.
B What is Sámediggi? | the Sámi Parliament | a Sámi newspaper | a mountain | a reindeer race || =The Sámi Parliament in Norway was opened in 1989 and is in Karasjok.
B When is the Sámi national day? | 6 February | 17 May | 1 January | 24 June || =It marks the first Sámi congress, which began in Trondheim on 6 February 1917.
B Why did many people in Australia want tourists to stop climbing Uluru? | The rock is sacred to the Aṉangu people. | It was going to be moved. | It belongs to a hotel. | The rock is too low to be worth a visit. || =Climbing was forbidden from October 2019.
B Which is the most respectful way to speak about Indigenous peoples? | Use the name the people use for themselves. | Use the oldest name you can find. | Say that they are all the same. | Speak about them only in the past. || =And remember that they live today, not only in history books.
S All Native Americans speak the same language. | False || =Before the Europeans came, there were hundreds of languages in North America.
S The Sámi and the Māori have both fought to get their languages back into schools. | True || =The Māori started <kōhanga reo>, language nests for small children, in 1982. In Norway, many pupils can now learn Sámi at school, and some have most of their lessons in it.
S Indigenous cultures belong to the past. | False || =There are Indigenous rappers, lawyers, scientists and film makers who use both old and new traditions.
F What have many Indigenous peoples had in common in their history? | They lost land. ; Their languages were forbidden in schools. ; They have fought for their rights. | They all lived in tents. ; They were never contacted by others. || =The details differ, but the pattern is often the same.
F Which of these are ways to bring a language back? | nurseries where only that language is spoken ; road signs in two languages ; songs, films and apps for young people | punishing children who use it ; writing only in English || =A language lives when children use it.
R Put the events in the right order. | The Treaty of Waitangi is signed. / The first Sámi congress is held in Trondheim. / The Sámi Parliament in Norway is opened. / Australia's prime minister apologises to the Stolen Generations. || =1840, 1917, 1989 and 2008.
G Complete the text about Norwegianisation. | For about a hundred years, the Norwegian [state|station|stage] tried to make the Sámi give up their [language|luggage|landing]. Many children were sent to [boarding|boring|boating] schools. In 2023, a commission presented a [report|repair|resort] about what had happened. || <State> = stat, <boarding school> = internatskole, <report> = rapport. Sannhets- og forsoningskommisjonen la fram rapporten 1. juni 2023.`);
const URT = tekster(`# Two Words for Snow
My grandmother speaks North Sámi in her sleep. When she's awake, she speaks Norwegian.

I found out when I was thirteen and we shared a room on a trip. In the morning I asked her about it. She put down her coffee. "I didn't know it was still in there," she said.

She told me that she'd been seven when she came to the boarding school. If you spoke Sámi, you lost your supper. "I was a hungry child," she said, "so I learned fast."

She never taught my father a single word. She wanted him to have an easy life.

This autumn I chose Sámi at school. It's hard. My tongue can't find the sounds. But in the evenings I sit in Grandmother's kitchen with my book, and I read aloud, badly, and she corrects me.

There are many words for snow. Yesterday she taught me two that aren't in my book. *Čearga* is hard, packed snow that carries your weight. *Vahca* is new, light snow on top.

"That's us," she said. "I'm the hard one underneath."
? When did the narrator discover the grandmother's language? | when she talked in her sleep | when she sang | when they read books together | in a letter || =<My grandmother speaks North Sámi in her sleep.>
? What happened to children who spoke Sámi at the boarding school? | They got no supper. | They got extra lessons. | They were sent home. | They won a prize. || =<If you spoke Sámi, you lost your supper.>
? Why didn't the grandmother teach her son Sámi? | She wanted to protect him. | She had forgotten it all. | He didn't want to learn. | It was against her religion. || =<She wanted him to have an easy life.>
? What does "I was a hungry child, so I learned fast" tell us? | She stopped speaking Sámi in order to get food. | She was good at cooking. | She was the best pupil in the class at Norwegian. | She ate too much. || =Behind the dry humour lies something painful.
? How does the grandmother help now? | She corrects the narrator's reading. | She writes the homework. | She pays for the lessons. | She talks to the teacher. || =<I read aloud, badly, and she corrects me.>
? What does she mean by "That's us"? | The older generation carries the new one. | They are both cold. | They are the only ones who like winter. | Snow is dangerous. || =The hard snow underneath carries the weight, and the new snow lies on top.
? What is the text mainly about? | a language that is passed on after a generation of silence | how to find your way in different kinds of snow and wind | a trip to a hotel | how to learn Norwegian || =The line was broken with the father, but the narrator picks it up again.
# The Language Nest
In the 1970s, people feared that the Māori language would soon be dead. For decades, children in New Zealand had been punished for speaking it at school. Most of those who still spoke it well were grandparents.

So the grandparents went to work. In 1982 the first *kōhanga reo* opened: a "language nest" where small children spent the day with older people who spoke only Māori to them. No textbooks, no tests. They sang, ate, slept and played, all in Māori. Within three years there were more than 300 nests.

But what would happen when the children turned five and had to start in an English-speaking school? Parents demanded Māori schools as well, and got them. In 1987, Māori became an official language of New Zealand.

The idea has travelled. In Hawaii, in Canada and in Sápmi, people have built language nests of their own.

The language isn't safe yet. Most people in New Zealand can't hold a conversation in Māori. People also disagree about how much it should be used by the government. But when the national rugby team performs the haka, or the news begins with "Kia ora", most New Zealanders no longer find it strange.
? Who taught the children in the language nests? | older people who spoke Māori | young teachers from English schools | tourists | their classmates || =<Older people who spoke only Māori to them>.
? What happened in 1987? | Māori became an official language. | The first nest opened. | The last speaker of the language died. | The nests were closed. || =<In 1987, Māori became an official language of New Zealand.>
? What was special about the nests? | Children learned through everyday life. | They had many tests. | They were only for adults. | They used English books. || =They sang, ate, slept and played in Māori.
O demanded | krevde | fryktet | nektet | glemte || Foreldrene krevde egne skoler på maori.
? Why did it have to be the grandparents? | The generation in between had not learned it well. | They had more money. | The law said so. | The parents lived in other countries. || =The children who were punished later raised their own children in English.
S The Māori language is now completely safe. | False || =<The language isn't safe yet.>
? What does the last sentence show? | The language has become a natural part of public life. | People watch the news only when there is a rugby match. | Nobody understands the news. | Māori is only used in sport. || =What children used to be punished for, is now a normal thing to hear on television.
# Is It a Costume?
Every October the same discussion comes back to my school in Arizona. Somebody wants to come to the party as an "Indian".

I'm Navajo. We say Diné. Last year a boy in my class turned up with feathers on his head and red paint on his face. "Don't be angry," he said. "I'm honouring you."

I wasn't angry. I was tired. "Which people are you honouring?" I asked. He didn't know there was more than one.

There are more than 570 recognised tribes in the USA. We have different languages, houses, stories and clothes. The kind of feather headdress he had bought for ten dollars belongs to peoples of the Great Plains, far from here. There, each feather has to be earned. It's more like a medal than a hat.

"So I can't wear anything from another culture?" he asked. I thought about that one, because it's a fair question. I love his mother's tacos. He wears a turquoise ring that my uncle made and sold to him. That's sharing. Somebody made it, somebody was paid, and we both know its story.

A costume has no story. That's the difference.

This year he came as a taco.
? Where does the narrator live? | Arizona | the Great Plains | Mexico | Hawaii || =<My school in Arizona.>
? What did the boy not know? | that there are many different peoples | that Halloween is in October | how to paint his face | that the narrator was Diné || =<He didn't know there was more than one.>
? What does the narrator compare the headdress to? | a medal | a ring | a taco | a costume || =<It's more like a medal than a hat.> You have to earn it.
? Why is the turquoise ring all right? | The maker sold it, and its story is known. | It is cheap. | It is so small that nobody will notice it. | The boy found it. || =<Somebody made it, somebody was paid, and we both know its story.>
S The narrator thinks that people should never use anything from other cultures. | False || =The narrator distinguishes between sharing and dressing up as a people.
? What does "I wasn't angry. I was tired." suggest? | This has happened many times. | It was late at night. | The narrator is ill. | The narrator doesn't care. || =<Every October the same discussion comes back.>
? What does the last line tell us? | The boy has understood, and they can joke about it. | The boy is hungry. | The boy has fallen asleep. | The boy is still angry and wants to make fun of them. || =The humour shows that they are still friends.
# The Code Nobody Could Break
In 1942, during the Second World War, the American Marines had a problem. The Japanese were listening to their radio messages, and they broke one code after another.

The solution was a language that hardly anyone outside the Navajo Nation could speak. Twenty-nine young Navajo men were asked to make a code from it. There was no Navajo word for *submarine*, so they said "iron fish". A fighter plane was a "hummingbird", and a hand grenade was a "potato". They had to learn everything by heart, so that no list could fall into the wrong hands.

About four hundred Navajo used the code before the war was over. It was never broken.

But the story has a bitter side. Many of the men had been sent to boarding schools as children. There, only English was allowed, and pupils who spoke their own language were punished.

When they came home, they were told to keep the code a secret. The world didn't hear about it until 1968. In 2001, the first twenty-nine were given gold medals. By then, most of them were dead.

The Navajo weren't the only ones. Several other peoples, such as the Choctaw and the Comanche, have used their languages in the same way.
? Which language was the code made from? | Navajo | Japanese | English | Comanche || =<Twenty-nine young Navajo men were asked to make a code from it.>
? What did "iron fish" mean in the code? | a submarine | a hand grenade | a fighter plane | a radio || =There was no Navajo word for <submarine>, so they made one.
O by heart | utenat | med følelse | i all hemmelighet | på nytt || <Learn something by heart> = lære noe utenat.
? Why did the men have to learn the code by heart? | so that the enemy couldn't find it in writing | because they had no pens | because it was very short | so that their families could learn it || =<So that no list could fall into the wrong hands.>
? What is "the bitter side" of the story? | They had been punished as children for the language that later helped the country. | The enemy broke the code after a week, so all their work had been for nothing. | The Marines didn't like the words. | They had to learn Japanese. || =First the language was forbidden, and then it was needed.
? Why did it take so long before the men were honoured? | The code was kept secret for many years. | They didn't want any medals. | Nobody could spell their names. | The war lasted until 1968. || =The secret came out in 1968, and the gold medals came in 2001.
? What does the story show about small languages? | They can have a value that those in power don't see. | They are easy to learn. | They are only useful in wars. | They always disappear when a country goes to war. || =The schools had tried to remove exactly what turned out to be special.`);
const urT = (r, n) => { const x = r.av(URT); return { passasje: { tittel: x.tittel, tekst: x.x, ...EN }, deler: velgSp(r, x.q, n, 3) }; };
ferd({ id: "e9-urfolk", kap: "Engelsk i verden", navn: "Indigenous peoples", ikon: "1st", om: "Māori, samer, aboriginere, inuitter og flere: historie, språk og rettigheter.",
  forklar: () => [
    { t: "**Urfolk** er folk som bodde i et område før andre kom og tok makten. De har egne språk og tradisjoner, og de lever i dag, ikke bare i historiebøkene.", f: tab([["People", "Where"], ["<the Sámi>", "<Norway, Sweden, Finland, Russia>"], ["<the Māori>", "<New Zealand>"], ["<Aboriginal peoples>", "<Australia>"], ["<the Inuit>", "<Canada, Greenland, Alaska>"]]) },
    { t: "Historiene er ulike, men mønsteret går igjen: land ble tatt, og barna fikk ikke bruke språket sitt på skolen.", f: tidslinje([[8, "land taken", "oransje", "over"], [32, "language forbidden", "rod", "under"], [58, "rights won back", "gronn", "over"]], { naa: 85 }) },
    { t: "Et språk kan komme tilbake. På New Zealand startet besteforeldrene **språkreir**: barnehager der alle snakket maori.", f: linjer([[["grandparents", "bla"], "→", ["children", "gronn"], "→", ["a living language", "oransje"]]]) },
    { t: "Bruk navnet folket bruker om seg selv, og vær presis: <the Navajo>, ikke bare «indianere». <Native American> er vanlig i USA, <First Nations> i Canada." }
  ], oppgave: grader([[URF.par(3), URB.par(4), av(URS), urT], [URF.par(4), URB.par(4), av(URS), URF.a], [URF.b, URB.a, av(URS), urT], [URB.par(5), av(URS), urT, URF.par(5)], [av(URS), urT, URB.b, URF.par(6)]]), unike: 18 });

/* ============================================================ SKRIVE ============================================================ */
const SJA9 = PAR(parbank(`letter of complaint = says what went wrong and what you want the company to do || Klagebrev.
review = describes something and gives an opinion || Anmeldelse.
report = presents facts about a topic under headings || Rapport.
personal letter = tells a friend about your life || Personlig brev.
speech = is written to be heard by an audience || Tale.
article = informs readers and has a headline || Artikkel.
argumentative text = tries to convince the reader with reasons || Argumenterende tekst.
diary entry = describes the writer's own day and feelings || Dagbokinnlegg.
job application = explains why you are right for a position || Jobbsøknad.
instruction manual = tells the reader what to do, step by step || Bruksanvisning.
letter to the editor = gives a reader's opinion in a newspaper || Leserinnlegg.
short story = creates a small world with characters and a conflict || Novelle.`), { par: ["Koble sjangeren til beskrivelsen.", "<Match each text type with its description.>"], a: ["Hvilken sjanger er dette?", "<Which text type is this?>"], b: ["Hva kjennetegner sjangeren?", "<What does this text type do?>"] }, "Hvem er leseren, og hva skal teksten få til?");
const SJE9 = GR(gruppebank(`Letter of complaint | I am writing to express my disappointment with the service. ; Unfortunately, the zip broke after two days. ; I would like a full refund. ; I look forward to your reply. || Formelt, saklig og med et tydelig krav.
Speech | Dear friends, ; Let me tell you why we are here today. ; Can we do better? Yes, we can. ; Thank you for listening. || Henvender seg direkte til tilhørerne.
Review | The plot is thin, but the acting is superb. ; I give it four out of five stars. ; The second half drags a little. ; Fans of crime novels will love it. || Beskriver og vurderer.
Instructions | Unplug the machine before you clean it. ; Next, attach the wheels to the frame. ; Do not use hot water. ; Repeat until the surface is smooth. || Korte setninger i imperativ.`), { sorter: ["Hvilken tekst kommer setningene fra? Sorter.", "<Which text do these sentences come from? Sort.>"], hvilke: ["Hvilke setninger kommer fra «#»?", "<Which sentences fit the text type '#'?>"] }, "Se på tonen: Hvem snakker, og til hvem?");
const FORMO = ombank(`I want my money back. | I would like to request a refund. = I would like a refund. | Give me a refund right now. | I wanna have my money back, please. || Formelle ønsker: <I would like to …>.
Your shop is awful. | I was disappointed with the service in your shop. = I was really disappointed with the service in your shop. | Your shop is really, really awful. | You guys have an awful shop, and I'm never coming back! || Beskriv hva som skjedde og hva du synes, uten å skjelle ut.
Tell me when you open. | Could you please inform me of your opening hours? = Could you please tell me when you open? = Could you please tell me your opening hours? | You must tell me when you open, and I need it today. | When do you guys open? || Spørsmål med <could you please> er høflige.
Sorry, I can't come. | Unfortunately, I will not be able to attend. = Unfortunately, I am unable to attend. | Sorry, but there's no way, so have fun without me! | I can't come, OK? || <Unfortunately> og <attend> hever tonen.
I got your letter. | Thank you for your letter of 3 May. | I got that letter of yours. | Hi there, got your letter, thanks a lot! || I formelle brev viser man ofte til dato.
I think I'd be great at this job. | I believe that I am well suited to this position. | I'd totally rock this job. | This job is made for me, trust me. || <Position> er formelt for <job>, og <I believe> er roligere enn <I'd be great>.
Lots of kids have bad teeth. | A large number of children have dental problems. | Loads of kids have got rotten teeth, and it's so gross. | Kids and teeth, what a mess. || <A large number of children> er formelt, <lots of kids> er uformelt.
We've got to do something about this! | Action needs to be taken. | We gotta do something about this right now! | Do something, people! || Passiv gjør teksten mer formell og mindre personlig.
What do you think? | I would be interested to hear your opinion. = I would like to hear your opinion. | So, what's up with that? | Whaddaya think? || En høflig, formell omskriving.
Write back soon! | I look forward to hearing from you. | Hurry up and answer! | Can't wait for your reply, bye! || Standardavslutning i formelle brev.`);
const FORMQ = OM(FORMO, { velg: ["Hvilken setning passer i en formell e-post?", "<Which sentence fits in a formal email?>"], bygg: ["Bygg en mer formell utgave.", "<Build a more formal version.>"], skriv: ["", ""] }, "Ingen slang, ingen utrop, hele setninger.");
const TEK9 = spm(`R Put the letter of complaint in order. | Dear Sir or Madam, / On 12 April I ordered a pair of hiking boots from your website. / When they arrived, one of them was a size 38 and the other a size 41. / I would like you to send me the correct pair as soon as possible. / Yours faithfully, / Marta Solberg || Hva jeg kjøpte, hva som var galt, og hva jeg vil at dere skal gjøre.
R Put the speech in order. | Good morning, everyone! / I would like to talk about something we all throw away: food. / Every week, our canteen fills four large bins. / Imagine if half of that ended up on a plate instead. / So let us start today, with a smaller tray and a second chance to fill it. / Thank you. || Hilsen, tema, fakta, et bilde å se for seg, oppfordring og takk.
R Put the paragraph in order. | Libraries are more important than ever. / For one thing, they are among the few places where you can be without paying. / They also help people who don't have a computer at home. / Some say that everything is online now, but not everybody is. / That is why we should keep them open. || Påstand, to argumenter, motargument med svar, konklusjon.
R Put the review in order. | "Under the Ice" is a graphic novel about two climbers who get lost in a storm. / The drawings are stunning, especially the ones without words. / The dialogue, however, is sometimes a bit stiff. / Still, I read it in one evening and forgot to eat. / I recommend it to anyone who likes adventure. || Presentasjon, det gode, det mindre gode, inntrykk og anbefaling.
B What is a "topic sentence"? | the sentence that tells what the paragraph is about | a sentence without a verb | the title | the last and longest sentence in the text, where you conclude || Den kommer oftest først i avsnittet.
B What is a counter-argument? | an argument against your own opinion | a second argument for your opinion | a list of numbers | a joke at the end || Ved å nevne og svare på motargumentet virker du mer troverdig.
B Which opening makes you want to read on? | On the day I turned fifteen, I was arrested. | This text is about my birthday. | I am going to write about a day in my life. | My name is Adam, and this is my text. || En god åpning vekker et spørsmål: Hvorfor?
B Which ending suits an argumentative text? | For these reasons, I believe that the bus should be free for everyone under 18. | Buses are red in London. | The end. | That was all I had to say about buses, and I hope that you enjoyed reading my text. || Avslutningen samler trådene og gjentar standpunktet med nye ord.
M One sentence is too informal for this letter to a company. Tap it. | Thank you for your quick reply. / The new charger works perfectly. / But the cable you guys sent is a total joke. / I would be grateful if you could send me a new one. | 2 || <You guys> og <a total joke> passer ikke. Bedre: <Unfortunately, the cable is damaged.>
M Which sentence is the counter-argument? | School uniforms save time in the morning. / They also make it harder to see who has expensive clothes. / Some people argue that uniforms take away our freedom. / However, we can show who we are in other ways. | 2 || <Some people argue that …> introduserer det motsatte synet, og <however> svarer på det.
M Which sentence should be cut because it doesn't belong? | Cycling to school keeps you fit. / It also saves money. / My bike is blue with white stripes. / Finally, it is good for the environment. | 2 || Fargen på sykkelen er ikke et argument.
G Complete the letter. | Dear Ms Reid, ¶ I am writing to [apply|appeal|appear] for the summer job at your café. I have [experience|experiment|expression] from my aunt's bakery, and I am used to [dealing|to deal|dealed] with customers. I am [available|avoidable|capable] from 20 June. ¶ I look forward to [hearing|hear|heard] from you. ¶ Yours sincerely, ¶ Jonas Berg || <Apply for>, <experience from>, <used to> + <-ing>, <available> = ledig, <look forward to> + <-ing>.
G Complete the argument. | [First of all|At last|First time], free buses would help the environment. [Furthermore|Although|Instead], young people would be more independent. [It is true that|It is the truth|True is it] this would cost money. [Nevertheless|Therefore|For example], the city would save money on roads. || Første grunn, enda en grunn, innrømmelse og svar.
F What should a good complaint include? | what you bought and when ; what is wrong ; what you want them to do | insults ; your whole life story || Kort, konkret og høflig virker best.
F Which phrases introduce a counter-argument? | Some people claim that … ; It could be argued that … ; Critics say that … | For example, … ; In conclusion, … || Etterpå svarer du med <however> eller <nevertheless>.
C Where do these belong? | Beginning: Have you ever wondered why … ; I am writing to … ; This report looks at … / End: To sum up, … ; All things considered, … ; I look forward to hearing from you. || Åpninger peker framover, avslutninger ser tilbake.`);
ferd({ id: "e9-tekst", kap: "Skrive", navn: "The right text for the job", ikon: "§", om: "Klage, søke jobb, anmelde og argumentere, med riktig oppbygning og tone.",
  forklar: () => [
    { t: "Før du skriver, svar på tre spørsmål: **Hvem** leser? **Hva** vil du oppnå? Hvilken **sjanger** passer?", f: tab([["Leser", "Mål", "Sjanger"], ["en butikk", "pengene igjen", "<complaint>"], ["en sjef", "få jobb", "<application>"], ["elever", "gi råd", "<review>"]]) },
    { t: "Et klagebrev er kort og saklig: Hva skjedde, hva er galt, og hva vil du?", f: arket("<Dear Sir or Madam,>\n\n<On 12 April I ordered …>\n\n<Unfortunately, …>\n\n<I would like you to …>\n\n<Yours faithfully,>\n<Marta Solberg>") },
    { t: "En argumenterende tekst blir sterkere når du tar med **motargumentet** og svarer på det.", f: bokser([["Claim", "<School uniforms are a good idea.>", "bla"], ["Reason", "<They save time.>", "gronn"], ["Counter-argument", "<Some people argue that they limit our freedom.>", "rod"], ["Answer", "<However, we can show who we are in other ways.>", "gronn"]]) },
    { t: "Hold tonen. Ett ord kan ødelegge et formelt brev.", f: feilrett([["The cable you guys sent is a total joke.", "Unfortunately, the cable is damaged."]]) }
  ], oppgave: grader([[SJA9.par(4), SJE9.sorter(2, 2), FORMQ.velg, av(TEK9)], [SJA9.par(4), SJE9.sorter(2, 3), FORMQ.velg, av(TEK9)], [SJA9.b, SJE9.sorter(3, 2), FORMQ.velg, av(TEK9), FORMQ.bygg], [SJE9.sorter(4, 2), FORMQ.bygg, av(TEK9), SJA9.par(5)], [av(TEK9), SJE9.hvilke, FORMQ.bygg, SJA9.a, av(TEK9)]]), unike: 20 });

const FRI9 = frisk(`Write a short email to a friend who is moving to your town. Tell them what they should know. | 50 | I have given at least three useful tips ; The tone is friendly ; I have used <should> or <could> | Hi Sam! I'm so happy that you're moving here. You should bring a good raincoat, because it rains a lot. The best place to meet people is the climbing hall, and the cheapest pizza is at the station. Don't take the number 4 bus, it's always late. You could join our quiz team, too. See you soon! Alex
Write a formal email to a company. You ordered something, and there is a problem. | 60 | I have said what I bought and when ; I have explained the problem ; I have said what I want them to do ; The tone is polite from start to finish | Dear Sir or Madam, On 3 March I ordered a blue rucksack from your website. It arrived yesterday, but unfortunately one of the straps was already torn. I have attached a photo so that you can see the damage. I would like you to send me a new rucksack or give me a refund. Could you also tell me how to return the damaged one? I look forward to hearing from you. Yours faithfully, Ingrid Dahl
Describe a place using at least three of the five senses. Don't say whether you like it. Let the reader feel it. | 60 | I have used what you can see, hear, smell, taste or touch ; I have used precise verbs and adjectives ; I have not written <nice> or <beautiful> | The hall smelled of wet coats and floor polish. Somewhere behind the stage a radio crackled, and every few seconds a drop fell from the ceiling into a yellow bucket. The seats were hard and cold. When the lights went down, forty people stopped whispering at the same moment. In the dark, somebody opened a bag of sweets, slowly, as if that would help.
Retell a conversation between two people who disagreed. Use reported speech. | 60 | I have used <said that, told, asked if> or similar ; I have moved the verbs back in time ; The reader understands who said what | Yesterday my brother asked me if he could borrow my jacket. I told him that I needed it myself. He said that I had fifteen jackets, and that he had only one. I explained that this was the only one I liked. Then Mum asked us what the problem was. My brother said that I was being selfish. In the end she told him to wear hers, and he quickly decided that he wasn't cold.
Write a review of something you have seen, read, played or eaten lately. | 70 | I have described it briefly ; I have given reasons for my opinion ; I have mentioned something good and something less good ; I have ended with a recommendation | Last week I tried the new noodle bar by the harbour. The room is tiny, with only five tables, but the smell alone is worth the walk. My soup was hot and spicy, and the noodles were clearly made by hand. The service was slow, though, and we had to ask for spoons twice. The prices are fair for what you get. If you have plenty of time and like strong flavours, I can recommend it. If you're in a hurry, bring a sandwich.
Should young people be allowed to vote at sixteen? Argue for your opinion. | 90 | I have a clear opinion ; I have at least two reasons with examples ; I have mentioned and answered a counter-argument ; I have used linking words ; I have a conclusion | In my opinion, sixteen-year-olds should be allowed to vote. First of all, many of them work and pay tax, so it is only fair that they have a say. Furthermore, politicians make decisions about schools and the climate, and young people will live with the results for the longest time. Some people argue that sixteen-year-olds know too little about politics. However, the same could be said about many adults, and nobody takes the vote away from them. In addition, people who vote early may get into the habit for life. For these reasons, I believe that it is time to let us in.
Continue the story: <The message was only three words long. I read it again, put on my shoes and ran.> | 90 | The reader finds out, little by little, what the message was about ; I have used the past tense, and <had> + past participle at least once ; I have varied short and long sentences ; The story has a turning point | The message was only three words long. I read it again, put on my shoes and ran. 'She's at home.' For six days we had put up posters on every lamp post in town. We had called her name in the woods until we lost our voices. I took the short cut across the football field, jumped over the fence and tore my jacket. The kitchen door was open. Dad was sitting on the floor, and he didn't say a word. He just pointed. Under the table, thin and muddy, lay Tuva, with her head on my old slipper. She had walked forty kilometres. Her tail hit the floor once. That was enough.
Write a speech (about one minute) to your class about something you want to change. | 90 | I speak directly to the listeners ; I have used a question or a repetition to create an effect ; I have a concrete example ; I end with something people can do | Dear class, how many of you have eaten lunch alone this year? You don't have to raise your hand. I have. It isn't the food that tastes different. It's the time. Twenty minutes can feel like two hours. We have thirty chairs in this room, and every day at least three of them stand by the wall. What if we made one rule? Not a big rule. A small one: no empty chair next to someone who sits alone. It costs nothing. It takes ten seconds. You just pick up your lunch and move. I'll start today. Who's coming with me? Thank you.`);
const RETT9 = bank(`I have [known|knew|know] her since we were six. | perf
Yesterday I [went|have gone|go] to the dentist. | fortid
The film was [boring|bored|boringly], so I fell asleep. | ingadj
I was [interested|interesting|interest] in the topic from the start. | ingadj
There were [fewer|less|lesser] people than last year. | mengde
He plays the piano very [well|good|goodly]. | adv
She has [too much|too many|to much] homework tonight. | mengde | = a lot of / lots of
[There are|It is|There is] many reasons to visit Wales. | there
My parents let me [stay|to stay|staying] up late. | let
I want you [to listen|that you listen|listen]. | want
We spent the day [looking|to look|look] for shells. | spend
He [is used to getting|is used to get|is used to got] up early. | used | = used to get
Neither of them [was|wasn't|weren't] hurt. | neither | = were
I'd rather [walk|to walk|walking] than wait for the bus. | rather
It's worth [seeing|to see|see]. | worth
I look forward to [meeting|meet|met] you. | used
The number of tourists [has|have|having] doubled. | number
She made me [laugh|to laugh|laughing]. | let
Can you remember [to buy|buying|buy] milk on your way home? | remember
You had better [leave|to leave|leaving] now. | rather`, {
  perf: "Det startet før og varer ennå: <have> + partisipp.", fortid: "<Yesterday> krever vanlig fortid.", ingadj: "<-ing> om det som **gir** følelsen (<boring>), <-ed> om den som **har** den (<bored>).", mengde: "<Fewer/many> om det som kan telles, <less/much> om det som ikke kan det.", adv: "<Well> er adverbet til <good>.", there: "«Det er mange …» heter <There are many …>.", let: "Etter <let> og <make> kommer verbet uten <to>.", want: "<Want somebody to do something>.", spend: "<Spend time doing something>.", used: "Etter <be used to> og <look forward to> kommer <-ing>.", neither: "<Neither> er allerede nektende. To nektelser på rad blir feil.", rather: "Etter <would rather> og <had better> kommer grunnformen uten <to>.", worth: "Etter <worth> kommer <-ing>.", number: "<The number of …> er entall. <A number of …> er flertall.", remember: "<Remember to do> = huske å gjøre." }, "Les setningen høyt. Hvilket ord skurrer?");
const FORB = ombank(`The food was good and the people were good. | The food was delicious, and the people were welcoming. | The food was good and the people was good. | The good food was good, and the people too. || Bytt ut gjentatte ord med mer presise.
I think that I think it is too expensive. | In my opinion, it is too expensive. | I think it is to expensive. | I think that it, I think, is too expensive. || Si det én gang, og si det tydelig.
He was running fast to the bus. | He sprinted to the bus. | He was fast running to the bus. | He runned fast to the bus. || Et presist verb erstatter verb + adverb.
There are many people who like dogs. | Many people like dogs. | There is many people who likes dogs. | Many people who like dogs there are. || <There are … who> kan ofte strykes. Kortere er sterkere.
Because of the fact that it rained, we stayed in. | Because it rained, we stayed in. | Because of that it rained, we stayed in. | Because the fact it rained, we stayed in. || <Because of the fact that> er fyll. <Because> holder.
She said "no" in an angry way. | "No!" she snapped. | She said angry "no". | She said "no" in a way that was angry. || <Snap> betyr å svare kort og sint.
I went to the shop. I bought milk. I went home. | I went to the shop for milk and then straight home. | I went to the shop, I bought milk, I went home. | I went to the shop and I went home and I bought milk. || Slå sammen korte setninger når de hører sammen.
The weather was bad. | Rain hammered on the roof all day. | The weather was very bad weather. | It was bad weather and bad. || Vis været i stedet for å sette karakter på det.
In my text I am going to write about bullying. | Every day, somebody eats lunch alone. | My text is about bullying, which I will write about. | I am going to write a text about bullying in my text. || Vis temaet med et bilde i stedet for å si at du skal skrive om det.`);
const FORBQ = OM(FORB, { velg: ["Hvilken utgave er best?", "<Which version is the best improvement?>"], bygg: ["Bygg en bedre utgave.", "<Build a better version.>"], skriv: ["", ""] }, "Kortere, mer presis, eller mer levende?");
const TILB = spm(`B A classmate writes: 'Nice text!' Why isn't this very useful feedback? | It doesn't say what works or what could be better. | It is too polite, and good feedback should be strict. | It is written in English. | It is too long. || God tilbakemelding er konkret.
B Which feedback is most useful? | Your opening is exciting. Could you describe the forest a little more? | It's good. I liked it very much, and I think everyone else will too. | I don't like it. | You are a bad writer. || Én ting som virker, og ett konkret råd.
B Feedback says: 'Check your tenses.' What should you do? | Look at every verb and see if you jump between past and present. | Write longer sentences, so that the text sounds more advanced. | Add more commas. | Change the title. || <Tense> = verbtid.
B Feedback says: 'Good points, but the text jumps around.' What would help? | sorting the ideas into paragraphs and adding linking words | using longer words, so that the text sounds more serious | writing a new title | adding more adjectives || Leseren trenger struktur: ett avsnitt per idé og bindeord mellom dem.
B Feedback says: 'Watch out for run-on sentences.' What does it mean? | Some sentences should be split or joined with a linking word. | The text is about running. | The sentences are too short. | You have used too many questions. || <Run-on> = to setninger som er skrudd sammen uten skille.
R Put the steps of the writing process in order. | Collect ideas. / Make a plan. / Write a first draft. / Get feedback and improve the content. / Correct spelling and grammar. || Rett småfeil til slutt. Ellers retter du setninger du kanskje stryker.
F Which questions are about content rather than language? | Do I answer the task? ; Do I have good examples? ; Is the order logical? | Are the verbs in the right tense? ; Have I used capital letters? || Se på innholdet først, språket etterpå.
B What is the best use of a spell checker? | Look at each suggestion and decide if it is right. | Accept everything. | Turn it off. | Use it instead of reading the text. || Programmet vet ikke hva du mener. <There> og <their> er begge ekte ord.`);
ferd({ id: "e9-skrive", kap: "Skrive", navn: "Writing workshop", ikon: "Edit", om: "Skriv ulike tekster, og bruk tilbakemeldinger til å gjøre dem bedre.", lang: true, uprovd: true, per: 6,
  forklar: () => [
    { t: "Skriving er en **prosess**. Selv profesjonelle forfattere skriver om mange ganger.", f: bokser([["1. Plan", "Stikkord og rekkefølge.", "bla"], ["2. Draft", "Skriv uten å stoppe.", "oransje"], ["3. Revise", "Innhold: Mangler noe? Kan noe strykes?", "gronn"], ["4. Edit", "Språk: verb, staving, tegn.", "lilla"]]) },
    { t: "Kortere er ofte sterkere. Stryk ord som ikke gjør noen nytte.", f: feilrett([["Because of the fact that it rained, we stayed in.", "Because it rained, we stayed in."]]) },
    { t: "Får du tilbakemelding, velg **to ting** å jobbe med. Alt på en gang blir for mye.", f: arket("<Your opening is exciting. Check your tenses in paragraph 2: \"He opens the door and looked around.\">", { tittel: "{en:Feedback}" }) },
    { t: "Lag din egen feilliste. De fleste gjør de samme tre–fire feilene om igjen. Let etter akkurat dem." }
  ], oppgave: grader([[FRI9, FORBQ.velg, B.finn(RETT9), B.velg(RETT9), av(TILB)], [FRI9, FORBQ.velg, B.finn(RETT9), B.flere(RETT9), av(TILB)], [FRI9, FORBQ.velg, FORBQ.bygg, B.finn(RETT9), av(TILB)], [FRI9, FORBQ.bygg, B.rett(RETT9), B.flere(RETT9), av(TILB)], [FRI9, B.rett(RETT9), FORBQ.bygg, av(TILB), B.flere(RETT9)]]) });
}
