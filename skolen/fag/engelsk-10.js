/* Stjernereisen: engelsk, 10. trinn. Formatet står i OPPSKRIFT.md, og planen i plan/engelsk-10.js. */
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

/* ============================================================ ORDFORRÅD ============================================================ */
const kGlo = bank(`Thousands of people were forced to [flee|fly|run] the war. | flee
The country [relies|trusts|believes] on imported food. | rely
We must [tackle|attack against|grab] the problem before it gets worse. | tackle
Food prices have [risen|raised|grown up] sharply. | rise
The two sides signed a [peace|pace|piece] agreement. | peace
Many species are threatened [with|by the|for] extinction. | threat
Aid was sent to the areas that were [hit|beaten|knocked] hardest by the flood. | hit
We have to [cut|cut off|cut out of] emissions by half. | cut
The gap [between|among|of] rich and poor is growing. | gap
They live [below|under of|beneath to] the poverty line. | below
Nobody should be [discriminated against|discriminated|discriminated for] because of their religion. | disc
The company has to take [responsibility|response|responsible] for the damage. | resp
Millions of people have no [access to|entrance to|admission for] clean water. | access
The organisation is working to [raise|rise|lift up] awareness of child labour. | aware`, {
  flee: "<Flee> tar objekt rett etter seg: <flee the war, flee the country>.", rely: "<Rely on> = være avhengig av, stole på.", tackle: "<Tackle a problem> = ta tak i et problem.", rise: "Prisene stiger selv: <rise, rose, risen>.", peace: "<A peace agreement> = en fredsavtale. <Peaceful> = fredelig.", threat: "<Threatened with extinction> = utryddingstruet.", hit: "<Hit hard> = hardt rammet.", cut: "<Cut emissions> = kutte utslipp.", gap: "<The gap between A and B>.", below: "<Below the poverty line> = under fattigdomsgrensen.", disc: "«Bli diskriminert» heter <be discriminated against>.", resp: "<Take responsibility for> = ta ansvar for.", access: "<Have access to> = ha tilgang til.", aware: "<Raise awareness of> = gjøre folk oppmerksomme på." }, "Hvilke ord hører fast sammen?");
gloser({ id: "e10-globalt", kap: "Ord og nyanser", navn: "Global issues", ikon: "UN", om: "Krig og fred, migrasjon, klima, handel og ulikhet.",
  forklar: () => [
    { t: "Store temaer krever presise ord. Se på disse fire, som ofte blandes:", f: bokser([["a refugee", "Har flyktet fra krig eller forfølgelse og har rett til beskyttelse.", "rod"], ["an asylum seeker", "Har søkt om beskyttelse og venter på svar.", "oransje"], ["a migrant", "Flytter til et annet sted, ofte for å jobbe.", "bla"], ["an immigrant", "Har flyttet **inn** til et nytt land for å bo der.", "gronn"]]) },
    { t: "Mange av ordene har faste makkere. Lær hele uttrykket.", f: linjer([[["take", "bla"], ["responsibility", "gronn"], "for"], [["raise", "bla"], ["awareness", "gronn"], "of"], [["have", "bla"], ["access", "gronn"], "to"]]) },
    { t: "Når du beskriver utvikling, trenger du ord for opp og ned.", f: tab([["Up", "Down"], ["<rise, increase, grow>", "<fall, decrease, decline>"], ["<sharply> (brått)", "<gradually> (gradvis)"]]) },
    { t: "Vanlig feil: <The nature is in danger.> Når du mener naturen generelt, bruker du ikke <the>.", f: feilrett([["We must protect the nature.", "We must protect nature."], ["The society must change.", "Society must change."]]) }
  ] }, `
refugee | flyktning | The camp gave shelter to a [refugee|citizen|tourist] family from the war zone. | a person who has had to leave their country because of war or danger
drought | tørke | There has been no rain for a year, and the [drought|flood|storm] has killed the crops. | a long period without rain
famine | hungersnød | When the harvest failed, a [famine|festival|flood] broke out. | a situation where many people have no food
border | grense | They crossed the [border|boarder|edge] at night. | the line between two countries
aid | nødhjelp, bistand | Planes brought [aid|trade|border] to the victims of the earthquake. | food, money or medicine sent to people in need
treaty | traktat, avtale mellom land | The countries signed a [treaty|trade|threat] to protect the ocean. | a written agreement between countries
trade | handel | [Trade|Drought|Peace] between the two countries has increased. | the buying and selling of goods
goods | varer | The ship carried [goods|gods|deals] worth two million dollars. | things that are made to be sold
renewable | fornybar | Wind and sun are [renewable|removable|remarkable] sources of energy. | that will never run out
carbon footprint | klimaavtrykk | Taking the train is one way to reduce your [carbon footprint|poverty line|border control]. | the amount of greenhouse gas a person or company causes
inequality | ulikhet | There is great [inequality|equality|quantity] when a few own almost everything. | an unfair difference between groups of people
persecution | forfølgelse | They left because of religious [persecution|celebration|education]. | cruel treatment of people because of who they are
child labour | barnearbeid | The report revealed [child labour|childhood|child benefits] in several factories. | the use of children as workers
shortage | mangel | There is a [shortage|surplus|storage] of doctors in the north. | a situation where there is not enough of something
sustainable | bærekraftig | We need [sustainable|washable|affordable] fishing, so that there will be fish in the future, too. | that can go on without destroying nature
emissions | utslipp | [Emissions|Missions|Admissions] from cars have fallen since people switched to electric ones. | gases that are sent out into the air
ceasefire | våpenhvile | The [ceasefire|bonfire|campfire] lasted for only two days before the shooting began again. | an agreement to stop fighting for a while
humanitarian | humanitær | The war has led to a [humanitarian|human|vegetarian] crisis. | about helping people who suffer
exploit | å utnytte | Some companies [exploit|explore|export] workers by paying them almost nothing. | to use somebody unfairly for your own profit
displaced | fordrevet, på flukt | More than a million people were [displaced|replaced|misplaced] by the flood. | forced to leave their home
deforestation | avskoging | [Deforestation|Population|Migration] has left large areas without trees. | the cutting down of forests
supply chain | forsyningskjede | Do you know every step in the [supply chain|food fight|key chain] of your phone? | all the steps from raw material to finished product`,
`Conflict and peace | treaty, ceasefire, invasion, weapons
Climate and nature | drought, renewable, deforestation, emissions
Trade and work | goods, supply chain, child labour, factory
People on the move | refugee, displaced, asylum, migration`, [B.fyll(kGlo), B.velg(kGlo), B.finn(kGlo)]);

const kEks = bank(`The article [discusses|discusses about|discuss] the pros and cons of zoos. | disc
In this text, I will [compare|compare with|comparing] two short stories. | mod
The author [argues|argues on|arguments] that schools should start later. | argue
This has a great [effect|affect|effort] on the reader. | effect
Lack of sleep [affects|effects|effect] our memory. | effect
The main character is [described as|described like|described to be as] lonely. | descr
There are several [reasons for|reasons to why|reasons of] this. | reason
The text is [about|around|on that] a girl who moves to Glasgow. | about
According [to|by|with] the survey, most pupils walk to school. | acc
The two texts have a lot [in common|common|in together]. | common
The poem [consists of|consists in|is consisted of] three stanzas. | cons
The numbers [show|shows|are showing up] a clear trend. | show
The writer uses humour in order [to|for|so] criticise the rules. | order
[On the one hand|At the one hand|In one hand], exams are fair. On the other hand, they are stressful. | hand`, {
  disc: "<Discuss> tar objekt rett etter seg. «Diskutere om» heter **ikke** <discuss about>.", mod: "Etter <will> kommer grunnformen, og <compare> har objektene rett etter seg.", argue: "<Argue that …> = hevde at. <Argument> er substantivet.", effect: "<Affect> er som regel et verb (påvirke), <effect> et substantiv (virkning).", descr: "<Describe somebody as> = beskrive noen som.", reason: "<A reason for> + substantiv.", about: "<The text is about …> = teksten handler om.", acc: "<According to> = ifølge.", common: "<Have in common> = ha til felles.", cons: "<Consist of> = bestå av. Aldri i passiv.", show: "<Numbers> er flertall: <they show>.", order: "<In order to> + grunnform.", hand: "Fast uttrykk: <on the one hand … on the other hand>." }, "Ordene brukes når du skriver om tekster. Hva er fast uttrykk?");
