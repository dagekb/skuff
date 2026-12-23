/* Stjernereisen: engelsk, 9. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-9.js. */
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

/* ============================================================ ORDFORRÅD ============================================================ */
const kSam = bank(`In a democracy, people can [vote|elect|voting] in free elections. | vote
The government has to [pass|do|go] a new law before the summer. | pass
Many young people [take part|take place|take care] in demonstrations. | part
We should [respect|expect|inspect] other people's opinions. | resp
The two parties finally [reached|arrived|caught] an agreement. | reach
Some people [break|crash|lose] the law without knowing it. | break
You can [sign|write under|subscribe] a petition to support the cause. | sign
Everyone has the right [to|for|at] an education. | right
She was elected [mayor|the mayor person|like mayor] last autumn. | mayor
The city [raised|rose|arose] taxes to pay for new schools. | raise
He [stood up|stood off|stood on] for the new boy when the others laughed. | stand
They are fighting [for|on|to] equal pay. | for
The charity [raises|rises|lifts up] money for people without homes. | raise
We all have to [obey|follow after|listen] the rules in traffic. | obey`, {
  vote: "Man **stemmer**: <vote>. Man velger noen: <elect somebody>.", pass: "Å vedta en lov heter <pass a law>.", part: "<Take part in> = delta i. <Take place> = finne sted.", resp: "<Respect> = respektere, <expect> = forvente, <inspect> = undersøke.", reach: "Fast uttrykk: <reach an agreement>.", break: "Fast uttrykk: <break the law>.", sign: "Å skrive under heter <sign>.", right: "Retten til noe: <the right to something>.", mayor: "Etter <elected> står tittelen uten artikkel når bare én kan ha den.", raise: "<Raise> har objekt: Noen hever eller samler inn noe. <Rise> betyr å stige av seg selv.", stand: "<Stand up for somebody> = forsvare noen.", for: "<Fight for> = kjempe for.", obey: "<Obey the rules>: ingen preposisjon." }, "Lær verbet sammen med ordet det hører til.");
gloser({ id: "e9-samfunn", kap: "Ord og uttrykk", navn: "Society and democracy", ikon: "Soc", om: "Valg, lover, rettigheter og det å leve sammen.",
  forklar: () => [
    { t: "Når du skal si hva du mener om samfunnet, trenger du ord for **hvem som bestemmer**, og hvordan.", f: bokser([["citizens", "Borgerne stemmer ved valg: <they vote in an election>.", "bla"], ["parliament", "De folkevalgte lager lovene: <they pass laws>.", "oransje"], ["the government", "Regjeringen styrer landet: <it runs the country>.", "gronn"], ["the courts", "Domstolene avgjør om loven er brutt: <they judge>.", "lilla"]]) },
    { t: "Pass på <politics>, <policy> og <politician>. De likner, men er tre forskjellige ting.", f: tab([["English", "Norsk"], ["<politics>", "politikk (generelt)"], ["<a policy>", "en politikk, en bestemt plan"], ["<a politician>", "en politiker"], ["<political>", "politisk"]]) },
    { t: "<Raise> eller <rise>? Har verbet et objekt, bruker du <raise>.", f: linjer([["They", ["raise", "bla", "hever noe"], "taxes."], ["Prices", ["rise", "oransje", "stiger selv"], "."]]) },
    { t: "Vanlig feil: <The most people> finnes ikke når du mener «de fleste».", f: feilrett([["The most people agree.", "Most people agree."], ["My aunt is a political.", "My aunt is a politician."]]) }
  ] }, `
vote | å stemme | You have to be eighteen to [vote|protest|obey] in most countries. | to choose somebody or something in an election
law | lov | The new [law|vote|crime] says that all bikes must have lights. | an official rule that everybody in a country must follow
citizen | borger | As a [citizen|stranger|tourist] of this country, you have certain rights. | a person who belongs to a country
election | valg | Which party will win the next [election|selection|protest]? | an event where people choose their leaders
government | regjering | The [government|audience|neighbourhood] has promised to build more hospitals. | the group of people who run a country
mayor | ordfører | The town elected a new [mayor|soldier|witness] last week. | the leader of a town or city
tax | skatt | Schools and roads are paid for with [tax|tip|rent] money. | money people pay to the state
crime | forbrytelse, kriminalitet | Stealing a car is a serious [crime|law|duty]. | something that is against the law
prison/jail | fengsel | He was sent to [prison|parliament|poverty] for stealing three cars. | a place where people are locked up as a punishment
equality | likestilling, likhet | She fought for [equality|quality|poverty] between men and women. | when everybody has the same rights and chances
freedom | frihet | [Freedom|Poverty|Violence] of speech means that you can say what you think. | being able to do and say what you want
human rights | menneskerettigheter | The organisation works for [human rights|natural resources|public transport], such as freedom of speech. | basic freedoms that belong to every person
poverty | fattigdom | Too many children grow up in [poverty|property|equality] without enough food. | being poor
homeless | hjemløs | The shelter gives [homeless|careless|priceless] people a bed for the night. | without a place to live
volunteer | å jobbe frivillig | I [volunteer|vote|protest] at the animal shelter once a week without pay. | to work without being paid because you want to help
protest | å protestere | Hundreds of pupils met to [protest|protect|predict] against the closing of their school. | to show in public that you disagree
solve | å løse | Politicians must work together to [solve|sort|serve] this problem. | to find an answer to a problem
issue | sak, problem | Clean water is an important [issue|tissue|tax] in many countries. | a topic or a problem that people discuss
responsibility | ansvar | Taking care of the city is everybody's [responsibility|possibility|ability]. | something you have a duty to take care of
diversity | mangfold | The [diversity|difficulty|capacity] in our town means that you hear twenty languages at the bus stop. | many different kinds of people or things together
immigrant | innvandrer | My grandfather was an [immigrant|emperor|opponent] who came to Norway from Chile. | a person who comes to live in a new country
refugee | flyktning | A [refugee|referee|volunteer] has had to leave home because of war. | a person who has escaped from war or danger
prejudice | fordommer | If you judge people before you meet them, that is [prejudice|justice|privilege]. | an unfair opinion about people you don't know
discriminate | å diskriminere | It is illegal to [discriminate|celebrate|communicate] against people because of their religion. | to treat somebody worse because of who they are
judge | dommer (i retten) | The [judge|mayor|witness] decided that the man was not guilty. | the person who decides in a court
guilty | skyldig | The jury found her not [guilty|grateful|loyal], and she could go home. | having done something wrong or illegal
witness | vitne | The police spoke to a [witness|weakness|citizen] who had seen the accident. | a person who saw something happen
minority | minoritet | Sámi speakers are a [minority|majority|authority] in Norway. | the smaller part of a group
majority | flertall | A [majority|minority|mayor] of the class, 20 out of 26, wanted the trip. | more than half of a group
constitution | grunnlov | The Norwegian [constitution|competition|institution] was signed on 17 May 1814. | the most important law of a country
welfare | velferd | Free schools and hospitals are part of the [welfare|warfare|farewell] state. | help from the state to people who need it
influence | å påvirke | Advertising can [influence|introduce|interrupt] what we buy. | to change how somebody thinks or acts`, `
Verbs | solve, discriminate, protest, influence, encourage, share
Words about the law | crime, prison, court, guilty, trial, constitution
Words about elections | election, majority, ballot, campaign, party, polling station
People | citizen, immigrant, refugee, neighbour, tourist, stranger`, [B.fyll(kSam), B.velg(kSam), B.finn(kSam)]);

const kJob = bank(`She [applied for|applied on|searched after] a job at the harbour. | apply
He [makes|does|takes] a lot of money as a diver. | makem
I [earn|win|spare] 140 kroner an hour. | earn
Could we [make|do|hold] an appointment for Thursday? | makea
My mother works [as|like|by] a nurse. | as
The company [employs|works|occupies] two hundred people. | employ
He was [fired|fried|thrown] because he was always late. | fired
She [runs|drives|leads on] her own business. | run
I can't [afford|effort|pay] a new bike right now. | afford
They [spend|use|give] too much money on clothes. | spend
We [save|spare|rescue] 500 kroner every month for the holidays. | save
He is [in charge of|in charge for|on charge of] the kitchen. | charge
You must be [good at|good in|good on] working with others. | good
I am [responsible for|responsible of|responsible to do] the cash register. | resp`, {
  apply: "Å søke på en jobb: <apply for a job>.", makem: "Fast uttrykk: <make money>.", earn: "Lønn **tjener** man: <earn>. <Win> brukes om premier og kamper.", makea: "Fast uttrykk: <make an appointment>.", as: "<Work as> = jobbe som. <Like> brukes om noe som likner.", employ: "<Employ> = ha ansatt.", fired: "<Be fired> = få sparken.", run: "Å drive en bedrift: <run a business>.", afford: "<Can't afford> = har ikke råd til. Ikke noe <to> foran substantivet.", spend: "Penger og tid **brukes**: <spend>.", save: "Å spare penger: <save money>.", charge: "<Be in charge of> = ha ansvaret for.", good: "<Good at> + <-ing>.", resp: "<Responsible for> = ansvarlig for." }, "Er dette et fast uttrykk du har sett før?");
gloser({ id: "e9-jobb", kap: "Ord og uttrykk", navn: "Work and money", ikon: "Job", om: "Søke jobb, tjene og bruke penger.",
  forklar: () => [
    { t: "Norsk bruker «jobb» om nesten alt. Engelsk skiller mellom flere ord.", f: tab([["English", "Betyr"], ["<job>", "en bestemt stilling"], ["<work>", "arbeid (kan ikke telles)"], ["<career>", "karriere, hele yrkeslivet"], ["<shift>", "vakt, skift"]]) },
    { t: "«Å tjene», «å vinne» og «å fortjene» er tre verb. Norske elever blander dem ofte.", f: linjer([["I", ["earn", "bla", "tjener"], "200 kroner an hour."], ["I", ["won", "oransje", "vant"], "a prize."], ["You", ["deserve", "gronn", "fortjener"], "a break."]]) },
    { t: "Penger og tid **brukes** med <spend>. <Use> er for ting.", f: feilrett([["I use all my money on games.", "I spend all my money on games."], ["She works like a teacher.", "She works as a teacher."]]) },
    { t: "I et jobbintervju forteller du hva du **kan**, og viser det med et eksempel.", f: prat("Interviewer: Why should we choose you?\nYou: I'm good at working with others. Last summer I helped to run a café at a festival.") }
  ] }, `
salary | lønn (fast, per måned) | Her monthly [salary|celery|battery] is paid on the 12th. | the fixed amount of money you get for your job
wage | timelønn | The minimum [wage|page|stage] has gone up by ten kroner an hour. | money you get per hour or day of work
employee | ansatt | Every [employee|employer|customer] gets a free lunch at work. | a person who works for a company
employer | arbeidsgiver | My [employer|employee|classmate] pays me on the last day of the month. | the person or company you work for
part-time | deltid | She has a [part-time|full-time|first-time] job on Saturdays only. | working only some of the hours of a normal week
colleague | kollega | I share an office with a [colleague|college|cottage]. | a person you work with
customer | kunde | The [customer|costume|counter] wanted to return a pair of shoes. | a person who buys something
experience | erfaring | You need [experience|experiment|entertainment] to get this job, so start with a summer job. | what you have learned by doing something
interview | intervju | She wore a clean shirt to the job [interview|review|holiday]. | a meeting where you are asked questions
skilled | dyktig, faglært | A [skilled|killed|spoiled] carpenter can build a staircase in two days. | very good at a job because of training
qualification | kvalifikasjon | A driving licence is a useful [qualification|quotation|question] for this job. | an exam or skill you need for a job
apply for | å søke på | You can [apply for|look after|turn into] the job online. | to ask for a job, usually in writing
résumé/CV/resume | CV | Send your [résumé|receipt|recipe] together with a short letter. | a list of your education and jobs
hire | å ansette | They want to [hire|fire|retire] three new drivers because they are so busy. | to give somebody a job
quit/resign | å si opp | He decided to [quit|quiet|quite] his job and travel. | to leave your job because you want to
unemployed | arbeidsledig | When the factory closed, 300 people became [unemployed|exhausted|employed]. | without a job
retire | å gå av med pensjon | Grandad will [retire|require|repair] when he turns 67. | to stop working because of your age
income | inntekt | Their only [income|outcome|expense] comes from the farm. | all the money you get
expense | utgift | The rent is our biggest [expense|income|experience]. | something you have to pay for
debt | gjeld | He borrowed too much and ended up in [debt|doubt|charge]. | money that you owe somebody
budget | budsjett | Make a [budget|bucket|basket] so that you know where the money goes. | a plan for how to use your money
afford | å ha råd til | We can't [afford|effort|affect] a holiday this year. | to have enough money for something
bargain | røverkjøp | Ten pounds for a winter coat? What a [bargain|burden|barrier]! | something that is much cheaper than normal
refund | refusjon, penger tilbake | The shirt had a hole in it, so I asked for a [refund|refuge|reward]. | money you get back when you return something
bill | regning | The electricity [bill|ball|bell] was very high in January. | a paper that says how much you have to pay
loan | lån | They got a [loan|lawn|load] from the bank to buy a flat. | money you borrow and must pay back
invest | å investere | She wants to [invest|invent|invite] in a small bakery. | to put money into something so that it can grow
apprentice | lærling | As an [apprentice|audience|applicant], you learn the trade while you work. | a person who learns a job by working
shift | vakt, skift | Nurses often work the night [shift|ship|shelf]. | a period of work, for example from seven to three
overtime | overtid | They worked [overtime|sometime|part-time] to finish the ship before Christmas. | extra hours at work
reliable | pålitelig | He is [reliable|terrible|available]: he always does what he promises. | somebody you can trust
demanding | krevende | Being a chef is a [demanding|boring|relaxing] job with long days and high speed. | needing a lot of time and energy`, `
Verbs | hire, retire, quit, apply, employ
Adjectives | reliable, demanding, unemployed, skilled, ambitious, part-time
Nouns about money | salary, loan, debt, budget, refund, income, expense
People at work | colleague, employer, employee, apprentice, customer, manager`, [B.fyll(kJob), B.velg(kJob), B.finn(kJob)]);

