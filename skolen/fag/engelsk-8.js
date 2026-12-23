/* Stjernereisen: engelsk, 8. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-8.js. */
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


/* ============================================================ ORDFORRÅD ============================================================ */
const kollSkole = bank(`I always [do|make|take] my homework before dinner. | do
Try to [take|do|write down] notes while the teacher is talking. | take
Everybody [makes|does|takes] mistakes when they learn a language. | make
Please [pay|give|take] attention to the safety rules. | pay
We have to [hand in|give up|look for] the essay on Friday. | hand
Did you [get|take|make] a good grade in maths? | get
You must [meet|catch|reach out] the deadline, or you will not get any feedback. | meet
If you [miss|lose|drop out] a lesson, ask a classmate for the notes. | miss
You should [make|do|take] an effort even if the task is hard. | make
We are going to [do|make|give] some research on volcanoes. | do
She failed, so she has to [take|make|give] the exam again. | takeex
It is important to [ask|make|say] questions when you don't understand. | ask`, { do: "Vi sier <do your homework> og <do research>: arbeid man utfører, bruker ofte <do>.", take: "Fast uttrykk: <take notes>. På norsk «ta notater», så her er språkene like.", make: "Fast uttrykk: <make a mistake>, <make an effort>. Det man lager eller får til, bruker ofte <make>.", pay: "Fast uttrykk: <pay attention>. Ordrett «betale oppmerksomhet», altså følge med.", hand: "<Hand in> betyr å levere inn.", get: "Man <gets a grade>. Karakteren er noe man får.", meet: "<Meet a deadline> betyr å bli ferdig innen fristen.", miss: "<Miss a lesson> betyr å gå glipp av en time. <Lose> brukes om ting man mister.", takeex: "Man <takes an exam>, både når man tar den første gang og når man tar den på nytt.", ask: "Fast uttrykk: <ask a question>. På norsk «stiller» vi spørsmål, men på engelsk spør vi dem." }, "Dette er faste uttrykk. Si hele uttrykket inni deg.");
gloser({ id: "e8-skole", kap: "Ord og uttrykk", navn: "School and learning", ikon: "Sch", om: "Ord for skolearbeid, frister og det å lære.",
  forklar: () => [
    { t: "På ungdomsskolen trenger du flere ord om **arbeidet** du gjør, ikke bare om tingene i klasserommet.", f: spalter([["Before", "bla", ["<timetable> timeplan", "<assignment> innlevering", "<deadline> frist"]], ["While you work", "oransje", ["<take notes> ta notater", "<draft> utkast", "<source> kilde"]], ["After", "gronn", ["<hand in> levere inn", "<feedback> tilbakemelding", "<grade> karakter"]]]) },
    { t: "Lær ordene i **faste uttrykk**, ikke alene. Da slipper du å gjette på verbet.", f: linjer([[["do", "bla"], "your homework"], [["make", "oransje"], "a mistake"], [["take", "gronn"], "notes"], [["pay", "lilla"], "attention"]]) },
    { t: "En vanlig felle: Norsk har ett ord, «låne», men engelsk har to. Retningen avgjør.", f: bokser([["<borrow> = låne av noen", "<Can I borrow your pen?> Pennen kommer til meg.", "bla"], ["<lend> = låne bort til noen", "<Can you lend me your pen?> Pennen går fra deg.", "oransje"]]) },
    { t: "<Homework>, <research> og <knowledge> kan ikke telles på engelsk. De har ikke noen flertallsform.", f: feilrett([["We have many homeworks.", "We have a lot of homework."], ["I did a research.", "I did some research."]]) }
  ] }, `
timetable/schedule | timeplan | According to the [timetable|ruler|locker], we have science after lunch. | a plan that shows when your lessons are
subject | fag | My favourite [subject|shelf|locker] is history. | something you study, such as maths or history
exam/examination | eksamen | The written [exam|break|desk] lasts for three hours, so bring something to eat. | a long and important test
explain | å forklare | Could you [explain|borrow|cheat] this task once more? | to say something in a way that makes it easy to understand
borrow | å låne av noen | Can I [borrow|lend|spend] your calculator? | to use something that belongs to someone else and then give it back
lend | å låne bort | Could you [lend|borrow|spend] me your calculator? | to let someone use something that is yours for a while
deadline | frist | The [deadline|classroom|break] is on Friday at noon, so finish it before then. | the latest time you can finish something
grade/mark | karakter | She got a good [grade|desk|break] in English this term. | a letter or number that shows how well you did
cheat | å jukse | It is not fair to [cheat|revise|explain] in a test. | to break the rules to get a better result
absent | fraværende | Adam is [absent|proud|early] today because he has a cold. | not at school or not where you should be
curious | nysgjerrig | Good scientists are [curious|careless|absent] and ask a lot of questions. | wanting to know or learn more
hand in/submit/turn in | å levere inn | Remember to [hand in|give up|look for] your essay to Mr Green before lunch. | to give your finished work to the teacher
assignment | innlevering | The next [assignment|corridor|locker] is a text about your home town. | a piece of work the teacher gives you to do
revise/review | å repetere til en prøve | I need to [revise|forget|borrow] before the test tomorrow. | to study something again before a test
improve | å bli bedre | If you read a little every day, your English will [improve|disappear|agree]. | to get better or to make something better
skill | ferdighet | Listening is a [skill|skin|source] you can practise. | something you can do well because you have practised it
source | kilde | Always check who has written the [source|skill|grade] you are using. | a text, a person or a website that gives you information
draft | utkast | This text is only a first [draft|grade|exam], so it does not have to be perfect. | an early version of a text
feedback | tilbakemelding | I changed the ending after I got [feedback|homework|detention] from my teacher. | comments that tell you what is good and what can be better
knowledge | kunnskap | Quiz teams need a lot of general [knowledge|furniture|luggage]. | what you know about something
attend | å møte opp på | All pupils must [attend|attempt|pretend] the meeting in the hall. | to go to a lesson, a meeting or an event
effort | innsats | You got better because you made a real [effort|noise|mess]. | the energy you use to do something
confused | forvirret | I was completely [confused|curious|confident] by the instructions, so I had to read them again. | not able to understand what is happening
confident | trygg på seg selv | Practise your talk a few times, and you will feel more [confident|confused|absent]. | sure that you can do something well
encourage | å oppmuntre | My aunt used to [encourage|confuse|cheat] me when I wanted to give up. | to give someone hope and make them want to go on
struggle | å slite med noe | Many people [struggle|agree|borrow] with spelling, so you are not alone. | to find something very difficult
concentrate | å konsentrere seg | It is hard to [concentrate|contain|celebrate] when somebody is talking all the time. | to think only about what you are doing
compulsory | obligatorisk | Maths is [compulsory|optional|absent]: everybody has to take it. | something you have to do because of a rule
optional | valgfri | The last task is [optional|compulsory|illegal], so you can skip it if you like. | something you can choose to do or not to do
achieve/accomplish/attain | å oppnå | You can [achieve|attend|admit] a lot if you work a little every day. | to reach a goal after working for it`, `
Verbs | revise, explain, improve, attend, achieve, encourage, borrow, lend
Adjectives | curious, absent, confident, confused, compulsory, optional, lazy
Nouns: things | timetable, calculator, locker, textbook, rucksack, certificate
Nouns: people | pupil, teacher, classmate, head teacher, librarian, caretaker`,
  [B.fyll(kollSkole), B.velg(kollSkole), B.finn(kollSkole)]);

const RAAD = spm(`B En venn sier: <I have a headache.> Hva er et godt råd? | You should drink some water and rest. | You should run a marathon this afternoon. | You must to call a dentist. || <Should> brukes til råd, og etter <should> og <must> kommer verbet uten <to>.
B Du har vondt i magen. Hva sier du? | I have a stomach ache. | I have pain in the stomach head. | My stomach makes evil. || <Ache> settes etter kroppsdelen: <headache, stomach ache, toothache>.
B Hvordan spør du høflig hva som er galt? | What's the matter? | What is wrong in your head? | Why are you like that? || <What's the matter?> er en vennlig måte å spørre på. <What is wrong with you?> kan høres frekt ut.
N Du ser skiltet <Accident and Emergency (A&E)> på et sykehus i Storbritannia. Hva er det? | Akuttmottaket | Kafeen | Utgangen | Apoteket || <Accident> er ulykke, og <emergency> er nødstilfelle.
N På pakken står det <Take one tablet twice a day>. Hvor mange tabletter blir det på en uke? | 14 | 7 | 2 | 21 || <Twice a day> er to ganger om dagen: 2 · 7 = 14.
N På flasken står det <Do not take on an empty stomach>. Når skal du ta medisinen? | Etter at du har spist | Før frokost | Bare om natten | Når du er sulten || <An empty stomach> er en tom mage. Du skal altså ha spist først.
B Legen spør: <How long have you had this cough?> Hva passer som svar? | For about a week. | Since a week. | It is very long. || <For> + hvor lenge det har vart: <for a week>. <Since> brukes med et starttidspunkt: <since Monday>.
B Du vil ringe etter hjelp og må si hvor du er. Hva sier du? | There's been an accident near the bridge on Mill Road. | It happened something very bad at a place with a road. | I am standing here. || Den som skal hjelpe, må vite hva som har skjedd og nøyaktig hvor.
N Legen sier: <You'll be back on your feet in no time.> Hva mener legen? | Du blir snart frisk. | Du må gå på føttene hele dagen. | Du har ikke tid til å stå. | Du har vondt i føttene. || Uttrykket <be back on your feet> betyr å bli frisk igjen, og <in no time> betyr veldig snart.
B Hvilken setning er mest nøyaktig når du skal forklare en plage til legen? | I've had a sharp pain in my left knee since Tuesday. | My knee is bad. | I don't feel good at all. || Den første sier hva slags smerte det er, hvor den er og hvor lenge den har vart.`);
gloser({ id: "e8-helse", kap: "Ord og uttrykk", navn: "Health and the body", ikon: "Hlth", om: "Fortell hva som er galt, og forstå råd og beskjeder.",
  forklar: () => [
    { t: "Når noe gjør vondt, er **-ache** nyttig. Du setter det etter kroppsdelen.", f: linjer([["I have a", ["headache", "rod", "hodepine"]], ["I have", ["toothache", "oransje", "tannpine"]], ["I have a", ["stomach ache", "lilla", "vondt i magen"]]]) },
    { t: "**Hurt** og **pain** er ikke samme ordklasse. <Hurt> er verbet, og <pain> er substantivet.", f: feilrett([["My knee pains.", "My knee hurts."], ["I have a hurt in my back.", "I have a pain in my back."]]) },
    { t: "Gi råd med <should>. Da høres du ut som en venn, ikke som en sjef. Etter <should> kommer verbet **uten** <to>.", f: linjer([["You", ["should", "gronn"], ["rest", "bla"], "."], ["You", ["shouldn't", "rod"], ["train", "bla"], "today."]]) },
    { t: "Er noen syke, forteller du **hva**, **hvor** og **hvor lenge**.", f: bokser([["What?", "<a sharp pain, a cough, a rash>", "bla"], ["Where?", "<in my left ankle, in my throat>", "oransje"], ["How long?", "<since yesterday, for three days>", "gronn"]]) }
  ] }, `
headache | hodepine | I have a [headache|haircut|headline], so please turn the music down. | a pain in your head
cough | hoste | He has a bad [cough|coach|couch] and can't stop, so he needs some water. | when air comes out of your throat with a sudden sound
throat | hals (innvendig) | My [throat|ankle|elbow] is sore, and it hurts to swallow. | the part inside your neck where food and air go down
fever/temperature | feber | She has a [fever|fear|favour]: her temperature is 39 degrees. | when your body is too hot because you are ill
medicine | medisin | The doctor gave me some [medicine|magazines|machines] for the infection. | something you take to get well
wound | sår | Clean the [wound|cough|fever] with water before you put a plaster on. | an injury where the skin is cut
plaster/band-aid | plaster | Put a [plaster|blanket|pillow] on the cut. | a small piece of tape that covers a cut
ankle | ankel | I twisted my [ankle|stomach|throat] when I jumped down from the wall. | the part of your body between your foot and your leg
bruise | blåmerke | He fell off his bike and got a big blue [bruise|brush|breath] on his arm. | a blue or purple mark on your skin
swallow | å svelge | These tablets are easy to [swallow|swim|sweat] with a glass of water. | to make food or drink go down your throat
breathe | å puste | Sit down and [breathe|bleed|break] slowly through your nose. | to take air into your body and let it out again
bleed | å blø | Press on the cut, and it will soon stop [bleeding|breathing|sneezing]. | to lose blood
injury | skade | She missed the match because of a knee [injury|disease|recovery]. | harm to your body, for example after an accident
muscle | muskel | Stretch every [muscle|bone|tooth] in your legs after a run. | the parts of the body that make you move
healthy | sunn, frisk | Walking to school is a [healthy|sore|dizzy] habit. | good for your body, or not ill
well-being/wellbeing | velvære | Friends and sleep are important for your [well-being|well-known|farewell]. | feeling comfortable, healthy and happy
appointment | time (hos lege) | I have an [appointment|ambulance|agreement] with the dentist at two o'clock. | a time that you have agreed to meet someone
prescription | resept | You need a [prescription|description|subscription] from the doctor to buy this medicine. | a note from a doctor that says which medicine you need
symptom | symptom | A runny nose is a common [symptom|treatment|vaccine] of a cold. | a sign that you may be ill
dizzy | svimmel | If you stand up too fast, you may feel [dizzy|lazy|greedy]. | feeling that everything is spinning around you
sprain | å forstue | It isn't broken. You have only [sprained|sprayed|spread] it. | to hurt a joint by twisting it
recover | å bli frisk igjen | It took her two weeks to [recover|discover|remove] from the flu. | to become well again after an illness
treatment | behandling | The best [treatment|symptom|injury] for a cold is rest. | what is done to make you well
disease | sykdom | Vaccines can protect you against a serious [disease|bruise|muscle]. | a serious illness
exhausted | utslitt | After the long hike we were completely [exhausted|excited|excellent]. | extremely tired
surgery | operasjon, kirurgi | The knee was so bad that he needed [surgery|sugar|surprise]. | when a doctor cuts into the body to repair something
balanced diet | variert kosthold | A [balanced diet|broken diet|balanced bed] has vegetables, protein and grains in it. | eating the right amounts of different kinds of food
mental health | psykisk helse | Talking about how you feel is good for your [mental health|metal health|dental health]. | how your mind and feelings are doing
allergic | allergisk | I can't eat this cake, because I'm [allergic|addicted|afraid] to nuts. | getting ill from something most people can eat or touch
prevent | å forebygge | Brush your teeth twice a day to [prevent|present|pretend] tooth decay. | to stop something from happening`, `
Parts of the body | ankle, throat, elbow, wrist, shoulder, knee, chest
What can be wrong | headache, fever, cough, bruise, rash, infection
People and places | surgeon, nurse, dentist, hospital, pharmacy, paramedic
What helps | rest, medicine, treatment, sleep, plaster, vaccine`, av(RAAD));