const kEksP = PAR(parbank(`Describe … = Say what something is like. || Bare hvordan noe er, ikke hva du mener.
Explain … = Make clear how or why something happens. || Årsaker og sammenhenger.
Compare … = Write about similarities and differences. || Husk begge deler.
Discuss … = Look at a topic from several sides. || Argumenter for og imot, og gjerne en konklusjon.
Summarise … = Give only the main points. || Med egne ord, uten detaljer og egne meninger.
Reflect on … = Think about what something means to you or others. || Bruk erfaringer og still spørsmål.
Refer to the text = Use examples or quotes from it. || Bruk sitater eller vis til bestemte steder.
List … = Write the points one after another, without explaining them. || En punktliste holder.
Define … = Say exactly what a word means. || Forklar begrepet.
Rewrite … = Write the same content again in a different way. || For eksempel fra dialog til referat.
Assess … = Judge how good, true or important something is. || Vurder.`), { par: ["", "<What does the task want you to do? Match.>"], a: ["", "<Which instruction means this?>"], b: ["", "<What does this instruction ask you to do?>"] }, "Handler det om hvordan noe er, hvorfor det skjer, eller hva du mener?");
gloser({ id: "e10-eksamen", kap: "Ord og nyanser", navn: "Words for school texts", ikon: "Exam", om: "Ordene i oppgaver og i tekster om tekster: discuss, claim, purpose.",
  forklar: () => [
    { t: "Halve jobben på en prøve er å forstå **hva du skal gjøre**. Se på verbet i oppgaven.", f: tab([["Verb", "Du skal"], ["<describe>", "si hvordan noe er"], ["<explain>", "si hvordan eller hvorfor"], ["<compare>", "vise likheter og forskjeller"], ["<discuss>", "se saken fra flere sider"]]) },
    { t: "Når du skriver om en tekst, kan du variere verbet. De betyr ikke helt det samme.", f: spalter([["Sikker", "gronn", ["<shows>", "<proves>"]], ["Mener", "bla", ["<argues>", "<claims>"]], ["Antyder", "oransje", ["<suggests>", "<hints>"]]]) },
    { t: "<Affect> er verbet, <effect> er substantivet.", f: linjer([["Music", ["affects", "bla", "verb"], "our mood."], ["Music has an", ["effect", "oransje", "substantiv"], "on our mood."]]) },
    { t: "Vanlige feil:", f: feilrett([["The text discusses about racism.", "The text discusses racism."], ["The text handles about a boy.", "The text is about a boy."]]) }
  ] }, `
topic | tema, emne | The [topic|author|chapter] of today's discussion is freedom of speech. | what a text or a talk is about
purpose | hensikt | The [purpose|topic|person] of an advert is to sell something. | the reason why something is done
author | forfatter | The [author|audience|actor] wrote the book when she was only nineteen. | the person who has written a text
similarity | likhet | One [similarity|difference|security] between the stories is that both take place at sea. | a way in which two things are alike
claim | å hevde | Some people [claim|climb|calm] that breakfast is the most important meal. | to say that something is true, without proof
support | å støtte, underbygge | You must [support|suppose|report] your opinion with examples. | to give facts or reasons that strengthen an idea
main idea | hovedtanke | The [main idea|first line|last word] of the text is that small changes matter. | the most important point in a text
survey | spørreundersøkelse | In a [survey|surgery|survival] of 500 teenagers, most said they read every week. | a set of questions that many people answer
average | gjennomsnitt | On [average|advantage|beverage], pupils spend two hours a day outside. | the normal amount, found by adding and dividing
majority | flertall | The [majority|minority|maturity], 70 per cent, voted yes. | more than half of a group
advantage | fordel | One [advantage|disadvantage|adventure] of cycling is that it is free. | something that makes one choice better
disadvantage | ulempe | The biggest [disadvantage|advantage|discovery] is that it takes too long. | something that makes one choice worse
suggest | å antyde, foreslå | The results [suggest|subtract|surprise] that music helps us to concentrate. | to show that something may be true
highlight | å framheve | The writer wants to [highlight|headlight|hijack] how unfair the rule is. | to make something easy to notice
reveal | å avsløre, vise | In the last line, the author [reveals|revolves|removes] who the thief is. | to show something that was hidden
excerpt | utdrag | Read the [excerpt|expert|exception] from the novel and answer the questions. | a short part taken from a longer text
audience | publikum, målgruppe | The [audience|author|ambulance] for this leaflet is parents of small children. | the people a text is meant for
portray | å framstille | The film [portrays|betrays|ports] the king as a lonely man. | to describe or show somebody in a certain way
convincing | overbevisende | His argument was so [convincing|confusing|conflicting] that we all changed our minds. | making you believe that something is true
context | sammenheng | You must read the quote in its [context|contest|content] to understand it. | the situation or text around something
illustrate | å vise med eksempler, illustrere | Let me [illustrate|irritate|imitate] the point with a story. | to make something clear with an example`,
`Verbs for writing about texts | highlight, suggest, portray, illustrate
Numbers and research | survey, average, majority, results
For or against | advantage, disadvantage, benefit, drawback
Parts of a text | paragraph, excerpt, title, introduction`, [B.fyll(kEks), B.velg(kEks), kEksP.par(4), kEksP.b, B.finn(kEks)]);

const kFam = bank(`Her [decision|decide|decisive] surprised everyone. | noun | (decide)
He is a very [successful|success|succeed] artist. | adj | (success)
The room was in [darkness|dark|darken]. | noun | (dark)
She answered the question [correctly|correct|correction]. | adv | (correct)
It is [impossible|unpossible|inpossible] to be in two places at once. | neg | (possible)
[Unfortunately|Unfortunate|Fortune], the last bus had already left. | adv | (fortunate)
We need to find a [solution|solve|solving] before Friday. | noun | (solve)
The new road will [shorten|short|shortness] the trip by ten minutes. | verb | (short)
He has a lot of [knowledge|know|knowing] about birds. | noun | (know)
The film was a big [disappointment|disappoint|disappointed]. | noun | (disappoint)
Smoking is [harmful|harm|harmless] to your lungs. | adj | (harm)
You can't trust him. He's completely [unreliable|reliable|rely]. | neg | (reliable)
What is the [height|high|highness] of the tower? | noun | (high)
Regular exercise will [strengthen|strong|strength] your heart. | verb | (strong)
Her handwriting is [illegible|unlegible|legible], so nobody can read the note. | neg | (legible) = not legible
There was no [explanation|explain|explaination] for the strange light. | noun | (explain)
I found his behaviour totally [unacceptable|acceptable|accept], and I was furious with him. | neg | (accept)
The [growth|grow|grown] of the city has been enormous. | noun | (grow)
He was accused of [dishonesty|honest|dishonest]. | noun | (honest) = being dishonest
Please check the [pronunciation|pronounciation|pronounce] of the word. | noun | (pronounce)
The [length|long|longness] of the film is a problem. | noun | (long)
The view from the top was [breathtaking|breath|breathing]. | adj | (breath)
You must take his age into [consideration|consider|considerate]. | noun | (consider)
Many people [misunderstood|misunderstand|understood] the message, so she had to explain it again. | pre | (understand) = had misunderstood / didn't understand
The dish was so salty that it was [inedible|edible|unedible]. | neg | (edible) = not edible`, {
  noun: "Her trengs et **substantiv**. Vanlige endelser: <-tion, -ment, -ness, -ity, -ance>. Noen er uregelmessige: <know – knowledge, high – height>.", adj: "Her trengs et **adjektiv**. Vanlige endelser: <-ful, -less, -able, -ous, -ing>.", adv: "Her trengs et **adverb**, som regel med <-ly>.", neg: "Meningen er nektende. Forstavelsen avhenger av ordet: <un-, in-, im-, il-, ir-, dis->.", verb: "Her trengs et **verb**. Noen lages med <-en>: <shorten, strengthen, widen>.", pre: "<Mis-> betyr «feil»: <misunderstand> = misforstå. Setningen står i fortid." }, "Hvilken ordklasse trengs i hullet? Er meningen positiv eller nektende?");
const kFamG = GR(gruppebank(`Noun | freedom ; honesty ; arrival ; weakness ; movement ; childhood ; importance ; belief ; death || Endelser: <-dom, -ty, -al, -ness, -ment, -hood, -ance>.
Verb | widen ; realise ; simplify ; believe ; enable ; weaken ; modernise ; prove ; clarify || Endelser: <-en, -ise, -ify>.
Adjective | famous ; reliable ; homeless ; active ; dangerous ; wealthy ; global ; harmless ; creative || Endelser: <-ous, -able, -less, -ive, -y, -al>.
Adverb | recently ; hardly ; luckily ; honestly ; completely ; probably ; gradually ; seriously ; twice || Som regel <-ly>, men ikke alltid.`), { sorter: ["", "<Which word class? Sort.>"], hvilke: ["", "<Which words belong to the class “#”?>"] }, "Se på endelsen, og prøv ordet i en setning.");
const kFamN = PAR(parbank(`legal = illegal
responsible = irresponsible
patient = impatient
honest = dishonest
visible = invisible
regular = irregular
polite = impolite
agree = disagree
logical = illogical
necessary = unnecessary
mature = immature
dependent = independent
relevant = irrelevant
moral = immoral
literate = illiterate
appear = disappear`), { par: ["", "<Match each word with its opposite.>"], a: ["", "<What is the opposite of this word?>"], b: ["", "<What is the opposite of this word?>"] }, "Foran l blir det ofte <il->, foran r <ir->, og foran m og p <im->.");
const kFamS = B.skriv(kFam, ["", "<Use the word in brackets to make a word that fits.>"]);
ferd({ id: "e10-ordfamilier", kap: "Ord og nyanser", navn: "Build the right word", ikon: "-tion", om: "Gjør om ord til riktig ordklasse, og finn riktig forstavelse.", rask: B.rask(kFam),
  forklar: () => [
    { t: "Ett ord kan gi deg en hel familie. Endelsen viser **ordklassen**.", f: tab([["Ordklasse", "Eksempel"], ["Verb", "<succeed>, <decide>"], ["Noun", "<success>, <decision>"], ["Adjective", "<successful>, <decisive>"], ["Adverb", "<successfully>, <decisively>"]]) },
    { t: "Finn ut hva hullet trenger. Etter <a/the/her> kommer ofte et substantiv, og foran et substantiv står et adjektiv.", f: linjer([["Her", ["decision", "bla", "substantiv"], "was final."], ["a", ["successful", "gronn", "adjektiv"], "artist"], ["She sang", ["beautifully", "lilla", "adverb"], "."]]) },
    { t: "Nektende forstavelser tilpasser seg lyden som kommer etter.", f: tab([["Forstavelse", "Foran", "Eksempel"], ["<il->", "l", "<illegal>"], ["<ir->", "r", "<irregular>"], ["<im->", "m og p", "<impolite>"], ["<un-, in-, dis->", "resten", "<unhappy, invisible, dishonest>"]]) },
    { t: "Noen må du bare lære: <high – height, long – length, know – knowledge, prove – proof>. Og se opp for stavemåten:", f: feilrett([["pronounciation", "pronunciation"], ["explaination", "explanation"]]) }
  ], oppgave: grader([[B.fyll(kFam), kFamG.sorter(2, 3), kFamN.par(4), B.velg(kFam)], [B.fyll(kFam), kFamG.sorter(3, 3), kFamN.b, kFamS], [kFamS, kFamG.sorter(4, 2), kFamN.par(5), B.fylle(kFam)], [kFamS, kFamG.hvilke, kFamN.a, B.fylle(kFam, 3), B.finn(kFam)], [kFamS, B.rett(kFam), B.fylle(kFam, 4), kFamG.sorter(3, 3)]]) });