const kMed = bank(`I read [an interesting article|an interesting article text|a interesting article] about it online. | art
The story was [on|at|to] the news last night. | news
The news [is|are|were] not always good. | newsis
The photo went [viral|virus|virally] in a few hours. | viral
Who [wrote|made|set] the review in the paper? | wrote
She [posted|sat out|laid] a picture of her lunch. | post
The advert is [aimed at|aimed on|aimed for to] teenagers. | aimed
The show is [broadcast|broadcasted out|sended] live from Belfast. | cast
Don't believe [everything|every|all what] you read online. | every
He [subscribes to|subscribes on|abonnes on] three podcasts. | sub
The film is based [on|of|from] a true story. | based
[According to|After what|By] the article, sales have doubled. | acc`, {
  art: "<An> foran vokallyd: <an interesting article>.", news: "<On the news> = på nyhetene.", newsis: "<News> ser ut som flertall, men er entall: <The news is …>", viral: "<Go viral> = spre seg fort på nett.", wrote: "Tekster skrives: <write a review>.", post: "<Post> er både substantiv og verb.", aimed: "<Aimed at> = rettet mot.", cast: "<Broadcast> er likt i alle former.", every: "«Alt» alene er <everything>. <Every> må ha et substantiv etter seg: <every word>.", sub: "<Subscribe to> = abonnere på.", based: "<Based on> = basert på.", acc: "<According to> = ifølge. Bruk det når du viser til en kilde." }, "Se på det lille ordet etter verbet. Hører de sammen?");
gloser({ id: "e9-media", kap: "Ord og uttrykk", navn: "Media and advertising", ikon: "Med", om: "Nyheter, reklame og sosiale medier.",
  forklar: () => [
    { t: "Nyhetsspråk har egne ord. Med dem kan du snakke om **hvordan** noe er fortalt, ikke bare hva som skjedde.", f: spalter([["Parts", "bla", ["<headline>: overskrift", "<caption>: bildetekst", "<article>: artikkel"]], ["People", "oransje", ["<journalist>", "<editor>: redaktør", "<source>: kilde"]], ["Tricks", "rod", ["<clickbait>: klikkagn", "<exaggerate>: overdrive"]]]) },
    { t: "Reklame vil at du skal **føle** noe før du tenker. Kjenner du knepene, ser du dem med en gang.", f: bokser([["Everybody has one!", "Gruppepress: Du skal være redd for å stå utenfor.", "rod"], ["Only today!", "Hastverk: Du skal ikke rekke å tenke deg om.", "oransje"], ["Recommended by a star", "Kjendis: Du stoler på noen du liker.", "bla"]]) },
    { t: "<News> og <information> ser ut som flertall eller noe man kan telle. Det er de ikke.", f: feilrett([["The news are bad.", "The news is bad."], ["I read a news.", "I read a piece of news."]]) },
    { t: "Vis alltid hvor du har noe fra. <According to …> er uttrykket du trenger.", f: linjer([[["According to", "gronn", "ifølge"], "the article, prices will rise."]]) }
  ] }, `
headline | overskrift | The [headline|deadline|headache] was in huge letters on the front page. | the title of a news story
advertisement/advert | reklame, annonse | The [advertisement|adventure|advantage] showed a car on an empty road. | a text, picture or film that tries to sell something
audience | publikum | The whole [audience|author|editor] clapped for five minutes. | the people who watch or listen to something
journalist/reporter | journalist | The [journalist|specialist|tourist] wrote about the storm in Monday's newspaper. | a person who writes or tells the news
editor | redaktør | The [editor|actor|visitor] decided which story to put on the front page. | the person who decides what a newspaper prints
article | artikkel | She wrote an [article|obstacle|uncle] about bees for the school paper. | a text in a newspaper or magazine
review | anmeldelse | The [review|preview|view] said that the acting was weak. | a text that gives an opinion about a film, book or game
comment | kommentar | Someone left a kind [comment|cement|moment] under the video. | something you say or write about something
follower | følger | She got her thousandth [follower|flower|fellow] today. | a person who chooses to see your posts
viewer | seer | One [viewer|voter|winner] wrote to complain about the sound in the programme. | a person who watches TV or a video
entertain | å underholde | The clown tried to [entertain|contain|maintain] the children while they waited. | to keep people interested and amused
persuade | å overtale | Adverts try to [persuade|pursue|perform] us to buy things. | to make somebody do or believe something
exaggerate | å overdrive | Don't [exaggerate|celebrate|separate]: there weren't thousands of people, only fifty. | to say that something is bigger or better than it is
reliable source | pålitelig kilde | A [reliable source|celebrity gossip|loud advert] gives names, dates and facts you can check. | someone or something that gives correct information
fake | falsk | The photo was [fake|fame|fair]: the building doesn't exist. | not real, but made to look real
rumour/rumor | rykte | It's only a [rumour|humour|honour], so nobody knows if it is true. | a story people tell that may not be true
gossip | sladder | That magazine is full of [gossip|goods|gospel] about celebrities. | talk about other people's private lives
fame | berømmelse | He never wanted [fame|shame|flame], only to make music. | being known by many people
privacy | privatliv | Turn off the location to protect your [privacy|piracy|property]. | being able to keep your life to yourself
misleading | villedende | The graph is [misleading|leading|pleasing], because it starts at 90 and not at zero. | giving the wrong idea
sponsor | å sponse | A sports shop will [sponsor|spoil|suspect] the team this year. | to pay for something in order to be seen
target group | målgruppe | Young parents are the [target group|control group|rock group] for this advert. | the people an advert wants to reach
broadcast | å sende (på TV, radio) | The match will be [broadcast|forecast|overcast] live on Saturday. | to send out a programme on TV or radio
subscribe | å abonnere | You can [subscribe|describe|prescribe] to the channel for free. | to sign up to get something regularly
content | innhold | She makes [content|contact|contest] about cooking for young people. | what a video, text or website contains
trustworthy | til å stole på | Is this website [trustworthy|trendy|tasty], or is it trying to sell something? | something or somebody you can believe
bias | partiskhet, slagside | An article that only shows one side has a clear [bias|basis|base]. | when someone favours one side unfairly
censorship | sensur | In a country with [censorship|friendship|leadership], newspapers can't print what they want. | when the state decides what people may say or read
influencer | påvirker | The [influencer|influenza|engineer] was paid to show her followers the new phone. | a person who is paid to recommend things online
fact-check | å faktasjekke | Always [fact-check|unpack|kidnap] a story before you share it. | to find out if something is true
manipulate | å manipulere | It is easy to [manipulate|congratulate|calculate] a photo with a phone. | to change something in a clever way to trick people
anonymous | anonym | The letter was [anonymous|enormous|nervous], so we don't know who wrote it. | without a name`, `
Verbs | entertain, persuade, exaggerate, subscribe, broadcast, manipulate
People | journalist, editor, viewer, follower, influencer, author
Parts of a newspaper | headline, article, advertisement, review, caption, front page
Warning signs | fake, misleading, bias, rumour, gossip, clickbait`, [B.fyll(kMed), B.velg(kMed), B.finn(kMed)]);

/* ============================================================ KOLLOKASJONER, UTTRYKKSVERB OG NYANSER ============================================================ */
const KOL = bank(`I have to [make|do|take] my bed before breakfast. | make
Can you [do|make|have] the dishes tonight? | do
She [took|made|did] a photo of the sunset. | take
We [had|took|did] a great time at the concert. | have
[Pay|Give|Make] attention to the road! | pay
He [told|said|spoke] me a funny story. | tell
You should [tell|say|talk] the truth. | tell | = speak
There was [heavy|strong|thick] rain all night. | heavy | = hard / a lot of
It was cold, and there was a [strong|heavy|thick] wind. | strong
She has a [strong|powerful|big] Scottish accent. | strong | = thick / heavy
I drank a cup of [strong|heavy|powerful] coffee. | strong
They [made|did|put] a decision after an hour. | make | = took / reached / came to
It [makes|does|gives] no difference to me. | make
Could you [do|make|give] me a favour? | do
Let's [take|make|do] a break. | take | = have
He [caught|got hold|took] a cold last week. | catch | = got / had
The two teams [shook|gave|pressed] hands after the match. | shake
You must [keep|hold|have] a secret when you have promised to. | keep
We [set|put|decked] the table before the guests arrived. | set | = laid
[Fast|Quick|Speedy] food is not always cheap. | fast
She had a [quick|fast|rapidly] look at the menu. | quick
I am [fully|heavily|greatly] aware of the problem. | fully | = very / well / deeply / highly / completely
It is [highly|heavily|strongly] unlikely that he will win. | highly | = very / extremely
She was [deeply|highly|strongly] hurt by the comment. | deeply | = very / badly / really
He was [seriously|heavily|strongly] injured in the crash. | seriously | = badly / severely
It was a [narrow|thin|tight] escape: we got out one minute before the roof fell. | narrow | = lucky
The meeting [takes|finds|holds] place on Monday. | take
We don't always [see|look|watch] eye to eye. | see
The company went out of [business|shop|work]. | business
You have to [run|go|make] a risk sometimes. | run | = take`, {
  make: "<Make> brukes når noe nytt blir til: <make a decision, make a mistake, make a cake>. (Unntaket <make your bed> må du bare lære.)", do: "<Do> brukes om arbeid og oppgaver: <do the dishes, do homework, do a favour>.", take: "Fast uttrykk med <take>: <take a photo, take a break, take place>.", have: "<Have> brukes om opplevelser: <have a good time, have lunch>.", pay: "<Pay attention> = følge med.", tell: "<Tell> har en mottaker eller en historie: <tell me, tell a story, tell the truth>.", heavy: "Det heter <heavy rain>, men <a strong wind>.", strong: "<Strong> brukes om vind, kaffe, aksent og følelser.", catch: "<Catch a cold> = bli forkjølet.", shake: "<Shake hands> = håndhilse.", keep: "<Keep a secret> = holde på en hemmelighet.", set: "<Set the table> = dekke bordet. Briter sier også <lay the table>.", fast: "<Fast food> er et fast begrep.", quick: "<Quick> om noe som tar kort tid: <a quick look>. <Fast> om fart: <a fast car>.", fully: "<Fully aware> = fullt klar over.", highly: "<Highly> brukes foran <unlikely, successful, recommended>.", deeply: "<Deeply> brukes om følelser: <deeply hurt>.", seriously: "<Seriously injured> = alvorlig skadet.", narrow: "<A narrow escape> = så vidt unna.", see: "<See eye to eye> = være enige.", business: "<Go out of business> = gå konkurs, legge ned.", run: "<Run a risk> eller <take a risk> = ta en sjanse." }, "Hvilke to ord pleier å stå sammen? Si uttrykket høyt.");
const KOLG = GR(gruppebank(`make | a mistake ; friends ; a cake ; a noise ; a promise ; money ; progress ; an excuse || <Make>: Noe nytt blir til.
do | homework ; the shopping ; a favour ; your best ; research ; the laundry ; damage ; an experiment || <Do>: arbeid, oppgaver og handlinger.
take | a photo ; a break ; a nap ; a seat ; a risk ; part in something ; a deep breath ; advantage of something || <Take>: mange faste uttrykk som må læres.`), { sorter: ["Hvilket verb hører til? Sorter.", "<Which verb goes with these words? Sort them.>"], hvilke: ["Hvilke lager et fast uttrykk med <#>?", "<Which of these make a fixed expression with '#'?>"] }, "Sett verbet foran, og si uttrykket høyt.");
const IDIO9 = PAR(parbank(`a piece of cake = something very easy || Ordrett «et kakestykke».
be over the moon = be extremely happy || Vi sier «i den sjuende himmel».
cost an arm and a leg = be very expensive || Vi sier «koste skjorta».
under the weather = a little ill || «Litt i slappeste laget».
hit the books = start studying hard || Uformelt.
once in a blue moon = almost never || En <blue moon> er sjelden.
get cold feet = become too nervous to do something || Nesten som «få kalde føtter» på norsk.
spill the beans = tell a secret || Vi sier «plapre ut med det».
the last straw = the small thing that makes you lose patience || Vi sier «dråpen som fikk begeret til å renne over».
call it a day = stop working || «Ta kvelden».
bite off more than you can chew = try to do too much || «Ta seg vann over hodet».
be in the same boat = have the same problem as somebody else || Som «i samme båt» på norsk.
add fuel to the fire = make a bad situation worse || «Helle bensin på bålet».
break the ice = make people feel relaxed when they first meet || «Bryte isen».
hit the nail on the head = say exactly the right thing || «Treffe spikeren på hodet».
kill two birds with one stone = solve two problems at once || «Slå to fluer i én smekk».`), { par: ["Hva betyr uttrykket? Koble.", "<Match each expression with its meaning.>"], a: ["Hvilket uttrykk passer?", "<Which expression means this?>"], b: ["Hva betyr uttrykket?", "<What does this expression mean?>"] }, "Bildet er ikke ment bokstavelig. Hva kan det likne på?");
ferd({ id: "e9-kollokasjoner", kap: "Ord og uttrykk", navn: "Words that go together", ikon: "A+B", om: "Make eller do? Strong eller heavy? Og uttrykk som ikke skal tas bokstavelig.",
  forklar: () => [
    { t: "Hvorfor heter det <heavy rain>, men <strong wind>? Det finnes ingen regel. Ordene hører bare sammen, som «lynende sint» på norsk. Det kalles **kollokasjoner**.", f: linjer([[["heavy", "bla"], "rain"], [["strong", "oransje"], "wind"], [["deep", "gronn"], "sleep"]]) },
    { t: "Norsk «gjøre» kan bli både <make> og <do>. En nyttig tommelfingerregel:", f: spalter([["make", "bla", ["noe nytt blir til", "<make a cake>", "<make a mistake>"]], ["do", "oransje", ["arbeid og oppgaver", "<do homework>", "<do the dishes>"]]]) },
    { t: "**Idiomer** kan ikke oversettes ord for ord. Se etter et norsk uttrykk som betyr det samme.", f: tab([["English", "Norsk"], ["<a piece of cake>", "lett som en plett"], ["<cost an arm and a leg>", "koste skjorta"], ["<kill two birds with one stone>", "slå to fluer i én smekk"]]) },
    { t: "Lær aldri et ord alene. Skriv ned ordet sammen med naboen det pleier å ha.", f: feilrett([["We did a decision.", "We made a decision."], ["We had strong rain.", "We had heavy rain."]]) }
  ], oppgave: grader([[B.fyll(KOL), KOLG.sorter(2, 3), IDIO9.par(3), B.velg(KOL)], [B.fyll(KOL), KOLG.sorter(2, 4), IDIO9.b, B.finn(KOL)], [B.fylle(KOL), KOLG.hvilke, IDIO9.par(4), IDIO9.b, B.velg(KOL)], [B.fylle(KOL, 3), KOLG.sorter(3), IDIO9.a, B.finn(KOL), B.rett(KOL)], [B.fylle(KOL, 4), KOLG.sorter(4, 2), IDIO9.par(5), B.rett(KOL), IDIO9.a]]) });