const NATFAKTA = parbank(`predator = an animal that hunts and eats other animals || Ulv og hai er rovdyr.
prey = an animal that is hunted by other animals || <Prey> skrives likt i entall og flertall.
habitat = the place where a plant or an animal naturally lives || <Habitat> likner på det norske «habitat».
species = a group of animals or plants that can have young together || <Species> heter det samme i entall og flertall: <one species, two species>.
drought = a long time with little or no rain || Uttales som <out> med <dr> foran: <gh> er stumt.
flood = when water covers land that is usually dry || <Flood> rimer på <mud>, ikke på <food>.
earthquake = when the ground suddenly shakes || <Earth> er jord, og <quake> er å riste.
landslide = when rocks and earth fall down a mountainside || <Land> og <slide>: land som sklir.
wildfire = a large fire in nature that is hard to control || <Wild> og <fire>.
avalanche = a large amount of snow falling down a mountain || Vi sier «snøskred» eller «lavine».
extinct = when no animals of a kind are left alive || Dodoen og dinosaurene er <extinct>.
endangered = in danger of dying out || Fortsatt i live, men få igjen.
renewable = something that will not run out, such as wind or sunlight || <Re> + <new> + <able>: kan bli ny igjen.
fossil fuels = coal, oil and gas || Dannet av planter og dyr som levde for millioner av år siden.
emissions = gases that are sent out into the air || Vi sier «utslipp».
food chain = who eats whom in nature || Gress → hare → rev.`);
const natPar = PAR(NATFAKTA, { par: ["Koble ordet til riktig forklaring.", "<Match each word with its meaning.>"], a: ["Hvilket ord passer til forklaringen?", ""], b: ["Hva betyr ordet?", ""] });
gloser({ id: "e8-natur", kap: "Ord og uttrykk", navn: "Nature and the climate", ikon: "Eco", om: "Ord om dyr, landskap, vær og miljø.",
  forklar: () => [
    { t: "Mange naturord er satt sammen av to ord du kan fra før. Del dem i to, så gir de seg selv.", f: linjer([[["land", "bla", "land"], ["slide", "oransje", "skli"], "→ landslide (ras)"], [["wild", "bla", "vill"], ["fire", "oransje", "brann"], "→ wildfire (skogbrann)"], [["earth", "bla", "jord"], ["quake", "oransje", "riste"], "→ earthquake (jordskjelv)"]]) },
    { t: "<Weather> og <climate> er ikke det samme. Været skifter fra dag til dag. Klimaet er hvordan været pleier å være gjennom mange år.", f: bokser([["weather = vær", "<It's raining in Bergen today.>", "bla"], ["climate = klima", "<Bergen has a wet climate.>", "gronn"]]) },
    { t: "Pass på forskjellen på <endangered> og <extinct>. Den ene kan reddes, den andre er borte for alltid.", f: linjer([[["endangered", "oransje", "truet"], "There are few left."], [["extinct", "rod", "utdødd"], "There are none left."]]) },
    { t: "Vanlig feil: <nature> brukes ikke med <the> når vi mener naturen generelt.", f: feilrett([["I love to walk in the nature.", "I love to walk in nature."], ["We must take care of the nature.", "We must take care of nature."]]) }
  ] }, `
forest | skog | We picked blueberries in the [forest|desert|ocean]. | a large area with many trees
desert | ørken | Hardly anything grows in the [desert|dessert|rainforest], because it is so dry. | a very dry area with little rain
waste/rubbish/garbage/trash | avfall | Please put your [waste|water|weather] in the right bin. | things that people throw away
recycle | å resirkulere | We [recycle|rescue|refuse] glass, paper and plastic at home. | to use materials again instead of throwing them away
pollution | forurensning | Air [pollution|protection|population] from cars makes it hard to breathe in big cities. | dirty or harmful things in the air, water or ground
climate | klima | The [climate|clothes|cloud] in Norway is milder than you might think. | the usual weather in a place over many years
flood | flom | After a week of heavy rain there was a [flood|drought|desert] in the valley. | when water covers land that is usually dry
drought | tørke | There has been no rain for months, and the [drought|flood|storm] is hurting the farmers. | a long time with little or no rain
earthquake | jordskjelv | The [earthquake|avalanche|drought] made the buildings shake. | when the ground suddenly shakes
species | art | The blue whale is the largest [species|space|spices] of animal on Earth. | one kind of animal or plant
habitat | leveområde | When a forest is cut down, many birds lose their [habitat|habit|hobby]. | the natural home of an animal or a plant
wildlife | dyreliv | Do not feed the [wildlife|waste|weather] in the national park. | animals and plants that live in nature
shore/seashore | strand, kyst | The boat drifted slowly towards the [shore|share|store]. | the land along the edge of the sea or a lake
harvest | innhøsting | The [harvest|habit|shelter] was poor because the summer was so cold. | the time when crops are gathered, or the crops themselves
predator | rovdyr | The wolf is a [predator|vegetable|prey] that lives on elk and deer. | an animal that hunts other animals
prey | byttedyr | An eagle can see its [prey|pray|price] from high up in the air. | an animal that is hunted by another animal
endangered | truet | The tiger is [endangered|extinct|dangerless], but many people work to save it. | in danger of dying out
extinct | utdødd | Dinosaurs have been [extinct|endangered|exciting] for about 66 million years. | when there are none left alive
protect | å beskytte | National parks [protect|pollute|produce] plants and animals. | to keep someone or something safe
avalanche | snøskred | Skiers were warned about the danger of an [avalanche|audience|agriculture]. | a large amount of snow that falls down a mountain
crops | vekster som dyrkes | Farmers grow [crops|creeps|creeks] such as wheat, corn and potatoes. | plants that farmers grow for food
global warming | global oppvarming | [Global warming|Central heating|Global learning] makes the ice in the Arctic melt. | the slow rise in temperature on Earth
renewable | fornybar | Wind and sunlight are [renewable|removable|remarkable] sources of energy. | something that will not run out
fossil fuels | fossilt brensel | Oil and coal are [fossil fuels|full fossils|solar panels]. | coal, oil and gas
greenhouse gas | klimagass | Carbon dioxide is a [greenhouse gas|green grass|housing gas]. | a gas that keeps heat close to the Earth
reduce | å redusere | We can [reduce|reuse|release] our electricity bill by turning off the lights. | to make something smaller or less
sustainable | bærekraftig | A [sustainable|suspicious|sudden] lifestyle does not use more than nature can give. | something that can go on without harming nature
threat | trussel | Plastic is a serious [threat|treat|thread] to animals in the sea. | something that can cause harm
emissions/emission | utslipp | The country wants to cut its [emissions|missions|omissions] of greenhouse gases by half. | gases that are sent out into the air
biodiversity | biologisk mangfold | A meadow with many kinds of flowers and insects has great [biodiversity|biography|biology]. | the number of different plants and animals in a place`, `
Natural disasters | flood, drought, earthquake, avalanche, landslide, wildfire, hurricane
Landscape | valley, shore, forest, desert, meadow, cliff, hill
Clean energy | wind power, solar power, hydropower, wave power
What we can do | recycle, reuse, reduce, protect, save, repair`, [natPar.par(4), natPar.b, natPar.a]);

const TEKTIPS = spm(`N Du får meldingen <Your password is about to expire.> Hva betyr det? | Passordet slutter snart å gjelde. | Passordet er for kort. | Noen har stjålet passordet ditt på nettet. | Passordet er riktig. || <Expire> betyr å gå ut, som en frist eller en billett.
B Hva er det sterkeste rådet om passord? | Use a long password, and don't use the same one everywhere. | Use your birthday, so you remember it. | Share your password with a good friend, so you don't forget it. || Et langt passord er vanskelig å gjette. Brukes det flere steder, kan ett datainnbrudd åpne alt.
N En app ber om <access to your location>. Hva vil den vite? | Hvor du er | Hvem du er sammen med | Hva du liker | Hvor gammel du er || <Location> betyr sted eller plassering.
B Du vil be om hjelp fordi wifi ikke virker. Hva sier du? | The wifi isn't working. Could you help me? | The wifi doesn't go today. Can you make it go? | The wifi is not on the way. || Ting <work> eller <don't work>. «Går» kan ikke oversettes med <go> her.
f Hva kan være tegn på at en e-post er falsk? | It asks for your password. ; It says you must act within ten minutes. ; The address looks strange. | It starts with your name. ; It has a full stop. || Svindlere vil at du skal skynde deg og gi fra deg opplysninger. || Hva ønsker en svindler at du skal gjøre?
N Knappen sier <Subscribe>. Hva skjer når du trykker? | Du begynner å følge eller abonnere. | Du logger ut. | Du sletter kontoen. | Du skriver under på et brev til eieren av siden. || <Subscribe> betyr å abonnere. Tegner man abonnement, kan det koste penger.
B Hvilken setning er en høflig kommentar på nettet? | I see your point, but I don't agree. | Only an idiot would write something like that. | Delete your account. || Man kan være uenig i det noen sier, uten å angripe personen.
N <Your storage is almost full.> Hva bør du gjøre? | Slette noe du ikke trenger | Lade telefonen | Bytte passord | Slå på lyden || <Storage> er lagringsplass.
B Hva betyr det å <back up> bildene dine? | to save an extra copy of them | to turn them around | to delete them | to send them back || <Back up> er å lage en sikkerhetskopi. Da har du bildene selv om telefonen blir borte.
N I vilkårene står det <We may share your data with third parties.> Hvem er <third parties>? | Andre selskaper | Personer over 30 år | De tre første brukerne | Politiet || <Third party> er noen andre enn deg og selskapet du har avtalen med.`);
gloser({ id: "e8-teknologi", kap: "Ord og uttrykk", navn: "Technology and screens", ikon: "Tech", om: "Ord for skjerm, nett, passord og personvern.",
  forklar: () => [
    { t: "Mange norske ord om data kommer fra engelsk, og mange ligner. Det hjelper deg, men skrivemåten kan være annerledes.", f: spalter([["Likt", "gronn", ["<app>", "<server>", "<chat>"]], ["Liknende", "bla", ["<password> passord", "<to share> å dele", "<to update> å oppdatere"]], ["Ulikt", "oransje", ["<screen> skjerm", "<keyboard> tastatur", "<device> enhet"]]]) },
    { t: "Verb med småord er vanlige når vi snakker om teknologi. Småordet endrer betydningen.", f: linjer([[["log", "bla"], ["in", "gronn"], "/", ["log", "bla"], ["out", "rod"]], [["turn", "bla"], ["up", "gronn"], "/", ["turn", "bla"], ["down", "rod"], "the volume"], [["back", "bla"], ["up", "gronn"], "your files"]]) },
    { t: "Ting som virker, <work>. Ting som ikke virker, <don't work>.", f: feilrett([["My phone doesn't go.", "My phone doesn't work."], ["The app functions not.", "The app isn't working."]]) },
    { t: "Ordene <data>, <information> og <software> kan ikke telles. Si <some information>, aldri <an information>.", f: feilrett([["I found many informations.", "I found a lot of information."]]) }
  ] }, `
screen | skjerm | There is a crack in the [screen|scream|stream] of my phone. | the flat part of a phone or computer that shows pictures
password | passord | Never give your [password|postcode|passport] to anybody online. | a secret word that lets you log in
battery | batteri | The [battery|bakery|factory] is almost empty, so I need to charge it. | the part that gives power to a phone
charge | å lade | My phone is almost dead. Can I [charge|change|choose] it here? | to fill a battery with power
keyboard | tastatur | I spilled juice on the [keyboard|cupboard|surfboard], and now the letters are sticky. | the part with keys that you type on
download | å laste ned | You can [download|drown|doubt] the map and use it later without internet. | to move files from the internet to your own computer or phone
share | å dele | Ask before you [share|shave|shake] a photo of someone else. | to let other people see or use something
link | lenke | Click on the [link|ink|sink] to read the whole article. | something you click on to get to another page
delete | å slette | I had to [delete|deliver|delay] some videos because the phone was full. | to remove something from a computer or phone
search | å søke (på nettet) | I [searched|scratched|seated] for the answer online. | to try to find something
account | konto, brukerkonto | You need an [account|amount|accident] to comment on the page. | what you set up to use a website or a bank
update | å oppdatere | You should [update|upset|uphold] the app to get the newest version. | to make something newer or better
device | enhet | You can log in from any [device|advice|decision]: a phone, a tablet or a laptop. | a machine or tool, such as a phone or a tablet
mute | å slå av lyden | Please [mute|mute off|move] your microphone when you are not talking. | to turn off the sound
privacy | privatliv, personvern | Check your [privacy|piracy|private] settings, so that strangers can't see your posts. | the right to keep things about yourself secret
fake/false | falsk, ikke ekte | The picture looked real, but it was [fake|fast|fair]. | not real, but made to look real
scam/swindle/fraud | svindel | The message about a free phone was a [scam|scan|scale]. | a trick to get money or information from people
stranger | en fremmed | Don't tell a [stranger|strange|danger] where you live. | a person you don't know
notification | varsel | I turned off every [notification|generation|celebration] while I was doing homework. | a message from an app that something has happened
storage | lagringsplass | My phone has run out of [storage|stories|store]. | space for keeping files
attachment | vedlegg | The report is in the [attachment|department|apartment] to this email. | a file that you send with an email
settings | innstillinger | You can change the language in the [settings|sittings|sentences]. | where you choose how a device or an app should work
upload | å laste opp | She [uploads|uplifts|updates] a new video every Friday. | to move files from your own device to the internet
wireless | trådløs | With a [wireless|worthless|careless] headset there is no cable in the way. | working without a cable
data breach | datalekkasje | After the [data breach|date break|data bridge] everybody had to change their passwords. | when private information gets out by accident or is stolen
addictive | avhengighetsskapende | Some games are so [addictive|additive|attractive] that it is hard to stop playing. | making you want more and more of something
artificial intelligence | kunstig intelligens | [Artificial intelligence|Artistic intelligence|Official intelligence] can write texts and make pictures. | computers doing things that normally need a human mind
encrypted | kryptert | The messages are [encrypted|empty|enormous], so nobody else can read them. | written in a secret code
reliable | pålitelig | Is this website [reliable|remarkable|responsible]? Who made it? | something you can trust
subscribe | å abonnere | If you [subscribe|describe|prescribe], you pay every month. | to follow something or pay for it regularly`, `
Things you can touch | keyboard, screen, headset, charger, cable, mouse, laptop
Things you do | download, delete, charge, share, search, upload
Danger online | scam, virus, data breach, identity theft, fake profile
Adjectives | wireless, reliable, encrypted, addictive, digital`, av(TEKTIPS));

/* ---------- Ordbygging ---------- */
const ORDB = bank(`The map was very [unclear|disclear|inclear], so we got lost. | un | (clear, the opposite)
Be [careful|carefull|careness]! The stairs are wet. | ful | (care)
Thank you for your [kindness|kindly|kindment]. | ness | (kind)
That's [impossible|unpossible|dispossible]! Nobody can jump that high. | im | (possible, the opposite)
She [disagrees|unagrees|misagrees] with everything I say. | dis | (agrees, the opposite)
My uncle is a [farmer|farmist|farming] and has forty cows. | er | (farm)
I had to [rewrite|unwrite|diswrite] the whole text because I lost the file. | re | (write)
It was [careless|careful|uncareful] of him to leave the door open. | less | (care)
He spoke so [quietly|quiet|quietness] that nobody heard him. | ly | (quiet)
The chair is old, but it is still [comfortable|comforting|comforty]. | able | (comfort)
We watched a video with a clear [explanation|explainment|explaination] of the rules. | tion | (explain)
There is a big [difference|differentness|differention] between the two answers. | ence | (different)
The film was so [boring|bored|boredom] that I fell asleep. | ing | (bore)
I was so [bored|boring|boredom] that I fell asleep. | ed | (bore)
We had a long [discussion|discussment|discussing] about the rules. | tion | (discuss)
Sorry, I [misunderstood|disunderstood|ununderstood] the question. | mis | (understood, wrongly)
The [government|governation|governness] has to answer the question. | ment | (govern)
You need [permission|permitment|permitness] to park here. | tion | (permit)
It's [illegal|unlegal|dislegal] to drive that fast. | il | (legal, the opposite)
His [disappearance|disappearment|disappearation] is still a mystery. | ance | (disappear)
The new road will [shorten|shortise|enshort] the journey by an hour. | en | (short)
This knife is [useless|useful|unuse]. It can't even cut butter. | less | (use)
The bus was [overcrowded|undercrowded|miscrowded]. There was no room for us. | over | (crowded, too much)
She is a famous [scientist|sciencer|scientian] who studies the brain. | ist | (science)
The witness gave an [honest|honestly|honesty] answer. | adj | (honesty)
We need a [solution|solvement|solving] to this problem before Monday. | tion | (solve)
It was an [irregular|unregular|disregular] verb, so I had to look it up. | il | (regular, the opposite)
Swimming alone at night is [dangerous|dangerful|dangery]. | ous | (danger)
Her [popularity|popularness|popularment] grew after the concert. | ity | (popular)
The plan was a complete [failure|failment|failness]. | ure | (fail)
We must [strengthen|strongen|strongise] the bridge before winter. | en | (strength)
The two brothers are [remarkably|remarkable|remark] similar. | ly | (remarkable)`, {
  un: "<un-> foran et adjektiv snur betydningen: <clear> → <unclear>.", im: "Foran p, m og b brukes ofte <im->: <possible> → <impossible>.", il: "Foran l brukes ofte <il-> og foran r <ir->: <illegal, irregular>.", dis: "<dis-> snur mange verb: <agree> → <disagree>.", mis: "<mis-> betyr at noe blir gjort feil: <misunderstand> = misforstå.", re: "<re-> betyr «en gang til»: <rewrite> = skrive på nytt.", over: "<over-> betyr «for mye»: <overcrowded> = overfull.",
  ful: "<-ful> betyr «full av», og skrives alltid med én l: <careful>.", less: "<-less> betyr «uten»: <careless> = uforsiktig, <useless> = ubrukelig.", ness: "<-ness> gjør et adjektiv til et substantiv: <kind> → <kindness>.", er: "<-er> lager ord for den som gjør noe: <farm> → <farmer>.", ist: "<-ist> lager ofte ord for en som arbeider med et fag: <scientist, artist>.", ly: "Ord som sier hvordan eller hvor mye, er adverb og får <-ly>.", able: "<-able> betyr ofte «som kan»: <comfortable, readable>.", tion: "<-tion> og <-sion> gjør verb til substantiv, og stammen kan endre seg: <explain> → <explanation>, <solve> → <solution>.", ence: "<different> → <difference>: <-ent> blir <-ence>.", ance: "<-ance> gjør verb til substantiv: <appear> → <appearance>.", ing: "<-ing> om det som skaper følelsen: <The film is boring.>", ed: "<-ed> om den som føler det: <I am bored.>", ment: "<-ment> gjør verb til substantiv: <govern> → <government>.", en: "<-en> gjør ord til verb: <short> → <shorten>, <strength> → <strengthen>.", adj: "Foran et substantiv trenger vi et adjektiv: <an honest answer>.", ous: "<-ous> lager adjektiv: <danger> → <dangerous>.", ity: "<-ity> lager substantiv av adjektiv: <popular> → <popularity>.", ure: "<fail> → <failure>. Noen få verb får <-ure>." }, "Hva slags ord trenger setningen: en ting, en handling eller en beskrivelse?");