const kIdi = PAR(parbank(`from scratch = starting with nothing || «Fra bunnen av».
learn something by heart = learn it so well that you can repeat it || «Lære utenat».
keep an eye on = watch carefully || «Holde øye med».
lose track of time = forget what time it is || «Glemme tiden».
speak your mind = say exactly what you think || «Si rett ut hva du mener».
be on the same page = agree or understand things the same way || Vanlig i møter og samarbeid.
have second thoughts = begin to doubt a decision || «Få kalde føtter», «ombestemme seg».
read between the lines = understand what isn't said directly || «Lese mellom linjene».
get out of hand = become impossible to control || «Komme ut av kontroll».
take something for granted = not be thankful for it because you are used to it || «Ta for gitt».
put yourself in someone's shoes = imagine how somebody else feels || «Sette seg inn i en annens situasjon».
the ball is in your court = it's your turn to decide || Fra tennis.
go the extra mile = do more than you have to || «Gjøre litt ekstra».
learn the ropes = learn how to do a new job || Trolig fra seilskutetiden, da man måtte lære tauene.
turn over a new leaf = start behaving better || «Begynne med blanke ark».
burn your bridges = make it impossible to go back || «Brenne broer».
a wake-up call = something that makes you see that you must change || «En vekker».
be up in the air = not be decided yet || «Være uavklart».
rule of thumb = a simple rule that usually works || «Tommelfingerregel».
a grey area = something that isn't clearly right or wrong || «En gråsone».
off the top of my head = without checking or thinking carefully || «Sånn på stående fot».
fall on deaf ears = be ignored || «Tale for døve ører».`), { par: ["", "<Match each expression with its meaning.>"], a: ["", "<Which expression means this?>"], b: ["", "<What does this expression mean?>"] }, "Se for deg bildet. Hva kan det bety i overført betydning?");
const kOrd = PAR(parbank(`Better late = than never. || «Bedre sent enn aldri.»
Practice = makes perfect. || «Øvelse gjør mester.»
Actions speak = louder than words. || Det du gjør, sier mer enn det du sier.
Don't judge a book = by its cover. || «Skue ikke hunden på hårene.»
The early bird = catches the worm. || «Morgenstund har gull i munn.»
Every cloud = has a silver lining. || Det finnes noe godt i alt.
Too many cooks = spoil the broth. || «Jo flere kokker, jo mer søl.»
When in Rome, = do as the Romans do. || «Skikk følge eller land fly.»
Don't put all your eggs = in one basket. || Ikke sats alt på ett kort.
The grass is always greener = on the other side of the fence. || «Gresset er alltid grønnere på den andre siden.»
Two wrongs = don't make a right. || Du retter ikke opp en urett med en ny.
You can't have your cake = and eat it, too. || «Man kan ikke få både i pose og sekk.»
A chain is only as strong = as its weakest link. || «Et kjede er ikke sterkere enn det svakeste leddet.»
Necessity = is the mother of invention. || Når du må, finner du på noe.`), { par: ["", "<Complete the proverbs.>"], a: ["", "<How does the proverb begin?>"], b: ["", "<How does the proverb end?>"] }, "Mange finnes nesten likt på norsk.");
const kIdiS = bank(`She made the cake from [scratch|zero|bottom]. | f
You need to learn your lines by [heart|head|brain]. | f
I was reading, and I lost [track|touch|sight] of time. | f
Can you keep an [eye|ear|hand] on my bag? | f
He always speaks his [mind|brain|head], even to the head teacher. | f
We take clean water for [granted|given|sure]. | f
Put yourself in her [shoes|clothes|socks]. How would you feel? | f
The party got out of [hand|foot|head], and the neighbours called the police. | f
We've made our offer. Now the ball is in their [court|field|goal]. | f
Think carefully. Don't burn your [bridges|houses|roads]. | f
The accident was a wake-up [call|bell|alarm] for the whole town. | f
Our holiday plans are still up in the [air|sky|clouds]. | f
As a rule of [thumb|finger|hand], drink when you're thirsty. | f
His warnings fell on deaf [ears|eyes|heads]. | f
It's a grey [area|colour|place]: the law isn't clear. | f
Don't rush. You're always jumping to [conclusions|solutions|endings]. | j
We don't have much money, so we have to make [do|ends|it] with the old one. | do
At the [end|last|finish] of the day, it's your decision. | end`, { f: "Fast uttrykk. Ordene kan ikke byttes ut.", j: "<Jump to conclusions> = trekke forhastede slutninger.", do: "<Make do with> = klare seg med.", end: "<At the end of the day> = når alt kommer til alt." }, "Hele uttrykket må sitte. Har du hørt det før?");
const kIdiT = samtaler(`@ Your friend has just started a new job.
Ana: How's the café?
Du: …
= Good! I'm still learning the ropes. | Good! I'm burning my bridges. | Good! It fell on deaf ears. || <Learn the ropes> = lære hvordan jobben gjøres.
@ You are choosing between two schools.
Tom: So, have you decided?
Du: …
= Not yet. It's still up in the air. | Not yet. It's from scratch. | Not yet. It's a chain with a weak link. || <Up in the air> = ikke avgjort.
@ Your brother complains that he lost a match because he never trains.
Ben: I'm just not talented!
Du: …
= Come on. Practice makes perfect. | Come on. Too many cooks spoil the broth. | Come on. Better late than never. || Ordtaket passer når noen trenger å øve mer.
@ You are guests in another country, and everybody eats with their hands.
Mia: Should we ask for forks?
Du: …
= When in Rome, do as the Romans do! | The early bird catches the worm! | Two wrongs don't make a right! || Gjør som de andre når du er gjest.
@ A friend wants to post an angry comment about someone who was mean.
Kim: He was horrible to me first!
Du: …
= I know, but two wrongs don't make a right. | I know, but every cloud has a silver lining. | I know, but the grass is always greener. || Ordtaket sier at hevn ikke gjør saken bedre.
@ You have explained the problem to the group. Now they must answer.
Sara: What happens next?
Du: …
= The ball is in their court. | They are on the same page. | We are getting out of hand. || Nå er det deres tur til å bestemme.
@ Your grandfather has moved to a smaller flat.
Iris: Is he sad about leaving the house?
Du: …
= A bit, but every cloud has a silver lining: now he lives next to his best friend. | A bit, but he can't have his cake and eat it. | A bit, but he lost track of time. || Noe godt kommer ut av noe trist.
@ A classmate asks how many people live in Wales.
Adam: Do you know?
Du: …
= Off the top of my head, about three million. | From scratch, about three million. | By heart of hand, about three million. || <Off the top of my head> = uten å ha sjekket.`);
ferd({ id: "e10-idiomer", kap: "Ord og nyanser", navn: "Idioms and proverbs", ikon: "…", om: "Faste uttrykk og ordtak som gjør språket levende.", rask: B.rask(kIdiS),
  forklar: () => [
    { t: "Et **idiom** er et uttrykk der helheten betyr noe annet enn ordene.", f: linjer([[["learn the ropes", "bla", "lære tauene"], "→", ["learn how to do a job", "gronn", "lære jobben"]], [["up in the air", "bla", "oppe i lufta"], "→", ["not decided", "gronn", "ikke avgjort"]]]) },
    { t: "Oversetter du norske uttrykk ord for ord, blir det ofte rart.", f: feilrett([["There is no cow on the ice.", "There's no rush."], ["Now you're out cycling.", "You've got it all wrong."]]) },
    { t: "**Ordtak** er hele setninger med et råd. Noen er nesten like på norsk, andre har et helt annet bilde.", f: tab([["English", "Norsk"], ["<Practice makes perfect.>", "Øvelse gjør mester."], ["<Too many cooks spoil the broth.>", "Jo flere kokker, jo mer søl."], ["<The early bird catches the worm.>", "Morgenstund har gull i munn."]]) },
    { t: "Bruk dem med måte. Ett godt idiom løfter en tekst, fem på rad gjør den slitsom. I formelle tekster er det best å skrive rett fram." }
  ], oppgave: grader([[kIdi.par(4), kIdi.b, kOrd.par(4), B.fyll(kIdiS)], [kIdi.par(4), B.fyll(kIdiS), kOrd.par(5), kIdi.a, replikk(kIdiT)], [kIdi.par(5), B.velg(kIdiS), kOrd.b, replikk(kIdiT), kIdi.b], [kIdi.par(5), B.fylle(kIdiS, 3), kOrd.a, replikk(kIdiT), kIdi.a], [B.fylle(kIdiS, 4), kIdi.par(6), kOrd.par(6), B.finn(kIdiS), replikk(kIdiT)]]) });

