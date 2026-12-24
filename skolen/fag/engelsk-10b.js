/* Stjernereisen: engelsk, 10. trinn (del 2). Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-10.js. */
{
const TRN = 10;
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
const LY10 = lytt(`Right, before we begin: phones off, please, and if you need to leave early, sit near the door. | <Where does this probably take place?> | at a talk or a lesson | in a shop | on a train | at a football match || =<Before we begin> and <if you need to leave early> point to an event with an audience.
Tickets are twelve pounds at the door, or ten if you book online by Thursday. | <How much do you pay if you book online on Friday?> | twelve pounds | ten pounds | two pounds | nothing || =The lower price only lasts until Thursday, so you pay the full price.
I thought I'd hate living in the countryside. Turns out it was the best decision I ever made. | <How does the speaker feel now?> | happy about the move | sorry about the move | homesick for the city | undecided || =<Turns out> shows that the result was different from what the speaker expected.
We were supposed to meet at six. At half past, I ordered. At seven, I asked for the bill. | <What happened?> | The other person never came. | The food was bad. | They met at seven. | The restaurant was closed. || =The speaker waited, ate alone and left. It is never said directly.
Some say it's the cold that killed the bees. Others blame farming. The truth is, we don't fully know, and it's probably a bit of both. | <What is the speaker's view?> | There is more than one cause. | Only the cold is to blame. | Farming is not to blame. | The bees are fine. || =<Probably a bit of both> = a mix of causes.
Ladies and gentlemen, due to a signal failure, this train will terminate at the next station. Replacement buses are waiting outside. | <What should the passengers do?> | get off and take a bus | stay on the train | wait for the next train | call the police || =<Terminate> = end its journey.
I'm not saying you're wrong. I'm just saying that if you're right, it's the first time. | <What is the speaker doing?> | teasing the other person | giving praise | apologising | explaining a rule || =The second sentence is a friendly insult.
She's been on the phone to the bank all morning, so if I were you, I'd ask her for money tomorrow. | <What is the speaker's advice?> | to wait | to call the bank | to ask at once | never to ask || =<If I were you, I'd …> gives advice, and the reason is that she's probably in a bad mood.
In the first year we sold forty. In the second, four hundred. We've stopped counting now. | <What has happened to sales?> | They have grown enormously. | They have stopped. | They have been steady. | They have fallen. || =From forty to four hundred, and then too many to count.
You'll have noticed that chapter five is missing. That's no accident. It's the one the government asked me to take out. | <Why is the chapter missing?> | The author was pressured to remove it. | The printer made a mistake. | The author forgot it. | It was too long. || =<That's no accident>: leaving it visible is a protest.
People often ask if I was brave. I wasn't. I was nineteen and I didn't have time to think. | <How does the speaker see what they did?> | as something they did without thinking | as the bravest thing they have ever done | as a crime | as something they regret || =The speaker refuses to be called brave.
I'd love to say that the food made up for the service. I'd love to. | <What was the food like?> | bad, too | excellent | better than the service | free || =By repeating <I'd love to>, the speaker shows that it isn't possible to say so.
Unemployment is down, that's true. But look at how many of these jobs are part-time, and the picture changes. | <What is the speaker doing?> | questioning what the good number really means | saying that the number is a lie from the government | praising the government | offering a job || =The speaker accepts the fact, but adds information that makes it less positive.
If this vaccine had come ten years earlier, my sister would be sitting here with us. | <What do we understand?> | The sister has died. | The sister is late. | The sister is a doctor. | The sister refused the vaccine. || =<Would be sitting here>: an unreal situation. She isn't there.
My opponent has had four years to fix the roads. I drove here tonight, and I'd like to thank him for the most exciting trip of my life. | <What does the speaker mean?> | The roads are terrible. | The roads are beautiful. | The opponent is a good driver. | The trip was too short. || =The thanks are ironic: the ride was "exciting" because of all the holes.
Let me stop you there. You've used the word "everybody" four times, and so far you've mentioned two people. | <What is the speaker criticising?> | generalising from too little evidence | speaking too loudly | using too many numbers and difficult words | changing the subject || =Two examples aren't enough to talk about "everybody".
We set out to prove that the diet worked. What we found was that the people who followed it were also the ones who slept more. So the honest answer is: we can't tell. | <Why can't they draw a conclusion?> | Sleep may be the real cause. | Nobody followed the diet. | The numbers were lost. | Everybody slept badly. || =Two things changed at the same time, so they don't know which one had the effect.
Everyone says you can't put a price on nature. Well, somebody just did, and it was depressingly low. | <What has probably happened?> | An area has been sold or destroyed for little money. | Nature has become expensive. | A park has opened. | A painting of a forest has been sold for a lot of money. || =<Somebody just did> put a price on nature, and the speaker thinks it was far too low.`);
const DI10 = diktat(`I would have called you if I had known.
Neither of us had ever seen the sea before.
The weather was awful, but the company was great.
You shouldn't believe everything you read.
They've been waiting for over an hour.
Whose idea was it to leave so early?
She couldn't have done it without your help.
There's nothing we can do about it now.
He asked me whether I had seen his keys.
Although it was late, nobody wanted to go home.
It's not what you say, it's how you say it.
We ought to have listened to their advice.
The number of visitors has doubled since last year.
Had it been cheaper, I would have bought two.`);
const LAR = GR(gruppebank(`Main idea | What is this talk about? ; What does the speaker want us to think? ; Why was this recorded? ; What title would fit? || Lytt etter helheten. Du trenger ikke å forstå hvert ord.
Detail | What time does it start? ; How much does it cost? ; Which platform is it? ; Who called? || Lytt etter ett bestemt tall, navn eller sted.
Attitude | How does she feel about the plan? ; Is he being serious? ; Does the speaker agree? ; Is she annoyed or amused? || Lytt etter tonefall, pauser og ordvalg.`), { sorter: ["", "<What do you have to listen for? Sort the questions.>"], hvilke: ["", "<Which questions are about “#”?>"] }, "Trenger du ett ord, hele samtalen eller stemningen?");
ferd({ id: "e10-lytt", kap: "Snakke og lytte", navn: "Listening for meaning", ikon: "Lis", om: "Budskap, holdning, ironi og det som ikke sies rett ut.",
  forklar: () => [
    { t: "Det finnes tre måter å lytte på. Les oppgaven først, så vet du hvilken du trenger.", f: bokser([["Main idea", "Hva handler det om? Hør etter gjentakelser.", "bla"], ["Detail", "Ett tall, navn eller sted. La resten gå forbi.", "gronn"], ["Attitude", "Hva mener de? Hør etter tonen.", "lilla"]]) },
    { t: "Folk sier sjelden alt rett ut. Legg sammen opplysningene.", f: arket("<\"At six I sat down. At half past, I ordered. At seven, I asked for the bill.\">\n\n**Vi forstår:** Den andre kom aldri.") },
    { t: "Småord avslører holdningen: <actually, supposed to, turns out, at least>.", f: tab([["Uttrykk", "Signal"], ["<supposed to>", "det gikk ikke slik"], ["<turns out>", "resultatet overrasket"], ["<I'm not saying …, but>", "nå kommer kritikken"]]) },
    { t: "I naturlig tale flyter ordene sammen: <should have> høres ut som «shoulda», og <want to> som «wanna». Skriv likevel hele formen." }
  ], oppgave: grader([[LY10, DI10, LAR.sorter(2, 3), LY10], [LY10, DI10, LY10, LAR.sorter(3, 2)], [LY10, DI10, LY10, LAR.hvilke], [LY10, DI10, LY10, LAR.sorter(3, 3)], [LY10, DI10, LY10, LY10]]), unike: 15 });

const TRYKK = L(`I didn't say **she** took it. | Somebody else took it.
I didn't say she took **it**. | She took something else.
**I** didn't say she took it. | Someone else said it.
I didn't **say** she took it. | I only hinted at it.
I didn't say she **took** it. | She may have borrowed it.
Is **this** your bag? | Not the one over there?
Is this **your** bag? | Or does it belong to somebody else?
Is this your **bag**? | It looks more like a pillow.
We're leaving on **Monday**. | Not on Tuesday.
**We're** leaving on Monday. | The others are staying.
Can **you** open the window? | I'm not tall enough.
Can you **open** the window? | It's closed.
Can you open the **window**? | Not the door.
He's **my** teacher. | Not yours.
He's my **teacher**. | Not my uncle.
She lives in **North** London. | Not in the south.
She **lives** in North London. | She doesn't just work there.`).map(x => { const [s, b] = del(x), ord = /\*\*(.+?)\*\*/.exec(s)[1]; return { s, b, ord, ren: s.replace(/\*\*/g, ""), stort: s.replace(/\*\*(.+?)\*\*/, (m, w) => w.toUpperCase()) }; });
const TR = {
  mening: (r, n) => { const x = r.av(vindu(TRYKK, n, 9)), l = TRYKK.filter(y => y.ren === x.ren && y !== x).map(y => y.b), mer = andre(r, TRYKK.filter(y => y.ren !== x.ren).map(y => y.b), x.b, 3 - Math.min(3, l.length)); return V(`<The word in capitals is stressed. What is the speaker really telling you?>\n\n<${x.stort}>`, x.b, [...r.trekk(l, Math.min(3, l.length)), ...mer], [{ t: `<${x.stort}> → <${x.b}>` }, { t: "Trykket peker på det ordet som er viktig, eller som står i motsetning til noe annet." }], { ...EN, hint: "Bytt ut ordet med store bokstaver. Hva ville det motsatte vært?" }); },
  ord: (r, n) => { const x = r.av(vindu(TRYKK, n, 9)); return { type: "merk", sp: `<Which word should be stressed if you mean this: "${x.b}">`, tekst: x.ren.replace(new RegExp("(^|[^A-Za-z'])" + x.ord.replace("'", "'") + "(?![A-Za-z'])"), (m, f) => `${f}[${x.ord}]`), ...EN, hint: "Hvilket ord ville du sagt høyest?", losning: [{ t: `<${x.stort}> → <${x.b}>` }] }; },
  par: k => (r, n) => { const v = r.trekk(vindu(TRYKK, n, 9), k); return PA("<Match each sentence with what the stress tells you.>", v.map(x => [x.stort, x.b]), v.map(x => ({ t: `<${x.stort}> → <${x.b}>` })), { ...EN, hint: "Det motsatte av ordet med store bokstaver gir deg svaret." }); }
};
const SVAK = GR(gruppebank(`Usually stressed | houses ; quickly ; never ; Monday ; beautiful ; travel ; seven ; mountain || Innholdsord: substantiv, hovedverb, adjektiv, adverb og tall.
Usually weak | of ; the ; can ; was ; to ; and ; for ; at || Småord uttales kort og svakt: <of> blir nesten «əv», <can> blir «kən».`), { sorter: ["", "<Stressed or weak in a normal sentence? Sort.>"], hvilke: ["", "<Which words are “#” in a normal sentence?>"] }, "Hvilke ord ville du tatt med i et telegram?");
const INTO = GR(gruppebank(`Voice goes up | Are you ready? ; Do you like fish? ; Is it raining? ; Did she call? ; Can I come in? ; Really? || Ja/nei-spørsmål går som regel opp på slutten.
Voice goes down | Where do you live? ; I live in Cardiff. ; What's your name? ; Close the door. ; Why did you do that? ; We're done. || Påstander, ordrer og spørsmål med <wh->ord går som regel ned.`), { sorter: ["", "<Does the voice normally go up or down at the end? Sort.>"], hvilke: ["", "<In which sentences would you expect this: “#” at the end?>"] }, "Kan du svare ja eller nei? Da går stemmen som regel opp.");
const TRYO = L(`photograph PHO-to-graph pho-TO-graph pho-to-GRAPH
photographer pho-TO-gra-pher PHO-to-gra-pher pho-to-GRA-pher
photographic pho-to-GRA-phic PHO-to-gra-phic pho-TO-gra-phic
economy e-CON-o-my E-con-o-my e-con-O-my
economic e-co-NO-mic E-co-no-mic e-CO-no-mic
politics POL-i-tics pol-I-tics pol-i-TICS
political po-LI-ti-cal PO-li-ti-cal po-li-TI-cal
politician po-li-TI-cian PO-li-ti-cian po-LI-ti-cian
advertisement ad-VER-tise-ment AD-ver-tise-ment ad-ver-TISE-ment
comfortable COM-for-ta-ble com-FOR-ta-ble com-for-TA-ble
vegetable VEG-e-ta-ble ve-GE-ta-ble ve-ge-TA-ble
opinion o-PIN-ion O-pin-ion o-pin-ION
necessary NE-ces-sa-ry ne-CES-sa-ry ne-ces-sa-RY
environment en-VI-ron-ment EN-vi-ron-ment en-vi-RON-ment
education e-du-CA-tion E-du-ca-tion e-DU-ca-tion
responsibility re-spon-si-BI-li-ty RE-spon-si-bi-li-ty re-SPON-si-bi-li-ty
development de-VE-lop-ment DE-ve-lop-ment de-ve-LOP-ment
characteristic cha-rac-te-RIS-tic CHA-rac-te-ris-tic cha-RAC-te-ris-tic
democracy de-MO-cra-cy DE-mo-cra-cy de-mo-CRA-cy
democratic de-mo-CRA-tic DE-mo-cra-tic de-MO-cra-tic`).map(x => { const [o, a, ...f] = x.split(" "); return { o, a, f }; });
const tryo = (r, n) => { const x = r.av(vindu(TRYO.filter(x => x.o !== "advertisement"), n, 10)); return V(`<Which syllable is stressed?>\n\n<${x.o}>`, x.a, x.f, [{ t: `<${x.o}>: <${x.a}>` }, { t: /(tion|cian|ic|ical|ity)$/.test(x.o) ? "Ord på <-tion, -cian, -ic, -ical> og <-ity> har trykket på stavelsen **rett foran** endelsen." : "Slå opp i en ordbok med lyd når du er usikker. Trykket markeres med en liten strek foran stavelsen." }], { ...EN, ...hor(x.o, " "), hint: "Si ordet høyt, og overdriv én stavelse om gangen. Hva høres riktig ut?" }); };
const UTQ10 = spm(`? In fast speech, "going to" often sounds like "gonna". When should you write "gonna"? | only in very informal texts or dialogue | in all texts | in job applications | never, not even in stories || I skriftlig engelsk skriver man <going to>, men <gonna> kan gi en replikk liv.
? How do you make a speech easier to follow? | pause before and after important points | speak as fast as you can | use the same tone all the time | look at the floor || Pauser gir lytteren tid til å tenke.
? "Really?" with a voice that goes up, and "Really." with a voice that goes down. What's the difference? | The first shows interest, the second may show doubt or boredom. | The first is rude. | There is no difference. | The second is a question. || Tonefall kan snu meningen helt.
? In the word "castle", which letter is silent? | t | c | s | l || <Castle, listen, whistle, fasten>: t-en er stum.
? In the word "salmon", which letter is silent? | l | s | m | n || Det uttales omtrent «sæmmen».
? Which word has a silent b? | subtle | subject | submarine | subway || <Subtle, debt, doubt>: b-en er stum.
? Which word rhymes with "through"? | blue | though | cough | enough || <-ough> kan uttales på mange måter. <Through> rimer på <blue>.
? Which word rhymes with "though"? | go | through | tough | bought || <Though> rimer på <go>.
? Which word has the same vowel sound as "height"? | kite | weight | eight | wait || <Height> uttales med «ai», <weight> med «ei».
R Put the sentence in the order you would say the stressed words: "The CAPtain of the TEAM was LATE for the MATCH." | CAPtain / TEAM / LATE / MATCH || Rytmen i engelsk bæres av innholdsordene. Småordene presses inn imellom.
F Which pairs rhyme? | bear – hair ; said – bed ; blood – mud | food – good ; heard – beard || Stavemåten lurer deg. <Heard> rimer på <bird>, og <beard> på <feared>.
F In which words is the gh silent? | daughter ; although ; weigh | laugh ; enough || I <laugh> og <enough> uttales gh som f.
G Choose the correct word. | He [passed|past] me in the street. The [past|passed] is over. We walked [past|passed] the school. || <Passed> er fortid av <pass>. <Past> er substantiv eller preposisjon. De uttales likt.`);
ferd({ id: "e10-uttale", kap: "Snakke og lytte", navn: "Stress, rhythm and tone", ikon: "TA-ta", om: "Hvordan trykk og tonefall forandrer meningen.",
  forklar: () => [
    { t: "Samme setning kan bety flere ting. **Trykket** avgjør.", f: tab([["Du sier", "Du mener"], ["<I didn't say SHE took it.>", "Noen andre tok den."], ["<I didn't SAY she took it.>", "Jeg bare antydet det."], ["<I didn't say she took IT.>", "Hun tok noe annet."]]) },
    { t: "Engelsk har en **rytme**. Innholdsordene er sterke og lange, og småordene er korte og svake.", f: linjer([["The", ["CAP", "bla"], "tain of the", ["TEAM", "bla"], "was", ["LATE", "bla"], "."]]) },
    { t: "Stemmen går som regel **opp** i ja/nei-spørsmål og **ned** i påstander og <wh->spørsmål.", f: tab([["Setning", "Slutt"], ["<Are you ready?>", "↗ opp"], ["<Where do you live?>", "↘ ned"], ["<I'm ready.>", "↘ ned"]]) },
    { t: "I lange ord hjelper endelsen deg: Foran <-tion, -ic> og <-ity> ligger trykket på stavelsen rett før.", f: linjer([["e-du-", ["CA", "bla"], "-tion"], ["e-co-", ["NO", "bla"], "-mic"], ["re-spon-si-", ["BI", "bla"], "-li-ty"]]) }
  ], oppgave: grader([[TR.mening, SVAK.sorter(2, 3), INTO.sorter(2, 3), tryo], [TR.mening, TR.par(3), INTO.sorter(2, 4), tryo, SVAK.hvilke], [TR.ord, TR.mening, tryo, av(UTQ10), INTO.hvilke], [TR.par(4), TR.ord, tryo, av(UTQ10)], [TR.par(4), av(UTQ10), tryo, TR.ord, av(UTQ10)]]), unike: 18 });

const SAM10 = samtaler(`@ You're discussing school lunches in class.
Teacher: Should the school offer a free hot meal every day?
Du: …
= I think so, mainly because hungry pupils learn less. | Yes. | School lunches are lunches at school. | I don't care. || =A good contribution gives an opinion and a reason.
@ In a group discussion, Aisha has not said anything yet.
Tom: I think we've covered everything.
Du: …
= Before we finish, Aisha, what's your take on this? | Aisha never says anything. | Great, let's go home! | Aisha, why are you always so quiet? It's really annoying. || =Invite people in without making them uncomfortable.
@ You didn't understand what your classmate meant.
Leah: It's a question of accountability, really.
Du: …
= When you say accountability, what exactly do you mean? | Accountability is a noun. | Yes, exactly. | Why do you always have to use such strange words? || =Asking for a definition is a strength, not a weakness.
@ Somebody makes a good point against you.
Noah: But small shops can't afford that rule.
Du: …
= That's a fair point. Perhaps small shops could get more time. | You're wrong. | Small shops don't matter. Nobody I know has ever bought anything there. | Can we talk about something else? || =Accept what is right in the argument, and adjust your own.
@ Someone interrupts you.
Du: The main problem is that …
Max: No, the main problem is money!
Du: …
= Could I just finish my point? Then I'd like to hear yours. | Shut up, Max! | OK, never mind. It wasn't very important anyway, I suppose. | Money, money, money. || =You protect your turn and stay polite.
@ A classmate makes a claim you doubt.
Ella: Everybody knows that wolves attack people all the time.
Du: …
= I'm not sure that's accurate. Where did you read it? | Yes, everybody knows that. | Wolves are cute. | That's the most stupid thing I've heard all day. || =Question the claim, not the person, and ask for a source.
@ The discussion has moved far away from the topic.
Sam: … and that's why my cousin moved to Spain.
Du: …
= Interesting, but let's get back to the question of bus prices. | Your cousin is boring. | My cousin lives in France, and she says that it rains all the time. | Where in Spain? || =<Let's get back to> steers the conversation politely.
@ You partly agree with someone.
Ivy: Homework should be banned completely.
Du: …
= I agree up to a point, but some practice is useful, for instance in languages. | You only say that because you never do your homework, and everybody knows it. | Yes and no and maybe. | Completely wrong. || =<Up to a point> shows that you agree with some of it.
@ You want to end the discussion with a summary.
Maya: So, where does that leave us?
Du: …
= To sum up, we all want safer roads, but we disagree about how to pay for them. | It leaves us here in the classroom. | I won. | I still think that I was right, and the rest of you should have listened to me. || =A good summary includes both agreement and disagreement.
@ Somebody misunderstands you.
Oscar: So you think old people shouldn't be allowed to drive?
Du: …
= That's not quite what I meant. I think that everybody over eighty should take a test. | You never listen to a word I say, so there is no point in discussing this with you. | Yes, whatever. | Old people drive slowly. || =Correct the misunderstanding calmly and repeat your point more precisely.
@ You're asked a question that you can't answer.
Judge: How many people does this law affect?
Du: …
= I don't have the exact figure, but I can find out and get back to you. | I'm quite sure that it is about a million people, but don't ask me how I know. | Why do you ask? | That's a silly question. || =It's better to be honest than to make up a number.
@ You are the leader of a discussion, and two people are talking at the same time.
Du: …
Both: Sorry!
= One at a time, please. Nadia first, and then Erik. | You're both wrong. | Be quiet, both of you! I'm so tired of your shouting. | I'm leaving. || =A leader gives the floor to one person at a time.`);
const SAMG10 = GR(gruppebank(`Agree | I couldn't agree more. ; You've got a point there. ; Exactly! ; That's just how I see it. || Støtter.
Partly agree | I agree up to a point. ; That may be true, but … ; I see what you mean, although … ; Yes, to some extent. || Ja, men.
Disagree politely | I see it differently. ; I'm afraid I can't agree. ; I'm not convinced. ; I'd have to disagree there. || Høflig uenighet.
Ask for more | Could you give an example? ; What makes you say that? ; How do you mean? ; Could you explain that a bit more? || Holder samtalen i gang.`), { sorter: ["", "<What is the speaker doing? Sort.>"], hvilke: ["", "<Which phrases belong to “#”?>"] }, "Er det ja, ja-men, nei eller et spørsmål?");
const HEDGE = ombank(`Homework is useless. | Homework doesn't always seem to help. | Homework is totally useless. | Homework useless seems. || <Doesn't always seem to> gir rom for unntak.
You're wrong. | I'm not sure I agree with you. | You're so wrong. | I'm not sure you agree with me. || Snakk om ditt eget syn i stedet for å felle dom over den andre.
Teenagers are lazy. | Some teenagers may seem lazy. | Teenagers are always lazy. | All teenagers may be lazy. || <Some> og <may seem> gjør påstanden riktigere og høfligere.
This causes headaches. | This might cause headaches. = This may cause headaches. | This always causes headaches. | This might causes headaches. || <Might> brukes når du ikke er sikker.
Your plan won't work. | I can see a few problems with the plan. | Your plan is a joke. | I can see your plan no work. || Pek på problemer i planen, ikke på personen.
Everyone hates this rule. | Many people seem to dislike this rule. | Everyone really hates this rule. | Many people seems to dislike this rule. || <Many people seem to> er forsiktigere og lettere å forsvare.
The film is bad. | I didn't find the film very convincing. | The film is very bad. | I find the film didn't very convincing. || <I didn't find … very> er en høflig måte å kritisere på.
That is a stupid question. | I'm not sure how that question is relevant. | That is a really stupid question. | I'm not sure is that question relevant. || Spør om sammenhengen i stedet for å fornærme.`);
const HEDQ = OM(HEDGE, { velg: ["", "<Which version is more careful and polite?>"], bygg: ["", "<Build a more careful version.>"], skriv: ["", ""] }, "Forsiktige ord: <may, might, seem, some, not always>.");
const SR10 = samtaler2(`@ A discussion about cars in the city centre.
Lina: I think cars should be banned from the city centre.
Jay: What about people who can't walk very far?
Lina: Good question. They could have a special permit.
Jay: That would solve part of it. But shops need deliveries, too.
Lina: True. Lorries could come early in the morning, then.
@ Planning a presentation.
Sara: Shall we start by choosing a topic?
Ali: Yes. How about deep-sea animals?
Sara: I like that, but isn't it a bit broad?
Ali: You're right. We could focus on animals that make their own light.
Sara: Perfect. I'll look for sources tonight.
@ An interview for a summer job.
Manager: Thanks for coming. What made you apply?
Kai: I love books, and I've helped out in our school library.
Manager: How would you deal with an angry customer?
Kai: I'd listen first, and then try to find a solution.
Manager: Good answer. When could you start?
Kai: On the first of July, if that suits you.
@ Two friends disagree about a film.
Mo: That was the best film I've seen in years.
Ida: Seriously? What did you like about it?
Mo: The ending. I didn't see it coming at all.
Ida: I'll give you that, but the first hour was so slow.
Mo: That's what made the ending work, if you ask me.
@ A debate about voting at sixteen.
Chair: Our question today is whether sixteen-year-olds should vote. Hana, would you like to begin?
Hana: Thank you. My main point is that they pay tax, so they should have a say.
Chair: Thank you. Erik, your response?
Erik: I understand the argument, but children pay tax on sweets, too. That doesn't mean that they should vote.
Chair: An interesting comparison. Hana, thirty seconds to answer that.`);
ferd({ id: "e10-diskusjon", kap: "Snakke og lytte", navn: "Debate and discuss", ikon: "Pro", om: "Bygg på andres poeng, vær uenig med respekt og led en samtale.",
  forklar: () => [
    { t: "En god diskusjon er ikke en kamp. Målet er at **alle** vet litt mer etterpå. Bygg på det den andre sa.", f: prat([["Noah", "But small shops can't afford that rule."], ["You", "That's a fair point. Perhaps small shops could get more time."]]) },
    { t: "Vær forsiktig med ord som <always, everybody, never>. Ett eneste unntak er nok til å velte påstanden.", f: feilrett([["Teenagers are lazy.", "Some teenagers may seem lazy."], ["Everybody knows that.", "Many people believe that."]]) },
    { t: "Ha noen faste åpninger klare. Da får du tid til å tenke.", f: spalter([["Enig", "gronn", ["<I couldn't agree more.>"]], ["Delvis", "oransje", ["<I agree up to a point.>"]], ["Uenig", "rod", ["<I see it differently.>"]], ["Mer", "bla", ["<Could you give an example?>"]]]) },
    { t: "Leder du samtalen, skal du slippe alle til, holde tråden og **oppsummere** til slutt: <To sum up, we agree that …, but we disagree about …>" }
  ], oppgave: grader([[replikk(SAM10), SAMG10.sorter(2, 3), HEDQ.velg, samtaleRekke(SR10)], [replikk(SAM10), SAMG10.sorter(3, 2), HEDQ.velg, samtaleRekke(SR10)], [replikk(SAM10), SAMG10.sorter(4, 2), HEDQ.bygg, SAMG10.hvilke], [replikk(SAM10), HEDQ.bygg, samtaleRekke(SR10), SAMG10.sorter(3, 3)], [replikk(SAM10), HEDQ.bygg, samtaleRekke(SR10), SAMG10.hvilke]]), unike: 15 });

/* ============================================================ LESE ============================================================ */
const FORT10 = tekster(`# The Piano on Platform 4
Nobody knew who had put it there. One Monday it just stood between the ticket machine and the bench, brown, scratched, with a sign: *Play me.*

For a week, people walked around it as if it were a dangerous animal.

On the eighth day a boy pressed one key. On the ninth, a woman in a business suit played the first half of something sad and then looked at her watch and ran. After that, there was no stopping it. The baker played with flour on his hands. Two men who had been arguing about a parking space ended up playing a duet, badly.

I sell coffee opposite Platform 4. I've done it for nineteen years, and I used to know people by their orders. *Large black. Small with oat milk.* Now I began to know their songs.

In October the company sent a man with a clipboard. "Whose is this?" he asked.

I looked around. The baker had stopped. The woman in the suit had stopped. For the first time in nineteen years, an entire platform had stopped.

"Ours," I said.
? What was written on the sign? | Play me | Do not touch | For sale | Platform 4 || =The sign said <Play me.>
? What did people do during the first week? | They avoided the piano. | They played all day. | They painted it. | They complained. || =They <walked around it as if it were a dangerous animal>.
? What is the narrator's job? | selling coffee | repairing pianos | driving trains | selling tickets || =<I sell coffee opposite Platform 4.>
? How has the narrator's relationship to the customers changed? | They have become people, not just orders. | They have stopped coming. | They have become more impatient than before. | They pay less. || =<I used to know people by their orders … Now I began to know their songs.>
? What does the man with the clipboard stand for? | rules and control | music and friendship | nature | the past || =He is sent by <the company>, and his only question is about ownership.
? Why is "Ours" such a strong ending? | One word shows that strangers have become a community. | It is the name of the piano. | It means that the narrator bought it. | It is a lie told out of fear. || =Nobody owns the piano, but everybody on the platform belongs to it, and to each other.
? What is the theme of the story? | how something shared can bring people together | how to learn to play the piano | why trains are late | the dangers of public places || =The piano is what happens. The community is what the story is about.
# Do Not Open Before 2050
To whoever finds this box,

My teacher says that we should tell you about our time. The others have written about phones and football. I'm going to tell you about Tuesday.

On Tuesday it was thirty-four degrees. It was the eleventh day in a row. School was closed, so I lay on the bathroom floor with my little brother, because the tiles were cool. He asked me if summers were always like this. I said no. Then I remembered that he's five, so for him, they are.

We could hear the neighbours arguing through the wall about whose fault it was. She said it was the oil. He said it was the cows. My brother said, "Maybe it's Tuesday's fault."

What I really want to know is this: Did you fix it? You don't have to tell me how. I just want to know if there's still a river behind the school, and if anyone swims in it.

If you didn't fix it, please don't write and say that nobody told you. This is me, telling you.

And if you did: thank you. Go and have a swim.

Nadia, 15
? Who is the letter written to? | people in the future | the teacher | the neighbours | Nadia's brother || =The box shouldn't be opened before 2050.
? Why was school closed? | It was too hot. | It was a holiday. | There was a flood. | The teacher was ill. || =<Thirty-four degrees … the eleventh day in a row.>
? Why did they lie on the bathroom floor? | It was cooler there. | They were hiding. | They were ill. | It was the only quiet room. || =<Because the tiles were cool.>
? Why does the narrator correct herself: "I said no. Then I remembered that he's five"? | Her brother has never known anything but hot summers. | Her brother is too young to understand what a summer is. | He had asked about something else. | She had lied to him. || =What is unusual for her is normal for him. That is the frightening part.
? What does the neighbours' argument illustrate? | People blame each other instead of acting. | Cows are dangerous. | The walls are thick. | The neighbours know more about the climate than others. || =They argue about fault while the heat goes on.
? What does "This is me, telling you" do to the reader? | It makes the reader responsible. | It makes the reader laugh. | It ends the friendship. | It gives instructions about the river. || =The people who open the box can't say they weren't warned. The same is true of us, who read it now.
? Why does the author let a child write the letter? | Simple questions make a huge problem personal. | Children know more facts. | Adults can't write letters. | The author is a child. || =Nadia doesn't talk about statistics, but about a river and a brother.
# Number Nineteen
There were nineteen of us in the lift. The sign said maximum eighteen.

"Somebody has to get off," said a man with a briefcase. The doors stood open. The lift gave a long, tired beep.

We all looked at each other's shoes.

"Well, I was here first," said a woman with two bags. "I'm late for the dentist," said a teenager, who didn't look sorry about it. An old man leaned on his stick and said nothing, very loudly.

"She got in last," said the man with the briefcase, and everybody looked at me.

It was true. I had got in last. I'm also the smallest, and I weigh forty-one kilos, and I said so.

"It's the principle," said the man.

So I got off. The doors closed. I heard the beep again, and then again. Then the doors opened, and there they were, all eighteen of them, looking at each other's shoes.

I took the stairs. I met the old man on the third floor. "I got off, too," he said. "After you, they needed someone new."
? What was the problem in the lift? | There was one person too many. | It was dark. | Somebody was ill. | The doors wouldn't open. || =Nineteen people, and room for eighteen.
? Why did the narrator have to leave? | She had come in last. | She was the heaviest. | She was rude. | She wanted to walk. || =<"She got in last," said the man.>
? What happened when she had left? | The lift still didn't move. | The lift went up. | The lift fell. | Everybody else got off. || =It beeped again, and the doors opened. She wasn't the problem.
? What does "We all looked at each other's shoes" show? | They were embarrassed and avoided eye contact. | They liked fashion. | They could see that the floor was dirty and wet. | They were shy children. || =Nobody wants to be the one who has to go, or the one who says it.
? What does "said nothing, very loudly" mean? | His silence was clearly a comment. | He was deaf. | He was asleep. | He shouted so loudly that nobody understood. || =This is a paradox: silence can say a lot.
? What does the man mean by "It's the principle"? | He uses a fine word to hide that it's unfair. | He is a headmaster. | He knows the rules of physics. | He wants to help her. || =Her weight shows that it makes little difference, so he finds another reason.
? What can the lift be a picture of? | a group that looks for a new person to push out | a dangerous machine that nobody has repaired | an ordinary day at the dentist | a school exam || =<After you, they needed someone new.> When the first one is gone, the problem is still there, because it was never her.
# The Perfect Score
Ms Oduya handed out the tests in silence. When she got to me, she smiled. "Thirty out of thirty, Jonah. The only one."

The class clapped. Somebody whistled. I looked at question 14.

I had left question 14 empty. I remembered it perfectly: the clock, the cold sweat, the white space under the line. Now there was an answer there, in blue. It wasn't my handwriting. It was almost my handwriting.

I turned round. Behind me, Marek was studying the ceiling. Marek, whose job it had been to collect the papers. Marek, whom I had helped with maths every Thursday since his mother got ill.

At home, Dad put the test on the fridge. "Thirty!" he told Gran on the phone. "Out of thirty!"

All evening I looked at that blue 14 from every corner of the kitchen. It looked back.

The next morning I was at school before anyone else. Ms Oduya was watering her plants.

"I got twenty-nine," I said.

She didn't look surprised. She put down the watering can. "I was wondering," she said, "which of you would come."
? How many points did Jonah get according to the teacher? | thirty | twenty-nine | fourteen | none || =<Thirty out of thirty.>
? What had Jonah done with question 14? | left it empty | written the wrong answer | copied it from Marek | asked for help || =<I had left question 14 empty.>
? Who filled in the answer? | Marek | Dad | Ms Oduya | Jonah || =It is never said directly, but Marek collected the papers, and he is <studying the ceiling>.
? What was Marek's motive? | He wanted to pay Jonah back for his help. | He wanted to get Jonah into trouble. | He was bored. | He wanted a better mark himself. || =Jonah had helped him every Thursday since his mother got ill.
? "It looked back." What does this show? | Jonah has a bad conscience. | The test is alive. | The kitchen is dark. | Dad is watching him. || =Personification: it's really his own conscience that is staring.
? What does Ms Oduya's last line reveal? | She had understood what had happened. | She had made a mistake. | She didn't know them well. | She was angry. || =<Which of you would come> shows that she knew about both boys, and gave them a chance to be honest.
? What makes Jonah's choice difficult? | Telling the truth may hurt a friend who meant well. | He will fail the test if he loses a single point. | The teacher won't believe him. | He has forgotten the answer. || =That is why he says <I got twenty-nine>, and not <Marek did it>.
# A Short History of the Blue House
I was built in 1911 by a man who whistled. He gave me eleven windows and one door that has never closed properly.

I have held nine families. The first one filled me with children and piano music. The second was quiet. During the war, three people whom nobody was supposed to know about lived in my roof for fourteen months. I learned to creak in the wrong places, so that the soldiers looked there.

Then came the years with the cats. Then the years with nobody.

Rain is patient. It came in through the roof, down through the bedroom, and began to eat my floors. Boys threw stones at my windows. I had eleven, then seven, then two.

Yesterday a car stopped. A woman got out, with grey hair and a child by the hand. She stood for a long time, looking not at me, but at my roof.

"Is this where you were a secret?" asked the child.

The woman pushed the door. It opened, of course. It has never closed properly.

"Hello, old friend," she said. I creaked, in exactly the right place.
? Who is telling the story? | the house | the woman | the man who whistled | a cat || =<I was built in 1911.>
? How many families have lived there? | nine | eleven | three | seven || =<I have held nine families.>
? What happened during the war? | Three people were hidden in the roof. | The house was destroyed. | Soldiers moved in and sold the piano. | The roof was removed. || =Three people <whom nobody was supposed to know about> lived there.
? How did the house "help"? | It creaked to lead the soldiers the wrong way. | It closed the door. | It played music so that nobody could hear them. | It fell on them. || =<I learned to creak in the wrong places, so that the soldiers looked there.>
? Who is the woman? | one of those who hid there as a child | the builder's daughter | a buyer who wants to build something new there | a soldier || =She looks at the roof, and the child asks if this is where she was <a secret>.
? What is the effect of the line "Then the years with nobody"? | A short sentence covers a long, empty time. | It explains the war. | It makes us laugh at the people who left the house. | It describes the garden. || =The rhythm mirrors the content: emptiness.
? What does the last line mean? | The house recognises and welcomes her. | The house is about to fall down. | The house wants to frighten the child. | The door must be repaired. || =In the war it creaked in the wrong places. Now it is safe to be honest.
# My Side of It
Before you say anything, let me explain.

First of all, I didn't *steal* the bike. I moved it. There is a difference. It was leaning against a wall, not locked, and it looked lonely.

Secondly, I was going to bring it back. I had only planned to ride to the bridge. But the thing about bridges is that there's always another side.

Thirdly, I had no way of knowing that it belonged to a nurse. Or that she was on her way to somebody. Or that the somebody was old Mr Finch at number 6. How could I know that? It's not as if bikes have names on them. Well, this one did. But it was a small sticker.

He's fine, by the way. She ran the whole way. Two kilometres. Everybody keeps telling me that. "She *ran*, Danny."

I've cleaned the bike. I've oiled the chain. I have written a letter that starts with "Before you say anything", and I have thrown it away eleven times.

This is number twelve. It's the first one that says sorry.

I'm sorry.
? What has Danny done? | He has taken a bike. | He has hurt Mr Finch. | He has broken a bridge. | He has lost a letter. || =He calls it <moving> the bike.
? Who needed the bike? | a nurse who was visiting a patient | Mr Finch | Danny's sister | a postman who lived near the bridge || =She was on her way to Mr Finch.
? How did the nurse get to Mr Finch? | on foot | by car | by bus | on another bike || =<She ran the whole way. Two kilometres.>
? How can we tell that Danny knew more than he first says? | He admits that there was a name on the bike. | He was seen by the police. | He had met the nurse. | He says that he had borrowed the bike many times before. || =<Well, this one did. But it was a small sticker.>
? What kind of narrator is Danny? | unreliable: he makes excuses and changes his story | all-knowing | an old man looking back | neutral: he describes the facts without giving an opinion || =We have to read between the lines, because he leaves things out.
? What is the turning point in the text? | when he stops explaining and says sorry | when he reaches the bridge | when he oils the chain | when he sees the sticker || =Eleven letters with excuses, and the twelfth with an apology.
? What does the title suggest? | There is another side to the story. | Danny lives across the river. | The bike lay on its side. | Danny is on the nurse's side. || =<My side> means his version. It also reminds us of the bridge: <there's always another side>.
# The Vote
The river had always given the village its fish, its water and, every tenth year or so, a flood.

After the worst flood, the elders called a meeting. A man from the city had offered to build a wall. It would be high and beautiful, he said, and nobody would ever be wet again.

"And the fish?" asked Old Sunniva.

"You can buy fish," said the man.

They voted. Forty-one hands went up for the wall. One stayed down.

The wall was high, and it was beautiful. For a year, people went for evening walks along it. They couldn't see the river any more, but they could hear it if they were quiet. After a while, they weren't quiet.

The wells dried out in the third year. The children who were born that spring drew the river as a grey line, because that was what it looked like.

When the next vote was held, it was about whether to buy water from the man in the city. Forty-one hands went up.

Old Sunniva wasn't there. She had gone to live on the other side. They say that on still nights you can hear somebody laughing, and something splashing.
? What did the man from the city offer? | to build a wall | to buy the fish | to move the village | to dig a well || =He <had offered to build a wall>.
? How many voted against the wall? | one | forty-one | none | ten || =<One stayed down.>
? What happened to the wells? | They dried out. | They were flooded. | They were sold. | They were moved. || =<The wells dried out in the third year.>
? Why did the children draw the river as a grey line? | They had only ever seen the wall. | They had only grey pencils. | The water was dirty. | It was winter. || =For them, the wall **was** the river.
? What does the man gain in the end? | He can sell them what they used to have for free. | He becomes an elder and moves to the village. | He gets a house by the river. | Nothing. || =First fish, then water.
? What kind of text is this? | a modern fable with a message | a news report about a flood | a love story | a travel guide || =The village has no name, the people are types, and the events stand for something bigger.
? What could be the message? | Solving one problem without thinking of the whole can create a bigger one. | Old people should not be allowed to vote about things that concern the young. | Floods are good for you. | Voting is useless. || =The wall stopped the floods, but also the fish, the water and the connection to nature.
# Black Ice
The car stopped with its nose in the snow, and for a moment there was no sound but the ticking of the engine.

"Are you all right?" asked my stepfather.

"Fine," I said. It was the longest conversation we'd had since August.

There was no signal. The road behind us was a mirror. He got out, slipped, swore, apologised for swearing, and started digging with a frying pan that he had, for some reason, in the back.

I watched him through the window. He dug like he did everything else: carefully, and a little wrong.

After ten minutes I got out. I took the lid of the cool box and began on the other wheel.

"Your dad would have had chains," he said after a while.

"Dad would have had a satellite phone and a plan," I said. "And he'd have shouted the whole time."

He stopped digging. I hadn't meant to say it. It just hung there in the cold, like our breath.

"I've got soup," he said finally. "In a flask. It's the green one you don't like."

"I like it," I said. "I just never said."
? What has happened? | The car has slid off the road. | The engine has exploded. | They have run out of petrol. | They have hit another car. || =The nose of the car is in the snow, and the road is <a mirror> of ice.
? What does the stepfather dig with? | a frying pan | a spade | the lid of a box | his hands || =<A frying pan that he had, for some reason, in the back.>
? How has their relationship been since August? | They have hardly talked. | They have argued every day. | They have been best friends. | They haven't met. || =<It was the longest conversation we'd had since August> – and it was one word.
? Why does the stepfather mention the narrator's dad? | He feels that he isn't good enough. | He wants the narrator to phone him. | He wants the chains. | He is angry with him. || =He compares himself with the father and expects to lose.
? What do we learn about the father? | He was well prepared, but he shouted. | He was a good cook. | He was lost in the snow. | He never made plans, but he was always kind. || =<A satellite phone and a plan … and he'd have shouted the whole time.>
? What is the soup really about? | a new beginning between them | hunger | the cold weather | how bad the stepfather is at cooking || =When the narrator says <I like it. I just never said>, it is also about him.
? How does the title fit the story? | The danger that can't be seen is also in their relationship. | The ice is black because it's night. | The car is black. | It's the name of the road where the stepfather grew up. || =Black ice is invisible and dangerous. So are all the things they haven't said.`);
const TOLK = spm(`? What is the difference between plot and theme? | The plot is what happens, and the theme is what it is about on a deeper level. | They are the same. | The theme is what happens first. | The plot is what the main character wants, and the theme is what stops them from getting it. || =Plot: a girl gets off a lift. Theme: how groups treat outsiders.
? What is an unreliable narrator? | a narrator we can't fully trust | a narrator who speaks quietly | a narrator with a bad memory for names | a narrator who isn't in the story || =The narrator may lie, leave things out or fool themselves.
? What is an open ending? | The reader must decide what happens next. | The story ends happily. | The last page is missing. | The door is open in the last scene. || =The author leaves the question to us.
? What does it mean that a character is "round"? | complex, with several sides | overweight | friendly to everyone | only good or only bad || =Flat characters have one main quality. Round characters can surprise us.
? A story begins with "It was the third time that day I had buried the box." What is the effect? | It raises questions at once. | It explains everything. | It describes the setting in detail. | It introduces all the characters. || =What box? Why three times? We have to read on. This is called starting <in medias res>.
? Which sentence shows instead of telling? | Her hands wouldn't stay still. | She was nervous. | She felt very nervous indeed. | Everybody knew that she was nervous. || =We see the hands and understand the feeling ourselves.
? "The curtains hung like tired flags." What mood does it create? | sad and worn out | exciting and joyful | romantic | funny || =<Tired> flags suggest defeat.
? Which is a good interpretation with evidence? | The wall may symbolise fear, since it is built after the flood and hides the river. | The wall is a wall. | I think the wall is boring, and the author could have written about something else. | The wall is grey. || =It makes a claim and supports it with details from the text.
F Which questions help you to find the theme? | How does the main character change? ; What does the title suggest? ; What is repeated? | How many pages are there? ; Is the font easy to read? || =Change, title and repetition often point to the theme.
F Which of these are signs of an unreliable narrator? | The story keeps changing. ; Other characters react as if something is wrong. ; The narrator says "trust me" a lot. | The text is in the past tense. ; The narrator has a name. || =Look for gaps between what is said and what we understand.
R Put the parts of a classic plot in order. | Introduction / Rising action / Climax / Falling action / Resolution || =The climax is the most exciting point, where the conflict is decided.
M Tap the sentence that is foreshadowing. | We packed the car and sang all the way. / "The ice looks thick enough," said Ben, and nobody answered. / Mum had made sandwiches. | 1 || =The silence hints that something will go wrong with the ice.
G Complete the analysis. | The narrator is [unreliable|unrelated|unrealistic], since he [leaves out|leaves off|lives out] important facts. This [creates|does|makes to] tension, because the reader has to [read between|look over|write under] the lines. || <Unreliable> = upålitelig, <leave out> = utelate, <read between the lines> = lese mellom linjene.
G Complete the analysis. | The story is [set|sat|placed on] in a small village. The wall [symbolises|sympathises|summarises] fear. When it falls, the main character [realises|reminds|recognises] that she has been wrong. || <Be set in> = foregå i, <symbolise> = symbolisere, <realise> = innse.`);
lesing({ id: "e10-skjonn", kap: "Lese", navn: "Interpreting stories", ikon: "Lit", om: "Tema, symbol, forteller og det som står mellom linjene.",
  forklar: () => [
    { t: "**Handlingen** er det som skjer. **Temaet** er det teksten egentlig handler om.", f: tab([["Plot", "Theme"], ["<A girl has to get out of a lift.>", "<How groups treat outsiders>"], ["<A boy tells the teacher the truth.>", "<Honesty and friendship>"]]) },
    { t: "Kan du stole på **fortelleren**? Noen pynter på sannheten. Se etter unnskyldninger og ting som ikke stemmer.", f: arket("<\"It's not as if bikes have names on them. Well, this one did. But it was a small sticker.\">\n\n**Vi forstår:** Han så navnet.") },
    { t: "Det viktigste blir ofte ikke sagt. I god dialog handler suppen ikke om suppe.", f: linjer([[["\"I like it. I just never said.\"", "oransje", "det de sier"], "→", ["I like you.", "lilla", "det de mener"]]]) },
    { t: "En tolkning er sterk når den bygger på teksten: **påstand + bevis + forklaring**.", f: bokser([["Claim", "<The house is on the refugees' side.>", "bla"], ["Evidence", "<\"I learned to creak in the wrong places.\">", "oransje"], ["Explanation", "<It leads the soldiers away from the roof.>", "gronn"]]) }
  ] }, FORT10, [av(TOLK), av(TOLK)]);

const DIKT10 = tekster(`# Notification
My phone lights up. It isn't you.
It's rain at six. It's shoes for less.
It's someone's cousin's new tattoo.
It's *Rate your visit: No or Yes?*

I turn it over, face to wood,
the way you'd turn a playing card.
I told myself I'd be so good
at this. I'm not. It's very hard

to be the sender of the last
three messages, all blue, all read.
The typing dots appear, then pass.
I know the things you haven't said.
? What is the speaker waiting for? | a message from one particular person | a weather report | a pair of shoes | a phone call from the bank || =<It isn't you.>
? What do we learn about the last three messages? | The speaker sent them, and they have been read but not answered. | They were sent by the other person, but the speaker hasn't dared to read them. | They were deleted. | They contained pictures. || =<The sender of the last three messages, all blue, all read.>
? What is the phone compared to? | a playing card | a door | a rose | a mirror || =<The way you'd turn a playing card.>
? Why does the poet list the rain, the shoes and the tattoo? | to show how unimportant everything else is | to show that the speaker likes shopping | to describe a holiday | to make the poem rhyme || =The world keeps sending messages, but not the one that matters.
? What happens with the "typing dots"? | The other person starts to write, but stops. | The phone breaks. | The speaker sends a new message. | The battery runs out. || =<The typing dots appear, then pass.>
? What does the last line mean? | The silence itself is an answer. | The speaker can read minds. | The other person has called. | The speaker has forgotten something. || =What isn't said tells the speaker everything.
? How do rhyme and form work with the theme? | A strict, old form is used for a very modern pain. | There is no rhyme, only chaos. | The rhymes make it a children's song. | The form tells us about the weather. || =The rhymes go ABAB, like in many old love poems. The feeling is the same, only the technology is new.
# A Poison Tree (William Blake, 1794)
I was angry with my friend:
I told my wrath, my wrath did end.
I was angry with my foe:
I told it not, my wrath did grow.

And I watered it in fears,
Night and morning with my tears;
And I sunned it with smiles,
And with soft deceitful wiles.

And it grew both day and night,
Till it bore an apple bright.
And my foe beheld it shine,
And he knew that it was mine,

And into my garden stole
When the night had veiled the pole;
In the morning glad I see
My foe outstretched beneath the tree.
O foe | fiende | venn | nabo | bonde || <Foe> er et gammelt ord for <enemy>.
O wrath | sinne, vrede | glede | sorg | redsel || <I told my wrath, my wrath did end>: Da sinnet ble sagt høyt, tok det slutt.
? What happened when the speaker told his friend about his anger? | It disappeared. | It grew. | The friend left. | They planted a tree. || =<I told my wrath, my wrath did end.>
? How does the speaker feed his anger against the enemy? | with fears, tears and false smiles | with water and bread | by telling him about it every morning | with songs || =He hides it and lets it grow.
? What does the tree stand for? | anger that is kept secret | hope | a real garden | friendship that grows for years || =The whole poem is one long metaphor: anger is a plant.
? What has happened to the enemy at the end? | He is lying dead or poisoned under the tree. | He has become a friend. | He has fallen asleep after work. | He has cut down the tree. || =<My foe outstretched beneath the tree.>
? Why is the word "glad" disturbing? | The speaker is happy about another person's death. | It is an old word. | It doesn't rhyme. | It describes the apple. || =The poison has also changed the speaker.
# I'm Nobody! Who Are You? (Emily Dickinson, published 1891)
I'm nobody! Who are you?
Are you nobody, too?
Then there's a pair of us – don't tell!
They'd banish us, you know.

How dreary to be somebody!
How public, like a frog
To tell your name the livelong day
To an admiring bog!
? Who does the speaker talk to? | another "nobody" | a frog | a famous person | a teacher || =<Are you nobody, too?>
O dreary | kjedelig, trist | spennende | farlig | lett || Dikteren synes det må være kjedelig å være «noen».
? What are famous people compared to? | frogs | bogs | birds | kings || =<How public, like a frog.>
? What does the frog do all day? | says its own name | hides | sleeps | catches flies || =<To tell your name the livelong day.>
? Who is the "admiring bog"? | the public that looks up to famous people | a group of friends | the frogs that are afraid of the water | the speaker's family || =A bog is a swamp. Calling the audience a swamp isn't very flattering.
? How does the speaker feel about being nobody? | proud and amused | bitter | frightened | ashamed || =The exclamation marks and <don't tell!> make it sound like a fun secret.
? Why does the poem still feel modern? | It could be about people who want attention online. | It mentions phones. | It uses slang that was invented by young people. | It has a rapper in it. || =Repeating your own name to an admiring crowd is something we recognise.
# Scene 12 (from a film script)
INT. KITCHEN – NIGHT

*Only the light from the fridge. MARA (16) stands barefoot in front of it. She isn't looking for food.*

*The front door opens. RUTH (45) comes in, still in her uniform. She doesn't turn on the light.*

RUTH: You're up.

MARA: So are you.

*Pause. Ruth puts an envelope on the table. It has been opened and glued shut again.*

RUTH: This came for you. A week ago.

*Mara looks at the envelope. The fridge begins to hum.*

MARA: You read it.

RUTH: I'm your mother.

MARA: That's not an answer.

*Close-up: Ruth's hand, still on the envelope. She isn't letting go.*

RUTH: Scotland is a long way away.

*Mara closes the fridge. Darkness.*
? Where does the scene take place? | in a kitchen | in a school | in Scotland | in a hospital || =<INT. KITCHEN – NIGHT.> <INT.> means interior: indoors.
? What has Ruth done? | opened a letter that wasn't hers | lost her job | bought a ticket | turned off the electricity || =The envelope <has been opened and glued shut again>.
? What is the letter probably about? | a place at a school or a job in Scotland | a bill that Ruth has forgotten to pay | a birthday party | a new fridge || =<Scotland is a long way away> suggests that Mara may be leaving.
? What does the close-up of Ruth's hand tell us? | She doesn't want to let her daughter go. | She has hurt her hand. | She wants to buy the letter. | She is hungry. || =The hand on the envelope says what Ruth can't say.
? Why, do you think, does nobody turn on the light? | They are avoiding seeing and being seen. | The lamp has been broken for a long time. | They are saving money. | It is morning. || =The darkness mirrors the secrets between them.
? "That's not an answer." What does Mara mean? | Being a mother doesn't give Ruth the right to read her letters. | Ruth isn't really her mother. | She didn't hear what Ruth said. | Ruth should have read all of the letter before she glued it. || =Ruth uses her role as an excuse, and Mara doesn't accept it.
? What can film do here that a novel would have to do in words? | let light, sound and close-ups tell the story | describe the past | explain exactly what everybody is thinking | give the characters names || =The fridge, the hum, the hand and the darkness do the work.
# Small Town Radio (song lyrics)
*Verse 1*
There's one red light and it's always red,
one shop that sells both guns and bread,
and the DJ plays what he always played,
songs about the ones who stayed.

*Chorus*
But I've got a suitcase under my bed
and a map of the world in the back of my head,
and the signal's weak, but it's coming through:
small town radio, I'm leaving you.

*Verse 2*
My father drove this road to work
till they closed the mill and they sold the church.
Now he tunes the dial till he finds the game,
and every town has a different name,
and they all sound the same.

*Last chorus*
I've got a suitcase in my hand
and a song I didn't understand
till the signal broke and the road was new:
small town radio, I'm missing you.
? What does the singer plan to do? | leave the town | open a shop | work at the mill | become a DJ || =<I'm leaving you.>
? What has happened to the mill? | It has closed. | It has burned down. | It has been painted. | It has opened again. || =<They closed the mill.>
? "And the signal's weak, but it's coming through." What could the signal stand for? | the call from the world outside | the traffic light in the main street | the church bells | the father's car || =The song uses radio as an image of longing.
? What has changed in the last chorus? | <leaving> has become <missing> | the town has become a city | the father sings | the suitcase is lost || =One word turns the meaning around.
? What kind of life does verse 2 describe? | a place that has lost its work and its meeting places | a rich and lively town | a lively holiday resort with music on every corner | a town at war || =The mill and the church are gone.
? Why does a chorus work so well when it returns with small changes? | We notice exactly what is different. | We fall asleep. | It saves paper. | It makes the song shorter. || =Repetition creates expectation, and the change breaks it.
? What is the theme? | wanting to leave home, and missing it when you have left | learning to repair radios | how to get a job at a radio station in a small town | driving safely || =The two choruses show both sides of the feeling.
# To the Class That Comes After Us (a speech)
Dear future owners of our desks,

You will find things. Under desk number six there is a drawing of a teacher as a potato. We're sorry. It was a very good potato.

You'll be told that these are the best years of your life. Don't believe it. Some days are. Some days are just Tuesday.

You'll be told to know what you want. We didn't. We wanted lunch. We wanted the bell to ring. We wanted somebody to sit next to us, and to pretend that we didn't care.

So here is what we know, after three years. We know that the person who laughs the loudest is sometimes the loneliest. We know that the one who says "I didn't study at all" did. We know that "Are you OK?" is a small sentence that can carry a very heavy weight.

We leave you the window that doesn't close, the clock that is four minutes slow, and the good bench. Fight for the bench.

And be kind. Not because it's on a poster. Because it's Tuesday, and somebody needs it.
? Who is the speech for? | the pupils who will start next | the teachers | the parents | the head teacher || =<Dear future owners of our desks.>
? What is under desk number six? | a drawing | a potato | a letter | a phone || =<A drawing of a teacher as a potato.>
? What do the speakers say about "the best years of your life"? | It isn't true every day. | It is completely true. | It is what they felt all the time. | It comes later. || =<Some days are. Some days are just Tuesday.>
? Which device is used in "We know that … We know that … We know that …"? | repetition (anaphora) | irony | a question | a comparison (simile) || =Starting several sentences in the same way creates rhythm and weight.
? What does "a small sentence that can carry a very heavy weight" mean? | Asking how someone is can mean a lot. | The sentence is difficult to spell. | Short sentences are bad. | People are heavy. || ="Are you OK?" can help somebody who is having a hard time.
? What is "Tuesday" used as a symbol of? | ordinary days | holidays | bad luck | the end of school || =Life mostly consists of ordinary days, and that's when kindness is needed.
? How do the speakers keep the listeners' attention? | by mixing humour with serious points | by using difficult words | by speaking only about rules | by listing numbers || =The potato makes us laugh, and then we're ready for what they really want to say.
# Inheritance
My grandmother left me a drawer.
Not the desk. My uncle has the desk.
Only the drawer, wrapped in a towel,
with everything still in it.

Eleven buttons. A key to nothing.
A tram ticket to the end of the line.
A list in her handwriting:
*milk, thread, forgive Ada, stamps.*

I've bought the milk. I've found the thread.
I've put a stamp on this.
Nobody in the family
will tell me who Ada is.
? What did the speaker inherit? | a drawer | a desk | a tram | a towel || =<My grandmother left me a drawer.>
? Who got the desk? | the uncle | Ada | the speaker | nobody || =<My uncle has the desk.>
? Which item on the list is different from the others? | forgive Ada | milk | thread | stamps || =It is a feeling, not a thing you can buy.
? What does the reader never find out? | who Ada is and what she did | what the grandmother left | where the desk is | what was on the list || =<Nobody in the family will tell me who Ada is.>
? What does it tell us that "forgive Ada" stands between thread and stamps? | Big things are hidden in the middle of everyday life. | Ada sold thread and stamps in a shop near the tram. | Grandmother was forgetful. | Forgiving is as easy as shopping. || =The contrast makes the line stand out.
? What might "I've put a stamp on this" mean? | The poem itself is a letter to Ada. | The speaker collects stamps. | The drawer is for sale. | The speaker is moving. || =The speaker is trying to finish the grandmother's list, including the difficult point.
? The poem has no rhymes. What does it have instead? | concrete things, pauses and a surprising detail | a chorus that is repeated after each verse | exact numbers only | nothing || =Free verse builds on images, line breaks and rhythm.`);
const VIR = PAR(parbank(`alliteration = several words begin with the same sound: “wild and windy” || Bokstavrim.
rhyme = words end with the same sound: “light” and “night” || Rim.
repetition = saying the same word several times in a row to give it weight || Gjentakelse.
metaphor = something is described as if it were something else || Metafor.
rhetorical question = a question that doesn't need an answer || Retorisk spørsmål.
contrast = opposites are placed next to each other || Kontrast.
rule of three = three words or phrases in a row: “faster, higher, stronger” || Tretrinnsregelen.
stanza = a group of lines in a poem || Strofe.
refrain = the part of a song or a poem that returns after every verse || Omkved eller refreng.
close-up = the camera shows a face or an object from very near || Nærbilde.
flashback = a scene from an earlier time || Tilbakeblikk.
voice-over = we hear a voice, but can't see the person speaking || Fortellerstemme.
onomatopoeia = a word that sounds like what it means: “buzz” || Lydord.
free verse = poetry without fixed rhyme or rhythm || Frie vers.
low angle = the camera looks up at a person, who seems powerful || Froskeperspektiv.`), { par: ["", "<Match each device with its meaning.>"], a: ["", "<What is this called?>"], b: ["", "<What does this term mean?>"] }, "Handler det om lyd, bilde, oppbygning eller kamera?");
const VIRS = GR(gruppebank(`Alliteration | Peter picked purple plums. ; the wild, wet wind ; bigger, better, bolder ; a dark and dreary day || Flere ord begynner med samme lyd.
Simile | light as a feather ; eyes like stars ; as stubborn as a goat ; sleep like a log || <Like> eller <as>.
Rhetorical question | Who doesn't want to be free? ; Is this really who we are? ; How long must we wait? ; What could possibly go wrong? || Taleren venter ikke på svar.
Metaphor | Hope is a small candle. ; The city is a jungle. ; Her words were a warm blanket. ; My memory is a sieve. || Noe **er** noe annet.`), { sorter: ["", "<Which device is it? Sort.>"], hvilke: ["", "<Which are examples of “#”?>"] }, "Les høyt. Hører du like lyder, eller ser du et bilde?");
lesing({ id: "e10-dikt", kap: "Lese", navn: "Poems, songs, film and speeches", ikon: "Art", om: "Dikt fra 1794 til i dag, en filmscene, en sangtekst og en tale.",
  forklar: () => [
    { t: "Les et dikt minst **tre ganger**: først for lyden, så for meningen, og til slutt for det som skurrer eller overrasker." },
    { t: "Et bilde kan bære et helt dikt. Hos Blake er sinnet en **plante**.", f: linjer([[["anger", "rod", "sinne"], "→", ["a tree", "gronn", "vokser i hemmelighet"], "→", ["an apple", "oransje", "farlig og fristende"]]]) },
    { t: "Film forteller med lys, lyd og kamera. Spør: Hva **ser** jeg, og hva får det meg til å føle?", f: tab([["Grep", "Virkning"], ["<close-up>", "Følelser, viktige detaljer"], ["<low angle>", "Personen virker mektig"], ["<darkness>", "Hemmeligheter, uro"]]) },
    { t: "Taler lever av **rytme**. Gjentakelse og tre på rad gjør at vi husker dem.", f: arket("<**We know that** the person who laughs the loudest is sometimes the loneliest.\n**We know that** the one who says \"I didn't study\" did.\n**We know that** \"Are you OK?\" is a small sentence …>") }
  ] }, DIKT10, [VIR.par(4), VIRS.sorter(2, 3), VIR.b, VIRS.sorter(3, 2)]);

const ART10 = tekster(`# The Button That Does Nothing
In 2004, a newspaper in New York revealed that most of the city's pedestrian buttons, the ones you press to make the lights change, no longer worked. Computers had taken over the traffic lights years earlier. Removing the buttons would have cost too much, so they were left there. People kept pressing them.

They are not alone. Many office buildings have thermostats that aren't connected to anything. Workers turn them up or down and report that they feel better.

Psychologists call this the *illusion of control*. We find it easier to wait when we believe that we are doing something. Forty seconds at a red light can feel shorter to someone who has pressed a button.

Is this harmless? In most cases, yes. But it's worth asking where else in life we are pressing buttons that aren't connected. Do we sign online petitions because they work, or because they make us feel better?

The next time you wait for a green light, press the button. It may do nothing at all. But you'll feel great.
? Why did the buttons in New York no longer work? | Computers had taken over the lights. | They had been stolen. | The city had no electricity. | People had broken them. || =<Computers had taken over the traffic lights years earlier.>
? Why weren't the buttons removed? | It was too expensive. | People protested. | They were beautiful. | Nobody knew about it. || =<Removing the buttons would have cost too much.>
? What is the "illusion of control"? | believing that you influence something when you don't | controlling traffic lights | being afraid of losing control over your own life | a magic trick || =The button changes how we feel, not what happens.
O harmless | ufarlig | skadelig | hjelpeløs | hjemløs || <-less> betyr «uten»: uten skade.
? Why does the writer mention online petitions? | to make us think about whether our actions have an effect | to sell a product | to explain how computers work | to make us sign a petition against buttons that don't work || =The writer goes from a funny fact to a more serious question.
? What does the ending do? | It returns to the button with humour. | It warns us about traffic. | It gives new statistics. | It asks for money. || =The text comes full circle.
? Which statement would the writer agree with? | Feeling that we act isn't always the same as making a difference. | Petitions should be forbidden. | People are stupid. | All buttons should be removed. || =That is the serious point behind the amusing examples.
# When the Cod Disappeared
In 1497, sailors on John Cabot's ship reported that the sea off Newfoundland was so full of cod that they could catch them in baskets.

For almost five hundred years, the fish seemed endless. Whole communities were built on it. Then, in the 1950s, came the factory ships. They fished day and night, in all kinds of weather, and froze the catch on board. In 1968, more than 800,000 tonnes of northern cod were landed, far more than ever before.

Scientists began to warn that something was wrong. So did many of the local fishermen, who noticed that the fish were getting smaller. But the official numbers looked good, and politicians feared for the jobs.

On 2 July 1992, the Canadian government closed the fishery. It was supposed to last for two years. About 30,000 people in Newfoundland lost their work overnight, one of the largest layoffs in Canadian history.

In the end, the ban lasted for thirty-two. In 2024 the government declared the ban over, but only a small catch was allowed.

The cod teaches us a simple lesson: nature doesn't send a bill every month. It sends one, at the end.
? What did the sailors say about the cod in 1497? | There were so many that they could be caught in baskets. | They were so small that it wasn't worth catching them. | They were impossible to catch. | They tasted bad. || =<They could catch them in baskets.>
? What changed in the 1950s? | Large factory ships started fishing. | The sea froze. | People stopped eating fish. | The fishery was closed. || =The ships could fish <day and night>.
? What had local fishermen noticed? | The fish were getting smaller. | The fish were getting bigger. | The water was warmer. | There were more sharks. || =This was a warning sign.
? Why didn't the politicians act earlier? | They were worried about jobs. | They had never heard of cod. | They wanted to protect the fish. | They lived too far away. || =<Politicians feared for the jobs.>
S The fishery opened again after two years, as planned. | False || =It was supposed to be two years, but it took thirty-two.
? What does "nature doesn't send a bill every month" mean? | We don't notice the damage until it's too late. | Nature is free, so nobody has to pay for the fish. | Fishermen must pay taxes. | Post is slow in Newfoundland. || =The cost builds up quietly, and then everything has to be paid at once.
? What is ironic about the politicians' choice? | By protecting the jobs, they helped to destroy them. | They liked fish. | They closed the fishery. | They listened to the scientists. || =30,000 people lost the very jobs that politicians had wanted to save.
# The Village Where Everybody Is Rich
Imagine a village with ten families. Nine of them earn 300,000 kroner a year. The tenth earns 10 million.

What does an average family earn? If you add everything up and divide by ten, the answer is 1,270,000. "The average income in our village is almost 1.3 million," says the mayor, and it's perfectly true. It's also nonsense, because no such family exists.

This is why statisticians often prefer the *median*. Line everybody up from the poorest to the richest and pick the one in the middle. In our village, the median is 300,000. That's a number that people would recognise.

Neither number is a lie. But the one you choose decides which story you tell. A politician who wants to say that things are going well will mention the average. Her opponent will mention the median.

So when somebody shows you a number, ask three questions. What was counted? Who did the counting? And what would the number look like if we had counted in another way?

Numbers don't lie. But they can be asked to leave the room before the interesting part.
? How many of the families earn 300,000? | nine | ten | one | none || =<Nine of them earn 300,000 kroner a year.>
? What is the median? | the one in the middle when everybody is lined up | the sum of everything divided by the number of people | the highest number | the most common mistake || =<Line everybody up … and pick the one in the middle.>
? Why is the average "nonsense" in this village? | It doesn't describe any of the families. | The mayor has added wrongly. | Nobody works there. | It's too low. || =One very rich family pulls the average up.
? Why would a politician in power choose the average? | It makes the situation look better. | It is easier to spell. | It is the only correct number. | It makes people angry. || =1.27 million sounds better than 300,000.
F Which questions does the writer advise you to ask? | What was counted? ; Who did the counting? | How many decimals are there? ; Is the number even or odd? || =And: <what would the number look like if we had counted in another way?>
? What does the last sentence mean? | Important information can be left out. | Numbers are alive. | Meetings are boring. | Politicians shouldn't work with numbers. || =The image says that a number can be true and still hide something.
? What is the writer's main message? | True numbers can still give a false picture. | All statistics are lies. | Rich people should move. | Average and median are the same. || =The writer wants us to be critical, not to stop trusting all numbers.
# Who Owns a Monkey's Selfie?
In 2011, a British photographer was in Indonesia to take pictures of a group of black macaques. He put his camera on a tripod, he says, and let the monkeys come close. One of them pressed the button. The result was a grinning self-portrait that went around the world.

Then the trouble began. A website published the picture for free. The photographer protested. The website answered that he couldn't own the copyright, since he hadn't taken the picture. The monkey had, and a monkey can't own anything.

In 2014, the American copyright office agreed that a work must be created by a human being to be protected.

An animal rights organisation disagreed. In 2015 it went to court on behalf of the monkey. In 2017, the two sides made an agreement: the photographer promised to give a quarter of his future income from the pictures to charities that protect macaques. The year after, the judges added that animals can't go to court over copyright at all.

The story is funny. But the question is suddenly serious. If a picture made by a monkey belongs to nobody, what about a picture made by a machine?
? Who pressed the button? | a monkey | the photographer | a tourist | a robot || =<One of them pressed the button.>
? What did the website argue? | that the photographer didn't own the copyright | that the picture had been taken by a robot | that the monkey should be paid | that the picture was fake || =He hadn't taken the picture himself.
? What did the American copyright office say? | Only works made by humans can be protected. | All pictures are free. | The website had to pay. | Animals own the pictures that they take themselves. || =<A work must be created by a human being.>
O on behalf of | på vegne av | på grunn av | på tross av | på toppen av || Organisasjonen snakket for apen, som ikke kunne gjøre det selv.
? How did the two sides settle the conflict? | with a compromise | by giving everything to the monkey | by deleting the pictures | by taking new pictures || =He agreed to give 25 per cent to charities that protect macaques.
? Why does the writer end with a question about machines? | to connect the story to AI and copyright | because the camera was a machine | to make us forget the monkey | because robots take selfies || =The monkey case is a way into a new and bigger discussion.
? What would the logic of the 2014 decision suggest about pictures made entirely by a machine? | They may not be protected by copyright. | The machine owns them. | They belong to the monkey. | They are illegal. || =If a human must be the creator, a purely machine-made picture falls outside. The details are still being discussed.
# Should Voting Be Compulsory?
In Australia, voting isn't just a right. It's a duty. Since 1924, citizens who don't turn up on election day can be fined, currently about 20 Australian dollars. Around nine out of ten vote.

**In favour: Leilani Moss.** People say that it takes away our freedom. But so does paying tax, and we accept it because it benefits all of us. When everybody votes, politicians must think about everybody. In countries where only half the people vote, those who stay at home are often young or poor, and so they are easy to ignore. Besides, nobody forces you to choose. You can hand in a blank paper.

**Against: Edwin Achterberg.** A vote should mean something. If I vote only to avoid a fine, I'm not taking part in democracy, I'm paying a bill. Silence is also a message: when people stay away, politicians should ask why. Forcing them to come hides the illness instead of curing it. If you want more people to vote, give them something worth voting for.
? What can happen to Australians who don't vote? | They may have to pay a fine. | They go to prison. | They lose their job. | Nothing. || =<Can be fined, currently about 20 Australian dollars.>
? What does Leilani compare voting to? | paying tax | going to school | being ill | taking a test || =Both take away some freedom, but benefit everybody.
? Which argument is Leilani's? | Those who don't vote are easy for politicians to ignore. | A forced vote means nothing. | Politicians should ask why people don't want to vote. | Fines are too low. || =She points to the young and the poor.
O compulsory | obligatorisk | frivillig | hemmelig | gratis || Man har plikt til å stemme.
? What does Edwin mean by "hides the illness instead of curing it"? | High turnout can hide that people have lost trust. | Many people don't vote because they are ill that day. | Hospitals need more money. | Fines make people sick. || =The metaphor: low turnout is a symptom, not the disease.
? How does Leilani answer a possible objection? | She points out that you can hand in a blank paper. | She says that freedom is unimportant. | She says that fines should be higher. | She attacks Edwin as a person. || =The objection would be: <I'm forced to choose somebody.>
? What do the two actually agree on? | that it matters that people take part in democracy | that fines are a good idea | that politicians are lazy | that Australia should change its law || =They want the same thing, but disagree about the method.
# Ten Reasons to Love Your New Mattress
*By Nora Lyle, sleep blogger. This text was written in cooperation with Dozy Moon.*

I used to wake up tired. Then a friend told me about a mattress that changed my life.

Scientists agree that sleep is important. That's exactly why I chose Dozy Moon. After only three nights I felt ten years younger. My skin is clearer, and my marks have gone up.

"I've tried them all," says Tom, a satisfied customer. "Nothing else comes close."

In a survey, 94 per cent said that they would recommend Dozy Moon to a friend.* Can so many people be wrong?

Don't wait. The offer ends on Sunday. Your body will thank you.

*\*The survey was answered by 17 customers who had already received a free pillow.*
? What is the purpose of the text? | to sell a mattress | to inform about sleep research | to entertain children | to warn against a product || =It looks like a blog post, but it is an advert.
? Which words tell you that Nora has been paid or rewarded? | in cooperation with Dozy Moon | a friend told me | scientists agree | your body will thank you || =By law, advertising has to be marked. It's often done in small print.
? What do the scientists in the text actually agree on? | that sleep is important | that Dozy Moon is best | that mattresses give better marks | that young people sleep too much || =The writer places a true fact next to the product, as if the scientists supported it.
? What is wrong with the survey? | Few people were asked, and they had got a gift. | The number is too low. | It is too old. | The scientists forgot to ask about the price. || =17 happy customers with free pillows can't tell us what people in general think.
? Why does the text say that the offer ends on Sunday? | to make us act before we think | because shops are closed on Mondays | because the mattress is old | to be helpful || =Time pressure is a common sales trick.
F Which tricks are used? | a personal story ; a customer who praises the product ; time pressure | both sides of the case ; independent tests || =A trustworthy review would also mention weaknesses.
? "Can so many people be wrong?" How would a critical reader answer? | Yes, and besides, there were only sixteen of them. | No, never. | Only on Sundays. | Yes, because sleep isn't important. || =94 per cent of 17 is 16 people. A rhetorical question is not an argument.
# The Material We Forgot to Notice
Look around you. Unless you are in a forest, you can probably see some concrete. It's the most used material in the world after water, and hardly anybody ever talks about it.

The Romans were masters of it. The dome of the Pantheon in Rome is about 1,900 years old, and it's still the world's largest dome of unreinforced concrete.

But there's a price. To make cement, the powder that holds concrete together, you have to heat limestone to about 1,450 degrees. The stone releases CO₂, and so does the fire. Cement alone is responsible for around eight per cent of the world's CO₂ emissions. That's more than twice as much as flying.

Can we live without it? Hardly. Hospitals, bridges and water pipes depend on it. But we can use less, keep old buildings instead of tearing them down, and capture the CO₂ before it escapes. In Brevik in Norway, a cement factory began to do exactly that in 2025.

So the next time somebody tells you about their flight, ask them about their kitchen floor.
? What is the most used material in the world after water? | concrete | wood | steel | plastic || =<The most used material in the world after water.>
? What is cement? | the powder that holds concrete together | another word for stone | a kind of fuel that is used in factories | a Roman building || =<Cement, the powder that holds concrete together.>
? Why does making cement release CO₂? | Both the limestone and the fire give off CO₂. | It is transported by plane. | The factories are old and need to be repaired. | It contains water. || =<The stone releases CO₂, and so does the fire.>
? Which comparison is used to show how large the emissions are? | flying | driving | farming | heating || =<More than twice as much as flying.>
S The writer thinks that we should stop using concrete completely. | False || =<Can we live without it? Hardly.> The writer suggests using less and capturing CO₂.
? What does the writer do in the first paragraph? | makes the reader look at something familiar in a new way | gives a definition of CO₂ | tells a story about how the Romans built their houses | criticises the reader || ="Look around you" involves the reader directly.
? What is the point of the last sentence? | The biggest problems aren't always the ones we talk about. | Kitchens are more dangerous than planes. | We should fly more. | Floors should be made of wood. || =It is a humorous way of saying that concrete deserves attention, too.
# Space or Schools?
**"Look up," says Imani Brandt.** Every time a rocket is launched, somebody asks why we don't spend the money on schools instead. I understand the question, but it's built on a false choice. The American space agency gets less than half a per cent of the federal budget. Weather satellites save thousands of lives each year. The kind of sensor in your phone's camera was developed at a space laboratory. When we solve impossible problems up there, we get better at solving them down here.

**"Look down," says Rafael Quist.** I love the stars. But let's be honest about who gets to touch them. Today, rich men race each other to the edge of space for a few minutes without gravity. Meanwhile, about two billion people lack safe drinking water. Brandt mentions the camera in my phone. Fine. But we could have developed it without going to the moon. If invention is the goal, why not aim directly at the problems that hurt people the most?
? What does Imani mean by "a false choice"? | We don't have to choose between the two. | People choose the wrong rocket. | Schools are too expensive. | The question is a lie told by politicians. || =She thinks that we can afford both.
? Which example does Imani use? | weather satellites that save lives | clean water | rich men in space | cheap schools || =<Weather satellites save thousands of lives each year.>
? What does Rafael criticise? | that space travel has become a game for the rich | that satellites are ugly | that weather satellites don't save as many lives as people think | that phones have cameras || =<Rich men race each other to the edge of space.>
O lack | mangler | selger | låser | ønsker || To milliarder mennesker mangler trygt drikkevann.
? How does Rafael use one of Imani's own points against her? | He accepts the camera example, but says that it could have been invented without space travel. | He says that most phones had cameras long before anybody travelled to the moon. | He ignores it. | He says that she is lying. || =<Fine. But …> is a concession followed by a counter-argument.
? Which kind of evidence does Imani rely on most? | numbers and examples of useful inventions | personal memories | quotes from people who have been in space | threats || =Less than half a per cent, satellites and sensors.
? What would be the best question to ask both of them? | How do you know what the money would have been used for instead? | Who is your favourite astronaut, and would you like to go to space yourself? | Why do you like stars? | How old are you? || =Both build on assumptions about what would happen with the money and the ideas.`);
const ARG = PAR(parbank(`claim = what the writer wants you to believe || Påstand.
evidence = facts, numbers or examples that support a claim || Bevis.
counter-argument = an argument against your own view || Motargument.
bias = when a writer favours one side || Partiskhet.
target audience = the people a text is written for || Målgruppe.
headline = the title of a news article || Overskrift.
anecdote = a short personal story used to make a point || Anekdote.
sponsored content = an advert that looks like an article || Betalt innhold.
generalisation = a claim about everybody, based on a few || Generalisering.
expert opinion = what a person with special knowledge says || Ekspertuttalelse.
rhetorical question = a question asked for effect || Retorisk spørsmål.
source = where the information comes from || Kilde.`), { par: ["", "<Match each term with its meaning.>"], a: ["", "<What is this called?>"], b: ["", "<What does this term mean?>"] }, "Tenk på en debatt eller en reklame du har sett.");
const ARGG = GR(gruppebank(`Appeals to facts | According to a study from 2023, … ; The numbers have doubled since 2010. ; Tests show that the bridge is unsafe. ; Two out of three pupils agree. || Kalles ofte <logos>.
Appeals to feelings | Imagine your own child in that water. ; Every night, he cries himself to sleep. ; Are you going to just stand there? ; Think of the animals! || Kalles ofte <pathos>.
Appeals to trust | As a doctor with 20 years' experience, … ; I grew up here, and I know this river. ; I have taught children all my life. ; As a former police officer, I can tell you … || Kalles ofte <ethos>.`), { sorter: ["", "<How does the writer try to convince you? Sort.>"], hvilke: ["", "<Which sentences are examples of “#”?>"] }, "Tall, følelser eller tillit til den som snakker?");
lesing({ id: "e10-artikler", kap: "Lese", navn: "Arguments and hidden agendas", ikon: "Arg", om: "Vurder argumenter, tall og hensikten bak en tekst.",
  forklar: () => [
    { t: "En avsender kan overbevise deg på tre måter. Gode tekster bruker alle, men passer på at **fakta** bærer.", f: bokser([["Logos", "Fakta og logikk: <The numbers have doubled.>", "bla"], ["Pathos", "Følelser: <Imagine your own child …>", "rod"], ["Ethos", "Tillit: <As a doctor, I …>", "gronn"]]) },
    { t: "Tall kan være sanne og likevel villede. Se på **gjennomsnitt** og **median**:", f: tab([["Landsbyen", "Kroner i året"], ["Ni familier", "300 000 hver"], ["Én familie", "10 millioner"], ["Gjennomsnitt", "1 270 000"], ["Median", "300 000"]]) },
    { t: "Er teksten **reklame i forkledning**? Let etter: <in cooperation with, sponsored, the offer ends on Sunday>.", f: arket("<94 per cent would recommend it!*>\n\n<*The survey was answered by 17 customers who had already received a free pillow.>") },
    { t: "Når du svarer på et argument, ta det **sterkeste** motargumentet, ikke det svakeste. Da vinner du folk som er uenige med deg." }
  ] }, ART10, [ARG.par(4), ARGG.sorter(2, 3), ARG.b, ARGG.sorter(3, 2)]);

/* ============================================================ SKRIVE OG KILDER ============================================================ */
const KIL10 = spm(`? What is paraphrasing? | saying the same as the source in your own words | copying a text exactly, but with a new title above it | translating a title | making a list of sources || =You still have to name the source, even when you paraphrase.
? What is a direct quote? | the exact words of a source, in quotation marks | the main idea of a source, written in your own words | a question to the author | a number from a graph || =Every word must be the same as in the original.
? Where do you put full information about your sources? | in a list at the end | in the title | nowhere | in the first sentence || =In the text you give a short reference, and in the list you give all the details.
? You change three words in a sentence from a website and don't name it. What is this? | plagiarism | paraphrasing | a summary | good style || =The structure and the idea are still somebody else's.
? Which quote is integrated best? | Lee calls the city "a machine that never sleeps" (2020). | "A machine that never sleeps." This is a quote. | The quote is: "a machine that never sleeps". It is a good quote. | "a machine that never sleeps" || =The quote is part of your own sentence, and the reader knows who said it.
? What do three dots in square brackets [...] in a quote mean? | Something has been left out. | The writer is thinking. | The quote is wrong. | There are three sources. || =You may shorten a quote, but you mustn't change its meaning.
? Which source would be most useful for finding out how teenagers felt about a school closure? | interviews with pupils | the timetable | the address of the school | a dictionary || =The right source depends on your question.
? Two scientists disagree. How do you show this fairly? | Present both views and say what the evidence suggests. | Mention only the one you agree with. | Say that science is useless. | Choose the one with the best photo. || =Readers trust you more when you show the disagreement.
? A source was written by an organisation that wants more hunting. Can you use it? | Yes, but tell the reader who is behind it and compare it with other sources. | No, because organisations that want something can never be trusted at all. | Yes, without mentioning it. | Only the pictures. || =All sources have a point of view. The important thing is to be open about it.
? What does "peer-reviewed" mean? | Other experts have checked the article before it was published. | Friends of the author liked it. | It has been read and shared by more than a thousand people. | It is free. || =It is a quality check used by scientific journals.
? An article claims that "a new study shows" something surprising. What should you do first? | Find the study and see what it really says. | Share it, so that other people can read about it, too. | Ignore it. | Believe it. || =News articles often simplify or exaggerate.
? "People who eat breakfast get better marks." What can't you conclude? | that breakfast is the cause of the better marks | that marks can be compared | that someone has studied it | that breakfast and good marks are connected in some way || =Correlation is not the same as cause. Perhaps both depend on sleep or family life.
? How can you check whether a photo is used in the wrong context? | do a reverse image search | zoom in until it is blurred | ask how many likes it has | change the colours || =A reverse image search shows where the picture has appeared before.
? An AI tool has written a paragraph for you. What is honest? | to follow the school's rules and say how you used it | to hand it in as your own work | to change a few words so that nobody can see it | to delete the history || =And check the facts: such tools can be wrong and sound certain.
F What do you need in a list of sources? | the author ; the title ; the year ; the web address, if it is online | your own name ; how many hours you have worked || =The reader must be able to find the same source.
F Which of these must be credited? | a direct quote ; a paraphrased idea ; a picture made by someone else | your own opinion ; the date of Christmas Day || =Words, ideas and pictures all have an owner.
F Which sentences introduce a source well? | According to Khan (2021), … ; As the report points out, … ; In an interview with the BBC, she explained that … | Someone on the internet said that … ; It is a known fact that … || =The reader must know **who**.
R Put the steps for using a quote in order. | Introduce who is speaking. / Give the exact words in quotation marks. / Add the reference. / Explain what the quote shows. || =Never leave a quote alone. Tell the reader why it matters.
M Tap the sentence that needs a source. | In my opinion, the film is too long. / Only one in ten viewers watched it to the end. / I prefer the book. | 1 || =A number that you haven't counted yourself needs a source.
M Tap the sentence that is the writer's own interpretation. | The poem was published in 1794. / It has four stanzas. / The apple seems to stand for revenge. | 2 || =<Seems to> shows that it is an interpretation. The others can be checked.
G Complete the text. | [According to|Following|Due to] a survey from 2023, most pupils read news on their phones. The report [states|says to|is claiming on] that "few check the source" (p. 12). This [suggests|suggest|is suggested] that schools should teach source criticism [earlier|more early|before of]. || <According to> = ifølge, <state> = slå fast, <this suggests> = dette tyder på.
G Complete the text. | The two articles [draw|make on|pull] different conclusions. Smith [claims|proofs|reasons to] that the plan failed, [whereas|despite|because of] Ortiz [points out|points on|point out] that it was never finished. || <Draw a conclusion> = trekke en konklusjon, <whereas> = mens, <point out> = påpeke.`);
const PARA10 = ombank(`"Bees are responsible for about a third of the food we eat." (Hall, 2019) | According to Hall (2019), roughly one third of our food depends on bees. | Bees are responsible for a third of the food that we eat. | Hall (2019) says that people eat about one third of all the food that bees make. || =The first gives credit, uses new words and keeps the meaning. The second is copied, and the third is wrong.
"The city was not built for people, but for cars." (Reyes, 2018) | Reyes (2018) argues that the planners cared more about traffic than about the inhabitants. | The city wasn't built for people, but for cars. | Reyes (2018) thinks that cities should be built for cars, and that people can live somewhere else. || =The meaning is the same, but the sentence is your own.
"Few pupils admitted that they had not read the book." (Olsen, 2020) | Olsen (2020) reports that not many pupils confessed that they had skipped the book. | Few pupils admitted that they hadn't read the book. | Olsen (2020) reports that very few of the pupils had actually read the whole book. || =Watch out: that few **admitted** it doesn't tell us how many had actually read it.
"Learning a language late in life keeps the brain healthy." (Dhar, 2022) | Dhar (2022) finds that older people who study a new language benefit mentally. | Learning languages late in life keeps your brain healthy. | Dhar (2022) finds that old people can't learn languages. || =New subject, new verb, same content, and the source is named.
"The strike lasted for eleven weeks and changed the town for ever." (Webb, 2016) | Webb (2016) describes how the town was never the same after the eleven-week strike. | The strike lasted eleven weeks and changed the town forever. | Webb (2016) writes that the town went on strike for ever. || =A good paraphrase often starts from the other end of the sentence.
"Most of the plastic in the sea is too small to see." (Ito, 2021) | Ito (2021) explains that the majority of sea plastic is invisible to the naked eye. | Most plastic in the sea is too small to be seen. | Ito (2021) says that there is only a little plastic in the sea. || =<Most> → <the majority>, <too small to see> → <invisible to the naked eye>.
"She never called herself an artist." (Moss, 2017) | Moss (2017) notes that she didn't describe herself as an artist. | She never called herself artist. | Moss (2017) says that nobody else ever thought of her as an artist. || =Be careful with who does what. The last one has changed the subject.
"Winters are getting shorter in the north." (Lund, 2023) | Lund (2023) observes that the cold season in northern areas doesn't last as long as before. | The winters are getting shorter and shorter in the north. | Lund (2023) says that winters are shorter in the north than in the south. || =The last version compares north and south, and that isn't what the source says.`);
const PARV10 = (r, n) => { const x = r.av(vindu(PARA10, n, 6)); return V(`<Which is the best and most honest way of using this source without quoting it?>\n\n<${x.fra.replace(/"([^"]*)"/g, "“$1”")}>`, x.svar, x.feil, [{ t: `<${x.svar}>` }, { t: fork(x.regel) }], { ...EN, hint: "Tre krav: kilden er nevnt, ordene er dine egne, og meningen er den samme." }); };
const KILT = GR(gruppebank(`Primary source | a diary from 1915 ; an interview with a witness ; a photo from the event ; a letter from a soldier ; a law text ; a recorded speech || Laget av noen som var der, eller selve materialet.
Secondary source | a history textbook ; a biography ; a documentary made later ; an encyclopaedia article ; a review of a book ; a news article that sums up a report || Laget av noen som bruker andre kilder.`), { sorter: ["", "<Primary or secondary source? Sort.>"], hvilke: ["", "<Which are examples of a “#”?>"] }, "Var den som laget det, selv til stede?");
ferd({ id: "e10-kilder", kap: "Skrive", navn: "Using sources in a text", ikon: "Ref", om: "Sitere, skrive med egne ord, oppgi kilder og vurdere dem.",
  forklar: () => [
    { t: "Du kan bruke en kilde på tre måter. **Alle** må ha kildehenvisning.", f: tab([["Måte", "Slik gjør du"], ["<quote>", "Nøyaktig de samme ordene i anførselstegn"], ["<paraphrase>", "Samme innhold med egne ord"], ["<summary>", "Bare hovedpoenget, mye kortere"]]) },
    { t: "La aldri et sitat stå alene. Si hvem som sier det, og forklar hva det viser.", f: arket("<Lee (2020) calls the city \"a machine that never sleeps\". The image makes the city sound powerful, but also cold.>") },
    { t: "En parafrase må være både **din egen** og **sann**.", f: feilrett([["Few pupils had read the book. (Kilden sa: few **admitted** …)", "Not many pupils confessed that they had skipped it."]]) },
    { t: "Pass på forskjellen mellom **sammenheng** og **årsak**. At to ting skjer samtidig, betyr ikke at den ene fører til den andre.", f: linjer([[["breakfast", "bla"], "?→", ["better marks", "gronn"]], [["enough sleep", "oransje", "kanskje årsaken til begge"], "→", ["breakfast + better marks", "gronn"]]]) }
  ], oppgave: grader([[av(KIL10), KILT.sorter(2, 3), PARV10, av(KIL10)], [av(KIL10), KILT.sorter(2, 4), PARV10, av(KIL10)], [av(KIL10), KILT.hvilke, PARV10, av(KIL10)], [av(KIL10), PARV10, av(KIL10), KILT.sorter(2, 5)], [av(KIL10), PARV10, av(KIL10), KILT.hvilke]]), unike: 18 });

const FORM10 = ombank(`I saw your ad for the job. | I am writing in response to your advertisement for the position. | I'm writing because of that ad of yours. | I saw your ad, and I want that job so much that I can't sleep! || <In response to> og <position> er vanlige i søknader.
I'm good with people. | I have strong communication skills. | I'm super good with people. | People like me a lot. || Søknader bruker ofte <skills>.
I've worked in a shop before. | I have previous experience of working in a shop. = I have previous experience of shop work. | I've been in a lot of shops, so I know how it works. | I did some shop stuff. || <Previous experience> = tidligere erfaring.
I can start on 1 July. | I am available from 1 July. | 1 July works for me, so call me! | 1 July is cool. || <Available> = tilgjengelig.
Call me if you want to know more. | Please do not hesitate to contact me if you need further information. | Just give me a ring any time if there's more stuff you want to know, OK? | Call me, OK? || <Please do not hesitate to contact me> er en fast avslutning.
We're sorry about the mess. | We apologise for the inconvenience. | We're so sorry for the mess, guys. | Sorry about that! || <Apologise for the inconvenience> = beklage ulempene.
The boss said no. | The manager declined the request. = The request was declined by the manager. | The boss wasn't having it. | The boss just said no way, end of story. || <Decline> er formelt for <say no>.
We need to talk about this soon. | We would appreciate a meeting at your earliest convenience. | We gotta talk, like, soon. | Let's have a chat about this thing as soon as you can, yeah? || <At your earliest convenience> = så snart det passer for deg.
The new rule is unfair. | I would like to express my concern about the new regulation. | The new rule sucks, and everybody at school thinks so. | That new rule is so not fair. || <Express concern about> = uttrykke bekymring for.
Can you help me? | I would be grateful for your assistance. = I would be grateful for your help. | Could you help me out here? Thanks a million! | You need to help me. || <Grateful for your assistance> er høflig og formelt.
Here's my CV. | Please find my CV attached. = I have attached my CV. | CV's here. | Take a look at my CV! || <Attached> = vedlagt.
Thanks for giving me a chance. | Thank you for considering my application. | Thanks a bunch for the chance. | Thanks, you won't regret it! || <Consider an application> = vurdere en søknad.`);
const FORMQ10 = OM(FORM10, { velg: ["", "<Which version belongs in a formal letter?>"], bygg: ["", "<Build the formal version.>"], skriv: ["", ""] }, "Hele ord, ingen slang, og et høflig fast uttrykk.");
const FORMP = PAR(parbank(`ask for = request
get = obtain
tell = inform
start = commence
help = assist
buy = purchase
need = require
say sorry = apologise
about = regarding
more = further
enough = sufficient
make sure = ensure
find out = determine
think about = consider
but = however
so = therefore`), { par: ["", "<Match the everyday word with the formal one.>"], a: ["", "<Which everyday word means the same?>"], b: ["", "<Which formal word means the same?>"] }, "De formelle ordene er ofte lengre og likner på fransk eller latin.");
const FORMT = spm(`R Put the job application in order. | Dear Ms Whitlock, / I am writing to apply for the position of summer assistant at the city library. / I have spent two years as a volunteer in our school library, where I learned to help younger readers. / This work has made me patient and well organised, and I have learned to speak to all kinds of people. / I would be happy to tell you more in an interview. / Yours sincerely, / Imran Solli || Hvorfor du skriver, erfaring, egenskaper, og hva du ønsker skal skje videre.
R Put the letter to the council in order. | Dear Councillor Grant, / I am writing on behalf of the pupils at Fjellvik School about the crossing on Main Street. / In the past year, there have been three accidents there. / We would therefore like to ask the council to put up traffic lights. / We would be glad to meet you and show you the problem. / Yours sincerely, / Maja Lie || Hvem du representerer, problemet med fakta, ønsket, og et tilbud om møte.
? You don't know the name of the person you're writing to. How do you begin and end? | Dear Sir or Madam, … Yours faithfully, | Hi there! … Bye, | Dear friend, … Love, | To you, … Yours sincerely, || I britisk engelsk: ukjent navn gir <Yours faithfully>. Kjent navn gir <Yours sincerely>.
? Which subject line is best for a formal email? | Application for summer job, ref. 2041 | hi!!! | Important | Please read this, it's really important!!! || Mottakeren skal skjønne hva det gjelder uten å åpne e-posten.
? What should you avoid in a formal letter? | contractions such as "don't" and "I'm" | paragraphs | the date | polite phrases such as "I look forward to" || Skriv <do not> og <I am>.
? Which sentence sells you best without bragging? | As captain of my team, I have learned to stay calm under pressure. | I am the best at everything I do, and all my friends agree with me. | I'm not very good at anything, but I try. | Everybody says I'm awesome. || Et konkret eksempel overbeviser mer enn store ord.
? Your friend writes: "Dear Madam, I would hereby like to inquire whether you wish to consume a pizza." Why is it funny? | The tone is far too formal for the situation. | There are several grammar mistakes in the sentence. | Pizza is Italian. | "Madam" is misspelled. || Humoren oppstår når register og situasjon ikke passer sammen.
M Tap the sentence that is too informal. | I am writing to apply for the position. / I have worked as a waiter for two summers. / I'm totally up for working weekends, too. / I look forward to hearing from you. | 2 || Bedre: <I am also available at weekends.>
M Tap the sentence that is too formal for a message to a friend. | Hey, are you coming tonight? / I hereby confirm my attendance. / Bring that game of yours! | 1 || <I'll be there!> holder.
F Which phrases belong in a formal letter? | I look forward to hearing from you. ; I would be grateful if … ; With reference to your letter of 4 May, … | See ya! ; What's up with …? || Faste høflige vendinger.
C Where in the letter do these belong? | Opening: I am writing to … ; With reference to your letter, … ; In response to your advertisement, … / Closing: I look forward to your reply. ; Thank you for your time. ; Please do not hesitate to contact me. || Åpningen sier hvorfor du skriver, og avslutningen peker framover.
G Complete the application. | I would like to [apply for|seek on|apply to get] the position as a guide. I have [experience in|experienced of|experiences with to] working with children, and I consider [myself|me|I] to be responsible. I am [able to|able|can] work evenings. Please find my CV [attached|attaching|attach]. || <Apply for>, <experience in>, <consider myself>, <able to>, <attached>.
G Complete the reply. | [Thank you|Thanks a lot|Thank] for your application. [Unfortunately|Sadly for you|Sorry], the position has already been [filled|full|filling]. We will [keep|hold on|stay] your details and contact you [should|would|shall] another position become available. || <The position has been filled> = stillingen er besatt. <Should another position become available> = hvis en ny blir ledig (formelt).`);
ferd({ id: "e10-formelt", kap: "Skrive", navn: "Letters that get results", ikon: "Dear", om: "Søknader, formelle brev og riktig register.",
  forklar: () => [
    { t: "**Register** er hvor formelt språket er. Det må passe til mottakeren.", f: spalter([["Uformelt", "oransje", ["<Hi! Can you help me?>", "<Thanks a bunch!>", "<See you!>"]], ["Formelt", "bla", ["<I would be grateful for your assistance.>", "<Thank you for your time.>", "<Yours sincerely,>"]]]) },
    { t: "En søknad har fire deler. Hver del får sitt eget avsnitt.", f: bokser([["Why", "<I am writing to apply for …>", "bla"], ["Experience", "<I have spent two years …>", "gronn"], ["Skills", "<I am patient and well organised.>", "oransje"], ["Next step", "<I would be happy to tell you more.>", "lilla"]]) },
    { t: "Vet du navnet? Da avslutter du med <Yours sincerely>. Vet du det ikke, skriver du <Yours faithfully>.", f: tab([["Start", "Slutt"], ["<Dear Ms Whitlock,>", "<Yours sincerely,>"], ["<Dear Sir or Madam,>", "<Yours faithfully,>"]]) },
    { t: "Ikke fortell at du er flink. **Vis det** med et eksempel.", f: feilrett([["I am very responsible.", "As captain of my team, I have learned to stay calm under pressure."]]) }
  ], oppgave: grader([[FORMQ10.velg, FORMP.par(4), av(FORMT), FORMP.b], [FORMQ10.velg, FORMP.par(5), av(FORMT), FORMQ10.bygg], [FORMQ10.bygg, FORMP.a, av(FORMT), FORMQ10.velg], [FORMQ10.bygg, FORMP.par(6), av(FORMT), av(FORMT)], [FORMQ10.bygg, FORMP.b, av(FORMT), av(FORMT), FORMQ10.velg]]), unike: 18 });

const BIND = GR(gruppebank(`Add a point | furthermore ; in addition ; moreover ; besides ; what is more ; also || Enda et argument.
Show contrast | however ; on the other hand ; nevertheless ; although ; in contrast ; yet || Noe motsatt eller overraskende.
Show a result | therefore ; as a result ; consequently ; thus ; for this reason ; so || Følger av det du nettopp sa.
Give an example | for instance ; such as ; for example ; to illustrate this ; in particular ; a case in point is || Gjør det konkret.
Conclude | to sum up ; in conclusion ; all in all ; on the whole ; to conclude ; in short || Runder av.`), { sorter: ["", "<What do the linking words do? Sort.>"], hvilke: ["", "<Which linking words can you use for this: “#”?>"] }, "Kommer det noe mer, noe motsatt, en følge eller en avslutning?");
const TESE = ombank(`mobile phones at school | Schools should ban phones in class, because they disturb learning and make breaks lonelier. | This essay is about mobile phones at school, and I will write about both good and bad sides. | Do you have a mobile phone? || =A thesis statement takes a position **and** gives the main reasons.
volunteering | Every pupil should do voluntary work, since it builds both skills and friendships. | Volunteering is when you work without pay. | In this essay I will first write about volunteering, and then I will write a conclusion. || =The first can be discussed and disagreed with. The second is a definition.
zoos | Although zoos can protect rare species, most of them exist mainly to entertain us. | There are many zoos in the world, and some of them have lions, elephants and polar bears. | Zoos: good or bad? || =<Although> lets you show both sides and still take a stand.
exams | Oral exams give a fairer picture of what pupils know than written ones. | Exams are held in May and June, and the pupils can be tested in several subjects. | I hate exams, and so does everybody I know. || =A clear claim that you can support with arguments.
tourism | Mass tourism should be limited, because it destroys the very places that people come to see. | Tourism is a big industry. | In this text, tourism will be discussed in detail, and then there will be a short conclusion. || =The reader already knows what you mean, and why.
homework | Homework should be replaced by study time at school, so that all pupils can get help. | Homework is work that you do at home, usually in the afternoon or in the evening after school. | Some like homework, and some don't. || =Position + reason.
the novel | In this novel, silence does more damage than any lie. | The novel has 212 pages and was published in 2014. | The novel was good, and I liked it. || =In a literary essay, the thesis is your interpretation.
fast fashion | As long as clothes are cheaper than lunch, no recycling scheme can solve the problem of textile waste. | Clothes are made of cotton, wool or plastic. | Fast fashion is a phrase that many people use when they talk about cheap clothes that don't last very long. || =Surprising and precise: we want to know how the writer will prove it.`);
const teseV = (r, n) => { const x = r.av(vindu(TESE, n, 6)); return V(`<Which is the best thesis statement for an essay on this topic?>\n\n<${stor(x.fra)}>`, x.svar, x.feil, [{ t: `<${x.svar}>` }, { t: fork(x.regel) }], { ...EN, hint: "En tese er en påstand noen kan være uenige i." }); };
const ESS = spm(`? What is the main job of an introduction? | to present the topic and the thesis | to give all the arguments | to list the sources | to say goodbye || =The reader should know where you are going.
? What should each paragraph in the body have? | one main idea | five main ideas | only one sentence | a new font || =One idea per paragraph makes the text easy to follow.
? What should the conclusion **not** contain? | a completely new argument | a short summary | a final thought | your main point in new words || =New arguments belong in the body, where you can explain them.
? What does the PEEL model stand for? | Point, Evidence, Explanation, Link | Paper, Essay, Ending, Letter | Plan, Edit, Erase, Leave | Point, Example, End, Laugh || =It helps you to build strong paragraphs.
? Which is the best "hook" for an essay about sleep? | Last night, half of my class slept less than you did. | Sleep is important. | In this essay I will write about sleep. | The dictionary defines sleep as … || =A surprising statement makes the reader curious.
? Which sentence is a good topic sentence? | One reason why free buses would help is that more young people could take part in activities. | Buses are often red. | I took the bus yesterday, and it was so full that I had to stand all the way to the swimming pool. | Another thing. || =It says what the paragraph will be about, and connects to the thesis.
? Why should you mention arguments against your own view? | It shows that you have thought it through, and lets you answer them. | It makes the text longer, and long texts always get better marks. | It confuses the reader. | You have to change your mind. || =A strong text doesn't hide the other side.
? Which concluding sentence is strongest? | If we want people to leave their cars at home, the bus must be the easiest choice, not the last one. | That's all I had to say. | As I have said many times in this essay, buses are good, and I hope that you agree with me now. | Thank you for reading my essay. || =It sums up the argument in a new and memorable way.
R Put the paragraph in order (PEEL). | School uniforms can make mornings easier. / In a survey at my school, two out of three pupils said that they spend more than ten minutes choosing clothes. / That is almost an hour a week that could be spent on sleep or breakfast. / Uniforms would therefore give us both time and calmer mornings. || Point, Evidence, Explanation, Link.
R Put the paragraph in order. | Critics argue that a longer lunch break would be a waste of time. / It is true that the school day would end fifteen minutes later. / However, tired pupils learn little in the last lesson anyway. / A longer break would therefore not cost us learning, but give us more of it. || Motargument, innrømmelse, svar, konklusjon.
R Put the parts of an essay in order. | Hook / Thesis statement / First argument with evidence / Counter-argument and answer / Conclusion || Først fange, så hevde, så bevise, så svare, og til slutt samle.
R Put the steps in order. | Read the task and underline the key verbs. / Brainstorm ideas. / Choose your thesis and make an outline. / Write the first draft. / Revise the content and correct the language. || Planen sparer deg for tid.
M Tap the thesis statement. | Every year, millions of plastic bottles end up in the sea. / Some are found as far away as the Arctic. / Norway should therefore share its bottle deposit system with other countries. / Let us look at how it works. | 2 || Den tar et standpunkt som resten av teksten skal bevise.
M Tap the sentence that breaks the paragraph because it is off topic. | Reading for pleasure improves your vocabulary. / You meet new words in a context that you understand. / My favourite author lives in Dublin. / That makes them easier to remember. | 2 || Alt i avsnittet må støtte den ene hovedideen.
M Tap the sentence that is a claim without support. | Everyone knows that team sports are best. / Players practise together three times a week. / They learn to win and to lose. | 0 || <Everyone knows that> er et varseltegn. Hvem sier det, og hvordan vet de det?
F Which sentences could be thesis statements? | Voting should be possible from the age of sixteen. ; The film shows that courage can be quiet. | The film lasts for two hours. ; My essay has five paragraphs. ; What is democracy? || En tese er en påstand man kan argumentere for eller mot.
G Choose the best linking words. | School gardens teach pupils about food. [In addition|However|In short], they get pupils outdoors. [Some people argue that|For example|As a result] they take time from "real" subjects. [However|Moreover|Such as], biology and maths can both be taught in a garden. [Therefore|Nevertheless|For instance], every school should have one. || Tillegg, motargument, svar og konklusjon.
G Choose the best linking words. | [Although|Despite|However] the author never says it directly, the ending suggests that the friendship is over. [For instance|In contrast|To sum up], Mia no longer uses his nickname. [This shows|This is showing to|It shows us on] that something has changed [between|among of|by] them. || Innrømmelse, eksempel og forklaring.
B Which sentence uses the passive to sound more objective? | It is often claimed that music makes us smarter. | I think that music makes us smarter. | You know that music makes you smarter. | Music, wow! || Upersonlige uttrykk som <it is often claimed> er vanlige i fagtekster, men husk likevel å si hvem som hevder det.`);
ferd({ id: "e10-essay", kap: "Skrive", navn: "Build an essay", ikon: "¶", om: "Tese, avsnitt, bindeord og en avslutning som sitter.",
  forklar: () => [
    { t: "En **thesis statement** er setningen hele teksten skal bevise. Den må være en påstand noen kan være uenig i.", f: feilrett([["This essay is about phones at school.", "Schools should ban phones in class, because they disturb learning."]]) },
    { t: "Bygg avsnittene etter **PEEL**:", f: bokser([["Point", "Hovedideen i avsnittet.", "bla"], ["Evidence", "Et tall, et sitat eller et eksempel.", "oransje"], ["Explanation", "Hva viser beviset?", "gronn"], ["Link", "Knytt det til tesen.", "lilla"]]) },
    { t: "Hele teksten har en form som et timeglass: bredt først, smalt i midten, bredt til slutt.", f: linjer([[["Introduction", "bla", "tema → tese"]], [["Body", "oransje", "ett poeng per avsnitt"]], [["Conclusion", "gronn", "tese → hva betyr det?"]]]) },
    { t: "**Bindeord** er skiltene leseren følger. Velg det som passer til meningen, ikke bare det som høres fint ut.", f: tab([["Du vil …", "Bruk"], ["legge til", "<furthermore, in addition>"], ["si noe motsatt", "<however, on the other hand>"], ["vise følgen", "<therefore, as a result>"]]) }
  ], oppgave: grader([[teseV, BIND.sorter(2, 3), av(ESS), av(ESS)], [teseV, BIND.sorter(3, 2), av(ESS), av(ESS)], [teseV, BIND.sorter(4, 2), av(ESS), BIND.hvilke, av(ESS)], [teseV, BIND.sorter(4, 2), av(ESS), av(ESS)], [teseV, BIND.hvilke, av(ESS), av(ESS)]]), unike: 18 });

const RETT10 = bank(`The number of accidents [has|have|are] fallen. | samsvar
Everybody [knows|know|are knowing] the answer. | samsvar
[Their|There|They're] house is near the station. | homo
I have lived here [since|for|from] 2015. | siden
She gave me some good [advice|advices|an advice]. | utell
The news [is|are|were] on at nine. | utell | = was
He plays the guitar very [well|good|nice]. | adv | = nicely
I'm [interested in|interested of|interested for] history. | prep
There [were|was|is] too many people in the room. | samsvar | = are
She is one of my best [friends|friend|friend's]. | flertall
I [learned|learned me|teached me] to swim when I was five. | norsk | = learnt / taught myself / was taught
We had [a lot of fun|much funny|a lot of funny]. | norsk | = much fun / lots of fun / great fun / fun / so much fun
He [became ill|got sick of|became illness] and had to go home. | norsk | = got ill / got sick / fell ill / became sick / was ill / was sick
It [depends on|depends of|comes on] the weather. | prep | = depends upon
[What is it called|How is it called|What heats it] in English? | norsk | = What's it called
I [felt|felt me|was feeling me] tired. | norsk | = was feeling / was
They [have|has|are having] a point. | samsvar | = had
I would [rather|better|more like] stay at home. | norsk | = prefer to / like to
The pupils were told to [raise|rise|arise] their hands. | par | = put up
She [lay|laid|lied] on the sofa all day yesterday. | par | = was lying
You can [borrow|lend|loan from] my bike if you like. | par | = use / take
He was [accused of|accused for|blamed of] stealing. | prep | = blamed for
[Fewer|Less|Lesser] people read newspapers today. | mengde
I'm used to [working|work|worked] under pressure. | ing
[Despite|In spite|Although] her fear, she jumped. | bind | = In spite of
The film, [which|who|what] won three awards, was made in Ghana. | rel`, {
  samsvar: "Finn det egentlige subjektet: entall eller flertall?", homo: "<Their> = deres, <there> = der, <they're> = they are.", siden: "<Since> + tidspunkt, <for> + tidsrom.", utell: "<Advice, news, information> kan ikke telles: aldri <an>, aldri flertalls-s, og verbet står i entall.", adv: "<Well> beskriver hvordan noe gjøres.", prep: "Preposisjonen må læres sammen med ordet: <interested in, depend on, accused of>.", flertall: "<One of my> + flertall.", norsk: "Dette er direkte oversatt fra norsk. Engelsk sier det annerledes.", par: "<Raise> noe, <rise> selv. <Lay> er fortid av <lie> (ligge). <Borrow> = låne av, <lend> = låne bort.", mengde: "<Fewer> om det som kan telles.", ing: "Etter <used to> i betydningen «vant til» kommer <-ing>.", bind: "<Despite> + substantiv. <In spite> må ha <of>.", rel: "<Which> om ting, <who> om personer. Aldri <what>." }, "Les langsomt. Er det et ord du har oversatt rett fra norsk?");
const REV = spm(`? Which revision improves this most? "The man was angry. He went out of the room." | The man stormed out of the room. | The man was very angry. He went out of the room. | The angry man was angry and went out. | The man he went out of the room angry. || =One precise verb replaces a whole sentence.
? Which revision is best? "There are a lot of things that are good about cycling." | Cycling is cheap, healthy and quiet. | There are a lot of very good things about cycling. | Cycling has things that are good. | Good things there are about cycling. || ="Things" and "good" say nothing. Name the things.
? Which revision removes the repetition best? "The city is a big city. The city has many parks." | It is a big city with many parks. | The city is big, and the city has many parks. | The big city is a city. | The city has a big city and parks. || =Join the sentences and use a pronoun.
? Which revision makes the text more formal? "Kids get super stressed by tests." | Tests can cause considerable stress among children. | Kids get really, really stressed by tests. | Tests are super stressing for kids. | Stress! That's what tests give kids. || =<Children, cause, considerable> – and <can> makes the claim more careful.
? Which revision makes the text more personal? "It is considered pleasant to swim." | I love the moment when the cold water closes over my head. | Swimming is considered very pleasant. | One finds swimming pleasant. | It is said that swimming is pleasant. || =An <I> and a concrete moment.
? Feedback: "Vary your sentence openings." Which version follows the advice? | At first, I was scared. Then the lights went on. Slowly, I opened my eyes. | I was scared. I saw the lights go on. I opened my eyes. | I was very scared, and I saw the lights, and then I slowly opened my eyes. || =Three different openings instead of <I … I … I …>.
? Feedback: "Who is ‘they’?" What should you do? | replace the pronoun with a clear noun | write “they” in capitals so it is easy to see | delete the sentence | add more pronouns || =A pronoun must point clearly to something that has been mentioned.
? What is the difference between revising and proofreading? | Revising is about content, proofreading is about language errors. | They are the same. | Proofreading comes first. | Revising is done by the teacher, and proofreading by the student. || =Revise first. There's no point in correcting a sentence that you may delete.
? What is a good way to find your own mistakes? | read the text aloud, slowly | read it quickly on your phone | count the words | look only at the title || =Your ear notices what your eye skips.
F Which tools can help you, and still leave you in charge? | a dictionary with example sentences ; a spell checker whose suggestions you judge ; a friend who asks questions | a program that writes the whole text ; copying a text you like || =The words and choices must still be your own.
M Tap the sentence that should be moved to the introduction. | First, uniforms save money. / Secondly, they save time. / This text discusses whether schools should have uniforms. / Finally, they create a team feeling. | 2 || =The reader needs the topic before the arguments.
M Tap the vague sentence that needs an example. | We collected 40 kilos of litter. / It was nice in many ways. / The oldest bottle was from 1978. | 1 || =In which ways? Show the reader.
M Tap the sentence that changes tense for no reason. | We walked along the river. / Suddenly we hear a scream. / Nobody moved. | 1 || =Everything else is in the past: <we heard>.
R Put the versions in order from weakest to strongest. | It was a nice day. / It was a warm and sunny day. / The heat shimmered above the road. || =From a judgement, through a description, to a picture.
G Correct the text. | Last year we [went|go|have gone] to Wales. We [stayed|stay|have stayed] with my aunt, [who|which|what] lives by the sea. [Her|Hers|She's] garden is full of [sheep|sheeps|a sheep]. || Fortid hele veien, <who> om personer, <her> foran substantiv, og <sheep> er likt i flertall.`);
ferd({ id: "e10-rett", kap: "Skrive", navn: "Edit like an editor", ikon: "✓✗", om: "Finn feilene, stram inn språket og bruk tilbakemeldinger.",
  forklar: () => [
    { t: "Rediger i **to runder**. Først innhold og oppbygning, så språk.", f: bokser([["Round 1: revise", "Svarer jeg på oppgaven? Er rekkefølgen god? Hva kan strykes?", "bla"], ["Round 2: proofread", "Verb, samsvar, preposisjoner, staving, tegn.", "gronn"]]) },
    { t: "Tomme ord som <thing, good, nice, a lot> kan nesten alltid byttes ut.", f: feilrett([["There are a lot of good things about cycling.", "Cycling is cheap, healthy and quiet."]]) },
    { t: "Dette er feil norske elever ofte gjør. Lag en liste over dine egne.", f: feilrett([["good advices", "good advice"], ["I learned me to swim.", "I learned to swim."], ["What heats it in English?", "What is it called in English?"]]) },
    { t: "Les teksten **høyt**. Du hører manglende ord og for lange setninger som øyet hopper over." }
  ], oppgave: grader([[B.finn(RETT10), B.velg(RETT10), av(REV), B.fyll(RETT10)], [B.finn(RETT10), B.flere(RETT10), av(REV), B.fylle(RETT10)], [B.finn(RETT10), B.flere(RETT10), av(REV), B.rett(RETT10)], [B.rett(RETT10), B.flere(RETT10), av(REV), B.fylle(RETT10, 3)], [B.rett(RETT10), B.fylle(RETT10, 4), av(REV), B.flere(RETT10)]]), rask: B.rask(RETT10) });

const FRI10 = frisk(`Describe a person you admire without saying that you admire them. Let the reader understand it. | 80 | I have shown what the person does and says ; I have used at least one concrete scene ; I have not written "I admire" | My neighbour Edda is eighty-one. Every morning at six I hear her bucket. She washes the stairs, all four floors, although nobody has asked her to. Last winter, when the man on the second floor broke his leg, there was a pot of soup outside his door each day at noon. No note. When I asked if it was from her, she looked at me as if I had accused her of something. "Soup?" she said. "I can't cook." Her kitchen window was full of steam.
Write a formal letter to your council or school. Ask for something you think is needed. | 100 | I explain why I'm writing in the first paragraph ; I give at least two reasons with facts or examples ; I say clearly what I want to happen ; I use formal phrases and no contractions | Dear Councillor Grant, I am writing to ask the council to consider keeping the swimming pool open on Saturdays. At present, it closes at three o'clock on Fridays and does not open again until Monday. This means that many families who work during the week never have the chance to use it. In addition, all children in our town are expected to learn to swim, and lessons at school are often not enough. I understand that longer opening hours cost money. However, volunteers from the swimming club have offered to help. I would be grateful if you could discuss this at your next meeting. Yours sincerely, Tuva Moen
Write about a text you have read this year (a story, a poem or a novel). What is it really about? | 120 | I have named the title and the author ; I have a clear interpretation ; I have used at least one quote or example from the text ; I explain what the example shows | "A Poison Tree" by William Blake seems to be about a garden, but it is really about what happens to anger when we hide it. In the first stanza, the speaker compares two situations. When he tells his friend about his anger, it ends. When he keeps quiet to his enemy, it grows. From then on, the anger is described as a plant that he "watered" with his "tears". The verb is important, because watering is something you do on purpose. He takes care of his hatred. In the end, the enemy lies dead under the tree, and the speaker is "glad". I think this is the most frightening word in the poem, because it shows that the poison has changed him, too.
"Social media makes us lonelier." Do you agree? Discuss. | 150 | I have a thesis statement ; I look at the question from more than one side ; Each paragraph has one main idea with an example ; I use linking words ; My conclusion does more than repeat | It is Friday night, and four friends are sitting on the same sofa, each looking at a screen. Are they together or alone? In my view, social media doesn't make us lonely in itself, but it makes it easier not to notice that we are. On the one hand, there is no doubt that it connects people. My cousin moved to Canada last year, and we talk more often now than when she lived in the next street. For young people who feel different from everyone around them, finding others online can be a relief. On the other hand, much of what we do there isn't talking. We scroll through other people's best moments and compare them with our own ordinary ones. In addition, a "like" takes one second, whereas a real conversation takes time and courage. All in all, it depends on how we use it. A message that says "Are you home? I'm coming over" is also social media. Perhaps that is the test: does it lead to a door being opened, or only to another screen?
Write a short story that begins with this sentence: <The key fitted, although it was the wrong house.> | 150 | The story has a turning point ; I show feelings through actions and dialogue ; I have varied the sentences ; The ending gives the reader something to think about | The key fitted, although it was the wrong house. I stood in the hall for a while before I understood why it smelled of cinnamon. Ours smells of dog. "Is that you?" called a voice from the kitchen. It was an old voice, full of hope. I should have said no. I should have closed the door quietly and gone up one more flight of stairs. "Yes," I said. "You're late. The buns are getting cold." She came out with flour on her sleeves. When she saw me, she stopped. We looked at each other for a long time. Then she glanced at the clock, and at the photo next to it, of a boy in a uniform. "You're not him," she said. "No." "No," she repeated, and wiped her hands on her apron. "He's been gone for thirty years. I just like to ask." She turned towards the kitchen. "Well, don't just stand there. They really are getting cold." I have my own key now. It has always been my own key. But on Thursdays I use it one floor too early.
Write a speech for your last day at school. | 130 | I speak directly to the audience ; I mix humour with something serious ; I have used repetition or the rule of three ; I have an ending that people will remember | Dear teachers, parents and fellow survivors, ten years ago we came in through that door with bags that were bigger than we were. We couldn't read. We couldn't tie our shoes. One of us, and I won't mention names, Henrik, believed that the head teacher lived in the cupboard. Since then we've learned a few things. We've learned that Pythagoras was right, that Mr Lunde can hear chewing gum through a wall, and that friendship is harder than maths. We've had good days, bad days and days with fish for lunch. Some of us have lost someone. Some of us have found someone. And here we are. In August, we'll go to different schools, and people will ask where we come from. I hope we say it proudly. We come from here. We come from the last row, the broken window and the good bench. Thank you for carrying our bags until we could carry them ourselves.`);
const STR10 = PAR(parbank(`Vary your sentence length. = Mix short and long sentences. || Rytme.
Show, don't tell. = Use actions and details instead of naming the feeling. || Vis, ikke fortell.
Be specific. = Write “an old blue Volvo” instead of “a car”. || Vær konkret.
Kill your darlings. = Delete good sentences that don't help the text. || Stryk det som ikke hører hjemme, selv om du er glad i det.
Mind your audience. = Choose words that suit the reader. || Tenk på mottakeren.
Get to the point. = Don't write a long introduction before the main idea. || Kom til saken.
Back it up. = Give evidence for what you claim. || Underbygg.
Mind the gap. = Add linking words between ideas that seem unconnected. || Tett hull mellom avsnittene. (Uttrykket kommer fra t-banen i London.)`), { par: ["", "<Match the writing advice with what it means.>"], a: ["", "<Which piece of advice is this?>"], b: ["", "<What does this advice mean?>"] }, "Hva slags feil skal rådet hjelpe mot?");
ferd({ id: "e10-skrive", kap: "Skrive", navn: "Longer texts", ikon: "Txt", om: "Brev, tolkning, drøfting, novelle og tale, med sjekkliste.", lang: true, uprovd: true, per: 6,
  forklar: () => [
    { t: "Les oppgaven to ganger, og strek under **verbene**. <Discuss> krever flere sider av saken, <describe> gjør det ikke." },
    { t: "Lag en rask plan før du begynner. Tre minutter med planlegging sparer deg for tjue minutter senere.", f: bokser([["Opening", "Et bilde, et spørsmål eller en overraskelse.", "bla"], ["Middle", "2–3 poeng i en rekkefølge med mening.", "oransje"], ["Ending", "En setning leseren husker.", "gronn"]]) },
    { t: "Vis, ikke fortell. La leseren trekke slutningen selv.", f: feilrett([["Edda is a very kind person.", "There was a pot of soup outside his door each day at noon. No note."]]) },
    { t: "Knytt slutten til begynnelsen. Et bilde eller et ord som kommer igjen, gir teksten en ramme.", f: linjer([["Start:", ["bags that were bigger than we were", "bla"]], ["End:", ["carrying our bags until we could carry them ourselves", "gronn"]]]) }
  ], oppgave: grader([[FRI10, STR10.par(4), av(REV), av(ESS), FORMQ10.velg], [FRI10, STR10.par(4), av(REV), teseV, FORMQ10.velg], [FRI10, STR10.b, av(REV), av(ESS), FORMQ10.bygg], [FRI10, STR10.par(5), av(REV), teseV, FORMQ10.bygg], [FRI10, STR10.a, av(REV), av(ESS), FORMQ10.bygg]]) });

/* ============================================================ ENGELSK I VERDEN ============================================================ */
const VSP = spm(`? About how many people speak English as their first language? | just under 400 million | about 1.5 billion | about 40 million | about 4 billion || =If you add everyone who has learned it, the total is about 1.5 billion. Most English speakers have another first language.
? What is a "lingua franca"? | a language people use when they don't share a first language | a language that nobody speaks any more | a French dialect that was spoken by sailors in the Middle Ages | a secret language || =A Norwegian and a Korean who speak English together are using it as a lingua franca.
? Why did English spread to so many continents from the 1600s on? | Britain built an empire with colonies and trade. | English is easier than other languages. | Everybody liked the food. | The Vikings brought it. || =Language follows power, trade and settlement, not grammar.
? Why did English continue to grow after the British Empire was gone? | The USA was strong in business, film, music and technology. | A law was passed. | Most of the other large languages in the world died out. | Britain won a football cup. || =In the 20th century, American culture and technology took over as the engine.
? Why do pilots and air traffic controllers from different countries use English? | They need one shared language for safety. | All pilots are British. | Planes only understand English. | It is shorter. || =Internationally, aviation has agreed on English to avoid misunderstandings.
? What is meant by "domain loss"? | A language is no longer used in certain areas, such as science. | A country loses an area where people used to speak its language. | A website disappears. | People forget how to spell. || =If all research is written in English, Norwegian may lack words for new ideas.
? What is Singlish? | a variety of English spoken in Singapore | English that is sung instead of spoken | a language game | English for single people || =It mixes English with words and grammar from Malay, Chinese languages and Tamil.
? A Norwegian company makes English its working language. What is a possible disadvantage? | Some employees may not dare to say what they really mean. | The company can sell more abroad. | Foreign customers and colleagues can read all the reports. | It is easier to hire people. || =It's harder to discuss, joke and disagree in a second language.
? Why do many Norwegians understand English well? | They hear it a lot, for example through films with subtitles instead of dubbing. | It is an official language in Norway. | All Norwegians have lived in England. | Norwegian comes from English, so nearly all the words and the grammar are the same. || =The languages are also related, and children start learning English in first grade.
? Which statement is most precise? | English is an official language in many African countries, but often a second language. | Everyone in Africa speaks English at school and at home, because of the British Empire. | Nobody in Africa speaks English at home. | Africa is an English-speaking country. || =Africa has more than fifty countries and perhaps two thousand languages.
? Some people in Norway warn against using English in adverts and shop names. What is the main worry? | that Norwegian may be used less in public life | that English is ugly | that adverts are too long | that nobody understands English || =A language stays alive when it is used everywhere: in shops, schools, research and games.
? Which words has English borrowed from Norwegian? | fjord and ski | pizza and piano | kindergarten and hamster | shampoo and pyjamas || =Pizza and piano are Italian, kindergarten and hamster German, and shampoo and pyjamas come from India.
? What is code-switching? | changing between languages or styles in the same conversation | writing computer programs that can translate languages | changing your password | learning a new alphabet || =Many bilingual people do it all the time, often without noticing.
S Most conversations in English today take place between native speakers only. | False || =Non-native speakers outnumber native speakers by about three to one.
S English has no official language academy that decides what is correct. | True || =French has the Académie française. In English, dictionaries describe how people actually use the language.
F What are advantages of a shared world language? | easier travel and trade ; researchers can work together ; people can make friends across borders | small languages get more speakers ; nobody has to learn anything || =But there is a price: those who don't speak it well may be left out.
F What can make it unfair that English is a world language? | Native speakers get an advantage for free. ; Small languages may be used less. ; People without schooling are shut out. | English has short words. ; It is used in songs. || =Power and language are closely connected.
R Put the events in the history of English in order. | Angles and Saxons come to Britain. / Vikings settle in the north and east of England. / The Normans conquer England. / The first permanent English colony in America is founded. / The internet spreads English further. || =From around 450, from the 800s, 1066, 1607 and the 1990s.
G Complete the text. | English is used in Norwegian [business|busyness|busy], research and gaming. Some people [fear|afraid|scare] that Norwegian will lose [ground|floor|earth]. Others [point out|point at to|show out] that Norwegians have [borrowed|lent|loaned out] words for a thousand years without losing their language. || <Lose ground> = miste terreng, <borrow> = låne av noen.`);
const VSG = GR(gruppebank(`English is the first language of most people | Ireland ; Australia ; New Zealand ; the USA ; the United Kingdom ; Canada || Majoriteten vokser opp med engelsk.
English is official, but most people have another first language | India ; Nigeria ; Kenya ; Uganda ; Ghana ; the Philippines || Engelsk brukes i skole, styring og mellom folkegrupper.
English is a foreign language | Norway ; Japan ; Brazil ; Italy ; Vietnam ; Poland ; Denmark || Man lærer det på skolen og bruker det internasjonalt.`), { sorter: ["", "<What role does English have in these countries? Sort.>"], hvilke: ["", "<Which countries belong to this group: “#”?>"] }, "Var landet en britisk eller amerikansk koloni? Hva snakker folk hjemme?");
const VSO = PAR(parbank(`dugnad = voluntary work done together by a community || Finnes ikke som ett ord på engelsk.
døgn = a period of 24 hours, day and night || Engelsk må bruke flere ord.
pålegg = whatever you put on a slice of bread || Et kjent eksempel på et ord uten makker.
harry = tacky or lacking in style || Slang, etter et vanlig fornavn.
skjerpings! = come on, pull yourself together! || Oppfordringen må skrives om.
kveldsmat = a light meal in the evening || <Supper> kan likne, men er mange steder det samme som middag.
friluftsliv = spending time in nature for pleasure || Noen bruker nå det norske ordet også på engelsk.
overmorgen = the day after tomorrow || Engelsk hadde ordet <overmorrow>, men det gikk ut av bruk.`), { par: ["", "<Match the Norwegian word with the best explanation in English.>"], a: ["", "<Which Norwegian word is explained here?>"], b: ["", "<How would you explain this Norwegian word in English?>"] }, "Hva ville du sagt til en som aldri har vært i Norge?", "a");
const VST = tekster(`# The Meeting
There are six of us around the table: two Norwegians, a Finn, a Brazilian, a Pole, and Greg.

Greg is from Leeds. He's nice. He talks fast, and he says things like "Let's not boil the ocean" and "It's not exactly rocket science, is it?" Everyone nods. Under the table, Aino is looking up "boil the ocean" on her phone.

Then Greg's train is cancelled, and one Tuesday we have the meeting without him.

Something odd happens. Rafael, who normally says four words, talks for ten minutes. Marta interrupts him. Aino makes a joke, and we laugh, and nobody has to explain it. Our grammar is terrible. We finish twenty minutes early.

"We should do this more often," says Rafael.

The next week Greg is back. "Did I miss anything?" he asks.

We look at each other. Somebody has to tell him that the problem in our English meetings is the one who speaks it best.
? Why does Aino look at her phone under the table? | She doesn't know an expression. | She is bored. | She is waiting for a message. | She is ordering a train ticket. || =She is looking up <boil the ocean>.
? What was different about the meeting without Greg? | Everybody took part more freely. | Nobody came. | They spoke Norwegian. | It lasted for much longer than usual. || =Rafael talked, Marta interrupted and Aino joked.
? What does "Let's not boil the ocean" probably mean? | Let's not try to do something impossibly big. | Let's not go swimming. | Let's not make tea. | Let's not travel by ship when we can take the train. || =Boiling the ocean would take for ever.
? Why is it Greg who is hard to understand? | He uses speed and idioms that only native speakers know. | He makes a lot of grammar mistakes when he is in a hurry. | He speaks too quietly. | He has a foreign accent. || =International English works best when it is clear and simple.
? What is ironic about the last sentence? | The best speaker causes the communication problem. | The others have pretended to like Greg all the time. | Nobody speaks English. | Greg isn't from Leeds. || =We expect the opposite.
? What advice could you give Greg? | Speak more slowly, avoid idioms and check that people are with you. | Learn Norwegian, Finnish, Portuguese and Polish before the next meeting. | Stop coming to meetings. | Speak louder. || =Good communication is the speaker's responsibility, too.
# Is English Eating Norwegian?
**Yes,** says *Solveig Aune.* My nephew plays, studies and dreams in English. When he wants to explain what he does at university, he has no Norwegian words for it. That's how a language dies: not with a bang, but because it slowly moves out of one room after another. First the laboratory. Then the office. In the end, only the kitchen is left.

**No,** says *Bashir Holm.* Norwegian has eaten other languages for a thousand years, and it's in good health. We took thousands of words from German in the Middle Ages, and nobody calls *betale* or *arbeide* a threat today. Children have never written as much Norwegian as they do now, in messages, every single day. Yes, they say "random" and "cringe". Their grandparents said "all right" and "drops". Languages don't break when they bend.
? What is Solveig's nephew missing? | Norwegian words for his subject | friends | an English dictionary | a kitchen || =<He has no Norwegian words for it.>
? What do the "rooms" stand for? | areas of life where a language is used | the rooms in the house where Solveig grew up | schools | different countries || =The laboratory, the office and the kitchen: science, work and home. This is what's called domain loss.
? What does Bashir say about German? | Norwegian borrowed many words without being destroyed. | It is a dangerous language. | It is a greater danger to Norwegian than English is today. | Nobody understands it. || =He uses history as an argument.
? "Languages don't break when they bend." What does he mean? | A language can change and still be strong. | Languages are made of wood. | Grammar is important. | Young people break the rules. || =Flexibility is a strength.
? What kind of argument does Solveig start with? | a personal example | statistics | a law | a quote from an expert || =She talks about her nephew. An example is vivid, but one person proves little.
? What would strengthen Bashir's claim that children write more than ever? | research that compares how much children wrote before and now | another joke | a longer list of slang words that children and grandparents use | a German dictionary || =As it stands, we only have his word for it.
# Niner
On an aeroplane radio, the number nine isn't called *nine*. It's called *niner*.

Pilots all over the world learn this. Through the noise of an engine, *nine* can sound like *five*. In German, it sounds just like *nein*, which means "no". Nobody wants a misunderstanding at 900 kilometres an hour, so somebody added a syllable. In the same way, *three* has become *tree*, because so many people find the *th* sound difficult.

This is English, but it doesn't belong to the English. It has been built so that a pilot from Brazil and an air traffic controller in Poland can understand each other the first time. As far as possible, every word has only one meaning. Jokes, idioms and long, polite sentences are left at home.

Pilots from London have to learn it, too. If one of them mumbles, "Sorry, would you mind repeating that last bit?", then the native speaker is the problem. The correct phrase is *Say again*.

Perhaps the rest of us could learn something here. When did you last check that people had understood you?
? How do pilots say the number nine? | niner | nein | nina | fine || =<It's called niner.>
? Why can "nine" cause problems on the radio? | It can be confused with other words. | It takes too long to say. | It is a rude word in German. | It brings bad luck. || =It can sound like <five>, or like the German word for "no".
? Why has "three" become "tree"? | Many people find the th sound difficult. | Pilots care about nature. | It is the old spelling. | There are three people on the radio. || =Most languages don't have this sound.
? What is left out of this kind of English? | jokes and idioms | numbers | the names of cities | short words || =<Jokes, idioms and long, polite sentences are left at home.>
? What does "it doesn't belong to the English" mean? | It is a tool that people from many countries share. | It is forbidden in England. | It was invented by a pilot who came from another country. | The English have sold it. || =It has been made for a Brazilian and a Pole just as much as for somebody from London.
? Why can the native speaker be "the problem"? | They may use long phrases that others don't understand. | They have never learned how to say the numbers in English. | They aren't allowed to fly. | They speak too slowly. || =Being fluent isn't the same as being easy to understand.
? What does the writer want the reader to do? | think about whether others understand us | become a pilot | learn the German words for all the numbers | stop being polite || =The last question is aimed at you, not at pilots.`);
const vsT = l => (r, n) => { const x = r.av(l); return { passasje: { tittel: x.tittel, tekst: x.x, ...EN }, deler: velgSp(r, x.q, n, 3) }; };
ferd({ id: "e10-verdensspraak", kap: "Engelsk i verden", navn: "English as a world language", ikon: "Eng", om: "Hvorfor engelsk brukes overalt, og hva det betyr for norsk og andre språk.",
  forklar: () => [
    { t: "De fleste som snakker engelsk, har et **annet** morsmål. Tallene er omtrentlige.", f: tab([["Speakers", "Number"], ["<English as a first language>", "nesten 400 millioner"], ["<English as an additional language>", "over 1 milliard"]]) },
    { t: "Engelsk ble ikke verdensspråk fordi det er lett, men på grunn av **makt og handel**.", f: tidslinje([[12, "colonies and trade", "oransje", "over"], [46, "American business and film", "bla", "under"], [78, "the internet", "gronn", "over"]], { naa: 92 }) },
    { t: "Et felles språk åpner dører, men kan også stenge noen ute og fortrenge mindre språk.", f: spalter([["Fordeler", "gronn", ["Reise og handel", "Forskning", "Vennskap"]], ["Ulemper", "rod", ["Ulik makt", "<domain loss>", "Misforståelser"]]]) },
    { t: "Snakker du engelsk med folk fra mange land? Snakk tydelig, unngå idiomer, og sjekk at alle er med." }
  ], oppgave: grader([[av(VSP), VSG.sorter(2, 3), VSO.par(3), vsT(VST)], [av(VSP), VSG.sorter(3, 2), VSO.b, vsT(VST)], [av(VSP), VSG.hvilke, VSO.par(4), vsT(VST)], [av(VSP), VSG.sorter(3, 3), VSO.a, vsT(VST)], [av(VSP), av(VSP), VSG.hvilke, vsT(VST), VSO.par(5)]]), unike: 18 });

const UR10 = PAR(parbank(`Nunavut = a large territory in Canada where most people are Inuit || Opprettet i 1999. Navnet betyr «vårt land».
the Mabo case = the court case that recognised that Aboriginal and Torres Strait Islander people owned land before the British came || Avgjort i Australias høyesterett i 1992.
ILO Convention 169 = an international agreement on the rights of Indigenous peoples || Norge var det første landet som sluttet seg til den, i 1990.
residential schools = boarding schools in Canada that tried to remove Indigenous children's language and culture || Den siste ble stengt på 1990-tallet.
land acknowledgement = a statement that recognises whose traditional land you are on || Vanlig ved starten av møter i Canada og Australia.
Matariki = the Māori New Year, a public holiday in New Zealand since 2022 || Feires når stjernehopen Pleiadene vender tilbake på himmelen.
sovereignty = the right of a people to govern themselves || Selvstyre.
assimilation = making a minority become like the majority || I Norge kalles politikken overfor samene fornorsking.
reconciliation = rebuilding trust after injustice || Forsoning.
sacred site = a place with deep religious meaning || For eksempel Uluru.
oral tradition = stories and knowledge passed on by word of mouth || Muntlig overlevering.
elder = an older person who is respected for their knowledge || En viktig rolle i mange urfolkssamfunn.`), { par: ["", "<Match each term with its meaning.>"], a: ["", "<Which term is explained here?>"], b: ["", "<What does this term mean?>"] }, "Let etter land, rettigheter eller tradisjoner i forklaringen.");
const UR10S = spm(`? What was the aim of assimilation policies? | to make Indigenous people live and speak like the majority | to help Indigenous people keep their languages and traditions | to give land back | to teach everyone Sámi || =The policies existed in Norway, Canada, the USA and Australia, among others.
? In 1992, an Australian court rejected the idea of "terra nullius". What does it mean? | land belonging to nobody | land of the sea | new earth | the king's land || =The British had claimed that Australia belonged to nobody, although people had lived there for 50,000 years or more.
? What did Australians say no to in a referendum in 2023? | a permanent Indigenous advisory body called "the Voice" | a new capital | a new flag with the colours of the Aboriginal flag | Indigenous names on maps || =About 60 per cent voted no. The body would have advised parliament on matters concerning Aboriginal and Torres Strait Islander people.
? What was special about a law in New Zealand from 2017 about the Whanganui River? | The river got the same legal rights as a person. | The river was sold. | Fishing was forbidden for ever. | The river changed its name to Wellington. || =It builds on the Māori view that the river is an ancestor.
? What did Norway's Supreme Court decide in 2021 in the Fosen case? | The licences for the wind farms violated the rights of reindeer-herding Sámi. | The wind farms were too small. | The reindeer had to be moved because they were a danger to the wind farms. | The Sámi had to pay for the turbines. || =The court based its decision on an international agreement that protects minorities' right to practise their culture.
? What do Canadians remember on 30 September? | the children who were sent to residential schools | the first snow | the soldiers who came home after a long war | the birthday of the king || =It has been the National Day for Truth and Reconciliation since 2021. Many people wear orange shirts.
? Which of these uses of Indigenous culture is most respectful? | buying a carving made and signed by an Inuit artist | wearing a holy headdress at a party | selling copies of patterns without asking | using a sacred song in an advert || =Ask: Who made it, who is paid, and what does it mean to them?
? A textbook says: "The Sámi used to live in tents." What is misleading? | It sounds as if the Sámi only belong to the past. | Nobody has ever been able to live in a tent in the north. | The Sámi never travelled. | It should say "houses". || =Today most Sámi live in ordinary houses, in towns and in the countryside. The verb tense can make a people disappear.
? Why is it important who tells the story? | Those with power have often written history from their side only. | Good stories must be old. | Stories are only true if they have been written down in a book. | All stories are lies. || =Compare: "Cook discovered Australia" and "Cook arrived in Australia".
S All Sámi people are reindeer herders. | False || =Only a minority work with reindeer. Others are fishermen, teachers, nurses, artists and engineers.
S Norway was the first country to ratify ILO Convention 169. | True || =It happened in 1990.
S The last residential schools in Canada closed in the 1890s. | False || =The last ones closed in the 1990s.
F Which can be steps towards reconciliation? | official apologies ; teaching the whole history in school ; giving land or decision-making back | forgetting the past ; removing road signs in two languages || =Truth comes before reconciliation.
F What do Sámi, Māori and First Nations histories have in common? | Children were punished for using their language. ; They lost control over land. ; Their languages are being taught again. | They live in the same climate. ; They speak related languages. || =Different peoples, similar experiences.
M Tap the sentence that is written from the settlers' point of view. | People had lived by the river for thousands of years. / In 1835, the empty land was finally discovered. / Today, about 4,000 people live there. | 1 || =It was neither empty nor undiscovered.
R Put the events in order. | The Mabo case in Australia / Nunavut is created / The Whanganui River becomes a legal person / Norway's Supreme Court decides the Fosen case || =1992, 1999, 2017 and 2021.
G Complete the text. | For generations, Indigenous children were [forced|enforced|forged] to attend schools where their languages were [banned|binned|bounded]. In recent years, several governments have [apologised|excused|apologetic] for this. Many people [feel|fill|fell] that words are not enough, and [demand|command|remand] real influence over land and education. || <Force somebody to> = tvinge noen til, <ban> = forby, <apologise for> = be om unnskyldning for, <demand> = kreve.`);
const URT10 = tekster(`# The River Is a Person
In March 2017, a river in New Zealand became a person.

The Whanganui flows from the volcanoes in the middle of the North Island all the way to the sea. The Māori who live along it have a saying: *Ko au te awa, ko te awa ko au.* I am the river, and the river is me. For them, it is not a thing that you can own. It is an ancestor.

When the British arrived, they saw something else: a road for steamboats, a source of gravel, and later of electricity. The Māori protested to the authorities from the 1870s on. It became one of the longest legal cases in the history of the country.

The new law gave the river the same rights as a legal person. It means, for instance, that if somebody pollutes the river, the law sees it as harm to the river itself. Two guardians, one chosen by the Māori and one by the state, speak on its behalf.

Does it sound strange? Think again. In most countries, companies have been legal persons for a very long time. They can own things, and they can go to court. Nobody finds that odd. Perhaps the question is not why a river should have rights, but why it took us so long.
? What happened in March 2017? | The river got the legal rights of a person. | The river dried out. | The river was sold to a company. | The river was discovered. || =<A river in New Zealand became a person.>
? How do the Māori along the river see it? | as an ancestor | as a road | as a source of money | as a border || =<It is an ancestor.>
? How did the British see it? | as something to use | as a holy place | as a person | as a danger || =Steamboats, gravel and electricity: a resource.
O guardians | voktere, verger | gjester | dommere | eiere || De to taler elvens sak.
? Why are there two guardians? | Both the Māori and the state are represented. | One is for the night. | The river has two ends. | One of them takes over when the other is on holiday. || =One is chosen by each side.
? What is the point of comparing the river to a company? | to show that we already treat things that aren't human as legal persons | to show that a river can earn just as much money as a company does | to criticise the river | to explain what a company sells || =What seems strange at first is actually something we accept elsewhere.
? What is the writer's attitude to the law? | positive | hostile | indifferent | frightened || =The last sentence asks why it <took us so long>.
# Wind
**Mountain, February**

My uncle doesn't use a map. He uses the wind, and the way the reindeer lift their heads.

"They won't go there any more," he says, and nods towards the turbines. There are eighty of them on that side alone. In the fog you can't see them, only hear them, like somebody breathing in their sleep.

At school we learn that wind power is good for the climate. I know it is. I've done a project on it. I got top marks.

"So you're against clean energy?" asked a boy in my class.

I didn't know how to answer in one sentence. I wanted to say that the ice comes later now, and that my uncle noticed it before the scientists did. I wanted to say that there are many roofs in the city, and many places where the wind blows. I wanted to say that it's strange how the empty places on the map are always *our* places.

"I'm for asking first," I said.

In 2021, the Supreme Court said that my uncle and the others were right. That was a good day. Since then, agreements have been signed, and we have been promised another place for the winter. The turbines are still there. You can hear them now, if we stop talking.
? How does the uncle find his way? | by the wind and the animals | with a map | by phoning people at home | by the stars || =<He uses the wind, and the way the reindeer lift their heads.>
? What do the reindeer do because of the turbines? | They stay away from the area. | They come closer. | They go there to find shelter. | They run faster. || ="They won't go there any more."
? Why is the narrator's situation difficult? | The narrator cares about both the climate and the reindeer. | The narrator got top marks and doesn't want the boy to know it. | The narrator can't hear the turbines. | The narrator has lost the project. || =The conflict isn't between good and evil, but between two good things.
? What does "I'm for asking first" mean? | People who are affected should have a say. | One should raise a hand in class. | Questions are better than answers. | The boy should apologise. || =It is about consultation and rights, not about being against wind power.
? "The empty places on the map are always *our* places." What is being criticised? | that others see Sámi land as unused | that the maps are old | that there are few roads | that the city is crowded || =The land is used, but not in a way that the map shows.
? What is the contrast in the last paragraph? | They won in court, but the turbines are still there. | It was a good day with bad weather. | The uncle was right, and the narrator was wrong. | The turbines are silent now. || =The court agreed with them, but the old winter land is still full of turbines.
? What effect does the last sentence have? | The reader has to listen, too. | It ends the discussion with a joke. | It tells us to be quiet in class. | It explains how turbines work. || =The sound continues after the text has ended.
# A New Year in June
In New Zealand, June is the middle of winter. Early one morning, just before sunrise, a small group of stars comes back to the sky after being gone for about a month. In Europe they are called the Pleiades, or the Seven Sisters. The Māori call them *Matariki*. When they return, a new year begins.

During the 1900s, fewer and fewer families marked the day. But the knowledge didn't disappear. Some people kept it alive, and from the 1990s on, the celebrations began to grow again.

In 2022, Matariki became a public holiday, the first one in the country that builds on Māori tradition. It doesn't have a fixed date. The Māori calendar follows the moon, so the day moves from year to year. The dates have already been worked out until 2052.

Not everybody does it in the same way. Some tribes look for another star, *Puanga*, which is easier to see from where they live.

People remember those who have died during the year. They eat together. They talk about what they hope for.

"My great-grandmother was punished for speaking Māori at school," says Anahera, 15. "Now the whole country has a day off because of our stars."
? What is Matariki? | a group of stars | a mountain | a winter sport | a kind of food || =<A small group of stars>, called the Pleiades in Europe.
? When does the Māori new year begin? | in the middle of winter | at Christmas | in the middle of summer | on 1 January || =June is a winter month in New Zealand.
? Why does the holiday move from year to year? | The Māori calendar follows the moon. | It depends on the weather. | The government chooses a new day each year. | The stars are too weak. || =<The Māori calendar follows the moon.>
S All Māori look for exactly the same star. | False || =Some tribes look for <Puanga>. A people can have more than one tradition.
? What do people do at Matariki? | remember the dead, eat together and talk about their hopes | stay awake for a month | give each other stars | travel to Europe to see the stars from there || =It is about the past, the present and the future.
? What contrast does Anahera point out? | The language was once punished, and now the culture is celebrated by all. | Her great-grandmother liked school, but she doesn't. | Stars are old, but holidays are new. | Winter is cold, but summer is warm. || =In a few generations, something shameful has become something to be proud of.
? Why can a public holiday mean a lot to a people? | It shows that their culture is part of the country. | It gives them more money. | It makes the winter shorter. | It means that all problems are solved. || =A holiday tells everybody what a country finds important. But it doesn't settle questions about land and rights.`);
ferd({ id: "e10-urfolk", kap: "Engelsk i verden", navn: "Indigenous rights today", ikon: "Land", om: "Land, språk og rettigheter: fra Fosen til Whanganui.",
  forklar: () => [
    { t: "Urfolk i Norge, Canada, Australia og på New Zealand har ulike kulturer, men mange av de samme kampene.", f: spalter([["Land", "oransje", ["<Mabo, 1992>", "<Fosen, 2021>"]], ["Language", "bla", ["<language nests>", "<Sámi lessons>"]], ["Truth", "lilla", ["<apologies>", "<reconciliation>"]]]) },
    { t: "Disse sakene er viktige å kjenne til:", f: tab([["År", "Hva skjedde?"], ["1990", "Norge ratifiserer ILO-konvensjon 169, som første land"], ["1992", "Mabo-saken: Australia var ikke «ingenmannsland»"], ["1999", "Nunavut opprettes i Canada"], ["2017", "Whanganui-elven får rettigheter som en person"], ["2021", "Høyesterett i Norge avgjør Fosen-saken"]]) },
    { t: "Se etter **hvem som forteller**. Ett ord kan vise synsvinkelen.", f: feilrett([["Cook discovered Australia.", "Cook arrived in Australia, where people had lived for 50,000 years or more."]]) },
    { t: "Skriv om urfolk i **presens** når det handler om i dag. Ellers høres det ut som om de er borte." }
  ], oppgave: grader([[UR10.par(4), av(UR10S), UR10.b, vsT(URT10)], [UR10.par(4), av(UR10S), UR10.a, vsT(URT10)], [UR10.par(5), av(UR10S), vsT(URT10), UR10.b], [av(UR10S), UR10.a, vsT(URT10), UR10.par(5)], [av(UR10S), vsT(URT10), av(UR10S), UR10.par(6)]]), unike: 18 });

const MAN = PAR(parbank(`the Empire Windrush = the ship that brought hundreds of Caribbean people to Britain in 1948 || De kom for å arbeide etter krigen. Generasjonen kalles <the Windrush generation>.
Ellis Island = the island in New York where millions of immigrants were registered || Åpnet i 1892, stengt i 1954.
apartheid = the system in South Africa that separated people by skin colour until the 1990s || Første frie valg var i 1994.
the Civil Rights Movement = the struggle for equal rights for black Americans in the 1950s and 60s || Loven om borgerrettigheter kom i 1964.
the Good Friday Agreement = the peace deal in Northern Ireland from 1998 || Gjorde i hovedsak slutt på «The Troubles».
multicultural = with people from many cultures living side by side || Flerkulturell.
heritage = traditions and history passed down from earlier generations || Kulturarv.
prejudice = an opinion about people formed before you know them || Fordom.
diversity = the fact that there are many different kinds of people || Mangfold.
integration = becoming a full part of a society || Integrering går begge veier.
second generation = children of people who moved to the country || Født i det nye landet.
bilingual = able to use two languages || Tospråklig.
segregation = keeping groups of people apart || Var lov i deler av USA fram til 1960-årene.`), { par: ["", "<Match each term with its meaning.>"], a: ["", "<Which term is explained here?>"], b: ["", "<What does this term mean?>"] }, "Er det en hendelse, et sted eller en idé?");
const MANS = spm(`? Between 1825 and the 1920s, more than 800,000 people left Norway for North America. Why did most of them go? | to find land and work | to escape a volcano | to learn English | to find gold in Texas || =Farms were small and families large. That makes emigration part of Norwegian history, too.
? What is a stereotype? | a fixed and simple idea about a whole group | a kind of loudspeaker | a true description of one person | a typing error || =It may contain a grain of truth, but it hides the differences between people.
? "Where are you *really* from?" Why can the question hurt? | It suggests that the person doesn't belong. | It is about geography, and that is a difficult subject. | It is too short. | It is grammatically wrong. || =The word <really> says: I don't believe your first answer.
? Why should you be careful with the phrase "the American way of life"? | There are many ways of life in a country with more than 330 million people. | It is copyrighted. | Most Americans don't want other people to know anything about how they live. | It is old English. || =A fisherman in Alaska and a teacher in Miami live very different lives.
? Which sentence describes a tradition without judging it? | Many Muslims fast during Ramadan and eat with family and friends after sunset. | They have a strange habit of not eating. | They have to go hungry all day, and nobody can understand why they put up with it. | They are much more religious than normal people. || =<Strange> and <normal> make the writer's own culture the measure of everything.
? What does the idea of a "melting pot" suggest? | Cultures blend into one new culture. | People cook together. | It is too hot. | People from many cultures keep apart. || =Others prefer the image of a "salad bowl", where every ingredient keeps its own taste.
? What does the "salad bowl" image suggest? | People can keep their culture and still be part of the whole. | Everyone must become the same before they can live together. | Only vegetables are welcome. | Cultures shouldn't meet. || =Compare with the "melting pot".
? What is "the Great Migration" in American history? | Six million black Americans moved from the South to the North and West between about 1910 and 1970. | Hundreds of thousands of Scandinavians left Europe and settled in Minnesota and the states around it. | the building of the railway | the first flight to the moon || =They fled racism and looked for work. It changed music, politics and cities.
S People can belong to more than one culture at the same time. | True || =Many people feel both Norwegian and Pakistani, or both Welsh and British.
S Everyone who lives in the United Kingdom is English. | False || =The UK consists of England, Scotland, Wales and Northern Ireland, and people have roots in many countries.
F Which can shape a person's identity? | language ; family stories ; the place where you grew up ; friends | the number of letters in your name || =Identity has many layers, and it can change during your life.
F Which questions are good for getting to know someone's culture? | How do you celebrate at home? ; What do people often misunderstand? | Why are you all so late? ; Isn't it weird to eat that? || =Good questions are open and don't contain a judgement.
R Put the events in order. | Ellis Island opens. / The ship Empire Windrush arrives in Britain. / The Civil Rights Act is passed in the USA. / South Africa holds its first free election. / The Good Friday Agreement is signed. || =1892, 1948, 1964, 1994 and 1998.
M Tap the sentence that generalises. | Many Irish families have relatives in the USA. / Irish people are always cheerful. / Ireland has a long history of emigration. | 1 || =<Always> about a whole people is hardly ever true.
G Complete the text. | My parents [moved|removed|have moved] to Leeds in 1998. I was [born|borned|birthed] there, but people still ask where I'm "really" from. I feel both British [and|or|but] Nigerian, and I refuse to [choose|chose|choice]. My [heritage|heredity|inherit] is a gift, not a problem. || <I was born> = jeg ble født, <refuse to> + grunnform, <heritage> = kulturarv.`);
const MANT = tekster(`# My Name in Three Rooms
At home I'm Oluwaseun. My grandmother says it slowly, like a sentence, which it is. It means *We thank God*.

At school I'm Seun. "Shoon?" asked the teacher on the first day. "Shay-oon," I said. She wrote something on her list. From then on she looked at me and paused before she spoke, as if there was a step missing in the stairs.

At football I'm Sean. That was my own idea. It fits on the back of a shirt, and nobody pauses.

For years I changed names in the doorway, like shoes.

Then we got a new coach. She read the list aloud on the first evening. "Oluwaseun," she said, and got it exactly right.

"Sean is fine," I said.

"I'm sure it is," she said. "But I practised."

I thought about that all the way home. She had stood in her kitchen, probably, and said my name to the kettle, again and again, until it fitted.

On Saturday there are nine letters on my back. They go from shoulder to shoulder. It looks as if somebody has given me wings.
? What does the name Oluwaseun mean? | We thank God | a step in the stairs | footballer | wings || =<It means We thank God.>
? Why did the narrator choose the name Sean? | It was easy for others to say. | It was his father's name. | The teacher told him to. | It was the name of a star. || =<It fits on the back of a shirt, and nobody pauses.>
? What did the new coach do differently? | She had learned to say the full name. | She gave him a new name. | She didn't use names. | She asked him to spell it. || ="But I practised."
? What does "like shoes" say about the names? | He switched between them without much thought, depending on where he was. | They were dirty. | They were expensive. | They were too small for him, and he was looking forward to getting new ones. || =At home, at school and on the pitch he is somebody slightly different.
? What does the teacher's pause do to the narrator? | It makes him feel that he is a problem. | It makes him laugh. | It helps him. | It gives him time to think. || =He compares it with a missing step: something that makes people stumble.
? Why does the image of the kettle matter? | It shows that somebody has made an effort for him when nobody was looking. | It shows that she likes tea. | It shows that she was late. | It shows that she drinks too much tea and has nobody to talk to at home. || =Small efforts can mean a lot.
? What do the "wings" suggest? | Being seen as his whole self makes him free. | He runs faster than before. | He wants to fly home. | The new shirt is too big and moves in the wind. || =The long name was a burden, and now it lifts him.
# Letters from America
In a shoebox in our attic there are eleven letters from my great-great-grandfather's brother, Nils, who left for Minnesota in 1882.

In the first, he writes that the soil is so black that you could eat it. He has learned forty words of English, "and thirty of them are about horses".

In the third, he is angry. The neighbours, who are German and Irish, have laughed at his accent. The newspaper has written that there are too many Scandinavians, and that they are dirty, keep to themselves, and will never become real Americans.

In the seventh, there is a photo of a church. It looks exactly like the one down the road from us. "We have built Norway again," he writes, "only flatter."

In the last one, from 1921, he has started mixing the languages. *Vi har kjøpt en ny car.* His grandchildren don't understand Norwegian. "And yesterday," he writes, "my son said that there are too many foreigners coming here now."

He doesn't comment on it. He just puts a full stop, and then he writes about the weather.
? Where did Nils go? | to Minnesota | to Germany | to Ireland | to Canada || =<Who left for Minnesota in 1882.>
? What were most of his first English words about? | horses | food | the weather | church || =<Thirty of them are about horses.>
? What did the newspaper claim about Scandinavians? | They were dirty and would never become real Americans. | They were better farmers than the Germans and the Irish. | They built beautiful churches. | They spoke good English. || =The same claims have been made about new groups again and again.
? What does "We have built Norway again, only flatter" show? | He misses home and tries to recreate it. | He thinks that churches in Norway are ugly. | He dislikes the church. | He has become rich. || =The joke hides his homesickness.
? What does his sentence about the new car illustrate? | that the languages begin to blend | that he has forgotten his family | that cars were cheap | that he can't spell || =It is an example of code-switching.
? What is ironic about the son's remark? | His own father was a foreigner who was once met in the same way. | There were no foreigners. | He has never met anybody who comes from another country. | He is a foreigner in Norway. || =He says about others what had been said about them.
? Why does Nils "just put a full stop"? | The silence shows that he has noticed, but doesn't know what to say. | He has run out of ink. | He agrees completely with his son and has nothing more to add. | He has forgotten the rest. || =What he doesn't say is the strongest part of the letter.
# A Dish from Your Country
On Monday we got a note. *International Day! Bring a dish from your country.*

"Which country?" I asked.

"Yours," said Mr Hale, and smiled.

I was born in Cardiff. So was my mum. My grandad came from Somalia, on a ship, when he was nineteen. He worked at the docks for thirty years, supported Cardiff City and believed that any problem could be solved with potatoes.

On Thursday the tables were full. There were little paper flags everywhere. Somebody had put one out for me, light blue with a white star. It was beautiful. Grandad had one just like it in a drawer.

I put down my plate.

"And what have we here?" asked Mr Hale.

"Welsh cakes," I said. "Grandad's recipe. He put cardamom in them."

Mr Hale ate one. Then he ate three. He looked at the flag, and he looked at me. Then he went away and came back with another one, with a red dragon on it. He put it down next to the star.

"I should have asked," he said.

"I did," I said. "On Monday."
? What were the pupils asked to bring? | a dish from their country | a flag | their grandparents | a photo of a ship || =<Bring a dish from your country.>
? Where was the narrator born? | in Cardiff | in Somalia | at sea | in Denmark || =<I was born in Cardiff. So was my mum.>
? What is special about the Welsh cakes? | They have cardamom in them. | They are made of potatoes. | They are blue. | They come from a shop. || =<Grandad's recipe. He put cardamom in them.>
? Why does the narrator ask "Which country?" | It isn't obvious which one the teacher means. | The narrator can't cook. | The narrator hasn't read the note. | The narrator doesn't like Mr Hale. || =The family belongs to both Wales and Somalia.
? What has Mr Hale done wrong? | He has decided for the narrator which country is "yours". | He has eaten too many cakes. | He has forgotten the flags. | He has put the flags on the table before the food was ready. || =He meant well, but he put out only one flag, and it wasn't the one for the place where the narrator was born.
? What can the cakes be a picture of? | two traditions that have become one family's own | a family that has forgotten where it comes from | a wish to move away | how expensive food is || =They are Welsh, and they taste of Somalia. Nobody has to choose.
? What do the last two lines tell us? | The question had been asked, but nobody had really listened. | The narrator wants more flags. | Mr Hale has a bad memory for names. | International Day should have been held on a Monday instead. || ="Which country?" was a real question. Mr Hale only understands it now.`);
ferd({ id: "e10-mangfold", kap: "Engelsk i verden", navn: "Identity and belonging", ikon: "Id", om: "Migrasjon, mangfold og det å høre til, før og nå.",
  forklar: () => [
    { t: "**Identitet** har mange lag. Du kan være flere ting på en gang.", f: linjer([[["Welsh", "bla"], "+", ["British", "gronn"], "+", ["football player", "oransje"], "+", ["big sister", "lilla"]]]) },
    { t: "To bilder på flerkulturelle samfunn:", f: bokser([["the melting pot", "Kulturene smelter sammen til én ny.", "oransje"], ["the salad bowl", "Alle beholder sin smak, men er del av samme rett.", "gronn"]]) },
    { t: "Migrasjon er ikke noe nytt. Fra Norge reiste over 800 000 til Nord-Amerika på hundre år.", f: tidslinje([[12, "1825: to America", "bla", "over"], [42, "1892: Ellis Island", "oransje", "under"], [70, "1948: Windrush", "gronn", "over"]], { naa: 92 }) },
    { t: "Pass på ordene. <Always, all, they> foran en folkegruppe gjør lett teksten til en stereotypi.", f: feilrett([["Irish people are always cheerful.", "The Irish people I have met were cheerful."]]) }
  ], oppgave: grader([[MAN.par(4), av(MANS), MAN.b, vsT(MANT)], [MAN.par(4), av(MANS), MAN.a, vsT(MANT)], [MAN.par(5), av(MANS), vsT(MANT), MAN.b], [av(MANS), MAN.a, vsT(MANT), MAN.par(5)], [av(MANS), vsT(MANT), av(MANS), MAN.par(6)]]), unike: 18 });
}