const LAGORD = ["Lag riktig ord av det som står i parentesen.", ""];
const AFF = PAR(parbank(`un- (unhappy) = not || <unhappy> = ikke glad.
re- (rebuild) = again || <rebuild> = bygge opp igjen.
mis- (misspell) = wrongly || <misspell> = stave feil.
over- (oversleep) = too much || <oversleep> = forsove seg.
under- (underpaid) = too little || <underpaid> = underbetalt.
pre- (prehistoric) = before || <prehistoric> = forhistorisk.
-ful (painful) = full of || <painful> = smertefull.
-less (homeless) = without || <homeless> = hjemløs.
-er (builder) = a person who does something || <builder> = byggmester, bygningsarbeider.
-able (washable) = can be done || <washable> = kan vaskes.
-ness (darkness) = makes a noun from an adjective || <dark> → <darkness> (mørke).
-ly (slowly) = makes an adverb || <slow> → <slowly>.
multi- (multicultural) = many || <multicultural> = flerkulturell.
anti- (antivirus) = against || <antivirus> = mot virus.
inter- (international) = between || <international> = mellom land.
-ish (greenish) = a little, or like || <greenish> = grønnlig.`), { par: ["Koble forstavelsen eller endelsen til det den betyr.", ""], a: ["Hva legger man til for å få denne betydningen?", ""], b: ["Hva betyr denne delen av ordet?", ""] }, "Tenk på hva ordet i parentesen betyr.");
const AFFG = GR(gruppebank(`Nouns | happiness ; movement ; friendship ; decision ; freedom ; honesty ; appearance ; childhood || Vanlige endelser: <-ness, -ment, -ship, -sion, -dom, -ty, -ance, -hood>.
Adjectives | hopeful ; careless ; famous ; readable ; childish ; sunny ; electric ; creative || Vanlige endelser: <-ful, -less, -ous, -able, -ish, -y, -ic, -ive>.
Verbs | shorten ; organise ; rebuild ; widen ; simplify ; realise ; misjudge ; purify || Vanlige endelser: <-en, -ise, -ify>. Forstavelser som <re-> og <mis-> brukes også.
Adverbs | quickly ; happily ; carefully ; honestly ; suddenly ; probably ; easily ; politely || De fleste adverb slutter på <-ly>.`), { sorter: ["Sorter ordene etter ordklasse. Se på endelsen.", ""], hvilke: ["Hvilke av ordene hører til gruppen «#»?", ""] }, "Se på slutten av ordet: <-ness, -ful, -ise> og <-ly> røper ordklassen.");
ferd({ id: "e8-ordbygging", kap: "Ord og uttrykk", navn: "Word building", ikon: "un-", om: "Lag nye ord med forstavelser og endelser.",
  forklar: () => [
    { t: "Mange lange ord er bygget av små deler. Kjenner du delene, forstår du ord du aldri har sett før.", f: setn([["un", "rod", "ikke"], ["break", "bla", "knuse"], ["able", "gronn", "som kan"]], { p: .8 }) },
    { t: "**Forstavelsen** står først og endrer betydningen.", f: tab([["Del", "Betyr", "Eksempel"], ["<un-, dis-, im->", "ikke, motsatt", "<unhappy, dislike, impossible>"], ["<re->", "en gang til", "<rewrite>"], ["<mis->", "feil", "<misunderstand>"], ["<over->", "for mye", "<overslept>"]]) },
    { t: "**Endelsen** står sist og bestemmer ofte ordklassen. Den må passe til plassen i setningen.", f: linjer([["She has a", ["kind", "bla", "adjektiv"], "heart."], ["Thank you for your", ["kindness", "gronn", "substantiv"], "."], ["He smiled", ["kindly", "oransje", "adverb"], "."]]) },
    { t: "Skrivefeller: <-ful> har én l, y blir i, og en stum e forsvinner ofte.", f: feilrett([["beautifull", "beautiful"], ["happyness", "happiness"], ["useing, driveing", "using, driving"]]) }
  ], oppgave: grader([[B.fyll(ORDB), AFF.par(3), AFF.b, AFFG.sorter(2, 2)], [B.fyll(ORDB), AFF.par(4), AFF.a, AFFG.sorter(2), B.velg(ORDB)], [B.fyll(ORDB), B.skriv(ORDB, LAGORD), AFFG.sorter(3, 2), AFFG.hvilke, B.finn(ORDB)], [B.skriv(ORDB, LAGORD), B.finn(ORDB), AFFG.hvilke, B.flere(ORDB), AFF.par(5)], [B.skriv(ORDB, LAGORD), B.rett(ORDB), B.skriv(ORDB, LAGORD), AFFG.sorter(4, 2), B.flere(ORDB)]]) });

/* ---------- Falske venner ----------  engelsk | betyr | den falske vennen | det norske ordet på engelsk | setning */
const VENN = L(`chef | kokk | sjef | boss | My uncle is a [chef|boss|chief], and he cooks for two hundred people every day.
sky | himmel | sky | cloud | There wasn't a single cloud in the [sky|ski|shy].
gift | gave | gift (noe giftig) | poison | I got a lovely [gift|poison|married] for my birthday.
barn | låve | barn | child | The horses sleep in the [barn|child|born].
time | tid | time (60 minutter) | hour | We have plenty of [time|hour|lesson] before the train leaves.
ape | menneskeape | apekatt | monkey | A gorilla is an [ape|monkey|abe].
rent | leie | ren | clean | We pay the [rent|clean|rain] for our flat every month.
story | fortelling | historie (faget) | history | Grandpa told us a [story|history|storey] about a lost dog.
slim | slank | slim | slime | He is tall and [slim|slime|slimy].
handle | håndtere | handle (i butikken) | shop | Can you [handle|shop|trade] this problem on your own?
offer | tilbud | offer (en som rammes) | victim | They made me an [offer|victim|sacrifice] I could not refuse.
fabric | stoff (tekstil) | fabrikk | factory | This dress is made of a soft [fabric|factory|fabrication].
novel | roman | novelle | short story | I'm reading a [novel|short story|novelist] of 400 pages.
eventually | til slutt | eventuelt | possibly | We waited for two hours, and [eventually|possibly|evenly] the bus came.
actually | faktisk | aktuelt | current | You think I'm fifteen, but I'm [actually|actual|current] fourteen.
brave | modig | snill og lydig | well-behaved | It was [brave|well-behaved|break] of her to jump into the cold water and save the dog.
recipe | oppskrift | resept | prescription | Do you have a [recipe|prescription|receipt] for apple cake?
mean | bety | mene | think | What does this word [mean|think|opinion]?
delicate | skjør | delikat (god mat) | delicious | Be careful with the vase. It's very [delicate|delicious|dedicated].
motion | bevegelse | mosjon | exercise | The [motion|exercise|emotion] of the boat made me feel sick.
pest | skadedyr | pest | plague | The potato beetle is a [pest|plague|past] that eats the plants.
sensible | fornuftig | sensibel (følsom) | sensitive | It was [sensible|sensitive|sensational] of you to bring a raincoat.
sympathetic | medfølende | sympatisk | likeable | When I lost my cat, she was very [sympathetic|likeable|sympathy] and listened to me.
overtake | å kjøre forbi | å overta | take over | Never [overtake|take over|overtime] another car on a bend.
blank | uten skrift | blank (skinnende) | shiny | Leave this page [blank|shiny|blanket]. Don't write anything on it.
physician | lege | fysiker | physicist | A [physician|physicist|physics] examines patients.
announce | å kunngjøre | å annonsere | advertise | They will [announce|advertise|denounce] the winner on stage tonight.
genial | vennlig og hyggelig | genial | brilliant | He was a [genial|general|genius] man who smiled at everybody.
self-conscious | sjenert | selvbevisst | self-confident | I felt [self-conscious|self-confident|self-service] about my new haircut and hid under a cap.
control | å styre | å kontrollere (sjekke) | check | You can [control|check|count] the robot with this joystick.`).map(x => { const [en, no, falsk, ekte, s] = del(x); return { en, no, falsk, ekte, s }; });
const fvLos = x => [{ t: `<${x.en}> betyr **${x.no}**.` }, { t: `Det norske ordet «${x.falsk.replace(/ \(.*/, "")}» er <${x.ekte}> på engelsk.` }];
const FV8 = {
  betyr: (r, n) => { const x = r.av(vindu(VENN, n)); return V(`Hva betyr <${x.en}>?`, x.no, [x.falsk, ...andre(r, vindu(VENN, n).map(y => y.no), x.no, 2)], fvLos(x), { hint: "Ordet ligner på et norsk ord, men det er en felle.", hvis: { [x.falsk]: `Det er den falske vennen. «${x.falsk.replace(/ \(.*/, "")}» er <${x.ekte}> på engelsk.` } }); },
  til: (r, n) => { const x = r.av(vindu(VENN, n)); return V(`Hva er «${x.falsk}» på engelsk?`, x.ekte, [x.en, ...andre(r, vindu(VENN, n).map(y => y.ekte), [x.ekte, x.en], 2)], fvLos(x), { ...EN, hint: `<${x.en}> betyr noe annet enn du kanskje tror.` }); },
  setning: (r, n) => { const x = r.av(vindu(VENN, n)); return FY("Hvilket ord passer i setningen?", x.s, fvLos(x), { hint: `Du trenger ordet for «${x.no}».` }); },
  par: k => (r, n) => { const l = r.trekk(vindu(VENN, n), k); return PA("Koble ordet til det det virkelig betyr.", l.map(x => [x.en, x.no]), l.map(x => ({ t: `<${x.en}> betyr **${x.no}**, ikke «${x.falsk.replace(/ \(.*/, "")}».` })), { ...EN, hint: "Ikke stol på at ordet betyr det samme som på norsk." }); },
  parN: k => (r, n) => { const l = []; r.bland(vindu(VENN, n)).forEach(x => { if (l.length < k && !l.some(y => y.ekte === x.ekte)) l.push(x); }); return PA("Hva heter ordene på engelsk?", l.map(x => [x.falsk, x.ekte]), l.map(x => ({ t: `**${x.falsk}** er <${x.ekte}>. <${x.en}> betyr **${x.no}**.` })), { hint: "Begynn med dem du er sikker på." }); },
  skriv: (r, n) => { const x = r.av(vindu(VENN, n)); return TE(`Skriv ordet som mangler. Det betyr «${x.no}» og begynner på **${x.en.slice(0, 2)}**.\n\n<${medFeil(x.s, "____")}>`, rett1(x.s), fvLos(x), { ...EN, hint: `Ordet har ${x.en.length} bokstaver. Det ligner på et norsk ord som betyr noe annet.` }); }
};
const VENNSPM = spm(`N En nordmann skriver: <I am going to meet my chef tomorrow.> Hva tror en engelskmann? | At personen skal møte en kokk | At personen skal møte sjefen sin | At personen skal på kurs | At personen har fri || <Chef> er en kokk. Sjefen heter <boss>.
N På et skilt står det <Room for rent>. Hva betyr det? | Rommet er til leie | Rommet er rent | Rommet er opptatt | Det er plass til flere || <Rent> er leie. «Ren» er <clean>.
B «Vi møtes klokka tre, eventuelt fire.» Hva er riktig på engelsk? | We'll meet at three, or possibly four. | We'll meet at three, eventually four. | We'll meet at three, actually four. || «Eventuelt» er <possibly> eller <or maybe>. <Eventually> betyr «til slutt».
B «Jeg mener at du har rett.» Hva er riktig på engelsk? | I think you're right. | I mean you're right. | I meaning you are right. || Når du sier hva du mener, bruker du <think>. <Mean> betyr «bety» eller «ha til hensikt».
N <This plant is delicate.> Hva sier setningen? | Planten er skjør | Planten smaker godt | Planten er vakker | Planten er giftig || <Delicate> er sart eller skjør. God mat er <delicious>.
B Hvilke to ord er **ikke** falske venner, men betyr det samme på norsk? | hand and finger | gift and chef | sky and rent || <Hand> og <finger> har samme betydning og nesten samme uttale på begge språk.
B «Er det en time igjen?» Hva er riktig på engelsk? | Is there an hour left? | Is there a time left? | Is it one time left? || «En time» er <an hour>. <Time> er «tid».
N Hvorfor finnes det så mange like ord på engelsk og norsk? | Språkene er i slekt, og de har lånt ord av hverandre | Alle språk har de samme ordene | Noen bestemte det i et møte | Engelsk er laget av norsk || Begge er germanske språk. Vikingene tok med seg ord som <egg, knife, window> og <sky> til England.
B Hvilken setning er riktig hvis du vil si at noe skjedde til slutt? | Eventually, we found the key. | Possibly, we found the key. | At the last, we found the key. || <Eventually> betyr «til slutt», ofte etter lang tid.
B «Hun er en sympatisk lærer.» Hva passer best? | She is a likeable teacher. | She is a sympathetic teacher. | She is a sympathy teacher. || En <sympathetic> person viser medfølelse når noen har det vondt. En vi liker, er <likeable> eller <nice>.`);
ferd({ id: "e8-falske", kap: "Ord og uttrykk", navn: "False friends", ikon: "≠", om: "Engelske ord som lurer norske elever.",
  forklar: () => [
    { t: "Norsk og engelsk er i slekt. Derfor er mange ord nesten like: <hand, winter, sister>. Det hjelper deg hver dag.", f: spalter([["Norsk", "bla", ["hus", "vann", "drikke"]], ["English", "gronn", ["<house>", "<water>", "<drink>"]]]) },
    { t: "Noen ord **ser** like ut, men betyr noe annet. De kalles **falske venner**.", f: linjer([[["chef", "bla", "kokk"], "≠", ["boss", "oransje", "sjef"]], [["gift", "bla", "gave"], "≠", ["poison", "oransje", "gift"]]]) },
    { t: "Hvorfor blir det slik? Ordene har ofte samme opphav, men betydningen har gått hver sin vei. <Novel> og «novelle» kommer begge fra et ord for noe nytt.", f: linjer([[["novel", "bla", "roman"], "≠", ["short story", "oransje", "novelle"]]]) },
    { t: "Slik oppdager du dem: Passer ordet ikke helt i setningen? Da kan det være en falsk venn. Slå det opp.", f: feilrett([["I mean that school should start later.", "I think that school should start later."], ["I will eventually call you if I have time.", "I might call you if I have time."]]) }
  ], oppgave: grader([[FV8.betyr, FV8.setning, FV8.par(3)], [FV8.betyr, FV8.til, FV8.setning, FV8.par(4)], [FV8.til, FV8.setning, FV8.par(4), FV8.parN(3), av(VENNSPM)], [FV8.til, FV8.skriv, FV8.parN(4), av(VENNSPM), FV8.betyr], [FV8.skriv, FV8.parN(5), av(VENNSPM), FV8.til, FV8.skriv]]),
  rask: (r, n) => { const x = r.av(vindu(VENN, n)); return { q: `<${x.en}>`, svar: x.no, feil: [x.falsk, ...andre(r, VENN.map(y => y.no), x.no, 2)] }; } });