const kLad = GR(gruppebank(`Positive | thrifty ; curious ; determined ; youthful ; relaxed ; confident ; unique ; cosy ; aroma ; generous || Gir et godt inntrykk.
Negative | stingy ; nosy ; stubborn ; childish ; lazy ; arrogant ; weird ; cramped ; stench ; wasteful || Kan beskrive nesten det samme, men dømmer.`), { sorter: ["", "<Positive or negative feeling? Sort.>"], hvilke: ["", "<Which words sound “#”?>"] }, "Ville du blitt glad om noen brukte ordet om deg?");
const kLadP = PAR(parbank(`determined = stubborn || Den som ikke gir seg, er bestemt eller sta.
curious = nosy || Nysgjerrig på en fin måte, eller en som blander seg inn.
youthful = childish || Ungdommelig eller barnslig.
relaxed = lazy || Avslappet eller lat.
confident = arrogant || Trygg eller hoven.
thrifty = stingy || Sparsommelig eller gjerrig.
assertive = bossy || Tydelig eller sjefete.
unusual = weird || Uvanlig eller rar.
aroma = stench || Duft eller stank.
brave = reckless || Modig eller dumdristig.
crowd = mob || En folkemengde eller en pøbelflokk.
frank = tactless || Oppriktig eller taktløs.
chatty = long-winded || Pratsom eller langtekkelig.`), { par: ["", "<Match the kind word with the harsh word for nearly the same thing.>"], a: ["", "<Which kinder word could you use?>"], b: ["", "<Which word is a harsh version of this one?>"] }, "Samme egenskap, to måter å se den på.");
const kEuf = PAR(parbank(`He passed away. = He died. || En skånsom måte å si det på.
She is between jobs. = She is unemployed. || Høres midlertidig ut.
We had to let him go. = He was fired. || Som om han selv ville gå.
pre-owned = second-hand || Høres finere ut i en annonse.
collateral damage = civilians killed in war || Et ord som skjuler at mennesker døde.
a negative outcome = it went badly || Teknisk språk gjør det mindre ubehagelig.
economical with the truth = lying || En høflig måte å si at noen lyver.
the staff was downsized = many people lost their jobs || Handlingen skjules, og ingen får skylden.
senior citizens = old people || Regnes som mer respektfullt.
a correctional facility = a prison || Offisielt språk i USA.`), { par: ["", "<Match the soft expression with what it really means.>"], a: ["", "<Which softer expression is used for this?>"], b: ["", "<What does this really mean?>"] }, "Hva er det ubehagelige som pakkes inn?");
const kTone = spm(`? What is the tone? "Oh, great. Another Monday." | sarcastic | delighted | frightened | formal || =The words are positive, but the speaker means the opposite.
? What is the tone? "We regret to inform you that your application has not been successful." | formal | playful | angry | excited || =<Regret to inform> is typical of official letters.
? What is the tone? "I still have his old jacket. It doesn't smell of him any more." | sad | humorous | proud | threatening || =A small, simple detail expresses loss.
? What is the tone? "If you touch my bike again, you'll be sorry." | threatening | caring | bored | apologetic || =<You'll be sorry> is a warning about revenge.
? What is the tone? "Well, I suppose it could be worse. The roof is still there." | dry and humorous | furious | romantic | official and very serious || =Understatement: something terrible is described mildly.
? What is the tone? "Remember when summers lasted forever and ice cream fixed everything?" | nostalgic | critical | nervous | cold || =<Nostalgic> = longing for the past.
? What is the tone? "The so-called expert has never even visited the island." | critical | admiring | neutral | grateful || =<So-called> shows that the writer doesn't believe that the person is an expert.
? What is the tone? "Come on, you've done harder things than this!" | encouraging | mocking | formal | hopeless || =The speaker wants to give somebody courage.
? Which headline is neutral? | 300 people demonstrate against new road | Angry mob blocks city centre | Brave heroes fight for our trees | Troublemakers ruin traffic again || =Numbers and neutral verbs. The others judge the people.
? Which headline makes the reader feel sorry for the workers? | Families left without income as factory shuts | Factory closes on Friday | Company saves millions by closing plant | Plant to be moved abroad || =<Families left without income> puts people in focus.
? "The government *admitted* that prices had risen." What does "admitted" suggest? | that they would rather not have said it | that they were joking | that they were guessing | that they were very proud of the numbers || =<Said> is neutral. <Admitted> suggests that they had something to hide.
? "She *claims* that she was at home." What does the writer show? | doubt | full trust | joy | respect || =<Claims> says: this has not been proved.
? Which verb is most neutral when you report what somebody has said? | said | bragged | whined | confessed || =The others tell the reader what to think of the person.
? "Only 12 people came" or "As many as 12 people came". What is the difference? | the writer's opinion of the number | the number of people | the tense | how many people really came to the event || ="Only" makes the number seem small, and "as many as" makes it seem large.
F Which words show the writer's opinion? | "sadly" ; "so-called" ; "finally" | "on Tuesday" ; "12 per cent" || =Small words can colour a whole text.
F Which expressions make a criticism softer? | "a little" ; "perhaps" ; "I'm not sure that …" | "obviously" ; "as usual" || =<Obviously> and <as usual> make it harsher.
R Put the sentences in order from kind to harsh. | Perhaps we could try a different opening. / The opening could be better. / The opening doesn't work. / The opening is a disaster. || =The first uses <perhaps> and <we>, and the last one judges without helping.
R Put the sentences in order from weakest to strongest. | I'm not very fond of it. / I don't like it. / I hate it. / I absolutely loathe it. || =<Loathe> is even stronger than <hate>.
M Tap the sentence that isn't neutral. | The mayor spoke for ten minutes. / She presented a plan for new buses. / She ignored the real problem, as always. / The plan will be discussed in May. | 2 || =<Ignored>, <the real problem> and <as always> are all judgements.
M Tap the sentence that is ironic. | I left home at eight. / The bus was forty minutes late. / What wonderful service! / I got to school at ten. | 2 || =Nobody thinks a bus that is 40 minutes late is wonderful.
G Make the report neutral. | About two hundred [people|troublemakers|heroes] gathered outside the town hall. A spokesperson [said|whined|bragged] that the new road would [affect|destroy|save] three farms. The mayor [replied|sneered|admitted] that no decision had been made. || <People, said, affect> og <replied> dømmer ingen.
G Make the feedback kind but honest. | I [enjoyed|survived|suffered] your story. The ending is [strong|weird|lazy]. The middle is [a little|totally|obviously] long, so you [could|must|had better] cut one paragraph. || <Could> og <a little> gjør kritikken lett å ta imot.`);
ferd({ id: "e10-nyanser", kap: "Ord og nyanser", navn: "Tone and loaded words", ikon: "+ −", om: "Hvordan ordvalget avslører hva avsenderen mener.",
  forklar: () => [
    { t: "To ord kan beskrive det samme, men få deg til å **føle** ulikt. Det kalles <connotation>.", f: spalter([["Positivt", "gronn", ["<determined>", "<curious>", "<relaxed>"]], ["Nesten det samme, negativt", "rod", ["<stubborn>", "<nosy>", "<lazy>"]]]) },
    { t: "Verbet som gjengir hva noen har sagt, kan farge hele setningen.", f: linjer([["She", ["said", "bla", "nøytralt"], "that it was late."], ["She", ["claimed", "oransje", "tviler"], "that it was late."], ["She", ["admitted", "rod", "ville skjule det"], "that it was late."]]) },
    { t: "**Eufemismer** pakker inn det ubehagelige. Noen ganger er det omtanke, andre ganger skjuler det hvem som har ansvaret.", f: tab([["They say", "It means"], ["<He passed away.>", "<He died.>"], ["<The staff was downsized.>", "<Many people lost their jobs.>"]]) },
    { t: "Ironi er å si det motsatte av det man mener. Se etter noe som ikke passer sammen: <\"What wonderful service!\"> når bussen er førti minutter for sen." }
  ], oppgave: grader([[kLad.sorter(2, 3), kLadP.par(4), av(kTone), kEuf.b], [kLad.sorter(2, 4), kLadP.par(4), av(kTone), kEuf.par(4)], [kLadP.b, av(kTone), kEuf.par(4), kLad.hvilke], [kLadP.par(5), av(kTone), kEuf.a, av(kTone)], [av(kTone), kEuf.par(5), kLadP.a, av(kTone)]]), unike: 20 });

/* ============================================================ GRAMMATIKK ============================================================ */
const gTid = bank(`While I [was cooking|am cooking|have cooked], the phone rang. | pc | (cook) = cooked
She [has worked|works|worked] here since 2019, and she still loves it. | pp | (work) = has been working
Shakespeare [wrote|has written|was writing] at least thirty-seven plays. | ps | (write)
Look at those clouds! It [is going to rain|will rains|rains]. | gt | = 's going to rain / is about to rain / will rain / is raining
We usually [walk|are walking|have walked] to school, but today we're taking the bus. | pr | (walk)
I [haven't seen|didn't see|don't see] him since May. | pp | (not see) = 've not seen
Water [boils|is boiling|has boiled] at a lower temperature in the mountains. | pr | (boil)
This time tomorrow, I [will be sitting|will sit|sit] on a plane. | fc | (sit) = 'll be sitting
How long [have you known|do you know|are you knowing] each other? | pp
By the time we arrived, the film [had started|has started|starts]. | pq | (start) = had already started
I [have been waiting|am waiting|wait] for an hour. Where are you? | ppc | (wait) = have waited
The shop [closes|has closed|close] at six every day. | pr | (close)
The ground is wet. It [has been raining|rains|is rain]. | ppc | (rain) = 's been raining / has rained / rained / was raining
She [was reading|has read|reads] when somebody knocked on the door. | pc | (read)
When I was little, we [used to live|use to live|are used to live] on a farm. | used | = lived
He [has just left|just leaves|had just leave]. You can still catch him. | pp | (just leave) = 's just left / just left
They [met|have met|had met] in 2015 and got married two years later. | ps | (meet)
I [don't understand|am not understanding|didn't understood] what you mean. | stat | (not understand)
This soup [tastes|is tasting|taste] wonderful. | stat | (taste) = tasted
As soon as she [gets|will get|got] home, she will call you. | tids | (get) = has got / has gotten
We won't start until everyone [is|will be|was] here. | tids | (be)
By 2030, they [will have built|are building|have built] a new bridge. | fp | (build) = 'll have built
It was the first time I [had flown|have flown|fly]. | pq | (fly) = flew / had ever flown
It's the third time you [have asked|ask|had asked] me that. | pp | (ask) = 've asked / asked`, {
  pc: "<Was/were + -ing>: noe holdt på å skje da noe annet skjedde.", pp: "<Have> + partisipp: noe startet før og gjelder ennå, eller har betydning nå.", ps: "Vanlig fortid: noe som er helt ferdig, ofte med et bestemt tidspunkt eller en person fra fortiden.", gt: "<Going to>: Du ser tegn nå på hva som kommer til å skje.", pr: "Enkel presens: vaner, rutetider og det som alltid er sant.", fc: "<Will be + -ing>: noe som holder på å skje på et tidspunkt i framtiden.", pq: "<Had> + partisipp: noe som skjedde **før** noe annet i fortiden.", ppc: "<Have been + -ing>: noe har holdt på en stund. Du ser resultatet, eller det pågår ennå.", used: "<Used to> + grunnform: noe som var slik før.", stat: "Verb som <understand, know, taste, believe> brukes vanligvis ikke med <-ing> når de beskriver en tilstand.", tids: "Etter <when, as soon as, until> bruker engelsk presens om framtiden, ikke <will>.", fp: "<Will have> + partisipp: noe som er ferdig innen et tidspunkt i framtiden." }, "Finn tidsuttrykket. Er det ferdig, pågår det, eller kommer det?");