const PHR = bank(`Please [turn off|turn out of|turn down off] the lights before you leave. | off
I [get up|get over|get into] at seven every day. | getup
Can you [look after|look into|look up] my cat while I'm away? | lafter
I'm [looking for|looking after|looking up] my keys. Have you seen them? | lfor
Don't [give up|give in to|give away]! You're almost there. | giveup
[Put on|Put off|Put down] a coat. It's freezing. | puton
We [ran out of|ran into|ran away] milk, so I went to the shop. | runout
I [grew up|grew out|grew on] in a small village. | grow
He [found out|found up|found on] the truth last year. | find
She [takes after|takes off|takes over] her father: they have the same laugh. | takeaft
The plane [took off|took up|took over] an hour late. | takeoff
I [look forward to|look forward for|look forward] seeing you. | lft
They had to [call off|call up|call for] the match because of the storm. | calloff
Could you [turn down|turn up|turn on] the music? It's too loud. | down | = turn off
We [get along|get away|get over] well, even if we are very different. | along | = get on
He [made up|made out|made for] the whole story. None of it was true. | makeup | = invented
I need to [catch up on|catch on to|catch out] my homework after being ill. | catchup | = catch up with
She [came up with|came across with|came down with] a brilliant idea. | cameup | = had / got
I can't [put up with|put up to|put down with] this noise any longer. | putup | = stand / take
Smoking is bad for you. You should [cut down on|cut off on|cut out for] it. | cut | = cut back on
The car [broke down|broke up|broke in] in the middle of the bridge. | brdown
Someone [broke into|broke out of|broke up with] our house and stole the TV. | brinto
I [came across|came into|came over] an old photo in a book. | across | = found
They [put off|put out|put on] the meeting until next week. | putoff | = postponed / moved
She [turned down|turned into|turned over] the job because it was too far away. | tdown | = said no to
It took him weeks to [get over|get into|get by] the flu. | over
My brother always [shows off|shows around|shows in] in front of visitors. He tells them how strong he is. | show
He didn't [show up|show off|show in], so we left without him. | showup | = turn up / come`, {
  off: "<Turn off> = slå av.", getup: "<Get up> = stå opp.", lafter: "<Look after> = passe på.", lfor: "<Look for> = lete etter.", giveup: "<Give up> = gi opp.", puton: "<Put on> = ta på seg.", runout: "<Run out of> = gå tom for.", grow: "<Grow up> = vokse opp.", find: "<Find out> = finne ut.", takeaft: "<Take after> = likne på (en i familien).", takeoff: "<Take off> = lette (om fly).", lft: "<Look forward to> + <-ing> = glede seg til.", calloff: "<Call off> = avlyse.", down: "<Turn down the music> = skru ned.", along: "<Get along> = komme overens.", makeup: "<Make up> = finne på, dikte opp.", catchup: "<Catch up on> = ta igjen det man har mistet.", cameup: "<Come up with> = komme på (en idé).", putup: "<Put up with> = finne seg i, holde ut.", cut: "<Cut down on> = kutte ned på.", brdown: "<Break down> = slutte å virke (om biler og maskiner).", brinto: "<Break into> = bryte seg inn i.", across: "<Come across> = finne tilfeldig.", putoff: "<Put off> = utsette.", tdown: "<Turn down> = takke nei til.", over: "<Get over> = komme over, bli frisk av.", show: "<Show off> = skryte, vise seg.", showup: "<Show up> = dukke opp." }, "Se på hele setningen. Hva må verbet bety for at den skal henge sammen?");
const PHRM = PAR(parbank(`give up = stop trying
look after = take care of
look for = try to find
find out = discover
put off = do it later
call off = cancel
turn down = say no to
run out of = have nothing left of
get along = be friendly with each other
make up = invent a story
break down = stop working
come across = find by chance
look up to = admire
look down on = think you are better than somebody
take after = be like somebody in your family
put up with = accept something unpleasant
carry on = continue
set off = start a journey
drop out of = leave school before you have finished
pick up = collect somebody or something`), { par: ["Koble uttrykksverbet til betydningen.", "<Match each phrasal verb with its meaning.>"], a: ["Hvilket uttrykksverb betyr dette?", "<Which phrasal verb means this?>"], b: ["Hva betyr uttrykksverbet?", "<What does this phrasal verb mean?>"] }, "Det lille ordet endrer betydningen av verbet.");
const PHO = ombank(`He put on it. | He put it on. | He put on it. | He on put it. || Er objektet et pronomen (<it, them, me>), må det stå **mellom** verbet og det lille ordet.
Turn off it, please. | Turn it off, please. | Turn off it, please. | Off turn it, please. || Pronomen står i midten: <turn it off>.
I look my little sister after. | I look after my little sister. | I look my little sister after. | I after look my little sister. || <Look after> kan ikke deles.
Pick up me at eight. | Pick me up at eight. | Pick up me at eight. | Me pick up at eight. || Pronomen står i midten: <pick me up>.
They called off it. | They called it off. | They called off it. | They it called off. || Pronomen står i midten: <call it off>.
I look forward to see you. | I look forward to seeing you. | I look forward to see you. | I look forward seeing you. || <To> er her en preposisjon, så verbet får <-ing>.
She made up it. | She made it up. | She made up it. | She it made up. || Pronomen står i midten: <make it up>.
I ran it out of. | I ran out of it. | I ran it out of. | I ran out it of. || Med to småord kan uttrykket ikke deles.
We put off it until May. | We put it off until May. | We put off it until May. | We off put it until May. || Pronomen står i midten: <put it off>.
I can't put up it with. | I can't put up with it. | I can't put up it with. | I can't put it up with. || Med to småord kan uttrykket ikke deles.`);
const PHOQ = OM(PHO, { velg: ["Setningen er feil. Hvilken er riktig?", "<This sentence is wrong. Which one is correct?>"], bygg: ["Setningen er feil. Bygg den riktig.", "<This sentence is wrong. Build the correct one.>"], skriv: ["Setningen er feil. Skriv den riktig.", "<This sentence is wrong. Write it correctly.>"] }, "Er objektet et lite ord som <it> eller <me>? Hvor skal det stå?");
const PHOV = { velg: (r, n) => { const x = r.av(PHO); return V([`Hvilken setning er riktig?`, "<Which sentence is correct?>"][+eng(n)], x.svar, x.feil, [{ t: `<${x.svar}>` }, { t: x.regel }], { ...EN, hint: "Hvor står det lille ordet, og hvor står <it>?" }); } };
ferd({ id: "e9-phrasal", kap: "Ord og uttrykk", navn: "Phrasal verbs", ikon: "up", om: "Verb som får ny betydning med et lite ord etter.",
  forklar: () => [
    { t: "Et lite ord kan forandre et verb helt. Det kalles <phrasal verbs>, uttrykksverb. Du hører dem hele tiden i dagligtale.", f: linjer([["look", ["for", "bla", "lete etter"]], ["look", ["after", "gronn", "passe på"]], ["look", ["up to", "oransje", "se opp til"]], ["look", ["forward to", "lilla", "glede seg til"]]]) },
    { t: "Er objektet et **pronomen**, må det stå mellom de to delene.", f: linjer([["Turn", ["off", "bla"], "the light."], ["Turn the light", ["off", "bla"], "."], ["Turn", ["it", "oransje"], ["off", "bla"], "."]]) },
    { t: "Noen kan ikke deles: de med to småord, og noen med preposisjon, som <look after>.", f: feilrett([["I look my sister after.", "I look after my sister."], ["We ran milk out of.", "We ran out of milk."]]) },
    { t: "I formelle tekster velger du ofte ett enkelt ord i stedet.", f: tab([["Uformelt", "Formelt"], ["<put off>", "<postpone>"], ["<find out>", "<discover>"], ["<call off>", "<cancel>"], ["<put up with>", "<tolerate>"]]) }
  ], oppgave: grader([[B.fyll(PHR), PHRM.par(3), PHRM.b, B.velg(PHR)], [B.fyll(PHR), PHRM.par(4), PHRM.a, PHOV.velg], [B.fylle(PHR), PHRM.par(4), PHOV.velg, B.flere(PHR), PHRM.b], [B.fylle(PHR, 3), PHRM.a, PHOQ.bygg, B.velg(PHR), PHRM.par(5)], [B.fylle(PHR, 4), PHOQ.skriv, B.rett(PHR), PHRM.par(5), PHRM.a]]) });

/* Synonymer og nyanser. «svakest < … < sterkest» */
const STYRKE = L(`warm < hot < boiling | temperatur
cool < cold < freezing | temperatur
okay < good < excellent | kvalitet
annoyed < angry < furious | sinne
nervous < scared < terrified | frykt
damp < wet < soaked | hvor vått noe er
small < tiny < microscopic | størrelse
whisper < talk < shout | lydstyrke
walk < jog < sprint | fart
unlikely < likely < certain | sannsynlighet
drizzle < rain < downpour | regn
peckish < hungry < starving | sult
suggest < urge < order | hvor sterkt du ber om noe
breeze < gale < hurricane | vindstyrke`).map(x => { const [a, b] = del(x); return { l: a.split(" < "), hva: b }; });
const styrke = (r, n) => { const x = r.av(vindu(STYRKE, n, 9)); return RE(["Sett ordene i rekkefølge fra svakest til sterkest.", "<Put the words in order from weakest to strongest.>"][+eng(n)], x.l, [{ t: `<${x.l.join(" → ")}>` }, { t: `Ordene beskriver det samme (${x.hva}), men med ulik styrke.` }], { ...EN, hint: "Hvilket ord ville du brukt om det aller verste eller aller største?" }); };
const styrkeV = (r, n) => { const x = r.av(vindu(STYRKE, n, 9)), topp = r.sjanse(.6); return V(["Hvilket ord er " + (topp ? "sterkest" : "svakest") + "?", `<Which word is the ${topp ? "strongest" : "weakest"}?>`][+eng(n)], x.l[topp ? 2 : 0], x.l.filter((_, i) => i !== (topp ? 2 : 0)), `Fra svakest til sterkest: <${x.l.join(" → ")}>`, { ...EN, hint: "Tenk deg ordene på et termometer." }); };
const NYA = bank(`The room was small but [cosy|cramped|poor]. | pos
Twelve people shared one [cramped|cosy|charming] room, and nobody could sleep. | neg
He [strolled|marched|limped] along the beach, enjoying the sunset. | gaa
The soldiers [marched|strolled|wandered] across the square in perfect step. | gaa
She hurt her foot and [limped|strolled|sprinted] home. | gaa
"The baby is asleep," she [whispered|yelled|announced]. | si
"I didn't take your phone," he [insisted|asked|sang]. | si
"I hate Mondays," he [groaned|cheered|whistled]. | si
She [glanced|stared|gazed] quickly at her watch. | se
He [stared|glanced|blinked] at the letter for several minutes. | se
My neighbour is very [curious|nosy|rude]: she loves learning new things. | nys
Our neighbour is [nosy|curious|interested]: he always looks through our windows. | nys
The roses filled the garden with a lovely [scent|stench|stink]. | lukt
The [stench|scent|perfume] from the rubbish made us feel sick. | lukt
He is [confident|arrogant|bossy] and always helps others to believe in themselves. | selv
She is so [arrogant|confident|independent] that she thinks everybody else is stupid. | selv
The black dress was simple and [elegant|flashy|messy]. | stil
I'm trying to be [thrifty|mean|greedy], so I save half of what I earn. | spare
He is so [mean|thrifty|sensible] that he never even buys a gift for his children. | spare
The old house had a certain [charm|gloom|stench] that made us feel at home. | pos`, {
  pos: "Ordet har en **positiv** klang, og det passer med resten av setningen.", neg: "Ordet har en **negativ** klang: Det er for trangt.", gaa: "<Stroll> = spasere rolig, <march> = marsjere, <limp> = halte, <wander> = vandre uten mål.", si: "Verbet forteller **hvordan** noe ble sagt.", se: "<Glance> = kaste et blikk på, <stare> = stirre lenge.", nys: "<Curious> er nysgjerrig på en fin måte. <Nosy> er å snoke.", lukt: "<Scent> og <perfume> er gode lukter. <Stench> og <stink> er vond lukt.", selv: "<Confident> = trygg på seg selv. <Arrogant> = innbilsk.", stil: "<Elegant> er stilrent. <Flashy> er glorete.", spare: "<Thrifty> = sparsommelig (positivt). <Mean> = gjerrig (negativt)." }, "Er situasjonen positiv eller negativ? Velg ordet med samme klang.");