/* ---------- Ordbok og digitale hjelpemidler ----------  ord | (klasse) forklaring :: setning | … */
const OPPSLAG = L(`light | (n) brightness from the sun or a lamp :: Turn on the light, please. | (adj) not heavy :: My bag is very light. | (v) to make something start to burn :: Can you light the candles?
match | (n) a game between two teams :: We won the match. | (n) a small stick used to make fire :: I need a match for the candle. | (v) to look good together :: Your socks don't match.
watch | (n) a small clock on your wrist :: My watch has stopped. | (v) to look at something for a while :: We watch the news every night.
park | (n) a green area in a town :: The children play in the park. | (v) to leave a car somewhere :: You can't park here.
ring | (n) a piece of jewellery :: She has a silver ring. | (v) to make a sound like a bell :: Did the phone ring?
present | (n) a gift :: This is a present for you. | (n) the time now :: Forget the past and think about the present. | (v) to show something to a group :: We have to present our project tomorrow.
kind | (adj) friendly and helpful :: It was kind of you to wait. | (n) type or sort :: What kind of music do you like?
right | (adj) correct :: That's the right answer. | (n) the opposite of left :: Turn to the right. | (n) something the law lets you do :: Everybody has the right to go to school.
spring | (n) the season after winter :: The flowers come in spring. | (v) to jump suddenly :: Cats can spring over high fences. | (n) a place where water comes up from the ground :: We drank from a mountain spring.
letter | (n) a sign in the alphabet :: The word "cat" has three letters. | (n) a message on paper :: I got a letter from my penfriend.
fair | (adj) treating everybody in the same way :: That's not fair! | (adj) light in colour :: He has fair hair. | (n) an event with rides and games :: We went to the fair on Saturday.
bank | (n) a place that keeps money :: I opened an account at the bank. | (n) the side of a river :: They sat on the bank with their feet in the water.
point | (v) to show with your finger :: It's rude to point at people. | (n) a mark in a game :: Our team got one more point. | (n) the main idea :: I don't see the point of this rule.
save | (v) to rescue from danger :: The dog saved the boy from the river. | (v) to keep money instead of spending it :: I want to save for a new bike. | (v) to store a file :: Remember to save your document.
draw | (v) to make a picture with a pencil :: I like to draw horses. | (n) a result where nobody wins :: The match ended in a draw. | (v) to pull :: Please draw the curtains.
run | (v) to move fast on foot :: I run to school. | (v) to be in charge of :: My parents run a small hotel. | (v) to flow :: The river runs through the town.
bear | (n) a large wild animal :: A bear was looking for berries. | (v) to accept something unpleasant :: I can't bear that noise.
fine | (adj) well, or good enough :: Don't worry, I'm fine. | (n) money you pay as a punishment :: He got a fine for driving too fast.
case | (n) a box or bag for keeping something in :: Put your glasses in the case. | (n) something the police work on :: The police have solved the case. | (n) a situation :: In that case, I'll stay at home.
sentence | (n) a group of words with a verb :: Start every sentence with a capital letter. | (n) a punishment given by a court :: He got a sentence of two years.
trunk | (n) the main part of a tree :: The trunk of the oak was hollow. | (n) an elephant's long nose :: The elephant lifted the log with its trunk. | (n, AmE) the space for bags in a car :: Put the bags in the trunk of the car.
charge | (v) to fill with electricity :: I have to charge my phone. | (v) to ask for money :: They charge ten pounds for a ticket. | (n) responsibility :: Who is in charge here?`).map(x => { const [ord, ...b] = del(x); return { ord, b: b.map(y => { const [d, s] = del(y, "::"); return { d, s }; }) }; });
const oppslag = x => arket(x.b.map((b, i) => `**${i + 1}** <${b.d}>`).join("\n"), { tittel: `{en:${x.ord}}` }), nr = i => ["1", "2", "3"][i], KL = { n: "substantiv (noun)", v: "verb (verb)", adj: "adjektiv (adjective)" };
const ORDBOK = {
  tyd: (r, n) => { const x = r.av(vindu(OPPSLAG, n)), i = r.hel(0, x.b.length - 1); return V(`Hvilken betydning har **${x.ord}** her?\n\n<${x.b[i].s}>`, `${nr(i)}`, x.b.map((_, j) => nr(j)).filter((_, j) => j !== i), [{ t: `Betydning ${i + 1}: <${x.b[i].d.replace(/^\([^)]*\) /, "")}>` }, { t: "Prøv å sette forklaringen inn i setningen i stedet for ordet. Da merker du om den passer." }], { valg: x.b.map((_, j) => nr(j)), fig: oppslag(x), hint: "Sett forklaringene inn i setningen, én etter én." }); },
  setn: (r, n) => { const x = r.av(vindu(OPPSLAG, n)), i = r.hel(0, x.b.length - 1); return V(`I hvilken setning har **${x.ord}** betydning nummer ${i + 1}?`, x.b[i].s, x.b.filter((_, j) => j !== i).map(b => b.s), `<${x.b[i].s}> Her betyr <${x.ord}>: <${x.b[i].d.replace(/^\([^)]*\) /, "")}>.`, { ...EN, fig: oppslag(x), hint: `Les betydning ${i + 1} en gang til før du leser setningene.` }); },
  klasse: (r, n) => { const x = r.av(vindu(OPPSLAG, n)), b = r.av(x.b), k = /^\((\w+)/.exec(b.d)[1]; return V(`Hvilken ordklasse er **${x.ord}** her?\n\n<${b.s}>`, KL[k], Object.values(KL).filter(y => y !== KL[k]), [{ t: `<${b.d.replace(/^\([^)]*\) /, "")}>: Det er et ${KL[k]}.` }, { t: "Etter <a, the, my> kommer ofte et substantiv. Etter <I, you, to, can> kommer ofte et verb. Et adjektiv beskriver noe." }], { hint: "Se på ordet foran. Er det <a>/<the>, <to>/<can> eller <very>?" }); },
  par: (r, n) => { const x = r.av(vindu(OPPSLAG, n)); return PA(`**${x.ord}** har flere betydninger. Koble hver setning til riktig betydning.`, x.b.map(b => [b.s, b.d.replace(/^\([^)]*\) /, "")]), x.b.map(b => ({ t: `<${b.s}> → <${b.d.replace(/^\([^)]*\) /, "")}>` })), { ...EN, hint: "Begynn med den du er sikker på." }); }
};
const FORK = PAR(parbank(`n = noun, the word for a thing, a person or an idea || Substantiv på norsk.
v = verb, the word for what someone does || Verb på norsk.
adj = adjective, a word that describes a noun || Adjektiv på norsk.
adv = adverb, a word that tells us how, when or where || Adverb på norsk.
pl = plural, more than one || Flertall på norsk.
sing = singular, only one || Entall på norsk.
prep = preposition, a word such as in, on or under || Preposisjon på norsk.
BrE = used in British English || <Br> er kort for <British>.
AmE = used in American English || <Am> er kort for <American>.
sb = somebody || Brukes for å vise mønsteret: <help sb with sth>.
sth = something || Brukes for å vise mønsteret: <look at sth>.
informal = used with friends, not in formal texts || Uformelt.`), { par: ["Hva betyr forkortelsene i ordboka?", ""], a: ["Hvilken forkortelse i ordboka betyr dette?", ""], b: ["Hva betyr denne forkortelsen i en ordbok?", ""] });
const SLAA = spm(`N Du leser <The children were hiding.> Hvilket ord slår du opp? | hide | hiding | hid | hidding || I ordboka står verbet i grunnformen. <Hiding> uten <-ing> er <hide>.
N Du finner ikke <mice> i ordboka. Hva bør du slå opp? | mouse | mices | mic | micing || <Mice> er flertall av <mouse>. Ordboka bruker entallsformen.
N Hvorfor holder det ikke å ta den første oversettelsen i ordboka? | Ordet kan ha flere betydninger | Den første er alltid feil | Den første er alltid gammel | Den første er bare for voksne || Les alle betydningene, og velg den som passer i setningen din.
B Du oversetter «Jeg gleder meg til ferien» ord for ord og får <I please myself to the holiday>. Hva er riktig? | I'm looking forward to the holiday. | I glad me to the holiday. | I'm happy myself for the holiday. || Slå opp hele uttrykket «glede seg til», ikke hvert ord for seg.
f Hva er lurt når du bruker et oversettelsesprogram? | Check that it makes sense ; Look up words you are unsure of ; Write short, clear sentences | Trust it blindly ; Translate the same text ten times || Programmet gjetter ut fra andre tekster. Du må selv sjekke at det blir riktig.
r Hvilken rekkefølge har ordene i ordboka? | plan / plane / planet / plant || Se på den første bokstaven som er ulik. <Plan> er kortest og kommer først, og så følger e før t.
r Hvilken rekkefølge har ordene i ordboka? | thin / thing / think / third / thirst || Alle begynner på <thi>. Så kommer n før r, og blant dem med n ser vi på neste bokstav.
N I ordboka står det <depend on sth>. Hva forteller det deg? | At verbet brukes med <on> | At ordet er gammelt | At ordet er vanskelig | At du kan bruke hvilken preposisjon du vil || Ordboka viser mønsteret. Lær <depend on> som én enhet.
N En enkel stavekontroll reagerer ikke på <I went their yesterday.> Hvorfor? | <Their> er et ekte ord, men feil ord her | Setningen er riktig | Stavekontrollen er slått av | <Went> er feil || En enkel stavekontroll ser bare etter ord som ikke finnes. Her skulle det stått <there>. Noen programmer oppdager det, men ikke alle.
N Du vil vite hvordan <thorough> uttales. Hva er raskest? | Trykke på høyttaleren i en nettordbok | Gjette ut fra bokstavene | Slå opp ordet i en norsk ordbok | Spørre hva ordet betyr || De fleste nettordbøker har lyd. Engelsk skrivemåte sier ofte lite om uttalen.
B Du skal skrive «en sterk vind» og finner <strong, powerful, heavy>. Hvor kan du se hva som er vanligst sammen med <wind>? | in the example sentences | in the alphabet | on the cover || Eksempelsetningene viser hvilke ord som brukes sammen: <a strong wind>, men <heavy rain>.
N Programmet oversetter «Det er midt på treet» til <It is in the middle of the tree>. Hva gikk galt? | Et fast uttrykk ble oversatt ord for ord | Et ord er stavet feil | Setningen mangler verb | Det var riktig || Faste uttrykk må oversettes med mening. Her passer <It's so-so> eller <It's average>.`);
ferd({ id: "e8-ordbok", kap: "Ord og uttrykk", navn: "Using a dictionary", ikon: "A–Z", om: "Finn riktig betydning, og bruk hjelpemidler med hodet.",
  forklar: () => [
    { t: "Ett engelsk ord kan ha mange betydninger. Ordboka nummererer dem.", f: arket("**1** <(n) brightness from the sun or a lamp>\n**2** <(adj) not heavy>\n**3** <(v) to make something start to burn>", { tittel: "{en:light}" }) },
    { t: "Finn ordklassen først. Da kan du ofte stryke de andre betydningene med en gang.", f: linjer([["Turn on the", ["light", "bla", "n, betydning 1"], "."], ["This bag is", ["light", "gronn", "adj, betydning 2"], "."], ["Can you", ["light", "oransje", "v, betydning 3"], "the candle?"]]) },
    { t: "Ordboka har **grunnformen**. Ta bort bøyningen før du slår opp.", f: linjer([[["running", "graa"], "→", ["run", "gronn"]], [["mice", "graa"], "→", ["mouse", "gronn"]], [["better", "graa"], "→", ["good", "gronn"]]]) },
    { t: "Oversettelsesprogrammer er nyttige, men de kan ta et uttrykk ord for ord. Sjekk alltid at det blir en setning noen ville sagt.", f: feilrett([["It is in the middle of the tree.", "It's so-so."]]) }
  ], oppgave: grader([[ORDBOK.tyd, ORDBOK.par, FORK.par(3), FORK.b], [ORDBOK.tyd, ORDBOK.setn, FORK.par(4), FORK.a, av(SLAA)], [ORDBOK.tyd, ORDBOK.klasse, ORDBOK.setn, av(SLAA)], [ORDBOK.setn, ORDBOK.klasse, ORDBOK.par, av(SLAA), FORK.par(5)], [ORDBOK.setn, ORDBOK.klasse, ORDBOK.par, av(SLAA)]]) });

/* ============================================================ VERB OG TID ============================================================ */
const PRES = bank(`My sister [plays|play|playing] handball every Tuesday. | s | (play)
Look! The dog [is chasing|chases|chase] its own tail. | ing | (chase)
We usually [eat|eats|are eating] dinner at five. | vane | (eat)
Water [boils|boil|boiling] at 100 degrees. | fakta | (boil)
Be quiet, please. The baby [is sleeping|sleeps|sleep]. | ing | (sleep)
Does your brother [like|likes|liking] fish? | does | (like)
I [don't know|am not knowing|knows not] the answer. | tilstand | (know, not)
He [doesn't eat|don't eat|doesn't eats] meat. | does | (eat, not)
Why [are you wearing|do you wear|you are wearing] a coat? It's boiling in here! | ingq
She [goes|go|gos] to bed at ten on school nights. | es | (go)
Listen! Somebody [is knocking|knocks|knock] on the door. | ing | (knock)
My parents [work|works|are works] in the same office. | flertall | (work)
[Do you want|Are you wanting|Want you] some more soup? | tilstand
The shop [opens|open|is open up] at nine every morning. | s | (open)
What [are you doing|do you do|you do] at the moment? | ingq
This soup [tastes|is tasting|taste] wonderful. | tilstand | (taste)
He [is having|has|have] a shower right now, so he can't come to the phone. | ing | (have) = 's having
I [believe|am believing|believes] you. | tilstand | (believe)
More and more people [are learning|learns|is learning] to code these days. | ing | (learn) = learn
How often [do you train|does you train|you train]? | vaneq
The Earth [moves|move|moving] around the Sun. | fakta | (move)
Sorry, I can't talk now. I [am cooking|cook|cooks] dinner. | ing | (cook) = 'm cooking
The jacket [belongs|is belonging|belong] to my cousin. | tilstand | (belong)
My grandfather never [complains|complain|is complain]. | s | (complain)
She [is staying|stays|stay] with her aunt this week while the flat is being painted. | midl | (stay)
What time [does the train leave|leaves the train|is the train leave]? | rute
I [am reading|read|reads] a really good book at the moment. | ing | (read) = 'm reading
He always [forgets|forget|is forget] his keys. | s | (forget)
[Do you understand|Are you understanding|Understand you] what she means? | tilstand
The number of electric cars [is growing|grows up|are growing] quickly right now. | ing | (grow)
This bag [weighs|is weighing|weigh] far too much. | tilstand | (weigh)
Our coach [thinks|think|thinking] that we can win. | tilstand | (think)
The bus normally [comes|is coming|come] on time, but today it is late. | vane | (come)
Why [does she look|is looks|looks she] so tired today? | does
They [are not speaking|do not speaking|not speaks] to each other at the moment. | ing | (speak, not) = aren't speaking
I [see|am seeing|sees] what you mean, but I don't agree. | tilstand | (see)`, {
  s: "<He, she, it> får **-s** på verbet i presens.", es: "Etter o, ch, sh, s og x legger vi til <-es>: <goes, watches, washes>.", ing: "Det skjer akkurat nå eller i denne perioden: <am/is/are> + <-ing>.", vane: "Det gjentar seg eller er vanlig, så vi bruker enkel presens. Se etter <usually, always, every day>.", fakta: "Noe som alltid er sant, står i enkel presens.", does: "I spørsmål og nekting tar <do/does> bøyningen, og hovedverbet står i grunnform: <Does he like …?>", tilstand: "Verb for det man vet, liker, eier, mener eller sanser, brukes vanligvis ikke i <-ing>: <know, want, believe, belong, taste>.", ingq: "Spørsmålet gjelder akkurat nå: <am/is/are> + person + <-ing>.", flertall: "<They> og flere personer: Verbet har ingen <-s>.", vaneq: "<How often> spør om en vane: <do> + person + grunnform.", midl: "Det gjelder bare en kort periode, så vi bruker <-ing>.", rute: "Rutetider står i enkel presens: <What time does the train leave?>" }, "Skjer det akkurat nå, eller er det en vane, et faktum eller noe man mener?");
const TIDSUTTRYKK = (g, sp) => GR(gruppebank(g), sp, "Prøv uttrykket i en setning.");
const PRESG = TIDSUTTRYKK(`She works … | every day ; usually ; on Mondays ; twice a week ; never ; most of the time ; once a month ; as a rule || Uttrykk for vaner går med enkel presens.
She is working … | right now ; at the moment ; as we speak ; at this very moment ; right this minute ; while we are talking || Uttrykk for det som pågår, går med <-ing>.`, { sorter: ["Hvilken form går tidsuttrykkene best sammen med?", ""], hvilke: ["Hvilke uttrykk passer best sammen med «#»?", ""] });
const STAT = GR(gruppebank(`Brukes sjelden i -ing | know ; want ; believe ; belong ; need ; understand ; own ; prefer || Dette er tilstander, ikke handlinger.
Brukes ofte i -ing | run ; write ; cook ; shout ; build ; dance ; carry ; repair || Dette er handlinger man kan holde på med.`), { sorter: ["Sorter verbene: tilstand eller handling?", ""], hvilke: ["Hvilke verb hører til gruppen «#»?", ""] }, "Kan man «holde på med» det akkurat nå?");
ferd({ id: "e8-presens", kap: "Verb og tid", navn: "Now or always?", ikon: "-ing", om: "Velg mellom «she plays» og «she is playing».",
  forklar: () => [
    { t: "Norsk har én presens: «Hun spiller». Engelsk har **to**, og de betyr ikke det samme.", f: linjer([["She", ["plays", "bla", "pleier å"], "the guitar."], ["She", ["is playing", "oransje", "akkurat nå"], "the guitar."]]) },
    { t: "Enkel presens er for vaner og ting som alltid er sant. <-ing> er for det som er i gang.", f: spalter([["Enkel presens", "bla", ["<every day>", "<usually>", "<Water boils at 100 °C.>"]], ["be + -ing", "oransje", ["<right now>", "<at the moment>", "<Look! It's raining.>"]]]) },
    { t: "Noen verb beskriver en **tilstand**, ikke en handling. De brukes vanligvis ikke i <-ing>.", f: feilrett([["I am knowing the answer.", "I know the answer."], ["He is wanting a dog.", "He wants a dog."]]) },
    { t: "Husk <-s> i tredje person: <he, she, it>. I spørsmål og nekting flytter s-en til <does>.", f: linjer([["He", ["likes", "gronn"], "fish."], [["Does", "gronn"], "he", ["like", "bla"], "fish?"], ["He", ["doesn't", "gronn"], ["like", "bla"], "fish."]]) }
  ], oppgave: grader([[B.fyll(PRES), B.velg(PRES), PRESG.sorter(2), PRESG.hvilke], [B.fyll(PRES), B.finn(PRES), B.fylle(PRES), STAT.sorter(2), B.velg(PRES)], [B.fylle(PRES), B.skriv(PRES), B.finn(PRES), STAT.hvilke, B.velg(PRES)], [B.skriv(PRES), B.flere(PRES), B.rett(PRES), B.fylle(PRES, 3)], [B.skriv(PRES), B.rett(PRES), B.flere(PRES), B.rett(PRES)]]) });

const PRET = bank(`We [went|goed|go] to Bergen last summer. | ureg | (go)
She [bought|buyed|buy] a new phone yesterday. | ureg | (buy)
I [was watching|watched|watch] a film when the lights went out. | pagikk | (watch)
Did you [see|saw|seen] the match on Sunday? | did | (see)
He [didn't come|didn't came|not came] to the party. | did | (come, not)
They [were playing|was playing|were play] cards when we arrived. | pagikk | (play)
Yesterday I [broke|breaked|broken] a glass. | ureg | (break)
While I was cycling home, it [started|was starting|start] to rain. | avbrudd | (start)
We [stopped|stoped|were stop] at a petrol station for some food. | dobbel | (stop)
What [were you doing|did you doing|you were doing] at eight o'clock last night? | pagikkq
My grandmother [taught|teached|teach] me how to knit. | ureg | (teach)
The phone [rang|ringed|rung] three times, but nobody answered. | ureg | (ring)
She [cut|cutted|cuts] her finger while she was making a salad. | ureg | (cut)
I [felt|feeled|fell] sorry for him when he lost. | ureg | (feel)
They [didn't have|hadn't have|didn't had] any money left. | did | (have, not)
It [was snowing|snowed|were snowing] when I woke up, and it didn't stop until noon. | pagikk | (snow)
He [fell|felt|falled] off the ladder and hurt his back. | ureg | (fall)
Who [told|telled|did told] you that? | ureg | (tell)
She [tried|tryed|trying] to open the window, but it was stuck. | y | (try) = was trying
We [chose|choosed|chosen] the red one in the end. | ureg | (choose)
When the teacher came in, everybody [stood|standed|stand] up. | rekke | (stand)
I [hid|hided|hidden] the present under my bed. | ureg | (hide)
The thief [stole|stealed|stolen] two bikes last night. | ureg | (steal)
While Mum was cooking, Dad [was setting|were setting|was set] the table. | begge | (set) = set
How long [did it take|took it|did it took] to get there? | did
The boat [sank|sinked|sunk] in less than ten minutes. | ureg | (sink)
He [threw|throwed|thrown] the ball over the fence. | ureg | (throw)
I [was walking|walked|were walking] through the park when a dog suddenly ran after me. | pagikk | (walk)
The wind [blew|blowed|blown] the tent away. | ureg | (blow)
They [had|haved|has] no idea that we were waiting outside. | ureg | (have)
She [thought|thinked|taught] about it for a long time. | ureg | (think)
As soon as he [heard|heared|was hearing] the news, he called his sister. | rekke | (hear)
The price [rose|rised|raised] by ten per cent last year. | ureg | (rise)
We [were having|had|was having] dinner when somebody knocked on the door. | pagikk | (have)
The dog [lay|laid|lied] in the shade all afternoon. | lie | (lie) = was lying
Everybody [was talking|were talking|was talk] at the same time, so I couldn't hear a thing. | allw | (talk) = talked`, {
  ureg: "Dette er et uregelmessig verb. Fortidsformen må læres utenat.", pagikk: "Det var i gang da noe annet skjedde: <was/were> + <-ing>.", avbrudd: "Det korte som skjer, står i vanlig fortid. Det lange som var i gang, står i <-ing>.", did: "Etter <did> og <didn't> står verbet i grunnform. Fortiden ligger alt i <did>.", dobbel: "Kort vokal og én konsonant: Konsonanten dobles: <stop> → <stopped>.", pagikkq: "Spørsmål om det som var i gang: <was/were> + person + <-ing>.", y: "Konsonant + y blir <-ied>: <try> → <tried>.", rekke: "Det ene skjer rett etter det andre, så begge står i vanlig fortid.", begge: "To ting var i gang samtidig: <was/were> + <-ing> på begge.", lie: "<Lie> (ligge) blir <lay> i fortid. <Laid> er fortid av <lay> (legge).", allw: "<Everybody> tar entall: <everybody was talking>." }, "Var det i gang, eller skjedde det én gang og ble ferdig?");