const gTidG = GR(gruppebank(`Past simple | yesterday ; in 2012 ; two weeks ago ; last summer ; when I was six ; in the 1800s || Tidspunktet er ferdig.
Present perfect | since Monday ; so far ; already ; yet ; ever ; up to now || Det har med **nå** å gjøre.
Present continuous | at the moment ; right now ; Look! ; as we speak || Det skjer akkurat nå.
Present simple | every day ; usually ; on Mondays ; twice a week ; never on Sundays || Vaner og rutiner.`), { sorter: ["", "<Which tense do these time expressions normally go with? Sort.>"], hvilke: ["", "<Which time expressions normally go with the “#”?>"] }, "Er tidspunktet over, eller når det fram til nå?");
const gTidT = spm(`G Complete the story. | It was almost midnight, and it [was snowing|snowed|has snowed]. I [had lost|have lost|lose] my gloves, and my fingers were freezing. Suddenly I [heard|was hearing|have heard] a voice behind me. "[Have you seen|Did you saw|Have you saw] a small dog?" it asked. || Bakgrunn: <was snowing>. Skjedde før: <had lost>. Handling: <heard>. Spørsmål som gjelder nå: <have you seen>.
G Complete the email. | I [have been learning|learn|am learn] Spanish for two years now. Last summer I [spent|have spent|spend] three weeks in Granada. At the moment I [am reading|read|have read] my first novel in Spanish. When I [finish|will finish|finished] it, I'll lend it to you. || <For two years now>: har holdt på. <Last summer>: ferdig. <At the moment>: akkurat nå. Etter <when>: presens.
G Complete the news report. | The police [have arrested|had arrested|arrest] two people after a break-in at the museum. The thieves [broke in|have broken in|break in] at three o'clock this morning while the guard [was making|is making|has made] coffee. Nobody [was hurt|has hurt|hurts]. || Nyheten først i <present perfect>, så detaljene i vanlig fortid.
G Complete the biography. | Mary Anning [was|has been|is] born in 1799. She [found|has found|had find] her first big fossil when she was about twelve. Before that, her father [had taught|has taught|teaches] her how to look for them. Today, scientists [regard|are regarding|regarded] her as a pioneer. || Hun levde før, så vi bruker fortid. Det faren gjorde **før** det, står i <past perfect>. Det som gjelder i dag, står i presens.
? What is the difference: "I have lived in Bergen for three years" and "I lived in Bergen for three years"? | In the first, I still live there. | In the second, I still live there. | There is no difference. | The first is about the future. || <Have lived> når helt fram til nå. <Lived> er ferdig.
? "When Dad came home, we ate" and "When Dad came home, we had eaten". When was Dad too late? | in the second sentence | in the first sentence | in both | in neither || <Had eaten>: Maten var spist **før** han kom.
? "He's been painting" and "He's painted the door". Which one tells you that the door is finished? | "He's painted the door." | "He's been painting." | both of them | neither of them || Uten <-ing> er resultatet i fokus. Med <-ing> er det selve aktiviteten.
? "I'm seeing Tom tonight." What does the tense show? | an arrangement that has been made | a habit | a general truth | something in the past || <Present continuous> brukes om avtaler.
R Put the events in the order they happened: "When Ida got to the station, she realised that she had left her ticket on the table after breakfast." | Ida ate breakfast. / Ida left the ticket on the table. / Ida got to the station. / Ida realised her mistake. || <Had left> skjedde før <got> og <realised>.
R Put the events in the order they happened: "Before he became a chef, Adam had studied law, which he started after a year in the army." | Adam was in the army. / Adam started to study law. / Adam became a chef. || <Had studied> kom før <became>, og hæren kom før studiene.
F Which sentences are about the future? | The train leaves at 6.15 tomorrow. ; We're meeting Eva on Friday. ; I'll help you. | I've met her before. ; She used to dance. || Engelsk har mange måter å snakke om framtiden på, også presens.`);
ferd({ id: "e10-tider", kap: "Grammatikk", navn: "All the tenses together", ikon: "t", om: "Velg mellom alle verbtidene i setninger og hele tekster.", rask: B.rask(gTid),
  forklar: () => [
    { t: "Engelsk har mange verbtider, men to spørsmål hjelper deg langt: **Når** skjer det? Og er det en **hendelse** eller noe som **holder på**?", f: tidslinje([[14, "I had eaten", "lilla", "over"], [36, "Dad came home", "bla", "under"], [82, "I will be asleep", "gronn", "over"]], { naa: 60 }) },
    { t: "Når noe holder på, bruker du en form av <be> + <-ing>, i alle tider.", f: tab([["", "Hendelse", "Holder på"], ["Fortid", "<I cooked>", "<I was cooking>"], ["Nå", "<I cook>", "<I am cooking>"], ["Framtid", "<I will cook>", "<I will be cooking>"]]) },
    { t: "<Have been + -ing> forteller at noe har holdt på en stund. Det er perfekt når du ser sporene etter det.", f: linjer([[["It has been raining", "bla"], ". The ground is wet."], ["I", ["have been waiting", "bla"], "for an hour!"]]) },
    { t: "Etter <when, until, as soon as> bruker engelsk presens, selv om det handler om framtiden.", f: feilrett([["I'll call you when I will get home.", "I'll call you when I get home."], ["I am knowing him.", "I know him."]]) }
  ], oppgave: grader([[B.fyll(gTid), gTidG.sorter(2, 3), B.velg(gTid), av(gTidT)], [B.fyll(gTid), gTidG.sorter(3, 2), B.skriv(gTid), av(gTidT)], [B.skriv(gTid), av(gTidT), B.fylle(gTid), gTidG.hvilke, B.flere(gTid)], [B.skriv(gTid), av(gTidT), B.fylle(gTid, 3), B.rett(gTid)], [B.skriv(gTid), av(gTidT), B.fylle(gTid, 4), B.rett(gTid), B.flere(gTid)]]) });

const gWis = bank(`I wish I [had|have|would have] a brother. | naa | (have)
I wish I [could|can|would can] sing. | naa | (can)
I wish I [had studied|studied|have studied] more before the test last week. | fort | (study)
If I [had known|knew|would have known], I would have told you. | tre | (know) = 'd known
She would have won if she [hadn't fallen|didn't fall|wouldn't have fallen]. | tre | (not fall)
If we had left earlier, we [would have caught|would catch|had caught] the train. | tre2 | (catch) = 'd have caught / could have caught
I wish it [would stop|will stop|stops] raining! | irr | = stopped
I wish I [were|am|will be] taller. | naa | (be) = was
If only I [hadn't said|didn't say|haven't said] that yesterday! | fort | (not say)
He wishes he [didn't have to|doesn't have to|hasn't to] get up so early every day. | naa
I wish you [wouldn't leave|won't leave|don't left] your shoes in the hall. | irr | = didn't leave
If they [had asked|asked|would have asked] me, I would have said yes. | tre | (ask) = 'd asked
They [wouldn't have got|wouldn't get|hadn't got] lost if they had brought a map. | tre2 | (not get) = wouldn't have gotten
If I [had saved|saved|would have saved] my money last year, I would be rich now. | mix | (save) = 'd saved
If she hadn't moved to Norway, she [wouldn't speak|wouldn't have spoken|won't speak] Norwegian today. | mix | (not speak) = couldn't speak
It's time we [went|going|will go] home. It's late. | time | (go) = go
I'd rather you [didn't tell|not to tell|won't tell] anyone. | time | (not tell) = not tell / don't tell
What [would you have done|would you do|had you done] if you had been in my place that day? | tre2
You look as if you [had seen|would see|see will] a ghost. | time | (see) = 'd seen / have seen / 've seen
[Had I known|I had known|Would I know], I would have come sooner. | inv | = If I had known / If I'd known`, {
  naa: "<Wish> + fortid: Du ønsker at noe var annerledes **nå**.", fort: "<Wish / if only> + <had> + partisipp: Du angrer på noe i **fortiden**.", irr: "<Wish> + <would>: Du vil at noen (eller været) skal endre på noe som irriterer deg.", tre: "Det som ikke skjedde: <if> + <had> + partisipp. Aldri <would> etter <if> her.", tre2: "Resultatet som ikke ble noe av: <would have> + partisipp.", mix: "Årsaken er i fortiden (<had> + partisipp), resultatet er nå (<would> + grunnform).", time: "Etter <it's time>, <I'd rather you> og <as if> brukes fortidsformer om noe tenkt.", inv: "I formell engelsk kan <if> sløyfes: <Had I known …> = <If I had known …>." }, "Handler det om nå eller om fortiden? Skjedde det egentlig?");