const SYN = PAR(parbank(`begin = start
buy = purchase || <Purchase> er mer formelt.
help = assist || <Assist> er mer formelt.
ask = enquire || <Enquire> er formelt.
get = receive || <Receive> er mer formelt.
end = conclude || <Conclude> er formelt.
enough = sufficient || <Sufficient> er formelt.
need = require || <Require> er mer formelt.
show = demonstrate || <Demonstrate> er mer formelt.
try = attempt || <Attempt> er mer formelt.
live in = inhabit || <Inhabit> er formelt.
famous = well-known
strange = odd
important = essential || <Essential> er enda sterkere.
quick = rapid || <Rapid> er mer formelt.
clever = intelligent
whole = entire
happen = occur || <Occur> er mer formelt.`), { par: ["Finn synonymene.", "<Match the synonyms.>"], a: ["Hvilket hverdagsord betyr omtrent det samme?", "<Which everyday word means about the same?>"], b: ["Hvilket ord betyr omtrent det samme?", "<Which word means about the same?>"] }, "Det ene ordet er ofte vanlig, og det andre mer formelt.");
const KLANG = GR(gruppebank(`Positive | confident ; determined ; curious ; assertive ; thrifty ; unique ; relaxed ; youthful || Positiv klang.
Negative | arrogant ; stubborn ; nosy ; bossy ; mean ; weird ; lazy ; childish || Negativ klang, selv om grunnbetydningen er omtrent den samme.`), { sorter: ["Hvilken klang har ordet? Sorter.", "<Is the word positive or negative? Sort.>"], hvilke: ["Hvilke ord hører til gruppen «#»?", "<Which words belong to the group '#'?>"] }, "Ville du blitt glad hvis noen sa det om deg?");
const KLP = PAR(parbank(`determined = stubborn || «Målbevisst» mot «sta».
confident = arrogant || «Trygg på seg selv» mot «innbilsk».
curious = nosy || «Nysgjerrig» mot «snokende».
assertive = bossy || «Tydelig og bestemt» mot «sjefete».
thrifty = mean || «Sparsommelig» mot «gjerrig».
unique = weird || «Unik» mot «rar».
relaxed = lazy || «Avslappet» mot «lat».
youthful = childish || «Ungdommelig» mot «barnslig».
cosy = cramped || «Koselig» mot «trang».
honest = tactless || «Ærlig» mot «taktløs».
careful = fussy || «Nøye» mot «pirkete».
brave = reckless || «Modig» mot «dumdristig».`), { par: ["Koble det positive ordet til det negative som likner.", "<Match each positive word with its negative twin.>"], a: ["Hvilket positivt ord beskriver omtrent det samme?", "<Which positive word describes almost the same thing?>"], b: ["Hvilket negativt ord beskriver omtrent det samme?", "<Which negative word describes almost the same thing?>"] }, "Begge ordene kan beskrive samme person, men de dømmer ulikt.");
ferd({ id: "e9-synonymer", kap: "Ord og uttrykk", navn: "Shades of meaning", ikon: "≈", om: "Synonymer, styrke og klang: velg ordet som treffer.",
  forklar: () => [
    { t: "Synonymer betyr nesten det samme, men sjelden **helt** det samme. Forskjellen kan være styrken.", f: linjer([[["annoyed", "gronn", "irritert"], "→", ["angry", "oransje", "sint"], "→", ["furious", "rod", "rasende"]]]) },
    { t: "Forskjellen kan også være **klangen**. To ord kan beskrive samme person, men dømme helt ulikt.", f: tab([["Positivt", "Negativt"], ["<confident>", "<arrogant>"], ["<curious>", "<nosy>"], ["<thrifty>", "<mean>"]]) },
    { t: "Og den kan være hvor **formelt** ordet er. Mange formelle ord kommer fra fransk og latin.", f: linjer([[["ask", "bla", "vanlig"], "–", ["enquire", "lilla", "formelt"]], [["buy", "bla"], "–", ["purchase", "lilla"]]]) },
    { t: "Presise verb gjør teksten din levende. Bytt ut <walked> og <said> av og til.", f: linjer([[["walked slowly", "gra"], "→", ["strolled", "gronn", "spaserte"]], [["said quietly", "gra"], "→", ["whispered", "gronn", "hvisket"]]]) }
  ], oppgave: grader([[SYN.par(4), styrkeV, B.fyll(NYA), KLANG.sorter(2, 3)], [SYN.par(4), styrke, B.fyll(NYA), KLANG.sorter(2, 4), SYN.b], [SYN.b, styrke, B.fyll(NYA), KLP.par(4), KLP.b], [SYN.par(5), styrke, B.fylle(NYA), KLP.b, KLP.par(5)], [B.fylle(NYA, 3), KLP.a, KLP.par(5), SYN.a, KLANG.hvilke]]) });

/* ============================================================ SETNINGER OG GRAMMATIKK ============================================================ */
const BET = bank(`If you heat ice, it [melts|melt|would melt]. | null | (melt) = will melt / 'll melt
If it rains tomorrow, we [will stay|stayed|would stay] at home. | en | (stay) = 'll stay
If I [see|will see|saw] her tomorrow, I'll give her your message. | en | (see)
You will miss the bus if you [don't hurry|won't hurry|didn't hurry]. | en | (not hurry)
If I [had|have|would have] more money, I would travel around the world. | to | (have)
If you [ate|eat|would eat] less sugar, you would sleep better. | to | (eat)
I [would help|will help|helped] you if I knew the answer. | to | (help) = 'd help / could help
If I [were|am|will be] you, I would tell the truth. | were | (be) = was
What would you do if you [won|win|would win] a million? | to | (win)
If plants don't get water, they [die|died|would die]. | null | (die) = will die / 'll die
We'll cancel the trip if the weather [is|will be|would be] bad. | en | (be)
If he [practised|practises|would practise] more, he would be a great pianist. | to | (practise) = practiced
She would come if she [lived|lives|would live] nearer. | to | (live)
Unless you [leave|will leave|left] now, you'll be late. | unless | (leave)
You can't go in unless you [have|don't have|will have] a ticket. | unless | (have)
If everybody recycled, there [would be|will be|is] less rubbish. | to | (be) = could be / might be
If the shop [is|will be|were] closed, we'll order online. | en | (be)
He wouldn't be so tired if he [went|goes|would go] to bed earlier. | to | (go)
If you [mix|will mix|mixed] blue and yellow, you get green. | null | (mix)
What will you say if she [asks|will ask|asked] you about it? | en | (ask)
If the world [had|has|would have] no insects, many plants would disappear. | to | (have)
If she [came|comes|will come] by bike, she would get here faster. | to | (come)
You'll get a better mark if you [check|will check|checked] your spelling. | en | (check)
If I [spoke|speak|would speak] Spanish, I'd move to Chile. | to | (speak)
We [would save|will save|save] a lot of energy if everyone turned down the heat. | to | (save) = 'd save / could save`, {
  null: "Alltid sant: **presens** i begge delene. <If you heat ice, it melts.>", en: "Mulig i framtiden: **presens** etter <if>, og <will> i den andre delen.", to: "Tenkt situasjon, ikke virkelig nå: **fortid** etter <if>, og <would> i den andre delen.", were: "I tenkte situasjoner brukes <were> om alle personer: <if I were you>. <Was> er vanlig i dagligtale.", unless: "<Unless> betyr «hvis ikke». Derfor følger presens uten nekting." }, "Er det alltid sant, mulig i framtiden, eller bare en tanke?");