const UREG = PAR(parbank(`go = went
eat = ate
come = came
take = took
write = wrote
buy = bought
think = thought
find = found
leave = left
run = ran
drink = drank
drive = drove
bring = brought
catch = caught
teach = taught
fly = flew
fight = fought
choose = chose
freeze = froze
steal = stole
shake = shook
swear = swore
seek = sought
sweep = swept
tear = tore
weave = wove`.split("\n").map(x => x + " || Uregelmessig verb: Lær formene sammen.").join("\n")), { par: ["Koble verbet til fortidsformen.", ""], a: ["Hva er grunnformen av dette verbet?", ""], b: ["Hva er fortidsformen av dette verbet?", ""] }, "Prøv verbet i en setning med <yesterday>.");
const uregSkriv = l => (r, n) => { const x = r.av(vindu(l, n, 12)); return TE(`Skriv fortidsformen av **${x.a}**.`, x.b, [{ t: `<Today: ${x.a}. Yesterday: ${x.b}.>` }, { t: `<${x.a}, ${x.b}>. Verbet er uregelmessig.` }], { ...EN, hint: `Formen begynner på **${x.b.slice(0, 1)}** og har ${x.b.length} bokstaver.` }); };
const UREGL = parbank("go = went,see = saw,eat = ate,come = came,take = took,write = wrote,buy = bought,think = thought,find = found,leave = left,run = ran,drink = drank,drive = drove,bring = brought,catch = caught,teach = taught,fly = flew,fight = fought,choose = chose,freeze = froze,steal = stole,shake = shook,wear = wore,hide = hid,feed = fed,shoot = shot,sweep = swept,seek = sought,bite = bit,tear = tore".split(",").join("\n"));
ferd({ id: "e8-fortid", kap: "Verb og tid", navn: "What happened, and what was going on?", ikon: "was", om: "Uregelmessige verb og «was doing» i fortellinger.",
  forklar: () => [
    { t: "Når du forteller, trenger du to slags fortid: det som **skjedde**, og det som **var i gang**.", f: tidslinje([[8, "I was cycling home", "bla", "over", 55], [40, "it started to rain", "rod", "under"]], { naa: 88 }) },
    { t: "Det som var i gang, er bakgrunnen: <was/were> + <-ing>. Det korte som avbryter, står i vanlig fortid.", f: linjer([["I", ["was sleeping", "bla", "i gang"], "when the phone", ["rang", "rod", "skjedde"], "."]]) },
    { t: "Mange av de vanligste verbene er uregelmessige. Noen følger mønstre, så lær dem i grupper.", f: spalter([["i → a", "bla", ["<drink – drank>", "<sing – sang>", "<swim – swam>"]], ["→ -ought", "oransje", ["<buy – bought>", "<think – thought>", "<bring – brought>"]], ["→ o", "gronn", ["<write – wrote>", "<break – broke>", "<steal – stole>"]]]) },
    { t: "Etter <did> og <didn't> står verbet i grunnform. Fortiden skal bare vises én gang.", f: feilrett([["Did you saw it?", "Did you see it?"], ["He didn't came.", "He didn't come."]]) }
  ], oppgave: grader([[B.fyll(PRET), UREG.par(4), UREG.b, B.velg(PRET)], [B.fyll(PRET), UREG.par(5), UREG.a, B.finn(PRET), uregSkriv(UREGL)], [B.fylle(PRET), B.skriv(PRET), uregSkriv(UREGL), B.finn(PRET), B.velg(PRET)], [B.skriv(PRET), B.flere(PRET), B.rett(PRET), B.fylle(PRET, 3), uregSkriv(UREGL)], [B.skriv(PRET), B.rett(PRET), B.flere(PRET), uregSkriv(UREGL), B.rett(PRET)]]),
  rask: (r, n) => { const l = vindu(UREGL, n, 14), x = r.av(l); return { q: `<${x.a}> i fortid`, svar: x.b, feil: [x.a + (/e$/.test(x.a) ? "d" : "ed"), ...andre(r, l.map(y => y.b), x.b, 2)] }; } });

const PERF = bank(`I [have lost|has lost|have lose] my keys, so I can't get in. | naa | (lose) = 've lost / lost
We [saw|have seen|seen] that film last week. | da | (see)
She [has never been|never was|has never being] to London, but she hopes to go one day. | erfaring | (be, never) = 's never been
They [moved|have moved|have move] here in 2019. | da | (move)
He [has broken|has broke|broken] his arm, so he can't play now. | part | (break) = 's broken / broke
[Have you ever eaten|Did you ever ate|Have you ever ate] snails? | erfaring
I [did|have done|done] my homework yesterday. | da | (do)
We have lived here [for|since|in] ten years. | for
We have lived here [since|for|from] 2015. | since
She [has worked|works|is working] at the hospital since August. | siden | (work) = has been working / 's worked / 's been working
When [did you buy|have you bought|did you bought] that jacket? | naar
I [haven't finished|didn't finished|haven't finish] yet. Can you wait? | yet | (finish, not) = 've not finished / didn't finish
The Vikings [sailed|have sailed|have sail] to Iceland more than a thousand years ago. | da | (sail)
How long [have you known|do you know|have you knew] each other? | siden
He [has just left|just leaves|has just leave]. You can still catch him if you run. | just | (leave, just) = just left / 's just left
My grandfather [was|has been|is been] a sailor when he was young. | da | (be)
I [have already seen|have already saw|already have see] this episode. Let's watch another one. | yet | (see, already) = already saw / 've already seen
What time [did you wake up|have you woken up|did you woke up] this morning? | naar
The house is empty. Nobody [has lived|lives|have lived] there for twenty years. | siden | (live) = 's lived / has been living
It is the best book I [have ever read|has ever read|have ever readed]. | erfaring | (read, ever) = 've ever read
Two days ago, somebody [stole|has stolen|have stolen] her bike. | da | (steal)
She [has written|has wrote|have written] three novels so far. | part | (write) = 's written
Have you had that cough [since|for|in] Monday? | since
I haven't seen him [for|since|ago] weeks. | for
The bus left ten minutes [ago|since|for]. | ago
They [have been|were|are] married since 1998. | siden | (be) = 've been
Look! Somebody [has painted|have painted|has paint] the wall. It's all wet. | naa | (paint) = 's painted / painted / has been painting
Shakespeare [wrote|has written|has wrote] about 37 plays. | dod | (write)
[Have you spoken|Did you spoken|Have you spoke] to the teacher yet? | yet
I [have had|had|have have] this watch since I was a child. | siden | (have) = 've had
We [haven't heard|don't hear|haven't hear] from them since Christmas. | siden | (hear, not)
The team [has won|have win|has winned] four matches this season, and there are still six to play. | saalangt | (win) = have won / 's won
When I was ten, I [broke|have broken|has broken] my leg. | da | (break)
Prices [have gone|has gone|have went] up a lot since last year. | part | (go) = have been going
I [met|have met|have meet] her at a concert in 2021. | da | (meet)
He [has known|knows|has knew] the truth since the beginning. | siden | (know) = 's known`, {
  naa: "Det skjedde før, men resultatet gjelder nå: <have/has> + perfektum partisipp.", da: "Tidspunktet er oppgitt og ferdig (<yesterday, in 2019, ago, when I was …>), så vi bruker vanlig fortid.", erfaring: "Det handler om erfaringer i livet fram til nå, uten tidspunkt: <have/has ever/never> + partisipp.", part: "Etter <have/has> kommer perfektum partisipp: <break – broke – broken>, <write – wrote – written>, <go – went – gone>.", for: "<For> + hvor lenge: <for ten years, for weeks>.", since: "<Since> + når det startet: <since 2015, since Monday>.", siden: "Det startet før og varer fortsatt. På engelsk må vi bruke <have/has> + partisipp, selv om norsk ofte har presens.", naar: "<When> og <what time> spør om et tidspunkt som er ferdig, så vi bruker <did>.", yet: "<Yet> og <already> handler om hvordan det er nå, så vi bruker <have/has>.", just: "<Just> betyr «nettopp», og går med <have/has>. Mange amerikanere bruker også vanlig fortid.", ago: "<Ago> betyr «for … siden» og står etter tiden: <ten minutes ago>.", dod: "Shakespeare er død, og verket er ferdig. Da bruker vi vanlig fortid.", saalangt: "Sesongen er ikke over, så vi teller fram til nå: <has won>. Om et lag kan man også si <have won> på britisk engelsk." }, "Er tidspunktet oppgitt og ferdig, eller gjelder det fortsatt nå?");
const PERFG = TIDSUTTRYKK(`I saw her … | yesterday ; last night ; in 2020 ; two days ago ; when I was little ; at six o'clock ; last summer ; on my tenth birthday || Tidspunktet er ferdig: vanlig fortid.
I haven't seen her … | yet ; so far ; since Monday ; for years ; since I was little ; for a long time || Perioden varer fram til nå: <have> + partisipp.`, { sorter: ["Hvor passer tidsuttrykkene best?", ""], hvilke: ["Hvilke uttrykk passer best sammen med «#»?", ""] });
const FORSINCE = GR(gruppebank(`for | ten minutes ; a week ; three years ; a long time ; ages ; two hours ; half an hour ; many months || <For> + hvor lenge.
since | Monday ; 2018 ; last summer ; nine o'clock ; my birthday ; January ; I was five ; the war ended || <Since> + tidspunktet det startet.`), { sorter: ["«For» eller «since»? Sorter uttrykkene.", ""], hvilke: ["Hvilke uttrykk skal ha «#» foran seg?", ""] }, "Er det en lengde (hvor lenge) eller et startpunkt (når)?");
ferd({ id: "e8-perfektum", kap: "Verb og tid", navn: "Have you ever …?", ikon: "have", om: "Velg mellom «I did» og «I have done».",
  forklar: () => [
    { t: "**Vanlig fortid** er en lukket dør: Tidspunktet er over. **Have + partisipp** er en bro fram til nå.", f: tidslinje([[12, "I lost it in May", "rod", "under"], [38, "I have lived here for ten years", "gronn", "over", 32]], { naa: 72 }) },
    { t: "Ser du et ferdig tidspunkt, som <yesterday>, <in 2019> eller <ago>, må det være vanlig fortid.", f: feilrett([["I have seen it yesterday.", "I saw it yesterday."], ["She has moved here in 2019.", "She moved here in 2019."]]) },
    { t: "Noe som startet før og varer ennå, trenger <have>. Pass på: <I live here since 2015> er feil. Bruk <since> om **når** det startet, og <for> om **hvor lenge**.", f: linjer([["I", ["have lived", "gronn"], "here", ["since", "oransje", "når det startet"], "2015."], ["I", ["have lived", "gronn"], "here", ["for", "bla", "hvor lenge"], "ten years."]]) },
    { t: "Etter <have> og <has> kommer **tredje form** av verbet.", f: tab([["Grunnform", "Fortid", "Etter <have>"], ["<go>", "<went>", "<gone>"], ["<see>", "<saw>", "<seen>"], ["<write>", "<wrote>", "<written>"], ["<break>", "<broke>", "<broken>"]]) }
  ], oppgave: grader([[B.fyll(PERF), PERFG.sorter(2), FORSINCE.sorter(2), B.velg(PERF)], [B.fyll(PERF), PERFG.hvilke, FORSINCE.sorter(2, 4), B.finn(PERF), B.velg(PERF)], [B.fylle(PERF), B.skriv(PERF), FORSINCE.hvilke, B.finn(PERF), B.velg(PERF)], [B.skriv(PERF), B.flere(PERF), B.rett(PERF), B.fylle(PERF, 3)], [B.skriv(PERF), B.rett(PERF), B.flere(PERF), B.rett(PERF)]]) });

const FRAM = bank(`Look at those clouds! It [is going to rain|rains|will raining]. | tegn
I think Norway [will win|is win|will wins] the next match. | tro
The bags look heavy. I [will help|helps|am help] you. | tilbud | (help) = 'll help
We [are going to paint|will paints|going paint] the kitchen this weekend. We have already bought the paint. | plan
I [am meeting|will meeting|meets] my cousin at six tonight. It's all arranged. | avtale | (meet) = 'm meeting / will meet / 'll meet / am going to meet / 'm going to meet
The train [leaves|will leaves|is leave] at 7.15 tomorrow morning. | rute | (leave) = is leaving / will leave
I promise I [won't tell|don't will tell|not tell] anyone. | lofte | (tell, not) = will not tell / 'll never tell
She [is going to be|goes to be|will being] a vet when she grows up. She has already decided. | plan
What [are you going to do|do you going to do|you will do] after school today? | plan
Perhaps they [will come|comes|coming] later. | tro | (come) = 'll come / are coming / are going to come
Careful! You [are going to fall|fall|will falling]! | tegn
If it rains, we [will stay|stays|staying] at home. | hvis | (stay) = 'll stay / stay / are staying / are going to stay
I'll call you when I [get|will get|am get] home. | naar | (get)
The phone is ringing. I [will answer|answering|am answer] it. | tilbud | (answer) = 'll answer
They [are getting|will getting|gets] married in June. The invitations have been sent. | avtale | (get) = 're getting / are going to get / will get
In fifty years, most cars [will be|are being|is] electric. | tro | (be) = are going to be
Mum [is going to have|will has|going to have] a baby in May. | tegn
Don't worry. It [won't hurt|doesn't will hurt|not hurts]. | tro | (hurt, not) = will not hurt / isn't going to hurt / doesn't hurt / does not hurt
[Shall|Will|Do] I open the window for you? | shall
The film [starts|will starts|is start] at eight, so let's meet at half past seven. | rute | (start) = is starting / will start
As soon as she [arrives|will arrive|is arrive], we'll start eating. | naar | (arrive) = has arrived / 's arrived
We [aren't going to buy|won't to buy|not going to buy] a new car this year. We can't afford it. | plan
I'm sure you [will do|does|are do] well in the test tomorrow. | tro | (do) = 'll do / are going to do
Before you [leave|will leave|are leave], turn off the lights. | naar | (leave)
He's running towards the goal. He [is going to score|scores soon|will scoring]! | tegn
They [are flying|will flying|flies] to Dublin on Friday. They have the tickets. | avtale | (fly) = 're flying / are going to fly / will fly
If you don't hurry, you [will miss|misses|are miss] the bus. | hvis | (miss) = 'll miss / are going to miss
I [will probably be|probably will to be|am probably be] late tonight. | tro
The museum [doesn't open|won't opens|not open] until ten tomorrow. | rute
Until you [say|will say|are say] sorry, I won't speak to you. | naar | (say) = have said / 've said
Are you thirsty? I [will get|gets|am get] you some water. | tilbud | (get) = 'll get
The number of tourists [will probably grow|probably grows up|will probably to grow] in the future. | tro
By this time next week, we [will be|are being|will being] on holiday. | tro | (be) = 'll be
What time [does your flight land|lands your flight|will your flight lands] tomorrow? | rute`, {
  tegn: "Vi ser alt nå tegn til det som skal skje: <be going to>.", tro: "Vi tror eller spår noe om framtida: <will> + grunnform.", tilbud: "Man bestemmer seg i øyeblikket og tilbyr noe: <I'll …>. Norsk bruker ofte presens her.", plan: "Det er bestemt på forhånd: <be going to> + grunnform.", avtale: "En fast avtale med tid og sted: <be> + <-ing>.", rute: "Rutetider, åpningstider og programmer står i enkel presens.", lofte: "Løfter bruker <will> eller <won't>.", hvis: "<If> + presens i den ene delen, <will> i den andre.", naar: "Etter <when, before, until, as soon as> brukes presens, ikke <will>, selv om det gjelder framtida.", shall: "<Shall I …?> brukes når man tilbyr seg å gjøre noe." }, "Er det en plan, en avtale, noe man tror, eller noe man ser er i ferd med å skje?");