const gWisO = ombank(`I don't have a car. | I wish I had a car. = If only I had a car. | I wish I have a car. | I wish I had had a car. || Ønske om nå: ett steg tilbake i tid.
I can't come. | I wish I could come. = If only I could come. | I wish I can come. | I wish I will come. || <Can> blir <could>.
It is so cold. | I wish it weren't so cold. = I wish it wasn't so cold. / I wish it were warmer. / I wish it was warmer. / If only it weren't so cold. / If only it wasn't so cold. | I wish it isn't so cold. | I wish it hadn't been so cold. || <Is> blir <were>, eller <was> i uformelt språk.
I forgot her birthday. | I wish I hadn't forgotten her birthday. = If only I hadn't forgotten her birthday. / I wish I had remembered her birthday. | I wish I didn't forget her birthday. | I wish I haven't forgotten her birthday. || Du angrer på noe i fortiden: <had> + partisipp.
I didn't listen to you. | I wish I had listened to you. = If only I had listened to you. | I wish I listened to you. | I wish I have listened to you. || <Didn't listen> blir <had listened>.
She didn't study, so she failed. | If she had studied, she wouldn't have failed. = If she had studied, she would have passed. / If she had studied, she might not have failed. | If she studied, she wouldn't fail. | If she would have studied, she hadn't failed. || Begge deler er i fortid: <had studied> og <wouldn't have failed>.
We got lost because we had no map. | If we had had a map, we wouldn't have got lost. = If we had had a map, we wouldn't have gotten lost. | If we had a map, we didn't get lost. | If we would have a map, we wouldn't have got lost. || <Had had> ser rart ut, men er riktig.
He was tired, so he fell asleep. | If he hadn't been tired, he wouldn't have fallen asleep. | If he wasn't tired, he wouldn't fall asleep. | If he hadn't been tired, he didn't fall asleep. || Snu begge delene til det motsatte.
I ate too much, and now I feel ill. | If I hadn't eaten so much, I wouldn't feel ill now. = If I hadn't eaten so much, I wouldn't feel ill. / If I hadn't eaten too much, I wouldn't feel ill now. / If I hadn't eaten too much, I wouldn't feel ill. / I wish I hadn't eaten so much. / If only I hadn't eaten so much. | If I didn't eat so much, I wouldn't have felt ill now. | If I wouldn't have eaten so much, I won't feel ill now. || Blandet: årsak i fortid, resultat nå.
You never help me! | I wish you would help me. = I wish you helped me. / I wish you would help me more. / If only you would help me. | I wish you will help me. | I wish you have helped me. || <Wish> + <would> når du vil at noen skal endre seg.`);
const gWisQ = OM(gWisO, { velg: ["", "<Which sentence says the same in a different way?>"], bygg: ["", "<Rewrite it with “wish” or “if”.>"], skriv: ["", "<Rewrite the sentence. Begin with “I wish” or “If”.>"] }, "Ett steg tilbake i tid: <is> → <were>, <did> → <had done>.");
const gWisP = PAR(parbank(`I wish I lived in Rome. = I don't live in Rome. || Ønske om nå.
I wish I had lived in Rome. = I never lived in Rome. || Ønske om fortiden.
If I had time, I would help. = I don't have time now. || Tenkt nå.
If I had had time, I would have helped. = I didn't have time then. || Tenkt i fortid.
I wish you would call. = You don't call, and it bothers me. || Irritasjon eller ønske om endring.
If only I had called! = I didn't call, and I regret it. || Anger.
I'm glad I called. = I called, and it was a good idea. || Ikke et ønske, men noe som skjedde.
If I call, will you answer? = I may call. || Mulig framtid.
Had he called, we would have waited. = He didn't call. || Formell måte å si <if he had called>.`), { par: ["", "<What is true? Match.>"], a: ["", "<Which sentence tells you this?>"], b: ["", "<What do you know from this sentence?>"] }, "Etter <wish> er virkeligheten det motsatte.");
ferd({ id: "e10-wish", kap: "Grammatikk", navn: "Wishes and regrets", ikon: "If", om: "Si hva du skulle ønske, og hva som kunne ha skjedd.", rask: B.rask(gWis),
  forklar: () => [
    { t: "Engelsk går **ett steg tilbake i tid** for å vise at noe ikke er virkelig.", f: tab([["Virkelighet", "Ønske"], ["<I don't have a car.> (nå)", "<I wish I had a car.>"], ["<I didn't listen.> (før)", "<I wish I had listened.>"]]) },
    { t: "Skal du snakke om noe som **ikke skjedde**, trenger du <had> + partisipp i <if>-delen og <would have> + partisipp i resultatet.", f: linjer([["If I", ["had known", "bla", "skjedde ikke"], ","], ["I", ["would have told", "oransje", "skjedde ikke"], "you."]]) },
    { t: "Årsaken kan ligge i fortiden, mens resultatet gjelder **nå**. Da blander du.", f: linjer([["If she", ["hadn't moved", "bla", "før"], "here,"], ["she", ["wouldn't speak", "gronn", "nå"], "Norwegian."]]) },
    { t: "Den vanligste feilen er <would> rett etter <if>.", f: feilrett([["If I would have known, …", "If I had known, …"], ["I wish I would have a dog.", "I wish I had a dog."]]) }
  ], oppgave: grader([[B.fyll(gWis), gWisP.par(3), gWisQ.velg, B.velg(gWis)], [B.fyll(gWis), gWisP.par(4), gWisQ.velg, gWisQ.bygg], [B.skriv(gWis), gWisP.b, gWisQ.bygg, B.fylle(gWis), B.flere(gWis)], [B.skriv(gWis), gWisQ.skriv, gWisP.par(4), B.fylle(gWis, 3)], [gWisQ.skriv, B.rett(gWis), B.fylle(gWis, 3), gWisP.a, B.skriv(gWis)]]) });

const gGer = bank(`I enjoy [reading|to read|read] in bed. | ing | (read)
She decided [to stay|staying|stay] at home. | to | (stay)
We want [to go|going|go] to the beach. | to | (go)
He finished [writing|to write|write] his report at midnight. | ing | (write)
Would you mind [opening|to open|open] the window? | ing | (open)
They promised [to help|helping|help] us. | to | (help)
I'm good at [drawing|draw|to draw]. | prep | (draw)
[Swimming|Swim|To swimming] is good exercise. | subj | (swim) = To swim
She left without [saying|to say|say] goodbye. | prep | (say)
I can't afford [to buy|buying|buy] a new phone. | to | (buy)
He keeps [forgetting|to forget|forget] his password. | ing | (forget)
We hope [to see|seeing|see] you soon. | to | (see)
Avoid [eating|to eat|eat] just before you go to bed. | ing | (eat)
They made us [wait|to wait|waiting] outside. | bare | (wait)
He refused [to answer|answering|answer] the question. | to | (answer)
I'm looking forward to [meeting|meet|met] your family. | prep | (meet)
Have you considered [moving|to move|move] abroad? | ing | (move)
She managed [to open|opening|open] the door with a hairpin. | to | (open)
It's no use [crying|to cry|cry] over spilt milk. | uttr | (cry)
Remember [to lock|locking|lock] the door when you leave tonight. | rem | (lock)
I remember [meeting|to meet|meet] her in 2019. We talked about cats. | rem | (meet) = having met
My laces were loose, so I stopped [to tie|tying|tie] them. | stop | (tie)
He stopped [smoking|to smoke|smoke] ten years ago, and he has never felt better. | stop | (smoke)
I'll never forget [seeing|to see|see] the northern lights for the first time. | rem | (see)
She denied [breaking|to break|break] the vase. | ing | (break) = having broken / that she had broken / that she broke`, {
  ing: "Etter verb som <enjoy, finish, mind, avoid, keep, consider, deny> kommer <-ing>.", to: "Etter verb som <decide, want, hope, promise, refuse, manage, afford> kommer <to> + grunnform.", prep: "Etter en **preposisjon** (<at, without, of, forward to>) kommer alltid <-ing>.", subj: "Når en handling er subjekt, bruker du <-ing>: <Swimming is …>.", bare: "Etter <make> og <let> + person kommer grunnformen uten <to>.", uttr: "Faste uttrykk med <-ing>: <it's no use, it's worth, can't help>.", rem: "<Remember/forget to do> = huske/glemme å gjøre noe. <Remember/forget doing> = minnes/glemme noe du **har** gjort.", stop: "<Stop doing> = slutte med noe. <Stop to do> = stoppe **for å** gjøre noe annet." }, "Se på ordet rett foran hullet. Er det en preposisjon? Hvilket verb er det?");
const gGerG = GR(gruppebank(`+ to do | decide ; hope ; promise ; refuse ; manage ; plan ; offer ; agree ; want ; learn || <She decided to go.>
+ doing | enjoy ; avoid ; finish ; suggest ; keep ; deny ; mind ; imagine ; practise ; give up || <She enjoys going.>`), { sorter: ["", "<What comes after these verbs? Sort.>"], hvilke: ["", "<Which verbs are followed by “#”?>"] }, "Prøv verbet i en setning: <I … to go> eller <I … going>?");
const gGerP = PAR(parbank(`I stopped to eat. = I took a break because I was hungry. || <Stop to> = stoppe for å.
I stopped eating. = I put down my fork. || <Stop -ing> = slutte med.
I remembered to call her. = I didn't forget the phone call. || Huske å gjøre.
I remember calling her. = I have a memory of the phone call. || Minnes noe man gjorde.
I tried to open the door. = It was difficult. || <Try to> = forsøke.
I tried opening the window. = It was an experiment to see if it helped. || <Try -ing> = prøve ut noe.
I'm used to getting up early. = It isn't a problem for me. || <Be used to> = være vant til.
I used to get up early. = I don't do it any more. || <Used to> = pleide å.
I'd like to dance. = I want to do it now. || Et ønske nå.
I like dancing. = It's a hobby of mine. || Noe man liker generelt.`), { par: ["", "<What do the sentences mean? Match.>"], a: ["", "<Which sentence means this?>"], b: ["", "<What does this sentence mean?>"] }, "Små forskjeller i form gir stor forskjell i mening.");
ferd({ id: "e10-gerund", kap: "Grammatikk", navn: "To do or doing?", ikon: "-ing", om: "Hva kommer etter verb, preposisjoner og faste uttrykk?", rask: B.rask(gGer),
  forklar: () => [
    { t: "Norsk bruker «å» nesten overalt. Engelsk må velge mellom <to do> og <doing>, og det er **ordet foran** som bestemmer.", f: linjer([["I", ["decided", "bla"], ["to stay", "gronn"], "."], ["I", ["enjoy", "bla"], ["staying", "oransje"], "."]]) },
    { t: "Én regel er helt sikker: Etter en **preposisjon** kommer <-ing>.", f: linjer([["good", ["at", "bla"], ["drawing", "oransje"]], [["without", "bla"], ["saying", "oransje"], "goodbye"], ["look forward", ["to", "bla"], ["meeting", "oransje"], "you"]]) },
    { t: "Noen verb kan ha begge deler, men da skifter meningen.", f: bokser([["He stopped smoking.", "Han sluttet å røyke.", "gronn"], ["He stopped to smoke.", "Han stoppet for å ta en røyk.", "rod"]]) },
    { t: "Vanlige feil fra norsk:", f: feilrett([["I look forward to see you.", "I look forward to seeing you."], ["He made me to laugh.", "He made me laugh."], ["I enjoy to read.", "I enjoy reading."]]) }
  ], oppgave: grader([[B.fyll(gGer), gGerG.sorter(2, 3), B.velg(gGer), gGerP.par(3)], [B.fyll(gGer), gGerG.sorter(2, 4), B.skriv(gGer), gGerP.b], [B.skriv(gGer), gGerG.hvilke, B.fylle(gGer), gGerP.par(4)], [B.skriv(gGer), gGerP.a, B.fylle(gGer, 3), B.finn(gGer), gGerG.sorter(2, 5)], [B.skriv(gGer), B.rett(gGer), B.fylle(gGer, 4), gGerP.par(5), B.flere(gGer)]]) });