// Bare feil som kan rettes på én måte: <will> eller <would> i <if>-delen
const BETR = BET.filter(x => /(if|unless) [^,[]*\[/i.test(x.s)).map(x => ({ ...x, s: x.s.replace(/\[[^\]]+\]/, `[${[rett1(x.s), ...feilene(x.s).filter(f => /^w(ill|ould) /.test(f))].join("|")}]`) })).filter(x => feilene(x.s).length);
const BETP = PAR(parbank(`If you press this button, = the lights go off. || Alltid sant: presens + presens.
If we miss the train, = we'll take a taxi. || Mulig: presens + <will>.
If I were taller, = I would play basketball. || Tenkt: fortid + <would>.
If she calls, = tell her I'm out. || Mulig, med en beskjed til slutt.
If you didn't talk so much, = you would finish on time. || Tenkt: fortid + <would>.
If nobody helps us, = we won't be ready by Friday. || Mulig: presens + <won't>.
If water reaches 100 °C, = it boils. || Alltid sant.
If dogs could talk, = they would probably ask for food. || Tenkt.
If you eat that whole cake, = you'll feel sick. || Mulig, en advarsel.
If I had a time machine, = I would visit ancient Rome. || Tenkt.
If the ice is too thin, = we won't go skating. || Mulig.
If he knew how to cook, = he wouldn't eat pizza every day. || Tenkt.`), { par: ["Koble de to delene av setningen.", "<Match the two halves of each sentence.>"], a: ["Hvilken begynnelse passer?", "<Which beginning fits?>"], b: ["Hvordan fortsetter setningen?", "<How does the sentence continue?>"] }, "Se på tiden etter <if>. Den avgjør om resten skal ha <will>, <would> eller presens.");
const BETG = GR(gruppebank(`Always true | If you drop an egg, it breaks. ; If you don't sleep, you get tired. ; If I drink coffee, I can't sleep. ; Plants grow if they get light. ; If you add 2 and 2, you get 4. ; If it's below zero, water freezes. || Presens i begge delene.
Possible | If it's sunny, we'll go out. ; I'll call you if I'm late. ; If you win, I'll buy you dinner. ; If they don't come, we'll start without them. ; You'll see it if you turn left. ; If she studies, she'll pass. || Presens og <will>.
Imagined | If I had wings, I'd fly. ; If I were rich, I'd buy an island. ; She'd laugh if she saw this. ; If we lived in Spain, we'd swim every day. ; I'd tell you if I knew. ; If cats could read, they'd ignore us. || Fortid og <would>.`), { sorter: ["Alltid sant, mulig eller bare tenkt? Sorter.", "<Always true, possible or only imagined? Sort.>"], hvilke: ["Hvilke setninger hører til gruppen «#»?", "<Which sentences belong to the group '#'?>"] }, "Se etter <will> og <would>.");
ferd({ id: "e9-betinget", kap: "Grammatikk", navn: "What if …?", ikon: "if", om: "Vilkår: det som alltid stemmer, det som kan skje, og det du bare ser for deg.",
  forklar: () => [
    { t: "En <if>-setning har to deler: et **vilkår** og et **resultat**. Verbtiden viser hvor virkelig det er.", f: bokser([["Always true", "<If you heat ice, it melts.> Presens + presens", "bla"], ["Possible", "<If it rains, we'll stay in.> Presens + will", "gronn"], ["Imagined", "<If I had wings, I would fly.> Fortid + would", "lilla"]]) },
    { t: "Hvorfor fortid om noe som ikke er fortid? Fortidsformen viser **avstand** til virkeligheten. Norsk gjør det samme: «Hvis jeg **hadde** vinger …»", f: linjer([["If I", ["had", "lilla", "fortid"], "wings, I", ["would fly", "gronn"], "."]]) },
    { t: "Den vanligste feilen er <will> eller <would> rett etter <if>. De hører hjemme i den **andre** delen.", f: feilrett([["If it will rain, we'll stay in.", "If it rains, we'll stay in."], ["If I would be rich, I would travel.", "If I were rich, I would travel."]]) },
    { t: "Delene kan bytte plass. Komma bare når <if>-delen står først.", f: linjer([[["If it rains,", "bla"], ["we'll stay in.", "gronn"]], [["We'll stay in", "gronn"], ["if it rains.", "bla"]]]) }
  ], oppgave: grader([[BETP.par(3), B.fyll(BET), BETG.sorter(2, 2), B.velg(BET)], [BETP.par(3), B.fyll(BET), BETG.sorter(3, 2), BETP.b], [BETP.par(4), B.finn(BET), BETP.b, B.skriv(BET), BETG.hvilke], [B.skriv(BET), B.fylle(BET), BETP.a, B.flere(BET), BETG.sorter(3, 2)], [B.skriv(BET), B.rett(BETR), B.fylle(BET, 3), B.flere(BET)]]), rask: B.rask(BET) });

const PAS = bank(`The letter [was written|wrote|was wrote] in 1850. | fortid | (write)
Coffee [is grown|grows by people|is growed] in Ethiopia. | naa | (grow) = is being grown
The windows [were broken|broke by|were broke] during the storm. | fortid | (break) = got broken
English [is spoken|speaks|is speaking] all over the world. | naa | (speak)
The thief [was caught|caught|was catched] outside the bank. | fortid | (catch) = got caught / has been caught
These shoes [are made|make|are making] in Italy. | naa | (make) = were made
The painting [was stolen|stole|was stealed] last night. | fortid | (steal)
The match [has been cancelled|has cancelled|is been cancelled]. | perf | (cancel) = was cancelled / is cancelled / will be cancelled
The new road [will be opened|will be open|will opened] by the mayor next year. | will | (open) = is going to be opened / is being opened
Dinner [is served|serves|is serving] at seven every evening. | naa | (serve) = was served
The film [was directed|directed|has directed] by a young woman from Leeds. | fortid | (direct) = is directed / has been directed
Hundreds of trees [were planted|planted|were plant] by the pupils last spring. | fortid | (plant)
Mistakes [can be corrected|can correct|can be correct] later. | modal | (can, correct)
The rules [must be followed|must follow|must be follow] by everybody. | modal | (must, follow)
My bike [has been stolen|has stolen|is been stolen]! I have to walk home. | perf | (steal) = 's been stolen / was stolen / got stolen
The bridge [is being repaired|is repairing|being repaired] at the moment, so we can't cross it. | ing | (repair)
The telephone [was invented|invented|has invented] in the 1870s. | fortid | (invent)
Your order [will be sent|will send|will be send] tomorrow. | will | (send) = is going to be sent / is being sent
The cake [was eaten|ate|was ate] before I got there. | fortid | (eat) = had been eaten
Two people [were hurt|hurt by|were hurted] in the accident. | fortid | (hurt) = got hurt / have been hurt
The house [was built|built|was builded] by my great-grandfather. | fortid | (build)
All the tickets [have been sold|have been selling|have been selled]. | perf | (sell) = were sold / are sold`, {
  naa: "Passiv i presens: <am/is/are> + partisipp.", fortid: "Passiv i fortid: <was/were> + partisipp.", perf: "Passiv i perfektum: <has/have been> + partisipp.", will: "Passiv i framtid: <will be> + partisipp.", modal: "Etter <can, must, should>: <be> + partisipp.", ing: "Noe er i ferd med å bli gjort: <is being> + partisipp." }, "Gjør subjektet noe selv, eller blir det gjort noe med det? Se også etter tidsuttrykk.");
const PASO = ombank(`Somebody stole my bike. | My bike was stolen. = My bike was stolen by somebody. / My bike was stolen by someone. | My bike stole. | My bike was stole. || <My bike> blir subjekt. <Stole> er fortid, så vi bruker <was> + partisippet <stolen>.
They grow rice in India. | Rice is grown in India. = In India, rice is grown. | Rice grows in India by they. | Rice is growed in India. || Presens: <is> + <grown>.
Shakespeare wrote this play. | This play was written by Shakespeare. | This play wrote Shakespeare. | This play was wrote by Shakespeare. || Den som gjorde det, kommer etter <by>.
They cleaned the rooms yesterday. | The rooms were cleaned yesterday. = Yesterday the rooms were cleaned. | The rooms was cleaned yesterday. | The rooms cleaned yesterday. || <Rooms> er flertall, så det blir <were>.
Someone has eaten my sandwich. | My sandwich has been eaten. = My sandwich has been eaten by someone. | My sandwich has eaten. | My sandwich is been eaten. || Perfektum: <has been> + partisipp.
People speak French in Canada. | French is spoken in Canada. = French is spoken by people in Canada. / In Canada French is spoken. | French speaks in Canada. | French is speaking in Canada. || Hvem som snakker, er ikke viktig. Derfor passer passiv godt.
They will finish the bridge next year. | The bridge will be finished next year. = Next year the bridge will be finished. | The bridge will finished next year. | The bridge is finish next year. || Framtid: <will be> + partisipp.
A dog bit the postman. | The postman was bitten by a dog. | The postman bit a dog. | The postman was bit by a dog. || Bytter du bare plass på ordene, blir meningen motsatt!
You must wash this shirt by hand. | This shirt must be washed by hand. | This shirt must wash by hand. | This shirt must be wash by hand. || Etter <must>: <be> + partisipp.
A fire destroyed the old library. | The old library was destroyed by a fire. = The old library was destroyed by fire. | The old library destroyed by a fire. | The old library has destroyed a fire. || <Was> + <destroyed>, og årsaken etter <by>.
They sell stamps at the post office. | Stamps are sold at the post office. | Stamps sell at the post office. | Stamps are selled at the post office. || <Sell – sold – sold> er uregelmessig.
They are painting our school. | Our school is being painted. = Our school is being painted now. | Our school is painting. | Our school is been painted. || Noe pågår: <is being> + partisipp.`);
const PASQ = OM(PASO, { velg: ["Hvilken setning betyr det samme, i passiv?", "<Which passive sentence means the same?>"], bygg: ["Bygg samme setning i passiv.", "<Build the same sentence in the passive.>"], skriv: ["Skriv om til passiv. Begynn med det som blir gjort noe med.", "<Rewrite in the passive. Start with the thing or person the action happens to.>"] }, "Hva er objektet i setningen? Det skal bli subjekt.");
const PASG = GR(gruppebank(`Active | The cat caught a mouse. ; We painted the fence. ; My uncle fixes cars. ; The wind broke the branch. ; She has written three books. ; They are building a hotel. || Subjektet gjør noe.
Passive | The fence was painted. ; Cars are fixed here. ; The branch was broken by the wind. ; Three books have been written. ; A hotel is being built. ; The mouse was caught. || Det blir gjort noe med subjektet: <be> + partisipp.`), { sorter: ["Aktiv eller passiv? Sorter.", "<Active or passive? Sort.>"], hvilke: ["Hvilke setninger er i gruppen «#»?", "<Which sentences are '#'?>"] }, "Gjør subjektet noe, eller blir det gjort noe med det?");
const PASN = spm(`N Når er passiv det beste valget? | Når vi ikke vet hvem som gjorde det | Når setningen skal være kort og livlig | Når vi snakker om følelser | Alltid i fortellinger || <My bike was stolen.> Vi vet ikke hvem tyven er.
N Hvorfor er passiv vanlig i rapporter? | Resultatet er viktigere enn hvem som gjorde det | Det høres hyggeligere ut | Det er lettere å skrive | Det er en regel at alle setninger skal være passive || <The water was heated to 80 °C.> Det spiller ingen rolle hvem som varmet det.
N En politiker sier: <Mistakes were made.> Hva kan passiv skjule her? | Hvem som gjorde feilene | Når feilene ble gjort | At det var feil | Hvor mange som så det || Passiv kan brukes til å slippe unna ansvar. Spør: <By whom?>
B Which sentence hides who did it? | The vase was broken. | I broke the vase. | My brother broke the vase. || Passiv uten <by> sier ikke hvem.
N Hva betyr <by> i <The song was written by two sisters>? | av | ved siden av | innen | forbi || I passiv peker <by> på den som gjorde det.
B Hva blir «Brødet selges her» på engelsk? | The bread is sold here. | The bread sells here. | The bread selling here. | The bread is selling here. || Norsk kan si både «blir solgt» og «selges». Engelsk har ingen s-passiv, så begge blir <be> + partisipp.`);
ferd({ id: "e9-passiv", kap: "Grammatikk", navn: "The passive", ikon: "be+", om: "Når det som skjer er viktigere enn hvem som gjør det.",
  forklar: () => [
    { t: "I en **aktiv** setning gjør subjektet noe. I en **passiv** setning blir det gjort noe med subjektet.", f: linjer([[["Somebody", "oransje"], "stole", ["my bike", "bla"], "."], [["My bike", "bla"], ["was stolen", "gronn"], "."]]) },
    { t: "Oppskriften er alltid den samme: en form av <be> + **tredje form** av verbet.", f: tab([["Tid", "be", "+ partisipp"], ["presens", "<is / are>", "<made>"], ["fortid", "<was / were>", "<made>"], ["perfektum", "<has been>", "<made>"], ["framtid", "<will be>", "<made>"]]) },
    { t: "Vil du si hvem som gjorde det, bruker du <by>. Ofte trengs det ikke.", f: linjer([["The play was written", ["by Shakespeare", "bla", "viktig"], "."], ["My bike was stolen", ["by somebody", "gra", "unødvendig"], "."]]) },
    { t: "Vanlig feil: å glemme <be>, eller å bruke fortidsformen i stedet for partisippet.", f: feilrett([["The house built in 1900.", "The house was built in 1900."], ["The cake was ate.", "The cake was eaten."]]) }
  ], oppgave: grader([[PASG.sorter(2, 3), B.fyll(PAS), PASQ.velg, B.velg(PAS)], [PASG.sorter(2, 4), B.fyll(PAS), PASQ.velg, av(PASN)], [B.skriv(PAS), PASQ.bygg, PASG.hvilke, B.flere(PAS), av(PASN)], [B.skriv(PAS), PASQ.bygg, B.fylle(PAS), PASQ.skriv, B.flere(PAS)], [PASQ.skriv, B.skriv(PAS), B.rett(PAS), B.fylle(PAS, 3), av(PASN)]]) });

const REL = bank(`The girl [who|which|whose] sits next to me is from Ghana. | who | = that
This is the book [which|who|whose] changed my life. | which | = that
The man [whose|who|which] car was stolen called the police. | whose
I know a café [where|which|who] they play live music. | where
Do you remember the day [when|which|where] we met? | when | = that / –
The dog [that|who's|where] followed us home was hungry. | which | = which / who
She is the teacher [who|which|whose] helped me most. | who | = that
That's the reason [why|which|who] I left early. | why | = that / –
The boy [whose|who's|which] sister is in my class plays the trumpet. | whose
The town [where|which|that] I grew up has only one shop. | where
The people [who|which|whose] live upstairs are very quiet. | who | = that
Everything [that|what|who] he said was true. | that | = which / –
The film [which|what|who] we saw yesterday was made in New Zealand. | which | = that / –
My brother, [who|that|which] lives in Cork, is a baker. | ekstra
Our car, [which|that|who] is twenty years old, still works perfectly. | ekstra
He was late again, [which|that|what] made everyone angry. | hele
The best meal [that|what|who] I've ever had was in a tent. | that | = which / –
A friend [whose|who|who's] parents own a farm invited us. | whose
Mrs Ali, [who|that|whom she] taught me chemistry, has retired. | ekstra
Thank you for [what|that|which] you did yesterday. | what
The hotel [where|which|that] we stayed was next to a waterfall. | where
Those are the shoes [that|what|who] I want. | which | = which / –`, {
  who: "<Who> (eller <that>) brukes om mennesker.", which: "<Which> eller <that> brukes om ting og dyr.", whose: "<Whose> viser eie: mannen, og **hans** bil.", where: "<Where> brukes om steder når det betyr «der» eller «hvor».", when: "<When> brukes om tid.", why: "<The reason why …> = grunnen til at …", that: "Etter <everything, all, the best …> brukes <that>.", ekstra: "Mellom kommaer er det ekstra opplysninger. Da brukes <who> eller <which>, aldri <that>.", hele: "<Which> kan vise tilbake til hele setningen foran.", what: "<What> betyr «det som»: <what you did> = det du gjorde." }, "Hva viser ordet tilbake til: et menneske, en ting, et sted eller noe noen eier?");
const RELO = ombank(`I have a friend. She can speak five languages. | I have a friend who can speak five languages. = I have a friend that can speak five languages. | I have a friend which can speak five languages. | I have a friend who she can speak five languages. || <She> forsvinner når <who> kommer inn.
We bought a house. It has a red roof. | We bought a house which has a red roof. = We bought a house that has a red roof. / We bought a house with a red roof. | We bought a house who has a red roof. | We bought a house which it has a red roof. || <It> forsvinner når <which> kommer inn.
That's the boy. His dog bit me. | That's the boy whose dog bit me. | That's the boy who dog bit me. | That's the boy who his dog bit me. || <Whose> tar plassen til <his>.
This is the park. We used to play here. | This is the park where we used to play. = This is the park we used to play in. / This is the park that we used to play in. / This is the park which we used to play in. | This is the park which we used to play. | This is the park where we used to play here. || <Where> tar plassen til <here>.
The woman was very kind. She found my phone. | The woman who found my phone was very kind. = The woman that found my phone was very kind. / The woman who was very kind found my phone. | The woman was very kind who found my phone she. | The woman which found my phone was very kind. || Relativsetningen kommer rett etter ordet den forklarer.
The cake was delicious. You made it. | The cake you made was delicious. = The cake that you made was delicious. / The cake which you made was delicious. | The cake you made it was delicious. | The cake who you made was delicious. || Er det et nytt subjekt (<you>), kan <that> sløyfes.
I met a man. His grandfather was a pirate. | I met a man whose grandfather was a pirate. | I met a man who grandfather was a pirate. | I met a man which grandfather was a pirate. || Eieforhold gir <whose>.
Here are the photos. I took them in Wales. | Here are the photos I took in Wales. = Here are the photos that I took in Wales. / Here are the photos which I took in Wales. | Here are the photos I took them in Wales. | Here are the photos who I took in Wales. || <Them> skal ikke gjentas.
My uncle is a pilot. He lives in Perth. | My uncle, who lives in Perth, is a pilot. = My uncle, who is a pilot, lives in Perth. | My uncle, that lives in Perth, is a pilot. | My uncle, which lives in Perth, is a pilot. || Ekstra opplysninger får komma på begge sider.
The bus was late. That was annoying. | The bus was late, which was annoying. | The bus was late, that was annoying. | The bus was late, what was annoying. || <Which> viser til hele setningen.`);
const RELQ = OM(RELO, { velg: ["Hvilken setning slår dem riktig sammen?", "<Which sentence joins them correctly?>"], bygg: ["Bygg én setning av de to.", "<Build one sentence from the two.>"], skriv: ["Slå setningene sammen til én med et relativord.", "<Join the two sentences using a relative word.>"] }, "Hvilket ord i den andre setningen viser tilbake til noe i den første? Det skal bort.");
const RELG = GR(gruppebank(`who left early | the nurse ; my neighbours ; the player ; a scientist ; the twins ; an old friend || Mennesker.
which broke | the machine ; a cup ; the window ; an old chair ; the phone ; a pair of skis || Ting.
where we met | the village ; a beach ; the room ; the café ; a country ; the corner || Steder der noe skjer.`), { sorter: ["Hva kan stå foran <… who left early>, <… which broke> og <… where we met>?", "<What can come before … who left early, … which broke and … where we met?>"], hvilke: ["Hvilke kan stå foran <#>?", "<Which of these can stand before '#'?>"] }, "Er det et menneske, en ting eller et sted?");
const UTEN = spm(`f I hvilke setninger kan <that> sløyfes? | The film that we saw was great. ; The shoes that I bought are too small. ; Is this the key that you lost? | The dog that bit me was brown. ; The man that called was my uncle. || Kommer det et nytt subjekt rett etter <that> (<we, I, you>), kan det sløyfes. || Se på ordet etter <that>: Er det et subjekt?
f Hvilke setninger er riktige uten <who> eller <that>? | The girl I met was nice. ; The song they played was old. ; The food we ate was cold. | The girl lives here is nice. ; The man called you is angry. || <The girl who lives here>: Her er <who> selv subjektet og må være med.
B <My sister who lives in Bergen is a vet.> What does it mean **without** commas? | I have more than one sister. | I have only one sister. | My sister doesn't live in Bergen. || Uten komma trenger vi opplysningen for å vite **hvilken** søster det er.
B <My sister, who lives in Bergen, is a vet.> What do the commas tell us? | The information is extra. I probably have only one sister. | I have many sisters. | The sentence is a question. || Med komma er opplysningen ekstra og kan tas bort.
N Hvordan sier du «alt som glitrer»? | <everything that glitters> | <everything what glitters> | <all which glitter> | <everything who glitters> || Etter <everything> kommer <that>, aldri <what>.
N Norsk har ett ord, «som». Hva avgjør hva det blir på engelsk? | Hva «som» viser til | Hvor lang setningen er | Om setningen er i fortid | Om det er skriftlig || Mennesker: <who>. Ting: <which>. Begge deler: <that>.`);
ferd({ id: "e9-relativ", kap: "Grammatikk", navn: "Who, which, whose", ikon: "who", om: "Slå sammen setninger med relativord.",
  forklar: () => [
    { t: "Norsk klarer seg med «som». Engelsk må vite hva «som» viser til.", f: linjer([["the girl", ["who", "bla", "menneske"], "sings"], ["the car", ["which", "oransje", "ting"], "broke down"], ["the boy", ["whose", "gronn", "hans"], "dog ran away"], ["the town", ["where", "lilla", "der"], "I live"]]) },
    { t: "Med relativord slår du sammen to korte setninger. Husk å ta bort ordet som blir overflødig.", f: feilrett([["I have a friend who she sings.", "I have a friend who sings."]]) },
    { t: "Uten komma: **nødvendig** opplysning. Med komma: **ekstra** opplysning. Da kan du ikke bruke <that>.", f: linjer([["The phone", ["that rang", "bla", "hvilken?"], "was mine."], ["My phone,", ["which is old,", "gra", "ekstra"], "still works."]]) },
    { t: "Kommer det et nytt subjekt etter <that>, kan du sløyfe det.", f: linjer([["The film", ["(that)", "gra"], ["we", "bla"], "saw was great."]]) }
  ], oppgave: grader([[B.fyll(REL), RELG.sorter(2, 3), RELQ.velg, B.velg(REL)], [B.fyll(REL), RELG.sorter(3, 2), RELQ.velg, B.finn(REL)], [B.fylle(REL), RELQ.bygg, RELG.hvilke, B.finn(REL), av(UTEN)], [B.fylle(REL, 3), RELQ.bygg, RELQ.skriv, B.flere(REL), av(UTEN)], [B.rett(REL.filter(x => !/\[where/.test(x.s))), RELQ.skriv, B.fylle(REL, 4), av(UTEN), B.flere(REL)]]) });

const MOD = bank(`You [must|might|would] wear a helmet. It's the law. | plikt
It's your choice. You [don't have to|mustn't|can't] come if you don't want to. | trengerikke
You [mustn't|don't have to|needn't] touch that wire. It's dangerous! | forbud
He has a map in his hand. He [must|can't|should] be a tourist. | sikker
She [can't|must|might] be at home. I just saw her at the pool. | umulig
It's cloudy. It [might|must|can't] rain later. | kanskje
You [should|may|would] see a doctor about that cough. That's my advice. | raad
[Could|Must|Should] you help me with this box, please? | hoflig
When I was five, I [could|can|might] already swim. | evne
I [would|will|must] like a glass of water, please. | hoflig
We [had to|must|should] walk home because there were no buses. | maattefortid
You [shouldn't|mustn't to|don't have] eat so fast. It's not good for you. | raad
They [may|must|can't] be on the next train, but I'm not sure. | kanskje
He [didn't have to|hadn't to|mustn't] pay. Children get in for free. | trengerikke
You [ought to|ought|should to] apologise to her. | ought
Next year I [will be able to|will can|can to] drive. | able
She [should have|should|must] called us. We waited for two hours! | shouldhave
The lights are off. They [must have|must|can] gone to bed. | musthave
I [could have|could|can] won, but I fell on the last lap. | couldhave
You [can't have|mustn't have|shouldn't have] seen Tom yesterday. He's in Canada. | umulig
We [needn't|mustn't|can't] hurry. The film doesn't start until nine. | trengerikke
In the 1800s, women in Britain [couldn't|mustn't|can't] vote in general elections. | evne`, {
  plikt: "<Must> = må. Det er en regel.", trengerikke: "<Don't have to> og <needn't> = trenger ikke. Du kan velge.", forbud: "<Mustn't> = får ikke lov. Det betyr **ikke** «trenger ikke»!", sikker: "<Must> kan også vise at du er ganske sikker: Alt tyder på det.", umulig: "<Can't> viser at noe er umulig: Det kan ikke stemme.", kanskje: "<Might, may, could> = kanskje.", raad: "<Should> gir råd.", hoflig: "<Could you …?> og <I would like …> er høflige.", evne: "<Could> er fortid av <can>.", maattefortid: "<Must> har ingen fortidsform. Bruk <had to>.", ought: "<Ought to> betyr det samme som <should>, men har <to>.", able: "<Will> og <can> kan ikke stå sammen. Bruk <will be able to>.", shouldhave: "<Should have> + partisipp = burde ha gjort (men gjorde det ikke).", musthave: "<Must have> + partisipp = må ha gjort (du er ganske sikker).", couldhave: "<Could have> + partisipp = kunne ha gjort (men det skjedde ikke)." }, "Er det en regel, et råd, noe mulig eller noe du er sikker på?");
const MODP = PAR(parbank(`You mustn't go. = It is forbidden. || <Mustn't> = får ikke lov.
You don't have to go. = It is not necessary. || <Don't have to> = trenger ikke.
You should go. = It is a good idea. || Et råd.
You might like it. = Perhaps you will enjoy it. || <Might> = kanskje.
You can't be serious! = I don't believe you. || Umulig.
You must be tired. = I'm almost sure you need to sleep. || Sikker slutning.
You may leave the room. = You have permission. || <May> kan bety «har lov».
You could try again. = I suggest that you do it once more. || Et forslag.
You should have told me. = You didn't tell me, and that was wrong. || Bebreidelse om fortid.
You had to wait. = There was no other choice. || <Had to> = måtte.
You could have won. = It was possible, but it didn't happen. || Om fortid.
You needn't worry. = Everything will be fine. || <Needn't> = trenger ikke.`), { par: ["Hva betyr setningene? Koble.", "<What do the sentences mean? Match.>"], a: ["Hvilken setning betyr dette?", "<Which sentence means this?>"], b: ["Hva betyr setningen?", "<What does this sentence mean?>"] }, "Regel, råd, mulighet eller slutning?");
const MODG = GR(gruppebank(`Rule or duty | You must stop at a red light. ; We have to be there by eight. ; You mustn't park here. ; Pupils must hand in their work on Friday. ; You have to show your ticket. || Man har ikke noe valg.
Advice | You should drink more water. ; You ought to call her. ; You shouldn't skip breakfast. ; You should try the soup. ; She ought to rest. || Et godt råd.
Possibility | It might snow. ; They may be late. ; She could be in the garden. ; We might move next year. ; That could be a wolf. || Kanskje.
Almost certain | He must be her brother. ; This can't be right. ; You must be hungry. ; They can't be home yet. ; It must be a mistake. || En slutning du er ganske sikker på.`), { sorter: ["Hva uttrykker setningene? Sorter.", "<What do the sentences express? Sort.>"], hvilke: ["Hvilke setninger hører til gruppen «#»?", "<Which sentences belong to the group '#'?>"] }, "Bytt ut verbet med «må», «bør», «kanskje» eller «helt sikkert».");
ferd({ id: "e9-modal", kap: "Grammatikk", navn: "Must, might, should have", ikon: "must", om: "Regler, råd, muligheter og slutninger.",
  forklar: () => [
    { t: "Modalverb viser hvor **sikker** du er. Tenk på en skala.", f: linjer([[["can't", "rod", "umulig"], ["might", "oransje", "kanskje"], ["should", "bla", "trolig, bør"], ["must", "gronn", "ganske sikkert"]]]) },
    { t: "Den viktigste fella: <mustn't> og <don't have to> betyr **ikke** det samme.", f: bokser([["You mustn't open it!", "Du får ikke lov til å åpne den.", "rod"], ["You don't have to open it.", "Du trenger ikke å åpne den, men du kan.", "gronn"]]) },
    { t: "<Must> og <can> mangler former. Da låner du.", f: tab([["Nå", "Fortid", "Framtid"], ["<must>", "<had to>", "<will have to>"], ["<can>", "<could>", "<will be able to>"]]) },
    { t: "Vil du snakke om noe som **kunne** eller **burde** ha skjedd, bruker du <have> + partisipp.", f: linjer([["You should", ["have", "bla"], ["called", "gronn"], "me."], ["I could", ["have", "bla"], ["won", "gronn"], "."]]) },
    { t: "Etter modalverb kommer verbet rett på, uten <to> og uten <-s>.", f: feilrett([["She must to go.", "She must go."], ["He can swims.", "He can swim."]]) }
  ], oppgave: grader([[B.fyll(MOD), MODP.par(3), MODG.sorter(2, 2), B.velg(MOD)], [B.fyll(MOD), MODP.par(4), MODG.sorter(3, 2), MODP.b], [B.fylle(MOD), MODP.b, MODG.sorter(3, 2), B.flere(MOD), B.velg(MOD)], [B.fylle(MOD, 3), MODP.par(5), MODG.hvilke, MODP.a, B.flere(MOD)], [B.fylle(MOD, 4), MODP.a, MODP.par(5), MODG.sorter(4, 2), B.velg(MOD)]]) });

const PREP = bank(`We met [on|in|at] Monday morning. | dag
She was born [in|on|at] 2011. | aar
The lesson starts [at|on|in] half past eight. | kl
I'm good [at|in|on] solving puzzles. | adj
He is afraid [of|for|from] spiders. | adj
We arrived [in|to|at] London late at night. | arrin
They arrived [at|to|in] the station just in time. | arrat
I'm interested [in|for|of] history. | adj
She is married [to|with|at] a pilot. | adj
It depends [on|of|from] the weather. | verb
Listen [to|at|on] me, please. | verb
He was angry [with|on|to] his brother. | adj | = at
I'm looking [at|on|to] the picture on page ten. | verb
We have lived here [for|since|in] six years. | tid
I'll be back [in|on|about] ten minutes. | tidin | = in about
The picture [on|in|at] the wall is crooked. | flate
What's the difference [between|of|among to] a frog and a toad? | subst
What was the reason [for|to|of] the delay? | subst | = behind
The boat goes [under|below to|beneath of] the bridge. | sted | = below / beneath / underneath
We walked [through|among|across of] a dark tunnel. | sted | = into / down / along
He divided the cake [between|under|in] his two sisters. | mellom | = among
You can find it [on|at|in] the internet. | flate
She apologised [for|about|to] being late. | verb
Congratulations [on|with|to] your new job! | subst
He insisted [on|at|in] paying for the meal. | verb
I agree [with|to|in] you. | verb
The bill was paid [by|of|from] my grandmother. | by
You can pay [by|at|on] card. | by | = with
I'm tired [of|for|on] waiting. | adj | = from
She succeeded [in|with|on] opening the door. | verb`, {
  dag: "Dager og datoer: <on>.", aar: "Måneder, årstider og årstall: <in>.", kl: "Klokkeslett: <at>.", adj: "Adjektivet bestemmer: <good at, afraid of, interested in, married to, angry with, tired of>.", arrin: "<Arrive in> om byer og land. Aldri <arrive to>.", arrat: "<Arrive at> om steder som en stasjon eller en skole.", verb: "Verbet bestemmer: <depend on, listen to, look at, apologise for, insist on, agree with, succeed in>.", tid: "<For> + hvor lenge, <since> + når det startet.", tidin: "<In ten minutes> = om ti minutter.", flate: "<On the wall, on the internet, on TV>.", subst: "Substantivet bestemmer: <difference between, reason for, congratulations on>.", sted: "Preposisjonen forteller hvor: <under> = under, <through> = gjennom.", mellom: "«Mellom to» heter <between>.", by: "<By> forteller hvem som gjorde noe, eller hvordan: <by card, by bus>." }, "Hvilket ord står foran? Mange ord har sin egen preposisjon.");
const PREPG = GR(gruppebank(`on | the wall ; Friday ; the second floor ; television ; my birthday ; 3 June ; the internet ; foot || <On>: flater, dager og datoer.
in | July ; the evening ; 1999 ; Ireland ; a hurry ; the morning ; my opinion ; spring || <In>: inni noe, land, måneder, år.
at | night ; five o'clock ; home ; the bus stop ; noon ; the end of the street ; lunchtime ; work || <At>: et punkt i tid eller rom.`), { sorter: ["Hvilken preposisjon passer foran? Sorter.", "<Which preposition goes before these words? Sort.>"], hvilke: ["Hvilke ord kan stå rett etter <#>?", "<Which of these go after '#'?>"] }, "Er det en flate eller en dag, inni noe, eller et bestemt punkt?");
const PREPP = PAR(parbank(`afraid ___ spiders = of || «redd **for**»
interested ___ history = in || «interessert **i**»
laugh ___ a joke = at || «le **av**»
married ___ a pilot = to || «gift **med**»
famous ___ its beaches = for || «berømt **for**»
proud ___ you = of || «stolt **av**»
similar ___ yours = to || «lik»
satisfied ___ the result = with || «fornøyd **med**»
depend ___ the weather = on || «være avhengig **av**»
believe ___ ghosts = in || «tro **på**»
listen ___ music = to || «lytte **til**»
apologise ___ being late = for || «unnskylde seg **for**»
belong ___ a club = to || «være medlem **av**»
insist ___ paying = on || «insistere **på**»
consist ___ two parts = of || «bestå **av**»
suffer ___ hunger = from || «lide **av**»
responsible ___ the money = for || «ansvarlig **for**»
capable ___ lifting it = of || «i stand **til**»
protect somebody ___ danger = from || «beskytte noen **mot**»
concentrate ___ your work = on || «konsentrere seg **om**»`), { par: ["Hvilken preposisjon mangler? Koble.", "<Match each expression with its preposition.>"], a: ["Hvilket uttrykk går sammen med denne preposisjonen?", "<Which expression goes with this preposition?>"], b: ["Hvilken preposisjon mangler?", "<Which preposition is missing?>"] }, "Si uttrykket høyt, så hører du det kanskje.");
ferd({ id: "e9-preposisjoner", kap: "Grammatikk", navn: "Prepositions that stick", ikon: "of/to", om: "Good at, afraid of, married to: småordene som ikke kan oversettes direkte.",
  forklar: () => [
    { t: "Preposisjoner kan sjelden oversettes ord for ord. Norsk «på» har mange utgaver:", f: tab([["Norsk", "English"], ["på mandag", "<on Monday>"], ["på skolen", "<at school>"], ["på kjøkkenet", "<in the kitchen>"], ["sint på", "<angry with>"], ["vente på", "<wait for>"]]) },
    { t: "Tid: tenk fra stort til smått. Jo mer nøyaktig, jo «spissere» ord.", f: bokser([["in", "Måned, år, årstid: <in July, in 2020>", "bla"], ["on", "Dag og dato: <on Friday, on 3 June>", "oransje"], ["at", "Klokkeslett og punkt: <at noon, at night>", "rod"]]) },
    { t: "Lær ordet og preposisjonen som **ett** uttrykk. Etter preposisjonen får verbet <-ing>.", f: linjer([["She is", ["good at", "bla"], ["painting", "gronn"], "."], ["I'm", ["tired of", "bla"], ["waiting", "gronn"], "."]]) },
    { t: "Vanlige feil fra norsk:", f: feilrett([["She is married with a pilot.", "She is married to a pilot."], ["We arrived to the airport.", "We arrived at the airport."], ["He is good in maths.", "He is good at maths."]]) }
  ], oppgave: grader([[B.fyll(PREP), PREPG.sorter(2, 3), PREPP.b, B.finn(PREP)], [B.fyll(PREP), PREPG.sorter(3, 2), PREPP.b, B.finn(PREP), B.velg(PREP)], [B.fylle(PREP, 3), PREPG.sorter(3), PREPP.b, B.finn(PREP), B.flere(PREP)], [B.fylle(PREP, 4), PREPG.hvilke, B.finn(PREP), B.flere(PREP), B.rett(PREP)], [B.rett(PREP), B.fylle(PREP, 5), B.flere(PREP), PREPG.sorter(3, 3)]]), rask: B.rask(PREP) });

const PPF = bank(`We were too late. When we got there, the film [had started|has started|starts]. | for | (start) = had already started / had begun
She was sad because she [had lost|has lost|loses] her ring. | for | (lose) = lost
I [had never seen|have never seen|never see] snow before I came to Norway. | ever | (never, see) = never saw
After he [had eaten|has eaten|eats], he went for a walk. | for | (eat) = ate
The house was quiet. Everybody [had gone|has gone|goes] to bed. | for | (go)
By the time the police arrived, the thief [had disappeared|has disappeared|disappears]. | by | (disappear)
He told me that he [had forgotten|has forgot|forget] my name. | rap | (forget) = forgot
We [had already eaten|have already eaten|already eat] when she called. | for | (already, eat) = had eaten already / already ate
When I got home, I realised that I [had left|have left|leave] my phone on the bus. | rap | (leave) = left
[Had you met|Have you met|Do you met] him before the party? | for | (you, meet) = Did you meet
The ground was wet because it [had rained|has rained|rains] all night. | for | (rain) = had been raining / rained
They [hadn't finished|haven't finished|didn't finished] when the bell rang. | for | (not finish)
It was the best meal I [had ever had|has ever had|ever have]. | ever | (ever, have) = ever had / have ever had
He [had been waiting|has been waiting|is waiting] for an hour when the bus finally came. | ving | (wait) = had waited
She [had worked|has worked|works] there for ten years before she quit. | for | (work) = had been working / worked
No one knew where he [had hidden|has hid|hide] the key. | rap | (hide) = hid
As soon as I [had closed|have closed|close] the door, I heard a scream. | for | (close) = closed
I [had finished|have finished|finish] the book before I saw the film, so I knew the ending. | for | (finish) = finished
The cake was gone. Somebody [had eaten|has eaten|eats] it. | for | (eat) = ate / must have eaten
He couldn't pay because he [had spent|has spent|spends] all his money. | for | (spend) = spent`, {
  for: "To ting i fortid: Det som skjedde **først**, får <had> + partisipp.", ever: "Fram til et punkt i fortiden: <had never / had ever> + partisipp.", by: "<By the time> = innen. Da var det andre alt ferdig: <had> + partisipp.", rap: "Det han glemte eller gjemte, skjedde **før** det øyeblikket vi forteller om: <had> + partisipp.", ving: "<Had been waiting> viser at noe hadde pågått en stund." }, "To ting skjedde. Hvilken kom først?");
const PPR = spm(`r Hva skjedde først? Sett hendelsene i rekkefølge. <When I got to the station, the train had left, so I called my dad.> | the train left / I got to the station / I called my dad || <Had left> skjedde før <got>.
r Hva skjedde først? Sett hendelsene i rekkefølge. <She found the letter that her grandmother had written before the war.> | her grandmother wrote the letter / the war came / she found the letter || <Had written before the war> ligger lengst tilbake.
r Hva skjedde først? Sett hendelsene i rekkefølge. <He was late because he had missed the bus after he had overslept.> | he overslept / he missed the bus / he was late || Følg årsakene bakover: Han forsov seg, mistet bussen og kom for sent.
r Hva skjedde først? Sett hendelsene i rekkefølge. <The dog had already eaten the sausages when we came back from the shop and lit the fire.> | the dog ate the sausages / we came back from the shop / we lit the fire || <Had already eaten>: Pølsene var borte alt før de kom tilbake.
r Hva skjedde først? Sett hendelsene i rekkefølge. <By the time the ambulance arrived, a nurse had stopped the bleeding, and the boy was smiling again.> | a nurse stopped the bleeding / the boy smiled again / the ambulance arrived || <By the time> = innen. Alt var i orden før ambulansen kom.
B <When we arrived, they left.> What happened? | We came, and then they left. | They were gone before we came. | They came with us. || Begge verbene i vanlig fortid: det ene etter det andre.
B <When we arrived, they had left.> What happened? | They were gone before we came. | We came, and then they left. | We left together. || <Had left> skjedde **før** <arrived>.
B Which sentence means that the film was over before the call? | The film had ended when she called. | The film ended after she called. | The film was ending when she called. || <Had ended> kommer før <called>.
B <He opened the box. Someone had stolen the money.> When was the money stolen? | before he opened the box | while he opened the box | after he opened the box || <Had stolen> skjedde først.
f I hvilke setninger viser <had> at noe skjedde **først**? | I called her, but she had left. ; He was tired because he had run home. ; I knew that I had met her before. | I got up, had breakfast and left. ; She had a red bike. || I <had breakfast> og <had a bike> er <had> hovedverb, ikke hjelpeverb. || Er <had> hjelpeverb med et partisipp etter seg?
N Når trenger du **ikke** <had> + partisipp? | Når du forteller i samme rekkefølge som det skjedde | Når noe skjedde før noe annet | Når du ser tilbake fra et punkt i fortiden | Når du bruker <by the time> || <I got up, ate and left.> Rekkefølgen er tydelig, så vanlig fortid holder.
B <I had cut my hair> or <I had my hair cut>: which one means that a hairdresser did it? | I had my hair cut. | I had cut my hair. | Both. || <Have something done> = få noe gjort av en annen.`);
ferd({ id: "e9-pastperfect", kap: "Grammatikk", navn: "What had happened before?", ikon: "had", om: "Vis hva som skjedde først, når du forteller om fortid.",
  forklar: () => [
    { t: "Av og til må du hoppe **bakover** i en fortelling. Da bruker du <had> + tredje form av verbet. Det er fortidens fortid.", f: tidslinje([[8, "the train had left", "oransje", "over"], [42, "we arrived", "bla", "under"]], { naa: 85 }) },
    { t: "Norsk gjør det samme: «Da vi kom, **hadde** toget **gått**.» Oversett gjerne direkte.", f: linjer([["The train", ["had", "oransje", "hadde"], ["left", "oransje", "gått"], "."]]) },
    { t: "Forskjellen kan være stor:", f: bokser([["When I came, he left.", "Jeg kom, og **så** gikk han.", "bla"], ["When I came, he had left.", "Han var **alt** gått da jeg kom.", "oransje"]]) },
    { t: "Ikke bruk <had> om alt som er lenge siden. Forteller du i rekkefølge, holder vanlig fortid.", f: feilrett([["I had got up and had eaten and had gone out.", "I got up, ate and went out."]]) }
  ], oppgave: grader([[B.fyll(PPF), av(PPR), B.velg(PPF)], [B.fyll(PPF), av(PPR), B.velg(PPF), B.flere(PPF)], [B.skriv(PPF), av(PPR), B.fylle(PPF), B.flere(PPF)], [B.skriv(PPF), av(PPR), B.rett(PPF), B.fylle(PPF)], [B.skriv(PPF), B.rett(PPF), av(PPR), B.flere(PPF)]]) });

const IND = ombank(`"I am tired," said Tom. | Tom said that he was tired. = Tom said he was tired. / Tom said that he is tired. / Tom said he is tired. | Tom said that I was tired. | Tom said me that he was tired. || <I> blir <he>, og <am> blir <was>.
"I like your jacket," she said to me. | She told me that she liked my jacket. = She told me she liked my jacket. / She said that she liked my jacket. / She said she liked my jacket. / She told me that she likes my jacket. / She told me she likes my jacket. / She said that she likes my jacket. / She said she likes my jacket. | She said me that she liked my jacket. | She told me that I liked your jacket. || <Tell> har en mottaker (<told me>). <Say> har det ikke.
"We live in Oslo," they said. | They said that they lived in Oslo. = They said they lived in Oslo. / They said that they live in Oslo. / They said they live in Oslo. | They said that we live in Oslo. | They told that they lived in Oslo. || <We> blir <they>, og presens blir fortid.
"I will call you," said Dad. | Dad said that he would call me. = Dad said he would call me. / Dad said that he will call me. / Dad said he will call me. | Dad said that he will called me. | Dad said that I would call him. || <Will> blir <would>.
"I have lost my keys," said Nora. | Nora said that she had lost her keys. = Nora said she had lost her keys. / Nora said that she has lost her keys. / Nora said she has lost her keys. / Nora said that she lost her keys. / Nora said she lost her keys. | Nora said that she has lost my keys. | Nora said that she lose her keys. || <Have lost> blir <had lost>, og <my> blir <her>.
"I can swim," said the boy. | The boy said that he could swim. = The boy said he could swim. / The boy said that he can swim. / The boy said he can swim. | The boy said that he cans swim. | The boy told that he could swim. || <Can> blir <could>.
"Where do you live?" she asked me. | She asked me where I lived. = She asked where I lived. / She asked me where I live. / She asked where I live. | She asked me where did I live. | She asked me where do I live. || Et indirekte spørsmål har vanlig ordstilling og ikke <do>.
"Are you hungry?" he asked her. | He asked her if she was hungry. = He asked her whether she was hungry. / He asked if she was hungry. / He asked whether she was hungry. | He asked her was she hungry. | He asked her that she was hungry. || Ja/nei-spørsmål får <if> eller <whether>.
"Sit down!" the teacher told us. | The teacher told us to sit down. | The teacher told us sit down. | The teacher said us to sit down. || En ordre blir <told somebody to do something>.
"Don't touch it," she told him. | She told him not to touch it. = She told him to not touch it. | She told him to don't touch it. | She told him that not touch it. || En nektet ordre: <told him not to>.
"I saw her yesterday," said Ben. | Ben said that he had seen her the day before. = Ben said he had seen her the day before. / Ben said that he saw her the day before. / Ben said that he had seen her the previous day. / Ben said he had seen her the previous day. / Ben said he saw her the day before. / Ben said that he had seen her yesterday. / Ben said he had seen her yesterday. | Ben said that I saw her yesterday. | Ben said that he has seen her tomorrow. || <Yesterday> blir <the day before>, sett fra et senere tidspunkt.
"What time does the bus leave?" I asked. | I asked what time the bus left. = I asked what time the bus leaves. / I asked when the bus left. | I asked what time did the bus leave. | I asked what time does the bus leave. || Vanlig ordstilling: subjektet foran verbet, uten <do>.
"I'm leaving tomorrow," said Eva. | Eva said that she was leaving the next day. = Eva said she was leaving the next day. / Eva said that she was leaving the following day. / Eva said she was leaving the following day. / Eva said that she was leaving the day after. / Eva said that she was leaving tomorrow. / Eva said she was leaving tomorrow. | Eva said that I am leaving the next day. | Eva said that she leaves yesterday. || <Tomorrow> blir <the next day>.
"Please help me," the man asked us. | The man asked us to help him. | The man asked us help him. | The man asked us that we help me. || En høflig bønn: <asked somebody to do something>.
"I must go now," said Ali. | Ali said that he had to go then. = Ali said that he had to go. / Ali said he had to go. / Ali said he had to go then. / Ali said that he had to go now. / Ali said he had to go now. | Ali said that he musted go. | Ali said that I must go now. || <Must> blir <had to>.`);
const INDQ = OM(IND, { velg: ["Hvilken setning gjengir dette riktig?", "<Which sentence reports this correctly?>"], bygg: ["Gjengi det som blir sagt.", "<Report what was said.>"], skriv: ["Gjengi det som blir sagt, med indirekte tale.", "<Report what was said. Use reported speech.>"] }, "Hvem er <I> nå? Og hvilken tid passer når du forteller det senere?");
const SAYT = bank(`She [told|said|spoke] me that she was moving. | tell
He [said|told|talked] that he didn't like fish. | say
They [asked|said|told] me if I wanted to join them. | ask
The guide [told|said|asked] us a story about the castle. | tell
"Good morning," she [said|told|asked]. | say
I [asked|spoke|told] what time it was. | ask
Mum [told|said|spoke] us to be quiet. | tell
He never [says|tells|speaks] sorry. | say
Can you [tell|say|speak] me the way to the harbour? | tell
Who [said|told|spoke] that? | say
She [promised|told|suggested] to help me with the move. | promise
He [suggested|told|said me] going for a walk. | suggest
They [warned|said|suggested] us not to swim there. | warn
She [admitted|refused|told] that she had eaten the last biscuit. | admit
He [refused|admitted|said me] to answer my question. | refuse
The boy [denied|refused|told] breaking the window. "It wasn't me!" he cried. | deny`, {
  tell: "<Tell> har en person rett etter seg: <tell me, told us>.", say: "<Say> har ikke en person rett etter seg. Man sier <say to me> eller bare <say>.", ask: "<Ask> brukes om spørsmål.", promise: "<Promise to do something> = love å gjøre noe.", suggest: "<Suggest doing something> = foreslå å gjøre noe.", warn: "<Warn somebody not to do something> = advare noen mot noe.", admit: "<Admit that …> = innrømme at …", refuse: "<Refuse to do something> = nekte å gjøre noe.", deny: "<Deny doing something> = nekte for å ha gjort noe." }, "Kommer det en person rett etter verbet?");
const SKIFT = PAR(parbank(`am / is = was
will = would
can = could
have seen = had seen
must = had to
today = that day
tomorrow = the next day
yesterday = the day before
here = there
this = that
now = then
last week = the week before`), { par: ["Hva blir ordet til i indirekte tale? Koble.", "<What does each word become in reported speech? Match.>"], a: ["Hvilket ord ble sagt i den direkte talen?", "<Which word was used in the direct speech?>"], b: ["Hva blir dette ofte til i indirekte tale?", "<What does this usually become in reported speech?>"] }, "Tenk at du forteller det videre en uke senere.");
ferd({ id: "e9-indirekte", kap: "Grammatikk", navn: "She said that …", ikon: "“ ”", om: "Fortell videre hva andre har sagt og spurt om.",
  forklar: () => [
    { t: "Når du forteller videre hva noen sa, står du et annet sted og på et senere tidspunkt. Derfor må flere ord skiftes ut.", f: linjer([[["\"I am tired,\"", "bla"], "said Tom."], ["Tom said that", ["he was tired", "gronn"], "."]]) },
    { t: "Verbet går ofte **ett steg tilbake** i tid.", f: tab([["Direkte", "Indirekte"], ["<am>", "<was>"], ["<will>", "<would>"], ["<can>", "<could>"], ["<have lost>", "<had lost>"]]) },
    { t: "I spørsmål kommer subjektet **foran** verbet igjen, og <do> forsvinner.", f: feilrett([["She asked me where did I live.", "She asked me where I lived."], ["He asked was I hungry.", "He asked if I was hungry."]]) },
    { t: "<Say> eller <tell>? <Tell> må ha en mottaker.", f: linjer([["She", ["told", "gronn"], ["me", "oransje", "mottaker"], "a secret."], ["She", ["said", "bla"], "that it was late."]]) },
    { t: "Gjelder det fortsatt, kan du beholde presens: <She said that she lives in Cork.>" }
  ], oppgave: grader([[INDQ.velg, B.fyll(SAYT), SKIFT.par(4), B.velg(SAYT)], [INDQ.velg, B.fyll(SAYT), SKIFT.par(5), SKIFT.b, B.finn(SAYT)], [INDQ.bygg, INDQ.velg, B.fylle(SAYT), SKIFT.b, B.finn(SAYT)], [INDQ.bygg, INDQ.skriv, B.fylle(SAYT, 3), B.velg(SAYT)], [INDQ.skriv, B.fylle(SAYT, 4), INDQ.bygg, B.flere(SAYT)]]) });

const KOMB = ombank(`It was late. We went home. | It was late, so we went home. = We went home because it was late. / Because it was late, we went home. | It was late, we went home. | It was late, because we went home. || To hele setninger kan ikke bare ha komma mellom seg på engelsk. Bruk et bindeord eller punktum.
I like tea. I don't like coffee. | I like tea, but I don't like coffee. = I like tea, but not coffee. | I like tea, I don't like coffee. | I like tea, so I don't like coffee. || <But> viser motsetningen.
She was ill. She went to work. | Although she was ill, she went to work. = She was ill, but she went to work. / She went to work although she was ill. | Because she was ill, she went to work. | She was ill, she went to work. || <Although> = selv om. Ikke bruk <although> og <but> i samme setning.
He didn't study. He failed the test. | He didn't study, so he failed the test. = He failed the test because he didn't study. | He didn't study, he failed the test. | He didn't study, but he failed the test. || <So> viser følgen.
The road was icy. We drove slowly. | Because the road was icy, we drove slowly. = The road was icy, so we drove slowly. / We drove slowly because the road was icy. | The road was icy, we drove slowly. | Although the road was icy, we drove slowly. || Etter en innledende leddsetning kommer det komma.
I finished my homework. Then I went out. | After I finished my homework, I went out. = I finished my homework, and then I went out. / After finishing my homework, I went out. / I went out after I finished my homework. / After I had finished my homework, I went out. / I went out after I had finished my homework. / I went out after finishing my homework. | I finished my homework, I went out. | I went out, I finished my homework. || <After> viser rekkefølgen.
The hotel was cheap. It was very clean. | The hotel was cheap, and it was very clean. = The hotel was cheap and very clean. / The hotel was very clean and cheap. | The hotel was cheap, it was very clean. | The hotel was cheap, so it was very clean. || <And> legger to like ting sammen.
You must hurry. You will miss the train. | You must hurry, or you will miss the train. | You must hurry, you will miss the train. | You must hurry, but you will miss the train. || <Or> kan bety «ellers».
I was cooking. My sister set the table. | While I was cooking, my sister set the table. = My sister set the table while I was cooking. | I was cooking, my sister set the table. | I was cooking, or my sister set the table. || <While> = mens. Uten bindeord blir det en <comma splice>.
He trains every day. He wants to get into the team. | He trains every day because he wants to get into the team. = He trains every day to get into the team. / Because he wants to get into the team, he trains every day. | He trains every day, he wants to get into the team. | He trains every day, but he wants to get into the team. || <Because> gir grunnen.`);
const KOMBQ = OM(KOMB, { velg: ["Hvilken setning slår dem best sammen?", "<Which sentence joins them best?>"], bygg: ["Bygg én setning av de to.", "<Build one sentence from the two.>"], skriv: ["Slå setningene sammen til én. Bruk et bindeord.", "<Join the sentences. Use a linking word.>"] }, "Er den andre setningen en følge, en grunn eller en motsetning?");
KOMBQ.skriv = (r, n) => { const x = r.av(vindu(KOMB, n)), w = /\b(so|but|although|because|after|and|or|while)\b/i.exec(x.svar)[1].toLowerCase(), l = [x.svar, ...x.alt].filter(s => new RegExp("\\b" + w + "\\b", "i").test(s)); return TE([`Slå setningene sammen til én. Bruk <${w}>.`, `<Join the sentences. Use the word '${w}'.>`][+eng(n)] + `\n\n<${x.fra}>`, l, [{ t: `<${x.svar}>` }, { t: x.regel }], { ...EN, hint: `Hvor i setningen passer <${w}>? Husk komma mellom delene når det trengs.` }); };
const SETG = GR(gruppebank(`Complete sentence | The dog barked. ; It was raining. ; She smiled when she saw us. ; Stop! ; We left early because it was cold. ; Nobody knows why. || Har subjekt og verb, og kan stå alene. (I <Stop!> er subjektet <you> underforstått.)
Fragment | Because it was cold. ; When she saw us. ; The man with the red hat. ; Running through the forest. ; Although I like him. ; Such as apples and pears. || Mangler noe. Leseren venter på resten.
Run-on | It was cold we left early. ; I called her, she didn't answer. ; He is nice, I like him. ; We ate then we slept. ; The sun was shining, the birds sang. ; She fell she was fine. || To setninger som er skrudd sammen uten bindeord.`), { sorter: ["Hel setning, bit av en setning (<fragment>) eller to setninger uten skille (<run-on>)?", "<Complete sentence, fragment or run-on? Sort.>"], hvilke: ["Hvilke hører til gruppen «#»?", "<Which of these belong to the group '#'?>"] }, "Kan setningen stå alene? Er det kanskje to setninger?");
const SETS = spm(`B Which one is a comma splice (two sentences joined with only a comma)? | It was dark, we couldn't see the path. | It was dark, so we couldn't see the path. | Because it was dark, we couldn't see the path. || På engelsk regnes det som feil å ha bare komma mellom to hele setninger. Norsk er litt mindre streng.
B What is wrong here? <Because I was tired.> | The sentence isn't finished. | The verb is wrong. | It should have a question mark. || <Because>-setninger må høre til en hovedsetning.
M Which sentence needs to be fixed? | We packed our bags and left. / The train was full, we had to stand. / When we arrived, it was dark. | 1 || To hele setninger med bare komma. Rett: <The train was full, so we had to stand.>
M Which sentence needs to be fixed? | She plays the harp. / Which is quite unusual. / Her brother plays the drums. | 1 || <Which is quite unusual> kan ikke stå alene. Rett: <She plays the harp, which is quite unusual.>
G Choose the best linking words. | [Although|Because|So] it was early, the market was full. We bought bread, [but|or|so] we couldn't find any cheese. [While|If|Until] my sister was paying, I saw an old friend. || Motsetning, motsetning og samtidig.
G Choose the best linking words. | [If|Although|Until] you want to grow tomatoes, start in March. Water them often, [but|so|or] not too much, [because|although|while] the roots can rot. || Vilkår, motsetning og grunn.
G Choose the correct punctuation. | When the lights went out[,|.|;] everybody screamed[.|,|?] It was only a power cut[,|.|:] but the children were frightened. || Komma etter den innledende leddsetningen, punktum mellom to hele setninger, komma foran <but>.
B Which text has the best rhythm? | We ran. The gate was closing, and nobody had a key. | We ran and the gate was closing and nobody had a key and we were late. | We ran. The gate was closing. Nobody had a key. We were late. || En kort setning etterfulgt av en lengre gir god rytme.
B Where should the comma go? <Before we eat grandma always says a few words.> | after 'eat' | after 'grandma' | after 'always' || <Before we eat, grandma always says …> Uten komma ser det ut som om bestemor blir spist!
f Hvilke setninger er riktige? | I stayed because I was curious. ; Because I was curious, I stayed. ; I was curious, so I stayed. | I was curious, I stayed. ; Because I was curious. I stayed. || Komma når leddsetningen står først. Bare komma mellom to hele setninger er feil.`);
ferd({ id: "e9-setninger", kap: "Grammatikk", navn: "Better sentences", ikon: ", so", om: "Hele setninger, god rytme og komma på rett plass.",
  forklar: () => [
    { t: "En hel setning har et **subjekt** og et **verb**, og den kan stå alene.", f: linjer([[["The dog", "bla", "subjekt"], ["barked", "rod", "verb"], "."]]) },
    { t: "Tre vanlige byggefeil:", f: bokser([["Fragment", "<Because it was cold.> Leseren venter på resten.", "oransje"], ["Run-on", "<It was cold we went in.> To setninger uten skille.", "rod"], ["Comma splice", "<It was cold, we went in.> Bare komma er ikke nok på engelsk.", "rod"]]) },
    { t: "Du kan reparere på tre måter: punktum, bindeord, eller en leddsetning først.", f: linjer([["It was cold", [".", "bla"], "We went in."], ["It was cold,", ["so", "gronn"], "we went in."], [["Because", "lilla"], "it was cold, we went in."]]) },
    { t: "Bland korte og lange setninger. En kort setning etter flere lange får **trykk**." , f: arket("<We had been walking since dawn, the map was wet, and nobody wanted to say what we all were thinking. **We were lost.**>") }
  ], oppgave: grader([[KOMBQ.velg, SETG.sorter(2, 2), av(SETS), KOMBQ.bygg], [KOMBQ.velg, SETG.sorter(2), av(SETS), KOMBQ.bygg], [KOMBQ.bygg, SETG.sorter(3, 2), av(SETS), KOMBQ.skriv], [KOMBQ.skriv, SETG.hvilke, av(SETS), KOMBQ.bygg], [KOMBQ.skriv, av(SETS), SETG.sorter(3, 3), SETG.hvilke]]), unike: 20 });
}