const FRAMB = PAR(parbank(`I'll carry that for you. = an offer || Tilbud i øyeblikket: <I'll …>.
I promise I'll be careful. = a promise || Løfte: <will>.
I think it will be sunny tomorrow. = something the speaker believes || Noe man tror: <will>.
Our plane leaves at 14.20. = a timetable || Rutetid: enkel presens.
I'm seeing the dentist at three. = an appointment || Avtale: <be> + <-ing>.
We're going to build a tree house this summer. = a plan || Plan: <be going to>.
Look! That vase is going to fall! = something we can see is about to happen || Tegn vi ser nå: <be going to>.
If you mix blue and yellow, you'll get green. = one thing leads to another || <If> + presens, og <will> i den andre delen.`), { par: ["Hva uttrykker setningene?", ""], a: ["Hvilken setning uttrykker dette?", ""], b: ["Hva uttrykker denne setningen?", ""] }, "Tenk på situasjonen: Hvem sier det, og hvorfor?");
ferd({ id: "e8-framtid", kap: "Verb og tid", navn: "Plans and predictions", ikon: "will", om: "Fire måter å snakke om framtida på.",
  forklar: () => [
    { t: "Engelsk har flere måter å si «skal» og «vil» på. Hvilken du velger, forteller hva slags framtid det er.", f: bokser([["will", "Noe du tror, lover eller tilbyr: <I'll help you.>", "bla"], ["be going to", "En plan, eller noe du ser er på vei: <It's going to rain.>", "oransje"], ["be + -ing", "En avtale: <I'm meeting Sam at six.>", "gronn"], ["Enkel presens", "Rutetider: <The bus leaves at 7.15.>", "lilla"]]) },
    { t: "Når du tilbyr hjelp, sier du <I'll>. Norsk bruker presens her: «Jeg tar den».", f: feilrett([["The phone is ringing. I take it.", "The phone is ringing. I'll take it."]]) },
    { t: "Etter <when, before, until, as soon as> og <if> brukes presens, ikke <will>.", f: linjer([["I'll call you", ["when", "lilla"], "I", ["get", "gronn"], "home."], ["If it", ["rains", "gronn"], ", we'll stay at home."]]) },
    { t: "Etter <will> kommer verbet alltid i grunnform: uten <to>, <-s> og <-ing>.", f: feilrett([["She will comes later.", "She will come later."], ["He will to help us.", "He will help us."]]) }
  ], oppgave: grader([[B.fyll(FRAM), B.velg(FRAM), FRAMB.par(3), FRAMB.b], [B.fyll(FRAM), B.velg(FRAM), FRAMB.par(4), FRAMB.a, B.finn(FRAM)], [B.fylle(FRAM), B.skriv(FRAM), FRAMB.par(4), B.finn(FRAM), B.velg(FRAM)], [B.skriv(FRAM), B.flere(FRAM), B.rett(FRAM), B.fylle(FRAM, 3)], [B.rett(FRAM), B.skriv(FRAM), B.flere(FRAM), B.rett(FRAM)]]) });

const SAMSV = bank(`There [are|is|be] three cats on the roof. | there
My friends [live|lives|is living] in the same street. | flere
Everybody [knows|know|are knowing] that song. | every
There [is|are|be] a letter for you on the table. | there
The news [is|are|were] on at seven. | news
My brother and I [share|shares|is sharing] a room. | og
Nobody [wants|want|are wanting] to go first. | every
These trousers [are|is|was] too long. | par
Mathematics [is|are|were] my best subject. | news
The police [are|is|has] looking for the thief. | politi
One of my friends [plays|play|are playing] the violin. | one
Your glasses [are|is|was] on the shelf. | par
Each of the pupils [has|have|are having] a locker. | one
There [were|was|is] a lot of people at the concert. | there
The information on this page [is|are|were] old. | utell
People [think|thinks|is thinking] that cats are lazy. | people
The box of old photos [is|are|were] in the attic. | midt
My sister, who has two dogs, [walks|walk|are walking] five kilometres a day. | midt
The furniture in this room [looks|look|are looking] expensive. | utell
Somebody [has|have|are] eaten my sandwich. | every
Ten pounds [is|are|were] too much for a sandwich. | sum
The scissors [are|is|was] in the kitchen drawer. | par
Neither of the answers [is|are not|be] correct. | one
The children in the back row [are|is|was] very quiet. | midt
Every pupil and teacher [has|have|are having] to leave the building when the alarm goes off. | one
The prices in that shop [have|has|is] gone up again. | midt
The advice she gave me [was|were|are] very useful. | utell
Two hours [is|are|were] a long time to wait. | sum
A bag with books and clothes [was|were|are] left on the bus. | midt
Both of my parents [come|comes|is coming] from Tromsø. | flere
The number of visitors [is|are|were] growing. | number
Either the cat or the dog [has|have|are] knocked over the lamp. | one
The United States [has|have|are] fifty states. | navn
The leader of the two groups [speaks|speak|are speaking] Arabic. | midt
Not only the pupils but also the teacher [was|were|are] surprised. | naer
Physics [seems|seem|are seeming] difficult at first, but it gets easier. | news`, {
  there: "Verbet etter <there> retter seg etter det som kommer bak: én ting → <is/was>, flere → <are/were>.", flere: "Flere personer eller ting: Verbet har ingen <-s>.", every: "<Everybody, nobody, somebody> regnes som entall: Verbet får <-s>.", news: "<News, maths, physics> slutter på s, men er entall på engelsk.", og: "To som er bundet sammen med <and>, er flertall.", par: "<Trousers, glasses, scissors> er alltid flertall på engelsk.", politi: "<The police> er alltid flertall på engelsk: <The police are …>", one: "<One of, each, every, neither, either> gir entall.", utell: "<Information, advice, furniture> kan ikke telles, og tar entall.", people: "<People> er flertall: <people think>.", midt: "Finn kjernen i subjektet. Ordene imellom bestemmer ikke verbet.", sum: "Et beløp eller en tid regnes som én mengde: entall.", number: "<The number of …> handler om ett tall: entall.", navn: "<The United States> er ett land: entall.", naer: "Med <not only … but also> og <either … or> retter verbet seg etter det nærmeste subjektet." }, "Finn subjektet. Er det én eller flere?");
SAMSV.forEach(x => { const a = { is: "was", are: "were", was: "is", were: "are", has: "had", have: "had" }[rett1(x.s)]; if (a) x.alt.push(a); });   // fortid godtas også når man retter
const SAMG = GR(gruppebank(`is | the news ; my homework ; everybody ; the information ; maths ; the furniture ; each of them ; the United States || Alle disse er entall på engelsk.
are | the police ; my trousers ; people ; the scissors ; both of them ; my brother and sister ; the children ; her glasses || Alle disse er flertall på engelsk.`), { sorter: ["Skal det være <is> eller <are>? Sorter.", ""], hvilke: ["Hvilke av disse skal ha «#» etter seg?", ""] }, "Prøv med <… here> i en setning.");
const KJERNE = L(`The [boys] in the park are noisy.|flere gutter
My [friend] from Spain is here.|én venn
The [books] on this shelf are old.|flere bøker
The [colour] of the walls is ugly.|fargen
A [group] of tourists is waiting outside.|gruppen
The [keys] to the front door are missing.|nøklene
The [girl] with the red shoes runs fast.|jenta
The [reason] for all these problems is simple.|grunnen
The [windows] in the old house need new glass.|vinduene
The [quality] of the photos was poor.|kvaliteten
The [students] in her class come from ten countries.|elevene
The [taste] of these apples surprises me.|smaken
The [effects] of the storm were terrible.|virkningene
A [box] of chocolates was lying on the table.|esken
The [man] who sold us the tickets works here.|mannen
The [results] of the last test are ready.|resultatene
The [size] of the rooms varies a lot.|størrelsen
The [teachers] at my new school give a lot of feedback.|lærerne
The [sound] of the waves makes me sleepy.|lyden
The [rules] for this game are easy.|reglene
Only one [player] on the two teams has scored so far.|spilleren`);
const kjerne = (r, n) => { const x = r.av(vindu(KJERNE, n)).split("|"); return { type: "merk", sp: "Hvilket ord bestemmer formen på verbet? Trykk på det.", tekst: x[0], ...EN, hint: "Finn verbet, og spør hvem eller hva som gjør det.", losning: [{ t: `Kjernen i subjektet er **${rett1(x[0])}** (${x[1]}).` }, { t: `Resten beskriver bare kjernen: <${hel(x[0])}>` }] }; };
ferd({ id: "e8-samsvar", kap: "Verb og tid", navn: "Subject and verb must agree", ikon: "s–v", om: "Finn ut om verbet skal ha entall eller flertall.",
  forklar: () => [
    { t: "På norsk bøyer vi ikke verbet etter hvem som gjør noe. Det må du på engelsk, i presens og med <was/were>.", f: linjer([["The", ["dog", "bla", "én"], ["runs", "gronn"], "."], ["The", ["dogs", "bla", "flere"], ["run", "gronn"], "."]]) },
    { t: "Finn **kjernen** i subjektet. Det som står mellom kjernen og verbet, skal ikke lure deg.", f: linjer([["The", ["box", "bla", "kjernen"], "of old photos", ["is", "gronn"], "here."]]) },
    { t: "Noen ord er annerledes enn på norsk.", f: spalter([["Entall: is", "bla", ["<news>", "<maths>", "<information>", "<everybody>"]], ["Flertall: are", "oransje", ["<police>", "<people>", "<trousers>", "<glasses>"]]]) },
    { t: "Etter <there> ser du på det som kommer **bak** verbet.", f: feilrett([["There is many people here.", "There are many people here."], ["The police is coming.", "The police are coming."], ["Everybody are happy.", "Everybody is happy."]]) }
  ], oppgave: grader([[B.fyll(SAMSV), B.velg(SAMSV), SAMG.sorter(2), kjerne], [B.fyll(SAMSV), B.finn(SAMSV), SAMG.sorter(2, 4), kjerne, SAMG.hvilke], [B.fylle(SAMSV), B.finn(SAMSV), SAMG.hvilke, kjerne, B.velg(SAMSV)], [B.fylle(SAMSV, 3), B.flere(SAMSV), B.rett(SAMSV), kjerne], [B.rett(SAMSV), B.flere(SAMSV), B.fylle(SAMSV, 4), B.rett(SAMSV)]]) });

/* ============================================================ SETNINGER OG RETTSKRIVING ============================================================ */
const ART = bank(`She is [a|an|–] doctor. | yrke
I had [an|a|–] apple in my bag. | lyd
Can you play [the guitar|on guitar|on the guitar]? | instr
We walked for [an|a|–] hour. | lyd
[Nature|The nature|A nature] is beautiful in the autumn. | gen
She goes to [school|the school|a school] by bus every morning. | sted
My mother is [an|a|–] engineer. | yrke
It was [a|an|–] university with ten thousand students. | lyd
[Dogs|The dogs|A dogs] have lived with humans for thousands of years. | gen
I live in [the|a|an] same street as my aunt. | same
Is there [a|an|the] bank near here? | ny
He is [the|a|an] tallest boy in the class. | sup
They had [breakfast|a breakfast|the breakfast] at seven. | maaltid
[Life|The life|A life] is full of surprises. | gen
We flew over [the|a|–] Alps. | navn
I saw a film last night. [The|A|An] film was about a lost city. | kjent
She is [an|a|–] honest person. | lyd
He was sent to [prison|the prison|a prisons] for five years. | sted
[The|A|–] Sun is bigger than the Earth. | en
We went to [Lake Mjøsa|the Lake Mjøsa|a Lake Mjøsa] last summer. | sjo
Can you play [chess|the chess|a chess]? | spill
Ola works as [a|an|–] bus driver. | yrke
What [a|an|the] beautiful day! | utrop
[Money|The money|A money] can't buy happiness. | gen
She had [a|–|an] headache, so she stayed at home. | pain
[The|–|A] United Kingdom consists of four countries. | navn
He was in [hospital|a hospitals|hospitals] for a week after the operation. | sted
I only eat meat once [a|the|in] week. | per
It was such [a|an|the] useful tip. | lyd
[The rich|Rich|A rich] should help the poor. | gruppe
We need to protect [the environment|environment|an environment]. | miljo
[History|The history|A history] was her favourite subject. | gen
The Thames flows through [London|the London|a London]. | by
I have never seen [an|a|–] elephant in the wild. | lyd
She made [an|a|–] unusual choice. | lyd
Most [people|of people|the people] like music. | most`, {
  yrke: "Yrker har alltid <a> eller <an> på engelsk. Norsk sier bare «Hun er lege».", lyd: "Det er lyden som avgjør: <an> foran vokallyd (<an hour, an honest>), <a> foran konsonantlyd (<a university, a useful>). Én ting av noe som kan telles, må ha artikkel.", instr: "Vi sier <play the guitar>, uten <on>, selv om det heter «spille på gitar». Mange sier også <play guitar>.", gen: "Når vi snakker generelt, brukes ingen artikkel: <Dogs are loyal. Life is short.> Norsk har ofte bestemt form.", sted: "<Go to school, in hospital, in prison>: Når stedet brukes til det det er laget for, er det uten <the> på britisk engelsk.", same: "<Same> har alltid <the>: <the same>.", ny: "Første gang noe nevnes: <a/an>.", sup: "Superlativ har <the>: <the tallest>.", maaltid: "Måltider står vanligvis uten artikkel.", navn: "Fjellkjeder og land som er satt sammen av flere deler, har <the>: <the Alps, the United Kingdom>.", kjent: "Vi har nevnt filmen, så nå vet leseren hvilken det er: <the>.", en: "Det finnes bare én, så vi bruker <the>: <the Sun>.", sjo: "Navn på innsjøer med <Lake> har ikke <the>.", spill: "Spill og idretter har ingen artikkel: <play chess, play football>.", utrop: "<What a …!> brukes i utrop om én ting.", pain: "<a headache> har alltid <a>.", per: "<Once a week> = én gang i uken.", gruppe: "<The rich> og <the poor> betyr alle som er rike og fattige.", miljo: "<The environment> har <the> når vi mener miljøet rundt oss.", by: "Navn på byer har ikke artikkel.", most: "<Most people> = folk flest, uten <of> og <the>." }, "Snakker vi generelt, om én av flere, eller om noe bestemt?");
const AAN = GR(gruppebank(`a | university ; useful tool ; European country ; yellow car ; one-way street ; uniform ; horse ; year || Ordene begynner med en konsonantlyd. <University> og <uniform> begynner med lyden <y>.
an | hour ; honest answer ; orange ; umbrella ; MP ; unusual name ; engineer ; heir || Ordene begynner med en vokallyd. I <hour, honest> og <heir> er h stum. <MP> uttales <em-pee>.`), { sorter: ["Skal det være <a> eller <an>? Sorter.", ""], hvilke: ["Hvilke av disse skal ha «#» foran seg?", ""] }, "Si ordet høyt. Hvilken lyd begynner det med?");
const GENOM = ombank(`Naturen er vakker om høsten. | Nature is beautiful in autumn. = Nature is beautiful in the autumn. = Nature is beautiful in the fall. = Nature is beautiful in fall. | The nature is beautiful in autumn. | A nature is beautiful in autumn. || Generelt om naturen: ingen artikkel.
Moren min er tannlege. | My mother is a dentist. = My mum is a dentist. = My mom is a dentist. = My mother's a dentist. = My mum's a dentist. = My mom's a dentist. | My mother is dentist. | My mother is the dentist. || Yrker har <a> eller <an>.
Livet er kort. | Life is short. | The life is short. | A life is short. || Generelt om livet: ingen artikkel.
Hunder er lojale dyr. | Dogs are loyal animals. | The dogs are the loyal animals. | Dog are loyal animals. || Generelt om hunder: flertall uten artikkel.
Han spiller piano. | He plays the piano. = He plays piano. | He plays on piano. | He is play the piano. || Vi sier <play the piano>, uten <on>.
Vi spiser frokost klokka sju. | We have breakfast at seven. = We eat breakfast at seven. = We have breakfast at seven o'clock. = We eat breakfast at seven o'clock. = We have breakfast at 7. = We eat breakfast at 7. = We have breakfast at 7 o'clock. = We eat breakfast at 7 o'clock. | We have the breakfast at seven. | We have a breakfast in seven. || Måltider står uten artikkel.
Jeg har hodepine. | I have a headache. = I've got a headache. = I have got a headache. | I have headache. | I have the headache. || <a headache> har alltid <a>.
Folk flest liker musikk. | Most people like music. | The most people like music. | Most of people like the music. || <Most people> står uten <the>.
Hun går på skolen i Oslo. | She goes to school in Oslo. = She goes to a school in Oslo. | She goes to the school in the Oslo. | She goes on school in Oslo. || <Go to school> står uten artikkel.
Kjærlighet er viktigere enn penger. | Love is more important than money. | The love is more important than the money. | Love is importanter than money. || Generelt om kjærlighet og penger: ingen artikkel.
Broren min er elektriker. | My brother is an electrician. | My brother is electrician. | My brother is a electrician. || Yrker har artikkel, og <electrician> begynner med vokallyd.`);
const GENQ = OM(GENOM, { velg: ["Hva er riktig på engelsk?", ""], bygg: ["Bygg setningen på engelsk.", ""], skriv: ["Skriv på engelsk.", ""] }, "Trenger setningen <a>, <an>, <the> eller ingen artikkel?");
const norskSp = f => (r, n) => { const o = f(r, n); return { ...o, sp: o.sp.replace(/\n\n<([^<>]*)>/, "\n\n«$1»") }; };   // setningen i spørsmålet er norsk
ferd({ id: "e8-artikler", kap: "Setninger og rettskriving", navn: "A, an, the – or nothing", ikon: "the", om: "Når engelsk vil ha artikkel, og når den må bort.",
  forklar: () => [
    { t: "<A> eller <an>? Det er **lyden** som avgjør, ikke bokstaven.", f: spalter([["a + konsonantlyd", "bla", ["<a dog>", "<a university> (y-lyd)", "<a useful tip>"]], ["an + vokallyd", "oransje", ["<an apple>", "<an hour> (stum h)", "<an MP> (em)"]]]) },
    { t: "Første gang bruker du <a>. Når leseren vet hvem eller hva du mener, bruker du <the>.", f: linjer([["I saw", ["a", "bla", "ny"], "film last night."], [["The", "gronn", "kjent"], "film was about a lost city."]]) },
    { t: "Snakker du **generelt**, skal det ikke være noen artikkel. Her er norsk annerledes: «Livet er kort».", f: feilrett([["The life is short.", "Life is short."], ["I love the nature.", "I love nature."]]) },
    { t: "Yrker har alltid artikkel på engelsk.", f: feilrett([["She is teacher.", "She is a teacher."], ["He is engineer.", "He is an engineer."]]) },
    { t: "Hvorfor sier vi <go to school> uten <the>? Fordi det handler om det man gjør der, ikke om bygningen.", f: linjer([["I go", ["to school", "gronn", "for å lære"], "."], ["The bus stops at", ["the school", "bla", "bygningen"], "."]]) }
  ], oppgave: grader([[B.fyll(ART), AAN.sorter(2), norskSp(GENQ.velg), AAN.hvilke], [B.fyll(ART), AAN.sorter(2, 4), norskSp(GENQ.velg), norskSp(GENQ.bygg), B.velg(ART)], [B.fylle(ART), AAN.hvilke, norskSp(GENQ.bygg), B.velg(ART)], [B.fylle(ART, 3), norskSp(GENQ.skriv), B.flere(ART), norskSp(GENQ.bygg), B.velg(ART)], [B.fylle(ART, 4), norskSp(GENQ.skriv), B.flere(ART), norskSp(GENQ.skriv)]]) });