const gVar = ombank(`I have never seen such a mess. | Never have I seen such a mess. | Never I have seen such a mess. | Never I such a mess have seen. || Starter du med <never>, må verb og subjekt bytte plass, som i et spørsmål.
The weather ruined the trip. | It was the weather that ruined the trip. | It was the weather it ruined the trip. | The weather was it that ruined the trip. || <It was … that> løfter fram det viktigste.
I need a break. | What I need is a break. | What I need, is it a break. | What do I need is a break. || <What … is> bygger opp spenning mot slutten.
She opened the door. She saw a fox. | Opening the door, she saw a fox. | Opened the door, she saw a fox. | She opening the door, saw a fox. || Samme person gjør begge delene, så du kan starte med <-ing>.
He was tired. He went to bed. | Because he was tired, he went to bed. | Because was he tired, he went to bed. | He was tired, because he went to bed. || Årsaken først, med komma etter bisetningen.
The film is long. It is never boring. | Although the film is long, it is never boring. = Even though the film is long, it is never boring. | Although the film is long, but it is never boring. | Despite the film is long, it is never boring. || <Although> eller <but>, aldri begge to.
Mr Khan lives next door. He is a baker. | Mr Khan, who lives next door, is a baker. | Mr Khan, lives next door, is a baker. | Mr Khan, which lives next door, is a baker. || Ekstra opplysning mellom to komma, med <who> om personer.
I had just sat down when the bell rang. | Hardly had I sat down when the bell rang. | Hardly I had sat down when the bell rang. | Hardly did I sat down when the bell rang. || <Hardly> først gir omvendt rekkefølge.
She sings. She also writes songs. | Not only does she sing, but she also writes songs. | Not only she sings, but she also writes songs. | Not only sings she, but she also writes songs. || <Not only> først: <does she sing>.
The house was built in 1890. It is still in good condition. | Built in 1890, the house is still in good condition. | Building in 1890, the house is still in good condition. | It built in 1890, the house is still in good condition. || Huset **ble** bygd, derfor partisipp.
You should call her. That is the first thing. | The first thing you should do is call her. = The first thing you should do is to call her. | The first thing should you do is call her. | The first you should do thing is call her. || Legg vekt på rekkefølgen.
I understood the ending only then. | Only then did I understand the ending. | Only then I understood the ending. | Only then understood I the ending. || <Only then> først: <did I understand>. På norsk snur vi verbet alene, på engelsk trengs <did>.`);
const gVarQ = OM(gVar, { velg: ["", "<Which sentence says the same in a correct new way?>"], bygg: ["", "<Build a new version of the sentence.>"], skriv: ["", ""] }, "Hvem er subjektet, og hvor skal verbet stå?");
const gBet = bank(`[Although|Despite|But] it was late, we stayed. | alt | = Even though / Though
[Despite|Although|Even] the rain, the match went on. | des | = In spite of
He studied hard. [As a result|In contrast|Otherwise], he passed the exam. | res | = Therefore / Consequently / For that reason
Leave now, [otherwise|therefore|besides] you will miss the train. | oth | = or / or else
[Not only|Not alone|Only not] did they lose, but they also lost their captain. | not
She speaks French, [whereas|despite|so that] her brother speaks German. | whe | = while / but / and
We took a taxi [so that|so what|for to] we wouldn't be late. | so | = so
[As soon as|So soon as|Soon as when] the music started, everybody got up. | as | = When / Once / The moment
I'll come [as long as|so long that|as far that] you promise to drive carefully. | lon | = if / provided that / on condition that
[Neither|Either|None] my mother nor my father eats meat. | nei
You can have [either|neither|both] soup or salad. | eit
[Whether|Weather|If or] you like it or not, we're leaving. | whet
[In spite of|In spite|Despite of] his injury, he finished the race. | des
[Having finished|Have finished|Being finish] the book, she started it again. | hav | = After finishing / After she had finished / When she had finished
It was [such|so|very] a good film that I saw it twice. | such
The film was [so|such|that] good that I saw it twice. | such
[Until|Not before|First when] I was ten, I had never seen the sea. | unt
[Unlike|Dislike|Not as] his sister, Noah hates flying. | unl | = Not like`, {
  alt: "<Although> + hel setning (med subjekt og verb).", des: "<Despite> og <in spite of> + substantiv eller <-ing>. Aldri <despite of>.", res: "<As a result> = som et resultat av det.", oth: "<Otherwise> = ellers.", not: "<Not only … but also> = ikke bare … men også.", whe: "<Whereas> = mens (når man sammenlikner).", so: "<So that> = for at, slik at.", as: "<As soon as> = så snart.", lon: "<As long as> = så lenge, på betingelse av at.", nei: "<Neither … nor> = verken … eller.", eit: "<Either … or> = enten … eller.", whet: "<Whether … or not> = enten … eller ikke.", hav: "<Having> + partisipp: noe som var ferdig først.", such: "<Such> foran substantiv (<such a good film>), <so> foran adjektiv alene (<so good>).", unt: "<Until> = inntil.", unl: "<Unlike> = i motsetning til." }, "Er det en årsak, en motsetning, et resultat eller et vilkår?");