const ADJ = bank(`She sings [beautifully|beautiful|beauty]. | adv | (beautiful)
He is a [careful|carefully|care] driver. | adj | (care)
My bag is [heavier|more heavy|heavyer] than yours. | er | (heavy)
This is the [most interesting|interestingest|more interesting] book I have ever read. | most | (interesting)
You speak English very [well|good|goodly]. | well | (good)
The soup smells [good|well|goodly]. | sans | (good)
He drives too [fast|fastly|faster]. | lik | (fast)
My results are [better|gooder|more good] than last year. | ureg | (good)
Please speak [more slowly|slowlier|more slow]. | advmer | (slowly) = slower
It was the [worst|baddest|most bad] meal I have ever had. | ureg | (bad)
They crossed the busy road [safely|safe|safety]. | adv | (safe)
Your room is [bigger|more big|biger] than mine. | dobbel | (big)
She looked [angry|angrily|anger] when she saw the mess. | sans | (anger)
She looked [angrily|angry|anger] at the boy who had broken the window. | advse | (angry)
He works [hard|hardly|harder than] every day. | lik | (hard)
I can [hardly|hard|hardest] hear you. Speak up! | hardly
This test was [as difficult as|as difficult than|so difficult than] the last one. | as
The film was [really|real|reality] exciting. | advadj | (real)
Maths is [easier|more easy|easyer] than I thought. | er | (easy)
She is the [youngest|most young|younger] of three sisters. | est | (young)
He answered [politely|polite|politeness], even though he was tired. | adv | (polite)
The [older|more old|oldest than] you get, the more you understand. | jo | (old)
It is getting [colder and colder|more cold and cold|coldest and coldest]. | stadig
Gold is [more expensive|expensiver|most expensive] than silver. | mer | (expensive)
The children played [happily|happy|happiness] in the garden. | adv | (happy)
I feel [terrible|terribly|terror] about what I said. | sans
The train was [unusually|unusual|usual] late today. | advadj | (unusual)
Her handwriting is [less clear|lesser clear|clearless] than mine. | less
He is not [as tall as|as tall than|taller as] his father. | as
Which bag is [lighter|more light|lightlier], the red one or the blue one? | er | (light)
She has been to [far|farly|more far] more countries than I have. | far
Everything went [perfectly|perfect|perfection] in the end. | adv | (perfect)
The team played [extremely well|extreme good|extremely good] last night. | well`, {
  adv: "Ordet forteller **hvordan** noe gjøres. Da trenger vi et adverb med <-ly>.", adj: "Ordet beskriver et substantiv. Da trenger vi et adjektiv.", er: "Korte adjektiv får <-er>, og y blir i: <heavy – heavier>.", most: "Lange adjektiv får <the most> foran seg.", well: "<Good> er adjektiv, <well> er adverbet: <speak well, play well>.", sans: "Etter <look, smell, taste, feel, sound> og <be> brukes adjektiv når vi beskriver hvordan noe er.", lik: "<Fast> og <hard> er like som adjektiv og adverb. <Hardly> betyr «nesten ikke».", ureg: "Uregelmessig: <good – better – best>, <bad – worse – worst>.", advmer: "Adverb på <-ly> får <more> foran seg.", dobbel: "Kort vokal og én konsonant: Konsonanten dobles: <big – bigger>.", advse: "Her er <look at> en handling, og ordet forteller hvordan den ble gjort: adverb.", hardly: "<Hardly> betyr «nesten ikke»: <I can hardly hear you.>", as: "Like mye: <as … as>. <Than> brukes bare når noe er ulikt.", advadj: "Ordet forsterker et adjektiv, så det må være et adverb: <really exciting>.", est: "Korte adjektiv får <the -est> når én skiller seg ut blant flere.", jo: "<The older … the more …> betyr «jo eldre … desto mer …».", stadig: "<Colder and colder> betyr «stadig kaldere».", mer: "Lange adjektiv får <more> foran seg.", less: "Mindre av noe: <less> + adjektivet i grunnform.", far: "<Far more> betyr «mye flere»." }, "Beskriver ordet en ting, eller forteller det hvordan noe gjøres?");
const HVORD = GR(gruppebank(`He is … | quick ; careful ; angry ; polite ; noisy ; brave ; honest ; happy || Etter <is> brukes adjektiv.
He spoke … | quickly ; carefully ; angrily ; politely ; noisily ; bravely ; honestly ; happily || Det forteller hvordan han snakket: adverb.`), { sorter: ["Hvor passer ordene? Sorter.", ""], hvilke: ["Hvilke ord passer etter «#»?", ""] });
const SAMMENL = (r, n) => { const a = r.av([["Mount Everest", "Galdhøpiggen", "high", "higher", "8849 m", "2469 m"], ["the Nile", "the Thames", "long", "longer", "6650 km", "346 km"], ["the elephant", "the horse", "heavy", "heavier", "6000 kg", "500 kg"], ["the cheetah", "the lion", "fast", "faster", "100 km/h", "80 km/h"], ["the silver ring", "the gold ring", "cheap", "cheaper", "£30", "£250"], ["the train", "the bus", "expensive", "more expensive", "£45", "£12"], ["the new phone", "the old phone", "light", "lighter", "150 g", "210 g"], ["the red car", "the blue car", "old", "older", "1998", "2015"], ["the small screen", "the large screen", "narrow", "narrower", "30 cm", "60 cm"], ["London", "Oslo", "populated", "more populated", "8.9 million", "0.7 million"]].slice(0, n < 3 ? 7 : 10)), [A1, B1, , k, x, y] = a, t = n > 3 && r.sjanse(.5);
  const as = `${stor(B1)} is not as ${a[2]} as ${A1}.`, er = `${stor(A1)} is ${k} than ${B1}.`; return V("Se på tabellen. Hvilken setning stemmer?", t ? as : er, t ? [`${stor(A1)} is not as ${a[2]} as ${B1}.`, `${stor(B1)} is as ${a[2]} than ${A1}.`] : [`${stor(B1)} is ${k} than ${A1}.`, `${stor(A1)} is ${k} then ${B1}.`], [{ t: `${stor(A1)}: ${x}. ${stor(B1)}: ${y}.`.replace(/^/, "").replace(/([A-Z][^:]*):/g, "<$1>:") }, { t: `Derfor: <${t ? as : er}>` }, { t: t ? "<Not as … as> betyr «ikke så … som»." : "Sammenligning av to: <-er> eller <more>, og så <than> (ikke <then>)." }], { ...EN, fig: tab([[`<${A1}>`, x], [`<${B1}>`, y]], { topp: false }), hint: "Finn først ut hvilken som har mest av egenskapen." }); };
ferd({ id: "e8-adjektiv", kap: "Setninger og rettskriving", navn: "Quick or quickly? Better or best?", ikon: "-ly", om: "Beskriv og sammenlign med riktig form.",
  forklar: () => [
    { t: "**Adjektivet** beskriver en ting eller en person. **Adverbet** forteller hvordan noe gjøres, og får ofte <-ly>.", f: linjer([["She is a", ["careful", "bla", "adjektiv"], "driver."], ["She drives", ["carefully", "oransje", "adverb"], "."]]) },
    { t: "Norsk bruker -t på begge: «Hun synger **vakkert**». Derfor glemmer mange <-ly>.", f: feilrett([["She sings beautiful.", "She sings beautifully."], ["You speak good English and you speak it good.", "You speak good English and you speak it well."]]) },
    { t: "Etter <look, smell, taste, feel> og <sound> beskriver vi tingen, ikke handlingen. Da brukes adjektiv.", f: linjer([["The soup", ["smells", "graa"], ["good", "bla"], "."], ["You", ["look", "graa"], ["tired", "bla"], "."]]) },
    { t: "Sammenligning: korte ord får <-er> og <-est>, lange ord får <more> og <most>.", f: tab([["", "+", "mest"], ["<big>", "<bigger>", "<the biggest>"], ["<easy>", "<easier>", "<the easiest>"], ["<expensive>", "<more expensive>", "<the most expensive>"], ["<good>", "<better>", "<the best>"]]) }
  ], oppgave: grader([[B.fyll(ADJ), HVORD.sorter(2), SAMMENL, B.velg(ADJ)], [B.fyll(ADJ), HVORD.hvilke, SAMMENL, B.finn(ADJ), B.velg(ADJ)], [B.fylle(ADJ), B.skriv(ADJ), SAMMENL, B.finn(ADJ), B.velg(ADJ)], [B.skriv(ADJ), B.flere(ADJ), SAMMENL, B.fylle(ADJ, 3), B.rett(ADJ)], [B.skriv(ADJ), B.rett(ADJ), B.flere(ADJ), B.rett(ADJ)]]) });

const ORDST = ombank(`I går kjøpte jeg en ny sykkel. | Yesterday I bought a new bike. = Yesterday, I bought a new bike. = I bought a new bike yesterday. = Yesterday I bought a new bicycle. = I bought a new bicycle yesterday. | Yesterday bought I a new bike. | I yesterday bought a new bike. || Norsk bytter plass på subjekt og verb etter «i går». Engelsk gjør det ikke.
Hun drikker aldri kaffe. | She never drinks coffee. | She drinks never coffee. | Never she drinks coffee. || Småord som <never, always, often> står **foran** hovedverbet.
Etter skolen spiller vi fotball. | After school we play football. = After school, we play football. = We play football after school. = After school, we play soccer. = We play soccer after school. | After school play we football. | After school we football play. || Subjektet står foran verbet, også når noe annet står først.
Han er alltid sen. | He is always late. = He's always late. | He always is late. | Always is he late. || <Always> står **etter** <am/is/are/was/were>.
Jeg liker fotball veldig godt. | I like football very much. = I like football a lot. = I really like football. = I like soccer very much. = I like soccer a lot. = I really like soccer. | I like very much football. | I very much football like. || Ingenting skal stå mellom verbet og objektet.
Kan du svømme? | Can you swim? | Do you can swim? | You can swim? || <Can> flyttes foran subjektet i spørsmål. Da trengs ikke <do>.
Hvor bor du? | Where do you live? | Where live you? | Where you live? || Spørsmål trenger <do/does/did> når det ikke er et annet hjelpeverb.
Nå må vi gå. | Now we must go. = Now we have to go. = We must go now. = We have to go now. = Now we need to go. = We need to go now. = Now, we must go. = Now, we have to go. = Now we've got to go. = We've got to go now. | Now must we go. | Now we must to go. || Subjektet kommer foran <must> i engelsk.
Hvem ringte deg? | Who called you? = Who rang you? = Who phoned you? | Who did you called? | Who did called you? || Når <who> selv er subjektet, trengs ikke <did>.
Hun leser ofte bøker om romfart. | She often reads books about space. = She often reads books about space travel. = She often reads books about spaceflight. = She often reads books about space exploration. | She reads often books about space. | Often reads she books about space. || <Often> står foran hovedverbet.
Heldigvis fant de katten. | Luckily, they found the cat. = Luckily they found the cat. = Fortunately, they found the cat. = Fortunately they found the cat. = Thankfully, they found the cat. = They luckily found the cat. | Luckily found they the cat. | They luckily the cat found. || Subjekt før verb, også etter <luckily>.
Jeg vet ikke hvor hun bor. | I don't know where she lives. | I don't know where does she live. | I don't know where lives she. || I et spørsmål inni en setning er ordstillingen vanlig, uten <do>.
Om vinteren går vi mye på ski. | In winter we ski a lot. = In winter, we ski a lot. = In the winter we ski a lot. = In the winter, we ski a lot. = In winter we go skiing a lot. = In winter, we go skiing a lot. = In the winter, we go skiing a lot. = We ski a lot in winter. = We ski a lot in the winter. = We go skiing a lot in winter. = We go skiing a lot in the winter. = During the winter, we ski a lot. = During the winter, we go skiing a lot. | In winter ski we a lot. | In winter we a lot ski. || Tidsuttrykket kan stå først, men subjektet kommer rett etter.
Hun har allerede spist. | She has already eaten. = She has eaten already. = She's already eaten. = She already ate. | She already eaten has. | Already has she eaten. || <Already> står mellom <has> og partisippet, eller til slutt.
Hva betyr dette ordet? | What does this word mean? | What means this word? | What this word means? || Spørsmål trenger <does>, og da mister verbet <-s>.
Vi møttes på en kafé i går. | We met at a café yesterday. = Yesterday we met at a café. = We met at a cafe yesterday. = Yesterday, we met at a café. = Yesterday, we met at a cafe. = We met in a café yesterday. = We met in a cafe yesterday. = Yesterday, we met in a café. = Yesterday, we met in a cafe. | We met us at a café yesterday. | We yesterday met at a café. || Rekkefølgen er ofte sted før tid: <at a café yesterday>.
Hvorfor gråter babyen? | Why is the baby crying? | Why cries the baby? | Why the baby is crying? || <Is> flyttes foran subjektet: <is the baby crying>.
Han spiser vanligvis lunsj klokka tolv. | He usually has lunch at twelve. = He usually eats lunch at twelve. = He usually has lunch at twelve o'clock. = He usually eats lunch at twelve o'clock. = He normally has lunch at twelve. = He normally eats lunch at twelve. = He normally eats lunch at twelve o'clock. = Usually, he has lunch at twelve. = Usually, he eats lunch at twelve. = Usually, he eats lunch at twelve o'clock. = He usually has lunch at 12. = He usually eats lunch at 12. = He usually eats lunch at 12 o'clock. | He has usually lunch at twelve. | Usually has he lunch at twelve. || <Usually> står foran hovedverbet.
Hvis det regner, blir vi hjemme. | If it rains, we'll stay at home. = If it rains, we will stay at home. = If it rains, we stay at home. = If it rains, we'll stay home. = If it rains, we will stay home. = If it rains, we stay home. = If it's raining, we'll stay at home. = If it's raining, we'll stay home. = We'll stay at home if it rains. = We'll stay home if it rains. = We stay at home if it rains. = We stay home if it rains. | If it rains, stay we at home. | Rains it, we stay at home. || Subjektet kommer først i begge delene.
Kan du fortelle meg hva klokka er? | Can you tell me what time it is? = Could you tell me what time it is? = Can you tell me what the time is? = Could you tell me what the time is? = Can you tell me the time? = Could you tell me the time? | Can you tell me what time is it? | Can you tell me what is the time it? || I et spørsmål inni et spørsmål er ordstillingen vanlig: <what time it is>.
Jeg har aldri vært i Irland. | I have never been to Ireland. = I've never been to Ireland. = I have never been in Ireland. = I've never been in Ireland. | I have been never to Ireland. | Never I have been to Ireland. || <Never> står mellom <have> og partisippet.
Plutselig stoppet bussen. | Suddenly the bus stopped. = Suddenly, the bus stopped. = The bus suddenly stopped. = The bus stopped suddenly. | Suddenly stopped the bus. | Stopped suddenly the bus. || Etter <suddenly> kommer subjektet, og så verbet.`);
const ORDSTQ = OM(ORDST, { velg: ["Hvilken oversettelse er riktig?", ""], bygg: ["Bygg setningen på engelsk.", ""], skriv: ["Oversett til engelsk.", ""] }, "Subjektet står foran verbet på engelsk, også når noe annet kommer først.");
const PLASS = spm(`B Hvor skal <always> stå? <She forgets her keys.> | She always forgets her keys. | She forgets always her keys. | Always she forgets her keys. || Foran hovedverbet.
B Hvor skal <never> stå? <They are late.> | They are never late. | They never are late. | Never they are late. || Etter <am/is/are/was/were>.
B Hvor skal <often> stå? <We have seen him here.> | We have often seen him here. | We often have seen here him. | We have seen often him here. || Mellom <have> og partisippet.
B Hvor skal <also> stå? <He can play the drums.> | He can also play the drums. | He can play also the drums. | Also he can the drums play. || Mellom <can> og hovedverbet.
B Gjør om til spørsmål: <She likes jazz.> | Does she like jazz? | Likes she jazz? | Does she likes jazz? || <Does> først, og så grunnform uten <-s>.
B Gjør om til spørsmål: <They went home.> | Did they go home? | Went they home? | Did they went home? || <Did> først, og så grunnform.
B Gjør om til spørsmål: <He is hungry.> | Is he hungry? | Does he is hungry? | He is hungry, or? || Med <be> bytter vi bare plass på verb og subjekt.
B Gjør om til nekting: <I understand.> | I don't understand. | I understand not. | I not understand. || Nekting lages med <don't/doesn't/didn't>.
B Gjør om til nekting: <She had breakfast.> | She didn't have breakfast. | She hadn't breakfast eaten. | She didn't had breakfast. || Hovedverbet <have> nektes med <didn't have>.
B Hvilket spørsmål passer til svaret <By bus>? | How do you get to school? | How you get to school? | How get you to school? || Spørreord + <do> + subjekt + grunnform.
B Hvilket spørsmål passer til svaret <Two hours>? | How long does it take? | How long it takes? | How long takes it? || Spørreord + <does> + subjekt + grunnform.
B Hvilket spørsmål passer til svaret <My sister did>? | Who broke the lamp? | Who did break it the lamp? | Whom broke the lamp? || Når <who> er subjekt, brukes ikke <did>.
w Bygg et spørsmål. | How / often / do / you / visit / your / cousins? | does / visits || Spørreord + <do> + subjekt + grunnform.
w Bygg et spørsmål. | What / did / they / do / at / the / weekend? | does / done || Etter <did> står verbet i grunnform.
w Bygg et spørsmål. | Why / has / she / left / so / early? | does / leave || <Has> flyttes foran subjektet.
w Bygg et spørsmål. | Where / does / your / best / friend / live? | lives / do || <Does> tar s-en fra verbet.
w Bygg en setning. | Last / week / we / visited / a / museum. | did / were || Subjektet <we> kommer foran verbet, selv om <last week> står først.
w Bygg en setning. | My / brother / is / always / tired / on / Mondays. | does / are || <Always> står etter <is>.
w Bygg en setning. | In / my / opinion, / homework / is / important. | has / are || Subjektet kommer foran verbet, også etter <in my opinion>.
w Bygg en setning. | I / wonder / where / they / have / been. | did / were || I et spørsmål inni en setning er ordstillingen vanlig.`);
ferd({ id: "e8-ordstilling", kap: "Setninger og rettskriving", navn: "Word order", ikon: "S V O", om: "Få ordene på plass, også i spørsmål.",
  forklar: () => [
    { t: "Engelske setninger har fast rekkefølge: **subjekt, verb, objekt**.", f: setn([["We", "bla", "subjekt"], ["play", "gronn", "verb"], ["football", "oransje", "objekt"], ["after school", "graa", "når"]]) },
    { t: "På norsk må verbet stå på plass nummer to: «I går **kjøpte** jeg …». På engelsk blir subjektet stående foran verbet.", f: linjer([["Yesterday", ["I", "bla"], ["bought", "gronn"], "a bike."]]) + feilrett([["Yesterday bought I a bike.", "Yesterday I bought a bike."]], { d: 1.6 }) },
    { t: "Småord som <always, never, often> og <usually> står foran hovedverbet, men etter <am/is/are>.", f: linjer([["She", ["never", "lilla"], ["drinks", "gronn"], "coffee."], ["She", ["is", "gronn"], ["never", "lilla"], "late."]]) },
    { t: "Spørsmål trenger et hjelpeverb foran subjektet. Er det ikke noe der fra før, henter du <do>, <does> eller <did>.", f: linjer([["Where", ["do", "oransje"], ["you", "bla"], ["live", "gronn"], "?"], [["Can", "oransje"], ["you", "bla"], ["swim", "gronn"], "?"]]) }
  ], oppgave: grader([[norskSp(ORDSTQ.velg), av(PLASS), norskSp(ORDSTQ.bygg)], [norskSp(ORDSTQ.velg), norskSp(ORDSTQ.bygg), av(PLASS)], [norskSp(ORDSTQ.bygg), av(PLASS), norskSp(ORDSTQ.skriv), norskSp(ORDSTQ.velg)], [norskSp(ORDSTQ.skriv), norskSp(ORDSTQ.bygg), av(PLASS)], [norskSp(ORDSTQ.skriv), av(PLASS), norskSp(ORDSTQ.bygg)]]) });

const FORV = bank(`I left my jacket over [there|their|they're]. | there
[It's|Its|Its'] raining again. | its
The dog hurt [its|it's|its'] paw. | itsn
This cake is [too|to|two] sweet for me. | too
[You're|Your|Youre] going to love this song. | youre
Is this [your|you're|youre] phone? | your
[Their|There|They're] house is next to ours. | their
[They're|Their|There] waiting outside. | theyre
She is taller [than|then|that] me. | than
First we ate, and [then|than|that] we went out. | then
I don't know [whether|weather|wether] to laugh or cry. | whether
[Whose|Who's|Whos] jacket is this? | whose
[Who's|Whose|Whos] coming to the party? | whos
We had to [wait|weight|wate] for an hour. | hom
He couldn't [write|right|wright] his own name until he was seven. | hom
I would like a [piece|peace|peice] of cake. | piece
The [weather|whether|wheather] was awful all week. | whether
Please [accept|except|exept] my apology. | accept
Everyone came [except|accept|expect] Tom. | accept
Did you [lose|loose|loss] your keys? | lose
My trousers are too [loose|lose|looze]. | lose
I [definitely|definately|definitly] want to go. | stav
We were [quite|quiet|quit] tired after the match. | quite
Please be [quiet|quite|quit]. The baby is asleep. | quite
Thank you for the [advice|advise|advis]. | advice
I would [advise|advice|advize] you to see a doctor. | advice
It was a good match, but it had no [effect|affect|efect] on the league table. | effect
The noise will [affect|effect|afect] our sleep. | effect
I haven't [heard|herd|heared] that story before. | hom
The [principal|principle|prinsipal] welcomed the new pupils. | hom2
The new shop is [where|were|wear] the bank used to be. | where
[Were|Where|Wear] you at home last night? | were`, {
  there: "<There> = der. Det likner på <here> og <where>, som også handler om sted.", its: "<It's> er kort for <it is> eller <it has>.", itsn: "<Its> uten apostrof betyr «sin» eller «dens».", too: "<Too> = for mye, eller også. <To> = til. <Two> = 2.", youre: "<You're> er kort for <you are>.", your: "<Your> = din eller ditt.", their: "<Their> = deres.", theyre: "<They're> er kort for <they are>.", than: "<Than> brukes når vi sammenligner.", then: "<Then> = så eller da. Det handler om tid.", whether: "<Whether> = om. <Weather> = vær.", whose: "<Whose> = hvem sin.", whos: "<Who's> er kort for <who is>.", hom: "Ordene uttales likt eller nesten likt, men betyr ulike ting.", piece: "<Piece> = stykke (husk <a piece of pie>). <Peace> = fred.", accept: "<Accept> = godta. <Except> = unntatt.", lose: "<Lose> (én o) = miste eller tape. <Loose> (to o-er) = løs.", stav: "Husk ordet <finite> inni: <de-finite-ly>.", quite: "<Quite> = ganske. <Quiet> = stille.", advice: "<Advice> med c er substantivet, <advise> med s er verbet.", effect: "<Affect> er oftest verbet (å påvirke), <effect> er substantivet (virkning).", hom2: "<The principal> er rektor. <A principle> er et prinsipp.", where: "<Where> = hvor. Det likner på <here>.", were: "<Were> er fortid av <are>." }, "Bytt ut ordet med den lange formen eller den norske betydningen. Passer det?");
const STAVE = L(`because|becouse,becuase|fordi
friend|freind,frend|venn
believe|beleive,belive|tro
people|poeple,peaple|folk
beautiful|beautifull,beutiful|vakker
different|diffrent,differnt|forskjellig
until|untill,untile|inntil
tomorrow|tommorow,tomorow|i morgen
which|wich,whitch|hvilken
address|adress,addres|adresse
receive|recieve,receve|motta
really|realy,reelly|virkelig
interesting|intresting,interresting|interessant
separate|seperate,separat|atskilt
necessary|neccessary,necesary|nødvendig
embarrassed|embarassed,embarrased|flau
business|bussiness,buisness|forretning
government|goverment,governement|regjering
favourite|favorit,favurite|favoritt
language|langauge,languge|språk
though|thougt,thou|selv om
through|trough,throught|gjennom
thought|tought,throught|tanke, tenkte
weird|wierd,weard|merkelig
library|libary,librery|bibliotek
environment|enviroment,environement|miljø
knowledge|knowlege,nowledge|kunnskap
beginning|begining,beggining|begynnelse
argument|arguement,argumant|argument
successful|succesful,successfull|vellykket
restaurant|restaurent,resturant|restaurant
a lot|alot,allot|mye`).map(x => x.split("|"));
const stavevalg = (r, n) => { const [ok, f, no] = r.av(vindu(STAVE, n, 14)); return V(`Hvordan staves ordet for «${no}»?`, ok, f.split(","), `<${ok}> betyr **${no}**.${/ei|ie/.test(ok) ? " Regelen <i before e, except after c> hjelper ofte (<believe>, men <receive>). <Weird> er et unntak." : ""}`, { ...EN, hint: "Se for deg ordet, og si det sakte." }); };
const stavehor = (r, n) => { const [ok, , no] = r.av(vindu(STAVE, n, 14)); return TE(`Lytt, og skriv ordet du hører. Det betyr «${no}».`, ok, `<${ok}> betyr **${no}**.`, { ...EN, ...hor(ok, `Skriv på engelsk: ${no} (${ok[0]}…)`), hint: `Ordet begynner på **${ok[0]}** og har ${ok.replace(" ", "").length} bokstaver.` }); };
ferd({ id: "e8-rettskriving", kap: "Setninger og rettskriving", navn: "Commonly confused words", ikon: "its", om: "There, their, they're og andre ord som blandes.",
  forklar: () => [
    { t: "Noen ord uttales likt, men skrives ulikt. Stavekontrollen finner dem ikke, for alle er ekte ord.", f: bokser([["there", "der: <over there>", "bla"], ["their", "deres: <their house>", "oransje"], ["they're", "de er: <they're late>", "gronn"]]) },
    { t: "Apostrofen betyr at noe er tatt bort. Kan du bytte med <it is>, skal det være <it's>.", f: linjer([[["It's", "gronn", "it is"], "raining."], ["The dog hurt", ["its", "bla", "sin"], "paw."]]) },
    { t: "Lag deg små huskeregler. De virker.", f: bokser([["a piece of pie", "<Piece> har <pie> inni seg. <Peace> er fred.", "bla"], ["lose an o", "<Lose> har mistet en o. <Loose> er løs og har to.", "oransje"], ["then = time", "<Then> handler om tid. <Than> sammenligner.", "gronn"]]) },
    { t: "Les teksten din høyt til slutt, og se spesielt etter disse ordene.", f: feilrett([["Your going to love it.", "You're going to love it."], ["He is taller then me.", "He is taller than me."]]) }
  ], oppgave: grader([[B.fyll(FORV), B.velg(FORV), stavevalg], [B.fyll(FORV), B.finn(FORV), stavevalg, stavehor], [B.fylle(FORV), B.finn(FORV), stavehor, B.velg(FORV), stavevalg], [B.fylle(FORV, 3), B.flere(FORV), stavehor, B.rett(FORV)], [B.rett(FORV), B.fylle(FORV, 4), B.flere(FORV), stavehor]]),
  rask: (r, n) => { const [ok, f, no] = r.av(vindu(STAVE, n, 16)); return { q: `«${no}» på engelsk`, svar: ok, feil: f.split(",") }; } });

/* ---------- Tegnsetting ----------  feil versjon | riktig | også riktig | regel */
const TEGNS = L(`i live in oslo. | I live in Oslo. | stor
my birthday is in june. | My birthday is in June. | stor
We speak norwegian and english at home. | We speak Norwegian and English at home. | stor
Whats your name? | What's your name? | apo
Can you help me. | Can you help me? | spm
See you on monday! | See you on Monday! | stor
This is Emmas room. | This is Emma's room. | eie
We dont know the answer. | We don't know the answer. | apo
I bought apples bananas and milk. | I bought apples, bananas and milk. = I bought apples, bananas, and milk. | liste
My friend lives in london. | My friend lives in London. | stor
Its a lovely day. | It's a lovely day. | apo
If you are tired you should go to bed. | If you are tired, you should go to bed. | ledd
However I don't agree. | However, I don't agree. | ledd
The boys jackets are wet. There are five boys. | The boys' jackets are wet. There are five boys. | eiefl
Yes I would like some tea. | Yes, I would like some tea. | ledd
"Where are you" she asked. | "Where are you?" she asked. = 'Where are you?' she asked. | sitat
He said, I am hungry. | He said, "I am hungry." = He said, 'I am hungry.' = He said: "I am hungry." = He said: 'I am hungry.' | sitat
The childrens books are on the shelf. | The children's books are on the shelf. | eie
Tom my best friend moved to Bergen. | Tom, my best friend, moved to Bergen. | innskudd
Shes read the book but she hasn't seen the film. | She's read the book, but she hasn't seen the film. = She's read the book but she hasn't seen the film. | apo
When we got home the dog was asleep. | When we got home, the dog was asleep. | ledd
My uncle who lives in Spain is a pilot. I have only one uncle. | My uncle, who lives in Spain, is a pilot. I have only one uncle. | innskudd
We visited rome paris and madrid. | We visited Rome, Paris and Madrid. = We visited Rome, Paris, and Madrid. | liste
"I can't come," he said "because I'm ill." | "I can't come," he said, "because I'm ill." = 'I can't come,' he said, 'because I'm ill.' | sitat`).map(x => { const [feil, ok, k] = del(x); return { feil, ok: ok.split(" = "), regel: { stor: "Setninger, navn, språk, ukedager og måneder har stor forbokstav på engelsk. Ordet <I> er alltid stort.", apo: "Apostrofen viser hvor bokstaver er tatt bort: <don't = do not>, <it's = it is>.", spm: "Spørsmål slutter med spørsmålstegn.", eie: "Når én eier noe, brukes <'s>. Uregelmessige flertall som <children> får også <'s>.", eiefl: "Er det flere eiere, og ordet alt slutter på s, settes bare apostrofen til: <the boys' jackets>.", liste: "Sett komma mellom tingene i en liste. Komma foran <and> er valgfritt.", ledd: "Sett komma etter det som står foran hovedsetningen.", sitat: "Det som blir sagt, står i anførselstegn. Tegnet som hører til sitatet, står inni.", innskudd: "Tillegg som kan tas bort, får komma på begge sider." }[k] }; });
TEGNS.forEach(x => { if (!x.regel) throw new Error("Tegn: " + x.feil); });
const TG = {
  skriv: (r, n) => { const x = r.av(vindu(TEGNS, n, 12)); return TE("Rett store bokstaver og tegn. Skriv hele teksten riktig.", x.ok, [{ t: `<${x.ok[0].replace(/(^|\s)"/g, "$1“").replace(/"/g, "”")}>` }, { t: x.regel }], { ...EN, noye: true, start: x.feil, hint: "Se etter navn, spørsmål, forkortelser og steder der du trekker pusten." }); },
  velg: (r, n) => { const x = r.av(vindu(TEGNS, n, 12)), o = x.ok[0], f2 = [o.replace(/'(s|t)\b/, "$1'"), o.replace(/,/, ""), o.toLowerCase(), o.replace(/[.?!]$/, ",")].filter(y => y !== o && y !== x.feil && !x.ok.includes(y)); return V("Hvilken er skrevet riktig?", o, [x.feil, ...r.trekk([...new Set(f2)], 2)], [{ t: x.regel }], { ...EN, hint: "Sammenlign alternativene tegn for tegn." }); }
};
const TEGNSPM = spm(`f Hvilke ord skal ha stor forbokstav på engelsk? | tuesday ; april ; french | summer ; breakfast ; school || Ukedager, måneder og språk har stor forbokstav på engelsk, men ikke årstider.
f Hvilke ord skal **ikke** ha stor forbokstav midt i en setning? | winter ; teacher ; football | saturday ; spanish ; december || Årstider, yrker og idretter har liten forbokstav.
B Hva betyr <my sister's friends>? | the friends of one sister | the friends of several sisters | my sister and her friends || Apostrofen står foran s: én søster.
B Hva betyr <my sisters' friends>? | the friends of two or more sisters | the friends of one sister | my sister is a friend || Apostrofen står etter s: flere søstre.
B Hva er <we'll> kort for? | we will | we well | we all || <'ll> er kort for <will>.
B Hva er <she'd> kort for i <She'd like some tea>? | she would | she had | she did || Foran <like> er det <would>.
B Hva er <he's> kort for i <He's finished his homework>? | he has | he is | he was || Foran partisipp som <finished> med objekt er det <has>.
B Hvor skal kommaet stå? <After the match we went home.> | after "match" | after "we" | after "went" || Komma etter det som står foran hovedsetningen.
N Hva er forskjellen på <Let's eat, Grandma!> og <Let's eat Grandma!>? | Kommaet viser at man snakker **til** bestemor | Ingen forskjell | Den første er et spørsmål | Den andre er mer høflig || Uten komma blir bestemor middagen. Komma skiller ut den man snakker til.
c Skal ordet ha stor eller liten forbokstav på engelsk? | Stor: friday ; norwegian ; august ; ireland / Liten: autumn ; doctor ; guitar ; uncle || Navn på dager, måneder, språk og land har stor forbokstav.
p Koble kortformen til den lange formen. | won't = will not / can't = cannot / they've = they have / I'd = I would || <Won't> er litt uregelmessig: <will not> → <won't>.
p Koble kortformen til den lange formen. | who's = who is / let's = let us / shouldn't = should not / you'll = you will || Apostrofen står der bokstavene mangler.`);
ferd({ id: "e8-tegnsetting", kap: "Setninger og rettskriving", navn: "Punctuation and capitals", ikon: ", . '", om: "Store bokstaver, komma, apostrof og anførselstegn.",
  forklar: () => [
    { t: "Engelsk bruker **stor forbokstav** oftere enn norsk: ukedager, måneder, språk, nasjonaliteter og ordet <I>.", f: spalter([["Norsk", "bla", ["på mandag", "i juni", "norsk", "jeg"]], ["English", "gronn", ["<on Monday>", "<in June>", "<Norwegian>", "<I>"]]]) },
    { t: "**Apostrofen** har to jobber. Den viser at bokstaver er borte, og den viser hvem som eier.", f: linjer([[["don't", "bla", "do not"], ["it's", "bla", "it is"]], [["Mia's bike", "oransje", "én eier"], ["the boys' bikes", "oransje", "flere eiere"]]]) },
    { t: "**Kommaet** skiller ting i en liste, og det som står foran hovedsetningen.", f: linjer([["I bought apples", [",", "rod"], "pears and milk."], ["When we got home", [",", "rod"], "the dog was asleep."]]) },
    { t: "Et komma kan endre hele meningen.", f: feilrett([["Let's eat Grandma!", "Let's eat, Grandma!"]]) }
  ], oppgave: grader([[TG.velg, av(TEGNSPM), TG.skriv], [TG.velg, TG.skriv, av(TEGNSPM)], [TG.skriv, TG.velg, av(TEGNSPM)], [TG.skriv, av(TEGNSPM), TG.velg], [TG.skriv, TG.velg, TG.skriv, av(TEGNSPM)]]) });
}