const gVarS = spm(`? Which version has the best variation in sentence length? | We ran through the forest, over the bridge and up the hill. Nothing. The bus had gone. | We ran through the forest. We ran over the bridge. We ran up the hill. The bus had gone. | We ran through the forest and we ran over the bridge and we ran up the hill and the bus had gone. || En lang setning med fart, og så ett ord som stopper alt.
? What is wrong here? "Walking home, the rain started." | It sounds as if the rain was walking home. | The verb is in the wrong tense. | There should be no comma. | Nothing is wrong. || Den som gjør <-ing>-handlingen, må være subjektet: <Walking home, I felt the first drops.>
? Why would a writer choose "It was my sister who found him"? | to stress who did it | to hide who did it | to make it shorter | to ask a question || <It was … who> framhever personen.
? When is the passive a good choice? | when you don't know or don't care who did it | when you want an exciting action scene | when you write to a friend | when the sentence is a question || <The windows were broken> – vi vet ikke hvem som gjorde det.
M Tap the sentence that is a fragment (not a complete sentence). | The lights went out. / Because nobody had paid the bill. / We sat in the dark and laughed. | 1 || <Because …> må henge sammen med en hovedsetning. I skjønnlitteratur brukes slike biter med vilje, men i sakprosa bør de rettes.
M Tap the run-on sentence. | It was late, so we left. / The shop was closed we went home. / When we got home, we ate. | 1 || To hele setninger uten tegn eller bindeord: <The shop was closed, so we went home.>
F Which sentences are correct? | Never have I been so tired. ; Only then did I understand. ; Not only is it cheap, but it's also good. | Never I have been so tired. ; Only then I understood did. || Etter nektende eller begrensende ord først i setningen: omvendt ordstilling med hjelpeverb.
W Build one long sentence from the short ones. "The dog was old. It was nearly blind. It still knew the way home." | Although / the old dog / was nearly blind, / it still knew / the way home. | despite || <Although> binder motsetningen sammen.
W Build a sentence that puts the place first. | At the top of the hill / stood / a small white house. | it || Når stedet står først, kan verbet komme foran subjektet. Det brukes i beskrivelser.
W Build a sentence with "not until". | Not until midnight / did / the snow / stop. | it || <Not until …> først gir hjelpeverb foran subjektet.
G Choose the best linking words. | [Although|Because|So] the island is small, it has three schools. [In addition|However|Instead], there is a library. [However|Therefore|For example], there is no hospital, [so|although|but] patients have to go by boat. || Innrømmelse, tillegg, motsetning og følge.`);
ferd({ id: "e10-setninger", kap: "Grammatikk", navn: "Sentences with style", ikon: "S V", om: "Variere setninger, legge trykk på det viktige og binde sammen.",
  forklar: () => [
    { t: "Like setninger etter hverandre blir monotont. Varier **lengde** og **åpning**.", f: arket("<We ran. We crossed the bridge. We climbed the hill. The bus had gone.>\n\n**Bedre:** <We ran over the bridge and up the hill. Too late. The bus had gone.>") },
    { t: "Vil du legge **trykk** på noe, kan du flytte det.", f: linjer([[["It was the weather that", "bla"], "ruined the trip."], [["What I need is", "bla"], "a break."]]) },
    { t: "Starter du med <never, only then, not only, hardly>, må du ha hjelpeverb foran subjektet, som i et spørsmål.", f: linjer([["Never", ["have", "bla"], ["I", "gronn"], "seen such a mess."], ["Only then", ["did", "bla"], ["I", "gronn"], "understand."]]) },
    { t: "<Although> trenger en hel setning. <Despite> trenger et substantiv eller <-ing>.", f: feilrett([["Despite it rained, we went out.", "Although it rained, we went out."], ["Despite of the rain, …", "Despite the rain, …"]]) },
    { t: "Pass på hvem som gjør hva når du starter med <-ing>.", f: feilrett([["Walking home, the rain started.", "Walking home, I felt the first drops."]]) }
  ], oppgave: grader([[B.fyll(gBet), gVarQ.velg, av(gVarS), B.velg(gBet)], [B.fyll(gBet), gVarQ.velg, av(gVarS), gVarQ.bygg], [gVarQ.bygg, B.fylle(gBet), av(gVarS), gVarQ.velg], [gVarQ.bygg, B.fylle(gBet, 3), av(gVarS), B.flere(gBet)], [gVarQ.bygg, B.fylle(gBet, 4), av(gVarS), B.rett(gBet.filter(x => !/^\[(Until|In spite|Neither)|\[either/.test(x.s)))]]) });

const TG = (q, svar, los, mer) => TE(`<Write the text with the correct punctuation.>`, svar, los, { ...EN, noye: true, start: q, lang: true, ...mer });
const gTegn = L(`the shop was closed we went home >> The shop was closed; we went home. / The shop was closed. We went home. || To hele setninger som hører tett sammen, kan skilles med semikolon eller punktum. Komma alene er feil.
you need three things flour milk and eggs >> You need three things: flour, milk and eggs. / You need three things: flour, milk, and eggs. || Kolon før en liste som forklarer det du nettopp sa.
my mum who lives in leeds is a nurse >> My mum, who lives in Leeds, is a nurse. || Du har bare én mor, så <who lives in Leeds> er en ekstra opplysning mellom to komma. Stedsnavn har stor bokstav.
the dogs tail was wagging >> The dog's tail was wagging. || Én hund eier halen: apostrof + s.
its cold but the cat wont come in >> It's cold, but the cat won't come in. / It's cold but the cat won't come in. || <It's> = it is, <won't> = will not. Komma foran <but> mellom to hele setninger er vanlig.
where are you going she asked >> "Where are you going?" she asked. || Anførselstegn rundt replikken, med spørsmålstegnet innenfor.
however nobody answered >> However, nobody answered. || Komma etter <however> først i setningen.
the two girls shoes were wet >> The two girls' shoes were wet. || To jenter: apostrofen kommer etter s-en.
i have one rule never lie >> I have one rule: never lie. / I have one rule: Never lie. / I have one rule. Never lie. / I have one rule – never lie. || Kolon peker framover mot forklaringen.
when the bell rang everyone left >> When the bell rang, everyone left. || Komma etter en bisetning som står først.
on monday ill start my french course >> On Monday, I'll start my French course. / On Monday I'll start my French course. || Dager, språk og <I> har stor bokstav. Kommaet etter et kort tidsuttrykk er valgfritt.
lets eat grandma >> Let's eat, Grandma! / Let's eat, Grandma. || Komma foran den du snakker til. Uten komma blir bestemor middag!
yes i think so said tom >> "Yes, I think so," said Tom. || Komma etter <yes>, og komma innenfor anførselstegnet før <said>.
the childrens books are on the shelf >> The children's books are on the shelf. || <Children> er flertall uten s, så det blir apostrof + s.`).map(x => { const [q, y] = x.split(" >> "), [a, h] = y.split(" || "); return { q, a: a.split(" / ").flatMap(z => z.includes('"') ? [z, z.replace(/"([^"]*)"/g, "“$1”")] : [z]), h }; });
const gTegnS = r0 => (r, n) => { const x = r.av(vindu(gTegn, n, 8, .6)); return TG(x.q, x.a, [{ t: `<${x.a[0].replace(/"([^"]*)"/g, "“$1”")}>` }, { t: x.h }], { hint: "Les høyt. Hvor tar du pause, og hvilke ord skal ha stor bokstav?" }); };
const gKom = ombank(`komma eller semikolon | It was raining; we stayed inside. = It was raining, so we stayed inside. | It was raining, we stayed inside. | It was raining: and we stayed inside. || To hele setninger kan ikke skilles med bare et komma.
kolon | I have two hobbies: chess and climbing. | I have two hobbies; chess and climbing. | I have: two hobbies chess and climbing. || Kolon før en liste som forklarer.
relativsetning med ekstra opplysning | My mum, who is a pilot, travels a lot. | My mum who is a pilot, travels a lot. | My mum, who is a pilot travels a lot. || To komma, ett på hver side. Du har bare én mor, så <who is a pilot> er ekstra.
relativsetning som er nødvendig | Everyone who saw the film liked it. | Everyone, who saw the film, liked it. | Everyone who saw the film, liked it. || Uten komma: <who saw the film> forteller **hvem** det gjelder, og kan ikke tas bort.
that-setning | She said that she was tired. | She said, that she was tired. | She said that, she was tired. || På engelsk setter vi ikke komma foran <that> i slike setninger.
eierform i flertall | The teachers' room is upstairs. | The teachers room is upstairs. | The teacher's' room is upstairs. || Mange lærere: apostrof etter s-en.
its eller it's | The bird has hurt its wing. | The bird has hurt it's wing. | The bird has hurt its' wing. || <Its> = dens. <It's> = it is eller it has.
replikk | "I'm late," he said. | "I'm late", he said. | "I'm late." he said. || Kommaet står innenfor anførselstegnene, både i USA og når replikker skrives i Storbritannia.
however midt i | The plan, however, was a failure. | The plan however, was a failure. | The plan, however was a failure. || <However> midt i setningen får komma på begge sider.
bisetning først | If you see her, say hello. | If you see her say, hello. | If, you see her say hello. || Komma der bisetningen slutter.
bisetning sist | Say hello if you see her. | Say hello, if you see, her. | Say, hello if you see her. || Når bisetningen står sist, er det som regel ikke komma.
bindestrek i sammensatt adjektiv | She has a ten-year-old son. | She has a ten years old son. | She has a ten-years-old son. || Foran substantivet: bindestreker og entall, <ten-year-old>.
tiår | She was born in the 1990s. | She was born in the 1990's. | She was born in the 1990s'. || Ingen apostrof i tiår.
tittel | Have you read "The Last Lamp"? | Have you read "the last lamp"? | Have you read The "last Lamp"? || Viktige ord i titler har stor bokstav.`);
const gKomQ = { velg: (r, n) => { const x = r.av(vindu(gKom, n, 9)); return V("<Which sentence has the correct punctuation?>", x.svar, x.feil, [{ t: `<${x.svar.replace(/"([^"]*)"/g, "“$1”")}>` }, { t: x.regel }], { ...EN, hint: `Det handler om: ${x.fra}.` }); }, flere: (r, n) => { const v = r.trekk(vindu(gKom, n, 9), 4), k = r.hel(2, 2); return FV("<Which sentences have the correct punctuation?>", v.slice(0, k).map(x => x.svar), v.slice(k).map(x => r.av(x.feil)), v.slice(k).map(x => ({ t: `Riktig: <${x.svar.replace(/"([^"]*)"/g, "“$1”")}> ${x.regel}` })), { ...EN, hint: "Se på ett tegn om gangen: komma, apostrof, kolon." }); } };
const gTegnR = PAR(parbank(`comma = a short pause, or marks extra information || Komma.
semicolon = joins two complete sentences that belong together || Semikolon.
colon = introduces a list or an explanation || Kolon.
apostrophe = shows that something belongs to somebody, or that letters are missing || Apostrof.
hyphen = joins words together, as in “well-known” || Bindestrek.
dash = marks a sudden break or adds something at the end || Tankestrek.
quotation marks = show exactly what somebody has said || Anførselstegn.
brackets = hold extra information that you could leave out || Parenteser.
question mark = ends a direct question || Spørsmålstegn.
ellipsis = shows that something is left out or unfinished || Tre prikker …`), { par: ["", "<Match the punctuation mark with its job.>"], a: ["", "<Which punctuation mark is this?>"], b: ["", "<What does this mark do?>"] }, "Se for deg tegnet i en setning.");
const gTegnF = spm(`G Fill in the right punctuation. | There is only one problem[:|,|?] we have no boat. || Kolon, for det som kommer, forklarer problemet.
G Fill in the right punctuation. | I love the sea[;|,|:] my sister prefers the mountains. || To hele setninger som henger sammen: semikolon.
G Fill in the right form. | The [dogs'|dog's|dogs] owners stood in a circle while their ten dogs played. || Ti hunder: apostrof etter s-en.
G Fill in the right form. | [It's|Its|Its'] a pity that the tree has lost [its|it's|its'] leaves. || <It's> = it is. <Its> = dets.
G Fill in the right form. | [Whose|Who's|Whos] bag is this, and [who's|whose|whos] going to carry it?` + ` || <Whose> = hvem sin. <Who's> = who is.
G Fill in the right punctuation. | Paris[,|;|:] which I visited last year[,|;|:] is smaller than London. || To komma rundt den ekstra opplysningen.
G Fill in the right punctuation. | He packed everything[:|;|,] tent, stove, map and torch. || Kolon før listen.
? What is the difference: "The pupils, who had studied, passed" and "The pupils who had studied passed"? | In the first, all the pupils passed. In the second, only those who had studied. | In the first, nobody had studied. | There is no difference. | The second is a question. || Kommaene gjør opplysningen til noe ekstra. Uten komma peker den ut hvem det gjelder.
? Which sentence means that you're talking to your friends? | Let's paint, friends! | Let's paint friends! | Let us paint our friends! || Kommaet viser at <friends> er dem du snakker til.
? Where can you use a semicolon? | between two complete sentences | before a list of three things | after "Dear Sir" | inside a word || Test: Kunne du satt punktum der? Da kan du ofte bruke semikolon.
M Tap the sentence with a punctuation mistake. | We were tired, but happy. / I knew, that she was right. / If it rains, we'll stay in. | 1 || Ikke komma foran <that> på engelsk.
M Tap the sentence with a punctuation mistake. | The team's bus was late. / Its engine had stopped. / It's driver called for help. | 2 || <It's driver> betyr «it is driver». Riktig: <Its driver>.
M Tap the sentence with a punctuation mistake. | My aunt, who lives in Cork, sent me a book. / The book that she sent is about whales. / Whales, which are mammals must come up to breathe. | 2 || Det mangler et komma etter <mammals>.`);
ferd({ id: "e10-tegn", kap: "Grammatikk", navn: "Punctuation that matters", ikon: "; :", om: "Komma, semikolon, kolon, apostrof og anførselstegn.",
  forklar: () => [
    { t: "Et komma er for svakt til å holde to hele setninger sammen. Du har tre muligheter:", f: linjer([["It was raining", [";", "bla", "semikolon"], "we stayed inside."], ["It was raining", [".", "gronn", "punktum"], "We stayed inside."], ["It was raining", [", so", "oransje", "bindeord"], "we stayed inside."]]) },
    { t: "**Kolon** peker framover. Det som kommer etter, forklarer eller lister opp.", f: linjer([["I have one rule", [":", "bla"], "never lie."], ["You need three things", [":", "bla"], "flour, milk and eggs."]]) },
    { t: "Komma rundt <who/which> endrer meningen.", f: bokser([["The pupils, who had studied, passed.", "Alle hadde øvd, og alle besto.", "gronn"], ["The pupils who had studied passed.", "Bare de som hadde øvd, besto.", "oransje"]]) },
    { t: "Norske vaner som gir feil på engelsk:", f: feilrett([["She said, that she was tired.", "She said that she was tired."], ["The bird hurt it's wing.", "The bird hurt its wing."], ["Lisas book", "Lisa's book"]]) }
  ], oppgave: grader([[gKomQ.velg, gTegnR.par(4), av(gTegnF), gTegnS()], [gKomQ.velg, gTegnR.par(5), av(gTegnF), gTegnS()], [gKomQ.velg, gTegnS(), av(gTegnF), gKomQ.flere], [gTegnS(), gKomQ.flere, av(gTegnF), gTegnR.b], [gTegnS(), gKomQ.flere, av(gTegnF), gTegnS()]]), unike: 18 });
}
